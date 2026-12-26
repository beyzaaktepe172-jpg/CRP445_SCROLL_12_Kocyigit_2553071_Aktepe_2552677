// app.js — the renderer. It may only display what story.json and engine.js
// say. It does not compute the story, it does not know the numbers, and it
// does not fetch anything at runtime.
//
// Three things to keep true if you fork this:
//   1. Scroll position -> progress -> resolve() -> pixels. Never the reverse.
//   2. Every printed number comes from a claim object, through formatClaim().
//   3. Nothing animates unless motion is allowed. The static route is not a
//      fallback bolted on at the end; it is the same story, printed.

import {
  resolve, clamp01,
  formatClaim, auditClaims,
} from './engine.js';
import { controls, designModel, modes } from './design.js';
import { field, transferBand } from './atmosphere.js';
import { buildingLine, elevation, paintStreet, compare } from './section.js';

const dom = typeof document === 'undefined' ? {} : {
  stage: document.getElementById('stage'),
  allocationControl: document.getElementById('allocation-control'),
  canvas: document.getElementById('scene'),
  chapter: document.getElementById('chapter'),
  counter: document.querySelector('.counter'),
  counterValue: document.getElementById('counter'),
  counterUnit: document.getElementById('counter-unit'),
  lede: document.getElementById('lede'),
  attrib: document.getElementById('attrib'),
  pct: document.getElementById('pct'),
  railList: document.getElementById('rail-list'),
  railFill: document.getElementById('rail-fill'),
  toggle: document.getElementById('text-toggle'),
  textRoute: document.getElementById('story-text'),
  textStandfirst: document.getElementById('text-standfirst'),
  textBeats: document.getElementById('text-beats'),
  textClaims: document.getElementById('text-claims'),
  textSources: document.getElementById('text-sources'),
  caseNo: document.getElementById('case-no'),
  textBack: document.getElementById('text-back'),
};

const reduced = dom.stage && matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  stage: dom.stage,
  story: null,
  beats: [],
  progress: 0,
  lastIndex: -1,
  shownValue: 0,
  designIndex: 0,
  override: null,
  textMode: false,
  dpr: 1,
  w: 0,
  h: 0,
};

// ── boot ────────────────────────────────────────────────────────────────────
if (dom.stage) boot();

