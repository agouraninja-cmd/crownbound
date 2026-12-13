// The Four Masters' rules, proved in plain node (a dev tool, not the game):
//   node scripts/bench/rules.node.mjs
// The save's rules (src/state/state.js's training, src/state/paths.js) and the arts in play
// (src/combat/arts.js), each against the rule as the design states it:
//   · the TITLE — the path of his strongest virtue — over every level a Squire can stand at and a
//     sample of every other rank's: a tie keeps the title held; a first title (or one passed) goes to
//     his mentor's own path if it is among the strongest, then to the most XP toward its next level,
//     then to the paths' order; settled as he levels (told once, in the history, with 'title' emitted
//     between 'stats' and 'coronation'), in the test world's commit('stats'), and silently at a load;
//   · the mentor chosen once, from Squire, by one of the four names only;
//   · the migration of every shape of v5's `path`, good and bad, and the vetting of `training` at every
//     load (a good one comes through untouched; `__proto__` and its kind are never a name);
//   · the keys: the first empty one, a swap, a key cleared, all six full, a stale key;
//   · what his mentor can teach (one art a path, each by its own virtue, a device waiting holding back
//     only devices) and what comes next, over seeded levels and learned arts;
//   · learnArt's refusals (each art by its OWN virtue, never his title's), the wand with the first spell,
//     the history naming the mentor; devices for anyone; a spellcaster for anyone who knows a spell; his
//     outfit's share by his title; a title that is always one of the four (levels a save wrote as words);
//   · the arts in play: each art's blow by its OWN virtue, the edge with a mentor, a cut borrowing the
//     weapon from a spellcaster in hand, bare hands, a spellcaster's cost and wait for spells only, the
//     keys, an empty key, F in the air and with a spellcaster, the art bar, a place's peace, and FLOORS
//     — every ground read and every wall asked from a floor (the Storm Step's blink among them), targets on
//     another storey let be, what is laid upstairs laid on the upper floor, and a bolt, the fire it bursts
//     into and a springald's quarrels keeping the floor they were loosed on when he goes below;
//   · the plain swing of a man with no mentor (the weapon alone) and of a trained man;
//   · the test world's commands for all of it;
//   · the sacred rule: the choosing, a lesson, a device built, the stone shown, the work and the crown
//     pay no XP (nor rank, streak or strength), and no line they add to the history trains a virtue.
// Exits 1 on any fault. Run it after touching state.js's training, paths.js's rules or arts.js.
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
const { CONFIG, MASTER_ORDER, masterWho } = await import('../../src/state/config.js');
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
const KEYS = ['ath', 'int', 'wis', 'inf'];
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
const statsOf = (lv, xp = [0, 0, 0, 0]) => Object.fromEntries(KEYS.map((k, i) => [k, { level: lv[i], xp: xp[i] }]));
const rankOf = (lv) => CONFIG.ranks.reduce((at, r) => (lv.reduce((a, b) => a + b, 0) >= r.totalLevels ? r.title : at), CONFIG.ranks[0].title);
// lv: [ath, int, wis, inf]
function seedSave(lv, fields = {}, xp) {
  const save = { ...structuredClone(blank), rank: rankOf(lv), stats: statsOf(lv, xp), history: [], ...fields };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  const { messages } = S.loadState();
  want(!messages.some((m) => /could not be read/.test(m.text)), `a save was thrown away as unreadable (${JSON.stringify(fields).slice(0, 120)})`);
  emitted.length = 0;
  return S.getState();
}
const SQUIRE = [3, 3, 3, 3];
// the training as the save on the device holds it (every change is saved as it is made)
const stored = () => JSON.parse(localStorage.getItem(SAVE_KEY))?.training ?? null;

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
  const squireVectors = [];
  for (let a = 1; a <= 21; a++)
    for (let i = 1; i <= 21; i++)
      for (let w = 1; w <= 21; w++)
        for (let f = 1; f <= 21; f++) {
          const sum = a + i + w + f;
          if (sum >= 12 && sum <= 24) squireVectors.push([a, i, w, f]);
        }
  want(squireVectors.length === 10296, `a Squire can stand at ${squireVectors.length} level vectors, not 10,296`);
  const others = [];
  for (let n = 0; n < 40000; n++) {
    const lv = KEYS.map(() => 1 + Math.floor(rand() * 30));
    if (lv.reduce((x, y) => x + y, 0) >= 25) others.push(lv);
  }
  const xps = [[0, 0, 0, 0], [50, 50, 50, 50], null]; // (null: a seeded spread of each level's XP)
  let checked = 0;
  let wrong = 0;
  for (const lv of [...squireVectors, ...others]) {
    for (const xpPattern of xps) {
      const xp = xpPattern ?? lv.map((l) => Math.floor(rand() * CONFIG.xpPerLevel * l));
      const stats = statsOf(lv, xp);
      for (const current of [null, ...PATH_ORDER]) {
        for (const prefer of [null, ...PATH_ORDER]) {
          checked++;
          if (P.titleOf(stats, current, prefer) !== expectedTitle(stats, current, prefer) && wrong++ < 5) faults.push(`titleOf(${lv} xp ${xp}, held ${current}, mentor's ${prefer}) = ${P.titleOf(stats, current, prefer)}, not ${expectedTitle(stats, current, prefer)}`);
        }
      }
    }
  }
  console.log(`  ${checked.toLocaleString()} titles (${squireVectors.length.toLocaleString()} Squire vectors, ${others.length.toLocaleString()} others), ${wrong} wrong`);
  // the cases a reader would think of first
  const T = (lv, current, prefer, xp) => P.titleOf(statsOf(lv, xp), current, prefer);
  want(T([3, 3, 3, 3], null, 'wizard') === 'wizard', 'a four-way tie at the choosing: not his mentor’s own path');
  want(T([3, 3, 3, 3], null, null) === 'sword', 'a four-way tie with nothing to prefer: not the first path in order');
  want(T([3, 3, 3, 3], 'sorcerer', 'wizard') === 'sorcerer', 'a tie did not keep the title held');
  want(T([5, 3, 3, 3], 'sorcerer', 'wizard') === 'sword', 'a virtue strictly stronger did not take the title');
  want(T([5, 5, 3, 3], null, 'sorcerer', [0, 60, 0, 0]) === 'artificer', 'a first title among two tied: not the one with more XP toward its next level');
  want(T([5, 5, 3, 3], null, 'sorcerer', [0, 0, 0, 0]) === 'sword', 'a first title among two tied and level in XP: not the first in order');
  want(T([4, 8, 4, 4], null, 'sword', [399, 0, 0, 0]) === 'artificer', 'XP toward a level counted as a level');
}

