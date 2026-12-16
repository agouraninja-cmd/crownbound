// The masters' rules (The Four Masters; five since The Five Virtues), proved in plain node (a dev tool, not the game):
//   node scripts/bench/rules.node.mjs
// The save's rules (src/state/state.js's training, src/state/paths.js) and the arts in play
// (src/combat/arts.js), each against the rule as the design states it:
//   · the FIVE VIRTUES and the save: the v14→v15 step (Mindfulness added at level 1, every rank left as it
//     was — a save at each rank, and at each rank's edge), the ranks counted over five virtues and standing a
//     level higher, the old v10→v11 recount, a fifth virtue missing or mangled at any version, every point of
//     XP he has ever earned (totalXp), his health by his title, the places he has stood in (vetted at a load);
//   · the TITLE — the path of his strongest virtue — over every level a Squire can stand at and a
//     sample of every other rank's: a tie keeps the title held; a first title (or one passed) goes to
//     his mentor's own path if it is among the strongest, then to the most XP toward its next level,
//     then to the paths' order; settled as he levels (told once, in the history, with 'title' emitted
//     between 'stats' and 'coronation'), in the test world's commit('stats'), and silently at a load — a
//     title that is no path any more (the sorcerer's) chosen anew there;
//   · the mentor chosen once, from Squire, by one of the five names only;
//   · the migration of every shape of v5's `path`, good and bad (its keys as they stood then, a sorcerer's
//     arts kept as the wizard's and his title the dragic's), and the vetting of `training` at every
//     load (a good one comes through untouched; `__proto__` and its kind are never a name);
//   · the keys: the first empty one, a swap, a key cleared, all six full, a stale key;
//   · what the masters can teach (one art a path, each by its own virtue, a device waiting holding back
//     only devices; one master his own kind alone) and what comes next, over seeded levels and learned arts;
//   · learnArt's refusals (each art by its OWN virtue, never his title's; a path's arts in their order — the
//     wizard's twelve, the dragic's eleven), the wand with the first spell, the history naming the art's own
//     master; devices for anyone; a spellcaster for anyone who knows a spell; his outfit's share by his
//     title; a title that is always one of the five (levels a save wrote as words);
//   · the arts in play: each art's blow by its OWN virtue (what was sorcery by Wisdom now), the edge with a
//     mentor, a cut borrowing the weapon from a spellcaster in hand, a spell through each spellcaster and
//     from a bare hand at any rank (softer, and sooner ready again), a spellcaster's cost and wait for
//     spells only, the keys, an empty key, F in the air and with a spellcaster, the art bar, a place's peace,
//     and FLOORS — every ground read and every wall asked from a floor (the Storm Step's blink among them),
//     targets on another storey let be, what is laid upstairs laid on the upper floor, and a bolt, the fire
//     it bursts into and a springald's quarrels keeping the floor they were loosed on when he goes below
//     (what the dragic's and the meric's arts DO is scripts/bench/virtues.node.mjs's);
//   · the plain swing of a man with no mentor (the weapon alone) and of a trained man;
//   · the test world's commands for all of it;
//   · the sacred rule: the choosing, a lesson, a device built, the stone shown, a place noted, the work and
//     the crown pay no XP (nor rank, streak or strength), and no line they add to the history trains a virtue.
// Exits 1 on any fault. Run it after touching state.js's training or migrate(), paths.js's rules or arts.js.
import { register } from 'node:module';
import './ascent-dom.mjs';

// arts.js asks bump.js about walls. Every call it makes is written down here first (and then answered by the
// real bump.js, every argument handed on), to see that each one is asked on a floor: the LAST argument, pushOut's
// included (bump.js reads pushOut's floor from that argument, never from the point's y).
const BUMP = new URL('../../src/combat/bump.js', import.meta.url).href;
const SPY = `data:text/javascript,${encodeURIComponent(`
export * from ${JSON.stringify(BUMP)};
import * as real from ${JSON.stringify(BUMP)};
const log = (globalThis.__bumpCalls ??= []);
export const solidAt = (...a) => { log.push({ fn: 'solidAt', floor: a[4] }); return real.solidAt(...a); };
export const rectOnLine = (...a) => { log.push({ fn: 'rectOnLine', floor: a[5] }); return real.rectOnLine(...a); };
export const firstRect = (...a) => { log.push({ fn: 'firstRect', floor: a[5] }); return real.firstRect(...a); };
export const pushOut = (...a) => { log.push({ fn: 'pushOut', floor: a[3] }); return real.pushOut(...a); };
`)}`;
register(
  `data:text/javascript,${encodeURIComponent(`
export async function resolve(specifier, context, next) {
  if (specifier === './bump.js' && context.parentURL && context.parentURL.endsWith('/src/combat/arts.js')) return { url: ${JSON.stringify(SPY)}, shortCircuit: true };
  return next(specifier, context);
}`)}`,
);

const THREE = await import('three');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho, rankForTotalLevels, rankProgress } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { REALM_BOUND } = await import('../../src/scene/realm.js');
const { createFloors } = await import('../../src/scene/floors.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const bump = await import('../../src/combat/bump.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const section = (name) => console.log(`· ${name}`);
const { PATH_ORDER, PATHS } = P;
const VIRTUE = Object.fromEntries(PATH_ORDER.map((id) => [id, PATHS[id].virtue]));
const KEYS = ['ath', 'int', 'wis', 'inf', 'mnd'];
const NULL6 = () => [null, null, null, null, null, null];

// a seeded stream of chance (the same every run)
let seed = 20261207;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const pick = (list) => list[Math.floor(rand() * list.length)];

// what was said to the listeners, in order
const emitted = [];
S.onChange((reason) => emitted.push(reason));

// ---------- a save, stored and loaded as the game loads one ----------
S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
// lv: [ath, int, wis, inf, mnd] (Mindfulness left out: at its first level, as every older save's is)
const five = (lv) => [...lv, 1].slice(0, 5);
const statsOf = (lv, xp = [0, 0, 0, 0, 0]) => Object.fromEntries(KEYS.map((k, i) => [k, { level: five(lv)[i], xp: xp[i] ?? 0 }]));
const sumOf = (lv) => lv.reduce((a, b) => a + b, 0);
const rankOf = (lv) => CONFIG.ranks.reduce((at, r) => (sumOf(five(lv)) >= r.totalLevels ? r.title : at), CONFIG.ranks[0].title);
const store = (save) => {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  const { messages } = S.loadState();
  want(!messages.some((m) => /could not be read/.test(m.text)), `a save was thrown away as unreadable (${JSON.stringify(save).slice(0, 160)})`);
  emitted.length = 0;
  return S.getState();
};
// a save of this build: its five virtues at these levels, its rank counted from them
function seedSave(lv, fields = {}, xp) {
  return store({ ...structuredClone(blank), rank: rankOf(lv), stats: statsOf(lv, xp), history: [], ...fields });
}
// A save as the build BEFORE the fifth virtue wrote one (saveVersion 14): four virtues, lv4 = [ath, int, wis,
// inf], and its rank counted over those four as it was then — 4 · 12 · 25 · 45 · 70 (written out here: the
// old ladder, not borrowed from config.js, which no longer holds it). v5's `path` lived only in such a save.
const OLD_RANKS = [['Peasant', 4], ['Squire', 12], ['Knight', 25], ['Lord', 45], ['King', 70]];
const oldRankOf = (total) => OLD_RANKS.reduce((at, [title, from]) => (total >= from ? title : at), 'Peasant');
const OLD_KEYS = ['ath', 'int', 'wis', 'inf'];
const oldStats = (lv4, xp = [0, 0, 0, 0]) => Object.fromEntries(OLD_KEYS.map((k, i) => [k, { level: lv4[i], xp: xp[i] }]));
function seedOld(lv4, fields = {}, xp) {
  return store({ ...structuredClone(blank), saveVersion: 14, rank: oldRankOf(sumOf(lv4)), stats: oldStats(lv4, xp), history: [], ...fields });
}
const SQUIRE = [3, 3, 3, 3, 3];
const OLD_SQUIRE = [3, 3, 3, 3]; // (a v14 save's: twelve levels over four virtues)
// the training as the save on the device holds it (every change is saved as it is made)
const stored = () => JSON.parse(localStorage.getItem(SAVE_KEY))?.training ?? null;

// ---------- the fifth virtue, and the save ----------
section('the fifth virtue: the ranks over five virtues, and every older save’s rank as it was');
{
  // five virtues, Mindfulness the fifth; a save begun from nothing has each at its first level
  want(Object.keys(S.STAT_NAMES).join() === KEYS.join() && S.STAT_NAMES.mnd === 'Mindfulness', `the virtues: ${Object.keys(S.STAT_NAMES)}`);
  want(CONFIG.saveVersion === 15 && blank.saveVersion === 15, `saveVersion ${CONFIG.saveVersion} (a new save's ${blank.saveVersion}), not 15`);
  want(JSON.stringify(blank.stats) === JSON.stringify(statsOf([1, 1, 1, 1, 1])) && blank.rank === 'Peasant', `a newcomer: ${blank.rank}, ${JSON.stringify(blank.stats)}`);
  // the ladder: every rank one level higher than it stood over four virtues …
  want(JSON.stringify(CONFIG.ranks.map((r) => [r.title, r.totalLevels])) === JSON.stringify(OLD_RANKS.map(([title, from]) => [title, from + 1])), `the ranks: ${JSON.stringify(CONFIG.ranks)}`);
  // … so that a man's rank over five virtues, the fifth at its first level, is the rank his four gave him — at
  // every sum of levels — and the road to the next rank is as long as it was
  let moved = 0;
  for (let total = 4; total <= 300; total++) if (rankForTotalLevels(total + 1) !== oldRankOf(total)) moved++;
  want(moved === 0, `${moved} sums of four virtues' levels change rank when the fifth virtue's first level is added`);
  want(rankForTotalLevels(5) === 'Peasant' && rankForTotalLevels(12) === 'Peasant' && rankForTotalLevels(13) === 'Squire' && rankForTotalLevels(25) === 'Squire' && rankForTotalLevels(26) === 'Knight' && rankForTotalLevels(45) === 'Knight' && rankForTotalLevels(46) === 'Lord' && rankForTotalLevels(70) === 'Lord' && rankForTotalLevels(71) === 'King', 'the ranks do not stand at 5 · 13 · 26 · 46 · 71');
  for (const [lv4, need] of [[[1, 1, 1, 1], 8], [[2, 2, 2, 2], 4], [[3, 3, 3, 3], 13], [[7, 6, 6, 6], 20], [[12, 11, 11, 11], 25]]) {
    const road = rankProgress(statsOf(lv4));
    want(road.need === need && road.total === sumOf(lv4) + 1 && road.frac >= 0 && road.frac < 1, `the road from ${lv4} (and Mindfulness 1): ${JSON.stringify(road)} — ${need} levels wanted, as over four virtues`);
  }

  // THE v14 → v15 STEP: a save of the build before (four virtues) at each rank, and at each rank's edge — the fifth
  // virtue is added at its first level, the four are as they were, and HIS RANK IS LEFT AS IT WAS (which is also
  // the rank his five virtues give him)
  const xp4 = [10, 0, 55, 5];
  const cases = [
    [[1, 1, 1, 1], 'Peasant'], [[3, 3, 3, 2], 'Peasant'],
    [[3, 3, 3, 3], 'Squire'], [[6, 6, 6, 6], 'Squire'],
    [[7, 6, 6, 6], 'Knight'], [[11, 11, 11, 11], 'Knight'],
    [[12, 11, 11, 11], 'Lord'], [[18, 17, 17, 17], 'Lord'],
    [[18, 18, 17, 17], 'King'], [[25, 25, 25, 25], 'King'],
  ];
  for (const [lv4, rank] of cases) {
    const what = `a v14 ${rank} (${lv4}: ${sumOf(lv4)} levels)`;
    const at = rank === 'King' ? '2026-11-20T12:00:00.000Z' : null;
    const st = seedOld(lv4, { coronationAt: at }, xp4);
    want(oldRankOf(sumOf(lv4)) === rank, `${what}: the old ladder calls him a ${oldRankOf(sumOf(lv4))}`);
    want(st.saveVersion === 15, `${what}: loaded as version ${st.saveVersion}`);
    want(JSON.stringify(st.stats.mnd) === JSON.stringify({ level: 1, xp: 0 }), `${what}: Mindfulness is ${JSON.stringify(st.stats.mnd)}, not at its first level`);
    want(Object.keys(st.stats).join() === KEYS.join() && JSON.stringify(OLD_KEYS.map((k) => st.stats[k])) === JSON.stringify(OLD_KEYS.map((k) => oldStats(lv4, xp4)[k])), `${what}: his four virtues were changed (${JSON.stringify(st.stats)})`);
    want(st.rank === rank, `${what}: his rank is ${st.rank} after the load`);
    want(S.totalLevels() === sumOf(lv4) + 1 && rankForTotalLevels(S.totalLevels()) === rank, `${what}: ${S.totalLevels()} levels over five virtues make a ${rankForTotalLevels(S.totalLevels())}`);
    const kept = JSON.parse(localStorage.getItem(SAVE_KEY));
    want(kept.saveVersion === 15 && JSON.stringify(kept.stats.mnd) === JSON.stringify({ level: 1, xp: 0 }) && kept.rank === rank, `${what}: not saved as it was loaded (${kept.saveVersion}, ${JSON.stringify(kept.stats.mnd)}, ${kept.rank})`);
    want(st.coronationAt === at && !st.history.length, `${what}: the load touched his crown or wrote in his history (${st.coronationAt}, ${JSON.stringify(st.history)})`);
    // the next deed — of the fifth virtue — counts his rank over five, and leaves it where it was; no crown twice
    emitted.length = 0;
    S.addXp('mnd', 30);
    want(st.rank === rank && st.stats.mnd.xp === 30 && st.stats.mnd.level === 1, `${what}: a deed of Mindfulness left him a ${st.rank}, Mindfulness ${JSON.stringify(st.stats.mnd)}`);
    want(!emitted.includes('coronation') && !st.history.some((h) => h?.type === 'coronation') && st.coronationAt === at, `${what}: a deed after the load crowned him (${JSON.stringify(emitted)})`);
  }
  // the edges, walked over: the level that would have raised him then raises him now — and a level of the fifth
  // virtue is a level like any other
  for (const [lv4, from, to] of [[[3, 3, 3, 2], 'Peasant', 'Squire'], [[6, 6, 6, 6], 'Squire', 'Knight'], [[11, 11, 11, 11], 'Knight', 'Lord'], [[18, 17, 17, 17], 'Lord', 'King']]) {
    for (const key of ['inf', 'mnd']) {
      const st = seedOld(lv4, { coronationAt: null });
      const short = CONFIG.xpPerLevel * st.stats[key].level;
      S.addXp(key, short - 1);
      want(st.rank === from, `a v14 ${from} at the edge (${lv4}): ${short - 1} XP of ${key}, a point short of a level, made him a ${st.rank}`);
      emitted.length = 0;
      S.addXp(key, 1);
      want(st.rank === to && S.totalLevels() === sumOf(lv4) + 2, `a v14 ${from} at the edge (${lv4}): one level of ${key} left him a ${st.rank} (${S.totalLevels()} levels), not a ${to}`);
      want(emitted.includes('coronation') === (to === 'King') && (to !== 'King' || st.history.filter((h) => h?.type === 'coronation').length === 1), `a v14 ${from} raised to ${to} by ${key}: the crown told ${JSON.stringify(emitted)}`);
    }
  }
  // the step counts nothing afresh: a rank the save holds is the rank he has (as at every load, before and since)
  {
    const st = seedOld([3, 3, 3, 3], { rank: 'Knight' });
    want(st.rank === 'Knight', `a v14 save that calls itself a Knight was recounted at the load: ${st.rank}`);
    // …and a fifth virtue a v14 save already holds (a hand edit) is his: not set back to its first level
    const had = seedOld([3, 3, 3, 3], { stats: { ...oldStats([3, 3, 3, 3]), mnd: { level: 4, xp: 20 } } });
    want(had.saveVersion === 15 && JSON.stringify(had.stats.mnd) === JSON.stringify({ level: 4, xp: 20 }), `a v14 save's own Mindfulness was written over: ${JSON.stringify(had.stats.mnd)}`);
  }

  // THE OLDER STEPS still end where the ladder says. v10 → v11 sets Intelligence back to its first level and counts
  // the rank afresh — over the four it has then AND the first level of the fifth, which v15 adds: so the rank it
  // writes is the rank his five virtues give him when the load is done. (And v9's Strength and Agility before it.)
  for (const [ath, wis, inf, rank] of [[5, 3, 2, 'Peasant'], [5, 3, 3, 'Squire'], [10, 7, 6, 'Squire'], [10, 7, 7, 'Knight'], [20, 12, 11, 'Knight'], [20, 12, 12, 'Lord'], [30, 20, 18, 'Lord'], [30, 20, 19, 'King']]) {
    for (const version of [9, 10]) {
      const four = version === 9 ? { str: { level: ath, xp: 7 }, agi: { level: 14, xp: 3 }, wis: { level: wis, xp: 0 }, inf: { level: inf, xp: 0 } } : { ath: { level: ath, xp: 7 }, int: { level: 14, xp: 3 }, wis: { level: wis, xp: 0 }, inf: { level: inf, xp: 0 } };
      const st = store({ ...structuredClone(blank), saveVersion: version, rank: 'King', stats: four, history: [{ date: '2026-01-01', questText: 'Lifted', statTrained: version === 9 ? 'str' : 'ath', type: 'daily' }] });
      const what = `a v${version} save (${ath}, Agility's seat 14, ${wis}, ${inf})`;
      want(st.saveVersion === 15 && Object.keys(st.stats).join() === KEYS.join(), `${what}: loaded as v${st.saveVersion} with ${Object.keys(st.stats)}`);
      want(JSON.stringify(st.stats.ath) === JSON.stringify({ level: ath, xp: 7 }) && JSON.stringify(st.stats.int) === JSON.stringify({ level: 1, xp: 0 }) && JSON.stringify(st.stats.mnd) === JSON.stringify({ level: 1, xp: 0 }), `${what}: Athleticism ${JSON.stringify(st.stats.ath)}, Intelligence ${JSON.stringify(st.stats.int)}, Mindfulness ${JSON.stringify(st.stats.mnd)}`);
      want(st.rank === rank && st.rank === rankForTotalLevels(S.totalLevels()) && st.rank === oldRankOf(ath + 1 + wis + inf), `${what}: a ${st.rank} — ${S.totalLevels()} levels over five virtues make a ${rankForTotalLevels(S.totalLevels())}, and his four made a ${oldRankOf(ath + 1 + wis + inf)}`);
      want(st.history[0]?.statTrained === 'ath', `${what}: his old deed trains ${st.history[0]?.statTrained}`);
    }
  }
  // …and a v10 save one of whose four is missing, or is nothing (a hand edit, a damaged file): the recount counts
  // the levels that are there. The save is read — store() says so if it was thrown away — and what it held is his.
  for (const [what, rest] of [['Wisdom missing', {}], ['Wisdom nothing (null)', { wis: null }], ['Influence missing', { wis: { level: 6, xp: 0 }, inf: undefined }]]) {
    const stats = { ath: { level: 7, xp: 5 }, int: { level: 14, xp: 3 }, inf: { level: 6, xp: 0 }, ...rest };
    const st = store({ ...structuredClone(blank), saveVersion: 10, rank: 'King', coins: 37, stats, history: [{ date: '2026-01-01', questText: 'Lifted', statTrained: 'ath', type: 'daily' }] });
    want(st.saveVersion === 15 && st.coins === 37 && st.history[0]?.questText === 'Lifted' && JSON.stringify(st.stats.ath) === JSON.stringify({ level: 7, xp: 5 }), `a v10 save, ${what}: not read (v${st.saveVersion}, ${st.coins} coins, ${st.history.length} deeds, Athleticism ${JSON.stringify(st.stats.ath)})`);
    // (Athleticism 7, Intelligence set back to 1, the one of Wisdom and Influence that is there 6, the fifth 1)
    want(st.rank === rankForTotalLevels(7 + 1 + 6 + 1) && st.rank === 'Squire', `a v10 save, ${what}: a ${st.rank}, not the Squire the levels it has make`);
  }

  // A FIFTH VIRTUE MISSING OR MANGLED, at any version (a hand edit, a damaged file, a copy from another build): it
  // is a table with a whole level, 1 or more, and its XP — or the next deed counts his rank from no number at all
  // (a Peasant again), and a meric's art strikes for no number. The four beside it are not touched; what is good
  // of it is kept.
  const NONE = Symbol('missing');
  const mangled = [
    [NONE, { level: 1, xp: 0 }], [null, { level: 1, xp: 0 }], [7, { level: 1, xp: 0 }], ['meric', { level: 1, xp: 0 }], [true, { level: 1, xp: 0 }],
    [[], { level: 1, xp: 0 }], [[3, 40], { level: 1, xp: 0 }], [{}, { level: 1, xp: 0 }],
    [{ level: '4', xp: 0 }, { level: 1, xp: 0 }], [{ level: null, xp: 10 }, { level: 1, xp: 10 }], [{ level: 0, xp: 0 }, { level: 1, xp: 0 }], [{ level: -2, xp: 0 }, { level: 1, xp: 0 }],
    [{ level: 3 }, { level: 3, xp: 0 }], [{ xp: 50 }, { level: 1, xp: 50 }], [{ level: 2, xp: -5 }, { level: 2, xp: 0 }], [{ level: 2, xp: 'much' }, { level: 2, xp: 0 }],
    [{ level: 2.5, xp: 0 }, { level: 2, xp: 0 }], [{ level: [3], xp: 0 }, { level: 1, xp: 0 }], [{ level: 6, xp: 40 }, { level: 6, xp: 40 }],
  ];
  for (const version of [9, 10, 12, 14, 15, 16]) {
    for (const [mnd, then] of mangled) {
      const what = `v${version}, Mindfulness ${mnd === NONE ? 'missing' : JSON.stringify(mnd)}`;
      const four = version === 9 ? { str: { level: 7, xp: 5 }, agi: { level: 1, xp: 0 }, wis: { level: 6, xp: 0 }, inf: { level: 6, xp: 0 } } : oldStats([7, 1, 6, 6], [5, 0, 0, 0]);
      const st = store({ ...structuredClone(blank), saveVersion: version, rank: 'Squire', stats: mnd === NONE ? four : { ...four, mnd }, history: [] });
      // (v9 → v10 makes the table of virtues afresh from Strength, Agility, Wisdom and Influence: whatever stood
      // beside them is gone with the old table, and the fifth is added at its first level)
      const wanted = version < 10 ? { level: 1, xp: 0 } : then;
      const got = st.stats.mnd;
      const table = !!got && typeof got === 'object' && !Array.isArray(got);
      // (what was no table at all — a list, a word — leaves nothing of itself behind: a level and its XP, no more)
      const clean = (!!mnd && typeof mnd === 'object' && !Array.isArray(mnd)) || Object.keys(got ?? {}).sort().join() === 'level,xp';
      if (!want(table && clean && got.level === wanted.level && got.xp === wanted.xp, `${what}: loaded as ${JSON.stringify(got)}, not ${JSON.stringify(wanted)}`)) continue;
      const kept = JSON.parse(localStorage.getItem(SAVE_KEY)).stats.mnd;
      want(kept.level === wanted.level && kept.xp === wanted.xp, `${what}: put right, and saved as ${JSON.stringify(kept)}`);
      want(JSON.stringify(OLD_KEYS.map((k) => st.stats[k])) === JSON.stringify(OLD_KEYS.map((k) => oldStats([7, 1, 6, 6], [5, 0, 0, 0])[k])), `${what}: the four beside it were changed (${JSON.stringify(st.stats)})`);
      const levels = 20 + wanted.level;
      want(S.totalLevels() === levels && Number.isFinite(S.totalXp()) && S.virtueLevelOf('meric') === wanted.level && S.pathPower('meric') === 1 + (wanted.level - 1) * CONFIG.paths.powerPerLevel, `${what}: ${S.totalLevels()} levels, ${S.totalXp()} XP, the meric's virtue at ${S.virtueLevelOf('meric')} (power ${S.pathPower('meric')})`);
      S.addXp('mnd', 30);
      want(st.rank === rankForTotalLevels(levels) && st.rank === (levels >= 26 ? 'Knight' : 'Squire') && st.stats.mnd.xp === wanted.xp + 30 && st.stats.mnd.level === wanted.level, `${what}: after a deed of Mindfulness he is a ${st.rank} (${S.totalLevels()} levels), Mindfulness ${JSON.stringify(st.stats.mnd)}`);
    }
  }
}

section('every point of XP he has ever earned, his health by his title, the places he has stood in');
{
  // totalXp: what the levels he holds cost (level L took 100 × (1 + 2 + … + (L − 1))) and what he has toward the
  // next of each, all five virtues together — summed here level by level, not by the formula
  const cost = (level) => {
    let sum = 0;
    for (let l = 1; l < level; l++) sum += CONFIG.xpPerLevel * l;
    return sum;
  };
  seedSave([1, 1, 1, 1, 1]);
  want(S.totalXp() === 0, `a newcomer has earned ${S.totalXp()} XP`);
  let wrong = 0;
  for (let n = 0; n < 400; n++) {
    const lv = KEYS.map(() => 1 + Math.floor(rand() * 30));
    const xp = lv.map((l) => Math.floor(rand() * CONFIG.xpPerLevel * l));
    seedSave(lv, {}, xp);
    const sum = lv.reduce((a, l, i) => a + cost(l) + xp[i], 0);
    if (S.totalXp() !== sum && wrong++ < 3) faults.push(`totalXp at ${lv} (xp ${xp}) is ${S.totalXp()}, not ${sum}`);
  }
  // …and it is every point he was ever given: a man's deeds, virtue by virtue (the fifth among them), add up to it
  {
    const st = seedSave([1, 1, 1, 1, 1]);
    let given = 0;
    const by = Object.fromEntries(KEYS.map((k) => [k, 0]));
    for (let n = 0; n < 600; n++) {
      const key = pick(KEYS);
      const amount = pick([5, 10, 20, 40, 100, 160, 300]);
      S.addXp(key, amount);
      given += amount;
      by[key] += amount;
      if (!want(S.totalXp() === given, `after ${n + 1} deeds worth ${given} XP in all, totalXp is ${S.totalXp()}`)) break;
    }
    want(KEYS.every((k) => by[k] > 0 && cost(st.stats[k].level) + st.stats[k].xp === by[k]), `the XP of each virtue is not what its deeds gave it (${JSON.stringify(by)} / ${JSON.stringify(st.stats)})`);
    // a virtue alone moves it by its own XP, Mindfulness as any other
    const before = S.totalXp();
    S.addXp('mnd', 77);
    want(S.totalXp() === before + 77, `77 XP of Mindfulness moved totalXp by ${S.totalXp() - before}`);
    // never no number: a level or an XP a save wrote as something else counts as the first level, and as none
    st.stats.wis = { level: '9', xp: -40 };
    st.stats.inf = { level: 3.7, xp: 'much' };
    const odd = S.totalXp();
    want(Number.isFinite(odd) && odd === before + 77 - by.wis - by.inf + cost(3), `with a level written as a word and an XP below nothing, totalXp is ${odd} (Wisdom counted as its first level, Influence as its third)`);
  }

  // his health against a man's own: by his TITLE — the meric's the most, every other title's a man's own
  const st = seedSave([7, 4, 13, 9, 5], { training: { mentor: 'warin', since: 'x', title: 'wizard', learned: {}, keys: NULL6() } });
  want(CONFIG.paths.health.meric === 1.5 && Object.keys(CONFIG.paths.health).join() === 'meric', `the health table: ${JSON.stringify(CONFIG.paths.health)}`);
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    st.rank = rank;
    for (const title of PATH_ORDER) {
      st.training.title = title;
      want(S.healthShare() === (title === 'meric' ? CONFIG.paths.health.meric : 1), `a ${rank} titled ${title}: healthShare ${S.healthShare()}`);
    }
  }
  for (const title of ['sorcerer', '__proto__', 'constructor', 'toString', '', null, 7]) {
    st.training.title = title;
    want(S.healthShare() === 1, `a title of ${String(title)}: healthShare ${S.healthShare()}`);
  }
  // (a share that is no number, or none, is a man's own health: never none at all)
  st.training.title = 'meric';
  for (const bad of [0, -1, NaN, Infinity, '2', null]) {
    const was = CONFIG.paths.health.meric;
    CONFIG.paths.health.meric = bad;
    const share = S.healthShare();
    CONFIG.paths.health.meric = was;
    want(share === 1, `the meric's health set to ${String(bad)}: healthShare ${share}`);
  }
  // his title's, as it is settled: Mindfulness his strongest virtue → the Meric's health, and his coat
  const m = seedSave([3, 3, 3, 3, 9], { training: { mentor: 'idonea', since: 'x', title: 'wizard', learned: {}, keys: NULL6() } });
  want(m.training.title === 'meric' && S.healthShare() === CONFIG.paths.health.meric && S.armorShare() === CONFIG.paths.armor.meric[0], `Mindfulness the strongest: titled ${m.training.title}, health ${S.healthShare()}, his coat turns ${S.armorShare()}`);
  seedSave(SQUIRE);
  want(S.healthShare() === 1, `with no mentor: healthShare ${S.healthShare()}`);

  // the places he has stood in: kept from the day he has a mentor — short words, none twice, forty at most
  want(JSON.stringify(S.placesBeen()) === '[]' && S.notePlace('hovel') === false && !S.getState().training, 'a place was noted for a man with no mentor');
  const b = seedSave(SQUIRE);
  S.chooseMentor('basilia');
  want(JSON.stringify(S.placesBeen()) === '[]' && !('been' in b.training), `a new squire has stood in ${JSON.stringify(S.placesBeen())}`);
  emitted.length = 0;
  want(S.notePlace('hovel') === true && S.notePlace('yard') === true, 'a place could not be noted');
  want(JSON.stringify(S.placesBeen()) === JSON.stringify(['hovel', 'yard']) && JSON.stringify(stored()?.been) === JSON.stringify(['hovel', 'yard']), `the places noted: ${JSON.stringify(S.placesBeen())}, saved ${JSON.stringify(stored()?.been)}`);
  want(S.notePlace('hovel') === false && S.placesBeen().length === 2, 'a place was noted twice');
  for (const bad of ['', 'x'.repeat(25), null, undefined, 7, ['hovel'], { id: 'hovel' }]) want(S.notePlace(bad) === false && S.placesBeen().length === 2, `notePlace(${JSON.stringify(bad)}) was not refused`);
  want(S.notePlace('x'.repeat(24)) === true, 'a name of 24 letters was refused');
  const copy = S.placesBeen();
  copy.push('nowhere');
  want(S.placesBeen().length === 3 && !b.training.been.includes('nowhere'), 'placesBeen handed out the save’s own list');
  for (let i = 0; S.placesBeen().length < 40 && i < 60; i++) S.notePlace(`place-${i}`);
  want(S.placesBeen().length === 40 && S.notePlace('one-more') === false && S.placesBeen().length === 40 && stored()?.been?.length === 40, `forty places, and a forty-first: ${S.placesBeen().length} kept`);
}

