import { pathX, NORTH, LAYOUT } from './layout.js';
import { roadX } from './hollinLand.js';

// The land between (2026-12-03, the owner: "Expand the area you are able to
// walk around and explore all the way to Hollin Cross so you don't teleport
// there anymore and you can actually use your horse"). Brackenley and Hollin
// Cross are one world now: the village's path goes on out of the clearing as
// the east road, through the Brackenwood and out into open country, and comes
// up into the market town from the south, along its street, to the horse
// dealer's yard. This file says where things lie — pure, no THREE, no DOM:
//
//   HOLLIN              where Hollin Cross's own map (hollinLand.js) lies in the world, and how it is turned
//   toWorld / toMap     between Hollin Cross's map and the world
//   ROAD                the east road as one line: { points, length, at(d) → { x, z, dx, dz } }
//   roadGap(x, z)       how far a spot is from the road's middle
//   walkGap(x, z)       how far a spot is outside the walkable land (< 0 inside it) — the land
//                       as the seeded scenery was drawn round it (it never learns the masters' places)
//   masterGap(x, z)     how far a spot is outside the masters' places in the wood and their paths
//   underGap(x, z)      ...and outside their underground pieces (the workshop's room and stair)
//   REALM_BOUND         the walkable land as player.js's `bound`: { clamp(p) } — the village's
//                       clearing, a broad way along the road, the yard and town at Hollin Cross,
//                       and the masters' places and paths
//   regionAt(x, z)      'village' | 'road' | 'hollin' | 'wood': which part of the world a spot is in
//
// The world's axes are the village's (layout.js): x and z on the ground, north
// lying NORTH radians round from +x toward +z, the east road leaving along +z.

// ---------- Hollin Cross in the world ----------

// Its map is turned so that its north (-z) is the world's north, and laid down
// out along the east road, ENE of the village, a little over three hundred
// paces off — far enough that a walk there is a walk (a minute and more on
// foot, about twenty seconds at a gallop).
const TURN = Math.atan2(-Math.cos(NORTH), -Math.sin(NORTH));
const MC = Math.cos(TURN);
const MS = Math.sin(TURN);
export const HOLLIN = { x: 134, z: 294, turn: TURN, r: 32 }; // r: the walkable round about its yard
export const toWorld = (mx, mz) => ({ x: HOLLIN.x + mx * MC + mz * MS, z: HOLLIN.z - mx * MS + mz * MC });
export function toMap(x, z) {
  const dx = x - HOLLIN.x;
  const dz = z - HOLLIN.z;
  return { x: dx * MC - dz * MS, z: dx * MS + dz * MC };
}
// a facing on Hollin Cross's map (radians, its +z = 0) as a facing in the world
export const mapToWorldFacing = (f) => f + TURN;

// ---------- the east road ----------

// Down the middle of the village path and out of the clearing as it always
// ran; through the wood, bending north a little at a time; then out of the
// trees into open country, and north up the street of the market town to its
// market place. A curve through these points (Catmull-Rom), measured once.
const CONTROL = [
  ...[50, 60, 70, 80, 90, 100, 110, 120].map((z) => [pathX(z), z]), // the village's own path, on out of the clearing
  [1.5, 150],
  [10, 181],
  [22, 210],
  [36, 233],
  [51, 250],
  ...[72, 60, 50, 40, 30, 20, 14].map((mz) => {
    const p = toWorld(roadX(mz), mz); // up Hollin Cross's street, as its own map draws it
    return [p.x, p.z];
  }),
];

