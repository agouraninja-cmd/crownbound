import * as THREE from 'three';
import { makeRng, makeBatch, soup, roughen, tintFaces, tintVerts, setSway, hull, hash2, fbm2, smoothstep } from '../meshUtils.js';
import { withWind } from '../wind.js';
import { landInfo, wildHeight, trailNear, TRAIL_HW, PADS, STAIRS, inSummit, LIBRARY_BOX } from './terrain.js';

// The jungle of Highstrand: the owner's "jungly vibe with trees", grown on the
// jungle floor between the pads (terrain.js WILD) and right up to them — great
// broadleaf trees standing on buttress roots with lianas hanging from their
// limbs, palms, tree ferns, bananas and elephant ears, clumps of bamboo,
// flowering shrubs (hibiscus, bougainvillea, frangipani), ferns everywhere, and
// mossy rocks; thickest along every edge where a path or a hall's platform meets
// the jungle (walls.js hedges: it hides the line a man may not cross) and along
// the Waterfall Trail.
//
// All of it is two meshes — what throws a shadow and what does not — swaying in the
// wind (wind.js): a few draw calls for thousands of leaves. The leaves are thin
// ribbons drawn from both sides. Nothing here stops a man: no one walks the jungle
// floor (its edges stop him), and the trail is walled by its own colliders (trail.js).
//
//   buildJungle({ hedges, rng }) → { meshes: [cast, plain], strands (lianas and wall ivy, for vines.js), colliders, stats }
//   plantOn(batch, kind, x, y, z, opts)   one plant, for a garden on a pad (campus.js): 'palm' | 'treefern' |
//                                         'banana' | 'shrub' | 'fern' | 'ear' | 'bamboo' | 'canopy'

const col = (h) => new THREE.Color(h);
const LEAF = [col(0x2f5a2a), col(0x3a6e30), col(0x467d35), col(0x2c6444), col(0x557f2e)];
const LEAF_LIGHT = [col(0x6a9a3e), col(0x7fae47), col(0x86b24c), col(0x5f9a5a), col(0x93b553)];
const PALM = [col(0x4f8a3a), col(0x5f9a3e), col(0x6aa043)];
const BARK = [col(0x6e6250), col(0x7a6c58), col(0x5e5446), col(0x8c8270)];
const PALM_BARK = col(0x8b7a5e);
const FERN = [col(0x4e8a36), col(0x5d9a3c), col(0x3f7a33)];
const BAMBOO = col(0x8aa24a);
const BLOOMS = [col(0xd9363e), col(0xd9468c), col(0xf4efe2), col(0xf2c94a), col(0xe8742c), col(0xc23a7a)];
const ROCK = [col(0x8f8474), col(0x9a8e7a), col(0x7f776a)];
const MOSS = col(0x557a33);

const pick = (rng, list) => list[Math.floor(rng() * list.length)];

// ---------- the pieces plants are made of ----------

