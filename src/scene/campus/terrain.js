import * as THREE from 'three';
import { fbm2, smoothstep, tintFaces } from '../meshUtils.js';

// The mountain top Highstrand is built into: where every pad, stair and cliff
// stands, how high the ground is at any (x, z), where the water is, and the
// ground itself drawn as one faceted mesh.
//
// The summit of the Grimfells is jungle (the owner, 2026-12-02: "built in and
// mixed with the nature … a jungly vibe with trees"). The halls do not stand on
// one great terrace: each has a pad of its own — a sandstone platform, a paved
// court, a lawn — and between them the jungle floor runs on at its own levels,
// a little below the paths as a rule, rising into ridges and a hill. Stone
// stairs and paths join the pads; the jungle between them is not walked (its
// edges are banks and walls with something on top to stop a man), but for one
// way through it: the Waterfall Trail, a dirt path that climbs the hill north of
// the Hall of Computer Science in five long switchbacks to a fork under the crag,
// where a stair cut in the rock goes on up to the top of the falls and the trail
// itself comes down into the glade where the pond is. The glade is shut in on
// every other side: the crag to the north, ridges west and south, the hill east.
//
// Levels: the gate -6; the landing on the grand stair, General Studies, Commerce
// and the Greenhouse -3; the Great Lawn, the Hall of Computer Science, the
// Belvedere and the glade 0; the Scriptorium (the Hall of English) +3; the
// Observatory's knob +8; the top of the falls +13.8.
//
// Campus coordinates: x east, z south (the gate is at +z), y up.
//
// Every pad and stair is square to x and z, and every edge of one lies on a
// whole number: the ground mesh then meets each wall, bank and cliff exactly
// at its foot and its top (buildGround), and the walls and their colliders are
// read off the land itself (walls.js).
//
//   campusLand(x, z)      the walked ground (the library's floor, the grotto and the tunnel cut out of the crag)
//   visualLand(x, z)      the drawn ground (the crag whole over them: from outside it is one mountain)
//   landInfo(x, z, visual)  { y, pad } — the pad that ground belongs to (WILD: the jungle floor; FLANK: the mountainside)
//   waterAt(x, z)         the water's surface there, or null: the pond, the grotto's pool, the stream
//   trailNear(x, z)       the Waterfall Trail nearest (x, z): { d, y, s, nx, nz, leg }
//   buildGround()         the ground's mesh, near and far

export const WATER_Y = -0.4; // the pond's surface

// ---------- the crag and what is cut into it ----------

// The crag: the summit rock, its top broken and rising to the north-west
export function crag(x, z) {
  const n = fbm2(x * 0.07 + 3.1, z * 0.07 - 1.7) - 0.5;
  let h = 16.5 + n * 7 + Math.max(0, -48 - z) * 0.32;
  h += 12 * Math.exp(-((x + 24) ** 2 + (z + 74) ** 2) / 700);
  return h;
}

// the grotto behind the falls: a ledge round a pool that opens to the pond
export const GROTTO = { x0: -24, x1: -16, z0: -48, z1: -44, ledge: 0.05, pool: { x0: -22.8, x1: -16, z0: -46.4, z1: -44, bed: -1.6 }, steps: { x0: -22, x1: -18 }, ceil: 4.6 };
// the tunnel from the dry door to the library's second door
export const TUNNEL = { x0: -12, x1: -10, z0: -48, z1: -44, floor: 0.05, ceil: 2.9 };
// the library's box inside the crag (library.js builds in it, and lays its own floors and the
// steps up at its two doors: the land under it lies at the doors' sills); its light-well rises
// through the crag to the sky, out of the floor of the cleft the falls come down
export const LIBRARY_BOX = { x0: -34, x1: -6, z0: -66, z1: -48, land: 0.05, floor: 0.6, ceil: 10, well: { x: -20, z: -54.07, r: 1.1, top: 10.7 } };
// The Quiet Rooms (2026-12-13): the library's closed-off wing, carved into the rock east of the hall —
// a passage, two study rooms north of it and the tutors' room south of it (library.js builds it all; the
// land under it lies at the doors' sills, as the hall's). Its west wall is the hall's own east rock, and its
// one way in is the door cut through that rock on the ground floor (`door`, along z; its sill the floor).
// The one place the annex's box is written: library.js imports it.
export const LIBRARY_ANNEX = { x0: -6, x1: 6, z0: -69, z1: -56, t: 0.8, land: 0.05, floor: 0.6, ceil: 4.0, door: { z0: -62.8, z1: -61.6, spring: 2.4, top: 3.0 } };
// The Lantern Archive, beyond the old reading room's north-west corner. The
// rock over the three decks remains whole, including under the summit path.
export const ARCHIVE = {
  x0: -63, x1: 3, z0: -98, z1: -70, decks: [0.6, 5.2, 9.8], ceil: 14.4,
  atrium: { x0: -40, x1: -22, z0: -91, z1: -77 },
  door: { x0: -32.8, x1: -30.6, z: -65.2, spring: 2.5 },
};
// the falls: their lip in the crag's face, and the cleft the water comes down to it in
export const FALLS = { x0: -22.8, x1: -16.2, lip: 14, face: -44, foot: -41.7, spill: { x0: -24.2, x1: -23.0 } };
// the top of the falls: flat rocks either side of the stream where it pours over (a man
// may stand at the lip and jump), reached by the stair cut up the crag from the trail's fork
export const FALLS_TOP = { x0: -27, x1: -8, z0: -48, z1: -44, y: FALLS.lip - 0.2 };
// the fork in the trail, under the crag: the stair up to the top of the falls goes on from it
export const FORK = { x0: 2, x1: 6, z0: -48, z1: -44, y: 7.6 };

