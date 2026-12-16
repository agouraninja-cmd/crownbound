// The whiteboard's model (The Tutors and the Quiet Rooms): what he writes on a
// study room's whiteboard, kept as marker strokes and typed words — never a
// picture — so that it is small enough for the save, can be undone stroke by
// stroke, and is painted afresh onto the board's canvas at every load.
// PURE: no DOM, no Three.js. Plain node imports it (scripts/bench/whiteboard.node.mjs);
// the editor (whiteboard.js) and the 3D board's painting (paintBoard) draw with it.
//
//   BOARD = { w: 2048, h: 1024 }     the board's canvas (3.2 × 1.6 m in the room: 640 canvas px a metre).
//                                    Every item is in these units, whatever size a canvas is painted at.
//   BOARD_MAX                        64 KB: the most one board's model may take in the save, as JSON.
//                                    ⚠ It MUST equal src/state/state.js's BOARD_MAX (state.js loads the
//                                    whole world, so it is not imported here; the bench checks the two).
//   REACH                            144: how far past the board's edge a stroke's points are held (and past
//                                    which a saved one is not read) — wider than the widest stroke's half
//
//   MODEL = { v: 1, items: [ITEM], at }        at: when it was last changed (ISO), or null
//   ITEM  = { t: 'ink',   c: '#1b1b1b', w: 16, p }    a marker stroke: its colour, its width (canvas px)
//         | { t: 'erase', w: 80, p }                  an eraser stroke: it rubs out INK only, never typed words
//         | { t: 'text',  c, s: 64, x, y, text }      typed words: their size (canvas px), the block's top-left,
//                                                    lines split by '\n'
//     p: the stroke's points, packed (pack / unpack): delta-encoded integers, a few letters a point;
//        an item may hold several strokes of the same colour and width ('.' between them — compact() joins
//        a run of them, and they draw exactly as they did apart).
//
//   INKS, SIZES                      the four colors (black, blue, red, green) and the three sizes of each
//                                    tool: marker 10 / 16 / 28 px, eraser 40 / 80 / 140, words 64 / 88 / 120
//   blankBoard()                     an empty model
//   normalize(model)                 a clean model from anything (a save this build did not write): every
//                                    item that is not one of the three, or is out of bounds, is dropped — and
//                                    a stroke with a point past REACH from the board's edge (addStroke never
//                                    writes one: it holds every point within it)
//   simplify(points, eps)            Ramer–Douglas–Peucker on a flat [x0, y0, x1, y1, …]; the ends are kept
//   pack(points | [points…]) → p     unpack(p) → [points…] (flat integer arrays); a round trip is exact
//   addStroke(model, { t, c, w, points })  → a new model with the stroke simplified, packed and appended
//   addText(model, { c, s, x, y, text })   → a new model with the words appended (null words: unchanged)
//   compact(model)                   what is saved: ink wholly rubbed out by a later eraser dropped, an eraser
//                                    that rubs out nothing dropped, runs of strokes of one colour and width
//                                    joined into one item — it draws the same, and takes far less room
//   modelSize(model)                 its length as JSON; fitsBoard(model) ≤ BOARD_MAX
//   renderBoard(ctx, model, { w, h, layer, hide })
//                                    the whole board: the ground (white, a faint sheen), the ink on a LAYER
//                                    of its own (the eraser is destination-out on that layer only), the layer
//                                    laid over the ground, then the typed words over all. `layer` is a 2D
//                                    context the size of the canvas (without one the eraser paints the ground).
//   paintGround / paintInk / paintTexts   its three parts, for the editor (which keeps the ink layer)
//   strokeOn(ctx, pts, w, k)          one stroke drawn as renderBoard draws it (straight through its points)
//   FONT, fontAt(px), LINE           the typed words' face: a marker-like hand, IM Fell English after it
//   textLines(item), textBox(item, measure)   a text's lines, and its box in board units
//   transcript(model)                the typed words, in reading order (top to bottom, left to right)
//   lessonNotes(lesson, { heading, measure, part })  a lesson written up as typed words that fit the board:
//                                    its title and recap (part 'recap'), or its words and their meanings
//                                    ('words') → { items, left, size, part }
//   wrap(text, width, px, measure)   a line broken to a width (by words; an over-long word by its letters)
//   estimateWidth(text, px)          a generous guess at a line's width, where no canvas can measure it
//
// Legible from the room (the schoolui map's measurements: a 3.2 m board on 2048 px is 640 px a metre):
// the thinnest marker is 10 px (1.6 cm), typed words are never under 64 px (10 cm a letter).

