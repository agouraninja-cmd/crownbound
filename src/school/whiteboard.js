// The whiteboard (The Tutors and the Quiet Rooms): a study room's whiteboard,
// written on FULL SCREEN — a marker in four colours and three sizes, an
// eraser, typed words — and what he writes stays on the board in the room.
// The editor's canvas IS the board's: the room's 3D board hands over its own
// 2048 × 1024 canvas (its texture's source), the editor puts that very
// element on its stage while it is open (CSS-scaled to fit, 2:1, letterboxed)
// and gives it back, painted, when he leaves — so the caller has only to tell
// the texture it changed (once, on close).
//
//   openWhiteboard({ id, name, canvas, model, onSave, heard }) → Promise<{ changed, full }>
//     id        the board's id ('study:0'), for the picture's file name
//     name      what it is called ('Study Room I'), the editor's heading
//     canvas    the board's canvas (made here, 2048 × 1024, if none is given)
//     model     what is on it (src/school/boardmodel.js's MODEL; null = a clean board)
//     onSave(model) → bool    keeps it (the save: state.js keepBoard). Called a moment after every
//               stroke, word or undo, and as he leaves; false = it did not fit (BOARD_MAX): a line says the
//               board is full, and what he added is kept on the board in front of him only — until it
//               fits again, or he leaves (then the board shows what was kept)
//     heard     the lessons he has heard (ids, oldest first; or lessonsDone()'s { id: date }), for
//               "Write up a lesson"
//     Resolves when he leaves: changed — what is kept differs from what was given; full — the last of
//     what he wrote did not fit and was not kept.
//   paintBoard(canvas, model)   paint a saved model (or a clean board) into a board's canvas
//   whiteboardOpen()            one is open
//   closeWhiteboard()           leave it from outside (as Leave does, keeping what fits)
//
// Tools: Marker (P), Eraser (E: it rubs out ink, and typed words it is drawn across), Words (T: click
// to place, type, Enter for a new line, Esc or a click away sets them; click words already there to
// change them). Ctrl+Z undoes, Ctrl+Shift+Z or Ctrl+Y redoes; Clear asks first and can be undone while
// the board is open; "Write up a lesson" types a lesson he has heard onto it; Download saves a picture.
// Esc leaves (what he wrote stays).
//
// Keys and the mouse: while it is open none reach the game. Every key and pointer, mouse and wheel event
// is stopped at the root, and keys that fall to the page's body are caught on window and kept. Tab goes
// round inside it. The root carries [data-slate-root] (the classroom's Q, N, B and V defer to it) and,
// should a notebook be opened over it and closed again, takes back SCHOOL.sheet and body.talk-held as
// soon as it has the focus again (as the writing desk does).

import './school.css';
import './whiteboard.css';
import { SCHOOL } from './session.js';
import { BOARD, INKS, SIZES, FONT, LINE, fontAt, blankBoard, normalize, addStroke, addText, compact, fitsBoard, paintGround, paintInk, paintTexts, renderBoard, textBox, lessonNotes } from './boardmodel.js';
import { loadLessons, lessonById, classOfLesson } from './lessonLoader.js';
import { classById } from './catalogue.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// what is kept of a model: compacted — or, should compacting ever fail, as it is (a save is never lost to it)
const keepable = (m) => {
  try {
    return compact(m);
  } catch {
    return normalize(m);
  }
};
const calm = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const isTextField = (t) => !!t && (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio|range)$/i.test(t.type)) || t.isContentEditable);
const slug = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'whiteboard';

