import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';

// GAVELROCK's rooms — the four classrooms of the Law Campus, furnished in the ROOM FRAME (hallkit.js: u from the
// board wall 0..W, v from the front wall 0..D; every one of them is a large room, W = 13). law.js raises the halls
// with `people: false`, so the catalogue's people are stood here, where the room's furniture puts them:
//
//   mootCourt(R, rng)     the Moot Court (zamudio, the courthouse's ground floor, lab 'court'): the judge's bench
//                         under its carved seal, the witness stand, the jury box of twelve, the clerk's desk, two
//                         counsel tables and a lectern, the bar with its gate, the court reporter at her machine
//   chambers(R, rng)      the Judge's Chambers (benally, upstairs): the judge's desk, statute shelves, the robe on
//                         its stand, a visitor's armchair, the bar-exam student at the demonstration table
//   readingRoom(R, rng)   the Reading Room (szeto, the Chancery's ground floor, lab 'library'): walls of tan case
//                         reporters, a rolling ladder, a long table under green lamps, a row of research slates
//   deedRoom(R, rng)      the Deed Room (vanterpool, upstairs): the notary's signing table, deed boxes, a survey
//                         plat on the wall, an iron safe
//
// Stations are MOVED to where the furniture is (moveStation): the objects are the ones classroom.js reads, so
// their stand, table, keeper and teacherAt are rewritten in place. Every exhibit slot keeps its spot; the plain
// case the kit stood there is taken away and a piece for that exhibit stood instead.

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const HALF = Math.PI / 2;

export const OAK = 0x6b4a2e;
export const OAK_DARK = 0x45301e;
export const OAK_LIGHT = 0x8a6440;
export const BRASS = 0xc9a14a;
export const GILT = 0xd8b048;
export const BRONZE = 0x7e5e34;
export const IRON = 0x34343a;
export const PAPER = 0xf0e8d4;
export const PARCHMENT = 0xe2cf9e;
export const BUCKRAM = 0xc8a874; // a case reporter's tan binding
export const LABEL_RED = 0x8a2a22;
export const LABEL_BLACK = 0x1e1a18;
export const SHADE = 0x2f6a3e; // a banker's lamp's green glass
export const LEATHER = 0x2f4a36;
export const ROBE = 0x1c1c24;
export const NAVY = 0x22304c;
export const PURPLE = 0x4a2d6b;
export const SILVER = 0xc9c9d2;
const WARM = 0xffd890;
const SLATE_GLOW = 0xcfe6f2;

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};

// a judge's black robe, for a student playing one
export const ROBED_MAN = { tunic: ROBE, hood: ROBE, cape: false, head: 'bare', apron: null };
export const ROBED_WOMAN = { gown: ROBE, smock: 0xe8e4da, hood: ROBE, apron: false };

// ======================================================================================
// THE ROOM FRAME'S TOOLS
// ======================================================================================

// A station moved to where its furniture stands (its plain table already cleared): its stand (where he is
// sent), its table (what it faces), its keeper and the place the professor comes to. Facings are recomputed.
function moveStation(R, i, { stand, table, top = 0.9, keeper = null, teacher }) {
  const st = R.station(i);
  st.u = stand.u;
  st.v = stand.v;
  const w = R.at(stand.u, stand.v);
  st.x = w.x;
  st.z = w.z;
  st.table = { u: table.u, v: table.v, top };
  if (keeper) st.keepers = [keeper, st.keepers[1]];
  st.keeper = st.keepers[0];
  st.facing = R.facing(st.table, stand);
  const t = R.at(teacher.u, teacher.v);
  st.teacherAt = { x: t.x, z: t.z, y: R.y, facing: R.facing(st.table, teacher) };
  return st;
}

// The catalogue's people of this room, stood where the room's furniture wants them: `where` maps a name to
// { u, v, to (a place or a direction), …person options }. Anyone the catalogue adds later and `where` does not
// know stands at their station's keeper, as the kit would have put them.
function cast(R, where) {
  for (const who of CAT.ROOMS?.[R.id]?.people ?? []) {
    const w = where[who.name];
    const st = R.stations[Math.min(who.at ?? 0, R.stations.length - 1)];
    const { u, v, to, ...opts } = w ?? { u: st.keeper.u, v: st.keeper.v, to: st.table, chore: 'tally' };
    R.person(who.role ?? 'assistant', u, v, to, { woman: who.woman ?? null, name: who.name, title: who.title, lines: who.lines, ...opts });
  }
}

// Something he cannot walk through, at least 1.25 high: a leap clears 1.13, and a low solid against a wall can
// hand a man landing on it out through the wall (the walker pushes him to its nearest edge)
function solid(R, u, v, size, h = 1.25) {
  return R.solid(u, v, size, Math.max(h, 1.25));
}

// a student at one of the six desks (u 2.6 / 4.0 / 5.4 × v 3.6 / 6.4), sitting on its chair
function deskStudent(R, u, v, opts = {}) {
  return R.person('student', u + 0.62, v, 'board', { seat: 0.29, ...opts });
}

// an exhibit's plain case taken away and this piece stood in its slot (front into the room), with its collider
function showAt(R, i, group, { hu = 0.42, hv = 0.34, h = 1.6 } = {}) {
  const e = R.exhibit(i).clear();
  R.add(group, e.u, e.v, 0, 'front');
  solid(R, e.u, e.v, { hu, hv }, h);
  return e;
}

// ======================================================================================
// SMALL PIECES (each built about its origin, front toward +z, foot on y = 0)
// ======================================================================================

// a banker's lamp: brass foot, green glass shade, the warm light under it
export function bankerLamp(g, x, y, z, ry = 0) {
  const l = new THREE.Group();
  add(l, cyl(0.075, 0.085, 0.03, 10), BRASS, { y: 0.015 });
  add(l, cyl(0.012, 0.012, 0.26, 5), BRASS, { y: 0.15, z: -0.02 });
  const pts = [];
  for (const sx of [-0.17, 0.17]) pts.push([sx, 0, -0.08], [sx, 0, 0.08], [sx, 0.06, -0.07], [sx, 0.06, 0.07], [sx, 0.095, 0]);
  add(l, hull(pts), SHADE, { y: 0.25, shadow: false });
  lit(l, box(0.3, 0.012, 0.13), WARM, { y: 0.245 });
  l.add(halo(WARM, 0.55, { y: 0.2, opacity: 0.35 }));
  l.position.set(x, y, z);
  l.rotation.y = ry;
  g.add(l);
  return l;
}

// a row of upright books along x from x0, their feet at y, spines toward +z
function bookRow(g, rng, x0, len, y, z, { h = 0.26, d = 0.2, colors = [0x6a2a22, NAVY, 0x2f4a36, 0x5a3a20, 0x7a6a4a] } = {}) {
  let x = x0;
  while (x < x0 + len - 0.03) {
    const w = 0.035 + rng() * 0.04;
    const hh = h * (0.8 + rng() * 0.2);
    add(g, box(w, hh, d), colors[Math.floor(rng() * colors.length)], { x: x + w / 2, y: y + hh / 2, z, shadow: false });
    x += w + 0.004;
  }
}

// a plain chair: seat at `seat`, its back toward −z (the sitter looks +z), turned ry about its own middle
function chairAt(g, x, y, z, { seat = 0.36, color = OAK, back = 0.55, cushion = null, ry = 0 } = {}) {
  const c = new THREE.Group();
  add(c, box(0.42, 0.05, 0.42), color, { y: seat });
  if (cushion) add(c, box(0.38, 0.03, 0.38), cushion, { y: seat + 0.04, shadow: false });
  for (const sx of [-0.18, 0.18]) for (const sz of [-0.18, 0.18]) add(c, box(0.04, seat, 0.04), tone(color, 0.85), { x: sx, y: seat / 2, z: sz, shadow: false });
  add(c, box(0.42, back, 0.05), color, { y: seat + back / 2, z: -0.19 });
  c.position.set(x, y, z);
  c.rotation.y = ry;
  g.add(c);
  return c;
}

