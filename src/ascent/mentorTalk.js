// What the five masters say (The Four Masters, 2026-12-07; five since The Five Virtues, 2026-12-14): the
// scripts for the speech box (src/ui/talk.js), as the folk's are — each takes `t` (say / pause) and `w`,
// what the words want of the world (below) — and the narrator's lines about them (toasts). Each master
// speaks in a voice of his own (src/ascent/voices/<id>.js: Sir Warin, the swordsman's master; Dame Idonea,
// the wizard's — spells and the old sorcery, one kind now; Master Gervase, the artificer's; Lady Basilia,
// the dragic's — dark magic; Elder Oswin, the meric's); this file puts their parts in order and says what
// is the same whoever speaks: the numbers, the keys, the asides, and the line of war.
//
//   peasant(t, w)        a man not yet a Squire: who this master is, what a mentor is, how far off Squire
//   offer(t, w)          a Squire (or more) with no mentor: who this master is and his place, then what a
//                        mentor is and THE WARNING before any yes; "Are you sure?"; w.choose(); his first
//                        lesson (the first art of this master's own kind); and, for Master Gervase only,
//                        w.show() and "Come. I'll show you how to get in." → the title w.choose() gave, or
//                        null (he did not choose)
//   lesson(t, w, art)    one art of this master's OWN kind taught (One Kind Each: a master teaches his own
//                        kind and no other — an art of another kind is refused, null, and nothing said):
//                        his frame for it, the art's own lines (paths.js), then the art his (w.teach) or set
//                        to wait at his MENTOR's bench (w.build) AS THE LAST LINE BEGINS — code after an
//                        awaited line does not run if the talk is left there → the art, or null
//   visit(t, w)          his mentor: Teach me <the art> · What comes next? · Is there work for me? · Raise
//                        the militia · How do the arts grow? · Goodbye (and, for a squire of Master
//                        Gervase's not yet shown the way in, Show me the way in) — after a lesson the visit
//                        goes on → 'show' when w.show() was called, else null
//   comesNext(t, w)      what this master's kind has next for him (ready now, or the level it waits for, or
//                        all learned), then a short line for each other master with an art ready for him
//   work(t, w)           the Ascension's work (src/ascent/arc.js work()), said in this master's voice
//                        → 'leave' when the work taken sends him off, else null
//   pupilOf(t, w)        a master who is not his mentor: a greeting, whose squire he is and where that
//                        master is, that he teaches his own kind to any squire, then Teach me <the art> ·
//                        What comes next? · How do the arts grow? · Goodbye — no work, no militia, no crown:
//                        those are his mentor's → null
//   ceremonyAsk(t, w, first)   his mentor asks whether he is ready to be crowned → true: hold it now
//   ceremonyWords(id, name)    what his mentor says over him at the Coronation (coronation.js's beats)
//   and for the narrator: became, owes, hasLesson, toBuild, praise, focusLine, titleChanged, risen,
//   crownWaits, canTeach, noFocus, learnedLine, builtLine; and the masters' names and places: whoOf,
//   placeOf, homeOf, benchOf, promptOf, afterCrown, contextWords (the word fields of `w`, for the glue);
//   and shareWords / handsWords: a wizard's bare hand (CONFIG.paths.hands) as a master says it.
//
// Plain modern American English; a line within 118 letters whatever the name (20 letters at most) —
// scripts/bench/masters.node.mjs walks every script of every master over every state that changes a
// line, and fails one over. A master pays nothing and sells nothing: he teaches. The work pays coins
// (arc.js says so). Nothing of the workshop under Master Gervase's glade is ever said to a man he has
// not shown the stone (`w.shown`).
//
// w = {                              (built by the glue, src/ascent/ascent.js — DESIGN §8)
//   master      this master's id ('warin' | 'idonea' | 'gervase' | 'basilia' | 'oswin')
//   who         'Sir Warin' (masterWho)        · voice: his voice table (VOICES[master]; read if given)
//   place       'the training yard' (his place, VOICES[master].place — the scripts' own lines name it)
//   mentor      the man's mentor's id, or null · mentorWho: 'Dame Idonea' or null
//   mentorPlace as another speaks of it: 'her stone house, in the wood west of the village' (VOICES[mentor].home)
//   met         he has talked with THIS master before
//   name        the man's name, or ''
//   rank        his rank · stats: { ath|int|wis|inf|mnd: { level, xp } } · levels: { ath, int, wis, inf, mnd }
//   levelsToSquire   virtue levels still to win before Squire (a peasant's talk)
//   title       his title's path id, or null (no mentor yet)
//   learned     { <art id>: date } · keys: the six (art id | null) · firstEmptyKey: 1..6 | null
//               (keys and firstEmptyKey are read by no script: the key an art lands on is teach()'s answer)
//   building    a device taught (by Master Gervase) and waiting at his mentor's bench (an art id), or null
//   canChoose   canChooseMentor() (read by no script: the glue chooses the script — offer when it is true)
//   choose()    → the title (a path id): this master becomes his mentor (state.js chooseMentor)
//   teachable() → [art]: what THIS master can teach him now — his own kind's next, or nothing (paths.js
//               teachable with `only` — live, read each time)
//   upcoming()  → [{ art, path, virtue, level }]: his own kind's next, not yet in reach (paths.js upcoming)
//   elsewhere() → [art]: what the OTHER four masters could teach him now, one each at most (live)
//   teach(art)  → { key: 1..6 | null } | false: the art learned (state.js learnArt) — null: all six keys full
//   atBench(art) → bool (paths.js builtAtBench) · build(art): set to wait at the bench (state.js setArtToBuild)
//   work(t)     → arc.js's work: { lines: [...], replies: [{ label, run }] } | null
//                 (arc.work({ militia: false }) when `militia` below is given, so it is not offered twice)
//   militia     { offered: bool, raise() → { lines: [...], aside? } } | null (arc.js raiseMilitiaTalk)
//   coronation  { owed: bool, hold() } | null — only `owed` is read: a crown owed is TOLD in the offer and to
//               another master's squire; the asking is ceremonyAsk (the glue asks it first, as v5 did, and
//               holds the ceremony after the box closes when it answers true)
//   hour        the hour of his day (0–24) · wounded: bool · opening: his first words when the talk has
//               already begun (a crown put off for another day: afterCrown(master) gives them), or null
//   show()      Master Gervase only: the stone's first showing, staged by the glue after the box closes
//   shown       ADDED by the WORDS builder: Master Gervase's squire has been shown the stone (state.js
//               stoneShown()); false or absent = not shown. Only Master Gervase reads it.
// }
//
// Each voice is a table of parts, each a line (a string), a list of lines, or a function of `f`, the
// facts of the moment (facts() below): f.name, f.friend / f.Friend (his name, or the master's word for
// him), f.Name, f.rank, f.squire, f.anRank, f.lv (the levels line), f.late, f.wounded, f.handPower and
// f.handWait (a wizard's bare hand: the share of a spell's strength it throws, and of its wait before it is
// ready again — "seven tenths", "six tenths": CONFIG.paths.hands, at every rank), f.finer (finer outfits
// still to come at his rank), f.kingAt, f.village, f.kingdom, f.shown, the title's f.title / f.Title /
// f.anTitle / f.V / f.level / f.tie / f.tieWords (f.tie, the virtues level with the title's, is filled only
// in the warning and in the outfit after the yes; and, in the warning, f.tieMine: the tie is decided by this
// master's own kind of fighting — over a tie the warning's `title` is TWO lines, the virtues that stand
// level and then the title: five virtues' names do not fit one line with it),
// and f.m — the man's mentor as another master speaks of him: { id, who, he, He, him, his, home }.
import { CONFIG, MASTER_ORDER, masterWho, masterOfPath, pathOfMaster } from '../state/config.js';
import { STAT_NAMES } from '../state/state.js';
import { PATHS, PATH_ORDER, FOCI, artById, artsOf, an, armorTier, levelsOf, titleOf, inWords } from '../state/paths.js';
import { VOICE as warin } from './voices/warin.js';
import { VOICE as idonea } from './voices/idonea.js';
import { VOICE as gervase } from './voices/gervase.js';
import { VOICE as basilia } from './voices/basilia.js';
import { VOICE as oswin } from './voices/oswin.js';

