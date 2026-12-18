// The deed's hour (2026-12-03, the owner: "make it so you cant play the game
// during that hour unless you are at school in the game"). While a daily deed's
// time runs and it is not yet done, this sheet covers the game: the deed, its
// time and place, a line written for it to get him going (src/ai/motivator.js),
// and the ways out — "Mark it done", or the road to Highstrand University, where
// the game may be played. When the deed's time is over the sheet lifts by itself.
//
// main.js decides WHEN (state.js lockingDeed, by the wall clock) and does what
// the buttons ask; this file only draws the sheet and hands the clicks back.
import { setJournalLock } from './deedJournal.js';
import { CONFIG } from '../state/config.js';
import { STAT_NAMES } from '../state/state.js';
import { spanLabel, timeLabel } from '../state/plans.js';
import { placeIcon } from './placeIcons.js';
import { notifyState } from './notify.js';

const VIRTUES = ['ath', 'int', 'wis', 'inf', 'mnd'];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let sheet = null;
let actions = {};
let shown = null; // { deed, at, mins } on the sheet now
let picked = []; // virtues ticked for a deed that was set without one
let line = { text: '', ai: false };

export function initLock(handlers) {
  actions = handlers;
  sheet = document.getElementById('deed-lock');
  sheet.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-lock-pick]')?.dataset.lockPick;
    if (pick) {
      picked = picked.includes(pick) ? picked.filter((k) => k !== pick) : [...picked, pick];
      draw();
      return;
    }
    const act = e.target.closest('[data-lock]')?.dataset.lock;
    if (act === 'done') actions.done?.(shown, picked);
    else if (act && actions[act]) actions[act](shown);
  });
  // the sheet takes the keys: nothing typed while it is up reaches the game
  sheet.addEventListener('keydown', (e) => e.stopPropagation());
}

export const lockShown = () => shown !== null;

// what the sheet says of the time left: "Unlocks at 4:15 PM · 32 min left"
function leftWords(at, mins) {
  const now = new Date();
  const n = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const left = Math.max(1, Math.ceil(at + mins - n));
  const h = Math.floor(left / 60);
  const m = left % 60;
  const span = h ? `${h} hr${h > 1 ? 's' : ''}${m ? ` ${m} min` : ''}` : `${m} min`;
  return `The game opens again at ${timeLabel(at + mins)} · ${span} left`;
}

function draw() {
  if (!shown) return;
  const { deed, at, mins, abed } = shown;
  const keys = deed.virtues ?? [];
  const named = keys.length > 0;
  const color = keys[0] ? `v-${keys[0]}` : 'v-none';
  const trains = named ? keys.map((k) => STAT_NAMES[k]).join(' · ') : '';
  const picks = named
    ? ''
    : `<p class="lock-ask">Which virtue did it train?</p>
       <div class="lock-picks">${VIRTUES.map((k) => `<button class="cal-vbtn v-${k}${picked.includes(k) ? ' chosen' : ''}" data-lock-pick="${k}" aria-pressed="${picked.includes(k)}">${STAT_NAMES[k]}</button>`).join('')}</div>`;
  const canDone = named || picked.length > 0;
  const notice = notifyState() === 'default' ? '<button class="tr-quiet" data-lock="notify">Remind me on this device</button>' : '';
  sheet.innerHTML = `
    <div class="lock-card">
      <p class="lock-kicker">It’s time</p>
      <div class="lock-deed cal-deed ${color}${keys[1] ? ` v2-${keys[1]}` : ''}">
        <span class="cal-deed-time">${spanLabel(at, mins)}</span>
        <span class="cal-deed-text">${esc(deed.text)}</span>
        ${deed.where ? `<span class="cal-deed-where">${placeIcon(deed.where)}${esc(deed.where)}</span>` : ''}
        ${trains ? `<span class="cal-deed-tag">${trains}</span>` : ''}
      </div>
      <p class="lock-line${line.ai ? ' ai' : ''}" data-lock-line>${esc(line.text)}</p>
      <p class="lock-left" data-lock-left>${leftWords(at, mins)}</p>
      <p class="lock-rule">The game waits while you do it. Done early? Mark it done and play on.</p>
      ${picks}
      <div class="lock-actions">
        <button class="primary" data-lock="done" ${canDone ? '' : 'disabled'}>Mark it done</button>
        <button data-lock="journal">Open Journal</button>
        ${abed ? '' : '<button data-lock="school" title="The game may be played at Highstrand University — study there instead">Go to Highstrand University</button>'}
        ${notice}
      </div>
      <p class="lock-small">+${CONFIG.rewards.daily.xpPer15} XP for every 15 minutes it was set for. Honor system — mark it done when it’s really done.</p>
    </div>`;
}

// put the sheet up (or keep it up) for this deed
export function showLock({ deed, at, mins, abed = false }, words) {
  const same = shown && shown.deed === deed;
  if (!same) picked = [];
  shown = { deed, at, mins, abed };
  if (words) line = words;
  else if (!same) line = { text: '', ai: false };
  draw();
  setJournalLock(deed);
  sheet.classList.remove('hidden');
  document.body.classList.add('deed-locked');
}

// the line written for the deed, once it has come
export function setLockLine(words) {
  line = words;
  const el = sheet?.querySelector('[data-lock-line]');
  if (!el) return;
  el.textContent = words.text;
  el.classList.toggle('ai', !!words.ai);
}

// the minutes left, on the clock's beat
export function tickLock() {
  if (!shown) return;
  const el = sheet.querySelector('[data-lock-left]');
  if (el) el.textContent = leftWords(shown.at, shown.mins);
}

export function redrawLock() {
  draw();
}

export function hideLock() {
  shown = null;
  picked = [];
  setJournalLock(null);
  sheet?.classList.add('hidden');
  document.body.classList.remove('deed-locked');
}
