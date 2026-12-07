import * as THREE from 'three';
import { mesh, tone, soup, roughen, tintFaces, tintVerts, setSway, raggedCone, smoothstep, hash2, paint } from './meshUtils.js';
import { box } from './kit.js';
import { span } from './toft.js';
import { grassTint } from './grass.js';

// The greenery of the road and the Foregate: a rail fence, three kinds of
// tree and an old holly, grass tufts and wildflowers. These were written in
// the old town's file (hollin.js, now foregate.js) and are taken from here by
// roadside.js (the east road's dressing) and foregate.js alike; the city's
// garden may plant with them too. MOVED UNCHANGED (2026-12-07): every builder
// draws from the rng it is handed, in the order it always did, so the road's
// seeded trees, fences, grass and flowers — and the colliders that stand
// under them — are what they were. Add a new plant as a new function; never
// add a draw to one of these.
//
//   railFence(g, ground, pts, opts, rng) → [{ x, z, half, rotY }]   posts and rails into g; the runs that stop a man
//   oak / pine / birch / holly(batch, rng, t, y, opts)             one tree into a batch (meshUtils makeBatch), t = { x, z, ry, s }
//   tuftGeometry(rng, { blades, height, width, splay, bend })      one tuft's blades: { position, color, sway }
//   plantTufts(tuft, material, spots, ground) → Mesh               that tuft at every spot, one mesh
//   FLOWERS, flowerGeometry(rng, [petal, heart])                   five wildflowers; one bloom's geometry

// ---------- a fence ----------

// a post-and-rail fence along a run of points, its posts every `pace`; returns the turned rects that stop a man
export function railFence(g, ground, pts, { pace = 2.1, rails = [0.5, 0.98], post = 1.28 } = {}, rng) {
  const solid = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / pace));
    for (let k = 0; k <= n; k++) {
      if (k === n && i < pts.length - 2) continue;
      const x = x0 + ((x1 - x0) * k) / n;
      const z = z0 + ((z1 - z0) * k) / n;
      g.add(mesh(box(0.13, post + 0.4, 0.13), tone(0x6e6150, 0.85 + rng() * 0.3), { x, y: ground(x, z) + post / 2 - 0.2, z, ry: rng() * 0.3, rz: (rng() - 0.5) * 0.05 }));
      if (k < n) {
        const xn = x0 + ((x1 - x0) * (k + 1)) / n;
        const zn = z0 + ((z1 - z0) * (k + 1)) / n;
        for (const y of rails) span(g, [x, ground(x, z) + y, z], [xn, ground(xn, zn) + y + (rng() - 0.5) * 0.04, zn], 0.09, 0.06, tone(0x8a7a62, 0.85 + rng() * 0.3));
      }
    }
    solid.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, half: len / 2, rotY: Math.atan2(z1 - z0, x1 - x0) });
  }
  return solid;
}

// ---------- growing things ----------

const col = (hex) => new THREE.Color(hex);
const BARK = col(0x6e553d);
const LEAF = [[col(0x3c6b33), col(0x7da446)], [col(0x487636), col(0x93b04f)], [col(0x55782f), col(0xa6b556)]];
const PINE = [[col(0x29522f), col(0x4f7f3e)], [col(0x2f5c36), col(0x5d8c46)], [col(0x28503f), col(0x4a7d5c)]];
const BIRCH_BARK = col(0xd8d0bd);
const BIRCH_LEAF = [col(0x7a933f), col(0xc6c75c)];
const HOLLY_LEAF = [col(0x1f3a24), col(0x3f6a3c)];
const BERRY = col(0xb8241c);
const swayBy = (height) => (x, y) => Math.pow(Math.max(0, y) / height, 1.7);