export const BOARD = { w: 2048, h: 1024 };
export const BOARD_MAX = 64 * 1024; // ⚠ = src/state/state.js BOARD_MAX

export const INKS = [
  { id: 'black', c: '#1b1b1b', name: 'Black' },
  { id: 'blue', c: '#1f5fbf', name: 'Blue' },
  { id: 'red', c: '#c0392b', name: 'Red' },
  { id: 'green', c: '#2e7d32', name: 'Green' },
];
// the three sizes (small, medium, large) of each tool, in canvas px
export const SIZES = { ink: [10, 16, 28], erase: [40, 80, 140], text: [64, 88, 120] };
export const SIMPLIFY = 0.9; // RDP's tolerance in canvas px: well under the thinnest line
export const GROUND = '#fbfbf9';
export const FONT = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", "IM Fell English", cursive';
export const LINE = 1.2; // a typed line's height, as a share of its size
export const fontAt = (px) => `${Math.round(px * 10) / 10}px ${FONT}`;
// How far past the board's edge a stroke's points are held (addStroke) — and past which a saved point is
// not read (normalize). No narrower than the widest stroke's half (the eraser at its LIMIT, 256): a stroke
// run off the board and back is held along a line this far out, and must leave nothing on the board there.
export const REACH = 144;

// what a saved item may be (anything else is dropped as the model is read)
const LIMIT = { inkW: [2, 64], eraseW: [8, 256], textS: [24, 240], text: 2000, reach: REACH };
const HEX = /^#[0-9a-fA-F]{6}$/;
const PACKED = /^[A-Za-z0-9_\-.]+$/;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const finite = (v) => typeof v === 'number' && Number.isFinite(v);

export const blankBoard = () => ({ v: 1, items: [], at: null });

// ---------- the points: simplified, then packed ----------

// Ramer–Douglas–Peucker, kept iterative (a long stroke must not run the stack out); the first and last
// points always stay. points: [x0, y0, x1, y1, …]
export function simplify(points, eps = SIMPLIFY) {
  const n = Math.floor((points?.length ?? 0) / 2);
  if (n <= 2) return Array.from(points ?? []).slice(0, n * 2);
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const ax = points[a * 2], ay = points[a * 2 + 1], bx = points[b * 2], by = points[b * 2 + 1];
    const dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy);
    let far = -1, worst = 0;
    for (let i = a + 1; i < b; i++) {
      const px = points[i * 2], py = points[i * 2 + 1];
      // the distance from the chord (or from its one end, where the chord has no length)
      const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay);
      if (d > worst) {
        worst = d;
        far = i;
      }
    }
    if (far >= 0 && worst > eps) {
      keep[far] = 1;
      stack.push([a, far], [far, b]);
    }
  }
  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(points[i * 2], points[i * 2 + 1]);
  return out;
}

// Each whole number as a zigzag varint in a URL-safe alphabet: five bits a letter, the sixth "more follows".
// The first point is written whole, every later one as its step from the one before — so a hand's short
// steps take one letter each. Strokes are joined by '.'.
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const VAL = Object.fromEntries([...ABC].map((ch, i) => [ch, i]));
function putInt(out, n) {
  let z = n >= 0 ? n * 2 : -n * 2 - 1;
  do {
    const g = z % 32;
    z = Math.floor(z / 32);
    out.push(ABC[g + (z ? 32 : 0)]);
  } while (z);
}
function packOne(points) {
  const out = [];
  let px = 0, py = 0;
  for (let i = 0; i + 1 < points.length; i += 2) {
    const x = Math.round(points[i]), y = Math.round(points[i + 1]);
    putInt(out, x - px);
    putInt(out, y - py);
    px = x;
    py = y;
  }
  return out.join('');
}
export function pack(strokes) {
  const list = Array.isArray(strokes?.[0]) || ArrayBuffer.isView(strokes?.[0]) ? strokes : [strokes ?? []];
  return list.map(packOne).filter(Boolean).join('.');
}
// → [[x0, y0, x1, y1, …], …]: whatever cannot be read (a cut letter, an odd count) is left off, never thrown
export function unpack(p) {
  if (typeof p !== 'string' || !p) return [];
  const strokes = [];
  for (const part of p.split('.')) {
    const nums = [];
    let z = 0, mul = 1, bad = false; // (a number cut short at the end is simply not read)
    for (const ch of part) {
      const v = VAL[ch];
      if (v === undefined) {
        bad = true;
        break;
      }
      z += (v % 32) * mul;
      if (v >= 32) {
        mul *= 32;
        if (mul > 2 ** 35) {
          bad = true;
          break;
        }
      } else {
        nums.push(z % 2 ? -(z + 1) / 2 : z / 2);
        z = 0;
        mul = 1;
      }
    }
    if (bad) continue;
    const pts = [];
    let x = 0, y = 0;
    for (let i = 0; i + 1 < nums.length; i += 2) {
      x += nums[i];
      y += nums[i + 1];
      pts.push(x, y);
    }
    if (pts.length >= 2) strokes.push(pts);
  }
  return strokes;
}

