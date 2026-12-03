import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';

// GOLDMARK's rooms — every lab of the Business Campus furnished in its ROOM FRAME (hallkit.js: u from the
// board wall 0..W, v from the front wall 0..D; the lab third is u > 6.6; stations 1 and 2 stand at the far
// wall, their keepers beside them). business.js calls LABS[R.lab] (or TOUCHES[R.id] for a room with no lab)
// for each room of each hall. Each room follows the catalogue's labNote: the things a lesson's "Come over to
// the …" finds standing there, the room's exhibits stood as the real things they describe (each keeps the
// kit's spot, so E still reads the catalogue's words), and people at work. The catalogue's own people are
// stood by the kit at their stations; the extra students and traders are stood here.
//
// Orientation, for a Group built with its front toward +z and handed to R.add:
//   'board' (against the far wall, facing the room): local +z → toward the board (−u), local +x → +v
//   'far'   (on the demonstration table, facing the class): local +z → +u, local +x → −v
//   'front' (against the back wall, facing the room): local +z → −v, local +x → −u

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
export const hoop = (r, tube, seg = 16, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
export const HALF = Math.PI / 2;

// the peak's materials and lights
export const GOLD = 0xe0b23a;
export const GILT = 0xd9a632;
export const BRASS = 0xc9a14a;
export const OAK = 0x7a5534;
export const OAK_DARK = 0x5a3d26;
export const OAK_PALE = 0x94734a;
export const IRON = 0x3a3a3f;
export const STEEL = 0x8a9096;
export const NAVY = 0x1f2f5c;
export const PAPER = 0xf0e6cc;
export const INK = 0x2a2420;
export const LEATHER_RED = 0x7a2e2a;
export const LEATHER_GREEN = 0x2f5a3c;
export const LEATHER_BLUE = 0x2f4a7a;
export const GLOW_GREEN = 0x8cf08a;
export const GLOW_RED = 0xff7a5a;
export const GLOW_AMBER = 0xffc05a;
export const GLOW_BLUE = 0x8ac8ff;
export const GLOW_SLATE = 0x7fe0d0;
export const GLOW_WARM = 0xffd890;

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};

// ---------- the small things every room is made of ----------

// a bench top, w along local x, d along local z, at h: the base most apparatus stands on; returns its top
export function benchTop(g, { h = 0.86, w = 1.5, d = 0.8, color = 0x5a4430, top = 0x6e5440, x = 0, z = 0 } = {}) {
  add(g, box(w, 0.08, d), top, { x, y: h, z });
  add(g, box(w - 0.06, h - 0.08, d - 0.1), color, { x, y: (h - 0.08) / 2, z: z - 0.02 });
  return h + 0.04;
}

// an open ledger: two pages in a shallow V on their boards
export function ledger(g, { x = 0, y = 0, z = 0, w = 0.5, d = 0.36, ry = 0, rx = 0, cover = LEATHER_RED, lines = 5 } = {}) {
  const b = new THREE.Group();
  add(b, box(w + 0.04, 0.02, d + 0.03), cover, { y: 0.01 });
  for (const s of [-1, 1]) {
    add(b, box(w / 2 - 0.01, 0.025, d), PAPER, { x: s * (w / 4), y: 0.03, rz: s * 0.06, shadow: false });
    for (let k = 0; k < lines; k++) add(b, box(w / 2 - 0.08, 0.002, 0.008), 0x8a7a6a, { x: s * (w / 4), y: 0.045, z: -d / 2 + 0.05 + (k * (d - 0.1)) / (lines - 1), rz: s * 0.06, shadow: false });
  }
  add(b, box(0.012, 0.01, d - 0.04), 0xc8102e, { y: 0.05, shadow: false }); // the ribbon
  b.position.set(x, y, z);
  b.rotation.set(rx, ry, 0);
  g.add(b);
  return b;
}

// a few stacks of coins
export function coins(g, x, y, z, rng, n = 4) {
  for (let k = 0; k < n; k++) {
    const h = 0.02 + rng() * 0.07;
    add(g, cyl(0.024, 0.024, h, 8), rng() < 0.75 ? GOLD : 0xc8c8c0, { x: x + (k % 2) * 0.06 + (rng() - 0.5) * 0.02, y: y + h / 2, z: z + Math.floor(k / 2) * 0.06 + (rng() - 0.5) * 0.02, shadow: false });
  }
}

// a lit slate on a little stand: a screen (w × h), its foot at y, lines of its own colour across it
export function slate(g, { w = 0.5, h = 0.32, x = 0, y = 0, z = 0, tilt = 0.12, color = GLOW_SLATE, lines = 4, rng = null, grid = false } = {}) {
  add(g, box(0.06, 0.1, 0.1), IRON, { x, y: y + 0.05, z: z - 0.04 });
  add(g, box(w + 0.05, h + 0.05, 0.04), 0x22262a, { x, y: y + 0.1 + h / 2, z: z - 0.01, rx: -tilt });
  lit(g, box(w, h, 0.01), tone(color, 0.4), { x, y: y + 0.1 + h / 2, z: z + 0.012, rx: -tilt });
  if (grid) {
    // a spreadsheet: its rows and columns
    for (let k = 1; k < 5; k++) lit(g, box(w - 0.04, 0.006, 0.01), color, { x, y: y + 0.1 + (k * h) / 5, z: z + 0.02, rx: -tilt });
    for (let k = 1; k < 4; k++) lit(g, box(0.006, h - 0.04, 0.01), color, { x: x - w / 2 + (k * w) / 4, y: y + 0.1 + h / 2, z: z + 0.02, rx: -tilt });
    return;
  }
  for (let k = 0; k < lines; k++) {
    const len = w * (0.3 + (rng ? rng() : 0.5) * 0.55);
    lit(g, box(len, 0.016, 0.01), color, { x: x - w / 2 + 0.04 + len / 2, y: y + 0.1 + h - 0.05 - (k * (h - 0.08)) / lines, z: z + 0.02, rx: -tilt });
  }
}

// a framed board on two feet, its face (w × h) a pale ground for what is drawn on it by `draw(g, top)`
export function standBoard(g, { w = 1.1, h = 1.0, foot = 0.85, color = OAK_DARK, face = 0xeadfc2 } = {}) {
  for (const x of [-w / 2 + 0.04, w / 2 - 0.04]) {
    add(g, box(0.08, foot + h + 0.05, 0.08), color, { x, y: (foot + h + 0.05) / 2, z: -0.06 });
    add(g, box(0.1, 0.06, 0.5), color, { x, y: 0.03, z: -0.06 });
  }
  add(g, box(w + 0.08, h + 0.08, 0.05), color, { y: foot + h / 2, z: -0.03 });
  add(g, box(w, h, 0.02), face, { y: foot + h / 2, z: 0.005, shadow: false });
  return { y0: foot, y1: foot + h, z: 0.02 };
}

// a line drawn on a board (a stroke from a to b in the board's plane at z)
export function stroke(g, [x0, y0], [x1, y1], z, color, t = 0.025) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  add(g, box(len, t, 0.008), color, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0), shadow: false });
}
export function glowStroke(g, [x0, y0], [x1, y1], z, color, t = 0.025) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  lit(g, box(len, t, 0.008), color, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0) });
}

// an abacus: a frame of `rows` brass rods, ten beads on each, some counted across to the left
export function abacus(g, { w = 0.7, h = 0.45, rows = 7, x = 0, y = 0, z = 0, r = 0.022, rng, frame = OAK_DARK, beads = 10, colors = [0xb83a2a, 0xe8dcc0, 0x2a4a7a, GOLD] } = {}) {
  add(g, box(w + 0.08, 0.05, 0.08), frame, { x, y: y + 0.025, z });
  add(g, box(w + 0.08, 0.05, 0.08), frame, { x, y: y + h - 0.025, z });
  for (const s of [-1, 1]) add(g, box(0.05, h, 0.08), frame, { x: x + s * (w / 2 + 0.015), y: y + h / 2, z });
  const bead = cyl(r, r, r * 1.5, 6);
  for (let i = 0; i < rows; i++) {
    const yy = y + 0.06 + ((i + 0.5) * (h - 0.12)) / rows;
    add(g, box(w, 0.008, 0.008), BRASS, { x, y: yy, z, shadow: false });
    const counted = Math.floor(rng() * (beads + 1));
    const c = colors[i % colors.length];
    for (let k = 0; k < beads; k++) {
      const left = k < counted;
      const bx = left ? x - w / 2 + r * 0.9 + k * r * 1.6 : x + w / 2 - r * 0.9 - (beads - 1 - k) * r * 1.6;
      add(g, bead, k === 4 || k === 5 ? tone(c, 0.75) : c, { x: bx, y: yy, z, rz: HALF, shadow: false });
    }
  }
}

// a chair turned to face +z (its seat 0.45 up)
export function chair(g, { x = 0, z = 0, ry = 0, color = OAK } = {}) {
  const c = new THREE.Group();
  add(c, box(0.44, 0.05, 0.42), color, { y: 0.45 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(c, box(0.04, 0.45, 0.04), tone(color, 0.8), { x: sx * 0.19, y: 0.225, z: sz * 0.18 });
  for (const sx of [-1, 1]) add(c, box(0.04, 0.5, 0.04), tone(color, 0.8), { x: sx * 0.19, y: 0.72, z: -0.19 });
  add(c, box(0.42, 0.22, 0.03), tone(color, 0.9), { y: 0.82, z: -0.2 });
  c.position.set(x, 0, z);
  c.rotation.y = ry;
  g.add(c);
}

// ---------- placing, as tech.js does ----------

function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77 } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'far');
}
// an exhibit's plain case taken away and the real thing stood there (the spot is kept)
function asExhibit(R, i, group, { h = 2.0, hu = 0.5, hv = 0.38 } = {}) {
  if (!R.exhibits?.[i]) return null;
  const e = R.exhibit(i).clear();
  R.add(group, e.u, e.v, 0, 'front');
  R.solid(e.u, e.v, { hu, hv }, h);
  return e;
}
// a student at one of the six desks (0..5: u 2.6, 4.0, 5.4 × v 3.6, 6.4): seated, and that desk no longer offered
function student(R, P, desk, opts = {}) {
  const u = [2.6, 4.0, 5.4][Math.floor(desk / 2)];
  const v = [3.6, 6.4][desk % 2];
  const k = P.spots.findIndex((s) => s.id === `desk:${R.id}:${desk}`);
  if (k >= 0) P.spots.splice(k, 1);
  return R.person('student', u + 0.62, v, 'board', { seat: 0.29, ...opts });
}
// the desks' slates lit (a room of screens)
function litDesks(R, rng, { color = GLOW_SLATE, grid = false } = {}) {
  for (const u of [2.6, 4.0, 5.4]) {
    for (const v of [3.6, 6.4]) {
      const g = new THREE.Group();
      lit(g, box(0.34, 0.012, 0.5), tone(color, 0.55 + rng() * 0.15), { rz: 0.18 });
      if (grid) for (let k = 1; k < 5; k++) lit(g, box(0.006, 0.016, 0.46), tone(color, 1.15), { x: -0.17 + k * 0.068, rz: 0.18, y: 0.002 + Math.sin(0.18) * (-0.17 + k * 0.068) });
      R.add(g, u + 0.02, v, 0.645, 'front');
    }
  }
}

