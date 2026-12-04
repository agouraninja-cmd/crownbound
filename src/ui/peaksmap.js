// The Peaks of Highstrand: the ten summits of the university round their ring,
// drawn as an ink-and-wash sheet in the Map's own style (SVG built here, as
// map.js builds the realm). One picture, used three ways:
//   - beside the realm on the Map (M) while he is at the university, and at the
//     map boards on the docks (spot 'peak-map' opens the Map): peaksSvg()
//   - as the blimp's chooser — the peaks are buttons; ← → (or ↑ ↓) go round the
//     ring, a digit picks a peak by its number (0 is the tenth), Enter flies,
//     Esc stays: chooseByBlimp()
//   - as the flight itself, the little blimp crossing from peak to peak: flight()
// …and a short card over the fade for a bridge crossed: crossingCard().
//
// Each peak is a little mountain with its college's emblem on its face (drawn
// in code), its name and its plain name; the bridges join each to the one
// before and the one after round the ring (walking east goes forward); the
// blimp's lines run from where he is to every other peak. What is taught on a
// peak — CAMPUSES[id].about and its majors' names — is said on hover or focus
// (peakNote).
import { CONFIG } from '../state/config.js';
import { CAMPUSES, RING, majorsOfCampus } from '../school/catalogue.js';
import { sfx } from './audio.js';

const INK = '#2b2014';
const FADED = '#5a4a33';
const WAX = '#8a2418';
const PAPER = '#ead9b0';
const W = 760;
const H = 640;
const CX = W / 2;
const CY = H / 2 + 12;
const RX = 282;
const RY = 228;

const f1 = (n) => Math.round(n * 10) / 10;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// where each peak stands on the sheet: the Commons at the foot (the road from the
// village comes up from the south), the next peak east of it, and so round
export function peakAt(id) {
  const i = Math.max(0, RING.indexOf(id));
  const a = Math.PI / 2 - (i * Math.PI * 2) / RING.length;
  return [CX + Math.cos(a) * RX, CY + Math.sin(a) * RY];
}

// a peak's name and what it is
export const peakName = (id) => CAMPUSES[id]?.name ?? id;
export const peakPlain = (id) => CAMPUSES[id]?.plain ?? '';
export const peakFull = (id) => `${peakName(id)} — ${peakPlain(id)}`;

// what is taught there: its about, and its majors (the peak's own)
export function peakNote(id) {
  const c = CAMPUSES[id];
  if (!c) return '';
  const majors = majorsOfCampus(id, { cross: false }).map((m) => m.name);
  const list = majors.length > 8 ? `${majors.slice(0, 8).join(', ')} and ${majors.length - 8} more` : majors.join(', ');
  return `${c.name} — ${c.plain}. ${c.about}${list ? ` Majors: ${list}.` : ''}`;
}

// ---------- the emblems: one small mark a college, about ±9 across ----------

