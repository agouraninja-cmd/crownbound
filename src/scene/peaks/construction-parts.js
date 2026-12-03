import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';

// KEYSTONE's own pieces (construction.js is the peak; this is what it is furnished with):
//   LABS            the seven lab rooms, each furnished in its ROOM FRAME (see roomGroup below)
//   streetHouse     a house of the Model Street at one of its five stages
//   keystoneArch, treadwheelCrane, risingTower, waterTower, derrick, testGantry, yardFrame, wheelbarrow,
//   mixer, stake, rangePole, levelTripod, flagLine — the scenery out of doors
// Everything is built of mesh() pieces (they bake) and glowing() lamps (they fold); nothing here is a light.

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
export const cone = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg);
export const HALF = Math.PI / 2;
export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};
// a bar from a to b ([x, y, z] each): props.js's beam
export const bar = (g, a, b, t, color, o = {}) => PR.beam(g, a, b, t, color, o);

// the peak's materials
export const C = {
  concrete: 0xb9b5ab, concreteDark: 0x8f8b83, lumber: 0xdcb97f, lumberDark: 0xb48f58, osb: 0xc7a466,
  wrap: 0xeef0ec, wrapPrint: 0x3a6ab0, drywall: 0xece7da, pink: 0xe9a3a9, foam: 0x7fb0d8, cellulose: 0x9a968c,
  rebar: 0x6e4a3a, steel: 0x7c838b, iron: 0x3b3e44, safety: 0xf07a1a, yellow: 0xf0c330,
  brick: 0xa4553a, paper: 0xf3eddc, ink: 0x3b3a44, blue: 0x2d5f9e, blueLine: 0xe2ecff, cork: 0xb98a58,
  shingle: 0x5b5752, felt: 0x3d3d40, trim: 0xf2efe6, glass: 0x9cc4d4, oak: 0x8a5a32, oakDark: 0x5e3d22,
  brass: 0xc9a14a, red: 0xb8402f, green: 0x5f8a4a, cardboard: 0xc8a878, white: 0xf4f2ec, stone: 0xd2cbbb,
  res: 0xf0d25a, com: 0xd9604c, ind: 0x9a78c0, park: 0x6fae62, water: 0x5ea9d2, civic: 0x6f98d6,
  warm: 0xffd58a, screen: 0x9fe6d0,
};

// ======================================================================================
// THE ROOM FRAME, made simple: a Group stood at the room's corner (u 0, v 0) and turned so that inside it
// x IS u (from the board wall toward the far wall) and z IS v (from the front wall toward the back).
// A child's rotation.y of FACE.board looks toward the board, FACE.far toward the far wall, and so on.
// ======================================================================================

export const FACE = { back: 0, front: Math.PI, board: -HALF, far: HALF };

export function roomGroup(R) {
  const g = new THREE.Group();
  g.name = `room:${R.id}`;
  R.add(g, 0, 0, 0, 'back'); // 'back' turns the group's +z to +v and its +x to +u
  return g;
}

// a station moved (PEAKS.md: R.station(i) "to move or relabel"): where he stands, the way he looks, where the
// professor comes to
export function moveStation(R, i, stand, look, teacher = null) {
  const st = R.station(i);
  const w = R.at(stand.u, stand.v);
  st.u = stand.u;
  st.v = stand.v;
  st.x = w.x;
  st.z = w.z;
  st.facing = R.facing(look, stand);
  if (teacher) {
    const t = R.at(teacher.u, teacher.v);
    st.teacherAt = { x: t.x, z: t.z, y: R.y, facing: R.facing(look, teacher) };
  }
  return st;
}

// the catalogue's i-th person of this room, stood where the room wants them (the hall is raised with people: false)
export function folk(R, i, u, v, faceTo, extra = {}) {
  const who = CAT.ROOMS?.[R.id]?.people?.[i];
  if (!who) return null;
  return R.person(who.role ?? 'assistant', u, v, faceTo, { woman: who.woman ?? null, name: who.name, title: who.title, lines: who.lines, chore: 'tend', ...extra });
}

// an exhibit's plain case taken away and the room's own piece stood in its place (built facing +z, into the room)
function showAt(R, g, i, piece, { hu = 0.5, hv = 0.38, h = 1.9 } = {}) {
  if (!R.exhibits?.[i]) return;
  const e = R.exhibit(i).clear();
  piece.position.set(e.u, 0, e.v);
  piece.rotation.y = FACE.front;
  g.add(piece);
  R.solid(e.u, e.v, { hu, hv }, h);
}
// something on the demonstration table (station 0, its top 0.9 up), built facing +z (toward the class)
function onDemo(R, g, piece) {
  const st = R.station(0);
  piece.position.set(st.table.u, st.table.top ?? 0.9, st.table.v);
  piece.rotation.y = FACE.far; // the demonstration table faces the room: its +z toward the far wall
  g.add(piece);
}
const put = (g, piece, x, y, z, ry = 0) => {
  piece.position.set(x, y, z);
  piece.rotation.y = ry;
  g.add(piece);
  return piece;
};

// ---------- small things many rooms use ----------

// a sheet of paper (w × h, standing in x–y, its face toward +z) with a house drawn on it and a line or two of print
function listing(g, x, y, z, { w = 0.3, h = 0.38, rng, sold = false, ry = 0 } = {}) {
  const s = new THREE.Group();
  add(s, box(w, h, 0.006), C.paper, { shadow: false });
  const hx = (rng() - 0.5) * 0.04;
  add(s, box(w * 0.46, h * 0.22, 0.004), tone(0xc8d8e0, 0.9 + rng() * 0.15), { x: hx, y: h * 0.12, z: 0.005, shadow: false }); // the photo's wall
  add(s, box(w * 0.36, 0.012, 0.004), C.ink, { x: hx - w * 0.12, y: h * 0.3, z: 0.006, rz: 0.55, shadow: false }); // the roof
  add(s, box(w * 0.36, 0.012, 0.004), C.ink, { x: hx + w * 0.12, y: h * 0.3, z: 0.006, rz: -0.55, shadow: false });
  for (let k = 0; k < 3; k++) add(s, box(w * (0.7 - k * 0.15), 0.01, 0.004), C.ink, { y: -h * 0.12 - k * 0.04, z: 0.005, shadow: false });
  if (sold) add(s, box(w * 0.8, 0.05, 0.004), C.red, { y: h * 0.28, z: 0.008, rz: 0.4, shadow: false });
  s.position.set(x, y, z);
  s.rotation.y = ry;
  g.add(s);
}
// a drawing: a sheet with a plan in dark lines
function drawing(g, x, y, z, { w = 0.42, h = 0.3, rng, color = C.paper, line = C.ink, ry = 0 } = {}) {
  const s = new THREE.Group();
  add(s, box(w, h, 0.006), color, { shadow: false });
  add(s, box(w * 0.7, 0.01, 0.004), line, { y: h * 0.3, z: 0.005, shadow: false });
  add(s, box(w * 0.7, 0.01, 0.004), line, { y: -h * 0.3, z: 0.005, shadow: false });
  add(s, box(0.01, h * 0.6, 0.004), line, { x: -w * 0.35, z: 0.005, shadow: false });
  add(s, box(0.01, h * 0.6, 0.004), line, { x: w * 0.35, z: 0.005, shadow: false });
  for (let k = 0; k < 2; k++) {
    const vx = -w * 0.3 + rng() * w * 0.6;
    add(s, box(0.008, h * 0.6, 0.004), line, { x: vx, z: 0.005, shadow: false });
  }
  add(s, box(w * 0.3, 0.008, 0.004), line, { x: w * 0.1, y: (rng() - 0.5) * h * 0.4, z: 0.005, shadow: false });
  s.position.set(x, y, z);
  s.rotation.y = ry;
  g.add(s);
}
// a board on two feet (an exhibit's frame): w × h, its face at z 0.04, the face's middle at y
function easelBoard(g, { w = 1.0, h = 1.0, y = 1.3, color = 0xeadfc2, frame = C.oakDark } = {}) {
  for (const x of [-w / 2, w / 2]) {
    add(g, box(0.08, y + h / 2 + 0.05, 0.08), frame, { x, y: (y + h / 2 + 0.05) / 2 });
    add(g, box(0.1, 0.06, 0.5), frame, { x, y: 0.03 });
  }
  add(g, box(w + 0.08, h + 0.08, 0.06), frame, { y });
  add(g, box(w, h, 0.02), color, { y, z: 0.035, shadow: false });
  return y;
}
// a glass case on a cabinet (the things go on top of the cabinet, y 0.88, inside the glass)
function glassCase(g, pal) {
  add(g, box(1.0, 0.82, 0.66), pal.wood, { y: 0.41 });
  add(g, box(1.04, 0.06, 0.7), pal.woodDark, { y: 0.85 });
  add(g, box(1.04, 0.06, 0.7), pal.metal, { y: 1.57, shadow: false });
  for (const [x, z] of [[-0.5, -0.33], [0.5, -0.33], [-0.5, 0.33], [0.5, 0.33]]) add(g, box(0.03, 0.66, 0.03), pal.metal, { x, y: 1.21, z, shadow: false });
  return 0.88;
}
// glass for a case's front, drawn last (pale, so what is inside reads through the frame)
function caseGlass(g, pal) {
  add(g, box(0.96, 0.62, 0.01), tone(pal.glass, 1.15), { y: 1.21, z: 0.33, shadow: false });
}
// a plinth of the hall's stone
function plinth(g, pal, h = 0.9) {
  add(g, box(0.66, 0.08, 0.6), pal.wallDark, { y: 0.04 });
  add(g, box(0.54, h - 0.14, 0.5), pal.wallLight, { y: h / 2 });
  add(g, box(0.64, 0.07, 0.58), pal.wallDark, { y: h - 0.03 });
  return h;
}
// a bench top with its frame: the base most apparatus stands on; returns the top's height
function benchTop(g, { h = 0.86, w = 1.5, d = 0.8, color = 0x5a4430, top = 0x6e5440, x = 0, z = 0 } = {}) {
  add(g, box(w, 0.08, d), top, { x, y: h, z });
  add(g, box(w - 0.06, h - 0.08, d - 0.1), color, { x, y: (h - 0.08) / 2, z: z - 0.02 });
  return h + 0.04;
}
// a lumber board w × h × d (a two-by-four is 0.038 × 0.089), along x
const board = (g, len, x, y, z, { t = 0.038, d = 0.089, color = C.lumber, ry = 0, rz = 0 } = {}) => add(g, box(len, t, d), color, { x, y, z, ry, rz });

// ======================================================================================
// THE LABS
// ======================================================================================