// ======================================================================================
// THE BALANCE ROOM — accounting (the Counting House): brass and oak, the bead-wall, the great
// ledgers on slanted desks, the vault door; Tomas the bookkeeper, Beatrix the junior auditor
// ======================================================================================
function counting(R, rng, P) {
  const W = R.W;
  // the demonstration table: an abacus, a brass balance with coins in its pans, a ledger open
  const demo = new THREE.Group();
  abacus(demo, { w: 0.62, h: 0.42, rows: 6, x: -0.3, z: -0.18, rng, r: 0.02 });
  ledger(demo, { x: 0.35, z: 0.05, w: 0.46, d: 0.32 });
  add(demo, box(0.22, 0.03, 0.14), BRASS, { x: 0.3, y: 0.015, z: -0.28 });
  add(demo, cyl(0.012, 0.012, 0.36, 5), BRASS, { x: 0.3, y: 0.2, z: -0.28 });
  add(demo, box(0.4, 0.015, 0.015), BRASS, { x: 0.3, y: 0.37, z: -0.28, rz: 0.08 });
  for (const s of [-1, 1]) {
    add(demo, cyl(0.07, 0.05, 0.02, 10), BRASS, { x: 0.3 + s * 0.18, y: 0.24 + s * -0.015, z: -0.28 });
    coins(demo, 0.3 + s * 0.18, 0.25 + s * -0.015, -0.3, rng, 2);
  }
  coins(demo, -0.55, 0, 0.2, rng, 6);
  onDemo(R, demo);

  // station 1, the great ledgers: a double clerk's desk, its two slopes each bearing a giant open ledger,
  // the inkwells and quills, and the shelf of bound years beneath
  const desk = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(desk, box(0.07, 1.0, 0.07), OAK_DARK, { x: sx * 0.68, y: 0.5, z: sz * 0.3 - 0.05 });
  add(desk, box(1.45, 0.05, 0.6), OAK, { y: 0.35, z: -0.05 }); // the shelf
  for (let k = 0; k < 10; k++) add(desk, box(0.09, 0.3 + (k % 3) * 0.02, 0.4), [LEATHER_RED, LEATHER_GREEN, LEATHER_BLUE, 0x6a4a2a][k % 4], { x: -0.6 + k * 0.13, y: 0.53, z: -0.05 });
  add(desk, box(1.5, 0.06, 0.66), OAK, { y: 1.02, z: -0.05, rx: 0.32 });
  add(desk, box(1.5, 0.05, 0.1), OAK_DARK, { y: 1.16, z: -0.33 }); // the rail along the top
  for (const s of [-1, 1]) ledger(desk, { x: s * 0.37, y: 1.06, z: -0.03, w: 0.62, d: 0.48, rx: 0.32, cover: s < 0 ? LEATHER_GREEN : LEATHER_RED, lines: 8 });
  for (const s of [-1, 1]) {
    add(desk, cyl(0.035, 0.04, 0.06, 8), 0x1a1a22, { x: s * 0.7, y: 1.22, z: -0.33 });
    add(desk, box(0.008, 0.26, 0.008), 0xf4f0e6, { x: s * 0.7 + 0.03, y: 1.33, z: -0.33, rz: -0.35, shadow: false });
  }
  atStation(R, 1, desk, { h: 1.3 });

  // station 2, the vault door: the round door of a strong-room set in the far wall, swung open, its wheel and
  // bolts, the time lock's three clocks on its back; gold and strongboxes glimpsed within
  {
    const st = R.station(2).clear();
    const ring = new THREE.Group();
    const cy = 1.15;
    add(ring, cyl(1.02, 1.02, 0.08, 20), 0x14161a, { y: cy, z: -0.56, rx: HALF }); // the dark within
    add(ring, hoop(1.02, 0.12, 24, 6), STEEL, { y: cy, z: -0.5 });
    add(ring, hoop(1.18, 0.06, 24, 4), tone(STEEL, 0.8), { y: cy, z: -0.54 });
    // inside: shelves of strongboxes and a stack of gold
    for (const yy of [0.55, 1.05, 1.55]) add(ring, box(1.3, 0.03, 0.06), STEEL, { y: yy, z: -0.5 });
    for (let k = 0; k < 4; k++) add(ring, box(0.2, 0.16, 0.04), tone(STEEL, 0.7 + rng() * 0.2), { x: -0.45 + k * 0.3, y: 1.15, z: -0.5, shadow: false });
    for (let k = 0; k < 5; k++) add(ring, box(0.18, 0.06, 0.05), GOLD, { x: -0.3 + (k % 3) * 0.2 + (k > 2 ? 0.1 : 0), y: 0.62 + (k > 2 ? 0.06 : 0), z: -0.49, shadow: false });
    add(ring, box(2.6, 0.12, 0.2), tone(STEEL, 0.7), { y: 0.06, z: -0.5 }); // the sill plate
    R.add(ring, W - 0.25, st.table.v, 0, 'board');
    R.solid(W - 0.4, st.table.v, { hu: 0.15, hv: 1.15 }, 2.4);
    // the leaf: hinged on its back (+v) side, swung open past the square into the room
    const leaf = new THREE.Group();
    const L = new THREE.Group();
    add(L, cyl(0.95, 0.95, 0.4, 20), STEEL, { x: -0.98, y: 0, rx: HALF });
    add(L, hoop(0.95, 0.05, 24, 4), tone(STEEL, 1.15), { x: -0.98, z: 0.21 });
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      add(L, cyl(0.04, 0.04, 0.24, 6), 0xd8d8d0, { x: -0.98 + Math.cos(a) * 0.95, y: Math.sin(a) * 0.95, z: 0, rz: a + HALF, shadow: false }); // the bolts
    }
    add(L, hoop(0.3, 0.03, 14, 4), BRASS, { x: -0.98, z: 0.25 });
    for (let k = 0; k < 3; k++) add(L, box(0.62, 0.035, 0.035), BRASS, { x: -0.98, z: 0.27, rz: (k * Math.PI) / 3 });
    // the time lock on its back: three clock dials under glass
    add(L, box(0.62, 0.26, 0.1), BRASS, { x: -0.98, y: 0.1, z: -0.25 });
    for (let k = 0; k < 3; k++) add(L, cyl(0.07, 0.07, 0.02, 10), PAPER, { x: -1.18 + k * 0.2, y: 0.1, z: -0.31, rx: HALF, shadow: false });
    add(L, box(0.16, 1.8, 0.16), tone(STEEL, 0.75), { x: 0, y: 0 }); // the hinge post
    L.position.set(0, cy, 0);
    leaf.add(L);
    leaf.rotation.y = 1.95;
    const hv = st.table.v + 1.02;
    R.add(leaf, W - 0.5, hv, 0, 'board');
    R.solid(W - 0.95, hv + 0.45, { hu: 0.62, hv: 0.5 }, 2.2);
  }

  // the counting table in the lab's middle: coins counted out in columns, a scale, a cashbox, a lamp
  const count = new THREE.Group();
  benchTop(count, { h: 0.84, w: 1.5, d: 0.9, color: OAK_DARK, top: OAK });
  for (let c = 0; c < 5; c++) coins(count, -0.55 + c * 0.25, 0.88, -0.25, rng, 4);
  ledger(count, { x: 0.3, y: 0.88, z: 0.15, w: 0.44, d: 0.3, cover: LEATHER_BLUE });
  add(count, box(0.3, 0.14, 0.22), 0x4a3a2a, { x: -0.45, y: 0.95, z: 0.18 });
  add(count, box(0.3, 0.02, 0.22), BRASS, { x: -0.45, y: 1.03, z: 0.18 });
  add(count, cyl(0.05, 0.07, 0.3, 8), BRASS, { x: 0.62, y: 1.03, z: -0.3 });
  lit(count, ball(0.06, 6, 4), GLOW_WARM, { x: 0.62, y: 1.21, z: -0.3 });
  R.add(count, 8.6, 5.4, 0, 'far');
  R.solid(8.6, 5.4, { hu: 0.48, hv: 0.78 }, 1.0);
  R.person('worker', 9.45, 5.4, { u: 8.6, v: 5.4 }, { woman: false, chore: 'tally', name: 'Edwin', title: 'a clerk counting the till', lines: ['I count the till twice, once each way. If both counts agree with the register, the drawer balances.', 'Cash over or short by a few cents happens. Short by the same amount every week is a story worth reading.'] });

  // the exhibits as the real things: the bead-wall, the great double-entry ledger on its lectern, the audit trail
  const wall = new THREE.Group();
  for (const s of [-1, 1]) add(wall, box(0.1, 2.15, 0.12), OAK_DARK, { x: s * 0.95, y: 1.07 });
  abacus(wall, { w: 1.78, h: 1.5, rows: 10, y: 0.5, z: 0, r: 0.05, rng, beads: 12, frame: BRASS });
  add(wall, box(2.0, 0.1, 0.16), OAK_DARK, { y: 2.12 });
  asExhibit(R, 0, wall, { hu: 1.0, hv: 0.2, h: 2.2 });

  const lectern = new THREE.Group();
  add(lectern, box(0.5, 0.95, 0.4), OAK, { y: 0.48 });
  add(lectern, box(0.8, 0.06, 0.6), OAK_DARK, { y: 1.0, rx: 0.25 });
  ledger(lectern, { y: 1.06, z: 0.0, w: 0.76, d: 0.54, rx: 0.25, cover: LEATHER_GREEN, lines: 9 });
  asExhibit(R, 1, lectern, { hu: 0.45, hv: 0.35, h: 1.3 });

  const trail = new THREE.Group();
  const f = standBoard(trail, { w: 1.2, h: 0.95, color: OAK_DARK, face: 0xc8a46a }); // a cork board
  const papers = [[-0.42, 0.25], [-0.12, -0.2], [0.2, 0.22], [0.44, -0.18]];
  for (const [px, py] of papers) {
    add(trail, box(0.2, 0.26, 0.01), PAPER, { x: px, y: f.y0 + 0.48 + py, z: f.z + 0.01, shadow: false });
    add(trail, ball(0.018, 5, 3), 0xc8102e, { x: px, y: f.y0 + 0.48 + py + 0.11, z: f.z + 0.025, shadow: false });
  }
  for (let k = 0; k < papers.length - 1; k++) stroke(trail, [papers[k][0], f.y0 + 0.59 + papers[k][1]], [papers[k + 1][0], f.y0 + 0.59 + papers[k + 1][1]], f.z + 0.03, 0xc8102e, 0.012);
  asExhibit(R, 2, trail, { hu: 0.62, hv: 0.3, h: 2.0 });

  // brass and oak: a cabinet of the year's ledgers by the board wall's corner, and two students at their sums
  R.put(PR.shelf({ w: 1.2, h: 1.9, with: 'books', color: OAK, rng }), 6.6, 9.4, { turn: 'front' });
  student(R, P, 3, { woman: true, chore: null });
  student(R, P, 4, { woman: false });
}