// ---------- the title, against the rule as written ----------
// (stated afresh here from the design's words, not borrowed from paths.js)
function expectedTitle(stats, current, prefer) {
  const levelOf = (id) => stats[VIRTUE[id]].level;
  const top = Math.max(...PATH_ORDER.map(levelOf));
  const leaders = PATH_ORDER.filter((id) => levelOf(id) === top);
  if (current && leaders.includes(current)) return current; // a tie keeps the title held
  if (prefer && leaders.includes(prefer)) return prefer; // his mentor's own path, if among the strongest
  const toward = (id) => stats[VIRTUE[id]].xp / (CONFIG.xpPerLevel * stats[VIRTUE[id]].level);
  return [...leaders].sort((a, b) => toward(b) - toward(a) || PATH_ORDER.indexOf(a) - PATH_ORDER.indexOf(b))[0];
}

section('the title over every level a Squire can stand at, and a sample of every other rank');
{
  // (a Squire's five levels sum to 13 … 25: every such vector — C(25,5) − C(12,5) of them)
  const [squire, knight] = [CONFIG.ranks[1].totalLevels, CONFIG.ranks[2].totalLevels];
  const squireVectors = [];
  const most = knight - 1 - 4; // (the highest one virtue can stand with the other four at 1)
  for (let a = 1; a <= most; a++)
    for (let i = 1; i <= most; i++)
      for (let w = 1; w <= most; w++)
        for (let f = 1; f <= most; f++)
          for (let m = 1; m <= most; m++) {
            const sum = a + i + w + f + m;
            if (sum >= squire && sum < knight) squireVectors.push([a, i, w, f, m]);
          }
  want(squire === 13 && knight === 26 && squireVectors.length === 52338, `a Squire (from ${squire} levels to ${knight - 1}) can stand at ${squireVectors.length} level vectors, not 52,338`);
  const others = [];
  for (let n = 0; n < 40000; n++) {
    const lv = KEYS.map(() => 1 + Math.floor(rand() * 30));
    if (sumOf(lv) >= knight) others.push(lv);
  }
  const xps = [[0, 0, 0, 0, 0], [50, 50, 50, 50, 50], null]; // (null: a seeded spread of each level's XP)
  // (a title held that is no path any more — a save's 'sorcerer' — is as none held: chosen anew)
  const helds = [null, ...PATH_ORDER, 'sorcerer'];
  let checked = 0;
  let wrong = 0;
  const led = Object.fromEntries(PATH_ORDER.map((id) => [id, 0]));
  for (const lv of [...squireVectors, ...others]) {
    for (const xpPattern of xps) {
      const xp = xpPattern ?? lv.map((l) => Math.floor(rand() * CONFIG.xpPerLevel * l));
      const stats = statsOf(lv, xp);
      for (const current of helds) {
        for (const prefer of [null, ...PATH_ORDER]) {
          checked++;
          const got = P.titleOf(stats, current, prefer);
          const held = PATH_ORDER.includes(current) ? current : null;
          if (got !== expectedTitle(stats, held, prefer) && wrong++ < 5) faults.push(`titleOf(${lv} xp ${xp}, held ${current}, mentor's ${prefer}) = ${got}, not ${expectedTitle(stats, held, prefer)}`);
          if (current === null && prefer === null) led[got] = (led[got] ?? 0) + 1;
        }
      }
    }
  }
  console.log(`  ${checked.toLocaleString()} titles (${squireVectors.length.toLocaleString()} Squire vectors, ${others.length.toLocaleString()} others), ${wrong} wrong`);
  // (every one of the five is somebody's title — the fifth virtue's among them — and nothing else ever is)
  want(PATH_ORDER.every((id) => led[id] > 1000) && Object.keys(led).length === 5, `the titles given with none held and none preferred: ${JSON.stringify(led)}`);
  // the cases a reader would think of first
  const T = (lv, current, prefer, xp) => P.titleOf(statsOf(lv, xp), current, prefer);
  want(T([3, 3, 3, 3, 3], null, 'wizard') === 'wizard', 'a five-way tie at the choosing: not his mentor’s own path');
  want(T([3, 3, 3, 3, 3], null, 'meric') === 'meric', 'a five-way tie at the choosing: not Elder Oswin’s own path for his squire');
  want(T([3, 3, 3, 3, 3], null, null) === 'sword', 'a five-way tie with nothing to prefer: not the first path in order');
  want(T([3, 3, 3, 3, 3], 'dragic', 'wizard') === 'dragic' && T([3, 3, 3, 3, 3], 'meric', 'wizard') === 'meric', 'a tie did not keep the title held');
  want(T([5, 3, 3, 3, 3], 'dragic', 'wizard') === 'sword', 'a virtue strictly stronger did not take the title');
  want(T([3, 3, 3, 3, 5], 'sword', 'wizard') === 'meric', 'Mindfulness strictly the strongest did not take the title: the Meric’s');
  want(T([3, 3, 3, 5, 3], 'sword', 'wizard') === 'dragic', 'Influence strictly the strongest did not take the title: the Dragic’s (it was the sorcerer’s)');
  want(T([5, 5, 3, 3, 3], null, 'dragic', [0, 60, 0, 0, 0]) === 'artificer', 'a first title among two tied: not the one with more XP toward its next level');
  want(T([5, 5, 3, 3, 3], null, 'dragic', [0, 0, 0, 0, 0]) === 'sword', 'a first title among two tied and level in XP: not the first in order');
  want(T([3, 3, 3, 5, 5], null, 'sword', [0, 0, 0, 10, 90]) === 'meric' && T([3, 3, 3, 5, 5], null, 'sword') === 'dragic', 'the last two paths tied: not the one with more XP toward its next level, then the first in order');
  want(T([4, 8, 4, 4, 4], null, 'sword', [399, 0, 0, 0, 0]) === 'artificer', 'XP toward a level counted as a level');
  // a title that is no path (the id 'sorcerer' is gone): never kept, never given
  want(!Object.hasOwn(PATHS, 'sorcerer') && T([3, 3, 3, 9, 3], 'sorcerer', null) === 'dragic', 'a sorcerer whose Influence leads is not the Dragic');
  want(T([9, 3, 3, 9, 3], 'sorcerer', 'sword') === 'sword' && T([9, 3, 3, 9, 3], 'sorcerer', 'dragic') === 'dragic', 'a sorcerer’s title at a tie was kept, or not chosen anew by his mentor’s own path');
}

