import * as THREE from 'three';
import { pathX, LAYOUT, fieldGap, trackGap, houseGap, yardGap, doorGap, laneGap, shedGap } from './layout.js';
import { smoothstep, fbm2, hash2 } from './meshUtils.js';
import { grassTint } from './grass.js';
import { hMap, hollinColour, roadX } from './hollinLand.js';
import { HOLLIN, toMap, roadGap, VILLAGE_R, ROAD_HALF, masterGap, underGap, MASTERS_REACH } from './realm.js';

export { grassTint }; // (it lives in grass.js now; flora.js and others still ask for it here)

// ---------- the lie of the land ----------
// One land from Brackenley to Hollin Cross (2026-12-03): the village's clearing
// exactly as it always was, the country along the east road, and the yard and
// town at Hollin Cross on their own map (hollinLand.js) — blended where one
// gives way to the next, so a man walks from one to the other on one ground.

// The village: analytic, so gameplay code can sample the ground anywhere without raycasts.
function villageHeight(x, z) {
  const hills =
    Math.sin(x * 0.055) * Math.cos(z * 0.047) * 1.7 +
    Math.sin(x * 0.021 + 1.7) * 1.3 +
    Math.cos(z * 0.018 + 0.6) * 1.1;

  const distCenter = Math.hypot(x, z);
  const clearing = 0.08 + 0.92 * smoothstep(distCenter, 16, 44);
  const path = 0.3 + 0.7 * smoothstep(Math.abs(x - pathX(z)), 2.2, 7.5);

  const fine = Math.sin(x * 0.6) * Math.cos(z * 0.55) * 0.06 + Math.sin(x * 1.3 + z * 0.7) * 0.045;

  return hills * clearing * path + fine;
}

// The country the road runs through: a long, low roll of the land, lumpier
// away from the road, the road itself laid along the easy ground.
function countryHeight(x, z, gap) {
  const roll = (fbm2(x * 0.016 + 21.4, z * 0.016 - 8.2, 3) - 0.5) * 5.5;
  const lumps = (fbm2(x * 0.07 - 3.1, z * 0.07 + 6.6, 2) - 0.5) * 1.1;
  const fine = Math.sin(x * 0.6) * Math.cos(z * 0.55) * 0.06 + Math.sin(x * 1.3 + z * 0.7) * 0.045;
  return roll * (0.25 + 0.75 * smoothstep(gap, 2.5, 13)) + lumps * (0.3 + 0.7 * smoothstep(gap, 1.8, 7)) + fine;
}

const VILLAGE_BLEND = [92, 132]; // from the village's ground to the country's, out from its middle
const HOLLIN_BLEND = [HOLLIN.r + 2, HOLLIN.r + 38]; // ...and from the country's to Hollin Cross's

// Where a spot is, as the land needs it: how far from the village's middle,
// from Hollin Cross's, from the road, and from the walkable land.
function where(x, z) {
  const dv = Math.hypot(x, z);
  const dh = Math.hypot(x - HOLLIN.x, z - HOLLIN.z);
  const road = roadGap(x, z);
  const walk = Math.min(dv - VILLAGE_R, road - ROAD_HALF, dh - HOLLIN.r);
  return { dv, dh, road, walk };
}

function heightAt(x, z, w) {
  if (w.dv < VILLAGE_BLEND[0]) return villageHeight(x, z);
  const m = toMap(x, z);
  if (w.dh < HOLLIN_BLEND[0]) return hMap(m.x, m.z);
  let h = countryHeight(x, z, w.road);
  const wH = 1 - smoothstep(w.dh, HOLLIN_BLEND[0], HOLLIN_BLEND[1]);
  if (wH > 0) h += (hMap(m.x, m.z) - h) * wH;
  const wV = 1 - smoothstep(w.dv, VILLAGE_BLEND[0], VILLAGE_BLEND[1]);
  if (wV > 0) h += (villageHeight(x, z) - h) * wV;
  return h;
}