// ======================================================================================
// THE TRADING FLOOR — finance (the Exchange): the tall clacking price board, the order desk with its slates,
// a trading post in the middle with its traders, the ticker machine curling paper tape; Odalys the
// market-maker, Winston the floor clerk
// ======================================================================================
function priceRows(g, { rows = 6, w = 1.6, x = 0, y0 = 1.2, y1 = 2.9, z = 0, rng }) {
  for (let r = 0; r < rows; r++) {
    const y = y1 - ((r + 0.5) * (y1 - y0)) / rows;
    // the name (amber), the bid and the ask (green or red), an arrow
    lit(g, box(w * 0.28, 0.08, 0.01), GLOW_AMBER, { x: x - w * 0.32, y, z });
    const up = rng() < 0.6;
    lit(g, box(w * 0.2, 0.08, 0.01), up ? GLOW_GREEN : GLOW_RED, { x: x + w * 0.02, y, z });
    lit(g, box(w * 0.2, 0.08, 0.01), up ? GLOW_GREEN : GLOW_RED, { x: x + w * 0.26, y, z });
    lit(g, new THREE.ConeGeometry(0.04, 0.08, 3), up ? GLOW_GREEN : GLOW_RED, { x: x + w * 0.44, y, z, rz: up ? 0 : Math.PI });
  }
}
function trading(R, rng, P) {
  const W = R.W;
  // the demonstration table: a little bronze bull and bear, a sheaf of share certificates, the opening bell
  const demo = new THREE.Group();
  add(demo, box(0.22, 0.1, 0.1), 0x7a5a3a, { x: -0.45, y: 0.12 });
  add(demo, box(0.08, 0.08, 0.08), 0x7a5a3a, { x: -0.33, y: 0.17 });
  for (const s of [-1, 1]) add(demo, new THREE.ConeGeometry(0.015, 0.07, 4), 0xd8c8a0, { x: -0.3, y: 0.23, z: s * 0.03, rx: s * 0.6 });
  add(demo, box(0.2, 0.12, 0.12), 0x4a3426, { x: -0.1, y: 0.13 });
  add(demo, ball(0.06, 6, 4), 0x4a3426, { x: 0.02, y: 0.16 });
  for (let k = 0; k < 4; k++) add(demo, box(0.3, 0.012, 0.22), k % 2 ? 0xf2e8cc : 0xe8d8b0, { x: 0.3, y: 0.01 + k * 0.012, z: 0.1, ry: (rng() - 0.5) * 0.3, shadow: false });
  add(demo, box(0.26, 0.006, 0.18), GOLD, { x: 0.3, y: 0.06, z: 0.1, shadow: false });
  add(demo, cyl(0.06, 0.09, 0.08, 10), BRASS, { x: 0.45, y: 0.04, z: -0.3 });
  add(demo, cyl(0.01, 0.01, 0.16, 5), OAK_DARK, { x: 0.45, y: 0.16, z: -0.3 });
  onDemo(R, demo);

  // station 1, the price board: tall in its brass frame on the far wall, a console of slates under it
  const board = new THREE.Group();
  add(board, box(1.9, 2.15, 0.08), 0x1a1c20, { y: 2.05, z: -0.5 });
  add(board, box(2.0, 0.1, 0.12), BRASS, { y: 3.15, z: -0.48 });
  add(board, box(2.0, 0.1, 0.12), BRASS, { y: 0.95, z: -0.48 });
  for (const s of [-1, 1]) add(board, box(0.08, 2.3, 0.12), BRASS, { x: s * 0.98, y: 2.05, z: -0.48 });
  priceRows(board, { rows: 8, w: 1.7, y0: 1.05, y1: 3.0, z: -0.45, rng });
  board.add(halo(GLOW_AMBER, 2.2, { y: 2.0, z: -0.2, opacity: 0.18 }));
  benchTop(board, { h: 0.9, w: 1.6, d: 0.42, z: -0.32, color: OAK_DARK, top: OAK });
  slate(board, { w: 0.42, h: 0.26, x: -0.4, y: 0.94, z: -0.3, color: GLOW_GREEN, lines: 4, rng });
  slate(board, { w: 0.42, h: 0.26, x: 0.4, y: 0.94, z: -0.3, color: GLOW_AMBER, lines: 4, rng });
  atStation(R, 1, board, { h: 3.2, hu: 0.25, hv: 1.0 });

  // station 2, the order desk: a counter of slates, the order tickets on their spike, a telephone, a stamp
  const desk = new THREE.Group();
  const top = benchTop(desk, { h: 1.0, color: OAK_DARK, top: OAK });
  slate(desk, { w: 0.5, h: 0.3, x: -0.35, y: top, z: -0.15, color: GLOW_BLUE, lines: 4, rng });
  slate(desk, { w: 0.5, h: 0.3, x: 0.3, y: top, z: -0.15, color: GLOW_GREEN, grid: true });
  add(desk, cyl(0.006, 0.006, 0.22, 4), IRON, { x: 0.6, y: top + 0.11, z: 0.18 });
  for (let k = 0; k < 5; k++) add(desk, box(0.12, 0.004, 0.08), k % 2 ? 0xf0e0b0 : PAPER, { x: 0.6, y: top + 0.03 + k * 0.03, z: 0.18, ry: rng(), shadow: false });
  add(desk, cyl(0.05, 0.07, 0.03, 8), 0x1a1a1a, { x: -0.62, y: top + 0.015, z: 0.15 }); // the telephone's foot
  add(desk, cyl(0.015, 0.015, 0.24, 5), 0x1a1a1a, { x: -0.62, y: top + 0.14, z: 0.15 });
  add(desk, cyl(0.03, 0.04, 0.06, 8), 0x1a1a1a, { x: -0.62, y: top + 0.28, z: 0.15 });
  add(desk, box(0.03, 0.12, 0.03), 0x1a1a1a, { x: -0.55, y: top + 0.18, z: 0.18, rz: 0.2 });
  add(desk, box(0.05, 0.08, 0.05), OAK_DARK, { x: -0.1, y: top + 0.04, z: 0.22 });
  atStation(R, 2, desk, { h: 1.3 });

  // the trading post in the lab's middle: a round counter, the pole and its crown of four screens
  const post = new THREE.Group();
  add(post, cyl(0.78, 0.82, 1.0, 14), OAK_DARK, { y: 0.5 });
  add(post, cyl(0.86, 0.86, 0.07, 14), OAK, { y: 1.03 });
  add(post, hoop(0.86, 0.025, 20, 4), BRASS, { y: 1.07, rx: HALF });
  add(post, cyl(0.08, 0.08, 1.5, 6), BRASS, { y: 1.8 });
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    const sx = Math.sin(a) * 0.32;
    const sz = Math.cos(a) * 0.32;
    add(post, box(0.56, 0.4, 0.05), 0x1e2226, { x: sx, y: 2.45, z: sz, ry: a });
    const scr = new THREE.Group();
    priceRows(scr, { rows: 4, w: 0.48, y0: -0.16, y1: 0.16, z: 0.03, rng });
    scr.position.set(sx, 2.45, sz);
    scr.rotation.y = a;
    post.add(scr);
  }
  slate(post, { w: 0.34, h: 0.22, x: 0.0, y: 1.07, z: 0.55, color: GLOW_GREEN, lines: 3, rng });
  R.add(post, 8.7, 5.5, 0, 'far');
  R.solid(8.7, 5.5, 0.86, 1.4);
  R.person('worker', 8.7, 4.25, { u: 8.7, v: 5.5 }, { woman: false, chore: 'tally', name: 'Theo', title: 'a trader at the post', lines: ['I buy when I can name the price I would pay, and I write down why before I trade. Then I read it after.', 'The hardest trade is selling a loser. Pride wants to wait for it to come back.'] });
  R.person('worker', 8.7, 6.75, { u: 8.7, v: 5.5 }, { woman: true, chore: 'tally' });

  // over the door, the long ticker band on the front wall
  const band = new THREE.Group();
  add(band, box(9.4, 0.32, 0.06), 0x1a1c20, { y: 3.05 });
  for (let k = 0; k < 22; k++) lit(band, box(0.22 + rng() * 0.12, 0.08, 0.01), rng() < 0.6 ? GLOW_GREEN : rng() < 0.5 ? GLOW_RED : GLOW_AMBER, { x: -4.5 + k * 0.42, y: 3.05, z: 0.035 });
  R.add(band, 7.2, 0.3, 0, 'back');

  // the exhibits as the things themselves: a bid-and-ask board, the ticker under its glass bell spilling tape,
  // the yield curve on an easel
  const bidask = new THREE.Group();
  const f0 = standBoard(bidask, { w: 1.0, h: 0.85, face: 0x1a1c20 });
  lit(bidask, box(0.34, 0.07, 0.01), GLOW_AMBER, { x: -0.2, y: f0.y1 - 0.12, z: f0.z });
  lit(bidask, box(0.34, 0.07, 0.01), GLOW_AMBER, { x: 0.22, y: f0.y1 - 0.12, z: f0.z });
  for (let k = 0; k < 4; k++) {
    lit(bidask, box(0.3, 0.06, 0.01), GLOW_GREEN, { x: -0.2, y: f0.y1 - 0.3 - k * 0.14, z: f0.z });
    lit(bidask, box(0.3, 0.06, 0.01), GLOW_RED, { x: 0.22, y: f0.y1 - 0.3 - k * 0.14, z: f0.z });
  }
  asExhibit(R, 0, bidask, { hu: 0.55, hv: 0.3 });

  const ticker = new THREE.Group();
  add(ticker, cyl(0.28, 0.32, 0.95, 10), OAK_DARK, { y: 0.48 });
  add(ticker, cyl(0.3, 0.3, 0.05, 12), BRASS, { y: 0.98 });
  add(ticker, cyl(0.12, 0.16, 0.12, 10), 0x2a2a2a, { y: 1.07 });
  add(ticker, cyl(0.07, 0.07, 0.1, 10), BRASS, { y: 1.18, rz: HALF });
  add(ticker, cyl(0.24, 0.24, 0.42, 12), 0xd8eef0, { y: 1.23 }); // the glass bell
  add(ticker, ball(0.24, 12, 5), 0xd8eef0, { y: 1.44 });
  for (let k = 0; k < 7; k++) add(ticker, box(0.05, 0.003, 0.16), PAPER, { x: 0.18 + k * 0.03, y: 1.0 - k * 0.12, z: 0.18 + Math.sin(k) * 0.06, rz: -1.2, shadow: false }); // the tape
  add(ticker, cyl(0.2, 0.16, 0.24, 8), 0x8a6a3a, { x: 0.45, y: 0.12, z: 0.1 }); // its basket
  for (let k = 0; k < 4; k++) add(ticker, box(0.16, 0.005, 0.05), PAPER, { x: 0.43 + (rng() - 0.5) * 0.1, y: 0.25, z: 0.08 + (rng() - 0.5) * 0.1, ry: rng() * 3, shadow: false });
  asExhibit(R, 1, ticker, { hu: 0.65, hv: 0.36, h: 1.6 });

  const curve = new THREE.Group();
  const f2 = standBoard(curve, { w: 1.1, h: 0.95 });
  stroke(curve, [-0.45, f2.y0 + 0.1], [0.45, f2.y0 + 0.1], f2.z + 0.005, INK, 0.015);
  stroke(curve, [-0.45, f2.y0 + 0.1], [-0.45, f2.y1 - 0.08], f2.z + 0.005, INK, 0.015);
  const pts = [[-0.42, 0.35], [-0.3, 0.52], [-0.15, 0.62], [0.05, 0.69], [0.25, 0.73], [0.42, 0.75]];
  for (let k = 0; k < pts.length - 1; k++) stroke(curve, [pts[k][0], f2.y0 + pts[k][1]], [pts[k + 1][0], f2.y0 + pts[k + 1][1]], f2.z + 0.01, 0x2f6a3a, 0.03);
  const inv = [[-0.42, 0.62], [-0.25, 0.55], [0.0, 0.46], [0.42, 0.42]];
  for (let k = 0; k < inv.length - 1; k++) stroke(curve, [inv[k][0], f2.y0 + inv[k][1]], [inv[k + 1][0], f2.y0 + inv[k + 1][1]], f2.z + 0.01, 0xa8322a, 0.02);
  asExhibit(R, 2, curve, { hu: 0.6, hv: 0.3 });
  student(R, P, 1, { woman: true });
}

