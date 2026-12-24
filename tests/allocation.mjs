import assert from 'node:assert/strict';
import { test } from 'node:test';
import story from '../story.json' with { type: 'json' };
import { allocate, scenarioAllocation } from '../src/app.js';
import { auditClaims, formatClaim } from '../src/engine.js';

const widths = ({ vehicle, other }) => [formatClaim(vehicle), formatClaim(other)];

test('measured section, trade, override, coda and reset', () => {
  const original = structuredClone(story);
  const trade = { id: 'b4', eased: 0.5 };
  const coda = { id: 'b5' };
  assert.deepEqual(widths(allocate(story)), ['12.2 m', '5.8 m']);
  assert.deepEqual(widths(scenarioAllocation(story, trade)), ['11.7 m', '6.3 m']);
  assert.deepEqual(widths(scenarioAllocation(story, trade, 0)), ['0.0 m', '18.0 m']);
  assert.deepEqual(widths(scenarioAllocation(story, coda, 18)), ['18.0 m', '0.0 m']);
  assert.deepEqual(widths(scenarioAllocation(story, coda, null)), ['11.2 m', '6.8 m']);
  assert.deepEqual(scenarioAllocation(story, { id: 'b3' }, 0), allocate(story));
  assert.equal(formatClaim(story.claims[story.anchor]), '68 %');
  assert.deepEqual(story, original);
});

test('all slider positions conserve width, including a changed total', () => {
  const copy = structuredClone(story);
  for (const total of [18, 20.5]) {
    copy.claims['street.row_m'].value = total;
    for (let i = 0; i <= total * 10; i++) {
      const { vehicle, other } = allocate(copy, i / 10);
      assert.equal(vehicle.value, i / 10);
      assert.equal(other.value, (total * 10 - i) / 10);
    }
  }
});

test('reject invalid widths before rounding', () => {
  for (const bad of [-0.01, 18.01, Infinity, NaN, null, '', '5']) {
    assert.throws(() => allocate(story, bad), RangeError);
  }
  const copy = structuredClone(story);
  copy.claims['street.row_m'].value = 0;
  assert.throws(() => allocate(copy), RangeError);
});

test('missing source is named and restored', () => {
  const copy = structuredClone(story);
  delete copy.claims[copy.anchor].source;
  assert.deepEqual(auditClaims(copy), ['claim street.vehicle_share: no source']);
  copy.claims[copy.anchor].source = story.claims[story.anchor].source;
  assert.deepEqual(auditClaims(copy), []);
});
