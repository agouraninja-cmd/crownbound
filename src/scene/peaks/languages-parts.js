import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { glowing } from './kit.js';

// MANYTONGUES' ROOMS — every classroom of the Language Campus furnished for its lab (languages.js places the halls
// and calls furnishRoom for each room). All twenty-two rooms are 'language' labs: the far third of each is a
// corner of the language's own streets brought indoors — a café table, a market stall, a ticket window, a
// teahouse — so that when a lesson says "Come over to the café table" the café table is standing there, laid,
// with its waiter beside it. The catalogue's labNote says what each room holds; ROOMS below builds it.
//
// Every piece is built in its STATION'S OWN FRAME and stood with R.add(…, 'board'):
//   origin  the middle of the station's plain table, on the floor (the table itself is taken away)
//   +z      toward the room (where he stands, 1.1 out); the far wall's face is at z −0.6
//   +x      along the far wall, toward the back wall (+v); the station's keeper stands at x −1.2
// so u = table.u − z and v = table.v + x. A piece keeps within x −0.85…0.9 and z −0.58…0.65, and one solid
// covers it (station()); nothing stands between the door and the stands.
//
// The catalogue's people are stood here too (the halls are raised with people: false), each at the station
// the catalogue names — standing beside it and busy at it, or, where the note says so, SEATED at it: the
// tertulia regular, the dinner guest, the tea host, the grandmother, the aunt on her swing, the passenger.

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const ball = (r, w = 5, h = 3) => new THREE.SphereGeometry(r, w, h);
export const fruitGeo = (r) => new THREE.IcosahedronGeometry(r, 0);
export const HALF = Math.PI / 2;

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};

// the colours of the rooms' things
export const K = {
  wood: 0x7a5534, woodDark: 0x4c3220, woodPale: 0xa8875a, oak: 0x8a6238,
  marble: 0xebe6dc, marbleGrey: 0xc9c4ba, brass: 0xc9a14a, iron: 0x3a3a3f, steel: 0x8a8d90,
  paper: 0xf0e8d4, ink: 0x1e1c1a, white: 0xf4f1ea, linen: 0xe8dfc8,
  red: 0xb8322e, blue: 0x2f5fa8, yellow: 0xf2c230, green: 0x3f7a44, bottle: 0x3f6a4a,
  orange: 0xf08a24, tomato: 0xd33a2a, pepperG: 0x3f8f3a, lemon: 0xf2dc4a, basil: 0x3c7a34, mango: 0xf2a23a,
  pineapple: 0xc9a23a, passion: 0x5a2a4a, apple: 0xc8402a, peach: 0xf0a878, lychee: 0xc84a5a,
  bread: 0xc48a48, crust: 0x9a6230, rye: 0x6a4428, clay: 0xb8643a, tea: 0x8a4a1e, coffee: 0x3a2416,
  geranium: 0xd8323a, leaf: 0x4f8a3c, straw: 0xc8b070, mat: 0xc9b27a, cushion: 0xa8323e,
  tileBlue: 0x2f5fa8, tileYellow: 0xe8b83a, tileWhite: 0xf2efe6, slate: 0x2c3833, chalk: 0xe8e4d8,
};

// ---------------------------------------------------------------------------------------------------------
// the small things everything is made of
// ---------------------------------------------------------------------------------------------------------

// a table top on legs: w along x, d along z; returns the top's height
export function tableOn(g, { w = 1.4, d = 0.7, h = 0.76, x = 0, z = 0, top = K.wood, legs = K.woodDark, round = false } = {}) {
  if (round) {
    add(g, cyl(w / 2, w / 2, 0.05, 8), top, { x, y: h - 0.025, z });
    add(g, cyl(0.05, 0.07, h - 0.05, 6), legs, { x, y: (h - 0.05) / 2, z });
    add(g, cyl(0.24, 0.28, 0.04, 6), legs, { x, y: 0.02, z });
  } else {
    add(g, box(w, 0.05, d), top, { x, y: h - 0.025, z });
    for (const sx of [-1, 1]) add(g, box(0.05, h - 0.05, d - 0.1), legs, { x: x + sx * (w / 2 - 0.06), y: (h - 0.05) / 2, z, shadow: false }); // trestle ends
  }
  return h;
}
// a shop counter: a closed front, a top
export function counterOn(g, { w = 1.6, d = 0.55, h = 1.0, x = 0, z = 0, body = K.wood, top = K.woodPale } = {}) {
  add(g, box(w, h - 0.05, d), body, { x, y: (h - 0.05) / 2, z });
  add(g, box(w + 0.06, 0.06, d + 0.08), top, { x, y: h - 0.02, z: z + 0.02 });
  add(g, box(w - 0.1, 0.06, 0.02), tone(body, 0.75), { x, y: 0.3, z: z + d / 2 + 0.005, shadow: false });
  return h + 0.01;
}
// a chair seen from its front (+z): seat at 0.46
export function chairAt(g, x, z, ry = 0, color = K.wood) {
  const c = new THREE.Group();
  add(c, box(0.42, 0.05, 0.42), color, { y: 0.45 });
  for (const sx of [-1, 1]) add(c, box(0.04, 0.45, 0.38), tone(color, 0.8), { x: sx * 0.18, y: 0.225, shadow: false });
  add(c, box(0.42, 0.45, 0.04), color, { y: 0.7, z: -0.19 });
  c.position.set(x, 0, z);
  c.rotation.y = ry;
  g.add(c);
}
export function stoolAt(g, x, z, h = 0.62, color = K.woodDark) {
  add(g, cyl(0.17, 0.17, 0.05, 6), color, { x, y: h - 0.025, z });
  add(g, cyl(0.04, 0.06, h - 0.05, 5), K.iron, { x, y: (h - 0.05) / 2, z, shadow: false });
}
export function cupAt(g, x, y, z, color = K.white, r = 0.035, h = 0.06) {
  add(g, cyl(r, r * 0.8, h, 5), color, { x, y: y + h / 2, z, shadow: false });
}
export function plateAt(g, x, y, z, color = K.white, r = 0.11) {
  add(g, cyl(r, r * 0.8, 0.02, 5), color, { x, y: y + 0.01, z, shadow: false });
}
export function bottleAt(g, x, y, z, color = K.bottle, h = 0.3) {
  add(g, cyl(0.04, 0.045, h * 0.7, 5), color, { x, y: y + h * 0.35, z, shadow: false });
  add(g, cyl(0.015, 0.03, h * 0.3, 4), color, { x, y: y + h * 0.85, z, shadow: false });
}
// a heap of fruit (or anything round) in a shallow crate tilted toward the buyer
export function crateOf(g, rng, { x = 0, y = 0.8, z = 0, w = 0.5, d = 0.36, color = K.orange, r = 0.055, n = 7, tilt = 0.25, wood = K.woodPale } = {}) {
  const c = new THREE.Group();
  add(c, box(w, 0.1, d), wood);
  // the heap: one low mound of the fruit's colour, and a few whole ones on top of it
  const heap = mesh(fruitGeo(0.5), tone(color, 0.85), { y: 0.07 + r * 0.5, shadow: false });
  heap.scale.set((w - r) * 0.95, r * 2.2, (d - r) * 0.95);
  c.add(heap);
  for (let k = 0; k < Math.min(n, 4); k++) add(c, fruitGeo(r * (0.85 + rng() * 0.3)), tone(color, 0.9 + rng() * 0.2), { x: (rng() - 0.5) * (w - 3 * r), y: 0.07 + r * 1.6, z: (rng() - 0.5) * (d - 3 * r), shadow: false });
  c.position.set(x, y + 0.05, z);
  c.rotation.x = tilt;
  g.add(c);
}
// a row of newspapers or magazines leaning on a slanted rack: n across, in their colours
export function papersOn(g, rng, { x = 0, y = 1.0, z = 0, w = 1.4, n = 6, tilt = -0.35, colors = [K.paper, K.paper, 0xd8483a, 0x3a6ab0, 0xf2c230, 0x5aa05a], h = 0.3 } = {}) {
  const pw = (w - 0.04) / n;
  for (let k = 0; k < n; k++) {
    const c = colors[Math.floor(rng() * colors.length)];
    add(g, box(pw - 0.03, h, 0.012), c, { x: x - w / 2 + pw * (k + 0.5), y, z, rx: tilt, shadow: false });
    if (c === K.paper && k % 2 === 0) add(g, box(pw - 0.08, 0.04, 0.005), K.ink, { x: x - w / 2 + pw * (k + 0.5), y: y + h * 0.3, z: z + 0.01, rx: tilt, shadow: false }); // its headline
  }
}
// a flat sheet on the wall or on a stand: a map, a poster, a menu (front toward +z)
export function panel(g, { w = 1.2, h = 0.8, x = 0, y = 1.6, z = 0, color = K.paper, frame = K.woodDark, ry = 0 } = {}) {
  add(g, box(w + 0.08, h + 0.08, 0.03), frame, { x, y, z, ry });
  add(g, box(w, h, 0.012), color, { x: x + Math.sin(ry) * 0.02, y, z: z + Math.cos(ry) * 0.02, ry, shadow: false });
}
// a map of the language's world: blue sea, green lands, a red dot where it is spoken (on a wall, front +z)
export function wallMap(g, rng, { w = 1.3, h = 0.85, x = 0, y = 1.65, z = 0, lands = 4, dots = 0xc0302a } = {}) {
  panel(g, { w, h, x, y, z, color: 0x9cc4d8 });
  for (let k = 0; k < lands; k++) {
    const lw = 0.15 + rng() * 0.3;
    const lh = 0.12 + rng() * 0.25;
    const lx = x - w / 2 + 0.15 + rng() * (w - 0.3);
    const ly = y - h / 2 + 0.15 + rng() * (h - 0.3);
    add(g, box(lw, lh, 0.006), tone(0x8ab86a, 0.9 + rng() * 0.2), { x: lx, y: ly, z: z + 0.03, rz: (rng() - 0.5) * 0.6, shadow: false });
    add(g, box(0.035, 0.035, 0.006), dots, { x: lx, y: ly, z: z + 0.036, shadow: false });
  }
}
// a potted plant: geraniums by default
export function potAt(g, x, z, { y = 0, r = 0.16, pot = K.clay, leaf = K.leaf, bloom = K.geranium } = {}) {
  add(g, cyl(r, r * 0.75, r * 1.6, 7), pot, { x, y: y + r * 0.8, z });
  add(g, new THREE.IcosahedronGeometry(r * 1.25, 0), leaf, { x, y: y + r * 1.9, z, shadow: false });
  if (bloom) for (let k = 0; k < 3; k++) add(g, new THREE.OctahedronGeometry(r * 0.38, 0), bloom, { x: x + Math.cos(k * 2.1) * r * 0.8, y: y + r * 2.5, z: z + Math.sin(k * 2.1) * r * 0.8, shadow: false });
}
// a book shelf against a wall: its back at z = 0, its front toward +z
export function bookShelf(g, rng, { w = 1.4, h = 1.8, x = 0, z = 0, rows = 4, color = K.woodDark } = {}) {
  add(g, box(w, h, 0.32), color, { x, y: h / 2, z: z + 0.16 });
  const spines = [0x8a2a2a, 0x2a4a7a, 0x3a6a3a, 0x8a6a2a, 0x5a3a6a, 0xd8c8a0];
  for (let r = 0; r < rows; r++) {
    const y = 0.12 + (r * (h - 0.2)) / rows;
    let bx = x - w / 2 + 0.06;
    while (bx < x + w / 2 - 0.12) {
      const bw = 0.24 + rng() * 0.26; // a run of books of one colour
      const bh = 0.24 + rng() * 0.12;
      add(g, box(Math.min(bw, x + w / 2 - 0.06 - bx), bh, 0.22), spines[Math.floor(rng() * spines.length)], { x: bx + bw / 2, y: y + bh / 2, z: z + 0.2, shadow: false });
      bx += bw + 0.01;
    }
  }
}
// a cushion (a low square pad)
export function cushionAt(g, x, z, { y = 0, w = 0.5, d = 0.5, h = 0.12, color = K.cushion } = {}) {
  add(g, box(w, h, d), color, { x, y: y + h / 2, z, shadow: false });
}

