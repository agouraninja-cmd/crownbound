import * as THREE from 'three';
import { mesh } from '../meshUtils.js';
import { createBoard } from '../../school/board.js';
import { ROOMS, CLASSES, GEN_ED, genEdCodes } from '../../school/catalogue.js';
import { OAK_DARK, BRASS } from './stone.js';

// The signs of Highstrand: at the foot and the landings of the stairs and where
// the paths meet, saying where the classes are — which hall is up this way, and
// its rooms with the classes taught in each (the owner, 2026-12-02: "signs as you
// go up the stairs as to where the classes are"). The rooms and their classes are
// read from the catalogue (school/catalogue.js ROOMS and CLASSES), so a class moved
// or a hall opened is on the signs at the next load. A room says which hall it is
// in with `hall` ('cs' the Hall of Computer Science, 'en' the Scriptorium); a room
// with none is the Hall of Computer Science's (the first four were written before
// there was a second hall).
//
//   HALLS                       { cs, en }: each hall's name for a sign
//   GEN_ED_LINE                 'Gen Ed: ENG 101 and 102' (the classes every major takes)
//   roomsOf(hall)               [{ id, name, floor, codes: 'CS 101, CS 103' }], ground floor first
//   hallLines(hall)             the lines of a hall's sign: its rooms and their classes
//   signpost(g, signs, colliders, { x, y, z, ry, title, lines, width })   a board on two oak posts
//     ry turns it as Object3D.rotation.y does: 0 faces +z (south), PI/2 faces +x (east)

export const HALLS = {
  en: { name: 'The Scriptorium', short: 'English', sub: 'Hall of English' },
  math: { name: 'Hall of Mathematics & Physics', short: 'Math & Physics', sub: 'Mathematics · Physics' },
  grad: { name: 'The Graduate College', short: 'Graduate College', sub: 'In the Belvedere: the Round Room' },
  alembic: { name: 'The Alembic', short: 'Natural Sciences', sub: 'Chemistry · Biology · Earth Science' },
  agora: { name: 'The Agora', short: 'Social Sciences', sub: 'Psychology · Justice · Politics · Society' },
  herald: { name: 'The Herald House', short: 'Communication', sub: 'Speaking · Journalism · Media' },
  atheneum: { name: 'The Atheneum', short: 'Humanities', sub: 'History · Philosophy · Religion' },
  theater: { name: 'The Great Theater', short: 'The Arts', sub: 'Art · Music · Theater' },
  // (the Hall of Computer Science is on its own peak now: the kit signs it there)
  cs: { name: 'Hall of Computer Science', short: 'Computer Science', sub: 'Computer Science · Software Engineering' },
};

// general education: taught downstairs in the Scriptorium, taken by every major
export const GEN_ED_LINE = `Gen Ed: ${genEdCodes()}`;

const hallOf = (room) => room.hall ?? 'cs';
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// 'CS 201', 'CS 202', 'CS 203' → 'CS 201–203'; 'CS 101', 'CS 103' → 'CS 101, CS 103'
export function codeList(codes) {
  const parsed = codes.map((c) => {
    const m = /^(.*?)(\d+)$/.exec(c);
    return m ? { pre: m[1], n: +m[2], c } : { pre: c, n: NaN, c };
  });
  parsed.sort((a, b) => (a.pre === b.pre ? a.n - b.n : a.pre < b.pre ? -1 : 1));
  const out = [];
  for (let i = 0; i < parsed.length; ) {
    let j = i;
    while (j + 1 < parsed.length && parsed[j + 1].pre === parsed[i].pre && parsed[j + 1].n === parsed[j].n + 1) j++;
    if (j - i >= 2) out.push(`${parsed[i].c}–${parsed[j].n}`);
    else for (let k = i; k <= j; k++) out.push(parsed[k].c);
    i = j + 1;
  }
  return out.join(', ');
}

export function roomsOf(hall) {
  return Object.entries(ROOMS)
    .filter(([, r]) => hallOf(r) === hall)
    .map(([id, r]) => ({ id, name: r.name, floor: r.floor ?? 0, codes: codeList(CLASSES.filter((c) => c.room === id).map((c) => c.code)) }))
    .sort((a, b) => a.floor - b.floor);
}

// a hall's rooms, ground floor first, then upstairs: "The Lantern Room: CS 101, CS 103",
// "Upstairs, the Ivy Room: CS 201–203" (only: one floor's rooms, with no "Upstairs").
// A line that would run past a sign's width (about 40 letters) is said shorter:
// "Ivy Room (up): CS 201–203, SE 201–203".
const SIGN_LINE = 40;
export function hallLines(hall, { only = null } = {}) {
  const rooms = roomsOf(hall).filter((r) => only === null || r.floor === only);
  if (!rooms.length) return ['Classes opening soon'];
  const line = (r, short) => {
    const codes = r.codes ? `: ${r.codes}` : '';
    if (!short) return `${r.floor && only === null ? `Upstairs, ${r.name}` : cap(r.name)}${codes}`;
    return `${cap(r.name.replace(/^the /, ''))}${r.floor && only === null ? ' (up)' : ''}${codes}`;
  };
  // the whole sign in one form or the other, so its lines read alike
  const short = rooms.some((r) => line(r, false).length > SIGN_LINE);
  return rooms.map((r) => line(r, short));
}

// A board on two oak posts, its top capped. The lines are kept short (about 40 letters).
export function signpost(g, signs, colliders, { x, y = 0, z, ry = 0, title, lines = [], width = 2.6, posts = true }) {
  const rows = (title ? 1 : 0) + lines.length;
  const px = Math.round(150 + 52 * lines.length + (title ? 0 : -60));
  const height = Math.max(0.7, (width * px) / 1024);
  const board = createBoard({ width, height, frame: 0x8a6a3a });
  const mid = y + 1.05 + height / 2;
  board.group.position.set(x, mid, z);
  board.group.rotation.y = ry;
  board.write({ title, lines }, { atOnce: true });
  signs.push(board);
  const ax = Math.cos(ry); // along the board
  const az = -Math.sin(ry);
  const bx = -Math.sin(ry) * 0.08; // a hand behind it
  const bz = -Math.cos(ry) * 0.08;
  if (posts) {
    for (const s of [-1, 1]) {
      const qx = x + ax * s * (width / 2 + 0.02) + bx;
      const qz = z + az * s * (width / 2 + 0.02) + bz;
      g.add(mesh(new THREE.BoxGeometry(0.14, mid + height / 2 + 0.2 - y, 0.14), OAK_DARK, { x: qx, y: (y + mid + height / 2 + 0.2) / 2, z: qz, ry }));
      g.add(mesh(new THREE.ConeGeometry(0.13, 0.18, 4), BRASS, { x: qx, y: mid + height / 2 + 0.29, z: qz, ry: ry + Math.PI / 4 }));
    }
    // a little roof of oak over the board, against the rain
    g.add(mesh(new THREE.BoxGeometry(width + 0.4, 0.07, 0.34), OAK_DARK, { x: x + bx * 0.5, y: mid + height / 2 + 0.16, z: z + bz * 0.5, ry }));
  }
  for (const s of [-0.5, 0, 0.5]) colliders.push({ x: x + ax * s * width * 0.9, z: z + az * s * width * 0.9, r: 0.32, y0: y - 0.5, y1: y + 2.6 });
  void rows;
  return board;
}