function grottoFloor(x, z) {
  const P = GROTTO.pool;
  if (x > P.x0 && z > P.z0) return P.bed;
  return GROTTO.ledge;
}

// ---------- the pads: every level piece of ground ----------
// rect [x0, x1, z0, z1]; y (level) or h(x, z) (the crag); later pads win where they overlap.
//   walk   a man may stand on it
//   face   what its edge shows where it stands above the ground beside it: 'wall' (dressed
//          sandstone — a building's platform), 'rock' (the mountain's own), 'bank' (earth,
//          roots and moss — a path's or a garden's)
//   rail   what stops him at the top of that edge: 'parapet' (battlements), 'balustrade',
//          'kerb' (rough stones and an iron rail), 'growth' (a low line of mossy stones,
//          the jungle grown up through it), null (nothing)
//   sink   how far below it the jungle floor beside it lies (negative: above it)
//   drop   how far below its edge the mountainside begins, past the jungle (0: the slope starts at its rim)
//   ground how its top is painted
const P = (id, rect, opts) => ({ id, x0: rect[0], x1: rect[1], z0: rect[2], z1: rect[3], walk: true, face: 'wall', rail: 'parapet', drop: 2.6, sink: 1.4, ground: 'paving', ...opts });

export const PADS = [
  // the crag, and the summit rock behind it
  P('crag-west', [-68, -46, -100, -42], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, sink: 7, ground: 'rock' }),
  P('crag', [-46, -4, -100, -44], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, sink: 7, ground: 'rock' }),
  P('crag-east', [-4, 14, -100, -49], { h: crag, tag: 'crag', walk: false, face: 'rock', rail: null, drop: 0, sink: 6, ground: 'rock' }),
  // the cleft in the crag the falls come down to their lip in
  P('cleft', [-24, -16, -58, -44], { y: FALLS.lip - 0.2, tag: 'cleft', walk: false, face: 'rock', rail: null, drop: 0, ground: 'rock' }),
  // the top of the falls, and the trail's fork below it
  P('falls-top', [FALLS_TOP.x0, FALLS_TOP.x1, FALLS_TOP.z0, FALLS_TOP.z1], { y: FALLS_TOP.y, face: 'rock', rail: 'kerb', drop: 0, sink: 0, ground: 'rock' }),
  P('fork', [FORK.x0, FORK.x1, FORK.z0, FORK.z1], { y: FORK.y, face: 'rock', rail: 'kerb', drop: 0, sink: 0.6, ground: 'rock' }),
  // the glade: the pond, its beach and the ledge along the crag's foot, and the stream running west
  P('glade', [-33, -6, -44, -21], { y: 0, tag: 'glade', face: 'rock', rail: 'kerb', sink: -2.6, ground: 'garden' }),
  // A wider strip behind the benches leaves room for a third-person
  // view of the waterfall without putting the camera in the ridge.
  P('beach', [-22, -10, -21, -17], { y: 0, tag: 'glade', face: 'rock', rail: 'kerb', sink: -2.6, ground: 'garden' }),
  P('stream', [-61, -33, -32, -18], { y: 0, tag: 'glade', face: 'rock', rail: 'kerb', sink: -2.2, ground: 'meadow' }),
  // Open the old west ridge into a sheltered inlet, still clear of the stream.
  P('inlet', [-49, -33, -42, -28], { y: 0, tag: 'glade', face: 'rock', rail: 'kerb', sink: -2.2, ground: 'garden' }),
  // the main level: the Great Lawn, the avenue down to the stairs, the walks, the Hall of
  // Computer Science's terrace, the path under its bridge and the Belvedere's bastion
  P('lawn', [-16, 16, -16, 13], { y: 0, rail: 'balustrade', sink: 1.5, ground: 'lawn' }),
  P('avenue', [-4, 4, 13, 27], { y: 0, face: 'bank', rail: 'growth', sink: 1.3, ground: 'avenue' }),
  P('east-walk', [16, 19, -3, 1], { y: 0, face: 'bank', rail: 'growth', sink: 1.3, ground: 'paving' }),
  P('hall', [19, 48, -20, 18], { y: 0, sink: 2.4, ground: 'paving' }),
  P('bridge-walk', [28, 48, 18, 26], { y: 0, rail: 'balustrade', sink: 2.0, ground: 'paving' }),
  P('belvedere', [32, 48, 26, 41], { y: 0, sink: 2.6, ground: 'paving' }),
  // the halls on the lower level, off the landing halfway down the grand stair
  P('landing', [-8, 8, 33, 37], { y: -3, rail: 'balustrade', sink: 1.6, ground: 'paving' }),
  // the west terrace (Highstrand Commons): the Agora and, at its west end, the Herald House
  P('west', [-61, -8, 16, 39], { y: -3, sink: 2.0, ground: 'paving' }),
  P('herald-south', [-61, -46, 39, 48], { y: -3, sink: 2.2, ground: 'paving' }), // the Herald House's stair and its foot
  P('greenhouse-walk', [8, 14, 33, 37], { y: -3, face: 'bank', rail: 'growth', sink: 1.3, ground: 'paving' }),
  // the south-east terrace: the Hall of Natural Sciences, its glasshouse, and the sky dock
  P('greenhouse', [14, 32, 28, 43], { y: -3, rail: 'balustrade', sink: 2.0, ground: 'garden' }),
  P('greenhouse-south', [15, 48, 43, 60], { y: -3, rail: 'balustrade', sink: 2.4, ground: 'paving' }),
  // the theater's terrace: one level with the gate's plaza
  P('theater', [-46, -15, 39, 63], { y: -6, sink: 2.4, ground: 'paving' }),
  P('gate', [-15, 15, 43, 63], { y: -6, sink: 2.4, ground: 'paving' }),
  // the Scriptorium — the Hall of English — on its platform west of the lawn, and the terrace off its west end
  P('scriptorium', [-52, -22, -18, 16], { y: 3, sink: 3.4, ground: 'court' }),
  P('scriptorium-west', [-60, -52, 2, 16], { y: 3, sink: 3.4, ground: 'court' }),
  // the Observatory's knob of rock, north of the Hall
  P('knob', [30, 61, -51, -33], { y: 8, face: 'rock', sink: 4.5, ground: 'paving' }), // the Atheneum's knob
];

