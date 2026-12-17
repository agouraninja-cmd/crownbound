import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { makeRng } from '../scene/meshUtils.js';
import { blowLanded, blowTaken } from '../state/gear.js';
import { buildFoe, disposeFoe } from './foeMesh.js';
import { pushOut, solidAt, firstRect, rectCorner } from './bump.js';

// The foes of the Ascension (v5), and the militia who stand against them: their
// wits. (Their bodies are src/combat/foeMesh.js; where they are met, and why, is
// src/ascent/arc.js.) One small machine serves them all:
//   at ease about their own ground → someone noticed → the chase → a WARNING held
//   (the wolf crouched, the man's weapon drawn back) → the blow → a breath → again.
// The warning is the point: every blow can be seen coming and stepped out of.
// The boar does not chase: it paws the ground and CHARGES in a straight line, and
// whatever it runs into at the end of that line — a tree, a rock — stuns it.
// A foe loses him once he is well out of its sight, and gives up at CONFIG.arc.leash
// from its own ground (it goes all the way home, and is whole again there) — but
// NOT while a blow of his is fresh (CONFIG.arc.grudge): struck, it and its band
// come for him from farther off — though never past CONFIG.arc.reach. Nothing is
// shot dead from beyond its sight, nor from the far side of its leash, nor from
// behind a house: a foe goes round a wall or a house that stands in its way, and
// one held against the world, getting nowhere, gives him up (wayTo, `stall`).
//
// side 'foe' fights the player and the militia; side 'ally' (the militia) fights
// the foes, and keeps near the player when there is no one to fight.
// Every foe is also a TARGET for the arts (src/combat/arts.js): hit(damage,
// fromX, fromZ, fx, blow) with fx = { knock, stun, slow: { k, t }, burn: { dps, t }, fear, root } and
// blow the token of the swing or cast it came from (arts.js; one swing or cast, one token).
//
// The Five Virtues (2026-12-14) — what the dragic's and the meric's arts ask of them:
//   a MIND: every foe has an XP of its own (CONFIG.minds), which the arts weigh against the man's;
//   fx.sleep (seconds senseless: it drops where it stands, and nothing wakes it sooner), fx.charm
//   (seconds it fights for him: its side is 'ally' meanwhile, `own` what it truly is — and it remembers),
//   fx.kill (run through: it dies of it); `worn` — he wears its body (the Body Switch: its wits are his,
//   and the glue moves it); a LURE (an illusion of him: gone at a touch) is hunted as he is; a man who is
//   `hushed` is noticed only from very near, one who wears a kind's shape (`kin`) not at all by that kind,
//   and one who is `unseen` (in another's body) by nobody.
//
// MARTIA (2026-12-07; CORE-fight's — the master design §3 "The duel's hook", RULINGS R17, R18, R24, R25, R26, R28):
//   createFoes({ scene, player, colliders, groundAt, hooks, cityGap?, wear? })
//     cityGap(x, z)  the WORLD gap to the CITY rect (negative inside; ascent.js hands world.martia.gap). A HOSTILE
//                    foe with no `spar` that comes within CITY_LINE (6) of the rect turns for home as at its
//                    leash's end, and within it notices no one: no fight in Martia's streets. No hook (the old
//                    benches build no city): far away.
//     wear           { blowLanded(target), blowTaken() } — gear.js's own two when not given (a bench hands in
//                    counters). This file calls blowTaken() where a spar foe's blow lands, always.
//   spawn(kind, x, z, { side, home, look, seed, band, name, stats, spar, chance })
//     look    a number (a row of the kind's own looks, as ever) or a STRING naming a row of foeMesh.js's
//             duelists' table ('duel-1' … 'duel-5': DUEL_LOOKS)
//     seed    seeds the BODY only (foeMesh.js; the cache key kind:seed:look), as ever
//     stats   overrides CONFIG.foes[kind]: { ...CONFIG.foes[kind], ...stats } (windup, cooldown, speed, open…)
//     chance  a number: every draw of chance this foe makes (its first facing, its pauses, its cooldown's spread,
//             a wander's spot, a snarl) comes from ONE makeRng(chance) of its own; none: Math.random, as ever
//     spar    { onHit(info), onBlow(), refusal?: string } — a SPAR foe (the ring at the Dented Helm): it takes no
//             damage and deals none. A blow or art of his that lands with damage calls
//             onHit({ open, fromBehind, stunned, art }) — ONCE a swing or cast (its blow token), never for a burn:
//               open        from its BLOW, hit or miss, for stats.open seconds (no stats.open: never open) —
//                           not from the end of its windup: a man who only keeps swinging into its windup is
//                           parried, and its blow lands first (the district join, RULINGS R37: the duel's balance);
//                           a blow or an ART it parries does nothing to it: no throw, no stun, no slow (RULINGS
//                           R43, R44: a parried blow is no blow)
//               fromBehind  struck from more than 100° off its facing — by an ART of his, from where HE stands,
//                           not the point the art strikes from (a Thorn Spear stabs up from under it; RULINGS R44)
//               stunned     it was stunned when the blow came (the stun of an art that LANDED holds it; a parried
//                           art stuns nothing, and a plain blow does not make it flinch: a parried blow is no blow)
//               art         the art's row, or null for the plain swing
//             Its own blow (or rush) that lands on him calls onBlow() (and wear.blowTaken()) and never hurts him —
//             but none while he is a ghost (a Flash Step in hand: player.ghost), as no blow hurts him then (R31). Fear,
//             root and burn do nothing to it; it is no one's but his (no ally seeks it, it seeks no ally); its
//             HP bar is never drawn; its body stays in `scene`, out of the foes' root. arts.js leaves it to
//             blows and spells alone (turrets, traps and zones do not touch it) and, while one stands whose
//             `refusal` is a string, refuses an engine with 'ring' (ascent.js says the words).
//   a foe's own ways (for the ring's rungs, any foe of the men):
//     f.guard(seconds)  it steps back out of his reach to guard: untouchable (a blow on it does not land) and
//                       not striking, for that long; a windup or blow in hand is broken off, its open window shut
//     f.feint()         a windup in hand is broken off (→ true; false if it was not winding up)
//   root               ONE Group holding every foe's body but a spar foe's (ascent.js homeObjects: the city hides it)
//   frame(camera)      draws no bar over a foe whose body is not shown (its own object, or a parent up to the
//                      scene, has visible false or shares no layer with the camera: world.js homeHandle)
//   …and in the merge with The Five Virtues (RULINGS R41): sleep, charm and a thrust's kill do nothing to a spar
//   foe either (sparHit never reaches them); wear(f) refuses it (no Body Switch into the duelist; arts.js mindAt
//   never offers it), and the three bump.js asks of the way (firstRect, solidAt, pushOut) give a spar foe's own
//   floor (f.y), so it walks under a doorway's lintel; every other foe gives none: every collider counts.

const TAU = Math.PI * 2;
const v = new THREE.Vector3();
const turnTo = (now, want, max) => {
  let d = (want - now) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return now + Math.max(-max, Math.min(max, d));
};
const facingOff = (a, b) => {
  let d = Math.abs(a - b) % TAU;
  return d > Math.PI ? TAU - d : d;
};

