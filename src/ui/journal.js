// The journal's Sleep page (panels.js hosts the journal: Deeds · Sleep · The Vow).
//
// The owner, 2026-12-12: "you write down what time you want to go to bed and the
// next time your on the game it asks you did you go to bed and wake up at the
// same time for right now you dont get any xp for it but it just is used as a
// tool". The cot only heals now; it marks no bedtime.
//
// One thing first, when there is one: last night's question (in bed by the
// plan's time? up by it? — and, for a no, roughly when). Then the plan itself
// (written, changed or taken away), then the last seven nights as they were
// answered. The rules are sleep.js (read) and state.js (written). It pays
// nothing and takes nothing, and none of it goes into the history.
import { getState, sleepPlan, setSleepPlan, clearSleepPlan, sleepAsks, answerSleep, passSleep, logSleep } from '../state/state.js';
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { hmLabel, planHours, hoursWords, lastNights, nightOfEntry, hoursSlept, shiftDate, parseHm } from '../state/sleep.js';
import { toast } from './toasts.js';
import { sfx } from './audio.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dateOf = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const shortDate = (ymd) => {
  const d = dateOf(ymd);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
};
const clock = (iso) => new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const span = (h) => `${Math.floor(h)}h ${String(Math.round((h % 1) * 60)).padStart(2, '0')}m`;

