import { person, walker, bout as setBout } from '../scene/martia/townfolk.js';
import { makeRng } from '../scene/meshUtils.js';
import { grantWon, parryBreakEvery, armorTurnEvery } from '../state/gear.js';
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { DATA, NUMBERS, RUNGS, FEINT, KNIGHTS, BAR, GOSSIP, HUSH, TEASE, TABLE, TOASTS, DICE, BOAST, CHALLENGE, BOUT, COMMAND, ROOMS } from './data/club.js';

// A DISTRICT OF MARTIA — src/martia/club.js: THE DENTED HELM, the bar and the knights' club under it.
// Owner: CLUB (with its site src/scene/martia/sites/bar.js and its data src/martia/data/club.js). LAZY: the one
// Martia chunk (the glue's DISTRICT_TABLE, id 'club', site 'bar').
//
// THE CONTRACT (DISTRICT-COMMON; the master design §3):
//   createClub(ctx) → { id: 'club', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                       vet(section), busy(), dispose(), command(args, fail) }
//   · It reads its site ONLY through ctx.city.sites.bar (marks, spots, places, rect, rooms — all WORLD). A city
//     with no `bar` site (the fixture city) gets a club that makes nobody and does nothing, and throws nothing.
//   · Its people are made here with townfolk.js (parent ctx.city.live), lazily, one a step, once he is within
//     NUMBERS.near of the bar's ground; shown NEAREST FIRST up to 8 in the bar room (5 by day: three drinkers come
//     in at night, NUMBERS.drinkers, R43 review 5-9) or 6 in the vault (the duelist counted) — never both rooms at
//     once (R22); stepped only while he is that near.
//   · update(dt) does the people and calls step(dt); step(dt) is the clockwork alone (the bout's scoring window,
//     the fifth rung's feint, the floor's edge, the knights' show bout). Time is dt and ctx.clock(); chance is
//     makeRng on a seed of the date and a name; no setTimeout, no Date.now, no Math.random.
//   · command(args, fail) is ONE MORE method than the contract names: the test world's row (COMMANDS, the word
//     `club`) reaches the district through it (game.martia.districts.club.command).
//
// WHAT HAPPENS HERE
//   THE BAR ROOM (anyone's): Alys the barkeep (an ale or a barley water, 4 coins, a line and nothing else; its priced
//     replies never lit by default), three patrons with a line each, three nameless drinkers at night (their
//     chairs' 'sit' spots off while they sit), and Garth the doorman at the stair-head door: below Knight he turns
//     him away kindly and says how many levels he is short (Knight's totalLevels less the sum of his five levels);
//     a Knight or better passes (welcomed in his own rank's words: welcomeFor), the first pass makes him a member
//     for good (section.member), and E there takes him down: ctx.fade, then ctx.moveTo the vault's stair foot (and
//     up the same way from the foot).
//   THE CLUB (the vault): five knights, two at a table, two at the casks, Sir Corwin by the ring.
//     · GOSSIP of the old king and the lords by their seats, NUMBERS.gossipPerDay lines a day by a seed of the
//       date; for a Lord or King member the table hushes for ONE line the first time he sits that day
//       (section.hushed), knows him, and some of the day's gossip teases him (by name, or without one).
//     · A TOAST (the room answers), the DICE (a seeded throw for nothing), a BOAST (today's done deed read out as
//       a quotation, cut at a word with "..." to keep the line within 118 letters).
//     · THE DUEL, talked over with Sir Corwin: a ladder bout a day against the next rung, at a stake of 0/5/10/15
//       at evens (spendCoins before the first blow; a win gives it back with addCoins and the prize through the
//       ONE purse, purseWin; past the purse a ribbon and the stewards' line, and with today's purse spent Corwin
//       says so before the stake is picked; a loss keeps it), friendly bouts free of coins against any rung met
//       (every bout wears the gear as any fight does: a blow landed, touch or parried, dulls his blade; one of
//       the duelist's dents his armor). A bout: the duelist is ctx.foes.spawn('militia', …, { band: 'duel',
//       home, stats: a rung, look: the knight's duelist, spar, chance }) — no seed; touches only, first to three;
//       both untouchable NUMBERS.untouchable seconds from the start while the screen lifts; a touch when it is
//       open, struck from behind or stunned; any other blow parried, a spell as a swing (foes.js sparHit: no
//       throw), but every Nth parried PLAIN SWING scores (gear's parryBreakEvery; never an art: RULINGS R46);
//       every Mth touch on him turned by his armor (armorTurnEvery); the counters carried between bouts in the
//       section; after any touch both untouchable NUMBERS.untouchable seconds and the duelist steps back to
//       guard. The fifth rung breaks off one windup in four (f.feint()). Five rungs won: section.beaten = true,
//       gear.js grantWon(state, 'ladder') and ONE commit('gear').
//     · THE SHOW BOUT: Sir Talbot and Sir Ewart walk into the ring and spar (townfolk's chore 'spar') when he is
//       not in it and no bout is on — never under ctx.quiet — and walk back to their places when he steps in
//       or challenges.
//   CUT SHORT (any abort, or his leaving the ring's zone mid-bout): no result — the stake back with addCoins,
//     the day's ladder try left used, nothing won. After a reload the stake comes back from section.open (and a
//     toast says so), the
//     armor is handed over if `beaten` is set and the piece is not (commit 'gear'), and a member below Knight is
//     no member.
//
// THE SECTION (state.martia.club; every field optional): { member: bool, beaten: bool, rung: 0…5 (the highest
//   rung won), met: 0…5 (the highest rung faced; never below rung), parried, taken (the ring's two counters),
//   open: { coins, date } (a ladder stake in hand), hushed: 'YYYY-MM-DD' }. vet() refuses anything else.
//
// The sacred rule holds here as everywhere: nothing in this file pays or sells XP, streak or stamina.

const ID = 'club';
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const KEYS = ['member', 'beaten', 'rung', 'met', 'parried', 'taken', 'open', 'hushed'];
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const KNIGHT_STEP = 2; // ctx.state.rankStep: Knight
const LORD_STEP = 3;
const KING_STEP = 4;
const BAR_SHOW = 16; // the bar room's people are shown within this of its rect (as its furnishing is: R26)
const SHOW_REST = 4; // seconds the show bout waits after the floor is free again

