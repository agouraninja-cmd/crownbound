import * as THREE from 'three';
import { createSoup, joinSoups, PALETTE, writeYardWall, writeBanner } from '../faces.js';
import { NUMBERS, LABELS } from '../../../martia/data/race.js';

// A SITE OF MARTIA — sites/racecourse.js: THE RACECOURSE, the lot at the city's east (plan.SITES.racecourse).
// Owner: RACE (with src/martia/race.js and src/martia/data/race.js). LAZY: reached only through the Martia chunk
// (city.js SITE_TABLE, id 'racecourse', ground plan.SITES.racecourse).
//
// The contract (DISTRICT-COMMON, RULINGS R19, R20, R21):
//   buildRacecourse(kit, plan) → { furnish(), update(dt, playerPos), setNight(k) } and nothing else.
//   · `kit` is this site's own kit (citykit.js createKit): EVERY write (collider, sight box, spot, mark, place) is
//     made here, before buildRacecourse returns. Every number is a MAP number (x east, z south, north = −z), laid out
//     from plan.SITES.racecourse: its rect, its street door, `.stand` (the grandstand's rect) and `.oval` (the
//     centre-line: { x, z, trackWidth, straight, bendR, lap }) — never typed from a document.
//   · furnish() (idempotent) adds the infield's dressing (haystacks, the paddock's trough): meshes only. The shell
//     (walls, rails, stand, the ground, the post and the BLANK times board) is drawn from the start: a static
//     shell always drawn. update() has nothing to do; setNight(k) warms the stand under its roof (below: no light).
//   · THE STAND AT NIGHT (review finding 5-10, RULINGS R43): under its roof the tiers were a black band after dark.
//     Its tiers, the roof's underside and its posts carry a `warm` mark in the shell (a vertex attribute, 1 there and
//     0 elsewhere), and the shell's material adds their own color × STAND_GLOW × k to what they give off (as a lit
//     room's walls do, roomkit.js): a night tint, in the one draw it was. No light is added.
//   · NO people and nothing that moves or tells the time: the steward, the four riders, the spectator, the
//     steward's flag and the board's WORDS are the district's (src/martia/race.js), at the places below.
//
// WHAT STANDS HERE (the lot: x 54.8…130.8, z −172…−36; the gate in its west side)
//   THE TRACK: the oval of raked earth, 10 wide (the centre-line two straights of 60 and two half-rounds of r 27),
//     its HOME STRAIGHT on the west, before the stand, run NORTH; the start-and-finish LINE across it at the stand's
//     middle (white on the earth), the winning POST on the infield side of the line (white and red, a disc on top).
//   THE RAILS: an inner and an outer rail, white posts and two bars, a horse cannot cross either. Colliders are
//     turned rects only: one along each straight, short chords round the bends (inner 12 a bend, outer 16), the
//     inscribed polygon of the rail's circle (its chords lie a little off the track, never on it). The outer rail's
//     home straight has a GAP before the gate (the paddock's way onto the track). The outer rail's far (east)
//     straight is the lot's east fence.
//   THE INFIELD: turf, a pond, haystacks (furnish), and the TIMES BOARD facing the stand, built blank. Nobody
//     reaches the infield (the inner rail is closed), so nothing in it needs a collider.
//   THE STAND (faces only): six timber tiers (the front tier's top at 0.46, a seat), a stone back wall, a lean-to
//     roof on four posts, six pennants on its fascia (chevrons and bars, never a cross), and a walk before it,
//     between it and the outer rail, where the steward stands at the line.
//   THE PADDOCK: raked earth between the gate and the rail's gap, the riders' four rest places, a trough.
//   THE LOT WALL: a low coped stone wall round the lot (its north, south and west sides, and the east side beyond
//     the far straight), with two piers at the gate.
//
// WHAT THE DISTRICT READS (city.sites.racecourse, WORLD):
//   marks   line (on the centre-line at the line, facing up the home straight: where a race starts him),
//           gate (in the street before the gate, facing in), walk (on the walk by the steward, facing him),
//           railside (on the track by the outer rail at the steward, facing up the straight)
//   places  oval ({ x, z, facing: the home straight's running way, straight, bendR, trackWidth, lap, lineA: the
//           line's distance along the home straight from the oval's middle, railIn, railOut: the rails' circles }),
//           steward (at the line, on the walk, facing the track), spectator (a seat on the front tier, facing the
//           track), watchers ([4] seats in the stand, each { x, z, facing, tier, floor }: R38), riders ([4] rest places in the paddock), gap (the outer rail's gap, facing onto the track),
//           gateIn (inside the gate, facing in), board ({ x, z, facing, y: its middle's height, w, h }: the blank
//           face of the times board), post ({ x, z, y: its top }), paddock (a rect), stand (a rect: the tiers)
//   spots   (district 'race') steward (kind 'race': the one kind the glue offers a man in the saddle)
//
// raiseRacecourse(kit, plan) → { built, layout } is the same build with its numbers handed back, for the bench;
// layoutOf(plan) → the layout alone (MAP numbers).
// raiseRacecourseSteps / buildRacecourseSteps are the same two as generators that yield (a word: what was just made)
// between the pieces of the build, so the city can draw a frame between them (city.js SITE_TABLE `steps`, RULINGS
// R48: no slice of the city's build over 8 ms). Every write is the same, in the same order: only the pauses
// differ. The city calls buildRacecourseSteps; the synchronous two run the generator to its end.

