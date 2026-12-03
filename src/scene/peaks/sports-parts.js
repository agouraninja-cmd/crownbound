import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';
import { beam } from './props.js';

// LAURELCREST's rooms: every room of its three halls furnished for what is taught there (sports.js places the
// halls; this file stands what is IN them). Each lab is furnished in its ROOM FRAME (hallkit.js): u along the
// room from the board wall (0) to the far wall (R.W), v from the front wall (0, the door's) to the back wall
// (R.D = 10, the windows). Stations 1 and 2 stand at the far wall (u = W − 0.85, v 4.6 and 7.3), the player's
// place before each at u = W − 1.95; the demonstration table by the board (u 1.45, v 1.55, its top 0.9).
//
// A group stood with R.add(g, u, v, dy, 'board') has its own +z toward the board (toward the player at a far-wall
// station) and its own +x along +v; stood with 'front' (against the back wall) its +z looks toward the front wall
// and its +x runs toward u = 0.
//
// The halls are raised with `people: false`: everyone the catalogue names for a room (ROOMS[id].people, their
// words read from there) is stood here by folk(), where their work is — on the treadmill, lying on a treatment
// table, on the force plates — and the professors' students sit at desks.

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
export const hoop = (r, tube, seg = 16, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
export const HALF = Math.PI / 2;

// the colours of the sports campus
export const C = {
  steel: 0xa8b0b8, iron: 0x3a3d42, rubber: 0x2a2d30, black: 0x1c1e20, white: 0xf4f2ea, chalk: 0xeeeeea,
  maple: 0xd9b47a, mapleDark: 0xc49a5e, turf: 0x4f9e3c, turfDark: 0x438a33, track: 0xb5553a,
  blue: 0x2456b8, yellow: 0xf2c230, red: 0xc83a32, green: 0x3a9a4a, orange: 0xe8792a, teal: 0x2a9a9a,
  vinyl: 0x2f5e8a, tape: 0xf6f4ee, pink: 0xe8b8a0, gold: 0xd8b040, silver: 0xc8ccd2, bronze: 0xa8743a,
  cork: 0xb88a58, paper: 0xf0e8d4, ink: 0x2a2a30, ice: 0xcfe8f0, tennis: 0xd8e84a, wood: 0x8a633c, woodDark: 0x5e4226,
};
export const GLOW = { screen: 0x8fd0ff, green: 0x8cf08a, amber: 0xffc05a, red: 0xff5a4a, white: 0xfff4dc, blue: 0x7ab8ff };

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};
// a line of glowing segments through points [x, y] on a face at depth z (a curve on a screen)
export function trace(g, pts, z, color, t = 0.012) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    lit(g, box(Math.hypot(x1 - x0, y1 - y0) + 0.004, t, 0.006), color, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0) });
  }
}
// the same, painted (a chart's ink, not a light)
export function inked(g, pts, z, color, t = 0.02) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    add(g, box(Math.hypot(x1 - x0, y1 - y0) + 0.004, t, 0.008), color, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0), shadow: false });
  }
}

// ---------- the room helpers (tech.js's, the same pattern) ----------

function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77, du = 0 } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u + du, st.table.v, { hu, hv }, h);
  return st;
}
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
// a piece of our own in place of one of the room's exhibits (its spot is kept: what he reads is the catalogue's)
function showcase(R, i, build, { hu = 0.5, hv = 0.38, h = 1.9 } = {}) {
  const e = R.exhibit(i).clear();
  const g = new THREE.Group();
  build(g);
  R.add(g, e.u, e.v, 0, 'front');
  R.solid(e.u, e.v, { hu, hv }, h);
  return e;
}
// a cabinet with an open glass case on it: what is shown stands on its top (y 0.88)
function caseOn(g, pal, fill) {
  add(g, box(1.0, 0.82, 0.62), pal.wood, { y: 0.41 });
  add(g, box(1.04, 0.06, 0.66), pal.woodDark, { y: 0.85 });
  for (const [x, z] of [[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]]) add(g, box(0.03, 0.6, 0.03), pal.metal, { x, y: 1.18, z, shadow: false });
  add(g, box(1.0, 0.04, 0.6), pal.metal, { y: 1.5, shadow: false });
  add(g, box(0.94, 0.56, 0.01), tone(pal.glass, 1.15), { y: 1.18, z: -0.29, shadow: false }); // the back pane
  fill(g, 0.88);
}
// a framed board on two feet: what is drawn on it is drawn by fill on its face (z 0.04, about y 1.3)
function boardOn(g, pal, fill, { w = 1.0, h = 1.0, y = 1.3, paper = 0xeee6cf } = {}) {
  for (const x of [-w / 2, w / 2]) {
    add(g, box(0.08, y + h / 2 + 0.2, 0.08), pal.woodDark, { x, y: (y + h / 2 + 0.2) / 2 });
    add(g, box(0.1, 0.06, 0.5), pal.woodDark, { x, y: 0.03 });
  }
  add(g, box(w + 0.06, h + 0.06, 0.06), pal.woodDark, { y });
  add(g, box(w - 0.06, h - 0.06, 0.02), paper, { y, z: 0.035, shadow: false });
  fill(g, y, 0.05);
}
// the people the catalogue gives a room, stood where their work is. place[n]: { u, v, to, y, lie, chore, role, facing }
function folk(R, place = {}) {
  const taken = R.stations.map(() => 0);
  (CAT.ROOMS?.[R.id]?.people ?? []).forEach((who, n) => {
    const st = R.station(Math.min(who.at ?? 0, R.stations.length - 1));
    const k = st.keepers[Math.min(taken[st.index]++, 1)];
    const o = place[n] ?? {};
    const extra = {};
    if (o.y !== undefined) extra.y = R.y + o.y;
    if (o.lie !== undefined) extra.lie = o.lie;
    if (o.wear) extra.wear = o.wear;
    R.person(o.role ?? 'assistant', o.u ?? k.u, o.v ?? k.v, o.to ?? st.table, {
      woman: who.woman ?? null, chore: o.chore === undefined ? 'tend' : o.chore, name: who.name, title: who.title, lines: who.lines, ...extra,
    });
  });
}
// students at the back desks, seated, turned to the board (chairs at u + 0.62 of a desk)
function students(R, desks) {
  for (const [u, v] of desks) R.person('student', u + 0.62, v, 'board', { seat: 0.29 });
}
// a rubber or wooden floor over the lab third
function labFloor(R, color, { u0 = 6.6, v0 = 0.25, v1 = R.D - 0.25 } = {}) {
  const g = new THREE.Group();
  const u1 = R.W - 0.25;
  add(g, box(u1 - u0, 0.02, v1 - v0), color, { y: 0.012, shadow: false });
  R.add(g, (u0 + u1) / 2, (v0 + v1) / 2, 0, 'front');
}

// ======================================================================================
// THE FIELDHOUSE
// ======================================================================================

