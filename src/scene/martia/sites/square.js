import * as THREE from 'three';
import { createSoup, joinSoups, PALETTE } from '../faces.js';
import { glowSprite } from '../../sprites.js';
import { DATA } from '../../../martia/data/contest.js';

// THE ARTIFICERS' SQUARE'S SITE — what STANDS STILL in the Artificers' Square. Owner: SQUARE (the square builder).
// LAZY: part of the one Martia chunk (city.js SITE_TABLE row `square`, its ground plan.SITES.artificersSquare).
//
//   buildSquare(kit, plan) → { furnish(), setNight(k), layout }
//
// EVERY kit write is made here, in buildSquare, before it returns (the city copies a kit's stores once: R19):
//   colliders  one solid rect a stall (its whole pitch, plan.STALLS of kind 'artificer': the inventor stands inside
//              it, behind his counter), and inside plan.SITES.artificersSquare.keep ONLY: the stage (with its
//              backdrop, its two tall chimneys and its bunting posts), the judges' bench (desk, three chairs and the
//              frame of score slates behind them), six benches in three rows before the stage, the notice board,
//              the brass automaton's plinth, two furnaces with their thin tall chimneys, and a workbench by each.
//              One sight box: the stage's backdrop (the camera's guard).
//   spots      district 'contest' — art0…art7 (each stall's front: 'talk'; the curio stall DATA.curio.stall 'buy'),
//              judges ('talk': the judges' bench), contest-board ('board': the notice board — never the id `board`),
//              contest-watch ('watch': the aisle before the stage), seat-<row><w|e><k> ('sit', 18: three seats a
//              bench, each with its seat; the spot's point is the seat's clear stand point; the seat's top is
//              SEAT_H 0.46).
//   places     (MAP numbers given; the kit stores them in the WORLD, the other fields carried across)
//              'stage'      { x, z, facing, top, halfU, halfV }  the stage's middle on the ground; its frame: u along
//                           `facing` (toward the benches), v along (cos f, −sin f), y up; its boards' top at `top`,
//                           u from −halfU (the backdrop) to +halfU (its front edge), v ±halfV
//              'judges'     [{ id, x, z, facing }]  the three chairs' seats (their middles), in DATA.judges' order,
//                           each facing the stage (a judge is sat there: SEAT_H)
//              'slates'     [{ id, x, z, facing, y0, y1, half }]  the middle of each score slate's FACE (the district
//                           chalks the score on it: the face looks along `facing`; `half` its half-width along v)
//              'board'      { x, z, facing, y, w, h }  the middle of the notice board's FACE, blank (the district draws
//                           its words there)
//              'stalls'     [{ id, x, z, facing }]  each stall's middle, facing its customers
//              'inventors'  [{ id, x, z, facing }]  where each stall's inventor stands, behind his counter
//              'watchSeats' [{ id, x, z, facing }]  the bench seats townsfolk take to watch a contest, best first (id
//                           = the seat spot's id; x, z, facing its seat)
//   marks      stage (the aisle before the stage, looking at it: `contest go`), board (before the notice board)
// furnish() makes the meshes only: ONE draw, 'martia-square-built' (stage, bench, benches, stalls, board, automaton,
// furnaces, chimneys, pipes, gears and bunting, and Gear Street's dressing: written in three pieces of the handle's
// queue and joined in a fourth),
// and two glow sprites at the furnaces' mouths (no light). setNight(k) brightens the glows a little after dark.
// The site reads no clock, no `quiet` and no save, and makes no people: the slates, the board's words, the inventions
// on the stage and every person are src/martia/contest.js's (RULINGS R21, R14).
//
// GEAR STREET'S WALLS (RULINGS R38, LOOK, 2026-12-15): the two blank side walls of the street that joins Clock Square
// to the square are dressed with the square's own pieces, in its one draw: on the north wall a painted trade sign, a
// workbench under a board of hung tools, a brass gear hung from an iron bracket (its lowest tooth 2.9 up: clear of a
// rider) and a stack of crates; on the south wall a second sign and crates. Every piece stands within 0.9 of its wall
// (the street's two crowd lanes keep 1.6 off each wall). gearStreetLayout(plan) is where they stand (MAP numbers,
// pure); the site writes NO collider for them — Gear Street is the city's ground, not the site's — city.js gives the
// two solid kinds (the workbench, the crates) theirs from that same layout. The name board at the street's west end
// is city.js's (plan.SIGNS, drawn at the street's side: R38).
//
// The frame: a thing built "facing f" (map) has its own u along (sin f, cos f) and v along (cos f, −sin f); the
// city's root turns the map into the world, so the same (u, v) numbers hold in both (contest.js uses them so). A face
// that looks along +u is read with +v to the reader's right.

const SEAT_H = 0.46; // RULINGS R26: the top of every seat in Martia (roomkit.js, townfolk.js, martia.js keep twins)
const EAST = Math.PI / 2;
const WEST = -Math.PI / 2;
const NORTH = Math.PI;
const SOUTH = 0;
const FACE = { s: SOUTH, n: NORTH, e: EAST, w: WEST };
const DISTRICT = 'contest';

// colors that are not stone (stone is PALETTE's alone: RULINGS R36)
const C = {
  timber: PALETTE.timber,
  timberDark: PALETTE.timberDark,
  plank: 0x8a6a48,
  canvas: PALETTE.canvas,
  brass: PALETTE.brass,
  copper: PALETTE.copper,
  verdigris: PALETTE.verdigris,
  iron: PALETTE.iron,
  steel: PALETTE.steel,
  slate: 0x33393e,
  slateFrame: 0x5a4632,
  parchment: 0xe7dcb9,
  cloth: 0x2d5a5a,
  red: 0xb7302b,
  blue: 0x2d66a8,
  gold: 0xe1a526,
  glow: PALETTE.glow,
  coals: 0xd8642a,
  leather: 0x7a4a2a,
};
// the stalls' canopies: artificers' colors (each [main, stripe])
const CANOPIES = [
  [PALETTE.verdigris, PALETTE.canvas],
  [PALETTE.copper, PALETTE.canvas],
  [PALETTE.brass, PALETTE.timberDark],
  [PALETTE.awnings[1], PALETTE.canvas],
  [PALETTE.copper, PALETTE.brass],
  [PALETTE.verdigris, PALETTE.brass],
  [PALETTE.awnings[5], PALETTE.canvas],
  [PALETTE.brass, PALETTE.canvas],
];

