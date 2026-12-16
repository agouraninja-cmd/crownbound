// The Quiet Rooms' whiteboard in plain node (src/school/boardmodel.js — no browser, no DOM):
//   node scripts/bench/whiteboard.node.mjs          exits 1 on any failure
// What it holds the model to:
//   - renderBoard's order, through a canvas context that only records what it is asked (a Proxy): the
//     ground first, the ink on a layer of its own, the eraser destination-out on that layer only, the
//     layer laid over the ground, the typed words last (never on the layer: the eraser cannot reach them)
//   - pack / unpack: a round trip exact on integer points (signs, the board's corners, one point, long
//     strokes, several strokes at once); nothing it cannot read ever throws
//   - simplify (RDP): the ends kept, every point dropped within its tolerance of what is kept
//   - 720 strokes of handwriting (the schoolui map's probe) fit BOARD_MAX, joined and apart; an over-full
//     model is refused by fitsBoard — and by state.js's keepBoard, whose BOARD_MAX is the model's own
//   - compact: ink wholly rubbed out by a later eraser dropped, an eraser that rubs out nothing dropped,
//     runs joined — and it draws exactly as before, stroke for stroke
//   - a lesson's notes (lessonNotes) laid out within the board, never under 64 px, the title always on
//     it, for every lesson of the 26 first classes and a sample of the rest
//   - transcript: the typed words in reading order; normalize: a save this build did not write
// WB_MODEL=<path> imports another copy of boardmodel.js (to see a check fail with its guard taken out).
import { pathToFileURL } from 'node:url';

const W = new URL('../../src', import.meta.url).href;
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() };
globalThis.location = { search: '', href: 'http://localhost/' };
globalThis.window = { matchMedia: () => ({ matches: true }) };

let fails = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) fails++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
};
const M = await import(process.env.WB_MODEL ? pathToFileURL(process.env.WB_MODEL).href : `${W}/school/boardmodel.js`);
const { BOARD, BOARD_MAX, REACH, SIZES, LINE, INKS, GROUND, blankBoard, normalize, simplify, pack, unpack, addStroke, addText, compact, modelSize, fitsBoard, renderBoard, textBox, transcript, lessonNotes, estimateWidth, NOTE_SIZES } = M;

// ---------- a canvas context that only keeps a log of what it was asked ----------
function recorder(name, log, canvas = { width: BOARD.w, height: BOARD.h, tag: name }) {
  const t = { canvas };
  return new Proxy(t, {
    get(obj, prop) {
      if (prop in obj) return obj[prop];
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return (...a) => (log.push([name, prop, a]), { addColorStop: (...b) => log.push([name, 'stop', b]) });
      if (prop === 'measureText') return (s) => ({ width: String(s).length * 10 });
      return (...a) => log.push([name, prop, a]);
    },
    set(obj, prop, v) {
      log.push([name, `=${String(prop)}`, [v]]);
      obj[prop] = v;
      return true;
    },
  });
}

// ---------- the model's pieces, for the checks below ----------
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// the schoolui map's probe of a page of handwriting: 6 lines × 60 letters × 2 strokes of ~25 points
function probeStroke(x0, y0) {
  const pts = [];
  let x = x0, y = y0, a = rnd() * 6.28;
  for (let i = 0; i < 25; i++) {
    a += (rnd() - 0.5) * 0.9;
    x += Math.cos(a) * 3;
    y += Math.sin(a) * 3;
    pts.push(x, y);
  }
  return pts;
}
const handwriting = () => {
  seed = 7;
  const out = [];
  for (let line = 0; line < 6; line++) for (let ch = 0; ch < 60; ch++) for (let s = 0; s < 2; s++) out.push(probeStroke(80 + ch * 30, 120 + line * 140));
  return out;
};