// a gavel lying on its round sound block
function gavel(g, x, y, z, ry = 0.4) {
  add(g, cyl(0.07, 0.075, 0.03, 12), OAK_DARK, { x, y: y + 0.015, z });
  const h = new THREE.Group();
  add(h, cyl(0.035, 0.035, 0.13, 8), OAK_LIGHT, { rz: HALF });
  add(h, cyl(0.012, 0.012, 0.24, 5), OAK_LIGHT, { z: 0.12, rx: HALF });
  h.position.set(x + 0.02, y + 0.065, z - 0.02);
  h.rotation.y = ry;
  g.add(h);
}

// a stone plinth with a top slab: what most exhibits stand on (its top at 0.95)
function plinth(g, { color = 0xbab8b2, w = 0.62 } = {}) {
  add(g, box(w + 0.08, 0.08, w + 0.04), tone(color, 0.8), { y: 0.04 });
  add(g, box(w - 0.06, 0.8, w - 0.1), color, { y: 0.48 });
  add(g, box(w + 0.06, 0.07, w + 0.02), tone(color, 0.85), { y: 0.915 });
  return 0.95;
}
// a glass dome over something small on a plinth
function dome(g, y, r = 0.2) {
  const m = new THREE.MeshBasicMaterial({ color: 0xd8ecf0, transparent: true, opacity: 0.22, depthWrite: false });
  m.userData.own = true;
  const d = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 6, 0, Math.PI * 2, 0, HALF), m);
  d.position.y = y;
  g.add(d);
  add(g, cyl(r + 0.03, r + 0.03, 0.03, 12), OAK_DARK, { y: y + 0.015 });
}

// A wall of shelving along x (len long, h high, d deep), its back at z = −d/2, and the books on it: `kind`
// 'reporters' (the case reporters: tan volumes, their red and black labels in two bands that run the whole row,
// as a set's do) or 'statutes' (the code books, navy and maroon) or 'boxes' (deed boxes).
export function shelving(rng, { len = 2.2, h = 3.4, d = 0.42, rows = 6, kind = 'reporters', color = OAK } = {}) {
  const g = new THREE.Group();
  add(g, box(len, h, 0.04), tone(color, 0.75), { y: h / 2, z: -d / 2 + 0.02 });
  for (const sx of [-1, 1]) add(g, box(0.05, h, d), color, { x: (sx * (len - 0.05)) / 2, y: h / 2 });
  add(g, box(len + 0.08, 0.08, d + 0.05), tone(color, 0.9), { y: h + 0.04 });
  const pitch = (h - 0.12) / rows;
  for (let r = 0; r < rows; r++) {
    const y = 0.08 + r * pitch;
    add(g, box(len - 0.1, 0.03, d - 0.02), tone(color, 1.08), { y, shadow: false });
    const vh = pitch * 0.78;
    if (kind === 'reporters') {
      let x = -len / 2 + 0.07;
      let k = 0;
      while (x < len / 2 - 0.12) {
        const w = 0.07 + rng() * 0.015;
        add(g, box(w - 0.006, vh, d * 0.75), tone(BUCKRAM, (k++ % 2 ? 0.94 : 1.02) + rng() * 0.04), { x: x + w / 2, y: y + 0.015 + vh / 2, z: 0.01, shadow: false });
        x += w;
      }
      if (rng() < 0.2) x -= 0.2; // a gap where a volume is out on a table
      const run = x - (-len / 2 + 0.07);
      add(g, box(run, 0.035, 0.005), LABEL_RED, { x: -len / 2 + 0.07 + run / 2, y: y + 0.015 + vh * 0.78, z: d * 0.375 + 0.012, shadow: false });
      add(g, box(run, 0.03, 0.005), LABEL_BLACK, { x: -len / 2 + 0.07 + run / 2, y: y + 0.015 + vh * 0.64, z: d * 0.375 + 0.012, shadow: false });
    } else if (kind === 'statutes') {
      bookRow(g, rng, -len / 2 + 0.07, len - 0.16, y + 0.015, 0, { h: vh, d: d * 0.7, colors: [NAVY, 0x6a2430, 0x2a3a5a, 0x5a1e28] });
    } else {
      for (let x = -len / 2 + 0.2; x < len / 2 - 0.15; x += 0.36) {
        add(g, box(0.32, vh * 0.7, d * 0.8), rng() < 0.5 ? 0x8a6a4a : 0x6e5438, { x, y: y + 0.015 + vh * 0.35, shadow: false });
        add(g, box(0.1, 0.06, 0.005), PAPER, { x, y: y + 0.015 + vh * 0.45, z: d * 0.4 + 0.003, shadow: false });
      }
    }
  }
  return g;
}

// a low run of the same under a window: two rows, its top a sill for a lamp
function lowShelving(rng, len, kind = 'reporters') {
  return shelving(rng, { len, h: 0.95, rows: 2, kind });
}

// a slate (a computer, here) standing on a desk: its foot at y, its face toward +z, its text lit
function slate(g, rng, x, y, z, { w = 0.5, h = 0.34 } = {}) {
  add(g, box(0.06, 0.12, 0.1), IRON, { x, y: y + 0.06, z: z - 0.06 });
  add(g, box(w + 0.04, h + 0.04, 0.035), 0x22262a, { x, y: y + 0.14 + h / 2, z: z - 0.02, rx: -0.1 });
  lit(g, box(w, h, 0.01), tone(SLATE_GLOW, 0.7), { x, y: y + 0.14 + h / 2, z: z, rx: -0.1 });
  for (let k = 0; k < 6; k++) {
    const len = w * (0.3 + rng() * 0.55);
    add(g, box(len, 0.014, 0.005), 0x3a4a5a, { x: x - w / 2 + 0.04 + len / 2, y: y + 0.14 + h - 0.05 - k * 0.045, z: z + 0.012, rx: -0.1, shadow: false });
  }
  add(g, box(w * 0.9, 0.02, 0.16), 0x2a2e32, { x, y: y + 0.01, z: z + 0.2 });
}

// ======================================================================================
// THE MOOT COURT
// ======================================================================================

