// The Vow: the last page of the journal (the Esc panel's Journal tab, or E at the
// candle on the hovel's shelf, which opens it there; panels.js hosts the journal). A thing he has sworn off, or cut down to so many times a week — and
// the days he has kept it, counted up and never back down.
//
// One thing at a time comes first: the candle while it burns (the pull is
// here — breathe, do something else, it passes), else a slip waiting to be
// looked at (what came before it — one tap — and the vow still stands). Then
// the count, the one big button for when the pull comes, and the last seven
// days to mark. Everything else is folded away until asked for: the if-then
// plans and what to do instead, the pattern of the pulls, sleep and coin side
// by side, and the vow itself (rewrite it, or let it go).
//
// It pays nothing and takes nothing (state.js). Its words are shown here and
// nowhere else. (2026-12-01, the owner: "Implement ideas 1 through 5 and 10".)
import {
  getState, getVow, swearVow, editVow, forgetVow, markVowDay, settleSlip, vowSlipsToLookAt,
  lightCandle, candleLeft, noteUrge, putOutCandle, gaveInAfter,
  insteadChips, addInstead, removeInstead, vowChips, addVowPlan, removeVowPlan,
  putVowCoinBy,
} from '../state/state.js';
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { chipLabel, sameWords } from '../state/plans.js';
import {
  TRIGGERS, TRIGGER_HINTS, dayVerdict, usesOn, weekUses, vowTally, lastDays, shiftDay, dateOf,
  urgePattern, patternWords, sleepSideBySide, coinKept, planWords,
  VOW_WORDS_MAX, INSTEAD_MAX, CHIP_WORDS_MAX,
} from '../state/vow.js';
import { toast } from './toasts.js';
import { sfx } from './audio.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const money = (n) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
const amountOf = (text) => {
  const n = Number(String(text ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 && n < 1e7 ? Math.round(n * 100) / 100 : 0;
};
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function dayName(ymd, today = todayStr()) {
  if (ymd === today) return 'Today';
  if (ymd === shiftDay(today, -1)) return 'Yesterday';
  const d = dateOf(ymd);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}
const dateWords = (ymd) => {
  const d = dateOf(ymd);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
};

// ---------- what the panel holds between renders (all of it let go on close) ----------

let body = null;
let ticker = null; // the candle's seconds, while it burns and the panel is open
let shownLit = false; // whether the last render showed a candle burning
const folds = new Set(); // the folds left open
let setup = { text: '', limited: false, limit: '', back: '', cost: '' }; // the vow being sworn (or rewritten)
let editing = false; // the vow itself being rewritten
let renaming = null; // the vow's words being renamed (a click on them): the draft, else null
let letGo = false; // "Let the vow go" asked, not yet answered
let picked = null; // the day chosen in the week strip
let slipTags = []; // what came before the slip being looked at
let plan = { when: '', where: '', then: '' }; // the if-then plan being made
let newInstead = ''; // a thing to do instead, being written
let costDraft = '';

export function resetVow() {
  clearInterval(ticker);
  ticker = null;
  body = null;
  folds.clear();
  setup = { text: '', limited: false, limit: '', back: '', cost: '' };
  editing = letGo = false;
  renaming = null;
  picked = null;
  slipTags = [];
  plan = { when: '', where: '', then: '' };
  newInstead = costDraft = '';
}

// ---------- the pieces ----------

function chip(attr, value, label, on) {
  return `<button class="plan-chip${on ? ' chosen' : ''}" aria-pressed="${on}" ${attr}="${esc(value)}">${esc(label)}</button>`;
}

function tagChips(attr, chosen) {
  return Object.entries(TRIGGERS)
    .map(([k, name]) => chip(attr, k, name, chosen.includes(k)))
    .join('');
}

// swearing it (or, with a vow, rewriting it)
function setupCard(v) {
  const limited = setup.limited;
  return `<div class="vow-card" data-vow-setup>
    ${v ? '' : `<p class="muted">A vow is something you stay away from — or cut down to so many times a week. Call it whatever
      you like (“the old habit” works): only you read it, here. It pays nothing and takes nothing, kept or slipped.</p>`}
    <label class="vow-label">What are you staying away from?</label>
    <input type="text" data-vow-text maxlength="${VOW_WORDS_MAX}" value="${esc(setup.text)}" placeholder="e.g. the old habit" autocomplete="off" spellcheck="false" />
    <div class="stat-pick vow-kind">
      <button data-vow-kind="none" class="${limited ? '' : 'chosen'}" aria-pressed="${!limited}">Not at all</button>
      <button data-vow-kind="limit" class="${limited ? 'chosen' : ''}" aria-pressed="${limited}">No more than…</button>
    </div>
    ${
      limited
        ? `<div class="row"><input type="number" data-vow-limit min="1" max="${CONFIG.vow.limitMax}" value="${esc(setup.limit)}" style="width:90px" /><span>times a week</span></div>`
        : ''
    }
    <p class="muted vow-caution" data-vow-caution>If it is drink or pills, do not stop all at once without a doctor — stopping suddenly can be
      dangerous. Choose “No more than…” and cut down instead.</p>
    ${
      v
        ? ''
        : `<div class="row"><span class="grow">Days already kept, before today <span class="opt">(optional)</span></span>
            <input type="number" data-vow-back min="0" max="${CONFIG.vow.keptBackMax}" value="${esc(setup.back)}" style="width:90px" /></div>`
    }
    <div class="row"><span class="grow">What a day of it costs you, in real money <span class="opt">(optional)</span></span>
      <input type="text" inputmode="decimal" data-vow-cost maxlength="10" value="${esc(setup.cost)}" placeholder="e.g. 8" style="width:90px" /></div>
    <div class="row right">
      ${v ? '<button class="tr-quiet" data-vow-edit-cancel>Leave it as it was</button>' : ''}
      <button class="primary" data-vow-swear>${v ? 'Keep these words' : 'Swear the vow'}</button>
    </div>
  </div>`;
}

// the candle, while it burns: breathe, do one thing instead, and it passes
function candleCard(v) {
  const u = v.urges.at(-1) ?? {};
  const left = candleLeft() ?? 0;
  const where = vowChips().where;
  const plans = v.plans.length
    ? `<div class="vow-plans-now"><span class="plan-chips-label">Your plans</span>${v.plans.map((p) => `<p>${esc(planWords(p))}</p>`).join('')}</div>`
    : '';
  return `<div class="vow-card vow-candle" data-candle>
    <h2>The candle burns <span class="sub" data-candle-left>${Math.max(1, Math.ceil(left / 60))} min left</span></h2>
    <div class="vow-breath" aria-hidden="true"><div class="vow-breath-flame"></div></div>
    <p class="vow-breath-words"><span class="in">Breathe in…</span><span class="out">…and out, slowly.</span></p>
    <p class="muted">A pull rises and falls like a wave. It is at its worst now, and weaker with every minute the
      candle burns. Ride it out — you don’t have to do anything except not give in.</p>
    <div class="plan-chips" data-urge-tags><span class="plan-chips-label">Before it</span>${tagChips('data-urge-tag', u.before ?? [])}</div>
    <div class="plan-chips" data-urge-wheres><span class="plan-chips-label">Where</span>${where
      .map((w) => chip('data-urge-where', w, chipLabel(w), sameWords(u.where ?? '', w)))
      .join('')}</div>
    <div class="plan-chips" data-urge-insteads><span class="plan-chips-label">Instead</span>${insteadChips()
      .map((w) => chip('data-urge-instead', w, chipLabel(w), sameWords(u.instead ?? '', w)))
      .join('')}</div>
    ${u.instead ? `<p class="vow-hint">Go — ${esc(u.instead)}. The candle keeps burning while you do.</p>` : ''}
    ${plans}
    <div class="row right">
      <button class="tr-quiet" data-candle-gave>I gave in</button>
      <button class="primary" data-candle-passed>It passed — put it out</button>
    </div>
  </div>`;
}

// a slip of a day gone by, looked at: what came before it, and on
function slipCard(v, slips, tally) {
  const s = slips[0];
  const hint = slipTags.length ? `<p class="vow-hint" data-slip-hint>Try this: ${TRIGGER_HINTS[slipTags[0]]}</p>` : '';
  return `<div class="vow-card vow-slip" data-slip="${s.date}">
    <h2>A slip, not a fall <span class="sub">${dayName(s.date)}${slips.length > 1 ? ` · and ${slips.length - 1} more` : ''}</span></h2>
    <p class="vow-stands">One slip is just one day. The ${plural(tally.kept, 'day')} you have kept still ${tally.kept === 1 ? 'counts' : 'count'},
      and the vow still stands.</p>
    <p class="muted">What came before it? One tap — or none.</p>
    <div class="plan-chips">${tagChips('data-slip-tag', slipTags)}</div>
    ${hint}
    <div class="row right">
      <button class="tr-quiet" data-slip-plan>Plan for next time</button>
      <button class="primary" data-slip-done>The vow stands</button>
    </div>
  </div>`;
}

// the last candle, gone out — and a way to say it did not pass after all
function lastCandleLine(v) {
  const u = v.urges.at(-1);
  if (!u || v.candle || Date.now() - new Date(u.at).getTime() > 12 * 3600e3) return '';
  return u.outcome === 'gave'
    ? `<p class="muted" data-last-candle>The last candle: you gave in. It’s one day, not the whole road — light the next one sooner.</p>`
    : `<p class="muted" data-last-candle>The last candle: the pull passed. <button class="tr-quiet" data-last-gave>It didn’t pass</button></p>`;
}

function headCard(v, tally) {
  const kind = v.limit > 0 ? `no more than ${plural(v.limit, 'time')} a week` : 'not at all';
  const parts = [];
  const marked = tally.monthKept + tally.monthSlips;
  if (marked) parts.push(`of ${plural(marked, 'day')} marked`);
  if (tally.monthSlips) parts.push(`${tally.monthSlips} slipped`);
  if (tally.monthUnmarked) parts.push(`${tally.monthUnmarked} not marked yet`);
  return `<div class="vow-head">
    ${renaming !== null
      ? `<div class="row vow-rename" data-vow-rename>
          <input type="text" class="grow" data-vow-rename-input maxlength="${VOW_WORDS_MAX}" value="${esc(renaming)}" autocomplete="off" spellcheck="false" aria-label="Rename the vow" />
          <button class="primary" data-vow-rename-save>Rename</button>
          <button class="tr-quiet" data-vow-rename-cancel>Cancel</button>
        </div>
        <div class="muted">Only its name changes. The days kept stay kept.</div>`
      : `<button type="button" class="vow-words" data-vow-words title="Click to rename it">“${esc(v.text)}”</button>`}
    <div class="vow-kindline">${kind}</div>
    <div class="vow-count" data-vow-month><span class="big">${tally.monthKept}</span> ${tally.monthKept === 1 ? 'day' : 'days'} kept this month</div>
    ${parts.length ? `<div class="muted">${parts.join(' · ')}</div>` : ''}
    <div class="muted" data-vow-total>${plural(tally.kept, 'day')} kept in all, since ${dateWords(v.begun)}. A slip never takes one back.</div>
    ${v.candle ? '' : `<div class="row vow-pull"><button class="primary" data-light>I feel the pull — light the candle</button></div>`}
    ${lastCandleLine(v)}
  </div>`;
}

// the last seven days, each a seal to mark — and the one chosen, to mark it
function weekCard(v) {
  const today = todayStr();
  const days = lastDays(7);
  if (!picked || picked < v.begun || picked > today) {
    const yesterday = shiftDay(today, -1);
    picked = yesterday >= v.begun && usesOn(v, yesterday) === undefined ? yesterday : today;
  }
  const seals = days
    .map((d) => {
      const before = d < v.begun;
      const verdict = before ? 'before' : dayVerdict(v, d);
      const n = usesOn(v, d);
      const mark = before ? '' : verdict === 'unmarked' ? '·' : v.limit > 0 && n > 0 ? String(n) : verdict === 'kept' ? '✓' : '✗';
      const wd = WEEKDAYS[dateOf(d).getDay()];
      return `<button class="vow-day ${verdict}${d === picked ? ' picked' : ''}" data-vow-day="${d}" ${before ? 'disabled' : ''}
        aria-label="${dayName(d)}: ${before ? 'before the vow' : verdict}" title="${dayName(d)}">
        <span class="wd">${d === today ? 'Today' : wd}</span><span class="mk">${mark}</span></button>`;
    })
    .join('');
  const n = usesOn(v, picked);
  const name = dayName(picked);
  const ask = picked === today ? 'Today — so far?' : `${name} — did it hold?`;
  let edit;
  if (v.limit > 0) {
    const week = weekUses(v, picked);
    edit = `<div class="row vow-edit" data-vow-edit>
      <span class="grow">${esc(name)}: ${n === undefined ? 'not marked' : `${plural(n, 'time')}`} · ${week} of ${v.limit} this week</span>
      <button data-vow-none class="${n === 0 ? 'chosen' : ''}">None</button>
      <button data-vow-less ${n ? '' : 'disabled'} aria-label="One fewer">−</button>
      <button data-vow-more aria-label="One more">+</button>
      ${n === undefined ? '' : '<button class="tr-quiet" data-vow-clear>Unmark</button>'}
    </div>`;
  } else {
    edit = `<div class="row vow-edit" data-vow-edit>
      <span class="grow">${esc(ask)}</span>
      <button data-vow-kept class="${n === 0 ? 'chosen' : ''}" aria-pressed="${n === 0}">Kept it</button>
      <button data-vow-slipped class="${n > 0 ? 'chosen' : ''}" aria-pressed="${n > 0}">Slipped</button>
      ${n === undefined ? '' : '<button class="tr-quiet" data-vow-clear>Unmark</button>'}
    </div>`;
  }
  return `<div class="vow-card">
    <h2>The last seven days <span class="sub">tap a day to mark it</span></h2>
    <div class="vow-week" data-vow-week>${seals}</div>
    ${edit}
  </div>`;
}

function fold(id, title, sub, inner) {
  return `<details class="vow-fold" data-fold="${id}"${folds.has(id) ? ' open' : ''}>
    <summary>${title}${sub ? ` <span class="sub">${sub}</span>` : ''}</summary>
    <div class="vow-fold-body">${inner}</div>
  </details>`;
}

function plansFold(v) {
  const max = CONFIG.vow.plansMax;
  const list = v.plans
    .map((p, i) => `<div class="vow-plan" data-vow-plan="${i}"><span class="grow">${esc(planWords(p))}</span><button class="tr-quiet" data-plan-strike="${i}" aria-label="Remove this plan">×</button></div>`)
    .join('');
  const chips = vowChips();
  const row = (kind, words, label) =>
    `<div class="plan-chips"><span class="plan-chips-label">${label}</span>${words
      .map((w) => chip(`data-vplan-chip="${kind}" data-words`, w, chipLabel(w), sameWords(plan[kind], w)))
      .join('')}</div>`;
  const builder =
    v.plans.length >= max
      ? `<p class="muted">${max} plans are plenty. Cross one out to make another.</p>`
      : `<div class="vow-plan-make" data-vplan-make>
          ${row('when', chips.when, 'If')}
          ${row('where', chips.where, 'Where')}
          ${row('then', insteadChips(), 'Instead')}
          <div class="row">
            <input type="text" class="grow" data-vplan="when" maxlength="${CHIP_WORDS_MAX}" value="${esc(plan.when)}" placeholder="when" />
            <input type="text" class="grow" data-vplan="where" maxlength="${CHIP_WORDS_MAX}" value="${esc(plan.where)}" placeholder="where" />
          </div>
          <div class="row">
            <input type="text" class="grow" data-vplan="then" maxlength="${INSTEAD_MAX}" value="${esc(plan.then)}" placeholder="what you will do instead" />
            <button class="primary" data-vplan-save>Make the plan</button>
          </div>
        </div>`;
  const own = v.instead
    .map((w) => `<span class="vow-own">${esc(w)} <button class="tr-quiet" data-instead-strike="${esc(w)}" aria-label="Remove it">×</button></span>`)
    .join('');
  return fold(
    'plans',
    'If-then plans',
    `${v.plans.length} of ${max}`,
    `<p class="muted">Decide now what you will do when the pull comes, so there is nothing left to decide in the moment.
      “If late at night, in my room — a walk outside instead.” The candle shows them while it burns.</p>
    ${list}
    ${builder}
    <h3 class="vow-sub">What to do instead</h3>
    <p class="muted">The candle offers these. Your own come first.</p>
    ${own ? `<div class="vow-owns">${own}</div>` : ''}
    <div class="row">
      <input type="text" class="grow" data-instead-input maxlength="${INSTEAD_MAX}" value="${esc(newInstead)}" placeholder="e.g. a walk to the courts" />
      <button data-instead-add>Add</button>
    </div>`
  );
}

function patternFold(v) {
  const p = urgePattern(v, 30);
  const words = patternWords(p);
  let inner;
  if (!words) {
    inner = `<p class="muted" data-vow-pattern>Light the candle when the pull comes, and tap what came before it — in a few days this will
      show you when the pull comes, and why.</p>`;
  } else {
    const tally = p.urges ? `<div class="kv"><span>Candles lit</span><span class="v">${p.urges} · rode out ${p.passed} · gave in ${p.gave}</span></div>` : '';
    const tags = p.tags.length ? `<div class="kv"><span>What came before</span><span class="v">${p.tags.map(([k, n]) => `${TRIGGERS[k].toLowerCase()} ×${n}`).join(' · ')}</span></div>` : '';
    inner = `<div data-vow-pattern><p class="vow-pattern-words">${esc(words)}</p>${tally}${tags}
      ${p.tags.length ? `<p class="muted">Try this: ${TRIGGER_HINTS[p.tags[0][0]]}</p>` : ''}</div>`;
  }
  return fold('pattern', 'Your pattern', 'the last 30 days', inner);
}

function sideFold(v) {
  const sleep = sleepSideBySide(v, getState().sleep.log);
  const k = sleep.kept;
  const sl = sleep.slip;
  let sleepLine;
  if (k.nights >= 2 && sl.nights >= 2) {
    const gap = Math.round((k.hours - sl.hours) * 10) / 10;
    sleepLine = `<div class="kv"><span>After a day kept</span><span class="v">${k.hours} h a night · ${plural(k.nights, 'night')}</span></div>
      <div class="kv"><span>After a slip</span><span class="v">${sl.hours} h a night · ${plural(sl.nights, 'night')}</span></div>
      ${gap >= 0.5 ? `<p class="muted">You sleep ${gap} h more after a day kept.</p>` : gap <= -0.5 ? '<p class="muted">Your nights are no worse after a slip — the vow may help you in other ways.</p>' : ''}`;
  } else if (k.nights) {
    sleepLine = `<div class="kv"><span>After a day kept</span><span class="v">${k.hours} h a night · ${plural(k.nights, 'night')}</span></div>
      <p class="muted">Too few nights after a slip to compare them with — which is a good thing.</p>`;
  } else {
    sleepLine = `<p class="muted">Mark your nights at the cot and your days here, and this will compare your sleep after a day kept with your sleep after a slip.</p>`;
  }
  const c = coinKept(v);
  const coin = v.cost
    ? `<div class="kv"><span>Coin it kept</span><span class="v" data-vow-coin>${money(c.kept)} · ${plural(c.clean, 'clean day')} at ${money(c.cost)}</span></div>
       ${c.putBy ? `<div class="kv"><span>Put into savings already</span><span class="v">${money(c.putBy)}</span></div>` : ''}
       ${
         c.unbanked > 0
           ? `<div class="row right"><button class="primary" data-vow-putby>Put ${money(c.unbanked)} into savings</button></div>
              <p class="muted">It goes into the Treasury’s day book as savings, just as if you had entered it at the Exchequer. The clerk’s wife will ask about it too.</p>`
           : '<p class="muted">All of it is in savings. Every clean day adds more.</p>'
       }`
    : `<p class="muted">What does a day of it cost you? Enter it, and this will count the coin the vow keeps in your pocket.</p>
       <div class="row"><input type="text" inputmode="decimal" class="grow" data-vow-cost-set maxlength="10" value="${esc(costDraft)}" placeholder="e.g. 8" />
       <button data-vow-cost-save>Set</button></div>`;
  return fold('side', 'Sleep and coin', 'side by side', `<h3 class="vow-sub">Sleep</h3>${sleepLine}<h3 class="vow-sub">Coin</h3>${coin}`);
}

function selfFold(v) {
  const inner = editing
    ? setupCard(v)
    : `<p class="muted" data-vow-privacy>Only this panel shows its words. It is never sent to the Sage or the Chronicler, and a copy
        of your save downloaded in the settings (Esc) leaves it out unless you choose. Call it by a code name if you would rather.</p>
      ${
        letGo
          ? `<p>Delete the vow, and every day of it, from your save?</p>
             <div class="row right"><button data-vow-keep>Keep it</button><button class="primary" data-vow-forget>Yes, let it go</button></div>`
          : `<div class="row right"><button class="tr-quiet" data-vow-letgo>Let the vow go</button><button data-vow-rewrite>Rewrite it</button></div>`
      }`;
  return fold('self', 'The vow itself', '', inner);
}

// ---------- the whole panel ----------

export function renderVow(el) {
  body = el;
  const v = getVow();
  shownLit = !!v?.candle;
  if (!v) {
    body.innerHTML = `<div class="sheet-section">${setupCard(null)}</div>`;
  } else {
    const tally = vowTally(v);
    const slips = vowSlipsToLookAt();
    const first = v.candle ? candleCard(v) : slips.length ? slipCard(v, slips, tally) : '';
    body.innerHTML = `
      ${first}
      ${headCard(v, tally)}
      ${weekCard(v)}
      ${plansFold(v)}
      ${patternFold(v)}
      ${sideFold(v)}
      ${selfFold(v)}`;
  }
  bind(v);
  clearInterval(ticker);
  ticker = setInterval(tick, 1000);
}

// each second the panel is open: the candle's minutes, and a fresh page when
// it goes out by itself (main.js puts it out on the clock)
function tick() {
  if (!body || !body.isConnected) return;
  const lit = !!getVow()?.candle;
  if (lit !== shownLit) {
    renderVow(body);
    return;
  }
  const left = candleLeft();
  const el = body.querySelector('[data-candle-left]');
  if (el && left !== null) el.textContent = `${Math.max(1, Math.ceil(left / 60))} min left`;
}

const again = () => body && renderVow(body);

function bind(v) {
  // every box: typing moves no one (Esc still closes the panel)
  for (const inp of body.querySelectorAll('input')) {
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') e.stopPropagation();
    });
  }
  for (const d of body.querySelectorAll('details[data-fold]')) {
    d.addEventListener('toggle', () => (d.open ? folds.add(d.dataset.fold) : folds.delete(d.dataset.fold)));
  }
  bindSetup(v);
  if (!v) return;

  // the vow's words: a click renames it
  body.querySelector('[data-vow-words]')?.addEventListener('click', () => {
    renaming = v.text;
    again();
    const inp = body?.querySelector('[data-vow-rename-input]');
    if (inp) { inp.focus(); inp.select(); }
  });
  const rename = () => {
    const inp = body.querySelector('[data-vow-rename-input]');
    const words = inp?.value ?? '';
    if (!words.trim()) { toast('Give it a name — or press Cancel to keep the old one.', ''); inp?.focus(); return; }
    if (words.trim() !== v.text && editVow({ text: words })) {
      sfx.page();
      toast('Renamed. The days kept stay kept.', 'gold');
    }
    renaming = null;
    again();
  };
  body.querySelector('[data-vow-rename-save]')?.addEventListener('click', rename);
  body.querySelector('[data-vow-rename-cancel]')?.addEventListener('click', () => { renaming = null; again(); });
  body.querySelector('[data-vow-rename-input]')?.addEventListener('input', (e) => { renaming = e.target.value; });
  body.querySelector('[data-vow-rename-input]')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); rename(); }
  });

  // the candle
  body.querySelector('[data-light]')?.addEventListener('click', () => {
    if (!lightCandle()) return;
    sfx.page();
    toast(`The candle is lit. Ride it out — ${CONFIG.vow.candleMinutes} minutes.`, 'gold');
    again();
  });
  for (const b of body.querySelectorAll('[data-urge-tag]')) {
    b.addEventListener('click', () => {
      const had = v.urges.at(-1)?.before ?? [];
      const t = b.dataset.urgeTag;
      noteUrge({ before: had.includes(t) ? had.filter((x) => x !== t) : [...had, t] });
      again();
    });
  }
  for (const b of body.querySelectorAll('[data-urge-where]')) {
    b.addEventListener('click', () => {
      noteUrge({ where: sameWords(v.urges.at(-1)?.where ?? '', b.dataset.urgeWhere) ? '' : b.dataset.urgeWhere });
      again();
    });
  }
  for (const b of body.querySelectorAll('[data-urge-instead]')) {
    b.addEventListener('click', () => {
      const off = sameWords(v.urges.at(-1)?.instead ?? '', b.dataset.urgeInstead);
      noteUrge({ instead: off ? '' : b.dataset.urgeInstead });
      if (!off) sfx.page();
      again();
    });
  }
  body.querySelector('[data-candle-passed]')?.addEventListener('click', () => {
    putOutCandle('passed');
    toast('It passed. You didn’t give in — that’s all it takes.', 'gold');
    again();
  });
  body.querySelector('[data-candle-gave]')?.addEventListener('click', () => {
    putOutCandle('gave');
    toast('Marked. Nothing is taken. One slip is just one day — the vow still stands.', '');
    again();
  });
  body.querySelector('[data-last-gave]')?.addEventListener('click', () => {
    gaveInAfter();
    toast('Marked. Nothing is taken — the vow still stands.', '');
    again();
  });

  // a slip looked at
  for (const b of body.querySelectorAll('[data-slip-tag]')) {
    b.addEventListener('click', () => {
      const t = b.dataset.slipTag;
      slipTags = slipTags.includes(t) ? slipTags.filter((x) => x !== t) : [...slipTags, t];
      again();
    });
  }
  const slipDate = body.querySelector('[data-slip]')?.dataset.slip;
  const settle = () => {
    settleSlip(slipDate, slipTags);
    slipTags = [];
  };
  body.querySelector('[data-slip-done]')?.addEventListener('click', () => {
    settle();
    sfx.page();
    toast('The vow stands. Keep going.', 'gold');
    again();
  });
  body.querySelector('[data-slip-plan]')?.addEventListener('click', () => {
    settle();
    folds.add('plans');
    again();
    body.querySelector('[data-fold="plans"]')?.scrollIntoView({ block: 'nearest' });
  });

  // the days
  for (const b of body.querySelectorAll('[data-vow-day]')) {
    b.addEventListener('click', () => {
      picked = b.dataset.vowDay;
      again();
    });
  }
  const mark = (uses) => {
    const was = dayVerdict(v, picked);
    markVowDay(picked, uses);
    const now = dayVerdict(getVow(), picked);
    if (now === 'slip' && was !== 'slip') toast('Marked. Nothing is taken — one slip is just one day, and the vow still stands.', '');
    else if (now === 'kept' && was !== 'kept') {
      sfx.page();
      toast(`${dayName(picked)} — kept.`, 'gold');
    }
    again();
  };
  body.querySelector('[data-vow-kept]')?.addEventListener('click', () => mark(0));
  body.querySelector('[data-vow-slipped]')?.addEventListener('click', () => mark(Math.max(1, usesOn(v, picked) ?? 1)));
  body.querySelector('[data-vow-none]')?.addEventListener('click', () => mark(0));
  body.querySelector('[data-vow-more]')?.addEventListener('click', () => mark((usesOn(v, picked) ?? 0) + 1));
  body.querySelector('[data-vow-less]')?.addEventListener('click', () => mark(Math.max(0, (usesOn(v, picked) ?? 0) - 1)));
  body.querySelector('[data-vow-clear]')?.addEventListener('click', () => mark(null));

  // the if-then plans, and what to do instead
  for (const inp of body.querySelectorAll('[data-vplan]')) {
    inp.addEventListener('input', () => (plan[inp.dataset.vplan] = inp.value));
    inp.addEventListener('keydown', (e) => e.key === 'Enter' && makePlan());
  }
  for (const b of body.querySelectorAll('[data-vplan-chip]')) {
    b.addEventListener('click', () => {
      const kind = b.dataset.vplanChip;
      plan[kind] = sameWords(plan[kind], b.dataset.words) ? '' : b.dataset.words;
      again();
    });
  }
  body.querySelector('[data-vplan-save]')?.addEventListener('click', makePlan);
  for (const b of body.querySelectorAll('[data-plan-strike]')) {
    b.addEventListener('click', () => {
      removeVowPlan(Number(b.dataset.planStrike));
      again();
    });
  }
  const insteadInput = body.querySelector('[data-instead-input]');
  if (insteadInput) {
    const add = () => {
      if (!addInstead(insteadInput.value)) return;
      newInstead = '';
      again();
    };
    insteadInput.addEventListener('input', () => (newInstead = insteadInput.value));
    insteadInput.addEventListener('keydown', (e) => e.key === 'Enter' && add());
    body.querySelector('[data-instead-add]').addEventListener('click', add);
  }
  for (const b of body.querySelectorAll('[data-instead-strike]')) {
    b.addEventListener('click', () => {
      removeInstead(b.dataset.insteadStrike);
      again();
    });
  }

  // coin
  body.querySelector('[data-vow-putby]')?.addEventListener('click', () => {
    const entry = putVowCoinBy(coinKept(getVow()).unbanked);
    if (entry) {
      sfx.coin?.();
      toast(`${money(entry.amount)} put into savings — kept by the vow.`, 'gold');
    }
    again();
  });
  const costInput = body.querySelector('[data-vow-cost-set]');
  if (costInput) {
    const set = () => {
      const n = amountOf(costInput.value);
      if (!n) {
        toast('Enter a number — what a day of it costs you.', 'grim');
        return;
      }
      editVow({ cost: n });
      costDraft = '';
      again();
    };
    costInput.addEventListener('input', () => (costDraft = costInput.value));
    costInput.addEventListener('keydown', (e) => e.key === 'Enter' && set());
    body.querySelector('[data-vow-cost-save]').addEventListener('click', set);
  }

  // the vow itself
  body.querySelector('[data-vow-rewrite]')?.addEventListener('click', () => {
    editing = true;
    setup = { text: v.text, limited: v.limit > 0, limit: v.limit > 0 ? String(v.limit) : '', back: '', cost: v.cost ? String(v.cost) : '' };
    again();
  });
  body.querySelector('[data-vow-edit-cancel]')?.addEventListener('click', () => {
    editing = false;
    again();
  });
  body.querySelector('[data-vow-letgo]')?.addEventListener('click', () => {
    letGo = true;
    again();
  });
  body.querySelector('[data-vow-keep]')?.addEventListener('click', () => {
    letGo = false;
    again();
  });
  body.querySelector('[data-vow-forget]')?.addEventListener('click', () => {
    forgetVow();
    letGo = false;
    folds.clear();
    toast('The vow is let go. The candle waits on the shelf if you ever want it again.', '');
    again();
  });
}