// The stairs, each a ramp (floors.js) with steps drawn on it. The ground under
// a stair is its lower level (land is always found underfoot, so a stair's
// footprint must never be higher ground than its foot). viaduct: no ground at
// all under it — it crosses a gorge on arches. rock: cut in the rock.
//   [x0, x1, z0, z1], axis, the height at the low end of the axis, at the high end
const S = (id, rect, axis, a, b, opts = {}) => ({ id, x0: rect[0], x1: rect[1], z0: rect[2], z1: rect[3], axis, ya: a, yb: b, low: Math.min(a, b), high: Math.max(a, b), ...opts });
export const STAIRS = [
  S('grand-lower', [-4, 4, 37, 43], 'z', -3, -6, { steps: 8, grand: true, landing: true }), // the gate up to the landing
  S('grand-upper', [-4, 4, 27, 33], 'z', 0, -3, { steps: 8, grand: true, landing: true }), // the landing up to the avenue
  S('scriptorium', [-22, -16, -3, 1], 'x', 3, 0, { steps: 8, landing: true }), // the lawn up to the Scriptorium
  S('belvedere', [34, 38, 41, 46], 'z', 0, -3, { steps: 7 }), // the Belvedere's own way down to the House Row walk
  S('observatory', [37, 41, -33, -20], 'z', 8, 0, { steps: 19, viaduct: true, landing: true }), // over the gorge, up to the knob
  S('falls-climb', [-8, 2, -46, -44], 'x', FALLS_TOP.y, FORK.y, { steps: 15, rock: true, landing: true }), // cut up the crag's face from the fork
];

// Pieces cut out of the crag for the walker only (the drawn crag stays whole over them)
const CARVES = [
  { id: 'grotto', x0: GROTTO.x0, x1: GROTTO.x1, z0: GROTTO.z0, z1: GROTTO.z1, h: grottoFloor, tag: 'grotto', ceil: GROTTO.ceil },
  { id: 'tunnel', x0: TUNNEL.x0, x1: TUNNEL.x1, z0: TUNNEL.z0, z1: TUNNEL.z1, y: TUNNEL.floor, tag: 'tunnel', ceil: TUNNEL.ceil },
  { id: 'library', x0: LIBRARY_BOX.x0, x1: LIBRARY_BOX.x1, z0: LIBRARY_BOX.z0, z1: LIBRARY_BOX.z1, y: LIBRARY_BOX.land, tag: 'library', ceil: LIBRARY_BOX.ceil + 0.6 },
  { id: 'archive', x0: ARCHIVE.x0, x1: ARCHIVE.x1, z0: ARCHIVE.z0, z1: ARCHIVE.z1, y: 0.05, tag: 'library', ceil: ARCHIVE.ceil },
  { id: 'archive-passage', x0: ARCHIVE.door.x0, x1: ARCHIVE.door.x1, z0: ARCHIVE.z1, z1: ARCHIVE.door.z, y: 0.05, tag: 'library', ceil: 3.6 },
  { id: 'library-annex', x0: LIBRARY_ANNEX.x0, x1: LIBRARY_ANNEX.x1, z0: LIBRARY_ANNEX.z0, z1: LIBRARY_ANNEX.z1, y: LIBRARY_ANNEX.land, tag: 'library', ceil: LIBRARY_ANNEX.ceil + 0.6 }, // the Quiet Rooms (one piece with the hall: its tag)
].map((c) => ({ walk: true, face: 'rock', rail: null, drop: 0, ground: 'rock', carve: true, ...c }));