// the judge's bench on its dais: built along x (which is laid along v), its front toward +z (the room)
function judgesBench(rng) {
  const g = new THREE.Group();
  add(g, box(3.3, 0.35, 1.3), OAK_DARK, { y: 0.175 }); // the dais
  add(g, box(3.4, 0.05, 1.36), tone(OAK_DARK, 0.85), { y: 0.36, shadow: false });
  add(g, box(3.2, 1.2, 0.14), OAK, { y: 0.95, z: 0.5 }); // the front, panelled
  for (const x of [-1.2, -0.4, 0.4, 1.2]) {
    add(g, box(0.64, 0.82, 0.03), OAK_LIGHT, { x, y: 0.98, z: 0.585, shadow: false });
    add(g, box(0.5, 0.66, 0.02), tone(OAK, 1.05), { x, y: 0.98, z: 0.6, shadow: false });
  }
  for (const sx of [-1, 1]) add(g, box(0.12, 1.24, 0.9), OAK, { x: sx * 1.6, y: 0.97, z: 0.12 }); // its ends
  add(g, box(3.4, 0.07, 0.66), OAK_DARK, { y: 1.585, z: 0.3 }); // the desk top
  add(g, box(3.0, 0.02, 0.45), LEATHER, { y: 1.63, z: 0.25, shadow: false });
  gavel(g, 0.7, 1.64, 0.32);
  add(g, box(0.36, 0.06, 0.26), PAPER, { x: -0.3, y: 1.66, z: 0.24, ry: 0.1, shadow: false }); // the file
  add(g, box(0.32, 0.02, 0.24), 0xd0c8b0, { x: -0.3, y: 1.7, z: 0.24, ry: 0.06, shadow: false });
  add(g, box(0.5, 0.1, 0.05), BRASS, { x: 0.1, y: 1.68, z: 0.56, rx: -0.4 }); // the nameplate
  // the judge's high-backed chair
  add(g, box(0.62, 0.08, 0.55), 0x3a2418, { y: 0.35 + 0.48, z: -0.3 });
  for (const sx of [-0.27, 0.27]) add(g, box(0.06, 0.48, 0.06), OAK_DARK, { x: sx, y: 0.35 + 0.24, z: -0.3, shadow: false });
  add(g, box(0.66, 1.55, 0.1), 0x3a2418, { y: 0.35 + 1.15, z: -0.58 });
  add(g, box(0.72, 0.1, 0.12), OAK_DARK, { y: 0.35 + 1.95, z: -0.58 });
  // the carved seal on the wall behind: an oak panel, a gilt ring, the scales on a field of navy
  add(g, box(2.0, 2.0, 0.06), OAK_DARK, { y: 3.05, z: -0.6 });
  add(g, box(1.8, 1.8, 0.03), OAK, { y: 3.05, z: -0.57, shadow: false });
  add(g, cyl(0.72, 0.72, 0.05, 20), GILT, { y: 3.05, z: -0.55, rx: HALF, shadow: false });
  add(g, cyl(0.58, 0.58, 0.05, 20), NAVY, { y: 3.05, z: -0.53, rx: HALF, shadow: false });
  add(g, box(0.05, 0.62, 0.02), GILT, { y: 3.0, z: -0.5, shadow: false }); // the scales' post
  add(g, box(0.62, 0.04, 0.02), GILT, { y: 3.28, z: -0.5, shadow: false }); // its beam
  for (const sx of [-0.27, 0.27]) {
    add(g, box(0.18, 0.03, 0.02), GILT, { x: sx, y: 3.08, z: -0.5, shadow: false });
    add(g, box(0.015, 0.2, 0.015), GILT, { x: sx, y: 3.18, z: -0.5, shadow: false });
  }
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(g, ball(0.035, 5, 3), GILT, { x: Math.cos(a) * 0.65, y: 3.05 + Math.sin(a) * 0.65, z: -0.5, shadow: false });
  }
  // two flags on their stands, either side
  const flags = [PURPLE, NAVY];
  [-1.75, 1.75].forEach((x, k) => {
    add(g, cyl(0.17, 0.2, 0.06, 8), BRASS, { x, y: 0.03, z: -0.25 });
    add(g, cyl(0.022, 0.022, 2.6, 5), OAK_LIGHT, { x, y: 1.3, z: -0.25 });
    add(g, ball(0.06, 6, 4), GILT, { x, y: 2.64, z: -0.25 });
    add(g, box(0.05, 1.2, 0.5), flags[k], { x, y: 1.85, z: -0.02, rx: 0.05 });
    add(g, box(0.06, 0.08, 0.52), GILT, { x, y: 1.26, z: -0.02, shadow: false });
  });
  return g;
}

// the witness stand: a raised box with a panelled front and one open side, a chair within
function witnessStand() {
  const g = new THREE.Group();
  add(g, box(1.36, 0.3, 1.36), OAK_DARK, { y: 0.15 });
  add(g, box(1.36, 1.05, 0.08), OAK, { y: 0.3 + 0.52, z: 0.64 }); // its front
  add(g, box(1.0, 0.7, 0.02), OAK_LIGHT, { y: 0.84, z: 0.69, shadow: false });
  add(g, box(1.42, 0.05, 0.16), OAK_DARK, { y: 1.37, z: 0.62 }); // the rail
  add(g, box(0.08, 1.05, 1.3), OAK, { x: -0.64, y: 0.82 }); // the bench's side
  add(g, box(0.08, 1.05, 0.5), OAK, { x: 0.64, y: 0.82, z: 0.4 }); // the open side's short panel
  chairAt(g, 0, 0.3, -0.2, { seat: 0.45, color: OAK_DARK, back: 0.6 });
  add(g, cyl(0.03, 0.025, 0.1, 6), 0xd8ecf0, { x: 0.4, y: 1.45, z: 0.6, shadow: false }); // his water
  add(g, box(0.16, 0.04, 0.22), 0x2a1a14, { x: -0.3, y: 1.42, z: 0.6, shadow: false }); // the book he swore on
  return g;
}

// the jury box: two rows of six (the back row raised), a panelled front; built along x, front toward +z
function juryBox() {
  const g = new THREE.Group();
  add(g, box(3.2, 0.04, 1.9), OAK_DARK, { y: 0.02, shadow: false });
  add(g, box(3.2, 0.25, 0.85), OAK_DARK, { y: 0.125, z: -0.52 }); // the back row's riser
  add(g, box(3.24, 0.95, 0.08), OAK, { y: 0.475, z: 0.92 }); // its front
  for (let k = 0; k < 5; k++) add(g, box(0.5, 0.6, 0.02), OAK_LIGHT, { x: -1.28 + k * 0.64, y: 0.5, z: 0.965, shadow: false });
  add(g, box(3.3, 0.05, 0.14), OAK_DARK, { y: 0.97, z: 0.9 });
  for (const sx of [-1, 1]) add(g, box(0.08, 0.95, 1.9), OAK, { x: sx * 1.6, y: 0.475 });
  for (let k = 0; k < 6; k++) {
    const x = -1.35 + k * 0.54;
    chairAt(g, x, 0, 0.25, { seat: 0.36, color: OAK, back: 0.5, cushion: 0x4a2430 });
    chairAt(g, x, 0.25, -0.52, { seat: 0.36, color: OAK, back: 0.5, cushion: 0x4a2430 });
  }
  return g;
}

// a counsel table, a chair behind it (its sitter faces +z), papers, a pad, a box of files
function counselTable(rng, side) {
  const g = new THREE.Group();
  add(g, box(1.2, 0.05, 0.62), OAK, { y: 0.76 });
  for (const sx of [-0.55, 0.55]) add(g, box(0.06, 0.74, 0.55), OAK_DARK, { x: sx, y: 0.37, shadow: false });
  add(g, box(1.1, 0.4, 0.03), OAK_DARK, { y: 0.55, z: 0.28, shadow: false }); // the modesty panel
  add(g, box(0.22, 0.01, 0.3), 0xf2e27a, { x: -0.3, y: 0.79, z: -0.05, ry: 0.15, shadow: false }); // a yellow pad
  add(g, box(0.3, 0.05, 0.22), PAPER, { x: 0.15, y: 0.81, z: 0.0, ry: -0.1, shadow: false });
  add(g, box(0.3, 0.22, 0.38), side ? 0x7a5a3a : 0x5a6a7a, { x: 0.42, y: 0.9, z: 0.05 }); // the file box
  add(g, cyl(0.04, 0.035, 0.18, 8), 0xd8ecf0, { x: -0.48, y: 0.87, z: 0.15, shadow: false }); // the water jug
  chairAt(g, 0, 0, -0.55, { seat: 0.29, color: OAK_DARK, back: 0.55, cushion: LEATHER });
  return g;
}

// the bar: the low oak railing between the public and the well of the court, along x
function barRail(len) {
  const g = new THREE.Group();
  add(g, box(len, 0.08, 0.14), OAK_DARK, { y: 1.0 });
  add(g, box(len, 0.08, 0.1), OAK_DARK, { y: 0.06 });
  for (let x = -len / 2 + 0.06; x <= len / 2 - 0.05; x += 0.16) add(g, cyl(0.03, 0.035, 0.9, 6), OAK_LIGHT, { x, y: 0.53, shadow: false });
  for (const sx of [-1, 1]) {
    add(g, box(0.14, 1.12, 0.14), OAK, { x: (sx * (len - 0.14)) / 2, y: 0.56 });
    add(g, ball(0.07, 6, 4), BRASS, { x: (sx * (len - 0.14)) / 2, y: 1.18 });
  }
  return g;
}

