import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bake } from '../meshUtils.js';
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
//   signpost(g, signs, colliders, { x, y, z, ry, title, lines, width })   a board on two oak posts, painted both sides
//     ry turns it as Object3D.rotation.y does: 0 faces +z (south), PI/2 faces +x (east)
//   createSign({ width, height, frame, twoSided, body })   a sign's board alone (a name over a door, a board on a
//     wall): { group, write({ title, lines }), wipe, update, content, canvas } — group faces +z about its middle,
//     its painted face (and back, twoSided) ONE mesh; body false leaves the oak board out of it, for a builder
//     that bakes it with the scenery (signBody) — a signpost's, so that from afar, where a place hides the
//     painted words (a canvas each: a draw call apiece), the board is still there (the owner, 2026-12-12: "the
//     signs are all weird" — they were a classroom's chalk slate on posts, chalk and ledge and all, their words
//     bunched in a corner, and from afar or behind an empty frame)
//   signBody(g, { x, y, z, ry, width, height, frame, twoSided })   that oak board, its frame and its paint, added
//     to g (baked with it) where a createSign of the same size stands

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

// ---------- a sign's board ----------

const PX = 1024; // the canvas's width; its height keeps the board's proportions
const PAINT = '#2c4639'; // the board's ground: a deep green, painted on oak planks
const CREAM = '#f4ecd6'; // the words
const GILT = '#ecc66e'; // the title, and the line inset round the edge
const TITLE_FONT = (px) => `bold ${px}px 'IM Fell English', Georgia, serif`;
const LINE_FONT = (px) => `${px}px Georgia, 'Times New Roman', serif`;
const SIGN_LETTER = 0.12; // how tall a sign's words are, in the world, when there is room (a title half again)

// how wide a run of words is at the context's font (a plain-node stand-in has no measure: a fair guess then)
function widthOf(c, text, px) {
  const w = c.measureText?.(text)?.width;
  return Number.isFinite(w) ? w : String(text).length * px * 0.5;
}

// words wrapped to a width, at the context's font — a class's code never broken ("PHYS 202" kept on one row)
function wrapTo(c, text, max, px) {
  const words = String(text).replace(/\b([A-Z]{2,}) (\d)/g, '$1\u00a0$2').split(/ +/).filter(Boolean);
  const rows = [];
  let row = '';
  for (const w of words) {
    const test = row ? `${row} ${w}` : w;
    if (row && widthOf(c, test, px) > max) {
      rows.push(row);
      row = w;
    } else row = test;
  }
  if (row) rows.push(row);
  return rows;
}

// the oak board of a sign: a slab with a raised frame round its face, and the face's paint (what is seen from afar,
// where the painted words are not drawn) — as pieces about the board's middle, facing +z
function bodyPieces(width, height, frame, twoSided) {
  const pieces = [[new THREE.BoxGeometry(width + 0.1, height + 0.1, 0.07), frame, 0, 0, 0.02, true]];
  for (const [w, h, bx, by] of [
    [width + 0.18, 0.08, 0, height / 2 + 0.05],
    [width + 0.18, 0.08, 0, -height / 2 - 0.05],
    [0.08, height + 0.18, -width / 2 - 0.05, 0],
    [0.08, height + 0.18, width / 2 + 0.05, 0],
  ]) pieces.push([new THREE.BoxGeometry(w, h, 0.1), frame, bx, by, 0.03, true]);
  pieces.push([new THREE.BoxGeometry(width, height, 0.005), 0x2c4639, 0, 0, 0.057, false]);
  if (twoSided) pieces.push([new THREE.BoxGeometry(width, height, 0.005), 0x2c4639, 0, 0, -0.017, false]);
  return pieces;
}

export function signBody(g, { x, y, z, ry = 0, width, height, frame = 0x8a6a3a, twoSided = false }) {
  const c = Math.cos(ry);
  const s = Math.sin(ry);
  for (const [geo, color, bx, by, bz, shadow] of bodyPieces(width, height, frame, twoSided)) {
    g.add(mesh(geo, color, { x: x + bx * c + bz * s, y: y + by, z: z - bx * s + bz * c, ry, shadow }));
  }
}

