// A day's deeds may take at most CONFIG.quests.dayMinutes (16 hours).
// An untimed deed counts as 60 minutes, the same hour deedXp pays for.
// Exactly 16 hours is taken; one more minute is not. A morning keeps deeds
// set ahead only until the next one would pass the cap. An older save that
// already holds more than 16 hours still loads them all.
//   node scripts/bench/daily-cap.node.mjs
import { fileURLToPath } from 'node:url';

const W = fileURLToPath(new URL('../../src', import.meta.url));
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};
const anything = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : anything()), apply: () => anything(), set: () => true });
globalThis.document = anything();
globalThis.window = globalThis;
globalThis.location = { search: '', href: 'http://localhost/', pathname: '/' };
globalThis.addEventListener = () => {};

const { CONFIG } = await import(`${W}/state/config.js`);
const S = await import(`${W}/state/state.js`);

const ymd = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

let failed = 0;
const ok = (what, pass, why = '') => {
  if (!pass) failed++;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
};

const fresh = () => {
  store.clear();
  S.loadState();
};

const CAP = 960;
ok('the day is 16 hours, one constant', CONFIG.quests.dayMinutes === CAP && CONFIG.quests.dailyMax === undefined);
ok('a deed with no length counts as 60 minutes', S.deedLoad({}) === 60 && S.deedLoad({ hour: 3 }) === 60 && S.deedLoad({ mins: 15 }) === 15);

fresh();
const posted = [];
for (let i = 0; i < 16; i++) posted.push(S.postDaily(`Hour ${i + 1}`));
ok('sixteen untimed hours are taken', posted.every(Boolean) && S.dailyDeeds().length === 16 && S.dayLoad(S.dailyDeeds()) === CAP);
ok('one more untimed hour is refused', S.postDaily('Hour 17') === null && S.dailyDeeds().length === 16 && S.dayLoad(S.dailyDeeds()) === CAP);

// The old cap was ten deeds, whatever they took. A day of short deeds, or of
// ten hours with time still left, must take another.
fresh();
const quarters = [];
for (let i = 0; i < 12; i++) quarters.push(S.postDaily(`Quarter ${i + 1}`, { hour: 8, mins: 15 }));
ok(
  'twelve quarter-hour deeds are taken, more than the old count of ten',
  quarters.every(Boolean) && S.dailyDeeds().length === 12 && S.dayLoad(S.dailyDeeds()) === 180,
  `length ${S.dailyDeeds().length}, load ${S.dayLoad(S.dailyDeeds())}`
);
ok('a thirteenth quarter hour still fits', !!S.postDaily('Still room', { hour: 9, mins: 15 }) && S.dayLoad(S.dailyDeeds()) === 195);

fresh();
for (let i = 0; i < 10; i++) S.postDaily(`Hour ${i}`, { hour: i, mins: 60 });
ok(
  'an eleventh hour fits after ten hour-long deeds (6 hours still free)',
  !!S.postDaily('Eleventh', { hour: 10, mins: 60 }) && S.dailyDeeds().length === 11 && S.dayLoad(S.dailyDeeds()) === 660,
  `length ${S.dailyDeeds().length}, load ${S.dayLoad(S.dailyDeeds())}`
);

fresh();
S.getState().quests.daily.deeds = [{ text: 'Almost', completed: false, mins: CAP - 1 }];
ok('exactly 16 hours fits, and one more minute does not', S.fitsDay(S.dailyDeeds(), 1) && !S.fitsDay(S.dailyDeeds(), 2) && !S.fitsDay([{ mins: CAP }], 1));

fresh();
for (let i = 0; i < 15; i++) S.postDaily(`Held ${i + 1}`, { hour: i, mins: 60 });
ok('the sixteenth hour still fits', !!S.postDaily('The last hour', { hour: 15, mins: 60 }) && S.dayLoad(S.dailyDeeds()) === CAP);
ok('fifteen more minutes do not', S.postDaily('A quarter too many', { hour: 16, mins: 15 }) === null && S.dayLoad(S.dailyDeeds()) === CAP);