// The way to (gx, gz), as [x, z] of length 1: straight — unless a wall or a house stands between,
// and then round it, by whichever of its two ends (as the foe sees it) makes the shorter way, and
// on that side for as long as the same thing is in its way. (Looked at five times a second; between,
// it keeps to the corner it was making for.) Round things — a trunk, a post — it slides off as ever.
const CORNERS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
function wayTo(f, gx, gz, solids, dt) {
  if ((f.plan -= dt) <= 0) {
    f.plan = 0.2;
    f.via = null;
    const hit = firstRect(solids, f.x, f.z, gx, gz, f.spar ? f.y : undefined); // (a spar foe: under a lintel)
    if (!hit) f.round = null;
    else {
      // its two ends as the foe sees them: the corners farthest to either hand of the straight way
      const ax = gx - f.x;
      const az = gz - f.z;
      let lo = null;
      let hi = null;
      for (const [sx, sz] of CORNERS) {
        const k = rectCorner(hit.c, sx, sz);
        const a = Math.atan2(ax * (k.z - f.z) - az * (k.x - f.x), ax * (k.x - f.x) + az * (k.z - f.z));
        if (!lo || a < lo.a) lo = { a, sx, sz };
        if (!hi || a > hi.a) hi = { a, sx, sz };
      }
      const pad = f.body.radius + 0.4; // (it makes for a spot clear of the corner)
      const by = (e) => rectCorner(hit.c, e.sx, e.sz, pad);
      let side = f.round?.c === hit.c ? f.round.side : 0;
      if (!side) {
        const length = (k) => Math.hypot(k.x - f.x, k.z - f.z) + Math.hypot(gx - k.x, gz - k.z);
        side = length(by(hi)) <= length(by(lo)) ? 1 : -1;
      }
      f.round = { c: hit.c, side };
      f.via = by(side > 0 ? hi : lo);
    }
  }
  let tx = gx;
  let tz = gz;
  if (f.via) {
    if (Math.hypot(f.via.x - f.x, f.via.z - f.z) < 0.35) f.plan = 0; // (at the corner: it looks again)
    else {
      tx = f.via.x;
      tz = f.via.z;
    }
  }
  const d = Math.hypot(tx - f.x, tz - f.z) || 1;
  return [(tx - f.x) / d, (tz - f.z) / d];
}

// how each kind takes what an art does to it: knock (how far it is thrown), stun and fear (how long)
const WEIGHT = {
  wolf: { knock: 1, stun: 1, fear: 1 },
  alpha: { knock: 0.7, stun: 0.8, fear: 0.6 },
  boar: { knock: 0.2, stun: 0.4, fear: 0.3 },
  bandit: { knock: 0.8, stun: 1, fear: 1 },
  chief: { knock: 0.4, stun: 0.6, fear: 0.35 },
  militia: { knock: 0.8, stun: 1, fear: 0 },
};
const GREAT = { alpha: true, boar: true, chief: true }; // a wider bar over these
// whose shape is whose: a man in a wolf's shape is one of the pack to a wolf and to its leader alike
export const KIN = { wolf: 'wolf', alpha: 'wolf', boar: 'boar', bandit: 'bandit', chief: 'bandit' };
const CRY = { wolf: 'yelp', alpha: 'yelp', boar: 'squeal', bandit: 'oof', chief: 'oof', militia: 'oof' };
const SNARL = { wolf: 'growl', alpha: 'growl', boar: 'grunt', bandit: null, chief: null, militia: null };

export const CITY_LINE = 6; // a hostile foe comes no nearer the CITY rect than this: there it turns for home (RULINGS R17)
const BEHIND = (100 * Math.PI) / 180; // a spar foe struck from more than this off its facing is struck from behind
const OPEN_EPS = 1e-6; // (what is left of an open window after its last step: not open)

// gear.js's own two wear hooks (RULINGS R5, R24), called through its live bindings
const GEAR_WEAR = { blowLanded: (target) => blowLanded(target), blowTaken: () => blowTaken() };