// A leaf or a frond: a ribbon along +x from the origin, rising then drooping, its two
// halves folded down from the midrib (a V); w(t) its half-width along it (0 base … 1 tip)
function ribbon({ len, width, rise = 0.35, droop = 0.6, segs = 3, fold = 0.35, w = (t) => Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.95)) }) {
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    pts.push([len * t, len * (rise * t - droop * t * t), width * w(t)]);
  }
  const p = [];
  for (let i = 0; i < segs; i++) {
    const [ax, ay, aw] = pts[i];
    const [bx, by, bw] = pts[i + 1];
    const la = [ax, ay - aw * fold, -aw];
    const lb = [bx, by - bw * fold, -bw];
    const ra = [ax, ay - aw * fold, aw];
    const rb = [bx, by - bw * fold, bw];
    p.push(ax, ay, 0, bx, by, 0, ...la, ...la, bx, by, 0, ...lb);
    p.push(ax, ay, 0, ...ra, bx, by, 0, ...ra, ...rb, bx, by, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return g;
}

// a tapering stick from the origin up +y (open ended: its ends are never seen)
function stick(r0, r1, h, sides = 5, rows = 1) {
  const g = soup(new THREE.CylinderGeometry(r1, r0, h, sides, rows, true));
  g.translate(0, h / 2, 0);
  return g;
}

// a mass of leaves: a squashed, roughened ball, light on top and dark beneath
function blob(r, shade, light, seed, squash = 0.62, detail = 0) {
  const g = soup(new THREE.IcosahedronGeometry(r, detail));
  roughen(g, r * 0.18, seed);
  g.scale(1, squash, 1);
  tintFaces(g, (x, y, z, ny, c) => {
    const jit = hash2(Math.round(x * 37 + seed), Math.round(z * 37 + y * 19)) * 0.25;
    c.copy(shade).lerp(light, Math.min(1, smoothstep(ny, -0.4, 0.9) * 0.8 + jit));
  });
  return g;
}

const paint = (g, color, spread = 0.1, seed = 0) => tintFaces(g, (x, y, z, ny, c) => c.copy(color).multiplyScalar(1 - spread / 2 + hash2(Math.round(x * 53 + seed), Math.round(z * 53 + y * 31)) * spread + ny * 0.06));

// the sway of a plant `h` tall: rooted at its foot, freer the higher
const swayUp = (h, k = 1, pow = 1.6) => (x, y) => Math.min(1, Math.pow(Math.max(0, y) / h, pow) * k);

// put a piece of a plant into the batch: turned by ry about the plant's foot, then placed
function put(batch, geo, place, local = {}) {
  const { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1 } = local;
  if (rx || ry || rz) geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')));
  if (s !== 1) geo.scale(s, s, s);
  geo.translate(x, y, z);
  batch.add(geo, place);
}

// ---------- the plants ----------

// A great broadleaf tree of the jungle: buttress roots, a tall grey trunk, three or four
// limbs and a broad, layered crown; lianas hang from its limbs. Returns the lianas.
function canopyTree(batch, rng, place, { flowering = false, simple = false } = {}) {
  const H = 8.5 + rng() * 4.5;
  const sway = swayUp(H + 3, 1, 1.9);
  const bark = pick(rng, BARK);
  const seed = Math.round(place.x * 13 + place.z * 7);
  // the buttress roots: fins running out from the foot
  const fins = simple ? 3 : 4 + Math.floor(rng() * 2);
  for (let i = 0; i < fins; i++) {
    const a = (i / fins) * Math.PI * 2 + rng() * 0.6;
    const L = 1.1 + rng() * 0.9;
    const up = 1.2 + rng() * 1.0;
    const g = soup(hull([[0, -0.2, -0.09], [0, -0.2, 0.09], [0, up, -0.05], [0, up, 0.05], [L, -0.2, -0.06], [L, -0.2, 0.06], [L * 0.35, up * 0.35, 0]]));
    paint(g, bark, 0.18, seed + i);
    setSway(g, () => 0);
    put(batch, g, place, { ry: a });
  }
  // the trunk, a little bent
  const trunkH = H * 0.72;
  const t = stick(0.5, 0.26, trunkH, 7, 3);
  const bend = (rng() - 0.5) * 0.5;
  const pos = t.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setX(i, pos.getX(i) + bend * (pos.getY(i) / trunkH) ** 2);
  paint(t, bark, 0.16, seed);
  setSway(t, sway);
  put(batch, t, place);
  // the limbs, and a mass of leaves at each end
  const lianas = [];
  const limbs = simple ? 2 : 3 + Math.floor(rng() * 2);
  const [shade, light] = flowering ? [col(0x6a8a2e), col(0x9ab54a)] : [pick(rng, LEAF), pick(rng, LEAF_LIGHT)];
  for (let i = 0; i < limbs; i++) {
    const a = (i / limbs) * Math.PI * 2 + rng() * 0.8;
    const L = 2.2 + rng() * 1.6;
    const tilt = 0.75 + rng() * 0.35;
    const at = trunkH * (0.78 + rng() * 0.18);
    const limb = stick(0.17, 0.07, L, 5, 1);
    paint(limb, bark, 0.12, seed + 20 + i);
    limb.rotateZ(-tilt);
    limb.rotateY(-a);
    limb.translate(bend, at, 0);
    setSway(limb, sway);
    batch.add(limb, place);
    const ex = bend + Math.cos(a) * Math.sin(tilt) * L;
    const ez = Math.sin(a) * Math.sin(tilt) * L;
    const ey = at + Math.cos(tilt) * L;
    const r = 1.6 + rng() * 0.9;
    const g = blob(r, shade, light, seed + 40 + i, 0.5);
    setSway(g, sway);
    put(batch, g, place, { x: ex, y: ey + 0.4, z: ez, ry: rng() * 3 });
    if (!simple && rng() < 0.55) {
      // a liana down from the limb, in the tree's own frame turned by `place`
      const c = Math.cos(place.ry ?? 0);
      const s = Math.sin(place.ry ?? 0);
      const sc = place.s ?? 1;
      const wx = place.x + (ex * c + ez * s) * sc * 0.85;
      const wz = place.z + (-ex * s + ez * c) * sc * 0.85;
      lianas.push({ x: wx, y: place.y + (ey - 0.3) * sc, z: wz, len: (ey - 1.2) * sc * (0.45 + rng() * 0.45), out: [Math.cos(a), Math.sin(a)], spread: 0.18 + rng() * 0.12, liana: true });
    }
  }
  // the crown over all, and a lower layer
  for (let i = 0; i < (simple ? 1 : 2); i++) {
    const g = blob(2.2 + rng() * 0.8, shade, light, seed + 60 + i, 0.48);
    setSway(g, sway);
    put(batch, g, place, { x: bend + (rng() - 0.5) * 1.6, y: trunkH + 1.0 + i * 0.9, z: (rng() - 0.5) * 1.6 });
  }
  if (flowering) {
    // a flame tree: its crown spattered with orange-red flowers
    for (let i = 0; i < 7; i++) {
      const g = soup(new THREE.IcosahedronGeometry(0.5 + rng() * 0.3, 0));
      paint(g, rng() < 0.6 ? BLOOMS[4] : BLOOMS[0], 0.1, seed + 80 + i);
      setSway(g, sway);
      const a = rng() * Math.PI * 2;
      put(batch, g, place, { x: bend + Math.cos(a) * (1.4 + rng() * 1.6), y: trunkH + 1.4 + rng() * 1.2, z: Math.sin(a) * (1.4 + rng() * 1.6) });
    }
  }
  return lianas;
}

// A palm: a ringed trunk curving up, a crown of feathered fronds, a few nuts
function palm(batch, rng, place, { tall = 1 } = {}) {
  const H = (4.2 + rng() * 2.6) * tall;
  const sway = swayUp(H + 1, 1, 1.4);
  const lean = 0.25 + rng() * 0.5;
  const segs = 6;
  let px = 0;
  let py = 0;
  for (let i = 0; i < segs; i++) {
    const h = H / segs;
    const g = stick(0.17 - i * 0.008, 0.155 - i * 0.008, h + 0.04, 5, 1);
    paint(g, PALM_BARK, 0.1, i * 7 + Math.round(place.x * 3));
    tintFaces(g, (x, y, z, ny, c) => c.copy(PALM_BARK).multiplyScalar(i % 2 ? 0.92 : 1.06));
    const ang = lean * ((i + 0.5) / segs) ** 1.5;
    g.rotateZ(-ang);
    g.translate(px, py, 0);
    setSway(g, sway);
    batch.add(g, place);
    px += Math.sin(ang) * h;
    py += Math.cos(ang) * h;
  }
  const fronds = 8 + Math.floor(rng() * 3);
  const green = pick(rng, PALM);
  for (let i = 0; i < fronds; i++) {
    const a = (i / fronds) * Math.PI * 2 + rng() * 0.4;
    const g = ribbon({ len: 2.4 + rng() * 0.9, width: 0.42, rise: 0.5, droop: 1.05 + rng() * 0.35, segs: 3, fold: 0.55, w: (t) => Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.9)) * (1 - t * 0.35) });
    paint(g, green, 0.18, i * 11);
    tintVerts(g, (x, y, z, c) => c.copy(green).multiplyScalar(0.8 + Math.min(0.35, x * 0.12)));
    g.rotateY(a);
    g.translate(px, py, 0);
    setSway(g, (x, y) => Math.min(1, 0.7 + Math.hypot(x - px, 0) * 0.12));
    batch.add(g, place);
  }
  for (let i = 0; i < 3; i++) {
    const g = soup(new THREE.TetrahedronGeometry(0.15, 0));
    paint(g, col(0x6b5a2a), 0.1, i);
    setSway(g, sway);
    put(batch, g, place, { x: px + Math.cos(i * 2.1) * 0.18, y: py - 0.15, z: Math.sin(i * 2.1) * 0.18 });
  }
}

