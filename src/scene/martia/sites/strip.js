import * as THREE from 'three';
import { createSoup, joinSoups, PALETTE, lotSide } from '../faces.js';
import { shopSigns } from '../shopSigns.js';
import { DATA } from '../../../martia/data/stalls.js';

// THE STRIP'S SITE — what STANDS STILL on the Strip, at Gate Square, at Clock Square and at the North Gate's guard
// post. Owner: STRIP (the strip builder). LAZY: part of the one Martia chunk (city.js SITE_TABLE row `strip`, its
// ground plan.SITES.gateSquare, .strip, .clockSquare and .northAvenue).
//
//   buildStrip(kit, plan) → { furnish(), setNight(k) }
//
// EVERY kit write is made here, in buildStrip, before it returns (the city copies a kit's stores once):
//   colliders  one solid rect a Strip stall (its whole pitch, plan.STALLS: the holder stands inside it, behind his
//              counter), and in the squares only inside plan.SITES.<square>.keep: the two sentry boxes, the city map
//              board, the deed board, the trough, the hitching rail and its barrels and crate (Gate Square); the
//              clock tower, the fountain's basin, four benches, the second map board and two stalls standing still
//              on the keep's east and west edges (Clock Square); a small sentry box each side of the North Gate
//              (plan.SITES.northAvenue.keep). One sight box: the tower.
//   spots      district 'stalls' — stall0…stall23 (a food stall 'buy', a goods stall 'talk'); guard-south-w,
//              guard-south-e, guard-north-w, guard-north-e ('talk'); city-map and city-map-clock (the city map
//              boards, 'board'); city-board (the deed board, 'board': it opens the journal on its Deeds page,
//              RULINGS R1 — never the id `board`); bench-s, bench-e, bench-w, bench-n ('sit', each with its seat:
//              the spot's point is the seat's clear stand point, the seat's top is SEAT_H 0.46).
//   places     (MAP numbers given; the kit stores them in the WORLD, carrying the other fields across)
//              'stalls'  [{ id, kind, ware, x, z, facing, awning: [hex, hex] }]  a Strip stall, facing the street;
//                        its let-down awning hangs from its hinge (DATA.awning.hinge high, 1.2 out along `facing`
//                        from x, z, 1.5 each way across) and its lantern at its front corner (stalls.js builds both)
//              'holders' [{ id, x, z, facing }]  where each stall's holder stands, behind the counter (id = stall id)
//              'guards'  [{ id, gate, x, z, facing }]  south-w, south-e (inside Gate Square's keeps, either side of
//                        the South Gate's passage), north-w, north-e (inside North Avenue's keeps)
//              'clock'   { x, z, facing, dial, gears, jack, gong }  the tower; dial / gears / jack / gong are numbers
//                        in the TOWER'S OWN frame (u along its facing — toward the Strip — v along (cos f, −sin f),
//                        y up), the same in the map and the world: stalls.js builds the hands, the turning gears
//                        and the jack there (RULINGS R21: what moves is the district's; this tower has none of it)
//   marks      gate (Gate Square, looking up the Strip), clock (Clock Square, before the fountain), north (the North
//              Gate's post): where the test world's `strip go` sets him.
// furnish() makes the meshes only: four draws (the counter lettering in one atlas and the following three) — 'martia-strip-built' (the Strip's stalls and bunting, Gate Square,
// Clock Square's fountain, benches and map board and the North Gate's post in the city's stone-and-timber material,
// written over three pieces of the handle's queue (kit.soon) and joined in a fourth), 'martia-strip-clock' (the
// clock tower and Clock Square's two still stalls, in the same material: made in the third piece, its bounds hold
// the square's north half alone, so it is drawn only where that is in view — RULINGS R37: in the built mesh the
// still stalls were drawn at the Strip's north end looking south, the square behind the eye, and put the city's
// own share there over its 85,000; the price, one draw more in the views that see the tower) and
// 'martia-strip-dials' (the four clock dials, in a material of their own). setNight(k) warms the dials (they read
// as lit from behind); no light is ever added. The site reads no clock, no `quiet` and no save, and makes no
// people.
//
// CLOCK SQUARE AT NOON (review finding 5-6, RULINGS R43): the square's north half was bare paving under blank gable
// ends. So two stalls stand still on the keep's edges (a fruit seller's and a potter's: no holder, no spot, no place
// — the district's stalls are the Strip's), and every bare side wall of a house that faces the square (within
// GABLE_REACH of it: clockGables below) wears windows in its own house's look. The CITY writes those (city.js, with
// the house's own windows, faces.js writeSideWindows): their frames in the block's fabric, their glass in the
// district's panes, lit at night as the rest — no draw of their own. (Their glass in this site's dials mesh, the
// first way, stretched that small mesh's bounds over the whole square: one more draw in six views of fourteen.)
//
// The frame: a thing built "facing f" (map) has its own u along (sin f, cos f) and v along (cos f, −sin f); the
// city's root turns the map into the world, so the same (u, v) numbers hold in both (stalls.js uses them so).

const GABLE_REACH = 12; // a bare side wall whose line, carried out this far, reaches Clock Square wears windows (5-6)
const SEAT_H = 0.46; // RULINGS R26: the top of every seat in Martia (roomkit.js, townfolk.js, martia.js keep twins)
const EAST = Math.PI / 2;
const WEST = -Math.PI / 2;
const NORTH = Math.PI;
const SOUTH = 0;

// the stall's shape (its pitch is plan.STALLS' w 3 along the curb by d 2.4 across: u from -1.2 to 1.2, v ±1.5)
const ST = { front: 1.2, back: -1.2, side: 1.5, counterU0: 0.55, counterU1: 1.15, counterTop: 1.0, shelfU0: -1.15, shelfU1: -0.82, holderU: -0.38, spotU: 1.75, roofBack: 2.78 };

// colors that are not stone (stone is PALETTE's alone: RULINGS R36)
const C = {
  canvas: PALETTE.canvas,
  wood: 0x8a6a48,
  woodDark: PALETTE.timberDark,
  timber: PALETTE.timber,
  iron: PALETTE.iron,
  brass: PALETTE.brass,
  copper: PALETTE.copper,
  water: 0x4f86a0,
  stream: 0x9fcfe2,
  ice: 0xdde9ef,
  parchment: 0xe7dcb9,
  ink: 0x3b3226,
  red: 0xb7302b,
  crust: 0xc8893a,
  bread: 0xd39a52,
  cheese: 0xe0b842,
  meat: 0x8a3a2a,
  fish: 0x8aa4b8,
  apple: 0xb8352e,
  pear: 0xb9b24a,
  plum: 0x5a2d5e,
  coals: 0xd8642a,
  parsnip: 0xe3d3a8, // (a pale cream root)
  rope: 0xc8a86a,
  straw: 0xc9a65a,
  leather: 0x7a4a2a,
  dial: 0xf3ecd8,
  sack: 0xb59a6a,
};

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
// a cone (or a pyramid, n = 4) from a ring at y0 to a point at y1
function cone(s, P, u, v, r, y0, y1, n, hex, k = 1, turn = 0) {
  const at = (i) => P(u + r * Math.cos(turn + (i / n) * Math.PI * 2), y0, v + r * Math.sin(turn + (i / n) * Math.PI * 2));
  for (let i = 0; i < n; i++) s.tri(at(i), at(i + 1), P(u, y1, v), hex, k * (0.9 + 0.1 * (i % 2)));
}
// a lying cylinder along v (a loaf, a bolt of cloth, a log), with its two ends
function log(s, P, u, y, v, r, len, n, hex, k = 1) {
  const at = (i, w) => P(u + r * Math.cos((i / n) * Math.PI * 2), y + r * Math.sin((i / n) * Math.PI * 2), w);
  const a = v - len / 2;
  const b = v + len / 2;
  for (let i = 0; i < n; i++) {
    s.quad(at(i, a), at(i + 1, a), at(i + 1, b), at(i, b), hex, k * (0.85 + 0.15 * Math.sin((i / n) * Math.PI * 2)));
    s.tri(P(u, y, a), at(i, a), at(i + 1, a), hex, k * 0.9);
    s.tri(P(u, y, b), at(i, b), at(i + 1, b), hex, k * 0.9);
  }
}
// a small round thing (an apple, a roll, a head): two cones of six about its middle
function ball(s, P, u, y, v, r, hex, k = 1) {
  const n = 6;
  const at = (i) => P(u + r * Math.cos((i / n) * Math.PI * 2), y, v + r * Math.sin((i / n) * Math.PI * 2));
  for (let i = 0; i < n; i++) {
    s.tri(at(i), at(i + 1), P(u, y + r, v), hex, k * 1.05);
    s.tri(at(i), at(i + 1), P(u, y - r * 0.8, v), hex, k * 0.85);
  }
}
// a flat polygon of n sides upright in a frame's (v, y) plane at depth u (a dial, a gong, a gear's face)
function disc(s, P, u, y, v, r, n, hex, k = 1) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const b = ((i + 1) / n) * Math.PI * 2;
    s.tri(P(u, y, v), P(u, y + r * Math.cos(a), v + r * Math.sin(a)), P(u, y + r * Math.cos(b), v + r * Math.sin(b)), hex, k);
  }
}
// a flat quad upright in the (v, y) plane at depth u
function face(s, P, u, y0, y1, v0, v1, hex, k = 1) {
  s.quad(P(u, y0, v0), P(u, y0, v1), P(u, y1, v1), P(u, y1, v0), hex, k);
}