// ======================================================================================
// THE DATA ROOM — statistics & analytics (the Exchange, upstairs): the wall of glowing charts, the long table
// of slates in spreadsheets, the model whiteboard; Corinne the analyst, Bao at his dashboard
// ======================================================================================
function chartTile(g, kind, x, y, z, w, h, rng) {
  add(g, box(w, h, 0.02), 0x161a1e, { x, y, z, shadow: false });
  const z1 = z + 0.015;
  if (kind === 'bars') {
    for (let k = 0; k < 5; k++) {
      const bh = (0.2 + rng() * 0.7) * (h - 0.1);
      lit(g, box(w / 8, bh, 0.01), [GLOW_BLUE, GLOW_AMBER, GLOW_GREEN][k % 3], { x: x - w / 2 + w / 7 + (k * w) / 6, y: y - h / 2 + 0.05 + bh / 2, z: z1 });
    }
  } else if (kind === 'line') {
    let px = x - w / 2 + 0.05;
    let py = y - h / 2 + 0.08;
    for (let k = 1; k <= 7; k++) {
      const nx = x - w / 2 + 0.05 + (k * (w - 0.1)) / 7;
      const ny = y - h / 2 + 0.08 + (k / 7) * (h - 0.2) * 0.8 + (rng() - 0.5) * 0.06;
      glowStroke(g, [px, py], [nx, ny], z1, GLOW_GREEN, 0.018);
      px = nx;
      py = ny;
    }
  } else if (kind === 'pie') {
    const r = Math.min(w, h) * 0.38;
    const seg = [0, 0.42, 0.7, 0.88, 1];
    const cols = [GLOW_BLUE, GLOW_AMBER, GLOW_GREEN, GLOW_RED];
    for (let k = 0; k < 4; k++) lit(g, new THREE.CircleGeometry(r, 12, seg[k] * Math.PI * 2, (seg[k + 1] - seg[k]) * Math.PI * 2 - 0.05), cols[k], { x, y, z: z1 });
  } else if (kind === 'scatter') {
    for (let k = 0; k < 14; k++) {
      const t = rng();
      lit(g, box(0.025, 0.025, 0.01), GLOW_SLATE, { x: x - w / 2 + 0.08 + t * (w - 0.16), y: y - h / 2 + 0.08 + t * (h - 0.2) * 0.8 + (rng() - 0.5) * 0.12, z: z1 });
    }
  } else {
    // a big number, its label under it
    for (let k = 0; k < 3; k++) lit(g, box(w * 0.18, h * 0.42, 0.01), GLOW_AMBER, { x: x - w * 0.22 + k * w * 0.22, y: y + h * 0.08, z: z1 });
    lit(g, box(w * 0.6, 0.03, 0.01), GLOW_SLATE, { x, y: y - h * 0.3, z: z1 });
  }
}
function dataroom(R, rng, P) {
  litDesks(R, rng, { color: GLOW_GREEN, grid: true });
  // the demonstration table: a slate of a dashboard, a stack of survey forms, a pair of dice
  const demo = new THREE.Group();
  slate(demo, { w: 0.5, h: 0.32, x: -0.2, z: -0.1, color: GLOW_BLUE, grid: true });
  for (let k = 0; k < 6; k++) add(demo, box(0.21, 0.004, 0.28), PAPER, { x: 0.38, y: 0.003 + k * 0.004, z: 0.12, ry: (rng() - 0.5) * 0.2, shadow: false });
  for (const [dx, ry] of [[0.05, 0.3], [0.13, 1.1]]) add(demo, box(0.05, 0.05, 0.05), 0xf2efe6, { x: dx, y: 0.025, z: 0.25, ry });
  onDemo(R, demo);

  // station 1, the data wall: six chart tiles glowing on a dark panel, a narrow console beneath
  const wall = new THREE.Group();
  add(wall, box(1.65, 1.65, 0.06), 0x22262a, { y: 2.0, z: -0.52 });
  const kinds = ['bars', 'line', 'pie', 'kpi', 'scatter', 'bars'];
  for (let k = 0; k < 6; k++) chartTile(wall, kinds[k], -0.53 + (k % 3) * 0.53, 2.38 - Math.floor(k / 3) * 0.76, -0.48, 0.48, 0.68, rng);
  wall.add(halo(GLOW_BLUE, 2.0, { y: 2.0, z: -0.2, opacity: 0.16 }));
  benchTop(wall, { h: 0.82, w: 1.5, d: 0.45, z: -0.3 });
  add(wall, box(0.6, 0.03, 0.2), 0x22262a, { y: 0.88, z: -0.2 });
  atStation(R, 1, wall, { h: 2.9, hu: 0.3, hv: 0.85 });

  // station 2, the model whiteboard: axes, points, the fitted line, the equation, a tray of markers
  const wb = new THREE.Group();
  const f = standBoard(wb, { w: 1.5, h: 1.1, foot: 0.8, color: 0x9a9a9a, face: 0xf8f8f4 });
  stroke(wb, [-0.62, f.y0 + 0.12], [0.1, f.y0 + 0.12], f.z, INK, 0.012);
  stroke(wb, [-0.62, f.y0 + 0.12], [-0.62, f.y1 - 0.1], f.z, INK, 0.012);
  for (let k = 0; k < 12; k++) {
    const t = rng();
    add(wb, box(0.022, 0.022, 0.006), 0x2a5ab0, { x: -0.58 + t * 0.62, y: f.y0 + 0.18 + t * 0.7 + (rng() - 0.5) * 0.14, z: f.z, shadow: false });
  }
  stroke(wb, [-0.6, f.y0 + 0.17], [0.08, f.y0 + 0.93], f.z + 0.002, 0xc0302a, 0.018);
  for (let k = 0; k < 4; k++) stroke(wb, [0.2, f.y1 - 0.2 - k * 0.16], [0.2 + 0.32 + (k % 2) * 0.1, f.y1 - 0.2 - k * 0.16], f.z, k ? INK : 0x2a5ab0, 0.02);
  add(wb, box(1.4, 0.04, 0.08), 0x9a9a9a, { y: f.y0 - 0.02, z: 0.06 });
  for (let k = 0; k < 3; k++) add(wb, cyl(0.012, 0.012, 0.12, 5), [0x2a5ab0, 0xc0302a, INK][k], { x: -0.2 + k * 0.08, y: f.y0 + 0.02, z: 0.07, rz: HALF, shadow: false });
  atStation(R, 2, wb, { h: 2.0, hu: 0.25, hv: 0.8 });

  // the exhibits: a Galton board (the bell curve made by falling beads), four little plots, the bomber
  const galton = new THREE.Group();
  add(galton, box(0.9, 1.5, 0.06), OAK, { y: 1.0, z: -0.06 });
  add(galton, box(0.94, 0.08, 0.12), OAK_DARK, { y: 0.24 });
  for (const s of [-1, 1]) add(galton, box(0.06, 1.85, 0.12), OAK_DARK, { x: s * 0.47, y: 0.92 });
  for (let r = 0; r < 7; r++) for (let k = 0; k <= r; k++) add(galton, cyl(0.01, 0.01, 0.06, 4), BRASS, { x: (k - r / 2) * 0.085, y: 1.62 - r * 0.07, z: 0.0, rx: HALF, shadow: false });
  const heights = [1, 3, 7, 10, 7, 3, 1];
  for (let b = 0; b < 7; b++) {
    const x = (b - 3) * 0.11;
    add(galton, box(0.008, 0.5, 0.05), BRASS, { x: x + 0.055, y: 0.53, z: 0.0, shadow: false });
    for (let k = 0; k < heights[b]; k++) add(galton, ball(0.022, 5, 3), 0x2a2a2a, { x, y: 0.3 + k * 0.045, z: 0.01, shadow: false });
  }
  add(galton, box(0.84, 1.45, 0.01), 0xd8eef0, { y: 1.0, z: 0.04, shadow: false });
  asExhibit(R, 0, galton, { hu: 0.48, hv: 0.25, h: 1.9 });

  const quartet = new THREE.Group();
  const fq = standBoard(quartet, { w: 1.0, h: 1.0 });
  for (let p = 0; p < 4; p++) {
    const cx = -0.24 + (p % 2) * 0.48;
    const cy = fq.y0 + 0.74 - Math.floor(p / 2) * 0.48;
    stroke(quartet, [cx - 0.18, cy - 0.17], [cx + 0.18, cy - 0.17], fq.z, INK, 0.008);
    stroke(quartet, [cx - 0.18, cy - 0.17], [cx - 0.18, cy + 0.17], fq.z, INK, 0.008);
    stroke(quartet, [cx - 0.16, cy - 0.12], [cx + 0.16, cy + 0.1], fq.z, 0xc0302a, 0.008);
    for (let k = 0; k < 8; k++) {
      const t = k / 7;
      let py;
      if (p === 0) py = -0.1 + t * 0.2 + (rng() - 0.5) * 0.08;
      else if (p === 1) py = 0.12 - (t - 0.6) * (t - 0.6) * 0.7;
      else if (p === 2) py = k === 5 ? 0.14 : -0.1 + t * 0.14;
      else py = k === 7 ? 0.14 : -0.1 + (rng() - 0.5) * 0.04;
      const px = p === 3 ? (k === 7 ? 0.14 : -0.1) : -0.15 + t * 0.3;
      add(quartet, box(0.02, 0.02, 0.006), 0x2a5ab0, { x: cx + px, y: cy + py, z: fq.z + 0.004, shadow: false });
    }
  }
  asExhibit(R, 1, quartet, { hu: 0.55, hv: 0.3 });

  const bomber = new THREE.Group();
  add(bomber, box(0.66, 0.08, 0.6), 0x8a6a3a, { y: 0.04 });
  add(bomber, box(0.54, 0.84, 0.5), 0xd8c49a, { y: 0.48 });
  add(bomber, box(0.64, 0.07, 0.58), 0x8a6a3a, { y: 0.93 });
  const plane = new THREE.Group();
  add(plane, cyl(0.035, 0.025, 0.5, 8), 0x6a7060, { rx: HALF });
  add(plane, box(0.62, 0.012, 0.09), 0x6a7060, { z: 0.03 });
  add(plane, box(0.2, 0.01, 0.06), 0x6a7060, { z: -0.22 });
  add(plane, box(0.01, 0.08, 0.06), 0x6a7060, { y: 0.04, z: -0.22 });
  for (let k = 0; k < 14; k++) add(plane, ball(0.012, 4, 3), 0xc0302a, { x: (rng() - 0.5) * 0.56, y: 0.012, z: 0.03 + (rng() - 0.5) * 0.06, shadow: false });
  plane.position.y = 1.15;
  plane.rotation.y = 0.5;
  bomber.add(plane);
  asExhibit(R, 2, bomber, { hu: 0.4, hv: 0.35, h: 1.3 });
}

