// The four masters' words, read in plain node (a dev tool, not the game):
//   node scripts/bench/masters.node.mjs
// Every script of src/ascent/mentorTalk.js, in the voice of every master (src/ascent/voices/) — a
// peasant's talk, the offer and its warning, every lesson, his mentor's visit at many states of all
// four kinds of fighting, another master's squire, the Coronation's asking and its call-outs, and the
// narrator's lines — is walked thousands of times, each reply chosen by a seeded chance, with the
// longest name a man may have (20 letters). Every line said must stand within the speech box (118
// letters), every reply within its button (60), and nothing may read "undefined", "NaN", a brace, a
// British spelling or an old word (thee, thou…). Then the rules the words keep:
//   · only a Squire is called one; a master he has not met says who he is, one he has met does not;
//   · the warning comes whole before any yes — what a mentor is, each art by its own virtue, real deeds,
//     the neglected virtue's weak arts, the title his levels give him beside THIS master, six arts at the
//     ready (and the keys' aside), one master for good, and the line of war; "Let me think again" keeps
//     nothing; the first lesson is his title's kind if he is ready for it; Master Gervase shows the way in;
//   · a lesson's art is his (w.teach) or waits at the bench (w.build) as its LAST line begins — the
//     talk is left at every line of every lesson, and of the offer from its yes on, to prove it;
//   · nothing of the workshop under Master Gervase's glade is said to a man not shown the stone;
//   · the work's REAL words (src/ascent/arc.js) said by every master over every state of the save;
//   · the numbers follow what holds them: re-tuned in a node of its own (the rank of a wizard's bare
//     hands, a master's name, the kingdom, the King's levels, the Snare's traps, the Tempest's rings,
//     the Ward's seconds, the Starfall's stars), the words change with them.
// Exits 1 if any fails. Run it after touching mentorTalk.js, a voice, an art's name or lesson, or arc.js's words.
import './ascent-dom.mjs';
import { execFileSync } from 'node:child_process';
const THREE = await import('three');
const T = await import('../../src/ascent/mentorTalk.js');
const P = await import('../../src/state/paths.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho } = await import('../../src/state/config.js');
const { createArc, bountyLine } = await import('../../src/ascent/arc.js');

const NAME = 'Bartholomew-Maximu'.padEnd(20, 's'); // twenty letters: the longest name kept (state.js cleanName)
const BOX = 118;
const TOAST = 150; // a toast wraps — but it is not a paragraph
const RANKS = ['Squire', 'Knight', 'Lord', 'King'];
const lines = new Map();
let longest = '';
let walked = 0;
const bad = new Set();
const fault = (what) => bad.add(what);
let seed = 20261207;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const pickOf = (list) => list[Math.floor(rnd() * list.length)];

// what a player reads is plain modern American English (catalogue-check.mjs's list, and a few of the game's own)
const BRITISH = new RegExp(
  '\\b(?:' +
    [
      '(?:colour|favour|honour|labour|neighbour|behaviour|armour|rumour|valour|vigour|splendour|harbour|odour|parlour)(?:s|ed|ing|ful|able|hood|ers?|y)?',
      '(?:centre|theatre|metre|litre|programme|defence|offence|sabre|sceptre|spectre)[sd]?',
      '(?:organis|realis|recognis|specialis|summaris|apologis|memoris|practis|criticis)(?:e[sd]?|ing|ations?)',
      'analys(?:e|ed|ing)',
      '(?:travell|modell|cancell|levell|jewell|signall|labell)(?:ed|ing|ers?)',
      'grey|maths|whilst|amongst|learnt|spelt|dreamt|storey|cheque|gaol|tyres?|kerb|mould',
    ].join('|') +
    ')\\b',
  'i'
);
// …and never the old speech (Plain Speech, 2026-12-02)
const OLD = /\b(?:thee|thou|thy|thine|hath|doth|dost|hast|shalt|wilt|ere|’tis|'tis|nay|aye|anon|morrow|naught|methinks|wherefore|unto|spake|ye)\b/i;
// …nor a year, a century or a country (the setting is a guide, never named)
const UNNAMED = /\b(?:1[0-9]{3}|20[0-9]{2}|century|centuries|England|English|Britain|British|France|French|Scotland|Wales|Ireland|Rome)\b/i;
const HOLE = /undefined|NaN|null|\[object|\$\{|[{}]/;
function weigh(text, where, max = BOX) {
  if (typeof text !== 'string' || !text) return fault(`${where}: an empty line (${JSON.stringify(text)})`);
  if (text.length > max) fault(`${where}: ${text.length} letters — ${text}`);
  if (HOLE.test(text)) fault(`${where}: a hole — ${text}`);
  if (BRITISH.test(text)) fault(`${where}: a British spelling (“${BRITISH.exec(text)[0]}”) — ${text}`);
  if (OLD.test(text)) fault(`${where}: old speech (“${OLD.exec(text)[0]}”) — ${text}`);
  if (UNNAMED.test(text)) fault(`${where}: a year, century or country (“${UNNAMED.exec(text)[0]}”) — ${text}`);
  if (/ {2}|\s[,.;:!?]|\.\.(?!\.)|’’/.test(text)) fault(`${where}: stray spacing or marks — ${text}`);
}
// Master Gervase's workshop: never said to a man not shown the stone. SECRET for anyone who is not his
// squire (not even "the way in"); PLACE for his squire before the showing ("the way in" is his to promise).
const SECRET = /workshop|gallery|underground|beneath|cellar|\bbelow\b|under (?:his|the|my) glade|great bench|way in\b|get in\b|the stone/i;
const PLACE = /workshop|gallery|underground|beneath|cellar|\bbelow\b|under (?:his|the|my) glade/i;

// ---------- a walk down one script ----------
const LEFT = Symbol('left'); // (as ui/talk.js's leave(): the step in hand refused, the script stops)
const STOP = Symbol('a menu came round too often');
// pick(text, replies) → index; leaveAt(i, text) → true: Esc under that line. Each line heard keeps how
// many of the world's calls had been made when it was said (w.log), and what it was said with.
async function walk(script, w, { pick = (text, replies) => Math.floor(rnd() * replies.length), leaveAt = null, where = '', secret = null } = {}) {
  const heard = [];
  let menus = 0;
  const t = {
    say: async (who, text, o = {}) => {
      heard.push({ who, text, aside: o.aside ?? '', replies: o.replies ?? null, calls: w?.log?.length ?? 0 });
      lines.set(`${who}: ${text}`, (lines.get(`${who}: ${text}`) ?? 0) + 1);
      if (typeof text === 'string' && text.length > longest.length) longest = text;
      weigh(text, where);
      if (o.aside) weigh(o.aside, `${where} (aside)`);
      if (w && who !== masterWho(w.master)) fault(`${where}: a line said under “${who}”, not ${masterWho(w.master)}: ${text}`);
      if (secret?.test(text) || (o.aside && secret?.test(o.aside))) fault(`${where}: the workshop told to a man not shown it — ${text} ${o.aside ?? ''}`);
      if (leaveAt?.(heard.length - 1, text)) throw LEFT;
      if (!o.replies) return undefined;
      for (const r of o.replies) {
        weigh(r, `${where} (a reply)`, 60);
        if (secret?.test(r)) fault(`${where}: the workshop in a reply to a man not shown it — ${r}`);
      }
      if (o.replies.length > 9) fault(`${where}: ${o.replies.length} replies (the box takes nine)`);
      if (++menus > 40) throw STOP;
      const i = pick(text, o.replies);
      if (!(i >= 0 && i < o.replies.length)) throw new Error(`${where}: no reply to pick under “${text}” [${o.replies.join(' | ')}]`);
      return i;
    },
    pause: async () => {},
  };
  let out;
  let left = false;
  try {
    out = await script(t);
  } catch (e) {
    if (e === LEFT) left = true;
    else if (e !== STOP) throw e;
  }
  walked += 1;
  return { heard, out, left };
}
const say = (h) => h.map((x) => x.text).join(' / ');

// ---------- the world the words want (DESIGN §8 `w`), as the glue will build it ----------
const stats = (lv) => ({ ath: { level: lv[0], xp: 0 }, int: { level: lv[1], xp: 0 }, wis: { level: lv[2], xp: 0 }, inf: { level: lv[3], xp: 0 } });
const someWork = (leave = false) => ({
  lines: ['Wolves have come down into the Brackenwood. They took two of Hob’s ewes off the east road.', 'The reeve pays 60 coins for the pack.'],
  replies: [{ label: 'I’ll see to it', run: () => ({ lines: ['Good. Take the east road into the wood. I have marked the place.'], aside: 'The wolves: follow the mark along the east road.', leave }) }, { label: 'Not yet', run: () => ({ lines: ['Then it will keep. Not forever.'] }) }],
});
function world(master, over = {}) {
  const { stats: st = stats([3, 3, 3, 3]), learned: was = {}, building: b = null, mentor = null, keysFull = false, ...rest } = over;
  const learned = { ...was };
  const levels = P.levelsOf(st);
  let building = b;
  const keys = Array(6).fill(null);
  if (keysFull) keys.fill('x');
  const log = [];
  const w = {
    ...T.contextWords(master, mentor),
    met: true,
    name: NAME,
    rank: 'Squire',
    stats: st,
    levels,
    levelsToSquire: 8,
    title: mentor ? P.titleOf(st, null, CONFIG.masters[mentor].path) : null,
    learned,
    keys,
    building,
    firstEmptyKey: keysFull ? null : 1,
    canChoose: !mentor,
    choose: () => {
      log.push(['choose']);
      return P.titleOf(st, null, CONFIG.masters[master].path);
    },
    teachable: () => P.teachable(levels, learned, building),
    upcoming: () => P.upcoming(levels, learned),
    teach: (art) => {
      log.push(['teach', art.id]);
      learned[art.id] = '2026-12-07';
      const k = keys.indexOf(null);
      if (k >= 0) keys[k] = art.id;
      return { key: k >= 0 ? k + 1 : null };
    },
    atBench: (art) => P.builtAtBench(art),
    build: (art) => {
      log.push(['build', art.id]);
      building = art.id;
    },
    work: () => someWork(),
    militia: null,
    coronation: null,
    hour: 13,
    wounded: false,
    opening: null,
    show: () => log.push(['show']),
    shown: false,
    log,
    ...rest,
  };
  return w;
}
const SPREADS = [[3, 3, 3, 3], [9, 1, 1, 1], [1, 9, 1, 1], [1, 1, 9, 1], [1, 1, 1, 9], [2, 5, 4, 1], [5, 5, 1, 1], [1, 5, 5, 1], [4, 1, 6, 6], [25, 20, 18, 12]];
const others = (id) => MASTER_ORDER.filter((m) => m !== id);
const secretFor = (master, w) => (w.mentor === 'gervase' && master === 'gervase' ? (w.shown ? null : PLACE) : w.mentor === 'gervase' ? null : SECRET);

// ---------- a peasant: met and not, named and not, one level short and many ----------
for (const master of MASTER_ORDER)
  for (const met of [true, false])
    for (const name of [NAME, ''])
      for (const levelsToSquire of [1, 8])
        for (let i = 0; i < 40; i++) {
          const w = world(master, { met, name, rank: 'Peasant', levelsToSquire, stats: stats([2, 2, 2, 1]) });
          const r = await walk((t) => T.peasant(t, w), w, { where: `${master}, a peasant`, secret: SECRET });
          if (!met && !say(r.heard).includes(masterWho(master))) fault(`${master} meets a peasant and does not say who he is: ${say(r.heard)}`);
          if (!met && !/Squire/.test(say(r.heard))) fault(`${master} does not tell a peasant how far he is from Squire: ${say(r.heard)}`);
          if (!met && !/mentor|master/i.test(say(r.heard))) fault(`${master} does not tell a peasant what a mentor is: ${say(r.heard)}`);
          if (w.log.length) fault(`${master}: a peasant's talk did something to the world: ${JSON.stringify(w.log)}`);
        }

// ---------- the offer: every rank a man may come to it at, many spreads of virtue, met and not ----------
for (const master of MASTER_ORDER)
  for (const rank of RANKS)
    for (const lv of SPREADS)
      for (const met of [true, false])
        for (const name of [NAME, ''])
          for (const owed of rank === 'King' ? [false, true] : [false]) {
            const n = rank === 'Squire' ? 30 : 10;
            for (let i = 0; i < n; i++) {
              const w = world(master, { met, name, rank, stats: stats(lv), coronation: owed ? { owed: true, hold() {} } : null });
              await walk((t) => T.offer(t, w), w, { where: `${master}, the offer to a ${rank}`, secret: master === 'gervase' ? null : SECRET });
            }
          }

// …greeted by his rank: only a Squire is called one; a master not met says who he is, one met does not
{
  const firstWords = async (w) => {
    const r = await walk((t) => T.offer(t, w), w, { where: 'first words', pick: () => 3 });
    return r.heard.slice(0, -2).map((h) => h.text).join(' / '); // (up to the first question, less "Not today")
  };
  for (const master of MASTER_ORDER) {
    for (const rank of RANKS) {
      for (const met of [true, false]) {
        const heard = await firstWords(world(master, { rank, met }));
        if (rank === 'Squire' ? !/\bSquire\b/.test(heard) : /\bSquire\b/.test(heard) || !heard.includes(`A ${rank}`)) fault(`${master} greets a ${rank} with no mentor: ${heard}`);
        if (met === heard.includes(masterWho(master))) fault(`${master}, ${met ? 'met before, says who he is again' : 'not met, does not say who he is'}: ${heard}`);
      }
    }
  }
}

// …the warning, whole, before the yes: and the choice, the outfit, the first lesson, the stone
{
  const asked = [/\bmentor\b.*\b(?:once|one)\b|\bone\b.*\bmentor\b|\bmaster\b.*\bonce\b/i];
  let saw = 0;
  for (const master of MASTER_ORDER) {
    for (const rank of RANKS) {
      for (const lv of SPREADS) {
        for (const ask of ['want', 'mentor-first']) {
          const w = world(master, { rank, stats: stats(lv), met: false, coronation: rank === 'King' ? { owed: true, hold() {} } : null });
          // he asks to be taken at once (or first what a mentor is), and is sure
          let step = 0;
          const plan = ask === 'want' ? ['Will you be my mentor?', 'I am sure. Be my mentor.'] : ['What is a mentor?', 'Will you be my mentor?', 'I am sure. Be my mentor.'];
          const r = await walk((t) => T.offer(t, w), w, {
            where: `${master}, the warning to a ${rank}`,
            pick: (text, replies) => {
              const want = plan[step];
              const i = replies.indexOf(want);
              if (i >= 0) {
                step += 1;
                return i;
              }
              return replies.length - 1;
            },
            secret: master === 'gervase' ? PLACE : SECRET,
          });
          const all = r.heard.map((h) => h.text);
          const sure = r.heard.findIndex((h) => /Are you sure\?/.test(h.text) && h.replies?.includes(T.REPLY.again));
          if (sure < 0) {
            fault(`${master}: no “Are you sure?” for a ${rank}: ${say(r.heard)}`);
            continue;
          }
          const before = all.slice(0, sure).join(' / ');
          const title = P.titleOf(w.stats, null, CONFIG.masters[master].path);
          const want = [
            ['what a mentor is', /\bmentor\b|\bmaster\b/i],
            ['the warning begun', /Before you say yes/],
            ['each art by its own virtue', /grows with its own virtue/],
            ['real deeds', /real deeds/],
            ['weak arts for a neglected virtue', /\bweak\b/],
            [`the title his levels give him (${P.PATHS[title].name})`, new RegExp(`\\b${P.an(P.PATHS[title].name)}\\b`)],
            ['the title follows the strongest virtue', /passes it|pass it/],
            ['six arts at the ready', /\b[Ss]ix arts\b/],
            ['one master, for good', /One master, for good/],
            ['the one you want beside you', /the one you want beside you/],
            ['the line of war', new RegExp(T.WAR.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))],
          ];
          let at = -1;
          for (const [what, re] of want) {
            const i = all.findIndex((x, k) => k < sure && re.test(x));
            if (i < 0) fault(`${master}'s warning to a ${rank} (${lv}) lacks ${what}: ${before}`);
            else if (what !== 'what a mentor is' && what !== 'the line of war' && i < at) fault(`${master}'s warning out of order at ${what}: ${before}`);
            if (i >= 0) at = Math.max(at, i);
          }
          if (!r.heard.slice(0, sure).some((h) => h.aside === T.KEYS_ASIDE)) fault(`${master}: the six arts said without the keys' aside`);
          const mentorAt = all.findIndex((x) => /Before you say yes/.test(x));
          if (!all.slice(0, mentorAt).some((x) => asked[0].test(x))) fault(`${master}: the warning is said before what a mentor is: ${before}`);
          // nothing chosen before the yes; the choice made as the yes is given, before the next line
          if (r.heard[sure].calls !== 0) fault(`${master}: something was done before the yes: ${JSON.stringify(w.log)}`);
          const choose = w.log.findIndex((c) => c[0] === 'choose');
          if (choose !== 0) fault(`${master}: chosen ${choose < 0 ? 'never' : 'late'} after the yes: ${JSON.stringify(w.log)}`);
          const done = r.heard[sure + 1];
          if (!done || done.calls < 1 || done.aside !== `${masterWho(master)} is your mentor.`) fault(`${master}: the choice is not his as “it is done” is said: ${JSON.stringify(done)}`);
          // the outfit: his title's — and finer ones promised only to a man who has one still to come
          const outfit = all[sure + 2] ?? '';
          if (!outfit.includes(P.an(P.PATHS[r.out ?? title].name))) fault(`${master}: the outfit line names another title than ${r.out}: ${outfit}`);
          const finer = P.armorTier(rank) < P.armorTier('King');
          if (/Finer|finer|Better ones/.test(outfit) !== finer) fault(`${master} promises a ${rank} ${finer ? 'nothing finer, though he has finer to come' : 'finer coats, though he wears the finest there is'}: ${outfit}`);
          if (rank === 'King' && !all.some((x) => /crown/i.test(x))) fault(`${master}: a King owed a crown is not told of it`);
          // the first lesson: his title's kind if he is ready for it, else the first he is ready for
          const ready = P.teachable(P.levelsOf(w.stats), {}, null);
          const first = ready.find((a) => a.path === r.out) ?? ready[0];
          const did = w.log.find((c) => c[0] === 'teach' || c[0] === 'build');
          if (first && did?.[1] !== first.id) fault(`${master}: a ${P.PATHS[r.out].name} (${lv}) is first taught ${did?.[1]}, not ${first.id}`);
          // Master Gervase shows the way in, last: show() asked for before its line
          const shows = w.log.filter((c) => c[0] === 'show').length;
          if ((master === 'gervase') !== (shows === 1)) fault(`${master}: the stone shown ${shows} times at the choosing`);
          if (master === 'gervase' && (!/show you how to get in/.test(all.at(-1)) || r.heard.at(-1).calls !== w.log.length)) fault(`gervase: the showing is not last, or not asked for before its line: ${all.at(-1)}`);
          if (r.out !== title) fault(`${master}: the offer returns ${r.out}, not the title ${title}`);
          saw += 1;
        }
      }
    }
  }
  // "Let me think again" keeps nothing; "Not today" ends it
  for (const master of MASTER_ORDER) {
    const w = world(master, { met: false });
    const plan = ['Will you be my mentor?', 'Let me think again', 'Not today'];
    let step = 0;
    const r = await walk((t) => T.offer(t, w), w, { where: `${master}, thinking again`, pick: (text, replies) => Math.max(0, replies.indexOf(plan[step++])) });
    if (w.log.length || r.out !== null) fault(`${master}: “Let me think again” kept something: ${JSON.stringify(w.log)} → ${r.out}`);
  }
  // left at every line from the yes on: the choice is his only from the yes, the lesson's art only from its last line
  for (const master of MASTER_ORDER) {
    const probe = world(master, { stats: stats([5, 5, 1, 1]) });
    const pick = (text, replies) => Math.max(0, replies.indexOf(replies.includes('I am sure. Be my mentor.') ? 'I am sure. Be my mentor.' : 'Will you be my mentor?'));
    const whole = await walk((t) => T.offer(t, probe), probe, { where: `${master}, left`, pick });
    const sure = whole.heard.findIndex((h) => /Are you sure\?/.test(h.text));
    for (let at = 0; at < whole.heard.length; at++) {
      const w = world(master, { stats: stats([5, 5, 1, 1]) });
      const r = await walk((t) => T.offer(t, w), w, { where: `${master}, left`, pick, leaveAt: (i) => i === at });
      const chose = w.log.some((c) => c[0] === 'choose');
      if (chose !== at > sure) fault(`${master}: left under line ${at} (“${r.heard.at(-1)?.text}”), the choice ${chose ? 'was' : 'was not'} kept`);
      const got = w.log.find((c) => c[0] === 'teach' || c[0] === 'build');
      const last = whole.heard.findLastIndex((h) => h.calls < probe.log.findIndex((c) => c[0] === 'teach' || c[0] === 'build') + 1 && h.calls >= 1);
      if (got && at <= last && at < whole.heard.length - 1 && r.heard.at(-1).calls < 2) fault(`${master}: left under line ${at}, the first lesson's art was given before its last line`);
    }
  }
  console.log(`the warning: whole before the yes, in its order, for ${saw} choosings (four masters, ${RANKS.length} ranks, ${SPREADS.length} spreads of virtue)`);
}

// ---------- every lesson, from every master ----------
// each numbered art × first of its kind or not × a key free or all six full × his rank (a wizard's
// bare hand) × (Master Gervase) the way in shown or not; and the talk left under every line
{
  let lessons = 0;
  for (const art of P.allNumbered()) {
    const kind = P.artsOf(art.path);
    const before = Object.fromEntries(kind.filter((a) => a.slot < art.slot).map((a) => [a.id, 'x']));
    const lv = [1, 1, 1, 1].map((n, i) => (['ath', 'int', 'wis', 'inf'][i] === P.PATHS[art.path].virtue ? Math.max(art.level, 1) : 3));
    for (const master of MASTER_ORDER) {
      for (const mentor of [master]) {
        for (const keysFull of [false, true]) {
          for (const rank of art.path === 'wizard' && art.slot === 1 ? ['Squire', 'Knight', 'Lord'] : ['Knight']) {
            for (const shown of master === 'gervase' ? [false, true] : [true]) {
              for (const name of [NAME, '']) {
                const w = world(master, { mentor, rank, keysFull, shown, name, stats: stats(lv), learned: before });
                const r = await walk((t) => T.lesson(t, w, art), w, { where: `${master} teaches ${art.name}`, secret: master === 'gervase' && !shown ? PLACE : null });
                lessons += 1;
                const all = r.heard.map((h) => h.text);
                const last = r.heard.at(-1);
                for (const line of art.lesson) if (!all.includes(line)) fault(`${master} teaching ${art.name} leaves out its line “${line}”`);
                const device = P.builtAtBench(art);
                const did = w.log.map((c) => c[0]).join(',');
                if (device ? did !== 'build' : did !== 'teach') fault(`${master} teaching ${art.name}: ${did || 'nothing'} done (${device ? 'build' : 'teach'} wanted)`);
                // done as the last line begins, and not before
                if (last.calls !== 1 || r.heard.slice(0, -1).some((h) => h.calls)) fault(`${master} teaching ${art.name}: not ${device ? 'set to wait' : 'his'} exactly as the last line begins`);
                if (r.out !== art) fault(`${master} teaching ${art.name} returns ${r.out?.id ?? r.out}`);
                if (device) {
                  if (!last.aside.startsWith(`Build the ${art.name} at `)) fault(`${master}: the bench's aside for ${art.name}: ${last.aside}`);
                } else {
                  const keyed = keysFull ? /Put it on a key on the Character page \(Esc\)\./ : /Press [1-6] to use it\./;
                  if (!last.aside.startsWith(`You have learned ${art.name}.`) || !keyed.test(last.aside)) fault(`${master}: the aside on learning ${art.name} (${keysFull ? 'all keys full' : 'a key free'}): ${last.aside}`);
                  if ((art.id === 'rising') !== /Falling Cut/.test(last.aside)) fault(`${master}: the Falling Cut told ${art.id === 'rising' ? 'not ' : ''}with ${art.name}: ${last.aside}`);
                }
                // the first spell: the wand, X, the Spark, and the bare hand's rank (said before it is his)
                if (art.path === 'wizard' && art.slot === 1) {
                  const told = all.join(' / ');
                  const hands = P.rankStep(rank) >= P.rankStep(CONFIG.paths.handsFrom) ? /already/ : new RegExp(`Once you(?: are|’re) ${P.an(CONFIG.paths.handsFrom)},`);
                  if (!/wand/.test(told) || !/\bX\b/.test(told) || !/\bF\b/.test(told) || !hands.test(told)) fault(`${master}: a ${rank}'s first spell does not tell the wand, X, F and the bare hand: ${told}`);
                }
              }
            }
          }
        }
      }
      // left under every line: nothing his before the last line, and his under it
      const w0 = world(master, { mentor: master, stats: stats(lv), learned: before, shown: true });
      const whole = await walk((t) => T.lesson(t, w0, art), w0, { where: `${master} teaches ${art.name}` });
      for (let at = 0; at < whole.heard.length; at++) {
        const w = world(master, { mentor: master, stats: stats(lv), learned: before, shown: true });
        await walk((t) => T.lesson(t, w, art), w, { where: `${master} teaches ${art.name}, left`, leaveAt: (i) => i === at });
        const done = w.log.length > 0;
        if (done !== (at === whole.heard.length - 1)) fault(`${master} teaching ${art.name}, left under line ${at} of ${whole.heard.length}: the art ${done ? 'was' : 'was not'} kept`);
      }
    }
  }
  console.log(`every lesson: ${lessons} taught (${P.allNumbered().length} arts × four masters × names, keys, ranks, the way in), the art his exactly as the last line begins`);
}

// ---------- his mentor's visit, over many states of all four kinds ----------
{
  let visits = 0;
  const OPENING = 'Was there something else?';
  for (const master of MASTER_ORDER) {
    for (let k = 0; k < 500; k++) {
      // a state of the save that could be: each virtue at a level, each kind learned in its order up to it
      const lv = [0, 0, 0, 0].map(() => pickOf([1, 1, 2, 3, 4, 5, 7, 8, 11, 12, 13, 17, 18, 25]));
      const st = stats(lv);
      const levels = P.levelsOf(st);
      const learned = {};
      for (const id of P.PATH_ORDER) {
        const can = P.artsOf(id).filter((a) => a.level <= levels[P.PATHS[id].virtue]);
        const n = Math.floor(rnd() * (can.length + 1));
        for (const a of can.slice(0, n)) learned[a.id] = '2026-11-01';
      }
      const next = P.nextOf('artificer', learned);
      const building = next && next.level <= levels.int && rnd() < 0.4 ? next.id : null;
      const shown = master !== 'gervase' || rnd() < 0.6;
      const militiaOn = rnd() < 0.3;
      const raised = [];
      const w = world(master, {
        mentor: master,
        stats: st,
        learned,
        building,
        shown,
        rank: pickOf(RANKS),
        keysFull: rnd() < 0.3,
        hour: pickOf([9, 13, 22, 3]),
        wounded: rnd() < 0.3,
        opening: rnd() < 0.2 ? OPENING : null,
        name: pickOf([NAME, '']),
        work: () => someWork(rnd() < 0.5),
        militia: militiaOn ? { offered: true, raise: () => (raised.push(1), { lines: ['Then I will have the horn blown. 4 of them will stand with you — the ones who know you best.', 'They are farmers with bills and old spears. But they will come when it matters.'], aside: 'The Brackenley militia is raised.' }) } : null,
      });
      const r = await walk((t) => T.visit(t, w), w, { where: `${master}'s visit`, secret: master === 'gervase' && !shown ? PLACE : null });
      visits += 1;
      // what he was offered to learn: his mentor's teachable(), one of each kind, and "Not now"
      for (const h of r.heard) {
        if (h.replies?.at(-1) === 'Not now') {
          const offered = h.replies.slice(0, -1);
          if (offered.length > 4 || new Set(offered.map((x) => x.replace(/ \(.*/, ''))).size !== offered.length) fault(`${master}: arts offered ${offered.join(' | ')}`);
          for (const x of offered) {
            const a = P.ARTS.find((q) => x === `${q.name} (${S.STAT_NAMES[P.PATHS[q.path].virtue]})`);
            if (!a) fault(`${master}: an art offered that is no art: ${x}`);
            else if (building && P.builtAtBench(a) && !w.log.some((c) => c[0] === 'teach' && c[1] === a.id)) fault(`${master}: a device (${a.name}) offered while the ${P.artById(building).name} waits at the bench`);
          }
        }
        if (h.replies && h.replies.includes('Raise the militia') && !militiaOn) fault(`${master}: the militia offered when it is not`);
      }
      if (raised.length > 1) fault(`${master}: the militia raised twice in one visit`);
      if (master === 'gervase' && !shown && r.heard[0] && !r.heard[0].replies?.includes('Show me the way in') && !w.opening) fault(`gervase: a squire not shown the way in is not offered it: ${r.heard[0].text}`);
      if (master !== 'gervase' && r.heard.some((h) => h.replies?.includes('Show me the way in'))) fault(`${master} offers to show the way in`);
      if (w.opening && r.heard[0]?.text !== OPENING) fault(`${master}: the visit does not begin with its opening: ${r.heard[0]?.text}`);
      // after a lesson the visit goes on (the menu comes back), unless the talk ended there
      const taughtAt = r.heard.findIndex((h, i) => i > 0 && h.calls > r.heard[i - 1].calls && w.log[h.calls - 1]?.[0] !== 'show');
      if (taughtAt >= 0 && taughtAt < r.heard.length - 1 && !r.heard[taughtAt + 1].replies) fault(`${master}: the visit does not go on after a lesson: ${r.heard[taughtAt + 1].text}`);
    }
    // "What comes next?": a line a kind not yet in reach, its numbers its own
    for (let k = 0; k < 200; k++) {
      const lv = [0, 0, 0, 0].map(() => pickOf([1, 2, 4, 7, 8, 11, 17, 18, 25]));
      const st = stats(lv);
      const levels = P.levelsOf(st);
      const learned = {};
      for (const id of P.PATH_ORDER) for (const a of P.artsOf(id).filter((q) => q.level <= levels[P.PATHS[id].virtue]).slice(0, Math.floor(rnd() * 7))) learned[a.id] = 'x';
      const w = world(master, { mentor: master, stats: st, learned, shown: true });
      const r = await walk((t) => T.comesNext(t, w), w, { where: `${master}: what comes next` });
      const told = say(r.heard);
      for (const u of P.upcoming(levels, learned)) {
        if (!told.includes(`${u.art.name}, at ${S.STAT_NAMES[u.virtue]} ${u.level}. Yours is ${levels[u.virtue]}:`)) fault(`${master}: what comes next leaves out ${u.art.name}: ${told}`);
      }
      const ready = P.teachable(levels, learned, null);
      for (const a of ready) if (!told.includes(a.name)) fault(`${master}: what comes next leaves out ${a.name}, ready now: ${told}`);
      if (!ready.length && !P.upcoming(levels, learned).length && r.heard.length !== 1) fault(`${master}: nothing left to teach is not said in a line: ${told}`);
    }
  }
  console.log(`his mentor's visit: ${visits} visits over the four kinds' learned arts, levels, a device waiting, the militia, the work, the hour, a wound and the way in`);
}

// ---------- another master's squire ----------
for (const master of MASTER_ORDER)
  for (const mentor of others(master))
    for (const met of [true, false])
      for (const name of [NAME, ''])
        for (const owed of [false, true])
          for (let i = 0; i < 12; i++) {
            const w = world(master, { mentor, met, name, rank: owed ? 'King' : 'Knight', coronation: owed ? { owed: true, hold() {} } : null, shown: false });
            const r = await walk((t) => T.pupilOf(t, w), w, { where: `${master} to ${masterWho(mentor)}'s squire`, secret: SECRET });
            const told = say(r.heard);
            if (!told.includes(masterWho(mentor))) fault(`${master} does not say whose squire he is: ${told}`);
            if (!told.includes(T.homeOf(mentor))) fault(`${master} does not say where ${masterWho(mentor)} is: ${told}`);
            if (owed && !/crown/i.test(told)) fault(`${master}: a King owed a crown is not told who will set it on his head: ${told}`);
            if (w.log.length) fault(`${master} did something for another master's squire: ${JSON.stringify(w.log)}`);
            if (r.heard.some((h) => h.replies?.some((x) => /Teach me|work/i.test(x) && x !== 'Will you teach me?'))) fault(`${master} offers another master's squire something of his own`);
          }

// ---------- the Coronation's asking, and its call-outs ----------
for (const master of MASTER_ORDER) {
  for (const first of [true, false])
    for (const name of [NAME, ''])
      for (let i = 0; i < 6; i++) {
        const w = world(master, { mentor: master, name, met: !first, rank: 'King' });
        const r = await walk((t) => T.ceremonyAsk(t, w, first), w, { where: `${master} asks a King`, secret: master === 'gervase' ? null : SECRET });
        if (typeof r.out !== 'boolean' && !r.left) fault(`${master}: the asking answers ${r.out}`);
        if (!say(r.heard).includes(String(CONFIG.ranks.find((q) => q.title === 'King').totalLevels))) fault(`${master}: the asking does not count the King's levels`);
      }
  for (const name of [NAME, '']) {
    const c = T.ceremonyWords(master, name);
    for (const [k, line] of [['caption', c.caption], ['kneel', c.kneel], ['over', c.over[0]], ['over', c.over[1]], ['rise', c.rise]]) weigh(line, `${master}'s ceremony (${k})`);
    if (c.over.length !== 2) fault(`${master}: ${c.over.length} lines over him at the ceremony (two wanted)`);
    if (!/Kneel/.test(c.kneel)) fault(`${master}: the ceremony's first call is not to kneel: ${c.kneel}`);
    if (!c.caption.includes(CONFIG.realm.village)) fault(`${master}: the ceremony's caption names no village: ${c.caption}`);
    if (!c.rise.includes(`King${name ? ` ${name}` : ''} of ${CONFIG.realm.kingdom}.`)) fault(`${master}: the rise is “${c.rise}”`);
    if (master !== 'gervase' && SECRET.test(Object.values(c).flat().join(' '))) fault(`${master}: the ceremony speaks of the workshop`);
  }
}

// ---------- the Ascension's work, as arc.js writes it, said by every master over every state of the save ----------
{
  S.loadState();
  const st = S.getState();
  const kept = JSON.stringify(st);
  const restore = () => {
    for (const k of Object.keys(st)) delete st[k];
    Object.assign(st, JSON.parse(kept));
  };
  const said = [];
  const arc = createArc({
    scene: new THREE.Scene(),
    player: { pos: { x: 0, y: 0, z: 0 }, hp: 20, maxHp: 20, facing: 0 },
    foes: { alive: () => [], truce() {}, truced: () => false, clear() {}, forget() {}, spawn() {}, remove() {}, flee() {}, send() {}, arrived: () => false, ready() {}, waiting: () => 0, hit() {} },
    fx: {},
    colliders: () => [],
    groundAt: () => 0,
    hooks: { toast: (s) => said.push(s), caption: (s) => said.push(s), sound() {}, paid() {} },
    mentorWho: () => masterWho('idonea'),
  });
  const folk = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`neighbor${i}`, { met: '2026-01-01' }]));
  const DONE = { taken: '2026-01-01', done: '2026-01-02', how: 'arms' };
  const TAKEN = { taken: '2026-01-01' };
  const ARCS = [{}, { wolves: TAKEN }, { wolves: DONE }, { wolves: DONE, boar: TAKEN }, { wolves: DONE, boar: DONE }, { wolves: DONE, boar: DONE, bandits: TAKEN }, { wolves: DONE, boar: DONE, bandits: DONE }];
  const near = CONFIG.arc.militia.friends;
  let states = 0;
  for (const rank of ['Squire', 'Knight', 'Lord', 'King'])
    for (const wis of [1, CONFIG.arc.wolves.wits, CONFIG.arc.boar.wits, CONFIG.arc.bandits.wits])
      for (const known of [0, near - 1, near])
        for (const raised of [false, true])
          for (const done of ARCS) {
            const set = () => {
              restore();
              st.rank = rank;
              st.stats.wis.level = wis;
              st.folk = folk(known);
              st.arc = { ...JSON.parse(JSON.stringify(done)), ...(raised ? { militia: { raised: '2026-01-01' } } : {}) };
            };
            set();
            states += 1;
            const offered = S.canRaiseMilitia();
            if (arc.work({ militia: false }).replies?.some((r) => r.label === 'Raise the militia')) fault('arc.work({ militia: false }) still offers the militia');
            if (offered !== !!arc.work().replies?.some((r) => r.label === 'Raise the militia')) fault(`arc.work() offers the militia ${offered ? 'not ' : ''}when it ${offered ? 'may' : 'may not'} be raised`);
            for (const master of MASTER_ORDER) {
              const n = (arc.work({ militia: false }).replies?.length ?? 0) || 1;
              for (let i = 0; i < n; i++) {
                set();
                const w = world(master, { mentor: master, rank, work: () => arc.work({ militia: false }), militia: S.canRaiseMilitia() ? { offered: true, raise: () => arc.raiseMilitiaTalk() } : null });
                await walk((t) => T.work(t, w), w, { where: `${master} gives the work (a ${rank}, Wisdom ${wis}, ${known} known)`, pick: () => i, secret: master === 'gervase' ? null : SECRET });
                if (w.militia) {
                  set();
                  const after = w.militia.raise();
                  for (const line of after.lines) weigh(line, `${master}: the militia raised`);
                  if (after.aside) weigh(after.aside, `${master}: the militia's aside`);
                }
              }
            }
          }
  restore();
  // the bounty's toast names the mentor who gave the work
  for (const payer of ['The reeve pays the wolf bounty', 'The village pays its thanks', 'The carters of Hollin Cross pay their thanks'])
    for (const pay of [CONFIG.arc.wolves.pay, CONFIG.arc.boar.pay, CONFIG.arc.bandits.pay])
      for (const who of [...MASTER_ORDER.map(masterWho), '']) weigh(bountyLine(payer, pay, who), 'the bounty toast', TOAST);
  if (!bountyLine('x', 1, 'Lady Basilia').includes('Lady Basilia will want to hear of it.')) fault('the bounty toast does not name the mentor');
  console.log(`the work: arc.js's real words said by four masters over ${states} states of the save`);
}

// ---------- the narrator ----------
{
  const toast = (s, where) => weigh(s, where, TOAST);
  toast(T.became(), 'became');
  toast(T.owes(), 'owes');
  for (const s of [T.became(), T.owes(), T.crownWaits(null)]) if (SECRET.test(s)) fault(`the narrator speaks of the workshop: ${s}`);
  const numbered = P.allNumbered();
  for (const m of MASTER_ORDER) {
    toast(T.crownWaits(m), `crownWaits ${m}`);
    weigh(T.promptOf(m, true), 'a prompt', 40);
    weigh(T.promptOf(m, false), 'a prompt', 40);
    if (SECRET.test(T.homeOf(m)) || SECRET.test(T.promptOf(m, false)) || SECRET.test(T.crownWaits(m))) fault(`${m}: where he is, told with the workshop`);
    if (SECRET.test(T.benchOf('gervase', false)) && !/great bench/.test(T.benchOf('gervase', false))) fault('gervase: his bench, not shown, speaks of the workshop');
    if (PLACE.test(T.benchOf('gervase', false))) fault(`gervase: his bench, to a squire not shown the way, names the workshop: ${T.benchOf('gervase', false)}`);
    for (const art of numbered) {
      toast(T.hasLesson(art, m), `hasLesson ${m}`);
      toast(T.canTeach(art, m), `canTeach ${m}`);
      if (m === 'gervase' && SECRET.test(T.canTeach(art, m))) fault(`canTeach names the workshop: ${T.canTeach(art, m)}`);
      for (let i = 0; i < 4; i++) weigh(T.praise(art, m, i / 4 + 0.01), `praise ${m}`);
      if (P.builtAtBench(art)) for (const shown of [false, true]) toast(T.toBuild(art, m, shown), `toBuild ${m}`);
    }
    // the longest four a visit could name at once (one of each kind)
    const longestOf = P.PATH_ORDER.map((id) => P.artsOf(id).reduce((a, b) => (b.name.length > a.name.length ? b : a)));
    toast(T.hasLesson(longestOf, m), `hasLesson ${m}, four`);
    for (const rank of ['Knight', 'Lord'])
      for (const title of P.PATH_ORDER) for (const knowsSpell of [false, true]) toast(T.risen(rank, { mentor: m, title, knowsSpell }), `risen ${rank}`);
  }
  for (const rank of ['Knight', 'Lord']) toast(T.risen(rank, {}), `risen ${rank}, no mentor`);
  for (const id of P.PATH_ORDER) toast(T.titleChanged(id), 'titleChanged');
  for (const f of P.FOCUS_ORDER) toast(T.focusLine(f), 'focusLine');
  for (const art of numbered) {
    for (const key of [1, 6, null]) {
      weigh(T.learnedLine(art, key), 'learnedLine');
      weigh(T.builtLine(art, key), 'builtLine');
    }
    for (const now of [1, art.level - 1]) if (now >= 1 && now < art.level) weigh(T.upLine({ art, virtue: P.PATHS[art.path].virtue, level: art.level }, now), 'upLine');
  }
  if (!T.risen('Knight', { mentor: 'idonea', title: 'wizard', knowsSpell: true }).includes('bare hand') === (CONFIG.paths.handsFrom === 'Knight')) fault('risen: a Knight who knows a spell is not told of his bare hand');
}

// ---------- the numbers in their words are read from what holds them ----------
// Re-tuned in a node of its own, before anything loads: the rank of a wizard's bare hand
// (CONFIG.paths.handsFrom → Lord), Dame Idonea's name (→ Ysolde), the kingdom (→ Elmere), the King's
// levels (→ 71) — and, as a loader hands paths.js over, the Snare one more trap, the Tempest one more
// ring, the Ward a second more, the Starfall one more star. The words must follow every one.
{
  const was = bad.size;
  async function load(url, context, next) {
    const out = await next(url, context);
    if (!url.endsWith('/src/state/paths.js')) return out;
    const text = typeof out.source === 'string' ? out.source : new TextDecoder().decode(out.source);
    const source = text
      .replace(/(kind: 'trap',[^}]*\bmax: )(\d+)/, (all, head, n) => head + (Number(n) + 1))
      .replace(/(id: 'tempest',[^]*?does: \[\n)([^\n]*kind: 'burst'[^\n]*\n)/, '$1$2$2')
      .replace(/(kind: 'ward', dur: )(\d+)/, (all, head, n) => head + (Number(n) + 1))
      .replace(/(kind: 'rain',[^}]*\bcount: )(\d+)/, (all, head, n) => head + (Number(n) + 1));
    return { ...out, source };
  }
  const src = (path) => JSON.stringify(new URL(`../../src/${path}`, import.meta.url).href);
  const child = `
    import { register } from 'node:module';
    register('data:text/javascript,' + encodeURIComponent(${JSON.stringify(`export ${load}`)}));
    await import(${JSON.stringify(new URL('./ascent-dom.mjs', import.meta.url).href)});
    const { CONFIG } = await import(${src('state/config.js')});
    CONFIG.paths.handsFrom = 'Lord';
    CONFIG.masters.idonea.name = 'Ysolde';
    CONFIG.realm.kingdom = 'Elmere';
    CONFIG.ranks.find((r) => r.title === 'King').totalLevels = 71;
    const T = await import(${src('ascent/mentorTalk.js')});
    const P = await import(${src('state/paths.js')});
    const heard = [];
    const t = { say: async (who, text, o = {}) => { heard.push(text); return o.replies ? 0 : undefined; }, pause: async () => {} };
    const stats = { ath: { level: 3, xp: 0 }, int: { level: 3, xp: 0 }, wis: { level: 3, xp: 0 }, inf: { level: 3, xp: 0 } };
    const out = {};
    for (const id of ['warin', 'idonea', 'gervase', 'basilia']) {
      for (const rank of ['Squire', 'Lord']) {
        heard.length = 0;
        const w = { ...T.contextWords(id, id), met: true, name: 'Wat', rank, stats, levels: P.levelsOf(stats), learned: {}, building: null, hour: 13,
          teachable: () => [], upcoming: () => [], teach: () => ({ key: 1 }), atBench: () => false, build() {}, shown: true };
        await T.lesson(t, w, P.artById('firebolt'));
        out[id + rank] = heard.join(' / ');
      }
      heard.length = 0;
      await T.ceremonyAsk(t, { ...T.contextWords(id, id), met: false, name: 'Wat', rank: 'King', stats }, true);
      out[id + 'crown'] = heard.join(' / ');
      out[id + 'rise'] = T.ceremonyWords(id, 'Wat').rise;
      heard.length = 0;
      await T.peasant(t, { ...T.contextWords(id), met: false, name: 'Wat', rank: 'Peasant', stats, levelsToSquire: 3 });
      out[id + 'peasant'] = heard.join(' / ');
    }
    console.log(JSON.stringify({ out, snare: P.artById('snare'), tempest: P.artById('tempest'), ward: P.artById('ward'), starfall: P.artById('starfall') }));`;
  const follows = (how, got, { handsFrom, idonea, kingdom, kingAt }) => {
    const { out, snare, tempest, ward, starfall } = got;
    const max = snare.does.find((piece) => piece.kind === 'trap').max;
    const rings = tempest.does.filter((piece) => piece.kind === 'burst').length;
    const dur = ward.does.find((piece) => piece.kind === 'ward').dur;
    const count = starfall.does.find((piece) => piece.kind === 'rain').count;
    for (const id of MASTER_ORDER) {
      if (!new RegExp(`Once you(?: are|’re) ${P.an(handsFrom)},`).test(out[id + 'Squire'])) fault(`${how}, bare hands from the rank of ${handsFrom}: ${id}'s first spell to a Squire says “${out[id + 'Squire']}”`);
      const lordHas = P.rankStep('Lord') >= P.rankStep(handsFrom);
      if (/already/.test(out[id + 'Lord']) !== lordHas) fault(`${how}, bare hands from the rank of ${handsFrom}: ${id}'s first spell to a Lord says “${out[id + 'Lord']}”`);
      if (!out[id + 'rise'].endsWith(`King Wat of ${kingdom}.`)) fault(`${how}: ${id}'s rise is “${out[id + 'rise']}”, not of ${kingdom}`);
      if (!out[id + 'crown'].includes(`${kingAt} levels of virtue`)) fault(`${how}: ${id}'s asking counts no ${kingAt} levels: ${out[id + 'crown']}`);
    }
    if (!out.idoneapeasant.includes(`I am Dame ${idonea}.`)) fault(`${how}: Dame ${idonea} does not say her name: ${out.idoneapeasant}`);
    if (!snare.lesson.some((line) => line.includes(`You may have ${P.inWords(max)} set at a time.`))) fault(`${how}, the Snare's row sets ${max} at a time: its lesson says “${snare.lesson.join(' ')}”`);
    if (!tempest.lesson.some((line) => line.startsWith(`Let it out in ${P.inWords(rings)} breaths.`))) fault(`${how}, the Tempest's row rolls out ${rings} rings: its lesson says “${tempest.lesson.join(' ')}”`);
    if (!ward.lesson.some((line) => line.includes(`It lasts ${P.inWords(dur)} seconds`))) fault(`${how}, the Ward's row lasts ${dur} seconds: its lesson says “${ward.lesson.join(' ')}”`);
    if (!starfall.lesson.some((line) => line.includes(`for ${P.inWords(count)} stars`))) fault(`${how}, the Starfall's row brings down ${count}: its lesson says “${starfall.lesson.join(' ')}”`);
    return { max, rings, dur, count };
  };
  // as shipped: the same, read in this node
  const heard = [];
  const tt = { say: async (who, text, o = {}) => (heard.push(text), o.replies ? 0 : undefined), pause: async () => {} };
  const out = {};
  const st3 = stats([3, 3, 3, 3]);
  for (const id of MASTER_ORDER) {
    for (const rank of ['Squire', 'Lord']) {
      heard.length = 0;
      await T.lesson(tt, { ...T.contextWords(id, id), met: true, name: 'Wat', rank, stats: st3, levels: P.levelsOf(st3), learned: {}, building: null, hour: 13, teachable: () => [], upcoming: () => [], teach: () => ({ key: 1 }), atBench: () => false, build() {}, shown: true }, P.artById('firebolt'));
      out[id + rank] = heard.join(' / ');
    }
    heard.length = 0;
    await T.ceremonyAsk(tt, { ...T.contextWords(id, id), met: false, name: 'Wat', rank: 'King', stats: st3 }, true);
    out[id + 'crown'] = heard.join(' / ');
    out[id + 'rise'] = T.ceremonyWords(id, 'Wat').rise;
    heard.length = 0;
    await T.peasant(tt, { ...T.contextWords(id), met: false, name: 'Wat', rank: 'Peasant', stats: st3, levelsToSquire: 3 });
    out[id + 'peasant'] = heard.join(' / ');
  }
  const kingAt = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
  const shipped = follows('as shipped', { out, snare: P.artById('snare'), tempest: P.artById('tempest'), ward: P.artById('ward'), starfall: P.artById('starfall') }, { handsFrom: CONFIG.paths.handsFrom, idonea: CONFIG.masters.idonea.name, kingdom: CONFIG.realm.kingdom, kingAt });
  let retuned = null;
  try {
    retuned = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', child], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 24 }));
  } catch (e) {
    fault(`re-tuned, the words would not load in a node of their own: ${String(e.stderr ?? e.message).split('\n').slice(0, 6).join(' | ')}`);
  }
  if (retuned) {
    const moved = follows('re-tuned', retuned, { handsFrom: 'Lord', idonea: 'Ysolde', kingdom: 'Elmere', kingAt: 71 });
    for (const k of ['max', 'rings', 'dur', 'count']) if (moved[k] !== shipped[k] + 1) fault(`the rows were not re-tuned for the check: ${k} ${shipped[k]} → ${moved[k]}`);
  }
  if (bad.size === was) console.log(`the numbers follow what holds them: bare hands from the rank of ${CONFIG.paths.handsFrom} (re-tuned, Lord), a master's name, the kingdom, the King's ${kingAt} levels, the Snare's ${P.inWords(shipped.max)} traps, the Tempest's ${P.inWords(shipped.rings)} rings, the Ward's ${P.inWords(shipped.dur)} seconds and the Starfall's ${P.inWords(shipped.count)} stars (re-tuned, one more each)`);
}

console.log(`walked ${walked} ways through the four masters' talk: ${lines.size} different lines, the longest ${longest.length} letters`);
console.log(`  “${longest}”`);
if (bad.size) {
  console.error(`NOT GOOD (${bad.size}):\n  ${[...bad].slice(0, 60).join('\n  ')}`);
  process.exit(1);
}
console.log(`all good: every line within ${BOX} letters, every reply within 60, no holes, the rules the words keep kept`);
