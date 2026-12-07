import { pathX, NORTH } from './layout.js';
import { roadX, CITY, GATES, NORTH_ROAD, cityGapMap } from './martiaLand.js';

// The land between (2026-12-03, the owner: "Expand the area you are able to
// walk around and explore all the way to Hollin Cross so you don't teleport
// there anymore and you can actually use your horse"). The town he named is
// the city of MARTIA since 2026-12-07 ("Change the name of Hollen cross to
// Martia"), and what stood there — the horse dealer's yard and the old houses
// along the street — is its Foregate, outside the south gate. Brackenley and
// Martia are one world: the village's path goes on out of the clearing as the
// east road, through the Brackenwood and out into open country, and comes up
// through the Foregate from the south, along its street, to the horse
// dealer's yard, and on north across the yard to the city's South Gate. This
// file says where things lie — pure, no THREE, no DOM (LAND's file):
//
//   MARTIA              where the city's own map (martiaLand.js) lies in the world, and how it is turned
//   toWorld / toMap     between the city's map and the world
//   ROAD                the east road as one line: { points, length, at(d) → { x, z, dx, dz } } — the old road
//                       bit for bit (at(d) for every d short of LEGACY_ROAD.length is what it always was),
//                       and after it the stretch across the Foregate's yard to the South Gate's sill, map (0, −24)
//   LEGACY_ROAD         the old road alone, as it was before the city (same shape as ROAD)
//   roadGap(x, z)       how far a spot is from the road's middle (the whole road)
//   walkGap(x, z)       how far a spot is outside the walkable land (< 0 inside it)
//   cityGap(x, z)       how far a spot is from the CITY line (martiaLand.js cityGapMap, of a world spot): < 0 inside
//   northGap(x, z)      how far a spot is outside the short way out of the North Gate (NORTH_WAY)
//   REALM_BOUND         the walkable land as player.js's `bound`: { clamp(p) } — the village's clearing,
//                       a broad way along the road, the Foregate's round, the city within its walls, and the
//                       way out of the North Gate to the road north (NORTH_ROAD)
//   regionAt(x, z)      'village' | 'road' | 'martia': which part of the world a spot is in
//   cityClears(x, z)    true where nothing that grows may stand: within WEED_CITY (8) of the CITY line, or on the
//                       carriageway of the road's new stretch (extensionGap(x, z) < CARRIAGEWAY)
//   legacyRoadGap(x, z) / legacyWalkGap(x, z)
//                       the OLD numbers, frozen (WORLD numbers, the very sums roadGap / walkGap did before the
//                       city: the old road alone, the clearing, the road's way and the Foregate's round). Every
//                       loop that draws chance and throws tries back by these (roadside.js, scatter.js,
//                       foregate.js's trees) reads them, so its stream draws what it always drew; what the city
//                       covers is weeded AFTER the draw. Nothing else should read them but another stream of
//                       chance that must keep its draws (cartday.js walks LEGACY_ROAD for the same reason).
//   also: nearestOnRoad(x, z) → { d, x, z, along } · VILLAGE_R 78 · ROAD_HALF 20 · NORTH_WAY · WEED_CITY 8 ·
//         CARRIAGEWAY 2.5 · extensionGap(x, z) (from the new stretch's middle alone) · mapToWorldFacing(f)
// The city's rect is walkable land whether or not the city is built (martia/gate.js CITY_BUILT: this file
// cannot ask it — gate.js reads this one): until it is, nothing stands on the paving; once it is, the wall's
// ring of colliders is what holds a man to the gates.
// Owner of this file in the Martia build: LAND.
//
// The world's axes are the village's (layout.js): x and z on the ground, north
// lying NORTH radians round from +x toward +z, the east road leaving along +z.

// ---------- Martia in the world ----------