export const VOICES = { warin, idonea, gervase, basilia, oswin };
export const voiceOf = (id) => (Object.hasOwn(VOICES, id) ? VOICES[id] : null);

// The owner's word on what is to come (IDEAS.md): one day a squire rides with his master to war in
// other kingdoms. Every master says it in the same words, as the last of the warning.
export const WAR = 'One day there may be war beyond our borders, and a squire rides with his master.';
// what the narrator adds to the master's word on six arts at the ready
export const KEYS_ASIDE = 'Keys 1 to 6. Set them on the Character page (Esc).';
// the man's replies that are the same to every master
export const REPLY = {
  teach: 'What do you teach?',
  mentor: 'What is a mentor?',
  others: 'Where are the other masters?',
  want: 'Will you be my mentor?',
  sure: 'I am sure. Be my mentor.',
  again: 'Let me think again',
};

const SQUIRE = CONFIG.paths.minRank;
const KING_AT = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const virtueOf = (pathId) => STAT_NAMES[PATHS[pathId].virtue];
// "A", "A and B", "A, B and C"
const listOf = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
const levelsLine = (n) => (n === 1 ? 'One more virtue level and you are a Squire.' : `${n} more virtue levels and you are a Squire.`);
// how many masters take squires, as the narrator counts them: "five" (read from MASTER_ORDER, never typed)
const MASTERS = inWords(MASTER_ORDER.length);