// A tree fern: a slim dark trunk, a crown of arching fronds
function treeFern(batch, rng, place) {
  const H = 1.8 + rng() * 2.0;
  const g = stick(0.17, 0.12, H, 5, 1);
  paint(g, col(0x4a3a2a), 0.12, Math.round(place.x * 5));
  setSway(g, swayUp(H + 1, 0.7));
  batch.add(g, place);
  const green = pick(rng, FERN);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.4;
    const f = ribbon({ len: 1.7 + rng() * 0.6, width: 0.26, rise: 0.75, droop: 1.25, segs: 3, fold: 0.15, w: (t) => Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.85)) });
    paint(f, green, 0.16, i * 13);
    f.rotateY(a);
    f.translate(0, H, 0);
    setSway(f, () => 0.85);
    batch.add(f, place);
  }
}

// A banana: a green pseudostem and a few great paddle leaves, some torn
function banana(batch, rng, place) {
  const H = 1.1 + rng() * 0.8;
  const g = stick(0.13, 0.1, H, 5, 1);
  paint(g, col(0x7c9a4a), 0.12, Math.round(place.z * 5));
  setSway(g, swayUp(H + 1.5, 0.6));
  batch.add(g, place);
  const n = 4 + Math.floor(rng() * 3);
  const green = col(rng() < 0.5 ? 0x5f9a3c : 0x6fa846);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.6;
    const f = ribbon({ len: 1.6 + rng() * 0.6, width: 0.36, rise: 1.2, droop: 1.2, segs: 3, fold: 0.12, w: (t) => (t < 0.1 ? t * 6 : 1 - (t - 0.1) * 0.5) });
    paint(f, green, 0.2, i * 17);
    f.rotateY(a);
    f.translate(0, H * (0.85 + rng() * 0.2), 0);
    setSway(f, () => 0.9);
    batch.add(f, place);
  }
}

