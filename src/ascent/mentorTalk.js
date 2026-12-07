// What the four masters say (The Four Masters, 2026-12-07): the scripts for the speech box
// (src/ui/talk.js), as the folk's are — each takes `t` (say / pause) and `w`, what the words want of
// the world (below) — and the narrator's lines about them (toasts). Each master speaks in a voice of
// his own (src/ascent/voices/<id>.js: Sir Warin, Dame Idonea, Master Gervase, Lady Basilia); this
// file puts their parts in order and says what is the same whoever speaks: the numbers, the keys,
// the asides, and the line of war.
//
//   peasant(t, w)        a man not yet a Squire: who this master is, what a mentor is, how far off Squire
//   offer(t, w)          a Squire (or more) with no mentor: who this master is and his place, then what a
//                        mentor is and THE WARNING before any yes; "Are you sure?"; w.choose(); his first
//                        lesson; and, for Master Gervase only, w.show() and "Come. I'll show you how to
//                        get in." → the title w.choose() gave, or null (he did not choose)
//   lesson(t, w, art)    one art taught: the master's frame for its kind, the art's own lines (paths.js),
//                        then the art his (w.teach) or set to wait at the bench (w.build) AS THE LAST
//                        LINE BEGINS — code after an awaited line does not run if the talk is left there
//                        → the art, or null (w.teach refused it)
//   visit(t, w)          his mentor: Teach me something · What comes next? · Is there work for me? ·
//                        Raise the militia · How do the arts grow? · Goodbye (and, for a squire of Master
//                        Gervase's not yet shown the way in, Show me the way in) — after a lesson the visit
//                        goes on → 'show' when w.show() was called, else null
//   comesNext(t, w)      what each kind of fighting has next for him, one short line a kind
//   work(t, w)           the Ascension's work (src/ascent/arc.js work()), said in this master's voice
//                        → 'leave' when the work taken sends him off, else null
//   pupilOf(t, w)        a master who is not his mentor: a greeting, whose squire he is and where that
//                        master is, a line of this master's own place, goodbye → null
//   ceremonyAsk(t, w, first)   his mentor asks whether he is ready to be crowned → true: hold it now
//   ceremonyWords(id, name)    what his mentor says over him at the Coronation (coronation.js's beats)
//   and for the narrator: became, owes, hasLesson, toBuild, praise, focusLine, titleChanged, risen,
//   crownWaits, canTeach, noFocus, learnedLine, builtLine; and the masters' names and places: whoOf,
//   placeOf, homeOf, benchOf, promptOf, afterCrown, contextWords (the word fields of `w`, for the glue).
//
// Plain modern American English; a line within 118 letters whatever the name (20 letters at most) —
// scripts/bench/masters.node.mjs walks every script of every master over every state that changes a
// line, and fails one over. A master pays nothing and sells nothing: he teaches. The work pays coins
// (arc.js says so). Nothing of the workshop under Master Gervase's glade is ever said to a man he has
// not shown the stone (`w.shown`).
//
// w = {                              (built by the glue, src/ascent/ascent.js — DESIGN §8)
//   master      this master's id ('warin' | 'idonea' | 'gervase' | 'basilia')
//   who         'Sir Warin' (masterWho)        · voice: his voice table (VOICES[master]; read if given)
//   place       'the training yard' (his place, VOICES[master].place — the scripts' own lines name it)
//   mentor      the man's mentor's id, or null · mentorWho: 'Dame Idonea' or null
//   mentorPlace as another speaks of it: 'her stone house, in the wood west of the village' (VOICES[mentor].home)
//   met         he has talked with THIS master before
//   name        the man's name, or ''
//   rank        his rank · stats: { ath|int|wis|inf: { level, xp } } · levels: { ath, int, wis, inf }
//   levelsToSquire   virtue levels still to win before Squire (a peasant's talk)
//   title       his title's path id, or null (no mentor yet)
//   learned     { <art id>: date } · keys: the six (art id | null) · firstEmptyKey: 1..6 | null
//               (keys and firstEmptyKey are read by no script: the key an art lands on is teach()'s answer)
//   building    a device taught and waiting at his mentor's bench (an art id), or null
//   canChoose   canChooseMentor() (read by no script: the glue chooses the script — offer when it is true)
//   choose()    → the title (a path id): this master becomes his mentor (state.js chooseMentor)
//   teachable() → [art]: what his mentor can teach now (paths.js teachable — live, read each time)
//   upcoming()  → [{ art, path, virtue, level }] (paths.js upcoming — live)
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
// him), f.Name, f.rank, f.squire, f.anRank, f.lv (the levels line), f.late, f.wounded, f.handsFrom,
// f.anHandsFrom, f.handsNow, f.finer (finer outfits still to come at his rank), f.kingAt, f.village,
// f.kingdom, f.shown, the title's f.title / f.Title / f.anTitle / f.V / f.level / f.tie / f.tieWords
// (f.tie, the virtues level with the title's, is filled only in the warning and in the outfit after
// the yes; and, in the warning, f.tieMine: the tie is decided by this master's own kind of fighting),
// and f.m — the man's mentor as another master speaks of him: { id, who, he, He, him, his, home }.
import { CONFIG, MASTER_ORDER, masterWho } from '../state/config.js';
import { STAT_NAMES } from '../state/state.js';
import { PATHS, PATH_ORDER, FOCI, artById, artsOf, an, armorTier, rankStep, levelsOf, titleOf, inWords } from '../state/paths.js';
import { VOICE as warin } from './voices/warin.js';
import { VOICE as idonea } from './voices/idonea.js';
import { VOICE as gervase } from './voices/gervase.js';
import { VOICE as basilia } from './voices/basilia.js';