// ---------- renderBoard: the order ----------
{
  const log = [];
  const ctx = recorder('main', log);
  const layer = recorder('layer', log);
  let m = blankBoard();
  m = addStroke(m, { t: 'ink', c: INKS[1].c, w: 16, points: [100, 100, 300, 140, 500, 120] });
  m = addStroke(m, { t: 'erase', w: 80, points: [200, 120, 260, 130] });
  m = addStroke(m, { t: 'ink', c: INKS[2].c, w: 10, points: [600, 600, 900, 650] });
  m = addText(m, { c: INKS[3].c, s: 64, x: 120, y: 700, text: 'Plan the week\nThen do it' });
  renderBoard(ctx, m, { w: BOARD.w, h: BOARD.h, layer });
  const at = (pred) => log.findIndex(pred);
  const groundFill = at((e) => e[0] === 'main' && e[1] === 'fillRect');
  const groundColour = at((e) => e[0] === 'main' && e[1] === '=fillStyle' && e[2][0] === GROUND);
  const layerClear = at((e) => e[0] === 'layer' && e[1] === 'clearRect');
  const firstInk = at((e) => e[0] === 'layer' && e[1] === 'stroke');
  const out = at((e) => e[0] === 'layer' && e[1] === '=globalCompositeOperation' && e[2][0] === 'destination-out');
  const backOver = log.findIndex((e, i) => i > out && e[0] === 'layer' && e[1] === '=globalCompositeOperation' && e[2][0] === 'source-over');
  const strokes = log.map((e, i) => (e[0] === 'layer' && e[1] === 'stroke' ? i : -1)).filter((i) => i >= 0);
  const laid = at((e) => e[0] === 'main' && e[1] === 'drawImage' && e[2][0]?.tag === 'layer');
  const texts = log.map((e, i) => (e[1] === 'fillText' ? i : -1)).filter((i) => i >= 0);
  ok('renderBoard: the ground first (its white, then the sheen)', groundColour >= 0 && groundFill > groundColour && groundFill < layerClear && log.some((e) => e[0] === 'main' && e[1] === 'createLinearGradient'));
  ok('…the ink on a layer of its own, cleared first', layerClear >= 0 && firstInk > layerClear && strokes.length === 3);
  ok('…the eraser destination-out on the layer, between the inks, and source-over again after it', out > strokes[0] && out < strokes[1] && backOver > strokes[1] && backOver < strokes[2]);
  ok('…the main canvas never erased', !log.some((e) => e[0] === 'main' && e[1] === '=globalCompositeOperation' && e[2][0] === 'destination-out'));
  ok('…the layer laid over the ground after all its ink', laid > strokes[strokes.length - 1] && laid > groundFill);
  ok('…the typed words last, on the main canvas, a line at a time', texts.length === 2 && texts.every((i) => i > laid && log[i][0] === 'main') && log[texts[0]][2][0] === 'Plan the week' && log[texts[1]][2][0] === 'Then do it');
  ok('…in the board’s own hand, at their size', log.some((e) => e[0] === 'main' && e[1] === '=font' && /^64px .*Segoe Print.*IM Fell English.*cursive$/.test(e[2][0])));
  // painted at half the size: every width and place halved
  const half = [];
  renderBoard(recorder('main', half, { width: 1024, height: 512 }), m, { w: 1024, h: 512, layer: recorder('layer', half, { width: 1024, height: 512, tag: 'layer' }) });
  ok('at half the size every line is half as wide and every word half as tall', half.some((e) => e[1] === '=lineWidth' && e[2][0] === 8) && half.some((e) => e[1] === '=font' && /^32px/.test(e[2][0])));
  // with no layer to be had the eraser paints the ground's white (and never destination-out on the board)
  const bare = [];
  renderBoard(recorder('main', bare), m, {});
  ok('no layer: the eraser paints the ground, nothing is cut out of the board', bare.some((e) => e[1] === '=strokeStyle' && e[2][0] === GROUND) && !bare.some((e) => e[1] === '=globalCompositeOperation' && e[2][0] === 'destination-out'));
}