// An elephant ear: a few great heart-shaped leaves held out on their stalks
function elephantEar(batch, rng, place) {
  const n = 3 + Math.floor(rng() * 3);
  const green = col(rng() < 0.5 ? 0x3f7a35 : 0x4e8a3a);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.8;
    const r = 0.5 + rng() * 0.35;
    const h = 0.6 + rng() * 0.6;
    // a fan of triangles from the stalk's tip: the heart, its lobes back by the stalk
    const p = [];
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const u = -1.15 + (k / 6) * 2.3;
      const rr = r * (0.55 + 0.45 * Math.cos(u * 0.75));
      pts.push([Math.cos(u) * rr + r * 0.55, -Math.abs(Math.sin(u)) * r * 0.25 - 0.1 * (k % 2), Math.sin(u) * rr]);
    }
    for (let k = 0; k < 6; k++) p.push(0, 0, 0, ...pts[k], ...pts[k + 1]);
    // the stalk: a thin ribbon up to it
    p.push(-0.03, -h, 0, 0.03, -h, 0, 0, 0, 0);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    paint(g, green, 0.2, i * 19);
    g.rotateZ(0.35);
    g.rotateY(a);
    g.translate(0, h, 0);
    setSway(g, (x, y) => Math.min(1, Math.max(0, y) / (h + 0.4)));
    batch.add(g, place);
  }
}

// A clump of bamboo: green culms leaning out, sprays of narrow leaves up their tops
function bamboo(batch, rng, place) {
  const n = 6 + Math.floor(rng() * 4);
  for (let i = 0; i < n; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * 0.45;
    const H = 4.5 + rng() * 2.8;
    const lean = 0.06 + rng() * 0.16;
    const g = stick(0.07, 0.055, H, 4, 2);
    tintFaces(g, (x, y, z, ny, c) => c.copy(BAMBOO).multiplyScalar(0.85 + (Math.floor(y / 0.9) % 2) * 0.12));
    g.rotateZ(-lean);
    g.rotateY(-a);
    g.translate(Math.cos(a) * d, 0, Math.sin(a) * d);
    setSway(g, swayUp(H, 1, 1.5));
    batch.add(g, place);
    for (let k = 0; k < 3; k++) {
      const yy = H * (0.6 + k * 0.15);
      const f = ribbon({ len: 0.9 + rng() * 0.4, width: 0.12, rise: 0.2, droop: 0.6, segs: 2, fold: 0.1 });
      paint(f, pick(rng, LEAF_LIGHT), 0.15, i * 7 + k);
      f.rotateY(rng() * Math.PI * 2);
      f.translate(Math.cos(a) * (d + Math.sin(lean) * yy), yy, Math.sin(a) * (d + Math.sin(lean) * yy));
      setSway(f, () => Math.min(1, yy / H + 0.1));
      batch.add(f, place);
    }
  }
}

// A shrub: a few masses of leaves, flowers on some (hibiscus, bougainvillea, frangipani)
function shrub(batch, rng, place, { bloom = null, size = 1 } = {}) {
  const n = 1 + Math.floor(rng() * 2.4);
  const shade = pick(rng, LEAF);
  const light = pick(rng, LEAF_LIGHT);
  const seed = Math.round(place.x * 17 + place.z * 11);
  for (let i = 0; i < n; i++) {
    const r = (0.45 + rng() * 0.35) * size;
    const g = blob(r, shade, light, seed + i, 0.78);
    setSway(g, (x, y) => Math.min(0.7, Math.max(0, y) * 0.35));
    put(batch, g, place, { x: (rng() - 0.5) * 0.7 * size, y: r * 0.55, z: (rng() - 0.5) * 0.7 * size });
  }
  if (bloom !== null && bloom !== undefined) {
    if (!(bloom instanceof THREE.Color)) bloom = new THREE.Color(bloom);
    const k = 4 + Math.floor(rng() * 4);
    for (let i = 0; i < k; i++) {
      const g = soup(new THREE.OctahedronGeometry(0.1 + rng() * 0.06, 0));
      paint(g, bloom, 0.12, i);
      setSway(g, () => 0.4);
      const a = rng() * Math.PI * 2;
      put(batch, g, place, { x: Math.cos(a) * 0.5 * size, y: (0.55 + rng() * 0.45) * size, z: Math.sin(a) * 0.5 * size });
    }
  }
}

