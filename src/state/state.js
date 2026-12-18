import { archiveCalendar, backupText, vetJournal } from '../journal/journalHistory.js';
import { REAL_HERO } from '../player/heroLook.js';
import { CONFIG, rankForTotalLevels, masterWho, masterOfPath, pathOfMaster } from './config.js';
import { PROVING, SAVE_KEY, release, storage } from '../proving/proving.js';
import { todayStr, yesterdayStr, weekStartStr, monthStartStr, monthKey, prevMonthKey, nextMonthKey } from './dates.js';
import { passMarkFor } from '../school/progress.js';
import { majorById, minorOf, pathById, planOf } from '../school/catalogue.js';
import { learnChip, chipRow, DEFAULT_WHERE, CHIPS_SHOWN, deedPlan, tidyWhere, lengthLabel } from './plans.js';
import {
  dayVerdict, shiftDay, slipsToLookAt, coinKept, candleLeft as candleSecondsLeft,
  TRIGGERS, DEFAULT_INSTEAD, VOW_WHEN, VOW_WHERE, VOW_WORDS_MAX, INSTEAD_MAX, CHIP_WORDS_MAX,
} from './vow.js';
import { parseHm, hmOf, sleepQuestion, nightEntry, loggedEntry, nightOfEntry } from './sleep.js';
import { PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, V5_KEYS, V5_TITLE, an, artById, artsOf, allNumbered, nextOf, titleOf, rankStep, armorTier, builtAtBench } from './paths.js';
import { RULES, ruleById, lessonDue, drawCall, judgeCall } from './farming.js';
import { armorShareWith, vetGear, bindGear, owedWon, grantWon, wonNotice, canBuy, canSharpen, canMend, addGearRow, keepOldBlade, oldBlade, wornRow, materialById, pieceExists, priceOf, reforgePrice, formOf, SLOTS } from './gear.js';
import { retireCourses } from './retireCourses.js';
import { vetMartia } from './martiaState.js';

export const STAT_NAMES = {
  ath: 'Athleticism',
  int: 'Intelligence',
  wis: 'Wisdom',
  inf: 'Influence',
  mnd: 'Mindfulness', // the fifth (2026-12-14): making your bed, meditating, planning, eating, washing, chores, journaling
};

let state = null;
const listeners = new Set();

export function getState() {
  return state;
}

export function onChange(fn) {
  listeners.add(fn);
}

function emit(reason) {
  for (const fn of listeners) fn(reason, state);
}

// Once the stored save has been replaced under this session (a restored
// copy, a wiped test world), the page is about to reload onto it: nothing
// more is written, or a stray step taken meanwhile would put the old save back.
let sealed = false;
let journalStorage;

// SAVE_KEY is the true save's slot — or the test world's own (proving.js)
export function save() {
  if (sealed) return;
  (journalStorage ?? storage()).setItem(SAVE_KEY, JSON.stringify(state));
}

// ---------- backup (the Scribe) ----------

// Personal entries and the vow travel in a downloaded copy only by request.
export function exportSave(options) {
  return backupText(state, options);
}

function parseSave(text) {
  try {
    const s = JSON.parse(text);
    if (s && typeof s === 'object' && typeof s.saveVersion === 'number' && s.stats && s.quests) {
      return s;
    }
  } catch {}
  return null;
}

export function isSaveText(text) {
  return parseSave(text) !== null;
}

// Writes the copy and returns true; the caller reloads the page so the normal
// load path (migrate + rollover) vets it like any stored save. The replaced
// save is kept under `<saveKey>_prev` as a last resort against a bad copy.
export function importSave(text) {
  const parsed = parseSave(text);
  if (!parsed) return false;
  // a copy made without the vow (the Scribe's default) leaves the vow he has where it is
  if (!parsed.vow && state?.vow) parsed.vow = state.vow;
  if (!parsed.journalEntries && state?.journalEntries) parsed.journalEntries = state.journalEntries;
  const current = storage().getItem(SAVE_KEY);
  if (current && !release?.account.accountInfo) storage().setItem(SAVE_KEY + '_prev', current);
  storage().setItem(SAVE_KEY, JSON.stringify(parsed));
  sealed = true;
  return true;
}

function defaultState(now = new Date()) {
  const today = todayStr(now);
  return {
    saveVersion: CONFIG.saveVersion,
    createdAt: now.toISOString(),
    lastPlayedAt: now.toISOString(),
    lastQuestDate: null,
    rank: 'Peasant',
    stats: {
      ath: { level: 1, xp: 0 },
      int: { level: 1, xp: 0 },
      wis: { level: 1, xp: 0 },
      inf: { level: 1, xp: 0 },
      mnd: { level: 1, xp: 0 },
    },
    coins: 0,
    // real savings: a named cumulative summit, the day book of money in / out / saved,
    // and the monthly rolls the clerk closes from it
    treasury: { name: '', current: 0, goal: 10000, pledge: 0, log: [], rolls: [], conquered: [] },
    streak: { current: 0, best: 0 },
    quests: {
      daily: { date: today, deeds: [] }, // today's deeds, each { text, completed, virtues? }
      weekly: { text: '', completed: false, weekStart: weekStartStr(now) },
      monthly: { text: '', completed: false, monthStart: monthStartStr(now) },
      epic: { text: '', progressPct: 0 },
    },
    history: [],
    chronicle: [], // the Chronicler's weekly entries { week, text, writtenAt }, append-only
    daysPlayed: 1,
    stamina: { current: CONFIG.stamina.baseCap, date: today },
    counters: { date: today, dummyHits: 0, ratsKilled: 0 },
    sleep: { log: [] }, // the sleep plan and the nights asked about (sleep.js); no plan until he writes one
    shop: { owned: [] }, // ids of the one-time goods he owns (weapons, home comforts) — none sold in the village since the peddler left
    chest: { wielded: 'stick', loaves: 0 }, // the weapon in hand (the rest lie in the chest) + the larder
    farm: { stage: 0, done: [], workedOn: null, part: {} }, // Roger's wheat field: the job owed, the ridges done of it, the day the last job was finished, the ridges begun
    coronationAt: null, // set the moment the rank reaches King — the Coronation
    // a save begun from nothing owes its player the opening (never in the test world)
    ...(PROVING ? {} : { introOwed: true }),
  };
}

// future save versions translate old shapes here
function migrate(s) {
  vetJournal(s);
  retireCourses(s);
  if (s.saveVersion === 1) {
    s.quests.monthly = { text: '', completed: false, monthStart: monthStartStr() };
    s.saveVersion = 2;
  }
  if (s.saveVersion === 2) {
    s.saveVersion = 3;
  }
  if (s.saveVersion === 3) {
    s.saveVersion = 4; // v4: the sleep ledger log
  }
  if (s.saveVersion === 4) {
    s.saveVersion = 5; // v5: the chapman's shop
  }
  if (s.saveVersion === 5) {
    s.saveVersion = 6; // v6: the Coronation is earned at King, not scheduled
    delete s.quests.epic.deadline;
  }
  if (s.saveVersion === 6) {
    s.saveVersion = 7; // v7: the monthly reckoning at the Exchequer
  }
  if (s.saveVersion === 7) {
    s.saveVersion = 8; // v8: the Chronicler's weekly chronicle
  }
  if (s.saveVersion === 8) {
    s.saveVersion = 9; // v9: the chest — keep wielding the best weapon owned, as before
  }
  if (s.saveVersion === 9) {
    s.saveVersion = 10; // v10: Strength became Athleticism; Agility made way for Intelligence
    // Strength's standing is Athleticism's; Agility's seat passes to Intelligence
    // (and is emptied by v11, below).
    s.stats = { ath: s.stats.str, int: s.stats.agi, wis: s.stats.wis, inf: s.stats.inf };
    // Old deeds of either bodily virtue (lifting, tennis) were athletic ones.
    for (const h of s.history ?? []) {
      if (h.statTrained === 'str' || h.statTrained === 'agi') h.statTrained = 'ath';
    }
  }
  if (s.saveVersion === 10) {
    s.saveVersion = 11; // v11: Intelligence is a new virtue — it begins at level 1 like any other
    // v10 had seated it at Agility's old level; those levels were never won by
    // the mind, so they are dropped and the rank is counted afresh.
    s.stats.int = { level: 1, xp: 0 };
    // (+1: the ranks are counted over five virtues since v15, and the fifth's first level is added there.
    // The four a v10 save has are counted, by name: some fifth thing a hand has put beside them — a null, a
    // word — would be counted as a level too, and one that is nothing at all had the whole save thrown away.
    // One of the four that is missing, or nothing, counts for no level: the save is still read.)
    s.rank = rankForTotalLevels(['ath', 'int', 'wis', 'inf'].reduce((a, key) => a + (s.stats[key]?.level ?? 0), 0) + 1);
  }
  if (s.saveVersion === 11) {
    s.saveVersion = 12; // v12: the miller's strip — the field begins fallow
  }
  if (s.saveVersion === 12) {
    s.saveVersion = 13; // v13: the daily money book — coin laid in becomes the month's first entry
    const t = s.treasury ?? {};
    t.log = Object.entries(t.laid ?? {})
      .filter(([, n]) => n > 0)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([month, amount]) => ({ date: `${month}-01`, kind: 'save', amount, note: 'laid in' }));
    delete t.laid;
  }
  if (s.saveVersion === 13) {
    s.saveVersion = 14; // v14: several deeds a day — the one daily slot becomes the day's list
    const d = s.quests.daily ?? {};
    s.quests.daily = {
      date: d.date ?? todayStr(),
      deeds: d.text ? [{ text: d.text, completed: !!d.completed }] : [],
    };
  }
  if (s.saveVersion === 14) {
    // v15: the fifth virtue, Mindfulness, begins at level 1 like any other. Every rank stands one level
    // higher than it did (config.js ranks), so the new level changes nobody's rank: it is left as it was.
    s.saveVersion = 15;
    if (!s.stats.mnd) s.stats.mnd = { level: 1, xp: 0 };
  }
  // hand-edited or restored saves may miss fields regardless of version
  // The fifth virtue, whatever a save holds there (nothing, a list, a table with no level, a level that is a
  // word): a table with a whole level, 1 or more, and its XP — what is good of it kept. His rank is counted
  // from every virtue's level at his next deed (addXp), and a level that is no number made that sum no number:
  // a Lord was a Peasant again — or, the level a word, a King — and a meric's art struck for no number at all.
  {
    const m = s.stats.mnd && typeof s.stats.mnd === 'object' && !Array.isArray(s.stats.mnd) ? s.stats.mnd : {};
    s.stats.mnd = { ...m, level: Number.isFinite(m.level) && m.level >= 1 ? Math.floor(m.level) : 1, xp: Number.isFinite(m.xp) && m.xp >= 0 ? m.xp : 0 };
  }
  if (!Array.isArray(s.quests.daily?.deeds)) s.quests.daily = { date: todayStr(), deeds: [] };
  if (!s.farm) s.farm = { stage: 0, done: [], workedOn: null };
  if (!s.farm.part) s.farm.part = {}; // ridges begun, not finished (absent before ridges were worked along their length — no version bump)
  if (!s.sleep) s.sleep = { log: [] };
  if (!Array.isArray(s.sleep.log)) s.sleep.log = [];
  // the cot's bedtime and the Well-Rested bonus are gone (2026-12-12, the journal): their
  // bookkeeping is dropped, the nights they wrote kept (no version bump)
  delete s.sleep.retiredAt;
  delete s.sleep.lastRewardDate;
  delete s.sleep.wellRestedDate;
  if (s.sleep.plan && (parseHm(s.sleep.plan.bed) === null || parseHm(s.sleep.plan.wake) === null)) delete s.sleep.plan;
  if (!s.chronicle) s.chronicle = [];
  if (!s.shop) s.shop = { owned: [] };
  if (!s.chest) s.chest = { wielded: bestOwnedWeapon(s.shop.owned), loaves: 0 };
  if (!('coronationAt' in s)) s.coronationAt = null;
  if (!('name' in s.treasury)) s.treasury.name = '';
  if (!('pledge' in s.treasury)) s.treasury.pledge = 0;
  if (!s.treasury.rolls) s.treasury.rolls = [];
  if (!s.treasury.conquered) s.treasury.conquered = [];
  if (!s.treasury.log) s.treasury.log = []; // the day book: entries of months not yet closed
  // his name, and the folk who know him: both optional (absent = unnamed, none met) — but never some other thing
  if ('name' in s && (typeof s.name !== 'string' || !s.name.trim())) delete s.name;
  if ('folk' in s && (typeof s.folk !== 'object' || s.folk === null || Array.isArray(s.folk))) delete s.folk;
  // The Four Masters and the Ascension: optional too (absent = no mentor yet, no work taken, no one met).
  // His outfit, the art bar and the Character page read `training` on the first frame without asking, so one
  // this build did not write (a hand edit, a copy from another build, a damaged file) is put right here or
  // dropped: a training with no mentor among the four is none, and he may choose again.
  const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  // v5's `path` (ONE path, chosen for good) becomes a training and is deleted — so a reader left behind finds
  // nothing, rather than something that now means another thing. Sir Warin taught every v5 save: he is its
  // mentor. Its arts are kept, each on the key it was on (key n held the art of slot n), and its spellcaster
  // and its device at the bench go with it (vetted below). A path that was none of v5's four is simply dropped.
  // (Since The Five Virtues the wizard's arts are twelve and v5's sorcerer is no path: V5_KEYS says what stood
  // on each key then, and a sorcerer's title becomes the dragic's — the kind that grows from Influence now.)
  const mentored = (t) => plain(t) && typeof t.mentor === 'string' && Object.hasOwn(CONFIG.masters, t.mentor);
  if ('path' in s) {
    const p = s.path;
    delete s.path;
    if (!mentored(s.training) && plain(p) && typeof p.id === 'string' && Object.hasOwn(V5_KEYS, p.id)) {
      const learned = plain(p.learned) ? p.learned : {};
      s.training = {
        mentor: 'warin',
        since: typeof p.chosenAt === 'string' && p.chosenAt ? p.chosenAt : new Date().toISOString(),
        title: V5_TITLE[p.id], // (settled below: a virtue that has passed the old path's takes the title at once)
        learned,
        keys: V5_KEYS[p.id].map((id) => (learned[id] ? id : null)),
      };
      if ('focus' in p) s.training.focus = p.focus;
      if ('building' in p) s.training.building = p.building;
    }
  }
  if ('training' in s) {
    const t = s.training;
    if (!mentored(t)) delete s.training;
    else {
      if (typeof t.since !== 'string' || !t.since) t.since = new Date().toISOString();
      // what he has learned: numbered arts only, each kept by the day it was learned (read by truth, as a day)
      const had = plain(t.learned) ? t.learned : {};
      t.learned = Object.fromEntries(Object.entries(had).filter(([id, day]) => NUMBERED.has(id) && typeof day === 'string' && day));
      // the keys: exactly six, each an art he has learned or nothing, none twice — put right, never thrown away
      const was = Array.isArray(t.keys) ? t.keys : [];
      const on = new Set();
      t.keys = KEY_SLOTS.map((i) => {
        const id = was[i];
        if (!knows(t.learned, id) || on.has(id)) return null;
        on.add(id);
        return id;
      });
      // a spellcaster in hand: one of the three, for a man who knows a wizard's spell (null: his weapon)
      if ('focus' in t && t.focus !== null && !(typeof t.focus === 'string' && FOCUS_ORDER.includes(t.focus) && knowsSpell(t.learned))) delete t.focus;
      // a device taught and waiting at his mentor's bench: one the bench makes, not yet made, and the next of its
      // path. learnArt builds no other, and while one waits no other device is taught: one out of its order would
      // wait for good. Dropped, it is taught again in its order.
      if ('building' in t && !(NUMBERED.has(t.building) && builtAtBench(artById(t.building)) && !t.learned[t.building] && nextOf(artById(t.building).path, t.learned) === artById(t.building))) delete t.building;
      // the places he has stood in (the dragic's Shadow Step, at its last reach, goes to any of them): short
      // words, none twice — which of them are places is the glue's to say (src/ascent/ascent.js)
      if ('been' in t) {
        const been = Array.isArray(t.been) ? [...new Set(t.been.filter((id) => typeof id === 'string' && id && id.length <= 24))].slice(0, 40) : [];
        if (been.length) t.been = been;
        else delete t.been;
      }
      // the knocking stone, shown to Master Gervase's own squires (on a day)
      if ('shown' in t && !(typeof t.shown === 'string' && t.shown && t.mentor === STONE_KEEPER)) delete t.shown;
      // his title stands unless another virtue has passed it. A load only puts it right: nothing is told.
      const held = typeof t.title === 'string' && Object.hasOwn(PATHS, t.title) ? t.title : null;
      t.title = titleFor(s.stats, held, t.mentor);
    }
  }
  if ('arc' in s) {
    if (!plain(s.arc)) delete s.arc;
    else {
      for (const id of [...TASKS, 'militia']) if (id in s.arc && !plain(s.arc[id])) delete s.arc[id];
      // the crown is the day it was set on his head (holdCoronation), or `true` from a save that kept no day
      if ('crowned' in s.arc && !(s.arc.crowned === true || (typeof s.arc.crowned === 'string' && s.arc.crowned))) delete s.arc.crowned;
    }
  }
  if ('met' in s && !plain(s.met)) delete s.met;
  // The Farmer's Hand (2026-12-12): Roger the thatcher is Roger the farmer. A save that met the thatcher knows
  // the farmer (what they said to one another of his roof is dropped: he has no roof to lay); the roof's own
  // day goes. No version bump.
  delete s.thatch;
  if (plain(s.folk) && Object.hasOwn(s.folk, 'thatcher')) {
    if (!Object.hasOwn(s.folk, 'farmer') && plain(s.folk.thatcher) && s.folk.thatcher.met) s.folk.farmer = { met: s.folk.thatcher.met };
    delete s.folk.thatcher;
  }
  vetFarm(s.farm);
  // the vow: optional (absent = none sworn) — but never a broken one
  if ('vow' in s) {
    const v = s.vow;
    const ymd = /^\d{4}-\d{2}-\d{2}$/;
    if (!v || typeof v !== 'object' || typeof v.text !== 'string' || !v.text.trim() || !ymd.test(v.begun ?? '')) delete s.vow;
    else {
      if (!v.days || typeof v.days !== 'object' || Array.isArray(v.days)) v.days = {};
      for (const key of ['slips', 'urges', 'instead', 'plans']) if (!Array.isArray(v[key])) v[key] = [];
      if (!Number.isFinite(v.limit) || v.limit < 0) v.limit = 0;
      if (v.candle && !Number.isFinite(Date.parse(v.candle.lit))) delete v.candle;
    }
  }
  // Hollin Cross became the city of Martia (2026-12-07; no version bump): the place's id went from 'hollin' to
  // 'martia' everywhere at once, so a save that left him there says the new id and begins him there (main.js
  // sends a place it does not know home to the hovel)…
  if (plain(s.travel) && s.travel.at === 'hollin') s.travel.at = 'martia';
  // …and a place he has stood in (the dragic's Shadow Step: training.been, vetted above) is the Foregate's new id,
  // never twice…
  if (plain(s.training) && Array.isArray(s.training.been)) s.training.been = [...new Set(s.training.been.map((id) => (id === 'hollin' ? 'martia' : id)))];
  // …and the two lines the GAME wrote into his history with the old name (the horse bought, the dealer met) say
  // the new one. Only those: anything he typed himself — a deed, a note, a talk — is left as he wrote it.
  if (Array.isArray(s.history)) {
    for (const h of s.history) {
      if (h && (h.type === 'purchase' || h.type === 'meeting') && typeof h.questText === 'string') h.questText = h.questText.replace(/ at Hollin Cross$/, ` at ${CONFIG.realm.city}`);
    }
  }
  vetMartia(s); // Martia's part of the save (state.martia), if there is one: its shape made sound (src/state/martiaState.js)
  vetGear(s); // the smith's work he owns and wears (state.gear), if any: a malformed piece dropped (src/state/gear.js)
  return s;
}

