import { CONFIG } from '../state/config.js';

const el = (id) => document.getElementById(id);

let rankupFill, rankupText, rankupRow, hpFill, staminaFill, coinCount, nameEl, rankEl, streakCount, flameIcon, prompt, waymark, candleEl, candleText;
let lastPrompt = null;
let lastWaymark = null;

export function initHud() {
  hpFill = el('hp-fill');
  staminaFill = el('stamina-fill');
  coinCount = el('coin-count');
  nameEl = el('hud-name');
  rankEl = el('hud-rank');
  rankupRow = el('hud-rankup');
  rankupFill = el('rankup-fill');
  rankupText = el('rankup-text');
  streakCount = el('streak-count');
  flameIcon = el('flame-icon');
  prompt = el('interact-prompt');
  waymark = el('waymark');
  candleEl = el('hud-candle');
  candleText = el('candle-left');
  waymark.innerHTML = '<i>◂</i><span></span><i>▸</i>'; // an arrow either side; the stylesheet shows the one that leads
}

let lastHpPct = -1;
let lastStPct = -1;
let lastStamina = -1;
let lastStreak = null;

export function setHp(current, max) {
  const pct = Math.round(Math.max(0, (current / max) * 100));
  if (pct === lastHpPct) return;
  lastHpPct = pct;
  hpFill.style.width = `${pct}%`;
  // a wound worth worrying about throbs; the dead don't (respawn refills)
  hpFill.parentElement.classList.toggle('low', pct > 0 && pct <= 30);
}

export function setStamina(current, cap) {
  if (current !== lastStamina) {
    lastStamina = current;
    // too spent to swing: the bar grays out until strength returns
    staminaFill.parentElement.classList.toggle('spent', current < CONFIG.stamina.attackCost);
  }
  const pct = Math.round(Math.max(0, (current / cap) * 100));
  if (pct === lastStPct) return;
  lastStPct = pct;
  staminaFill.style.width = `${pct}%`;
}

export function setCoins(n) {
  coinCount.textContent = String(n);
}

export function setRank(title) {
  rankEl.textContent = title;
}

// The bar under his rank: how near the next one is (config.js rankProgress).
// Once crowned there is no next rank, and the bar is put away.
export function setRankProgress(p) {
  rankupRow.classList.toggle('hidden', !p.next);
  if (!p.next) return;
  rankupFill.style.width = `${Math.round(p.frac * 1000) / 10}%`;
  rankupText.textContent = `${p.need} ${p.need === 1 ? 'level' : 'levels'} to ${p.next} · ${p.total} of ${p.to}`;
}

// his name over his rank, once he has given it to a neighbour ('' until then)
export function setName(name) {
  nameEl.textContent = name;
  nameEl.classList.toggle('hidden', !name);
}

export function setStreak(days) {
  streakCount.textContent = String(days);
  flameIcon.classList.toggle('dead', days === 0);
  // a grown streak pops — but not the first paint of a loaded save
  if (lastStreak !== null && days > lastStreak) {
    const row = streakCount.parentElement;
    row.classList.remove('grew');
    void row.offsetWidth; // restart the animation
    row.classList.add('grew');
  }
  lastStreak = days;
}

// The vow candle, while it burns: the minutes left, under the streak (it
// keeps burning wherever he walks). null puts it away. Never the vow's words.
let lastCandle = null;
export function setCandleLeft(seconds) {
  const text = seconds === null || seconds === undefined ? null : `${Math.max(1, Math.ceil(seconds / 60))} min`;
  if (text === lastCandle) return;
  lastCandle = text;
  candleEl.classList.toggle('hidden', !text);
  if (text) candleText.textContent = text;
}

let promptW = 0;
let promptH = 0;
export function showPrompt(html) {
  if (html === lastPrompt) return;
  lastPrompt = html;
  if (html) {
    prompt.innerHTML = html;
    prompt.classList.remove('hidden');
    // (its size, measured once a wording: placePrompt keeps the whole tag on the screen by it)
    promptW = prompt.offsetWidth;
    promptH = prompt.offsetHeight;
  } else {
    prompt.classList.add('hidden');
  }
}

// screen placement, set every frame while visible; null = anchor is behind
// the camera, so the tag ducks out of sight without losing its content.
// pos is the tag's foot, centered ([x, y] in screen px). A close approach can
// put that off the screen (a door's tag, near in the Quiet Rooms' narrow
// passage, projects above the view): the whole tag is kept on the screen by
// its own half width, its top under the HP and stamina bars, and its foot
// over the speech box and hotbar.
const PROMPT_TOP = 72; // (px: under the bars at the top left)
export function placePrompt(pos) {
  if (!pos) {
    prompt.style.visibility = 'hidden';
    return;
  }
  prompt.style.visibility = '';
  const half = promptW / 2 + 8;
  const x = Math.min(Math.max(pos[0], half), window.innerWidth - half);
  const y = Math.min(Math.max(pos[1], PROMPT_TOP + promptH), window.innerHeight - 130);
  prompt.style.transform = `translate(-50%, -100%) translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}

// The waymark: a tag that shows a newcomer where to go next (main.js, the cold
// fire). null puts it away.
export function showWaymark(text) {
  if (text === lastWaymark) return;
  lastWaymark = text;
  if (text) waymark.querySelector('span').textContent = text;
  waymark.classList.toggle('hidden', !text);
}

// Placed every frame while shown: over its target when that is in view
// (pos = [x, y] in screen px), else pinned to the side of the screen to turn
// toward (edge = 'left' | 'right'), where an arrow leads the words.
export function placeWaymark(pos, edge) {
  waymark.dataset.edge = edge ?? '';
  if (pos) {
    waymark.style.transform = `translate(-50%, -100%) translate(${Math.round(pos[0])}px, ${Math.round(pos[1])}px)`;
  } else {
    const y = Math.round(window.innerHeight * 0.42);
    waymark.style.transform =
      edge === 'left'
        ? `translate(18px, ${y}px)`
        : `translate(-100%, 0) translate(${window.innerWidth - 18}px, ${y}px)`;
  }
}

// ---------- the hail tag (Martia, CORE-body 2026-12-07) ----------
// A word called out across the street by somebody of the city (martia.js ctx.hail: a guard, a stallholder):
// a small tag over the speaker's head for 3.5 s, placed every frame as the prompt is. Not the speech box: the
// keys stay his. The page carries no element for it; it is made the first time it is wanted, beside the prompt.
// (Safe where there is no document: the node benches.)
//   showHail(text)   the words (null: put away)        placeHail(pos)   [x, y] screen px, or null (out of view)
let hailEl = null;
let lastHail = null;
const escHail = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export function showHail(text) {
  if (typeof document === 'undefined') return;
  const t = text || null;
  if (t === lastHail && hailEl) return;
  lastHail = t;
  if (!hailEl) {
    if (!t) return;
    hailEl = document.createElement('div');
    hailEl.id = 'hail-tag';
    (prompt?.parentNode ?? document.getElementById('hud') ?? document.body).appendChild(hailEl);
  }
  if (t) {
    hailEl.innerHTML = `<span>${escHail(t)}</span>`;
    hailEl.classList.remove('hidden');
  } else hailEl.classList.add('hidden');
}
export function placeHail(pos) {
  if (!hailEl) return;
  if (!pos) {
    hailEl.style.visibility = 'hidden';
    return;
  }
  hailEl.style.visibility = '';
  hailEl.style.transform = `translate(-50%, -100%) translate(${Math.round(pos[0])}px, ${Math.round(pos[1])}px)`;
}
