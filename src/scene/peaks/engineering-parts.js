import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';

// IRONHOLD's pieces: the shared tools of engineering.js (iron, girders, trusses, chart boards) and THE LABS —
// each of the campus's eleven rooms furnished in its ROOM FRAME (hallkit.js: u from the board wall 0..W, v from
// the front wall 0..D; the lab third is u > 6.6; station 0 is the demonstration table by the board, stations 1
// and 2 stand against the far wall at v 4.6 and 7.3). The catalogue's own people (ROOMS[id].people) are stood by
// the kit at their stations; what is added here is the apparatus, the displays of the room's exhibits (each
// plain case or board taken away and the real thing stood in its place), and a few more people.

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
export const hoop = (r, tube, seg = 16, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
export const cone = (r, h, seg = 8) => new THREE.ConeGeometry(r, h, seg);
export const HALF = Math.PI / 2;

// the peak's iron and its lights
export const IRON = 0x34373c;
export const GIRDER = 0x4a4f57;
export const STEEL = 0x8a9096;
export const BRIGHT = 0xb8bec4; // machined steel
export const ORANGE = 0xe07a1f; // the college's own, and every machine guard's
export const YELLOW = 0xe8c030; // a hazard stripe
export const RED = 0xb8322a; // fire red
export const BRICK = 0x9a4f3a;
export const BRICK_DARK = 0x6a362a;
export const CONCRETE = 0x9a968e;
export const COPPER = 0xb8693a;
export const BRASS = 0xc9a14a;
export const TIMBER = 0x6e5236;
export const PAPER = 0xeee6cf;
export const INK = 0x3a3028;
export const GLOW_SCREEN = 0x8fe0c8;
export const GLOW_AMBER = 0xffc05a;
export const GLOW_RED = 0xff5a4a;
export const GLOW_GREEN = 0x8cf08a;
export const GLOW_BLUE = 0x6ac8ff;
export const GLOW_FIRE = 0xff8a3a;
export const GLOW_WHITE = 0xf4f8ff;

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};
export const beam = PR.beam;

// a bar of iron from a to b ([x, y, z]), t thick
export const bar = (g, a, b, t, color = GIRDER, shadow = true) => PR.beam(g, a, b, t, color, { shadow });

// an I-beam lying along x, centred at (x, y, z): its flanges and web (a girder seen from the side)
export function ibeam(g, len, { x = 0, y = 0, z = 0, h = 0.4, w = 0.24, color = GIRDER, ry = 0 } = {}) {
  const b = new THREE.Group();
  add(b, box(len, 0.05, w), color, { y: h / 2 - 0.025 });
  add(b, box(len, 0.05, w), color, { y: -h / 2 + 0.025 });
  add(b, box(len, h - 0.1, 0.05), tone(color, 0.85), {});
  b.position.set(x, y, z);
  b.rotation.y = ry;
  g.add(b);
  return b;
}

// A Pratt truss along x, centred on the origin: two frames `w` apart (z ±w/2), the bottom chord at y, the top
// at y + h, `n` panels, verticals and diagonals sloping down toward the middle; ties across the top.
// tension / compression colours, when given, paint the members as a loaded truss works them.
export function truss(g, { len = 8, h = 1.4, w = 1.6, n = 6, y = 0, t = 0.12, color = GIRDER, tension = null, compression = null, deck = null } = {}) {
  const x0 = -len / 2;
  const dx = len / n;
  const ten = tension ?? color;
  const com = compression ?? color;
  for (const z of w ? [-w / 2, w / 2] : [0]) {
    bar(g, [x0, y, z], [-x0, y, z], t * 1.2, ten); // the bottom chord is pulled
    bar(g, [x0 + dx, y + h, z], [-x0 - dx, y + h, z], t * 1.2, com); // the top chord is pushed
    bar(g, [x0, y, z], [x0 + dx, y + h, z], t * 1.1, com); // the end posts, raked
    bar(g, [-x0, y, z], [-x0 - dx, y + h, z], t * 1.1, com);
    for (let i = 1; i < n; i++) {
      const x = x0 + i * dx;
      bar(g, [x, y, z], [x, y + h, z], t * 0.8, com);
      // the diagonals run from the top of a post down toward the middle
      if (i < n / 2) bar(g, [x, y + h, z], [x + dx, y, z], t * 0.75, ten);
      else if (i > n / 2) bar(g, [x, y + h, z], [x - dx, y, z], t * 0.75, ten);
    }
  }
  if (w) {
    for (let i = 1; i < n; i++) bar(g, [x0 + i * dx, y + h, -w / 2], [x0 + i * dx, y + h, w / 2], t * 0.6, color, false);
    if (deck) add(g, box(len, 0.08, w + 0.1), deck, { y: y + 0.04 });
  }
  return g;
}

// a lit screen on a stand: w × h, its foot at y
export function screenOn(g, { w = 0.6, h = 0.4, x = 0, y = 0, z = 0, tilt = 0.1, color = GLOW_SCREEN, lines = 0, rng = null, ry = 0 } = {}) {
  const s = new THREE.Group();
  add(s, box(0.06, 0.12, 0.12), IRON, { y: 0.06, z: -0.04 });
  add(s, box(w + 0.05, h + 0.05, 0.04), 0x22262a, { y: 0.12 + h / 2, z: -0.01, rx: -tilt });
  lit(s, box(w, h, 0.01), tone(color, 0.5), { y: 0.12 + h / 2, z: 0.015, rx: -tilt });
  for (let k = 0; k < lines; k++) {
    const len = w * (0.3 + (rng ? rng() : 0.5) * 0.55);
    lit(s, box(len, 0.016, 0.01), color, { x: -w / 2 + 0.05 + len / 2, y: 0.12 + h - 0.06 - (k * (h - 0.1)) / lines, z: 0.025, rx: -tilt });
  }
  s.position.set(x, y, z);
  s.rotation.y = ry;
  g.add(s);
  return s;
}

// a line drawn on a board's face (x, y in the board's plane, a hair proud of z)
export function stroke(g, x0, y0, x1, y1, color = INK, t = 0.02, z = 0.05, glow = false) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const o = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0), shadow: false };
  if (glow) lit(g, box(len, t, 0.008), color, o);
  else add(g, box(len, t, 0.008), color, o);
}

// A framed board on two feet (an exhibit's own picture): draw(g, cy) puts the picture on its face, centred
// at (0, cy) in a 0.94 square, its plane at z 0.05.
export function frameBoard(draw, { w = 1.06, h = 1.06, feet = true, color = 0x4a3a2a } = {}) {
  const g = new THREE.Group();
  const cy = 1.3;
  if (feet) {
    for (const x of [-w / 2 + 0.06, w / 2 - 0.06]) {
      add(g, box(0.08, 1.85, 0.08), color, { x, y: 0.92 });
      add(g, box(0.1, 0.06, 0.5), color, { x, y: 0.03 });
    }
  }
  add(g, box(w, h, 0.06), color, { y: cy });
  add(g, box(w - 0.12, h - 0.12, 0.02), PAPER, { y: cy, z: 0.035, shadow: false });
  draw(g, cy);
  return g;
}

// a graph's two axes on a board
export function axes(g, cy, { w = 0.76, h = 0.6, color = INK } = {}) {
  stroke(g, -w / 2, cy - h / 2, w / 2, cy - h / 2, color, 0.02);
  stroke(g, -w / 2, cy - h / 2, -w / 2, cy + h / 2, color, 0.02);
}
// …and a curve through points [[x, y], …] (in the board's units about (0, cy))
export function curve(g, cy, pts, color = RED, t = 0.025) {
  for (let i = 1; i < pts.length; i++) stroke(g, pts[i - 1][0], cy + pts[i - 1][1], pts[i][0], cy + pts[i][1], color, t, 0.055);
}

// a bench top, 0.8 deep × 1.5 long, at h, with its cupboard under: the base most apparatus stands on
export function benchTop(g, { h = 0.86, w = 1.5, d = 0.8, color = 0x4a4f57, top = 0x6a6f76 } = {}) {
  add(g, box(w, 0.07, d), top, { y: h });
  add(g, box(w - 0.06, h - 0.07, d - 0.1), color, { y: (h - 0.07) / 2, z: -0.02 });
  return h + 0.035;
}

// a dial gauge: a round face on a stem, its needle — the engineer's eye on a number
export function gauge(g, { x = 0, y = 0, z = 0, r = 0.08, ry = 0, needle = 0.6, color = BRASS } = {}) {
  const d = new THREE.Group();
  add(d, cyl(r, r, 0.04, 12), color, { rx: HALF });
  add(d, cyl(r * 0.86, r * 0.86, 0.01, 12), PAPER, { z: 0.021, rx: HALF, shadow: false });
  add(d, box(r * 0.8, 0.01, 0.006), 0xa8322a, { x: Math.cos(needle) * r * 0.3, y: Math.sin(needle) * r * 0.3, z: 0.03, rz: needle, shadow: false });
  d.position.set(x, y, z);
  d.rotation.y = ry;
  g.add(d);
  return d;
}

// a hanging weight: a hook, a rod, a stack of slotted discs
export function weights(g, { x = 0, top = 1, z = 0, drop = 0.5, n = 4 } = {}) {
  add(g, cyl(0.01, 0.01, drop, 4), STEEL, { x, y: top - drop / 2, z, shadow: false });
  for (let k = 0; k < n; k++) add(g, cyl(0.1, 0.1, 0.045, 10), k % 2 ? 0x2c2f33 : 0x45494f, { x, y: top - drop - 0.03 - k * 0.05, z });
}

// a red extinguisher standing on the floor
export function extinguisher(g, { x = 0, z = 0, h = 0.62 } = {}) {
  add(g, cyl(0.09, 0.09, h, 8), RED, { x, y: h / 2, z });
  add(g, ball(0.09, 8, 4), RED, { x, y: h, z });
  add(g, box(0.05, 0.08, 0.16), IRON, { x, y: h + 0.1, z: z + 0.03 });
  add(g, cyl(0.015, 0.015, 0.3, 4), IRON, { x: x + 0.08, y: h - 0.05, z: z + 0.07, rz: 0.4, shadow: false });
}

// ======================================================================================
// THE ROOM FRAME's helpers (as tech.js keeps them)
// ======================================================================================

// a station's plain table taken away; the apparatus stood in its place against the far wall, facing the room
export function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77 } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
// something on the demonstration table (station 0: its top 0.9 up)
export function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
// one of the room's exhibits: its plain case or board taken away, the real thing stood there (spot kept)
export function atExhibit(R, i, group, { h = 1.9, hu = 0.5, hv = 0.36 } = {}) {
  if (!R.exhibits?.[i]) return null;
  const e = R.exhibit(i).clear();
  R.add(group, e.u, e.v, 0, 'front');
  R.solid(e.u, e.v, { hu, hv }, h);
  return e;
}
// a student at one of the six desks (0..5: rows from the board, two a row), the desk no longer offered as a seat
export function atDesk(R, P, i, opts = {}) {
  const u = [2.6, 4.0, 5.4][Math.floor(i / 2)];
  const v = [3.6, 6.4][i % 2];
  const p = R.person('student', u + 0.6, v, 'board', { seat: 0.29, ...opts });
  const k = P.spots.findIndex((s) => s.id === `desk:${R.id}:${i}`);
  if (k >= 0) P.spots.splice(k, 1);
  return p;
}