const svg = (body) => `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">${body}</svg>`;
const ICON = {
  board: svg('<rect x="2.5" y="3.5" width="15" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 16.5h10M7 13.5l-1.5 3M13 13.5l1.5 3M5.5 9.5c1.5-2 3-2.6 4.4-1.2 1.2 1.2 2.6.6 4.1-1.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>'),
  pen: svg('<path d="m12.6 3.4 4 4-8.9 8.9-4.6.6.6-4.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m11 5 4 4" stroke="currentColor" stroke-width="1.5"/>'),
  eraser: svg('<path d="m3.4 12.2 7.3-7.3a1.5 1.5 0 0 1 2.1 0l3.3 3.3a1.5 1.5 0 0 1 0 2.1L10.4 16H6.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m7.2 8.4 5.4 5.4M6.8 16h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  text: svg('<path d="M4 5V3.5h12V5M10 3.5v13M7.5 16.5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'),
  undo: svg('<path d="M7.5 5.5 4 9l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 9h7a4 4 0 0 1 0 8H9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
  redo: svg('<path d="M12.5 5.5 16 9l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 9h-7a4 4 0 0 0 0 8H11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
  clear: svg('<path d="M4.5 6h11M8 6V4h4v2M6 6l.8 10.5h6.4L14 6M8.6 9v5M11.4 9v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'),
  book: svg('<path d="M10 5.4C8.4 4.2 6 3.8 3 4v11c3-.2 5.4.2 7 1.4 1.6-1.2 4-1.6 7-1.4V4c-3-.2-5.4.2-7 1.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 5.4v11" stroke="currentColor" stroke-width="1.5"/>'),
  download: svg('<path d="M10 3v9.5M6 8.5l4 4 4-4M4 15.5h12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'),
  back: svg('<path d="M11.5 4.5 6 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
};
const SIZE_NAMES = ['Small', 'Medium', 'Large'];
const HINT = 'Draw with the marker · T for words · Ctrl+Z undoes · Esc leaves (what you wrote stays)';
const FULL_LINE = 'The board is full — what you add now isn’t kept. Clear some of it (Clear, or Undo) to make room.';

// ---------- painting a board's canvas from the save ----------

function layerLike(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d');
}

export function paintBoard(canvas, model) {
  const ctx = canvas?.getContext?.('2d');
  if (!ctx) return false;
  if (!canvas.width || !canvas.height) {
    canvas.width = BOARD.w;
    canvas.height = BOARD.h;
  }
  const layer = layerLike(canvas.width, canvas.height);
  renderBoard(ctx, normalize(model ?? blankBoard()), { w: canvas.width, h: canvas.height, layer });
  layer.canvas.width = layer.canvas.height = 0; // its memory back at once
  return true;
}

// ---------- the editor ----------

let current = null;
export const whiteboardOpen = () => !!current;
export function closeWhiteboard() {
  current?.close();
}

// a canvas lent to an editor → where it came from (its place, its class and style), until it is given back:
// opened again while the last editor is still fading out, the canvas is still on that editor's stage — the
// new one must give it back to where it FIRST came from, not to the stage of an editor that is gone
const lends = new WeakMap();

export function openWhiteboard(opts = {}) {
  current?.close();
  return new Promise((resolve) => {
    let editor = null, over = false;
    editor = build(opts, (result) => {
      over = true;
      if (current === editor) current = null;
      resolve(result);
    });
    if (!over) current = editor; // (an editor that could not open has already said so, and resolved)
  });
}

// the lessons heard, the latest first
function heardIds(heard) {
  let ids = [];
  if (Array.isArray(heard)) ids = [...heard].reverse();
  else if (heard && typeof heard === 'object')
    ids = Object.entries(heard)
      .map(([id, at], i) => ({ id, at: String(at ?? ''), i }))
      .sort((a, b) => (a.at === b.at ? b.i - a.i : a.at < b.at ? 1 : -1))
      .map((e) => e.id);
  return [...new Set(ids.filter((id) => typeof id === 'string' && /^[a-z0-9]+-\d+$/.test(id)))];
}

function build({ id = 'board', name = 'The whiteboard', canvas = null, model = null, onSave = null, heard = [] } = {}, done) {
  // the board's own canvas — or, given none, or one that has no 2D drawing to give (a WebGL canvas), one of
  // the editor's own: he can still write, and what he writes is still kept (the room's board shows it once
  // painted from the save)
  let board = canvas?.getContext?.('2d') ? canvas : null;
  if (!board) {
    board = document.createElement('canvas');
    board.width = BOARD.w;
    board.height = BOARD.h;
  } else if (!board.width || !board.height) {
    board.width = BOARD.w;
    board.height = BOARD.h;
  }
  const W = board.width, H = board.height, k = W / BOARD.w;
  const ctx = board.getContext('2d');
  const inkCanvas = document.createElement('canvas');
  inkCanvas.width = W;
  inkCanvas.height = H;
  const ink = inkCanvas.getContext('2d');
  const measureCtx = document.createElement('canvas').getContext('2d');
  const measure = (text, px) => {
    measureCtx.font = fontAt(px);
    return measureCtx.measureText(String(text ?? '')).width;
  };

  const given = normalize(model);
  const firstJson = JSON.stringify(keepable(given).items);
  const st = {
    items: given.items,
    undo: [],
    redo: [],
    tool: 'pen',
    color: INKS[0].c,
    size: 1, // medium: a 16 px marker, 88 px words — read easily from the chair
    stroke: null,
    editing: null,
    keptJson: firstJson, // what the save holds (as far as this editor knows)
    kept: given, // …and that model, to show again should what is in front of him not fit
    full: false,
    closed: false,
  };
  const prevFocus = document.activeElement;
  const cleanups = [];
  // the canvas is borrowed: where it was, and how it looked, to be given back as it was (if an editor before
  // this one has it still, fading out, where IT had it from)
  let lent = lends.get(board);
  if (!lent) {
    lent = { parent: board.parentNode, next: board.nextSibling, style: board.getAttribute('style'), cls: board.getAttribute('class') };
    lends.set(board, lent);
  }

  const root = document.createElement('div');
  root.className = 'wbd-root';
  root.dataset.slateRoot = 'whiteboard';
  root.dataset.wbd = id;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'wbd-heading');
  root.tabIndex = -1;
  const toolBtn = (tool, icon, text, keyName) =>
    `<button type="button" class="wbd-btn wbd-tool" data-tool="${tool}" aria-pressed="false" title="${esc(text)} (${keyName})">${icon}<span class="wbd-lbl">${esc(text)}</span></button>`;
  const actBtn = (act, icon, text, cls = '', title = text) =>
    `<button type="button" class="wbd-btn ${cls}" data-act="${act}" title="${esc(title)}">${icon}<span class="wbd-lbl">${esc(text)}</span></button>`;
  root.innerHTML = `
    <div class="wbd-frame">
      <header class="wbd-bar">
        <div class="wbd-title"><span class="wbd-sigil">${ICON.board}</span><h1 id="wbd-heading"><span class="wbd-kicker">The Quiet Rooms · the whiteboard</span><span class="wbd-name">${esc(name)}</span></h1></div>
        <div class="wbd-tools" role="toolbar" aria-label="Whiteboard tools">
          <div class="wbd-group" role="group" aria-label="Tool">
            ${toolBtn('pen', ICON.pen, 'Marker', 'P')}${toolBtn('eraser', ICON.eraser, 'Eraser', 'E')}${toolBtn('text', ICON.text, 'Words', 'T')}
          </div>
          <div class="wbd-group wbd-swatches" role="group" aria-label="Color">
            ${INKS.map((x) => `<button type="button" class="wbd-swatch" data-color="${x.c}" aria-pressed="false" aria-label="${x.name}" title="${x.name}" style="--sw:${x.c}"><i></i></button>`).join('')}
          </div>
          <div class="wbd-group wbd-sizes" role="group" aria-label="Size">
            ${SIZE_NAMES.map((n, i) => `<button type="button" class="wbd-size" data-size="${i}" aria-pressed="false" aria-label="${n}" title="${n}"><i style="--d:${6 + i * 5}px"></i></button>`).join('')}
          </div>
          <div class="wbd-group" role="group" aria-label="Changes">
            ${actBtn('undo', ICON.undo, 'Undo', 'wbd-icon', 'Undo (Ctrl+Z)')}${actBtn('redo', ICON.redo, 'Redo', 'wbd-icon', 'Redo (Ctrl+Y)')}${actBtn('clear', ICON.clear, 'Clear', 'wbd-quiet', 'Clear the board')}
          </div>
          <div class="wbd-group" role="group" aria-label="The board">
            ${actBtn('lesson', ICON.book, 'Write up a lesson', 'wbd-quiet', 'Type a lesson you have heard onto the board')}${actBtn('download', ICON.download, 'Download', 'wbd-quiet wbd-icon-sm', 'Download a picture of the board (.png)')}
          </div>
          ${actBtn('leave', ICON.back, 'Leave', 'wbd-primary', 'Leave the board (Esc) — what you wrote stays')}
        </div>
      </header>
      <div class="wbd-stage" data-wbd-stage>
        <div class="wbd-board"><div class="wbd-ring" hidden></div></div>
      </div>
      <footer class="wbd-foot"><span class="wbd-said" data-wbd-said aria-live="polite"></span></footer>
      <div class="wbd-veil" hidden><div class="wbd-dialog" role="dialog" aria-modal="true" aria-labelledby="wbd-dlg-title"></div></div>
    </div>`;
  const $ = (sel) => root.querySelector(sel);
  const stage = $('[data-wbd-stage]');
  const boardEl = $('.wbd-board');
  const ring = $('.wbd-ring');
  const said = $('[data-wbd-said]');
  const veil = $('.wbd-veil');
  const dialog = $('.wbd-dialog');
  board.classList.add('wbd-canvas');
  board.removeAttribute('style');
  boardEl.prepend(board);

  // ----- the line at the foot -----

  let saidTimer = 0;
  function say(text, tone = '') {
    clearTimeout(saidTimer);
    said.textContent = text;
    said.dataset.tone = tone;
    if (tone !== 'full')
      saidTimer = setTimeout(() => {
        said.textContent = st.full ? FULL_LINE : HINT;
        said.dataset.tone = st.full ? 'full' : '';
      }, 7000);
  }
  say(HINT);

  // ----- drawing: the finished ink on a layer of its own, the stroke in hand drawn onto it as it comes -----

  let raf = 0;
  function draw() {
    paintGround(ctx, W, H);
    ctx.drawImage(inkCanvas, 0, 0);
    paintTexts(ctx, st.items, { k, hide: st.editing?.item ?? null });
  }
  const queueDraw = () => {
    if (!raf && !st.closed) raf = requestAnimationFrame(() => ((raf = 0), draw()));
  };
  const rebuildInk = () => paintInk(ink, st.items, { w: W, h: H, k });
  function penOn(s) {
    ink.save();
    ink.globalCompositeOperation = s.t === 'erase' ? 'destination-out' : 'source-over';
    ink.strokeStyle = ink.fillStyle = s.t === 'erase' ? '#000' : s.c;
    ink.lineWidth = s.w * k;
    ink.lineCap = ink.lineJoin = 'round';
  }
  function segment(s, x0, y0, x1, y1) {
    penOn(s);
    ink.beginPath();
    ink.moveTo(x0 * k, y0 * k);
    ink.lineTo(x1 * k, y1 * k);
    ink.stroke();
    ink.restore();
  }
  function dot(s, x, y) {
    penOn(s);
    ink.beginPath();
    ink.arc(x * k, y * k, (s.w * k) / 2, 0, Math.PI * 2);
    ink.fill();
    ink.restore();
  }

  // ----- what is kept, and the history (in this sitting only) -----

  let saveTimer = 0;
  function flushSave() {
    clearTimeout(saveTimer);
    saveTimer = 0;
    const m = keepable({ v: 1, items: st.items, at: new Date().toISOString() });
    const json = JSON.stringify(m.items);
    if (json === st.keptJson) {
      if (st.full) {
        st.full = false;
        say('There’s room on the board again — what you wrote is kept.');
      }
      return true;
    }
    let ok;
    try {
      ok = onSave ? onSave(m) !== false : fitsBoard(m);
    } catch {
      ok = false;
    }
    if (ok) {
      st.keptJson = json;
      st.kept = m;
      if (st.full) say('There’s room on the board again — what you wrote is kept.');
      st.full = false;
    } else {
      st.full = true;
      say(FULL_LINE, 'full');
    }
    return ok;
  }
  const scheduleSave = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 450);
  };
  function refreshButtons() {
    $('[data-act="undo"]').disabled = !st.undo.length;
    $('[data-act="redo"]').disabled = !st.redo.length;
    $('[data-act="clear"]').disabled = !st.items.length;
  }
  function afterChange() {
    rebuildInk();
    queueDraw();
    refreshButtons();
    scheduleSave();
  }
  function change(next) {
    st.undo.push(st.items);
    if (st.undo.length > 300) st.undo.shift();
    st.items = next;
    st.redo = [];
    afterChange();
  }
  function undo() {
    finishText();
    if (!st.undo.length) return say('Nothing to undo.');
    st.redo.push(st.items);
    st.items = st.undo.pop();
    afterChange();
    say('Undone.');
  }
  function redo() {
    finishText();
    if (!st.redo.length) return say('Nothing to redo.');
    st.undo.push(st.items);
    st.items = st.redo.pop();
    afterChange();
    say('Done again.');
  }

  // ----- the tools -----

  function setTool(tool) {
    finishText();
    st.tool = tool;
    for (const b of root.querySelectorAll('[data-tool]')) b.setAttribute('aria-pressed', String(b.dataset.tool === tool));
    boardEl.dataset.using = tool; // (not data-tool: that is what the toolbar's buttons are found by)
    ring.hidden = true;
    refreshSwatches();
  }
  function refreshSwatches() {
    for (const b of root.querySelectorAll('[data-color]')) b.setAttribute('aria-pressed', String(b.dataset.color === st.color));
    for (const b of root.querySelectorAll('[data-size]')) b.setAttribute('aria-pressed', String(Number(b.dataset.size) === st.size));
    root.querySelector('.wbd-swatches').classList.toggle('off', st.tool === 'eraser');
  }
  function setColor(c) {
    st.color = c;
    if (st.tool === 'eraser') setTool('pen');
    if (st.editing) {
      st.editing.c = c;
      placeText();
    }
    refreshSwatches();
  }
  function setSize(i) {
    st.size = i;
    if (st.editing) {
      st.editing.s = SIZES.text[i];
      placeText();
    }
    refreshSwatches();
  }

  // ----- the pointer on the board -----

  let rect = null;
  const toBoard = (e, r = rect ?? board.getBoundingClientRect()) => ({ x: ((e.clientX - r.left) * BOARD.w) / r.width, y: ((e.clientY - r.top) * BOARD.h) / r.height });
  const textAt = (p) => {
    for (let i = st.items.length - 1; i >= 0; i--) {
      const it = st.items[i];
      if (it.t !== 'text') continue;
      const b = textBox(it, measure);
      if (p.x >= b.x - 8 && p.x <= b.x + b.w + 8 && p.y >= b.y - 4 && p.y <= b.y + b.h + 4) return it;
    }
    return null;
  };
  function down(e) {
    if (st.closed || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (st.stroke) {
      // a second finger draws nothing; the same pointer down again means its last pointerup never came
      // (let go outside the window with no capture to bring it): that stroke ends here
      if (e.pointerId !== st.stroke.id) return;
      endStroke();
    }
    e.preventDefault();
    if (st.editing) {
      // a click away sets the words
      finishText(true);
      return;
    }
    rect = board.getBoundingClientRect();
    const p = toBoard(e);
    if (st.tool === 'text') {
      const hit = textAt(p);
      if (hit) openText({ x: hit.x, y: hit.y }, hit);
      else openText({ x: p.x - 4, y: p.y - (SIZES.text[st.size] * LINE) / 2 });
      return;
    }
    const t = st.tool === 'eraser' ? 'erase' : 'ink';
    st.stroke = { t, c: st.color, w: SIZES[t][st.size], pts: [p.x, p.y], id: e.pointerId };
    try {
      board.setPointerCapture(e.pointerId);
    } catch {}
    dot(st.stroke, p.x, p.y);
    queueDraw();
  }
  function move(e) {
    hover(e);
    const s = st.stroke;
    if (!s || e.pointerId !== s.id) return;
    // no button down: he let go where the board could not hear it — the stroke ended there, and the
    // pointer only passes over the board now (it must not go on drawing). Real input only: a page's own
    // synthetic events (the benches) may leave `buttons` out.
    if (e.isTrusted && e.buttons === 0) return endStroke();
    const list = e.getCoalescedEvents?.();
    for (const ev of list && list.length ? list : [e]) {
      const p = toBoard(ev);
      const n = s.pts.length;
      const lx = s.pts[n - 2], ly = s.pts[n - 1];
      if (Math.hypot(p.x - lx, p.y - ly) < 0.8) continue;
      s.pts.push(p.x, p.y);
      segment(s, lx, ly, p.x, p.y);
    }
    queueDraw();
  }
  function up(e) {
    if (st.stroke && (e.pointerId === undefined || e.pointerId === st.stroke.id)) endStroke();
  }
  function endStroke() {
    const s = st.stroke;
    if (!s) return;
    st.stroke = null;
    try {
      board.releasePointerCapture(s.id);
    } catch {}
    let next = addStroke({ items: st.items }, { t: s.t, c: s.c, w: s.w, points: s.pts }).items;
    if (s.t === 'erase') {
      // typed words the eraser was drawn across go with it (Undo brings them back)
      const crossed = new Set();
      const pts = [];
      for (let i = 0; i + 1 < s.pts.length; i += 2) {
        const [x0, y0, x1, y1] = i + 3 < s.pts.length ? s.pts.slice(i, i + 4) : [s.pts[i], s.pts[i + 1], s.pts[i], s.pts[i + 1]];
        const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 4));
        for (let q = 0; q <= steps; q++) pts.push(x0 + ((x1 - x0) * q) / steps, y0 + ((y1 - y0) * q) / steps);
      }
      for (const it of st.items) {
        if (it.t !== 'text') continue;
        const b = textBox(it, measure);
        for (let i = 0; i < pts.length; i += 2)
          if (pts[i] >= b.x && pts[i] <= b.x + b.w && pts[i + 1] >= b.y && pts[i + 1] <= b.y + b.h) {
            crossed.add(it);
            break;
          }
      }
      if (crossed.size) {
        next = next.filter((it) => !crossed.has(it));
        const words = [...crossed].map((it) => it.text.replace(/\s+/g, ' ').trim()).join(' · ');
        say(`Rubbed out “${words.length > 60 ? `${words.slice(0, 58)}…` : words}” — Undo brings it back.`);
      }
    }
    if (next === st.items) {
      rebuildInk();
      queueDraw();
      return;
    }
    change(next);
  }
  function hover(e) {
    if (st.tool !== 'eraser' || st.closed) return void (ring.hidden = true);
    const r = board.getBoundingClientRect();
    const d = SIZES.erase[st.size] * (r.width / BOARD.w);
    ring.hidden = false;
    ring.style.width = ring.style.height = `${d}px`;
    ring.style.left = `${e.clientX - r.left}px`;
    ring.style.top = `${e.clientY - r.top}px`;
  }
  board.addEventListener('pointerdown', down);
  board.addEventListener('pointermove', move);
  board.addEventListener('pointerup', up);
  board.addEventListener('pointercancel', up);
  board.addEventListener('lostpointercapture', up);
  const noMenu = (e) => e.preventDefault();
  board.addEventListener('contextmenu', noMenu);
  const out = () => (ring.hidden = true);
  board.addEventListener('pointerleave', out);
  cleanups.push(() => {
    board.removeEventListener('pointerdown', down);
    board.removeEventListener('pointermove', move);
    board.removeEventListener('pointerup', up);
    board.removeEventListener('pointercancel', up);
    board.removeEventListener('lostpointercapture', up);
    board.removeEventListener('contextmenu', noMenu);
    board.removeEventListener('pointerleave', out);
  });

  // ----- typed words: a box laid over the board where he clicked -----

  function openText(at, item = null) {
    const ta = document.createElement('textarea');
    ta.className = 'wbd-type';
    ta.setAttribute('wrap', 'off');
    ta.setAttribute('aria-label', 'Words to write on the board (Enter for a new line, Esc to set them)');
    ta.value = item?.text ?? '';
    st.editing = { item, ta, x: at.x, y: at.y, s: item ? item.s : SIZES.text[st.size], c: item ? item.c : st.color };
    boardEl.append(ta);
    ta.addEventListener('input', placeText);
    ta.addEventListener('blur', () => finishText());
    placeText();
    queueDraw(); // (words being changed are not drawn under their box)
    setTimeout(() => {
      if (st.editing?.ta !== ta) return;
      ta.focus({ preventScroll: true });
      ta.setSelectionRange(ta.value.length, ta.value.length);
    }, 0);
  }
  function placeText() {
    const e = st.editing;
    if (!e) return;
    const scale = (boardEl.clientWidth || BOARD.w) / BOARD.w; // css px a board unit
    const lines = e.ta.value.split('\n');
    const wide = Math.max(e.s * 0.6, ...lines.map((ln) => measure(ln, e.s))) + e.s * 0.7;
    Object.assign(e.ta.style, {
      left: `${e.x * scale}px`,
      top: `${e.y * scale}px`,
      fontSize: `${e.s * scale}px`,
      lineHeight: String(LINE), // the board's own (paintTexts): the lines stand where they will be drawn
      color: e.c,
      width: `${Math.min(wide, BOARD.w * 2) * scale}px`,
      height: `${lines.length * e.s * LINE * scale + 2}px`,
    });
  }
  // the words in the box set on the board (empty: none, or those that were there rubbed out)
  function finishText(refocus = false) {
    const e = st.editing;
    if (!e) return;
    st.editing = null;
    const text = e.ta.value.replace(/\r\n?/g, '\n').replace(/\s+$/, '');
    e.ta.remove();
    if (e.item) {
      const same = text === e.item.text && e.c === e.item.c && e.s === e.item.s;
      if (same) queueDraw();
      else {
        const at = st.items.indexOf(e.item);
        const next = st.items.filter((x) => x !== e.item);
        if (text.trim()) {
          const one = addText({ items: [] }, { c: e.c, s: e.s, x: e.x, y: e.y, text }).items[0];
          if (one) next.splice(Math.max(0, at), 0, one);
        }
        change(next);
        say(text.trim() ? 'Changed.' : 'Those words are rubbed out — Undo brings them back.');
      }
    } else if (text.trim()) {
      const next = addText({ items: st.items }, { c: e.c, s: e.s, x: e.x, y: e.y, text }).items;
      if (next !== st.items) change(next);
    } else queueDraw();
    if (refocus && !st.closed) root.focus({ preventScroll: true });
  }

  // ----- its own small dialog (Esc goes back) -----

  let dialogBack = null;
  let dialogGen = 0; // which dialog is up: a fetch that ends after it was shut (or another opened) does nothing
  function openDialog(html, back) {
    dialogGen++;
    dialog.onclick = null;
    dialog.innerHTML = html;
    veil.hidden = false;
    dialogBack = back;
    setTimeout(() => (dialog.querySelector('[data-first]') ?? dialog.querySelector('button'))?.focus({ preventScroll: true }), 20);
  }
  function shutDialog() {
    dialogGen++;
    veil.hidden = true;
    dialog.onclick = null;
    dialog.innerHTML = '';
    dialogBack = null;
    if (!st.closed) root.focus({ preventScroll: true });
  }
  function confirmBox({ title, text, yes, no, danger = false }) {
    return new Promise((res) => {
      const answer = (v) => {
        shutDialog();
        res(v);
      };
      openDialog(
        `<h2 id="wbd-dlg-title">${esc(title)}</h2><p>${esc(text)}</p>
         <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-quiet" data-dlg="no" ${danger ? 'data-first' : ''}>${esc(no)}</button><button type="button" class="wbd-btn ${danger ? 'wbd-danger' : 'wbd-primary'}" data-dlg="yes" ${danger ? '' : 'data-first'}>${esc(yes)}</button></div>`,
        () => answer(false)
      );
      dialog.onclick = (e) => {
        const b = e.target.closest('[data-dlg]');
        if (b) answer(b.dataset.dlg === 'yes');
      };
    });
  }
  veil.addEventListener('click', (e) => {
    if (e.target === veil) dialogBack?.();
  });

  // ----- clear, write up a lesson, download -----

  async function clearBoard() {
    finishText();
    if (!st.items.length) return say('The board is already clean.');
    const yes = await confirmBox({ title: 'Clear the whole board?', text: 'Everything on it goes. Undo brings it back while you are still at the board.', yes: 'Clear it', no: 'Keep it', danger: true });
    if (!yes || st.closed) return;
    change([]);
    say('The board is clean — Undo brings it all back.');
  }

  async function writeUpLesson() {
    finishText();
    const ids = heardIds(heard);
    if (!ids.length) {
      openDialog(
        `<h2 id="wbd-dlg-title">Write up a lesson</h2><p>You haven’t heard a lesson yet. Hear one in class, then come back and write it up here.</p>
         <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-primary" data-dlg="no" data-first>All right</button></div>`,
        shutDialog
      );
      dialog.onclick = (e) => e.target.closest('[data-dlg]') && shutDialog();
      return;
    }
    const classes = [...new Set(ids.map(classOfLesson))];
    const codeOf = (c) => classById(c)?.code ?? c.toUpperCase();
    openDialog(
      `<h2 id="wbd-dlg-title">Write up a lesson</h2>
       <p>A lesson you have heard, typed onto the board large enough to read from the chair.</p>
       <label class="wbd-field"><span>Class</span><select data-ref="cls">${classes.map((c) => `<option value="${esc(c)}">${esc(codeOf(c))}${classById(c)?.title ? ` — ${esc(classById(c).title)}` : ''}</option>`).join('')}</select></label>
       <label class="wbd-field"><span>Lesson</span><select data-ref="les"></select></label>
       <label class="wbd-field"><span>What to write</span><select data-ref="part"><option value="recap">What to remember — its title and recap</option><option value="words">Its words, and what they mean</option></select></label>
       ${st.items.length ? '<p class="wbd-note">The board is wiped first — Undo brings back what was there.</p>' : ''}
       <div class="wbd-dlg-acts"><button type="button" class="wbd-btn wbd-quiet" data-dlg="no">Cancel</button><button type="button" class="wbd-btn wbd-primary" data-dlg="yes" data-first>Write it up</button></div>`,
      shutDialog
    );
    const cls = dialog.querySelector('[data-ref="cls"]');
    const les = dialog.querySelector('[data-ref="les"]');
    const fill = async () => {
      const c = cls.value;
      const mine = ids.filter((x) => classOfLesson(x) === c).sort((a, b) => Number(a.split('-').pop()) - Number(b.split('-').pop()));
      const pick = ids.find((x) => classOfLesson(x) === c); // the latest heard of it
      const option = (x) => `<option value="${esc(x)}"${x === pick ? ' selected' : ''}>Lesson ${esc(x.split('-').pop())}${lessonById(x)?.title ? ` — ${esc(lessonById(x).title)}` : ''}</option>`;
      les.innerHTML = mine.map(option).join('');
      await loadLessons(c);
      if (cls.value !== c || !dialog.contains(les)) return;
      const keep = les.value;
      les.innerHTML = mine.map(option).join('');
      les.value = keep;
    };
    cls.addEventListener('change', fill);
    dialog.onclick = async (e) => {
      const b = e.target.closest('[data-dlg]');
      if (!b) return;
      if (b.dataset.dlg !== 'yes') return shutDialog();
      const lessonId = les.value;
      const part = dialog.querySelector('[data-ref="part"]')?.value === 'words' ? 'words' : 'recap';
      b.disabled = true;
      const gen = dialogGen;
      await loadLessons(classOfLesson(lessonId));
      // shut while the lesson was fetched (Esc, Cancel, Leave): he changed his mind — nothing is written
      if (gen !== dialogGen || st.closed) return;
      const lesson = lessonById(lessonId);
      shutDialog();
      if (!lesson) return say('That lesson could not be fetched just now — try again in a moment.');
      const heading = `${codeOf(classOfLesson(lessonId))} · Lesson ${lessonId.split('-').pop()}`;
      const notes = lessonNotes(lesson, { heading, measure, part });
      change(notes.items.map((it) => addText({ items: [] }, it).items[0]).filter(Boolean));
      // what did not fit is said, and where to find it (the meanings are always in the notebook's Words tab)
      const rest = notes.part === 'words' ? (notes.left.words ? ` ${notes.left.words} more word${notes.left.words === 1 ? '' : 's'} didn’t fit — they’re in your notebook, under Words.` : '') : notes.left.recap ? ' Some of its recap didn’t fit — the lesson’s book on the shelves has the rest.' : '';
      say(`${heading} is on the board.${rest}`);
    };
    await fill();
  }

  function download() {
    finishText();
    draw();
    const file = `highstrand-${slug(name)}.png`;
    if (!board.toBlob) return say('A picture of the board could not be made here.');
    const failed = () => say('A picture of the board could not be made just now.');
    try {
      board.toBlob((blob) => {
        if (!blob) return failed();
        try {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = file;
          root.appendChild(a); // inside the root: its click is stopped there, and never reaches the game
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
          say(`A picture of the board is downloaded: ${file}`);
        } catch {
          failed(); // (a browser that refuses downloads here)
        }
      }, 'image/png');
    } catch {
      failed();
    }
  }

  async function leave() {
    finishText();
    endStroke();
    if (!flushSave()) {
      const go = await confirmBox({ title: 'The board is full', text: 'The last of what you wrote doesn’t fit, so it won’t be kept. The board will show what was kept before it.', yes: 'Leave anyway', no: 'Stay and make room', danger: true });
      if (!go) return;
    }
    close();
  }

  // ----- the buttons -----

  root.addEventListener('mousedown', (e) => {
    // picking a color or a size while typing keeps the box open, and changes its words
    if (st.editing && e.target.closest('[data-color], [data-size]')) e.preventDefault();
  });
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tool], [data-color], [data-size], [data-act]');
    if (!t || !root.contains(t) || veil.contains(t)) return;
    if (t.dataset.tool) setTool(t.dataset.tool);
    else if (t.dataset.color) setColor(t.dataset.color);
    else if (t.dataset.size) setSize(Number(t.dataset.size));
    else
      ({
        undo,
        redo,
        clear: clearBoard,
        lesson: writeUpLesson,
        download,
        leave,
      })[t.dataset.act]?.();
  });

  // ----- keys: none reach the game -----

  const focusables = (within) => [...within.querySelectorAll('button, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled && el.offsetParent !== null);
  function key(e) {
    if (e.type !== 'keydown') return;
    const mod = e.ctrlKey || e.metaKey;
    if (dialogBack) {
      if (e.key === 'Escape') {
        e.preventDefault();
        dialogBack();
      } else if (e.key === 'Tab') {
        const f = focusables(veil);
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (st.editing && e.target === st.editing.ta) return finishText(true);
      return leave();
    }
    if (e.key === 'Tab') {
      // round and round inside the board, never out to the game behind
      const f = focusables(root);
      const i = f.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i <= 0 : i === f.length - 1)) {
        e.preventDefault();
        f[e.shiftKey ? f.length - 1 : 0]?.focus();
      }
      return;
    }
    if (isTextField(e.target)) return; // the box keeps its own keys: Enter a new line, its own Ctrl+Z
    if (mod && (e.key === 'z' || e.key === 'Z')) {
      e.preventDefault();
      return e.shiftKey ? redo() : undo();
    }
    if (mod && (e.key === 'y' || e.key === 'Y')) {
      e.preventDefault();
      return redo();
    }
    if (mod || e.altKey || e.repeat) return;
    const tool = { p: 'pen', e: 'eraser', t: 'text' }[e.key.toLowerCase()];
    if (tool) {
      e.preventDefault();
      return setTool(tool);
    }
    if (e.key === 'Delete') {
      e.preventDefault();
      clearBoard();
    }
  }
  const onRootKey = (e) => {
    key(e);
    e.stopPropagation();
  };
  root.addEventListener('keydown', onRootKey);
  root.addEventListener('keyup', onRootKey);
  root.addEventListener('keypress', (e) => e.stopPropagation());
  const stop = (e) => e.stopPropagation();
  for (const ev of ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'auxclick', 'contextmenu', 'touchstart', 'touchmove', 'touchend']) root.addEventListener(ev, stop);
  root.addEventListener(
    'wheel',
    (e) => {
      e.stopPropagation();
      if (e.ctrlKey) e.preventDefault(); // a pinch is not the page's to zoom
    },
    { passive: false }
  );
  // keys that land outside the board (focus fell to the body) are the board's too
  const strays = (e) => {
    if (root.contains(e.target)) return;
    const t = e.target;
    if (t === document.body || t === document.documentElement || t === document || t === window) {
      e.stopPropagation();
      key(e);
      if (!e.defaultPrevented && !st.closed) root.focus({ preventScroll: true });
    }
  };
  window.addEventListener('keydown', strays, true);
  window.addEventListener('keyup', strays, true);
  cleanups.push(() => {
    window.removeEventListener('keydown', strays, true);
    window.removeEventListener('keyup', strays, true);
  });
  // a notebook opened over the board and closed again lets go of these: the board takes them back
  const hold = () => {
    SCHOOL.sheet = true;
    document.body.classList.add('talk-held');
  };
  root.addEventListener('focusin', hold);

  // ----- the board fitted to the stage: 2:1, as large as it goes -----

  function fit() {
    if (st.closed) return;
    const cs = getComputedStyle(stage);
    const aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const ah = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const w = Math.max(160, Math.floor(Math.min(aw, ah * 2)));
    boardEl.style.width = `${w}px`;
    boardEl.style.height = `${Math.floor(w / 2)}px`;
    placeText();
  }
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => fit());
    ro.observe(stage);
    cleanups.push(() => ro.disconnect());
  } else {
    window.addEventListener('resize', fit);
    cleanups.push(() => window.removeEventListener('resize', fit));
  }

  // ----- open and close -----

  // the canvas given back as it was lent (unless another editor has borrowed it since: that one gives it back)
  function giveBack() {
    if (board.parentNode !== boardEl) return;
    lends.delete(board);
    board.classList.remove('wbd-canvas');
    if (lent.cls === null) board.removeAttribute('class');
    else board.setAttribute('class', lent.cls);
    if (lent.style === null) board.removeAttribute('style');
    else board.setAttribute('style', lent.style);
    if (lent.parent && lent.parent.isConnected !== false) lent.parent.insertBefore(board, lent.next && lent.next.parentNode === lent.parent ? lent.next : null);
    else board.remove();
  }
  // SCHOOL.sheet and talk-held let go of — only if no other school screen still wants them
  function letGo() {
    if (!document.querySelector('.sc-overlay, .slate-root, [data-slate-root]')) SCHOOL.sheet = false;
    if (!document.querySelector('.sc-overlay, .slate-root, [data-slate-root], #sc-ask')) document.body.classList.remove('talk-held');
  }

  function close() {
    if (st.closed) return;
    finishText();
    endStroke();
    flushSave();
    const full = st.full;
    // what is left on the board is what is kept: should the last of it not fit, the board shows what did
    if (full) st.items = normalize(st.kept).items;
    st.closed = true;
    clearTimeout(saveTimer);
    clearTimeout(saidTimer);
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    rebuildInk();
    draw();
    for (const c of cleanups) {
      try {
        c();
      } catch {}
    }
    root.classList.add('closing');
    const gone = () => {
      giveBack();
      inkCanvas.width = inkCanvas.height = 0;
      root.remove();
      letGo();
    };
    if (calm()) gone();
    else setTimeout(gone, 140);
    if (prevFocus && document.contains(prevFocus) && prevFocus !== document.body) prevFocus.focus?.({ preventScroll: true });
    // (else let go of the focus: the root, fading out, must not keep the keys from the game for its last moment)
    else if (root.contains(document.activeElement)) document.activeElement.blur?.();
    done({ changed: st.keptJson !== firstJson, full });
  }

  try {
    document.exitPointerLock?.(); // the game's mouse-look lets go of the pointer
  } catch {}
  document.body.append(root);
  try {
    hold();
    fit();
    setTool('pen');
    refreshButtons();
    rebuildInk();
    draw();
  } catch (err) {
    // it could not be opened after all: nothing of it may be left behind (a screen over the game that swallows
    // every key, SCHOOL.sheet and talk-held held for good) — and the caller is answered, nothing changed
    console.warn('The whiteboard could not be opened:', err);
    st.closed = true;
    clearTimeout(saidTimer);
    for (const c of cleanups) {
      try {
        c();
      } catch {}
    }
    giveBack();
    root.remove();
    letGo();
    done({ changed: false, full: false });
    return { close() {}, root };
  }
  document.fonts?.ready?.then(() => !st.closed && queueDraw());
  root.focus({ preventScroll: true });

  return { close, root };
}

// (for the benches: the board's face, so a page can draw words as the board draws them)
export { FONT as BOARD_FONT };
