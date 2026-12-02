import * as THREE from 'three';
import { fbm2, smoothstep, tintFaces } from '../meshUtils.js';

// The mountain top Highstrand is built into: where every terrace, stair and
// cliff stands, how high the ground is at any (x, z), where the water is, and
// the ground itself drawn as one faceted mesh.
//
// The summit of the Grimfells is not flat. The university is cut into it in
// terraces: the Great Lawn and the Hall of Computer Science on the main level
// (y 0), the gate a level below it (y -6) at the head of the road up from the
// south, the halls still to come on terraces of their own (Commerce up at +3,
// General Studies and the Greenhouse down at -3, the Observatory on a knob of
// rock at +8). Behind it all to the north-west the crag — the true summit
// rock — rises twenty paces sheer, and out of a cleft in it the falls drop
// into the pond, whose overflow runs west across the stream terrace and over
// the edge of the mountain. The Library is in the crag, behind the falls.
//
// Campus coordinates: x east, z south (the gate is at +z), y up.
//
// Everything that stands on the ground is laid square to x and z, and every
// terrace's edge lies on a whole number: the ground mesh then meets each cliff
// and retaining wall exactly at its foot and its top (buildGround), and the
// walls and their colliders can be read off the land itself (walls.js).
//
//   campusLand(x, z)      the walked ground (the library's floor, the grotto and the tunnel cut out of the crag)
//   visualLand(x, z)      the drawn ground (the crag whole over them: from outside it is one mountain)
//   landInfo(x, z, visual)  { y, pad } — the pad that ground belongs to (FLANK: the mountainside)
//   waterAt(x, z)         the water's surface there, or null: the pond, the grotto's pool, the stream
//   buildGround()         the ground's mesh, near and far

export const WATER_Y = -0.4; // the pond's surface

// ---------- the pads: every level piece of ground, and the crag ----------
// rect [x0, x1, z0, z1]; y (level) or h(x, z) (the crag); later pads win where they overlap.
//   walk   a man may stand on it
//   face   what its edge shows where the ground falls away from it: 'wall' (dressed
//          sandstone), 'rock' (the mountain's own)
//   rail   what stops him at the top of that edge: 'parapet' (battlements),
//          'balustrade', 'kerb' (rough stones and an iron rail), null (nothing)
//   drop   how far below its edge the mountainside begins (0: the slope starts at its rim)
//   ground how its top is painted

// The crag: the summit rock, its top broken and rising to the north-west
export function crag(x, z) {
  const n = fbm2(x * 0.07 + 3.1, z * 0.07 - 1.7) - 0.5;
  let h = 16.5 + n * 7 + Math.max(0, -48 - z) * 0.32;
  h += 12 * Math.exp(-((x + 24) ** 2 + (z + 74) ** 2) / 700);
  return h;
}

// the grotto behind the falls: a ledge round a pool that opens to the pond
export const GROTTO = { x0: -24, x1: -16, z0: -48, z1: -44, ledge: 0.05, pool: { x0: -22.8, x1: -16, z0: -46.4, z1: -44, bed: -1.6 }, steps: { x0: -20.6, x1: -18.6 }, ceil: 4.6 };
// the tunnel from the dry door to the library's second door
export const TUNNEL = { x0: -12, x1: -10, z0: -48, z1: -44, floor: 0.05, ceil: 2.9 };
// the library's box inside the crag (library.js builds in it, and lays its own floors and the
// steps up at its two doors: the land under it lies at the doors' sills); its light-well rises
// through the crag to the sky, out of the floor of the cleft the falls come down
export const LIBRARY_BOX = { x0: -34, x1: -6, z0: -66, z1: -48, land: 0.05, floor: 0.6, ceil: 10, well: { x: -20, z: -54.07, r: 1.1, top: 10.7 } };
// the falls: their lip in the crag's face, and the cleft the water comes down to it in
export const FALLS = { x0: -22.8, x1: -16.2, lip: 14, face: -44, foot: -41.7, spill: { x0: -24.2, x1: -23.0 } };