// --- the Performance Lab: the running frame and its gas analyzer, the force plates, the muscle chart ---
function performance(R, rng, pal) {
  const W = R.W;
  // the demonstration table: a heart-rate strap, a stopwatch, a breathing mask, the test sheet
  const demo = new THREE.Group();
  add(demo, box(0.34, 0.025, 0.05), C.black, { x: -0.1, y: 0.012, z: 0.2 });
  add(demo, box(0.08, 0.04, 0.05), C.blue, { x: -0.1, y: 0.02, z: 0.2 });
  add(demo, cyl(0.055, 0.055, 0.025, 12), C.silver, { x: 0.15, y: 0.012, z: 0.25 });
  add(demo, cyl(0.012, 0.012, 0.03, 6), C.silver, { x: 0.15, y: 0.02, z: 0.31, rx: HALF });
  add(demo, new THREE.ConeGeometry(0.07, 0.12, 8), 0x5a6a78, { x: 0.0, y: 0.05, z: -0.3, rx: -HALF });
  beam(demo, [0, 0.05, -0.38], [0.2, 0.02, -0.6], 0.03, 0x6a7a88, { seg: 6 });
  add(demo, box(0.24, 0.012, 0.32), C.woodDark, { x: -0.18, y: 0.006, z: -0.2 });
  add(demo, box(0.2, 0.004, 0.27), C.paper, { x: -0.18, y: 0.015, z: -0.2, shadow: false });
  onDemo(R, demo);

  // station 1, the running frame: a treadmill along the far wall, its console at the back end, a harness gantry over
  // it, and the gas analyzer's cart beside it, its hose up to the mask
  const tm = new THREE.Group();
  add(tm, box(1.75, 0.16, 0.74), C.rubber, { y: 0.08, z: -0.05 });
  add(tm, box(1.55, 0.012, 0.56), C.black, { y: 0.166, z: -0.05 });
  for (const z of [-0.39, 0.29]) add(tm, box(1.75, 0.05, 0.07), C.steel, { y: 0.18, z });
  for (const z of [-0.38, 0.28]) {
    add(tm, box(0.06, 1.15, 0.06), C.steel, { x: 0.8, y: 0.74, z });
    add(tm, box(0.62, 0.04, 0.04), C.steel, { x: 0.5, y: 1.02, z });
  }
  add(tm, box(0.16, 0.32, 0.72), 0x33373c, { x: 0.84, y: 1.34, z: -0.05, rz: 0.25 });
  lit(tm, box(0.01, 0.2, 0.44), tone(GLOW.screen, 0.6), { x: 0.75, y: 1.35, z: -0.05, rz: 0.25 });
  for (let k = 0; k < 3; k++) lit(tm, box(0.012, 0.03, 0.12), GLOW.green, { x: 0.743, y: 1.42 - k * 0.06, z: -0.12 + k * 0.05, rz: 0.25 });
  // the harness gantry
  for (const x of [-1.0, 1.0]) add(tm, box(0.08, 2.6, 0.08), C.iron, { x, y: 1.3, z: -0.5 });
  add(tm, box(2.1, 0.09, 0.09), C.iron, { y: 2.6, z: -0.5 });
  add(tm, box(0.07, 0.07, 0.5), C.iron, { y: 2.6, z: -0.25 });
  add(tm, box(0.03, 0.5, 0.03), C.red, { y: 2.33, z: -0.02 });
  // the breathing mask at the runner's face, its hose looped back to the analyzer
  add(tm, new THREE.ConeGeometry(0.06, 0.1, 8), 0x4a5a68, { x: 0.13, y: 1.62, z: 0, rz: HALF });
  const hose = [[0.18, 1.6, 0], [0.42, 1.45, -0.12], [0.75, 1.32, -0.25], [1.05, 1.22, -0.3], [1.3, 1.12, -0.28]];
  for (let k = 0; k < hose.length - 1; k++) beam(tm, hose[k], hose[k + 1], 0.035, 0x6a7a88, { seg: 5, shadow: false });
  // the analyzer's cart (beside the treadmill, toward station 2)
  add(tm, box(0.46, 0.06, 0.42), C.steel, { x: 1.42, y: 0.18, z: -0.22 });
  add(tm, box(0.46, 0.06, 0.42), C.steel, { x: 1.42, y: 0.72, z: -0.22 });
  for (const [x, z] of [[1.21, -0.41], [1.63, -0.41], [1.21, -0.03], [1.63, -0.03]]) {
    add(tm, box(0.03, 0.9, 0.03), C.steel, { x, y: 0.5, z });
    add(tm, cyl(0.04, 0.04, 0.03, 8), C.black, { x, y: 0.04, z, rx: HALF });
  }
  add(tm, box(0.4, 0.22, 0.32), 0xe6e8ea, { x: 1.42, y: 0.86, z: -0.22 });
  lit(tm, box(0.1, 0.04, 0.01), GLOW.green, { x: 1.36, y: 0.9, z: -0.055 });
  add(tm, box(0.04, 0.6, 0.04), C.iron, { x: 1.42, y: 1.2, z: -0.34 });
  add(tm, box(0.5, 0.36, 0.04), 0x22262a, { x: 1.42, y: 1.6, z: -0.3 });
  lit(tm, box(0.46, 0.32, 0.01), tone(GLOW.screen, 0.3), { x: 1.42, y: 1.6, z: -0.275 });
  // the curve that climbs and bends at the threshold (oxygen used against the test's minutes)
  trace(tm, [[1.22, 1.47], [1.3, 1.52], [1.38, 1.58], [1.46, 1.64], [1.54, 1.68], [1.62, 1.7]], -0.268, GLOW.green);
  trace(tm, [[1.22, 1.46], [1.3, 1.5], [1.38, 1.54], [1.46, 1.6], [1.54, 1.69], [1.62, 1.75]], -0.268, GLOW.amber);
  const st1 = atStation(R, 1, tm, { h: 1.5, hu: 0.42, hv: 0.92 });
  R.solid(W - 0.63, 6.02, 0.28, 1.8); // the cart

  // station 2, the force plates: two plates in the floor, one a foot, and the screen of their two curves
  const fp = new THREE.Group();
  add(fp, box(1.2, 0.02, 0.66), 0x5a6068, { y: 0.01 });
  for (const x of [-0.29, 0.29]) {
    add(fp, box(0.52, 0.03, 0.5), C.steel, { x, y: 0.02 });
    add(fp, box(0.5, 0.005, 0.48), 0xb8c0c8, { x, y: 0.037, shadow: false });
  }
  add(fp, box(0.06, 1.3, 0.06), C.iron, { y: 0.65, z: -0.46 });
  add(fp, box(0.72, 0.46, 0.05), 0x22262a, { y: 1.55, z: -0.44 });
  lit(fp, box(0.66, 0.4, 0.01), tone(GLOW.screen, 0.28), { y: 1.55, z: -0.414 });
  const jump = (k, a) => [[-0.3, 1.4], [-0.2, 1.4], [-0.14, 1.36], [-0.06, 1.42 + a], [0.02, 1.62 * k + 0.0], [0.08, 1.4], [0.18, 1.4], [0.24, 1.58 * k], [0.3, 1.4]];
  trace(fp, jump(1.0, 0.02), -0.406, GLOW.blue);
  trace(fp, jump(0.97, 0.0), -0.405, GLOW.amber);
  beam(fp, [0.45, 0.02, 0.1], [0.3, 0.02, -0.44], 0.02, C.black, { shadow: false });
  const st2 = atStation(R, 2, fp, { h: 1.9, hu: 0.14, hv: 0.4, du: 0.45 });

  // the people: Dana running on the frame, Kofi on the plates
  folk(R, {
    0: { u: st1.table.u, v: st1.table.v, to: { u: st1.table.u, v: st1.table.v + 2 }, y: 0.18, chore: null, role: 'athlete' },
    1: { u: st2.table.u, v: st2.table.v, to: { u: 0, v: st2.table.v }, y: 0.04, chore: null, role: 'student' },
  });

  // the professor's old marathon bib, pinned to the back wall behind her place
  const bib = new THREE.Group();
  add(bib, box(0.34, 0.26, 0.01), C.white, { y: 1.75 });
  add(bib, box(0.26, 0.08, 0.012), C.ink, { y: 1.74 });
  add(bib, box(0.3, 0.025, 0.012), C.red, { y: 1.85 });
  R.add(bib, 2.0, R.D - 0.27, 0, 'front');

  // the exhibits: the metabolic cart in miniature, the force curve, the muscle and its fibers
  showcase(R, 0, (g) => caseOn(g, pal, (c, y) => {
    add(c, box(0.3, 0.16, 0.24), 0xe6e8ea, { x: -0.15, y: y + 0.08 });
    lit(c, box(0.08, 0.03, 0.01), GLOW.green, { x: -0.2, y: y + 0.1, z: 0.125 });
    add(c, new THREE.ConeGeometry(0.07, 0.12, 8), 0x4a5a68, { x: 0.25, y: y + 0.1, rx: -HALF + 0.3 });
    beam(c, [-0.02, y + 0.1, 0], [0.2, y + 0.08, 0.02], 0.03, 0x6a7a88, { seg: 5 });
  }));
  showcase(R, 1, (g) => boardOn(g, pal, (c, y, z) => {
    inked(c, [[-0.4, y - 0.32], [0.4, y - 0.32]], z, C.ink);
    inked(c, [[-0.4, y - 0.32], [-0.4, y + 0.35]], z, C.ink);
    inked(c, [[-0.38, y - 0.2], [-0.25, y - 0.2], [-0.18, y - 0.3], [-0.08, y + 0.3], [0.0, y - 0.31], [0.12, y - 0.31], [0.2, y + 0.18], [0.28, y - 0.2], [0.38, y - 0.2]], z + 0.004, C.blue);
  }));
  showcase(R, 2, (g) => {
    // a chart of a muscle on an easel: the belly, its bundles, its fibers red and pale
    for (const x of [-0.35, 0.35]) beam(g, [x, 0, 0.25], [x * 0.6, 1.9, -0.05], 0.05, pal.woodDark);
    beam(g, [0, 0, -0.45], [0, 1.8, -0.06], 0.05, pal.woodDark);
    add(g, box(0.9, 1.1, 0.03), C.paper, { y: 1.25, z: 0.05, rx: -0.1 });
    add(g, new THREE.SphereGeometry(0.2, 10, 6).scale(1, 2.2, 0.3), 0xb8463c, { x: -0.2, y: 1.25, z: 0.09, rx: -0.1 });
    for (let k = 0; k < 6; k++) add(g, box(0.035, 0.42, 0.02), k % 2 ? 0xe8c8b8 : 0x9a2e28, { x: 0.12 + k * 0.05, y: 1.27, z: 0.08, rx: -0.1, shadow: false });
    add(g, box(0.06, 0.18, 0.02), 0xf0e8d8, { x: -0.2, y: 1.72, z: 0.11, rx: -0.1 });
    add(g, box(0.06, 0.18, 0.02), 0xf0e8d8, { x: -0.2, y: 0.8, z: 0.07, rx: -0.1 });
  }, { hu: 0.45, hv: 0.45 });

  students(R, [[5.4, 6.4], [4.0, 3.6]]);
}

