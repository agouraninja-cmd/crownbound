// THE RING'S HOOK, and the rest of CORE-fight's Martia work, proved in plain node (a dev tool, not the game):
//   node scripts/bench/spar.node.mjs
// Owner: CORE-fight (2026-12-07; the master design §3 "The duel's hook", §5, §6; RULINGS R5, R10, R16–R19, R24–R28).
// Re-taught for the merge of origin/main (R1, 2026-12-16; PLAN §3 A–C, §4; RULINGS R41): v5's one path is a
// training now (a mentor, a title, the arts learned), buildWorld takes no 'clock', bump.js keeps main's rule (asked
// with no floor, every collider counts), and every art of the five paths meets the ring.
// The whole world is built for real, the Martia fixture loaded into it, and src/ascent/ascent.js stood up as
// main.js stands it up — with two COUNTING functions handed in as `game.wear` (gear.js's own two are ES exports:
// they cannot be spied on) — then stepped by hand. What it proves:
//   · a SPAR foe (foes.spawn(…, { spar })) on open ground and in the fixture's room: no HP moves on either side
//     over 200 exchanged blows; onHit({ open, fromBehind, stunned, art }) — `open` only from its blow, hit or
//     miss, for stats.open seconds (swept in 0.05 s steps for the five rungs; never with no stats.open: R37, no
//     longer from the end of its windup), `fromBehind` past 100° off its facing, `stunned` as it was when
//     struck; a blow it parries (from its front, neither open nor stunned) does nothing to it, no throw, stun or slow
//     (R43, R44); one swing or art → at most one onHit; burn, fear and root do nothing to it, and turrets, traps and
//     zones never touch it; its own blow calls onBlow() and blowTaken(), never a hurt; its bar is never drawn;
//   · the ring's refusal (R24): with spar.refusal given, a turret, a trap, a zone and the Fire Pot (R31) are refused
//     as 'ring' with that very line said, nothing spent, no cooldown begun; other arts are cast; once it is gone all are;
//   · every art of the five paths (paths.js) cast at a spar foe: none throws, none touches it more than once a cast
//     (one token), none wears the blade more than once, none hurts, frightens, holds, burns, charms or takes it; with
//     spar.refusal given, the engines and the six that leave the bout or hold it (Shadow Step, Flight, Shape Shift,
//     Body Switch, Dominion, False Selves: RULINGS R41) are refused as 'ring', nothing spent, and no other art is;
//     foes.wear refuses it; a sword art cast with a spellcaster in hand wears the blade once; the city's peace
//     (player.peaceful) ends the hush, false selves, a shape and a flight;
//   · f.guard(seconds) (untouchable, not striking, backing off) and f.feint() (a windup broken off);
//   · THE DUEL'S BALANCE (the district join, R37), on the hook with the ring's own scoring (first to three, both
//     untouchable 1.2 s after a touch while it steps back to guard): at every rung a scripted MASHER (in at arm's
//     length, swinging as fast as a swing allows) never finds it open before its blow has touched him, and loses
//     or scrapes rungs 2–5, and so does a ROOTED masher who never steps (each swing roots his feet in play: his
//     parried blows must not push it out of its own reach — the join's check); a scripted PATIENT fighter (out of its reach from its windup to its blow, a swing in
//     the opening) wins every rung and is never touched; rung 1 stays gentle: a slow patient fighter (a third of
//     a second late into the opening) still wins it;
//   · `stats` overrides take (the five rungs of DESIGN §6: windup, cooldown, speed, open — read from data/club.js
//     since R38, tuned there by a human hand);
//   · THE DUEL BY A HUMAN HAND (R38; PEOPLE): a patient man at the keys (scripts/bench/duel-hand.mjs: the real
//     player.js driven by keys held, a double tap and F; he sees the duelist 0, 120, 200 or 250 ms late) on every
//     rung over several seeds, scored as the club scores: rungs 1–3 won every time at 250 ms, rung 4 most times,
//     rung 5 at least one bout in three at 200–250 ms; never off the floor; the table printed;
//   · band 'duel' is no business of arc.js (nothing said, nothing finished, nothing counted);
//   · `chance` (R25): the same chance plays the same bout step for step with no Math.random at all; two differ;
//     a foe given none draws Math.random exactly as main's foes.js does (MAIN_REV; its seed only picks the body);
//   · a string `look` builds a duelist of its own (DUEL_LOOKS), and the village's militia (looks 0…5), the
//     bandits, their chief and the beasts are built exactly as the BASE commit's foeMesh.js built them;
//   · no fight in the streets (R17): a hostile foe led toward the South Gate turns for home 6 from the city's
//     rect (a roused one too); a spar foe inside stands; an ally follows him in; with no cityGap nothing turns;
//     the three pieces of work stand far beyond the line's reach (they are proved whole by ascent.node.mjs);
//   · heights (R10, under main's rule since the merge: PLAN §3 B): a lintel is not solid to bump.js solidAt,
//     firstRect / rectOnLine or pushOut asked from the ground (floor 0 given), and is solid to one asked with no
//     floor (every collider counts then); a collider with no heights is solid at every height; the baseline's
//     colliders and the world's answer every asker as main's bump.js does; a spar foe (foes.js gives its bump
//     asks its own floor) walks out of the fixture's room under its doorway's lintel;
//   · ascent.addTarget (R19): a post struck by the plain swing with the hand's damage and by an art, no wear,
//     then taken away; ascent.homeObjects() (R26) and the bars (R28): each master's place and body and the foes,
//     new foes under the root,
//     a spar foe not; no bar while the root is hidden by `visible` or by world.js homeHandle;
//   · wear (R5, R16): blowLanded({ kind }) once a swing or weapon art on a hostile target (rat, foe, spar), never
//     for a focus, a turret, a trap, a zone, a burn or the dummy / a post; blowTaken() for a foe's bite that
//     takeDamage feels, never for one it turns away, always for a spar foe's blow; and, in the three files'
//     source, that with no `wear` given the two called are gear.js's own;
//   · (added by the independent check) f.guard makes any foe of the men untouchable, not a spar foe alone; a
//     hostile foe whose own ground lies within the city's line stands at its ease there (it notices no one);
//     a spar foe of a beast's kind rushes him for a touch, never a hurt.
// The BASE comparisons read main's foes.js and bump.js (MAIN_REV: origin/main as the merge took it in) and the
// Martia builders' BASE commit's foeMesh.js (BASE_REV: main never touched it) out of git (`git show`, read only)
// from this checkout, or from the checkout named in SPAR_GIT (a private snapshot has no history of its own);
// with neither they are skipped and the closing line says how many were.
// Prints one `all good: …` line; exits 1 on any fault.
import './ascent-dom.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const THREE = await import('three');
const { buildWorld, homeHandle } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD, toWorld, toMap } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterOfPath } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const GEAR = await import('../../src/state/gear.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const FOES = await import('../../src/combat/foes.js');
const MESH = await import('../../src/combat/foeMesh.js');
const BUMP = await import('../../src/combat/bump.js');
const { makeRng } = await import('../../src/scene/meshUtils.js');
const { FIXTURE } = await import('../../src/scene/martia/fixture.js');

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const D2R = Math.PI / 180;
const VERBOSE = process.argv.includes('--verbose');
const note = (text) => VERBOSE && console.log(`  ${text}`);
let balanceNote = ''; // (the duel's balance, R37: told on the last line)

// ---------- the BASE commit's own modules (read out of git, their imports pointed at this tree's) ----------
const BASE_REV = 'cf152f3'; // the commit the Martia builders started from (its foeMesh.js: main never touched it)
const MAIN_REV = '6bb20f8'; // origin/main as the merge of 2026-12-16 took it in (its foes.js and bump.js: no Martia)
let skipped = 0;
function baseSource(rel, rev = BASE_REV) {
  for (const repo of [process.env.SPAR_GIT, ROOT].filter(Boolean)) {
    try {
      return execFileSync('git', ['-C', repo, 'show', `${rev}:${rel}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    } catch {
      // (not a checkout, or one without that commit: the next, or none)
    }
  }
  return null;
}
async function baseModule(rel, rev) {
  const src = baseSource(rel, rev);
  if (src === null) return null;
  const dir = new URL(`../../${rel.slice(0, rel.lastIndexOf('/') + 1)}`, import.meta.url);
  const text = src.replace(/(\bfrom\s*|\bimport\s*\(?\s*)'([^']+)'/g, (m, pre, spec) => `${pre}'${spec.startsWith('.') ? new URL(spec, dir).href : import.meta.resolve(spec)}'`);
  return import(`data:text/javascript;base64,${Buffer.from(text).toString('base64')}`);
}
const BASE_BUMP = await baseModule('src/combat/bump.js', MAIN_REV);
const BASE_FOES = await baseModule('src/combat/foes.js', MAIN_REV);
const BASE_MESH = await baseModule('src/combat/foeMesh.js', BASE_REV);

// ---------- wear, counted (handed in as `wear`: R24) ----------
const worn = { landed: [], taken: 0, takenArgs: [] };
const wear = {
  blowLanded: (...a) => worn.landed.push(a),
  blowTaken: (...a) => {
    worn.taken += 1;
    worn.takenArgs.push(a.length);
  },
};
const landedSince = (n) => worn.landed.slice(n);

// the ring's hook as the club hands it in
function mkRing(refusal) {
  const r = { hits: [], blows: 0, onHit: (info) => r.hits.push(info), onBlow: () => (r.blows += 1) };
  if (refusal !== undefined) r.refusal = refusal;
  return r;
}
// the five rungs (DESIGN §6, tuned by a human hand: RULINGS R38): windup / cooldown / speed / open — the club's own
// (this bench kept a copy of them until R38; it reads data/club.js now, with the fifth's feint and the touch rules)
const { RUNGS, FEINT, NUMBERS: CLUB_NUMBERS } = await import('../../src/martia/data/club.js');
const { makeHand, REACTIONS } = await import('./duel-hand.mjs');

// a foes.js of its own on open ground, with a stand-in for him (no world, no arts): the hook's own rules
function harness({ make = FOES.createFoes, cityGap, colliders = [], groundAt = () => 0, at = { x: 0, z: 0 } } = {}) {
  const sc = new THREE.Scene();
  const player = { pos: new THREE.Vector3(at.x, 0, at.z), hp: 100, maxHp: 100, riding: null, mode: 'normal' };
  const log = { hurt: 0, died: 0 };
  const opts = {
    scene: sc,
    player,
    colliders: () => colliders,
    groundAt,
    wear,
    hooks: { hurt: () => (log.hurt += 1), sound() {}, struck() {}, died: () => (log.died += 1), noticed() {}, truceBroken() {}, fx: null },
  };
  if (cityGap !== undefined) opts.cityGap = cityGap;
  return { scene: sc, player, foes: make(opts), log };
}
const TOKEN = () => ({ art: null, focus: false, worn: false }); // (a swing's token, as arts.js makes one)

// ---------- the world ----------
S.loadState();
const st = S.getState();
st.rank = 'King'; // (a wizard's bare hands, for the focus twin below)
S.commit('stats');
const now = new Date(2026, 11, 7, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const oldWorld = [...world.colliders]; // (the old world's, before the city's fixture is loaded)

// ===== HEIGHTS: bump.js (RULINGS R10) =====
{
  const box = { minX: -1, maxX: 1, minZ: -0.2, maxZ: 0.2 };
  const turned = { x: 0, z: 0, halfX: 1, halfZ: 0.2, cos: Math.cos(0.5), sin: Math.sin(0.5) };
  const round = { x: 0, z: 0, r: 0.6 };
  for (const [name, c] of [['an upright rect', box], ['a turned rect', turned], ['a circle', round]]) {
    const lintel = { ...c, y0: 2.2, y1: 6 };
    want(!BUMP.solidAt([lintel], 0, 0, 0, 0) && !BUMP.solidAt([lintel], 0, 0, 0.3, 0), `a lintel shaped as ${name} is solid to solidAt asked from the ground`);
    want(BUMP.solidAt([lintel], 0, 0) && BUMP.solidAt([lintel], 0, 0, 0.3), `a lintel shaped as ${name} is not solid to solidAt asked with no floor (every collider counts then: main's rule)`);
    want(BUMP.solidAt([lintel], 0, 0, 0, 2.2), `a lintel shaped as ${name} is not solid to a body at its own height`);
    want(BUMP.solidAt([c], 0, 0) && BUMP.solidAt([c], 0, 0, 0, 0) && BUMP.solidAt([c], 0, 0, 0, 2.2), `${name} with no heights is not solid at every height`);
    if (c.r === undefined) {
      want(BUMP.rectOnLine([lintel], 0, -3, 0, 3, 0) === -1 && BUMP.firstRect([lintel], 0, -3, 0, 3, 0) === null, `a lintel shaped as ${name} stops a line asked from the ground (rectOnLine / firstRect)`);
      want(BUMP.rectOnLine([lintel], 0, -3, 0, 3) > 0 && BUMP.firstRect([lintel], 0, -3, 0, 3)?.c === lintel, `a lintel shaped as ${name} does not stop a line asked with no floor`);
      want(BUMP.rectOnLine([c], 0, -3, 0, 3) > 0 && BUMP.rectOnLine([c], 0, -3, 0, 3, 0) > 0 && BUMP.firstRect([c], 0, -3, 0, 3)?.c === c, `${name} with no heights does not stop a line across it`);
      want(BUMP.rectOnLine([lintel], 0, -3, 0, 3, 2.2) > 0, `a lintel shaped as ${name} does not stop a line at its own height`);
    }
    const p = { x: 0.1, z: 0.05 };
    want(!BUMP.pushOut([lintel], p, 0.3, 0) && p.x === 0.1 && p.z === 0.05, `pushOut put a body on the ground out from under a lintel shaped as ${name}`);
    const p2 = { x: 0.1, z: 0.05 };
    want(BUMP.pushOut([lintel], p2, 0.3) && !BUMP.solidAt([lintel], p2.x, p2.z, 0.29), `pushOut asked with no floor did not put a body out of a lintel shaped as ${name}`);
    const q = { x: 0.1, z: 0.05 };
    want(BUMP.pushOut([c], q, 0.3) && !BUMP.solidAt([c], q.x, q.z, 0.29), `pushOut did not put a body out of ${name} with no heights`);
  }
  // the old world (before the city's fixture): every asker answers as main's bump.js does. (Until the merge this
  // also pinned the baseline's 973 colliders, the world's 8 more and no heights on any; the merged world is main's
  // and martia-baseline.json is re-baselined on it, so the counts are martia-baseline.node.mjs's to keep, and a
  // collider with heights of main's own is no fault here: main's rule is the rule.)
  const baseline = JSON.parse(readFileSync(new URL('./martia-baseline.json', import.meta.url), 'utf8'));
  const old = ['colliders.village', 'colliders.roadside', 'colliders.foregate'].flatMap((k) => baseline[k] ?? []).map(({ i, shape, ...c }) => c);
  want(old.length > 500 && oldWorld.length > 500, `the baseline holds ${old.length} colliders, the world before the city ${oldWorld.length}: hardly a world`);
  note(`the baseline: ${old.length} colliders (${old.filter((c) => c.y0 !== undefined).length} with heights); the world before the city: ${oldWorld.length} (${oldWorld.filter((c) => c.y0 !== undefined).length} with heights)`);
  if (!BASE_BUMP) skipped += 1;
  else {
    for (const [label, list] of [['the baseline', old], ['the world', oldWorld]]) {
      const rng = makeRng(4242);
      let asked = 0;
      let differ = 0;
      for (const c of list) {
        const cx = c.x ?? (c.minX + c.maxX) / 2;
        const cz = c.z ?? (c.minZ + c.maxZ) / 2;
        const ext = c.r ?? (c.halfX !== undefined ? Math.max(c.halfX, c.halfZ) : Math.max(c.maxX - c.minX, c.maxZ - c.minZ) / 2);
        for (let k = 0; k < 3; k++) {
          const x = cx + (rng() * 2 - 1) * (ext + 1);
          const z = cz + (rng() * 2 - 1) * (ext + 1);
          for (const pad of [0, 0.3, -0.05, 0.84]) {
            asked += 1;
            if (BUMP.solidAt(list, x, z, pad) !== BASE_BUMP.solidAt(list, x, z, pad)) differ += 1;
          }
          const x2 = cx + (rng() * 2 - 1) * (ext + 3);
          const z2 = cz + (rng() * 2 - 1) * (ext + 3);
          const a = BUMP.firstRect(list, x, z, x2, z2);
          const b = BASE_BUMP.firstRect(list, x, z, x2, z2);
          asked += 2;
          if ((a?.c ?? null) !== (b?.c ?? null) || (a?.at ?? -1) !== (b?.at ?? -1)) differ += 1;
          if (BUMP.rectOnLine(list, x, z, x2, z2) !== BASE_BUMP.rectOnLine(list, x, z, x2, z2)) differ += 1;
          const p1 = { x, z };
          const p2 = { x, z };
          asked += 1;
          if (!!BUMP.pushOut(list, p1, 0.3) !== !!BASE_BUMP.pushOut(list, p2, 0.3) || p1.x !== p2.x || p1.z !== p2.z) differ += 1;
        }
      }
      note(`${label}: ${asked} answers of bump.js asked of both`);
      want(differ === 0 && asked > 10000, `${label}'s colliders: ${differ} of ${asked} answers of bump.js differ from main's`);
    }
  }
}

// ===== LOOKS: foeMesh.js =====
{
  const arraysOf = (body) => {
    const out = [];
    body.group.traverse((o) => {
      if (o.isMesh) for (const [k, a] of Object.entries(o.geometry.attributes)) out.push([`${o.name}:${k}`, a.array]);
    });
    return out;
  };
  const same = (A, B) => A.length === B.length && A.every(([k, a], i) => k === B[i][0] && a.length === B[i][1].length && a.every((v, j) => Object.is(v, B[i][1][j])));
  // the figure moved through a few poses: every joint's turn and place after
  const poseOf = (body) => {
    for (let i = 0; i < 8; i++) body.update(0.05, { speed: i * 0.5, windup: i < 4 ? i / 4 : 0, attack: i >= 4 ? (i - 4) / 4 : -1, alert: true, hurt: 0.2 });
    const q = [];
    body.group.traverse((o) => q.push(...o.quaternion.toArray(), ...o.position.toArray()));
    return q;
  };
  if (!BASE_MESH) skipped += 1;
  else {
    const rows = [
      ...[0, 1, 2, 3, 4, 5].flatMap((look) => [1, 3].map((seed) => ['militia', look, seed])),
      ...[0, 1, 2].map((look) => ['bandit', look, 2]),
      ['chief', 0, 1],
      ['wolf', 0, 1],
      ['alpha', 0, 4],
      ['boar', 0, 1],
    ];
    for (const [kind, look, seed] of rows) {
      const a = MESH.buildFoe(kind, { seed, look });
      const b = BASE_MESH.buildFoe(kind, { seed, look });
      want(a.radius === b.radius && a.height === b.height && a.reach === b.reach, `${kind} look ${look}: its measure is not the BASE's`);
      want(same(arraysOf(a), arraysOf(b)), `${kind} look ${look} (seed ${seed}) is not dressed as at the BASE`);
      const pa = poseOf(a);
      const pb = poseOf(b);
      want(pa.length === pb.length && pa.every((v, i) => Object.is(v, pb[i])), `${kind} look ${look} does not move as at the BASE`);
      MESH.disposeFoe(a);
      BASE_MESH.disposeFoe(b);
    }
  }
  want(JSON.stringify(MESH.DUEL_LOOKS) === JSON.stringify(['duel-1', 'duel-2', 'duel-3', 'duel-4', 'duel-5']), `DUEL_LOOKS is ${MESH.DUEL_LOOKS}`);
  const plain = MESH.buildFoe('militia', { seed: 1, look: 0 });
  const plainArrays = arraysOf(plain);
  const dress = new Set();
  for (const look of MESH.DUEL_LOOKS) {
    const b = MESH.buildFoe('militia', { seed: 1, look });
    want(b.group?.isObject3D && near(b.reach, 1.45) && b.radius === 0.3 && b.height >= 1.5 && b.height <= 1.6, `the duelist ${look} is not a man of the duelists' measure (reach ${b.reach}, height ${b.height})`);
    const arrays = arraysOf(b);
    want(!same(arrays, plainArrays), `the duelist ${look} is dressed as the village's militiaman`);
    dress.add(arrays.map(([k, a]) => `${k}:${a.length}:${a.reduce((s, v, i) => s + v * ((i % 7) + 1), 0).toFixed(4)}`).join('|'));
    b.update(0.1, { speed: 3, windup: 0.6, alert: true }); // (it moves, poses and all)
    MESH.disposeFoe(b);
  }
  want(dress.size === MESH.DUEL_LOOKS.length, 'two duelists are dressed alike');
  let threw = false;
  try {
    MESH.buildFoe('militia', { seed: 1, look: 'duel-9' });
  } catch {
    threw = true;
  }
  want(threw, 'a look that names no duelist builds something');
  MESH.disposeFoe(plain);
}

// ===== THE HOOK, on open ground (foes.js alone) =====
// --- the open window: swept in 0.05 s steps from the start of its windup, for each rung and with no stats.open ---
const DT = 1 / 120;
function sweep(stats, { miss = false } = {}) {
  const H = harness({ at: { x: 0, z: 1.2 } });
  const ring = mkRing();
  const f = H.foes.spawn('militia', 0, 0, { band: 'duel', home: { x: 0, z: 0, r: 3 }, stats, look: 'duel-1', spar: ring, chance: 11 });
  for (let n = 0; f.state !== 'windup' && n < 2400; n++) H.foes.update(DT);
  const out = { f, ring, probes: [], Ts: null, Tb: null, cool: null, blows: ring.blows, taken: worn.taken, hurt: H.log.hurt };
  const K = Math.round(((stats.open ?? 0) + 0.36 + stats.windup + 0.4) / DT);
  for (let k = 1; k <= K; k++) {
    H.foes.update(DT);
    if (out.Ts === null && f.state === 'strike') {
      out.Ts = k;
      if (miss) H.player.pos.set(0, 0, 9); // (he steps out of it as it comes)
    }
    if (out.Ts !== null && out.Tb === null && f.struck) out.Tb = k;
    if (out.Tb !== null && out.cool === null && f.state === 'chase') out.cool = f.cool;
    if (k % 6 === 0) {
      const told = ring.hits.length;
      const landed = f.target.hit(1, H.player.pos.x, H.player.pos.z, { knock: 0 }, TOKEN());
      out.probes.push({ k, open: ring.hits.at(-1)?.open, landed, told: ring.hits.length - told });
    }
  }
  out.blows = ring.blows - out.blows;
  out.taken = worn.taken - out.taken;
  out.hurt = H.log.hurt - out.hurt;
  return out;
}
for (const [i, stats] of [...RUNGS.map((r, i) => [i + 1, r]), ['no open', { windup: 0.6, cooldown: 1.8, speed: 4.3 }]]) {
  for (const miss of [false, true]) {
    const o = sweep(stats, { miss });
    const what = `rung ${i}${miss ? ' (his step out of it: a miss)' : ''}`;
    if (!want(o.Ts !== null && o.Tb !== null, `${what}: its windup came to no blow`)) continue;
    want(o.Ts * DT >= stats.windup - 1e-9 && o.Ts * DT <= stats.windup + DT + 1e-9, `${what}: its windup lasted ${(o.Ts * DT).toFixed(3)} s, not ${stats.windup}`);
    want(near((o.Tb - o.Ts) * DT, 0.18, DT + 1e-9), `${what}: its blow came ${((o.Tb - o.Ts) * DT).toFixed(3)} s into the stroke`);
    const K = Math.round((stats.open ?? 0) / DT);
    let wrong = 0;
    // (R37: open from its BLOW for stats.open — it was from the end of its windup, Ts; with no stats.open, never)
    for (const p of o.probes) if (p.open !== (o.Tb <= p.k && p.k < o.Tb + K) || p.landed !== true || p.told !== 1) wrong += 1;
    want(wrong === 0, `${what}: ${wrong} of ${o.probes.length} probes found it open where it was not (or shut where it was open)`);
    want((K > 0 ? o.probes.some((p) => p.open) : o.probes.every((p) => !p.open)) && o.probes.some((p) => !p.open), `${what}: the sweep never found it both open and shut (or, with no stats.open, found it open)`);
    want(!o.probes.some((p) => p.open && p.k < o.Tb), `${what}: open before its blow (from its windup's end: R37)`);
    want(o.blows === (miss ? 0 : 1) && o.taken === o.blows && o.hurt === 0, `${what}: its blow called onBlow ${o.blows}, blowTaken ${o.taken}, hurt ${o.hurt}`);
    const C = o.f.C;
    want(C.windup === stats.windup && C.cooldown === stats.cooldown && C.speed === stats.speed && C.open === stats.open && C.hp === CONFIG.foes.militia.hp && C.damage === CONFIG.foes.militia.damage, `${what}: the stats did not take over the kind's own`);
    want(o.cool !== null && o.cool >= stats.cooldown * 0.85 - 1e-9 && o.cool <= stats.cooldown * 1.15 + 1e-9, `${what}: its breath after a blow was ${o.cool}, not ${stats.cooldown} ± 15%`);
    want(o.f.hp === o.f.max, `${what}: its HP moved`);
  }
}
want(CONFIG.foes.militia.windup === 0.45 && !('open' in CONFIG.foes.militia), 'a spawn’s stats changed CONFIG.foes.militia itself');
// --- each rung's pace: chasing him from afar, it closes at its own speed ---
for (const [i, stats] of RUNGS.entries()) {
  const H = harness({ at: { x: 0, z: 12 } });
  const f = H.foes.spawn('militia', 0, 0, { band: 'duel', stats, look: 'duel-2', spar: mkRing(), chance: 5 });
  H.foes.update(DT);
  const z0 = f.z;
  for (let k = 0; k < 30; k++) H.foes.update(DT);
  want(near(f.z - z0, stats.speed * 30 * DT, 1e-9), `rung ${i + 1}: it closed ${(f.z - z0).toFixed(4)} in a quarter second, not ${(stats.speed * 0.25).toFixed(4)}`);
}
{
  // a foe with no stats has its kind's very numbers; and seed alone draws no chance of its own
  const H = harness();
  const f = H.foes.spawn('militia', 0, 0, { seed: 5 });
  const g = H.foes.spawn('wolf', 3, 0, { seed: 2, chance: 'not a number' });
  want(f.C === CONFIG.foes.militia && f.rng === null && g.rng === null && f.spar === null, 'a foe with no stats, spar or chance is not as it ever was');
}

// --- from behind, stunned, and one token → one onHit ---
{
  const H = harness({ at: { x: 0, z: 40 } });
  const ring = mkRing();
  const f = H.foes.spawn('militia', 0, 0, { band: 'duel', stats: RUNGS[0], look: 'duel-3', spar: ring, chance: 3 });
  for (const [deg, behind] of [[0, false], [45, false], [90, false], [-90, false], [99, false], [101, true], [110, true], [-110, true], [180, true]]) {
    f.facing = 0.3;
    const a = 0.3 + deg * D2R;
    f.target.hit(1, f.x + Math.sin(a) * 1.5, f.z + Math.cos(a) * 1.5, { knock: 0 }, TOKEN());
    want(ring.hits.at(-1)?.fromBehind === behind, `struck ${deg}° off its facing, fromBehind is ${ring.hits.at(-1)?.fromBehind}`);
  }
  const info = ring.hits.at(-1);
  want(JSON.stringify(Object.keys(info).sort()) === JSON.stringify(['art', 'fromBehind', 'open', 'stunned']), `onHit's info is { ${Object.keys(info)} }`);
  f.stun = 0;
  f.target.hit(1, f.x, f.z + 1, {}, TOKEN());
  want(f.stun === 0, 'a plain blow made a spar foe flinch (a parried blow is no blow)');
  // a blow it parries (from its front, neither open nor stunned) does nothing to it, a stun no more than a throw
  // (RULINGS R44); one that LANDS (here in its opening) stuns it, and the next is told `stunned`
  f.target.hit(1, f.x, f.z + 1, { stun: 0.5, knock: 0 }, TOKEN());
  want(f.stun === 0 && ring.hits.at(-1).open === false, `a blow it parried stunned it (${f.stun}): a parried blow is no blow (R44)`);
  f.openLeft = 1;
  f.target.hit(1, f.x, f.z + 1, { stun: 0.5, knock: 0 }, TOKEN());
  f.openLeft = 0;
  want(ring.hits.at(-1).open === true && ring.hits.at(-1).stunned === false && f.stun > 0, 'the blow that stuns it found it stunned already (or did not stun it)');
  f.target.hit(1, f.x, f.z + 1, { knock: 0 }, TOKEN());
  want(ring.hits.at(-1).stunned === true, 'a blow while it reels is not told `stunned`');
  H.foes.update(0.6);
  f.target.hit(1, f.x, f.z + 1, { knock: 0 }, TOKEN());
  want(ring.hits.at(-1).stunned === false, 'a blow after its stun has worn off is told `stunned`');
  // one token: one onHit, however many of its pieces land; a blow with no damage tells nothing
  const n = ring.hits.length;
  const tok = { art: P.artById('whirl'), focus: false, worn: false };
  f.target.hit(1, f.x, f.z + 1, {}, tok);
  f.target.hit(1, f.x, f.z + 1, {}, tok);
  f.target.hit(0, f.x, f.z + 1, { stun: 0.2 }, TOKEN());
  want(ring.hits.length === n + 1 && ring.hits.at(-1).art === tok.art, `one art's two pieces called onHit ${ring.hits.length - n} times (or with another art)`);
  // fear, root and burn do nothing to it (a bandit, whose kind would feel all three: the rule is the ring's, not its weight)
  const ring2 = mkRing();
  const b = H.foes.spawn('bandit', 4, 0, { band: 'duel', spar: ring2, chance: 4 });
  const c = H.foes.spawn('bandit', -4, 0, { band: 'k', chance: 4 });
  // (struck from behind: a blow that lands — a blow it parries would slow it no more than it stuns it: R44, below)
  for (const g of [b, c]) g.target.hit(1, g.x - Math.sin(g.facing), g.z - Math.cos(g.facing), { fear: 3, root: 3, burn: { dps: 5, t: 3 }, slow: { k: 0.5, t: 1 } }, TOKEN());
  want(b.fear === 0 && b.root === 0 && b.burnT === 0 && b.burnDps === 0 && b.slowK === 0.5, 'fear, root or burn took hold of a spar foe (or a slow did not)');
  const ring3 = mkRing();
  const e = H.foes.spawn('bandit', 0, -8, { band: 'duel', spar: ring3, chance: 4 });
  e.target.hit(1, e.x + Math.sin(e.facing), e.z + Math.cos(e.facing), { slow: { k: 0.5, t: 1 }, stun: 0.5, knock: 4 }, TOKEN());
  want(ring3.hits.at(-1)?.open === false && ring3.hits.at(-1)?.fromBehind === false && e.slowK === 1 && e.slowT === 0 && e.stun === 0 && e.kbX === 0 && e.kbZ === 0, `a blow a spar foe parried slowed (${e.slowK}), stunned (${e.stun}) or threw it: a parried art does nothing to it (R44)`);
  want(c.fear > 0 && c.root > 0 && c.burnT > 0, 'the same blow on a foe of the road did not frighten, hold and burn it (the bench’s own control)');
  for (let k = 0; k < 4 * 60; k++) H.foes.update(1 / 60);
  want(b.hp === b.max && ring2.hits.length === 1, `a spar foe lost HP, or a burn called onHit (${ring2.hits.length} calls for one blow)`);
  want(f.hp === f.max && H.log.hurt === 0, 'a spar foe lost HP or hurt him');
}

// --- guard and feint ---
{
  const H = harness({ at: { x: 0, z: 1.2 } });
  const ring = mkRing();
  const f = H.foes.spawn('militia', 0, 0, { band: 'duel', stats: RUNGS[1], look: 'duel-4', spar: ring, chance: 9 });
  for (let n = 0; f.state !== 'windup' && n < 2400; n++) H.foes.update(DT);
  f.guard(1.2);
  want(f.state === 'chase' && f.windup === 0 && f.attack === -1 && f.openLeft === 0, 'guard did not break off the windup in hand');
  const n0 = ring.hits.length;
  want(f.target.hit(1, 0, 1.2, {}, TOKEN()) === false && ring.hits.length === n0, 'a blow landed on a foe stepped back to guard');
  let struckAt = false;
  for (let k = 0; k < 1.15 / DT; k++) {
    H.foes.update(DT);
    if (f.state === 'windup' || f.state === 'strike') struckAt = true;
  }
  const d = Math.hypot(f.x - H.player.pos.x, f.z - H.player.pos.z);
  want(!struckAt && ring.blows === 0, 'a foe at guard wound up or struck');
  want(d > 2.4, `a foe at guard did not back out of his reach (it stands ${d.toFixed(2)} from him)`);
  const off = Math.abs(((Math.atan2(H.player.pos.x - f.x, H.player.pos.z - f.z) - f.facing) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI);
  want(off < 0.3, `a foe at guard turned ${off.toFixed(2)} rad from him (it backs away facing him)`);
  for (let k = 0; k < 0.1 / DT; k++) H.foes.update(DT);
  want(f.guardLeft === 0 && f.target.hit(1, f.x, f.z + 1, {}, TOKEN()) === true && ring.hits.length === n0 + 1, 'its guard did not end when its time was up');
  // feint: a windup broken off, never open, no blow; not winding up, there is nothing to break off
  for (let n = 0; f.state !== 'windup' && n < 4800; n++) H.foes.update(DT);
  want(f.state === 'windup' && f.feint() === true && f.state === 'chase' && f.windup === 0, 'feint did not break off its windup');
  let opened = false;
  let striking = false;
  for (let k = 1; k <= 0.25 / DT; k++) {
    H.foes.update(DT);
    if (f.state === 'strike') striking = true;
    if (k % 6 === 0) {
      f.target.hit(1, f.x, f.z + 1, { knock: 0 }, TOKEN());
      if (ring.hits.at(-1).open) opened = true;
    }
  }
  want(!striking && !opened && ring.blows === 0, 'a feinted windup struck, or left it open');
  want(f.state !== 'windup' && f.feint() === false, 'feint broke off a windup that was not there');
}

// --- THE DUEL'S BALANCE (the district join, R37): a masher and a patient fighter on the hook, at every rung ---
// The ring's own scoring, as club.js keeps it: a blow of his with damage scores when it finds the duelist open, from
// behind or stunned, else it is parried; its blow on him scores for it; after any touch both are untouchable for 1.2 s
// and it steps back to guard (said after the step, never inside foes.js's own: club.js's guardDue). First to three.
// His swing is paced as player.js paces one: one every attackDuration, landing 0.55 into it, and only within his
// reach (attackRange + its body's radius); he moves no faster than a sprint.
{
  const SWING = CONFIG.player.attackDuration;
  const LAND = SWING * 0.55;
  const SPRINT = CONFIG.player.walkSpeed * CONFIG.player.sprintMult;
  const REACH = (f) => CONFIG.player.attackRange + f.target.r; // (his bare hands: no weapon's reach added)
  function duel(stats, way, { chance = 21, late = 0, max = 90 } = {}) {
    const H = harness({ at: { x: 0, z: 1.3 } });
    const out = { me: 0, foe: 0, parried: 0, openBeforeBlow: 0, events: [] };
    let safe = 0;
    let guardDue = false;
    let windupSeen = false; // (since its last windup began: did one of his blows find it open before its blow came?)
    const touch = (side, how) => {
      out[side] += 1;
      out.events.push(`${side}:${how}`);
      safe = 1.2;
      guardDue = true;
    };
    const ring = {
      onHit(info) {
        if (safe > 0 || out.me >= 3 || out.foe >= 3) return;
        if (info.open && windupSeen) out.openBeforeBlow += 1;
        if (info.open || info.fromBehind || info.stunned) touch('me', info.open ? 'open' : info.fromBehind ? 'behind' : 'stunned');
        else out.parried += 1;
      },
      onBlow() {
        windupSeen = false;
        if (safe > 0 || out.me >= 3 || out.foe >= 3) return;
        touch('foe', 'blow');
      },
    };
    const f = H.foes.spawn('militia', 0, 0, { band: 'duel', home: { x: 0, z: 0, r: 3 }, stats, look: 'duel-1', spar: ring, chance });
    const me = H.player.pos;
    let t = 0;
    let pressed = -Infinity;
    let lands = null;
    let openedAt = null; // (the slow fighter's: when the window opened, to come in `late` after it)
    for (let k = 0; k < max / DT && out.me < 3 && out.foe < 3; k++) {
      const was = f.state;
      H.foes.update(DT);
      if (f.state === 'windup' && was !== 'windup') windupSeen = true;
      if (guardDue) {
        guardDue = false;
        f.guard(safe);
      }
      safe = Math.max(0, safe - DT);
      t += DT;
      const open = f.openLeft > 0;
      if (open && openedAt === null) openedAt = t;
      if (!open) openedAt = null;
      const busy = f.state === 'windup' || f.state === 'strike';
      // where he goes: the masher in at arm's length; the patient man just out of its reach (2.15) from its windup
      // to its blow, else in close enough to draw its windup — and to strike it as the window opens. The ROOTED
      // masher never steps: in play each swing roots his feet (player.js), and a masher's swings come back to back
      if (way !== 'rooted') {
        const want2 = way === 'masher' ? 1.3 : busy ? 2.22 : 1.55;
        const dx = me.x - f.x;
        const dz = me.z - f.z;
        const d = Math.hypot(dx, dz) || 1;
        const goX = f.x + (dx / d) * want2;
        const goZ = f.z + (dz / d) * want2;
        const step = Math.hypot(goX - me.x, goZ - me.z);
        const most = SPRINT * DT;
        const kk = step > most ? most / step : 1;
        me.x += (goX - me.x) * kk;
        me.z += (goZ - me.z) * kk;
      }
      const dNow = Math.hypot(me.x - f.x, me.z - f.z);
      // his swing: pressed, then landing LAND later within his reach
      if (lands !== null && t >= lands) {
        lands = null;
        if (Math.hypot(me.x - f.x, me.z - f.z) <= REACH(f)) f.target.hit(1, me.x, me.z, {}, TOKEN());
      }
      const ready = t - pressed >= SWING;
      const swingNow = way === 'masher' || way === 'rooted' ? true : open && t - openedAt >= late - 1e-9 && dNow < REACH(f) - 0.15;
      if (ready && swingNow) {
        pressed = t;
        lands = t + LAND;
      }
    }
    out.result = out.me >= 3 ? 'win' : out.foe >= 3 ? 'loss' : 'none';
    return out;
  }
  const table = [];
  for (const [i, stats] of RUNGS.entries()) {
    const r = i + 1;
    const m = duel(stats, 'masher');
    const p = duel(stats, 'patient');
    table.push(`${r}: masher ${m.result} ${m.me}–${m.foe} (${m.parried} parried), patient ${p.result} ${p.me}–${p.foe}`);
    want(m.openBeforeBlow === 0, `rung ${r}: the masher found it open ${m.openBeforeBlow} times before its blow came (R37)`);
    if (r >= 2) want(m.result === 'loss' || (m.result === 'win' && m.foe >= 2), `rung ${r}: the masher won ${m.me}–${m.foe} (he must lose or scrape it: R37)`);
    want(m.result !== 'none', `rung ${r}: the masher's bout came to no end in 90 s`);
    // (the district join's check) the masher as play makes him, rooted where he stands by his own swings: his
    // parried blows must not push it out of its own reach as it winds up (its blow would fall short, the window
    // open on the miss, and his next swing score — a parried blow is no blow, and throws it back no more)
    const ro = duel(stats, 'rooted');
    table.push(`${r}: rooted masher ${ro.result} ${ro.me}–${ro.foe}`);
    if (r >= 2) want(ro.result === 'loss' || (ro.result === 'win' && ro.foe >= 2), `rung ${r}: the rooted masher won ${ro.me}–${ro.foe} ${JSON.stringify(ro.events)} (he must lose or scrape it: R37)`);
    want(ro.result !== 'none', `rung ${r}: the rooted masher's bout came to no end in 90 s`);
    want(p.result === 'win' && p.foe === 0 && p.events.every((e) => e === 'me:open'), `rung ${r}: the patient fighter ${p.result} ${p.me}–${p.foe} ${JSON.stringify(p.events)} (he must win every rung, untouched)`);
  }
  const slow = duel(RUNGS[0], 'patient', { late: 0.33 });
  want(slow.result === 'win' && slow.foe === 0, `rung 1 is not gentle: a patient fighter a third of a second late lost it ${slow.me}–${slow.foe}`);
  note(`the duel's balance: ${table.join('; ')}; rung 1 by a slow patient fighter: ${slow.result} ${slow.me}–${slow.foe}`);
  balanceNote = `${table.map((x) => x.replace(/ \(\d+ parried\)/, '')).join('; ')}; slow at rung 1 ${slow.result} ${slow.me}–${slow.foe}`;
}

// --- chance (R25): the same chance, the same bout; another, another; and no Math.random at all ---
{
  // (three.js draws Math.random for every object's uuid as it is made: the bodies are made, and the foes' own
  // group, before the count begins; from there on nothing of the foes may draw it)
  const real = Math.random;
  let calls = 0;
  const counted = () => {
    Math.random = () => {
      calls += 1;
      return real();
    };
  };
  const bout = (chance) => {
    const H = harness({ at: { x: 0, z: 1.4 } });
    H.foes.ready('militia', { look: 'duel-3' });
    H.foes.ready('wolf', { seed: 2 });
    counted();
    try {
      const ring = mkRing();
      const f = H.foes.spawn('militia', 0, 0, { band: 'duel', home: { x: 0, z: 0, r: 4 }, stats: RUNGS[2], look: 'duel-3', spar: ring, chance });
      const w = H.foes.spawn('wolf', 30, 0, { home: { x: 30, z: 0, r: 5 }, seed: 2, chance: chance + 1 }); // (at its ease: its wanders)
      const trace = [];
      for (let k = 0; k < 20 * 60; k++) {
        const t = k / 60;
        H.player.pos.set(f.x + Math.sin(t * 0.5) * 1.4, 0, f.z + Math.cos(t * 0.5) * 1.4); // he circles it, close
        if (k % 90 === 0) f.target.hit(1, H.player.pos.x, H.player.pos.z, { knock: 0 }, TOKEN());
        H.foes.update(1 / 60);
        trace.push([f.x, f.z, f.facing, f.state, f.cool, f.windup, w.x, w.z, w.facing, w.state, w.wait]);
      }
      return { trace: JSON.stringify(trace), hits: ring.hits.length, blows: ring.blows, open: ring.hits.filter((h) => h.open).length };
    } finally {
      Math.random = real;
    }
  };
  const A = bout(1234);
  const B = bout(1234);
  const C = bout(999);
  want(calls === 0, `a foe given chance drew Math.random ${calls} times`);
  want(A.trace === B.trace && A.hits === B.hits && A.blows === B.blows, 'the same chance did not play the same bout step for step');
  want(A.trace !== C.trace, 'two chances played the same bout');
  note(`a bout with chance: ${A.blows} blows, ${A.hits} touches (${A.open} open); with another chance ${C.blows} / ${C.hits}`);
  want(A.blows > 3 && A.hits > 10 && A.open > 0, `the bout was hardly one (${A.blows} blows, ${A.hits} touches, ${A.open} open)`);
}
// --- no chance: Math.random drawn exactly as main's foes.js draws it (MAIN_REV) ---
if (!BASE_FOES) skipped += 1;
else {
  const WAY = [[0, 0, 0], [10, 14, 0], [20, -12, 8], [30, 0, -14], [40, 0, -14]]; // (t, x, z): he walks out to them all
  const at = (t) => {
    const i = Math.min(WAY.length - 2, WAY.findIndex((w, j) => t < WAY[j + 1]?.[0]));
    const [t0, x0, z0] = WAY[i];
    const [t1, x1, z1] = WAY[i + 1];
    const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k];
  };
  const melee = (make) => {
    const H = harness({ make, colliders: [{ minX: 6, maxX: 9, minZ: -3, maxZ: 1 }, { x: -5, z: 6, r: 0.8 }] });
    // (every body made ahead, before the count: three.js draws Math.random for each object's uuid as it is made)
    for (let i = 0; i < 4; i++) H.foes.ready('wolf', { seed: i + 1 });
    H.foes.ready('alpha', { seed: 9 });
    H.foes.ready('boar', { seed: 5 });
    for (let i = 0; i < 3; i++) H.foes.ready('bandit', { seed: 11 + i, look: i });
    H.foes.ready('militia', { seed: 3, look: 4 });
    let s = 0x2545f491;
    let drawn = 0;
    const real = Math.random;
    Math.random = () => {
      drawn += 1;
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    try {
      const F = H.foes;
      for (let i = 0; i < 4; i++) F.spawn('wolf', 20 + i, i, { home: { x: 20, z: 0, r: 5 }, band: 'w', seed: i + 1 });
      F.spawn('alpha', 22, 2, { home: { x: 20, z: 0, r: 5 }, band: 'w', seed: 9 });
      F.spawn('boar', 0, -22, { home: { x: 0, z: -22, r: 5 }, band: 'b', seed: 5 });
      for (let i = 0; i < 3; i++) F.spawn('bandit', -18, 8 + i, { home: { x: -18, z: 9, r: 6 }, band: 'k', seed: 11 + i, look: i });
      F.spawn('militia', 1, 1, { side: 'ally', seed: 3, look: 4 });
      const trace = [];
      for (let k = 0; k < 40 * 30; k++) {
        const [x, z] = at(k / 30);
        H.player.pos.set(x, 0, z);
        if (k % 50 === 0) {
          const g = F.list.find((f) => f.side === 'foe' && f.hp > 0 && Math.hypot(f.x - x, f.z - z) < 3);
          if (g) F.hit(g, 2, x, z, {});
        }
        F.update(1 / 30);
        trace.push(drawn, ...F.list.map((f) => [f.kind, f.x, f.z, f.facing, f.state, f.hp, f.cool]));
      }
      return { trace: JSON.stringify(trace), drawn, states: new Set(F.list.map((f) => f.state)) };
    } finally {
      Math.random = real;
    }
  };
  const now_ = melee(FOES.createFoes);
  const then = melee(BASE_FOES.createFoes);
  want(now_.drawn === then.drawn && now_.trace === then.trace, `a fight with no chance drew Math.random ${now_.drawn} times, step by step not as main's foes.js did (${then.drawn})`);
  note(`a fight with no chance: Math.random drawn ${now_.drawn} times now, ${then.drawn} by main's foes.js; states at the end ${[...now_.states]}`);
  want(now_.drawn > 40, `the fight drew Math.random only ${now_.drawn} times: it was hardly one`);
}

// --- the body's cache keeps a string look apart ---
{
  const H = harness();
  H.foes.ready('militia', { seed: 1, look: 'duel-3' });
  H.foes.ready('militia', { seed: 1, look: 0 });
  want(H.foes.waiting() === 2, 'a duelist’s body made ahead shares a key with the militiaman’s');
  const f = H.foes.spawn('militia', 0, 0, { seed: 1, look: 'duel-3', spar: mkRing() });
  want(H.foes.waiting() === 1 && near(f.body.reach, 1.45), 'a duelist did not take the body made ahead for it');
  const g = H.foes.spawn('militia', 3, 0, { seed: 1, look: 0 });
  want(H.foes.waiting() === 0 && near(g.body.reach, 1.6), 'the militiaman did not take his own body made ahead');
}

// ===== THE WORLD, with ascent.js as main.js stands it up =====
const city = await world.martia.load({ fixture: true });
want(!!city && world.colliders.length > oldWorld.length, 'the fixture did not load into the world');
// (his key listener caught as it is set, for the human hand below: R38)
const caught = [];
const addWas = globalThis.addEventListener;
globalThis.addEventListener = (type, fn) => caught.push([type, fn]);
const player = createPlayer(scene, LAYOUT.playerSpawn);
globalThis.addEventListener = addWas;
player.bound = REALM_BOUND;
let spent = 0;
player.trySpend = (n) => {
  spent += n;
  return true;
};
player.tire = () => {};
player.setEnabled(true);
const seen = { toasts: [], captions: [], numbers: 0 };
let camYaw = 0;
const rats = createRats(scene);
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats,
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
  terrainHeight,
  toast: (text) => seen.toasts.push(text),
  caption: (text) => seen.captions.push(text),
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage: () => (seen.numbers += 1),
  runTalk: async () => true,
  talkTo: async () => null,
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  hour: () => 13,
  introductions: false,
  wear,
});
const { foes, arts, arc } = ascent;
const step = (seconds, dt = 1 / 30, each = null) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, world.colliders);
    ascent.update(dt);
    each?.();
  }
};
const put = (x, z) => {
  player.respawn(x, z);
  player.setEnabled(true);
};
const look = (x, z) => {
  const yaw = Math.atan2(x - player.pos.x, z - player.pos.z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
// his training as the masters keep it since the merge (v5's one path is gone: PLAN §3 C): the master of the path
// asked as his mentor, its title, the arts given learned, six empty keys; none for null. A spellcaster in his hand
// (extra.focus) needs a spell learned (state.js focusInHand): the Firebolt is learned with it when none is given.
const setPath = (id, learned = {}, extra = {}) => {
  if (!id) delete st.training;
  else {
    const known = Object.fromEntries(Object.keys(learned).map((a) => [a, '2026-12-07']));
    if (extra.focus && !Object.keys(known).some((a) => P.artById(a)?.path === 'wizard')) known.firebolt = '2026-12-07';
    st.training = { mentor: masterOfPath(id), since: '2026-12-07', title: id, learned: known, keys: [null, null, null, null, null, null] };
    if (extra.focus) st.training.focus = extra.focus;
  }
  S.commit('training');
};
const settle = () => {
  for (let n = 0; player.mode !== 'normal' && n < 300; n++) step(1 / 30);
};
// clear ground near a wanted spot: nothing solid within r
function clearSpot(want_, r) {
  for (let d = 0; d <= 30; d += 1) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const x = want_.x + Math.cos(a) * d;
      const z = want_.z + Math.sin(a) * d;
      if (!BUMP.solidAt(world.colliders, x, z, r)) return { x, z };
      if (d === 0) break;
    }
  }
  return want_;
}
const O = clearSpot(ascent.places().boar, 4); // open ground on the east road, far from the dummy, the yard and the rats
want([...rats.targets, ...ascent.masters.targets, LAYOUT.dummy].every((t) => Math.hypot(t.x - O.x, t.z - O.z) > 20), 'the open ground the bench fights on is near the rats, the yard or the dummy');

// --- a bout of 200 exchanged blows, on open ground and in the fixture's room: no HP moves on either side ---
function bout200(where, duelAt, himAt, { stats = RUNGS[1], look: dl = 'duel-2' } = {}) {
  setPath(null);
  put(himAt.x, himAt.z);
  const ring = mkRing();
  const f = foes.spawn('militia', duelAt.x, duelAt.z, { band: 'duel', home: { x: duelAt.x, z: duelAt.z, r: 2 }, stats, look: dl, spar: ring, chance: 21 });
  const t0 = { taken: worn.taken, landed: worn.landed.length, numbers: seen.numbers };
  let landedSwings = 0;
  let guards = 0;
  let inWall = 0;
  let wentHome = false;
  let told = 0;
  for (let k = 1; ring.hits.length + ring.blows < 200 && k < 30 * 600; k++) {
    step(1 / 30);
    look(f.x, f.z);
    if (k % 24 === 0 && f.state !== 'windup' && f.state !== 'strike' && Math.hypot(f.x - player.pos.x, f.z - player.pos.z) < CONFIG.player.attackRange + f.target.r) {
      if (ascent.swing() > 0) landedSwings += 1;
    }
    // the club's own rule after a touch: the duelist steps back to guard
    if (ring.hits.length > told) {
      told = ring.hits.length;
      if (ring.hits.at(-1).open) {
        f.guard(1.2);
        guards += 1;
      }
    }
    if (BUMP.solidAt(world.colliders, f.x, f.z, -0.05)) inWall += 1;
    if (f.state === 'home') wentHome = true;
  }
  want(ring.hits.length + ring.blows >= 200, `${where}: only ${ring.hits.length + ring.blows} blows were exchanged`);
  want(ring.hits.length > 20 && ring.blows > 20 && guards > 0, `${where}: the bout was one-sided (${ring.hits.length} touches on it, ${ring.blows} on him, ${guards} guards)`);
  want(player.hp === player.maxHp && f.hp === f.max, `${where}: HP moved (his ${player.hp} of ${player.maxHp}, its ${f.hp} of ${f.max})`);
  want(seen.numbers === t0.numbers, `${where}: a damage number was shown over the duelist`);
  want(worn.taken - t0.taken === ring.blows, `${where}: ${ring.blows} blows on him, ${worn.taken - t0.taken} calls of blowTaken`);
  const landed = landedSince(t0.landed);
  want(landed.length === landedSwings && ring.hits.length === landedSwings && landed.every((a) => a.length === 1 && JSON.stringify(a[0]) === '{"kind":"spar"}'), `${where}: ${landedSwings} swings landed, ${ring.hits.length} touches told, ${landed.length} calls of blowLanded (not each { kind: 'spar' })`);
  want(inWall === 0 && !wentHome, `${where}: the duelist stood in a wall ${inWall} steps, or turned for home`);
  want(ring.hits.every((h) => h.art === null), `${where}: a plain swing's touch named an art`);
  note(`${where}: ${ring.hits.length} touches on the duelist (${ring.hits.filter((h) => h.open).length} open), ${ring.blows} on him, ${guards} guards`);
  return f;
}
{
  const f = bout200('on open ground', { x: O.x + 1.6, z: O.z }, O);
  foes.remove(f);
  // in the fixture's room: him by its west end, the duelist in the ring (the room's zone)
  const R = FIXTURE.room;
  const ringZone = FIXTURE.zones.find((z) => z.x0 >= R.x0 && z.x1 <= R.x1 && z.z0 >= R.z0 && z.z1 <= R.z1);
  const duelAt = toWorld((ringZone.x0 + ringZone.x1) / 2, (ringZone.z0 + ringZone.z1) / 2);
  const himAt = toWorld(R.x0 + 1.4, (R.z0 + R.z1) / 2);
  want(world.martia.gap(duelAt.x, duelAt.z) < 0, 'the fixture’s ring is not inside the city');
  const g = bout200('in the fixture’s room', duelAt, himAt, { stats: RUNGS[3], look: 'duel-5' });
  foes.remove(g);
}

// --- under the lintel: a spar foe in the room comes out of its doorway to him ---
{
  const D = FIXTURE.doorway;
  const dw = city.doorways?.find((d) => near(d.x, toWorld(D.mx, D.mz).x) && near(d.z, toWorld(D.mx, D.mz).z));
  want(!!dw?.lintel && dw.lintel.y0 === 2.2, 'the fixture’s doorway has no lintel');
  if (dw) {
    const mid = toWorld(D.mx, D.mz);
    want(!BUMP.solidAt([dw.lintel], mid.x, mid.z, 0.3, 0), 'the doorway’s lintel is solid to a foe on the ground (its floor given)');
    want(BUMP.solidAt([dw.lintel], mid.x, mid.z, 0.3), 'the doorway’s lintel is not solid to an asker that gives no floor (main’s rule; and the bench’s own control: it stands over the doorway)');
    setPath(null);
    const him = toWorld(D.mx - 3, D.mz);
    put(him.x, him.z);
    const ring = mkRing();
    const inRoom = toWorld(FIXTURE.room.x1 - 1.5, D.mz);
    const f = foes.spawn('militia', inRoom.x, inRoom.z, { band: 'duel', home: { x: inRoom.x, z: inRoom.z, r: 1 }, stats: RUNGS[0], look: 'duel-1', spar: ring, chance: 2 });
    let out = Infinity;
    step(8, 1 / 30, () => {
      out = Math.min(out, toMap(f.x, f.z).x);
    });
    note(`under the lintel: the duelist got to map x ${out.toFixed(2)} (the doorway at ${D.mx}), ${ring.blows} blows`);
    want(out < D.mx - 0.6 && ring.blows > 0, `a spar foe in the room did not come out under the lintel to him (it got no farther west than map x ${out.toFixed(2)}; ${ring.blows} blows)`);
    foes.remove(f);
  }
}

// --- no fight in the streets (R17) ---
{
  const gap = (f) => world.martia.gap(f.x, f.z);
  const outside = clearSpot(toWorld(0, 4), 1.5);
  const walkIn = (each) => {
    // he walks north from outside the South Gate, through it and well inside, then waits there
    const a = toWorld(0, -6);
    const b = toWorld(0, -34);
    put(a.x, a.z);
    player.invulnerable = true;
    for (let k = 0; k < 18 * 30; k++) {
      const u = Math.min(1, k / (9 * 30));
      player.teleport(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u);
      step(1 / 30);
      each(k);
    }
    player.invulnerable = false;
  };
  for (const [kind, rouse] of [['wolf', false], ['bandit', true]]) {
    const f = foes.spawn(kind, outside.x, outside.z, { home: { x: outside.x, z: outside.z, r: 3 }, band: `line-${kind}`, seed: 4 });
    let least = Infinity;
    let turned = false;
    walkIn((k) => {
      if (rouse && k % 30 === 0 && f.hp > 0) foes.hit(f, 0.5, player.pos.x, player.pos.z); // (his blows keep it roused)
      least = Math.min(least, gap(f));
      if (f.state === 'home') turned = true;
    });
    note(`a ${kind}${rouse ? ' (roused)' : ''} led toward the gate: nearest ${least.toFixed(2)} from the rect, turned ${turned}`);
    want(turned && least > FOES.CITY_LINE - CONFIG.foes[kind].speed / 30 - 0.05, `a ${kind}${rouse ? ' (roused)' : ''} led toward the gate came ${least.toFixed(2)} from the city's rect${turned ? '' : ' and never turned for home'}`);
    foes.remove(f);
  }
  // an ally follows him in, as ever
  {
    const a = toWorld(0, -6);
    const m = foes.spawn('militia', a.x + 1, a.z, { side: 'ally', seed: 6, look: 2 });
    let least = Infinity;
    walkIn(() => (least = Math.min(least, gap(m))));
    note(`the ally: nearest ${least.toFixed(2)} from the rect`);
    want(least < 0, `the militia did not follow him into the city (the nearest it came was ${least.toFixed(2)} outside)`);
    foes.remove(m);
  }
  // with no cityGap hook nothing turns (the old benches build no city)
  {
    const a = toWorld(0, -6);
    const b = toWorld(0, -34);
    const H = harness({ colliders: world.colliders, groundAt: terrainHeight, at: a });
    const f = H.foes.spawn('wolf', outside.x, outside.z, { home: { x: outside.x, z: outside.z, r: 3 }, band: 'w', seed: 4 });
    let least = Infinity;
    for (let k = 0; k < 18 * 30; k++) {
      const u = Math.min(1, k / (9 * 30));
      H.player.pos.set(a.x + (b.x - a.x) * u, 0, a.z + (b.z - a.z) * u);
      if (k % 30 === 0) H.foes.hit(f, 0.1, H.player.pos.x, H.player.pos.z);
      H.foes.update(1 / 30);
      least = Math.min(least, gap(f));
    }
    note(`with no hook, a wolf: nearest ${least.toFixed(2)} from the rect`);
    want(least < FOES.CITY_LINE, `with no cityGap hook a wolf was turned at the city's line (it came only ${least.toFixed(2)} from the rect)`);
  }
  // the three pieces of work are fought far beyond the line's reach (whole, as ascent.node.mjs proves them)
  for (const id of ['wolves', 'boar', 'bandits']) {
    const A = CONFIG.arc[id];
    const a = ROAD.at(A.at);
    const g = world.martia.gap(a.x + a.dz * A.side, a.z - a.dx * A.side);
    want(g > CONFIG.arc.reach + 10 + FOES.CITY_LINE, `the ${id}' ground is ${g.toFixed(1)} from the city's walls: one of them could be turned at the city's line`);
  }
}

// --- a target from outside (R19) ---
{
  setPath(null);
  put(O.x, O.z);
  const struck = [];
  const post = { x: O.x + 1.1, z: O.z, r: 0.3, top: 1.8, alive: true, hostile: false, hit: (damage) => struck.push(damage) };
  const away = ascent.addTarget(post);
  want(typeof away === 'function', 'addTarget did not hand back a way to take it away');
  look(post.x, post.z);
  const n0 = worn.landed.length;
  ascent.swing();
  want(struck.length === 1 && near(struck[0], player.attackDamage, 1e-12), `the plain swing struck the post ${struck.length} times, for ${struck[0]} (the hand's damage is ${player.attackDamage})`);
  setPath('sword', { whirl: 'x' });
  look(post.x, post.z);
  want(arts.cast(P.artById('whirl')), 'Whirlwind was not cast at the post');
  step(1);
  want(struck.length === 3, `Whirlwind's two blows struck the post ${struck.length - 1} times`);
  want(worn.landed.length === n0, 'a blow on the post wore the blade');
  away();
  settle();
  look(post.x, post.z);
  ascent.swing();
  want(struck.length === 3, 'the post was struck after it was taken away');
  let threw = false;
  try {
    ascent.addTarget({ ...post, hostile: true });
  } catch {
    threw = true;
  }
  want(threw, 'addTarget took a hostile target');
  setPath(null);
}

// --- what the city hides (R26), and the bars (R28) ---
{
  const H = ascent.homeObjects();
  const ids = [...MASTER_ORDER.flatMap((id) => [`${id}-place`, id]), 'foes'];
  want(JSON.stringify(H.map((h) => h.id)) === JSON.stringify(ids), `homeObjects() names ${H.map((h) => h.id)}`);
  const inScene = (o) => {
    for (let p = o; p; p = p.parent) if (p === scene) return true;
    return false;
  };
  want(H.every((h) => h.object?.isObject3D && inScene(h.object)), 'a home object is no Object3D in the scene');
  want(H.at(-1).object === foes.root, 'the foes’ home object is not foes.root');
  put(O.x, O.z);
  const w = foes.spawn('wolf', O.x + 7, O.z, { home: { x: O.x + 7, z: O.z, r: 2 }, band: 'bars', seed: 3 });
  const s = foes.spawn('militia', O.x + 7, O.z + 1.5, { band: 'duel', spar: mkRing(), look: 'duel-1', chance: 1 });
  s.root = 1e9; // (held beside the wolf, in the camera's view)
  want(w.body.group.parent === foes.root && s.body.group.parent === scene, 'a foe spawned is not under the foes’ root, or the spar foe is');
  w.root = 1e9; // (held where it stands, for the camera)
  w.hp = w.max - 2;
  s.target.hit(1, player.pos.x, player.pos.z, {}, TOKEN());
  step(0.1);
  const camera = new THREE.PerspectiveCamera(60, 1.6, 0.1, 500);
  camera.position.set(w.x - 7, terrainHeight(w.x, w.z) + 3, w.z + 0.5);
  camera.lookAt(w.x, terrainHeight(w.x, w.z) + 1, w.z);
  camera.updateMatrixWorld(true);
  const shown = () => {
    ascent.frame(camera);
    return w.bar?.style.display === '';
  };
  want(shown(), 'a wounded foe in view has no bar drawn');
  foes.root.visible = false;
  want(!shown(), 'a bar is drawn over a foe whose root is not visible');
  foes.root.visible = true;
  want(shown(), 'the bar is not drawn again once the root is visible');
  const handle = homeHandle('foes', foes.root);
  handle.show(false);
  want(!shown(), 'a bar is drawn over a foe hidden by homeHandle (by layers)');
  handle.show(true);
  want(shown(), 'the bar is not drawn again once homeHandle shows the root');
  want(!s.bar || s.bar.style.display === 'none', 'a spar foe’s bar is drawn');
  {
    // (the bench's own control: the spar foe stood in the camera's view, marked, as the wolf did)
    const v = new THREE.Vector3(s.x, s.y + 1.8, s.z).project(camera);
    want(s.mark && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1, 'the spar foe was not in view, or not marked, when its bar was looked for');
  }
  foes.remove(w);
  foes.remove(s);
}

// --- wear (R5, R16): blowLanded and blowTaken ---
{
  const kinds = (from) => landedSince(from).map((a) => (a.length === 1 && Object.keys(a[0]).length === 1 ? a[0].kind : '?'));
  // a foe of the road held where it stands, too tough to fall
  const held = (x, z, extra = {}) => {
    const f = foes.spawn('wolf', x, z, { home: { x, z, r: 2 }, band: 'wear', seed: 3, ...extra });
    f.root = 1e9;
    f.hp = f.max = 1e6;
    return f;
  };
  const ahead = (d) => ({ x: O.x + Math.sin(0.4) * d, z: O.z + Math.cos(0.4) * d });
  const fresh = () => {
    arts.reset();
    arts.readyAll();
    put(O.x, O.z);
    player.invulnerable = true; // (their bites are the next part's)
  };
  setPath(null);
  fresh();
  let w = held(ahead(1.3).x, ahead(1.3).z);
  look(w.x, w.z);
  let n = worn.landed.length;
  ascent.swing();
  want(JSON.stringify(kinds(n)) === '["foe"]', `a plain swing on a foe called blowLanded as ${JSON.stringify(kinds(n))}`);
  const w2 = held(ahead(1.3).x + 0.4, ahead(1.3).z - 0.3);
  n = worn.landed.length;
  const both = ascent.swing();
  want(both === 2 && JSON.stringify(kinds(n)) === '["foe"]', `a swing that landed on ${both} foes called blowLanded ${kinds(n).length} times`);
  foes.remove(w2);
  // weapon arts: once a cast, however many of its pieces land
  setPath('sword', { whirl: 'x', storm: 'x' });
  const again = (d) => {
    foes.remove(w);
    const at = ahead(d);
    w = held(at.x, at.z);
    look(w.x, w.z);
  };
  for (const id of ['whirl', 'storm']) {
    fresh();
    again(1.3);
    n = worn.landed.length;
    const hp = w.hp;
    want(arts.cast(P.artById(id)), `${id} was not cast`);
    step(1.6);
    want(w.hp < hp && JSON.stringify(kinds(n)) === '["foe"]', `${id} called blowLanded ${kinds(n).length} times (it should once)`);
  }
  // a weapon piece cast with a focus in hand wears nothing; the same bare-handed does (the bench's own row)
  const BENCH_ART = { id: 'bench-edge', path: 'wizard', slot: 1, level: 1, cost: 1, cooldown: 0, cast: { anim: 'cast', time: 0.3, hands: true }, does: [{ t: 0, kind: 'strike', range: 3, arc: 360, dmg: 1, weapon: true }] };
  for (const focus of ['wand', null]) {
    setPath('wizard', {}, { focus });
    fresh();
    again(1.3);
    n = worn.landed.length;
    const hp = w.hp;
    want(arts.cast(BENCH_ART), `the bench's weapon piece was not cast ${focus ? 'with a wand' : 'bare-handed'}`);
    step(0.4);
    want(w.hp < hp && kinds(n).length === (focus ? 0 : 1), `a weapon piece cast ${focus ? 'with a focus' : 'bare-handed'} called blowLanded ${kinds(n).length} times`);
  }
  // spells, burns, devices: never
  const casts = [
    ['wizard', 'firebolt', 4, 4],
    ['wizard', 'chain', 4, 1.5],
    ['wizard', 'flames', 2, 4],
    ['artificer', 'firepot', 5, 6],
    ['artificer', 'caltrops', 3.2, 4],
    ['artificer', 'snare', 0.9, 2],
    ['artificer', 'springald', 6, 5],
  ];
  for (const [path, id, d, secs] of casts) {
    setPath(path, { [id]: 'x' }, path === 'wizard' ? { focus: 'wand' } : {});
    fresh();
    again(d);
    n = worn.landed.length;
    const hp = w.hp;
    want(arts.cast(P.artById(id)), `${id} was not cast`);
    step(secs);
    want(w.hp < hp && kinds(n).length === 0, `${id} ${w.hp < hp ? `called blowLanded ${kinds(n).length} times` : 'never struck the foe it was cast at'}`);
  }
  foes.remove(w);
  // a rat: { kind: 'rat' }; the dummy: nothing
  setPath(null);
  fresh();
  const rat = rats.targets.find((t) => t.alive);
  if (want(!!rat, 'no rat is alive in the granary')) {
    put(rat.x + 0.7, rat.z);
    look(rat.x, rat.z);
    n = worn.landed.length;
    const hit = ascent.swing();
    want(hit > 0 && JSON.stringify(kinds(n)) === '["rat"]', `a swing at a rat called blowLanded as ${JSON.stringify(kinds(n))} (struck ${hit})`);
  }
  {
    const d = LAYOUT.dummy;
    const spot = clearSpot({ x: d.x + 1.2, z: d.z }, 0.35);
    put(spot.x, spot.z);
    look(d.x, d.z);
    n = worn.landed.length;
    const shown0 = seen.numbers;
    const hit = ascent.swing();
    want(hit > 0 && seen.numbers > shown0 && kinds(n).length === 0, `a swing at the dummy (struck ${hit}) called blowLanded ${kinds(n).length} times`);
  }
  // blowTaken: a bite he feels, once each; none he is past (invulnerable, a ghost); a spar foe's, always
  setPath(null);
  put(O.x, O.z);
  const biter = foes.spawn('wolf', O.x + 0.9, O.z, { home: { x: O.x + 0.9, z: O.z, r: 1 }, band: 'bite', seed: 7 });
  biter.root = 1e9;
  biter.hp = biter.max = 1e6;
  let bites = 0;
  let last = player.hp;
  const t0 = worn.taken;
  step(8, 1 / 30, () => {
    if (player.hp < last) bites += 1;
    last = player.hp;
    if (player.hp < 5) player.hp = last = player.maxHp; // (kept on his feet)
  });
  note(`bites felt ${bites}, blowTaken ${worn.taken - t0}`);
  want(bites > 0 && worn.taken - t0 === bites, `${bites} bites felt, ${worn.taken - t0} calls of blowTaken`);
  for (const flag of ['invulnerable', 'ghost']) {
    put(O.x, O.z);
    player[flag] = true;
    const hp = player.hp;
    const t1 = worn.taken;
    step(4);
    want(player.hp === hp && worn.taken === t1, `a bite turned away (${flag}) called blowTaken ${worn.taken - t1} times`);
    player[flag] = false;
  }
  foes.remove(biter);
  const ring = mkRing();
  put(O.x, O.z);
  player.invulnerable = true;
  const duel = foes.spawn('militia', O.x + 1.3, O.z, { band: 'duel', spar: ring, stats: RUNGS[4], look: 'duel-3', chance: 6 });
  const t2 = worn.taken;
  step(6);
  want(ring.blows > 0 && worn.taken - t2 === ring.blows, `a spar foe's ${ring.blows} blows on a man past harm called blowTaken ${worn.taken - t2} times`);
  want(worn.takenArgs.every((k) => k === 0) && worn.landed.every((a) => a.length === 1), 'a wear hook was called with other arguments than R5 says');
  foes.remove(duel);
  player.invulnerable = false;
  // RULINGS R31 (the integration): a spar foe's blow does not touch him while he is a ghost (a Flash Step) — no
  // onBlow, no blowTaken — as no blow hurts him then; the same duelist touches him again once he is not
  {
    const ring2 = mkRing();
    put(O.x, O.z);
    player.ghost = true;
    const d2 = foes.spawn('militia', O.x + 1.3, O.z, { band: 'duel', spar: ring2, stats: RUNGS[4], look: 'duel-3', chance: 6 });
    const t3 = worn.taken;
    step(6);
    want(ring2.blows === 0 && worn.taken === t3, `a spar foe touched a ghost: ${ring2.blows} blows, ${worn.taken - t3} calls of blowTaken`);
    player.ghost = false;
    player.invulnerable = true;
    step(6);
    want(ring2.blows > 0 && worn.taken - t3 === ring2.blows, `the duelist never touched him once he was no ghost (${ring2.blows} blows)`);
    foes.remove(d2);
    player.invulnerable = false;
  }
}

// --- one art → one onHit, on the real arts; burn, fear, root, turret, trap, zone; the ring's refusal (R24) ---
{
  const near_ = (d) => ({ x: O.x + d, z: O.z });
  const duelist = (ring, d = 1.4) => {
    const f = foes.spawn('militia', near_(d).x, near_(d).z, { band: 'duel', home: { x: near_(d).x, z: near_(d).z, r: 2 }, stats: RUNGS[0], look: 'duel-2', spar: ring, chance: 12 });
    return f;
  };
  const casts = [
    ['sword', 'whirl', {}, 1],
    ['sword', 'storm', {}, 1.6],
    ['wizard', 'chain', { focus: 'wand' }, 1],
    ['wizard', 'spark', { focus: 'wand' }, 1],
    ['wizard', 'push', {}, 1], // (from his bare hand: the sorcerer's in v5, the wizard's since The Five Virtues)
    ['wizard', 'flames', {}, 2.5],
    ['wizard', 'shout', {}, 1],
    ['artificer', 'firepot', {}, 2],
  ];
  for (const [path, id, extra, secs] of casts) {
    setPath(path, { [id]: 'x' }, extra);
    arts.reset();
    arts.readyAll();
    put(O.x, O.z);
    player.invulnerable = true;
    const ring = mkRing();
    const f = duelist(ring, id === 'firepot' ? 4 : 1.4);
    look(f.x, f.z);
    want(arts.cast(P.artById(id)), `${id} was not cast at the duelist`);
    step(secs);
    const art = P.artById(id);
    const scores = art.does.some((p) => (p.dmg ?? 0) > 0 || (p.burst?.dmg ?? 0) > 0);
    want(ring.hits.length === (scores ? 1 : 0) && ring.hits.every((h) => h.art === art), `${id} called onHit ${ring.hits.length} times (it should ${scores ? 'once' : 'never'}), or with another art`);
    want(f.hp === f.max && f.fear === 0 && f.root === 0 && f.burnT === 0, `${id} hurt, frightened, held or burned the duelist`);
    foes.remove(f);
  }
  // with no refusal: the three engines are cast as ever and never touch it
  setPath('artificer', { caltrops: 'x', snare: 'x', springald: 'x', crossbow: 'x', firepot: 'x' });
  arts.reset();
  arts.readyAll();
  put(O.x, O.z);
  player.invulnerable = true;
  const quiet = mkRing();
  const f = duelist(quiet, 6);
  want(arts.ring() === null, 'a spar foe with no refusal is refusing');
  let bolts = 0;
  let slowed = false;
  // the springald set down at his back (the duelist will never stand within a pace of it: in its sights), then
  // the caltrops and the snare in the duelist's way
  for (const [id, away] of [['springald', true], ['caltrops', false], ['snare', false]]) {
    settle();
    look(away ? 2 * player.pos.x - f.x : f.x, away ? 2 * player.pos.z - f.z : f.z);
    want(arts.cast(P.artById(id)), `${id} was refused with no refusal given`);
    step(0.1);
  }
  step(5, 1 / 30, () => {
    bolts = Math.max(bolts, arts.state().bolts);
    if (f.slowK < 1) slowed = true;
  });
  want(quiet.hits.length === 0 && f.root === 0 && !slowed && bolts === 0, `a turret, trap or zone touched the duelist (${quiet.hits.length} touches, root ${f.root}, slowed ${slowed}, ${bolts} quarrels loosed)`);
  want(arts.state().traps === 1 && arts.state().turrets === 1 && arts.state().zones === 1, 'the snare was sprung, or the springald or the caltrops are gone');
  foes.remove(f);
  // with a refusal: refused as 'ring', the very line said, nothing spent, no cooldown; others cast; all three after
  const LINE = 'Hands and steel in the ring. No engines, no snares.';
  arts.reset();
  arts.readyAll();
  put(O.x, O.z);
  const loud = mkRing(LINE);
  const g = duelist(loud, 4);
  want(arts.ring() === LINE, `arts.ring() is ${arts.ring()}`);
  for (const id of ['caltrops', 'snare', 'springald', 'firepot']) { // (the Fire Pot an engine too: RULINGS R31)
    step(3.6); // (a refusal's line is said at most once in 3.5 s)
    settle();
    const art = P.artById(id);
    const said = seen.toasts.length;
    const spent0 = spent;
    want(arts.refusal(art) === 'ring', `${id} in the ring is refused as '${arts.refusal(art)}'`);
    const cast = arts.cast(art);
    const s = arts.state();
    want(cast === false && spent === spent0 && !(id in s.cooling) && s.zones + s.traps + s.turrets === 0 && s.queue === 0, `${id} in the ring: cast ${cast}, ${spent - spent0} spent, cooling ${JSON.stringify(s.cooling)}, something set down`);
    want(seen.toasts.slice(said).includes(LINE), `${id} in the ring: the ring's line was not said (${JSON.stringify(seen.toasts.slice(said))})`);
  }
  for (const id of ['crossbow']) {
    settle();
    look(g.x, g.z);
    want(arts.cast(P.artById(id)) === true, `${id} was refused in the ring`);
    step(0.2);
  }
  foes.remove(g);
  want(arts.ring() === null, 'the ring still refuses once its duelist is gone');
  arts.readyAll();
  for (const id of ['caltrops', 'snare', 'springald', 'firepot']) {
    settle();
    want(arts.cast(P.artById(id)) === true, `${id} is still refused once the duelist is gone`);
    step(0.1);
  }
  arts.reset();
  player.invulnerable = false;
}

// --- every art of the five paths at a spar foe (the merge of origin/main, 2026-12-16: The Five Virtues' arts meet
//     the ring; PLAN §3 A, RULINGS R41 ruling 2) ---
{
  const RINGLESS = new Set(['port', 'fly', 'shift', 'swap', 'thrall', 'decoy']); // (the pieces that leave or hold the bout)
  const LINE = 'Hands and steel in the ring. No engines, no snares.';
  const learnedFor = (art) => [art.path, { [art.id]: 'x' }, art.path === 'wizard' ? { focus: 'wand' } : {}];
  const fresh = () => {
    arts.reset();
    arts.readyAll();
    settle();
    put(O.x, O.z);
    player.invulnerable = true;
  };
  const duelist = (ring, d) => foes.spawn('militia', O.x + d, O.z, { band: 'duel', home: { x: O.x + d, z: O.z, r: 2 }, stats: RUNGS[0], look: 'duel-2', spar: ring, chance: 12 });
  // with no refusal: each cast at most one touch and one wear; nothing done to it
  const rows = [];
  for (const art of P.ARTS) {
    setPath(...learnedFor(art));
    fresh();
    const ring = mkRing();
    const f = duelist(ring, art.does.some((p) => p.burst?.zone !== undefined || p.kind === 'trap') ? 4 : 1.4);
    look(f.x, f.z);
    const n0 = worn.landed.length;
    let threw = null;
    try {
      const cast = arts.cast(art);
      step(3);
      if (art.cast.again && cast) arts.cast(art); // (its own key ends what lasts: a held element let out, a shape put off)
      step(1.5);
    } catch (e) {
      threw = e;
    }
    const landed = landedSince(n0);
    want(!threw, `${art.id} threw at a spar foe: ${threw?.message}`);
    want(ring.hits.length <= 1 && ring.hits.every((h) => h.art === art), `${art.id} touched the spar foe ${ring.hits.length} times in one cast (or named another art)`);
    want(landed.length <= 1 && landed.every((a) => a[0]?.kind === 'spar'), `${art.id} wore the blade ${landed.length} times in one cast`);
    want(f.hp === f.max && f.fear === 0 && f.root === 0 && f.burnT === 0 && !(f.charm > 0) && !(f.sleep > 0) && !f.worn && !f.held, `${art.id} hurt, frightened, held, burned, charmed, slept or took the spar foe`);
    rows.push(`${art.id} ${ring.hits.length}`);
    foes.remove(f);
  }
  note(`every art at a spar foe (its touches): ${rows.join(', ')}`);
  // with a refusal: the engines and the six refused as 'ring' (nothing spent, no cooldown), no other art
  const ringed = [];
  for (const art of P.ARTS) {
    setPath(...learnedFor(art));
    fresh();
    const f = duelist(mkRing(LINE), 4);
    look(f.x, f.z);
    const why = arts.refusal(art);
    const engine = art.does.some((p) => ['turret', 'trap', 'zone'].includes(p.kind) || p.burst?.zone !== undefined);
    const leaves = art.does.some((p) => RINGLESS.has(p.kind));
    want((why === 'ring') === (engine || leaves), `${art.id} with the ring's refusal given is refused as '${why}' (an engine: ${engine}; leaves or holds the bout: ${leaves})`);
    if (why === 'ring') {
      ringed.push(art.id);
      const spent0 = spent;
      const cast = arts.cast(art);
      const s = arts.state();
      want(cast === false && spent === spent0 && !(art.id in s.cooling) && s.queue === 0, `${art.id} in the ring: cast ${cast}, ${spent - spent0} spent, cooling ${JSON.stringify(s.cooling)}`);
    }
    if (art === P.ARTS[0]) want(foes.wear(f) === false, 'foes.wear took the ring’s duelist (RULINGS R41)');
    foes.remove(f);
  }
  for (const id of ['shadowstep', 'flight', 'shapeshift', 'bodyswitch', 'dominate', 'doubles']) want(ringed.includes(id), `${id} is not refused in the ring (RULINGS R41)`);
  note(`refused as 'ring' with a refusal given: ${ringed.join(' ')}`);
  // a sword art cast with a spellcaster in his hand: the blade is worn once (only a spell goes through it)
  setPath('sword', { whirl: 'x', firebolt: 'x' }, { focus: 'wand' });
  want(S.focusInHand() === 'wand', `the wand is not in his hand (${S.focusInHand()})`);
  fresh();
  const w = foes.spawn('wolf', O.x + 1.3, O.z, { home: { x: O.x + 1.3, z: O.z, r: 2 }, band: 'wear', seed: 3 });
  w.root = 1e9;
  w.hp = w.max = 1e6;
  look(w.x, w.z);
  const n = worn.landed.length;
  want(arts.cast(P.artById('whirl')), 'Whirlwind was not cast with the wand in hand');
  step(1.6);
  want(w.hp < w.max && JSON.stringify(landedSince(n).map((a) => a[0]?.kind)) === '["foe"]', `Whirlwind with the wand in hand wore the blade ${landedSince(n).length} times (it should once)`);
  foes.remove(w);
  // the city's peace ends what lasts on him: the hush, false selves, a shape, a flight (arts.js stepLasting)
  setPath('dragic', { hush: 'x', doubles: 'x', shapeshift: 'x', flight: 'x' });
  for (const [id, on, beast] of [
    ['hush', () => !!player.hushed, false],
    ['doubles', () => arts.state().doubles > 0, false],
    ['shapeshift', () => !!player.shaped, true],
    ['flight', () => !!player.aloft, false],
  ]) {
    fresh();
    const b = beast ? foes.spawn('wolf', O.x + 5, O.z, { home: { x: O.x + 5, z: O.z, r: 1 }, band: 'peace', seed: 3 }) : null;
    if (b) {
      b.root = 1e9;
      b.hp = b.max = 1e6;
      look(b.x, b.z);
    }
    const cast = arts.cast(P.artById(id));
    step(1.2);
    const was = on();
    player.peaceful = true;
    step(0.5);
    const after = on();
    player.peaceful = false;
    want(cast && was && !after, `${id}: cast ${cast}, on ${was}, still on in the city's peace ${after}`);
    if (b) foes.remove(b);
  }
  arts.reset();
  player.invulnerable = false;
  setPath(null);
}

// --- the words of a refusal: the place he stands in names it ---
{
  const words = await import('./martia-words.mjs');
  const line = `No arts in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.`;
  want(words.checkLine(line).length === 0, `the city's refusal is not plain speech: ${words.checkLine(line)}`);
  const src = readFileSync(new URL('../../src/ascent/ascent.js', import.meta.url), 'utf8');
  want(src.includes("game.place() === 'campus' ? 'No arts at Highstrand. It is a place of peace.' : `No arts in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.`"), 'ascent.js does not name the place in its refusal as the brief says');
  player.peaceful = true;
  arts.readyAll();
  put(O.x, O.z);
  const said = seen.toasts.length;
  step(3.6);
  arts.cast(P.artById('caltrops'));
  want(seen.toasts.slice(said).includes(line), `a man held peaceful in the village's world was told ${JSON.stringify(seen.toasts.slice(said))}`);
  player.peaceful = false;
}

// --- band 'duel' is no business of arc.js; a spar foe is never felled ---
{
  put(O.x, O.z);
  const before = JSON.stringify(arc.state());
  const said = seen.toasts.length + seen.captions.length;
  const d = foes.spawn('militia', O.x + 9, O.z, { band: 'duel', seed: 2 });
  arc.noticed(d);
  foes.hit(d, 1e4, player.pos.x, player.pos.z);
  step(0.5);
  want(d.hp <= 0 && JSON.stringify(arc.state()) === before && seen.toasts.length + seen.captions.length === said, 'a foe of the band ‘duel’ felled moved the arc, or was spoken of');
  const ring = mkRing();
  const s = foes.spawn('militia', O.x - 9, O.z, { band: 'duel', spar: ring, look: 'duel-1', chance: 3 });
  foes.hit(s, 1e4, player.pos.x, player.pos.z);
  want(s.hp === s.max && s.state !== 'dead', 'a spar foe was felled');
  foes.remove(s);
  foes.clear('duel');
}

// --- the independent check's three (2026-12-07): guard on any foe; a foe whose ground lies within the line; a
//     spar foe of a beast's kind ---
{
  // f.guard makes ANY foe of the men untouchable while it lasts (foes.js's head comment), not a spar foe alone
  const H = harness({ at: { x: 0, z: 1.2 } });
  const b = H.foes.spawn('bandit', 0, 0, { seed: 3 });
  b.guard(0.5);
  want(b.target.hit(5, 0, 1.2, {}, TOKEN()) === false && b.hp === b.max, 'a bandit stepped back to guard was struck all the same');
  for (let k = 0; k < 0.6 / DT; k++) H.foes.update(DT);
  want(b.guardLeft === 0 && b.target.hit(5, 0, 1.2, {}, TOKEN()) === true && b.hp < b.max, 'a bandit’s guard did not end when its time was up');
}
{
  // a hostile foe whose own ground lies within the city's line (a test world's spawn by the gate) stands at its
  // ease: it never notices him from there (before the check: notice → home → notice every step, a snarl each time)
  const told = { sound: 0, noticed: 0, hurt: 0 };
  const byGate = (homeZ, himZ) => {
    const pl = { pos: new THREE.Vector3(0, 0, himZ), hp: 100, maxHp: 100, riding: null, mode: 'normal' };
    const F = FOES.createFoes({
      scene: new THREE.Scene(),
      player: pl,
      colliders: () => [],
      groundAt: () => 0,
      wear,
      cityGap: (x, z) => z - 3, // (the "rect" begins at z 3)
      hooks: { hurt: () => (told.hurt += 1), sound: () => (told.sound += 1), struck() {}, died() {}, noticed: () => (told.noticed += 1), truceBroken() {}, fx: null },
    });
    const w = F.spawn('wolf', 0, homeZ, { home: { x: 0, z: homeZ, r: 2 }, seed: 2, chance: 4 });
    let changes = 0;
    let last = w.state;
    for (let k = 0; k < 600; k++) {
      F.update(1 / 60);
      if (w.state !== last) changes += 1;
      last = w.state;
    }
    return { w, changes };
  };
  const inside = byGate(6, 8); // its ground 3 from the rect, him 5 from it
  want(inside.changes === 0 && inside.w.state === 'ease' && told.sound === 0 && told.noticed === 0 && told.hurt === 0, `a wolf whose ground lies within the city's line did not stand at its ease (${inside.changes} changes of state, ${told.sound} sounds, ${told.noticed} noticed, ${told.hurt} hurts)`);
  const n0 = told.noticed;
  const beyond = byGate(14, 16); // its ground 11 from the rect, him 13: the line is no business of theirs
  want(told.noticed - n0 === 1 && beyond.w.mark === 'player', 'a wolf well beyond the city’s line did not notice him');
}
{
  // a spar foe of a beast's kind (not the club's use, but the hook holds for any): its rush on him is a touch
  const H = harness({ at: { x: 0, z: 8 } });
  const ring = mkRing();
  const t0 = worn.taken;
  const boar = H.foes.spawn('boar', 0, 0, { home: { x: 0, z: 0, r: 3 }, spar: ring, chance: 2 });
  let charged = 0;
  for (let k = 0; k < 20 * 60 && !(charged && ring.blows); k++) {
    H.foes.update(1 / 60);
    if (boar.state === 'charge') charged += 1;
  }
  want(charged > 0 && ring.blows > 0 && H.log.hurt === 0 && worn.taken - t0 === ring.blows, `a spar boar's rush hurt him or was no touch (charged ${charged}, onBlow ${ring.blows}, hurt ${H.log.hurt})`);
}

// ===== THE DUEL BY A HUMAN HAND (RULINGS R38): a patient man at the keys, seeing it late, on every rung =====
// The real player.js (keys held and let go, a roll by a double tap, a swing by F → ascent.swing() as main.js has it),
// the real foes.js through ascent, on the open ground O, scored as club.js scores a bout (first to NUMBERS.touches;
// both untouchable NUMBERS.untouchable after a touch while it steps back to guard; the fifth rung's feint, one windup
// in FEINT.every, from a stream of its own). The hand is scripts/bench/duel-hand.mjs (what he has: no block, the step
// back, the roll, the swing — its head says what each costs and does). Over HAND_SEEDS bouts a cell, at 0, 120, 200
// and 250 ms: rungs 1–3 won every time at 250 ms, rung 4 most times, rung 5 at least one bout in three at 200 and
// at 250 ms; he never leaves the floor (the chalk's 4.8), and no bout comes to no end. The table is printed.
let handNote = '';
{
  const HAND_SEEDS = 8;
  const FLOOR = 4.8; // sites/bar.js RING_R
  const keyDown = caught.filter(([t]) => t === 'keydown').map(([, f]) => f);
  const keyUp = caught.filter(([t]) => t === 'keyup').map(([, f]) => f);
  want(keyDown.length > 0 && keyUp.length > 0, 'the player\'s key listener could not be caught');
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
  // the game's clock as player.js reads a double tap (performance.now), run on with the bouts' own time
  const nowWas = performance.now;
  let simMs = 1e6;
  performance.now = () => simMs;
  const swingWas = player.onAttackSwing;
  player.onAttackSwing = () => ascent.swing(); // (main.js)
  setPath(null);
  arts.reset();
  const mid = clearSpot(O, 6);
  const DT = 1 / 60;
  function bout(r, reaction, seed) {
    const stats = RUNGS[r - 1];
    const out = { me: 0, foe: 0, parried: 0, events: [], off: 0, t: 0 };
    let safe = 0;
    let guardDue = false;
    const touch = (side, how) => {
      out[side] += 1;
      out.events.push(`${side}:${how}`);
      safe = CLUB_NUMBERS.untouchable;
      guardDue = true;
    };
    const done = () => out.me >= CLUB_NUMBERS.touches || out.foe >= CLUB_NUMBERS.touches;
    const hook = {
      onHit(info) {
        if (safe > 0 || done()) return;
        if (info.open || info.fromBehind || info.stunned) touch('me', info.open ? 'open' : info.fromBehind ? 'behind' : 'stunned');
        else out.parried += 1;
      },
      onBlow() {
        if (safe > 0 || done()) return;
        touch('foe', 'blow');
      },
    };
    keys([]);
    put(mid.x - 2.4, mid.z); // (his start bar; its, 2.4 the other side of the middle: bar.js START)
    player.vel.set(0, 0);
    look(mid.x, mid.z);
    const f = foes.spawn('militia', mid.x + 2.4, mid.z, { band: 'duel', home: { x: mid.x, z: mid.z, r: 3 }, stats: { ...stats }, look: `duel-${r}`, spar: hook, chance: 1000 + seed * 37 + r });
    const hand = makeHand({ reaction, rng: makeRng(0x4a7d + seed * 131 + r * 17 + Math.round(reaction * 1000)), ring: { x: mid.x, z: mid.z, r: FLOOR } });
    const feint = { rng: makeRng(0xfe17 + seed * 31 + r), n: 0, pick: -1, inWindup: false, armed: false };
    let t = 0;
    for (let k = 0; k < 150 / DT && !done(); k++) {
      t += DT;
      simMs += DT * 1000;
      hand.frame(t, { foe: f, safe, me: player, keys, attack: () => player.attack(), cam: (y) => (camYaw = y) });
      player.update(DT, camYaw, world.colliders);
      ascent.update(DT);
      if (guardDue) {
        guardDue = false;
        f.guard(safe);
      }
      safe = Math.max(0, safe - DT);
      if (r === 5) {
        // (club.js stepBout: one windup in each run of FEINT.every broken off at FEINT.at of it)
        if (f.state === 'windup' && !f.charge) {
          if (!feint.inWindup) {
            feint.inWindup = true;
            if (feint.n % FEINT.every === 0) feint.pick = Math.floor(feint.rng() * FEINT.every);
            feint.armed = feint.n % FEINT.every === feint.pick;
            feint.n += 1;
          }
          if (feint.armed && f.windup >= FEINT.at && f.feint()) feint.armed = false;
        } else feint.inWindup = false;
      }
      if (Math.hypot(player.pos.x - mid.x, player.pos.z - mid.z) > FLOOR) out.off += 1;
    }
    keys([]);
    foes.remove(f);
    out.t = t;
    out.rolls = hand.stats.rolls;
    out.swings = hand.stats.swings;
    out.result = out.me >= CLUB_NUMBERS.touches ? 'win' : out.foe >= CLUB_NUMBERS.touches ? 'loss' : 'none';
    simMs += 2000;
    return out;
  }
  const table = [`  rung →        ${[1, 2, 3, 4, 5].map((r) => `${r}`.padEnd(15)).join('')}`];
  const wins = {};
  for (const R of REACTIONS) {
    const cells = [];
    for (let r = 1; r <= 5; r++) {
      let won = 0;
      let me = 0;
      let foe = 0;
      let rolls = 0;
      for (let seed = 1; seed <= HAND_SEEDS; seed++) {
        const o = bout(r, R, seed);
        want(o.off === 0, `the hand at ${R * 1000} ms left the floor in rung ${r}'s bout ${seed} (${o.off} steps off it)`);
        want(o.result !== 'none', `the hand at ${R * 1000} ms: rung ${r}'s bout ${seed} came to no end in 150 s (${o.me}–${o.foe})`);
        if (o.result === 'win') won += 1;
        me += o.me;
        foe += o.foe;
        rolls += o.rolls;
      }
      wins[`${R}:${r}`] = won;
      cells.push(`${won}/${HAND_SEEDS} ${me}–${foe}`.padEnd(15));
    }
    table.push(`  ${String(R * 1000).padStart(3)} ms        ${cells.join('')}`);
  }
  const most = (n) => n * 2 > HAND_SEEDS;
  for (const r of [1, 2, 3]) want(wins[`0.25:${r}`] === HAND_SEEDS, `rung ${r} is not won every time at 250 ms (${wins[`0.25:${r}`]}/${HAND_SEEDS}: R38)`);
  want(most(wins['0.25:4']), `rung 4 is not won most times at 250 ms (${wins['0.25:4']}/${HAND_SEEDS}: R38)`);
  for (const R of [0.2, 0.25]) want(wins[`${R}:5`] * 3 >= HAND_SEEDS, `rung 5 is won fewer than one bout in three at ${R * 1000} ms (${wins[`${R}:5`]}/${HAND_SEEDS}: R38)`);
  for (const R of REACTIONS) for (let r = 1; r <= 5; r++) want(wins[`${R}:${r}`] >= wins[`0.25:${r}`], `the hand at ${R * 1000} ms won rung ${r} less often than at 250 ms`);
  console.log(`the duel by a human hand (R38): bouts won of ${HAND_SEEDS} and touches (his–its), by his reaction and the rung (no block in the game; the step back and the roll):\n${table.join('\n')}`);
  handNote = `by a human hand at 250 ms: ${[1, 2, 3, 4, 5].map((r) => `${r}:${wins[`0.25:${r}`]}/${HAND_SEEDS}`).join(' ')}; at 200 ms rung 5 ${wins['0.2:5']}/${HAND_SEEDS}`;
  performance.now = nowWas;
  player.onAttackSwing = swingWas;
  keys([]);
}

// ===== THE SOURCE: with no `wear` given, the two called are gear.js's own =====
{
  want(typeof GEAR.blowLanded === 'function' && GEAR.blowLanded.length === 1 && typeof GEAR.blowTaken === 'function' && GEAR.blowTaken.length === 0, 'gear.js does not export blowLanded(target) and blowTaken()');
  const DEFAULT = 'const GEAR_WEAR = { blowLanded: (target) => blowLanded(target), blowTaken: () => blowTaken() };';
  const IMPORT = "import { blowLanded, blowTaken } from '../state/gear.js';";
  for (const [file, given] of [
    ['src/combat/foes.js', 'cityGap = null, wear = GEAR_WEAR })'],
    ['src/combat/arts.js', 'hooks, wear = GEAR_WEAR })'],
    ['src/ascent/ascent.js', 'const wear = game.wear ?? GEAR_WEAR;'],
  ]) {
    const src = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
    want(src.includes(IMPORT) && src.includes(DEFAULT) && src.includes(given), `${file}: with no wear given, its two are not gear.js's own`);
    // every call of the two goes through `wear` (the default's own two lines aside)
    const bare = src.split('\n').filter((l) => /\bblow(Landed|Taken)\(/.test(l) && !/wear\.blow(Landed|Taken)\(/.test(l) && !l.includes(DEFAULT) && !l.trim().startsWith('//'));
    want(bare.length === 0, `${file} calls gear's hooks past \`wear\`: ${bare.join(' | ')}`);
  }
  const ascentSrc = readFileSync(new URL('../../src/ascent/ascent.js', import.meta.url), 'utf8');
  want((ascentSrc.match(/^ {4}wear,$/gm) ?? []).length === 2, 'ascent.js does not hand the one `wear` to both createFoes and createArts');
}

if (faults.length) {
  console.log(`SPAR: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'} (${checks} checks)`);
  for (const f of faults) console.log(`  · ${f}`);
  process.exit(1);
}
console.log(`all good: ${checks} checks — the ring's hook, its refusal, chance, looks, the city's line, heights, the post, the home objects, the bars and wear; the duel's balance (${balanceNote}); ${handNote}${skipped ? `; ${skipped} BASE comparison${skipped === 1 ? '' : 's'} SKIPPED (no git history: set SPAR_GIT)` : '; every BASE comparison ran'}`);
process.exit(0);
