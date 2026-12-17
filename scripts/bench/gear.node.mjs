// GEAR AND THE SAVE'S MARTIA PART, checked in plain node (a dev tool, not the game):
//   node scripts/bench/gear.node.mjs
// THIS FILE IS GEAR'S (the lead's ruling R2, 2026-12-07; GEAR-rules from the foundation on). It was laid by the
// settle step out of scripts/bench/martia-contract.node.mjs (CITY's): its first two sections ("the state", "the
// day's tallies") are those 43 checks, kept in what they ask — one mended: the armor share at every rank was asked
// with a rank that was no rank (CONFIG.ranks' rows have `title`, not `name`), so it asked a Squire's tier five
// times; it now asks each of the five ranks. The rest is GEAR-rules' own, as docs/martia/briefs/gear-rules.md lists it.
//
// Self-contained: it builds no world and no city. It loads the save as the game does (state.js, over the
// benches' DOM stand-in: the test world's save slot, in a Map) and reads the pure modules directly. The wear
// hooks' clock is the bench's own (gear.js bindGear's `now` / `later`), so "at most once a second" is counted.
//
// What it proves:
//   · src/state/martiaState.js — vetMartia leaves a save with no `martia` exactly as it is and drops what is
//     malformed; the ONE purse (CONFIG.martia.purse, 30) of winnings a day: purseWin pays what is left and no more,
//     whole coins, nothing past it or for a loss, whole again the next day; martiaSave is the LIVE section and
//     never hands out `day`; vetSection makes a section that fails {}; dayCount { n, left, take() } kept by the
//     day of the clock handed in; a READ (purseLeft, dayCount's n / left) writes nothing (R9b);
//   · src/state/gear.js — THE RULE THAT MAY NEVER BREAK: with no gear, armorShareWith and handDamage are v5's own
//     numbers with === (from state.js's own outfit and wieldedWeapon, every path × rank and every form); the §5
//     table whole (grades, edges, keens, holds, shares, prices; mace = sword + 2,500); colors (twelve, all
//     different) and sheens; materialById; nothing above rare has a price or passes canBuy; canBuy's codes in
//     their order, the rank gates, barding and the horse; re-forging's price; wornGear's shape; giveGear and
//     setWear; the wear of a blade and of armor, written and told at most once a second (a timer the host runs
//     late included); the ring's counters over every metal and sharpness; won pieces given once, worn by grade,
//     never re-forged, never sold; canSharpen / canMend (what the smith's panel asks before the act) answer
//     exactly what sharpen / mend then do, and change nothing; HIS OLD BLADE is one blade, used once (the review's
//     economy-1, RULINGS R43): a blade is never put by, no soft steel comes back to be re-forged or honed into a
//     second row, the old blade is kept as a row when another of its form is bought, given or won, and an older
//     save with its blade put by wears its newest; THE WEAR TOLD (gap2-3): one line when a blade first falls below
//     half and armor below 80%, again only after the smith's hand;
//   · src/state/state.js's part — a fresh save has no `martia` and no `gear`; the six mutators the smith's panel
//     calls (coins through spendCoins, refusals that change nothing, `save(); emit('gear')`); finishTask and the
//     load give the won pieces; a malformed `gear` is vetted; a save with no gear loads, steps and writes as before;
//     someone met in Martia never counts among the village's folk; commitMartia is there;
//   · src/ui/character.js — no gear: no gear rows; with gear: its rows, "Your blow" the blow the swing deals;
//   · the words: every line of the smith's work a player can read passes the words rule (martia-words.mjs);
//   · the sacred rule: no XP, streak or stamina granted anywhere in GEAR's files.
// Prints one `all good: …` line; exits 1, with one line a fault, on any fault.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';

