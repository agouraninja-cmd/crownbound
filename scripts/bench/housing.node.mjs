// node scripts/bench/housing.node.mjs
import assert from 'node:assert/strict';
import { RING, campusOfMajor, MAJORS } from '../../src/school/catalogue.js';
import { SUITES, capacity, perResidence, roomAddress, fits, layoutOf } from '../../src/scene/campus/housingPlan.js';
import { buildHousing } from '../../src/scene/campus/housing.js';
import { createFloors } from '../../src/scene/floors.js';
import { Scene } from 'three';

const addresses = new Set();
for (const [id, suite] of Object.entries(SUITES)) {
  for (let n = 0; n < capacity(suite); n++) addresses.add(roomAddress(suite, n).label);
  assert.throws(() => roomAddress(suite, capacity(suite)), RangeError);

  // Defaults have no overlaps, protected egress and round-trip through a save.
  const original = layoutOf(id);
  const { items } = original;
  for (const [i, item] of items.entries()) assert(fits(suite, items, item, i), id + ' ' + item.id);
  assert(!fits(suite, items, items[0]));
  assert(!fits(suite, [], { id: 'lamp', x: 0, z: suite.d / 2 - 1.6, turn: 0 }));
  assert(fits(suite, [], { id: 'lamp', x: 0, z: 0, turn: 0 }));
  const custom = { ...original, theme: 'amber', items: items.slice(1) };
  assert.deepEqual(layoutOf(id, JSON.parse(JSON.stringify(custom))), custom);
  assert.deepEqual(layoutOf(id, { ...original, items: [...items, items[0]] }), original);
  assert.deepEqual(layoutOf(id, { ...original, items: [{ id: 'unknown' }] }), original);
  assert.deepEqual(layoutOf(id, { ...custom, theme: ['amber'] }), original);
  assert.deepEqual(layoutOf(id, { ...custom, items: [{ ...items[0], id: ['bed'] }] }), original);
}
assert.equal(addresses.size, perResidence);
assert.equal(addresses.size * RING.length, 10000);

const swallow = new Proxy(() => {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : swallow, apply: () => swallow });
globalThis.document = { createElement: () => ({ getContext: () => swallow }) };
const sites = {
  scene: new Scene(), floors: createFloors(() => 0), spots: [], colliders: [], boxes: [], signs: [], rooms: [], places: {},
  lots: RING.map((id, i) => ({ id, x: i * 20, y: 0, z: 0, face: i % 2 ? 's' : 'n' })),
};
const housing = buildHousing(sites);
assert.equal(housing.capacity, 10000);
assert.equal(housing.home(null).district, 'commons');
for (const district of RING) {
  assert(sites.spots.some(s => s.id === 'faculty:' + district && s.faculty));
  housing.update(0.1, sites.places['housing:' + district]);
}
for (const major of MAJORS) {
  const dest = housing.home(major.id);
  assert.equal(dest.district, campusOfMajor(major.id));
  assert(sites.spots.some(s => s.kind === 'housing' && s.x === dest.x && s.z === dest.z));
}
console.log(housing.capacity, 'addresses,', RING.length, 'residences,', MAJORS.length, 'major assignments and all room layouts checked.');