// a stenotype on its tripod: a short keyboard and a slip of paper rising out of it
function stenotype(g, x, y, z) {
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    add(g, box(0.02, 0.62, 0.02), IRON, { x: x + Math.cos(a) * 0.1, y: y + 0.3, z: z + Math.sin(a) * 0.1, rx: Math.sin(a) * 0.15, rz: -Math.cos(a) * 0.15, shadow: false });
  }
  add(g, box(0.24, 0.07, 0.2), 0x2a2e32, { x, y: y + 0.65, z, rx: -0.2 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) add(g, box(0.025, 0.015, 0.03), 0xd8d4c8, { x: x - 0.08 + k * 0.032, y: y + 0.695, z: z + 0.04 - r * 0.045, rx: -0.2, shadow: false });
  add(g, box(0.07, 0.12, 0.004), PAPER, { x, y: y + 0.74, z: z - 0.09, rx: -0.3, shadow: false });
}

// a small bronze Justice, blindfolded, the scales up and the sword down — the figure on the plaza, at a hand's size
export function justiceFigure(g, { s = 1, color = BRONZE, x = 0, y = 0, z = 0, scales = true } = {}) {
  const f = new THREE.Group();
  const robe = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    robe.push([Math.cos(a) * 0.34, 0, Math.sin(a) * 0.3], [Math.cos(a) * 0.17, 1.15, Math.sin(a) * 0.13]);
  }
  add(f, hull(robe), color);
  add(f, hull([[-0.2, 1.1, -0.12], [0.2, 1.1, -0.12], [-0.2, 1.1, 0.12], [0.2, 1.1, 0.12], [-0.13, 1.55, -0.08], [0.13, 1.55, -0.08], [-0.13, 1.55, 0.08], [0.13, 1.55, 0.08]]), color); // the bodice
  add(f, cyl(0.045, 0.05, 0.1, 6), color, { y: 1.6 });
  add(f, ball(0.11, 8, 6), color, { y: 1.74 });
  add(f, box(0.23, 0.045, 0.2), tone(color, 1.25), { y: 1.75, z: 0.01 }); // the blindfold
  add(f, hull([[-0.11, 1.7, -0.1], [0.11, 1.7, -0.1], [0, 1.66, -0.2], [0, 1.85, -0.08]]), color); // her hair, gathered
  // the right arm up, holding the scales (they hang from the hand); the left down, holding the sword
  add(f, box(0.07, 0.55, 0.07), color, { x: 0.26, y: 1.72, z: 0.05, rz: -0.5 });
  add(f, box(0.06, 0.06, 0.06), color, { x: 0.39, y: 1.97, z: 0.05 });
  if (scales) {
    add(f, box(0.46, 0.02, 0.02), color, { x: 0.39, y: 2.02, z: 0.05 });
    for (const sx of [-0.21, 0.21]) {
      add(f, box(0.008, 0.2, 0.008), color, { x: 0.39 + sx, y: 1.91, z: 0.05, shadow: false });
      add(f, cyl(0.07, 0.04, 0.03, 8), color, { x: 0.39 + sx, y: 1.8, z: 0.05 });
    }
  }
  add(f, box(0.07, 0.6, 0.07), color, { x: -0.23, y: 1.3, z: 0.04, rz: 0.15 });
  add(f, box(0.035, 0.85, 0.012), tone(color, 1.3), { x: -0.32, y: 0.62, z: 0.06 }); // the blade, point down
  add(f, box(0.16, 0.03, 0.03), color, { x: -0.31, y: 1.06, z: 0.06 }); // its guard
  f.scale.setScalar(s);
  f.position.set(x, y, z);
  g.add(f);
  return f;
}

export function mootCourt(R, rng) {
  // --- station 0, the bench: the judge's bench on its dais against the far wall, under the seal ---
  R.station(0).clear();
  R.add(judgesBench(rng), 12.1, 5.0, 0, 'board');
  solid(R, 12.1, 5.0, { hu: 0.65, hv: 1.65 }, 1.7);
  moveStation(R, 0, { stand: { u: 10.55, v: 5.0 }, table: { u: 12.1, v: 5.0 }, top: 1.6, keeper: { u: 12.45, v: 2.6 }, teacher: { u: 10.35, v: 3.95 } });
  // a student sits as the judge today, in a black robe
  R.person('student', 12.42, 5.0, 'board', {
    seat: 0.5, y: R.y + 0.35, look: ROBED_MAN, id: 'student:zamudio:judge', name: 'Tobias', title: 'a student, judging today',
    lines: ['I’m the judge for today’s practice trial. Mostly I listen, and rule when someone objects: “Sustained” or “Overruled.”', 'A judge decides what the law is. The jury decides what happened. Today that split is the whole lesson.'],
  });

  // --- station 1, the witness stand, beside the bench toward the back ---
  R.station(1).clear();
  R.add(witnessStand(), 12.0, 7.95, 0, 'board');
  solid(R, 12.0, 7.95, { hu: 0.72, hv: 0.7 }, 1.45);
  moveStation(R, 1, { stand: { u: 10.5, v: 7.95 }, table: { u: 12.0, v: 7.95 }, top: 1.4, keeper: { u: 12.2, v: 7.95 }, teacher: { u: 10.25, v: 6.85 } });

  // --- station 2, the jury box: two rows of six along the front wall, facing into the well ---
  R.station(2).clear();
  R.add(juryBox(), 8.6, 1.22, 0, 'back');
  solid(R, 8.6, 1.22, { hu: 1.64, hv: 0.98 }, 1.2);
  moveStation(R, 2, { stand: { u: 8.6, v: 2.95 }, table: { u: 8.6, v: 1.22 }, top: 1.0, keeper: { u: 7.45, v: 2.75 }, teacher: { u: 9.9, v: 3.05 } });
  // two jurors in the front row, one in the back
  for (const [x, back, woman] of [[-0.81, false, true], [0.27, false, false], [-0.27, true, false]]) {
    R.person('visitor', 8.6 + x, back ? 0.7 : 1.47, 'back', { seat: 0.36, y: R.y + (back ? 0.25 : 0), woman });
  }

  // --- the clerk's desk beside the bench, nearer the door: her ledger, her stamp, her slate ---
  const clerk = new THREE.Group();
  add(clerk, box(1.1, 0.05, 0.62), OAK, { y: 1.0 });
  add(clerk, box(1.06, 0.98, 0.56), OAK_DARK, { y: 0.49, z: 0.02 });
  add(clerk, box(0.36, 0.04, 0.26), 0x6a2a22, { x: -0.25, y: 1.045, z: 0.05, shadow: false }); // the docket
  add(clerk, box(0.06, 0.1, 0.06), IRON, { x: 0.12, y: 1.07, z: 0.15 }); // the date stamp
  add(clerk, box(0.1, 0.02, 0.07), 0x3a2a6a, { x: 0.25, y: 1.035, z: 0.15, shadow: false }); // its pad
  slate(clerk, rng, 0.25, 1.025, -0.1, { w: 0.4, h: 0.26 });
  R.add(clerk, 11.9, 2.55, 0, 'board');
  solid(R, 11.9, 2.55, { hu: 0.33, hv: 0.57 }, 1.4);

  // --- the counsel tables, a lectern between them and the bench ---
  for (const [v, side] of [[4.25, 0], [6.55, 1]]) {
    R.add(counselTable(rng, side), 8.95, v, 0, 'far');
    solid(R, 8.95, v, { hu: 0.33, hv: 0.62 }, 0.95);
  }
  R.person('student', 8.4, 4.25, 'far', { seat: 0.29, woman: true, id: 'student:zamudio:plaintiff', name: 'Imani', title: 'a student, for the plaintiff', lines: ['I represent the plaintiff today. I have to prove my case is more likely true than not — just tipping the scale.', 'Leading questions are fine on cross-examination. On direct, I have to let my witness tell it in his own words.'] });
  R.person('student', 8.4, 6.55, 'far', { seat: 0.29, id: 'student:zamudio:defense', name: 'Ravi', title: 'a student, for the defense', lines: ['I’m defending. In a practice trial you lose points for arguing with the judge, so I say “Thank you, Your Honor” a lot.', 'My closing argument is four minutes. I wrote it on one card. If I can’t say it short, I don’t understand it yet.'] });
  R.put(PR.lectern({ h: 1.12, color: OAK }), 9.95, 5.35, { turn: 'far' });
  solid(R, 9.95, 5.35, 0.26, 1.2);

  // --- the bar: the railing between the public's benches and the well, its gate in the middle ---
  for (const [v0, v1] of [[2.24, 4.4], [5.6, 9.74]]) {
    R.add(barRail(v1 - v0), 6.9, (v0 + v1) / 2, 0, 'board');
    solid(R, 6.9, (v0 + v1) / 2, { hu: 0.09, hv: (v1 - v0) / 2 }, 1.2);
  }

  // --- the court reporter at her machine by the witness stand ---
  const rep = new THREE.Group();
  stenotype(rep, 0, 0, 0.42);
  chairAt(rep, 0, 0, 0, { seat: 0.24, color: OAK_DARK, back: 0.5 });
  R.add(rep, 9.55, 9.0, 0, 'far');
  solid(R, 10.0, 9.0, 0.18, 0.9);
  R.person('assistant', 9.55, 9.0, 'far', { seat: 0.24, woman: true, chore: null, id: 'assistant:zamudio:reporter', name: 'Bea', title: 'the court reporter', lines: ['I take down every word said in court — on this, a stenotype. You press several keys at once, like a chord, and get a whole word.', 'Good court reporters write over two hundred words a minute. If you talk over each other, I will stop you.'] });

  // --- the catalogue's people: the clerk at her desk, the bailiff by the jury, the witness in his chair ---
  cast(R, {
    Odessa: { u: 12.45, v: 2.55, to: 'board', chore: 'tally' },
    Dutch: { u: 7.45, v: 2.75, to: { u: 8.6, v: 4.0 }, chore: 'oversee' },
    Walt: { u: 12.22, v: 7.95, to: 'board', seat: 0.45, y: R.y + 0.3 },
  });

  // --- two students in the gallery's desks, watching ---
  deskStudent(R, 2.6, 6.4, { woman: true });
  deskStudent(R, 5.4, 3.6);

  // --- the exhibits: a piece of the bar, a stenotype, a little bronze Justice ---
  {
    const g = new THREE.Group();
    g.add(barRail(1.0));
    add(g, box(0.36, 0.18, 0.02), BRASS, { y: 0.7, z: 0.08, shadow: false });
    showAt(R, 0, g, { hu: 0.52, hv: 0.2, h: 1.25 });
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x9e9a92 });
    add(g, box(0.34, 0.1, 0.26), 0x2a2e32, { y: top + 0.05, rx: -0.2 });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) add(g, box(0.03, 0.015, 0.04), 0xd8d4c8, { x: -0.1 + k * 0.033, y: top + 0.1, z: 0.05 - r * 0.06, rx: -0.2, shadow: false });
    add(g, box(0.1, 0.24, 0.004), PAPER, { y: top + 0.22, z: -0.12, rx: -0.3, shadow: false });
    showAt(R, 1, g);
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x3a3634 });
    justiceFigure(g, { s: 0.42, y: top });
    showAt(R, 2, g, { h: 1.9 });
  }
}