// ---------------------------------------------------------------------------------------------------------
// the station pieces: each a Group in the station's frame
// ---------------------------------------------------------------------------------------------------------

// a café table: round, two chairs, cups and saucers; a tiled top if asked
function cafeTable(rng, { top = K.marble, tiles = null, chairs = K.wood, things = 'coffee', d = 0.72 } = {}) {
  const g = new THREE.Group();
  const h = tableOn(g, { w: d, round: true, top });
  if (tiles) for (let k = 0; k < 4; k++) add(g, box(0.2, 0.012, 0.2), tiles[k % tiles.length], { x: (k % 2 ? 0.11 : -0.11), y: h + 0.006, z: (k < 2 ? 0.11 : -0.11), shadow: false });
  chairAt(g, -0.62, 0.05, HALF, chairs);
  chairAt(g, 0.62, 0.05, -HALF, chairs);
  if (things === 'coffee') {
    for (const s of [-1, 1]) {
      plateAt(g, s * 0.18, h, 0.08, K.white, 0.07);
      cupAt(g, s * 0.18, h + 0.02, 0.08, K.white, 0.032, 0.05);
    }
    add(g, cyl(0.05, 0.05, 0.08, 6), K.brass, { y: h + 0.04, z: -0.15, shadow: false }); // the sugar
  }
  return g;
}

// a market stall: a trestle of tilted crates of produce under a little awning; the price slates
function produceStall(rng, { produce = [K.orange, K.tomato, K.pepperG], awning = [K.red, K.white], cards = true, extra = null } = {}) {
  const g = new THREE.Group();
  const h = tableOn(g, { w: 1.65, d: 0.7, h: 0.72, top: K.woodPale, z: 0.02 });
  const n = produce.length;
  for (let k = 0; k < n; k++) {
    const x = -0.82 + (1.64 * (k + 0.5)) / n;
    crateOf(g, rng, { x, y: h, z: 0.04, w: 1.5 / n, d: 0.5, color: produce[k], r: produce[k] === K.basil ? 0.07 : 0.055, n: 8 });
    if (cards) {
      add(g, box(0.12, 0.08, 0.01), K.slate, { x, y: h + 0.22, z: 0.36, rx: -0.3, shadow: false });
      add(g, box(0.07, 0.012, 0.005), K.chalk, { x, y: h + 0.22, z: 0.366, rx: -0.3, shadow: false });
    }
  }
  // the awning: two posts at the back, a striped canvas sloping out over the crates
  for (const s of [-1, 1]) add(g, box(0.05, 2.1, 0.05), K.woodDark, { x: s * 0.8, y: 1.05, z: -0.45 });
  for (let k = 0; k < 4; k++) add(g, box(0.435, 0.02, 0.95), awning[k % 2], { x: -0.6525 + k * 0.435, y: 2.0, z: 0.0, rx: 0.28 });
  if (extra) extra(g, h);
  return g;
}

// a newsstand: a booth with a slanted rack of papers and magazines in front, more pegged above, a small roof
function newsstand(rng, { color = 0x2f5a3a, comics = false, roof = true } = {}) {
  const g = new THREE.Group();
  add(g, box(1.6, 1.0, 0.5), color, { y: 0.5, z: -0.3 });
  add(g, box(1.6, 0.06, 0.6), tone(color, 0.8), { y: 1.0, z: -0.25 });
  // the slanted front rack: two tiers
  add(g, box(1.55, 0.5, 0.05), tone(color, 0.85), { y: 0.55, z: 0.02, rx: -0.35 });
  papersOn(g, rng, { y: 0.66, z: 0.06, n: 7, w: 1.5 });
  papersOn(g, rng, { y: 0.32, z: 0.15, n: 6, w: 1.5, colors: comics ? [0xe84a3a, 0x3a8ad8, 0xf2c230, 0x5aa05a] : undefined });
  // the back board, pegged with more
  add(g, box(1.6, 1.0, 0.06), tone(color, 0.9), { y: 1.55, z: -0.52 });
  papersOn(g, rng, { y: 1.75, z: -0.47, n: 5, w: 1.45, tilt: 0, h: 0.34 });
  papersOn(g, rng, { y: 1.35, z: -0.47, n: 6, w: 1.45, tilt: 0, h: 0.28, colors: comics ? [0xe84a3a, 0x3a8ad8, 0xf2c230, 0xf08ac0] : undefined });
  if (roof) add(g, box(1.8, 0.07, 0.9), tone(color, 0.75), { y: 2.12, z: -0.15, rx: 0.12 });
  return g;
}

// a counter with a back shelf: the base of a bakery, a bar, a stall; fill(g, topY) lays its wares
function shopCounter(rng, { body = K.wood, top = K.woodPale, shelf = true, shelfColor = K.woodDark, fill = null, rows = 2 } = {}) {
  const g = new THREE.Group();
  const h = counterOn(g, { z: 0.12, body, top });
  if (shelf) {
    add(g, box(1.6, 1.9, 0.06), shelfColor, { y: 0.95, z: -0.55 });
    for (let r = 0; r < rows; r++) add(g, box(1.6, 0.04, 0.22), tone(shelfColor, 1.15), { y: 1.25 + r * 0.42, z: -0.44 });
  }
  if (fill) fill(g, h);
  return g;
}

// a ticket window: a booth with a glazed window and a brass grille, the departures board above
function ticketWindow(rng, { color = 0x6a4a2a, board = 0x1e2226, clock = false, rows = 5 } = {}) {
  const g = new THREE.Group();
  add(g, box(1.7, 1.05, 0.6), color, { y: 0.525, z: -0.25 });
  add(g, box(1.76, 0.06, 0.7), tone(color, 1.2), { y: 1.06, z: -0.22 }); // the sill
  // the glass between two pillars and under a head
  for (const s of [-1, 1]) add(g, box(0.25, 1.0, 0.6), color, { x: s * 0.73, y: 1.6, z: -0.25 });
  add(g, box(1.7, 0.3, 0.6), color, { y: 2.25, z: -0.25 });
  add(g, box(1.2, 0.95, 0.02), 0xbfe0dc, { y: 1.58, z: -0.05, shadow: false });
  for (let k = 0; k < 7; k++) add(g, box(0.015, 0.4, 0.015), K.brass, { x: -0.3 + k * 0.1, y: 1.3, z: -0.03, shadow: false });
  add(g, box(0.35, 0.04, 0.02), K.brass, { y: 1.12, z: -0.02, shadow: false }); // the slot for the money
  // the departures: lit lines on a dark board
  add(g, box(1.6, 0.6, 0.06), board, { y: 2.72, z: -0.45 });
  for (let r = 0; r < rows; r++) {
    const len = 0.6 + rng() * 0.6;
    lit(g, box(len, 0.045, 0.01), r === 0 ? 0xffd27a : 0xf2f0e0, { x: -0.7 + len / 2, y: 2.92 - r * 0.1, z: -0.41 });
    lit(g, box(0.18, 0.045, 0.01), 0xffd27a, { x: 0.62, y: 2.92 - r * 0.1, z: -0.41 });
  }
  if (clock) {
    add(g, cyl(0.22, 0.22, 0.06, 8), K.white, { y: 2.72, x: 0, z: -0.38, rx: HALF });
    add(g, cyl(0.24, 0.24, 0.04, 8), K.iron, { y: 2.72, z: -0.4, rx: HALF });
    add(g, box(0.02, 0.15, 0.01), K.ink, { y: 2.77, z: -0.345, shadow: false });
    add(g, box(0.1, 0.02, 0.01), K.ink, { x: 0.04, y: 2.72, z: -0.345, shadow: false });
  }
  return g;
}

// a desk for writing: low (kneeling) or high; brushes, ink, sheets; fill() adds the rest
function writingDesk(rng, { h = 0.72, top = K.woodDark, sheets = 4, sheet = K.paper, grid = true, mat = null, fill = null } = {}) {
  const g = new THREE.Group();
  if (mat) add(g, box(1.7, 0.03, 1.2), mat, { y: 0.015, z: 0.05, shadow: false });
  const y = tableOn(g, { w: 1.5, d: 0.62, h, top, legs: tone(top, 0.8) });
  for (let k = 0; k < sheets; k++) {
    const x = -0.5 + k * 0.33;
    add(g, box(0.24, 0.004, 0.32), sheet, { x, y: y + 0.003, z: 0.05, ry: (rng() - 0.5) * 0.15, shadow: false });
    if (grid) add(g, box(0.2, 0.004, 0.006), 0xc0302a, { x, y: y + 0.006, z: 0.05, shadow: false });
  }
  if (fill) fill(g, y);
  return g;
}
// brushes in a pot, an ink stone, a bowl of water
function brushes(g, x, y, z) {
  add(g, cyl(0.04, 0.04, 0.1, 6), 0x3a5a7a, { x, y: y + 0.05, z, shadow: false });
  for (let k = 0; k < 3; k++) add(g, cyl(0.007, 0.007, 0.22, 4), K.straw, { x: x + (k - 1) * 0.015, y: y + 0.17, z, rz: (k - 1) * 0.15, shadow: false });
  add(g, box(0.14, 0.03, 0.2), K.ink, { x: x + 0.18, y: y + 0.015, z, shadow: false });
}

// a low table on a mat, for sitting at on the floor (Japanese tea, a Korean dinner, a majlis tray)
function lowTable(rng, { top = K.woodDark, w = 1.0, d = 0.6, h = 0.34, round = false, mat = K.mat, cushions = K.cushion, fill = null, x = 0.15 } = {}) {
  const g = new THREE.Group();
  if (mat) add(g, box(1.7, 0.03, 1.2), mat, { y: 0.015, z: 0.05, shadow: false });
  const y = tableOn(g, { w, d, h, x, z: 0.05, top, legs: tone(top, 0.8), round });
  if (cushions) for (const [cx, cz] of [[-0.68, 0.05], [x, 0.55]]) cushionAt(g, cx, cz, { color: cushions, y: 0.03, w: 0.42, d: 0.42 });
  if (fill) fill(g, y);
  return g;
}