// ======================================================================================
// THE LABS
// ======================================================================================

// --- the Statics Lab (Forge Hall): the loaded truss, the testing machine, the broken bolts ---
function statics(R, rng, P) {
  // the demonstration table: calipers, a length of I-beam, a stick-built truss, a spring scale
  const demo = new THREE.Group();
  ibeam(demo, 0.5, { y: 0.06, h: 0.12, w: 0.08, z: -0.12, color: STEEL });
  const model = new THREE.Group();
  truss(model, { len: 0.7, h: 0.16, w: 0, n: 4, t: 0.018, color: 0xd8b878 });
  model.position.set(0.05, 0.03, 0.18);
  demo.add(model);
  add(demo, box(0.2, 0.012, 0.03), BRIGHT, { x: -0.48, y: 0.01, z: 0.12, ry: 0.3 }); // the calipers
  add(demo, box(0.012, 0.012, 0.06), BRIGHT, { x: -0.54, y: 0.01, z: 0.1, ry: 0.3 });
  add(demo, cyl(0.025, 0.025, 0.24, 6), BRASS, { x: 0.52, y: 0.012, z: -0.1, rz: HALF }); // the spring scale
  onDemo(R, demo);

  // station 1: the loaded truss — a steel truss across two stands, weights hung from its middle, strain gauges
  const tr = new THREE.Group();
  for (const x of [-0.66, 0.66]) {
    bar(tr, [x - 0.16, 0, 0.18], [x, 1.25, 0], 0.06, GIRDER);
    bar(tr, [x + 0.16, 0, -0.18], [x, 1.25, 0], 0.06, GIRDER);
    add(tr, box(0.1, 0.06, 0.4), IRON, { x, y: 1.26 });
  }
  const t = new THREE.Group();
  truss(t, { len: 1.44, h: 0.3, w: 0.26, n: 6, t: 0.035, color: GIRDER, tension: 0x6a4a4a, compression: 0x4a5a72 });
  t.position.y = 1.3;
  tr.add(t);
  weights(tr, { top: 1.3, drop: 0.32, n: 5 });
  gauge(tr, { x: 0.25, y: 1.12, z: 0.2, r: 0.07 });
  for (const x of [-0.45, -0.2, 0.2, 0.45]) lit(tr, box(0.04, 0.025, 0.01), x < 0 ? GLOW_RED : GLOW_GREEN, { x, y: 1.3, z: 0.14 });
  screenOn(tr, { w: 0.34, h: 0.22, x: -0.45, y: 0.0, z: 0.18, lines: 3, rng, color: GLOW_GREEN });
  atStation(R, 1, tr, { h: 1.7 });

  // station 2: the testing machine — base, two screw columns, the crosshead, a bar in the grips, its curve
  const tm = new THREE.Group();
  add(tm, box(0.66, 0.34, 0.5), 0x3a5a7a, { y: 0.17 });
  for (const x of [-0.24, 0.24]) add(tm, cyl(0.035, 0.035, 1.9, 8), BRIGHT, { x, y: 1.29 });
  add(tm, box(0.66, 0.16, 0.36), 0x3a5a7a, { y: 2.26 });
  add(tm, box(0.56, 0.12, 0.3), 0x4a6a8a, { y: 1.62 });
  add(tm, box(0.12, 0.14, 0.12), IRON, { y: 1.5 });
  add(tm, box(0.12, 0.14, 0.12), IRON, { y: 0.46 });
  add(tm, cyl(0.018, 0.018, 0.92, 8), BRIGHT, { y: 0.98 });
  add(tm, cyl(0.011, 0.011, 0.06, 8), BRIGHT, { y: 1.06 }); // the neck where it will part
  const sc = new THREE.Group();
  benchTop(sc, { h: 0.78, w: 0.5, d: 0.4 });
  screenOn(sc, { w: 0.4, h: 0.28, y: 0.8, color: GLOW_GREEN });
  // the stress-strain curve, lit on the screen: up the straight line, the yield, the hump, the break
  const curvePts = [[-0.16, -0.1], [-0.11, 0.04], [-0.09, 0.05], [-0.02, 0.08], [0.06, 0.09], [0.13, 0.06], [0.15, 0.0]];
  for (let i = 1; i < curvePts.length; i++) {
    const [x0, y0] = curvePts[i - 1];
    const [x1, y1] = curvePts[i];
    lit(sc, box(Math.hypot(x1 - x0, y1 - y0), 0.012, 0.006), GLOW_AMBER, { x: (x0 + x1) / 2, y: 0.8 + 0.26 + (y0 + y1) / 2, z: 0.03, rz: Math.atan2(y1 - y0, x1 - x0) });
  }
  sc.position.set(-0.5, 0, 0.55);
  sc.rotation.y = 0.4;
  tm.add(sc);
  atStation(R, 2, tm, { h: 2.4, hu: 0.42, hv: 0.72 });

  // the exhibits: the truss drawn in red and blue, the stress-strain curve, the tray of broken bolts
  atExhibit(R, 0, frameBoard((g, cy) => {
    const pts = [[-0.38, -0.12], [-0.25, 0.12], [-0.13, -0.12], [0, 0.12], [0.13, -0.12], [0.25, 0.12], [0.38, -0.12]];
    stroke(g, -0.38, cy - 0.12, 0.38, cy - 0.12, 0xa8322a, 0.03);
    stroke(g, -0.25, cy + 0.12, 0.25, cy + 0.12, 0x2a4a8a, 0.03);
    for (let i = 1; i < pts.length; i++) stroke(g, pts[i - 1][0], cy + pts[i - 1][1], pts[i][0], cy + pts[i][1], i % 2 ? 0x2a4a8a : 0xa8322a, 0.022);
    stroke(g, 0, cy - 0.12, 0, cy - 0.3, INK, 0.015);
    add(g, box(0.08, 0.08, 0.02), INK, { y: cy - 0.33, z: 0.05, shadow: false });
  }));
  atExhibit(R, 1, frameBoard((g, cy) => {
    axes(g, cy);
    curve(g, cy, [[-0.38, -0.3], [-0.24, 0.06], [-0.2, 0.08], [-0.05, 0.16], [0.1, 0.19], [0.24, 0.14], [0.3, 0.02]], 0xa8322a);
  }));
  const bolts = new THREE.Group();
  add(bolts, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(bolts, box(0.54, 0.84, 0.5), CONCRETE, { y: 0.48 });
  add(bolts, box(0.6, 0.05, 0.44), 0x2c2f33, { y: 0.93 });
  for (let k = 0; k < 7; k++) {
    const x = -0.22 + (k % 4) * 0.15;
    const z = k < 4 ? -0.08 : 0.1;
    add(bolts, cyl(0.025, 0.025, 0.14 - (k % 3) * 0.03, 6), k % 2 ? 0x6a5a48 : STEEL, { x, y: 0.97, z, rz: HALF, ry: rng() * 3, shadow: false });
    add(bolts, cyl(0.045, 0.045, 0.03, 6), STEEL, { x: x - 0.07, y: 0.97, z, rz: HALF, ry: rng() * 3, shadow: false });
  }
  atExhibit(R, 2, bolts, { h: 1.0, hu: 0.34, hv: 0.3 });

  // two students at the desks, drawing
  atDesk(R, P, 1, { woman: true });
  atDesk(R, P, 4, { woman: false });
}

// --- the Flow Lab (Forge Hall): the wind tunnel, the heat engine, the pressure gauges ---
function thermofluids(R, rng) {
  // the demonstration table: a venturi tube with its three glass manometer tubes
  const demo = new THREE.Group();
  add(demo, cyl(0.05, 0.05, 0.3, 8), 0xbfe0dc, { x: -0.3, y: 0.08, rz: HALF });
  add(demo, cyl(0.025, 0.05, 0.2, 8), 0xbfe0dc, { x: -0.05, y: 0.08, rz: HALF });
  add(demo, cyl(0.05, 0.025, 0.2, 8), 0xbfe0dc, { x: 0.15, y: 0.08, rz: -HALF });
  add(demo, cyl(0.05, 0.05, 0.3, 8), 0xbfe0dc, { x: 0.4, y: 0.08, rz: HALF });
  for (const [x, hh] of [[-0.3, 0.34], [0.05, 0.16], [0.4, 0.3]]) {
    add(demo, cyl(0.012, 0.012, 0.42, 5), 0xd8eef0, { x, y: 0.33, shadow: false });
    lit(demo, cyl(0.01, 0.01, hh, 5), GLOW_BLUE, { x, y: 0.12 + hh / 2 });
  }
  add(demo, box(1.1, 0.03, 0.2), TIMBER, { y: 0.015 });
  onDemo(R, demo);

  // station 1: the wind tunnel — a fan housing, a glass test section with a wing in it, smoke streaming over it
  const wt = new THREE.Group();
  const top = benchTop(wt, { h: 0.8 });
  add(wt, box(0.36, 0.42, 0.36), 0x3a5a7a, { x: -0.55, y: top + 0.21 }); // the fan's housing
  add(wt, cyl(0.15, 0.15, 0.02, 10), IRON, { x: -0.36, y: top + 0.21, rz: HALF });
  add(wt, box(0.62, 0.32, 0.3), 0xbfe0dc, { x: 0.05, y: top + 0.21, shadow: false });
  add(wt, box(0.3, 0.4, 0.38), 0x3a5a7a, { x: 0.52, y: top + 0.21 }); // the diffuser
  add(wt, box(0.26, 0.025, 0.16), 0xd8d0b8, { x: 0.02, y: top + 0.2, rz: 0.12 }); // the wing, tilted up
  for (let k = 0; k < 5; k++) {
    const y = top + 0.1 + k * 0.05;
    const bend = (k - 2) * 0.012;
    lit(wt, box(0.24, 0.006, 0.006), GLOW_WHITE, { x: -0.16, y, z: 0.0 });
    lit(wt, box(0.3, 0.006, 0.006), GLOW_WHITE, { x: 0.15, y: y + (k >= 2 ? 0.02 : -0.01) + bend, z: 0.0, rz: k >= 2 ? 0.08 : -0.04 });
  }
  screenOn(wt, { w: 0.3, h: 0.2, x: 0.45, y: top, z: 0.25, color: GLOW_SCREEN, lines: 3, rng });
  atStation(R, 1, wt, { h: 1.3 });

  // station 2: the heat engine — a boiler over a burner, its cylinder and the flywheel it turns
  const he = new THREE.Group();
  const t2 = benchTop(he, { h: 0.8 });
  add(he, cyl(0.14, 0.14, 0.42, 10), COPPER, { x: -0.35, y: t2 + 0.32, rz: HALF });
  lit(he, box(0.32, 0.05, 0.12), GLOW_FIRE, { x: -0.35, y: t2 + 0.06 });
  he.add(halo(GLOW_FIRE, 0.6, { x: -0.35, y: t2 + 0.1, opacity: 0.4 }));
  add(he, cyl(0.06, 0.06, 0.24, 8), BRASS, { x: 0.05, y: t2 + 0.25 });
  add(he, box(0.24, 0.02, 0.02), BRIGHT, { x: 0.18, y: t2 + 0.38 });
  add(he, cyl(0.2, 0.2, 0.04, 14), IRON, { x: 0.35, y: t2 + 0.3, z: 0.06, rx: HALF });
  for (let k = 0; k < 4; k++) add(he, box(0.38, 0.02, 0.02), IRON, { x: 0.35, y: t2 + 0.3, z: 0.06, rz: (k * Math.PI) / 4, shadow: false });
  gauge(he, { x: -0.35, y: t2 + 0.55, z: 0.06, r: 0.06 });
  add(he, cyl(0.012, 0.012, 0.2, 4), COPPER, { x: -0.35, y: t2 + 0.48 });
  atStation(R, 2, he, { h: 1.3 });

  // the far wall, by the door: the pump-and-pipe flow bench — a loop of pipe, its pump, a flow meter
  const loop = new THREE.Group();
  add(loop, box(0.5, 0.3, 0.4), 0x3a5a7a, { y: 0.15 });
  add(loop, cyl(0.12, 0.12, 0.2, 10), 0x3a5a7a, { y: 0.4, rx: HALF });
  for (const z of [-0.06, 0.06]) add(loop, cyl(0.03, 0.03, 1.5, 6), COPPER, { y: 1.0, z: z * 4 });
  add(loop, cyl(0.03, 0.03, 0.5, 6), COPPER, { y: 1.75, rx: HALF });
  add(loop, cyl(0.05, 0.05, 0.16, 8), 0xbfe0dc, { y: 1.2, z: 0.24 });
  lit(loop, cyl(0.02, 0.02, 0.1, 5), GLOW_BLUE, { y: 1.2, z: 0.24 });
  gauge(loop, { y: 1.45, z: -0.24, r: 0.07, ry: 0 });
  R.add(loop, 8.4, 1.75, 0, 'board');
  R.solid(8.4, 1.75, { hu: 0.25, hv: 0.35 }, 2.0);

  // the exhibits: an airfoil on a stand, the engine's cycle drawn, a cluster of pressure gauges
  const foil = new THREE.Group();
  add(foil, box(0.5, 0.08, 0.46), 0x4a4f57, { y: 0.04 });
  add(foil, cyl(0.03, 0.03, 1.1, 6), STEEL, { y: 0.6 });
  add(foil, new THREE.SphereGeometry(0.2, 10, 4).scale(2.2, 0.32, 1), 0xd8d0b8, { y: 1.22, rz: 0.12 });
  atExhibit(R, 0, foil, { h: 1.5, hu: 0.45, hv: 0.3 });
  atExhibit(R, 1, frameBoard((g, cy) => {
    axes(g, cy);
    curve(g, cy, [[-0.28, 0.22], [-0.2, 0.02], [-0.05, -0.1], [0.2, -0.18], [0.3, -0.2]], 0xa8322a);
    curve(g, cy, [[-0.28, 0.22], [-0.06, 0.13], [0.14, 0.02], [0.3, -0.2]], 0x2a4a8a);
  }));
  const gauges = new THREE.Group();
  add(gauges, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(gauges, box(0.5, 1.3, 0.12), 0x3a3d42, { y: 0.7, z: -0.1 });
  for (let k = 0; k < 6; k++) gauge(gauges, { x: -0.12 + (k % 2) * 0.24, y: 0.75 + Math.floor(k / 2) * 0.22, z: -0.02, r: 0.09, needle: rng() * 3 });
  add(gauges, cyl(0.02, 0.02, 1.0, 5), COPPER, { y: 0.9, z: -0.02, x: 0.0 });
  atExhibit(R, 2, gauges, { h: 1.5, hu: 0.34, hv: 0.3 });
}

// --- the Process Lab (Crucible Hall): the furnace, the reactor column, the metal microscope ---
function materials(R, rng, P) {
  // the demonstration table: a crucible in its tongs, a row of coupons from soft to hard, a hardness tester
  const demo = new THREE.Group();
  add(demo, cyl(0.06, 0.045, 0.1, 8), 0xd8c8b0, { x: -0.45, y: 0.05 });
  add(demo, box(0.34, 0.012, 0.02), IRON, { x: -0.25, y: 0.03, ry: 0.2 });
  for (let k = 0; k < 5; k++) add(demo, box(0.06, 0.02, 0.1), tone(BRIGHT, 1 - k * 0.09), { x: 0.0 + k * 0.08, y: 0.01, z: 0.12 });
  add(demo, box(0.14, 0.34, 0.16), 0x3a5a7a, { x: 0.45, y: 0.17, z: -0.12 });
  add(demo, box(0.14, 0.06, 0.24), 0x3a5a7a, { x: 0.45, y: 0.36, z: -0.06 });
  add(demo, cone(0.012, 0.05, 6), BRIGHT, { x: 0.45, y: 0.31, z: 0.02, rx: Math.PI });
  onDemo(R, demo);

  // station 1: the heat-treat furnace — a brick box on legs, its door ajar on a glowing chamber, the tongs, the quench tank
  const fu = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(fu, box(0.06, 0.6, 0.06), IRON, { x: sx * 0.55, y: 0.3, z: sz * 0.3 });
  add(fu, box(1.2, 0.7, 0.7), 0x5a5048, { y: 0.95 });
  add(fu, box(0.9, 0.5, 0.02), BRICK_DARK, { y: 0.95, z: 0.355 });
  lit(fu, box(0.5, 0.3, 0.01), GLOW_FIRE, { y: 0.95, z: 0.37 });
  fu.add(halo(GLOW_FIRE, 1.2, { y: 1.0, z: 0.5, opacity: 0.45 }));
  add(fu, box(0.6, 0.4, 0.04), 0x4a4440, { x: -0.55, y: 0.95, z: 0.55, ry: -1.1 }); // the door swung open
  add(fu, box(0.36, 0.2, 0.2), 0x3a3d42, { x: 0.35, y: 1.45 }); // the controller
  lit(fu, box(0.12, 0.05, 0.01), GLOW_RED, { x: 0.35, y: 1.47, z: 0.105 });
  add(fu, cyl(0.12, 0.12, 0.6, 6), 0x4a4f57, { y: 1.6, x: -0.3 }); // the flue
  add(fu, cyl(0.25, 0.25, 0.3, 10), 0x4a5a6a, { x: 0.3, y: 0.15, z: 0.2 }); // the quench tank
  lit(fu, cyl(0.22, 0.22, 0.01, 10), 0x6a90a8, { x: 0.3, y: 0.3, z: 0.2 });
  atStation(R, 1, fu, { h: 1.9, hu: 0.42, hv: 0.77 });

  // station 2: the reactor column — a tall glass column on its frame, packed, a jacketed flask under it, its condenser
  const rc = new THREE.Group();
  benchTop(rc, { h: 0.7 });
  add(rc, box(0.06, 2.3, 0.06), IRON, { x: -0.5, y: 1.15, z: -0.25 });
  add(rc, box(0.06, 2.3, 0.06), IRON, { x: 0.5, y: 1.15, z: -0.25 });
  add(rc, box(1.06, 0.06, 0.06), IRON, { y: 2.3, z: -0.25 });
  add(rc, cyl(0.12, 0.12, 1.4, 10), 0xcfe8ea, { y: 1.55, shadow: false });
  for (let k = 0; k < 6; k++) add(rc, cyl(0.125, 0.125, 0.02, 10), COPPER, { y: 0.95 + k * 0.24, shadow: false });
  lit(rc, cyl(0.1, 0.1, 0.5, 8), 0xe8c070, { y: 1.1 });
  add(rc, ball(0.18, 10, 7), 0xcfe8ea, { y: 0.82, shadow: false });
  lit(rc, ball(0.14, 8, 6), 0xe0a050, { y: 0.8 });
  add(rc, cyl(0.04, 0.04, 0.6, 6), 0xcfe8ea, { x: 0.3, y: 2.1, rz: 1.0 }); // the condenser
  add(rc, ball(0.08, 8, 5), 0xcfe8ea, { x: 0.52, y: 1.86 });
  gauge(rc, { x: -0.3, y: 1.9, z: 0.0, r: 0.07 });
  atStation(R, 2, rc, { h: 2.4 });

  // the exhibits: a rack of samples from the furnace, the metal microscope itself, a cut-away column tray
  const samples = new THREE.Group();
  add(samples, box(0.9, 1.3, 0.4), 0x4a4f57, { y: 0.65 });
  for (let r = 0; r < 4; r++) {
    add(samples, box(0.84, 0.03, 0.34), 0x5a5f66, { y: 0.4 + r * 0.28, z: 0.02 });
    for (let k = 0; k < 5; k++) add(samples, box(0.1, 0.06, 0.12), [0x8a9096, 0x6a5a6a, 0x4a5a7a, 0x8a6a4a, 0xb8bec4][(k + r) % 5], { x: -0.32 + k * 0.16, y: 0.45 + r * 0.28, z: 0.1, shadow: false });
  }
  atExhibit(R, 0, samples, { h: 1.4, hu: 0.48, hv: 0.26 });
  const scope = new THREE.Group();
  add(scope, box(0.5, 0.8, 0.44), 0x4a4f57, { y: 0.4 });
  add(scope, box(0.3, 0.06, 0.26), 0x2a2e32, { y: 0.83 });
  add(scope, box(0.08, 0.36, 0.1), 0xd8d8d0, { y: 1.04, z: -0.08 });
  add(scope, box(0.2, 0.05, 0.16), 0xd8d8d0, { y: 0.92, z: 0.04 });
  add(scope, cyl(0.035, 0.03, 0.12, 8), IRON, { y: 1.0, z: 0.06 });
  add(scope, cyl(0.025, 0.025, 0.14, 8), IRON, { y: 1.26, z: 0.02, rx: -0.6 });
  screenOn(scope, { w: 0.3, h: 0.24, x: 0.0, y: 0.86, z: -0.18, color: 0xc8c8d8 });
  // the grains of a steel, lit on its screen
  for (let k = 0; k < 7; k++) lit(scope, box(0.06 + rng() * 0.06, 0.006, 0.006), 0x4a4a5a, { x: -0.1 + rng() * 0.2, y: 1.04 + rng() * 0.16, z: -0.15, rz: rng() * 3 });
  atExhibit(R, 1, scope, { h: 1.4, hu: 0.3, hv: 0.3 });
  const tray = new THREE.Group();
  add(tray, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(tray, cyl(0.24, 0.24, 0.84, 12, true), 0xcfe8ea, { y: 0.5, shadow: false });
  for (let k = 0; k < 4; k++) add(tray, cyl(0.23, 0.23, 0.02, 12), COPPER, { y: 0.2 + k * 0.2 });
  for (let k = 0; k < 4; k++) add(tray, cyl(0.04, 0.04, 0.06, 6), BRASS, { x: 0.1, y: 0.24 + k * 0.2, z: 0.05 });
  atExhibit(R, 2, tray, { h: 1.0, hu: 0.3, hv: 0.3 });
  atDesk(R, P, 3, { woman: true });
}

// --- the Reactor Room (Crucible Hall, upstairs): the cloud chamber, the treatment bench, the radiation counter ---
function nuclear(R, rng) {
  // the demonstration table: a scale model of a fuel assembly, lead bricks, a dosimeter
  const demo = new THREE.Group();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) add(demo, cyl(0.012, 0.012, 0.6, 5), BRIGHT, { x: -0.4 + i * 0.035, y: 0.06, z: -0.07 + j * 0.035, rz: HALF, shadow: false });
  for (const x of [-0.6, -0.4, -0.2]) add(demo, box(0.02, 0.16, 0.16), BRASS, { x, y: 0.06, z: -0.02 });
  for (let k = 0; k < 3; k++) add(demo, box(0.2, 0.1, 0.1), 0x5a6068, { x: 0.25 + (k % 2) * 0.2, y: 0.05 + Math.floor(k / 2) * 0.1, z: 0.12 });
  add(demo, box(0.08, 0.14, 0.03), YELLOW, { x: 0.55, y: 0.07, z: -0.15 });
  onDemo(R, demo);

  // station 1: the cloud chamber — a black-floored glass box on its cold plate, its tracks glowing
  const cc = new THREE.Group();
  const top = benchTop(cc, { h: 0.8 });
  add(cc, box(0.8, 0.12, 0.6), 0x2a2e32, { y: top + 0.06 }); // the cold plate
  add(cc, box(0.76, 0.34, 0.56), 0xd8eef0, { y: top + 0.29, shadow: false });
  add(cc, box(0.72, 0.01, 0.52), 0x101214, { y: top + 0.125, shadow: false });
  for (let k = 0; k < 9; k++) {
    const len = 0.08 + rng() * 0.22;
    lit(cc, box(len, 0.004, k % 3 ? 0.004 : 0.008), GLOW_WHITE, { x: -0.28 + rng() * 0.56, y: top + 0.135, z: -0.2 + rng() * 0.4, ry: rng() * Math.PI });
  }
  cc.add(halo(0xbfe8ff, 0.9, { y: top + 0.2, opacity: 0.25 }));
  add(cc, box(0.3, 0.2, 0.25), 0x4a4f57, { x: 0.52, y: top + 0.1, z: -0.2 }); // the cooler
  atStation(R, 1, cc, { h: 1.3 });

  // station 2: the treatment bench — settling tank, sand filter, a row of jars from murky to clear, the jar tester
  const tb = new THREE.Group();
  const t2 = benchTop(tb, { h: 0.8 });
  add(tb, cyl(0.16, 0.16, 0.5, 10), 0xcfe8ea, { x: -0.5, y: t2 + 0.25, shadow: false });
  lit(tb, cyl(0.14, 0.14, 0.18, 10), 0x8a7a5a, { x: -0.5, y: t2 + 0.1 });
  add(tb, cyl(0.1, 0.1, 0.62, 10), 0xcfe8ea, { x: -0.15, y: t2 + 0.31, shadow: false });
  add(tb, cyl(0.09, 0.09, 0.3, 8), 0xd8c088, { x: -0.15, y: t2 + 0.15 });
  const murk = [0x7a6a48, 0x8a7a5a, 0xa09a7a, 0xb8c0b0, 0xc8e0e8];
  for (let k = 0; k < 5; k++) {
    add(tb, cyl(0.045, 0.045, 0.16, 8), 0xd8eef0, { x: 0.1 + k * 0.11, y: t2 + 0.08, z: 0.12, shadow: false });
    add(tb, cyl(0.04, 0.04, 0.12, 8), murk[k], { x: 0.1 + k * 0.11, y: t2 + 0.06, z: 0.12, shadow: false });
  }
  add(tb, box(0.6, 0.06, 0.12), 0x3a5a7a, { x: 0.32, y: t2 + 0.4, z: -0.1 }); // the jar tester's paddles
  for (let k = 0; k < 4; k++) add(tb, box(0.012, 0.3, 0.012), BRIGHT, { x: 0.12 + k * 0.13, y: t2 + 0.25, z: -0.1, shadow: false });
  atStation(R, 2, tb, { h: 1.3 });

  // the exhibits: the counter on its stand clicking at a sample; the chamber's tracks explained; the counter's tube
  const counter = new THREE.Group();
  add(counter, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(counter, box(0.54, 0.84, 0.5), CONCRETE, { y: 0.48 });
  add(counter, box(0.24, 0.16, 0.14), YELLOW, { y: 0.98, x: -0.08 });
  lit(counter, box(0.12, 0.05, 0.01), GLOW_GREEN, { x: -0.1, y: 1.0, z: 0.071 });
  add(counter, cyl(0.03, 0.03, 0.22, 8), STEEL, { x: 0.18, y: 0.95, z: 0.05, rz: HALF });
  add(counter, box(0.06, 0.04, 0.06), 0x5a6068, { x: 0.18, y: 0.92, z: -0.12 });
  atExhibit(R, 2, counter, { h: 1.1, hu: 0.34, hv: 0.3 });
  atExhibit(R, 1, frameBoard((g, cy) => {
    // the trefoil, then the three kinds of track: short thick, long thin, curling
    add(g, cyl(0.06, 0.06, 0.01, 10), INK, { x: -0.25, y: cy + 0.2, z: 0.05, rx: HALF, shadow: false });
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + HALF;
      add(g, box(0.1, 0.1, 0.01), YELLOW, { x: -0.25 + Math.cos(a) * 0.12, y: cy + 0.2 + Math.sin(a) * 0.12, z: 0.05, rz: a, shadow: false });
    }
    stroke(g, -0.05, cy + 0.2, 0.08, cy + 0.2, INK, 0.04);
    stroke(g, -0.32, cy - 0.05, 0.34, cy - 0.05, INK, 0.008);
    curve(g, cy, [[-0.32, -0.25], [-0.12, -0.27], [0.05, -0.22], [0.12, -0.15], [0.08, -0.1]], INK, 0.01);
  }));
}

// --- the Wing & Wave Room (Survey Hall): the wing models, the wave tank, the planning board ---
function flight(R, rng, P) {
  // the demonstration table: a model airliner on a stand, a ship's lines half-model
  const demo = new THREE.Group();
  add(demo, cyl(0.04, 0.03, 0.6, 8), 0xe8e4d8, { y: 0.24, rz: HALF });
  add(demo, box(0.08, 0.012, 0.6), 0xe8e4d8, { y: 0.24 });
  add(demo, box(0.05, 0.1, 0.012), ORANGE, { x: -0.28, y: 0.3 });
  add(demo, box(0.012, 0.16, 0.012), IRON, { y: 0.12 });
  add(demo, new THREE.SphereGeometry(0.12, 8, 4, 0, Math.PI).scale(2.4, 1, 0.6), 0x6e5236, { x: 0.2, y: 0.01, z: 0.18, rx: -HALF });
  onDemo(R, demo);

  // station 1: the wing models — wing sections on stands, a swept wing and a straight one, a slate of their lift
  const wm = new THREE.Group();
  const top = benchTop(wm, { h: 0.8 });
  for (let k = 0; k < 3; k++) {
    add(wm, cyl(0.012, 0.012, 0.2, 5), IRON, { x: -0.45 + k * 0.3, y: top + 0.1, z: 0.12 });
    add(wm, new THREE.SphereGeometry(0.1, 8, 4).scale(1.6, 0.12 + k * 0.05, 1.2), 0xd8d0b8, { x: -0.45 + k * 0.3, y: top + 0.22, z: 0.12, rz: 0.08 * k });
  }
  add(wm, box(0.5, 0.012, 0.12), 0xd8d0b8, { x: 0.3, y: top + 0.32, z: -0.15, ry: 0.5 });
  add(wm, box(0.5, 0.012, 0.12), 0xd8d0b8, { x: 0.3, y: top + 0.32, z: -0.15, ry: -0.5 });
  add(wm, cyl(0.012, 0.012, 0.3, 5), IRON, { x: 0.3, y: top + 0.16, z: -0.15 });
  screenOn(wm, { w: 0.34, h: 0.22, x: -0.4, y: top, z: -0.25, color: GLOW_SCREEN, lines: 3, rng });
  atStation(R, 1, wm, { h: 1.3 });

  // station 2: the wave tank — a long glass tank of water, the paddle at one end, a little hull riding the waves
  const wv = new THREE.Group();
  for (const x of [-0.65, 0.65]) add(wv, box(0.06, 0.7, 0.6), IRON, { x, y: 0.35 });
  add(wv, box(1.46, 0.05, 0.62), IRON, { y: 0.72 });
  add(wv, box(1.44, 0.4, 0.5), 0xd8eef0, { y: 0.95, shadow: false });
  for (let k = 0; k < 7; k++) add(wv, box(0.2, 0.26 + Math.sin(k * 1.1) * 0.03, 0.46), 0x4f9ab8, { x: -0.6 + k * 0.2, y: 0.87, shadow: false });
  add(wv, box(0.04, 0.4, 0.46), 0x5a6068, { x: -0.68, y: 1.0, rz: 0.15 }); // the paddle
  add(wv, new THREE.SphereGeometry(0.06, 8, 3, 0, Math.PI).scale(2.6, 1, 0.9), 0xd8c8a0, { x: 0.2, y: 1.04, rx: Math.PI });
  add(wv, box(0.12, 0.03, 0.08), ORANGE, { x: 0.2, y: 1.06 });
  atStation(R, 2, wv, { h: 1.3 });

  // the flight simulator in the far corner by the windows: a seat, a yoke, three screens
  const sim = new THREE.Group();
  add(sim, box(0.9, 0.12, 0.9), 0x2a2e32, { y: 0.06 });
  add(sim, box(0.42, 0.42, 0.44), 0x3a3d42, { y: 0.33, z: 0.12 });
  add(sim, box(0.42, 0.6, 0.08), 0x3a3d42, { y: 0.72, z: 0.32 });
  add(sim, box(0.7, 0.5, 0.3), 0x3a3d42, { y: 0.55, z: -0.3 });
  add(sim, cyl(0.02, 0.02, 0.2, 5), IRON, { y: 0.86, z: -0.12, rx: HALF });
  add(sim, box(0.18, 0.03, 0.03), IRON, { y: 0.88, z: -0.02 });
  for (const [x, ry] of [[-0.32, 0.5], [0, 0], [0.32, -0.5]]) screenOn(sim, { w: 0.3, h: 0.22, x, y: 0.8, z: -0.36, ry, color: 0x8ac8ff });
  R.add(sim, 8.15, 9.05, 0, 'board');
  R.solid(8.15, 9.05, { hu: 0.46, hv: 0.46 }, 1.3);

  // model aircraft hung from the ceiling over the lab
  for (const [u, v, ry] of [[7.2, 3.0, 0.4], [4.0, 5.0, -0.3]]) {
    const m = new THREE.Group();
    add(m, cyl(0.05, 0.035, 0.7, 8), 0xe8e4d8, { rz: HALF });
    add(m, box(0.12, 0.012, 0.8), 0xe8e4d8, {});
    add(m, box(0.06, 0.14, 0.012), ORANGE, { x: -0.32, y: 0.07 });
    add(m, box(0.06, 0.012, 0.26), 0xe8e4d8, { x: -0.32 });
    add(m, cyl(0.004, 0.004, 0.5, 3), IRON, { y: 0.25, shadow: false });
    R.add(m, u, v, 3.0, ry);
  }

  // the exhibits: a wing cut through, the wave tank explained, the planning board of flight and ship plans
  const section = new THREE.Group();
  add(section, box(0.5, 0.08, 0.46), 0x4a4f57, { y: 0.04 });
  add(section, cyl(0.03, 0.03, 1.0, 6), STEEL, { y: 0.55 });
  add(section, new THREE.SphereGeometry(0.22, 10, 4).scale(2.0, 0.4, 0.3), 0xd8d0b8, { y: 1.15 });
  for (let k = 0; k < 4; k++) add(section, box(0.02, 0.1, 0.1), TIMBER, { x: -0.3 + k * 0.2, y: 1.15 });
  atExhibit(R, 0, section, { h: 1.4, hu: 0.45, hv: 0.3 });
  atExhibit(R, 2, frameBoard((g, cy) => {
    stroke(g, -0.36, cy + 0.15, 0.36, cy + 0.15, 0x2a4a8a, 0.012);
    for (let k = 0; k < 6; k++) stroke(g, -0.36 + k * 0.12, cy + 0.15 + (k % 2 ? 0.04 : -0.04), -0.24 + k * 0.12, cy + 0.15 + (k % 2 ? -0.04 : 0.04), 0x2a4a8a, 0.012);
    curve(g, cy, [[-0.3, -0.1], [-0.2, -0.2], [0.2, -0.2], [0.3, -0.1]], INK, 0.015);
    stroke(g, -0.3, cy - 0.1, 0.3, cy - 0.1, INK, 0.015);
  }), { h: 1.9 });
  atExhibit(R, 1, frameBoard((g, cy) => {
    // a plan view of an airplane and a ship, in blueprint lines
    add(g, box(0.82, 0.82, 0.01), 0x2a4a7a, { y: cy, z: 0.045, shadow: false });
    stroke(g, -0.3, cy + 0.18, 0.1, cy + 0.18, GLOW_WHITE, 0.012);
    stroke(g, -0.12, cy + 0.02, -0.08, cy + 0.34, GLOW_WHITE, 0.012);
    stroke(g, 0.05, cy + 0.12, 0.05, cy + 0.24, GLOW_WHITE, 0.012);
    curve(g, cy, [[-0.3, -0.2], [-0.1, -0.12], [0.2, -0.12], [0.3, -0.2], [0.2, -0.28], [-0.1, -0.28], [-0.3, -0.2]], GLOW_WHITE, 0.012);
  }));
  atDesk(R, P, 2, { woman: false });
}

// --- the Bedrock Lab (Survey Hall, upstairs): the core samples, the drilling rig model, the rock press ---
function earth(R, rng) {
  // the demonstration table: hand specimens, a rock hammer, a hand lens, a compass
  const demo = new THREE.Group();
  const rock = [0x8a7a6a, 0xa89878, 0x5a5a62, 0xb8a888, 0x6a4a3a];
  for (let k = 0; k < 5; k++) add(demo, new THREE.DodecahedronGeometry(0.06 + rng() * 0.03, 0), rock[k], { x: -0.5 + k * 0.2, y: 0.06, z: (k % 2) * 0.12 - 0.06 });
  add(demo, box(0.28, 0.02, 0.03), TIMBER, { x: 0.3, y: 0.02, z: 0.2, ry: 0.3 });
  add(demo, box(0.04, 0.04, 0.12), IRON, { x: 0.43, y: 0.03, z: 0.25, ry: 0.3 });
  add(demo, cyl(0.04, 0.04, 0.015, 10), BRASS, { x: 0.55, y: 0.01, z: -0.15 });
  onDemo(R, demo);

  // station 1: the core samples — long trays of cylinders of rock, banded, in a rack
  const cs = new THREE.Group();
  const top = benchTop(cs, { h: 0.8, color: TIMBER, top: 0x8a6a48 });
  const bands = [0x8a7a6a, 0xa89070, 0x6a6a72, 0x9a8468, 0x5a4a40, 0xb8a888];
  for (let t = 0; t < 3; t++) {
    add(cs, box(1.36, 0.04, 0.2), 0x7a5a3a, { y: top + 0.02, z: -0.24 + t * 0.24 });
    for (let s = 0; s < 6; s++) add(cs, cyl(0.045, 0.045, 0.22, 7), bands[(s + t * 2) % bands.length], { x: -0.56 + s * 0.225, y: top + 0.08, z: -0.24 + t * 0.24, rz: HALF });
  }
  for (const z of [-0.36, 0.36]) add(cs, box(1.4, 0.08, 0.04), TIMBER, { y: top + 0.04, z });
  atStation(R, 1, cs, { h: 1.1 });

  // station 2: the drilling rig model — a lattice derrick on its floor over a cut-away of the rock layers
  const dm = new THREE.Group();
  const t2 = benchTop(dm, { h: 0.7 });
  const layers = [0x8a7a5a, 0xa8906a, 0x6a6a72, 0x5a4a40];
  for (let k = 0; k < 4; k++) add(dm, box(1.3, 0.12, 0.6), layers[k], { y: t2 + 0.06 + k * 0.12 });
  lit(dm, box(0.5, 0.06, 0.4), 0x3a2a1a, { x: 0.25, y: t2 + 0.14 }); // the oil-bearing sand
  add(dm, cyl(0.012, 0.012, 0.5, 5), BRIGHT, { y: t2 + 0.25, x: -0.1 });
  add(dm, box(0.5, 0.04, 0.4), GIRDER, { y: t2 + 0.5, x: -0.1 });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bar(dm, [-0.1 + sx * 0.18, t2 + 0.52, sz * 0.15], [-0.1, t2 + 1.5, 0], 0.025, ORANGE);
  for (let k = 1; k < 5; k++) {
    const y = t2 + 0.52 + k * 0.2;
    const r = 0.18 * (1 - k / 5);
    add(dm, box(r * 2, 0.015, 0.015), ORANGE, { x: -0.1, y, z: -r * 0.83, shadow: false });
    add(dm, box(r * 2, 0.015, 0.015), ORANGE, { x: -0.1, y, z: r * 0.83, shadow: false });
  }
  atStation(R, 2, dm, { h: 1.8 });

  // the exhibits: a core box opened, the rock press itself, the rig model explained (its plain case kept)
  const press = new THREE.Group();
  add(press, box(0.6, 0.3, 0.5), 0x3a5a7a, { y: 0.15 });
  for (const x of [-0.2, 0.2]) add(press, cyl(0.04, 0.04, 1.1, 8), BRIGHT, { x, y: 0.85 });
  add(press, box(0.56, 0.18, 0.36), 0x3a5a7a, { y: 1.45 });
  add(press, cyl(0.09, 0.09, 0.3, 10), BRIGHT, { y: 1.2 });
  add(press, cyl(0.07, 0.07, 0.16, 8), 0x8a7a6a, { y: 0.98 }); // the rock core under test
  add(press, cyl(0.12, 0.12, 0.05, 10), IRON, { y: 0.88 });
  gauge(press, { x: 0.26, y: 0.6, z: 0.26, r: 0.07 });
  atExhibit(R, 1, press, { h: 1.6, hu: 0.32, hv: 0.28 });
  const box1 = new THREE.Group();
  add(box1, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(box1, box(0.54, 0.84, 0.5), TIMBER, { y: 0.48 });
  add(box1, box(0.6, 0.08, 0.5), 0x7a5a3a, { y: 0.94 });
  for (let s = 0; s < 3; s++) add(box1, cyl(0.04, 0.04, 0.52, 7), bands[s + 1], { y: 1.0, z: -0.15 + s * 0.15, rz: HALF });
  atExhibit(R, 0, box1, { h: 1.1, hu: 0.34, hv: 0.3 });
}

// --- the Servo Shop (the Proving Works): the robot arm bench (it moves), the machining center, the gauge blocks ---
function robotics(R, rng, P) {
  // the demonstration table: gauge blocks in their case, calipers, a micrometer
  const demo = new THREE.Group();
  add(demo, box(0.4, 0.04, 0.24), TIMBER, { x: -0.25, y: 0.02 });
  for (let k = 0; k < 9; k++) add(demo, box(0.025, 0.02 + k * 0.006, 0.05), BRIGHT, { x: -0.4 + k * 0.035, y: 0.05 + k * 0.003, z: 0.02, shadow: false });
  add(demo, box(0.22, 0.012, 0.03), BRIGHT, { x: 0.2, y: 0.01, z: 0.1, ry: -0.2 });
  add(demo, box(0.012, 0.012, 0.07), BRIGHT, { x: 0.1, y: 0.01, z: 0.07, ry: -0.2 });
  add(demo, cyl(0.03, 0.03, 0.08, 8), BRIGHT, { x: 0.42, y: 0.03, z: -0.1, rz: HALF });
  add(demo, box(0.04, 0.08, 0.02), 0x4a4f57, { x: 0.36, y: 0.04, z: -0.1 });
  onDemo(R, demo);

  // station 1: the robot arm bench — a steel bench, its safety cage, the arm's base (the arm itself moves: below)
  const st = R.station(1).clear();
  const rb = new THREE.Group();
  const top = benchTop(rb, { h: 0.8, color: 0x3a3d42, top: 0x5a5f66 });
  for (const [x, z] of [[-0.7, -0.36], [0.7, -0.36], [-0.7, 0.36], [0.7, 0.36]]) add(rb, box(0.04, 1.4, 0.04), YELLOW, { x, y: top + 0.7, z });
  for (const z of [-0.36, 0.36]) add(rb, box(1.44, 0.04, 0.04), YELLOW, { y: top + 1.4, z });
  add(rb, box(1.4, 0.3, 0.01), YELLOW, { y: top + 0.15, z: -0.37, shadow: false });
  for (let k = 1; k < 5; k++) add(rb, box(1.4, 0.015, 0.015), IRON, { y: top + 0.3 + k * 0.22, z: -0.37, shadow: false });
  add(rb, cyl(0.14, 0.16, 0.1, 10), 0x2a2e32, { y: top + 0.05 });
  for (let k = 0; k < 3; k++) add(rb, box(0.08, 0.08, 0.08), [0xc0583a, 0x3a7ad0, 0xe0c040][k], { x: 0.35 + (k % 2) * 0.1, y: top + 0.04, z: 0.1 - k * 0.1 });
  add(rb, box(0.22, 0.12, 0.16), 0x2a2e32, { x: -0.5, y: top + 0.06, z: 0.15 }); // the teach pendant
  lit(rb, box(0.14, 0.08, 0.01), GLOW_SCREEN, { x: -0.5, y: top + 0.1, z: 0.235 });
  R.add(rb, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu: 0.42, hv: 0.77 }, 1.6);
  // the six-axis arm: turret → shoulder → elbow → wrist, live, so it may move; seen only from near the hall
  const at = R.at(st.table.u, st.table.v);
  const turret = new THREE.Group();
  add(turret, cyl(0.1, 0.12, 0.12, 10), ORANGE, { y: 0.06 });
  const shoulder = new THREE.Group();
  shoulder.position.y = 0.16;
  add(shoulder, ball(0.07, 8, 6), 0x3a3d42, {});
  add(shoulder, box(0.07, 0.42, 0.07), ORANGE, { y: 0.21 });
  const elbow = new THREE.Group();
  elbow.position.y = 0.42;
  add(elbow, ball(0.055, 8, 6), 0x3a3d42, {});
  add(elbow, box(0.055, 0.34, 0.055), ORANGE, { y: 0.17 });
  const wrist = new THREE.Group();
  wrist.position.y = 0.34;
  add(wrist, ball(0.04, 6, 4), 0x3a3d42, {});
  for (const s of [-1, 1]) add(wrist, box(0.015, 0.08, 0.03), IRON, { x: s * 0.025, y: 0.06 });
  elbow.add(wrist);
  shoulder.add(elbow);
  turret.add(shoulder);
  P.live(turret, { x: at.x, y: R.y + top, z: at.z });
  const ry0 = R.facing('board');
  P.animate((dt, t, me) => {
    const near = me && Math.hypot(me.x - at.x, me.z - at.z) < 26 && Math.abs(me.y - R.y) < 4;
    turret.visible = !!near;
    if (!near) return;
    const c = (t % 7) / 7;
    turret.rotation.y = ry0 + 1.1 * Math.sin(c * Math.PI * 2);
    const reach = 0.5 + 0.5 * Math.cos(c * Math.PI * 4);
    shoulder.rotation.x = 0.2 + 0.5 * reach;
    elbow.rotation.x = 0.6 + 0.7 * reach;
    wrist.rotation.x = 0.3 - 0.2 * reach;
  });

  // station 2: the machining center — a CNC mill in its enclosure, the spindle over a part, its control
  const cnc = new THREE.Group();
  add(cnc, box(1.3, 0.7, 0.7), 0x5a6a72, { y: 0.35 });
  add(cnc, box(1.3, 1.2, 0.05), 0x5a6a72, { y: 1.3, z: -0.33 });
  for (const x of [-0.63, 0.63]) add(cnc, box(0.05, 1.2, 0.7), 0x5a6a72, { x, y: 1.3 });
  add(cnc, box(1.3, 0.1, 0.7), 0x5a6a72, { y: 1.95 });
  add(cnc, box(0.9, 0.9, 0.02), 0xbfe0dc, { x: -0.1, y: 1.3, z: 0.34, shadow: false }); // the window
  add(cnc, box(0.8, 0.06, 0.4), 0x3a3d42, { y: 0.74 });
  add(cnc, box(0.2, 0.12, 0.14), 0xb8bec4, { y: 0.83 });
  add(cnc, box(0.2, 0.5, 0.2), 0x3a3d42, { y: 1.55, z: -0.1 });
  add(cnc, cyl(0.02, 0.02, 0.16, 6), BRIGHT, { y: 1.22, z: -0.05 });
  cnc.add(halo(0xd8f0ff, 0.6, { y: 1.2, z: 0.1, opacity: 0.25 }));
  add(cnc, box(0.25, 0.35, 0.08), 0x2a2e32, { x: 0.55, y: 1.4, z: 0.4 });
  lit(cnc, box(0.2, 0.16, 0.01), GLOW_GREEN, { x: 0.55, y: 1.48, z: 0.445 });
  for (let k = 0; k < 4; k++) lit(cnc, box(0.14 * (0.5 + rng() * 0.5), 0.01, 0.006), GLOW_GREEN, { x: 0.55, y: 1.36 - k * 0.03, z: 0.447 });
  atStation(R, 2, cnc, { h: 2.0 });

  // the exhibits: a second arm on its plinth, laid out joint by joint; the mill's parts; the gauge-block set (kept)
  const arm = new THREE.Group();
  add(arm, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(arm, box(0.54, 0.84, 0.5), CONCRETE, { y: 0.48 });
  add(arm, cyl(0.1, 0.12, 0.1, 10), ORANGE, { y: 0.95 });
  bar(arm, [0, 1.0, 0], [0.05, 1.35, 0], 0.06, ORANGE);
  bar(arm, [0.05, 1.35, 0], [0.22, 1.5, 0], 0.05, ORANGE);
  for (const [x, y] of [[0, 1.0], [0.05, 1.35], [0.22, 1.5]]) add(arm, ball(0.045, 6, 4), 0x3a3d42, { x, y });
  atExhibit(R, 0, arm, { h: 1.6, hu: 0.34, hv: 0.3 });
  const parts = new THREE.Group();
  add(parts, box(0.9, 0.82, 0.5), 0x4a4f57, { y: 0.41 });
  add(parts, box(0.9, 0.05, 0.5), 0x5a5f66, { y: 0.84 });
  for (let k = 0; k < 4; k++) add(parts, cyl(0.02 + k * 0.006, 0.02 + k * 0.006, 0.2 - k * 0.03, 8), BRIGHT, { x: -0.3 + k * 0.12, y: 0.95, z: 0.05 });
  add(parts, box(0.2, 0.08, 0.14), 0xb8bec4, { x: 0.25, y: 0.9, z: 0.05 });
  atExhibit(R, 1, parts, { h: 1.0, hu: 0.46, hv: 0.28 });
  atDesk(R, P, 0, { woman: false });
}

// --- the Torque Room (the Proving Works): the engine stand, the turbine bench, the battery modules, the dynamometer ---
function powertrain(R, rng) {
  // the demonstration table: battery modules in a row, cells showing in one cut open, its meter
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    add(demo, box(0.3, 0.14, 0.2), 0x3a4a5a, { x: -0.45 + k * 0.33, y: 0.07, z: -0.06 });
    add(demo, box(0.06, 0.02, 0.04), k % 2 ? RED : IRON, { x: -0.55 + k * 0.33, y: 0.15, z: -0.06 });
  }
  for (let k = 0; k < 6; k++) add(demo, cyl(0.025, 0.025, 0.1, 8), 0x5a8a5a, { x: 0.2 + (k % 3) * 0.06, y: 0.05, z: 0.13 + Math.floor(k / 3) * 0.06 });
  add(demo, box(0.12, 0.18, 0.05), YELLOW, { x: 0.52, y: 0.09, z: -0.1 });
  lit(demo, box(0.08, 0.04, 0.01), GLOW_GREEN, { x: 0.52, y: 0.13, z: -0.074 });
  onDemo(R, demo);

  // station 1: the engine stand — a four-cylinder engine on its stand, cut open: pistons, crank, valves picked out
  const en = new THREE.Group();
  add(en, box(0.1, 0.7, 0.1), RED, { x: -0.5, y: 0.35 });
  add(en, box(0.9, 0.06, 0.5), RED, { x: -0.1, y: 0.03 });
  add(en, box(0.1, 0.1, 0.4), RED, { x: -0.45, y: 0.72 });
  add(en, box(0.8, 0.5, 0.42), 0x6a6e74, { x: 0.05, y: 0.95 });
  add(en, box(0.8, 0.12, 0.36), 0x3a3d42, { x: 0.05, y: 1.26 });
  add(en, box(0.78, 0.46, 0.02), 0x2a2e32, { x: 0.05, y: 0.95, z: 0.215 }); // the cut face
  for (let k = 0; k < 4; k++) {
    const x = -0.24 + k * 0.17;
    const up = k === 0 || k === 3 ? 0.08 : -0.04;
    add(en, cyl(0.06, 0.06, 0.08, 10), BRIGHT, { x, y: 1.0 + up, z: 0.22 });
    add(en, box(0.02, 0.2, 0.02), BRIGHT, { x, y: 0.86 + up / 2, z: 0.225 });
    add(en, box(0.02, 0.06, 0.02), RED, { x: x - 0.03, y: 1.19, z: 0.225 });
    add(en, box(0.02, 0.06, 0.02), 0x3a7ad0, { x: x + 0.03, y: 1.19, z: 0.225 });
  }
  add(en, cyl(0.03, 0.03, 0.82, 6), BRIGHT, { x: 0.05, y: 0.75, z: 0.2, rz: HALF });
  add(en, cyl(0.17, 0.17, 0.05, 14), IRON, { x: 0.5, y: 0.85, rz: HALF });
  atStation(R, 1, en, { h: 1.5 });

  // station 2: the turbine bench — a small steam turbine, its casing's top half lifted to show the bladed rotor
  const tu = new THREE.Group();
  const t2 = benchTop(tu, { h: 0.75 });
  add(tu, new THREE.CylinderGeometry(0.24, 0.24, 0.7, 12, 1, false, 0, Math.PI).rotateZ(HALF), 0x5a6068, { y: t2 + 0.25 });
  add(tu, cyl(0.02, 0.02, 1.2, 6), BRIGHT, { y: t2 + 0.25, rz: HALF });
  for (let r = 0; r < 4; r++) {
    const x = -0.25 + r * 0.16;
    const rr = 0.12 + r * 0.025;
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      add(tu, box(0.012, rr, 0.04), BRASS, { x, y: t2 + 0.25 + Math.sin(a) * rr * 0.5, z: Math.cos(a) * rr * 0.5, rx: -a, ry: 0.4, shadow: false });
    }
  }
  add(tu, new THREE.CylinderGeometry(0.25, 0.25, 0.7, 12, 1, true, 0, Math.PI).rotateZ(HALF), 0x5a6068, { y: t2 + 0.75, z: -0.25, rx: 0.9 });
  gauge(tu, { x: 0.55, y: t2 + 0.45, z: 0.0, r: 0.06 });
  add(tu, cyl(0.05, 0.05, 0.5, 6), COPPER, { x: -0.6, y: t2 + 0.5 });
  atStation(R, 2, tu, { h: 1.3 });

  // the dynamometer by the door: a motor coupled to a brake drum, its readout
  const dy = new THREE.Group();
  add(dy, box(1.2, 0.3, 0.5), 0x3a3d42, { y: 0.15 });
  add(dy, cyl(0.18, 0.18, 0.4, 12), 0x3a7ad0, { x: -0.3, y: 0.5, rz: HALF });
  add(dy, cyl(0.22, 0.22, 0.2, 12), 0x6a6e74, { x: 0.25, y: 0.5, rz: HALF });
  add(dy, cyl(0.03, 0.03, 0.4, 6), BRIGHT, { x: 0.0, y: 0.5, rz: HALF });
  screenOn(dy, { w: 0.28, h: 0.2, x: 0.4, y: 0.3, z: 0.15, color: GLOW_AMBER, lines: 2, rng });
  R.add(dy, 8.2, 1.9, 0, 'board');
  R.solid(8.2, 1.9, { hu: 0.3, hv: 0.62 }, 1.0);

  // the exhibits: a piston and rod; the turbine's blade; the battery module (its plain case kept)
  const piston = new THREE.Group();
  add(piston, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(piston, box(0.54, 0.84, 0.5), CONCRETE, { y: 0.48 });
  add(piston, cyl(0.1, 0.1, 0.12, 12), BRIGHT, { y: 1.3 });
  add(piston, box(0.04, 0.3, 0.04), BRIGHT, { y: 1.1 });
  add(piston, cyl(0.06, 0.06, 0.04, 10), BRIGHT, { y: 0.96, rx: HALF });
  atExhibit(R, 0, piston, { h: 1.5, hu: 0.34, hv: 0.3 });
  const blade = new THREE.Group();
  add(blade, box(0.5, 0.08, 0.46), 0x4a4f57, { y: 0.04 });
  add(blade, cyl(0.03, 0.03, 1.0, 6), STEEL, { y: 0.55 });
  add(blade, box(0.06, 0.7, 0.18), BRASS, { y: 1.35, rz: 0.1, ry: 0.5 });
  atExhibit(R, 1, blade, { h: 1.8, hu: 0.3, hv: 0.26 });
}

// --- the Echo Room (the Proving Works, upstairs): the reverberation chamber, the mixing desk, the plans and charts ---
function acoustics(R, rng) {
  // the demonstration table: a measuring microphone on its stand, a sound level meter, a tuning fork, a speaker
  const demo = new THREE.Group();
  add(demo, cyl(0.01, 0.01, 0.4, 4), IRON, { x: -0.4, y: 0.2 });
  add(demo, cyl(0.02, 0.012, 0.12, 6), BRIGHT, { x: -0.4, y: 0.44, rx: 0.6 });
  add(demo, box(0.08, 0.2, 0.04), YELLOW, { x: -0.1, y: 0.1, z: 0.1 });
  lit(demo, box(0.05, 0.03, 0.01), GLOW_GREEN, { x: -0.1, y: 0.15, z: 0.122 });
  add(demo, box(0.012, 0.14, 0.012), BRIGHT, { x: 0.15, y: 0.08, z: -0.05 });
  add(demo, box(0.012, 0.14, 0.012), BRIGHT, { x: 0.18, y: 0.08, z: -0.05 });
  add(demo, box(0.22, 0.32, 0.2), 0x2a2e32, { x: 0.45, y: 0.16 });
  add(demo, cyl(0.07, 0.07, 0.01, 10), 0x4a4f57, { x: 0.45, y: 0.2, z: 0.105, rx: HALF });
  onDemo(R, demo);

  // a planning wall by the demonstration table, on the front wall: a timeline in coloured bars, cards in columns
  const plan = new THREE.Group();
  add(plan, box(1.6, 1.1, 0.04), 0xd8cfb4, { y: 1.75 });
  for (let k = 0; k < 6; k++) {
    const start = rng() * 0.8;
    add(plan, box(0.3 + rng() * 0.4, 0.08, 0.01), [0x3a7ad0, ORANGE, 0x3a9a6a][k % 3], { x: -0.6 + start + 0.2, y: 2.15 - k * 0.12, z: 0.025, shadow: false });
  }
  for (let c = 0; c < 3; c++) for (let k = 0; k < 2 + c; k++) add(plan, box(0.16, 0.1, 0.01), [0xf2e070, 0xf0b0a0, 0xb0e0c0][c], { x: -0.45 + c * 0.45, y: 1.45 - k * 0.0 + (k - 1) * 0.0 - k * 0.12 + 0.12, z: 0.025, shadow: false });
  R.add(plan, 3.6, 0.32, 0, 'back');

  // station 1: the reverberation chamber — a small booth, its door open on walls of foam wedges, a speaker and a mic
  const rc = new THREE.Group();
  add(rc, box(1.44, 2.2, 0.06), 0x5a5f66, { y: 1.1, z: -0.36 });
  for (const x of [-0.7, 0.7]) add(rc, box(0.06, 2.2, 0.76), 0x5a5f66, { x, y: 1.1 });
  add(rc, box(1.44, 0.06, 0.76), 0x5a5f66, { y: 2.2 });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) add(rc, cone(0.07, 0.14, 4), 0x3a3a46, { x: -0.55 + c * 0.22, y: 0.35 + r * 0.32, z: -0.28, rx: HALF, ry: (r + c) % 2 ? 0 : HALF, shadow: false });
  add(rc, box(0.24, 0.34, 0.2), 0x2a2e32, { x: -0.35, y: 0.17, z: 0.0 });
  add(rc, cyl(0.008, 0.008, 1.1, 4), IRON, { x: 0.3, y: 0.55, z: 0.1 });
  add(rc, cyl(0.015, 0.01, 0.08, 6), BRIGHT, { x: 0.3, y: 1.12, z: 0.1 });
  atStation(R, 1, rc, { h: 2.3, hu: 0.42, hv: 0.77 });

  // station 2: the mixing desk — a console of faders and lit meters, two monitors either side
  const mx = new THREE.Group();
  add(mx, box(1.4, 0.75, 0.6), 0x2a2e32, { y: 0.375 });
  add(mx, box(1.4, 0.06, 0.66), 0x3a3d42, { y: 0.8, rx: -0.18 });
  for (let k = 0; k < 12; k++) {
    add(mx, box(0.02, 0.012, 0.2), 0x5a5f66, { x: -0.6 + k * 0.11, y: 0.84, z: 0.08, rx: -0.18, shadow: false });
    add(mx, box(0.04, 0.03, 0.02), BRIGHT, { x: -0.6 + k * 0.11, y: 0.85, z: 0.04 + rng() * 0.12, rx: -0.18, shadow: false });
    const lvl = 0.04 + rng() * 0.12;
    lit(mx, box(0.025, lvl, 0.01), lvl > 0.13 ? GLOW_RED : lvl > 0.1 ? GLOW_AMBER : GLOW_GREEN, { x: -0.6 + k * 0.11, y: 0.9 + lvl / 2, z: -0.2 });
  }
  for (const x of [-0.55, 0.55]) {
    add(mx, box(0.24, 0.36, 0.22), 0x22262a, { x, y: 1.05, z: -0.12, ry: -x * 0.6 });
    add(mx, cyl(0.07, 0.07, 0.01, 10), 0x4a4f57, { x, y: 1.0, z: -0.01, rx: HALF, ry: -x * 0.6 });
  }
  screenOn(mx, { w: 0.5, h: 0.3, y: 0.86, z: -0.25, color: GLOW_SCREEN, lines: 4, rng });
  atStation(R, 2, mx, { h: 1.4 });

  // the exhibits: a panel of foam wedges; the critical path and the lifecycle drawn on their boards
  const foam = new THREE.Group();
  add(foam, box(0.9, 1.4, 0.1), 0x3a3d42, { y: 0.9 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) add(foam, cone(0.09, 0.16, 4), 0x3a3a46, { x: -0.3 + c * 0.2, y: 0.45 + r * 0.3, z: 0.1, rx: HALF, ry: (r + c) % 2 ? 0 : HALF, shadow: false });
  atExhibit(R, 0, foam, { h: 1.7, hu: 0.46, hv: 0.2 });
  atExhibit(R, 1, frameBoard((g, cy) => {
    const nodes = [[-0.32, 0], [-0.12, 0.18], [-0.12, -0.18], [0.1, 0.12], [0.12, -0.15], [0.32, 0]];
    const links = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [2, 3]];
    for (const [a, b] of links) stroke(g, nodes[a][0], cy + nodes[a][1], nodes[b][0], cy + nodes[b][1], a === 0 && b === 2 || a === 2 && b === 3 || a === 3 && b === 5 ? 0xa8322a : INK, 0.018);
    for (const [x, y] of nodes) add(g, cyl(0.04, 0.04, 0.01, 8), PAPER, { x, y: cy + y, z: 0.055, rx: HALF, shadow: false });
  }));
  atExhibit(R, 2, frameBoard((g, cy) => {
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      add(g, box(0.12, 0.08, 0.01), [0x3a7ad0, ORANGE, 0x3a9a6a, 0xa8322a, 0x7a5aa0][k], { x: Math.cos(a) * 0.26, y: cy + Math.sin(a) * 0.26, z: 0.05, shadow: false });
      const b = ((k + 1) / 5) * Math.PI * 2;
      stroke(g, Math.cos(a) * 0.26, cy + Math.sin(a) * 0.26, Math.cos(b) * 0.26, cy + Math.sin(b) * 0.26, INK, 0.012);
    }
  }), { h: 1.9 });
}