section('settleTitle as he levels, in the test world, and at a load');
{
  for (const mentor of MASTER_ORDER) {
    const st = seedSave(SQUIRE);
    want(S.chooseMentor(mentor), `${mentor}: a Squire could not choose him`);
    want(st.training.title === CONFIG.masters[mentor].path, `${mentor}: a five-way tie at the choosing gave the title ${st.training.title}, not his own path's`);
    want(!st.history.some((h) => h?.type === 'title'), `${mentor}: the first title was written down as a change`);
    let changes = 0;
    for (let n = 0; n < 400; n++) {
      const key = pick(KEYS);
      const amount = pick([5, 10, 20, 40, 100, 160, 300]);
      const before = st.training.title;
      const want_ = expectedTitle((() => {
        const after = structuredClone(st.stats);
        after[key].xp += amount;
        while (after[key].xp >= CONFIG.xpPerLevel * after[key].level) {
          after[key].xp -= CONFIG.xpPerLevel * after[key].level;
          after[key].level += 1;
        }
        return after;
      })(), before, CONFIG.masters[mentor].path);
      const lines = st.history.length;
      emitted.length = 0;
      S.addXp(key, amount);
      const now = st.training.title;
      if (!want(now === want_, `${mentor}: after +${amount} ${key} the title is ${now}, not ${want_}`)) break;
      if (now !== before) {
        changes++;
        const h = st.history.at(-1);
        want(st.history.length === lines + 1 && h?.type === 'title' && h?.statTrained === null, `${mentor}: a change of title was not written once to the history (${JSON.stringify(h)})`);
        const path = PATHS[now];
        want(h?.questText === `Became ${P.an(path.name)}: ${S.STAT_NAMES[path.virtue]} is now his strongest virtue`, `${mentor}: the title's line reads “${h?.questText}”`);
        const order = emitted.filter((r) => r === 'stats' || r === 'title' || r === 'coronation');
        want(order[0] === 'stats' && order[1] === 'title' && order.filter((r) => r === 'title').length === 1, `${mentor}: a change of title was told ${JSON.stringify(emitted)}`);
      } else {
        want(!emitted.includes('title') && !st.history.slice(lines).some((h) => h?.type === 'title'), `${mentor}: no change, and yet ${JSON.stringify(emitted)}`);
      }
      if (st.rank === 'King') break;
    }
    want(changes > 0, `${mentor}: 400 deeds and his title never changed (the walk proves nothing)`);
  }
  // the crown and a title won by one deed: 'stats', then 'title', then 'coronation' — and the crown's own line first
  {
    const st = seedSave([16, 17, 18, 17, 1], { coronationAt: null });
    want(st.rank === 'Lord' && S.totalLevels() === CONFIG.ranks[4].totalLevels - 2, `${S.totalLevels()} levels over five virtues, a ${st.rank}: not a Lord two levels short of the crown`);
    S.chooseMentor('basilia');
    want(st.training.title === 'wizard', `a man whose Wisdom leads was titled ${st.training.title}`);
    emitted.length = 0;
    S.addXp('inf', 1700 + 1800); // (Influence 17 → 19: past Wisdom's 18, and the 71st level of his five virtues)
    want(st.rank === 'King' && st.stats.inf.level === 19 && S.totalLevels() === CONFIG.ranks[4].totalLevels, `${st.rank} with Influence ${st.stats.inf.level} and ${S.totalLevels()} levels, not a King at 19 and ${CONFIG.ranks[4].totalLevels}, after the last deed`);
    want(st.training.title === 'dragic', `Influence past every other virtue: titled ${st.training.title}, not the Dragic`);
    want(JSON.stringify(emitted) === JSON.stringify(['stats', 'title', 'coronation']), `the crown and a new title told as ${JSON.stringify(emitted)}`);
    const types = st.history.slice(-2).map((h) => h.type);
    want(types[0] === 'coronation' && types[1] === 'title', `the crown and the title written as ${types}`);
  }
  // no mentor: no title, nothing told
  {
    const st = seedSave(SQUIRE);
    S.addXp('wis', 2000);
    want(!st.training && !emitted.includes('title') && S.titlePath() === null, 'a man with no mentor was given a title');
  }
  // the test world: levels set by hand, then commit('stats') (and only then)
  {
    const st = seedSave(SQUIRE);
    S.chooseMentor('warin');
    st.stats.wis = { level: 9, xp: 0 };
    emitted.length = 0;
    S.commit('training');
    want(st.training.title === 'sword' && !emitted.includes('title'), `commit('training') settled the title (${st.training.title}, ${JSON.stringify(emitted)})`);
    emitted.length = 0;
    S.commit('stats');
    want(st.training.title === 'wizard' && st.history.at(-1)?.type === 'title', `commit('stats') left the title ${st.training.title}`);
    want(JSON.stringify(emitted) === JSON.stringify(['stats', 'title']), `commit('stats') told ${JSON.stringify(emitted)}`);
    want(stored()?.title === 'wizard', `the title settled by commit('stats') was not saved (${stored()?.title})`);
    // two virtues set past his title at once: the title chosen anew is his mentor's own path among them
    for (const [mentor, virtue] of [['basilia', 'inf'], ['oswin', 'mnd']]) {
      const b = seedSave([5, 3, 3, 3, 3]);
      S.chooseMentor(mentor);
      want(b.training.title === 'sword', `Athleticism 5 against four 3s gave the title ${b.training.title}`);
      b.stats.wis = { level: 9, xp: 0 };
      b.stats[virtue] = { level: 9, xp: 0 };
      S.commit('stats');
      want(b.training.title === CONFIG.masters[mentor].path, `Wisdom and ${S.STAT_NAMES[virtue]} set past his title together: ${b.training.title}, not his mentor's own (${CONFIG.masters[mentor].path})`);
    }
  }
  // settleTitle itself (the glue may call it): → the new title, told and kept once; then null
  {
    const st = seedSave(SQUIRE);
    S.chooseMentor('gervase');
    st.stats.ath = { level: 12, xp: 0 };
    emitted.length = 0;
    const lines = st.history.length;
    want(S.settleTitle() === 'sword' && st.training.title === 'sword', `settleTitle() after Athleticism 12 by hand: ${st.training.title}`);
    want(JSON.stringify(emitted) === JSON.stringify(['title']) && st.history.length === lines + 1 && stored()?.title === 'sword', `settleTitle() told ${JSON.stringify(emitted)}, wrote ${st.history.length - lines} lines, saved ${stored()?.title}`);
    emitted.length = 0;
    want(S.settleTitle() === null && emitted.length === 0 && st.history.length === lines + 1, 'settleTitle() with nothing to change told something');
  }
  // at a load: put right, and nothing told
  {
    const st = seedSave([3, 3, 9, 3], { training: { mentor: 'warin', since: 'x', title: 'sword', learned: {}, keys: NULL6() } });
    want(st.training.title === 'wizard', `a load left a title that was passed (${st.training.title})`);
    want(!st.history.some((h) => h?.type === 'title'), 'a load wrote a change of title into the history');
    const tie = seedSave([9, 3, 9, 3], { training: { mentor: 'idonea', since: 'x', title: 'sword', learned: {}, keys: NULL6() } });
    want(tie.training.title === 'sword', `a load took a tied title away (${tie.training.title})`);
    const fifth = seedSave([3, 3, 3, 3, 9], { training: { mentor: 'warin', since: 'x', title: 'sword', learned: {}, keys: NULL6() } });
    want(fifth.training.title === 'meric' && !fifth.history.some((h) => h?.type === 'title'), `a load left a title Mindfulness had passed (${fifth.training.title}), or told of it`);
    // The sorcerer's title is no title now ('sorcerer' is no path: Influence grows the dragic): chosen anew at the
    // load, by the rule for a first title — his strongest virtue's, his mentor's own path among those tied, then
    // the most XP toward a level, then the paths' order — and nothing is told. From a save of this build and from
    // one the build before the fifth virtue wrote (which is where such a title was written).
    for (const [what, seed] of [['a save of this build', seedSave], ['a v14 save', seedOld]]) {
      const was = (mentor, lv4, xp) => seed(lv4, { training: { mentor, since: 'x', title: 'sorcerer', learned: { wild: 'd', push: 'd' }, keys: ['wild', 'push', null, null, null, null] } }, xp);
      for (const [mentor, lv4, xp, title, why] of [
        ['basilia', [3, 3, 3, 9], undefined, 'dragic', 'Influence leads: the Dragic'],
        ['warin', [3, 3, 3, 9], undefined, 'dragic', 'Influence leads, whoever his mentor: the Dragic'],
        ['basilia', [9, 3, 3, 9], undefined, 'dragic', 'a tie, his mentor Lady Basilia: her own kind'],
        ['warin', [9, 3, 3, 9], undefined, 'sword', 'a tie, his mentor Sir Warin: his own kind'],
        ['idonea', [9, 3, 3, 9], [0, 0, 0, 500], 'dragic', 'a tie neither his mentor’s: the more XP toward a level'],
        ['idonea', [9, 3, 3, 9], undefined, 'sword', 'a tie neither his mentor’s, level in XP: the first in order'],
        ['gervase', [3, 3, 12, 9], undefined, 'wizard', 'Wisdom has passed Influence: the Wizard'],
      ]) {
        const t = was(mentor, lv4, xp);
        want(t.training?.title === title, `${what}, a sorcerer’s title (${why}): ${t.training?.title}, not ${title}`);
        want(!t.history.some((h) => h?.type === 'title'), `${what}, a sorcerer’s title (${why}): the load told of the change`);
        want(JSON.stringify(t.training?.learned) === JSON.stringify({ wild: 'd', push: 'd' }) && JSON.stringify(t.training?.keys) === JSON.stringify(['wild', 'push', null, null, null, null]), `${what}, a sorcerer’s title: his sorcery (the wizard's arts now) was not kept on its keys (${JSON.stringify(t.training)})`);
        want(JSON.stringify(stored()?.title) === JSON.stringify(title), `${what}, a sorcerer’s title (${why}): the title put right was not saved (${stored()?.title})`);
      }
    }
  }
}

section('the mentor: chosen once, from Squire, by name');
{
  let st = seedSave([1, 1, 1, 1, 1]);
  want(!S.canChooseMentor() && !S.chooseMentor('warin') && !st.training, 'a Peasant chose a mentor');
  // (a level short of Squire, over five virtues: twelve levels made a Squire of four)
  st = seedSave([3, 3, 3, 2, 1]);
  want(st.rank === 'Peasant' && !S.canChooseMentor() && !S.chooseMentor('oswin') && !st.training, 'a man of twelve levels over five virtues — a Peasant still — chose a mentor');
  st = seedSave(SQUIRE);
  want(MASTER_ORDER.join() === 'warin,idonea,gervase,basilia,oswin' && MASTER_ORDER.map((id) => CONFIG.masters[id].path).join() === PATH_ORDER.join(), `the five masters, each his own kind in the paths' order: ${MASTER_ORDER} / ${PATH_ORDER}`);
  for (const bad of ['__proto__', 'constructor', 'toString', 'hasOwnProperty', 'Warin', 'sir', 'sorcerer', 'meric', 'dragic', '', null, undefined, 7, {}, ['warin']]) {
    want(!S.chooseMentor(bad) && !st.training, `a mentor was taken by the name ${String(bad)}`);
  }
  want(S.canChooseMentor() && S.chooseMentor('idonea'), 'a Squire could not choose Dame Idonea');
  const t = st.training;
  want(t.mentor === 'idonea' && typeof t.since === 'string' && JSON.stringify(t.learned) === '{}' && JSON.stringify(t.keys) === JSON.stringify(NULL6()), `the training written at the choosing: ${JSON.stringify(t)}`);
  want(!('focus' in t), 'a spellcaster was handed at the choosing (it comes with the first spell)');
  const h = st.history.at(-1);
  want(h?.type === 'mentor' && h?.statTrained === null && h?.questText === 'Became the squire of Dame Idonea', `the choosing's line: ${JSON.stringify(h)}`);
  want(JSON.stringify(stored()) === JSON.stringify(t), 'the choosing was not saved');
  want(emitted.includes('training') && !emitted.includes('title'), `the choosing told ${JSON.stringify(emitted)}`);
  want(!S.canChooseMentor() && !S.chooseMentor('warin') && st.training.mentor === 'idonea', 'a mentor was chosen twice');
  want(S.mentorId() === 'idonea' && S.titlePath() === 'wizard' && S.getTraining() === st.training, 'the training is not read back as written');
  // an older save already past Squire may still choose
  st = seedSave([12, 12, 12, 12, 12]);
  want(S.canChooseMentor() && S.chooseMentor('gervase') && st.training.title === 'artificer', 'a Lord with no mentor could not choose one');
  // the fifth master, like the other four
  st = seedSave(SQUIRE);
  want(S.chooseMentor('oswin') && S.mentorId() === 'oswin' && S.titlePath() === 'meric' && st.history.at(-1)?.questText === 'Became the squire of Elder Oswin', `Elder Oswin's squire: ${JSON.stringify(st.training)} / “${st.history.at(-1)?.questText}”`);
  for (const id of MASTER_ORDER) want(masterWho(id) === `${CONFIG.masters[id].honor} ${CONFIG.masters[id].name}`, `masterWho(${id}) = ${masterWho(id)}`);
}

section('learnArt: what is refused, what is kept');
{
  let st = seedSave(SQUIRE);
  want(S.learnArt('lunge') === false, 'an art was learned with no mentor');
  S.chooseMentor('basilia');
  emitted.length = 0;
  for (const bad of ['spark', 'falling', 'nothing', 'sorcerer', '__proto__', 'constructor', 'toString', '', null, 7]) want(S.learnArt(bad) === false, `learnArt(${String(bad)}) was not refused`);
  want(S.learnArt('whirl') === false, 'Whirlwind was learned before the Lunge (a path’s arts come in their order)');
  want(S.learnArt('rising') === false, 'the Rising Cut was learned out of order and at Athleticism 3');
  // One Kind Each: a master teaches his own kind and no other — Lady Basilia, his mentor, no cut
  for (const id of MASTER_ORDER.filter((q) => CONFIG.masters[q].path !== 'sword')) want(S.learnArt('lunge', id) === false, `${masterWho(id)} taught the Lunge (each master teaches his own kind only)`);
  let r = S.learnArt('lunge', 'warin');
  want(r && r.key === 1 && st.training.keys[0] === 'lunge', `the first art did not go on key 1 (${JSON.stringify(r)})`);
  // (the lesson is Sir Warin's, the sword's master, though Lady Basilia is his mentor)
  want(st.history.at(-1)?.questText === 'Learned Lunge from Sir Warin' && st.history.at(-1)?.type === 'lesson', `the lesson's line: ${st.history.at(-1)?.questText}`);
  want(emitted.includes('training'), 'a lesson told nothing');
  want(S.learnArt('lunge') === false, 'an art was learned twice');
  r = S.learnArt('whirl');
  want(r && r.key === 2, `Whirlwind (Athleticism 3) did not go on key 2 (${JSON.stringify(r)})`);
  want(S.learnArt('rising') === false, 'the Rising Cut was taught at Athleticism 3 (it wants 5)');
  // the wand comes into his hand with the first spell, and only then
  want(S.focusInHand() === null && !('focus' in (st.training ?? {})), 'a spellcaster in hand before any spell');
  // (the wizard's twelve in their order — sorcery among them now: the Wild Bolt is the second, before the Frost Shard)
  want(S.learnArt('wild') === false && S.learnArt('frost') === false, 'a wizard’s second or third art was learned before the Firebolt');
  r = S.learnArt('firebolt');
  want(r && r.key === 3 && S.focusInHand() === 'wand', `the first spell did not put the wand in his hand (${S.focusInHand()})`);
  want(S.learnArt('frost') === false, 'the Frost Shard was learned before the Wild Bolt (the wizard’s arts come in their order)');
  S.setFocus('book');
  // (sorcery is the wizard's now, and Dame Idonea's to teach: Lady Basilia, who taught it, teaches the dragic's)
  want(S.learnArt('wild', 'basilia') === false, 'Lady Basilia taught the Wild Bolt (a wizard’s spell now, and Dame Idonea’s to teach)');
  r = S.learnArt('wild', 'idonea');
  want(r && r.key === 4 && st.history.at(-1)?.questText === 'Learned Wild Bolt from Dame Idonea', `the Wild Bolt — a wizard's art, Dame Idonea's to teach — went on key ${r?.key}: “${st.history.at(-1)?.questText}”`);
  want(S.focusInHand() === 'book', 'a second spell took the book out of his hand');
  // devices: taught, waiting at the bench, built
  want(S.setArtToBuild('crossbow') && S.artToBuild() === 'crossbow', 'the Crossbow could not be set to wait at the bench');
  want(S.learnArt('frost') && S.learnArt('mindspeech', 'basilia'), 'a wizard’s or a dragic’s art was held back by a device waiting (only devices are)');
  want(st.history.at(-1)?.questText === 'Learned Mind Speech from Lady Basilia', `the dragic's first lesson: “${st.history.at(-1)?.questText}”`);
  want(S.learnArt('push') === false, 'the Force Push was taught at Wisdom 3 (it wants 4)');
  r = S.learnArt('crossbow');
  want(r && r.key === null, `the Crossbow, built with all six keys full, went on key ${r?.key}`);
  want(st.training.learned.crossbow && S.artToBuild() === null && !('building' in (st.training ?? {})), 'the device built is still waiting at the bench');
  want(JSON.stringify(st.training.keys) === JSON.stringify(['lunge', 'whirl', 'firebolt', 'wild', 'frost', 'mindspeech']), `the keys: ${st.training.keys}`);
  want(JSON.stringify(stored()) === JSON.stringify(st.training), 'the lessons were not saved');
  want(!S.setArtToBuild('crossbow') && S.artToBuild() === null, 'a device already built was set to wait at the bench');
  st.training.building = 'crossbow'; // (by hand)
  want(S.artToBuild() === null, 'a device already built is read as waiting at the bench');
  delete st.training.building;
  want(S.setArtToBuild('caltrops'), 'Caltrops could not be set to wait');
  st.stats.int = { level: 9, xp: 0 }; // (hand-set: the next device would be ready)
  st.training.building = 'snare'; // (a second device as if waiting: the rule, not the talk)
  want(S.learnArt('caltrops') === false, 'a device was learned while another waits at the bench');
  st.training.building = 'caltrops';
  want(S.learnArt('caltrops') && S.artToBuild() === null, 'the device that waits could not be built');
  // (the meric's, the fifth kind: by Mindfulness, from Elder Oswin)
  r = S.learnArt('mend', 'oswin');
  want(r && r.key === null && st.history.at(-1)?.questText === 'Learned Mending from Elder Oswin', `the meric's first lesson: ${JSON.stringify(r)} “${st.history.at(-1)?.questText}”`);
  // (every numbered art he knows, the paths in their order — the five of them — and each path's in its own)
  want(S.artsKnown().map((a) => a.id).join() === 'lunge,whirl,firebolt,wild,frost,crossbow,caltrops,mindspeech,mend', `artsKnown: ${S.artsKnown().map((a) => a.id)}`);
  // each art by its OWN virtue, not his title's: titled Swordsman (Athleticism 9), Wisdom 3, and Intelligence,
  // Influence and Mindfulness 1
  st = seedSave([9, 1, 3, 1, 1]);
  S.chooseMentor('warin');
  want(st.training.title === 'sword', `Athleticism 9 against 1, 3, 1 and 1: titled ${st.training.title}`);
  for (const id of ['lunge', 'whirl', 'rising', 'edge', 'firebolt', 'wild', 'frost', 'crossbow', 'mindspeech', 'mend']) want(S.learnArt(id), `${id}: refused, though its own virtue has reached its level`);
  for (const id of ['flash', 'push', 'caltrops', 'shadowstep', 'vines']) want(S.learnArt(id) === false, `${id}: taught before its own virtue reached its level (by his title's virtue?)`);
  st.stats.int = { level: 3, xp: 0 };
  want(S.learnArt('caltrops') && S.learnArt('push') === false, 'Intelligence 3 did not open the Caltrops alone');
  st.stats.mnd = { level: 3, xp: 0 };
  want(S.learnArt('shadowstep') === false && S.learnArt('vines') && S.learnArt('absorb') === false, 'Mindfulness 3 did not open the Binding Vines alone (the dragic’s Shadow Step wants Influence 2, Absorb Mindfulness 5)');
  st.stats.inf = { level: 2, xp: 0 };
  want(S.learnArt('hush') === false && S.learnArt('shadowstep') && S.learnArt('hush') === false, 'Influence 2 did not open the Shadow Step alone (the Hush wants 3, and comes after it)');
  // What was sorcery is the wizard's, by WISDOM: Influence opens none of it. And a path's arts come in their order
  // however high its virtue stands: every path's whole list, each learned in turn and none out of it.
  const SORCERY = ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest'];
  want(SORCERY.every((id) => P.artById(id)?.path === 'wizard' && PATHS[P.artById(id).path].virtue === 'wis'), 'what was sorcery is not the wizard’s, by Wisdom');
  st = seedSave([1, 1, 1, 20, 1]);
  S.chooseMentor('basilia');
  want(S.learnArt('firebolt', 'idonea') && P.nextOf('wizard', st.training.learned)?.id === 'wild', 'the Wild Bolt is not the wizard’s next art after the Firebolt');
  want(S.learnArt('wild') === false && S.learnArt('wild', 'idonea') === false, 'the Wild Bolt (Wisdom 2) was taught by Influence 20 at Wisdom 1');
  want(P.teachable(P.levelsOf(st.stats), st.training.learned).every((a) => a.path !== 'wizard'), 'at Wisdom 1 and Influence 20 a master has a spell to teach beyond the first');
  st = seedSave([1, 1, 20, 1, 1]);
  S.chooseMentor('basilia');
  for (const art of P.artsOf('wizard')) want(S.learnArt(art.id, 'idonea'), `${art.name}: refused at Wisdom 20 and Influence 1 (every spell grows from Wisdom)`);
  want(SORCERY.every((id) => st.training.learned[id]) && S.learnArt('mindspeech', 'basilia') && S.learnArt('shadowstep', 'basilia') === false, 'Wisdom 20 at Influence 1: the old sorcery not all learned, or the dragic’s Shadow Step (Influence 2) taught by it');
  st = seedSave([20, 20, 20, 20, 20]);
  S.chooseMentor('oswin');
  const sizes = { sword: 6, wizard: 12, artificer: 6, dragic: 11, meric: 6 };
  want(PATH_ORDER.every((id) => P.artsOf(id).length === sizes[id]) && P.allNumbered().length === 41, `the arts a path: ${PATH_ORDER.map((id) => `${id} ${P.artsOf(id).length}`)} — ${P.allNumbered().length} in all`);
  for (const id of PATH_ORDER) {
    const arts = P.artsOf(id);
    const master = MASTER_ORDER.find((q) => CONFIG.masters[q].path === id);
    for (let i = 0; i < arts.length; i++) {
      const later = arts.slice(i + 1).filter((a) => S.learnArt(a.id, master) !== false);
      want(!later.length, `${id}: ${later.map((a) => a.name)} learned before the ${arts[i].name}`);
      want(S.learnArt(arts[i].id, master), `${id}: the ${arts[i].name}, the next of its path at level 20, was refused its own master`);
    }
  }
  want(S.artsKnown().length === 41 && JSON.stringify(st.training.keys) === JSON.stringify(P.artsOf('sword').map((a) => a.id)), `all 41 arts learned: ${S.artsKnown().length} known, the keys ${st.training.keys}`);
  // whoever his mentor is, a lesson is named by the master of its own kind — and taught by him alone
  for (const id of MASTER_ORDER) {
    st = seedSave(SQUIRE);
    S.chooseMentor(id);
    for (const other of MASTER_ORDER) {
      const first = P.artsOf(CONFIG.masters[other].path)[0];
      for (const not of MASTER_ORDER.filter((q) => q !== other)) want(S.learnArt(first.id, not) === false, `${id}'s squire was taught the ${first.name} by ${masterWho(not)}`);
      want(S.learnArt(first.id, other), `${id}'s squire could not be taught the ${first.name} by ${masterWho(other)}`);
      const by = `Learned ${first.name} from ${masterWho(other)}`; // (a device too: built at the bench, taught by him)
      want(st.history.at(-1)?.questText === by, `${id}'s squire, taught by ${other}: the lesson line is “${st.history.at(-1)?.questText}”`);
    }
  }
}

