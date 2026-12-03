import {
  weaponHungUp,
  hangUpWeapon,
  getState,
  postDaily,
  completeDaily,
  removeWeekly,
  removeMonthly,
  dailyDeeds,
  unfinishedDeeds,
  settleUnfinished,
  missReasons,
  dailyPattern,
  MISS_REASONS,
  calendarDays,
  deedsOn,
  scheduleDeed,
  nameDeedVirtues,
  removeDeed,
  whereChips,
  deedVirtues,
  postWeekly,
  completeWeekly,
  postMonthly,
  completeMonthly,
  setEpicText,
  setEpicProgress,
  buyItem,
  ownedWeapons,
  wieldedWeapon,
  wieldWeapon,
  eatLoaf,
  xpToNext,
  totalLevels,
  STAT_NAMES,
  exportSave,
  isSaveText,
  importSave,
  heroName,
  setHeroName,
  folkMet,
  getVow,
  subStat,
  subXpToNext,
  priceOf,
  larderCap,
  waresSetAside,
} from '../state/state.js';
import { subsOfVirtue, subName, subsWords, deedShares, describe, naming, onTimeReward } from '../state/substats.js';
import { CONFIG } from '../state/config.js';
import { hourWords } from '../scene/cartday.js';
import { mouseFeelId, setMouseFeel } from '../state/prefs.js';
import { PROVING, worldUrl } from '../proving/proving.js';
import { todayStr, yesterdayStr, hourNow } from '../state/dates.js';
import { stockOn, daysUntil } from '../state/stock.js';
import { renderGuide } from './guide.js';
import { sameWords, chipLabel, calendarUrl, hourLabel, WHERE_MAX } from '../state/plans.js';
import { placeIcon } from './placeIcons.js';
import { renderMap } from './map.js';
import { renderTreasury, resetTreasury } from './treasury.js';
import { renderVow, resetVow } from './vow.js';
import { warePicture, wareLore, hasWareLore } from './wares.js';
import { judgeDeed, sageEnabled, sageWillJudge, lastJudgmentCost, setSageKey } from '../ai/sage.js';
import { spentToday } from '../ai/voices.js';
import { toast } from './toasts.js';
import { sfx } from './audio.js';

let overlay, boardPanel, tomePanel, ledgerPanel, treasuryPanel, shopPanel, guidePanel, chestPanel, rackPanel, mapPanel, vowPanel, boardBody, tomeBody, ledgerBody, treasuryBody, shopBody, guideBody, chestBody, rackBody, mapBody, vowBody;
let open = null;
let onOpenChange = () => {};
let shopActions = { isWounded: () => false, onPurchase: () => {}, onEat: () => {}, onWield: () => {}, mapView: null }; // wired by main.js
// The weekly and the monthly quest are known on the board by their slot: 'weekly' or 'monthly'
// (the daily deeds are on the calendar, below, and known by their day and place in it)
let pickFor = null; // the slot whose virtues are being chosen
let picked = []; // the virtues ticked for it so far, in the order ticked
let pickedSubs = null; // ...and the substats under them ({ id: weight }), or none
let judgingFor = null; // the slot awaiting the sage's verdict
let judgeSeq = 0; // bumped to orphan any in-flight verdict (cancel, close, dismiss)
let editingEpic = false;
let editingName = false; // the Tome's name is being rewritten
let pendingImport = null; // { name, text } awaiting the player's confirmation
let copyVow = false; // the Scribe's copy to carry the vow too (left out unless ticked)
// a deed left undone, being settled: its reason ticked, and whether it is being
// made smaller (and the smaller words typed so far) — keyed by `from|text`
const settling = new Map();

const QUEST_TITLES = { daily: 'Daily Quests', weekly: 'Weekly Bounty', monthly: 'Monthly Campaign' };
const QUEST_DONE_LINES = {
  daily: 'The day is won. The fire grows.',
  weekly: 'A bounty well earned.',
  monthly: 'A campaign concluded in glory.',
};
const POST_FNS = { daily: postDaily, weekly: postWeekly, monthly: postMonthly };

const slotKind = (slot) => slot.split(':')[0];
const virtueOf = (id) => Object.keys(STAT_NAMES).find((k) => subsOfVirtue(k).includes(id));
const slotQuest = (slot) => getState().quests[slot];