export function createSign({ width = 2.6, height = 1, frame = 0x8a6a3a, twoSided = false, body: withBody = true } = {}) {
  const H = Math.round((PX * height) / width);
  const ppm = PX / width; // canvas pixels to a metre of board
  const canvas = document.createElement('canvas');
  canvas.width = PX;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const group = new THREE.Group();
  // the board itself (unless its builder bakes it with the scenery: signBody)
  if (withBody) {
    const body = new THREE.Group();
    for (const [geo, color, bx, by, bz, shadow] of bodyPieces(width, height, frame, twoSided)) body.add(mesh(geo, color, { x: bx, y: by, z: bz, shadow }));
    bake(body);
    group.add(body);
  }
  // the painted face — and its back, for a sign that stands free (the same paint, read rightly from behind): one mesh
  const front = new THREE.PlaneGeometry(width, height);
  front.translate(0, 0, 0.062);
  let faces = front;
  if (twoSided) {
    const back = new THREE.PlaneGeometry(width, height);
    back.rotateY(Math.PI);
    back.translate(0, 0, -0.022);
    faces = mergeGeometries([front, back], false);
  }
  group.add(new THREE.Mesh(faces, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })));

  let shown = null;

  // the ground: planks of oak under green paint, worn a little at their seams, a gilt line inset round the edge
  function ground() {
    ctx.fillStyle = PAINT;
    ctx.fillRect(0, 0, PX, H);
    const planks = Math.max(2, Math.round(height / 0.22));
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < planks; i++) {
      const y0 = (H * i) / planks;
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rnd() * 0.035})`;
      ctx.fillRect(0, y0, PX, H / planks);
      if (i) {
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.fillRect(0, y0 - 1.5, PX, 3);
      }
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = `rgba(0,0,0,${0.04 + rnd() * 0.05})`;
        ctx.lineWidth = 1 + rnd() * 2;
        const gy = y0 + (H / planks) * (0.15 + rnd() * 0.7);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(PX * 0.3, gy + (rnd() - 0.5) * 10, PX * 0.7, gy + (rnd() - 0.5) * 10, PX, gy + (rnd() - 0.5) * 8);
        ctx.stroke();
      }
    }
    const inset = Math.max(10, Math.min(PX, H) * 0.045);
    ctx.strokeStyle = 'rgba(236,198,110,0.75)';
    ctx.lineWidth = Math.max(3, inset * 0.18);
    ctx.strokeRect(inset, inset, PX - inset * 2, H - inset * 2);
  }

  // The words laid out to fill the board: as large as they fit (no larger than a sign's letters want), the title
  // centred, the lines a block of their own centred under it, each long one wrapped with its bullet hanging.
  function lay({ title = '', lines = [] } = {}) {
    const padX = PX * 0.07;
    const padY = Math.max(H * 0.14, 22);
    const innerW = PX - padX * 2;
    const innerH = H - padY * 2;
    const onlyTitle = title && !lines.length;
    const most = onlyTitle ? Math.min(ppm * SIGN_LETTER * 2.2, innerH * 0.8) : Math.min(ppm * SIGN_LETTER, innerH * 0.32);
    const fewest = ppm * 0.035;
    const bullet = (s) => s * 1.05;
    let plan = null;
    for (let s = most; s >= fewest; s *= 0.95) {
      const ts = onlyTitle ? s : s * 1.45;
      ctx.font = TITLE_FONT(ts);
      const tRows = title ? wrapTo(ctx, title, innerW, ts) : [];
      ctx.font = LINE_FONT(s);
      const lRows = lines.map((l) => wrapTo(ctx, l, innerW - bullet(s), s));
      const tallness = tRows.length * ts * 1.12 + (tRows.length && lRows.length ? s * 0.55 : 0) + lRows.reduce((n, r) => n + r.length, 0) * s * 1.3 + Math.max(0, lRows.length - 1) * s * 0.18;
      const fits = tRows.length <= 2 && tallness <= innerH;
      plan = { s, ts, tRows, lRows, tallness };
      if (fits) break;
    }
    ground();
    const { s, ts, tRows, lRows, tallness } = plan;
    let y = padY + Math.max(0, (innerH - tallness) / 2);
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = Math.max(2, s * 0.08);
    ctx.shadowOffsetY = Math.max(1, s * 0.04);
    ctx.textAlign = 'center';
    ctx.fillStyle = GILT;
    ctx.font = TITLE_FONT(ts);
    for (const r of tRows) {
      y += ts * 0.9;
      ctx.fillText(r, PX / 2, y);
      y += ts * 0.22;
    }
    if (tRows.length && lRows.length) y += s * 0.55;
    // the lines: a left-aligned block, centred as a whole
    ctx.font = LINE_FONT(s);
    const blockW = Math.min(innerW, Math.max(0, ...lRows.flat().map((r) => widthOf(ctx, r, s))) + bullet(s));
    const x0 = (PX - blockW) / 2;
    ctx.textAlign = 'left';
    lRows.forEach((rows, i) => {
      if (i) y += s * 0.18;
      rows.forEach((r, k) => {
        y += s * 1.0;
        if (k === 0 && lRows.length > 1) {
          ctx.fillStyle = GILT;
          ctx.fillText('•', x0, y);
        }
        ctx.fillStyle = CREAM;
        ctx.fillText(r, x0 + (lRows.length > 1 ? bullet(s) : (blockW - widthOf(ctx, r, s)) / 2), y);
        y += s * 0.3;
      });
    });
    ctx.shadowColor = 'transparent';
    texture.needsUpdate = true;
  }

  function write(content) {
    shown = content;
    lay(content);
  }
  function wipe() {
    shown = null;
    ground();
    texture.needsUpdate = true;
  }
  wipe();
  // the fonts may come in after the first painting: it is painted again once they are
  document.fonts?.ready?.then?.(() => shown && lay(shown));
  return { group, write, wipe, update() {}, get content() { return shown; }, canvas };
}

// A board on two oak posts, its top capped, painted on both sides. The lines are kept short (about 40 letters).
export function signpost(g, signs, colliders, { x, y = 0, z, ry = 0, title, lines = [], width = 2.6, posts = true }) {
  // as tall as its words want at a sign's letter (wrapped lines and all, by a rough measure), within reason
  const perRow = Math.max(12, Math.floor((width * 0.86) / (SIGN_LETTER * 0.5)));
  const rows = lines.reduce((n, l) => n + Math.max(1, Math.ceil(String(l).length / perRow)), 0);
  const height = Math.min(2.2, Math.max(0.62, (title ? SIGN_LETTER * 1.45 * 1.12 + (rows ? SIGN_LETTER * 0.55 : 0) : 0) + rows * SIGN_LETTER * 1.3 + 0.26));
  const board = createSign({ width, height, frame: 0x8a6a3a, twoSided: posts, body: false });
  const mid = y + 1.05 + height / 2;
  signBody(g, { x, y: mid, z, ry, width, height, frame: 0x8a6a3a, twoSided: posts }); // (baked with the posts: there from afar too)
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
      const qx = x + ax * s * (width / 2 + 0.13) + bx; // (outside the board's frame)
      const qz = z + az * s * (width / 2 + 0.13) + bz;
      g.add(mesh(new THREE.BoxGeometry(0.14, mid + height / 2 + 0.2 - y, 0.14), OAK_DARK, { x: qx, y: (y + mid + height / 2 + 0.2) / 2, z: qz, ry }));
      g.add(mesh(new THREE.ConeGeometry(0.13, 0.18, 4), BRASS, { x: qx, y: mid + height / 2 + 0.29, z: qz, ry: ry + Math.PI / 4 }));
    }
    // a little roof of oak over the board, against the rain
    g.add(mesh(new THREE.BoxGeometry(width + 0.6, 0.07, 0.34), OAK_DARK, { x: x + bx * 0.5, y: mid + height / 2 + 0.16, z: z + bz * 0.5, ry }));
  }
  for (const s of [-0.5, 0, 0.5]) colliders.push({ x: x + ax * s * width * 0.9, z: z + az * s * width * 0.9, r: 0.32, y0: y - 0.5, y1: y + 2.6 });
  return board;
}