function grottoFloor(x, z) {
  const P = GROTTO.pool;
  if (x > P.x0 && z > P.z0) return P.bed;
  return GROTTO.ledge;
}

const P = (id, rect, opts) => ({ id, x0: rect[0], x1: rect[1], z0: rect[2], z1: rect[3], walk: true, face: 'wall', rail: 'parapet', drop: 2.6, ground: 'paving', ...opts });

export const PADS = [
  // the crag, and the summit rock behind it
  P('crag-west', [-68, -46, -100, -42], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, ground: 'rock' }),
  P('crag', [-46, 4, -100, -44], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, ground: 'rock' }),
  P('crag-east', [2, 14, -100, -48], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, ground: 'rock' }),
  // the main level
  P('pond', [-40, -2, -44, -12], { y: 0, ground: 'garden' }),
  P('stream', [-60, -30, -29, -12], { y: 0, ground: 'meadow' }),
  P('stream-north', [-60, -46, -42, -29], { y: 0, ground: 'meadow' }),
  P('core', [-22, 20, -20, 14], { y: 0, rail: 'balustrade', ground: 'lawn' }),
  P('hall', [17, 48, -22, 18], { y: 0, ground: 'paving' }),
  P('garden', [5, 32, 14, 27], { y: 0, rail: 'balustrade', ground: 'garden' }),
  P('path', [17, 50, 14, 27], { y: 0, ground: 'paving' }),
  P('belvedere', [32, 48, 26, 41], { y: 0, ground: 'paving' }),
  P('avenue', [-6, 6, 14, 31], { y: 0, rail: 'balustrade', ground: 'avenue' }),
  // the terraces of the halls still to come, and the gate's
  P('commerce', [-60, -22, -12, 14], { y: 3, ground: 'site' }),
  P('studies', [-44, -6, 14, 43], { y: -3, rail: 'balustrade', ground: 'site' }),
  P('greenhouse', [6, 32, 27, 43], { y: -3, rail: 'balustrade', ground: 'garden' }),
  P('gate', [-15, 15, 43, 63], { y: -6, ground: 'paving' }),
  P('knob', [2, 22, -48, -34], { y: 8, ground: 'site' }),
  // the diving rock: a spur of the crag over the pond's west side, in two steps
  P('dive-high', [-46, -33, -44, -34], { y: 7.5, face: 'rock', rail: 'kerb', ground: 'rock' }),
  P('dive-low', [-46, -33, -34, -31], { y: 3.5, face: 'rock', rail: 'kerb', ground: 'rock' }),
  P('dive-landing', [-46, -42, -31, -29], { y: 3.5, face: 'rock', rail: 'kerb', ground: 'rock' }),
  // the cleft in the crag the falls come down to their lip in
  P('cleft', [-24, -16, -58, -44], { y: FALLS.lip - 0.2, tag: 'cleft', walk: false, face: 'rock', rail: null, drop: 0, ground: 'rock' }),
];