function completeSlot(slot, virtues, subs = null) {
  return (slot === 'weekly' ? completeWeekly : completeMonthly)(virtues, subs);
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The road to the crown: the Coronation is earned at King, not scheduled
function crownText() {
  const s = getState();
  if (s.coronationAt) {
    const d = new Date(s.coronationAt);
    return `The realm has its King — crowned ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}.`;
  }
  const need = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
  return `The crown is not given — it is earned. ${totalLevels()} of ${need} virtue levels won.`;
}

// ---------- Quest Board ----------

// The week's bounty or the month's campaign, posted and not yet done, in
// whichever state it stands: before the sage, its virtues being chosen, or
// waiting to be marked. `strike` lets one posted in error be taken down.
function waitingBody(slot, q, strike = false) {
  const text = `<div class="quest-text">“${esc(q.text)}”</div>`;
  if (judgingFor === slot) {
    return `${text}
      <p class="muted">The sage is reading your deed…</p>
      <div class="row right"><button data-sage-cancel>Choose yourself</button></div>`;
  }
  if (pickFor === slot) {
    const picks = Object.entries(STAT_NAMES)
      .map(([k, name]) => {
        const on = picked.includes(k);
        return `<button data-pick="${k}" class="${on ? 'chosen' : ''}" aria-pressed="${on}">${name}</button>`;
      })
      .join('');
    // how the XP would fall, as it is chosen
    const share = picked.length
      ? deedShares(CONFIG.rewards[slotKind(slot)].xp, picked, pickedSubs)
          .map((g) => `${STAT_NAMES[g.stat]} +${g.xp}${g.subs ? ` (${Object.entries(g.subs).map(([id, x]) => `${subName(id)} ${x}`).join(', ')})` : ''}`)
          .join(' · ')
      : 'Choose at least one.';
    return `${text}
      <p class="muted">Which virtue did this deed train? Choose one — or every one it really trained, and the XP is shared among them. Then, if you like, its substats.</p>
      <div class="stat-pick">${picks}</div>
      ${subToggles(picked, pickedSubs, 'data-pick-sub')}
      <div class="row">
        <span class="grow muted" data-pick-share>${share}</span>
        <button class="primary" data-pick-done ${picked.length ? '' : 'disabled'}>Claim</button>
      </div>`;
  }
  return `${text}
    <div class="row right">
      ${strike ? `<button class="tr-quiet" data-strike title="Take this ${slot === 'weekly' ? 'bounty' : 'campaign'} down">Take down</button>` : ''}
      <button class="primary" data-complete>Mark Complete</button>
    </div>`;
}

// the weekly bounty and the monthly campaign: one quest each
function questSlot({ kind, q, sub, placeholder }) {
  if (!q.text) {
    return `
      <div class="quest-block" data-kind="${kind}">
        <h2>${QUEST_TITLES[kind]} <span class="sub">${sub}</span></h2>
        <p class="muted">${placeholder}</p>
        <div class="row">
          <input type="text" class="grow" data-input maxlength="120"
            placeholder="Write it in your own words..." />
          <button class="primary" data-post>Post</button>
        </div>
      </div>`;
  }
  if (!q.completed) {
    return `
      <div class="quest-block" data-kind="${kind}" data-slot="${kind}">
        <h2>${QUEST_TITLES[kind]} <span class="sub">${sub}</span></h2>
        ${waitingBody(kind, q, true)}
      </div>`;
  }
  return `
    <div class="quest-block" data-kind="${kind}">
      <div class="stamp">Done</div>
      <h2>${QUEST_TITLES[kind]}</h2>
      <div class="quest-text">“${esc(q.text)}”</div>
      <p class="muted">${QUEST_DONE_LINES[kind]}</p>
    </div>`;
}

// ---------- the calendar (the day's deeds, hour by hour) ----------
//
// The Calendar (2026-12-02), the owner: "create a calendar system … have the
// user create the tasks in the hour of the calendar instead of just saying it in
// general". Today's deeds — and the next six days' — are set at an hour, with a
// place said under them in the same box, and each box wears the colour of the
// virtue it trains: Athleticism red, Intelligence blue, Wisdom yellow, Influence
// purple. The Sage names the virtue as a deed is set (src/ai/sage.js, under the
// owner's cost limit); without him, or past the limit, the player names it.

const VIRTUE_ORDER = ['ath', 'int', 'wis', 'inf'];
const BLANK_DRAFT = () => ({ text: '', where: '', virtues: [], subs: null });
let calDay = null; // the day shown (null = today)
let calAdd = null; // the hour whose form for a new deed is open (on calDay), or null
let calDraft = BLANK_DRAFT(); // that form's words so far, and any virtue ticked
let calOpen = null; // the deed whose box is open (the deed itself)
let calMove = null; // the open deed's hour and place as they are being changed: { hour, where }
let calNote = ''; // a word over the open deed (a carried deed is asked its hour outright)
let calFocus = null; // an hour to bring into view at the next drawing
const calJudging = new Set(); // deeds the sage is reading
const calAsked = new WeakSet(); // deeds he has been asked about this sitting (once each)

const hasHour = (q) => Number.isInteger(q.hour);
const shownDay = () => (calDay && calendarDays().includes(calDay) ? calDay : todayStr());

function dayLabel(ymd, i) {
  if (i === 0) return 'Today';
  if (i === 1) return 'Tomorrow';
  const [y, m, d] = ymd.split('-').map(Number);
  return `${WEEKDAYS[new Date(y, m - 1, d).getDay()]} ${d}`;
}
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const LONG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dayTitle(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${LONG_DAYS[new Date(y, m - 1, d).getDay()]}, ${d} ${LONG_MONTHS[m - 1]}`;
}
// the moment a deed set at `hour` on `ymd` begins (for Google Calendar)
function hourOn(ymd, hour) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d, hour);
}
// the hour a deed is first offered: the next whole hour today, else the morning
const firstHour = (ymd) => (ymd === todayStr() ? Math.min(23, new Date().getHours() + 1) : 9);

// The virtue toggles: one button a virtue, its colour beside its name.
function virtueToggles(keys, attr) {
  return VIRTUE_ORDER.map((k) => {
    const on = keys.includes(k);
    return `<button class="cal-vbtn v-${k}${on ? ' chosen' : ''}" ${attr}="${k}" aria-pressed="${on}">${STAT_NAMES[k]}</button>`;
  }).join('');
}

// The substat toggles under each virtue named: three a virtue, those named lit.
// (The Finer Virtues: the Sage names them with the virtue; by hand, tick them —
// none ticked, the virtue's three share its XP evenly.)
function subToggles(keys, subs, attr) {
  if (!keys.length) return '';
  const on = subs ?? {};
  return `<div class="cal-subs">${keys
    .map(
      (k) => `<span class="cal-subrow v-${k}"><span class="cal-label">${STAT_NAMES[k]}</span>${subsOfVirtue(k)
        .map((id) => `<button class="cal-sbtn${id in on ? ' chosen' : ''}" ${attr}="${id}" aria-pressed="${id in on}">${subName(id)}</button>`)
        .join('')}</span>`
    )
    .join('')}</div>`;
}

// a substat ticked or unticked by hand: one added weighs as the others under its virtue do (or 1)
function toggleSub(subs, id, virtueOf) {
  const out = { ...(subs ?? {}) };
  if (id in out) delete out[id];
  else {
    const kin = Object.entries(out).filter(([k]) => virtueOf(k) === virtueOf(id)).map(([, w]) => w);
    out[id] = kin.length ? kin.reduce((a, w) => a + w, 0) / kin.length : 1;
  }
  return Object.keys(out).length ? out : null;
}

// "Athleticism: Agility 70% · Speed 30%" — a deed's training, in words
function trainedWords(keys, subs) {
  return keys
    .map((k) => {
      const mine = Object.fromEntries(Object.entries(subs ?? {}).filter(([id]) => subsOfVirtue(k).includes(id)));
      return Object.keys(mine).length ? `${STAT_NAMES[k]}: ${subsWords(mine)}` : STAT_NAMES[k];
    })
    .join(' · ');
}

// how a daily's XP would fall among the virtues named (and the substats under them)
const shareLine = (keys, subs = null) =>
  deedShares(CONFIG.rewards.daily.xp, keys, subs)
    .map((g) => `${STAT_NAMES[g.stat]} +${g.xp}${g.subs ? ` (${Object.entries(g.subs).map(([id, x]) => `${subName(id)} ${x}`).join(', ')})` : ''}`)
    .join(' · ');

// One deed's box: its words, the place under them, its virtue's colour (a second
// virtue as a band down its right edge) and the virtue named in small letters.
function deedBox(q, i) {
  const keys = q.virtues ?? [];
  const cls = ['cal-deed', keys[0] ? `v-${keys[0]}` : 'v-none', keys[1] ? `v2-${keys[1]}` : '', q.completed ? 'done' : '', calOpen === q ? 'open' : '']
    .filter(Boolean)
    .join(' ');
  const tag = calJudging.has(q) ? 'the sage is reading…' : keys.length ? trainedWords(keys, q.subs) : 'no virtue named';
  const where = q.where
    ? `<span class="cal-deed-where">${placeIcon(q.where)}${esc(q.where)}</span>`
    : !hasHour(q) && q.plan
      ? `<span class="cal-deed-where">You had said: ${esc(q.plan)}</span>`
      : '';
  const inner = `<span class="cal-deed-tag">${q.completed ? 'Done · ' : ''}${tag}</span>
      <span class="cal-deed-text">${esc(q.text)}</span>${where}`;
  return q.completed
    ? `<div class="${cls}" data-deed="${i}" data-virtue="${keys.join(' ')}" data-subs="${Object.keys(q.subs ?? {}).join(' ')}">${inner}</div>`
    : `<button class="${cls}" data-deed="${i}" data-virtue="${keys.join(' ')}" data-subs="${Object.keys(q.subs ?? {}).join(' ')}" aria-expanded="${calOpen === q}">${inner}</button>`;
}

// An open deed: its hour and place (to set or change), the virtues it trains,
// and what may be done with it — done (on its day), taken down, sent to Google.
function deedDetail(q, i, date) {
  const keys = q.virtues ?? [];
  const mv = calMove ?? { hour: hasHour(q) ? q.hour : firstHour(date), where: q.where ?? '' };
  const hours = Array.from({ length: 24 }, (_, h) => `<option value="${h}"${h === mv.hour ? ' selected' : ''}>${hourLabel(h)}</option>`).join('');
  const today = date === todayStr();
  const link = hasHour(q)
    ? `<a class="tr-quiet tr-link" data-deed-calendar href="${esc(calendarUrl(q.text, { start: hourOn(date, q.hour), where: q.where }))}" target="_blank" rel="noopener noreferrer"
        title="Opens Google Calendar with this deed filled in — nothing is saved until you press Save there">Add to Google Calendar</a>`
    : '';
  return `<div class="cal-detail" data-deed-detail="${i}">
      ${calNote ? `<p class="cal-note">${calNote}</p>` : ''}
      <div class="row cal-move">
        <select data-move-hour aria-label="The hour">${hours}</select>
        <input type="text" class="grow" data-move-where maxlength="${WHERE_MAX}" value="${esc(mv.where)}" placeholder="Where? (optional)" />
        <button data-move-save>${hasHour(q) ? 'Move' : 'Set the hour'}</button>
      </div>
      <div class="cal-virtues"><span class="cal-label">Trains</span>${virtueToggles(keys, 'data-deed-virtue')}</div>
      ${subToggles(keys, q.subs, 'data-deed-sub')}
      <p class="muted cal-share" data-pick-share>${
        calJudging.has(q) ? 'The sage is reading your deed…' : keys.length ? shareLine(keys, q.subs) : 'Name the virtue it trains — one, or each it truly trains, and the XP is shared.'
      }</p>
      ${today ? onTimeLine(q, keys) : ''}
      <div class="row right cal-acts">
        <button class="tr-quiet" data-strike title="Take this deed down">Take down</button>
        ${link}
        ${today ? `<button class="primary" data-complete ${keys.length ? '' : 'disabled'}>Mark Complete</button>` : '<span class="muted">Marked done on its day.</span>'}
      </div>
    </div>`;
}

// What being on time pays, under an open deed of today's that can still make it
// (the virtues' own levels: Intelligence's for any deed, Wisdom's and Influence's for theirs)
function onTimeLine(q, keys) {
  if (!hasHour(q) || hourNow() > q.hour) return '';
  const r = onTimeReward(keys.length ? keys : ['int']);
  const xp = r.parts.reduce((a, p) => a + p.xp, 0);
  return `<p class="muted cal-ontime" data-ontime>Done by ${hourLabel((q.hour + 1) % 24)}: +${r.coins} coins and +${xp} XP more for being on time.</p>`;
}

// The form for a new deed at an hour: what, where, and — unless the sage will
// name it — which virtue.
function addForm(h) {
  const judged = sageWillJudge(calDraft.text || '·');
  const ask = judged
    ? 'The sage will name its virtue and substats — its color here. Or name them yourself:'
    : sageEnabled()
      ? `The sage’s judgment would cost more than ${CONFIG.sage.maxCents}¢, so he is not asked. Which virtue does it train?`
      : 'Which virtue does it train? (Appoint the Sage in the Tome and he will name it for you.)';
  const places = whereChips()
    .map((w) => {
      const on = sameWords(calDraft.where, w);
      return `<button class="plan-chip${on ? ' chosen' : ''}" aria-pressed="${on}" data-cal-place="${esc(w)}">${placeIcon(w)}${esc(chipLabel(w))}</button>`;
    })
    .join('');
  return `<div class="cal-form" data-cal-form>
      <input type="text" data-cal-text maxlength="120" value="${esc(calDraft.text)}" placeholder="What will you do at ${hourLabel(h)}?" />
      <input type="text" data-cal-where maxlength="${WHERE_MAX}" value="${esc(calDraft.where)}" placeholder="Where? (optional) — it is written under the deed" />
      <div class="plan-chips" data-cal-places><span class="plan-chips-label">Where</span>${places}</div>
      <p class="muted cal-ask">${ask}</p>
      <div class="cal-virtues">${virtueToggles(calDraft.virtues, 'data-cal-pick')}</div>
      ${subToggles(calDraft.virtues, calDraft.subs, 'data-cal-sub')}
      <div class="row right">
        <button class="tr-quiet" data-cal-cancel>Cancel</button>
        <button class="primary" data-cal-set ${judged || calDraft.virtues.length ? '' : 'disabled'}>Set at ${hourLabel(h)}</button>
      </div>
    </div>`;
}

// Ask the sage, once a sitting, to name a deed's virtue. His verdict colours it;
// a silence leaves it for the player. A choice made meanwhile wins.
function askSage(date, q) {
  if (calJudging.has(q) || calAsked.has(q)) return;
  calAsked.add(q);
  calJudging.add(q);
  const had = q.virtues?.length ? [...q.virtues] : null; // named already (by hand): he only fills in its substats
  judgeDeed(q.text).then(({ virtues, subs, keyTrouble, tooDear }) => {
    if (!calJudging.has(q)) return; // named by hand, or taken down, while he read
    calJudging.delete(q);
    if (virtues && had) {
      const fit = Object.fromEntries(Object.entries(subs ?? {}).filter(([id]) => had.some((k) => subsOfVirtue(k).includes(id))));
      if (Object.keys(fit).length) {
        nameDeedVirtues(date, q, had, fit);
        toast(`The sage names its substats: ${subsWords(fit)}.`, '');
      }
    } else if (virtues) {
      nameDeedVirtues(date, q, virtues, subs);
      toast(`The sage names it ${trainedWords(virtues, subs)}.`, '');
    } else if (had) {
      // a deed already named needs nothing more: his silence goes unremarked
    } else
      toast(
        keyTrouble
          ? 'The sage rejected your key — check it in the Tome.'
          : tooDear
            ? `The sage’s judgment would cost more than ${CONFIG.sage.maxCents}¢. Name its virtue yourself.`
            : 'The sage is silent. Name its virtue yourself.',
        'grim'
      );
    if (open === 'board') renderBoard();
  });
}

// The Daily Quests block: a strip of days, the colours' key, the deeds with no
// hour yet, and the day's hours, each a row of its deeds and room for another.
function calendarBlock(sub) {
  const date = shownDay();
  const today = todayStr();
  const days = calendarDays();
  const list = deedsOn(date);
  if (calOpen && !list.includes(calOpen)) calOpen = calMove = null;
  // any deed with no virtue — or no substat — yet goes to the sage, if he may be asked
  for (const q of list) if (!q.completed && !q.subs && sageWillJudge(q.text)) askSage(date, q);
  const max = CONFIG.quests.dailyMax;
  const full = list.length >= max;
  if (full) calAdd = null;
  const strip = days
    .map((d, i) => {
      const n = deedsOn(d).length;
      return `<button class="cal-day${d === date ? ' chosen' : ''}" data-cal-day="${d}" aria-pressed="${d === date}">${dayLabel(d, i)}${n ? `<span class="cal-count">${n}</span>` : ''}</button>`;
    })
    .join('');
  const legend = VIRTUE_ORDER.map((k) => `<span class="v-${k}">${STAT_NAMES[k]}</span>`).join('');
  const boxesAt = (pick) =>
    list
      .map((q, i) => [q, i])
      .filter(([q]) => pick(q))
      .map(([q, i]) => deedBox(q, i) + (calOpen === q ? deedDetail(q, i, date) : ''))
      .join('');
  const loose = list.some((q) => !hasHour(q))
    ? `<div class="cal-tray" data-cal-tray><span class="cal-label">Not yet given an hour</span>${boxesAt((q) => !hasHour(q))}</div>`
    : '';
  const now = new Date();
  let hours = '';
  for (let h = 0; h < 24; h++) {
    const isNow = date === today && h === now.getHours();
    const past = date === today && h < now.getHours();
    const add =
      calAdd === h
        ? addForm(h)
        : full
          ? ''
          : `<button class="cal-add" data-cal-add="${h}" title="Set a deed at ${hourLabel(h)}"><span class="cal-add-plus">+</span><span class="cal-add-label">Set a deed at ${hourLabel(h)}</span></button>`;
    hours += `<div class="cal-hour${past ? ' past' : ''}${isNow ? ' now' : ''}" data-cal-hour="${h}">
        <span class="cal-time">${hourLabel(h)}</span>
        <div class="cal-slot">${isNow ? `<div class="cal-now" style="top:${((now.getMinutes() / 60) * 100).toFixed(1)}%"></div>` : ''}${boxesAt((q) => q.hour === h)}${add}</div>
      </div>`;
  }
  const done = date === today && list.some((q) => q.completed);
  return `
    <div class="quest-block cal-block" data-kind="daily" data-cal="${date}">
      <h2>${QUEST_TITLES.daily} <span class="sub">${sub}</span></h2>
      <div class="cal-days" data-cal-days>${strip}</div>
      <div class="cal-head"><span class="cal-dayname">${dayTitle(date)}</span><span class="cal-legend">${legend}</span></div>
      ${list.length ? '' : `<p class="muted">${date === today ? 'What real deeds will you do today? Choose an hour and set one — lift, learn, build, reach out...' : 'Nothing set for this day yet. Choose an hour and set a deed.'}</p>`}
      ${loose}
      <div class="cal-hours" data-cal-hours data-day="${date}">${hours}</div>
      ${full ? `<p class="muted">The board holds ${max} deeds a day — this day is full.</p>` : ''}
      ${done ? `<p class="muted">${QUEST_DONE_LINES.daily}</p>` : ''}
    </div>`;
}

function bindCalendar() {
  const block = boardBody.querySelector('[data-cal]');
  if (!block) return;
  const date = block.dataset.cal;
  const list = deedsOn(date);
  const typing = (input, onEnter) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') onEnter();
      if (e.key !== 'Escape') e.stopPropagation(); // typing must not move the player (Esc still shuts the board)
    });
  };
  for (const btn of block.querySelectorAll('[data-cal-day]')) {
    btn.addEventListener('click', () => {
      calDay = btn.dataset.calDay;
      calAdd = calOpen = calMove = null;
      calNote = '';
      calDraft = BLANK_DRAFT();
      renderBoard();
    });
  }
  // a new deed at an hour
  for (const btn of block.querySelectorAll('[data-cal-add]')) {
    btn.addEventListener('click', () => {
      calAdd = Number(btn.dataset.calAdd);
      calOpen = calMove = null;
      calNote = '';
      calDraft = BLANK_DRAFT();
      renderBoard();
      boardBody.querySelector('[data-cal-text]')?.focus();
    });
  }
  const text = block.querySelector('[data-cal-text]');
  if (text) {
    const where = block.querySelector('[data-cal-where]');
    const setDeed = () => {
      const words = text.value.trim();
      if (!words) {
        text.focus();
        return;
      }
      const ask = !calDraft.virtues.length && sageWillJudge(words);
      if (!calDraft.virtues.length && !ask) {
        toast('Name the virtue it trains.', 'grim');
        renderBoard();
        return;
      }
      const q = postDaily(words, { date, hour: calAdd, where: where.value, virtues: calDraft.virtues, subs: calDraft.subs });
      if (!q) {
        toast('That day is full.', 'grim');
        return;
      }
      sfx.page();
      toast(`Set at ${hourLabel(q.hour)}${q.where ? `, ${q.where}` : ''}.`, 'gold');
      calFocus = q.hour;
      calAdd = null;
      calDraft = BLANK_DRAFT();
      if (ask || (!q.subs && sageWillJudge(words))) askSage(date, q); // unnamed, or named without its substats
      renderBoard();
    };
    text.addEventListener('input', () => (calDraft.text = text.value));
    where.addEventListener('input', () => (calDraft.where = where.value));
    typing(text, setDeed);
    typing(where, setDeed);
    block.querySelector('[data-cal-set]').addEventListener('click', setDeed);
    block.querySelector('[data-cal-cancel]').addEventListener('click', () => {
      calAdd = null;
      calDraft = BLANK_DRAFT();
      renderBoard();
    });
    for (const chip of block.querySelectorAll('[data-cal-place]')) {
      chip.addEventListener('click', () => {
        calDraft.where = sameWords(calDraft.where, chip.dataset.calPlace) ? '' : chip.dataset.calPlace;
        renderBoard();
      });
    }
    for (const btn of block.querySelectorAll('[data-cal-pick]')) {
      btn.addEventListener('click', () => {
        const k = btn.dataset.calPick;
        calDraft.virtues = calDraft.virtues.includes(k) ? calDraft.virtues.filter((x) => x !== k) : [...calDraft.virtues, k];
        calDraft.subs = naming(calDraft.virtues, calDraft.subs).subs; // a virtue let go takes its substats with it
        renderBoard();
      });
    }
    for (const btn of block.querySelectorAll('[data-cal-sub]')) {
      btn.addEventListener('click', () => {
        calDraft.subs = toggleSub(calDraft.subs, btn.dataset.calSub, virtueOf);
        renderBoard();
      });
    }
  }
  // a deed's box opens (and shuts) its detail
  for (const box of block.querySelectorAll('button[data-deed]')) {
    box.addEventListener('click', () => {
      const q = list[Number(box.dataset.deed)];
      calOpen = calOpen === q ? null : q;
      calMove = null;
      calNote = '';
      calAdd = null;
      renderBoard();
    });
  }
  const detail = block.querySelector('[data-deed-detail]');
  if (!detail) return;
  const i = Number(detail.dataset.deedDetail);
  const q = list[i];
  const hourSel = detail.querySelector('[data-move-hour]');
  const whereIn = detail.querySelector('[data-move-where]');
  const keepMove = () => (calMove = { hour: Number(hourSel.value), where: whereIn.value });
  hourSel.addEventListener('change', keepMove);
  hourSel.addEventListener('keydown', (e) => e.stopPropagation());
  whereIn.addEventListener('input', keepMove);
  const move = () => {
    keepMove();
    scheduleDeed(date, i, calMove);
    toast(`Set at ${hourLabel(calMove.hour)}${q.where ? `, ${q.where}` : ''}. When the hour comes, go.`, 'gold');
    calFocus = calMove.hour;
    calOpen = calMove = null;
    calNote = '';
    renderBoard();
  };
  typing(whereIn, move);
  detail.querySelector('[data-move-save]').addEventListener('click', move);
  for (const btn of detail.querySelectorAll('[data-deed-virtue]')) {
    btn.addEventListener('click', () => {
      const k = btn.dataset.deedVirtue;
      const keys = q.virtues ?? [];
      calJudging.delete(q); // his own choice wins over a verdict on its way
      nameDeedVirtues(date, i, keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k]);
      renderBoard();
    });
  }
  for (const btn of detail.querySelectorAll('[data-deed-sub]')) {
    btn.addEventListener('click', () => {
      calJudging.delete(q); // his own choice wins
      nameDeedVirtues(date, i, q.virtues ?? [], toggleSub(q.subs, btn.dataset.deedSub, virtueOf));
      renderBoard();
    });
  }
  detail.querySelector('[data-complete]')?.addEventListener('click', () => {
    const res = completeDaily(null, i);
    calOpen = calMove = null;
    calNote = '';
    if (res) rewardToast(res);
    renderBoard();
  });
  detail.querySelector('[data-strike]').addEventListener('click', () => {
    calJudging.delete(q);
    removeDeed(date, i);
    calOpen = calMove = null;
    calNote = '';
    renderBoard();
  });
}

// After a drawing: the hours keep their scroll, or are brought round to the
// hour that matters — one just set, the open deed's, the form's, the hour now.
function settleCalendarScroll(prev) {
  const box = boardBody.querySelector('[data-cal-hours]');
  if (!box) return;
  const want = calFocus ?? (calOpen && hasHour(calOpen) ? calOpen.hour : calAdd);
  calFocus = null;
  const row = (h) => box.querySelector(`[data-cal-hour="${h}"]`);
  if (want !== null && want !== undefined && row(want)) {
    const r = row(want);
    if (prev && prev.day === box.dataset.day && r.offsetTop >= prev.top && r.offsetTop + Math.min(r.offsetHeight, box.clientHeight - 20) <= prev.top + box.clientHeight) {
      box.scrollTop = prev.top; // already in sight: leave the view be
    } else box.scrollTop = Math.max(0, r.offsetTop - 34);
    return;
  }
  if (prev && prev.day === box.dataset.day) {
    box.scrollTop = prev.top;
    return;
  }
  // a fresh look at a day: today from the hour now, another day from its first deed (or the morning)
  const list = deedsOn(box.dataset.day);
  const hours = list.filter(hasHour).map((q) => q.hour);
  const h = box.dataset.day === todayStr() ? Math.max(0, new Date().getHours() - 1) : hours.length ? Math.min(...hours) : 8;
  if (row(h)) box.scrollTop = Math.max(0, row(h).offsetTop - 4);
}

// ---------- left undone ----------

// what each reason, when it is the commonest of late, suggests trying
const REASON_HINTS = {
  big: 'make them smaller from the start — a first step, not the whole climb.',
  forgot: 'set each at an hour on the calendar, with its place — “3 PM, at the library.”',
  time: 'post fewer, or smaller — two done beat five begun.',
  want: 'ask whether each one is really your own goal, or one you think you should have.',
};

const unfinishedKey = (u) => `${u.from}|${u.text}`;

// Yesterday's deeds that were not done, waiting to be settled one by one:
// carried to today, made smaller, or let go. Nothing is lost whichever is chosen.
function unfinishedBlock() {
  const list = unfinishedDeeds();
  if (!list.length) return '';
  const full = dailyDeeds().length >= CONFIG.quests.dailyMax;
  const rows = list
    .map((u, i) => {
      const st = settling.get(unfinishedKey(u)) ?? {};
      const when = u.from === yesterdayStr() ? '' : `<span class="undone-from">from ${deedDate(u.from)}</span>`;
      const nudge =
        u.days >= 2
          ? `<p class="undone-nudge">Undone ${u.days} days now. That usually means it is too big to start — try making it smaller.</p>`
          : '';
      const reasons = Object.entries(MISS_REASONS)
        .map(([k, name]) => `<button data-reason="${k}" class="${st.reason === k ? 'chosen' : ''}" aria-pressed="${st.reason === k}">${name}</button>`)
        .join('');
      const act = st.shrinking
        ? `<p class="muted">What is the smallest first piece of it? Something you could start in two minutes.</p>
          <div class="row">
            <input type="text" class="grow" data-shrink-input maxlength="120" value="${esc(st.draft ?? '')}"
              placeholder="e.g. just the first step of it..." />
            <button class="primary" data-shrink-post ${full ? 'disabled' : ''}>Post the smaller deed</button>
          </div>
          <div class="row right"><button class="tr-quiet" data-shrink-cancel>Never mind</button></div>`
        : `<div class="row right undone-acts">
            <button class="tr-quiet" data-let>Let it go</button>
            <button data-shrink ${full ? 'disabled' : ''} class="${u.days >= 2 ? 'primary' : ''}">Make it smaller</button>
            <button data-carry ${full ? 'disabled' : ''} class="${u.days >= 2 ? '' : 'primary'}">Carry to today</button>
          </div>`;
      return `<div class="deed-slot undone" data-undone="${i}">
          <div class="quest-text">“${esc(u.text)}” ${when}</div>
          ${u.plan ? `<p class="muted undone-plan">You had planned to do it ${esc(u.plan)}. Was that the right time and place?</p>` : ''}
          ${nudge}
          <div class="undone-why"><span class="muted">Why didn’t it happen? <span class="opt">(optional)</span></span>
            <div class="stat-pick reason-pick">${reasons}</div></div>
          ${act}
        </div>`;
    })
    .join('');
  // the pattern of late: why deeds go undone, and what that suggests
  const tally = Object.entries(missReasons()).sort((a, b) => b[1] - a[1]);
  const pattern = tally.length
    ? `<p class="muted undone-pattern" data-undone-pattern>Of late, deeds go undone for: ${tally
        .map(([k, n]) => `${MISS_REASONS[k].toLowerCase()} ×${n}`)
        .join(' · ')}. Try this: ${REASON_HINTS[tally[0][0]]}</p>`
    : '';
  return `
    <div class="quest-block undone-block" data-kind="undone">
      <h2>Left Undone <span class="sub">no XP lost, whichever you choose</span></h2>
      <p class="muted">Posted, and not done. A miss is a clue, not a crime — carry each to today, make it smaller, or let it go.</p>
      ${full ? `<p class="muted">Today’s board is full (${CONFIG.quests.dailyMax} deeds). Take one down, or let these go.</p>` : ''}
      ${rows}
      ${pattern}
    </div>`;
}

function bindUnfinished() {
  for (const el of boardBody.querySelectorAll('[data-undone]')) {
    const i = Number(el.dataset.undone);
    const u = unfinishedDeeds()[i];
    if (!u) continue;
    const key = unfinishedKey(u);
    const st = () => settling.get(key) ?? {};
    const set = (patch) => settling.set(key, { ...st(), ...patch });
    for (const btn of el.querySelectorAll('[data-reason]')) {
      btn.addEventListener('click', () => {
        set({ reason: st().reason === btn.dataset.reason ? null : btn.dataset.reason });
        renderBoard();
      });
    }
    const settle = (fate, text) => {
      if (!settleUnfinished(i, fate, { text, reason: st().reason })) {
        toast(fate === 'shrink' ? 'Write it smaller than it was.' : 'Today’s board is full.', 'grim');
        return;
      }
      settling.delete(key);
      sfx.page();
      if (fate !== 'let') {
        // it slipped once: the calendar asks outright which hour today it will be done
        calDay = null;
        calAdd = calMove = null;
        calOpen = dailyDeeds().at(-1);
        calNote = u.plan
          ? 'The last time and place didn’t hold. Which hour today, and where?'
          : 'It slipped once. Give it an hour today — and a place.';
      }
      toast(
        fate === 'carry' ? 'Carried to today’s board.' : fate === 'shrink' ? 'A smaller deed is posted. Start there.' : 'Let go. No harm done — choose what matters today.',
        fate === 'let' ? '' : 'gold'
      );
      renderBoard();
    };
    el.querySelector('[data-carry]')?.addEventListener('click', () => settle('carry'));
    el.querySelector('[data-let]')?.addEventListener('click', () => settle('let'));
    el.querySelector('[data-shrink]')?.addEventListener('click', () => {
      set({ shrinking: true, draft: '' });
      renderBoard();
      el.ownerDocument.querySelector(`[data-undone="${i}"] [data-shrink-input]`)?.focus();
    });
    el.querySelector('[data-shrink-cancel]')?.addEventListener('click', () => {
      set({ shrinking: false });
      renderBoard();
    });
    const input = el.querySelector('[data-shrink-input]');
    if (input) {
      input.addEventListener('input', () => set({ draft: input.value }));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') settle('shrink', input.value);
        e.stopPropagation(); // typing must not move the player
      });
      el.querySelector('[data-shrink-post]').addEventListener('click', () => settle('shrink', input.value));
    }
  }
}

function renderBoard() {
  const s = getState();
  const epic = s.quests.epic;
  const r = CONFIG.rewards;

  const epicBody =
    !epic.text || editingEpic
      ? `<div class="row">
          <input type="text" class="grow" data-epic-input maxlength="160"
            value="${esc(epic.text)}" placeholder="The one great deed of this year..." />
          <button class="primary" data-epic-save>Inscribe</button>
        </div>`
      : `<div class="quest-text">“${esc(epic.text)}”</div>
        <div class="row">
          <div class="xpbar grow" title="${epic.progressPct}%"><div style="width:${epic.progressPct}%"></div></div>
          <span>${epic.progressPct}%</span>
        </div>
        <div class="row">
          <input type="number" data-epic-pct min="0" max="100" value="${epic.progressPct}" style="width:90px" />
          <button data-epic-update>Update Progress</button>
          <span class="grow"></span>
          <button data-epic-edit>Rewrite</button>
        </div>`;

  const hoursBox = boardBody.querySelector('[data-cal-hours]');
  const prevScroll = hoursBox ? { day: hoursBox.dataset.day, top: hoursBox.scrollTop } : null;
  boardBody.innerHTML = `
    ${unfinishedBlock()}
    ${calendarBlock(`+${r.daily.xp} XP · +${r.daily.coins} coins each · the first refills stamina`)}
    ${questSlot({
      kind: 'weekly',
      q: s.quests.weekly,
      sub: `+${r.weekly.xp} XP · +${r.weekly.coins} coins · resets Monday`,
      placeholder: 'One bigger task for this week.',
    })}
    ${questSlot({
      kind: 'monthly',
      q: s.quests.monthly,
      sub: `+${r.monthly.xp} XP · +${r.monthly.coins} coins · resets the 1st`,
      placeholder: 'One big campaign for this month.',
    })}
    <div class="quest-block">
      <h2>The Epic Quest <span class="sub">the year&#8217;s great work</span></h2>
      ${epicBody}
      <p class="countdown" style="margin-top:10px">${crownText()}</p>
    </div>`;

  bindBoard();
  settleCalendarScroll(prevScroll);
}

function rewardToast(res) {
  const xp = res.gains
    .map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP${g.subs ? ` (${Object.entries(g.subs).map(([id, x]) => `${subName(id)} ${x}`).join(', ')})` : ''}`)
    .join(' · ');
  toast(`${xp} · +${res.coins} coins`, 'gold');
  sfx.questDone();
  if (res.onTime) toast(onTimeWords(res.onTime), 'gold');
  for (const g of [...res.gains, ...(res.onTime?.gains ?? [])]) {
    for (const lvl of g.levelUps) {
      toast(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
      sfx.levelUp();
    }
  }
}

// "On time! +6 coins · +2 Wisdom XP (Lore)" — the on-time pay, the same stat and substat added together
export function onTimeWords(o) {
  const sum = new Map();
  for (const g of o.gains) {
    const sub = g.subs ? Object.keys(g.subs)[0] : '';
    const k = `${g.stat}|${sub}`;
    sum.set(k, (sum.get(k) ?? 0) + g.xp);
  }
  const xp = [...sum].map(([k, n]) => {
    const [stat, sub] = k.split('|');
    return `+${n} ${STAT_NAMES[stat]} XP${sub ? ` (${subName(sub)})` : ''}`;
  });
  return `On time! +${o.coins} coins · ${xp.join(' · ')}`;
}

// the manual picker, begun afresh for a slot
function openPicker(slot) {
  pickFor = slot;
  picked = [];
  pickedSubs = null;
}

function bindBoard() {
  bindUnfinished();
  bindCalendar();
  // posting: one box per kind (the daily's adds another deed to today's list)
  for (const block of boardBody.querySelectorAll('.quest-block[data-kind]')) {
    const kind = block.dataset.kind;
    const input = block.querySelector('[data-input]');
    const postBtn = block.querySelector('[data-post]');
    if (!postBtn) continue;
    const post = () => {
      if (!input.value.trim()) return;
      POST_FNS[kind](input.value);
      renderBoard();
    };
    postBtn.addEventListener('click', post);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') post();
      e.stopPropagation(); // typing must not move the player
    });
  }

  // a posted quest's own buttons
  for (const el of boardBody.querySelectorAll('[data-slot]')) {
    const slot = el.dataset.slot;
    el.querySelector('[data-complete]')?.addEventListener('click', () => {
      if (!sageEnabled()) {
        openPicker(slot);
        renderBoard();
        return;
      }
      // the sage's verdict is final; the picker is every failure's fallback
      judgingFor = slot;
      pickFor = null;
      const seq = ++judgeSeq;
      renderBoard();
      judgeDeed(slotQuest(slot).text).then(({ virtues, subs, keyTrouble, tooDear }) => {
        if (seq !== judgeSeq || judgingFor !== slot) return; // cancelled, closed, or superseded
        judgingFor = null;
        if (virtues) {
          const res = completeSlot(slot, virtues, subs);
          if (res) {
            toast(`The sage judges this deed ${trainedWords(virtues, subs)}.`, '');
            rewardToast(res);
          }
        } else {
          toast(
            keyTrouble
              ? 'The sage rejected your key — check it in the Tome.'
              : tooDear
                ? `The sage’s judgment would cost more than ${CONFIG.sage.maxCents}¢. Choose yourself.`
                : 'The sage is silent. Choose yourself.',
            'grim'
          );
          openPicker(slot);
        }
        renderBoard();
      });
    });
    el.querySelector('[data-sage-cancel]')?.addEventListener('click', () => {
      judgeSeq += 1; // orphan the in-flight verdict
      judgingFor = null;
      openPicker(slot);
      renderBoard();
    });
    for (const btn of el.querySelectorAll('[data-pick]')) {
      btn.addEventListener('click', () => {
        const stat = btn.dataset.pick;
        picked = picked.includes(stat) ? picked.filter((k) => k !== stat) : [...picked, stat];
        pickedSubs = naming(picked, pickedSubs).subs;
        renderBoard();
      });
    }
    for (const btn of el.querySelectorAll('[data-pick-sub]')) {
      btn.addEventListener('click', () => {
        pickedSubs = toggleSub(pickedSubs, btn.dataset.pickSub, virtueOf);
        renderBoard();
      });
    }
    el.querySelector('[data-pick-done]')?.addEventListener('click', () => {
      if (!picked.length) return;
      const res = completeSlot(slot, picked, pickedSubs);
      pickFor = null;
      picked = [];
      pickedSubs = null;
      if (res) rewardToast(res);
      renderBoard();
    });
    el.querySelector('[data-strike]')?.addEventListener('click', () => {
      judgeSeq += 1;
      judgingFor = pickFor = null;
      if (slot === 'weekly') removeWeekly();
      else removeMonthly();
      renderBoard();
    });
  }

  const epicInput = boardBody.querySelector('[data-epic-input]');
  if (epicInput) {
    epicInput.addEventListener('keydown', (e) => e.stopPropagation());
    boardBody.querySelector('[data-epic-save]').addEventListener('click', () => {
      if (!epicInput.value.trim()) return;
      setEpicText(epicInput.value);
      editingEpic = false;
      toast('The Epic Quest is inscribed.', 'gold');
      renderBoard();
    });
  }
  boardBody.querySelector('[data-epic-edit]')?.addEventListener('click', () => {
    editingEpic = true;
    renderBoard();
  });
  boardBody.querySelector('[data-epic-update]')?.addEventListener('click', () => {
    const v = Number(boardBody.querySelector('[data-epic-pct]').value);
    setEpicProgress(v);
    toast(`The great work stands at ${getState().quests.epic.progressPct}%.`, 'gold');
    renderBoard();
  });
  boardBody.querySelector('[data-epic-pct]')?.addEventListener('keydown', (e) => e.stopPropagation());
}