// ---------------------------------------------------------------------------------------------- the stall's goods
// what is heaped on a stall's counter (u 0.55…1.15, top 1.0) and its back shelf (u −1.15…−0.82, boards at 0.62, 1.2)
function goods(s, P, ware, rng) {
  const top = ST.counterTop + 0.04;
  const cu = (ST.counterU0 + ST.counterU1) / 2;
  const shelf = [0.66, 1.24];
  const su = (ST.shelfU0 + ST.shelfU1) / 2;
  const jit = () => (rng() - 0.5) * 0.06;
  const along = (n, from = -1.2, to = 1.2) => Array.from({ length: n }, (_, i) => from + ((i + 0.5) / n) * (to - from));
  const pick = (list) => list[Math.floor(rng() * list.length) % list.length];
  switch (ware) {
    case 'bread':
      for (const v of along(5)) log(s, P, cu + jit(), top + 0.09, v, 0.1, 0.36, 6, C.bread);
      for (const y of shelf) for (const v of along(7)) ball(s, P, su, y + 0.07, v, 0.08, C.crust);
      break;
    case 'pies':
      for (const v of along(4)) {
        cyl(s, P, cu, v, 0.2, top, top + 0.08, 8, C.crust);
        cyl(s, P, cu, v, 0.07, top + 0.08, top + 0.1, 5, C.bread);
      }
      for (const y of shelf) for (const v of along(5)) cyl(s, P, su, v, 0.15, y, y + 0.07, 7, C.crust);
      break;
    case 'sausages': {
      // a pole at the counter's end, a bar along it, sausages hanging in a row
      box(s, P, cu - 0.04, cu + 0.04, top, 2.1, 1.3, 1.38, C.timber);
      box(s, P, cu - 0.03, cu + 0.03, 2.04, 2.1, -1.3, 1.38, C.timber);
      for (const v of along(11, -1.15, 1.2)) box(s, P, cu - 0.035, cu + 0.035, 1.55 + rng() * 0.15, 2.04, v - 0.035, v + 0.035, C.meat);
      cyl(s, P, cu, -0.9, 0.22, top, top + 0.08, 8, C.iron); // the grill's pan
      break;
    }
    case 'cheese':
      for (const v of along(3)) {
        cyl(s, P, cu, v, 0.22, top, top + 0.14, 9, C.cheese);
        cyl(s, P, cu, v, 0.18, top + 0.14, top + 0.27, 9, C.cheese, 0.95);
      }
      for (const y of shelf) for (const v of along(4)) cyl(s, P, su, v, 0.14, y, y + 0.16, 8, C.cheese, 0.9);
      for (const v of along(4)) ball(s, P, cu + 0.18, top + 0.06, v + 0.2, 0.06, C.apple);
      break;
    case 'fish':
      box(s, P, ST.counterU0, ST.counterU1, top, top + 0.06, -1.3, 1.3, C.ice);
      for (const v of along(8)) {
        const a = P(cu - 0.22, top + 0.09, v);
        const b = P(cu, top + 0.13, v + 0.06);
        const c = P(cu + 0.22, top + 0.09, v);
        const d = P(cu, top + 0.07, v - 0.06);
        s.quad(a, b, c, d, C.fish);
        s.tri(c, P(cu+0.28, top+0.11, v+0.065), P(cu+0.28, top+0.09, v-0.065), 0x546f7e);
        s.tri(a, P(cu-0.13, top+0.065, v), d, 0xcbd8dc);
        s.tri(c, P(cu-0.13, top+0.065, v), d, 0xb2ced8);
      }
      for (const y of shelf) for (const v of along(3)) box(s, P, ST.shelfU0, ST.shelfU1, y, y + 0.18, v - 0.3, v + 0.3, C.wood);
      break;
    case 'soup':
    case 'stew':
      for (const v of along(2)) {
        cyl(s, P, cu, v * 0.8, 0.26, top, top + 0.3, 10, C.iron);
        cyl(s, P, cu, v * 0.8, 0.22, top + 0.3, top + 0.31, 10, ware === 'soup' ? 0xa8a24a : 0x7a4a2a);
        // One cook keeps a copper ladle in the stew. The other rests a
        // long pale wooden spoon against the rim of the soup pot.
        const vs = v * 0.8, metal = ware === 'stew' ? C.copper : C.rope;
        const a = vs + 0.11, b = vs + (ware === 'stew' ? 0.31 : 0.25);
        s.quad(P(cu, top+0.29, a), P(cu, top+0.29, a+0.04), P(cu, top+0.62, b+0.04), P(cu, top+0.62, b), metal);
        for (const dir of [-1, 1]) {
          const edge = vs + dir * 0.27;
          box(s, P, cu-0.075, cu+0.075, top+0.22, top+0.25, edge-0.055, edge+0.055, C.iron);
        }
        for (let j = 0; j < 5; j++) {
          const x = cu + 0.11 * Math.cos(j * 1.5), z = vs + 0.12 * Math.sin(j * 1.5);
          s.quad(P(x-0.025, top+0.315, z), P(x, top+0.32, z-0.02), P(x+0.035, top+0.315, z), P(x, top+0.315, z+0.04), j % 2 ? 0xe8bf60 : PALETTE.leaf);
        }
      }
      for (const y of shelf) for (const v of along(6)) cyl(s, P, su, v, 0.08, y, y + 0.09, 6, 0xd9d2c2);
      break;
    case 'fruit':
      for (const [i, v] of along(3).entries()) {
        box(s, P, ST.counterU0, ST.counterU1, top - 0.04, top + 0.12, v - 0.36, v + 0.36, C.wood);
        const hex = [C.apple, C.pear, C.plum][i];
        for (let j = 0; j < 6; j++) ball(s, P, cu + (j % 2 ? 0.13 : -0.13), top + 0.17, v - 0.24 + (j >> 1) * 0.24, 0.075, hex);
      }
      for (const y of shelf) for (const v of along(3)) box(s, P, ST.shelfU0, ST.shelfU1, y, y + 0.22, v - 0.34, v + 0.34, C.wood, 0.9);
      break;
    case 'nuts':
      cyl(s, P, cu, -0.6, 0.27, top, top + 0.2, 8, C.iron);
      cyl(s, P, cu, -0.6, 0.22, top + 0.2, top + 0.22, 8, C.coals);
      for (const v of along(3, 0.1, 1.3)) cone(s, P, cu, v, 0.12, top, top + 0.3, 6, C.sack);
      for (const y of shelf) for (const v of along(3)) cyl(s, P, su, v, 0.14, y, y + 0.28, 6, C.sack);
      break;
    case 'cakes':
    case 'griddle':
      if (ware === 'griddle') box(s, P, ST.counterU0, ST.counterU1, top, top + 0.05, -1.25, 0.2, C.iron);
      for (const v of along(ware === 'griddle' ? 3 : 5, ware === 'griddle' ? -1.15 : -1.2, ware === 'griddle' ? 0.1 : 1.2)) {
        cyl(s, P, cu, v, 0.13, top + (ware === 'griddle' ? 0.05 : 0), top + 0.09, 8, C.bread);
        if (ware === 'cakes') cyl(s, P, cu, v, 0.11, top + 0.09, top + 0.17, 8, C.crust);
      }
      if (ware === 'griddle') for (const v of along(3, 0.3, 1.2)) cyl(s, P, cu, v, 0.13, top, top + 0.2, 8, C.bread, 0.95);
      for (const y of shelf) for (const v of along(6)) cyl(s, P, su, v, 0.1, y, y + 0.08, 7, C.crust);
      break;
    case 'sweets':
      for (const v of along(8)) cyl(s, P, cu + jit(), v, 0.07, top, top + 0.18, 6, pick([0xe27a9a, 0xe8c040, 0x6f9a3a, 0xb8352e, 0x7a3a8c]), 1);
      for (const y of shelf) for (const v of along(7)) cyl(s, P, su, v, 0.08, y, y + 0.2, 6, 0xd9d2c2, 1.05);
      break;
    case 'skewers':
      box(s, P, ST.counterU0, ST.counterU1, top, top + 0.16, -1.25, 0.6, C.iron);
      box(s, P, ST.counterU0 + 0.03, ST.counterU1 - 0.03, top + 0.16, top + 0.17, -1.22, 0.57, C.coals);
      for (const v of along(7, -1.15, 0.5)) box(s, P, ST.counterU0 + 0.02, ST.counterU1 - 0.02, top + 0.2, top + 0.25, v - 0.035, v + 0.035, C.meat);
      for (const y of shelf) for (const v of along(3)) cyl(s, P, su, v, 0.13, y, y + 0.32, 7, C.sack);
      break;
    case 'dumplings':
      for (const v of along(3)) for (let k = 0; k < 3; k++) cyl(s, P, cu, v, 0.22, top + k * 0.1, top + k * 0.1 + 0.09, 9, C.straw, 1 - k * 0.04);
      for (const y of shelf) for (const v of along(5)) ball(s, P, su, y + 0.07, v, 0.08, 0xefe6d2);
      break;
    case 'parsnips':
      for (const v of along(2)) {
        cyl(s, P, cu, v * 0.7, 0.26, top, top + 0.2, 8, C.straw);
        for (let j = 0; j < 5; j++) log(s, P, cu - 0.12 + (j % 3) * 0.12, top + 0.24 + (j > 2 ? 0.08 : 0), v * 0.7, 0.05, 0.28, 5, C.parsnip);
      }
      for (const y of shelf) for (const v of along(3)) cyl(s, P, su, v, 0.14, y, y + 0.3, 6, C.sack);
      break;
    case 'fritters':
      box(s, P, ST.counterU0, ST.counterU1, top, top + 0.03, -1.2, 1.2, C.wood);
      for (const v of along(9)) for (let j = 0; j < 2; j++) ball(s, P, cu - 0.13 + j * 0.26, top + 0.1, v, 0.075, C.crust);
      for (const y of shelf) for (const v of along(5)) ball(s, P, su, y + 0.08, v, 0.09, 0xb8a040);
      break;
    case 'tools':
      for (const v of along(4)) {
        box(s, P, cu - 0.02, cu + 0.02, top, top + 0.03, v - 0.18, v + 0.18, C.wood);
        box(s, P, cu - 0.05, cu + 0.05, top, top + 0.06, v + 0.12, v + 0.2, C.iron);
      }
      // The smith's saw blades hang by their oiled wooden handles.
      for (const v of along(3)) {
        const u = ST.shelfU0 - 0.025;
        box(s, P, u-0.03, u+0.03, 1.72, 1.85, v-0.12, v+0.12, C.wood);
        s.quad(P(u, 1.73, v-0.07), P(u, 1.73, v+0.07), P(u, 1.26, v+0.02), P(u, 1.26, v-0.07), PALETTE.steel);
        for (let i = 0; i < 8; i++) {
          const y = 1.26 + i * 0.056;
          s.tri(P(u, y, v-0.07), P(u, y+0.045, v-0.07), P(u, y, v-0.1), PALETTE.steel);
        }
      }
      for (const v of along(5)) box(s, P, ST.shelfU0, ST.shelfU1, 0.66, 0.74, v - 0.15, v + 0.15, C.iron);
      break;
    case 'lamps':
      for (const v of along(5)) {
        box(s, P, cu - 0.09, cu + 0.09, top, top + 0.22, v - 0.09, v + 0.09, C.brass);
        cone(s, P, cu, v, 0.12, top + 0.22, top + 0.33, 4, C.iron, 1, Math.PI / 4);
        face(s, P, cu + 0.095, top + 0.035, top + 0.19, v - 0.06, v + 0.06, C.ink);
        face(s, P, cu + 0.1, top + 0.047, top + 0.18, v - 0.047, v + 0.047, 0xffe2a2);
        disc(s, P, cu, top + 0.34, v, 0.036, 6, C.brass);
      }
      for (const y of shelf) for (const v of along(5)) box(s, P, su - 0.08, su + 0.08, y, y + 0.2, v - 0.08, v + 0.08, pick([C.brass, PALETTE.steel, C.copper]));
      break;
    case 'rope':
      for (const v of along(4)) for (let k = 0; k < 3; k++) cyl(s, P, cu, v, 0.2 - k * 0.03, top + k * 0.06, top + k * 0.06 + 0.06, 9, C.rope, 1 - k * 0.05);
      for (const y of shelf) for (const v of along(4)) cyl(s, P, su, v, 0.14, y, y + 0.14, 8, C.rope, 0.9);
      break;
    case 'baskets':
      for (const v of along(3)) {
        cyl(s, P, cu, v, 0.24, top, top + 0.26, 8, C.straw);
        cyl(s, P, cu, v, 0.2, top + 0.26, top + 0.27, 8, C.woodDark);
        const hoop = (j, r) => P(cu, top + 0.26 + r * Math.sin(j * Math.PI / 10), v + r * Math.cos(j * Math.PI / 10));
        for (let j = 0; j < 10; j++) s.quad(hoop(j, 0.2), hoop(j, 0.23), hoop(j+1, 0.23), hoop(j+1, 0.2), C.straw, j % 2 ? 0.86 : 1);
      }
      for (const y of shelf) for (const v of along(4)) cyl(s, P, su, v, 0.15, y, y + 0.22, 7, C.straw, 0.92);
      break;
    case 'cloth':
      for (const v of along(4)) log(s, P, cu, top + 0.1, v, 0.1, 0.5, 6, pick(PALETTE.goods));
      for (const y of shelf) for (const v of along(5)) log(s, P, su, y + 0.1, v, 0.1, 0.42, 6, pick([...PALETTE.goods, ...PALETTE.awnings]));
      break;
    case 'pots':
      for (const v of along(4)) {
        cyl(s, P, cu, v, 0.18, top, top + 0.22, 8, rng() < 0.5 ? C.copper : C.iron);
        box(s, P, cu - 0.02, cu + 0.02, top + 0.16, top + 0.2, v + 0.18, v + 0.34, C.iron);
      }
      for (const y of shelf) for (const v of along(4)) cyl(s, P, su, v, 0.13, y, y + 0.16, 8, C.copper, 0.9);
      break;
    case 'brooms':
      for (const v of along(5)) {
        box(s, P, cu - 0.02, cu + 0.02, top, top + 1.0, v - 0.02, v + 0.02, C.wood);
        cone(s, P, cu, v, 0.11, top + 0.35, top, 6, C.straw);
      }
      for (const y of shelf) for (const v of along(5)) box(s, P, ST.shelfU0, ST.shelfU1, y, y + 0.06, v - 0.12, v + 0.12, C.woodDark);
      break;
    case 'leather':
      for (const v of along(4)) box(s, P, ST.counterU0 + 0.05, ST.counterU1 - 0.05, top, top + 0.05, v - 0.18, v + 0.18, C.leather, 0.9 + rng() * 0.2);
      box(s, P, ST.shelfU0-0.05, ST.shelfU0+0.05, 1.91, 1.96, -1.13, 1.13, C.timber);
      for (const [i,v] of along(6).entries()) {
        face(s, P, ST.shelfU0 - 0.02, 1.29 + 0.06 * (i % 3), 1.95, v - 0.03, v + 0.03, i % 2 ? C.woodDark : C.leather);
        face(s, P, ST.shelfU0 - 0.04, 1.42, 1.48, v - 0.04, v + 0.04, C.brass);
      }
      for (const v of along(4)) box(s, P, ST.shelfU0, ST.shelfU1, 0.66, 0.8, v - 0.14, v + 0.14, C.leather, 0.8);
      break;
    default:
      for (const v of along(3)) box(s, P, ST.counterU0, ST.counterU1, top, top + 0.2, v - 0.3, v + 0.3, C.wood);
  }
}

