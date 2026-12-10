// A hit on the training dummy changes no virtue. The day's blow count still
// moves (the swineherd reads it), an older save that already carries dummyHits
// still loads, and the XP curve is not in the config. The live site is a
// separate build — this checks the source the game is built from.
//   node scripts/bench/dummy-hit.node.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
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

let failed = 0;
const ok = (what, pass, why = '') => {
  if (!pass) failed++;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
};

const dummySrc = readFileSync(`${root}/src/combat/dummy.js`, 'utf8');
ok('the dummy does not import or call addXp', !/addXp|dummyHitXp|xpForHit/.test(dummySrc));
ok('the config has no dummy XP curve', !('dummy' in CONFIG) && typeof CONFIG.dummy?.xpForHit !== 'function');

const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const ymd = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const stats = { ath: { level: 2, xp: 40 }, int: { level: 1, xp: 3 }, wis: { level: 1, xp: 0 }, inf: { level: 1, xp: 7 } };

store.set(
  CONFIG.saveKey,
  JSON.stringify({
    saveVersion: 14,
    createdAt: now.toISOString(),
    lastPlayedAt: now.toISOString(),
    lastQuestDate: ymd,
    rank: 'Peasant',
    stats,
    coins: 12,
    treasury: { name: '', current: 0, goal: 10000, pledge: 0, log: [], rolls: [], conquered: [] },
    streak: { current: 1, best: 1 },
    quests: {
      daily: { date: ymd, deeds: [] },
      weekly: { text: '', completed: false, weekStart: ymd },
      monthly: { text: '', completed: false, monthStart: ymd.slice(0, 7) },
      epic: { text: '', progressPct: 0 },
    },
    history: [],
    daysPlayed: 4,
    stamina: { current: 480, date: ymd },
    counters: { date: ymd, dummyHits: 25, ratsKilled: 1 },
  })
);

let loaded;
try {
  loaded = S.loadState();
} catch (e) {
  loaded = e;
}
ok('an older save with dummyHits loads', loaded && !(loaded instanceof Error) && S.getState().counters.dummyHits === 25, String(loaded));

const before = JSON.stringify(S.getState().stats);
const history = S.getState().history.length;
S.recordDummyHit();
S.recordDummyHit();
const after = S.getState();
ok('two hits leave every virtue where it was', JSON.stringify(after.stats) === before, JSON.stringify(after.stats));
ok('the blows are counted and the rats are not', after.counters.dummyHits === 27 && after.counters.ratsKilled === 1);
ok('a hit writes nothing into the history', after.history.length === history);
ok('coins are untouched', after.coins === 12);

if (failed) {
  console.error(`${failed} failed`);
  process.exit(1);
}
console.log('dummy hit: no virtue changes');