// ---------- pack / unpack ----------
{
  const cases = [
    [0, 0],
    [2047, 1023],
    [-64, -64, 2112, 1088],
    [5, 5, 5, 5],
    [10, 20, 11, 19, 300, -40, -300, 40],
  ];
  seed = 3;
  for (let n = 0; n < 200; n++) {
    const pts = [];
    let x = Math.floor(rnd() * 2048), y = Math.floor(rnd() * 1024);
    const len = 1 + Math.floor(rnd() * (n % 10 === 0 ? 3000 : 60));
    for (let i = 0; i < len; i++) {
      x += Math.round((rnd() - 0.5) * (n % 7 === 0 ? 900 : 12));
      y += Math.round((rnd() - 0.5) * (n % 7 === 0 ? 500 : 12));
      pts.push(x, y);
    }
    cases.push(pts);
  }
  const exact = cases.every((pts) => {
    const back = unpack(pack(pts));
    return back.length === 1 && back[0].length === pts.length && back[0].every((v, i) => v === pts[i]);
  });
  ok(`pack → unpack is exact on integer points (${cases.length} strokes, signs, corners, one point, 3,000 points)`, exact);
  const many = unpack(pack(cases.slice(0, 40)));
  ok('…and several strokes at once come back as they went, in order', many.length === 40 && many.every((s, i) => s.length === cases[i].length && s.every((v, j) => v === cases[i][j])));
  const short = handwriting()[0].map(Math.round);
  ok('a hand’s short steps take about two letters a point', pack(short).length <= short.length * 1.2 + 6, `${pack(short).length} letters for ${short.length / 2} points`);
  let threw = false;
  try {
    for (const junk of ['', '!!', 'AAA', 'A_', '_____________', '.', 'AA..AA', null, 42, 'éAA']) unpack(junk);
  } catch {
    threw = true;
  }
  ok('nothing it cannot read throws, and a cut stroke is left off', !threw && unpack('AA.!!').length === 1 && unpack('_').length === 0);
}

// ---------- simplify ----------
{
  const dist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  };
  let ends = true, close = true, fewer = 0, total = 0;
  for (const s of handwriting()) {
    const r = simplify(s);
    total += s.length / 2;
    fewer += r.length / 2;
    if (r[0] !== s[0] || r[1] !== s[1] || r[r.length - 2] !== s[s.length - 2] || r[r.length - 1] !== s[s.length - 1]) ends = false;
    for (let i = 0; i < s.length; i += 2) {
      let best = Infinity;
      for (let j = 0; j + 3 < r.length; j += 2) best = Math.min(best, dist(s[i], s[i + 1], r[j], r[j + 1], r[j + 2], r[j + 3]));
      if (best > M.SIMPLIFY + 1e-9) close = false;
    }
  }
  ok('RDP keeps each stroke’s first and last points', ends);
  ok('…and every point it drops lies within its tolerance of what it keeps', close, `${total} points → ${fewer}`);
  const line = [];
  for (let i = 0; i <= 50; i++) line.push(i * 10, 300);
  ok('a straight line is its two ends; a zigzag past the tolerance keeps its corners', simplify(line).length === 4 && simplify([0, 0, 50, 40, 100, 0, 150, 40, 200, 0]).length === 10);
  ok('one point, and two, are kept as they are', simplify([5, 6]).join() === '5,6' && simplify([1, 2, 3, 4]).join() === '1,2,3,4');
}