const { CONFIG } = await import('../../src/state/config.js');
const S = await import('../../src/state/state.js');
const GEAR = await import('../../src/state/gear.js');
const MS = await import('../../src/state/martiaState.js');
const P = await import('../../src/state/paths.js');
const { todayStr } = await import('../../src/state/dates.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { checkLine } = await import('./martia-words.mjs');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const fn = (v) => typeof v === 'function';
const near = (a, b, e = 1e-9) => Number.isFinite(a) && Math.abs(a - b) < e;
// a training under the master whose own path is this title, with nothing learned (state.js `training`, since the
// Five Paths: v5's one `path` is gone, and his outfit is his title's)
const trainAs = (title) => ({ mentor: Object.keys(CONFIG.masters).find((m) => CONFIG.masters[m].path === title), since: 'x', title, learned: {}, keys: [null, null, null, null, null, null] });

S.loadState(); // (a blank save, as a new player's)

// ===== the state (moved whole from martia-contract.node.mjs, 2026-12-07) =====
{
  // a save with no `martia` is left exactly as it is
  const plainSave = { saveVersion: 14, coins: 5, met: { miller: true } };
  const was = JSON.stringify(plainSave);
  want(MS.vetMartia(plainSave) === plainSave && JSON.stringify(plainSave) === was, 'vetMartia changed a save with no martia field');
  const bad = MS.vetMartia({ martia: 'junk' });
  want(!('martia' in bad), 'vetMartia kept a martia that is no object');
  const mixed = MS.vetMartia({ martia: { smith: { owned: ['a'] }, club: [1, 2], race: 3, day: { date: '2026-12-07', n: { 'race.stakes': 1, purse: -4, x: 'y' } } } });
  want(JSON.stringify(mixed.martia) === JSON.stringify({ smith: { owned: ['a'] }, day: { date: '2026-12-07', n: { 'race.stakes': 1 } } }), `vetMartia left ${JSON.stringify(mixed.martia)}`);
  want(!('day' in MS.vetMartia({ martia: { day: { date: 'yesterday', n: {} } } }).martia), 'vetMartia kept a day with no date');
  // the purse: thirty a day, shared; what is actually paid
  const s = { coins: 0 };
  let day = '2026-12-07';
  const b = MS.bindMartiaState({ getState: () => s, addCoins: (n) => (s.coins += n), today: () => day });
  want(CONFIG.martia.purse === 30 && b.purseLeft() === 30, 'the purse is not 30 a day');
  want(b.purseWin(12) === 12 && b.purseLeft() === 18 && b.purseWin(25) === 18 && b.purseLeft() === 0 && b.purseWin(5) === 0 && s.coins === 30, 'purseWin does not pay what is left of the purse and no more');
  want(b.purseWin(-5) === 0 && b.purseWin(NaN) === 0 && s.coins === 30, 'purseWin pays for a loss or for nothing');
  day = '2026-12-08';
  want(b.purseLeft() === 30 && b.purseWin(4.9) === 4 && s.coins === 34, 'the purse is not whole again the next day (whole coins only)');
  const sec = b.martiaSave('smith');
  sec.owned = ['sword'];
  want(b.martiaSave('smith') === sec && s.martia.smith.owned[0] === 'sword', 'martiaSave is not the live section of the save');
  let threw = false;
  try {
    b.martiaSave('day');
  } catch {
    threw = true;
  }
  want(threw, 'martiaSave(\'day\') hands out the tallies');
  want(b.vetSection('smith', (x) => Array.isArray(x.owned)) === true && b.vetSection('smith', () => false) === false && JSON.stringify(s.martia.smith) === '{}' && b.vetSection('smith', () => { throw new Error('x'); }) === false && b.vetSection('none', () => false) === true, 'vetSection does not make a failed section {}');
  // through state.js: the one call in migrate, the one identity in armorShare, the prefix in knownFolk
  const st = S.getState();
  want(!('martia' in st) && !('gear' in st), 'a fresh save has a martia or a gear field');
  const table = CONFIG.paths.armor;
  let shares = 0;
  for (const pathId of Object.keys(table)) {
    for (const share of table[pathId]) {
      shares++;
      want(GEAR.armorShareWith(st, share) === share, `armorShareWith changes the ${pathId}'s share ${share}`);
    }
  }
  want(shares === 15, `there are ${shares} outfit shares, not fifteen`);
  st.training = trainAs('sword');
  const ranks = CONFIG.ranks.map((r) => r.title ?? r.name ?? r); // (GEAR-rules: rows have `title` — it asked one tier five times)
  if (fn(S.armorShare) && fn(S.titlePath) && S.titlePath() === 'sword') {
    for (const rank of ranks) {
      st.rank = rank;
      want(S.armorShare() === table.sword[P.armorTier(rank)], `state.js armorShare() at ${rank} is not the table’s own number`);
    }
  } else want(false, 'state.js armorShare() was not asked at any rank: armorShare or titlePath is gone, or a training set in the save is not read back'); // (the independent check, 2026-12-07: five checks may not go missing unsaid)
  delete st.training;
  st.rank = 'Peasant';
  const forms = [CONFIG.chest.stick, ...CONFIG.shop.items.filter((i) => i.category === 'hand')];
  want(forms.length === 5, `there are ${forms.length} forms, not five`);
  for (const f of forms) want(GEAR.handDamage(st, f) === (f.damage ?? CONFIG.player.attackDamage), `handDamage changes the damage of ${f.id}`);
  want(GEAR.handDamage(st, undefined) === CONFIG.player.attackDamage, 'handDamage of no form is not the bare hand’s');
  want(GEAR.blowLanded({}) === undefined && GEAR.blowTaken() === undefined, 'the wear hooks answer something');
  want(GEAR.GRADES.join() === 'basic,rare,scarce,coveted,legacy' && GEAR.MATERIALS.length === 12 && GEAR.MATERIALS.every((m) => GEAR.GRADES.includes(m.grade)), 'gear.js GRADES / MATERIALS');
  // meeting someone of the city never counts toward the village
  const known = S.knownFolk();
  st.folk = { ...st.folk, 'martia:smith': { met: true } };
  want(S.knownFolk() === known, 'someone met in Martia counts among the village’s folk');
  delete st.folk['martia:smith'];
  want(fn(S.commitMartia), 'state.js has no commitMartia');
}

// ===== the day's tallies, by the day of the clock handed in =====
// (moved from the contract bench's glue section, where they were asked through ctx.state with the glue's clock
// pinned. The glue binds exactly so — src/martia/martia.js: bindMartiaState({ …, today: () => todayStr(clock()) })
// — and the contract bench still proves THAT half: ctx.state's day turns with ctx.clock().)
{
  let clock = new Date(2026, 11, 8, 9, 0, 0);
  const save = { coins: 100 };
  const b = MS.bindMartiaState({ getState: () => save, addCoins: (n) => (save.coins += n), today: () => todayStr(clock) });
  const n = b.dayCount('one', 'try', 2);
  want(n.n === 0 && n.left === 2 && n.take() && n.take() && !n.take() && n.n === 2 && n.left === 0 && save.martia.day.date === '2026-12-08', 'dayCount is not kept by the day of the clock handed in');
  clock = new Date(2026, 11, 9, 9, 0, 0);
  want(b.dayCount('one', 'try', 2).left === 2, 'the day’s tallies were not cleared as the date turned');
}

// =====================================================================================================
// GEAR-rules' own checks (docs/martia/briefs/gear-rules.md "Proof")
// =====================================================================================================

// --- the save as the game stores it: counted writes, counted reasons, a fake clock for the wear hooks ---
let writes = 0;
const setItem = localStorage.setItem;
localStorage.setItem = (k, v) => {
  if (k === SAVE_KEY) writes++;
  return setItem(k, v);
};
const told = [];
S.onChange((reason) => told.push(reason));
let clockMs = 1e6;
const timers = [];
GEAR.bindGear({ now: () => clockMs, later: (f, ms) => timers.push({ at: clockMs + ms, f }), fresh: true });
const advance = (ms) => {
  const end = clockMs + ms;
  for (;;) {
    timers.sort((a, b) => a.at - b.at);
    if (!timers.length || timers[0].at > end) break;
    const t = timers.shift();
    clockMs = Math.max(clockMs, t.at);
    t.f();
  }
  clockMs = end;
};
advance(5000); // (any write the throttle remembers is long past)

S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
const LEVELS = { Peasant: [1, 1, 1, 1], Squire: [3, 3, 3, 3], Knight: [7, 6, 6, 6], Lord: [12, 12, 12, 12], King: [18, 18, 17, 17] };
// (the fifth virtue, Mindfulness, at level 1 as a v14 save gets it at load: every rank's sum is one more since The Five Virtues)
const statsOf = (lv) => ({ ath: { level: lv[0], xp: 0 }, int: { level: lv[1], xp: 0 }, wis: { level: lv[2], xp: 0 }, inf: { level: lv[3], xp: 0 }, mnd: { level: lv[4] ?? 1, xp: 0 } });
// one save, stored as text and loaded as the game loads it → the live save
const load = (rank = 'Peasant', fields = {}) => {
  const save = { ...structuredClone(blank), rank, stats: statsOf(LEVELS[rank]), ...fields };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  S.loadState();
  return S.getState();
};
const stored = () => localStorage.getItem(SAVE_KEY);
const without = (text, ...keys) => {
  const o = JSON.parse(text);
  for (const k of keys) delete o[k];
  return JSON.stringify(o);
};
const M = (id) => GEAR.materialById(id);

// ===== the §5 table, whole =====
{
  // id: [grade, edge, keen, holds, sword, share, armor, barding, color, sheen] — DESIGN §5's table and the brief's colors
  // (chain, soft steel, tempered steel, titanium and tungsten steel recolored by RULINGS R43 gap1-5 / gap1-6 / 6-1)
  const SPEC = {
    aluminum: ['basic', 0.94, 0.04, 120, 1600, 0.07, 450, 150, 0xc9d0d6, 0.3],
    copper: ['basic', 0.97, 0.1, 30, 1900, 0.09, 550, 180, 0xb87333, 0.3],
    chain: ['basic', null, null, null, null, 0.1, 650, 220, 0x858a90, 0.1],
    'soft-steel': ['basic', 1.0, 0.08, 60, 2500, 0.12, 900, 300, 0xa6aeb8, 0.3],
    bronze: ['rare', 1.1, 0.1, 45, 4000, 0.17, 2000, 500, 0xc89a50, 0.5], // (RULINGS R32: bronze's color moved brighter by the integration)
    'tempered-steel': ['rare', 1.12, 0.08, 90, 5000, 0.185, 2600, 650, 0x7086aa, 0.5],
    titanium: ['rare', 1.15, 0.06, 150, 6000, 0.2, 3200, 800, 0xc8c2b4, 0.5],
    'tungsten-steel': ['scarce', 1.25, 0.08, 120, null, 0.26, null, null, 0x7a838f, 0.7],
    'cobalt-steel': ['scarce', 1.25, 0.08, 120, null, 0.26, null, null, 0x3f5f9e, 0.7],
    'star-iron': ['coveted', 1.4, null, null, null, 0.32, null, null, 0x2b2f3a, 0.85],
    orichalcum: ['coveted', 1.4, null, null, null, 0.32, null, null, 0xd9a441, 0.85],
    adamant: ['legacy', 1.6, null, null, null, 0.4, null, null, 0xd8f0ee, 1],
  };
  const NAMES = { aluminum: 'aluminum', copper: 'copper', chain: 'chain mail', 'soft-steel': 'soft steel', bronze: 'bronze', 'tempered-steel': 'tempered steel', titanium: 'titanium', 'tungsten-steel': 'tungsten steel', 'cobalt-steel': 'cobalt steel', 'star-iron': 'star iron', orichalcum: 'orichalcum', adamant: 'adamant' };
  want(Array.isArray(GEAR.MATERIALS) && GEAR.MATERIALS.map((m) => m.id).join() === Object.keys(SPEC).join(), `MATERIALS is not the twelve rows in §5's order: ${GEAR.MATERIALS.map((m) => m.id)}`);
  want(GEAR.SLOTS.join() === 'sword,mace,armor,barding' && GEAR.MACE_OVER_SWORD === 2500, 'SLOTS / MACE_OVER_SWORD');
  for (const [id, [grade, edge, keen, holds, sword, share, armor, barding, color, sheen]] of Object.entries(SPEC)) {
    const m = M(id);
    want(m && m.id === id && m.name === NAMES[id] && m.grade === grade, `${id}: grade or name is not §5's (${JSON.stringify(m)})`);
    if (!m) continue;
    want(m.edge === edge && m.keen === keen && m.holds === holds && m.share === share, `${id}: edge / keen / holds / share are not §5's`);
    want(m.color === color && m.sheen === sheen, `${id}: color ${m.color?.toString(16)} / sheen ${m.sheen} are not the brief's`);
    const sold = GEAR.gradeIndex(grade) <= GEAR.gradeIndex('rare');
    want(GEAR.priceOf('sword', id) === (sold ? sword : null), `${id}: a sword costs ${GEAR.priceOf('sword', id)}, not ${sold ? sword : 'never'}`);
    want(GEAR.priceOf('mace', id) === (sold && sword != null ? sword + 2500 : null), `${id}: a mace costs ${GEAR.priceOf('mace', id)}, not the sword + 2,500`);
    want(GEAR.priceOf('armor', id) === (sold ? armor : null) && GEAR.priceOf('barding', id) === (sold ? barding : null), `${id}: armor / barding prices are not §5's`);
    want(GEAR.pieceExists('sword', id) === (edge != null) && GEAR.pieceExists('armor', id) && GEAR.pieceExists('barding', id), `${id}: which pieces exist`);
  }
  want(new Set(GEAR.MATERIALS.map((m) => m.color)).size === 12, 'two materials share a color');
  // RULINGS R43 gap1-5 / gap1-6 / 6-1, on the colors themselves (play proves it on the drawn pixels): the plain
  // armors are told apart, each pair by lightness (HSL, sRGB 0…255) or by hue (a plainly blue one against a grey),
  // and tungsten is a mid gun-metal — lighter than star iron by more than half the way to soft steel, never near black.
  const rgb = (id) => { const c = M(id).color; return [c >> 16, (c >> 8) & 255, c & 255]; };
  const light = (id) => { const v = rgb(id); return (Math.max(...v) + Math.min(...v)) / 2; };
  const blue = (id) => { const [r, , b] = rgb(id); return b - r >= 40; };
  const PLAIN = ['chain', 'soft-steel', 'tempered-steel', 'titanium'];
  for (const [i, a] of PLAIN.entries()) for (const b of PLAIN.slice(i + 1)) {
    want(Math.abs(light(a) - light(b)) >= 12 || blue(a) !== blue(b), `${a} and ${b} read alike (lightness ${light(a)} / ${light(b)}, neither plainly bluer)`);
  }
  want(light('tungsten-steel') > (light('star-iron') + light('soft-steel')) / 2 && light('tungsten-steel') < light('soft-steel'), `tungsten steel (lightness ${light('tungsten-steel')}) is not a mid gun-metal between star iron and soft steel`);
  want(GEAR.materialById('nope') === null && GEAR.materialById(undefined) === null && GEAR.materialById('bronze') === GEAR.MATERIALS[4], 'materialById');
  want(GEAR.priceOf('helm', 'bronze') === null && GEAR.priceOf('sword', 'nope') === null, 'a price for what is not');
}

// ===== IDENTITY: with no gear, v5's own numbers (===) from state.js's own functions =====
{
  const st = load('Peasant');
  let outfits = 0;
  for (const rank of CONFIG.ranks.map((r) => r.title)) {
    st.rank = rank;
    for (const title of [...Object.keys(CONFIG.paths.armor), null]) {
      if (title) st.training = trainAs(title);
      else delete st.training;
      // v5's armorShare() was `table ? table[armorTier(state.rank)] : 0` — state.js outfitShare() keeps that body,
      // read by his title (no mentor: 0)
      const v5 = CONFIG.paths.armor[S.titlePath()] ? CONFIG.paths.armor[S.titlePath()][P.armorTier(st.rank)] : 0;
      want(S.outfitShare() === v5 && S.armorShare() === v5 && GEAR.armorShareWith(st, v5) === v5, `${rank} ${title}: the share is not v5's own (${S.armorShare()} / ${v5})`);
      outfits++;
    }
  }
  delete st.training;
  st.rank = 'King';
  let forms = 0;
  for (const id of ['stick', ...CONFIG.shop.items.filter((i) => i.category === 'hand').map((i) => i.id)]) {
    if (id !== 'stick' && !st.shop.owned.includes(id)) st.shop.owned.push(id);
    st.chest.wielded = id;
    const w = S.wieldedWeapon();
    want(w.id === id && GEAR.handDamage(st, w) === (w.damage ?? CONFIG.player.attackDamage), `${id} in hand: handDamage ${GEAR.handDamage(st, w)} is not v5's own (applyPurchases' w.damage ?? …)`);
    forms++;
  }
  want(outfits === 30 && forms === 5, `identity asked over ${outfits} title × rank and ${forms} forms`);
  want(JSON.stringify(GEAR.wornGear(st)) === '{}' && GEAR.parryBreakEvery(st) === 0 && GEAR.armorTurnEvery(st) === 0 && !GEAR.hasGear(st), 'a save with no gear wears something, or its counters are not 0');
}

// ===== a dull soft-steel blade is exactly today's blade =====
{
  const st = load('Lord', { shop: { owned: ['sword', 'mace'] }, chest: { wielded: 'sword', loaves: 0 } });
  for (const slot of ['sword', 'mace']) {
    const form = GEAR.formOf(slot);
    const row = GEAR.giveGear(st, slot, 'soft-steel');
    GEAR.setWear(st, slot, { sharp: 0 });
    want(row.sharp === 0 && GEAR.handDamage(st, form) === form.damage, `a dull soft-steel ${slot} deals ${GEAR.handDamage(st, form)}, not today's ${form.damage}`);
    st.chest.wielded = slot;
    want(GEAR.parryBreakEvery(st) === 0, `a dull soft-steel ${slot} breaks a parry in the ring`);
  }
  // and his old blade (a shop form with no row) is that same blade: soft steel at sharp 0, today's number
  const oldBlade = load('Lord', { shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } });
  const v = GEAR.gearRows(oldBlade);
  want(v.length === 1 && v[0].virtual && v[0].id === 'sword' && v[0].mat === 'soft-steel' && v[0].sharp === 0 && v[0].damage === 4 && v[0].worn && !GEAR.hasGear(oldBlade) && JSON.stringify(GEAR.wornGear(oldBlade)) === '{}', `his old sword reads ${JSON.stringify(v)}`);
}