// ---------- sleep (the journal's Sleep page; read in sleep.js) ----------
// The cot heals and nothing more: he writes in his journal when he means to be
// in bed and up, and the game asks, after the night, whether he was. A tool
// only — no XP, coin, stamina or streak, and nothing in the history.

export function sleepPlan() {
  return state.sleep.plan ?? null;
}

// bed / wake: 'HH:MM'. False if either is not a time (or they are the same).
export function setSleepPlan(bed, wake) {
  const b = parseHm(bed);
  const w = parseHm(wake);
  if (b === null || w === null || b === w) return false;
  const was = state.sleep.plan;
  if (was && parseHm(was.bed) === b && parseHm(was.wake) === w) return true;
  state.sleep.plan = { bed: hmOf(b), wake: hmOf(w), set: new Date().toISOString() };
  save();
  emit('sleep');
  return true;
}

export function clearSleepPlan() {
  delete state.sleep.plan;
  save();
  emit('sleep');
}

// the night the journal should ask about now ({ night, bed, wake }), or null
export function sleepAsks(now = new Date()) {
  return sleepQuestion(state.sleep, now);
}

// his answer about a night: in bed by the plan's time? up by it? (and, for a no,
// roughly when — 'HH:MM', optional). Written into the sleep log.
export function answerSleep(night, answers) {
  const plan = state.sleep.plan;
  if (!plan || state.sleep.log.some((n) => n.night === night)) return null;
  const entry = nightEntry(night, plan, answers);
  state.sleep.log.push(entry);
  if (!state.sleep.asked || state.sleep.asked < night) state.sleep.asked = night;
  save();
  emit('sleep');
  return entry;
}

// a night he writes down himself (the Sleep page's "Log a night"): bed and up, 'HH:MM' each. Replaces what was
// written of that night before; the log kept in the order of its nights. Pays nothing.
export function logSleep(night, bedHm, wakeHm) {
  const entry = loggedEntry(night, state.sleep.plan, bedHm, wakeHm);
  if (!entry) return null;
  const log = state.sleep.log.filter((n) => nightOfEntry(n) !== night);
  const at = log.findIndex((n) => (nightOfEntry(n) ?? '') > night);
  if (at < 0) log.push(entry);
  else log.splice(at, 0, entry);
  state.sleep.log = log;
  if (!state.sleep.asked || state.sleep.asked < night) state.sleep.asked = night;
  save();
  emit('sleep');
  return entry;
}

// "I don't remember": the night is not asked about again, and nothing is written
export function passSleep(night) {
  if (!state.sleep.asked || state.sleep.asked < night) state.sleep.asked = night;
  save();
  emit('sleep');
}

// Detect date changes since last play. Returns flavor messages for the player.
function rollover() {
  const today = todayStr();
  const messages = [];

  if (state.counters.date !== today) {
    state.daysPlayed += 1;
    state.counters = { date: today, dummyHits: 0, ratsKilled: 0 };
    // the vow: a slip of a day gone by waits to be looked at (said once a day,
    // and never in its own words — it may be read over his shoulder)
    if (state.vow && slipsToLookAt(state.vow).length) {
      messages.push({ text: 'A slip is waiting in your journal, on the Vow page. The vow still stands.', style: '' });
    }
  }
  // a candle lit for the pull, and the game shut before it burned down
  if (tendCandle()) messages.push({ text: 'The candle you lit has burned down. The pull passed.', style: '' });

  if (state.quests.daily.date !== today) {
    const left = turnDailyList(today); // yesterday's deeds come down; the undone wait to be settled
    if (left) {
      messages.push({
        text: left === 1 ? 'A deed left undone yesterday waits in your journal.' : `${left} deeds left undone yesterday wait in your journal.`,
        style: '',
      });
    }
  }

  // a child born in the night (Bonds & Bloodline): told as he wakes
  if (childDue()) {
    const sex = bearChild();
    messages.push({ text: `In the night, ${CONFIG.folk[state.family.wife].name} gave birth to a ${sex}. Mother and child are well.`, style: 'gold' });
  }

  const ws = weekStartStr();
  if (state.quests.weekly.weekStart !== ws) {
    state.quests.weekly = { text: '', completed: false, weekStart: ws };
  }

  const ms = monthStartStr();
  if (state.quests.monthly.monthStart !== ms) {
    state.quests.monthly = { text: '', completed: false, monthStart: ms };
  }

  if (
    state.streak.current > 0 &&
    state.lastQuestDate !== today &&
    state.lastQuestDate !== yesterdayStr()
  ) {
    state.streak.current = 0;
    messages.push({ text: 'The fire died in the night.', style: 'grim' });
  }

  if (state.stamina.date !== today) {
    state.stamina = { current: staminaCap(), date: today }; // a new day: up from the cot, strength back
  } else if (state.stamina.current <= 0) {
    state.stamina.spent = true; // emptied today before the walk home existed — abed all the same
  }

  // the clerk closes every finished month from the day book — nothing to remember, nothing to file
  for (const res of closeMonths()) {
    const v = { fat: 'a strong month', held: 'a steady month', bled: 'a losing month' }[res.roll.verdict];
    if (v) messages.push({ text: `The clerk has closed ${monthLabel(res.roll.month)} — ${v}.`, style: res.roll.verdict === 'fat' ? 'gold' : '' });
    if (res.conquered) {
      messages.push({ text: `${res.conquered.name} — goal won! +${res.xp} Intelligence XP.`, style: 'gold' });
      for (const lvl of res.levelUps) messages.push({ text: `Intelligence rises to level ${lvl}!`, style: 'gold' });
    }
  }

  return messages;
}

// the keys, in one line: a newcomer's first toast
export const KEYS_LINE = 'WASD walk · ' + (REAL_HERO ? 'R toggle jog · H toggle hood · ' : '') + 'Arrows look · Shift run · Space jump · C crouch · Double-tap WASD roll · Click or F swing · E interact · Esc settings & journal';

// The standalone Journal uses the same state and rollover rules. Never
// overwrite a damaged or newer save with a blank world when opening it.
export function loadJournalState(storage) {
  const raw = storage.getItem(SAVE_KEY);
  if (raw !== null) {
    const parsed = parseSave(raw);
    if (!parsed || parsed.saveVersion > CONFIG.saveVersion) throw Error("Unsupported save");
    state = migrate(parsed);
    // No partial writes while the day rolls over (births and candles can save).
    const previous = sealed;
    sealed = true;
    try { rollover(); } finally { sealed = previous; }
  } else {
    state = defaultState();
  }
  journalStorage = storage;
}

export function loadState() {
  const raw = storage().getItem(SAVE_KEY);
  let messages = [];
  if (!raw) {
    state = defaultState();
    // a newcomer's greeting — the opening says both in its own way, so main.js
    // leaves these out when it plays
    messages.push({ text: 'You wake in a humble clearing. Your journal awaits (Esc, then Journal).', style: '', greeting: true });
    messages.push({ text: KEYS_LINE, style: '', greeting: true });
  } else {
    try {
      state = migrate(JSON.parse(raw));
      messages = rollover();
    } catch (error) {
      if (release?.account.accountInfo) throw error;
      // a corrupt save should never brick the game
      state = defaultState();
      messages.push({ text: 'Your save could not be read, so a fresh one begins.', style: 'grim' });
    }
  }
  // the two wear hooks (src/state/gear.js blowLanded / blowTaken) reach the live save through these
  bindGear({ getState, save, emit });
  // a piece won before it could be given — the boar's or the bandits' work finished in a save older than the
  // smith's work, or the club's ladder beaten — is given now, once (grantWon gives one row however often asked)
  // (and told, once, in the load's own words: RULINGS R32)
  for (const which of owedWon(state)) if (grantWon(state, which)) messages.push({ text: wonNotice(which), style: 'gold' });
  state.lastPlayedAt = new Date().toISOString();
  save();
  return { messages };
}

// The game left open past midnight (a class, a show, a tab left up): the new day is
// turned as a load would turn it — yesterday's deeds come down and what was set
// ahead for today goes up (its reminders and its lock with it), the stamina, the
// streak's fire, the week, the month. Returns the day's words, or null while it is
// still the day the save last turned (counters.date, rollover's own mark).
export function turnTheDay() {
  if (!state || state.counters.date >= todayStr()) return null; // (a clock set back — a time zone crossed westward — turns nothing)
  const messages = rollover();
  state.lastPlayedAt = new Date().toISOString();
  save();
  emit('day');
  emit('stamina');
  emit('farm');
  return messages;
}

// ---------- the opening ----------

// A save begun from nothing owes its player the opening (src/ui/intro.js: the
// dream, the waking, the oath). The flag is dropped once that has been played
// through or skipped. A save without it — every older one — owes nothing.
export function introOwed() {
  return state.introOwed === true;
}

export function introDone() {
  if (!state.introOwed) return;
  delete state.introOwed;
  save();
}

// ---------- introductions ----------

// The villagers who have said who they are (main.js: the miller, the first
// time he is come near). `met` is absent on a save that has met no one — a
// blank one and every older one alike — so each is introduced once.
export function hasMet(who) {
  return state.met?.[who] === true;
}

export function meet(who) {
  if (hasMet(who)) return;
  state.met = { ...state.met, [who]: true };
  save();
}

// No daily deed has ever been logged: the fire has never once been lit.
export function noDeedYet() {
  return state.streak.best === 0 && !state.history.some((h) => h.type === 'daily');
}

// ---------- stats, coins ----------

export function xpToNext(statKey) {
  return CONFIG.xpPerLevel * state.stats[statKey].level;
}

export function totalLevels() {
  return Object.values(state.stats).reduce((a, s) => a + s.level, 0);
}

export function addXp(statKey, amount) {
  const st = state.stats[statKey];
  st.xp += amount;
  const levelUps = [];
  while (st.xp >= CONFIG.xpPerLevel * st.level) {
    st.xp -= CONFIG.xpPerLevel * st.level;
    st.level += 1;
    levelUps.push(st.level);
  }
  state.rank = rankForTotalLevels(totalLevels());
  // the crown is earned, not scheduled: reaching King IS the Coronation
  const crowned = state.rank === 'King' && !state.coronationAt;
  if (crowned) {
    state.coronationAt = new Date().toISOString();
    state.history.push({
      date: todayStr(),
      questText: 'The Coronation — crowned sovereign of the realm',
      statTrained: null,
      type: 'coronation',
    });
  }
  // a virtue that has passed the one his title is of takes the title (told, and kept in the history)
  const titled = retitle();
  save();
  emit('stats');
  if (titled) emit('title');
  if (crowned) emit('coronation');
  return levelUps;
}

export function addCoins(n) {
  state.coins += n;
  save();
  emit('coins');
}

// Coins paid for something that is not a ware (the blimp's fare): taken only
// if the purse holds them, never below nothing. No history entry — a fare is a
// ride, not a purchase. → { ok: true } | { ok: false, why: 'coins', have }
export function spendCoins(n) {
  const price = Math.max(0, Math.round(Number(n) || 0)); // (never NaN: a NaN fare would empty the purse into NaN)
  if (state.coins < price) return { ok: false, why: 'coins', have: state.coins };
  state.coins -= price;
  save();
  emit('coins');
  return { ok: true };
}

// ---------- stamina ----------

// today's deeds on the board (none, once the day has turned under an open game)
export function dailyDeeds() {
  const d = state.quests.daily;
  return d.date === todayStr() ? d.deeds : [];
}

// the day is claimed by its FIRST deed done: the streak, the fire and the
// stamina refill hang on this — the day's further deeds pay XP and coins only
export function dailyDoneToday() {
  return dailyDeeds().some((q) => q.completed);
}

export function staminaCap() {
  return dailyDoneToday() ? CONFIG.stamina.questCap : CONFIG.stamina.baseCap;
}

// Spent for the day: the pool ran dry, he walked home to his cot, and play
// resumes on the morrow. Set the moment the pool hits nought; a new day's
// stamina (rollover) clears it — and so does the daily, posted from his bed.
// Nothing else refills a spent pool.
export function staminaSpent() {
  return state.stamina.spent === true;
}

function markIfSpent() {
  if (state.stamina.current <= 0) state.stamina.spent = true;
}

// the legs' toll: takes what it can, down to nought, and never refuses
export function drainStamina(n) {
  const take = Math.min(n, state.stamina.current);
  if (take <= 0) return;
  state.stamina.current -= take;
  markIfSpent();
  save();
  emit('stamina');
}

export function spendStamina(cost) {
  if (state.stamina.current < cost) return false;
  state.stamina.current -= cost;
  markIfSpent();
  save();
  emit('stamina');
  return true;
}

// ---------- quests ----------

// A deed may train more than one virtue — a tennis match with a client is
// Athleticism and Influence both. Its XP is shared evenly among the virtues
// named (the odd points to those named first), so naming more never pays more.
export function shareXp(total, keys) {
  const each = Math.floor(total / keys.length);
  const odd = total - each * keys.length;
  return keys.map((stat, i) => ({ stat, xp: each + (i < odd ? 1 : 0) }));
}

// one key or a list → the virtues named, each once, in the order given
function virtueList(virtues) {
  const keys = [].concat(virtues ?? []).filter((k) => k in STAT_NAMES);
  return [...new Set(keys)];
}

// the virtues a deed in the history trained (older deeds name only one)
export function deedVirtues(h) {
  return h.virtues ?? (h.statTrained ? [h.statTrained] : []);
}

// The reward of a quest done: its deed written in the history, its coins, and
// its XP shared among the virtues. Returns { xp, coins, gains }, gains being
// one { stat, xp, levelUps } per virtue.
function rewardQuest(type, text, keys, reward, extra = {}) {
  state.coins += reward.coins;
  state.history.push({
    date: todayStr(),
    questText: text,
    statTrained: keys[0], // the virtue named first
    ...(keys.length > 1 ? { virtues: keys } : {}),
    type,
    ...extra,
  });
  const gains = shareXp(reward.xp, keys).map((g) => ({ ...g, levelUps: addXp(g.stat, g.xp) })); // addXp saves + emits
  emit('quests');
  return { xp: reward.xp, coins: reward.coins, gains };
}

// ---------- the calendar (2026-12-02) ----------
//
// The owner: "create a calendar system … have the user create the tasks in the
// hour of the calendar instead of just saying it in general". A daily deed is
// set on the journal's calendar (its Deeds page), at an hour of a day:
//   { text, completed, hour?, where?, plan?, virtues?, missed? }
//   hour    0–23, its hour on the calendar. Absent: not yet given one (the
//           opening's oath, a deed carried over, one posted before the calendar)
//   where   the place, shown under the deed in its box (optional)
//   plan    the two in words ("at 3 PM, at the library"), written whenever the
//           hour or the place is set — for all that reads a deed's when & where
//           (Mabel, the wright, Left Undone, the Tome's Pattern)
//   virtues named when it is set (the Sage, or the player): its colour on the
//           calendar, and the virtues it trains when it is done
// Deeds set on a day after today wait in `quests.ahead` { 'YYYY-MM-DD': [deed] }
// and come onto the board when their day does (absent = none). Every field is
// optional: no saveVersion bump.

const dayAfter = (ymd, n) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + n));
};

// the days the calendar offers: today and the CONFIG.quests.calendarDays − 1 after it
export function calendarDays() {
  const today = todayStr();
  return Array.from({ length: CONFIG.quests.calendarDays }, (_, i) => dayAfter(today, i));
}

// the deeds set on a day (today's list for today; none for a day gone by)
export function deedsOn(date) {
  const today = todayStr();
  if (date === today) return dailyDeeds();
  if (date > today) return state.quests.ahead?.[date] ?? [];
  return [];
}

// the list a deed for `date` goes on — made if need be; null past the calendar or before today
function listFor(date) {
  const today = todayStr();
  if (date === today) {
    if (state.quests.daily.date !== today) turnDailyList(today);
    return state.quests.daily.deeds;
  }
  if (date < today || date > calendarDays().at(-1)) return null;
  state.quests.ahead ??= {};
  return (state.quests.ahead[date] ??= []);
}

// a deed on a day, by its place in the day's list or by the deed itself
function deedAt(date, which) {
  const list = deedsOn(date);
  const q = typeof which === 'number' ? list[which] : list.includes(which) ? which : null;
  return q && !q.completed ? q : null;
}

// a day ahead left with nothing on it is dropped from the save
function tidyAhead() {
  const a = state.quests.ahead;
  if (!a) return;
  for (const [day, list] of Object.entries(a)) if (!list.length) delete a[day];
  if (!Object.keys(a).length) delete state.quests.ahead;
}

// A deed's time on the calendar (2026-12-03, "like Google Calendar"): `at`, its
// start in minutes from midnight on a quarter hour, and `mins`, how long it is
// set for (a quarter hour to CONFIG.quests.maxMinutes, never past midnight).
// `hour` (its start's hour) is written beside them for whatever reads only that.
// A deed set before lengths came has only `hour`: it starts on the hour and is
// an hour long. Returns { at, mins }, or null for a deed with no time.
export function deedTime(q) {
  const at = Number.isInteger(q?.at) ? q.at : Number.isInteger(q?.hour) ? q.hour * 60 : null;
  if (at === null) return null;
  return { at, mins: Number.isInteger(q.mins) ? q.mins : CONFIG.rewards.daily.minutes };
}

// what a daily deed pays in XP: CONFIG.rewards.daily.xpPer15 for each quarter hour it is
// set for (an hour is 20), or for `minutes` if it has no length
export function deedXp(q) {
  const D = CONFIG.rewards.daily;
  const mins = Number.isInteger(q?.mins) ? q.mins : D.minutes;
  return D.xpPer15 * Math.max(1, Math.round(mins / CONFIG.quests.quarter));
}

// Minutes a deed takes of the day's 16 hours. No length — not yet given a time,
// or only an hour from before lengths — counts as the daily default, the same
// hour deedXp pays for.
export function deedLoad(q) {
  return Number.isInteger(q?.mins) ? q.mins : CONFIG.rewards.daily.minutes;
}

export function dayLoad(list) {
  return (list ?? []).reduce((n, q) => n + deedLoad(q), 0);
}

// minutes a deed would take once the calendar has fitted its start and length
export function deedSpan({ at = null, hour = null, mins = null } = {}) {
  const start = Number.isFinite(at) ? at : Number.isInteger(hour) && hour >= 0 && hour < 24 ? hour * 60 : null;
  if (start === null) return CONFIG.rewards.daily.minutes;
  return fitTime(start, mins).mins;
}

export function dayRoom(list, except = null) {
  const cap = CONFIG.quests.dayMinutes;
  const used = dayLoad((list ?? []).filter((q) => q !== except));
  return { cap, used, left: Math.max(0, cap - used) };
}

export function fitsDay(list, minutes, except = null) {
  return dayLoad((list ?? []).filter((q) => q !== except)) + minutes <= CONFIG.quests.dayMinutes;
}