// --- the Strength Room: the platforms and the power rack, the sled track, the training year ---
function barbell(g, { x = 0, y = 0, z = 0, len = 2.1, plates = 2, along = 'x', color = C.blue } = {}) {
  const ax = along === 'x';
  const rot = ax ? { rz: HALF } : { rx: HALF };
  add(g, cyl(0.018, 0.018, len, 6), C.steel, { x, y, z, ...rot });
  for (const s of [-1, 1]) {
    for (let k = 0; k < plates; k++) {
      const off = len / 2 - 0.42 + k * 0.06;
      const r = k === 0 ? 0.225 : 0.2;
      const p = ax ? { x: x + s * off, y, z } : { x, y, z: z + s * off };
      add(g, cyl(r, r, 0.055, 12), k === 0 ? color : [C.yellow, C.green, C.red][k % 3], { ...p, ...rot });
    }
    const c = ax ? { x: x + s * (len / 2 - 0.3), y, z } : { x, y, z: z + s * (len / 2 - 0.3) };
    add(g, cyl(0.04, 0.04, 0.05, 8), C.silver, { ...c, ...rot, shadow: false });
  }
}
function strength(R, rng, pal) {
  const W = R.W;
  labFloor(R, C.rubber);
  // the demonstration table: a kettlebell, the bowl of chalk, a pair of collars, the training log
  const demo = new THREE.Group();
  add(demo, ball(0.11, 8, 6), C.iron, { x: -0.1, y: 0.1, z: 0.25 });
  add(demo, hoop(0.06, 0.018, 10, 4), C.iron, { x: -0.1, y: 0.22, z: 0.25 });
  add(demo, cyl(0.12, 0.09, 0.08, 10), 0xe8e4dc, { x: 0.15, y: 0.04, z: -0.15 });
  add(demo, cyl(0.1, 0.1, 0.01, 10), C.white, { x: 0.15, y: 0.085, z: -0.15 });
  for (const z of [-0.45, -0.35]) add(demo, cyl(0.045, 0.045, 0.05, 8), C.red, { x: -0.18, y: 0.025, z });
  add(demo, box(0.22, 0.03, 0.3), C.ink, { x: 0.1, y: 0.015, z: 0.35 });
  onDemo(R, demo);

  // station 1, the lifting platforms: a wooden platform with its rubber wings, the power rack against the far wall
  // with a loaded bar on its hooks
  const rack = new THREE.Group();
  add(rack, box(2.3, 0.04, 1.9), C.rubber, { y: 0.02, z: 0.25 });
  add(rack, box(1.1, 0.045, 1.9), C.maple, { y: 0.023, z: 0.25 });
  for (const x of [-0.62, 0.62]) for (const z of [-0.45, 0.35]) add(rack, box(0.08, 2.3, 0.08), C.iron, { x, y: 1.15, z });
  for (const x of [-0.62, 0.62]) {
    add(rack, box(0.08, 0.08, 0.88), C.iron, { x, y: 2.28, z: -0.05 });
    add(rack, box(0.08, 0.08, 0.88), C.iron, { x, y: 0.06, z: -0.05 });
    add(rack, box(0.06, 0.05, 0.9), C.red, { x, y: 0.62, z: -0.05 }); // the safety bars
  }
  for (const z of [-0.45, 0.35]) add(rack, box(1.32, 0.08, 0.08), C.iron, { y: 2.28, z });
  for (const x of [-0.62, 0.62]) add(rack, box(0.1, 0.06, 0.1), C.yellow, { x, y: 1.38, z: 0.4 });
  barbell(rack, { y: 1.45, z: 0.42, along: 'x', plates: 3 });
  const st1 = atStation(R, 1, rack, { h: 2.4, hu: 0.45, hv: 0.72 });
  // a second platform on the floor, a bar loaded for the deadlift, a plate tree, the dumb-bell rack
  const dl = new THREE.Group();
  add(dl, box(2.4, 0.04, 1.4), C.rubber, { y: 0.02 });
  add(dl, box(1.0, 0.045, 1.4), C.maple, { y: 0.023 });
  barbell(dl, { y: 0.225, along: 'x', plates: 2, color: C.green });
  R.add(dl, 9.2, 4.6, 0, 'board');
  R.solid(9.2, 4.6, { hu: 0.25, hv: 1.12 }, 0.5);
  const tree = new THREE.Group();
  add(tree, cyl(0.3, 0.32, 0.06, 10), C.iron, { y: 0.03 });
  add(tree, cyl(0.04, 0.04, 1.2, 6), C.iron, { y: 0.6 });
  for (let k = 0; k < 6; k++) {
    const a = (k / 3) * Math.PI;
    const r = k < 3 ? 0.225 : 0.18;
    add(tree, cyl(r, r, 0.05, 12), [C.red, C.blue, C.yellow, C.green, C.iron, C.iron][k], { x: Math.cos(a) * 0.12, y: 0.35 + (k % 3) * 0.3, z: Math.sin(a) * 0.12, rx: HALF, rz: a });
  }
  R.add(tree, 9.0, 1.3, 0, 'front');
  R.solid(9.0, 1.3, 0.38, 1.3);
  R.put(PR.weights({ kind: 'rack', colors: pal.cloth }), 10.4, R.D - 0.6, { turn: 'front' });

  // station 2, the sled track: a lane of turf along the far wall, its yard lines, the push sled loaded with plates
  const sled = new THREE.Group();
  add(sled, box(3.6, 0.02, 1.1), C.turf, { y: 0.011, x: 0.2, z: -0.05 });
  for (let k = -3; k <= 4; k++) add(sled, box(0.05, 0.022, 1.1), C.white, { x: k * 0.5, y: 0.013, z: -0.05, shadow: false });
  for (const z of [-0.3, 0.3]) {
    add(sled, box(0.95, 0.06, 0.08), C.iron, { y: 0.06, z });
    beam(sled, [0.15, 0.08, z], [0.42, 1.2, z * 0.9], 0.06, C.iron);
  }
  add(sled, box(0.08, 0.08, 0.7), C.iron, { x: 0.42, y: 1.2 });
  add(sled, box(0.6, 0.05, 0.7), C.iron, { y: 0.12 });
  add(sled, cyl(0.04, 0.04, 0.4, 6), C.steel, { x: -0.2, y: 0.32 });
  for (let k = 0; k < 3; k++) add(sled, cyl(0.2, 0.2, 0.05, 12), [C.red, C.blue, C.yellow][k], { x: -0.2, y: 0.18 + k * 0.055 });
  const st2 = atStation(R, 2, sled, { h: 1.3, hu: 0.38, hv: 0.55 });

  // the exhibits: the bar on its wall hooks, the rack (the kit's board), the year's plan drawn out
  showcase(R, 0, (g) => {
    for (const x of [-0.75, 0.75]) {
      add(g, box(0.1, 1.6, 0.1), pal.woodDark, { x, y: 0.8, z: -0.1 });
      add(g, box(0.1, 0.06, 0.18), C.iron, { x, y: 1.3, z: -0.02 });
      add(g, box(0.12, 0.05, 0.45), pal.woodDark, { x, y: 0.025 });
    }
    add(g, cyl(0.018, 0.018, 2.1, 6), C.steel, { y: 1.36, rz: HALF });
    for (const s of [-1, 1]) {
      add(g, cyl(0.032, 0.032, 0.42, 8), C.silver, { x: s * 0.84, y: 1.36, rz: HALF });
      add(g, cyl(0.04, 0.04, 0.03, 8), C.silver, { x: s * 0.62, y: 1.36, rz: HALF });
      for (let k = 0; k < 4; k++) add(g, cyl(0.021, 0.021, 0.08, 6), 0x7a8088, { x: s * (0.12 + k * 0.11), y: 1.36, rz: HALF, shadow: false }); // the knurling
    }
  }, { hu: 1.08, hv: 0.3, h: 1.7 });
  showcase(R, 2, (g) => boardOn(g, pal, (c, y, z) => {
    // the training year: base, build, peak, recover — each block a colour, the load's line over them
    const blocks = [[C.green, 0.36], [C.yellow, 0.3], [C.red, 0.16], [C.teal, 0.12]];
    let x = -0.55;
    for (const [col, w] of blocks) {
      add(c, box(w - 0.02, 0.16, 0.01), col, { x: x + w / 2, y: y - 0.36, z, shadow: false });
      x += w;
    }
    inked(c, [[-0.52, y - 0.2], [-0.3, y - 0.08], [-0.15, y - 0.12], [0.05, y + 0.12], [0.18, y + 0.06], [0.3, y + 0.3], [0.42, y - 0.05], [0.55, y - 0.18]], z + 0.004, C.ink);
  }, { w: 1.3, h: 1.0 }), { hu: 0.7, hv: 0.3 });

  // Mele coaching the squat at the rack; a lifter waiting his turn by it
  folk(R, { 0: { chore: 'oversee' } });
  R.person('athlete', st1.u + 0.05, st1.table.v + 1.15, { u: st1.table.u, v: st1.table.v }, { chore: 'oversee', woman: false, id: 'athlete:tuilagi:lifter' });
  void st2;
}