// Master Gervase's workshop lies under the thicket behind his glade, down a
// stair from the stone in the outcrop (LAYOUT.masters.gervase). The ground a
// man WALKS on is cut out under the room and the stair, walls and all, down to
// the room's floor (the stair's treads are a ramp laid over it: floors.js);
// the DRAWN land stays whole over them — seen from below it is not drawn at
// all, so the room's own ceiling is what a man sees there — but for the open
// part of the stair, its MOUTH, where the land is not drawn at all (tileGrid,
// addTile). It is left out rather than let down: over the covered part the
// land must lie above the roof and over the open part under the treads, and
// whatever facets joined the two would cross the passage at the portal — a
// bank of turf from the treads to over a man's head, facing him as he went
// down. Its edges are the walls' inner faces, the portal and the stone's back,
// which close it.
const W = LAYOUT.masters.gervase;
const CARVES = [
  { minX: W.room.minX - W.room.wall, maxX: W.room.maxX + W.room.wall, minZ: W.room.minZ - W.room.wall, maxZ: W.room.maxZ + W.room.wall, y: W.room.y },
  { minX: W.stair.minX - W.stair.wall, maxX: W.stair.maxX + W.stair.wall, minZ: W.stair.minZ, maxZ: W.stair.maxZ, y: W.room.y },
];
const MOUTH = { minX: W.stair.minX, maxX: W.stair.maxX, minZ: W.stair.cover, maxZ: W.stair.maxZ };
const inRect = (r, x, z) => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ;
const CARVED = { minX: Math.min(...CARVES.map((c) => c.minX)), maxX: Math.max(...CARVES.map((c) => c.maxX)), minZ: Math.min(...CARVES.map((c) => c.minZ)), maxZ: Math.max(...CARVES.map((c) => c.maxZ)) };
function carvedAt(x, z) {
  if (!inRect(CARVED, x, z)) return null;
  for (const c of CARVES) if (inRect(c, x, z)) return c.y;
  return null;
}

// The ground a man walks on, anywhere in the world (in the village, exactly
// what it always was: everything there is stood on it).
export function terrainHeight(x, z) {
  const carved = carvedAt(x, z); // (asked first: the village's quick answer below would miss it)
  if (carved !== null) return carved;
  if (x * x + z * z < VILLAGE_BLEND[0] * VILLAGE_BLEND[0]) return villageHeight(x, z);
  return heightAt(x, z, where(x, z));
}

export function distToPath(x, z) {
  return Math.abs(x - pathX(z));
}

// How far the hills keep back: from the walkable land, and on north out of
// Hollin Cross from the road to the fells, which keeps a vale of its own.
function hillGap(x, z, w) {
  let g = w.walk;
  if (w.dh < 260) {
    const m = toMap(x, z);
    // (let in gently at both ends, so the land has no step where the vale begins or ends)
    const off = (1 - smoothstep(-m.z, HOLLIN.r - 6, HOLLIN.r + 10)) * 300 + smoothstep(w.dh, 170, 260) * 300;
    g = Math.min(g, Math.abs(m.x - roadX(m.z)) - 7 + off);
  }
  return g;
}

// The land as it is DRAWN. Inside the walkable world it is exactly
// terrainHeight; beyond it the ground swells into wooded hills and, far off,
// a ring of mountains — the Grimfells. Around the village this is the land as
// it always was (the hills keep their distance from the clearing's rim, as
// they kept it from radius 78); along the road they stand back from its verges.
// The masters' places in the wood lie in hollows of their own: within 14 of a
// place or its path the drawn land IS the walked land (the same margin the
// hills keep from all the walkable land, so the eye, which keeps above the
// walked land, never meets a bank), rising back to the hills as they were by
// 40 out. (where().walk itself must not learn the places: the hills are
// measured from the nearest walkable land with a long ramp, and the whole
// backdrop would sink behind each place.)
function drawn(x, z, w) {
  const h = heightAt(x, z, w);
  const g = hillGap(x, z, w);
  const hills = smoothstep(g, 14, 172) * (9 + 17 * fbm2(x * 0.011 + 40.3, z * 0.011 - 7.1, 3));
  const peaks = smoothstep(g, 222, 352) * (26 + 105 * Math.pow(fbm2(x * 0.0065 - 13.2, z * 0.0065 + 29.6, 3), 1.4));
  const hollow = w.dv < MASTERS_REACH + 40 ? smoothstep(masterGap(x, z), 14, 40) : 1;
  return h + hills * hollow + peaks * hollow; // (so, where hollow is 1, bit for bit the land as it was)
}