export function dayCapWords() {
  const m = CONFIG.quests.dayMinutes;
  if (m % 60 === 0) {
    const h = m / 60;
    return `${h} hour${h === 1 ? '' : 's'}`;
  }
  return lengthLabel(m);
}

// "Today’s board is full (16 hours). 30 min left." — or, with nothing left, no second sentence.
export function dayFullWords(left, { today = false, name = 'That day' } = {}) {
  const who = today ? 'Today’s board' : `${name}’s board`;
  const full = `${who} is full (${dayCapWords()})`;
  if (left <= 0) return `${full}.`;
  return `${full}. ${lengthLabel(left)} left.`;
}

// a start and a length made good: on quarter hours, inside the day, no longer than the most
function fitTime(at, mins) {
  const Q = CONFIG.quests.quarter;
  let a = Math.round(at / Q) * Q;
  a = Math.min(Math.max(a, 0), 1440 - Q);
  let m = Math.round((Number.isFinite(mins) ? mins : CONFIG.rewards.daily.minutes) / Q) * Q;
  m = Math.min(Math.max(m, Q), CONFIG.quests.maxMinutes, 1440 - a);
  return { at: a, mins: m };
}

// set (or, with no start, take away) a deed's time and place, and its plan with
// them. `hour` stands for a start on the hour; `where` left undefined keeps the place.
function setWhen(q, { at = null, hour = null, mins = null, where } = {}) {
  const start = Number.isFinite(at) ? at : Number.isInteger(hour) && hour >= 0 && hour < 24 ? hour * 60 : null;
  if (start === null) {
    for (const k of ['at', 'mins', 'hour', 'where', 'plan']) delete q[k];
    return;
  }
  const t = fitTime(start, mins ?? (Number.isInteger(q.mins) ? q.mins : null));
  const w = where === undefined ? q.where ?? '' : tidyWhere(where);
  q.at = t.at;
  q.mins = t.mins;
  q.hour = Math.floor(t.at / 60);
  if (w) q.where = w;
  else delete q.where;
  q.plan = deedPlan(t.at, w);
  delete q.reminded; // a deed moved is reminded of afresh
  learnWhere(w);
}

// Another deed on the calendar: today's list (or a day ahead), at a time and for a
// length (`at` in minutes, or `hour`; `mins`), at a place, with its virtues if they
// are already known. Returns the deed, or null (blank words, a day off the
// calendar, or a day that would go past CONFIG.quests.dayMinutes).
export function postDaily(text, { date = todayStr(), at = null, hour = null, mins = null, where = '', virtues = null } = {}) {
  const t = String(text ?? '').trim();
  if (!t) return null;
  const list = listFor(date);
  if (!list || !fitsDay(list, deedSpan({ at, hour, mins }))) {
    tidyAhead();
    return null;
  }
  const q = { text: t, completed: false };
  setWhen(q, { at, hour, mins, where });
  const keys = virtueList(virtues);
  if (keys.length) q.virtues = keys;
  list.push(q);
  save();
  emit('quests');
  return q;
}

// give an undone deed its time and place, or move it, or change how long it is
// (`at` or `hour`; `mins` left out keeps its length; `where` left out keeps its place)
export function scheduleDeed(date, which, { at = null, hour = null, mins = null, where } = {}) {
  const q = deedAt(date, which);
  if (!q || !(Number.isFinite(at) || Number.isInteger(hour))) return false;
  const span = deedSpan({ at, hour, mins: mins ?? (Number.isInteger(q.mins) ? q.mins : null) });
  if (!fitsDay(deedsOn(date), span, q)) return false;
  setWhen(q, { at, hour, mins, where });
  save();
  emit('quests');
  return true;
}

// an undone deed renamed: only its words change (its time, place and virtues kept);
// the lock's line written for the old words is let go. Blank words are refused.
export function renameDeed(date, which, text) {
  const q = deedAt(date, which);
  const t = String(text ?? '').trim().slice(0, 120);
  if (!q || !t) return false;
  if (t === q.text) return true;
  q.text = t;
  delete q.quote;
  save();
  emit('quests');
  return true;
}

// the virtues an undone deed trains — its colour on the calendar (the Sage's
// verdict when it is set, or the player's own choice); an empty list unnames it
export function nameDeedVirtues(date, which, virtues) {
  const q = deedAt(date, which);
  if (!q) return false;
  const keys = virtueList(virtues);
  if (keys.length) q.virtues = keys;
  else delete q.virtues;
  save();
  emit('quests');
  return true;
}

// a deed set in error is taken down — never one already done
export function removeDeed(date, index) {
  if (date === todayStr()) return removeDaily(index);
  const list = deedsOn(date);
  if (!list[index] || list[index].completed) return false;
  list.splice(index, 1);
  tidyAhead();
  save();
  emit('quests');
  return true;
}

// ---------- the week ahead (2026-12-07) ----------
// The owner: "make it so you can schedule your tasks in advance for the week."
// An undone deed may be moved to another day of the calendar, and a deed may be
// set on several days at once (each copy a deed of its own, paid on its own day).

// move an undone deed to another day of the calendar, keeping its time, length,
// place and virtues. Returns the deed on its new day, or null (a day off the
// calendar, the day it is on, a deed done, or a day that would go past 16 hours).
export function moveDeedDay(from, which, to) {
  if (from === to) return null;
  const q = deedAt(from, which);
  const target = q ? listFor(to) : null;
  if (!q || !target || !fitsDay(target, deedLoad(q))) {
    tidyAhead();
    return null;
  }
  const list = deedsOn(from);
  list.splice(list.indexOf(q), 1);
  delete q.reminded; // its reminders are given afresh on its new day
  delete q.missed; // a deed set ahead has not slipped
  target.push(q);
  tidyAhead();
  save();
  emit('quests');
  return q;
}

// the same deed set again on each of `days` (at its time, for its length, at its
// place, training its virtues). A day off the calendar, a day gone by, a day
// that already has the same words at the same time, or a day that would go past
// 16 hours is passed over. Returns { set: [days], skipped: [days], full: [days] }.
export function repeatDeed(date, which, days) {
  const q = deedsOn(date)[typeof which === 'number' ? which : deedsOn(date).indexOf(which)];
  const out = { set: [], skipped: [], full: [] };
  if (!q) return out;
  const t = deedTime(q);
  const same = (d) => d.text.toLowerCase() === q.text.toLowerCase() && JSON.stringify(deedTime(d)) === JSON.stringify(t);
  const span = deedLoad(q);
  for (const day of new Set(days)) {
    if (day === date) continue;
    const list = listFor(day);
    if (!list || list.some(same)) {
      out.skipped.push(day);
      continue;
    }
    if (!fitsDay(list, span)) {
      out.full.push(day);
      continue;
    }
    const copy = { text: q.text, completed: false };
    if (t) setWhen(copy, { at: t.at, mins: t.mins, where: q.where ?? '' });
    if (q.virtues?.length) copy.virtues = [...q.virtues];
    list.push(copy);
    out.set.push(day);
  }
  tidyAhead();
  if (out.set.length) {
    save();
    emit('quests');
  }
  return out;
}

// ---------- the deed's hour (2026-12-03) ----------
//
// The owner: "add a reminder when a deed's hour comes and make it so you cant play
// the game during that hour unless you are at school in the game". These only READ
// the day's list and keep two small notes on a deed (`reminded`, `quote`, both
// optional — no saveVersion bump); main.js locks the game and ui/lock.js shows it.

const minutesOf = (now) => now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

// The deed whose time is running now — set for today, not done — or null. When
// two overlap, the one begun first. { deed, index, at, mins }
export function lockingDeed(now = new Date()) {
  const m = minutesOf(now);
  let found = null;
  dailyDeeds().forEach((q, index) => {
    const t = !q.completed && deedTime(q);
    if (!t || m < t.at || m >= t.at + t.mins) return;
    if (!found || t.at < found.at) found = { deed: q, index, ...t };
  });
  return found;
}

// The reminders owed now: a deed starting within CONFIG.lock.ahead minutes ('soon'),
// or begun and still running ('now'), each said once (`reminded` on the deed).
export function remindersDue(now = new Date()) {
  const m = minutesOf(now);
  const out = [];
  dailyDeeds().forEach((q, index) => {
    const t = !q.completed && deedTime(q);
    if (!t) return;
    if (m >= t.at && m < t.at + t.mins) {
      if (q.reminded !== 'now') out.push({ deed: q, index, kind: 'now', ...t });
    } else if (m < t.at && m >= t.at - CONFIG.lock.ahead && !q.reminded) {
      out.push({ deed: q, index, kind: 'soon', ...t });
    }
  });
  return out;
}

// a reminder said ('soon' or 'now'), kept so a reload does not say it again
export function markReminded(q, kind) {
  if (!dailyDeeds().includes(q)) return;
  q.reminded = kind;
  save();
}

// the lock's line of encouragement for a deed, kept on it once written
export function keepDeedQuote(q, text) {
  if (!dailyDeeds().includes(q) || !text) return;
  q.quote = String(text).slice(0, 300);
  save();
}

// ---------- left undone (the morning's settling) ----------
//
// A deed posted and not done no longer simply vanishes at midnight: it waits
// at the board, in `quests.unfinished`, for the player to choose what becomes
// of it — carried to today, made smaller, or let go. None of the three costs
// anything; the point is that a miss is looked at, not lost. Each choice (and
// the reason, if one was given) is kept in `misses` for the pattern line.
// Both fields are optional: absent = none (no saveVersion bump).

export const MISS_REASONS = {
  big: 'Too big',
  forgot: 'Forgot',
  time: 'No time',
  want: 'Didn’t want to',
};

// the day turns over today's list: the undone go to wait in the journal (once
// each — the same words are not listed twice), and the list starts with what
// was set ahead for the new day. A day set ahead that went by unopened was
// never done either: its deeds wait too. Returns how many were newly left waiting.
function turnDailyList(today) {
  archiveCalendar(state, today, deedTime);
  const old = state.quests.daily;
  const waiting = state.quests.unfinished ?? [];
  let left = 0;
  const leave = (d, from) => {
    if (d.completed || !d.text || waiting.some((u) => u.text === d.text)) return;
    // `days`: how many days these words have now gone undone. The plan it had
    // (when and where) goes with it, to be looked at — not carried on; its
    // virtues go too, and keep its colour if it is carried
    waiting.push({
      text: d.text,
      from,
      days: (d.missed ?? 0) + 1,
      ...(d.plan ? { plan: d.plan } : {}),
      ...(d.virtues?.length ? { virtues: d.virtues } : {}),
    });
    left += 1;
  };
  for (const d of old.deeds ?? []) leave(d, old.date);
  const ahead = state.quests.ahead ?? {};
  for (const day of Object.keys(ahead).sort()) {
    if (day < today) for (const d of ahead[day]) leave(d, day);
  }
  const coming = [];
  let used = 0;
  for (const d of ahead[today] ?? []) {
    const n = deedLoad(d);
    if (used + n > CONFIG.quests.dayMinutes) break;
    coming.push(d);
    used += n;
  }
  for (const day of Object.keys(ahead)) if (day <= today) delete ahead[day];
  tidyAhead();
  if (waiting.length) state.quests.unfinished = waiting;
  state.quests.daily = { date: today, deeds: coming };
  return left;
}

export function unfinishedDeeds() {
  return state.quests.unfinished ?? [];
}

// Settle one deed left undone. fate: 'carry' (onto today's list as it was),
// 'shrink' (onto today's list as `text`, a smaller first piece of it) or 'let'
// (let go). `reason` is a key of MISS_REASONS, or nothing. Returns false — and
// changes nothing — when a shrink is blank or unchanged, or today's 16 hours
// would not hold another hour (a carried or smaller deed has no length yet).
export function settleUnfinished(index, fate, { text = '', reason = null } = {}) {
  const list = unfinishedDeeds();
  const u = list[index];
  if (!u || !['carry', 'shrink', 'let'].includes(fate)) return false;
  const today = todayStr();
  if (fate !== 'let') {
    if (state.quests.daily.date !== today) turnDailyList(today);
    if (!fitsDay(state.quests.daily.deeds, CONFIG.rewards.daily.minutes)) return false;
    const t = fate === 'shrink' ? text.trim() : u.text;
    if (!t || (fate === 'shrink' && t === u.text)) return false;
    // carried, it remembers the days it has gone undone; made smaller, it starts afresh.
    // Either way it keeps its virtues (its colour): a smaller piece of a deed trains
    // what the deed did. It comes without an hour, and is given one on the calendar.
    const kept = u.virtues?.length ? { virtues: u.virtues } : {};
    state.quests.daily.deeds.push(fate === 'carry' ? { text: t, completed: false, missed: u.days, ...kept } : { text: t, completed: false, ...kept });
  }
  list.splice(index, 1);
  if (!list.length) delete state.quests.unfinished;
  state.misses ??= [];
  state.misses.push({
    date: u.from,
    text: u.text,
    fate,
    ...(reason && reason in MISS_REASONS ? { reason } : {}),
    ...(fate === 'shrink' ? { into: text.trim() } : {}),
    ...(u.plan ? { planned: true } : {}),
    ...(u.virtues?.length ? { virtues: u.virtues } : {}), // what it would have trained (kept for a pattern by virtue)
  });
  save();
  emit('quests');
  return true;
}

// The pattern of the last `days` days, for the Tome: daily deeds done against
// deeds left undone (each day a deed went undone counts once — settled, or still
// waiting at the board), split by whether they had a when & where; what the deeds
// done trained; and why the undone went undone. Read-only; nothing in it is paid.
export function dailyPattern(days = 30, now = new Date()) {
  const since = new Date(now);
  since.setDate(since.getDate() - days);
  const from = todayStr(since);
  const out = { days, done: 0, undone: 0, planned: { done: 0, undone: 0 }, unplanned: { done: 0, undone: 0 }, trained: {}, reasons: missReasons(days, now) };
  for (const h of state.history) {
    if (h.type !== 'daily' || h.date < from) continue;
    out.done += 1;
    out[h.planned ? 'planned' : 'unplanned'].done += 1;
    for (const k of deedVirtues(h)) out.trained[k] = (out.trained[k] ?? 0) + 1;
  }
  const undone = [...(state.misses ?? []).filter((m) => m.date >= from), ...unfinishedDeeds().filter((u) => u.from >= from).map((u) => ({ planned: !!u.plan }))];
  for (const m of undone) {
    out.undone += 1;
    out[m.planned ? 'planned' : 'unplanned'].undone += 1;
  }
  return out;
}

// why deeds have gone undone of late: { big: 3, forgot: 1, … } over the last `days`
export function missReasons(days = 30, now = new Date()) {
  const since = new Date(now);
  since.setDate(since.getDate() - days);
  const from = todayStr(since);
  const tally = {};
  for (const m of state.misses ?? []) {
    if (m.reason && m.date >= from) tally[m.reason] = (tally[m.reason] ?? 0) + 1;
  }
  return tally;
}

// The calendar's quick places learn his own from the places he sets (state.planChips
// .where: newest first; absent = none learned — no saveVersion bump). Kept in the
// save, not the device: they are his life's. (`planChips.when`, learned by the
// when & where box before the calendar, is still read by the vow's if-then plans.)
function learnWhere(where) {
  if (!where) return;
  const c = (state.planChips ??= { when: [], where: [] });
  c.where = learnChip(c.where ?? [], where);
}

// the places the calendar offers: his own first, then the defaults — once each
// ("the courts" and "at the courts" are one place)
export function whereChips() {
  const bare = (w) => w.toLowerCase().replace(/^at\s+/, '');
  const out = [];
  for (const w of [...(state.planChips?.where ?? []), ...DEFAULT_WHERE]) if (!out.some((x) => bare(x) === bare(w))) out.push(w);
  return out.slice(0, CHIPS_SHOWN);
}

// a deed posted in error is taken down — never one already done
export function removeDaily(index) {
  const deeds = dailyDeeds();
  if (!deeds[index] || deeds[index].completed) return false;
  deeds.splice(index, 1);
  save();
  emit('quests');
  return true;
}

// `index` picks the deed; left out, the first one still waiting. `virtues`
// left empty, the deed is done as training the virtues it was set with.
export function completeDaily(virtues, index = dailyDeeds().findIndex((d) => !d.completed)) {
  const q = dailyDeeds()[index];
  if (!q || q.completed) return null;
  let keys = virtueList(virtues);
  if (!keys.length) keys = virtueList(q.virtues);
  if (!keys.length) return null;
  const today = todayStr();
  const first = !dailyDoneToday(); // the deed that claims the day
  q.completed = true;
  q.virtues = keys;

  if (first) {
    if (state.lastQuestDate === yesterdayStr()) state.streak.current += 1;
    else if (state.lastQuestDate !== today) state.streak.current = 1;
    state.streak.best = Math.max(state.streak.best, state.streak.current);
    state.lastQuestDate = today;
    // the refill (with any Well-Rested bonus) — even from the cot, spent: the
    // deed gets him up again (a fresh pool carries no `spent` flag)
    state.stamina = { current: staminaCap(), date: today };
  }
  // `planned`: it had a when & where — the Tome's pattern weighs whether plans help.
  // It pays by its length (deedXp); the coins are the same for every deed.
  const reward = { xp: deedXp(q), coins: CONFIG.rewards.daily.coins };
  return { ...rewardQuest('daily', q.text, keys, reward, q.plan ? { planned: true } : {}), first };
}

export function postWeekly(text) {
  const t = text.trim();
  if (!t) return;
  state.quests.weekly = { text: t, completed: false, weekStart: weekStartStr() };
  save();
  emit('quests');
}

// the week's bounty, posted in error or outgrown, is taken down — never one already done.
// The board is then bare for another to be posted this week.
export function removeWeekly() {
  const q = state.quests.weekly;
  if (!q.text || q.completed) return false;
  state.quests.weekly = { text: '', completed: false, weekStart: weekStartStr() };
  save();
  emit('quests');
  return true;
}

export function completeWeekly(virtues) {
  const keys = virtueList(virtues);
  const q = state.quests.weekly;
  if (!q.text || q.completed || !keys.length) return null;
  q.completed = true;
  return rewardQuest('weekly', q.text, keys, CONFIG.rewards.weekly);
}

export function postMonthly(text) {
  const t = text.trim();
  if (!t) return;
  state.quests.monthly = { text: t, completed: false, monthStart: monthStartStr() };
  save();
  emit('quests');
}

// the month's campaign, posted in error or outgrown, is taken down — never one already done.
// The board is then bare for another to be posted this month.
export function removeMonthly() {
  const q = state.quests.monthly;
  if (!q.text || q.completed) return false;
  state.quests.monthly = { text: '', completed: false, monthStart: monthStartStr() };
  save();
  emit('quests');
  return true;
}

export function completeMonthly(virtues) {
  const keys = virtueList(virtues);
  const q = state.quests.monthly;
  if (!q.text || q.completed || !keys.length) return null;
  q.completed = true;
  return rewardQuest('monthly', q.text, keys, CONFIG.rewards.monthly);
}

export function setEpicText(text) {
  state.quests.epic.text = text.trim();
  save();
  emit('quests');
}

export function setEpicProgress(pct) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  if (clamped === state.quests.epic.progressPct) return;
  state.quests.epic.progressPct = clamped;
  state.history.push({
    date: todayStr(),
    questText: state.quests.epic.text,
    statTrained: null,
    type: 'epic',
    progressPct: clamped,
  });
  save();
  emit('quests');
}