section('the keys');
{
  const st = seedSave([12, 12, 12, 12], { training: { mentor: 'warin', since: 'x', title: 'sword', learned: { lunge: 'd', whirl: 'd', firebolt: 'd', crossbow: 'd' }, keys: ['lunge', null, 'firebolt', null, null, null] } });
  want(S.firstEmptyKey() === 2, `the first empty key is ${S.firstEmptyKey()}`);
  const copy = S.keysOf();
  copy[0] = 'nonsense';
  want(st.training.keys[0] === 'lunge', 'keysOf handed out the save’s own list');
  emitted.length = 0;
  want(S.setKey(2, 'whirl') && st.training.keys[1] === 'whirl', 'Whirlwind could not be put on key 2');
  want(emitted.includes('training') && stored()?.keys[1] === 'whirl', `a key set was not told (${JSON.stringify(emitted)}) or not saved`);
  want(S.setKey(2, 'firebolt') && JSON.stringify(st.training.keys.slice(0, 3)) === JSON.stringify(['lunge', 'firebolt', 'whirl']), `a swap went wrong: ${st.training.keys}`);
  want(S.setKey(1, 'lunge') && st.training.keys[0] === 'lunge', 'an art put on its own key changed something');
  for (const [k, id] of [[0, 'lunge'], [7, 'lunge'], [1.5, 'lunge'], ['1', 'lunge'], [1, 'frost'], [1, 'spark'], [1, '__proto__'], [1, 'toString'], [1, undefined]]) {
    want(!S.setKey(k, id), `setKey(${k}, ${id}) was not refused`);
  }
  want(S.setKey(2, null) && st.training.keys[1] === null && S.firstEmptyKey() === 2, 'a key could not be emptied');
  // full keys: a new art is learned but not carried
  st.training.keys = ['lunge', 'whirl', 'firebolt', 'crossbow', null, null];
  st.stats.ath.level = 12;
  S.learnArt('rising');
  S.learnArt('edge');
  want(S.firstEmptyKey() === null, 'six arts on six keys, and a key still empty');
  const r = S.learnArt('flash');
  want(r && r.key === null && st.training.learned.flash && !st.training.keys.includes('flash'), `a seventh art went on a key: ${JSON.stringify(r)} ${st.training.keys}`);
  // a stale key (an art he no longer knows, put there by hand) reads as empty to the next load
  st.training.keys[0] = 'storm';
  S.commit('training');
  const again = seedSave([12, 12, 12, 12], { training: structuredClone(st.training) });
  want(again.training.keys[0] === null, `a load kept an unlearned art on a key (${again.training.keys[0]})`);
  // no mentor: six empty keys and none to fill
  seedSave(SQUIRE);
  want(JSON.stringify(S.keysOf()) === JSON.stringify(NULL6()) && S.firstEmptyKey() === null && !S.setKey(1, null), 'a man with no mentor has keys');
}

section('what the masters can teach, and what comes next, over seeded levels');
{
  let n = 0;
  for (let i = 0; i < 20000; i++) {
    const levels = Object.fromEntries(KEYS.map((k) => [k, 1 + Math.floor(rand() * 20)]));
    const learned = {};
    for (const id of PATH_ORDER) {
      const arts = P.artsOf(id);
      const known = Math.floor(rand() * (arts.length + 1)); // (a path's arts are learned in their order: none … all of them)
      for (const a of arts.slice(0, known)) learned[a.id] = 'd';
    }
    const devices = P.artsOf('artificer').filter((a) => !learned[a.id]);
    const building = rand() < 0.4 && devices.length ? pick(devices).id : null;
    const teach = P.teachable(levels, learned, building).map((a) => a.id);
    const come = P.upcoming(levels, learned);
    const wantTeach = [];
    const wantCome = [];
    for (const id of PATH_ORDER) {
      const next = P.artsOf(id).find((a) => !learned[a.id]);
      if (!next) continue;
      const lv = levels[VIRTUE[id]];
      if (lv >= next.level) {
        if (!(building && P.builtAtBench(next))) wantTeach.push(next.id);
      } else wantCome.push(`${next.id}:${id}:${VIRTUE[id]}:${next.level}`);
    }
    n++;
    if (!want(teach.join() === wantTeach.join(), `teachable(${JSON.stringify(levels)}, ${Object.keys(learned)}, ${building}) = ${teach}, not ${wantTeach}`)) break;
    if (!want(come.map((c) => `${c.art.id}:${c.path}:${c.virtue}:${c.level}`).join() === wantCome.join(), `upcoming = ${come.map((c) => c.art.id)}, not ${wantCome}`)) break;
    // One Kind Each: what ONE master can teach is his own path's share of it, and what comes next of his kind
    let own = true;
    for (const id of PATH_ORDER) {
      const his = P.teachable(levels, learned, building, id).map((a) => a.id).join();
      const next = P.upcoming(levels, learned, id).map((c) => c.art.id).join();
      own &&= his === wantTeach.filter((q) => P.artById(q).path === id).join() && next === wantCome.filter((q) => q.split(':')[1] === id).map((q) => q.split(':')[0]).join();
    }
    if (!want(own, `one master's share of teachable or upcoming(${JSON.stringify(levels)}, ${Object.keys(learned)}, ${building}) is not his own path's`)) break;
  }
  console.log(`  ${n.toLocaleString()} level vectors and learned sets`);
  // a new Squire is ready at once for every path's first art (every virtue starts at 1) — five of them now
  const ones = { ath: 1, int: 1, wis: 1, inf: 1, mnd: 1 };
  want(P.teachable(ones, {}).map((a) => a.id).join() === 'lunge,firebolt,crossbow,mindspeech,mend', `a new squire is not ready for the five first arts: ${P.teachable(ones, {}).map((a) => a.id)}`);
  want(P.teachable(ones, {}, 'crossbow').map((a) => a.id).join() === 'lunge,firebolt,mindspeech,mend', 'a device waiting held back more than devices');
  // …and what comes after, for each: the second art of its path, by its own virtue
  want(P.upcoming(ones, { lunge: 'd', firebolt: 'd', crossbow: 'd', mindspeech: 'd', mend: 'd' }).map((c) => `${c.art.id} ${c.virtue} ${c.level}`).join() === 'whirl ath 3,wild wis 2,caltrops int 3,shadowstep inf 2,vines mnd 3', `what comes next for a squire who knows the five first arts: ${P.upcoming(ones, { lunge: 'd', firebolt: 'd', crossbow: 'd', mindspeech: 'd', mend: 'd' }).map((c) => `${c.art.id} ${c.virtue} ${c.level}`)}`);
  // levels read from a save that has no fifth virtue (an older reader's table): the meric's arts are not his yet, and nothing throws
  want(P.teachable({ ath: 1, int: 1, wis: 1, inf: 1 }, {}).map((a) => a.id).join() === 'lunge,firebolt,crossbow,mindspeech', 'levels with no Mindfulness among them: a meric’s art was offered, or another withheld');
  want(JSON.stringify(P.levelsOf(statsOf([2, 3, 4, 5, 6]))) === JSON.stringify({ ath: 2, int: 3, wis: 4, inf: 5, mnd: 6 }), `levelsOf: ${JSON.stringify(P.levelsOf(statsOf([2, 3, 4, 5, 6])))}`);
}

section('devices, spellcasters, outfits and power — for anyone with a mentor');
{
  const st = seedSave([7, 4, 13, 9], { training: { mentor: 'warin', since: 'x', title: 'sword', learned: { lunge: 'd' }, keys: ['lunge', null, null, null, null, null] } });
  want(st.training.title === 'wizard', `the title on a load: ${st.training.title}`);
  // a device waiting, whatever his title
  for (const bad of ['firebolt', 'spark', 'lunge', 'wild', 'grasp', 'mend', 'sorcerer', '__proto__', 'constructor', 'nothing', 7]) want(!S.setArtToBuild(bad), `setArtToBuild(${bad}) was not refused`);
  emitted.length = 0;
  want(S.setArtToBuild('crossbow') && S.artToBuild() === 'crossbow', 'a man titled Wizard cannot have a device waiting');
  want(emitted.includes('training') && stored()?.building === 'crossbow', `a device set to wait was not told (${JSON.stringify(emitted)}) or not saved`);
  want(S.setArtToBuild(null) && S.artToBuild() === null, 'the device waiting could not be put away');
  // a spellcaster: for one who knows a spell
  want(!S.knowsWizardArt() && !S.setFocus('wand') && S.focusInHand() === null, 'a spellcaster for a man who knows no spell');
  st.training.focus = 'staff'; // (by hand: still not his, with no spell)
  want(S.focusInHand() === null, 'a spellcaster in hand with no spell known');
  st.training.learned.firebolt = 'd';
  want(S.knowsWizardArt() && S.focusInHand() === 'staff', 'a man who knows a spell does not hold his staff');
  for (const f of P.FOCUS_ORDER) want(S.setFocus(f) && S.focusInHand() === f, `setFocus(${f}) refused`);
  emitted.length = 0;
  S.setFocus('book');
  want(emitted.includes('training') && stored()?.focus === 'book', `the book taken up was not told (${JSON.stringify(emitted)}) or not saved`);
  want(S.setFocus(null) && S.focusInHand() === null, 'his weapon could not be taken back up');
  for (const bad of ['__proto__', 'constructor', 'toString', 'orb', '', 7, undefined]) want(!S.setFocus(bad) && S.focusInHand() === null, `setFocus(${String(bad)}) was not refused`);
  // power: each path's own virtue
  const pp = (lv) => 1 + (lv - 1) * CONFIG.paths.powerPerLevel;
  want(PATH_ORDER.every((id) => Math.abs(S.pathPower(id) - pp(st.stats[VIRTUE[id]].level)) < 1e-12), `pathPower: ${PATH_ORDER.map((id) => S.pathPower(id))}`);
  want(S.virtueLevelOf('wizard') === 13 && S.virtueLevelOf('dragic') === 9 && S.virtueLevelOf('meric') === 1 && S.virtueLevelOf('__proto__') === 0 && S.virtueLevelOf('nothing') === 0 && S.pathPower('nothing') === 1, 'virtueLevelOf / pathPower of what is no path');
  // (the sorcerer's is no path: no virtue's level, no power beyond a man's own — and no outfit, below)
  want(S.virtueLevelOf('sorcerer') === 0 && S.pathPower('sorcerer') === 1 && !Object.hasOwn(CONFIG.paths.armor, 'sorcerer') && Object.keys(CONFIG.paths.armor).sort().join() === [...PATH_ORDER].sort().join(), `the sorcerer's is still a path somewhere: level ${S.virtueLevelOf('sorcerer')}, power ${S.pathPower('sorcerer')}, the outfits ${Object.keys(CONFIG.paths.armor)}`);
  // the outfit's share: his title's, by his rank
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    st.rank = rank;
    for (const title of PATH_ORDER) {
      st.training.title = title;
      want(S.armorShare() === CONFIG.paths.armor[title][P.armorTier(rank)], `a ${rank} titled ${title}: armorShare ${S.armorShare()}`);
      // (the meric's coat is the best of all at every rank; the swordsman's next)
      want(title === 'meric' || S.armorShare() < CONFIG.paths.armor.meric[P.armorTier(rank)], `a ${rank} titled ${title} turns aside ${S.armorShare()}: no less than the meric's`);
      want(title === 'meric' || title === 'sword' || S.armorShare() < CONFIG.paths.armor.sword[P.armorTier(rank)], `a ${rank} titled ${title} turns aside ${S.armorShare()}: no less than the swordsman's`);
    }
    st.training.title = 'sorcerer'; // (by hand: a title that is no path wears nothing — a load never leaves one)
    want(S.armorShare() === 0, `a ${rank} titled by hand as a sorcerer turns aside ${S.armorShare()}`);
  }
  seedSave(SQUIRE);
  want(S.armorShare() === 0, 'an outfit with no mentor');
  // the knocking stone: Master Gervase's squires only
  seedSave(SQUIRE);
  S.chooseMentor('warin');
  want(!S.showStone() && !S.stoneShown(), 'Sir Warin’s squire was shown the stone');
  const g = seedSave(SQUIRE);
  S.chooseMentor('gervase');
  emitted.length = 0;
  want(!S.stoneShown() && S.showStone() && S.stoneShown() && typeof g.training.shown === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(g.training.shown), 'Master Gervase’s squire was not shown the stone');
  want(emitted.includes('training') && stored()?.shown === g.training.shown, `the stone shown was not told (${JSON.stringify(emitted)}) or not saved`);
  g.training.shown = '2026-01-01';
  want(S.showStone() && g.training.shown === '2026-01-01', 'a second showing changed the day he was shown');
}

