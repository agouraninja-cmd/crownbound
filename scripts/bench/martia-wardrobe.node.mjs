// The simulation benches run without asset I/O. Exercise the production
// wardrobe path separately, including the street-to-close-up handoff.
import './ascent-dom.mjs';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { loadWardrobe } from '../../src/folk/wardrobe.js';
import { person, KINDS } from '../../src/scene/martia/townfolk.js';
import { streetFolk, MAX_NEARBY_WALKERS } from '../../src/scene/martia/streetFolk.js';
import { createCrowd, CROWD } from '../../src/scene/martia/crowd.js';
import { indoorWear } from '../../src/scene/martia/roomkit.js';
import { lampNight } from '../../src/scene/martia/lamplight.js';

assert.equal(streetFolk(), null);
globalThis.fetch = async path => new Response(await readFile('public/' + path));
THREE.TextureLoader.prototype.loadAsync = async () => new THREE.Texture();
await loadWardrobe();
let fabric;
function checkSkin(skin) {
  const { finish, position } = skin.geometry.attributes;
  assert.equal(finish.count, position.count);
  assert(skin.material.map && skin.material.isMeshStandardMaterial);
  assert.equal(skin.material.name, 'townsfolk');
  fabric ??= skin.material;
  assert.equal(fabric, skin.material);
  assert(finish.array.includes(48) && finish.array.includes(226));
  const p = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 37) {
    skin.getVertexPosition(i, p);
    assert(Number.isFinite(p.length()) && p.length() < 2.5);
  }
}
for (const kind of KINDS) {
  const npc = person(kind, { seed: 1 });
  npc.update(1/30);
  npc.group.updateMatrixWorld(true);
  checkSkin(npc.group.getObjectByName('townfolk-' + kind));
  npc.dispose();
}
for (const order of ['wizard', 'dragic', 'meric']) {
  for (const woman of [true, false]) {
    const npc = person('diner', { seed: 7, look: { order, woman, head: 'hood', headdress: 'hood' } });
    npc.update(1/30);
    npc.group.updateMatrixWorld(true);
    checkSkin(npc.group.getObjectByName('townfolk-diner'));
    assert(npc.group.getObjectByName('skin'), 'missing mantle clasp');
    npc.dispose();
  }
}
lampNight(true);
for (const material of [fabric, indoorWear(fabric, 1)]) {
  const shader = { ...THREE.ShaderLib.standard, uniforms: {} };
  material.onBeforeCompile(shader);
  assert.match(shader.vertexShader, /vFinish = finish/);
  assert.match(shader.fragmentShader, /roughnessFactor = vFinish/);
  assert.match(shader.fragmentShader, /uLampMap/);
  if (material !== fabric) assert.match(shader.fragmentShader, /totalEmissiveRadiance \*= diffuseColor.rgb/);
}

const lanes = [{ id: 'street', ax: -45, az: 0, bx: 45, bz: 0, half: 1.5, busy: 4, links: { a: [], b: [] } }];
const crowd = createCrowd({ lanes, seed: 7, max: 50, nearby: streetFolk() });
const all = new Set();
const distant = crowd.object.children[0];
for (let i = 0; i < 240; i++) {
  const him = { x: -30 + i*.25, z: 0, speed: 7.5 };
  crowd.update(1/30, him, 12, true);
  crowd.object.updateMatrixWorld(true);
  const detailed = crowd.object.children.filter(o => o.name.startsWith('street:'));
  assert(crowd.object.getObjectByName('street-shadows').count >= detailed.length);
  assert(detailed.length && detailed.length <= MAX_NEARBY_WALKERS);
  const walkers = crowd.walkers();
  const matrices = distant.skeleton.boneMatrices;
  const close = new Set(detailed.map(o => o.name));
  for (const w of walkers) {
    assert.equal(matrices[w.slot*CROWD.BONES*16+13] < 0, close.has('street:' + w.id));
  }
  for (const group of detailed) {
    const w = walkers.find(w => group.name === 'street:' + w.id);
    all.add(w.kind);
    assert.equal(group.position.x, w.x);
    assert.equal(group.position.z, w.z);
    if (i % 15 === 0) checkSkin(group.getObjectByName('Blender NPC'));
  }
}
assert(all.has('woman') && all.has('man') && all.has('child'));
crowd.update(1/30, {x: 30, z: 40}, 12, true);
assert.equal(crowd.object.children.length, 1);
crowd.dispose();
assert.equal(crowd.object.children.length, 0);
console.log('PASS Martia wardrobe, lighting, proximity and disposal', [...all]);