// ---------- the model ----------

// what is unpacked is kept beside the (unchanging) item, so a redraw does not read every stroke afresh
const unpacked = new WeakMap();

const inReach = (pts) => {
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const x = pts[i], y = pts[i + 1];
    if (!(x >= -REACH && x <= BOARD.w + REACH && y >= -REACH && y <= BOARD.h + REACH)) return false;
  }
  return true;
};

function cleanItem(it) {
  if (!it || typeof it !== 'object') return null;
  if (it.t === 'ink' || it.t === 'erase') {
    const [lo, hi] = it.t === 'ink' ? LIMIT.inkW : LIMIT.eraseW;
    if (!finite(it.w) || typeof it.p !== 'string' || !PACKED.test(it.p)) return null;
    if (it.t === 'ink' && !HEX.test(it.c ?? '')) return null;
    // a stroke with a point far off the board (a save this build did not write) is not read: drawn — or
    // looked into by compact(), a sample every two units along it — it would hold the game up for seconds
    const strokes = unpack(it.p);
    const sound = strokes.filter(inReach);
    if (!sound.length) return null;
    const out = { t: it.t };
    if (it.t === 'ink') out.c = it.c.toLowerCase();
    out.w = clamp(Math.round(it.w), lo, hi);
    out.p = sound.length === strokes.length ? it.p : pack(sound);
    unpacked.set(out, sound); // (read once: strokesOf has it)
    return out;
  }
  if (it.t === 'text') {
    if (typeof it.text !== 'string' || !it.text.trim() || !finite(it.x) || !finite(it.y) || !finite(it.s) || !HEX.test(it.c ?? '')) return null;
    return {
      t: 'text',
      c: it.c.toLowerCase(),
      s: clamp(Math.round(it.s), ...LIMIT.textS),
      x: clamp(Math.round(it.x), -BOARD.w, BOARD.w * 2),
      y: clamp(Math.round(it.y), -BOARD.h, BOARD.h * 2),
      text: it.text.replace(/\r\n?/g, '\n').slice(0, LIMIT.text),
    };
  }
  return null;
}

export function normalize(model) {
  const items = [];
  for (const it of Array.isArray(model?.items) ? model.items : []) {
    const ok = cleanItem(it);
    if (ok) items.push(ok);
  }
  return { v: 1, items, at: typeof model?.at === 'string' ? model.at : null };
}

const now = () => new Date().toISOString();

// a stroke as drawn (any numbers, in board units) → a new model with it simplified, packed and appended
export function addStroke(model, { t = 'ink', c = INKS[0].c, w, points } = {}) {
  const raw = [];
  for (let i = 0; i + 1 < (points?.length ?? 0); i += 2) {
    const x = points[i], y = points[i + 1];
    if (!finite(x) || !finite(y)) continue;
    raw.push(Math.round(clamp(x, -LIMIT.reach, BOARD.w + LIMIT.reach)), Math.round(clamp(y, -LIMIT.reach, BOARD.h + LIMIT.reach)));
  }
  if (raw.length < 2) return model;
  const item = cleanItem({ t, c, w: w ?? (t === 'ink' ? SIZES.ink[1] : SIZES.erase[1]), p: pack(simplify(raw)) });
  if (!item) return model;
  return { v: 1, items: [...(model?.items ?? []), item], at: now() };
}

