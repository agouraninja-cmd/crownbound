// What the phone's board does to a save, as small deeds that can be written
// down and done again: { type: 'deed.done', ref: { date, text, at }, … }.
//
// The board (src/app/) changes nothing but through these. Each is carried out
// by the game's OWN functions (state.js), so a deed marked done on the phone
// pays exactly what it pays at the Quest Board — and each is sent to the account
// beside the save it made, so that a game left open on the laptop can do the
// same deed over on its own save, live (sync.js), with its own toasts and bells.
//
// A deed is pointed at by its day, its words and its start (`refOf`): deeds
// carry no ids, and the save's shape is left as it was. Two deeds with the same
// words at the same time on the same day are one and the same to an op — which
// of them it lands on makes no difference.
//
//   applyOp(op) → { ok: true, result } done; { ok: true, same: true } nothing to
//   do (it is already so); { ok: false, why } it could not be (the deed is gone,
//   the day is full, the day has turned)
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { timeLabel } from '../state/plans.js';
import {
  getState, deedsOn, deedTime, postDaily, scheduleDeed, nameDeedVirtues, removeDeed, completeDaily,
  postWeekly, removeWeekly, completeWeekly, postMonthly, removeMonthly, completeMonthly,
  setEpicText, setEpicProgress, unfinishedDeeds, settleUnfinished,
} from '../state/state.js';

// how an op names a deed: the day it is set on, its words, its start (null = no time yet)
export const refOf = (date, q) => ({ date, text: q.text, at: deedTime(q)?.at ?? null });

// the undone deed a ref points at, as its place in its day's list (-1: none)
function find(ref) {
  const list = deedsOn(ref?.date);
  const at = ref?.at ?? null;
  let i = list.findIndex((q) => !q.completed && q.text === ref.text && (deedTime(q)?.at ?? null) === at);
  if (i < 0) i = list.findIndex((q) => !q.completed && q.text === ref.text);
  return i;
}

const done = (result) => ({ ok: true, result });
const SAME = { ok: true, same: true };
const no = (why) => ({ ok: false, why });

// the weekly bounty and the monthly campaign are the same three deeds
function standing(kind, post, remove, complete) {
  const q = () => getState().quests[kind];
  return {
    [`${kind}.set`]({ text }) {
      const t = String(text ?? '').trim();
      if (!t) return no('blank');
      if (q().text === t) return SAME;
      if (q().text) return no('taken'); // another was posted meanwhile: his to take down first
      post(t);
      return done();
    },
    [`${kind}.done`]({ text, virtues }) {
      if (q().text !== text) return no('gone');
      if (q().completed) return SAME;
      const res = complete(virtues);
      return res ? done(res) : no('virtue');
    },
    [`${kind}.remove`]({ text }) {
      if (q().text !== text) return SAME;
      return remove() ? done() : no('gone');
    },
  };
}

