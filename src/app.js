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
  resolve, clamp01, lerp,
  formatClaim, auditClaims,
} from './engine.js';

const dom = typeof document === 'undefined' ? {} : {
  stage: document.getElementById('stage'),
  allocationControl: document.getElementById('allocation-control'),
  allocation: document.getElementById('allocation'),
  allocationReset: document.getElementById('allocation-reset'),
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
  allocation: null,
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
  setupAllocation(story);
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
  onScroll();
  draw();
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
  const top = window.scrollY;
  const travel = scrollTravel();
  state.progress = clamp01(top / travel);
  dom.railFill.style.height = (state.progress * 100).toFixed(2) + '%';
  dom.pct.textContent = Math.round(state.progress * 100);
  scheduleDraw();
}

function onKey(e) {
  if (state.textMode || e.target.closest?.('input, button, a, select, textarea')) return;
  const jump = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1
    : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
  if (!jump) return;
  e.preventDefault();
  const travel = scrollTravel();
  const next = state.lastIndex + jump;
  const beat = state.beats[Math.min(state.beats.length - 1, Math.max(0, next))];
  if (beat) window.scrollTo({ top: beat.start * travel, behavior: 'smooth' });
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
  const r = resolve(state.beats, state.progress);
  if (r.index !== state.lastIndex) {
    state.lastIndex = r.index;
    applyBeat(r);
  }
  state.current = scenarioAllocation(state.story, r, state.allocation);
  renderScene(r);
  paintText(r);
}

function applyBeat(r) {
  const beat = state.beats[r.index];
  dom.chapter.textContent = beat.name;
  dom.counter.classList.toggle('anchor', beat.claims.includes(state.story.anchor));
  [...dom.railList.children].forEach((li, i) => {
    li.dataset.here = String(i === r.index);
  });
  dom.allocationControl.hidden = r.id !== 'b4';
  if (beat.claims && beat.claims.length) {
    dom.counterUnit.textContent = state.story.claims[beat.claims[0]].unit || '';
  }
}

function paintText(r) {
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
    const released = state.current.vehicle.value < state.measured.vehicle.value;
    const note = released ? 'Hypothetical bicycle lane in yellow' : 'Hypothetical';
    dom.attrib.textContent = allocationText(state.current, note);
    return;
  }
  if (!claim) {
    dom.counterValue.textContent = '';
    dom.counterUnit.textContent = '';
    dom.counter.style.opacity = '0';
    dom.lede.textContent = beat.line || '';
    dom.attrib.textContent = beat.attrib || '';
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
  if (!c) return;
  const w = state.stage.clientWidth;
  const h = state.stage.clientHeight;
  state.dpr = Math.min(2.5, window.devicePixelRatio || 1);
  c.width = Math.round(w * state.dpr);
  c.height = Math.round(h * state.dpr);
  const styles = getComputedStyle(dom.stage);
  const token = name => styles.getPropertyValue('--' + name).trim();
  state.drawing = {
    ink: token('ink'), asphalt: token('asphalt'), sidewalk: token('sidewalk'),
    green: token('green'), bicycle: token('bicycle'), marking: token('marking'),
    font: getComputedStyle(dom.stage.querySelector('.kicker')).fontSize + ' ' + token('technical'),
  };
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
    vehicle: { ...lane, value: used / factor },
    other: { ...row, label: 'width for other uses', source, value: remaining / factor },
  };
}

function allocationText({ vehicle, other }, label) {
  return `${label} · Vehicles ${formatClaim(vehicle)} · Other uses ${formatClaim(other)}`;
}

