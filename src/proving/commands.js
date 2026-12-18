// The Proving Ground's commands — what the test world's command line can do.
//
// Each entry in COMMANDS is one command:
//   name     the word that is typed
//   also     other words that mean the same (optional)
//   group    the heading it is listed under by `help`
//   usage    how it is typed, shown by `help`
//   about    one line of what it does, shown by `help`
//   run(args, game)   does it. `args` are the words typed after the name.
//            Return the line to show, or call fail('…') to refuse.
//
// TO ADD A COMMAND, add an entry. Two things are to hand:
//   getState()  the save itself. Edit it, then commit('coins') (or 'stats',
//               'stamina', 'quests', 'farm', 'shop', 'chest', 'streak') so it
//               is stored and the HUD and the world follow.
//   game        main.js's handle on the running game: player, world, rouse(),
//               moveTo(x, z, y?), applyPurchases(), abed(), stranger().
// Prefer the game's own functions (addXp, completeDaily, drainStamina …) to
// editing by hand where one exists — then the command tests the real rule.
import { CONFIG, rankForTotalLevels, MASTER_ORDER, masterWho } from '../state/config.js';
import { LAYOUT } from '../scene/layout.js';
import { ROAD } from '../scene/realm.js';
import { todayStr, yesterdayStr, weekStartStr, monthStartStr } from '../state/dates.js';
import {
  getState, commit, wipeSave, copyTrueSave, STAT_NAMES, addXp, totalLevels,
  staminaCap, drainStamina, dailyDoneToday, dailyDeeds,
  postDaily, completeDaily, postWeekly, completeWeekly, postMonthly, completeMonthly,
  dayRoom, dayFullWords,
  FARM_JOBS, farmJob, workFarmRow, heroName, setHeroName, heroLooks, setHeroLooks, folkMet, farmStanding, hireFarmHand, farmLessonDue, teachFarmRule, farmCall, answerFarmCall, farmFired, farmTaught, farmWarnings, farmTerms, farmShare,
  getVow, swearVow, markVowDay, forgetVow, candleLeft,
  sleepPlan, setSleepPlan, sleepAsks,
  setMajor, setMinor, dropMinor, beginPhd, leavePhd, tickPath, pathTicks, stoneShown,
  metProfessor, homeworkAll, homeworkWaiting, assignHomework, recordHomework, boardOf, clearBoard,
  BRIDES, courtOf, setBondStage, setFamilyStage, family, child, childStage,
} from '../state/state.js';
import { vowTally, shiftDay } from '../state/vow.js';
import { hmLabel, nightToAsk } from '../state/sleep.js';
import { REAL_HERO } from '../player/heroLook.js';
import { WALK_MULT } from '../player/walking.js';
import { heightWords } from '../player/playerMesh.js';
import { looksWords } from '../ui/looks.js';
import { timeLabel, spanLabel } from '../state/plans.js';
import { RULES } from '../state/farming.js';
import { passDays, setHour, realClock, clockMoved, reloadWith, worldUrl } from './proving.js';
import { HOUSEHOLDS } from '../folk/households.js';
import { CLASSES, classById, lessonCount, majorById, minorOf, pathById, PATHS } from '../school/catalogue.js';
import { passMarkFor } from '../school/progress.js';
import { CAMPUSES } from '../school/catalogue.js';
import { TUTORS } from '../school/tutors.js';
import { spentToday } from '../ai/tutorLedger.js';
import { ascentCommands } from './ascentCommands.js';

// a peak by its id or its name, whole or in part ("tech", "coppercrown", "commons", "highstrand commons") → its id, or null
function peakOf(said) {
  const w = (said ?? '').trim().toLowerCase();
  if (!w) return null;
  if (CAMPUSES[w]) return w;
  return Object.keys(CAMPUSES).find((id) => {
    const name = CAMPUSES[id].name.toLowerCase();
    return name === w || name.split(/\s+/).includes(w);
  }) ?? null;
}

// a command refused: the line is shown to the player, nothing else happens
export class Refusal extends Error {}
export function fail(line) {
  throw new Refusal(line);
}

// Commands that come from a part of the game that is not in the first load (Martia's districts: each exports
// a COMMANDS table, and Martia's glue hands them in here once the city's own chunk is in — this file imports
// nothing of it). Each row is a command as above — name, also?, group, usage, about — but its run is
// run(args, game, { fail }). → how many were added. A row is REFUSED — left out, and said once with the reason
// (console.error) — when
//   · it has no name, or no run;
//   · it has no `group`, `usage` or `about` (each a string with something in it): `help` prints all three;
//   · its `also` is anything but a list of words;
//   · one of its words (its name, its `also`) is not ONE word of small letters, digits, - and _ beginning with a
//     letter: the console reads the first word typed, in small letters, so no other could ever be typed
//     (`martia smith` is the command `martia` given the word `smith`);
//   · one of its words is the console's own — help, make, forget — which the console answers itself and never
//     looks up here;
//   · one of its words is already a command's (one of this file's, or a row added before it).
// The console's own words are src/proving/console.js line 31, `const RESERVED = ['help', 'make', 'forget']` —
// mirrored here, since console.js imports this file and the other way round would be a circle; a word is
// console.js line 53's (what `make` asks of a name). Keep them in step.
const CONSOLE_WORDS = ['help', 'make', 'forget'];
const ONE_WORD = /^[a-z][a-z0-9_-]*$/;
const filled = (v) => typeof v === 'string' && v.trim().length > 0;
export function addCommands(rows) {
  let added = 0;
  for (const row of rows ?? []) {
    const why = whyRefused(row);
    if (why) {
      console.error(`The test world's command “${row?.name}” could not be added: ${why}.`);
      continue;
    }
    COMMANDS.push({ ...row, run: (args, game) => row.run(args, game, { fail }) });
    added++;
  }
  return added;
}
// why a row handed to addCommands is refused, in a few words — or null: it may be added
function whyRefused(row) {
  if (!filled(row?.name)) return 'it has no name';
  if (typeof row.run !== 'function') return 'it has no run';
  const lacks = ['group', 'usage', 'about'].filter((k) => !filled(row[k]));
  if (lacks.length) return `it has no ${lacks.join(', no ')} (help lists a command by all three)`;
  const also = row.also ?? [];
  if (!Array.isArray(also) || !also.every(filled)) return 'its `also` is not a list of words';
  const words = [row.name, ...also];
  const odd = words.find((w) => !ONE_WORD.test(w));
  if (odd) return `“${odd}” could never be typed (one word of small letters and digits, beginning with a letter)`;
  const own = words.find((w) => CONSOLE_WORDS.includes(w));
  if (own) return `“${own}” is the command line’s own word`;
  const taken = words.find((w) => COMMANDS.some((c) => c.name === w || c.also?.includes(w)));
  if (taken) return `the word “${taken}” is taken`;
  return null;
}

// ---------- reading what was typed ----------

// "wis", "wisdom", "Wisd" → 'wis'
function virtueKey(word) {
  const w = (word ?? '').toLowerCase();
  const hit = Object.entries(STAT_NAMES).find(([key, name]) => w === key || (w.length >= 3 && name.toLowerCase().startsWith(w)));
  if (!hit) fail(`Which virtue? ${Object.entries(STAT_NAMES).map(([k, n]) => `${k} (${n})`).join(', ')}.`);
  return hit[0];
}

function wholeNumber(word, what, min, max) {
  const n = Number(word);
  if (!Number.isInteger(n) || n < min || n > max) fail(`${what} must be a whole number from ${min} to ${max}.`);
  return n;
}

// The proving ground's pace, as a percentage of a man's walk (100 = CONFIG.player).
// Past this the stride only skates, so a higher number is held here.
const PACE_MAX = 400;

// one decimal, without turning a small pace into 0
function onePlace(n) {
  if (!(n > 0)) return '0';
  const r = Math.round(n * 10) / 10;
  if (r >= 0.1) return Number.isInteger(r) ? String(r) : r.toFixed(1);
  return String(Number(n.toPrecision(2)));
}

// "150", "150%", "150 %" → 150. Anything else, or zero or less, is refused.
function pacePercent(words) {
  const raw = words.join('').trim().replace(/^%/, '').replace(/%$/, '');
  if (!/^\d+(\.\d+)?$/.test(raw) || !(Number(raw) > 0)) {
    fail('A pace is a percentage of normal, and it has to be above zero. 100 is an ordinary walk, 50 is half speed, 150 is half again as fast — a “%” may follow the number.');
  }
  return Number(raw);
}

function paceLine(pct) {
  const walk = CONFIG.player.walkSpeed * pct / 100;
  const sprint = walk * CONFIG.player.sprintMult;
  if (REAL_HERO) return `His pace is ${onePlace(pct)}% of normal — a walk of ${onePlace(walk * WALK_MULT)}, a jog of ${onePlace(walk)}, a sprint of ${onePlace(sprint)}.`;
  return `His pace is ${onePlace(pct)}% of normal — a walk of ${onePlace(walk)}, a sprint of ${onePlace(sprint)}.`;
}