// A share of one, as a master says it: "half", "seven tenths", "three quarters" — and a share that is no
// round tenth, "sixty-five parts in a hundred".
const SHARES = { 25: 'a quarter', 50: 'half', 75: 'three quarters' };
export function shareWords(x) {
  const h = Math.round(x * 100);
  if (SHARES[h]) return SHARES[h];
  if (h % 10 === 0) return h === 10 ? 'one tenth' : `${inWords(h / 10)} tenths`;
  return `${inWords(h)} parts in a hundred`;
}
// A wizard's bare hand (CONFIG.paths.hands: any spell, at any rank — softer, and sooner ready again), in
// words: the share of a spell's strength it throws, and the share of its wait before it is ready again.
// Read each time it is asked, so a re-tuned config is said as it stands.
export const handsWords = () => ({ power: shareWords(CONFIG.paths.hands.power), wait: shareWords(CONFIG.paths.hands.cooldown) });

// ---------- names and places, for the scripts and the glue ----------
export const whoOf = (w) => w.who || masterWho(w.master);
export const placeOf = (id) => voiceOf(id)?.place ?? '';
export const homeOf = (id) => voiceOf(id)?.home ?? '';
// his mentor's bench, as the narrator names it — "the work table in Dame Idonea's stone house"
// (Master Gervase's names his workshop only to a squire who has been shown the stone)
export const benchOf = (id, shown = false) => voiceOf(id)?.bench(shown) ?? '';
// the E prompt at a master: "talk with the knight" until they have met, then "talk with Sir Warin"
export const promptOf = (id, met) => `talk with ${met ? masterWho(id) : voiceOf(id).stranger}`;
// his first words in a visit whose crown he has just put off (`w.opening`): "What else?" in his own voice
export const afterCrown = (id) => voiceOf(id)?.whatElse() ?? 'What else?';
// The word fields of `w` (DESIGN §8), the same for every script: the glue spreads these into the rest.
export function contextWords(master, mentor = null) {
  return {
    master,
    who: masterWho(master),
    voice: voiceOf(master),
    place: placeOf(master),
    mentor: mentor ?? null,
    mentorWho: mentor ? masterWho(mentor) : null,
    mentorPlace: mentor ? homeOf(mentor) : null,
  };
}

// What this talk has done so far, kept beside `w` (the glue's `w` is built as the talk begins, and an
// art taught in it is not in its `learned` until the next talk): the arts taught, a device set to
// wait at the bench, the stone shown, the militia asked for.
const memo = new WeakMap();
function mem(w) {
  let m = memo.get(w);
  if (!m) memo.set(w, (m = { taught: new Set(), building: w.building ?? null, shown: !!w.shown, militia: false, heard: false }));
  return m;
}
const knows = (w, id) => !!w.learned?.[id] || mem(w).taught.has(id);