function trunk(batch, place, height, top, base, bark, sway, seg = 6) {
  // (a far tree's trunk, four-sided: one length, its ends never seen)
  const t = soup(seg < 5 ? new THREE.CylinderGeometry(top, base, height, seg, 1, true) : new THREE.CylinderGeometry(top, base, height, seg, 2));
  t.translate(0, height / 2, 0);
  tintFaces(t, (x, y, z, ny, out) => out.copy(bark).multiplyScalar(0.86 + hash2(Math.round(x * 90 + y * 37), Math.round(z * 90)) * 0.28));
  setSway(t, sway);
  batch.add(t, place);
}
function blob(batch, place, { x, y, z, r, shade, light, sway, detail = 1, seed }) {
  const g = soup(new THREE.IcosahedronGeometry(r, detail));
  roughen(g, r * 0.14, seed);
  g.scale(1, 0.84, 1);
  g.translate(x, y, z);
  tintFaces(g, (fx, fy, fz, ny, out) => {
    const jit = hash2(Math.round(fx * 53 + seed), Math.round(fz * 53 + fy * 29)) * 0.22;
    out.copy(shade).lerp(light, Math.min(1, smoothstep(ny, -0.35, 0.85) * 0.85 + jit));
  });
  setSway(g, sway);
  batch.add(g, place);
}
export function oak(batch, rng, t, y, { detail = 1, blobs = 0, bole = true, seg = 6 } = {}) {
  const [shade, light] = LEAF[Math.floor(rng() * LEAF.length)];
  const stem = 1.9 + rng() * 0.6;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(stem + 2.9);
  if (bole) trunk(batch, place, stem + 0.9, 0.14, 0.28, BARK, sway, seg);
  const n = blobs || 4 + Math.floor(rng() * 2);
  const seed = Math.round(t.x * 7 + t.z * 13);
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rng() * 0.6;
    const out = 0.75 + rng() * 0.45;
    blob(batch, place, { x: Math.cos(a) * out, y: stem + 1.15 + rng() * 0.5, z: Math.sin(a) * out, r: 1.0 + rng() * 0.4, shade, light, sway, detail, seed: seed + k });
  }
  blob(batch, place, { x: 0, y: stem + 2.0, z: 0, r: 1.15 + rng() * 0.3, shade, light, sway, detail, seed: seed + 9 });
}
export function pine(batch, rng, t, y, { boughs = 5, spokes = 7, bole = true, seg = 5 } = {}) {
  const [shade, light] = PINE[Math.floor(rng() * PINE.length)];
  const height = 5.0 + rng() * 1.3;
  const reach = 1.25 + rng() * 0.4;
  const clear = 1.3 + rng() * 0.6;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(height);
  if (bole) trunk(batch, place, height * 0.7, 0.06, 0.2, BARK, sway, seg);
  const boughH = ((height - clear) / boughs) * 1.8;
  let at = clear;
  for (let k = 0; k < boughs; k++) {
    const f = k / (boughs - 1);
    const r = reach * (1 - f * 0.8);
    const h = boughH * (1 - f * 0.12);
    const g = raggedCone(r, h, spokes, rng);
    const tn = 0.92 + rng() * 0.16;
    tintVerts(g, (x, vy, z, out) => out.copy(shade).multiplyScalar(0.8).lerp(light, smoothstep(Math.hypot(x, z) / r, 0.2, 1) * (0.55 + f * 0.35)).multiplyScalar(tn));
    g.translate(0, at, 0);
    setSway(g, sway);
    batch.add(g, place);
    at += h * 0.5;
  }
}
export function birch(batch, rng, t, y, { detail = 1 } = {}) {
  const stem = 3.0 + rng() * 0.8;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(stem + 1.9);
  const b = soup(new THREE.CylinderGeometry(0.06, 0.12, stem + 0.6, 6, 4));
  b.translate(0, (stem + 0.6) / 2, 0);
  tintFaces(b, (x, fy, z, ny, out) => {
    const fleck = hash2(Math.round(x * 71 + fy * 43), Math.round(z * 71 + t.x * 3));
    out.copy(fleck > 0.8 ? col(0x3d362e) : BIRCH_BARK).multiplyScalar(0.92 + fleck * 0.1);
  });
  setSway(b, sway);
  batch.add(b, place);
  const seed = Math.round(t.x * 11 + t.z * 5);
  for (let k = 0; k < 4; k++) {
    const a = rng() * Math.PI * 2;
    const out = k === 3 ? 0 : 0.35 + rng() * 0.35;
    blob(batch, place, { x: Math.cos(a) * out, y: stem + 0.2 + k * 0.5, z: Math.sin(a) * out, r: 0.62 + rng() * 0.28, shade: BIRCH_LEAF[0], light: BIRCH_LEAF[1], sway, seed: seed + k, detail });
  }
}
// The great holly of the Foregate: old and broad, dark and glossy, berried red.
export function holly(batch, rng, t, y) {
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = (x, yy) => Math.pow(Math.max(0, yy) / 6, 1.7) * 0.4;
  trunk(batch, place, 2.2, 0.16, 0.32, col(0x7d7466), sway, 7);
  const masses = [[0, 1.75, 0, 1.5], [0.95, 2.1, 0.3, 1.15], [-0.85, 2.2, -0.4, 1.2], [0.2, 2.3, -0.95, 1.1], [-0.3, 2.2, 0.95, 1.1], [0.1, 3.3, 0.1, 1.2], [-0.1, 4.3, 0.05, 0.9], [0.05, 5.1, 0.0, 0.55]];
  masses.forEach(([x, yy, z, r], k) => blob(batch, place, { x, y: yy, z, r, shade: HOLLY_LEAF[0], light: HOLLY_LEAF[1], sway, seed: 77 + k }));
  // the berries, in clusters over the crown's skin
  for (let i = 0; i < 54; i++) {
    const [x, yy, z, r] = masses[Math.floor(rng() * masses.length)];
    const a = rng() * Math.PI * 2;
    const up = (rng() * 1.4 - 0.5) * r * 0.8;
    const out = Math.sqrt(Math.max(0.05, r * r - up * up)) * 0.98;
    const g = soup(new THREE.TetrahedronGeometry(0.075, 0));
    paint(g, BERRY.clone().multiplyScalar(0.85 + rng() * 0.3));
    g.translate(x + Math.cos(a) * out, yy + up * 0.84, z + Math.sin(a) * out);
    setSway(g, sway);
    batch.add(g, place);
  }
}