// --- the Gym Floor: a wooden court, the cones and the ball cart, the climbing wall, the parachute and paddles ---
function gym(R, rng, pal) {
  const W = R.W;
  // the maple floor and its painted lines over the lab third
  const fl = new THREE.Group();
  const u0 = 6.6;
  const u1 = W - 0.25;
  const fw = u1 - u0;
  const fd = R.D - 0.5;
  add(fl, box(fw, 0.02, fd), C.maple, { y: 0.012, shadow: false });
  for (let k = 0; k < 7; k++) add(fl, box(fw, 0.021, 0.02), C.mapleDark, { y: 0.013, z: -fd / 2 + (k + 0.5) * (fd / 7), shadow: false });
  const line = (w, d, x, z, col = C.blue) => add(fl, box(w, 0.024, d), col, { x, y: 0.014, z, shadow: false });
  line(fw - 0.6, 0.06, 0, -fd / 2 + 0.3);
  line(fw - 0.6, 0.06, 0, fd / 2 - 0.3);
  line(0.06, fd - 0.6, -fw / 2 + 0.3, 0);
  line(0.06, fd - 0.6, fw / 2 - 0.3, 0);
  add(fl, new THREE.RingGeometry(1.05, 1.12, 24).rotateX(-HALF), C.red, { y: 0.015, shadow: false });
  R.add(fl, (u0 + u1) / 2, R.D / 2, 0, 'front');
  // the cones set out in a zigzag for a tag game (a child knocks them over, so nothing stops a man here)
  const cones = new THREE.Group();
  for (let k = 0; k < 7; k++) {
    const col = [C.orange, C.yellow, C.blue][k % 3];
    add(cones, new THREE.ConeGeometry(0.1, 0.24, 6), col, { x: k * 0.55 - 1.6, y: 0.12, z: k % 2 ? 0.45 : -0.45 });
    add(cones, box(0.2, 0.02, 0.2), col, { x: k * 0.55 - 1.6, y: 0.01, z: k % 2 ? 0.45 : -0.45 });
  }
  R.add(cones, 8.8, 4.8, 0, 'board');
  // the parachute laid out on the floor, its eight gores
  const chute = new THREE.Group();
  for (let k = 0; k < 8; k++) add(chute, new THREE.CircleGeometry(1.5, 3, (k * Math.PI) / 4, Math.PI / 4).rotateX(-HALF), [C.red, C.yellow, C.blue, C.green][k % 4], { y: 0.022, shadow: false });
  R.add(chute, 9.3, 7.0, 0, 'front');

  // the demonstration table: a whistle on its cord, a stack of cones, beanbags, the lesson card
  const demo = new THREE.Group();
  add(demo, box(0.08, 0.03, 0.04), C.silver, { x: -0.1, y: 0.015, z: 0.25 });
  add(demo, hoop(0.1, 0.006, 10, 3), C.red, { x: -0.1, y: 0.004, z: 0.35, rx: HALF });
  for (let k = 0; k < 4; k++) add(demo, new THREE.ConeGeometry(0.1, 0.22, 6), C.orange, { x: 0.15, y: 0.11 + k * 0.035, z: -0.2 });
  for (let k = 0; k < 3; k++) add(demo, box(0.1, 0.04, 0.1), [C.red, C.green, C.yellow][k], { x: -0.2 + k * 0.03, y: 0.02 + k * 0.04, z: -0.3 });
  add(demo, box(0.2, 0.01, 0.28), C.paper, { x: 0.1, y: 0.005, z: 0.3 });
  onDemo(R, demo);

  // station 1, the gym floor: the ball cart against the far wall
  const cart = new THREE.Group();
  add(cart, box(0.62, 0.04, 1.2), C.iron, { y: 0.2 });
  for (const [x, z] of [[-0.29, -0.58], [0.29, -0.58], [-0.29, 0.58], [0.29, 0.58]]) {
    add(cart, box(0.03, 0.75, 0.03), C.iron, { x, y: 0.55, z });
    add(cart, cyl(0.05, 0.05, 0.04, 8), C.black, { x, y: 0.05, z, rx: HALF });
  }
  for (const y of [0.55, 0.9]) for (const z of [-0.6, 0.6]) add(cart, box(0.62, 0.025, 0.025), C.iron, { y, z, shadow: false });
  for (const y of [0.55, 0.9]) for (const x of [-0.3, 0.3]) add(cart, box(0.025, 0.025, 1.2), C.iron, { x, y, shadow: false });
  for (let k = 0; k < 12; k++) {
    const col = [C.red, C.orange, C.blue, C.yellow, C.green, 0xc87a3a][k % 6];
    add(cart, ball(0.12 + (k % 3) * 0.015, 8, 6), col, { x: -0.16 + (k % 3) * 0.16, y: 0.36 + Math.floor(k / 6) * 0.22, z: -0.45 + (k % 6) * 0.18 });
  }
  const st1 = atStation(R, 1, cart, { h: 1.0, hu: 0.34, hv: 0.62 });

  // station 2, the climbing wall: a panel on the far wall, its holds in coloured routes, a top rope, the mat
  const wall = new THREE.Group();
  const wv = 3.7; // its length along the wall
  add(wall, box(wv, 3.55, 0.1), 0xd8d0c0, { x: 0.15, y: 1.78, z: -0.5 });
  for (let k = 0; k < 4; k++) add(wall, box(0.03, 3.55, 0.11), 0xb8b0a0, { x: -1.6 + k * 1.15, y: 1.78, z: -0.49, shadow: false });
  const routes = [C.red, C.blue, C.yellow, C.green, 0x9a4ac8];
  for (let k = 0; k < 46; k++) {
    const col = routes[k % 5];
    const x = -1.5 + ((k % 5) * 0.72) + (rng() - 0.5) * 0.4;
    const y = 0.3 + rng() * 3.0;
    add(wall, new THREE.DodecahedronGeometry(0.06 + rng() * 0.05, 0), col, { x, y, z: -0.43, shadow: false });
  }
  add(wall, box(0.2, 0.1, 0.12), C.steel, { x: -0.2, y: 3.45, z: -0.4 });
  for (const dx of [-0.25, -0.15]) beam(wall, [dx, 3.42, -0.37], [dx + 0.05, 0.9, -0.2], 0.022, C.red, { seg: 4, shadow: false });
  add(wall, box(wv - 0.2, 0.12, 1.05), C.vinyl, { x: 0.15, y: 0.06, z: 0.12 });
  const st2 = atStation(R, 2, wall, { h: 3.6, hu: 0.08, hv: 1.85, du: 0.42 });
  // a belayer waiting at the foot of the wall: a second of the Gym Floor's, no lines
  void st2;

  // the rack of canoe paddles and play parachutes against the back wall
  const rack = new THREE.Group();
  add(rack, box(1.4, 0.08, 0.3), pal.woodDark, { y: 1.5, z: -0.1 });
  add(rack, box(1.4, 0.08, 0.3), pal.woodDark, { y: 0.4, z: -0.1 });
  for (const x of [-0.66, 0.66]) add(rack, box(0.08, 1.9, 0.3), pal.woodDark, { x, y: 0.95, z: -0.1 });
  for (let k = 0; k < 3; k++) {
    const x = -0.45 + k * 0.22;
    beam(rack, [x, 0.05, 0.08], [x + 0.06, 1.8, -0.15], 0.04, 0xb8925a, { seg: 5 });
    add(rack, new THREE.SphereGeometry(0.1, 6, 4).scale(0.9, 2.2, 0.25), [C.red, C.yellow, C.green][k], { x: x + 0.01, y: 0.3, z: 0.07, rx: 0.13 });
  }
  for (let k = 0; k < 2; k++) add(rack, cyl(0.17, 0.17, 0.6, 10), [C.blue, C.red][k], { x: 0.42, y: 0.66 + k * 0.38, z: 0.02, rz: HALF });
  R.add(rack, 10.4, R.D - 0.45, 0, 'front');
  R.solid(10.4, R.D - 0.45, { hu: 0.72, hv: 0.22 }, 1.9);

  // the exhibits: a case of holds and a carabiner, the parachute (the kit's board), a case with the compass
  showcase(R, 0, (g) => caseOn(g, pal, (c, y) => {
    for (let k = 0; k < 3; k++) add(c, new THREE.DodecahedronGeometry(0.08, 0), [C.red, C.blue, C.yellow][k], { x: -0.3 + k * 0.15, y: y + 0.07 });
    add(c, hoop(0.07, 0.012, 10, 4), C.silver, { x: 0.25, y: y + 0.08, rx: 0.3 });
    add(c, hoop(0.12, 0.02, 12, 4), C.red, { x: 0.12, y: y + 0.02, rx: HALF });
  }));
  showcase(R, 2, (g) => caseOn(g, pal, (c, y) => {
    add(c, cyl(0.16, 0.17, 0.04, 16), 0x2a2a2a, { y: y + 0.02 });
    add(c, cyl(0.14, 0.14, 0.01, 16), C.paper, { y: y + 0.045 });
    add(c, box(0.02, 0.012, 0.22), C.red, { y: y + 0.055, z: -0.05, ry: 0.35 });
    add(c, box(0.02, 0.011, 0.22), C.ink, { y: y + 0.054, z: 0.05, ry: 0.35 });
    add(c, box(0.4, 0.005, 0.3), 0xd8c89a, { x: 0.05, y: y + 0.003, z: 0.0, ry: -0.2 }); // the map under it
  }));

  folk(R, { 0: { u: 10.1, v: 3.0, to: { u: 8.8, v: 4.8 }, chore: 'setdown', role: 'student' } });
  R.person('student', st1.u, 6.0, { u: W - 0.6, v: 7.3 }, { woman: false, chore: 'lean', id: 'student:landreneau:belayer' });
}