// ======================================================================================
// THE BOARDROOM — management (the Guild Hall): the oak table, the wall of project cards, the brass org chart;
// Rashid the team lead, Delphine the project coordinator
// ======================================================================================
function boardroom(R, rng, P) {
  // the demonstration table: an hourglass (every meeting ends on time), the agenda, a stack of folders
  const demo = new THREE.Group();
  add(demo, cyl(0.08, 0.08, 0.02, 8), OAK_DARK, { x: -0.4 });
  add(demo, cyl(0.08, 0.08, 0.02, 8), OAK_DARK, { x: -0.4, y: 0.32 });
  add(demo, new THREE.ConeGeometry(0.065, 0.15, 8), 0xd8eef0, { x: -0.4, y: 0.235, rx: Math.PI });
  add(demo, new THREE.ConeGeometry(0.065, 0.15, 8), 0xd8eef0, { x: -0.4, y: 0.085 });
  add(demo, new THREE.ConeGeometry(0.05, 0.08, 8), 0xe0c890, { x: -0.4, y: 0.05 });
  for (const s of [-1, 1]) add(demo, box(0.012, 0.3, 0.012), OAK_DARK, { x: -0.4 + s * 0.07, y: 0.16 });
  add(demo, box(0.22, 0.004, 0.3), PAPER, { x: 0.0, y: 0.003, z: 0.1, shadow: false });
  for (let k = 0; k < 5; k++) add(demo, box(0.14, 0.003, 0.01), INK, { x: 0.0, y: 0.007, z: 0.0 + k * 0.05, shadow: false });
  for (let k = 0; k < 4; k++) add(demo, box(0.24, 0.025, 0.32), [NAVY, GOLD, LEATHER_RED, LEATHER_GREEN][k], { x: 0.4, y: 0.013 + k * 0.026, z: -0.05, ry: (rng() - 0.5) * 0.2 });
  onDemo(R, demo);

  // station 1, the boardroom table: an oak table with its chair, the carafe and glasses, papers at each place
  const tbl = new THREE.Group();
  add(tbl, box(1.5, 0.07, 0.9), OAK, { y: 0.76 });
  add(tbl, box(1.56, 0.03, 0.96), OAK_DARK, { y: 0.72 });
  for (const s of [-1, 1]) add(tbl, box(0.12, 0.7, 0.7), OAK_DARK, { x: s * 0.6, y: 0.36 });
  add(tbl, cyl(0.05, 0.06, 0.24, 8), 0xc8e4ec, { y: 0.92 });
  for (const [x, z] of [[-0.5, 0.25], [-0.15, 0.3], [0.2, 0.25], [0.5, -0.2]]) {
    add(tbl, cyl(0.03, 0.025, 0.09, 6), 0xd8eef0, { x, y: 0.845, z });
    add(tbl, box(0.2, 0.004, 0.27), PAPER, { x: x - 0.02, y: 0.8, z: z - 0.18, ry: (rng() - 0.5) * 0.3, shadow: false });
  }
  add(tbl, box(0.3, 0.06, 0.04), BRASS, { x: 0.0, y: 0.83, z: -0.35 });
  chair(tbl, { x: 0.95, z: 0.0, ry: -HALF, color: OAK_DARK });
  atStation(R, 1, tbl, { h: 1.0, hu: 0.48, hv: 0.77 });
  R.solid(R.station(1).table.u, R.station(1).table.v + 0.95, 0.28, 1.0);

  // station 2, the project wall: a cork wall of cards in three columns, the red thread of the critical path
  const pw = new THREE.Group();
  add(pw, box(1.6, 1.7, 0.05), 0xc8a46a, { y: 1.75, z: -0.52 });
  add(pw, box(1.68, 1.78, 0.03), OAK_DARK, { y: 1.75, z: -0.55 });
  const cols = [0xf2d24a, 0x8ad0e8, 0xf0a0a0, 0xa8e0a0];
  for (let c = 0; c < 3; c++) {
    add(pw, box(0.44, 0.1, 0.01), NAVY, { x: -0.52 + c * 0.52, y: 2.5, z: -0.49, shadow: false });
    const n = [5, 3, 4][c];
    for (let k = 0; k < n; k++) add(pw, box(0.36, 0.2, 0.01), cols[Math.floor(rng() * 4)], { x: -0.52 + c * 0.52 + (rng() - 0.5) * 0.04, y: 2.3 - k * 0.27, z: -0.49, rz: (rng() - 0.5) * 0.08, shadow: false });
  }
  const path = [[-0.52, 2.3], [-0.52, 1.76], [0.0, 2.03], [0.52, 1.49]];
  for (let k = 0; k < path.length - 1; k++) stroke(pw, path[k], path[k + 1], -0.47, 0xc8102e, 0.012);
  benchTop(pw, { h: 0.8, w: 1.4, d: 0.42, z: -0.3, color: OAK_DARK, top: OAK });
  for (let k = 0; k < 6; k++) add(pw, box(0.08, 0.004, 0.08), cols[k % 4], { x: -0.5 + k * 0.18, y: 0.845, z: -0.25, shadow: false });
  atStation(R, 2, pw, { h: 2.6, hu: 0.3, hv: 0.85 });

  // the exhibits: the brass org chart, the Gantt board, the SWOT board on a lectern
  const org = new THREE.Group();
  for (const s of [-1, 1]) add(org, box(0.07, 2.0, 0.07), OAK_DARK, { x: s * 0.5, y: 1.0 });
  add(org, box(1.1, 1.3, 0.04), NAVY, { y: 1.35, z: -0.03 });
  const plate = (x, y) => add(org, box(0.22, 0.1, 0.02), BRASS, { x, y, z: 0.0 });
  plate(0, 1.85);
  for (const x of [-0.3, 0, 0.3]) plate(x, 1.45);
  for (const x of [-0.4, -0.2, 0.2, 0.4]) plate(x, 1.0);
  add(org, box(0.6, 0.012, 0.01), BRASS, { y: 1.65, z: 0.0 });
  add(org, box(0.012, 0.15, 0.01), BRASS, { y: 1.74, z: 0.0 });
  for (const x of [-0.3, 0, 0.3]) add(org, box(0.012, 0.17, 0.01), BRASS, { x, y: 1.57, z: 0.0 });
  add(org, box(0.8, 0.012, 0.01), BRASS, { y: 1.22, z: 0.0 });
  for (const x of [-0.4, -0.2, 0.2, 0.4]) add(org, box(0.012, 0.16, 0.01), BRASS, { x, y: 1.13, z: 0.0 });
  asExhibit(R, 0, org, { hu: 0.58, hv: 0.25 });

  const gantt = new THREE.Group();
  const fg = standBoard(gantt, { w: 1.1, h: 0.9 });
  for (let k = 0; k < 6; k++) {
    const x0 = -0.45 + k * 0.12 + (k > 3 ? 0.05 : 0);
    const len = 0.18 + rng() * 0.2;
    add(gantt, box(len, 0.07, 0.01), k === 1 || k === 3 || k === 5 ? 0xc8102e : 0x2a5ab0, { x: x0 + len / 2, y: fg.y1 - 0.12 - k * 0.12, z: fg.z + 0.004, shadow: false });
  }
  for (let k = 0; k < 6; k++) stroke(gantt, [-0.48 + k * 0.19, fg.y0 + 0.05], [-0.48 + k * 0.19, fg.y1 - 0.05], fg.z, 0xc8c0a8, 0.006);
  asExhibit(R, 1, gantt, { hu: 0.6, hv: 0.3 });

  const swot = new THREE.Group();
  add(swot, box(0.5, 0.85, 0.4), OAK, { y: 0.43 });
  const quad = [0x8ad0a0, 0xf0c070, 0x8ac0e8, 0xe89090];
  for (let k = 0; k < 4; k++) add(swot, box(0.3, 0.02, 0.22), quad[k], { x: -0.16 + (k % 2) * 0.32, y: 0.92 + (k < 2 ? 0.03 : -0.03), z: k < 2 ? -0.12 : 0.12, rx: 0.25 });
  asExhibit(R, 2, swot, { hu: 0.4, hv: 0.3, h: 1.1 });
  student(R, P, 2, { woman: false });
  student(R, P, 5, { woman: true });
}

