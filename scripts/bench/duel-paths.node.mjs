// THE LADDER BY PATH, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: CLUB (RULINGS R43, review gap1-1).
//   node scripts/bench/duel-paths.node.mjs [--dates N] [--only <name,…>] [--out file.json] [--verbose]
// One `all good: …` line at the end, or the faults and exit 1. About fifteen minutes with the twelve dates R43 asks
// for (run it under the machine's one-heavy-job lock where there is one); `--dates 3` for a quick look.
//
// WHY: the ladder (data/club.js RUNGS, tuned by a human hand: R38, R39) was tuned for a man with a blade. The review
// found a wizard who never moves and throws Spark whenever he may winning rungs 1–4 36–0 untouched: foes.js sparHit
// threw the duelist back from every ART it parried (a plain swing it parries does not throw it back: R37), so each
// Spark pushed it out of its own reach as it wound up, its blow fell short, and it stood open to the next Spark.
// R43 mends that at its cause (an art the duelist parries is parried like a swing: no touch, no throw) and asks for
// this proof, on every path of The Five Virtues: every MASHER, art or swing, loses or scrapes rungs 2–5 (R37), and
// the PATIENT hands win about as the blade does (the table is printed for the report). The CLUB checker then found a
// wand that casts whichever STUNNING art is ready (Force Push, Chain Lightning, Tempest, Frost Shard, Wild Bolt), else
// the Spark, winning rungs 1–3 outright: a parried art still stunned the duelist, and stunned counts as open. R44 mends
// that at its cause too (an art it parries does nothing to it at all: no touch, throw, stun or slow), and so this
// bench fights that masher, and a masher of every art each path may bring into the ring, beside the first ones.
// R46 (group CLUB3): a rooted masher with a BRONZE sword casting whichever blade art was ready, Flash Step and Lunge
// among them, else F, still won rungs 2, 4 and 5 outright: his parried blade arts counted toward the blade's
// parry-break with his parried swings (two arts to each swing: about two breaks a bout with N 5), and a dash cast in
// the duelist's windup made its blow fall on air (out of reach, out of its arc, or him behind it) for the third
// touch. club.js now counts the plain swing alone, and this bench fights that masher, and F alone, Flash Step and
// Lunge, and the blade arts alone, with EVERY blade the smith sells (and the bandits' tungsten, rung 5 excepted:
// R44 LEFT), and the wizard's blink (the Storm Step).
//
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), stands the REAL player up with
// src/ascent/ascent.js (its arts and foes; wear handed in as two counting functions, as club.node.mjs does), makes the
// glue (src/martia/martia.js initMartia) with the club alone, and fights the club's own FRIENDLY bouts (its district:
// the fade, the start bars, the scoring, the guard, the fifth rung's feint, the floor) at every rung on N dates (the
// duelist's chance and the feint's are the date's), the player's stamina not counted (a masher at his worst):
//   PATIENT  scripts/bench/duel-hand.mjs: the real player.js by keys, a double tap and F, seeing the duelist 200 or
//            250 ms late; out of its reach from its windup to its blow, and in the opening he strikes — with the
//            plain swing (F), or a spell thrown from where he stands (it aims itself), or the path's art when it may
//            be begun and the swing when it may not (a slow art alone — the Crossbow wound 0.4 s, the Unseen Hand
//            raised 0.3 s, then their flight — lands after the window from rung 3 up, before R43's mend as after it,
//            and is parried). The Crossbow twice: a hand that never learns (it throws the bolt in every opening it
//            is wound for, parried or not: set against the blade in the table, held to R38's floors only), and one
//            that learns from its first parried bolt and swings from then on in that bout (held to every check)
//   MASHER   never steps, always faces it, and strikes whenever he may: the path's art whenever it may be begun
//            (arts.refusal ''), else F — open or not, from wherever it stands. Each path fights more than one (R44):
//            its first art (or F alone), and EVERY art of the path the ring allows that strikes, whichever is ready
//            first, else F; the wand also the CLUB checker's stunning masher (Force Push, Chain Lightning, Tempest,
//            Frost Shard, Wild Bolt, else the Spark). Each art a masher names must be cast in its row (or the row is
//            an F masher by another name); the wand's every-art masher tries its ten in an order that turns with the
//            bout (more arts than a bout lasts for: in one order the last never had their turn)
// THE PATHS (paths.js; the training as state.js keeps it, set the way the club's bench sets it):
//   sword with each blade the smith sells (gear's N counts his parried plain swings: R46) and the bandits' tungsten;
//   bronze's patient hand the yardstick
//   wizard with a wand in hand (F is the Spark: going in, and from where he stands) · wizard with no spellcaster:
//   Wild Bolt from where he stands (and Force Push's masher) · artificer (the Crossbow) · dragic (the Unseen Hand:
//   three stones that stun) · meric (Thorn Spear; Vines too for the masher)
// THE CHECKS:
//   · every masher at rungs 2–5: each bout LOST, or won by a scrape (two touches or more against him): R37, R44,
//     R46 — but tungsten's rung 5 (R44 LEFT: printed, not held)
//   · every patient hand: rungs 1–3 won every time at 250 ms (one misstep off the floor in twelve forgiven), rung 4
//     most times, rung 5 at least one bout in three at 200 and at 250 ms (R38's floors for the blade), and no bout
//     still going at 150 s (a stalemate)
//   · each patient hand wins no fewer bouts at a rung than the blade's yardstick less a third of them — "about as
//     the blade does" (R43) — but for the hand that never learns, whose row is there to be read beside it
// The save's clock is held at 2026-12-07 13:00 (as the other benches hold it); the city's clock is set by hand.
import './ascent-dom.mjs';
import { readFileSync, writeFileSync } from 'node:fs';

