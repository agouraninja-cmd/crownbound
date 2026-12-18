import { release } from '../proving/proving.js';
import { renderDailyJournal, calendarViews } from '../journal/dailyJournal.js';
import { isLockedDeed, protectLockedDeed, updateJournalHint } from './deedJournal.js';
import { looksHtml, bindLooks } from './looks.js';
import {
  weaponHungUp,
  hangUpWeapon,
  getState,
  save,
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
  moveDeedDay,
  repeatDeed,
  whereChips,
  deedTime,
  deedXp,
  dayRoom,
  fitsDay,
  dayFullWords,
  dayCapWords,
  lockingDeed,
  shareXp,
  deedVirtues,
  postWeekly,
  completeWeekly,
  postMonthly,
  completeMonthly,
  setEpicText,
  setEpicProgress,
  ownedWeapons,
  wieldedWeapon,
  wieldWeapon,
  eatLoaf,
  xpToNext,
  totalLevels,
  STAT_NAMES,
  heroName,
  setHeroName,
  folkMet,
  coronationOwed,
  isCrowned,
  mentorId,
  sleepAsks,
  renameDeed,
} from '../state/state.js';
import { CONFIG, MASTER_ORDER, masterWho } from '../state/config.js';
import { inWords } from '../state/paths.js';
import { voiceOf } from '../ascent/mentorTalk.js';
import { todayStr, yesterdayStr } from '../state/dates.js';
import { renderSettings, resetSettings, escTabsHtml, showSettingsTab } from './settings.js';
import { sameWords, chipLabel, calendarUrl, hourLabel, timeLabel, spanLabel, lengthLabel, WHERE_MAX } from '../state/plans.js';
import { notifyState, askNotify } from './notify.js';
import { placeIcon } from './placeIcons.js';
import { renderMap } from './map.js';
import { renderTreasury, resetTreasury } from './treasury.js';
import { renderVow, resetVow } from './vow.js';
import { renderSleep, resetSleep } from './journal.js';
import { warePicture, wareLore, hasWareLore } from './wares.js';
import { handDamage } from '../state/gear.js';
import { judgeDeed, sageEnabled, sageWillJudge } from '../ai/sage.js';
import { toast } from './toasts.js';
import { sfx } from './audio.js';

let overlay, journalPanel, journalTop, tomePanel, treasuryPanel, settingsPanel, chestPanel, rackPanel, mapPanel, journalBody, journalTabs, tomeBody, treasuryBody, settingsBody, chestBody, rackBody, mapBody;
let smithPanel, smithBody; // the smith's panel (Martia): the parchment is here, what fills it is not (hostPanel, below)
let smithView = null; // { open(), close() } — whoever draws it, once Martia's own chunk is in (src/ui/smith.js)
let open = null;
let onOpenChange = () => {};
// main.js's hooks: the shop's and the map's, and the settings' — whether Esc
// may open them now (settingsAllowed) and what returning to the game does (onResume)
let shopActions = { isWounded: () => false, onPurchase: () => {}, onEat: () => {}, onWield: () => {}, mapView: null, settingsAllowed: () => false, onResume: () => {} };
let settingsAt = -1e9; // when the settings last opened (performance.now())
// The journal (2026-12-12, the owner: "Instead of the task board in settings and in the game
// make it a journal that you open pressing e you have the sleep tracker in there also along with
// the addiction thing"): one panel of four pages — Deeds (what was the Quest Board: the calendar,
// what was left undone, the bounty, the campaign, the Epic), Daily Journal, Sleep (journal.js) and The Vow
// (vow.js). openPanel('journal', { page }); the old names 'board', 'ledger' and 'vow' open it on
// their page. Since the same evening (the owner: "Never mind just move that to settings with the
// escape button it will be labeled in one of the tabs as journal") it is no longer carried on keys
// of its own (J, or E with nothing near, are gone): it is the third tab of the Esc panel —
// Settings · Character · Journal. The journal panel is drawn full screen in the settings' place
// with the same row of tabs over its own four (showEscTab), so going from tab to tab is going from
// panel to panel, without the panels' easing in. The hovel's board and its candle, the rest card
// and the sleep question still open it straight on their page.
const JOURNAL_PAGES = [
  ['deeds', 'Deeds'],
  ['diary', 'Daily Journal'],
  ['sleep', 'Sleep'],
  ['vow', 'The Vow'],
];
const PAGE_OF = { board: 'deeds', ledger: 'sleep', vow: 'vow' };
let journalPage = 'deeds';
const onDeeds = () => open === 'journal' && journalPage === 'deeds';
// The weekly and the monthly quest are known on the board by their slot: 'weekly' or 'monthly'
// (the daily deeds are on the calendar, below, and known by their day and place in it)
let pickFor = null; // the slot whose virtues are being chosen
let picked = []; // the virtues ticked for it so far, in the order ticked
let judgingFor = null; // the slot awaiting the sage's verdict
let judgeSeq = 0; // bumped to orphan any in-flight verdict (cancel, close, dismiss)
let editingEpic = false;
let editingName = false; // the Tome's name is being rewritten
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
const slotQuest = (slot) => getState().quests[slot];

function completeSlot(slot, virtues) {
  return (slot === 'weekly' ? completeWeekly : completeMonthly)(virtues);
}