const PI = Math.PI;
const EAST = PI / 2; // a facing on the map: forward is (sin f, cos f)
const WEST = -PI / 2;
const NORTH = PI;
const SOUTH = 0;
const SEAT_H = 0.46; // every seat in Martia (RULINGS R26): the front tier's top
// the stand's night tint at k = 1, times the timber's own color (5-10): the lanterns' warm, as a lit room's GLOW
export const STAND_GLOW = [0.95, 0.66, 0.38];
export const FLAT_Y = 0.05; // flat things on the ground (DISTRICT-COMMON)
// the line and the pond lie on the course's OWN flats (FLAT_Y): a hair above them, as well as their stronger
// polygonOffset — at a grazing look from across the infield an offset alone let the turf show through the pond
// (the checker's picture, 2026-12-15)
export const MARK_Y = FLAT_Y + 0.01;
export const RAIL = { t: 0.2, h: 1.15, every: 3.2, chordsIn: 12, chordsOut: 16 };
export const LOT_WALL = { t: 0.4, h: 2.2 };
export const TIERS = { n: 6, rise: 0.45 };
export const ROOF = { back: 6.45, front: 5.0, over: 0.6 }; // the lean-to's heights at the back wall and its front edge
const WALK = 2; // the walk before the stand, between the tiers and the outer rail
const BOARD = { w: 5, h: 2.8, bottom: 1.7, t: 0.12 };
const POST_H = 2.4;

// THE WATCHERS' SEATS (RULINGS R38; PEOPLE, 2026-12-15): four seats in the stand for the course's watchers, two on
// the front tier and two on the second, each 0.35 behind its tier's front edge (as the spectator's), facing the track.
// `floor` is the height the seated figure's feet rest on (the tier below's top; the ground for the front tier): a
// figure sits SEAT_H above it (townfolk.js), so on the second tier its hips come to rest a hair over that tier's top.
// None within 2.4 of the spectator's seat (lineZ − 6) or another on its tier, none within 0.9 of a roof post
// (the posts on the front tier stand 10 in from each end of the stand), all of them in the stand's middle stretch.
// → [{ mx, mz, facingMap, tier, floor }]
const WATCH_SEATS = [
  { tier: 0, dz: -2.6 },
  { tier: 0, dz: 4.2 },
  { tier: 1, dz: -4.4 },
  { tier: 1, dz: 1.8 },
];
function watchersOf(front, depth, lineZ) {
  return WATCH_SEATS.map(({ tier, dz }) => ({
    mx: front - depth * tier - 0.35,
    mz: lineZ + dz,
    facingMap: EAST,
    tier,
    floor: tier === 0 ? 0 : SEAT_H + TIERS.rise * (tier - 1),
  }));
}

