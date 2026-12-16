// The sleep plan, read (pure: loads in plain node). The journal's Sleep page.
//
// The owner, 2026-12-12: "remove the feature that going to bed in the game sets
// up what time you actually go to bed in real life. you write down what time you
// want to go to bed and the next time your on the game it asks you did you go to
// bed and wake up at the same time for right now you dont get any xp for it but
// it just is used as a tool".
//
// So the cot no longer marks a bedtime and there is no Well-Rested bonus. He
// writes a plan — a time to be in bed and a time to be up — and keeps it until
// he changes it. Once a night's planned waking time has passed, the next time
// the game is open it asks about that night: in bed by the planned time? up by
// it? Yes or no to each, and, for a no, roughly when (if he likes). The answer
// goes into the sleep log. Nothing is paid or taken.
//
// A NIGHT is named by the date of its evening: the night of 2026-12-11 is the
// one that begins on the evening of the 11th and ends on the morning of the
// 12th. A planned bedtime before noon (00:30, 2:00) is after midnight, on the
// next calendar day; the waking time is the first time of that name after the
// bedtime.
//
// The log keeps old nights as they were written (the cot's: { bed, wake,
// verdict: dawn | late | unwitnessed }). A night written from the plan is
//   { night, plan: { bed, wake }, bedOk, wakeOk, bed?, wake?, verdict }
// bed / wake: when he was in bed and up, as ISO times — the planned time when
// he kept it, the time he gave when he didn't, absent when he gave none (so the
// hours slept, and the vow's sleep side by side, are known only when both are);
// verdict: 'kept' (both), 'partly' (one), 'missed' (neither).

import { todayStr } from './dates.js';

