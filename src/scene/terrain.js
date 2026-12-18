import * as THREE from 'three';
import { pathX, LAYOUT, fieldGap, trackGap, houseGap, yardGap, doorGap, laneGap, shedGap } from './layout.js';
import { smoothstep, fbm2, hash2 } from './meshUtils.js';
import { grassTint } from './grass.js';
import { hMap, foregateColour, roadX, cityGapMap, GATES, NORTH_ROAD } from './martiaLand.js';
import { MARTIA, toMap, ROAD, nearestOnRoad, roadGap, legacyRoadGap, northGap, VILLAGE_R, ROAD_HALF, masterGap, underGap, MASTERS_REACH } from './realm.js';

export { grassTint }; // (it lives in grass.js now; flora.js and others still ask for it here)

// ---------- the lie of the land ----------
// One land from Brackenley to Martia (2026-12-03): the village's clearing
// exactly as it always was, the country along the east road, and the yard and
// street of the Foregate on the city's own map (martiaLand.js) — blended where
// one gives way to the next, so a man walks from one to the other on one ground.
// And the city (2026-12-07, LAND's): FLAT, y exactly 0, inside its walls and on
// an apron 6 wide outside every wall and gate (cityGapMap < 6), blended back to
// the land as it lay over the next 24 (gap 6…30) — laid over everything else,
// last, so whatever stands on the ground (the Foregate's yard by the South Gate
// included) is stood on the flattened ground. Everywhere farther from the walls
// the ground a man walks on is what it was before the city, to the last digit.
// Drawn: the city's ground is light grey paving (its streets are the city's own
// geometry, laid on it), in coarse cells (flat ground is exact at any size), and
// the hills stand back from its walls as they do from the road, with a vale
// left open north out of the North Gate for the road to Highstrand.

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
const FOREGATE_BLEND = [MARTIA.r + 2, MARTIA.r + 38]; // ...and from the country's to the Foregate's
export const CITY_FLAT = 6; // within this of the CITY line (inside the walls, and an apron outside them) the ground is y 0 exactly
export const CITY_BLEND = 30; // ...and from there out to this, blended back to the land as it lay

// Where a spot is, as the land needs it: how far from the village's middle,
// from the Foregate's (the city map's own), from the road, from the walkable
// land, and from the CITY line (signed: < 0 inside the walls); and the spot on the city's map.
// (land: the walkable land but the city's own — the village, the road, the Foregate's round; north: the gap to the
// North Gate's way. walk is the least of the three, as it always was.)
function where(x, z) {
  const dv = Math.hypot(x, z);
  const dm = Math.hypot(x - MARTIA.x, z - MARTIA.z);
  const road = roadGap(x, z);
  const m = toMap(x, z);
  const city = cityGapMap(m.x, m.z);
  const north = northGap(x, z);
  const land = Math.min(dv - VILLAGE_R, road - ROAD_HALF, dm - MARTIA.r);
  const walk = Math.min(land, city, north);
  return { dv, dm, road, walk, city, m, land, north };
}
// ...and only what the ground's height reads (terrainHeight is asked it every step by everything that walks or
// stands: no road's distance but the old one, which landAsItLay asks itself, and no walkable land)
function whereGround(x, z) {
  const m = toMap(x, z);
  return { dv: Math.hypot(x, z), dm: Math.hypot(x - MARTIA.x, z - MARTIA.z), city: cityGapMap(m.x, m.z), m };
}

// The land as it lay before the city: the village's, the country's, the Foregate's (hMap), blended. (The
// country reads the OLD road's gap — the road's line through the country is what it always was, and the new
// stretch to the gate lies wholly on the Foregate's own ground — so every height here is what it was.)
function landAsItLay(x, z, w) {
  if (w.dv < VILLAGE_BLEND[0]) return villageHeight(x, z);
  const m = w.m;
  if (w.dm < FOREGATE_BLEND[0]) return hMap(m.x, m.z);
  let h = countryHeight(x, z, legacyRoadGap(x, z));
  const wF = 1 - smoothstep(w.dm, FOREGATE_BLEND[0], FOREGATE_BLEND[1]);
  if (wF > 0) h += (hMap(m.x, m.z) - h) * wF;
  const wV = 1 - smoothstep(w.dv, VILLAGE_BLEND[0], VILLAGE_BLEND[1]);
  if (wV > 0) h += (villageHeight(x, z) - h) * wV;
  return h;
}

