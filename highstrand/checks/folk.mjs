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