export function landHeight(x, z) {
  if (x * x + z * z < 92 * 92) return villageHeight(x, z);
  return drawn(x, z, where(x, z));
}

// ---------- ground colour ----------

const WOODS = new THREE.Color(0x47683a); // forest floor beyond the clearing
const ROCK = new THREE.Color(0x85808c); // the far mountains
const SNOW = new THREE.Color(0xe4e8ec); // their tops
const DIRT = new THREE.Color(0x8c7253);
const DIRT_DARK = new THREE.Color(0x6e5940);
const DUST = new THREE.Color(0xa8916c); // the trodden middle of the road

// How bare the ground is here, 0 grass … 1 dirt: the path, and the worn
// circles around the hearth, hovel, dummy, granary. Noise frays every edge.
export function dirtAmount(x, z) {
  const f = LAYOUT.hovelFloor; // indoors is packed earth, wall to wall
  if (Math.abs(x - LAYOUT.hovel.x) < f.halfX && Math.abs(z - LAYOUT.hovel.z) < f.halfZ) return 1;
  const fray = (fbm2(x * 0.55 + 9.1, z * 0.55 + 4.3, 2) - 0.5) * 0.9;
  let amt = 1 - smoothstep(distToPath(x, z) + fray, 1.8, 3.3);
  for (const p of LAYOUT.dirtPatches) {
    const dd = Math.hypot(x - p.x, z - p.z) + fray * 0.6;
    amt = Math.max(amt, 1 - smoothstep(dd, p.r * 0.6, p.r * 1.4));
  }
  return amt;
}

// the east road's dirt out in the country: as wide and as frayed as the village path
function roadDirt(x, z, road) {
  if (road > 5) return 0;
  const fray = (fbm2(x * 0.55 + 9.1, z * 0.55 + 4.3, 2) - 0.5) * 0.9;
  return 1 - smoothstep(road + fray, 1.8, 3.3);
}

const _dirt = new THREE.Color();
const _hollin = new THREE.Color();

function laneColour(dirt, x, z, middle, out) {
  const grit = fbm2(x * 0.7, z * 0.7 + 50, 2);
  _dirt.copy(DIRT).lerp(DIRT_DARK, grit * 0.8);
  _dirt.lerp(DUST, (1 - smoothstep(middle, 0.2, 1.5)) * 0.55);
  out.lerp(_dirt, dirt);
}