// ======================================================================================
// THE JUDGE'S CHAMBERS
// ======================================================================================

function judgesDesk(rng) {
  const g = new THREE.Group();
  add(g, box(1.9, 0.06, 0.95), OAK_DARK, { y: 0.76 });
  add(g, box(1.7, 0.02, 0.75), LEATHER, { y: 0.795, shadow: false });
  for (const sx of [-1, 1]) add(g, box(0.5, 0.73, 0.88), OAK, { x: sx * 0.68, y: 0.365 }); // the pedestals
  add(g, box(0.9, 0.5, 0.04), OAK, { y: 0.48, z: 0.44, shadow: false });
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) add(g, box(0.06, 0.03, 0.02), BRASS, { x: sx * 0.68, y: 0.15 + k * 0.22, z: 0.45, shadow: false });
  gavel(g, 0.55, 0.8, 0.15, -0.5);
  add(g, box(0.1, 0.015, 0.14), NAVY, { x: 0.25, y: 0.81, z: 0.22, ry: 0.3, shadow: false }); // the pocket constitution
  add(g, box(0.45, 0.09, 0.05), BRASS, { y: 0.84, z: 0.4, rx: -0.4 }); // the nameplate
  bankerLamp(g, -0.6, 0.8, -0.2, 0);
  for (let k = 0; k < 3; k++) add(g, box(0.3, 0.04, 0.24), k % 2 ? 0xd8c8a0 : 0xa8b4c0, { x: -0.15, y: 0.82 + k * 0.04, z: -0.15, ry: (rng() - 0.5) * 0.3, shadow: false });
  // his chair, leather, high in the back
  add(g, box(0.62, 0.12, 0.5), 0x5a2a1e, { y: 0.48, z: -0.66 });
  add(g, box(0.64, 0.95, 0.1), 0x5a2a1e, { y: 0.98, z: -0.86 });
  for (const sx of [-0.32, 0.32]) add(g, box(0.08, 0.3, 0.44), 0x4a2218, { x: sx, y: 0.68, z: -0.66, shadow: false });
  add(g, cyl(0.04, 0.04, 0.4, 6), IRON, { y: 0.22, z: -0.66 });
  add(g, cyl(0.26, 0.26, 0.04, 5), IRON, { y: 0.03, z: -0.66 });
  return g;
}
function armchair(color = 0x6a2a24) {
  const g = new THREE.Group();
  add(g, box(0.7, 0.4, 0.66), color, { y: 0.2 });
  add(g, box(0.7, 0.62, 0.16), tone(color, 0.9), { y: 0.7, z: -0.27 });
  for (const sx of [-1, 1]) add(g, box(0.12, 0.26, 0.62), tone(color, 0.9), { x: sx * 0.32, y: 0.52 });
  return g;
}
function robeStand() {
  const g = new THREE.Group();
  add(g, cyl(0.2, 0.22, 0.04, 8), OAK_DARK, { y: 0.02 });
  add(g, cyl(0.03, 0.03, 1.75, 6), OAK_DARK, { y: 0.9 });
  add(g, box(0.5, 0.04, 0.04), OAK_DARK, { y: 1.68 });
  // the robe on its hanger: shoulders to the hem, full sleeves
  add(g, hull([[-0.26, 1.66, -0.08], [0.26, 1.66, -0.08], [-0.26, 1.66, 0.08], [0.26, 1.66, 0.08], [-0.34, 0.35, -0.16], [0.34, 0.35, -0.16], [-0.34, 0.35, 0.16], [0.34, 0.35, 0.16]]), ROBE);
  for (const sx of [-1, 1]) add(g, hull([[sx * 0.24, 1.62, -0.08], [sx * 0.24, 1.62, 0.08], [sx * 0.42, 0.95, -0.14], [sx * 0.42, 0.95, 0.14], [sx * 0.3, 0.95, 0]]), ROBE);
  return g;
}

