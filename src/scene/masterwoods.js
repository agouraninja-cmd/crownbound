import * as THREE from 'three';
import { makeRng, makeBatch, soup, roughen, tintFaces, setSway, hash2, smoothstep, hull } from './meshUtils.js';
import { surfaceHeight } from './terrain.js';
import { withWind } from './wind.js';
import { LAYOUT } from './layout.js';
import { walkGap, legacyWalkGap, masterGap, underGap } from './realm.js';
import { addOak, addPine, FAR_CLEAR } from './scatter.js';
import { birch, tuftGeometry, plantTufts } from './greenery.js';
import { addBush, addFern } from './flora.js';

// The masters' woods (THE FOUR MASTERS, 2026-12-07): the wood close about each
// master's place in the Brackenwood and along the path in to it, and the
// marker that stands where each path leaves the village's clearing.
//
//   buildMasterwoods({ scene, wood, trees }) → { group, colliders, trees }
//     wood    the backdrop's trees as scatter.js kept them ({ x, z, s }: only read)
//     trees   the clearing's own trees (scatter.trees: only read)
//     returns its colliders (circles) and its own list of the trees it planted
//
// Why it is needed: the backdrop forest (scatter.js) has no colliders, and its
// far trees have no trunks — their lowest boughs hang a man's height and more
// over the ground, which nobody was meant to see from close by. So scatter.js
// leaves its trees out about the places (after drawing them), and this plants a
// wood of its own there: trees of the near ring's kind, with trunks, shadows
// and sway — out to FAR_CLEAR from each place's ground and path where the far
// wood was taken out, and only a row along the edge where the near ring's trees
// still stand — a collider on each trunk a man can reach, and bushes, ferns and
// tufts of tall grass where the wood meets the open ground.
//
// Every number is drawn from streams of this file's own, the same count of
// draws for every spot looked at, kept or not, and the weeding is done after
// the draws: what is weeded can change without moving a tree that stays. Its
// trees go in a list of their own (never scatter.trees: flora.js reads that in
// the middle of its draws). Each place costs one mesh for its trees, bushes,
// ferns and marker (it casts shadows) and one for its grass: three draw calls
// with the shadow's.

const col = (hex) => new THREE.Color(hex);
const M = LAYOUT.masters;

// each place: its streams' seed, and what stands at its path's mouth (side: which
// side of the path, +1 to the right as one walks out of the clearing)
const WOODS = [
  { id: 'warin', seed: 7841, marker: { kind: 'shield', side: 1 } },
  { id: 'idonea', seed: 7853, marker: { kind: 'stone', side: -1 } },
  { id: 'basilia', seed: 7867, marker: { kind: 'pennon', side: 1 } },
  // nothing to show the way to Master Gervase's: two trunks close either side of it where it leaves the clearing
  { id: 'gervase', seed: 7877, marker: { kind: 'trunks' } },
  // Elder Oswin's (The Five Virtues): a cairn of mossy stones with a hoop of green withy on it
  { id: 'oswin', seed: 7907, marker: { kind: 'cairn', side: -1 } },
];

const NEAR_OUT = 106; // scatter.js's near ring (trees with trunks) runs out to here; the far wood (none) beyond
const LOOKS = 0.08; // spots looked at, a square pace: more than the thickest wood wants
const EDGE = 0.15; // a trunk's collider stands at least this far off the walkable ground
const REACH = 1; // a trunk this near where a man can stand gets a collider
const FREE_UP = 3.4; // no bough lower than this over a Coronation's ground (figures.md §6.2)
// the undergrowth: spots looked at, a square pace, each a fern (1 in 10), a bush (3 in 100) or else a tuft of
// tall grass — and how thick each grows, a square pace, where it grows
const ULOOKS = 0.6;
const FERNS = 0.05;
const BUSHES = 0.012;
const TUFTS = 0.5;

// How far a crown spreads from its trunk and how low it hangs, in the tree's own
// size (scatter.js's near shapes: an oak's lowest leaves 1.71 up, its reach 2.8).
const CROWN = {
  oak: { reach: 2.8, low: 1.71 },
  pine: { reach: 1.95, low: 1.05 },
  birch: { reach: 1.73, low: 2.34 },
};