function sectionGeometry() {
  const { total } = state.measured;
  const x = state.w * 0.09;
  const scale = (state.w - x * 2) / total;
  return { total, x, scale, y: state.h * 0.375, height: state.h * 0.075 };
}
function metreClaim(value) {
  const base = state.story.claims['street.row_m'];
  return { ...base, value, source: 'Scale derived from ' + base.source };
}
function setupAllocation(story) {
  dom.allocation.min = 0;
  dom.allocation.max = story.claims['street.row_m'].value;
  dom.allocation.step = Math.pow(10, -story.claims['street.lane_m'].digits);
  dom.allocation.value = story.claims['street.lane_m'].value;
  dom.allocation.addEventListener('input', () => {
    try {
      state.allocation = allocate(story, dom.allocation.valueAsNumber).vehicle.value;
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      dom.allocation.value = state.current.vehicle.value;
      return;
    }
    scheduleDraw();
  });
  dom.allocationReset.addEventListener('click', () => {
    state.allocation = null;
    scheduleDraw();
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
// Only the scenario can dedicate released width to cycling. Planting symbols
// are illustrative details within other uses, never additional width claims.
function paintStreet(g, m, edge, end, sidewalkStart) {
  const palette = state.drawing;
  const h = m.height;
  if (!h) return;
  const middle = m.y + h / 2;
  g.save();
  g.fillStyle = palette.asphalt;
  g.fillRect(m.x, m.y, edge - m.x, h);
  if (edge - m.x > h / 2) {
    g.strokeStyle = palette.marking;
    g.lineWidth = Math.max(2, h / 22);
    g.setLineDash([h / 4, h / 8]);
    const centre = (m.x + edge) / 2;
    g.beginPath();
    g.moveTo(centre, m.y);
    g.lineTo(centre, m.y + h);
    g.stroke();
    g.setLineDash([]);
  }

  if (sidewalkStart > edge) {
    g.fillStyle = palette.bicycle;
    g.fillRect(edge, m.y, sidewalkStart - edge, h);
  }

  // Paver joints and tree canopies drawn in plan.
  g.strokeStyle = palette.asphalt;
  g.lineWidth = 1;
  g.beginPath();
  for (let x = end - h / 2; x > sidewalkStart; x -= h / 2) {
    g.moveTo(x, m.y);
    g.lineTo(x, m.y + h);
  }
  g.stroke();
  g.fillStyle = palette.green;
  g.strokeStyle = palette.ink;
  for (let x = end - h * .65; x - h * .32 > sidewalkStart; x -= h * 1.8) {
    g.beginPath();
    g.arc(x, middle, h * .31, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.moveTo(x - h * .1, middle);
    g.lineTo(x + h * .1, middle);
    g.moveTo(x, middle - h * .1);
    g.lineTo(x, middle + h * .1);
    g.stroke();
  }
  g.restore();
}

function section(g, r, { measured = false, budget = false, reveal = 1, labels = true, fill = 1 } = {}) {
  const m = sectionGeometry();
  const lane = state.current.vehicle.value;
  const end = m.x + m.total * m.scale;
  g.save();
  g.beginPath();
  g.rect(m.x - 3, m.y - 60, (end - m.x + 6) * reveal, m.height + 160);
  g.clip();
  g.fillStyle = state.drawing.sidewalk;
  g.fillRect(m.x, m.y, m.total * m.scale, m.height);
  if (budget) {
    const edge = m.x + lane * m.scale * fill;
    const baseline = m.x + state.measured.vehicle.value * m.scale;
    paintStreet(g, m, edge, end, state.current.vehicle.value < state.measured.vehicle.value ? baseline : edge);
    if (labels) {
      label(g, 'Vehicles ' + formatClaim(state.current.vehicle), m.x, m.y - 24);
      label(g, 'Other uses ' + formatClaim(state.current.other), end, m.y - 24, 'right');
    }
  }
  // Kerbs stay at the measured boundaries; the internal edge is an allocation, not a kerb.
  g.strokeStyle = state.drawing.ink;
  g.lineWidth = 2;
  for (const x of [m.x, end]) {
    g.beginPath(); g.moveTo(x, m.y - 12); g.lineTo(x, m.y + m.height + 10); g.stroke();
  }
  if (measured) {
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
      g.beginPath(); g.moveTo(x, m.y - 5); g.lineTo(x, m.y - 13); g.stroke();
      const endpoint = value === 0 || value === m.total;
      if (endpoint || value % stride === 0) {
        label(g, tick(value), x, m.y - 24, value === 0 ? 'left' : endpoint ? 'right' : 'center');
      }
    }
  }
  if (labels) {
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
  dom.canvas.dataset.otherPixels = String(state.current.other.value * m.scale);
  dom.canvas.dataset.beat = r.id;
  if (r.id === 'b4') {
    dom.allocation.value = lane;
    dom.allocation.setAttribute('aria-valuetext', allocationText(state.current, 'Hypothetical'));
  }
}
const PAINTERS = [
  (g, r) => {
    section(g, r, { labels: false });
    const m = sectionGeometry();
    const x = lerp(m.x, m.x + m.total * m.scale - m.height, r.eased);
    g.fillStyle = state.drawing.asphalt;
    g.fillRect(x, m.y + m.height * 0.25, m.height, m.height * 0.5);
  },
  (g, r) => section(g, r, { measured: true, reveal: r.eased }),
  (g, r) => section(g, r, { budget: true, fill: r.eased }),
  (g, r) => section(g, r, { budget: true }),
  (g, r) => section(g, r, { budget: true }),
  (g, r) => section(g, r, { budget: true, labels: false }),
];

// ── text route ──────────────────────────────────────────────────────────────
function buildTextRoute(story) {
  document.getElementById('text-title').textContent = story.title;
  dom.textStandfirst.textContent = story.standfirst || '';
  dom.textBeats.innerHTML = '';
  for (const b of story.beats) {
    const li = document.createElement('li');
    const t = document.createElement('b');
    t.textContent = b.name;
    li.append(t, document.createTextNode(b.line || ''));
    dom.textBeats.append(li);
  }

  dom.textClaims.innerHTML = '';
  const example = scenarioAllocation(story, { id: 'b5' });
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
      if (key === 'street.transfer_m') em.textContent += ' · ' + allocationText(example, 'Example');
      dd.append(em);
    }
    row.append(dt, dd);
    dom.textClaims.append(row);
  }

  dom.textSources.textContent = story.sources || '';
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
  dom.toggle.setAttribute('aria-pressed', String(on));
  dom.toggle.textContent = on ? 'Read as scroll' : 'Read as text';
  dom.textRoute.hidden = !on;
  dom.stage.style.display = on ? 'none' : '';
  document.querySelector('.rail').hidden = on;
  const spacer = document.querySelector('.spacer');
  if (spacer) spacer.style.display = on ? 'none' : '';
  if (on && opts.scroll !== false) {
    dom.textRoute.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
  } else if (!on) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    resize();
    onScroll();
  }
}

function onMotionPreference() {
  if (reduced.matches) setTextMode(true, { scroll: false });
  else resize();
}