export function chambers(R, rng) {
  // the demonstration table: the bar-exam student's practice — question books, flash cards, a timer
  {
    const d = new THREE.Group();
    add(d, box(0.24, 0.05, 0.32), 0x8a2a22, { x: 0.05, y: 0.025, z: -0.4 });
    add(d, box(0.22, 0.04, 0.3), 0x22304c, { x: 0.05, y: 0.07, z: -0.38, ry: 0.1 });
    for (let k = 0; k < 6; k++) add(d, box(0.1, 0.004, 0.07), PAPER, { x: -0.15 + (k % 3) * 0.12, y: 0.005 + k * 0.003, z: 0.1 + Math.floor(k / 3) * 0.1, ry: rng() - 0.5, shadow: false });
    add(d, cyl(0.04, 0.04, 0.05, 10), 0xd04a3a, { x: 0.18, y: 0.025, z: 0.4 }); // the timer
    add(d, box(0.3, 0.01, 0.22), PAPER, { x: -0.1, y: 0.005, z: 0.42, shadow: false });
    const st = R.station(0);
    R.add(d, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
  }

  // station 1, the judge's desk: against the far wall between its windows, his chair behind it
  R.station(1).clear();
  R.add(judgesDesk(rng), 11.8, 4.85, 0, 'board');
  solid(R, 11.8, 4.85, { hu: 0.5, hv: 0.97 }, 1.0);
  solid(R, 12.55, 4.85, 0.32, 1.4); // the chair
  moveStation(R, 1, { stand: { u: 10.6, v: 4.85 }, table: { u: 11.8, v: 4.85 }, top: 0.8, teacher: { u: 10.3, v: 3.55 } });

  // a visitor's armchair at the desk's back corner, a small table and a glass of water by it
  R.add(armchair(), 10.4, 6.6, 0, { u: 11.8, v: 5.6 });
  solid(R, 10.4, 6.6, 0.4, 0.9);

  // the statutes along the far wall: shelving either side of the windows, the code books on it
  R.add(shelving(rng, { len: 2.1, h: 3.2, kind: 'statutes', rows: 6 }), 12.5, 1.45, 0, 'board');
  solid(R, 12.5, 1.45, { hu: 0.24, hv: 1.06 }, 3.3);
  R.add(shelving(rng, { len: 2.1, h: 3.2, kind: 'statutes', rows: 6 }), 12.5, 8.55, 0, 'board');
  solid(R, 12.5, 8.55, { hu: 0.24, hv: 1.06 }, 3.3);
  // his robe on its stand by the desk
  R.add(robeStand(), 12.3, 6.75, 0, 'board');
  solid(R, 12.3, 6.75, 0.3, 1.8);
  // a rug under it all
  R.add(PR.rug({ w: 3.0, d: 2.4, color: 0x5a2a30 }), 11.0, 4.85, 0, 'board');
  // a framed certificate over the door's side of the front wall, between the windows
  {
    const f = new THREE.Group();
    add(f, box(0.9, 0.7, 0.05), OAK_DARK);
    add(f, box(0.76, 0.56, 0.01), PARCHMENT, { z: 0.03, shadow: false });
    add(f, cyl(0.06, 0.06, 0.01, 10), 0x9a2a22, { x: 0.22, y: -0.15, z: 0.04, rx: HALF, shadow: false });
    R.add(f, 6.75, 0.32, 2.0, 'back');
  }

  // Noor at the demonstration table, drilling questions on the clock
  cast(R, { Noor: { u: 1.45, v: 2.75, to: { u: 1.45, v: 1.55 }, chore: 'tally' } });
  deskStudent(R, 4.0, 6.4);
  deskStudent(R, 2.6, 3.6, { woman: true });

  // exhibits: the Constitution under glass, a gavel on its block, the Miranda card on a stand
  {
    const g = new THREE.Group();
    add(g, box(0.9, 0.85, 0.6), OAK, { y: 0.425 });
    add(g, box(0.92, 0.05, 0.62), OAK_DARK, { y: 0.87, rx: 0.25 });
    add(g, box(0.72, 0.02, 0.48), PARCHMENT, { y: 0.9, z: 0.0, rx: 0.25, shadow: false });
    for (let k = 0; k < 6; k++) add(g, box(0.52 - (k % 3) * 0.08, 0.004, 0.012), 0x5a4a30, { x: -0.04, y: 0.915 - k * 0.012, z: -0.12 + k * 0.05, rx: 0.25, shadow: false });
    add(g, box(0.3, 0.005, 0.05), 0x2a1e14, { x: -0.1, y: 0.925, z: -0.18, rx: 0.25, shadow: false }); // "We the People"
    const m = new THREE.MeshBasicMaterial({ color: 0xd8ecf0, transparent: true, opacity: 0.2, depthWrite: false });
    m.userData.own = true;
    const lid = new THREE.Mesh(box(0.8, 0.12, 0.56), m);
    lid.position.set(0, 0.96, 0);
    lid.rotation.x = 0.25;
    g.add(lid);
    showAt(R, 0, g, { hu: 0.48, hv: 0.32, h: 1.1 });
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x6a5a4a });
    gavel(g, 0, top, 0, 0.6);
    add(g, box(0.3, 0.06, 0.05), BRASS, { y: 0.6, z: 0.27, shadow: false });
    showAt(R, 1, g);
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x8a8680 });
    add(g, box(0.04, 0.16, 0.12), OAK_DARK, { y: top + 0.08, z: -0.04, rx: -0.3 });
    add(g, box(0.22, 0.14, 0.006), PAPER, { y: top + 0.12, z: 0.02, rx: -0.3, shadow: false }); // the card
    for (let k = 0; k < 5; k++) add(g, box(0.17, 0.006, 0.004), 0x3a3a3a, { y: top + 0.16 - k * 0.022, z: 0.03 - k * 0.006, rx: -0.3, shadow: false });
    dome(g, top, 0.2);
    showAt(R, 2, g);
  }
}

// ======================================================================================
// THE READING ROOM
// ======================================================================================

// green-shaded lamps and law books in every window of a Chancery room (the look's "a green-shaded lamp in each"):
// the back wall's windows (v = D), the front's (v = 0) and the far wall's (u = W) — but where `skip` says
function windowLamps(R, rng, { skip = [] } = {}) {
  const sill = 1.02;
  const put = (u, v, turn) => {
    if (skip.some(([su, sv]) => Math.abs(su - u) < 0.5 && Math.abs(sv - v) < 0.5)) return;
    const g = new THREE.Group();
    bankerLamp(g, 0.18, 0, 0, Math.PI);
    bookRow(g, rng, -0.55, 0.42, 0, 0, { h: 0.26, d: 0.2 });
    add(g, box(0.22, 0.1, 0.28), 0x6a2a22, { x: -0.25, y: 0.31, rz: 0.04, shadow: false }); // one lying on top
    R.add(g, u, v, sill, turn);
  };
  for (const u of [1.3, 3.9, 6.5, 9.1, 11.7]) put(u, R.D, 'front');
  for (const u of [5.1, 8.4]) put(u, 0, 'back');
}