// The masters' places: a worn track down each path, the glades' turf trodden
// thin in patches, Sir Warin's yard trampled bare, Lady Basilia's court packed
// hard, and the ways from the paths' ends to Dame Idonea's door and through
// Lady Basilia's gate. Gaps of their own, never dirtAmount (the meadow's
// draws read that) — though no meadow grows out there anyway.
const M = LAYOUT.masters;
const rectGap = (r, x, z) => {
  const c = Math.cos(r.yaw ?? 0);
  const s = Math.sin(r.yaw ?? 0);
  const dx = x - r.x;
  const dz = z - r.z;
  const u = Math.abs(dx * c - dz * s) - r.hx;
  const v = Math.abs(dx * s + dz * c) - r.hz;
  return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0);
};
const boxRect = (b) => ({ x: (b.minX + b.maxX) / 2, z: (b.minZ + b.maxZ) / 2, hx: (b.maxX - b.minX) / 2, hz: (b.maxZ - b.minZ) / 2, yaw: 0 });
const lastOf = (m) => m.path[m.path.length - 1];
// the worn ways: each path, then on from its end to the door or gate; [a, b, how worn]
const WAYS = [];
for (const m of Object.values(M)) {
  for (let i = 0; i < m.path.length - 1; i++) WAYS.push({ a: m.path[i], b: m.path[i + 1], worn: m.place === 'workshop' ? 0.5 : 0.85, half: m.half });
}
WAYS.push({ a: lastOf(M.idonea), b: [lastOf(M.idonea)[0], M.idonea.house.maxZ], worn: 0.7, half: 1.6 });
WAYS.push({ a: lastOf(M.basilia), b: [lastOf(M.basilia)[0], M.basilia.court.maxZ], worn: 0.75, half: 1.8 });
const GROUNDS = Object.values(M).map((m) => m.pieces[0]); // each place's glade, clearing or ground
const YARD = { x: M.warin.yard.x, z: M.warin.yard.z, hx: M.warin.yard.halfX, hz: M.warin.yard.halfZ, yaw: M.warin.yard.turn };
const COURT = boxRect(M.basilia.court);
function wayGap(w, x, z) {
  const [ax, az] = w.a;
  const dx = w.b[0] - ax;
  const dz = w.b[1] - az;
  const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - ax - t * dx, z - az - t * dz);
}
function masterEarth(x, z, out) {
  const fray = (fbm2(x * 0.6 - 5.1, z * 0.6 + 8.3, 2) - 0.5) * 0.6;
  const patch = fbm2(x * 0.31 + 40.7, z * 0.31 - 12.9, 2);
  // the glades: their turf worn thin in patches, right out to the trees
  let ground = 99;
  for (const r of GROUNDS) ground = Math.min(ground, rectGap(r, x, z));
  if (ground < 1.5) out.lerp(DIRT, (1 - smoothstep(ground + fray, -1.2, 0.6)) * (0.1 + patch * 0.32));
  // the yard: earth trampled bare by years of drill, worn further out on its open side (its own -x)
  const yard = rectGap(YARD, x, z);
  if (yard < 3) {
    const c = Math.cos(YARD.yaw);
    const s = Math.sin(YARD.yaw);
    const open = (x - YARD.x) * c - (z - YARD.z) * s < -YARD.hx ? 1.4 : 0;
    out.lerp(DIRT, (1 - smoothstep(yard + fray, 0.1, 0.9 + open)) * (0.74 + fbm2(x * 0.45 + 17.3, z * 0.45 - 3.8, 2) * 0.22));
  }
  // the court: packed earth from wall to wall
  const court = rectGap(COURT, x, z);
  if (court < 0.5) out.lerp(DIRT, (1 - smoothstep(court + fray * 0.5, -0.4, 0.3)) * (0.55 + patch * 0.25));
  // the ways: a track worn down the middle of each
  for (const w of WAYS) {
    const d = wayGap(w, x, z);
    if (d > w.half + 1) continue;
    const dirt = (1 - smoothstep(d + fray * 0.8, w.half * 0.35, w.half * 0.9)) * w.worn;
    if (dirt > 0) laneColour(dirt, x, z, d, out);
  }
}

