// Exercise the merged geometry used by the browser, including material patches
// layered on the indoor glow and the night lighting. Read the actual scan paths.
import './ascent-dom.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as THREE from 'three';
import { PLAN } from '../../src/scene/martia/plan.js';
import { toWorld } from '../../src/scene/realm.js';
import { gardenPlants } from '../../src/scene/martia/garden.js';
import { bakeRoomLight } from '../../src/scene/martia/roomLight.js';

// A candle lights its table most, a lantern lights the upper walls and the
// room stays dark beyond both. Rotated benches and seats shade the floor.
const map = bakeRoomLight(
  { x0: -4, x1: 4, z0: -8, z1: 0 },
  [{ x: -2, y: .89, z: -6, size: .7 }, { x: 2, y: 2.35, z: -2, size: 1.25 }],
  [{ mx: 0, mz: -4, hx: 1, hz: .2, f: Math.PI / 2 }],
  [{ mx: 2, mz: -5 }],
);
function sample(x, z) {
  const { width, data } = map.image;
  const offset = (Math.floor((z + 8) * 8) * width + Math.floor((x + 4) * 8)) * 4;
  return data.slice(offset, offset + 4);
}
const candle = sample(-2, -6), lantern = sample(2, -2);
assert(candle[1] > candle[0] && candle[0] > candle[2]);
assert(lantern[2] > lantern[1] && lantern[1] > lantern[0]);
assert(sample(0, -3.2)[3] > sample(.8, -4)[3]);
assert(sample(2, -5)[3] > 0);
assert(sample(-3.7, -.3).every(v => v === 0));
map.dispose();

const paths = new Set();
document.baseURI = 'http://localhost/';
const original = THREE.TextureLoader.prototype.load;
THREE.TextureLoader.prototype.load = function (path) {
  assert(existsSync('public/' + path), path);
  assert(!paths.has(path), 'Duplicate scan ' + path);
  paths.add(path);
  return new THREE.Texture();
};
const { buildMartia } = await import('../../src/scene/martia/city.js');
THREE.TextureLoader.prototype.load = original;
delete document.baseURI;
const scene = new THREE.Scene();
const city = await buildMartia({ scene, plan: PLAN });
city.furnishAll();
const surfaces = new Set();
city.root.traverse(o => {
  if (o.material?.userData.martiaSurface) surfaces.add(o.material);
});
assert.deepEqual(new Set([...surfaces].map(m => m.userData.martiaSurface)), new Set(['building','inside','street','glass']));
assert(paths.size >= 14);
let heights;
for (const night of [0, 1]) {
  city.setNight(night);
  const roomMaps = new Set();
  for (const material of surfaces) {
    const style = material.userData.martiaSurface;
    const shader = { ...THREE.ShaderLib[material.isMeshBasicMaterial ? 'basic' : 'lambert'], uniforms: {} };
    material.onBeforeCompile(shader, null);
    const { vertexShader, fragmentShader, uniforms } = shader;
    assert(vertexShader.includes('vTownPos ='));
    assert(fragmentShader.includes(style === 'glass' ? 'reflect(' : 'textureGrad('));
    if (style !== 'glass') {
      assert(uniforms.uLampMap.value.isTexture);
      assert.equal('MARTIA_LAMPLIGHT' in (material.defines ?? {}), !!night);
    }
    if (material.userData.floor) {
      assert.equal(style, 'inside');
      assert.equal(uniforms.uFlagstones.value, material.userData.floor === 'flags');
      assert(fragmentShader.includes('texture2D(uRoomLight'));
      assert(uniforms.uRoomLight.value.isDataTexture);
      roomMaps.add(uniforms.uRoomLight.value);
    }
    if (uniforms.uTownHeights) {
      heights ??= uniforms.uTownHeights.value;
      assert.equal(heights, uniforms.uTownHeights.value);
    }
    for (const [, name] of fragmentShader.matchAll(/textureGrad\((\w+),/g)) {
      const scan = uniforms[name].value;
      assert(scan.isTexture && scan.wrapS === THREE.RepeatWrapping && scan.wrapT === THREE.RepeatWrapping, name);
    }
  }
  assert(roomMaps.size >= 7, 'Separate light maps for the four restaurants, bar, vault and smithy');
}
assert(heights.generateMipmaps && heights.image.data.includes(0) && heights.image.data.some(h => h > 150));

// A late arrival of the Brackenwood models should replace the simple crowns.
// Never move or dispose the originals when the island gardens disappear.
const tree = { x: 2, y: 3, z: 4, kind: 'birch' };
assert.equal(gardenPlants(scene, [tree]), null);
const library = new THREE.Group();
library.name = 'Brackenwood';
scene.add(library);
for (const name of ['birch-bark', 'birch-leaves', 'oak-bark', 'oak-leaves', 'sward:0:0', 'fern:1:0']) {
  const source = new THREE.InstancedMesh(new THREE.BoxGeometry(), new THREE.MeshLambertMaterial(), 1);
  source.name = name;
  library.add(source);
}
const grove = gardenPlants(scene, [tree], 200);
assert.equal(grove.children.length, 4);
const bark = grove.getObjectByName('martia-birch-bark');
assert.equal(bark.geometry, library.children[0].geometry);
assert.equal(bark.material, library.children[0].material);
const g = PLAN.SITES.garden;
const update = (x,z) => city.update(.3, { ...toWorld(x,z), y: 0 });
update((g.x0 + g.x1)/2, (g.z0 + g.z1)/2);
assert(city.root.getObjectByName('martia-grove').visible);
assert(!city.root.getObjectByName('martia-garden-trees').visible);
for (let i = 0; i < 8; i++) update(0,-110);
assert(!city.root.getObjectByName('martia-grove').visible);
assert(city.root.getObjectByName('martia-hearths').geometry.attributes.alpha.array.some(a => a > 0));
console.log('Martia surfaces passed for', paths.size, 'scans,', surfaces.size, 'materials, daylight, lamplight, chimney smoke and garden detail.');