// Its map is turned so that its north (-z) is the world's north, and laid down
// out along the east road, ENE of the village, a little over three hundred
// paces off — far enough that a walk there is a walk (a minute and more on
// foot, about twenty seconds at a gallop).
const TURN = Math.atan2(-Math.cos(NORTH), -Math.sin(NORTH));
const MC = Math.cos(TURN);
const MS = Math.sin(TURN);
export const MARTIA = { x: 134, z: 294, turn: TURN, r: 32 }; // the map's own middle (the Foregate's yard); r: the walkable round about that yard
export const toWorld = (mx, mz) => ({ x: MARTIA.x + mx * MC + mz * MS, z: MARTIA.z - mx * MS + mz * MC });
export function toMap(x, z) {
  const dx = x - MARTIA.x;
  const dz = z - MARTIA.z;
  return { x: dx * MC - dz * MS, z: dx * MS + dz * MC };
}
// a facing on the city's map (radians, its +z = 0) as a facing in the world
export const mapToWorldFacing = (f) => f + TURN;

// ---------- the east road ----------

// Down the middle of the village path and out of the clearing as it always
// ran; through the wood, bending north a little at a time; then out of the
// trees into open country, and north up the Foregate's street to its
// market place. A curve through these points (Catmull-Rom), measured once.
const CONTROL = [
  ...[50, 60, 70, 80, 90, 100, 110, 120].map((z) => [pathX(z), z]), // the village's own path, on out of the clearing
  [1.5, 150],
  [10, 181],
  [22, 210],
  [36, 233],
  [51, 250],
  ...[72, 60, 50, 40, 30, 20, 14].map((mz) => {
    const p = toWorld(roadX(mz), mz); // up the Foregate's street, as the city's own map draws it
    return [p.x, p.z];
  }),
];

// (lead: the guide before the first point — by default the first point itself, as the old road was drawn)
function curve(points, perUnit = 1, lead = points[0]) {
  const P = [lead, ...points, points[points.length - 1]];
  const pts = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * perUnit));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  pts.push(points[points.length - 1]);
  return pts;
}

// The road on from its old end in the market place (2026-12-07): north up the middle of the Foregate's yard
// between the stable and the paddock, as the old road north ran, and square on to the South Gate for its last
// eight paces — ending at the gate's sill, the middle of its opening in the wall (map (0, −24)). Its first
// point is the old road's last, the very numbers; the old road's own points are not touched.
const LEGACY_PTS = curve(CONTROL, 0.5); // a point every two paces or so: the curve is gentle enough that the chords lie within a finger of it
const EXTENSION = [
  CONTROL[CONTROL.length - 1],
  ...[[roadX(8), 8], [roadX(2), 2], [roadX(-4), -4], [roadX(-10), -10], [0, -16], [0, -20], [GATES.south.x, GATES.south.z]].map(([mx, mz]) => {
    const p = toWorld(mx, mz);
    return [p.x, p.z];
  }),
];
const PTS = [...LEGACY_PTS, ...curve(EXTENSION, 0.5, CONTROL[CONTROL.length - 2]).slice(1)];

// distance from (x, z) to the segment a–b, and how far along it the nearest point lies (0…1)
function toSegment(x, z, a, b) {
  const ux = b[0] - a[0];
  const uz = b[1] - a[1];
  const l2 = ux * ux + uz * uz || 1e-9;
  const t = Math.min(1, Math.max(0, ((x - a[0]) * ux + (z - a[1]) * uz) / l2));
  return { d: Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t), t };
}

