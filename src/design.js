import { formatClaim } from './engine.js';

export const modes = ['Vehicles', 'Cyclists', 'Planting', 'Pedestrians'];
export const presets = ['Balanced Street', 'Pedestrian Priority', 'Cycling Priority'];

// All allocations are integer steps at the precision of the case.
export function designModel(story) {
  const row = story.claims['street.row_m'];
  const lane = story.claims['street.lane_m'];
  // Project choices in relative parts (vehicles, cycling, planting, walking).
  // Only the case total sets their absolute size. No new survey observations.
  const ratios = [[67, 35, 25, 53], [67, 30, 20, 63], [67, 55, 20, 38]];
  const factor = 10 ** lane.digits;
  const total = Math.round(row.value * factor);
  function steps(value) {
    const n = Math.round(value * factor);
    if (!Number.isFinite(value) || value < 0 || value > row.value ||
        !Number.isSafeInteger(n) || Math.abs(n / factor - value) > 1e-8) {
      throw new RangeError('Enter a width within the street at the displayed precision.');
    }
    return n;
  }

  // Largest remainders keep the displayed total exact, including at zero.
  function divide(budget, weights) {
    const sum = weights.reduce((a, b) => a + b, 0);
    if (!sum) return divide(budget, weights.map(() => 1));
    const exact = weights.map(w => budget * w / sum);
    const parts = exact.map(Math.floor);
    const order = parts.map((_, i) => i).sort((a, b) =>
      (exact[b] - parts[b]) - (exact[a] - parts[a]));
    const extra = budget - parts.reduce((a, b) => a + b, 0);
    for (const i of order.slice(0, extra)) parts[i]++;
    return parts;
  }

  function validate(widths) {
    if (!Array.isArray(widths) || widths.length !== modes.length ||
        widths.map(steps).reduce((a, b) => a + b, 0) !== total) {
      throw new RangeError('The design must use the full measured width.');
    }
  }

  function preset(index, progress = 1) {
    if (!Number.isInteger(index) || !presets[index] ||
        !Number.isFinite(progress) || progress < 0 || progress > 1) {
      throw new RangeError('Invalid design or progress');
    }
    const target = divide(total, ratios[index]);
    const edge = lane.value + (target[0] / factor - lane.value) * progress;
    const used = Math.round(edge * factor);
    // Reserve the single clear sidewalk first, then share the remaining space between
    // cycling and planting as the vehicle allocation changes during the trade.
    const walking = Math.min(target[3], total - used);
    const [bike, planting] = divide(total - used - walking, target.slice(1, 3));
    const widths = [used, bike, planting, walking].map(n => n / factor);
    validate(widths);
    return { widths, edge };
  }

  function adjust(widths, index, value) {
    validate(widths);
    if (!Number.isInteger(index) || !modes[index]) throw new RangeError('Invalid use');
    const selected = steps(value);
    const rest = widths.map(steps);
    rest.splice(index, 1);
    const result = divide(total - selected, rest);
    result.splice(index, 0, selected);
    return result.map(n => n / factor);
  }

  // Project criteria in metres, independent of the selected preset and survey.
  const targets = [6.7, 3, 1.5, 2];
  const targetLabels = targets.map((value, i) => formatClaim({
    ...row, value, label: modes[i], digits: Number.isInteger(value) ? 0 : row.digits,
    source: 'Hypothetical project design target',
  }));

  function describe(widths) {
    validate(widths);
    const source = 'Hypothetical redistribution of ' + row.source;
    const values = widths.map((value, i) => formatClaim({ ...row, value, label: modes[i], source }));
    const share = formatClaim({ ...story.claims[story.anchor], source, value: widths[0] / row.value * 100 });
    const warnings = widths.map((value, i) => value < targets[i]);
    return { values, share, warnings, targetLabels };
  }

  return { preset, adjust, describe, total: formatClaim(row), step: 1 / factor,
    maximum: row.value, measuredShare: formatClaim(story.claims[story.anchor]) };
}

export function controls(root, model, change) {
  const make = (tag, text, parent = root) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  const original = root.querySelector('input');
  const reset = root.querySelector('button') || document.createElement('button');
  root.replaceChildren();
  const bar = make('div', '');
  bar.className = 'design-bar';
  const select = make('select', '', bar);
  select.setAttribute('aria-label', 'Hypothetical design scenario');
  presets.forEach(name => make('option', name, select));
  const custom = make('option', 'Custom Scenario', select);
  custom.disabled = true;
  let baseIndex = 0;
  select.onchange = () => change(select.selectedIndex);
  make('strong', model.total, bar);
  reset.className = 'ghost';
  reset.textContent = 'Reset';
  reset.setAttribute('aria-label', 'Reset selected scenario');
  reset.onclick = () => change(baseIndex);
  bar.append(reset);
  const inputs = modes.map((name, i) => {
    const label = make('label', name);
    label.className = 'mode mode-' + i;
    const input = i === 0 && original ? original : document.createElement('input');

    Object.assign(input, { type: 'range', min: 0, max: model.maximum, step: model.step });
    input.setAttribute('aria-label', name + ' width in metres');
    label.append(input);
    const value = make('span', '', label);
    input.oninput = () => change(baseIndex, i, input.valueAsNumber);
    const feedback = make('small', '', label);
    feedback.id = (original ? 'stage-' : 'text-') + 'criterion-' + i;
    input.setAttribute('aria-describedby', feedback.id);
    feedback.setAttribute('role', 'status');
    return { input, value, feedback };
  });
  const status = make('div', '');
  status.className = 'design-note';
  status.setAttribute('role', 'status');
  return (index, widths, message, edited) => {
    baseIndex = index;
    const selected = edited ? custom.index : baseIndex;
    if (select.selectedIndex !== selected) select.selectedIndex = selected;
    const { values, share, targetLabels, warnings } = model.describe(widths);
    const purpose = ['Two-way traffic', 'Two-way cycling', 'Planting strip', 'Clear sidewalk'];
    inputs.forEach(({ input, value, feedback }, i) => {
      const note = purpose[i] + (warnings[i] ? ' below ' : ' target ') + targetLabels[i];
      const text = warnings[i] ? 'Warning: ' + note : note;
      feedback.classList.toggle('warning', warnings[i]);
      if (feedback.textContent !== text) feedback.textContent = text;
      if (input.valueAsNumber !== widths[i]) input.value = widths[i];
      if (input.getAttribute('aria-valuetext') !== values[i]) input.setAttribute('aria-valuetext', values[i]);
      if (value.textContent !== values[i]) value.textContent = values[i];
    });
    const note = message || 'Vehicle share: measured ' + model.measuredShare + ' / proposed ' + share;
    if (status.textContent !== note) status.textContent = note;
  };
}
