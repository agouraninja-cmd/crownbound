// Sir Warin's words, read in plain node (a dev tool, not the game):
//   node scripts/bench/warin.node.mjs
// Every script of src/ascent/trainerTalk.js — a peasant's talk, the choosing and
// its warning, every lesson, a visit at every state of every path — and the
// Coronation's asking are walked thousands of times, each reply chosen by a
// seeded chance, with the longest name a man may have (20 letters). Every line
// said must stand within the speech box (118 letters), every reply within its
// button (60), and nothing may read "undefined". Exits 1 if any does.
// Run it after touching trainerTalk.js, coronation.js, or an art's name or lesson.
import './ascent-dom.mjs';
const T = await import('../../src/ascent/trainerTalk.js');
const P = await import('../../src/state/paths.js');
const C = await import('../../src/ascent/coronation.js');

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
      if (/undefined|NaN|\[object|\$\{/.test(all)) bad.add(`a hole: ${text} / ${o.aside ?? ''} / ${(o.replies ?? []).join(' | ')}`);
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
// every lesson
for (const art of P.ARTS.filter((a) => typeof a.slot === 'number')) for (const name of [NAME, '']) await many(() => (t) => T.lesson(t, world({ name, path: art.path, level: art.level }), art), 4);
// a visit, at every state of every path
for (const id of P.PATH_ORDER) {
  for (const level of [1, 3, 5, 8, 12, 18, 25]) {
    for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
      const upTo = Object.fromEntries(P.artsOf(id).filter((a) => a.level <= level).map((a) => [a.id, 'x']));
      const every = Object.fromEntries(P.artsOf(id).map((a) => [a.id, 'x']));
      for (const learned of [{}, upTo, every]) {
        // (an artificer may have a device taught and not yet built: the art that waits for him, or none)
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

console.log(`walked ${walked} ways through Sir Warin's talk: ${lines.size} different lines, the longest ${longest.length} letters`);
console.log(`  “${longest}”`);
if (bad.size) {
  console.error(`NOT GOOD:\n  ${[...bad].join('\n  ')}`);
  process.exit(1);
}
console.log(`all good: every line within ${BOX} letters, every reply within 60, no holes`);
