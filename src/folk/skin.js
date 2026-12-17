import { fitAccessories } from './wardrobe.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// One draw call a villager. A figure of the folk (figure.js, man.js) is built
// as the player is — every joint a Group with a baked mesh of its own — which
// is a dozen and more draw calls for one person, and twice that under the
// sun's shadow pass. That is nothing for three neighbours; for a village of
// them it is the whole frame. skinFigure() folds every piece that is always
// drawn into ONE mesh whose vertices each ride the joint they were built on:
// a SkinnedMesh with rigid weights, its bones the figure's own Groups. The
// animator goes on turning those Groups exactly as before and knows nothing
// of it — the figure looks and moves the same, and costs one call.
//
// Left as they are: whatever is hidden when this is called, itself or
// anything it hangs from (the work in her lap, a tool in his hand — the
// pieces an animator shows and hides), and anything not wearing `material`.
// They still hang on their joints and are drawn only while shown.
//
//
// The same fold serves anything that is many small pieces each turning with a
// Group of its own: the village's door leaves are one skin too (village.js).
//
//   root      the figure's group (rig.group), in the pose it was built in
//   material  the figure's own cloth (rig.cloth): only meshes wearing it are folded
//   wear      what the skin itself wears (left out: `material`) — a material no unskinned mesh shares, or the
//             renderer changes programs each time it goes from the one kind to the other
//   shadow    whether the skin throws a shadow (it always takes one)
// Returns the SkinnedMesh (a child of root).

// In the sun's shadow pass three draws every mesh with ONE shared depth material, and has to change that
// material's program each time it goes from an unskinned mesh to a skinned one or back — once or twice a villager
// a frame, with a village of them. Every skin is given this depth material of its own instead, so neither changes.
const SKIN_DEPTH = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });

export function skinFigure(root, material, { wear = material, shadow = true } = {}) {
  const actor = fitAccessories(root, shadow);
  root.updateMatrixWorld(true);
  const toRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const m4 = new THREE.Matrix4();
  const bones = [];
  const geos = [];
  const folded = [];
  const shown = (o) => {
    for (let p = o; p && p !== root.parent; p = p.parent) if (!p.visible) return false;
    return true;
  };
  root.traverse((o) => {
    if (!o.isMesh || o.material !== material || !shown(o)) return;
    const bone = o.parent; // the joint this piece turns with
    let index = bones.indexOf(bone);
    if (index < 0) index = bones.push(bone) - 1;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(m4.multiplyMatrices(toRoot, o.matrixWorld)); // into the root's frame, as it stands now
    for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'color') geo.deleteAttribute(name);
    const n = geo.attributes.position.count;
    const skinIndex = new Uint16Array(n * 4);
    const skinWeight = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      skinIndex[i * 4] = index;
      skinWeight[i * 4] = 1;
    }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
    geos.push(geo);
    folded.push(o);
  });
  if (!geos.length) return actor;
  for (const o of folded) {
    o.parent.remove(o);
    o.geometry.dispose();
  }
  const skinned = new THREE.SkinnedMesh(mergeGeometries(geos, false), wear);
  skinned.name = 'skin';
  skinned.castShadow = shadow;
  skinned.receiveShadow = true;
  skinned.customDepthMaterial = SKIN_DEPTH;
  root.add(skinned);
  skinned.updateMatrixWorld(true);
  // the joints themselves are the bones: bound as they stand, each carries its own pieces from here on
  skinned.bind(new THREE.Skeleton(bones));
  // whatever the pose, he is within a pace or two of his own feet: no sphere to be worked out again each frame
  skinned.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.8, 0), 2.2);
  return actor ?? skinned;
}