// "Last night", "The night before last", "The night of Tuesday, 9 Dec"
function nightName(night) {
  const today = todayStr();
  if (night === shiftDate(today, -1)) return 'Last night';
  if (night === shiftDate(today, -2)) return 'The night before last';
  const d = dateOf(night);
  return `The night of ${LONG_DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// ---------- what the page holds between drawings (let go on close) ----------

let body = null;
let answer = { bedOk: null, wakeOk: null, bedAt: '', wakeAt: '' }; // last night's answers so far
let editing = false; // the plan being rewritten
let draft = null; // { bed, wake } in the plan's boxes
let logDraft = null; // { night, bed, wake } in the "Log a night" boxes

export function resetSleep() {
  body = null;
  answer = { bedOk: null, wakeOk: null, bedAt: '', wakeAt: '' };
  editing = false;
  draft = null;
  logDraft = null;
}

// ---------- the question about a night ----------

function yesNo(key, value) {
  return `<span class="jr-yn">
      <button data-sleep-${key}="yes"${value === true ? ' class="chosen"' : ''}>Yes</button>
      <button data-sleep-${key}="no"${value === false ? ' class="chosen"' : ''}>No</button>
    </span>`;
}

function questionCard(q) {
  const ready = answer.bedOk !== null && answer.wakeOk !== null;
  const when = (key, value, words) =>
    value === false
      ? `<div class="row jr-when"><label>${words} <input type="time" data-sleep-${key}-at value="${esc(answer[`${key}At`])}" /></label>
         <span class="muted">(optional)</span></div>`
      : '';
  return `<div class="sheet-section jr-ask" data-sleep-ask="${q.night}">
      <h2>${nightName(q.night)} <span class="sub">did you keep your plan?</span></h2>
      <div class="jr-q">
        <span class="grow">In bed by <b>${hmLabel(q.bed)}</b>?</span>
        ${yesNo('bed', answer.bedOk)}
      </div>
      ${when('bed', answer.bedOk, 'About when did you go to bed?')}
      <div class="jr-q">
        <span class="grow">Up by <b>${hmLabel(q.wake)}</b>?</span>
        ${yesNo('wake', answer.wakeOk)}
      </div>
      ${when('wake', answer.wakeOk, 'About when did you get up?')}
      <div class="row right" style="margin-top:10px">
        <button class="tr-quiet" data-sleep-pass>I don’t remember</button>
        <button class="primary" data-sleep-save${ready ? '' : ' disabled'}>Save</button>
      </div>
    </div>`;
}

// ---------- the plan ----------

function planCard(plan) {
  if (plan && !editing) {
    return `<div class="sheet-section" data-sleep-plan>
        <h2>Your sleep plan</h2>
        <div class="jr-plan">
          <span>In bed by <b>${hmLabel(plan.bed)}</b></span>
          <span>Up by <b>${hmLabel(plan.wake)}</b></span>
          <span class="muted">${hoursWords(planHours(plan))} of sleep</span>
        </div>
        <p class="muted">After each night, the next time you open the game, your journal asks whether you kept it.
          It earns no XP — it is a tool to help you sleep, nothing more.</p>
        <div class="row right">
          <button class="tr-quiet" data-sleep-clear>Remove the plan</button>
          <button data-sleep-edit>Change it</button>
        </div>
      </div>`;
  }
  const d = draft ?? { bed: plan?.bed ?? CONFIG.sleep.bed, wake: plan?.wake ?? CONFIG.sleep.wake };
  draft = d;
  const h = parseHm(d.bed) !== null && parseHm(d.wake) !== null && d.bed !== d.wake ? planHours(d) : 0;
  return `<div class="sheet-section" data-sleep-plan>
      <h2>${plan ? 'Change your sleep plan' : 'Your sleep plan'}</h2>
      <p class="muted">Write down when you mean to be in bed and when you mean to be up. After each night,
        the next time you open the game, your journal will ask whether you did. It earns no XP — it is a tool, nothing more.
        (Sleeping on your cot in the game heals you; it doesn’t count as a night.)</p>
      <div class="row jr-times">
        <label>In bed by <input type="time" data-sleep-bed-input value="${esc(d.bed)}" /></label>
        <label>Up by <input type="time" data-sleep-wake-input value="${esc(d.wake)}" /></label>
        <span class="muted" data-sleep-hours>${h ? `${hoursWords(h)} of sleep` : ''}</span>
      </div>
      <div class="row right">
        ${plan ? '<button class="tr-quiet" data-sleep-cancel>Cancel</button>' : ''}
        <button class="primary" data-sleep-set>${plan ? 'Save the plan' : 'Write it down'}</button>
      </div>
    </div>`;
}

// ---------- a night written down by hand ----------

// any of the last seven nights (last night first), with or without a plan; one already written is replaced
function logCard(plan) {
  const today = todayStr();
  const written = new Set(getState().sleep.log.map(nightOfEntry));
  const nights = [1, 2, 3, 4, 5, 6, 7].map((back) => shiftDate(today, -back));
  const d = logDraft ?? { night: nights[0], bed: plan?.bed ?? CONFIG.sleep.bed, wake: plan?.wake ?? CONFIG.sleep.wake };
  logDraft = d;
  const name = (n) => {
    const words = n === nights[0] ? 'Last night' : `The night of ${shortDate(n)}`;
    return written.has(n) ? `${words} (written — replace it)` : words;
  };
  return `<div class="sheet-section" data-sleep-log>
      <h2>Log a night <span class="sub">when you went to bed and got up</span></h2>
      <div class="row jr-times">
        <label>Night <select data-sleep-log-night>${nights
          .map((n) => `<option value="${n}"${n === d.night ? ' selected' : ''}>${esc(name(n))}</option>`)
          .join('')}</select></label>
      </div>
      <div class="row jr-times">
        <label>Went to bed <input type="time" data-sleep-log-bed value="${esc(d.bed)}" /></label>
        <label>Got up <input type="time" data-sleep-log-wake value="${esc(d.wake)}" /></label>
      </div>
      <p class="muted">${plan ? `Judged against your plan (in bed by ${hmLabel(plan.bed)}, up by ${hmLabel(plan.wake)}).` : 'No plan needed — it is simply written down.'} It earns no XP.</p>
      <div class="row right">
        <button class="primary" data-sleep-log-save>Log it</button>
      </div>
    </div>`;
}

// ---------- the nights ----------

const TAGS = {
  kept: ['kept', 'tag-gold'],
  partly: ['half kept', ''],
  missed: ['not kept', 'tag-grim'],
  // the cot's nights, from before the journal
  dawn: ['well rested', 'tag-gold'],
  late: ['up too late', 'tag-grim'],
  unwitnessed: ['morning not logged', ''],
  logged: ['logged', ''], // written down by hand, with no plan to judge it by
};

function nightRow(n) {
  const [tagText, tagClass] = TAGS[n.verdict] ?? ['—', ''];
  const night = nightOfEntry(n);
  const date = night ? shortDate(shiftDate(night, 1)) : '';
  let words;
  if (n.plan) {
    const bed = n.bedOk ? `in bed by ${hmLabel(n.plan.bed)}` : n.bed ? `in bed ${clock(n.bed)} (plan ${hmLabel(n.plan.bed)})` : `in bed late (plan ${hmLabel(n.plan.bed)})`;
    const wake = n.wakeOk ? `up by ${hmLabel(n.plan.wake)}` : n.wake ? `up ${clock(n.wake)} (plan ${hmLabel(n.plan.wake)})` : `up late (plan ${hmLabel(n.plan.wake)})`;
    const h = hoursSlept(n);
    words = `${bed} · ${wake}${h ? ` · ${span(h)}` : ''}`;
  } else {
    // a night the cot marked, before the journal
    words = n.bed ? `in bed ${clock(n.bed)}` : '';
    const h = hoursSlept(n);
    words += n.wake ? ` · up ${clock(n.wake)}${h ? ` · ${span(h)}` : ''}` : ' · no morning logged';
  }
  return `<div class="deed" data-sleep-night="${night ?? ''}">
      <span class="deed-date">${date}</span>
      <span class="deed-text">${words}</span>
      <span class="deed-tag ${tagClass}">${tagText}</span>
    </div>`;
}

function nightsCard() {
  const { nights, planned, kept } = lastNights(getState().sleep.log);
  return `<div class="sheet-section" data-sleep-nights>
      <h2>The last seven nights</h2>
      ${
        nights.length
          ? `${planned ? `<div class="kv"><span>Kept to the plan</span><span class="v" data-sleep-kept>${kept} of ${planned} night${planned === 1 ? '' : 's'}</span></div>` : ''}
            <div class="deed-list">${nights.map(nightRow).join('')}</div>`
          : `<p class="muted" style="text-align:center">No nights written yet. ${sleepPlan() ? 'After tonight' : 'Write down your plan, and after tonight'} your journal will ask how it went.</p>`
      }
    </div>`;
}

// ---------- the page ----------

export function renderSleep(el) {
  body = el;
  const plan = sleepPlan();
  const q = sleepAsks();
  body.innerHTML = `
    ${q ? questionCard(q) : ''}
    ${planCard(plan)}
    ${logCard(plan)}
    ${nightsCard()}`;
  bind(q);
}

function redraw() {
  if (body?.isConnected) renderSleep(body);
}

function bind(q) {
  const $ = (sel) => body.querySelector(sel);
  // typing in a box moves no one (Esc still shuts the journal)
  for (const inp of body.querySelectorAll('input, select')) {
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') e.stopPropagation();
    });
  }
  if (q) {
    for (const key of ['bed', 'wake']) {
      for (const b of body.querySelectorAll(`[data-sleep-${key}]`)) {
        b.addEventListener('click', () => {
          answer[`${key}Ok`] = b.dataset[`sleep${key === 'bed' ? 'Bed' : 'Wake'}`] === 'yes';
          redraw();
        });
      }
      $(`[data-sleep-${key}-at]`)?.addEventListener('input', (e) => (answer[`${key}At`] = e.target.value));
    }
    $('[data-sleep-save]')?.addEventListener('click', () => {
      if (answer.bedOk === null || answer.wakeOk === null) return;
      const entry = answerSleep(q.night, {
        bedOk: answer.bedOk,
        wakeOk: answer.wakeOk,
        bedAt: answer.bedOk ? '' : answer.bedAt,
        wakeAt: answer.wakeOk ? '' : answer.wakeAt,
      });
      answer = { bedOk: null, wakeOk: null, bedAt: '', wakeAt: '' };
      if (entry) {
        sfx.page();
        toast(
          entry.verdict === 'kept'
            ? 'Written in your journal: you kept your sleep plan. Well done.'
            : entry.verdict === 'partly'
              ? 'Written in your journal: half the plan kept. Tonight is a fresh try.'
              : 'Written in your journal. It didn’t go to plan — tonight is a fresh try.',
          entry.verdict === 'kept' ? 'gold' : ''
        );
      }
      redraw();
    });
    $('[data-sleep-pass]')?.addEventListener('click', () => {
      passSleep(q.night);
      answer = { bedOk: null, wakeOk: null, bedAt: '', wakeAt: '' };
      redraw();
    });
  }
  // a night written down by hand
  $('[data-sleep-log-night]')?.addEventListener('change', (e) => (logDraft = { ...logDraft, night: e.target.value }));
  $('[data-sleep-log-bed]')?.addEventListener('input', (e) => (logDraft = { ...logDraft, bed: e.target.value }));
  $('[data-sleep-log-wake]')?.addEventListener('input', (e) => (logDraft = { ...logDraft, wake: e.target.value }));
  $('[data-sleep-log-save]')?.addEventListener('click', () => {
    const d = logDraft;
    const entry = d && logSleep(d.night, d.bed, d.wake);
    if (!entry) {
      toast('Give the time you went to bed and the time you got up.', 'grim');
      return;
    }
    const h = hoursSlept(entry);
    logDraft = null;
    sfx.page();
    toast(
      `Written in your journal: ${h ? `${span(h)} of sleep` : 'your night'}${entry.verdict === 'kept' ? ' — you kept your plan. Well done.' : '.'}`,
      entry.verdict === 'kept' ? 'gold' : ''
    );
    redraw();
  });
  // the plan
  $('[data-sleep-edit]')?.addEventListener('click', () => {
    editing = true;
    draft = null;
    redraw();
  });
  $('[data-sleep-cancel]')?.addEventListener('click', () => {
    editing = false;
    draft = null;
    redraw();
  });
  $('[data-sleep-clear]')?.addEventListener('click', () => {
    clearSleepPlan();
    editing = false;
    draft = null;
    toast('Your sleep plan is taken out of your journal.', '');
    redraw();
  });
  const hours = () => {
    const el = $('[data-sleep-hours]');
    if (!el || !draft) return;
    const ok = parseHm(draft.bed) !== null && parseHm(draft.wake) !== null && draft.bed !== draft.wake;
    el.textContent = ok ? `${hoursWords(planHours(draft))} of sleep` : '';
  };
  $('[data-sleep-bed-input]')?.addEventListener('input', (e) => {
    draft = { ...draft, bed: e.target.value };
    hours();
  });
  $('[data-sleep-wake-input]')?.addEventListener('input', (e) => {
    draft = { ...draft, wake: e.target.value };
    hours();
  });
  $('[data-sleep-set]')?.addEventListener('click', () => {
    const d = draft ?? { bed: CONFIG.sleep.bed, wake: CONFIG.sleep.wake };
    if (!setSleepPlan(d.bed, d.wake)) {
      toast('Give a time to be in bed and a different time to be up.', 'grim');
      return;
    }
    const p = sleepPlan();
    editing = false;
    draft = null;
    sfx.page();
    toast(`Written in your journal: in bed by ${hmLabel(p.bed)}, up by ${hmLabel(p.wake)}.`, '');
    redraw();
  });
}