section('settleTitle as he levels, in the test world, and at a load');
{
  for (const mentor of MASTER_ORDER) {
    const st = seedSave(SQUIRE);
    want(S.chooseMentor(mentor), `${mentor}: a Squire could not choose him`);
    want(st.training.title === CONFIG.masters[mentor].path, `${mentor}: a four-way tie at the choosing gave the title ${st.training.title}, not his own path's`);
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
    const st = seedSave([17, 17, 18, 17], { coronationAt: null });
    S.chooseMentor('basilia');
    want(st.training.title === 'wizard', `a man whose Wisdom leads was titled ${st.training.title}`);
    emitted.length = 0;
    S.addXp('inf', 1700 + 1800); // (Influence 17 → 19: past Wisdom's 18, and the 70th level)
    want(st.rank === 'King' && st.stats.inf.level === 19, `${st.rank} with Influence ${st.stats.inf.level}, not a King at 19, after the last deed`);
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
    const b = seedSave([5, 3, 3, 3]);
    S.chooseMentor('basilia');
    want(b.training.title === 'sword', `Athleticism 5 against three 3s gave the title ${b.training.title}`);
    b.stats.wis = { level: 9, xp: 0 };
    b.stats.inf = { level: 9, xp: 0 };
    S.commit('stats');
    want(b.training.title === 'sorcerer', `Wisdom and Influence set past his title together: ${b.training.title}, not his mentor's sorcerer`);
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
  }
}