// ...and the city laid over it, LAST: 0 within CITY_FLAT of the CITY line, the old land again by CITY_BLEND.
// (w: where() or whereGround(): dv, dm, m and city are all it reads. The flat is asked first, so that within the
// walls — where the city's people and horses ask the ground every step — nothing else is worked out.)
function heightAt(x, z, w) {
  if (w.city < CITY_FLAT) return 0;
  const h = landAsItLay(x, z, w);
  if (w.city >= CITY_BLEND) return h;
  return h * smoothstep(w.city, CITY_FLAT, CITY_BLEND);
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
  return heightAt(x, z, whereGround(x, z));
}

// The ground as it lay before the city, anywhere (a bench's: scripts/bench/martia-land.node.mjs holds the blend
// to it — the city's flat ground meets it with no step steeper than it had of its own)
export function heightAsItLay(x, z) {
  const cut = carvedAt(x, z); // (the workshop's room and stair, as terrainHeight's: far from the city)
  if (cut !== null) return cut;
  if (x * x + z * z < VILLAGE_BLEND[0] * VILLAGE_BLEND[0]) return villageHeight(x, z);
  return landAsItLay(x, z, whereGround(x, z));
}

export function distToPath(x, z) {
  return Math.abs(x - pathX(z));
}

// How far the hills keep back: from the walkable land (the city's walls
// among it), and on north out of the city's North Gate along the road to the
// fells, which keeps a vale of its own (until 2026-12-07 the vale ran north out
// of the Foregate's yard, where the city now stands).
const valeX = (n) => roadX(n) - roadX(0) + NORTH_ROAD.x * smoothstep(-n, 0, 4); // the road north's line, n along the map's z from the North Gate (< 0 north of it)
function hillGap(x, z, w) {
  let g = w.walk;
  const n = w.m.z - GATES.north.z;
  const dn = Math.hypot(w.m.x - GATES.north.x, n);
  if (dn < 260) {
    // (let in gently at both ends, so the land has no step where the vale begins or ends)
    const off = (1 - smoothstep(-n, -6, 10)) * 300 + smoothstep(dn, 170, 260) * 300;
    g = Math.min(g, Math.abs(w.m.x - valeX(n)) - 7 + off);
  }
  return g;
}