// a title, as the words say it: the path, its name, its virtue and that virtue's level — and the
// virtues that stand level with it (said only in the offer, where the tie is what decides it: in the
// warning, and in the outfit after the yes, which then names the title "as I said")
function titleFacts(title, w, withTie = false) {
  if (!title) return { title: null, Title: '', anTitle: '', V: '', level: 0, tie: [], tieWords: '' };
  const levels = w.levels ?? levelsOf(w.stats);
  const key = PATHS[title].virtue;
  const level = levels[key] ?? 1;
  const tie = withTie ? PATH_ORDER.map((id) => PATHS[id].virtue).filter((k) => k !== key && levels[k] === level).map((k) => STAT_NAMES[k]) : [];
  return { title, Title: PATHS[title].name, anTitle: an(PATHS[title].name), V: STAT_NAMES[key], level, tie, tieWords: listOf([STAT_NAMES[key], ...tie]) };
}
// the man's mentor, as another master speaks of him
function mentorFacts(w) {
  const id = w.mentor;
  const v = voiceOf(id);
  if (!v) return null;
  return { id, who: w.mentorWho || masterWho(id), he: v.he, He: cap(v.he), him: v.him, his: v.his, home: w.mentorPlace || v.home };
}
function facts(w, v) {
  const name = w.name || '';
  const friend = name || v.friend;
  const hands = handsWords();
  return {
    name,
    friend,
    Friend: cap(friend),
    Name: name || cap(v.friend),
    rank: w.rank,
    squire: w.rank === SQUIRE,
    anRank: an(w.rank),
    lv: levelsLine(w.levelsToSquire ?? 1),
    late: w.hour >= 20 || w.hour < 5,
    wounded: !!w.wounded,
    handPower: hands.power,
    handWait: hands.wait,
    finer: armorTier(w.rank) < armorTier('King'), // (a Lord wears the finest there is, and a King a Lord's)
    kingAt: KING_AT,
    village: CONFIG.realm.village,
    kingdom: CONFIG.realm.kingdom,
    shown: w.master !== 'gervase' || mem(w).shown,
    // another master's squire: this master teaches him his own kind, and gives him nothing more
    pupil: !!w.mentor && w.mentor !== w.master,
    ...titleFacts(w.title, w),
    m: mentorFacts(w),
  };
}
const sayAll = async (t, who, lines) => {
  for (const line of [].concat(lines ?? [])) if (line) await t.say(who, line);
};
const begin = (w) => {
  const v = w.voice || voiceOf(w.master);
  if (!v) throw new Error(`mentorTalk: no master '${w.master}'`);
  return { v, who: whoOf(w), f: facts(w, v) };
};

// the four other masters, and where each is — never the workshop: Master Gervase's is "his glade"
async function others(t, w, v, f, who) {
  await t.say(who, v.othersLead(f));
  for (const id of MASTER_ORDER) if (id !== w.master) await t.say(who, `${masterWho(id)} keeps ${homeOf(id)}.`);
  await t.say(who, v.othersEnd(f));
}

// ---------- a man not yet a Squire ----------
export async function peasant(t, w) {
  const { v, who, f } = begin(w);
  if (!w.met) {
    await sayAll(t, who, v.introduce(f, 'peasant'));
    const what = await t.say(who, v.notYet(f), { replies: [REPLY.teach, REPLY.mentor] });
    if (what === 0) await sayAll(t, who, v.teaches(f));
    await sayAll(t, who, v.mentorIs(f)); // (what a mentor is, whichever he asked: it is what he will one day choose)
    await t.say(who, v.becomeSquire(f));
    await t.say(who, v.meanwhile(f));
    return null;
  }
  let line = v.peasantAgain(f);
  for (;;) {
    const pick = await t.say(who, line, { replies: [REPLY.mentor, REPLY.others, 'Goodbye'] });
    if (pick === 2) {
      await t.say(who, v.parting(f));
      return null;
    }
    if (pick === 0) await sayAll(t, who, v.mentorIs(f));
    else await others(t, w, v, f, who);
    line = v.peasantAsk(f);
  }
}