// ---------------------------------------------------------------------------------------------- drawing helpers
// a point maker for a thing standing at (mx, mz) facing f: (u, y, v) → [x, y, z] on the map
function frame(mx, mz, f) {
  const sf = Math.sin(f);
  const cf = Math.cos(f);
  return (u, y, v) => [mx + sf * u + cf * v, y, mz + cf * u - sf * v];
}
// a box in a frame: its top and four sides (the material draws both faces of every triangle)
function box(s, P, u0, u1, y0, y1, v0, v1, hex, k = 1) {
  s.quad(P(u0, y1, v0), P(u1, y1, v0), P(u1, y1, v1), P(u0, y1, v1), hex, k * 1.04);
  s.quad(P(u0, y0, v0), P(u0, y0, v1), P(u0, y1, v1), P(u0, y1, v0), hex, k * 0.9);
  s.quad(P(u1, y0, v0), P(u1, y1, v0), P(u1, y1, v1), P(u1, y0, v1), hex, k * 0.95);
  s.quad(P(u0, y0, v0), P(u0, y1, v0), P(u1, y1, v0), P(u1, y0, v0), hex, k * 0.92);
  s.quad(P(u0, y0, v1), P(u1, y0, v1), P(u1, y1, v1), P(u0, y1, v1), hex, k * 0.97);
}
// an upright cylinder of n sides (with its top)
function cyl(s, P, u, v, r, y0, y1, n, hex, k = 1, top = true) {
  const at = (i, y) => P(u + r * Math.cos((i / n) * Math.PI * 2), y, v + r * Math.sin((i / n) * Math.PI * 2));
  for (let i = 0; i < n; i++) s.quad(at(i, y0), at(i + 1, y0), at(i + 1, y1), at(i, y1), hex, k * (0.88 + 0.12 * Math.abs(Math.cos((i / n) * Math.PI * 2))));
  if (top) for (let i = 0; i < n; i++) s.tri(P(u, y1, v), at(i, y1), at(i + 1, y1), hex, k * 1.05);
}
// a lying cylinder along v (a pipe, a boiler, a log), with its two ends
function logV(s, P, u, y, v0, v1, r, n, hex, k = 1) {
  const at = (i, w) => P(u + r * Math.cos((i / n) * Math.PI * 2), y + r * Math.sin((i / n) * Math.PI * 2), w);
  for (let i = 0; i < n; i++) {
    s.quad(at(i, v0), at(i + 1, v0), at(i + 1, v1), at(i, v1), hex, k * (0.85 + 0.15 * Math.sin((i / n) * Math.PI * 2)));
    s.tri(P(u, y, v0), at(i, v0), at(i + 1, v0), hex, k * 0.9);
    s.tri(P(u, y, v1), at(i, v1), at(i + 1, v1), hex, k * 0.9);
  }
}
// a pipe between two points of the map (a square tube: cheap, and it reads as a pipe from below)
function pipe(s, a, b, r, hex, k = 1) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  // two sides square to the way
  let sx = -dz;
  let sz = dx;
  const sl = Math.hypot(sx, sz);
  if (sl < 1e-6) {
    sx = 1;
    sz = 0;
  } else {
    sx /= sl;
    sz /= sl;
  }
  const ux = (dy * sz) / len;
  const uy = (dz * sx - dx * sz) / len;
  const uz = (-dy * sx) / len;
  const off = (p, i, j) => [p[0] + (sx * i + ux * j) * r, p[1] + uy * j * r, p[2] + (sz * i + uz * j) * r];
  const ring = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (let q = 0; q < 4; q++) {
    const [i0, j0] = ring[q];
    const [i1, j1] = ring[(q + 1) % 4];
    s.quad(off(a, i0, j0), off(a, i1, j1), off(b, i1, j1), off(b, i0, j0), hex, k * (q % 2 ? 0.9 : 1.04));
  }
}
// a gear upright in the frame's (v, y) plane at depth u: a hub, n teeth (flat: the material draws both faces)
function gear(s, P, u, y, v, r, n, hex, k = 1, turn = 0) {
  const root = r * 0.8;
  const at = (rr, a) => P(u, y + rr * Math.cos(a), v + rr * Math.sin(a));
  for (let i = 0; i < n; i++) {
    const a0 = turn + (i / n) * Math.PI * 2;
    const a1 = turn + ((i + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const half = (a1 - a0) * 0.22;
    s.tri(at(0, 0), at(root, a0), at(root, a1), hex, k);
    s.quad(at(root, am - half * 1.3), at(r, am - half), at(r, am + half), at(root, am + half * 1.3), hex, k * 0.95);
  }
  // the hub, darker, a hair proud of the face on both sides
  for (const du of [-0.012, 0.012]) {
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = ((i + 1) / 6) * Math.PI * 2;
      s.tri(P(u + du, y, v), P(u + du, y + r * 0.22 * Math.cos(a0), v + r * 0.22 * Math.sin(a0)), P(u + du, y + r * 0.22 * Math.cos(a1), v + r * 0.22 * Math.sin(a1)), C.iron, 1);
    }
  }
}
// a gear lying flat (on a counter), in the (u, v) plane at height y
function gearFlat(s, P, u, y, v, r, n, hex, k = 1) {
  const root = r * 0.78;
  const at = (rr, a) => P(u + rr * Math.cos(a), y, v + rr * Math.sin(a));
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const half = (a1 - a0) * 0.22;
    s.tri(at(0, 0), at(root, a0), at(root, a1), hex, k * 1.05);
    s.quad(at(root, am - half * 1.3), at(r, am - half), at(r, am + half), at(root, am + half * 1.3), hex, k);
  }
}
// Each counter displays the two things its maker actually sells. Build the samples into the
// square's static triangle batch. Keep the center clear for the inventor's hands.
function displayInvention(s, P, across, id) {
  const Q = (u, y, v) => P(0.86 + u, 0.91 + y, across + v);
  const block = (x, y, z, w, h, d, color) => box(s, Q, z - d / 2, z + d / 2, y, y + h, x - w / 2, x + w / 2, color);
  const round = (x, y, z, r, h, color) => cyl(s, Q, z, x, r, y, y + h, 12, color);
  const rod = (x, y, a, b, r, color, z = 0) => pipe(s, Q(z, y, x), Q(z, b, a), r, color);
  const sides = [-1, 1];
  block(0, -0.03, 0, 0.70, 0.03, 0.5, C.timberDark);
  block(0, -0.023, 0.25, 0.27, 0.018, 0.008, C.brass);
  switch (id) {
    case 'stirringPot':
      round(0, 0, 0, 0.175, 0.23, C.copper);
      round(0, 0.22, 0, 0.19, 0.028, C.brass);
      round(0, 0.247, 0, 0.16, 0.004, C.coals);
      for (const k of sides) block(0.214 * k, 0.17, 0, 0.095, 0.035, 0.05, C.iron);
      rod(0, 0.25, 0.12, 0.48, 0.019, C.timber);
      gear(s, Q, 0.18, 0.12, 0, 0.075, 9, C.brass);
      break;
    case 'bellows':
      for (let i = 0; i < 4; i++) block(0.02, i * 0.036, 0, 0.32 + i * 0.02, 0.035, 0.24, i % 2 ? C.leather : C.red);
      rod(-0.16, 0.04, 0.31, 0.01, 0.023, C.timber);
      rod(-0.16, 0.11, 0.31, 0.22, 0.023, C.timber);
      logV(s, Q, 0, 0.075, -0.32, -0.14, 0.032, 8, C.brass);
      break;
    case 'rooster':
      for (const k of sides) round(0.05 * k, 0, 0, 0.018, 0.15, C.iron);
      logV(s, Q, 0, 0.21, -0.11, 0.13, 0.11, 12, C.copper);
      round(-0.115, 0.21, 0, 0.075, 0.19, C.brass);
      block(-0.115, 0.4, 0, 0.09, 0.052, 0.02, C.red);
      block(-0.21, 0.31, 0, 0.08, 0.04, 0.04, C.gold);
      block(-0.135, 0.35, 0.077, 0.026, 0.026, 0.012, C.iron);
      rod(0.08, 0.21, 0.26, 0.38, 0.035, C.verdigris);
      rod(0.11, 0.21, 0.29, 0.29, 0.03, C.cloth);
      gear(s, Q, 0.12, 0.22, 0.02, 0.08, 9, C.brass);
      break;
    case 'boots':
      for (const k of sides) {
        const x = k * 0.14;
        block(x, 0, 0.04, 0.175, 0.04, 0.355, C.iron);
        block(x, 0.04, 0.04, 0.17, 0.08, 0.35, C.leather);
        round(x, 0.08, -0.04, 0.094, 0.24, C.leather);
        round(x, 0.31, -0.04, 0.104, 0.025, C.brass);
        round(x, 0.334, -0.04, 0.076, 0.003, C.timberDark);
        gear(s, Q, 0.066, 0.2, x, 0.047, 8, C.brass);
      }
      break;
    case 'chair':
      for (const k of sides) {
        block(0.16 * k, 0, -0.127, 0.036, 0.56, 0.036, C.timber);
        block(0.16 * k, 0, 0.13, 0.036, 0.17, 0.036, C.timber);
      }
      block(0, 0.44, -0.13, 0.31, 0.095, 0.04, C.leather);
      block(0, 0.15, 0, 0.4, 0.036, 0.33, C.timber);
      for (let i = 0; i < 4; i++) rod(-0.077, 0.18 + i * 0.03, 0.077, 0.21 + i * 0.03, 0.013, C.brass);
      block(0, 0.3, 0, 0.37, 0.055, 0.31, C.red);
      break;
    case 'toast':
      block(0, 0, 0, 0.52, 0.12, 0.29, C.copper);
      for (const k of sides) {
        block(k * 0.119, 0.12, 0, 0.205, 0.16, 0.07, C.canvas);
        block(k * 0.119, 0.28, 0, 0.22, 0.023, 0.077, C.leather);
        block(k * 0.119, 0.19, 0.04, 0.065, 0.053, 0.015, C.gold);
      }
      for (let i = -3; i <= 3; i++) block(0.068 * i, 0.025, 0.147, 0.022, 0.08, 0.012, C.brass);
      break;
    case 'cradle':
      for (const z of [-0.13, 0.13]) for (const k of sides) {
        rod(0, 0.013, k * 0.3, 0.103, 0.016, C.brass, z);
        rod(k * 0.15, 0.056, k * 0.15, 0.175, 0.015, C.timber, z);
      }
      block(0, 0.14, 0, 0.5, 0.145, 0.29, C.leather);
      block(0, 0.28, 0, 0.51, 0.019, 0.30, C.brass);
      block(0, 0.296, 0, 0.44, 0.035, 0.25, C.cloth);
      block(-0.15, 0.33, 0, 0.137, 0.034, 0.20, C.canvas);
      break;
    case 'windmill':
      round(0, 0, 0, 0.205, 0.025, C.verdigris);
      round(0, 0.025, 0, 0.138, 0.137, C.cloth);
      round(0, 0.065, 0, 0.14, 0.022, C.brass);
      round(0, 0.155, 0, 0.013, 0.2, C.iron);
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + 0.45;
        s.tri(Q(0.02, 0.35, 0), Q(0.02, 0.35 + 0.175 * Math.cos(a), 0.175 * Math.sin(a)), Q(0.02, 0.35 + 0.163 * Math.cos(a + 0.47), 0.163 * Math.sin(a + 0.47)), C.canvas);
      }
      gear(s, Q, 0.03, 0.35, 0, 0.04, 7, C.brass);
      break;
    case 'snore':
      logV(s, Q, 0, 0.13, -0.25, 0.12, 0.13, 12, C.red);
      for (let i = 0; i < 5; i++) logV(s, Q, 0, 0.13, -0.25 + i * 0.087, -0.232 + i * 0.087, 0.136, 12, C.brass);
      logV(s, Q, 0, 0.13, 0.12, 0.24, 0.042, 8, C.copper);
      logV(s, Q, 0, 0.13, 0.24, 0.29, 0.106, 10, C.brass);
      break;
    case 'rover':
      for (const k of sides) for (const z of [-0.058, 0.058]) round(k * 0.135, 0, z, 0.023, 0.178, C.copper);
      logV(s, Q, 0, 0.206, -0.17, 0.176, 0.094, 12, C.brass);
      block(-0.158, 0.254, 0, 0.152, 0.149, 0.15, C.copper);
      for (const k of sides) block(-0.115, 0.375, k * 0.066, 0.057, 0.085, 0.027, C.timberDark);
      block(-0.19, 0.334, 0.077, 0.026, 0.026, 0.01, C.iron);
      block(-0.257, 0.267, 0, 0.083, 0.06, 0.093, C.brass);
      rod(0.15, 0.23, 0.266, 0.39, 0.017, C.copper);
      gear(s, Q, 0.10, 0.206, 0, 0.074, 8, C.iron);
      break;
    case 'scarer':
      round(0, 0, 0, 0.12, 0.033, C.iron);
      round(0, 0.033, 0, 0.034, 0.36, C.timber);
      round(0, 0.35, 0, 0.074, 0.125, C.copper);
      round(0, 0.475, 0, 0.108, 0.025, C.iron);
      for (const k of sides) {
        block(k * 0.03, 0.415, 0.07, 0.021, 0.021, 0.012, C.iron);
        rod(0, 0.28, k * 0.26, 0.224, 0.025, C.brass);
        block(k * 0.24, 0.2, 0, 0.067, 0.104, 0.016, C.copper);
      }
      gear(s, Q, 0.046, 0.28, 0, 0.063, 9, C.brass);
      break;
    case 'quill':
      block(0.083, 0, 0.04, 0.33, 0.024, 0.34, C.parchment);
      for (let i = 0; i < 6; i++) block(0.08, 0.024, -0.058 + i * 0.039, 0.23, 0.002, 0.007, C.iron);
      round(-0.196, 0, 0, 0.089, 0.102, C.iron);
      round(-0.196, 0.101, 0, 0.063, 0.03, C.brass);
      rod(-0.196, 0.13, 0.064, 0.49, 0.01, C.copper);
      s.tri(Q(0, 0.193, -0.15), Q(0, 0.488, 0.064), Q(0, 0.41, -0.09), C.verdigris);
      s.tri(Q(0, 0.256, -0.09), Q(0, 0.488, 0.064), Q(0, 0.35, 0.049), C.cloth);
      break;
    case 'knocker': {
      block(0, 0, 0, 0.382, 0.43, 0.071, C.leather);
      gear(s, Q, 0.04, 0.312, 0, 0.092, 9, C.brass);
      rod(0, 0.287, 0, 0.339, 0.025, C.copper, 0.065);
      for (let i = 0; i < 14; i++) {
        const point = a => Q(0.091, 0.2 + 0.117 * Math.cos(a), 0.117 * Math.sin(a));
        pipe(s, point(i * Math.PI / 7), point((i + 1) * Math.PI / 7), 0.016, C.brass);
      }
      break;
    }
    case 'picker':
      round(0, 0, 0, 0.145, 0.235, C.verdigris);
      round(0, 0.225, 0, 0.154, 0.032, C.brass);
      round(0, 0.257, 0, 0.127, 0.003, C.cloth);
      for (const k of sides) rod(0.071 * k, 0.23, 0.124 * k, 0.451, 0.014, C.steel);
      rod(-0.124, 0.451, 0.124, 0.451, 0.014, C.copper);
      break;
    case 'brush':
      block(0, 0, 0, 0.234, 0.236, 0.11, C.iron);
      block(0, 0.236, 0, 0.062, 0.21, 0.07, C.copper);
      for (let i = -3; i <= 3; i++) block(i * 0.032, 0.021, 0.055, 0.019, 0.198, 0.047, C.canvas);
      gear(s, Q, 0.04, 0.338, 0, 0.076, 9, C.brass);
      break;
  }
}