// ---------- the handwriting fits; an over-full board does not ----------
const S = await import(`${W}/state/state.js`);
S.loadState();
{
  let m = blankBoard();
  for (const s of handwriting()) m = addStroke(m, { t: 'ink', c: INKS[0].c, w: SIZES.ink[0], points: s });
  ok('720 strokes of handwriting are 720 items', m.items.length === 720);
  ok('…and fit BOARD_MAX as they are', fitsBoard(m), `${(modelSize(m) / 1024).toFixed(1)} KB of ${BOARD_MAX / 1024}`);
  const c = compact(m);
  ok('…and far smaller joined (one colour, one width: one item)', fitsBoard(c) && modelSize(c) < modelSize(m) * 0.6 && c.items.length === 1, `${(modelSize(c) / 1024).toFixed(1)} KB`);
  // the worst for joining: every stroke another color from the one before
  let mixed = blankBoard();
  handwriting().forEach((s, i) => (mixed = addStroke(mixed, { t: 'ink', c: INKS[i % 4].c, w: SIZES.ink[i % 3], points: s })));
  ok('…even with every stroke another color and size from the one before', fitsBoard(compact(mixed)), `${(modelSize(compact(mixed)) / 1024).toFixed(1)} KB`);
  ok('BOARD_MAX is the save’s own (src/state/state.js)', BOARD_MAX === S.BOARD_MAX && BOARD_MAX === 64 * 1024);
  ok('the save keeps the handwriting (keepBoard), and gives it back', S.keepBoard('study:0', c) === true && S.boardOf('study:0')?.items?.length === 1);
  // a board scribbled over far past the cap: random wide strokes no tolerance can thin
  seed = 99;
  let full = blankBoard();
  for (let guard = 0; modelSize(full) <= BOARD_MAX + 4096 && guard < 20000; guard++) {
    // (a cap: a model that took nothing in would otherwise loop here for good)
    const pts = [];
    for (let i = 0; i < 40; i++) pts.push(Math.floor(rnd() * 2048), Math.floor(rnd() * 1024));
    full = addStroke(full, { t: 'ink', c: INKS[full.items.length % 4].c, w: 10 + (full.items.length % 3), points: pts });
  }
  ok('an over-full model is refused by fitsBoard (and compacting does not save it)', !fitsBoard(full) && !fitsBoard(compact(full)));
  ok('…and by the save, which keeps what it had', S.keepBoard('study:0', compact(full)) === false && S.boardOf('study:0')?.items?.length === 1);
  // the device's storage full: the write refused, the board taken back out of memory (or every later save,
  // a deed's among them, would carry it and be refused too)
  const setItem = localStorage.setItem;
  localStorage.setItem = () => {
    const e = new Error('the quota is full');
    e.name = 'QuotaExceededError';
    throw e;
  };
  let kept;
  try {
    kept = S.keepBoard('study:1', c);
  } catch {
    kept = 'threw';
  }
  const heldAfterRefusal = S.boardOf('study:1');
  let replaced;
  try {
    replaced = S.keepBoard('study:0', blankBoard());
  } catch {
    replaced = 'threw';
  }
  const heldOld = S.boardOf('study:0')?.items?.length;
  localStorage.setItem = setItem;
  ok('a write the device refuses: keepBoard says false (it does not throw), and the board is not held in memory', kept === false && heldAfterRefusal === null, `said ${kept}`);
  ok('…and a board kept before stays as it was kept', replaced === false && heldOld === 1);
  let after;
  try {
    S.save();
    after = JSON.parse(store.get('crownbound_save'))?.library?.boards;
  } catch {
    after = 'threw';
  }
  ok('…and the next save holds only what was kept', after && after !== 'threw' && !('study:1' in after) && after['study:0']?.items?.length === 1);
}