export function addText(model, { c = INKS[0].c, s = SIZES.text[0], x, y, text } = {}) {
  const item = cleanItem({ t: 'text', c, s, x, y, text: String(text ?? '').replace(/\s+$/, '') });
  if (!item) return model;
  return { v: 1, items: [...(model?.items ?? []), item], at: now() };
}

export const modelSize = (model) => JSON.stringify(model ?? blankBoard()).length;
export const fitsBoard = (model) => modelSize(model) <= BOARD_MAX;

// ---------- drawing ----------

// one stroke, as every stroke is drawn: straight from point to point, with round caps and joins (a stroke
// of one point, or of one place, is a dot). k: canvas px a board unit. STRAIGHT, not curved through the
// midpoints: RDP's tolerance (SIMPLIFY) is a promise about the line through the points it keeps — drawn
// so, a stroke is within it of what he drew, as the editor drew it under his hand. (Curves through the
// midpoints of so few points cut a box's corners by up to 120 px the moment he let go.)
export function strokeOn(ctx, pts, w, k = 1) {
  const n = Math.floor(pts.length / 2);
  if (!n) return;
  const x0 = pts[0] * k, y0 = pts[1] * k;
  let still = true;
  for (let i = 1; i < n && still; i++) if (pts[i * 2] !== pts[0] || pts[i * 2 + 1] !== pts[1]) still = false;
  if (still) {
    ctx.beginPath();
    ctx.arc(x0, y0, (w * k) / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  ctx.lineWidth = w * k;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i * 2] * k, pts[i * 2 + 1] * k);
  ctx.stroke();
}

const strokesOf = (item) => {
  let s = unpacked.get(item);
  if (!s) unpacked.set(item, (s = unpack(item.p)));
  return s;
};

export function paintGround(ctx, w = BOARD.w, h = BOARD.h) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.fillStyle = GROUND;
  ctx.fillRect(0, 0, w, h);
  // the faint sheen: a broad soft band of light across the upper left, as a lamp catches a real board
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(255, 255, 255, 0)');
  g.addColorStop(0.3, 'rgba(255, 255, 255, 0.7)');
  g.addColorStop(0.46, 'rgba(240, 243, 246, 0)');
  g.addColorStop(1, 'rgba(228, 232, 238, 0.45)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

const hidden = (it, hide) => (hide instanceof Set ? hide.has(it) : it === hide);

// the ink and the eraser's rubbing, in order, on a layer of their own (cleared first)
export function paintInk(layer, items, { w = BOARD.w, h = BOARD.h, k = w / BOARD.w, hide = null } = {}) {
  layer.save();
  layer.setTransform(1, 0, 0, 1, 0, 0);
  layer.globalAlpha = 1;
  layer.globalCompositeOperation = 'source-over';
  layer.clearRect(0, 0, w, h);
  layer.lineCap = 'round';
  layer.lineJoin = 'round';
  for (const it of items) {
    if (hidden(it, hide) || (it.t !== 'ink' && it.t !== 'erase')) continue;
    if (it.t === 'erase') {
      layer.globalCompositeOperation = 'destination-out';
      layer.strokeStyle = layer.fillStyle = '#000';
    } else {
      layer.globalCompositeOperation = 'source-over';
      layer.strokeStyle = layer.fillStyle = it.c;
    }
    for (const pts of strokesOf(it)) strokeOn(layer, pts, it.w, k);
  }
  layer.restore();
}

export function textLines(item) {
  return String(item?.text ?? '').split('\n');
}

// the typed words, over everything else. Each line stands in a line box LINE × its size tall, its glyphs
// placed in it as a page lays out a line of that height (the font's own ascent and descent, centred in the
// box) — so words typed in the editor's box are drawn just where they stood as he typed them. (A canvas that
// cannot say the font's ascent — plain node — centres each line on the box's middle instead.)
export function paintTexts(ctx, items, { k = 1, hide = null } = {}) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
  for (const it of items) {
    if (it.t !== 'text' || hidden(it, hide)) continue;
    ctx.font = fontAt(it.s * k);
    ctx.fillStyle = it.c;
    const box = it.s * LINE * k;
    const m = typeof ctx.measureText === 'function' ? ctx.measureText('Hg') : null;
    const up = m?.fontBoundingBoxAscent, down = m?.fontBoundingBoxDescent;
    const laid = finite(up) && finite(down) && up + down > 0;
    ctx.textBaseline = laid ? 'alphabetic' : 'middle';
    const lines = textLines(it);
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i]) continue;
      const top = it.y * k + i * box;
      ctx.fillText(lines[i], it.x * k, laid ? top + (box - (up + down)) / 2 + up : top + box / 2);
    }
  }
  ctx.restore();
}