// the colour of the ground at a spot (y: its height, for the snow on the fells)
function groundColor(x, y, z, out) {
  const w = where(x, z);
  const d = w.dv;
  grassTint(x, z, out);
  // Hollin Cross's yard, market and street, as its own map has them
  const wH = 1 - smoothstep(w.dh, HOLLIN_BLEND[0], HOLLIN_BLEND[1]);
  if (wH > 0) {
    const m = toMap(x, z);
    out.lerp(hollinColour(m.x, m.z, _hollin), wH);
  }
  // under the trees beyond the walkable land, grass gives way to forest floor
  // (the masters' glades and paths are grassed like the walkable land)
  const g = hillGap(x, z, w);
  const mg = d < MASTERS_REACH + 30 ? masterGap(x, z) : 99;
  out.lerp(WOODS, smoothstep(Math.min(g, mg), -4, 26) * 0.8);
  if (g > 202) out.lerp(ROCK, smoothstep(g, 222, 322));
  if (y > 110) out.lerp(SNOW, smoothstep(y, 118, 142));

  // the roads: the village path (the west road fading out as it winds off
  // into the hills), and the east road all the way to Hollin Cross's street
  if (d < 92 || z < 0) {
    const dirt = dirtAmount(x, z) * (1 - smoothstep(d, 110, 160));
    if (dirt > 0) laneColour(dirt, x, z, distToPath(x, z), out);
  } else {
    const dirt = roadDirt(x, z, w.road) * (1 - wH);
    if (dirt > 0) laneColour(dirt, x, z, w.road, out);
  }
  if (mg < 3) masterEarth(x, z, out);
  if (d > 74) return out;

  // the miller's strip: bare earth under the bed (field.js lays the ploughland
  // over it) and trodden a little way out. Kept out of dirtAmount on purpose —
  // the flora reads that as it draws its random numbers, and the meadow
  // should grow where it always has.
  const gap = fieldGap(x, z);
  const trodden = 1 - smoothstep(gap, 0.15, 0.9);
  if (trodden > 0) out.lerp(DIRT_DARK, trodden);
  // ...and a cart track worn from its gate down to the granary yard
  if (gap < 40) {
    const worn = (1 - smoothstep(trackGap(x, z) + (fbm2(x * 0.6 + 2.2, z * 0.6 - 7.4, 2) - 0.5) * 0.7, 0.45, 1.25)) * 0.62;
    if (worn > 0) out.lerp(DIRT, worn);
  }

  // The neighbours' houses: earth under each and along its walls where the
  // eaves drip, a trodden patch before each door, and the lanes worn between
  // them. Like the strip, kept out of dirtAmount so the meadow is not re-rolled.
  if (d < 70) {
    const fray = (fbm2(x * 0.6 - 5.1, z * 0.6 + 8.3, 2) - 0.5) * 0.6;
    // a yard is lived in: its turf worn thin in patches, right out to its fence
    const yard = yardGap(x, z);
    if (yard < 1.5) out.lerp(DIRT, (1 - smoothstep(yard + fray, 0, 0.9)) * (0.22 + fbm2(x * 0.31 + 40.7, z * 0.31 - 12.9, 2) * 0.42));
    const walls = houseGap(x, z);
    if (walls < 2) out.lerp(DIRT_DARK, (1 - smoothstep(walls + fray * 0.5, 0.2, 1.0)) * 0.9);
    const step = doorGap(x, z);
    if (step < 3) out.lerp(DIRT, (1 - smoothstep(step + fray, 0.7, 1.9)) * 0.75);
    const lane = laneGap(x, z);
    if (lane < 3) out.lerp(DIRT, (1 - smoothstep(lane + fray, 0.4, 1.3)) * 0.6);
    // the miller's shed: earth under it and trodden before its door
    const shed = shedGap(x, z);
    if (shed < 2) out.lerp(DIRT_DARK, (1 - smoothstep(shed + fray * 0.5, 0.1, 0.9)) * 0.85);
  }
  return out;
}

// ---------- the mesh ----------

// The land is drawn in square tiles, each as fine as it needs to be: cells a
// unit across wherever a man can walk or see close by (as the village's
// ground always was), growing to coarse facets out on the far hills. Where a
// fine tile meets a coarser one, its edge is laid along the coarse edge, so
// the ground has no cracks. Tiles near the walkable land are kept in meshes
// of their own, a block at a time (the camera skips the blocks it cannot
// see); the far ones are one mesh.
const TILE = 32;
const X0 = -576;
const Z0 = -576;
const NX = 40; // tiles across: x from -576 to 704
const NZ = 46; // ...and down: z from -576 to 896 (Hollin Cross lies out along +z)
const BLOCK = 4; // tiles a side in one near mesh

let tiles = null; // per tile: the size of its cells
function tileCells() {
  if (tiles) return tiles;
  tiles = new Uint8Array(NX * NZ);
  const half = TILE * Math.SQRT1_2;
  for (let j = 0; j < NZ; j++) {
    for (let i = 0; i < NX; i++) {
      const cx = X0 + (i + 0.5) * TILE;
      const cz = Z0 + (j + 0.5) * TILE;
      const w = where(cx, cz);
      const gap = w.walk - half; // the nearest the tile comes to the walkable land, near enough
      const nearRoad = Math.min(w.road, w.dv - VILLAGE_R + 8, w.dh - HOLLIN.r + 8) - half;
      // ...and to the masters' places in the wood, their paths and the workshop under the thicket
      const master = (w.dv < MASTERS_REACH + 60 ? Math.min(masterGap(cx, cz), underGap(cx, cz)) : 99) - half;
      let c;
      if (nearRoad < 6 || gap < -6 || master < -6) c = 1;
      else if (gap < 14 || master < 14) c = 2;
      else if (gap < 44) c = 4;
      else if (gap < 110) c = 8;
      else if (gap < 230) c = 16;
      else c = 32;
      tiles[j * NX + i] = c;
    }
  }
  return tiles;
}
const cellOf = (i, j) => (i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : tileCells()[j * NX + i]);