// ======================================================================================
// THE WAREHOUSE — supply chain (the Guild Hall, upstairs): pallets and crates on their rack, the rolling
// ladder, the model shipping container, the manifest desk and its brass scanner; Hadiza the dock clerk,
// Marcus the customs broker
// ======================================================================================
function pallet(g, x, y, z, ry = 0) {
  const p = new THREE.Group();
  for (const dz of [-0.45, 0, 0.45]) add(p, box(1.1, 0.1, 0.12), OAK_PALE, { y: 0.05, z: dz });
  for (let k = 0; k < 5; k++) add(p, box(0.16, 0.03, 1.1), tone(OAK_PALE, 1.05), { x: -0.45 + k * 0.225, y: 0.115 });
  p.position.set(x, y, z);
  p.rotation.y = ry;
  g.add(p);
  return 0.13;
}
function crateBox(g, x, y, z, w, h, d, color, label = true) {
  add(g, box(w, h, d), color, { x, y: y + h / 2, z });
  add(g, box(w + 0.02, 0.04, d + 0.02), tone(color, 0.8), { x, y: y + h - 0.04, z, shadow: false });
  add(g, box(w + 0.02, 0.04, d + 0.02), tone(color, 0.8), { x, y: y + 0.04, z, shadow: false });
  if (label) add(g, box(w * 0.45, h * 0.3, 0.005), PAPER, { x, y: y + h * 0.55, z: z + d / 2 + 0.003, shadow: false });
}
function warehouse(R, rng, P) {
  const W = R.W;
  // the demonstration table: a parcel with its label, a tape gun, the scanner pointed at a barcode
  const demo = new THREE.Group();
  crateBox(demo, -0.3, 0, 0.0, 0.34, 0.24, 0.3, 0xc49a5a);
  for (let k = 0; k < 9; k++) add(demo, box(0.006 + (k % 3) * 0.004, 0.06, 0.004), INK, { x: -0.36 + k * 0.014, y: 0.13, z: 0.156, shadow: false });
  add(demo, box(0.08, 0.14, 0.04), 0x2a2a2a, { x: 0.15, y: 0.07, z: 0.1, rz: 0.3 });
  add(demo, box(0.14, 0.05, 0.05), 0x2a2a2a, { x: 0.2, y: 0.14, z: 0.1 });
  lit(demo, box(0.01, 0.01, 0.01), GLOW_RED, { x: 0.27, y: 0.14, z: 0.1 });
  add(demo, cyl(0.07, 0.07, 0.05, 10), 0xb8a070, { x: 0.45, y: 0.025, z: -0.2, rx: HALF });
  onDemo(R, demo);

  // station 1, the crates and pallets: a two-tier pallet rack, laden; the rolling ladder beside it
  const rack = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(rack, box(0.07, 2.9, 0.07), 0x2a4a8a, { x: sx * 0.72, y: 1.45, z: -0.2 + sz * 0.32 });
  for (const y of [0.15, 1.45]) for (const sz of [-1, 1]) add(rack, box(1.5, 0.1, 0.06), 0xe07a1f, { y, z: -0.2 + sz * 0.32 });
  for (const y of [0.2, 1.5]) {
    const top = y + pallet(rack, 0, y, -0.2);
    crateBox(rack, -0.27, top, -0.2, 0.5, 0.45 + rng() * 0.2, 0.6, 0xb08a52);
    crateBox(rack, 0.27, top, -0.2, 0.5, 0.4 + rng() * 0.3, 0.6, 0x9a7a4a);
  }
  atStation(R, 1, rack, { h: 3.0, hu: 0.4, hv: 0.8 });
  const ladder = new THREE.Group();
  for (const s of [-1, 1]) add(ladder, box(0.05, 2.4, 0.05), STEEL, { x: s * 0.24, y: 1.2, z: -0.1, rx: -0.2 });
  for (let k = 0; k < 7; k++) add(ladder, box(0.48, 0.03, 0.08), STEEL, { y: 0.25 + k * 0.32, z: -0.1 + 0.05 - k * 0.065 });
  for (const s of [-1, 1]) add(ladder, cyl(0.05, 0.05, 0.04, 8), 0x1a1a1a, { x: s * 0.24, y: 0.05, z: 0.15, rz: HALF });
  add(ladder, box(0.56, 0.04, 0.4), STEEL, { y: 2.4, z: -0.45 });
  R.add(ladder, W - 0.6, R.station(1).table.v + 1.25, 0, 'board');
  R.solid(W - 0.6, R.station(1).table.v + 1.25, { hu: 0.35, hv: 0.3 }, 2.5);

  // station 2, the manifest desk: the clipboard of manifests, the brass scanner in its cradle, a stamp, a slate
  const desk = new THREE.Group();
  const top = benchTop(desk, { h: 0.95, color: OAK_DARK, top: OAK });
  add(desk, box(0.24, 0.015, 0.32), OAK_PALE, { x: -0.4, y: top + 0.008, z: 0.1 });
  for (let k = 0; k < 7; k++) add(desk, box(0.18, 0.002, 0.008), INK, { x: -0.4, y: top + 0.018, z: 0.0 + k * 0.035, shadow: false });
  add(desk, box(0.1, 0.06, 0.18), BRASS, { x: 0.12, y: top + 0.03, z: 0.18 });
  add(desk, box(0.06, 0.16, 0.06), BRASS, { x: 0.12, y: top + 0.12, z: 0.1, rx: 0.4 });
  add(desk, box(0.08, 0.05, 0.12), BRASS, { x: 0.12, y: top + 0.2, z: 0.18 });
  lit(desk, box(0.05, 0.01, 0.005), GLOW_RED, { x: 0.12, y: top + 0.2, z: 0.245 });
  add(desk, box(0.07, 0.05, 0.07), OAK_DARK, { x: 0.35, y: top + 0.025, z: 0.2 });
  add(desk, cyl(0.02, 0.02, 0.08, 6), OAK_DARK, { x: 0.35, y: top + 0.09, z: 0.2 });
  slate(desk, { w: 0.46, h: 0.3, x: 0.35, y: top, z: -0.18, color: GLOW_SLATE, grid: true });
  atStation(R, 2, desk, { h: 1.3 });

  // the model shipping container in the lab's middle: ribbed sides, its doors and locking bars
  const box20 = new THREE.Group();
  const CW = 0.95;
  const CH = 1.05;
  const CL = 2.3;
  add(box20, box(CW, CH, CL), 0x2a5a8a, { y: CH / 2 + 0.06 });
  for (let k = 0; k < 12; k++) for (const s of [-1, 1]) add(box20, box(0.03, CH - 0.1, 0.08), 0x244e78, { x: s * (CW / 2 + 0.01), y: CH / 2 + 0.06, z: -CL / 2 + 0.12 + (k * (CL - 0.24)) / 11, shadow: false });
  add(box20, box(CW + 0.04, 0.06, CL + 0.04), 0x1e3e60, { y: CH + 0.06 });
  add(box20, box(CW + 0.04, 0.06, CL + 0.04), 0x1e3e60, { y: 0.06 });
  for (const s of [-1, 1]) add(box20, box(0.025, CH - 0.15, 0.03), STEEL, { x: s * 0.16, y: CH / 2 + 0.06, z: CL / 2 + 0.02, shadow: false });
  add(box20, box(0.5, 0.12, 0.005), PAPER, { x: CW / 2 + 0.03, y: CH * 0.75, z: 0.0, ry: HALF, shadow: false });
  R.add(box20, 8.6, 5.4, 0, 'front');
  R.solid(8.6, 5.4, { hu: 0.52, hv: 1.2 }, 1.2);
  // a stack of pallets and a hand truck by the back wall's far end
  const stack = new THREE.Group();
  let y = 0;
  for (let k = 0; k < 4; k++) y += pallet(stack, 0, y, 0, (rng() - 0.5) * 0.1);
  crateBox(stack, 0, y, 0, 0.9, 0.55, 0.9, 0xa07a46);
  R.add(stack, 10.2, 9.0, 0, 'front');
  R.solid(10.2, 9.0, { hu: 0.6, hv: 0.6 }, 1.2);

  // the exhibits: a container ship on its plinth, the first barcode's gum, the bullwhip crate
  const ship = new THREE.Group();
  add(ship, box(0.66, 0.08, 0.6), OAK_DARK, { y: 0.04 });
  add(ship, box(0.54, 0.84, 0.5), 0xd8c49a, { y: 0.48 });
  add(ship, box(0.64, 0.07, 0.58), OAK_DARK, { y: 0.93 });
  add(ship, box(0.18, 0.1, 0.58), 0x2a2a30, { y: 1.02, rx: 0 });
  add(ship, box(0.12, 0.06, 0.56), 0xa8322a, { y: 0.98 });
  add(ship, box(0.12, 0.1, 0.08), PAPER, { y: 1.12, z: -0.22 });
  for (let k = 0; k < 9; k++) add(ship, box(0.05, 0.045, 0.1), [0xa8322a, 0x2a5a8a, 0xe07a1f, 0x3a7a3a, GOLD][k % 5], { x: -0.05 + (k % 3) * 0.05, y: 1.1 + Math.floor(k / 3) * 0.047, z: -0.06 + ((k * 7) % 3) * 0.11 });
  asExhibit(R, 0, ship, { hu: 0.36, hv: 0.34, h: 1.3 });

  const gum = new THREE.Group();
  const fb = standBoard(gum, { w: 1.0, h: 0.9 });
  for (let k = 0; k < 24; k++) add(gum, box(0.008 + (k % 4 === 0 ? 0.012 : (k % 3) * 0.006), 0.42, 0.004), INK, { x: -0.3 + k * 0.026, y: fb.y0 + 0.55, z: fb.z + 0.003, shadow: false });
  add(gum, box(0.3, 0.04, 0.16), OAK_DARK, { y: fb.y0 - 0.02, z: 0.1 });
  add(gum, box(0.16, 0.03, 0.08), 0xf2d24a, { y: fb.y0 + 0.02, z: 0.12 });
  asExhibit(R, 1, gum, { hu: 0.55, hv: 0.3 });

  const whip = new THREE.Group();
  crateBox(whip, 0, 0, 0, 0.8, 0.7, 0.6, 0xa8844c);
  add(whip, hoop(0.16, 0.012, 14, 4), 0x4a2a1a, { y: 0.72, rx: HALF });
  add(whip, hoop(0.11, 0.012, 12, 4), 0x4a2a1a, { y: 0.73, x: 0.04, rx: HALF });
  add(whip, box(0.04, 0.04, 0.3), 0x2a1a10, { x: 0.25, y: 0.74, z: 0.05, ry: 0.6 });
  // the swing it grows into, on a little board behind
  add(whip, box(0.06, 0.7, 0.06), OAK_DARK, { y: 1.05, z: -0.22 });
  add(whip, box(0.76, 0.36, 0.03), 0xeadfc2, { y: 1.35, z: -0.2 });
  let px = -0.34;
  let py = 1.35;
  for (let k = 1; k <= 12; k++) {
    const nx = -0.34 + k * 0.057;
    const ny = 1.35 + Math.sin(k * 1.4) * 0.012 * k;
    stroke(whip, [px, py], [nx, ny], -0.18, 0xc0302a, 0.012);
    px = nx;
    py = ny;
  }
  asExhibit(R, 2, whip, { hu: 0.45, hv: 0.35, h: 1.6 });
  student(R, P, 1, { woman: false });
}

