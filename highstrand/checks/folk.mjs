import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { buildMan, createManAnimator } from '../../src/folk/man.js';
import { buildWoman, createWomanAnimator, buildBabe } from '../../src/folk/figure.js';
import { HOUSEHOLDS } from '../../src/folk/households.js';
import { skinFigure } from '../../src/folk/skin.js';
import { loadWardrobe, tradesman } from '../../src/folk/wardrobe.js';
import { LAYOUT } from '../../src/scene/layout.js';
import { ROLES, createPerson } from '../../src/scene/peaks/people.js';

assert(!('tome' in LAYOUT));
const entry = await readFile('highstrand/src/index-DcG1RE13.js', 'utf8');
assert.doesNotMatch(entry, /\.tome\b|\btome: \{ x:|id: "tome"/);
assert.match(entry, /renderCharacterMenu\(characterBody, Hie, \(\) => V0\("tome"\)\)/);

// Exercise the same binary as the portable game, without a browser or GPU.
globalThis.document = { createElement: () => ({
  getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {} }),
}) };
globalThis.fetch = async path => new Response(await readFile('dist/' + path));
THREE.TextureLoader.prototype.loadAsync = async path => {
  const jpeg = await readFile('dist/' + path);
  assert.equal(jpeg.readUInt16BE(0), 0xffd8);
  return new THREE.Texture();
};
await loadWardrobe();

let actors = 0;
function inspect(group) {
  const skins = group.getObjectsByProperty('name', 'Blender NPC');
  assert.equal(skins.length, 1, group.name);
  const [skin] = skins;
  assert(skin.material.map && skin.isSkinnedMesh);
  const { position, skinIndex, skinWeight, uv, finish } = skin.geometry.attributes;
  assert.equal(finish.count, position.count);
  assert(finish.normalized && finish.array.includes(48) && finish.array.includes(226));
  const shader = { ...THREE.ShaderLib.standard, uniforms: {} };
  skin.material.onBeforeCompile(shader);
  assert.match(shader.fragmentShader, /roughnessFactor = vFinish/);
  assert.equal(position.count, uv.count);
  assert(position.count > 6000);
  assert(skin.geometry.index.array.every(i => i < position.count));
  group.updateMatrixWorld(true);
  for (let i = 0; i < position.count; i++) {
    assert(skinIndex.getX(i) < skin.skeleton.bones.length);
    assert(skinIndex.getY(i) < skin.skeleton.bones.length);
    assert(Math.abs(skinWeight.getX(i) + skinWeight.getY(i) - 1) < 1e-5);
    if (!(i % 79)) {
      const point = skin.getVertexPosition(i, new THREE.Vector3());
      assert(Number.isFinite(point.length()) && point.length() < 2.5);
    }
  }
  actors++;
}

for (const { sex, look } of [...HOUSEHOLDS, { sex: 'm', look: { child: true } }, { sex: 'f', look: { child: true } }]) {
  const rig = sex === 'f' ? buildWoman(look) : buildMan(look);
  const anim = sex === 'f' ? createWomanAnimator(rig) : createManAnimator(rig);
  skinFigure(rig.group, rig.cloth);
  anim.reset({ seat: 1 });
  anim.update(.05, { seat: 1, speak: true });
  inspect(rig.group);
}
for (const role of ROLES) {
  for (const woman of [true, false]) {
    const actor = createPerson({ id: 'check:' + role, role, woman, wear: ['spectacles', 'book'] });
    inspect(actor.group);
  }
}
for (const miller of [true, false]) {
  const actor = tradesman(buildMan, miller);
  actor.sway.userData.gesture(.1, 1, .8);
  inspect(actor.group);
}
assert(buildBabe().group.getObjectByName('Blender sleeping face'));
console.log('PASS Blender wardrobe, ' + actors + ' actors and cradle');

// Exercise the packaged watch with the same Three instance as the campus.
const { createWatch } = await import('../../dist/assets/watch.js');
const crowns = new Set();
for (const [name, scales] of [['Sir Nyros', 0x318979], ['Dame Kesra', 0xb55d40], ['Sir Oren', 0x497ba1]]) {
  const guard = createWatch({ name, scales, x: 0, y: -6, z: 45, facing: 0 });
  const root = guard.group;
  assert.equal(root.name, name);
  const pieces = root.getObjectsByProperty('isMesh', true);
  assert.equal(pieces.length, 6);
  for (const piece of pieces) {
    const { index, attributes } = piece.geometry;
    const count = attributes.position.count;
    for (const key of ['position', 'normal', 'color', 'finish', 'uv']) {
      assert.equal(attributes[key].count, count);
      assert(attributes[key].array.every(Number.isFinite), name + ' ' + key);
    }
    assert(index.array.every(i => i < count));
    assert(piece.castShadow && piece.receiveShadow);
  }
  const head = root.getObjectByName('Head');
  head.geometry.computeBoundingBox();
  crowns.add(head.geometry.boundingBox.max.y);
  const close = { x: 1, y: -6, z: 46 };
  guard.update(0, .1, close, false);
  const jaw = root.getObjectByName('Jaw');
  const resting = jaw.rotation.x;
  guard.update(2, .1, close, true);
  assert(root.visible && head.rotation.y > 0 && jaw.rotation.x > resting);
  assert(root.getObjectByName('Eyes').scale.y < .1);
  guard.update(3, .1, { ...close, y: 40 }, false);
  assert(!root.visible);
  guard.update(4, .1, close, false);
  assert(root.visible && root.getObjectByName('Eyes').scale.y === 1);
  assert.equal(jaw.rotation.x, resting);
}
assert.equal(crowns.size, 3);
console.log('PASS Dragonborn watch geometry, head tracking, speech, blinking and culling');
