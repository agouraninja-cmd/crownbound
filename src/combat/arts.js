import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { getState, getTraining, mentorId, pathPower, focusInHand, knowsWizardArt, keysOf } from '../state/state.js';
import { ARTS, FOCI, artById, rankStep } from '../state/paths.js';
import { RIG } from '../player/playerMesh.js';
import { solidAt, angleBetween, rectOnLine, pushOut } from './bump.js';

// The arts of the Four Paths, carried out (v5; The Four Masters). src/state/paths.js
// says what each art is; this is what happens in the world when he does one: the
// blow struck, the bolt flown, the fire left burning, the trap that waits.
//
// Each master teaches him his own path's arts (One Kind Each), and he carries any six he has
// learned on the keys 1–6 (state.js keysOf, set on the Character page). Each art
// strikes with ITS OWN path's virtue (pathPower(art.path)): a sword art grows with
// Athleticism whoever casts it, a spell with Wisdom.
//
// A TARGET is anything an art can strike — a rat, the dummy, a pell in a master's
// yard, a wolf: { x, z, r, top, alive, hostile, hit(damage, fromX, fromZ, fx), y? },
// where fx carries what else the blow does: { knock, stun, slow: { k, t }, burn: {
// dps, t }, fear, root }. `hostile` marks what fights back: an art turns itself on
// those first, and only they spring a snare. `y`, if it has one, is the floor it
// stands on: a target on another storey is not struck (two storeys: Dame Idonea's).
//
// The ground is asked from a height (groundAt(x, z, fromY) — the floor at or under
// that height): what is laid near him from his own feet, a bolt from the floor it
// was loosed on. The walls are asked on that floor too (bump.js, its last argument).
//
// Nothing here is paid for with coin and nothing here pays XP: an art costs
// stamina, waits out its cooldown, and is only as strong as the real deeds
// behind its own virtue.

const P = CONFIG.player;
const TAU = Math.PI * 2;
const v3 = new THREE.Vector3();

// a target is struck only from its own floor, or near it (a leap, a cut that lifts him)
const STOREY = 2;
// the Falling Cut (F in the air) and the Spark (F with a spellcaster): never on a key
const FALLING = ARTS.find((a) => a.slot === 'air');
const SPARK = ARTS.find((a) => a.slot === 'basic');