// ---------- the offer: a Squire (or more) with no mentor ----------
// The warning is the point of it: he hears how the arts grow, what his title will be, and that the
// choice is for good, BEFORE he may say yes. "Let me think again" keeps nothing.
export async function offer(t, w) {
  const { v, who, f } = begin(w);
  const m = mem(w);
  if (!w.met) await sayAll(t, who, v.introduce(f, 'offer'));
  await t.say(who, v.rankGreet(f)); // (only a Squire is called one: a Knight with no mentor is greeted as a Knight)
  await t.say(who, v.offerPlace(f)); // (his place, and the one kind he teaches there)
  if (w.coronation?.owed) await t.say(who, v.crownFirst(f));
  for (;;) {
    const pick = await t.say(who, v.offerAsk(f), { replies: [REPLY.mentor, REPLY.others, REPLY.want, 'Not today'] });
    if (pick === 3) {
      await t.say(who, v.notToday(f));
      return null;
    }
    if (pick === 0) {
      await sayAll(t, who, v.mentorIs(f));
      m.heard = true;
      continue;
    }
    if (pick === 1) {
      await others(t, w, v, f, who);
      continue;
    }
    // he asks: what a mentor is comes first, then the warning
    if (!m.heard) await sayAll(t, who, v.mentorIs(f));
    m.heard = true;
    await t.say(who, v.warnLead(f));
    // (the title is what HIS levels make him beside THIS master: a tie goes to the master's own kind)
    const mine = CONFIG.masters[w.master].path;
    const would = titleFacts(titleOf(w.stats, null, mine), w, true);
    const W = v.warning({ ...f, ...would, tieMine: would.tie.length > 0 && would.title === mine });
    for (const part of ['grows', 'deeds', 'neglect', 'title', 'follows']) await sayAll(t, who, W[part]); // (over a tie, `title` is two lines)
    await t.say(who, W.six, { aside: KEYS_ASIDE });
    await t.say(who, W.one);
    await t.say(who, WAR);
    const sure = await t.say(who, v.sure(f), { replies: [REPLY.sure, REPLY.again] });
    if (sure !== 0) {
      await t.say(who, v.thinkAgain(f));
      continue;
    }
    // his for good from here: a talk left under the next line keeps the choice
    const title = w.choose();
    if (!title) return null;
    const C = v.chosen({ ...f, ...titleFacts(title, w, true) }); // (a tie: the outfit names the title the warning gave)
    await t.say(who, C.done, { aside: `${who} is your mentor.` });
    await t.say(who, C.outfit);
    if (w.coronation?.owed) await t.say(who, C.crown);
    // his first lesson: the first art of this master's own kind (the only kind he teaches)
    const first = (w.teachable?.() ?? [])[0] ?? null;
    if (first) {
      await t.say(who, v.firstLesson(f));
      await lesson(t, w, first);
    }
    if (w.master === 'gervase') {
      // the stone is shown once the box has closed (the glue stages it): asked for BEFORE the line is said
      w.show?.();
      m.shown = true;
      await t.say(who, v.showLine(f));
    }
    return title;
  }
}

// ---------- a lesson ----------
// One art of this master's own kind (One Kind Each: an art of another kind is not his to teach — refused,
// with nothing said). His frame for it, then how it is done. The art is the man's as the last line BEGINS
// (w.teach before t.say), or waits at his MENTOR's bench (w.build before t.say): a talk left under that
// line loses nothing.
export async function lesson(t, w, art) {
  if (!art || art.path !== pathOfMaster(w.master)) return null;
  const { v, who, f } = begin(w);
  const m = mem(w);
  const firstOfKind = !artsOf(art.path).some((a) => knows(w, a.id));
  await t.say(who, frameOf(v, art, firstOfKind));
  for (const line of art.lesson ?? []) await t.say(who, line);
  if (w.atBench?.(art)) {
    w.build(art);
    m.building = art.id;
    await t.say(who, v.toBench(art, f), { aside: `Build the ${art.name} at ${benchFor(w, v, f)}.` });
    return art;
  }
  // his first spell: the wand is handed with it (state.js learnArt) — what it is for, and what his bare hand
  // can do without it (any spell, at any rank: softer, and sooner ready again), said before it is his
  if (art.path === 'wizard' && firstOfKind) await sayAll(t, who, v.firstSpell(f));
  const got = w.teach(art);
  if (!got) return null;
  m.taught.add(art.id);
  await t.say(who, v.tryLine(art, f), { aside: learnedLine(art, got.key ?? null) });
  return art;
}
// the first art of his kind the man learns, a story of its own, or one of the kind's frames
function frameOf(v, art, firstOfKind) {
  if (firstOfKind) return v.first;
  return v.arts?.[art.id] ?? v.frames[(Math.max(2, art.slot) - 2) % v.frames.length];
}
// where a device is built: at his MENTOR's bench (Master Gervase's workshop named only once he is shown it)
const benchFor = (w, v, f) => (f.pupil ? benchOf(w.mentor) : v.bench(f.shown));