function gear() {
  const pts = [];
  for (let k = 0; k < 16; k++) {
    const r = k % 2 ? 5.6 : 8;
    const a0 = (k * Math.PI) / 8 - 0.18;
    const a1 = (k * Math.PI) / 8 + 0.18;
    pts.push([Math.cos(a0) * r, Math.sin(a0) * r], [Math.cos(a1) * r, Math.sin(a1) * r]);
  }
  return `<path d="M${pts.map((p) => `${f1(p[0])},${f1(p[1])}`).join('L')}Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><circle r="2.6" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
}

const EMBLEMS = {
  // an open book
  commons: `<path d="M-8,-4Q-4,-7 0,-4Q4,-7 8,-4V5Q4,2 0,5Q-4,2 -8,5Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M0,-4V5M-5.5,-2.5L-2.2,-2M-5.5,0L-2.2,0.5M2.2,-2L5.5,-2.5M2.2,0.5L5.5,0" stroke="${INK}" stroke-width="0.8" fill="none"/>`,
  // a speech bubble, and its words
  languages: `<path d="M-8,-6H8V3H-1L-5,7.5L-4,3H-8Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M-5,-3H5M-5,0H2" stroke="${INK}" stroke-width="0.9"/>`,
  // the scales
  law: `<path d="M0,-7V6M-5,6.5H5M-7,-4H7" stroke="${INK}" stroke-width="1.3" fill="none"/><path d="M-7,-4L-9.5,1.5H-4.5ZM7,-4L4.5,1.5H9.5Z" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`,
  // a coin
  business: `<circle r="7.5" fill="#d9b25a" stroke="${INK}" stroke-width="1.2"/><circle r="4.8" fill="none" stroke="${INK}" stroke-width="0.8"/><path d="M0,-3V3" stroke="${INK}" stroke-width="1.1"/>`,
  // an arch and its keystone
  construction: `<path d="M-8,6V-1A8,8 0 0 1 8,-1V6H4.2V0.5A4.2,4.2 0 0 0 -4.2,0.5V6Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><path d="M-2.2,-9H2.2L1.5,-4.6H-1.5Z" fill="${WAX}" stroke="${INK}" stroke-width="0.8"/>`,
  // a gear
  engineering: gear(),
  // a chip and its pins
  tech: `<rect x="-5" y="-5" width="10" height="10" fill="#b8693a" stroke="${INK}" stroke-width="1.2"/><path d="M-3,-5V-8M0,-5V-8M3,-5V-8M-3,5V8M0,5V8M3,5V8M-5,-3H-8M-5,0H-8M-5,3H-8M5,-3H8M5,0H8M5,3H8" stroke="${INK}" stroke-width="0.9"/>`,
  // a green leaf (never a red cross)
  health: `<path d="M0,8C-8,3 -7,-5 0,-8.5C7,-5 8,3 0,8Z" fill="#7fa266" stroke="${INK}" stroke-width="1.1"/><path d="M0,8V-6M0,1L-3,-2M0,4L3,1" stroke="${INK}" stroke-width="0.8" fill="none"/>`,
  // a laurel wreath
  sports: `<path d="M-2,7A8,8 0 0 1 -6,-6M2,7A8,8 0 0 0 6,-6" stroke="${INK}" stroke-width="1.1" fill="none"/>${[-1, 1]
    .map((s) => [[7.2, -3], [7.4, 1], [5.6, 4.6], [3, 7]].map(([x, y]) => `<ellipse cx="${s * x}" cy="${y}" rx="1.4" ry="2.4" transform="rotate(${s * 35} ${s * x} ${y})" fill="#8ca35c" stroke="${INK}" stroke-width="0.6"/>`).join(''))
    .join('')}`,
  // a sheaf of wheat
  farming: `<path d="M0,8V-8M-4,8L0,1L4,8" stroke="${INK}" stroke-width="1" fill="none"/>${[-6.5, -3.5, -0.5]
    .map((y) => `<ellipse cx="-1.8" cy="${y}" rx="1.3" ry="2.4" transform="rotate(-25 -1.8 ${y})" fill="#d1aa52" stroke="${INK}" stroke-width="0.6"/><ellipse cx="1.8" cy="${y}" rx="1.3" ry="2.4" transform="rotate(25 1.8 ${y})" fill="#d1aa52" stroke="${INK}" stroke-width="0.6"/>`)
    .join('')}`,
};

// the plain name in at most two short lines (it is written under the mountain)
function twoLines(text, max = 22) {
  const words = String(text).split(' ');
  const lines = [''];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (cur && (cur + ' ' + w).length > max && lines.length < 2) lines.push(w);
    else lines[lines.length - 1] = cur ? `${cur} ${w}` : w;
  }
  return lines;
}

// a little mountain at (x, y): its ridge, its shaded flank, a cap of snow, the emblem on its face
function mountain(id, x, y) {
  const c = CAMPUSES[id];
  const plain = twoLines(c?.plain ?? '');
  return `
    <path d="M${f1(x - 40)},${f1(y + 18)}L${f1(x - 15)},${f1(y - 16)}L${f1(x - 6)},${f1(y - 9)}L${f1(x + 4)},${f1(y - 28)}L${f1(x + 40)},${f1(y + 18)}Z" fill="#c9b689" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M${f1(x + 4)},${f1(y - 28)}L${f1(x + 40)},${f1(y + 18)}L${f1(x + 12)},${f1(y + 18)}L${f1(x + 9)},${f1(y - 4)}Z" fill="${FADED}" opacity="0.28"/>
    <path d="M${f1(x - 3)},${f1(y - 18)}L${f1(x + 4)},${f1(y - 28)}L${f1(x + 11)},${f1(y - 18)}L${f1(x + 7)},${f1(y - 20)}L${f1(x + 4)},${f1(y - 16)}L${f1(x + 1)},${f1(y - 20)}Z" fill="#f6efdc" stroke="${INK}" stroke-width="0.8"/>
    <g transform="translate(${f1(x)} ${f1(y + 4)})"><circle r="11.5" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/>${EMBLEMS[id] ?? ''}</g>
    <text x="${f1(x)}" y="${f1(y + 36)}" class="pk-name">${esc(c?.name ?? id)}</text>
    ${plain.map((l, i) => `<text x="${f1(x)}" y="${f1(y + 50 + i * 12)}" class="pk-plain">${esc(l)}</text>`).join('')}`;
}