// ---------- the goods he owns (weapons and home comforts; the peddler who sold them is gone) ----------

const handItems = () => CONFIG.shop.items.filter((i) => i.category === 'hand');

// before the chest, the best weapon owned was always in hand
function bestOwnedWeapon(owned) {
  let best = { id: 'stick', tier: 0 };
  for (const item of handItems()) if (owned.includes(item.id) && item.tier > best.tier) best = item;
  return best.id;
}

function rankIndex(title) {
  return CONFIG.ranks.findIndex((r) => r.title === title);
}

export function ownsItem(id) {
  return state.shop.owned.includes(id);
}

// ---------- the chest by the cot ----------

// every weapon the player can take up: the stick, plus whatever gear is owned
export function ownedWeapons() {
  return [CONFIG.chest.stick, ...handItems().filter((i) => ownsItem(i.id))];
}

export function wieldedWeapon() {
  return ownedWeapons().find((w) => w.id === state.chest.wielded) ?? CONFIG.chest.stick;
}

// take up a weapon from the rack; the one in hand goes back on its pegs
export function wieldWeapon(id) {
  if (!ownedWeapons().some((w) => w.id === id)) return false;
  state.chest.wielded = id;
  delete state.chest.hungUp; // taken down from the rack, it is in hand; the one held goes on the rack
  save();
  emit('chest');
  return true;
}

// The peg rack by the door holds every weapon not in hand; `hungUp` puts
// the one in hand there too (empty hands — no swing), until one is taken down. `chest.hungUp` is absent while it is in hand,
// so no older save needs a migration.
export function weaponHungUp() {
  return !!state.chest.hungUp;
}

export function hangUpWeapon(hung) {
  if (hung) state.chest.hungUp = true;
  else delete state.chest.hungUp;
  save();
  emit('chest');
}

// one loaf out of the larder; the caller heals (state knows nothing of HP)
export function eatLoaf() {
  if (state.chest.loaves <= 0) return false;
  state.chest.loaves -= 1;
  save();
  emit('chest');
  return true;
}

// ---------- the smith's work (Martia's smithy): what his blade, armor and barding are made of ----------
// The rules and every number are src/state/gear.js's (pure); these are the MUTATORS the smith's panel calls
// (RULINGS R4: src/martia/smith.js and src/ui/smith.js import them; no other district does). Each answers
// { ok: true, … } or { ok: false, why, … } — never a boolean — and, when it changed anything, ends
// `save(); emit('gear')` (R3: main.js re-runs applyPurchases() and ascent.js dress() on that reason). Coins go
// through spendCoins (→ { ok: false, why: 'coins', have } — the price is added to that answer). The refusals:
//   canBuy's own, in its order — 'unknown' (no such slot, metal, row or piece) · 'grade' (above rare: never sold)
//   · 'rank' (+ need) · 'horse' · 'coins' (+ have, price) — and these: 'none' (nothing worn there to work on) ·
//   'won' (a won piece is never re-forged) · 'same' (re-forged into the metal it is) · 'keen' (the edge is whole,
//   or its metal keeps no edge to lose) · 'whole' (the armor is in full repair; barding takes no wear) · 'blade' (a
//   sword or mace is never put by: another is worn in its place).
// History: a piece bought or re-forged writes one 'purchase' line, naming its grade and never its metal (the top
// grades' metal names are placeholders: gear.js); honing and mending write none (as the blimp's fare writes none).

const GEAR_NOUN = { sword: 'a sword', mace: 'a mace', armor: 'armor', barding: 'horse armor' };
const boughtLine = (slot, mat) => {
  const grade = materialById(mat).grade;
  const what = slot === 'sword' || slot === 'mace' ? `${/^[aeiou]/.test(grade) ? 'an' : 'a'} ${grade} ${slot}` : `${grade} ${GEAR_NOUN[slot]}`;
  return `Bought ${what} from the smith in ${CONFIG.realm.city}`;
};
const gearChanged = () => {
  save();
  emit('gear');
};

// a row of his by id — or HIS OLD BLADE of a form (gear.js oldBlade: the form owned and no row of its slot at all;
// id = 'sword' / 'mace', soft steel at sharp 0, gearRows' virtual row) as { virtual: true, slot, mat: 'soft-steel',
// sharp: 0 }. Once a row of that slot exists the old blade is gone: never a soft-steel blade that comes back.
function gearRowById(id) {
  const row = Array.isArray(state.gear?.items) ? state.gear.items.find((r) => r?.id === id) : null;
  if (row) return row;
  if (formOf(id) && oldBlade(state, id)) return { virtual: true, slot: id, mat: 'soft-steel', sharp: 0 };
  return null;
}
// the virtual row made real (the first smith service writes it, once: gear.js keepOldBlade), worn, the form left
// where it is in the hand
const realRow = (row) => (row.virtual ? keepOldBlade(state, row.slot, { wear: true }) : row);

// Buy a new piece at the smith's: `slot` 'sword' | 'mace' | 'armor' | 'barding', `mat` a material id. A sword or
// mace follows §5 "Forms" to the letter: the rank gate kept, the form added to shop.owned if absent, the row worn
// and put in his hand. → { ok: true, row, price } or a refusal (canBuy's).
export function buyGear(slot, mat) {
  const can = canBuy(state, slot, mat);
  if (!can.ok) return can;
  const paid = spendCoins(can.price);
  if (!paid.ok) return { ...paid, price: can.price };
  const row = addGearRow(state, slot, mat);
  state.history.push({ date: todayStr(), questText: boughtLine(slot, mat), statTrained: null, type: 'purchase' });
  gearChanged();
  return { ok: true, row, price: can.price };
}

// Wear a piece he owns (by its row id) in its slot, in place of the one worn there. Which metal a form is made of
// is changed here; what is in his hand is not (that is the chest's). A form's virtual row (id 'sword' / 'mace',
// his old blade) is there only while no row of its slot exists, so it is worn already: wearing it changes nothing.
// → { ok: true, row } or 'unknown'.
export function wearGear(id) {
  const row = gearRowById(id);
  if (!row) return { ok: false, why: 'unknown' };
  if (row.virtual) return { ok: true, row };
  if (state.gear.worn[row.slot] === row.id) return { ok: true, row };
  state.gear.worn[row.slot] = row.id;
  gearChanged();
  return { ok: true, row };
}

// Put by the armor or the horse armor worn (kept, not worn): he goes without. A sword or mace is never put by
// ('blade'): another of his is worn in its place (wearGear) — a blade put by once gave back his old soft-steel
// blade, again and again (the review's economy-1, RULINGS R43). → { ok: true, row } or 'unknown' / 'blade' / 'none'.
export function putByGear(slot) {
  if (!SLOTS.includes(slot)) return { ok: false, why: 'unknown' };
  if (slot === 'sword' || slot === 'mace') return { ok: false, why: 'blade' };
  const row = wornRow(state, slot);
  if (!row) return { ok: false, why: 'none' };
  delete state.gear.worn[slot];
  gearChanged();
  return { ok: true, row };
}

// Re-forge a piece of his (a row id, or a form's virtual row) in another metal: max(new − old, 20% of new) coins
// (gear.js reforgePrice). It comes back new: a blade sharp, armor sound. A won piece is never re-forged; nothing
// above rare is ever forged. → { ok: true, row, price } or 'unknown' / 'won' / 'grade' / 'same' / 'horse' / 'coins'.
export function reforge(id, mat) {
  const row = gearRowById(id);
  if (!row) return { ok: false, why: 'unknown' };
  if (row.won) return { ok: false, why: 'won' };
  if (!pieceExists(row.slot, mat)) return { ok: false, why: 'unknown' };
  if (priceOf(row.slot, mat) == null) return { ok: false, why: 'grade', grade: materialById(mat).grade };
  if (mat === row.mat) return { ok: false, why: 'same' };
  if (row.slot === 'barding' && !state.horse) return { ok: false, why: 'horse' };
  const price = reforgePrice(row.slot, row.mat, mat);
  const paid = spendCoins(price);
  if (!paid.ok) return { ...paid, price };
  const made = realRow(row);
  made.mat = mat;
  if ('sharp' in made) made.sharp = 1;
  if ('cond' in made) made.cond = 1;
  state.history.push({ date: todayStr(), questText: `Had ${GEAR_NOUN[made.slot]} re-forged by the smith in ${CONFIG.realm.city}`, statTrained: null, type: 'purchase' });
  gearChanged();
  return { ok: true, row: made, price };
}

// Hone the blade worn in a slot ('sword' | 'mace') at the grindstone: 15 coins (gear.js sharpenPrice), sharp back
// to 1. His old blade's form (no row) is honed too: its row is written here, soft steel. → { ok: true, row, price }
// or 'unknown' / 'none' (no such blade) / 'keen' (sharp already, or a metal that keeps no edge to lose) / 'coins'.
export function sharpen(slot) {
  const can = canSharpen(state, slot); // (the very rule the smith's panel asks before the grindstone: gear.js)
  if (!can.ok) return can;
  const paid = spendCoins(can.price);
  if (!paid.ok) return { ...paid, price: can.price };
  const made = realRow(wornRow(state, slot) ?? gearRowById(slot));
  made.sharp = 1;
  gearChanged();
  return { ok: true, row: made, price: can.price };
}

// Mend the armor worn ('armor'): 1 coin a 0.01 of its repair made good (gear.js mendPrice), a whole price; cond
// back to 1. Barding takes no wear ('whole'). → { ok: true, row, price } or 'unknown' / 'none' / 'whole' / 'coins'.
export function mend(slot) {
  const can = canMend(state, slot); // (the very rule the smith's panel asks: gear.js)
  if (!can.ok) return can;
  const paid = spendCoins(can.price);
  if (!paid.ok) return { ...paid, price: can.price };
  const row = wornRow(state, slot);
  row.cond = 1;
  gearChanged();
  return { ok: true, row, price: can.price };
}

// ---------- the farm (Roger's wheat field) ----------
// One job per real day, each in its turn: till, sow, tend, reap. A job is
// every ridge in the field, worked along its length from one end to the
// other; a job left half-done keeps its ridges — and a ridge left half-done
// keeps the stretch already worked — and is finished another day. Nothing
// spoils — a missed day costs only the day.
// Field work pays coins and nothing else: no virtue is earned in the field.
//
// Since The Farmer's Hand (2026-12-12) the field is Roger the farmer's, and
// working it is a job he gives: he takes a man on (hireFarmHand), teaches him
// a job's rules before he is let loose on it (farmLessonDue / teachFarmRule —
// what the rules are: src/state/farming.js), and before each job is begun the
// hand makes THE CALL (farmCall / answerFarmCall): shown the day's signs, he
// says what he will do. A rule broken once is put right and warned of
// (`warned`); the same rule broken again and he is turned off the field
// (`fired`) until Roger takes him back (farmAskBack, after CONFIG.farm.
// firedDays). All of it is optional in the save (no version bump):
//   farm.hired   'YYYY-MM-DD' the day Roger took him on (absent: not his hand)
//   farm.taught  { rule id: day } the rules Roger has taught him
//   farm.warned  { rule id: day } the rules he has broken once
//   farm.fired   { on: day, rule } turned off the field (absent: not)
//   farm.call    { date, rule, kase, pick, result } the last call he made
//   farm.rested  true while the field waits on a call of his to leave it (so the next is not another)
//   farm.crops   harvests brought in · farm.slips: rules broken on this crop
//   farm.terms   'share' while he works this crop for a share (absent: a day wage)
// main.js is what asks for the hiring, the lesson and the call before a ridge
// is worked; the functions that work a ridge refuse only a man turned off.

export const FARM_JOBS = ['till', 'sow', 'tend', 'reap'];

// How a ridge looks at each stage: once this job has been done to it, while
// it waits after a night's growth, and while it waits on the day the last
// job was finished.
const FARM_LOOKS = [
  { done: 'furrow', grown: 'stubble', fresh: 'stook' }, // to be tilled
  { done: 'sown', grown: 'furrow', fresh: 'furrow' }, // to be sown
  { done: 'tended', grown: 'weedy', fresh: 'sown' }, // to be weeded
  { done: 'stook', grown: 'ripe', fresh: 'tended' }, // to be reaped
];

const YMD = /^\d{4}-\d{2}-\d{2}$/;
const isDay = (d) => typeof d === 'string' && YMD.test(d);

// The farm's fields put right at a load (migrate): each is kept only if it is what this build wrote.
function vetFarm(f) {
  const table = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  if (!Number.isInteger(f.stage) || f.stage < 0 || f.stage >= FARM_JOBS.length) f.stage = 0;
  if (!Array.isArray(f.done)) f.done = [];
  if (!table(f.part)) f.part = {};
  if ('hired' in f && !isDay(f.hired)) delete f.hired;
  for (const key of ['taught', 'warned']) {
    if (!(key in f)) continue;
    const kept = {};
    if (table(f[key])) for (const id of Object.keys(f[key])) if (ruleById(id) && isDay(f[key][id])) kept[id] = f[key][id];
    f[key] = kept;
  }
  if ('fired' in f && !(table(f.fired) && isDay(f.fired.on) && ruleById(f.fired.rule))) delete f.fired;
  if ('call' in f && !(table(f.call) && isDay(f.call.date) && ruleById(f.call.rule))) delete f.call;
  if ('rested' in f && f.rested !== true) delete f.rested;
  if ('terms' in f && f.terms !== 'share') delete f.terms;
  for (const key of ['crops', 'slips']) if (key in f && !(Number.isInteger(f[key]) && f[key] >= 0)) delete f[key];
  if (!f.hired) for (const key of ['fired', 'call', 'rested', 'terms']) delete f[key]; // only a hand can be turned off, or have terms
}

// How he stands with the farmer: 'stranger' (never taken on) · 'hand' · 'fired'.
export function farmStanding() {
  const f = state.farm;
  return !f.hired ? 'stranger' : f.fired ? 'fired' : 'hand';
}

// Roger takes him on. False if he is his hand already (or turned off: that is farmAskBack's).
export function hireFarmHand(now = new Date()) {
  const f = state.farm;
  if (f.hired) return false;
  f.hired = todayStr(now);
  state.history.push({ date: todayStr(now), questText: `Taken on as a field hand by ${CONFIG.folk.farmer.name} the farmer`, statTrained: null, type: 'farm' });
  save();
  emit('farm');
  return true;
}

// The job waiting to be worked today, or null once today's is finished (the
// field needs the night) — and null for a man turned off it. Takes `now` so
// the smoke suite can pin the clock.
export function farmJob(now = new Date()) {
  if (state.farm.fired) return null;
  return state.farm.workedOn === todayStr(now) ? null : FARM_JOBS[state.farm.stage];
}

// the job the field is waiting on, whoever may work it, and whatever the day
export const farmStage = () => FARM_JOBS[state.farm.stage];

// today's job has not been begun: no ridge of it done, none part-worked
const jobUnbegun = () => state.farm.done.length === 0 && Object.keys(state.farm.part).length === 0;

// The rule Roger must teach before today's job is begun (a rule of farming.js), or null: none owed — he has
// taught what this crop's turn of the job holds, the job is under way, there is no job today, or he is no hand.
export function farmLessonDue(now = new Date()) {
  const f = state.farm;
  const job = farmJob(now);
  if (!job || farmStanding() !== 'hand' || !jobUnbegun()) return null;
  return lessonDue(job, f.taught, f.crops ?? 0);
}

// The rules he has been taught, in the order of the year (farming.js RULES).
export const farmTaught = () => RULES.filter((r) => state.farm.taught?.[r.id]);
// …and the rules he has been warned about, once each
export const farmWarnings = () => RULES.filter((r) => state.farm.warned?.[r.id]);

// A lesson heard: the rule is his to keep from now on. (Any rule may be taught again; it is taught once.)
export function teachFarmRule(id, now = new Date()) {
  const f = state.farm;
  if (!ruleById(id) || farmStanding() !== 'hand') return false;
  if (f.taught?.[id]) return false;
  f.taught = { ...f.taught, [id]: todayStr(now) };
  save();
  emit('farm');
  return true;
}

// The call he must make before today's job is begun: { rule, kase } (farming.js), or null — none owed: made
// already today, the job under way (its call was made the day it was begun), a lesson owed first, no job, no hand.
export function farmCall(now = new Date()) {
  const f = state.farm;
  const job = farmJob(now);
  const today = todayStr(now);
  if (!job || farmStanding() !== 'hand' || !jobUnbegun() || f.call?.date === today) return null;
  if (farmLessonDue(now)) return null;
  return drawCall(job, { taught: f.taught, date: today, crops: f.crops ?? 0, rested: !!f.rested });
}

// His answer to the call: option `pick` of today's case. Returns null if no call is owed, else
//   { result: 'right' | 'meh' | 'warned' | 'fired', rest, coins, rule, kase }
// right: the call was good · meh: wrong, harmless (corrected, nothing more) · warned: the rule broken for the
// first time (put right, and warned of) · fired: broken again — turned off the field.
// rest: the field is left alone today (the right call was to leave it; a wrong one is stopped) — the day is
// used, and a RIGHT call to leave it is paid the day's wage (`coins`; nothing on a share).
export function answerFarmCall(pick, now = new Date()) {
  const call = farmCall(now);
  if (!call) return null;
  const judged = judgeCall(call.rule, call.kase, pick);
  if (!judged) return null;
  const f = state.farm;
  const today = todayStr(now);
  const id = call.rule.id;
  let result = judged.result;
  let coins = 0;
  if (result === 'bad') {
    f.slips = (f.slips ?? 0) + 1;
    if (f.warned?.[id]) {
      result = 'fired';
      f.fired = { on: today, rule: id };
      state.history.push({ date: today, questText: `Turned off ${CONFIG.folk.farmer.name}’s wheat field for ${call.rule.mistake}`, statTrained: null, type: 'farm' });
    } else {
      result = 'warned';
      f.warned = { ...f.warned, [id]: today };
    }
  }
  f.call = { date: today, rule: id, kase: call.kase.id, pick, result };
  if (judged.rest) {
    f.workedOn = today; // the field is left: nothing more is done on it today
    f.rested = true;
    if (result === 'right' && f.terms !== 'share') {
      coins = CONFIG.farm.wage;
      state.coins += coins;
    }
  } else {
    delete f.rested;
  }
  save();
  if (coins) emit('coins');
  emit('farm');
  return { result, rest: judged.rest, coins, rule: call.rule, kase: call.kase };
}

// Turned off the field: { on, rule (farming.js), daysLeft } — daysLeft 0 once Roger will hear of taking him
// back — or null.
export function farmFired(now = new Date()) {
  const fired = state.farm.fired;
  if (!fired) return null;
  const [y, m, d] = fired.on.split('-').map(Number);
  const days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(y, m - 1, d)) / 86400000);
  return { on: fired.on, rule: ruleById(fired.rule), daysLeft: Math.max(0, CONFIG.farm.firedDays - Math.max(0, days)) };
}

// He asks for his place back: given, once the days are served. His warnings stand.
export function farmAskBack(now = new Date()) {
  const fired = farmFired(now);
  if (!fired || fired.daysLeft > 0) return false;
  delete state.farm.fired;
  state.history.push({ date: todayStr(now), questText: `Taken back onto ${CONFIG.folk.farmer.name}’s wheat field`, statTrained: null, type: 'farm' });
  save();
  emit('farm');
  return true;
}