// ---------- a master, visited: his mentor (visit) or another master's squire (pupilOf) ----------
// What THIS master can teach him is his own kind's next art, if he is ready for it (w.teachable): one at a
// time, offered by its name. His mentor also gives the work, raises the militia and (Master Gervase) shows
// the way in; another master teaches his kind and nothing more.
export async function visit(t, w) {
  const { v, who, f } = begin(w);
  const m = mem(w);
  const needsShow = w.master === 'gervase' && !m.shown;
  const waiting = m.building ? artById(m.building) : null;
  const ready = w.teachable?.() ?? [];
  const first = w.opening ?? (needsShow ? v.showFirst(f) : waiting ? v.unbuilt(waiting, f) : ready.length ? v.grown(f) : v.greeting(f));
  return talkOn(t, w, { v, who, f, first, own: true });
}
async function talkOn(t, w, { v, who, f, first, own }) {
  const m = mem(w);
  const needsShow = () => own && w.master === 'gervase' && !m.shown;
  const next = () => (w.teachable?.() ?? [])[0] ?? null;
  let line = first;
  for (;;) {
    const art = next();
    const menu = [];
    if (needsShow()) menu.push({ label: 'Show me the way in', id: 'show' });
    if (art) menu.push({ label: `Teach me ${art.name}`, id: 'teach' });
    menu.push({ label: 'What comes next?', id: 'next' });
    if (own) menu.push({ label: 'Is there work for me?', id: 'work' });
    if (own && w.militia?.offered && !m.militia) menu.push({ label: 'Raise the militia', id: 'militia' });
    menu.push({ label: 'How do the arts grow?', id: 'rule' });
    menu.push({ label: 'Goodbye', id: 'bye' });
    const pick = menu[await t.say(who, line, { replies: menu.map((x) => x.label) })].id;
    line = v.whatElse(f);
    if (pick === 'bye') {
      await t.say(who, v.parting(f));
      return null;
    }
    if (pick === 'show') {
      w.show?.(); // (the stone is shown once the box has closed: asked for BEFORE the line is said)
      m.shown = true;
      await t.say(who, v.showLine(f));
      return 'show';
    }
    if (pick === 'teach') {
      await lesson(t, w, art); // (and the talk goes on)
    } else if (pick === 'next') {
      await comesNext(t, w);
    } else if (pick === 'work') {
      if ((await work(t, w)) === 'leave') return null;
    } else if (pick === 'militia') {
      m.militia = true;
      const after = w.militia.raise?.();
      const lines = after?.lines ?? [];
      for (let i = 0; i < lines.length; i++) await t.say(who, lines[i], i === 0 && after.aside ? { aside: after.aside } : undefined);
    } else if (pick === 'rule') {
      await sayAll(t, who, v.rule(f));
    }
  }
}