export function renderBoard(ctx, model, { w = BOARD.w, h = BOARD.h, layer = null, hide = null } = {}) {
  const items = model?.items ?? [];
  const k = w / BOARD.w;
  paintGround(ctx, w, h);
  if (layer) {
    paintInk(layer, items, { w, h, k, hide });
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(layer.canvas, 0, 0);
    ctx.restore();
  } else {
    // no layer to be had: the eraser paints the ground's white instead (near enough on a board)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const it of items) {
      if (hidden(it, hide) || (it.t !== 'ink' && it.t !== 'erase')) continue;
      ctx.strokeStyle = ctx.fillStyle = it.t === 'erase' ? GROUND : it.c;
      for (const pts of strokesOf(it)) strokeOn(ctx, pts, it.w, k);
    }
    ctx.restore();
  }
  paintTexts(ctx, items, { k, hide });
}

// ---------- the typed words ----------

// a generous guess at a line's width in a marker hand (wider than most: what is laid out by it fits)
export const estimateWidth = (text, px) => [...String(text ?? '')].length * px * 0.56;

export function textBox(item, measure = estimateWidth) {
  const lines = textLines(item);
  let w = 0;
  for (const ln of lines) w = Math.max(w, measure(ln, item.s));
  return { x: item.x, y: item.y, w, h: lines.length * item.s * LINE };
}

// the typed words in reading order: rows from the top (blocks whose first lines sit at about one height
// share a row), each row left to right
export function transcript(model) {
  const texts = (model?.items ?? []).filter((it) => it.t === 'text' && it.text.trim());
  texts.sort((a, b) => a.y - b.y || a.x - b.x);
  const rows = [];
  for (const it of texts) {
    const row = rows[rows.length - 1];
    if (row && Math.abs(it.y - row.y) < Math.min(row.s, it.s) * LINE * 0.5) row.items.push(it);
    else rows.push({ y: it.y, s: it.s, items: [it] });
  }
  return rows.map((r) => r.items.sort((a, b) => a.x - b.x).map((it) => it.text.replace(/\s+$/, '')).join(' ')).join('\n');
}