// ---------- the places' shapes ----------

// a rect { x, z, hx, hz, yaw } (turned as a three.js group), or a plain one { minX, maxX, minZ, maxZ }
const asRect = (r) => (r.hx !== undefined ? r : { x: (r.minX + r.maxX) / 2, z: (r.minZ + r.maxZ) / 2, hx: (r.maxX - r.minX) / 2, hz: (r.maxZ - r.minZ) / 2, yaw: 0 });
function rectGap(r, x, z) {
  const c = Math.cos(r.yaw);
  const s = Math.sin(r.yaw);
  const dx = x - r.x;
  const dz = z - r.z;
  const u = Math.abs(dx * c - dz * s) - r.hx;
  const v = Math.abs(dx * s + dz * c) - r.hz;
  return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0);
}
function laneGap(a, b, half, x, z) {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz) - half;
}
// how far outside ONE master's ground (its under pieces too) and path a spot lies
function placeGap(m, x, z) {
  let best = Infinity;
  for (const p of m.pieces) best = Math.min(best, rectGap(p, x, z));
  for (let i = 0; i < m.path.length - 1; i++) best = Math.min(best, laneGap(m.path[i], m.path[i + 1], m.half, x, z));
  return best;
}
// the box round one master's ground and path, `pad` out
function boxOf(m, pad) {
  const xs = [];
  const zs = [];
  for (const p of m.pieces) {
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const c = Math.cos(p.yaw);
      const s = Math.sin(p.yaw);
      xs.push(p.x + u * p.hx * c + v * p.hz * s);
      zs.push(p.z - u * p.hx * s + v * p.hz * c);
    }
  }
  for (const [x, z] of m.path) {
    xs.push(x);
    zs.push(z);
  }
  return { minX: Math.min(...xs) - pad, maxX: Math.max(...xs) + pad, minZ: Math.min(...zs) - pad, maxZ: Math.max(...zs) + pad };
}

// What a crown must keep off: each master's Coronation ground (below FREE_UP),
// and the roofs and walls of what is built there (the yard, the house, the court
// and the hall), and the thicket over the workshop, which is its own builder's.
const CEREMONIES = Object.values(M).map((m) => m.ceremony.free);
const BUILT = [
  { ...M.warin.yard, hx: M.warin.yard.halfX, hz: M.warin.yard.halfZ, yaw: M.warin.yard.turn },
  asRect(M.idonea.house),
  asRect({ minX: M.basilia.court.minX - M.basilia.court.wall, maxX: M.basilia.court.maxX + M.basilia.court.wall, minZ: M.basilia.court.minZ - M.basilia.court.wall, maxZ: M.basilia.court.maxZ + M.basilia.court.wall }),
  asRect(M.basilia.hall),
];
const THICKET = M.gervase.thicket;
const inThicket = (x, z) => x > THICKET.minX && x < THICKET.maxX && z > THICKET.minZ && z < THICKET.maxZ;

// may a tree of this kind and size stand here? (asked after its draws)
function roomFor(x, z, s, kind) {
  if (inThicket(x, z)) return false;
  if (Math.min(masterGap(x, z), underGap(x, z)) < 0.45 * s + EDGE) return false; // on or hard by a master's ground
  if (legacyWalkGap(x, z) < 0.45 * s + REACH) return false; // the clearing and the road's way have their own trees (the draws' gap: realm.js)
  const c = CROWN[kind];
  if (c.low * s < FREE_UP) for (const f of CEREMONIES) if (rectGap(f, x, z) < c.reach * s) return false;
  for (const b of BUILT) if (rectGap(b, x, z) < c.reach * s + 1) return false; // clear of the eaves
  return true;
}

// ---------- the markers at the mouths ----------