// --- the Closing Room (Real Estate): the long oak closing table, the wall of listings ---
function closing(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // the closing table across the lab: oak, its head toward the far wall
  const T = { u0: 7.4, u1: 10.9, v0: 4.7, v1: 5.75, h: 0.66 };
  const tu = (T.u0 + T.u1) / 2;
  const tv = (T.v0 + T.v1) / 2;
  add(g, box(T.u1 - T.u0, 0.07, T.v1 - T.v0), C.oak, { x: tu, y: T.h, z: tv });
  add(g, box(T.u1 - T.u0 - 0.3, 0.12, T.v1 - T.v0 - 0.2), C.oakDark, { x: tu, y: T.h - 0.1, z: tv, shadow: false });
  for (const u of [T.u0 + 0.15, tu, T.u1 - 0.15]) for (const v of [T.v0 + 0.12, T.v1 - 0.12]) add(g, box(0.09, T.h - 0.04, 0.09), C.oakDark, { x: u, y: (T.h - 0.04) / 2, z: v });
  R.solid(tu, tv, { hu: (T.u1 - T.u0) / 2 + 0.05, hv: (T.v1 - T.v0) / 2 + 0.05 }, 1.0);
  const top = T.h + 0.04;
  // on it: the deed with its seal, the loan papers stacked, the pens, a folder at each place, the keys
  add(g, box(0.34, 0.004, 0.44), 0xeadcb4, { x: 10.2, y: top, z: tv, ry: 0.1, shadow: false });
  add(g, cyl(0.04, 0.04, 0.012, 8), C.red, { x: 10.28, y: top + 0.008, z: tv + 0.14, shadow: false });
  for (let k = 0; k < 9; k++) add(g, box(0.3, 0.006, 0.4), k % 3 ? C.paper : 0xe8e2cc, { x: 9.2 + (rng() - 0.5) * 0.02, y: top + k * 0.007, z: tv - 0.05, ry: (rng() - 0.5) * 0.1, shadow: false });
  for (const [u, v] of [[8.0, T.v0 + 0.25], [9.2, T.v0 + 0.25], [8.2, T.v1 - 0.25], [9.3, T.v1 - 0.25], [10.4, T.v1 - 0.25]]) {
    add(g, box(0.32, 0.01, 0.24), u % 2 ? 0x3a5a8a : 0x7a3a2a, { x: u, y: top, z: v, shadow: false });
    add(g, cyl(0.006, 0.006, 0.15, 5), C.ink, { x: u + 0.2, y: top + 0.008, z: v, rz: HALF, ry: rng(), shadow: false });
  }
  add(g, cyl(0.05, 0.06, 0.1, 8), C.ink, { x: 10.6, y: top + 0.05, z: tv - 0.2 }); // the notary's stamp
  add(g, cyl(0.03, 0.03, 0.006, 6), C.brass, { x: 7.8, y: top + 0.004, z: tv, shadow: false }); // the keys on their ring
  add(g, box(0.02, 0.004, 0.07), C.brass, { x: 7.8, y: top + 0.006, z: tv + 0.05, shadow: false });
  // the chairs: two on the near side, three on the far side; a buyer and a seller sit on the far side
  const chairAt = (u, v, face) => {
    put(g, PR.chair({ color: C.oakDark, rng }), u, 0, v, face);
    R.solid(u, v, 0.25, 0.9);
  };
  chairAt(8.0, 4.25, FACE.back);
  chairAt(9.2, 4.25, FACE.back);
  for (const u of [8.2, 9.3, 10.4]) chairAt(u, 6.2, FACE.front);
  R.person('visitor', 9.3, 6.2, { u: 9.3, v: 5.2 }, { seat: 0.29, woman: true, id: 'quintanilla:buyer' });
  R.person('visitor', 8.2, 6.2, { u: 8.2, v: 5.2 }, { seat: 0.29, woman: false, id: 'quintanilla:seller' });
  // the escrow officer at the head of the table
  folk(R, 0, 11.5, tv, { u: tu, v: tv }, { chore: 'tally' });
  // station 1, the closing table: he stands at its near side, by the deed
  R.station(1).clear();
  moveStation(R, 1, { u: 10.0, v: 3.7 }, { u: 10.0, v: tv }, { u: 11.0, v: 3.3 });
  // station 2, the wall of listings: the far wall from v 6.4 to 9.6, sheets in rows
  R.station(2).clear();
  const wall = new THREE.Group();
  add(wall, box(0.05, 1.6, 3.2), C.cork, { y: 1.6 });
  add(wall, box(0.07, 0.06, 3.3), C.oakDark, { y: 2.43 });
  add(wall, box(0.07, 0.06, 3.3), C.oakDark, { y: 0.77 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) listing(wall, -0.035, 1.07 + r * 0.5, -1.33 + c * 0.53, { rng, sold: rng() < 0.15, ry: -HALF });
  put(g, wall, W - 0.3, 0, 8.0);
  R.solid(W - 0.32, 8.0, { hu: 0.1, hv: 1.62 }, 2.5);
  moveStation(R, 2, { u: 11.3, v: 8.0 }, 'far', { u: 10.4, v: 7.2 });
  folk(R, 1, 12.0, 9.2, { u: W, v: 8.6 }, { chore: null });
  // the demonstration table: a little house, its key, a folder
  const demo = new THREE.Group();
  add(demo, box(0.3, 0.2, 0.26), 0xe8dcc0, { y: 0.1 });
  add(demo, hull([[-0.17, 0.2, -0.15], [0.17, 0.2, -0.15], [-0.17, 0.2, 0.15], [0.17, 0.2, 0.15], [-0.17, 0.34, 0], [0.17, 0.34, 0]]), C.red);
  add(demo, box(0.06, 0.1, 0.01), 0x6a3a2a, { y: 0.06, z: 0.135, shadow: false });
  add(demo, box(0.3, 0.01, 0.22), 0x3a5a8a, { x: 0.38, y: 0.005 });
  add(demo, cyl(0.03, 0.03, 0.006, 6), C.brass, { x: -0.3, y: 0.004, z: 0.1, shadow: false });
  onDemo(R, g, demo);
  // a rack of brochures by the door, a SOLD sign leaning by the front wall, a plant in the corner
  const rack = new THREE.Group();
  add(rack, box(0.42, 1.3, 0.2), C.oakDark, { y: 0.65 });
  for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) add(rack, box(0.16, 0.22, 0.02), [0x3a5a8a, 0xe8dcc0, C.red, 0x5f8a4a][(k + j) % 4], { x: -0.1 + j * 0.2, y: 0.35 + k * 0.28, z: 0.11, rx: -0.15, shadow: false });
  put(g, rack, W - 0.55, 0, 0.5, FACE.back);
  R.solid(W - 0.55, 0.5, { hu: 0.24, hv: 0.15 }, 1.3);
  const sold = new THREE.Group();
  add(sold, box(0.7, 0.45, 0.03), C.white, { y: 0.55 });
  add(sold, box(0.6, 0.12, 0.01), C.red, { y: 0.62, z: 0.02, shadow: false });
  add(sold, box(0.04, 0.9, 0.04), C.oakDark, { y: 0.45, z: -0.03 });
  put(g, sold, 7.3, 0, 0.45, FACE.back);
  put(g, PR.planter({ w: 0.5, d: 0.5, h: 0.5, round: true, plant: 'shrub', color: 0x8a6a4a, rng }), 6.9, 0, 9.4);
  R.solid(6.9, 9.4, 0.3, 1.0);
  // the exhibits: a framed deed, the township grid, the bundle of sticks
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 0.8, h: 1.0, y: 1.3, color: 0xeadcb4, frame: 0x6a4a2a });
    add(p, box(0.5, 0.06, 0.01), C.ink, { y: y + 0.36, z: 0.05, shadow: false }); // the heading
    for (let k = 0; k < 7; k++) add(p, box(0.6 - (k % 3) * 0.08, 0.018, 0.008), 0x5a4a3a, { y: y + 0.22 - k * 0.07, z: 0.05, shadow: false });
    add(p, cyl(0.07, 0.07, 0.012, 10), C.red, { x: 0.22, y: y - 0.34, z: 0.05, rx: HALF, shadow: false }); // the seal
    add(p, box(0.25, 0.01, 0.008), C.ink, { x: -0.15, y: y - 0.36, z: 0.05, rz: 0.15, shadow: false }); // a signature
    return p;
  })());
  showAt(R, g, 1, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 0.96, h: 0.96, y: 1.3, color: 0xe8e2cc });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      const sec = 6 * j + (j % 2 ? 6 - i : i + 1); // the sections run back and forth, 1 in the north-east... drawn as a grid
      add(p, box(0.135, 0.135, 0.006), sec === 16 ? 0x6f98d6 : (i + j) % 2 ? 0xd8d0a8 : 0xc8c098, { x: -0.36 + i * 0.145, y: y + 0.36 - j * 0.145, z: 0.048, shadow: false });
    }
    add(p, box(0.0675, 0.0675, 0.008), C.red, { x: -0.36 + 2 * 0.145 - 0.034, y: y + 0.36 - 3 * 0.145 + 0.034, z: 0.05, shadow: false }); // a forty
    return p;
  })());
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    const h = plinth(p, pal, 0.95);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      add(p, cyl(0.022, 0.022, 0.9, 5), tone(0x9a7048, 0.85 + (k % 3) * 0.1), { x: Math.cos(a) * 0.05, y: h + 0.45, z: Math.sin(a) * 0.05, rz: (k - 3) * 0.04 });
    }
    add(p, cyl(0.03, 0.022, 0.9, 5), 0x9a7048, { x: 0.18, y: h + 0.03, z: 0.12, rz: HALF, ry: 0.4 }); // one stick handed over: a lease
    add(p, new THREE.TorusGeometry(0.09, 0.02, 4, 10), C.red, { y: h + 0.45, rx: HALF, shadow: false }); // the ribbon
    return p;
  })(), { hu: 0.35, hv: 0.32, h: 1.9 });
}

// --- the Model Apartment (Property Management): the leasing desk, a small home, its utility closet ---
function apartment(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // the floors of the unit: kitchen vinyl, bath tile, a living-room rug
  for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) add(g, box(0.4, 0.01, 0.4), (i + j) % 2 ? 0xe8e2d4 : 0xc8bfae, { x: 10.85 + i * 0.4, y: 0.006, z: 2.6 + j * 0.4, shadow: false });
  add(g, box(3.6, 0.012, 1.4), 0xf2f2ee, { x: 10.9, y: 0.006, z: 9.05, shadow: false });
  add(g, box(2.2, 0.014, 2.4), 0x7a8a6a, { x: 8.2, y: 0.007, z: 6.3, shadow: false });
  // the leasing desk by the door, the leasing agent behind it, the board of keys on the front wall
  const desk = new THREE.Group();
  add(desk, box(1.6, 1.0, 0.6), 0x8a6a4a, { y: 0.5 });
  add(desk, box(1.7, 0.05, 0.72), 0x5e4630, { y: 1.02 });
  for (let k = 0; k < 4; k++) add(desk, box(0.22, 0.004, 0.3), C.paper, { x: -0.5 + k * 0.05, y: 1.05 + k * 0.004, ry: rng() * 0.2, shadow: false });
  add(desk, box(0.2, 0.3, 0.02), C.white, { x: 0.55, y: 1.2, z: 0.25 });
  add(desk, box(0.16, 0.06, 0.01), 0x3a5a8a, { x: 0.55, y: 1.26, z: 0.262, shadow: false }); // "now leasing"
  add(desk, cyl(0.08, 0.06, 0.06, 8), 0xe0e0d8, { x: 0.15, y: 1.07 }); // a bowl of mints
  put(g, desk, 9.05, 0, 1.2);
  R.solid(9.05, 1.2, { hu: 0.85, hv: 0.36 }, 1.2);
  folk(R, 0, 9.05, 0.6, { u: 9.05, v: 2.4 }, { chore: 'tally' });
  const keys = new THREE.Group();
  add(keys, box(0.7, 0.6, 0.04), C.oak, { y: 1.6 });
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      add(keys, box(0.012, 0.012, 0.05), C.brass, { x: -0.26 + c * 0.13, y: 1.78 - r * 0.17, z: 0.04, shadow: false });
      if (rng() < 0.75) add(keys, box(0.03, 0.07, 0.006), [C.brass, 0xc0c4c8][(r + c) % 2], { x: -0.26 + c * 0.13, y: 1.73 - r * 0.17, z: 0.06, shadow: false });
    }
  }
  put(g, keys, 7.25, 0, 0.27, FACE.back);
  R.station(1).clear();
  moveStation(R, 1, { u: 9.05, v: 2.35 }, { u: 9.05, v: 1.2 }, { u: 10.3, v: 2.7 });
  // the kitchen along the far wall: the fridge, the counter with its sink and stove, the cupboards over
  const kit = new THREE.Group();
  add(kit, box(0.6, 0.86, 2.6), 0xe8e4da, { y: 0.43 });
  add(kit, box(0.66, 0.04, 2.66), 0x4a4a4e, { y: 0.88 });
  add(kit, box(0.42, 0.02, 0.5), C.steel, { x: 0.02, y: 0.9, z: -0.5, shadow: false }); // the sink
  add(kit, cyl(0.015, 0.015, 0.25, 5), C.steel, { x: 0.25, y: 1.02, z: -0.5 });
  add(kit, box(0.5, 0.02, 0.6), 0x222224, { x: 0.02, y: 0.905, z: 0.65, shadow: false }); // the stove top
  for (const [dx, dz] of [[-0.12, 0.5], [0.12, 0.5], [-0.12, 0.8], [0.12, 0.8]]) add(kit, cyl(0.07, 0.07, 0.01, 8), 0x5a5a5e, { x: dx + 0.02, y: 0.92, z: dz, shadow: false });
  add(kit, box(0.35, 0.7, 2.4), 0xe8e4da, { x: 0.13, y: 1.95 }); // the cupboards over
  add(kit, box(0.7, 1.85, 0.75), 0xdcdcd6, { y: 0.925, z: -1.7 }); // the fridge
  add(kit, box(0.02, 0.5, 0.02), C.steel, { x: -0.36, y: 1.3, z: -1.45, shadow: false });
  put(g, kit, W - 0.55, 0, 4.0);
  R.solid(W - 0.55, 3.62, { hu: 0.4, hv: 1.75 }, 1.9);
  // the table for two
  put(g, PR.table({ w: 0.9, d: 0.9, h: 0.74, round: true, color: 0x8a6a4a, rng }), 9.6, 0, 4.6);
  R.solid(9.6, 4.6, 0.5, 0.9);
  for (const v of [3.85, 5.35]) {
    put(g, PR.chair({ color: 0x6a4a30, rng }), 9.6, 0, v, v < 4.6 ? FACE.back : FACE.front);
    R.solid(9.6, v, 0.24, 0.9);
  }
  // the sofa and its low table
  const sofa = new THREE.Group();
  add(sofa, box(1.9, 0.42, 0.8), 0x5f7a8a, { y: 0.21 });
  add(sofa, box(1.9, 0.5, 0.2), 0x55707e, { y: 0.6, z: -0.3 });
  for (const x of [-0.9, 0.9]) add(sofa, box(0.16, 0.6, 0.8), 0x55707e, { x, y: 0.3 });
  for (const x of [-0.45, 0.45]) add(sofa, box(0.8, 0.12, 0.6), 0x6a8696, { x, y: 0.47, z: 0.05, shadow: false });
  put(g, sofa, 7.25, 0, 6.4, FACE.far);
  R.solid(7.25, 6.4, { hu: 0.42, hv: 1.0 }, 1.0);
  add(g, box(0.5, 0.36, 0.9), 0x8a6a4a, { x: 8.3, y: 0.18, z: 6.4 });
  R.solid(8.3, 6.4, { hu: 0.28, hv: 0.48 }, 0.6);
  // the utility closet, cut away: its back on the far wall, its sides, a shelf; the water heater, the panel
  const closet = new THREE.Group();
  for (const z of [-0.8, 0.8]) add(closet, box(0.9, 2.5, 0.08), C.drywall, { y: 1.25, z });
  add(closet, box(0.9, 0.08, 1.68), C.drywall, { y: 2.5 });
  for (const z of [-0.8, 0.8]) add(closet, box(0.92, 0.04, 0.1), C.safety, { y: 2.48, z, shadow: false }); // the cut edges, picked out
  add(closet, cyl(0.28, 0.28, 1.4, 12), C.white, { x: 0.1, y: 0.75, z: -0.3 }); // the water heater
  add(closet, cyl(0.29, 0.29, 0.06, 12), 0x9a9a96, { x: 0.1, y: 1.48, z: -0.3 });
  add(closet, cyl(0.03, 0.03, 0.9, 6), 0xb87333, { x: 0.18, y: 1.9, z: -0.42 }); // copper pipes up
  add(closet, cyl(0.03, 0.03, 0.9, 6), 0xb87333, { x: 0.02, y: 1.9, z: -0.18 });
  add(closet, box(0.08, 0.06, 0.06), C.brass, { x: -0.2, y: 1.25, z: -0.3 }); // the relief valve
  add(closet, cyl(0.02, 0.02, 1.2, 5), 0xb87333, { x: -0.24, y: 0.66, z: -0.3 });
  add(closet, box(0.08, 0.7, 0.45), 0x8a8e92, { x: 0.38, y: 1.55, z: 0.45 }); // the breaker panel on the back wall
  add(closet, box(0.02, 0.62, 0.38), 0x5a5e62, { x: 0.33, y: 1.55, z: 0.45, shadow: false });
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) add(closet, box(0.02, 0.05, 0.12), 0x2a2a2a, { x: 0.32, y: 1.32 + k * 0.08, z: 0.45 + s * 0.08, shadow: false });
  add(closet, box(0.02, 0.66, 0.42), 0x8a8e92, { x: 0.05, y: 1.55, z: 0.78, ry: -1.2 }); // its door, swung open
  add(closet, box(0.4, 0.05, 0.4), 0xe0e0d0, { x: 0.1, y: 2.05, z: 0.4 }); // a shelf of filters
  put(g, closet, W - 0.45, 0, 7.4);
  R.solid(W - 0.45, 7.4, { hu: 0.45, hv: 0.85 }, 2.6);
  folk(R, 1, 12.0, 6.0, { u: W - 0.45, v: 7.4 }, { chore: 'tinker' });
  // the bath in the back corner: the tub, the toilet, the small basin and its mirror
  const tub = new THREE.Group();
  add(tub, box(2.1, 0.55, 0.72), C.white, { y: 0.275 });
  add(tub, box(1.9, 0.04, 0.52), 0xbfdce4, { y: 0.5, shadow: false });
  add(tub, cyl(0.02, 0.02, 0.3, 5), C.steel, { x: 0.85, y: 0.7, z: -0.3, rx: 0.5 });
  put(g, tub, 11.55, 0, 9.35);
  R.solid(11.55, 9.6, { hu: 1.15, hv: 0.65 }, 1.2); // into the wall: nothing landed on is pushed out through it
  const loo = new THREE.Group();
  add(loo, box(0.38, 0.42, 0.5), C.white, { y: 0.21 });
  add(loo, box(0.4, 0.35, 0.18), C.white, { y: 0.6, z: -0.2 });
  put(g, loo, 9.7, 0, 9.4, FACE.front);
  R.solid(9.7, 9.6, { hu: 0.25, hv: 0.55 }, 1.2);
  const basin = new THREE.Group();
  add(basin, box(0.5, 0.8, 0.45), 0xd8d0c0, { y: 0.4 });
  add(basin, box(0.4, 0.04, 0.3), C.white, { y: 0.82 });
  add(basin, box(0.45, 0.55, 0.02), 0xcfe4ec, { y: 1.45, z: -0.22, shadow: false }); // the mirror
  put(g, basin, W - 0.5, 0, 8.6, FACE.board);
  R.solid(W - 0.3, 8.6, { hu: 0.47, hv: 0.3 }, 1.2);
  // the demonstration table: a lease, a filter, the plunger he will learn to use first
  const demo = new THREE.Group();
  for (let k = 0; k < 4; k++) add(demo, box(0.22, 0.006, 0.3), C.paper, { x: -0.3, y: 0.003 + k * 0.006, ry: k * 0.05, shadow: false });
  add(demo, box(0.4, 0.05, 0.3), 0xe0e0d0, { x: 0.12, y: 0.025 });
  for (let k = 0; k < 8; k++) add(demo, box(0.01, 0.04, 0.28), 0xc8c8b8, { x: -0.06 + k * 0.045, y: 0.05, shadow: false });
  add(demo, cyl(0.07, 0.09, 0.07, 8), 0x9a3a2a, { x: 0.45, y: 0.035, z: 0.1 });
  add(demo, cyl(0.012, 0.012, 0.4, 5), 0x8a6a4a, { x: 0.45, y: 0.27, z: 0.1 });
  onDemo(R, g, demo);
  // the exhibits: the fair housing poster, a water heater cut open, a smoke alarm on its post
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 0.8, h: 1.0, y: 1.3, color: C.white });
    add(p, hull([[-0.16, y + 0.1, 0.05], [0.16, y + 0.1, 0.05], [0, y + 0.3, 0.05], [-0.16, y + 0.1, 0.06], [0.16, y + 0.1, 0.06], [0, y + 0.3, 0.06]]), 0x3a5a8a);
    add(p, box(0.24, 0.18, 0.012), 0x3a5a8a, { y: y + 0.02, z: 0.05, shadow: false });
    for (const dy of [-0.18, -0.22]) add(p, box(0.12, 0.02, 0.012), C.white, { y: y + dy + 0.1, z: 0.058, shadow: false }); // the equal sign
    for (let k = 0; k < 4; k++) add(p, box(0.6 - (k % 2) * 0.15, 0.025, 0.01), C.ink, { y: y - 0.2 - k * 0.06, z: 0.05, shadow: false });
    return p;
  })());
  showAt(R, g, 1, (() => {
    const p = new THREE.Group();
    add(p, box(0.8, 0.1, 0.6), pal.wallDark, { y: 0.05 });
    const half = new THREE.CylinderGeometry(0.3, 0.3, 1.3, 12, 1, false, -HALF, Math.PI); // the tank's back half: we see in
    add(p, half, C.white, { y: 0.8 });
    add(p, box(0.6, 1.3, 0.02), 0xd8e4ea, { y: 0.8, z: -0.005, shadow: false }); // the cut face, glass-lined
    add(p, cyl(0.02, 0.02, 1.1, 5), 0x8a8e92, { x: -0.1, y: 0.9, z: 0.02 }); // the dip tube
    add(p, cyl(0.025, 0.025, 1.0, 5), 0x6a6a5a, { x: 0.12, y: 0.95, z: 0.02 }); // the anode rod
    add(p, box(0.4, 0.06, 0.02), C.red, { y: 0.28, z: 0.02, shadow: false }); // the burner's flame
    add(p, box(0.1, 0.08, 0.08), C.brass, { x: 0.33, y: 1.25 }); // the relief valve
    add(p, cyl(0.02, 0.02, 0.5, 5), 0xb87333, { x: 0.37, y: 0.98 });
    return p;
  })(), { hv: 0.35 });
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    add(p, cyl(0.04, 0.05, 1.6, 6), C.steel, { y: 0.8 });
    add(p, box(0.5, 0.04, 0.5), C.white, { y: 1.62 });
    add(p, cyl(0.12, 0.13, 0.05, 12), C.white, { y: 1.575 });
    lit(p, ball(0.015, 5, 3), 0xff4a3a, { x: 0.06, y: 1.55, z: 0.06 });
    add(p, box(0.4, 0.06, 0.4), C.steel, { y: 0.03 });
    return p;
  })(), { hu: 0.3, hv: 0.3, h: 1.7 });
}