// The stairs, each a ramp (floors.js) with steps drawn on it. The ground under
// a stair is its lower level (land is always found underfoot, so a stair's
// footprint must never be higher ground than its foot). viaduct: no ground at
// all under it — it crosses a gorge on arches.
//   [x0, x1, z0, z1], axis, the height at the low end of the axis, at the high end
const S = (id, rect, axis, a, b, opts = {}) => ({ id, x0: rect[0], x1: rect[1], z0: rect[2], z1: rect[3], axis, ya: a, yb: b, low: Math.min(a, b), high: Math.max(a, b), ...opts });
export const STAIRS = [
  S('grand', [-6, 6, 31, 43], 'z', 0, -6, { steps: 15, grand: true }), // the avenue down to the gate
  S('commerce', [-27, -22, -3, 3], 'x', 3, 0, { steps: 7 }),
  S('studies', [-16, -12, 14, 19], 'z', 0, -3, { steps: 7 }),
  S('studies-gate', [-14, -10, 38, 43], 'z', -3, -6, { steps: 7 }),
  S('greenhouse-gate', [10, 14, 38, 43], 'z', -3, -6, { steps: 7 }),
  S('greenhouse', [14, 18, 27, 32], 'z', 0, -3, { steps: 7 }),
  S('belvedere', [27, 32, 35, 39], 'x', -3, 0, { steps: 7 }), // the Belvedere's own way down
  S('observatory', [8, 12, -34, -20], 'z', 8, 0, { steps: 19, viaduct: true }), // over the gorge, up to the knob
  S('stream-commerce', [-58, -54, -17, -12], 'z', 0, 3, { steps: 7 }),
  S('dive-low', [-42, -33, -31, -29], 'x', 3.5, 0, { steps: 9, rock: true }), // cut in the rock
  S('dive-high', [-45, -43, -38, -32], 'z', 7.5, 3.5, { steps: 9, rock: true }),
];

// Pieces cut out of the crag for the walker only (the drawn crag stays whole over them)
const CARVES = [
  { id: 'grotto', x0: GROTTO.x0, x1: GROTTO.x1, z0: GROTTO.z0, z1: GROTTO.z1, h: grottoFloor, tag: 'grotto' },
  { id: 'tunnel', x0: TUNNEL.x0, x1: TUNNEL.x1, z0: TUNNEL.z0, z1: TUNNEL.z1, y: TUNNEL.floor, tag: 'tunnel' },
  { id: 'library', x0: LIBRARY_BOX.x0, x1: LIBRARY_BOX.x1, z0: LIBRARY_BOX.z0, z1: LIBRARY_BOX.z1, y: LIBRARY_BOX.land, tag: 'library' },
].map((c) => ({ walk: true, face: 'rock', rail: null, drop: 0, ground: 'rock', carve: true, ...c }));

const STAIR_PADS = STAIRS.filter((s) => !s.viaduct).map((s) => ({ id: `stair:${s.id}`, x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1, y: s.low, walk: true, face: 'wall', rail: null, drop: 3, ground: 'paving', stair: s }));

// the main level is one piece of ground, whatever pads it is laid out in
const MAIN = ['pond', 'stream', 'stream-north', 'core', 'hall', 'garden', 'path', 'belvedere', 'avenue'];
for (const p of PADS) if (MAIN.includes(p.id)) p.tag = 'main';
for (const p of [...PADS, ...STAIR_PADS, ...CARVES]) p.tag ??= p.id;

export const FLANK = { id: 'flank', tag: 'flank', walk: false, face: 'rock', rail: null, ground: 'flank' };

const WALK_PADS = [...PADS, ...STAIR_PADS, ...CARVES];
const SEEN_PADS = [...PADS, ...STAIR_PADS];
// the pads that throw a slope of mountainside round themselves (carves and stairs are inside others)
const CONE_PADS = PADS;

// ---------- the pond ----------
// Its outline, round from the cliff under the falls; each edge's shore: how far
// out from it the bed takes to fall to its depth (null: no shore — the water
// goes on, under the falls into the grotto, or out into the stream).
export const POND = [
  [-22.6, -44.0], [-16.0, -44.0], [-15.2, -42.4], [-12.6, -41.0], [-10.6, -38.2], [-9.8, -34.6],
  [-10.4, -30.6], [-12.2, -26.8], [-15.2, -23.9], [-19.4, -22.4], [-23.6, -22.8], [-27.0, -24.0],
  [-29.4, -24.9], [-30.5, -28.2], [-30.5, -41.0], [-29.4, -42.4], [-24.2, -42.4], [-22.6, -43.0],
];
const SHORE = [null, 1.2, 2, 3, 5.5, 5.5, 5.5, 5.5, 5.5, 5.5, 5, 4, 2, null, 0.9, 0.9, 0.9, 0.6];