// ===== handDamage and armorShareWith with gear: §5's formulas =====
{
  const st = load('King', { training: trainAs('sword') });
  for (const m of GEAR.MATERIALS) {
    for (const slot of ['sword', 'mace']) {
      if (m.edge == null) continue;
      GEAR.giveGear(st, slot, m.id);
      for (const sharp of [0, 0.25, 0.5, 1]) {
        GEAR.setWear(st, slot, { sharp });
        const form = GEAR.formOf(slot);
        want(near(GEAR.handDamage(st, form), form.damage * m.edge * (1 + sharp * (m.keen ?? 0))), `${m.id} ${slot} at sharp ${sharp}: ${GEAR.handDamage(st, form)}`);
      }
    }
    GEAR.giveGear(st, 'armor', m.id);
    for (const cond of [0.5, 0.74, 1]) {
      GEAR.setWear(st, 'armor', { cond });
      for (const outfit of [0, 0.1, 0.3, 0.6]) want(near(GEAR.armorShareWith(st, outfit), Math.min(0.75, 1 - (1 - outfit) * (1 - m.share * cond))), `${m.id} armor at cond ${cond} over ${outfit}: ${GEAR.armorShareWith(st, outfit)}`);
    }
  }
  st.rank = 'Lord';
  want(S.armorShare() === GEAR.armorShareWith(st, S.outfitShare()) && S.armorShare() > S.outfitShare(), 'state.js armorShare() does not join the worn armor to the outfit');
  want(GEAR.armorShareWith(st, 0.6) === 0.75, 'the cap of 0.75 does not hold (a Lord swordsman in adamant)');
  // wood takes no metal
  for (const id of ['stick', 'cudgel', 'quarterstaff']) {
    const w = id === 'stick' ? CONFIG.chest.stick : CONFIG.shop.items.find((i) => i.id === id);
    want(GEAR.handDamage(st, w) === (w.damage ?? CONFIG.player.attackDamage), `the ${id} took a metal`);
  }
}

// ===== canBuy: its codes, in their order; the rank gates; barding and the horse =====
{
  const st = load('Peasant');
  st.coins = 0;
  delete st.horse;
  const why = (slot, mat) => GEAR.canBuy(st, slot, mat);
  want(why('sword', 'chain').why === 'unknown' && why('helm', 'bronze').why === 'unknown' && why('sword', 'wood').why === 'unknown', 'canBuy: no such piece is not `unknown`');
  // every refusal at once → the first asked
  for (const m of GEAR.MATERIALS.filter((x) => GEAR.gradeIndex(x.grade) > 1)) for (const slot of GEAR.SLOTS) if (GEAR.pieceExists(slot, m.id)) want(why(slot, m.id).why === 'grade', `canBuy ${slot} of ${m.id} (a poor peasant, no horse): ${JSON.stringify(why(slot, m.id))}`);
  want(why('sword', 'bronze').why === 'rank' && why('sword', 'bronze').need === 'Knight' && why('mace', 'aluminum').need === 'Lord', `canBuy: the forms' gates (${JSON.stringify(why('sword', 'bronze'))})`);
  want(why('barding', 'bronze').why === 'horse', 'canBuy: barding with no horse (and no coins) is not `horse`');
  want(why('armor', 'bronze').why === 'coins' && why('armor', 'bronze').have === 0 && why('armor', 'bronze').price === 2000, `canBuy: armor and no coins → ${JSON.stringify(why('armor', 'bronze'))}`);
  // nothing above rare passes, whatever he has
  st.rank = 'King';
  st.coins = 1e9;
  st.horse = { bought: '2026-12-01' };
  let sold = 0;
  for (const m of GEAR.MATERIALS) {
    for (const slot of GEAR.SLOTS) {
      if (!GEAR.pieceExists(slot, m.id)) continue;
      const c = why(slot, m.id);
      const forSale = GEAR.gradeIndex(m.grade) <= 1;
      want(c.ok === forSale && (!forSale || c.price === GEAR.priceOf(slot, m.id)), `canBuy ${slot} of ${m.id} for a rich King: ${JSON.stringify(c)}`);
      if (c.ok) sold++;
    }
  }
  want(sold === 6 * 2 + 7 * 2, `${sold} pieces are for sale, not 26 (6 blade metals × 2 forms, 7 metals × armor and barding)`);
  // the gates at each rank
  for (const [rank, sword, mace] of [['Peasant', false, false], ['Squire', false, false], ['Knight', true, false], ['Lord', true, true], ['King', true, true]]) {
    st.rank = rank;
    want(why('sword', 'soft-steel').ok === sword && why('mace', 'soft-steel').ok === mace && why('armor', 'titanium').ok && why('barding', 'titanium').ok, `the gates for a ${rank}`);
  }
}

