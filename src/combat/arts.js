import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { getState, getTraining, mentorId, pathPower, focusInHand, knowsWizardArt, keysOf, totalXp, virtueLevelOf } from '../state/state.js';
import { ARTS, FOCI, artById } from '../state/paths.js';
import { RIG } from '../player/playerMesh.js';
import { solidAt, angleBetween, rectOnLine, pushOut } from './bump.js';
import { blowLanded, blowTaken } from '../state/gear.js';

// The arts of the Five Paths, carried out (v5; The Four Masters; five since The Five Virtues). src/state/paths.js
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
//
// The Five Virtues (2026-12-14). A wizard's spell (sorcery is the wizard's now) goes through the
// spellcaster in his hand at its full strength, or from his bare hand — softer, and ready again sooner
// (CONFIG.paths.hands). The DRAGIC's arts work on minds and on his own shape: a MIND is a target with an
// XP of its own (a foe's, a rat's: CONFIG.minds) or a person's (hooks.minds: a neighbor, a master — heard
// and spoken to, never taken); what an art may take is weighed against HIS XP (state.js totalXp). The
// MERIC's arts heal, bind and pierce with vines, and take an element near him into his body. Some arts
// LAST (a shape, a flight, another's body, an element held): pressed again, the same key ends them
// (`cast.again`).
//
// MARTIA (2026-12-07; CORE-fight's — the master design §3, §5; RULINGS R5, R16, R24):
//   createArts({ …, wear? })  wear = { blowLanded(target), blowTaken() }, gear.js's own two when not given (a
//                             bench hands in counters; ascent.js hands the one object to foes.js too).
//   A BLOW TOKEN { art, focus, worn } is made for each cast (art: its row; focus: a spell cast through the
//   spellcaster in his hand) and for each plain swing (art null; focus: made with a spellcaster in hand), and every
//   piece of it carries it to target.hit(damage, fromX, fromZ, fx, blow):
//   a spar foe (foes.js) hears of one token once, however many of its pieces land.
//   Wear: a piece marked `weapon` (the plain swing, a swordsman's strikes, dashes, crescents, the Falling Cut's
//   landing) that lands on a HOSTILE target calls wear.blowLanded({ kind: 'rat' | 'foe' | 'spar' }) ONCE a token,
//   with the first such target — never for a focus cast, a turret's bolt, a trap, a zone, a burn, or a target
//   with hostile false (the dummy, the pells, a post: ascent.addTarget).
//   The ring (a target with `spar`, foes.js): turrets, traps and zones never touch it (a turret does not aim at
//   it, its bolts pass it by). While one stands whose spar.refusal is a string, refusal(art) answers 'ring' for an
//   ENGINE — an art one of whose pieces is a turret, a trap or a zone, or leaves a zone where it bursts (the Fire
//   Pot: thrown, not hands and steel — RULINGS R31) — before anything is spent or cooled; ring() → that string, or
//   null.
//   Every piece of a cast, main's Five Virtues arts too, takes (piece, power, blow) and hands the one token on:
//   a bolt, a stone of the Unseen Hand, a spike, a zone, a rain of stars, an element let out, a bite in another
//   shape all carry the blow they were begun with (a shape, a flight, a body worn and an element held keep theirs).
//   The ring also refuses (as 'ring'; the merge's RULINGS R41) a step through shadow, flight, a shape put on,
//   another's body, a mind taken and false selves: the duelist is never a mind to take (mindAt), fire held in
//   him never sears him, and a shape, a flight, a body worn, the hush and false selves end at the city's peace
//   (stepLasting: player.peaceful, which martia.js holds within the walls but in the ring and the smith's yard).

const P = CONFIG.player;
const TAU = Math.PI * 2;
const v3 = new THREE.Vector3();
// the pieces that make an art an ENGINE (refused in the ring)
const ENGINES = new Set(['turret', 'trap', 'zone']);
// …and the pieces of the arts it also refuses (RULINGS R41): a way out of the bout, or a hold on it
const RINGLESS = new Set(['port', 'fly', 'shift', 'swap', 'thrall', 'decoy']);
// gear.js's own two wear hooks (RULINGS R5, R24), called through its live bindings
const GEAR_WEAR = { blowLanded: (target) => blowLanded(target), blowTaken: () => blowTaken() };
// one swing or cast: what every piece of it carries to the targets it lands on
const blowOf = (art, focus = false) => ({ art, focus, worn: false });

// a target is struck only from its own floor, or near it (a leap, a cut that lifts him)
const STOREY = 2;
// the Falling Cut (F in the air) and the Spark (F with a spellcaster): never on a key
const FALLING = ARTS.find((a) => a.slot === 'air');
const SPARK = ARTS.find((a) => a.slot === 'basic');
// a mind is looked at, not aimed at: a wider cone than a blow's, and no wall stops it
const MIND_CONE = 0.6;
// the shapes he can put on (Shape Shift): the creature he looks at lends its own — a great one its kind's.
//   kin: whose own take him for one of theirs · swift: his pace in it, against his own
const SHAPE_OF = { wolf: 'wolf', alpha: 'wolf', boar: 'boar', bandit: 'bandit', chief: 'bandit' };
const SHAPES = { wolf: { kin: 'wolf', swift: 1.5 }, boar: { kin: 'boar', swift: 0.85 }, bandit: { kin: 'bandit', swift: 1.05 } };
const BITE = { time: 0.36, lands: 0.5, wait: 0.7 }; // F in another shape: its blow, and how soon the next
const CHARGED = 6; // seconds the air holds lightning he has loosed (the meric may take it in)