function inPoly(pts, x, z) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

function segDist(x, z, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const L = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L));
  return { d: Math.hypot(x - ax - dx * t, z - az - dz * t), t };
}

export function inPond(x, z) {
  return x > -31 && x < -9.5 && z > -44.01 && z < -22 && inPoly(POND, x, z);
}

// how deep the pond may be here: deepest under the falls and under the diving rock
function pondDepth(x, z) {
  let d = 2.6;
  d += 1.8 * Math.exp(-((x + 19.6) ** 2 + (z + 42.2) ** 2) / 20); // the falls dig their own pool
  d += 1.6 * Math.exp(-((x + 28.4) ** 2 + (z + 36.8) ** 2) / 12); // under the high rock
  d += 1.5 * Math.exp(-((x + 28.9) ** 2 + (z + 32.2) ** 2) / 6); // under the low one
  d -= 1.1 * smoothstep(z, -30, -23); // shallower to the south, where the beach is
  return d;
}

function pondBed(x, z) {
  let k = 1;
  for (let i = 0; i < POND.length; i++) {
    const r = SHORE[i];
    if (r === null) continue;
    const a = POND[i];
    const b = POND[(i + 1) % POND.length];
    const { d } = segDist(x, z, a[0], a[1], b[0], b[1]);
    k = Math.min(k, smoothstep(d, 0, r));
  }
  return -0.12 - pondDepth(x, z) * k;
}

// ---------- the stream ----------
// From the pond's south-west corner across the stream terrace and over the
// mountain's western edge. The water steps down once on the way, at a sill.
export const STREAM = {
  pts: [[-29.0, -26.6], [-33.0, -26.0], [-38.0, -25.0], [-43.0, -25.8], [-48.0, -24.6], [-53.0, -25.2], [-61.0, -24.8]],
  half: 1.5, // the water's half-width
  bank: 0.7, // and the bank's, up to the terrace
  sill: -40.4, // where it steps down
  edge: -60, // the summit's edge: over it, the long fall
};
export function streamSurface(x) {
  return x > STREAM.sill + 0.3 ? WATER_Y : x < STREAM.sill - 0.3 ? -0.8 : WATER_Y - 0.4 * smoothstep(-x, -STREAM.sill - 0.3, -STREAM.sill + 0.3);
}
// the distance from (x, z) to the stream's middle line, and where along it
function streamNear(x, z) {
  let best = { d: Infinity, x: 0 };
  const p = STREAM.pts;
  for (let i = 0; i < p.length - 1; i++) {
    const { d, t } = segDist(x, z, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]);
    if (d < best.d) best = { d, x: p[i][0] + (p[i + 1][0] - p[i][0]) * t };
  }
  return best;
}
function streamBed(x, z) {
  if (x > -28.6 || x < -61.2 || z < -30.5 || z > -21) return null;
  const { d, x: sx } = streamNear(x, z);
  const W = STREAM.half;
  if (d > W + STREAM.bank) return null;
  const surf = streamSurface(sx);
  if (d < W) return surf - 0.06 - 0.5 * (1 - (d / W) ** 2);
  return surf - 0.06 + (0.06 - surf) * smoothstep(d, W, W + STREAM.bank);
}

// ---------- the land ----------

const inRect = (p, x, z) => x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1;
const rectDist = (p, x, z) => Math.hypot(Math.max(p.x0 - x, 0, x - p.x1), Math.max(p.z0 - z, 0, z - p.z1));