// ---------------------------------------------------------------------------------------------------------
// THE TWENTY-TWO ROOMS — station 1 and station 2 (s1, s2), something on the demonstration table (demo),
// a touch on the far wall by the door or elsewhere (touch), and how the catalogue's people stand (who)
// ---------------------------------------------------------------------------------------------------------

// the people: { [i]: { chore, seat: h, at: [x, z] (station frame), face: [x, z] | 'room', role } }; i = the catalogue's order
const SEAT_END = { at: [-1.12, 0.05], face: [0, 0.05] }; // at the table's end, by the keeper's place

const bread = (g, y, rng, { n = 6, color = K.bread, long = true, x0 = -0.65, x1 = 0.65, z = 0.1 }) => {
  for (let k = 0; k < n; k++) {
    const x = x0 + ((x1 - x0) * (k + 0.5)) / n;
    if (long) add(g, cyl(0.04, 0.04, 0.45, 6), tone(color, 0.9 + rng() * 0.2), { x, y: y + 0.04, z, rx: HALF, ry: (rng() - 0.5) * 0.3, shadow: false });
    else add(g, ball(0.08), tone(color, 0.9 + rng() * 0.2), { x, y: y + 0.05, z, shadow: false });
  }
};
const loavesOnShelves = (g, rng, color, ys = [1.3, 1.72]) => {
  for (const y of ys) for (let k = 0; k < 6; k++) add(g, ball(0.1), tone(color, 0.85 + rng() * 0.3), { x: -0.62 + k * 0.25, y: y + 0.06, z: -0.42, shadow: false });
};
const pretzel = (g, x, y, z) => add(g, new THREE.TorusGeometry(0.07, 0.022, 4, 8), K.crust, { x, y: y + 0.03, z, rx: -HALF + 0.2, shadow: false });