// a line broken to a width: by words, and a word too long for a line by its letters
export function wrap(text, width, px, measure = estimateWidth) {
  const words = String(text ?? '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = [];
  let line = '';
  for (let word of words) {
    while (measure(word, px) > width && word.length > 1) {
      // a word longer than the line: as much of it as fits, then the rest
      let cut = word.length - 1;
      while (cut > 1 && measure(word.slice(0, cut), px) > width) cut--;
      if (line) lines.push(line);
      lines.push(word.slice(0, cut));
      line = '';
      word = word.slice(cut);
    }
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, px) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// A lesson written up on the board, as typed words. Two ways (`part`):
//   'recap' (the default): its class and number (red), its title (blue), its recap as bullets (black, red
//            dots), and its words' terms (green) if there is room — their meanings are in the notebook
//   'words': its class and number, its title, and its words with what they mean (green, red dots)
// Laid out at the largest of 80, 72 or 64 px that holds it all; what still does not fit at 64 is left off —
// the terms first, then the heading, then the bullets from the end — and said in `left`. Every item lies
// within the board's margins by `measure` (in the browser: the board's own font, as the editor draws it).
export const NOTE_SIZES = [80, 72, 64];
const NOTE = { margin: 64, top: 44, bottom: 40, inks: { heading: '#c0392b', title: '#1f5fbf', dot: '#c0392b', recap: '#1b1b1b', words: '#2e7d32' } };
export function lessonNotes(lesson, { heading = '', measure = estimateWidth, part = 'recap', w = BOARD.w, h = BOARD.h } = {}) {
  const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
  const title = clean(lesson?.title) || 'A lesson';
  const words = (Array.isArray(lesson?.words) ? lesson.words : []).filter((x) => clean(x?.term));
  const byWords = part === 'words' && words.length > 0;
  // the bullets: the recap's lines, or the words with their meanings
  const bullets = byWords ? words.map((x) => clean(x.means) ? `${clean(x.term)} — ${clean(x.means)}` : clean(x.term)) : (Array.isArray(lesson?.recap) ? lesson.recap : []).map(clean).filter(Boolean);
  const bulletInk = byWords ? NOTE.inks.words : NOTE.inks.recap;
  const terms = byWords ? [] : words.map((x) => clean(x.term));
  const head = clean(heading);
  const width = w - NOTE.margin * 2;
  const room = h - NOTE.top - NOTE.bottom;

  // one way of laying it out: blocks from the top, and how tall they stand
  function plan({ withHead, nBullets, withTerms, body }) {
    const blocks = [];
    const titleS = Math.round(body * 1.25);
    if (withHead && head) blocks.push({ c: NOTE.inks.heading, s: body, lines: wrap(head, width, body, measure), gap: 0.08 });
    blocks.push({ c: NOTE.inks.title, s: titleS, lines: wrap(title, width, titleS, measure), gap: 0.3 });
    const dotW = measure('•', body) + body * 0.4;
    for (let i = 0; i < nBullets; i++) blocks.push({ c: bulletInk, s: body, lines: wrap(bullets[i], width - dotW, body, measure), gap: 0.16, dot: dotW });
    let termsLeft = terms.length;
    if (withTerms && terms.length) {
      // as many terms as two lines hold
      let n = terms.length, lines;
      for (; n > 0; n--) {
        lines = wrap(`Words: ${terms.slice(0, n).join(' · ')}`, width, body, measure);
        if (lines.length <= 2) break;
      }
      if (n > 0) {
        blocks[blocks.length - 1].gap = 0.35;
        blocks.push({ c: NOTE.inks.words, s: body, lines, gap: 0 });
        termsLeft = terms.length - n;
      }
    }
    const height = blocks.reduce((sum, b, i) => sum + b.lines.length * b.s * LINE + (i < blocks.length - 1 ? b.gap * b.s : 0), 0);
    return { blocks, height, termsLeft, body };
  }
  // the ways to try, the fullest first: each at 80, then 72, then 64
  const ways = [];
  if (terms.length) ways.push({ withHead: true, nBullets: bullets.length, withTerms: true });
  ways.push({ withHead: true, nBullets: bullets.length, withTerms: false });
  if (head) ways.push({ withHead: false, nBullets: bullets.length, withTerms: false });
  for (let n = bullets.length - 1; n >= 0; n--) ways.push({ withHead: false, nBullets: n, withTerms: false });
  let chosen = null, way = null;
  for (const wy of ways) {
    for (const body of NOTE_SIZES) {
      const p = plan({ ...wy, body });
      if (p.height <= room) {
        chosen = p;
        way = wy;
        break;
      }
    }
    if (chosen) break;
  }
  if (!chosen) {
    // even the title alone does not fit (a title of hundreds of letters): its first lines only
    way = { withHead: false, nBullets: 0, withTerms: false };
    chosen = plan({ ...way, body: NOTE_SIZES[NOTE_SIZES.length - 1] });
    const b = chosen.blocks[0];
    b.lines = b.lines.slice(0, Math.max(1, Math.floor(room / (b.s * LINE))));
  }
  const items = [];
  let y = NOTE.top;
  chosen.blocks.forEach((b, i) => {
    if (b.dot) items.push({ t: 'text', c: NOTE.inks.dot, s: b.s, x: NOTE.margin, y: Math.round(y), text: '•' });
    items.push({ t: 'text', c: b.c, s: b.s, x: Math.round(NOTE.margin + (b.dot ?? 0)), y: Math.round(y), text: b.lines.join('\n') });
    y += b.lines.length * b.s * LINE + (i < chosen.blocks.length - 1 ? b.gap * b.s : 0);
  });
  const shown = way.nBullets;
  return {
    items,
    size: chosen.body,
    part: byWords ? 'words' : 'recap',
    left: {
      heading: !!head && !way.withHead,
      recap: byWords ? 0 : bullets.length - shown,
      words: byWords ? bullets.length - shown : way.withTerms ? chosen.termsLeft : terms.length,
    },
  };
}

// ---------- compact: what is saved ----------

// A stroke's points along the path it is DRAWN on (strokeOn's straight lines), every `step` units or less.
function sampleCurve(pts, step = 2) {
  const n = Math.floor(pts.length / 2);
  const out = [pts[0], pts[1]];
  for (let s = 1; s < n; s++) {
    const ax = pts[s * 2 - 2], ay = pts[s * 2 - 1], bx = pts[s * 2], by = pts[s * 2 + 1];
    const k = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let i = 1; i <= k; i++) out.push(ax + ((bx - ax) * i) / k, ay + ((by - ay) * i) / k);
  }
  return out;
}

// the box a stroke's samples lie in
function boxOf(samples) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let j = 0; j < samples.length; j += 2) {
    const x = samples[j], y = samples[j + 1];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return { x0, y0, x1, y1 };
}
const boxesMeet = (a, b, r) => a.x0 - r <= b.x1 && b.x0 - r <= a.x1 && a.y0 - r <= b.y1 && b.y0 - r <= a.y1;

