// GEAR AND THE SAVE'S MARTIA PART, checked in plain node (a dev tool, not the game):
//   node scripts/bench/gear.node.mjs
// THIS FILE IS GEAR'S from here on (the lead's ruling R2, 2026-12-07). It was laid by the settle step out of
// scripts/bench/martia-contract.node.mjs (CITY's), which until then pinned GEAR's two modules: every check of
// that file's section "the state", and its two checks of the day's tallies, stand here unchanged in what they
// ask (43 checks: the count is in the last line — a smaller number there is a check lost) — so that GEAR can
// make src/state/gear.js and src/state/martiaState.js right without touching another owner's bench. GEAR: keep
// what it checks unless your rightful work changes the rule (then change the check and say so), and add your
// own below (briefs/gear-rules.md lists them).
//
// Self-contained: it builds no world and no city. It loads the save as the game does (state.js, over the
// benches' DOM stand-in: a blank save in the test world's slot) and reads the pure modules directly.
//
// What it proves today:
//   · src/state/martiaState.js — vetMartia leaves a save with no `martia` exactly as it is, and drops what is
//     malformed (a martia that is no object, a section that is none, a broken day, a bad tally);
//     the shared purse is CONFIG.martia.purse (30) a day: purseWin pays what is left and no more, whole coins,
//     nothing for a loss, whole again the next day; martiaSave is the LIVE section and never hands out `day`;
//     vetSection makes a section that fails {}; dayCount is { n, left, take() }, kept by the day of the clock
//     handed in and cleared as the date turns;
//   · src/state/gear.js — THE RULE THAT MAY NEVER BREAK: with no gear, armorShareWith hands back the outfit's
//     own share (=== over all twelve) and handDamage the form's own damage (=== over all five forms; the bare
//     hand's for none); the two wear hooks answer nothing; GRADES and the twelve MATERIALS;
//   · src/state/state.js's part — a fresh save has no `martia` and no `gear`; armorShare() is the table's own
//     number at every rank; someone met in Martia (`martia:<who>`) never counts among the village's folk;
//     commitMartia is there.
// Prints one `all good: …` line; exits 1, with one line a fault, on any fault.
import './ascent-dom.mjs';

const { CONFIG } = await import('../../src/state/config.js');
const S = await import('../../src/state/state.js');
const GEAR = await import('../../src/state/gear.js');
const MS = await import('../../src/state/martiaState.js');
const { todayStr } = await import('../../src/state/dates.js');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const fn = (v) => typeof v === 'function';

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
  want(shares === 12, `there are ${shares} outfit shares, not twelve`);
  st.path = { id: 'sword' };
  const ranks = CONFIG.ranks.map((r) => r.name ?? r);
  if (fn(S.armorShare) && fn(S.pathId) && S.pathId() === 'sword') {
    for (const rank of ranks) {
      st.rank = rank;
      const P = await import('../../src/state/paths.js');
      want(S.armorShare() === table.sword[P.armorTier(rank)], `state.js armorShare() at ${rank} is not the table’s own number`);
    }
  } else want(false, 'state.js armorShare() was not asked at any rank: armorShare or pathId is gone, or a path set in the save is not read back'); // (the independent check, 2026-12-07: five checks may not go missing unsaid)
  delete st.path;
  st.rank = 'Peasant';
  const forms = [CONFIG.chest.stick, ...CONFIG.shop.items.filter((i) => i.category === 'hand')];
  want(forms.length === 5, `there are ${forms.length} forms, not five`);
  for (const f of forms) want(GEAR.handDamage(st, f) === (f.damage ?? CONFIG.player.attackDamage), `handDamage changes the damage of ${f.id}`);
  want(GEAR.handDamage(st, undefined) === CONFIG.player.attackDamage, 'handDamage of no form is not the bare hand’s');
  want(GEAR.blowLanded({}) === undefined && GEAR.blowTaken() === undefined, 'the wear hooks do something');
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

if (faults.length) {
  console.error(`GEAR AND THE SAVE: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'} (${checks} checks)\n  · ${faults.join('\n  · ')}`);
  process.exit(1);
}
const shares = Object.values(CONFIG.paths.armor).flat().length;
const forms = 1 + CONFIG.shop.items.filter((i) => i.category === 'hand').length;
console.log(`all good: ${checks} checks — the save’s Martia part vetted, the day’s tallies, the shared purse of ${CONFIG.martia.purse}; with no gear the two rules are identities (=== over ${shares} outfit shares and ${forms} forms), the wear hooks answer nothing; ${GEAR.MATERIALS.length} materials in ${GEAR.GRADES.length} grades`);
process.exit(0);