const RealDate = Date;
const HELD = new RealDate(2026, 11, 7, 13, 0, 0).getTime();
globalThis.Date = class extends RealDate {
  constructor(...a) {
    if (a.length) super(...a);
    else super(HELD);
  }
  static now() {
    return HELD;
  }
};
const arg = (name, dflt) => {
  const i = process.argv.indexOf(name);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i + 1] : dflt;
};
const DATES = Math.max(1, Number(arg('--dates', 12)) || 12);
const ONLY = String(arg('--only', '')).split(',').filter(Boolean);
const OUT = arg('--out', '');
const VERBOSE = process.argv.includes('--verbose');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const js = (v) => JSON.stringify(v);
const flush = () => new Promise((r) => setImmediate(r));

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const PATHS = await import('../../src/state/paths.js');
const GEAR = await import('../../src/state/gear.js');
const { todayStr } = await import('../../src/state/dates.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const CLUB = await import('../../src/martia/club.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const { makeHand } = await import('./duel-hand.mjs');
const { makeRng } = await import('../../src/scene/meshUtils.js');

// ================================================================ THE WORLD, THE REAL CITY, THE PLAYER, ASCENT, THE GLUE
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.bar;
want(!!site, 'the real city has no site bar');
const M = site.marks;
const st = S.getState();
const caught = []; // (his key listener caught as it is set: the hands press real keys)
const addWas = globalThis.addEventListener;
globalThis.addEventListener = (type, fn) => caught.push([type, fn]);
const player = createPlayer(scene, LAYOUT.playerSpawn);
globalThis.addEventListener = addWas;
player.bound = REALM_BOUND;
player.trySpend = () => true; // (stamina not counted: a masher at his worst)
player.tire = () => {};
player.setEnabled(true);
const wear = { blowLanded: () => {}, blowTaken: () => {} }; // (the blade he is given stays as given, bout after bout)
let camYaw = 0;
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats: createRats(scene),
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {}, snap() {} },
  terrainHeight,
  toast() {},
  caption() {},
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage() {},
  runTalk: async () => true,
  talkTo: async () => null,
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  hour: () => 20,
  introductions: false,
  wear,
});
const { foes, arts } = ascent;
let clockNow = new RealDate(2026, 6, 1, 20, 0, 0);
const game = {
  scene,
  world,
  player,
  camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
  orbitCam: { getYaw: () => camYaw, snap() {} },
  quiet: true, // (no show bout: nothing of the club's own begins by itself)
  toast() {},
  caption() {},
  runTalk: async (script) => (await script({ say: async () => 0, pause: async () => {}, wait: async (w, p) => p, left: () => false }), true),
  talkTo: async (npc, script) => script(),
  talking: () => false,
  sfx: { clash() {}, coin() {}, applause() {} },
  foes,
  arts,
  ascent,
  hour: () => clockNow.getHours(),
  clock: () => clockNow,
  today: () => todayStr(clockNow), // (the city's day: this stood-in game walks its own dates)
  facts: () => ({ name: '', doneToday: [] }),
  openPanel: () => false,
  addCommands() {},
  state: { spendCoins: S.spendCoins, addCoins: S.addCoins, commit: (reason) => S.commitMartia(reason), hasMet: S.hasMet, meet: S.meet, getState: S.getState },
  release() {
    player.setEnabled(true);
  },
  dim() {},
};
const ROW = DISTRICT_TABLE.find((r) => r.id === 'club');
const glue = initMartia(game, { table: [ROW] });
const club = glue.districts.club;
want(!!club && club.id === 'club', 'the glue did not make the district club');
const duelist = () => foes.list.find((f) => f.band === 'duel') ?? null;
const command = (...a) => CLUB.COMMANDS[0].run(a.map(String), { martia: glue }, { fail: (line) => { throw new Error(line); } });
const RING = { x: M.ringMid.x, z: M.ringMid.z, r: Math.min(4.8, site.places.ring?.halfX ?? 4.8) };