export function createFoes({ scene, player, colliders, groundAt, hooks, cityGap = null, wear = GEAR_WEAR }) {
  // hooks: hurt(amount, x, z, foe) the player struck · sound(name, vol) · struck(foe, amount) a number to show
  //        died(foe) · noticed(foe) the first of a band to see him · fx: the arts' effects kit (dust, sparks)
  const list = [];
  const lures = []; // illusions of him (the dragic's False Selves): { x, z, hp, lure: true, body: { radius } }
  let peace = false; // a truce (the parley at the bandits' camp): nobody looks for a fight while it holds
  const layer = document.createElement('div');
  layer.id = 'foe-bars';
  document.getElementById('hud')?.appendChild(layer);
  // every body but a spar foe's stands in this one group (what the city hides while he is inside the walls)
  const root = new THREE.Group();
  root.name = 'foes';
  scene.add(root);

  const playerFair = () => player.hp > 0 && !player.riding && player.mode !== 'sleep' && !player.unseen;
  // …and to this one's eyes: a man in its own kind's shape is one of its own
  const fairTo = (f) => playerFair() && !(player.kin && KIN[f.kind] === player.kin);
  // a draw of chance for this foe: from its own stream when it was given `chance`, else Math.random as ever
  const rand = (f) => (f.rng ? f.rng() : Math.random());
  // is it within CITY_LINE of the city's walls? (no hook: far away)
  const nearCity = (f) => (cityGap ? cityGap(f.x, f.z) < CITY_LINE : false);
  // a spar foe is open from its blow, hit or miss, for stats.open seconds (R37: no longer from its windup's end)
  const isOpen = (f) => f.openLeft > OPEN_EPS;

  // Bodies made ahead of a muster (src/ascent/arc.js): one is a few milliseconds' work, and a whole
  // band made in the single step he crosses their line would be a frame or two lost just there.
  // spawn() takes the body that is waiting for it, or makes it on the spot.
  const waiting = new Map(); // 'kind:seed:look' → a body nobody wears yet
  const bodyKey = (kind, seed, look) => `${kind}:${seed}:${look}`;
  // → true if this call made one (its caller makes one a step)
  function ready(kind, { seed = 1, look = 0 } = {}) {
    const key = bodyKey(kind, seed, look);
    if (waiting.has(key)) return false;
    waiting.set(key, buildFoe(kind, { seed, look }));
    return true;
  }

  function spawn(kind, x, z, { side = 'foe', home = null, look = 0, seed = 1, band = null, name = null, stats = null, spar = null, chance = null } = {}) {
    // (its numbers: the kind's own, or those over-written by `stats` — the very object when none are)
    const C = stats ? { ...CONFIG.foes[kind], ...stats } : CONFIG.foes[kind];
    const key = bodyKey(kind, seed, look);
    const body = waiting.get(key) ?? buildFoe(kind, { seed, look });
    waiting.delete(key);
    // its own stream of chance, if it was given one (the same bout on the same date plays the same)
    const rng = Number.isFinite(chance) ? makeRng(chance) : null;
    const draw = () => (rng ? rng() : Math.random());
    const f = {
      kind, side, band, name, body, C,
      own: side, // what it truly is (a foe charmed fights on the other side for a while: `side` says which, now)
      xp: CONFIG.minds[kind] ?? 0, // how strong its mind is (weighed against the man's own XP)
      sleep: 0, down: 0, // seconds left senseless, and how far it has gone down (0 on its feet … 1 laid out)
      charm: 0, // seconds left of fighting for him
      worn: false, // he wears this body: nothing here moves it
      x, z, y: groundAt(x, z), facing: draw() * TAU,
      hp: C.hp, max: C.hp,
      home: home ?? { x, z, r: 4 },
      state: 'ease', t: 0, cool: 0.6 + draw(), wander: null, wait: draw() * 2,
      mark: null, // who it is after: the player (the string 'player') or another of the list
      roused: 0, // seconds left of a blow's memory: it does not lose him, nor turn for home, till this runs out
      rally: 0, // seconds left of a fellow's call: it comes to the fight it was told of, though out of its own sight
      windup: 0, attack: -1, struck: false, hurt: 0, dead: 0, gone: 0,
      stun: 0, slowK: 1, slowT: 0, burnDps: 0, burnT: 0, burnTick: 0, fear: 0, fearFrom: null, root: 0,
      kbX: 0, kbZ: 0, pace: 0, charge: null, near: null, bar: null, seen: false, sent: null,
      plan: 0, via: null, round: null, // the way round a wall or a house in its way (wayTo)
      stall: 0, turned: false, // seconds held against something solid and getting nowhere; tried the other way
      dodge: 0, // on its way home and stepping round him: the side it steps to (1 or -1), until it is past him
      rng, // its own stream of chance, or null (Math.random)
      spar: spar ?? null, // the ring's hook (above), or null
      openLeft: 0, // seconds it stays open after its blow, hit or miss (C.open, counted down: a spar foe's onHit says so)
      guardLeft: 0, // seconds left of stepping back to guard (f.guard): untouchable, not striking
      sparred: spar ? new WeakSet() : null, // the blows (arts.js tokens) that have already called onHit
    };
    body.group.position.set(x, f.y, z);
    body.group.rotation.y = f.facing;
    (spar ? scene : root).add(body.group); // (a spar foe stands in the city: it is not hidden with the rest)
    // the solid things about its ground, found once (a foe never goes far from home)
    f.near = colliders().filter((c) => {
      const cx = c.x ?? (c.minX + c.maxX) / 2;
      const cz = c.z ?? (c.minZ + c.maxZ) / 2;
      return Math.hypot(cx - f.home.x, cz - f.home.z) < CONFIG.arc.leash + 22;
    });
    // as a thing the arts can strike
    f.target = {
      get x() {
        return f.x;
      },
      get z() {
        return f.z;
      },
      r: body.radius,
      top: body.height,
      hostile: true,
      foe: f,
      kind,
      great: !!GREAT[kind], // (the pack's leader, the boar, the chief: no thrust kills these outright)
      get xp() {
        return f.xp;
      },
      get hp() {
        return f.hp;
      },
      // held fast or senseless: it cannot step out of a thrust
      get held() {
        return f.root > 0 || f.sleep > 0;
      },
      get alive() {
        return f.hp > 0;
      },
      hit: (damage, fromX, fromZ, fx, blow) => hit(f, damage, fromX, fromZ, fx, blow),
    };
    if (spar) f.target.spar = spar; // (arts.js: turrets, traps and zones leave it be; its refusal is the ring's)
    // the ring's two ways (any foe of the men may be asked them)
    f.guard = (seconds) => guard(f, seconds);
    f.feint = () => feint(f);
    list.push(f);
    return f;
  }

  // ---------- the ring's ways ----------
  // stepped back to guard: untouchable and not striking for `seconds` (a blow in hand is broken off)
  function guard(f, seconds) {
    if (f.hp <= 0) return;
    f.guardLeft = Math.max(f.guardLeft, seconds);
    f.windup = 0;
    f.attack = -1;
    f.charge = null;
    f.openLeft = 0;
    if (f.state === 'windup' || f.state === 'strike' || f.state === 'charge') f.state = 'chase';
  }
  // a windup broken off before its end: no blow comes of it, and it was never open
  function feint(f) {
    if (f.state !== 'windup' || f.charge || f.hp <= 0) return false;
    f.state = 'chase';
    f.windup = 0;
    f.t = 0;
    f.cool = Math.max(f.cool, 0.3); // (a breath, and it may wind up again)
    return true;
  }

  function remove(f) {
    f.body.group.removeFromParent();
    disposeFoe(f.body);
    f.bar?.remove();
    const i = list.indexOf(f);
    if (i >= 0) list.splice(i, 1);
  }

  // ---------- a blow lands on one of them ----------
  function hit(f, damage, fromX, fromZ, fx = {}, blow = null) {
    if (f.hp <= 0) return false;
    if (f.guardLeft > 0) return false; // (stepped back to guard, f.guard: the blow does not land — any foe so asked)
    if (f.spar) return sparHit(f, damage, fromX, fromZ, fx ?? {}, blow);
    if (peace && damage > 0) {
      // a blow struck under a truce ends it, for everyone
      peace = false;
      hooks.truceBroken?.(f);
    }
    const W = WEIGHT[f.kind];
    if (fx.kill) damage = Math.max(damage, f.hp); // (run through, held fast: it dies of it)
    f.hp -= damage;
    if (damage > 0) {
      f.hurt = 1;
      f.body.flash();
    }
    const dx = f.x - fromX;
    const dz = f.z - fromZ;
    const d = Math.hypot(dx, dz) || 1;
    const kb = (fx.knock ?? (damage > 0 ? 3 : 0)) * W.knock;
    // senseless: it drops where it stands, whatever it was about
    if (fx.sleep) {
      f.sleep = Math.max(f.sleep, fx.sleep);
      quiet(f);
      f.roused = 0;
      f.rally = 0;
      f.fear = 0;
    }
    // its mind taken: for a while it fights for him (and its fellows, and the militia, see it so)
    if (fx.charm && f.own === 'foe' && f.hp > 0) {
      f.charm = Math.max(f.charm, fx.charm);
      if (f.side !== 'ally') {
        f.side = 'ally';
        quiet(f);
        f.roused = 0;
        f.rally = 0;
        f.fear = 0;
        f.sleep = 0;
        forgotten(f);
        if (f.bar) f.bar.classList.add('friend');
        hooks.charmed?.(f, true);
      }
    }
    f.kbX += (dx / d) * kb;
    f.kbZ += (dz / d) * kb;
    if (fx.stun) f.stun = Math.max(f.stun, fx.stun * W.stun);
    // a plain blow makes a common foe flinch (and lose the blow it was winding up); the great ones —
    // the pack's leader, the boar, the bandits' chief — take it and come on: only a stun stops theirs
    else if (damage > 0 && f.state !== 'charge' && !GREAT[f.kind]) f.stun = Math.max(f.stun, 0.12 * W.stun);
    if (fx.root) {
      f.root = Math.max(f.root, fx.root * (f.kind === 'boar' ? 0.5 : 1)); // (the great boar breaks out in half the time)
      // held fast is held: a rush that runs into a snare ends in it, and so does one it was pawing the ground for
      if (f.state === 'charge' || (f.state === 'windup' && f.charge)) {
        f.state = 'chase';
        f.charge = null;
        f.windup = 0;
        f.cool = Math.max(f.cool, f.C.cooldown);
      }
    }
    if (fx.slow) {
      f.slowK = Math.min(f.slowK, fx.slow.k);
      f.slowT = Math.max(f.slowT, fx.slow.t);
    }
    if (fx.burn) {
      f.burnDps = Math.max(f.burnDps, fx.burn.dps);
      f.burnT = Math.max(f.burnT, fx.burn.t);
    }
    if (fx.fear && W.fear > 0 && f.sleep === 0) {
      f.fear = Math.max(f.fear, fx.fear * W.fear);
      f.fearFrom = { x: fromX, z: fromZ };
      f.roused = 0; // (fright drives the last blow from its mind: one that runs far enough has lost him, as ever)
      f.rally = 0;
      f.windup = 0;
      f.attack = -1;
      if (f.state !== 'charge') f.state = 'chase';
    }
    // struck from out of the blue, it knows who did it (fx.by: the militiaman whose blow it was; else him)
    const by = fx.by ?? 'player';
    if (f.side === 'foe' && !f.mark && f.sleep === 0 && markAlive(by)) notice(f, by);
    // ...and a blow of HIS that drew blood is not forgotten in a breath, by it or by its band: for a
    // while they will not lose him for being far off, and no leash turns them home (update, below)
    if (f.side === 'foe' && damage > 0 && by === 'player' && playerFair()) {
      for (const g of list) {
        if (g.side !== 'foe' || (g !== f && g.hp <= 0) || !(g === f || (f.band && g.band === f.band))) continue;
        g.roused = CONFIG.arc.grudge;
        if (!g.mark && g.hp > 0 && g.sleep === 0) notice(g, 'player');
      }
    }
    if (damage > 0) hooks.sound(CRY[f.kind], 0.8);
    if (f.hp <= 0) die(f);
    return true;
  }

  // A blow of his on a SPAR foe (the ring): no HP moves and no cry; it is thrown back, stunned and slowed as any
  // militiaman by a blow it does NOT parry (one it parries does nothing to it at all: below), never feared, rooted
  // or burned, never made to flinch (a parried blow is no blow), and no truce is broken. A blow that carries damage
  // tells the ring — once a swing or cast (its token), never a burn's tick (burns never reach a spar foe). Stepped
  // back to guard, it is untouchable: the blow does not land (→ false).
  function sparHit(f, damage, fromX, fromZ, fx, blow) {
    // what the blow found, before it is applied (a stun this blow brings is not one it was struck in). His blow is
    // from the side HE stands on, as the ring's rule says (data/club.js: from its front, it parries; behind it, it
    // is touched). His swing comes from where he stands; an ART of his strikes from a point of its own, and that point
    // has no say: a Thorn Spear stabs up under it from its very spot, a star of Starfall or the burst of Binding
    // Vines' seeds may fall at its back as it comes on at him. Before, that point decided it: a Thorn Spear thrown at
    // its face scored "from behind" or was parried by the way it faced, and a man who kept back and threw Binding
    // Vines at it from its front won every rung, nearly always 3–0 (the CLUB2 checker's kiter). (Every blow on it is
    // his: no ally seeks it and the ring refuses a body taken; another's is judged where it comes from, as before.)
    const his = !!blow?.art && (fx.by ?? 'player') === 'player';
    const sideX = his ? player.pos.x : fromX;
    const sideZ = his ? player.pos.z : fromZ;
    const info = {
      open: isOpen(f),
      fromBehind: facingOff(Math.atan2(sideX - f.x, sideZ - f.z), f.facing) > BEHIND,
      stunned: f.stun > 0,
      art: blow?.art ?? null,
    };
    const W = WEIGHT[f.kind];
    const dx = f.x - fromX;
    const dz = f.z - fromZ;
    const d = Math.hypot(dx, dz) || 1;
    // A blow it PARRIES (one that carries damage, from its front, while it is neither open nor stunned) does not
    // throw it back: a parried blow is no blow. Otherwise a man who only keeps striking pushes it out of its own
    // reach as it winds up (his feet rooted by each swing, its feet still in the windup), its blow falls short, the
    // window opens on the miss, and his next strike scores: a masher beat rungs 1–3 3–0 untouched (the district
    // join's check, RULINGS R37). An ART is parried as a swing is (RULINGS R43, review gap1-1: a wizard who never
    // moved and threw Spark whenever he might won rungs 1–4 36–0 untouched, each parried bolt throwing it back), and
    // every later piece of a cast it parried is parried too (a stone of the Unseen Hand, a cut of the Whirlwind).
    // A parried art does NOTHING ELSE to it either (RULINGS R44: no stun, no slow): a stunned duelist is open
    // (DESIGN §6), so a stun from a parried Force Push or Chain Lightning opened it to the next art that was ready,
    // and a wizard who cast whichever stunning art was ready won rungs 1–3 outright. Only a stun that LANDED (a blow
    // from behind, in its opening, or while it reels) holds it. A blow it does not parry throws it back by its own
    // knock, or 3 if it draws blood — one with no damage and no knock of its own (the Commanding Shout) moves it no
    // more than it moves a militiaman on the road (hit, above).
    const parried = (blow && f.parriedBlows?.has(blow)) || (damage > 0 && !info.open && !info.fromBehind && !info.stunned);
    if (parried && blow) (f.parriedBlows ??= new WeakSet()).add(blow);
    if (!parried) {
      const kb = (fx.knock ?? (damage > 0 ? 3 : 0)) * W.knock;
      f.kbX += (dx / d) * kb;
      f.kbZ += (dz / d) * kb;
      if (fx.stun) f.stun = Math.max(f.stun, fx.stun * W.stun);
      if (fx.slow) {
        f.slowK = Math.min(f.slowK, fx.slow.k);
        f.slowT = Math.max(f.slowT, fx.slow.t);
      }
    }
    if (!f.mark && playerFair()) notice(f, 'player');
    if (damage > 0 && !(blow && f.sparred.has(blow))) {
      if (blow) f.sparred.add(blow);
      f.spar.onHit(info);
    }
    return true;
  }

  // whatever it was about, it lets it be (senseless, or its mind taken)
  function quiet(f) {
    f.mark = null;
    f.windup = 0;
    f.attack = -1;
    f.charge = null;
    if (f.state !== 'dead') f.state = 'ease';
  }
  // …and nobody goes on hunting it for what it was a moment ago
  function forgotten(f) {
    for (const g of list) if (g.mark === f) g.mark = null;
  }
  // its mind is its own again: a dazed moment, and then it remembers who took it
  function uncharm(f) {
    f.charm = 0;
    if (f.side === f.own) return;
    f.side = f.own;
    quiet(f);
    forgotten(f);
    if (f.bar) f.bar.classList.remove('friend');
    if (f.hp > 0) {
      f.stun = Math.max(f.stun, 1);
      f.roused = CONFIG.arc.grudge;
      hooks.charmed?.(f, false);
    }
  }

  function die(f) {
    if (f.side !== f.own) {
      f.side = f.own; // (it dies as what it was: its band's own, and counted so)
      f.charm = 0;
    }
    f.hp = 0;
    f.state = 'dead';
    f.dead = 0.001;
    f.windup = 0;
    f.attack = -1;
    f.charge = null;
    hooks.died(f);
  }

  function notice(f, mark) {
    f.mark = mark;
    if (f.state === 'ease' || f.state === 'home') {
      f.state = 'chase';
      if (SNARL[f.kind]) hooks.sound(SNARL[f.kind], 0.7);
    }
    if (!f.seen) {
      f.seen = true;
      hooks.noticed(f);
      // one of a band sees him: the band knows — and comes, though the fight is out of its own sight (else a
      // bandit set upon at the edge of the camp, or a wolf at the edge of the clearing, fought alone)
      for (const g of list) {
        if (g === f || !g.band || g.band !== f.band || g.side !== f.side || g.mark || g.hp <= 0) continue;
        g.rally = CONFIG.arc.rally;
        notice(g, mark);
      }
    }
  }

  const markPos = (m) => (m === 'player' ? player.pos : m);
  const markAlive = (m) => (m === 'player' ? playerFair() : m && m.hp > 0);
  const markRadius = (m) => (m === 'player' ? 0.35 : m.body.radius);

  // who should this one be after? the nearest it can see of the other side
  function seek(f) {
    if (peace && !f.spar) return null; // (a truce on the road is no business of the ring's)
    // within the city's line a hostile foe notices no one (RULINGS R17): one whose own ground lies there (a test
    // world's spawn by the gate) stands at its ease, rather than notice him, turn for home and notice him again
    // every step, a snarl each time
    if (f.side === 'foe' && !f.spar && nearCity(f)) return null;
    let best = null;
    let near = f.C.notice;
    if (f.side === 'foe') {
      if (fairTo(f)) {
        const d = Math.hypot(player.pos.x - f.x, player.pos.z - f.z);
        // (unheard — the dragic's Hush — he is noticed only from a share of that distance)
        if (d < near * (player.hushed > 0 ? player.hushed : 1)) {
          near = d;
          best = 'player';
        }
      }
      // an illusion of him is as good a quarry as he is
      for (const l of lures) {
        if (l.hp <= 0) continue;
        const d = Math.hypot(l.x - f.x, l.z - f.z);
        if (d < near) {
          near = d;
          best = l;
        }
      }
      for (const g of list) {
        if (f.spar) break; // (a spar foe is his alone: it seeks no ally)
        if (g.side !== 'ally' || g.hp <= 0) continue;
        const d = Math.hypot(g.x - f.x, g.z - f.z);
        if (d < near - 0.5) {
          near = d;
          best = g;
        }
      }
    } else {
      for (const g of list) {
        if (g.side !== 'foe' || g.hp <= 0 || g.spar || g.worn) continue; // (no ally seeks a spar foe, nor the body he wears)
        const d = Math.hypot(g.x - f.x, g.z - f.z);
        if (d < near) {
          near = d;
          best = g;
        }
      }
    }
    return best;
  }

  function strikeMark(f) {
    const m = f.mark;
    if (!markAlive(m)) return;
    const p = markPos(m);
    const dx = p.x - f.x;
    const dz = p.z - f.z;
    const d = Math.hypot(dx, dz);
    if (d > f.body.reach + markRadius(m) + 0.35) return; // stepped out of it
    if (facingOff(Math.atan2(dx, dz), f.facing) > 1.05) return; // ...or round behind it
    if (f.spar) {
      // the ring: a touch on him, never a hurt (the ring hears of it first, then gear's wear); none while he is a
      // ghost (a Flash Step), as no blow hurts him then (RULINGS R31)
      if (m === 'player' && !player.ghost) {
        f.spar.onBlow();
        wear.blowTaken();
      }
    } else if (m === 'player') hooks.hurt(f.C.damage, f.x, f.z, f);
    else if (m.lure) pop(m);
    else hit(m, f.C.damage, f.x, f.z, { knock: 2.5, by: f });
    if (f.kind === 'bandit' || f.kind === 'chief' || f.kind === 'militia') hooks.sound('clash', 0.6);
  }

  // an illusion touched: it was never there
  function pop(l) {
    if (l.hp <= 0) return;
    l.hp = 0;
    hooks.lureGone?.(l);
  }

  // ---------- each step ----------
  function update(dt) {
    for (let i = lures.length - 1; i >= 0; i--) if (lures[i].hp <= 0) lures.splice(i, 1);
    for (let i = list.length - 1; i >= 0; i--) {
      const f = list[i];
      const C = f.C;
      f.hurt = Math.max(0, f.hurt - dt * 3.2);

      if (f.worn && f.state !== 'dead') {
        // he wears this body (the Body Switch): where it goes and what it does are his (wear(), below)
        f.stun = f.root = f.fear = f.sleep = 0;
        f.y = groundAt(f.x, f.z);
        f.body.group.position.set(f.x, f.y, f.z);
        f.body.group.rotation.y = f.facing;
        f.body.update(dt, { speed: f.pace, windup: 0, attack: f.attack, hurt: f.hurt, dead: 0, alert: true });
        continue;
      }

      if (f.state === 'dead') {
        f.dead = Math.min(1, f.dead + dt / 0.8);
        f.gone += dt;
        f.body.update(dt, { speed: 0, dead: f.dead, hurt: f.hurt });
        if (f.gone > (f.side === 'ally' ? 2.2 : 7)) remove(f);
        continue;
      }

      // what the arts have left on it
      f.stun = Math.max(0, f.stun - dt);
      f.root = Math.max(0, f.root - dt);
      f.fear = Math.max(0, f.fear - dt);
      if (f.slowT > 0 && (f.slowT -= dt) <= 0) f.slowK = 1;
      if (f.burnT > 0) {
        f.burnT -= dt;
        f.burnTick -= dt;
        if (f.burnTick <= 0) {
          f.burnTick += 0.5;
          const burn = f.burnDps * 0.5;
          f.hp -= burn;
          f.hurt = Math.max(f.hurt, 0.5);
          hooks.struck(f, burn, true);
          if (f.hp <= 0) {
            die(f);
            continue;
          }
        }
        if (f.burnT <= 0) f.burnDps = 0;
      }
      f.cool = Math.max(0, f.cool - dt);
      f.roused = Math.max(0, f.roused - dt);
      f.rally = Math.max(0, f.rally - dt);
      f.openLeft = Math.max(0, f.openLeft - dt);
      f.guardLeft = Math.max(0, f.guardLeft - dt);
      f.t += dt;
      f.sleep = Math.max(0, f.sleep - dt);
      f.down += ((f.sleep > 0 ? 1 : 0) - f.down) * Math.min(1, dt * (f.sleep > 0 ? 6 : 3));
      if (f.charm > 0 && (f.charm -= dt) <= 0) uncharm(f);
      // one of his own kind's shape is no quarry (unless his blow is fresh in its mind)
      if (f.mark === 'player' && f.roused === 0 && playerFair() && !fairTo(f)) f.mark = null;

      let dirX = 0;
      let dirZ = 0;
      let speed = 0;
      let face = null;
      let backing = false; // stepping back to guard: it walks backward, facing him
      const homeD = Math.hypot(f.x - f.home.x, f.z - f.home.z);
      // What is solid to it: the things about its own ground, found once — or, for one drawn out
      // past its leash by a fresh blow (and for an ally, who goes where he leads), all the world's.
      const solids = f.side === 'ally' || homeD > CONFIG.arc.leash ? colliders() : f.near;

      // No fight in Martia's streets (RULINGS R17): a hostile foe about its business (not at its ease, not
      // going home) that comes within CITY_LINE of the city's walls gives him up and turns for home, as at its
      // leash's end. The ring's spar foe is the one exception; the militia (allies) keep their own rules.
      if (f.side === 'foe' && !f.spar && f.state !== 'home' && f.state !== 'ease' && nearCity(f)) {
        f.state = 'home';
        f.mark = null;
        f.roused = 0;
        f.rally = 0;
        f.windup = 0;
        f.attack = -1;
        f.charge = null;
        f.fear = 0;
      }

      if (f.mark && !markAlive(f.mark)) {
        // A man who takes to the saddle in the middle of a fight has left it. They let a rider
        // be, as ever — and go back to their own ground and lick their wounds, as they do when
        // he outruns them: he does not rest in the saddle and step down to foes still bleeding.
        if (f.mark === 'player' && f.side === 'foe' && player.riding && player.hp > 0) {
          f.state = 'home';
          f.windup = 0;
          f.attack = -1;
          f.charge = null;
        }
        f.mark = null;
      }
      if (peace && f.mark && !f.spar) {
        // the truce: whatever it was about, it lets it be
        f.mark = null;
        f.windup = 0;
        f.attack = -1;
        f.charge = null;
        f.state = 'ease';
      }
      if (f.sleep === 0 && f.state !== 'home' && f.state !== 'charge' && f.state !== 'windup' && f.state !== 'strike') {
        // (who it is after is looked at again each step: the nearest of the other side)
        const m = seek(f);
        if (m && m !== f.mark) notice(f, m);
        // (out of its sight and well beyond: it loses him — unless his blow is still fresh, or its fellows' call)
        else if (!m && f.mark && f.side === 'foe' && f.roused === 0 && f.rally === 0 && Math.hypot(markPos(f.mark).x - f.x, markPos(f.mark).z - f.z) > C.notice * 1.7) f.mark = null;
      }

      if (f.sleep > 0) {
        // senseless: laid out where it stood, and nothing of it stirs
        quiet(f);
      } else if (f.stun > 0) {
        // reeling: it does nothing — and a blow it was winding up is lost
        f.windup = 0;
        f.attack = -1;
        if (f.state === 'windup' || f.state === 'strike' || f.state === 'charge') {
          f.state = 'chase';
          f.charge = null;
          f.cool = Math.max(f.cool, 0.5);
        }
      } else if (f.fear > 0 && f.fearFrom) {
        // broken: it runs from what frightened it
        const dx = f.x - f.fearFrom.x;
        const dz = f.z - f.fearFrom.z;
        const d = Math.hypot(dx, dz) || 1;
        dirX = dx / d;
        dirZ = dz / d;
        speed = C.speed * 0.9;
      } else if (f.guardLeft > 0 && f.state !== 'home') {
        // stepped back to guard (f.guard): it faces him and backs out of his reach, and strikes at nothing
        if (f.state !== 'chase') f.state = 'chase';
        const m = f.mark && markAlive(f.mark) ? f.mark : null;
        if (m) {
          const p = markPos(m);
          const dx = p.x - f.x;
          const dz = p.z - f.z;
          const d = Math.hypot(dx, dz) || 1;
          face = Math.atan2(dx, dz);
          if (d < f.body.reach + markRadius(m) + 1.0) {
            dirX = -dx / d;
            dirZ = -dz / d;
            speed = C.speed * 0.55;
            backing = true;
          }
        }
      } else if (f.state === 'home') {
        // gone too far from its own ground: all the way back before it will look at him again
        const dx = f.home.x - f.x;
        const dz = f.home.z - f.z;
        if (homeD < 2) {
          f.state = 'ease';
          f.hp = f.max; // ...and it has licked its wounds
          f.seen = false;
        } else {
          [dirX, dirZ] = wayTo(f, f.home.x, f.home.z, solids, dt);
          // (he stands in its way: it steps round him, half aside, rather than press at his back for good —
          // and once it has begun to, it keeps on until it is well clear of him: a step that took it only just
          // clear, then turned it back at him, held it there for good, a wolf against a trunk at his side)
          const ox = player.pos.x - f.x;
          const oz = player.pos.z - f.z;
          const ahead = ox * dirX + oz * dirZ;
          const aside = ox * dirZ - oz * dirX;
          if (ahead > 0 && ahead < (f.dodge ? 2.5 : 2) && Math.abs(aside) < f.body.radius + (f.dodge ? 1.2 : 0.6)) {
            if (!f.dodge) f.dodge = (aside >= 0 ? -1 : 1) * (f.turned ? -1 : 1); // (the side he is not on — or, held there, the other)
            const k = f.dodge;
            const sx = dirX + k * dirZ;
            const sz = dirZ - k * dirX;
            const n = Math.hypot(sx, sz);
            dirX = sx / n;
            dirZ = sz / n;
          } else f.dodge = 0;
          speed = C.speed * 0.8;
        }
      } else if (f.state === 'windup') {
        // the warning, held: it does not move, and turns only a little with him
        const p = markPos(f.mark ?? 'player');
        face = Math.atan2(p.x - f.x, p.z - f.z);
        f.windup = Math.min(1, f.t / C.windup);
        if (f.t >= C.windup) {
          f.windup = 0;
          if (f.kind === 'boar' && f.charge) {
            f.state = 'charge';
            f.t = 0;
            f.charge.left = C.run;
            f.charge.hit = new Set();
            f.charge.dx = Math.sin(f.facing);
            f.charge.dz = Math.cos(f.facing);
            hooks.sound('grunt', 1);
          } else {
            f.state = 'strike';
            f.t = 0;
            f.attack = 0;
            f.struck = false;
          }
        }
      } else if (f.state === 'strike') {
        f.attack = Math.min(1, f.t / 0.36);
        if (!f.struck && f.attack >= 0.5) {
          f.struck = true;
          f.openLeft = C.open ?? 0; // (open from its blow, hit or miss, for C.open: R37)
          strikeMark(f);
        }
        if (f.t >= 0.36) {
          f.attack = -1;
          f.state = 'chase';
          f.cool = C.cooldown * (0.85 + rand(f) * 0.3);
        }
      } else if (f.state === 'charge') {
        // the boar's rush: a straight line, and it stops for nothing but what it cannot move
        const ch = f.charge;
        dirX = ch.dx;
        dirZ = ch.dz;
        speed = C.charge;
        ch.left -= speed * dt;
        const everyone = [...(playerFair() ? ['player'] : []), ...lures.filter((l) => l.hp > 0), ...list.filter((g) => g.side !== f.side && g.hp > 0)];
        for (const m of everyone) {
          if (ch.hit.has(m)) continue;
          const p = markPos(m);
          if (Math.hypot(p.x - f.x, p.z - f.z) > f.body.radius + markRadius(m) + 0.35) continue;
          ch.hit.add(m);
          if (f.spar) {
            // (a spar foe deals no hurt, whatever its kind: its rush on him is a touch, as its blow is — and none
            // while he is a ghost: R31)
            if (m === 'player' && !player.ghost) {
              f.spar.onBlow();
              wear.blowTaken();
            }
          } else if (m === 'player') hooks.hurt(C.damage, f.x - ch.dx, f.z - ch.dz, f);
          else if (m.lure) pop(m);
          else hit(m, C.damage, f.x, f.z, { knock: 6, by: f });
        }
        const ahead = solidAt(solids, f.x + ch.dx * (f.body.radius + 0.25), f.z + ch.dz * (f.body.radius + 0.25), 0, f.spar ? f.y : undefined);
        if (ahead || ch.left <= 0) {
          f.state = 'chase';
          f.charge = null;
          f.cool = C.cooldown;
          if (ahead) {
            // headlong into something solid: it stands dazed — the moment to strike
            f.stun = 1.6;
            hooks.sound('thud', 1);
            hooks.fx?.dust(f.x + ch.dx * 0.6, f.y, f.z + ch.dz * 0.6, 8, 1.6, 0.8);
          }
        }
      } else if (f.state === 'chase' && f.mark) {
        const p = markPos(f.mark);
        const dx = p.x - f.x;
        const dz = p.z - f.z;
        const d = Math.hypot(dx, dz) || 1;
        const reach = f.body.reach + markRadius(f.mark);
        face = Math.atan2(dx, dz);
        if (homeD > CONFIG.arc.reach && f.side === 'foe') {
          // as far as any grudge carries it: it gives him up and goes back, whole — it is not to be held
          // at this line and struck from beyond it, nor led on in among the Foregate's houses
          f.state = 'home';
          f.mark = null;
          f.roused = 0;
          f.rally = 0;
          f.hp = f.max;
        } else if (homeD > CONFIG.arc.leash && f.side === 'foe' && f.roused === 0) {
          f.state = 'home';
          f.mark = null;
        } else if (f.kind === 'boar' && f.cool === 0 && d < 13 && d > 2.4 && f.root === 0) {
          // far enough off for a run at him
          f.state = 'windup';
          f.t = 0;
          f.charge = {};
          hooks.sound('grunt', 0.8);
        } else if (d < reach * 0.92 && f.cool === 0) {
          f.state = 'windup';
          f.t = 0;
          f.charge = null;
          if (SNARL[f.kind] && rand(f) < 0.5) hooks.sound(SNARL[f.kind], 0.5);
        } else if (d > reach * 0.8) {
          [dirX, dirZ] = wayTo(f, p.x, p.z, solids, dt);
          // waiting on its next blow it does not stand in his face: it comes on slower
          speed = C.speed * (f.cool > 0 && d < reach * 2.2 ? 0.35 : 1);
        }
      } else if (f.sleep > 0) {
        f.state = 'ease';
      } else if (f.side === 'ally') {
        // no one to fight: the militia keep near the man they came with
        const dx = player.pos.x - f.x;
        const dz = player.pos.z - f.z;
        const d = Math.hypot(dx, dz) || 1;
        if (d > 4.2) {
          [dirX, dirZ] = wayTo(f, player.pos.x, player.pos.z, solids, dt);
          speed = d > 9 ? C.speed : C.prowl * 1.6;
        } else {
          face = Math.atan2(dx, dz) + Math.PI; // looking outward, the way he looks
        }
        f.state = 'ease';
      } else if (homeD > CONFIG.arc.leash && !f.sent && !peace) {
        // out past its leash with no one to fight — it lost him out there, or ran from a fright: it goes
        // home as from a chase given up, and is whole there (it used to amble back as it was, hurt for good)
        f.state = 'home';
      } else {
        // at ease about its own ground: a few paces, a stand, a few more
        f.state = 'ease';
        f.wait -= dt;
        // (under a truce nobody sets off on a prowl: the chief, come out to talk, stands where he was sent)
        if (f.wait <= 0 && !f.sent && !peace) {
          f.wait = 2.5 + rand(f) * 4;
          const a = rand(f) * TAU;
          const r = Math.sqrt(rand(f)) * f.home.r;
          f.wander = { x: f.home.x + Math.cos(a) * r, z: f.home.z + Math.sin(a) * r };
        }
        if (f.wander) {
          const dx = f.wander.x - f.x;
          const dz = f.wander.z - f.z;
          const d = Math.hypot(dx, dz);
          if (d < 0.5) {
            f.wander = null;
            if (f.sent) {
              // where it was sent: it stands there a while (and for as long as a truce holds)
              f.sent = null;
              f.wait = 6;
            }
          } else {
            dirX = dx / d;
            dirZ = dz / d;
            speed = f.sent ?? C.prowl;
          }
        }
      }

      if (f.root > 0 && f.state !== 'charge') speed = 0; // held fast in a snare
      speed *= f.slowK;
      // (a blow broken off before it lands — a stun, a guard, a feint — never opens it: the window opens AT the blow)

      // it goes where it is going, thrown by what has just struck it
      const x0 = f.x;
      const z0 = f.z;
      f.x += (dirX * speed + f.kbX) * dt;
      f.z += (dirZ * speed + f.kbZ) * dt;
      f.kbX *= Math.max(0, 1 - dt * 7);
      f.kbZ *= Math.max(0, 1 - dt * 7);
      // not through one another, nor through him
      for (const g of list) {
        if (g === f || g.hp <= 0) continue;
        const dx = f.x - g.x;
        const dz = f.z - g.z;
        const m = f.body.radius + g.body.radius;
        const d2 = dx * dx + dz * dz;
        if (d2 < m * m && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const push = (m - d) * 0.5;
          f.x += (dx / d) * push;
          f.z += (dz / d) * push;
        }
      }
      if (f.state !== 'charge') {
        const dx = f.x - player.pos.x;
        const dz = f.z - player.pos.z;
        const m = f.body.radius + 0.3;
        const d2 = dx * dx + dz * dz;
        if (d2 < m * m && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          f.x += (dx / d) * (m - d);
          f.z += (dz / d) * (m - d);
        }
      }
      // (an ally is not kept to the ground it fell in on — it goes where he leads — so it is held
      // out of everything in the world, not only what stood about that spot: six men at most)
      const pressed = pushOut(solids, f, f.body.radius, f.spar ? f.y : undefined); // (a spar foe stands on its floor: a lintel is over it)
      f.y = groundAt(f.x, f.z);
      // Held against something solid and getting nowhere (a corner the way round does not find, two
      // houses close together): first the other way round; and at the last a foe gives him up and
      // goes home, whole — it is not to be held there and struck from behind it — or, on its way
      // home and out of his sight, is home. (Each kind keeps on as it was while it gets anywhere.)
      if (speed > 0.5 && !backing && (f.state === 'chase' || f.state === 'home' || f.side === 'ally')) {
        const got = Math.hypot(f.x - x0, f.z - z0);
        if (pressed && got < speed * dt * 0.3) f.stall += dt;
        else if (got > speed * dt * 0.6 && (f.stall = Math.max(0, f.stall - dt)) === 0) f.turned = false;
        if (f.stall >= 1.5 && !f.turned) {
          f.dodge = -f.dodge; // (stepping round him, it steps round the other way)
          f.turned = true;
          if (f.round) f.round.side = -f.round.side;
          f.plan = 0;
        }
        if (f.stall >= 4) {
          f.stall = 0;
          f.turned = false;
          f.round = null;
          if (f.side === 'foe' && f.state === 'chase') {
            f.state = 'home';
            f.mark = null;
            f.roused = 0;
            f.rally = 0;
            f.hp = f.max;
          } else if (f.side === 'foe' && Math.hypot(player.pos.x - f.x, player.pos.z - f.z) > C.notice * 1.7) {
            f.x = f.home.x;
            f.z = f.home.z;
            f.y = groundAt(f.x, f.z);
            f.state = 'ease';
            f.hp = f.max;
            f.seen = false;
          }
        }
      } else {
        f.stall = 0;
        f.turned = false;
      }

      if (speed > 0.05 && !backing) face = Math.atan2(dirX, dirZ);
      if (face !== null) f.facing = turnTo(f.facing, face, (f.state === 'windup' ? 2.2 : f.state === 'charge' ? 0 : 9) * dt);
      f.pace += (speed - f.pace) * Math.min(1, dt * 10);
      f.body.group.position.set(f.x, f.y, f.z);
      f.body.group.rotation.y = f.facing;
      f.body.update(dt, {
        speed: f.pace,
        windup: f.windup,
        attack: f.attack,
        hurt: f.hurt,
        dead: f.down * 0.94, // (senseless: down as the dead go down, and up again when it wakes)
        alert: !!f.mark || f.side === 'ally',
      });
    }
  }

  // ---------- the bars over them: drawn each frame, after the camera has settled ----------
  // Is this body shown to that camera? Not if it, or anything it stands in up to the scene, is set
  // invisible or kept on no layer the camera sees (world.js homeHandle hides by LAYERS: RULINGS R28).
  function shownTo(obj, camera) {
    for (let o = obj; o; o = o.parent) {
      if (!o.visible || !o.layers.test(camera.layers)) return false;
    }
    return true;
  }

  function frame(camera) {
    for (const f of list) {
      // (a spar foe's bar is never drawn: the ring scores touches, not blood)
      const show = !f.spar && f.hp > 0 && (f.hp < f.max || f.mark || f.charm > 0) && shownTo(f.body.group, camera);
      if (!show) {
        if (f.bar) f.bar.style.display = 'none';
        continue;
      }
      if (!f.bar) {
        f.bar = document.createElement('div');
        f.bar.className = `foe-bar${f.side === 'ally' ? ' friend' : ''}${GREAT[f.kind] ? ' great' : ''}`;
        f.bar.innerHTML = '<i></i>';
        layer.appendChild(f.bar);
      }
      v.set(f.x, f.y + f.body.height + 0.28, f.z).project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) {
        f.bar.style.display = 'none';
        continue;
      }
      f.bar.style.display = '';
      f.bar.style.transform = `translate(${Math.round((v.x * 0.5 + 0.5) * window.innerWidth)}px, ${Math.round((-v.y * 0.5 + 0.5) * window.innerHeight)}px)`;
      f.bar.firstChild.style.width = `${Math.max(0, Math.round((f.hp / f.max) * 100))}%`;
    }
  }

  return {
    list,
    root, // the one Group every body but a spar foe's stands in (ascent.js homeObjects)
    spawn,
    remove,
    hit,
    update,
    frame,
    // every living foe (not the militia, nor one that fights for him just now, nor the body he wears) as a
    // target for the arts
    targets: () => list.filter((f) => f.side === 'foe' && f.hp > 0 && !f.worn).map((f) => f.target),
    // (by what each truly is: a foe whose mind he holds is still one of its band, and no militiaman)
    alive: (band, side = 'foe') => list.filter((f) => f.own === side && f.hp > 0 && (!band || f.band === band)),
    // ----- The Five Virtues: what the dragic's and the meric's arts ask -----
    // an illusion of him set down (the dragic's False Selves): hunted as he is, gone at a touch. Its owner
    // moves it (x, z) and ends it (hp = 0).
    lure(x, z) {
      const l = { x, z, hp: 1, lure: true, body: { radius: 0.35 } };
      lures.push(l);
      return l;
    },
    lures: () => lures.filter((l) => l.hp > 0),
    // those who fight beside him (the militia, a mind he holds) within a round are mended by so much
    mend(x, z, radius, amount) {
      let n = 0;
      for (const f of list) {
        if (f.side !== 'ally' || f.hp <= 0 || f.hp >= f.max || Math.hypot(f.x - x, f.z - z) > radius + f.body.radius) continue;
        f.hp = Math.min(f.max, f.hp + amount);
        n++;
      }
      return n;
    },
    // He wears this one's body (the Body Switch): its wits stop, nothing takes it for a target of his, and
    // its owner (src/combat/arts.js) moves it — x, z, facing, pace, attack. unwear() gives it back: where
    // he left it, a dazed moment, and it remembers.
    wear(f) {
      if (f.hp <= 0 || f.spar) return false; // (never the ring's duelist: RULINGS R41)
      uncharm(f);
      quiet(f);
      f.worn = true;
      f.roused = f.rally = f.fear = f.sleep = f.stun = f.root = 0;
      f.pace = 0;
      return true;
    },
    unwear(f) {
      if (!f.worn) return;
      f.worn = false;
      f.attack = -1;
      forgotten(f);
      if (f.hp > 0) {
        f.state = 'ease';
        f.stun = Math.max(f.stun, 1.5);
        f.roused = CONFIG.arc.grudge;
      }
    },
    // a blow struck BY the body he wears, on one of its fellows: they know which of them did it
    turnOn(f, victim) {
      for (const g of list) {
        if (g === f || g.hp <= 0 || g.side !== 'foe' || g.sleep > 0) continue;
        if (g === victim || (victim.band && g.band === victim.band)) notice(g, f);
      }
    },
    byTarget: (t) => t?.foe ?? null,
    clear(band = null) {
      for (const f of [...list]) if (!band || f.band === band) remove(f);
    },
    ready,
    // bodies made ahead and never worn are let go (they were never drawn: nothing of theirs is held)
    forget() {
      waiting.clear();
    },
    waiting: () => waiting.size,
    // a truce called or ended (src/ascent/arc.js, the parley): while it holds nobody seeks a fight
    truce(on) {
      peace = !!on;
    },
    truced: () => peace,
    // one of them told to walk to a spot, at a pace of its own (under a truce: the chief comes out to talk)
    send(f, x, z, pace) {
      f.wander = { x, z };
      f.sent = pace;
      f.state = 'ease';
    },
    arrived: (f) => !f.sent,
    // broken and running: from that spot, for that long (its owner takes it away after)
    flee(f, fromX, fromZ, seconds) {
      f.fear = seconds;
      f.fearFrom = { x: fromX, z: fromZ };
      f.mark = null;
      f.windup = 0;
      f.attack = -1;
      f.charge = null;
      f.state = 'chase';
    },
    showBars(on) {
      layer.style.display = on ? '' : 'none';
    },
  };
}