// a bridge between two neighbours round the ring: two inked rails, the deck's planks between
function bridgeBetween(a, b) {
  const [x1, y1] = peakAt(a);
  const [x2, y2] = peakAt(b);
  // bowed a little outward, away from the ring's middle
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const ox = mx - CX;
  const oy = my - CY;
  const ol = Math.hypot(ox, oy) || 1;
  const cx = mx + (ox / ol) * 22;
  const cy = my + (oy / ol) * 22;
  const d = `M${f1(x1)},${f1(y1 - 4)}Q${f1(cx)},${f1(cy - 4)} ${f1(x2)},${f1(y2 - 4)}`;
  return `<path d="${d}" fill="none" stroke="${FADED}" stroke-width="6" opacity="0.35" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="2 4"/>`;
}

// The sheet. here: the peak he is on (or null); opts.lines: draw the blimp's
// lines from here; opts.buttons: each peak focusable (the chooser)
export function peaksSvg(here = null, { lines = false, buttons = false, id = 'pk-sheet' } = {}) {
  const out = [];
  out.push(`<svg viewBox="0 0 ${W} ${H}" class="pk-svg" id="${id}" role="group" aria-label="The Peaks of Highstrand">`); // (a group, not an img: an img hides the peaks inside it, which are buttons)
  out.push(`<rect x="2" y="2" width="${W - 4}" height="${H - 4}" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`);
  // the wash: haze between the peaks, a cloud or two
  out.push(`<ellipse cx="${CX}" cy="${CY}" rx="${RX - 40}" ry="${RY - 46}" fill="#b9c4c2" opacity="0.18"/>`);
  for (const [x, y, s] of [[150, 120, 1], [610, 140, 0.8], [140, 560, 0.9], [600, 575, 1.1], [CX, CY + 60, 0.7]]) {
    out.push(`<path d="M${x - 30 * s},${y}q${10 * s},-14 ${24 * s},-6q${8 * s},-12 ${22 * s},-2q${14 * s},-4 ${16 * s},8z" fill="#f3ead2" stroke="${FADED}" stroke-width="0.8" opacity="0.8"/>`);
  }
  out.push(`<text x="${CX}" y="38" class="pk-title">The Peaks of Highstrand</text>`);
  out.push(`<text x="${CX}" y="${CY - 22}" class="pk-mid">Bridges join each peak to the next — free.</text>`);
  out.push(`<text x="${CX}" y="${CY - 4}" class="pk-mid">The blimp flies to any peak: ${CONFIG.travel.blimp.fare} coins.</text>`);
  out.push(`<text x="${CX}" y="${CY + 14}" class="pk-mid">The road down the mountain leaves from the Commons.</text>`);
  // the bridges round the ring
  for (let i = 0; i < RING.length; i++) out.push(bridgeBetween(RING[i], RING[(i + 1) % RING.length]));
  // the blimp's lines from here
  if (lines && here) {
    const [hx, hy] = peakAt(here);
    for (const id of RING) {
      if (id === here) continue;
      const [x, y] = peakAt(id);
      out.push(`<path d="M${f1(hx)},${f1(hy - 30)}L${f1(x)},${f1(y - 30)}" class="pk-line" data-to="${id}"/>`);
    }
  }
  // a compass rose: east is the way on round the ring
  out.push(`<g transform="translate(${W - 46} 64)"><path d="M0,-16L5,0L0,-4L-5,0Z" fill="${INK}"/><path d="M0,16L5,0L0,4L-5,0Z" fill="none" stroke="${INK}"/><text y="-20" class="pk-small">N</text><text x="22" y="4" class="pk-small">E</text></g>`);
  // the peaks
  RING.forEach((pid, i) => {
    const [x, y] = peakAt(pid);
    const isHere = pid === here;
    const attrs = buttons
      ? ` tabindex="${isHere ? -1 : 0}" role="button" aria-disabled="${isHere}" aria-label="${esc(`${i + 1}. ${peakFull(pid)}${isHere ? ' (you are here)' : ''}`)}"`
      : ` tabindex="0" aria-label="${esc(peakFull(pid))}"`;
    out.push(`<g class="pk-peak${isHere ? ' here' : ''}" data-peak="${pid}"${attrs}>`);
    out.push(`<ellipse cx="${f1(x)}" cy="${f1(y + 10)}" rx="64" ry="58" class="pk-hit"/>`);
    out.push(mountain(pid, x, y));
    out.push(`<text x="${f1(x - 44)}" y="${f1(y - 18)}" class="pk-num">${i + 1}</text>`);
    if (isHere) out.push(`<ellipse cx="${f1(x)}" cy="${f1(y + 2)}" rx="50" ry="40" fill="none" stroke="${WAX}" stroke-width="2.2" class="pk-here-ring"/><text x="${f1(x)}" y="${f1(y - 38)}" class="pk-here">you are here</text>`);
    out.push('</g>');
  });
  out.push('</svg>');
  return out.join('');
}