// which way a cell is cut in two — mixed, so no diagonal grain shows
const cutFlipped = (x, z) => hash2(Math.round(x * 2) + 7001, Math.round(z * 2) - 3301) > 0.5;

// By the workshop stair's MOUTH the vertices are not nudged, and the line of
// them nearest each of its edges is laid ON that edge (the nearer whole line,
// unless that is a tile's own edge, shared with the tile beyond: then the
// other), so that the cells over the mouth are left out whole and the land
// ends exactly at its walls, the portal and the stone, at its own height.
function lineOn(e, o) {
  const lo = Math.floor(e);
  const hi = Math.ceil(e);
  const near = e - lo <= hi - e ? lo : hi;
  return (near - o) % TILE === 0 ? (near === lo ? hi : lo) : near;
}
const MOUTH_X = new Map([[lineOn(MOUTH.minX, X0), MOUTH.minX], [lineOn(MOUTH.maxX, X0), MOUTH.maxX]]);
const MOUTH_Z = new Map([[lineOn(MOUTH.minZ, Z0), MOUTH.minZ], [lineOn(MOUTH.maxZ, Z0), MOUTH.maxZ]]);
const byMouth = (x, z) => x >= Math.floor(MOUTH.minX) && x <= Math.ceil(MOUTH.maxX) && z >= Math.floor(MOUTH.minZ) && z <= Math.ceil(MOUTH.maxZ);
// (a vertex is in it to a hair: the positions are kept in 32-bit floats)
const inMouth = (x, z) => x > MOUTH.minX - 1e-3 && x < MOUTH.maxX + 1e-3 && z > MOUTH.minZ - 1e-3 && z < MOUTH.maxZ + 1e-3;

// One tile's vertices: heights read off the land, the fine ones nudged
// sideways for a hand-cut look (never on a tile's edge), and an edge that
// meets a coarser tile laid along that tile's own edge.
function tileGrid(ti, tj) {
  const c = cellOf(ti, tj);
  const n = TILE / c;
  const ox = X0 + ti * TILE;
  const oz = Z0 + tj * TILE;
  const xs = new Float32Array((n + 1) * (n + 1));
  const ys = new Float32Array((n + 1) * (n + 1));
  const zs = new Float32Array((n + 1) * (n + 1));
  const H = (x, z) => landHeight(x, z);
  const west = cellOf(ti - 1, tj);
  const east = cellOf(ti + 1, tj);
  const south = cellOf(ti, tj - 1);
  const north = cellOf(ti, tj + 1);
  // along an edge with a coarser tile beyond it: the coarse edge's own line
  const along = (x, z, coarse, alongX) => {
    if (alongX) {
      const a = Math.floor((x - ox) / coarse) * coarse + ox;
      const k = (x - a) / coarse;
      return H(a, z) * (1 - k) + H(a + coarse, z) * k;
    }
    const a = Math.floor((z - oz) / coarse) * coarse + oz;
    const k = (z - a) / coarse;
    return H(x, a) * (1 - k) + H(x, a + coarse) * k;
  };
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      let x = ox + i * c;
      let z = oz + j * c;
      const k = j * (n + 1) + i;
      const edgeI = i === 0 || i === n;
      const edgeJ = j === 0 || j === n;
      let y;
      if (edgeI && edgeJ) {
        y = H(x, z); // a corner: every tile that shares it reads the land itself
      } else if (edgeI) {
        const beyond = i === 0 ? west : east;
        y = beyond > c ? along(x, z, beyond, false) : H(x, z);
      } else if (edgeJ) {
        const beyond = j === 0 ? south : north;
        y = beyond > c ? along(x, z, beyond, true) : H(x, z);
      } else {
        if (c === 1 && byMouth(x, z)) {
          x = MOUTH_X.get(x) ?? x;
          z = MOUTH_Z.get(z) ?? z;
        } else if (c <= 2) {
          const hx = Math.round(x);
          const hz = Math.round(z);
          x += (hash2(hx * 3 + 11, hz * 5 + 2) - 0.5) * 0.62 * c;
          z += (hash2(hx * 9 + 4, hz * 2 + 17) - 0.5) * 0.62 * c;
        }
        y = H(x, z);
      }
      xs[k] = x;
      ys[k] = y;
      zs[k] = z;
    }
  }
  return { n, c, xs, ys, zs };
}