// Distinctive dye, lining and cut for each trader. The movable flap uses
// the same two dyes as the roof. A point, a scallop, a notch or a flat hem
// hangs under the counter, clear of the flap and the lantern.
const CANVAS = {
  tools:    [0x364450, 0xb7915d, 'flat'],
  lamps:    [0x333357, 0xe9bf6e, 'point'],
  rope:     [0x497365, 0xd6be89, 'notch'],
  baskets:  [0x976629, 0xe2c77c, 'round'],
  sweets:   [0x993753, 0xf4cdbe, 'round'],
  nuts:     [0x84382c, 0xce8c57, 'flat'],
  cakes:    [0xb77915, 0xffe9b9, 'point'],
  soup:     [0x3e6c37, 0xe6e4b7, 'round'],
  skewers:  [0xa83521, 0xe09c54, 'notch'],
  dumplings: [0x45677f, 0xece9d5, 'round'],
  fish:     [0x1f5e7f, 0x9dc7c9, 'notch'],
  pies:     [0x772f26, 0xfae1b7, 'round'],
  sausages: [0x9b432c, 0xdaba89, 'point'],
  cheese:   [0xd49825, 0xffe5a3, 'flat'],
  griddle:  [0x5b5477, 0xe5c290, 'notch'],
  parsnips: [0x556e3b, 0xc3bc71, 'point'],
  fritters: [0x783841, 0xd6896d, 'notch'],
  fruit:    [0x285f48, 0xd0dca3, 'round'],
  stew:     [0x653525, 0xd69f68, 'notch'],
  bread:    [0xb46b2a, 0xf4deae, 'round'],
  cloth:    [0x5d315c, 0xb5899f, 'point'],
  pots:     [0x275a5c, 0xb9734e, 'flat'],
  brooms:   [0x786133, 0xc3c286, 'notch'],
  leather:  [0x522e2b, 0xc38957, 'flat'],
};

