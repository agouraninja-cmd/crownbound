import * as THREE from 'three';
import { makeRng } from '../meshUtils.js';

// Use the Blender models and wind shaders already loaded by Brackenwood. Only
// the instance buffers belong to this grove. The village and the city can hide
// their own trees independently, with no second texture or mesh download.
export function gardenPlants(scene, trees, seed = 317) {
  const library = scene.children.find(o => o.name === 'Brackenwood');
  if (!library) return null;
  const group = new THREE.Group();
  group.name = 'martia-grove';
  const rng = makeRng(seed);
  const clusters = new Map();
  function put(name, matrix, color) {
    if (!clusters.has(name)) clusters.set(name, []);
    clusters.get(name).push({ matrix, color });
  }
  for (const { x, y = 0, z, s = 1, kind = 'oak', ry = rng() * 6.283 } of trees) {
    const tree = new THREE.Matrix4().makeRotationY(ry)
      .scale(new THREE.Vector3(s, s * (.9 + .17 * rng()), s)).setPosition(x, y - .045, z);
    put(kind + '-bark', tree);
    put(kind + '-leaves', tree, new THREE.Color(.72 + rng() * .58, .76 + rng() * .33, .72 + rng() * .39));
    // Small clusters of fern crowns and finer runners around the roots.
    for (let i = 0; i < 24; i++) {
      const a = rng() * Math.PI * 2, r = (.33 + rng() * 1.13) * s;
      const size = (.38 + .56 * rng()) * s;
      const sprig = new THREE.Matrix4().makeRotationY(a)
        .scale(new THREE.Vector3(size, size * (.84 + rng() * .48), size))
        .setPosition(x + r * Math.cos(a), y, z + r * Math.sin(a));
      put(i < 3 ? 'fern' : 'sward', sprig, new THREE.Color(.87, .92, 1.03).multiplyScalar(.71 + .48 * rng()));
    }
  }
  for (const [name, places] of clusters) {
    const source = library.children.find(o => o.name === name || o.name.startsWith(name + ':'));
    if (!source) {
      if (name === 'fern' || name === 'sward') continue;
      return null;
    }
    const mesh = new THREE.InstancedMesh(source.geometry, source.material, places.length);
    mesh.name = 'martia-' + name;
    mesh.castShadow = source.castShadow;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = source.customDepthMaterial;
    places.forEach(({ matrix, color }, i) => {
      mesh.setMatrixAt(i, matrix);
      if (color) mesh.setColorAt(i, color);
    });
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  return group;
}
