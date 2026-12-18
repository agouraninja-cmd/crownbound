import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = 2 * Math.PI;
const cube = new THREE.BoxGeometry();

// One indexed draw per finish per moving part. Small things (the teeth of
// the clock, spines, inlaid dots) cost no separate calls or scene nodes.
export function batch(parent, name, x = 0, y = 0, z = 0, turn = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = turn;
  group.name = name;
  parent.add(group);
  const parts = new Map();
  function piece(material, color, geo, x, y, z, rx = 0, ry = 0, rz = 0) {
    const c = new THREE.Color(color);
    // Three's polyhedra come without an index, even when the other pieces
    // sharing their material are indexed.
    if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i));
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (rx) geo.rotateX(rx);
    if (ry) geo.rotateY(ry);
    if (rz) geo.rotateZ(rz);
    geo.translate(x, y, z);
    if (!parts.has(material)) parts.set(material, []);
    parts.get(material).push(geo);
  }
  return {
    group, piece,
    box: (m, c, x, y, z, w, h, d, rz = 0, ry = 0) =>
      piece(m, c, new THREE.BufferGeometry().copy(cube).scale(w, h, d), x, y, z, 0, ry, rz),
    post: (m, c, x, y, z, r, h, base = r) => piece(m, c, new THREE.CylinderGeometry(r, base, h, 16), x, y, z),
    ball: (m, c, x, y, z, r) => piece(m, c, new THREE.SphereGeometry(r, 14, 10), x, y, z),
    hoop: (m, c, x, y, z, r, tube, rx = 0, ry = 0, arc = TAU) =>
      piece(m, c, new THREE.TorusGeometry(r, tube, 6, 48, arc), x, y, z, rx, ry),
    finish() {
      for (const [material, pieces] of parts) {
        const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
        mesh.receiveShadow = !material.isMeshBasicMaterial;
        group.add(mesh);
        for (const p of pieces) p.dispose();
      }
      parts.clear();
      return group;
    },
  };
}

// Soft-edged glints, also used horizontally for contact shade below props.
export function makeSpot() {
  const size = 64, bytes = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) + .5) / size * 2 - 1, y = (Math.floor(i / size) + .5) / size * 2 - 1;
    bytes.set([255, 255, 255, Math.round(255 * Math.max(0, 1 - Math.hypot(x, y)) ** 2)], i * 4);
  }
  const texture = new THREE.DataTexture(bytes, size, size);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