async function boot() {
  let story;
  try {
    story = (await import('../story.json', { with: { type: 'json' } })).default;
    const problems = auditClaims(story);
    if (problems.length) throw new Error('story.json failed the claims audit:\n- ' + problems.join('\n- '));
    state.measured = allocate(story);
    state.model = designModel(story);
    const transfer = story.claims['street.transfer_m'].value;
    if (!Number.isFinite(transfer) || transfer < 0 || transfer > state.measured.vehicle.value) {
      throw new RangeError('Invalid street.transfer_m for the measured lane');
    }
  } catch (err) {
    fail(err);
    return;
  }

  state.story = story;
  state.beats = story.beats;
  state.shownValue = Number(story.claims[story.anchor].value);
  dom.counterUnit.textContent = story.claims[story.anchor].unit || '';

  document.title = `${story.title} — CRP445 Long Scroll`;
  if (dom.caseNo) dom.caseNo.textContent = story.case;
  const kicker = dom.stage.querySelector('.kicker');
  const title = document.createElement('strong');
  title.textContent = story.title;
  const series = document.createElement('span');
  series.textContent = kicker.textContent;
  kicker.replaceChildren(title, series);
  buildTextRoute(story);
  buildRail(story);
  setupAllocation();
  document.querySelector('.skip').addEventListener('click', (e) => {
    e.preventDefault();
    setTextMode(true);
    dom.textRoute.tabIndex = -1;
    dom.textRoute.focus({ preventScroll: true });
  });

  dom.counterUnit.textContent = story.claims[story.anchor].unit || '';
  dom.toggle.addEventListener('click', () => setTextMode(!state.textMode));
  dom.textBack.addEventListener('click', () => setTextMode(false));

  // the static route is visible from the start when motion is not wanted
  if (reduced.matches) {
    setTextMode(true, { scroll: false });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  reduced.addEventListener('change', onMotionPreference);
  window.addEventListener('keydown', onKey);

  resize();
  // Local fonts can change grid tracks after boot; measure the settled layout.
  document.fonts?.ready.then(() => { if (!state.textMode) resize(); });
}

function fail(err) {
  console.error(err);
  dom.chapter.textContent = 'This page cannot start';
  dom.lede.textContent =
    'story.json did not load or did not pass its audit. Open the console, fix the ' +
    'data, and reload. The page never invents its own numbers.';
  dom.attrib.textContent = String(err && err.message ? err.message : err);
  const route = document.getElementById('story-text');
  if (route) route.hidden = false;
}

// ── scroll → progress ───────────────────────────────────────────────────────
function onScroll() {
  if (state.textMode) return;
  const top = window.scrollY;
  const travel = scrollTravel();
  state.progress = clamp01(top / travel);
  dom.railFill.style.height = (state.progress * 100).toFixed(2) + '%';
  dom.pct.textContent = Math.round(state.progress * 100);
  scheduleDraw();
}

function onKey(e) {
  if (e.key === 'Escape' && state.textMode) {
    e.preventDefault();
    setTextMode(false);
    return;
  }
  if (state.textMode || e.target.closest?.('input, button, a, select, textarea')) return;
  const jump = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1
    : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
  if (!jump) return;
  e.preventDefault();
  const travel = scrollTravel();
  const next = state.lastIndex + jump;
  const beat = state.beats[Math.min(state.beats.length - 1, Math.max(0, next))];
  if (beat) window.scrollTo({ top: Math.ceil(beat.start * travel), behavior: 'auto' });
}

// ── the render loop ─────────────────────────────────────────────────────────
let raf = 0;
function scrollTravel() {
  return Math.max(1, document.querySelector('.scroller').offsetHeight - window.innerHeight);
}
function scheduleDraw() {
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    if (!state.textMode && state.story) draw();
  });
}

function draw() {
  const resolved = resolve(state.beats, state.progress);
  // A reader who opts back into the stage with reduced motion sees stills.
  const r = reduced.matches ? { ...resolved, eased: 1 } : resolved;
  if (r.index !== state.lastIndex) {
    state.lastIndex = r.index;
    applyBeat(r);
  }
  if (r.id === 'b4' || r.id === 'b5') {
    state.proposal = state.override || state.model.preset(state.designIndex, r.last ? 1 : r.eased);
    updateDesign(state.proposal);
  }
  state.current = state.measured;
  paintText(r);
  // Measure after current captions/controls have laid out, never the previous beat.
  state.captionTop = dom.lede.parentElement.offsetTop;
  renderScene(r);
}

function applyBeat(r) {
  const beat = state.beats[r.index];
  dom.chapter.textContent = beat.name;
  dom.counter.classList.toggle('anchor', beat.claims.includes(state.story.anchor));
  [...dom.railList.children].forEach((li, i) => {
    li.dataset.here = String(i === r.index);
  });
  const comparing = r.id === 'b4' || r.id === 'b5';
  dom.stage.classList.toggle('comparing', comparing);
  dom.stage.dataset.beat = r.id;
  dom.pair.hidden = dom.allocationControl.hidden = !comparing;
  if (beat.claims && beat.claims.length) {
    dom.counterUnit.textContent = state.story.claims[beat.claims[0]].unit || '';
  }
}