// ======================================================================================
// THE STALL WORKSHOP — entrepreneurship (the Launch Yard): student market stalls under striped awnings, each
// with its cashbox, and the little pitch stage; Sunniva selling scarves, Alderic the mentor
// ======================================================================================
function stripes(g, { w, d, h, rise, colors = [0xc8402a, 0xf0e6d2], x = 0, z = 0, n = 8 }) {
  // a striped canopy sloping from its back (z − d/2, h + rise) to its front (z + d/2, h)
  const len = Math.hypot(d, rise);
  const tilt = Math.atan2(rise, d);
  for (let k = 0; k < n; k++) add(g, box(w / n + 0.002, 0.02, len), colors[k % 2], { x: x - w / 2 + (w * (k + 0.5)) / n, y: h + rise / 2, z, rx: tilt, shadow: k === 0 });
  for (let k = 0; k < n; k++) add(g, box(w / n, 0.12, 0.01), colors[k % 2], { x: x - w / 2 + (w * (k + 0.5)) / n, y: h - 0.06, z: z + d / 2 + 0.01, shadow: false }); // the valance
}
function cashbox(g, x, y, z, rng) {
  add(g, box(0.26, 0.08, 0.18), 0x3a5a3a, { x, y: y + 0.04, z });
  add(g, box(0.26, 0.16, 0.012), 0x3a5a3a, { x, y: y + 0.16, z: z - 0.1, rx: -0.3 });
  coins(g, x - 0.05, y + 0.08, z, rng, 3);
}
function workshop(R, rng, P) {
  const W = R.W;
  // the demonstration table: a cashbox, the receipt book, a jar of samples, the price-tag gun
  const demo = new THREE.Group();
  cashbox(demo, -0.35, 0, 0.0, rng);
  add(demo, box(0.14, 0.03, 0.2), 0xe8d8b0, { x: 0.0, y: 0.015, z: 0.15 });
  add(demo, cyl(0.06, 0.06, 0.14, 8), 0xd8eef0, { x: 0.3, y: 0.07, z: -0.15 });
  for (let k = 0; k < 5; k++) add(demo, ball(0.022, 5, 3), [0xe0679a, GOLD, 0x5a9ad0][k % 3], { x: 0.3 + (rng() - 0.5) * 0.06, y: 0.04 + k * 0.02, z: -0.15, shadow: false });
  add(demo, box(0.05, 0.12, 0.04), 0xc8402a, { x: 0.45, y: 0.06, z: 0.2, rz: 0.4 });
  onDemo(R, demo);

  // station 1, the market stalls: a student's stall under its awning — scarves on the rail, the cashbox, a price slate
  const stall = new THREE.Group();
  const top = benchTop(stall, { h: 0.8, w: 1.5, d: 0.7, z: -0.05, color: 0x8a6a42, top: OAK_PALE });
  for (const s of [-1, 1]) add(stall, box(0.05, 2.4, 0.05), OAK_PALE, { x: s * 0.72, y: 1.2, z: 0.35 });
  stripes(stall, { w: 1.6, d: 0.9, h: 2.1, rise: 0.35, z: -0.05, colors: [0xc8402a, 0xf0e6d2] });
  add(stall, box(1.4, 0.03, 0.03), OAK_DARK, { y: 1.7, z: -0.4 });
  const dyes = [0xd8602a, 0xe0a030, 0xb83a5a, 0x9a3a2a, 0xe08a3a];
  for (let k = 0; k < 5; k++) add(stall, box(0.18, 0.7, 0.02), dyes[k], { x: -0.5 + k * 0.25, y: 1.33, z: -0.4, shadow: false });
  for (let k = 0; k < 4; k++) add(stall, box(0.3, 0.06, 0.22), dyes[(k + 2) % 5], { x: -0.45 + k * 0.3, y: top + 0.03, z: 0.05, ry: (rng() - 0.5) * 0.2 });
  cashbox(stall, 0.55, top, 0.2, rng);
  add(stall, box(0.3, 0.2, 0.03), 0x2c3833, { x: -0.55, y: top + 0.15, z: 0.24, rx: -0.3 });
  atStation(R, 1, stall, { h: 2.4, hu: 0.42, hv: 0.8 });

  // station 2, the pitch stage: a low dais, a lectern, the easel of the pitch's one chart, the timer
  const stage = new THREE.Group();
  add(stage, box(1.0, 0.12, 1.5), OAK, { y: 0.06, z: -0.1 });
  add(stage, box(1.04, 0.03, 1.54), GOLD, { y: 0.135, z: -0.1, shadow: false });
  add(stage, box(0.5, 1.05, 0.4), NAVY, { y: 0.65, z: -0.15, x: -0.35 });
  add(stage, box(0.56, 0.05, 0.46), GOLD, { y: 1.19, z: -0.15, x: -0.35, rx: 0.2 });
  for (const s of [-1, 1]) add(stage, box(0.04, 1.6, 0.04), OAK_PALE, { x: 0.35 + s * 0.25, y: 0.92, z: -0.35, rx: s * 0.05 });
  add(stage, box(0.7, 0.5, 0.03), PAPER, { x: 0.35, y: 1.45, z: -0.32 });
  for (let k = 0; k < 4; k++) add(stage, box(0.1, 0.06 + k * 0.08, 0.01), [0x2a5ab0, 0x2a5ab0, GOLD, 0x3a8a4a][k], { x: 0.17 + k * 0.12, y: 1.25 + (0.06 + k * 0.08) / 2, z: -0.3, shadow: false });
  atStation(R, 2, stage, { h: 1.3, hu: 0.45, hv: 0.6 });

  // a second stall in the lab's middle: candles and honey, a student behind it and a customer before it
  const stall2 = new THREE.Group();
  const t2 = benchTop(stall2, { h: 0.8, w: 1.4, d: 0.7, color: 0x7a5a3a, top: OAK_PALE });
  for (const s of [-1, 1]) for (const z of [-0.33, 0.33]) add(stall2, box(0.05, 2.3, 0.05), OAK_PALE, { x: s * 0.68, y: 1.15, z });
  stripes(stall2, { w: 1.5, d: 0.85, h: 2.05, rise: 0.3, colors: [NAVY, 0xf0e6d2] });
  for (let k = 0; k < 6; k++) add(stall2, cyl(0.04, 0.045, 0.1, 8), 0xe0a030, { x: -0.5 + k * 0.12, y: t2 + 0.05, z: -0.15 });
  for (let k = 0; k < 7; k++) add(stall2, cyl(0.02, 0.02, 0.2, 6), 0xf2ead2, { x: -0.5 + k * 0.1, y: t2 + 0.1, z: 0.12 });
  cashbox(stall2, 0.45, t2, 0.1, rng);
  R.add(stall2, 8.8, 5.6, 0, 'far');
  R.solid(8.8, 5.6, { hu: 0.42, hv: 0.75 }, 2.3);
  R.person('student', 8.05, 5.6, { u: 8.8, v: 5.6 }, { woman: false, chore: 'tally', name: 'Ilan', title: 'a student selling candles', lines: ['Each candle costs me a dollar ten to make and sells for four. The jars of honey are my friend’s idea. We split the stall rent.', 'I count what sold every evening. Lavender outsells everything two to one, so I make more lavender.'] });
  R.person('visitor', 9.95, 5.0, { u: 8.8, v: 5.6 }, { woman: true, chore: 'basket' });

  // the exhibits: the business model canvas, the failure shelf, the first sale framed
  const canvas = new THREE.Group();
  const fc = standBoard(canvas, { w: 1.6, h: 1.0 });
  const cell = (x, y, w, h) => {
    stroke(canvas, [x - w / 2, y - h / 2], [x + w / 2, y - h / 2], fc.z, INK, 0.008);
    stroke(canvas, [x - w / 2, y + h / 2], [x + w / 2, y + h / 2], fc.z, INK, 0.008);
    stroke(canvas, [x - w / 2, y - h / 2], [x - w / 2, y + h / 2], fc.z, INK, 0.008);
    stroke(canvas, [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], fc.z, INK, 0.008);
  };
  const y0 = fc.y0;
  for (let k = 0; k < 5; k++) cell(-0.62 + k * 0.31, y0 + 0.64, 0.3, 0.62);
  for (let k = 0; k < 2; k++) cell(-0.39 + k * 0.78, y0 + 0.17, 0.76, 0.3);
  for (let k = 0; k < 14; k++) add(canvas, box(0.07, 0.07, 0.005), [0xf2d24a, 0xf0a0c0, 0x8ad0e8][k % 3], { x: -0.7 + rng() * 1.4, y: y0 + 0.12 + rng() * 0.78, z: fc.z + 0.006, rz: (rng() - 0.5) * 0.2, shadow: false });
  asExhibit(R, 0, canvas, { hu: 0.85, hv: 0.3 });

  const fails = PR.shelf({ w: 1.2, h: 1.8, rows: 4, with: 'boxes', color: 0x5a3d26, rng });
  add(fails, box(1.0, 0.16, 0.02), 0x2c3833, { y: 1.92, z: 0.1 });
  asExhibit(R, 1, fails, { hu: 0.65, hv: 0.22, h: 1.9 });

  const sale = new THREE.Group();
  for (const s of [-1, 1]) add(sale, box(0.04, 1.4, 0.04), OAK_PALE, { x: s * 0.25, y: 0.7, z: s * 0.0 - 0.05, rx: 0.1 });
  add(sale, box(0.04, 1.3, 0.04), OAK_PALE, { y: 0.65, z: -0.35, rx: -0.3 });
  add(sale, box(0.7, 0.42, 0.05), GILT, { y: 1.32, z: 0.02, rx: -0.1 });
  add(sale, box(0.6, 0.32, 0.01), 0xeadfc2, { y: 1.32, z: 0.05, rx: -0.1, shadow: false });
  add(sale, box(0.42, 0.18, 0.005), 0x8aa880, { y: 1.33, z: 0.06, rx: -0.1, shadow: false });
  add(sale, ball(0.04, 6, 4), 0x5a7a50, { y: 1.33, z: 0.065 });
  asExhibit(R, 2, sale, { hu: 0.4, hv: 0.35, h: 1.6 });
  student(R, P, 0, { woman: true });
}

// ======================================================================================
// THE BRAND STUDIO — marketing (the Launch Yard, upstairs): the mock-up wall of packaging and logos, the
// focus-group table before its one-way window; Imogen the designer, Kofi the market researcher
// ======================================================================================
function mark(g, kind, x, y, z, s, color) {
  if (kind === 0) add(g, new THREE.CircleGeometry(s, 12), color, { x, y, z, shadow: false });
  else if (kind === 1) add(g, new THREE.CircleGeometry(s, 3), color, { x, y, z, shadow: false });
  else if (kind === 2) add(g, new THREE.RingGeometry(s * 0.55, s, 14), color, { x, y, z, shadow: false });
  else if (kind === 3) add(g, box(s * 1.6, s * 0.5, 0.005), color, { x, y, z, rz: 0.4, shadow: false });
  else add(g, new THREE.CircleGeometry(s, 6), color, { x, y, z, shadow: false });
}
function studio(R, rng, P) {
  // the demonstration table: a fan of colour swatches, three package prototypes, a sketchbook
  const demo = new THREE.Group();
  const sw = [0xc8402a, GOLD, 0x2a5ab0, 0x3a8a4a, 0xe0679a, NAVY];
  for (let k = 0; k < 6; k++) add(demo, box(0.04, 0.004, 0.24), sw[k], { x: -0.35, y: 0.01 + k * 0.004, z: 0.0, ry: -0.5 + k * 0.2, shadow: false });
  for (let k = 0; k < 3; k++) add(demo, box(0.12, 0.18 + k * 0.03, 0.08), sw[k + 1], { x: 0.0 + k * 0.15, y: 0.09 + k * 0.015, z: -0.15 });
  add(demo, box(0.3, 0.02, 0.22), 0x2a2a2a, { x: 0.3, y: 0.01, z: 0.2 });
  add(demo, box(0.28, 0.004, 0.2), PAPER, { x: 0.3, y: 0.023, z: 0.2, shadow: false });
  onDemo(R, demo);

  // station 1, the mock-up wall: shelves of boxes, bottles, cans and bags, the logos pinned above
  const mw = new THREE.Group();
  add(mw, box(1.6, 2.2, 0.05), 0xf2efe6, { y: 1.5, z: -0.55 });
  for (const y of [0.8, 1.3, 1.8]) {
    add(mw, box(1.5, 0.04, 0.3), OAK_PALE, { y, z: -0.4 });
    for (let k = 0; k < 6; k++) {
      const c = sw[Math.floor(rng() * 6)];
      const kind = Math.floor(rng() * 3);
      if (kind === 0) add(mw, box(0.14, 0.2, 0.1), c, { x: -0.6 + k * 0.24, y: y + 0.12, z: -0.4 });
      else if (kind === 1) add(mw, cyl(0.045, 0.05, 0.22, 8), c, { x: -0.6 + k * 0.24, y: y + 0.13, z: -0.4 });
      else add(mw, cyl(0.05, 0.05, 0.14, 10), c, { x: -0.6 + k * 0.24, y: y + 0.09, z: -0.4 });
    }
  }
  for (let k = 0; k < 4; k++) mark(mw, k, -0.54 + k * 0.36, 2.35, -0.52, 0.11, sw[(k + 2) % 6]);
  benchTop(mw, { h: 0.6, w: 1.5, d: 0.4, z: -0.35, color: OAK_PALE, top: 0xf2efe6 });
  atStation(R, 1, mw, { h: 2.6, hu: 0.32, hv: 0.82 });

  // station 2, the focus-group table: a round table, chairs, samples and a recorder — the one-way window above
  const fg = new THREE.Group();
  add(fg, cyl(0.5, 0.5, 0.05, 14), OAK, { y: 0.74 });
  add(fg, cyl(0.06, 0.2, 0.72, 8), OAK_DARK, { y: 0.36 });
  for (let k = 0; k < 4; k++) add(fg, box(0.09, 0.14, 0.06), sw[k], { x: -0.22 + k * 0.15, y: 0.84, z: 0.1 });
  add(fg, box(0.1, 0.03, 0.05), 0x2a2a2a, { x: 0.2, y: 0.78, z: -0.2 });
  lit(fg, box(0.01, 0.01, 0.005), GLOW_RED, { x: 0.23, y: 0.8, z: -0.175 });
  add(fg, cyl(0.12, 0.1, 0.06, 10), PAPER, { x: -0.15, y: 0.79, z: -0.25 });
  chair(fg, { x: 0.62, z: 0.25, ry: -2.2 });
  // the window: dark glass in a frame, the observers' room behind it
  add(fg, box(1.5, 1.1, 0.04), 0x1a2028, { y: 1.75, z: -0.56 });
  add(fg, box(1.4, 1.0, 0.01), 0x3a4a5a, { y: 1.75, z: -0.535, shadow: false });
  add(fg, box(1.6, 0.06, 0.08), OAK_DARK, { y: 2.32, z: -0.55 });
  add(fg, box(1.6, 0.06, 0.08), OAK_DARK, { y: 1.18, z: -0.55 });
  atStation(R, 2, fg, { h: 1.0, hu: 0.52, hv: 0.55 });

  // the exhibits: the wall of marks, the four Ps wheel
  const logos = new THREE.Group();
  const fl = standBoard(logos, { w: 1.4, h: 1.0, face: 0xf8f6f0 });
  for (let k = 0; k < 6; k++) mark(logos, k % 5, -0.45 + (k % 3) * 0.45, fl.y0 + 0.72 - Math.floor(k / 3) * 0.45, fl.z + 0.003, 0.13, sw[k]);
  asExhibit(R, 0, logos, { hu: 0.75, hv: 0.3 });

  const wheel = new THREE.Group();
  add(wheel, box(0.07, 1.4, 0.07), OAK_DARK, { y: 0.7, z: -0.1 });
  add(wheel, box(0.5, 0.06, 0.4), OAK_DARK, { y: 0.03, z: -0.1 });
  const P4 = [0xc8402a, GOLD, 0x2a5ab0, 0x3a8a4a];
  for (let k = 0; k < 4; k++) add(wheel, new THREE.CircleGeometry(0.5, 8, (k * Math.PI) / 2 + 0.03, Math.PI / 2 - 0.06), P4[k], { y: 1.45, z: -0.05, shadow: false });
  add(wheel, cyl(0.52, 0.52, 0.03, 16), OAK, { y: 1.45, z: -0.08, rx: HALF });
  add(wheel, cyl(0.08, 0.08, 0.06, 8), BRASS, { y: 1.45, z: -0.02, rx: HALF });
  asExhibit(R, 1, wheel, { hu: 0.55, hv: 0.3 });
  student(R, P, 2, { woman: true });
}