// ======================================================================================
// THE TRAINING HALL
// ======================================================================================

function treatmentTable(g, { len = 1.9, w = 0.72, h = 0.72, color = C.vinyl } = {}) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.05, h - 0.1, 0.05), C.steel, { x: sx * (w / 2 - 0.06), y: (h - 0.1) / 2, z: sz * (len / 2 - 0.08) });
  add(g, box(w - 0.06, 0.04, len - 0.12), C.steel, { y: 0.18 });
  add(g, box(w, 0.12, len), color, { y: h - 0.06 });
  add(g, box(w - 0.04, 0.06, 0.4), tone(color, 1.15), { y: h + 0.02, z: -len / 2 + 0.25 });
}
function treatment(R, rng, pal) {
  const W = R.W;
  // the demonstration table: an ankle's bones, a roll of tape, the goniometer that measures a joint's angle
  const demo = new THREE.Group();
  add(demo, box(0.1, 0.18, 0.08), 0xe8e0cc, { x: -0.15, y: 0.09, z: 0.2 });
  add(demo, box(0.24, 0.07, 0.1), 0xe8e0cc, { x: -0.07, y: 0.035, z: 0.2 });
  add(demo, cyl(0.05, 0.05, 0.05, 10), C.tape, { x: 0.15, y: 0.025, z: 0.25 });
  add(demo, box(0.3, 0.008, 0.03), 0xc0c4c8, { x: 0.05, y: 0.006, z: -0.2, ry: 0.4 });
  add(demo, box(0.3, 0.008, 0.03), 0xc0c4c8, { x: 0.05, y: 0.012, z: -0.2, ry: -0.3 });
  add(demo, cyl(0.04, 0.04, 0.01, 10), 0xc0c4c8, { x: 0.05, y: 0.014, z: -0.2 });
  onDemo(R, demo);

  // station 1, the treatment tables: one against the far wall (the volunteer lies on it), a second beside it
  const t1 = new THREE.Group();
  treatmentTable(t1);
  add(t1, box(0.16, 0.06, 0.22), 0x8ac8e8, { x: 0.05, y: 0.82, z: 0.7 }); // an ice bag on the ankle
  const st1 = atStation(R, 1, (() => {
    const g = new THREE.Group();
    t1.rotation.y = HALF; // its length along the wall
    g.add(t1);
    return g;
  })(), { h: 0.8, hu: 0.4, hv: 1.0 });
  const t2 = new THREE.Group();
  treatmentTable(t2, { color: tone(C.vinyl, 1.1) });
  add(t2, cyl(0.12, 0.12, 0.5, 8), 0xe8e0cc, { y: 0.82, z: 0.55, rz: HALF }); // a bolster
  add(t2, box(0.5, 0.02, 0.4), C.white, { y: 0.79, z: -0.2 }); // a folded towel
  R.add(t2, W - 3.6, 4.6, 0, 'board');
  t2.rotation.y += HALF;
  R.solid(W - 3.6, 4.6, { hu: 0.4, hv: 1.0 }, 0.8);

  // station 2, the taping bench: a high padded bench, a tray of white tape and pre-wrap, scissors, a heel pad
  const tb = new THREE.Group();
  for (const sx of [-1, 1]) add(tb, box(0.06, 0.82, 0.66), pal.woodDark, { x: sx * 0.68, y: 0.41 });
  add(tb, box(1.42, 0.05, 0.62), pal.wood, { y: 0.3 });
  add(tb, box(1.5, 0.12, 0.7), C.vinyl, { y: 0.88 });
  for (let k = 0; k < 6; k++) add(tb, cyl(0.045, 0.045, 0.05, 10), C.tape, { x: -0.6 + k * 0.08, y: 0.97, z: -0.22, rx: HALF });
  for (let k = 0; k < 3; k++) add(tb, cyl(0.05, 0.05, 0.07, 10), C.pink, { x: -0.6 + k * 0.1, y: 0.98, z: -0.08, rx: HALF });
  add(tb, box(0.04, 0.006, 0.16), C.silver, { x: 0.2, y: 0.945, z: -0.15, ry: 0.4 });
  add(tb, box(0.12, 0.03, 0.08), 0xc8a87a, { x: 0.35, y: 0.955, z: 0.0 });
  for (let k = 0; k < 4; k++) add(tb, box(0.24, 0.18, 0.2), [C.white, C.white, C.pink, C.blue][k], { x: -0.45 + k * 0.3, y: 0.42, z: 0.05 });
  const st2 = atStation(R, 2, tb, { h: 1.1, hu: 0.38, hv: 0.77 });

  // the AED on the front wall, between the window and the door
  const aed = new THREE.Group();
  add(aed, box(0.42, 0.5, 0.14), 0x3aa05a, { y: 1.4 });
  add(aed, box(0.3, 0.32, 0.02), 0xeaf2e8, { y: 1.42, z: 0.075 });
  add(aed, new THREE.SphereGeometry(0.06, 8, 6).scale(1, 0.9, 0.3), C.red, { x: -0.03, y: 1.46, z: 0.09 });
  add(aed, new THREE.SphereGeometry(0.06, 8, 6).scale(1, 0.9, 0.3), C.red, { x: 0.03, y: 1.46, z: 0.09 });
  R.add(aed, W - 3.0, 0.33, 0, 'back');
  // crutches leaning in the far corner by the door, a shelf of supplies on the back wall
  const crutch = new THREE.Group();
  for (const dx of [-0.1, 0.1]) {
    beam(crutch, [dx, 0, 0.15], [dx, 1.3, -0.05], 0.03, C.steel, { seg: 4 });
    add(crutch, box(0.14, 0.05, 0.05), 0x3a3a3a, { x: dx, y: 1.3, z: -0.05 });
  }
  R.add(crutch, W - 0.45, 1.0, 0, 'board');
  R.put(PR.shelf({ w: 1.4, h: 1.8, with: 'boxes', color: pal.wood }), 10.4, R.D - 0.45, { turn: 'front' });

  // the exhibits: the skeleton on its stand, the AED trainer in its case, the ice tub on the floor
  showcase(R, 0, (g) => {
    const sk = PR.skeleton({ h: 1.75 });
    g.add(sk);
  }, { hu: 0.35, hv: 0.35, h: 2.0 });
  showcase(R, 1, (g) => caseOn(g, pal, (c, y) => {
    add(c, box(0.34, 0.1, 0.28), 0x3aa05a, { y: y + 0.05 });
    add(c, box(0.2, 0.012, 0.14), C.ink, { y: y + 0.105 });
    for (const x of [-0.32, 0.32]) add(c, box(0.14, 0.01, 0.2), C.white, { x, y: y + 0.006, ry: x });
  }));
  showcase(R, 2, (g) => {
    add(g, box(1.15, 0.62, 0.7), C.steel, { y: 0.31 });
    add(g, box(1.05, 0.02, 0.6), 0x8ac8e0, { y: 0.56 });
    for (let k = 0; k < 9; k++) add(g, box(0.09, 0.07, 0.09), C.ice, { x: -0.42 + (k % 5) * 0.2, y: 0.58, z: -0.15 + Math.floor(k / 5) * 0.3, ry: k, shadow: false });
    add(g, box(1.21, 0.05, 0.76), 0x8a9096, { y: 0.64 });
  }, { hu: 0.6, hv: 0.38, h: 0.7 });

  // Bea lying on the table (her "sprained ankle" iced), Marcus taping at the bench
  folk(R, {
    0: { u: st1.table.u, v: st1.table.v, to: 'back', lie: 0.74, role: 'athlete', chore: null },
    1: { chore: 'tend', role: 'student' },
  });
  void st2;
}