// the mountain under everything: the summit's own rock (-14), the long fall of the
// fells to the plain 200 below, and the higher ground running on north behind the crag
export function base(x, z) {
  const r = Math.hypot(x, z - 4);
  const t = Math.min(1, Math.max(0, (r - 40) / 215));
  let h = -11 - 195 * t * t * (3 - 2 * t);
  h += (fbm2(x * 0.016 + 7, z * 0.016 - 3) - 0.5) * (4 + 16 * Math.min(1, r / 120)) * (r > 230 ? 0.25 : 1);
  h = Math.max(h, 38 - 0.011 * ((x + 24) ** 2 + (z + 84) ** 2)); // the fells north of the crag
  if (r > 140) {
    // the rest of the Grimfells round about: broad bare fells, all lower than this one
    for (const [fx, fz, fr, fh] of FAR.fells) {
      const d2 = ((x - fx) ** 2 + (z - fz) ** 2) / (fr * fr);
      if (d2 < 1) h = Math.max(h, FAR.plain + fh * (1 - d2) ** 1.6 * (0.9 + 0.2 * fbm2(x * 0.02, z * 0.02)));
    }
  }
  if (r > 120) {
    // the lake's bed, the river's, and the sea's floor, below the plain
    const e = ((x - FAR.lake.x) / FAR.lake.rx) ** 2 + ((z - FAR.lake.z) / FAR.lake.rz) ** 2;
    if (e < 2.4) h = Math.min(h, -209.5 + 16 * Math.max(0, e - 0.85));
    if (r > 200) {
      let d = Infinity;
      const R = FAR.river;
      for (let i = 0; i < R.length - 1; i++) d = Math.min(d, segDist(x, z, R[i][0], R[i][1], R[i + 1][0], R[i + 1][1]).d);
      if (d < 16) h = Math.min(h, -207.4 + d * 0.25);
    }
    if (x > FAR.seaX - 70) h = Math.min(h, FAR.plain + 0.6 - (x - (FAR.seaX - 70)) * 0.12);
  }
  return h;
}

// what lies below the mountain, as the realm's map has it (view.js draws it)
export const FAR = {
  plain: -206,
  lake: { x: 183, z: 205, rx: 128, rz: 60, y: -205.2 },
  river: [[-108, -25], [-140, -18], [-176, 12], [-196, 70], [-178, 150], [-120, 205], [-50, 236], [10, 238], [50, 222], [72, 212]],
  road: [[0, 68], [-8, 80], [9, 94], [-7, 108], [11, 124], [2, 150], [14, 190], [26, 236], [30, 300], [34, 380], [30, 470]],
  kingsholt: { x: 352, z: 300 },
  hollin: { x: 30, z: 474 },
  brackenwood: { x: -205, z: 480, rx: 190, rz: 105 },
  seaX: 520,
  // [x, z, radius, height over the plain]: west along the chain, north behind it, and a few to the north-east
  fells: [
    [-290, -30, 150, 150], [-470, -120, 190, 168], [-680, -10, 200, 130], [-360, 120, 120, 95],
    [-130, -360, 200, 160], [150, -420, 210, 172], [-400, -400, 220, 150], [400, -460, 210, 140],
    [320, -250, 150, 110], [560, -360, 200, 120],
  ],
};

function padHeight(p, x, z) {
  return p.h ? p.h(x, z) : p.y;
}

// the ground off every pad: the mountainside, falling steeply from each terrace's
// edge (a wall's height below it) and from the crag's rim, down to the mountain under it all
function flank(x, z) {
  let h = base(x, z);
  for (const p of CONE_PADS) {
    const d = rectDist(p, x, z);
    if (d > 40) continue;
    const top = p.h ? p.h(Math.min(p.x1, Math.max(p.x0, x)), Math.min(p.z1, Math.max(p.z0, z))) : p.y;
    const c = top - p.drop - 1.8 * d;
    if (c > h) h = c;
  }
  return h;
}