// a 32-bit hash of a string (FNV-1a): the seeds of the date and a name
export function hashOf(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
// the duelist's `chance` (R25): made of the date and the rung, so the same bout on the same date plays the same
export const chanceOf = (date, rung) => hashOf(`club-duel:${date}:${rung}`);
const fill = (text, vals) => String(text).replace(/\{([a-z]+)\}/gi, (m, k) => (vals[k] !== undefined ? String(vals[k]) : m));
const pickOf = (list, n) => list[((n % list.length) + list.length) % list.length];

// the boast's line: his deed as a quotation, cut at a word (and closed with "...") so the line keeps to `max`
export function boastLine(name, deed, max = 118) {
  if (!deed) return BOAST.none;
  const pattern = name ? BOAST.named : BOAST.nameless;
  const line = (d) => fill(pattern, { name, deed: d });
  const text = String(deed).replace(/\s+/g, ' ').trim();
  if (!text) return BOAST.none;
  if (line(text).length <= max) return line(text);
  const words = text.split(' ');
  for (let n = words.length - 1; n >= 1; n--) {
    const cut = `${words.slice(0, n).join(' ').replace(/[\s,;:.!?…-]+$/, '')}${BOAST.cut}`;
    if (line(cut).length <= max) return line(cut);
  }
  // (one word too long for the line: as much of it as fits)
  const room = max - line('').length - BOAST.cut.length;
  return room > 0 ? line(`${text.slice(0, room)}${BOAST.cut}`) : name ? boastLine('', deed, max) : BOAST.none;
}

// the day's gossip: NUMBERS.gossipPerDay lines picked by a seed of the date; for a Lord or King two of them tease
// him (by name, or without one). → [{ text, tease }]
export function gossipFor(date, { lordly = false, name = '' } = {}) {
  const rng = makeRng(hashOf(`club-gossip:${date}`));
  const pool = GOSSIP.map((_, i) => i);
  const picked = [];
  for (let k = 0; k < Math.min(NUMBERS.gossipPerDay, pool.length); k++) picked.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  const lines = picked.map((i) => ({ text: GOSSIP[i], tease: false }));
  if (lordly) {
    const r2 = makeRng(hashOf(`club-tease:${date}`));
    const tp = TEASE.map((_, i) => i);
    const a = tp.splice(Math.floor(r2() * tp.length), 1)[0];
    const b = tp.splice(Math.floor(r2() * tp.length), 1)[0];
    const say = (t) => ({ text: name ? fill(t.named, { name }) : t.nameless, tease: true });
    lines.splice(1, 0, say(TEASE[a]));
    lines.splice(3, 0, say(TEASE[b]));
  }
  return lines;
}

// a throw of two dice for nothing (a seed of the date and the throw's number) → { a, b, text }
export function diceFor(date, n) {
  const rng = makeRng(hashOf(`club-dice:${date}:${n}`));
  const a = 1 + Math.floor(rng() * 6);
  const b = 1 + Math.floor(rng() * 6);
  const t = a === 6 && b === 6 ? DICE.sixes : a === 1 && b === 1 ? DICE.ones : a === b ? DICE.double : a + b >= 9 ? DICE.high : a + b <= 5 ? DICE.low : DICE.mid;
  return { a, b, text: fill(t, { a, b }) };
}

// Garth's welcome as the first pass makes him a member: each rank its own words (RULINGS R43, review owner-6: a Lord
// is no "A knight!"); a rank above the ranks known reads as the highest
export function welcomeFor(step) {
  const W = BAR.doorman.welcome;
  return step >= KING_STEP ? W.king : step >= LORD_STEP ? W.lord : W.knight;
}

// the levels he is short of Knight: Knight's totalLevels less the sum of his five virtues' levels (The Five Virtues)
export function levelsShort(state) {
  const need = CONFIG.ranks.find((r) => r.title === 'Knight').totalLevels;
  const have = ['ath', 'int', 'wis', 'inf', 'mnd'].reduce((a, k) => a + (Number(state?.stats?.[k]?.level) || 0), 0);
  return need - have;
}

// the test world's one row: the word `club`
export const COMMANDS = [
  {
    name: 'club',
    group: 'Martia',
    usage: COMMAND.usage,
    about: COMMAND.about,
    run(args, game, { fail }) {
      const club = game?.martia?.districts?.club;
      if (!club || typeof club.command !== 'function') fail(COMMAND.fail.city);
      return club.command(args ?? [], fail);
    },
  },
];

export function createClub(ctx) {
  const S = () => ctx.city.sites.bar;
  // a city with no bar site (the bench's FIXTURE city, or a site city.js had to leave out): the club is made all the
  // same, makes nobody, offers nothing and answers every call quietly — as the other districts do — so the glue
  // never logs it as broken (a console error fails every smoke scenario, the fixture's too)
  const here = () => !!ctx.city?.sites?.bar;
  // the city's DAY: the real date (the glue's clock.today(), RULINGS R43, review economy-2 — never the world clock's,
  // which ?hour= moves by whole days); ctx.clock() stays for the hour
  const today = () => ctx.clock.today?.() ?? todayStr(ctx.clock());
  const read = () => {
    const m = ctx.state.getState()?.martia?.club;
    return plain(m) ? m : {};
  };
  const sec = () => ctx.state.martiaSave(ID);
  const rankNow = () => ctx.state.rankStep(ctx.state.getState()?.rank);
  const stamina = () => Number(ctx.state.getState()?.stamina?.current) || 0;
  const coins = () => Number(ctx.state.getState()?.coins) || 0;
  const spot = (id) => S().spots.find((s) => s.id === id);
  const roomId = (p) => ctx.city.roomAt(p.x, p.y ?? 0, p.z)?.id ?? null;
  const inVault = (p) => {
    const id = roomId(p);
    return id === ROOMS.vault || id === ROOMS.ring;
  };
  const inRing = (p) => roomId(p) === ROOMS.ring;
  // on the dueling floor: inside the ring's zone AND within the chalk circle (places.ring is the zone's rect, its
  // halfX the ring's radius; ringMid its middle)
  const onFloor = (p) => {
    if (!inRing(p)) return false;
    const mid = S().marks.ringMid;
    const r = S().places.ring?.halfX;
    return !(mid && Number.isFinite(r)) || Math.hypot(p.x - mid.x, p.z - mid.z) <= r;
  };
  // the gap from a WORLD point to a turned rect (0 inside)
  const gapTo = (r, p) => {
    if (!r) return Infinity;
    const dx = p.x - r.x;
    const dz = p.z - r.z;
    const u = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
    const w = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
    return Math.hypot(Math.max(0, u), Math.max(0, w));
  };
  const barRoom = () => S().rooms.find((r) => r.id === ROOMS.bar);
  const log = (what, e) => console.error(`Martia: the club — ${what}.`, e);

  // ---------------------------------------------------------------------------------------- timers
  const timers = new Set(); // cancel functions of ctx.later
  function later(seconds, fn) {
    let cancel = null;
    cancel = ctx.later(seconds, () => {
      timers.delete(cancel);
      try {
        fn();
      } catch (e) {
        log('a timer failed', e);
      }
    });
    timers.add(cancel);
    return cancel;
  }
  function dropTimers() {
    for (const c of timers) c();
    timers.clear();
  }

  // ---------------------------------------------------------------------------------------- the people
  const byKey = (key) => KNIGHTS.find((k) => k.key === key);
  const cast = [];
  function plan() {
    if (!here()) return;
    const P = S().places;
    const parent = ctx.city.live;
    const post = { ring: P.knightPosts[0], casksS: P.knightPosts[1], casksN: P.knightPosts[2] };
    const seat = { seat0: P.knightSeats[0], seat1: P.knightSeats[1] };
    const rows = [
      { key: 'barkeep', room: 'bar', who: BAR.barkeep.name, make: () => person('barkeep', { parent, at: P.barkeep, look: { woman: true }, chore: 'wipe', seed: 0xc1b1 }) },
      { key: 'doorman', room: 'bar', who: BAR.doorman.name, make: () => person('doorman', { parent, at: P.doorman, chore: 'fold', seed: 0xc1b2 }) },
      { key: 'patron0', room: 'bar', who: BAR.patrons[0].name, make: () => person('diner', { parent, at: P.patronSeats[0], seat: P.patronSeats[0], look: { woman: true }, seed: 0xc1b3 }) },
      { key: 'patron1', room: 'bar', who: BAR.patrons[1].name, make: () => person('diner', { parent, at: P.patronSeats[1], seat: P.patronSeats[1], look: { woman: false }, seed: 0xc1b4 }) },
      { key: 'patron2', room: 'bar', who: BAR.patrons[2].name, make: () => person('diner', { parent, at: P.patronStand, look: { woman: true }, seed: 0xc1b5 }) },
    ];
    // the night's drinkers (RULINGS R43, review 5-9): seated at their chairs in NUMBERS.drinkers' hours, nameless
    // (no talk), each its own seed
    (P.drinkerSeats ?? []).forEach((seat, i) => {
      rows.push({ key: `drinker${i}`, room: 'bar', night: true, seat, who: `drinker${i}`, make: () => person('diner', { parent, at: seat, seat, look: { woman: i === 1 }, seed: 0xc1b6 + i }) });
    });
    KNIGHTS.forEach((k, i) => {
      const at = post[k.post] ?? seat[k.post];
      const seated = !!seat[k.post];
      const walks = k.post === 'casksS' || k.post === 'casksN';
      const opts = { parent, at, look: { ...k.dress }, seed: 0xc1c0 + i };
      rows.push({
        key: k.key,
        room: 'vault',
        who: k.short,
        post: at,
        walks,
        make: () => (walks ? walker('knight', { ...opts, pace: 1.2 }) : person('knight', seated ? { ...opts, seat: at } : { ...opts, chore: k.post === 'ring' ? 'fold' : null })),
      });
    });
    for (const r of rows) cast.push({ ...r, p: null, held: false });
  }
  const figure = (key) => cast.find((c) => c.key === key)?.p ?? null;
  const castOf = (key) => cast.find((c) => c.key === key);
  const whoFigure = (who) => cast.find((c) => c.who === who)?.p ?? null;
  function makeNext() {
    const c = cast.find((x) => !x.p);
    if (!c) return false;
    try {
      c.p = c.make();
      c.p.show(false);
    } catch (e) {
      log(`${c.key} could not be made`, e);
      c.p = null;
      c.make = () => null;
      c.failed = true;
    }
    return true;
  }
  // nearest first, up to `cap`; the rest hidden
  function showNearest(list, cap, him) {
    const sorted = list.slice().sort((a, b) => Math.hypot(a.p.x - him.x, a.p.z - him.z) - Math.hypot(b.p.x - him.x, b.p.z - him.z));
    let n = 0;
    for (const c of sorted) {
      const on = n < cap;
      if (on) n++;
      if (c.p.shown !== on) c.p.show(on);
    }
    return n;
  }
  const shownCount = { bar: 0, vault: 0 };
  // the night's drinkers are in (the hour within NUMBERS.drinkers, which may wrap past midnight). The hour is
  // ctx.clock()'s, as the other districts read it: the sky's own in play, and the one a test can pin
  const drinkersIn = () => {
    const h = ctx.clock().getHours();
    const { from, to } = NUMBERS.drinkers;
    return Number.isFinite(h) && (from <= to ? h >= from && h < to : h >= from || h < to);
  };
  const sameSeat = (a, b) => !!a && !!b && Math.hypot(a.x - b.x, a.z - b.z) < 0.05;
  function arrange(him, far) {
    const groups = { bar: [], vault: [] };
    const night = drinkersIn();
    const mine = ctx.seated?.() ?? null; // (a drinker never sits on him: the chair he sits in keeps its drinker away)
    for (const c of cast) {
      if (!c.p) continue;
      if (c.held || far || (c.night && (!night || sameSeat(mine, c.seat)))) {
        if (c.p.shown) c.p.show(false);
        continue;
      }
      groups[c.room].push(c);
    }
    const vault = !far && inVault(him);
    const bar = !far && !vault && gapTo(barRoom(), him) <= BAR_SHOW;
    const foe = bout?.f ? 1 : 0;
    shownCount.bar = showNearest(groups.bar, bar ? NUMBERS.figures.bar : 0, him);
    shownCount.vault = showNearest(groups.vault, vault ? NUMBERS.figures.vault - foe : 0, him) + (vault ? foe : 0);
  }

  // ---------------------------------------------------------------------------------------- the spots
  // the chairs the night's drinkers sit in: their 'sit' spots are off while they are in
  const drinkerChairs = () => {
    const seats = S().places.drinkerSeats ?? [];
    return new Set(S().spots.filter((s) => s.kind === 'sit' && seats.some((d) => sameSeat(d, s.seat))).map((s) => s.id));
  };
  let chairs = null;
  function refreshSpots() {
    if (!here()) return;
    const sitting = !!ctx.seated?.();
    chairs ??= drinkerChairs();
    const night = drinkersIn();
    for (const s of S().spots) {
      if (s.kind === 'sit') s.off = sitting || (night && chairs.has(s.id));
      else if (s.id === 'challenge') s.off = !!bout;
      else if (s.id.startsWith('knight-')) {
        const c = castOf(s.id.slice(7));
        s.off = !!c?.held || (show.state !== 'idle' && (c?.key === show.a || c?.key === show.b));
      } else s.off = false;
    }
  }

  // ---------------------------------------------------------------------------------------- talks
  let talking = false;
  let talkingWith = null; // whose talk is open (the show bout clears the floor only for Sir Corwin's: the challenge)
  async function talk(key, script) {
    if (talking) return false;
    talking = true;
    talkingWith = key;
    const p = key ? figure(key) : null;
    const onVoice = (who, on) => whoFigure(who)?.say?.(on);
    const run = () => ctx.runTalk(script, { onVoice });
    try {
      if (p && p.shown && typeof ctx.talkTo === 'function') return await ctx.talkTo(p, run);
      return await run();
    } catch (e) {
      log('a talk failed', e);
      return false;
    } finally {
      talking = false;
      talkingWith = null;
    }
  }
  // fire one off (interact is not async)
  const start = (promise) => {
    Promise.resolve(promise).catch((e) => log('a talk failed', e));
    return true;
  };

  // the bar's three: the barkeep, a patron, the doorman's gate
  function barkeepTalk() {
    const B = BAR.barkeep;
    return talk('barkeep', async (t) => {
      // (deliberate: a priced reply is never lit by default, so a quick E buys nothing — RULINGS R43, review 4-2)
      const i = await t.say(B.name, B.hello, { replies: [{ text: B.replies.ale, price: NUMBERS.price }, { text: B.replies.barley, price: NUMBERS.price }, B.replies.no], deliberate: true });
      if (i !== 0 && i !== 1) return t.say(B.name, B.bye);
      if (!ctx.state.spendCoins(NUMBERS.price).ok) return t.say(B.name, B.short);
      figure('barkeep')?.nod?.();
      if (!ctx.state.hasMet(B.meet)) ctx.state.meet(B.meet);
      return t.say(B.name, i === 0 ? B.ale : B.barley);
    });
  }
  const said = { patron: [0, 0, 0], knight: {}, toast: 0, dice: 0, boast: 0, date: '' };
  const dayIdx = () => hashOf(today()) % 97;
  function freshDay() {
    const d = today();
    if (said.date === d) return;
    said.date = d;
    said.patron = [0, 0, 0];
    said.knight = {};
    said.toast = 0;
    said.dice = 0;
    said.boast = 0;
  }
  function patronTalk(i) {
    freshDay();
    const P = BAR.patrons[i];
    const line = pickOf(P.lines, dayIdx() + said.patron[i]++);
    return talk(`patron${i}`, (t) => t.say(P.name, line));
  }
  function gate() {
    const D = BAR.doorman;
    const st = ctx.state.getState();
    const meet = () => {
      if (!ctx.state.hasMet(D.meet)) ctx.state.meet(D.meet);
    };
    if (rankNow() < KNIGHT_STEP) {
      const short = levelsShort(st);
      const why = short <= 0 ? D.unsworn : short === 1 ? D.shortOne : fill(D.short, { n: short });
      return talk('doorman', async (t) => {
        meet();
        await t.say(D.name, D.hello);
        await t.say(D.name, why, { replies: [D.reply] });
      });
    }
    if (read().member === true) return travel('down');
    return talk('doorman', async (t) => {
      meet();
      await t.say(D.name, welcomeFor(rankNow())); // (a Lord is no "knight!": each rank its own words, R43 owner-6)
      await t.say(D.name, D.welcome2, { replies: [D.reply] });
      sec().member = true;
      ctx.state.commit('martia');
    }).then((done) => {
      if (done !== false && read().member === true) travel('down');
    });
  }

  // down the stair and up it: a fade, and in the dark a move to the mark
  let trip = null;
  function travel(way) {
    if (trip || bout) return false;
    const mark = S().marks[way];
    const t = (trip = { way });
    ctx.fade(NUMBERS.fade).then((ok) => {
      if (trip !== t) return;
      trip = null;
      if (ok) ctx.moveTo(mark);
    });
    return true;
  }

  // the knights, one by one
  function knightTalk(key) {
    freshDay();
    const k = byKey(key);
    const n = (said.knight[key] = (said.knight[key] ?? 0) + 1);
    const line = pickOf(k.lines, dayIdx() + n - 1);
    return talk(key, async (t) => {
      const i = await t.say(k.short, line, { replies: [TABLE.replies.news, TABLE.replies.no] });
      if (i === 0) await sayGossip(t, k.short);
    });
  }

  // the gossip of the day, heard line by line
  let heard = { date: '', n: 0, lordly: false, name: '', lines: [] };
  function dayGossip() {
    const d = today();
    const lordly = rankNow() >= LORD_STEP;
    const name = ctx.facts?.()?.name ?? '';
    if (heard.date !== d || heard.lordly !== lordly || heard.name !== name) heard = { date: d, n: heard.date === d ? heard.n : 0, lordly, name, lines: gossipFor(d, { lordly, name }) };
    return heard;
  }
  function sayGossip(t, who = null) {
    const g = dayGossip();
    if (g.n >= g.lines.length) return t.say(who ?? KNIGHTS[0].short, TABLE.noMore);
    const line = g.lines[g.n];
    const speaker = who ?? KNIGHTS[(g.n + dayIdx()) % KNIGHTS.length].short;
    g.n += 1;
    return t.say(speaker, line.text);
  }

  // a table of the club: the hush (once a day, for a Lord or King), the gossip, a toast, the dice, a boast
  function tableTalk(tableSpot, sat = false) {
    freshDay();
    const near = nearestKnight(tableSpot);
    const voice = near ? castOf(near).who : KNIGHTS[1].short;
    const other = KNIGHTS.find((k) => k.short !== voice)?.short ?? voice;
    return talk(near, async (t) => {
      const step = rankNow();
      if (step >= LORD_STEP && read().hushed !== today()) {
        sec().hushed = today();
        ctx.state.commit('martia');
        const name = ctx.facts?.()?.name ?? '';
        await t.say(other, step >= KING_STEP ? HUSH.king : HUSH.lord);
        await t.say(voice, name ? fill(HUSH.known, { name }) : HUSH.knownNameless);
      }
      if (sat) await sayGossip(t);
      const R = TABLE.replies;
      const i = await t.say(voice, TABLE.open, { replies: [R.news, R.toast, R.dice, R.boast, R.no] });
      if (i === 0) return sayGossip(t);
      if (i === 1) {
        const toast = pickOf(TOASTS, dayIdx() + said.toast++);
        await t.say(ctx.facts?.()?.name || TABLE.who.you, toast.lead);
        return t.say(TABLE.who.room, toast.answer);
      }
      if (i === 2) return t.say(voice, diceFor(today(), said.dice++).text);
      if (i === 3) {
        const f = ctx.facts?.() ?? {};
        const deeds = Array.isArray(f.doneToday) ? f.doneToday.filter((d) => typeof d === 'string' && d.trim()) : [];
        const deed = deeds.length ? deeds[(deeds.length - 1 - (said.boast++ % deeds.length) + deeds.length) % deeds.length] : '';
        const line = boastLine(f.name ?? '', deed);
        await t.say(voice, line);
        if (deed) return t.say(TABLE.who.room, BOAST.answer);
      }
      return undefined;
    });
  }
  function nearestKnight(at) {
    let best = null;
    let bestD = Infinity;
    const sparring = show.state === 'idle' ? [] : [show.a, show.b]; // (the two in the show bout keep at it)
    for (const c of cast) {
      if (c.room !== 'vault' || !c.p || c.held || !c.p.shown || sparring.includes(c.key)) continue;
      const d = Math.hypot(c.p.x - at.x, c.p.z - at.z);
      if (d < bestD) {
        best = c.key;
        bestD = d;
      }
    }
    return best;
  }
  const tableNear = (p) => {
    let best = null;
    let bestD = Infinity;
    for (const s of S().spots) {
      if (!/^table\d$/.test(s.id)) continue;
      const d = Math.hypot(s.x - p.x, s.z - p.z);
      if (d < bestD) {
        best = s;
        bestD = d;
      }
    }
    return best;
  };

  // a chair: sat with the spot's OWN seat; at a table of the club the table talks to him a moment later
  function sit(s) {
    if (!ctx.sitDown(s.seat)) return false;
    refreshSpots();
    if (s.id.startsWith('club-seat')) {
      const table = tableNear(s.seat);
      if (table) later(NUMBERS.sitTalkAfter, () => ctx.seated?.() === s.seat && start(tableTalk(table, true)));
    }
    return true;
  }

  // ---------------------------------------------------------------------------------------- the challenge
  function challengeTalk() {
    const C = CHALLENGE;
    const k1 = KNIGHTS[0];
    let choice = null;
    return talk('corwin', async (t) => {
      const s = read();
      const rung = s.rung ?? 0;
      const met = Math.max(s.met ?? 0, rung);
      const ladderLeft = rung < 5 && ctx.state.dayCount(ID, 'ladder', NUMBERS.ladderPerDay).left > 0;
      if (stamina() < NUMBERS.minStamina) return t.say(k1.short, C.tired);
      const status = rung >= 5 ? C.beaten : !ladderLeft ? C.doneToday : rung === 0 ? C.fresh : fill(C.next, { knight: KNIGHTS[rung].short });
      const replies = [];
      if (ladderLeft) replies.push(C.replies.ladder);
      if (met > 0) replies.push(C.replies.friendly);
      replies.push(C.replies.rules, C.replies.no);
      let pick = replies[await t.say(k1.short, status, { replies })];
      if (pick === C.replies.rules) {
        for (const line of C.rules) await t.say(k1.short, line);
        const again = replies.filter((r) => r !== C.replies.rules);
        pick = again[await t.say(k1.short, status, { replies: again })];
      }
      if (pick === C.replies.ladder) {
        const R = [...NUMBERS.stakes.map((n) => (n > 0 ? { text: C.stakeReply[n], price: n } : C.stakeReply[n])), C.replies.no]; // (no stake: no "0 coins" drawn after it)
        // today's purse spent: he is told before he stakes that a win pays back his stake and a ribbon, not "as much
        // again" (RULINGS R43, review economy-3); a purse with less left than the largest stake says what it holds
        const left = ctx.state.purseLeft?.() ?? Infinity;
        const top = Math.max(...NUMBERS.stakes);
        const ask = left <= 0 ? C.stakeSpent : left < top ? fill(C.stakeShort, { n: Math.floor(left) }) : C.stake;
        // (deliberate: a priced reply is never lit by default — RULINGS R43, review 4-2)
        const j = await t.say(k1.short, ask, { replies: R, deliberate: true });
        const stake = NUMBERS.stakes[j];
        if (stake === undefined) return undefined;
        if (stake > coins()) return t.say(k1.short, C.noCoins);
        choice = { kind: 'ladder', rung: rung + 1, stake };
        return t.say(k1.short, fill(C.ready, { knight: KNIGHTS[rung].short }));
      }
      if (pick === C.replies.friendly) {
        const can = KNIGHTS.slice(0, met);
        const j = await t.say(k1.short, C.friendly, { replies: [...can.map((k) => `${k.short}.`), C.replies.no] });
        if (!(j >= 0 && j < can.length)) return undefined;
        choice = { kind: 'friendly', rung: j + 1, stake: 0 };
        return t.say(k1.short, fill(C.ready, { knight: can[j].short }));
      }
      return undefined;
    }).then((done) => {
      if (done !== false && choice) startBout(choice);
    });
  }

  // ---------------------------------------------------------------------------------------- the bout
  let bout = null;
  let lastBout = null;
  let boutNo = 0;
  // → '' when it began, else the words of why not
  function startBout({ kind, rung, stake = 0 }) {
    if (bout) return CHALLENGE.busy;
    if (!(rung >= 1 && rung <= 5)) return COMMAND.fail.rung;
    if (stamina() < NUMBERS.minStamina) {
      ctx.toast?.(CHALLENGE.tired);
      return CHALLENGE.tired;
    }
    const d = today();
    if (kind === 'ladder') {
      const day = ctx.state.dayCount(ID, 'ladder', NUMBERS.ladderPerDay);
      if (day.left <= 0) {
        ctx.toast?.(CHALLENGE.doneToday);
        return CHALLENGE.doneToday;
      }
      if (stake > 0 && !ctx.state.spendCoins(stake).ok) {
        ctx.toast?.(CHALLENGE.noCoins);
        return CHALLENGE.noCoins;
      }
      day.take();
      if (stake > 0) sec().open = { coins: stake, date: d };
      ctx.state.commit('martia');
    } else stake = 0;
    const b = (bout = {
      no: ++boutNo,
      kind,
      rung,
      stake,
      date: d,
      knight: KNIGHTS[rung - 1],
      phase: 'fade',
      me: 0,
      foe: 0,
      safe: 0,
      guardDue: false,
      time: 0,
      f: null,
      chance: chanceOf(d, rung),
      feint: { rng: makeRng(hashOf(`club-feint:${d}:${rung}`)), n: 0, pick: -1, inWindup: false, armed: false, done: 0 },
      parries: 0,
      breaks: 0,
      turns: 0,
      events: [],
      result: null,
    });
    refreshSpots();
    ctx.fade(NUMBERS.fade).then((ok) => {
      if (bout !== b) return;
      if (!ok) return cutShort('fade');
      begin(b);
    });
    return '';
  }
  function begin(b) {
    const M = S().marks;
    stopShow(true);
    ctx.moveTo(M.ringHim);
    const c = castOf(b.knight.key);
    if (c) c.held = true;
    const mid = M.ringMid;
    const spar = { onHit: (info) => onHit(b, info), onBlow: () => onBlow(b), refusal: BOUT.refusal };
    b.f = ctx.foes.spawn('militia', M.ringFoe.x, M.ringFoe.z, { band: 'duel', home: { x: mid.x, z: mid.z, r: 3 }, stats: { ...RUNGS[b.rung - 1] }, look: b.knight.look, spar, chance: b.chance });
    b.f.facing = M.ringFoe.facing;
    b.f.body?.group?.rotation && (b.f.body.group.rotation.y = b.f.facing);
    b.spawn = { kind: 'militia', band: 'duel', look: b.knight.look, chance: b.chance, stats: { ...RUNGS[b.rung - 1] } };
    b.phase = 'on';
    // both untouchable while the screen lifts (RULINGS R43, review gap1-3): the dark is held LIFT_AFTER (0.3 s) after
    // the fade with his keys taken, then fades up over 0.7 s (ui.css #fade) — and the duelist stands on guard,
    // facing him, until then, so it takes no unseen head start
    b.safe = NUMBERS.untouchable;
    b.guardDue = true;
    ctx.caption?.(BOUT.begin);
    pips(b);
    refreshSpots();
  }
  const event = (b, what) => b.events.push([Math.round(b.time * 1000) / 1000, what]);
  function onHit(b, info) {
    if (bout !== b || b.phase !== 'on') return;
    if (b.safe > 0) return event(b, 'hit-safe');
    if (info.open || info.fromBehind || info.stunned) return touch(b, 'me', info.open ? 'open' : info.fromBehind ? 'behind' : 'stunned');
    const s = sec();
    const N = parryBreakEvery(ctx.state.getState());
    // counted only while his blade tells (N > 0), and never past N: a stick or a dull blade (N 0) counting on and
    // on would pass vet's 999 one day, and a section that fails vet is wiped whole (member, rung, beaten). Only his
    // PLAIN SWING counts toward it ("Your blade wears through his guard"): a spell he throws is parried and no more
    // (RULINGS R43, gap1-1), and since RULINGS R46 so is an ART of his blade (Storm of Blades, Whirlwind, Rising Cut,
    // Falling Cut, Wind's Edge, Lunge, Flash Step). A masher who cast whichever blade art was ready, else F, counted
    // two parried arts for every parried swing and broke through about twice a bout with an N 5 blade (bronze,
    // tempered steel, titanium); a dash that slipped the duelist's blow gave him the third touch, and he won rungs
    // 2, 4 and 5 outright (duel-paths' sword rows). Counting swings only, he loses every rung; the plain swing's
    // own count is as it was, so a man who swings at its guard scrapes as before (R37) and a patient hand is unmoved.
    // (Every blow that lands, parried or not, still wears the blade, as any fight does: arts.js blowLanded.)
    if (N > 0 && !info.art) {
      s.parried = Math.min(N, (s.parried ?? 0) + 1);
      if (s.parried >= N) {
        s.parried = 0;
        b.breaks++;
        return touch(b, 'me', 'break');
      }
    }
    b.parries++;
    event(b, 'parried');
    ctx.sfx?.clash?.(0.5);
    ctx.caption?.(pickOf(BOUT.parried, b.parries - 1));
    return undefined;
  }
  function onBlow(b) {
    if (bout !== b || b.phase !== 'on') return;
    if (b.safe > 0) return event(b, 'blow-safe');
    const s = sec();
    const M = armorTurnEvery(ctx.state.getState());
    // counted only while he wears armor (M > 0), and never past M (as the parried blows above)
    if (M > 0) {
      s.taken = Math.min(M, (s.taken ?? 0) + 1);
      if (s.taken >= M) {
        s.taken = 0;
        b.turns++;
        event(b, 'turned');
        ctx.sfx?.clash?.(0.6);
        ctx.caption?.(BOUT.armorTurn);
        return undefined;
      }
    }
    return touch(b, 'foe', 'blow');
  }
  function touch(b, side, how) {
    if (side === 'me') b.me++;
    else b.foe++;
    event(b, `${side}:${how}`);
    b.safe = NUMBERS.untouchable;
    b.guardDue = true;
    const knight = b.knight.short;
    if (side === 'me') ctx.caption?.(how === 'break' ? BOUT.parryBreak : pickOf(BOUT.touchHim, b.me - 1));
    else ctx.caption?.(fill(pickOf(BOUT.touchFoe, b.foe - 1), { knight }));
    ctx.sfx?.clash?.(0.8);
    pips(b);
    if (b.me >= NUMBERS.touches || b.foe >= NUMBERS.touches) b.phase = 'over'; // (finished in step: never inside foes' own step)
  }
  function stepBout(dt, b) {
    if (b.phase === 'fade') return;
    b.time += dt;
    if (b.phase === 'over') return finish(b);
    const f = b.f;
    if (b.guardDue) {
      b.guardDue = false;
      f.guard(b.safe);
    }
    if (b.safe > 0) b.safe = Math.max(0, b.safe - dt);
    // off the floor: no result. The floor is the CHALK he sees — the ring's radius is the zone's half-width — not
    // the zone's square (its four corners lie outside the chalk)
    if (!onFloor(ctx.player.pos)) return cutShort('floor');
    // the fifth rung breaks off one windup in each run of FEINT.every
    if (b.rung === 5) {
      const F = b.feint;
      if (f.state === 'windup' && !f.charge) {
        if (!F.inWindup) {
          F.inWindup = true;
          if (F.n % FEINT.every === 0) F.pick = Math.floor(F.rng() * FEINT.every);
          F.armed = F.n % FEINT.every === F.pick;
          F.n += 1;
        }
        if (F.armed && f.windup >= FEINT.at && f.feint()) {
          F.armed = false;
          F.done += 1;
          event(b, 'feint');
        }
      } else F.inWindup = false;
    }
    return undefined;
  }
  function endFoe(b) {
    if (b.f) {
      try {
        ctx.foes.remove(b.f);
      } catch (e) {
        log('the duelist could not be taken away', e);
      }
      b.f = null;
    }
    const c = castOf(b.knight.key);
    if (c) c.held = false; // (shown again where he was: nobody moved him while he was held)
    pips(null);
  }
  function summary(b, result) {
    lastBout = { no: b.no, kind: b.kind, rung: b.rung, stake: b.stake, date: b.date, result, me: b.me, foe: b.foe, parries: b.parries, breaks: b.breaks, turns: b.turns, feints: b.feint.done, time: b.time, events: b.events.slice(), chance: b.chance, spawn: b.spawn ?? null, paid: b.paid ?? 0, ribbon: !!b.ribbon, granted: !!b.granted };
  }
  function finish(b) {
    const won = b.me >= NUMBERS.touches;
    endFoe(b);
    bout = null;
    const s = sec();
    const knight = b.knight.short;
    let reason = 'martia';
    const lines = [won ? BOUT.win : fill(BOUT.loss, { knight })];
    if (b.kind === 'ladder') {
      s.met = Math.max(s.met ?? 0, s.rung ?? 0, b.rung);
      delete s.open;
      if (won) {
        s.rung = Math.max(s.rung ?? 0, b.rung);
        lines.push(fill(BOUT.ladderWin, { knight }));
        if (b.stake > 0) {
          ctx.state.addCoins(b.stake); // his own stake, back
          const paid = ctx.state.purseWin(b.stake); // the prize, through the one purse
          b.paid = paid;
          if (paid >= b.stake) lines.push(fill(BOUT.paid, { n: paid }));
          else if (paid > 0) lines.push(fill(BOUT.paidPart, { n: paid }));
          else {
            b.ribbon = true;
            lines.push(BOUT.back, BOUT.ribbon, BOUT.stewards);
          }
          ctx.sfx?.coin?.();
        }
        if (b.rung === 5 && s.beaten !== true) {
          s.beaten = true; // the very field gear.js owedWon reads
          const row = grantWon(ctx.state.getState(), 'ladder');
          if (row) {
            b.granted = true;
            reason = 'gear';
          }
          lines.push(BOUT.beaten);
        }
        ctx.sfx?.applause?.(0.6);
      } else lines.push(fill(BOUT.ladderLoss, { knight }));
    } else if (won) ctx.sfx?.applause?.(0.4);
    summary(b, won ? 'win' : 'loss');
    ctx.state.commit(reason); // ONE commit: 'gear' when the armor was handed over (R36)
    sayLines(lines);
    refreshSpots();
  }
  // a run of captions, one after another
  function sayLines(lines) {
    lines.forEach((line, i) => (i === 0 ? ctx.caption?.(line) : later(i * 2.6, () => ctx.caption?.(line))));
  }
  // NO RESULT: the stake back, the day's try left used, nothing won
  function cutShort(why) {
    const b = bout;
    if (!b) return;
    endFoe(b);
    bout = null;
    b.events.push([b.time, `off:${why}`]);
    if (b.kind === 'ladder') {
      const s = sec();
      if (b.stake > 0 && plain(s.open)) ctx.state.addCoins(b.stake);
      delete s.open;
    }
    summary(b, 'off');
    ctx.state.commit('martia');
    if (why !== 'reload') ctx.caption?.(b.stake > 0 ? BOUT.offStake : BOUT.off);
    refreshSpots();
  }

  // the six pips (where there is a document). As wide as what it holds (width: max-content): a box fixed at left 50%
  // is otherwise held to half the screen's width, and on a 390-wide phone "You ○○○" broke onto two lines (R46).
  // At the top, between his bars (HP and stamina, to x 233) and the rank's column (its bar 150 wide at the right
  // edge), wherever a window is wide enough for the card to pass between them (it is about 250 wide: from about 720).
  // On a narrower screen it stands under his bars instead, at 100, below the HUD's top row (the bars on the left; the
  // rank, its bar and the road to the next rank on the right, to y 95 with his name over them), and on the left, far
  // from the coins and the streak (their boxes grow leftward with the count), so it covers no bar and none of the
  // HUD down to a 360-wide phone (RULINGS R47).
  let pipsEl = null;
  const CSS = `.martia-club-pips{position:fixed;top:12px;left:50%;transform:translateX(-50%);width:max-content;white-space:nowrap;background:var(--parchment);color:var(--ink);border:2px solid var(--parchment-edge);border-radius:6px;padding:6px 14px;font:16px 'IM Fell English',serif;z-index:30;display:flex;gap:18px;pointer-events:none}
.martia-club-pips[hidden]{display:none}.martia-club-pips span{margin-right:6px}.martia-club-pips i{display:inline-block;width:11px;height:11px;margin:0 2px;border-radius:50%;border:1.5px solid var(--ink-faded);vertical-align:-1px}
.martia-club-pips i.on{background:var(--wax);border-color:var(--wax)}
@media (max-width:760px){.martia-club-pips{top:100px;left:14px;transform:none}}`;
  const hasDocument = () => typeof document !== 'undefined' && document && typeof document.createElement === 'function' && !!document.body;
  function initStyle() {
    if (!hasDocument() || document.getElementById?.('martia-club-style')) return;
    try {
      const st = document.createElement('style');
      st.id = 'martia-club-style';
      st.textContent = CSS;
      (document.head ?? document.body).appendChild(st);
    } catch (e) {
      log('its style could not be added', e);
    }
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function pips(b) {
    if (!hasDocument()) return;
    try {
      if (!pipsEl) {
        pipsEl = document.createElement('div');
        pipsEl.className = 'martia-club-pips';
        document.body.appendChild(pipsEl);
      }
      if (!b) {
        pipsEl.hidden = true;
        return;
      }
      const row = (who, n) => `<div><span>${esc(who)}</span>${[0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
      pipsEl.innerHTML = row(BOUT.pips.you, b.me) + row(b.knight.short, b.foe);
      pipsEl.hidden = false;
    } catch (e) {
      log('the pips could not be drawn', e);
    }
  }

  // ---------------------------------------------------------------------------------------- the show bout
  const show = { state: 'idle', rest: 2, a: 'roland', b: 'osric', clashes: 0, runs: 0 };
  function showPoints() {
    const P = S().places;
    return { at: P.show, home: { roland: castOf('roland')?.post, osric: castOf('osric')?.post } };
  }
  function stopShow(now = false) {
    const a = figure(show.a);
    const b = figure(show.b);
    if (show.state === 'idle') return;
    const { home } = showPoints();
    for (const [p, key] of [[a, show.a], [b, show.b]]) {
      if (!p) continue;
      p.chore(null);
      const to = home[key];
      if (now) {
        p.place(to);
      } else p.goTo([to], { pace: 1.2, then: () => p.face(to.x + Math.sin(to.facing), to.z + Math.cos(to.facing)) });
    }
    show.state = now ? 'idle' : 'back';
    show.rest = SHOW_REST;
  }
  function stepShow(dt) {
    const a = figure(show.a);
    const b = figure(show.b);
    if (!a || !b) return;
    const p = ctx.player.pos;
    // (a talk at a table, with Alys or a patron leaves the show be: he may sit and watch it while the gossip
    // goes round; the challenge — Sir Corwin's talk — clears the floor)
    const may = !ctx.quiet && !bout && !trip && !inRing(p) && gapTo(S().rect, p) <= NUMBERS.near && talkingWith !== 'corwin';
    if (!may) {
      if (show.state === 'going' || show.state === 'on') stopShow(false);
      if (show.state === 'back' && a.arrived && b.arrived) show.state = 'idle';
      show.rest = Math.max(show.rest, SHOW_REST);
      return;
    }
    if (show.state === 'idle') {
      show.rest -= dt;
      if (show.rest <= 0) {
        const { at } = showPoints();
        a.goTo([at[0]], { pace: 1.2 });
        b.goTo([at[1]], { pace: 1.2 });
        show.state = 'going';
        refreshSpots();
      }
    } else if (show.state === 'going' && a.arrived && b.arrived) {
      if (setBout(a, b)) {
        show.state = 'on';
        show.runs += 1;
      } else stopShow(false);
    } else if (show.state === 'back' && a.arrived && b.arrived) {
      show.state = 'idle';
      refreshSpots();
    }
    if (show.state === 'on' && (a.hit === 'clash' || b.hit === 'clash')) {
      show.clashes += 1;
      const mid = S().marks.ringMid;
      if (Math.hypot(p.x - mid.x, p.z - mid.z) < NUMBERS.clashNear && a.shown) ctx.sfx?.clash?.(0.3);
    }
  }

  // ---------------------------------------------------------------------------------------- reload
  function reload() {
    const s = read();
    let changed = false;
    if (plain(s.open)) {
      const n = Number(s.open.coins) || 0;
      if (n > 0) ctx.state.addCoins(n);
      if (n > 0) ctx.toast?.(fill(BOUT.reloadStake, { n })); // (one toast, as the race's fee: RULINGS R43, review 4-3)
      delete sec().open;
      changed = true;
    }
    if (s.member === true && rankNow() < KNIGHT_STEP) {
      delete sec().member;
      changed = true;
    }
    let gear = false;
    if (s.beaten === true) gear = !!grantWon(ctx.state.getState(), 'ladder');
    if (gear) ctx.state.commit('gear');
    else if (changed) ctx.state.commit('martia');
    return { gear, changed };
  }

  // ---------------------------------------------------------------------------------------- the test world
  function command(args, fail) {
    const [word, arg] = args;
    const no = (line) => {
      if (typeof fail === 'function') fail(line);
      throw new Error(line);
    };
    if (!here()) return no(COMMAND.fail.city);
    const M = S().marks;
    switch (String(word ?? '').toLowerCase()) {
      case 'bar':
        if (bout) no(COMMAND.fail.busy);
        ctx.moveTo(M.bar);
        return COMMAND.done.bar;
      case 'in': {
        if (bout) no(COMMAND.fail.busy);
        if (rankNow() < KNIGHT_STEP) no(COMMAND.fail.knight);
        sec().member = true;
        ctx.state.commit('martia');
        ctx.moveTo(M.down);
        return COMMAND.done.in;
      }
      case 'duel': {
        const n = Number(arg);
        if (!Number.isInteger(n) || n < 1 || n > 5) no(COMMAND.fail.rung);
        if (bout) no(COMMAND.fail.busy);
        if (!inVault(ctx.player.pos)) ctx.moveTo(M.down);
        const why = startBout({ kind: 'friendly', rung: n, stake: 0 });
        if (why) no(why);
        return fill(COMMAND.done.duel, { n });
      }
      case 'rung': {
        const n = Number(arg);
        if (!Number.isInteger(n) || n < 0 || n > 5) no(COMMAND.fail.ladder);
        if (bout) no(COMMAND.fail.busy);
        const s = sec();
        s.rung = n;
        s.met = n;
        let reason = 'martia';
        if (n === 5) {
          s.beaten = true;
          if (grantWon(ctx.state.getState(), 'ladder')) reason = 'gear';
        } else delete s.beaten;
        ctx.state.commit(reason);
        return fill(COMMAND.done.rung, { n });
      }
      case 'reset': {
        const d = ctx.state.getState()?.martia?.day;
        if (plain(d?.n)) delete d.n[`${ID}.ladder`];
        delete sec().hushed;
        heard = { date: '', n: 0, lordly: false, name: '', lines: [] };
        said.date = '';
        ctx.state.commit('martia');
        return COMMAND.done.reset;
      }
      default:
        return no(COMMAND.fail.word);
    }
  }

  // ---------------------------------------------------------------------------------------- the district
  plan();
  initStyle();
  let farNow = true;
  const district = {
    id: ID,
    update(dt) {
      if (!(dt >= 0) || !here()) return;
      const him = ctx.player.pos;
      const far = gapTo(S().rect, him) > NUMBERS.near;
      if (!far) makeNext();
      district.step(dt);
      arrange(him, far);
      farNow = far;
      if (!far) for (const c of cast) if (c.p) c.p.update(dt, him);
      refreshSpots();
    },
    step(dt) {
      if (!(dt >= 0) || !here()) return;
      if (bout) stepBout(dt, bout);
      stepShow(dt);
    },
    interact(s) {
      if (!s || s.district !== ID || !here()) return false;
      if (bout) {
        ctx.toast?.(CHALLENGE.busy);
        return true;
      }
      if (trip || talking) return true;
      if (s.kind === 'sit') return sit(s);
      if (s.id === 'barkeep') return start(barkeepTalk());
      if (s.id === 'stairhead') return start(gate());
      if (s.id === 'stairfoot') return travel('up');
      if (/^patron\d$/.test(s.id)) return start(patronTalk(Number(s.id.slice(6))));
      if (s.id === 'challenge') return start(challengeTalk());
      if (s.id.startsWith('knight-')) return start(knightTalk(s.id.slice(7)));
      if (/^table\d$/.test(s.id)) return start(tableTalk(s));
      return false;
    },
    state() {
      const s = read();
      const b = bout;
      return {
        where: inVault(ctx.player.pos) ? 'vault' : 'bar',
        far: farNow,
        made: cast.filter((c) => c.p).length,
        shown: { ...shownCount },
        drinkers: cast.filter((c) => c.night && c.p?.shown).length, // (the night's drinkers shown now)
        member: s.member === true,
        rung: s.rung ?? 0,
        met: s.met ?? 0,
        beaten: s.beaten === true,
        bout: b ? { no: b.no, kind: b.kind, rung: b.rung, stake: b.stake, phase: b.phase, me: b.me, foe: b.foe, safe: b.safe, foe_up: !!b.f, events: b.events.length } : null,
        last: lastBout,
        show: { state: show.state, clashes: show.clashes, runs: show.runs },
        seated: !!ctx.seated?.(),
        timers: timers.size,
        trip: !!trip,
        talking,
        gossip: heard.date ? { date: heard.date, heard: heard.n, lines: heard.lines.length } : null,
        held: cast.filter((c) => c.held).map((c) => c.key),
      };
    },
    abort(reason) {
      dropTimers();
      trip = null; // (a stair's fade still in hand moves nobody when it ends)
      if (reason === 'reload') reload();
      if (bout) cutShort(reason); // (the duelist taken away, his knight back at his post: endFoe)
      if (reason !== 'stood') stopShow(true); // (up off a chair: the show in the ring goes on)
      refreshSpots();
    },
    vet(s) {
      if (!plain(s)) return false;
      for (const [k, v] of Object.entries(s)) {
        if (!KEYS.includes(k)) return false;
        if ((k === 'member' || k === 'beaten') && typeof v !== 'boolean') return false;
        if ((k === 'rung' || k === 'met') && !(Number.isInteger(v) && v >= 0 && v <= 5)) return false;
        if ((k === 'parried' || k === 'taken') && !(Number.isInteger(v) && v >= 0 && v <= 999)) return false;
        if (k === 'hushed' && !(typeof v === 'string' && YMD.test(v))) return false;
        if (k === 'open') {
          if (!plain(v) || Object.keys(v).some((x) => x !== 'coins' && x !== 'date')) return false;
          if (!(NUMBERS.stakes.includes(v.coins) && v.coins > 0) || !(typeof v.date === 'string' && YMD.test(v.date))) return false;
        }
      }
      if ((s.met ?? 0) < (s.rung ?? 0)) return false;
      return true;
    },
    busy() {
      return !!bout;
    },
    dispose() {
      dropTimers();
      if (bout) cutShort('dispose');
      for (const c of cast) {
        try {
          c.p?.dispose?.();
        } catch (e) {
          log(`${c.key} could not be taken away`, e);
        }
        c.p = null;
      }
      pipsEl?.remove?.();
      pipsEl = null;
    },
    command,
  };
  return district;
}

export { DATA };