// --- the Coaching Room: the whiteboard of drills, the racquet rack, the practice plan, a basket of balls ---
function coaching(R, rng, pal) {
  const W = R.W;
  const demo = new THREE.Group();
  racquet(demo, { x: 0, y: 0.015, z: 0.1, flat: true });
  for (let k = 0; k < 3; k++) add(demo, ball(0.034, 8, 6), C.tennis, { x: 0.22, y: 0.034, z: -0.3 + k * 0.08 });
  add(demo, cyl(0.05, 0.05, 0.02, 12), C.silver, { x: -0.2, y: 0.01, z: -0.3 });
  onDemo(R, demo);

  // station 1, the whiteboard of drills: on its wheeled stand, a court drawn on it, the X's and O's and their arrows
  const wb = new THREE.Group();
  for (const x of [-0.85, 0.85]) {
    add(wb, box(0.05, 1.9, 0.05), C.steel, { x, y: 0.95, z: -0.2 });
    add(wb, box(0.05, 0.05, 0.6), C.steel, { x, y: 0.05, z: -0.2 });
  }
  add(wb, box(1.7, 1.1, 0.04), C.steel, { y: 1.35, z: -0.2 });
  add(wb, box(1.62, 1.02, 0.01), 0xf8f8f6, { y: 1.35, z: -0.176 });
  inked(wb, [[-0.6, 0.95], [0.6, 0.95], [0.6, 1.75], [-0.6, 1.75], [-0.6, 0.95]], -0.168, C.green, 0.012);
  inked(wb, [[-0.6, 1.35], [0.6, 1.35]], -0.168, C.ink, 0.016);
  for (let k = 0; k < 4; k++) {
    add(wb, box(0.06, 0.012, 0.004), C.blue, { x: -0.35 + k * 0.22, y: 1.15, z: -0.166, rz: 0.78, shadow: false });
    add(wb, box(0.06, 0.012, 0.004), C.blue, { x: -0.35 + k * 0.22, y: 1.15, z: -0.166, rz: -0.78, shadow: false });
    add(wb, hoop(0.03, 0.006, 10, 3), C.red, { x: -0.3 + k * 0.2, y: 1.6, z: -0.166 });
  }
  inked(wb, [[-0.35, 1.2], [-0.1, 1.45], [0.25, 1.52]], -0.166, C.red, 0.01);
  inked(wb, [[0.2, 1.18], [0.42, 1.3], [0.3, 1.55]], -0.166, C.blue, 0.01);
  add(wb, box(1.4, 0.03, 0.08), C.steel, { y: 0.8, z: -0.15 });
  for (let k = 0; k < 3; k++) add(wb, cyl(0.012, 0.012, 0.12, 6), [C.blue, C.red, C.ink][k], { x: -0.2 + k * 0.08, y: 0.83, z: -0.14, rz: HALF });
  const st1 = atStation(R, 1, wb, { h: 2.0, hu: 0.32, hv: 0.9 });

  // a hopper of tennis balls and a stack of cones by the far window; a tactics board of a court on the back wall
  const hop = new THREE.Group();
  for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) add(hop, box(0.025, 0.7, 0.025), C.iron, { x, y: 0.35, z });
  add(hop, box(0.4, 0.3, 0.4), C.iron, { y: 0.75 });
  for (let k = 0; k < 14; k++) add(hop, ball(0.034, 6, 4), C.tennis, { x: -0.13 + (k % 4) * 0.087, y: 0.92 + Math.floor(k / 8) * 0.05, z: -0.13 + (Math.floor(k / 4) % 4) * 0.087, shadow: false });
  R.add(hop, W - 1.0, R.D - 1.2, 0, 'front');
  R.solid(W - 1.0, R.D - 1.2, 0.3, 1.0);
  const tac = new THREE.Group();
  add(tac, box(1.3, 0.8, 0.04), C.woodDark, { y: 1.6 });
  add(tac, box(1.2, 0.7, 0.01), 0x3a6aa8, { y: 1.6, z: 0.025 });
  inked(tac, [[-0.5, 1.33], [0.5, 1.33], [0.5, 1.87], [-0.5, 1.87], [-0.5, 1.33]], 0.034, C.white, 0.015);
  inked(tac, [[0, 1.33], [0, 1.87]], 0.034, C.white, 0.02);
  for (const [x, y, col] of [[-0.3, 1.5, C.red], [0.35, 1.72, C.yellow], [0.2, 1.45, C.yellow]]) add(tac, cyl(0.035, 0.035, 0.02, 10), col, { x, y, z: 0.04, rx: HALF });
  R.add(tac, 10.4, R.D - 0.3, 0, 'front');

  // the exhibits: the racquet rack, the practice plan
  showcase(R, 0, (g) => {
    add(g, box(1.2, 1.6, 0.06), pal.woodDark, { y: 1.3, z: -0.15 });
    for (let k = 0; k < 6; k++) racquet(g, { x: -0.45 + (k % 3) * 0.45, y: 1.0 + Math.floor(k / 3) * 0.65, z: -0.08, hue: [C.blue, C.red, C.yellow, C.green, C.ink, C.orange][k] });
    add(g, box(1.3, 0.06, 0.4), pal.woodDark, { y: 0.03 });
  }, { hu: 0.6, hv: 0.3, h: 2.1 });
  showcase(R, 1, (g) => boardOn(g, pal, (c, y, z) => {
    const blocks = [[C.yellow, 'warm'], [C.blue, 'skill'], [C.red, 'game'], [C.green, 'cool']];
    blocks.forEach(([col], k) => {
      add(c, box(0.2, 0.12, 0.01), col, { x: -0.36, y: y + 0.3 - k * 0.2, z, shadow: false });
      add(c, box(0.42, 0.025, 0.01), C.ink, { x: 0.05, y: y + 0.32 - k * 0.2, z, shadow: false });
      add(c, box(0.3, 0.02, 0.01), C.ink, { x: -0.01, y: y + 0.27 - k * 0.2, z, shadow: false });
    });
  }));

  folk(R, { 0: { chore: 'tally' } });
  students(R, [[5.4, 3.6], [5.4, 6.4]]);
  void st1;
}
// a tennis racquet: its frame, its strings, its throat and grip (standing on its butt, or flat with flat: true)
export function racquet(g, { x = 0, y = 0, z = 0, flat = false, hue = C.blue } = {}) {
  const r = new THREE.Group();
  add(r, new THREE.TorusGeometry(0.13, 0.012, 4, 14).scale(0.78, 1, 1), hue, { y: 0.48 });
  add(r, new THREE.CircleGeometry(0.12, 12).scale(0.78, 1, 1), 0xe8e4d4, { y: 0.48, shadow: false });
  for (const s of [-1, 1]) beam(r, [s * 0.04, 0.3, 0], [s * 0.08, 0.37, 0], 0.016, hue);
  add(r, box(0.03, 0.3, 0.025), C.black, { y: 0.15 });
  r.position.set(x, y, z);
  if (flat) r.rotation.x = -HALF;
  g.add(r);
}