section('the migration of v5’s path, and the vetting of a training, at every load');
{
  const v5 = (id, extra = {}) => ({ path: { id, chosenAt: '2026-11-30T10:00:00.000Z', learned: {}, ...extra } });
  // v5 knew four paths, six arts each on the keys 1–6 in their order (written out here as v5 had them, not
  // borrowed from paths.js): the sorcerer's was one of them. His six are the wizard's now, and Influence — his
  // virtue — grows the dragic: so his title is the Dragic's (and then settled by his virtues, like any title).
  const V5 = {
    sword: { title: 'sword', keys: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm'] },
    wizard: { title: 'wizard', keys: ['firebolt', 'frost', 'ward', 'fireball', 'chain', 'starfall'] },
    artificer: { title: 'artificer', keys: ['crossbow', 'caltrops', 'firepot', 'snare', 'springald', 'arbalest'] },
    sorcerer: { title: 'dragic', keys: ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest'] },
  };
  want(JSON.stringify(P.V5_KEYS) === JSON.stringify(Object.fromEntries(Object.entries(V5).map(([id, v]) => [id, v.keys]))) && JSON.stringify(P.V5_TITLE) === JSON.stringify(Object.fromEntries(Object.entries(V5).map(([id, v]) => [id, v.title]))), `paths.js's record of v5's keys and titles: ${JSON.stringify(P.V5_KEYS)} / ${JSON.stringify(P.V5_TITLE)}`);
  want(Object.values(V5).every((v) => v.keys.every((id) => P.artById(id) && typeof P.artById(id).slot === 'number') && Object.hasOwn(PATHS, v.title)), 'an art v5 taught, or a title it leaves, is not one the masters teach now');
  // a good v5 save of each path (a v14 save: four virtues): Sir Warin's squire, his arts on the keys they were on
  for (const [id, was] of Object.entries(V5)) {
    const arts = was.keys;
    for (const had of [[0, 1, 3], [0, 1, 2, 3, 4, 5], [5], []]) {
      const learned = Object.fromEntries(had.map((i) => [arts[i], '2026-12-01']));
      const st = seedOld([12, 12, 12, 12], v5(id, { learned }));
      const t = st.training;
      const what = `a v5 ${id} who had learned ${had.length ? had.map((i) => arts[i]) : 'nothing'}`;
      want(!('path' in st), `${what}: the old path was kept beside the training`);
      if (!want(t && t.mentor === 'warin' && t.since === '2026-11-30T10:00:00.000Z', `${what}: the training ${JSON.stringify(t)}`)) continue;
      want(st.saveVersion === 15 && st.rank === 'Lord' && JSON.stringify(st.stats.mnd) === JSON.stringify({ level: 1, xp: 0 }), `${what}: loaded as v${st.saveVersion}, a ${st.rank}, Mindfulness ${JSON.stringify(st.stats.mnd)}`);
      want(t.title === was.title, `${what}: a four-way tie (Mindfulness alone behind) took the old path's title away: ${t.title}, not ${was.title}`);
      want(JSON.stringify(t.learned) === JSON.stringify(learned), `${what}: the arts learned were not kept (${JSON.stringify(t.learned)})`);
      want(JSON.stringify(t.keys) === JSON.stringify(arts.map((a, i) => (had.includes(i) ? a : null))), `${what}: the keys are ${t.keys} — each art not on the key it was on`);
      want(!st.history.length, `${what}: the load wrote in his history (${JSON.stringify(st.history)})`);
      // what he knew, he knows: every art of his is one the masters teach, each of its path as it is now
      want(S.artsKnown().length === had.length && S.artsKnown().every((a) => a.path === (id === 'sorcerer' ? 'wizard' : id)), `${what}: he knows ${S.artsKnown().map((a) => `${a.id} (${a.path})`)}`);
    }
  }
  // a v5 sorcerer: his title the Dragic's while Influence leads or is level with the strongest; his sorcery the
  // wizard's — so he may take up a spellcaster now (he comes with none), and Dame Idonea has his next spell
  let st = seedOld([3, 3, 3, 9], v5('sorcerer', { learned: { wild: 'd', push: 'd', flames: 'd' } }));
  want(st.training?.title === 'dragic' && S.titlePath() === 'dragic' && S.armorShare() === CONFIG.paths.armor.dragic[0], `a v5 sorcerer whose Influence leads: titled ${st.training?.title}, his outfit turns ${S.armorShare()}`);
  want(S.knowsWizardArt() && S.focusInHand() === null && !('focus' in (st.training ?? {})) && S.setFocus('staff') && S.focusInHand() === 'staff', `a v5 sorcerer's sorcery is not a wizard's spells (knows a spell ${S.knowsWizardArt()}, in hand ${S.focusInHand()})`);
  want(P.nextOf('wizard', st.training?.learned)?.id === 'firebolt' && P.teachable(P.levelsOf(st.stats), st.training?.learned, null, 'wizard').map((a) => a.id).join() === 'firebolt' && !!S.learnArt('firebolt', 'idonea'), 'a v5 sorcerer’s next spell is not the Firebolt, from Dame Idonea');
  want(P.nextOf('dragic', st.training?.learned)?.id === 'mindspeech' && !!S.learnArt('mindspeech', 'basilia') && !!S.learnArt('shadowstep', 'basilia'), 'a v5 sorcerer (Influence 9) is not taught the dragic’s first arts by Lady Basilia');
  st = seedOld([9, 3, 3, 9], v5('sorcerer', { learned: { wild: 'd' } }));
  want(st.training?.title === 'dragic', `a v5 sorcerer whose Athleticism has caught up with his Influence: titled ${st.training?.title} (a tie keeps the title held — the Dragic's)`);
  st = seedOld([9, 3, 3, 3], v5('sorcerer', { learned: { wild: 'd' } }));
  want(st.training?.title === 'sword' && !st.history.some((h) => h?.type === 'title'), `a v5 sorcerer whose Athleticism leads: titled ${st.training?.title}, or told of it`);
  st = seedOld([3, 3, 9, 3], v5('sorcerer', { learned: { wild: 'd', push: 'd' } }));
  want(st.training?.title === 'wizard' && JSON.stringify(st.training?.keys) === JSON.stringify(['wild', 'push', null, null, null, null]), `a v5 sorcerer whose Wisdom leads: titled ${st.training?.title}, his keys ${st.training?.keys}`);
  // (a sorcerer with a thing in his hand — v5 gave him none — keeps it only if it is a spellcaster: his arts are spells)
  st = seedOld(OLD_SQUIRE, v5('sorcerer', { learned: { wild: 'd' }, focus: 'book' }));
  want(st.training?.focus === 'book' && S.focusInHand() === 'book', `a v5 sorcerer's book: ${JSON.stringify(st.training?.focus)}`);
  st = seedOld(OLD_SQUIRE, v5('sorcerer', { learned: {}, focus: 'book' }));
  want(!('focus' in (st.training ?? {})), 'a v5 sorcerer who knows no art kept a spellcaster');
  // a v5 wizard with his staff; an artificer with a device waiting; a passed title
  st = seedOld([3, 3, 9, 3], v5('wizard', { learned: { firebolt: 'd' }, focus: 'staff' }));
  want(st.training?.focus === 'staff' && S.focusInHand() === 'staff', `a v5 wizard lost his staff (${st.training?.focus})`);
  // (the wizard's list has grown between his arts: the next he is taught is the first he lacks — the Wild Bolt)
  st = seedOld([3, 3, 9, 3], v5('wizard', { learned: { firebolt: 'd', frost: 'd', ward: 'd' } }));
  want(JSON.stringify(st.training?.keys) === JSON.stringify(['firebolt', 'frost', 'ward', null, null, null]) && P.nextOf('wizard', st.training?.learned)?.id === 'wild' && !!S.learnArt('wild', 'idonea') && st.training?.keys[3] === 'wild' && P.nextOf('wizard', st.training?.learned)?.id === 'push', `a v5 wizard of three spells: keys ${st.training?.keys}, his next ${P.nextOf('wizard', st.training?.learned)?.id}`);
  st = seedOld([3, 6, 3, 3], v5('artificer', { learned: { crossbow: 'd' }, building: 'caltrops' }));
  want(S.artToBuild() === 'caltrops', 'a v5 artificer’s device waiting at the bench was lost');
  st = seedOld([9, 3, 3, 3], v5('wizard', { learned: { firebolt: 'd' } }));
  want(st.training?.title === 'sword', `an old wizard whose Athleticism leads is titled ${st.training?.title}`);
  want(!st.history.some((h) => h?.type === 'title'), 'the migration wrote a change of title');
  // what v5 dropped and the new rules keep, and the other way round
  st = seedOld(OLD_SQUIRE, v5('sword', { learned: { lunge: 'd' }, building: 'crossbow' }));
  want(S.artToBuild() === 'crossbow', 'a swordsman’s device waiting was dropped (anyone may have one now)');
  st = seedOld(OLD_SQUIRE, v5('sword', { learned: { lunge: 'd' }, focus: 'wand' }));
  want(!('focus' in (st.training ?? {})) && S.focusInHand() === null, 'a spellcaster kept for a man who knows no spell');
  for (const bad of ['orb', '__proto__', 'constructor', 'toString', 7, true, ['wand']]) {
    st = seedOld(OLD_SQUIRE, v5('wizard', { learned: { firebolt: 'd' }, focus: bad }));
    want(!('focus' in (st.training ?? {})), `a spellcaster called ${JSON.stringify(bad)} was kept`);
  }
  st = seedOld(OLD_SQUIRE, v5('wizard', { learned: { firebolt: 'd' }, focus: null }));
  want(st.training?.focus === null, 'a v5 wizard’s weapon in hand (focus null) was not kept');
  for (const bad of ['firebolt', 'spark', 'falling', 'nothing', 'mend', 'grasp', '__proto__', 7, null, { id: 'crossbow' }]) {
    st = seedOld(OLD_SQUIRE, v5('artificer', { building: bad }));
    want(!('building' in (st.training ?? {})), `a device called ${JSON.stringify(bad)} was kept at the bench`);
  }
  st = seedOld(OLD_SQUIRE, v5('artificer', { learned: { crossbow: 'd' }, building: 'crossbow' }));
  want(!('building' in (st.training ?? {})), 'a device already built was kept waiting at the bench');
  // learned: a table of numbered arts, each by a day
  for (const odd of [null, [], 'lunge', 7, { lunge: null, whirl: false, rising: 0, edge: '', flash: true, storm: 1 }, { spark: 'd', falling: 'd', nothing: 'd', sorcerer: 'd' }]) {
    st = seedOld(OLD_SQUIRE, v5('sword', { learned: odd }));
    want(JSON.stringify(st.training?.learned) === '{}' && JSON.stringify(st.training?.keys) === JSON.stringify(NULL6()), `learned ${JSON.stringify(odd)} became ${JSON.stringify(st.training?.learned)} / ${st.training?.keys}`);
  }
  // a path that is none of v5's four: dropped, and he may choose (the dragic's and the meric's among them: no v5
  // save ever walked those)
  for (const bad of ['swordsman', 'word', [], null, 3, {}, { id: 7 }, { id: 'swordsman' }, { id: 'dragic' }, { id: 'meric' }, { id: 'constructor' }, { id: '__proto__' }, { id: 'toString' }]) {
    st = seedOld(OLD_SQUIRE, { path: bad });
    want(!('path' in st) && !('training' in st) && S.canChooseMentor(), `a path ${JSON.stringify(bad)}: ${JSON.stringify({ path: st.path, training: st.training })}`);
  }
  st = seedOld(OLD_SQUIRE, { path: { id: 'wizard', learned: { firebolt: 'd' } } }); // (no chosenAt)
  want(typeof st.training?.since === 'string' && st.training?.since, 'a v5 path with no day chosen has no day');
  // (a v5 path in a save of this build's own version — a copy passed through another hand — is read the same way)
  st = seedSave(SQUIRE, v5('sorcerer', { learned: { wild: 'd' } }));
  want(!('path' in st) && st.training?.mentor === 'warin' && st.training?.title === 'dragic' && JSON.stringify(st.training?.keys) === JSON.stringify(['wild', null, null, null, null, null]), `a v5 path in a v15 save: ${JSON.stringify(st.training)}`);
  // a training this build did not write
  const good = { mentor: 'gervase', since: '2026-12-07T09:00:00.000Z', title: 'artificer', learned: { crossbow: '2026-12-07', firebolt: '2026-12-07' }, keys: ['crossbow', null, 'firebolt', null, null, null], focus: 'book', building: 'caltrops', been: ['hovel', 'workshop'], shown: '2026-12-07', later: { kept: true } };
  st = seedSave([3, 5, 3, 3], { training: structuredClone(good) });
  want(JSON.stringify(st.training) === JSON.stringify(good), `a good training did not come through as written: ${JSON.stringify(st.training)}`);
  // …and one of each master, with arts of all five kinds, from the build before as from this one
  for (const seed of [seedSave, seedOld]) {
    for (const id of MASTER_ORDER) {
      const all = { mentor: id, since: '2026-12-07T09:00:00.000Z', title: CONFIG.masters[id].path, learned: { lunge: 'a', firebolt: 'b', wild: 'c', crossbow: 'd', mindspeech: 'e', mend: 'f', shadowstep: 'g' }, keys: ['mend', 'mindspeech', 'crossbow', 'wild', 'firebolt', 'lunge'], focus: 'wand' };
      // (his own kind's virtue the strongest — by a v14 save's four virtues the meric's cannot be: Elder Oswin's
      // squire there holds the title a tie leaves him, the Swordsman's)
      const lv4 = [5, 5, 5, 5];
      const own = OLD_KEYS.indexOf(PATHS[CONFIG.masters[id].path].virtue);
      if (own >= 0) lv4[own] = 9;
      else if (seed === seedOld) all.title = 'sword';
      st = seed === seedOld ? seedOld(lv4, { training: structuredClone(all) }) : seedSave(own >= 0 ? lv4 : [5, 5, 5, 5, 9], { training: structuredClone(all) });
      want(JSON.stringify(st.training) === JSON.stringify(all), `a good training of ${masterWho(id)} (${seed === seedOld ? 'a v14 save' : 'this build'}) did not come through as written: ${JSON.stringify(st.training)}`);
    }
  }
  for (const bad of [null, 7, 'warin', [], {}, { mentor: 'sir' }, { mentor: 'sorcerer' }, { mentor: 'meric' }, { mentor: '__proto__' }, { mentor: 'constructor' }, { mentor: 'toString' }, { mentor: 7 }, { mentor: ['warin'] }]) {
    st = seedSave(SQUIRE, { training: bad });
    want(!('training' in st) && S.canChooseMentor(), `a training ${JSON.stringify(bad)} was kept`);
  }
  const keysCase = (keys) => seedSave([12, 12, 12, 12], { training: { ...structuredClone(good), keys } }).training.keys;
  want(JSON.stringify(keysCase(['firebolt', 'firebolt', 'crossbow', 'crossbow', null, null])) === JSON.stringify(['firebolt', null, 'crossbow', null, null, null]), 'an art on two keys was kept on both');
  want(JSON.stringify(keysCase(['crossbow'])) === JSON.stringify(['crossbow', null, null, null, null, null]), 'one key was not made six');
  want(JSON.stringify(keysCase(['a', 'b', 'c', 'd', 'e', 'f', 'crossbow'])) === JSON.stringify(NULL6()), 'seven keys, or names that are no arts, were kept');
  want(JSON.stringify(keysCase('crossbow')) === JSON.stringify(NULL6()) && JSON.stringify(keysCase(null)) === JSON.stringify(NULL6()), 'keys that are no list were kept');
  want(JSON.stringify(keysCase(['__proto__', 'constructor', 'toString', 'spark', 'lunge', 7])) === JSON.stringify(NULL6()), 'a word every object has, or an art not learned, was kept on a key');
  // (twelve of the wizard's arts and six keys: a save that wrote a seventh key keeps the first six)
  {
    const twelve = Object.fromEntries(P.artsOf('wizard').map((a) => [a.id, 'd']));
    const ids = Object.keys(twelve);
    const t = seedSave([3, 3, 20, 3], { training: { mentor: 'idonea', since: 'x', title: 'wizard', learned: twelve, keys: ids } }).training;
    want(ids.length === 12 && JSON.stringify(t.keys) === JSON.stringify(ids.slice(0, 6)) && Object.keys(t.learned).length === 12, `twelve spells written onto twelve keys: ${JSON.stringify(t.keys)} (${Object.keys(t.learned).length} learned)`);
  }
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), mentor: 'warin' } });
  want(!('shown' in (st.training ?? {})), 'the stone was kept shown to a squire of Sir Warin');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), mentor: 'oswin' } });
  want(!('shown' in (st.training ?? {})), 'the stone was kept shown to a squire of Elder Oswin');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), shown: 7 } });
  want(!('shown' in (st.training ?? {})), 'the stone’s day kept as a number');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), title: '__proto__' } });
  want(st.training?.title === 'artificer', `a title called __proto__ became ${st.training?.title}`);
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), since: 7 } });
  want(typeof st.training?.since === 'string', 'a day chosen that is a number');
  // the places he has stood in: a list of short words, none twice, forty at most — put right, or gone
  // (→ his training as it was loaded — or no table at all, if the load threw the save away: told by store())
  const beenCase = (been) => {
    const t = { ...structuredClone(good), been };
    if (been === undefined) delete t.been;
    return seedSave([3, 5, 3, 3], { training: t }).training ?? {};
  };
  const placesRead = () => {
    try {
      return S.placesBeen();
    } catch (e) {
      return `(placesBeen threw: ${e.message})`;
    }
  };
  const forty = Array.from({ length: 40 }, (_, i) => `place-${i}`);
  for (const [been, then] of [
    [['hovel', 'workshop'], ['hovel', 'workshop']],
    [['hovel', 'hovel', 'yard', 'hovel'], ['hovel', 'yard']],
    [['hovel', '', 7, null, ['yard'], { id: 'hall' }, true, 'yard'], ['hovel', 'yard']],
    [['x'.repeat(24), 'x'.repeat(25), 'grove'], ['x'.repeat(24), 'grove']],
    [[...forty, 'one-more', 'and-another'], forty],
    [[...forty.slice(0, 39), 'place-0', 'place-1', 'the-last', 'too-many'], [...forty.slice(0, 39), 'the-last']],
    [['__proto__', 'constructor'], ['__proto__', 'constructor']], // (words like any other here: a list holds them, no table is asked for them)
    [[], undefined], [['', 7, null], undefined], ['hovel', undefined], [7, undefined], [null, undefined], [{ 0: 'hovel', length: 1 }, undefined], [true, undefined],
  ]) {
    const t = beenCase(been);
    want(JSON.stringify(t.been) === JSON.stringify(then) && ('been' in t) === (then !== undefined), `places ${JSON.stringify(been)?.slice(0, 90)} became ${JSON.stringify(t.been)?.slice(0, 90)}${'been' in t ? '' : ' (gone)'}`);
    want(JSON.stringify(placesRead()) === JSON.stringify(then ?? []) && JSON.stringify(stored()?.been) === JSON.stringify(then), `places ${JSON.stringify(been)?.slice(0, 60)}: read as ${JSON.stringify(placesRead()).slice(0, 60)}, saved as ${JSON.stringify(stored()?.been)?.slice(0, 60)}`);
    // (the rest of his training is as it was: only the list was put right)
    const { been: _a, ...rest } = t;
    const { been: _b, ...was } = good;
    want(JSON.stringify(rest) === JSON.stringify(was), `places ${JSON.stringify(been)?.slice(0, 60)}: the rest of his training was changed (${JSON.stringify(rest)})`);
  }
  want(!('been' in beenCase(undefined)), 'a training with no places was given a list of them');
  // levels a hand-edited save wrote as words ("9"): no level is equal to them, and yet he is never left with no title
  const worded = statsOf(SQUIRE);
  worded.ath.level = '9';
  st = seedSave(SQUIRE, { stats: worded, training: structuredClone(good) });
  want(st.training?.title === 'artificer', `levels written as words: the title at a load is ${st.training?.title}, not the one he held`);
  st = seedSave(SQUIRE, { stats: structuredClone(worded) });
  S.chooseMentor('idonea');
  want(st.training?.title === 'wizard', `levels written as words: the first title is ${st.training?.title}, not his mentor's own path`);
  S.addXp('int', 10);
  want(st.training?.title === 'wizard', `levels written as words: a deed left the title ${st.training?.title}`);
  // (…and a title that is no path, with nothing to choose one by: his mentor's own kind)
  st = seedSave(SQUIRE, { stats: structuredClone(worded), training: { ...structuredClone(good), mentor: 'oswin', title: 'sorcerer' } });
  want(st.training?.title === 'meric', `levels written as words and a sorcerer's title: ${st.training?.title}, not his mentor's own`);
  // a v5 path beside a good training: the training stands, the path goes
  st = seedSave(SQUIRE, { training: structuredClone(good), ...v5('sword', { learned: { lunge: 'd' } }) });
  want(!('path' in st) && st.training?.mentor === 'gervase' && !st.training?.learned.lunge, 'a v5 path written over a good training');
  // met: the masters, as the miller is
  st = seedSave(SQUIRE, { met: { warin: true, idonea: true, gervase: 'yes', oswin: true } });
  want(S.hasMet('warin') && S.hasMet('idonea') && S.hasMet('oswin') && !S.hasMet('gervase') && !S.hasMet('basilia'), 'the masters met are not read as the miller is');
}