// ======================================================================================
// THE ROOMS WITH NO LAB — a touch of their subject each
// ======================================================================================

// The Curve Room (economics): the great supply-and-demand board, coffee on the demonstration table, the basket
function curveRoom(R, rng, P) {
  const demo = new THREE.Group();
  add(demo, cyl(0.07, 0.09, 0.22, 8), 0x3a3a3a, { x: -0.3, y: 0.11 });
  add(demo, box(0.08, 0.03, 0.03), 0x3a3a3a, { x: -0.2, y: 0.16 });
  for (let k = 0; k < 3; k++) {
    add(demo, cyl(0.035, 0.03, 0.08, 8), 0xf2efe6, { x: 0.0 + k * 0.12, y: 0.04, z: 0.1 });
    add(demo, box(0.06, 0.03, 0.005), PAPER, { x: 0.0 + k * 0.12, y: 0.1, z: 0.14 });
  }
  add(demo, box(0.2, 0.06, 0.14), 0x6a4a2a, { x: 0.4, y: 0.03, z: -0.15 });
  onDemo(R, demo);
  // station 1, the supply and demand board: two lines and where they cross
  const sd = new THREE.Group();
  const f = standBoard(sd, { w: 1.5, h: 1.2, foot: 0.7, face: 0x2c3833, color: OAK_DARK });
  const chalk = 0xeae6d6;
  stroke(sd, [-0.62, f.y0 + 0.1], [0.62, f.y0 + 0.1], f.z, chalk, 0.015);
  stroke(sd, [-0.62, f.y0 + 0.1], [-0.62, f.y1 - 0.08], f.z, chalk, 0.015);
  stroke(sd, [-0.55, f.y1 - 0.15], [0.55, f.y0 + 0.2], f.z, 0x8ac8ff, 0.03); // demand, falling
  stroke(sd, [-0.55, f.y0 + 0.2], [0.55, f.y1 - 0.15], f.z, 0xff9a7a, 0.03); // supply, rising
  stroke(sd, [-0.35, f.y0 + 0.2], [0.6, f.y1 - 0.3], f.z, 0xf0d070, 0.015); // supply, after a good harvest
  add(sd, cyl(0.04, 0.04, 0.01, 10), GOLD, { y: (f.y0 + f.y1) / 2 + 0.03, z: f.z + 0.01, rx: HALF });
  add(sd, box(1.4, 0.04, 0.08), OAK_DARK, { y: f.y0 - 0.02, z: 0.06 });
  atStation(R, 1, sd, { h: 2.0, hu: 0.25, hv: 0.8 });
  // the price basket on its plinth
  const basket = new THREE.Group();
  add(basket, box(0.66, 0.08, 0.6), OAK_DARK, { y: 0.04 });
  add(basket, box(0.54, 0.84, 0.5), 0xd8c49a, { y: 0.48 });
  add(basket, box(0.64, 0.07, 0.58), OAK_DARK, { y: 0.93 });
  add(basket, cyl(0.24, 0.18, 0.16, 10), 0xb08a52, { y: 1.05 });
  add(basket, hoop(0.17, 0.015, 12, 4), 0x8a6a3a, { y: 1.25 });
  for (let k = 0; k < 4; k++) add(basket, new THREE.SphereGeometry(0.035, 6, 4).scale(1, 1.3, 1), 0xf2e8d8, { x: -0.1 + k * 0.06, y: 1.16, z: 0.06 });
  add(basket, box(0.14, 0.08, 0.1), 0xc89a5a, { x: 0.06, y: 1.17, z: -0.08 });
  add(basket, box(0.06, 0.14, 0.06), 0xc8402a, { x: -0.1, y: 1.18, z: -0.1 });
  add(basket, box(0.05, 0.12, 0.05), 0x3a8a4a, { x: 0.14, y: 1.18, z: 0.08 });
  asExhibit(R, 2, basket, { hu: 0.4, hv: 0.35, h: 1.3 });
  student(R, P, 0, { woman: false });
  student(R, P, 5, { woman: true });
}

// The Talent Room (human resources): the interview table, the lamp of the Hawthorne study, the pyramid of needs
function talentRoom(R, rng, P) {
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, box(0.21, 0.004, 0.29), PAPER, { x: -0.3 + k * 0.05, y: 0.003 + k * 0.004, z: 0.0, ry: (rng() - 0.5) * 0.3, shadow: false });
  add(demo, box(0.24, 0.02, 0.32), NAVY, { x: 0.25, y: 0.01 });
  add(demo, cyl(0.01, 0.01, 0.15, 5), 0x1a1a1a, { x: 0.45, y: 0.006, z: 0.1, rz: HALF, ry: 0.3 });
  onDemo(R, demo);
  // station 1, the interview table: a small table, the candidate's chair, a résumé, the score sheet, two glasses
  const it = new THREE.Group();
  add(it, box(0.8, 0.05, 1.0), OAK, { y: 0.74 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(it, box(0.05, 0.72, 0.05), OAK_DARK, { x: sx * 0.35, y: 0.36, z: sz * 0.45 });
  add(it, box(0.21, 0.004, 0.29), PAPER, { x: 0.15, y: 0.77, z: 0.15, shadow: false });
  add(it, box(0.21, 0.004, 0.29), 0xf0e0b0, { x: -0.18, y: 0.77, z: -0.15, shadow: false });
  for (let k = 0; k < 5; k++) add(it, box(0.15, 0.002, 0.008), INK, { x: -0.18, y: 0.774, z: -0.25 + k * 0.05, shadow: false });
  for (const [x, z] of [[0.3, -0.35], [-0.3, 0.35]]) add(it, cyl(0.03, 0.025, 0.1, 6), 0xd8eef0, { x, y: 0.82, z });
  chair(it, { x: 0.75, z: 0.0, ry: -HALF });
  atStation(R, 1, it, { h: 1.0, hu: 0.42, hv: 0.55 });
  R.solid(R.station(1).table.u, R.station(1).table.v + 0.75, 0.25, 1.0);
  // the Hawthorne lamp: a factory lamp on its plinth, its bulb lit
  const lamp = new THREE.Group();
  add(lamp, box(0.66, 0.08, 0.6), OAK_DARK, { y: 0.04 });
  add(lamp, box(0.54, 0.84, 0.5), 0xd8c49a, { y: 0.48 });
  add(lamp, box(0.64, 0.07, 0.58), OAK_DARK, { y: 0.93 });
  add(lamp, cyl(0.12, 0.14, 0.04, 10), IRON, { y: 0.99 });
  add(lamp, cyl(0.012, 0.012, 0.5, 5), IRON, { y: 1.25 });
  add(lamp, new THREE.ConeGeometry(0.2, 0.14, 12, 1, true), 0x2a4a3a, { y: 1.5 });
  lit(lamp, ball(0.05, 6, 4), GLOW_WARM, { y: 1.44 });
  lamp.add(halo(GLOW_WARM, 0.8, { y: 1.42, opacity: 0.35 }));
  asExhibit(R, 0, lamp, { hu: 0.4, hv: 0.35, h: 1.6 });
  // the pyramid of needs: five tiers on a stand
  const pyr = new THREE.Group();
  add(pyr, box(0.6, 0.9, 0.5), OAK, { y: 0.45 });
  const tiers = [0xc8402a, 0xe07a1f, GOLD, 0x3a8a4a, 0x2a5ab0];
  for (let k = 0; k < 5; k++) add(pyr, box(0.56 - k * 0.1, 0.12, 0.46 - k * 0.08), tiers[k], { y: 0.96 + k * 0.12 });
  asExhibit(R, 1, pyr, { hu: 0.35, hv: 0.3, h: 1.6 });
  student(R, P, 1, { woman: true });
}

// The rooms' builders, by the catalogue's lab kind (and, for the rooms with none, by their own id)
export const LABS = { counting, trading, dataroom, boardroom, warehouse, workshop, studio };
export const TOUCHES = { selvaratnam: curveRoom, kasozi: talentRoom };