let lastCaptionKey;
function paintText(r) {
  const key = r.id + ((r.id === 'b4' || r.id === 'b5') ? ':' + state.proposal.edge : '');
  if (key === lastCaptionKey) return;
  lastCaptionKey = key;
  const beat = state.beats[r.index];
  // A beat may print a claim, or nothing. If it prints nothing, the counter is
  // hidden rather than holding a stale number: a figure on screen must belong to
  // the beat the reader is looking at, or the whole rule collapses.
  const claimKey = beat.claims && beat.claims[0];
  const claim = claimKey ? state.story.claims[claimKey] : null;

  if (r.id === 'b4' || r.id === 'b5') {
    dom.counter.style.opacity = '0';
    dom.counterValue.textContent = dom.counterUnit.textContent = '';
    dom.lede.textContent = beat.line;
    const released = state.measured.vehicle.value - state.proposal.edge;
    const width = { ...state.story.claims['street.row_m'], value: Math.abs(released) };
    dom.attrib.textContent = 'Hypothetical · ' + (released >= 0 ? 'Width released: ' : 'Extra vehicle width: ') + formatClaim(width);
    return;
  }
  if (!claim) {
    dom.counterValue.textContent = '';
    dom.counterUnit.textContent = '';
    dom.counter.style.opacity = '0';
    dom.lede.textContent = beat.line || '';
    dom.attrib.textContent = r.first ? state.story.standfirst : beat.attrib || '';
    return;
  }
  dom.counter.style.opacity = '1';

  // A printed number is not an animation. It appears, exactly, and stays put.
  // Motion belongs to the scene; a number caught mid-tween is a number that is
  // wrong, and this page is not allowed to print a wrong number, ever.
  state.shownValue = Number(claim.value);
  dom.counterValue.textContent = formatClaim(claim);
  dom.counterUnit.textContent = '';

  dom.lede.textContent = beat.line || '';
  dom.attrib.textContent = [claim.label, claim.source].filter(Boolean).join(' · ');
}

// ── canvas ──────────────────────────────────────────────────────────────────
function resize() {
  const c = dom.canvas;
  if (!c || state.textMode) return;
  const w = state.stage.clientWidth;
  const h = state.stage.clientHeight;
  state.dpr = Math.min(2.5, window.devicePixelRatio || 1);
  c.width = Math.round(w * state.dpr);
  c.height = Math.round(h * state.dpr);
  const styles = getComputedStyle(dom.stage);
  const token = name => styles.getPropertyValue('--' + name).trim();
  state.drawing = {
    ruler: token('ruler'), accent: token('accent'), ink: token('ink'), asphalt: token('asphalt'), sidewalk: token('sidewalk'),
    green: token('green'), bicycle: token('bicycle'), marking: token('marking'),
    font: getComputedStyle(dom.stage.querySelector('.kicker')).fontSize + ' ' + token('technical'),
  };
  state.captionTop = dom.lede.parentElement.offsetTop;
  state.w = w;
  state.h = h;
  if (state.story) { onScroll(); draw(); }
}

function renderScene(r) {
  const c = dom.canvas;
  const g = c.getContext('2d');
  if (!g) return;
  g.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  g.clearRect(0, 0, state.w, state.h);

  PAINTERS[r.index](g, r);
}

// Round once to the slider precision, then subtract in integer steps.
export function allocate(story, width = story.claims['street.lane_m'].value) {
  const row = story.claims['street.row_m'];
  const lane = story.claims['street.lane_m'];
  const total = row.value;
  if (!Number.isFinite(total) || total <= 0) throw new RangeError('Invalid street.row_m');
  if (!Number.isFinite(width) || width < 0 || width > total) {
    throw new RangeError('Vehicle width outside street.row_m (check street.lane_m)');
  }
  if (!Number.isInteger(lane.digits) || lane.digits < 0 || lane.digits !== row.digits) {
    throw new RangeError('Expected matching street width precision');
  }
  const factor = 10 ** lane.digits;
  if (!Number.isSafeInteger(total * factor)) throw new RangeError('Invalid street.row_m precision');
  const used = Math.round(width * factor);
  const remaining = Math.round(total * factor) - used;
  const source = 'Derived from ' + row.source + ' and the vehicle allocation';
  return {
    total,
    // Keep sub-step positions for drawing. Only the readouts use rounded steps.
    edgeMetres: width,
    vehicle: { ...lane, value: used / factor },
    other: { ...row, label: 'width for other uses', source, value: remaining / factor },
  };
}

function allocationText({ vehicle, other }, label) {
  return `${label ? label + ' · ' : ''}Vehicles ${formatClaim(vehicle)} · Other uses ${formatClaim(other)}`;
}