export const ROOMS = {
  // ============ the Spanish House ============
  villasenor: {
    s1: (rng) => cafeTable(rng, { tiles: [K.tileBlue, K.tileYellow], top: K.tileWhite }),
    s2: (rng) => produceStall(rng, { produce: [K.orange, K.tomato, K.pepperG, K.tomato] }),
    who: { 0: { chore: 'wipe' }, 1: { chore: 'basket' } },
    touch(R, rng) {
      // the wall map of the Spanish-speaking world, potted geraniums by the door, a patio's tiles under the lab
      const m = new THREE.Group();
      wallMap(m, rng, { lands: 6 });
      R.add(m, R.W - 0.27, 2.0, 0, 'board');
      const pots = new THREE.Group();
      for (const x of [-0.9, 0, 0.9]) potAt(pots, x, 0);
      R.add(pots, 4.6, 0.55, 0, 'front');
      R.solid(4.6, 0.55, { hu: 1.1, hv: 0.22 }, 0.7);
      tileFloor(R, [K.tileBlue, K.tileWhite, K.tileYellow, K.tileWhite]);
    },
    demo: (g) => {
      add(g, box(0.4, 0.06, 0.3), K.red, { y: 0.03 });
      add(g, fruitGeo(0.06), K.orange, { x: 0.25, y: 0.06 });
    },
  },
  belmonte: {
    s1: (rng) => newsstand(rng, { color: 0x7a2a2a }),
    s2: (rng) => {
      const g = cafeTable(rng, { top: K.marble, chairs: K.woodDark, d: 0.8 });
      bookPile(g, 0.1, 0.77, -0.15, rng, 3);
      return g;
    },
    who: { 0: { chore: 'tally' }, 1: { seat: 0.46, at: [0.62, 0.05], face: [0, 0.05] } },
    touch(R, rng) {
      const s = new THREE.Group();
      bookShelf(s, rng, { w: 1.6, h: 2.0 });
      R.add(s, 4.4, 0.27, 0, 'back');
      R.solid(4.4, 0.45, { hu: 0.85, hv: 0.22 }, 2.0);
    },
    demo: (g, rng) => {
      add(g, box(0.36, 0.05, 0.26), 0x6a2a1a, { y: 0.025 }); // the old novel, open on a little stand
      add(g, box(0.34, 0.01, 0.24), K.paper, { y: 0.06, rz: 0.05 });
      add(g, box(0.01, 0.012, 0.24), K.ink, { y: 0.065 });
    },
  },

  // ============ the French House ============
  beauchene: {
    s1: (rng) => cafeTable(rng, { top: K.marble, chairs: 0x6a3a2a }),
    s2: (rng) => shopCounter(rng, {
      body: 0x3a5a7a, top: K.marble, shelfColor: 0x5a3a24,
      fill(g, h) {
        bread(g, h, rng, { n: 5, z: 0.12 }); // baguettes on the counter
        for (let k = 0; k < 5; k++) add(g, new THREE.TorusGeometry(0.055, 0.03, 4, 6, Math.PI), 0xd89a48, { x: -0.6 + k * 0.3, y: h + 0.02, z: 0.32, shadow: false }); // croissants
        for (let k = 0; k < 8; k++) add(g, cyl(0.035, 0.035, 0.55, 5), tone(K.bread, 0.9 + rng() * 0.2), { x: -0.7 + k * 0.2, y: 1.6, z: -0.42, rz: 0.08 * (rng() - 0.5) }); // baguettes stood up behind
        loavesOnShelves(g, rng, K.bread, [1.3]);
      },
    }),
    who: { 0: { chore: 'wipe' }, 1: { chore: 'knead' } },
    touch(R, rng) {
      const t = new THREE.Group();
      chalkMenu(t, rng, { w: 0.9, h: 1.2, lines: 7 });
      wallMap(t, rng, { x: 1.2, w: 1.0, h: 0.7, lands: 5 });
      R.add(t, R.W - 0.27, 2.2, 0, 'board');
    },
    demo: (g) => {
      add(g, cyl(0.03, 0.03, 0.5, 5), K.bread, { y: 0.04, rz: HALF });
      cupAt(g, 0.2, 0, 0.12, K.white, 0.04, 0.06);
    },
  },
  kouyate: {
    s1: (rng) => {
      // the bouquiniste's green box on its trestle, lid propped open, old books in rows
      const g = new THREE.Group();
      tableOn(g, { w: 1.5, d: 0.55, h: 0.8, top: 0x2f5a3a, legs: K.woodDark });
      add(g, box(1.5, 0.3, 0.55), 0x2f5a3a, { y: 0.95 });
      add(g, box(1.52, 0.04, 0.6), 0x2a4f33, { y: 1.35, z: -0.42, rx: -1.25 }); // the lid, up
      for (let k = 0; k < 14; k++) add(g, box(0.08, 0.2 + rng() * 0.06, 0.16), [0x8a2a2a, 0x2a4a7a, 0x8a6a2a, 0xd8c8a0, 0x5a3a6a][k % 5], { x: -0.66 + k * 0.1, y: 1.15, z: (k % 2) * 0.18 - 0.08, rx: -0.2, shadow: false });
      return g;
    },
    s2: (rng) => {
      // the long dinner table laid for six: cloth, plates, glasses, candles; the guest at its end
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.7, d: 0.7, h: 0.76, top: K.linen, z: 0.05 });
      for (const z of [-0.15, 0.25]) for (const x of [-0.55, 0, 0.55]) {
        plateAt(g, x, h, z, K.white, 0.1);
        cupAt(g, x + 0.14, h, z + (z < 0 ? -0.1 : 0.1), 0xd8e8f0, 0.025, 0.1);
      }
      for (const x of [-0.27, 0.27]) {
        add(g, cyl(0.03, 0.04, 0.05, 6), K.brass, { x, y: h + 0.025, z: 0.05 });
        add(g, cyl(0.012, 0.012, 0.2, 5), K.white, { x, y: h + 0.15, z: 0.05 });
        lit(g, cyl(0.008, 0.015, 0.05, 4), 0xffd48a, { x, y: h + 0.28, z: 0.05 });
      }
      chairAt(g, SEAT_END.at[0], SEAT_END.at[1], HALF, 0x6a3a2a);
      chairAt(g, 1.12, 0.05, -HALF, 0x6a3a2a);
      return g;
    },
    who: { 0: { chore: 'reach' }, 1: { seat: 0.46, ...SEAT_END } },
    touch(R, rng) {
      const t = new THREE.Group();
      for (const x of [-0.45, 0.45]) {
        panel(t, { w: 0.55, h: 0.7, x, y: 1.75, color: 0x6a5a4a, frame: K.brass });
        add(t, ball(0.13, 6, 4), 0xd8b48a, { x, y: 1.82, z: 0.04, shadow: false }); // a writer's face
        add(t, box(0.3, 0.25, 0.01), 0x2a2a2a, { x, y: 1.58, z: 0.03, shadow: false });
      }
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
      // an armchair by the shelf of the front wall
      const a = new THREE.Group();
      add(a, box(0.8, 0.42, 0.75), 0x7a2a3a, { y: 0.21 });
      add(a, box(0.8, 0.6, 0.18), 0x6a2232, { y: 0.7, z: -0.3 });
      for (const s of [-1, 1]) add(a, box(0.14, 0.3, 0.7), 0x6a2232, { x: s * 0.36, y: 0.55 });
      R.add(a, 4.6, 0.75, 0, 'back');
      R.solid(4.6, 0.75, { hu: 0.45, hv: 0.42 }, 1.0);
    },
    demo: (g) => {
      add(g, box(0.18, 0.03, 0.26), 0xe8e0c8, { y: 0.015 }); // the little prince's book, and its rose
      add(g, cyl(0.01, 0.01, 0.16, 4), K.leaf, { x: 0.2, y: 0.08 });
      add(g, new THREE.OctahedronGeometry(0.035, 0), K.geranium, { x: 0.2, y: 0.17 });
    },
  },

  // ============ the Italian House ============
  tagliaferri: {
    s1: (rng) => shopCounter(rng, {
      body: 0x5a3a2a, top: K.marble, shelfColor: 0x3a2a1e,
      fill(g, h) {
        // the brass espresso machine, its group heads and its eagle
        add(g, box(0.62, 0.42, 0.42), K.brass, { x: -0.3, y: h + 0.21, z: -0.02 });
        add(g, cyl(0.16, 0.2, 0.22, 7), tone(K.brass, 1.1), { x: -0.3, y: h + 0.53, z: -0.02 });
        add(g, ball(0.07, 6, 4), tone(K.brass, 1.15), { x: -0.3, y: h + 0.7, z: -0.02 });
        for (const x of [-0.45, -0.15]) add(g, cyl(0.04, 0.04, 0.08, 6), K.iron, { x, y: h + 0.18, z: 0.22, shadow: false });
        for (let k = 0; k < 4; k++) {
          plateAt(g, 0.15 + k * 0.17, h, 0.2, K.white, 0.05);
          cupAt(g, 0.15 + k * 0.17, h + 0.01, 0.2, K.white, 0.03, 0.045);
        }
        for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) bottleAt(g, -0.65 + k * 0.26, 1.27 + r * 0.42, -0.42, [K.bottle, 0x8a5a2a, 0xc8d8a0][k % 3], 0.3);
      },
    }),
    s2: (rng) => produceStall(rng, { produce: [K.tomato, K.lemon, K.basil], awning: [0x2f7a3a, K.white] }),
    who: { 0: { chore: 'wipe' }, 1: { chore: 'basket' } },
    touch(R, rng) {
      const t = new THREE.Group();
      wallMap(t, rng, { lands: 3 });
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
      // a stand of sheet music by the front wall
      const s = new THREE.Group();
      add(s, cyl(0.015, 0.02, 1.1, 4), K.iron, { y: 0.55 });
      add(s, box(0.5, 0.36, 0.02), K.iron, { y: 1.2, rx: -0.3 });
      add(s, box(0.44, 0.3, 0.005), K.paper, { y: 1.2, z: 0.015, rx: -0.3 });
      for (let k = 0; k < 5; k++) add(s, box(0.4, 0.004, 0.003), K.ink, { y: 1.1 + k * 0.05, z: 0.022 + k * 0.015, rx: -0.3, shadow: false });
      R.add(s, 5.0, 0.7, 0, 'back');
      R.solid(5.0, 0.7, 0.25, 1.4);
    },
    demo: (g) => {
      add(g, cyl(0.06, 0.04, 0.1, 6), K.white, { y: 0.05 });
      add(g, fruitGeo(0.05), K.lemon, { x: 0.18, y: 0.05 });
    },
  },
  quattrocchi: {
    s1: (rng) => newsstand(rng, { color: 0x3a5a7a }),
    s2: (rng) => {
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.5, d: 0.75, h: 0.76, top: K.white, z: 0.05 });
      for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) add(g, box(0.25, 0.006, 0.25), 0xc0302a, { x: -0.625 + i * 0.25, y: h + 0.004, z: -0.2 + j * 0.25, shadow: false }); // the checked cloth
      add(g, ball(0.12, 6, 4), K.bread, { x: -0.25, y: h + 0.05, z: 0.05, shadow: false });
      bottleAt(g, 0.1, h, 0.0, 0x8a2a3a, 0.28);
      for (const x of [-0.5, 0.45]) plateAt(g, x, h, 0.2);
      chairAt(g, SEAT_END.at[0] + 0.12, SEAT_END.at[1], HALF, K.woodDark);
      chairAt(g, 0.95, 0.05, -HALF, K.woodDark);
      return g;
    },
    who: { 0: { chore: 'tally' }, 1: { seat: 0.46, at: [SEAT_END.at[0] + 0.12, 0.05], face: [0, 0.05] } },
    touch(R, rng) {
      const t = new THREE.Group();
      chalkMenu(t, rng, { w: 1.0, h: 1.3, lines: 8, heads: 4 });
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      add(g, box(0.3, 0.02, 0.22), K.paper, { y: 0.01 });
      bottleAt(g, 0.2, 0, -0.05, 0x8a2a3a, 0.24);
    },
  },

  // ============ the Portuguese House ============
  vasconcelos: {
    s1: (rng) => shopCounter(rng, {
      body: 0xe8c23a, top: K.white, shelfColor: 0x2f7a8a,
      fill(g, h) {
        crateOf(g, rng, { x: -0.5, y: h, z: 0.15, w: 0.5, d: 0.35, color: K.mango, r: 0.065, n: 6 });
        crateOf(g, rng, { x: 0.45, y: h, z: 0.15, w: 0.5, d: 0.35, color: K.passion, r: 0.045, n: 8 });
        for (const x of [0.0, 0.18]) { // two pineapples
          add(g, cyl(0.07, 0.065, 0.18, 7), K.pineapple, { x, y: h + 0.09, z: 0.0 });
          add(g, new THREE.ConeGeometry(0.06, 0.16, 5), K.leaf, { x, y: h + 0.26, z: 0.0, shadow: false });
        }
        for (let k = 0; k < 3; k++) add(g, cyl(0.06, 0.05, 0.22, 7), 0xd8e8e8, { x: -0.55 + k * 0.2, y: 1.4, z: -0.42 }); // the blender jugs
        for (let k = 0; k < 5; k++) cupAt(g, -0.6 + k * 0.3, 1.69, -0.42, [K.mango, K.passion, 0xe84a6a][k % 3], 0.04, 0.12);
      },
    }),
    s2: (rng) => ticketWindow(rng, { color: 0x2f6a8a, rows: 6 }),
    who: { 0: { chore: 'stir' }, 1: { chore: 'tally' } },
    touch(R, rng) {
      const t = new THREE.Group();
      wallMap(t, rng, { lands: 5 });
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
      // a hammock slung along the front wall between two posts
      const hm = new THREE.Group();
      for (const x of [-1.25, 1.25]) add(hm, box(0.1, 1.7, 0.1), K.woodDark, { x, y: 0.85 });
      for (let k = 0; k < 7; k++) {
        const x = -0.9 + k * 0.3;
        const sag = 0.55 + 0.25 * Math.cos((x / 0.9) * HALF);
        add(hm, box(0.31, 0.03, 0.55), [0xe84a3a, 0xf2c230, 0x2f7a8a][k % 3], { x, y: 1.25 - sag, z: 0, rz: -x * 0.35, shadow: false });
      }
      R.add(hm, 4.4, 0.6, 0, 'back');
      R.solid(4.4, 0.6, { hu: 1.35, hv: 0.3 }, 1.7);
    },
    demo: (g) => {
      add(g, box(0.24, 0.02, 0.12), 0xe8d8a8, { y: 0.01 }); // a bus ticket and a mango
      add(g, fruitGeo(0.06), K.mango, { x: 0.2, y: 0.06 });
    },
  },
  mascarenhas: {
    s1: (rng) => newsstand(rng, { color: 0x2f7a5a, comics: true }),
    s2: (rng) => {
      const g = new THREE.Group();
      const h = tableOn(g, { w: 0.6, d: 0.6, h: 0.74, top: 0xd8c8a0, legs: K.iron, z: 0.05 });
      bottleAt(g, -0.1, h, 0.05, 0x6a4a1a, 0.3);
      for (const x of [0.08, 0.18]) cupAt(g, x, h, 0.12, 0xe8e0c8, 0.03, 0.1);
      add(g, box(0.2, 0.01, 0.2), 0xe84a3a, { x: 0.1, y: h + 0.005, z: -0.12, shadow: false }); // the paper napkins
      for (const x of [-0.6, 0.6]) stoolAt(g, x, 0.05, 0.46);
      return g;
    },
    who: { 0: { chore: 'tally' }, 1: { seat: 0.46, at: [-0.6, 0.05], face: [0, 0.05] } },
    touch(R, rng) {
      const t = new THREE.Group();
      // the guitar on its hook
      add(t, ball(0.2, 8, 4), 0xb87a3a, { y: 1.35, z: 0.06 });
      add(t, ball(0.15, 8, 4), 0xb87a3a, { y: 1.62, z: 0.06 });
      add(t, box(0.06, 0.5, 0.03), K.woodDark, { y: 1.98, z: 0.06 });
      add(t, cyl(0.05, 0.05, 0.02, 6), K.ink, { y: 1.42, z: 0.15, rx: HALF, shadow: false });
      azulejo(t, { x: 1.0, y: 1.4, cols: 4, rows: 4 });
      R.add(t, R.W - 0.27, 1.8, 0, 'board');
    },
    demo: (g) => {
      add(g, box(0.22, 0.03, 0.3), 0x3a8ad8, { y: 0.015 }); // a comic
      cupAt(g, 0.2, 0, 0.1, 0xe8e0c8, 0.03, 0.1);
    },
  },

  // ============ the German House ============
  tiedemann: {
    s1: (rng) => shopCounter(rng, {
      body: 0x6a4a2a, top: K.woodPale,
      fill(g, h) {
        for (let k = 0; k < 4; k++) add(g, ball(0.12, 6, 4), K.rye, { x: -0.6 + k * 0.22, y: h + 0.08, z: 0.12, shadow: false }); // dark loaves
        for (let k = 0; k < 4; k++) pretzel(g, 0.25 + k * 0.14, h, 0.2);
        for (let k = 0; k < 5; k++) add(g, ball(0.055, 5, 3), K.bread, { x: 0.2 + k * 0.12, y: h + 0.04, z: -0.02, shadow: false });
        loavesOnShelves(g, rng, K.rye);
      },
    }),
    s2: (rng) => ticketWindow(rng, { color: 0x3a4a3a, board: 0x1e2a3a, clock: true, rows: 4 }),
    who: { 0: { chore: 'knead' }, 1: { chore: 'tally' } },
    touch(R, rng) {
      const t = new THREE.Group();
      wallMap(t, rng, { lands: 4 });
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      pretzel(g, 0, 0, 0);
      add(g, box(0.2, 0.02, 0.14), 0xe8d8a8, { x: 0.2, y: 0.01 });
    },
  },
  aydemir: {
    s1: (rng) => {
      // newspapers on wooden holders, hung on a stand-up rack, as a café keeps them
      const g = new THREE.Group();
      for (const s of [-1, 1]) add(g, box(0.06, 1.9, 0.06), K.woodDark, { x: s * 0.75, y: 0.95, z: -0.2 });
      for (const y of [1.85, 1.35]) add(g, box(1.56, 0.05, 0.06), K.woodDark, { y, z: -0.2 });
      for (const y of [1.85, 1.35]) for (let k = 0; k < 5; k++) {
        const x = -0.6 + k * 0.3;
        add(g, cyl(0.012, 0.012, 0.45, 4), K.woodPale, { x, y: y - 0.03, z: -0.14, rz: HALF });
        add(g, box(0.4, 0.42, 0.01), K.paper, { x, y: y - 0.25, z: -0.13, shadow: false });
        add(g, box(0.3, 0.04, 0.005), K.ink, { x, y: y - 0.1, z: -0.12, shadow: false });
      }
      for (const s of [-1, 1]) add(g, box(0.4, 0.05, 0.5), K.woodDark, { x: s * 0.75, y: 0.025, z: -0.1 });
      return g;
    },
    s2: (rng) => {
      // the regulars' round table under its brass sign
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.2, round: true, top: K.oak, h: 0.76 });
      add(g, cyl(0.02, 0.02, 0.9, 5), K.brass, { y: h + 0.45 });
      add(g, box(0.5, 0.26, 0.02), K.brass, { y: h + 0.95 });
      add(g, box(0.38, 0.05, 0.01), K.ink, { y: h + 0.97, z: 0.012, shadow: false });
      for (const [x, z] of [[-0.25, 0.25], [0.2, -0.2], [0.3, 0.2]]) {
        cupAt(g, x, h, z, 0xf2e8c0, 0.05, 0.18); // the beer mugs
        add(g, box(0.02, 0.1, 0.06), 0xf2e8c0, { x: x + 0.07, y: h + 0.1, z, shadow: false });
      }
      chairAt(g, -0.85, 0.05, HALF, K.woodDark);
      return g;
    },
    who: { 0: { chore: 'reach' }, 1: { seat: 0.46, at: [-0.85, 0.05], face: [0, 0.05] } },
    touch(R, rng) {
      // dark panelling on the far wall, a shelf of fairy-tale books by the front wall
      const t = new THREE.Group();
      add(t, box(R.D - 0.6, 1.2, 0.04), K.woodDark, { y: 0.6 });
      R.add(t, R.W - 0.27, R.D / 2, 0, 'board');
      const s = new THREE.Group();
      bookShelf(s, rng, { w: 1.6, h: 1.8 });
      R.add(s, 4.4, 0.27, 0, 'back');
      R.solid(4.4, 0.45, { hu: 0.85, hv: 0.22 }, 1.8);
    },
    demo: (g) => {
      add(g, box(0.22, 0.05, 0.3), 0x6a2a2a, { y: 0.025 });
      add(g, box(0.2, 0.01, 0.06), K.brass, { y: 0.055, z: -0.05 });
    },
  },

  // ============ the Sakura Pavilion ============
  mizushima: {
    s1: (rng) => writingDesk(rng, {
      h: 0.32, top: K.woodDark, mat: K.mat, sheets: 4,
      fill(g, y) {
        brushes(g, 0.55, y, -0.15);
        cushionAt(g, 0.1, 0.6, { y: 0.03, color: 0x2f3a5a });
      },
    }),
    s2: (rng) => shopCounter(rng, {
      body: 0x3a2a1e, top: K.woodPale, shelfColor: 0x2a1e16,
      fill(g, h) {
        // the noren: a split cloth curtain hung over the counter
        add(g, box(1.6, 0.05, 0.05), K.woodDark, { y: 2.2, z: 0.3 });
        for (let k = 0; k < 4; k++) add(g, box(0.38, 0.55, 0.01), 0x2a3a6a, { x: -0.6 + k * 0.4, y: 1.9, z: 0.3, shadow: false });
        add(g, cyl(0.12, 0.12, 0.6, 6), 0xa8323a, { x: 0.82, y: 2.05, z: 0.35 }); // the red lantern at its end
        for (let k = 0; k < 3; k++) {
          add(g, cyl(0.1, 0.06, 0.08, 6), 0x2a1e16, { x: -0.45 + k * 0.45, y: h + 0.04, z: 0.1 });
          add(g, cyl(0.09, 0.09, 0.01, 6), 0xe8d8a0, { x: -0.45 + k * 0.45, y: h + 0.07, z: 0.1, shadow: false });
          add(g, cyl(0.005, 0.005, 0.22, 3), K.woodPale, { x: -0.4 + k * 0.45, y: h + 0.1, z: 0.1, rz: HALF, shadow: false });
        }
        for (let k = 0; k < 4; k++) add(g, cyl(0.15, 0.15, 0.25, 6), 0x8a8d90, { x: -0.6 + k * 0.4, y: 1.4, z: -0.42 }); // the stock pots
      },
    }),
    who: { 0: { chore: 'tend' }, 1: { chore: 'stir' } },
    touch(R, rng) {
      // straw mats laid under the desks
      const t = new THREE.Group();
      for (let k = 0; k < 3; k++) add(t, box(1.0, 0.012, 2.0), tone(K.mat, 0.95 + k * 0.04), { x: -1.0 + k * 1.0, y: 0.006, shadow: false });
      R.add(t, 4.0, 5.0, 0, 'front');
    },
    demo: (g) => {
      brushes(g, -0.1, 0, 0);
      add(g, box(0.2, 0.004, 0.28), K.paper, { x: 0.15, y: 0.002 });
    },
  },
  tsukamoto: {
    s1: (rng) => {
      // the moon window over the tea table: a round frame in the far wall
      const g = lowTable(rng, {
        top: K.woodDark, w: 0.75, d: 0.55, h: 0.3,
        fill(gg, y) {
          add(gg, ball(0.08), 0x4a5a4a, { x: 0.15, y: y + 0.07, z: 0.05 }); // the iron pot
          for (let k = 0; k < 3; k++) cupAt(gg, -0.05 + k * 0.15, y, 0.22, 0xd8d0b8, 0.035, 0.05);
        },
      });
      add(g, new THREE.TorusGeometry(0.62, 0.07, 4, 16), K.woodDark, { y: 1.75, z: -0.52 });
      add(g, cyl(0.6, 0.6, 0.02, 9), 0xe8e4d0, { y: 1.75, z: -0.55, rx: HALF, shadow: false });
      for (let k = -1; k <= 1; k++) add(g, box(0.02, 1.1, 0.01), K.woodDark, { x: k * 0.3, y: 1.75, z: -0.53, shadow: false });
      return g;
    },
    s2: (rng) => {
      const g = newsstand(rng, { color: 0x3a3a4a, comics: true, roof: false });
      // the timetables, a stack of them on top
      for (let k = 0; k < 3; k++) add(g, box(0.25, 0.03, 0.18), [0xe8e0c8, 0x6ab0d8, 0xe8e0c8][k], { x: 0.55, y: 1.05 + k * 0.03, z: -0.2 });
      return g;
    },
    who: { 0: { seat: 0.22, at: [-0.68, 0.05], face: [0.15, 0.05], woman: true }, 1: { chore: 'reach' } },
    touch(R, rng) {
      const t = new THREE.Group();
      for (let k = 0; k < 2; k++) add(t, box(1.0, 0.012, 2.0), tone(K.mat, 0.95 + k * 0.05), { x: -0.5 + k * 1.0, y: 0.006, shadow: false });
      R.add(t, 4.4, 5.0, 0, 'front');
    },
    demo: (g) => {
      add(g, box(0.09, 0.01, 0.055), K.white, { y: 0.005 }); // a business card, given with both hands
      add(g, cyl(0.04, 0.035, 0.06, 6), 0xd8d0b8, { x: 0.2, y: 0.03 });
    },
  },

  // ============ the Moon Gate Pavilion ============
  ouyang: {
    s1: (rng) => writingDesk(rng, {
      h: 0.76, top: 0x5a2a1e, sheets: 3, sheet: 0xf0e0c0,
      fill(g, y) {
        brushes(g, 0.4, y, -0.15);
        add(g, box(0.4, 0.004, 0.5), 0x9a9a8a, { x: 0.45, y: y + 0.003, z: 0.08, shadow: false }); // the water-writing cloth
        for (let k = 0; k < 3; k++) add(g, box(0.06, 0.004, 0.06), 0x5a5a4a, { x: 0.38 + k * 0.08, y: y + 0.006, z: 0.0 + k * 0.08, shadow: false });
      },
    }),
    s2: (rng) => produceStall(rng, { produce: [K.lychee, K.peach, K.orange, K.apple], awning: [0xc0302a, 0xf2c230] }),
    who: { 0: { chore: 'tend', role: 'student' }, 1: { chore: 'basket' } },
    touch(R) {
      // the four tones painted over the board: level, rising, dipping, falling
      const t = new THREE.Group();
      const tones = [[0xe84a3a, [[0, 0.3], [1, 0.3]]], [0x3a8ad8, [[0, 0], [1, 0.3]]], [0x3aa05a, [[0, 0.15], [0.5, 0], [1, 0.3]]], [0xf2a23a, [[0, 0.3], [1, 0]]]];
      tones.forEach(([c, pts], i) => {
        const x0 = -1.8 + i * 0.95;
        for (let k = 0; k < pts.length - 1; k++) {
          const [a, ay] = pts[k];
          const [b, by] = pts[k + 1];
          const dx = (b - a) * 0.7;
          const dy = by - ay;
          add(t, box(Math.hypot(dx, dy), 0.06, 0.01), c, { x: x0 + (a + b) * 0.35, y: 3.35 + (ay + by) / 2, rz: Math.atan2(dy, dx), shadow: false });
        }
      });
      R.add(t, 0.27, 5.0, 0, 'far');
    },
    demo: (g) => {
      brushes(g, -0.1, 0, 0);
      add(g, box(0.25, 0.004, 0.3), 0xf0e0c0, { x: 0.15, y: 0.002 });
    },
  },
  shangguan: {
    s1: (rng) => {
      const g = new THREE.Group();
      const h = tableOn(g, { w: 0.9, round: true, top: 0x5a2a1e, h: 0.72 });
      add(g, ball(0.09, 6, 4), 0x8a4a2a, { y: h + 0.08 }); // the clay pot
      add(g, cyl(0.008, 0.015, 0.1, 4), 0x8a4a2a, { x: 0.1, y: h + 0.1, rz: -1.0 });
      for (let k = 0; k < 5; k++) cupAt(g, Math.cos(k * 1.26) * 0.28, h, Math.sin(k * 1.26) * 0.28, 0xe8e4d8, 0.025, 0.035);
      for (const x of [-0.65, 0.65]) stoolAt(g, x, 0.1, 0.45, 0x5a2a1e);
      return g;
    },
    s2: (rng) => {
      // the street newspaper board: a long glazed case on legs, papers, menus and tickets pinned in it
      const g = new THREE.Group();
      for (const s of [-1, 1]) add(g, box(0.07, 2.0, 0.07), 0x8a2a1e, { x: s * 0.78, y: 1.0, z: -0.3 });
      add(g, box(1.6, 1.1, 0.06), 0x8a2a1e, { y: 1.45, z: -0.32 });
      add(g, box(1.5, 1.0, 0.02), 0xe8e0c8, { y: 1.45, z: -0.28, shadow: false });
      for (let k = 0; k < 4; k++) add(g, box(0.34, 0.9, 0.006), K.paper, { x: -0.54 + k * 0.36, y: 1.45, z: -0.265, shadow: false });
      for (let k = 0; k < 4; k++) for (let r = 0; r < 6; r++) add(g, box(0.26, 0.02, 0.004), K.ink, { x: -0.54 + k * 0.36, y: 1.8 - r * 0.12, z: -0.26, shadow: false });
      add(g, box(0.22, 0.12, 0.006), 0xc0302a, { x: 0.55, y: 1.12, z: -0.258, shadow: false }); // a ticket
      add(g, box(1.7, 0.12, 0.2), 0x2a6a44, { y: 2.06, z: -0.28 }); // its little green roof
      return g;
    },
    who: { 0: { chore: 'pour' }, 1: { chore: 'lean', role: 'visitor' } },
    touch(R) {
      const t = new THREE.Group();
      for (const x of [-0.5, 0.5]) {
        lit(t, cyl(0.2, 0.2, 0.36, 6), 0xe84a3a, { x, y: 2.6 });
        add(t, cyl(0.08, 0.08, 0.05, 6), 0xd8a030, { x, y: 2.8 });
      }
      R.add(t, 6.6, 5.0, 0, 'front');
    },
    demo: (g) => {
      add(g, ball(0.07, 6, 4), 0x8a4a2a, { y: 0.07 });
      for (let k = 0; k < 3; k++) cupAt(g, 0.15 + k * 0.08, 0, 0.1, 0xe8e4d8, 0.022, 0.03);
    },
  },

  // ============ the Morning Calm Pavilion ============
  namgung: {
    s1: (rng) => {
      // the tray of big wooden letter blocks, some stacked into syllables
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.5, d: 0.7, h: 0.74, top: K.woodPale });
      add(g, box(1.3, 0.05, 0.55), K.woodDark, { y: h + 0.025 });
      for (let k = 0; k < 12; k++) {
        const x = -0.55 + (k % 6) * 0.22;
        const z = k < 6 ? -0.12 : 0.12;
        const stack = k % 4 === 0 ? 2 : 1;
        for (let s = 0; s < stack; s++) {
          add(g, box(0.16, 0.12, 0.16), [0xe8c87a, 0xd8b06a, 0xf0d890][(k + s) % 3], { x, y: h + 0.11 + s * 0.12, z, shadow: false });
          add(g, box(0.1, 0.02, 0.005), [0xc0302a, 0x2f5fa8, K.ink][(k + s) % 3], { x, y: h + 0.13 + s * 0.12, z: z + 0.082, shadow: false });
          add(g, box(0.02, 0.07, 0.005), [0xc0302a, 0x2f5fa8, K.ink][(k + s) % 3], { x: x - 0.03, y: h + 0.1 + s * 0.12, z: z + 0.082, shadow: false });
        }
      }
      return g;
    },
    s2: (rng) => {
      // the snack cart: a cart under an orange awning, a hot plate of rice cakes in red sauce, steam
      const g = new THREE.Group();
      add(g, box(1.5, 0.75, 0.6), 0xd86a2a, { y: 0.5 });
      for (const s of [-1, 1]) add(g, cyl(0.15, 0.15, 0.05, 7), K.iron, { x: s * 0.55, y: 0.15, z: 0.31, rx: HALF });
      add(g, box(1.0, 0.06, 0.45), K.steel, { x: -0.15, y: 0.9 });
      for (let k = 0; k < 14; k++) add(g, cyl(0.022, 0.022, 0.12, 5), 0xe8402a, { x: -0.5 + (k % 7) * 0.12, y: 0.95, z: -0.1 + Math.floor(k / 7) * 0.16, rz: HALF, ry: k * 0.5, shadow: false });
      for (const s of [-1, 1]) add(g, box(0.05, 1.4, 0.05), K.woodDark, { x: s * 0.72, y: 1.55, z: -0.25 });
      for (let k = 0; k < 5; k++) add(g, box(0.32, 0.02, 0.9), k % 2 ? 0xf08a2a : 0xf2b04a, { x: -0.64 + k * 0.32, y: 2.25, z: 0.05, rx: 0.2 });
      add(g, box(0.5, 0.35, 0.02), K.white, { x: 0.45, y: 1.45, z: -0.24, shadow: false }); // the price board
      for (let r = 0; r < 3; r++) add(g, box(0.36, 0.025, 0.005), K.ink, { x: 0.45, y: 1.55 - r * 0.09, z: -0.228, shadow: false });
      lit(g, box(0.4, 0.3, 0.02), 0xffe8c8, { x: -0.15, y: 1.15, z: -0.05 }); // the steam, glowing faintly in the light
      return g;
    },
    who: { 0: { chore: 'tend', role: 'student' }, 1: { chore: 'stir' } },
    demo: (g) => {
      add(g, box(0.16, 0.12, 0.16), 0xe8c87a, { y: 0.06 });
      add(g, box(0.16, 0.12, 0.16), 0xd8b06a, { x: 0.2, y: 0.06 });
    },
  },
  hwangbo: {
    s1: (rng) => lowTable(rng, {
      top: 0x6a3a1e, w: 0.95, d: 0.6, h: 0.32,
      fill(g, y) {
        // rice and soup, and the many small side dishes between
        for (const x of [-0.1, 0.35]) {
          add(g, cyl(0.06, 0.04, 0.06, 6), K.steel, { x, y: y + 0.03, z: 0.25 });
          add(g, cyl(0.07, 0.05, 0.06, 6), 0x6a3a1e, { x: x + 0.12, y: y + 0.03, z: 0.25 });
        }
        const dishes = [0xd8402a, 0x3f8a3a, 0xe8c87a, 0xd86a2a, 0x8a6a2a, 0x3f8a3a, 0xf2e8c0];
        dishes.forEach((c, k) => {
          const x = -0.2 + (k % 4) * 0.17;
          const z = k < 4 ? -0.08 : 0.08;
          add(g, cyl(0.045, 0.035, 0.03, 7), K.white, { x, y: y + 0.015, z, shadow: false });
          add(g, cyl(0.035, 0.035, 0.012, 7), c, { x, y: y + 0.035, z, shadow: false });
        });
      },
    }),
    s2: (rng) => {
      const g = new THREE.Group();
      bookShelf(g, rng, { w: 1.5, h: 1.6, z: -0.58, rows: 4 });
      papersOn(g, rng, { y: 0.35, z: 0.0, n: 5, w: 1.3, colors: [0xe84a3a, 0x3a8ad8, 0xf2c230, K.paper] });
      add(g, box(0.09, 0.17, 0.012), K.ink, { x: 0.5, y: 1.28, z: -0.22, rx: -0.2 }); // the phone, and its messages
      lit(g, box(0.075, 0.15, 0.004), 0xbfe8ff, { x: 0.5, y: 1.28, z: -0.212, rx: -0.2 });
      return g;
    },
    who: { 0: { seat: 0.22, at: [-0.68, 0.05], face: [0.15, 0.05], woman: true }, 1: { chore: 'reach' } },
    touch(R, rng) {
      const t = new THREE.Group();
      panel(t, { w: 0.7, h: 1.1, y: 1.7, color: 0xe8dcc0 });
      add(t, box(0.18, 0.1, 0.01), 0x2a2a3a, { x: 0.1, y: 2.0, z: 0.03, shadow: false }); // the magpie
      add(t, box(0.35, 0.22, 0.01), 0xd8803a, { x: -0.05, y: 1.45, z: 0.03, shadow: false }); // the tiger
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      add(g, cyl(0.06, 0.04, 0.06, 6), K.steel, { y: 0.03 });
      add(g, box(0.01, 0.01, 0.22), K.steel, { x: 0.12, y: 0.01 });
      add(g, box(0.01, 0.01, 0.22), K.steel, { x: 0.14, y: 0.01 });
    },
  },

  // ============ the Marigold Pavilion ============
  bhatnagar: {
    s1: (rng) => writingDesk(rng, {
      h: 0.7, top: K.woodPale, sheets: 0,
      fill(g, y) {
        for (let k = 0; k < 4; k++) {
          add(g, box(0.28, 0.02, 0.2), K.slate, { x: -0.55 + k * 0.32, y: y + 0.01, z: -0.08 }); // the writing slates
          add(g, box(0.1, 0.005, 0.02), K.chalk, { x: -0.55 + k * 0.32, y: y + 0.022, z: -0.08, shadow: false });
        }
        add(g, box(0.7, 0.04, 0.3), K.brass, { x: 0.0, y: y + 0.02, z: 0.18 }); // the tray of rice flour, a letter traced in it
        add(g, box(0.64, 0.01, 0.24), 0xf6f2e8, { x: 0.0, y: y + 0.045, z: 0.18, shadow: false });
        add(g, box(0.4, 0.006, 0.02), 0xc8c0b0, { x: 0.0, y: y + 0.051, z: 0.12, shadow: false });
        add(g, box(0.02, 0.006, 0.14), 0xc8c0b0, { x: 0.05, y: y + 0.051, z: 0.19, shadow: false });
      },
    }),
    s2: (rng) => shopCounter(rng, {
      body: 0x2f7a6a, top: K.woodPale, shelf: false,
      fill(g, h) {
        add(g, box(0.36, 0.2, 0.3), K.iron, { x: -0.45, y: h + 0.1, z: 0 }); // the stove
        add(g, cyl(0.12, 0.15, 0.2, 6), K.steel, { x: -0.45, y: h + 0.3, z: 0 }); // the kettle
        add(g, cyl(0.012, 0.02, 0.18, 4), K.steel, { x: -0.3, y: h + 0.35, z: 0, rz: -1.0 });
        for (let k = 0; k < 8; k++) cupAt(g, 0.05 + (k % 4) * 0.15, h, k < 4 ? -0.08 : 0.12, K.clay, 0.035, 0.07); // the clay cups
        for (const s of [-1, 1]) add(g, box(0.05, 1.3, 0.05), K.woodDark, { x: s * 0.78, y: 1.6, z: -0.2 });
        for (let k = 0; k < 5; k++) add(g, box(0.32, 0.02, 0.6), k % 2 ? 0xe8a020 : 0xc0302a, { x: -0.64 + k * 0.32, y: 2.25, z: 0.0, rx: 0.15 });
      },
    }),
    who: { 0: { chore: 'tend' }, 1: { chore: 'pour' } },
    touch(R) {
      // the letters strung like a garland over the board
      const t = new THREE.Group();
      for (let k = 0; k < 11; k++) {
        const x = -2.0 + k * 0.4;
        const y = 3.5 - 0.25 * Math.cos(((k - 5) / 5) * HALF);
        add(t, box(0.24, 0.26, 0.01), k % 2 ? 0xf2a23a : 0xe8d8a0, { x, y, shadow: false });
        add(t, box(0.14, 0.025, 0.005), 0xa8323a, { x, y: y + 0.05, z: 0.008, shadow: false });
        add(t, box(0.02, 0.14, 0.005), 0xa8323a, { x: x + 0.04, y: y - 0.02, z: 0.008, shadow: false });
      }
      R.add(t, 0.27, 5.0, 0, 'far');
    },
    demo: (g) => {
      add(g, box(0.28, 0.02, 0.2), K.slate, { y: 0.01 });
      cupAt(g, 0.22, 0, 0.05, K.clay, 0.035, 0.07);
    },
  },
  awasthi: {
    s1: (rng) => {
      // the wide wooden swing on its chains, from a frame; a tray of tea and sweets beside the aunt
      const g = new THREE.Group();
      for (const s of [-1, 1]) {
        add(g, box(0.1, 2.4, 0.1), K.woodDark, { x: s * 0.85, y: 1.2, z: -0.1 });
        add(g, box(0.1, 0.1, 0.7), K.woodDark, { x: s * 0.85, y: 0.05, z: -0.1 });
      }
      add(g, box(1.8, 0.12, 0.12), K.woodDark, { y: 2.4, z: -0.1 });
      add(g, box(1.3, 0.08, 0.6), 0x8a5a2a, { y: 0.45, z: -0.05 }); // the seat
      for (const s of [-1, 1]) for (const z of [-0.3, 0.2]) add(g, box(0.02, 1.9, 0.02), K.brass, { x: s * 0.6, y: 1.45, z: z - 0.05, shadow: false });
      add(g, box(1.2, 0.12, 0.5), 0xc0302a, { y: 0.55, z: -0.05, shadow: false }); // its cushion
      add(g, box(0.36, 0.03, 0.26), K.brass, { x: 0.38, y: 0.6, z: 0.0 }); // the tray
      cupAt(g, 0.3, 0.62, 0.0, K.clay, 0.03, 0.06);
      for (let k = 0; k < 3; k++) add(g, ball(0.03, 5, 3), 0xf2c87a, { x: 0.42 + k * 0.05, y: 0.65, z: 0.06, shadow: false });
      return g;
    },
    s2: (rng) => {
      // the wall of hand-painted film posters, the painter's easel and pots before it
      const g = new THREE.Group();
      add(g, box(1.7, 2.1, 0.05), 0xd8c8a0, { y: 1.15, z: -0.55 });
      const hues = [0xe84a3a, 0x3a8ad8, 0xf2a23a, 0x8a3ad8, 0x3aa05a, 0xe8c83a];
      for (let k = 0; k < 6; k++) {
        const x = -0.55 + (k % 3) * 0.55;
        const y = 1.65 - Math.floor(k / 3) * 0.75;
        add(g, box(0.48, 0.68, 0.015), hues[k], { x, y, z: -0.52, shadow: false });
        add(g, ball(0.08, 5, 3), 0xd8a878, { x, y: y + 0.12, z: -0.5, shadow: false }); // a star's face
        add(g, box(0.36, 0.05, 0.006), K.white, { x, y: y - 0.22, z: -0.51, shadow: false });
      }
      papersOn(g, rng, { y: 0.4, z: -0.45, n: 4, w: 1.2, tilt: 0, h: 0.3 });
      // the easel, a fresh poster half painted, the pots
      add(g, box(0.05, 1.5, 0.05), K.woodPale, { x: 0.45, y: 0.75, z: 0.25, rx: -0.15 });
      add(g, box(0.6, 0.8, 0.03), K.white, { x: 0.45, y: 1.2, z: 0.2, rx: -0.15 });
      add(g, box(0.3, 0.5, 0.01), 0xe84a3a, { x: 0.35, y: 1.25, z: 0.22, rx: -0.15, shadow: false });
      for (let k = 0; k < 4; k++) cupAt(g, -0.1 + k * 0.1, 0.0, 0.35, hues[k], 0.04, 0.08);
      return g;
    },
    who: { 0: { seat: 0.55, at: [0, -0.05], face: 'room', woman: true }, 1: { chore: 'tend' } },
    touch(R) {
      // a peacock in tiles over the door side of the far wall
      const t = new THREE.Group();
      add(t, ball(0.12, 6, 4), 0x2a5ab0, { y: 1.9, z: 0.04 });
      add(t, ball(0.06, 6, 4), 0x2a5ab0, { y: 2.12, z: 0.04 });
      for (let k = 0; k < 7; k++) {
        const a = -0.9 + k * 0.3;
        add(t, box(0.07, 0.55, 0.01), 0x2a8a6a, { x: Math.sin(a) * 0.3, y: 1.75 + Math.cos(a) * 0.3, rz: -a, shadow: false });
        add(t, ball(0.04, 5, 3), 0x2a5ab0, { x: Math.sin(a) * 0.56, y: 1.75 + Math.cos(a) * 0.56, z: 0.01, shadow: false });
      }
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      add(g, box(0.3, 0.02, 0.2), K.brass, { y: 0.01 });
      for (let k = 0; k < 3; k++) add(g, ball(0.03, 5, 3), 0xf2c87a, { x: -0.08 + k * 0.08, y: 0.04 });
    },
  },

  // ============ the Jasmine Court ============
  sabbagh: {
    s1: (rng) => writingDesk(rng, {
      h: 0.72, top: 0x5a3a24, sheets: 4,
      fill(g, y) {
        for (let k = 0; k < 4; k++) for (let q = 0; q < 4; q++) add(g, box(0.2, 0.003, 0.004), 0x8a8aa0, { x: -0.5 + k * 0.33, y: y + 0.006, z: -0.08 + q * 0.06, shadow: false }); // the ruled lines
        for (let k = 0; k < 3; k++) add(g, cyl(0.006, 0.008, 0.22, 4), K.straw, { x: 0.45 + k * 0.03, y: y + 0.01, z: -0.2, rx: HALF, ry: 0.3, shadow: false }); // the reed pens
        add(g, cyl(0.04, 0.045, 0.06, 7), 0x1a1a3a, { x: 0.6, y: y + 0.03, z: 0.15 }); // the ink
      },
    }),
    s2: (rng) => produceStall(rng, {
      produce: [0xc0402a, 0xe8a020, 0x6a3a1e, 0x8a5a2a], awning: [0x2f6a5a, 0xe8d8b0], cards: true,
      extra(g, h) {
        // the brass scales, hanging from their beam
        add(g, cyl(0.015, 0.015, 0.6, 4), K.brass, { x: 0.0, y: h + 0.75, z: 0.3 });
        add(g, box(0.5, 0.02, 0.02), K.brass, { x: 0.0, y: h + 1.05, z: 0.3 });
        for (const s of [-1, 1]) add(g, cyl(0.09, 0.06, 0.03, 6), K.brass, { x: s * 0.24, y: h + 0.7, z: 0.3 });
        add(g, box(0.5, 0.3, 0.35), 0xb8a57a, { x: -0.55, y: 0.15, z: 0.45 }); // a sack of coffee beans at its foot
      },
    }),
    who: { 0: { chore: 'tend' }, 1: { chore: 'tally' } },
    touch(R) {
      const t = new THREE.Group();
      // a carved lattice panel on the far wall
      add(t, box(1.0, 1.4, 0.04), 0x5a3a24, { y: 1.7 });
      for (let k = 0; k < 5; k++) {
        add(t, box(0.03, 1.3, 0.02), 0x3a2416, { x: -0.4 + k * 0.2, y: 1.7, z: 0.03, shadow: false });
        add(t, box(0.9, 0.03, 0.02), 0x3a2416, { y: 1.1 + k * 0.3, z: 0.03, shadow: false });
      }
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      add(g, cyl(0.006, 0.008, 0.22, 4), K.straw, { y: 0.01, rx: HALF });
      add(g, box(0.25, 0.004, 0.3), K.paper, { x: 0.15, y: 0.002 });
    },
  },
  zaytoun: {
    s1: (rng) => {
      // the coffee corner: a cushioned bench along the wall, the brass tray on its low stand, the dallah, cups, dates
      const g = new THREE.Group();
      add(g, box(1.7, 0.32, 0.5), 0x8a5a3a, { y: 0.16, z: -0.33 });
      add(g, box(1.7, 0.1, 0.5), 0xa8323e, { y: 0.37, z: -0.33 });
      add(g, box(1.7, 0.5, 0.12), 0xc0503a, { y: 0.65, z: -0.54 });
      add(g, cyl(0.05, 0.05, 0.3, 6), K.woodDark, { x: 0.3, y: 0.15, z: 0.3 });
      add(g, cyl(0.32, 0.32, 0.03, 8), K.brass, { x: 0.3, y: 0.32, z: 0.3 });
      add(g, cyl(0.06, 0.1, 0.18, 6), K.brass, { x: 0.3, y: 0.43, z: 0.3 }); // the long-spouted pot
      add(g, new THREE.ConeGeometry(0.05, 0.12, 8), K.brass, { x: 0.3, y: 0.58, z: 0.3 });
      add(g, cyl(0.01, 0.02, 0.2, 4), K.brass, { x: 0.42, y: 0.5, z: 0.3, rz: -1.0 });
      for (let k = 0; k < 4; k++) cupAt(g, 0.3 + Math.cos(k * 1.6) * 0.2, 0.335, 0.3 + Math.sin(k * 1.6) * 0.2, K.white, 0.02, 0.035);
      add(g, cyl(0.07, 0.06, 0.03, 6), K.white, { x: 0.12, y: 0.35, z: 0.42 });
      for (let k = 0; k < 4; k++) add(g, ball(0.02, 5, 3), 0x5a2a16, { x: 0.1 + k * 0.02, y: 0.37, z: 0.42, shadow: false });
      return g;
    },
    s2: (rng) => newsstand(rng, { color: 0x2f5a6a }),
    who: { 0: { seat: 0.42, at: [-0.4, -0.3], face: 'room', woman: true }, 1: { chore: 'tally' } },
    touch(R, rng) {
      // more cushioned benches along the front wall
      const t = new THREE.Group();
      add(t, box(2.6, 0.32, 0.5), 0x8a5a3a, { y: 0.16 });
      add(t, box(2.6, 0.1, 0.5), 0xa8323e, { y: 0.37 });
      for (let k = 0; k < 4; k++) cushionAt(t, -0.95 + k * 0.63, -0.12, { y: 0.42, w: 0.5, d: 0.2, h: 0.4, color: [0xe8a020, 0x2f6a5a][k % 2] });
      R.add(t, 4.4, 0.5, 0, 'back');
      R.solid(4.4, 0.5, { hu: 1.3, hv: 0.25 }, 0.8);
    },
    demo: (g) => {
      add(g, cyl(0.05, 0.08, 0.14, 6), K.brass, { y: 0.07 });
      add(g, new THREE.ConeGeometry(0.04, 0.1, 8), K.brass, { y: 0.19 });
    },
  },

  // ============ the Birchwood Pavilion ============
  ryabinina: {
    s1: (rng) => {
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.5, d: 0.7, h: 0.74, top: K.woodPale });
      const paint = [0xc0302a, 0x2f5fa8, 0xf2c230, 0x3a8a4a, K.white];
      for (let k = 0; k < 15; k++) {
        const x = -0.6 + (k % 7) * 0.2;
        const z = k < 7 ? -0.15 : k < 14 ? 0.1 : 0.3;
        add(g, box(0.13, 0.13, 0.13), paint[k % 5], { x, y: h + 0.065 + (k % 5 === 0 ? 0.13 : 0), z, ry: (rng() - 0.5) * 0.4, shadow: false });
        add(g, box(0.07, 0.07, 0.005), paint[(k + 2) % 5], { x, y: h + 0.065 + (k % 5 === 0 ? 0.13 : 0), z: z + 0.067, shadow: false });
      }
      return g;
    },
    s2: (rng) => {
      // the kiosk: a little hut with a window, bread, jars of pickles and honey, price tags
      const g = new THREE.Group();
      add(g, box(1.7, 1.0, 0.75), 0x3a7a5a, { y: 0.5, z: -0.2 });
      for (const s of [-1, 1]) add(g, box(0.3, 1.05, 0.75), 0x3a7a5a, { x: s * 0.7, y: 1.52, z: -0.2 });
      add(g, box(1.7, 0.35, 0.75), 0x3a7a5a, { y: 2.22, z: -0.2 });
      add(g, box(1.85, 0.08, 0.9), 0x2a5a40, { y: 2.43, z: -0.18 });
      add(g, box(1.12, 0.05, 0.4), K.woodPale, { y: 1.02, z: 0.08 }); // the window's sill
      for (let k = 0; k < 4; k++) add(g, ball(0.08), K.rye, { x: -0.45 + k * 0.14, y: 1.1, z: 0.05, shadow: false });
      for (let k = 0; k < 5; k++) {
        add(g, cyl(0.06, 0.06, 0.16, 7), k % 2 ? 0x8aa03a : 0xe0a020, { x: -0.45 + k * 0.22, y: 1.5, z: -0.35 }); // pickles and honey
        add(g, cyl(0.062, 0.062, 0.03, 7), K.brass, { x: -0.45 + k * 0.22, y: 1.6, z: -0.35, shadow: false });
        add(g, box(0.06, 0.04, 0.005), K.white, { x: -0.45 + k * 0.22, y: 1.48, z: -0.288, shadow: false });
      }
      add(g, box(1.1, 0.04, 0.25), K.woodPale, { y: 1.41, z: -0.38 });
      return g;
    },
    who: { 0: { chore: 'tend' }, 1: { chore: 'tally' } },
    touch(R) {
      // carved and painted frames round the window by the station: a touch of the house's own woodwork
      const t = new THREE.Group();
      add(t, box(1.2, 0.12, 0.04), 0xc0302a, { y: 2.55 });
      add(t, box(1.0, 0.08, 0.04), 0x2f5fa8, { y: 2.68 });
      for (let k = 0; k < 6; k++) add(t, new THREE.OctahedronGeometry(0.06, 0), 0xf2c230, { x: -0.5 + k * 0.2, y: 2.47, z: 0.02, shadow: false });
      R.add(t, R.W - 0.27, 2.0, 0, 'board');
    },
    demo: (g) => {
      add(g, box(0.13, 0.13, 0.13), 0xc0302a, { y: 0.065 });
      add(g, cyl(0.05, 0.07, 0.16, 6), 0xc0302a, { x: 0.22, y: 0.08 }); // a nesting doll
      add(g, ball(0.05, 6, 4), 0xc0302a, { x: 0.22, y: 0.2 });
    },
  },
  skvortsov: {
    s1: (rng) => {
      const g = new THREE.Group();
      const h = tableOn(g, { w: 1.3, d: 0.7, h: 0.76, top: K.linen });
      // the samovar: a brass urn on its foot, a teapot warming on its crown
      add(g, cyl(0.1, 0.13, 0.08, 7), K.brass, { x: -0.2, y: h + 0.04 });
      add(g, cyl(0.16, 0.12, 0.34, 7), K.brass, { x: -0.2, y: h + 0.25 });
      add(g, cyl(0.08, 0.14, 0.06, 7), K.brass, { x: -0.2, y: h + 0.45 });
      add(g, ball(0.08), 0xe8e0d0, { x: -0.2, y: h + 0.55 });
      add(g, box(0.06, 0.03, 0.08), K.brass, { x: -0.2, y: h + 0.18, z: 0.17 }); // its tap
      for (const s of [-1, 1]) add(g, box(0.08, 0.03, 0.03), K.woodDark, { x: -0.2 + s * 0.19, y: h + 0.35 });
      for (let k = 0; k < 4; k++) {
        cupAt(g, 0.15 + (k % 2) * 0.16, h, -0.1 + Math.floor(k / 2) * 0.22, 0xc8a050, 0.03, 0.09); // the glasses, in their holders
        add(g, cyl(0.026, 0.026, 0.02, 6), 0x8a3a1e, { x: 0.15 + (k % 2) * 0.16, y: h + 0.08, z: -0.1 + Math.floor(k / 2) * 0.22, shadow: false });
      }
      add(g, cyl(0.05, 0.05, 0.08, 7), 0xa8202a, { x: 0.45, y: h + 0.04, z: 0.1 }); // the jam
      return g;
    },
    s2: (rng) => {
      // the sleeper compartment: its wall with the window, two bunks one over the other, a little table under the window
      const g = new THREE.Group();
      add(g, box(1.75, 2.3, 0.05), 0x6a4a3a, { y: 1.15, z: -0.55 });
      add(g, box(0.8, 0.5, 0.02), 0x9ac8e0, { x: 0.45, y: 1.3, z: -0.52, shadow: false });
      add(g, box(0.9, 0.06, 0.04), K.brass, { x: 0.45, y: 1.03, z: -0.5, shadow: false });
      for (const y of [0.45, 1.65]) {
        add(g, box(1.2, 0.12, 0.6), 0x8a2a2a, { x: -0.25, y, z: -0.22 });
        add(g, box(1.2, 0.05, 0.62), K.woodDark, { x: -0.25, y: y - 0.08, z: -0.22 });
      }
      add(g, box(0.06, 1.7, 0.06), K.steel, { x: 0.36, y: 0.85, z: 0.06 });
      add(g, box(0.4, 0.04, 0.35), K.white, { x: 0.6, y: 0.75, z: -0.32 }); // the little table, and its tea glass
      cupAt(g, 0.6, 0.77, -0.3, 0xc8a050, 0.03, 0.09);
      return g;
    },
    who: { 0: { chore: 'pour' }, 1: { seat: 0.52, at: [-0.3, -0.12], face: 'room' } },
    demo: (g) => {
      cupAt(g, 0, 0, 0, 0xc8a050, 0.035, 0.1);
      add(g, cyl(0.05, 0.07, 0.16, 6), 0xc0302a, { x: 0.22, y: 0.08 });
      add(g, ball(0.05, 6, 4), 0xc0302a, { x: 0.22, y: 0.2 });
    },
  },
};