// RULINGS R43 (5-5, LAND, 2026-12-16): the city holds the hills back only NEAR the city. hillGap above counts the
// walls and the North Gate's way as walkable land, so the hills stand back from them as from the road; but the hills
// keep 352 from walkable land before the mountains rise, and counted all the way out that emptied the sky behind
// Brackenley's green of the range it always had (bearings 54…102 from the green: 4.6…8.4° above the eye where they
// stood 7.7…13.9°). So the drawn land is two lands joined by HEIGHT on the gap to the walls (or the North Gate's
// way, whichever is nearer): within CITY_HILLS of them it is the land of hillGap, to the last digit (the city's
// ground, its apron and blend, the North Gate's track); farther out it is the land as it would lie without the city
// (hillGapFar), except where that stands higher (or lower) than hillGap's land by more than CITY_RISE for every one
// of gap beyond CITY_HILLS: there it is hillGap's land and exactly that much more (or less). A cone, then, rising
// from the city's land at CITY_RISE: the far land comes back as near the walls as it can without the ground climbing
// faster than CITY_RISE over what hillGap's land does. (A straight ramp of the two over 20…140 stood the range up at
// 1.9 by the city's north-west corner, where the drawn land had nowhere been steeper than 1.4; blending the gaps
// instead of the heights stood it up as cliffs, 5 and 6; this, 1.5 at the steepest.) Where the two lands agree (the
// village and its clearing, the old road, the Foregate's round: the walls are not their nearest walkable land) it
// adds exactly nothing: their drawn land is bit for bit what it was. CITY_RISE is the owner's trade: steeper brings
// more of the green's snowy peak back (63…69°: it stands 56…109 off the city's north-west corner) but stands more
// mountain over the west wall, and steeper; at 0.9 the green's skyline is 8.8° or more at 66…90°, and at 72…102° what
// it was before the city.
const CITY_HILLS = 20;
const CITY_RISE = 0.9;
// The gap of the land without the city: the village, the road and the Foregate's round; and the vale north of the
// North Gate, the same vale along its first 80, then closing round its end as gently as the land rises from any
// walkable edge (one more of gap for each one along: away from the city's way, the vale's end no longer has the
// North Gate's way to hold it back, and hillGap's own close, 300 over 90, would stand it up as a wall).
function hillGapFar(w) {
  const n = w.m.z - GATES.north.z;
  const dn = Math.hypot(w.m.x - GATES.north.x, n);
  const off = (1 - smoothstep(-n, -6, 10)) * 300 + Math.max(0, dn - 80);
  return Math.min(w.land, Math.abs(w.m.x - valeX(n)) - 7 + off);
}
const hillsAt = (x, z, g) => smoothstep(g, 14, 172) * (9 + 17 * fbm2(x * 0.011 + 40.3, z * 0.011 - 7.1, 3));
const peaksAt = (x, z, g) => smoothstep(g, 222, 352) * (26 + 105 * Math.pow(fbm2(x * 0.0065 - 13.2, z * 0.0065 + 29.6, 3), 1.4));
// what the drawn land lays over hillGap's hills and mountains at a spot (rise: theirs there, over the ground), to
// come toward the land without the city; the gap of that land there; and the share k (0…1) of the way come
function cityRise(x, z, w, rise) {
  const reach = Math.min(w.city, w.north) - CITY_HILLS;
  if (reach <= 0) return { add: 0, far: 0, k: 0 };
  const far = hillGapFar(w);
  const d = hillsAt(x, z, far) + peaksAt(x, z, far) - rise;
  const lim = CITY_RISE * reach;
  if (d > lim) return { add: lim, far, k: lim / d };
  if (d < -lim) return { add: -lim, far, k: -lim / d };
  return { add: d, far, k: 1 };
}
// the gap the drawn land's colors read (the woods' floor, the bare rock): as far toward the land without the city
// as its heights have come
function hillGapDrawn(x, z, w) {
  const g = hillGap(x, z, w);
  const { far, k } = cityRise(x, z, w, hillsAt(x, z, g) + peaksAt(x, z, g));
  return k > 0 ? g + (far - g) * k : g;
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
  const hills = hillsAt(x, z, g);
  const peaks = peaksAt(x, z, g);
  const { add } = cityRise(x, z, w, hills + peaks); // (RULINGS R43: away from the city, the land as it would lie without it)
  const hollow = w.dv < MASTERS_REACH + 40 ? smoothstep(masterGap(x, z), 14, 40) : 1;
  return h + hills * hollow + peaks * hollow + add * hollow; // (so, where hollow is 1 and add 0, bit for bit the land as it was)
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
const PAVING = new THREE.Color(0xaeaba3); // the city's ground within its walls: pale grey stone (its streets are its own geometry, laid on it)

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

// Sampled once at each distinct ground vertex. A signed offset interpolates
// through zero even where a triangle spans both of a cart's wheels. Carry
// the tangent to tilt the rut walls, and ease out at the city's stone apron.
export function roadSurface(x, z) {
  if (z < ROAD.points[0][1]) {
    const dx = .225 * Math.cos(.045 * z);
    return [(x - pathX(z)) / Math.hypot(1, dx), Math.atan(dx), 1];
  }
  const m = toMap(x, z);
  const fade = smoothstep(cityGapMap(m.x, m.z), 0, 3);
  const nearest = nearestOnRoad(x, z);
  const { dx, dz } = ROAD.at(nearest.along);
  const side = (x - nearest.x) * dz - (z - nearest.z) * dx;
  return [side < 0 ? -nearest.d : nearest.d, Math.atan2(dx, dz), fade];
}

// the east road's dirt out in the country: as wide and as frayed as the village path
function roadDirt(x, z, road) {
  if (road > 5) return 0;
  const fray = (fbm2(x * 0.55 + 9.1, z * 0.55 + 4.3, 2) - 0.5) * 0.9;
  return 1 - smoothstep(road + fray, 1.8, 3.3);
}

const _dirt = new THREE.Color();
const _foregate = new THREE.Color();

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
  // the Foregate's yard, market and street, as the city's own map has them
  const wF = 1 - smoothstep(w.dm, FOREGATE_BLEND[0], FOREGATE_BLEND[1]);
  if (wF > 0) {
    const m = toMap(x, z);
    out.lerp(foregateColour(m.x, m.z, _foregate), wF);
  }
  // under the trees beyond the walkable land, grass gives way to forest floor
  // (the masters' glades and paths are grassed like the walkable land)
  const g = hillGapDrawn(x, z, w);
  const mg = d < MASTERS_REACH + 30 ? masterGap(x, z) : 99;
  out.lerp(WOODS, smoothstep(Math.min(g, mg), -4, 26) * 0.8);
  if (g > 202) out.lerp(ROCK, smoothstep(g, 222, 322));
  if (y > 110) out.lerp(SNOW, smoothstep(y, 118, 142));

  // the roads: the village path (the west road fading out as it winds off
  // into the hills), and the east road all the way to the Foregate's street
  if (d < 92 || z < 0) {
    const dirt = dirtAmount(x, z) * (1 - smoothstep(d, 110, 160));
    if (dirt > 0) laneColour(dirt, x, z, distToPath(x, z), out);
  } else {
    const dirt = roadDirt(x, z, w.road) * (1 - wF);
    if (dirt > 0) laneColour(dirt, x, z, w.road, out);
  }
  if (mg < 3) masterEarth(x, z, out);
  // the city: paved wall to wall (a face astride the wall's middle line half and half — the wall stands on it)
  const pave = 1 - smoothstep(w.city, -1.5, 1.5);
  if (pave > 0) out.lerp(PAVING, pave);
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
const NX = 49; // tiles across: x from -576 to 992 (the city of Martia lies out to x 470; the drawn land 500 beyond)
const NZ = 51; // ...and down: z from -576 to 1,056 (Martia lies out along +z, to z 553)
const BLOCK = 4; // tiles a side in one near mesh

let tiles = null; // per tile: the size of its cells
let cityTiles = null; // per tile: 1 if it touches the city (astride its wall, or within it)
function tileCells() {
  if (tiles) return tiles;
  tiles = new Uint8Array(NX * NZ);
  cityTiles = new Uint8Array(NX * NZ);
  const half = TILE * Math.SQRT1_2;
  for (let j = 0; j < NZ; j++) {
    for (let i = 0; i < NX; i++) {
      const cx = X0 + (i + 0.5) * TILE;
      const cz = Z0 + (j + 0.5) * TILE;
      const w = where(cx, cz);
      // the nearest the tile comes to the walkable land of old (the clearing, the road, the Foregate), near enough
      const gap = Math.min(w.dv - VILLAGE_R, w.road - ROAD_HALF, w.dm - MARTIA.r) - half;
      const nearRoad = Math.min(w.road, w.dv - VILLAGE_R + 8, w.dm - MARTIA.r + 8) - half;
      // ...and to the masters' places in the wood, their paths and the workshop under the thicket
      const master = (w.dv < MASTERS_REACH + 60 ? Math.min(masterGap(cx, cz), underGap(cx, cz)) : 99) - half;
      let c;
      if (w.city < -half) c = 16; // wholly within the walls: flat paving, exact at any size
      else if (w.city < half) c = nearRoad < 6 || gap < -6 ? 1 : 4; // astride the wall: its apron and the blend; fine where the road's dirt is painted (the South Gate's approach) and on the Foregate's ground
      else {
        if (nearRoad < 6 || gap < -6 || master < -6) c = 1;
        else if (gap < 14 || master < 14) c = 2;
        else if (gap < 44) c = 4;
        else if (gap < 110) c = 8;
        else if (gap < 230) c = 16;
        else c = 32;
        // the fields and the first hills about the walls
        const g = w.city - half;
        c = Math.min(c, g < 40 ? 8 : g < 140 ? 16 : 32);
      }
      tiles[j * NX + i] = c;
      if (w.city < half) cityTiles[j * NX + i] = 1;
    }
  }
  return tiles;
}
const cellOf = (i, j) => (i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : tileCells()[j * NX + i]);
const touchesCity = (i, j) => (tileCells(), cityTiles[j * NX + i] === 1);
export const tileCellsForBench = () => ({ NX, NZ, X0, Z0, TILE, cells: tileCells(), city: cityTiles }); // (the land bench's window on the grid)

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

// The meshes: the fine tiles (c ≤ 2) by blocks of BLOCK × BLOCK tiles, each culled on its own; every coarser tile in
// ONE mesh, 'terrain-far', never culled (it is everywhere about him); and the city's coarse tiles (within or astride
// its walls, c > 2) in ONE mesh of their own, 'terrain-city', culled whole. (RULINGS R43, 6-2, LAND 2026-12-16: they
// were in the blocks, and a view from Brackenley east toward the city drew seven to thirteen more calls than before
// the city for ground it could not see; never in the far mesh, which is never culled. The city's fine tiles — its
// South Gate's approach on the Foregate's ground — stay in their blocks, as the Foregate's own do.)
export function buildTerrain() {
  tileCells();
  const group = new THREE.Group();
  group.name = 'terrain';
  const far = { pos: [], col: [] };
  const city = { pos: [], col: [] };
  for (let bj = 0; bj < NZ; bj += BLOCK) {
    for (let bi = 0; bi < NX; bi += BLOCK) {
      const near = { pos: [], col: [] };
      for (let tj = bj; tj < Math.min(bj + BLOCK, NZ); tj++) {
        for (let ti = bi; ti < Math.min(bi + BLOCK, NX); ti++) {
          const c = cellOf(ti, tj);
          addTile(tileGrid(ti, tj), c <= 2 ? near : touchesCity(ti, tj) ? city : far);
        }
      }
      if (near.pos.length) group.add(meshOf(near, `terrain-${bi / BLOCK}-${bj / BLOCK}`, true));
    }
  }
  if (city.pos.length) group.add(meshOf(city, 'terrain-city', true));
  group.add(meshOf(far, 'terrain-far', true));
  return group;
}