// one stall of the Strip: counter, back shelf, posts, the fixed striped roof (the flap that is let down is stalls.js's)
function writeStall(s, st, awning, rng) {
  const P = frame(st.mx, st.mz, st.facingMap);
  const [a, b] = awning;
  const cut = st.cut ?? 'flat';
  // the counter, its top, and a valance of the awning's color hung on its front
  box(s, P, ST.counterU0, ST.counterU1, 0, ST.counterTop, -1.42, 1.42, C.wood);
  box(s, P, ST.counterU0 - 0.04, ST.counterU1 + 0.06, ST.counterTop, ST.counterTop + 0.04, -1.48, 1.48, C.timber);
  const cloth = (v, y) => P(ST.counterU1 + 0.02, y, v);
  const panels = cut === 'notch' ? 4 : cut === 'round' ? 8 : 6;
  for (let i = 0; i < panels; i++) {
    const lo = -1.42 + (2.84 * i) / panels, hi = -1.42 + (2.84 * (i + 1)) / panels;
    const mid = (lo + hi) / 2, color = i % 2 ? b : a;
    face(s, P, ST.counterU1 + 0.02, 0.46, 0.99, lo, hi, color);
    const left = cloth(lo, 0.46), right = cloth(hi, 0.46);
    if (cut === 'point') s.tri(left, cloth(mid, 0.28), right, color);
    if (cut === 'round') s.quad(left, cloth(mid - 0.09, 0.35), cloth(mid + 0.09, 0.35), right, color);
    if (cut === 'notch') {
      s.tri(left, cloth(lo, 0.27), cloth(mid, 0.46), color);
      s.tri(cloth(mid, 0.46), cloth(hi, 0.27), right, color);
    }
  }
  // the back shelf (two boards on its frame)
  box(s, P, ST.shelfU0, ST.shelfU1, 0, 0.12, -1.42, 1.42, C.woodDark);
  for (const y of [0.6, 1.18]) box(s, P, ST.shelfU0, ST.shelfU1, y, y + 0.05, -1.42, 1.42, C.wood);
  // four posts: the front ones up to the hinge, the back ones higher (the roof falls toward the street)
  for (const v of [-1.44, 1.44]) {
    box(s, P, 1.12, 1.2, 0, DATA.awning.hinge, v - 0.04, v + 0.04, C.timber);
    box(s, P, -1.2, -1.12, 0, ST.roofBack, v - 0.04, v + 0.04, C.timber);
  }
  // the roof: stripes across, from the back (high) to the hinge (the flap hangs on from there)
  const n = 6;
  for (let i = 0; i < n; i++) {
    const v0 = -ST.side + (i / n) * 2 * ST.side;
    const v1 = -ST.side + ((i + 1) / n) * 2 * ST.side;
    s.quad(P(-1.26, ST.roofBack, v0), P(ST.front, DATA.awning.hinge, v0), P(ST.front, DATA.awning.hinge, v1), P(-1.26, ST.roofBack, v1), i % 2 ? b : a);
  }
  // The top rail carries the rear display of saws or belts.
  if (st.ware === 'tools' || st.ware === 'leather') box(s, P, -1.19, -1.11, 1.83, 1.91, -1.42, 1.42, C.timber);
  // a crate or a barrel at the back corner
  if (rng() < 0.5) cyl(s, P, -0.98, 1.23, 0.24, 0, 0.66, 8, C.wood, 0.9);
  else box(s, P, -1.16, -0.7, 0, 0.42, 0.98, 1.44, C.wood, 0.85);
}

// bunting across the street between two stalls facing each other: poles at their back corners, a sagging string,
// pennants of plain shapes (a triangle, a chevron, bars, a gear) — never a cross. Its lowest pennant hangs at 5.2,
// over the follow camera's eye (3.9 at its rest, 5.1 drawn back to 9: camera.js): at 4.4 every line of it swept
// through the view as he walked the Strip, and filled it with dark cloth at night (the district join, R37's look)
function writeBunting(s, z, rng) {
  const X = 5.62;
  const top = 6.2;
  const sag = 0.55;
  const yAt = (x) => top - sag * (1 - (x / X) ** 2);
  for (const x of [-X, X]) {
    const P = frame(x, z, 0);
    box(s, P, -0.04, 0.04, 0, top + 0.12, -0.04, 0.04, C.timber);
  }
  const P = frame(0, z, 0); // u along z, v along x
  // the string, as short thin strips
  for (let x = -X; x < X - 1e-6; x += 0.8) {
    const x1 = Math.min(X, x + 0.8);
    s.quad(P(0, yAt(x), x), P(0, yAt(x1), x1), P(0, yAt(x1) - 0.025, x1), P(0, yAt(x) - 0.025, x), C.woodDark);
  }
  const colors = PALETTE.awnings;
  let i = Math.floor(rng() * colors.length);
  for (let x = -X + 0.45; x < X - 0.3; x += 0.62) {
    const c1 = colors[i++ % colors.length];
    const c2 = colors[(i + 2) % colors.length];
    const l = x - 0.17;
    const r = x + 0.17;
    const yl = yAt(l);
    const yr = yAt(r);
    const kind = Math.floor(rng() * 4);
    if (kind === 0) s.tri(P(0, yl, l), P(0, yr, r), P(0, yAt(x) - 0.44, x), c1);
    else if (kind === 1) {
      // a chevron: the pennant in two colors, a band across its middle
      s.quad(P(0, yl, l), P(0, yr, r), P(0, yr - 0.15, r - 0.06), P(0, yl - 0.15, l + 0.06), c1);
      s.quad(P(0, yl - 0.15, l + 0.06), P(0, yr - 0.15, r - 0.06), P(0, yr - 0.25, r - 0.1), P(0, yl - 0.25, l + 0.1), PALETTE.charges[1]);
      s.tri(P(0, yl - 0.25, l + 0.1), P(0, yr - 0.25, r - 0.1), P(0, yAt(x) - 0.44, x), c1);
    } else if (kind === 2) {
      // bars: a small square flag in three bands
      for (let j = 0; j < 3; j++) s.quad(P(0, yl - j * 0.12, l), P(0, yr - j * 0.12, r), P(0, yr - (j + 1) * 0.12, r), P(0, yl - (j + 1) * 0.12, l), j === 1 ? c2 : c1);
    } else {
      // a gear on a square flag (on both its faces): EIGHT teeth — a disc with four knobs at its quarters would
      // read as a wheel cross (DESIGN §9, R35's care), so the cog has eight
      s.quad(P(0, yl, l), P(0, yr, r), P(0, yr - 0.36, r), P(0, yl - 0.36, l), c1);
      for (const u of [-0.012, 0.012]) {
        disc(s, P, u, (yl + yr) / 2 - 0.18, x, 0.1, 8, C.brass);
        for (let t = 0; t < 8; t++) {
          const a0 = (t / 8) * Math.PI * 2;
          const yc = (yl + yr) / 2 - 0.18;
          s.quad(P(u, yc + 0.1 * Math.cos(a0 - 0.2), x + 0.1 * Math.sin(a0 - 0.2)), P(u, yc + 0.135 * Math.cos(a0 - 0.15), x + 0.135 * Math.sin(a0 - 0.15)), P(u, yc + 0.135 * Math.cos(a0 + 0.15), x + 0.135 * Math.sin(a0 + 0.15)), P(u, yc + 0.1 * Math.cos(a0 + 0.2), x + 0.1 * Math.sin(a0 + 0.2)), C.brass);
        }
      }
    }
  }
}