// ---------- what comes next ----------
// This master's own kind: a device still to be built (said by his mentor, at whose bench it waits, and by
// Master Gervase, whose next it holds back), the art he is ready for now, or the next and the level it
// wants, or that the kind is all learned — its numbers from paths.js. Then a short line for each of the
// other masters who has an art ready for him.
export async function comesNext(t, w) {
  const { v, who, f } = begin(w);
  const levels = w.levels ?? levelsOf(w.stats);
  const building = mem(w).building ? artById(mem(w).building) : null;
  const waiting = building && (!f.pupil || building.path === pathOfMaster(w.master)) ? building : null;
  const ready = w.teachable?.() ?? [];
  const up = w.upcoming?.() ?? [];
  if (waiting) await t.say(who, f.pupil ? (v.pupilBuild ?? v.waitingFirst)(waiting, f) : v.waitingFirst(waiting, f));
  if (ready.length) await t.say(who, v.nextReady(listOf(ready.map((a) => a.name)), f));
  for (const u of up) await t.say(who, upLine(u, levels[u.virtue] ?? 1));
  if (up.length) await t.say(who, v.onlyWay(f));
  if (!waiting && !ready.length && !up.length) await t.say(who, v.allDone(f));
  for (const a of w.elsewhere?.() ?? []) await t.say(who, elseLine(a));
}
export const upLine = (u, now) => {
  const short = Math.max(1, u.level - now);
  return `${u.art.name}, at ${STAT_NAMES[u.virtue]} ${u.level}. Yours is ${now}: ${short === 1 ? 'one level to go' : `${inWords(short)} levels to go`}.`;
};
// another master's art, ready for him now: "Sir Warin can teach you Lunge now."
export const elseLine = (art) => `${masterWho(masterOfPath(art.path))} can teach you ${art.name} now.`;

// ---------- the Ascension's work (arc.js writes it; any master may say it) ----------
export async function work(t, w) {
  const { v, who, f } = begin(w);
  const job = w.work?.(t) ?? null;
  if (!job?.lines?.length) {
    await t.say(who, v.noWork(f));
    return null;
  }
  for (let i = 0; i < job.lines.length - 1; i++) await t.say(who, job.lines[i]);
  const last = job.lines[job.lines.length - 1];
  if (!job.replies?.length) {
    await t.say(who, last);
    return null;
  }
  const pick = await t.say(who, last, { replies: job.replies.map((r) => r.label) });
  const after = job.replies[pick].run?.(); // (the work is taken, or the militia raised, as the reply is given)
  const lines = after?.lines ?? [];
  for (let i = 0; i < lines.length; i++) await t.say(who, lines[i], i === 0 && after.aside ? { aside: after.aside } : undefined);
  return after?.leave ? 'leave' : null;
}

// ---------- another master's squire ----------
// He teaches him his own kind, as he would any squire — and nothing more: no work, no militia, no crown
// (his mentor's). A greeting, whose squire he is and where that master is, a crown owed told as his
// mentor's, that this master teaches his kind to any squire; then the talk (talkOn), opened on a line of
// this master's own place.
export async function pupilOf(t, w) {
  const { v, who, f } = begin(w);
  if (!f.m) return peasant(t, w); // (no mentor after all: the glue asked the wrong script)
  if (!w.met) await sayAll(t, who, v.introduce(f, 'pupil'));
  await t.say(who, v.pupilGreet(f));
  await t.say(who, v.whereMaster(f));
  if (w.coronation?.owed) await t.say(who, v.crownElsewhere(f));
  await t.say(who, v.anySquire(f));
  await talkOn(t, w, { v, who, f, first: v.placeLine(f), own: false });
  return null;
}

// ---------- the Coronation ----------
// His mentor asks whether he is ready (ascent.js stages it). → true: hold it now. `first`: they have not met.
export async function ceremonyAsk(t, w, first) {
  const { v, who, f } = begin(w);
  if (first) await sayAll(t, who, v.introduce(f, 'crown'));
  await sayAll(t, who, v.crownLines(f));
  const pick = await t.say(who, v.crownAsk(f), { replies: ['I am ready', 'Not yet'] });
  if (pick !== 0) {
    await t.say(who, v.crownLater(f));
    return false;
  }
  return true;
}
// What his mentor says over him, in the ceremony's beats (coronation.js): the caption as the village
// comes out, "Kneel.", the two lines over him, and the rise — "— rise, King <name> of <kingdom>."
export function ceremonyWords(masterId, name = '') {
  return voiceOf(masterId).callOuts({ name: name || '', village: CONFIG.realm.village, kingdom: CONFIG.realm.kingdom });
}

