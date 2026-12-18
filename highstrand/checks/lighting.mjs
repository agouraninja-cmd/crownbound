import assert from 'node:assert/strict';
import '../../scripts/bench/ascent-dom.mjs';
import * as village from 'three';
import * as mountain from '../../dist/assets/shared-three.js';
import { makeRng } from '../../src/scene/noise.js';

const lowlands = await import('../../src/scene/sky.js');
const highlands = await import('../../dist/assets/lighting.js');
const clock = hour => new Date(2026, 5, 3, hour);
const turn = .45 + Math.PI/2;
const create = (lib, build, highland) => {
  const scene = new lib.Scene();
  const sky = build.createSky(scene, () => clock(12), highland ? {turn, highland} : {});
  const clouds = scene.getObjectByName('clouds');
  const stars = scene.getObjectByName('stars');
  const mat = clouds.material;
  const eye = new lib.PerspectiveCamera(60, 1.6, .1, 1000);
  eye.position.set(22,8,-16);
  assert.equal(mat.depthTest, true);
  assert.equal(mat.depthWrite, false);
  assert.equal(mat.side, village.BackSide);
  assert.equal(mat.uniforms.field.value.format, village.RedFormat);
  assert(clouds.renderOrder > stars.renderOrder && clouds.renderOrder < 0);
  assert.equal(scene.children.filter(o => o.isLight && o.castShadow).length, 1);
  assert(!stars.visible && sky.state.keyPower > 2.5);
  const drift = mat.uniforms.drift.value.clone();
  const lit = mat.uniforms.bright.value.clone();
  sky.update(.1, new lib.Vector3(), eye);
  assert(clouds.parent.position.equals(eye.position));
  assert(mat.uniforms.drift.value.distanceTo(drift) > 0);
  assert.equal(clouds.rotation.y, 0);
  sky.setClock(clock(0));
  assert(stars.visible && sky.state.moonlit);
  assert(mat.uniforms.bright.value.r < lit.r);
  assert(sky.state.keyPower < 1.5);
  return sky;
};
const a = create(village, lowlands, false);
const b = create(mountain, highlands, true);
for (const hour of [5,6,7,12,17,18,19,22]) {
  a.setClock(clock(hour));
  b.setClock(clock(hour));
  assert.equal(a.state.keyPower,b.state.keyPower);
  assert.equal(a.state.moonLit,b.state.moonLit);
  assert.equal(highlands.daylight.sunAlt,b.state.sunAlt);
  const north = a.state.sun.clone().applyAxisAngle(new village.Vector3(0,1,0),turn);
  assert(north.distanceTo(b.state.sun) < 1e-6);
}

const { renderLandscape } = highlands;
let calls = 0;
const fallback = {
  domElement: {width:1024,height:768}, getContext:()=>({}),
  extensions: {has:()=>false}, render() { calls++; }
};
renderLandscape(fallback, new mountain.Scene(), new mountain.PerspectiveCamera(), new mountain.Vector3());
assert.equal(calls,1);

const { plantPot } = await import('../../dist/assets/planters.js');
const pot = new mountain.Group();
const rng = makeRng(739), reference = makeRng(739);
plantPot(pot, {x:2,y:-6,z:4,r:.5,bloom:0xfe9088,rng},
  (geo, color, pos) => {
    const obj = new mountain.Mesh(geo, new mountain.MeshBasicMaterial({color}));
    obj.position.set(pos.x, pos.y, pos.z);
    return obj;
  }, color=>color);
for (let i=0; i<29; i++) reference();
assert.equal(rng(), reference(), 'planters must preserve the surrounding layout');
for (const mesh of pot.children) {
  assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
  mesh.geometry.computeBoundingBox();
  assert(mesh.position.y+.5*mesh.geometry.boundingBox.min.y >= -6.01);
}
console.log('PASS daylight and cloud motion across the pass, graphics fallback and campus planter placement');