// grass: one tuft, a fan of single-triangle blades (dark at the root, light at the tip); bend gives tall seeded grass
export function tuftGeometry(rng, { blades, height, width, splay, bend = 0 }) {
  const p = [];
  const c = [];
  const sway = [];
  const ROOT = [0.6, 0.64, 0.56];
  const MID = [0.9, 0.95, 0.78];
  const TIP = bend ? [1.32, 1.22, 0.82] : [1.2, 1.26, 0.92];
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + rng() * 0.9;
    const h = height * (0.6 + rng() * 0.6);
    const w = width * (0.8 + rng() * 0.5);
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz;
    const pz = dx;
    const root = 0.02 + rng() * 0.05;
    const reach = root + h * splay * (0.5 + rng());
    const free = h / height;
    if (!bend) {
      p.push(dx * root - px * w, -0.03, dz * root - pz * w, dx * root + px * w, -0.03, dz * root + pz * w, dx * reach, h, dz * reach);
      c.push(...ROOT, ...ROOT, ...TIP);
      sway.push(0, 0, free);
    } else {
      const kh = h * 0.55;
      const kr = root + (reach - root) * 0.3;
      const kw = w * 0.6;
      const l0 = [dx * root - px * w, -0.03, dz * root - pz * w];
      const r0 = [dx * root + px * w, -0.03, dz * root + pz * w];
      const l1 = [dx * kr - px * kw, kh, dz * kr - pz * kw];
      const r1 = [dx * kr + px * kw, kh, dz * kr + pz * kw];
      const tip = [dx * reach * (1 + bend), h, dz * reach * (1 + bend)];
      p.push(...l0, ...r0, ...r1, ...l0, ...r1, ...l1, ...l1, ...r1, ...tip);
      c.push(...ROOT, ...ROOT, ...MID, ...ROOT, ...MID, ...MID, ...MID, ...MID, ...TIP);
      sway.push(0, 0, free * 0.4, 0, free * 0.4, free * 0.4, free * 0.4, free * 0.4, free);
    }
  }
  return { position: p, color: c, sway };
}
const STRAWY = col(0xb5a763);
export function plantTufts(tuft, material, spots, ground) {
  const n = tuft.sway.length;
  const position = new Float32Array(spots.length * n * 3);
  const color = new Float32Array(spots.length * n * 3);
  const sway = new Float32Array(spots.length * n);
  const c = new THREE.Color();
  spots.forEach((s, i) => {
    const cos = Math.cos(s.ry);
    const sin = Math.sin(s.ry);
    const y0 = ground(s.x, s.z);
    grassTint(s.x, s.z, c).lerp(STRAWY, s.dry).multiplyScalar(s.tone);
    for (let v = 0; v < n; v++) {
      const bx = tuft.position[v * 3] * s.size;
      const by = tuft.position[v * 3 + 1] * s.size * s.tall;
      const bz = tuft.position[v * 3 + 2] * s.size;
      const o = (i * n + v) * 3;
      position[o] = s.x + bx * cos + bz * sin;
      position[o + 1] = y0 + by;
      position[o + 2] = s.z - bx * sin + bz * cos;
      color[o] = tuft.color[v * 3] * c.r;
      color[o + 1] = tuft.color[v * 3 + 1] * c.g;
      color[o + 2] = tuft.color[v * 3 + 2] * c.b;
      sway[i * n + v] = tuft.sway[v];
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geo.setAttribute('sway', new THREE.BufferAttribute(sway, 1));
  const m = new THREE.Mesh(geo, material);
  m.receiveShadow = true;
  return m;
}
export const FLOWERS = [
  [col(0xf6f1e4), col(0xe9b93a)], // daisy
  [col(0xf2cc3c), col(0xd28f24)], // buttercup
  [col(0xcf4a32), col(0x3a241c)], // poppy
  [col(0x7484d6), col(0x3f4c8e)], // cornflower
  [col(0xdc8fab), col(0xf2d58a)], // campion
];
const STEM = col(0x5f8a3c);
export function flowerGeometry(rng, [petal, heart]) {
  const p = [];
  const c = [];
  const sway = [];
  const h = 0.2 + rng() * 0.2;
  const tx = (rng() - 0.5) * 0.12;
  const tz = (rng() - 0.5) * 0.12;
  p.push(-0.012, 0, 0, 0.012, 0, 0, tx, h, tz);
  c.push(STEM.r * 0.7, STEM.g * 0.7, STEM.b * 0.7, STEM.r * 0.7, STEM.g * 0.7, STEM.b * 0.7, STEM.r, STEM.g, STEM.b);
  sway.push(0, 0, 0.8);
  const r = 0.05 + rng() * 0.035;
  const turn = rng() * Math.PI * 2;
  for (let k = 0; k < 5; k++) {
    const a0 = turn + (k / 5) * Math.PI * 2;
    const a1 = turn + ((k + 0.72) / 5) * Math.PI * 2;
    p.push(tx, h + 0.012, tz, tx + Math.cos(a0) * r, h - 0.006, tz + Math.sin(a0) * r, tx + Math.cos(a1) * r, h - 0.006, tz + Math.sin(a1) * r);
    c.push(heart.r, heart.g, heart.b, petal.r, petal.g, petal.b, petal.r, petal.g, petal.b);
    sway.push(0.8, 0.8, 0.8);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  geo.setAttribute('sway', new THREE.Float32BufferAttribute(sway, 1));
  return geo;
}