// One road as a line: its points measured, a place d along it, its nearest point to a spot, and how far a
// spot is from its middle. (Made twice: for the whole road, and for the old road alone, which the streams of
// chance that were drawn before the city keep reading — see legacyRoadGap.)
const STRIDE = 12;
const NEAR_CELL = 8;
const NEAR_REACH = 30; // nearer than this, the distance is worked out exactly
const FAR_CELL = 12;
function roadLine(PTS, FAR) {
  const DIST = [0];
  for (let i = 1; i < PTS.length; i++) DIST.push(DIST[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
  const length = DIST[DIST.length - 1];

  const road = {
    points: PTS,
    length,
    // the place d along the road (from the village end) and the way it runs there
    at(d) {
      d = Math.min(Math.max(d, 0), length);
      let lo = 0;
      let hi = PTS.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (DIST[mid] <= d) lo = mid;
        else hi = mid;
      }
      const a = PTS[lo];
      const b = PTS[Math.min(lo + 1, PTS.length - 1)];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const k = Math.min(1, (d - DIST[lo]) / len);
      return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, dx: (b[0] - a[0]) / len, dz: (b[1] - a[1]) / len };
    },
  };

  // The nearest point of the road: the coarse line first (every STRIDE'th
  // point), then the fine one about the best coarse stretch. Cheap enough to be
  // asked for every vertex of the land.
  function nearest(x, z) {
    let best = Infinity;
    let at = 0;
    for (let i = 0; i < PTS.length - 1; i += STRIDE) {
      const j = Math.min(i + STRIDE, PTS.length - 1);
      const s = toSegment(x, z, PTS[i], PTS[j]);
      if (s.d < best) {
        best = s.d;
        at = i;
      }
    }
    if (best > 30) {
      // far off: the coarse line is near enough (within a hand's breadth at this distance)
      const s = toSegment(x, z, PTS[at], PTS[Math.min(at + STRIDE, PTS.length - 1)]);
      const j = Math.min(at + STRIDE, PTS.length - 1);
      return { d: best, x: PTS[at][0] + (PTS[j][0] - PTS[at][0]) * s.t, z: PTS[at][1] + (PTS[j][1] - PTS[at][1]) * s.t, along: DIST[at] + (DIST[j] - DIST[at]) * s.t };
    }
    const from = Math.max(0, at - STRIDE);
    const to = Math.min(PTS.length - 1, at + 2 * STRIDE);
    let near = { d: Infinity, i: from, t: 0 };
    for (let i = from; i < to; i++) {
      const s = toSegment(x, z, PTS[i], PTS[i + 1]);
      if (s.d < near.d) near = { d: s.d, i, t: s.t };
    }
    const a = PTS[near.i];
    const b = PTS[near.i + 1];
    return { d: near.d, x: a[0] + (b[0] - a[0]) * near.t, z: a[1] + (b[1] - a[1]) * near.t, along: DIST[near.i] + (DIST[near.i + 1] - DIST[near.i]) * near.t };
  }

  // How far a spot is from the road's middle, quickly (the land asks it of
  // every point it draws): near the road from the few stretches that pass by,
  // listed once on a grid; far off, read from a coarse table of distances.
  let nearGrid = null;
  let farTable = null;
  function index() {
    if (nearGrid) return;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const [x, z] of PTS) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z);
      maxZ = Math.max(maxZ, z);
    }
    const pad = NEAR_REACH + NEAR_CELL;
    nearGrid = { x0: minX - pad, z0: minZ - pad, nx: Math.ceil((maxX - minX + 2 * pad) / NEAR_CELL), nz: Math.ceil((maxZ - minZ + 2 * pad) / NEAR_CELL), cells: [] };
    const G = nearGrid;
    const reach = NEAR_REACH + NEAR_CELL * Math.SQRT1_2 + 1;
    const lists = Array.from({ length: G.nx * G.nz }, () => []);
    // each stretch of road, entered in the cells it passes near
    for (let k = 0; k < PTS.length - 1; k++) {
      const [ax, az] = PTS[k];
      const [bx, bz] = PTS[k + 1];
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach - G.x0) / NEAR_CELL));
      const i1 = Math.min(G.nx - 1, Math.floor((Math.max(ax, bx) + reach - G.x0) / NEAR_CELL));
      const j0 = Math.max(0, Math.floor((Math.min(az, bz) - reach - G.z0) / NEAR_CELL));
      const j1 = Math.min(G.nz - 1, Math.floor((Math.max(az, bz) + reach - G.z0) / NEAR_CELL));
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          if (toSegment(G.x0 + (i + 0.5) * NEAR_CELL, G.z0 + (j + 0.5) * NEAR_CELL, PTS[k], PTS[k + 1]).d < reach) lists[j * G.nx + i].push(k);
        }
      }
    }
    G.cells = lists.map((l) => (l.length ? Int16Array.from(l) : null));
    farTable = new Float32Array(FAR.nx * FAR.nz);
    for (let j = 0; j < FAR.nz; j++) {
      for (let i = 0; i < FAR.nx; i++) farTable[j * FAR.nx + i] = nearest(FAR.x0 + i * FAR_CELL, FAR.z0 + j * FAR_CELL).d;
    }
  }
  function gap(x, z) {
    index();
    const G = nearGrid;
    const i = Math.floor((x - G.x0) / NEAR_CELL);
    const j = Math.floor((z - G.z0) / NEAR_CELL);
    if (i >= 0 && j >= 0 && i < G.nx && j < G.nz) {
      const list = G.cells[j * G.nx + i];
      if (list) {
        let best = Infinity;
        for (const k of list) {
          const d = toSegment(x, z, PTS[k], PTS[k + 1]).d;
          if (d < best) best = d;
        }
        if (best < NEAR_REACH) return best;
      }
    }
    // far off: the table, read between its four nearest entries
    const u = Math.min(Math.max((x - FAR.x0) / FAR_CELL, 0), FAR.nx - 1.001);
    const v = Math.min(Math.max((z - FAR.z0) / FAR_CELL, 0), FAR.nz - 1.001);
    const fi = Math.floor(u);
    const fj = Math.floor(v);
    const a = u - fi;
    const b = v - fj;
    const t = farTable;
    const k = fj * FAR.nx + fi;
    return (t[k] * (1 - a) + t[k + 1] * a) * (1 - b) + (t[k + FAR.nx] * (1 - a) + t[k + FAR.nx + 1] * a) * b;
  }
  return { road, nearest, gap };
}

