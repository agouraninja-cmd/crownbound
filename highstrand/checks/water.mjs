import assert from 'node:assert/strict';
import { G as Group, C as Color, aj as Texture } from '../../dist/assets/three-CJIW60EQ.js';
import { createWater, fountain } from '../../dist/assets/water.js';

const waves = new Texture(new Uint8Array(4), 1, 1);
const veil = new Color(0xffffff);
const water = createWater(waves, veil, { x0:-22.8, x1:-16.2, lip:14, foot:-41.7 }, { sill:-40.4 });
const group = new Group();
fountain(group, water);
const [lower, upper, jets] = group.children;
assert.equal(lower.material, water.near);
assert.equal(upper.material, water.near);
assert.equal(water.far.transparent, false);
assert.equal(water.far.defines.VALLEY, 1);
for (const mat of [water.near, water.far, jets.material]) {
  const shader = {
    uniforms: {},
    vertexShader: '#include <project_vertex>',
    fragmentShader: '#include <color_fragment>\n#include <normal_fragment_maps>\n#include <opaque_fragment>',
  };
  mat.onBeforeCompile(shader);
  assert.equal(shader.uniforms.waves.value, waves);
  assert.equal(shader.uniforms.clock, water.clock);
  assert.equal(shader.uniforms.waterLight.value, veil);
  assert.match(shader.fragmentShader, /texture2D\(waves/);
  assert.match(shader.fragmentShader, /#include <opaque_fragment>/);
}
const { position, uv } = jets.geometry.attributes;
for (const attr of Object.values(jets.geometry.attributes)) assert(attr.array.every(Number.isFinite));
assert(jets.geometry.index.array.every(i => i < position.count));
// Opposite sides of each jet should average to its ballistic centreline.
// Time of flight is recorded in UV.y to animate the falling water.
let count = 0;
for (let i=0; i<position.count; i+=7) {
  const mid = axis => (position[axis](i)+position[axis](i+3))/2;
  const t = uv.getY(i);
  if (t === 0) count++;
  const basin = count <= 10 ? lower : upper;
  const start = count <= 10 ? upper.position.y : 3.10;
  assert(Math.abs(mid('getY') - (start - 4.905*t*t)) < 1e-5);
  if (i + 7 === position.count || !uv.getY(i+7)) {
    assert(Math.abs(mid('getY') - basin.position.y) < 1e-5);
    assert(Math.hypot(mid('getX'),mid('getZ')) < basin.geometry.parameters.radius);
  }
}
assert.equal(count, 18);
console.log('Water uses the shared wave field and all fountain jets land inside their basins.');