// --- the Prism Room (the Beacon Hall): the optical table, the laser bench, the ripple tank and the electromagnet ---
function optics(R, rng) {
  // the demonstration table: a ripple tank (rings of waves lit from under) and an electromagnet with its filings
  const demo = new THREE.Group();
  add(demo, box(0.5, 0.06, 0.5), 0x3a3d42, { x: -0.25, y: 0.03 });
  lit(demo, box(0.44, 0.01, 0.44), 0x5a9ab8, { x: -0.25, y: 0.065 });
  for (let k = 1; k <= 3; k++) lit(demo, hoop(k * 0.06, 0.004, 16, 3), GLOW_WHITE, { x: -0.25, y: 0.072, rx: HALF });
  add(demo, cyl(0.06, 0.06, 0.18, 10), COPPER, { x: 0.35, y: 0.09 });
  add(demo, cyl(0.02, 0.02, 0.24, 6), IRON, { x: 0.35, y: 0.12 });
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    add(demo, box(0.08, 0.004, 0.004), IRON, { x: 0.35 + Math.cos(a) * 0.12, y: 0.005, z: Math.sin(a) * 0.12, ry: -a, shadow: false });
  }
  onDemo(R, demo);

  // station 1: the optical table — the grey breadboard on its air legs, a laser, mirrors and lenses on posts, the beam
  const ot = new THREE.Group();
  for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) add(ot, cyl(0.07, 0.07, 0.78, 8), 0x8a9096, { x, y: 0.39, z });
  add(ot, box(1.46, 0.12, 0.76), 0x6a6e74, { y: 0.84 });
  for (let i = 0; i < 9; i++) add(ot, box(0.004, 0.002, 0.72), 0x3a3d42, { x: -0.64 + i * 0.16, y: 0.901, shadow: false });
  const y = 0.9;
  add(ot, box(0.34, 0.08, 0.08), 0x2a2e32, { x: -0.45, y: y + 0.08, z: -0.22 }); // the laser
  const path = [[-0.28, -0.22], [0.45, -0.22], [0.45, 0.2], [-0.2, 0.2]];
  for (let i = 1; i < path.length; i++) {
    const [x0, z0] = path[i - 1];
    const [x1, z1] = path[i];
    lit(ot, box(Math.abs(x1 - x0) + 0.004, 0.006, Math.abs(z1 - z0) + 0.004), GLOW_RED, { x: (x0 + x1) / 2, y: y + 0.12, z: (z0 + z1) / 2 });
  }
  for (const [x, z, ry] of [[0.45, -0.22, Math.PI / 4], [0.45, 0.2, -Math.PI / 4]]) {
    add(ot, cyl(0.008, 0.008, 0.1, 4), BRIGHT, { x, y: y + 0.05, z });
    add(ot, box(0.06, 0.06, 0.01), 0xc8d8e0, { x, y: y + 0.12, z, ry });
  }
  for (const x of [0.0, 0.2]) {
    add(ot, cyl(0.008, 0.008, 0.1, 4), BRIGHT, { x, y: y + 0.05, z: -0.22 });
    add(ot, cyl(0.04, 0.04, 0.012, 10), 0xd8eef0, { x, y: y + 0.12, z: -0.22, rz: HALF });
  }
  add(ot, box(0.1, 0.12, 0.02), PAPER, { x: -0.3, y: y + 0.1, z: 0.2 });
  lit(ot, box(0.012, 0.012, 0.004), GLOW_RED, { x: -0.3, y: y + 0.12, z: 0.212 });
  atStation(R, 1, ot, { h: 1.2 });

  // station 2: the laser bench — a black enclosure with its lid up, a green beam within, the interlock's warning lamp
  const lb = new THREE.Group();
  const top = benchTop(lb, { h: 0.8, color: 0x2a2e32, top: 0x3a3d42 });
  add(lb, box(1.3, 0.3, 0.6), 0x22262a, { y: top + 0.15 });
  add(lb, box(1.3, 0.02, 0.6), 0x22262a, { y: top + 0.45, z: -0.42, rx: -1.1 });
  lit(lb, box(1.0, 0.008, 0.008), GLOW_GREEN, { y: top + 0.32 });
  lit(lb, box(0.12, 0.012, 0.012), 0x5aff6a, { x: -0.5, y: top + 0.32 });
  add(lb, box(0.08, 0.14, 0.08), 0x2a2e32, { x: 0.5, y: top + 0.07 });
  add(lb, box(0.14, 0.1, 0.08), YELLOW, { x: -0.55, y: top + 0.38, z: 0.3 });
  lit(lb, ball(0.04, 6, 4), GLOW_RED, { x: -0.3, y: top + 0.46, z: 0.25 });
  lb.add(halo(GLOW_RED, 0.4, { x: -0.3, y: top + 0.46, z: 0.25, opacity: 0.5 }));
  for (const x of [0.2, 0.32]) add(lb, box(0.08, 0.04, 0.06), 0x2a6a3a, { x, y: top + 0.36, z: 0.25 }); // the goggles on their hook
  atStation(R, 2, lb, { h: 1.3 });

  // the exhibits: the optical table explained (its case kept), the double slit's fringes lit, a grating and its spectrum
  atExhibit(R, 1, frameBoard((g, cy) => {
    add(g, box(0.82, 0.82, 0.01), 0x14161a, { y: cy, z: 0.045, shadow: false });
    for (let k = -4; k <= 4; k++) {
      const b = Math.cos(k * 0.36) ** 2;
      lit(g, box(0.035, 0.5, 0.006), tone(GLOW_RED, 0.25 + 0.75 * b * (1 - Math.abs(k) * 0.08)), { x: k * 0.075, y: cy, z: 0.055 });
    }
  }));
  const grating = new THREE.Group();
  add(grating, box(0.66, 0.08, 0.6), 0x4a4f57, { y: 0.04 });
  add(grating, box(0.54, 0.84, 0.5), CONCRETE, { y: 0.48 });
  add(grating, box(0.12, 0.14, 0.02), 0xd8eef0, { x: -0.18, y: 1.05 });
  const spectrum = [0x8a3aff, 0x3a6aff, 0x3ad0ff, 0x5aff6a, 0xffe03a, 0xff8a3a, 0xff3a3a];
  for (let k = 0; k < 7; k++) lit(grating, box(0.04, 0.12, 0.004), spectrum[k], { x: 0.0 + k * 0.035, y: 1.05, z: -0.15 });
  add(grating, box(0.3, 0.2, 0.01), 0x14161a, { x: 0.1, y: 1.05, z: -0.16 });
  atExhibit(R, 2, grating, { h: 1.2, hu: 0.34, hv: 0.3 });
}