function curve(points, perUnit = 1) {
  const P = [points[0], ...points, points[points.length - 1]];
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

const PTS = curve(CONTROL, 0.5); // a point every two paces or so: the curve is gentle enough that the chords lie within a finger of it
const DIST = [0];
for (let i = 1; i < PTS.length; i++) DIST.push(DIST[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));

export const ROAD = {
  points: PTS,
  length: DIST[DIST.length - 1],
  // the place d along the road (from the village end) and the way it runs there
  at(d) {
    d = Math.min(Math.max(d, 0), this.length);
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

// distance from (x, z) to the segment a–b, and how far along it the nearest point lies (0…1)
function toSegment(x, z, a, b) {
  const ux = b[0] - a[0];
  const uz = b[1] - a[1];
  const l2 = ux * ux + uz * uz || 1e-9;
  const t = Math.min(1, Math.max(0, ((x - a[0]) * ux + (z - a[1]) * uz) / l2));
  return { d: Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t), t };
}

// The nearest point of the road: the coarse line first (every STRIDE'th
// point), then the fine one about the best coarse stretch. Cheap enough to be
// asked for every vertex of the land.
const STRIDE = 12;
export function nearestOnRoad(x, z) {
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
const NEAR_CELL = 8;
const NEAR_REACH = 30; // nearer than this, the distance is worked out exactly
const FAR_CELL = 12;
const FAR = { x0: -640, z0: -640, nx: 121, nz: 134 }; // the table covers the drawn land and a margin
let nearGrid = null;
let farTable = null;
function roadIndex() {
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
    for (let i = 0; i < FAR.nx; i++) farTable[j * FAR.nx + i] = nearestOnRoad(FAR.x0 + i * FAR_CELL, FAR.z0 + j * FAR_CELL).d;
  }
}
export function roadGap(x, z) {
  roadIndex();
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

// ---------- the walkable land ----------

export const VILLAGE_R = 78; // the village's clearing, as it always was (player.js held him to it)
export const ROAD_HALF = 20; // the way along the road: its verges, the fields and the wood's edge either side

// The DRAWS' gap: the walkable land as it was when the wood, the roadside and
// Hollin Cross were planted round it. scatter.js, roadside.js, hollin.js and the
// Map's East Road picture all ask it in the middle of drawing their random
// numbers, so a change to what it answers anywhere they ask re-rolls them (a
// wider walkGap moves 1,268 of the wood's 1,280 trees). Leave it exactly as it
// is: the masters' places are walkable by masterGap/underGap (below), which
// the bound, regionAt and the drawn land ask alongside it.
export function walkGap(x, z) {
  return Math.min(Math.hypot(x, z) - VILLAGE_R, roadGap(x, z) - ROAD_HALF, Math.hypot(x - HOLLIN.x, z - HOLLIN.z) - HOLLIN.r);
}

// ---------- the masters' places ----------
// LAYOUT.masters (layout.js): each master's place is a few rects and a path in
// from the clearing's rim. Kept here as plain numbers, so the gaps are a few
// sums a call (the land asks them for every facet of the ground).
const PIECES = []; // { x, z, cos, sin, hx, hz, under }
const LANES = []; // { ax, az, dx, dz, len2, half }
for (const m of Object.values(LAYOUT.masters)) {
  for (const p of m.pieces) PIECES.push({ x: p.x, z: p.z, cos: Math.cos(p.yaw), sin: Math.sin(p.yaw), hx: p.hx, hz: p.hz, under: !!p.under });
  for (let i = 0; i < m.path.length - 1; i++) {
    const [ax, az] = m.path[i];
    const [bx, bz] = m.path[i + 1];
    LANES.push({ ax, az, dx: bx - ax, dz: bz - az, len2: (bx - ax) ** 2 + (bz - az) ** 2, half: m.half });
  }
}

// every master's piece and path lies within this of the village's middle (the
// land asks the gaps only inside it — and 40 more, the hollow's reach)
export const MASTERS_REACH = Math.max(
  ...PIECES.map((p) => Math.hypot(p.x, p.z) + Math.hypot(p.hx, p.hz)),
  ...LANES.map((l) => Math.max(Math.hypot(l.ax, l.az), Math.hypot(l.ax + l.dx, l.az + l.dz)) + l.half)
);

// a rect's own frame (as layout.js worldToHouse): u along its x, v along its z
function rectGap(p, x, z) {
  const dx = x - p.x;
  const dz = z - p.z;
  const u = Math.abs(dx * p.cos - dz * p.sin) - p.hx;
  const v = Math.abs(dx * p.sin + dz * p.cos) - p.hz;
  return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0);
}
function laneGap(l, x, z) {
  const t = Math.min(1, Math.max(0, ((x - l.ax) * l.dx + (z - l.az) * l.dz) / l.len2));
  return Math.hypot(x - l.ax - t * l.dx, z - l.az - t * l.dz) - l.half;
}

// How far a spot lies outside the masters' places (their glades, clearings and
// grounds) and the paths to them — < 0 inside. Their underground pieces are
// not counted: the land over them is not walked on (underGap).
export function masterGap(x, z) {
  let best = Infinity;
  for (const p of PIECES) if (!p.under) best = Math.min(best, rectGap(p, x, z));
  for (const l of LANES) best = Math.min(best, laneGap(l, x, z));
  return best;
}

// How far a spot lies outside the masters' underground pieces (the workshop's
// room and its stair) — < 0 inside, in plan.
export function underGap(x, z) {
  let best = Infinity;
  for (const p of PIECES) if (p.under) best = Math.min(best, rectGap(p, x, z));
  return best;
}

export function regionAt(x, z) {
  if (Math.hypot(x - HOLLIN.x, z - HOLLIN.z) < HOLLIN.r + 14) return 'hollin';
  if (Math.hypot(x, z) < VILLAGE_R + 4) return 'village';
  if (Math.min(masterGap(x, z), underGap(x, z)) < 4) return 'wood'; // at a master's place, or on the way there
  return 'road';
}

// Put a man found outside the walkable land back on its edge: the nearest
// point of the clearing's rim, the road's verge, the round at Hollin Cross, or
// the edge of a master's place or path (underground pieces too: a man may stand
// wherever any of them says he may — the workshop's ring of colliders keeps him
// off the ground over its room). Returns null while he is inside, else where he
// goes and the way out ({ x, z, nx, nz }), which player.js takes the speed out
// of. The nearest edge of all is always an edge of the whole: were it inside
// another piece, that piece's own edge would be nearer.
function clamp(p) {
  const x = p.x;
  const z = p.z;
  const dv = Math.hypot(x, z);
  const dh = Math.hypot(x - HOLLIN.x, z - HOLLIN.z);
  const r = nearestOnRoad(x, z);
  if (dv <= VILLAGE_R || dh <= HOLLIN.r || r.d <= ROAD_HALF) return null;
  const options = [
    { gap: dv - VILLAGE_R, cx: 0, cz: 0, d: dv, R: VILLAGE_R },
    { gap: dh - HOLLIN.r, cx: HOLLIN.x, cz: HOLLIN.z, d: dh, R: HOLLIN.r },
    { gap: r.d - ROAD_HALF, cx: r.x, cz: r.z, d: r.d, R: ROAD_HALF },
  ];
  // a path: like the road, the nearest point of its middle line and its half-width
  for (const l of LANES) {
    const t = Math.min(1, Math.max(0, ((x - l.ax) * l.dx + (z - l.az) * l.dz) / l.len2));
    const cx = l.ax + t * l.dx;
    const cz = l.az + t * l.dz;
    const d = Math.hypot(x - cx, z - cz);
    if (d <= l.half) return null;
    options.push({ gap: d - l.half, cx, cz, d, R: l.half });
  }
  let o = options[0];
  for (const k of options) if (k.gap < o.gap) o = k;
  let nx = (x - o.cx) / (o.d || 1);
  let nz = (z - o.cz) / (o.d || 1);
  let best = { gap: o.gap, x: o.cx + nx * o.R, z: o.cz + nz * o.R, nx, nz };
  // a piece: the nearest point of its rect, and the way out from there
  for (const q of PIECES) {
    const dx = x - q.x;
    const dz = z - q.z;
    const u = dx * q.cos - dz * q.sin;
    const v = dx * q.sin + dz * q.cos;
    const cu = Math.max(-q.hx, Math.min(q.hx, u));
    const cv = Math.max(-q.hz, Math.min(q.hz, v));
    if (cu === u && cv === v) return null; // inside it
    const gap = Math.hypot(u - cu, v - cv);
    if (gap < best.gap) {
      const ex = q.x + cu * q.cos + cv * q.sin;
      const ez = q.z - cu * q.sin + cv * q.cos;
      best = { gap, x: ex, z: ez, nx: (x - ex) / gap, nz: (z - ez) / gap };
    }
  }
  return { x: best.x, z: best.z, nx: best.nx, nz: best.nz };
}

export const REALM_BOUND = { clamp };