// a bunting line between two points of the map, sagging; pennants hang from it (two-tone: a BAR across each, R34),
// and every third a small brass gear hangs in a pennant's place. Never a cross.
function bunting(s, a, b, sag, colors, seed = 0) {
  const n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.55));
  const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  for (let i = 0; i < n; i++) pipe(s, at(i / n), at((i + 1) / n), 0.012, C.timberDark);
  for (let i = 0; i < n; i++) {
    const p = at((i + 0.15) / n);
    const q = at((i + 0.85) / n);
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    if ((i + seed) % 3 === 2) {
      // a little gear: a flat round of teeth hung below the line, in the line's own upright plane
      const dx = q[0] - p[0];
      const dz = q[2] - p[2];
      const l = Math.hypot(dx, dz) || 1;
      const G = (uu, y, vv) => [mid[0] + (dx / l) * vv, y, mid[2] + (dz / l) * vv];
      gear(s, G, 0, mid[1] - 0.17, 0, 0.13, 8, C.brass);
      continue;
    }
    const col = colors[(i + seed) % colors.length];
    const tip = [mid[0], mid[1] - 0.42, mid[2]];
    // the pennant: its upper band in its color, a bar of canvas across it, the point below in its color
    const lerp = (x, y, t) => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t];
    const p1 = lerp(p, tip, 0.3);
    const q1 = lerp(q, tip, 0.3);
    const p2 = lerp(p, tip, 0.48);
    const q2 = lerp(q, tip, 0.48);
    s.quad(p, q, q1, p1, col);
    s.quad(p1, q1, q2, p2, C.canvas);
    s.tri(p2, q2, tip, col, 0.95);
  }
}