// ---------- compact ----------
{
  // what is drawn: each stroke or dot as the layer is asked for it — its path, with the composite, the color
  // and the width in effect when it is stroked (so a run joined into one item, its color set once, is the same)
  const draws = (m) => {
    const log = [];
    renderBoard(recorder('main', log), m, { layer: recorder('layer', log) });
    const out = [];
    const now = {};
    let path = [];
    for (const [who, op, a] of log) {
      if (who !== 'layer') continue;
      if (op.startsWith('=')) now[op] = a[0];
      else if (op === 'beginPath') path = [];
      else if (/^(moveTo|lineTo|quadraticCurveTo|arc)$/.test(op)) path.push([op, ...a]);
      else if (op === 'stroke' || op === 'fill') out.push([op, now['=globalCompositeOperation'], op === 'stroke' ? now['=strokeStyle'] : now['=fillStyle'], op === 'stroke' ? now['=lineWidth'] : null, path]);
    }
    return JSON.stringify(out);
  };
  // a scribble wholly under a later broad eraser: both gone
  let m = addStroke(blankBoard(), { t: 'ink', c: INKS[0].c, w: 10, points: [400, 400, 440, 410, 470, 395] });
  m = addStroke(m, { t: 'erase', w: 140, points: [380, 400, 500, 400] });
  ok('ink wholly rubbed out by a later eraser goes, and so does the eraser', compact(m).items.length === 0);
  // half under it: both stay
  let half = addStroke(blankBoard(), { t: 'ink', c: INKS[0].c, w: 10, points: [400, 400, 700, 400] });
  half = addStroke(half, { t: 'erase', w: 80, points: [380, 400, 500, 400] });
  ok('ink rubbed out in part stays, and so does its eraser', compact(half).items.length === 2 && draws(compact(half)) === draws(half));
  // an eraser before the ink rubs nothing out of it
  let before = addStroke(blankBoard(), { t: 'erase', w: 140, points: [380, 400, 500, 400] });
  before = addStroke(before, { t: 'ink', c: INKS[0].c, w: 10, points: [400, 400, 440, 410] });
  ok('an eraser drawn BEFORE the ink rubs nothing: it goes, the ink stays', compact(before).items.length === 1 && compact(before).items[0].t === 'ink');
  let idle = addStroke(blankBoard(), { t: 'ink', c: INKS[0].c, w: 10, points: [100, 100, 200, 100] });
  idle = addStroke(idle, { t: 'erase', w: 80, points: [1500, 800, 1600, 820] });
  ok('an eraser that touches no ink goes', compact(idle).items.length === 1);
  // runs joined, and it all draws exactly as before
  let run = blankBoard();
  for (const s of handwriting().slice(0, 30)) run = addStroke(run, { t: 'ink', c: INKS[0].c, w: 16, points: s });
  // (an eraser no wider than the ink: it rubs some of it out and the whole of none — every stroke stays)
  run = addStroke(run, { t: 'erase', w: 20, points: [150, 120, 400, 140] });
  for (const s of handwriting().slice(30, 50)) run = addStroke(run, { t: 'ink', c: INKS[0].c, w: 16, points: s });
  run = addText(run, { c: INKS[1].c, s: 64, x: 100, y: 400, text: 'first' });
  run = addText(run, { c: INKS[2].c, s: 64, x: 100, y: 300, text: 'second' });
  const cr = compact(run);
  ok('runs of one colour and width are joined (an eraser between them breaks the run)', cr.items.filter((x) => x.t !== 'text').length === 3);
  ok('…and it draws stroke for stroke as before', draws(cr) === draws(run));
  // strokes of every color and size in turn: nothing joins across a change of color or width
  let motley = blankBoard();
  handwriting().slice(0, 40).forEach((pts, i) => (motley = addStroke(motley, { t: 'ink', c: INKS[Math.floor(i / 3) % 4].c, w: SIZES.ink[Math.floor(i / 5) % 3], points: pts })));
  ok('…and with every color and size in turn, each stroke still drawn in its own color and width', draws(compact(motley)) === draws(motley) && compact(motley).items.length < motley.items.length);
  ok('…the typed words kept, in their order', cr.items.filter((x) => x.t === 'text').map((x) => x.text).join() === 'first,second');
  ok('compact is steady (compacting again changes nothing)', JSON.stringify(compact(cr).items) === JSON.stringify(cr.items));
  // a big board rubbed over a great deal is still quick
  let big = blankBoard();
  for (const s of handwriting()) big = addStroke(big, { t: 'ink', c: INKS[0].c, w: 10, points: s });
  for (let i = 0; i < 60; i++) big = addStroke(big, { t: 'erase', w: 80, points: [80 + i * 30, 100, 80 + i * 30, 900] });
  const t0 = performance.now();
  const cb = compact(big);
  const ms = performance.now() - t0;
  ok('a full board rubbed over sixty times compacts in under half a second', ms < 500 && fitsBoard(cb), `${ms.toFixed(0)} ms, ${(modelSize(cb) / 1024).toFixed(1)} KB`);
}

