// A day holds as many deeds as are posted. There is no daily cap.
// Posts on today and on a later calendar day, a carried deed onto a long day,
// a day turning over with many set ahead, and an older save that already holds many.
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

const MANY = 40;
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

ok('the daily cap is gone', CONFIG.quests.dailyMax === undefined);

fresh();
const posted = [];
for (let i = 0; i < MANY; i++) posted.push(S.postDaily(`Deed ${i + 1}`, { hour: i % 24, mins: 15 }));
ok('many deeds are taken, including one past any old cap', posted.every(Boolean) && S.dailyDeeds().length === MANY && S.dailyDeeds().at(-1)?.text === `Deed ${MANY}`);
ok('another still posts', !!S.postDaily('And one more') && S.dailyDeeds().length === MANY + 1);

const tomorrow = S.calendarDays()[1];
for (let i = 0; i < MANY; i++) S.postDaily(`Tomorrow ${i + 1}`, { date: tomorrow, hour: i % 24 });
ok('tomorrow takes its own long list, and today is untouched', S.deedsOn(tomorrow).length === MANY && S.dailyDeeds().length === MANY + 1);
ok('a deed still moves onto a long day', (() => {
  const moved = S.moveDeedDay(S.getState().quests.daily.date, 0, tomorrow);
  return !!moved && S.deedsOn(tomorrow).length === MANY + 1 && S.dailyDeeds().length === MANY;
})());

fresh();
for (let i = 0; i < MANY; i++) S.postDaily(`Held ${i + 1}`);
S.getState().quests.unfinished = [{ text: 'Carry me', from: ymd(-1), days: 1 }];
ok('carrying onto a long day is allowed', S.settleUnfinished(0, 'carry') === true && S.dailyDeeds().length === MANY + 1 && S.dailyDeeds().at(-1)?.text === 'Carry me' && S.unfinishedDeeds().length === 0);

fresh();
const s = S.getState();
const day = s.quests.daily.date;
s.quests.daily.date = ymd(-1);
s.counters.date = ymd(-1);
s.stamina.date = ymd(-1);
s.quests.ahead = { [day]: Array.from({ length: MANY }, (_, i) => ({ text: `Ahead ${i + 1}`, completed: false })) };
localStorage.setItem(CONFIG.saveKey, JSON.stringify(s));
S.loadState();
const came = S.dailyDeeds();
ok(
  'a day turning over keeps every deed set ahead',
  came.length === MANY && came[0]?.text === 'Ahead 1' && came[MANY - 1]?.text === `Ahead ${MANY}`,
  came.map((d) => d.text).join(', ')
);

fresh();
const old = S.getState();
old.quests.daily.deeds = Array.from({ length: 15 }, (_, i) => ({ text: `Old ${i + 1}`, completed: i === 0 }));
localStorage.setItem(CONFIG.saveKey, JSON.stringify(old));
S.loadState();
ok('an older save with many deeds loads them all', S.dailyDeeds().length === 15 && S.dailyDeeds()[0].text === 'Old 1' && S.dailyDeeds()[0].completed === true);

if (failed) {
  console.error(`${failed} failed`);
  process.exit(1);
}
console.log('daily deeds: all checks passed');