// Height of the drawn ground, for planting scenery. In the fine tiles that is
// the analytic land (the mesh hugs it within centimetres); in the coarse ones
// it is read off the actual facet, or far trees would float and sink.
export function surfaceHeight(x, z) {
  const ti = Math.floor((x - X0) / TILE);
  const tj = Math.floor((z - Z0) / TILE);
  const c = cellOf(ti, tj);
  if (c === 0 || c <= 2) return landHeight(x, z);
  const ox = X0 + ti * TILE;
  const oz = Z0 + tj * TILE;
  const ci = Math.floor((x - ox) / c);
  const cj = Math.floor((z - oz) / c);
  const ax = ox + ci * c;
  const az = oz + cj * c;
  const u = (x - ax) / c;
  const v = (z - az) / c;
  const a = landHeight(ax, az);
  const b = landHeight(ax + c, az);
  const cc = landHeight(ax, az + c);
  const d = landHeight(ax + c, az + c);
  if (cutFlipped(ax + c / 2, az + c / 2)) {
    // cut a–d
    return v >= u ? a + v * (cc - a) + u * (d - cc) : a + u * (b - a) + v * (d - b);
  }
  // cut b–c
  return u + v <= 1 ? a + u * (b - a) + v * (cc - a) : d + (1 - u) * (cc - d) + (1 - v) * (b - d);
}

// One flat colour per triangle — the faceted low-poly look — into the arrays given.
function addTile(t, out) {
  const { n, xs, ys, zs } = t;
  const c = new THREE.Color();
  const tri = (p, q, r) => {
    const cx = (xs[p] + xs[q] + xs[r]) / 3;
    const cy = (ys[p] + ys[q] + ys[r]) / 3;
    const cz = (zs[p] + zs[q] + zs[r]) / 3;
    groundColor(cx, cy, cz, c);
    // faint per-face tonal jitter sells the facets
    const tone = 1 + (hash2(Math.round(cx * 31), Math.round(cz * 31)) - 0.5) * 0.085;
    for (const k of [p, q, r]) {
      out.pos.push(xs[k], ys[k], zs[k]);
      out.col.push(c.r * tone, c.g * tone, c.b * tone);
    }
  };
  // does the workshop stair's mouth lie in this tile? (its corners are never moved)
  const mouth = t.c === 1 && xs[0] < MOUTH.maxX && xs[n] > MOUTH.minX && zs[0] < MOUTH.maxZ && zs[n * (n + 1)] > MOUTH.minZ;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i;
      const b = a + 1;
      const cc = a + n + 1;
      const d = cc + 1;
      if (mouth && [a, b, cc, d].every((k) => inMouth(xs[k], zs[k]))) continue; // left open
      const mx = (xs[a] + xs[d]) / 2;
      const mz = (zs[a] + zs[d]) / 2;
      if (cutFlipped(Math.floor(mx / t.c) * t.c + t.c / 2, Math.floor(mz / t.c) * t.c + t.c / 2)) {
        tri(a, cc, d);
        tri(a, d, b);
      } else {
        tri(a, cc, b);
        tri(b, cc, d);
      }
    }
  }
}

const GROUND = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

function meshOf(out, name, receive) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(out.pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(out.col, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mesh = new THREE.Mesh(geo, GROUND);
  mesh.receiveShadow = receive;
  mesh.name = name;
  return mesh;
}

export function buildTerrain() {
  tileCells();
  const group = new THREE.Group();
  group.name = 'terrain';
  const far = { pos: [], col: [] };
  for (let bj = 0; bj < NZ; bj += BLOCK) {
    for (let bi = 0; bi < NX; bi += BLOCK) {
      const near = { pos: [], col: [] };
      for (let tj = bj; tj < Math.min(bj + BLOCK, NZ); tj++) {
        for (let ti = bi; ti < Math.min(bi + BLOCK, NX); ti++) {
          const c = cellOf(ti, tj);
          addTile(tileGrid(ti, tj), c <= 2 ? near : far);
        }
      }
      if (near.pos.length) group.add(meshOf(near, `terrain-${bi / BLOCK}-${bj / BLOCK}`, true));
    }
  }
  group.add(meshOf(far, 'terrain-far', true));
  return group;
}