// ---------- normalize: a save this build did not write ----------
{
  const odd = {
    items: [
      { t: 'ink', c: '#1B1B1B', w: 999, p: pack([1, 2, 3, 4]), extra: 'x' },
      { t: 'ink', c: 'red', w: 10, p: pack([1, 2]) },
      { t: 'ink', c: '#000000', w: NaN, p: pack([1, 2]) },
      { t: 'ink', c: '#000000', w: 10, p: '!!' },
      { t: 'erase', w: 1, p: pack([1, 2]) },
      { t: 'text', c: '#1f5fbf', s: 10, x: 5, y: 5, text: 'small' },
      { t: 'text', c: '#1f5fbf', s: 64, x: 5, y: 5, text: '   ' },
      { t: 'picture', src: 'data:' },
      null,
      'ink',
      { t: '__proto__' },
    ],
    at: 12,
  };
  const n = normalize(odd);
  ok('normalize keeps what is sound, put right, and drops the rest', n.items.length === 3 && n.items[0].w === 64 && n.items[0].c === '#1b1b1b' && !('extra' in n.items[0]) && n.items[1].w === 8 && n.items[2].s === 24 && n.at === null);
  ok('…and anything that is not a model is a clean board', ['nope', null, 7, { items: 'x' }, []].every((x) => normalize(x).items.length === 0));
  ok('addStroke of no points, and addText of no words, change nothing', addStroke(n, { points: [] }) === n && addText(n, { x: 1, y: 1, text: '  \n ' }) === n);
  const clamped = addStroke(blankBoard(), { t: 'ink', c: INKS[0].c, w: 10, points: [-9999, 5, 99999, 5.4] }).items[0];
  ok('a stroke run off the board is held a little past its edge, in whole numbers', unpack(clamped.p)[0].join() === `${-REACH},5,${BOARD.w + REACH},5`);
  // …and held far enough out that the widest stroke the model keeps leaves nothing on the board along that line
  const widest = Math.max(...['ink', 'erase'].map((t) => normalize({ items: [{ t, c: '#000000', w: 1e6, p: pack([0, 0, 9, 9]) }] }).items[0].w));
  ok('…far enough out that the widest stroke held there leaves nothing on the board', REACH - widest / 2 >= 8, `REACH ${REACH}, widest ${widest}`);
  // a save this build did not write: a stroke a billion units long beside an eraser (it froze compact for
  // seconds, then threw, and the board would not open) — not read; the item's sound strokes kept
  const far = { items: [{ t: 'ink', c: '#1b1b1b', w: 10, p: pack([[0, 0, 1e9, 0], [100, 100, 300, 120]]) }, { t: 'ink', c: '#1b1b1b', w: 10, p: pack([5, 5, 6, REACH + BOARD.h + 1]) }, { t: 'erase', w: 80, p: pack([10, 10, 20, 20]) }] };
  const t0 = performance.now();
  const nf = normalize(far);
  let cf = null;
  try {
    cf = compact(far);
  } catch {}
  const msFar = performance.now() - t0;
  ok('a stroke with a point far off the board is not read (an item’s sound strokes kept), and compacting it is quick', nf.items.length === 2 && unpack(nf.items[0].p).length === 1 && unpack(nf.items[0].p)[0].join() === '100,100,300,120' && cf && msFar < 200, `${msFar.toFixed(0)} ms`);
}

