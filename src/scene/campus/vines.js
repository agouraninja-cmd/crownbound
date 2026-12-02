import * as THREE from 'three';
import { makeBatch, soup, tintFaces, setSway, makeRng } from '../meshUtils.js';
import { withWind } from '../wind.js';

// Vines: green ivy hanging in strands from the bridges and the parapets of
// Highstrand, trailing over arches, with a few flowers in it (bougainvillea
// pink, jasmine white). One mesh for all of it, swaying in the wind (wind.js):
// a strand is rooted at its top and swings freer the further down it hangs.
//
//   buildVines(strands, { seed }) → THREE.Mesh
//   strand: { x, y, z, len, out: [nx, nz] (the face it hangs from, outward), spread }
//     a curtain of `spread` (default 1) units' width of hanging vine, from
//     (x, y, z) down `len`, kept a hand's breadth off the wall
//   drape(from, to, y, out): strands spaced along a ledge from `from` to `to` — the usual way

const LEAVES = [0x3f7a35, 0x4f8a3c, 0x5f9a45, 0x6aa84f, 0x447f3a, 0x588f3f];
const BLOOMS = [0xe0679a, 0xe885b0, 0xf4efe2, 0xd95a8c];

export function drape(from, to, y, out, { every = 0.55, len = [1.2, 3.4], rng = Math.random, gaps = 0.25 } = {}) {
  const strands = [];
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const span = Math.hypot(dx, dz);
  const n = Math.max(1, Math.round(span / every));
  for (let i = 0; i <= n; i++) {
    if (rng() < gaps) continue; // the ivy is patchy: here a gap, there a long fall
    const k = i / n;
    strands.push({
      x: from[0] + dx * k + (rng() - 0.5) * 0.2,
      y,
      z: from[1] + dz * k + (rng() - 0.5) * 0.2,
      len: len[0] + (len[1] - len[0]) * Math.pow(rng(), 1.4),
      out,
      spread: 0.4 + rng() * 0.4,
    });
  }
  return strands;
}

export function buildVines(strands, { seed = 7 } = {}) {
  const rng = makeRng(seed);
  const batch = makeBatch({ sway: true });
  const leaf = new THREE.TetrahedronGeometry(1.15, 0); // four faces a leaf: there are many thousands of them
  for (const s of strands) {
    const [nx, nz] = s.out;
    // the along-the-wall way, for the curtain's breadth
    const ax = -nz;
    const az = nx;
    const clusters = Math.max(3, Math.round(s.len / (s.liana ? 0.24 : 0.19)));
    const colour = LEAVES[Math.floor(rng() * LEAVES.length)];
    for (let i = 0; i < clusters; i++) {
      const k = i / clusters;
      const drop = k * s.len;
      const width = (s.spread ?? 0.6) * (1 - k * 0.65); // thick at the root, thinning to a tendril
      const side = (rng() - 0.5) * width;
      const wobble = Math.sin(k * 7 + s.x) * 0.06;
      const off = 0.08 + rng() * 0.12 + k * 0.05; // a hand's breadth off the face
      const size = (0.09 + rng() * 0.07) * (1 - k * 0.35);
      const g = soup(leaf.clone());
      const tint = rng() < 0.06 && k < 0.8 ? BLOOMS[Math.floor(rng() * BLOOMS.length)] : colour;
      tintFaces(g, (cx, cy, cz, ny, c) => {
        c.setHex(tint);
        c.multiplyScalar(0.86 + ny * 0.18 + (rng() - 0.5) * 0.1);
      });
      batch.add(g, {
        x: s.x + ax * (side + wobble) + nx * off,
        y: s.y - drop,
        z: s.z + az * (side + wobble) + nz * off,
        rx: rng() * 3,
        ry: rng() * 3,
        s: size,
        sy: size * (0.55 + rng() * 0.3),
      });
      // the sway: by how far down the strand this leaf hangs (set once it is placed: world height)
      const top = s.y;
      setSway(g, (vx, vy) => Math.min(1, Math.max(0, (top - vy) / Math.max(1.5, s.len))) * 0.9);
    }
  }
  const mat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.16);
  const mesh = batch.build(mat, { cast: false, receive: true }); // (ivy's shadow is lost in the wall's own)
  mesh.name = 'vines';
  return mesh;
}