// 'HH:MM' (24-hour) → minutes from midnight, or null
export function parseHm(s) {
  const m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(String(s ?? ''));
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

// minutes from midnight → 'HH:MM'
export function hmOf(minutes) {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

// 'HH:MM' → "10:30 PM"
export function hmLabel(hm) {
  const m = parseHm(hm);
  if (m === null) return '';
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, '0');
  return `${h % 12 || 12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
}

// the day after a 'YYYY-MM-DD' (or before, with -1)
export function shiftDate(ymd, days) {
  const [y, mo, d] = ymd.split('-').map(Number);
  return todayStr(new Date(y, mo - 1, d + days));
}

function at(ymd, minutes) {
  const [y, mo, d] = ymd.split('-').map(Number);
  return new Date(y, mo - 1, d, Math.floor(minutes / 60), minutes % 60);
}

// when the plan put him in bed on a night (a time before noon is after midnight)
export function bedTimeOf(night, bedHm) {
  const m = parseHm(bedHm);
  if (m === null) return null;
  return at(m < 12 * 60 ? shiftDate(night, 1) : night, m);
}

// when the plan had him up after that night: the first such time after the bedtime
export function wakeTimeOf(night, bedHm, wakeHm) {
  const bed = bedTimeOf(night, bedHm);
  const m = parseHm(wakeHm);
  if (!bed || m === null) return null;
  let wake = at(todayStr(bed), m);
  if (wake <= bed) wake = at(shiftDate(todayStr(bed), 1), m);
  return wake;
}

// the hours a plan gives to sleep
export function planHours(plan) {
  if (!plan) return 0;
  const bed = bedTimeOf('2026-01-05', plan.bed);
  const wake = wakeTimeOf('2026-01-05', plan.bed, plan.wake);
  return bed && wake ? (wake - bed) / 3600e3 : 0;
}

// "8 hours", "7½ hours"
export function hoursWords(h) {
  const whole = Math.floor(h + 1e-9);
  const rest = h - whole;
  const frac = rest >= 0.74 ? '¾' : rest >= 0.49 ? '½' : rest >= 0.24 ? '¼' : '';
  if (!whole && frac) return `${frac} hour`;
  return `${whole}${frac} hour${whole === 1 && !frac ? '' : 's'}`;
}

// The night whose planned waking time is the latest one already passed.
export function nightToAsk(plan, now = new Date()) {
  const today = todayStr(now);
  for (const back of [0, 1, 2]) {
    const night = shiftDate(today, -back);
    const wake = wakeTimeOf(night, plan.bed, plan.wake);
    if (wake && wake <= now) return night;
  }
  return shiftDate(today, -3);
}

// What the journal should ask now: { night, bed, wake } or null. Only a night the
// plan was already written for (set before that night's planned bedtime), not
// already answered, and not passed over.
export function sleepQuestion(sleep, now = new Date()) {
  const plan = sleep?.plan;
  if (!plan || parseHm(plan.bed) === null || parseHm(plan.wake) === null) return null;
  const night = nightToAsk(plan, now);
  const bed = bedTimeOf(night, plan.bed);
  if (plan.set && new Date(plan.set) > bed) return null; // written after that night began
  if (sleep.asked && sleep.asked >= night) return null; // answered (or passed over) already
  if ((sleep.log ?? []).some((n) => n.night === night)) return null;
  return { night, bed: plan.bed, wake: plan.wake };
}

export function nightVerdict(bedOk, wakeOk) {
  return bedOk && wakeOk ? 'kept' : bedOk || wakeOk ? 'partly' : 'missed';
}

// A night written into the log from his answers. bedAt / wakeAt: 'HH:MM' given
// for a "no" (optional) — taken as the first such time on or after the
// evening of the night (the bedtime) or after the bedtime (the waking).
export function nightEntry(night, plan, { bedOk, wakeOk, bedAt, wakeAt } = {}) {
  const entry = { night, plan: { bed: plan.bed, wake: plan.wake }, bedOk: !!bedOk, wakeOk: !!wakeOk, verdict: nightVerdict(bedOk, wakeOk) };
  let bed = null;
  if (bedOk) bed = bedTimeOf(night, plan.bed);
  else if (parseHm(bedAt) !== null) bed = bedTimeOf(night, bedAt);
  if (bed) entry.bed = bed.toISOString();
  let wake = null;
  const from = bed ?? bedTimeOf(night, plan.bed);
  const wakeHm = wakeOk ? plan.wake : parseHm(wakeAt) !== null ? wakeAt : null;
  if (wakeHm) {
    wake = at(todayStr(from), parseHm(wakeHm));
    if (wake <= from) wake = at(shiftDate(todayStr(from), 1), parseHm(wakeHm));
    entry.wake = wake.toISOString();
  }
  return entry;
}

// the night a log entry speaks of, old or new
export function nightOfEntry(n) {
  if (n.night) return n.night;
  // the cot's nights: the evening before the morning, or the evening of the bedtime
  if (n.bed) return todayStr(new Date(new Date(n.bed).getTime() - 6 * 3600e3));
  return n.wake ? shiftDate(todayStr(new Date(n.wake)), -1) : null;
}

// the hours slept, when both ends are known
export function hoursSlept(n) {
  if (!n.bed || !n.wake) return null;
  const h = (new Date(n.wake) - new Date(n.bed)) / 3600e3;
  return h > 0 && h < 20 ? h : null;
}

// the last seven nights written, newest first, and how many of the plan's were kept
export function lastNights(log = [], count = 7) {
  const nights = log.slice(-count).reverse();
  const planned = nights.filter((n) => n.night && n.plan && n.verdict);
  return { nights, planned: planned.length, kept: planned.filter((n) => n.verdict === 'kept').length };
}

// A night he writes down himself, from the Sleep page's "Log a night" (2026-12-16, the owner: "make sure I can
// log my sleep in the sleep tab"): when he went to bed and when he got up, 'HH:MM' each, for any of the last
// seven nights — with or without a plan. A bedtime before noon is after midnight, the waking the first such
// time after it. With a plan, it is judged against it (in bed by the plan's time, up by its time); without
// one, verdict 'logged'. null when a time is missing or the night would be longer than 20 hours.
export function loggedEntry(night, plan, bedHm, wakeHm) {
  const bed = bedTimeOf(night, bedHm);
  const wake = bed ? wakeTimeOf(night, bedHm, wakeHm) : null;
  if (!bed || !wake || (wake - bed) / 3600e3 >= 20) return null;
  const entry = { night, logged: true, bed: bed.toISOString(), wake: wake.toISOString() };
  if (plan && parseHm(plan.bed) !== null && parseHm(plan.wake) !== null) {
    const planBed = bedTimeOf(night, plan.bed);
    const planWake = wakeTimeOf(night, plan.bed, plan.wake);
    entry.plan = { bed: plan.bed, wake: plan.wake };
    entry.bedOk = bed <= planBed;
    entry.wakeOk = wake <= planWake;
    entry.verdict = nightVerdict(entry.bedOk, entry.wakeOk);
  } else {
    entry.verdict = 'logged';
  }
  return entry;
}