// ---------- the arts in play ----------
section('the arts in play: built in plain node, stepped by hand at sixty steps a second');
const scene = new THREE.Scene();
const player = createPlayer(scene, { x: 20, z: 20 });
player.bound = REALM_BOUND;
const spent = []; // the stamina each cast asked for
player.trySpend = (n) => {
  spent.push(n);
  return true;
};
player.tire = () => {};
player.setEnabled(true);
const fx = createArtFx(scene);
// what is laid on the ground, and where (the floor it was laid on)
const laid = [];
const realLaid = fx.laid;
fx.laid = (kind, x, y, z, radius) => {
  laid.push({ kind, x, y, z });
  return realLaid(kind, x, y, z, radius);
};
const glows = [];
const realGlow = fx.takeGlow;
fx.takeGlow = (...a) => {
  const g = realGlow(...a);
  glows.push(g);
  return g;
};
// two floors: the land, and a slab a storey up over a square of it (as a stone house's upper floor stands)
const floors = createFloors(terrainHeight);
const UP = { minX: 40, maxX: 56, minZ: -8, maxZ: 8 };
let landTop = -Infinity;
for (let x = UP.minX; x <= UP.maxX; x += 0.5) for (let z = UP.minZ; z <= UP.maxZ; z += 0.5) landTop = Math.max(landTop, terrainHeight(x, z));
const STOREY_Y = landTop + 3.6;
floors.slab({ ...UP, y: STOREY_Y });
const fromYs = []; // every height the arts asked the ground from
const groundAt = (x, z, fromY) => {
  fromYs.push(fromY);
  return floors.groundAt(x, z, fromY);
};
player.groundAt = (x, z, fromY) => floors.groundAt(x, z, fromY);
let peaceHere = null; // (x, y, z) → a line, or null
const walls = [];
const marks = [];
let camYaw = 0;
const struck = [];
const blocked = [];
const shows = [];
const arts = createArts({
  player,
  fx,
  targets: () => marks,
  colliders: () => walls,
  groundAt,
  peaceAt: (x, y, z) => (peaceHere ? peaceHere(x, y, z) : null),
  camYaw: () => camYaw,
  hooks: {
    struck: (t, damage, art) => struck.push({ t, damage, art: art?.id ?? 'swing' }),
    used: () => {},
    blocked: (why, art, info) => blocked.push({ why, art: art?.id ?? null, ...info }),
    sound: () => {},
    shake: () => {},
    tip: () => null,
    show: (item, seconds) => shows.push([item, seconds]),
  },
});
const step = (seconds, dt = 1 / 60) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, walls);
    arts.update(dt);
  }
};
const pell = (x, z, extra = {}) => {
  const t = { x, z, r: 0.35, top: 1.7, alive: true, hostile: false, kind: 'pell', hit: () => true, ...extra };
  marks.push(t);
  return t;
};
// he is stood at (x, z) on the floor under `fromY` (the topmost, left out), turned (and his eye turned) to (toX, toZ)
const put = (x, z, toX, toZ, fromY = Infinity) => {
  player.respawn(x, z, fromY);
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
const clean = () => {
  arts.reset();
  arts.readyAll();
  marks.length = 0;
  walls.length = 0;
  struck.length = 0;
  blocked.length = 0;
  shows.length = 0;
  spent.length = 0;
  laid.length = 0;
  peaceHere = null;
  player.peaceful = false;
  player.setUnarmed(false);
  player.attackDamage = CONFIG.player.attackDamage;
};
// a man of these levels ([ath, int, wis, inf, mnd]) and this rank, his mentor this, these arts learned and these on his keys
function trained({ lv = [7, 4, 13, 9, 6], rank = 'Lord', mentor = 'warin', learned = [], keys = null, focus } = {}) {
  const st = seedSave(lv, {
    training: {
      mentor,
      since: 'x',
      title: 'sword',
      learned: Object.fromEntries(learned.map((id) => [id, 'd'])),
      keys: keys ?? [...learned.slice(0, 6), ...NULL6()].slice(0, 6),
      ...(focus !== undefined ? { focus } : {}),
    },
  });
  st.rank = rank;
  return st;
}
// the first blow an art lands on a pell before him: { cast, damage, why }
const OPEN = { x: 20, z: 20 }; // (open ground in the clearing, on the land)
const near = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'wrath']);
function blow(artId, { from, how } = {}) {
  clean();
  const art = P.artById(artId);
  const d = from ?? (artId === 'lunge' || artId === 'flash' ? 4 : near.has(artId) ? 1.6 : 6);
  const target = pell(OPEN.x + d, OPEN.z);
  put(OPEN.x, OPEN.z, target.x, target.z);
  step(0.2);
  const key = S.keysOf().indexOf(artId) + 1;
  const cast = how ? how() : key > 0 ? arts.use(key) : false;
  for (let i = 0; i < 360 && !struck.some((s) => s.t === target); i++) step(1 / 60);
  const first = struck.find((s) => s.t === target);
  step(1.5);
  return { cast: !!cast, damage: first?.damage ?? null, why: blocked.map((b) => b.why).join() };
}
// (the first piece of an art that deals a blow: its own, or the burst or bolt it carries — the Unseen Hand's stones)
const firstDmg = (art) => {
  for (const p of art.does) {
    if (p.dmg) return { dmg: p.dmg, weapon: !!p.weapon };
    const inner = p.burst ?? p.bolt;
    if (inner?.dmg) return { dmg: inner.dmg, weapon: !!inner.weapon };
  }
  return null;
};
// the stamina an art asks for and the wait it leaves, as its row gives them — bent by a spellcaster, or by a bare
// hand's quicker wait, for a WIZARD's spell only (every other kind's are its row's own)
const costOf = (art, focus) => Math.max(1, Math.round(art.cost * (art.path === 'wizard' && focus ? P.FOCI[focus].cost : 1)));
const waitOf = (art, focus) => +(art.cooldown * (art.path !== 'wizard' ? 1 : focus ? P.FOCI[focus].cooldown : CONFIG.paths.hands.cooldown)).toFixed(2);
const handK = (art, focus) => (art.path !== 'wizard' ? 1 : focus ? P.FOCI[focus].power : CONFIG.paths.hands.power);
const close = (a, b) => a !== null && b !== null && Math.abs(a - b) < 1e-9;

section('each art strikes with its own virtue');
{
  // one and more of every kind: cuts, spells (two of them sorcery once), a device, the dragic's stones thrown by
  // thought, the meric's thorn — each a blow on a pell before him
  const ARTS_TRIED = ['lunge', 'whirl', 'firebolt', 'frost', 'wild', 'push', 'crossbow', 'grasp', 'thorn'];
  want(PATH_ORDER.every((id) => ARTS_TRIED.some((a) => P.artById(a).path === id)), 'not every kind of art is tried');
  for (const lv of [[7, 4, 13, 9, 6], [2, 11, 5, 15, 3], [18, 1, 1, 3, 12]]) {
    for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
      for (const id of ARTS_TRIED) {
        const art = P.artById(id);
        const focus = art.path === 'wizard' ? 'book' : undefined;
        const st = trained({ lv, rank, learned: P.allNumbered().map((a) => a.id), keys: [id, null, null, null, null, null], focus });
        const r = blow(id);
        const f = firstDmg(art);
        const by = f.weapon ? player.attackDamage + CONFIG.paths.edge[rank] : CONFIG.paths.rankPower[rank];
        const expected = f.dmg * by * S.pathPower(art.path) * handK(art, focus);
        want(r.cast && close(r.damage, expected), `${rank} ${lv}: ${art.name} struck ${r.damage}, not ${expected} (${r.why})`);
        want(S.pathPower(art.path) === 1 + (st.stats[VIRTUE[art.path]].level - 1) * CONFIG.paths.powerPerLevel, `${art.name}: power not of its own virtue`);
      }
    }
  }
  // one virtue raised: its arts grow, the others' do not — the Wild Bolt (sorcery once, Influence's) with Wisdom now,
  // never with Influence; the stones with Influence; the thorn with Mindfulness
  const base = {};
  const learnedAll = P.allNumbered().map((a) => a.id);
  const TRIED = ['lunge', 'firebolt', 'wild', 'crossbow', 'grasp', 'thorn'];
  const focusFor = (id) => (id === 'firebolt' ? 'wand' : undefined); // (the Firebolt through the wand, the Wild Bolt from a bare hand)
  for (const id of TRIED) {
    trained({ lv: [5, 5, 5, 5, 5], learned: learnedAll, keys: [id, null, null, null, null, null], focus: focusFor(id) });
    base[id] = blow(id).damage;
    want(base[id] > 0, `${id} struck nothing at all (${base[id]})`);
  }
  for (const [virtueIdx, path] of [[0, 'sword'], [1, 'artificer'], [2, 'wizard'], [3, 'dragic'], [4, 'meric']]) {
    want(VIRTUE[path] === KEYS[virtueIdx], `${path} does not grow from ${KEYS[virtueIdx]}`);
    const lv = [5, 5, 5, 5, 5];
    lv[virtueIdx] = 15;
    for (const id of TRIED) {
      trained({ lv, learned: learnedAll, keys: [id, null, null, null, null, null], focus: focusFor(id) });
      const d = blow(id).damage;
      const mine = P.artById(id).path === path;
      const ratio = (1 + 14 * CONFIG.paths.powerPerLevel) / (1 + 4 * CONFIG.paths.powerPerLevel);
      want(mine ? close(d, base[id] * ratio) : close(d, base[id]), `${KEYS[virtueIdx]} raised to 15: ${id} struck ${d} (it was ${base[id]}; ${mine ? `×${ratio.toFixed(3)} wanted` : 'unchanged wanted'})`);
    }
  }
  // the meric's Mending heals by Mindfulness as his thorn strikes by it (what it gives is no blow: his own health)
  {
    const mend = P.artById('mend');
    const heals = [];
    for (const m of [1, 5, 9]) {
      trained({ lv: [5, 5, 5, 5, m], rank: 'Squire', learned: ['mend'] });
      clean();
      put(OPEN.x, OPEN.z, OPEN.x + 5, OPEN.z);
      player.hp = 1;
      player.lastHurtAt = player.time; // (lately hurt: his own slow mending does not trickle in beside the art's)
      const cast = arts.use(1);
      step(1.2);
      heals.push(player.hp - 1);
      const expected = mend.does[0].amount * CONFIG.paths.rankPower.Squire * (1 + (m - 1) * CONFIG.paths.powerPerLevel);
      want(cast && close(player.hp - 1, expected), `Mindfulness ${m}: Mending gave back ${player.hp - 1}, not ${expected}`);
      player.hp = player.maxHp;
    }
    want(heals[0] < heals[1] && heals[1] < heals[2], `Mending does not grow with Mindfulness: ${heals}`);
  }
}

section('the plain swing: the weapon alone without a mentor, a trained arm with one');
{
  for (const [lv, rank] of [[[1, 1, 1, 1, 1], 'Peasant'], [[7, 3, 3, 3, 3], 'Squire'], [[18, 18, 17, 17, 17], 'King']]) {
    seedSave(lv);
    S.getState().rank = rank;
    for (const damage of [1, 2, 5]) {
      clean();
      player.attackDamage = damage;
      const r = (() => {
        const target = pell(OPEN.x + 1.2, OPEN.z);
        put(OPEN.x, OPEN.z, target.x, target.z);
        arts.swing();
        return struck.find((s) => s.t === target)?.damage ?? null;
      })();
      want(r === damage, `a ${rank} with no mentor (Athleticism ${lv[0]}), weapon ${damage}: his swing struck ${r}`);
    }
  }
  // (each mentor's squire strongest in another virtue: the swing is no title's, and Athleticism's power is his own)
  const LEADS = { warin: [9, 3, 3, 3, 3], idonea: [3, 3, 9, 3, 3], gervase: [3, 9, 3, 3, 3], basilia: [3, 3, 3, 9, 3], oswin: [3, 3, 3, 3, 9] };
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    for (const mentor of MASTER_ORDER) {
      const st = trained({ lv: LEADS[mentor], rank, mentor });
      want(st.training.title === CONFIG.masters[mentor].path, `${mentor}'s squire, his master's virtue the strongest: titled ${st.training.title}`);
      clean();
      player.attackDamage = 2;
      const target = pell(OPEN.x + 1.2, OPEN.z);
      put(OPEN.x, OPEN.z, target.x, target.z);
      arts.swing();
      const r = struck.find((s) => s.t === target)?.damage ?? null;
      const expected = (2 + CONFIG.paths.edge[rank]) * S.pathPower('sword');
      want(close(r, expected), `a ${rank} squire of ${mentor}, the cudgel: his swing struck ${r}, not ${expected}`);
    }
  }
}

section('a cut borrows his weapon from a spellcaster; a spell through a spellcaster, or from a bare hand at any rank');
{
  const learned = ['lunge', 'firebolt', 'wild', 'frost', 'ward', 'fireball', 'crossbow', 'grasp', 'thorn', 'mend'];
  // a Lunge with the staff in hand
  trained({ lv: [7, 3, 9, 3, 3], rank: 'Knight', learned, keys: ['lunge', 'firebolt', 'fireball', 'crossbow', 'wild', 'frost'], focus: 'staff' });
  clean();
  let target = pell(OPEN.x + 4, OPEN.z);
  put(OPEN.x, OPEN.z, target.x, target.z);
  want(arts.showing() === null, 'something shown before any cast');
  const cast = arts.use(1);
  want(cast && arts.showing() === 'weapon', `a Lunge with the staff in hand: cast ${cast}, showing ${arts.showing()}`);
  want(shows[0]?.[0] === 'weapon' && close(shows[0][1], P.artById('lunge').cast.time + 0.25), `the glue was told ${JSON.stringify(shows)}`);
  want(spent[0] === P.artById('lunge').cost, `a Lunge with the staff in hand cost ${spent[0]} (a staff bends only a spell's cost)`);
  want(arts.state().cooling.lunge === P.artById('lunge').cooldown, `a Lunge with the staff in hand rests ${arts.state().cooling.lunge}`);
  step(1.2);
  want(arts.showing() === null && shows.at(-1)?.[0] === null, `the weapon not given back after the cut: showing ${arts.showing()}, told ${JSON.stringify(shows)}`);
  const hit = struck.find((s) => s.t === target);
  want(hit && close(hit.damage, P.artById('lunge').does[0].dmg * (player.attackDamage + CONFIG.paths.edge.Knight) * S.pathPower('sword')), `a Lunge borrowed from the staff struck ${hit?.damage}`);
  want(S.focusInHand() === 'staff', 'the borrow took the staff out of his hand for good');
  // the crossbow is drawn for its shot, staff or no staff
  clean();
  target = pell(OPEN.x + 6, OPEN.z);
  put(OPEN.x, OPEN.z, target.x, target.z);
  arts.use(4);
  want(arts.showing() === 'crossbow', `the Crossbow shot shows ${arts.showing()}`);
  arts.reset();
  want(arts.showing() === null && shows.at(-1)?.[0] === null, 'a cast cut short left something in his hand');
  // empty hands: a cut is refused, as ever — a spellcaster in hand or not
  clean();
  player.setUnarmed(true);
  pell(OPEN.x + 4, OPEN.z);
  put(OPEN.x, OPEN.z, OPEN.x + 4, OPEN.z);
  want(!arts.use(1) && blocked.at(-1)?.why === 'unarmed' && blocked.at(-1)?.key === 1, `a cut with empty hands: ${JSON.stringify(blocked)}`);
  // spells: each spellcaster's power, cost and wait
  for (const f of P.FOCUS_ORDER) {
    S.setFocus(f);
    const r = blow('firebolt');
    const expected = P.artById('firebolt').does[0].dmg * CONFIG.paths.rankPower.Knight * S.pathPower('wizard') * P.FOCI[f].power;
    want(r.cast && close(r.damage, expected), `a Firebolt through the ${f} struck ${r.damage}, not ${expected}`);
    want(spent[0] === Math.max(1, Math.round(P.artById('firebolt').cost * P.FOCI[f].cost)), `a Firebolt through the ${f} cost ${spent[0]}`);
  }
  S.setFocus('book');
  clean();
  pell(OPEN.x + 6, OPEN.z);
  put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
  arts.use(2);
  want(close(arts.state().cooling.firebolt, +(P.artById('firebolt').cooldown * P.FOCI.book.cooldown).toFixed(2)), `a Firebolt through the book rests ${arts.state().cooling.firebolt}`);
  // What was sorcery is a wizard's spell now, and goes through his spellcaster like any other: the Wild Bolt, thrown
  // "from the hand, whatever is held" while it was the sorcerer's, is bent by the book in his hand — its power, its
  // cost and its wait
  for (const f of P.FOCUS_ORDER) {
    S.setFocus(f);
    const wild = P.artById('wild');
    const r = blow('wild');
    want(r.cast && close(r.damage, wild.does[0].dmg * CONFIG.paths.rankPower.Knight * S.pathPower('wizard') * P.FOCI[f].power), `a Wild Bolt through the ${f} struck ${r.damage}`);
    want(spent[0] === costOf(wild, f), `a Wild Bolt through the ${f} cost ${spent[0]}, not ${costOf(wild, f)}`);
    clean();
    pell(OPEN.x + 6, OPEN.z);
    put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
    arts.use(5);
    want(close(arts.state().cooling.wild, waitOf(wild, f)), `a Wild Bolt through the ${f} rests ${arts.state().cooling.wild}, not ${waitOf(wild, f)}`);
  }
  // …and the rule the sorcerer's arts had is the dragic's and the meric's: from his own will and hands, whatever is
  // held — no spellcaster bends them, nor a bare hand weakens them
  for (const id of ['grasp', 'thorn', 'mend']) {
    const art = P.artById(id);
    const dealt = {};
    for (const f of [...P.FOCUS_ORDER, null]) {
      S.setFocus(f);
      S.setKey(6, id);
      const r = blow(id);
      dealt[f ?? 'bare'] = r.damage;
      want(r.cast && spent[0] === art.cost, `${art.name} with ${f ?? 'no spellcaster'} in hand: cast ${r.cast} (${r.why}), cost ${spent[0]}, not its own ${art.cost}`);
      clean();
      pell(OPEN.x + 6, OPEN.z);
      put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
      arts.use(6);
      want(arts.state().cooling[id] === art.cooldown, `${art.name} with ${f ?? 'no spellcaster'} in hand rests ${arts.state().cooling[id]}, not its own ${art.cooldown}`);
    }
    if (firstDmg(art)) want(Object.values(dealt).every((d) => close(d, firstDmg(art).dmg * CONFIG.paths.rankPower.Knight * S.pathPower(art.path))), `${art.name} struck ${JSON.stringify(dealt)} by what was in his hand`);
  }
  S.setKey(6, 'frost');
  // BARE HANDS: any spell, at any rank — the great ones and a Squire's among them (none is refused for want of a
  // spellcaster any more) — at the hand's share of its power, ready again in the hand's share of its wait, and at
  // its own cost
  S.setFocus(null);
  const H = CONFIG.paths.hands;
  want(H.power > 0 && H.power < 1 && H.cooldown > 0 && H.cooldown < 1 && !('handsFrom' in CONFIG.paths) && !('handsPower' in CONFIG.paths), `a bare hand's share: ${JSON.stringify(H)} (softer, and sooner ready again — and at no rank's leave)`);
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    S.getState().rank = rank;
    for (const id of ['firebolt', 'wild', 'frost', 'fireball']) {
      const art = P.artById(id);
      const r = blow(id);
      const expected = firstDmg(art).dmg * CONFIG.paths.rankPower[rank] * S.pathPower('wizard') * H.power;
      want(r.cast && r.why === '' && close(r.damage, expected), `a ${rank}'s bare-handed ${art.name}: ${JSON.stringify(r)}, not a blow of ${expected}`);
      want(spent[0] === art.cost, `a ${rank}'s bare-handed ${art.name} cost ${spent[0]}, not its own ${art.cost}`);
      clean();
      pell(OPEN.x + 6, OPEN.z);
      put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
      arts.use(S.keysOf().indexOf(id) + 1);
      want(close(arts.state().cooling[id], waitOf(art, null)) && arts.state().cooling[id] < art.cooldown, `a ${rank}'s bare-handed ${art.name} rests ${arts.state().cooling[id]}, not ${waitOf(art, null)}`);
    }
  }
  // every one of the wizard's twelve — and the Spark's own row — may be begun with nothing in his hand, at the
  // lowest rank a squire holds; and the refusals that were a bare hand's are no refusals at all
  {
    trained({ lv: [3, 3, 3, 3, 3], rank: 'Squire', learned: P.artsOf('wizard').map((a) => a.id) });
    clean();
    put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
    step(0.2);
    const refused = P.ARTS.filter((a) => a.path === 'wizard' && typeof a.slot === 'number').map((a) => [a.id, arts.refusal(a)]).filter(([, why]) => why !== '');
    want(P.artsOf('wizard').length === 12 && !refused.length, `a Squire's bare hand is refused ${JSON.stringify(refused)}`);
    const all = [];
    for (const a of P.artsOf('wizard')) {
      clean();
      put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
      step(0.2);
      if (!arts.cast(a)) all.push(`${a.id}: ${blocked.map((b) => b.why)}`);
      step(a.cast.time + 0.4);
    }
    want(!all.length, `a Squire could not throw these from a bare hand: ${all}`);
    want(!blocked.some((b) => b.why === 'great' || b.why === 'focus'), `a spell was refused for want of a spellcaster: ${JSON.stringify(blocked)}`);
  }
}