// a board on two posts under a little roof, facing f (the reader stands before it along its facing)
function writeBoardFrame(s, P) {
  for (const v of [-1.06, 1.06]) box(s, P, -0.06, 0.06, 0, 2.5, v - 0.06, v + 0.06, C.timber);
  box(s, P, -0.04, 0.02, 0.92, 2.32, -1.02, 1.02, C.woodDark);
  // the little roof
  s.quad(P(-0.3, 2.55, -1.2), P(0.32, 2.42, -1.2), P(0.32, 2.42, 1.2), P(-0.3, 2.55, 1.2), PALETTE.roof);
  s.quad(P(-0.3, 2.55, -1.2), P(-0.42, 2.44, -1.2), P(-0.42, 2.44, 1.2), P(-0.3, 2.55, 1.2), PALETTE.roof, 0.9);
}
// the city's plan drawn on a board's face (north up): the wall, the Strip, the squares, the racecourse, the bar,
// and a red mark where the reader stands
function writeMiniPlan(s, P, plan, here) {
  const u = 0.035;
  face(s, P, 0.025, 0.98, 2.26, -0.98, 0.98, C.parchment);
  const { CITY } = plan;
  const sc = Math.min(1.84 / (CITY.x1 - CITY.x0), 1.18 / (CITY.z1 - CITY.z0));
  const cx = (CITY.x0 + CITY.x1) / 2;
  const cz = (CITY.z0 + CITY.z1) / 2;
  const yc = 1.62;
  const rect = (r, hex, uu = u) => face(s, P, uu, yc - (r.z1 - cz) * sc, yc - (r.z0 - cz) * sc, (r.x0 - cx) * sc, (r.x1 - cx) * sc, hex);
  // the wall, as four thin strips
  const t = 2.4;
  rect({ x0: CITY.x0, x1: CITY.x1, z0: CITY.z0, z1: CITY.z0 + t }, PALETTE.rampartDark);
  rect({ x0: CITY.x0, x1: CITY.x1, z0: CITY.z1 - t, z1: CITY.z1 }, PALETTE.rampartDark);
  rect({ x0: CITY.x0, x1: CITY.x0 + t, z0: CITY.z0, z1: CITY.z1 }, PALETTE.rampartDark);
  rect({ x0: CITY.x1 - t, x1: CITY.x1, z0: CITY.z0, z1: CITY.z1 }, PALETTE.rampartDark);
  const S = plan.SITES;
  for (const id of ['gateSquare', 'strip', 'clockSquare', 'northAvenue', 'gearStreet', 'artificersSquare']) if (S[id]) rect(S[id], PALETTE.pavingDark);
  if (S.racecourse) rect(S.racecourse, 0x6f9a3a);
  for (const id of ['bar', 'smithy', 'r1', 'r2', 'r3', 'r4']) if (S[id]) rect(S[id], PALETTE.awnings[['bar', 'smithy', 'r1', 'r2', 'r3', 'r4'].indexOf(id) % PALETTE.awnings.length]);
  if (S.garden) rect(S.garden, PALETTE.leaf);
  rect({ x0: here.mx - 4, x1: here.mx + 4, z0: here.mz - 4, z1: here.mz + 4 }, C.red, u + 0.005);
}

