// node scripts/bench/archive.node.mjs
// Walk the floors independently of the full outdoor scene. The beach swim,
// Quiet Room doors and mountain path above these rooms run in campus-node.
import assert from 'node:assert/strict';
import * as THREE from 'three';

const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow });
globalThis.document = { createElement: () => ({ getContext: () => swallow, style: {} }) };
globalThis.window = globalThis;
globalThis.localStorage = { getItem: () => null, setItem() {} };
const { createFloors, reaches, boxSight } = await import('../../src/scene/floors.js');
const { makeRng, makeBatch } = await import('../../src/scene/meshUtils.js');
const { buildCrag } = await import('../../src/scene/campus/crag.js');
const { buildLibrary } = await import('../../src/scene/campus/library.js');
const { deriveEdges, edgeColliders } = await import('../../src/scene/campus/walls.js');
const { ARCHIVE: A, campusLand, waterAt, visualLand } = await import('../../src/scene/campus/terrain.js');
const { CAMPUSES } = await import('../../src/school/catalogue.js');
const { ARCHIVE_SHELVES } = await import('../../src/school/archive.js');
const floors = createFloors(campusLand);
const colliders = [], boxes = [];
edgeColliders(deriveEdges(false), colliders, boxes);
buildCrag({
  g: new THREE.Group(), rock: makeBatch(), garden: makeBatch({ sway: true }), vineStrands: [],
  floors, colliders, boxes, signs: [], rng: makeRng(42),
});
const lib = buildLibrary({ floors });
colliders.push(...lib.colliders);
floors.indexStatic();

function clear(x, y, z) {
  for (const c of colliders) {
    if (!reaches(c, y)) continue;
    const dx = c.r ? x - c.x : Math.max(0, c.minX - x, x - c.maxX);
    const dz = c.r ? z - c.z : Math.max(0, c.minZ - z, z - c.maxZ);
    if (Math.hypot(dx, dz) < (c.r ?? 0) + 0.35 - 1e-6) assert.fail(`blocked at ${x}, ${y}, ${z} by ${JSON.stringify(c)}`);
  }
}

function walk(path, startY) {
  let y = startY;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1];
    const [tx, tz, expected] = path[i];
    const n = Math.ceil(Math.hypot(tx - a, tz - b) / 0.07);
    for (let j = 0; j <= n; j++) {
      const x = a + (tx - a) * j / n;
      const z = b + (tz - b) * j / n;
      const next = floors.groundAt(x, z, y);
      assert.ok(Math.abs(next - y) < floors.STEP, `ledge at ${x}, ${z} from ${y} to ${next}`);
      clear(x, next, z);
      y = next;
    }
    assert.ok(Math.abs(expected - y) < 0.05, `ended at ${tx}, ${tz} on ${y}, wanted ${expected}`);
  }
}

// At the southern benches, keep the ordinary camera in front of the
// jungle ridge while leaving enough distance to see the whole swimmer.
const sight = boxSight(boxes);
for (const x of [-20, -13.5]) {
  const distance = sight(x, 1.3, -22.5, 0, Math.sin(0.17), Math.cos(0.17), 8);
  assert.ok(distance > 4.7 && distance < 5.5);
  assert.equal(visualLand(x, -18), 0);
}

walk([[-32, -29, 0], [-32, -35, 2.15], [-32, -42.65, 0]], 0);
for (let x = -44; x < -20; x += 0.1) {
  const surface = waterAt(x, -35.7);
  assert.ok(surface !== null && surface - floors.groundAt(x, -35.7, surface - 0.5) > 1.15);
  clear(x, surface - 1.15, -35.7);
}
console.log('Walk across the inlet bridge and swim underneath');

const path = [
  [-20, -50.5, 0.6], [-20, -53.22, 0.6], [-28.7, -53.22, 0.6], [-28.7, -60.6, 0.6],
  [-31.7, -60.6, 0.6], [-31.7, -73.3, 0.6], [-36, -73.3, 0.6], [-39.3, -73.3, 0.6],
  [-39.3, -76.4, 0.6], [-38.5, -77, 0.6], [-38.5, -92.6, 5.2],
  [-23.5, -92.6, 5.2], [-23.5, -75.5, 9.8],
];
walk(path, 0.6);
walk([...path].reverse(), 9.8);
assert.ok(lib.spots.some((s) => s.kind === 'coffee' && Math.hypot(s.x + 36, s.z + 73.3) < s.radius));
console.log('From the reading hall to the café, up two flights and back');

const { atrium: V, decks, door: D } = A;
const added = decks.length * (A.x1 - A.x0) * (A.z1 - A.z0)
  - (decks.length - 1) * (V.x1 - V.x0) * (V.z1 - V.z0)
  + (D.x1 - D.x0) * (D.z - A.z1);
assert.ok(Math.abs((723 + added) / 723 - 8) < 0.05);
for (let x = A.x0 + 0.5; x < A.x1; x++) for (let z = A.z0 + 0.5; z < A.z1; z++) {
  assert.ok(visualLand(x, z) >= A.ceil, `roof exposed at ${x}, ${z}`);
  if (x > V.x0 && x < V.x1 && z > V.z0 && z < V.z1) continue;
  for (const y of decks) assert.equal(floors.groundAt(x, z, y), y);
}
assert.deepEqual(ARCHIVE_SHELVES.flat().sort(), Object.keys(CAMPUSES).sort());
for (const [i, row] of ARCHIVE_SHELVES.entries()) {
  const y = decks[i];
  for (const id of row) {
    const p = lib.spots.find((s) => s.shelf === 'campus:' + id && s.z < A.z1);
    assert.equal(p.y, y);
    clear(p.x, p.y, p.z);
  }
  const seats = lib.spots.filter((s) => s.kind === 'carrel' && s.z < A.z1 && s.y === y);
  assert.ok(seats.length >= 4);
  for (const seat of seats) {
    clear(seat.x, seat.y, seat.z);
    clear(seat.x, seat.y, seat.z + 0.5);
    assert.equal(lib.seats.carrels[seat.seat].y, y);
  }
}
const readers = [];
lib.group.traverse((o) => { if (o.name.startsWith('library-reader-')) readers.push(o); });
assert.ok(readers.length >= 10);
lib.update(1 / 60, { x: -14, z: -84, y: 9.8 });
assert.ok(lib.group.getObjectByName('lantern-archive').visible);
assert.ok(readers.some((r) => r.visible && r.position.y === 9.8));
console.log(`${added.toFixed(1)} m² of new floors with bookcases for every college and ${readers.length} readers`);