section('the keys in play, an empty key, F, the art bar');
{
  // no mentor: no keys, nothing said, no bar
  seedSave(SQUIRE);
  clean();
  want(arts.use(1) === false && blocked.length === 0 && arts.bar().length === 0 && arts.attack() === false, 'a man with no mentor has keys, or a bar');
  // an empty key, a stale key
  const st = trained({ lv: [7, 3, 9, 3, 3], rank: 'Knight', learned: ['lunge', 'firebolt'], keys: ['lunge', null, null, null, null, 'firebolt'] });
  clean();
  put(OPEN.x, OPEN.z, OPEN.x + 5, OPEN.z);
  want(arts.use(2) === false && blocked.at(-1)?.why === 'empty' && blocked.at(-1)?.art === null && blocked.at(-1)?.key === 2, `an empty key: ${JSON.stringify(blocked)}`);
  st.training.keys[2] = 'whirl'; // (by hand: an art he does not know)
  want(arts.use(3) === false && blocked.at(-1)?.why === 'empty', 'a key holding an art he does not know was cast');
  const bar = arts.bar();
  want(bar.length === 6 && bar.map((b) => b.slot).join() === '1,2,3,4,5,6', `the bar: ${bar.map((b) => b.slot)}`);
  want(bar[0].art?.id === 'lunge' && bar[0].state === 'ready' && bar[1].art === null && bar[1].state === 'empty' && bar[2].state === 'empty' && bar[2].art === null, `the bar's states: ${bar.map((b) => b.state)}`);
  want(bar[5].art?.id === 'firebolt' && bar[5].state === 'ready', `a Knight's Firebolt with no spellcaster (bare hands do): ${bar[5].state}`);
  // (a bare hand casts at any rank: a Squire's tile is ready too — no tile waits on a spellcaster any more)
  for (const rank of ['Squire', 'Lord', 'King']) {
    st.rank = rank;
    want(arts.bar()[5].state === 'ready' && arts.refusal(P.artById('firebolt')) === '', `a ${rank}'s Firebolt with no spellcaster: ${arts.bar()[5].state} (${arts.refusal(P.artById('firebolt'))})`);
  }
  st.rank = 'Knight';
  want(arts.bar().every((b) => ['ready', 'wait', 'on', 'empty'].includes(b.state)), `the bar's states: ${arts.bar().map((b) => b.state)}`);
  arts.use(1);
  want(arts.bar()[0].state === 'wait' && arts.bar()[0].wait > 0, 'a cooling art not shown waiting');
  step(1);
  // F: the Spark with a spellcaster, nothing without
  clean();
  put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
  want(arts.attack() === false, 'F with his weapon in hand and his feet on the ground took the press');
  S.setFocus('wand');
  pell(OPEN.x + 6, OPEN.z);
  const sparked = arts.attack();
  step(1.2);
  want(sparked === true && struck.some((s) => s.art === 'spark'), `F with the wand in hand: ${sparked}, ${JSON.stringify(struck.map((s) => s.art))}`);
  // F in the air: the Falling Cut once the Rising Cut is known, with a weapon — borrowing it from a spellcaster
  const air = (setup) => {
    clean();
    setup();
    pell(OPEN.x + 1.2, OPEN.z);
    put(OPEN.x, OPEN.z, OPEN.x + 1.2, OPEN.z);
    step(0.1);
    player.launch(9.4);
    step(0.3);
    const took = arts.attack();
    const showing = arts.showing();
    step(2);
    return { took, showing, fell: struck.some((s) => s.art === 'falling') };
  };
  trained({ lv: [7, 3, 9, 3, 3], rank: 'Knight', learned: ['lunge', 'whirl', 'rising', 'firebolt'] });
  let a = air(() => {});
  want(a.took && a.fell, `F in the air, the Rising Cut learned: ${JSON.stringify(a)}`);
  a = air(() => S.setFocus('staff'));
  want(a.took && a.fell && a.showing === 'weapon', `F in the air with the staff in hand: ${JSON.stringify(a)}`);
  a = air(() => {
    S.setFocus(null);
    player.setUnarmed(true);
  });
  want(!a.took && !a.fell, `F in the air with empty hands: ${JSON.stringify(a)}`);
  trained({ lv: [7, 3, 9, 3, 3], rank: 'Knight', learned: ['lunge', 'whirl', 'firebolt'] });
  a = air(() => {});
  want(!a.took && !a.fell, `F in the air with no Rising Cut: ${JSON.stringify(a)}`);
}

section('a place’s peace, and Highstrand’s');
{
  trained({ lv: [7, 3, 9, 3, 3], rank: 'Knight', learned: ['lunge', 'firebolt', 'wild'], focus: 'wand' });
  clean();
  peaceHere = (x, y) => (y > STOREY_Y - 0.5 ? 'Not among the books.' : null);
  pell(48 + 6, 0, { y: STOREY_Y });
  put(48, 0, 54, 0); // (upstairs: the topmost floor there)
  want(Math.abs(player.pos.y - STOREY_Y) < 1e-6, `not stood on the upper floor (${player.pos.y} against ${STOREY_Y})`);
  want(!arts.use(2) && blocked.at(-1)?.why === 'peace' && blocked.at(-1)?.line === 'Not among the books.', `an art upstairs: ${JSON.stringify(blocked)}`);
  want(arts.refusal(P.artById('wild')) === 'peace', 'refusal() does not say peace upstairs');
  put(48, 0, 54, 0, terrainHeight(48, 0)); // (downstairs)
  want(arts.use(3), `an art downstairs refused: ${JSON.stringify(blocked.at(-1))}`);
  clean();
  player.peaceful = true;
  put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
  want(!arts.use(3) && blocked.at(-1)?.why === 'peace' && blocked.at(-1)?.line === undefined, `Highstrand's peace: ${JSON.stringify(blocked)}`);
  player.peaceful = false;
}

section('floors: the ground and the walls asked from a floor, a storey let be');
{
  const learned = ['lunge', 'whirl', 'firebolt', 'fireball', 'chain', 'starfall', 'crossbow', 'caltrops', 'firepot', 'snare', 'springald', 'wild', 'push', 'flames', 'stormstep', 'grasp', 'thorn'];
  trained({ lv: [18, 18, 18, 18, 18], rank: 'King', learned, keys: ['whirl', 'firebolt', 'caltrops', 'snare', 'springald', 'wild'], focus: 'staff' });
  // a pell upstairs and one downstairs, one over the other
  const twoFloors = (fromUp, keyOrHow, d = 1.6) => {
    clean();
    const lower = pell(48 + d, 0, { y: terrainHeight(48 + d, 0), kind: 'below' });
    const upper = pell(48 + d, 0, { y: STOREY_Y, kind: 'above' });
    put(48, 0, 48 + d, 0, fromUp ? Infinity : terrainHeight(48, 0));
    step(0.1);
    typeof keyOrHow === 'function' ? keyOrHow() : arts.use(keyOrHow);
    step(2.5);
    return { below: struck.filter((s) => s.t === lower).length, above: struck.filter((s) => s.t === upper).length };
  };
  for (const [what, key, d] of [['Whirlwind', 1, 1.6], ['a Firebolt', 2, 6], ['a Wild Bolt', 6, 6]]) {
    const up = twoFloors(true, key, d);
    const down = twoFloors(false, key, d);
    want(up.above > 0 && up.below === 0, `${what} cast upstairs struck ${JSON.stringify(up)} (the upper pell only, wanted)`);
    want(down.below > 0 && down.above === 0, `${what} cast downstairs struck ${JSON.stringify(down)} (the lower pell only, wanted)`);
  }
  {
    const up = twoFloors(true, () => arts.swing(), 1.2);
    want(up.above === 1 && up.below === 0, `a swing upstairs struck ${JSON.stringify(up)}`);
  }
  // the arts no other check casts: Flames' fan and Chain Lightning, each on its own floor — and the two kinds that
  // came with the fifth virtue: the dragic's stones thrown by thought, the meric's thorn up out of the floor
  for (const [what, id, d] of [['Flames', 'flames', 1.6], ['Chain Lightning', 'chain', 6], ['The Unseen Hand', 'grasp', 6], ['A Thorn Spear', 'thorn', 6]]) {
    S.setKey(1, id);
    const up = twoFloors(true, 1, d);
    const down = twoFloors(false, 1, d);
    want(up.above > 0 && up.below === 0, `${what} cast upstairs struck ${JSON.stringify(up)} (the upper pell only, wanted)`);
    want(down.below > 0 && down.above === 0, `${what} cast downstairs struck ${JSON.stringify(down)} (the lower pell only, wanted)`);
  }
  // and a Starfall: its stars come down on the floor it was called down on, though he goes below as they fall.
  // (Pells as wide as the round the stars fall over, so every star's burst reaches the one on its floor — nothing
  // left to chance — stood where every star comes down over the upper floor.)
  {
    S.setKey(1, 'starfall');
    const fall = (fromUp, goBelow) => {
      clean();
      const lower = pell(50, 0, { y: terrainHeight(50, 0), r: 5, kind: 'below' });
      const upper = pell(50, 0, { y: STOREY_Y, r: 5, kind: 'above' });
      put(42, 0, 50, 0, fromUp ? Infinity : terrainHeight(42, 0));
      step(0.1);
      arts.use(1);
      step(0.8); // (the first star is called at 0.5 s; it lands 0.42 s later)
      if (goBelow) player.respawn(42, 0, terrainHeight(42, 0));
      step(3);
      return { below: struck.filter((s) => s.t === lower).length, above: struck.filter((s) => s.t === upper).length };
    };
    const count = P.artById('starfall').does[0].count;
    const up = fall(true, false);
    const down = fall(false, false);
    const went = fall(true, true);
    want(up.above === count && up.below === 0, `a Starfall called down upstairs struck ${JSON.stringify(up)} (the upper pell ${count} times, wanted)`);
    want(down.below === count && down.above === 0, `a Starfall called down downstairs struck ${JSON.stringify(down)} (the lower pell ${count} times, wanted)`);
    want(went.above === count && went.below === 0, `a Starfall called down upstairs, he gone below: struck ${JSON.stringify(went)} (the upper pell ${count} times, wanted)`);
  }
  S.setKey(1, 'whirl');
  // aimed: a pell on another floor is not turned to
  clean();
  pell(48 + 6, 0, { y: STOREY_Y });
  put(48, 0, 48, 6, terrainHeight(48, 0)); // (turned away, the eye on the upper pell's line)
  camYaw = Math.atan2(6, 0) - Math.PI;
  want(arts.aim().target === null, 'the aim turned to a pell on the floor above');
  put(48, 0, 48, 6);
  camYaw = Math.atan2(6, 0) - Math.PI;
  want(arts.aim().target !== null, 'the aim did not turn to a pell on his own floor');
  // laid upstairs: on the upper floor; a bolt loosed upstairs flies at the upper floor
  for (const [fromUp, floorY] of [[true, STOREY_Y], [false, null]]) {
    for (const key of [3, 4, 5]) {
      clean();
      put(48, 0, 54, 0, fromUp ? Infinity : terrainHeight(48, 0));
      step(0.1);
      arts.use(key);
      step(1.4);
      const at = laid[0]?.y;
      const wantY = floorY ?? terrainHeight(48 + 0.9, 0);
      want(at !== undefined && (fromUp ? Math.abs(at - STOREY_Y) < 1e-6 : Math.abs(at - STOREY_Y) > 2), `key ${key} ${fromUp ? 'upstairs' : 'downstairs'}: laid at ${at} (${fromUp ? `the upper floor ${STOREY_Y}` : `the land, about ${wantY.toFixed(2)}`})`);
    }
  }
  // what a foe springs or treads on: a snare and caltrops laid upstairs take a foe up there — never one standing
  // under them, below (only a foe springs a snare: these pells fight back)
  for (const [what, key, ahead] of [['A Snare', 4, 0.9], ['Caltrops', 3, P.artById('caltrops').does[0].dist]]) {
    clean();
    put(48, 0, 54, 0); // (upstairs)
    step(0.1);
    arts.use(key);
    step(1.2); // (laid)
    const beneath = pell(48 + ahead, 0, { y: terrainHeight(48 + ahead, 0), hostile: true, kind: 'below' });
    step(1.2);
    const above = pell(48 + ahead, 0, { y: STOREY_Y, hostile: true, kind: 'above' });
    step(1.2);
    want(!struck.some((s) => s.t === beneath) && struck.some((s) => s.t === above), `${what} laid upstairs struck ${JSON.stringify(struck.map((s) => s.t.kind))} (the foe above only, wanted)`);
  }
  clean();
  put(42, 0, 54, 0);
  step(0.1);
  glows.length = 0;
  arts.use(2);
  step(0.4);
  const g = glows.at(-1);
  want(g && g.position.y > STOREY_Y + 0.2 && g.position.y < STOREY_Y + 2.5, `a Firebolt loosed upstairs flies at ${g?.position.y} (the upper floor is ${STOREY_Y})`);
  step(2);
  // A bolt keeps the floor it was loosed on (not his feet as it flies), and so does the fire it bursts into, and the
  // quarrels of a springald set down upstairs. Each loosed upstairs, and then he is set down below at once: it flies
  // on at the upper floor, and strikes the pell up there — never the one beneath it.
  {
    const goneBelow = (key, inFlight) => {
      clean();
      const above = pell(55, 0, { y: STOREY_Y, kind: 'above' });
      const beneath = pell(55, 0, { y: terrainHeight(55, 0), kind: 'below' });
      put(42, 0, 55, 0);
      step(0.1);
      glows.length = 0;
      arts.use(key);
      step(inFlight);
      const flying = glows.at(-1) ?? null;
      player.respawn(42, 0, terrainHeight(42, 0)); // (downstairs, under the slab)
      want(player.pos.y < STOREY_Y - 2, `not set down below the upper floor (${player.pos.y})`);
      step(0.15);
      const flyingY = flying?.position.y ?? null;
      step(3);
      return { flyingY, above: struck.filter((s) => s.t === above).length, beneath: struck.filter((s) => s.t === beneath).length };
    };
    let gb = goneBelow(2, 0.35); // (the Firebolt: loosed 0.24 s into the cast)
    want(gb.flyingY !== null && gb.flyingY > STOREY_Y + 0.2, `a Firebolt loosed upstairs flies at ${gb.flyingY} once he has gone below (the upper floor is ${STOREY_Y})`);
    want(gb.above > 0 && gb.beneath === 0, `a Firebolt loosed upstairs, he gone below: struck ${JSON.stringify(gb)} (the pell above only, wanted)`);
    S.setKey(1, 'fireball');
    gb = goneBelow(1, 0.5); // (the Fireball: loosed 0.38 s in — and the fire it bursts into)
    want(gb.above > 0 && gb.beneath === 0, `a Fireball loosed upstairs, he gone below: struck ${JSON.stringify(gb)} (the pell above only, wanted)`);
    S.setKey(1, 'whirl');
    gb = goneBelow(5, 0.8); // (the Springald: set 0.7 s in; its first quarrel half a second later)
    want(gb.above > 0 && gb.beneath === 0, `a Springald set upstairs, he gone below: its quarrels struck ${JSON.stringify(gb)} (the pell above only, wanted)`);
  }
  // the Storm Step's blink feels for walls on his floor too (asked below, with every other wall question)
  clean();
  S.setKey(6, 'stormstep');
  put(OPEN.x, OPEN.z, OPEN.x + 10, OPEN.z);
  step(0.1);
  const before = player.pos.x;
  arts.use(6);
  step(0.6);
  want(player.pos.x - before > 7, `the Storm Step carried him ${(player.pos.x - before).toFixed(2)} (its blink did not run)`);
  S.setKey(6, 'wild');
  // every ground read was asked from a height; every wall on a floor
  want(fromYs.length > 100 && fromYs.every((y) => Number.isFinite(y)), `${fromYs.filter((y) => !Number.isFinite(y)).length} of ${fromYs.length} ground reads asked from no height`);
  const calls = globalThis.__bumpCalls ?? [];
  const fns = new Set(calls.map((c) => c.fn));
  want(['solidAt', 'rectOnLine', 'pushOut'].every((fn) => fns.has(fn)), `not every wall question was asked (${[...fns]}): the check proves too little`);
  const floorless = calls.filter((c) => !Number.isFinite(c.floor));
  want(calls.length > 50 && floorless.length === 0, `${floorless.length} of ${calls.length} wall questions asked on no floor (${[...new Set(floorless.map((c) => c.fn))]})`);
  // with bump.js's floors (when it has them): a wall of the floor above stops no bolt below, and one below does
  const honours = !bump.solidAt([{ minX: -1, maxX: 1, minZ: -1, maxZ: 1, y0: 50, y1: 53 }], 0, 0, 0, 0);
  if (honours) {
    for (const [wallY0, wallY1, stops] of [[STOREY_Y, STOREY_Y + 3.6, false], [landTop - 1, STOREY_Y - 0.25, true]]) {
      clean();
      walls.push({ minX: 50.8, maxX: 51.2, minZ: -3, maxZ: 3, y0: wallY0, y1: wallY1 });
      const target = pell(54, 0, { y: terrainHeight(54, 0) });
      put(48, 0, 54, 0, terrainHeight(48, 0));
      step(0.1);
      arts.use(2);
      step(2);
      want(struck.some((s) => s.t === target) !== stops, `a Firebolt below a wall at ${wallY0.toFixed(1)}–${wallY1.toFixed(1)}: ${stops ? 'went through' : 'was stopped'}`);
    }
    // and a springald set down upstairs beside a wall: one of the floor below (a partition under an upper room) does
    // not push it off its spot — it is not on his floor; one of his own floor does
    for (const [wallY0, wallY1, pushed] of [[landTop - 1, STOREY_Y - 0.25, false], [STOREY_Y, STOREY_Y + 3.6, true]]) {
      clean();
      walls.push({ minX: 47, maxX: 51, minZ: 0.3, maxZ: 0.7, y0: wallY0, y1: wallY1 });
      put(48, 0, 54, 0); // (upstairs: its spot a long pace ahead, 0.3 from the wall's side)
      step(0.1);
      arts.use(5);
      step(1.2);
      const s = laid.find((l) => l.kind === 'springald');
      const moved = s ? Math.hypot(s.x - 49.2, s.z) : null;
      want(s && (pushed ? moved > 0.2 : moved < 0.01), `a springald set upstairs beside a wall ${pushed ? 'of his own floor' : 'of the floor below'}: ${s ? `moved ${moved.toFixed(2)} off its spot` : 'not set down'}`);
    }
    console.log('  bump.js keeps floors: walls of another storey tried against bolts and a springald');
  } else {
    console.log('  (bump.js keeps no floors here yet: the walls of another storey were not tried — every question was asked on a floor)');
  }
}