// --- the Site (Construction Management): a corner of a house going up, the materials bench ---
function studWall(g, { u0, v0, u1, v1, h = 2.44, gaps = [], heads = [], y = 0.1 }) {
  // a framed wall from (u0, v0) to (u1, v1) — square to one axis — bottom plate, studs every 16 inches, double top plate
  const alongU = Math.abs(u1 - u0) > Math.abs(v1 - v0);
  const len = alongU ? Math.abs(u1 - u0) : Math.abs(v1 - v0);
  const a0 = alongU ? Math.min(u0, u1) : Math.min(v0, v1);
  const fixed = alongU ? v0 : u0;
  const at = (a, yy, l, hh, t) => (alongU ? { x: a, y: yy, z: fixed, w: l, h: hh, d: t } : { x: fixed, y: yy, z: a, w: t, h: hh, d: l });
  const piece = (a, yy, l, hh, t = 0.089, color = C.lumber) => {
    const p = at(a, yy, l, hh, t);
    add(g, box(p.w, p.h, p.d), color, { x: p.x, y: p.y, z: p.z });
  };
  piece(a0 + len / 2, y + 0.019, len, 0.038);
  piece(a0 + len / 2, y + h - 0.057, len, 0.038, 0.089, C.lumberDark);
  piece(a0 + len / 2, y + h - 0.019, len, 0.038);
  const inGap = (a) => gaps.some(([g0, g1]) => a > g0 - 0.02 && a < g1 + 0.02);
  for (let a = a0 + 0.02; a <= a0 + len + 0.001; a += 0.406) {
    if (inGap(a)) continue;
    piece(a, y + h / 2, 0.038, h - 0.076, 0.089, tone(C.lumber, 0.95 + ((a * 7) % 1) * 0.1));
  }
  for (const [g0, g1] of gaps) {
    piece(g0 - 0.02, y + h / 2, 0.038, h - 0.076); // king and jack studs either side
    piece(g1 + 0.02, y + h / 2, 0.038, h - 0.076);
    const head = heads.find((hd) => hd.at === g0) ?? { top: 2.1, sill: null };
    piece((g0 + g1) / 2, y + head.top + 0.12, g1 - g0 + 0.08, 0.24, 0.089, C.lumberDark); // the header
    if (head.sill !== null && head.sill !== undefined) {
      piece((g0 + g1) / 2, y + head.sill, g1 - g0, 0.038);
      for (let a = g0 + 0.2; a < g1; a += 0.406) piece(a, y + head.sill / 2, 0.038, head.sill - 0.04); // cripples
    }
  }
}
function site(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // the slab the corner stands on
  add(g, box(W - 0.25 - 9.3, 0.1, 4.5), C.concrete, { x: (9.3 + W - 0.25) / 2, y: 0.05, z: 3.65 });
  add(g, box(W - 0.25 - 9.3, 0.012, 0.06), C.concreteDark, { x: (9.3 + W - 0.25) / 2, y: 0.106, z: 3.65, shadow: false }); // a saw cut
  // wall A along the far wall, with a window's rough opening; wall B across the front, with the door's
  studWall(g, { u0: W - 0.3, v0: 1.55, u1: W - 0.3, v1: 5.75, gaps: [[3.0, 4.0]], heads: [{ at: 3.0, top: 2.0, sill: 0.95 }] });
  studWall(g, { u0: 9.4, v0: 1.55, u1: W - 0.25, v1: 1.55, gaps: [[10.45, 11.75]], heads: [{ at: 10.45, top: 2.1 }] });
  R.solid(W - 0.3, 3.65, { hu: 0.08, hv: 2.12 }, 2.6);
  R.solid(9.92, 1.55, { hu: 0.53, hv: 0.08 }, 2.6);
  R.solid(12.2, 1.55, { hu: 0.45, hv: 0.08 }, 2.6);
  // the beam the joists rest on, its post and brace; the ceiling joists; rafters rising from the wall's plate
  add(g, box(0.09, 0.24, 4.3), C.lumberDark, { x: 9.4, y: 2.5, z: 3.65 });
  add(g, box(0.09, 2.4, 0.09), C.lumber, { x: 9.4, y: 1.3, z: 5.75 });
  bar(g, [9.4, 0.15, 5.0], [9.4, 1.6, 5.7], 0.05, C.lumber, { d: 0.09 });
  R.solid(9.4, 5.75, 0.12, 2.6);
  for (let v = 1.6; v <= 5.75; v += 0.406) add(g, box(W - 0.3 - 9.4, 0.18, 0.04), C.lumber, { x: (9.4 + W - 0.3) / 2, y: 2.71, z: v });
  for (let v = 1.8; v <= 5.6; v += 0.8) bar(g, [W - 0.3, 2.62, v], [9.6, 3.5, v], 0.05, C.lumberDark, { d: 0.14 });
  add(g, box(0.06, 0.2, 4.1), C.lumberDark, { x: 9.6, y: 3.48, z: 3.65 }); // the ridge board
  // the superintendent on the slab at the window; station 1 is the frame (its stand is the kit's own, facing wall A)
  folk(R, 0, 12.0, 2.95, 'far', { chore: 'hammer' });
  // station 2, the materials bench: lumber, block, rebar, the slump cone and its rod
  const bench = new THREE.Group();
  const top = benchTop(bench, { h: 0.84, w: 1.5, d: 0.8 });
  for (let k = 0; k < 6; k++) board(bench, 1.4, 0, top + 0.02 + Math.floor(k / 3) * 0.04, -0.28 + (k % 3) * 0.1, { ry: 0 });
  for (const z of [-0.02, 0.22]) {
    add(bench, box(0.39, 0.19, 0.19), C.concrete, { x: -0.45, y: top + 0.095, z });
    add(bench, box(0.12, 0.2, 0.13), 0x6a6862, { x: -0.52, y: top + 0.1, z, shadow: false }); // its hollow cores
    add(bench, box(0.12, 0.2, 0.13), 0x6a6862, { x: -0.36, y: top + 0.1, z, shadow: false });
  }
  for (let k = 0; k < 4; k++) add(bench, cyl(0.007, 0.007, 1.3, 5), C.rebar, { x: 0.05, y: top + 0.01 + k * 0.014, z: 0.32, rz: HALF, shadow: false });
  add(bench, cyl(0.05, 0.1, 0.3, 10), C.steel, { x: 0.5, y: top + 0.15, z: 0.05 }); // the slump cone (small end up)
  add(bench, box(0.4, 0.01, 0.4), C.steel, { x: 0.5, y: top + 0.005, z: 0.05, shadow: false });
  add(bench, cyl(0.008, 0.008, 0.6, 5), C.steel, { x: 0.55, y: top + 0.02, z: -0.3, rx: HALF, ry: 0.4, shadow: false });
  add(bench, box(0.08, 0.08, 0.04), C.yellow, { x: 0.25, y: top + 0.04, z: -0.3 }); // the tape measure
  add(bench, box(0.6, 0.04, 0.06), 0x3a7a3a, { x: -0.2, y: top + 0.1, z: 0.32, shadow: false }); // a level
  add(bench, cyl(0.14, 0.12, 0.3, 8), 0xe0e0d8, { x: 0.45, y: 0.15, z: 0.2 }); // a bucket under it
  const st2 = R.station(2).clear();
  put(g, bench, st2.table.u, 0, st2.table.v, FACE.board);
  R.solid(st2.table.u, st2.table.v, { hu: 0.42, hv: 0.77 }, 1.2);
  folk(R, 1, 12.25, 8.45, { u: st2.table.u, v: st2.table.v }, { chore: 'tinker' });
  // drywall leaning on the front wall; lumber stacked along the back; a wheelbarrow
  const dry = new THREE.Group();
  for (let k = 0; k < 4; k++) add(dry, box(1.22, 1.3, 0.016), k % 2 ? C.drywall : 0xe2ddd0, { y: 0.65, z: k * 0.02, rx: -0.12 });
  put(g, dry, 7.9, 0, 0.42, FACE.back);
  R.solid(7.9, 0.42, { hu: 0.65, hv: 0.16 }, 1.3);
  put(g, PR.timberStack({ len: 2.4, n: 4, rows: 2, rng }), 10.6, 0, 9.35);
  R.solid(10.6, 9.35, { hu: 1.25, hv: 0.36 }, 0.6);
  put(g, wheelbarrow(), 9.6, 0, 8.4, -0.6);
  R.solid(9.6, 8.4, 0.45, 0.8);
  // the demonstration table: a little framed wall, a speed square, a pencil
  const demo = new THREE.Group();
  studWall(demo, { u0: -0.3, v0: 0, u1: 0.3, v1: 0, h: 0.4, y: 0 });
  add(demo, hull([[0.3, 0, 0.15], [0.5, 0, 0.15], [0.3, 0, 0.35], [0.3, 0.012, 0.15], [0.5, 0.012, 0.15], [0.3, 0.012, 0.35]]), C.steel);
  add(demo, box(0.12, 0.008, 0.008), C.yellow, { x: -0.3, y: 0.005, z: 0.2, shadow: false });
  onDemo(R, g, demo);
  // the exhibits: the two-by-four's true size, the hard hats, the rack of rebar
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    plinth(p, pal, 1.0);
    add(p, box(0.42, 0.62, 0.05), C.white, { y: 1.33, z: -0.1 });
    add(p, box(0.38, 0.58, 0.006), C.red, { y: 1.33, z: -0.07, shadow: false }); // the nominal 2 × 4, drawn out
    add(p, box(0.36, 0.56, 0.008), C.white, { y: 1.33, z: -0.068, shadow: false });
    add(p, box(0.038 * 7, 0.089 * 5.6, 0.16), C.lumber, { y: 1.33, z: -0.0 }); // the real end grain, enlarged
    for (let k = 0; k < 4; k++) add(p, box(0.25, 0.005, 0.002), tone(C.lumberDark, 0.9), { y: 1.16 + k * 0.1, z: 0.081, shadow: false });
    return p;
  })());
  showAt(R, g, 1, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 1.0, h: 0.9, y: 1.3, color: 0x8a6a4a });
    const hat = (x, yy, color, old = false) => {
      add(p, new THREE.SphereGeometry(0.13, 8, 4, 0, Math.PI * 2, 0, HALF), color, { x, y: yy, z: 0.14 });
      add(p, cyl(0.16, 0.16, 0.015, 10), color, { x, y: yy, z: 0.14 });
      if (!old) add(p, box(0.03, 0.12, 0.2), tone(color, 0.9), { x, y: yy + 0.08, z: 0.14, shadow: false });
      add(p, box(0.02, 0.02, 0.12), C.oakDark, { x, y: yy - 0.02, z: 0.07, shadow: false });
    };
    hat(-0.24, y + 0.18, C.yellow);
    hat(0.24, y + 0.18, C.white);
    hat(-0.24, y - 0.22, C.safety);
    hat(0.24, y - 0.22, 0x2a2a2a, true);
    return p;
  })());
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    add(p, box(0.9, 0.1, 0.4), C.iron, { y: 0.05 });
    add(p, box(0.9, 0.06, 0.06), C.iron, { y: 1.3, z: -0.12 });
    for (const x of [-0.43, 0.43]) add(p, box(0.06, 1.3, 0.06), C.iron, { x, y: 0.65, z: -0.12 });
    for (let k = 0; k < 6; k++) {
      const r = 0.006 + k * 0.004;
      const x = -0.34 + k * 0.135;
      add(p, cyl(r, r, 1.55, 6), C.rebar, { x, y: 0.82, z: 0.02 });
      for (let j = 0; j < 6; j++) add(p, cyl(r + 0.004, r + 0.004, 0.012, 6), tone(C.rebar, 0.85), { x, y: 0.2 + j * 0.24, z: 0.02, shadow: false }); // the ridges
    }
    return p;
  })());
}