// a pile of books lying flat
function bookPile(g, x, y, z, rng, n = 3) {
  for (let k = 0; k < n; k++) add(g, box(0.22, 0.05, 0.16), [0x8a2a2a, 0x2a4a7a, 0x3a6a3a][k % 3], { x, y: y + 0.025 + k * 0.05, z, ry: (rng() - 0.5) * 0.5, shadow: false });
}
// a slate of the day's dishes in chalk, its heads underlined
function chalkMenu(g, rng, { w = 0.9, h = 1.2, x = 0, y = 1.7, lines = 7, heads = 0 } = {}) {
  add(g, box(w + 0.08, h + 0.08, 0.04), K.woodDark, { x, y });
  add(g, box(w, h, 0.012), K.slate, { x, y, z: 0.022, shadow: false });
  for (let k = 0; k < lines; k++) {
    const head = heads && k % Math.ceil(lines / heads) === 0;
    const len = head ? w * 0.4 : w * (0.45 + rng() * 0.4);
    add(g, box(len, head ? 0.035 : 0.022, 0.005), head ? 0xf2d27a : K.chalk, { x: x - w / 2 + 0.06 + len / 2, y: y + h / 2 - 0.1 - (k * (h - 0.16)) / lines, z: 0.03, shadow: false });
  }
}
// a panel of painted tiles, blue on white (front toward +z)
export function azulejo(g, { x = 0, y = 1.4, z = 0, cols = 4, rows = 4, s = 0.2, blue = 0x2f5fa8, ry = 0 } = {}) {
  const p = new THREE.Group();
  add(p, box(cols * s + 0.04, rows * s + 0.04, 0.02), 0xf4f2ec, {});
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const cx = (i - (cols - 1) / 2) * s;
    const cy = (j - (rows - 1) / 2) * s;
    add(p, box(s * 0.5, s * 0.5, 0.008), blue, { x: cx, y: cy, z: 0.012, rz: Math.PI / 4, shadow: false });
  }
  p.position.set(x, y, z);
  p.rotation.y = ry;
  g.add(p);
}
// the patio's tiles laid on the floor of the lab third (under the stations, a tile's width from the walls)
function tileFloor(R, colors) {
  const t = new THREE.Group();
  const n = 5;
  const m = 8;
  // a ground of the plain tile, the coloured ones set in it every other place
  add(t, box(n * 0.44, 0.01, m * 0.44), colors[1], { y: 0.005, shadow: false });
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2 === 0 && (i * 3 + j) % 4 < 2) add(t, box(0.42, 0.006, 0.42), colors[(i + j) % colors.length], { x: (i - (n - 1) / 2) * 0.44, y: 0.012, z: (j - (m - 1) / 2) * 0.44, shadow: false });
  R.add(t, R.W - 1.4, 5.8, 0, 'front');
}