// ===== the six mutators of state.js =====
{
  let st = load('Knight', { coins: 20000 });
  const quiet = () => {
    const at = { writes, told: told.length, text: stored(), live: JSON.stringify(st) };
    return () => writes === at.writes && told.length === at.told && stored() === at.text && JSON.stringify(st) === at.live;
  };
  // refusals change nothing
  for (const [what, call] of [
    ['a mace for a Knight', () => S.buyGear('mace', 'bronze')],
    ['scarce armor', () => S.buyGear('armor', 'cobalt-steel')],
    ['barding with no horse', () => S.buyGear('barding', 'copper')],
    ['a chain-mail sword', () => S.buyGear('sword', 'chain')],
    ['wearing a row he has not', () => S.wearGear('g99')],
    ['putting by what is not worn', () => S.putByGear('armor')],
    ['honing no blade', () => S.sharpen('sword')],
    ['mending no armor', () => S.mend('armor')],
    ['re-forging nothing', () => S.reforge('g1', 'bronze')],
  ]) {
    const same = quiet();
    const r = call();
    want(r && r.ok === false && typeof r.why === 'string' && same(), `${what}: ${JSON.stringify(r)} — or the save changed`);
  }
  // a sword bought: coins, the form, the hand, the row, the line, one 'gear'
  st.chest.wielded = 'stick';
  st.chest.hungUp = true;
  const coins0 = st.coins;
  const h0 = st.history.length;
  const w0 = writes;
  const t0 = told.length;
  const r = S.buyGear('sword', 'bronze');
  want(r.ok && r.price === 4000 && st.coins === coins0 - 4000 && st.shop.owned.includes('sword') && st.chest.wielded === 'sword' && !st.chest.hungUp, `buying a bronze sword: ${JSON.stringify(r)}; coins ${st.coins}; ${JSON.stringify(st.chest)}`);
  want(r.row && st.gear.worn.sword === r.row.id && r.row.mat === 'bronze' && r.row.sharp === 1 && S.wieldedWeapon().id === 'sword', `the bronze sword's row: ${JSON.stringify(st.gear)}`);
  want(st.history.length === h0 + 1 && st.history.at(-1).type === 'purchase' && st.history.at(-1).questText === `Bought a rare sword from the smith in ${CONFIG.realm.city}`, `the purchase's line: ${JSON.stringify(st.history.at(-1))}`);
  want(told.slice(t0).filter((x) => x === 'gear').length === 1 && told.at(-1) === 'gear' && writes > w0 && stored() === JSON.stringify(st), `buying told ${told.slice(t0)} and wrote ${writes - w0}`);
  // not enough coins: the price is in the answer
  st.coins = 10;
  const poor = quiet();
  const p = S.buyGear('armor', 'titanium');
  want(p.why === 'coins' && p.have === 10 && p.price === 3200 && poor(), `a poor man's armor: ${JSON.stringify(p)}`);
  st.coins = 20000;
  // armor, then a second sword; wear / put by
  const a = S.buyGear('armor', 'chain');
  const c = S.buyGear('sword', 'copper');
  want(a.ok && c.ok && st.gear.worn.armor === a.row.id && st.gear.worn.sword === c.row.id, 'buying armor, then a copper sword: not worn');
  let t = told.length;
  want(S.wearGear(r.row.id).ok && st.gear.worn.sword === r.row.id && told.slice(t).join() === 'gear', 'wearGear: the bronze sword is not worn again, or not told');
  t = told.length;
  want(S.putByGear('armor').ok && !('armor' in st.gear.worn) && S.armorShare() === S.outfitShare() && told.slice(t).join() === 'gear', 'putByGear: the armor is still worn');
  want(S.wearGear(a.row.id).ok && st.gear.worn.armor === a.row.id, 'wearGear: the chain mail is not worn again');
  // re-forge: max(new − old, 20% of new), back new; the same metal refused
  for (const [from, to] of [['soft-steel', 'bronze'], ['titanium', 'aluminum'], ['copper', 'tempered-steel']]) {
    const n = GEAR.priceOf('sword', to);
    const o = GEAR.priceOf('sword', from);
    want(GEAR.reforgePrice('sword', from, to) === Math.max(n - o, Math.round(n * 0.2)) && GEAR.reforgePrice('mace', from, to) === Math.max(n + 2500 - (o + 2500), Math.round((n + 2500) * 0.2)), `reforgePrice ${from} → ${to}`);
  }
  want(GEAR.reforgePrice('sword', 'bronze', 'cobalt-steel') === null && GEAR.reforgePrice('armor', 'adamant', 'bronze') === 2000, 'reforgePrice: into a metal never sold, or out of one with no price');
  GEAR.setWear(st, 'sword', { sharp: 0.2 });
  const coinsR = st.coins;
  t = told.length;
  const rf = S.reforge(c.row.id, 'titanium');
  want(rf.ok && rf.price === Math.max(6000 - 1900, 1200) && st.coins === coinsR - rf.price && rf.row.mat === 'titanium' && rf.row.sharp === 1 && rf.row.id === c.row.id && told.slice(t).at(-1) === 'gear' && st.history.at(-1).questText === `Had a sword re-forged by the smith in ${CONFIG.realm.city}`, `re-forging copper to titanium: ${JSON.stringify(rf)}`);
  want(S.reforge(c.row.id, 'titanium').why === 'same' && S.reforge(c.row.id, 'star-iron').why === 'grade' && S.reforge(c.row.id, 'chain').why === 'unknown', 're-forge refusals');
  // sharpen: 15 coins, sharp to 1; refused while keen
  const worn = GEAR.wornRow(st, 'sword');
  GEAR.setWear(st, 'sword', { sharp: 0.3 });
  const coinsS = st.coins;
  t = told.length;
  const sh = S.sharpen('sword');
  want(sh.ok && sh.price === 15 && GEAR.sharpenPrice() === 15 && st.coins === coinsS - 15 && worn.sharp === 1 && told.slice(t).at(-1) === 'gear', `sharpen: ${JSON.stringify(sh)}`);
  const keen = quiet();
  want(S.sharpen('sword').why === 'keen' && keen(), 'sharpening a keen blade is not refused, or it changed the save');
  // mend: 1 coin a 0.01, cond to 1
  GEAR.setWear(st, 'armor', { cond: 0.62 });
  const coinsM = st.coins;
  const md = S.mend('armor');
  want(md.ok && md.price === 38 && GEAR.mendPrice(0.62) === 38 && GEAR.mendPrice(0.5) === 50 && GEAR.mendPrice(0.555) === 45 && st.coins === coinsM - 38 && GEAR.wornRow(st, 'armor').cond === 1, `mend: ${JSON.stringify(md)}`);
  want(S.mend('armor').why === 'whole' && S.mend('sword').why === 'unknown', 'mending sound armor, or a sword');
  // his old blade (a shop form): honed, its row is written (soft steel); re-forged likewise
  st = load('Lord', { coins: 9000, shop: { owned: ['sword', 'mace'] }, chest: { wielded: 'mace', loaves: 0 } });
  const hm = S.sharpen('mace');
  want(hm.ok && st.gear.items.length === 1 && hm.row.slot === 'mace' && hm.row.mat === 'soft-steel' && hm.row.sharp === 1 && st.gear.worn.mace === hm.row.id && st.coins === 9000 - 15, `honing his old mace: ${JSON.stringify(hm)} ${JSON.stringify(st.gear)}`);
  const rs = S.reforge('sword', 'bronze');
  want(rs.ok && rs.price === 1500 && rs.row.mat === 'bronze' && st.gear.worn.sword === rs.row.id && st.chest.wielded === 'mace', `re-forging his old sword: ${JSON.stringify(rs)}`);
  // barding needs a horse; once he has one it is sold
  st.horse = { bought: '2026-12-01' };
  const bd = S.buyGear('barding', 'bronze');
  want(bd.ok && st.gear.worn.barding === bd.row.id && st.history.at(-1).questText === `Bought rare horse armor from the smith in ${CONFIG.realm.city}` && S.mend('barding').why === 'whole', `barding with a horse: ${JSON.stringify(bd)}`);
  // nothing anywhere sells a piece back
  want(!Object.keys(S).some((k) => /sell/i.test(k)) && !Object.keys(GEAR).some((k) => /sell/i.test(k)), 'something exported sells gear');
}

// ===== canSharpen / canMend: what the smith's panel asks before the act is what sharpen / mend answer =====
// (the independent check, 2026-12-07: the panel must refuse at E with the reason before the grindstone's 3 seconds,
// and may write no rule of its own; these two are the mutators' own rule, asked without changing anything)
{
  const cases = [];
  for (const owned of [[], ['sword'], ['sword', 'mace']]) {
    for (const mat of [null, 'soft-steel', 'copper', 'adamant']) {
      for (const sharp of [0, 0.5, 1]) {
        for (const coins of [0, 14, 15, 60]) {
          for (const cond of [null, 0.5, 0.995, 1]) cases.push({ owned, mat, sharp, coins, cond });
        }
      }
    }
  }
  let asked = 0;
  for (const c of cases) {
    for (const slot of ['sword', 'mace', 'armor', 'barding', 'helm']) {
      const st = load('Lord', { coins: c.coins, horse: { bought: 'x' }, shop: { owned: [...c.owned] }, chest: { wielded: c.owned[0] ?? 'stick', loaves: 0 } });
      if (c.mat && c.owned.includes('sword')) {
        GEAR.giveGear(st, 'sword', c.mat);
        GEAR.setWear(st, 'sword', { sharp: c.sharp });
      }
      if (c.cond != null) {
        GEAR.giveGear(st, 'armor', 'bronze');
        GEAR.giveGear(st, 'barding', 'bronze');
        GEAR.setWear(st, 'armor', { cond: c.cond });
      }
      st.coins = c.coins;
      for (const [can, act] of [[GEAR.canSharpen, S.sharpen], [GEAR.canMend, S.mend]]) {
        const before = JSON.stringify(st);
        const asks = can(st, slot);
        const same = JSON.stringify(st) === before;
        const did = act(slot);
        const agree = asks.ok === did.ok && asks.why === did.why && asks.price === did.price && asks.have === did.have;
        want(same && agree, `${can.name}(${slot}) over ${JSON.stringify(c)}: asked ${JSON.stringify(asks)}, done ${JSON.stringify({ ...did, row: undefined })}${same ? '' : ' — and asking changed the save'}`);
        asked++;
      }
    }
  }
  want(asked === cases.length * 10, `canSharpen / canMend asked ${asked} times`);
}