function sectionGeometry() {
  const { total } = state.measured;
  const x = state.w * 0.09;
  const scale = (state.w - x * 2) / total;
  const height = Math.min(state.h * .083, scale * 2.8);
  const y = state.captionTop - height - Math.max(52, state.h * .085);
  const rise = Math.min(state.h * .25, scale * 6, y - state.h * .21 - 34);
  return { total, x, scale, y, height, rise: Math.max(1, rise) };
}
function metreClaim(value) {
  const base = state.story.claims['street.row_m'];
  return { ...base, value, source: 'Scale derived from ' + base.source };
}
function setupAllocation() {
  dom.pair = document.createElement('div');
  dom.pair.className = 'pair';
  dom.pair.hidden = true;
  dom.stage.insertBefore(dom.pair, dom.lede.parentElement);
  dom.views = ['Measured', 'Proposed'].map(title => {
    const panel = document.createElement('section');
    panel.innerHTML = '<h2></h2><div class="plot"></div><p></p>';
    panel.querySelector('h2').textContent = title;
    const share = document.createElement('strong');
    const metric = document.createElement('span');
    metric.className = 'metric';
    metric.append(share, ' vehicles');
    panel.querySelector('h2').append(metric);
    dom.pair.append(panel);
    return { share, plot: panel.querySelector('.plot'), note: panel.querySelector('p') };
  });
  const from = dom.views[0];
  from.share.textContent = state.model.measuredShare;
  from.note.textContent = allocationText(state.measured);
  const segments = dom.views[1].note;
  segments.className = 'segments';
  dom.segmentValues = modes.map((name, i) => {
    const item = document.createElement('span');
    item.className = 'mode-' + i;
    const use = document.createElement('span');
    use.textContent = name;
    const value = document.createTextNode('');
    item.append(use, value);
    segments.append(item);
    return value;
  });
  const textControls = document.createElement('div');
  textControls.className = 'allocation-control text-design';
  dom.textBack.before(textControls);
  const heading = document.createElement('h3');
  heading.textContent = 'Explore hypothetical widths';
  textControls.before(heading);
  const instruction = document.createElement('p');
  instruction.textContent = 'These project targets assume two-way bus and truck traffic, two-way cycling, a separate planting strip and one clear sidewalk. Warnings allow further edits. Each slider shares the remaining width proportionally among the other uses. Manual edits create a Custom Scenario. Reset restores the last selected design.';
  textControls.before(instruction);
  function change(index, mode, value) {
    const model = state.model;
    try {
      const current = state.override || (state.textMode ? model.preset(index) : state.proposal);
      const next = mode === undefined ? model.preset(index)
        : { widths: model.adjust(current.widths, mode, value), edited: true };
      next.edge = next.widths[0];
      state.designIndex = index;
      state.override = next;
      updateDesign(next);
      scheduleDraw();
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      updateDesign(state.override || state.proposal || model.preset(state.designIndex), error.message);
    }
  }
  dom.designControls = [dom.allocationControl, textControls].map(root =>
    controls(root, state.model, change));
  updateDesign(state.model.preset(0));
}

let lastDesignKey;
function updateDesign(proposal, message) {
  const key = JSON.stringify([state.designIndex, proposal.widths, message, proposal.edited]);
  if (key === lastDesignKey) return;
  lastDesignKey = key;
  const { widths } = proposal;
  const to = dom.views[1];
  const { values, share } = state.model.describe(widths);
  to.share.textContent = share;
  dom.segmentValues.forEach((node, i) => {
    if (node.data !== values[i]) node.data = values[i];
  });
  for (const update of dom.designControls) update(state.designIndex, widths, message, proposal.edited);
}