const _info = { y: 0, pad: FLANK };
export function landInfo(x, z, visual = false) {
  const list = visual ? SEEN_PADS : WALK_PADS;
  let pad = null;
  for (let i = list.length - 1; i >= 0; i--) {
    if (inRect(list[i], x, z)) {
      pad = list[i];
      break;
    }
  }
  if (!pad) {
    _info.y = flank(x, z);
    _info.pad = FLANK;
    return _info;
  }
  let y = padHeight(pad, x, z);
  if (pad.id === 'pond' && inPond(x, z)) y = pondBed(x, z);
  else if (pad.id === 'stream' || pad.id === 'pond') {
    const s = streamBed(x, z);
    if (s !== null) y = Math.min(y, s);
  }
  _info.y = y;
  _info.pad = pad;
  return _info;
}

export const campusLand = (x, z) => landInfo(x, z, false).y;
export const visualLand = (x, z) => landInfo(x, z, true).y;

// ---------- the water ----------
export function waterAt(x, z) {
  const G = GROTTO.pool;
  if (x > G.x0 && x < G.x1 && z > G.z0 && z <= G.z1) return WATER_Y;
  if (inPond(x, z)) return WATER_Y;
  if (x < -28.6 && x > STREAM.edge - 0.3 && z > -30 && z < -21) {
    const { d, x: sx } = streamNear(x, z);
    if (d < STREAM.half) return streamSurface(sx);
  }
  return null;
}

// ---------- painting the ground ----------

const C = {
  paving: 0xe5d5b3,
  pavingDark: 0xcdb68e,
  lawn: 0x86ad55,
  meadow: 0x9cab5c,
  garden: 0x8fb05a,
  rock: 0xa08c70,
  rockDark: 0x86735c,
  heather: 0x7d7a52,
  sand: 0xe2cfa0,
  wetSand: 0xb7a27a,
  bed: 0x6f7c63,
  bedDeep: 0x3f5a5a,
  pebble: 0x9a927c,
  site: 0xc9b48e,
};

// where on a pad the paths run (paved) and where it is grass
function paintPad(pad, x, z, y, c) {
  const n = fbm2(x * 0.7, z * 0.7) - 0.5;
  const set = (hex, spread = 0.12) => {
    c.setHex(hex);
    c.multiplyScalar(1 + n * spread);
  };
  if (pad.carve) return set(C.rockDark);
  if (pad.stair) return set(C.paving, 0.08);
  switch (pad.ground) {
    case 'paving':
      return set((Math.floor(x / 1.6) + Math.floor(z / 1.6)) % 2 ? C.paving : C.pavingDark, 0.06);
    case 'lawn': {
      const r = Math.hypot(x, z);
      if (r < 15.5) return set(C.lawn, 0.18);
      if (r < 19) return set(C.paving, 0.08);
      if (Math.abs(z) < 2.2 || Math.abs(x) < 2.2 || Math.abs(x - z) < 2.4) return set(C.paving, 0.08); // the paths out from the ring
      return set(C.garden, 0.2);
    }
    case 'avenue':
      return set(Math.abs(x) < 2.6 ? C.paving : C.lawn, Math.abs(x) < 2.6 ? 0.08 : 0.16);
    case 'site':
      return set(pad.id === 'knob' && Math.hypot(x - 12, z + 41) > 6.6 && Math.abs(x - 10) > 2 ? C.meadow : C.site, 0.14);
    case 'rock':
      return set(C.rock, 0.22);
    case 'meadow': {
      if (y < -0.05) return set(y < -0.7 ? C.pebble : C.wetSand, 0.14); // the stream's bed and banks
      const onPath = Math.abs(z + 20) < 1.4 || Math.abs(x + 56) < 1.3;
      return set(onPath ? C.paving : C.meadow, onPath ? 0.08 : 0.2);
    }
    case 'garden': {
      if (pad.id === 'pond') {
        if (y < -0.12) return set(y < -2.2 ? C.bedDeep : y < -0.9 ? C.bed : C.wetSand, 0.14);
        // the beach on the south and east, a rock shelf along the cliff and under the diving rock
        if (z < -42.2 || (x < -30.3 && z < -28.6)) return set(C.rock, 0.2);
        const shore = inPond(x - 2.4, z + 0) || inPond(x, z + 2.4) || inPond(x + 1.5, z - 1.2);
        if (shore && x > -30 && z > -41) return set(C.sand, 0.08);
        const onPath = Math.abs(x + 5) < 1.4 || Math.abs(z + 15) < 1.4;
        return set(onPath ? C.paving : C.garden, onPath ? 0.08 : 0.2);
      }
      if (pad.id === 'garden') {
        const onPath = Math.abs(z - 20.5) < 1.6 || Math.abs(x - 16) < 1.2;
        return set(onPath ? C.paving : C.garden, onPath ? 0.08 : 0.2);
      }
      if (pad.id === 'greenhouse') {
        const onPath = Math.abs(z - 31) < 1.5 || Math.hypot(x - 21.5, z - 37) < 6;
        return set(onPath ? C.site : C.garden, 0.18);
      }
      return set(C.garden, 0.2);
    }
  }
  return set(C.meadow);
}