// --- the Strong Floor (Civil Engineering): the gantry, the testing machine behind its shield, the survey line ---
function testing(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // the bare strong floor: concrete, its anchor points in a grid, the yellow lines
  add(g, box(W - 0.25 - 6.9, 0.012, 9.5), 0xa8a59d, { x: (6.9 + W - 0.25) / 2, y: 0.006, z: 5.0, shadow: false });
  for (let u = 7.4; u < W - 0.4; u += 1.0) for (let v = 1.0; v < 9.5; v += 1.5) add(g, box(0.08, 0.014, 0.08), 0x4a4a48, { x: u, y: 0.008, z: v, shadow: false });
  for (const [u, v, w, d] of [[11.0, 3.6, 2.9, 0.06], [11.0, 5.6, 2.9, 0.06], [9.6, 4.6, 0.06, 2.0]]) add(g, box(w, 0.016, d), C.yellow, { x: u, y: 0.009, z: v, shadow: false });
  // the gantry crane: two A-frame legs, a beam along the room, a trolley and its hook
  for (const v of [0.6, 9.4]) {
    bar(g, [8.8, 0, v], [9.4, 3.25, v], 0.12, C.yellow, { d: 0.12 });
    bar(g, [10.0, 0, v], [9.4, 3.25, v], 0.12, C.yellow, { d: 0.12 });
    add(g, box(1.3, 0.1, 0.12), C.yellow, { x: 9.4, y: 1.2, z: v });
    for (const u of [8.8, 10.0]) {
      add(g, box(0.3, 0.05, 0.3), C.iron, { x: u, y: 0.025, z: v });
      R.solid(u, v, 0.16, 3.3);
    }
  }
  add(g, box(0.22, 0.3, 9.2), C.yellow, { x: 9.4, y: 3.4, z: 5.0 });
  add(g, box(0.34, 0.24, 0.5), C.iron, { x: 9.4, y: 3.15, z: 3.4 });
  add(g, box(0.24, 0.3, 0.3), 0x5a5e64, { x: 9.4, y: 2.85, z: 3.4 });
  for (let k = 0; k < 9; k++) add(g, box(0.03, 0.08, 0.03), C.steel, { x: 9.4, y: 2.65 - k * 0.09, z: 3.4, shadow: false });
  add(g, new THREE.TorusGeometry(0.07, 0.018, 4, 8, Math.PI * 1.4), C.steel, { x: 9.4, y: 1.8, z: 3.4, rz: 0.6 });
  // station 1, the testing machine behind its shield
  const st1 = R.station(1).clear();
  const tm = new THREE.Group();
  add(tm, box(0.8, 0.7, 1.2), 0x3a5a7a, { y: 0.35 });
  for (const z of [-0.45, 0.45]) add(tm, cyl(0.06, 0.06, 2.1, 8), C.steel, { y: 1.75, z });
  add(tm, box(0.5, 0.25, 1.15), 0x3a5a7a, { y: 2.6 });
  add(tm, cyl(0.16, 0.16, 0.05, 12), C.steel, { y: 0.73 }); // the lower platen
  add(tm, cyl(0.076, 0.076, 0.3, 12), C.concrete, { y: 0.9 }); // the cylinder under test
  add(tm, cyl(0.16, 0.16, 0.05, 12), C.steel, { y: 1.08 }); // the upper platen
  add(tm, cyl(0.1, 0.1, 1.4, 10), C.steel, { y: 1.8 }); // the ram
  add(tm, cyl(0.02, 0.02, 0.9, 5), C.iron, { x: 0.3, y: 1.2, z: 0.5 }); // the oil line
  const shield = new THREE.Group();
  add(shield, box(0.04, 1.9, 1.6), 0xcfe6ec, { y: 1.05, shadow: false });
  for (const z of [-0.82, 0.82]) add(shield, box(0.06, 2.0, 0.06), C.steel, { y: 1.0, z });
  add(shield, box(0.06, 0.06, 1.7), C.steel, { y: 2.0 });
  add(shield, box(0.05, 0.12, 1.6), C.yellow, { y: 0.12, shadow: false });
  put(tm, shield, 0.62, 0, 0); // in the group's frame +x is toward the stand
  put(g, tm, st1.table.u, 0, st1.table.v, Math.PI); // its +x toward −u (the room)
  R.solid(st1.table.u - 0.05, st1.table.v, { hu: 0.65, hv: 0.84 }, 2.8);
  // the technician's console, and the technician
  const con = new THREE.Group();
  add(con, box(0.5, 1.0, 0.45), 0x4a4e54, { y: 0.5 });
  add(con, box(0.5, 0.06, 0.5), 0x2a2e32, { y: 1.02, rx: 0.3 });
  lit(con, box(0.38, 0.26, 0.01), tone(C.screen, 0.6), { y: 1.25, z: -0.18, rx: -0.2 });
  for (let k = 0; k < 5; k++) lit(con, box(0.05, 0.02 + k * 0.035, 0.012), 0xffb84a, { x: -0.12 + k * 0.06, y: 1.16 + k * 0.017, z: -0.17, rx: -0.2 });
  put(g, con, 10.45, 0, 3.0, FACE.board);
  R.solid(10.45, 3.0, { hu: 0.25, hv: 0.26 }, 1.3);
  folk(R, 0, 9.85, 3.0, { u: W, v: 4.6 }, { chore: 'tally' });
  // the shelves of crushed cylinders, on the far wall by the door
  const sh = new THREE.Group();
  for (const z of [-0.75, 0.75]) for (const x of [-0.17, 0.17]) add(sh, box(0.04, 1.8, 0.04), C.steel, { x, y: 0.9, z });
  for (let s = 0; s < 4; s++) {
    const y = 0.15 + s * 0.52;
    add(sh, box(0.38, 0.03, 1.55), C.steel, { y });
    for (let k = 0; k < 5; k++) {
      const z = -0.6 + k * 0.3;
      if (rng() < 0.5) {
        add(sh, cone(0.075, 0.16, 7), C.concrete, { y: y + 0.095, z }); // a cone left after the break
        add(sh, cone(0.075, 0.14, 7), tone(C.concrete, 0.92), { y: y + 0.08, z: z + 0.12, rx: Math.PI, shadow: false });
      } else add(sh, cyl(0.075, 0.075, 0.3, 8), tone(C.concrete, 0.9 + rng() * 0.15), { y: y + 0.17, z });
    }
  }
  put(g, sh, W - 0.45, 0, 1.75);
  R.solid(W - 0.45, 1.75, { hu: 0.22, hv: 0.8 }, 1.9);
  // station 2, the survey line: a level on its tripod sighted down a marked line to the rod
  const st2 = R.station(2).clear();
  put(g, levelTripod(), st2.table.u - 0.05, 0, st2.table.v, FACE.board);
  R.solid(st2.table.u - 0.05, st2.table.v, 0.42, 1.6);
  add(g, box(4.4, 0.012, 0.05), C.yellow, { x: 9.3, y: 0.012, z: st2.table.v + 0.3, shadow: false });
  for (let k = 0; k <= 9; k++) add(g, box(0.02, 0.014, k % 5 === 0 ? 0.2 : 0.12), C.ink, { x: 7.1 + k * 0.5, y: 0.013, z: st2.table.v + 0.3, shadow: false });
  const rod = new THREE.Group();
  for (let k = 0; k < 10; k++) add(rod, box(0.09, 0.3, 0.03), k % 2 ? C.white : C.red, { y: 0.15 + k * 0.3 });
  for (const s of [-1, 1]) bar(rod, [0, 1.6, -0.02], [s * 0.55, 0, -0.5], 0.03, C.steel, { seg: 4 });
  put(g, rod, 7.25, 0, st2.table.v + 0.3, FACE.far);
  R.solid(7.25, st2.table.v + 0.3, 0.18, 3.0);
  folk(R, 1, 12.25, st2.table.v + 1.15, { u: 7.25, v: st2.table.v }, { chore: 'tally' });
  // the demonstration table: the cylinder molds and the slump cone with its slumped heap
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, cyl(0.076, 0.076, 0.3, 10), k ? 0x2a2a2a : C.concrete, { x: -0.35 + k * 0.17, y: 0.15 });
  add(demo, cyl(0.05, 0.1, 0.3, 10), C.steel, { x: 0.25, y: 0.15, z: -0.1 });
  add(demo, cone(0.16, 0.18, 9), C.concrete, { x: 0.35, y: 0.09, z: 0.2 });
  add(demo, box(0.45, 0.01, 0.45), C.steel, { x: 0.3, y: 0.005, z: 0.05, shadow: false });
  onDemo(R, g, demo);
  // the exhibits: the broken cylinders, the walkways' fatal joint, the surveyor's chain
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    const y = glassCase(p, pal);
    add(p, cyl(0.076, 0.076, 0.3, 10), C.concrete, { x: -0.3, y: y + 0.15 });
    add(p, cone(0.076, 0.17, 8), C.concrete, { x: 0.0, y: y + 0.085 });
    add(p, cone(0.076, 0.17, 8), tone(C.concrete, 0.9), { x: 0.0, y: y + 0.26, rx: Math.PI });
    for (let k = 0; k < 5; k++) add(p, ball(0.03 + rng() * 0.02, 4, 3), tone(C.concrete, 0.85), { x: 0.25 + (rng() - 0.5) * 0.2, y: y + 0.03, z: (rng() - 0.5) * 0.3, shadow: false });
    add(p, cone(0.076, 0.17, 8), C.concrete, { x: 0.3, y: y + 0.085, z: -0.1 });
    caseGlass(p, pal);
    return p;
  })());
  showAt(R, g, 1, (() => {
    // the hotel's two walkways, one over the other: as built, the lower hung from the upper, not from the roof
    const p = new THREE.Group();
    add(p, box(1.0, 0.08, 0.5), C.oakDark, { y: 0.04 });
    for (const x of [-0.45, 0.45]) add(p, box(0.06, 1.9, 0.06), C.oakDark, { x, y: 0.95, z: -0.18 });
    add(p, box(0.96, 0.06, 0.06), C.oakDark, { y: 1.88, z: -0.18 });
    for (const y of [1.45, 1.0]) add(p, box(0.8, 0.05, 0.16), C.concrete, { y, z: -0.05 });
    for (const x of [-0.3, 0.3]) {
      add(p, cyl(0.008, 0.008, 0.43, 4), C.steel, { x, y: 1.66, z: -0.05 }); // roof to upper walkway
      add(p, cyl(0.008, 0.008, 0.45, 4), C.red, { x: x + 0.05, y: 1.22, z: -0.05 }); // upper to lower: the change
    }
    return p;
  })());
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    add(p, cyl(0.04, 0.05, 1.4, 6), C.oakDark, { y: 0.7 });
    add(p, box(0.4, 0.06, 0.4), C.oakDark, { y: 0.03 });
    for (let k = 0; k < 7; k++) add(p, new THREE.TorusGeometry(0.2 - k * 0.012, 0.012, 3, 12), C.iron, { y: 1.1 - k * 0.04, z: 0.06, rx: HALF + (rng() - 0.5) * 0.3, shadow: false });
    for (const [x, c] of [[-0.12, C.brass], [0.12, C.brass]]) add(p, box(0.04, 0.05, 0.01), c, { x, y: 1.0, z: 0.26, shadow: false });
    add(p, box(0.06, 0.04, 0.24), C.brass, { y: 1.42, z: 0.06 }); // the handle
    return p;
  })(), { hu: 0.3, hv: 0.3 });
}