// A fern on the floor: a rosette of arching fronds
function fern(batch, rng, place, { size = 1 } = {}) {
  const n = 4 + Math.floor(rng() * 2);
  const green = pick(rng, FERN);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.5;
    const f = ribbon({ len: (0.7 + rng() * 0.4) * size, width: 0.16 * size, rise: 1.0, droop: 1.3, segs: 2, fold: 0.1 });
    paint(f, green, 0.2, i * 5 + Math.round(place.x));
    f.rotateY(a);
    setSway(f, (x, y) => Math.min(1, Math.max(0, y) * 1.2 + 0.2));
    batch.add(f, place);
  }
}

// A rock of the jungle floor: grey, half sunk, moss on its back
function mossRock(batch, rng, place, size) {
  const g = soup(new THREE.IcosahedronGeometry(size, 0));
  roughen(g, size * 0.2, Math.round(place.x * 9 + place.z * 5));
  g.scale(1, 0.6, 1);
  const stone = pick(rng, ROCK);
  tintFaces(g, (x, y, z, ny, c) => {
    c.copy(stone).multiplyScalar(0.85 + hash2(Math.round(x * 41), Math.round(z * 41)) * 0.25);
    if (ny > 0.35) c.lerp(MOSS, smoothstep(ny, 0.35, 0.8) * 0.85);
  });
  setSway(g, () => 0);
  put(batch, g, place, { y: size * 0.08 });
}

const BUILDERS = {
  canopy: (b, rng, place, o) => canopyTree(b, rng, place, o),
  palm: (b, rng, place, o) => palm(b, rng, place, o),
  treefern: (b, rng, place) => treeFern(b, rng, place),
  banana: (b, rng, place) => banana(b, rng, place),
  ear: (b, rng, place) => elephantEar(b, rng, place),
  bamboo: (b, rng, place) => bamboo(b, rng, place),
  shrub: (b, rng, place, o) => shrub(b, rng, place, o),
  fern: (b, rng, place, o) => fern(b, rng, place, o),
  rock: (b, rng, place, o) => mossRock(b, rng, place, o?.size ?? 0.6),
};

// One plant into a batch, for gardens on the pads: returns its lianas, if any
export function plantOn(batch, kind, x, y, z, { rng = makeRng(Math.round(x * 97 + z * 13)), s = 1, ry = rng() * Math.PI * 2, ...opts } = {}) {
  return BUILDERS[kind](batch, rng, { x, y, z, ry, s }, opts) ?? [];
}

// ---------- where the jungle grows ----------

// the walkable pads, stairs and the trail, which the jungle keeps clear of
const WALKABLE = [...PADS.filter((p) => p.walk), ...STAIRS.map((s) => ({ ...s, stair: true }))];
const rectDist = (p, x, z) => Math.hypot(Math.max(p.x0 - x, 0, x - p.x1), Math.max(p.z0 - z, 0, z - p.z1));
function clearOf(x, z) {
  let d = Infinity;
  for (const p of WALKABLE) {
    const e = rectDist(p, x, z);
    if (e < d) d = e;
  }
  return d;
}
function inPadOrBox(x, z) {
  for (const p of PADS) if (x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) return true;
  return false;
}