const OPS = {
  'deed.add'({ date, text, at = null, mins = null, where = '', virtues = null }) {
    if (date < todayStr()) return no('day');
    const q = postDaily(text, { date, at, mins, where, virtues });
    return q ? done(q) : no('full');
  },
  // its time, its length, its place
  'deed.when'({ ref, at, mins = null, where }) {
    const i = find(ref);
    if (i < 0) return no('gone');
    return scheduleDeed(ref.date, i, { at, mins, where }) ? done() : no('gone');
  },
  'deed.virtues'({ ref, virtues }) {
    const i = find(ref);
    if (i < 0) return no('gone');
    return nameDeedVirtues(ref.date, i, virtues) ? done() : no('gone');
  },
  'deed.done'({ ref, virtues = null }) {
    if (ref.date !== todayStr()) return no('day'); // a deed is done on its day
    const i = find(ref);
    if (i < 0) return deedsOn(ref.date).some((q) => q.completed && q.text === ref.text) ? SAME : no('gone');
    const res = completeDaily(virtues?.length ? virtues : null, i);
    return res ? done(res) : no('virtue');
  },
  'deed.remove'({ ref }) {
    const i = find(ref);
    if (i < 0) return SAME;
    return removeDeed(ref.date, i) ? done() : no('gone');
  },
  ...standing('weekly', postWeekly, removeWeekly, completeWeekly),
  ...standing('monthly', postMonthly, removeMonthly, completeMonthly),
  'epic.text'({ text }) {
    if (getState().quests.epic.text === String(text ?? '').trim()) return SAME;
    setEpicText(String(text ?? ''));
    return done();
  },
  'epic.progress'({ pct }) {
    if (getState().quests.epic.progressPct === pct) return SAME;
    setEpicProgress(pct);
    return done();
  },
  // a deed left undone, settled: carried, made smaller (`into`), or let go
  'undone.settle'({ text, from, fate, into = '', reason = null }) {
    const list = unfinishedDeeds();
    let i = list.findIndex((u) => u.text === text && u.from === from);
    if (i < 0) i = list.findIndex((u) => u.text === text);
    if (i < 0) return SAME; // settled already, somewhere
    return settleUnfinished(i, fate, { text: into, reason }) ? done() : no(fate === 'let' ? 'gone' : 'full');
  },
};

export function applyOp(op) {
  const fn = OPS[op?.type];
  if (!fn) return no('unknown');
  try {
    return fn(op);
  } catch {
    return no('error'); // a malformed op from an older or newer app: left out, never thrown through the game
  }
}

// ---------- words ----------

const dayWord = (date) => {
  const today = todayStr();
  if (date === today) return 'today';
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date();
  t.setDate(t.getDate() + 1);
  if (date === todayStr(t)) return 'tomorrow';
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long' });
};
const quote = (text) => `“${String(text ?? '').slice(0, 60)}”`;

// what an op did, as a line (the game says it of a deed that came from the phone)
export function describeOp(op) {
  switch (op.type) {
    case 'deed.add':
      return `${quote(op.text)} set for ${dayWord(op.date)}${Number.isFinite(op.at) ? ` at ${timeLabel(op.at)}` : ''}`;
    case 'deed.when':
      return `${quote(op.ref.text)} moved to ${timeLabel(op.at)}`;
    case 'deed.virtues':
      return `${quote(op.ref.text)} named anew`;
    case 'deed.done':
      return `${quote(op.ref.text)} done`;
    case 'deed.remove':
      return `${quote(op.ref.text)} taken down`;
    case 'weekly.set':
      return `the week’s bounty posted: ${quote(op.text)}`;
    case 'weekly.done':
      return `the week’s bounty done: ${quote(op.text)}`;
    case 'weekly.remove':
      return 'the week’s bounty taken down';
    case 'monthly.set':
      return `the month’s campaign posted: ${quote(op.text)}`;
    case 'monthly.done':
      return `the month’s campaign done: ${quote(op.text)}`;
    case 'monthly.remove':
      return 'the month’s campaign taken down';
    case 'epic.text':
      return 'the Epic Quest rewritten';
    case 'epic.progress':
      return `the Epic Quest now ${op.pct}% done`;
    case 'undone.settle':
      return op.fate === 'let' ? `${quote(op.text)} let go` : op.fate === 'shrink' ? `${quote(op.text)} made smaller` : `${quote(op.text)} carried to today`;
    default:
      return 'a change';
  }
}

// why an op could not be done, as a line for whoever asked for it
export function whyNot(op, why) {
  const what = quote(op.ref?.text ?? op.text ?? '');
  switch (why) {
    case 'full':
      return `That day already holds ${CONFIG.quests.dailyMax} deeds.`;
    case 'day':
      return `${what} belonged to a day that has gone by. Look for it under Left Undone.`;
    case 'gone':
      return `${what} was changed somewhere else, so that was left out.`;
    case 'virtue':
      return `Name the virtue ${what} trains first.`;
    case 'taken':
      return 'Another one was posted meanwhile. Take it down first.';
    default:
      return 'That could not be done.';
  }
}