section('the test world’s commands');
{
  const { ascentCommands } = await import('../../src/proving/ascentCommands.js');
  class Refused extends Error {}
  const C = Object.fromEntries(ascentCommands({ fail: (line) => { throw new Refused(line); } }).map((c) => [c.name, c]));
  const run = (line, game = {}) => {
    const [name, ...args] = line.split(/\s+/);
    try {
      return { ok: true, said: C[name].run(args, game) };
    } catch (e) {
      if (!(e instanceof Refused)) throw e;
      return { ok: false, said: e.message };
    }
  };
  let st = seedSave([1, 1, 1, 1, 1]);
  let r = run('mentor');
  want(r.ok && /No mentor yet/.test(r.said), `mentor (none): ${r.said}`);
  r = run('mentor idonea');
  want(r.ok && st.training?.mentor === 'idonea' && /any rank/.test(r.said), `mentor idonea at Peasant: ${r.said}`);
  // a master by the kind he is known for: the dragic's is Lady Basilia, the meric's Elder Oswin — and the
  // sorcerer's, which she was, is nobody's now
  r = run('mentor dragic');
  want(r.ok && st.training.mentor === 'basilia', `mentor dragic: ${r.said}`);
  r = run('mentor meric');
  want(r.ok && st.training.mentor === 'oswin' && /Elder Oswin/.test(r.said), `mentor meric: ${r.said}`);
  r = run('mentor oswin');
  want(r.ok && st.training.mentor === 'oswin', `mentor oswin: ${r.said}`);
  r = run('mentor sorcerer');
  want(!r.ok && st.training.mentor === 'oswin' && MASTER_ORDER.every((id) => r.said.includes(id)) && PATH_ORDER.every((id) => r.said.includes(id)) && !/sorcerer/.test(r.said), `mentor sorcerer: ${r.said}`);
  r = run('mentor __proto__');
  want(!r.ok && st.training.mentor === 'oswin', `mentor __proto__: ${r.said}`);
  r = run('mentor none');
  want(r.ok && !st.training, `mentor none: ${r.said}`);
  // a hand-edited save that wrote a level as a word: the title written by hand is still one of the five
  const worded = statsOf([1, 1, 1, 1, 1]);
  worded.ath.level = '9';
  st = seedSave([1, 1, 1, 1, 1], { stats: worded });
  try {
    r = run('mentor idonea');
  } catch (e) {
    r = { ok: false, said: `${e.name}: ${e.message}` };
  }
  want(r.ok && st.training?.title === 'wizard', `mentor idonea at Peasant, a level written as a word: ${r.said} (title ${st.training?.title})`);
  st = seedSave(SQUIRE);
  r = run('mentor warin');
  want(r.ok && st.training.mentor === 'warin' && st.history.at(-1)?.type === 'mentor', `mentor warin at Squire (the game's own choosing): ${r.said}`);
  r = run('title');
  want(r.ok && /Swordsman/.test(r.said) && KEYS.every((k) => r.said.includes(`${S.STAT_NAMES[k]} 3`)), `title (his five virtues' levels beside it): ${r.said}`);
  // (the wizard's twelve: all learned, the first six of them — in the order they are taught — on his six keys)
  r = run('art all wizard');
  want(r.ok && P.artsOf('wizard').length === 12 && P.artsOf('wizard').every((a) => st.training.learned[a.id]) && JSON.stringify(st.training.keys) === JSON.stringify(P.artsOf('wizard').slice(0, 6).map((a) => a.id)) && S.focusInHand() === 'wand', `art all wizard: ${r.said} · keys ${st.training.keys} · ${S.focusInHand()}`);
  want((r.said.match(/not carried/g) ?? []).length === 6, `art all wizard: twelve spells and six keys, and ${(r.said.match(/not carried/g) ?? []).length} told as not carried — ${r.said}`);
  r = run('art lunge');
  want(r.ok && st.training.learned.lunge && /not carried/.test(r.said), `art lunge with full keys: ${r.said}`);
  r = run('art spark');
  want(!r.ok && /no lesson/.test(r.said), `art spark: ${r.said}`);
  r = run('art nothing');
  want(!r.ok, `art nothing: ${r.said}`);
  r = run('keys 6 lunge');
  want(r.ok && st.training.keys[5] === 'lunge', `keys 6 lunge: ${r.said}`);
  r = run('keys 1 lunge');
  want(r.ok && st.training.keys[0] === 'lunge' && st.training.keys[5] === 'firebolt', `keys 1 lunge (a swap): ${st.training.keys}`);
  r = run('keys 2 whirl');
  want(!r.ok && /not learned/.test(r.said), `keys 2 whirl (not learned): ${r.said}`);
  r = run('keys 9 lunge');
  want(!r.ok, `keys 9: ${r.said}`);
  r = run('keys clear');
  want(r.ok && st.training.keys.every((k) => k === null), `keys clear: ${st.training.keys}`);
  r = run('focus staff');
  want(r.ok && S.focusInHand() === 'staff', `focus staff: ${r.said}`);
  r = run('focus __proto__');
  want(!r.ok && S.focusInHand() === 'staff', `focus __proto__: ${r.said}`);
  r = run('art none');
  want(r.ok && Object.keys(st.training.learned).length === 0 && S.focusInHand() === null, `art none: ${r.said}`);
  r = run('focus wand');
  want(!r.ok && /no wizard/.test(r.said), `focus with no spell: ${r.said}`);
  for (const [word, path] of [['dragic', 'dragic'], ['meric', 'meric'], ['sword', 'sword']]) {
    r = run(`art all ${word}`);
    want(r.ok && P.artsOf(path).every((a) => st.training.learned[a.id]), `art all ${word}: ${r.said}`);
  }
  r = run('art all sorcerer');
  want(!r.ok && PATH_ORDER.every((id) => r.said.includes(id)) && !/sorcerer/.test(r.said), `art all sorcerer (no path now): ${r.said}`);
  r = run('art all');
  want(r.ok && P.allNumbered().length === 41 && S.artsKnown().length === 41, `art all: ${S.artsKnown().length} known of ${P.allNumbered().length}`);
  r = run('art');
  want(r.ok && /Swordsman \(Athleticism/.test(r.said) && /key 1/.test(r.said), `art (the list): ${r.said.slice(0, 160)}`);
  want(PATH_ORDER.every((id) => r.said.includes(`${PATHS[id].name} (${S.STAT_NAMES[PATHS[id].virtue]} `)) && P.allNumbered().every((a) => r.said.includes(`[${a.id}] learned`)), `art (the list): not every kind by its own virtue, or not every art learned — ${r.said.slice(0, 240)}`);
  r = run('mentor');
  want(r.ok && /Knows 41 of the 41 arts/.test(r.said), `mentor (his arts counted): ${r.said}`);
  r = run('stone shown');
  want(!r.ok && /Master Gervase/.test(r.said), `stone shown for Sir Warin's squire: ${r.said}`);
  run('mentor gervase');
  r = run('stone shown');
  want(r.ok && S.stoneShown(), `stone shown for Master Gervase's squire: ${r.said}`);
  r = run('stone hidden');
  want(r.ok && !S.stoneShown(), `stone hidden: ${r.said}`);
  run('stone shown');
  r = run('mentor warin');
  want(r.ok && st.training.mentor === 'warin' && !('shown' in (st.training ?? {})), `mentor warin after Master Gervase showed him the stone: ${JSON.stringify(st.training.shown)} kept`);
  st.met = { warin: true, idonea: true, oswin: true, miller: true };
  for (const id of MASTER_ORDER) {
    r = run(`${id} forget`);
    want(r.ok && !st.met[id] && st.met.miller === true, `${id} forget: ${r.said} (${JSON.stringify(st.met)})`);
    want(C[id].forgets === true, `${id}'s command is not one “forget ${id}” hands on to`);
  }
  r = run('warin remember');
  want(!r.ok, `warin remember: ${r.said}`);
  r = run('crown', { place: () => 'village', abed: () => false, ascent: { places: () => ({}) } });
  want(!r.ok && /not reached King/.test(r.said), `crown before King: ${r.said}`);
}

section('How to Play: every kind of art whose blows carry no weapon is told that it grows with his rank');
{
  // (arts.js damageOf: a piece marked `weapon` lands by the weapon in hand and his edge, every other piece by
  // CONFIG.paths.rankPower of his rank — so a kind none of whose damaging pieces carries the weapon grows with
  // his rank, and one whose every piece carries it grows with the weapon instead)
  const { rulesHtml } = await import('../../src/ui/rules.js');
  const text = rulesHtml().replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  const damaging = (o, out = []) => {
    if (Array.isArray(o)) o.forEach((x) => damaging(x, out));
    else if (o && typeof o === 'object') {
      if (typeof o.dmg === 'number' && o.dmg > 0) out.push(o);
      for (const v of Object.values(o)) if (v && typeof v === 'object') damaging(v, out);
    }
    return out;
  };
  // each kind's word, as the same page names the five: "Sir Warin the swordsman’s six cuts, Dame Idonea the
  // wizard’s twelve spells, … and Elder Oswin the meric’s six arts of healing and growing" (its count, where it
  // gives one, the table's own)
  const kinds = /ONLY their own kind of art — ([^—]*)—/.exec(text)?.[1] ?? '';
  const kindOf = {};
  for (const id of PATH_ORDER) {
    const said = new RegExp(`the ${PATHS[id].name.toLowerCase()}’s ([^,]*?)(?:,| and [A-Z]|$)`).exec(kinds)?.[1]?.trim();
    if (!want(said, `How to Play does not name the ${PATHS[id].name}'s kind of art among the five (“${kinds}”)`)) continue;
    const counted = Array.from({ length: 40 }, (_, n) => P.inWords(n + 1)).find((w) => said.startsWith(`${w} `));
    want(!counted || counted === P.inWords(P.artsOf(id).length), `How to Play counts the ${PATHS[id].name}'s arts as ${counted}: the table has ${P.artsOf(id).length} (“${said}”)`);
    kindOf[id] = (counted ? said.slice(counted.length + 1) : said).toLowerCase();
  }
  want(new Set(Object.values(kindOf)).size === Object.keys(kindOf).length, `How to Play gives two kinds one name: ${JSON.stringify(kindOf)}`);
  // what grows with his rank is told once: either kind by kind, or as "every other kind" beside the kinds that are
  // "the weapon in your hand" (and then THOSE are the excepted ones, by the page's own naming of them)
  const grows = text.match(/[^.]*\bgrows? with your rank[^.]*\./g) ?? [];
  want(grows.length === 1, `How to Play tells ${grows.length} times what grows with his rank: ${JSON.stringify(grows)}`);
  const others = /every other kind/i.test(grows[0] ?? '');
  const byWeapon = (text.match(/([A-Z][\w’ ]*?) are the weapon in your hand/)?.[1] ?? '').toLowerCase();
  want(!others || byWeapon, `How to Play says every OTHER kind grows with his rank, and names no kind that does not (“… are the weapon in your hand”): “${grows[0]?.trim()}”`);
  for (const id of PATH_ORDER) {
    const kind = kindOf[id];
    if (!kind) continue;
    const pieces = damaging(P.ARTS.filter((a) => a.path === id).map((a) => a.does ?? []));
    const told = others ? kind !== byWeapon : new RegExp(`\\b${kind}\\b`, 'i').test(grows[0] ?? '');
    want(pieces.length > 0, `the ${PATHS[id].name}'s arts deal no blow at all: the check proves nothing of them`);
    if (pieces.length && pieces.every((p) => !p.weapon)) want(told, `How to Play: the ${PATHS[id].name}'s arts (“${kind}”) carry no weapon (${pieces.length} damaging pieces) and grow with his rank, but are not told so — “${grows[0]?.trim()}”`);
    if (pieces.length && pieces.every((p) => p.weapon)) want(!told, `How to Play: the ${PATHS[id].name}'s arts (“${kind}”) grow with the weapon, yet are told they grow with his rank — “${grows[0]?.trim()}”`);
    want(!pieces.length || pieces.every((p) => !p.weapon) || pieces.every((p) => p.weapon), `the ${PATHS[id].name}'s arts are some by the weapon and some not: How to Play can tell neither of the whole kind`);
  }
  // …and the page knows the five virtues' change: no sorcerer among the kinds (sorcery is the wizard's own word
  // now), and no number it reads from a rule that is gone (the rank at which bare hands began)
  want(!/sorcerer/i.test(text) && !/undefined|NaN/.test(text), `How to Play still speaks of a sorcerer, or has a hole: ${(text.match(/[^.]*(sorcerer|undefined|NaN)[^.]*\./i) ?? [''])[0].trim().slice(0, 200)}`);
}

section('the sacred rule: the choosing, a lesson, a device built, the stone, the work and the crown pay no XP');
{
  // (coins buy comfort and swagger, never virtue: what the masters' rules give is coins and history lines alone —
  // every virtue's level and XP, his rank, his streak and his strength are as they were, and no line they add to
  // the history trains a virtue. Weighed around each rule of state.js, for each master.)
  const flat = (o, at = '') => Object.entries(o ?? {}).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${at}${k}.`) : [[`${at}${k}`, v]]));
  const weigh = () => {
    const { stats, rank, streak, stamina } = S.getState();
    return new Map(flat({ stats, rank, streak, stamina }));
  };
  const paysNothing = (what, rule) => {
    const before = weigh();
    const lines = S.getState().history.length;
    const done = rule();
    const after = weigh();
    const added = S.getState().history.slice(lines);
    const moved = [...new Set([...before.keys(), ...after.keys()])].filter((k) => before.get(k) !== after.get(k));
    want(done, `${what}: the rule refused (${JSON.stringify(done)}), so it weighed nothing`);
    want(!moved.length, `${what}: paid what coins never buy — ${moved.map((k) => `${k} ${before.get(k)} → ${after.get(k)}`).join(', ')}`);
    want(added.every((h) => h.statTrained === null), `${what}: a line of the history trains a virtue: ${JSON.stringify(added)}`);
  };
  for (const id of MASTER_ORDER) {
    seedSave([5, 5, 5, 5, 5]);
    paysNothing(`${id}: the choosing`, () => S.chooseMentor(id));
    // (a lesson of every kind — the dragic's and the meric's among them — each from its own master)
    for (const art of ['lunge', 'firebolt', 'wild', 'mindspeech', 'shadowstep', 'mend', 'vines']) paysNothing(`${id}: the lesson of ${art}`, () => S.learnArt(art, MASTER_ORDER.find((q) => CONFIG.masters[q].path === P.artById(art).path)));
    paysNothing(`${id}: the Crossbow taught, to wait at the bench`, () => S.setArtToBuild('crossbow'));
    paysNothing(`${id}: the Crossbow built`, () => S.learnArt('crossbow'));
    paysNothing(`${id}: a place he stands in noted`, () => S.notePlace('grove'));
    paysNothing(`${id}: an art put on a key, and a spellcaster taken up`, () => S.setKey(6, 'mend') && S.setFocus('staff'));
    seedSave([18, 18, 18, 18, 18], { coronationAt: '2026-01-01T00:00:00.000Z' });
    S.chooseMentor(id);
    if (id === 'gervase') paysNothing(`${id}: the stone shown`, () => S.showStone());
    for (const task of ['wolves', 'boar', 'bandits']) {
      paysNothing(`${id}: the ${task} taken`, () => S.takeTask(task));
      paysNothing(`${id}: the ${task} done`, () => S.finishTask(task, 'wits', `Ended the ${task}`));
    }
    paysNothing(`${id}: the Coronation`, () => S.coronationOwed() && S.holdCoronation());
  }
}

// ---------- the end ----------
if (faults.length) {
  console.log(`\nNOT GOOD — ${faults.length} fault${faults.length === 1 ? '' : 's'}:`);
  for (const f of faults.slice(0, 60)) console.log(`  · ${f}`);
  if (faults.length > 60) console.log(`  … and ${faults.length - 60} more`);
  process.exit(1);
}
console.log('\nall good: the masters’ rules hold, over five virtues');
process.exit(0);