// the layout, all MAP numbers, from the plan
export function layoutOf(plan) {
  const S = plan.SITES.racecourse;
  const O = S.oval;
  const ST = S.stand;
  const half = O.trackWidth / 2;
  const R = O.bendR;
  const northZ = O.z - O.straight / 2;
  const southZ = O.z + O.straight / 2;
  const homeX = O.x - R; // the home straight's centre-line
  const rIn = R - half;
  const rOut = R + half;
  if (!(ST.x1 <= O.x - rOut + 1e-6)) throw new Error('racecourse: the stand must lie west of the track');
  if (!(O.x + rOut <= S.x1 + 1e-6) || !(northZ - rOut > S.z0) || !(southZ + rOut < S.z1)) throw new Error('racecourse: the oval must lie inside the lot');
  const lineZ = (ST.z0 + ST.z1) / 2;
  const wallT = LOT_WALL.t;
  const inner = { x0: S.x0 + wallT, x1: S.x1, z0: S.z0 + wallT, z1: S.z1 - wallT }; // inside the lot wall
  const gate = { z0: S.door.mz - 3, z1: S.door.mz + 3 }; // the street door's 6 (its apron's length)
  const outerX = O.x - rOut; // the track's outer edge on the home side
  return {
    lot: { x0: S.x0, x1: S.x1, z0: S.z0, z1: S.z1 },
    inner,
    oval: { x: O.x, z: O.z, straight: O.straight, bendR: R, trackWidth: O.trackWidth, lap: O.lap },
    northZ,
    southZ,
    homeX,
    rIn,
    rOut,
    railIn: rIn - RAIL.t / 2, // the rails' centres: off the track by half their thickness
    railOut: rOut - RAIL.t / 2 - 0.01, // (the far straight's outer rail is the lot's east fence: inside the lot, a chord's end too)
    lineZ,
    lineA: O.z - lineZ, // the line along the home straight from the oval's middle (run north: a grows as z falls)
    door: { mx: S.door.mx, mz: S.door.mz },
    gate,
    stand: { x0: S.x0, x1: ST.x1 - WALK, z0: ST.z0, z1: ST.z1 }, // the tiers (solid); the walk is before them
    walk: { x0: ST.x1 - WALK, x1: ST.x1, z0: ST.z0, z1: ST.z1 },
    paddock: { x0: inner.x0, x1: outerX, z0: northZ, z1: ST.z0 },
    outerX,
    steward: { mx: ST.x1 - 0.8, mz: lineZ - 0.6, facingMap: EAST },
    spectator: { mx: ST.x1 - WALK - 0.35, mz: lineZ - 6, facingMap: EAST },
    watchers: watchersOf(ST.x1 - WALK, (ST.x1 - WALK - (S.x0 + LOT_WALL.t)) / TIERS.n, lineZ),
    riders: [0, 1, 2, 3].map((i) => ({ mx: inner.x0 + 3 + 2.5 * i, mz: northZ + 3, facingMap: SOUTH })),
    gap: { mx: O.x - rOut + RAIL.t / 2 - 0.1, mz: S.door.mz, facingMap: EAST },
    gateIn: { mx: S.x0 + 1.6, mz: S.door.mz, facingMap: EAST },
    gateOut: { mx: S.x0 - 2, mz: S.door.mz, facingMap: EAST },
    board: { mx: O.x - rIn + 3.2, mz: lineZ - 12, facingMap: WEST, y: BOARD.bottom + BOARD.h / 2, w: BOARD.w, h: BOARD.h },
    post: { mx: O.x - rIn + 0.5, mz: lineZ, y: POST_H + 0.35 },
    trough: { x0: inner.x0 + 0.4, x1: inner.x0 + 2.6, z0: northZ + 0.6, z1: northZ + 1.3 },
  };
}

// the stadium's outline at radius r round the oval's two bend centres, as a closed list of points (not repeated):
// from the home straight's south end north, round the north bend, down the far straight, round the south bend.
// `bend` points a half-round, `straight` pieces a straight.
function outline(L, r, bend, straight = 1) {
  const { x } = L.oval;
  const pts = [];
  for (let i = 0; i < straight; i++) pts.push({ x: x - r, z: L.southZ + ((L.northZ - L.southZ) * i) / straight });
  for (let k = 0; k <= bend; k++) {
    const f = PI - (k * PI) / bend;
    pts.push({ x: x + r * Math.cos(f), z: L.northZ - r * Math.sin(f) });
  }
  for (let i = 1; i < straight; i++) pts.push({ x: x + r, z: L.northZ + ((L.southZ - L.northZ) * i) / straight });
  for (let k = 0; k < bend; k++) {
    const f = (k * PI) / bend;
    pts.push({ x: x + r * Math.cos(f), z: L.southZ + r * Math.sin(f) });
  }
  return pts;
}

// the rails' runs: [[from, to]…] of each rail (the outer rail's home straight in two, either side of the gap)
export function railRuns(L) {
  const runsOf = (r, n, gap) => {
    const p = outline(L, r, n);
    const runs = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i];
      const b = p[(i + 1) % p.length];
      if (gap && i === 0) {
        // the home straight, south to north: broken at the gap before the gate
        runs.push([a, { x: a.x, z: gap.z1 }], [{ x: a.x, z: gap.z0 }, b]);
      } else runs.push([a, b]);
    }
    return runs;
  };
  return { inner: runsOf(L.railIn, RAIL.chordsIn, null), outer: runsOf(L.railOut, RAIL.chordsOut, L.gate) };
}