// ---------- Character Sheet (the Tome) ----------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function deedDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ’${String(y).slice(2)}`;
}

function deedRows(history) {
  if (!history.length) return `<p class="muted">No deeds written yet. The board is waiting.</p>`;
  return [...history]
    .reverse()
    .map((h) => {
      const tag =
        h.type === 'epic'
          ? `the great work · ${h.progressPct}%`
          : `${(h.subs ? trainedWords(deedVirtues(h), h.subs) : deedVirtues(h).map((k) => STAT_NAMES[k]).join(' + ')) || '—'} · ${h.type}`;
      return `<div class="deed">
        <span class="deed-date">${deedDate(h.date)}</span>
        <span class="deed-text">“${esc(h.questText)}”</span>
        <span class="deed-tag">${tag}</span>
      </div>`;
    })
    .join('');
}

function journalEntries(chronicle) {
  return [...chronicle]
    .reverse()
    .map(
      (e) => `<div class="journal-entry">
        <div class="journal-week">Week of ${deedDate(e.week)}</div>
        <p class="journal-prose">${esc(e.text)}</p>
      </div>`
    )
    .join('');
}

// The Pattern: where his days actually go, read from the last 30 days of the
// board — done against left undone, whether setting a deed at an hour helps, what his deeds
// trained, and why the rest slipped. Only shows; nothing here is paid or taken.
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
function patternSection() {
  const p = dailyPattern(30);
  const posted = p.done + p.undone;
  if (!posted) {
    return `<p class="muted" data-pattern>No deeds yet to read a pattern from. Post them at the board — in a few days this will show you where your days go and where they slip.</p>`;
  }
  const rows = [
    `<div class="kv" data-pattern-done><span>Daily deeds done</span><span class="v">${p.done} of ${posted} · ${pct(p.done, posted)}%</span></div>
     <div class="xpbar" title="${pct(p.done, posted)}%"><div style="width:${pct(p.done, posted)}%"></div></div>`,
  ];
  // does setting a deed at an hour (its when & where) help him? shown once any deed has had one
  const pl = p.planned, un = p.unplanned;
  const plN = pl.done + pl.undone, unN = un.done + un.undone;
  if (plN) {
    let verdict = '';
    if (plN >= 3 && unN >= 3) {
      const gap = pct(pl.done, plN) - pct(un.done, unN);
      if (gap >= 10) verdict = 'Deeds set at an hour get done — give every deed its hour.';
      else if (gap <= -10) verdict = 'Your hours aren’t holding — choose ones you can really keep.';
    }
    rows.push(`<div data-pattern-plans>
      <div class="kv"><span>Set at an hour</span><span class="v">${pl.done} of ${plN} done · ${pct(pl.done, plN)}%</span></div>
      <div class="kv"><span>Without an hour</span><span class="v">${un.done} of ${unN} done · ${pct(un.done, unN)}%</span></div>
      ${verdict ? `<p class="muted">${verdict}</p>` : ''}
    </div>`);
  }
  // what the deeds done trained, and which virtue none did
  const trained = Object.entries(p.trained).sort((a, b) => b[1] - a[1]);
  if (trained.length) {
    const untouched = Object.keys(STAT_NAMES).filter((k) => !p.trained[k]).map((k) => STAT_NAMES[k]);
    rows.push(`<div class="kv" data-pattern-trained><span>Deeds done trained</span><span class="v">${trained.map(([k, n]) => `${STAT_NAMES[k]} ${n}`).join(' · ')}</span></div>
      ${untouched.length ? `<p class="muted">Untouched these 30 days: ${untouched.join(', ')}.</p>` : ''}`);
  }
  // why the rest went undone, and the one thing to try
  const why = Object.entries(p.reasons).sort((a, b) => b[1] - a[1]);
  if (why.length) {
    rows.push(`<div data-pattern-why>
      <div class="kv"><span>Why deeds went undone</span><span class="v">${why.map(([k, n]) => `${MISS_REASONS[k].toLowerCase()} ×${n}`).join(' · ')}</span></div>
      <p class="muted">Try this: ${REASON_HINTS[why[0][0]]}</p>
    </div>`);
  } else if (p.undone) {
    rows.push(`<p class="muted" data-pattern-why>When a deed goes undone, say why at the board — this will show you what stops you most often.</p>`);
  }
  return `<div data-pattern>${rows.join('')}</div>`;
}