// ---------- what the narrator says (toasts) ----------
export const became = () => `You are a ${SQUIRE}. ${cap(MASTERS)} masters in the Brackenwood take squires: choose one as your mentor, for good. The Map (M) shows where.`;
export const owes = () => `You have no mentor yet. ${cap(MASTERS)} masters in the Brackenwood take squires: it is time you chose one. The Map (M) shows where.`;
// one art or several, each from its own kind's master (One Kind Each): "Dame Idonea has a new art for you:
// Frost Shard." / "New arts wait for you: Lunge from Sir Warin and Frost Shard from Dame Idonea." — three,
// four or five at once name the masters only (the Character page names the arts)
const teacherOf = (art) => masterWho(masterOfPath(art.path));
export function hasLesson(arts) {
  const list = [].concat(arts).filter(Boolean);
  if (list.length === 1) return `${teacherOf(list[0])} has a new art for you: ${list[0].name}.`;
  if (list.length === 2) return `New arts wait for you: ${listOf(list.map((a) => `${a.name} from ${teacherOf(a)}`))}.`;
  return `New arts wait for you with ${listOf(list.map(teacherOf))}. The Character page (Esc) names them.`;
}
export const toBuild = (art, mentorId, shown = false) => `Yours to build: the ${art.name}, at ${benchOf(mentorId, shown)}.`;
export function canTeach(art) {
  const id = masterOfPath(art.path);
  return `${masterWho(id)} can teach you ${art.name} now. Find ${voiceOf(id).him} in ${homeOf(id)}.`;
}
// an art tried before the master who taught it (the glue says it in his voice, a moment after)
export function praise(art, masterId, r = Math.random()) {
  const lines = voiceOf(masterId).praise(art);
  return lines[Math.min(lines.length - 1, Math.floor(r * lines.length))];
}
export const focusLine = (id) => (id ? `${FOCI[id].name} in hand. ${FOCI[id].tell}` : null);
// X before he knows any spell: no spellcaster yet (Dame Idonea, who teaches the spells, hands a squire a wand
// with his first — to a man with no mentor, a squire's)
export const noFocus = (mentorId = null) =>
  mentorId
    ? `You have no spellcaster yet. ${masterWho(masterOfPath('wizard'))} will hand you a wand with your first spell.`
    : `You have no spellcaster yet. ${masterWho(masterOfPath('wizard'))} hands a squire a wand with his first spell.`;
// his title changed: another virtue has passed the one it was named for
export function titleChanged(pathId) {
  const P = PATHS[pathId];
  return `You are ${an(P.name)} now: ${STAT_NAMES[P.virtue]} is your strongest virtue, and your outfit follows it.`;
}
// a rank risen past Squire (Knight, Lord): his outfit, and his mentor's harder work. (Nothing of a wizard's
// bare hand: it casts every spell from his first day — CONFIG.paths.hands — so no rank brings it. The glue
// still hands `knowsSpell` in; it is read no more.)
export function risen(rank, { mentor = null, title = null } = {}) {
  if (!mentor || !title) return `You are ${an(rank)}, and still no one’s squire. ${cap(MASTERS)} masters in the Brackenwood take squires: choose your mentor.`;
  const coat = `${PATHS[title].name.toLowerCase()}’s outfit`;
  const who = masterWho(mentor);
  return rank === 'Lord' ? `You are a Lord. Your ${coat} is the finest there is — and ${who} has work only a Lord can do.` : `You are ${an(rank)}. Your ${coat} is the heavier for it — and ${who} has harder work.`;
}
export const crownWaits = (mentorId) =>
  mentorId ? `${masterWho(mentorId)} is waiting ${voiceOf(mentorId).waitsAt}. There is a crown to be set on your head.` : `There is a crown to be set on your head. First, choose your mentor among the ${MASTERS} masters of the Brackenwood.`;
// an art just his: its key, or where to set one — "You have learned Lunge. Press 2 to use it."
export function learnedLine(art, key, done = 'learned') {
  const where = key ? `Press ${key} to use it.` : 'Put it on a key on the Character page (Esc).';
  return `You have ${done} ${done === 'built' ? 'the ' : ''}${art.name}. ${where}${art.id === 'rising' ? ' In the air, F is the Falling Cut.' : ''}`;
}
export const builtLine = (art, key) => learnedLine(art, key, 'built');