function makePlan() {
  if (!addVowPlan(plan)) {
    toast(plan.then.trim() ? 'Say when or where — the “if” of it.' : 'Say what you will do instead.', 'grim');
    return;
  }
  plan = { when: '', where: '', then: '' };
  sfx.page();
  toast('The plan is made. When the moment comes, there is nothing to decide.', 'gold');
  again();
}

// the swearing (or the rewriting) of the vow
function bindSetup(v) {
  const card = body.querySelector('[data-vow-setup]');
  if (!card) return;
  const read = () => {
    setup.text = card.querySelector('[data-vow-text]').value;
    setup.limit = card.querySelector('[data-vow-limit]')?.value ?? setup.limit;
    setup.back = card.querySelector('[data-vow-back]')?.value ?? setup.back;
    setup.cost = card.querySelector('[data-vow-cost]').value;
  };
  for (const inp of card.querySelectorAll('input')) inp.addEventListener('input', read);
  for (const b of card.querySelectorAll('[data-vow-kind]')) {
    b.addEventListener('click', () => {
      read();
      setup.limited = b.dataset.vowKind === 'limit';
      if (setup.limited && !setup.limit) setup.limit = '3';
      again();
    });
  }
  card.querySelector('[data-vow-swear]').addEventListener('click', () => {
    read();
    if (!setup.text.trim()) {
      toast('Name it first — in code, if you like.', 'grim');
      card.querySelector('[data-vow-text]').focus();
      return;
    }
    const limit = setup.limited ? Math.floor(Number(setup.limit)) : 0;
    if (setup.limited && !(limit >= 1 && limit <= CONFIG.vow.limitMax)) {
      toast(`How many times a week? From 1 to ${CONFIG.vow.limitMax}.`, 'grim');
      return;
    }
    const cost = amountOf(setup.cost);
    if (v) {
      editVow({ text: setup.text, limit, cost });
      editing = false;
      toast('The vow is rewritten. The days you kept still count.', '');
    } else {
      swearVow({ text: setup.text, limit, cost, keptAlready: Math.max(0, Math.floor(Number(setup.back) || 0)) });
      sfx.questDone?.();
      toast('The vow is sworn. When the pull comes, light the candle.', 'gold');
    }
    setup = { text: '', limited: false, limit: '', back: '', cost: '' };
    again();
  });
}