// --- the Drafting Room (Architecture): drafting tables, the pin-up wall, cardboard models on the sills ---
function draftingTable(rng) {
  const t = new THREE.Group(); // the user sits at −x, the board rising toward +x
  for (const x of [-0.35, 0.35]) for (const z of [-0.5, 0.5]) add(t, box(0.05, 0.92, 0.05), C.steel, { x, y: 0.46, z });
  add(t, box(0.05, 0.05, 1.0), C.steel, { x: -0.35, y: 0.2 });
  const tilt = 0.42;
  const top = new THREE.Group();
  top.position.set(0, 1.08, 0);
  top.rotation.z = tilt; // high toward +x
  add(top, box(0.9, 0.04, 1.2), 0xe8e4d8, {});
  add(top, box(0.62, 0.006, 0.86), C.paper, { y: 0.024, shadow: false });
  drawing(top, 0, 0.03, 0, { w: 0.5, h: 0.7, rng, ry: 0 });
  top.children[top.children.length - 1].rotation.x = -HALF;
  add(top, box(0.03, 0.02, 1.2), C.ink, { x: -0.18, y: 0.035 }); // the parallel rule
  add(top, hull([[0.05, 0.026, 0.1], [0.3, 0.026, 0.1], [0.05, 0.026, 0.35], [0.05, 0.034, 0.1], [0.3, 0.034, 0.1], [0.05, 0.034, 0.35]]), 0x9fd0c4); // a triangle
  t.add(top);
  add(t, cyl(0.04, 0.04, 0.9, 8), C.white, { x: -0.2, y: 0.95, z: -0.55, rx: HALF, shadow: false }); // a roll of trace
  // the lamp on its arm
  bar(t, [0.4, 1.3, 0.5], [0.15, 1.75, 0.35], 0.02, C.iron, { seg: 4 });
  bar(t, [0.15, 1.75, 0.35], [-0.05, 1.55, 0.2], 0.02, C.iron, { seg: 4 });
  add(t, cone(0.09, 0.12, 8), 0x3a5a3a, { x: -0.05, y: 1.52, z: 0.2, rx: Math.PI });
  lit(t, ball(0.035, 6, 4), C.warm, { x: -0.05, y: 1.46, z: 0.2 });
  return t;
}
function cardboardModel(g, x, y, z, rng, s = 1) {
  const m = new THREE.Group();
  add(m, box(0.36 * s, 0.01, 0.26 * s), 0xe8e4d8, { y: 0.005, shadow: false });
  for (let k = 0; k < 3; k++) add(m, box((0.08 + rng() * 0.1) * s, (0.05 + rng() * 0.18) * s, (0.06 + rng() * 0.08) * s), k === 1 ? C.white : C.cardboard, { x: (-0.12 + k * 0.12) * s, y: 0.06 * s, z: (rng() - 0.5) * 0.1 * s });
  m.position.set(x, y, z);
  g.add(m);
}
function drafting(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // station 1: two drafting tables against the far wall, the thesis student at the first on a tall stool
  R.station(1).clear();
  for (const v of [3.85, 5.35]) put(g, draftingTable(rng), 8.3, 0, v);
  R.solid(8.3, 4.6, { hu: 0.45, hv: 1.38 }, 1.5);
  put(g, PR.stool({ h: 0.62, r: 0.17, rng }), 7.55, 0, 3.85);
  R.solid(7.55, 3.85, 0.2, 0.7);
  folk(R, 0, 7.55, 3.85, 'far', { seat: 0.64, chore: null });
  // station 2: the pin-up wall — cork along the far wall, drawings pinned up for the critique
  R.station(2).clear();
  const pin = new THREE.Group();
  add(pin, box(0.05, 2.0, 3.3), C.cork, { y: 1.6 });
  add(pin, box(0.07, 0.05, 3.4), C.oakDark, { y: 2.62 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    if (rng() < 0.12) continue;
    drawing(pin, -0.035, 0.85 + r * 0.48 + (rng() - 0.5) * 0.06, -1.35 + c * 0.54 + (rng() - 0.5) * 0.05, { rng, color: rng() < 0.2 ? 0xe8eef8 : C.paper, ry: -HALF });
  }
  put(g, pin, W - 0.3, 0, 7.95);
  R.solid(W - 0.32, 7.95, { hu: 0.1, hv: 1.68 }, 2.7);
  // the flat files below the window by the pin-up wall, models on top; the rolls of trace in their bin by the door
  const flat = new THREE.Group();
  add(flat, box(1.1, 0.95, 0.6), 0x6e7a6a, { y: 0.475 });
  for (let k = 0; k < 6; k++) add(flat, box(1.0, 0.012, 0.01), 0x4a5448, { y: 0.15 + k * 0.14, z: 0.305, shadow: false });
  put(g, flat, 7.75, 0, 9.4, FACE.front);
  R.solid(7.75, 9.4, { hu: 0.57, hv: 0.32 }, 1.0);
  cardboardModel(g, 7.6, 0.96, 9.4, rng, 1.2);
  const bin = new THREE.Group();
  add(bin, cyl(0.2, 0.18, 0.6, 8), C.oak, { y: 0.3 });
  for (let k = 0; k < 6; k++) add(bin, cyl(0.035, 0.035, 0.9, 6), k % 2 ? C.white : 0xf0ecd8, { x: (rng() - 0.5) * 0.18, y: 0.65, z: (rng() - 0.5) * 0.18, rx: (rng() - 0.5) * 0.3, rz: (rng() - 0.5) * 0.3 });
  put(g, bin, W - 0.5, 0, 0.6);
  R.solid(W - 0.5, 0.6, 0.24, 1.1);
  // the motto carved over the door, inside
  const motto = new THREE.Group();
  add(motto, box(1.6, 0.34, 0.06), pal.wallLight, {});
  for (let k = 0; k < 3; k++) add(motto, box(0.36, 0.05, 0.012), pal.deep, { x: -0.5 + k * 0.5, z: 0.032, shadow: false });
  put(g, motto, W - 1.9, 2.95, 0.3);
  // the model maker at the demonstration table, and his model on it
  folk(R, 1, 1.45, 2.75, { u: 1.45, v: 1.55 }, { chore: 'tend' });
  const demo = new THREE.Group();
  add(demo, box(0.6, 0.008, 0.45), 0x3a6a4a, { y: 0.004, shadow: false }); // the cutting mat
  cardboardModel(demo, 0, 0.008, 0, rng, 1.5);
  add(demo, box(0.12, 0.08, 0.2), 0xe8e8e0, { x: 0.32, y: 0.04, z: 0.15 }); // foam
  add(demo, cyl(0.006, 0.006, 0.14, 5), C.steel, { x: -0.3, y: 0.01, z: 0.18, rz: HALF, shadow: false });
  onDemo(R, g, demo);
  // the exhibits: the architect's scale, a blueprint, the motto's three words
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    const y = glassCase(p, pal);
    const tri = new THREE.CylinderGeometry(0.035, 0.035, 0.7, 3);
    add(p, tri, 0xf0ead8, { y: y + 0.04, rz: HALF });
    for (let k = 0; k < 14; k++) add(p, box(0.004, 0.012, 0.004), C.ink, { x: -0.32 + k * 0.05, y: y + 0.072, z: 0.01, shadow: false });
    add(p, box(0.3, 0.004, 0.2), C.paper, { x: 0.1, y: y + 0.002, z: -0.15, shadow: false });
    caseGlass(p, pal);
    return p;
  })());
  showAt(R, g, 1, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 1.0, h: 0.75, y: 1.35, color: C.blue });
    const L = C.blueLine;
    for (const [x, yy, w, h] of [[0, 0.28, 0.8, 0.012], [0, -0.28, 0.8, 0.012], [-0.4, 0, 0.012, 0.56], [0.4, 0, 0.012, 0.56], [-0.1, 0, 0.012, 0.56], [0.15, 0.05, 0.5, 0.012], [-0.25, -0.1, 0.3, 0.012]]) add(p, box(w, h, 0.004), L, { x, y: y + yy, z: 0.05, shadow: false });
    add(p, box(0.08, 0.08, 0.004), L, { x: 0.3, y: y - 0.2, z: 0.05, rz: 0.78, shadow: false });
    return p;
  })());
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    const h = plinth(p, pal, 0.7);
    add(p, box(0.6, 0.75, 0.14), pal.wallLight, { y: h + 0.37 });
    for (let k = 0; k < 3; k++) add(p, box(0.42, 0.05, 0.01), pal.deep, { y: h + 0.6 - k * 0.2, z: 0.075, shadow: false });
    return p;
  })());
}

// --- the Cutaway Room (Building Technology): the wall section, the mechanical bay, the sun on its arc ---
function cutaway(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // station 1, the wall section: a full-height slice standing out from the far wall, its cut end toward the stand
  R.station(1).clear();
  const sec = new THREE.Group(); // x along the slice (toward the far wall), z across its layers
  const L = 1.05;
  const x0 = -L / 2;
  add(sec, box(L + 0.1, 0.35, 0.55), C.concrete, { y: 0.175 }); // the foundation wall
  add(sec, box(L, 0.04, 0.14), 0x8a7a5a, { y: 0.37, z: -0.02 }); // the sill plate
  const layers = [ // z from the room side (−) to the weather side (+): thickness, colour
    [0.016, C.drywall], [0.14, C.pink], [0.012, C.osb], [0.004, C.wrap], [0.02, 0x2a2a2a], [0.03, 0x8fb0c0],
  ];
  let z = -0.12;
  layers.forEach(([t, color], i) => {
    const y0 = 0.39;
    const h = 2.4 - (i === 5 ? 0 : 0.0);
    add(sec, box(L, h, t), color, { y: y0 + h / 2, z: z + t / 2 });
    z += t;
  });
  for (const x of [x0 + 0.05, 0.0, -x0 - 0.05]) add(sec, box(0.038, 2.4, 0.14), C.lumber, { x, y: 1.59, z: -0.035, shadow: false }); // the studs in the batts
  for (let k = 0; k < 7; k++) add(sec, box(L + 0.02, 0.012, 0.035), tone(0x8fb0c0, 0.85), { y: 0.55 + k * 0.32, z: z - 0.02, shadow: false }); // the siding's laps
  add(sec, box(L, 0.08, 0.36), C.lumber, { y: 2.83 }); // the top plates
  bar(sec, [0, 2.87, -0.2], [0, 3.3, 0.7], 0.05, C.lumber, { d: L }); // the roof over it, rafter and sheathing
  add(sec, box(L, 0.03, 0.5), C.shingle, { y: 3.12, z: 0.42, rx: 0.42 });
  for (const color of [C.safety]) add(sec, box(0.02, 2.4, 0.24), color, { x: x0 - 0.01, y: 1.59, z: 0.0, shadow: false }); // the cut edge, picked out
  put(g, sec, 8.15, 0, 4.6); // the slice runs along u to the far wall, its cut end (−x) toward the stand
  R.solid(8.15, 4.6, { hu: 0.58, hv: 0.3 }, 3.0);
  folk(R, 0, 8.2, 3.75, { u: 8.2, v: 4.6 }, { chore: 'tend' });
  // station 2, the mechanical bay: a strut frame carrying an air handler, its ducts, the panel, the lights
  R.station(2).clear();
  const bay = new THREE.Group(); // x across the room toward the far wall, z along v
  for (const x of [-0.48, 0.48]) for (const zz of [-1.0, 1.0]) add(bay, box(0.05, 2.9, 0.05), C.steel, { x, y: 1.45, z: zz });
  for (const y of [0.25, 1.15, 2.85]) for (const x of [-0.48, 0.48]) add(bay, box(0.05, 0.05, 2.05), C.steel, { x, y, z: 0 });
  for (const y of [0.25, 1.15, 2.85]) for (const zz of [-1.0, 1.0]) add(bay, box(1.0, 0.05, 0.05), C.steel, { y, z: zz });
  add(bay, box(0.8, 0.8, 1.1), 0x9aa0a6, { y: 0.7, z: 0.2 }); // the air handler
  add(bay, box(0.02, 0.5, 0.7), 0x6a7076, { x: -0.41, y: 0.7, z: 0.2, shadow: false });
  add(bay, box(0.82, 0.04, 0.5), 0xd8d8d0, { y: 0.3, z: -0.55, shadow: false }); // the filter slot
  add(bay, box(0.5, 1.6, 0.5), 0xb8bcc0, { y: 1.9, z: 0.4 }); // the supply plenum rising
  add(bay, box(0.45, 0.35, 2.05), 0xb8bcc0, { y: 2.6, z: 0.0 }); // the duct along the top
  for (let k = 0; k < 4; k++) add(bay, cyl(0.12, 0.12, 0.12, 8), 0xc8c0a8, { x: -0.3, y: 2.3 - k * 0.0, z: -0.75 + k * 0.12, rz: HALF, shadow: false }); // flex duct
  add(bay, box(0.08, 0.7, 0.45), 0x8a8e92, { x: -0.52, y: 1.6, z: -0.55 }); // the breaker panel, facing the room
  add(bay, box(0.02, 0.62, 0.38), 0x5a5e62, { x: -0.57, y: 1.6, z: -0.55, shadow: false });
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) add(bay, box(0.02, 0.05, 0.12), k === 2 && s > 0 ? C.red : 0x2a2a2a, { x: -0.58, y: 1.37 + k * 0.08, z: -0.55 + s * 0.08, shadow: false });
  add(bay, box(0.3, 0.05, 1.2), C.white, { x: -0.1, y: 2.33, z: -0.2 }); // a light fixture hung from the frame
  lit(bay, box(0.22, 0.02, 1.1), C.warm, { x: -0.1, y: 2.3, z: -0.2 });
  put(g, bay, 8.25, 0, 7.55);
  R.solid(8.25, 7.55, { hu: 0.55, hv: 1.06 }, 3.0);
  folk(R, 1, 8.35, 6.1, { u: 8.25, v: 7.55 }, { chore: 'tinker' });
  // the demonstration table: the sun lamp on its arc over a model on a tilting stage
  const demo = new THREE.Group();
  add(demo, cyl(0.25, 0.27, 0.04, 14), 0x4a4e54, { y: 0.02 });
  add(demo, box(0.3, 0.02, 0.3), 0xe8e4d8, { y: 0.06, rx: 0.15 });
  add(demo, box(0.1, 0.07, 0.08), C.white, { y: 0.1, rx: 0.15 });
  add(demo, cone(0.08, 0.06, 4), C.red, { y: 0.16, rx: 0.15, ry: Math.PI / 4 });
  add(demo, new THREE.TorusGeometry(0.42, 0.012, 4, 18, Math.PI), C.brass, { y: 0.04 });
  lit(demo, ball(0.045, 8, 6), 0xfff0b0, { x: 0.3, y: 0.34 });
  demo.add(halo(0xfff0b0, 0.6, { x: 0.3, y: 0.34, opacity: 0.4 }));
  onDemo(R, g, demo);
  // the exhibits: the sun's three paths, the insulation samples, the breaker panel and its two wires
  showAt(R, g, 0, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 1.0, h: 0.9, y: 1.3, color: 0xeef2f6 });
    add(p, box(0.3, 0.2, 0.01), 0x8a6a4a, { y: y - 0.32, z: 0.05, shadow: false }); // the house in section
    add(p, box(0.42, 0.03, 0.01), C.ink, { x: 0.02, y: y - 0.2, z: 0.05, shadow: false }); // its overhang
    for (const [r, color] of [[0.42, 0xe8a43a], [0.32, 0xd8c84a], [0.2, 0x7aa0d0]]) add(p, new THREE.TorusGeometry(r, 0.01, 3, 16, Math.PI), color, { y: y - 0.3, z: 0.05, shadow: false });
    return p;
  })());
  showAt(R, g, 1, (() => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 1.0, h: 0.9, y: 1.3, color: 0xe8e0cc });
    for (const [x, color, t] of [[-0.36, C.pink, 0.1], [-0.18, C.foam, 0.06], [0, C.cellulose, 0.1], [0.18, C.lumber, 0.05], [0.36, 0xbfe0e6, 0.01]]) add(p, box(0.14, 0.4, t), color, { x, y: y + 0.12, z: 0.05 + t / 2 });
    for (let k = 0; k < 5; k++) add(p, box(0.1, 0.03, 0.004), C.ink, { x: -0.36 + k * 0.18, y: y - 0.22, z: 0.05, shadow: false });
    return p;
  })());
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    const h = plinth(p, pal, 0.9);
    add(p, box(0.42, 0.62, 0.1), 0x8a8e92, { y: h + 0.33 });
    add(p, box(0.36, 0.56, 0.01), 0x5a5e62, { y: h + 0.33, z: 0.055, shadow: false });
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) add(p, box(0.1, 0.045, 0.02), 0x2a2a2a, { x: s * 0.08, y: h + 0.14 + k * 0.09, z: 0.065, shadow: false });
    add(p, box(0.4, 0.58, 0.02), 0x8a8e92, { x: 0.34, y: h + 0.33, z: 0.17, ry: -1.1 }); // the door, open
    add(p, new THREE.TorusGeometry(0.09, 0.012, 4, 10), C.white, { x: -0.2, y: h + 0.02, z: 0.15, rx: HALF, shadow: false }); // 14 gauge: white
    add(p, new THREE.TorusGeometry(0.09, 0.016, 4, 10), C.yellow, { x: 0.2, y: h + 0.02, z: 0.15, rx: HALF, shadow: false }); // 12 gauge: yellow
    return p;
  })());
}