const STAIR_PADS = STAIRS.filter((s) => !s.viaduct).map((s) => ({ id: `stair:${s.id}`, x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1, y: s.low, walk: true, face: 'wall', rail: null, drop: 3, sink: 1.4, ground: 'paving', stair: s }));

// pads on one level that are one piece of ground, whatever pads they are laid out in
const TAGS = {
  main: ['lawn', 'avenue', 'east-walk', 'hall', 'bridge-walk', 'belvedere'],
  lower: ['landing', 'west', 'herald-south', 'greenhouse-walk', 'greenhouse', 'greenhouse-south'],
  gate: ['gate', 'theater'],
  scriptorium: ['scriptorium', 'scriptorium-west'],
};
for (const [tag, ids] of Object.entries(TAGS)) for (const p of PADS) if (ids.includes(p.id)) p.tag = tag;
for (const p of [...PADS, ...STAIR_PADS, ...CARVES]) p.tag ??= p.id;

// The ground that belongs to no pad: the jungle floor (WILD) on the summit, the trail
// through it (WILD_TRAIL — the only piece of it a man walks), and the mountainside
// (FLANK) beyond. One tag: the ground mesh runs over the three as one surface.
export const FLANK = { id: 'flank', tag: 'flank', walk: false, wild: true, face: 'rock', rail: null, ground: 'flank' };
export const WILD = { id: 'wild', tag: 'flank', walk: false, wild: true, face: 'bank', rail: null, ground: 'jungle' };
export const WILD_TRAIL = { id: 'trail', tag: 'flank', walk: true, wild: true, trail: true, face: 'bank', rail: null, ground: 'trail' };

// Cut a stair up *over* the library. The rooms still own the bare ground under
// it. The stair in summit.js carries the walker and the foot animation.
export const SUMMIT_STAIR = P('summit-stair', [-14, -10, -84, FALLS_TOP.z0], {
  tag: 'crag', y: FALLS_TOP.y, top: 39.2, face: 'rock', rail: null, ground: 'rock',
});
const WALK_PADS = [...PADS, ...STAIR_PADS, SUMMIT_STAIR, ...CARVES];
const SEEN_PADS = [...PADS, ...STAIR_PADS, {
  ...SUMMIT_STAIR,
  h(x, z) { return this.y + (this.top - this.y) * (this.z1 - z) / (this.z1 - this.z0) - 0.08; },
}];
// the pads that throw a slope of mountainside round themselves
const CONE_PADS = PADS;

// ---------- the Waterfall Trail ----------
// Its middle line, [x, z, y] at each point it is drawn through (a smooth curve is laid
// through them). Up: from the trailhead on the north edge of the Hall's terrace, five long
// switchbacks up the hill to the fork. Down: from the fork into the glade, by its beach.
export const TRAIL_HW = 1.1; // half its width
const TRAIL_BANK = 1.7; // how far out from its edge the hillside is cut back to it
const UP = [
  [32, -20.0, 0], [32, -21.6, 0], [31.2, -23.6, 0.05], [28.5, -24.6, 0.1], [24, -24.2, 0.2], [19.5, -24.9, 0.35], [15, -24.0, 0.5], [10.5, -24.9, 0.6],
  [7.2, -25.4, 0.7], [5.2, -27.2, 1.2], [6.2, -29.3, 1.8], [9.0, -30.3, 2.0],
  [13.5, -29.6, 2.15], [18, -30.5, 2.3], [22.2, -29.8, 2.45], [25.0, -30.7, 2.6],
  [26.6, -32.8, 3.1], [25.0, -35.0, 3.8], [21.5, -35.7, 4.0],
  [17, -35.3, 4.15], [12.5, -35.9, 4.3], [8.6, -35.4, 4.45], [6.6, -36.4, 4.6],
  [5.1, -38.6, 5.2], [6.5, -40.6, 5.7], [10, -41.3, 5.9],
  [14.5, -40.7, 6.05], [19, -41.5, 6.2], [22.6, -40.9, 6.35], [25.2, -41.9, 6.5],
  [26.6, -44.0, 7.0], [24.8, -46.2, 7.3], [21, -46.7, 7.4],
  [16.5, -46.3, 7.5], [12, -46.8, 7.55], [8.4, -46.4, FORK.y], [FORK.x1, -46.4, FORK.y],
];
const DOWN = [
  [3.0, FORK.z1, FORK.y], [2.9, -42.6, 7.4], [1.6, -41.0, 6.9], [-0.6, -39.6, 6.3], [-2.2, -37.4, 5.6], [-2.6, -34.6, 4.7],
  [-2.2, -31.8, 3.7], [-2.8, -29.0, 2.6], [-3.4, -26.8, 1.6], [-4.4, -25.4, 0.7], [-5.2, -25.0, 0.2], [-6.0, -25.0, 0],
];