// 'Athleticism', 'Athleticism and Influence', 'Athleticism, Wisdom and Influence'
function virtueNames(keys) {
  const names = keys.map((k) => STAT_NAMES[k]);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The road to the crown: the Coronation is earned at King, not scheduled — and
// since v5 it is HELD, by his mentor at the mentor's own place, when he is ready
// (ascent/coronation.js). Between the two the crown is earned and waiting (a King
// with no mentor chooses one first: his mentor sets it on his head); once it is on
// his head, the day told is the day it was set there (arc.crowned).
export function crownText() {
  const s = getState();
  if (coronationOwed()) {
    const m = mentorId();
    return m
      ? `The crown is earned. ${masterWho(m)} waits ${voiceOf(m).waitsAt} to set it on your head.`
      : `The crown is earned. Choose a mentor among the ${inWords(MASTER_ORDER.length)} masters of the Brackenwood: your mentor will set it on your head.`; // ("five": read, never typed)
  }
  if (isCrowned()) {
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.arc.crowned);
    const d = ymd ? new Date(+ymd[1], +ymd[2] - 1, +ymd[3]) : new Date(s.coronationAt ?? NaN);
    return Number.isFinite(d.getTime()) ? `The realm has its King — crowned ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}.` : 'The realm has its King.';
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
      ? shareXp(CONFIG.rewards[slotKind(slot)].xp, picked).map((g) => `${STAT_NAMES[g.stat]} +${g.xp}`).join(' · ')
      : 'Choose at least one.';
    return `${text}
      <p class="muted">Which virtue did this deed train? Choose one — or every one it really trained, and the XP is shared among them.</p>
      <div class="stat-pick">${picks}</div>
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
// purple (and, since The Five Virtues, Mindfulness green). The Sage names the virtue as a deed is set (src/ai/sage.js, under the
// owner's cost limit); without him, or past the limit, the player names it.

const VIRTUE_ORDER = ['ath', 'int', 'wis', 'inf', 'mnd'];

// The calendar's measure (2026-12-03, the owner: "make a calendar editing option
// like Google Calendar"): a day is a column of 24 hours, a deed a box as tall as
// the time it is set for, every edge on a quarter hour. A box is dragged to move
// it and its foot is dragged to lengthen or shorten it; an empty quarter is
// clicked (or dragged down) to set a new deed there.
const QUARTER = CONFIG.quests.quarter; // minutes in a step (15)
const HOUR_PX = 56; // an hour's height on the calendar
const QPX = HOUR_PX / (60 / QUARTER); // a quarter hour's (14)
const DAY_MIN = 24 * 60;
const DEFAULT_MINS = CONFIG.rewards.daily.minutes;
const BLANK_DRAFT = (mins = DEFAULT_MINS) => ({ text: '', where: '', virtues: [], mins, also: [] });
let calDay = null; // the day shown (null = today)
let calView = 'day'; // day, week or read-only history
let calAlso = []; // the other days an open deed is to be copied onto (its editor's chips)
let calAdd = null; // the minute (from midnight) a new deed's form is set at (on calDay), or null
let calDraft = BLANK_DRAFT(); // that form's words so far, its length, and any virtue ticked
let calOpen = null; // the deed whose editor is open (the deed itself)
let calMove = null; // the open deed's time and place as they are being changed: { at, mins, where }
let calRename = null; // the deed whose name is being rewritten (a click on its title in its editor)
let calNote = ''; // a word over the open deed (a carried deed is asked its time outright)
let calFocus = null; // a minute to bring into view at the next drawing
let calSwallow = false; // a drag just ended: the click that follows it is not a click
const calJudging = new Set(); // deeds the sage is reading
const calAsked = new WeakSet(); // deeds he has been asked about this sitting (once each)

const hasTime = (q) => deedTime(q) !== null;
const shownDay = () => (calDay && calendarDays().includes(calDay) ? calDay : todayStr());
const px = (min) => (min / QUARTER) * QPX;
const snap = (min) => Math.round(min / QUARTER) * QUARTER;
const nowMinute = () => {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
};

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
// a day of the calendar as a word: Today, Tomorrow, Wed 9
const dayName = (ymd) => dayLabel(ymd, calendarDays().indexOf(ymd));
// the moment a deed set at minute `min` of `ymd` begins (for Google Calendar)
function minuteOn(ymd, min) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d, 0, min);
}
// the start first offered: the next quarter hour today, else nine in the morning
const firstStart = (ymd) => (ymd === todayStr() ? Math.min(DAY_MIN - QUARTER, Math.ceil((nowMinute() + 1) / QUARTER) * QUARTER) : 9 * 60);

// The other days of the calendar as chips, to set a deed on each picked day too
// (`attr` names the chip's data attribute; `on` the days picked).
function alsoChips(date, on, attr) {
  return calendarDays()
    .map((d, i) => {
      if (d === date) return '';
      const chosen = on.includes(d);
      return `<button class="plan-chip${chosen ? ' chosen' : ''}" aria-pressed="${chosen}" ${attr}="${d}">${dayLabel(d, i)}</button>`;
    })
    .join('');
}
const weekdayOf = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
};
// the calendar's other Monday-to-Friday days (the "Weekdays" chip)
const otherWeekdays = (date) => calendarDays().filter((d) => d !== date && weekdayOf(d) % 6 !== 0);
// the day select that moves an open deed (today and the days after it)
function dayOptions(date) {
  return calendarDays()
    .map((d, i) => `<option value="${d}"${d === date ? ' selected' : ''}>${dayLabel(d, i)}</option>`)
    .join('');
}

// The two selects every deed's time is set with: when it starts, and for how long
// (each length with what it pays: CONFIG.rewards.daily.xpPer15 a quarter hour).
function startOptions(at) {
  let out = '';
  for (let m = 0; m < DAY_MIN; m += QUARTER) out += `<option value="${m}"${m === at ? ' selected' : ''}>${timeLabel(m)}</option>`;
  return out;
}
function lengthOptions(mins) {
  let out = '';
  for (let m = QUARTER; m <= CONFIG.quests.maxMinutes; m += QUARTER) {
    out += `<option value="${m}"${m === mins ? ' selected' : ''}>${lengthLabel(m)} · ${deedXp({ mins: m })} XP</option>`;
  }
  return out;
}

// The virtue toggles: one button a virtue, its color beside its name.
function virtueToggles(keys, attr) {
  return VIRTUE_ORDER.map((k) => {
    const on = keys.includes(k);
    return `<button class="cal-vbtn v-${k}${on ? ' chosen' : ''}" ${attr}="${k}" aria-pressed="${on}">${STAT_NAMES[k]}</button>`;
  }).join('');
}

// how a daily's XP would fall among the virtues named (its XP by its length)
const shareLine = (keys, q = null) =>
  shareXp(deedXp(q), keys)
    .map((g) => `${STAT_NAMES[g.stat]} +${g.xp}`)
    .join(' · ');

// One deed's box: its time, its words, the place under them, its virtue's color
// (a second virtue as a band down its right edge) and the virtue named in small
// letters. On the day's column (`pos` given) it stands at its start, as tall as
// its length, side by side with any deed it overlaps; undone, its foot is a grip.
function deedBox(q, i, pos = null) {
  const keys = q.virtues ?? [];
  const t = deedTime(q);
  const placed = pos && t;
  const cls = [
    'cal-deed',
    keys[0] ? `v-${keys[0]}` : 'v-none',
    keys[1] ? `v2-${keys[1]}` : '',
    q.completed ? 'done' : '',
    calOpen === q ? 'open' : '',
    placed ? 'cal-ev' : '',
    placed && t.mins <= 15 ? 'tiny' : placed && t.mins <= 30 ? 'short' : '',
    placed && pos.running ? 'running' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const tag = calJudging.has(q) ? 'the sage is reading…' : keys.length ? keys.map((k) => STAT_NAMES[k]).join(' · ') : 'no virtue named';
  const where = q.where
    ? `<span class="cal-deed-where">${placeIcon(q.where)}${esc(q.where)}</span>`
    : !t && q.plan
      ? `<span class="cal-deed-where">You had said: ${esc(q.plan)}</span>`
      : '';
  const style = placed
    ? ` style="top:${px(t.at)}px;height:${Math.max(QPX, px(t.mins)) - 2}px;left:calc(${((pos.col / pos.cols) * 100).toFixed(3)}% + 2px);width:calc(${(100 / pos.cols).toFixed(3)}% - 4px)"`
    : '';
  const marks = `data-deed="${i}" data-virtue="${keys.join(' ')}"${t ? ` data-cal-hour="${Math.floor(t.at / 60)}" data-cal-at="${t.at}" data-cal-mins="${t.mins}"` : ''}`;
  const inner = `${t ? `<span class="cal-deed-time">${spanLabel(t.at, t.mins)}</span>` : ''}<span class="cal-deed-text">${esc(q.text)}</span>${where}
      <span class="cal-deed-tag">${q.completed ? 'Done · ' : ''}${tag}</span>`;
  if (q.completed) return `<div class="${cls}" ${marks}${style}>${inner}</div>`;
  const grip = placed ? '<span class="cal-grip" data-cal-grip aria-hidden="true"></span>' : '';
  return `<button class="${cls}" ${marks}${style} aria-expanded="${calOpen === q}"
      title="${placed ? 'Click to edit · drag to move · drag the bottom edge to change its length' : 'Click to give it a time'}">${inner}${grip}</button>`;
}

// An open deed: its time and place (to set or change), the virtues it trains,
// and what may be done with it — done (on its day), taken down, sent to Google.
function deedDetail(q, i, date) {
  const keys = q.virtues ?? [];
  const t = deedTime(q);
  const mv = calMove ?? { at: t ? t.at : firstStart(date), mins: t ? t.mins : DEFAULT_MINS, where: q.where ?? '' };
  const today = date === todayStr();
  const link = t
    ? `<a class="tr-quiet tr-link" data-deed-calendar href="${esc(calendarUrl(q.text, { start: minuteOn(date, t.at), minutes: t.mins, where: q.where }))}" target="_blank" rel="noopener noreferrer"
        title="Opens Google Calendar with this deed filled in — nothing is saved until you press Save there">Add to Google Calendar</a>`
    : '';
  return `<div class="cal-detail" data-deed-detail="${i}">
      <div class="cal-detail-head">${calRename === q
        ? `<span class="row cal-rename"><input type="text" class="grow" data-deed-rename-input maxlength="120" value="${esc(q.text)}" aria-label="The deed's name" />
            <button data-deed-rename-save>Rename</button><button class="tr-quiet" data-deed-rename-cancel>Cancel</button></span>`
        : `<button class="cal-detail-title" data-deed-rename title="Click to rename it">${esc(q.text)}</button>`}${t ? `<span class="cal-detail-span">${spanLabel(t.at, t.mins)}</span>` : ''}</div>
      ${calNote ? `<p class="cal-note">${calNote}</p>` : ''}
      <div class="row cal-move">
        <label class="cal-field">Day <select data-move-day aria-label="Which day">${dayOptions(date)}</select></label>
        <label class="cal-field">Starts <select data-move-start aria-label="When it starts">${startOptions(mv.at)}</select></label>
        <label class="cal-field">For <select data-move-len aria-label="How long it takes">${lengthOptions(mv.mins)}</select></label>
      </div>
      <div class="row cal-move">
        <input type="text" class="grow" data-move-where maxlength="${WHERE_MAX}" value="${esc(mv.where)}" placeholder="Where? (optional)" />
        <button data-move-save>${t ? 'Save' : 'Set the time'}</button>
      </div>
      <div class="cal-virtues"><span class="cal-label">Trains</span>${virtueToggles(keys, 'data-deed-virtue')}</div>
      <div class="plan-chips cal-also" data-deed-also><span class="plan-chips-label">Also on</span>${alsoChips(date, calAlso, 'data-deed-also-day')}
        <button class="tr-quiet tr-link" data-deed-also-week>Weekdays</button>
        ${calAlso.length ? `<button data-deed-repeat>Set it on ${calAlso.length === 1 ? 'that day' : `those ${calAlso.length} days`} too</button>` : ''}</div>
      <p class="muted cal-share" data-pick-share>${
        calJudging.has(q) ? 'The sage is reading your deed…' : keys.length ? shareLine(keys, q) : 'Name the virtue it trains — one, or each it truly trains, and the XP is shared.'
      }</p>
      <div class="row right cal-acts">
        <button class="tr-quiet" data-cal-close>Close</button>
        <button class="tr-quiet" data-strike title="Take this deed down">Take down</button>
        ${link}
        ${today ? `<button class="primary" data-complete ${keys.length ? '' : 'disabled'}>Mark Complete</button>` : '<span class="muted">Marked done on its day.</span>'}
      </div>
    </div>`;
}

// The form for a new deed: what, where, when and for how long, and — unless the
// sage will name it — which virtue.
function addForm(at) {
  const judged = sageWillJudge(calDraft.text || '·');
  const ask = judged
    ? 'The sage will name its virtue — its color here. Or name it yourself:'
    : sageEnabled()
      ? `The sage’s judgment would cost more than ${CONFIG.sage.maxCents}¢, so he is not asked. Which virtue does it train?`
      : 'Which virtue does it train? (The sage can’t be reached just now, so name it yourself.)';
  const room = dayRoom(deedsOn(shownDay()));
  const tooLong = calDraft.mins > room.left;
  const places = whereChips()
    .map((w) => {
      const on = sameWords(calDraft.where, w);
      return `<button class="plan-chip${on ? ' chosen' : ''}" aria-pressed="${on}" data-cal-place="${esc(w)}">${placeIcon(w)}${esc(chipLabel(w))}</button>`;
    })
    .join('');
  return `<div class="cal-form" data-cal-form>
      <input type="text" data-cal-text maxlength="120" value="${esc(calDraft.text)}" placeholder="What will you do at ${timeLabel(at)}?" />
      <div class="row cal-move">
        <label class="cal-field">Starts <select data-cal-start aria-label="When it starts">${startOptions(at)}</select></label>
        <label class="cal-field">For <select data-cal-len aria-label="How long it takes">${lengthOptions(calDraft.mins)}</select></label>
      </div>
      <input type="text" data-cal-where maxlength="${WHERE_MAX}" value="${esc(calDraft.where)}" placeholder="Where? (optional) — it is written under the deed" />
      <div class="plan-chips" data-cal-places><span class="plan-chips-label">Where</span>${places}</div>
      <div class="plan-chips cal-also" data-cal-also><span class="plan-chips-label">Also on</span>${alsoChips(shownDay(), calDraft.also, 'data-cal-also-day')}<button class="tr-quiet tr-link" data-cal-also-week>Weekdays</button></div>
      <p class="muted cal-ask">${ask}</p>
      <div class="cal-virtues">${virtueToggles(calDraft.virtues, 'data-cal-pick')}</div>
      ${tooLong ? `<p class="muted" data-day-full>${dayFullWords(room.left, { today: shownDay() === todayStr(), name: dayName(shownDay()) })}</p>` : ''}
      <div class="row right">
        <button class="tr-quiet" data-cal-cancel>Cancel</button>
        <button class="primary" data-cal-set ${(judged || calDraft.virtues.length) && !tooLong ? '' : 'disabled'}>Set ${spanLabel(at, calDraft.mins)}${calDraft.also.length ? ` · ${calDraft.also.length + 1} days` : ''}</button>
      </div>
    </div>`;
}

// Ask the sage, once a sitting, to name a deed's virtue. His verdict colors it;
// a silence leaves it for the player. A choice made meanwhile wins.
function askSage(date, q) {
  if (calJudging.has(q) || calAsked.has(q)) return;
  calAsked.add(q);
  calJudging.add(q);
  judgeDeed(q.text).then(({ virtues, tooDear }) => {
    if (!calJudging.has(q)) return; // named by hand, or taken down, while he read
    calJudging.delete(q);
    if (virtues) {
      nameDeedVirtues(date, q, virtues);
      toast(`The sage names it ${virtueNames(virtues)}.`, '');
    } else
      toast(
        tooDear
          ? `The sage’s judgment would cost more than ${CONFIG.sage.maxCents}¢. Name its virtue yourself.`
          : 'The sage is silent. Name its virtue yourself.',
        'grim'
      );
    if (onDeeds()) renderBoard();
  });
}

// Deeds that overlap stand side by side: each is given a column of its cluster
// (a run of deeds each overlapping the next) and the cluster's count of columns.
function layoutDay(list) {
  const timed = list
    .map((q, i) => ({ q, i, t: deedTime(q) }))
    .filter((e) => e.t)
    .sort((a, b) => a.t.at - b.t.at || b.t.mins - a.t.mins);
  const pos = new Map();
  let cluster = [];
  let ends = []; // each column's end, in the cluster at hand
  let clusterEnd = -1;
  const close = () => {
    for (const e of cluster) pos.get(e.q).cols = ends.length;
    cluster = [];
    ends = [];
  };
  for (const e of timed) {
    if (e.t.at >= clusterEnd) close();
    let col = ends.findIndex((end) => end <= e.t.at);
    if (col < 0) col = ends.push(0) - 1;
    ends[col] = e.t.at + e.t.mins;
    clusterEnd = Math.max(clusterEnd, ends[col]);
    pos.set(e.q, { col, cols: 1 });
    cluster.push(e);
  }
  close();
  return pos;
}

// The reminders' line on the calendar: what the lock does, and the device's
// notifications (a click is the only way a page may ask for them).
function remindLine() {
  const n = notifyState();
  const ask =
    n === 'default'
      ? ' <button class="tr-quiet tr-link" data-notify-ask>Remind me on this device</button>'
      : n === 'granted'
        ? ' Reminders are on for this device.'
        : n === 'denied'
          ? ' (This browser has notifications blocked for the game — allow them in its site settings to be reminded.)'
          : '';
  return `<p class="muted cal-remind">A reminder comes ${CONFIG.lock.ahead} minutes before a deed and as it starts; while its time runs the game is locked until you mark it done — except at Highstrand University.${ask}</p>`;
}

// The week at a glance: the seven days side by side, each day's deeds in the
// order of their hours, colored by virtue. A deed clicked opens on its own day;
// "+ Add" opens that day to set one.
function weekGrid() {
  const today = todayStr();
  const cols = calendarDays()
    .map((d, i) => {
      const list = deedsOn(d);
      const items = list
        .map((q, k) => ({ q, k, t: deedTime(q) }))
        .sort((a, b) => (a.t ? a.t.at : -1) - (b.t ? b.t.at : -1))
        .map(({ q, k, t }) => {
          const keys = q.virtues ?? [];
          const cls = ['cal-wk-deed', keys[0] ? `v-${keys[0]}` : 'v-none', keys[1] ? `v2-${keys[1]}` : '', q.completed ? 'done' : ''].filter(Boolean).join(' ');
          return `<button class="${cls}" data-wk-day="${d}" data-wk-deed="${k}" title="${esc(q.text)}${q.where ? ` — ${esc(q.where)}` : ''}">
              <span class="cal-wk-time">${t ? spanLabel(t.at, t.mins) : 'no time yet'}</span><span class="cal-wk-text">${esc(q.text)}</span></button>`;
        })
        .join('');
      const room = dayRoom(list);
      const name = dayLabel(d, i);
      const left = room.left <= 0
        ? `<p class="muted cal-wk-none" data-day-left>${dayFullWords(0, { today: d === today, name })}</p>`
        : `<p class="muted cal-wk-none" data-day-left>${lengthLabel(room.left)} left</p>`;
      const add = room.left < QUARTER ? '' : `<button class="tr-quiet cal-wk-add" data-wk-add="${d}">+ Add</button>`;
      return `<div class="cal-wk-col${d === today ? ' today' : ''}" data-wk-col="${d}">
          <div class="cal-wk-head">${name}<span class="cal-wk-date">${dayTitle(d).split(', ')[1]}</span></div>
          <div class="cal-wk-list">${items || '<p class="muted cal-wk-none">Nothing set</p>'}</div>
          ${left}
          ${add}
        </div>`;
    })
    .join('');
  return `<div class="cal-week" data-cal-week>${cols}</div>`;
}

// The Daily Quests block: a strip of days, the colors' key, the editor (a new
// deed's form or an open deed), the deeds with no time yet, and the day's column.
function calendarBlock(sub) {
  const date = shownDay();
  const today = todayStr();
  const days = calendarDays();
  const list = deedsOn(date);
  if (calOpen && !list.includes(calOpen)) calOpen = calMove = null;
  // any deed with no virtue yet goes to the sage, if he may be asked
  for (const q of list) if (!q.completed && !q.virtues?.length && sageWillJudge(q.text)) askSage(date, q);
  const strip = days
    .map((d, i) => {
      const n = deedsOn(d).length;
      return `<button class="cal-day${d === date ? ' chosen' : ''}" data-cal-day="${d}" aria-pressed="${d === date}">${dayLabel(d, i)}${n ? `<span class="cal-count">${n}</span>` : ''}</button>`;
    })
    .join('');
  const legend = VIRTUE_ORDER.map((k) => `<span class="v-${k}">${STAT_NAMES[k]}</span>`).join('');
  const views = calendarViews(calView);
  if (calView === 'week')
    return `
    <div class="quest-block cal-block" data-kind="daily" data-cal="${date}" data-cal-mode="week">
      <h2>${QUEST_TITLES.daily} <span class="sub">${sub}</span></h2>
      <div class="cal-head">${views}<span class="cal-dayname">The week ahead</span><span class="cal-legend">${legend}</span></div>
      <p class="muted">Plan the whole week: click a day’s “+ Add” to set a deed on it, or a deed to open it. A deed can be set on several days at once (“Also on”), and moved to another day from its box.</p>
      ${weekGrid()}
      ${remindLine()}
    </div>`;
  const openIndex = calOpen ? list.indexOf(calOpen) : -1;
  const editor = calAdd !== null ? addForm(calAdd) : openIndex >= 0 ? deedDetail(calOpen, openIndex, date) : '';
  const loose = list.some((q) => !hasTime(q))
    ? `<div class="cal-tray" data-cal-tray><span class="cal-label">Not yet given a time</span>${list
        .map((q, i) => (hasTime(q) ? '' : deedBox(q, i)))
        .join('')}</div>`
    : '';
  // the day's column
  const nowMin = nowMinute();
  const isToday = date === today;
  const running = isToday ? lockingDeed()?.deed : null;
  const pos = layoutDay(list);
  let lines = '';
  for (let h = 0; h < 24; h++) lines += `<div class="cal-hourline" data-cal-line="${h}" style="top:${h * HOUR_PX}px"><span class="cal-time">${hourLabel(h)}</span></div>`;
  let quarters = '';
  for (let m = 0; m < DAY_MIN; m += QUARTER) {
    const top = m % 60 === 0;
    quarters += `<button class="cal-q" data-cal-q="${m}"${top ? ` data-cal-add="${m / 60}"` : ''} tabindex="${top ? 0 : -1}" style="top:${px(m)}px;height:${QPX}px"
      aria-label="Set a deed at ${timeLabel(m)}"><span>+ ${timeLabel(m)}</span></button>`;
  }
  const boxes = list.map((q, i) => (pos.has(q) ? deedBox(q, i, { ...pos.get(q), running: q === running }) : '')).join('');
  const done = isToday && list.some((q) => q.completed);
  const room = dayRoom(list);
  const budget = room.left <= 0
    ? dayFullWords(0, { today: isToday, name: dayName(date) })
    : `${lengthLabel(room.left)} left of ${dayCapWords()}`;
  return `
    <div class="quest-block cal-block" data-kind="daily" data-cal="${date}">
      <h2>${QUEST_TITLES.daily} <span class="sub">${sub}</span></h2>
      <div class="cal-days" data-cal-days>${strip}</div>
      <div class="cal-head">${views}<span class="cal-dayname">${dayTitle(date)}</span><span class="cal-dayleft" data-day-left>${budget}</span><span class="cal-legend">${legend}</span></div>
      ${list.length ? '' : `<p class="muted">${isToday ? 'What real deeds will you do today? Click a time — or drag down over the hours it takes — and set one.' : 'Nothing set for this day yet. Click a time and set a deed.'}</p>`}
      ${editor}
      ${loose}
      <div class="cal-hours" data-cal-hours data-day="${date}">
        <div class="cal-grid" style="height:${24 * HOUR_PX}px">
          ${lines}
          <div class="cal-lane" data-cal-lane>
            ${isToday ? `<div class="cal-past" style="height:${px(nowMin)}px"></div>` : ''}
            ${quarters}
            <div class="cal-ghost hidden" data-cal-ghost></div>
            ${boxes}
            ${isToday ? `<div class="cal-now" style="top:${px(nowMin)}px"></div>` : ''}
          </div>
        </div>
      </div>
      ${done ? `<p class="muted">${QUEST_DONE_LINES.daily}</p>` : ''}
      ${remindLine()}
    </div>`;
}

// The minute under a pointer on the day's column, on a quarter's edge (`edge`
// rounds; else the quarter it is in), kept within the day.
function minuteAt(lane, clientY, edge = false) {
  const y = clientY - lane.getBoundingClientRect().top;
  const q = edge ? Math.round(y / QPX) : Math.floor(y / QPX);
  return Math.max(0, Math.min(DAY_MIN, q * QUARTER));
}

// A drag on the day's column: `move(dy, e)` as the pointer goes, `end(dragged)`
// when it is let go. A press that never travels 4 pixels is a click, not a drag.
function dragFrom(e, { move, end }) {
  const y0 = e.clientY;
  let dragged = false;
  const onMove = (ev) => {
    if (!dragged && Math.abs(ev.clientY - y0) < 4) return;
    dragged = true;
    ev.preventDefault();
    move(ev.clientY - y0, ev);
  };
  const onUp = (ev) => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    if (dragged) {
      calSwallow = true; // the click this press ends in is not a click
      setTimeout(() => (calSwallow = false), 0);
    }
    end(dragged && ev.type === 'pointerup');
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

function bindCalendar() {
  const block = journalBody.querySelector('[data-cal]');
  if (!block) return;
  const date = block.dataset.cal;
  const list = deedsOn(date);
  const typing = (input, onEnter) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') onEnter();
      if (e.key !== 'Escape') e.stopPropagation(); // typing must not move the player (Esc still shuts the journal)
    });
  };
  const quiet = (sel) => sel?.addEventListener('keydown', (e) => e.key !== 'Escape' && e.stopPropagation());
  const openForm = (at, mins = DEFAULT_MINS) => {
    calAdd = Math.max(0, Math.min(DAY_MIN - QUARTER, at));
    calOpen = calMove = null;
    calNote = '';
    calDraft = BLANK_DRAFT(mins);
    calFocus = calAdd;
    renderBoard();
    journalBody.querySelector('[data-cal-text]')?.focus();
  };
  const showDay = (d) => {
    calView = 'day';
    calDay = d;
    calAdd = calOpen = calMove = null;
    calAlso = [];
    calNote = '';
    calDraft = BLANK_DRAFT();
  };
  for (const btn of block.querySelectorAll('[data-cal-view]')) {
    btn.addEventListener('click', () => {
      calView = btn.dataset.calView;
      calAdd = calOpen = calMove = null;
      calAlso = [];
      calNote = '';
      renderBoard();
    });
  }
  block.querySelector('[data-notify-ask]')?.addEventListener('click', async () => {
    const got = await askNotify();
    toast(got === 'granted' ? 'Reminders are on — this device will tell you when a deed’s time comes, while the game is open.' : 'No reminders on this device — the game will still remind you while it is open.', got === 'granted' ? 'gold' : '');
    if (onDeeds()) renderBoard();
  });
  // the week at a glance: a deed opens on its day, "+ Add" sets one there
  if (block.dataset.calMode === 'week') {
    for (const btn of block.querySelectorAll('[data-wk-deed]')) {
      btn.addEventListener('click', () => {
        const d = btn.dataset.wkDay;
        showDay(d);
        calOpen = deedsOn(d)[Number(btn.dataset.wkDeed)] ?? null;
        if (calOpen && hasTime(calOpen)) calFocus = deedTime(calOpen).at;
        renderBoard();
      });
    }
    for (const btn of block.querySelectorAll('[data-wk-add]')) {
      btn.addEventListener('click', () => {
        const d = btn.dataset.wkAdd;
        showDay(d);
        openForm(firstStart(d));
      });
    }
    return;
  }
  for (const btn of block.querySelectorAll('[data-cal-day]')) {
    btn.addEventListener('click', () => {
      calDay = btn.dataset.calDay;
      calAlso = [];
      calAdd = calOpen = calMove = null;
      calNote = '';
      calDraft = BLANK_DRAFT();
      renderBoard();
    });
  }

  // the day's column: a quarter clicked sets a deed there (an hour long); one
  // dragged down over the time it takes sets it for that long
  const lane = block.querySelector('[data-cal-lane]');
  const ghost = block.querySelector('[data-cal-ghost]');
  for (const q of block.querySelectorAll('[data-cal-q]')) {
    q.addEventListener('click', () => {
      if (calSwallow) return;
      openForm(Number(q.dataset.calQ));
    });
    q.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const from = Number(q.dataset.calQ);
      let mins = QUARTER;
      dragFrom(e, {
        move: (dy, ev) => {
          const to = Math.max(from + QUARTER, minuteAt(lane, ev.clientY, true));
          mins = Math.min(CONFIG.quests.maxMinutes, to - from);
          ghost.classList.remove('hidden');
          ghost.style.top = `${px(from)}px`;
          ghost.style.height = `${px(mins) - 2}px`;
          ghost.textContent = spanLabel(from, mins);
        },
        end: (dragged) => {
          ghost.classList.add('hidden');
          if (dragged) openForm(from, mins);
        },
      });
    });
  }

  // a deed's box opens (and shuts) its editor; on the column it is dragged to
  // move it, and its foot dragged to change its length
  for (const box of block.querySelectorAll('button[data-deed]')) {
    const i = Number(box.dataset.deed);
    const q = list[i];
    box.addEventListener('click', () => {
      if (calSwallow) return;
      calOpen = calOpen === q ? null : q;
      calMove = null;
      calAlso = [];
      calNote = '';
      calAdd = null;
      if (calOpen && hasTime(q)) calFocus = deedTime(q).at;
      renderBoard();
    });
    if (!box.classList.contains('cal-ev')) continue;
    const t = deedTime(q);
    const label = box.querySelector('.cal-deed-time');
    box.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || isLockedDeed(q)) return;
      const resizing = !!e.target.closest('[data-cal-grip]');
      let at = t.at;
      let mins = t.mins;
      dragFrom(e, {
        move: (dy) => {
          const steps = Math.round(dy / QPX) * QUARTER;
          if (resizing) {
            mins = Math.max(QUARTER, Math.min(CONFIG.quests.maxMinutes, DAY_MIN - t.at, t.mins + steps));
            box.style.height = `${Math.max(QPX, px(mins)) - 2}px`;
          } else {
            at = Math.max(0, Math.min(DAY_MIN - t.mins, snap(t.at + steps)));
            box.style.top = `${px(at)}px`;
          }
          box.classList.add('dragging');
          if (label) label.textContent = spanLabel(at, mins);
        },
        end: (dragged) => {
          box.classList.remove('dragging');
          if (!dragged || (at === t.at && mins === t.mins)) {
            if (dragged) renderBoard();
            return;
          }
          if (!scheduleDeed(date, i, resizing ? { at: t.at, mins } : { at, mins: t.mins })) {
            toast(dayFullWords(dayRoom(deedsOn(date)).left, { today: date === todayStr(), name: dayName(date) }), 'grim');
            renderBoard();
            return;
          }
          sfx.page();
          calFocus = null;
          if (calOpen === q) calMove = null;
          renderBoard();
        },
      });
    });
  }

  // the form for a new deed
  const text = block.querySelector('[data-cal-text]');
  if (text) {
    const where = block.querySelector('[data-cal-where]');
    const start = block.querySelector('[data-cal-start]');
    const len = block.querySelector('[data-cal-len]');
    quiet(start);
    quiet(len);
    start.addEventListener('change', () => {
      calAdd = Number(start.value);
      calFocus = calAdd;
      renderBoard();
    });
    len.addEventListener('change', () => {
      calDraft.mins = Number(len.value);
      renderBoard();
    });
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
      const q = postDaily(words, { date, at: Number(start.value), mins: Number(len.value), where: where.value, virtues: calDraft.virtues });
      if (!q) {
        const roomNow = dayRoom(deedsOn(date));
        toast(dayFullWords(roomNow.left, { today: date === todayStr(), name: dayName(date) }), 'grim');
        return;
      }
      sfx.page();
      const also = calDraft.also.length ? repeatDeed(date, q, calDraft.also) : null;
      toast(`Set for ${spanLabel(q.at, q.mins)}${q.where ? `, ${q.where}` : ''}${also?.set.length ? ` — and on ${also.set.length} more day${also.set.length > 1 ? 's' : ''}` : ''}.`, 'gold');
      if (also?.skipped.length) toast(`Not set on ${also.skipped.map(dayName).join(', ')} — that day already has it.`, 'grim');
      for (const d of also?.full ?? []) toast(dayFullWords(dayRoom(deedsOn(d)).left, { today: d === todayStr(), name: dayName(d) }), 'grim');
      calFocus = q.at;
      calAdd = null;
      calDraft = BLANK_DRAFT();
      if (ask) askSage(date, q);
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
    for (const chip of block.querySelectorAll('[data-cal-also-day]')) {
      chip.addEventListener('click', () => {
        const d = chip.dataset.calAlsoDay;
        calDraft.also = calDraft.also.includes(d) ? calDraft.also.filter((x) => x !== d) : [...calDraft.also, d];
        renderBoard();
      });
    }
    block.querySelector('[data-cal-also-week]')?.addEventListener('click', () => {
      const wk = otherWeekdays(date);
      calDraft.also = wk.every((d) => calDraft.also.includes(d)) ? calDraft.also.filter((d) => !wk.includes(d)) : [...new Set([...calDraft.also, ...wk])];
      renderBoard();
    });
    for (const btn of block.querySelectorAll('[data-cal-pick]')) {
      btn.addEventListener('click', () => {
        const k = btn.dataset.calPick;
        calDraft.virtues = calDraft.virtues.includes(k) ? calDraft.virtues.filter((x) => x !== k) : [...calDraft.virtues, k];
        renderBoard();
      });
    }
  }

  // an open deed's editor
  const detail = block.querySelector('[data-deed-detail]');
  if (!detail) return;
  const i = Number(detail.dataset.deedDetail);
  const q = list[i];
  protectLockedDeed(detail, q);
  const startSel = detail.querySelector('[data-move-start]');
  const lenSel = detail.querySelector('[data-move-len]');
  const whereIn = detail.querySelector('[data-move-where]');
  const renameBtn = detail.querySelector('[data-deed-rename]');
  renameBtn?.addEventListener('click', () => {
    calRename = q;
    renderBoard();
    const box = journalBody.querySelector('[data-deed-rename-input]');
    box?.focus();
    box?.select();
  });
  const renameIn = detail.querySelector('[data-deed-rename-input]');
  if (renameIn) {
    const keep = () => {
      if (!renameIn.value.trim()) {
        toast('A deed needs a name.', 'grim');
        return;
      }
      renameDeed(date, i, renameIn.value);
      calRename = null;
      renderBoard();
    };
    renameIn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') keep();
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        calRename = null;
        renderBoard();
        return;
      }
      e.stopPropagation();
    });
    detail.querySelector('[data-deed-rename-save]').addEventListener('click', keep);
    detail.querySelector('[data-deed-rename-cancel]').addEventListener('click', () => {
      calRename = null;
      renderBoard();
    });
  }
  const keepMove = () => (calMove = { at: Number(startSel.value), mins: Number(lenSel.value), where: whereIn.value });
  for (const sel of [startSel, lenSel]) {
    sel.addEventListener('change', keepMove);
    quiet(sel);
  }
  whereIn.addEventListener('input', keepMove);
    const move = () => {
    keepMove();
    if (!scheduleDeed(date, i, calMove)) {
      toast(dayFullWords(dayRoom(deedsOn(date)).left, { today: date === todayStr(), name: dayName(date) }), 'grim');
      renderBoard();
      return;
    }
    toast(`Set for ${spanLabel(q.at, q.mins)}${q.where ? `, ${q.where}` : ''}. When the time comes, go.`, 'gold');
    calFocus = q.at;
    calOpen = calMove = null;
    calNote = '';
    renderBoard();
  };
  typing(whereIn, move);
  detail.querySelector('[data-move-save]').addEventListener('click', move);
  const daySel = detail.querySelector('[data-move-day]');
  quiet(daySel);
  daySel.addEventListener('change', () => {
    const to = daySel.value;
    if (to === date) return;
    const moved = moveDeedDay(date, i, to);
    if (!moved) {
      toast(dayFullWords(dayRoom(deedsOn(to)).left, { today: to === todayStr(), name: dayName(to) }), 'grim');
      renderBoard();
      return;
    }
    sfx.page();
    toast(`Moved to ${dayName(to)}${hasTime(moved) ? `, ${spanLabel(deedTime(moved).at, deedTime(moved).mins)}` : ''}.`, 'gold');
    calDay = to;
    calOpen = moved;
    calMove = null;
    calAlso = [];
    calNote = '';
    renderBoard();
  });
  for (const chip of detail.querySelectorAll('[data-deed-also-day]')) {
    chip.addEventListener('click', () => {
      const d = chip.dataset.deedAlsoDay;
      calAlso = calAlso.includes(d) ? calAlso.filter((x) => x !== d) : [...calAlso, d];
      renderBoard();
    });
  }
  detail.querySelector('[data-deed-also-week]').addEventListener('click', () => {
    const wk = otherWeekdays(date);
    calAlso = wk.every((d) => calAlso.includes(d)) ? calAlso.filter((d) => !wk.includes(d)) : [...new Set([...calAlso, ...wk])];
    renderBoard();
  });
  detail.querySelector('[data-deed-repeat]')?.addEventListener('click', () => {
    const res = repeatDeed(date, i, calAlso);
    if (res.set.length) {
      sfx.page();
      toast(`Set on ${res.set.map(dayName).join(', ')} too.`, 'gold');
    }
    if (res.skipped.length) toast(`Not set on ${res.skipped.map(dayName).join(', ')} — that day already has it.`, 'grim');
    for (const d of res.full ?? []) toast(dayFullWords(dayRoom(deedsOn(d)).left, { today: d === todayStr(), name: dayName(d) }), 'grim');
    calAlso = [];
    renderBoard();
  });
  detail.querySelector('[data-cal-close]').addEventListener('click', () => {
    calOpen = calMove = null;
    calNote = '';
    renderBoard();
  });
  for (const btn of detail.querySelectorAll('[data-deed-virtue]')) {
    btn.addEventListener('click', () => {
      const k = btn.dataset.deedVirtue;
      const keys = q.virtues ?? [];
      calJudging.delete(q); // his own choice wins over a verdict on its way
      nameDeedVirtues(date, i, keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k]);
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

// After a drawing: the column keeps its scroll, or is brought round to the
// minute that matters — a deed just set, the open deed's, the form's, now.
function settleCalendarScroll(prev) {
  const box = journalBody.querySelector('[data-cal-hours]');
  if (!box) return;
  const want = calFocus ?? (calOpen && hasTime(calOpen) ? deedTime(calOpen).at : calAdd);
  calFocus = null;
  const sameDay = prev && prev.day === box.dataset.day;
  if (want !== null && want !== undefined) {
    const y = px(want);
    if (sameDay && y >= prev.top && y + HOUR_PX <= prev.top + box.clientHeight) box.scrollTop = prev.top; // already in sight: leave the view be
    else box.scrollTop = Math.max(0, y - 34);
    return;
  }
  if (sameDay) {
    box.scrollTop = prev.top;
    return;
  }
  // a fresh look at a day: today from the hour now, another day from its first deed (or the morning)
  const starts = deedsOn(box.dataset.day)
    .map(deedTime)
    .filter(Boolean)
    .map((t) => t.at);
  const from = box.dataset.day === todayStr() ? Math.max(0, nowMinute() - 60) : starts.length ? Math.min(...starts) : 8 * 60;
  box.scrollTop = Math.max(0, px(from) - 4);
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
  const room = dayRoom(dailyDeeds());
  const carryFits = fitsDay(dailyDeeds(), CONFIG.rewards.daily.minutes);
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
            <button class="primary" data-shrink-post ${carryFits ? '' : 'disabled'}>Post the smaller deed</button>
          </div>
          <div class="row right"><button class="tr-quiet" data-shrink-cancel>Never mind</button></div>`
        : `<div class="row right undone-acts">
            <button class="tr-quiet" data-let>Let it go</button>
            <button data-shrink ${carryFits ? '' : 'disabled'} class="${u.days >= 2 ? 'primary' : ''}">Make it smaller</button>
            <button data-carry ${carryFits ? '' : 'disabled'} class="${u.days >= 2 ? '' : 'primary'}">Carry to today</button>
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
      ${carryFits ? `<p class="muted" data-day-left>${lengthLabel(room.left)} left today.</p>` : `<p class="muted" data-day-full>${dayFullWords(room.left, { today: true })}</p>`}
      <div class="undone-list">${rows}</div>
      ${pattern}
    </div>`;
}

function bindUnfinished() {
  for (const el of journalBody.querySelectorAll('[data-undone]')) {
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
        toast(fate === 'shrink' && (!String(text ?? '').trim() || String(text).trim() === u.text) ? 'Write it smaller than it was.' : dayFullWords(dayRoom(dailyDeeds()).left, { today: true }), 'grim');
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
        fate === 'carry' ? 'Carried to today.' : fate === 'shrink' ? 'A smaller deed is posted. Start there.' : 'Let go. No harm done — choose what matters today.',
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
  if (calView === 'history') {
    return renderDailyJournal(journalBody, {
      state: getState(), today: todayStr(), history: true, spanLabel,
      openEntry: day => showJournalPage('diary', day),
      switchView(view) {
        if (view === 'history') return;
        calView = view;
        calDay = null;
        renderBoard();
      },
    });
  }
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

  const hoursBox = journalBody.querySelector('[data-cal-hours]');
  const prevScroll = hoursBox ? { day: hoursBox.dataset.day, top: hoursBox.scrollTop } : null;
  journalBody.innerHTML = `
    ${unfinishedBlock()}
    ${calendarBlock(`+${r.daily.xpPer15} XP each 15 minutes · +${r.daily.coins} coins each · the first refills stamina`)}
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
  const xp = res.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(' · ');
  toast(`${xp} · +${res.coins} coins`, 'gold');
  sfx.questDone();
  for (const g of res.gains) {
    for (const lvl of g.levelUps) {
      toast(`${STAT_NAMES[g.stat]} rises to level ${lvl}!`, 'gold');
      sfx.levelUp();
    }
  }
}

// the manual picker, begun afresh for a slot
function openPicker(slot) {
  pickFor = slot;
  picked = [];
}

function bindBoard() {
  bindUnfinished();
  bindCalendar();
  // posting: one box per kind (the daily's adds another deed to today's list)
  for (const block of journalBody.querySelectorAll('.quest-block[data-kind]')) {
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
  for (const el of journalBody.querySelectorAll('[data-slot]')) {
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
      judgeDeed(slotQuest(slot).text).then(({ virtues, tooDear }) => {
        if (seq !== judgeSeq || judgingFor !== slot) return; // cancelled, closed, or superseded
        judgingFor = null;
        if (virtues) {
          const res = completeSlot(slot, virtues);
          if (res) {
            toast(`The sage judges this deed ${virtueNames(virtues)}.`, '');
            rewardToast(res);
          }
        } else {
          toast(
            tooDear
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
        renderBoard();
      });
    }
    el.querySelector('[data-pick-done]')?.addEventListener('click', () => {
      if (!picked.length) return;
      const res = completeSlot(slot, picked);
      pickFor = null;
      picked = [];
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

  const epicInput = journalBody.querySelector('[data-epic-input]');
  if (epicInput) {
    epicInput.addEventListener('keydown', (e) => e.stopPropagation());
    journalBody.querySelector('[data-epic-save]').addEventListener('click', () => {
      if (!epicInput.value.trim()) return;
      setEpicText(epicInput.value);
      editingEpic = false;
      toast('The Epic Quest is inscribed.', 'gold');
      renderBoard();
    });
  }
  journalBody.querySelector('[data-epic-edit]')?.addEventListener('click', () => {
    editingEpic = true;
    renderBoard();
  });
  journalBody.querySelector('[data-epic-update]')?.addEventListener('click', () => {
    const v = Number(journalBody.querySelector('[data-epic-pct]').value);
    setEpicProgress(v);
    toast(`The great work stands at ${getState().quests.epic.progressPct}%.`, 'gold');
    renderBoard();
  });
  journalBody.querySelector('[data-epic-pct]')?.addEventListener('keydown', (e) => e.stopPropagation());
}

// ---------- Character Sheet (the Tome) ----------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function deedDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ’${String(y).slice(2)}`;
}

function deedRows(history) {
  if (!history.length) return `<p class="muted">No deeds written yet. Your journal is waiting.</p>`;
  return [...history]
    .reverse()
    .map((h) => {
      const tag =
        h.type === 'epic'
          ? `the great work · ${h.progressPct}%`
          : `${deedVirtues(h).map((k) => STAT_NAMES[k]).join(' + ') || '—'} · ${h.type}`;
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
    return `<p class="muted" data-pattern>No deeds yet to read a pattern from. Set them in your journal — in a few days this will show you where your days go and where they slip.</p>`;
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
    rows.push(`<p class="muted" data-pattern-why>When a deed goes undone, say why in your journal — this will show you what stops you most often.</p>`);
  }
  return `<div data-pattern>${rows.join('')}</div>`;
}

function renderTome() {
  const s = getState();

  const ladder = CONFIG.ranks
    .map(
      (r) => `<span class="rank-chip${r.title === s.rank ? ' current' : ''}">${r.title}</span>`
    )
    .join('');

  const statRows = Object.entries(STAT_NAMES)
    .map(([k, name]) => {
      const st = s.stats[k];
      const next = xpToNext(k);
      return `
        <div class="stat-row">
          <span>${name}</span><span class="lvl">Lv ${st.level}</span>
          <div class="xpbar" title="${st.xp} / ${next} XP"><div style="width:${(st.xp / next) * 100}%"></div></div>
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
    <div class="sheet-section" data-tome-looks>
      <h2>Your Look <span class="sub">height and age</span></h2>
      ${looksHtml()}
    </div>
    <div class="sheet-section">
      <p class="countdown"><span class="big">${crownText()}</span></p>
    </div>
    <div class="sheet-section">
      <h2>Virtues</h2>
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
      <div class="kv"><span>Streak</span><span class="v">${s.streak.current} day${s.streak.current === 1 ? '' : 's'} (best ${s.streak.best})</span></div>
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
                : 'The chronicler can’t be reached just now. Once he can, he will write about each week after it ends.'
            }</p>`
      }
    </div>
    <div class="sheet-section">
      <p class="muted tome-foot">Camera speed, save backups and the test world are in the settings — press Esc.</p>
    </div>`;

  bindLooks(tomeBody.querySelector('[data-tome-looks]'));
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
  for (const inp of tomeBody.querySelectorAll('input')) {
    inp.addEventListener('keydown', (e) => e.stopPropagation());
  }
}

// ---------- The Sleep Ledger ----------

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];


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

// ---------- The Weapon Rack (by the door) ----------
// Every weapon not in hand hangs here, the stick among them; the hand holds
// one, or none while all of them are on their pegs.

function renderRack() {
  const inHand = wieldedWeapon();
  const hung = weaponHungUp(); // every weapon on the pegs, hands empty
  // the damage each would deal in hand, the smith's work on it counted (src/state/gear.js; with no gear the very
  // number it was), to one decimal as the Character page shows it
  const damageOf = (w) => {
    const d = handDamage(getState(), w);
    return Number.isInteger(d) ? d : Number(d.toFixed(1));
  };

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
          <div class="kv"><span>Loaves</span><span class="v">${loaves} of ${CONFIG.chest.larderCap}</span></div>
          <span class="muted">${
            loaves
              ? 'A loaf heals every wound at once. Bread keeps; eat it when you’re hurt.'
              : 'Empty.'
          }</span>
          ${wareMoreLink(loaf)}
        </div>
        ${wareMore(loaf, true)}
      </div>
      <div class="row right">
        <button class="primary" data-eat ${!loaves || hale ? 'disabled' : ''}
          title="${loaves && hale ? 'You aren’t hurt — bread keeps.' : ''}">Eat a loaf</button>
      </div>
    </div>
    <div data-inventions></div>`;

  // Load the square's catalogue and its pictures only for an owner opening this chest.
  const goods = s.martia?.contest;
  if (goods && Object.keys(goods).some(id => id !== 'songbird')) {
    const place = chestBody.querySelector('[data-inventions]');
    import('./inventions.js').then(({ showInventions }) => {
      if (place.isConnected) showInventions(place, goods, sfx);
    }).catch(() => { place.textContent = 'Couldn’t unpack your inventions. Open the chest again to retry.'; });
  }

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

// what a journal page holds while it is shown (a form half filled, a deed open), let go
// as he turns to another page or shuts the journal
function resetPages() {
  if (calView === 'history') calView = 'day';
  pickFor = null;
  picked = [];
  judgeSeq += 1; // a verdict landing after close is discarded, not applied unseen
  judgingFor = null;
  editingEpic = false;
  editingName = false;
  settling.clear();
  calDay = calAdd = calOpen = calMove = calFocus = null;
  calNote = '';
  calDraft = BLANK_DRAFT();
  resetVow();
  resetSleep();
}

function close() {
  if (!open) return;
  resetPages();
  openWares.clear();
  resetTreasury();
  const was = open; // (the smith's panel is told it is shut: below)
  open = null;
  document.getElementById('game-menu')?.classList.add('hidden');
  resetSettings();
  settingsPanel.classList.remove('tab-switch');
  journalPanel.classList.remove('tab-switch');
  overlay.classList.add('hidden');
  journalPanel.classList.add('hidden');
  tomePanel.classList.add('hidden');
  treasuryPanel.classList.add('hidden');
  settingsPanel.classList.add('hidden');
  chestPanel.classList.add('hidden');
  rackPanel.classList.add('hidden');
  mapPanel.classList.add('hidden');
  smithPanel.classList.add('hidden');
  if (was === 'smith') smithView?.close();
  onOpenChange(false);
}

export { close as closePanel };

// "Return to the game": the settings shut, and the mouse taken up again (a click
// is the gesture a browser wants before it will lock the pointer)
function resumeGame() {
  close();
  shopActions.onResume();
}

// a tab of the Esc panel: Settings and Character are the settings panel's own;
// Journal is the journal panel, on its first page (last night's question first, if one waits)
function showEscTab(id) {
  if (id === 'journal') return openPanel('journal', { page: sleepAsks() ? 'sleep' : 'deeds' });
  if (open !== 'settings') openPanel('settings');
  showSettingsTab(id);
}

// which panel is open ('journal', 'map', …), or null
export function openPanelId() {
  return open;
}

// the journal's page shown ('deeds' | 'sleep' | 'vow'), or null when it is shut
export function openJournalPage() {
  return open === 'journal' ? journalPage : null;
}

// draw the journal's page: its tab chosen, its body, its hint
function renderJournal(date) {
  for (const b of journalTabs.querySelectorAll('[data-journal-page]')) {
    const on = b.dataset.journalPage === journalPage;
    b.classList.toggle('chosen', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  }
  updateJournalHint();
  journalPanel.scrollTop = 0;
  if (journalPage === 'diary') renderDailyJournal(journalBody, { state: getState(), today: todayStr(), save, date });
  else if (journalPage === 'sleep') renderSleep(journalBody);
  else if (journalPage === 'vow') renderVow(journalBody);
  else renderBoard();
}

// another page of the journal, while it is open
export function showJournalPage(page, date) {
  if (open !== 'journal' || (!PAGE_OF[page] && !JOURNAL_PAGES.some(([id]) => id === page))) return;
  const to = PAGE_OF[page] ?? page;
  if (to === journalPage) return;
  resetPages();
  journalPage = to;
  sfx.page();
  renderJournal(date);
}

export function openPanel(id, opts) {
  // the journal's old names open it on their page
  if (PAGE_OF[id]) {
    opts = { ...opts, page: PAGE_OF[id] };
    id = 'journal';
  }
  if (id === 'journal') {
    const page = opts?.page && JOURNAL_PAGES.some(([p]) => p === opts.page) ? opts.page : 'deeds';
    if (open === 'journal' && page !== journalPage) resetPages();
    journalPage = page;
  }
  // one panel giving way to another: what the one going held is let go (as close() would)
  if (open === 'journal' && id !== 'journal') resetPages();
  if (open === 'settings' && id !== 'settings') resetSettings();
  // from tab to tab of the Esc panel (the settings and the journal): no easing in, as one sheet
  const tabSwitch = (open === 'settings' && id === 'journal') || (open === 'journal' && id === 'settings');
  settingsPanel.classList.toggle('tab-switch', tabSwitch);
  journalPanel.classList.toggle('tab-switch', tabSwitch);
  open = id;
  sfx.page();
  overlay.classList.remove('hidden');
  journalPanel.classList.toggle('hidden', id !== 'journal');
  tomePanel.classList.toggle('hidden', id !== 'tome');
  treasuryPanel.classList.toggle('hidden', id !== 'treasury');
  settingsPanel.classList.toggle('hidden', id !== 'settings');
  chestPanel.classList.toggle('hidden', id !== 'chest');
  rackPanel.classList.toggle('hidden', id !== 'rack');
  mapPanel.classList.toggle('hidden', id !== 'map');
  smithPanel.classList.toggle('hidden', id !== 'smith');
  if (release) {
    const menu = document.getElementById('game-menu');
    menu.classList.toggle('hidden', id !== 'settings' && id !== 'journal');
    if (id === 'journal') release.menu.selectGameTab(menu, id);
  }
  if (id === 'journal') renderJournal();
  else if (id === 'treasury') renderTreasury(treasuryBody);
  else if (id === 'settings') {
    settingsAt = performance.now();
    renderSettings(settingsBody, resumeGame, () => showEscTab('journal'), () => openPanel('tome'));
  }
  else if (id === 'chest') renderChest();
  else if (id === 'rack') renderRack();
  else if (id === 'map') renderMap(mapBody, shopActions.mapView());
  else if (id === 'smith') smithView?.open(); // (empty until Martia's chunk has handed in who draws it)
  else renderTome();
  onOpenChange(true);
}

// A panel whose parchment is in the first load (index.html) but whose content is drawn by a file that is
// not — the smith's, id 'smith', drawn by src/ui/smith.js in Martia's lazy chunk. Whoever draws it hands in
// view = { open(), close() } (called as the panel is opened and shut) and is given the body to draw into.
// → the panel's body element, or null for an id that is not hosted.
export function hostPanel(id, view) {
  if (id !== 'smith') return null;
  smithView = view;
  return smithBody;
}

export function isPanelOpen() {
  return open !== null;
}

function bindJournalTabs() {
  journalTabs.innerHTML = JOURNAL_PAGES.map(([id, name]) => `<button role="tab" data-journal-page="${id}">${name}</button>`).join('');
  for (const b of journalTabs.querySelectorAll('[data-journal-page]')) b.addEventListener('click', () => showJournalPage(b.dataset.journalPage));
}

export function initStandaloneJournal() {
  journalPanel = document.getElementById('journal-panel');
  journalTabs = document.getElementById('journal-tabs');
  journalBody = document.getElementById('journal-body');
  open = 'journal';
  journalPage = 'diary';
  bindJournalTabs();
  renderJournal();
}

export function initPanels(openChangeCallback, shopHooks) {
  onOpenChange = openChangeCallback;
  if (shopHooks) shopActions = { ...shopActions, ...shopHooks };
  overlay = document.getElementById('panel-overlay');
  journalPanel = document.getElementById('journal-panel');
  journalTabs = document.getElementById('journal-tabs');
  journalTop = document.getElementById('journal-top');
  tomePanel = document.getElementById('tome-panel');
  treasuryPanel = document.getElementById('treasury-panel');
  settingsPanel = document.getElementById('settings-panel');
  chestPanel = document.getElementById('chest-panel');
  rackPanel = document.getElementById('rack-panel');
  mapPanel = document.getElementById('map-panel');
  smithPanel = document.getElementById('smith-panel');
  smithBody = document.getElementById('smith-body');
  journalBody = document.getElementById('journal-body');
  tomeBody = document.getElementById('tome-body');
  treasuryBody = document.getElementById('treasury-body');
  settingsBody = document.getElementById('settings-body');
  chestBody = document.getElementById('chest-body');
  rackBody = document.getElementById('rack-body');
  mapBody = document.getElementById('map-body');
  bindJournalTabs();
  // over them, the Esc panel's row of tabs (Journal chosen), and the way back to the game
  if (release) {
    release.menu.bindGameMenu(document.getElementById('game-menu'), showEscTab, resumeGame);
  } else {
    journalTop.innerHTML = escTabsHtml('journal');
    journalTop.querySelector('.set-tabs').insertAdjacentHTML('beforeend', '<button class="set-tabs-end" data-resume>Return to the game</button>');
    for (const b of journalTop.querySelectorAll('[data-tab]')) b.addEventListener('click', () => b.dataset.tab !== 'journal' && showEscTab(b.dataset.tab));
    journalTop.querySelector('[data-resume]').addEventListener('click', () => resumeGame());
  }

  // an Esc pressed with nothing in particular in focus — not in a box, nor in
  // one of the school's overlays (the notebook, the library, the slate), which
  // take Esc to shut themselves
  const atLarge = (t) => !t || t === document.body || t === document.documentElement || t instanceof HTMLCanvasElement;
  // Esc: whatever is open shuts; with nothing open, the settings open. Not
  // over the opening, a talk or the command line (each takes its own Esc —
  // the opening's and a talk's say so by preventDefault), and not where
  // main.js says the moment is not his (settingsAllowed).
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.repeat) return;
    if (open) {
      // where a browser hands on the very Esc that let go of the mouse, the
      // settings it opened (main.js, on losing the lock) are not shut by it
      if (open === 'settings' && performance.now() - settingsAt < 300) return;
      close();
    } else if (!e.defaultPrevented && atLarge(e.target) && shopActions.settingsAllowed()) {
      openPanel('settings');
    }
  });
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) close();
  });
}