// What he works for: 'wage' (by the day, and the harvest's pay) or 'share' (nothing by the day; a share of
// the crop at harvest, less for every rule broken on it).
export const farmTerms = () => (state.farm.terms === 'share' ? 'share' : 'wage');
// The terms may be changed only before a crop's first furrow: the field in stubble, nothing begun, no call made.
export function canSetFarmTerms(now = new Date()) {
  const f = state.farm;
  return farmStanding() === 'hand' && f.stage === 0 && jobUnbegun() && f.workedOn !== todayStr(now) && f.call?.date !== todayStr(now);
}
export function setFarmTerms(terms, now = new Date()) {
  if (!canSetFarmTerms(now) || (terms !== 'wage' && terms !== 'share')) return false;
  if (terms === 'share') state.farm.terms = 'share';
  else delete state.farm.terms;
  save();
  emit('farm');
  return true;
}
// what a share of this crop would come to, as it stands
export function farmShare() {
  const S = CONFIG.farm.share;
  return Math.max(0, S.full - S.perSlip * (state.farm.slips ?? 0));
}
// what a finished day of `job` pays him on his terms
const farmPay = (job) => (farmTerms() === 'share' ? (job === 'reap' ? farmShare() : 0) : job === 'reap' ? CONFIG.farm.harvestPay : CONFIG.farm.wage);

// What each ridge looks like, first to last — the field draws itself from this.
export function farmRowLooks(now = new Date()) {
  const f = state.farm;
  const look = FARM_LOOKS[f.stage];
  // (a day the field was left alone on his call: it stands as it stood — nothing was done to it)
  const waiting = f.workedOn === todayStr(now) && !f.rested ? look.fresh : look.grown;
  return Array.from({ length: CONFIG.farm.rows }, (_, i) => (f.done.includes(i) ? look.done : waiting));
}

// The ridges begun today and not yet finished: { [row]: { end, k, look } } —
// worked from the end at `end` (-1 or +1 along the ridge) for `k` of its
// length (0..1), wearing `look` there. Empty once the day's job is done.
export function farmRowParts(now = new Date()) {
  const f = state.farm;
  if (!farmJob(now)) return {};
  const look = FARM_LOOKS[f.stage].done;
  const parts = {};
  for (const [row, p] of Object.entries(f.part)) {
    if (!f.done.includes(Number(row))) parts[row] = { end: p.end, k: p.k, look };
  }
  return parts;
}

// Work a stretch of ridge `row`: from its end at `end` (-1 or +1) to `k` of
// its length. A ridge is worked from one end only, so a stretch begun from the
// other end is refused while one stands. The whole length (k ≥ 1) finishes
// the ridge (workFarmRow, which pays when it is the last). Returns null if
// there is nothing to do, else what workFarmRow returns ({ job, done, coins },
// done false and no coin for a stretch short of the end).
export function workFarmStretch(row, end, k, now = new Date()) {
  const job = farmJob(now);
  const f = state.farm;
  if (!job || row < 0 || row >= CONFIG.farm.rows || f.done.includes(row)) return null;
  if (k >= 1) return workFarmRow(row, now);
  const had = f.part[row];
  if (had && had.end !== end) return null;
  if (k <= (had?.k ?? 0)) return { job, done: false, coins: 0 }; // already worked that far
  f.part[row] = { end, k: Math.round(k * 1000) / 1000 };
  save();
  emit('farm');
  return { job, done: false, coins: 0 };
}

// Work one ridge of today's job. Returns null if there is nothing to do
// (no job today, or that ridge is already done), else { job, done, coins, terms }:
// `done` once the last ridge finishes the job, `coins` what Roger pays for it on
// his terms (a day's wage, the harvest's pay — or, on a share, nothing by the
// day and the share at harvest). A harvest also lands in history (type 'harvest').
export function workFarmRow(row, now = new Date()) {
  const job = farmJob(now);
  const f = state.farm;
  if (!job || row < 0 || row >= CONFIG.farm.rows || f.done.includes(row)) return null;
  f.done.push(row);
  delete f.part[row];

  let coins = 0;
  const terms = farmTerms();
  const done = f.done.length >= CONFIG.farm.rows;
  if (done) {
    coins = farmPay(job);
    f.done = [];
    f.part = {};
    f.stage = (f.stage + 1) % FARM_JOBS.length;
    f.workedOn = todayStr(now);
    delete f.rested;
    state.coins += coins;
    if (job === 'reap') {
      // the crop is in: the next is a new one — its slips counted afresh, its terms to be struck again
      f.crops = (f.crops ?? 0) + 1;
      delete f.slips;
      delete f.terms;
      state.history.push({
        date: todayStr(now),
        questText: `Brought in the wheat from ${CONFIG.folk.farmer.name}’s field`,
        statTrained: null,
        type: 'harvest',
      });
    }
  }
  save();
  if (done && coins) emit('coins');
  emit('farm');
  return { job, done, coins, terms };
}

// ---------- treasury (the day book and the monthly rolls) ----------
// Real savings, honor system, no game value: the Exchequer is a virtual
// summarized financial statement. Coins and the hoard never mix in either
// direction; its one reward is Intelligence XP for a goal won.
//
// The player keeps a DAY BOOK (`log`): money in, money out and money put into
// savings, entered on the day it happens. When a month is over the clerk
// closes it himself on the next load (closeMonths): the month's entries are
// summed onto one roll and judged, so nobody has to remember last month.

const MONTH_LABELS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthLabel = (key) => MONTH_LABELS[Number(key.split('-')[1]) - 1];

// the kinds of entry: money that came in, money spent, money moved into
// savings — and 'fix', a recount's correction to the savings (a signed delta)
export const LOG_KINDS = ['in', 'out', 'save'];

// raw setter for the opening questions (savings today) and the goal line.
// Deliberately NO conquest check here — a summit falls only when a month is
// closed (see closeMonths), never to a typo in the goal box.
export function setTreasury(current, goal) {
  state.treasury.current = Math.max(0, current);
  state.treasury.goal = Math.max(0, goal); // 0 = no summit raised (post-conquest)
  save();
  emit('treasury');
}

// the standing commitment the monthly verdict is judged against
export function setPledge(n) {
  state.treasury.pledge = Math.max(0, Math.round(n));
  save();
  emit('treasury');
}

// Enter money in the day book. 'save' grows the savings at once, so the coffer
// answers the deed on the day it is done. Returns the entry, or null.
export function logMoney(kind, amount, note = '', now = new Date()) {
  if (!LOG_KINDS.includes(kind) || !(amount > 0)) return null;
  const t = state.treasury;
  const entry = { date: todayStr(now), kind, amount };
  if (note && note.trim()) entry.note = note.trim().slice(0, 60);
  t.log.push(entry);
  if (kind === 'save') t.current += amount;
  save();
  emit('treasury');
  return entry;
}

// the old name for putting money into savings (kept for the smoke suite's hooks)
export const layIn = (amount, now = new Date()) => logMoney('save', amount, '', now);

// Strike out an entry made by mistake (by its place in the log); what it did to
// the savings is undone with it. Only open months are in the log at all.
export function unlogMoney(index) {
  const t = state.treasury;
  const entry = t.log[index];
  if (!entry) return null;
  t.log.splice(index, 1);
  if (entry.kind === 'save' || entry.kind === 'fix') t.current = Math.max(0, t.current - entry.amount);
  save();
  emit('treasury');
  return entry;
}

// "My account really shows N": set the savings, and note the difference in the
// day book so the month it happened in carries it when it is closed.
export function recount(n, now = new Date()) {
  const t = state.treasury;
  const delta = Math.max(0, n) - t.current;
  if (delta === 0) return 0;
  t.log.push({ date: todayStr(now), kind: 'fix', amount: delta });
  t.current += delta;
  save();
  emit('treasury');
  return delta;
}

// A month's sums from the day book (`YYYY-MM`). hasIn / hasOut say whether any
// income or spending was entered at all — the verdict uses them only when both were.
export function monthTally(month, log = state.treasury.log) {
  const tally = { earned: 0, spent: 0, saved: 0, fixed: 0, hasIn: false, hasOut: false, entries: 0 };
  for (const e of log) {
    if (e.date.slice(0, 7) !== month) continue;
    tally.entries++;
    if (e.kind === 'in') (tally.earned += e.amount), (tally.hasIn = true);
    else if (e.kind === 'out') (tally.spent += e.amount), (tally.hasOut = true);
    else if (e.kind === 'save') tally.saved += e.amount;
    else if (e.kind === 'fix') tally.fixed += e.amount;
  }
  return tally;
}

// was anything entered in the day book today?
export function loggedToday(now = new Date()) {
  const today = todayStr(now);
  return state.treasury.log.some((e) => e.date === today && e.kind !== 'fix');
}

// What the savings stood at when a month was last closed (null if never) —
// the mark a month with no income and spending entered is judged against.
export function lastCounted() {
  const rolls = state.treasury.rolls;
  for (let i = rolls.length - 1; i >= 0; i--) {
    if (Number.isFinite(rolls[i].counted)) return rolls[i].counted;
  }
  return null;
}

// Pure verdict on a month's numbers, judged against the pledge (exported for
// the smoke suite):
//   'fat'   put at least the pledged amount into savings (needs a pledge set)
//   'held'  lost no ground — spent no more than came in
//   'bled'  lost ground — spent more than came in
// Without both income and spending the month is judged on the savings alone:
// bled if they stand lower than at the last close (`before`), held otherwise.
export function judgeReckoning({ earned, spent, saved, counted, before }, pledge) {
  if (pledge > 0 && saved >= pledge) return 'fat';
  if (Number.isFinite(earned) && Number.isFinite(spent)) return earned - spent >= 0 ? 'held' : 'bled';
  return Number.isFinite(before) && counted < before ? 'bled' : 'held';
}

// The months owed a close: every finished month after the last roll (or, on a
// ledger with no rolls yet, from the first month with an entry), oldest first.
export function monthsToClose(now = new Date()) {
  const t = state.treasury;
  const thisMonth = monthKey(now);
  const last = t.rolls[t.rolls.length - 1];
  let m = last ? nextMonthKey(last.month) : t.log.map((e) => e.date.slice(0, 7)).sort()[0];
  const owed = [];
  for (let guard = 0; m && m < thisMonth && guard < 240; guard++) {
    owed.push(m);
    m = nextMonthKey(m);
  }
  return owed;
}

// Close every finished month from the day book. A month with entries becomes a
// roll of its sums and is judged; one with none lands as 'unreckoned' (like an
// unwitnessed night). Its entries leave the log — the roll keeps the sums.
// A goal falls only here: when a closed month finds the savings at it.
// Returns [{ roll, conquered, xp, levelUps }] for the months closed.
export function closeMonths(now = new Date()) {
  const t = state.treasury;
  const results = [];
  for (const month of monthsToClose(now)) {
    const tally = monthTally(month);
    // the savings as the month ended: today's, less what later months moved
    const later = t.log
      .filter((e) => e.date.slice(0, 7) > month && (e.kind === 'save' || e.kind === 'fix'))
      .reduce((a, e) => a + e.amount, 0);
    const counted = Math.max(0, t.current - later);
    let roll;
    if (!tally.entries) {
      roll = { month, verdict: 'unreckoned' };
    } else {
      const full = tally.hasIn && tally.hasOut;
      roll = {
        month,
        ...(full ? { earned: tally.earned, spent: tally.spent } : {}),
        saved: tally.saved,
        counted,
      };
      roll.verdict = judgeReckoning({ ...roll, before: lastCounted() }, t.pledge);
    }
    t.rolls.push(roll);
    t.log = t.log.filter((e) => e.date.slice(0, 7) !== month);

    let conquered = null;
    if (t.goal > 0 && Number.isFinite(roll.counted) && roll.counted >= t.goal) {
      conquered = { name: t.name || 'an unnamed goal', goal: t.goal, conqueredAt: new Date().toISOString() };
      t.conquered.push(conquered);
      t.goal = 0;
      t.name = '';
      state.history.push({
        date: todayStr(),
        questText: `${conquered.name} — savings reached ${conquered.goal.toLocaleString()}`,
        statTrained: 'int',
        type: 'treasury',
      });
    }
    save();
    // the one thing the Treasury ever pays: a goal won is a great deed of judgment, and earns
    // Intelligence XP (never coins). At most one goal a month — one close, one goal.
    const xp = conquered ? CONFIG.rewards.goalXp : 0;
    const levelUps = conquered ? addXp('int', xp) : [];
    results.push({ roll, conquered, xp, levelUps });
  }
  if (results.length) {
    save();
    emit('treasury');
  }
  return results;
}

// raise the next summit after a conquest (or rename/re-aim the current one)
export function setSummit(name, goal) {
  state.treasury.name = name.trim();
  state.treasury.goal = Math.max(1, Math.round(goal));
  save();
  emit('treasury');
}

// ---------- the vow (the candle on the hovel's shelf) ----------
// A thing he has sworn off, or cut down to so many times a week (src/state/
// vow.js reads it; src/ui/vow.js is its panel). It pays NOTHING and takes
// NOTHING — no XP, coin, streak or stamina, kept or slipped — and it writes
// nothing into the history, so neither the Chronicler nor the Sage (who are
// sent the history and a deed's words) ever hear of it. Its words are his,
// named in code if he likes; nothing in the game says them but its own panel.