export function createArts({ player, fx, targets, colliders, groundAt, peaceAt = () => null, roomAt = () => null, camYaw, hooks }) {
  // hooks: struck(target, damage, art) · used(art) · sound(name, k) · shake(k)
  //        blocked(why, art, { key, line }) — art null for an empty key ('empty'); line: a place's own
  //          word for its peace ('peace' from peaceAt — none for Highstrand's, which is player.peaceful)
  //        tip(out) → the shown implement's end, or null
  //        show(item, seconds) — something must be in his hand for a cast: an implement drawn for it
  //          ('crossbow'), or 'weapon' (a sword art cast with a spellcaster in hand borrows his weapon);
  //          show(null, 0) when that is over. showing() says what it is, meanwhile.
  // groundAt(x, z, fromY) — the floor at (x, z) at or under fromY · peaceAt(x, y, z) → a line, or null
  // roomAt(x, y, z) — the room ({ id }) of a man whose feet are there, or null out of doors (insides.roomAt): a pot
  //   thrown in a room comes down in it (none given: everywhere is out of doors)
  let clock = 0;
  const cooling = {}; // art id → { left, total }
  const queue = []; // pieces of the cast in hand, waiting for their moment
  const bolts = [];
  const dashes = [];
  const cones = [];
  const zones = [];
  const traps = [];
  const turrets = [];
  const rains = [];
  const stars = [];
  let wardLeft = 0;
  let plunge = null; // a Falling Cut on its way down: { burst, power, art }
  let ghostLeft = 0;
  let showItem = null; // what a cast wants in his hand while it lasts (see hooks.show), and for how long
  let showLeft = 0;
  let peaceLine = null; // the place's word, when its peace refused the last art

  const rank = () => getState().rank;
  const px = () => player.pos.x;
  const pz = () => player.pos.z;
  const feet = () => player.pos.y;
  const here = (x, z) => groundAt(x, z, feet() + 0.5); // the floor under what is laid near him
  const fwd = (yaw = player.facing) => [Math.sin(yaw), Math.cos(yaw)];
  // what stands to be struck from a floor (his own, or a bolt's, a device's …): on it, or within a storey of it
  const live = (floorY) => targets().filter((t) => t.alive && (t.y === undefined || Math.abs(t.y - floorY) <= STOREY));
  // …and is in the open from (ax, az) on that floor: no wall, shut door or fence between (bump.js rectOnLine — the
  // round things, a post, a trunk, a man, hide nothing). A blast, a cut, a fan of fire or a chain of lightning does
  // not pass through a wall any more than a bolt does: not a house's in the village, nor a master's shut hall.
  const clear = (ax, az, t, floorY = feet()) => rectOnLine(colliders(), ax, az, t.x, t.z, floorY) < 0;

  // ---------- where an art is aimed ----------
  // Where the camera looks — and, if a foe stands within a little of that line,
  // straight at it (the nearest to the line; what fights back before what does not).
  // Only one he can see: never one behind a wall.
  function aim(range = CONFIG.paths.aimRange) {
    const base = camYaw() + Math.PI;
    let best = null;
    let score = Infinity;
    for (const t of live(feet())) {
      const dx = t.x - px();
      const dz = t.z - pz();
      const d = Math.hypot(dx, dz);
      if (d > range + t.r || d < 0.2) continue;
      const off = angleBetween(Math.atan2(dx, dz), base);
      if (off > CONFIG.paths.aimCone || !clear(px(), pz(), t)) continue;
      const s = off * 9 + d * 0.12 + (t.hostile ? 0 : 4);
      if (s < score) {
        score = s;
        best = t;
      }
    }
    return best ? { yaw: Math.atan2(best.x - px(), best.z - pz()), target: best } : { yaw: base, target: null };
  }

  // ---------- how hard it lands ----------
  // a piece's damage: its own number × the weapon in hand (a blow of steel) or his
  // rank (spells, devices and sorcery) × the power of the cast. A trained man's arm adds to
  // whatever weapon he holds (CONFIG.paths.edge): his steel matters, and so does he.
  // (Every weapon piece is a sword art's, or the plain swing's — and edge comes with a mentor.)
  const edge = () => (mentorId() ? CONFIG.paths.edge[rank()] ?? 0 : 0);
  const damageOf = (piece, power) => (piece.dmg ?? 0) * (piece.weapon ? player.attackDamage + edge() : CONFIG.paths.rankPower[rank()] ?? 1) * power;
  const fxOf = (piece) => ({ knock: piece.knock, stun: piece.stun, slow: piece.slow, burn: piece.burn, fear: piece.fear, root: piece.root });

  function land(target, damage, fromX, fromZ, effects, art) {
    if (!target.alive) return false;
    const dealt = target.hit(damage, fromX, fromZ, effects);
    if (dealt === false) return false;
    hooks.struck(target, damage, art);
    return true;
  }

  // ---------- where a bolt leaves from ----------
  function handAt(i, out) {
    player.mesh.group.updateWorldMatrix(true, true);
    return player.mesh.arms[i].fore.localToWorld(out.set(0, -RIG.forearm, 0));
  }
  function origin(from, out) {
    if (from === 'tip' && hooks.tip(out)) return out;
    if (from === 'off') return handAt(0, out);
    if (from === 'weapon') {
      const [sx, sz] = fwd();
      return out.set(px() + sx * 0.7, player.pos.y + 0.85, pz() + sz * 0.7);
    }
    return handAt(1, out);
  }

  // ---------- the pieces ----------

  // a blow struck about him: everything alive within its reach and arc
  function strike(piece, power, art) {
    const reach = piece.range + (piece.weapon ? Math.max(0, player.attackReach - P.attackRange) : 0);
    const half = ((piece.arc ?? 360) * Math.PI) / 360;
    let hit = 0;
    for (const t of live(feet())) {
      const dx = t.x - px();
      const dz = t.z - pz();
      if (Math.hypot(dx, dz) > reach + t.r) continue;
      if (half < Math.PI && angleBetween(Math.atan2(dx, dz), player.facing) > half) continue;
      if (!clear(px(), pz(), t)) continue;
      if (land(t, damageOf(piece, power), px(), pz(), fxOf(piece), art)) hit++;
    }
    if (piece.arc === 360) fx.ring(px(), player.pos.y + 0.5, pz(), 0.5, reach, 0.22, 0xf4f8ff, 0.45);
    if (piece.lift) player.launch(piece.lift);
    return hit;
  }

  // carried forward fast, cutting whatever he passes
  function dash(piece, power, art) {
    const [sx, sz] = fwd();
    const speed = piece.dist / piece.dur;
    player.carry(sx * speed, sz * speed, piece.dur);
    dashes.push({ piece, power, art, left: piece.dur + 0.04, hit: new Set() });
    if (piece.ghost) {
      player.ghost = true;
      ghostLeft = piece.dur + 0.12;
    }
  }

  // (ox, oz: where the one who looses it stands — him, or a springald; floor: the floor that one stands on,
  //  which the bolt keeps as it flies: its ground and its walls are that floor's)
  function launchBolt(spec, power, art, { x, y, z, yaw, target, from, ox = x, oz = z, floor = feet() }) {
    // loosed (or thrown) by a hand that reaches past a wall he is pressed against: it is born on his side of it
    const wall = rectOnLine(colliders(), ox, oz, x, z, floor);
    if (wall >= 0) {
      const keep = Math.max(0, wall - 0.06);
      x = ox + (x - ox) * keep;
      z = oz + (z - oz) * keep;
    }
    let a = yaw;
    if (spec.spread) a += (Math.random() - 0.5) * 2 * spec.spread;
    let range = spec.range;
    const g = groundAt(x, z, floor + 0.5);
    const b = {
      spec, power, art, x, y, z, dx: Math.sin(a), dz: Math.cos(a), left: range, gone: 0, floor,
      h: y - g, // its height over the ground, kept as it flies (the land is not level)
      wantH: target ? Math.min(Math.max(target.top * 0.6, 0.3), 1.1) : Math.max(0.55, Math.min(y - g, 1.0)),
      hit: new Set(), pierce: spec.pierce ?? 0, from, trailT: 0,
      room: spec.lob ? roomAt(ox, floor, oz)?.id ?? null : null, // (the room a pot is thrown in — none out of doors)
    };
    if (spec.lob) {
      // thrown high: it comes down where it was aimed, or at the end of its reach
      const want = target ? Math.hypot(target.x - x, target.z - z) : range;
      b.left = Math.max(2.5, Math.min(range, want));
      b.total = b.left;
    }
    const L = fx.lookOf(spec.look);
    if (spec.look === 'crescent') {
      b.mesh = fx.takeCrescent(spec.radius * 1.15);
      b.mesh.rotation.set(0.12, a, 0.18);
    } else if (spec.look === 'quarrel' || spec.look === 'heavy') {
      b.mesh = fx.quarrel(spec.look === 'heavy');
      b.mesh.rotation.y = a;
    } else if (spec.look === 'pot') {
      b.mesh = fx.pot();
    } else {
      b.glow = fx.takeGlow(L.core, spec.radius * 3.4, 0.95);
    }
    bolts.push(b);
    return b;
  }

  function bolt(piece, power, art) {
    const o = origin(piece.from, v3);
    const mark = aim(piece.range + 4);
    // from the hand, toward where he aims (not where the hand happens to point)
    const yaw = mark.target ? Math.atan2(mark.target.x - o.x, mark.target.z - o.z) : player.facing;
    launchBolt(piece, power, art, { x: o.x, y: o.y, z: o.z, yaw, target: mark.target, ox: px(), oz: pz(), floor: feet() });
    fx.flashAt(o.x, o.y, o.z, fx.lookOf(piece.look).core, piece.radius * 4 + 0.6, 0.16);
  }

  // A pot comes down clear of what stands on the floor: back along its flight, toward the hand that threw it, out of
  // a wall's thickness, a fence or a table it came down within (a burst in there would reach nothing on either side
  // of it — see clear — and its fire would burn in the stones). (rectOnLine along a line of no length meets only a
  // rect the point is within; a round thing, a post or a man, it may come down on.)
  function outOfWalls(b) {
    const solid = colliders();
    for (let back = 0; back < b.gone && rectOnLine(solid, b.x, b.z, b.x, b.z, b.floor) >= 0; back += 0.1) {
      b.x -= b.dx * 0.1;
      b.z -= b.dz * 0.1;
    }
  }

  function endBolt(b, i, burstHere) {
    if (b.glow) fx.freeGlow(b.glow);
    if (b.mesh) fx.release(b.mesh);
    bolts.splice(i, 1);
    if (burstHere && b.spec.burst) burst({ ...b.spec.burst, at: 'point' }, b.power, b.art, b.x, b.z, b.floor);
    else if (b.spec.look !== 'quarrel' && b.spec.look !== 'heavy' && b.spec.look !== 'crescent') fx.sparks(b.x, b.y, b.z, b.spec.look, 6, 2.2, 0.26, 0.35);
  }

  function stepBolts(dt) {
    const solid = colliders();
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      const s = b.spec;
      let go = s.speed * dt;
      let done = false;
      while (go > 0 && !done) {
        const step = Math.min(go, 0.4);
        go -= step;
        // A wall in this step's way? Then it flies only as far as the wall's face. (The step's
        // whole length is looked along, so a wall is never stepped over, however thin, nor missed
        // for being near his hand. A pot is thrown high: over it — out of doors, below.)
        const wall = s.lob ? -1 : rectOnLine(solid, b.x, b.z, b.x + b.dx * step, b.z + b.dz * step, b.floor);
        const wasX = b.x;
        const wasZ = b.z;
        const flown = wall < 0 ? step : Math.max(0, wall * step - 0.03);
        b.x += b.dx * flown;
        b.z += b.dz * flown;
        b.left -= flown;
        b.gone += flown;
        const g = groundAt(b.x, b.z, b.floor + 0.5);
        if (s.lob) {
          const k = 1 - b.left / b.total;
          b.y = g + b.h * (1 - k) + 4 * 1.7 * k * (1 - k);
          // Over a fence or a stall out of doors — but under a roof, or under the ground, there is no "over": a pot
          // thrown in a room comes down in it, at its wall (it would leave it through the wall, its height riding the
          // land past it), and one thrown out of doors does not come down in a room (its roof stops it).
          if ((roomAt(b.x, g, b.z)?.id ?? null) !== b.room) {
            b.x = wasX;
            b.z = wasZ;
            outOfWalls(b);
            endBolt(b, i, true);
            done = true;
          }
        } else {
          b.h += (b.wantH - b.h) * Math.min(1, step * 0.35);
          b.y = g + b.h;
          for (const t of live(b.floor)) {
            if (b.hit.has(t)) continue;
            if (Math.hypot(t.x - b.x, t.z - b.z) > s.radius + t.r) continue;
            if (rectOnLine(solid, b.x, b.z, t.x, t.z, b.floor) >= 0) continue; // (a wide one does not reach through a wall for what stands behind it)
            b.hit.add(t);
            if (!land(t, damageOf(s, b.power), b.x - b.dx, b.z - b.dz, fxOf(s), b.art)) continue;
            fx.sparks(t.x, g + Math.min(t.top, 1) * 0.7, t.z, s.look, 7, 2.6, 0.3, 0.4);
            if (b.pierce-- <= 0) {
              endBolt(b, i, true);
              done = true;
              break;
            }
          }
          // (a post or a trunk stops it once it has flown a little: his own hand may be against one)
          if (!done && (wall >= 0 || (b.gone > 0.6 && solidAt(solid, b.x, b.z, 0, b.floor)))) {
            endBolt(b, i, true);
            done = true;
          }
        }
        if (!done && b.left <= 0) {
          if (s.lob) outOfWalls(b);
          endBolt(b, i, s.lob || s.look === 'fireball');
          done = true;
        }
      }
      if (done) continue;
      if (b.glow) b.glow.position.set(b.x, b.y, b.z);
      if (b.mesh) {
        b.mesh.position.set(b.x, b.y, b.z);
        if (s.look === 'pot') b.mesh.rotation.x += dt * 9;
      }
      b.trailT -= dt;
      if (b.trailT <= 0) {
        b.trailT = s.look === 'quarrel' || s.look === 'heavy' ? 0.05 : 0.025;
        if (s.look === 'pot') fx.smoke(b.x, b.y, b.z, 1, 0.3);
        else fx.trail(b.x, b.y, b.z, s.look, s.radius * (s.look === 'crescent' ? 0.6 : 1.3));
      }
    }
  }

  // everything within a round (or a wedge of it) about a point is struck at once — all that is in the open
  // from (fromX, fromZ): its own middle, or the middle of the round a star of Starfall fell in
  // (floorY: the floor it bursts on — his own, or the floor a bolt was loosed on)
  function burst(piece, power, art, cx = px(), cz = pz(), floorY = feet(), fromX = cx, fromZ = cz) {
    const half = ((piece.arc ?? 360) * Math.PI) / 360;
    const g = groundAt(cx, cz, floorY + 0.5);
    for (const t of live(floorY)) {
      const dx = t.x - cx;
      const dz = t.z - cz;
      if (Math.hypot(dx, dz) > piece.radius + t.r) continue;
      if (half < Math.PI && angleBetween(Math.atan2(dx, dz), player.facing) > half) continue;
      if (!clear(fromX, fromZ, t, floorY)) continue;
      land(t, damageOf(piece, power), cx, cz, fxOf(piece), art);
    }
    const look = piece.look ?? 'spark';
    const L = fx.lookOf(look);
    if (look === 'fire' || look === 'fireball') {
      fx.flashAt(cx, g + 0.7, cz, L.core, piece.radius * 2.6, 0.3);
      fx.ring(cx, g, cz, 0.4, piece.radius, 0.35, L.core, 0.8);
      fx.sparks(cx, g + 0.4, cz, 'fire', 26, 5.5, 0.6, 0.7);
      fx.smoke(cx, g + 0.5, cz, 5, 1.1);
      hooks.sound('boom', 1);
      hooks.shake(0.3);
    } else if (look === 'force') {
      const [sx, sz] = fwd();
      fx.ring(cx + sx * 0.6, g + 0.5, cz + sz * 0.6, 0.3, piece.radius * 0.9, 0.28, L.core, 0.7);
      fx.dust(cx + sx * 1.6, g, cz + sz * 1.6, 9, 2.8, 0.8);
      fx.sparks(cx + sx, g + 0.8, cz + sz, 'force', 12, 5, 0.34, 0.4);
      hooks.sound('force', 1);
      hooks.shake(0.2);
    } else if (look === 'shout') {
      fx.ring(cx, g + 0.6, cz, 0.4, piece.radius, 0.5, L.core, 0.7);
      fx.ring(cx, g + 0.6, cz, 0.2, piece.radius * 0.7, 0.62, L.core, 0.5);
      hooks.sound('shout', 1);
    } else if (look === 'lightning') {
      fx.lightning(cx + (Math.random() - 0.5) * 2, g + 9, cz + (Math.random() - 0.5) * 2, cx, g + 0.2, cz, 0.2);
      fx.ring(cx, g, cz, 0.3, piece.radius, 0.3, L.core, 0.8);
      fx.sparks(cx, g + 0.3, cz, 'lightning', 14, 5, 0.3, 0.4);
      hooks.sound('zap', 1);
      hooks.shake(0.22);
    } else if (look === 'tempest') {
      fx.ring(cx, g + 0.3, cz, Math.max(0.4, piece.radius * 0.45), piece.radius, 0.42, L.core, 0.8);
      for (let i = 0; i < 4; i++) {
        const a = Math.random() * TAU;
        const r = piece.radius * (0.55 + Math.random() * 0.4);
        const x = cx + Math.cos(a) * r;
        const z = cz + Math.sin(a) * r;
        fx.lightning(x + (Math.random() - 0.5) * 2, g + 9, z + (Math.random() - 0.5) * 2, x, groundAt(x, z, floorY + 0.5) + 0.2, z, 0.2);
      }
      fx.dust(cx, g, cz, 10, piece.radius * 0.7, 0.9);
      hooks.sound('zap', 1);
      hooks.shake(0.35);
    } else if (look === 'star') {
      fx.flashAt(cx, g + 0.5, cz, L.core, piece.radius * 2.4, 0.3);
      fx.ring(cx, g, cz, 0.3, piece.radius, 0.35, L.core, 0.85);
      fx.sparks(cx, g + 0.3, cz, 'star', 18, 5, 0.42, 0.6);
      hooks.sound('boom', 0.8);
      hooks.shake(0.25);
    } else {
      // (the Falling Cut's 'dust', and any look with nothing of its own)
      fx.ring(cx, g, cz, 0.4, piece.radius, 0.3, 0xf2ead8, 0.6);
      fx.dust(cx, g, cz, 12, piece.radius * 0.9, 0.9);
      hooks.sound('thud', 1);
      hooks.shake(0.3);
    }
    if (piece.zone) zone({ ...piece.zone, here: true }, power, art, cx, cz, floorY);
  }

  // a fan of fire held before him: it burns whatever stands in it, beat after beat
  function cone(piece, power, art) {
    cones.push({ piece, power, art, left: piece.dur, tick: 0, puff: 0 });
    hooks.sound('flame', 1);
  }

  // ground that goes on hurting: caltrops, fire (laid on his floor, or where a pot came down)
  function zone(piece, power, art, cx, cz, floorY = feet()) {
    if (!piece.here) {
      const [sx, sz] = fwd();
      cx = px() + sx * piece.dist;
      cz = pz() + sz * piece.dist;
    }
    const g = groundAt(cx, cz, floorY + 0.5);
    zones.push({ piece, power, art, x: cx, z: cz, y: g, left: piece.dur, tick: 0, puff: 0, laid: fx.laid(piece.look, cx, g, cz, piece.radius) });
    if (piece.look === 'caltrops') {
      fx.dust(cx, g, cz, 6, 1.4, 0.5);
      hooks.sound('clink', 1);
    }
  }

  // a snare set at his feet (a pace ahead): the first foe to step in it is held
  function trap(piece, power, art) {
    const [sx, sz] = fwd();
    const x = px() + sx * 0.9;
    const z = pz() + sz * 0.9;
    const g = here(x, z);
    while (traps.length >= piece.max) traps.shift().laid.remove(); // the oldest is taken up
    traps.push({ piece, power, art, x, z, y: g, left: piece.dur, laid: fx.laid('snare', x, g, z, piece.radius) });
    hooks.sound('clink', 0.8);
  }

  // a springald set down: it shoots the nearest foe by itself
  function turret(piece, power, art) {
    const [sx, sz] = fwd();
    // a long pace ahead of him — or, with a wall nearer than that, on his own side of the wall: a quarrel
    // loosed from inside a wall, or from beyond it, would never reach a foe on his side. Hard up against
    // a wall it would stand in his own legs: then it goes behind him, if there is more room there.
    const reach = 1.2;
    const room = 0.65; // (its stock and arms reach 0.62 from its middle, however it turns: none of it in the wall)
    const free = 1.0; // (his girth, and the half of it that reaches back to him: nearer than this, it stands in him)
    const solid = colliders();
    const floor = feet(); // (the walls of his own floor: it is set down on it)
    const along = (dx, dz) => {
      const wall = rectOnLine(solid, px(), pz(), px() + dx * (reach + room), pz() + dz * (reach + room), floor);
      return wall < 0 ? reach : Math.max(0, wall * (reach + room) - room);
    };
    let out = along(sx, sz);
    if (out < free) {
      const back = along(-sx, -sz);
      if (back > out) out = -back;
    }
    let x = px() + sx * out;
    let z = pz() + sz * out;
    // A wall beside it — he stands along one — is kept as far off: it is put out from the wall, so long
    // as that leaves it on his side of every wall, in the open, and no nearer him than it was.
    const walls = solid.filter((c) => c.r === undefined);
    const spot = { x, z, y: floor };
    for (let k = 0; k < 3 && pushOut(walls, spot, room, floor); k++); // (asked on his floor: bump.js's last argument)
    const was = Math.min(Math.abs(out), free);
    if (rectOnLine(solid, px(), pz(), spot.x, spot.z, floor) < 0 && !solidAt(walls, spot.x, spot.z, 0, floor)
      && Math.hypot(spot.x - px(), spot.z - pz()) > was - 0.01) {
      x = spot.x;
      z = spot.z;
    }
    const g = here(x, z);
    while (turrets.length) turrets.shift().laid.remove(); // one at a time
    const laid = fx.laid('springald', x, g, z, 0.5);
    laid.group.rotation.y = player.facing;
    turrets.push({ piece, power, art, x, z, y: g, left: piece.dur, cool: 0.5, laid, yaw: player.facing });
    fx.dust(x, g, z, 6, 1, 0.6);
    hooks.sound('set', 1);
  }

  function ward(piece) {
    player.guard = piece.guard;
    wardLeft = piece.dur;
    fx.setDome(true);
    fx.ring(px(), player.pos.y, pz(), 0.3, 1.6, 0.4, fx.lookOf('ward').core, 0.8);
    hooks.sound('ward', 1);
  }

  // gone from here and stood there: as far along his way as the world lets him
  function blink(piece) {
    const [sx, sz] = fwd();
    const solid = colliders();
    let x = px();
    let z = pz();
    let y = feet(); // (the floor carried along its steps, as his feet would go: up a stair, tread by tread)
    // (felt for in short steps, the last of them cut to end at his whole reach: he is told that number)
    const steps = Math.ceil(piece.dist / 0.4 - 1e-6);
    for (let i = 1; i <= steps; i++) {
      const d = Math.min(piece.dist, i * 0.4);
      const nx = px() + sx * d;
      const nz = pz() + sz * d;
      if (solidAt(solid, nx, nz, 0.42, y)) break;
      x = nx;
      z = nz;
      y = groundAt(nx, nz, y);
    }
    fx.sparks(px(), player.pos.y + 0.7, pz(), 'lightning', 10, 3, 0.3, 0.35);
    player.teleport(x, z, y); // (set down on the floor it came to — not the one under a stair's treads)
    fx.sparks(px(), player.pos.y + 0.7, pz(), 'lightning', 10, 3, 0.3, 0.35);
  }

  // lightning that will not stop at one: the nearest foe before him, then on to its fellows
  // (each in the open from where it leaps: him, then the one it struck last)
  function chain(piece, power, art) {
    const o = origin('tip', v3).clone();
    const done = new Set();
    let from = { x: o.x, y: o.y, z: o.z };
    let reach = piece.range;
    let centre = { x: px(), z: pz() };
    let front = true;
    for (let n = 0; n <= piece.jumps; n++) {
      let best = null;
      let bestD = Infinity;
      for (const t of live(feet())) {
        if (done.has(t)) continue;
        const dx = t.x - centre.x;
        const dz = t.z - centre.z;
        const d = Math.hypot(dx, dz);
        if (d > reach + t.r) continue;
        if (front && angleBetween(Math.atan2(dx, dz), player.facing) > 1.25) continue;
        if (!clear(centre.x, centre.z, t)) continue;
        const s = d + (t.hostile ? 0 : 50);
        if (s < bestD) {
          bestD = s;
          best = t;
        }
      }
      if (!best) break;
      done.add(best);
      const ty = here(best.x, best.z) + Math.min(best.top, 1.2) * 0.6;
      fx.lightning(from.x, from.y, from.z, best.x, ty, best.z, 0.2);
      land(best, damageOf(piece, power), centre.x, centre.z, fxOf(piece), art);
      from = { x: best.x, y: ty, z: best.z };
      centre = best;
      reach = piece.hop;
      front = false;
    }
    if (!done.size) {
      // nothing to strike: it grounds itself a little way off (short of a wall, on his side of it)
      const [sx, sz] = fwd();
      const wall = rectOnLine(colliders(), px(), pz(), px() + sx * 6, pz() + sz * 6, feet());
      const off = wall < 0 ? 6 : Math.max(0, wall * 6 - 0.3);
      const x = px() + sx * off;
      const z = pz() + sz * off;
      fx.lightning(o.x, o.y, o.z, x, here(x, z) + 0.1, z, 0.2);
    }
    hooks.sound('zap', 1);
    hooks.shake(0.2);
  }

  // stars pulled down, one after another, over a round of ground ahead
  // (its middle in the open from him: on a mark he can see, or — with none — short of a wall, on his side of it;
  //  and a star strikes only what is in the open from that middle: see burst)
  function rain(piece, power, art) {
    const mark = aim(piece.dist + piece.radius);
    const [sx, sz] = fwd();
    let ahead = piece.dist;
    if (!mark.target) {
      const wall = rectOnLine(colliders(), px(), pz(), px() + sx * ahead, pz() + sz * ahead, feet());
      if (wall >= 0) ahead = Math.max(0, wall * ahead - 0.3);
    }
    const cx = mark.target ? mark.target.x : px() + sx * ahead;
    const cz = mark.target ? mark.target.z : pz() + sz * ahead;
    rains.push({ piece, power, art, cx, cz, n: piece.count, every: piece.over / piece.count, t: 0, floor: feet(), onMark: !!mark.target }); // (the stars come down on his floor)
    fx.ring(cx, here(cx, cz), cz, piece.radius * 0.9, piece.radius, piece.over, fx.lookOf('star').core, 0.5);
    hooks.sound('ward', 0.8);
  }

  // the Falling Cut: down, hard — the blow is struck when his feet meet the ground
  function plungeDown(piece, power, art) {
    player.vy = -piece.speed;
    player.dropping = true;
    plunge = { burst: piece.burst, power, art };
  }

  const DO = { strike, dash, bolt, burst, cone, zone, trap, turret, ward, blink, chain, rain, plunge: plungeDown };

  // ---------- the cast ----------

  // may this art be begun now? '' if so, else why not. ('peace': Highstrand's — player.peaceful — or a
  // place's own, which peaceAt words: upstairs among Dame Idonea's books. Its word is kept in peaceLine.)
  function refusal(art) {
    peaceLine = null;
    if (!player.isEnabled() || player.hp <= 0) return 'busy';
    if (player.peaceful) return 'peace';
    const line = peaceAt(player.pos.x, player.pos.y, player.pos.z);
    if (line) {
      peaceLine = line;
      return 'peace';
    }
    if (player.riding || player.haul || player.sit01 > 0) return 'busy';
    if (player.mode !== 'normal') return 'busy';
    if (player.airborne && !art.cast.air) return 'air';
    if (!player.airborne && art.slot === 'air') return 'busy';
    if ((cooling[art.id]?.left ?? 0) > 0) return 'cooling';
    if (art.path === 'sword' && player.unarmed) return 'unarmed';
    if (art.path === 'wizard' && !focusInHand()) {
      // no spellcaster in hand: a Knight's bare hand will do for the lesser spells
      if (!art.cast.hands) return 'great';
      if (rankStep(rank()) < rankStep(CONFIG.paths.handsFrom)) return 'focus';
    }
    return '';
  }

  // (key: the number key it was asked from, if any — for the HUD to nudge that tile)
  function cast(art, key = null) {
    const why = refusal(art);
    if (why) {
      if (why !== 'busy' && why !== 'air') hooks.blocked(why, art, { key, line: why === 'peace' ? peaceLine ?? undefined : undefined });
      return false;
    }
    // a spell goes through the spellcaster in his hand (or a Knight's bare hand); nothing else does
    const focus = art.path === 'wizard' ? FOCI[focusInHand()] ?? null : null;
    const bare = art.path === 'wizard' && !focus;
    const cost = Math.max(1, Math.round(art.cost * (focus?.cost ?? 1)));
    if (!player.trySpend(cost)) {
      hooks.blocked('stamina', art, { key });
      return false;
    }
    // each art strikes with its own virtue: a cut with Athleticism, a spell with Wisdom …
    const power = pathPower(art.path) * (focus ? focus.power : bare ? CONFIG.paths.handsPower : 1);
    const mark = aim();
    player.faceYaw(mark.yaw);
    player.startArt({ anim: bare && art.cast.anim !== 'raise' ? 'palm' : art.cast.anim, time: art.cast.time, turn: !!art.cast.turn });
    const wait = art.cooldown * (focus?.cooldown ?? 1);
    if (wait > 0) cooling[art.id] = { left: wait, total: wait };
    for (const piece of art.does) queue.push({ at: clock + (piece.t ?? 0), piece, power, art });
    // A cut wants steel: with a spellcaster in hand, the cast borrows his weapon (the spellcaster back after).
    // A device is drawn for its shot (the crossbow).
    if (art.path === 'sword' && focusInHand()) showFor('weapon', art.cast.time + 0.25);
    else if (art.cast.show) showFor(art.cast.show, art.cast.time + 0.25);
    hooks.used(art);
    hooks.sound(soundOf(art), 1);
    return true;
  }

  // something in his hand for a cast, for a while (hooks.show tells the glue: it dresses his hand)
  function showFor(item, seconds) {
    showItem = item;
    showLeft = seconds;
    hooks.show(item, seconds);
  }
  function showDone() {
    if (!showItem) return;
    showItem = null;
    showLeft = 0;
    hooks.show(null, 0);
  }

  function soundOf(art) {
    const first = art.does[0];
    if (first.kind === 'bolt') return first.look === 'quarrel' || first.look === 'heavy' ? 'twang' : first.look === 'crescent' ? 'whoosh' : first.look === 'pot' ? 'throw' : 'cast';
    if (first.kind === 'strike' || first.kind === 'dash' || first.kind === 'plunge') return 'whoosh';
    return 'cast';
  }

  // the art on a number key (1–6): whichever he has put there (keysOf). An empty key — or one whose art
  // he no longer knows (a stale save) — says so. A man with no mentor has no keys.
  function onKey(k) {
    const t = getTraining();
    const id = t ? keysOf()[k - 1] : null;
    return typeof id === 'string' && t.learned[id] ? artById(id) : null;
  }
  function use(k) {
    if (!getTraining()) return false;
    const art = onKey(k);
    if (!art) {
      hooks.blocked('empty', null, { key: k });
      return false;
    }
    return cast(art, k);
  }

  // F, before the plain swing is thrown: true if an art took the press
  //   in the air, the Rising Cut learned and a weapon to cut with → the Falling Cut
  //   a spellcaster in hand (he knows a wizard's spell) → a Spark
  function attack() {
    const t = getTraining();
    if (!t) return false;
    if (player.airborne && t.learned[FALLING.with] && !player.unarmed) return cast(FALLING) || true; // (in the air there is no plain swing to fall back on)
    if (focusInHand() && knowsWizardArt()) return cast(SPARK) || true;
    return false;
  }

  // the plain swing of the weapon in his hand, landing: every target in its arc. A trained man's arm is
  // in it (the edge, and Athleticism's power); a man with no mentor swings the weapon alone.
  function swing() {
    const power = mentorId() ? pathPower('sword') : 1;
    return strike({ range: P.attackRange, arc: P.attackArcDeg, dmg: 1, weapon: true }, power, null);
  }

  // ---------- each step ----------
  function update(dt) {
    clock += dt;
    for (const id in cooling) if (cooling[id].left > 0) cooling[id].left = Math.max(0, cooling[id].left - dt);
    if (showLeft > 0 && (showLeft -= dt) <= 0) showDone();

    for (let i = 0; i < queue.length; i++) {
      const q = queue[i];
      if (clock < q.at) continue;
      queue.splice(i--, 1);
      if (player.hp > 0) DO[q.piece.kind](q.piece, q.power, q.art);
    }

    // a dash in hand: whatever he passes within its width is cut, once
    for (let i = dashes.length - 1; i >= 0; i--) {
      const d = dashes[i];
      for (const t of live(feet())) {
        if (d.hit.has(t) || Math.hypot(t.x - px(), t.z - pz()) > d.piece.width + t.r || !clear(px(), pz(), t)) continue;
        d.hit.add(t);
        land(t, damageOf(d.piece, d.power), px(), pz(), fxOf(d.piece), d.art);
      }
      fx.trail(px(), player.pos.y + 0.7, pz(), d.piece.ghost ? 'lightning' : 'crescent', 0.6);
      if ((d.left -= dt) <= 0) dashes.splice(i, 1);
    }
    if (ghostLeft > 0 && (ghostLeft -= dt) <= 0) player.ghost = false;

    stepBolts(dt);

    for (let i = cones.length - 1; i >= 0; i--) {
      const c = cones[i];
      const p = c.piece;
      const [sx, sz] = fwd();
      const o = handAt(0, v3);
      c.puff -= dt;
      while (c.puff <= 0) {
        c.puff += 0.018;
        fx.flame(o.x + sx * 0.15, o.y, o.z + sz * 0.15, sx, sz, p.range, p.look);
      }
      c.tick -= dt;
      if (c.tick <= 0) {
        c.tick += p.tick;
        const half = (p.arc * Math.PI) / 360;
        for (const t of live(feet())) {
          const dx = t.x - px();
          const dz = t.z - pz();
          if (Math.hypot(dx, dz) > p.range + t.r || angleBetween(Math.atan2(dx, dz), player.facing) > half || !clear(px(), pz(), t)) continue;
          land(t, damageOf(p, c.power), px(), pz(), { burn: p.burn, knock: 0 }, c.art);
        }
      }
      if ((c.left -= dt) <= 0 || player.mode !== 'art') cones.splice(i, 1);
    }

    for (let i = zones.length - 1; i >= 0; i--) {
      const z = zones[i];
      const p = z.piece;
      if (p.look === 'fire') {
        z.puff -= dt;
        while (z.puff <= 0) {
          z.puff += 0.045;
          const a = Math.random() * TAU;
          const r = Math.sqrt(Math.random()) * p.radius;
          fx.flame(z.x + Math.cos(a) * r, z.y + 0.15, z.z + Math.sin(a) * r, 0, 0, 0.3, 'fire');
        }
      }
      z.tick -= dt;
      if (z.tick <= 0) {
        z.tick += p.tick;
        for (const t of live(z.y)) {
          if (!t.hostile || Math.hypot(t.x - z.x, t.z - z.z) > p.radius + t.r) continue;
          land(t, damageOf(p, z.power), z.x, z.z, { slow: p.slow, burn: p.burn, knock: 0 }, z.art);
        }
      }
      if ((z.left -= dt) <= 0) {
        z.laid.remove();
        zones.splice(i, 1);
      }
    }

    for (let i = traps.length - 1; i >= 0; i--) {
      const t = traps[i];
      const caught = live(t.y).find((q) => q.hostile && Math.hypot(q.x - t.x, q.z - t.z) < t.piece.radius + q.r);
      if (caught) {
        land(caught, damageOf(t.piece, t.power), t.x, t.z, { root: t.piece.root, knock: 0 }, t.art);
        fx.sparks(t.x, t.y + 0.2, t.z, 'snare', 8, 2.4, 0.22, 0.35);
        hooks.sound('snap', 1);
      }
      if (caught || (t.left -= dt) <= 0) {
        t.laid.remove();
        traps.splice(i, 1);
      }
    }

    for (let i = turrets.length - 1; i >= 0; i--) {
      const t = turrets[i];
      const p = t.piece;
      let mark = null;
      let near = Infinity;
      for (const q of live(t.y)) {
        const d = Math.hypot(q.x - t.x, q.z - t.z) + (q.hostile ? 0 : 100);
        if (d - (q.hostile ? 0 : 100) > p.range || d >= near || d < 1) continue;
        if (rectOnLine(colliders(), t.x, t.z, q.x, q.z, t.y) >= 0) continue; // (not one behind a wall: its quarrel would end there)
        near = d;
        mark = q;
      }
      if (mark) {
        const want = Math.atan2(mark.x - t.x, mark.z - t.z);
        let turn = (want - t.yaw) % TAU;
        if (turn > Math.PI) turn -= TAU;
        if (turn < -Math.PI) turn += TAU;
        t.yaw += turn * Math.min(1, dt * 8);
        t.laid.head.rotation.y = t.yaw - t.laid.group.rotation.y;
      }
      t.cool -= dt;
      if (mark && t.cool <= 0) {
        t.cool = p.every;
        const sx = Math.sin(t.yaw);
        const sz = Math.cos(t.yaw);
        launchBolt(p.bolt, t.power, t.art, { x: t.x + sx * 0.55, y: t.y + 0.72, z: t.z + sz * 0.55, yaw: t.yaw, target: mark, ox: t.x, oz: t.z, floor: t.y });
        hooks.sound('twang', 0.7);
      }
      if ((t.left -= dt) <= 0) {
        fx.dust(t.x, t.y, t.z, 6, 1, 0.6);
        t.laid.remove();
        turrets.splice(i, 1);
      }
    }

    for (let i = rains.length - 1; i >= 0; i--) {
      const r = rains[i];
      r.t -= dt;
      while (r.t <= 0 && r.n > 0) {
        r.t += r.every;
        r.n--;
        const a = Math.random() * TAU;
        // (aimed at a foe, the first star comes down on the mark itself — so a Starfall cast at a lone foe never
        //  misses him altogether; the rest fall where chance puts them. The same draws are taken either way.)
        const first = r.onMark && r.n === r.piece.count - 1;
        const d = Math.sqrt(Math.random()) * r.piece.radius * (first ? 0 : 1);
        const x = r.cx + Math.cos(a) * d;
        const z = r.cz + Math.sin(a) * d;
        stars.push({ x, z, y: groundAt(x, z, r.floor + 0.5), cx: r.cx, cz: r.cz, t: 0, dur: 0.42, burst: r.piece.burst, power: r.power, art: r.art, glow: fx.takeGlow(fx.lookOf('star').core, 1.5, 1), sx: (Math.random() - 0.5) * 5, sz: (Math.random() - 0.5) * 5 });
      }
      if (r.n <= 0) rains.splice(i, 1);
    }
    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i];
      s.t += dt;
      const k = Math.min(1, s.t / s.dur);
      const y = s.y + (1 - k) * 12;
      const x = s.x + s.sx * (1 - k);
      const z = s.z + s.sz * (1 - k);
      s.glow.position.set(x, y, z);
      fx.trail(x, y, z, 'star', 0.5);
      if (k >= 1) {
        fx.freeGlow(s.glow);
        stars.splice(i, 1);
        burst({ ...s.burst, at: 'point' }, s.power, s.art, s.x, s.z, s.y, s.cx, s.cz); // (one fallen past a wall strikes nothing beyond it)
      }
    }

    if (wardLeft > 0 && (wardLeft -= dt) <= 0) {
      player.guard = 0;
      fx.setDome(false);
    }

    // the Falling Cut lands with him
    if (plunge && !player.airborne) {
      const p = plunge;
      plunge = null;
      player.dropping = false;
      burst({ ...p.burst, at: 'point' }, p.power, p.art, px(), pz());
    }

    fx.update(dt, player);
  }

  // everything in the air and on the ground taken away (a death, a journey, the day's end)
  function reset() {
    queue.length = 0;
    while (bolts.length) endBolt(bolts[0], 0, false);
    for (const list of [zones, traps, turrets]) while (list.length) list.pop().laid.remove();
    for (const s of stars) fx.freeGlow(s.glow);
    dashes.length = cones.length = rains.length = stars.length = 0;
    wardLeft = 0;
    ghostLeft = 0;
    plunge = null;
    player.guard = 0;
    player.ghost = false;
    player.dropping = false;
    fx.setDome(false);
    showDone(); // (a device drawn for a cast, or his borrowed weapon, put back as the cast is cut short)
  }

  // the six keys as the HUD draws them: [{ slot: the key 1–6, art | null, state, wait }] (none with no mentor)
  //   state: 'ready' · 'wait' (wait = 0..1 of its cooldown left) · 'nofocus' (a spell that wants the
  //   spellcaster in his hand) · 'empty' (nothing on the key)
  function bar() {
    if (!getTraining()) return [];
    return [1, 2, 3, 4, 5, 6].map((k) => {
      const art = onKey(k);
      if (!art) return { slot: k, art: null, state: 'empty', wait: 0 };
      const c = cooling[art.id];
      if (c && c.left > 0) return { slot: k, art, state: 'wait', wait: c.left / c.total };
      if (art.path === 'wizard' && !focusInHand() && (!art.cast.hands || rankStep(rank()) < rankStep(CONFIG.paths.handsFrom))) return { slot: k, art, state: 'nofocus', wait: 0 };
      return { slot: k, art, state: 'ready', wait: 0 };
    });
  }

  return {
    use,
    attack,
    swing,
    cast,
    update,
    reset,
    bar,
    aim,
    refusal,
    // what a cast wants in his hand right now: 'weapon' (a cut borrowing it from a spellcaster), an implement
    // drawn for it ('crossbow'), or null — then his own choice stands (the spellcaster in hand, or his weapon)
    showing: () => (showLeft > 0 ? showItem : null),
    // for the Proving Ground and the smoke suite
    ready(id) {
      delete cooling[id];
    },
    readyAll() {
      for (const id in cooling) delete cooling[id];
    },
    state: () => ({ bolts: bolts.length, zones: zones.length, traps: traps.length, turrets: turrets.length, ward: wardLeft > 0, queue: queue.length, stars: stars.length + rains.length, showing: showLeft > 0 ? showItem : null, cooling: Object.fromEntries(Object.entries(cooling).filter(([, c]) => c.left > 0).map(([k, c]) => [k, +c.left.toFixed(2)])) }),
  };
}