const POST_WOOD = col(0x6b5137);
const DARK_WOOD = col(0x4a3a2c);
const LINEN = col(0xe6dfcd); // bleached linen, as his shield in the yard
const MADDER = col(0xa63a2c); // madder red, as his chevron and the yard's pennons
const GILT = col(0xc9a44a);
const DARK_STONE = col(0x5b5e67); // dark stone, as Dame Idonea's house
const LICHEN = col(0x8d9a6a);
const GROOVE = col(0x24262c); // the shadow in a cut line
const MOSS = col(0x5f8a45); // moss on Elder Oswin's cairn
const WITHY = col(0x6fa04c); // a hoop of green willow
const grain = (base) => (x, y, z, ny, out) => out.copy(base).multiplyScalar(0.86 + hash2(Math.round(x * 97 + y * 41), Math.round(z * 97)) * 0.24);
const flat = (base) => (x, y, z, ny, out) => out.copy(base).multiplyScalar(0.94 + ny * 0.06);

// a heater shield's outline (the yard's), `w` across and `h` high, its face looking along +z
function heater(w, h, thick) {
  const line = [[-0.5, 0.42], [0.5, 0.42], [0.5, 0.04], [0.4, -0.2], [0.24, -0.42], [0, -0.58], [-0.24, -0.42], [-0.4, -0.2], [-0.5, 0.04]];
  const pts = [];
  for (const [u, v] of line) pts.push([u * w, v * h, thick / 2], [u * w, v * h, -thick / 2]);
  return soup(hull(pts));
}

// Sir Warin's: a stout post, capped, with his shield hung on it — white, a red chevron.
function shieldPost(batch, place) {
  const post = soup(new THREE.BoxGeometry(0.16, 2.2, 0.16));
  post.translate(0, 0.8, 0); // 0.3 of it in the ground
  tintFaces(post, grain(POST_WOOD));
  batch.add(post, place);
  const cap = soup(new THREE.ConeGeometry(0.15, 0.16, 4));
  cap.rotateY(Math.PI / 4);
  cap.translate(0, 1.98, 0);
  tintFaces(cap, flat(DARK_WOOD));
  batch.add(cap, place);
  // the shield and its chevron, leaning back a little against the post's face
  const pieces = [];
  const shield = heater(0.62, 0.8, 0.04);
  tintFaces(shield, (x, y, z, ny, out) => out.copy(LINEN).multiplyScalar(z > 0.015 ? 1 : 0.8));
  pieces.push(shield);
  for (const side of [-1, 1]) {
    const bar = soup(new THREE.BoxGeometry(0.32, 0.086, 0.012));
    bar.rotateZ(-side * 0.62);
    bar.translate(side * 0.119, 0.1, 0.028);
    tintFaces(bar, flat(MADDER));
    pieces.push(bar);
  }
  for (const g of pieces) {
    g.rotateX(-0.08);
    g.translate(0, 1.3, 0.11);
    batch.add(g, place);
  }
}

// Dame Idonea's: a standing stone of her dark stone, narrowing to its head, an
// old cup and two rings cut in its face, lichen on its top.
function carvedStone(batch, place) {
  const H = 1.9;
  const g = soup(new THREE.BoxGeometry(0.64, H, 0.36, 1, 3, 1));
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const up = (pos.getY(i) + H / 2) / H; // 0 at its foot … 1 at its head
    pos.setX(i, pos.getX(i) * (1 - 0.22 * up));
    pos.setZ(i, pos.getZ(i) * (1 - 0.12 * up));
  }
  roughen(g, 0.03, 7853);
  g.translate(0, H / 2 - 0.3, 0); // 0.3 of it in the ground
  tintFaces(g, (x, y, z, ny, out) => {
    out.copy(DARK_STONE).multiplyScalar(0.86 + hash2(Math.round(x * 61 + y * 17), Math.round(z * 61)) * 0.22);
    if (ny > 0.55) out.lerp(LICHEN, 0.4);
  });
  batch.add(g, place);
  for (const r of [0.15, 0.085]) {
    const ring = soup(new THREE.TorusGeometry(r, 0.02, 3, 10));
    ring.scale(1, 1, 0.4);
    ring.translate(0, 1.05, 0.205);
    tintFaces(ring, flat(GROOVE));
    batch.add(ring, place);
  }
  const cup = soup(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 6));
  cup.rotateX(Math.PI / 2);
  cup.translate(0, 1.05, 0.208);
  tintFaces(cup, flat(GROOVE));
  batch.add(cup, place);
}