// --- the Model City (Urban Planning): a city of wood blocks to walk round, the glowing map table ---
function planning(R, rng, pal) {
  const g = roomGroup(R);
  const W = R.W;
  // the model city on its low table
  const T = { u0: 7.8, u1: 11.0, v0: 2.1, v1: 6.1, h: 0.7 };
  const cu = (T.u0 + T.u1) / 2;
  const cv = (T.v0 + T.v1) / 2;
  add(g, box(T.u1 - T.u0, 0.06, T.v1 - T.v0), 0x8a6a48, { x: cu, y: T.h, z: cv });
  for (const [u, v] of [[T.u0 + 0.1, T.v0 + 0.1], [T.u1 - 0.1, T.v0 + 0.1], [T.u0 + 0.1, T.v1 - 0.1], [T.u1 - 0.1, T.v1 - 0.1]]) add(g, box(0.1, T.h, 0.1), 0x5a4430, { x: u, y: T.h / 2, z: v });
  const top = T.h + 0.03;
  add(g, box(T.u1 - T.u0 - 0.1, 0.006, T.v1 - T.v0 - 0.1), 0x6a6a66, { x: cu, y: top + 0.003, z: cv, shadow: false }); // the streets
  // the river, curving across
  for (let k = 0; k < 6; k++) add(g, box(0.62, 0.008, 0.24), C.water, { x: T.u0 + 0.35 + k * 0.5, y: top + 0.006, z: cv + Math.sin(k * 0.9) * 0.5, ry: Math.cos(k * 0.9) * 0.4, shadow: false });
  const cols = 5;
  const rows = 6;
  const cw = (T.u1 - T.u0 - 0.2) / cols;
  const rh = (T.v1 - T.v0 - 0.2) / rows;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const u = T.u0 + 0.1 + cw * (i + 0.5);
      const v = T.v0 + 0.1 + rh * (j + 0.5);
      const riverHere = Math.abs(v - (cv + Math.sin(((u - T.u0 - 0.35) / 0.5) * 0.9) * 0.5)) < 0.3;
      if (riverHere) continue;
      const roll = rng();
      if (roll < 0.15) {
        add(g, box(cw - 0.1, 0.01, rh - 0.1), 0x5f8f4a, { x: u, y: top + 0.008, z: v, shadow: false }); // a park, its trees
        for (let k = 0; k < 3; k++) add(g, ball(0.05, 5, 3), 0x3f6a36, { x: u + (rng() - 0.5) * 0.3, y: top + 0.06, z: v + (rng() - 0.5) * 0.25, shadow: false });
        continue;
      }
      const downtown = Math.hypot(i - 2, j - 2.5) < 1.6;
      const n = downtown ? 1 + Math.floor(rng() * 2) : 2 + Math.floor(rng() * 3);
      for (let k = 0; k < n; k++) {
        const bw = (cw - 0.12) / (downtown ? n : 2);
        const hgt = downtown ? 0.2 + rng() * 0.45 : 0.05 + rng() * 0.1;
        const bx = u - (cw - 0.12) / 2 + bw * ((k % (downtown ? n : 2)) + 0.5);
        const bz = downtown ? v : v + (k < 2 ? -0.08 : 0.08);
        add(g, box(bw * 0.85, hgt, downtown ? rh - 0.12 : 0.13), rng() < 0.2 ? C.white : tone(0xd8b888, 0.9 + rng() * 0.15), { x: bx, y: top + hgt / 2, z: bz });
      }
    }
  }
  // the neighbour's own block, picked out in brick with a pin
  add(g, box(cw - 0.12, 0.08, rh - 0.12), C.brick, { x: T.u0 + 0.1 + cw * 1.5, y: top + 0.04, z: T.v0 + 0.1 + rh * 0.5 });
  add(g, cyl(0.006, 0.006, 0.22, 4), C.steel, { x: T.u0 + 0.1 + cw * 1.5, y: top + 0.19, z: T.v0 + 0.1 + rh * 0.5, shadow: false });
  add(g, ball(0.025, 5, 3), C.red, { x: T.u0 + 0.1 + cw * 1.5, y: top + 0.3, z: T.v0 + 0.1 + rh * 0.5, shadow: false });
  R.solid(cu, cv, { hu: (T.u1 - T.u0) / 2 + 0.03, hv: (T.v1 - T.v0) / 2 + 0.03 }, 1.4);
  // station 1, the model city: he stands at its near side and looks over it
  R.station(1).clear();
  moveStation(R, 1, { u: 7.2, v: cv }, { u: cu, v: cv }, { u: 7.3, v: 1.4 });
  folk(R, 0, 9.0, 1.45, { u: 9.0, v: 2.6 }, { chore: null }); // the neighbour, studying her block
  R.person('student', 9.6, 6.75, { u: 9.6, v: 5.6 }, { woman: false, chore: 'setdown', id: 'hoekstra:student' });
  // station 2, the map table: a glowing base map and its layers stacked over it
  const st2 = R.station(2).clear();
  const mt = new THREE.Group(); // its long side along z (v)
  add(mt, box(1.15, 0.8, 1.6), 0x3a3e44, { y: 0.4 });
  lit(mt, box(1.0, 0.01, 1.45), 0xd8e8d0, { y: 0.81 });
  const layers = [[C.water, 0.84, 0.5], [C.com, 0.87, 0.35], [0xf0c860, 0.9, 0.45]];
  for (const [color, y, cover] of layers) {
    for (let k = 0; k < 4; k++) lit(mt, box(0.18 + rng() * cover * 0.5, 0.004, 0.16 + rng() * cover * 0.6), tone(color, 0.85), { x: (rng() - 0.5) * 0.7, y, z: (rng() - 0.5) * 1.1 });
  }
  for (let k = 0; k < 3; k++) lit(mt, box(0.9, 0.004, 0.015), C.red, { y: 0.885, z: -0.5 + k * 0.45, ry: (rng() - 0.5) * 0.6 }); // the bus lines
  mt.add(halo(0xd8f0e0, 1.6, { y: 1.0, opacity: 0.25 }));
  put(g, mt, st2.table.u + 0.03, 0, st2.table.v, FACE.board);
  R.solid(st2.table.u + 0.03, st2.table.v, { hu: 0.6, hv: 0.82 }, 1.1);
  moveStation(R, 2, { u: W - 1.95, v: st2.table.v }, 'far', { u: 10.55, v: 6.95 }); // the professor kept clear of the city's table
  folk(R, 1, 12.25, 8.75, { u: st2.table.u, v: st2.table.v }, { chore: 'tally' });
  // his bicycle against the far wall by the door
  put(g, bicycle(), W - 0.4, 0, 1.25, 0);
  R.solid(W - 0.42, 1.25, { hu: 0.2, hv: 0.86 }, 1.0);
  // the demonstration table: maps rolled and flat, a cushion of pins, the bus timetable
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, box(0.5, 0.004, 0.36), [0xe8eee0, C.paper, 0xeae2c8][k], { y: 0.003 + k * 0.005, ry: (rng() - 0.5) * 0.3, shadow: false });
  for (let k = 0; k < 2; k++) add(demo, cyl(0.04, 0.04, 0.6, 6), C.paper, { x: 0.35, y: 0.04, z: -0.1 + k * 0.1, rx: HALF });
  add(demo, cyl(0.06, 0.06, 0.04, 8), C.red, { x: -0.35, y: 0.02, z: 0.15 });
  onDemo(R, g, demo);
  // the exhibits: the zoning map, the redlining map, the street three times over
  const mapBoard = (zones) => {
    const p = new THREE.Group();
    const y = easelBoard(p, { w: 1.0, h: 0.9, y: 1.3, color: 0xeee8d8 });
    for (const [x, yy, w, h, color] of zones) add(p, box(w, h, 0.006), color, { x, y: y + yy, z: 0.048, shadow: false });
    return p;
  };
  showAt(R, g, 0, mapBoard([[-0.25, 0.2, 0.4, 0.35, C.res], [0.2, 0.2, 0.45, 0.35, C.com], [-0.25, -0.2, 0.4, 0.35, C.ind], [0.2, -0.2, 0.45, 0.35, C.park], [0, 0, 0.9, 0.03, 0x6a6a66]]));
  showAt(R, g, 1, mapBoard([[-0.25, 0.2, 0.4, 0.35, 0x6aa060], [0.2, 0.22, 0.45, 0.3, 0x6a90c8], [0.22, -0.15, 0.4, 0.4, 0xe0c050], [-0.22, -0.2, 0.42, 0.35, 0xc84a3a]]));
  showAt(R, g, 2, (() => {
    const p = new THREE.Group();
    add(p, box(1.0, 0.85, 0.05), C.oakDark, { y: 0.425 });
    for (let k = 0; k < 3; k++) {
      const x = -0.32 + k * 0.32;
      add(p, box(0.3, 0.42, 0.04), 0x3a3a3a, { x, y: 1.1, z: 0.0 });
      add(p, box(0.26, 0.38, 0.01), 0x7a7a74, { x, y: 1.1, z: 0.025, shadow: false });
      if (k === 0) for (let c = 0; c < 9; c++) add(p, box(0.05, 0.03, 0.006), [C.red, 0x3a6ab0, C.white, 0x2a2a2a][c % 4], { x: x - 0.08 + (c % 3) * 0.08, y: 0.98 + Math.floor(c / 3) * 0.12, z: 0.032, shadow: false });
      if (k === 1) add(p, box(0.08, 0.3, 0.008), C.red, { x, y: 1.1, z: 0.032, shadow: false });
      if (k === 2) for (let c = 0; c < 6; c++) add(p, box(0.015, 0.06, 0.006), C.ink, { x: x - 0.08 + (c % 3) * 0.08, y: 1.0 + Math.floor(c / 3) * 0.18, z: 0.032, shadow: false });
    }
    add(p, box(1.0, 0.04, 0.12), C.oakDark, { y: 1.33 });
    return p;
  })());
}

export const LABS = { closing, apartment, site, testing, drafting, cutaway, planning };

// ======================================================================================
// SMALL THINGS OUT OF DOORS (and in)
// ======================================================================================

export function wheelbarrow() {
  const g = new THREE.Group();
  add(g, hull([[-0.3, 0.35, -0.35], [0.3, 0.35, -0.35], [-0.35, 0.65, -0.5], [0.35, 0.65, -0.5], [-0.2, 0.35, 0.25], [0.2, 0.35, 0.25], [-0.3, 0.65, 0.4], [0.3, 0.65, 0.4]]), 0x3a6a8a);
  add(g, cyl(0.2, 0.2, 0.08, 10), 0x2a2a2a, { y: 0.2, z: 0.55, rz: HALF });
  for (const s of [-1, 1]) {
    bar(g, [s * 0.22, 0.35, 0.55], [s * 0.3, 0.6, -0.95], 0.04, C.oak, { seg: 4 });
    bar(g, [s * 0.25, 0.35, -0.3], [s * 0.25, 0, -0.35], 0.03, C.iron, { seg: 4 });
  }
  return g;
}
export function bicycle() {
  const g = new THREE.Group(); // along z, leaning a little
  for (const z of [-0.55, 0.55]) add(g, new THREE.TorusGeometry(0.33, 0.025, 4, 14), 0x2a2a2a, { y: 0.35, z, ry: HALF });
  bar(g, [0, 0.35, -0.55], [0, 0.75, 0.0], 0.03, 0x2a6a5a, { seg: 4 });
  bar(g, [0, 0.35, 0.55], [0, 0.82, 0.35], 0.03, 0x2a6a5a, { seg: 4 });
  bar(g, [0, 0.75, 0.0], [0, 0.82, 0.35], 0.03, 0x2a6a5a, { seg: 4 });
  bar(g, [0, 0.35, -0.55], [0, 0.4, 0.0], 0.03, 0x2a6a5a, { seg: 4 });
  add(g, box(0.1, 0.04, 0.22), 0x2a2a2a, { y: 0.8, z: -0.05 });
  add(g, box(0.5, 0.025, 0.025), C.steel, { y: 0.95, z: 0.4 });
  g.rotation.z = 0.12;
  const holder = new THREE.Group();
  holder.add(g);
  return holder;
}
// a surveyor's automatic level on its tripod (its scope looks along +z)
export function levelTripod() {
  const g = new THREE.Group();
  const top = 1.35;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    bar(g, [Math.sin(a) * 0.05, top, Math.cos(a) * 0.05], [Math.sin(a) * 0.48, 0, Math.cos(a) * 0.48], 0.045, i ? C.yellow : 0xc8a020);
  }
  add(g, cyl(0.1, 0.1, 0.05, 8), C.iron, { y: top + 0.02 });
  add(g, box(0.12, 0.13, 0.3), 0xd8d8cc, { y: top + 0.12 });
  add(g, cyl(0.035, 0.04, 0.12, 8), 0x2a2a2a, { y: top + 0.14, z: 0.2, rx: HALF });
  add(g, cyl(0.03, 0.03, 0.06, 8), 0x2a2a2a, { y: top + 0.14, z: -0.18, rx: HALF });
  return g;
}
// a wooden stake with an orange ribbon (h tall)
export function stake(g, x, z, y = 0, h = 0.55, ry = 0) {
  add(g, box(0.04, h, 0.04), C.lumber, { x, y: y + h / 2, z });
  add(g, box(0.16, 0.04, 0.006), C.safety, { x: x + 0.08 * Math.cos(ry), y: y + h - 0.06, z: z - 0.08 * Math.sin(ry), ry, shadow: false });
}
// a range pole, striped red and white
export function rangePole(g, x, z, y = 0, h = 2.0) {
  for (let k = 0; k < 4; k++) add(g, cyl(0.025, 0.025, h / 4, 5), k % 2 ? C.white : C.red, { x, y: y + h / 8 + (k * h) / 4, z });
}
// a string line between stakes, a little above the ground
export function stringLine(g, a, b) {
  bar(g, a, b, 0.008, 0xf0f0e8, { shadow: false });
}
export function mixer() {
  const g = new THREE.Group();
  add(g, box(0.9, 0.08, 0.6), C.iron, { y: 0.4 });
  for (const s of [-1, 1]) add(g, cyl(0.25, 0.25, 0.08, 10), 0x2a2a2a, { x: s * 0.45, y: 0.25, rz: HALF });
  add(g, box(0.1, 0.8, 0.1), C.iron, { y: 0.8, z: -0.2 });
  const drum = new THREE.Group();
  drum.position.set(0, 1.0, 0.05);
  drum.rotation.x = 0.7;
  add(drum, cyl(0.35, 0.22, 0.5, 10), C.safety, { y: 0 });
  add(drum, cyl(0.22, 0.32, 0.3, 10), C.safety, { y: 0.4 });
  add(drum, cyl(0.32, 0.35, 0.2, 10), tone(C.safety, 0.85), { y: -0.35 });
  g.add(drum);
  return g;
}

// ======================================================================================
// THE MODEL STREET — a house at each stage: 1 the foundation, 2 the frame, 3 dried in, 4 finished, 5 staged
// Built about its own origin (the middle of its footprint on the ground), its front toward +z: 6.4 wide (x),
// 6 deep (z), a porch of 1.4 before it on the finished ones. Returns { group, solids: [[x0, x1, z0, z1, h]] }.
// ======================================================================================