// ---------- the blimp's chooser ----------

let chooserOpen = false;
export const chooserShown = () => chooserOpen;

// → Promise<peak id | null>. here: the peak he is on; coins: what he has. The
// fare is not taken here — main.js takes it (spendCoins) when a peak is chosen.
export function chooseByBlimp({ here, coins = 0 }) {
  const fare = CONFIG.travel.blimp.fare;
  const root = document.createElement('div');
  root.id = 'peaks-chooser';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'The blimp: choose a peak');
  root.setAttribute('aria-modal', 'true');
  root.innerHTML = `
    <div class="pk-card">
      <div class="pk-head"><h2>The Blimp</h2><p class="pk-fare">${fare} coins a ride, to any peak. You have ${coins} coin${coins === 1 ? '' : 's'}.</p></div>
      <div class="pk-body">
        <div class="pk-map">${peaksSvg(here, { lines: true, buttons: true, id: 'pk-choose' })}</div>
        <div class="pk-side">
          <h3 class="pk-to"></h3>
          <p class="pk-about"></p>
          <button class="pk-fly" type="button"></button>
          <button class="pk-stay" type="button" data-close>Stay here</button>
          <p class="pk-keys">← → go round the ring · 1–9, 0 pick a peak · Enter flies · Esc stays</p>
        </div>
      </div>
    </div>`;
  document.body.appendChild(root);
  chooserOpen = true;
  const peaks = [...root.querySelectorAll('.pk-peak')];
  const to = root.querySelector('.pk-to');
  const about = root.querySelector('.pk-about');
  const fly = root.querySelector('.pk-fly');
  // the first choice offered: the next peak east of here
  let sel = RING[(RING.indexOf(here) + 1) % RING.length];

  return new Promise((resolve) => {
    let done = false;
    const finish = (pick) => {
      if (done) return;
      done = true;
      window.removeEventListener('keydown', onKey, true);
      root.remove();
      chooserOpen = false;
      resolve(pick);
    };
    const show = (id, focus = true) => {
      if (!CAMPUSES[id] || id === here) return;
      sel = id;
      for (const g of peaks) g.classList.toggle('on', g.dataset.peak === id);
      for (const l of root.querySelectorAll('.pk-line')) l.classList.toggle('on', l.dataset.to === id);
      to.textContent = peakFull(id);
      about.textContent = peakNote(id).replace(/^[^.]*\.\s*/, ''); // (its name is the heading)
      fly.textContent = `Fly to ${peakName(id)} · ${fare} coins`;
      if (focus) root.querySelector(`.pk-peak[data-peak="${id}"]`)?.focus({ preventScroll: true });
    };
    const step = (dir) => {
      let i = RING.indexOf(sel);
      do i = (i + dir + RING.length) % RING.length;
      while (RING[i] === here);
      show(RING[i]);
    };
    const onKey = (e) => {
      if (done) return;
      const k = e.key;
      let used = true;
      if (k === 'Escape') finish(null);
      else if (k === 'ArrowRight' || k === 'ArrowDown') step(1);
      else if (k === 'ArrowLeft' || k === 'ArrowUp') step(-1);
      else if (k === 'Enter' || k === ' ') {
        if (document.activeElement?.classList?.contains('pk-stay')) finish(null);
        else finish(sel);
      } else if (/^[0-9]$/.test(k)) {
        const n = k === '0' ? 10 : Number(k);
        if (RING[n - 1] && RING[n - 1] !== here) show(RING[n - 1]);
      } else used = false;
      if (used) {
        e.preventDefault();
        e.stopPropagation();
      } else if (!/^(Tab|Shift)/.test(k)) e.stopPropagation(); // the game's own keys wait while the chooser is open
    };
    window.addEventListener('keydown', onKey, true);
    for (const g of peaks) {
      const id = g.dataset.peak;
      if (id === here) continue;
      g.addEventListener('click', () => (sel === id ? finish(id) : show(id)));
      g.addEventListener('focus', () => show(id, false));
      g.addEventListener('mouseenter', () => show(id, false));
    }
    fly.addEventListener('click', () => finish(sel));
    root.querySelector('[data-close]').addEventListener('click', () => finish(null));
    root.addEventListener('click', (e) => {
      if (e.target === root) finish(null);
    });
    show(sel);
  });
}