export function readingRoom(R, rng) {
  const W = R.W;
  // the far wall: the case reporters floor to ceiling between the windows, low runs under them
  for (const [v0, v1] of [[0.32, 2.58], [4.02, 5.98], [7.42, 9.68]]) {
    R.add(shelving(rng, { len: v1 - v0, h: 3.55, rows: 7 }), W - 0.48, (v0 + v1) / 2, 0, 'board');
  }
  for (const v of [3.3, 6.7]) {
    R.add(lowShelving(rng, 1.4), W - 0.48, v, 0, 'board');
    const g = new THREE.Group();
    bankerLamp(g, 0, 0, 0.02, 0);
    R.add(g, W - 0.45, v, 0.95, 'board');
  }
  solid(R, W - 0.48, 5.0, { hu: 0.24, hv: 4.7 }, 3.7);
  // the rolling ladder on its brass rail along the top
  {
    const g = new THREE.Group();
    add(g, box(9.3, 0.03, 0.03), BRASS, { y: 3.38 }); // the rail, laid along v
    R.add(g, W - 0.27, 5.0, 0, 'board');
    const l = new THREE.Group();
    const lean = 0.42;
    for (const sx of [-0.22, 0.22]) {
      add(l, box(0.05, 3.5, 0.06), OAK_LIGHT, { x: sx, y: 1.72, z: lean / 2, rx: -Math.atan2(lean, 3.4) });
      add(l, cyl(0.04, 0.04, 0.03, 8), IRON, { x: sx, y: 0.04, z: lean, rz: HALF, shadow: false });
    }
    for (let k = 1; k < 11; k++) {
      const y = k * 0.31;
      add(l, box(0.44, 0.03, 0.06), OAK_LIGHT, { y, z: lean * (1 - y / 3.4), shadow: false });
    }
    R.add(l, W - 0.8, 6.1, 0, 'board');
    solid(R, W - 0.68, 6.1, { hu: 0.3, hv: 0.28 }, 2.5);
  }
  // station 1, the case reporters: he stands before the middle run, a volume pulled out on the shelf's lip
  R.station(1).clear();
  moveStation(R, 1, { stand: { u: 11.3, v: 5.0 }, table: { u: W - 0.48, v: 5.0 }, top: 1.3, keeper: { u: 11.75, v: 3.85 }, teacher: { u: 10.6, v: 3.6 } });

  // station 2, the research slates: a counter along the back wall, three slates and their chairs
  R.station(2).clear();
  {
    const g = new THREE.Group();
    add(g, box(3.0, 0.05, 0.62), OAK, { y: 0.76 });
    add(g, box(2.96, 0.72, 0.5), OAK_DARK, { y: 0.37, z: -0.05 });
    for (const x of [-1.0, 0, 1.0]) slate(g, rng, x, 0.785, -0.05, { w: 0.52, h: 0.34 });
    bankerLamp(g, -1.38, 0.785, -0.15, 0);
    R.add(g, 10.35, 9.38, 0, 'front');
    solid(R, 10.35, 9.38, { hu: 1.5, hv: 0.34 }, 1.3);
    for (const u of [9.35, 10.35, 11.35]) R.add(PR.chair({ color: OAK_DARK }), u, 8.62, 0, 'back');
  }
  moveStation(R, 2, { stand: { u: 10.35, v: 8.1 }, table: { u: 10.35, v: 9.38 }, top: 0.8, keeper: { u: 11.35, v: 8.62 }, teacher: { u: 9.2, v: 7.75 } });

  // the long reading table under its green lamps, readers either side
  {
    const g = new THREE.Group();
    add(g, box(4.0, 0.07, 0.95), OAK, { y: 0.76 });
    for (const x of [-1.8, 1.8]) for (const z of [-0.36, 0.36]) add(g, box(0.09, 0.74, 0.09), OAK_DARK, { x, y: 0.37, z, shadow: false });
    add(g, box(3.6, 0.06, 0.06), OAK_DARK, { y: 0.15, shadow: false });
    for (const x of [-1.2, 0, 1.2]) bankerLamp(g, x, 0.795, 0, x === 0 ? 0 : Math.PI);
    add(g, box(0.3, 0.05, 0.42), BUCKRAM, { x: -0.6, y: 0.82, z: 0.2, ry: 0.2, shadow: false }); // a reporter, open
    add(g, box(0.56, 0.02, 0.38), PAPER, { x: 0.6, y: 0.81, z: -0.2, ry: -0.1, shadow: false });
    // the chairs face the table: those on its +z side turned about
    for (const x of [-1.5, -0.5, 0.5, 1.5]) for (const z of [-0.85, 0.85]) chairAt(g, x, 0, z, { seat: 0.29, color: OAK_DARK, back: 0.5, ry: z > 0 ? Math.PI : 0 });
    R.add(g, 8.6, 4.6, 0, 'board');
    solid(R, 8.6, 4.6, { hu: 0.5, hv: 2.05 }, 0.95);
  }
  R.person('student', 9.45, 3.1, 'board', { seat: 0.29, woman: true, id: 'student:szeto:reader' });
  R.person('student', 7.75, 5.1, 'far', { seat: 0.29, id: 'student:szeto:reader2', name: 'Callum', title: 'a student', lines: ['I’m briefing a case: the facts, the question, the answer the court gave and why. One page, no more.', 'Everyone’s first brief is too long. Professor Szeto hands it back until it fits on one side.'] });

  // the card catalogue by the front wall, a short bookcase behind the demonstration table
  {
    const g = new THREE.Group();
    add(g, box(1.0, 1.15, 0.5), OAK, { y: 0.575 });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
      add(g, box(0.2, 0.17, 0.02), OAK_LIGHT, { x: -0.36 + c * 0.24, y: 0.17 + r * 0.21, z: 0.26, shadow: false });
      add(g, box(0.05, 0.02, 0.02), BRASS, { x: -0.36 + c * 0.24, y: 0.17 + r * 0.21, z: 0.28, shadow: false });
    }
    R.add(g, 6.85, 0.55, 0, 'back');
    solid(R, 6.85, 0.55, { hu: 0.52, hv: 0.3 }, 1.2);
  }
  R.add(shelving(rng, { len: 1.6, h: 2.2, rows: 4, kind: 'statutes' }), 1.3, 0.47, 0, 'back');
  solid(R, 1.3, 0.47, { hu: 0.82, hv: 0.22 }, 2.3);
  // on the demonstration table: an open reporter and the Bluebook
  {
    const d = new THREE.Group();
    add(d, box(0.5, 0.04, 0.34), BUCKRAM, { y: 0.02 });
    add(d, box(0.46, 0.01, 0.3), PAPER, { y: 0.045, shadow: false });
    add(d, box(0.16, 0.03, 0.24), 0x2a5aa0, { y: 0.015, z: 0.45, ry: 0.2 });
    const st = R.station(0);
    R.add(d, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
  }
  windowLamps(R, rng, { skip: [[9.1, R.D], [11.7, R.D]] });

  cast(R, {
    Ezekiel: { u: 11.75, v: 3.85, to: 'far', chore: 'reach' },
    Marisol: { u: 11.35, v: 8.62, to: 'back', seat: 0.29 },
  });
  deskStudent(R, 4.0, 3.6);

  // exhibits: a run of the reports in a case, the Bluebook on a stand, a Bates stamp under glass
  {
    const g = new THREE.Group();
    add(g, box(1.0, 0.82, 0.62), OAK, { y: 0.41 });
    add(g, box(1.04, 0.05, 0.66), OAK_DARK, { y: 0.845 });
    for (let k = 0; k < 9; k++) {
      add(g, box(0.085, 0.34, 0.26), k % 2 ? 0x3a2a1e : 0x4a3424, { x: -0.36 + k * 0.09, y: 1.04, shadow: false });
      add(g, box(0.07, 0.03, 0.005), GILT, { x: -0.36 + k * 0.09, y: 1.12, z: 0.132, shadow: false });
    }
    showAt(R, 0, g, { hu: 0.52, hv: 0.33, h: 1.3 });
  }
  {
    const g = new THREE.Group();
    g.add(PR.lectern({ h: 1.05, color: OAK }));
    add(g, box(0.2, 0.05, 0.28), 0x2a5aa0, { y: 1.12, z: 0.02, rx: 0.3 });
    showAt(R, 1, g, { hu: 0.36, hv: 0.3, h: 1.3 });
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x8a7a6a });
    add(g, box(0.14, 0.1, 0.1), IRON, { y: top + 0.05 });
    add(g, box(0.05, 0.12, 0.05), 0x2a2a2a, { y: top + 0.16 });
    add(g, ball(0.045, 6, 4), 0x2a2a2a, { y: top + 0.24 });
    add(g, box(0.12, 0.004, 0.16), PAPER, { x: 0.16, y: top + 0.003, shadow: false });
    add(g, box(0.07, 0.004, 0.02), 0x2a2a6a, { x: 0.16, y: top + 0.006, z: 0.05, shadow: false }); // its number
    dome(g, top, 0.24);
    showAt(R, 2, g);
  }
}

// ======================================================================================
// THE DEED ROOM
// ======================================================================================

