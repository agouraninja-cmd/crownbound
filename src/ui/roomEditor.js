import { DECOR, SUITES, THEMES, LIMIT, fits, layoutOf } from '../scene/campus/housingPlan.js';
import './roomEditor.css';

const hex = n => '#' + n.toString(16).padStart(6, '0');
const snap = n => Math.round(n * 10) / 10;

// The engraving is drawn in centimetres. Positive quarter turns in the game
// go counterclockwise when seen from overhead. All silhouettes face down.
function engraving(item, i, selected, palette) {
  const { x, z, turn, id } = item;
  const { w, d, name } = DECOR[id];
  const W = w * 50, D = d * 50;
  const cloth = hex(palette.cloth), gold = hex(palette.accent);
  const rect = (a, b, width, height, color, r = 2) =>
    `<rect x="${a}" y="${b}" width="${width}" height="${height}" rx="${r}" fill="${color}"/>`;
  const pane = rect(-W, -D, W * 2, D * 2, id === 'rug' ? cloth : hex(palette.wood), 5);
  let art = '';
  if (id === 'bed') {
    art += rect(-74, -112, 148, 224, '#fff0da');
    art += rect(-71, -107, 66, 41, '#fffbeb', 9) + rect(5, -107, 66, 41, '#fffbeb', 9);
    art += rect(-77, -58, 154, 173, cloth) + rect(-78, 84, 156, 13, gold);
  } else if (id === 'sofa' || id === 'chair') {
    art += rect(-W + 10, -40, W * 2 - 20, 80, cloth, 9);
    art += rect(-W + 6, -43, W * 2 - 12, 22, gold, 9);
  } else if (id === 'desk' || id === 'table') {
    art += rect(-34, -19, 25, 36, '#fbeed7') + rect(-9, -19, 25, 36, '#fbeed7');
    art += '<circle cx="44" r="11" fill="#e9decf"/><circle cx="44" r="7" fill="#582e23"/>';
  } else if (id === 'rug') {
    art += rect(-145, -106, 290, 212, 'none') + '<path d="M-70,0 0,-76 70,0 0,76Z" fill="' + gold + '"/>';
  } else if (id === 'lamp' || id === 'planter') {
    art += '<circle r="' + (W - 1) + '" fill="' + (id === 'lamp' ? '#ffcb72' : '#4b7958') + '"/>';
    art += '<circle r="' + W * 0.52 + '" fill="' + (id === 'lamp' ? '#ffebc3' : '#96b867') + '"/>';
  } else if (id === 'shelf') {
    for (let k = 0; k < 12; k++) art += rect(-69 + k * 11.5, -17, 11, 34, [cloth, '#efe4b9', gold][k % 3]);
  } else if (id === 'kitchen') {
    art += rect(-103, -34, 207, 68, '#f8e3ba') + rect(16, -27, 78, 52, '#b4cfc6');
    art += '<circle cx="-48" r="23" fill="#595149"/>';
  } else if (id === 'hearth') {
    art += rect(-54, -18, 108, 48, '#563833');
    for (const a of [-28, 0, 28]) art += rect(a - 10, -7, 20, 29, '#ff9956', 9);
  }
  return `<g data-index="${i}" transform="translate(${x*100} ${z*100}) rotate(${-turn*90})" stroke="#472c21" stroke-width="2.5">
    <title>${name}</title>${pane}${art}
    ${selected ? `<rect x="${-W-5}" y="${-D-5}" width="${2*W+10}" height="${2*D+10}" rx="8" fill="none" stroke="#fff8b3" stroke-width="6"/><path d="M-12,${D+13}h24l-12,12z" fill="#fff8b3"/>` : ''}
  </g>`;
}