const DT = 1 / 30;
async function run(seconds) {
  for (let i = 0, n = Math.round(seconds / DT); i < n; i++) {
    player.update(DT, camYaw, world.colliders);
    ascent.update(DT);
    glue.update(DT);
    await null;
  }
  await flush();
}
async function untilOn(max = 3) {
  for (let i = 0, n = Math.round(max / DT); i < n && club.state().bout?.phase !== 'on'; i++) await run(DT);
  return club.state().bout?.phase === 'on';
}
const look = (x, z) => {
  const yaw = Math.atan2(x - player.pos.x, z - player.pos.z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
st.coins = 200;
st.stamina.current = 100;
{
  st.rank = 'Knight';
  const total = CONFIG.ranks.find((r) => r.title === 'Knight').totalLevels;
  const each = Math.floor(total / 5);
  ['ath', 'int', 'wis', 'inf', 'mnd'].forEach((k, i) => (st.stats[k].level = each + (i < total - each * 5 ? 1 : 0)));
}

// ================================================================ THE PATHS
// his training as the club's bench sets it: under the master whose own path is `title`, these arts learned (none on a
// key: the hands hand arts.cast the art); `focus` a spellcaster in his hand (F is then the Spark)
function train(title, learned, focus = null) {
  st.training = { mentor: Object.keys(CONFIG.masters).find((m) => CONFIG.masters[m].path === title), since: 'x', title, learned, keys: [null, null, null, null, null, null] };
  if (focus) st.training.focus = focus;
  S.commit('training');
}
const bare = () => {
  st.gear = { items: [], worn: {} };
  if (st.chest) delete st.chest.wielded;
};
function blade(mat) {
  st.shop = st.shop ?? {};
  st.shop.owned = Array.from(new Set([...(st.shop.owned ?? []), 'sword']));
  st.chest = st.chest ?? {};
  st.chest.wielded = 'sword';
  GEAR.giveGear(st, 'sword', mat);
  S.commit('gear');
}
const art = (id) => PATHS.artById(id);
const cast = (id) => () => arts.cast(art(id));
const may = (id) => () => arts.refusal(art(id)) === ''; // (it may be begun now: not cooling, not refused)
// a hand that mixes: the art in the opening when it may be begun and he stands within its reach, else the swing
const mixed = (id, reach, learns = 0) => ({ art: { ready: may(id), reach, fire: cast(id), learns } });
// each path: how he is set, its PATIENT hands ({ tag, opts } for duel-hand.mjs: none, the plain swing, F) and the
// masher's arts (tried in this order whenever one may be begun; else F); `more`: further mashers, each its own setup
// (R44: the CLUB checker's stunning wand, and every art of the path the ring allows that strikes)
const learn = (...ids) => Object.fromEntries(ids.map((id) => [id, 'x']));
const STUNNERS = ['push', 'chain', 'tempest', 'frost', 'wild'];
const BLADE_ARTS = ['storm', 'whirl', 'rising', 'falling', 'edge'];
// (all but the Storm Step, which blinks him off the chalk: a masher with it loses every bout so, the CLUB checker's
// row in R44's table. Ten arts are more than a bout lasts for, so `turns`: the order he tries them in turns with the
// bout, and each art leads in some. In one fixed order the last ones never had their turn: Starfall last, then Burning
// Hands last, cast 10 times in 60 bouts, and none once a Starfall from his front no longer scored "from behind" and
// the bouts grew short; longest cooldown first starved Wild Bolt instead — the CLUB2 checker's runs)
const WAND_ALL = ['starfall', 'shout', 'push', 'chain', 'tempest', 'frost', 'wild', 'fireball', 'firebolt', 'flames'];
// THE SWORD with every blade the smith sells (gear.js MATERIALS with a sword price: aluminum N 0, copper 14, soft
// steel 13, bronze, tempered steel and titanium 5) and the bandits' won tungsten (N 4, never sold), each fought by
// four mashers: F alone; Flash Step and Lunge whenever ready, else F; the blade arts that strike where he stands; and
// those with the two dashes (RULINGS R46). Before R46 the last, with an N 5 blade, won rungs 2, 4 and 5 outright:
// every parried blade art counted toward the blade's N beside the parried swings (two arts to a swing: about two
// breaks a bout), and a dash cast in the duelist's windup carried him out of its reach or its arc (or past it, to
// strike from behind), its blow fell on air and opened it for the third touch. club.js onHit now counts the plain
// swing alone. Tungsten's rung 5 is excepted (R44 LEFT: a won scarce blade is meant to be strong; its swing masher
// wins rung 5 outright now and then) and printed. Bronze keeps the patient hands: the yardstick.
const SOLD = GEAR.MATERIALS.filter((m) => m.sword).map((m) => m.id);
want(['aluminum', 'copper', 'soft-steel', 'bronze', 'tempered-steel', 'titanium'].every((m) => SOLD.includes(m)), `the smith's blades are ${js(SOLD)}`);
const sword = (mat, { hands = [], excepted = [] } = {}) => {
  const metal = GEAR.MATERIALS.find((m) => m.id === mat).name;
  const as = (learned) => () => (bare(), train('sword', learned), blade(mat));
  return {
    name: `sword, ${/^[aeiou]/.test(metal) ? 'an' : 'a'} ${metal} sword`,
    setup: as({ lunge: 'x' }),
    hands,
    mash: [],
    excepted, // (rungs whose outright wins are printed, not held: R44 LEFT)
    more: [
      { ids: ['flash', 'lunge'], setup: as(learn('flash', 'lunge')) },
      { ids: BLADE_ARTS, setup: as(learn(...BLADE_ARTS)) },
      { ids: [...BLADE_ARTS, 'flash', 'lunge'], setup: as(learn(...BLADE_ARTS, 'flash', 'lunge')) },
    ],
  };
};
const PATH_ROWS = [
  sword('bronze', { hands: [{ tag: 'the swing' }] }),
  ...SOLD.filter((m) => m !== 'bronze').map((m) => sword(m)),
  sword('tungsten-steel', { excepted: [5] }),
  {
    name: 'wizard, a wand: the Spark',
    setup: () => (bare(), train('wizard', { firebolt: 'x' }, 'wand')),
    hands: [
      { tag: 'goes in, F (the Spark)' },
      { tag: 'the Spark from where he stands', opts: { reach: 16, advance: false, aim: Math.PI } },
    ],
    mash: [],
    more: [
      { ids: STUNNERS, setup: () => (bare(), train('wizard', learn(...STUNNERS), 'wand')) }, // (the CLUB checker's)
      { ids: WAND_ALL, turns: true, setup: () => (bare(), train('wizard', learn(...WAND_ALL), 'wand')) },
      // the wizard's blink (R46: every path with a dash or a blink): the stunners whenever ready, then the Storm Step
      // (first, he only blinks off the chalk: a bout with no result)
      { ids: [...STUNNERS, 'stormstep'], setup: () => (bare(), train('wizard', learn(...STUNNERS, 'stormstep'), 'wand')) },
    ],
  },
  { name: 'wizard: Wild Bolt', setup: () => (bare(), train('wizard', { wild: 'x' })), hands: [{ tag: 'Wild Bolt from where he stands', opts: { reach: 11, advance: false, aim: Math.PI, fire: cast('wild') } }], mash: ['wild'] },
  { name: 'wizard: Force Push', setup: () => (bare(), train('wizard', { push: 'x' })), hands: [], mash: ['push'] },
  {
    name: 'artificer: the Crossbow',
    setup: () => (bare(), train('artificer', { crossbow: 'x' })),
    hands: [
      { tag: 'the Crossbow when wound, else the swing; never learns', opts: mixed('crossbow', 20), floorsOnly: true },
      { tag: 'the Crossbow till one is parried, then the swing', opts: mixed('crossbow', 20, 1.0) },
    ],
    mash: ['crossbow'],
    more: [{ ids: ['arbalest', 'crossbow'], setup: () => (bare(), train('artificer', learn('crossbow', 'arbalest'))) }],
  },
  {
    name: 'dragic: the Unseen Hand',
    setup: () => (bare(), train('dragic', { mindspeech: 'x', grasp: 'x' })),
    hands: [{ tag: 'the Unseen Hand when ready, else the swing', opts: mixed('grasp', 16) }],
    mash: ['grasp'],
    more: [{ ids: ['aura', 'grasp'], setup: () => (bare(), train('dragic', learn('mindspeech', 'grasp', 'aura'))) }],
  },
  {
    name: 'meric: Thorn Spear and Vines',
    setup: () => (bare(), train('meric', { mend: 'x', vines: 'x', thorn: 'x' })),
    hands: [{ tag: 'Thorn Spear when ready, else the swing', opts: mixed('thorn', 14) }],
    mash: ['thorn', 'vines'],
    // (not the Absorb: it takes in a spell thrown at him, and the duelist throws none)
    more: [{ ids: ['wrath', 'thorn', 'vines'], setup: () => (bare(), train('meric', learn('mend', 'vines', 'thorn', 'wrath'))) }],
  },
].filter((p) => !ONLY.length || ONLY.some((o) => p.name.startsWith(o)));

// ================================================================ THE HANDS
const keyDown = caught.filter(([t]) => t === 'keydown').map(([, f]) => f);
const keyUp = caught.filter(([t]) => t === 'keyup').map(([, f]) => f);
want(keyDown.length > 0 && keyUp.length > 0, "the player's key listener could not be caught");
const ev = (code) => ({ code, key: '', repeat: false, ctrlKey: false, metaKey: false, altKey: false, target: null, preventDefault() {} });
const held = new Set();
const keys = (codes) => {
  for (const c of [...held]) {
    if (codes.includes(c)) continue;
    held.delete(c);
    for (const f of keyUp) f(ev(c));
  }
  for (const c of codes) {
    if (held.has(c)) continue;
    held.add(c);
    for (const f of keyDown) f(ev(c));
  }
};
let simMs = 1e6;
performance.now = () => simMs; // (a double tap as player.js reads it: on the bouts' own clock)
player.onAttackSwing = () => ascent.swing(); // (main.js)
// the masher: never steps, always faces it, and strikes whenever he may (an art first, if one may be begun; else F).
// `lead`: the art he tries first, the rest after it in their order and round (0: the order given)
function masher(ids, lead = 0) {
  const stats = { swings: 0, casts: 0, by: {} };
  const order = ids.map((_, i) => ids[(i + lead) % ids.length]);
  return {
    stats,
    frame(t, io) {
      const f = io.foe;
      io.keys([]);
      if (!f || io.me.mode === 'roll') return;
      look(f.x, f.z);
      for (const id of order) {
        if (arts.refusal(art(id)) === '' && arts.cast(art(id))) {
          stats.casts += 1;
          stats.by[id] = (stats.by[id] ?? 0) + 1;
          return;
        }
      }
      io.attack();
      stats.swings += 1;
    },
  };
}
const HDT = 1 / 60;
// his keys come back LIFT_AFTER seconds after the fade into the bout (the glue's own number, read from its file as the
// club's bench reads it): the hands begin then, with the duelist still on guard while the screen lifts (R43, gap1-3)
const LIFT = Number(/const LIFT_AFTER = ([\d.]+)/.exec(readFileSync(new URL('../../src/martia/martia.js', import.meta.url), 'utf8'))?.[1]);
want(LIFT > 0 && LIFT < 1, `the glue's LIFT_AFTER could not be read (${LIFT})`);
// one friendly bout at rung r on date `day`, fought by `hand` → the club's summary of it
async function bout(r, day, hand) {
  clockNow = new RealDate(2026, 6, 1 + day, 20, 0, 0);
  keys([]);
  arts.reset();
  arts.readyAll?.();
  command('duel', r);
  if (!(await untilOn())) return { result: 'nostart', me: 0, foe: 0, events: [] };
  await run(LIFT); // (his keys back when the glue gives them back — as the club's bench waits)
  let t = 0;
  let timedOut = false;
  for (let k = 0; ; k++) {
    const b = club.state().bout;
    if (!b || b.phase !== 'on') break;
    if (k >= 150 / HDT) {
      timedOut = true;
      break;
    }
    t += HDT;
    simMs += HDT * 1000;
    hand.frame(t, { foe: duelist(), safe: b.safe, scored: b.me, me: player, keys, attack: () => player.attack(), cam: (y) => (camYaw = y) });
    player.update(HDT, camYaw, world.colliders);
    ascent.update(HDT);
    glue.update(HDT);
    if (k % 30 === 0) await null;
  }
  keys([]);
  if (club.state().bout) {
    club.abort('bench');
    await run(0.1);
  }
  await run(3); // (the fade out, and his feet back under him)
  simMs += 3000;
  return { ...club.state().last, timedOut };
}
// a row of the table: one hand on every rung, DATES dates each → { rungs: { r: { won, n, me, foe, untouched, scraped, outright, off } } }
async function row(label, makeHandFor, setup) {
  const out = { label, rungs: {} };
  // (each row begins with the blade's count of parried swings at 0, as a man with a new blade: a row fought alone,
  // with --only, is the row fought in the whole table; the count is carried from bout to bout within it, as in play)
  if (st.martia?.club) st.martia.club.parried = 0;
  for (let r = 1; r <= 5; r++) {
    const c = { won: 0, n: DATES, me: 0, foe: 0, untouched: 0, outright: 0, off: 0, unfinished: 0, secs: 0, bouts: [] };
    for (let day = 1; day <= DATES; day++) {
      setup();
      const L = await bout(r, day, makeHandFor(r, day));
      const res = L.timedOut ? 'unfinished' : L.result;
      c.bouts.push(`${res} ${L.me}-${L.foe}`);
      if (res === 'win') c.won += 1;
      if (res === 'win' && (L.foe ?? 0) === 0) c.untouched += 1;
      if (res === 'win' && (L.foe ?? 0) < 2) c.outright += 1; // (won with fewer than two touches against him: not a scrape)
      if (res !== 'win' && res !== 'loss') c.off += 1;
      if (res === 'unfinished') c.unfinished += 1;
      c.me += L.me ?? 0;
      c.foe += L.foe ?? 0;
      c.secs += L.time ?? 0;
    }
    out.rungs[r] = c;
  }
  const cells = [1, 2, 3, 4, 5].map((r) => {
    const c = out.rungs[r];
    return `${c.won}/${c.n} ${c.me}–${c.foe}${c.untouched ? ` u${c.untouched}` : ''}${c.off ? ` off${c.off}` : ''}`.padEnd(20);
  });
  console.log(`${label.padEnd(58)} ${cells.join('')}`);
  if (VERBOSE) for (let r = 1; r <= 5; r++) console.log(`   rung ${r}: ${out.rungs[r].bouts.join(', ')}`);
  return out;
}

// ================================================================ THE LADDER, PATH BY PATH
{
  glue.ctx.moveTo(M.down);
  await run(0.3);
  console.log(`the ladder by path: the club's friendly bouts, ${DATES} dates a rung — won/fought, touches his–its, u = won untouched`);
  console.log(`${''.padEnd(58)} ${[1, 2, 3, 4, 5].map((r) => `rung ${r}`.padEnd(20)).join('')}`);
  const table = [];
  let yard = null; // (the blade's patient hand: the yardstick)
  for (const p of PATH_ROWS) {
    for (const h of p.hands) {
      for (const R of [0.2, 0.25]) {
        const label = `${p.name}: ${h.tag}, ${R * 1000} ms`;
        const rw = await row(label, (r, day) => makeHand({ reaction: R, rng: makeRng(0x4a7d + day * 131 + r * 17 + Math.round(R * 1000)), ring: RING, ...(h.opts ?? {}) }), p.setup);
        rw.kind = 'patient';
        rw.reaction = R;
        rw.path = p.name;
        table.push(rw);
        if (p === PATH_ROWS[0] && p.name.startsWith('sword')) (yard ??= {})[R] = rw;
        const won = (r) => rw.rungs[r].won;
        // (a bout he stepped off the floor in is his own misstep, a bout not won; a bout still going at 150 s is a
        // stalemate the ring must not have)
        for (let r = 1; r <= 5; r++) want(rw.rungs[r].unfinished === 0, `${label}, rung ${r}: ${rw.rungs[r].unfinished} bouts unfinished at 150 s (${rw.rungs[r].bouts.join(', ')})`);
        if (R === 0.25) {
          for (const r of [1, 2, 3]) want(won(r) >= DATES - Math.floor(DATES / 12), `${label}: rung ${r} won ${won(r)}/${DATES}, not every time (R38: a misstep off the floor in twelve is forgiven)`);
          want(won(4) * 2 > DATES, `${label}: rung 4 won ${won(4)}/${DATES}, not most times (R38)`);
        }
        want(won(5) * 3 >= DATES, `${label}: rung 5 won ${won(5)}/${DATES}, fewer than one bout in three (R38)`);
        const y = yard?.[R];
        if (y && y !== rw && !h.floorsOnly) for (let r = 1; r <= 5; r++) want(won(r) >= y.rungs[r].won - Math.ceil(DATES / 3), `${label}: rung ${r} won ${won(r)}/${DATES}, far below the blade's ${y.rungs[r].won} ("about as the blade does": R43)`);
      }
    }
    for (const m of [{ ids: p.mash, setup: p.setup }, ...(p.more ?? [])]) {
      const label = `${p.name}: MASHER${m.ids.length ? ` (${m.ids.join(', ')} whenever ready, else F)` : ' (F as fast as he may)'}`;
      const hands = [];
      const lead = (r, day) => (m.turns ? (r + day) % m.ids.length : 0); // (turns: each art leads on some date of each rung)
      const rw = await row(label, (r, day) => (hands.push(masher(m.ids, lead(r, day))), hands.at(-1)), m.setup);
      rw.kind = 'masher';
      rw.path = p.name;
      rw.casts = {};
      for (const h of hands) for (const [id, n] of Object.entries(h.stats.by)) rw.casts[id] = (rw.casts[id] ?? 0) + n;
      table.push(rw);
      if (m.ids.length) console.log(`   cast in all: ${m.ids.map((id) => `${id} ${rw.casts[id] ?? 0}`).join(', ')}`);
      for (const id of m.ids) want((rw.casts[id] ?? 0) > 0, `${label}: ${id} was never cast (${arts.refusal(art(id))}): the row is not the masher it says`);
      for (let r = 2; r <= 5; r++) {
        if (p.excepted?.includes(r)) console.log(`   rung ${r} excepted (R44 LEFT, printed only): won outright ${rw.rungs[r].outright} of ${DATES}`);
        else want(rw.rungs[r].outright === 0, `${label}, rung ${r}: won outright ${rw.rungs[r].outright} of ${DATES} (R37, R44, R46: a masher loses or scrapes rungs 2–5): ${rw.rungs[r].bouts.join(', ')}`);
      }
    }
  }
  if (OUT) writeFileSync(OUT, JSON.stringify(table, null, 1));
}

// ================================================================ THE END
const secs = process.uptime().toFixed(0); // (performance.now is the bouts' own clock here)
if (faults.length) {
  console.log(`${faults.length} of ${checks} checks FAILED:`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  process.exit(1);
}
const mashers = PATH_ROWS.reduce((n, p) => n + 1 + (p.more?.length ?? 0), 0);
console.log(`all good: ${checks} checks in ${secs} s — every masher (${mashers}), art or swing, loses or scrapes rungs 2–5; every patient hand meets R38's floors and fights about as the blade does (${PATH_ROWS.length} paths, ${DATES} dates a rung)`);
process.exit(0);