// The whole road. Its far table covers the drawn land and a margin (terrain.js: x to 992, z to 1,056): the
// same origin and cell as the old one, grown, so every old entry of it stands where it stood.
const WHOLE = roadLine(PTS, { x0: -640, z0: -640, nx: 145, nz: 148 });
// The old road alone, exactly as it was (its table as it was: x to 800, z to 956).
const LEGACY = roadLine(LEGACY_PTS, { x0: -640, z0: -640, nx: 121, nz: 134 });

export const ROAD = WHOLE.road;
export const LEGACY_ROAD = LEGACY.road;
export const nearestOnRoad = WHOLE.nearest;
export const roadGap = WHOLE.gap;
export const legacyRoadGap = LEGACY.gap;

// ---------- the walkable land ----------

export const VILLAGE_R = 78; // the village's clearing, as it always was (player.js held him to it)
export const ROAD_HALF = 20; // the way along the road: its verges, the fields and the wood's edge either side

// The way out of the North Gate (map numbers): from just inside the gate out past the signpost at NORTH_ROAD,
// `half` either side of its line — where he stands to take the road north to Highstrand (main.js's edge looks
// for him within 14 of the road north's mark; the way ends 10 beyond it).
export const NORTH_WAY = { x0: GATES.north.x, z0: GATES.north.z + 4, x1: NORTH_ROAD.x, z1: NORTH_ROAD.z - 4, half: 6 };

// how far a spot of the world is from the CITY line (negative inside the walls)
export function cityGap(x, z) {
  const m = toMap(x, z);
  return cityGapMap(m.x, m.z);
}
// the nearest point of the North Gate's way's middle line to a spot of the MAP, and how far off it is
function onNorthWay(mx, mz) {
  const s = toSegment(mx, mz, [NORTH_WAY.x0, NORTH_WAY.z0], [NORTH_WAY.x1, NORTH_WAY.z1]);
  return { d: s.d, x: NORTH_WAY.x0 + (NORTH_WAY.x1 - NORTH_WAY.x0) * s.t, z: NORTH_WAY.z0 + (NORTH_WAY.z1 - NORTH_WAY.z0) * s.t };
}
// how far a spot of the world is outside the North Gate's way (negative on it)
export function northGap(x, z) {
  const m = toMap(x, z);
  return onNorthWay(m.x, m.z).d - NORTH_WAY.half;
}

// What the city clears (2026-12-07): nothing that grows — a tree, a boulder, a tuft of grass, a flower — stands
// within WEED_CITY of the CITY line (inside the walls and that far beyond them), nor on the carriageway of the
// road's new stretch across the Foregate's yard to the gate. The old streams draw what they always drew; what
// they drew THERE is left out after the draw (roadside.js, scatter.js, foregate.js), colliders and all.
export const WEED_CITY = 8;
export const CARRIAGEWAY = 2.5; // either side of the new stretch's middle
const EXTENSION_PTS = PTS.slice(LEGACY_PTS.length - 1); // the new stretch alone, from the old road's end to the sill
// how far a spot of the world is from the middle of the road's new stretch
export function extensionGap(x, z) {
  let best = Infinity;
  for (let k = 0; k < EXTENSION_PTS.length - 1; k++) best = Math.min(best, toSegment(x, z, EXTENSION_PTS[k], EXTENSION_PTS[k + 1]).d);
  return best;
}
export const cityClears = (x, z) => cityGap(x, z) < WEED_CITY || extensionGap(x, z) < CARRIAGEWAY;