const vowWords = (s, max) =>
  String(s ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
const cents = (n) => Math.round(n * 100) / 100;
const vowLimit = (n) => Math.max(0, Math.min(CONFIG.vow.limitMax, Math.floor(Number(n) || 0)));

export function getVow() {
  return state.vow ?? null;
}

// Swear it (a vow sworn again starts afresh). `limit`: times a week allowed,
// 0 = not at all. `keptAlready`: days he had already kept it before today,
// counted as kept. `cost`: what a day of it costs him (optional). Returns
// false for words that are no words.
export function swearVow({ text, limit = 0, cost = 0, keptAlready = 0 }, now = new Date()) {
  const words = vowWords(text, VOW_WORDS_MAX);
  if (!words) return false;
  const today = todayStr(now);
  const back = Math.max(0, Math.min(CONFIG.vow.keptBackMax, Math.floor(Number(keptAlready) || 0)));
  const days = {};
  for (let i = back; i >= 1; i--) days[shiftDay(today, -i)] = 0;
  state.vow = {
    text: words,
    limit: vowLimit(limit),
    begun: shiftDay(today, -back),
    days,
    slips: [],
    urges: [],
    instead: [],
    plans: [],
    ...(cost > 0 ? { cost: cents(cost) } : {}),
  };
  save();
  emit('vow');
  return true;
}

// Its words, its limit or its cost changed; the days marked are kept.
export function editVow({ text, limit, cost } = {}) {
  const v = state.vow;
  if (!v) return false;
  if (text !== undefined) {
    const words = vowWords(text, VOW_WORDS_MAX);
    if (!words) return false;
    v.text = words;
  }
  if (limit !== undefined) v.limit = vowLimit(limit);
  if (cost !== undefined) {
    if (cost > 0) v.cost = cents(cost);
    else delete v.cost;
  }
  syncSlips(v);
  save();
  emit('vow');
  return true;
}

// Let the vow go: everything of it is struck from the save.
export function forgetVow() {
  if (!state.vow) return false;
  delete state.vow;
  save();
  emit('vow');
  return true;
}

// Every day over the vow has a record in `slips`, so it can be looked at the
// next morning; a day marked again and no longer over loses its record.
function syncSlips(v) {
  const over = Object.keys(v.days).filter((d) => dayVerdict(v, d) === 'slip');
  v.slips = v.slips.filter((s) => over.includes(s.date));
  for (const d of over) if (!v.slips.some((s) => s.date === d)) v.slips.push({ date: d });
  v.slips.sort((a, b) => (a.date < b.date ? -1 : 1));
}

// Mark a day, from the vow's first to today: `uses` 0 = kept clean, n = used
// n times (a vow of none slips at the first), null = not marked after all.
export function markVowDay(date, uses, now = new Date()) {
  const v = state.vow;
  if (!v || date < v.begun || date > todayStr(now)) return false;
  if (uses === null || uses === undefined) delete v.days[date];
  else v.days[date] = Math.max(0, Math.min(99, Math.floor(Number(uses) || 0)));
  syncSlips(v);
  save();
  emit('vow');
  return true;
}

// one use more on a day (the candle's "I gave in")
function addVowUse(date, now) {
  const v = state.vow;
  const d = date < v.begun ? v.begun : date;
  return markVowDay(d, (v.days[d] ?? 0) + 1, now);
}

// A slip looked at, the morning after: what came before it (keys of TRIGGERS,
// none needed). Nothing is paid or taken.
export function settleSlip(date, before = []) {
  const s = state.vow?.slips.find((x) => x.date === date);
  if (!s) return false;
  const tags = [...new Set(before)].filter((t) => t in TRIGGERS);
  if (tags.length) s.before = tags;
  else delete s.before;
  s.seen = true;
  save();
  emit('vow');
  return true;
}

export function vowSlipsToLookAt(now = new Date()) {
  return state.vow ? slipsToLookAt(state.vow, now) : [];
}

// ----- the candle -----

// seconds left of the candle burning, or null when none is lit
export function candleLeft(now = new Date()) {
  const lit = state.vow?.candle?.lit;
  return lit ? candleSecondsLeft(lit, CONFIG.vow.candleMinutes, now) : null;
}

// The pull has come: the candle is lit, and the pull written down (an urge).
export function lightCandle(now = new Date()) {
  const v = state.vow;
  if (!v || v.candle) return false;
  v.urges.push({ at: now.toISOString() });
  v.candle = { lit: now.toISOString() };
  save();
  emit('vow');
  return true;
}

// What he says of the pull while the candle burns (all optional): `before`,
// what came before it; `where`, where he is; `instead`, what he chose to do.
export function noteUrge({ before, where, instead } = {}) {
  const v = state.vow;
  const u = v?.urges.at(-1);
  if (!u) return false;
  if (before !== undefined) {
    const tags = [...new Set(before)].filter((t) => t in TRIGGERS);
    if (tags.length) u.before = tags;
    else delete u.before;
  }
  if (where !== undefined) {
    const w = vowWords(where, CHIP_WORDS_MAX);
    if (w) {
      u.where = w;
      v.chips = { when: v.chips?.when ?? [], where: learnChip(v.chips?.where ?? [], w).slice(0, CONFIG.vow.chipsKept) };
    } else delete u.where;
  }
  if (instead !== undefined) {
    const w = vowWords(instead, INSTEAD_MAX);
    if (w) {
      u.instead = w;
      learnInstead(v, w);
    } else delete u.instead;
  }
  save();
  emit('vow');
  return true;
}

// The candle put out: 'passed' (the pull passed) or 'gave' (he gave in — a
// use is marked on the day, which may make it a slip; nothing is taken).
export function putOutCandle(outcome = 'passed', now = new Date()) {
  const v = state.vow;
  if (!v?.candle) return false;
  const u = v.urges.at(-1);
  if (u) u.outcome = outcome === 'gave' ? 'gave' : 'passed';
  delete v.candle;
  if (outcome === 'gave') addVowUse(todayStr(u ? new Date(u.at) : now), now); // (saves and tells)
  save();
  emit('vow');
  return true;
}

// Burned down by the clock: true if it went out just now (it passed — he may
// say after that it did not: gaveInAfter).
export function tendCandle(now = new Date()) {
  const left = candleLeft(now);
  if (left === null || left > 0) return false;
  return putOutCandle('passed', now);
}

// The candle went out, but the pull won after all: the last pull is marked so,
// and a use on its day.
export function gaveInAfter(now = new Date()) {
  const v = state.vow;
  const u = v?.urges.at(-1);
  if (!u || v.candle || u.outcome === 'gave') return false;
  u.outcome = 'gave';
  addVowUse(todayStr(new Date(u.at)), now); // (saves and tells)
  return true;
}

// ----- what to do instead, and the if-then plans -----

function learnInstead(v, words) {
  v.instead = [words, ...v.instead.filter((x) => x.toLowerCase() !== words.toLowerCase())].slice(0, CONFIG.vow.insteadMax);
}

// his own things first (newest first), then the ones to begin with
export function insteadChips() {
  const own = state.vow?.instead ?? [];
  const out = [...own];
  for (const d of DEFAULT_INSTEAD) if (!out.some((x) => x.toLowerCase() === d)) out.push(d);
  return out.slice(0, Math.max(CONFIG.vow.insteadMax, own.length));
}

export function addInstead(words) {
  const v = state.vow;
  const w = vowWords(words, INSTEAD_MAX);
  if (!v || !w) return false;
  learnInstead(v, w);
  save();
  emit('vow');
  return true;
}

export function removeInstead(words) {
  const v = state.vow;
  if (!v || !v.instead.includes(words)) return false;
  v.instead = v.instead.filter((x) => x !== words);
  save();
  emit('vow');
  return true;
}

// The times and places an if-then plan offers: what the vow has learned from
// him, then the Quest Board's own learned chips (the same When & Where), then
// a few to begin with. Reading the board's chips never teaches it the vow's.
export function vowChips() {
  const c = state.vow?.chips ?? {};
  const board = state.planChips ?? {};
  return {
    when: chipRow([...(c.when ?? []), ...(board.when ?? [])], VOW_WHEN),
    where: chipRow([...(c.where ?? []), ...(board.where ?? [])], VOW_WHERE),
  };
}

// If <when>, <where> — <then> instead. A when or a where, and a then.
export function addVowPlan({ when = '', where = '', then = '' }) {
  const v = state.vow;
  if (!v) return false;
  const p = { when: vowWords(when, CHIP_WORDS_MAX), where: vowWords(where, CHIP_WORDS_MAX), then: vowWords(then, INSTEAD_MAX) };
  if (!p.then || (!p.when && !p.where) || v.plans.length >= CONFIG.vow.plansMax) return false;
  v.plans.push(p);
  const c = (v.chips ??= { when: [], where: [] });
  c.when = learnChip(c.when ?? [], p.when).slice(0, CONFIG.vow.chipsKept);
  c.where = learnChip(c.where ?? [], p.where).slice(0, CONFIG.vow.chipsKept);
  learnInstead(v, p.then);
  save();
  emit('vow');
  return true;
}

export function removeVowPlan(index) {
  const v = state.vow;
  if (!v?.plans[index]) return false;
  v.plans.splice(index, 1);
  save();
  emit('vow');
  return true;
}

// ----- the coin it kept -----

// what the vow's clean days kept from going out and he has not yet put by
export function vowCoinUnbanked() {
  return state.vow ? coinKept(state.vow).unbanked : 0;
}

// Put some of it into savings: a day-book entry (the very one the Treasury's
// "Into savings" makes), and remembered, so it is not offered twice. Returns
// the entry, or null.
export function putVowCoinBy(amount, now = new Date()) {
  const v = state.vow;
  if (!v) return null;
  const a = cents(Math.min(Number(amount) || 0, coinKept(v).unbanked));
  if (!(a > 0)) return null;
  const entry = logMoney('save', a, 'kept by the vow', now); // (saves and tells the Treasury)
  v.putBy = cents((v.putBy ?? 0) + a);
  save();
  emit('vow');
  return entry;
}

// ---------- the chronicle (the Chronicler's weekly entries) ----------

// Entries arrive oldest-first (chronicler.js works through owed weeks in
// order), so a plain push keeps the journal chronological.
export function addChronicleEntry(week, text) {
  state.chronicle.push({ week, text, writtenAt: new Date().toISOString() });
  save();
  emit('chronicle');
}

// ---------- his name, and the folk who know him by it ----------

// The character's name: given to the first neighbour who asks it (the flax
// garth's — src/folk/), and rewritten in the Tome. '' until then.
export function heroName() {
  return state.name ?? '';
}

// What a name may be: one line, its spaces tidied, no longer than
// CONFIG.hero.nameMax. Returns '' for a name that is no name at all.
export function cleanName(text) {
  const tidy = String(text ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  const [first, ...rest] = [...tidy].slice(0, CONFIG.hero.nameMax);
  return first ? (first.toLocaleUpperCase() + rest.join('')).trim() : ''; // (a name begins with a capital, however it was typed)
}

export function setHeroName(text) {
  const name = cleanName(text);
  if (!name) return false;
  state.name = name;
  save();
  emit('name');
  return true;
}

// His height (inches) and age (years), as chosen when the character was
// made — state.looks, absent on a save that never chose them (no version
// bump): he then looks as he always did (CONFIG.hero.looks). Looks only.
export function heroLooks() {
  const H = CONFIG.hero;
  const l = state.looks ?? {};
  const pick = (v, r, d) => (Number.isFinite(v) ? Math.round(Math.min(r.max, Math.max(r.min, v))) : d);
  return { height: pick(l.height, H.height, H.looks.height), age: pick(l.age, H.age, H.looks.age), chosen: !!state.looks };
}

export function setHeroLooks({ height, age } = {}) {
  const now = heroLooks();
  const H = CONFIG.hero;
  const pick = (v, r, d) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Math.round(Math.min(r.max, Math.max(r.min, Number(v)))) : d);
  state.looks = { height: pick(height, H.height, now.height), age: pick(age, H.age, now.age) };
  save();
  emit('looks');
  return heroLooks();
}

// The villagers who know him: state.folk[id] = { met: 'YYYY-MM-DD' }. Absent
// until the first is met — every older save, so no version bump.
export function folkMet(id) {
  return !!state.folk?.[id]?.met;
}

// The meeting itself, once: the day is kept, and the deed list is told of it
// (`told` — the Chronicler reads history).
export function meetFolk(id, told) {
  if (folkMet(id)) return false;
  state.folk = { ...state.folk, [id]: { met: todayStr() } };
  state.history.push({ date: todayStr(), questText: told, statTrained: null, type: 'meeting' });
  save();
  emit('folk');
  return true;
}

// What a friend has already remarked on today, so she says it once a day and
// not at every visit (`folk[id].noticed`, a date; absent = nothing yet — no
// saveVersion bump). Kept beside the meeting it belongs to.
export function noticedToday(id) {
  return state.folk?.[id]?.noticed === todayStr();
}
export function markNoticed(id) {
  if (!folkMet(id)) return;
  state.folk[id] = { ...state.folk[id], noticed: todayStr() };
  save();
}

// What a friend remembers of their free talks with him (src/ai/voices.js):
// state.folk[id].talk = [ { date, you, them } ], oldest first, kept to the
// last CONFIG.voices.memory exchanges. Absent = nothing yet (no saveVersion
// bump). Only a neighbour he has met remembers.
export function talkMemory(id) {
  return state.folk?.[id]?.talk ?? [];
}
export function rememberTalk(id, you, them) {
  if (!folkMet(id)) return;
  const talk = [...talkMemory(id), { date: todayStr(), you, them }].slice(-CONFIG.voices.memory);
  state.folk[id] = { ...state.folk[id], talk };
  save();
}

// ---------- bonds & bloodline (v4) ----------
//
// Two young women of the village (CONFIG.folk.weaver, .chandler) may come to be
// more than friends — if he keeps coming by, and keeps his own days. NOTHING in
// the game says so: no sheet, no prompt, no toast tells the way. It is found by
// talking with one of them as a man would (src/folk/maidenTalk.js).
//
// state.folk[id].court = { visits, last, stage, fondOn?, sinceFond?, walks?,
//   lastWalk?, walkingOn?, yesOn?, weddingOn? } — stage 'friend' → 'fond' →
//   'walking' → 'betrothed' → 'wed'. One courtship at a time.
// state.family = { wife, wedOn, expectingOn?, child?: { born, sex, name },
//   asked?, told? } — once wed. Absent = none (no saveVersion bump).
// None of it pays or takes anything: no XP, coin, streak or stamina.

export const BRIDES = ['weaver', 'chandler'];

// a steady small number from words (a child's sex is settled by its birthday, the same on any load)
const hashStr = (text) => [...text].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

// days kept since a day (inclusive): days on which at least one daily deed was done
export function daysKeptSince(since) {
  const days = new Set();
  for (const h of state.history) if (h.type === 'daily' && h.date >= since) days.add(h.date);
  return days.size;
}

export function courtOf(id) {
  return { visits: 0, last: null, stage: 'friend', ...state.folk?.[id]?.court };
}
function setCourt(id, patch) {
  state.folk[id] = { ...state.folk[id], court: { ...courtOf(id), ...patch } };
  save();
  emit('bonds');
}

export const family = () => state.family ?? null;
export const wifeId = () => state.family?.wife ?? null;
// the one he walks out with or is promised to (one at a time), else null
export function sweetheart() {
  return BRIDES.find((id) => ['walking', 'betrothed'].includes(courtOf(id).stage)) ?? null;
}
// is his heart given elsewhere than to her? (another sweetheart, or a wife)
export const spokenFor = (id) => !!(wifeId() ? wifeId() !== id : sweetheart() && sweetheart() !== id);

// a talk with her today: counted once a day
export function noteCourtVisit(id) {
  if (!folkMet(id) || !BRIDES.includes(id)) return;
  const c = courtOf(id);
  const today = todayStr();
  if (c.last === today) return;
  setCourt(id, { visits: c.visits + 1, last: today, ...(c.stage === 'fond' ? { sinceFond: (c.sinceFond ?? 0) + 1 } : {}) });
}

// A kind word of his: 'took' (it lands: she is fond of him now) · 'early' (too
// soon: she laughs it off) · 'again' (fond already, or more) · 'other' (his
// heart is given elsewhere).
export function courtKindWord(id) {
  if (spokenFor(id)) return 'other';
  const c = courtOf(id);
  if (c.stage !== 'friend') return 'again';
  if (c.visits < CONFIG.bonds.fond) return 'early';
  setCourt(id, { stage: 'fond', fondOn: todayStr(), sinceFond: 0 });
  return 'took';
}

// Will she walk out with him this evening? 'yes' · 'soon' (not yet) · 'today' (they have walked today) · 'other'
export function courtWalkReady(id) {
  if (spokenFor(id)) return 'other';
  const c = courtOf(id);
  const B = CONFIG.bonds;
  if (c.stage === 'walking') return c.lastWalk === todayStr() ? 'today' : 'yes';
  if (c.stage !== 'fond') return 'soon';
  return daysKeptSince(c.fondOn) >= B.walk && (c.sinceFond ?? 0) >= B.walkVisits ? 'yes' : 'soon';
}
export function walkOut(id) {
  const c = courtOf(id);
  const today = todayStr();
  setCourt(id, { stage: 'walking', walks: (c.walks ?? 0) + 1, lastWalk: today, walkingOn: c.walkingOn ?? today });
}

// Will she say yes, if he asks her today? 'yes' · 'soon'
export function courtAskReady(id) {
  const c = courtOf(id);
  const B = CONFIG.bonds;
  return c.stage === 'walking' && (c.walks ?? 0) >= B.walks && daysKeptSince(c.walkingOn) >= B.kept ? 'yes' : 'soon';
}
export function betroth(id) {
  const today = todayStr();
  setCourt(id, { stage: 'betrothed', yesOn: today, weddingOn: dayAfter(today, CONFIG.bonds.banns) });
}
// their wedding day has come (or gone by: it waits for him)
export const weddingDue = (id) => courtOf(id).stage === 'betrothed' && todayStr() >= courtOf(id).weddingOn;

export function wed(id) {
  const today = todayStr();
  const name = CONFIG.folk[id].name;
  state.family = { wife: id, wedOn: today };
  state.history.push({ date: today, questText: `Married ${name}`, statTrained: null, type: 'wedding' });
  setCourt(id, { stage: 'wed' }); // (saves, emits)
  emit('family');
}

// the child: on the way once he has kept enough days since the wedding (his
// wife tells him, at a talk); born `born` days after she told him, in the night
const famSave = (patch) => {
  state.family = { ...state.family, ...patch };
  save();
  emit('family');
};
export const childNews = () => !!state.family && !state.family.expectingOn && daysKeptSince(state.family.wedOn) >= CONFIG.bonds.expecting;
export const announceChild = () => famSave({ expectingOn: todayStr() });
export const expecting = () => !!state.family?.expectingOn && !state.family.child;
export const childDue = (now = new Date()) => expecting() && todayStr(now) >= dayAfter(state.family.expectingOn, CONFIG.bonds.born);
export function bearChild(now = new Date()) {
  const born = todayStr(now);
  const sex = hashStr(born + state.family.wedOn) % 2 ? 'son' : 'daughter';
  state.history.push({ date: born, questText: `A ${sex} born to ${CONFIG.folk[state.family.wife].name}`, statTrained: null, type: 'birth' });
  famSave({ child: { born, sex, name: '' } });
  return sex;
}
export const child = () => state.family?.child ?? null;
export function nameChild(text) {
  const name = cleanName(text);
  if (!name || !state.family?.child) return '';
  famSave({ child: { ...state.family.child, name } });
  state.history.push({ date: todayStr(), questText: `Named the ${state.family.child.sex} ${name}`, statTrained: null, type: 'birth' });
  save();
  return name;
}
// days old
export function childAge(now = new Date()) {
  const c = child();
  if (!c) return -1;
  const [y, m, d] = c.born.split('-').map(Number);
  return Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(y, m - 1, d)) / 86400000);
}
// 'babe' (in the cradle) · 'toddler' (on its feet, by its mother) · 'child' (follows him about) · null
export function childStage(now = new Date()) {
  const age = childAge(now);
  if (age < 0) return null;
  return age < CONFIG.bonds.toddles ? 'babe' : age < CONFIG.bonds.grown ? 'toddler' : 'child';
}

// His wife's part: of an evening she asks what tomorrow holds and sets it on
// tomorrow's board (a deed she set wears `wife: true`); the next day she asks
// how it went. Nothing is paid for it beyond what a deed pays when it is done.
export const tomorrowStr = () => dayAfter(todayStr(), 1);
export const wifeDeeds = (date = todayStr()) => deedsOn(date).filter((q) => q.wife);
export function wifeSets(text) {
  if (wifeDeeds(tomorrowStr()).length >= CONFIG.bonds.tomorrowMax) return null;
  const q = postDaily(text, { date: tomorrowStr() });
  if (!q) return null;
  q.wife = true;
  save();
  return q;
}
// what she has already asked today: 'tomorrow' (what tomorrow holds) · 'today' (how today's went)
export const wifeAsked = (what) => state.family?.asked?.[what] === todayStr();
export function markWifeAsked(what) {
  if (!state.family) return;
  famSave({ asked: { ...state.family.asked, [what]: todayStr() } });
}

// The Proving Ground's `bond`: set a courtship (or a family) to a stage, ready
// for the next step at once. Test world only.
export function setBondStage(id, stage) {
  if (!PROVING || !BRIDES.includes(id)) return false;
  const back = (n) => dayAfter(todayStr(), -n);
  state.folk = { ...state.folk, [id]: { ...state.folk?.[id], met: state.folk?.[id]?.met ?? back(30) } };
  if (stage === 'wed') {
    state.folk[id].court = { ...courtOf(id), stage: 'wed', visits: 20 };
    state.family = { wife: id, wedOn: back(1) };
  } else {
    const c = { visits: 0, stage: 'friend', last: null };
    if (stage !== 'stranger') c.visits = CONFIG.bonds.fond;
    if (['fond', 'walking', 'betrothed'].includes(stage)) Object.assign(c, { stage: 'fond', fondOn: back(20), sinceFond: CONFIG.bonds.walkVisits });
    if (['walking', 'betrothed'].includes(stage)) Object.assign(c, { stage: 'walking', walks: CONFIG.bonds.walks, walkingOn: back(20), lastWalk: back(1) });
    if (stage === 'betrothed') Object.assign(c, { stage: 'betrothed', yesOn: back(CONFIG.bonds.banns), weddingOn: todayStr() });
    if (stage === 'stranger') delete state.folk[id];
    else state.folk[id].court = c;
    if (state.family?.wife === id) delete state.family;
  }
  save();
  emit('bonds');
  emit('family');
  return true;
}
// …and the family's own steps: 'expecting' (told today) · 'born' (a child born today) · a number (the child that many days old)
export function setFamilyStage(step) {
  if (!PROVING || !state.family) return false;
  if (step === 'expecting') state.family = { ...state.family, expectingOn: todayStr(), child: undefined };
  else if (step === 'born') {
    state.family = { ...state.family, expectingOn: dayAfter(todayStr(), -CONFIG.bonds.born) };
    delete state.family.child;
    bearChild();
  } else if (Number.isFinite(step) && state.family.child) state.family.child = { ...state.family.child, born: dayAfter(todayStr(), -step) };
  else return false;
  save();
  emit('family');
  return true;
}

// ---------- combat-day counters (blows on the dummy, rat respawns) ----------
// A hit on the training dummy is practice only: it never grants XP. dummyHits
// is kept so the swineherd can tell whether the straw man was struck today, and
// so an older save that still carries the counter loads and rolls over as before.

export function recordDummyHit() {
  if (!state.counters || typeof state.counters !== 'object') {
    state.counters = { date: todayStr(), dummyHits: 0, ratsKilled: 0 };
  }
  const n = state.counters.dummyHits;
  state.counters.dummyHits = (typeof n === 'number' && Number.isFinite(n) ? n : 0) + 1;
  save();
}

export function recordRatKill() {
  state.counters.ratsKilled += 1;
  state.coins += CONFIG.rewards.ratCoins;
  save();
  emit('coins');
  return CONFIG.rewards.ratCoins;
}

// ---------- the roads, and Highstrand University ----------
//
// All of it optional (absent = none — no saveVersion bump), as the folk's are:
//   travel   { at: 'martia' | 'campus', peak? } — where he was when the game was left ('martia' was
//            'hollin' until 2026-12-07: migrate() renames an older save's);
//            absent: at home in Brackenley. A load begins him where he was.
//            peak: at the university, which summit (a CAMPUSES id; absent = 'commons')
//   lastPosition { x, y, z, facing } in the current scene, cleared on travel
//   horse    { bought: 'YYYY-MM-DD', name } — his horse, bought in Martia's Foregate
//   school   { enrolled, major, track: 'major' | 'gened' | 'undecided', done: { [lesson id]: date },
//              resume: { lesson, step }, code: { [lesson id]: { [step]: { code, passed } } },
//              notes: [{ id, lesson, at, prompt?, text }], asked: [{ lesson, q, a, at }],
//              checks: { [lesson id]: { right, tries } },
//              tests: { [class id]: { passed?: date, best, of, tries, last? } },   (the final tests)
//              minor?, phd?: { field, attested?, begun }, paths?: { [path id]: [step, …] } }   (advising, below)

export function whereAmI() {
  return state.travel?.at ?? 'village';
}

