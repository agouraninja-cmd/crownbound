import assert from 'node:assert/strict';
import { Vector3 } from 'three';

// Supply the window-light texture's canvas while building the village in Node.
globalThis.localStorage = { getItem: () => null };
globalThis.document = { createElement: () => ({
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {} }),
}) };
const { buildVillage } = await import('../../src/scene/village.js');
const { livestock } = buildVillage(() => 0);
const roots = livestock.group.children;
assert.deepEqual(roots.map(r => r.name).sort(),
  ['carter-pony', 'dairy-cow', 'hayward-cow', 'oxhouse-ox', 'oxhouse-ox', 'reeve-pony']);

function ring(rope, end) {
  const point = new Vector3();
  const positions = rope.geometry.attributes.position;
  const start = end ? positions.count - 7 : 0;
  for (let i = start; i < start + 6; i++) point.add(new Vector3().fromBufferAttribute(positions, i));
  return point.divideScalar(6);
}
for (const root of roots) {
  const skins = root.getObjectsByProperty('isSkinnedMesh', true);
  assert.equal(skins.length, 1, root.name);
  const skin = skins[0];
  const rope = root.children.find(o => o.isMesh && !o.isSkinnedMesh);
  const anchor = rope && ring(rope, true);
  const start = root.position.clone();
  const pose = [];
  for (const side of [-1, 1]) {
    const player = root.localToWorld(new Vector3(1.3, 1, 1.5 * side));
    for (let i = 0; i < 120; i++) livestock.update(1 / 30, player);
    root.updateMatrixWorld(true);
    skin.skeleton.update();
    const bones = skin.skeleton.boneMatrices;
    assert(bones.every(Number.isFinite));
    pose.push(bones.slice());
    assert(root.position.equals(start));
    if (rope) {
      assert(ring(rope, true).distanceTo(anchor) < 1e-5, root.name + ' loose post');
      assert(side * ring(rope, false).z > 0.1, root.name + ' should turn towards player');
    }
  }
  assert.notDeepEqual(...pose, root.name + ' frozen');
}
console.log('PASS village livestock, player response and fixed tethers');

// A ridden mare shares her coat and face with the ponies. A change of
// barding must preserve both the finish and the flexible rein weights.
const { buildHorse } = await import('../../src/scene/horse.js');
const mare = buildHorse({ saddled: true, seed: 3 });
const { skin } = mare.parts;
const { horseFinish, skinWeight } = skin.geometry.attributes;
assert(skin.material.isMeshStandardMaterial);
assert(horseFinish.array.includes(1) && horseFinish.array.includes(3));
let blended = 0;
for (let i = 0; i < skinWeight.count; i++) {
  const second = skinWeight.getY(i);
  if (second > 0 && second < 1) {
    assert.equal(horseFinish.getX(i), 0);
    assert(Math.abs(second + skinWeight.getX(i) - 1) < 1e-6);
    blended++;
  }
}
assert(blended > 0, 'reins should flex with the neck');
const eyes = mare.group.getObjectsByProperty('name', 'horse-eye');
const nose = mare.group.getObjectsByProperty('name', 'horse-nostril');
assert.equal(eyes.length, 2);
assert.equal(nose.length, 2);
let closed = false, open = false, flared = false;
for (const barding of ['bronze', 'chain', null]) {
  mare.setBarding(barding);
  const { horseFinish: finish, position } = skin.geometry.attributes;
  assert.equal(finish.count, position.count);
  assert.deepEqual(finish.array.subarray(0, horseFinish.count), horseFinish.array);
  assert(finish.array.subarray(horseFinish.count).every(x => x === 0));
  for (let frame = 0; frame < 120; frame++) {
    mare.update(1 / 30, { speed: 13, turn: .6 });
    closed ||= eyes.every(eye => eye.scale.y < .25);
    open ||= eyes.every(eye => eye.scale.y > .99);
    flared ||= nose.every(nostril => nostril.scale.x > 1.25);
  }
}
assert(closed && open && flared, 'blink and breathing under exertion');
console.log('PASS worn barding, flexible reins, blinking and exertion');