// ===== HIS OLD BLADE is one blade, used once (the review's economy-1, RULINGS R43) =====
// A form he owns with no row of its slot is his old soft-steel blade (a virtual row). The first thing written in
// that slot keeps it as a REAL row (or, a smith service on it, makes it that row); from then on no virtual row, and
// a blade is never put by — so soft steel never comes back to be re-forged or honed into a second row.
{
  const virtualOf = (st, slot) => GEAR.gearRows(st).filter((r) => r.slot === slot && r.virtual).length;
  const why = (r) => (r && r.ok === false ? r.why : r?.ok);
  for (const [slot, rank] of [['sword', 'Knight'], ['mace', 'Lord']]) {
    // (a) bought with no form, then put by: refused, the save untouched, and no soft steel appears
    let st = load(rank, { coins: 20000 });
    const al = S.buyGear(slot, 'aluminum');
    const text = stored();
    const w0 = writes;
    const pb = S.putByGear(slot);
    want(al.ok && why(pb) === 'blade' && stored() === text && writes === w0 && st.gear.worn[slot] === al.row.id, `${slot}: an aluminum one bought, then put by: ${JSON.stringify(pb)}, worn ${JSON.stringify(st.gear?.worn)}`);
    want(virtualOf(st, slot) === 0 && !(fn(GEAR.oldBlade) && GEAR.oldBlade(st, slot)) && S.reforge(slot, 'bronze').ok === false && S.sharpen(slot).ok !== true, `${slot}: bought, then put by, a soft-steel blade of the form came back (${JSON.stringify(GEAR.gearRows(st).map((r) => r.id + ':' + r.mat))})`);
    // (b) two re-forges from one old blade need two blades: the first makes it the new metal; then nothing is left
    st = load(rank, { coins: 20000, shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    const r1 = S.reforge(slot, 'bronze');
    S.putByGear(slot);
    const c1 = st.coins;
    const r2 = S.reforge(slot, 'titanium');
    want(r1.ok && r2.ok === false && st.coins === c1 && st.gear.items.length === 1 && st.gear.items[0].mat === 'bronze' && st.gear.worn[slot] === st.gear.items[0].id && virtualOf(st, slot) === 0, `${slot}: two re-forges of one old blade: ${JSON.stringify(r1.ok)} then ${JSON.stringify(r2)} → ${JSON.stringify(st.gear)}`);
    // (c) three sharpens (each with a put by between, the old way round) write one row, at most
    st = load(rank, { coins: 20000, shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    for (let i = 0; i < 3; i++) {
      S.sharpen(slot);
      GEAR.setWear(st, slot, { sharp: 0.2 });
      S.putByGear(slot);
    }
    want(st.gear.items.length === 1 && st.gear.items[0].mat === 'soft-steel' && st.gear.worn[slot] === st.gear.items[0].id && virtualOf(st, slot) === 0, `${slot}: three sharpens of his old blade wrote ${JSON.stringify(st.gear.items)}`);
    // (d) another bought over the old blade: the old one is KEPT as a row of his (soft steel, dull, not worn), the
    // new one worn; no virtual row; wearing the old one again wears exactly today's blade
    st = load(rank, { coins: 20000, shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    const bz = S.buyGear(slot, 'bronze');
    const old = st.gear?.items?.find((r) => r.mat === 'soft-steel');
    want(bz.ok && old && old.sharp === 0 && st.gear.items.length === 2 && st.gear.worn[slot] === bz.row.id && virtualOf(st, slot) === 0, `${slot}: bronze bought over his old blade: ${JSON.stringify(st.gear)}`);
    const wo = old ? S.wearGear(old.id) : null;
    want(wo?.ok && st.gear.worn[slot] === old.id && GEAR.handDamage(st, GEAR.formOf(slot)) === GEAR.formOf(slot).damage, `${slot}: his old blade, kept, worn again: ${JSON.stringify(wo)}`);
    // (e) given (the test world) or won over the old blade: kept likewise
    st = load(rank, { shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    GEAR.giveGear(st, slot, 'copper');
    want(st.gear.items.length === 2 && st.gear.items[0].mat === 'soft-steel' && st.gear.items[0].sharp === 0 && st.gear.worn[slot] === st.gear.items[1].id, `${slot}: copper given over his old blade: ${JSON.stringify(st.gear)}`);
  }
  {
    const st = load('Lord', { shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 }, arc: { bandits: { taken: 'x', done: 'y', how: 'arms' } } });
    want(st.gear.items.length === 2 && st.gear.items[0].mat === 'soft-steel' && st.gear.items[0].sharp === 0 && st.gear.items[1].won === 'bandits' && st.gear.worn.sword === st.gear.items[1].id, `the bandits' blade won over his old sword: ${JSON.stringify(st.gear)}`);
  }
  // (f) an older save, its blade put by (as blades once were) and the form owned: loads wearing its newest blade,
  // never the soft steel back; its armor put by stays put by
  {
    const st = load('Lord', { coins: 5, shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 }, gear: { items: [{ id: 'g1', slot: 'sword', mat: 'copper', sharp: 0.5 }, { id: 'g2', slot: 'sword', mat: 'bronze', sharp: 1 }, { id: 'g3', slot: 'armor', mat: 'chain' }], worn: {} } });
    want(st.gear.worn.sword === 'g2' && !('armor' in st.gear.worn) && virtualOf(st, 'sword') === 0 && GEAR.wornGear(st).sword === 'bronze', `an old save with its blade put by loads wearing ${JSON.stringify(st.gear.worn)} (${JSON.stringify(GEAR.gearRows(st).map((r) => r.id))})`);
    const loose = load('Lord', { shop: { owned: [] }, chest: { wielded: 'stick', loaves: 0 }, gear: { items: [{ id: 'g1', slot: 'mace', mat: 'copper', sharp: 1 }], worn: {} } });
    want(!('mace' in loose.gear.worn), `a mace row with no mace form was worn at load: ${JSON.stringify(loose.gear)}`);
  }
}

// ===== wornGear, giveGear, setWear =====
{
  const st = load('Peasant');
  const w0 = writes;
  const t0 = told.length;
  want(GEAR.giveGear(st, 'sword', 'chain') === null && GEAR.giveGear(st, 'helm', 'bronze') === null && GEAR.giveGear(st, 'armor', 'nope') === null && !('gear' in st), 'giveGear gave what does not exist');
  const s = GEAR.giveGear(st, 'sword', 'adamant');
  want(s && s.mat === 'adamant' && st.gear.worn.sword === s.id && st.shop.owned.includes('sword') && st.chest.wielded === 'sword' && st.coins === 0, `giveGear: a legacy sword, free, worn, in hand (${JSON.stringify(st.chest)})`);
  const b = GEAR.giveGear(st, 'barding', 'orichalcum');
  const a = GEAR.giveGear(st, 'armor', 'tungsten-steel');
  want(JSON.stringify(GEAR.wornGear(st)) === JSON.stringify({ sword: 'adamant', armor: 'tungsten-steel', barding: 'orichalcum' }) && b && a, `wornGear: ${JSON.stringify(GEAR.wornGear(st))}`);
  want(GEAR.setWear(st, 'mace', { sharp: 0 }) === null && GEAR.setWear(st, 'armor', { cond: 0.1 }) === a && a.cond === 0.5 && GEAR.setWear(st, 'armor', { cond: 7 }).cond === 1, 'setWear: null with nothing worn; cond held to 0.5…1');
  const cu = GEAR.giveGear(st, 'sword', 'copper');
  want(GEAR.setWear(st, 'sword', { sharp: -3 }) === cu && cu.sharp === 0 && GEAR.setWear(st, 'sword', { sharp: 9, cond: 0.6 }).sharp === 1 && !('cond' in cu), 'setWear: sharp held to 0…1, and a number the slot has not let be');
  want(writes === w0 && told.length === t0, `giveGear / setWear saved (${writes - w0}) or told (${told.slice(t0)})`);
  want(st.history.length === blank.history.length, 'giveGear wrote a history line');
}

// ===== WEAR: a blade's edge, armor's repair; the live save at once, the save and 'gear' at most once a second =====
{
  for (const m of GEAR.MATERIALS.filter((x) => x.edge != null)) {
    const st = load('Lord', { coins: 0 });
    GEAR.giveGear(st, 'sword', m.id);
    const row = GEAR.wornRow(st, 'sword');
    let fault = '';
    const steps = m.holds ?? 50;
    for (let i = 1; i <= steps + 3; i++) {
      GEAR.blowLanded({ kind: 'foe' });
      const want_ = m.holds ? Math.max(0, 1 - i / m.holds) : 1;
      if (!near(row.sharp, want_, 1e-9)) fault ||= `blow ${i}: sharp ${row.sharp}, not ${want_}`;
    }
    want(!fault && (m.holds ? row.sharp === 0 : row.sharp === 1), `${m.id}: the edge does not fall 1/${m.holds} a blow to exactly 0 (${fault || row.sharp})`);
  }
  // only the blade IN HIS HAND; the target is not looked at; wood, empty hands: nothing. With a wizard's spellcaster
  // in hand the blade he wields is not HELD (heldSlot null: no tint, no ring counter), but a call — which only a
  // swordsman's cut makes then, borrowing his weapon (arts.js) — wears it once
  {
    const st = load('Lord', { shop: { owned: ['sword', 'mace', 'cudgel'] } });
    const sw = GEAR.giveGear(st, 'sword', 'bronze');
    const mc = GEAR.giveGear(st, 'mace', 'bronze'); // (now in hand)
    GEAR.blowLanded({ kind: 'spar' });
    want(sw.sharp === 1 && near(mc.sharp, 1 - 1 / 45), 'the blow wore a blade not in his hand');
    GEAR.blowLanded({ kind: 'pell', hostile: false });
    want(near(mc.sharp, 1 - 2 / 45), 'blowLanded looked at its target (FIGHT calls it for hostile targets only: every call wears)');
    const was = JSON.stringify(st.gear);
    st.chest.hungUp = true;
    GEAR.blowLanded({ kind: 'rat' });
    delete st.chest.hungUp;
    st.chest.wielded = 'cudgel';
    GEAR.blowLanded({ kind: 'rat' });
    want(JSON.stringify(st.gear) === was, 'a blow wore a blade on the rack, or with wood in hand');
    st.chest.wielded = 'sword';
    st.training = { ...trainAs('wizard'), learned: { firebolt: '2026-12-01', whirl: '2026-12-01' }, keys: ['firebolt', 'whirl', null, null, null, null], focus: 'wand' };
    want(GEAR.heldSlot(st) === null, `with the wand in hand the sword counts as held (${GEAR.heldSlot(st)})`);
    GEAR.blowLanded({ kind: 'rat' });
    want(near(sw.sharp, 1 - 1 / 45) && near(mc.sharp, 1 - 2 / 45), `a cut with the wand in hand (his sword borrowed) did not wear the sword once, and only it (sword ${sw.sharp}, mace ${mc.sharp})`);
    delete st.training.focus;
    want(GEAR.heldSlot(st) === 'sword', `with the wand put away the sword is not held (${GEAR.heldSlot(st)})`);
  }
  // armor: 0.02 a blow taken, to 0.5 and no lower; nothing worn, nothing changed
  {
    const st = load('Lord');
    const w0 = writes;
    for (let i = 0; i < 9; i++) GEAR.blowTaken();
    want(!('gear' in st) && writes === w0, 'a blow taken with no armor changed or wrote the save');
    const a = GEAR.giveGear(st, 'armor', 'soft-steel');
    let fault = '';
    for (let i = 1; i <= 30; i++) {
      GEAR.blowTaken();
      const c = Math.max(0.5, Math.round((1 - 0.02 * i) * 1e6) / 1e6);
      if (a.cond !== c) fault ||= `blow ${i}: cond ${a.cond}, not ${c}`;
    }
    want(!fault && a.cond === 0.5, `armor's repair does not fall 0.02 a blow to 0.5 (${fault})`);
  }
  // THE WEAR TOLD (the review's gap2-3, RULINGS R43): one plain line the first time a blade's edge falls below half
  // and armor's repair below 80%, naming the smith in the city; not again until the smith's hand makes it good
  {
    const notices = () => (fn(GEAR.wearNotices) ? GEAR.wearNotices() : []);
    const city = CONFIG.realm.city;
    notices();
    const st = load('Lord', { coins: 500 });
    const blade = GEAR.giveGear(st, 'sword', 'titanium'); // (holds 150: below half at blow 76)
    const heard = [];
    for (let i = 1; i <= 160; i++) {
      GEAR.blowLanded({ kind: 'foe' });
      const n = notices();
      if (n.length) heard.push([i, ...n]);
    }
    const dull = `Your titanium sword is growing dull. The smith in ${city} can hone it.`;
    want(heard.length === 1 && heard[0][0] === 76 && heard[0].length === 2 && heard[0][1] === dull && checkLine(dull).length === 0, `a titanium blade worn to nothing was told ${JSON.stringify(heard)} (want once, at blow 76: “${dull}”)`);
    // honed: told once again as it next falls below half; a blow while already dull tells nothing
    advance(5000);
    S.sharpen('sword');
    GEAR.setWear(st, 'sword', { sharp: 0.3 });
    for (let i = 0; i < 5; i++) GEAR.blowLanded({ kind: 'foe' });
    const quiet = notices();
    GEAR.setWear(st, 'sword', { sharp: 1 });
    let again = 0;
    for (let i = 0; i < 160; i++) {
      GEAR.blowLanded({ kind: 'foe' });
      again += notices().filter((l) => l === dull).length;
    }
    want(quiet.length === 0 && again === 1 && blade.sharp === 0, `honed and worn down again: told ${again} times (and ${JSON.stringify(quiet)} while already dull)`);
    // armor: below 80% on the 11th blow (0.78), once; mended, once more
    const arm = GEAR.giveGear(st, 'armor', 'aluminum');
    const dent = `Your aluminum armor is dented. The smith in ${city} can mend it.`;
    const said = [];
    for (let i = 1; i <= 30; i++) {
      GEAR.blowTaken();
      for (const l of notices()) said.push([i, l]);
    }
    want(said.length === 1 && said[0][0] === 11 && said[0][1] === dent && checkLine(dent).length === 0 && arm.cond === 0.5, `aluminum armor beaten to its floor was told ${JSON.stringify(said)} (want once, at blow 11: “${dent}”)`);
    S.mend('armor');
    let mended = 0;
    for (let i = 0; i < 30; i++) {
      GEAR.blowTaken();
      mended += notices().filter((l) => l === dent).length;
    }
    want(mended === 1, `mended and beaten again: told ${mended} times`);
    // a blade that keeps its edge, armor never worn: never told; and no line names a piece with "a" before a vowel
    const st2 = load('Lord');
    GEAR.giveGear(st2, 'sword', 'adamant');
    for (let i = 0; i < 200; i++) GEAR.blowLanded({ kind: 'foe' });
    want(notices().length === 0, 'an adamant blade (it keeps its edge) was told dull');
    advance(5000);
  }
  // the live save at once; written and told at most once a second (the bench's clock)
  {
    const st = load('Lord');
    GEAR.giveGear(st, 'sword', 'titanium');
    GEAR.giveGear(st, 'armor', 'bronze');
    S.commitMartia('gear');
    advance(5000);
    const blade = GEAR.wornRow(st, 'sword');
    const armor = GEAR.wornRow(st, 'armor');
    const w0 = writes;
    const t0 = told.length;
    const gears = () => told.slice(t0).filter((x) => x === 'gear').length;
    // a burst: 60 blows each way in half a second
    let live = true;
    for (let i = 0; i < 60; i++) {
      const s0 = blade.sharp;
      const c0 = armor.cond;
      GEAR.blowLanded({ kind: 'foe' });
      GEAR.blowTaken();
      live &&= blade.sharp < s0 && (armor.cond < c0 || armor.cond === 0.5);
      advance(8);
    }
    want(live, 'a blow did not change the live save at once');
    want(writes - w0 === 1 && gears() === 1, `a burst of half a second wrote ${writes - w0} times and told 'gear' ${gears()} times (one at once, the rest waiting)`);
    want(JSON.parse(stored()).gear.items.find((r) => r.id === blade.id).sharp > blade.sharp, 'the waiting wear is already written');
    advance(600);
    want(writes - w0 === 2 && gears() === 2 && JSON.parse(stored()).gear.items.find((r) => r.id === blade.id).sharp === blade.sharp, `the waiting wear was not written as its second came (${writes - w0} writes, ${gears()} told)`);
    advance(3000);
    want(writes - w0 === 2 && gears() === 2, 'the wear hooks wrote with nothing waiting');
    // steady blows, four a second for six seconds: no two writes within a second
    const at = [];
    const keep = writes;
    const count = told.length;
    const tick = S.onChange((r) => r === 'gear' && at.push(clockMs));
    for (let i = 0; i < 24; i++) {
      GEAR.blowTaken();
      GEAR.blowLanded({ kind: 'rat' });
      advance(250);
    }
    advance(2000);
    const gaps = at.slice(1).map((x, i) => x - at[i]);
    want(at.length >= 5 && at.length <= 7 && gaps.every((g) => g >= 1000) && writes - keep === at.length, `steady wear wrote ${writes - keep} times, told at ${at.map((x) => x - at[0]).join(', ')}`);
    void tick;
    void count;
    // a timer the host runs LATE (a busy frame): a write made at once meanwhile is not followed by another within
    // its second, and the last wear is still written (the independent check, 2026-12-07)
    GEAR.setWear(st, 'armor', { cond: 1 });
    advance(5000);
    const stamps = [];
    S.onChange((r) => r === 'gear' && stamps.push(clockMs));
    GEAR.blowTaken(); // written at once
    clockMs += 500;
    GEAR.blowTaken(); // waits: its timer is due 500 ms on
    clockMs += 600; // …and the host has not run it yet
    GEAR.blowTaken(); // a second since the write: written at once
    clockMs += 100;
    GEAR.blowTaken(); // waits
    timers.sort((x, y) => x.at - y.at);
    timers.shift().f(); // the late timer runs now, 0.1 s after a write
    advance(3000);
    const lateGaps = stamps.slice(1).map((x, i) => x - stamps[i]);
    want(stamps.length === 3 && lateGaps.every((g) => g >= 1000) && JSON.parse(stored()).gear.items.find((r) => r.id === armor.id).cond === armor.cond, `a late timer: 'gear' told at ${stamps.map((x) => x - stamps[0]).join(', ')} ms`);
  }
}

// ===== the ring's counters, over every metal and sharpness =====
{
  const st = load('Lord');
  for (const m of GEAR.MATERIALS.filter((x) => x.edge != null)) {
    for (const slot of ['sword', 'mace']) {
      GEAR.giveGear(st, slot, m.id);
      for (let k = 0; k <= 20; k++) {
        const sharp = k / 20;
        GEAR.setWear(st, slot, { sharp });
        const s = m.edge - 1 + sharp * (m.keen ?? 0);
        const n = s <= 1e-9 ? 0 : Math.min(20, Math.max(4, Math.round(1 / s)));
        want(GEAR.parryBreakEvery(st) === n, `${m.id} ${slot} at sharp ${sharp}: N = ${GEAR.parryBreakEvery(st)}, not ${n}`);
      }
    }
  }
  st.chest.wielded = 'sword';
  GEAR.giveGear(st, 'sword', 'aluminum');
  want(GEAR.parryBreakEvery(st) === 0, 'an aluminum blade breaks a parry');
  GEAR.giveGear(st, 'sword', 'bronze');
  st.chest.wielded = 'stick';
  const wood = GEAR.parryBreakEvery(st);
  st.chest.wielded = 'sword';
  st.chest.hungUp = true;
  const rack = GEAR.parryBreakEvery(st);
  delete st.chest.hungUp;
  want(wood === 0 && rack === 0 && GEAR.parryBreakEvery(st) === 5, `N for wood ${wood}, empty hands ${rack}, bronze ${GEAR.parryBreakEvery(st)}`);
  const none = load('Lord', { shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } });
  want(GEAR.parryBreakEvery(none) === 0 && GEAR.armorTurnEvery(none) === 0, 'a form with no row, or no armor, has a counter');
  let unclamped = false;
  for (const m of GEAR.MATERIALS) {
    GEAR.giveGear(st, 'armor', m.id);
    for (let k = 0; k <= 10; k++) {
      const cond = 0.5 + k / 20;
      GEAR.setWear(st, 'armor', { cond });
      const n = Math.round(1 / (m.share * cond));
      if (n < 4 || n > 20) unclamped = true;
      want(GEAR.armorTurnEvery(st) === n, `${m.id} armor at cond ${cond}: M = ${GEAR.armorTurnEvery(st)}, not ${n}`);
    }
  }
  want(unclamped, 'M was never asked outside 4…20 (it is not held there)');
}

// ===== won pieces: given once, worn by grade, a sword's form and not the hand; at the end of the work; at load =====
{
  let st = load('Lord', { shop: { owned: [] }, chest: { wielded: 'stick', loaves: 0 } });
  want(GEAR.grantWon(st, 'wolves') === null && GEAR.grantWon(st, 'nope') === null && !('gear' in st), 'grantWon gave for what wins nothing');
  const h0 = st.history.length;
  const sword = GEAR.grantWon(st, 'bandits');
  want(sword && sword.won === 'bandits' && sword.mat === 'tungsten-steel' && st.gear.worn.sword === sword.id && st.shop.owned.includes('sword') && st.chest.wielded === 'stick', `a won sword: ${JSON.stringify(sword)}; owned ${st.shop.owned}; in hand ${st.chest.wielded}`);
  want(st.history.length === h0 + 1 && st.history.at(-1).type === 'chapter' && st.history.at(-1).questText === GEAR.WON.bandits.line && !GEAR.MATERIALS.some((m) => st.history.at(-1).questText.includes(m.name)), `the won sword's line: ${JSON.stringify(st.history.at(-1))}`);
  want(GEAR.grantWon(st, 'bandits') === null && st.gear.items.length === 1 && st.history.length === h0 + 1, 'grantWon asked twice gave twice');
  // worn when the slot holds a lower grade; not over a higher one
  GEAR.giveGear(st, 'armor', 'titanium');
  const ladder = GEAR.grantWon(st, 'ladder');
  want(ladder.mat === 'cobalt-steel' && st.gear.worn.armor === ladder.id, 'the ladder\'s armor is not worn over rare armor');
  GEAR.giveGear(st, 'barding', 'adamant');
  const top = st.gear.worn.barding;
  const boar = GEAR.grantWon(st, 'boar');
  want(boar.mat === 'tungsten-steel' && boar.slot === 'barding' && st.gear.worn.barding === top, 'the boar\'s barding was worn over legacy barding');
  // never re-forged, never bought
  st.coins = 1e6;
  want(S.reforge(boar.id, 'bronze').why === 'won' && S.reforge(sword.id, 'titanium').why === 'won' && GEAR.canBuy(st, 'sword', 'tungsten-steel').why === 'grade' && GEAR.gearRows(st).filter((r) => r.won).every((r) => r.reforge === false), 'a won piece can be re-forged or bought');
  // owedWon reads the three
  st = load('Lord', { arc: { boar: { taken: 'x', done: '2026-12-01', how: 'arms' } }, martia: { club: { beaten: true } } });
  want(GEAR.owedWon(st).length === 0 && st.gear.items.length === 2 && st.gear.items.map((r) => r.won).sort().join() === 'boar,ladder', `at load, owed pieces given: ${JSON.stringify(st.gear)}`);
  // ...and told, once, in the load's own words (RULINGS R32): one line a piece, none on the next load
  {
    const told1 = (() => {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ ...structuredClone(blank), rank: 'Lord', stats: statsOf(LEVELS.Lord), arc: { boar: { taken: 'x', done: '2026-12-01', how: 'arms' } }, martia: { club: { beaten: true } } }));
      return S.loadState().messages.map((m) => m.text);
    })();
    const told2 = S.loadState().messages.map((m) => m.text);
    const lines = told1.filter((t) => /^You won /.test(t));
    want(lines.length === 2 && lines.includes('You won tungsten steel horse armor.') && lines.includes('You won cobalt steel armor.') && lines.every((l) => checkLine(l).length === 0) && !told2.some((t) => /^You won /.test(t)), `the load's won-piece lines: first ${JSON.stringify(lines)}, again ${JSON.stringify(told2)}`);
  }
  want(GEAR.owedWon({ arc: { bandits: { done: 'x' } }, martia: { club: { beaten: 'yes' } } }).join() === 'bandits', 'owedWon: the club\'s beaten is not read as exactly true');
  // finishTask: the boar and the bandits give their pieces and tell 'gear'; the wolves give none
  st = load('Lord', { arc: { wolves: { taken: 'x' }, boar: { taken: 'x' }, bandits: { taken: 'x' } } });
  for (const id of ['wolves', 'boar', 'bandits']) {
    const t0 = told.length;
    const n0 = st.gear?.items?.length ?? 0;
    const res = S.finishTask(id, 'arms', `told ${id}`);
    const given = (st.gear?.items?.length ?? 0) - n0;
    want(res && given === (id === 'wolves' ? 0 : 1) && told.slice(t0).includes('gear') === (id !== 'wolves'), `finishTask(${id}): ${given} given, told ${told.slice(t0)}`);
    if (id !== 'wolves') want(st.history.at(-2).questText === `told ${id}` && st.history.at(-1).questText === GEAR.WON[id].line, `finishTask(${id}): the lines ${JSON.stringify(st.history.slice(-2))}`);
  }
  want(S.finishTask('boar', 'arms', 'again') === null && st.gear?.items?.length === 2, 'the boar finished twice gave twice');
}

// ===== saves =====
{
  // a save with no gear and no won work: loads, steps and writes as it did (nothing of gear added, read or written)
  for (const [what, fields] of [
    ['a peasant', {}],
    ['a Knight swordsman with his old blade', { shop: { owned: ['cudgel', 'sword'] }, chest: { wielded: 'sword', loaves: 2 }, training: trainAs('sword'), arc: { wolves: { taken: 'x', done: '2026-12-01', how: 'wits' }, boar: { taken: 'x' } } }],
    ['a Lord wizard with a staff', { training: { ...trainAs('wizard'), learned: { firebolt: '2026-12-01' }, keys: ['firebolt', null, null, null, null, null], focus: 'staff' }, shop: { owned: ['mace'] }, chest: { wielded: 'mace', loaves: 0 }, martia: { club: { member: true } } }],
  ]) {
    const st = load(what === 'a peasant' ? 'Peasant' : what.includes('Knight') ? 'Knight' : 'Lord', fields);
    const first = stored();
    const w0 = writes;
    const t0 = told.length;
    for (let i = 0; i < 40; i++) {
      GEAR.blowLanded({ kind: 'foe' });
      GEAR.blowTaken();
      S.armorShare();
      GEAR.handDamage(st, S.wieldedWeapon());
      advance(100);
    }
    want(writes === w0 && told.length === t0 && stored() === first && !('gear' in st) && !first.includes('"gear"'), `${what}: stepping and fighting wrote ${writes - w0} times or told ${told.slice(t0)}`);
    // loaded again: what was written is what is read, and written again the same (but the hour he played)
    localStorage.setItem(SAVE_KEY, first);
    S.loadState();
    want(without(stored(), 'lastPlayedAt') === without(first, 'lastPlayedAt'), `${what}: loaded twice, it is written differently`);
  }
  // a save that finished the boar's or the bandits' work (or beat the ladder) is given the piece ONCE, and nothing else changes
  for (const [which, fields] of [
    ['boar', { arc: { boar: { taken: '2026-11-01', done: '2026-11-02', how: 'wits' } } }],
    ['bandits', { arc: { bandits: { taken: '2026-11-01', done: '2026-11-02', how: 'arms' } }, shop: { owned: ['cudgel'] }, chest: { wielded: 'cudgel', loaves: 1 } }],
    ['ladder', { martia: { club: { member: true, beaten: true } } }],
  ]) {
    const input = { ...structuredClone(blank), rank: 'Lord', stats: statsOf(LEVELS.Lord), ...fields };
    localStorage.setItem(SAVE_KEY, JSON.stringify(input));
    S.loadState();
    const once = JSON.parse(stored());
    const piece = GEAR.WON[which];
    want(once.gear?.items?.length === 1 && once.gear.items[0].won === which && once.gear.items[0].mat === piece.mat && once.gear.worn[piece.slot] === once.gear.items[0].id, `${which}: at load, ${JSON.stringify(once.gear)}`);
    want(once.history.length === input.history.length + 1 && once.history.at(-1).questText === piece.line, `${which}: the line at load`);
    // nothing else: the save less the piece, its line, the owned form (a won sword) and the hour played is the input
    const rest = structuredClone(once);
    delete rest.gear;
    rest.history.pop();
    if (piece.slot === 'sword') rest.shop.owned = rest.shop.owned.filter((x) => x !== 'sword');
    want(without(JSON.stringify(rest), 'lastPlayedAt') === without(JSON.stringify(input), 'lastPlayedAt'), `${which}: the load changed more than the won piece: ${without(JSON.stringify(rest), 'lastPlayedAt').length} vs ${without(JSON.stringify(input), 'lastPlayedAt').length}`);
    if (piece.slot === 'sword') want(once.shop.owned.includes('sword') && once.chest.wielded === 'cudgel', 'the won sword at load: no form, or it was put in his hand');
    // loaded twice: one row
    S.loadState();
    const twice = JSON.parse(stored());
    want(twice.gear?.items?.length === 1 && twice.history.length === once.history.length && without(stored(), 'lastPlayedAt') === without(JSON.stringify(once), 'lastPlayedAt'), `${which}: loaded twice, ${twice.gear?.items?.length ?? 'no'} rows`);
  }
  // a malformed `gear` is vetted: to none, or to its sound rows
  for (const [what, gear, kept] of [
    ['a word', 'junk', null],
    ['a list', [1, 2], null],
    ['no items', { worn: { sword: 'g1' } }, null],
    ['items that are no list', { items: { g1: {} }, worn: {} }, null],
    ['only junk rows', { items: [null, 3, { id: 'g1', slot: 'sword', mat: 'chain' }, { id: 'g2', slot: 'helm', mat: 'bronze' }, { slot: 'armor', mat: 'bronze' }, { id: 'g3', slot: 'armor', mat: 'gold' }, { id: 'g4', slot: 'armor', mat: 'bronze', won: 'wolves' }], worn: { armor: 'g4' } }, null],
    ['sound rows among junk', { items: [{ id: 'g1', slot: 'armor', mat: 'bronze', cond: 0.1 }, { id: 'g1', slot: 'sword', mat: 'bronze' }, { id: 'g2', slot: 'sword', mat: 'tungsten-steel', sharp: 'x', won: 'bandits' }, { id: 'g3', slot: 'sword', mat: 'tungsten-steel', won: 'bandits' }, { id: 'g4', slot: 'armor', mat: 'bronze', won: 'ladder' }, { id: 'g5', slot: 'barding', mat: 'copper', won: 'boar' }], worn: { armor: 'g1', sword: 'g9', barding: 'g1', helm: 'g1' } }, '{"items":[{"id":"g1","slot":"armor","mat":"bronze","cond":0.5},{"id":"g2","slot":"sword","mat":"tungsten-steel","won":"bandits"}],"worn":{"armor":"g1"}}'],
  ]) {
    let st = null;
    try {
      st = load('Lord', { gear });
    } catch (e) {
      want(false, `a gear that is ${what} threw at load: ${e.message}`);
      continue;
    }
    want(kept === null ? !('gear' in st) : JSON.stringify(st.gear) === kept, `a gear that is ${what} was vetted to ${JSON.stringify(st.gear)}`);
    S.armorShare();
    GEAR.handDamage(st, S.wieldedWeapon());
    GEAR.gearRows(st);
  }
}

// ===== the purse: past 30 pays 0, a new day refills, a read writes nothing =====
{
  let day = '2026-12-07';
  const st = load('Knight', { coins: 0 });
  const b = MS.bindMartiaState({ getState: S.getState, addCoins: S.addCoins, today: () => day });
  const left = b.purseLeft();
  const c = b.dayCount('race', 'stakes', 1);
  want(left === 30 && c.n === 0 && c.left === 1 && !('martia' in st), `a read wrote the save's martia: ${JSON.stringify(st.martia)}`);
  want(b.purseWin(0) === 0 && !('martia' in st), 'a prize of nothing wrote the save');
  want(b.purseWin(20) === 20 && b.purseWin(20) === 10 && b.purseWin(5) === 0 && st.coins === 30 && b.purseLeft() === 0, 'wins past the purse pay');
  const was = JSON.stringify(st.martia);
  day = '2026-12-08';
  want(b.purseLeft() === 30 && b.dayCount('race', 'stakes', 1).left === 1 && JSON.stringify(st.martia) === was, 'a new day\'s read refilled by writing, or did not refill');
  want(b.purseWin(7) === 7 && st.martia.day.date === '2026-12-08' && st.martia.day.n.purse === 7 && !('race.stakes' in st.martia.day.n), 'the new day\'s tallies are not begun afresh by a win');
  want(b.dayCount('race', 'stakes', 1).take() && !b.dayCount('race', 'stakes', 1).take() && st.martia.day.n['race.stakes'] === 1, 'dayCount take() is not kept');
}

// ===== the Character page: no gear, no gear rows; with gear, its rows, and "Your blow" the blow the swing deals =====
{
  const { renderCharacter } = await import('../../src/ui/character.js');
  const page = () => {
    let html = '';
    renderCharacter({
      set innerHTML(v) {
        html = String(v);
      },
      querySelector: () => null,
    });
    return html;
  };
  // (a row may carry a hook — main's Your blow is `data-blow` — but never a second class)
  const rows = (html) => Object.fromEntries([...html.matchAll(/<div class="ch-row"[^>]*><span>([^<]*)<\/span><b>([^<]*)<\/b><\/div>/g)].map((m) => [m[1], m[2]]));
  const LABELS = ['Your sword', 'Your mace', 'Your armor', 'Your horse’s armor', 'Put by'];
  let st = load('Knight', { training: trainAs('sword'), shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } });
  let r = rows(page());
  want(!LABELS.some((l) => l in r) && r['In hand'] === 'An arming sword — damage 4' && /^\d/.test(r['Your blow'] ?? '') && r['Your blow'].includes('the weapon’s 4 +'), `no gear: the page reads ${JSON.stringify(r)}`);
  // with gear
  GEAR.giveGear(st, 'sword', 'bronze');
  GEAR.setWear(st, 'sword', { sharp: 0.5 });
  GEAR.giveGear(st, 'armor', 'chain');
  GEAR.setWear(st, 'armor', { cond: 0.8 });
  GEAR.giveGear(st, 'barding', 'copper');
  GEAR.giveGear(st, 'armor', 'aluminum');
  S.wearGear(st.gear.items.find((x) => x.mat === 'chain').id);
  const html = page();
  r = rows(html);
  const dealt = GEAR.handDamage(st, S.wieldedWeapon());
  const blow = (dealt + CONFIG.paths.edge.Knight) * S.pathPower('sword');
  want(near(dealt, 4 * 1.1 * 1.05) && r['In hand'] === `An arming sword — damage ${Number(dealt.toFixed(1))}`, `with gear, In hand reads “${r['In hand']}” (${dealt})`);
  want(Math.abs(Number.parseFloat(r['Your blow']) - blow) < 0.006 && r['Your blow'].includes(`the weapon’s ${Number(dealt.toFixed(1))} +`), `“Your blow: ${r['Your blow']}” is not the swing's ${blow}`);
  want(r['Your sword'] === `Bronze (rare), 50% sharp — damage ${Number(dealt.toFixed(1))} a blow (a plain sword: 4)`, `Your sword: ${r['Your sword']}`);
  want(r['Your armor'] === `Chain mail (basic), 80% sound — with it you turn aside ${Math.round(S.armorShare() * 100)}% of every blow; without it, ${Math.round(S.outfitShare() * 100)}%` && r.Outfit.includes(`turns aside ${Math.round(S.outfitShare() * 100)}%`), `Your armor: ${r['Your armor']} · Outfit: ${r.Outfit}`);
  // (his old soft-steel sword, a form owned with no row, is KEPT as a row of his when the bronze one is given:
  // gear.js keepOldBlade, the review's economy-1, RULINGS R43 — so it is among what he has put by)
  want(r['Your horse’s armor'] === 'Copper (basic) — for show, once you have a horse of your own' && r['Put by'] === 'soft steel sword, aluminum armor', `barding / put by: ${r['Your horse’s armor']} · ${r['Put by']}`);
  st.horse = { bought: 'x', name: 'Bess' };
  want(rows(page())['Your horse’s armor'] === 'Copper (basic) on Bess — for show today: nothing can hurt her yet', 'barding with a horse');
  want(!/undefined|NaN|\[object/.test(html.replace(/<[^>]*>/g, ' ')), 'the page with gear is not whole');
  // the words of every gear row
  for (const [k, v] of Object.entries(r)) if (LABELS.includes(k)) want(checkLine(`${k}: ${v}`).length === 0, `the page's “${k}: ${v}” — ${checkLine(`${k}: ${v}`)}`);
  st = load('Lord', { arc: { bandits: { taken: 'x', done: 'y', how: 'arms' } } });
  r = rows(page());
  want(r['Your sword'] === `Tungsten steel (scarce, won), 100% sharp — damage ${Number((4 * 1.25 * 1.08).toFixed(1))} a blow (a plain sword: 4)`, `a won sword on the page: ${r['Your sword']}`);
}

// ===== the words: every line of the smith's work a player can read =====
{
  const lines = [...Object.values(GEAR.WON).map((w) => w.line), ...GEAR.MATERIALS.map((m) => m.name)];
  for (const slot of GEAR.SLOTS) {
    for (const m of GEAR.MATERIALS) {
      if (GEAR.priceOf(slot, m.id) == null) continue;
      const st = load('King', { coins: 1e6, horse: { bought: 'x' } });
      const res = S.buyGear(slot, m.id);
      lines.push(st.history.at(-1).questText);
      if (res.ok) {
        const other = GEAR.MATERIALS.find((x) => x.id !== m.id && GEAR.priceOf(slot, x.id) != null);
        S.reforge(res.row.id, other.id);
        lines.push(st.history.at(-1).questText);
      }
      want(!GEAR.MATERIALS.some((x) => st.history.at(-1).questText.includes(x.name)), `a history line names a metal: ${st.history.at(-1).questText}`);
    }
  }
  const bad = [...new Set(lines)].map((l) => [l, checkLine(l)]).filter(([, f]) => f.length);
  want(bad.length === 0, `lines the words rule faults: ${JSON.stringify(bad)}`);
  // the shop's sword and mace (his old blades) say they are soft steel (wares.js), and say it in plain words
  const { wareLore } = await import('../../src/ui/wares.js');
  load('Lord');
  for (const id of ['sword', 'mace']) {
    const text = wareLore(CONFIG.shop.items.find((i) => i.id === id)).replace(/<[^>]*>/g, ' ').replace(/&#8217;/g, '’').replace(/&#82\d\d;/g, '"').replace(/\s+/g, ' ');
    const about = /class="ware-about">([^<]*)</.exec(wareLore(CONFIG.shop.items.find((i) => i.id === id)))?.[1] ?? '';
    want(/soft steel/.test(about) && checkLine(about, { max: 400 }).length === 0, `the shop's ${id} read-more: “${about}” ${checkLine(about, { max: 400 })}`);
    want(text.includes(`${CONFIG.shop.items.find((i) => i.id === id).damage} damage a blow`), `the shop's ${id} read-more does not give its own damage`);
  }
  // a blade the smith worked: the chest's read-more gives what it deals, the cart's still the cart's soft steel
  const worked = load('Lord', { shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } });
  GEAR.giveGear(worked, 'sword', 'bronze');
  const sword = CONFIG.shop.items.find((i) => i.id === 'sword');
  const dealt = Number(GEAR.handDamage(worked, sword).toFixed(1));
  want(dealt === 4.8 && wareLore(sword, true).includes(`>${dealt} damage a blow`) && wareLore(sword, false).includes(`>${sword.damage} damage a blow`), `a bronze sword's read-more: in the chest ${/>([\d.]+) damage a blow/.exec(wareLore(sword, true))?.[1]}, at the cart ${/>([\d.]+) damage a blow/.exec(wareLore(sword, false))?.[1]}`);
  // ...and in the chest names HIS metal, not the old blade's soft steel (RULINGS R32), in plain words; the cart's
  // read-more is still the cart's soft steel; a mace of aluminum reads "An aluminum head"
  const aboutOf = (html) => /class="ware-about">([^<]*)</.exec(html)?.[1] ?? '';
  const chestAbout = aboutOf(wareLore(sword, true));
  want(/ bronze /.test(chestAbout) && !/soft steel/.test(chestAbout) && /soft steel/.test(aboutOf(wareLore(sword, false))) && checkLine(chestAbout, { max: 400 }).length === 0, `a bronze sword's read-more in the chest: “${chestAbout}” ${checkLine(chestAbout, { max: 400 })}`);
  GEAR.giveGear(worked, 'mace', 'aluminum');
  const maceAbout = aboutOf(wareLore(CONFIG.shop.items.find((i) => i.id === 'mace'), true));
  want(maceAbout.startsWith('An aluminum head') && checkLine(maceAbout, { max: 400 }).length === 0, `an aluminum mace's read-more in the chest: “${maceAbout}”`);
}

// ===== the sacred rule: nothing of GEAR's grants XP, a streak or stamina =====
{
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  const state = read('../../src/state/state.js');
  const from = state.indexOf('// ---------- the smith\'s work');
  const to = state.indexOf('// ---------- the farm');
  const mine = {
    'gear.js': read('../../src/state/gear.js'),
    'martiaState.js': read('../../src/state/martiaState.js'),
    'state.js (the smith\'s work)': from > 0 && to > from ? state.slice(from, to) : '',
    'state.js finishTask': /export function finishTask[\s\S]*?\n}\n/.exec(state)?.[0] ?? '',
    'state.js loadState': /export function loadState[\s\S]*?\n}\n/.exec(state)?.[0] ?? '',
    'character.js': read('../../src/ui/character.js'),
    'wares.js': read('../../src/ui/wares.js'),
  };
  const GRANT = /\baddXp\s*\(|\.xp\s*\+?=(?!=)|\bstreak\b[^;\n]*\+?=(?!=)|\bstamina\b[^;\n]*\.current\s*\+?=(?!=)|\brefill\w*\s*\(|\bdrainStamina\s*\(|\bshareXp\s*\(|\bapplySleepReward\s*\(/;
  for (const [name, text] of Object.entries(mine)) {
    want(text.length > 0, `the grep could not find ${name}`);
    const hit = text.split('\n').find((line) => GRANT.test(line.replace(/\/\/.*$/, '')));
    want(!hit, `${name} grants XP, a streak or stamina: ${hit}`);
  }
}

if (faults.length) {
  console.error(`GEAR AND THE SAVE: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'} (${checks} checks)\n  · ${faults.join('\n  · ')}`);
  process.exit(1);
}
const shares = Object.values(CONFIG.paths.armor).flat().length;
const forms = 1 + CONFIG.shop.items.filter((i) => i.category === 'hand').length;
console.log(`all good: ${checks} checks — the save’s Martia part vetted, the day’s tallies, the shared purse of ${CONFIG.martia.purse} (a read writes nothing); with no gear the two rules are identities (=== over ${shares} outfit shares and ${forms} forms, every title × rank); ${GEAR.MATERIALS.length} materials in ${GEAR.GRADES.length} grades, priced and gated as §5; the six mutators; wear written at most once a second; the ring's counters; won pieces once; saves vetted and given their pieces once; the Character page; the words; no XP, streak or stamina`);
process.exit(0);
