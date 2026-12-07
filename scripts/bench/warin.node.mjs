// Sir Warin's words, read in plain node (a dev tool, not the game):
//   node scripts/bench/warin.node.mjs
// Every script of src/ascent/trainerTalk.js — a peasant's talk, the choosing and
// its warning, every lesson, a visit at every state of every path — and the
// Coronation's asking are walked thousands of times, each reply chosen by a
// seeded chance, with the longest name a man may have (20 letters). Every line
// said must stand within the speech box (118 letters), every reply within its
// button (60), and nothing may read "undefined" (nor a hole of paths.js's, "{trap.max}",
// left unfilled). And what he says by a man's rank, and the numbers he says, must hold:
// heavier coats are promised only to a man who has one still to come; a wizard's bare
// hands, the Snare's traps and the Tempest's rings are read from what holds them
// (re-tuned in a node of its own, the words follow). Exits 1 if any does not.
// Run it after touching trainerTalk.js, coronation.js, or an art's name or lesson.
import './ascent-dom.mjs';
import { execFileSync } from 'node:child_process';
const T = await import('../../src/ascent/trainerTalk.js');
const P = await import('../../src/state/paths.js');
const C = await import('../../src/ascent/coronation.js');
const { CONFIG } = await import('../../src/state/config.js');

const NAME = 'Bartholomew-Maximu'.padEnd(20, 's'); // twenty letters: the longest name kept (state.js cleanName)
const BOX = 118;
const lines = new Map();
let longest = '';
const bad = new Set();
let seed = 12345;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

