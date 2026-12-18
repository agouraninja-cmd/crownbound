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