// ---------------------------------------------------------------------------------------------- Gear Street's walls
// where each piece stands: { kind, mx, mz (its foot at the wall, the middle of its run), f (facing out of the wall,
// into the street), solid: a MAP rect or null }. North wall: plan.SITES.gearStreet's z0; south wall: its z1, where a
// block stands on it (the workshop between the square and West Street North).
export function gearStreetLayout(plan) {
  const G = plan.SITES.gearStreet;
  if (!G) return [];
  const south = plan.BLOCKS.filter((b) => Math.abs(b.z0 - G.z1) < 1e-6 && b.x1 > G.x0 && b.x0 < G.x1);
  const out = [];
  // a piece against the north wall (facing south, +z) or the south wall (facing north, −z): its run v ±half along the
  // wall, its depth 0…deep out from it
  const at = (wall, mx, kind, half, deep) => {
    const mz = wall === 'n' ? G.z0 : G.z1;
    const solid = deep > 0 ? { x0: mx - half, x1: mx + half, z0: wall === 'n' ? mz : mz - deep, z1: wall === 'n' ? mz + deep : mz } : null;
    out.push({ kind, wall, mx, mz, f: wall === 'n' ? SOUTH : NORTH, solid });
  };
  at('n', G.x0 + 2.2, 'sign', 0.6, 0);
  at('n', G.x0 + 6.8, 'bench', 0.95, 0.78);
  at('n', G.x0 + 12.4, 'hung', 0.2, 0);
  at('n', G.x1 - 2.6, 'crates', 0.87, 0.86);
  const wallS = south.length ? { x0: Math.max(G.x0, Math.min(...south.map((b) => b.x0))), x1: Math.min(G.x1, Math.max(...south.map((b) => b.x1))) } : null;
  if (wallS && wallS.x1 - wallS.x0 > 9) {
    at('s', wallS.x0 + 5.8, 'sign', 0.6, 0);
    at('s', wallS.x1 - 1.6, 'crates', 0.77, 0.81);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------- the build
export function buildSquare(kit, plan) {
  const SQ = plan.SITES.artificersSquare;
  const K = SQ.keep[0];
  const PITCHES = plan.STALLS.filter((s) => s.kind === 'artificer');
  const gearSt = gearStreetLayout(plan); // Gear Street's dressing (drawn here; its colliders are city.js's)
  const parts = []; // the soups of the one built mesh, gathered over the furnish slices

  // ---------------------------------------------------------------- the stage, at the north side, facing south
  const stage = { mx: (K.x0 + K.x1) / 2 - 2, mz: K.z0 + 3.2, f: SOUTH, top: 1.0, halfU: 3, halfV: 7 };
  const SP = frame(stage.mx, stage.mz, stage.f);
  kit.rect(stage.mx, stage.mz, stage.halfV + 0.12, stage.halfU + 0.12); // (facing south: v runs along x, u along z)
  kit.sightBox({ x0: stage.mx - stage.halfV, x1: stage.mx + stage.halfV, z0: stage.mz - stage.halfU, z1: stage.mz - stage.halfU + 0.45, top: 4.7 });
  kit.place('stage', { mx: stage.mx, mz: stage.mz, facingMap: stage.f, top: stage.top, halfU: stage.halfU, halfV: stage.halfV });

  // ---------------------------------------------------------------- the judges' bench, east of the stage, facing it
  const bench = { mx: stage.mx + stage.halfV + 3.6, mz: stage.mz + 0.2, f: WEST };
  const JP = frame(bench.mx, bench.mz, bench.f); // u toward the stage (west), v toward the benches (south)
  {
    // desk u −0.4…0.4, chairs at u −0.9, the slates' frame at u −1.7; v ±2.3
    const [x0, , z0] = JP(0.45, 0, -2.3);
    const [x1, , z1] = JP(-1.9, 0, 2.3);
    kit.rect((x0 + x1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0) / 2, Math.abs(z1 - z0) / 2);
  }
  const chairsV = [-1.3, 0, 1.3];
  kit.place(
    'judges',
    DATA.judges.map((j, i) => {
      const [mx, , mz] = JP(-0.9, 0, chairsV[i]);
      return { id: j.id, mx, mz, facingMap: bench.f };
    }),
  );
  kit.place(
    'slates',
    DATA.judges.map((j, i) => {
      const [mx, , mz] = JP(-1.7 + 0.045, 0, chairsV[i]);
      return { id: j.id, mx, mz, facingMap: bench.f, y0: 2.05, y1: 2.75, half: 0.48 };
    }),
  );
  {
    const [mx, , mz] = JP(0, 0, 3.2);
    kit.spot({ id: 'judges', kind: 'talk', district: DISTRICT, mx, mz, radius: 1.7, label: DATA.labels.judges });
  }

  // ---------------------------------------------------------------- the benches: three rows of two, facing the stage
  const rows = [stage.mz + stage.halfU + 3.6, stage.mz + stage.halfU + 6.6, stage.mz + stage.halfU + 9.6];
  const sides = [['w', stage.mx - 3.5], ['e', stage.mx + 3.5]];
  const benches = [];
  const seats = [];
  rows.forEach((mz, r) => {
    for (const [side, mx] of sides) {
      kit.rect(mx, mz, 2.5, 0.22);
      benches.push({ mx, mz });
      const BP = frame(mx, mz, NORTH); // u toward the stage (north), v along the bench (west)
      [-1.6, 0, 1.6].forEach((v, k) => {
        const [sx, , sz] = BP(0, 0, v);
        const [tx, , tz] = BP(0.66, 0, v); // the stand point, clear before the seat
        const id = `seat-${r + 1}${side}${k}`;
        // (radius 0.6, under the 0.66 from seat to stand: sat on it, his own seat is not offered to E again)
        kit.spot({ id, kind: 'sit', district: DISTRICT, mx: tx, mz: tz, radius: 0.6, label: DATA.labels.seat, seat: { mx: sx, mz: sz, facingMap: NORTH } });
        seats.push({ id, mx: sx, mz: sz, row: r, side, k });
      });
    }
  });
  // the seats townsfolk take to watch: the second row's outer ends first, then the third's
  const watchOrder = ['seat-2w2', 'seat-2e0', 'seat-3w2', 'seat-3e0', 'seat-3w0', 'seat-3e2'];
  kit.place(
    'watchSeats',
    watchOrder.map((id) => {
      const s = seats.find((x) => x.id === id);
      return { id, mx: s.mx, mz: s.mz, facingMap: NORTH };
    }),
  );
  kit.spot({ id: 'contest-watch', kind: 'watch', district: DISTRICT, mx: stage.mx, mz: stage.mz + stage.halfU + 1.9, radius: 1.1, label: DATA.labels.watch });
  kit.mark('stage', stage.mx, stage.mz + stage.halfU + 1.9, { facingMap: NORTH });

  // ---------------------------------------------------------------- the notice board, toward Gear Street
  const board = { mx: K.x1 - 1.8, mz: (K.z0 + K.z1) / 2 + 7.5, f: EAST, w: 2.0, h: 1.2, y: 1.85 };
  const BDP = frame(board.mx, board.mz, board.f);
  kit.rect(board.mx, board.mz, 0.3, 1.3);
  {
    const [fx, , fz] = BDP(0.075, 0, 0);
    kit.place('board', { mx: fx, mz: fz, facingMap: board.f, y: board.y, w: board.w, h: board.h });
    const [sx, , sz] = BDP(1.45, 0, 0);
    kit.spot({ id: 'contest-board', kind: 'board', district: DISTRICT, mx: sx, mz: sz, radius: 1.5, label: DATA.labels.board });
    kit.mark('board', sx, sz, { facingMap: board.f + Math.PI });
  }

  // ---------------------------------------------------------------- the brass automaton on its plinth
  const statue = { mx: stage.mx + 2, mz: K.z1 - 6.9 };
  kit.circle(statue.mx, statue.mz, 1.0);

  // ---------------------------------------------------------------- two furnaces, each with a thin tall chimney and a bench
  const furnaces = [
    { mx: K.x0 + 3.9, mz: K.z0 + 2.4, f: SOUTH, bench: { du: 0, dv: 2.6 } },
    { mx: K.x1 - 4.4, mz: K.z1 - 2.4, f: NORTH, bench: { du: 0, dv: 2.6 } },
  ];
  for (const fu of furnaces) {
    kit.rect(fu.mx, fu.mz, 0.75, 0.75);
    const FP = frame(fu.mx, fu.mz, fu.f);
    const [bx, , bz] = FP(fu.bench.du, 0, fu.bench.dv);
    kit.rect(bx, bz, 0.85, 0.4);
    fu.benchAt = { mx: bx, mz: bz };
  }

  // ---------------------------------------------------------------- the stalls round the edge
  const stalls = [];
  const inventors = [];
  PITCHES.forEach((s, i) => {
    const f = FACE[s.face];
    const along = s.w / 2;
    const across = s.d / 2;
    // the whole pitch is solid (exactly its footprint)
    if (s.face === 'e' || s.face === 'w') kit.rect(s.mx, s.mz, across, along);
    else kit.rect(s.mx, s.mz, along, across);
    const P = frame(s.mx, s.mz, f);
    const row = DATA.stalls[s.id];
    const [sx, , sz] = P(across + 0.55, 0, 0);
    const curio = s.id === DATA.curio.stall;
    kit.spot({ id: s.id, kind: curio ? 'buy' : 'talk', district: DISTRICT, mx: sx, mz: sz, radius: 1.6, label: row?.label ?? 'An inventor’s stall' });
    const [hx, , hz] = P(-0.38, 0, 0);
    stalls.push({ id: s.id, mx: s.mx, mz: s.mz, facingMap: f, i, across, along, curio });
    inventors.push({ id: s.id, mx: hx, mz: hz, facingMap: f });
  });
  kit.place('stalls', stalls.map(({ id, mx, mz, facingMap }) => ({ id, mx, mz, facingMap })));
  kit.place('inventors', inventors);

  // ---------------------------------------------------------------------------------------------- the meshes
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  const meshes = [];
  const glows = [];

  // the stage: boards, skirt, backdrop with its gear and pipes, two tall chimneys, posts and bunting
  function stageMesh() {
    const s = createSoup();
    const { top, halfU: U, halfV: V } = stage;
    // the platform: a timber skirt and a plank floor
    box(s, SP, -U, U, 0, top - 0.06, -V, V, C.timberDark);
    for (let k = 0; k < 14; k++) {
      const v0 = -V + (k / 14) * 2 * V;
      const v1 = -V + ((k + 1) / 14) * 2 * V;
      s.quad(SP(-U, top, v0 + 0.01), SP(U, top, v0 + 0.01), SP(U, top, v1 - 0.01), SP(-U, top, v1 - 0.01), C.plank, k % 2 ? 0.95 : 1.02);
    }
    box(s, SP, U - 0.08, U + 0.06, top - 0.12, top + 0.02, -V, V, C.brass, 0.95); // a brass lip along its front
    // the backdrop: a timber frame and a verdigris cloth, with a great brass gear on it
    const bu = -U + 0.18;
    box(s, SP, -U, -U + 0.14, top, 4.55, -V, V, C.timberDark);
    // its back, seen from the square's north lane: framed and braced, not a plain board (review finding 5-7, RULINGS
    // R43) — a sill and a head, posts between them, one brace a bay leaning in turn (chevrons, never a cross: R35's
    // rule for any device), and battens down the skirt under it
    {
      const ub = -U - 0.06; // the frame's back face, 0.06 proud of the board's
      const posts = [-V + 0.09, -V / 2, 0, V / 2, V - 0.09];
      box(s, SP, ub, -U, top, top + 0.16, -V, V, C.timber, 0.96); // the sill
      box(s, SP, ub, -U, 4.39, 4.55, -V, V, C.timber, 1.0); // the head
      for (const v of posts) box(s, SP, ub, -U, top + 0.16, 4.39, v - 0.09, v + 0.09, C.timber, 0.98);
      for (let i = 0; i < posts.length - 1; i++) {
        const up = i % 2 === 0; // / then \ : each pair of bays a chevron
        const [va, vb] = [posts[i] + 0.09, posts[i + 1] - 0.09];
        const [ya, yb] = up ? [top + 0.16, 4.39] : [4.39, top + 0.16];
        const dv = vb - va;
        const dy = yb - ya;
        const l = Math.hypot(dv, dy);
        const [pv, py] = [(-dy / l) * 0.08, (dv / l) * 0.08]; // half its width, square to it
        const at = (u, v, y) => SP(u, y, v);
        const q = [[va - pv, ya - py], [vb - pv, yb - py], [vb + pv, yb + py], [va + pv, ya + py]];
        s.quad(...q.map(([v, y]) => at(ub + 0.01, v, y)), C.timber, 0.93);
        for (const [a, b] of [[q[0], q[1]], [q[3], q[2]]]) s.quad(at(ub + 0.01, a[0], a[1]), at(ub + 0.01, b[0], b[1]), at(-U, b[0], b[1]), at(-U, a[0], a[1]), C.timber, 0.85);
      }
      for (let v = -V + 0.5; v < V - 0.2; v += 1.0) box(s, SP, -U - 0.03, -U, 0.06, top - 0.1, v - 0.05, v + 0.05, C.timber, 0.9); // the skirt's battens
    }
    s.quad(SP(bu - 0.03, top, -V + 0.2), SP(bu - 0.03, top, V - 0.2), SP(bu - 0.03, 4.35, V - 0.2), SP(bu - 0.03, 4.35, -V + 0.2), C.cloth, 1);
    gear(s, SP, bu, 3.2, 0, 1.05, 14, C.brass);
    gear(s, SP, bu, 2.15, 1.55, 0.55, 9, C.copper);
    gear(s, SP, bu, 2.4, -1.7, 0.6, 10, C.copper, 0.95, 0.2);
    // copper pipes along the backdrop's top and down its two ends
    pipe(s, SP(bu + 0.05, 4.45, -V + 0.3), SP(bu + 0.05, 4.45, V - 0.3), 0.07, C.copper);
    for (const sv of [-1, 1]) {
      pipe(s, SP(bu + 0.05, 4.45, sv * (V - 0.3)), SP(bu + 0.05, top + 0.1, sv * (V - 0.3)), 0.07, C.copper);
      // a gauge on each
      cyl(s, (u, y, v) => SP(bu + 0.12, y, v), 0, sv * (V - 0.55), 0.14, 2.3, 2.34, 8, C.brass);
    }
    // two thin tall chimneys at the backdrop's ends, banded, capped
    for (const sv of [-1, 1]) {
      const v = sv * (V - 0.35);
      cyl(s, SP, -U + 0.22, v, 0.17, top, 7.4, 8, C.iron, 1, false);
      for (const y of [3.0, 5.0, 6.8]) cyl(s, SP, -U + 0.22, v, 0.2, y, y + 0.12, 8, C.copper, 1, false);
      cyl(s, SP, -U + 0.22, v, 0.28, 7.4, 7.55, 8, C.copper);
    }
    // the front posts, and the bunting: across the front, and from each post back to the backdrop's top
    for (const sv of [-1, 1]) {
      box(s, SP, U - 0.12, U + 0.04, top, 4.6, sv * V - 0.08, sv * V + 0.08, C.timberDark);
      cyl(s, SP, U - 0.04, sv * V, 0.12, 4.6, 4.7, 6, C.brass);
    }
    const cols = [C.red, C.blue, C.gold, PALETTE.verdigris, C.copper];
    bunting(s, SP(U - 0.04, 4.5, -V), SP(U - 0.04, 4.5, V), 0.45, cols, 0);
    bunting(s, SP(U - 0.04, 4.5, -V), SP(-U + 0.1, 4.5, -V), 0.25, cols, 1);
    bunting(s, SP(U - 0.04, 4.5, V), SP(-U + 0.1, 4.5, V), 0.25, cols, 2);
    parts.push(s);
  }

  // the judges' bench: the long desk, three chairs, the frame of slates behind them (blank: contest.js chalks them)
  function benchMesh() {
    const s = createSoup();
    const P = JP;
    // the desk (TABLE_H 0.76), a green cloth along its front, a water jug and papers
    box(s, P, -0.4, 0.4, 0.72, 0.76, -2.15, 2.15, C.timber);
    box(s, P, 0.34, 0.4, 0.2, 0.72, -2.15, 2.15, C.cloth);
    for (const v of [-2.05, 2.05]) box(s, P, -0.36, 0.3, 0, 0.72, v - 0.05, v + 0.05, C.timberDark);
    cyl(s, P, -0.1, 1.9, 0.07, 0.76, 0.98, 6, C.copper);
    chairsV.forEach((v) => {
      s.quad(P(-0.25, 0.765, v - 0.25), P(0.05, 0.765, v - 0.25), P(0.05, 0.765, v + 0.25), P(-0.25, 0.765, v + 0.25), C.parchment);
      // a chair: seat at SEAT_H, four legs, a back
      box(s, P, -1.12, -0.68, SEAT_H - 0.05, SEAT_H, v - 0.22, v + 0.22, C.timber);
      for (const [du, dv] of [[-1.08, -0.18], [-1.08, 0.18], [-0.72, -0.18], [-0.72, 0.18]]) box(s, P, du - 0.03, du + 0.03, 0, SEAT_H - 0.05, v + dv - 0.03, v + dv + 0.03, C.timberDark);
      box(s, P, -1.14, -1.08, SEAT_H, 1.15, v - 0.2, v + 0.2, C.timber);
    });
    // the frame of slates: two posts, a top beam with a copper pipe, three blank slates in brass rims
    for (const v of [-2.2, 2.2]) box(s, P, -1.78, -1.62, 0, 3.05, v - 0.08, v + 0.08, C.timberDark);
    box(s, P, -1.78, -1.62, 2.88, 3.02, -2.3, 2.3, C.timberDark);
    pipe(s, P(-1.7, 3.1, -2.3), P(-1.7, 3.1, 2.3), 0.05, C.copper);
    chairsV.forEach((v) => {
      box(s, P, -1.74, -1.68, 1.98, 2.82, v - 0.56, v + 0.56, C.brass);
      s.quad(P(-1.67, 2.05, v - 0.48), P(-1.67, 2.05, v + 0.48), P(-1.67, 2.75, v + 0.48), P(-1.67, 2.75, v - 0.48), C.slate, 1);
      box(s, P, -1.72, -1.66, 2.82, 2.98, v - 0.04, v + 0.04, C.iron); // its hook
    });
    // a little brass gear at each post's head
    for (const v of [-2.2, 2.2]) gear(s, P, -1.6, 3.12, v, 0.22, 8, C.brass);
    parts.push(s);
  }

  // the audience benches, the notice board, the automaton on its plinth, the furnaces, the stalls
  function squareMesh() {
    const s = createSoup();
    // benches facing the stage (no back: a plank seat at SEAT_H, three legs)
    for (const b of benches) {
      const P = frame(b.mx, b.mz, NORTH);
      box(s, P, -0.22, 0.22, SEAT_H - 0.07, SEAT_H, -2.5, 2.5, C.plank);
      for (const v of [-2.2, 0, 2.2]) box(s, P, -0.17, 0.17, 0, SEAT_H - 0.07, v - 0.06, v + 0.06, C.timberDark);
    }
    // the notice board: two posts, a framed board, a small roof with a gear on its gable (blank: contest.js writes it)
    {
      const P = BDP;
      for (const v of [-1.2, 1.2]) box(s, P, -0.08, 0.08, 0, 2.85, v - 0.08, v + 0.08, C.timberDark);
      box(s, P, -0.06, 0.06, board.y - board.h / 2 - 0.1, board.y + board.h / 2 + 0.1, -board.w / 2 - 0.1, board.w / 2 + 0.1, C.timber);
      s.quad(P(0.065, board.y - board.h / 2, -board.w / 2), P(0.065, board.y - board.h / 2, board.w / 2), P(0.065, board.y + board.h / 2, board.w / 2), P(0.065, board.y + board.h / 2, -board.w / 2), C.parchment, 0.96);
      // a roof of two copper planes
      s.quad(P(-0.35, 2.75, -1.4), P(-0.35, 2.75, 1.4), P(0, 3.05, 1.4), P(0, 3.05, -1.4), C.copper, 0.95);
      s.quad(P(0.35, 2.75, -1.4), P(0.35, 2.75, 1.4), P(0, 3.05, 1.4), P(0, 3.05, -1.4), C.copper, 1.05);
      gear(s, P, 0.36, 2.56, 0, 0.16, 8, C.brass);
    }
    // the brass automaton on its plinth: a stone plinth (the city's own stone), the figure holding a gear aloft
    {
      const P = frame(statue.mx, statue.mz, SOUTH);
      box(s, P, -0.85, 0.85, 0, 0.25, -0.85, 0.85, PALETTE.plinth);
      box(s, P, -0.7, 0.7, 0.25, 1.15, -0.7, 0.7, PALETTE.quoins[0]);
      box(s, P, -0.8, 0.8, 1.15, 1.3, -0.8, 0.8, PALETTE.plinth);
      const b = C.brass;
      const y0 = 1.3;
      box(s, P, -0.12, 0.12, y0, y0 + 0.75, -0.3, -0.08, b, 0.92); // legs
      box(s, P, -0.12, 0.12, y0, y0 + 0.75, 0.08, 0.3, b, 0.92);
      box(s, P, -0.22, 0.22, y0 + 0.75, y0 + 1.5, -0.36, 0.36, b); // body
      cyl(s, P, 0.23, 0, 0.12, y0 + 1.05, y0 + 1.08, 8, C.copper); // a dial on its chest
      box(s, P, -0.16, 0.16, y0 + 1.52, y0 + 1.86, -0.16, 0.16, 0xd8b45a); // head
      box(s, P, 0.16, 0.18, y0 + 1.66, y0 + 1.72, -0.1, 0.1, C.coals); // its eyes, a slit of red
      box(s, P, -0.04, 0.04, y0 + 1.86, y0 + 2.06, -0.04, 0.04, C.copper); // a vent on its head
      box(s, P, -0.08, 0.08, y0 + 0.95, y0 + 1.45, -0.5, -0.36, b); // left arm, down
      box(s, P, -0.08, 0.08, y0 + 1.4, y0 + 2.2, 0.36, 0.5, b); // right arm, up
      gear(s, P, 0, y0 + 2.45, 0.43, 0.3, 10, C.copper);
      cyl(s, P, -0.3, 0, 0.06, y0 + 1.0, y0 + 1.4, 6, C.iron); // the key in its back
      box(s, P, -0.34, -0.3, y0 + 1.36, y0 + 1.44, -0.16, 0.16, C.iron);
    }
    // the furnaces: stone, an iron door with a glowing mouth, a thin tall chimney; a workbench beside each
    for (const fu of furnaces) {
      const P = frame(fu.mx, fu.mz, fu.f);
      box(s, P, -0.75, 0.75, 0, 1.15, -0.75, 0.75, PALETTE.wallDark);
      box(s, P, -0.8, 0.8, 1.15, 1.3, -0.8, 0.8, PALETTE.plinth);
      box(s, P, 0.74, 0.8, 0.25, 0.85, -0.38, 0.38, C.iron);
      s.quad(P(0.805, 0.35, -0.26), P(0.805, 0.35, 0.26), P(0.805, 0.72, 0.26), P(0.805, 0.72, -0.26), C.coals, 1.3);
      cyl(s, P, 0, 0, 0.16, 1.3, 8.2, 8, C.iron, 1, false);
      for (const y of [3.5, 6.0]) cyl(s, P, 0, 0, 0.19, y, y + 0.1, 8, C.copper, 1, false);
      cyl(s, P, 0, 0, 0.26, 8.2, 8.32, 8, C.copper);
      // a copper pipe from the furnace's side up and over to its bench
      pipe(s, P(0.3, 1.0, 0.75), P(0.3, 1.0, 1.3), 0.06, C.copper);
      pipe(s, P(0.3, 1.0, 1.3), P(0.3, 1.25, 1.9), 0.06, C.copper);
      // the bench: a heavy top, legs, a vise, gears and a small boiler on it
      const B = frame(fu.benchAt.mx, fu.benchAt.mz, fu.f);
      box(s, B, -0.4, 0.4, 0.8, 0.9, -0.85, 0.85, C.timber);
      for (const [u, v] of [[-0.34, -0.78], [-0.34, 0.78], [0.34, -0.78], [0.34, 0.78]]) box(s, B, u - 0.05, u + 0.05, 0, 0.8, v - 0.05, v + 0.05, C.timberDark);
      box(s, B, 0.2, 0.36, 0.9, 1.05, 0.45, 0.7, C.iron);
      gearFlat(s, B, -0.1, 0.91, -0.4, 0.22, 10, C.brass);
      gearFlat(s, B, 0.15, 0.91, -0.05, 0.14, 8, C.copper);
      logV(s, (u, y, v) => B(u, y, v), -0.15, 1.1, 0.0, 0.5, 0.16, 8, C.copper);
    }
    parts.push(s);
  }

  function stallsMesh() {
    const s = createSoup();
    for (const st of stalls) {
      const P = frame(st.mx, st.mz, st.facingMap);
      const A = st.across; // 1.2: u from −A (its back) to +A (its front)
      const W = st.along; // 1.5: v ±W
      const [main, stripe] = CANOPIES[st.i % CANOPIES.length];
      // four posts
      for (const [u, v] of [[-A + 0.08, -W + 0.08], [-A + 0.08, W - 0.08], [A - 0.08, -W + 0.08], [A - 0.08, W - 0.08]]) box(s, P, u - 0.06, u + 0.06, 0, u > 0 ? 2.35 : 2.75, v - 0.06, v + 0.06, C.timberDark);
      // the counter at the front: top at the tinker's height, a copper strip along its face
      box(s, P, 0.55, A - 0.02, 0, 0.84, -W + 0.1, W - 0.1, C.timber);
      box(s, P, 0.53, A, 0.84, 0.88, -W + 0.05, W - 0.05, C.plank);
      box(s, P, A - 0.03, A + 0.01, 0.6, 0.68, -W + 0.12, W - 0.12, C.copper);
      // the back shelf
      box(s, P, -A + 0.04, -A + 0.36, 0, 1.6, -W + 0.12, W - 0.12, C.timber, 0.9);
      for (const y of [0.7, 1.2]) box(s, P, -A + 0.04, -A + 0.4, y, y + 0.04, -W + 0.12, W - 0.12, C.plank);
      // the canopy: sloped from back to front, striped, with a brass gear at its front edge
      const n = 6;
      for (let j = 0; j < n; j++) {
        const v0 = -W - 0.05 + (j / n) * (2 * W + 0.1);
        const v1 = -W - 0.05 + ((j + 1) / n) * (2 * W + 0.1);
        s.quad(P(-A - 0.05, 2.75, v0), P(-A - 0.05, 2.75, v1), P(A + 0.35, 2.3, v1), P(A + 0.35, 2.3, v0), j % 2 ? stripe : main);
      }
      gear(s, P, A + 0.36, 2.55, 0, 0.24, 9, C.brass);
      const stock = DATA.stalls[st.id].pitches;
      stock.forEach((p, i) => displayInvention(s, P, i ? 0.76 : -0.76, p.id));
      if (!st.curio) gearFlat(s, P, 0.87, 0.886, 0, 0.142, 8, C.brass);
      for (const y of [0.74, 1.24]) {
        for (const v of [-0.9, -0.3, 0.3, 0.9]) {
          if ((st.i + Math.round(v * 10) + Math.round(y * 10)) % 3 === 0) gearFlat(s, P, -A + 0.22, y + 0.05, v, 0.14, 8, C.brass);
          else box(s, P, -A + 0.1, -A + 0.34, y + 0.04, y + 0.22, v - 0.12, v + 0.12, (st.i + v) % 2 ? C.copper : C.steel, 0.95);
        }
      }
      if (st.curio) {
        // the curio stall's three: the wind-up songbird on its perch, the pocket compass, the spyglass
        const bv = 0.25;
        box(s, P, 0.85, 0.89, 0.88, 1.15, bv - 0.02, bv + 0.02, C.timberDark); // the perch's post
        box(s, P, 0.72, 0.98, 1.13, 1.16, bv - 0.02, bv + 0.02, C.timberDark); // its bar
        box(s, P, 0.79, 0.93, 1.16, 1.25, bv - 0.05, bv + 0.05, C.brass); // the bird's body
        box(s, P, 0.9, 0.97, 1.22, 1.29, bv - 0.035, bv + 0.035, C.brass, 1.08); // its head
        s.tri(P(0.97, 1.25, bv - 0.015), P(0.97, 1.25, bv + 0.015), P(1.02, 1.245, bv), C.copper); // its beak
        s.tri(P(0.79, 1.22, bv), P(0.68, 1.28, bv - 0.04), P(0.68, 1.28, bv + 0.04), C.copper); // its tail
        cyl(s, P, 0.85, -0.2, 0.08, 0.88, 0.91, 10, C.brass); // the compass
        s.quad(P(0.79, 0.912, -0.2), P(0.85, 0.912, -0.21), P(0.91, 0.912, -0.2), P(0.85, 0.912, -0.19), C.red);
        logV(s, (u, y, v) => P(u, y, v), 0.85, 0.93, 0.55, 1.05, 0.045, 8, C.brass); // the spyglass
        logV(s, (u, y, v) => P(u, y, v), 0.85, 0.93, 1.05, 1.18, 0.06, 8, C.copper);
      }
    }
    parts.push(s);
  }

  // a copper pipe overhead, from the west furnace's chimney to the stage's west chimney, with two brass gears on it —
  // high above the heads (nothing solid on any lane)
  function pipesMesh() {
    const s = createSoup();
    const [fw] = furnaces;
    const [ax, , az] = frame(fw.mx, fw.mz, fw.f)(0, 0, 0);
    const [bx, , bz] = SP(-stage.halfU + 0.22, 0, -(stage.halfV - 0.35));
    pipe(s, [ax, 4.6, az], [bx, 4.6, bz], 0.08, C.copper);
    for (const t of [0.33, 0.66]) {
      const x = ax + (bx - ax) * t;
      const z = az + (bz - az) * t;
      const l = Math.hypot(bx - ax, bz - az) || 1;
      gear(s, (u, y, v) => [x + (v * (bx - ax)) / l, y, z + (v * (bz - az)) / l], 0, 4.6, 0, 0.25, 9, C.brass);
    }
    parts.push(s);
  }

  // Gear Street's walls: signs, a workbench and its tools, a hung gear, crates (u out of the wall, v along it)
  function gearStreetMesh() {
    const s = createSoup();
    for (const p of gearSt) {
      const P = frame(p.mx, p.mz, p.f);
      if (p.kind === 'sign') {
        // a trade sign on the wall: a framed verdigris board, a brass gear on it, copper corners
        box(s, P, 0.02, 0.07, 2.5, 3.12, -0.62, 0.62, C.timberDark);
        box(s, P, 0.07, 0.09, 2.56, 3.06, -0.56, 0.56, C.verdigris, 0.95);
        gear(s, P, 0.1, 2.81, 0, 0.2, 10, C.brass);
        for (const v of [-0.56, 0.56]) for (const y of [2.56, 3.06]) box(s, P, 0.07, 0.1, y - 0.04, y + 0.04, v - 0.04, v + 0.04, C.copper);
      } else if (p.kind === 'bench') {
        // the workbench: a heavy top on four legs, a vise, gears and a small boiler; a board of hung tools above it
        box(s, P, 0.04, 0.74, 0.8, 0.9, -0.9, 0.9, C.timber);
        for (const [u, v] of [[0.1, -0.82], [0.1, 0.82], [0.66, -0.82], [0.66, 0.82]]) box(s, P, u - 0.05, u + 0.05, 0, 0.8, v - 0.05, v + 0.05, C.timberDark);
        box(s, P, 0.12, 0.66, 0.22, 0.26, -0.8, 0.8, C.plank, 0.9); // a shelf low between the legs
        box(s, P, 0.52, 0.7, 0.9, 1.06, 0.5, 0.74, C.iron); // the vise
        gearFlat(s, P, 0.38, 0.91, -0.45, 0.2, 10, C.brass);
        gearFlat(s, P, 0.5, 0.91, -0.05, 0.12, 8, C.copper);
        logV(s, P, 0.3, 1.08, 0.12, 0.42, 0.15, 8, C.copper);
        box(s, P, 0.02, 0.05, 1.3, 2.05, -0.8, 0.8, C.plank, 0.95); // the tool board
        for (const [v, len, hex] of [[-0.55, 0.42, C.iron], [-0.3, 0.32, C.steel], [-0.05, 0.5, C.iron], [0.25, 0.36, C.steel], [0.5, 0.28, C.iron]]) {
          box(s, P, 0.05, 0.08, 1.92 - len, 1.92, v - 0.025, v + 0.025, hex);
          box(s, P, 0.05, 0.09, 1.92 - len - 0.05, 1.92 - len + 0.04, v - 0.06, v + 0.06, hex, 0.9);
        }
        gear(s, P, 0.06, 1.62, 0.72, 0.1, 8, C.brass);
      } else if (p.kind === 'hung') {
        // an iron bracket out of the wall, a brace under it, and a brass gear hung from it, its face along the street
        pipe(s, P(0, 3.78, 0), P(0.98, 3.78, 0), 0.035, C.iron);
        pipe(s, P(0, 3.2, 0), P(0.62, 3.78, 0), 0.025, C.iron);
        for (const u of [0.5, 0.94]) box(s, P, u - 0.012, u + 0.012, 3.66, 3.78, -0.012, 0.012, C.iron);
        const Q = (a, y, b) => P(b, y, a); // (the gear's own plane is (u, y): seen from along the street)
        gear(s, Q, 0, 3.3, 0.72, 0.38, 10, C.brass);
        gear(s, Q, 0, 3.3, 0.72, 0.16, 6, C.copper, 1, 0.3);
      } else if (p.kind === 'crates') {
        // two crates on the ground and one on them; slats darker across each face
        const half = p.solid ? (p.solid.x1 - p.solid.x0) / 2 : 0.8;
        const deep = p.solid ? p.solid.z1 - p.solid.z0 : 0.8;
        const crate = (u0, u1, y0, y1, v0, v1, k) => {
          box(s, P, u0, u1, y0, y1, v0, v1, C.plank, k);
          for (const y of [y0 + (y1 - y0) * 0.3, y0 + (y1 - y0) * 0.7]) box(s, P, u1, u1 + 0.015, y - 0.03, y + 0.03, v0 + 0.02, v1 - 0.02, C.timberDark);
          box(s, P, u0 + 0.02, u1 - 0.02, y1, y1 + 0.012, (v0 + v1) / 2 - 0.03, (v0 + v1) / 2 + 0.03, C.timberDark);
        };
        crate(0.05, deep - 0.02, 0, 0.72, -half + 0.02, -0.02, 1);
        crate(0.08, deep - 0.06, 0, 0.66, 0.03, half - 0.02, 0.94);
        crate(0.14, deep - 0.18, 0.72, 1.24, -half + 0.2, 0.25, 1.04);
      }
    }
    parts.push(s);
  }

  function toMesh() {
    const origin = { ox: stage.mx, oy: 0, oz: (SQ.z0 + SQ.z1) / 2 };
    const m = new THREE.Mesh(joinSoups(parts, origin), material);
    m.position.set(origin.ox, origin.oy, origin.oz);
    m.name = 'martia-square-built';
    m.castShadow = true;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    kit.add(m);
    meshes.push(m);
    parts.length = 0;
    // the furnaces' glow (sprites, never a light): only where a canvas can be drawn
    if (typeof document !== 'undefined') {
      for (const fu of furnaces) {
        const P = frame(fu.mx, fu.mz, fu.f);
        const g = glowSprite(C.glow, 1.4, 0.55);
        const [x, y, z] = P(0.95, 0.55, 0);
        g.position.set(x, y, z);
        g.name = 'martia-square-glow';
        kit.add(g);
        glows.push(g);
      }
      paintGlow();
    }
  }
  let night = 0;
  function paintGlow() {
    for (const g of glows) g.material.opacity = 0.45 + 0.4 * night;
  }

  let furnished = false;
  return {
    furnish() {
      if (furnished) return;
      furnished = true;
      kit.soon(() => {
        stageMesh();
        benchMesh();
      });
      kit.soon(() => {
        squareMesh();
        pipesMesh();
        gearStreetMesh();
      });
      kit.soon(stallsMesh);
      kit.soon(toMesh);
    },
    setNight(k) {
      night = Math.min(1, Math.max(0, Number(k) || 0));
      paintGlow();
    },
    // (for the bench: what was built where, in MAP numbers)
    layout: { stage, bench, benches, seats, board, statue, furnaces, stalls, meshes, glows, gearStreet: gearSt },
  };
}