export const VOICES = { warin, idonea, gervase, basilia };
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
  const handsFrom = CONFIG.paths.handsFrom;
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
    handsFrom,
    anHandsFrom: an(handsFrom),
    handsNow: rankStep(w.rank) >= rankStep(handsFrom),
    finer: armorTier(w.rank) < armorTier('King'), // (a Lord wears the finest there is, and a King a Lord's)
    kingAt: KING_AT,
    village: CONFIG.realm.village,
    kingdom: CONFIG.realm.kingdom,
    shown: w.master !== 'gervase' || mem(w).shown,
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

// the three other masters, and where each is — never the workshop: Master Gervase's is "his glade"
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
  await t.say(who, v.offerPlace(f)); // (his place, and that he teaches every kind of fighting there)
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
    for (const part of ['grows', 'deeds', 'neglect', 'title', 'follows']) await t.say(who, W[part]);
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
    // his first lesson: the next art of his title's kind if he is ready for it, else the first he is ready for
    const ready = w.teachable?.() ?? [];
    const first = ready.find((a) => a.path === title) ?? ready[0] ?? null;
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
// The master's frame for the art's kind — his own, or another's in his words — then how it is done.
// The art is the man's as the last line BEGINS (w.teach before t.say), or waits at the bench
// (w.build before t.say): a talk left under that line loses nothing.
export async function lesson(t, w, art) {
  const { v, who, f } = begin(w);
  const m = mem(w);
  const firstOfKind = !artsOf(art.path).some((a) => knows(w, a.id));
  await t.say(who, frameOf(v, art, firstOfKind));
  for (const line of art.lesson ?? []) await t.say(who, line);
  if (w.atBench?.(art)) {
    w.build(art);
    m.building = art.id;
    await t.say(who, v.toBench(art, f), { aside: `Build the ${art.name} at ${v.bench(f.shown)}.` });
    return art;
  }
  // his first spell: the wand is handed with it (state.js learnArt) — what it is for, said before it is his
  if (art.path === 'wizard' && firstOfKind) await sayAll(t, who, v.firstSpell(f));
  const got = w.teach(art);
  if (!got) return null;
  m.taught.add(art.id);
  await t.say(who, v.tryLine(art, f), { aside: learnedLine(art, got.key ?? null) });
  return art;
}
// the first art of a kind he learns from this master, a story of its own, or a frame of the kind's
function frameOf(v, art, firstOfKind) {
  if (firstOfKind) return v.first[art.path];
  const lines = v.frames[art.path];
  return v.arts?.[art.id] ?? lines[(Math.max(2, art.slot) - 2) % lines.length];
}