// ======================================================================================
// THE CLUBHOUSE
// ======================================================================================

// --- the Front Office: the planning board, the salary cap, the stadium in miniature ---
function office(R, rng, pal) {
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, cyl(0.07, 0.07, 0.06, 12), C.red, { x: -0.2 + k * 0.16, y: 0.07, z: 0.25, rx: HALF });
  for (let k = 0; k < 4; k++) add(demo, box(0.22, 0.012, 0.3), [C.blue, C.yellow, C.white, C.blue][k], { x: 0.1, y: 0.006 + k * 0.012, z: -0.15, ry: k * 0.08 });
  onDemo(R, demo);

  // station 1, the planning board: a corkboard of game day — gates, staff, the sponsor's cards, the hour-by-hour
  const pb = new THREE.Group();
  for (const x of [-0.9, 0.9]) add(pb, box(0.07, 2.1, 0.07), pal.woodDark, { x, y: 1.05, z: -0.3 });
  add(pb, box(1.9, 1.2, 0.05), pal.woodDark, { y: 1.45, z: -0.3 });
  add(pb, box(1.8, 1.1, 0.02), C.cork, { y: 1.45, z: -0.27 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) if (rng() < 0.8) add(pb, box(0.2, 0.14, 0.008), [C.white, C.yellow, 0xa8d8f0, 0xf0b8c0][(r + c) % 4], { x: -0.72 + c * 0.29, y: 1.88 - r * 0.25, z: -0.255, rz: (rng() - 0.5) * 0.12, shadow: false });
  inked(pb, [[-0.8, 1.0], [0.8, 1.0]], -0.255, C.red, 0.025);
  add(pb, box(1.6, 0.6, 0.6), pal.wood, { y: 0.3, z: 0.05 });
  const st1 = atStation(R, 1, pb, { h: 2.2, hu: 0.4, hv: 0.98 });

  // the exhibits: the salary cap chart, the stadium model on its plinth
  showcase(R, 0, (g) => boardOn(g, pal, (c, y, z) => {
    for (let k = 0; k < 6; k++) {
      const h = 0.2 + ((k * 37) % 7) / 7 * 0.45;
      add(c, box(0.1, h, 0.01), k % 2 ? C.blue : C.yellow, { x: -0.36 + k * 0.145, y: y - 0.38 + h / 2, z, shadow: false });
    }
    inked(c, [[-0.45, y + 0.2], [0.45, y + 0.2]], z + 0.004, C.red, 0.025);
  }));
  showcase(R, 1, (g) => {
    add(g, box(1.0, 0.85, 0.8), pal.wallLight, { y: 0.425 });
    add(g, box(1.06, 0.05, 0.86), pal.wallDark, { y: 0.875 });
    const m = new THREE.Group();
    m.position.y = 0.9;
    m.scale.set(1, 1, 0.75);
    add(m, cyl(0.44, 0.46, 0.08, 20), 0xd8d2c2, { y: 0.04 });
    add(m, cyl(0.3, 0.3, 0.02, 20), C.turf, { y: 0.06 });
    add(m, new THREE.RingGeometry(0.24, 0.29, 20).rotateX(-HALF), C.track, { y: 0.072, shadow: false });
    for (let k = 0; k < 3; k++) add(m, new THREE.CylinderGeometry(0.36 + k * 0.035, 0.34 + k * 0.035, 0.05, 20, 1, true), [C.blue, C.yellow, C.blue][k], { y: 0.09 + k * 0.04 });
    for (const x of [-0.35, 0.35]) for (const z of [-0.35, 0.35]) add(m, box(0.015, 0.3, 0.015), C.steel, { x, y: 0.2, z });
    g.add(m);
  }, { hu: 0.55, hv: 0.45, h: 1.3 });

  // team pennants along the back wall over the windows
  const pen = new THREE.Group();
  for (let k = 0; k < 7; k++) add(pen, new THREE.ConeGeometry(0.16, 0.62, 3).rotateZ(HALF).scale(1, 1, 0.08), [C.blue, C.red, C.green, C.yellow, C.orange, C.teal, 0x8a3ac8][k], { x: -5.4 + k * 1.8, y: 3.25 });
  R.add(pen, R.W / 2, R.D - 0.32, 0, 'front');

  folk(R, { 0: { chore: 'tally' } });
  students(R, [[4.0, 6.4], [5.4, 3.6]]);
  void st1;
}