// peak: at the university, which of its ten summits (CAMPUSES' key) — kept only
// for a peak other than the Commons, so an older save (no `peak`) is the Commons
export function setWhereAmI(at, peak = null, position) {
  state.lastPosition = position;
  if (at === 'village') delete state.travel;
  else state.travel = at === 'campus' && peak && peak !== 'commons' ? { at, peak } : { at };
  save();
  emit('travel');
}

// the peak he was on at the university ('commons' when the save names none)
export function wherePeak() {
  return state.travel?.at === 'campus' ? state.travel.peak ?? 'commons' : null;
}

export function ownsHorse() {
  return !!state.horse;
}

export function horseName() {
  const n = state.horse?.name;
  return typeof n === 'string' && n ? n.slice(0, 20) : null;
}

// Bought from the dealer in Martia's Foregate: coins only, and once. Lands in the
// history as a purchase.
export function buyHorse(name = '') {
  if (state.horse) return { ok: false, why: 'owned' };
  const price = CONFIG.travel.horse.price;
  if (state.coins < price) return { ok: false, why: 'coins' };
  state.coins -= price;
  const n = String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, 20);
  state.horse = { bought: todayStr(), ...(n ? { name: n } : {}) };
  state.history.push({ date: todayStr(), questText: `Bought a horse${n ? `, ${n},` : ''} at ${CONFIG.realm.city}`, statTrained: null, type: 'purchase' }); // (migrate() keeps an older save's line in step with these words)
  save();
  emit('coins');
  emit('shop');
  return { ok: true };
}

export function school() {
  return state.school ?? null;
}

function schoolBook() {
  state.school ??= { enrolled: todayStr(), major: null, track: null };
  return state.school;
}

// The counselor's register: a major chosen (an id from the catalogue), general
// education, or not yet decided. Said again, it changes his choice.
export function enroll({ major = null, track = major ? 'major' : 'gened' } = {}) {
  const book = schoolBook();
  book.major = major;
  book.track = track;
  save();
  emit('school');
}

// the professors he has been introduced to (school.met: { [room id]: date })
export function metProfessor(id) {
  return !!state.school?.met?.[id];
}

export function meetProfessor(id) {
  const book = schoolBook();
  book.met ??= {};
  if (book.met[id]) return false;
  book.met[id] = todayStr();
  save();
  return true;
}

// ---------- advising: his major, a minor, a doctorate, the roads to a profession ----------
//
// The counselors' register (src/school/counselorTalk.js; RUNTIME §1, §4). All of it
// optional in the save (absent = none; no saveVersion bump):
//   school.major   any open major's id — one an older save names by an old id is
//                  followed to the new one (catalogue.js MAJOR_ALIASES) when it is set
//   school.minor   a major's id, taken as a minor (its five classes: minorOf)
//   school.phd     { field: a major's id, attested?: true, begun: 'YYYY-MM-DD' } —
//                  attested: he said, on his honor, that he has finished that field's
//                  degree already (here or elsewhere)
//   school.paths   { [path id]: [step index, …] } — the steps of a road to a licensed
//                  profession he has ticked off (catalogue.js PATHS)
// None of it pays anything: a deed he posts from a counselor's talk pays as any deed
// does, when it is DONE.

// a major chosen (or changed): any open major; false for one the catalogue does not hold
// open. Every class he has finished is kept — a change of major takes nothing away.
export function setMajor(id) {
  const m = majorById(id);
  if (!m?.open) return false;
  // his minor made his major is a minor no longer (a subject is one or the other)
  if (state.school?.minor && majorById(state.school.minor)?.id === m.id) delete state.school.minor;
  enroll({ major: m.id, track: 'major' });
  return true;
}

// a minor: never his own major, nor the J.D. (a professional doctorate is no one's minor)
export function setMinor(id) {
  const m = majorById(id);
  if (!m || m.kind === 'professional' || !minorOf(m.id).length || majorById(state.school?.major)?.id === m.id) return false;
  const book = schoolBook();
  book.minor = m.id;
  save();
  emit('school');
  return true;
}

export function dropMinor() {
  if (!state.school?.minor) return false;
  delete state.school.minor;
  save();
  emit('school');
  return true;
}

// a doctorate begun in a field (a major's id): `attested` — he has finished its degree
// already, on his honor. Begun again in another field, it is that field's from today.
export function beginPhd({ field, attested = false } = {}) {
  const m = majorById(field);
  if (!m || m.kind === 'professional') return false; // (the J.D. is a doctorate of its own: a major)
  const book = schoolBook();
  const was = book.phd?.field === m.id ? book.phd : null;
  book.phd = { field: m.id, begun: was?.begun ?? todayStr(), ...(attested || was?.attested ? { attested: true } : {}) };
  save();
  emit('school');
  return true;
}

export function leavePhd() {
  if (!state.school?.phd) return false;
  delete state.school.phd;
  save();
  emit('school');
  return true;
}

// the steps of a road he has ticked off (indices, in order)
export function pathTicks(pathId) {
  const list = state.school?.paths?.[pathId];
  const n = pathById(pathId)?.steps.length ?? 0;
  // (only steps the road has: a save written by hand may hold anything)
  return Array.isArray(list) ? [...new Set(list)].filter((i) => Number.isInteger(i) && i >= 0 && i < n).sort((a, b) => a - b) : [];
}

// a step ticked off (on = true) or unticked; false for a road or step that is not there
export function tickPath(pathId, step, on = true) {
  const p = pathById(pathId);
  if (!p || !Number.isInteger(step) || step < 0 || step >= p.steps.length) return false;
  const book = schoolBook();
  book.paths ??= {};
  const set = new Set(pathTicks(pathId));
  if (on) set.add(step);
  else set.delete(step);
  if (set.size) book.paths[pathId] = [...set].sort((a, b) => a - b);
  else delete book.paths[pathId];
  if (!Object.keys(book.paths).length) delete book.paths;
  save();
  emit('school');
  return true;
}

// everything he has taken on, in order: his major's program (general education with it),
// his minor's classes, his doctorate's (catalogue.js planOf)
export function myProgram() {
  return planOf(state.school);
}

export function lessonDone(id) {
  return !!state.school?.done?.[id];
}

export function lessonsDone() {
  return Object.keys(state.school?.done ?? {});
}

// A lesson heard to its end. Returns true the first time.
export function finishLesson(id) {
  const book = schoolBook();
  book.done ??= {};
  const first = !book.done[id];
  if (first) book.done[id] = todayStr();
  if (book.resume?.lesson === id) delete book.resume;
  save();
  emit('school');
  return first;
}

// where he left a lesson, to pick it up again (one at a time)
export function resumeAt(id) {
  const r = state.school?.resume;
  return r && r.lesson === id ? r.step : 0;
}

export function keepPlace(id, step) {
  const book = schoolBook();
  book.resume = { lesson: id, step };
  save();
}

// his code on the slate, kept as he types (and whether it passed)
export function savedCode(id, step) {
  return state.school?.code?.[id]?.[step] ?? null;
}

export function keepCode(id, step, code, passed = false) {
  const book = schoolBook();
  book.code ??= {};
  book.code[id] ??= {};
  const was = book.code[id][step];
  book.code[id][step] = { code: String(code).slice(0, 20000), passed: passed || !!was?.passed };
  save();
}

// The final tests (src/school/exam.js — RUNTIME §2.5): school.tests[classId] =
// { passed?: 'YYYY-MM-DD' (the first day it was passed), best, of, tries, last? }.
// Optional (absent = none taken); no saveVersion bump. A class is finished when
// its lessons are heard and its test passed (src/school/progress.js).
export function testOf(classId) {
  return state.school?.tests?.[classId] ?? null;
}

// A test taken: `right` of `of` questions. `left`: walked out of (Esc) — it
// counts as a try, and never as a pass. Returns { passed, first, best, pass }:
// passed this time, passed for the first time ever, his best, the pass mark.
// Pays nothing (the sacred rule: a lesson heard is the only deed of a class).
export function recordTest(classId, { right = 0, of = 0, left = false } = {}) {
  const book = schoolBook();
  book.tests ??= {};
  const t = (book.tests[classId] ??= { best: 0, of, tries: 0 });
  const pass = passMarkFor(of);
  const passed = !left && of > 0 && right >= pass;
  const first = passed && !t.passed;
  t.tries = (t.tries ?? 0) + 1;
  if (!left) {
    if (right >= (t.best ?? 0)) {
      t.best = right;
      t.of = of;
    }
    t.last = todayStr();
  }
  if (first) t.passed = todayStr();
  save();
  emit('school');
  return { passed, first, best: t.best, pass };
}

// a quick question's tally for the lesson: right first time, and how many asked
export function tallyCheck(id, rightFirst) {
  const book = schoolBook();
  book.checks ??= {};
  const t = (book.checks[id] ??= { right: 0, tries: 0 });
  t.tries += 1;
  if (rightFirst) t.right += 1;
  save();
}

// ---------- the notebook ----------

export function notes() {
  return state.school?.notes ?? [];
}

export function addNote({ lesson = null, prompt = '', text }) {
  const t = String(text ?? '').trim();
  if (!t) return null;
  const book = schoolBook();
  book.notes ??= [];
  const note = { id: `n${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`, lesson, at: new Date().toISOString(), text: t.slice(0, 4000), ...(prompt ? { prompt } : {}) };
  book.notes.push(note);
  save();
  emit('notes');
  return note;
}

export function editNote(id, text) {
  const n = notes().find((x) => x.id === id);
  if (!n) return false;
  const t = String(text ?? '').trim();
  if (!t) return removeNote(id);
  n.text = t.slice(0, 4000);
  save();
  emit('notes');
  return true;
}

export function removeNote(id) {
  const book = state.school;
  if (!book?.notes) return false;
  const i = book.notes.findIndex((x) => x.id === id);
  if (i < 0) return false;
  book.notes.splice(i, 1);
  save();
  emit('notes');
  return true;
}

// the questions he asked and the answers given, kept for the notebook (the last hundred)
export function keepQuestion({ lesson = null, q, a }) {
  const book = schoolBook();
  book.asked ??= [];
  book.asked.push({ lesson, q: String(q).slice(0, 1000), a: String(a).slice(0, 4000), at: new Date().toISOString() });
  if (book.asked.length > 100) book.asked.splice(0, book.asked.length - 100);
  save();
  emit('notes');
}

export function askedQuestions() {
  return state.school?.asked ?? [];
}

// ---------- the homework sets and the tutors' practice tests (The Tutors and the Quiet Rooms) ----------
//
// IN-GAME homework, not the real-life homework of a lesson (lesson.homework — a deed for the journal):
// a set of practice questions on a lesson heard, built afresh from the lesson each time it is done
// (src/school/homework.js) — the questions themselves are never saved, only how it went:
//   school.homework = { <lesson id>: { set: 'YYYY-MM-DD', done?: 'YYYY-MM-DD', best, of, tries, last?, missed? } }
//     set     the day it was given (at the lesson's end, or by a tutor) · done  the first day it was finished
//     best/of the most right of how many · tries  times finished · last  the day last finished
//     missed  the ids of the items missed the last time (src/school/homework.js item ids)
//   school.practice = { <class id>: { best, of, tries, last } } — a tutor's practice test, NEVER school.tests
// Optional, read defensively (migrate() vets nothing of the school): no saveVersion bump. Pays nothing.

const okHomework = (h) => h && typeof h === 'object' && typeof h.set === 'string';

export function homeworkOf(lessonId) {
  const h = state.school?.homework?.[lessonId];
  return okHomework(h) ? h : null;
}

// every set given, { lessonId: entry } (only the well-formed)
export function homeworkAll() {
  const all = state.school?.homework;
  if (!all || typeof all !== 'object') return {};
  return Object.fromEntries(Object.entries(all).filter(([, h]) => okHomework(h)));
}

// a set given (at a lesson's end, or by a tutor): true the first time, false if it was given already
export function assignHomework(lessonId) {
  if (!lessonId || homeworkOf(lessonId)) return false;
  const book = schoolBook();
  // (an array is an object too, but the save drops the string keys of one: a map that came in as an array,
  // from a hand-edited or foreign save, is replaced, or what is written here would be gone at the next load)
  if (!book.homework || typeof book.homework !== 'object' || Array.isArray(book.homework)) book.homework = {};
  book.homework[lessonId] = { set: todayStr(), best: 0, of: 0, tries: 0 };
  save();
  emit('school');
  return true;
}

// the sets waiting: given and not yet finished, the oldest first
export function homeworkWaiting() {
  return Object.entries(homeworkAll())
    .filter(([, h]) => !h.done)
    .sort((a, b) => (a[1].set < b[1].set ? -1 : a[1].set > b[1].set ? 1 : 0))
    .map(([id]) => id);
}

// a set finished: { right, of, missed: [item ids] } → { first, best } (given now if it never was)
export function recordHomework(lessonId, { right = 0, of = 0, missed = [] } = {}) {
  if (!lessonId) return null;
  assignHomework(lessonId);
  const h = schoolBook().homework[lessonId];
  const today = todayStr();
  const first = !h.done;
  h.tries = (h.tries ?? 0) + 1;
  if (right > (h.best ?? 0) || !h.of) {
    h.best = Math.max(h.best ?? 0, right);
    h.of = of;
  }
  h.last = today;
  h.done ??= today;
  h.missed = Array.isArray(missed) ? missed.slice(0, 20).map(String) : [];
  save();
  emit('school');
  return { first, best: h.best, of: h.of };
}

export function dropHomework(lessonId) {
  if (!homeworkOf(lessonId)) return false;
  delete state.school.homework[lessonId];
  save();
  emit('school');
  return true;
}

export function practiceOf(classId) {
  const p = state.school?.practice?.[classId];
  return p && typeof p === 'object' && Number.isFinite(p.tries) ? p : null;
}

// a practice test handed in: { right, of } → { best, of, tries, pass, passed } (passed: by the real test's share)
export function recordPractice(classId, { right = 0, of = 0 } = {}) {
  if (!classId || !of) return null;
  const book = schoolBook();
  if (!book.practice || typeof book.practice !== 'object' || Array.isArray(book.practice)) book.practice = {};
  const p = (book.practice[classId] = practiceOf(classId) ? book.practice[classId] : { best: 0, of, tries: 0 });
  p.tries += 1;
  if (right >= p.best) {
    p.best = right;
    p.of = of;
  }
  p.last = todayStr();
  save();
  emit('school');
  const pass = passMarkFor(of);
  return { best: p.best, of: p.of, tries: p.tries, pass, passed: right >= pass };
}

// ---------- the library (papers, the computers' drafts, the study carrels) ----------
//
// The Library under the Falls at Highstrand (src/school/library.js). All of it
// optional (absent = none — no saveVersion bump):
//   papers   [PAPER, …]  what he has printed and taken from the printers' tray, oldest
//            first, the newest PAPERS_KEPT kept. A PAPER is plain data that stands alone
//            (src/school/papers.js has its shape and why): { id, kind: 'code' | 'page' |
//            'notes' | 'chapter', title, body, lang?: 'js' | 'web', author, printedAt, where }
//   library  { drafts: [{ id, name, lang: 'js' | 'web', code, at }],   the computers' drafts
//              open: draft id,                                         the one last worked on
//              study: { cards: { [card id]: { box, due, seen, right, miss } },  the carrels'
//                       sessions, last } }                             spaced review (study.js)

const PAPERS_KEPT = 60;
const DRAFTS_KEPT = 20;
const DRAFT_CODE_MAX = 20000;
// ⚠ the same as src/school/papers.js: PAPER_KINDS, PAPER_TITLE_MAX, PAPER_BODY_MAX
const PAPER_SHAPE = { kinds: ['code', 'page', 'notes', 'chapter'], titleMax: 80, bodyMax: 40000 };

export function papers() {
  return state.papers ?? [];
}