export function createArts({ player, fx, targets, colliders, groundAt, peaceAt = () => null, roomAt = () => null, skyAt = () => true, camYaw, foes = null, hooks, wear = GEAR_WEAR }) {
  // foes: src/combat/foes.js's handle, for what the dragic's and the meric's arts ask of it (lure, wear,
  //   unwear, turnOn, mend) — left out (a bench), those arts do what they can without it
  // hooks: struck(target, damage, art) · used(art) · sound(name, k) · shake(k)
  //        say(what, …) — something an art found out or could not do, for the narrator to tell (optional):
  //          'nomind' · 'resists' (mind) · 'taken' (mind, seconds) · 'aura' (felled, stood) · 'heard' ·
  //          'unmasked' · 'nothing' · 'took' (element) · 'faded' (element) · 'thrown' · 'back'
  //        minds() → the people whose minds can be heard: [{ x, z, name, … }] (optional)
  //        mind(how, mind, art) — a mind read ('read') or spoken into ('speak'): the glue says what comes of it
  //        elements(x, z, y, range) → what of the world stands near enough to take in: [{ kind, x, z }]
  //        choosePlace(reach, go) — the dragic's last reach: he is asked where, and go({ x, z, y, facing? }) takes
  //          him there (go(null): nowhere); → false if there is nowhere to ask about (optional)
  //        walkable(x, z) → false where no man may stand (the land's edge): a shadow step ends short of it
  //        blocked(why, art, { key, line }) — art null for an empty key ('empty'); line: a place's own
  //          word for its peace ('peace' from peaceAt — none for Highstrand's, which is player.peaceful)
  //        tip(out) → the shown implement's end, or null
  //        show(item, seconds) — something must be in his hand for a cast: an implement drawn for it
  //          ('crossbow'), or 'weapon' (a sword art cast with a spellcaster in hand borrows his weapon);
  //          show(null, 0) when that is over. showing() says what it is, meanwhile.
  // groundAt(x, z, fromY) — the floor at (x, z) at or under fromY · peaceAt(x, y, z) → a line, or null
  // roomAt(x, y, z) — the room ({ id }) of a man whose feet are there, or null out of doors (insides.roomAt): a pot
  //   thrown in a room comes down in it (none given: everywhere is out of doors)
  // skyAt(x, y, z, up) — whether nothing stands over (x, y, z) for `up` paces (insides.skyAt: a doorway's lintel, the
  //   wall over it, a floor, a roof of rock): Flight wants it (none given: open sky everywhere)
  // wear = { blowLanded(target), blowTaken() } — gear.js's own two when not given (MARTIA, above)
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
  let plunge = null; // a Falling Cut on its way down: { burst, power, blow }
  let ghostLeft = 0;
  let showItem = null; // what a cast wants in his hand while it lasts (see hooks.show), and for how long
  let showLeft = 0;
  let peaceLine = null; // the place's word, when its peace refused the last art
  // ----- The Five Virtues: what lasts on him -----
  let wardGuard = 0; // the share a standing ward turns aside (his guard is the better of it and of wood held)
  let hushLeft = 0; // seconds he goes unheard
  let shape = null; // another shape worn (Shape Shift): { art, blow, kind, form, left, power }
  let flight = null; // in the air (Flight): { art, blow, left }
  let swap = null; // in another's body (Body Switch): { art, blow, foe, left, home: { x, y, z, facing }, husk }
  let held = null; // an element taken into his body (Absorb): { art, blow, kind, spec, power, left, tick }
  const doubles = []; // False Selves: { fig, lure, x, y, z, yaw, walk, left }
  const lingers = []; // what an art leaves lying a while (vines): { laid, left }
  const rising = []; // stones lifted for a throw (Unseen Hand): { mesh, x, z, y0, y1, t, dur }
  let charged = null; // lightning lately loosed: { x, z, until } — the air there still holds it
  let biteT = -1; // a bite in hand, in another shape: seconds into it (-1: none)
  let bit = false;
  let biteWait = 0;
  let castWas = { crouched: false }; // how he stood as the art in hand was begun (a piece asks, a moment later)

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
  const fxOf = (piece) => ({ knock: piece.knock, stun: piece.stun, slow: piece.slow, burn: piece.burn, fear: piece.fear, root: piece.root, sleep: piece.sleep });

  // (steel: the piece is marked `weapon` — the blade delivers it — so a hostile target struck wears it, once a blow)
  function land(target, damage, fromX, fromZ, effects, blow, steel = false) {
    if (!target.alive) return false;
    const dealt = target.hit(damage, fromX, fromZ, effects, blow);
    if (dealt === false) return false;
    hooks.struck(target, damage, blow.art);
    if (steel && target.hostile && !blow.worn && !blow.focus) {
      blow.worn = true;
      wear.blowLanded({ kind: target.foe ? (target.spar ? 'spar' : 'foe') : 'rat' });
    }
    if (damage > 0) {
      // a blow tells them where he is, and what he is: the hush is over, and no shape passes for kin
      if (hushLeft > 0) endHush(true);
      if (shape && player.kin) {
        player.kin = null;
        hooks.say?.('unmasked');
      }
    }
    return true;
  }
  const steelOf = (piece) => piece.weapon === true;

  // ---------- minds ----------
  // The mind he looks at: a creature's (a target with an XP of its own) or a person's (hooks.minds) — the
  // nearest to where the camera looks, walls or no walls. only 'beast': one an art can take hold of — a
  // foe's (never a person's, nor a thing with no wits to take).
  function mindAt(range, only = null) {
    const base = camYaw() + Math.PI;
    const all = only === 'beast'
      ? targets().filter((t) => t.alive && typeof t.xp === 'number' && t.foe && !t.spar)
      : [...targets().filter((t) => t.alive && typeof t.xp === 'number' && !t.spar), ...(hooks.minds?.() ?? [])];
    let best = null;
    let score = Infinity;
    for (const m of all) {
      const dx = m.x - px();
      const dz = m.z - pz();
      const d = Math.hypot(dx, dz);
      if (d > range + (m.r ?? 0) || d < 0.2) continue;
      const off = angleBetween(Math.atan2(dx, dz), base);
      if (off > MIND_CONE) continue;
      const sc = off * 9 + d * 0.12;
      if (sc < score) {
        score = sc;
        best = m;
      }
    }
    return best;
  }
  // is this mind weak enough beside his own? (`under`: the share of HIS XP it must be below)
  const weaker = (mind, under) => typeof mind.xp === 'number' && mind.xp < totalXp() * under;
  const mindY = (m) => (m.y ?? here(m.x, m.z)) + Math.min(m.top ?? 1.5, 1.6) * 0.85;

  // his health mended by so much (never past what he can hold)
  function mend(n) {
    if (player.hp <= 0 || n <= 0) return;
    player.hp = Math.min(player.maxHp, player.hp + n);
    player.onHpChange(player.hp, player.maxHp);
  }
  // what lasts on him, laid on him anew: his pace (a shape's, lightning held), his guard (a ward, wood held)
  // and the glow about him (an element held, or the hush)
  function putOn() {
    player.swift = (shape ? SHAPES[shape.kind].swift : swap ? swap.swift : 1) * (held?.spec.held.swift ?? 1);
    player.guard = Math.max(wardLeft > 0 ? wardGuard : 0, held?.spec.held.guard ?? 0);
    fx.setAura?.(held ? held.spec.look ?? held.kind : hushLeft > 0 ? 'shadow' : null);
  }
  // an art that lasts is over: its wait begins now
  function rest(art) {
    if (art.cooldown > 0) cooling[art.id] = { left: art.cooldown, total: art.cooldown };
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
  function strike(piece, power, blow) {
    const reach = piece.range + (piece.weapon ? Math.max(0, player.attackReach - P.attackRange) : 0);
    const half = ((piece.arc ?? 360) * Math.PI) / 360;
    let hit = 0;
    for (const t of live(feet())) {
      const dx = t.x - px();
      const dz = t.z - pz();
      if (Math.hypot(dx, dz) > reach + t.r) continue;
      if (half < Math.PI && angleBetween(Math.atan2(dx, dz), player.facing) > half) continue;
      if (!clear(px(), pz(), t)) continue;
      if (land(t, damageOf(piece, power), px(), pz(), fxOf(piece), blow, steelOf(piece))) hit++;
    }
    if (piece.arc === 360) fx.ring(px(), player.pos.y + 0.5, pz(), 0.5, reach, 0.22, 0xf4f8ff, 0.45);
    if (piece.lift) player.launch(piece.lift);
    return hit;
  }

  // carried forward fast, cutting whatever he passes
  function dash(piece, power, blow) {
    const [sx, sz] = fwd();
    const speed = piece.dist / piece.dur;
    player.carry(sx * speed, sz * speed, piece.dur);
    dashes.push({ piece, power, blow, left: piece.dur + 0.04, hit: new Set() });
    if (piece.ghost) {
      player.ghost = true;
      ghostLeft = piece.dur + 0.12;
    }
  }

  // (ox, oz: where the one who looses it stands — him, or a springald; floor: the floor that one stands on,
  //  which the bolt keeps as it flies: its ground and its walls are that floor's; engine: a springald's — it
  //  passes a spar foe by, and wears nothing)
  function launchBolt(spec, power, blow, { x, y, z, yaw, target, from, ox = x, oz = z, floor = feet(), engine = false }) {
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
      spec, power, blow, engine, x, y, z, dx: Math.sin(a), dz: Math.cos(a), left: range, gone: 0, floor,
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
    } else if (spec.look === 'stone' && fx.stone) {
      b.mesh = fx.stone();
    } else {
      b.glow = fx.takeGlow(L.core, spec.radius * 3.4, 0.95);
    }
    bolts.push(b);
    return b;
  }

  function bolt(piece, power, blow) {
    const o = origin(piece.from, v3);
    const mark = aim(piece.range + 4);
    // from the hand, toward where he aims (not where the hand happens to point)
    const yaw = mark.target ? Math.atan2(mark.target.x - o.x, mark.target.z - o.z) : player.facing;
    launchBolt(piece, power, blow, { x: o.x, y: o.y, z: o.z, yaw, target: mark.target, ox: px(), oz: pz(), floor: feet() });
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
    if (burstHere && b.spec.burst) burst({ ...b.spec.burst, at: 'point' }, b.power, b.blow, b.x, b.z, b.floor);
    else if (b.spec.look === 'stone') fx.dust(b.x, b.y - 0.2, b.z, 4, 1.2, 0.5);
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
            if (b.engine && t.spar) continue; // (a springald's quarrel passes the ring's duelist by)
            if (Math.hypot(t.x - b.x, t.z - b.z) > s.radius + t.r) continue;
            if (rectOnLine(solid, b.x, b.z, t.x, t.z, b.floor) >= 0) continue; // (a wide one does not reach through a wall for what stands behind it)
            b.hit.add(t);
            if (!land(t, damageOf(s, b.power), b.x - b.dx, b.z - b.dz, fxOf(s), b.blow, !b.engine && steelOf(s))) continue;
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
        if (s.look === 'stone') b.mesh.rotation.x += 0.6;
        else if (s.look === 'pot') fx.smoke(b.x, b.y, b.z, 1, 0.3);
        else fx.trail(b.x, b.y, b.z, s.look, s.radius * (s.look === 'crescent' ? 0.6 : 1.3));
      }
    }
  }

  // everything within a round (or a wedge of it) about a point is struck at once — all that is in the open
  // from (fromX, fromZ): its own middle, or the middle of the round a star of Starfall fell in
  // (floorY: the floor it bursts on — his own, or the floor a bolt was loosed on)
  function burst(piece, power, blow, cx = px(), cz = pz(), floorY = feet(), fromX = cx, fromZ = cz) {
    const half = ((piece.arc ?? 360) * Math.PI) / 360;
    const g = groundAt(cx, cz, floorY + 0.5);
    let felled = 0;
    let stood = 0;
    for (const t of live(floorY)) {
      const dx = t.x - cx;
      const dz = t.z - cz;
      if (Math.hypot(dx, dz) > piece.radius + t.r) continue;
      if (half < Math.PI && angleBetween(Math.atan2(dx, dz), player.facing) > half) continue;
      if (!clear(fromX, fromZ, t, floorY)) continue;
      // (the Aura Blast: only a mind weak enough beside his own goes down — a thing with no mind is not struck)
      if (piece.under !== undefined) {
        if (typeof t.xp !== 'number') continue;
        if (!weaker(t, piece.under)) {
          stood++;
          continue;
        }
        felled++;
      }
      land(t, damageOf(piece, power), cx, cz, fxOf(piece), blow, steelOf(piece));
    }
    if (piece.under !== undefined) hooks.say?.('aura', felled, stood);
    const look = piece.look ?? 'spark';
    const L = fx.lookOf(look);
    if (look === 'lightning' || look === 'tempest') charged = { x: cx, z: cz, until: clock + CHARGED };
    if (look === 'vines') {
      // vines up out of the ground: they lie there for as long as they hold
      fx.ring(cx, g, cz, 0.3, piece.radius, 0.4, L.core, 0.7);
      fx.sparks(cx, g + 0.2, cz, 'vines', 14, 3.2, 0.3, 0.6);
      fx.dust(cx, g, cz, 8, piece.radius * 0.6, 0.7);
      lingers.push({ laid: fx.laid('vines', cx, g, cz, piece.radius), left: Math.max(1.5, piece.root ?? 3) });
      hooks.sound('snap', 0.9);
      hooks.shake(0.15);
    } else if (look === 'aura') {
      fx.flashAt(cx, g + 0.9, cz, L.core, piece.radius * 1.6, 0.4);
      fx.ring(cx, g + 0.5, cz, 0.4, piece.radius, 0.55, L.core, 0.85);
      fx.ring(cx, g + 0.5, cz, 0.2, piece.radius * 0.6, 0.7, L.core, 0.6);
      fx.sparks(cx, g + 0.9, cz, 'aura', 20, 6, 0.4, 0.6);
      hooks.sound('shout', 1);
      hooks.shake(0.3);
    } else if (look === 'wave') {
      const [sx, sz] = fwd();
      fx.ring(cx + sx * 0.8, g + 0.3, cz + sz * 0.8, 0.4, piece.radius, 0.4, L.core, 0.8);
      fx.sparks(cx + sx, g + 0.5, cz + sz, 'wave', 22, 6, 0.4, 0.6);
      hooks.sound('splash', 1);
      hooks.shake(0.2);
    } else if (look === 'fire' || look === 'fireball') {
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
    if (piece.zone) zone({ ...piece.zone, here: true }, power, blow, cx, cz, floorY);
  }

  // a fan of fire held before him: it burns whatever stands in it, beat after beat
  function cone(piece, power, blow) {
    cones.push({ piece, power, blow, left: piece.dur, tick: 0, puff: 0 });
    hooks.sound('flame', 1);
  }

  // ground that goes on hurting: caltrops, fire (laid on his floor, or where a pot came down)
  function zone(piece, power, blow, cx = px(), cz = pz(), floorY = feet()) {
    if (!piece.here) {
      const [sx, sz] = fwd();
      cx = px() + sx * piece.dist;
      cz = pz() + sz * piece.dist;
    }
    const g = groundAt(cx, cz, floorY + 0.5);
    zones.push({ piece, power, blow, x: cx, z: cz, y: g, left: piece.dur, tick: 0, puff: 0, laid: fx.laid(piece.look, cx, g, cz, piece.radius) });
    if (piece.look === 'caltrops') {
      fx.dust(cx, g, cz, 6, 1.4, 0.5);
      hooks.sound('clink', 1);
    } else if (piece.look === 'grove') {
      fx.ring(cx, g, cz, 0.4, piece.radius, 0.6, fx.lookOf('grove').core, 0.8);
      fx.sparks(cx, g + 0.2, cz, 'grove', 18, 3.4, 0.3, 0.8);
      hooks.sound('ward', 0.9);
    }
  }

  // a snare set at his feet (a pace ahead): the first foe to step in it is held
  function trap(piece, power, blow) {
    const [sx, sz] = fwd();
    const x = px() + sx * 0.9;
    const z = pz() + sz * 0.9;
    const g = here(x, z);
    while (traps.length >= piece.max) traps.shift().laid.remove(); // the oldest is taken up
    traps.push({ piece, power, blow, x, z, y: g, left: piece.dur, laid: fx.laid('snare', x, g, z, piece.radius) });
    hooks.sound('clink', 0.8);
  }

  // a springald set down: it shoots the nearest foe by itself
  function turret(piece, power, blow) {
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
    turrets.push({ piece, power, blow, x, z, y: g, left: piece.dur, cool: 0.5, laid, yaw: player.facing });
    fx.dust(x, g, z, 6, 1, 0.6);
    hooks.sound('set', 1);
  }

  function ward(piece) {
    wardGuard = piece.guard;
    wardLeft = piece.dur;
    putOn();
    fx.setDome(true);
    fx.ring(px(), player.pos.y, pz(), 0.3, 1.6, 0.4, fx.lookOf('ward').core, 0.8);
    hooks.sound('ward', 1);
  }

  // gone from here and stood there: as far along his way as the world lets him
  // (bounded: a long step also ends short of where no man may stand — the land's edge)
  function stepAhead(dist, look, bounded = false) {
    const [sx, sz] = fwd();
    const solid = colliders();
    let x = px();
    let z = pz();
    let y = feet(); // (the floor carried along its steps, as his feet would go: up a stair, tread by tread)
    // (felt for in short steps, the last of them cut to end at his whole reach: he is told that number)
    const steps = Math.ceil(dist / 0.4 - 1e-6);
    for (let i = 1; i <= steps; i++) {
      const d = Math.min(dist, i * 0.4);
      const nx = px() + sx * d;
      const nz = pz() + sz * d;
      if (solidAt(solid, nx, nz, 0.42, y)) break;
      if (bounded && hooks.walkable?.(nx, nz) === false) break;
      x = nx;
      z = nz;
      y = groundAt(nx, nz, y);
    }
    fx.sparks(px(), player.pos.y + 0.7, pz(), look, 10, 3, 0.3, 0.35);
    player.teleport(x, z, y); // (set down on the floor it came to — not the one under a stair's treads)
    fx.sparks(px(), player.pos.y + 0.7, pz(), look, 10, 3, 0.3, 0.35);
  }
  function blink(piece) {
    stepAhead(piece.dist, 'lightning');
  }
  // The Shadow Step's own way of going. Under open sky nothing that stands between stops him — a tree, a
  // fence, a house, a stretch of wood no man walks: he comes back into the world at the FARTHEST spot within
  // his reach where a man may stand out of doors (never into a room). Within walls, or under the ground,
  // there is no such way round: he goes as far as they let him, as the Storm Step does.
  function stepThrough(dist, look) {
    if (roomAt(px(), feet(), pz()) || Math.abs(groundAt(px(), pz()) - feet()) > 0.05) return void stepAhead(dist, look, true);
    const [sx, sz] = fwd();
    const solid = colliders();
    let to = null;
    const steps = Math.ceil(dist / 0.4 - 1e-6);
    for (let i = 1; i <= steps; i++) {
      const d = Math.min(dist, i * 0.4);
      const x = px() + sx * d;
      const z = pz() + sz * d;
      const y = groundAt(x, z); // (the topmost ground there: he lands under the sky)
      if (solidAt(solid, x, z, 0.42, y) || hooks.walkable?.(x, z) === false || roomAt(x, y, z)) continue;
      to = { x, z, y };
    }
    fx.sparks(px(), player.pos.y + 0.7, pz(), look, 10, 3, 0.3, 0.35);
    if (to) player.teleport(to.x, to.z, to.y);
    fx.sparks(px(), player.pos.y + 0.7, pz(), look, 10, 3, 0.3, 0.35);
  }

  // ---------- the dragic's ----------

  // The Shadow Step: so many paces by his Influence — and, at its last reach, to any place he has stood
  // before (crouched as he steps, he is asked which: hooks.choosePlace).
  const portReach = (piece, art) => {
    const level = virtueLevelOf(art.path);
    return level < piece.from ? 0 : piece.dist + piece.more * (level - piece.from);
  };
  function port(piece, power, blow) {
    const art = blow.art;
    const reach = portReach(piece, art);
    // (the glue asks him where — and answers false if there is nowhere to ask about: then he steps ahead)
    const asked = virtueLevelOf(art.path) >= piece.anywhere && castWas.crouched && !!hooks.choosePlace
      && hooks.choosePlace(reach, (to) => {
        if (!to || player.hp <= 0) return;
        if (to === 'ahead') return void stepThrough(reach, 'shadow');
        fx.sparks(px(), player.pos.y + 0.7, pz(), 'shadow', 14, 3, 0.34, 0.5);
        player.teleport(to.x, to.z, to.y);
        if (Number.isFinite(to.facing)) player.faceYaw(to.facing);
        fx.sparks(px(), player.pos.y + 0.7, pz(), 'shadow', 14, 3, 0.34, 0.5);
        hooks.sound('whoosh', 0.8);
      }) !== false;
    if (asked) return;
    stepThrough(reach, 'shadow');
  }

  // a mind spoken into, or read: the glue says what comes of it
  function speak(piece, power, blow) {
    const m = mindAt(piece.range);
    if (!m) return void hooks.say?.('nomind');
    fx.sparks(m.x, mindY(m), m.z, 'mind', 8, 1.2, 0.26, 0.6);
    hooks.mind?.('speak', m, blow.art);
  }
  function read(piece, power, blow) {
    const m = mindAt(piece.range);
    if (!m) return void hooks.say?.('nomind');
    fx.sparks(m.x, mindY(m), m.z, 'mind', 8, 1.2, 0.26, 0.6);
    hooks.mind?.('read', m, blow.art);
  }

  // every ear about him dulled: he is noticed only from very near, and his feet make no sound
  function hush(piece) {
    hushLeft = piece.dur;
    player.hushed = piece.hear;
    player.silent = true;
    fx.ring(px(), feet(), pz(), 5, 0.5, 0.8, fx.lookOf('shadow').core, 0.55);
    putOn();
    hooks.sound('ward', 0.5);
  }
  function endHush(told = false) {
    if (hushLeft <= 0) return;
    hushLeft = 0;
    player.hushed = 0;
    player.silent = false;
    putOn();
    if (told) hooks.say?.('heard');
  }

  // the Unseen Hand: stones lifted from the ground about him, and thrown at what he looks at, one after another
  function hurl(piece, power, blow) {
    for (let i = 0; i < piece.count; i++) {
      const a = player.facing + Math.PI / 2 + (i - (piece.count - 1) / 2) * 1.1 + Math.PI * (i % 2);
      const x = px() + Math.sin(a) * piece.ring;
      const z = pz() + Math.cos(a) * piece.ring;
      const g = here(x, z);
      const wait = 0.26 + i * piece.every;
      fx.dust(x, g, z, 4, 0.8, 0.5);
      const stone = { x, z, y: g + 1.15 + i * 0.12 };
      if (fx.stone) rising.push({ mesh: fx.stone(), x, z, y0: g, y1: stone.y, t: 0, dur: wait });
      queue.push({ at: clock + wait, piece: { kind: 'stone', bolt: piece.bolt, ...stone }, power, blow }); // (every stone, one token)
    }
    hooks.sound('force', 0.6);
  }
  function stone(piece, power, blow) {
    const mark = aim(piece.bolt.range + 4);
    const yaw = mark.target ? Math.atan2(mark.target.x - piece.x, mark.target.z - piece.z) : player.facing;
    launchBolt(piece.bolt, power, blow, { x: piece.x, y: piece.y, z: piece.z, yaw, target: mark.target, ox: px(), oz: pz(), floor: feet() });
    hooks.sound('whoosh', 0.5);
  }

  // False Selves: illusions of him step out and walk off — hunted as he is, gone at a touch
  function decoy(piece) {
    for (let i = 0; i < piece.count; i++) {
      const yaw = player.facing + (i % 2 ? -1 : 1) * (0.8 + 0.55 * Math.floor(i / 2));
      doubles.push({
        fig: fx.double?.(player.mesh.group, true) ?? null,
        lure: foes?.lure(px(), pz()) ?? null,
        x: px(), y: feet(), z: pz(), yaw, walk: 1.5, left: piece.dur,
      });
    }
    fx.sparks(px(), player.pos.y + 0.8, pz(), 'shadow', 14, 2.6, 0.34, 0.5);
    hooks.sound('cast', 0.8);
  }
  function endDouble(d, i, popped) {
    if (d.lure) d.lure.hp = 0;
    d.fig?.remove();
    fx.sparks(d.x, d.y + 0.8, d.z, 'shadow', popped ? 16 : 8, 2.4, 0.3, 0.45);
    doubles.splice(i, 1);
  }

  // Dominion: a weaker mind taken — for a while it fights for him
  function thrall(piece, power, blow) {
    const m = mindAt(piece.range, 'beast');
    if (!m) return void hooks.say?.('nomind');
    const o = handAt(0, v3);
    fx.lightning(o.x, o.y, o.z, m.x, mindY(m), m.z, 0.28, fx.lookOf('shadow').core);
    hooks.sound('cast', 1);
    if (!weaker(m, piece.under)) {
      m.hit(0, px(), pz(), { knock: 0 }); // (it felt that, and knows who tried)
      hooks.say?.('resists', m);
      return;
    }
    m.hit(0, px(), pz(), { knock: 0, charm: piece.dur });
    hooks.say?.('taken', m, piece.dur);
  }

  // Shape Shift: the shape of the creature he looks at (a wolf's, if he looks at none) put on for a while
  function shift(piece, power, blow) {
    const art = blow.art;
    const seen = mindAt(piece.range ?? 22, 'beast');
    const kind = SHAPE_OF[seen?.kind] ?? piece.form;
    const form = fx.form?.(kind) ?? null;
    if (!form) return void rest(art);
    shape = { art, blow, kind, form, left: piece.dur, power };
    player.shaped = true;
    player.kin = SHAPES[kind].kin;
    fx.sparks(px(), player.pos.y + 0.6, pz(), 'shadow', 18, 3, 0.4, 0.6);
    fx.dust(px(), feet(), pz(), 8, 1.4, 0.8);
    putOn();
    hooks.say?.('shape', kind);
  }
  function endShape() {
    if (!shape) return;
    const was = shape;
    shape = null;
    was.form.remove();
    player.shaped = false;
    player.kin = null;
    biteT = -1;
    fx.sparks(px(), player.pos.y + 0.6, pz(), 'shadow', 14, 3, 0.4, 0.5);
    putOn();
    rest(was.art);
  }

  // Flight: off the ground and held there, out of every reach. Only under open sky: it is not begun in a
  // room, nor where anything stands between a man's shoulders and the height he would fly at (a doorway is
  // in no room, but its lintel and the wall over it are no sky) — and a man who flies in at a door is set
  // down before it, or on its floor (stepLasting).
  const underRoof = (height) => {
    const floor = groundAt(px(), pz(), feet() + 0.5);
    return !!roomAt(px(), floor, pz()) || !skyAt(px(), floor + 1.2, pz(), height + 0.8);
  };
  function fly(piece, power, blow) {
    flight = { art: blow.art, blow, left: piece.dur };
    player.aloft = { height: piece.height, swift: piece.swift ?? 1 };
    player.launch(0.01);
    fx.ring(px(), feet(), pz(), 0.4, 2.2, 0.5, fx.lookOf('shadow').core, 0.7);
    fx.dust(px(), feet(), pz(), 10, 1.8, 0.8);
    hooks.sound('whoosh', 0.8);
  }
  function endFlight() {
    if (!flight) return;
    const was = flight;
    flight = null;
    player.aloft = null;
    rest(was.art);
  }

  // The Body Switch: his wits in a weaker creature's body, its own asleep in his (which stands where he
  // left it, and is let be). Its legs and its teeth are his; when it is over, each is back in its own.
  function swapWith(piece, power, blow) {
    const art = blow.art;
    const m = mindAt(piece.range, 'beast');
    if (!m || !foes) {
      hooks.say?.('nomind');
      return void rest(art);
    }
    const o = handAt(0, v3);
    fx.lightning(o.x, o.y, o.z, m.x, mindY(m), m.z, 0.28, fx.lookOf('shadow').core);
    if (!weaker(m, piece.under)) {
      m.hit(0, px(), pz(), { knock: 0 });
      hooks.say?.('resists', m);
      return void rest(art);
    }
    const f = m.foe;
    if (!foes.wear(f)) return void rest(art);
    const home = { x: px(), y: feet(), z: pz(), facing: player.facing };
    const husk = fx.double?.(player.mesh.group, false) ?? null;
    husk?.place(home.x, home.y, home.z, home.facing);
    swap = { art, blow, foe: f, left: piece.dur, home, husk, swift: Math.max(0.6, Math.min(1.6, f.C.speed / (P.walkSpeed * 1.25))) };
    player.shaped = true;
    player.unseen = true;
    player.teleport(f.x, f.z, f.y);
    player.faceYaw(f.facing);
    fx.sparks(home.x, home.y + 0.9, home.z, 'shadow', 14, 2.6, 0.34, 0.5);
    putOn();
    hooks.sound('cast', 1);
    hooks.say?.('taken', m, piece.dur, true);
  }
  function endSwap(why = 'back') {
    if (!swap) return;
    const was = swap;
    swap = null;
    foes?.unwear(was.foe);
    was.husk?.remove();
    player.shaped = false;
    player.unseen = false;
    biteT = -1;
    player.teleport(was.home.x, was.home.z, was.home.y);
    player.faceYaw(was.home.facing);
    fx.sparks(px(), player.pos.y + 0.9, pz(), 'shadow', 14, 2.6, 0.34, 0.5);
    putOn();
    rest(was.art);
    if (why) hooks.say?.(why);
  }

  // F in another shape, or another's body: its bite, its tusks, its blade
  function bite() {
    if (biteWait > 0 || biteT >= 0 || !player.isEnabled() || player.mode !== 'normal') return;
    if (!player.trySpend(CONFIG.stamina.attackCost)) {
      hooks.blocked('stamina', null, {});
      return;
    }
    biteT = 0;
    bit = false;
    biteWait = BITE.wait;
  }
  function biteLands() {
    const kind = shape ? shape.kind : swap.foe.kind;
    const C = CONFIG.foes[kind];
    const body = shape ? shape.form.body : swap.foe.body;
    // in a shape of his own making it is as strong as he is; in a body that is not his, as strong as it is
    const damage = shape ? C.damage * (CONFIG.paths.rankPower[rank()] ?? 1) * shape.power : C.damage;
    const reach = (body.reach ?? 1.1) + 0.45;
    for (const t of live(feet())) {
      const dx = t.x - px();
      const dz = t.z - pz();
      if (Math.hypot(dx, dz) > reach + t.r || angleBetween(Math.atan2(dx, dz), player.facing) > 1.05 || !clear(px(), pz(), t)) continue;
      const worn = swap?.foe ?? null;
      if (!land(t, damage, px(), pz(), { knock: 2.5, by: worn ?? undefined }, (shape ?? swap).blow ?? blowOf(shape?.art ?? swap.art, false))) continue;
      if (worn && t.foe) foes?.turnOn(worn, t.foe); // (its fellows know which of them did that)
    }
    hooks.sound(kind === 'bandit' ? 'whoosh' : 'growl', 0.7);
  }

  // ---------- the meric's ----------

  // wounds closed: his own, and those of every friend near him
  function heal(piece, power, blow) {
    const n = damageOf({ dmg: piece.amount }, power);
    mend(n);
    foes?.mend(px(), pz(), piece.radius, n);
    fx.ring(px(), feet(), pz(), 0.3, piece.radius, 0.6, fx.lookOf('heal').core, 0.6);
    fx.sparks(px(), player.pos.y + 0.5, pz(), 'heal', 16, 2, 0.3, 0.9);
    hooks.sound('ward', 0.8);
  }

  // What of the world stands near enough to take in: the glue's (a tree, water, a fire, a storm-struck
  // oak), and his own doing — ground he has set burning, air he has just filled with lightning.
  function elementsNear(range) {
    const near = (hooks.elements?.(px(), pz(), feet(), range) ?? []).map((e) => ({ ...e }));
    for (const zn of zones) {
      if (zn.piece.look === 'fire' && Math.abs(zn.y - feet()) < STOREY && Math.hypot(zn.x - px(), zn.z - pz()) <= range + zn.piece.radius) near.push({ kind: 'fire', x: zn.x, z: zn.z, zone: zn });
    }
    if (charged && charged.until > clock && Math.hypot(charged.x - px(), charged.z - pz()) <= range + 2) near.push({ kind: 'lightning', x: charged.x, z: charged.z, air: true });
    return near;
  }
  // …and the one he means: the one he looks toward, the nearer of two
  function elementAt(piece) {
    const base = camYaw() + Math.PI;
    let best = null;
    let score = Infinity;
    for (const e of elementsNear(piece.range)) {
      if (!piece.elements[e.kind]) continue;
      const d = Math.hypot(e.x - px(), e.z - pz());
      const off = d < 0.6 ? 0 : angleBetween(Math.atan2(e.x - px(), e.z - pz()), base);
      const sc = off * 2 + d * 0.3;
      if (sc < score) {
        score = sc;
        best = e;
      }
    }
    return best;
  }
  // Absorb: it goes into the ground and through the ground into him, and is part of his body until he
  // lets it out (the same key) — or it slips away of itself, in time
  function absorb(piece, power, blow) {
    const art = blow.art;
    const e = elementAt(piece);
    if (!e) {
      hooks.say?.('nothing');
      return void rest(art);
    }
    const spec = piece.elements[e.kind];
    if (e.zone) {
      // fire of his own laying: taken up off the ground
      const i = zones.indexOf(e.zone);
      if (i >= 0) {
        e.zone.laid.remove();
        zones.splice(i, 1);
      }
    }
    if (e.air) charged = null;
    held = { art, blow, kind: e.kind, spec, power, left: piece.dur, tick: 0 };
    const look = spec.look ?? e.kind;
    const g = here(e.x, e.z);
    fx.ring(e.x, g, e.z, 2.2, 0.3, 0.6, fx.lookOf(look).core, 0.8);
    for (let i = 0; i < 3; i++) fx.lightning(e.x + (Math.random() - 0.5), g + 0.1 + i * 0.5, e.z + (Math.random() - 0.5), px(), player.pos.y + 0.3 + i * 0.3, pz(), 0.3, fx.lookOf(look).core);
    fx.sparks(px(), player.pos.y + 0.7, pz(), look, 16, 2.4, 0.34, 0.7);
    putOn();
    hooks.sound('ward', 1);
    hooks.say?.('took', e.kind, e);
  }
  // let out: it strikes as its own kind does
  function letOut() {
    if (!held) return;
    const was = held;
    held = null;
    putOn();
    const out = was.spec.out;
    DO[out.kind](out, was.power, was.blow);
    rest(was.art);
  }

  // a vine as sharp as a spear, up out of the ground under one foe: held fast or senseless, it is run through
  function thrust(t, piece, power, blow) {
    const clean = !!piece.kill && t.held === true && !t.great;
    const g = t.y ?? here(t.x, t.z);
    fx.spike?.(t.x, g, t.z, Math.max(1.2, (t.top ?? 1) * 1.25));
    fx.sparks(t.x, g + 0.4, t.z, 'vines', 8, 2.6, 0.26, 0.4);
    const damage = clean ? Math.max(damageOf(piece, power), t.hp ?? 0) : damageOf(piece, power);
    land(t, damage, t.x, t.z, { knock: 0, kill: clean }, blow);
    hooks.sound(clean ? 'thud' : 'whoosh', 1);
  }
  function spike(piece, power, blow) {
    const t = aim(piece.range).target;
    if (t && Math.hypot(t.x - px(), t.z - pz()) <= piece.range + t.r) return void thrust(t, piece, power, blow);
    // nothing to pierce: it stabs up a little way ahead (short of a wall)
    const [sx, sz] = fwd();
    const wall = rectOnLine(colliders(), px(), pz(), px() + sx * 4, pz() + sz * 4, feet());
    const off = wall < 0 ? 4 : Math.max(0, wall * 4 - 0.3);
    const x = px() + sx * off;
    const z = pz() + sz * off;
    fx.spike?.(x, here(x, z), z, 1.5);
    hooks.sound('whoosh', 0.8);
  }
  // …and under every foe within a round of him, at once
  function spikes(piece, power, blow) {
    for (const t of live(feet())) {
      if (!t.hostile || Math.hypot(t.x - px(), t.z - pz()) > piece.radius + t.r || !clear(px(), pz(), t)) continue;
      thrust(t, piece, power, blow); // (every spike, one token)
    }
    hooks.shake(0.3);
  }

  // lightning that will not stop at one: the nearest foe before him, then on to its fellows
  // (each in the open from where it leaps: him, then the one it struck last)
  function chain(piece, power, blow) {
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
      land(best, damageOf(piece, power), centre.x, centre.z, fxOf(piece), blow, steelOf(piece));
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
    charged = { x: centre.x, z: centre.z, until: clock + CHARGED };
    hooks.sound('zap', 1);
    hooks.shake(0.2);
  }

  // stars pulled down, one after another, over a round of ground ahead
  // (its middle in the open from him: on a mark he can see, or — with none — short of a wall, on his side of it;
  //  and a star strikes only what is in the open from that middle: see burst)
  function rain(piece, power, blow) {
    const mark = aim(piece.dist + piece.radius);
    const [sx, sz] = fwd();
    let ahead = piece.dist;
    if (!mark.target) {
      const wall = rectOnLine(colliders(), px(), pz(), px() + sx * ahead, pz() + sz * ahead, feet());
      if (wall >= 0) ahead = Math.max(0, wall * ahead - 0.3);
    }
    const cx = mark.target ? mark.target.x : px() + sx * ahead;
    const cz = mark.target ? mark.target.z : pz() + sz * ahead;
    rains.push({ piece, power, blow, cx, cz, n: piece.count, every: piece.over / piece.count, t: 0, floor: feet(), onMark: !!mark.target }); // (the stars come down on his floor)
    fx.ring(cx, here(cx, cz), cz, piece.radius * 0.9, piece.radius, piece.over, fx.lookOf('star').core, 0.5);
    hooks.sound('ward', 0.8);
  }

  // the Falling Cut: down, hard — the blow is struck when his feet meet the ground
  function plungeDown(piece, power, blow) {
    player.vy = -piece.speed;
    player.dropping = true;
    plunge = { burst: piece.burst, power, blow };
  }

  const DO = {
    strike, dash, bolt, burst, cone, zone, trap, turret, ward, blink, chain, rain, plunge: plungeDown,
    // The Five Virtues — the dragic's: a step through shadow, minds heard and spoken to and taken, the hush, stones
    // thrown by thought, false selves, another shape, flight, another's body · the meric's: healing, an element
    // taken in and let out, the thorn
    port, speak, read, hush, hurl, stone, decoy, thrall, shift, fly, swap: swapWith, heal, absorb, letout: letOut, spike, spikes,
  };

  // an art that LASTS, and is on him now (pressed again, its key ends it)
  const lasting = (art) => (art.id === shape?.art.id ? 'shape' : art.id === flight?.art.id ? 'flight' : art.id === swap?.art.id ? 'swap' : art.id === held?.art.id ? 'held' : null);
  // …ended by its own key: at once — but an element held is LET OUT, which is a cast of its own
  function endLasting(art, key) {
    const what = lasting(art);
    if (!player.isEnabled() || player.hp <= 0) return false;
    if (what === 'shape') endShape();
    else if (what === 'flight') endFlight();
    else if (what === 'swap') endSwap();
    else if (what === 'held') {
      if (player.mode !== 'normal' || player.riding || player.haul || shape || swap) return false;
      const line = !player.peaceful && peaceAt(player.pos.x, player.pos.y, player.pos.z);
      if (player.peaceful || line) {
        hooks.blocked('peace', art, { key, line: line || undefined });
        return false;
      }
      player.faceYaw(aim().yaw);
      player.startArt({ anim: 'shove', time: 0.5, turn: false });
      queue.push({ at: clock + 0.2, piece: { kind: 'letout' }, power: held.power, blow: held.blow });
      hooks.used(art);
      hooks.sound('cast', 1);
    }
    return true;
  }

  // ---------- the cast ----------

  // an ENGINE: an art one of whose pieces is a turret, a trap or a zone, or a bolt that leaves a zone burning where
  // it bursts (the Fire Pot: RULINGS R31 refuses it in the ring — it is thrown, an engine, not hands and steel)
  const isEngine = (art) => art.does.some((p) => ENGINES.has(p.kind) || p.burst?.zone !== undefined);
  // …and an art the ring also refuses (RULINGS R41): one that takes him out of the bout or takes the bout over —
  // a step through shadow, flight, another shape, another's body, a mind taken, false selves
  const unringed = (art) => art.does.some((p) => RINGLESS.has(p.kind));
  // the ring's line, while a spar foe stands that refuses engines; else null
  function ring() {
    for (const t of live(feet())) if (typeof t.spar?.refusal === 'string') return t.spar.refusal;
    return null;
  }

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
    // in another shape, or another's body, there are no arts (its own key turns him back: cast, below)
    if (shape || swap) return 'shape';
    // flying: only what may be begun in the air (the Shadow Step — and F, the Falling Cut, which ends the flight)
    if (flight && !art.cast.air) return 'aloft';
    if (player.airborne && !art.cast.air) return 'air';
    if (!player.airborne && art.slot === 'air') return 'busy';
    if (isEngine(art) && ring() !== null) return 'ring'; // (the ring's own rule: nothing spent, no cooldown)
    if (unringed(art) && ring() !== null) return 'ring'; // (nor a way out of the bout, nor a hold on it: R41)
    if ((cooling[art.id]?.left ?? 0) > 0) return 'cooling';
    if (art.path === 'sword' && player.unarmed) return 'unarmed';
    // (a spell wants nothing in his hand: through his spellcaster it is stronger, from his bare hand quicker)
    for (const piece of art.does) {
      if (piece.kind === 'port' && portReach(piece, art) <= 0) return 'weak';
      if ((piece.kind === 'speak' || piece.kind === 'read') && !mindAt(piece.range)) return 'nomind';
      if ((piece.kind === 'thrall' || piece.kind === 'swap') && !mindAt(piece.range, 'beast')) return 'nomind';
      if (piece.kind === 'absorb' && !elementAt(piece)) return 'nothing';
      // (flight wants open sky: under a roof there is nowhere to rise to)
      if (piece.kind === 'fly' && underRoof(piece.height)) return 'roof';
    }
    return '';
  }

  // (key: the number key it was asked from, if any — for the HUD to nudge that tile)
  function cast(art, key = null) {
    // an art that lasts, and is on him: its own key ends it (whatever else would refuse a cast)
    if (art.cast.again && lasting(art)) return endLasting(art, key);
    const why = refusal(art);
    if (why) {
      if (why !== 'busy' && why !== 'air') hooks.blocked(why, art, { key, line: why === 'peace' ? peaceLine ?? undefined : undefined });
      return false;
    }
    // A spell goes through the spellcaster in his hand — or from his bare hand: softer, and ready again
    // sooner (CONFIG.paths.hands). Nothing else does.
    const spell = art.path === 'wizard';
    const focus = spell ? FOCI[focusInHand()] ?? null : null;
    const bare = spell && !focus;
    const cost = Math.max(1, Math.round(art.cost * (focus?.cost ?? 1)));
    if (!player.trySpend(cost)) {
      hooks.blocked('stamina', art, { key });
      return false;
    }
    // each art strikes with its own virtue: a cut with Athleticism, a spell with Wisdom …
    const power = pathPower(art.path) * (focus ? focus.power : bare ? CONFIG.paths.hands.power : 1);
    castWas = { crouched: !!player.crouching };
    // (he turns to what he aims at — but a step through shadow goes the way he looks, drawn to nothing: cast.straight)
    const mark = art.cast.straight ? { yaw: camYaw() + Math.PI, target: null } : aim();
    player.faceYaw(mark.yaw);
    // (a spell learned for a wand, thrown from an open hand: the hand's own cast)
    const wand = art.cast.anim === 'cast' || art.cast.anim === 'flick';
    player.startArt({ anim: bare && wand ? 'palm' : art.cast.anim, time: art.cast.time, turn: !!art.cast.turn });
    // (an art that lasts begins its wait when it ends: rest())
    const wait = art.cast.again ? 0 : art.cooldown * (focus ? focus.cooldown : bare ? CONFIG.paths.hands.cooldown : 1);
    if (wait > 0) cooling[art.id] = { left: wait, total: wait };
    const blow = blowOf(art, !!focus);
    for (const piece of art.does) queue.push({ at: clock + (piece.t ?? 0), piece, power, blow });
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
    // in another shape, or another's body: its bite (never his own swing)
    if (shape || swap) {
      bite();
      return true;
    }
    if (player.airborne && t.learned[FALLING.with] && !player.unarmed) return cast(FALLING) || true; // (in the air there is no plain swing to fall back on)
    if (focusInHand() && knowsWizardArt()) return cast(SPARK) || true;
    return false;
  }

  // the plain swing of the weapon in his hand, landing: every target in its arc. A trained man's arm is
  // in it (the edge, and Athleticism's power); a man with no mentor swings the weapon alone. (With a spellcaster
  // in hand F casts a Spark, never this; should it be swung all the same, it is a focus blow: no steel worn.)
  function swing() {
    const power = mentorId() ? pathPower('sword') : 1;
    return strike({ range: P.attackRange, arc: P.attackArcDeg, dmg: 1, weapon: true }, power, blowOf(null, !!focusInHand()));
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
      if (player.hp > 0) DO[q.piece.kind](q.piece, q.power, q.blow);
    }

    // a dash in hand: whatever he passes within its width is cut, once
    for (let i = dashes.length - 1; i >= 0; i--) {
      const d = dashes[i];
      for (const t of live(feet())) {
        if (d.hit.has(t) || Math.hypot(t.x - px(), t.z - pz()) > d.piece.width + t.r || !clear(px(), pz(), t)) continue;
        d.hit.add(t);
        land(t, damageOf(d.piece, d.power), px(), pz(), fxOf(d.piece), d.blow, steelOf(d.piece));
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
          land(t, damageOf(p, c.power), px(), pz(), { burn: p.burn, knock: 0 }, c.blow, steelOf(p));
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
      if (p.look === 'grove') {
        z.puff -= dt;
        while (z.puff <= 0) {
          z.puff += 0.09;
          const a = Math.random() * TAU;
          const r = Math.sqrt(Math.random()) * p.radius;
          fx.trail(z.x + Math.cos(a) * r, z.y + 0.2 + Math.random() * 0.5, z.z + Math.sin(a) * r, 'grove', 0.24);
        }
      }
      z.tick -= dt;
      if (z.tick <= 0) {
        z.tick += p.tick;
        for (const t of live(z.y)) {
          if (!t.hostile || t.spar || Math.hypot(t.x - z.x, t.z - z.z) > p.radius + t.r) continue; // (the ring's duelist: never)
          land(t, damageOf(p, z.power), z.x, z.z, { slow: p.slow, burn: p.burn, knock: 0 }, z.blow, false);
        }
        // (the meric's grove: he and his friends are mended while they stand in it)
        if (p.mend) {
          const n = damageOf({ dmg: p.mend }, z.power) * p.tick;
          if (Math.abs(feet() - z.y) < STOREY && Math.hypot(px() - z.x, pz() - z.z) <= p.radius) mend(n);
          foes?.mend(z.x, z.z, p.radius, n);
        }
      }
      if ((z.left -= dt) <= 0) {
        z.laid.remove();
        zones.splice(i, 1);
      }
    }

    for (let i = traps.length - 1; i >= 0; i--) {
      const t = traps[i];
      const caught = live(t.y).find((q) => q.hostile && !q.spar && Math.hypot(q.x - t.x, q.z - t.z) < t.piece.radius + q.r); // (the ring's duelist steps over it)
      if (caught) {
        land(caught, damageOf(t.piece, t.power), t.x, t.z, { root: t.piece.root, knock: 0 }, t.blow, false);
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
        if (q.spar) continue; // (it does not aim at the ring's duelist)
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
        launchBolt(p.bolt, t.power, t.blow, { x: t.x + sx * 0.55, y: t.y + 0.72, z: t.z + sz * 0.55, yaw: t.yaw, target: mark, ox: t.x, oz: t.z, floor: t.y, engine: true });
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
        stars.push({ x, z, y: groundAt(x, z, r.floor + 0.5), cx: r.cx, cz: r.cz, t: 0, dur: 0.42, burst: r.piece.burst, power: r.power, blow: r.blow, glow: fx.takeGlow(fx.lookOf('star').core, 1.5, 1), sx: (Math.random() - 0.5) * 5, sz: (Math.random() - 0.5) * 5 });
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
        burst({ ...s.burst, at: 'point' }, s.power, s.blow, s.x, s.z, s.y, s.cx, s.cz); // (one fallen past a wall strikes nothing beyond it)
      }
    }

    if (wardLeft > 0 && (wardLeft -= dt) <= 0) {
      wardLeft = 0;
      putOn();
      fx.setDome(false);
    }

    stepLasting(dt);

    // the Falling Cut lands with him
    if (plunge && !player.airborne) {
      const p = plunge;
      plunge = null;
      player.dropping = false;
      burst({ ...p.burst, at: 'point' }, p.power, p.blow, px(), pz());
    }

    fx.update(dt, player);
  }

  // ---------- what lasts on him, each step (The Five Virtues) ----------
  function stepLasting(dt) {
    // he is being taken somewhere (the walk home spent, the saddle, his bed), or is down, or is in a place of peace
    // (Highstrand, the city's streets: martia.js holds player.peaceful there): nothing of it goes with him
    const taken = player.hp <= 0 || player.riding || player.mode === 'sleep' || !!player.route || !!player.peaceful;
    if (hushLeft > 0 && ((hushLeft -= dt) <= 0 || player.hp <= 0 || player.peaceful)) { // (no hush past the city's gate guards)
      hushLeft = 0.001;
      endHush(false);
    }
    biteWait = Math.max(0, biteWait - dt);
    if (biteT >= 0 && (shape || swap)) {
      biteT += dt;
      if (!bit && biteT >= BITE.time * BITE.lands) {
        bit = true;
        biteLands();
      }
      if (biteT >= BITE.time) biteT = -1;
    }
    if (shape) {
      const b = shape.form.body;
      b.group.position.set(px(), player.pos.y, pz());
      b.group.rotation.y = player.facing;
      b.update(dt, { speed: Math.hypot(player.vel.x, player.vel.y), windup: 0, attack: biteT >= 0 ? Math.min(1, biteT / BITE.time) : -1, hurt: 0, dead: 0, alert: true });
      if ((shape.left -= dt) <= 0 || taken) endShape();
    }
    if (flight && ((flight.left -= dt) <= 0 || taken || player.dropping || !player.airborne || player.mode === 'swim' || underRoof(player.aloft?.height ?? 0))) endFlight();
    if (swap) {
      const f = swap.foe;
      f.x = px();
      f.z = pz();
      f.facing = player.facing;
      f.pace = Math.hypot(player.vel.x, player.vel.y);
      f.attack = biteT >= 0 ? Math.min(1, biteT / BITE.time) : -1;
      if (f.hp <= 0) endSwap('thrown'); // (the body he wore is dead: he is thrown back into his own)
      else if ((swap.left -= dt) <= 0 || taken) endSwap();
    }
    if (held) {
      const h = held.spec.held;
      held.tick -= dt;
      if (held.tick <= 0) {
        held.tick += 0.5;
        if (h.regen) mend(h.regen * 0.5); // (water in him: his wounds close)
        if (h.sear) {
          // (fire in him: what comes too near is burned)
          for (const t of live(feet())) {
            if (!t.hostile || t.spar || Math.hypot(t.x - px(), t.z - pz()) > 2.2 + t.r || !clear(px(), pz(), t)) continue; // (the ring's duelist: never)
            land(t, damageOf({ dmg: h.sear * 0.5 }, held.power), px(), pz(), { knock: 0 }, held.blow);
          }
        }
      }
      if (held && ((held.left -= dt) <= 0 || player.hp <= 0)) {
        const was = held;
        held = null;
        putOn();
        rest(was.art);
        if (player.hp > 0) hooks.say?.('faded', was.kind);
      }
    }
    for (let i = doubles.length - 1; i >= 0; i--) {
      const d = doubles[i];
      if (d.walk > 0) {
        d.walk -= dt;
        const nx = d.x + Math.sin(d.yaw) * 2.4 * dt;
        const nz = d.z + Math.cos(d.yaw) * 2.4 * dt;
        if (solidAt(colliders(), nx, nz, 0.4, d.y)) d.walk = 0;
        else {
          d.x = nx;
          d.z = nz;
          d.y = groundAt(nx, nz, d.y + 0.5);
        }
      }
      d.fig?.place(d.x, d.y, d.z, d.yaw, 0.45 + 0.15 * Math.sin(clock * 9 + i * 2));
      if (d.lure) {
        d.lure.x = d.x;
        d.lure.z = d.z;
      }
      if (d.lure && d.lure.hp <= 0) endDouble(d, i, true);
      else if ((d.left -= dt) <= 0 || player.peaceful) endDouble(d, i, false); // (false selves stay outside the city's peace)
    }
    for (let i = lingers.length - 1; i >= 0; i--) {
      if ((lingers[i].left -= dt) > 0) continue;
      lingers[i].laid.remove();
      lingers.splice(i, 1);
    }
    for (let i = rising.length - 1; i >= 0; i--) {
      const r = rising[i];
      r.t += dt;
      const k = Math.min(1, r.t / r.dur);
      r.mesh.position.set(r.x, r.y0 + (r.y1 - r.y0) * k * (2 - k), r.z);
      r.mesh.rotation.y += dt * 3;
      if (k >= 1) {
        fx.release(r.mesh);
        rising.splice(i, 1);
      }
    }
    if (charged && charged.until <= clock) charged = null;
  }

  // everything in the air and on the ground taken away (a death, a journey, the day's end)
  function reset() {
    // (what lasted on him is over, with no wait and no word: a body worn is given back, and he is in his own)
    const lasted = [shape?.art, flight?.art, swap?.art, held?.art].filter(Boolean);
    endShape();
    endFlight();
    endSwap(null);
    held = null;
    hushLeft = hushLeft > 0 ? 0.001 : 0;
    endHush(false);
    for (const a of lasted) delete cooling[a.id];
    while (doubles.length) endDouble(doubles[0], 0, false);
    while (lingers.length) lingers.pop().laid.remove();
    while (rising.length) fx.release(rising.pop().mesh);
    charged = null;
    biteT = -1;
    wardGuard = 0;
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
    putOn();
    fx.setDome(false);
    showDone(); // (a device drawn for a cast, or his borrowed weapon, put back as the cast is cut short)
  }

  // the six keys as the HUD draws them: [{ slot: the key 1–6, art | null, state, wait }] (none with no mentor)
  //   state: 'ready' · 'wait' (wait = 0..1 of its cooldown left) · 'on' (an art that lasts, and is on him now:
  //   its key ends it; left = seconds of it left) · 'empty' (nothing on the key)
  function bar() {
    if (!getTraining()) return [];
    return [1, 2, 3, 4, 5, 6].map((k) => {
      const art = onKey(k);
      if (!art) return { slot: k, art: null, state: 'empty', wait: 0 };
      const c = cooling[art.id];
      if (c && c.left > 0) return { slot: k, art, state: 'wait', wait: c.left / c.total };
      const on = lasting(art);
      if (on) return { slot: k, art, state: 'on', wait: 0, left: on === 'shape' ? shape.left : on === 'flight' ? flight.left : on === 'swap' ? swap.left : held.left, holds: on === 'held' ? held.kind : null };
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
    ring, // the ring's line while a spar foe stands that refuses engines, else null (ascent.js says it)
    // for the Proving Ground and the smoke suite
    ready(id) {
      delete cooling[id];
    },
    readyAll() {
      for (const id in cooling) delete cooling[id];
    },
    // what an art has laid on him that lasts (the glue's, the Character page's and the benches' window on it)
    lasts: () => ({ hush: hushLeft > 0 ? hushLeft : 0, shape: shape ? { kind: shape.kind, left: shape.left } : null, flight: flight ? { left: flight.left } : null, swap: swap ? { kind: swap.foe.kind, left: swap.left } : null, held: held ? { kind: held.kind, left: held.left } : null, doubles: doubles.length }),
    // how far the Shadow Step carries him now (0: not yet), by his Influence
    portReach: (art) => {
      const piece = art.does.find((d) => d.kind === 'port');
      return piece ? portReach(piece, art) : 0;
    },
    state: () => ({ bolts: bolts.length, zones: zones.length, traps: traps.length, turrets: turrets.length, ward: wardLeft > 0, queue: queue.length, stars: stars.length + rains.length, lingers: lingers.length, doubles: doubles.length, showing: showLeft > 0 ? showItem : null, cooling: Object.fromEntries(Object.entries(cooling).filter(([, c]) => c.left > 0).map(([k, c]) => [k, +c.left.toFixed(2)])) }),
  };
}
