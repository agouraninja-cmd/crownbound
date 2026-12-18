import assert from 'node:assert/strict';
import { createFloors } from '../../src/scene/floors.js';
import { resumePoint, trackPosition } from '../../src/state/position.js';

const floors = createFloors(() => 0);
floors.slab({ minX: -5, maxX: 5, minZ: -5, maxZ: 5, y: 4 });
const scene = { groundAt: floors.groundAt, bound: { x: 0, z: 0, r: 10 } };
const upstairs = { x: 1, y: 4, z: 2, facing: 1.5 };
const downstairs = { ...upstairs, y: 0 };
for (const point of [upstairs, downstairs]) assert.deepEqual(resumePoint(point, scene), point);
for (const point of [undefined, {}, { ...upstairs, facing: null }, { ...upstairs, y: 8 }, { ...downstairs, x: 20 }]) {
  assert.equal(resumePoint(point, scene), null);
}
assert.equal(resumePoint(upstairs, { ...scene, bound: { clamp: () => ({ x: 0, z: 0 }) } }), null);

globalThis.window = new EventTarget();
window.setInterval = () => {};
globalThis.document = new EventTarget();
const player = { pos: { x: 1, y: 4, z: 2 }, facing: 1.5, hp: 1 };
const state = {};
const writes = [];
let travelling = false;
const checkpoint = trackPosition(player, state, () => !travelling, () => writes.push(JSON.stringify(state)));
checkpoint();
checkpoint();
player.pos.y = 0;
travelling = true;
window.dispatchEvent(new Event('pagehide'));
travelling = false;
player.airborne = true;
checkpoint();
assert.equal(writes.length, 1);
assert.deepEqual(state.lastPosition, upstairs);
player.airborne = false;
document.hidden = true;
document.dispatchEvent(new Event('visibilitychange'));
window.dispatchEvent(new Event('pagehide'));
assert.equal(writes.length, 2);
assert.deepEqual(JSON.parse(writes[1]).lastPosition, downstairs);
console.log('PASS player position, floor selection, interrupted travel and stale saves');