// The OLD walkable land, frozen: the clearing, the old road's way and the Foregate's round — the very sum
// walkGap was before the city (2026-12-07). For the streams of chance that were drawn by it (see the head).
export function legacyWalkGap(x, z) {
  return Math.min(Math.hypot(x, z) - VILLAGE_R, legacyRoadGap(x, z) - ROAD_HALF, Math.hypot(x - MARTIA.x, z - MARTIA.z) - MARTIA.r);
}

// The walkable land: the clearing, the way along the whole road, the Foregate's round, the city (right up to
// the CITY line, the wall's middle: the wall's own colliders stop him, not this), and the way out of the North Gate.
export function walkGap(x, z) {
  return Math.min(Math.hypot(x, z) - VILLAGE_R, roadGap(x, z) - ROAD_HALF, Math.hypot(x - MARTIA.x, z - MARTIA.z) - MARTIA.r, cityGap(x, z), northGap(x, z));
}

export function regionAt(x, z) {
  if (Math.hypot(x - MARTIA.x, z - MARTIA.z) < MARTIA.r + 14) return 'martia';
  if (Math.hypot(x, z) < VILLAGE_R + 4) return 'village';
  if (cityGap(x, z) < 14 || northGap(x, z) < 8) return 'martia'; // the city, its walls' foot, and the way out of its North Gate
  return 'road';
}

// Put a man found outside the walkable land back on its edge: the nearest
// point of the clearing's rim, the road's verge, the Foregate's round, the
// CITY line or the North Gate's way. Returns null while he is inside, else where
// he goes and the way out ({ x, z, nx, nz }), which player.js takes the speed out of.
const mapWayToWorld = (mx, mz) => ({ x: mx * MC + mz * MS, z: -mx * MS + mz * MC }); // a way (not a place) on the map, in the world
function clamp(p) {
  const x = p.x;
  const z = p.z;
  const dv = Math.hypot(x, z);
  const dm = Math.hypot(x - MARTIA.x, z - MARTIA.z);
  const r = nearestOnRoad(x, z);
  const m = toMap(x, z);
  const city = cityGapMap(m.x, m.z);
  const way = onNorthWay(m.x, m.z);
  if (dv <= VILLAGE_R || dm <= MARTIA.r || r.d <= ROAD_HALF || city <= 0 || way.d <= NORTH_WAY.half) return null;
  const options = [
    { gap: dv - VILLAGE_R, cx: 0, cz: 0, d: dv, R: VILLAGE_R },
    { gap: dm - MARTIA.r, cx: MARTIA.x, cz: MARTIA.z, d: dm, R: MARTIA.r },
    { gap: r.d - ROAD_HALF, cx: r.x, cz: r.z, d: r.d, R: ROAD_HALF },
  ];
  let o = options[0];
  for (const k of options) if (k.gap < o.gap) o = k;
  // the city: the nearest point of its line (from outside), and straight out from it
  if (city < o.gap || way.d - NORTH_WAY.half < o.gap) {
    let qx;
    let qz;
    let R;
    if (city <= way.d - NORTH_WAY.half) {
      qx = Math.min(Math.max(m.x, CITY.x0), CITY.x1);
      qz = Math.min(Math.max(m.z, CITY.z0), CITY.z1);
      R = 0;
    } else {
      qx = way.x;
      qz = way.z;
      R = NORTH_WAY.half;
    }
    const d = Math.hypot(m.x - qx, m.z - qz) || 1;
    const n = mapWayToWorld((m.x - qx) / d, (m.z - qz) / d);
    const at = toWorld(qx + ((m.x - qx) / d) * R, qz + ((m.z - qz) / d) * R);
    return { x: at.x, z: at.z, nx: n.x, nz: n.z };
  }
  const nx = (x - o.cx) / (o.d || 1);
  const nz = (z - o.cz) / (o.d || 1);
  return { x: o.cx + nx * o.R, z: o.cz + nz * o.R, nx, nz };
}

export const REALM_BOUND = { clamp };