// --- the Burn Room (the Beacon Hall, upstairs): the burn table under its hood, the sprinkler rig, the risk board ---
function burn(R, rng) {
  // the demonstration table: a sprinkler head, a smoke detector cut open, a fire blanket, a hard hat
  const demo = new THREE.Group();
  add(demo, cyl(0.04, 0.03, 0.06, 8), BRASS, { x: -0.45, y: 0.03 });
  add(demo, cyl(0.06, 0.06, 0.01, 8), BRASS, { x: -0.45, y: 0.07 });
  lit(demo, cyl(0.008, 0.008, 0.03, 5), GLOW_RED, { x: -0.45, y: 0.04 });
  add(demo, cyl(0.07, 0.07, 0.04, 10), 0xeeeae0, { x: -0.15, y: 0.02 });
  add(demo, box(0.3, 0.04, 0.2), RED, { x: 0.18, y: 0.02, z: 0.1 });
  add(demo, new THREE.SphereGeometry(0.11, 8, 4, 0, Math.PI * 2, 0, HALF), YELLOW, { x: 0.45, y: 0.0, z: -0.08 });
  onDemo(R, demo);

  // the risk board by the demonstration table, on the front wall: a 5 × 5 grid green to red, cards pinned on it
  const risk = new THREE.Group();
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const s = (i + j) / 8;
    add(risk, box(0.2, 0.2, 0.02), s < 0.35 ? 0x5aa05a : s < 0.6 ? 0xe8c040 : s < 0.8 ? 0xe07a2a : 0xc03a2a, { x: -0.44 + i * 0.22, y: 1.3 + j * 0.22, shadow: false });
  }
  for (let k = 0; k < 4; k++) add(risk, box(0.1, 0.07, 0.01), PAPER, { x: -0.4 + rng() * 0.8, y: 1.35 + rng() * 0.8, z: 0.015, shadow: false });
  add(risk, box(1.2, 1.2, 0.02), 0x4a3a2a, { y: 1.74, z: -0.02 });
  R.add(risk, 3.6, 0.3, 0, 'back');

  // station 1: the burn table — a steel table and a crib of wood on it under the hood, a small flame, the duct
  const bt = new THREE.Group();
  for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) add(bt, box(0.05, 0.75, 0.05), STEEL, { x, y: 0.375, z });
  add(bt, box(1.4, 0.06, 0.7), 0x6a6e74, { y: 0.78 });
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) add(bt, box(k % 2 ? 0.3 : 0.04, 0.04, k % 2 ? 0.04 : 0.3), 0x8a6a48, { x: (k % 2 ? 0 : -0.1 + j * 0.1), y: 0.83 + k * 0.045, z: (k % 2 ? -0.1 + j * 0.1 : 0) });
  lit(bt, cone(0.1, 0.32, 6), GLOW_FIRE, { y: 1.15 });
  lit(bt, cone(0.05, 0.2, 5), GLOW_AMBER, { y: 1.12 });
  bt.add(halo(GLOW_FIRE, 1.4, { y: 1.15, opacity: 0.5 }));
  add(bt, new THREE.CylinderGeometry(0.2, 0.75, 0.5, 4, 1, true).rotateY(Math.PI / 4), 0x8a9096, { y: 2.25 });
  add(bt, box(0.3, 1.2, 0.3), 0x8a9096, { y: 3.1 });
  add(bt, cyl(0.06, 0.06, 0.4, 6), 0x3a3d42, { x: 0.5, y: 1.5, z: -0.3 });
  atStation(R, 1, bt, { h: 1.8 });

  // station 2: the sprinkler rig — a red pipe frame over a test bay, its heads, a riser with its valve and gauge
  const sp = new THREE.Group();
  add(sp, cyl(0.06, 0.06, 2.6, 8), RED, { x: -0.6, y: 1.3, z: -0.25 });
  add(sp, cyl(0.05, 0.05, 1.3, 8), RED, { x: 0.0, y: 2.5, z: -0.25, rz: HALF });
  add(sp, cyl(0.04, 0.04, 0.6, 8), RED, { x: 0.3, y: 2.5, z: 0.05, rx: HALF });
  for (const [x, z] of [[-0.2, -0.25], [0.3, -0.25], [0.3, 0.3]]) {
    add(sp, cyl(0.012, 0.012, 0.12, 5), BRASS, { x, y: 2.42, z });
    add(sp, cyl(0.05, 0.05, 0.01, 8), BRASS, { x, y: 2.35, z });
  }
  add(sp, box(1.3, 0.04, 0.7), 0x5a5f66, { y: 0.02 });
  add(sp, box(0.3, 0.5, 0.3), 0x8a6a48, { x: 0.2, y: 0.25 }); // a chair under test, as a box of fuel
  add(sp, cyl(0.1, 0.1, 0.14, 8), RED, { x: -0.6, y: 1.1, z: -0.25, rx: HALF });
  gauge(sp, { x: -0.6, y: 1.5, z: -0.16, r: 0.07 });
  atStation(R, 2, sp, { h: 2.6 });

  // extinguishers along the walls, a hose reel by the door, the fire doors held open with their red leaves
  const ext = new THREE.Group();
  extinguisher(ext, { x: -0.2 });
  extinguisher(ext, { x: 0.2, h: 0.5 });
  R.add(ext, 8.3, 9.35, 0, 'front');
  R.solid(8.3, 9.35, { hu: 0.36, hv: 0.18 }, 0.9);
  const door = new THREE.Group();
  add(door, box(1.0, 2.2, 0.08), RED, { y: 1.1 });
  add(door, box(0.7, 0.04, 0.06), BRIGHT, { y: 1.0, z: 0.06 });
  add(door, box(0.24, 0.3, 0.02), 0xd8eef0, { y: 1.6, z: 0.045 });
  R.add(door, 6.2, 0.36, 0, 'back');
  R.solid(6.2, 0.36, { hu: 0.5, hv: 0.08 }, 2.2);

  // the exhibits: the fire triangle; a sprinkler head under glass (its board kept); the risk matrix's own words
  atExhibit(R, 0, frameBoard((g, cy) => {
    const pts = [[0, 0.3], [-0.3, -0.22], [0.3, -0.22]];
    const cols = [GLOW_FIRE, 0x8a6a48, 0x6ac8ff];
    for (let k = 0; k < 3; k++) {
      const [x0, y0] = pts[k];
      const [x1, y1] = pts[(k + 1) % 3];
      stroke(g, x0, cy + y0, x1, cy + y1, INK, 0.035);
      add(g, cyl(0.06, 0.06, 0.01, 10), cols[k], { x: x0, y: cy + y0, z: 0.055, rx: HALF, shadow: false });
    }
  }));
  atExhibit(R, 2, frameBoard((g, cy) => {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const s = (i + j) / 8;
      add(g, box(0.14, 0.14, 0.01), s < 0.35 ? 0x5aa05a : s < 0.6 ? 0xe8c040 : s < 0.8 ? 0xe07a2a : 0xc03a2a, { x: -0.3 + i * 0.15, y: cy - 0.3 + j * 0.15, z: 0.05, shadow: false });
    }
  }), { h: 1.9 });
}

export const LABS = { statics, thermofluids, materials, nuclear, flight, earth, robotics, powertrain, acoustics, optics, burn };
