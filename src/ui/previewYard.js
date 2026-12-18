import * as THREE from 'three';
import { buildTrainingYard } from '../scene/trainingYard.js';
import { addOak, addPine } from '../scene/scatter.js';
import { addBush } from '../scene/flora.js';
import { plantTufts, tuftGeometry } from '../scene/greenery.js';
import { grassTint } from '../scene/grass.js';
import { fbm2, makeBatch, makeRng, smoothstep, soup, tintFaces } from '../scene/meshUtils.js';

// Sir Warin’s yard, with room down the middle for a long cast. The rail and
// pavilion are scenery only, with no targets or colliders in the live world.
export function buildPreviewYard(scene) {
  const { group, brazier } = buildTrainingYard({ x: 3, z: 0, halfX: 14, halfZ: 13.5, terrainHeight: () => 0, seed: 4117 });
  brazier.glow.removeFromParent(); // daylight throughout
  group.rotation.y = -Math.PI / 2;
  scene.add(group);

  const rng = makeRng(127);
  const surface = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const earth = new THREE.Color(0xaa906f);
  const ground = new THREE.PlaneGeometry(60, 60, 48, 48).rotateX(-Math.PI / 2).translate(0, 0, 3);
  const pos = ground.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + (rng() - 0.5) * 0.6;
    const z = pos.getZ(i) + (rng() - 0.5) * 0.6;
    const rise = smoothstep(Math.max(Math.abs(x), Math.abs(z - 3)), 17, 29);
    pos.setXYZ(i, x, rise * (2 + fbm2(x * 0.16, z * 0.16) * 4), z);
  }
  // The grass wears through to earth underfoot, as in the glade.
  const floor = new THREE.Mesh(tintFaces(soup(ground), (x, y, z, ny, out) => {
    const patch = fbm2(x * 0.45 + 17.3, z * 0.45 - 3.8, 2);
    const worn = 1 - smoothstep(Math.hypot(x, (z - 3) * 0.7) + (patch - 0.5) * 4, 3, 7);
    const shade = smoothstep(Math.max(Math.abs(x), Math.abs(z - 3)), 10, 18);
    grassTint(x, z, out).lerp(earth, 0.1 + worn * 0.85).multiplyScalar(0.71 + patch * 0.54 - shade * 0.62);
  }), surface);
  floor.geometry.computeVertexNormals();
  floor.receiveShadow = true;
  scene.add(floor);

  // Two staggered rows of Brackenwood trees, in a single draw call.
  const trees = makeBatch();
  for (const depth of [0, 6]) {
    for (let i = -4; i <= 6; i++) {
      const far = 15 + depth + rng() * 4;
      const along = i * 3 + rng() * 2;
      const plant = rng() < 0.45 ? addOak : addPine;
      plant(trees, rng, { x: -far, z: along, s: 0.8 + rng(), ry: rng() * 6 }, 0, { detail: 0 });
      addPine(trees, rng, { x: -along, z: far + 3, s: 0.9 + rng(), ry: rng() * 6 }, 0);
    }
  }
  for (let i = -2; i <= 5; i++) {
    addBush(trees, rng, -15, i * 3, 0.7 + rng(), 0);
    addBush(trees, rng, i * 3 - 4, 18, 0.7 + rng(), 0);
  }
  scene.add(trees.build(surface, { cast: false, receive: false }));

  const blades = tuftGeometry(rng, { blades: 5, height: 0.22, width: 0.034, splay: 0.45 });
  const spots = Array.from({ length: 450 }, () => {
    const a = rng() * Math.PI;
    const r = 5 + rng() * 9;
    return { x: -Math.sin(a) * r, z: 3 + Math.cos(a) * r * 1.25, size: rng() + 0.35, ry: rng() * 6, tall: 1, dry: rng() * 0.4, tone: 0.86 };
  });
  scene.add(plantTufts(blades, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), spots, () => 0));

  scene.background = new THREE.Color(0xd6e0e9);
  scene.fog = new THREE.Fog(scene.background, 8, 43);
  const sun = new THREE.DirectionalLight(0xffe8cb, 2.75);
  sun.position.set(11, 12, 1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 38 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0005;
  scene.add(sun, new THREE.HemisphereLight(0xcfe3f6, 0xa98c60, 1.55));
}