// a face written with its outward way given (the winding is turned to agree with it)
function quadN(s, a, b, c, d, hex, k, hint) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) s.quad(d, c, b, a, hex, k);
  else s.quad(a, b, c, d, hex, k);
}
const UP = [0, 1, 0];
const DOWN = [0, -1, 0];
// an upright box's faces (any of 'nsewud': north = −z, south = +z, east = +x, west = −x, up, down)
function box(s, x0, x1, y0, y1, z0, z1, hex, faces = 'nsewu', k = 1) {
  if (faces.includes('n')) quadN(s, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], hex, k * 0.9, [0, 0, -1]);
  if (faces.includes('s')) quadN(s, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], hex, k * 0.95, [0, 0, 1]);
  if (faces.includes('e')) quadN(s, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], hex, k, [1, 0, 0]);
  if (faces.includes('w')) quadN(s, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], hex, k * 0.85, [-1, 0, 0]);
  if (faces.includes('u')) quadN(s, [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], hex, k * 1.05, UP);
  if (faces.includes('d')) quadN(s, [x0, y0, z0], [x0, y0, z1], [x1, y0, z1], [x1, y0, z0], hex, k * 0.7, DOWN);
}
// a bar from P to Q (map points), y0…y1 high, t thick: its two sides, top and underside
function bar(s, P, Q, y0, y1, t, hex, k = 1) {
  const dx = Q.x - P.x;
  const dz = Q.z - P.z;
  const len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * (t / 2);
  const nz = (dx / len) * (t / 2);
  const a = (p, sgn, y) => [p.x + sgn * nx, y, p.z + sgn * nz];
  quadN(s, a(P, 1, y0), a(Q, 1, y0), a(Q, 1, y1), a(P, 1, y1), hex, k, [nx, 0, nz]);
  quadN(s, a(P, -1, y0), a(Q, -1, y0), a(Q, -1, y1), a(P, -1, y1), hex, k * 0.9, [-nx, 0, -nz]);
  quadN(s, a(P, 1, y1), a(Q, 1, y1), a(Q, -1, y1), a(P, -1, y1), hex, k * 1.05, UP);
  quadN(s, a(P, 1, y0), a(Q, 1, y0), a(Q, -1, y0), a(P, -1, y0), hex, k * 0.7, DOWN);
}
// a flat quad on the ground (its four corners as map points, any order round it)
function flat(s, pts, hex, k = 1, y = FLAT_Y) {
  const p = pts.map((q) => [q.x, y, q.z]);
  if (p.length === 3) {
    const [a, b, c] = p;
    const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    if (ny < 0) s.tri(a, c, b, hex, k);
    else s.tri(a, b, c, hex, k);
    return;
  }
  quadN(s, p[0], p[1], p[2], p[3], hex, k, UP);
}

const GREENS = [0x5f8f3e, 0x689a44, 0x587f3a, 0x6f9c4a];
const INFIELD = [0x6a9a48, 0x62924a];
const EARTH = [0xa8875a, 0x9e7f55, 0xb08f62];
const HAY = [0xd8b35a, 0xc9a24a];
const WATER = 0x4f7a8a;
const WHITE = PALETTE.canvas;
const RED = PALETTE.fields[0];
const BOARD_FACE = 0xd8cfb4;

export function buildRacecourse(kit, plan) {
  return raiseRacecourse(kit, plan).built;
}
export function* buildRacecourseSteps(kit, plan) {
  return (yield* raiseRacecourseSteps(kit, plan)).built;
}
export function raiseRacecourse(kit, plan) {
  return drain(raiseRacecourseSteps(kit, plan));
}
// a generator run to its end at once: what it returns
function drain(steps) {
  for (;;) {
    const { value, done } = steps.next();
    if (done) return value;
  }
}