// Both comparison panels use the same linear scale and label interval.
function comparisonRuler(g, m) {
  const y = m.y + m.height + 7;
  const end = m.x + m.total * m.scale;
  const tick = value => formatClaim({ ...metreClaim(value), digits: 0 });
  g.save();
  g.font = state.drawing.font;
  const spacing = g.measureText(tick(m.total)).width * 1.5 + 4;
  let stride = Math.ceil(spacing / m.scale);
  while (stride < m.total && m.total % stride !== 0) stride++;
  g.strokeStyle = state.drawing.ruler;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(m.x, y);
  g.lineTo(end, y);
  g.fillStyle = state.drawing.accent;
  for (let value = 0; value <= m.total; value++) {
    const x = m.x + value * m.scale;
    const major = value % stride === 0 || value === m.total;
    g.moveTo(x, y);
    g.lineTo(x, y + (major ? 6 : 3));
    if (major) {
      g.textAlign = value === 0 ? 'left' : value === m.total ? 'right' : 'center';
      g.fillText(tick(value), x, y + 21);
    }
  }
  g.stroke();
  g.restore();
}

function comparison(g, r) {
  const total = state.measured.total;
  const rects = dom.views.map(view => view.plot.getBoundingClientRect());
  const scale = Math.min(...rects.map(rect => rect.width)) / total;
  const available = Math.min(...rects.map(rect => rect.height)) - 30;
  const height = Math.max(10, available * .27);
  const rise = Math.max(1, Math.min(available - height - 9, scale * 15));
  rects.forEach(({ left, top }, i) => {
    const m = { x: left, y: top + available - height - 5, scale, total, height, rise };
    field(g, { ...m, top: top + 6 }, m.x + total * scale, state.drawing);
    compare(g, m, state.drawing, state.measured.vehicle.value, i ? state.proposal : null);
    if (i) transferBand(g, m, state.measured.vehicle.value, state.proposal.edge, state.drawing);
    comparisonRuler(g, m);
  });
  Object.assign(dom.canvas.dataset, {
    beat: r.id, pixelsPerMetre: scale, totalPixels: total * scale,
    vehiclePixels: state.proposal.edge * scale,
    otherPixels: (total - state.proposal.edge) * scale,
    measuredPixels: state.measured.vehicle.value * scale,
  });
}