// a Catmull-Rom curve through the points, sampled every `step` along it: [{ x, z, y, s }]
function curve(pts, step = 0.25) {
  const out = [];
  const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const n = Math.max(2, Math.ceil(len / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      const cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      // the height runs straight from point to point (a curve in it would overshoot at the turns)
      out.push({ x: cr(p0[0], p1[0], p2[0], p3[0]), z: cr(p0[1], p1[1], p2[1], p3[1]), y: p1[2] + (p2[2] - p1[2]) * (t2 * (3 - 2 * t)) });
    }
  }
  const last = pts[pts.length - 1];
  out.push({ x: last[0], z: last[1], y: last[2] });
  let s = 0;
  out.forEach((p, i) => {
    if (i) s += Math.hypot(p.x - out[i - 1].x, p.z - out[i - 1].z);
    p.s = s;
  });
  // each point's way along the trail, and its left hand
  out.forEach((p, i) => {
    const a = out[Math.max(0, i - 1)];
    const b = out[Math.min(out.length - 1, i + 1)];
    const L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    p.dx = (b.x - a.x) / L;
    p.dz = (b.z - a.z) / L;
  });
  return out;
}

export const TRAIL = { up: curve(UP), down: curve(DOWN), hw: TRAIL_HW };
TRAIL.length = TRAIL.up.at(-1).s + Math.hypot(FORK.x1 - 3, -46.4 - FORK.z1) + TRAIL.down.at(-1).s;

// the segments of both legs in a grid of 4-pace cells, so the nearest is found quickly
const CELL = 4;
const SEG = new Map();
const LEGS = [TRAIL.up, TRAIL.down];
LEGS.forEach((leg, li) => {
  for (let i = 0; i < leg.length - 1; i++) {
    const a = leg[i];
    const b = leg[i + 1];
    const r = TRAIL_HW + TRAIL_BANK + 0.5;
    for (let cx = Math.floor((Math.min(a.x, b.x) - r) / CELL); cx <= Math.floor((Math.max(a.x, b.x) + r) / CELL); cx++) {
      for (let cz = Math.floor((Math.min(a.z, b.z) - r) / CELL); cz <= Math.floor((Math.max(a.z, b.z) + r) / CELL); cz++) {
        const key = cx * 1000 + cz;
        if (!SEG.has(key)) SEG.set(key, []);
        SEG.get(key).push(li * 100000 + i);
      }
    }
  }
});

// The trail nearest (x, z), if it is within its banks: { d, y (its height there), s, leg, i }, else null
const _near = { d: 0, y: 0, s: 0, leg: 0, i: 0 };
export function trailNear(x, z) {
  const list = SEG.get(Math.floor(x / CELL) * 1000 + Math.floor(z / CELL));
  if (!list) return null;
  let best = Infinity;
  for (const code of list) {
    const leg = LEGS[Math.floor(code / 100000)];
    const i = code % 100000;
    const a = leg[i];
    const b = leg[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const L = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / L));
    const d = Math.hypot(x - a.x - dx * t, z - a.z - dz * t);
    if (d < best) {
      best = d;
      _near.d = d;
      _near.y = a.y + (b.y - a.y) * t;
      _near.s = a.s + (b.s - a.s) * t;
      _near.leg = Math.floor(code / 100000);
      _near.i = i;
    }
  }
  return best < Infinity ? _near : null;
}

// ---------- the pond ----------
// Its outline, round from the cliff under the falls; each edge's shore: how far
// out from it the bed takes to fall to its depth (null: no shore — the water
// goes on, under the falls into the grotto, or out into the stream).
// Area by the shoelace formula is 554.26 square paces (369.505 before the inlet).
// Drawing, depth and swimming all use this one outline.
export const POND = [
  [-22.6, -44.0], [-16.0, -44.0], [-15.2, -42.4], [-12.6, -41.0], [-10.6, -38.2], [-9.8, -34.6],
  [-10.4, -30.6], [-12.2, -26.8], [-15.2, -23.9], [-19.4, -22.4], [-23.6, -22.8], [-27.0, -24.0],
  [-29.4, -24.9], [-30.5, -28.2],
  [-30.5, -29.6], [-34.5, -29.9], [-38.3, -29.4], [-42.3, -29.4], [-45.1, -30.6],
  [-46.5, -33.8], [-46.8, -37.4], [-45.7, -40.7], [-43, -41.6], [-37, -41.8], [-33.5, -41.5],
  [-30.5, -41.0], [-29.4, -42.4], [-24.2, -42.4], [-22.6, -43.0],
];
const SHORE = [null, 1.2, 2, 3, 5.5, 5.5, 5.5, 5.5, 5.5, 5.5, 5, 4, 2, null,
  2.6, 3, 3, 2.5, 2, 2, 2, 1.6, 1.4, 1.3, 1.4,
  0.9, 0.9, 0.9, 0.6];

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
  return x > -47 && x < -9.5 && z > -44.01 && z < -22 && inPoly(POND, x, z);
}