// Work on a copy. Esc or Cancel never changes the furniture in the scene.
export function editRoom(type, layout) {
  const room = SUITES[type];
  const { w, d } = room;
  const dialog = document.createElement('dialog');
  dialog.className = 'highstrand-menu room-editor';
  dialog.setAttribute('aria-label', 'Decorate my room');
  dialog.innerHTML = `
    <small>Highstrand · ${room.name}</small>
    <h2>Decorate my room</h2>
    <div class="room-colours">${Object.entries(THEMES).map(([key, t]) =>
      `<button data-theme="${key}"><i style="background:linear-gradient(125deg,${hex(t.cloth)} 62%,${hex(t.accent)} 62%)"></i>${t.name}</button>`).join('')}</div>
    <div class="room-layout">
      <div class="room-tools">
        <small>Furnishings</small>
        <div class="room-items">${Object.entries(DECOR).map(([id, obj]) =>
          `<button data-add="${id}">${obj.name}</button>`).join('')}</div>
      </div>
      <div class="room-floor">
        <svg aria-label="Floor plan. Drag to move furniture." viewBox="${-50*w} ${-50*d} ${100*w} ${100*d}" tabindex="0"></svg>
        <div class="room-status" role="status"></div>
        <div class="room-actions">
          <button data-act="rotate">Rotate</button><button data-act="remove">Remove</button>
          <button data-act="undo">Undo</button><button data-act="reset">Restore original</button>
        </div>
      </div>
    </div>
    <p>Drag to move. Use [ and ] to select a piece, arrows to move, R to turn and Delete to remove.</p>
    <footer><button data-act="cancel">Cancel</button><button data-act="save">Save my room</button></footer>`;
  return new Promise(resolve => {
    const plan = dialog.querySelector('svg');
    const status = dialog.querySelector('.room-status');
    const button = act => dialog.querySelector('[data-act="' + act + '"]');
    const history = [];
    let selection = -1;
    let drag = null;
    let draft = layoutOf(type, layout);

    function draw(note = '') {
      const { theme, items } = draft;
      const pal = THEMES[theme];
      const picked = items[selection];
      const marks = items.map((it, i) => engraving(it, i, i === selection, pal));
      const layer = rug => marks.filter((_, i) => (items[i].id === 'rug') === rug).join('');
      plan.innerHTML = `<defs><pattern id="floorboards" patternUnits="userSpaceOnUse" width="160" height="48">
        <rect width="160" height="48" fill="${hex(pal.wood)}"/>
        <path d="M0 0h160M0 24h160M22 0v24M105 24v24" stroke="${hex(pal.trim)}" stroke-width="2" opacity=".37"/>
      </pattern></defs>
      <rect x="-50%" y="-50%" width="100%" height="100%" fill="url(#floorboards)"/>
      <rect x="${-w * 40}" y="${-50*d}" width="${w*80}" height="10" fill="#c7e7d0"/>
      <path d="M-95 ${50*d}v-220h190v220" stroke="#ffe3ab" stroke-width="2" stroke-dasharray="7 6" opacity=".7" fill="#ffdca71f"/>
      <text x="0" y="${50*d-24}" fill="#fffadf" text-anchor="middle" font-size="27">Door</text>
      ${layer(true)}${layer(false)}`;
      for (const b of dialog.querySelectorAll('[data-theme]')) b.setAttribute('aria-pressed', b.dataset.theme === theme);
      for (const b of dialog.querySelectorAll('[data-add]')) b.disabled = items.length >= LIMIT;
      button('undo').disabled = !history.length;
      button('rotate').disabled = button('remove').disabled = !picked;
      status.textContent = note || (picked ? DECOR[picked.id].name : pal.name) + '   ·   ' + items.length + ' of ' + LIMIT + ' pieces';
    }
    function remember(value = draft) {
      history.push(value);
      if (history.length > 64) history.shift();
    }
    function place(next) {
      const items = [...draft.items];
      items[selection] = next;
      draft = { ...draft, items };
      draw();
    }
    function nearest(item, skip) {
      // Search outwards in rings from a clear floor space or the old centre.
      for (let r = 0; r <= Math.max(w, d) * 5; r++) {
        for (let i = -r; i <= r; i++) for (const s of [-r, r]) {
          for (const [u, v] of [[i, s], [s, i]]) {
            const candidate = { ...item, x: snap(item.x + u / 5), z: snap(item.z + v / 5) };
            if (fits(room, draft.items, candidate, skip)) return candidate;
          }
        }
      }
    }
    function shift(x, z, step = false) {
      const next = { ...draft.items[selection], x: snap(x), z: snap(z) };
      if (!fits(room, draft.items, next, selection)) {
        status.textContent = 'Keep furniture inside the walls and clear of other pieces and the door.';
        return;
      }
      if (step) remember();
      place(next);
    }
    function finish(value) {
      dialog.close();
      dialog.remove();
      resolve(value);
    }
    dialog.onclick = e => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const { add, act, theme } = b.dataset;
      if (act === 'save' || act === 'cancel') return finish(act === 'save' ? draft : null);
      if (act === 'undo') {
        draft = history.pop();
        selection = -1;
      } else if (act === 'reset') {
        remember();
        draft = layoutOf(type);
        selection = -1;
      } else if (theme) {
        if (theme !== draft.theme) remember();
        draft = { ...draft, theme };
      } else if (add || act === 'rotate') {
        const current = draft.items[selection];
        const item = add ? { id: add, x: 0, z: 0, turn: 0 } : { ...current, turn: (current.turn + 1) % 4 };
        const next = nearest(item, add ? -1 : selection);
        if (!next) return draw('Make a little more space for this piece.');
        remember();
        if (add) selection = draft.items.length;
        place(next);
        plan.focus({ preventScroll: true });
        return;
      } else if (act === 'remove') {
        remember();
        draft = { ...draft, items: draft.items.filter((_, i) => i !== selection) };
        selection = -1;
      }
      draw();
    };
    function point(e) {
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(plan.getScreenCTM().inverse());
      return { x: p.x / 100, z: p.y / 100 };
    }
    plan.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      const idx = e.target.closest('[data-index]')?.dataset.index;
      selection = idx === undefined ? -1 : Number(idx);
      if (selection >= 0) {
        const coord = point(e), item = draft.items[selection];
        drag = { id: e.pointerId, before: draft, dx: item.x - coord.x, dz: item.z - coord.z };
        plan.setPointerCapture(e.pointerId);
      }
      draw();
    };
    plan.onpointermove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = point(e);
      shift(p.x + drag.dx, p.z + drag.dz);
    };
    plan.onlostpointercapture = () => {
      if (drag && drag.before !== draft) remember(drag.before);
      drag = null;
      draw();
    };
    dialog.oncancel = e => { e.preventDefault(); finish(null); };
    dialog.onkeydown = e => {
      e.stopPropagation();
      if (drag) return;
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') {
        e.preventDefault();
        button('undo').click();
      }
      // A rug covered by furniture must be reachable without clearing it first.
      const count = draft.items.length;
      if (count && (e.code === 'BracketLeft' || e.code === 'BracketRight')) {
        e.preventDefault();
        selection = e.code === 'BracketLeft' ? (selection <= 0 ? count - 1 : selection - 1) : (selection + 1) % count;
        plan.focus({ preventScroll: true });
        draw();
        return;
      }
      if (selection < 0) return;
      const item = draft.items[selection];
      const delta = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.code];
      if (delta) {
        e.preventDefault();
        shift(item.x + 0.1 * delta[0], item.z + 0.1 * delta[1], true);
      }
      if (e.code === 'KeyR') button('rotate').click();
      if (e.code === 'Delete') button('remove').click();
    };
    draw();
    document.body.append(dialog);
    dialog.showModal();
  });
}