section('the mentor: chosen once, from Squire, by name');
{
  let st = seedSave([1, 1, 1, 1]);
  want(!S.canChooseMentor() && !S.chooseMentor('warin') && !st.training, 'a Peasant chose a mentor');
  st = seedSave(SQUIRE);
  for (const bad of ['__proto__', 'constructor', 'toString', 'hasOwnProperty', 'Warin', 'sir', '', null, undefined, 7, {}, ['warin']]) {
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
  st = seedSave([12, 12, 12, 12]);
  want(S.canChooseMentor() && S.chooseMentor('gervase') && st.training.title === 'artificer', 'a Lord with no mentor could not choose one');
  for (const id of MASTER_ORDER) want(masterWho(id) === `${CONFIG.masters[id].honor} ${CONFIG.masters[id].name}`, `masterWho(${id}) = ${masterWho(id)}`);
}

section('learnArt: what is refused, what is kept');
{
  let st = seedSave(SQUIRE);
  want(S.learnArt('lunge') === false, 'an art was learned with no mentor');
  S.chooseMentor('basilia');
  emitted.length = 0;
  for (const bad of ['spark', 'falling', 'nothing', '__proto__', 'constructor', 'toString', '', null, 7]) want(S.learnArt(bad) === false, `learnArt(${String(bad)}) was not refused`);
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
  want(S.focusInHand() === null && !('focus' in st.training), 'a spellcaster in hand before any spell');
  r = S.learnArt('firebolt');
  want(r && r.key === 3 && S.focusInHand() === 'wand', `the first spell did not put the wand in his hand (${S.focusInHand()})`);
  S.setFocus('book');
  S.learnArt('frost');
  want(S.focusInHand() === 'book', 'a second spell took the book out of his hand');
  // devices: taught, waiting at the bench, built
  want(S.setArtToBuild('crossbow') && S.artToBuild() === 'crossbow', 'the Crossbow could not be set to wait at the bench');
  want(S.learnArt('wild') && S.learnArt('push'), 'a sorcerer’s art was held back by a device waiting (only devices are)');
  r = S.learnArt('crossbow');
  want(r && r.key === null, `the Crossbow, built with all six keys full, went on key ${r?.key}`);
  want(st.training.learned.crossbow && S.artToBuild() === null && !('building' in st.training), 'the device built is still waiting at the bench');
  want(JSON.stringify(st.training.keys) === JSON.stringify(['lunge', 'whirl', 'firebolt', 'frost', 'wild', 'push']), `the keys: ${st.training.keys}`);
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
  want(S.artsKnown().map((a) => a.id).join() === 'lunge,whirl,firebolt,frost,crossbow,caltrops,wild,push', `artsKnown: ${S.artsKnown().map((a) => a.id)}`);
  // each art by its OWN virtue, not his title's: titled Swordsman (Athleticism 9), Wisdom 3, Intelligence and Influence 1
  st = seedSave([9, 1, 3, 1]);
  S.chooseMentor('warin');
  want(st.training.title === 'sword', `Athleticism 9 against 1, 3 and 1: titled ${st.training.title}`);
  for (const id of ['lunge', 'whirl', 'rising', 'edge', 'firebolt', 'frost', 'crossbow', 'wild']) want(S.learnArt(id), `${id}: refused, though its own virtue has reached its level`);
  for (const id of ['flash', 'ward', 'caltrops', 'push']) want(S.learnArt(id) === false, `${id}: taught before its own virtue reached its level (by his title's virtue?)`);
  st.stats.int = { level: 3, xp: 0 };
  want(S.learnArt('caltrops') && S.learnArt('ward') === false, 'Intelligence 3 did not open the Caltrops alone');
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

section('what his mentor can teach, and what comes next, over seeded levels');
{
  let n = 0;
  for (let i = 0; i < 20000; i++) {
    const levels = Object.fromEntries(KEYS.map((k) => [k, 1 + Math.floor(rand() * 20)]));
    const learned = {};
    for (const id of PATH_ORDER) {
      const known = Math.floor(rand() * 7); // (a path's arts are learned in their order)
      for (const a of P.artsOf(id).slice(0, known)) learned[a.id] = 'd';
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
  }
  console.log(`  ${n.toLocaleString()} level vectors and learned sets`);
  // a new Squire is ready at once for every path's first art (every virtue starts at 1)
  want(P.teachable({ ath: 1, int: 1, wis: 1, inf: 1 }, {}).map((a) => a.id).join() === 'lunge,firebolt,crossbow,wild', 'a new squire is not ready for the four first arts');
  want(P.teachable({ ath: 1, int: 1, wis: 1, inf: 1 }, {}, 'crossbow').map((a) => a.id).join() === 'lunge,firebolt,wild', 'a device waiting held back more than devices');
}

section('devices, spellcasters, outfits and power — for anyone with a mentor');
{
  const st = seedSave([7, 4, 13, 9], { training: { mentor: 'warin', since: 'x', title: 'sword', learned: { lunge: 'd' }, keys: ['lunge', null, null, null, null, null] } });
  want(st.training.title === 'wizard', `the title on a load: ${st.training.title}`);
  // a device waiting, whatever his title
  for (const bad of ['firebolt', 'spark', 'lunge', '__proto__', 'constructor', 'nothing', 7]) want(!S.setArtToBuild(bad), `setArtToBuild(${bad}) was not refused`);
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
  want(S.virtueLevelOf('wizard') === 13 && S.virtueLevelOf('__proto__') === 0 && S.virtueLevelOf('nothing') === 0 && S.pathPower('nothing') === 1, 'virtueLevelOf / pathPower of what is no path');
  // the outfit's share: his title's, by his rank
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    st.rank = rank;
    for (const title of PATH_ORDER) {
      st.training.title = title;
      want(S.armorShare() === CONFIG.paths.armor[title][P.armorTier(rank)], `a ${rank} titled ${title}: armorShare ${S.armorShare()}`);
    }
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
  // a good v5 save of each path: Sir Warin's squire, his arts on the keys they were on
  for (const id of PATH_ORDER) {
    const arts = P.artsOf(id);
    const learned = Object.fromEntries([arts[0], arts[1], arts[3]].map((a) => [a.id, '2026-12-01']));
    const st = seedSave([12, 12, 12, 12], v5(id, { learned }));
    const t = st.training;
    want(!('path' in st), `${id}: the old path was kept beside the training`);
    want(t && t.mentor === 'warin' && t.since === '2026-11-30T10:00:00.000Z', `${id}: the training ${JSON.stringify(t)}`);
    want(t.title === id, `${id}: a four-way tie took the old path's title away (${t.title})`);
    want(JSON.stringify(t.learned) === JSON.stringify(learned), `${id}: the arts learned were not kept (${JSON.stringify(t.learned)})`);
    want(JSON.stringify(t.keys) === JSON.stringify([arts[0].id, arts[1].id, null, arts[3].id, null, null]), `${id}: the keys are ${t.keys}`);
  }
  // a v5 wizard with his staff; an artificer with a device waiting; a passed title
  let st = seedSave([3, 3, 9, 3], v5('wizard', { learned: { firebolt: 'd' }, focus: 'staff' }));
  want(st.training.focus === 'staff' && S.focusInHand() === 'staff', `a v5 wizard lost his staff (${st.training.focus})`);
  st = seedSave([3, 6, 3, 3], v5('artificer', { learned: { crossbow: 'd' }, building: 'caltrops' }));
  want(S.artToBuild() === 'caltrops', 'a v5 artificer’s device waiting at the bench was lost');
  st = seedSave([9, 3, 3, 3], v5('wizard', { learned: { firebolt: 'd' } }));
  want(st.training.title === 'sword', `an old wizard whose Athleticism leads is titled ${st.training.title}`);
  want(!st.history.some((h) => h?.type === 'title'), 'the migration wrote a change of title');
  // what v5 dropped and the new rules keep, and the other way round
  st = seedSave(SQUIRE, v5('sword', { learned: { lunge: 'd' }, building: 'crossbow' }));
  want(S.artToBuild() === 'crossbow', 'a swordsman’s device waiting was dropped (anyone may have one now)');
  st = seedSave(SQUIRE, v5('sword', { learned: { lunge: 'd' }, focus: 'wand' }));
  want(!('focus' in st.training) && S.focusInHand() === null, 'a spellcaster kept for a man who knows no spell');
  for (const bad of ['orb', '__proto__', 'constructor', 'toString', 7, true, ['wand']]) {
    st = seedSave(SQUIRE, v5('wizard', { learned: { firebolt: 'd' }, focus: bad }));
    want(!('focus' in st.training), `a spellcaster called ${JSON.stringify(bad)} was kept`);
  }
  st = seedSave(SQUIRE, v5('wizard', { learned: { firebolt: 'd' }, focus: null }));
  want(st.training.focus === null, 'a v5 wizard’s weapon in hand (focus null) was not kept');
  for (const bad of ['firebolt', 'spark', 'falling', 'nothing', '__proto__', 7, null, { id: 'crossbow' }]) {
    st = seedSave(SQUIRE, v5('artificer', { building: bad }));
    want(!('building' in st.training), `a device called ${JSON.stringify(bad)} was kept at the bench`);
  }
  st = seedSave(SQUIRE, v5('artificer', { learned: { crossbow: 'd' }, building: 'crossbow' }));
  want(!('building' in st.training), 'a device already built was kept waiting at the bench');
  // learned: a table of numbered arts, each by a day
  for (const odd of [null, [], 'lunge', 7, { lunge: null, whirl: false, rising: 0, edge: '', flash: true, storm: 1 }, { spark: 'd', falling: 'd', nothing: 'd' }]) {
    st = seedSave(SQUIRE, v5('sword', { learned: odd }));
    want(JSON.stringify(st.training.learned) === '{}' && JSON.stringify(st.training.keys) === JSON.stringify(NULL6()), `learned ${JSON.stringify(odd)} became ${JSON.stringify(st.training.learned)} / ${st.training.keys}`);
  }
  // a path that is none of the four: dropped, and he may choose
  for (const bad of ['swordsman', 'word', [], null, 3, {}, { id: 7 }, { id: 'swordsman' }, { id: 'constructor' }, { id: '__proto__' }, { id: 'toString' }]) {
    st = seedSave(SQUIRE, { path: bad });
    want(!('path' in st) && !('training' in st) && S.canChooseMentor(), `a path ${JSON.stringify(bad)}: ${JSON.stringify({ path: st.path, training: st.training })}`);
  }
  st = seedSave(SQUIRE, { path: { id: 'wizard', learned: { firebolt: 'd' } } }); // (no chosenAt)
  want(typeof st.training.since === 'string' && st.training.since, 'a v5 path with no day chosen has no day');
  // a training this build did not write
  const good = { mentor: 'gervase', since: '2026-12-07T09:00:00.000Z', title: 'artificer', learned: { crossbow: '2026-12-07', firebolt: '2026-12-07' }, keys: ['crossbow', null, 'firebolt', null, null, null], focus: 'book', building: 'caltrops', shown: '2026-12-07', later: { kept: true } };
  st = seedSave([3, 5, 3, 3], { training: structuredClone(good) });
  want(JSON.stringify(st.training) === JSON.stringify(good), `a good training did not come through as written: ${JSON.stringify(st.training)}`);
  for (const bad of [null, 7, 'warin', [], {}, { mentor: 'sir' }, { mentor: '__proto__' }, { mentor: 'constructor' }, { mentor: 'toString' }, { mentor: 7 }, { mentor: ['warin'] }]) {
    st = seedSave(SQUIRE, { training: bad });
    want(!('training' in st) && S.canChooseMentor(), `a training ${JSON.stringify(bad)} was kept`);
  }
  const keysCase = (keys) => seedSave([12, 12, 12, 12], { training: { ...structuredClone(good), keys } }).training.keys;
  want(JSON.stringify(keysCase(['firebolt', 'firebolt', 'crossbow', 'crossbow', null, null])) === JSON.stringify(['firebolt', null, 'crossbow', null, null, null]), 'an art on two keys was kept on both');
  want(JSON.stringify(keysCase(['crossbow'])) === JSON.stringify(['crossbow', null, null, null, null, null]), 'one key was not made six');
  want(JSON.stringify(keysCase(['a', 'b', 'c', 'd', 'e', 'f', 'crossbow'])) === JSON.stringify(NULL6()), 'seven keys, or names that are no arts, were kept');
  want(JSON.stringify(keysCase('crossbow')) === JSON.stringify(NULL6()) && JSON.stringify(keysCase(null)) === JSON.stringify(NULL6()), 'keys that are no list were kept');
  want(JSON.stringify(keysCase(['__proto__', 'constructor', 'toString', 'spark', 'lunge', 7])) === JSON.stringify(NULL6()), 'a word every object has, or an art not learned, was kept on a key');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), mentor: 'warin' } });
  want(!('shown' in st.training), 'the stone was kept shown to a squire of Sir Warin');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), shown: 7 } });
  want(!('shown' in st.training), 'the stone’s day kept as a number');
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), title: '__proto__' } });
  want(st.training.title === 'artificer', `a title called __proto__ became ${st.training.title}`);
  st = seedSave(SQUIRE, { training: { ...structuredClone(good), since: 7 } });
  want(typeof st.training.since === 'string', 'a day chosen that is a number');
  // levels a hand-edited save wrote as words ("9"): no level is equal to them, and yet he is never left with no title
  const worded = statsOf(SQUIRE);
  worded.ath.level = '9';
  st = seedSave(SQUIRE, { stats: worded, training: structuredClone(good) });
  want(st.training.title === 'artificer', `levels written as words: the title at a load is ${st.training.title}, not the one he held`);
  st = seedSave(SQUIRE, { stats: structuredClone(worded) });
  S.chooseMentor('idonea');
  want(st.training.title === 'wizard', `levels written as words: the first title is ${st.training.title}, not his mentor's own path`);
  S.addXp('int', 10);
  want(st.training.title === 'wizard', `levels written as words: a deed left the title ${st.training.title}`);
  // a v5 path beside a good training: the training stands, the path goes
  st = seedSave(SQUIRE, { training: structuredClone(good), ...v5('sword', { learned: { lunge: 'd' } }) });
  want(!('path' in st) && st.training.mentor === 'gervase' && !st.training.learned.lunge, 'a v5 path written over a good training');
  // met: the masters, as the miller is
  st = seedSave(SQUIRE, { met: { warin: true, idonea: true, gervase: 'yes' } });
  want(S.hasMet('warin') && S.hasMet('idonea') && !S.hasMet('gervase') && !S.hasMet('basilia'), 'the masters met are not read as the miller is');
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
// a man of these levels and this rank, his mentor this, these arts learned and these on his keys
function trained({ lv = [7, 4, 13, 9], rank = 'Lord', mentor = 'warin', learned = [], keys = null, focus } = {}) {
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
const near = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest']);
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
const firstDmg = (art) => {
  for (const p of art.does) {
    if (p.dmg) return { dmg: p.dmg, weapon: !!p.weapon };
    const inner = p.burst ?? p.bolt;
    if (inner?.dmg) return { dmg: inner.dmg, weapon: !!inner.weapon };
  }
  return null;
};
const close = (a, b) => a !== null && b !== null && Math.abs(a - b) < 1e-9;

section('each art strikes with its own virtue');
{
  const ARTS_TRIED = ['lunge', 'whirl', 'firebolt', 'frost', 'crossbow', 'wild', 'push'];
  for (const lv of [[7, 4, 13, 9], [2, 11, 5, 15], [18, 1, 1, 3]]) {
    for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
      for (const id of ARTS_TRIED) {
        const art = P.artById(id);
        const st = trained({ lv, rank, learned: P.allNumbered().map((a) => a.id), keys: [id, null, null, null, null, null], focus: id === 'firebolt' || id === 'frost' ? 'book' : undefined });
        const r = blow(id);
        const f = firstDmg(art);
        const by = f.weapon ? player.attackDamage + CONFIG.paths.edge[rank] : CONFIG.paths.rankPower[rank];
        const focusK = art.path === 'wizard' ? P.FOCI.book.power : 1;
        const expected = f.dmg * by * S.pathPower(art.path) * focusK;
        want(r.cast && close(r.damage, expected), `${rank} ${lv}: ${art.name} struck ${r.damage}, not ${expected} (${r.why})`);
        want(S.pathPower(art.path) === 1 + (st.stats[VIRTUE[art.path]].level - 1) * CONFIG.paths.powerPerLevel, `${art.name}: power not of its own virtue`);
      }
    }
  }
  // one virtue raised: its arts grow, the others' do not
  const base = {};
  const learnedAll = P.allNumbered().map((a) => a.id);
  for (const id of ['lunge', 'firebolt', 'crossbow', 'wild']) {
    trained({ lv: [5, 5, 5, 5], learned: learnedAll, keys: [id, null, null, null, null, null], focus: id === 'firebolt' ? 'wand' : undefined });
    base[id] = blow(id).damage;
  }
  for (const [virtueIdx, path] of [[0, 'sword'], [1, 'artificer'], [2, 'wizard'], [3, 'sorcerer']]) {
    const lv = [5, 5, 5, 5];
    lv[virtueIdx] = 15;
    for (const id of ['lunge', 'firebolt', 'crossbow', 'wild']) {
      trained({ lv, learned: learnedAll, keys: [id, null, null, null, null, null], focus: id === 'firebolt' ? 'wand' : undefined });
      const d = blow(id).damage;
      const mine = P.artById(id).path === path;
      const ratio = (1 + 14 * CONFIG.paths.powerPerLevel) / (1 + 4 * CONFIG.paths.powerPerLevel);
      want(mine ? close(d, base[id] * ratio) : close(d, base[id]), `${KEYS[virtueIdx]} raised to 15: ${id} struck ${d} (it was ${base[id]}; ${mine ? `×${ratio.toFixed(3)} wanted` : 'unchanged wanted'})`);
    }
  }
}