// ---------- the flight ----------

// The little blimp crossing the sheet from one peak to another, over `seconds`.
// → { painted: Promise (the card is on the screen), done: Promise (he has
// landed), abort() }. main.js builds the far peak once `painted` is resolved,
// so the build happens behind the flight, not behind a black screen.
export function flight(from, to, seconds = CONFIG.travel.blimp.seconds) {
  const root = document.createElement('div');
  root.id = 'peaks-flight';
  root.innerHTML = `
    <div class="pk-card pk-flight">
      <div class="pk-map">${peaksSvg(from, { id: 'pk-fly' })}</div>
      <p class="pk-words" aria-live="polite"></p>
      <p class="pk-how">By blimp — ${esc(peakName(from))} to ${esc(peakName(to))}</p>
    </div>`;
  document.body.appendChild(root);
  const svg = root.querySelector('svg');
  const words = root.querySelector('.pk-words');
  const ns = 'http://www.w3.org/2000/svg';
  const [x1, y1] = peakAt(from);
  const [x2, y2] = peakAt(to);
  // an arc above the straight line, the way a blimp rides the air
  const cx = (x1 + x2) / 2;
  const cy = Math.min(y1, y2) - 70;
  const at = (k) => [(1 - k) ** 2 * x1 + 2 * (1 - k) * k * cx + k * k * x2, (1 - k) ** 2 * (y1 - 34) + 2 * (1 - k) * k * cy + k * k * (y2 - 34)];
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', `M${f1(x1)},${f1(y1 - 34)}Q${f1(cx)},${f1(cy)} ${f1(x2)},${f1(y2 - 34)}`);
  path.setAttribute('class', 'pk-route');
  svg.appendChild(path);
  const ship = document.createElementNS(ns, 'g');
  ship.innerHTML = `<ellipse rx="17" ry="7" fill="#d8c9a0" stroke="${INK}" stroke-width="1.4"/><path d="M-17,0H17M-12,-5Q0,-9 12,-5" stroke="${INK}" stroke-width="0.7" fill="none"/><path d="M15,-2L22,-7V7L15,2Z" fill="${WAX}" stroke="${INK}" stroke-width="0.8"/><rect x="-5" y="7" width="10" height="4" fill="${FADED}" stroke="${INK}" stroke-width="0.8"/><path d="M-4,6L-5,7M4,6L5,7" stroke="${INK}" stroke-width="0.7"/>`;
  svg.appendChild(ship);
  const lines = [
    `The blimp casts off from ${peakName(from)}.`,
    'Up over the rail, the summit falling away below.',
    'Clouds between the peaks, and the wind in the ropes.',
    `${peakName(to)} comes up out of the haze — ${peakPlain(to)}.`,
    `Mooring at ${peakName(to)}’s dock.`,
  ];
  sfx.page();
  let aborted = false;
  let finish = () => {};
  const done = new Promise((r) => (finish = r));
  const painted = new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
  const start = performance.now();
  let shown = -1;
  const tick = () => {
    if (aborted) return;
    const t = (performance.now() - start) / 1000;
    const k = Math.min(1, t / seconds);
    const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; // eased: away slowly, in slowly
    const [x, y] = at(e);
    const [nx] = at(Math.min(1, e + 0.01));
    ship.setAttribute('transform', `translate(${f1(x)} ${f1(y + Math.sin(t * 2.4) * 2)}) scale(${nx < x ? -1 : 1} 1)`);
    const idx = Math.min(lines.length - 1, Math.floor(k * lines.length));
    if (idx !== shown) {
      shown = idx;
      words.textContent = lines[idx];
      words.classList.remove('pk-in');
      void words.offsetWidth;
      words.classList.add('pk-in');
    }
    if (k < 1) requestAnimationFrame(tick);
    else
      setTimeout(() => {
        root.remove();
        finish();
      }, 500);
  };
  requestAnimationFrame(tick);
  return {
    painted,
    done,
    abort() {
      aborted = true;
      root.remove();
      finish();
    },
  };
}

// ---------- a bridge crossed ----------

// a line over the fade while he crosses (the scene behind is black): → { close() }
export function crossingCard(text) {
  const el = document.createElement('div');
  el.id = 'peaks-crossing';
  el.innerHTML = `<p>${esc(text)}</p>`;
  document.body.appendChild(el);
  return {
    close() {
      el.classList.add('out');
      setTimeout(() => el.remove(), 500);
    },
  };
}