// one walk down a script: a menu that comes round too often ends it
async function walk(script) {
  let menus = 0;
  const t = {
    say: async (who, text, o = {}) => {
      lines.set(`${who}: ${text}`, (lines.get(`${who}: ${text}`) ?? 0) + 1);
      if (text.length > longest.length) longest = text;
      if (text.length > BOX) bad.add(`${text.length} letters: ${text}`);
      const all = text + (o.aside ?? '') + (o.replies ?? []).join('');
      if (/undefined|NaN|\[object|\$\{|\{\^?#?[\w.]+\}/.test(all)) bad.add(`a hole: ${text} / ${o.aside ?? ''} / ${(o.replies ?? []).join(' | ')}`);
      if (!o.replies) return undefined;
      for (const r of o.replies) if (r.length > 60) bad.add(`a reply of ${r.length} letters: ${r}`);
      if (++menus > 40) throw new Error('stop');
      return Math.floor(rnd() * o.replies.length);
    },
    pause: async () => {},
  };
  try {
    await script(t);
  } catch (e) {
    if (e.message !== 'stop') throw e;
  }
}
let walked = 0;
const many = async (make, n = 40) => {
  for (let i = 0; i < n; i++) await walk(make());
  walked += n;
};

const stats = (lv) => ({ ath: { level: lv[0], xp: 0 }, int: { level: lv[1], xp: 0 }, wis: { level: lv[2], xp: 0 }, inf: { level: lv[3], xp: 0 } });
// what the words want of the world (trainerTalk.js `w`), with nothing behind it
const world = (over = {}) => ({
  name: NAME,
  met: true,
  rank: 'Squire',
  stats: stats([3, 3, 3, 3]),
  levelsToSquire: 8,
  path: null,
  level: 1,
  learned: {},
  hour: 13,
  wounded: false,
  choose: () => true,
  bring: () => {},
  teach: () => true,
  atBench: (a) => a.path === 'artificer',
  build: () => {},
  building: null,
  work: () => ({ lines: ['Nothing.'], replies: null }),
  ...over,
});
const someWork = () => ({
  lines: ['Wolves have come down into the Brackenwood. They took two of Hob’s ewes off the east road.', 'The reeve pays 60 coins for the pack.'],
  replies: [{ label: 'I’ll see to it', run: () => ({ lines: ['Good.'], aside: 'The wolves: follow the mark along the east road.', leave: true }) }, { label: 'Not yet', run: () => ({ lines: ['Then it will keep. Not forever.'] }) }],
});

// a peasant: met and not, named and not, one level short and many
for (const met of [true, false]) for (const name of [NAME, '']) for (const levelsToSquire of [1, 8]) await many(() => (t) => T.peasant(t, world({ met, name, rank: 'Peasant', levelsToSquire })));
// the choosing, from several spreads of virtue — and at every rank a man may come to it (a save
// already a Knight, a Lord or a King when the paths came is greeted as what he is)
for (const rank of ['Squire', 'Knight', 'Lord', 'King'])
  for (const lv of [[3, 3, 3, 3], [9, 1, 1, 1], [1, 9, 1, 1], [1, 1, 9, 1], [1, 1, 1, 9], [2, 5, 4, 1]])
    for (const met of [true, false]) for (const name of [NAME, '']) await many(() => (t) => T.choosing(t, world({ met, name, rank, stats: stats(lv) })), rank === 'Squire' ? 150 : 40);
// …greeted by his rank: only a Squire is called one
{
  const firstWords = async (over) => {
    const heard = [];
    try {
      await T.choosing({ say: async (who, text, o = {}) => { heard.push(text); if (o.replies) throw new Error('stop'); }, pause: async () => {} }, world(over));
    } catch (e) {
      if (e.message !== 'stop') throw e;
    }
    return heard.join(' / ');
  };
  for (const rank of ['Knight', 'Lord', 'King']) {
    for (const met of [true, false]) {
      const heard = await firstWords({ rank, met });
      if (/Squire\. Good|you, I hear, are one now/.test(heard) || !heard.includes(`A ${rank}, and no path yet.`)) bad.add(`a ${rank} with no path is greeted: ${heard}`);
      if (!met !== /^I am Sir /.test(heard)) bad.add(`a ${rank} ${met ? 'he knows' : 'he has not met'}: ${heard}`);
    }
  }
  const squire = await firstWords({ rank: 'Squire', met: false });
  if (!/you, I hear, are one now\. \/ A Squire\. Good\./.test(squire)) bad.add(`a new Squire is greeted: ${squire}`);
}
// …and handed the Swordsman's coat by his rank: heavier ones are promised only to a man who has one
// still to come (paths.js armorTier: a Lord wears the heaviest there is, and a King a Lord's)
{
  const was = bad.size;
  const promisedTo = [];
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    const heard = [];
    // he hears of the Swordsman, chooses it, and is sure
    const answers = [/^The Swordsman \(/, /^I choose the Swordsman$/, /^I understand\. I choose the Swordsman\.$/];
    try {
      const say = async (who, text, o = {}) => {
        heard.push(text);
        if (!o.replies) return undefined;
        const i = o.replies.findIndex((r) => answers[0]?.test(r));
        if (i < 0) throw new Error(`no reply that takes the Swordsman under “${text}” [${o.replies.join(' | ')}]`);
        answers.shift();
        return i;
      };
      await T.choosing({ say, pause: async () => {} }, world({ rank }));
    } catch (e) {
      bad.add(`a ${rank} choosing the Swordsman: ${e.message}`);
      continue;
    }
    const coat = heard.find((line) => line.startsWith('That is the heaviest coat I have')) ?? null;
    const more = P.armorTier(rank) < P.armorTier('King');
    if (more) promisedTo.push(rank);
    if (coat?.includes(', and you will get heavier ones') !== more) bad.add(`a ${rank} who chooses the Swordsman ${more ? 'has heavier coats to come' : 'already wears the heaviest there is'}, and is handed it with “${coat}”`);
  }
  if (bad.size === was) console.log(`the Swordsman's coat: heavier ones promised to a ${promisedTo.join(' and a ')} only`);
}
// every lesson
for (const art of P.ARTS.filter((a) => typeof a.slot === 'number')) for (const name of [NAME, '']) await many(() => (t) => T.lesson(t, world({ name, path: art.path, level: art.level }), art), 4);
// a visit, at every state of every path
for (const id of P.PATH_ORDER) {
  for (const level of [1, 3, 5, 8, 12, 18, 25]) {
    for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
      const upTo = Object.fromEntries(P.artsOf(id).filter((a) => a.level <= level).map((a) => [a.id, 'x']));
      const every = Object.fromEntries(P.artsOf(id).map((a) => [a.id, 'x']));
      const allButLast = Object.fromEntries(Object.entries(upTo).slice(0, -1)); // (the last art he is ready for, still to learn)
      for (const learned of [{}, allButLast, upTo, every]) {
        // (an artificer may have a device taught and not yet built — the art that waits for him, every one
        // of the six in its turn — or none)
        const waiting = id === 'artificer' ? P.nextLesson(id, level, learned)?.id ?? null : null;
        for (const building of waiting ? [null, waiting] : [null])
          for (const hour of [9, 22]) for (const wounded of [false, true]) for (const opening of [null, 'Was there something else?'])
            await many(() => (t) => T.visit(t, world({ rank, path: id, level, learned, building, hour, wounded, opening, stats: stats([level, level, level, level]), work: someWork })), 6);
      }
    }
  }
}
// the Coronation's asking
for (const first of [true, false]) for (const name of [NAME, '']) await many(() => (t) => C.ceremonyAsk(t, world({ name }), first), 6);
// what the narrator says of him: a toast, which wraps — but not a paragraph
for (const art of P.ARTS) for (const fn of ['praise', 'hasLesson', 'toBuild']) if ((T[fn]?.(art) ?? '').length > 150) bad.add(`${fn}: ${T[fn](art)}`);
for (const f of P.FOCUS_ORDER) if (T.focusLine(f).length > 150) bad.add(`focusLine: ${T.focusLine(f)}`);
for (const s of [T.became(), T.owes()]) if (s.length > 150) bad.add(`a toast: ${s}`);

// ---------- the numbers in his words are read from what holds them ----------
// paths.js fills its lines as it loads, so they are tried again in a node of their own, re-tuned before
// it loads: the rank from which a wizard's bare hand can cast (CONFIG.paths.handsFrom) set to Lord, and
// — as a loader hands paths.js over — the Snare given one more trap set at a time, and the Tempest one
// more ring. The path's words (said in the choosing) and the two lessons must follow.
{
  const was = bad.size;
  // the loader's hook, as the other node is given it (its own source: it can reach nothing out here)
  async function load(url, context, next) {
    const out = await next(url, context);
    if (!url.endsWith('/src/state/paths.js')) return out;
    const text = typeof out.source === 'string' ? out.source : new TextDecoder().decode(out.source);
    const source = text
      .replace(/(kind: 'trap',[^}]*\bmax: )(\d+)/, (all, head, n) => head + (Number(n) + 1))
      .replace(/(id: 'tempest',[^]*?does: \[\n)([^\n]*kind: 'burst'[^\n]*\n)/, '$1$2$2');
    return { ...out, source };
  }
  const src = (path) => JSON.stringify(new URL(`../../src/${path}`, import.meta.url).href);
  const child = `
    import { register } from 'node:module';
    register('data:text/javascript,' + encodeURIComponent(${JSON.stringify(`export ${load}`)}));
    const { CONFIG } = await import(${src('state/config.js')});
    CONFIG.paths.handsFrom = 'Lord';
    const { PATHS, artById } = await import(${src('state/paths.js')});
    console.log(JSON.stringify({ fights: PATHS.wizard.fights, snare: artById('snare'), tempest: artById('tempest') }));`;
  // what the lines must say for the numbers their rows were given → those numbers
  const follows = (how, { fights, snare, tempest }, handsFrom) => {
    const max = snare.does.find((piece) => piece.kind === 'trap').max;
    const rings = tempest.does.filter((piece) => piece.kind === 'burst').length;
    if (!fights.includes(`Once you are a ${handsFrom}, the lesser spells`)) bad.add(`${how}, bare hands from the rank of ${handsFrom}: the wizard's path says “${fights}”`);
    if (!snare.lesson.some((line) => line.includes(`You may have ${P.inWords(max)} set at a time.`))) bad.add(`${how}, the Snare's row sets ${max} at a time: its lesson says “${snare.lesson.join(' ')}”`);
    if (!tempest.lesson.some((line) => line.startsWith(`Let it out in ${P.inWords(rings)} breaths.`))) bad.add(`${how}, the Tempest's row rolls out ${rings} rings: its lesson says “${tempest.lesson.join(' ')}”`);
    return { max, rings };
  };
  const shipped = follows('as shipped', { fights: P.PATHS.wizard.fights, snare: P.artById('snare'), tempest: P.artById('tempest') }, CONFIG.paths.handsFrom);
  let retuned = null;
  try {
    retuned = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', child], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  } catch (e) {
    bad.add(`paths.js, re-tuned, would not load in a node of its own: ${String(e.stderr ?? e.message).split('\n').slice(0, 4).join(' | ')}`);
  }
  if (retuned) {
    const moved = follows('re-tuned', retuned, 'Lord');
    if (moved.max !== shipped.max + 1 || moved.rings !== shipped.rings + 1) bad.add(`the rows were not re-tuned for the check: the Snare ${shipped.max} → ${moved.max} at a time, the Tempest ${shipped.rings} → ${moved.rings} rings`);
  }
  if (bad.size === was) console.log(`the numbers he says follow what holds them: bare hands from the rank of ${CONFIG.paths.handsFrom} (re-tuned, Lord), the Snare's ${P.inWords(shipped.max)} traps and the Tempest's ${P.inWords(shipped.rings)} rings (re-tuned, one more each)`);
}

console.log(`walked ${walked} ways through Sir Warin's talk: ${lines.size} different lines, the longest ${longest.length} letters`);
console.log(`  “${longest}”`);
if (bad.size) {
  console.error(`NOT GOOD:\n  ${[...bad].join('\n  ')}`);
  process.exit(1);
}
console.log(`all good: every line within ${BOX} letters, every reply within 60, no holes`);
