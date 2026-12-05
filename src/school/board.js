import * as THREE from 'three';
import { mesh, bake } from '../scene/meshUtils.js';

// The slate board at the front of a classroom: what the professor writes as
// she teaches (a lesson step's `board`: a title, a few short lines, and a
// block of code). It is drawn on a canvas and shown on the wall as a texture,
// written out a line at a time as chalk would be — so the class watches it go
// up — and the same words are kept for the lesson's own card on the screen,
// where they can be read at any size (classroom.js).
//
//   const board = createBoard({ width, height })   board.group: the board and its frame, facing +z, centred on its origin
//   board.write({ title, lines, code }, { at once })   wipe it and write afresh
//   board.wipe()                                     a clean slate
//   board.update(dt)                                 the chalk moving (call every frame it can be seen)

const PX = 1024; // the canvas's width; its height keeps the board's proportions
const CHALK = '#f1ede2';
const GOLD = '#e6c06a';
const CODE = '#bfe3d8';
const SLATE_BG = '#25322e';

export function createBoard({ width = 4.4, height = 2.1, frame = 0xb98f55 } = {}) {
  const H = Math.round((PX * height) / width);
  const canvas = document.createElement('canvas');
  canvas.width = PX;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const full = document.createElement('canvas'); // the whole board written, revealed onto `canvas` a stroke at a time
  full.width = PX;
  full.height = H;
  const fctx = full.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const group = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  face.position.z = 0.03;
  group.add(face);
  // the frame, the chalk ledge, a stick of chalk: folded into one mesh (bake)
  const frameG = new THREE.Group();
  const rail = (w, h, x, y) => frameG.add(mesh(new THREE.BoxGeometry(w, h, 0.1), frame, { x, y, z: 0.02 }));
  rail(width + 0.24, 0.12, 0, height / 2 + 0.06);
  rail(width + 0.24, 0.12, 0, -height / 2 - 0.06);
  rail(0.12, height, -width / 2 - 0.06, 0);
  rail(0.12, height, width / 2 + 0.06, 0);
  frameG.add(mesh(new THREE.BoxGeometry(width * 0.9, 0.05, 0.18), frame, { y: -height / 2 - 0.12, z: 0.1 }));
  frameG.add(mesh(new THREE.BoxGeometry(0.12, 0.025, 0.025), 0xf4f1e8, { x: width * 0.25, y: -height / 2 - 0.08, z: 0.12, shadow: false }));
  bake(frameG);
  group.add(frameG);

  let reveal = 1; // 0..1 of the written board shown
  let shown = null;
  // the slate itself: dark, faintly mottled, with the ghosts of old lessons wiped
  function slate(c) {
    c.fillStyle = SLATE_BG;
    c.fillRect(0, 0, PX, H);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) {
      c.fillStyle = `rgba(255,255,255,${0.012 + rnd() * 0.02})`;
      c.beginPath();
      c.ellipse(rnd() * PX, rnd() * H, 30 + rnd() * 140, 8 + rnd() * 30, rnd() * 3, 0, Math.PI * 2);
      c.fill();
    }
  }

  // wrap text to a width, at the context's current font
  function wrap(c, text, max) {
    const words = String(text).split(/\s+/);
    const rows = [];
    let row = '';
    for (const w of words) {
      const test = row ? `${row} ${w}` : w;
      if (c.measureText(test).width > max && row) {
        rows.push(row);
        row = w;
      } else row = test;
    }
    if (row) rows.push(row);
    return rows;
  }

  // lay the whole board out on `full`, as large as it fits: a long title, a recap of long lines or a
  // tall block of code is written smaller rather than run off the board's edge
  function compose(content) {
    for (let k = 1; k > 0.5; k -= 0.06) if (layout(content, k) <= H - 12) return;
    layout(content, 0.5);
  }

  // the board written at scale k (1: the full size); returns how far down it reaches
  function layout({ title = '', lines = [], code = '' } = {}, k = 1) {
    slate(fctx);
    const pad = 54;
    let y = Math.round(74 * k);
    let bottom = 0;
    fctx.textBaseline = 'alphabetic';
    if (title) {
      fctx.fillStyle = GOLD;
      fctx.font = `bold ${Math.round(50 * k)}px 'IM Fell English', Georgia, serif`;
      // (a title too wide for the board at this size is narrowed to it)
      const tw = fctx.measureText(title).width;
      if (tw > PX - pad * 2) fctx.font = `bold ${Math.floor((50 * k * (PX - pad * 2)) / tw)}px 'IM Fell English', Georgia, serif`;
      fctx.fillText(title, pad, y);
      fctx.strokeStyle = 'rgba(230,192,106,0.55)';
      fctx.lineWidth = 3;
      fctx.beginPath();
      fctx.moveTo(pad, y + 16 * k);
      fctx.lineTo(pad + Math.min(PX - pad * 2, fctx.measureText(title).width + 30), y + 16 * k);
      fctx.stroke();
      bottom = y + 16 * k + 4;
      y += Math.round(62 * k);
    }
    const codeRows = code ? code.split('\n') : [];
    // the code takes the right half when there are lines too, else the width
    const split = lines.length && codeRows.length;
    const textW = split ? PX * 0.47 - pad : PX - pad * 2;
    fctx.fillStyle = CHALK;
    fctx.font = `${Math.round(36 * k)}px Georgia, 'Times New Roman', serif`;
    let ty = y + 8 * k;
    for (const line of lines) {
      const rows = wrap(fctx, line, textW - 30);
      rows.forEach((r, i) => {
        if (i === 0) {
          fctx.fillStyle = GOLD;
          fctx.fillText('•', pad, ty);
          fctx.fillStyle = CHALK;
        }
        fctx.fillText(r, pad + 30, ty);
        bottom = ty + 12 * k;
        ty += 44 * k;
      });
      ty += 8 * k;
    }
    if (codeRows.length) {
      const cx = split ? PX * 0.5 : pad;
      const cw = split ? PX * 0.5 - pad : PX - pad * 2;
      const size = Math.min(30 * k, Math.floor((cw - 40) / (Math.max(...codeRows.map((r) => r.length), 10) * 0.6)));
      const lineH = size * 1.32;
      const top = split ? y : ty + 4;
      const ch = codeRows.length * lineH + 32;
      fctx.fillStyle = 'rgba(0,0,0,0.28)';
      roundRect(fctx, cx, top, cw, Math.min(ch, H - top - 18), 14);
      fctx.fill();
      fctx.fillStyle = CODE;
      fctx.font = `${size}px ui-monospace, 'Cascadia Code', Consolas, Menlo, monospace`;
      codeRows.forEach((r, i) => fctx.fillText(r, cx + 20, top + 20 + size + i * lineH));
      bottom = Math.max(bottom, top + ch);
    }
    return bottom;
  }

  function draw() {
    slate(ctx);
    // the reveal: top to bottom, a band at a time, as chalk goes up
    const h = Math.round(H * reveal);
    if (h > 0) ctx.drawImage(full, 0, 0, PX, h, 0, 0, PX, h);
    texture.needsUpdate = true;
  }

  function write(content, { atOnce = false } = {}) {
    shown = content;
    compose(content);
    reveal = atOnce ? 1 : 0;
    draw();
  }

  function wipe() {
    shown = null;
    slate(fctx);
    reveal = 1;
    draw();
  }

  function update(dt) {
    if (reveal >= 1) return;
    reveal = Math.min(1, reveal + dt / 1.6);
    draw();
  }

  wipe();
  // the font may arrive after the first write: the board is written again once it is in
  document.fonts?.ready?.then(() => {
    if (shown) {
      compose(shown);
      draw();
    }
  });

  return { group, write, wipe, update, get content() { return shown; }, canvas };
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