// ---------- a stroke is drawn as he drew it ----------
{
  // smooth shapes (a steady hand, a pen, a trackpad drag): RDP keeps only their corners — drawn as curves through
  // the midpoints of so few points, a box's corners were cut by 86 px and an L's by 120 the moment he let go
  const path = (corners, every = 6) => {
    const out = [];
    for (let c = 0; c + 1 < corners.length; c++) {
      const [ax, ay] = corners[c], [bx, by] = corners[c + 1];
      const k = Math.ceil(Math.hypot(bx - ax, by - ay) / every);
      for (let i = c ? 1 : 0; i <= k; i++) out.push(ax + ((bx - ax) * i) / k, ay + ((by - ay) * i) / k);
    }
    return out;
  };
  const segDist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  };
  const shapes = [
    path([[200, 200], [700, 200], [700, 500], [200, 500], [200, 200]]),
    path([[200, 200], [700, 200], [700, 700]]),
    path([[200, 400], [260, 470], [420, 250]], 4),
    path([[600, 300], [700, 350], [600, 400]], 3),
    ...handwriting().slice(0, 60), // (a hand's jitter, and its points between whole numbers)
  ];
  let worst = 0, onlyLines = true, throughPoints = true;
  for (const raw of shapes) {
    const m = addStroke(blankBoard(), { t: 'ink', c: INKS[0].c, w: 16, points: raw });
    const log = [];
    renderBoard(recorder('main', log), m, { layer: recorder('layer', log) });
    const ops = log.filter((e) => e[0] === 'layer' && /^(moveTo|lineTo|quadraticCurveTo|bezierCurveTo|arc)$/.test(e[1]));
    if (ops.some((e) => e[1] !== 'moveTo' && e[1] !== 'lineTo')) onlyLines = false;
    const drawn = ops.flatMap((e) => e[2]);
    const kept = unpack(m.items[0].p)[0];
    if (drawn.join() !== kept.join()) throughPoints = false;
    for (let i = 0; i + 1 < raw.length; i += 2) {
      let best = Infinity;
      for (let j = 0; j + 3 < drawn.length; j += 2) best = Math.min(best, segDist(raw[i], raw[i + 1], drawn[j], drawn[j + 1], drawn[j + 2], drawn[j + 3]));
      worst = Math.max(worst, best);
    }
  }
  ok('a stroke is drawn straight through the points kept (no curve cuts its corners)', onlyLines && throughPoints);
  ok('…so what is drawn as he lets go lies within RDP’s tolerance of what he drew (a box, an L, a check, an arrowhead)', worst <= M.SIMPLIFY + 0.71, `${worst.toFixed(2)} px at worst`);
}

// ---------- transcript ----------
{
  const items = [
    { t: 'text', c: '#1b1b1b', s: 64, x: 900, y: 500, text: 'right' },
    { t: 'text', c: '#1b1b1b', s: 64, x: 100, y: 820, text: 'last' },
    { t: 'text', c: '#1b1b1b', s: 64, x: 100, y: 512, text: 'left' },
    { t: 'text', c: '#1f5fbf', s: 88, x: 100, y: 60, text: 'Title\nunder it' },
  ];
  ok('transcript: the typed words top to bottom, left to right', transcript({ items }) === 'Title\nunder it\nleft right\nlast');
  ok('…and nothing for a board of ink alone', transcript(addStroke(blankBoard(), { points: [1, 1, 50, 50] })) === '');
}