// how deep the pond may be here: deepest in the bowl the falls dig, where a man who jumps
// from their top comes down (x -22.8..-16.2, a few paces out from the cliff: 4.5 and more)
function pondDepth(x, z) {
  let d = 2.6;
  d += 2.4 * (1 - smoothstep(Math.abs(x + 19.5), 3.6, 6.5)) * (1 - smoothstep(Math.abs(z + 41.4), 2.6, 5.2));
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
// From the pond's south-west corner across its meadow and over the mountain's
// western edge. The water steps down once on the way, at a sill.
export const STREAM = {
  pts: [[-29.0, -26.6], [-33.0, -26.0], [-38.0, -25.0], [-43.0, -25.8], [-48.0, -24.6], [-53.0, -25.2], [-61.0, -24.8]],
  half: 1.5, // the water's half-width
  bank: 0.7, // and the bank's, up to the meadow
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

// the ground off every pad, out past the jungle: the mountainside, falling steeply from each
// pad's edge (a wall's height below it) and from the crag's rim, down to the mountain under it all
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

// ---------- the jungle floor ----------
// Between the pads the summit is jungle. Its floor follows the pads round it — a little below
// each (its `sink`), so a path is a raised way through the trees and a hall's platform stands
// up out of them — rises into ridges round the glade, climbs the hill the trail goes up (the
// trail's own heights, spread out over the hillside), and past the summit's edge it falls
// away into the mountainside. It is worked out once on a grid and read back smoothly.
export const SUMMIT = { x: -2, z: 0, r: 64 };
const RIDGES = [
  // [x0, x1, z0, z1, height, softness]: a ridge of rock and jungle, highest along its middle
  [-36, -6, -21.5, -16, 3.6, 2.2], // between the glade and the lawn
  [-47, -33, -45, -30, 7.5, 3.5], // the glade's west side, against the crag
  [-61, -46, -44, -32, 6.5, 3], // behind the stream's meadow, under the crag's west end
  [-6, 3, -47, -22, 2.5, 2.5], // the hill's west shoulder, between the glade and the trail
];

const BLEND = [...PADS, ...STAIR_PADS];
function padBlend(x, z) {
  let sw = 0;
  let sy = 0;
  for (const p of BLEND) {
    const d = rectDist(p, x, z);
    if (d > 26) continue;
    const top = p.h ? p.h(Math.min(p.x1, Math.max(p.x0, x)), Math.min(p.z1, Math.max(p.z0, z))) : p.stair ? (p.stair.low + p.stair.high) / 2 : p.y;
    const w = 1 / (d * d + 2) ** 1.6;
    sw += w;
    sy += w * (top - (p.sink ?? 1.4));
  }
  return sw ? sy / sw : -2;
}

// the trail's own heights, spread over the hill it goes up (Shepard)
const TRAIL_PTS = [...TRAIL.up, ...TRAIL.down].filter((p, i) => i % 4 === 0);
function trailBlend(x, z) {
  let sw = 0;
  let sy = 0;
  let near = Infinity;
  for (const p of TRAIL_PTS) {
    const d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
    near = Math.min(near, d2);
    const w = 1 / (d2 + 0.6) ** 2;
    sw += w;
    sy += w * p.y;
  }
  return { y: sy / sw, d: Math.sqrt(near) };
}

function jungleNatural(x, z) {
  let y = padBlend(x, z);
  // the hill: near the trail its heights take over
  const t = trailBlend(x, z);
  const k = smoothstep(t.d, 3.5, 10);
  y = t.y * (1 - k) + y * k;
  // the hill keeps rising behind the trail's last bend, up to the crag
  if (x > -8 && x < 30 && z < -46) y = Math.max(y, 7.6 + (-46 - z) * 1.6);
  for (const [x0, x1, z0, z1, h, soft] of RIDGES) {
    const dx = Math.max(x0 - x, 0, x - x1);
    const dz = Math.max(z0 - z, 0, z - z1);
    const inX = Math.min(x - x0, x1 - x);
    const inZ = Math.min(z - z0, z1 - z);
    if (dx > soft || dz > soft) continue;
    const edge = Math.min(inX, inZ); // how far in from the ridge's rim (negative outside)
    const k2 = smoothstep(edge, -soft, soft * 0.8);
    y = Math.max(y, y + (h - y) * k2 * (0.75 + 0.25 * fbm2(x * 0.3, z * 0.3)));
  }
  // mounds and hollows, quieter near the trail
  const quiet = smoothstep(t.d, 1.5, 4.5);
  y += (fbm2(x * 0.11 + 4.2, z * 0.11 - 7.7) - 0.5) * 1.6 * quiet;
  // the mountain's east face, under the platform the Hall's terrace runs out onto, falls away
  if (x > 47) y = Math.min(y, -2.4 - (x - 47) * 1.7);
  // the gorge the Observatory's viaduct crosses
  for (const s of STAIRS) {
    if (!s.viaduct) continue;
    const d = Math.hypot(Math.max(s.x0 - 1.5 - x, 0, x - s.x1 - 1.5), Math.max(s.z0 - 1 - z, 0, z - s.z1 - 0.2));
    if (d < 4) y = Math.min(y, s.low - 4 + d * 1.2);
  }
  // past the summit's edge the jungle gives way to the mountainside: the summit is a dome,
  // and away from the halls its jungle falls off down the fells
  const r = Math.hypot(x - SUMMIT.x, z - SUMMIT.z);
  y -= Math.max(0, r - 44) ** 1.35 * 0.28;
  const f = flank(x, z);
  const out = smoothstep(r, SUMMIT.r - 8, SUMMIT.r + 4);
  return y * (1 - out) + Math.min(y, f) * out;
}

const GRID = { x0: -70, z0: -70, step: 0.5, nx: 281, nz: 281 };
let NAT = null;
function natAt(x, z) {
  if (!NAT) {
    NAT = new Float32Array(GRID.nx * GRID.nz);
    for (let j = 0; j < GRID.nz; j++) for (let i = 0; i < GRID.nx; i++) NAT[j * GRID.nx + i] = jungleNatural(GRID.x0 + i * GRID.step, GRID.z0 + j * GRID.step);
  }
  const fx = (x - GRID.x0) / GRID.step;
  const fz = (z - GRID.z0) / GRID.step;
  if (fx < 0 || fz < 0 || fx >= GRID.nx - 1 || fz >= GRID.nz - 1) return null;
  const i = Math.floor(fx);
  const j = Math.floor(fz);
  const u = fx - i;
  const v = fz - j;
  const a = NAT[j * GRID.nx + i];
  const b = NAT[j * GRID.nx + i + 1];
  const c = NAT[(j + 1) * GRID.nx + i];
  const d = NAT[(j + 1) * GRID.nx + i + 1];
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// The jungle floor at (x, z), with the trail cut into it: { y, onTrail }
function wild(x, z) {
  const n = natAt(x, z);
  if (n === null) return { y: flank(x, z), onTrail: false, flank: true };
  const t = trailNear(x, z);
  if (!t || t.d > TRAIL_HW + TRAIL_BANK) return { y: n, onTrail: false };
  if (t.d <= TRAIL_HW) return { y: t.y, onTrail: true };
  const k = smoothstep(t.d, TRAIL_HW, TRAIL_HW + TRAIL_BANK);
  return { y: t.y + (n - t.y) * k, onTrail: false };
}
export function wildHeight(x, z) {
  return wild(x, z).y;
}
export function inSummit(x, z) {
  return Math.hypot(x - SUMMIT.x, z - SUMMIT.z) < SUMMIT.r - 2;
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
    const w = wild(x, z);
    _info.y = w.y;
    _info.pad = w.onTrail ? WILD_TRAIL : w.flank || !inSummit(x, z) ? FLANK : WILD;
    return _info;
  }
  let y = padHeight(pad, x, z);
  if (pad.tag === 'glade' && inPond(x, z)) y = pondBed(x, z);
  else if (pad.id === 'stream' || pad.id === 'glade') {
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
  meadow: 0x8fa856,
  garden: 0x7fa64e,
  rock: 0xa08c70,
  rockDark: 0x86735c,
  heather: 0x6f7a48,
  sand: 0xe2cfa0,
  wetSand: 0xb7a27a,
  bed: 0x6f7c63,
  bedDeep: 0x3f5a5a,
  pebble: 0x9a927c,
  site: 0xc9b48e,
  court: 0xd9c7a2,
  moss: 0x4d6b2e,
  mossLight: 0x5f7f34,
  loam: 0x5a4630,
  litter: 0x6e5636,
  earth: 0x7a5a3a,
  earthDark: 0x5e4430,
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
    case 'court': {
      // the Scriptorium's court: paving round a garden, moss in the joints
      if (pad.id === 'scriptorium' && x > -50 && x < -24 && z > -16 && z < 14 && !(x > -48 && x < -26 && z > -14 && z < 12)) return set((Math.floor(x / 1.4) + Math.floor(z / 1.4)) % 2 ? C.paving : C.pavingDark, 0.06);
      if (pad.id === 'scriptorium' && x > -48 && x < -26 && z > -14 && z < 12) return set(C.site, 0.05);
      const k = fbm2(x * 0.5, z * 0.5);
      return set(k > 0.62 ? C.mossLight : (Math.floor(x / 1.4) + Math.floor(z / 1.4)) % 2 ? C.paving : C.pavingDark, 0.08);
    }
    case 'lawn': {
      const r = Math.hypot(x, z);
      if (r < 11.5) return set(C.lawn, 0.18);
      if (r < 14) return set(C.paving, 0.08);
      if (Math.abs(z + 1) < 2 || Math.abs(x) < 2.2) return set(C.paving, 0.08); // the paths out from the ring
      return set(C.garden, 0.2);
    }
    case 'avenue':
      return set(Math.abs(x) < 1.9 ? C.paving : C.lawn, Math.abs(x) < 1.9 ? 0.08 : 0.16);
    case 'site':
      return set(fbm2(x * 0.4, z * 0.4) > 0.6 ? C.meadow : C.site, 0.14);
    case 'rock':
      if (pad.id === 'falls-top' || pad.id === 'fork') return set(fbm2(x * 0.9, z * 0.9) > 0.64 ? C.moss : C.rock, 0.16);
      return set(C.rock, 0.22);
    case 'meadow': {
      if (y < -0.05) return set(y < -0.7 ? C.pebble : C.wetSand, 0.14); // the stream's bed and banks
      const onPath = Math.abs(z + 20.6) < 1.1 && x > -56;
      return set(onPath ? C.earth : C.meadow, onPath ? 0.12 : 0.2);
    }
    case 'garden': {
      if (pad.tag === 'glade') {
        if (y < -0.12) return set(y < -2.2 ? C.bedDeep : y < -0.9 ? C.bed : C.wetSand, 0.14);
        // the beach on the south and east, a rock shelf along the cliff and down the west side
        if (z < -42.2 || (x < -30.3 && z < -28.6)) return set(C.rock, 0.2);
        if (x > -22 && x < -10 && z > -23.3 && z < -18.5 + 0.38 * Math.sin(1.6 * x)) return set(C.sand, 0.09);
        const shore = inPond(x - 2.4, z + 0) || inPond(x, z + 2.4) || inPond(x + 1.5, z - 1.2) || inPond(x + 2.6, z - 0.5);
        if (shore && x > -30 && z > -41) return set(C.sand, 0.08);
        return set(fbm2(x * 0.3, z * 0.3) > 0.55 ? C.mossLight : C.garden, 0.2);
      }
      if (pad.id === 'greenhouse') {
        const onPath = Math.abs(z - 35) < 1.5 || Math.hypot(x - 21.5, z - 36.5) < 6;
        return set(onPath ? C.site : C.garden, 0.18);
      }
      return set(C.garden, 0.2);
    }
  }
  return set(C.meadow);
}

// the jungle floor: moss and leaf litter, black loam in the hollows; earth and rock where it is steep
function paintWild(x, y, z, ny, c) {
  const steep = 1 - ny;
  const n = fbm2(x * 0.22 + 1.3, z * 0.22 - 2.1);
  const m = fbm2(x * 0.9, z * 0.9);
  if (steep > 0.5) c.setHex(m > 0.55 ? C.moss : C.earthDark);
  else if (steep > 0.25) c.setHex(n > 0.52 ? C.mossLight : C.earth);
  else c.setHex(n > 0.62 ? C.litter : n > 0.42 ? C.moss : n > 0.3 ? C.mossLight : C.loam);
  c.multiplyScalar(0.86 + m * 0.26);
}

// the trail: trodden brown earth, darker down its middle, a few stones
function paintTrail(x, y, z, ny, c, d) {
  const m = fbm2(x * 1.3, z * 1.3);
  c.setHex(m > 0.74 ? 0x7d705c : d < TRAIL_HW * 0.55 ? C.earthDark : C.earth);
  c.multiplyScalar(0.88 + fbm2(x * 0.5, z * 0.5) * 0.24);
  if (d > TRAIL_HW - 0.1) c.lerp(new THREE.Color(C.moss), smoothstep(d, TRAIL_HW - 0.1, TRAIL_HW + 0.5));
}

function paintFlank(x, y, z, ny, c) {
  const steep = 1 - ny;
  const n = fbm2(x * 0.05, z * 0.05);
  c.setHex(steep > 0.42 ? (y > -40 ? C.rock : C.rockDark) : steep > 0.16 ? C.heather : C.meadow);
  c.multiplyScalar(0.84 + n * 0.28 + Math.min(0.08, -y * 0.0004));
}

// ---------- the ground's mesh ----------

const NUDGE = 0.02;

// The near ground on a grid of whole paces (fine; halves along the trail), then of two
// (coarse), then rings out to the plain (far). A grid cell whose corners lie on more than
// one pad straddles an edge: each corner is then read a hair inside the cell, so the cell
// lies flat on its own pad right up to the edge — the drop at the edge is left open for the
// wall, the bank or the cliff face that stands there (walls.js).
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
    // along the trail the ground is laid in half paces, so its edges read as a path's
    if (depth === 0 && mid.pad.tag === 'flank') {
      const t = trailNear(cx, cz);
      if (t && t.d < TRAIL_HW + 1.4) {
        const h = s / 2;
        for (const [dx, dz] of [[0, 0], [h, 0], [0, h], [h, h]]) cell(x + dx, z + dz, h, depth + 1);
        return;
      }
    }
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
    if (pad === WILD_TRAIL || pad === WILD) {
      const t = trailNear(x, z);
      if (t && t.d < TRAIL_HW + 0.5) return paintTrail(x, y, z, ny, c, t.d);
      return paintWild(x, y, z, ny, c);
    }
    if (pad === FLANK || pad.ground === 'flank') return inSummit(x, z) ? paintWild(x, y, z, ny, c) : paintFlank(x, y, z, ny, c);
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
  const SEGS = 120;
  const fp = [];
  const at = (r, i) => {
    const a = (i / SEGS) * Math.PI * 2;
    const x = Math.sin(a) * r;
    const z = 4 + Math.cos(a) * r;
    return [x, base(x, z) - 0.6 * (1 - smoothstep(r, 112, 126)), z];
  };
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < SEGS; i++) {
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