// Elder Oswin's: a cairn of three mossy stones, one on another, and a hoop of green withy laid round the top one.
function mossCairn(batch, place) {
  let y = -0.1;
  [[0.62, 0.42, 0.56, 7907], [0.46, 0.34, 0.42, 7919], [0.3, 0.26, 0.3, 7927]].forEach(([w, h, d, seed], i) => {
    const g = soup(new THREE.BoxGeometry(w, h, d, 2, 2, 2));
    roughen(g, 0.06, seed);
    g.rotateY(i * 0.7);
    g.translate(0, y + h / 2, 0);
    y += h * 0.86;
    tintFaces(g, (x, yy, z, ny, out) => {
      out.copy(DARK_STONE).multiplyScalar(1.02 + hash2(Math.round(x * 53 + yy * 19), Math.round(z * 53)) * 0.2);
      if (ny > 0.35) out.lerp(MOSS, 0.62);
    });
    batch.add(g, place);
  });
  // (the hoop lies on the middle stone, round the foot of the top one, a little askew: thick enough to be seen from the path)
  const hoop = soup(new THREE.TorusGeometry(0.2, 0.032, 4, 10));
  hoop.rotateX(Math.PI / 2 - 0.1);
  hoop.translate(0, y - 0.26 * 0.86 + 0.08, 0);
  tintFaces(hoop, flat(WITHY));
  batch.add(hoop, place);
}

// Lady Basilia's: a tall staff of dark wood, a gilt knob at its head and a long
// red pennon flying from it across the way (three lengths of cloth, each a
// little off the line of the last, the yard's pennon made long), free to stir.
function pennonPost(batch, place) {
  const staff = soup(new THREE.CylinderGeometry(0.05, 0.07, 3.4, 6));
  staff.translate(0, 1.4, 0); // 0.3 of it in the ground
  tintFaces(staff, grain(DARK_WOOD));
  batch.add(staff, place);
  const knob = soup(new THREE.OctahedronGeometry(0.075, 0));
  knob.translate(0, 3.14, 0);
  tintFaces(knob, flat(GILT));
  batch.add(knob, place);
  const len = 1.25;
  const hoist = 0.46;
  const top = 3.0;
  const off = [0, 0.05, -0.035, 0.03];
  const station = (k) => {
    const t = k / 3;
    const mid = top - hoist / 2 - 0.12 * t * t;
    const half = (hoist / 2) * (1 - 0.8 * t);
    return { x: 0.06 + len * t, z: off[k], y0: mid - half, y1: mid + half };
  };
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (const s of [station(k), station(k + 1)]) {
      for (const y of [s.y0, s.y1]) for (const o of [-0.007, 0.007]) pts.push([s.x, y, s.z + o]);
    }
    const cloth = soup(hull(pts));
    tintFaces(cloth, (x, y, z, ny, out) => out.copy(MADDER).multiplyScalar(0.9 + (k % 2) * 0.1));
    setSway(cloth, (x) => Math.min(1, Math.max(0, x) / len) * 0.9); // free at its tail, fast at the staff
    batch.add(cloth, place);
  }
}

// where the marker stands: a pace and more out of the path's way, just in from its mouth
function markerSpot(m, side) {
  const [a, b] = m.path;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / len;
  const uz = (b[1] - a[1]) / len;
  const off = side * (m.half + 1);
  return { x: a[0] + ux * 0.6 - uz * off, z: a[1] + uz * 0.6 + ux * off };
}

// ---------- the whole ----------