section('the plain swing: the weapon alone without a mentor, a trained arm with one');
{
  for (const [lv, rank] of [[[1, 1, 1, 1], 'Peasant'], [[7, 3, 3, 3], 'Squire'], [[18, 18, 17, 17], 'King']]) {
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
  const LEADS = { warin: [9, 3, 3, 3], idonea: [3, 3, 9, 3], gervase: [3, 9, 3, 3], basilia: [3, 3, 3, 9] };
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    for (const mentor of MASTER_ORDER) {
      trained({ lv: LEADS[mentor], rank, mentor });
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

section('a cut borrows his weapon from a spellcaster; spells want the spellcaster (or a Knight’s bare hand)');
{
  const learned = ['lunge', 'firebolt', 'frost', 'ward', 'fireball', 'crossbow', 'wild'];
  // a Lunge with the staff in hand
  trained({ lv: [7, 3, 9, 3], rank: 'Knight', learned, keys: ['lunge', 'firebolt', 'fireball', 'crossbow', 'wild', 'frost'], focus: 'staff' });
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
  // a sorcerer's art: from the hand, whatever is held — no spellcaster's bending
  clean();
  pell(OPEN.x + 6, OPEN.z);
  put(OPEN.x, OPEN.z, OPEN.x + 6, OPEN.z);
  arts.use(5);
  want(spent[0] === P.artById('wild').cost && arts.state().cooling.wild === P.artById('wild').cooldown, `a Wild Bolt with the book in hand cost ${spent[0]} and rests ${arts.state().cooling.wild}`);
  // bare hands: a Knight's lesser spell at handsPower; the great ones never; a Squire's never
  S.setFocus(null);
  let r = blow('firebolt');
  want(r.cast && close(r.damage, P.artById('firebolt').does[0].dmg * CONFIG.paths.rankPower.Knight * S.pathPower('wizard') * CONFIG.paths.handsPower), `a Knight's bare-handed Firebolt struck ${r.damage}`);
  r = blow('fireball');
  want(!r.cast && r.why === 'great', `a bare-handed Fireball: ${JSON.stringify(r)}`);
  S.getState().rank = 'Squire';
  r = blow('firebolt');
  want(!r.cast && r.why === 'focus', `a Squire's bare-handed Firebolt: ${JSON.stringify(r)}`);
}

section('the keys in play, an empty key, F, the art bar');
{
  // no mentor: no keys, nothing said, no bar
  seedSave(SQUIRE);
  clean();
  want(arts.use(1) === false && blocked.length === 0 && arts.bar().length === 0 && arts.attack() === false, 'a man with no mentor has keys, or a bar');
  // an empty key, a stale key
  const st = trained({ lv: [7, 3, 9, 3], rank: 'Knight', learned: ['lunge', 'firebolt'], keys: ['lunge', null, null, null, null, 'firebolt'] });
  clean();
  put(OPEN.x, OPEN.z, OPEN.x + 5, OPEN.z);
  want(arts.use(2) === false && blocked.at(-1)?.why === 'empty' && blocked.at(-1)?.art === null && blocked.at(-1)?.key === 2, `an empty key: ${JSON.stringify(blocked)}`);
  st.training.keys[2] = 'whirl'; // (by hand: an art he does not know)
  want(arts.use(3) === false && blocked.at(-1)?.why === 'empty', 'a key holding an art he does not know was cast');
  const bar = arts.bar();
  want(bar.length === 6 && bar.map((b) => b.slot).join() === '1,2,3,4,5,6', `the bar: ${bar.map((b) => b.slot)}`);
  want(bar[0].art?.id === 'lunge' && bar[0].state === 'ready' && bar[1].art === null && bar[1].state === 'empty' && bar[2].state === 'empty' && bar[2].art === null, `the bar's states: ${bar.map((b) => b.state)}`);
  want(bar[5].art?.id === 'firebolt' && bar[5].state === 'ready', `a Knight's Firebolt with no spellcaster (bare hands do): ${bar[5].state}`);
  st.rank = 'Squire';
  want(arts.bar()[5].state === 'nofocus', `a Squire's Firebolt with no spellcaster: ${arts.bar()[5].state}`);
  st.rank = 'Knight';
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
  trained({ lv: [7, 3, 9, 3], rank: 'Knight', learned: ['lunge', 'whirl', 'rising', 'firebolt'] });
  let a = air(() => {});
  want(a.took && a.fell, `F in the air, the Rising Cut learned: ${JSON.stringify(a)}`);
  a = air(() => S.setFocus('staff'));
  want(a.took && a.fell && a.showing === 'weapon', `F in the air with the staff in hand: ${JSON.stringify(a)}`);
  a = air(() => {
    S.setFocus(null);
    player.setUnarmed(true);
  });
  want(!a.took && !a.fell, `F in the air with empty hands: ${JSON.stringify(a)}`);
  trained({ lv: [7, 3, 9, 3], rank: 'Knight', learned: ['lunge', 'whirl', 'firebolt'] });
  a = air(() => {});
  want(!a.took && !a.fell, `F in the air with no Rising Cut: ${JSON.stringify(a)}`);
}

section('a place’s peace, and Highstrand’s');
{
  trained({ lv: [7, 3, 9, 3], rank: 'Knight', learned: ['lunge', 'firebolt', 'wild'], focus: 'wand' });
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
  const learned = ['lunge', 'whirl', 'firebolt', 'fireball', 'chain', 'starfall', 'crossbow', 'caltrops', 'firepot', 'snare', 'springald', 'wild', 'push', 'flames', 'stormstep'];
  trained({ lv: [18, 18, 18, 18], rank: 'King', learned, keys: ['whirl', 'firebolt', 'caltrops', 'snare', 'springald', 'wild'], focus: 'staff' });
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
  // the arts no other check casts: Flames' fan and Chain Lightning, each on its own floor
  for (const [what, id, d] of [['Flames', 'flames', 1.6], ['Chain Lightning', 'chain', 6]]) {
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
  let st = seedSave([1, 1, 1, 1]);
  let r = run('mentor');
  want(r.ok && /No mentor yet/.test(r.said), `mentor (none): ${r.said}`);
  r = run('mentor idonea');
  want(r.ok && st.training?.mentor === 'idonea' && /any rank/.test(r.said), `mentor idonea at Peasant: ${r.said}`);
  r = run('mentor sorcerer');
  want(r.ok && st.training.mentor === 'basilia', `mentor sorcerer: ${r.said}`);
  r = run('mentor __proto__');
  want(!r.ok && st.training.mentor === 'basilia', `mentor __proto__: ${r.said}`);
  r = run('mentor none');
  want(r.ok && !st.training, `mentor none: ${r.said}`);
  // a hand-edited save that wrote a level as a word: the title written by hand is still one of the four
  const worded = statsOf([1, 1, 1, 1]);
  worded.ath.level = '9';
  st = seedSave([1, 1, 1, 1], { stats: worded });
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
  want(r.ok && /Swordsman/.test(r.said), `title: ${r.said}`);
  r = run('art all wizard');
  want(r.ok && P.artsOf('wizard').every((a) => st.training.learned[a.id]) && JSON.stringify(st.training.keys) === JSON.stringify(P.artsOf('wizard').map((a) => a.id)) && S.focusInHand() === 'wand', `art all wizard: ${r.said} · keys ${st.training.keys} · ${S.focusInHand()}`);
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
  r = run('art all');
  want(r.ok && S.artsKnown().length === 24, `art all: ${S.artsKnown().length} known`);
  r = run('art');
  want(r.ok && /Swordsman \(Athleticism/.test(r.said) && /key 1/.test(r.said), `art (the list): ${r.said.slice(0, 160)}`);
  r = run('stone shown');
  want(!r.ok && /Master Gervase/.test(r.said), `stone shown for Sir Warin's squire: ${r.said}`);
  run('mentor gervase');
  r = run('stone shown');
  want(r.ok && S.stoneShown(), `stone shown for Master Gervase's squire: ${r.said}`);
  r = run('stone hidden');
  want(r.ok && !S.stoneShown(), `stone hidden: ${r.said}`);
  run('stone shown');
  r = run('mentor warin');
  want(r.ok && st.training.mentor === 'warin' && !('shown' in st.training), `mentor warin after Master Gervase showed him the stone: ${JSON.stringify(st.training.shown)} kept`);
  st.met = { warin: true, idonea: true, miller: true };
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
  // each kind's word, as the same page names the four: "the swordsman’s cuts, the wizard’s spells, …"
  const kinds = /ONLY their own kind of art — ([^—]*)—/.exec(text)?.[1] ?? '';
  const grows = text.match(/[^.]*grow with your rank[^.]*\./g) ?? [];
  want(grows.length === 1, `How to Play tells ${grows.length} times what grows with his rank: ${JSON.stringify(grows)}`);
  for (const id of PATH_ORDER) {
    const kind = new RegExp(`the ${PATHS[id].name.toLowerCase()}’s (\\w+)`).exec(kinds)?.[1];
    if (!want(kind, `How to Play does not name the ${PATHS[id].name}'s kind of art among the four (“${kinds}”)`)) continue;
    const pieces = damaging(P.ARTS.filter((a) => a.path === id).map((a) => a.does ?? []));
    const told = new RegExp(`\\b${kind}\\b`, 'i').test(grows[0] ?? '');
    if (pieces.length && pieces.every((p) => !p.weapon)) want(told, `How to Play: the ${PATHS[id].name}'s arts (“${kind}”) carry no weapon (${pieces.length} damaging pieces) and grow with his rank, but are not told so — “${grows[0]?.trim()}”`);
    if (pieces.length && pieces.every((p) => p.weapon)) want(!told, `How to Play: the ${PATHS[id].name}'s arts (“${kind}”) grow with the weapon, yet are told they grow with his rank — “${grows[0]?.trim()}”`);
  }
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
    seedSave([5, 5, 5, 5]);
    paysNothing(`${id}: the choosing`, () => S.chooseMentor(id));
    for (const art of ['lunge', 'firebolt', 'wild']) paysNothing(`${id}: the lesson of ${art}`, () => S.learnArt(art));
    paysNothing(`${id}: the Crossbow taught, to wait at the bench`, () => S.setArtToBuild('crossbow'));
    paysNothing(`${id}: the Crossbow built`, () => S.learnArt('crossbow'));
    seedSave([18, 18, 18, 18], { coronationAt: '2026-01-01T00:00:00.000Z' });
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
console.log('\nall good: the Four Masters’ rules hold');
process.exit(0);