// ---------- a lesson written up ----------
const { FIRST_CLASSES } = await import('../lessons-check.mjs');
const { loadLessons, lessonCount } = await import(`${W}/school/lessons/index.js`);
const { CLASSES } = await import(`${W}/school/catalogue.js`);
{
  const written = CLASSES.filter((c) => lessonCount(c.id) > 0).map((c) => c.id);
  const firsts = [...FIRST_CLASSES].filter((id) => written.includes(id));
  const sample = written.filter((id, i) => !FIRST_CLASSES.has(id) && i % 9 === 0);
  let lessons = 0, outside = 0, small = 0, untitled = 0, wholeRecap = 0, recapTried = 0, orderBad = 0, leftBad = 0, wordsBad = 0;
  const narrow = (t, px) => [...String(t)].length * px * 0.42; // a narrow hand: still within the board
  const firstBad = [];
  for (const id of [...firsts, ...sample]) {
    for (const lesson of await loadLessons(id)) {
      for (const part of ['recap', 'words'])
        for (const measure of [estimateWidth, narrow]) {
          lessons++;
          const n = lessonNotes(lesson, { heading: `${id.toUpperCase()} · Lesson ${lesson.id.split('-').pop()}`, measure, part });
          for (const it of n.items) {
            const b = textBox(it, measure);
            if (b.x < 0 || b.y < 0 || b.x + b.w > BOARD.w || b.y + b.h > BOARD.h) {
              outside++;
              if (firstBad.length < 3) firstBad.push(`${lesson.id}: ${it.text.slice(0, 30)}`);
            }
            if (it.s < 64) small++;
          }
          const titleItem = n.items.find((it) => it.c === '#1f5fbf');
          if (!titleItem || titleItem.text.replace(/\n/g, ' ') !== lesson.title.replace(/\s+/g, ' ').trim()) untitled++;
          // the bullets shown + those left off = all of them
          const bullets = n.items.filter((it) => it.text === '•').length;
          if (part === 'recap') {
            recapTried++;
            if (!n.left.recap) wholeRecap++;
            if (bullets + n.left.recap !== lesson.recap.length || n.items.filter((it) => it.c === '#1b1b1b').length !== bullets) leftBad++;
          } else if (bullets + n.left.words !== lesson.words.length || !n.items.filter((it) => it.text !== '•' && it.c === '#2e7d32').every((it, i) => it.text.replace(/\n/g, ' ').startsWith(lesson.words[i].term.trim()))) wordsBad++;
          // read back in the order it was laid out: the heading, the title, each bullet behind its dot
          const rows = [];
          for (let i = 0; i < n.items.length; i++) rows.push(n.items[i].text === '•' ? `• ${n.items[++i].text}` : n.items[i].text);
          if (transcript({ items: n.items }) !== rows.join('\n') || (!n.left.heading && !rows[0].startsWith(id.toUpperCase()))) orderBad++;
        }
    }
  }
  ok(`a lesson's notes lie within the board, every one (${lessons / 4} lessons of ${firsts.length} first classes and ${sample.length} others; recap and words; in two hands)`, outside === 0, firstBad.join(' | '));
  ok('…no typed word under 64 px', small === 0);
  ok('…the lesson’s title always on it, whole', untitled === 0);
  ok('…what is left off is counted (the recap shown + left off = the recap)', leftBad === 0);
  ok('…its words, each with what it means, in their order, and those left off counted', wordsBad === 0);
  ok('…read back in the order it was laid out: heading, title, the bullets', orderBad === 0);
  ok('…and most keep their whole recap, even in a wide hand', wholeRecap / recapTried > 0.5, `${Math.round((100 * wholeRecap) / recapTried)}%`);
  ok('…laid out at the sizes it says', NOTE_SIZES.every((s) => s >= 64));
  // a title of hundreds of letters still stays on the board
  const huge = lessonNotes({ title: 'word '.repeat(400), recap: ['x'], words: [] });
  ok('even an absurd title stays within the board', huge.items.every((it) => textBox(it).y + textBox(it).h <= BOARD.h && it.s >= 64));
}

console.log(fails ? `\n${fails} failed` : '\nall good');
process.exit(fails ? 1 : 0);