// The rubbing-out pass compares samples with samples: past this many comparisons it gives up and drops
// nothing (the joining of runs is still done) — so a save never waits long on it.
export const COMPACT_WORK = 3e6;
export function compact(model) {
  const items = normalize(model).items;
  const strokes = [];
  const texts = [];
  for (const it of items) {
    if (it.t === 'text') texts.push(it);
    else for (const pts of strokesOf(it)) strokes.push({ t: it.t, c: it.c, w: it.w, pts });
  }
  if (strokes.some((s) => s.t === 'erase')) {
    for (const s of strokes) {
      s.samples = sampleCurve(s.pts);
      s.box = boxOf(s.samples);
    }
    const gone = new Set();
    let work = 0;
    try {
      // 1. ink every sample of which lies well inside some LATER eraser's stroke is gone from the board
      //    (inside it by the eraser's half-width less the ink's, less a margin for the sampling)
      strokes.forEach((ink, i) => {
        if (ink.t !== 'ink') return;
        const later = strokes.filter((e, j) => j > i && e.t === 'erase' && e.w > ink.w + 4 && boxesMeet(e.box, ink.box, e.w / 2));
        if (!later.length) return;
        const pts = ink.samples;
        for (let j = 0; j < pts.length; j += 2) {
          const x = pts[j], y = pts[j + 1];
          let hit = false;
          for (const e of later) {
            const r = e.w / 2 - ink.w / 2 - 2;
            const r2 = r * r, es = e.samples;
            work += es.length / 2;
            for (let q = 0; q < es.length && !hit; q += 2) hit = (es[q] - x) ** 2 + (es[q + 1] - y) ** 2 <= r2;
            if (hit) break;
          }
          if (work > COMPACT_WORK) throw new Error('too much');
          if (!hit) return;
        }
        gone.add(ink);
      });
      // 2. an eraser that reaches no earlier ink still on the board rubs out nothing
      strokes.forEach((e, i) => {
        if (e.t !== 'erase') return;
        const earlier = strokes.filter((s, j) => j < i && s.t === 'ink' && !gone.has(s) && boxesMeet(s.box, e.box, e.w / 2 + s.w / 2 + 2));
        const es = e.samples;
        for (const ink of earlier) {
          const r = e.w / 2 + ink.w / 2 + 2;
          const r2 = r * r, is = ink.samples;
          work += (es.length / 2) * (is.length / 2);
          if (work > COMPACT_WORK) throw new Error('too much');
          for (let a = 0; a < es.length; a += 2) for (let b = 0; b < is.length; b += 2) if ((es[a] - is[b]) ** 2 + (es[a + 1] - is[b + 1]) ** 2 <= r2) return;
        }
        gone.add(e);
      });
      for (const s of gone) s.gone = true;
    } catch {
      // too big a board to look into now: everything is kept (nothing is ever dropped half-judged)
    }
  }
  // runs of one kind, colour and width joined into one item
  const out = [];
  for (const s of strokes) {
    if (s.gone) continue;
    const last = out[out.length - 1];
    if (last && last.t === s.t && last.c === s.c && last.w === s.w) last.parts.push(s.pts);
    else out.push({ t: s.t, c: s.c, w: s.w, parts: [s.pts] });
  }
  const joined = out.map((r) => (r.t === 'ink' ? { t: 'ink', c: r.c, w: r.w, p: pack(r.parts) } : { t: 'erase', w: r.w, p: pack(r.parts) }));
  return { v: 1, items: [...joined, ...texts], at: typeof model?.at === 'string' ? model.at : null };
}
