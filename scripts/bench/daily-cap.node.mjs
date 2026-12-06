// The daily deed cap (CONFIG.quests.dailyMax): ten are taken, the eleventh is not.
// Posts on today and on a later calendar day, a carried deed that would be the
// tenth or the eleventh, and a day turning over with more set ahead than the cap.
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

const max = CONFIG.quests.dailyMax;
ok('the shared cap is ten', max === 10);

fresh();
const today = S.getState().quests.daily.date;
const posted = [];
for (let i = 0; i < max; i++) posted.push(S.postDaily(`Deed ${i + 1}`, { hour: i }));
ok('the tenth deed is taken', posted.every(Boolean) && S.dailyDeeds().length === max && S.dailyDeeds().at(-1)?.text === 'Deed 10');
ok('the eleventh deed is refused', S.postDaily('Deed 11') === null && S.dailyDeeds().length === max && !S.dailyDeeds().some((d) => d.text === 'Deed 11'));

ok('taking one down makes room for another', S.removeDaily(max - 1) && S.postDaily('Deed 10 again') && S.dailyDeeds().length === max);
ok('and the board is full again after that', S.postDaily('Still one too many') === null && S.dailyDeeds().length === max);

const tomorrow = S.calendarDays()[1];
for (let i = 0; i < max; i++) S.postDaily(`Tomorrow ${i + 1}`, { date: tomorrow, hour: i });
ok('tomorrow takes its own tenth', S.deedsOn(tomorrow).length === max && S.deedsOn(tomorrow).at(-1)?.text === `Tomorrow ${max}`);
ok('tomorrow refuses an eleventh, and today is untouched', S.postDaily('Tomorrow 11', { date: tomorrow }) === null && S.deedsOn(tomorrow).length === max && S.dailyDeeds().length === max);

fresh();
for (let i = 0; i < max - 1; i++) S.postDaily(`Held ${i + 1}`);
S.getState().quests.unfinished = [{ text: 'Carry me', from: ymd(-1), days: 1 }];
ok('carrying onto a day of nine is the tenth, and it is allowed', S.settleUnfinished(0, 'carry') === true && S.dailyDeeds().length === max && S.dailyDeeds().at(-1)?.text === 'Carry me');
S.getState().quests.unfinished = [{ text: 'No room', from: ymd(-1), days: 1 }];
ok('carrying onto a full day is refused and the deed still waits', S.settleUnfinished(0, 'carry') === false && S.dailyDeeds().length === max && S.unfinishedDeeds().length === 1 && S.unfinishedDeeds()[0].text === 'No room');
ok('letting a deed go still works on a full day', S.settleUnfinished(0, 'let') === true && S.unfinishedDeeds().length === 0 && S.dailyDeeds().length === max);

fresh();
const s = S.getState();
const day = s.quests.daily.date;
s.quests.daily.date = ymd(-1);
s.counters.date = ymd(-1);
s.stamina.date = ymd(-1);
s.quests.ahead = { [day]: Array.from({ length: max + 2 }, (_, i) => ({ text: `Ahead ${i + 1}`, completed: false })) };
localStorage.setItem(CONFIG.saveKey, JSON.stringify(s));
S.loadState();
const came = S.dailyDeeds();
ok(
  'a day turning over keeps only the first ten set ahead',
  came.length === max && came[0]?.text === 'Ahead 1' && came[max - 1]?.text === `Ahead ${max}` && !came.some((d) => d.text === `Ahead ${max + 1}`),
  came.map((d) => d.text).join(', ')
);

if (failed) {
  console.error(`${failed} failed`);
  process.exit(1);
}
console.log('daily cap: all checks passed');