export function buildJungle({ hedges = [], views = [], rng = makeRng(4242) } = {}) {
  // in front of every look-out the view is kept clear of anything tall
  const cones = views.map((v) => {
    const dx = v.at[0] - v.x;
    const dz = v.at[2] - v.z;
    const L = Math.hypot(dx, dz) || 1;
    return { x: v.x, z: v.z, dx: dx / L, dz: dz / L };
  });
  const inView = (x, z) => cones.some((c) => {
    const along = (x - c.x) * c.dx + (z - c.z) * c.dz;
    if (along < -1.5 || along > 60) return false;
    const across = Math.abs((x - c.x) * c.dz - (z - c.z) * c.dx);
    return across < 3 + Math.max(0, along) * 0.62;
  });
  const cast = makeBatch({ sway: true });
  const plain = makeBatch({ sway: true });
  const strands = [];
  const colliders = []; // the few plants that stand on walkable ground and must stop a man (the hedge)
  const stats = {};
  const count = (k) => (stats[k] = (stats[k] ?? 0) + 1);
  const grow = (batch, kind, x, z, opts = {}) => {
    const y = wildHeight(x, z) - 0.06;
    const place = { x, y, z, ry: rng() * Math.PI * 2, s: opts.s ?? 1 };
    const l = BUILDERS[kind](batch, rng, place, opts);
    if (l?.length) strands.push(...l);
    count(kind);
  };
  // the jungle floor at (x, z): the wild, off the trail, the pads and the crag, not too steep
  const floorAt = (x, z, pad = 0.6, trail = TRAIL_HW + 0.5) => {
    const info = landInfo(x, z, true);
    if (info.pad.id !== 'wild' && info.pad.id !== 'flank') return false;
    if (inPadOrBox(x, z)) return false;
    if (clearOf(x, z) < pad) return false;
    const t = trailNear(x, z);
    if (t && t.d < trail) return false;
    return true;
  };
  const summit = (x, z) => inSummit(x, z);
  // a jittered grid over the summit and the hillside round it
  const scatter = (spacing, seed, fn) => {
    const r2 = makeRng(seed);
    for (let x = -72; x < 72; x += spacing) {
      for (let z = -70; z < 72; z += spacing) {
        const px = x + (r2() - 0.5) * spacing * 0.9;
        const pz = z + (r2() - 0.5) * spacing * 0.9;
        fn(px, pz, r2);
      }
    }
  };
  const dense = (x, z) => 0.55 + 0.45 * fbm2(x * 0.06 + 3, z * 0.06 - 5); // clearings and thickets

  // the great trees: on the summit's floor, clear of the paths (their crowns may overhang them)
  scatter(7.2, 11, (x, z, r2) => {
    if (!floorAt(x, z, 2.6, TRAIL_HW + 1.6) || inView(x, z)) return;
    const on = summit(x, z);
    if (!on && (Math.hypot(x, z - 4) > 82 || r2() < 0.45)) return;
    if (r2() > dense(x, z) + 0.15) return;
    grow(cast, 'canopy', x, z, { s: on ? 0.95 + r2() * 0.45 : 0.85 + r2() * 0.3, flowering: r2() < 0.07 });
  });
  // the screen: belts of the tallest growth between the main campus and the glade, so the falls are
  // not seen from the Great Lawn, the avenue or the Scriptorium's terrace — the glade is found by the
  // trail alone (the owner: "a secluded area that you have to hike to get to"). The first runs along
  // the ridge between the lawn and the glade; it stands in the look-out's cone at the top of the falls
  // on purpose, and is kept to about ten above the lawn, so that look-out sees the halls' roofs and
  // Aldermere over it ("the roofs of Highstrand in the trees"). Under its trees and bamboo an
  // understory of bananas and tree ferns fills the height between their stems and their crowns. The
  // second is a hedge at the foot of the Scriptorium's north wall, in the stream's meadow: walkable
  // ground, so it is made solid (`colliders`, which campus.js adds) — the walk along the stream keeps
  // the meadow between the hedge and the bank.
  {
    const r4 = makeRng(5150); // a stream of its own: the rest of the jungle is planted as it was
    const plant = (kind, x, z, opts, y = wildHeight(x, z)) => {
      const place = { x, y: y - 0.06, z, ry: r4() * Math.PI * 2, s: opts.s ?? 1 };
      const l = BUILDERS[kind](cast, r4, place, opts);
      if (l?.length) strands.push(...l);
      count('screen');
    };
    const under = (x, z, big, y) => {
      const w = r4();
      if (w < 0.4) plant('banana', x, z, { s: big + r4() * 0.2 }, y);
      else if (w < 0.75) plant('treefern', x, z, { s: big + r4() * 0.2 }, y);
      else plant('ear', x, z, { s: big + 0.1 + r4() * 0.2 }, y);
    };
    // along a line: `fn(x, z, n, side)` at every step, `side` across it (+ is the line's left)
    const along = (line, step, fn) => {
      let n = 0;
      for (let i = 0; i < line.length - 1; i++) {
        const [ax, az] = line[i];
        const [bx, bz] = line[i + 1];
        const L = Math.hypot(bx - ax, bz - az);
        for (let at = i ? step / 2 : 0; at < L; at += step, n++) {
          const k = at / L;
          const put = (across) => [ax + (bx - ax) * k - ((bz - az) / L) * across, az + (bz - az) * k + ((bx - ax) / L) * across];
          fn(put, n);
        }
      }
    };
    // the ridge between the lawn and the glade (+ across is the lawn's side)
    along([[-34, -18.9], [-21, -18.7], [-7, -18.6], [-3.6, -19.9], [1.6, -21.9]], 1.0, (put, n) => {
      const [x, z] = put((r4() - 0.5) * 1.0);
      if (floorAt(x, z, 0.5, TRAIL_HW + 1.2)) {
        const low = wildHeight(x, z) < 1.5; // a ridge about three up west of the glade's corner, lower east of it
        if (n % 3 === 0 && clearOf(x, z) > 1.9) plant('canopy', x, z, { s: low ? 0.85 + r4() * 0.1 : 0.66 + r4() * 0.1 });
        else if (r4() < 0.55) plant('bamboo', x, z, { s: low ? 1.25 + r4() * 0.15 : 1.0 + r4() * 0.2 });
        else plant('palm', x, z, { tall: low ? 1.45 : 1.15 + r4() * 0.2 });
      }
      // the understory, on the lawn's side and the glade's by turns
      const [ux, uz] = put((n % 2 ? 0.95 : -0.95) + (r4() - 0.5) * 0.4);
      if (floorAt(ux, uz, 0.35, TRAIL_HW + 0.8)) under(ux, uz, wildHeight(ux, uz) < 1.5 ? 1.35 : 1.15);
    });
    // the hedge under the Scriptorium's north wall (its terrace's edge is z -18), between the footbridges
    along([[-47.4, -19.25], [-33.8, -19.25]], 0.85, (put, n) => {
      const [x, z] = put((r4() - 0.5) * 0.5);
      if (n % 4 === 1) plant('canopy', x, z, { s: 0.72 + r4() * 0.1 }, 0);
      else if (r4() < 0.6) plant('bamboo', x, z, { s: 1.2 + r4() * 0.2 }, 0);
      else plant('palm', x, z, { tall: 1.2 + r4() * 0.2 }, 0);
      const [ux, uz] = put(-0.75 - r4() * 0.3);
      under(ux, uz, 1.2, 0);
    });
    for (let x = -47.6; x <= -33.6; x += 0.5) colliders.push({ x, z: -19.25, r: 0.45, y0: -1, y1: 6 });
  }
  // the crag's top and the fells below the summit: the jungle running on over the rock and down the mountainside,
  // simpler trees (no one comes near them), thinning as they go down into the haze
  scatter(7.0, 16, (x, z, r2) => {
    const info = landInfo(x, z, true);
    const onCrag = info.pad.tag === 'crag' && Math.hypot(x + 20, z + 50) > 9 && !(x > -30 && x < -2 && z > -56);
    const onFlank = info.pad.id === 'flank' && !inSummit(x, z);
    if (!onCrag && !onFlank) return;
    const r = Math.hypot(x, z - 4);
    if (r > 96 || r2() > (onCrag ? 0.7 : 0.85 - (r - 60) * 0.02) || inView(x, z)) return;
    if (inPadOrBox(x, z) && !onCrag) return;
    if (clearOf(x, z) < 3) return;
    const y = info.y - 0.1;
    const place = { x, y, z, ry: r2() * Math.PI * 2, s: 0.9 + r2() * 0.6 };
    if (r2() < 0.3) palm(cast, r2, place, { tall: 1.2 });
    else canopyTree(cast, r2, place, { simple: true });
    count('fells');
  });
  // palms, in their own scatter: the edges of things, the open ground
  scatter(6.4, 12, (x, z, r2) => {
    if (!floorAt(x, z, 1.4, TRAIL_HW + 1.0) || !summit(x, z) || inView(x, z)) return;
    if (r2() > 0.62) return;
    grow(cast, 'palm', x, z, { tall: 1 + r2() * 0.5 });
  });
  // tree ferns and bamboo, in the damp hollows
  scatter(4.6, 13, (x, z, r2) => {
    if (!floorAt(x, z, 1.2, TRAIL_HW + 0.9) || !summit(x, z) || inView(x, z)) return;
    const k = r2();
    if (k < 0.34) grow(cast, 'treefern', x, z, { s: 0.85 + r2() * 0.4 });
    else if (k < 0.41 && fbm2(x * 0.08, z * 0.08) > 0.5) grow(cast, 'bamboo', x, z, { s: 0.9 + r2() * 0.3 });
  });
  // the understory: bananas, elephant ears, shrubs in flower
  scatter(3.4, 14, (x, z, r2) => {
    if (!floorAt(x, z, 0.5, TRAIL_HW + 0.4)) return;
    if (!summit(x, z) && r2() < 0.75) return;
    const k = r2();
    if (k > 0.7 * dense(x, z) + 0.15) return;
    const w = r2();
    if (w < 0.18) grow(plain, 'banana', x, z, { s: 0.9 + r2() * 0.4 });
    else if (w < 0.36) grow(plain, 'ear', x, z, { s: 0.9 + r2() * 0.5 });
    else if (w < 0.82) grow(plain, 'shrub', x, z, { bloom: r2() < 0.28 ? pick(r2, BLOOMS) : null, size: 0.9 + r2() * 0.5 });
    else grow(plain, 'rock', x, z, { size: 0.35 + r2() * 0.5 });
  });
  // ferns over the whole floor
  scatter(2.9, 15, (x, z, r2) => {
    if (!floorAt(x, z, 0.25, TRAIL_HW + 0.15) || !summit(x, z)) return;
    if (r2() > 0.6 * dense(x, z)) return;
    grow(plain, 'fern', x, z, { size: 0.8 + r2() * 0.6 });
  });

  // thick along every edge where a path or a hall's platform meets the jungle
  for (const h of hedges) {
    const len = Math.hypot(h.bx - h.ax, h.bz - h.az);
    const n = Math.max(1, Math.round(len / 1.05));
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n;
      const out = (h.wildHigh ? 0.35 : 0.45) + rng() * (h.wildHigh ? 0.8 : 1.1);
      const x = h.ax + (h.bx - h.ax) * k + h.out[0] * out + (rng() - 0.5) * 0.3;
      const z = h.az + (h.bz - h.az) * k + h.out[1] * out + (rng() - 0.5) * 0.3;
      if (!floorAt(x, z, 0.2, TRAIL_HW + 0.2)) continue;
      const w = rng();
      if (w < 0.32) grow(plain, 'fern', x, z, { size: 1 + rng() * 0.5 });
      else if (w < 0.62) grow(plain, 'shrub', x, z, { bloom: rng() < 0.3 ? pick(rng, BLOOMS) : null, size: 0.8 + rng() * 0.5 });
      else if (w < 0.76) grow(plain, 'ear', x, z, {});
      else if (w < 0.86) grow(plain, 'banana', x, z, {});
    }
    // ivy over the top of a wall or a bank, hanging down its face toward the jungle
    if (!h.wildHigh && h.hi - h.lo > 0.7 && h.rail !== 'growth') {
      const step = 0.7;
      const m = Math.max(1, Math.round(len / step));
      for (let i = 0; i <= m; i++) {
        if (rng() < 0.8) continue;
        const k = i / m;
        strands.push({ x: h.ax + (h.bx - h.ax) * k + h.out[0] * 0.08, y: h.hi - 0.02, z: h.az + (h.bz - h.az) * k + h.out[1] * 0.08, len: Math.min(h.hi - h.lo + 0.2, 0.8 + rng() * 2.6), out: h.out, spread: 0.35 + rng() * 0.35 });
      }
    }
  }

  // along the trail, both sides: ferns and leaves leaning in over its edges
  {
    const r3 = makeRng(77);
    for (let x = -10; x < 30; x += 1.05) {
      for (let z = -52; z < -17; z += 1.05) {
        const px = x + (r3() - 0.5) * 0.8;
        const pz = z + (r3() - 0.5) * 0.8;
        const t = trailNear(px, pz);
        if (!t || t.d < TRAIL_HW + 0.12 || t.d > TRAIL_HW + 1.5) continue;
        if (!floorAt(px, pz, 0.15, TRAIL_HW + 0.12)) continue;
        const w = r3();
        if (w < 0.42) grow(plain, 'fern', px, pz, { size: 0.9 + r3() * 0.5 });
        else if (w < 0.62) grow(plain, 'shrub', px, pz, { bloom: r3() < 0.2 ? pick(r3, BLOOMS) : null, size: 0.7 + r3() * 0.4 });
        else if (w < 0.72) grow(plain, 'ear', px, pz, {});
        else if (w < 0.78) grow(plain, 'rock', px, pz, { size: 0.3 + r3() * 0.3 });
      }
    }
  }

  const mat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 0.09);
  const meshes = [];
  if (cast.count) {
    const m = cast.build(mat, { cast: true, receive: true });
    m.name = 'jungle';
    meshes.push(m);
  }
  if (plain.count) {
    const m = plain.build(mat, { cast: false, receive: true });
    m.name = 'jungle-floor';
    meshes.push(m);
  }
  void LIBRARY_BOX;
  return { meshes, strands, colliders, stats };
}