// ---------------------------------------------------------------------------------------------------------
// furnishRoom(R, rng): the room's two stations, its demonstration table, its touch and its people
// ---------------------------------------------------------------------------------------------------------

const ROLE_OF = (title = '') => (/student|helper|buddy|calligrapher|fan/.test(title) ? 'student' : /guest|regular|passenger|friend|companion|reader|diner|aunt|grandmother/.test(title) ? 'visitor' : 'worker');

export function furnishRoom(R, rng) {
  const spec = ROOMS[R.id];
  if (!spec) throw new Error(`Manytongues: no furnishing written for room "${R.id}"`);
  // the two stations: each piece stood where its table was, one solid over it
  for (const i of [1, 2]) {
    const make = spec[`s${i}`];
    if (!make || !R.stations[i]) continue;
    const st = R.station(i).clear();
    R.add(make(rng), st.table.u, st.table.v, 0, 'board');
    R.solid(st.table.u - 0.02, st.table.v, { hu: 0.6, hv: 0.85 }, 2.0);
  }
  // the demonstration table: a thing of the language on it
  if (spec.demo) {
    const d = new THREE.Group();
    spec.demo(d, rng);
    const st = R.station(0);
    R.add(d, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
  }
  spec.touch?.(R, rng);
  // the catalogue's people, at the stations it names
  const people = CAT.ROOMS[R.id]?.people ?? [];
  people.forEach((who, n) => {
    const how = spec.who?.[n] ?? {};
    const st = R.station(Math.min(who.at ?? 1, R.stations.length - 1));
    const opts = { woman: how.woman ?? who.woman ?? null, name: who.name, title: who.title, lines: who.lines };
    const role = how.role ?? who.role ?? ROLE_OF(who.title);
    if (how.seat) {
      // seated at the station, in its frame: u = table.u − z, v = table.v + x
      const [ax, az] = how.at;
      const u = st.table.u - az;
      const v = st.table.v + ax;
      const toward = how.face === 'room' ? 'board' : { u: st.table.u - how.face[1], v: st.table.v + how.face[0] };
      R.person(role, u, v, toward, { ...opts, seat: how.seat });
      R.solid(u, v, 0.28, 1.2); // the seat and whoever is in it
    } else {
      R.person(role, st.keeper.u, st.keeper.v, { u: st.table.u, v: st.table.v }, { ...opts, chore: how.chore ?? 'tend' });
    }
  });
}