function paintFlank(x, y, z, ny, c) {
  const steep = 1 - ny;
  const n = fbm2(x * 0.05, z * 0.05);
  c.setHex(steep > 0.42 ? (y > -40 ? C.rock : C.rockDark) : steep > 0.16 ? C.heather : C.meadow);
  c.multiplyScalar(0.84 + n * 0.28 + Math.min(0.08, -y * 0.0004));
}

// ---------- the ground's mesh ----------

const NUDGE = 0.02;

// The near ground on a grid of whole paces (fine), then of two (coarse), then
// rings out to the plain (far). A grid cell whose corners lie on more than one
// pad straddles an edge: each corner is then read a hair inside the cell, so
// the cell lies flat on its own pad right up to the edge — the drop at the
// edge is left open for the wall or the cliff face that stands there (walls.js).
export function buildGround() {
  const F = { x0: -62, x1: 62, z0: -60, z1: 66 };
  const pos = [];
  const pads = [];
  const sample = (x, z) => {
    const i = landInfo(x, z, true);
    return { y: i.y, pad: i.pad };
  };
  const tri = (a, b, c, pad) => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    pads.push(pad);
  };
  const quad = (p00, p10, p01, p11, pad) => {
    tri(p00, p01, p10, pad);
    tri(p10, p01, p11, pad);
  };
  // one cell [x, x + s] × [z, z + s]: whole, or a hair in from its edges, or split
  const W = LIBRARY_BOX.well;
  function cell(x, z, s, depth = 0) {
    const cx = x + s / 2;
    const cz = z + s / 2;
    if (Math.hypot(cx - W.x, cz - W.z) < W.r + 0.15) return; // the light-well's mouth, left open to the sky
    const mid = sample(cx, cz);
    const corners = [[x, z], [x + s, z], [x, z + s], [x + s, z + s]];
    const pts = [];
    let pure = true;
    for (const [px, pz] of corners) {
      const e = sample(px, pz);
      if (e.pad.tag === mid.pad.tag) {
        pts.push([px, e.y, pz]);
        continue;
      }
      const nx = px + Math.sign(cx - px) * NUDGE;
      const nz = pz + Math.sign(cz - pz) * NUDGE;
      const nd = sample(nx, nz);
      if (nd.pad.tag !== mid.pad.tag) pure = false;
      pts.push([px, nd.y, pz]);
    }
    if (!pure) {
      if (depth < 2) {
        const h = s / 2;
        for (const [dx, dz] of [[0, 0], [h, 0], [0, h], [h, h]]) cell(x + dx, z + dz, h, depth + 1);
      }
      return;
    }
    quad(pts[0], pts[1], pts[2], pts[3], mid.pad);
  }
  for (let x = F.x0; x < F.x1; x++) for (let z = F.z0; z < F.z1; z++) cell(x, z, 1);
  const fineTris = pos.length / 9;

  // the coarse ring round it: cells of two paces; one beside the fine grid takes
  // that edge's middle point too, so no crack opens along the seam
  const R = 120;
  const fine = (x, z) => x >= F.x0 && x < F.x1 && z >= F.z0 && z < F.z1;
  for (let x = -124; x < 124; x += 2) {
    for (let z = -124; z < 124; z += 2) {
      if (fine(x + 1, z + 1) || Math.hypot(x + 1, z + 1) > R) continue;
      const v = (px, pz) => [px, visualLand(px, pz), pz];
      const c = v(x + 1, z + 1);
      const ring = [v(x, z)];
      if (fine(x + 1, z - 1)) ring.push(v(x + 1, z));
      ring.push(v(x + 2, z));
      if (fine(x + 3, z + 1)) ring.push(v(x + 2, z + 1));
      ring.push(v(x + 2, z + 2));
      if (fine(x + 1, z + 3)) ring.push(v(x + 1, z + 2));
      ring.push(v(x, z + 2));
      if (fine(x - 1, z + 1)) ring.push(v(x, z + 1));
      if (ring.length === 4) {
        tri(ring[0], ring[3], ring[1], FLANK);
        tri(ring[1], ring[3], ring[2], FLANK);
      } else for (let i = 0; i < ring.length; i++) tri(c, ring[(i + 1) % ring.length], ring[i], FLANK);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  let f = 0;
  tintFaces(geo, (x, y, z, ny, c) => {
    const pad = pads[f++];
    if (pad === FLANK || pad.ground === 'flank') return paintFlank(x, y, z, ny, c);
    if (pad.face === 'rock' && ny < 0.75) return paintFlank(x, y, z, ny, c);
    paintPad(pad, x, z, y, c);
  });
  geo.computeVertexNormals();
  const near = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  near.receiveShadow = true;
  near.name = 'campus-ground';

  // the far fells: rings from beside the coarse grid out to the plain, a little
  // below it where they overlap
  const rings = [];
  for (let r = 112; r < 900; r *= 1.085) rings.push(r);
  const SEG = 120;
  const fp = [];
  const at = (r, i) => {
    const a = (i / SEG) * Math.PI * 2;
    const x = Math.sin(a) * r;
    const z = 4 + Math.cos(a) * r;
    return [x, base(x, z) - 0.6 * (1 - smoothstep(r, 112, 126)), z];
  };
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < SEG; i++) {
      const a = at(rings[k], i);
      const b = at(rings[k], i + 1);
      const c = at(rings[k + 1], i);
      const d = at(rings[k + 1], i + 1);
      fp.push(...a, ...c, ...b, ...b, ...c, ...d);
    }
  }
  const fgeo = new THREE.BufferGeometry();
  fgeo.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3));
  tintFaces(fgeo, (x, y, z, ny, c) => {
    if (y > -110 && Math.hypot(x, z - 4) > 160) {
      // the bare tops of the far fells: pale stone and thin grass
      c.setHex(ny > 0.8 ? 0xa9ab86 : 0xbdb6a2);
      c.multiplyScalar(0.88 + fbm2(x * 0.02, z * 0.02) * 0.2);
      return;
    }
    if (y < -195) {
      c.setHex(C.meadow);
      c.multiplyScalar(0.8 + fbm2(x * 0.01, z * 0.01) * 0.35);
      return;
    }
    paintFlank(x, y, z, ny, c);
  });
  fgeo.computeVertexNormals();
  const far = new THREE.Mesh(fgeo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  far.name = 'campus-fells';
  return { near, far, triangles: pos.length / 9 + fp.length / 9, fineTris, coarseTris: pos.length / 9 - fineTris, farTris: fp.length / 9 };
}

export const BOUND = { x: 0, z: 4, r: 77 };