fresh();
for (let i = 0; i < 7; i++) S.postDaily(`Long ${i}`, { hour: i * 2, mins: 120 });
for (let i = 0; i < 7; i++) S.postDaily(`Short ${i}`, { hour: 14, mins: 15 });
ok('fifteen minutes are left', S.dayLoad(S.dailyDeeds()) === CAP - 15);
ok('a quarter hour fits in what is left, and half an hour does not', !!S.postDaily('Just fits', { hour: 20, mins: 15 }) && S.postDaily('Too long', { hour: 21, mins: 30 }) === null && S.dayLoad(S.dailyDeeds()) === CAP);

fresh();
for (let i = 0; i < 15; i++) S.postDaily(`Room ${i}`);
S.getState().quests.unfinished = [{ text: 'Carry me', from: ymd(-1), days: 1 }];
ok('carrying an untimed hour onto 15 hours fills the day', S.settleUnfinished(0, 'carry') === true && S.dayLoad(S.dailyDeeds()) === CAP && S.dailyDeeds().at(-1)?.text === 'Carry me');
S.getState().quests.unfinished = [{ text: 'No room', from: ymd(-1), days: 1 }];
ok('carrying onto a full day is refused and the deed still waits', S.settleUnfinished(0, 'carry') === false && S.unfinishedDeeds()[0]?.text === 'No room' && S.dayLoad(S.dailyDeeds()) === CAP);
ok('making it smaller is an hour too, and is refused on a full day', S.settleUnfinished(0, 'shrink', { text: 'A first step' }) === false && S.unfinishedDeeds().length === 1);
ok('letting it go still works', S.settleUnfinished(0, 'let') === true && S.unfinishedDeeds().length === 0);

fresh();
const tomorrow = S.calendarDays()[1];
for (let i = 0; i < 16; i++) S.postDaily(`There ${i}`, { date: tomorrow });
S.postDaily('Move me');
const moved = S.moveDeedDay(S.getState().quests.daily.date, 0, tomorrow);
ok('a deed is not moved onto a full day', moved === null && S.deedsOn(tomorrow).length === 16 && S.dailyDeeds().length === 1 && S.dailyDeeds()[0].text === 'Move me');
for (let i = 0; i < 15; i++) S.postDaily(`Fill ${i}`);
ok(
  'lengthening a deed past the 16 hours is refused',
  S.dayLoad(S.dailyDeeds()) === CAP && S.scheduleDeed(S.getState().quests.daily.date, 0, { hour: 9, mins: 120 }) === false && S.dayLoad(S.dailyDeeds()) === CAP
);

fresh();
const s = S.getState();
const day = s.quests.daily.date;
s.quests.daily.date = ymd(-1);
s.counters.date = ymd(-1);
s.stamina.date = ymd(-1);
const ahead = [];
for (let i = 0; i < 15; i++) ahead.push({ text: `Ahead ${i + 1}`, completed: false });
ahead.push({ text: 'Too big', completed: false, mins: 120 });
ahead.push({ text: 'Would have fitted later', completed: false, mins: 15 });
s.quests.ahead = { [day]: ahead };
localStorage.setItem(CONFIG.saveKey, JSON.stringify(s));
S.loadState();
const came = S.dailyDeeds();
ok(
  'the morning keeps deeds set ahead only until the next one would pass 16 hours',
  came.length === 15 && S.dayLoad(came) === 900 && !came.some((d) => d.text === 'Too big' || d.text === 'Would have fitted later'),
  came.map((d) => d.text).join(', ')
);

fresh();
const old = S.getState();
old.quests.daily.deeds = Array.from({ length: 20 }, (_, i) => ({ text: `Old ${i + 1}`, completed: false }));
localStorage.setItem(CONFIG.saveKey, JSON.stringify(old));
S.loadState();
ok('an older save with more than 16 hours still loads every deed', S.dailyDeeds().length === 20 && S.dayLoad(S.dailyDeeds()) === 1200);
ok('and will not take another', S.postDaily('One more') === null && S.dailyDeeds().length === 20);

if (failed) {
  console.error(`${failed} failed`);
  process.exit(1);
}
console.log('16-hour day: all checks passed');