// what a judgment of the sage's costs: the limit he is held to, and the last one's true cost
function sageCostLine() {
  const last = lastJudgmentCost();
  return `<p class="muted" data-sage-cost>He is asked only while a judgment costs under ${CONFIG.sage.maxCents}¢ (${CONFIG.sage.model})${
    last ? ` — his last cost ${last.cents.toFixed(4)}¢ (${last.inTok} + ${last.outTok} tokens).` : '.'
  }</p>`;
}

// the neighbours' free talk, under the same key: the day's replies against the day's limit, and what they cost
function voicesLine() {
  const v = CONFIG.voices;
  const s = spentToday();
  return `<p class="muted" data-voices-line>With the key, ${CONFIG.folk.flaxwife.name}, ${CONFIG.folk.clerkwife.name} and
    ${CONFIG.folk.thatcher.name} can also talk freely: visit one and choose “Talk about something else…”, then type
    whatever you like. A reply costs about 0.03¢; they answer at most ${v.perDay} times a day${
      sageEnabled() ? ` — ${s.replies} so far today (${s.cents.toFixed(3)}¢)` : ''
    }.</p>`;
}

function renderTome() {
  const s = getState();

  const ladder = CONFIG.ranks
    .map(
      (r) => `<span class="rank-chip${r.title === s.rank ? ' current' : ''}">${r.title}</span>`
    )
    .join('');

  // each virtue, and under it its three substats — their levels, and what each does for him now
  const statRows = Object.entries(STAT_NAMES)
    .map(([k, name]) => {
      const st = s.stats[k];
      const next = xpToNext(k);
      const subs = subsOfVirtue(k)
        .map((id) => {
          const ss = subStat(id);
          const sn = subXpToNext(id);
          const d = describe(id, ss.level);
          return `<div class="stat-row sub-row" data-substat="${id}" data-level="${ss.level}">
              <span>${subName(id)}</span><span class="lvl">Lv ${ss.level}</span>
              <div class="xpbar" title="${ss.xp} / ${sn} XP"><div style="width:${(ss.xp / sn) * 100}%"></div></div>
              <span class="sub-now" title="${esc(d.rule)}">${esc(d.now)}</span>
            </div>`;
        })
        .join('');
      return `<div class="virtue-group v-${k}" data-virtue-group="${k}">
        <div class="stat-row">
          <span>${name}</span><span class="lvl">Lv ${st.level}</span>
          <div class="xpbar" title="${st.xp} / ${next} XP"><div style="width:${(st.xp / next) * 100}%"></div></div>
          <span class="sub-now" title="${esc(describe(k, st.level).rule)}">${esc(describe(k, st.level).now)}</span>
        </div>
        ${subs}
      </div>`;
    })
    .join('');

  // his name, once a neighbour has asked it of him — his to rewrite here
  const name = heroName();
  const nameRow = !name
    ? ''
    : editingName
      ? `<div class="row hero-name">
           <input type="text" class="grow" data-name-input maxlength="${CONFIG.hero.nameMax}" value="${esc(name)}" autocomplete="off" spellcheck="false" />
           <button class="primary" data-name-save>Keep it</button>
           <button class="tr-quiet" data-name-cancel>Leave it</button>
         </div>`
      : `<div class="hero-name"><span data-hero-name>${esc(name)}</span><button class="tr-quiet" data-name-edit title="Change your name">Rename</button></div>`;
  // the folk who know him by it
  const friends = folkMet('flaxwife') ? `<div class="kv"><span>Friends</span><span class="v">${esc(CONFIG.folk.flaxwife.name)}, of the flax garth</span></div>` : '';

  tomeBody.innerHTML = `
    <div class="sheet-section">
      ${nameRow}
      <div class="rank-ladder">${ladder}</div>
    </div>
    <div class="sheet-section">
      <p class="countdown"><span class="big">${crownText()}</span></p>
    </div>
    <div class="sheet-section">
      <h2>Virtues <span class="sub">and their substats</span></h2>
      <p class="muted">The kind of deed decides which substats grow — the sage names them as you set a deed, or tick them yourself. Hover a line to read all a substat does; the Charter lists them.</p>
      ${statRows}
    </div>
    <div class="sheet-section">
      <h2>The Pattern <span class="sub">the last 30 days</span></h2>
      ${patternSection()}
    </div>
    <div class="sheet-section">
      <h2>Wealth</h2>
      <div class="kv"><span>Coins (quest rewards)</span><span class="v">${s.coins}</span></div>
      <p class="muted">Your real-life savings are kept at the Exchequer&#8217;s table.</p>
    </div>
    <div class="sheet-section">
      <h2>The Chronicle</h2>
      <div class="kv"><span>Streak</span><span class="v">${s.streak.current} days (best ${s.streak.best})</span></div>
      <div class="kv"><span>Days played</span><span class="v">${s.daysPlayed}</span></div>
      <div class="kv"><span>Deeds recorded</span><span class="v">${s.history.length}</span></div>
      ${friends}
      <div class="deed-list">${deedRows(s.history)}</div>
    </div>
    <div class="sheet-section">
      <h2>The Weekly Chronicle</h2>
      ${
        s.chronicle.length
          ? `<div class="deed-list journal">${journalEntries(s.chronicle)}</div>`
          : `<p class="muted">${
              sageEnabled()
                ? 'The chronicler has not written anything yet. He writes about each week once it has ended.'
                : 'Set up the sage (below) and the chronicler will write about your weeks in his own hand.'
            }</p>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Scribe <span class="sub">back up your save</span></h2>
      <p class="muted">Your save lives only in this browser. Keep a backup copy in case something goes wrong.</p>
      ${
        getVow() && !pendingImport
          ? `<label class="scribe-vow"><input type="checkbox" data-export-vow ${copyVow ? 'checked' : ''} /> Put your vow in the copy too</label>
            <p class="muted">Left out unless ticked. Restoring a copy without it leaves your vow as it is.</p>`
          : ''
      }
      ${
        pendingImport
          ? `<p>Replace your current save with “${esc(pendingImport.name)}”? All your current progress will be replaced by the copy.</p>
            <div class="row">
              <button class="primary" data-import-confirm>Restore the copy</button>
              <button data-import-cancel>Keep mine</button>
            </div>`
          : `<div class="row">
              <button data-export>Download a copy</button>
              <button data-import-pick>Restore from a copy</button>
              <input type="file" accept=".json,application/json" data-import-file class="hidden" />
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Reins <span class="sub">camera speed</span></h2>
      <p class="muted">How quickly the camera turns with your mouse, touchpad and arrow keys. Kept in this browser, outside your save.</p>
      <div class="stat-pick">
        ${CONFIG.mouse.feels
          .map(
            (f) =>
              `<button data-feel="${f.id}"${f.id === mouseFeelId() ? ' class="chosen"' : ''}>${f.name}</button>`
          )
          .join('')}
      </div>
    </div>
    <div class="sheet-section">
      <h2>The Sage</h2>
      ${
        sageEnabled()
          ? `<p class="muted">The sage is working for you — he names the virtue and the substats of each deed
              you set on the calendar (its color there), and of each bounty and campaign you complete.
              Whenever he can’t, you choose by hand.</p>
            ${sageCostLine()}
            ${voicesLine()}
            <div class="row right"><button data-sage-clear>Dismiss the sage</button></div>`
          : `<p class="muted">Give the sage an API key (console.anthropic.com) and he will name the
              virtue and substats of each deed you set on the calendar — its color there. Paste it once:
              the key stays in this browser, outside your save, and is used from then on by itself.</p>
            ${sageCostLine()}
            ${voicesLine()}
            <div class="row">
              <input type="password" class="grow" data-sage-key placeholder="sk-ant-..." />
              <button data-sage-set>Use this key</button>
            </div>`
      }
    </div>
    <div class="sheet-section">
      <h2>The Proving Ground</h2>
      ${
        PROVING
          ? `<p class="muted">You are in the test world. Nothing done here touches your real
              save. Press / for its commands.</p>
            <div class="row right"><button data-world="true">Return to the real game</button></div>`
          : `<p class="muted">A second world for trying things out: its own save, commands to set
              anything, and days that pass when you tell them to. Nothing done there touches this save.</p>
            <div class="row right"><button data-world="test">Enter the test world</button></div>`
      }
    </div>`;

  tomeBody.querySelector('[data-name-edit]')?.addEventListener('click', () => {
    editingName = true;
    renderTome();
  });
  const nameInput = tomeBody.querySelector('[data-name-input]');
  if (nameInput) {
    const keep = () => {
      if (!setHeroName(nameInput.value)) {
        nameInput.focus(); // no name at all: the old one stands until one is written
        return;
      }
      editingName = false;
      sfx.page();
      renderTome();
    };
    const leaveIt = () => {
      editingName = false;
      renderTome();
    };
    nameInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') keep();
      else if (e.key === 'Escape') leaveIt(); // the first Esc puts the quill down; the next shuts the Tome
    });
    tomeBody.querySelector('[data-name-save]').addEventListener('click', keep);
    tomeBody.querySelector('[data-name-cancel]').addEventListener('click', leaveIt);
    nameInput.focus();
    nameInput.select();
  }
  tomeBody.querySelector('[data-export]')?.addEventListener('click', () => {
    const blob = new Blob([exportSave({ vow: copyVow })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `crownbound-save-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Your save was copied to a file.', 'gold');
  });

  tomeBody.querySelector('[data-export-vow]')?.addEventListener('change', (e) => {
    copyVow = e.target.checked;
  });

  const fileInput = tomeBody.querySelector('[data-import-file]');
  tomeBody.querySelector('[data-import-pick]')?.addEventListener('click', () => fileInput.click());
  fileInput?.addEventListener('change', async () => {
    const f = fileInput.files[0];
    if (!f) return;
    const text = await f.text();
    if (!isSaveText(text)) {
      toast('That file isn’t a save from this game.', 'grim');
      fileInput.value = '';
      return;
    }
    pendingImport = { name: f.name, text };
    renderTome();
  });
  tomeBody.querySelector('[data-import-confirm]')?.addEventListener('click', () => {
    if (importSave(pendingImport.text)) {
      toast('Your save is restored. The game is reloading.', 'gold');
      setTimeout(() => location.reload(), 900);
    } else {
      toast('That file isn’t a save from this game.', 'grim');
      pendingImport = null;
      renderTome();
    }
  });
  tomeBody.querySelector('[data-import-cancel]')?.addEventListener('click', () => {
    pendingImport = null;
    renderTome();
  });

  for (const btn of tomeBody.querySelectorAll('[data-feel]')) {
    btn.addEventListener('click', () => {
      if (btn.dataset.feel === mouseFeelId()) return;
      setMouseFeel(btn.dataset.feel);
      toast(`Camera speed set to ${btn.textContent.toLowerCase()}.`, '');
      renderTome();
    });
  }

  tomeBody.querySelector('[data-sage-set]')?.addEventListener('click', () => {
    const k = tomeBody.querySelector('[data-sage-key]').value.trim();
    if (!k) return;
    setSageKey(k);
    toast('The sage is now working for you.', 'gold');
    renderTome();
  });
  tomeBody.querySelector('[data-sage-clear]')?.addEventListener('click', () => {
    setSageKey(null);
    toast('The sage leaves the village.', '');
    renderTome();
  });

  // the other world is this same page with ?test=1 on its address (or off it)
  tomeBody.querySelector('[data-world]').addEventListener('click', (e) => {
    location.href = worldUrl(e.target.dataset.world === 'test');
  });

  for (const inp of tomeBody.querySelectorAll('input')) {
    inp.addEventListener('keydown', (e) => e.stopPropagation());
  }
}

// ---------- The Sleep Ledger ----------

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function nightDate(iso) {
  const d = new Date(iso);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function nightTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

const NIGHT_TAGS = {
  dawn: ['well rested', 'tag-gold'],
  late: ['up too late', 'tag-grim'],
  unwitnessed: ['morning not logged', ''],
};

function renderLedger() {
  const log = getState().sleep.log;
  const week = log.slice(-7).reverse(); // newest morning first
  const wellRested = week.filter((n) => n.verdict === 'dawn').length;

  const rows = week
    .map((n) => {
      const [tagText, tagClass] = NIGHT_TAGS[n.verdict] ?? ['—', ''];
      let times = `in bed ${nightTime(n.bed)}`;
      if (n.wake) {
        const mins = Math.max(0, Math.round((new Date(n.wake) - new Date(n.bed)) / 60000));
        times += ` · up ${nightTime(n.wake)} · ${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;
      } else {
        times += ' · no morning logged';
      }
      return `<div class="deed">
        <span class="deed-date">${nightDate(n.wake ?? n.bed)}</span>
        <span class="deed-text">${times}</span>
        <span class="deed-tag ${tagClass}">${tagText}</span>
      </div>`;
    })
    .join('');

  ledgerBody.innerHTML = `
    <div class="sheet-section">
      <p class="muted">Sleep in your cot to log the night; come back in the morning to log the morning.
      Seven hours in bed and back by ${CONFIG.sleep.wakeByHour} o&#8217;clock earns the Well-Rested bonus.</p>
      ${
        week.length
          ? `<div class="kv"><span>This week</span>
              <span class="v">${wellRested} of ${week.length} night${week.length === 1 ? '' : 's'} well-rested</span></div>
            <div class="deed-list">${rows}</div>`
          : `<p class="muted" style="text-align:center; margin-top:14px">No nights recorded yet.
              Sleep in your cot, and the morning will be counted.</p>`
      }
    </div>`;
}

// ---------- the wares' pictures and their "read more" (shop + chest) ----------

// The wares whose "read more" is unfolded, by id. Kept while the panel is
// open, so a purchase or a weapon swap re-renders without folding them;
// emptied on close, so every visit opens tidy.
const openWares = new Set();

// a ware's picture — a button that unfolds its "read more", where it has one
function warePic(item) {
  const pic = warePicture(item.id, item.name);
  if (!hasWareLore(item.id)) return `<span class="ware-pic">${pic}</span>`;
  const open = openWares.has(item.id);
  return `<button class="ware-pic" data-more="${item.id}" aria-expanded="${open}"
    title="Read more about ${item.name}">${pic}</button>`;
}

// the words that unfold (or fold) a ware's "read more", after its flavor line
function wareMoreLink(item) {
  if (!hasWareLore(item.id)) return '';
  const open = openWares.has(item.id);
  return `<button class="ware-more-link" data-more="${item.id}" aria-expanded="${open}">${
    open ? 'Read less &#9652;' : 'Read more &#9662;'
  }</button>`;
}

// the unfolded "read more" itself, when open — it takes a whole line of the row
const wareMore = (item, inChest = false) => (openWares.has(item.id) ? wareLore(item, inChest) : '');

function bindWareToggles(body, rerender) {
  for (const btn of body.querySelectorAll('[data-more]')) {
    btn.addEventListener('click', () => {
      const id = btn.dataset.more;
      if (openWares.has(id)) openWares.delete(id);
      else openWares.add(id);
      sfx.page();
      rerender();
    });
  }
}

// ---------- The Chapwoman's Cart (open by day: CONFIG.shop.opens–closes) ----------

const SHOP_SECTIONS = [
  ['hand', 'Wares for the Hand'],
  ['home', 'Wares for the Home'],
  ['comforts', 'Small Comforts'],
];

function renderShop() {
  const s = getState();
  const rankIdx = (title) => CONFIG.ranks.findIndex((r) => r.title === title);
  const today = todayStr();
  const aside = waresSetAside(today); // Charisma: set aside for him, beyond her day's stock
  const carried = [...stockOn(today), ...aside];
  const owned = (item) => item.once && s.shop.owned.includes(item.id);
  // the wares still to be had that are not on her cart today, soonest first
  const later = CONFIG.shop.items
    .filter((i) => !owned(i) && !carried.includes(i.id))
    .map((i) => ({ item: i, days: daysUntil(i.id, today) }))
    .filter((w) => w.days !== null)
    .sort((a, b) => a.days - b.days);
  const whenWords = (d) => (d === 1 ? 'tomorrow' : `in ${d} days`);

  const sections = SHOP_SECTIONS.map(([cat, title]) => {
    const rows = CONFIG.shop.items
      .filter((i) => i.category === cat && carried.includes(i.id) && !owned(i))
      .map((item) => {
        const locked = item.minRank && rankIdx(s.rank) < rankIdx(item.minRank);
        const larderFull = item.id === 'loaf' && s.chest.loaves >= larderCap();
        const price = priceOf(item); // Thrift brings her prices down
        const cut = price < item.price ? ` title="${item.price}c, less your Thrift"` : '';
        const action = locked
          ? `<span class="deed-tag tag-grim">for a ${item.minRank}</span>`
          : `<button data-buy="${item.id}" ${s.coins < price || larderFull ? 'disabled' : ''}
            ${larderFull ? 'title="The larder in your chest is full."' : cut} data-price="${price}">${price}c</button>`;
        const kept = aside.includes(item.id) ? `<span class="deed-tag" data-set-aside>set aside for you</span> ` : '';
        return `<div class="deed ware${locked ? ' locked' : ''}">
          ${warePic(item)}
          <span class="deed-text">${kept}<b>${item.name}</b> — <span class="muted">${item.flavor}</span>
            ${wareMoreLink(item)}</span>
          ${action}
          ${wareMore(item)}
        </div>`;
      })
      .join('');
    const none = `<p class="muted" data-shop-none="${cat}">Nothing of this kind on her cart today.</p>`;
    return `<div class="sheet-section"><h2>${title}</h2>${rows || none}</div>`;
  }).join('');

  const laterRows = later
    .map(
      ({ item, days }) =>
        `<li data-stock-later="${item.id}"><b>${item.name}</b> <span class="muted">— ${whenWords(days)}, ${priceOf(item)}c</span></li>`
    )
    .join('');
  const laterSection = later.length
    ? `<div class="sheet-section"><h2>Coming Another Day</h2>
        <p class="muted">Her wares change from day to day, and each one comes round at least once every
          ${CONFIG.shop.rotation} days. Bread she brings every day.</p>
        <ul class="stock-later">${laterRows}</ul></div>`
    : '';

  shopBody.innerHTML = `
    <div class="sheet-section">
      <div class="kv"><span>Your purse</span><span class="v">${s.coins} coins</span></div>
      <p class="muted">The peddler sells comfort and swagger. Virtue is not for sale, at any price.
        Click an item&#8217;s picture to read more about it.</p>
    </div>
    ${sections}
    ${laterSection}`;

  bindWareToggles(shopBody, renderShop);

  for (const btn of shopBody.querySelectorAll('[data-buy]')) {
    btn.addEventListener('click', () => {
      const res = buyItem(btn.dataset.buy);
      if (res.ok) {
        const where = res.item.id === 'loaf' ? ' It’s waiting in your chest at home.' : '';
        toast(`${res.item.name} — bought and paid for.${where}`, 'gold');
        sfx.questDone();
        shopActions.onPurchase(res.item);
      } else if (res.why === 'coins') {
        toast('You don’t have enough coins for that.', 'grim');
      } else if (res.why === 'stock') {
        toast('She hasn’t that on her cart today — look for it another day.', 'grim');
      }
      renderShop();
    });
  }
}

// ---------- The Weapon Rack (by the door) ----------
// Every weapon not in hand hangs here, the stick among them; the hand holds
// one, or none while all of them are on their pegs.

function renderRack() {
  const inHand = wieldedWeapon();
  const hung = weaponHungUp(); // every weapon on the pegs, hands empty
  const damageOf = (w) => w.damage ?? CONFIG.player.attackDamage;

  const weapons = ownedWeapons()
    .map((w) => {
      const held = w.id === inHand.id && !hung;
      const action = held
        ? `<span class="deed-tag tag-gold">in hand</span> <button data-hang>Hang up</button>`
        : `<button data-wield="${w.id}">Take up</button>`;
      return `<div class="deed ware">
        ${warePic(w)}
        <span class="deed-text"><b>${w.name}</b> — <span class="muted">${w.flavor}</span>
          <span class="muted">(${damageOf(w)} damage)</span> ${wareMoreLink(w)}</span>
        ${action}
        ${wareMore(w, true)}
      </div>`;
    })
    .join('');

  rackBody.innerHTML = `
    <div class="sheet-section">
      <div class="kv"><span>In your hand</span><span class="v">${hung ? 'nothing' : inHand.name}</span></div>
      <p class="muted">You carry one weapon; the rest hang here on their pegs. Hang up the one
        in your hand to walk around empty-handed &#8212; but you can&#8217;t swing with empty hands.</p>
    </div>
    <div class="sheet-section">
      <h2>Weapons</h2>
      ${weapons}
    </div>`;

  for (const btn of rackBody.querySelectorAll('[data-wield]')) {
    btn.addEventListener('click', () => {
      if (wieldWeapon(btn.dataset.wield)) {
        toast(`You take down ${wieldedWeapon().name}.`, '');
        shopActions.onWield();
      }
      renderRack();
    });
  }
  rackBody.querySelector('[data-hang]')?.addEventListener('click', () => {
    hangUpWeapon(true);
    toast(`You hang ${inHand.name} on its pegs.`, '');
    shopActions.onWield();
    renderRack();
  });
  bindWareToggles(rackBody, renderRack);
}

// ---------- The Chest (beside the cot) ----------

function renderChest() {
  const s = getState();
  const loaves = s.chest.loaves;
  const hale = !shopActions.isWounded();
  const loaf = CONFIG.shop.items.find((i) => i.id === 'loaf');
  chestBody.innerHTML = `
    <div class="sheet-section">
      <p class="muted">Your weapons hang on the rack by the door.</p>
    </div>
    <div class="sheet-section">
      <h2>The Larder</h2>
      <div class="deed ware${loaves ? '' : ' locked'}">
        ${warePic(loaf)}
        <div class="deed-text">
          <div class="kv"><span>Loaves</span><span class="v">${loaves} of ${larderCap()}</span></div>
          <span class="muted">${
            loaves
              ? 'A loaf heals every wound at once. Bread keeps; eat it when you’re hurt.'
              : `Empty. The peddler sells loaves at her cart, ${hourWords(CONFIG.shop.opens)} to ${hourWords(CONFIG.shop.closes)}.`
          }</span>
          ${wareMoreLink(loaf)}
        </div>
        ${wareMore(loaf, true)}
      </div>
      <div class="row right">
        <button class="primary" data-eat ${!loaves || hale ? 'disabled' : ''}
          title="${loaves && hale ? 'You aren’t hurt — bread keeps.' : ''}">Eat a loaf</button>
      </div>
    </div>`;

  bindWareToggles(chestBody, renderChest);
  chestBody.querySelector('[data-eat]').addEventListener('click', () => {
    if (shopActions.isWounded() && eatLoaf()) {
      toast('Warm bread. The aches ease.', 'gold');
      shopActions.onEat();
    }
    renderChest();
  });
}

// ---------- open/close ----------

function close() {
  if (!open) return;
  open = null;
  pickFor = null;
  picked = [];
  judgeSeq += 1; // a verdict landing after close is discarded, not applied unseen
  judgingFor = null;
  editingEpic = false;
  editingName = false;
  pendingImport = null;
  copyVow = false;
  settling.clear();
  calDay = calAdd = calOpen = calMove = calFocus = null;
  calNote = '';
  calDraft = BLANK_DRAFT();
  openWares.clear();
  resetTreasury();
  resetVow();
  overlay.classList.add('hidden');
  boardPanel.classList.add('hidden');
  tomePanel.classList.add('hidden');
  ledgerPanel.classList.add('hidden');
  treasuryPanel.classList.add('hidden');
  shopPanel.classList.add('hidden');
  guidePanel.classList.add('hidden');
  chestPanel.classList.add('hidden');
  rackPanel.classList.add('hidden');
  mapPanel.classList.add('hidden');
  vowPanel.classList.add('hidden');
  onOpenChange(false);
}

export { close as closePanel };

// which panel is open ('board', 'map', …), or null
export function openPanelId() {
  return open;
}

export function openPanel(id) {
  open = id;
  sfx.page();
  overlay.classList.remove('hidden');
  boardPanel.classList.toggle('hidden', id !== 'board');
  tomePanel.classList.toggle('hidden', id !== 'tome');
  ledgerPanel.classList.toggle('hidden', id !== 'ledger');
  treasuryPanel.classList.toggle('hidden', id !== 'treasury');
  shopPanel.classList.toggle('hidden', id !== 'shop');
  guidePanel.classList.toggle('hidden', id !== 'guide');
  chestPanel.classList.toggle('hidden', id !== 'chest');
  rackPanel.classList.toggle('hidden', id !== 'rack');
  mapPanel.classList.toggle('hidden', id !== 'map');
  vowPanel.classList.toggle('hidden', id !== 'vow');
  if (id === 'board') renderBoard();
  else if (id === 'ledger') renderLedger();
  else if (id === 'treasury') renderTreasury(treasuryBody);
  else if (id === 'shop') renderShop();
  else if (id === 'guide') renderGuide(guideBody);
  else if (id === 'chest') renderChest();
  else if (id === 'rack') renderRack();
  else if (id === 'map') renderMap(mapBody, shopActions.mapView());
  else if (id === 'vow') renderVow(vowBody);
  else renderTome();
  onOpenChange(true);
}

export function isPanelOpen() {
  return open !== null;
}

export function initPanels(openChangeCallback, shopHooks) {
  onOpenChange = openChangeCallback;
  if (shopHooks) shopActions = { ...shopActions, ...shopHooks };
  overlay = document.getElementById('panel-overlay');
  boardPanel = document.getElementById('quest-panel');
  tomePanel = document.getElementById('tome-panel');
  ledgerPanel = document.getElementById('ledger-panel');
  treasuryPanel = document.getElementById('treasury-panel');
  shopPanel = document.getElementById('shop-panel');
  guidePanel = document.getElementById('guide-panel');
  chestPanel = document.getElementById('chest-panel');
  rackPanel = document.getElementById('rack-panel');
  mapPanel = document.getElementById('map-panel');
  vowPanel = document.getElementById('vow-panel');
  boardBody = document.getElementById('quest-body');
  tomeBody = document.getElementById('tome-body');
  ledgerBody = document.getElementById('ledger-body');
  treasuryBody = document.getElementById('treasury-body');
  shopBody = document.getElementById('shop-body');
  guideBody = document.getElementById('guide-body');
  chestBody = document.getElementById('chest-body');
  rackBody = document.getElementById('rack-body');
  mapBody = document.getElementById('map-body');
  vowBody = document.getElementById('vow-body');

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) close();
  });
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) close();
  });
}