// A paper taken from the tray (or, one day, handed to him by another player):
// its shape checked and tidied, an id and a time given if it has none (or an
// id already in his papers), kept, and the oldest let go past PAPERS_KEPT.
// Returns the paper as kept, or null if it is no paper at all.
export function addPaper(p) {
  if (!p || typeof p !== 'object' || !PAPER_SHAPE.kinds.includes(p.kind)) return null;
  const list = (state.papers ??= []);
  const taken = (id) => list.some((x) => x.id === id);
  const at = new Date(p.printedAt);
  const paper = {
    id: typeof p.id === 'string' && /^[\w-]{1,40}$/.test(p.id) && !taken(p.id) ? p.id : `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
    kind: p.kind,
    title: String(p.title ?? '').replace(/\s+/g, ' ').trim().slice(0, PAPER_SHAPE.titleMax) || 'A paper',
    body: String(p.body ?? '').slice(0, PAPER_SHAPE.bodyMax),
    ...(p.kind === 'code' ? { lang: p.lang === 'web' ? 'web' : 'js' } : {}),
    author: typeof p.author === 'string' && p.author.trim() ? p.author.trim().slice(0, 40) : null,
    printedAt: Number.isNaN(at.getTime()) ? new Date().toISOString() : at.toISOString(),
    where: typeof p.where === 'string' && p.where.trim() ? p.where.trim().slice(0, 60) : 'Highstrand Library',
  };
  list.push(paper);
  if (list.length > PAPERS_KEPT) list.splice(0, list.length - PAPERS_KEPT);
  save();
  emit('papers');
  return paper;
}

export function removePaper(id) {
  const list = state.papers;
  const i = list ? list.findIndex((x) => x.id === id) : -1;
  if (i < 0) return false;
  list.splice(i, 1);
  save();
  emit('papers');
  return true;
}

export function renamePaper(id, title) {
  const p = papers().find((x) => x.id === id);
  const t = String(title ?? '').replace(/\s+/g, ' ').trim().slice(0, PAPER_SHAPE.titleMax);
  if (!p || !t) return false;
  p.title = t;
  save();
  emit('papers');
  return true;
}

function libraryBook() {
  state.library ??= {};
  return state.library;
}

// the computers' drafts, as he left them
export function drafts() {
  return state.library?.drafts ?? [];
}

// A draft written or changed: a new one when it has no id (or an id not kept),
// else that one. Returns the draft as kept (null when the drafts are full).
export function keepDraft({ id = null, name, lang, code }) {
  const book = libraryBook();
  const list = (book.drafts ??= []);
  let d = id ? list.find((x) => x.id === id) : null;
  if (!d) {
    if (list.length >= DRAFTS_KEPT) return null;
    d = { id: `d${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}` };
    list.push(d);
  }
  if (name !== undefined) d.name = String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, 40) || d.name || 'Untitled';
  d.name ??= 'Untitled';
  if (lang !== undefined || !d.lang) d.lang = lang === 'web' ? 'web' : 'js';
  if (code !== undefined || d.code === undefined) d.code = String(code ?? '').slice(0, DRAFT_CODE_MAX);
  d.at = new Date().toISOString();
  save();
  return d;
}

export function removeDraft(id) {
  const list = state.library?.drafts;
  const i = list ? list.findIndex((x) => x.id === id) : -1;
  if (i < 0) return false;
  list.splice(i, 1);
  if (state.library.open === id) delete state.library.open;
  save();
  return true;
}

export const draftsFull = () => drafts().length >= DRAFTS_KEPT;

// the draft last worked on (the computer opens on it)
export function openDraftId() {
  return state.library?.open ?? null;
}

export function setOpenDraft(id) {
  const book = libraryBook();
  if (id) book.open = id;
  else delete book.open;
  save();
}

// the carrels' spaced review: each card's box and when it is due again
export function studyProgress() {
  return state.library?.study?.cards ?? {};
}

export function keepCard(id, entry) {
  const book = libraryBook();
  book.study ??= {};
  book.study.cards ??= {};
  book.study.cards[id] = entry;
  save();
}

// a sitting finished (counted, for the carrel's word on how it goes)
export function studySessionDone() {
  const book = libraryBook();
  book.study ??= {};
  book.study.sessions = (book.study.sessions ?? 0) + 1;
  book.study.last = todayStr();
  save();
  emit('library');
}

export function studySessions() {
  return state.library?.study?.sessions ?? 0;
}

// the whiteboards of the Quiet Rooms' study rooms (The Tutors and the Quiet Rooms), what he wrote on
// each: library.boards = { <room id>: model } — the model is src/school/boardmodel.js's (its strokes and
// its typed words, never a picture), kept as he left it and painted back on the board at every load.
// A model whose JSON is longer than BOARD_MAX is refused (keepBoard → false: the editor says so).
export const BOARD_MAX = 64 * 1024;

export function boardOf(id) {
  const b = state.library?.boards?.[id];
  return b && typeof b === 'object' && Array.isArray(b.items) ? b : null;
}

export function keepBoard(id, model) {
  if (!id || !model || !Array.isArray(model.items)) return false;
  let text;
  try {
    text = JSON.stringify(model);
  } catch {
    return false;
  }
  if (text.length > BOARD_MAX) return false;
  const book = libraryBook();
  if (!book.boards || typeof book.boards !== 'object' || Array.isArray(book.boards)) book.boards = {};
  const prev = book.boards[id];
  book.boards[id] = JSON.parse(text);
  try {
    save();
  } catch {
    // the device refused the write (its storage is full): take the board back out of memory, or every
    // later save (a deed's XP among them) would carry it and be refused too, and a board opened again
    // would show words that were never kept
    if (prev === undefined) delete book.boards[id];
    else book.boards[id] = prev;
    return false;
  }
  emit('library');
  return true;
}

export function clearBoard(id) {
  if (!state.library?.boards?.[id]) return false;
  delete state.library.boards[id];
  save();
  emit('library');
  return true;
}

// ---------- the training: his mentor, his title, his arts and his keys (The Four Masters; five since ----------
// ---------- The Five Virtues, 2026-12-14) ----------
// state.training = { mentor, since, title, learned: { <art id>: 'YYYY-MM-DD' }, keys: [id | null] × 6,
//                    focus?, building?, shown?, been? }
// At the rank of Squire he chooses ONE of the five masters of the Brackenwood as his mentor, for the whole
// game (CONFIG.masters): his mentor gives him the work and crowns him. Each master teaches ONLY his own
// path's arts, to any squire (One Kind Each) — so he may learn all five paths, a master a path — each once
// its OWN virtue has reached the art's level (src/state/paths.js), and every art strikes with its own
// virtue. His TITLE is the
// path of his strongest virtue (titleOf): it is kept here, and changes only when another virtue passes it
// (settleTitle). His outfit and the share of a blow it turns aside are his title's. He carries six arts on
// the keys 1–6 (any he has learned, set on the Character page); a new one goes on the first empty key.
//   focus: the spellcaster in his hand ('wand' | 'book' | 'staff'; null or absent: his weapon) — for anyone
//          who knows a wizard's spell. His first spell puts the wand in his hand.
//   building: a device Master Gervase has taught and he has not yet built at his MENTOR's workbench (one at
//          a time: it holds back only the next device, never another path's art)
//   shown: the day Master Gervase showed his squire the knocking stone
//   been: the named places he has stood in since he had a mentor (the dragic's Shadow Step, at its last reach)
// Absent = no mentor yet — every older save but a v5 one (migrate turns v5's `path` into this): no version
// bump. Nothing of it is for sale, and nothing of it pays XP.

const NUMBERED = new Set(allNumbered().map((a) => a.id)); // every art the masters teach (never the F-arts)
const KEY_SLOTS = [0, 1, 2, 3, 4, 5]; // the keys 1–6, as indexes
const STONE_KEEPER = 'gervase'; // the master whose squires are shown the knocking stone over his workshop
// an art he has learned: one of the numbered, learned on a day (and never a word every object has, like "__proto__")
const knows = (learned, id) => typeof id === 'string' && NUMBERED.has(id) && !!learned[id];
const knowsSpell = (learned) => artsOf('wizard').some((a) => !!learned[a.id]);
// His title by the rule (titleOf), and never anything but one of the paths: levels a hand-edited save
// wrote as words ("9") match no level, and would leave him no title at all — then the one he held stands,
// or his mentor's own path.
function titleFor(stats, held, mentor) {
  const own = CONFIG.masters[mentor]?.path ?? null;
  const next = titleOf(stats, held, own);
  return Object.hasOwn(PATHS, next ?? '') ? next : held ?? own ?? PATH_ORDER[0];
}

export function getTraining() {
  return state.training ?? null;
}
export function mentorId() {
  return state.training?.mentor ?? null;
}
export function titlePath() {
  return state.training?.title ?? null;
}

// a mentor may be chosen from Squire on, and only once
export function canChooseMentor() {
  return !state.training && rankStep(state.rank) >= rankStep(CONFIG.paths.minRank);
}

// He becomes this master's squire, for the whole game. His first title is the path of his strongest virtue
// (his mentor's own, if it is among the strongest). No spellcaster yet: the wand comes with his first spell.
export function chooseMentor(id) {
  if (typeof id !== 'string' || !Object.hasOwn(CONFIG.masters, id) || !canChooseMentor()) return false;
  state.training = {
    mentor: id,
    since: new Date().toISOString(),
    title: titleFor(state.stats, null, id),
    learned: {},
    keys: KEY_SLOTS.map(() => null),
  };
  state.history.push({ date: todayStr(), questText: `Became the squire of ${masterWho(id)}`, statTrained: null, type: 'mentor' });
  save();
  emit('training');
  return true;
}

// His title kept true to his virtues: → the new title if it changed (and a line of it in the history), else
// null. The caller saves and emits 'title'. (A load settles it in migrate(), and tells nothing: it only
// puts right what a save says.)
function retitle() {
  const t = state.training;
  if (!t) return null;
  const next = titleFor(state.stats, t.title, t.mentor);
  if (next === t.title) return null;
  t.title = next;
  const path = PATHS[next];
  state.history.push({ date: todayStr(), questText: `Became ${an(path.name)}: ${STAT_NAMES[path.virtue]} is now his strongest virtue`, statTrained: null, type: 'title' });
  return next;
}
// → the new title if it changed (written to the history, saved, and 'title' emitted), else null
export function settleTitle() {
  const next = retitle();
  if (!next) return null;
  save();
  emit('title');
  return next;
}

// the level of a path's virtue (Athleticism for the sword's arts …), with a mentor or without
export function virtueLevelOf(pathId) {
  const path = typeof pathId === 'string' && Object.hasOwn(PATHS, pathId) ? PATHS[pathId] : null;
  return path ? state.stats[path.virtue].level : 0;
}

// how hard a path's arts strike: each level of its OWN virtue past the first adds a share
export function pathPower(pathId) {
  return 1 + Math.max(0, virtueLevelOf(pathId) - 1) * CONFIG.paths.powerPerLevel;
}

// the share of a blow his outfit turns aside by itself — his title's outfit at his rank (0 with no mentor: he has none)
export function outfitShare() {
  const t = state.training;
  const table = t ? CONFIG.paths.armor[t.title] : null;
  return table ? table[armorTier(state.rank)] : 0;
}

// the share of a blow turned aside: his outfit's, and the smith's armor he wears joined to it (src/state/gear.js;
// with none worn, the outfit's own number itself)
export function armorShare() {
  return armorShareWith(state, outfitShare());
}

// his health against a man's own, by his title (the meric's is the most: CONFIG.paths.health; 1 with no mentor)
export function healthShare() {
  const t = state.training;
  const share = t && Object.hasOwn(CONFIG.paths.health, t.title) ? CONFIG.paths.health[t.title] : 1;
  return Number.isFinite(share) && share > 0 ? share : 1;
}

// Every point of XP he has ever earned, all five virtues together: what the levels he holds cost (level L
// took 100 × (1 + 2 + … + (L − 1))), and what he has toward the next of each. It is what a mind is weighed
// against (CONFIG.minds): the dragic's Dominion, Body Switch and Aura Blast.
export function totalXp() {
  return Object.values(state.stats).reduce((sum, st) => {
    const level = Number.isFinite(st?.level) && st.level >= 1 ? Math.floor(st.level) : 1;
    const xp = Number.isFinite(st?.xp) && st.xp > 0 ? st.xp : 0;
    return sum + (CONFIG.xpPerLevel * level * (level - 1)) / 2 + xp;
  }, 0);
}

// The named places he has stood in (the glue names them and says when he stands in one): the dragic's
// Shadow Step, once Influence reaches its last reach, goes to any of them. Kept from the day he has a mentor.
export function placesBeen() {
  return state.training?.been ? [...state.training.been] : [];
}
export function notePlace(id) {
  const t = state.training;
  if (!t || typeof id !== 'string' || !id || id.length > 24) return false;
  if (t.been?.includes(id)) return false;
  if ((t.been?.length ?? 0) >= 40) return false;
  t.been = [...(t.been ?? []), id];
  save();
  return true;
}

// A master teaches an art: one of the numbered, not yet learned, the next of its path, and only once its
// OWN virtue has reached its level — to a squire (a man with a mentor, whoever that is). `from`, the master
// teaching, must be that path's own: each teaches his own kind and no other (One Kind Each). A device is
// taught at the lesson and learned here only as it is BUILT at his mentor's bench (no `from` then): while
// another waits there, no other device is learned. The art goes on the first empty key.
// → { key } (1–6, or null when all six keys are full: it is learned, not carried), or false.
export function learnArt(id, from = null) {
  const t = state.training;
  if (!t || !NUMBERED.has(id) || t.learned[id]) return false;
  const art = artById(id);
  if (from !== null && pathOfMaster(from) !== art.path) return false; // (a master teaches his own kind only)
  if (nextOf(art.path, t.learned) !== art) return false; // (a path's arts come in their order)
  if (virtueLevelOf(art.path) < art.level) return false;
  if (builtAtBench(art) && t.building && t.building !== id) return false;
  const firstSpell = art.path === 'wizard' && !knowsSpell(t.learned);
  t.learned = { ...t.learned, [id]: todayStr() };
  if (t.building === id) delete t.building; // (a device: built)
  const at = t.keys.indexOf(null);
  if (at >= 0) t.keys = t.keys.map((k, i) => (i === at ? id : k));
  if (firstSpell) t.focus = 'wand'; // (his first spell puts the wand in his hand, ready to cast)
  state.history.push({ date: todayStr(), questText: `Learned ${art.name} from ${masterWho(masterOfPath(art.path))}`, statTrained: null, type: 'lesson' });
  save();
  emit('training');
  return { key: at >= 0 ? at + 1 : null };
}

// A device Master Gervase has taught and that waits to be BUILT at his mentor's workbench, or null. Kept in the
// save, so a lesson heard is not lost with the tab; learnArt clears it.
export function artToBuild() {
  const t = state.training;
  const id = t?.building;
  return t && NUMBERED.has(id) && builtAtBench(artById(id)) && !t.learned[id] ? id : null;
}
export function setArtToBuild(id) {
  const t = state.training;
  if (!t) return false;
  if (id === null || id === undefined) delete t.building;
  else if (NUMBERED.has(id) && builtAtBench(artById(id)) && !t.learned[id]) t.building = id;
  else return false;
  save();
  emit('training');
  return true;
}

// every numbered art he has learned, of all the paths: the paths in their order, each path's in its own
export function artsKnown() {
  const t = state.training;
  return t ? allNumbered().filter((a) => !!t.learned[a.id]) : [];
}

// ----- the keys 1–6 -----

// what is on the six keys: an art's id or null each (a copy; six nulls with no mentor)
export function keysOf() {
  return state.training ? [...state.training.keys] : KEY_SLOTS.map(() => null);
}
// the first key with nothing on it (1–6), or null when all six are full — or he has no mentor, and no keys
export function firstEmptyKey() {
  if (!state.training) return null;
  const at = state.training.keys.indexOf(null);
  return at >= 0 ? at + 1 : null;
}
// An art he has learned put on key k (1–6), or the key emptied (null). An art already on another key
// changes places with whatever was on k.
export function setKey(k, artId) {
  const t = state.training;
  if (!t || !Number.isInteger(k) || k < 1 || k > 6) return false;
  if (artId !== null && !knows(t.learned, artId)) return false;
  const keys = [...t.keys];
  const was = artId === null ? -1 : keys.indexOf(artId);
  if (was >= 0) keys[was] = keys[k - 1];
  keys[k - 1] = artId;
  t.keys = keys;
  save();
  emit('training');
  return true;
}

// ----- the spellcaster -----

// he knows a wizard's spell (any): from then he may take up a wand, a book or a staff (X)
export function knowsWizardArt() {
  return !!state.training && knowsSpell(state.training.learned);
}
// the spellcaster in his hand: 'wand' | 'book' | 'staff', or null (his weapon is in hand)
export function focusInHand() {
  return knowsWizardArt() ? state.training.focus ?? null : null;
}
export function setFocus(focus) {
  if (!knowsWizardArt()) return false;
  if (focus !== null && !(typeof focus === 'string' && Object.hasOwn(FOCI, focus))) return false; // (one of the three's own names: not a word every object has)
  state.training.focus = focus;
  save();
  emit('training');
  return true;
}

// ----- the knocking stone (Master Gervase's workshop, under the ground) -----

// has Master Gervase shown his squire the stone? (to no one else does it open)
export function stoneShown() {
  const t = state.training;
  return !!t && t.mentor === STONE_KEEPER && typeof t.shown === 'string' && !!t.shown;
}
// he is shown it: the day is kept (the first day — a second showing changes nothing). His squires only.
export function showStone() {
  const t = state.training;
  if (!t || t.mentor !== STONE_KEEPER) return false;
  if (!t.shown) {
    t.shown = todayStr();
    save();
    emit('training');
  }
  return true;
}

// state.arc = { <task>: { taken, done?, how? }, militia?: { raised }, crowned? } — the
// Ascension's work: `wolves`, `boar`, `bandits` each taken from his mentor and won
// by 'arms' or by 'wits'; the militia raised; the Coronation held. Absent = none.
const TASKS = ['wolves', 'boar', 'bandits'];

// how many of the VILLAGE know him by name: the three elders and the householders alike — but not
// those he has met along the road (Hugh, the horse dealer at Martia, is no neighbor of Brackenley)
const MET_ELSEWHERE = ['dealer'];
const metElsewhere = (id) => MET_ELSEWHERE.includes(id) || id.startsWith('martia:'); // (everyone of the city: ids `martia:<who>`)
export function knownFolk() {
  return Object.entries(state.folk ?? {}).filter(([id, f]) => f?.met && !metElsewhere(id)).length;
}

// 'closed' (his rank is not yet enough) · 'open' (his mentor has it to give) · 'taken' · 'done'
export function taskState(id) {
  const t = state.arc?.[id];
  if (t?.done) return 'done';
  if (t?.taken) return 'taken';
  return rankStep(state.rank) >= rankStep(CONFIG.arc[id].rank) ? 'open' : 'closed';
}

export function takeTask(id) {
  if (!TASKS.includes(id) || taskState(id) !== 'open') return false;
  state.arc = { ...state.arc, [id]: { taken: todayStr() } };
  save();
  emit('arc');
  return true;
}

// The work done, by arms or by wits: the bounty paid once, and the deed list told.
// Coin and a name — never XP, streak or stamina: virtue is earned only by real deeds.
export function finishTask(id, how, told) {
  if (!TASKS.includes(id) || taskState(id) !== 'taken') return null;
  const pay = CONFIG.arc[id].pay;
  state.arc = { ...state.arc, [id]: { ...state.arc[id], done: todayStr(), how } };
  state.coins += pay;
  state.history.push({ date: todayStr(), questText: told, statTrained: null, type: 'chapter' });
  // the boar's and the bandits' work each win a scarce piece (src/state/gear.js WON): given here, worn at once
  // when its slot is empty or holds a lower grade (a won sword waits at the chest), and told with its own line
  const won = id === 'boar' || id === 'bandits' ? grantWon(state, id) : null;
  save();
  emit('arc');
  emit('coins');
  if (won) emit('gear');
  return { pay, how };
}

// the militia: the village will muster for a Knight whom enough of them know
export function militiaRaised() {
  return !!state.arc?.militia?.raised;
}
export function canRaiseMilitia() {
  return !militiaRaised() && rankStep(state.rank) >= rankStep(CONFIG.arc.militia.rank) && knownFolk() >= CONFIG.arc.militia.friends;
}
export function raiseMilitia() {
  if (!canRaiseMilitia()) return false;
  state.arc = { ...state.arc, militia: { raised: todayStr() } };
  state.history.push({ date: todayStr(), questText: `Raised the militia of ${CONFIG.realm.village}`, statTrained: null, type: 'chapter' });
  save();
  emit('arc');
  return true;
}
// how many will stand with him: more as more of the village know him
export function militiaStrength() {
  if (!militiaRaised()) return 0;
  return Math.min(CONFIG.arc.militia.max, Math.max(2, Math.floor(knownFolk() / 3)));
}

// the Coronation: earned the moment he reached King (coronationAt); HELD when the
// ceremony has been seen. From then on he wears the crown. (Owed to a KING only:
// the old v11 migration could leave a save a Lord again with coronationAt still
// set — its crown waits until he truly stands at King.)
export function coronationOwed() {
  return state.rank === 'King' && !!state.coronationAt && !state.arc?.crowned;
}
export function isCrowned() {
  return state.rank === 'King' && !!state.arc?.crowned; // (a King's: as the crown is owed, above)
}
export function holdCoronation() {
  if (!coronationOwed()) return false;
  state.arc = { ...state.arc, crowned: todayStr() };
  save();
  emit('arc');
  return true;
}

// ---------- the Proving Ground (the test world, ?test=1) ----------
// Its console sets things no rule of the game does — a level, a streak, a
// full purse. A command edits getState() by hand, then calls commit() to save
// and to tell the listeners which parts moved. All three are dead in the
// true world: no code path can hand-edit the real save.

export function commit(...reasons) {
  if (!PROVING) return;
  // levels set by hand: his title follows them, as it follows a level won (addXp)
  const titled = reasons.includes('stats') ? retitle() : null;
  save();
  for (const reason of reasons) emit(reason);
  if (titled) emit('title');
}

// Martia's own commit — the save stored and the listeners told — in the true world as in the test world: a
// district changes its section of state.martia (src/state/martiaState.js martiaSave) and calls this, as
// ctx.state.commit. It is no hand-edit of the save: only Martia's glue is handed it (src/martia/martia.js).
export function commitMartia(reason = 'martia') {
  save();
  emit(reason);
}

// the test world begun again: its save is thrown away (the caller reloads)
export function wipeSave() {
  if (!PROVING) return;
  storage().removeItem(SAVE_KEY);
  sealed = true;
}

// the true save copied over the test world's (the caller reloads). The true
// save is only read. Returns false if there is none to copy.
export function copyTrueSave() {
  if (!PROVING) return false;
  return importSave((release?.account.accountInfo ? release.account.mainSave : storage().getItem(CONFIG.saveKey)) ?? '');
}