export function streetHouse(stage, { rng, siding = 0x8fb0c0, door = 0xa83a2a } = {}) {
  const g = new THREE.Group();
  const solids = [];
  const W = 6.4;
  const D = 6.0;
  const hw = W / 2;
  const hd = D / 2;
  const F = 0.35; // the floor over the ground
  const H = 2.7; // the walls
  const rise = 1.9;
  // the foundation every stage stands on
  if (stage === 1) {
    // forms and rebar, ready for the pour: the boards round the edge, gravel within, the grid of bars, pipes up
    add(g, box(W, 0.14, D), 0xa89a80, { y: 0.07 });
    for (const [x, z, w, d] of [[0, -hd, W + 0.1, 0.05], [0, hd, W + 0.1, 0.05], [-hw, 0, 0.05, D], [hw, 0, 0.05, D]]) add(g, box(w, 0.32, d), C.lumber, { x, y: 0.16, z });
    for (let x = -hw + 0.4; x < hw; x += 0.6) add(g, box(0.02, 0.02, D - 0.3), C.rebar, { x, y: 0.2, shadow: false });
    for (let z = -hd + 0.4; z < hd; z += 0.6) add(g, box(W - 0.3, 0.02, 0.02), C.rebar, { y: 0.22, z, shadow: false });
    for (const [x, z] of [[-1.2, -1.0], [0.6, -1.4], [1.8, 0.8]]) add(g, cyl(0.05, 0.05, 0.6, 6), C.white, { x, y: 0.3, z });
    for (let x = -hw; x <= hw + 0.01; x += 1.6) for (const z of [-hd - 0.15, hd + 0.15]) add(g, box(0.05, 0.4, 0.05), C.lumberDark, { x, y: 0.2, z });
    solids.push([-hw - 0.2, hw + 0.2, -hd - 0.2, hd + 0.2, 0.6]);
    return { group: g, solids };
  }
  add(g, box(W + 0.1, F, D + 0.1), C.concrete, { y: F / 2 });
  if (stage === 2) {
    // the frame: four stud walls on the deck, a door and windows cut, trusses across the top, one wall sheathed
    const y = F;
    const studs = (len, horiz, fixed, openings) => {
      const sg = new THREE.Group();
      const piece = (a, yy, l, hh) => add(sg, horiz ? box(l, hh, 0.09) : box(0.09, hh, l), C.lumber, horiz ? { x: a, y: yy, z: fixed } : { x: fixed, y: yy, z: a });
      piece(0, y + 0.02, len, 0.04);
      piece(0, y + H - 0.04, len, 0.08);
      for (let a = -len / 2 + 0.03; a <= len / 2; a += 0.6) {
        if (openings.some(([o0, o1]) => a > o0 && a < o1)) continue;
        piece(a, y + H / 2, 0.04, H - 0.1);
      }
      for (const [o0, o1, top] of openings) piece((o0 + o1) / 2, y + top, o1 - o0 + 0.1, 0.2);
      g.add(sg);
    };
    studs(W, true, hd, [[-0.55, 0.55, 2.1], [1.2, 2.4, 2.0], [-2.4, -1.2, 2.0]]);
    studs(W, true, -hd, [[-1.0, 1.0, 2.0]]);
    studs(D, false, -hw, [[-0.8, 0.8, 2.0]]);
    studs(D, false, hw, []);
    add(g, box(0.02, H, D), C.osb, { x: hw + 0.06, y: F + H / 2 }); // the east wall already sheathed
    for (let x = -hw; x <= hw + 0.01; x += 0.8) {
      bar(g, [x, F + H, -hd - 0.3], [x, F + H + rise, 0], 0.06, C.lumberDark, { d: 0.05 });
      bar(g, [x, F + H, hd + 0.3], [x, F + H + rise, 0], 0.06, C.lumberDark, { d: 0.05 });
      add(g, box(0.05, 0.1, D + 0.6), C.lumber, { x, y: F + H + 0.05 });
    }
    // walk in by the doorway: the walls are solid either side of it
    solids.push([-hw - 0.1, hw + 0.1, -hd - 0.1, -hd + 0.1, 3.2]); // back
    solids.push([-hw - 0.1, -hw + 0.1, -hd, hd, 3.2]); // west
    solids.push([hw - 0.1, hw + 0.15, -hd, hd, 3.2]); // east
    solids.push([-hw - 0.1, -0.6, hd - 0.1, hd + 0.1, 3.2]); // front, left of the door
    solids.push([0.6, hw + 0.1, hd - 0.1, hd + 0.1, 3.2]); // front, right of it
    return { group: g, solids, door: { x: 0, z: hd }, floor: F };
  }
  // stages 3–5: a closed house
  const wallColor = stage === 3 ? C.wrap : siding;
  add(g, box(W, H, D), wallColor, { y: F + H / 2 });
  // the roof: a gable along x
  const roofColor = stage === 3 ? C.felt : C.shingle;
  const ov = 0.35;
  add(g, hull([[-hw - ov, F + H, -hd - ov], [hw + ov, F + H, -hd - ov], [-hw - ov, F + H, hd + ov], [hw + ov, F + H, hd + ov], [-hw - ov, F + H + rise, 0], [hw + ov, F + H + rise, 0]]), roofColor);
  for (const x of [-hw, hw]) add(g, hull([[x, F + H, -hd], [x, F + H, hd], [x, F + H + rise - 0.1, 0], [x + Math.sign(x) * 0.02, F + H, -hd], [x + Math.sign(x) * 0.02, F + H, hd], [x + Math.sign(x) * 0.02, F + H + rise - 0.1, 0]]), wallColor);
  if (stage === 3) {
    // dried in: the house wrap's print, the shingles begun along the eaves, the holes still waiting for windows
    for (let k = 0; k < 4; k++) add(g, box(W + 0.02, 0.05, D + 0.02), C.wrapPrint, { y: F + 0.4 + k * 0.65, shadow: false });
    add(g, box(W + 2 * ov, 0.05, 0.9), C.shingle, { y: F + H + 0.3, z: hd + ov - 0.4, rx: Math.atan2(rise, hd + ov) });
    for (const x of [-1.8, 1.8]) add(g, box(1.0, 1.2, 0.04), 0x2a2622, { x, y: F + 1.5, z: hd + 0.01 });
    add(g, box(1.0, 2.1, 0.04), 0x2a2622, { y: F + 1.05, z: hd + 0.01 });
  } else {
    // finished: trim, windows, a door, gutters, a porch
    for (const x of [-hw, hw]) add(g, box(0.12, H, 0.12), C.trim, { x, y: F + H / 2, z: hd + 0.01 });
    for (let k = 0; k < 9; k++) add(g, box(W + 0.02, 0.025, D + 0.02), tone(siding, 0.86), { y: F + 0.25 + k * 0.28, shadow: false }); // the laps
    const win = (x, y, z, ry) => {
      const w = new THREE.Group();
      add(w, box(1.0, 1.25, 0.05), C.trim, {});
      if (stage === 5) lit(w, box(0.84, 1.08, 0.02), C.warm, { z: 0.02 });
      else add(w, box(0.84, 1.08, 0.02), C.glass, { z: 0.02, shadow: false });
      add(w, box(0.04, 1.08, 0.03), C.trim, { z: 0.035, shadow: false });
      add(w, box(0.84, 0.04, 0.03), C.trim, { z: 0.035, shadow: false });
      add(w, box(1.15, 0.08, 0.12), C.trim, { y: -0.66, z: 0.04 });
      w.position.set(x, y, z);
      w.rotation.y = ry;
      g.add(w);
    };
    win(-1.9, F + 1.5, hd + 0.03, 0);
    win(1.9, F + 1.5, hd + 0.03, 0);
    win(-hw - 0.03, F + 1.5, 0, -HALF);
    win(hw + 0.03, F + 1.5, 0, HALF);
    add(g, box(0.95, 2.05, 0.06), door, { y: F + 1.03, z: hd + 0.03 });
    add(g, box(1.1, 2.15, 0.04), C.trim, { y: F + 1.07, z: hd + 0.015 });
    add(g, ball(0.04, 5, 3), C.brass, { x: 0.32, y: F + 1.0, z: hd + 0.08, shadow: false });
    for (const z of [-hd - ov + 0.05, hd + ov - 0.05]) add(g, box(W + 2 * ov, 0.1, 0.1), C.trim, { y: F + H - 0.02, z }); // the gutters
    // the porch: a deck, two posts, a shed roof, two steps
    add(g, box(W, 0.3, 1.4), C.oak, { y: F - 0.15, z: hd + 0.7 });
    for (const x of [-hw + 0.15, hw - 0.15]) add(g, box(0.14, 2.3, 0.14), C.trim, { x, y: F + 1.15, z: hd + 1.3 });
    add(g, box(W + 0.2, 0.08, 1.6), roofColor, { y: F + 2.35, z: hd + 0.75, rx: -0.12 });
    add(g, box(1.4, 0.16, 0.4), C.concrete, { y: 0.08, z: hd + 1.6 });
    solids.push([-hw - ov, hw + ov, -hd - ov, hd + 1.45, 4.0]);
    return { group: g, solids };
  }
  solids.push([-hw - ov, hw + ov, -hd - ov, hd + ov, 4.0]);
  return { group: g, solids };
}

// ======================================================================================
// LANDMARKS
// ======================================================================================

// The Keystone Arch: two piers and a ring of thirteen stones on a semicircle; the keystone at its crown proud of
// the rest, with the college's key cut in it. Built about its own origin (the middle of the opening), its faces
// toward ±z. Returns its group and the two piers' rectangles.
export function keystoneArch(pal, cloth, rng, { span = 10.4, spring = 4.4, ring = 1.25, depth = 1.8 } = {}) {
  const g = new THREE.Group();
  const r0 = span / 2;
  const r1 = r0 + ring;
  const pierW = 1.5;
  for (const s of [-1, 1]) {
    const x = s * (r0 + pierW / 2);
    add(g, box(pierW + 0.3, 0.5, depth + 0.3), pal.wallDark, { x, y: 0.25 });
    add(g, box(pierW, spring - 0.5, depth), pal.wall, { x, y: 0.5 + (spring - 0.5) / 2 });
    for (let k = 1; k < 5; k++) add(g, box(pierW + 0.02, 0.04, depth + 0.02), pal.wallDark, { x, y: 0.5 + k * ((spring - 0.5) / 5), shadow: false });
    add(g, box(pierW + 0.3, 0.32, depth + 0.24), pal.wallLight, { x, y: spring - 0.1 }); // the impost
  }
  const n = 13;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI - (i * Math.PI) / n;
    const a1 = Math.PI - ((i + 1) * Math.PI) / n;
    const key = i === (n - 1) / 2;
    const out = key ? r1 + 0.35 : r1;
    const pts = [];
    for (const a of [a0 - 0.006, a1 + 0.006]) for (const r of [r0, out]) for (const z of [-depth / 2, depth / 2]) pts.push([Math.cos(a) * r, spring + Math.sin(a) * r, z * (key ? 1.08 : 1)]);
    add(g, hull(pts), key ? pal.wallLight : tone(pal.wall, 0.93 + rng() * 0.12));
  }
  // the spandrels filled square to a coping, the key's mark on both faces
  for (const s of [-1, 1]) {
    const pts = [];
    for (const z of [-depth / 2 + 0.1, depth / 2 - 0.1]) {
      pts.push([s * r1, spring, z], [s * (r0 + pierW), spring, z], [s * (r0 + pierW), spring + r1 * 0.75, z], [s * r1 * 0.55, spring + r1 * 0.8, z]);
    }
    add(g, hull(pts), tone(pal.wall, 0.97));
  }
  add(g, box(2 * (r0 + pierW) + 0.4, 0.4, depth + 0.3), pal.wallLight, { y: spring + r1 + 0.55 });
  for (const z of [-depth / 2 - 0.16, depth / 2 + 0.16]) {
    add(g, cyl(0.16, 0.16, 0.05, 10), cloth.accent, { y: spring + r1 + 0.05, z, rx: HALF, shadow: false });
    add(g, box(0.1, 0.42, 0.05), cloth.accent, { y: spring + r1 - 0.25, z, shadow: false });
    add(g, box(0.16, 0.06, 0.05), cloth.accent, { x: 0.07, y: spring + r1 - 0.38, z, shadow: false });
  }
  // a pennant of the college on the coping
  add(g, cyl(0.04, 0.04, 2.6, 5), C.iron, { y: spring + r1 + 2.0 });
  add(g, hull([[0, spring + r1 + 3.2, 0], [0, spring + r1 + 2.6, 0], [1.2, spring + r1 + 2.9, 0], [0, spring + r1 + 3.2, 0.04], [0, spring + r1 + 2.6, 0.04], [1.2, spring + r1 + 2.9, 0.04]]), cloth.primary);
  return { group: g, piers: [-1, 1].map((s) => ({ x: s * (r0 + pierW / 2), hw: pierW / 2 + 0.15, hd: depth / 2 + 0.15 })), height: spring + r1 + 3.2 };
}

// The rising tower: a ground storey of quarried stone finished, a second begun (its courses stepping up
// unevenly), a timber frame standing on it to the full height, a little fir waiting on the top deck to be
// hoisted at the topping-out. Built about the middle of its footprint (s × s), its door toward +z.
export function risingTower(pal, rng, { s = 8, ground = 5, second = 3.2, frame = 7.5 } = {}) {
  const g = new THREE.Group();
  const h = s / 2;
  add(g, box(s + 0.4, 0.4, s + 0.4), pal.wallDark, { y: 0.2 });
  add(g, box(s, ground, s), pal.wall, { y: 0.4 + ground / 2 });
  for (let k = 1; k < 7; k++) add(g, box(s + 0.02, 0.05, s + 0.02), pal.wallDark, { y: 0.4 + k * (ground / 7), shadow: false });
  add(g, box(1.6, 2.6, 0.1), pal.deep, { y: 1.7, z: h + 0.01 }); // the door, still boarded
  for (let k = 0; k < 5; k++) add(g, box(0.3, 2.5, 0.06), C.lumber, { x: -0.6 + k * 0.3, y: 1.7, z: h + 0.06, shadow: false });
  for (const x of [-2.4, 2.4]) add(g, box(0.9, 1.4, 0.08), pal.deep, { x, y: 3.4, z: h + 0.01 });
  add(g, box(s + 0.5, 0.35, s + 0.5), pal.wallLight, { y: 0.4 + ground + 0.17 }); // the first floor's band
  const y2 = 0.4 + ground + 0.35;
  // the second storey: four walls of courses, each wall's top stepping as the masons left it
  for (const [axis, at] of [['x', -h + 0.35], ['x', h - 0.35], ['z', -h + 0.35], ['z', h - 0.35]]) {
    const steps = 4;
    for (let k = 0; k < steps; k++) {
      const top = second * (0.45 + 0.55 * ((k + (axis === 'x' ? 1 : 0) + (at > 0 ? 2 : 0)) % steps) / (steps - 1)) * (0.85 + rng() * 0.3);
      const seg = s / steps;
      const a = -h + seg * (k + 0.5);
      add(g, axis === 'x' ? box(seg + 0.01, top, 0.7) : box(0.7, top, seg + 0.01), tone(pal.wall, 0.95 + rng() * 0.08), axis === 'x' ? { x: a, y: y2 + top / 2, z: at } : { x: at, y: y2 + top / 2, z: a });
    }
  }
  // the frame above: posts at the corners and between, beams at two levels, a deck at the top
  const y3 = y2 + second;
  for (const x of [-h + 0.3, 0, h - 0.3]) for (const z of [-h + 0.3, 0, h - 0.3]) {
    if (x === 0 && z === 0) continue;
    add(g, box(0.3, frame, 0.3), C.lumberDark, { x, y: y3 + frame / 2 - 0.4, z });
  }
  for (const y of [y3 + frame * 0.45, y3 + frame - 0.4]) {
    for (const z of [-h + 0.3, h - 0.3]) add(g, box(s, 0.32, 0.26), C.lumber, { y, z });
    for (const x of [-h + 0.3, h - 0.3]) add(g, box(0.26, 0.32, s), C.lumber, { x, y });
  }
  for (const [a, b] of [[[-h + 0.3, y3, -h + 0.3], [0, y3 + frame * 0.45, -h + 0.3]], [[h - 0.3, y3, h - 0.3], [h - 0.3, y3 + frame * 0.45, 0]], [[-h + 0.3, y3, h - 0.3], [-h + 0.3, y3 + frame * 0.45, 0]]]) bar(g, a, b, 0.16, C.lumber);
  for (let k = 0; k < 7; k++) add(g, box(0.22, 0.2, s), C.lumber, { x: -h + 0.6 + k * 1.15, y: y3 + frame * 0.45 + 0.25 });
  const top = y3 + frame - 0.2;
  add(g, box(s * 0.55, 0.08, s * 0.4), C.lumber, { x: -s * 0.2, y: top + 0.04, z: -s * 0.25 });
  // the fir waiting for the topping-out, and the college's flag over it all
  add(g, cone(0.5, 1.3, 7), 0x2f5a3c, { x: -1.4, y: top + 0.8, z: -2.2 });
  add(g, cyl(0.06, 0.06, 0.3, 5), 0x5a3d26, { x: -1.4, y: top + 0.2, z: -2.2 });
  return { group: g, top: top + 0.1, height: top + 1.5, deck: y3 + frame * 0.45 + 0.4 };
}