export function buildMasterwoods({ scene, wood = [], trees: clearing = [] }) {
  const group = new THREE.Group();
  group.name = 'masterwoods';
  scene.add(group);
  const colliders = [];
  const planted = [];
  const leafMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.085);
  const bladeMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 0.11, { upNormals: true });
  const tuft = tuftGeometry(makeRng(7889), { blades: 5, height: 0.72, width: 0.045, splay: 0.3, bend: 0.5 });
  const others = (id) => Object.entries(M).filter(([k]) => k !== id).map(([, m]) => m);

  for (const W of WOODS) {
    const m = M[W.id];
    const batch = makeBatch({ sway: true });
    const mine = [];
    const box = boxOf(m, FAR_CLEAR + 2);
    // the trees already standing about it, to keep trunks apart from
    const near = (t) => t.x > box.minX - 4 && t.x < box.maxX + 4 && t.z > box.minZ - 4 && t.z < box.maxZ + 4;
    const standing = [...wood.filter(near), ...clearing.filter(near), ...planted.filter(near)];
    const spaced = (x, z, s) => {
      for (const t of standing) if (Math.abs(t.x - x) < 6 && Math.abs(t.z - z) < 6 && Math.hypot(t.x - x, t.z - z) < 0.8 * (s + t.s)) return false;
      for (const t of mine) if (Math.abs(t.x - x) < 6 && Math.abs(t.z - z) < 6 && Math.hypot(t.x - x, t.z - z) < 0.8 * (s + t.s)) return false;
      return true;
    };
    const elsewhere = others(W.id);
    const theirs = (x, z, g) => elsewhere.some((o) => placeGap(o, x, z) < g); // nearer another master's place: its wood
    const plant = (t, shapeSeed) => {
      const y = surfaceHeight(t.x, t.z) - 0.1; // the drawn land, as the backdrop's trees (never a carve's floor)
      const shape = makeRng(shapeSeed);
      if (t.kind === 'oak') addOak(batch, shape, t, y, { detail: 0, blobs: 3 });
      else if (t.kind === 'birch') birch(batch, shape, t, y, { detail: 0 });
      else addPine(batch, shape, t, y, { boughs: 4, spokes: 6 });
      mine.push(t);
      // a man can walk up to it: its trunk stops him
      if (Math.min(masterGap(t.x, t.z), walkGap(t.x, t.z)) - 0.45 * t.s < REACH) colliders.push({ x: t.x, z: t.z, r: 0.45 * t.s });
    };

    // The marker at the mouth — or, at Master Gervase's, the two trunks close either side of his narrow way.
    if (W.marker.kind === 'trunks') {
      const [a, b] = m.path;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ux = (b[0] - a[0]) / len;
      const uz = (b[1] - a[1]) / len;
      [[1, 1.5, 7881], [-1, 1.38, 7883]].forEach(([side, s, shapeSeed]) => {
        const off = side * (m.half + 0.45 * s + EDGE);
        plant({ x: a[0] + ux * 3 - uz * off, z: a[1] + uz * 3 + ux * off, s, ry: side * 1.3, kind: 'oak' }, shapeSeed);
      });
    } else {
      const at = markerSpot(m, W.marker.side);
      const place = { x: at.x, y: surfaceHeight(at.x, at.z), z: at.z, ry: Math.atan2(-at.x, -at.z) }; // its face to the village
      if (W.marker.kind === 'shield') shieldPost(batch, place);
      else if (W.marker.kind === 'stone') carvedStone(batch, place);
      else if (W.marker.kind === 'cairn') mossCairn(batch, place);
      else pennonPost(batch, place);
      colliders.push({ x: at.x, z: at.z, r: W.marker.kind === 'stone' ? 0.42 : W.marker.kind === 'cairn' ? 0.4 : 0.2 });
    }

    // The trees: seven draws to each spot looked at, then the weeding.
    const markerCount = W.marker.kind === 'trunks' ? 0 : batch.vertexCount;
    const ferns = [];
    const rng = makeRng(W.seed);
    const looks = Math.round((box.maxX - box.minX) * (box.maxZ - box.minZ) * LOOKS);
    for (let i = 0; i < looks; i++) {
      const x = box.minX + rng() * (box.maxX - box.minX);
      const z = box.minZ + rng() * (box.maxZ - box.minZ);
      const keep = rng();
      const size = rng();
      const ry = rng() * Math.PI * 2;
      const pick = rng();
      const shapeSeed = Math.floor(rng() * 2147483647);
      const g = placeGap(m, x, z);
      if (g > FAR_CLEAR) continue;
      // thick at the edge and thinning outward, where the far wood was taken out; where the
      // near ring still stands (scatter.js cleared it only 2.2 × a tree's size about the place), one row along the edge
      const want = x * x + z * z < NEAR_OUT * NEAR_OUT ? (g < 3 ? 0.06 : 0) : 0.07 - 0.044 * smoothstep(g, 2, 12);
      if (keep >= want / LOOKS) continue;
      const grow = smoothstep(g, 2, FAR_CLEAR); // bigger trees farther in, as the backdrop's
      const s = 1.0 + 0.45 * grow + size * (0.7 + 0.4 * grow);
      const kind = pick < 0.3 ? 'oak' : pick < 0.38 && g < 8 ? 'birch' : 'pine'; // birches in the light at the edge
      if (theirs(x, z, g) || !roomFor(x, z, s, kind) || !spaced(x, z, s)) continue;
      plant({ x, z, s, ry, kind }, shapeSeed);
    }

    // Where the wood meets the open ground: ferns and bushes under its edge, tall grass at the ground's margin.
    const spots = [];
    const urng = makeRng(W.seed + 1);
    const ubox = boxOf(m, 6);
    const ulooks = Math.round((ubox.maxX - ubox.minX) * (ubox.maxZ - ubox.minZ) * ULOOKS);
    for (let i = 0; i < ulooks; i++) {
      const x = ubox.minX + urng() * (ubox.maxX - ubox.minX);
      const z = ubox.minZ + urng() * (ubox.maxZ - ubox.minZ);
      const keep = urng();
      const pick = urng();
      const size = urng();
      const ry = urng() * Math.PI * 2;
      const tone = urng();
      const shapeSeed = Math.floor(urng() * 2147483647);
      const g = placeGap(m, x, z);
      if (g > 5 || inThicket(x, z) || legacyWalkGap(x, z) < 0.4 || theirs(x, z, g)) continue;
      const on = Math.min(masterGap(x, z), underGap(x, z));
      if (pick < 0.1) {
        // a fern, a step into the wood
        const r = 0.3 + size * 0.25;
        if (keep >= FERNS / (ULOOKS * 0.1) || on < 0.3 + r) continue;
        if (mine.some((t) => Math.hypot(t.x - x, t.z - z) < 0.45 * t.s + r)) continue;
        ferns.push({ x, z, size: r });
        addFern(batch, makeRng(shapeSeed), x, z, r, surfaceHeight(x, z));
      } else if (pick < 0.13) {
        // a bush
        const r = 0.42 + size * 0.32;
        if (keep >= BUSHES / (ULOOKS * 0.03) || on < 0.6 + r) continue;
        if (BUILT.some((b) => rectGap(b, x, z) < r + 0.5)) continue;
        if (mine.some((t) => Math.hypot(t.x - x, t.z - z) < 0.45 * t.s + r)) continue;
        ferns.push({ x, z, size: r });
        addBush(batch, makeRng(shapeSeed), x, z, r, surfaceHeight(x, z));
      } else {
        // a tuft of tall grass at the margin of the open ground, never on a path's track, in a building or by a trunk
        if (keep >= TUFTS / (ULOOKS * 0.87) || on < -1.8 || on > 1.2) continue;
        if (underGap(x, z) < 0.5 || BUILT.some((b) => rectGap(b, x, z) < 0.4)) continue;
        let track = false;
        for (const o of Object.values(M)) for (let k = 0; k < o.path.length - 1; k++) if (laneGap(o.path[k], o.path[k + 1], 0, x, z) < o.half * 0.6) track = true;
        if (track || mine.some((t) => Math.hypot(t.x - x, t.z - z) < 0.45 * t.s + 0.15)) continue;
        spots.push({ x, z, ry, size: 0.8 + size * 0.5, tall: 0.75 + tone * 0.5, dry: 0.12 + tone * 0.2, tone: 0.9 + tone * 0.2 });
      }
    }

    const sub = new THREE.Group();
    sub.name = `masterwoods-${W.id}`;
    const trees = batch.build(leafMat);
    trees.name = `masterwoods-${W.id}-trees`;
    trees.userData.markerCount = markerCount;
    trees.userData.ferns = ferns;
    sub.add(trees);
    if (spots.length) {
      const grass = plantTufts(tuft, bladeMat, spots, surfaceHeight);
      grass.name = `masterwoods-${W.id}-grass`;
      grass.userData.meadow = spots;
      sub.add(grass);
    }
    group.add(sub);
    planted.push(...mine);
  }
  return { group, colliders, trees: planted };
}