// ---------- his mentor, visited ----------
export async function visit(t, w) {
  const { v, who, f } = begin(w);
  const m = mem(w);
  const needsShow = () => w.master === 'gervase' && !m.shown;
  const waiting = () => (m.building ? artById(m.building) : null);
  const ready = () => w.teachable?.() ?? [];
  let first = w.opening ?? (needsShow() ? v.showFirst(f) : waiting() ? v.unbuilt(waiting(), f) : ready().length ? v.grown(f) : v.greeting(f));
  for (;;) {
    const menu = [];
    if (needsShow()) menu.push({ label: 'Show me the way in', id: 'show' });
    if (ready().length) menu.push({ label: 'Teach me something', id: 'teach' });
    menu.push({ label: 'What comes next?', id: 'next' });
    menu.push({ label: 'Is there work for me?', id: 'work' });
    if (w.militia?.offered && !m.militia) menu.push({ label: 'Raise the militia', id: 'militia' });
    menu.push({ label: 'How do the arts grow?', id: 'rule' });
    menu.push({ label: 'Goodbye', id: 'bye' });
    const pick = menu[await t.say(who, first, { replies: menu.map((x) => x.label) })].id;
    first = v.whatElse(f);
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
      const art = await whichArt(t, w, v, f, who);
      if (art) await lesson(t, w, art); // (and the visit goes on)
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
// "Teach me something": up to four arts, one of each kind he is ready for, and "Not now"
async function whichArt(t, w, v, f, who) {
  const ready = w.teachable?.() ?? [];
  const i = await t.say(who, v.which(f), { replies: [...ready.map((a) => `${a.name} (${virtueOf(a.path)})`), 'Not now'] });
  if (i < ready.length) return ready[i];
  await t.say(who, v.notNow(f));
  return null;
}

// ---------- what comes next ----------
// What he is ready for now, a device still to be built, and for each kind whose next art is not yet
// within reach, that art and the level it wants — one short line a kind, its numbers from paths.js.
export async function comesNext(t, w) {
  const { v, who, f } = begin(w);
  const levels = w.levels ?? levelsOf(w.stats);
  const waiting = mem(w).building ? artById(mem(w).building) : null;
  const ready = w.teachable?.() ?? [];
  const up = w.upcoming?.() ?? [];
  if (!waiting && !ready.length && !up.length) {
    await t.say(who, v.allDone(f));
    return;
  }
  if (waiting) await t.say(who, v.waitingFirst(waiting, f));
  if (ready.length) await t.say(who, v.nextReady(listOf(ready.map((a) => a.name)), f));
  for (const u of up) await t.say(who, upLine(u, levels[u.virtue] ?? 1));
  if (up.length) await t.say(who, v.onlyWay(f));
}
export const upLine = (u, now) => {
  const short = Math.max(1, u.level - now);
  return `${u.art.name}, at ${STAT_NAMES[u.virtue]} ${u.level}. Yours is ${now}: ${short === 1 ? 'one level to go' : `${inWords(short)} levels to go`}.`;
};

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
// He teaches him nothing, gives him no work and does not crown him: one master to a squire. A greeting,
// whose squire he is and where that master is, a line of this place (anyone may use its targets), and
// goodbye — after "Will you teach me?", if he asks it.
export async function pupilOf(t, w) {
  const { v, who, f } = begin(w);
  if (!f.m) return peasant(t, w); // (no mentor after all: the glue asked the wrong script)
  if (!w.met) await sayAll(t, who, v.introduce(f, 'pupil'));
  await t.say(who, v.pupilGreet(f));
  await t.say(who, v.whereMaster(f));
  if (w.coronation?.owed) await t.say(who, v.crownElsewhere(f));
  if ((await t.say(who, v.placeLine(f), { replies: ['Will you teach me?', 'Goodbye'] })) === 0) await sayAll(t, who, v.notMine(f));
  await t.say(who, v.parting(f));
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
export const became = () => `You are a ${SQUIRE}. Four masters in the Brackenwood take squires: choose one as your mentor, for good. The Map (M) shows where.`;
export const owes = () => 'You have no mentor yet. Four masters in the Brackenwood take squires: it is time you chose one. The Map (M) shows where.';
// one art or several: "Dame Idonea has a new art for you: Frost Shard." / "…new arts for you: A, B and C."
export function hasLesson(arts, mentorId) {
  const list = [].concat(arts).filter(Boolean);
  const who = masterWho(mentorId);
  return list.length === 1 ? `${who} has a new art for you: ${list[0].name}.` : `${who} has new arts for you: ${listOf(list.map((a) => a.name))}.`;
}
export const toBuild = (art, mentorId, shown = false) => `Yours to build: the ${art.name}, at ${benchOf(mentorId, shown)}.`;
export const canTeach = (art, mentorId) => `${masterWho(mentorId)} can teach you ${art.name} now. Find ${voiceOf(mentorId).him} in ${homeOf(mentorId)}.`;
// an art tried before the master who taught it (the glue says it in his voice, a moment after)
export function praise(art, masterId, r = Math.random()) {
  const lines = voiceOf(masterId).praise(art);
  return lines[Math.min(lines.length - 1, Math.floor(r * lines.length))];
}
export const focusLine = (id) => (id ? `${FOCI[id].name} in hand. ${FOCI[id].tell}` : null);
// X before he knows any spell: no spellcaster yet (his mentor hands him a wand with his first)
export const noFocus = (mentorId = null) =>
  mentorId ? `You have no spellcaster yet. ${masterWho(mentorId)} will hand you a wand with your first spell.` : 'You have no spellcaster yet. A mentor hands his squire a wand with his first spell.';
// his title changed: another virtue has passed the one it was named for
export function titleChanged(pathId) {
  const P = PATHS[pathId];
  return `You are ${an(P.name)} now: ${STAT_NAMES[P.virtue]} is your strongest virtue, and your outfit follows it.`;
}
// a rank risen past Squire (Knight, Lord): his outfit, a wizard's free hand, and his mentor's harder work
export function risen(rank, { mentor = null, title = null, knowsSpell = false } = {}) {
  if (!mentor || !title) return `You are ${an(rank)}, and still no one’s squire. Four masters in the Brackenwood take squires: choose your mentor.`;
  const coat = `${PATHS[title].name.toLowerCase()}’s outfit`;
  const hands = knowsSpell && rank === CONFIG.paths.handsFrom ? ', and your bare hand can cast the lesser spells' : '';
  const who = masterWho(mentor);
  return rank === 'Lord' ? `You are a Lord. Your ${coat} is the finest there is${hands} — and ${who} has work only a Lord can do.` : `You are ${an(rank)}. Your ${coat} is the heavier for it${hands} — and ${who} has harder work.`;
}
export const crownWaits = (mentorId) =>
  mentorId ? `${masterWho(mentorId)} is waiting ${voiceOf(mentorId).waitsAt}. There is a crown to be set on your head.` : 'There is a crown to be set on your head. First, choose your mentor among the four masters of the Brackenwood.';
// an art just his: its key, or where to set one — "You have learned Lunge. Press 2 to use it."
export function learnedLine(art, key, done = 'learned') {
  const where = key ? `Press ${key} to use it.` : 'Put it on a key on the Character page (Esc).';
  return `You have ${done} ${done === 'built' ? 'the ' : ''}${art.name}. ${where}${art.id === 'rising' ? ' In the air, F is the Falling Cut.' : ''}`;
}
export const builtLine = (art, key) => learnedLine(art, key, 'built');
