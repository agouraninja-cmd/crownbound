// The five masters' words, read in plain node (a dev tool, not the game):
//   node scripts/bench/masters.node.mjs
// (Five since The Five Virtues, 2026-12-14: Sir Warin the swordsman's master, Dame Idonea the wizard's —
// spells and the old sorcery, one kind now —, Master Gervase the artificer's, Lady Basilia the dragic's —
// dark magic —, Elder Oswin the meric's. How many masters, kinds, virtues and arts there are is read from
// MASTER_ORDER, PATH_ORDER, STAT_NAMES and paths.js throughout: the checks count none of them by hand.)
// Every script of src/ascent/mentorTalk.js, in the voice of every master (src/ascent/voices/) — a
// peasant's talk, the offer and its warning, every lesson, his mentor's visit at many states of all
// the kinds of fighting, another master's squire, the Coronation's asking and its call-outs, and the
// narrator's lines — is walked thousands of times, each reply chosen by a seeded chance, with the
// longest name a man may have (20 letters). Every line said must stand within the speech box (118
// letters), every reply within its button (60), and nothing may read "undefined", "NaN", a brace, a
// British spelling, an old word (thee, thou…), a year, a century or a country, a word of religion (the
// owner's rule: none anywhere in the game), slang, the sorcerer (no kind now), or the bare hand's OLD
// rule (a rank that brings it, a spell that needs the spellcaster). Then the rules the words keep:
//   · the five voices have one shape: every part one has, the others have, of the same sort; a story in a
//     voice's `arts` is for an art of that master's own kind; a master who counts his arts counts them as
//     paths.js has them; Lady Basilia speaks of no sorcery (it is Dame Idonea's now);
//   · only a Squire is called one; a master he has not met says who he is, one he has met does not;
//     the offer tells this master's place before anything is asked;
//   · asked where the other masters are, each names the other four and where each is — and counts them
//     right, as what a mentor is counts all five; "How do the arts grow?" names every virtue;
//   · the warning comes whole before any yes — what a mentor is, each art by its own virtue, real deeds,
//     the neglected virtue's weak arts, the title his levels give him beside THIS master, six arts at the
//     ready (and the keys' aside), one master for good, and the line of war; "Let me think again" keeps
//     nothing; the first lesson is this master's own kind's first art; Master Gervase shows the way in,
//     last; over a tie the warning names every virtue that stands level;
//   · a lesson's art is his (w.teach) or waits at the bench (w.build) as its LAST line begins — the
//     talk is left at every line of every lesson, and of the offer, to prove it; the key it landed on is
//     told, or the Character page when all six are full; the bench named is his MENTOR's own;
//   · One Kind Each (2026-12-12): a master teaches ONLY his own kind, to his own squire and to any other
//     master's alike — an art of another kind is refused with nothing said or done; his visit offers his
//     own kind's next art by name (never a device while one waits at the bench), tells what the OTHER
//     masters could teach him now, and goes on after a lesson; another master's squire is taught his kind
//     and given nothing more (no work, no militia, no showing, no crown);
//   · nothing of the workshop under Master Gervase's glade is said to a man he has not shown the stone,
//     by any master — nor by the narrator, nor at the Coronation, where the whole village hears it;
//   · the work's REAL words (src/ascent/arc.js) said by every master over every state of the save;
//   · a wizard's bare hand (CONFIG.paths.hands): told by Dame Idonea with a squire's first spell, the
//     same at every rank — any spell, its share of a spell's strength and of its wait, in words — and by
//     no one as a thing a rank brings;
//   · the numbers follow what holds them: re-tuned in a node of its own (a bare hand's power and wait,
//     a master's name, the kingdom, the King's levels, the Snare's traps, the Tempest's rings, the
//     Ward's seconds, the Starfall's stars), the words change with them.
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
// the faults told, and the run ended: at the end — or at once, where to go on would only crash (a voice
// that lacks a part throws in the first script that reads it, and a bench that throws tells nothing)
function tell() {
  console.error(`NOT GOOD (${bad.size}):\n  ${[...bad].slice(0, 60).join('\n  ')}`);
  process.exit(1);
}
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
      'grey|maths|whilst|amongst|learnt|spelt|dreamt|storeys?|cheque|gaol|tyres?|kerb|mould',
    ].join('|') +
    ')\\b',
  'i'
);
// …and never the old speech (Plain Speech, 2026-12-02)
const OLD = /\b(?:thee|thou|thy|thine|hath|doth|dost|hast|shalt|wilt|ere|’tis|'tis|nay|aye|anon|morrow|naught|methinks|wherefore|unto|spake|ye|well met)\b/i;
// …nor a year, a century or a country (the setting is a guide, never named)
const UNNAMED = /\b(?:1[0-9]{3}|20[0-9]{2}|century|centuries|England|English|Britain|British|France|French|Scotland|Wales|Ireland|Rome)\b/i;
const HOLE = /undefined|NaN|null|\[object|\$\{|[{}]/;
// …nor a word of religion (the owner's rule, 2026-12-14: none anywhere in the game — Elder Oswin is a man
// who looks after a grove, no monk or hermit-saint)
const RELIGION = /\b(?:gods?|goddess|pray(?:s|ed|ing|ers?)?|bless(?:es|ed|ings?)?|holy|hallowed|sacred|saints?|souls?|spirits?|heavens?|hell|angels?|devils?|demons?|monks?|nuns?|friars?|priests?|abbots?|bishops?|abbeys?|church(?:es)?|chapels?|hermits?|pilgrims?|sins?|sinners?|miracles?|amen)\b/i;
// …nor slang (the owner, 2026-12-07: never "for real", "super", "gonna", "awesome")
const SLANG = /\b(?:for real|gonna|wanna|gotta|awesome|super|okay|yeah)\b/i;
// …nor the kind that is no more (The Five Virtues): there is no sorcerer — sorcery is a part of the wizard's
// kind, Wisdom's, so it is never set beside Influence, and never spoken of by Lady Basilia, whose kind is
// dark magic (SORCERY_HERS: looked for in her every line, in walk() and in her voice's own tables)
const GONE = /\bsorcerers?\b|\bsorceress(?:es)?\b|sorcery[^.!?]*\bInfluence\b|\bInfluence\b[^.!?]*sorcery/i;
const SORCERY_HERS = /sorcery/i;
// …nor the bare hand's OLD rule: it is no rank's gift and no spell needs the spellcaster (CONFIG.paths.hands:
// any spell, at any rank, softer and sooner ready again)
const OLD_HANDS = /lesser spells?|(?:want|wants|need|needs|take|takes)(?: up)? (?:your|the|a) spellcaster|great ones? (?:never|want)|bare hands? (?:come|comes|can cast)|Once you(?: are|’re) an? (?:Knight|Lord|King)/i;
// …nor a wrong count of the masters: "N of us", "N others", "N masters" are MASTER_ORDER's, in words
const COUNTS = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const COUNTED = new RegExp(`\\b(${COUNTS.join('|')}) (of us|others take|other masters|masters)\\b`, 'gi');
function miscount(text) {
  for (const m of text.matchAll(COUNTED)) {
    const others = /other/i.test(m[2]) || /\bother $/i.test(text.slice(0, m.index)); // ("four others", "the other four masters")
    const want = P.inWords(MASTER_ORDER.length - (others ? 1 : 0));
    if (m[1].toLowerCase() !== want) return `“${m[0]}” (${want} wanted)`;
  }
  return null;
}
function weigh(text, where, max = BOX) {
  if (typeof text !== 'string' || !text) return fault(`${where}: an empty line (${JSON.stringify(text)})`);
  if (text.length > max) fault(`${where}: ${text.length} letters — ${text}`);
  if (HOLE.test(text)) fault(`${where}: a hole — ${text}`);
  if (BRITISH.test(text)) fault(`${where}: a British spelling (“${BRITISH.exec(text)[0]}”) — ${text}`);
  if (OLD.test(text)) fault(`${where}: old speech (“${OLD.exec(text)[0]}”) — ${text}`);
  if (UNNAMED.test(text)) fault(`${where}: a year, century or country (“${UNNAMED.exec(text)[0]}”) — ${text}`);
  if (RELIGION.test(text)) fault(`${where}: a word of religion (“${RELIGION.exec(text)[0]}”) — ${text}`);
  if (SLANG.test(text)) fault(`${where}: slang (“${SLANG.exec(text)[0]}”) — ${text}`);
  if (GONE.test(text)) fault(`${where}: the sorcerer, who is no kind now — ${text}`);
  if (OLD_HANDS.test(text)) fault(`${where}: the bare hand's old rule (“${OLD_HANDS.exec(text)[0]}”) — ${text}`);
  if (miscount(text)) fault(`${where}: the masters miscounted, ${miscount(text)} — ${text}`);
  if (/ {2}|\s[,.;:!?]|\.\.(?!\.)|’’/.test(text)) fault(`${where}: stray spacing or marks — ${text}`);
}
// Master Gervase's workshop: never told to a man he has not shown the stone.
//   SECRET   what tells of it, from ANY master, to anyone who is not his squire ("the way in" included)
//   OVER     …and from Master Gervase himself, who stands over it: no "below", no "go down"
//   PLACE    to his own squire before the showing: "the way in" and "where I work" are his to promise —
//            the great bench and the gallery are down there, and not named until he has been shown
const TELLS = 'workshop|gallery|great bench|underground|beneath|cellar|under (?:his|the|my) glade|knock|\\bforge\\b';
const SECRET = new RegExp(`${TELLS}|way in\\b|get in\\b|the stone\\b(?! house)`, 'i'); // (Dame Idonea's stone house is no secret)
const OVER = new RegExp(`${SECRET.source}|\\bbelow\\b|go down|down there|down here`, 'i');
const PLACE = new RegExp(`${TELLS}|\\bbelow\\b|go down|down there|down here`, 'i');
const secretOf = (master) => (master === 'gervase' ? OVER : SECRET);
const tells = (hidden, line) => !!hidden && !!line && hidden.test(line);

// ---------- a walk down one script ----------
const LEFT = Symbol('left'); // (as ui/talk.js's leave(): the step in hand refused, the script stops)
const STOP = Symbol('a menu came round too often');
// pick(text, replies) → index; leaveAt(i, text) → true: Esc under that line; secret: a RegExp, or
// (calls) → a RegExp, what may not be said by the time the world has had `calls` calls. Each line heard
// keeps how many of the world's calls had been made when it was said (w.log), and what it was said with.
async function walk(script, w, { pick = (text, replies) => Math.floor(rnd() * replies.length), leaveAt = null, where = '', secret = null } = {}) {
  const heard = [];
  let menus = 0;
  const t = {
    say: async (who, text, o = {}) => {
      const calls = w?.log?.length ?? 0;
      heard.push({ who, text, aside: o.aside ?? '', replies: o.replies ?? null, calls });
      lines.set(`${who}: ${text}`, (lines.get(`${who}: ${text}`) ?? 0) + 1);
      if (typeof text === 'string' && text.length > longest.length) longest = text;
      weigh(text, where);
      if (o.aside) weigh(o.aside, `${where} (aside)`);
      if (w && who !== masterWho(w.master)) fault(`${where}: a line said under “${who}”, not ${masterWho(w.master)}: ${text}`);
      if (w?.master === 'basilia' && SORCERY_HERS.test(text)) fault(`${where}: Lady Basilia speaks of sorcery, which is Dame Idonea's now — ${text}`);
      const hidden = typeof secret === 'function' ? secret(calls) : secret;
      if (tells(hidden, text) || tells(hidden, o.aside)) fault(`${where}: the workshop told to a man not shown it — ${text} ${o.aside ?? ''}`);
      if (leaveAt?.(heard.length - 1, text)) throw LEFT;
      if (!o.replies) return undefined;
      for (const r of o.replies) {
        weigh(r, `${where} (a reply)`, 60);
        if (tells(hidden, r)) fault(`${where}: the workshop in a reply to a man not shown it — ${r}`);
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
// a reply chosen by its words: the first of `plan` on offer (each taken once, in its turn), else the last
const planned = (plan) => {
  let step = 0;
  return (text, replies) => {
    const i = replies.indexOf(plan[step]);
    if (i < 0) return replies.length - 1;
    step += 1;
    return i;
  };
};

// ---------- the world the words want (DESIGN §8 `w`), as the glue will build it ----------
// the virtues, in the order a spread of levels gives them: ath, int, wis, inf, mnd (state.js STAT_NAMES)
const VIRTUES = Object.keys(S.STAT_NAMES);
const KINDS = P.PATH_ORDER.length;
if (VIRTUES.length !== KINDS || MASTER_ORDER.length !== KINDS) fault(`${VIRTUES.length} virtues, ${KINDS} kinds of fighting and ${MASTER_ORDER.length} masters: one of each to each is wanted`);
for (const id of P.PATH_ORDER) if (MASTER_ORDER.filter((m) => CONFIG.masters[m].path === id).length !== 1 || !VIRTUES.includes(P.PATHS[id].virtue)) fault(`the ${id}'s kind has not one master and a virtue of its own`);
const stats = (lv) => Object.fromEntries(VIRTUES.map((k, i) => [k, { level: lv[i] ?? 1, xp: 0 }]));
const level = (n) => VIRTUES.map(() => n); // every virtue at one level
const someWork = (leave = false) => ({
  lines: ['Wolves have come down into the Brackenwood. They took two of Hob’s ewes off the east road.', 'The reeve pays 60 coins for the pack.'],
  replies: [{ label: 'I’ll see to it', run: () => ({ lines: ['Good. Take the east road into the wood. I have marked the place.'], aside: 'The wolves: follow the mark along the east road.', leave }) }, { label: 'Not yet', run: () => ({ lines: ['Then it will keep. Not forever.'] }) }],
});
function world(master, over = {}) {
  const { stats: st = stats(level(3)), learned: was = {}, building: b = null, mentor = null, keysFull = false, ...rest } = over;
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
    // (One Kind Each: what THIS master can teach is his own kind's; what the other four could, `elsewhere`)
    teachable: () => P.teachable(levels, learned, building, CONFIG.masters[master].path),
    upcoming: () => P.upcoming(levels, learned, CONFIG.masters[master].path),
    elsewhere: () => P.teachable(levels, learned, building).filter((a) => a.path !== CONFIG.masters[master].path),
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
// spreads of the five virtues' levels (ath, int, wis, inf, mnd): all level, each alone at the top, ties of
// two, three and four at the top, and a grown man's
const SPREADS = [level(3), [9, 1, 1, 1, 1], [1, 9, 1, 1, 1], [1, 1, 9, 1, 1], [1, 1, 1, 9, 1], [1, 1, 1, 1, 9], [2, 5, 4, 1, 3], [5, 5, 1, 1, 1], [1, 5, 5, 1, 2], [4, 1, 6, 6, 3], [2, 1, 1, 7, 7], [6, 2, 6, 1, 6], [12, 12, 3, 12, 12], level(25), [25, 20, 18, 12, 22]];
if (SPREADS.some((lv) => lv.length !== VIRTUES.length)) fault(`a spread of levels is not ${VIRTUES.length} wide`);
const others = (id) => MASTER_ORDER.filter((m) => m !== id);
const owedCrown = () => ({ owed: true, hold() {} });
// what the offer may not say: before the yes he is no one's squire; after it, Master Gervase's own
const offerSecret = (master) => (master === 'gervase' ? (calls) => (calls === 0 ? OVER : PLACE) : SECRET);
// what a mentor may not say to his own squire: Master Gervase, the PLACE until he has shown him the stone, and
// nothing after; any other master, all of SECRET — his squire is never shown it (state.js stoneShown: Master
// Gervase's squire alone), so his lessons, his visits and what comes next are walked as they can be, never shown
const mentorSecret = (master, shown) => (master !== 'gervase' ? SECRET : shown ? null : PLACE);

// ---------- the five voices have one shape ----------
// Every part one voice has, every other has, and of the same sort (a line, a list, a function, a table) —
// but for what is one master's alone: Master Gervase's stone (showLine, showFirst, showing), his devices
// (toBench, pupilBuild: only an artificer's art is built at a bench) and Dame Idonea's wand (firstSpell).
// And a story in a voice's `arts` is for an art of that master's OWN kind (Lady Basilia's old stories of
// the shout and the push are no longer hers to tell).
{
  const OWN = { gervase: ['showLine', 'showFirst', 'showing', 'toBench', 'pupilBuild'], idonea: ['firstSpell'] };
  const sort = (x) => (Array.isArray(x) ? 'list' : typeof x);
  const common = (id) => Object.keys(T.VOICES[id]).filter((k) => !(OWN[id] ?? []).includes(k));
  if (Object.keys(T.VOICES).join() !== MASTER_ORDER.join()) fault(`the voices are ${Object.keys(T.VOICES)}, the masters ${MASTER_ORDER}`);
  const first = MASTER_ORDER[0];
  for (const id of MASTER_ORDER) {
    const v = T.VOICES[id];
    if (v.id !== id) fault(`${id}'s voice says it is ${v.id}'s`);
    for (const k of common(first)) {
      if (!(k in v)) fault(`${id}'s voice lacks “${k}”, which ${first}'s has`);
      else if (sort(v[k]) !== sort(T.VOICES[first][k])) fault(`${id}'s “${k}” is a ${sort(v[k])}, ${first}'s a ${sort(T.VOICES[first][k])}`);
    }
    for (const k of common(id)) if (!(k in T.VOICES[first])) fault(`${id}'s voice has “${k}”, which ${first}'s has not`);
    for (const k of OWN[id] ?? []) if (!(k in v)) fault(`${id}'s voice lacks its own “${k}”`);
    for (const [other, keys] of Object.entries(OWN)) if (other !== id) for (const k of keys) if (k in v) fault(`${id}'s voice has “${k}”, which is ${other}'s alone`);
    for (const k of ['he', 'him', 'his', 'friend', 'stranger', 'place', 'home', 'waitsAt', 'first']) if (typeof v[k] !== 'string' || !v[k]) fault(`${id}'s “${k}” is no word`);
    const kind = CONFIG.masters[id].path;
    for (const artId of Object.keys(v.arts ?? {})) {
      const art = P.artById(artId);
      if (!art) fault(`${id} has a story for “${artId}”, which is no art`);
      else if (art.path !== kind) fault(`${id} has a story for ${art.name}, an art of the ${art.path}'s kind, not the ${kind}'s`);
      else if (art.slot === 1) fault(`${id} has a story for ${art.name}, the first of his kind: “first” frames that one`);
      else weigh(v.arts[artId], `${id}'s story of ${art.name}`);
    }
    // a master who counts the arts he teaches counts them as paths.js has them ("Twelve of them")
    const taught = [].concat(v.teaches({})).join(' ');
    for (const m of taught.matchAll(/\b([A-Za-z-]+) of them\b/g)) {
      const n = Array.from({ length: 60 }, (_, i) => i + 1).find((i) => P.inWords(i) === m[1].toLowerCase());
      if (n && n !== P.artsOf(kind).length) fault(`${id} counts ${m[1].toLowerCase()} arts of his kind, and paths.js has ${P.inWords(P.artsOf(kind).length)}: ${taught}`);
    }
    weigh(v.first, `${id}'s first frame`);
    for (const line of [].concat(v.frames ?? [])) weigh(line, `${id}'s frames`);
    if (id === 'basilia') for (const line of [v.first, ...v.frames, ...Object.values(v.arts ?? {})]) if (SORCERY_HERS.test(line)) fault(`Lady Basilia frames an art as sorcery, which is Dame Idonea's now — ${line}`);
  }
  if (bad.size) tell(); // (the scripts cannot be walked in a voice that is not whole)
}

// ---------- where the other masters are; what a mentor is; how the arts grow ----------
// Asked "Where are the other masters?" — as a peasant he has met, and in the offer — each master names the
// other four and where each is (never himself, never the workshop), and counts them right; what a mentor is
// counts all five; "How do the arts grow?" names every virtue there is.
{
  const REST = P.inWords(MASTER_ORDER.length - 1);
  const ALL = P.inWords(MASTER_ORDER.length);
  for (const master of MASTER_ORDER) {
    const asked = [
      ['a peasant', (w) => (t) => T.peasant(t, w), { rank: 'Peasant', met: true }],
      ['a Squire with no mentor', (w) => (t) => T.offer(t, w), { rank: 'Squire', met: true }],
    ];
    for (const [whom, script, over] of asked) {
      const w = world(master, over);
      const r = await walk(script(w), w, { where: `${master} asked where the others are (${whom})`, pick: planned([T.REPLY.others]), secret: secretOf(master) });
      const at = r.heard.findIndex((h) => h.text === w.voice.othersLead({}));
      const told = r.heard.slice(at < 0 ? 0 : at, at + MASTER_ORDER.length + 1).map((h) => h.text);
      if (at < 0) fault(`${master}, asked where the others are by ${whom}, does not begin with his own lead: ${say(r.heard)}`);
      if (!new RegExp(`\\b${REST} others\\b`, 'i').test(told[0] ?? '')) fault(`${master} does not count the ${REST} others: ${told[0]}`);
      for (const other of others(master)) {
        const line = told.find((x) => x.includes(masterWho(other)));
        if (!line) fault(`${master}, asked where the others are by ${whom}, does not name ${masterWho(other)}: ${told.join(' / ')}`);
        else if (!line.includes(T.homeOf(other))) fault(`${master} names ${masterWho(other)} and not where ${T.VOICES[other].he} is (${T.homeOf(other)}): ${line}`);
      }
      if (told.some((x) => x.includes(masterWho(master)) || x.includes(T.homeOf(master)))) fault(`${master} names himself among the others: ${told.join(' / ')}`);
      if (r.heard[at + MASTER_ORDER.length]?.text !== w.voice.othersEnd({})) fault(`${master}: the others are not told in ${MASTER_ORDER.length - 1} lines between his lead and his last word: ${say(r.heard)}`);
      if (w.log.length) fault(`${master}: telling where the others are did something: ${JSON.stringify(w.log)}`);
    }
    const mentorIs = [].concat(T.VOICES[master].mentorIs({})).join(' ');
    if (!new RegExp(`\\b${ALL} of us\\b`, 'i').test(mentorIs)) fault(`${master}, saying what a mentor is, does not count the ${ALL} of them: ${mentorIs}`);
    if (!/own (?:kind|trade)/.test(mentorIs) || !/any squire/.test(mentorIs)) fault(`${master}, saying what a mentor is, does not say each teaches his own kind to any squire: ${mentorIs}`);
    for (const title of [null, ...P.PATH_ORDER]) {
      const st = stats(level(4));
      if (title) st[P.PATHS[title].virtue].level = 9;
      const w = world(master, { mentor: master, stats: st, shown: true });
      const r = await walk((t) => T.visit(t, w), w, { where: `${master}: how the arts grow`, pick: planned(['How do the arts grow?', 'Goodbye']) });
      const told = say(r.heard);
      for (const k of VIRTUES) if (!told.includes(S.STAT_NAMES[k])) fault(`${master}, asked how the arts grow, names no ${S.STAT_NAMES[k]}: ${told}`);
      if (!/real deeds/.test(told) || !/journal/.test(told)) fault(`${master}, asked how the arts grow, does not say real deeds, logged in the journal: ${told}`);
      if (title && !told.includes(`${P.an(P.PATHS[title].name)}’s colors`)) fault(`${master}, asked how the arts grow, does not say whose colors a ${P.PATHS[title].name} wears: ${told}`);
    }
  }
  console.log(`the others: each of ${ALL} masters names the other ${REST} and where each is; what a mentor is counts all ${ALL}; how the arts grow names ${VIRTUES.length} virtues`);
}

// ---------- a peasant: met and not, named and not, one level short and many ----------
for (const master of MASTER_ORDER)
  for (const met of [true, false])
    for (const name of [NAME, ''])
      for (const levelsToSquire of [1, 8])
        for (let i = 0; i < 40; i++) {
          const w = world(master, { met, name, rank: 'Peasant', levelsToSquire, stats: stats([2, 2, 2, 1, 1]) });
          const r = await walk((t) => T.peasant(t, w), w, { where: `${master}, a peasant`, secret: secretOf(master) });
          const told = say(r.heard);
          if (!met && !told.includes(masterWho(master))) fault(`${master} meets a peasant and does not say who he is: ${told}`);
          if (met && told.includes(masterWho(master))) fault(`${master} says who he is again to a peasant he has met: ${told}`);
          if (!/\bSquire\b/.test(r.heard[met ? 0 : r.heard.length - 2]?.text ?? '')) fault(`${master} does not tell a peasant how far he is from Squire: ${told}`);
          if (!told.includes(levelsToSquire === 1 ? 'One more virtue level' : `${levelsToSquire} more virtue levels`)) fault(`${master}: the levels to Squire are not ${levelsToSquire}: ${told}`);
          if (!met && !/mentor|master/i.test(told)) fault(`${master} does not tell a peasant what a mentor is: ${told}`);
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
              const w = world(master, { met, name, rank, stats: stats(lv), coronation: owed ? owedCrown() : null });
              await walk((t) => T.offer(t, w), w, { where: `${master}, the offer to a ${rank}`, secret: offerSecret(master) });
            }
          }

// …greeted by his rank: only a Squire is called one; a master not met says who he is, one met does not;
// his place told before anything is asked; a crown owed told before a mentor is chosen
{
  const firstWords = async (w) => {
    const r = await walk((t) => T.offer(t, w), w, { where: 'first words', pick: () => 3, secret: offerSecret(w.master) });
    const ask = r.heard.findIndex((h) => h.replies);
    return { heard: r.heard.slice(0, ask).map((h) => h.text).join(' / '), out: r.out, log: w.log };
  };
  for (const master of MASTER_ORDER) {
    for (const rank of RANKS) {
      for (const met of [true, false]) {
        for (const owed of rank === 'King' ? [false, true] : [false]) {
          const w = world(master, { rank, met, coronation: owed ? owedCrown() : null });
          const { heard, out, log } = await firstWords(w);
          if (rank === 'Squire' ? !/\bSquire\b/.test(heard) : /\bSquire\b/.test(heard) || !heard.includes(`A ${rank}`)) fault(`${master} greets a ${rank} with no mentor: ${heard}`);
          if (met === heard.includes(masterWho(master))) fault(`${master}, ${met ? 'met before, says who he is again' : 'not met, does not say who he is'}: ${heard}`);
          if (!heard.includes(w.voice.offerPlace({}))) fault(`${master} offers himself without a word of his place: ${heard}`);
          if (owed !== /crown/i.test(heard)) fault(`${master}: a King ${owed ? 'owed a crown is not told to choose a master first' : 'with no crown owed is told of one'}: ${heard}`);
          if (out !== null || log.length) fault(`${master}: “Not today” kept something: ${JSON.stringify(log)} → ${out}`);
        }
      }
    }
  }
}

// …the warning, whole, before the yes: and the choice, the outfit, the first lesson, the stone
{
  let saw = 0;
  for (const master of MASTER_ORDER) {
    for (const rank of RANKS) {
      for (const lv of SPREADS) {
        for (const ask of ['want', 'mentor-first']) {
          const w = world(master, { rank, stats: stats(lv), met: false, coronation: rank === 'King' ? owedCrown() : null });
          // he asks to be taken at once (or first what a mentor is), and is sure
          const plan = ask === 'want' ? [T.REPLY.want, T.REPLY.sure] : [T.REPLY.mentor, T.REPLY.want, T.REPLY.sure];
          const r = await walk((t) => T.offer(t, w), w, { where: `${master}, the warning to a ${rank}`, pick: planned(plan), secret: offerSecret(master) });
          const all = r.heard.map((h) => h.text);
          const sure = r.heard.findIndex((h) => /Are you sure\?/.test(h.text) && h.replies?.includes(T.REPLY.again));
          if (sure < 0) {
            fault(`${master}: no “Are you sure?” for a ${rank}: ${say(r.heard)}`);
            continue;
          }
          const before = all.slice(0, sure).join(' / ');
          const title = P.titleOf(w.stats, null, CONFIG.masters[master].path);
          const want = [
            ['the warning begun', /Before you say yes/],
            ['each art by its own virtue', /grows with its own virtue/],
            ['real deeds', /real deeds/],
            ['weak arts for a neglected virtue', /\bweak\b/],
            [`the title his levels give him (${P.PATHS[title].name})`, new RegExp(`\\b${P.an(P.PATHS[title].name)}\\b`)],
            ['the title follows the strongest virtue', /passes it|pass it/],
            ['six arts at the ready', /\b[Ss]ix arts\b/],
            ['one master, for good', /One master, for good/],
            ['the one you want beside you', /the one you want beside you/],
            ['the line of war', new RegExp(`^${T.WAR.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)],
          ];
          let at = -1;
          for (const [what, re] of want) {
            const i = all.findIndex((x, k) => k < sure && k >= at && re.test(x)); // (two may share a line)
            if (i < 0) fault(`${master}'s warning to a ${rank} (${lv}) lacks ${what}, or has it out of order: ${before}`);
            else at = i;
          }
          // the title said is the one his levels give him beside THIS master, with its virtue and level
          const top = r.heard.find((h, k) => k < sure && /stand level|strongest virtue/.test(h.text))?.text ?? '';
          const lvTop = Math.max(...lv);
          if (!top.includes(`at ${lvTop}`) || !top.includes(S.STAT_NAMES[P.PATHS[title].virtue])) fault(`${master}: the title's line does not say ${S.STAT_NAMES[P.PATHS[title].virtue]} at ${lvTop}: ${top}`);
          if (lv.filter((x) => x === lvTop).length > 1 !== /stand level/.test(top)) fault(`${master}: a tie at the top ${/stand level/.test(top) ? 'told where there is none' : 'not told'}: ${top}`);
          // …and over a tie, every virtue that stands level is named, and no other
          if (/stand level/.test(top)) for (const [i, k] of VIRTUES.entries()) if ((lv[i] === lvTop) !== top.includes(S.STAT_NAMES[k])) fault(`${master}: over a tie (${lv}), ${S.STAT_NAMES[k]} is ${lv[i] === lvTop ? 'not named' : 'named'} among the virtues that stand level: ${top}`);
          if (!r.heard.slice(0, sure).some((h) => h.aside === T.KEYS_ASIDE && /\b[Ss]ix arts\b/.test(h.text))) fault(`${master}: the six arts said without the keys' aside`);
          // what a mentor is, before the warning, whether he asked it or not
          const warnAt = all.findIndex((x) => /Before you say yes/.test(x));
          if (!all.slice(0, warnAt).some((x) => w.voice.mentorIs({}).includes(x))) fault(`${master}: the warning is said before what a mentor is: ${before}`);
          // nothing chosen before the yes; the choice made as the yes is given, before the next line
          if (r.heard[sure].calls !== 0) fault(`${master}: something was done before the yes: ${JSON.stringify(w.log)}`);
          if (w.log.findIndex((c) => c[0] === 'choose') !== 0) fault(`${master}: chosen late after the yes, or never: ${JSON.stringify(w.log)}`);
          const done = r.heard[sure + 1];
          if (!done || done.calls < 1 || done.aside !== `${masterWho(master)} is your mentor.`) fault(`${master}: the choice is not his as “it is done” is said: ${JSON.stringify(done)}`);
          // the outfit: his title's — and finer ones promised only to a man who has one still to come
          const outfit = all[sure + 2] ?? '';
          if (!outfit.includes(P.an(P.PATHS[r.out ?? title].name))) fault(`${master}: the outfit line names another title than ${r.out}: ${outfit}`);
          const finer = P.armorTier(rank) < P.armorTier('King');
          if (/Finer|finer|Better ones/.test(outfit) !== finer) fault(`${master} promises a ${rank} ${finer ? 'nothing finer, though he has finer to come' : 'finer coats, though he wears the finest there is'}: ${outfit}`);
          // …and over a tie it calls no one of the level virtues his strongest (the warning has just named the title)
          const tied = lv.filter((x) => x === lvTop).length > 1;
          if (tied === /strongest virtue/.test(outfit)) fault(`${master}: the outfit line ${tied ? 'calls one of the virtues that stand level his strongest' : 'does not say which virtue is his strongest'} (${lv}): ${outfit}`);
          if (rank === 'King' && !all.slice(sure).some((x) => /crown/i.test(x))) fault(`${master}: a King owed a crown is not told, once chosen, that his mentor will crown him`);
          // the first lesson: the first art of THIS master's own kind (the only kind he teaches), whatever his title
          const first = P.teachable(P.levelsOf(w.stats), {}, null, CONFIG.masters[master].path)[0] ?? null;
          const did = w.log.find((c) => c[0] === 'teach' || c[0] === 'build');
          if (!first) fault(`${master}: no first art of his own kind to teach (${lv})`);
          else if (did?.[1] !== first.id) fault(`${master}: a ${P.PATHS[r.out].name} (${lv}) is first taught ${did?.[1]}, not ${first.id}, his own kind's first`);
          if (!all.slice(sure).includes(w.voice.firstLesson({}))) fault(`${master}: the first lesson is not begun as such`);
          // Master Gervase shows the way in, last: show() asked for before its line
          const shows = w.log.filter((c) => c[0] === 'show').length;
          if ((master === 'gervase') !== (shows === 1)) fault(`${master}: the stone shown ${shows} times at the choosing`);
          if (master === 'gervase' && (all.at(-1) !== 'Come. I’ll show you how to get in.' || r.heard.at(-1).calls !== w.log.length || w.log.at(-1)[0] !== 'show')) fault(`gervase: the showing is not last, or not asked for before its line: ${all.at(-1)}`);
          if (r.out !== title) fault(`${master}: the offer returns ${r.out}, not the title ${title}`);
          saw += 1;
        }
      }
    }
  }
  // "Let me think again" keeps nothing, and the warning is heard again whole; "Not today" ends it
  for (const master of MASTER_ORDER) {
    const w = world(master, { met: false });
    const r = await walk((t) => T.offer(t, w), w, { where: `${master}, thinking again`, pick: planned([T.REPLY.want, T.REPLY.again, T.REPLY.want, T.REPLY.again, 'Not today']), secret: offerSecret(master) });
    if (w.log.length || r.out !== null) fault(`${master}: “Let me think again” kept something: ${JSON.stringify(w.log)} → ${r.out}`);
    if (r.heard.filter((h) => h.text === T.WAR).length !== 2) fault(`${master}: asked again, the warning is not said again whole`);
  }
  // left at every line: the choice is his only from the yes; the first lesson's art only from its last
  // line; (Master Gervase) the showing only from its own line
  for (const master of MASTER_ORDER) {
    for (const lv of [[5, 5, 1, 1, 1], [1, 1, 5, 1, 1], [1, 9, 1, 1, 1], [1, 1, 1, 4, 6], level(3)]) {
      const probe = world(master, { stats: stats(lv) });
      const pick = planned([T.REPLY.want, T.REPLY.sure]);
      const whole = await walk((t) => T.offer(t, probe), probe, { where: `${master}, left`, pick });
      const sure = whole.heard.findIndex((h) => /Are you sure\?/.test(h.text));
      const said = (kinds) => {
        const k = probe.log.findIndex((c) => kinds.includes(c[0]));
        return k < 0 ? Infinity : whole.heard.findIndex((h) => h.calls > k);
      };
      const lessonAt = said(['teach', 'build']);
      const showAt = said(['show']);
      if (lessonAt === Infinity) fault(`${master}: no first lesson for ${lv}`);
      for (let at = 0; at < whole.heard.length; at++) {
        const w = world(master, { stats: stats(lv) });
        const r = await walk((t) => T.offer(t, w), w, { where: `${master}, left`, pick: planned([T.REPLY.want, T.REPLY.sure]), leaveAt: (i) => i === at });
        const has = (kinds) => w.log.some((c) => kinds.includes(c[0]));
        const where = `${master} (${lv}), left under line ${at} (“${r.heard.at(-1)?.text}”)`;
        if (has(['choose']) !== at > sure) fault(`${where}: the choice ${has(['choose']) ? 'was' : 'was not'} kept`);
        if (has(['teach', 'build']) !== at >= lessonAt) fault(`${where}: the first lesson's art ${has(['teach', 'build']) ? 'was' : 'was not'} given`);
        if (has(['show']) !== at >= showAt) fault(`${where}: the showing ${has(['show']) ? 'was' : 'was not'} asked for`);
      }
    }
  }
  console.log(`the warning: whole before the yes, in its order, for ${saw} choosings (${MASTER_ORDER.length} masters, ${RANKS.length} ranks, ${SPREADS.length} spreads of virtue); the offer left at every line`);
}

// ---------- every lesson, from its own master (One Kind Each) ----------
// each numbered art, taught by the one master of its kind — to his own squire and to each other master's —
// × first of its kind or not × a key free or all six full × his rank (a wizard's first spell: the bare hand
// is told the same at every one) × (Master Gervase's own squire) the way in shown or not; the talk left
// under every line; and every art REFUSED by the four masters of other kinds, with nothing said and nothing
// done. What an art is tried on is a thing of the master's own place (src/scene/masters/): the yard's pells
// and butt, the house's post and pillar, the workshop's gallery, the court's straw men, the grove's withy
// figures, spring, fire ring and struck oak.
const TARGETS = { warin: /\bpell\b|straw butt/, idonea: /scorched post|painted ring/, gervase: /gallery|where I work/, basilia: /straw m[ae]n/, oswin: /withy figures?|\bspring\b/ };
for (const m of MASTER_ORDER) if (!TARGETS[m]) fault(`${m}: the bench knows nothing of his place to try an art on`);
// a wizard's bare hand, as Dame Idonea must say it: CONFIG.paths.hands in words — "half", "seven tenths"
// (worked out here by the bench's own hand, not asked of mentorTalk.js)
const shareOf = (x) => {
  const h = Math.round(x * 100);
  if (h === 25 || h === 50 || h === 75) return { 25: 'a quarter', 50: 'half', 75: 'three quarters' }[h];
  if (h % 10 === 0) return h === 10 ? 'one tenth' : `${P.inWords(h / 10)} tenths`;
  return `${P.inWords(h)} parts in a hundred`;
};
const handsRule = (told, hands = CONFIG.paths.hands) =>
  /\bbare hand\b/.test(told) && /\bevery spell\b|\bany spell\b/.test(told) && told.includes(`${shareOf(hands.power)} as hard`) && told.includes(`in ${shareOf(hands.cooldown)} of the time`);
if (!(CONFIG.paths.hands?.power < 1 && CONFIG.paths.hands?.cooldown < 1)) fault(`a bare hand is not softer and sooner ready again: ${JSON.stringify(CONFIG.paths.hands)} — the words say it is`);
{
  let lessons = 0;
  let refused = 0;
  const firstSpells = new Set(); // what a first spell's lesson says, to every rank and every master's squire
  for (const art of P.allNumbered()) {
    const kind = P.artsOf(art.path);
    const before = Object.fromEntries(kind.filter((a) => a.slot < art.slot).map((a) => [a.id, 'x']));
    const lv = VIRTUES.map((k) => (k === P.PATHS[art.path].virtue ? Math.max(art.level, 1) : 3));
    const master = MASTER_ORDER.find((m) => CONFIG.masters[m].path === art.path);
    // the four others refuse it: to their own squire, to his, to a third's — nothing said, nothing done
    for (const other of others(master))
      for (const mentor of MASTER_ORDER) {
        const w = world(other, { mentor, stats: stats(lv), learned: before, shown: mentor === 'gervase' });
        let r;
        try {
          r = await walk((t) => T.lesson(t, w, art), w, { where: `${other} asked to teach ${art.name}` });
        } catch (e) {
          // (a lesson of another kind, begun, may ask his voice for a part only its own master has: told, not thrown)
          fault(`${other} teaches ${art.name}, not his kind (${mentor}'s squire) — and the lesson broke part-way: ${e.message}`);
          continue;
        }
        refused += 1;
        if (r.heard.length || w.log.length || r.out !== null) fault(`${other} teaches ${art.name}, not his kind (${mentor}'s squire): ${say(r.heard)} ${JSON.stringify(w.log)} → ${r.out?.id ?? r.out}`);
      }
    for (const mentor of [master, ...others(master)]) {
      const pupil = mentor !== master;
      for (const keysFull of [false, true]) {
        for (const rank of art.path === 'wizard' && art.slot === 1 ? ['Squire', 'Knight', 'Lord'] : ['Knight']) {
          for (const shown of master === 'gervase' && !pupil ? [false, true] : [false]) {
            for (const name of [NAME, '']) {
              const w = world(master, { mentor, rank, keysFull, shown, name, stats: stats(lv), learned: before });
              const secret = pupil ? secretOf(master) : mentorSecret(master, shown);
              const r = await walk((t) => T.lesson(t, w, art), w, { where: `${master} teaches ${art.name}${pupil ? ` to ${mentor}'s squire` : ''}`, secret });
              lessons += 1;
              const all = r.heard.map((h) => h.text);
              const last = r.heard.at(-1);
              const who = `${master} teaching ${art.name}${pupil ? ` to ${mentor}'s squire` : ''}`;
              for (const line of art.lesson) if (!all.includes(line)) fault(`${who} leaves out its line “${line}”`);
              // his own frame first: the first of his kind a man learns, a story of the art's own, or one of his frames
              const frame = art.slot === 1 ? w.voice.first : w.voice.arts?.[art.id] ?? null;
              if (typeof w.voice.first !== 'string' || !Array.isArray(w.voice.frames)) fault(`${master}: his voice's first frame is not one line, or his frames not a list (One Kind Each)`);
              if (frame ? all[0] !== frame : !w.voice.frames.includes(all[0])) fault(`${who} does not begin with his own frame for it: ${all[0]}`);
              const device = P.builtAtBench(art);
              const did = w.log.map((c) => c[0]).join(',');
              if (device ? did !== 'build' : did !== 'teach') fault(`${who}: ${did || 'nothing'} done (${device ? 'build' : 'teach'} wanted)`);
              // done as the last line begins, and not before
              if (last?.calls !== 1 || r.heard.slice(0, -1).some((h) => h.calls)) fault(`${who}: not ${device ? 'set to wait' : 'his'} exactly as the last line begins`);
              if (r.out !== art) fault(`${who} returns ${r.out?.id ?? r.out}`);
              if (device) {
                // built at his MENTOR's bench: Master Gervase's own (named as he has been shown it), or his own master's
                const bench = pupil ? T.benchOf(mentor) : T.benchOf(master, shown);
                if (last.aside !== `Build the ${art.name} at ${bench}.`) fault(`${who}: the bench's aside names another bench than ${bench}: ${last.aside}`);
                if (pupil && !last.text.includes(masterWho(mentor))) fault(`${who}: the device is not sent to ${masterWho(mentor)}'s bench: ${last.text}`);
              } else {
                const keyed = keysFull ? /Put it on a key on the Character page \(Esc\)\./ : /Press [1-6] to use it\./;
                if (!last.aside.startsWith(`You have learned ${art.name}.`) || !keyed.test(last.aside)) fault(`${who}: the aside on learning (${keysFull ? 'all keys full' : 'a key free'}): ${last.aside}`);
                if ((art.id === 'rising') !== /Falling Cut/.test(last.aside)) fault(`${who}: the Falling Cut told ${art.id === 'rising' ? 'not ' : ''}with it: ${last.aside}`);
                if (!TARGETS[master]?.test(last.text)) fault(`${who}: tried on nothing of his place: ${last.text}`);
              }
              // the first spell (Dame Idonea's alone): the wand, X, the Spark, and the bare hand — any spell, softer
              // and sooner ready again, its two shares in words — said before it is his, and the same to a Squire,
              // a Knight and a Lord (no rank brings it: `firstSpells` gathers what each heard)
              if (art.path === 'wizard' && art.slot === 1) {
                const told = all.join(' / ');
                if (!/wand/.test(told) || !/\bX\b/.test(told) || !/\bF\b/.test(told) || !/full strength/.test(told)) fault(`${who}: a ${rank}'s first spell does not tell the wand, X, F and the spellcaster's full strength: ${told}`);
                if (!handsRule(told)) fault(`${who}: a ${rank}'s first spell does not tell the bare hand's rule (every spell, ${shareOf(CONFIG.paths.hands.power)} as hard, in ${shareOf(CONFIG.paths.hands.cooldown)} of the time): ${told}`);
                if (last.calls !== 1 || r.heard.findIndex((h) => /\bbare hand\b/.test(h.text)) >= r.heard.length - 1) fault(`${who}: the bare hand is not told before the spell is his: ${told}`);
                firstSpells.add(told.replaceAll(NAME, '').replaceAll(masterWho(mentor), ''));
              } else if (/\bwand\b|\bbare hand\b/.test(all.filter((x) => !art.lesson.includes(x)).join(' / '))) {
                fault(`${who}: the wand or the bare hand told again, with a spell that is not his first: ${all.join(' / ')}`);
              }
            }
          }
        }
      }
      // left under every line: nothing his before the last line, and his under it
      for (const shown of master === 'gervase' && !pupil ? [false, true] : [false]) {
        const w0 = world(master, { mentor, stats: stats(lv), learned: before, shown, rank: 'Squire' });
        const whole = await walk((t) => T.lesson(t, w0, art), w0, { where: `${master} teaches ${art.name}` });
        for (let at = 0; at < whole.heard.length; at++) {
          const w = world(master, { mentor, stats: stats(lv), learned: before, shown, rank: 'Squire' });
          await walk((t) => T.lesson(t, w, art), w, { where: `${master} teaches ${art.name}, left`, leaveAt: (i) => i === at });
          const done = w.log.length > 0;
          if (done !== (at === whole.heard.length - 1)) fault(`${master} teaching ${art.name} (${mentor}'s squire), left under line ${at} of ${whole.heard.length}: the art ${done ? 'was' : 'was not'} kept`);
        }
      }
    }
  }
  // a first spell's words do not turn on his rank (nor on whose squire he is, his key aside)
  if (firstSpells.size !== 1) fault(`a first spell is taught in ${firstSpells.size} ways: the bare hand's rule should be the same at every rank — ${[...firstSpells].join(' ‖ ')}`);
  console.log(`every lesson: ${lessons} taught (${P.allNumbered().length} arts — ${P.PATH_ORDER.map((id) => P.artsOf(id).length).join(', ')} a kind —, each by its own master, to his own squire and to the other ${P.inWords(MASTER_ORDER.length - 1)}'s × names, keys, ranks, the way in), the art his exactly as the last line begins; ${refused} times refused by a master of another kind`);
}

// ---------- his mentor's visit, over many states of all the kinds ----------
{
  let visits = 0;
  for (const master of MASTER_ORDER) {
    for (let k = 0; k < 600; k++) {
      // a state of the save that could be: each virtue at a level, each kind learned in its order up to it
      const lv = VIRTUES.map(() => pickOf([1, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 17, 18, 25]));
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
      const shown = master === 'gervase' && rnd() < 0.6; // (drawn for Master Gervase alone, as ever: the same walk)
      const militiaOn = rnd() < 0.3;
      const owed = rnd() < 0.2;
      const raised = [];
      const w = world(master, {
        mentor: master,
        stats: st,
        learned,
        building,
        shown,
        rank: owed ? 'King' : pickOf(RANKS),
        keysFull: rnd() < 0.3,
        hour: pickOf([9, 13, 22, 3]),
        wounded: rnd() < 0.3,
        // (a crown owed is asked first, by ceremonyAsk: put off, the visit opens with his "What else?")
        coronation: owed ? owedCrown() : null,
        opening: owed && rnd() < 0.7 ? T.afterCrown(master) : null,
        name: pickOf([NAME, '']),
        work: () => someWork(rnd() < 0.5),
        militia: militiaOn ? { offered: true, raise: () => (raised.push(1), { lines: ['Then I will have the horn blown. 4 of them will stand with you — the ones who know you best.', 'They are farmers with bills and old spears. But they will come when it matters.'], aside: 'The Brackenley militia is raised.' }) } : null,
      });
      const kindOf = CONFIG.masters[master].path;
      const ready0 = P.teachable(levels, learned, building, kindOf);
      const r = await walk((t) => T.visit(t, w), w, { where: `${master}'s visit`, secret: mentorSecret(master, shown) });
      visits += 1;
      const menu0 = r.heard[0]?.replies ?? [];
      const teach0 = menu0.find((x) => x.startsWith('Teach me ')) ?? null;
      if ((teach0 ?? null) !== (ready0.length ? `Teach me ${ready0[0].name}` : null)) fault(`${master}: the first menu offers “${teach0}”, not his own kind's next (${ready0[0]?.name ?? 'none ready'})`);
      // what he was offered to learn: one art at a time, of THIS master's kind, never a device while one waits
      for (const h of r.heard) {
        for (const x of (h.replies ?? []).filter((y) => y.startsWith('Teach me '))) {
          const a = P.ARTS.find((q) => x === `Teach me ${q.name}`);
          if (!a) fault(`${master}: an art offered that is no art: ${x}`);
          else if (a.path !== kindOf) fault(`${master}: offers ${a.name}, an art of another kind`);
          else if (building && P.builtAtBench(a)) fault(`${master}: a device (${a.name}) offered while the ${P.artById(building).name} waits at the bench`);
        }
        if ((h.replies ?? []).filter((y) => y.startsWith('Teach me ')).length > 1) fault(`${master}: more than one art offered at once: ${h.replies.join(' | ')}`);
        if (h.replies && h.replies.includes('Raise the militia') && !militiaOn) fault(`${master}: the militia offered when it is not`);
      }
      for (const c of w.log) if ((c[0] === 'teach' || c[0] === 'build') && P.artById(c[1])?.path !== kindOf) fault(`${master}: taught ${c[1]}, an art of another kind`);
      if (raised.length > 1) fault(`${master}: the militia raised twice in one visit`);
      if (master === 'gervase' && !shown && !menu0.includes('Show me the way in')) fault(`gervase: a squire not shown the way in is not offered it: ${r.heard[0]?.text}`);
      if ((master !== 'gervase' || shown) && r.heard.some((h) => h.replies?.includes('Show me the way in'))) fault(`${master} offers to show the way in to a man who ${master === 'gervase' ? 'knows it' : 'is not his to show'}`);
      if (w.opening && r.heard[0]?.text !== w.opening) fault(`${master}: the visit does not begin with its opening: ${r.heard[0]?.text}`);
      // "Show me the way in": asked for before its line, once, and the talk ends there (the glue stages it)
      const shows = w.log.filter((c) => c[0] === 'show').length;
      if (shows > 1 || (shows && (r.out !== 'show' || r.heard.at(-1).calls !== w.log.length || r.heard.at(-1).text !== 'Come. I’ll show you how to get in.'))) fault(`gervase: the way in shown ${shows} times, or not as its line begins, or the visit goes on after it`);
      // after a lesson the visit goes on: the menu comes back — it never ends on the lesson's last line
      // (no visit here is left with Esc, so the line after it is always there to be heard)
      const taughtAt = r.heard.findIndex((h, i) => i > 0 && h.calls > r.heard[i - 1].calls && w.log[h.calls - 1]?.[0] !== 'show');
      if (taughtAt >= 0 && !r.heard[taughtAt + 1]?.replies) fault(`${master}: the visit does not go on after a lesson: ${r.heard[taughtAt + 1]?.text ?? '(it ends there)'}`);
    }
    // "What comes next?": a line a kind not yet in reach, its numbers its own
    for (let k = 0; k < 200; k++) {
      const lv = VIRTUES.map(() => pickOf([1, 2, 4, 6, 7, 8, 11, 14, 17, 18, 25]));
      const st = stats(lv);
      const levels = P.levelsOf(st);
      const learned = {};
      for (const id of P.PATH_ORDER) {
        const can = P.artsOf(id).filter((q) => q.level <= levels[P.PATHS[id].virtue]);
        for (const a of can.slice(0, Math.floor(rnd() * (can.length + 1)))) learned[a.id] = 'x'; // (none of them, some, or all: twelve for a wizard)
      }
      const next = P.nextOf('artificer', learned);
      const building = next && next.level <= levels.int && rnd() < 0.3 ? next.id : null;
      const shown = master === 'gervase';
      // his own squire, and (the same state) another master's — the device at the bench is his mentor's to speak of
      for (const mentor of [master, pickOf(others(master))]) {
        const pupil = mentor !== master;
        const kindOf = CONFIG.masters[master].path;
        const w = world(master, { mentor, stats: st, learned, building, shown: shown && !pupil });
        const r = await walk((t) => T.comesNext(t, w), w, { where: `${master}: what comes next${pupil ? ` (${mentor}'s squire)` : ''}`, secret: pupil ? secretOf(master) : mentorSecret(master, shown) });
        const told = say(r.heard);
        const up = P.upcoming(levels, learned, kindOf);
        for (const u of up) {
          if (!told.includes(`${u.art.name}, at ${S.STAT_NAMES[u.virtue]} ${u.level}. Yours is ${levels[u.virtue]}:`)) fault(`${master}: what comes next leaves out ${u.art.name}: ${told}`);
        }
        // another kind's next, not yet in reach, is its own master's to tell
        for (const u of P.upcoming(levels, learned)) if (u.path !== kindOf && told.includes(`${u.art.name}, at `)) fault(`${master}: what comes next tells ${u.art.name}, another kind's: ${told}`);
        const ready = P.teachable(levels, learned, building, kindOf);
        for (const a of ready) if (!told.includes(a.name)) fault(`${master}: what comes next leaves out ${a.name}, ready now: ${told}`);
        // each other master's art ready for him now, in a line of its own that names that master
        const elsewhere = P.teachable(levels, learned, building).filter((a) => a.path !== kindOf);
        for (const a of elsewhere) if (!told.includes(T.elseLine(a))) fault(`${master}: what comes next does not send him to ${masterWho(MASTER_ORDER.find((m) => CONFIG.masters[m].path === a.path))} for ${a.name}: ${told}`);
        const waits = building && (!pupil || P.artById(building).path === kindOf);
        if (waits && !told.includes(P.artById(building).name)) fault(`${master}: what comes next forgets the ${P.artById(building).name} waiting at the bench: ${told}`);
        if (building && pupil && P.artById(building).path === kindOf && !told.includes(masterWho(mentor))) fault(`${master}: the ${P.artById(building).name} is not sent to ${masterWho(mentor)}'s bench: ${told}`);
        if (!waits && !ready.length && !up.length && r.heard.length !== 1 + elsewhere.length) fault(`${master}: nothing left of his kind is not said in a line: ${told}`);
        if (w.log.length) fault(`${master}: what comes next did something: ${JSON.stringify(w.log)}`);
      }
    }
  }
  console.log(`his mentor's visit: ${visits} visits over the ${P.inWords(KINDS)} kinds' learned arts, levels, a device waiting, the militia, the work, a crown owed, the hour, a wound and the way in`);
}

// ---------- another master's squire ----------
{
  let n = 0;
  for (const master of MASTER_ORDER)
    for (const mentor of others(master))
      for (const met of [true, false])
        for (const name of [NAME, ''])
          for (const owed of [false, true])
            for (const wounded of [false, true])
              for (let i = 0; i < 6; i++) {
                // half of them ready for his kind's next art, half with it learned already (the next out of reach)
                const kindOf = CONFIG.masters[master].path;
                const learned = i % 2 ? Object.fromEntries(P.artsOf(kindOf).filter((a) => a.level <= 3).map((a) => [a.id, 'x'])) : {};
                const w = world(master, { mentor, met, name, wounded, learned, rank: owed ? 'King' : 'Knight', coronation: owed ? owedCrown() : null, shown: false });
                const ready = P.teachable(P.levelsOf(w.stats), learned, null, kindOf);
                let picks = 0;
                const pick = (text, replies) => (++picks > 5 ? replies.length - 1 : Math.floor(rnd() * replies.length)); // (Goodbye is last)
                const r = await walk((t) => T.pupilOf(t, w), w, { where: `${master} to ${masterWho(mentor)}'s squire`, pick, secret: secretOf(master) });
                n += 1;
                const told = say(r.heard);
                if (!told.includes(w.voice.anySquire({ m: { who: masterWho(mentor) } }))) fault(`${master} does not say he teaches his kind to any squire: ${told}`);
                if (!told.includes(masterWho(mentor))) fault(`${master} does not say whose squire he is: ${told}`);
                if (!told.includes(T.homeOf(mentor))) fault(`${master} does not say where ${masterWho(mentor)} is: ${told}`);
                if (!told.includes(w.voice.placeLine({}))) fault(`${master} says no word of his own place to another's squire: ${told}`);
                if (r.heard.at(-1)?.text !== w.voice.parting({ wounded })) fault(`${master} does not say goodbye to another's squire: ${told}`);
                if (met === told.includes(masterWho(master))) fault(`${master}, ${met ? 'met before, says who he is again' : 'not met, does not say who he is'} to another's squire: ${told}`);
                if (owed !== /\bcrown (?:waiting for|waits for|for) you\b/i.test(told)) fault(`${master}: a King ${owed ? 'owed a crown is not told who will set it on his head' : 'owed none is told of a crown'}: ${told}`);
                // taught his kind, and nothing more: no work, no militia, no showing, nothing chosen
                for (const c of w.log) {
                  if (c[0] !== 'teach' && c[0] !== 'build') fault(`${master} did something for another master's squire: ${JSON.stringify(c)}`);
                  else if (P.artById(c[1])?.path !== kindOf) fault(`${master} taught another master's squire ${c[1]}, not his kind`);
                }
                for (const h of r.heard) {
                  if (!h.replies) continue;
                  for (const x of ['Is there work for me?', 'Raise the militia', 'Show me the way in']) if (h.replies.includes(x)) fault(`${master} offers another master's squire “${x}”`);
                  for (const x of h.replies.filter((y) => y.startsWith('Teach me '))) if (!P.artsOf(kindOf).some((a) => x === `Teach me ${a.name}`)) fault(`${master} offers another master's squire ${x}, not his kind`);
                  if (h === r.heard.find((q) => q.replies) && h.replies.includes(`Teach me ${ready[0]?.name}`) !== !!ready.length) fault(`${master}: his kind's next ${ready.length ? 'not offered' : 'offered'} to another master's squire: ${h.replies.join(' | ')}`);
                }
              }
  console.log(`another master's squire: ${n} talks (each master, each other mentor, met or not, a crown owed or not), taught his kind and given nothing more`);
}

// ---------- the Coronation's asking, and its call-outs ----------
for (const master of MASTER_ORDER) {
  for (const first of [true, false])
    for (const name of [NAME, ''])
      for (const shown of master === 'gervase' ? [false, true] : [false])
        for (let i = 0; i < 6; i++) {
          const w = world(master, { mentor: master, name, met: !first, rank: 'King', shown });
          const r = await walk((t) => T.ceremonyAsk(t, w, first), w, { where: `${master} asks a King`, secret: mentorSecret(master, shown) });
          if (typeof r.out !== 'boolean' && !r.left) fault(`${master}: the asking answers ${r.out}`);
          const told = say(r.heard);
          if (!told.includes(`${CONFIG.ranks.find((q) => q.title === 'King').totalLevels} levels of virtue`)) fault(`${master}: the asking does not count the King's levels: ${told}`);
          if (first !== told.includes(masterWho(master))) fault(`${master}: the asking ${first ? 'does not say' : 'says again'} who he is: ${told}`);
          if (r.out === false && !r.heard.at(-1).text) fault(`${master}: a crown put off is not answered`);
          if (w.log.length) fault(`${master}: the asking did something: ${JSON.stringify(w.log)}`);
        }
  for (const name of [NAME, '']) {
    const c = T.ceremonyWords(master, name);
    for (const [k, line] of [['caption', c.caption], ['kneel', c.kneel], ['over', c.over[0]], ['over', c.over[1]], ['rise', c.rise]]) weigh(line, `${master}'s ceremony (${k})`);
    if (c.over.length !== 2) fault(`${master}: ${c.over.length} lines over him at the ceremony (two wanted)`);
    if (!/Kneel/.test(c.kneel)) fault(`${master}: the ceremony's first call is not to kneel: ${c.kneel}`);
    if (!c.caption.includes(CONFIG.realm.village)) fault(`${master}: the ceremony's caption names no village: ${c.caption}`);
    if (!c.rise.endsWith(`— rise, King${name ? ` ${name}` : ''} of ${CONFIG.realm.kingdom}.`)) fault(`${master}: the rise is “${c.rise}”`);
    // (the whole village hears it, his squire or not)
    if (secretOf(master).test([c.caption, c.kneel, ...c.over, c.rise].join(' / '))) fault(`${master}: the ceremony speaks of the workshop`);
  }
}

// ---------- the stone's first showing (Master Gervase's alone: the glue stages it, ascent.js showTheStone) ----------
{
  const lines = T.VOICES.gervase.showing ?? {};
  for (const k of ['knock', 'opens', 'below']) weigh(lines[k], `gervase's showing (${k})`);
  // (the brief's own words, as the stone begins to open)
  if (lines.opens !== 'Three knocks. It knows a hand.') fault(`gervase's showing: the stone opens to “${lines.opens}”`);
  for (const master of MASTER_ORDER) if (master !== 'gervase' && T.VOICES[master].showing) fault(`${master} has a showing: only Master Gervase has a stone to show`);
  console.log(`the stone's showing: ${Object.keys(lines).length} lines of Master Gervase's, weighed`);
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
                await walk((t) => T.work(t, w), w, { where: `${master} gives the work (a ${rank}, Wisdom ${wis}, ${known} known)`, pick: () => i, secret: secretOf(master) });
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
  for (const payer of ['The reeve pays the wolf bounty', 'The village pays its thanks', `The carters of ${CONFIG.realm.city} pay their thanks`])
    for (const pay of [CONFIG.arc.wolves.pay, CONFIG.arc.boar.pay, CONFIG.arc.bandits.pay])
      for (const who of [...MASTER_ORDER.map(masterWho), '']) weigh(bountyLine(payer, pay, who), 'the bounty toast', TOAST);
  if (!bountyLine('x', 1, 'Lady Basilia').includes('Lady Basilia will want to hear of it.')) fault('the bounty toast does not name the mentor');
  console.log(`the work: arc.js's real words said by ${P.inWords(MASTER_ORDER.length)} masters over ${states} states of the save`);
}

// ---------- the narrator ----------
{
  const toast = (s, where) => weigh(s, where, TOAST);
  toast(T.became(), 'became');
  toast(T.owes(), 'owes');
  toast(T.crownWaits(null), 'crownWaits, no mentor');
  toast(T.noFocus(null), 'noFocus, no mentor');
  // the wand is handed by the master who teaches the spells, mentor or not
  for (const m of [null, ...MASTER_ORDER]) if (!T.noFocus(m).includes(masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === 'wizard')))) fault(`noFocus (${m}) does not name the master who hands the wand: ${T.noFocus(m)}`);
  for (const s of [T.became(), T.owes(), T.crownWaits(null), T.risen('Knight', {}), T.risen('Lord', {})]) {
    if (SECRET.test(s)) fault(`the narrator speaks of the workshop: ${s}`);
    if (!/mentor/.test(s)) fault(`the narrator, to a man with no mentor, does not say he has none: ${s}`);
    // …and counts the masters he may choose among (MASTER_ORDER's, in words)
    if (!new RegExp(`\\b${P.inWords(MASTER_ORDER.length)} masters\\b`, 'i').test(s)) fault(`the narrator, to a man with no mentor, does not count the ${P.inWords(MASTER_ORDER.length)} masters: ${s}`);
  }
  const numbered = P.allNumbered();
  for (const m of MASTER_ORDER) {
    toast(T.crownWaits(m), `crownWaits ${m}`);
    toast(T.noFocus(m), `noFocus ${m}`);
    weigh(T.afterCrown(m), `afterCrown ${m}`);
    weigh(T.promptOf(m, true), 'a prompt', 40);
    weigh(T.promptOf(m, false), 'a prompt', 40);
    if (T.promptOf(m, false).includes(masterWho(m))) fault(`${m}: named in the prompt before they have met`);
    if (SECRET.test(T.homeOf(m)) || SECRET.test(T.promptOf(m, false)) || SECRET.test(T.crownWaits(m)) || SECRET.test(T.placeOf(m))) fault(`${m}: where he is, told with the workshop`);
    if (PLACE.test(T.benchOf('gervase', false))) fault(`gervase: his bench, to a squire not shown the way, names the workshop: ${T.benchOf('gervase', false)}`);
    for (const art of numbered) {
      for (let i = 0; i < 4; i++) weigh(T.praise(art, m, i / 4 + 0.01), `praise ${m}`);
      if (P.builtAtBench(art)) for (const shown of [false, true]) toast(T.toBuild(art, m, shown), `toBuild ${m}`);
    }
    for (const rank of ['Knight', 'Lord'])
      for (const title of P.PATH_ORDER) for (const knowsSpell of [false, true]) toast(T.risen(rank, { mentor: m, title, knowsSpell }), `risen ${rank}`);
  }
  for (const rank of ['Knight', 'Lord']) toast(T.risen(rank, {}), `risen ${rank}, no mentor`);
  // a new art, each from its own kind's master (One Kind Each): one, and the longest a load could name at once — one a kind
  const teacherOf = (art) => masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === art.path));
  for (const art of numbered) {
    toast(T.hasLesson(art), 'hasLesson');
    toast(T.canTeach(art), 'canTeach');
    if (!T.hasLesson(art).includes(teacherOf(art)) || !T.canTeach(art).includes(teacherOf(art))) fault(`${art.name}'s new-art lines do not name ${teacherOf(art)}, its master: ${T.hasLesson(art)} / ${T.canTeach(art)}`);
    if (SECRET.test(T.canTeach(art))) fault(`canTeach names the workshop: ${T.canTeach(art)}`);
  }
  const longestOf = P.PATH_ORDER.map((id) => P.artsOf(id).reduce((a, b) => (b.name.length > a.name.length ? b : a)));
  if (longestOf.length !== MASTER_ORDER.length) fault(`${longestOf.length} kinds' longest arts for ${MASTER_ORDER.length} masters`);
  // three, four and all five at once: the masters named, every one (the Character page names the arts)
  for (let n = 3; n <= longestOf.length; n++)
    for (let from = 0; from + n <= longestOf.length; from++) {
      const some = longestOf.slice(from, from + n);
      toast(T.hasLesson(some), `hasLesson, ${n} at once`);
      for (const a of some) if (!T.hasLesson(some).includes(teacherOf(a))) fault(`hasLesson, ${n} at once: ${teacherOf(a)} not named: ${T.hasLesson(some)}`);
    }
  // two at once: each art beside its master — every pair of kinds, at their longest names
  for (let i = 0; i < longestOf.length; i++)
    for (let j = i + 1; j < longestOf.length; j++) {
      const two = [longestOf[i], longestOf[j]];
      toast(T.hasLesson(two), 'hasLesson, two');
      for (const a of two) if (!T.hasLesson(two).includes(`${a.name} from ${teacherOf(a)}`)) fault(`hasLesson, two: ${a.name} not set beside its master: ${T.hasLesson(two)}`);
    }
  for (const id of P.PATH_ORDER) toast(T.titleChanged(id), 'titleChanged');
  for (const f of P.FOCUS_ORDER) toast(T.focusLine(f), 'focusLine');
  for (const art of numbered) {
    for (const key of [1, 6, null]) {
      weigh(T.learnedLine(art, key), 'learnedLine');
      weigh(T.builtLine(art, key), 'builtLine');
    }
    for (const now of [1, art.level - 1]) if (now >= 1 && now < art.level) weigh(T.upLine({ art, virtue: P.PATHS[art.path].virtue, level: art.level }, now), 'upLine');
  }
  // a rank brings a wizard's bare hand nothing: it casts every spell from his first day (CONFIG.paths.hands),
  // so the narrator, as he rises, says nothing of it — whether or not he knows a spell
  for (const rank of ['Knight', 'Lord'])
    for (const m of MASTER_ORDER)
      for (const title of P.PATH_ORDER) {
        const [knows, not] = [true, false].map((knowsSpell) => T.risen(rank, { mentor: m, title, knowsSpell }));
        if (/\bhands?\b|spell/i.test(knows) || knows !== not) fault(`risen: a ${rank} who knows a spell is told of his bare hand, as if the rank brought it: ${knows}`);
        if (!knows.includes(masterWho(m)) || !knows.includes(`${P.PATHS[title].name.toLowerCase()}’s outfit`)) fault(`risen: a ${rank} is not told of his title's outfit and his mentor's work: ${knows}`);
      }
  // X before any spell is known: the wand comes with the first — and nothing says a spell cannot be cast without one
  for (const m of [null, ...MASTER_ORDER]) if (!/first spell/.test(T.noFocus(m))) fault(`noFocus (${m}) does not say the wand comes with his first spell: ${T.noFocus(m)}`);
}

// ---------- the numbers in their words are read from what holds them ----------
// Re-tuned in a node of its own, before anything loads: a wizard's bare hand (CONFIG.paths.hands → half the
// power, four tenths of the wait), Dame Idonea's name (→ Ysolde), the kingdom (→ Elmere), the King's
// levels (→ one more) — and, as a loader hands paths.js over, the Snare one more trap, the Tempest one more
// ring, the Ward a second more, the Starfall one more star. The words must follow every one.
{
  const was = bad.size;
  const HANDS = { power: 0.5, cooldown: 0.4 }; // a bare hand re-tuned: not the shipped shares, nor each other's
  async function load(url, context, next) {
    const out = await next(url, context);
    if (!url.endsWith('/src/state/paths.js')) return out;
    const text = typeof out.source === 'string' ? out.source : new TextDecoder().decode(out.source);
    const source = text
      .replace(/(kind: 'trap',[^}]*\bmax: )(\d+)/, (all, head, n) => head + (Number(n) + 1))
      .replace(/(id: 'tempest',[^]*?does: \[\r?\n)([^\n]*kind: 'burst'[^\n]*\n)/, '$1$2$2')
      .replace(/(kind: 'ward', dur: )(\d+)/, (all, head, n) => head + (Number(n) + 1))
      .replace(/(kind: 'rain',[^}]*\bcount: )(\d+)/, (all, head, n) => head + (Number(n) + 1));
    return { ...out, source };
  }
  const src = (path) => JSON.stringify(new URL(`../../src/${path}`, import.meta.url).href);
  // what each master says that holds a number or a name: a first spell to a Squire and to a Lord, the
  // asking of a King he has not met, the rise, and a peasant's first talk (the same code, out here and there)
  async function hear(T, P, CONFIG) {
    const heard = [];
    const t = { say: async (who, text, o = {}) => (heard.push(text), o.replies ? 0 : undefined), pause: async () => {} };
    const st = Object.fromEntries(Object.values(P.PATHS).map((kind) => [kind.virtue, { level: 3, xp: 0 }]));
    const out = {};
    for (const id of Object.keys(CONFIG.masters)) {
      for (const rank of ['Squire', 'Lord']) {
        heard.length = 0;
        const w = { ...T.contextWords(id, id), met: true, name: 'Wat', rank, stats: st, levels: P.levelsOf(st), learned: {}, building: null, hour: 13, teachable: () => [], upcoming: () => [], teach: () => ({ key: 1 }), atBench: () => false, build() {}, shown: true };
        // (a master of another kind refuses it, with nothing said: one who begins it may break part-way — told, not thrown)
        await T.lesson(t, w, P.artById('firebolt')).catch((e) => heard.push(`(the lesson broke: ${e.message})`));
        out[id + rank] = heard.join(' / ');
      }
      heard.length = 0;
      await T.ceremonyAsk(t, { ...T.contextWords(id, id), met: false, name: 'Wat', rank: 'King', stats: st }, true);
      out[id + 'crown'] = heard.join(' / ');
      out[id + 'rise'] = T.ceremonyWords(id, 'Wat').rise;
      heard.length = 0;
      await T.peasant(t, { ...T.contextWords(id), met: false, name: 'Wat', rank: 'Peasant', stats: st, levelsToSquire: 3 });
      out[id + 'peasant'] = heard.join(' / ');
    }
    return { out, snare: P.artById('snare'), tempest: P.artById('tempest'), ward: P.artById('ward'), starfall: P.artById('starfall') };
  }
  const child = `
    import { register } from 'node:module';
    register('data:text/javascript,' + encodeURIComponent(${JSON.stringify(`export ${load}`)}));
    await import(${JSON.stringify(new URL('./ascent-dom.mjs', import.meta.url).href)});
    const { CONFIG } = await import(${src('state/config.js')});
    CONFIG.paths.hands = ${JSON.stringify(HANDS)};
    CONFIG.masters.idonea.name = 'Ysolde';
    CONFIG.realm.kingdom = 'Elmere';
    CONFIG.ranks.find((r) => r.title === 'King').totalLevels += 1;
    const T = await import(${src('ascent/mentorTalk.js')});
    const P = await import(${src('state/paths.js')});
    ${hear.toString()}
    console.log(JSON.stringify(await hear(T, P, CONFIG)));`;
  const follows = (how, got, { hands, idonea, kingdom, kingAt }) => {
    const { out, snare, tempest, ward, starfall } = got;
    const max = snare.does.find((piece) => piece.kind === 'trap').max;
    const rings = tempest.does.filter((piece) => piece.kind === 'burst').length;
    const dur = ward.does.find((piece) => piece.kind === 'ward').dur;
    const count = starfall.does.find((piece) => piece.kind === 'rain').count;
    for (const id of MASTER_ORDER) {
      // (the first spell is Dame Idonea's to teach alone: the other four say nothing of it)
      if (id !== 'idonea') {
        if (out[id + 'Squire'] || out[id + 'Lord']) fault(`${how}: ${id} teaches the first spell, not his kind: ${out[id + 'Squire']}`);
      } else {
        // a bare hand's two shares, as the config holds them — and the same to a Squire and a Lord
        if (!handsRule(out[id + 'Squire'], hands)) fault(`${how}, a bare hand at ${hands.power} of a spell's power and ${hands.cooldown} of its wait: ${id}'s first spell says “${out[id + 'Squire']}” (${shareOf(hands.power)} as hard, in ${shareOf(hands.cooldown)} of the time wanted)`);
        if (out[id + 'Lord'] !== out[id + 'Squire']) fault(`${how}: ${id}'s first spell is told one way to a Squire and another to a Lord: “${out[id + 'Squire']}” ‖ “${out[id + 'Lord']}”`);
      }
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
  // as shipped: the same, heard in this node
  const kingAt = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
  const shipped = follows('as shipped', await hear(T, P, CONFIG), { hands: CONFIG.paths.hands, idonea: CONFIG.masters.idonea.name, kingdom: CONFIG.realm.kingdom, kingAt });
  if (shareOf(HANDS.power) === shareOf(CONFIG.paths.hands.power) || shareOf(HANDS.cooldown) === shareOf(CONFIG.paths.hands.cooldown)) fault('the bare hand is not re-tuned for the check: its shares are the shipped ones');
  let retuned = null;
  try {
    retuned = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', child], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 24 }));
  } catch (e) {
    fault(`re-tuned, the words would not load in a node of their own: ${String(e.stderr ?? e.message).split('\n').slice(0, 6).join(' | ')}`);
  }
  if (retuned) {
    const moved = follows('re-tuned', retuned, { hands: HANDS, idonea: 'Ysolde', kingdom: 'Elmere', kingAt: kingAt + 1 });
    for (const k of ['max', 'rings', 'dur', 'count']) if (moved[k] !== shipped[k] + 1) fault(`the rows were not re-tuned for the check: ${k} ${shipped[k]} → ${moved[k]}`);
  }
  if (bad.size === was) console.log(`the numbers follow what holds them: a bare hand's ${shareOf(CONFIG.paths.hands.power)} of a spell's power and ${shareOf(CONFIG.paths.hands.cooldown)} of its wait (re-tuned, ${shareOf(HANDS.power)} and ${shareOf(HANDS.cooldown)}), a master's name, the kingdom, the King's ${kingAt} levels, the Snare's ${P.inWords(shipped.max)} traps, the Tempest's ${P.inWords(shipped.rings)} rings, the Ward's ${P.inWords(shipped.dur)} seconds and the Starfall's ${P.inWords(shipped.count)} stars (re-tuned, one more each)`);
}

console.log(`walked ${walked} ways through the ${P.inWords(MASTER_ORDER.length)} masters' talk: ${lines.size} different lines, the longest ${longest.length} letters`);
console.log(`  “${longest}”`);
if (bad.size) tell();
console.log(`all good: every line within ${BOX} letters, every reply within 60, no holes, the rules the words keep kept`);