export function deedRoom(R, rng) {
  const W = R.W;
  // the demonstration table: a deed, its ribbon and red seal
  {
    const d = new THREE.Group();
    add(d, box(0.44, 0.01, 0.6), PARCHMENT, { y: 0.005, ry: 0.08 });
    add(d, box(0.46, 0.012, 0.04), 0x9a2a22, { y: 0.01, z: 0.18, ry: 0.08, shadow: false });
    add(d, cyl(0.05, 0.05, 0.015, 10), 0xa8261c, { x: 0.12, y: 0.015, z: 0.22, shadow: false });
    add(d, cyl(0.03, 0.03, 0.16, 6), PARCHMENT, { x: -0.2, y: 0.03, z: -0.45, rx: HALF });
    const st = R.station(0);
    R.add(d, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
  }
  // station 1, the signing table: the deed, a pen, the notary's journal, stamp and brass embosser
  R.station(1).clear();
  {
    const g = new THREE.Group();
    add(g, box(1.7, 0.06, 0.9), OAK, { y: 0.76 });
    for (const sx of [-0.78, 0.78]) for (const sz of [-0.38, 0.38]) add(g, box(0.07, 0.74, 0.07), OAK_DARK, { x: sx, y: 0.37, z: sz, shadow: false });
    add(g, box(0.3, 0.004, 0.42), PAPER, { x: -0.1, y: 0.795, z: 0.15, ry: 0.05, shadow: false }); // the deed
    add(g, box(0.008, 0.008, 0.14), 0x1a1a1a, { x: 0.1, y: 0.8, z: 0.2, ry: 0.5, shadow: false }); // the pen
    add(g, box(0.4, 0.03, 0.3), 0x3a2a4a, { x: 0.45, y: 0.81, z: -0.1 }); // the journal, open
    add(g, box(0.36, 0.01, 0.26), PAPER, { x: 0.45, y: 0.83, z: -0.1, shadow: false });
    add(g, box(0.07, 0.09, 0.07), 0x2a2a2a, { x: -0.5, y: 0.84, z: -0.2 }); // the stamp
    add(g, box(0.1, 0.02, 0.08), 0x2a2a6a, { x: -0.5, y: 0.8, z: -0.05, shadow: false });
    add(g, box(0.12, 0.08, 0.18), BRASS, { x: -0.65, y: 0.83, z: 0.15 }); // the embosser
    add(g, box(0.03, 0.03, 0.22), BRASS, { x: -0.65, y: 0.9, z: 0.08, rx: -0.4 });
    R.add(g, 11.5, 5.0, 0, 'board');
    solid(R, 11.5, 5.0, { hu: 0.47, hv: 0.88 }, 1.0);
  }
  moveStation(R, 1, { stand: { u: 10.35, v: 5.35 }, table: { u: 11.5, v: 5.0 }, top: 0.8, keeper: { u: 12.35, v: 5.0 }, teacher: { u: 10.1, v: 3.85 } });

  // deed boxes on the far wall's shelving, the plan chest under a window, the iron safe in the corner
  R.add(shelving(rng, { len: 2.1, h: 2.9, rows: 5, kind: 'boxes' }), 12.5, 1.45, 0, 'board');
  solid(R, 12.5, 1.45, { hu: 0.24, hv: 1.06 }, 3.0);
  {
    const g = new THREE.Group();
    add(g, box(1.3, 0.85, 0.7), OAK, { y: 0.425 });
    for (let k = 0; k < 4; k++) {
      add(g, box(1.24, 0.17, 0.02), OAK_LIGHT, { y: 0.12 + k * 0.2, z: 0.36, shadow: false });
      add(g, box(0.12, 0.03, 0.02), BRASS, { y: 0.12 + k * 0.2, z: 0.38, shadow: false });
    }
    bankerLamp(g, 0.35, 0.85, 0, 0);
    R.add(g, 12.35, 3.3, 0, 'board');
    solid(R, 12.35, 3.3, { hu: 0.37, hv: 0.67 }, 1.0);
  }
  {
    const g = new THREE.Group();
    add(g, box(0.95, 1.25, 0.8), 0x2e3234, { y: 0.625 });
    add(g, box(0.85, 1.1, 0.03), 0x3a3e40, { y: 0.63, z: 0.41 });
    add(g, cyl(0.12, 0.12, 0.04, 12), BRASS, { x: 0.05, y: 0.75, z: 0.44, rx: HALF });
    add(g, box(0.04, 0.22, 0.04), BRASS, { x: 0.3, y: 0.62, z: 0.44 });
    for (const sx of [-0.36, 0.36]) add(g, box(0.06, 0.1, 0.06), BRASS, { x: sx, y: 0.05, z: 0.3 });
    R.add(g, 12.25, 8.6, 0, 'board');
    solid(R, 12.25, 8.6, { hu: 0.42, hv: 0.5 }, 1.3);
  }
  // the survey plat, framed on the front wall: the lot's lines, its bearings, a north arrow
  {
    const f = new THREE.Group();
    add(f, box(1.6, 1.1, 0.05), OAK_DARK);
    add(f, box(1.46, 0.96, 0.01), PARCHMENT, { z: 0.03, shadow: false });
    const lot = [[-0.45, -0.3], [0.35, -0.35], [0.5, 0.25], [-0.3, 0.32]];
    for (let k = 0; k < 4; k++) {
      const [ax, ay] = lot[k];
      const [bx, by] = lot[(k + 1) % 4];
      add(f, box(Math.hypot(bx - ax, by - ay), 0.012, 0.005), 0x3a2a1a, { x: (ax + bx) / 2, y: (ay + by) / 2, z: 0.04, rz: Math.atan2(by - ay, bx - ax), shadow: false });
    }
    add(f, box(0.012, 0.18, 0.005), 0x8a2a22, { x: 0.58, y: 0.26, z: 0.04, shadow: false });
    add(f, hull([[0.55, 0.33, 0.04], [0.61, 0.33, 0.04], [0.58, 0.4, 0.04], [0.58, 0.36, 0.05]]), 0x8a2a22);
    R.add(f, 6.75, 0.32, 1.9, 'back');
  }
  windowLamps(R, rng);

  cast(R, { Rosalind: { u: 12.35, v: 5.0, to: 'board', chore: 'tally' } });
  R.person('visitor', 10.85, 6.2, { u: 11.5, v: 5.0 }, { id: 'visitor:vanterpool:signer', name: 'Gus', title: 'a man buying a house', lines: ['I’m signing for my first house. Twenty-two pages, and Rosalind made me show my ID before every one of them counted.', 'The deed gets recorded at the county office after this. That’s what tells the world the house is mine now.'] });
  deskStudent(R, 5.4, 6.4, { woman: true });
  deskStudent(R, 2.6, 3.6);

  // exhibits: a peppercorn under glass, a platform scale, a bundle of sticks tied with a ribbon
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x9a8a78 });
    add(g, cyl(0.07, 0.08, 0.03, 10), 0xe8e0d0, { y: top + 0.015 });
    add(g, ball(0.03, 6, 4), 0x2a1a14, { y: top + 0.055 });
    dome(g, top, 0.18);
    showAt(R, 0, g);
  }
  {
    const g = new THREE.Group();
    add(g, box(0.62, 0.1, 0.5), IRON, { y: 0.05 });
    add(g, box(0.56, 0.03, 0.44), 0x5a5a5e, { y: 0.115 });
    add(g, box(0.08, 1.05, 0.08), IRON, { y: 0.6, z: -0.2 });
    add(g, box(0.42, 0.05, 0.05), BRASS, { y: 1.08, z: -0.2 }); // the beam
    add(g, box(0.05, 0.05, 0.05), BRASS, { x: 0.14, y: 1.08, z: -0.17 }); // its poise
    add(g, box(0.18, 0.04, 0.12), 0x7a5a3a, { x: -0.1, y: 0.15, z: 0.05 }); // a bag on the platform
    showAt(R, 1, g, { hu: 0.36, hv: 0.3, h: 1.2 });
  }
  {
    const g = new THREE.Group();
    const top = plinth(g, { color: 0x9a8a78 });
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI * 2;
      const r = k ? 0.04 : 0;
      add(g, cyl(0.012, 0.014, 0.5, 5), 0x8a6a40, { x: Math.cos(a) * r, y: top + 0.03, z: Math.sin(a) * r, rz: HALF, ry: (rng() - 0.5) * 0.15 });
    }
    add(g, cyl(0.06, 0.06, 0.05, 10), 0x9a2a22, { y: top + 0.03, rz: HALF, shadow: false });
    showAt(R, 2, g);
  }
}