export function scenarioAllocation(story, r, override = null) {
  const measured = allocate(story);
  if (r.id !== 'b4' && r.id !== 'b5') return measured;
  const transfer = story.claims['street.transfer_m'].value;
  const amount = transfer * (r.id === 'b5' ? 1 : r.eased);
  const scenario = allocate(story, override ?? (measured.vehicle.value - amount));
  scenario.vehicle.source = 'Hypothetical allocation within ' + story.claims['street.row_m'].source;
  return scenario;
}
function label(g, text, x, y, align = 'left') {
  g.fillStyle = state.drawing.ink;
  g.font = state.drawing.font;
  g.textAlign = align;
  g.fillText(text, x, y);
}
function section(g, r, { dimension = 0, ruler = 0, street = 0 } = {}) {
  const m = sectionGeometry();
  const lane = state.current.edgeMetres;
  const end = m.x + m.total * m.scale;
  g.save();
  const width = end - m.x;
  const edge = m.x + lane * m.scale;
  const top = m.y - m.rise - 9;
  field(g, m, end, state.drawing, r.eased, r.first);
  buildingLine(g, m, end, state.drawing);
  elevation(g, m, edge, end, state.drawing);
  g.fillStyle = state.drawing.sidewalk;
  g.fillRect(m.x, m.y, width, m.height);
  // Section hatch remains visible until the surface finishes revealing.
  if (street < 1) {
    g.save();
    g.beginPath();
    g.rect(m.x, m.y, width, m.height);
    g.clip();
    g.strokeStyle = state.drawing.asphalt;
    g.globalAlpha = .45;
    g.beginPath();
    for (let x = m.x; x < end + m.height; x += 10) {
      g.moveTo(x, m.y); g.lineTo(x - m.height, m.y + m.height);
    }
    g.stroke();
    g.restore();
  }
  if (street > 0) {
    // Reveal the finished drawing. The split and planting stay in place.
    g.save();
    g.beginPath();
    g.rect(m.x, m.y - 5, width * street, m.height + 5);
    g.clip();
    g.fillStyle = state.drawing.sidewalk;
    g.fillRect(m.x, m.y, width, m.height);
    paintStreet(g, m, edge, end, state.drawing);
    g.restore();
    g.save();
    // Exchange annotations without superimposing the two sets of numbers.
    g.globalAlpha = clamp01(street * 2 - 1);
    label(g, 'Vehicles ' + formatClaim(state.current.vehicle), m.x, top - 14);
    label(g, 'Other uses ' + formatClaim(state.current.other), end, top - 14, 'right');
    g.restore();
  }
  if (dimension > 0) {
    g.strokeStyle = state.drawing.ink;
    g.globalAlpha = 1 - street;
    g.beginPath();
    g.moveTo(m.x, top);
    g.lineTo(m.x + width * dimension, top);
    g.stroke();
    g.globalAlpha = 1;
  }
  // Vertical witness lines link the dimensions to the kerbs.
  g.save();
  g.strokeStyle = state.drawing.accent;
  g.lineWidth = 1;
  g.globalAlpha = .55;
  g.beginPath();
  for (const x of [m.x, end, ...(street === 1 ? [edge] : [])]) {
    g.moveTo(x, top - 5); g.lineTo(x, m.y);
  }
  if (street === 1) {
    g.moveTo(m.x, top); g.lineTo(end, top);
    for (const x of [m.x, edge, end]) {
      g.moveTo(x - 4, top + 4); g.lineTo(x + 4, top - 4);
    }
  }
  g.stroke();
  g.restore();
  // Kerbs stay at the measured boundaries; the internal edge is an allocation, not a kerb.
  g.strokeStyle = state.drawing.ink;
  g.lineWidth = 2;
  for (const x of [m.x, end]) {
    g.beginPath(); g.moveTo(x, m.y - 12); g.lineTo(x, m.y + m.height + 10); g.stroke();
  }
  if (ruler > 0 && street < 1) {
    g.save();
    const rulerOpacity = clamp01(1 - street * 2);
    // Keep every tick, but space the horizontal labels by their measured width.
    g.font = state.drawing.font;
    const tick = value => formatClaim({ ...metreClaim(value), digits: 0 });
    // End labels face inward. Choose equal intervals that leave them clear.
    const spacing = g.measureText(tick(m.total)).width * 1.5 + 6;
    let stride = Math.ceil(spacing / m.scale);
    while (stride < m.total && m.total % stride !== 0) stride++;
    g.strokeStyle = state.drawing.ink;
    g.lineWidth = 1;
    for (let value = 0; value <= m.total; value += 1) {
      const x = m.x + value * m.scale;
      // Reveal each tick and its entire label together, never part of a digit.
      const arrival = clamp01(ruler * (m.total + 1) - value);
      if (!arrival) break;
      g.globalAlpha = arrival * rulerOpacity;
      g.beginPath(); g.moveTo(x, top + 4); g.lineTo(x, top - 4); g.stroke();
      const endpoint = value === 0 || value === m.total;
      if (endpoint || value % stride === 0) {
        label(g, tick(value), x, top - 14, value === 0 ? 'left' : endpoint ? 'right' : 'center');
      }
    }
    g.restore();
  }
  {
    const y = m.y + m.height + 26;
    label(g, 'Kerb', m.x, y);
    label(g, 'Kerb', end, y, 'right');
    const mid = (m.x + end) / 2;
    const left = mid - m.scale / 2;
    const right = mid + m.scale / 2;
    g.strokeStyle = state.drawing.ink;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(left, y); g.lineTo(right, y);
    for (const x of [left, right]) {
      g.moveTo(x, y - 4); g.lineTo(x, y + 4);
    }
    g.stroke();
    label(g, formatClaim({ ...metreClaim(1), digits: 0 }), mid, y - 6, 'center');
  }
  g.restore();
  // Inspectable geometry used by resize verification, not a second source of data.
  dom.canvas.dataset.pixelsPerMetre = String(m.scale);
  dom.canvas.dataset.totalPixels = String(m.total * m.scale);
  dom.canvas.dataset.vehiclePixels = String(lane * m.scale);
  dom.canvas.dataset.otherPixels = String((m.total - lane) * m.scale);
  dom.canvas.dataset.beat = r.id;

}
const settledStreet = (g, r) => section(g, r, { street: 1 });
const PAINTERS = [
  (g, r) => section(g, r, { dimension: r.eased }),
  (g, r) => section(g, r, { dimension: 1, ruler: r.eased }),
  (g, r) => section(g, r, { dimension: 1, ruler: 1, street: r.eased }),
  settledStreet, // Number: hold the measured section.
  comparison, // Trade: animate the proposed edge against the fixed baseline.
  comparison, // Coda: retain the selected allocation.
];