// The treadwheel crane: a timber base that slews on its post, a wheel a man walks in, a jib raking up, the
// rope from the jib's head to a block of stone. Returns { base (static), slew (live: turn its rotation.y),
// wheel (turn its rotation.x), rope (set its y and scale.y), load, tip: {y, z} } — all in the crane's frame.
export function treadwheelCrane(rng, { wheelR = 2.0, jibTo = [0, 12.5, 7.2] } = {}) {
  const base = new THREE.Group();
  add(base, box(4.2, 0.35, 4.2), C.oakDark, { y: 0.175 });
  for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]]) bar(base, [x, 0.35, z], [0, 2.2, 0], 0.22, C.oak);
  add(base, cyl(0.3, 0.35, 2.4, 8), C.oakDark, { y: 1.4 });
  const slew = new THREE.Group();
  slew.position.y = 2.4;
  add(slew, box(3.2, 0.3, 1.6), C.oak, { z: -1.0 }); // the turning floor the wheel stands on
  add(slew, cyl(0.28, 0.28, 6.0, 8), C.oak, { y: 3.0 }); // the mast
  for (const x of [-0.75, 0.75]) {
    add(slew, box(0.25, wheelR + 0.4, 0.25), C.oak, { x, y: (wheelR + 0.4) / 2, z: -1.6 }); // the wheel's stands
  }
  // the jib from the mast's foot to its head, and the stays from the mast's top
  const [, ty, tz] = jibTo;
  bar(slew, [0, 0.4, 0.2], [0, ty - 2.4, tz], 0.3, C.oak);
  bar(slew, [0, 6.0, 0], [0, ty - 2.4, tz], 0.05, 0xb8a57a, { seg: 4, shadow: false });
  bar(slew, [0, 6.0, 0], [0, 0.3, -1.8], 0.05, 0xb8a57a, { seg: 4, shadow: false });
  add(slew, cyl(0.22, 0.22, 0.12, 10), C.iron, { y: ty - 2.4, z: tz, rz: HALF }); // the sheave at the head
  bar(slew, [0, ty - 2.4, tz], [0, wheelR + 0.4, -1.6], 0.04, 0xb8a57a, { seg: 4, shadow: false }); // the rope back to the drum
  const wheel = new THREE.Group();
  wheel.position.set(0, wheelR + 0.4, -1.6);
  for (const x of [-0.6, 0.6]) add(wheel, new THREE.TorusGeometry(wheelR, 0.09, 4, 18), C.oak, { x, ry: HALF });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    for (const x of [-0.6, 0.6]) bar(wheel, [x, 0, 0], [x, Math.cos(a) * wheelR, Math.sin(a) * wheelR], 0.08, C.oakDark);
  }
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    add(wheel, box(1.3, 0.06, 0.24), C.oakDark, { y: Math.cos(a) * (wheelR - 0.05), z: Math.sin(a) * (wheelR - 0.05), rx: -a, shadow: false });
  }
  add(wheel, cyl(0.16, 0.16, 1.5, 8), C.oakDark, { rz: HALF }); // the axle and its drum
  slew.add(wheel);
  // the rope, one length a unit long (scaled) hanging from the head, and the stone it lifts
  const rope = new THREE.Group();
  const geo = box(0.04, 1, 0.04);
  geo.translate(0, 0.5, 0);
  add(rope, geo, 0xb8a57a, { shadow: false });
  rope.position.set(0, 0, tz);
  slew.add(rope);
  const load = new THREE.Group();
  add(load, box(1.0, 0.6, 0.7), tone(C.stone, 0.95 + rng() * 0.05), { y: 0.3 });
  add(load, box(0.08, 0.25, 0.08), C.iron, { y: 0.72 }); // the lewis
  for (const s of [-1, 1]) bar(load, [0, 0.85, 0], [s * 0.42, 0.6, 0], 0.03, C.iron, { seg: 4, shadow: false });
  load.position.set(0, 0, tz);
  slew.add(load);
  return { base, slew, wheel, rope, load, tip: { y: ty - 2.4, z: tz }, wheelR };
}

// The water tower: four splayed legs braced in tiers, a tank on top under a cone, its catwalk, a ladder, the
// riser down the middle. About its own origin, tall `h` to the tank's floor.
export function waterTower(pal, cloth, { h = 12, r = 3.0, tank = 4.2 } = {}) {
  const g = new THREE.Group();
  const foot = 3.6;
  const head = 2.2;
  const steel = 0xd8d6cf;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    add(g, box(0.9, 0.6, 0.9), pal.wallDark, { x: sx * foot, y: 0.3, z: sz * foot });
    bar(g, [sx * foot, 0.6, sz * foot], [sx * head, h, sz * head], 0.32, steel, { seg: 6 });
  }
  for (let t = 0; t < 3; t++) {
    const y0 = 0.6 + (t * (h - 0.6)) / 3;
    const y1 = 0.6 + ((t + 1) * (h - 0.6)) / 3;
    const at = (y) => foot + ((head - foot) * (y - 0.6)) / (h - 0.6);
    const a0 = at(y0);
    const a1 = at(y1);
    for (const s of [-1, 1]) {
      bar(g, [-a1, y1, s * a1], [a1, y1, s * a1], 0.12, steel, { seg: 4, shadow: false });
      bar(g, [s * a1, y1, -a1], [s * a1, y1, a1], 0.12, steel, { seg: 4, shadow: false });
      bar(g, [-a0, y0, s * a0], [a1, y1, s * a1], 0.05, steel, { seg: 3, shadow: false });
      bar(g, [s * a0, y0, -a0], [s * a1, y1, a1], 0.05, steel, { seg: 3, shadow: false });
    }
  }
  add(g, cyl(0.45, 0.45, h, 8), steel, { y: h / 2 }); // the riser
  add(g, cyl(r * 0.9, 0.5, 1.4, 14), steel, { y: h + 0.1 }); // the bowl under the tank
  add(g, cyl(r, r, tank, 16), steel, { y: h + 0.8 + tank / 2 });
  add(g, cyl(r + 0.02, r + 0.02, 0.9, 16), cloth.primary, { y: h + 0.8 + tank * 0.55 }); // its painted band
  add(g, cone(r + 0.25, 1.8, 16), tone(steel, 0.9), { y: h + 0.8 + tank + 0.9 });
  add(g, ball(0.25, 6, 4), cloth.accent, { y: h + 0.8 + tank + 1.9 });
  add(g, new THREE.TorusGeometry(r + 0.6, 0.06, 4, 20), C.iron, { y: h + 1.6, rx: HALF, shadow: false }); // the catwalk's rail
  add(g, cyl(r + 0.6, r + 0.6, 0.06, 20), 0x8a8e92, { y: h + 0.75 });
  for (const s of [-0.22, 0.22]) add(g, box(0.05, h + 0.8, 0.05), C.iron, { x: head + 0.5 + s, y: (h + 0.8) / 2, z: -0.4 }); // the ladder
  for (let y = 0.6; y < h + 0.6; y += 0.6) add(g, box(0.44, 0.03, 0.03), C.iron, { x: head + 0.5, y, z: -0.4, shadow: false });
  return { group: g, legs: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => ({ x: sx * foot, z: sz * foot })), height: h + 0.8 + tank + 2.1 };
}

// The quarry's derrick: a mast, a boom raking out, guy ropes, a block of stone hung from the boom
export function derrick() {
  const g = new THREE.Group();
  add(g, box(1.2, 0.3, 1.2), C.oakDark, { y: 0.15 });
  add(g, cyl(0.2, 0.25, 9.0, 8), C.oak, { y: 4.65 });
  bar(g, [0, 0.8, 0.1], [0, 6.2, 5.0], 0.22, C.oak);
  bar(g, [0, 9.0, 0], [0, 6.2, 5.0], 0.04, 0xb8a57a, { seg: 4, shadow: false });
  for (const [x, z] of [[-6, -5], [6, -5], [0, 7.5]]) bar(g, [0, 9.0, 0], [x, 0, z], 0.035, 0xb8a57a, { seg: 3, shadow: false });
  bar(g, [0, 6.2, 5.0], [0, 2.6, 5.0], 0.04, 0xb8a57a, { seg: 4, shadow: false });
  add(g, box(1.2, 0.7, 0.8), C.stone, { y: 2.2, z: 5.0 });
  add(g, cyl(0.3, 0.3, 0.6, 8), C.oakDark, { y: 1.0, z: 0.5, rz: HALF }); // the winch
  for (const s of [-1, 1]) add(g, box(0.06, 0.5, 0.06), C.iron, { x: s * 0.45, y: 1.0, z: 0.5, rz: 0.5 });
  return g;
}

// The testing gantry of the Builders' Yard: a steel portal, a beam laid across two supports under it and a jack
// pressing down from the portal's crosshead, a dial gauge, the weights stacked by. About its middle; long along x.
export function testGantry(cloth) {
  const g = new THREE.Group();
  const H = 5.2;
  const S = 3.0;
  for (const s of [-1, 1]) {
    add(g, box(0.9, 0.2, 1.2), C.concreteDark, { x: s * S, y: 0.1 });
    add(g, box(0.35, H, 0.35), C.yellow, { x: s * S, y: H / 2 });
    bar(g, [s * S, 0.2, -0.55], [s * S, 2.2, 0], 0.12, C.yellow);
    bar(g, [s * S, 0.2, 0.55], [s * S, 2.2, 0], 0.12, C.yellow);
  }
  add(g, box(2 * S + 0.6, 0.5, 0.4), C.yellow, { y: H });
  for (const s of [-1, 1]) add(g, box(0.5, 0.9, 0.6), C.concrete, { x: s * 1.6, y: 0.45 }); // the supports
  // the I-beam under test: two flanges and a web
  add(g, box(4.2, 0.04, 0.3), C.steel, { y: 0.92 });
  add(g, box(4.2, 0.04, 0.3), C.steel, { y: 1.3 });
  add(g, box(4.2, 0.36, 0.03), C.steel, { y: 1.11 });
  add(g, cyl(0.16, 0.16, 1.2, 10), 0x3a5a7a, { y: 2.0 }); // the jack, pressing down
  add(g, cyl(0.07, 0.07, 2.2, 8), C.steel, { y: 3.7 });
  add(g, box(0.5, 0.06, 0.4), C.steel, { y: 1.36 });
  add(g, cyl(0.1, 0.1, 0.05, 10), C.white, { x: 0.4, y: 0.62, z: 0.2, rx: HALF }); // the dial gauge under it
  add(g, box(0.04, 0.45, 0.04), C.iron, { x: 0.4, y: 0.35, z: 0.2 });
  for (let k = 0; k < 4; k++) add(g, cyl(0.28, 0.28, 0.12, 10), C.iron, { x: -2.2, y: 0.06 + k * 0.13, z: 1.0 }); // weights
  add(g, box(0.6, 0.4, 0.06), cloth.primary, { y: H - 0.45, z: 0.23 }); // the yard's plate
  return { group: g, legs: [-S, S] };
}

// A house frame half raised in the yard: a deck on blocks, two walls up and braced, the third lying on the deck
// tilted part way up, trusses stacked. About its middle; front toward +z.
export function yardFrame() {
  const g = new THREE.Group();
  const W = 7;
  const D = 5;
  for (let x = -W / 2 + 0.3; x <= W / 2; x += 1.6) for (const z of [-D / 2 + 0.3, 0, D / 2 - 0.3]) add(g, box(0.4, 0.4, 0.4), C.concrete, { x, y: 0.2, z });
  add(g, box(W, 0.2, D), C.osb, { y: 0.5 });
  const wall = (len, deg) => {
    const w = new THREE.Group();
    add(w, box(len, 0.04, 0.09), C.lumber, { y: 0.02 });
    add(w, box(len, 0.08, 0.09), C.lumber, { y: 2.4 });
    for (let a = -len / 2 + 0.03; a <= len / 2; a += 0.41) add(w, box(0.04, 2.36, 0.09), C.lumber, { x: a, y: 1.2 });
    w.rotation.x = deg;
    return w;
  };
  const back = wall(W, 0);
  back.position.set(0, 0.6, -D / 2 + 0.05);
  g.add(back);
  const side = wall(D, 0);
  side.rotation.y = HALF;
  side.position.set(-W / 2 + 0.05, 0.6, 0);
  g.add(side);
  const lifting = wall(W, 0.95); // the front wall coming up, hinged at the deck's front edge
  lifting.position.set(0, 0.6, D / 2 - 0.05);
  g.add(lifting);
  for (const x of [-2.5, 2.5]) bar(g, [x, 0.6, D / 2 + 1.6], [x, 2.0, D / 2 - 0.3], 0.06, C.lumberDark, { d: 0.09 }); // its braces
  for (const x of [-2.0, 0, 2.0]) bar(g, [x, 0.6, -D / 2 + 0.6], [x, 2.6, -D / 2 + 0.1], 0.05, C.lumberDark, { d: 0.09 });
  for (let k = 0; k < 5; k++) {
    const y = 0.62 + k * 0.07;
    add(g, box(0.05, 0.06, 4.6), C.lumber, { x: 2.5, y });
    bar(g, [2.5, y, -2.3], [2.5, y + 0.02, 0], 0.05, C.lumber, { d: 0.06 });
  }
  return { group: g, w: W, d: D };
}