// ---------------------------------------------------------------------------------------------- the build
export function buildStrip(kit, plan) {
  const S = plan.SITES;
  const D = DATA;

  // ----- the Strip's stalls: one solid rect a pitch, a spot before its counter, its places -----
  const stalls = plan.STALLS.filter((s) => s.kind === 'food' || s.kind === 'goods').filter((s) => D.stalls[s.id]);
  const rows = stalls.map((s) => {
    const facingMap = s.face === 'e' ? EAST : s.face === 'w' ? WEST : s.face === 'n' ? NORTH : SOUTH;
    const [a, b, cut] = CANVAS[D.stalls[s.id].ware];
    return { ...s, facingMap, awning: [a, b], cut, ware: D.stalls[s.id].ware };
  });
  for (const s of rows) {
    const across = s.face === 'e' || s.face === 'w';
    kit.rect(s.mx, s.mz, across ? s.d / 2 : s.w / 2, across ? s.w / 2 : s.d / 2);
    const P = frame(s.mx, s.mz, s.facingMap);
    const [x, , z] = P(ST.spotU, 0, 0);
    const row = D.stalls[s.id];
    kit.spot({ id: s.id, kind: s.kind === 'food' ? 'buy' : 'talk', district: 'stalls', mx: x, mz: z, radius: D.radius.stall, label: row.label, data: { stall: s.id, kind: s.kind } });
  }
  kit.place(
    'stalls',
    rows.map((s) => ({ id: s.id, kind: s.kind, ware: D.stalls[s.id].ware, mx: s.mx, mz: s.mz, facingMap: s.facingMap, awning: s.awning })),
  );
  kit.place(
    'holders',
    rows.map((s) => {
      const [x, , z] = frame(s.mx, s.mz, s.facingMap)(ST.holderU, 0, 0);
      return { id: s.id, mx: x, mz: z, facingMap: s.facingMap };
    }),
  );
  // bunting where two stalls face each other across the street
  const pairs = rows.filter((s) => s.mx < 0 && rows.some((t) => t.mx > 0 && Math.abs(t.mz - s.mz) < 0.01)).map((s) => s.mz);

  // ----- Gate Square (only inside its keeps) -----
  const G = S.gateSquare;
  const [kW, kE] = [...G.keep].sort((p, q) => p.x0 - q.x0);
  const zEdge = kW.z1; // the keeps' south edge, just inside the gate
  const guards = [
    { id: 'south-w', gate: 'south', mx: kW.x1 - 0.85, mz: zEdge - 1.25, facingMap: EAST },
    { id: 'south-e', gate: 'south', mx: kE.x0 + 0.85, mz: zEdge - 1.25, facingMap: WEST },
  ];
  const boxW = { mx: kW.x1 - 2.45, mz: zEdge - 0.85, hx: 0.65, hz: 0.55 };
  const boxE = { mx: kE.x0 + 2.45, mz: zEdge - 0.85, hx: 0.65, hz: 0.55 };
  for (const b of [boxW, boxE]) kit.rect(b.mx, b.mz, b.hx, b.hz);
  const mapBoard = { mx: (kW.x0 + kW.x1) / 2 + 0.6, mz: zEdge - 4 };
  const questBoard = { mx: (kE.x0 + kE.x1) / 2 - 0.6, mz: zEdge - 4 };
  for (const b of [mapBoard, questBoard]) kit.rect(b.mx, b.mz, 1.14, 0.14);
  kit.spot({ id: 'city-map', kind: 'board', district: 'stalls', mx: mapBoard.mx, mz: mapBoard.mz + 1.15, radius: D.radius.board, label: D.boards['city-map'].label });
  kit.spot({ id: 'city-board', kind: 'board', district: 'stalls', mx: questBoard.mx, mz: questBoard.mz + 1.15, radius: D.radius.board, label: D.labels.quest });
  const trough = { mx: mapBoard.mx, mz: zEdge - 10.5 };
  kit.rect(trough.mx, trough.mz, 1.3, 0.45);
  const rail = { mx: questBoard.mx, mz: zEdge - 10.5 };
  kit.rect(rail.mx, rail.mz, 1.35, 0.1);
  const barrels = [{ mx: kE.x1 - 0.6, mz: zEdge - 7.6 }, { mx: kE.x1 - 0.6, mz: zEdge - 8.4 }];
  for (const b of barrels) kit.circle(b.mx, b.mz, 0.34);
  const crate = { mx: kW.x0 + 0.8, mz: zEdge - 7.8 };
  kit.rect(crate.mx, crate.mz, 0.4, 0.4);

  // ----- the North Gate's post (only inside North Avenue's keeps) -----
  const N = S.northAvenue;
  const [nW, nE] = [...N.keep].sort((p, q) => p.x0 - q.x0);
  const nz = (nW.z0 + nW.z1) / 2;
  guards.push({ id: 'north-w', gate: 'north', mx: nW.x0 + 0.65, mz: nz + 1.0, facingMap: EAST });
  guards.push({ id: 'north-e', gate: 'north', mx: nE.x1 - 0.65, mz: nz + 1.0, facingMap: WEST });
  const nBoxW = { mx: (nW.x0 + nW.x1) / 2 + 0.15, mz: nW.z0 + 0.75, hx: 0.55, hz: 0.5 };
  const nBoxE = { mx: (nE.x0 + nE.x1) / 2 - 0.15, mz: nE.z0 + 0.75, hx: 0.55, hz: 0.5 };
  for (const b of [nBoxW, nBoxE]) kit.rect(b.mx, b.mz, b.hx, b.hz);
  for (const g of guards) {
    const [x, , z] = frame(g.mx, g.mz, g.facingMap)(1.35, 0, 0); // before him, in the passage
    kit.spot({ id: `guard-${g.id}`, kind: 'talk', district: 'stalls', mx: x, mz: z, radius: D.radius.guard, label: D.guards[g.id].label, data: { guard: g.id } });
  }
  kit.place('guards', guards);

  // ----- Clock Square (only inside its keep): the tower, the fountain, four benches, the second map board -----
  const Q = S.clockSquare;
  const K = Q.keep[0];
  const tower = { mx: (K.x0 + K.x1) / 2, mz: K.z0 + 10, half: 2.6 };
  kit.rect(tower.mx, tower.mz, tower.half, tower.half);
  kit.sightBox({ x0: tower.mx - tower.half, x1: tower.mx + tower.half, z0: tower.mz - tower.half, z1: tower.mz + tower.half, top: 22.6 });
  const fountain = { mx: tower.mx, mz: tower.mz + 15, r: 3.4 };
  kit.circle(fountain.mx, fountain.mz, fountain.r);
  // benches round the fountain, each facing it: [name, its middle, its facing]
  const benches = [
    ['s', fountain.mx, fountain.mz + 5.8, NORTH],
    ['e', fountain.mx + 6.0, fountain.mz, WEST],
    ['w', fountain.mx - 6.0, fountain.mz, EAST],
    ['n', fountain.mx, fountain.mz - 5.8, SOUTH],
  ];
  for (const [id, mx, mz, f] of benches) {
    const P = frame(mx, mz, f);
    const along = Math.abs(Math.sin(f)) > 0.5; // its length runs along z
    kit.rect(mx, mz, along ? 0.25 : 0.95, along ? 0.95 : 0.25);
    const [sx, , sz] = P(0.66, 0, 0); // the stand point, clear before the seat
    kit.spot({ id: `bench-${id}`, kind: 'sit', district: 'stalls', mx: sx, mz: sz, radius: D.radius.bench, label: D.labels.bench, seat: { mx, mz, facingMap: f } });
  }
  const clockBoard = { mx: K.x0 + 8, mz: K.z1 - 1.3 };
  kit.rect(clockBoard.mx, clockBoard.mz, 1.14, 0.14);
  kit.spot({ id: 'city-map-clock', kind: 'board', district: 'stalls', mx: clockBoard.mx, mz: clockBoard.mz + 1.15, radius: D.radius.board, label: D.boards['city-map-clock'].label });
  // the tower's moving parts are stalls.js's: their places, in the tower's own frame (u toward the Strip)
  const CLOCK = {
    dial: { y: 14.75, out: 2.43, r: 1.32 },
    // gears seen through the open stage (16.7…19.0): n 'u' turns in the (v, y) plane, n 'v' in the (u, y) plane
    gears: [
      { n: 'u', u: 0.45, v: 0, y: 17.75, r: 0.82, teeth: 14, speed: 0.35 },
      { n: 'u', u: 0.55, v: 0.9, y: 18.35, r: 0.4, teeth: 8, speed: -0.72 },
      { n: 'u', u: -0.45, v: -0.75, y: 17.6, r: 0.6, teeth: 10, speed: -0.48 },
      { n: 'v', u: 0, v: 1.42, y: 17.7, r: 0.55, teeth: 10, speed: 0.5 },
      { n: 'v', u: 0, v: -1.42, y: 17.9, r: 0.5, teeth: 9, speed: -0.55 },
    ],
    jack: { u: 1.85, v: -0.5, y: 16.72, height: 1.25 },
    gong: { u: 1.8, v: 0.78, y: 17.72, r: 0.38 },
  };
  kit.place('clock', { mx: tower.mx, mz: tower.mz, facingMap: SOUTH, ...CLOCK });

  // two stalls standing still on the keep's west and east edges, their backs to the ring lane, facing in (5-6)
  const awningsQ = PALETTE.awnings;
  const squareStalls = [
    { id: 'clock-w', mx: K.x0 + 1.3, mz: tower.mz + 4, facingMap: EAST, ware: 'fruit', awning: [awningsQ[2 % awningsQ.length], C.canvas] },
    { id: 'clock-e', mx: K.x1 - 1.3, mz: tower.mz + 4, facingMap: WEST, ware: 'pots', awning: [awningsQ[5 % awningsQ.length], C.canvas] },
  ];
  for (const st of squareStalls) kit.rect(st.mx, st.mz, 1.26, 1.5); // (facing east or west: its depth along x)
  // the bare side walls that face the square (5-6: the city writes their windows)
  const gables = clockGables(plan);

  // ----- marks for the test world's `strip go` -----
  kit.mark('gate', 0, (G.z0 + G.z1) / 2, { facingMap: NORTH });
  kit.mark('clock', 0, Q.z1 - 4, { facingMap: NORTH });
  kit.mark('north', 0, nz + 3, { facingMap: NORTH });

  // ---------------------------------------------------------------------------------------------- the meshes
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  const dialMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  let night = 0;
  const paintDials = () => {
    const k = night;
    dialMaterial.color.setRGB(0.86 + 0.14 * k, 0.86 + 0.06 * k, 0.84 - 0.08 * k);
  };
  paintDials();
  const meshes = [];
  const parts = []; // (the soups of the one built mesh, gathered over the furnish slices)
  const toMesh = (name, soups, origin, mat = material, shadow = true) => {
    const m = new THREE.Mesh(joinSoups(soups, origin), mat);
    m.position.set(origin.ox, origin.oy, origin.oz);
    m.name = name;
    m.castShadow = shadow;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    kit.add(m);
    meshes.push(m);
    return m;
  };

  function stripMesh() {
    const s = createSoup();
    const r = kit.rng(2);
    rows.forEach((st) => {
      writeStall(s, st, st.awning, r);
      goods(s, frame(st.mx, st.mz, st.facingMap), D.stalls[st.id].ware, r);
    });
    for (const z of pairs) writeBunting(s, z, r);
    parts.push(s);
  }

  function gateMesh() {
    const s = createSoup();
    // sentry boxes: timber walls, a pitched roof, open toward the passage
    for (const [b, f] of [[boxW, EAST], [boxE, WEST]]) {
      const P = frame(b.mx, b.mz, f);
      const hu = b.hx; // (facing east or west: u runs along x)
      const hv = b.hz;
      box(s, P, -hu, hu, 0, 0.12, -hv, hv, PALETTE.plinth);
      box(s, P, -hu, -hu + 0.1, 0.12, 2.3, -hv, hv, C.timber);
      for (const v of [-hv, hv - 0.1]) box(s, P, -hu, hu, 0.12, 2.3, v, v + 0.1, C.timber, 0.92);
      box(s, P, hu - 0.08, hu, 1.9, 2.3, -hv, hv, C.timber, 0.95);
      s.quad(P(-hu - 0.1, 2.3, -hv - 0.1), P(hu + 0.1, 2.3, -hv - 0.1), P(hu + 0.1, 2.75, 0), P(-hu - 0.1, 2.75, 0), PALETTE.roof);
      s.quad(P(-hu - 0.1, 2.3, hv + 0.1), P(hu + 0.1, 2.3, hv + 0.1), P(hu + 0.1, 2.75, 0), P(-hu - 0.1, 2.75, 0), PALETTE.roof, 0.92);
      s.tri(P(-hu, 2.3, -hv), P(-hu, 2.3, hv), P(-hu, 2.75, 0), C.timber);
      s.tri(P(hu, 2.3, -hv), P(hu, 2.3, hv), P(hu, 2.75, 0), C.timber);
      // a striped panel by the opening, the city's colors
      for (let i = 0; i < 3; i++) face(s, P, hu + 0.005, 0.5 + i * 0.4, 0.9 + i * 0.4, -hv + 0.1, -hv + 0.45, i % 2 ? PALETTE.charges[0] : PALETTE.fields[1]);
    }
    // the city map board (facing south) and the deed board
    {
      const P = frame(mapBoard.mx, mapBoard.mz, SOUTH);
      writeBoardFrame(s, P);
      writeMiniPlan(s, P, plan, { mx: 0, mz: (G.z0 + G.z1) / 2 });
    }
    {
      const P = frame(questBoard.mx, questBoard.mz, SOUTH);
      writeBoardFrame(s, P);
      face(s, P, 0.025, 0.98, 2.26, -0.98, 0.98, 0x9a7a52);
      const r = kit.rng(3);
      for (let i = 0; i < 7; i++) {
        const v = -0.8 + (i % 4) * 0.5 + (r() - 0.5) * 0.08;
        const y = 1.25 + Math.floor(i / 4) * 0.55 + (r() - 0.5) * 0.08;
        face(s, P, 0.035, y, y + 0.42, v - 0.17, v + 0.17, C.parchment);
        for (let l = 0; l < 4; l++) face(s, P, 0.04, y + 0.08 + l * 0.08, y + 0.1 + l * 0.08, v - 0.13, v + 0.13 - (l === 3 ? 0.1 : 0), C.ink);
        box(s, P, 0.03, 0.06, y + 0.37, y + 0.4, v - 0.02, v + 0.02, C.red);
      }
    }
    // the trough: stone sides, water within
    {
      const P = frame(trough.mx, trough.mz, SOUTH);
      box(s, P, -0.45, 0.45, 0, 0.72, -1.3, 1.3, PALETTE.quoin);
      box(s, P, -0.47, 0.47, 0.72, 0.78, -1.32, 1.32, PALETTE.trim);
      s.quad(P(-0.36, 0.7, -1.2), P(0.36, 0.7, -1.2), P(0.36, 0.7, 1.2), P(-0.36, 0.7, 1.2), C.water);
    }
    // the hitching rail, two barrels and a crate
    {
      const P = frame(rail.mx, rail.mz, SOUTH);
      for (const v of [-1.25, 1.25]) box(s, P, -0.07, 0.07, 0, 1.05, v - 0.07, v + 0.07, C.timber);
      box(s, P, -0.05, 0.05, 0.92, 1.02, -1.35, 1.35, C.timber, 1.05);
      for (const b of barrels) cyl(s, frame(b.mx, b.mz, 0), 0, 0, 0.32, 0, 0.82, 9, C.wood);
      box(s, frame(crate.mx, crate.mz, 0), -0.38, 0.38, 0, 0.62, -0.38, 0.38, C.wood, 0.9);
    }
    parts.push(s);
  }

  function northMesh() {
    const s = createSoup();
    for (const [b, f] of [[nBoxW, EAST], [nBoxE, WEST]]) {
      const P = frame(b.mx, b.mz, f);
      const hu = b.hx;
      const hv = b.hz;
      box(s, P, -hu, hu, 0, 0.12, -hv, hv, PALETTE.plinth);
      box(s, P, -hu, -hu + 0.1, 0.12, 2.3, -hv, hv, C.timber);
      for (const v of [-hv, hv - 0.1]) box(s, P, -hu, hu, 0.12, 2.3, v, v + 0.1, C.timber, 0.92);
      box(s, P, hu - 0.08, hu, 1.9, 2.3, -hv, hv, C.timber, 0.95);
      s.quad(P(-hu - 0.1, 2.3, -hv - 0.1), P(hu + 0.1, 2.3, -hv - 0.1), P(hu + 0.1, 2.75, 0), P(-hu - 0.1, 2.75, 0), PALETTE.roof);
      s.quad(P(-hu - 0.1, 2.3, hv + 0.1), P(hu + 0.1, 2.3, hv + 0.1), P(hu + 0.1, 2.75, 0), P(-hu - 0.1, 2.75, 0), PALETTE.roof, 0.92);
    }
    parts.push(s);
  }

  // the clock tower and Clock Square's two still stalls: a mesh of their own (RULINGS R37), and the dials
  function towerMesh() {
    const s = createSoup();
    const P = frame(tower.mx, tower.mz, SOUTH);
    // the plinth, the shaft with its corner stones, a door on the side toward the Strip, two slit windows a side
    box(s, P, -2.6, 2.6, 0, 0.5, -2.6, 2.6, PALETTE.plinth);
    box(s, P, -2.2, 2.2, 0.5, 13.0, -2.2, 2.2, PALETTE.wall);
    for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      for (let y = 0.5; y < 12.9; y += 0.9) box(s, P, u > 0 ? 1.92 : -2.26, u > 0 ? 2.26 : -1.92, y, y + 0.45, v > 0 ? 1.92 : -2.26, v > 0 ? 2.26 : -1.92, PALETTE.quoin);
    }
    // Clockmaker’s stair. The door faces the fountain. The short treads
    // stay within the player's clearance from the existing plinth collider.
    box(s, P, 2.59, 2.94, 0.03, 0.17, -1.01, 1.01, PALETTE.quoin);
    box(s, P, 2.59, 2.77, 0.17, 0.33, -0.91, 0.91, PALETTE.band);
    box(s, P, 2.2, 2.32, 2.8, 3.0, -0.93, 0.93, PALETTE.trim);
    box(s, P, 2.2, 2.4, 3, 3.09, -1, 1, PALETTE.quoin);
    for (const x of [-0.76, 0.76]) {
      box(s, P, 2.2, 2.31, 0.5, 2.8, x - 0.1, x + 0.1, PALETTE.trim);
      for (const y of [0.5, 2.64]) box(s, P, 2.2, 2.35, y, y + 0.16, x - 0.14, x + 0.14, PALETTE.band);
    }
    face(s, P, 2.21, 0.5, 2.8, -0.66, 0.66, C.iron);
    for (let i = 0; i < 8; i++) {
      const x = -0.65 + i * 0.1625;
      face(s, P, 2.22, 0.51, 2.79, x, x + 0.155, 0x763e29, 0.91 + (i % 3) * 0.09);
    }
    for (const y of [0.83, 2.53]) {
      box(s, P, 2.22, 2.29, y - 0.11, y + 0.11, -0.68, -0.61, C.brass);
      face(s, P, 2.24, y - 0.042, y + 0.042, -0.64, 0.11, C.iron);
      for (const x of [-0.54, -0.29, -0.04]) disc(s, P, 2.25, y, x, 0.025, 7, C.brass);
      s.tri(P(2.24, y - 0.08, 0.08), P(2.24, y, 0.22), P(2.24, y + 0.08, 0.08), C.iron);
    }
    // A gilded night dial with hour studs and a pair of lance-shaped hands.
    disc(s, P, 2.25, 1.94, 0, 0.39, 32, C.brass);
    disc(s, P, 2.26, 1.94, 0, 0.35, 32, 0x182335);
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6;
      const dial = (r, w) => P(2.27, 1.94 + r * Math.cos(angle) - w * Math.sin(angle), r * Math.sin(angle) + w * Math.cos(angle));
      s.tri(dial(0.32, -0.02), dial(0.32, 0.02), dial(i % 3 ? 0.27 : 0.21, 0), 0xffdf87);
      if (i === 2 || i === 10) s.tri(dial(0, 0.022), dial(0, -0.022), dial(i === 2 ? 0.26 : 0.19, 0), C.brass);
    }
    disc(s, P, 2.28, 1.94, 0, 0.045, 8, C.brass);
    disc(s, P, 2.24, 1.4, 0.45, 0.09, 10, C.iron);
    ball(s, P, 2.29, 1.4, 0.45, 0.066, C.brass);
    for (const side of [0, 1, 2, 3]) {
      const Q2 = frame(tower.mx, tower.mz, side * (Math.PI / 2));
      for (const y of [5.2, 9.0]) {
        face(s, Q2, 2.215, y, y + 1.6, -0.2, 0.2, PALETTE.glass);
        box(s, Q2, 2.2, 2.3, y - 0.12, y, -0.32, 0.32, PALETTE.trim);
      }
    }
    // the band, the clock stage, its cornice
    box(s, P, -2.45, 2.45, 12.8, 13.1, -2.45, 2.45, PALETTE.trim);
    box(s, P, -2.4, 2.4, 13.1, 16.4, -2.4, 2.4, PALETTE.wallLight);
    box(s, P, -2.55, 2.55, 16.4, 16.72, -2.55, 2.55, PALETTE.trim);
    // the open gear stage: four corner piers and a lintel round, the floor between
    for (const [u, v] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) box(s, P, u > 0 ? 1.8 : -2.4, u > 0 ? 2.4 : -1.8, 16.72, 19.0, v > 0 ? 1.8 : -2.4, v > 0 ? 2.4 : -1.8, PALETTE.wall);
    box(s, P, -2.45, 2.45, 18.7, 19.0, -2.45, 2.45, PALETTE.trim);
    // the gong (the jack beside it is stalls.js's): a brass disc on a little iron frame, facing the Strip
    const g = CLOCK.gong;
    disc(s, P, g.u, g.y, g.v, g.r, 12, C.brass);
    disc(s, P, g.u - 0.03, g.y, g.v, g.r * 0.92, 12, C.brass, 0.8);
    cyl(s, P, g.u, g.v, g.r * 0.25, g.y - 0.02, g.y + 0.02, 6, 0xe0c070); // (its boss)
    box(s, P, g.u - 0.03, g.u + 0.03, 16.72, g.y + g.r + 0.15, g.v + g.r + 0.06, g.v + g.r + 0.12, C.iron);
    box(s, P, g.u - 0.03, g.u + 0.03, g.y + g.r + 0.1, g.y + g.r + 0.16, g.v - 0.1, g.v + g.r + 0.12, C.iron);
    box(s, P, g.u - 0.02, g.u + 0.02, g.y + g.r, g.y + g.r + 0.12, g.v - 0.02, g.v + 0.02, C.iron);
    // the axles of the gears (iron rods through the stage)
    for (const gr of CLOCK.gears) {
      if (gr.n === 'u') box(s, P, -2.0, 2.0, gr.y - 0.03, gr.y + 0.03, gr.v - 0.03, gr.v + 0.03, C.iron);
      else box(s, P, gr.u - 0.03, gr.u + 0.03, gr.y - 0.03, gr.y + 0.03, -2.0, 2.0, C.iron);
    }
    // the roof: a cornice, a slate pyramid, a brass ball
    box(s, P, -2.6, 2.6, 19.0, 19.3, -2.6, 2.6, PALETTE.trim);
    cone(s, P, 0, 0, 3.6, 19.3, 22.3, 4, PALETTE.roof, 1, Math.PI / 4);
    cyl(s, P, 0, 0, 0.06, 22.2, 22.6, 5, C.iron);
    ball(s, P, 0, 22.6, 0, 0.24, C.brass);
    // the two still stalls on the keep's edges, from a stream of their own (5-6)
    const rq = kit.rng(7);
    for (const st of squareStalls) {
      writeStall(s, st, st.awning, rq);
      goods(s, frame(st.mx, st.mz, st.facingMap), st.ware, rq);
    }
    // In the built mesh these were drawn wherever any of the Strip was: at its north end looking south, with the
    // square close behind the eye, the still stalls put the city's own share over its ceiling (85,000 at that
    // view). On their own (the square's north half: bounds the eye there stands well outside) they are drawn only
    // where they are in view. (The fountain and benches stay in the built mesh: with them these bounds reach it.)
    toMesh('martia-strip-clock', [s], { ox: tower.mx, oy: 0, oz: tower.mz });

    // the four dials (a cream face, a brass ring, twelve marks), in the dials' own material
    const d = createSoup();
    for (let side = 0; side < 4; side++) {
      const Q2 = frame(tower.mx, tower.mz, side * (Math.PI / 2));
      const { y, out, r } = CLOCK.dial;
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const b = ((i + 1) / 20) * Math.PI * 2;
        d.quad(Q2(out, y + r * Math.cos(a), r * Math.sin(a)), Q2(out, y + r * Math.cos(b), r * Math.sin(b)), Q2(out, y + (r + 0.13) * Math.cos(b), (r + 0.13) * Math.sin(b)), Q2(out, y + (r + 0.13) * Math.cos(a), (r + 0.13) * Math.sin(a)), C.brass);
      }
      disc(d, Q2, out, y, 0, r, 20, C.dial);
      for (let h = 0; h < 12; h++) {
        const a = (h / 12) * Math.PI * 2;
        const w = h % 3 === 0 ? 0.07 : 0.035;
        const r0 = h % 3 === 0 ? r - 0.3 : r - 0.2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        d.quad(Q2(out + 0.01, y + r0 * ca - w * sa, r0 * sa + w * ca), Q2(out + 0.01, y + (r - 0.06) * ca - w * sa, (r - 0.06) * sa + w * ca), Q2(out + 0.01, y + (r - 0.06) * ca + w * sa, (r - 0.06) * sa - w * ca), Q2(out + 0.01, y + r0 * ca + w * sa, r0 * sa - w * ca), C.iron);
      }
    }
    toMesh('martia-strip-dials', [d], { ox: tower.mx, oy: 14.75, oz: tower.mz }, dialMaterial, false);
  }

  // the rest of Clock Square: the fountain and its automaton, the benches, the second map board (in the built mesh)
  function squareMesh() {
    const s = createSoup();
    // the fountain: the basin's ring wall, the water, a pedestal, a brass automaton pouring from a jug
    const F = frame(fountain.mx, fountain.mz, SOUTH);
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const b = ((i + 1) / n) * Math.PI * 2;
      const pt = (r, y, t) => F(r * Math.cos(t), y, r * Math.sin(t));
      s.quad(pt(3.4, 0, a), pt(3.4, 0, b), pt(3.4, 0.62, b), pt(3.4, 0.62, a), PALETTE.quoin);
      s.quad(pt(3.0, 0.2, a), pt(3.0, 0.2, b), pt(3.0, 0.62, b), pt(3.0, 0.62, a), PALETTE.quoin, 0.85);
      s.quad(pt(3.0, 0.62, a), pt(3.0, 0.62, b), pt(3.46, 0.66, b), pt(3.46, 0.66, a), PALETTE.trim);
      s.tri(pt(0, 0.42, a), pt(3.0, 0.42, a), pt(3.0, 0.42, b), C.water);
    }
    cyl(s, F, 0, 0, 0.75, 0.42, 1.5, 8, PALETTE.wall);
    cyl(s, F, 0, 0, 0.9, 1.5, 1.66, 8, PALETTE.trim);
    // the automaton (facing the Strip): legs, body, head, a cap, one arm on its hip, one raised with a jug
    const Y = 1.66;
    box(s, F, -0.1, 0.1, Y, Y + 0.7, -0.24, -0.06, C.brass, 0.9);
    box(s, F, -0.1, 0.1, Y, Y + 0.7, 0.06, 0.24, C.brass, 0.9);
    box(s, F, -0.15, 0.15, Y + 0.7, Y + 1.32, -0.28, 0.28, C.brass);
    box(s, F, -0.1, 0.1, Y + 1.32, Y + 1.4, -0.08, 0.08, C.brass, 0.85);
    ball(s, F, 0, Y + 1.56, 0, 0.17, C.brass, 1.05);
    cyl(s, F, 0, 0, 0.19, Y + 1.66, Y + 1.74, 8, PALETTE.copper);
    box(s, F, -0.06, 0.08, Y + 0.85, Y + 1.3, -0.4, -0.28, C.brass, 0.9); // the arm on its hip
    box(s, F, 0.0, 0.5, Y + 1.24, Y + 1.36, 0.28, 0.4, C.brass, 0.95); // the arm held out
    cyl(s, F, 0.62, 0.34, 0.14, Y + 1.12, Y + 1.46, 7, PALETTE.copper); // the jug
    box(s, F, 0.7, 0.86, Y + 1.36, Y + 1.42, 0.31, 0.37, PALETTE.copper); // its spout
    // the water poured: a thin falling stream into the basin
    box(s, F, 0.86, 0.94, 0.42, Y + 1.4, 0.3, 0.38, C.stream, 1.1);
    cyl(s, F, 0.9, 0.34, 0.22, 0.42, 0.47, 8, C.stream, 1.15);

    // benches: a stone slab 0.12 deep under a 0.46 top, on two blocks
    for (const [, mx, mz, f] of benches) {
      const B = frame(mx, mz, f);
      box(s, B, -0.25, 0.25, SEAT_H - 0.12, SEAT_H, -0.95, 0.95, PALETTE.trim);
      for (const v of [-0.7, 0.7]) box(s, B, -0.18, 0.18, 0, SEAT_H - 0.12, v - 0.14, v + 0.14, PALETTE.quoin);
    }
    // the second city map board, facing the Strip
    {
      const B = frame(clockBoard.mx, clockBoard.mz, SOUTH);
      writeBoardFrame(s, B);
      writeMiniPlan(s, B, plan, { mx: 0, mz: Q.z1 - 4 });
    }
    parts.push(s);
  }

  let furnished = false;
  return {
    furnish() {
      if (furnished) return;
      furnished = true;
      kit.soon(stripMesh);
      kit.soon(() => {
        gateMesh();
        northMesh();
      });
      kit.soon(() => {
        towerMesh();
        squareMesh();
      });
      // ONE draw (and one shadow draw) for the rest of the site's stone, timber and cloth: the Strip's stalls,
      // Gate Square, the North post and Clock Square's ground pieces, written in the three pieces above and joined
      // in a piece of its own (DESIGN §8: the districts share a handful of draws at the Strip; the cost: it is drawn
      // whole wherever any of it is in view). The tower and the still stalls made their own mesh in the third.
      kit.soon(() => {
        toMesh('martia-strip-built', parts, { ox: 0, oy: 0, oz: (G.z1 + nz) / 2 });
        parts.length = 0;
      });
      // Painted names stay with their counters, even when the flaps close.
      kit.soon(() => {
        const signs = shopSigns(rows.map(st => {
          const P = frame(st.mx, st.mz, st.facingMap);
          const point = (v, y) => P(ST.counterU1 + 0.033, y, v);
          return { text: D.stalls[st.id].label, color: st.awning[0],
            corners: [point(-1.16, 0.53), point(1.16, 0.53), point(1.16, 0.94), point(-1.16, 0.94)] };
        }));
        if (signs) {
          signs.name = 'martia-strip-traders';
          kit.add(signs);
          meshes.push(signs);
        }
      });
    },
    setNight(k) {
      night = Math.min(1, Math.max(0, Number(k) || 0));
      paintDials();
    },
    // (for the bench: what was built where, in MAP numbers)
    layout: { stalls: rows, guards, tower, fountain, benches, clockBoard, mapBoard, questBoard, trough, rail, barrels, crate, boxes: [boxW, boxE, nBoxW, nBoxE], pairs, meshes, squareStalls, gables: gables.map((it) => ({ lot: it.lot.id, side: it.side })) },
  };
}