// ── text route ──────────────────────────────────────────────────────────────
function buildTextRoute(story) {
  document.getElementById('text-title').textContent = story.title;
  dom.textStandfirst.textContent = story.standfirst || '';
  dom.textBeats.innerHTML = '';
  const example = scenarioAllocation(story, { id: 'b5' });
  for (const b of story.beats) {
    const li = document.createElement('li');
    const t = document.createElement('b');
    t.textContent = b.name;
    li.append(t, document.createTextNode(b.line || ''));
    const key = b.claims[0];
    if (key) {
      const claim = story.claims[key];
      const detail = document.createElement('span');
      detail.className = 'beat-detail';
      detail.textContent = [formatClaim(claim), claim.label, claim.source].join(' · ');
      if (key === 'street.lane_m') detail.textContent += '. Other uses ' + formatClaim(state.measured.other);
      if (key === 'street.transfer_m') {
        detail.textContent += '. ' + allocationText(example, 'Initial transfer example');
      }
      li.append(detail);
    }
    dom.textBeats.append(li);
  }

  dom.textClaims.innerHTML = '';
  const claims = { ...story.claims, other: state.measured.other };
  for (const [key, claim] of Object.entries(claims)) {
    const row = document.createElement('div');
    if (key === story.anchor) row.className = 'anchor';
    const dt = document.createElement('dt');
    dt.textContent = claim.label || key;
    const dd = document.createElement('dd');
    dd.textContent = formatClaim(claim);
    if (claim.source) {
      const em = document.createElement('em');
      em.textContent = claim.source;
      dd.append(em);
    }
    row.append(dt, dd);
    dom.textClaims.append(row);
  }

  dom.textSources.textContent = story.sources || '';
  const explanation = document.createElement('p');
  explanation.textContent = 'The measured allocation prioritizes vehicles. A transport planner may object that taking vehicle space could cause congestion. This width-only model cannot predict traffic outcomes; the proposals demonstrate a choice about sharing a fixed street width, not a traffic forecast.';
  explanation.id = 'argument-limit';
  dom.stage.setAttribute('aria-describedby', explanation.id);
  dom.textSources.after(explanation);
}

function buildRail(story) {
  dom.railList.innerHTML = '';
  for (const b of story.beats) {
    const li = document.createElement('li');
    li.textContent = b.name;
    dom.railList.append(li);
  }
}

// ── text mode ───────────────────────────────────────────────────────────────
function setTextMode(on, opts = {}) {
  state.textMode = on;
  if (on) updateDesign(state.override || state.model.preset(state.designIndex));
  dom.toggle.setAttribute('aria-pressed', String(on));
  dom.toggle.textContent = on ? 'Read as scroll' : 'Read as text';
  dom.textRoute.hidden = !on;
  dom.stage.style.display = on ? 'none' : '';
  if (on) {
    dom.textRoute.tabIndex = -1;
    dom.textRoute.focus({ preventScroll: true });
  } else {
    dom.toggle.focus({ preventScroll: true });
  }
  document.querySelector('.rail').hidden = on;
  const spacer = document.querySelector('.spacer');
  if (spacer) spacer.style.display = on ? 'none' : '';
  if (on && opts.scroll !== false) {
    dom.textRoute.scrollIntoView({ behavior: 'auto', block: 'start' });
  } else if (!on) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    resize();
  }
}

function onMotionPreference() {
  if (reduced.matches && !state.textMode) setTextMode(true);
  else resize();
}