export function* raiseRacecourseSteps(kit, plan) {
  const L = layoutOf(plan);
  const { lot, inner, stand, walk, paddock, gate } = L;
  const shell = createSoup(); // walls, rails, the stand, the post, the board: shadow-casting
  const ground = createSoup(); // the turf, the track, the paddock, the walk: flat on the ground
  const overlay = createSoup(); // the line and the pond: flat over the ground
  const out = { head: shell, tail: shell };
  let seed = 1;

  // ---------------------------------------------------------------------------------- the lot wall and the gate
  const walls = [
    { x0: lot.x0, x1: lot.x0 + LOT_WALL.t, z0: inner.z0, z1: gate.z0 }, // west, north of the gate
    { x0: lot.x0, x1: lot.x0 + LOT_WALL.t, z0: gate.z1, z1: stand.z0 }, // west, from the gate to the stand
    { x0: lot.x0, x1: lot.x0 + LOT_WALL.t, z0: stand.z1, z1: inner.z1 }, // west, south of the stand
    { x0: lot.x0, x1: lot.x1, z0: lot.z0, z1: inner.z0 }, // north
    { x0: lot.x0, x1: lot.x1, z0: inner.z1, z1: lot.z1 }, // south
    { x0: lot.x1 - LOT_WALL.t, x1: lot.x1, z0: inner.z0, z1: L.northZ }, // east, beyond the far straight's ends
    { x0: lot.x1 - LOT_WALL.t, x1: lot.x1, z0: L.southZ, z1: inner.z1 },
  ];
  for (const w of walls) {
    writeYardWall(out, w, { height: LOT_WALL.h, seed: seed++ });
    kit.rect((w.x0 + w.x1) / 2, (w.z0 + w.z1) / 2, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2);
    yield 'lot wall';
  }
  // the gate's two piers, and a cap on each
  for (const pz of [gate.z0 - 0.4, gate.z1 + 0.4]) {
    const px = lot.x0 + 0.48; // (its cap, 0.48 about it, stands on the lot's own ground)
    box(shell, px - 0.4, px + 0.4, 0, 2.8, pz - 0.4, pz + 0.4, PALETTE.wallDark, 'nsewu');
    box(shell, px - 0.48, px + 0.48, 2.8, 3.0, pz - 0.48, pz + 0.48, PALETTE.trim, 'nsewud');
    kit.rect(px, pz, 0.4, 0.4);
  }

  // ---------------------------------------------------------------------------------- the rails
  const runs = railRuns(L);
  for (const run of [...runs.inner, ...runs.outer]) {
    const [P, Q] = run;
    const len = Math.hypot(Q.x - P.x, Q.z - P.z);
    kit.rect((P.x + Q.x) / 2, (P.z + Q.z) / 2, len / 2 + 0.04, RAIL.t / 2, Math.atan2(-(Q.z - P.z), Q.x - P.x));
    bar(shell, P, Q, 0.52, 0.62, 0.07, WHITE, 0.95);
    bar(shell, P, Q, 1.03, RAIL.h, 0.08, WHITE, 1);
    const n = Math.max(1, Math.ceil(len / RAIL.every));
    for (let i = 0; i <= n; i++) {
      const x = P.x + ((Q.x - P.x) * i) / n;
      const z = P.z + ((Q.z - P.z) * i) / n;
      box(shell, x - 0.07, x + 0.07, 0, RAIL.h + 0.08, z - 0.07, z + 0.07, WHITE, 'nsewu', 0.92);
    }
    yield 'rail';
  }

  // ---------------------------------------------------------------------------------- the stand (faces only)
  const xf = stand.x1; // the front tier's front
  const xb = lot.x0 + LOT_WALL.t; // the tiers' back (the stone wall behind them)
  const d = (xf - xb) / TIERS.n;
  const topOf = (k) => SEAT_H + TIERS.rise * k;
  const warm = []; // [from, to) runs of the shell's vertices that take the night tint (5-10)
  const warmRun = (draw) => {
    const from = shell.vertexCount();
    draw();
    warm.push([from, shell.vertexCount()]);
  };
  warmRun(() => {
    for (let k = 0; k < TIERS.n; k++) {
      const x1 = xf - d * k;
      const x0 = xf - d * (k + 1);
      const y1 = topOf(k);
      const y0 = k === 0 ? 0 : topOf(k - 1);
      const wood = k % 2 ? PALETTE.timber : 0x7d5d40;
      quadN(shell, [x0, y1, stand.z0], [x0, y1, stand.z1], [x1, y1, stand.z1], [x1, y1, stand.z0], wood, 1.1, UP); // the seat
      quadN(shell, [x1, y0, stand.z0], [x1, y0, stand.z1], [x1, y1, stand.z1], [x1, y1, stand.z0], PALETTE.timberDark, 1, [1, 0, 0]); // the riser
      quadN(shell, [x0, 0, stand.z0], [x1, 0, stand.z0], [x1, y1, stand.z0], [x0, y1, stand.z0], PALETTE.timberDark, 0.85, [0, 0, -1]); // its ends
      quadN(shell, [x0, 0, stand.z1], [x1, 0, stand.z1], [x1, y1, stand.z1], [x0, y1, stand.z1], PALETTE.timberDark, 0.9, [0, 0, 1]);
    }
  });
  yield 'tiers';
  writeYardWall(out, { x0: lot.x0, x1: xb, z0: stand.z0, z1: stand.z1 }, { height: ROOF.back - 0.15, seed: seed++ });
  yield 'stand wall';
  // the roof: a lean-to from the back wall over the front tier
  const rf = xf + ROOF.over; // its front edge
  const rz0 = stand.z0 - 0.3;
  const rz1 = stand.z1 + 0.3;
  const roofAt = (x) => ROOF.back + ((ROOF.front - ROOF.back) * (x - lot.x0)) / (rf - lot.x0);
  const RT = 0.22; // its thickness
  const roofHex = PALETTE.roofs[1];
  quadN(shell, [lot.x0, ROOF.back, rz0], [lot.x0, ROOF.back, rz1], [rf, ROOF.front, rz1], [rf, ROOF.front, rz0], roofHex, 1, UP);
  warmRun(() => quadN(shell, [lot.x0, ROOF.back - RT, rz0], [lot.x0, ROOF.back - RT, rz1], [rf, ROOF.front - RT, rz1], [rf, ROOF.front - RT, rz0], PALETTE.timber, 0.8, DOWN));
  quadN(shell, [rf, ROOF.front - RT - 0.12, rz0], [rf, ROOF.front - RT - 0.12, rz1], [rf, ROOF.front, rz1], [rf, ROOF.front, rz0], PALETTE.trim, 0.95, [1, 0, 0]); // the fascia
  for (const [z, w] of [[rz0, -1], [rz1, 1]]) {
    quadN(shell, [lot.x0, ROOF.back - RT, z], [rf, ROOF.front - RT, z], [rf, ROOF.front, z], [lot.x0, ROOF.back, z], roofHex, 0.85, [0, 0, w]);
  }
  // its four posts on the front tier (none before the line: the stand's middle is clear)
  for (const pz of [stand.z0 + 0.4, stand.z0 + 10, stand.z1 - 10, stand.z1 - 0.4]) {
    warmRun(() => box(shell, xf - 0.32, xf - 0.12, SEAT_H, roofAt(xf - 0.22) - RT, pz - 0.1, pz + 0.1, PALETTE.timberDark, 'nsew'));
  }
  yield 'roof';
  // the pennants on the fascia: chevrons and bars, never a cross
  [-16, -10, -4, 4, 10, 16].forEach((dz, i) => {
    writeBanner(out, { mx: rf, mz: L.lineZ + dz, y: ROOF.front - RT - 0.14, face: 'e', w: 1.0, h: 1.8, device: i % 2 ? 'bars' : 'chevron', field: PALETTE.fields[i % PALETTE.fields.length], charge: PALETTE.charges[i % 2], seed: seed++ });
  });
  yield 'pennants';
  kit.rect((lot.x0 + stand.x1) / 2, (stand.z0 + stand.z1) / 2, (stand.x1 - lot.x0) / 2, (stand.z1 - stand.z0) / 2);
  // the eye kept out of the stand's timber and stone, not out of the air in it (LOOK 2026-12-15, the steward's walk
  // camera: one box over the whole stand to the roof's back pulled the camera tight to his back on the 2-wide walk):
  // each tier its own box to its seat, the back wall to its top, and the roof as a slab from its front edge's underside
  const tierD = (xf - xb) / TIERS.n;
  for (let k = 0; k < TIERS.n; k++) kit.sightBox({ x0: xf - tierD * (k + 1), x1: xf - tierD * k, z0: stand.z0, z1: stand.z1, top: topOf(k) });
  kit.sightBox({ x0: lot.x0, x1: xb, z0: stand.z0, z1: stand.z1, top: ROOF.back });
  kit.sightBox({ x0: lot.x0, x1: rf, z0: rz0, z1: rz1, base: ROOF.front - RT, top: ROOF.back });
  // by night the folk under its roof are seen warm, as in a lit room (R39's stand at night, LOOK 2026-12-15: dark on
  // dark tiers the stand read as empty while a race ran); no light is added (citykit kit.warmUnder)
  kit.warmUnder?.({ x0: lot.x0, x1: rf, z0: rz0, z1: rz1, top: ROOF.front - RT });

  // ---------------------------------------------------------------------------------- the post and the board
  {
    const { mx, mz } = L.post;
    for (let i = 0; i < 4; i++) {
      box(shell, mx - 0.08, mx + 0.08, (POST_H * i) / 4, (POST_H * (i + 1)) / 4, mz - 0.08, mz + 0.08, i % 2 ? RED : WHITE, i === 3 ? 'nsewu' : 'nsew');
    }
    // the disc on top, square to the track (both faces)
    const ring = [];
    for (let i = 0; i < 8; i++) ring.push([mx, POST_H + 0.35 + 0.34 * Math.sin((i * PI) / 4), mz + 0.34 * Math.cos((i * PI) / 4)]);
    for (const w of [-1, 1]) {
      const pts = ring.map(([x, y, z]) => [x + w * 0.02, y, z]);
      for (let i = 1; i + 1 < 8; i++) {
        const a = pts[0], b = pts[i], c = pts[i + 1];
        const nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
        if (nx * w < 0) shell.tri(a, c, b, i % 2 ? RED : WHITE, 1);
        else shell.tri(a, b, c, i % 2 ? RED : WHITE, 1);
      }
    }
  }
  {
    const b = L.board; // its face looks west (−x) at b.mx; the panel's back BOARD.t behind it
    const z0 = b.mz - b.w / 2;
    const z1 = b.mz + b.w / 2;
    const y0 = b.y - b.h / 2;
    const y1 = b.y + b.h / 2;
    quadN(shell, [b.mx, y0, z0], [b.mx, y0, z1], [b.mx, y1, z1], [b.mx, y1, z0], BOARD_FACE, 1, [-1, 0, 0]);
    box(shell, b.mx, b.mx + BOARD.t, y0, y1, z0, z1, PALETTE.timber, 'nseud');
    box(shell, b.mx - 0.06, b.mx + BOARD.t, y1, y1 + 0.12, z0 - 0.1, z1 + 0.1, PALETTE.timberDark, 'nsewud'); // its cap
    for (const pz of [z0 + 0.35, z1 - 0.35]) box(shell, b.mx + BOARD.t, b.mx + BOARD.t + 0.18, 0, y1, pz - 0.09, pz + 0.09, PALETTE.timberDark, 'nsewu');
  }

  yield 'post and board';

  // ---------------------------------------------------------------------------------- the ground
  {
    const B = 24; // segments a half-round of the flats
    const M = 6; // pieces a straight
    const inEdge = outline(L, L.rIn, B, M);
    const outEdge = outline(L, L.rOut, B, M);
    for (let i = 0; i < inEdge.length; i++) {
      const j = (i + 1) % inEdge.length;
      flat(ground, [inEdge[i], inEdge[j], outEdge[j], outEdge[i]], EARTH[i % EARTH.length], 1);
      flat(ground, [{ x: L.oval.x, z: L.oval.z }, inEdge[i], inEdge[j]], INFIELD[i % 2], 1);
    }
    yield 'track';
    // outside the bends, to the lot wall: rays from each bend's middle to the wall
    const region = (cz, Z0, Z1, north) => {
      const X0 = inner.x0;
      const X1 = lot.x1;
      const cx = L.oval.x;
      const dirOf = (f) => ({ dx: Math.cos(f), dz: north ? -Math.sin(f) : Math.sin(f) });
      const corners = north ? [[X1, Z0], [X0, Z0]] : [[X1, Z1], [X0, Z1]];
      const angles = [];
      for (let k = 0; k <= B; k++) angles.push((k * PI) / B);
      for (const [x, z] of corners) angles.push(Math.atan2(north ? cz - z : z - cz, x - cx));
      angles.sort((a, b) => a - b);
      const hit = (f) => {
        const { dx, dz } = dirOf(f);
        const tx = dx > 1e-9 ? (X1 - cx) / dx : dx < -1e-9 ? (X0 - cx) / dx : Infinity;
        const tz = dz < -1e-9 ? (Z0 - cz) / dz : dz > 1e-9 ? (Z1 - cz) / dz : Infinity;
        const t = Math.min(tx, tz);
        return { x: cx + dx * t, z: cz + dz * t };
      };
      for (let i = 0; i + 1 < angles.length; i++) {
        const a = angles[i];
        const b = angles[i + 1];
        if (b - a < 1e-6) continue;
        const da = dirOf(a);
        const db = dirOf(b);
        const P = { x: cx + da.dx * L.rOut, z: cz + da.dz * L.rOut };
        const Q = { x: cx + db.dx * L.rOut, z: cz + db.dz * L.rOut };
        flat(ground, [P, Q, hit(b), hit(a)], GREENS[i % GREENS.length], 1);
      }
    };
    region(L.northZ, inner.z0, L.northZ, true);
    yield 'turf';
    region(L.southZ, L.southZ, inner.z1, false);
    yield 'turf';
    // the west strip: the paddock (raked earth), the walk before the stand (flags), and the turf south of it
    const rect = (r, hex, k = 1) => flat(ground, [{ x: r.x0, z: r.z0 }, { x: r.x1, z: r.z0 }, { x: r.x1, z: r.z1 }, { x: r.x0, z: r.z1 }], hex, k);
    rect(paddock, PALETTE.yard[0]);
    rect(walk, PALETTE.paving, 1);
    rect({ x0: inner.x0, x1: L.outerX, z0: stand.z1, z1: L.southZ }, GREENS[1]);
    // the line across the track, white
    const lz = L.lineZ;
    flat(overlay, [{ x: L.outerX, z: lz - 0.13 }, { x: L.outerX + L.rOut - L.rIn, z: lz - 0.13 }, { x: L.outerX + L.rOut - L.rIn, z: lz + 0.13 }, { x: L.outerX, z: lz + 0.13 }], WHITE, 1.05, MARK_Y);
    // the pond, near the infield's south end
    const pc = { x: L.oval.x, z: L.southZ - 6 };
    const pond = [];
    for (let i = 0; i < 14; i++) {
      const f = (i * 2 * PI) / 14;
      const wob = 1 + 0.08 * Math.sin(3 * f + 0.7);
      pond.push({ x: pc.x + 8 * wob * Math.cos(f), z: pc.z + 4.5 * wob * Math.sin(f) });
    }
    for (let i = 0; i < pond.length; i++) flat(overlay, [pc, pond[i], pond[(i + 1) % pond.length]], WATER, 1, MARK_Y);
  }

  yield 'ground';

  // ---------------------------------------------------------------------------------- the paddock's trough (its collider now)
  const tr = L.trough;
  kit.rect((tr.x0 + tr.x1) / 2, (tr.z0 + tr.z1) / 2, (tr.x1 - tr.x0) / 2, (tr.z1 - tr.z0) / 2);

  // ---------------------------------------------------------------------------------- marks, places, the spot
  kit.mark('line', L.homeX, L.lineZ, { facingMap: NORTH });
  kit.mark('gate', L.gateOut.mx, L.gateOut.mz, { facingMap: EAST });
  kit.mark('walk', L.steward.mx - 0.4, L.steward.mz + 1.8, { facingMap: NORTH });
  kit.mark('railside', L.outerX + 0.85, L.steward.mz, { facingMap: NORTH });
  kit.place('oval', { mx: L.oval.x, mz: L.oval.z, facingMap: NORTH, straight: L.oval.straight, bendR: L.oval.bendR, trackWidth: L.oval.trackWidth, lap: L.oval.lap, lineA: L.lineA, railIn: L.railIn, railOut: L.railOut });
  kit.place('steward', L.steward);
  kit.place('spectator', L.spectator);
  kit.place('watchers', L.watchers);
  kit.place('riders', L.riders);
  kit.place('gap', L.gap);
  kit.place('gateIn', L.gateIn);
  kit.place('board', L.board);
  kit.place('post', L.post);
  kit.place('paddock', paddock);
  kit.place('stand', stand);
  kit.spot({ id: 'steward', kind: 'race', district: 'race', mx: L.steward.mx, mz: L.steward.mz, radius: NUMBERS.stewardRadius, label: LABELS.steward });

  yield 'marks';

  // ---------------------------------------------------------------------------------- the meshes
  const shellGeo = joinSoups([shell]);
  yield 'shell';
  const warmMark = new Float32Array(shellGeo.attributes.position.count);
  for (const [from, to] of warm) warmMark.fill(1, from, to);
  shellGeo.setAttribute('warm', new THREE.BufferAttribute(warmMark, 1));
  const shellMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  shellMat.name = 'racecourse-shell';
  // the night tint: the warm-marked faces give off their own color × uWarm (STAND_GLOW × k); the rest as before
  const uWarm = { value: new THREE.Color(0, 0, 0) };
  shellMat.userData.uWarm = uWarm;
  shellMat.onBeforeCompile = (shader) => {
    shader.uniforms.uWarm = uWarm;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float warm;\nvarying float vWarm;')
      .replace('#include <color_vertex>', '#include <color_vertex>\nvWarm = warm;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uWarm;\nvarying float vWarm;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * uWarm * vWarm;');
  };
  shellMat.customProgramCacheKey = () => 'racecourse-warm';
  const shellMesh = new THREE.Mesh(shellGeo, shellMat);
  shellMesh.name = 'racecourse-shell';
  shellMesh.castShadow = true;
  shellMesh.receiveShadow = true;
  kit.add(shellMesh);
  yield 'shell mesh';
  const flatMat = (units) => new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: units });
  const groundMesh = new THREE.Mesh(joinSoups([ground]), flatMat(-2));
  groundMesh.name = 'racecourse-ground';
  groundMesh.receiveShadow = true;
  kit.add(groundMesh);
  yield 'ground mesh';
  const overlayMesh = new THREE.Mesh(joinSoups([overlay]), flatMat(-4));
  overlayMesh.name = 'racecourse-marks';
  overlayMesh.receiveShadow = true;
  kit.add(overlayMesh);

  let furnished = null;
  const built = {
    // the infield's haystacks and the paddock's trough: meshes only (idempotent)
    furnish() {
      if (furnished) return;
      const s = createSoup();
      const rng = kit.rng(7);
      const stacks = [
        { x: L.oval.x - 7, z: L.northZ + 5 },
        { x: L.oval.x - 3.4, z: L.northZ + 2.2 },
        { x: L.oval.x + 4.5, z: L.northZ + 6 },
      ];
      for (const h of stacks) {
        const r = 1.3 + rng() * 0.3;
        const hgt = 1.1 + rng() * 0.2;
        const hex = HAY[Math.floor(rng() * HAY.length)];
        const n = 8;
        const rim = (y, rr) => Array.from({ length: n }, (_, i) => [h.x + rr * Math.cos((i * 2 * PI) / n), y, h.z + rr * Math.sin((i * 2 * PI) / n)]);
        const lo = rim(0, r);
        const hi = rim(hgt, r * 0.95);
        const top = [h.x, hgt + 0.9 + rng() * 0.2, h.z];
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          const mid = [(lo[i][0] + lo[j][0]) / 2 - h.x, 0, (lo[i][2] + lo[j][2]) / 2 - h.z];
          quadN(s, lo[i], lo[j], hi[j], hi[i], hex, i % 2 ? 0.95 : 1, mid);
          const a = hi[i], b = hi[j];
          const ny = (b[2] - a[2]) * (top[0] - a[0]) - (b[0] - a[0]) * (top[2] - a[2]);
          if (ny < 0) s.tri(a, top, b, hex, 1.08);
          else s.tri(a, b, top, hex, 1.08);
        }
      }
      // the trough: stone, water in it
      box(s, tr.x0, tr.x1, 0, 0.6, tr.z0, tr.z1, PALETTE.wallDark, 'nsewu', 0.95);
      quadN(s, [tr.x0 + 0.1, 0.61, tr.z0 + 0.1], [tr.x0 + 0.1, 0.61, tr.z1 - 0.1], [tr.x1 - 0.1, 0.61, tr.z1 - 0.1], [tr.x1 - 0.1, 0.61, tr.z0 + 0.1], WATER, 1, UP);
      furnished = new THREE.Mesh(joinSoups([s]), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
      furnished.name = 'racecourse-dressing';
      furnished.castShadow = true;
      furnished.receiveShadow = true;
      kit.add(furnished);
    },
    update() {},
    setNight(k) {
      const n = Math.min(1, Math.max(0, Number(k) || 0));
      uWarm.value.setRGB(STAND_GLOW[0] * n, STAND_GLOW[1] * n, STAND_GLOW[2] * n);
    },
  };
  return { built, layout: L, counts: { shell: shell.count(), ground: ground.count(), overlay: overlay.count() } };
}