// --- the Press Box: the broadcast desk, the stats board, a camera at the window ---
function broadcast(R, rng, pal) {
  const W = R.W;
  const demo = new THREE.Group();
  add(demo, box(0.22, 0.02, 0.3), 0x2a5a3a, { x: -0.1, y: 0.01, z: 0.15 });
  add(demo, box(0.2, 0.004, 0.27), C.paper, { x: -0.1, y: 0.022, z: 0.15, shadow: false });
  add(demo, cyl(0.004, 0.004, 0.16, 5), C.yellow, { x: 0.05, y: 0.03, z: 0.15, rx: HALF, rz: 0.3 });
  add(demo, cyl(0.03, 0.04, 0.16, 8), C.black, { x: 0.15, y: 0.08, z: -0.25 });
  add(demo, ball(0.045, 8, 6), 0x5a5e64, { x: 0.15, y: 0.18, z: -0.25 });
  onDemo(R, demo);

  // station 1, the broadcast desk: a desk with the mixing board, two monitors, headsets on their hooks, a boom mic
  const desk = new THREE.Group();
  add(desk, box(1.6, 0.06, 0.8), pal.woodDark, { y: 0.78, z: -0.1 });
  for (const x of [-0.75, 0.75]) add(desk, box(0.06, 0.78, 0.74), pal.wood, { x, y: 0.39, z: -0.1 });
  add(desk, box(0.8, 0.05, 0.42), 0x2a2d30, { y: 0.835, z: 0.06 });
  for (let k = 0; k < 10; k++) {
    add(desk, box(0.012, 0.012, 0.22), C.black, { x: -0.34 + k * 0.075, y: 0.862, z: 0.08, shadow: false });
    add(desk, box(0.03, 0.03, 0.02), [C.red, C.white, C.yellow][k % 3], { x: -0.34 + k * 0.075, y: 0.875, z: 0.02 + (k % 4) * 0.04, shadow: false });
    if (k % 3 === 0) lit(desk, box(0.012, 0.008, 0.012), GLOW.green, { x: -0.34 + k * 0.075, y: 0.862, z: -0.08 });
  }
  for (const x of [-0.5, 0.45]) {
    add(desk, box(0.05, 0.25, 0.05), C.iron, { x, y: 0.94, z: -0.35 });
    add(desk, box(0.56, 0.36, 0.04), 0x1e2226, { x, y: 1.24, z: -0.34 });
    lit(desk, box(0.52, 0.32, 0.01), tone(x < 0 ? GLOW.screen : GLOW.green, 0.32), { x, y: 1.24, z: -0.315 });
  }
  trace(desk, [[-0.74, 1.12], [-0.6, 1.2], [-0.48, 1.16], [-0.35, 1.3]], -0.305, GLOW.screen);
  for (let k = 0; k < 6; k++) lit(desk, box(0.03, 0.02 + (k % 3) * 0.05, 0.005), GLOW.green, { x: 0.28 + k * 0.06, y: 1.12 + (0.02 + (k % 3) * 0.05) / 2, z: -0.305 });
  for (const x of [-0.65, 0.65]) {
    add(desk, hoop(0.09, 0.012, 10, 4), C.black, { x, y: 0.98, z: 0.25 });
    add(desk, box(0.06, 0.07, 0.04), C.black, { x: x - 0.09, y: 0.92, z: 0.25 });
  }
  beam(desk, [0.75, 0.81, -0.3], [0.55, 1.3, -0.05], 0.025, C.iron);
  beam(desk, [0.55, 1.3, -0.05], [0.25, 1.15, 0.2], 0.02, C.iron);
  add(desk, cyl(0.03, 0.03, 0.12, 8), C.black, { x: 0.25, y: 1.12, z: 0.22, rx: 0.6 });
  const st1 = atStation(R, 1, desk, { h: 1.5, hu: 0.42, hv: 0.82 });

  // station 2, the stats board: a tall board of number tiles the intern changes by hand
  const sb = new THREE.Group();
  add(sb, box(1.7, 2.7, 0.08), 0x2a4a3a, { y: 1.45, z: -0.42 });
  add(sb, box(1.78, 0.1, 0.12), pal.woodDark, { y: 2.84, z: -0.42 });
  for (let r = 0; r < 9; r++) {
    add(sb, box(1.5, 0.006, 0.01), 0x9ab8a8, { y: 0.5 + r * 0.26 + 0.12, z: -0.375, shadow: false });
    for (let c = 0; c < 5; c++) {
      const on = r === 0 || rng() < 0.75;
      add(sb, box(0.18, 0.16, 0.012), on ? C.white : 0x1e3a2c, { x: -0.56 + c * 0.28, y: 0.5 + r * 0.26, z: -0.372, shadow: false });
      if (on && r > 0) add(sb, box(0.05, 0.1, 0.004), C.ink, { x: -0.56 + c * 0.28 + (rng() - 0.5) * 0.05, y: 0.5 + r * 0.26, z: -0.364, shadow: false });
    }
  }
  for (let k = 0; k < 6; k++) add(sb, box(0.18, 0.16, 0.03), C.white, { x: -0.6 + (k % 3) * 0.22, y: 0.1 + Math.floor(k / 3) * 0.04, z: -0.2 }); // spare tiles in their box
  add(sb, box(0.8, 0.14, 0.3), pal.wood, { y: 0.07, z: -0.2 });
  const st2 = atStation(R, 2, sb, { h: 2.9, hu: 0.25, hv: 0.9, du: 0.25 });

  // a broadcast camera on its tripod by the front window, looking out over the field
  const cam = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    beam(cam, [Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35], [0, 1.2, 0], 0.03, C.iron);
  }
  add(cam, box(0.24, 0.24, 0.5), 0x2a2d30, { y: 1.38 });
  add(cam, cyl(0.08, 0.1, 0.24, 10), C.black, { y: 1.38, z: -0.34, rx: HALF });
  add(cam, box(0.04, 0.04, 0.4), C.iron, { x: 0.12, y: 1.25, z: 0.3, ry: 0.3 });
  R.add(cam, W - 4.6, 1.15, 0, 'back');
  R.solid(W - 4.6, 1.15, 0.38, 1.6);

  // the exhibits: the headset in its case, the stats board (the kit's), the shot clock on its post
  showcase(R, 0, (g) => caseOn(g, pal, (c, y) => {
    add(c, hoop(0.1, 0.014, 12, 4), C.black, { y: y + 0.1 });
    for (const x of [-0.1, 0.1]) add(c, cyl(0.045, 0.045, 0.03, 10), C.black, { x, y: y + 0.04, rz: HALF });
    beam(c, [-0.1, y + 0.04, 0], [0.02, y + 0.03, 0.14], 0.012, C.black);
    add(c, ball(0.018, 6, 4), 0x5a5e64, { x: 0.02, y: y + 0.03, z: 0.15 });
  }));
  showcase(R, 2, (g) => {
    add(g, cyl(0.06, 0.08, 1.3, 8), C.iron, { y: 0.65 });
    add(g, box(0.5, 0.06, 0.5), C.iron, { y: 0.03 });
    add(g, box(0.62, 0.42, 0.22), C.black, { y: 1.5 });
    for (const [x, d] of [[-0.12, '2'], [0.12, '4']]) seven(g, d, { x, y: 1.5, z: 0.115, h: 0.3, color: GLOW.red });
  }, { hu: 0.35, hv: 0.3, h: 1.8 });

  folk(R, { 0: { chore: 'tinker' }, 1: { chore: 'reach' } });
  void st1;
  void st2;
}

// a seven-segment digit, glowing, on a face at z (a scoreboard's or a shot clock's)
const SEGS = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abfgcd', ':': ':' };
export function seven(g, d, { x = 0, y = 0, z = 0, h = 0.5, color = GLOW.amber, dim = null } = {}) {
  const w = h * 0.55;
  const t = h * 0.12;
  const on = SEGS[d] ?? '';
  if (d === ':') {
    for (const dy of [-h * 0.2, h * 0.2]) lit(g, box(t, t, 0.01), color, { x, y: y + dy, z });
    return;
  }
  const seg = { a: [0, h / 2, w, t], d: [0, -h / 2, w, t], g: [0, 0, w, t], b: [w / 2, h / 4, t, h / 2], c: [w / 2, -h / 4, t, h / 2], e: [-w / 2, -h / 4, t, h / 2], f: [-w / 2, h / 4, t, h / 2] };
  for (const [k, [sx, sy, sw, sh]] of Object.entries(seg)) {
    if (on.includes(k)) lit(g, box(sw, sh, 0.01), color, { x: x + sx, y: y + sy, z });
    else if (dim !== null) add(g, box(sw, sh, 0.01), dim, { x: x + sx, y: y + sy, z, shadow: false });
  }
}

export const LABS = { performance, strength, gym, training: treatment, broadcast };
// the rooms with no lab, furnished for their subject all the same (by room id)
export const ROOMS = { rutayisire: coaching, vanderkellen: office };