// The bare side walls of houses that face Clock Square (review finding 5-6): every lot side the plan leaves bare
// (lot.bareLeft / bareRight) whose line, carried out GABLE_REACH from the wall's middle (faces.js lotSide), comes
// into plan.SITES.clockSquare. → [{ lot, side: 'left' | 'right', arcade }] in the plan's lot order (pure: the city
// writes their windows, buildStrip lists them in its layout).
export function clockGables(plan) {
  const Q = plan.SITES?.clockSquare;
  if (!Q) return [];
  const inSquare = (x, z) => x > Q.x0 && x < Q.x1 && z > Q.z0 && z < Q.z1;
  const terraceOf = new Map((plan.TERRACES ?? []).map((t) => [t.id, t]));
  const gables = [];
  for (const lot of plan.LOTS ?? []) {
    for (const side of ['left', 'right']) {
      if (!(side === 'left' ? lot.bareLeft : lot.bareRight)) continue;
      const g = lotSide(lot, side);
      for (let k = 0.5; k <= GABLE_REACH; k += 0.5) {
        if (!inSquare(g.mx + g.nx * k, g.mz + g.nz * k)) continue;
        gables.push({ lot, side, arcade: !!terraceOf.get(lot.terrace)?.arcade });
        break;
      }
    }
  }
  return gables;
}