// "7", "7:30", "19:45", "7pm", "7:30pm" → { h, m }, or null if it is no time
function clockTime(word) {
  const t = /^(\d{1,2})(?::(\d{2}))?(am|pm)?$/i.exec(word ?? '');
  if (!t) return null;
  let h = Number(t[1]);
  const m = Number(t[2] ?? 0);
  const half = t[3]?.toLowerCase();
  if (half && (h < 1 || h > 12)) return null;
  if (half === 'pm' && h < 12) h += 12;
  if (half === 'am' && h === 12) h = 0;
  return h <= 23 && m <= 59 ? { h, m } : null;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// the test world's day and hour, as words
export function clockText() {
  const now = new Date();
  const day = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  const hour = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return `${day}, ${hour}`;
}

// ---------- shared pieces ----------

// The rank follows the levels. addXp(…, 0) is the game's own recount: it sets
// the rank and, the first time it reaches King, holds the Coronation. Brought
// below King again, the crown is taken back so it can be won a second time.
function recountRank() {
  const s = getState();
  if (rankForTotalLevels(totalLevels()) !== 'King') {
    s.coronationAt = null;
    // (and the ceremony held for it, since v5: arc.crowned — or a Squire would keep the crown on his head)
    if (s.arc?.crowned) {
      delete s.arc.crowned;
      commit('arc');
    }
  }
  addXp('ath', 0);
  return `${s.rank}, ${totalLevels()} virtue levels in total`;
}

const POST = { daily: postDaily, weekly: postWeekly, monthly: postMonthly };
const COMPLETE = { daily: completeDaily, weekly: completeWeekly, monthly: completeMonthly };

// A quest posted (if none is waiting) and completed by the game's own rule.
// Several virtues may be named — the XP is shared among them. The daily takes
// the first of today's deeds still waiting, and posts another if none is.
function completeQuest(kind, args) {
  const keys = args.length ? args.map(virtueKey) : ['ath'];
  if (kind === 'daily') {
    if (!dailyDeeds().some((d) => !d.completed) && !postDaily('A test deed')) {
      fail(dayFullWords(dayRoom(dailyDeeds()).left, { today: true }));
    }
  } else {
    const quest = getState().quests[kind];
    if (quest.completed) fail(`The ${kind} is already done. “reset ${kind}” makes it new again.`);
    if (!quest.text) POST[kind]('A test deed');
  }
  const won = COMPLETE[kind](keys);
  const xp = won.gains.map((g) => `+${g.xp} ${STAT_NAMES[g.stat]} XP`).join(', ');
  const ups = won.gains
    .filter((g) => g.levelUps.length)
    .map((g) => ` ${STAT_NAMES[g.stat]} is now level ${g.levelUps.at(-1)}.`)
    .join('');
  const which = kind === 'daily' ? `A daily deed is done (${dailyDeeds().filter((d) => d.completed).length} today)` : `The ${kind} is done`;
  return `${which}: ${xp}, +${won.coins} coins.${ups}`;
}

const freshQuest = {
  daily: () => ({ date: todayStr(), deeds: [] }),
  weekly: () => ({ text: '', completed: false, weekStart: weekStartStr() }),
  monthly: () => ({ text: '', completed: false, monthStart: monthStartStr() }),
};

function resetQuests(kinds) {
  const s = getState();
  for (const kind of kinds) s.quests[kind] = freshQuest[kind]();
  // with the daily undone, the day's cap is the lower one again
  s.stamina.current = Math.min(s.stamina.current, staminaCap());
  commit('quests', 'stamina');
}

// other words "tp" takes for a place: either spelling of neighbor, and the city by the names it had
// (Hollin Cross, "the town", until 2026-12-07 — the owner's own stored commands may still say them)
const TP_ALSO = { neighbour: 'neighbor', hollin: 'martia', town: 'martia', city: 'martia', foregate: 'martia' };
// where `tp` set him down, as the reply says it: before a master, at his workbench, or at the place named
function tpWhere(place, said) {
  const bench = /^(\w+)-bench$/.exec(place)?.[1];
  if (MASTER_ORDER.includes(place)) return `before ${masterWho(place)}`;
  if (bench && MASTER_ORDER.includes(bench)) return `at ${masterWho(bench)}’s workbench`;
  return `at the ${said}`;
}

// where `tp` sets him down: a clear spot in front of each thing
function places(world) {
  const door = world.door;
  return {
    spawn: LAYOUT.playerSpawn,
    fire: { x: -4.6, z: 4.5 }, // near enough that he sits down if left standing
    home: { x: door.x + 1.3, z: door.z }, // the doorstep
    bed: world.wakeSpot, // indoors, beside the cot
    candle: world.interactables.find((i) => i.id === 'vow'), // indoors, before the vow candle on the shelf
    exchequer: { x: 4.4, z: 3.3 },
    dummy: { x: -7.2, z: 8.5 },
    granary: { x: 7.5, z: 7.5 }, // the rats' yard, close enough to be noticed
    field: { x: LAYOUT.field.x, z: LAYOUT.field.z }, // the middle of the wheat field
    plough: { x: world.field.plough.stand.x, z: world.field.plough.stand.z }, // at its handles, wherever it was left
    neighbor: world.flaxwife.doorFront(7), // out on the green before the flax garth: far enough not to be spoken to yet
    farmer: world.farmer.doorFront(4.5), // out before the farmhouse, by the wheat field's gate: out of his reach
    wife: world.clerkwife.doorFront(5), // before the clerk's house, his wife's bench in sight
    clerk: (() => { const d = world.exchequer.clerk.places.DOORSTEP; const o = world.exchequer.clerk.places.door; return { x: d.x + Math.sin(o.facing) * 2.5, z: d.z + Math.cos(o.facing) * 2.5 }; })(), // before the clerk's door, the wayside house
    // …and before the door of any of the other houses, by the house's name (reeve, potter, dairy, …)
    ...Object.fromEntries(world.householders.map((h) => [h.spec.id, h.doorFront(4.5)])),
    // out along the east road (the one world since 2026-12-03) and at Martia: today its Foregate, the horse market before the south gate
    road: (() => { const p = ROAD.at(ROAD.length * 0.5); return { x: p.x, z: p.z }; })(), // halfway along the east road
    martia: world.foregate.marks.spawn, // the Foregate's street, south of the yard ("tp hollin" and "tp town" still come here: TP_ALSO)
    dealer: { x: world.foregate.dealer.x + Math.sin(world.foregate.dealer.facing) * 1.9, z: world.foregate.dealer.z + Math.cos(world.foregate.dealer.facing) * 1.9 }, // before the horse dealer, at his gate
    signpost: world.foregate.marks.gateRoad, // the Foregate's signpost, before the city's South Gate (its old name was northRoad: RULINGS R6)
    weaver: world.weaver.doorFront(4.5),
    chandler: world.chandler.doorFront(4.5),
  };
}

// one of the householders, by their house (potter) or their own name (osbert); null if there is none such
const householder = (world, word) => world.householders.find((h) => h.spec.id === word || h.spec.name.toLowerCase() === word) ?? null;

const item = (id) => CONFIG.shop.items.find((i) => i.id === id);
const itemIds = () => CONFIG.shop.items.map((i) => i.id);

function giveItem(id) {
  const s = getState();
  const it = item(id);
  if (it.once && !s.shop.owned.includes(id)) s.shop.owned.push(id);
  if (it.category === 'hand') s.chest.wielded = id; // like a purchase: straight to hand
  if (id === 'loaf') s.chest.loaves = Math.min(CONFIG.chest.larderCap, s.chest.loaves + 1);
}

function takeItem(id) {
  const s = getState();
  s.shop.owned = s.shop.owned.filter((owned) => owned !== id);
  if (s.chest.wielded === id) s.chest.wielded = 'stick';
  if (id === 'loaf') s.chest.loaves = Math.max(0, s.chest.loaves - 1);
}

// ---------- the commands ----------

// one of the folk made a stranger again: her meeting forgotten, and its deed struck from the history
function forgetFolk(id) {
  const s = getState();
  if (s.folk) delete s.folk[id];
  if (s.folk && !Object.keys(s.folk).length) delete s.folk;
  const villager = HOUSEHOLDS.find((h) => h.id === id);
  const who = villager?.name ?? CONFIG.folk[id].name;
  s.history = s.history.filter((h) => !(h.type === 'meeting' && (villager ? h.questText.startsWith(`Met ${who},`) : h.questText.includes(who))));
  commit('folk');
}

export const COMMANDS = [
  // Bonds & Bloodline (v4): left out of `help` and every list — the game tells no one it can be done.
  {
    name: 'bond',
    also: ['court'],
    hidden: true,
    group: 'The village',
    usage: 'bond | bond weaver|chandler stranger|friend|fond|walking|betrothed|wed',
    about: 'How things stand with the weaver’s and the chandler’s daughters; or set one of them to a stage, ready for the next step at once. Reloads.',
    run([who, stage]) {
      if (!who) {
        const f = family();
        const kid = child();
        const lines = BRIDES.map((id) => {
          const c = courtOf(id);
          return `${CONFIG.folk[id].name}: ${folkMet(id) ? c.stage : 'stranger'} — ${c.visits} days talked${c.walks ? `, ${c.walks} walks` : ''}${c.weddingOn ? `, wedding ${c.weddingOn}` : ''}`;
        });
        if (f) lines.push(`Married to ${CONFIG.folk[f.wife].name} on ${f.wedOn}${f.expectingOn ? `; a child told of ${f.expectingOn}` : ''}${kid ? `; a ${kid.sex}${kid.name ? ` named ${kid.name}` : ''}, ${childStage()}` : ''}.`);
        return lines.join(' · ');
      }
      if (!BRIDES.includes(who)) fail('bond weaver … or bond chandler …');
      const stages = ['stranger', 'friend', 'fond', 'walking', 'betrothed', 'wed'];
      if (!stages.includes(stage)) fail(`bond ${who} ${stages.join(' | ')}`);
      setBondStage(who, stage);
      reloadWith(`${CONFIG.folk[who].name}: ${stage}.`, location.href);
      return 'A moment…';
    },
  },
  {
    name: 'family',
    hidden: true,
    group: 'The village',
    usage: 'family expecting | born | <days old>',
    about: 'Once married: the child told of today, born today, or so many days old. Reloads.',
    run([word]) {
      if (!family()) fail('Not married. bond weaver wed (or chandler) first.');
      const step = word === 'expecting' || word === 'born' ? word : Number(word);
      if (!setFamilyStage(step)) fail('family expecting, family born, or family <days old> (once born).');
      reloadWith(`The family: ${word}.`, location.href);
      return 'A moment…';
    },
  },
  // ----- body -----
  {
    name: 'stamina',
    group: 'Body',
    usage: 'stamina full | <number>',
    about: 'Fill the stamina pool, or set it. 0 empties it: he walks home to bed.',
    run([word = 'full'], game) {
      const s = getState();
      const n = word === 'full' ? staminaCap() : wholeNumber(word, 'Stamina', 0, 999999);
      if (n === 0) {
        drainStamina(s.stamina.current); // the game's own emptying — spent for the day
        return 'Stamina is empty. He walks home to bed.';
      }
      s.stamina = { current: n, date: todayStr() }; // a fresh pool carries no `spent` mark
      commit('stamina');
      game.rouse(); // up again, if he had gone to bed spent
      return `Stamina is ${n} (today's cap is ${staminaCap()}).`;
    },
  },
  {
    name: 'heal',
    group: 'Body',
    usage: 'heal',
    about: 'Full health.',
    run(_, game) {
      const p = game.player;
      p.hp = p.maxHp;
      p.onHpChange(p.hp, p.maxHp);
      return `Health is full (${p.maxHp}).`;
    },
  },
  {
    name: 'hp',
    group: 'Body',
    usage: 'hp <number>',
    about: 'Set health. 0 kills him (he wakes on his cot).',
    run([word], game) {
      const p = game.player;
      const n = wholeNumber(word, 'Health', 0, p.maxHp);
      if (n === 0) {
        // (struck past his outfit and a ward: since v5 they would turn part of the blow, and he would stand)
        const { armor, guard } = p;
        p.armor = p.guard = 0;
        p.ghost = false;
        p.takeDamage(p.hp, p.pos.x, p.pos.z);
        p.armor = armor;
        p.guard = guard;
        return p.hp > 0 ? 'He cannot be felled just now (in the saddle, or past harm).' : 'He falls.';
      }
      p.hp = n;
      p.onHpChange(p.hp, p.maxHp);
      return `Health is ${n} of ${p.maxHp}.`;
    },
  },
  {
    name: 'speed',
    group: 'Body',
    usage: 'speed [<percent>]',
    about: `How fast he walks and sprints, as a percentage of normal — 100 an ordinary pace, 150 half again, 50 half speed. A sprint stays that much faster than the walk. “speed” alone says where it stands; a “%” may follow the number. Above ${PACE_MAX} is held at ${PACE_MAX}. Stamina still drains by the second. It lasts this sitting only and is not written into the save.`,
    // Stamina is still walkDrain / sprintDrain a second, not a cost a step,
    // so a faster walk covers more ground on the same pool. Nothing here is
    // committed: paceScale lives on the player, and a reload builds him at 1.
    run(args, game) {
      if (!args.length) return paceLine(game.player.paceScale * 100);
      let pct = pacePercent(args);
      let held = false;
      if (pct > PACE_MAX) {
        pct = PACE_MAX;
        held = true;
      }
      game.player.paceScale = pct / 100;
      return paceLine(pct) + (held ? ` ${PACE_MAX}% is as fast as this allows.` : '');
    },
  },

  // ----- virtues and rank -----
  {
    name: 'rank',
    group: 'Virtues and rank',
    usage: `rank ${CONFIG.ranks.map((r) => r.title.toLowerCase()).join(' | ')}`,
    about: 'Set the five virtues’ levels so they add up to that rank. King sets off the Coronation.',
    run([word]) {
      const title = (word ?? '').toLowerCase();
      const rank = CONFIG.ranks.find((r) => r.title.toLowerCase() === title);
      const ladder = CONFIG.ranks.map((r) => r.title).join(', ');
      if (title === 'sage') fail(`The Sage is the village's adviser, not a rank. The ranks are: ${ladder}.`);
      if (!rank) fail(`No such rank. The ranks are: ${ladder}.`);
      const s = getState();
      const keys = Object.keys(STAT_NAMES);
      keys.forEach((key, i) => {
        const level = Math.floor(rank.totalLevels / keys.length) + (i < rank.totalLevels % keys.length ? 1 : 0);
        s.stats[key] = { level, xp: 0 };
      });
      return `You are ${recountRank()}.`;
    },
  },
  {
    name: 'level',
    group: 'Virtues and rank',
    usage: 'level <virtue> <number>',
    about: `Set one virtue’s level (${Object.keys(STAT_NAMES).join(', ')}). The rank follows.`,
    run([virtue, word]) {
      const key = virtueKey(virtue);
      const level = wholeNumber(word, 'A level', 1, 99);
      getState().stats[key] = { level, xp: 0 };
      return `${STAT_NAMES[key]} is level ${level}. Rank: ${recountRank()}.`;
    },
  },
  {
    name: 'xp',
    group: 'Virtues and rank',
    usage: 'xp <virtue> <number>',
    about: 'Award XP to a virtue, as a deed would.',
    run([virtue, word]) {
      const key = virtueKey(virtue);
      const n = wholeNumber(word, 'XP', 1, 100000);
      addXp(key, n);
      const st = getState().stats[key];
      return `+${n} ${STAT_NAMES[key]} XP: level ${st.level}, ${st.xp} XP toward the next.`;
    },
  },

  // ----- purse and fire -----
  {
    name: 'coins',
    group: 'Purse and fire',
    usage: 'coins <number> | +<number> | -<number>',
    about: 'Set the purse, or add to it / take from it.',
    run([word]) {
      const s = getState();
      const signed = /^[+-]\d+$/.test(word ?? '');
      const n = wholeNumber(signed ? word.slice(1) : word, 'Coins', 0, 9999999);
      s.coins = Math.max(0, signed ? s.coins + (word[0] === '-' ? -n : n) : n);
      commit('coins');
      return `The purse holds ${s.coins} coins.`;
    },
  },
  {
    name: 'streak',
    group: 'Purse and fire',
    usage: 'streak <days>',
    about: 'Set the daily streak — the campfire burns to match.',
    run([word]) {
      const s = getState();
      const n = wholeNumber(word, 'A streak', 0, 9999);
      s.streak.current = n;
      s.streak.best = Math.max(s.streak.best, n);
      // as if the last deed were yesterday's: today's daily makes it n + 1,
      // and the streak outlives a reload
      if (n > 0 && !dailyDoneToday()) s.lastQuestDate = yesterdayStr();
      commit('streak');
      return `The streak stands at ${plural(n, 'day')}.`;
    },
  },

  // ----- quests -----
  {
    name: 'daily',
    group: 'Quests',
    usage: 'daily [virtue …]',
    about: 'Complete one of today’s daily deeds (posting a test deed if none is waiting). Name two virtues to share the XP.',
    run: (args) => completeQuest('daily', args),
  },
  {
    name: 'weekly',
    group: 'Quests',
    usage: 'weekly [virtue]',
    about: 'Complete the weekly bounty.',
    run: (args) => completeQuest('weekly', args),
  },
  {
    name: 'monthly',
    group: 'Quests',
    usage: 'monthly [virtue]',
    about: 'Complete the monthly campaign.',
    run: (args) => completeQuest('monthly', args),
  },
  // (the lock is a quest's: listed by help under Quests, with the journal's own three)
  {
    name: 'lock',
    group: 'Quests',
    usage: 'lock | lock on | off | now [minutes] [words]',
    about: 'A deed’s time: say how the lock stands, stop it for this sitting (off) or start it again (on), or set a deed that starts now (now 15 Run a mile) to see the lock and its line.',
    run([word, ...rest], game) {
      const L = game.lock;
      if (!word) {
        const on = L.state();
        return `The lock is ${L.mode() === 'off' ? 'off for this sitting' : 'on'}${on ? ` — “${on.deed.text}” has the game until ${timeLabel(on.at + on.mins)}` : ' — no deed’s time is running'}.`;
      }
      if (word === 'off' || word === 'on') {
        L.mode(word === 'off' ? 'off' : 'auto');
        L.check();
        return word === 'off' ? 'The lock is off until the page is loaded again.' : 'The lock follows the clock again.';
      }
      if (word !== 'now') fail('lock, lock on, lock off, or lock now [minutes] [words].');
      let mins = 15;
      if (/^\d+$/.test(rest[0] ?? '')) mins = Number(rest.shift());
      const text = rest.join(' ').trim() || 'A test deed';
      const now = new Date();
      const at = Math.floor((now.getHours() * 60 + now.getMinutes()) / 15) * 15;
      const q = postDaily(text, { at, mins, virtues: ['ath'] });
      if (!q) fail(dayFullWords(dayRoom(dailyDeeds()).left, { today: true }));
      L.mode('auto');
      L.check();
      return `Set “${q.text}” for ${spanLabel(q.at, q.mins)} — its time is now.`;
    },
  },

  // ----- the clock -----
  {
    name: 'nextday',
    also: ['tomorrow'],
    group: 'The clock',
    usage: 'nextday [nights] [hour]',
    about: 'A night passes (or several) and the game reloads on the new day. “nextday 7:00” wakes at seven.',
    run(args) {
      let nights = 1;
      let hour = null;
      for (const word of args) {
        const t = word.includes(':') || /[ap]m$/i.test(word) ? clockTime(word) : null;
        if (t) hour = t;
        else nights = wholeNumber(word, 'Nights', 1, 3650);
      }
      passDays(nights);
      if (hour) setHour(hour.h, hour.m);
      reloadWith(`${nights === 1 ? 'A night passes' : `${nights} nights pass`}. It is ${clockText()}.`);
      return 'The night passes…';
    },
  },
  {
    name: 'time',
    group: 'The clock',
    usage: 'time [hour] | real',
    about: 'Set the hour (7, 7:30, 9pm) — sky and clock both. “time real” returns to the real day and hour.',
    run([word], game) {
      if (word === undefined) {
        const { days, ms } = clockMoved();
        const moved = days !== 0 || Math.abs(ms) > 60000;
        return `It is ${clockText()}${moved ? ` — the clock has been moved (${plural(days, 'day')} on).` : ' — the real clock.'}`;
      }
      if (word === 'real') {
        realClock();
        reloadWith('The clock is the real one again.');
        return 'Back to the real day and hour…';
      }
      const t = clockTime(word);
      if (!t) fail('What hour? Try 7, 7:30, 19:45 or 9pm — or “time real”.');
      setHour(t.h, t.m);
      game.world.sky.refresh();
      return `It is ${clockText()}.`;
    },
  },

  {
    name: 'day',
    also: ['daytime'],
    group: 'The clock',
    usage: 'day',
    about: 'Make it day: the hour moves to noon, sky and clock both. (“time real” returns to the real hour.)',
    run(_args, game) {
      setHour(12, 0);
      game.world.sky.refresh();
      return `The sun is high. It is ${clockText()}.`;
    },
  },

  // ----- the village -----
  {
    name: 'tp',
    also: ['goto'],
    group: 'The village',
    usage: 'tp <place>',
    about: `Go somewhere else: spawn, fire, home, bed, candle, exchequer, dummy, granary, field, plough, neighbor, farmer, clerk (his house), wife (his wife’s bench), horse (beside his own), road (halfway to ${CONFIG.realm.city}), martia (the Foregate’s street, outside ${CONFIG.realm.city}’s South Gate), dealer (the horse dealer), signpost (before the South Gate); ${MASTER_ORDER.join(', ')} (before each master, on his floor), “${MASTER_ORDER[0]} bench” and the like (each master’s workbench), yard (Sir Warin’s); wolves, boar, bandits (the road by each) — or in front of any other house: ${HOUSEHOLDS.map((h) => h.id).join(', ')}. Inside ${CONFIG.realm.city}’s walls use the city’s own words: martia go gate, north or a place (smithy, bar, square, racecourse…; martia list names them all), strip go gate, clock, north or a stall, smith go (the forge), dine at 1 to 4 (a free chair), club bar or club in (the club below), contest go (before the stage) and race go (in the saddle at the start line).`,
    run(words, game) {
      if (game.place?.() === 'campus') fail(`“tp” goes about Brackenley, the east road and ${CONFIG.realm.city}. Here, use “at” (at hall, at lantern, at ivy…), or “go village” first.`);
      const all = { ...places(game.world), ...(game.ascent?.places() ?? {}) }; // (and the Ascension's: each master and his bench, the yard, the work)
      const steed = game.steed?.();
      if (steed) all.horse = { x: steed.x + Math.cos(steed.facing) * 1.2, z: steed.z - Math.sin(steed.facing) * 1.2 }; // at her near side
      // one word or two: “warin bench” is the place called warin-bench
      const said = words.join(' ').toLowerCase();
      const place = words.join('-').toLowerCase();
      const spot = all[TP_ALSO[place] ?? place]; // (either spelling; and the city by the names it had)
      // (Master Gervase's stone and what is under it are named only to a man he has shown the way in)
      const unsaid = stoneShown() ? [] : ['stone', 'workshop'];
      if (!spot) fail(`Where? ${Object.keys(all).filter((k) => !unsaid.includes(k)).map((k) => k.replace('-', ' ')).join(', ')}.`);
      if (game.abed()) fail('He is in bed, out of stamina. “stamina full” gets him up first.');
      game.moveTo(spot.x, spot.z, spot.y); // (y: the floor he is set down on, where the place has floors)
      return `He stands ${tpWhere(place, said)}.`;
    },
  },
  {
    name: 'give',
    group: 'The village',
    usage: `give <ware> | all`,
    about: `Own one of the wares (weapons, home goods, a loaf) without a source in the game: ${itemIds().join(', ')}.`,
    run([word], game) {
      const ids = word === 'all' ? itemIds() : [word];
      if (!ids.every(item)) fail(`No such ware. The wares are: ${itemIds().join(', ')}.`);
      ids.forEach(giveItem);
      commit('shop', 'chest');
      game.applyPurchases();
      return word === 'all' ? 'Every ware is yours.' : `You have ${item(word).name}.`;
    },
  },
  {
    name: 'take',
    group: 'The village',
    usage: 'take <ware> | all',
    about: 'Take a ware away again.',
    run([word], game) {
      const ids = word === 'all' ? itemIds() : [word];
      if (!ids.every(item)) fail(`No such ware. The wares are: ${itemIds().join(', ')}.`);
      ids.forEach(takeItem);
      if (word === 'all') getState().chest.loaves = 0;
      commit('shop', 'chest');
      game.applyPurchases();
      return word === 'all' ? 'You own none of the wares now.' : `${item(word).name} is gone.`;
    },
  },
  {
    name: 'farm',
    group: 'The village',
    usage: `farm ${FARM_JOBS.join(' | ')} | grow | finish | hire | teach [rule | all] | call [1–3] | warn <rule> | fire [rule] | back | fresh`,
    about:
      'The wheat field. A job’s name sets the next job; “grow” lets a night pass on it; “finish” works every ridge left today. ' +
      'As Roger’s hand: “farm” says how you stand; “hire” takes you on; “teach” gives the lesson owed (or a rule by name, or all); ' +
      '“call” shows today’s call, and “call 2” answers it; “warn” and “fire” set a warning or turn you off; “back” serves the days and takes you back; “fresh” makes you a stranger to the field again.',
    run([word, arg]) {
      const s = getState();
      const f = s.farm;
      const rule = (id) => RULES.find((r) => r.id === id) ?? fail(`No such rule. They are: ${RULES.map((r) => r.id).join(', ')}.`);
      if (!word) {
        const stand = farmStanding();
        const fired = farmFired();
        const call = farmCall();
        return [
          stand === 'stranger' ? 'You are not Roger’s hand.' : stand === 'fired' ? `Turned off the field for ${fired.rule?.mistake} (${fired.daysLeft} days left).` : `Roger’s hand since ${f.hired}; ${f.crops ?? 0} harvests in; on ${farmTerms() === 'share' ? `a share (${farmShare()}c as it stands)` : 'the day wage'}.`,
          `The field wants: ${farmJob() ?? `nothing more today (next: ${FARM_JOBS[f.stage]})`}.`,
          `Taught: ${farmTaught().map((r) => r.id).join(', ') || 'nothing'}. Warned: ${farmWarnings().map((r) => r.id).join(', ') || 'nothing'}.`,
          farmLessonDue() ? `A lesson is owed: ${farmLessonDue().id}.` : call ? `Today’s call: ${call.rule.id}/${call.kase.id} — ${call.kase.options.map((o, i) => `${i + 1}) ${o.say}${o.ok ? ' ✓' : ''}`).join('  ')}` : 'No call is owed.',
        ].join(' ');
      }
      if (word === 'grow') {
        f.workedOn = null;
        commit('farm');
        return `A night passes on the field. Next job: ${farmJob() ?? FARM_JOBS[f.stage]}.`;
      }
      if (word === 'finish') {
        if (!farmJob()) fail('Today’s job is done. “farm grow” lets the night pass on the field.');
        let paid = null;
        for (let row = 0; row < CONFIG.farm.rows; row++) paid = workFarmRow(row) ?? paid;
        return `The field is worked: ${paid.job} done, +${paid.coins} coins.`;
      }
      if (word === 'hire') {
        if (!hireFarmHand()) fail('You are his hand already.');
        return 'Roger takes you on as his field hand.';
      }
      if (word === 'teach') {
        if (farmStanding() !== 'hand') fail('Only his hand is taught. (“farm hire”.)');
        const which = arg === 'all' ? RULES : arg ? [rule(arg)] : farmLessonDue() ? [farmLessonDue()] : fail('No lesson is owed today. (“farm teach all”, or a rule by name.)');
        const taught = which.filter((r) => teachFarmRule(r.id));
        return taught.length ? `Taught: ${taught.map((r) => r.name).join('; ')}.` : 'You know that already.';
      }
      if (word === 'call') {
        const call = farmCall();
        if (!call) fail(farmStanding() !== 'hand' ? 'Only his hand makes the call. (“farm hire”.)' : farmLessonDue() ? 'A lesson is owed first. (“farm teach”.)' : 'No call is owed: it is made, the job is under way, or the field wants nothing today.');
        if (!arg) return `${call.rule.name} — ${call.kase.signs.join(' ')} ${call.kase.options.map((o, i) => `${i + 1}) ${o.say}`).join('  ')}`;
        const out = answerFarmCall(Number(arg) - 1);
        if (!out) fail(`Answer 1 to ${call.kase.options.length}.`);
        return `${{ right: 'Right.', meh: 'Wrong, but no harm done.', warned: `Wrong: warned about ${out.rule.mistake}.`, fired: `Wrong again: turned off the field for ${out.rule.mistake}.` }[out.result]}${out.rest ? ' The field is left today.' : ''}${out.coins ? ` +${out.coins} coins.` : ''}`;
      }
      if (word === 'warn') {
        if (farmStanding() === 'stranger') fail('Only his hand is warned. (“farm hire”.)');
        const r = rule(arg);
        f.warned = { ...f.warned, [r.id]: todayStr() };
        commit('farm');
        return `Roger has warned you once about ${r.mistake}.`;
      }
      if (word === 'fire') {
        if (farmStanding() === 'stranger') fail('Only his hand can be turned off. (“farm hire”.)');
        const r = arg ? rule(arg) : (farmWarnings()[0] ?? RULES[0]);
        f.warned = { ...f.warned, [r.id]: f.warned?.[r.id] ?? todayStr() };
        f.fired = { on: todayStr(), rule: r.id };
        commit('farm');
        return `Roger has turned you off his field for ${r.mistake}. (“farm back” serves the days.)`;
      }
      if (word === 'back') {
        if (!f.fired) fail('You are not turned off.');
        const d = new Date();
        d.setDate(d.getDate() - CONFIG.farm.firedDays);
        f.fired.on = todayStr(d);
        commit('farm');
        return 'The days are served: ask Roger to take you back.';
      }
      if (word === 'fresh') {
        for (const key of ['hired', 'taught', 'warned', 'fired', 'call', 'rested', 'crops', 'slips', 'terms']) delete f[key];
        commit('farm');
        return 'You are a stranger to the field again: no hand of Roger’s, taught nothing, warned of nothing.';
      }
      const stage = FARM_JOBS.indexOf(word);
      if (stage < 0) fail(`farm ${FARM_JOBS.join(', ')}, grow, finish, hire, teach, call, warn, fire, back or fresh.`);
      for (const key of ['call', 'rested']) delete f[key];
      Object.assign(f, { stage, done: [], workedOn: null, part: {} });
      commit('farm');
      return `The field’s next job: ${word}.`;
    },
  },

  {
    name: 'neighbor',
    also: ['neighbour', 'flaxwife'],
    group: 'The village',
    usage: 'neighbor out | in | free | forget',
    about: `The woman of the flax garth (${CONFIG.folk.flaxwife.name}): kept on her bench, kept indoors, or back on her own hours — or made a stranger again, so you can meet her again.`,
    run([word], game) {
      const her = game.world.flaxwife;
      if (word === 'out' || word === 'in') {
        her.pin(word);
        return word === 'out' ? 'She comes out to her bench, and stays there.' : 'She goes inside and shuts her door, and stays there.';
      }
      if (word === 'free') {
        her.pin(null);
        return 'She keeps her own hours again.';
      }
      if (word === 'forget') {
        if (!folkMet('flaxwife')) fail('She doesn’t know you yet.');
        forgetFolk('flaxwife');
        game.stranger();
        return `She no longer knows you.${heroName() ? ` (Your name is kept — “name none” removes it.)` : ''}`;
      }
      fail('neighbor out, neighbor in, neighbor free, or neighbor forget.');
    },
  },
  {
    name: 'farmer',
    also: ['roger'],
    group: 'The village',
    usage: 'farmer out | rest | in | free | forget',
    about: `The farmer (${CONFIG.folk.farmer.name}): kept out at his work, on the bench by his door, or inside — or back on his own hours; or made a stranger again. (How you stand as his hand: “farm”.)`,
    run([word], game) {
      const him = game.world.farmer;
      if (word === 'out' || word === 'rest' || word === 'in') {
        him.pin(word === 'in' ? 'in' : 'out', { at: word === 'rest' ? 'rest' : word === 'out' ? 0 : null });
        return { out: 'He goes to the fence of his wheat field, and stays there.', rest: 'He sits on the bench by his door, whittling, and stays there.', in: 'He goes inside and shuts his door, and stays there.' }[word];
      }
      if (word === 'free') {
        him.pin(null);
        return 'He keeps his own hours again.';
      }
      if (word === 'forget') {
        if (!folkMet('farmer')) fail('He doesn’t know you yet.');
        forgetFolk('farmer');
        return 'He no longer knows you. (As his hand you stand as you did: “farm fresh” undoes that.)';
      }
      fail('farmer out, farmer rest, farmer in, farmer free, or farmer forget.');
    },
  },
  {
    name: 'wife',
    also: ['clerkwife', 'agnes'],
    group: 'The village',
    usage: 'wife out | in | free | forget',
    about: `The clerk’s wife, ${CONFIG.folk.clerkwife.name}: kept on her bench shelling peas, kept indoors, or back on her own hours — or made a stranger again. tp wife takes you to her.`,
    run([word], game) {
      const her = game.world.clerkwife;
      if (word === 'out' || word === 'in') {
        her.pin(word);
        return word === 'out' ? 'She comes out to her bench, and stays there.' : 'She goes inside and shuts her door, and stays there.';
      }
      if (word === 'free') {
        her.pin(null);
        return 'She keeps her own hours again.';
      }
      if (word === 'forget') {
        if (!folkMet('clerkwife')) fail('She doesn’t know you yet.');
        forgetFolk('clerkwife');
        return 'She no longer knows you. (What she marked on her tally stays in the day book.)';
      }
      fail('wife out, wife in, wife free, or wife forget.');
    },
  },
  {
    name: 'villagers',
    also: ['villager', 'householders', 'village'],
    group: 'The village',
    usage: 'villagers out | rest | in | free | forget  [house]',
    about: `The villagers of the other houses — all of them, or one named by house or by name (${HOUSEHOLDS.map((h) => h.id).join(', ')}): kept out at work, resting by the door, or indoors — or back on their own hours; or made strangers again. tp <house> takes you to a door.`,
    run([word, whom], game) {
      const all = game.world.householders;
      const one = whom ? householder(game.world, whom.toLowerCase()) : null;
      if (whom && !one) fail(`Whose house? ${HOUSEHOLDS.map((h) => h.id).join(', ')}.`);
      const those = one ? [one] : all;
      const who = one ? `${one.spec.name}, ${one.spec.title},` : 'Everyone';
      const their = one ? (one.spec.sex === 'f' ? 'her' : 'his') : 'their';
      if (word === 'out' || word === 'rest' || word === 'in') {
        for (const h of those) h.pin(word === 'in' ? 'in' : 'out', { at: word === 'rest' ? 'rest' : null });
        return { out: `${who} is out at work, at any hour.`, rest: `${who} rests by ${their} door, at any hour.`, in: `${who} goes inside and shuts ${their} door.` }[word];
      }
      if (word === 'free') {
        for (const h of those) h.pin(null);
        return `${who} keeps ${their} own hours again.`;
      }
      if (word === 'forget') {
        const known = those.filter((h) => folkMet(h.spec.id));
        if (!known.length) fail(one ? `${one.spec.name} doesn’t know you yet.` : 'None of them knows you yet.');
        for (const h of known) forgetFolk(h.spec.id);
        return one ? `${one.spec.name} no longer knows you.` : `${plural(known.length, 'villager')} no longer ${known.length === 1 ? 'knows' : 'know'} you.`;
      }
      fail('villagers out, villagers rest, villagers in, villagers free, or villagers forget — and a house after it, for one of them.');
    },
  },
  {
    name: 'vow',
    also: ['candle'],
    group: 'The village',
    usage: 'vow | vow swear <words> | vow kept <days> | vow slip | vow burn | vow forget',
    about: 'The vow at the candle on the shelf: show how it stands; swear one; mark the last few days kept; mark yesterday a slip (to look at in the panel); burn the candle down now; or drop the vow. tp candle takes you to it.',
    run([word, ...rest]) {
      const v = getVow();
      const today = todayStr();
      // a day before the vow began: it began then after all
      const reach = (date) => {
        if (date < v.begun) v.begun = date;
      };
      if (word === 'swear') {
        if (!swearVow({ text: rest.join(' ') || 'the old habit' })) fail('The vow needs some words.');
        return `Vow sworn: “${getVow().text}” — not at all.`;
      }
      if (!v) fail('No vow has been sworn. Type “vow swear <words>”, or press E at the candle on the hovel’s shelf.');
      if (!word) {
        const t = vowTally(v);
        const left = candleLeft();
        return `“${v.text}” — ${plural(t.kept, 'day')} kept, ${plural(t.slips, 'slip')}, since ${v.begun}. The candle is ${left === null ? 'unlit' : `lit, ${Math.ceil(left / 60)} min left`}.`;
      }
      if (word === 'kept') {
        const n = wholeNumber(rest[0], 'Days', 1, CONFIG.vow.keptBackMax);
        for (let i = 1; i <= n; i++) {
          const d = shiftDay(today, -i);
          reach(d);
          v.days[d] = 0;
        }
        markVowDay(today, v.days[today] ?? null); // (re-reads the slips and tells the panel)
        return `The last ${plural(n, 'day')} before today are marked kept.`;
      }
      if (word === 'slip') {
        const y = yesterdayStr();
        reach(y);
        markVowDay(y, (v.limit ?? 0) + 1);
        return 'Yesterday is marked as a slip. You can look at it in the panel.';
      }
      if (word === 'burn') {
        if (!v.candle) fail('No candle is lit.');
        v.candle.lit = new Date(Date.now() - CONFIG.vow.candleMinutes * 60000 - 1000).toISOString();
        commit('vow');
        return 'The candle burns down…';
      }
      if (word === 'forget') {
        forgetVow();
        return 'The vow is dropped — removed from the test save.';
      }
      fail('vow, vow swear <words>, vow kept <days>, vow slip, vow burn, or vow forget.');
    },
  },
  {
    name: 'sleep',
    also: ['bedtime'],
    group: 'The village',
    usage: 'sleep | sleep plan <bed> <wake> | sleep ask | sleep forget',
    about: 'The journal’s sleep plan: show how it stands; write one (24-hour times, as “sleep plan 22:30 6:30” — dated three days back, so last night is asked at once); ask about last night again (its answer forgotten, the journal opened on it); or remove the plan and the nights written from it.',
    run([word, ...rest], game) {
      const s = getState();
      const backdate = () => {
        s.sleep.plan.set = new Date(Date.now() - 3 * 86400e3).toISOString();
      };
      if (word === 'plan') {
        if (!setSleepPlan(rest[0], rest[1])) fail('Two times, bed then wake, 24-hour: sleep plan 22:30 6:30');
        backdate();
        commit('sleep');
        const p = sleepPlan();
        return `Sleep plan: in bed by ${hmLabel(p.bed)}, up by ${hmLabel(p.wake)}. ${sleepAsks() ? 'Last night is waiting to be asked about.' : ''}`;
      }
      const plan = sleepPlan();
      if (word === 'ask') {
        if (!plan) fail('No sleep plan is written. Type “sleep plan 22:30 6:30” first.');
        const night = nightToAsk(plan);
        s.sleep.log = s.sleep.log.filter((n) => n.night !== night);
        if (s.sleep.asked && s.sleep.asked >= night) delete s.sleep.asked;
        backdate();
        commit('sleep');
        game.askSleep?.();
        return `The night of ${night} is asked about again.`;
      }
      if (word === 'forget') {
        delete s.sleep.plan;
        delete s.sleep.asked;
        s.sleep.log = s.sleep.log.filter((n) => !n.night);
        commit('sleep');
        return 'The sleep plan is removed, and every night written from it.';
      }
      if (word) fail('sleep, sleep plan <bed> <wake>, sleep ask, or sleep forget.');
      if (!plan) return 'No sleep plan is written. Type “sleep plan 22:30 6:30”.';
      const nights = s.sleep.log.filter((n) => n.night).length;
      const q = sleepAsks();
      return `In bed by ${hmLabel(plan.bed)}, up by ${hmLabel(plan.wake)} · ${nights} night${nights === 1 ? '' : 's'} written${q ? ` · the night of ${q.night} waits to be asked about` : ''}.`;
    },
  },
  {
    name: 'name',
    group: 'The village',
    usage: 'name <a name> | none',
    about: 'Name the character, or remove his name (a neighbor asks for his name the first time they meet).',
    run(args) {
      const s = getState();
      if (!args.length) return heroName() ? `He is called ${heroName()}.` : 'He has no name yet.';
      if (args.length === 1 && args[0].toLowerCase() === 'none') {
        delete s.name;
        commit('name');
        return 'He has no name.';
      }
      if (!setHeroName(args.join(' '))) fail('That isn’t a name.');
      return `He is called ${heroName()}.`;
    },
  },
  {
    name: 'height',
    also: ['tall'],
    group: 'The village',
    usage: 'height <inches | 5\'7 | 5ft7>',
    about: `Set how tall he is, ${CONFIG.hero.height.min / 12} to ${CONFIG.hero.height.max / 12} feet (looks only).`,
    run(args) {
      if (!args.length) return `He stands ${heightWords(heroLooks().height)}. ${looksWords()}`;
      const said = args.join('').toLowerCase().replace(/["″”]/g, '');
      const m = said.match(/^(\d+)\s*(?:'|′|’|ft|feet|foot)\s*(\d+)?\s*(?:in|inches)?$/);
      const inches = m ? Number(m[1]) * 12 + Number(m[2] ?? 0) : Number(said.replace(/in(ches)?$/, ''));
      if (!Number.isFinite(inches) || inches <= 0) fail('Give a height in inches (67) or feet and inches (5\'7).');
      const H = CONFIG.hero.height;
      if (inches < H.min || inches > H.max) fail(`From ${heightWords(H.min)} to ${heightWords(H.max)}.`);
      const l = setHeroLooks({ height: inches });
      return `He stands ${heightWords(l.height)}. ${looksWords(l)}`;
    },
  },
  {
    name: 'age',
    group: 'The village',
    usage: 'age <years>',
    about: `Set his age, ${CONFIG.hero.age.min} to ${CONFIG.hero.age.max} (looks only).`,
    run(args) {
      if (!args.length) return `He is ${heroLooks().age}. ${looksWords()}`;
      const n = Number(args[0]);
      const A = CONFIG.hero.age;
      if (!Number.isInteger(n) || n < A.min || n > A.max) fail(`An age from ${A.min} to ${A.max}.`);
      const l = setHeroLooks({ age: n });
      return `He is ${l.age}. ${looksWords(l)}`;
    },
  },

  // ----- the roads and Highstrand -----
  {
    name: 'go',
    group: 'The roads & Highstrand',
    usage: 'go village | martia | campus | <peak>',
    about: `Be somewhere else at once — home, ${CONFIG.realm.city} (the same world, out along the east road: the Foregate’s street, outside its South Gate, as “tp martia”), Highstrand University (the Commons, at its gate), or any of its peaks by id or name (${Object.keys(CAMPUSES).join(', ')}; or Coppercrown, Ironhold…), set down at its dock — with no walk, journey or fare. (The east road, the Map’s roads, the bridges and the blimp are the real ways.) Inside ${CONFIG.realm.city}: martia go <place>; martia load builds the city at once and brings its own commands (strip, smith, dine, club, contest, race), listed by help under ${CONFIG.realm.city}.`,
    run([word, ...rest], game) {
      const said = [word, ...rest].join(' ').trim().toLowerCase();
      const to = { village: 'village', home: 'village', brackenley: 'village', martia: 'martia', city: 'martia', hollin: 'martia', town: 'martia', campus: 'campus', university: 'campus', highstrand: 'campus' }[said] ?? peakOf(said); // (hollin, town: what the city was called until 2026-12-07 — the owner's own stored commands may say them)
      if (!to) fail(`go village, go martia, go campus, or go <peak> (${Object.keys(CAMPUSES).join(', ')}).`);
      if (game.abed()) fail('He is in bed, out of stamina. “stamina full” gets him up first.');
      const peak = to === 'campus' ? 'commons' : CAMPUSES[to] ? to : null;
      if (peak ? game.peak?.() === peak : game.place() === to) fail('He is already there.');
      const going = game.go(peak ?? to);
      if (peak) {
        going?.catch?.((e) => console.error('[proving] go', peak, e));
        return `To ${CAMPUSES[peak].name} — ${CAMPUSES[peak].plain}${peak === 'commons' ? '' : ' (at its dock)'}.`;
      }
      return { village: 'Home to Brackenley.', martia: `To ${CONFIG.realm.city}.` }[to];
    },
  },
  {
    name: 'at',
    group: 'The roads & Highstrand',
    usage: 'at <spot>',
    about: 'At the university — on whichever peak he is on — stand somewhere the peak names: on the Commons the gate, the lawn, the halls and their rooms, the bridge, the pond, the falls, the grotto, the library, the trailhead…; on another peak its dock, its gates (gate:west, gate:east), its advisor, its look-outs and its rooms. “at” alone lists them all.',
    run([word], game) {
      if (game.place() !== 'campus') fail('That’s for the university. “go campus” (or go <peak>) first.');
      // the peak names its own places (campus.js / the peak kit `places`: { x, y, z, facing })
      const SPOTS = game.places();
      const names = Object.keys(SPOTS);
      if (!word) return `Places on ${CAMPUSES[game.peak?.() ?? 'commons']?.name ?? 'this peak'}: ${names.join(', ')}.`;
      const key = names.find((n) => n.toLowerCase() === word.toLowerCase());
      const at = key && SPOTS[key];
      if (!at) fail(`Where? ${names.join(', ')}.`);
      game.moveTo(at.x, at.z, at.y + 0.2);
      if (at.facing !== undefined) game.face(at.x + Math.sin(at.facing), at.z + Math.cos(at.facing));
      return `He stands at the ${key}.`;
    },
  },
  {
    name: 'blimp',
    group: 'The roads & Highstrand',
    usage: 'blimp <peak>',
    about: `The blimp to another peak — the real ride, from wherever he stands on a peak: the fare taken (${CONFIG.travel.blimp.fare} coins; refused if he is short), the flight shown, set down at its dock.`,
    run(words, game) {
      if (game.place() !== 'campus') fail('The blimp flies between the peaks of Highstrand. “go campus” first.');
      const to = peakOf(words.join(' ').trim().toLowerCase());
      if (!to) fail(`Which peak? ${Object.keys(CAMPUSES).join(', ')}.`);
      if (to === (game.peak?.() ?? 'commons')) fail('He is on that peak already.');
      const { coins } = getState();
      game.blimp(to); // (the real ride: short of the fare, the blimp itself refuses him, with its own word)
      if (coins < CONFIG.travel.blimp.fare) return `Not aboard: the fare is ${CONFIG.travel.blimp.fare} coins and he has ${coins}.`;
      return `Aboard for ${CAMPUSES[to].name}.`;
    },
  },
  {
    name: 'peaks',
    group: 'The roads & Highstrand',
    usage: 'peaks',
    about: `The peaks of Highstrand: which he is on, and which are built now (at most ${CONFIG.travel.keepPeaks} are kept), with their size.`,
    run(_, game) {
      const info = game.peaks();
      const built = info.built.length ? info.built.map((b) => `${CAMPUSES[b.id]?.name ?? b.id}${b.triangles ? ` (${Math.round(b.triangles / 1000)}k triangles)` : ''}`).join(', ') : 'none';
      return `On: ${info.here ? CAMPUSES[info.here]?.name ?? info.here : 'no peak'}. Built: ${built}.`;
    },
  },
  {
    name: 'show',
    group: 'The roads & Highstrand',
    usage: 'show | show <id> | show stop',
    about: `The Great Theater, on the Commons: what is on and what is next, a show started now (${CONFIG.theater.shows.map((s) => s.id).join(', ')}), or the one on the stage stopped.`,
    run([word], game) {
      const shows = game.shows?.();
      if (!shows) fail('The Great Theater is on the Commons. “go commons” first.');
      const said = (s) => `${s.title} (${s.what})`;
      if (!word) {
        const now = shows.now();
        const next = shows.next();
        return `${now ? `On now: ${said(now)}.` : 'The stage is dark.'}${next ? ` Next: ${said(next)}, ${next.when}.` : ''}`;
      }
      if (word === 'stop') return shows.stop() ? 'The show is stopped.' : 'Nothing is on.';
      if (!shows.start(word)) fail(`Which show? ${CONFIG.theater.shows.map((s) => s.id).join(', ')}.`);
      return `${said(shows.now())} begins now. “at theater” sets him down at its doors.`;
    },
  },
  {
    name: 'horse',
    group: 'The roads & Highstrand',
    usage: 'horse | horse give [name] | horse take',
    about: `Give him a horse without buying it from Hugh at ${CONFIG.realm.city}, or take his away (so it can be bought again).`,
    run([word, ...rest], game) {
      const s = getState();
      if (!word) return s.horse ? `He has a horse${s.horse.name ? `, ${s.horse.name}` : ''}.` : 'He has no horse.';
      if (word === 'give') {
        const name = rest.join(' ').trim().slice(0, 20);
        s.horse = { bought: todayStr(), ...(name ? { name } : {}) };
      } else if (word === 'take') delete s.horse;
      else fail('horse give [name], or horse take.');
      commit('shop');
      game.horseChanged();
      return s.horse ? `He has a horse${s.horse.name ? `, ${s.horse.name}` : ''}.` : 'The horse is back with Hugh.';
    },
  },
  {
    name: 'school',
    group: 'The roads & Highstrand',
    usage: 'school | school forget | school pass <class> | school test <class> | school lab | school major <id>|none | school minor <id>|drop | school phd <field> [attested]|leave | school path <id> [step]',
    about: 'What he has done at the university; forget all of it (the counselor and the professors meet him afresh, the notebook is emptied); mark every lesson of a class heard AND its final test passed (e.g. school pass cs101), so the class is finished and what comes after it opens; open a class’s final test (seated at a desk of its room, e.g. school test cs101); or, in a lesson, go straight on to its next lab. And the advising: set or clear his major (school major accounting, or none), his minor (school minor finance, or drop), his doctorate (school phd economics attested — attested: he has finished its degree; or leave), or tick the steps of a road to a career (school path doctor 3 ticks steps 1–3; school path doctor lists it).',
    run([word, cls, extra], game) {
      const s = getState();
      if (!word) {
        const b = s.school;
        if (!b) return 'He has not enrolled.';
        const passed = Object.entries(b.tests ?? {}).filter(([, t]) => t.passed).map(([id]) => id);
        const roads = Object.entries(b.paths ?? {}).map(([p, ticks]) => `${p} ${ticks.length}/${pathById(p)?.steps.length ?? '?'}`);
        return `Major: ${b.major ?? (b.track === 'gened' ? 'general education' : 'none')}. Minor: ${b.minor ?? 'none'}. Doctorate: ${b.phd ? `${b.phd.field}${b.phd.attested ? ' (degree attested)' : ''}` : 'none'}. Roads: ${roads.length ? roads.join(', ') : 'none'}. Lessons heard: ${Object.keys(b.done ?? {}).length}. Tests passed: ${passed.length ? passed.join(', ') : 'none'}. Notes: ${(b.notes ?? []).length}.`;
      }
      if (word === 'forget') {
        delete s.school;
        commit('school');
        return 'Highstrand has forgotten him: no major, no lessons, no tests, an empty notebook.';
      }
      const id = (cls ?? '').toLowerCase().replace(/\s+/g, '');
      if (word === 'pass') {
        if (!id) fail('school pass cs101 (any class id of the catalogue).');
        const c = classById(id);
        if (!c) fail(`No such class: “${id}”. Try cs101, eng101, or any id in the catalogue.`);
        const n = lessonCount(id);
        s.school ??= { enrolled: todayStr(), major: null, track: null };
        s.school.done ??= {};
        for (let i = 1; i <= n; i++) s.school.done[`${id}-${i}`] = todayStr();
        // its final test, passed with full marks (the test world's word for it: no tries are counted)
        const of = CONFIG.school?.test?.questions ?? 8;
        s.school.tests ??= {};
        const t = (s.school.tests[id] ??= { best: 0, of, tries: 0 });
        t.best = Math.max(t.best ?? 0, of);
        t.of = of;
        t.passed ??= todayStr();
        t.last = todayStr();
        commit('school');
        return n
          ? `Every lesson of ${c.code} (${n}) is marked heard, and its final test passed (${of} of ${of}; ${passMarkFor(of)} pass). The class is finished.`
          : `${c.code} has no lessons on the shelf yet; its test is marked passed, but a class with no lessons is never finished.`;
      }
      if (word === 'test') {
        if (!id) fail('school test cs101 — sit at a desk of its room first.');
        const c = classById(id);
        if (!c) fail(`No such class: “${id}”.`);
        const r = game.classroom?.test?.(id);
        if (r !== true) fail(r || 'The test can’t be opened just now.');
        return `The final test of ${c.code} is open.`;
      }
      if (word === 'lab') {
        const r = game.classroom?.lab?.();
        if (!r) fail('Not in a lesson.');
        return r;
      }
      if (word === 'major') {
        if (!id) fail('school major <id> (e.g. accounting, cs, english), or school major none.');
        if (id === 'none') {
          if (s.school) {
            s.school.major = null;
            s.school.track = null;
            commit('school');
          }
          return 'He has no major now (the classes he finished are kept).';
        }
        if (!setMajor(id)) fail(`No open major “${id}”.`);
        return `Major: ${majorById(id).name} (${s.school.major}).`;
      }
      if (word === 'minor') {
        if (!id) fail('school minor <id>, or school minor drop.');
        if (id === 'drop') return dropMinor() ? 'Minor dropped.' : 'He had no minor.';
        if (majorById(id) && majorById(id).id === majorById(s.school?.major)?.id) fail(`${majorById(id).name} is his major — a subject is one or the other.`);
        if (!setMinor(id)) fail(`No minor in “${id}”.`);
        return `Minor: ${majorById(id).name} — ${minorOf(id).length} classes.`;
      }
      if (word === 'phd') {
        if (!id) fail('school phd <field> [attested], or school phd leave.');
        if (id === 'leave') return leavePhd() ? 'Doctorate left.' : 'He had no doctorate.';
        if (!majorById(id)) fail(`No field “${id}”.`);
        if (!beginPhd({ field: id, attested: /^attest/i.test(extra ?? '') })) fail(`${majorById(id).name} is a doctorate of its own: take it as a major (school major ${majorById(id).id}).`);
        return `Doctorate begun in ${majorById(id).name}${s.school.phd.attested ? ', its degree attested' : ''}.`;
      }
      if (word === 'path') {
        if (!id) fail(`school path <id> [step] — e.g. ${PATHS.slice(0, 4).map((p) => p.id).join(', ')}.`);
        const p = pathById(id);
        if (!p) fail(`No road “${id}”. Try ${PATHS.slice(0, 4).map((x) => x.id).join(', ')}.`);
        if (extra !== undefined) {
          const n = Number(extra);
          if (!Number.isInteger(n) || n < 0 || n > p.steps.length) fail(`A step from 0 to ${p.steps.length} (0 unticks every step).`);
          for (let i = 0; i < p.steps.length; i++) tickPath(p.id, i, i < n);
        }
        const ticks = new Set(pathTicks(p.id));
        return `${p.title ?? p.id}: ${ticks.size} of ${p.steps.length} steps done. ${p.steps.map((st, i) => `${ticks.has(i) ? '✓' : '·'} ${i + 1}`).join(' ')}`;
      }
      fail('school, school forget, school pass/test <class>, school lab, school major|minor|phd|path …');
    },
  },
  // the Quiet Rooms of the Library under the Falls (The Tutors and the Quiet Rooms): its tutors, the in-game
  // homework, the study rooms' whiteboards. None of it pays anything, here or in the game.
  {
    name: 'tutor',
    group: 'The roads & Highstrand',
    usage: 'tutor | tutor forget',
    about: 'The three tutors of the Quiet Rooms (the library’s east wing, on the Commons): which he has met, and what they have answered on this device today; or forget the meetings, so each tutor says who they are again.',
    run([word]) {
      const s = getState();
      if (word === 'forget') {
        const met = s.school?.met ?? {};
        const gone = Object.keys(met).filter((k) => k.startsWith('tutor:'));
        for (const k of gone) delete met[k];
        commit('school');
        return gone.length ? `The tutors have forgotten him (${gone.length}): each will say who they are again.` : 'He had met none of the tutors.';
      }
      if (word) fail('tutor, or tutor forget.');
      const spent = spentToday();
      const who = TUTORS.map((t) => `${t.name} (${t.field.split(',')[0]}…) ${metProfessor(`tutor:${t.id}`) ? 'met' : 'not met'}`).join('; ');
      return `${who}. Answers on this device today: ${spent.replies} of ${CONFIG.tutor.perDay}, ${spent.cents.toFixed(2)}¢. “at tutors” sets him down in their room.`;
    },
  },
  {
    name: 'homework',
    group: 'The roads & Highstrand',
    usage: 'homework | homework set <lesson> | homework done <lesson> | homework clear',
    about: `The in-game homework: the sets of practice questions waiting and done (a lesson heard to the end gives one, ${CONFIG.school.homework.items} questions); give a lesson's set by hand (homework set cs101-2), mark it done with every question right (homework done cs101-2 — through the game's own record), or clear them all. Nothing of it pays.`,
    run([word, lesson]) {
      const s = getState();
      const all = homeworkAll();
      if (!word) {
        const waiting = homeworkWaiting();
        const done = Object.entries(all).filter(([, h]) => h.done).map(([id, h]) => `${id} ${h.best}/${h.of}`);
        return `Waiting: ${waiting.length ? waiting.join(', ') : 'none'}. Done: ${done.length ? done.join(', ') : 'none'}.`;
      }
      if (word === 'clear') {
        const n = Object.keys(all).length;
        if (s.school) delete s.school.homework;
        commit('school');
        return n ? `Every set of homework (${n}) is cleared.` : 'He had no homework.';
      }
      const id = (lesson ?? '').trim().toLowerCase();
      const m = /^([a-z]+\d+)-(\d+)$/.exec(id);
      if (!m || !classById(m[1]) || Number(m[2]) < 1 || Number(m[2]) > lessonCount(m[1])) fail(`homework ${word} <lesson>: a lesson's id, as cs101-2 (a class of the catalogue, then the lesson's number).`);
      if (word === 'set') return assignHomework(id) ? `The set on ${id} is waiting in his notebook (Homework).` : `The set on ${id} was given already.`;
      if (word === 'done') {
        const of = CONFIG.school.homework.items;
        const r = recordHomework(id, { right: of, of, missed: [] });
        return `The set on ${id} is done: ${r.best} of ${r.of}.`;
      }
      fail('homework, homework set <lesson>, homework done <lesson>, or homework clear.');
    },
  },
  {
    name: 'board',
    group: 'The roads & Highstrand',
    usage: 'board clear [1|2]',
    about: 'Wipe a study room’s whiteboard in the Quiet Rooms (1: Study Room I, 2: Study Room II; both if neither is named) — the save, and the board on the wall.',
    run([word, which], game) {
      if (word !== 'clear') fail('board clear, board clear 1, or board clear 2.');
      if (which !== undefined && which !== '1' && which !== '2') fail('Study Room 1 or 2 (board clear 1).');
      const ids = which ? [`study:${Number(which) - 1}`] : ['study:0', 'study:1'];
      const had = ids.filter((id) => boardOf(id));
      for (const id of ids) clearBoard(id);
      game.boards?.(); // (the boards on the wall, where the Commons is built and he is on it)
      const named = ids.map((id) => `Study Room ${id.endsWith('0') ? 'I' : 'II'}`).join(' and ');
      return had.length ? `${named}: wiped clean.` : `${named}: already clean.`;
    },
  },

  // ----- starting over -----
  // ----- the Five Paths and the Ascension (v5; five since The Five Virtues): src/proving/ascentCommands.js -----
  ...ascentCommands({ fail }),

  {
    name: 'reset',
    group: 'Starting over',
    usage: 'reset stamina | hp | daily | weekly | monthly | quests | dummy | rats | farm | miller | world',
    about: 'Put one thing back the way it started. “reset miller” makes him a stranger again, so you hear his introduction again. “reset world” starts the whole test world over.',
    run([word], game) {
      const s = getState();
      switch (word) {
        case 'stamina':
          return COMMANDS.find((c) => c.name === 'stamina').run(['full'], game);
        case 'hp':
          return COMMANDS.find((c) => c.name === 'heal').run([], game);
        case 'daily':
        case 'weekly':
        case 'monthly':
          resetQuests([word]);
          return word === 'daily' ? 'Today’s deeds are taken down — the day in the journal is empty.' : `The ${word} slot is empty again.`;
        case 'quests':
          resetQuests(['daily', 'weekly', 'monthly']);
          return 'The daily, weekly and monthly slots are empty again.';
        case 'dummy':
          if (!s.counters || typeof s.counters !== 'object') s.counters = { date: todayStr(), dummyHits: 0, ratsKilled: 0 };
          s.counters.dummyHits = 0;
          commit();
          return 'Today’s blows on the training dummy are forgotten.';
        case 'rats':
          s.counters.ratsKilled = 0;
          commit();
          reloadWith('The rats are back in the granary.');
          return 'The rats return…';
        case 'farm':
          for (const key of ['call', 'rested']) delete s.farm[key];
          Object.assign(s.farm, { stage: 0, done: [], workedOn: null, part: {} });
          commit('farm');
          return 'The field lies in stubble, waiting to be tilled.';
        case 'miller':
          if (s.met) delete s.met.miller; // (only the miller: Sir Warin's first meeting is `warin forget`)
          commit();
          return 'The miller no longer knows you. Go near him to be introduced.';
        case 'world':
          wipeSave();
          realClock();
          reloadWith('The test world starts over. (Your own commands are kept.)');
          return 'Starting the test world over…';
        default:
          return fail('Reset what? stamina, hp, daily, weekly, monthly, quests, dummy, rats, farm, miller or world.');
      }
    },
  },
  {
    name: 'copy',
    group: 'Starting over',
    usage: 'copy',
    about: 'Replace this test world with a copy of your true save. The true save itself is not touched.',
    run() {
      if (!copyTrueSave()) fail('There is no true save in this browser to copy.');
      realClock(); // a copy of real days belongs on the real clock
      reloadWith('A copy of your true save. The original is untouched.');
      return 'Copying the true save…';
    },
  },
  {
    name: 'newgame',
    also: ['beginning', 'start'],
    group: 'Starting over',
    usage: 'newgame',
    about: 'Start the game from scratch, as a newcomer does: a blank test save, the real clock, and the opening from its title screen. Your own commands are kept.',
    run() {
      wipeSave();
      realClock();
      const url = new URL(location.href);
      url.searchParams.set('intro', '1'); // the opening, which the test world never owes by itself
      reloadWith('A new game, started from scratch.', url.toString());
      return 'Back to the very beginning…';
    },
  },
  {
    name: 'intro',
    also: ['opening'],
    group: 'Starting over',
    usage: 'intro',
    about: 'Play the opening a newcomer is shown — the dream, the waking, the oath. Reloads; nothing is lost.',
    run(args, game) {
      if (game.abed()) fail('He is in bed, out of stamina. “stamina full” gets him up first.');
      const url = new URL(location.href);
      url.searchParams.set('intro', '1'); // main.js plays it once and takes the word off the address
      reloadWith('The opening has been played.', url.toString());
      return 'Back to the very beginning…';
    },
  },
  {
    name: 'leave',
    group: 'Starting over',
    usage: 'leave',
    about: 'Go back to the true world, on your real save.',
    run() {
      location.href = worldUrl(false);
      return 'Going back to the true world…';
    },
  },
];
