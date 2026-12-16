// The five masters' arts and the Ascension, walked in plain node (a dev tool, not the game):
//   node scripts/bench/ascent.node.mjs
// The whole world is built for real — every house, collider and tree — with the player, the
// granary's rats, the five masters at their places (src/ascent/mentors.js, as the glue builds them),
// the arts, the foes and the three pieces of work, and then stepped by hand at thirty frames a second.
// His training is written into the save as state.js reads it (`training`: his mentor, his title, what
// he has learned, his six keys, his spellcaster), and every art is cast through the key it is on:
//   · every art of all five kinds (each learned from its own master: 41 on the keys, the Falling Cut
//     and the Spark) is cast at every target of every master's place, from that target's own floor (its
//     `y`): it must be cast, land on that place's targets if its row has a blow for them — on the one
//     aimed at, for an art aimed at one — strike nothing if it has none, and leave him on his feet on a
//     floor. The dragic's and the meric's are held to their own rules there: a master's mind heard and
//     spoken into from within the art's reach (and never taken), a wolf's taken and its body worn, the
//     Shadow Step ending where a man may stand, a flight begun only under open sky — in no room, and
//     under no doorway's lintel — and one carried under either ended at once, an element taken in only
//     where one stands within reach, and what lasts ended by its own key;
//   · each art strikes with its own virtue: for a man who knows a cut, a spell, a device, a dark art and
//     a meric's, every blow is the rule's own number (its measure × his weapon and training, or his
//     rank, × ITS virtue's power), and one virtue raised raises its own kind's blows alone; the
//     Character page says each figure as it is dealt, at every rank, through every spellcaster and
//     from a bare hand;
//   · a cut with a spellcaster in hand borrows his weapon and strikes as it does; with empty hands no
//     cut is made; every one of the wizard's twelve spells is cast from a bare hand at every rank, at
//     CONFIG.paths.hands' share of its power and ready again in its share of the wait — and through
//     the wand, the book and the staff at each one's own power, wait and cost;
//   · the plain swing strikes — a man with no mentor's is his weapon alone;
//   · a snare ends the boar's rush — one under way, and one it is still pawing the ground for — and
//     lets its pawing pose go; a gore it is winding up at a man in its reach still lands;
//   · no art carries him through a wall, a shut door, a gate or a rail — the hovel's, and each master's
//     place's, found from what the place gives — at any frame rate, nor wedges him into a crack; no bolt
//     passes a thin wall, and one a wall stops ends there; a Springald set down hard against a wall, or
//     beside one, stands clear of it and of him, and shoots only what it can see. The Shadow Step alone
//     goes through what stands between — under open sky, and only to where a man may stand out of
//     doors: within walls, or under the ground, it is stopped as the Storm Step is;
//   · Storm Step sets him down as far on as he is told, and the Shadow Step as far as his Influence
//     carries it;
//   · the wolves are driven off with three watch fires, the boar charges and is
//     taken in the covered pit, the bandits' chief is talked off the road — and
//     each of them refused to a man of too little Wisdom;
//   · a man who mounts in the middle of a fight has left it: the pack goes home and is whole again;
//     a foe turned for home steps round him where he stands in its way (in the open and between two
//     trunks), and one that lost him out past its leash goes home and is whole there too;
//   · a foe goes round a house that stands between it and him, or its ground — and one held fast
//     against what it cannot get round does not stay there to be struck: it gives him up;
//   · a blow is not forgotten in a breath: struck from beyond their sight the pack comes for him, and
//     no leash turns it home while his blows keep landing (the boar, shot from afar, charges him) —
//     while a man who only runs is given up at the leash, as ever; yet no grudge carries the boar or
//     the bandits past CONFIG.arc.reach: there they give him up, whole. A blow rouses the struck foe's
//     own band and no other, and a militiaman's blow is his own; a foe far out is held out of every
//     collider in the world, not only those about its ground;
//   · a man who has fallen finishes nothing — the last wolf burned, the chief burned (no rout), the
//     boar over the covered pit: nothing paid, and all whole when he wakes; and the pit is covered
//     only for a man still at it;
//   · the bandits' toll posts are come to along the road, from either side, before any of them
//     sees him;
//   · the parley's truce: the chief comes to him wherever he waits, and stands there for as long as
//     the talk lasts; "Not today." lets him go back unharmed (and outstaying it does not); a man
//     who goes off is given up without a fight; no one comes out while the chief is from his fire;
//     a blow under the truce ends the talk, and its last word wins nothing; an answer given stands
//     though the chief's last line is not heard out;
//   · the bounties are paid in coin, and no virtue gains a point of XP anywhere.
// Exits 1 on any fault. Seconds, where the smoke suite's `paths` and `ascension`
// take minutes: run it after touching an art's row, arts.js, foes.js or arc.js.
// (scripts/bench/virtues.node.mjs proves what each of the dragic's and the meric's arts DOES; this walks
// them, with every other art, through the places and the rules all arts share.)
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { BODY_HEIGHT } = await import('../../src/scene/floors.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD, walkGap, masterGap, underGap } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { handDamage } = await import('../../src/state/gear.js');
const { CONFIG, MASTER_ORDER, masterWho, masterOfPath } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { rectOnLine, solidAt, rectCorner } = await import('../../src/combat/bump.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { createFoes } = await import('../../src/combat/foes.js');
const { createArc } = await import('../../src/ascent/arc.js');
const { createMasters } = await import('../../src/ascent/mentors.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};

// ---------- the world, as ascent.js puts it together ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
// the floors of the masters' places, as main.js keeps them (`insides`: the land wherever nothing is built over it)
const insides = createInsides(terrainHeight);
const groundAt = (x, z, fromY) => insides.groundAt(x, z, fromY);
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.groundAt = groundAt; // (as main.js gives it him: he walks the places' floors — the hall's flags, the workshop's)
player.bound = REALM_BOUND;
player.trySpend = () => true; // (stamina is the smoke suite's to count)
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const fx = createArtFx(scene);
const sound = () => {};
// the five masters at their places, as the glue builds them: each place's targets, post, bench and walls
const masters = createMasters({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx });
let camYaw = 0;
const struck = []; // [art id | 'swing', what was struck, damage, the thing struck]
const refused = [];
const shown = []; // what was put in his hand for a cast ('weapon', borrowed for a cut; 'crossbow'), and null as it went
const said = []; // every toast, caption and line of talk, as it comes
const artSaid = []; // what an art found out or could not do, for the narrator to tell: [what, …] (arts.js hooks.say)
const minded = []; // a mind read or spoken into: [how, the mind]
let pick = () => 0; // which reply a talk takes: (line, replies) → index
// a talk held open at its next question (the world can then be stepped behind it), and a talk left
const LEFT = Symbol('the talk was left');
let holding = false;
let gate = null; // { resolve, reject } of the question being held
let deaf = false; // the talk cannot be called off (to try what its last word is then worth)
let leftTalks = 0;
let leaveAt = null; // a line under which he leaves the talk (Esc), once: a regex
let arc;
const foes = createFoes({
  scene,
  player,
  colliders: () => world.colliders,
  groundAt,
  hooks: { hurt: (amount, x, z) => player.takeDamage(amount, x, z), sound, struck: () => {}, died: (f) => arc.died(f), noticed: (f) => arc.noticed(f), truceBroken: () => arc.truceBroken(), fx },
});
arc = createArc({
  scene,
  player,
  foes,
  fx,
  colliders: () => world.colliders,
  groundAt,
  hooks: {
    toast: (text) => said.push(text),
    caption: (text) => said.push(text),
    sound,
    talk: async (npc, script) => {
      try {
        return await script({
          say: async (who, text, o = {}) => {
            said.push(`${who}: ${text}${o.aside ? ` (${o.aside})` : ''}${o.replies ? ` [${o.replies.join(' | ')}]` : ''}`);
            want(text.length <= 118, `a line of ${text.length} letters at a parley: ${text}`);
            if (leaveAt?.test(text)) {
              leaveAt = null;
              throw LEFT; // (as ui/talk.js leave() ends the step in hand)
            }
            if (!o.replies) return undefined;
            for (const r of o.replies) want(r.length <= 60, `a reply of ${r.length} letters at a parley: ${r}`);
            if (holding) await new Promise((resolve, reject) => (gate = { resolve, reject }));
            return pick(text, o.replies);
          },
          pause: async () => {},
        });
      } catch (e) {
        if (e !== LEFT) throw e;
        return null; // (as ascent.js's staged() answers for a talk left part-way)
      }
    },
    act: (anim, seconds) => player.startArt({ anim, time: seconds, turn: false }),
    paid: () => {},
    free: () => player.isEnabled() && player.hp > 0,
    leaveTalk() {
      leftTalks += 1;
      if (deaf) return;
      const g = gate;
      gate = null;
      g?.reject(LEFT);
    },
  },
  // the master who gave the work, by name (the bounty's word), as the glue gives it: his mentor's
  mentorWho: () => (S.mentorId() ? masterWho(S.mentorId()) : ''),
});
const fixed = [...masters.targets]; // what the arts may strike at the five places (each knows its `master`)
const extra = []; // marks stood up by a check of its own
// the people whose minds can be heard (never taken), as the glue gives them: the masters, each where he stands
const minds = () => MASTER_ORDER.map((id) => ({ x: masters[id].spot.x, z: masters[id].spot.z, y: masters[id].where().y, top: 1.6, person: true, master: id, name: masterWho(id) }));
// what of the world stands near enough to take in: here, what the masters' places offer (Elder Oswin's grove)
const elementsBy = (x, z, y, range) => MASTER_ORDER.flatMap((id) => masters.places[id].elements ?? []).filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0));
// Where a man may stand, as the glue tells the arts — the glue's OWN line, lifted out of ascent.js's text (the glue
// wants the game's page, and cannot be loaded here): the walkable land, a master's ground — and under the ground
// only from under it. A copy written out here would go on saying what the glue said the day it was copied.
const walkableLines = readFileSync(new URL('../../src/ascent/ascent.js', import.meta.url), 'utf8').split(/\r?\n/).filter((line) => /^\s*walkable: \(x, z\) => .+,$/.test(line));
if (walkableLines.length !== 1) throw new Error(`ascent.js has ${walkableLines.length} lines "walkable: (x, z) => …," in its hooks — this bench must be taught the new shape`);
const standable = new Function('walkGap', 'masterGap', 'underGap', 'player', `'use strict';\nconst hooks = {\n${walkableLines[0]}\n};\nreturn hooks.walkable;`)(walkGap, masterGap, underGap, player);
const arts = createArts({
  player,
  fx,
  foes,
  targets: () => [...rats.targets, ...fixed, ...foes.targets(), ...extra],
  colliders: () => world.colliders,
  groundAt,
  peaceAt: (x, y, z) => insides.peaceAt(x, y, z), // (a room's own rule, as the glue gives it)
  roomAt: (x, y, z) => insides.roomAt(x, y, z), // (the room a pot is thrown in: it comes down in it)
  skyAt: (x, y, z, up) => insides.skyAt(x, y, z, up), // (what stands over a man's head, as the glue gives it: no flight under it)
  camYaw: () => camYaw,
  hooks: {
    struck: (target, damage, art) => struck.push([art?.id ?? 'swing', target.kind ?? target.foe?.kind ?? 'rat', damage, target]),
    used: () => {},
    blocked: (why, art, { key = null } = {}) => refused.push(`${art?.id ?? `key ${key}`}: ${why}`), // (an empty key names no art)
    sound,
    shake: () => {},
    tip: () => null,
    show: (item) => shown.push(item),
    say: (...what) => artSaid.push(what),
    minds,
    mind: (how, mind) => minded.push([how, mind]),
    elements: elementsBy,
    walkable: standable,
  },
});

const step = (seconds, dt = 1 / 30) => {
  for (let t = 0; t < seconds; t += dt) {
    player.update(dt, camYaw, world.colliders);
    masters.update(dt, player);
    foes.update(dt);
    arc.update(dt);
    arts.update(dt);
  }
};
// he is stood at a spot (on the floor at or under `y`: the topmost, if none is given), whole in limb as he was,
// turned (and his eye turned) to another
const put = (x, z, toX, toZ, y = Infinity) => {
  const hp = player.hp;
  player.respawn(x, z, y);
  player.hp = hp;
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI; // (the eye stands behind him)
};
const st = S.getState();
const xp = () => JSON.stringify(st.stats);
const xp0 = xp();
const heard = (re) => said.some((line) => re.test(line));
const VIRTUES = Object.keys(S.STAT_NAMES); // (the five virtues, as the save names them)
// The work pays coins and a line of history, never XP. Each piece is looked at as it is paid: his virtues then
// against what they were when it was put in hand (xpAt, taken with its coins). The last check ("and what it all
// paid") cannot see it alone: the levels the gates ask for are SET in this bench, a virtue written whole with no XP,
// and copies of the save are put back — either would wipe XP a piece of work had paid before that check looks.
let xpAt = xp0;
const noXp = (what) => {
  const was = JSON.parse(xpAt);
  const grown = VIRTUES.filter((k) => st.stats[k].xp !== was[k].xp || st.stats[k].level !== was[k].level);
  return want(!grown.length, `${what}: XP paid (${grown.map((k) => `${k} ${JSON.stringify(was[k])} → ${JSON.stringify(st.stats[k])}`).join(', ')})`);
};

// ---------- his training, as a save holds it ----------
// He is a master's squire as state.js reads a save's `training`: the arts given learned (on a day), his keys as
// given (the first six of them, in order, unless told), a spellcaster in his hand if one is given (he knows a
// spell), and the title his virtues make him (paths.js titleOf, as a load or a lesson settles it). Each art is
// cast through the key it is on, as a number key casts it (arts.use).
const DAY = '2026-06-01';
function train(ids, { mentor = 'warin', keys = ids.slice(0, 6), focus = null } = {}) {
  st.training = {
    mentor,
    since: `${DAY}T12:00:00.000Z`,
    title: P.titleOf(st.stats, null, CONFIG.masters[mentor].path),
    learned: Object.fromEntries(ids.map((id) => [id, DAY])),
    keys: [0, 1, 2, 3, 4, 5].map((i) => keys[i] ?? null),
    ...(focus ? { focus } : {}),
  };
}
const keyOf = (id) => S.keysOf().indexOf(id) + 1; // (0: on no key — and arts.use(0) says the key is empty)
const useArt = (id) => arts.use(keyOf(id));
const allOf = (pathId) => P.artsOf(pathId).map((a) => a.id); // a kind's arts, in their order (six, twelve or eleven)
// the six keys an art is carried on: its kind's arts six at a time, in their order (the first six, for one that
// is on no key of its own: the Falling Cut, the Spark)
const sixWith = (art) => {
  const kind = allOf(art.path);
  const i = Math.max(0, kind.indexOf(art.id));
  return kind.slice(i - (i % 6), i - (i % 6) + 6);
};

// ---------- where he stands at a master's place: found from what the place gives ----------
// Every check at a place stands on its own fields — its targets (each on its floor, its `y`), its post, the floors
// and colliders it built — and never on a number of the bench's: the places are being built, and stand-ins stand
// where the real ones will.
const CLEAR = 0.15; // a line is looked along this far clear of anything solid (no line slips between two of the
// yard's rail posts so: they stand closer than twice their girth)
// the colliders within R of (x, z), whatever their shape (a circle, an upright rect, a turned one)
function collidersNear(x, z, R) {
  return world.colliders.filter((c) => {
    if (c.r !== undefined) return Math.hypot(c.x - x, c.z - z) < R + c.r;
    if (c.cos !== undefined) return Math.hypot(c.x - x, c.z - z) < R + Math.hypot(c.halfX, c.halfZ);
    return c.minX < x + R && c.maxX > x - R && c.minZ < z + R && c.maxZ > z - R;
  });
}
// how far along a way from (x, z), on the floor at y, the first solid thing is (looked for to `max`), or Infinity
function firstSolid(list, x, z, dx, dz, y, max) {
  for (let s = 0; s <= max; s += 0.05) if (solidAt(list, x + dx * s, z + dz * s, CLEAR, y)) return s;
  return Infinity;
}
// is the straight line from a to b, on the floor at y, clear of everything solid (its last `short` not looked at)?
function clearLine(list, ax, az, bx, bz, y, short = 0) {
  const d = Math.hypot(bx - ax, bz - az);
  if (d <= short || d < 1e-6) return true;
  return firstSolid(list, ax, az, (bx - ax) / d, (bz - az) / d, y, d - short) === Infinity;
}
// how far a point is from the line between a and b
function offLine(p, ax, az, bx, bz) {
  const lx = bx - ax;
  const lz = bz - az;
  const k = Math.max(0, Math.min(1, ((p.x - ax) * lx + (p.z - az) * lz) / (lx * lx + lz * lz || 1)));
  return Math.hypot(p.x - (ax + lx * k), p.z - (az + lz * k));
}
// is the whole fan a bolt may fly in from (x, z) to target t — `spread` to either side of the straight way, by the
// bolt's own girth and a hand's breadth more (it leaves his hand, not his middle) — clear of everything solid but
// the target's own post?
function fanClear(list, x, z, t, y, { spread, radius }) {
  const rest = list.filter((c) => !solidAt([c], t.x, t.z, 0.02, t.y));
  const to = Math.atan2(t.x - x, t.z - z);
  const far = Math.hypot(t.x - x, t.z - z) + t.r;
  for (const a of [to - spread, to, to + spread]) {
    for (let s = 0.6; s <= far; s += 0.1) if (solidAt(rest, x + Math.sin(a) * s, z + Math.cos(a) * s, radius + 0.25, y)) return false;
  }
  return true;
}
// Where he stands to try an art on target t from about d paces: on its floor (within 0.3 of its `y` — the land,
// the hall's flags, the workshop's carved floor), where a man may stand (not past the land's edge: Elder Oswin's
// glade lies in a wood no man walks, and one set down in it is put back on the walked land, wherever that is),
// clear of anything solid by more than his girth, with nothing solid between him and it and no other target within
// a pace of his line to it. Tried at d first (then a little nearer or farther), every way round, the way toward
// `toward` first. → { x, y, z }, or null.
// `fan` — { spread, radius }, for a bolt thrown wide of its mark (its row's `spread`: the Wild Bolt): the whole fan
// it may fly in is clear too. A stump two hands off his line stops one such bolt in six, and that is the stump's
// doing, not the art's: the table below wants the art to strike on its one cast.
function standBefore(t, toward, d, fan = null) {
  const floor = t.y ?? groundAt(t.x, t.z);
  const base = Math.atan2(toward.x - t.x, toward.z - t.z);
  const list = collidersNear(t.x, t.z, d + 2);
  const others = fixed.filter((o) => o !== t && Math.abs((o.y ?? floor) - floor) <= 2 && Math.hypot(o.x - t.x, o.z - t.z) < d + 3);
  for (const r of [d, d - 0.5, d + 0.5, d - 1, d + 1, d - 2].filter((k) => k >= 1.2)) {
    for (let i = 0; i < 72; i++) {
      const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 36);
      const x = t.x + Math.sin(a) * r;
      const z = t.z + Math.cos(a) * r;
      const y = groundAt(x, z, floor + 0.5);
      if (Math.abs(y - floor) > 0.3 || solidAt(list, x, z, 0.5, y) || REALM_BOUND.clamp({ x, z })) continue;
      if (!clearLine(list, x, z, t.x, t.z, y, t.r + 0.4)) continue; // (short of the target's own post and arms)
      if (others.some((o) => offLine(o, x, z, t.x, t.z) < o.r + 1)) continue;
      if (fan && !fanClear(list, x, z, t, y, fan)) continue;
      return { x, y, z };
    }
  }
  return null;
}
// …and by a thing of a place that can be taken into his body (the meric's Absorb): a step and a half clear of it, on
// the open ground, where a man may stand, the way toward `toward` first. → { x, y, z }, or null.
function standBy(e, toward) {
  const base = Math.atan2(toward.x - e.x, toward.z - e.z);
  const r = (e.r ?? 0) + 1.5;
  for (let i = 0; i < 72; i++) {
    const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 36);
    const x = e.x + Math.sin(a) * r;
    const z = e.z + Math.cos(a) * r;
    const y = groundAt(x, z);
    if (!solidAt(world.colliders, x, z, 0.5, y) && !REALM_BOUND.clamp({ x, z })) return { x, y, z };
  }
  return null;
}
const stands = new Map();
// …from the side of the place its master `m` stands on (toward his post), found once
function spotFor(t, d, m, fan = null) {
  const key = `${fixed.indexOf(t)}@${d}${fan ? `~${fan.spread}/${fan.radius}` : ''}`;
  if (!stands.has(key)) stands.set(key, standBefore(t, masters[m].place.post, d, fan));
  return stands.get(key);
}
// the fan an art's bolt may fly in, if its row throws it wide of its mark — { spread, radius } — or null
const fanOf = (art) => {
  const wide = art.does.find((piece) => piece.spread > 0);
  return wide ? { spread: wide.spread, radius: wide.radius ?? 0 } : null;
};

// ---------- every art, at every target of each master's place ----------
// A man may learn all five kinds, each from its own master (One Kind Each), so a man who knows every art — every
// virtue at 20, a combined style — is each master's squire in turn and tries every art at every target of that master's
// place, each kind's arts on his keys six at a time and his staff in hand (a cut borrows his weapon from it). He
// stands on the target's own floor (standBefore), his eye behind him. What is asked of each art is read from its own
// row (paths.js `does`):
//   · one with a blow for a thing that stands there must land it — on that place's targets, and an art aimed at one
//     on that one; one with none (a ward, a shout that only staggers, a hush, a mending) strikes for nothing;
//   · a mind HEARD or spoken into is the place's own master's, his eye turned to him: reached from within the art's
//     range, walls or no walls, and refused from beyond it. A mind TAKEN is never a master's: refused before him, and
//     done to a wolf of the bench's stood before the target (its mind his for a while; its body worn, and given back);
//   · the Shadow Step ends within his reach where a man may stand: out of doors if he began under open sky, in his
//     own room if he began in one;
//   · a flight is begun only under open sky (in a room it is refused), and an element is taken in only where one
//     of the place's own stands within the art's reach (elsewhere it is refused);
//   · what lasts on him — a shape, a flight, another's body, an element held — is ended by its own key;
// and every one leaves him on his feet on a floor.
const atArmsLength = new Set(['whirl', 'rising', 'falling', 'storm', 'push', 'flames', 'shout', 'tempest', 'stormstep']);
const AIMED = new Set(['lunge', 'flash', 'whirl', 'rising', 'edge', 'storm', 'spark', 'firebolt', 'frost', 'fireball', 'crossbow', 'arbalest', 'wild', 'grasp', 'thorn']);
const has = (art, ...kinds) => art.does.some((piece) => kinds.includes(piece.kind));
// laid on the ground: for what walks into them, which a target never does (a snare, caltrops, the Living Grove)
const laid = new Set(P.ARTS.filter((a) => a.does.every((piece) => piece.kind === 'zone' || piece.kind === 'trap')).map((a) => a.id));
// What a piece deals to a thing that stands at a place — which neither fights back nor has a mind (arts.js): a
// thing laid on the ground waits for what walks into it, the Wrath's spears rise under foes alone, and the Aura
// Blast fells minds. The rest land their own number: a blow's, a bolt's, or the burst it ends in.
const forFoes = (piece) => piece.kind === 'zone' || piece.kind === 'trap' || piece.kind === 'spikes' || piece.under !== undefined;
const blowOf = (piece) => (forFoes(piece) ? 0 : Math.max(piece.dmg ?? 0, piece.burst?.dmg ?? 0, piece.bolt?.dmg ?? 0));
const lands = (art) => art.does.some((piece) => blowOf(piece) > 0);
const ALL = P.allNumbered().map((a) => a.id);
const open = ROAD.at(150); // open country on the east road, clear of everything, for what is laid on the ground
console.log(`every art, at every target of each master's place (a man who knows all ${ALL.length}, every virtue at 20):`);
st.rank = 'Lord';
for (const k of VIRTUES) st.stats[k] = { level: 20, xp: 0 };
// one cast, and what it did: { cast, blows } (`before`: what the bench sets by him once he stands there, for the cast)
function tryArt(art, from, at, before = null) {
  arts.reset();
  arts.readyAll();
  foes.clear('bench');
  struck.length = 0;
  refused.length = 0;
  artSaid.length = 0;
  minded.length = 0;
  player.hp = player.maxHp;
  put(at.x, at.z, at.x + Math.sin(from), at.z + Math.cos(from), at.y + 0.5);
  step(0.3);
  before?.();
  let cast = false;
  if (art.slot === 'air') {
    player.launch(9.4);
    step(0.35);
    cast = arts.attack(); // (F in the air)
  } else if (art.slot === 'basic') cast = arts.attack();
  else cast = useArt(art.id);
  step(art.id === 'springald' ? 6 : art.id === 'starfall' ? 5 : 3.2);
  return { cast, blows: struck.filter((s) => s[0] === art.id) };
}
// what every cast must leave: him cast, upright, somewhere, on his feet on a floor, and no strange blow
function leftWhole(art, where, cast) {
  want(cast, `${art.name} ${where} was not cast (${refused.join('; ') || 'no reason given'})`);
  want(player.mode === 'normal', `${art.name} ${where} left him in mode ${player.mode}`);
  want(['x', 'y', 'z'].every((k) => Number.isFinite(player.pos[k])), `${art.name} ${where} left him nowhere (${player.pos.x}, ${player.pos.y}, ${player.pos.z})`);
  const floor = groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
  want(Math.abs(player.pos.y - floor) < 0.05, `${art.name} ${where} left him off the floor (his feet at ${player.pos.y.toFixed(2)}, the floor at ${floor.toFixed(2)})`);
}
// the doors and gates of a master's place (each an E of its own)…
const doorsOf = (m) => masters[m].place.spots.filter((sp) => typeof sp.act === 'function' && /\b(door|gate)\b/.test(String(sp.label)));
// …each asked by its own E (the spot's act) to open, or to shut — he stands far off
const swingAll = (to) => {
  put(open.x, open.z, open.x + open.dx, open.z + open.dz);
  for (const m of MASTER_ORDER) {
    for (const sp of doorsOf(m)) if (String(sp.label).startsWith(to === 'open' ? 'open' : 'shut')) want(sp.act(player) === true, `${masterWho(m)}'s ${sp.id} would not ${to}`);
  }
  step(3);
  for (const m of MASTER_ORDER) for (const sp of doorsOf(m)) want(String(sp.label).startsWith(to === 'open' ? 'shut' : 'open'), `${masterWho(m)}'s ${sp.id} is not ${to} (its E: ${String(sp.label)})`);
};
// What stands over a man whose feet are at (x, y, z), by the places' own boxes (the camera's: insides.boxes — a
// lintel, a wall over a doorway, a floor, a roof of rock): 'stone' if one begins between the top of his head and
// the height he would fly at; 'sky' if none stands over him at all; null if one does that is neither (not met at
// any place: told, if it ever is).
const FLY = P.ARTS.find((a) => has(a, 'fly'));
const flyHeight = FLY.does.find((piece) => piece.kind === 'fly').height;
const overHead = (x, y, z) => {
  const over = insides.boxes.filter((b) => x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && b.maxY > y);
  if (!over.length) return 'sky';
  return over.some((b) => b.minY >= y + BODY_HEIGHT && b.minY <= y + flyHeight) ? 'stone' : null;
};
// What the dragic's and the meric's arts are held to at a target (see above). One art, cast as its row asks:
// → what tryArt gives of the cast to be weighed with the rest, or null where the rule refuses it (and it was refused).
const tally = { heard: 0, beyond: 0, taken: 0, kept: 0, stepped: 0, flown: 0, roofed: 0, unsure: 0, held: 0, bare: 0 };
function byItsRule(art, t, at, m, where) {
  const face = Math.atan2(t.x - at.x, t.z - at.z);
  const room = insides.roomAt(at.x, at.y, at.z)?.id ?? null;
  const piece = (...kinds) => art.does.find((d) => kinds.includes(d.kind));
  const master = minds().find((q) => q.master === m);
  const toMaster = Math.atan2(master.x - at.x, master.z - at.z);
  const notCast = (r, why, because) => want(!r.cast && refused.join() === `${art.id}: ${why}`, `${art.name} ${where}, ${because}: ${r.cast ? 'it was cast' : `refused “${refused.join('; ')}”`} (“${why}” wanted)`);
  if (has(art, 'speak', 'read')) {
    const p = piece('speak', 'read');
    const off = Math.hypot(master.x - at.x, master.z - at.z);
    const r = tryArt(art, toMaster, at);
    if (off > p.range) {
      notCast(r, 'nomind', `his eye on ${masterWho(m)} ${off.toFixed(1)} paces off, past its reach of ${p.range}`);
      tally.beyond += 1;
      return null;
    }
    want(minded.length === 1 && minded[0][0] === p.kind && minded[0][1].master === m, `${art.name} ${where}, his eye on ${masterWho(m)} ${off.toFixed(1)} paces off: the mind reached was ${JSON.stringify(minded.map(([how, q]) => [how, q.master ?? q.kind ?? q.name]))} (“${p.kind}”, ${m} wanted)`);
    tally.heard += 1;
    return r;
  }
  if (has(art, 'thrall', 'swap')) {
    const p = piece('thrall', 'swap');
    notCast(tryArt(art, toMaster, at), 'nomind', `his eye on ${masterWho(m)} and no creature near (a master's mind is never taken)`);
    tally.kept += 1;
    let wolf = null;
    let stood = at; // (where he stood as he cast: his own body is left there)
    const r = tryArt(art, face, at, () => {
      stood = { x: player.pos.x, z: player.pos.z };
      const x = at.x + Math.sin(face) * 3;
      const z = at.z + Math.cos(face) * 3;
      wolf = foes.spawn('wolf', x, z, { home: { x, z, r: 1 }, band: 'bench', seed: 3 });
      wolf.wait = 999; // (it does not set off on a prowl)
      wolf.sleep = 30; // (…nor at him)
    });
    const word = artSaid.find((w) => w[0] === 'taken');
    if (p.kind === 'thrall') want(r.cast && wolf.charm > 0 && wolf.side === 'ally' && word?.[1] === wolf.target && word?.[2] === p.dur, `${art.name} ${where}, on a wolf stood before him: cast ${r.cast}, its mind his for ${wolf.charm.toFixed(1)} s (side: ${wolf.side}), told ${JSON.stringify(artSaid.map((w) => w[0]))}`);
    else want(r.cast && wolf.worn && arts.lasts().swap?.kind === 'wolf' && Math.hypot(player.pos.x - wolf.x, player.pos.z - wolf.z) < 0.05 && word?.[1] === wolf.target && word?.[3] === true, `${art.name} ${where}, on a wolf stood before him: cast ${r.cast}, its body worn ${wolf.worn}, he ${Math.hypot(player.pos.x - wolf.x, player.pos.z - wolf.z).toFixed(2)} from it, told ${JSON.stringify(artSaid.map((w) => w[0]))}`);
    if (r.cast) tally.taken += 1;
    if (art.cast.again && r.cast) {
      endedByItsKey(art, where);
      want(!wolf.worn && Math.hypot(player.pos.x - stood.x, player.pos.z - stood.z) < 0.05 && artSaid.some((w) => w[0] === 'back'), `${art.name} ${where}, ended: the wolf's body ${wolf.worn ? 'still worn' : 'its own'}, he ${Math.hypot(player.pos.x - stood.x, player.pos.z - stood.z).toFixed(2)} from where his own stood, told ${JSON.stringify(artSaid.map((w) => w[0]))}`);
    }
    foes.clear('bench');
    return r;
  }
  if (has(art, 'port')) {
    const reach = arts.portReach(art);
    const sky = !room && Math.abs(groundAt(at.x, at.z) - at.y) <= 0.05; // (in no room, and on the topmost ground: under open sky)
    const r = tryArt(art, face, at);
    const now = player.pos;
    const moved = Math.hypot(now.x - at.x, now.z - at.z);
    const nowIn = insides.roomAt(now.x, now.y, now.z)?.id ?? null;
    want(reach > 0 && moved <= reach + 0.01, `${art.name} ${where} set him down ${moved.toFixed(2)} paces on: his reach is ${reach}`);
    want(!solidAt(world.colliders, now.x, now.z, 0.3, now.y) && standable(now.x, now.z), `${art.name} ${where} set him down at (${now.x.toFixed(2)}, ${now.y.toFixed(2)}, ${now.z.toFixed(2)}): ${standable(now.x, now.z) ? 'inside something solid' : 'where no man may stand'}`);
    if (sky) want(nowIn === null && Math.abs(groundAt(now.x, now.z) - now.y) <= 0.05, `${art.name} ${where}, begun under open sky, set him down ${nowIn ? `in ${nowIn}` : 'under the ground'} at (${now.x.toFixed(2)}, ${now.y.toFixed(2)}, ${now.z.toFixed(2)})`);
    else want(nowIn === room, `${art.name} ${where}, begun in ${room ?? 'no room, under the ground'}, set him down ${nowIn ? `in ${nowIn}` : 'out of every room'}`);
    if (r.cast && moved > 0.5) tally.stepped += 1;
    return r;
  }
  if (has(art, 'fly')) {
    const over = overHead(at.x, at.y, at.z);
    const r = tryArt(art, face, at);
    if (room || over === 'stone') {
      notCast(r, 'roof', room ? `in ${room}` : 'in no room, with stone over his head');
      tally.roofed += 1;
      return null;
    }
    if (over !== 'sky') {
      tally.unsure += 1; // (neither stone in his way nor open sky, by the bench's measure: not judged, and told)
      return null;
    }
    want(r.cast && !!arts.lasts().flight && player.pos.y > at.y + 1, `${art.name} ${where}, under open sky: cast ${r.cast}, in flight ${!!arts.lasts().flight}, his feet ${(player.pos.y - at.y).toFixed(2)} over the ground`);
    if (r.cast) tally.flown += 1;
    if (r.cast) endedByItsKey(art, where);
    return r;
  }
  if (has(art, 'absorb')) {
    const p = piece('absorb');
    const near = elementsBy(at.x, at.z, at.y, p.range).filter((e) => p.elements[e.kind]);
    const r = tryArt(art, face, at);
    if (!near.length) {
      notCast(r, 'nothing', 'with nothing of the place within its reach');
      tally.bare += 1;
      return null;
    }
    const holds = arts.lasts().held?.kind;
    want(r.cast && near.some((e) => e.kind === holds) && artSaid.some((w) => w[0] === 'took' && w[1] === holds), `${art.name} ${where}, with ${near.map((e) => e.kind).join(' and ')} within its reach: cast ${r.cast}, he holds ${holds ?? 'nothing'}, told ${JSON.stringify(artSaid.map((w) => w.slice(0, 2)))}`);
    if (r.cast) tally.held += 1;
    if (r.cast) endedByItsKey(art, where); // (let out: it strikes as its own kind does)
    return { cast: r.cast, blows: struck.filter((b) => b[0] === art.id) };
  }
  // the rest are cast at the target as any art is — and what its row leaves on him is on him
  const hurt = has(art, 'heal') ? player.maxHp / 2 : null;
  const r = tryArt(art, face, at, () => {
    if (hurt !== null) player.hp = hurt;
  });
  const on = arts.lasts();
  if (hurt !== null) want(player.hp > hurt, `${art.name} ${where}: hurt to ${hurt}, he has ${player.hp} after`);
  if (has(art, 'hush')) want(on.hush > 0, `${art.name} ${where}: no hush is on him after`);
  if (has(art, 'decoy')) want(on.doubles === piece('decoy').count && foes.lures().length === on.doubles, `${art.name} ${where}: ${on.doubles} false selves walk (${foes.lures().length} of them hunted), ${piece('decoy').count} wanted`);
  if (has(art, 'shift')) want(on.shape?.kind === piece('shift').form, `${art.name} ${where}, his eye on no creature: he wears ${on.shape?.kind ?? 'no shape'} (${piece('shift').form} wanted)`);
  if (art.cast.again && r.cast) endedByItsKey(art, where);
  return r;
}
// what lasts on him is ended by its own key (an element held is let out: a cast of its own)
function endedByItsKey(art, where) {
  const ok = useArt(art.id);
  step(2.5);
  const on = arts.lasts();
  want(ok && !on.shape && !on.flight && !on.swap && !on.held, `${art.name} ${where}: its own key did not end it (pressed: ${ok}; on him after: ${JSON.stringify(on)}; ${refused.join('; ')})`);
}
for (const m of MASTER_ORDER) {
  const who = masterWho(m);
  const kinds = [];
  let casts = 0;
  let onIt = 0; // casts that struck the very target they were cast at
  let none = 0; // …and arts the rule refuses there, and that were refused
  masters[m].targets.forEach((t, n) => {
    const name = `${t.kind} ${n + 1}`;
    kinds.push(t.kind);
    // it stands on its floor: its `y` is the floor there (an art strikes it only from that storey: arts.js)
    const under = groundAt(t.x, t.z, t.y + 0.5);
    want(Number.isFinite(t.y) && Math.abs(under - t.y) < 0.05, `${who}'s place: its ${name} stands at y ${t.y}, the floor there is at ${under.toFixed(2)}`);
    // …and it is his: a blow on it is a blow at his place (every blow below is weighed by it)
    want(t.master === m, `${who}'s place: its ${name} is not marked his own (its master: ${t.master})`);
    for (const id of P.PATH_ORDER) {
      for (const art of P.ARTS.filter((a) => a.path === id && !laid.has(a.id))) {
        train(ALL, { mentor: m, keys: sixWith(art), focus: 'staff' });
        const d = art.id === 'lunge' || art.id === 'flash' ? 4 : atArmsLength.has(art.id) ? 1.7 : 6;
        const fan = fanOf(art); // (a bolt thrown wide wants the whole of its way clear — where the place has such a spot)
        const at = (fan && spotFor(t, d, m, fan)) ?? spotFor(t, d, m);
        if (!want(at, `${who}'s place: nowhere on the floor of its ${name} to stand ${d} paces from it`)) continue;
        const where = `at ${who}'s ${name}`;
        let r;
        try {
          r = byItsRule(art, t, at, m, where);
          // (Starfall's stars fall where chance puts them, anywhere in its round about the mark, and all eight may fall
          // wide of it: it is cast again, up to six times in all, before it is said to strike nothing)
          for (let again = 1; art.id === 'starfall' && !r.blows.length && again < 6; again++) r = tryArt(art, Math.atan2(t.x - at.x, t.z - at.z), at);
        } catch (e) {
          faults.push(`${art.name} ${where}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`);
          continue;
        }
        if (!r) {
          none += 1;
          continue;
        }
        casts += 1;
        leftWhole(art, where, r.cast);
        const dealt = r.blows.reduce((sum, s) => sum + s[2], 0);
        // an art with a blow for what stands there must land it; one with none — a ward, a shout that only staggers,
        // a hush, a mind heard — deals nothing. (An element held strikes as its own kind does when it is let out,
        // if anything stands within its round.)
        if (lands(art)) want(r.blows.length > 0 && dealt > 0, `${art.name} ${where} struck nothing`);
        else if (!has(art, 'absorb')) want(dealt === 0, `${art.name} ${where}, whose row has no blow for a thing that stands there, dealt ${dealt}`);
        if (r.blows.some((s) => s[3] === t)) onIt += 1;
        want(r.blows.every((s) => s[3]?.master === m), `${art.name} ${where} struck ${r.blows.filter((s) => s[3]?.master !== m).map((s) => s[1]).join(', ')}: not ${who}'s own`);
        if (AIMED.has(art.id)) want(r.blows.some((s) => s[3] === t), `${art.name} ${where} did not strike it (struck ${r.blows.map((s) => s[1]).join(', ') || 'nothing'})`);
        want(r.blows.every((s) => Number.isFinite(s[2]) && s[2] >= 0), `${art.name} ${where} dealt ${r.blows.map((s) => s[2]).join(', ')}`);
      }
    }
  });
  // …and by each thing the place offers to be taken in (Elder Oswin's grove: water, a fire, a tree, a storm-struck
  // oak): stood a step and a half off it, his eye on it, Absorb takes THAT one into him — and its own key lets it out
  for (const e of masters[m].place.elements ?? []) {
    for (const art of P.ARTS.filter((a) => has(a, 'absorb'))) {
      train(ALL, { mentor: m, keys: sixWith(art), focus: 'staff' });
      const at = standBy(e, masters[m].place.post);
      const where = `by the ${e.kind} of ${who}'s place`;
      if (!want(at, `${who}'s place: nowhere to stand ${where}`)) continue;
      const r = tryArt(art, Math.atan2(e.x - at.x, e.z - at.z), at);
      const holds = arts.lasts().held?.kind;
      want(r.cast && holds === e.kind && artSaid.some((w) => w[0] === 'took' && w[1] === e.kind), `${art.name} ${where}, his eye on it: cast ${r.cast}, he holds ${holds ?? 'nothing'}, told ${JSON.stringify(artSaid.map((w) => w.slice(0, 2)))}`);
      if (r.cast) {
        tally.held += 1;
        endedByItsKey(art, where);
      }
      casts += 1;
      leftWhole(art, where, r.cast);
      const blows = struck.filter((b) => b[0] === art.id);
      want(blows.every((b) => b[3]?.master === m), `${art.name} ${where}, let out, struck ${blows.filter((b) => b[3]?.master !== m).map((b) => b[1]).join(', ')}: not ${who}'s own`);
    }
  }
  want(kinds.length > 0, `${who}'s place has no target to try the arts on`);
  console.log(`  ${who.padEnd(14)} ${kinds.length} targets (${kinds.join(', ')}): ${casts} casts, every blow on the place's own, ${onIt} on the very target cast at; ${none} refused by their own rule`);
}
foes.clear('bench');
// (the rules above were each met with both their answers, or the table proves less than it says)
want(tally.heard > 0 && tally.beyond > 0, `a master's mind: reached ${tally.heard} times, and out of reach ${tally.beyond} times (both wanted)`);
want(tally.taken > 0 && tally.kept > 0, `a mind taken: a wolf's ${tally.taken} times, and a master's refused ${tally.kept} times (both wanted)`);
want(tally.flown > 0 && tally.roofed > 0 && tally.unsure === 0, `a flight: begun under open sky ${tally.flown} times, refused in a room ${tally.roofed} times (both wanted); ${tally.unsure} stands neither under stone nor under open sky by this bench's measure (none wanted: it must be taught them)`);
want(tally.held > 0 && tally.bare > 0, `an element: taken in ${tally.held} times, nothing within reach ${tally.bare} times (both wanted)`);
want(tally.stepped > 0, 'the Shadow Step carried him nowhere at any target');
console.log(`  by their own rules: a master's mind reached ${tally.heard} times (${tally.beyond} past the art's reach) and never taken (${tally.kept} refused), a wolf's taken ${tally.taken} times; the Shadow Step ${tally.stepped} times to where a man may stand; a flight begun ${tally.flown} times under open sky (${tally.roofed} refused in a room); an element taken in ${tally.held} times (${tally.bare} with none in reach)`);
// …and a flight carried under a roof ends at once. Begun under the open sky in Sir Warin's yard, he is set — as high
// over the topmost floor there as he flew over the yard — over each target of every place. Where that floor is a
// room's (Dame Idonea's house, Lady Basilia's hall, Master Gervase's workshop under its rock) a moment of the world
// ends the flight; over open ground (the yard's pells and butt, the court's straw men, the grove's figures) he
// flies on.
// A DOORWAY is in no room, but its lintel and the wall over it are no sky (arts.js underRoof, by the camera's own
// boxes — insides.skyAt, as the glue gives it to the arts). Each door and gate of the places is opened and he is
// stood at its own E, in the doorway. Where that is in no room with stone over his head (overHead: a door's lintel),
// Flight is refused ('roof'), and one begun in the yard and carried there ends at once; where nothing at all stands
// over him (a gate in a wall, open to the sky) it is begun.
{
  const pell = masters.warin.targets[0];
  const from = spotFor(pell, 6, 'warin');
  // a flight begun in the yard → how high over the ground it holds him (0: he does not fly)
  const aloft = () => {
    train(ALL, { mentor: 'basilia', keys: sixWith(FLY) });
    const r = tryArt(FLY, Math.atan2(pell.x - from.x, pell.z - from.z), from);
    const up = player.pos.y - groundAt(player.pos.x, player.pos.z);
    return r.cast && !!arts.lasts().flight && up > 1 ? up : 0;
  };
  // …and he is carried to stand so high over the floor y at (x, z): does he fly on, a moment later?
  const carried = (x, y, z, up) => {
    player.teleport(x, z);
    player.pos.y = y + up;
    step(0.1);
    const still = !!arts.lasts().flight;
    step(3); // (he comes down, or flies on a while)
    return still;
  };
  let ended = 0;
  let flewOn = 0;
  for (const m of MASTER_ORDER) {
    masters[m].targets.forEach((k, n) => {
      if (!from) return;
      const top = groundAt(k.x, k.z); // (the topmost floor there)
      const roof = insides.roomAt(k.x, top, k.z)?.id ?? (overHead(k.x, top, k.z) === 'sky' ? null : 'no room, under stone');
      const up = aloft();
      const still = carried(k.x, top, k.z, up);
      want(up > 0 && still === !roof, `${FLY.name}, begun in Sir Warin's yard (${up.toFixed(2)} up) and carried over ${masterWho(m)}'s ${k.kind} ${n + 1} — ${roof ? `under a roof, in ${roof}` : 'over open ground'}: ${still ? 'he flies on' : 'the flight ended'}`);
      if (up > 0 && roof && !still) ended += 1;
      if (up > 0 && !roof && still) flewOn += 1;
    });
  }
  want(!!from && ended > 0 && flewOn > 0, `a flight carried under a roof: ended ${ended} times over a room's floor, flown on ${flewOn} times over open ground (both wanted)`);
  console.log(`  a flight carried over every target of the five places: ended at once ${ended} times under a roof, flown on ${flewOn} times over open ground`);

  swingAll('open');
  const lintels = [];
  const gates = [];
  for (const m of MASTER_ORDER) {
    for (const sp of doorsOf(m)) {
      const y = groundAt(sp.x, sp.z, (sp.y ?? groundAt(sp.x, sp.z)) + 0.5);
      const over = overHead(sp.x, y, sp.z);
      // (a doorway that is a room's own is the table's; one a man cannot stand in, or half under something, is no case)
      if (!from || !over || insides.roomAt(sp.x, y, sp.z) || solidAt(world.colliders, sp.x, sp.z, 0.36, y) || !standable(sp.x, sp.z)) continue;
      const where = `in ${masterWho(m)}'s open ${sp.id}, in no room`;
      train(ALL, { mentor: 'basilia', keys: sixWith(FLY) });
      const r = tryArt(FLY, 0, { x: sp.x, y, z: sp.z });
      if (over === 'stone') {
        want(!r.cast && refused.join() === `${FLY.id}: roof`, `${FLY.name} ${where}, under its lintel: ${r.cast ? 'it was cast' : `refused “${refused.join('; ')}”`} (“roof” wanted)`);
        const up = aloft();
        want(up > 0 && !carried(sp.x, y, sp.z, up), `${FLY.name}, begun in Sir Warin's yard (${up.toFixed(2)} up) and carried ${where}, under its lintel: he flies on`);
        lintels.push(sp.id);
      } else {
        want(r.cast && !!arts.lasts().flight && player.pos.y > y + 1, `${FLY.name} ${where}, nothing over him: cast ${r.cast} (${refused.join('; ')}), in flight ${!!arts.lasts().flight}`);
        if (r.cast) endedByItsKey(FLY, where);
        gates.push(sp.id);
      }
    }
  }
  swingAll('shut');
  want(lintels.length > 0, 'no doorway of any place, its door open, is in no room with a lintel over it: a flight under a lintel is not tried');
  console.log(`  …and under a doorway's lintel, in no room, refused and ended as under a roof (${lintels.join(', ') || 'none'}); begun in a gateway open to the sky (${gates.join(', ') || 'none'})`);
}
// …and a target is struck only from its own floor (arts.js: within a storey of its `y`) — the rule that lets a
// place stand a target on a floor (the hall's flags, the workshop's, a floor upstairs). A mark of the bench's own on
// the open road, three paces before him: given a floor a storey over his or under it, nothing he casts at it strikes
// it — the arts that reach farthest about him and the ones that fly, and the vines and stones that rise where it
// stands; given one a step over his (a dais), all do.
{
  const tried = ['tempest', 'firebolt', 'fireball', 'chain', 'push', 'crossbow', 'grasp', 'vines', 'thorn', 'wrath'];
  const floor = groundAt(open.x, open.z);
  const at = { x: open.x, y: floor, z: open.z };
  let hits = 0;
  const mark = { x: open.x + open.dx * 3, z: open.z + open.dz * 3, r: 0.4, top: 1.6, alive: true, hostile: true, kind: 'mark', hit: () => ((hits += 1), true) };
  extra.push(mark);
  const told = [];
  for (const [rise, should] of [
    [3, false],
    [-3, false],
    [1.5, true],
  ]) {
    mark.y = floor + rise;
    let took = 0; // (arts that struck it)
    for (const id of tried) {
      train(ALL, { keys: sixWith(P.artById(id)), focus: 'staff' });
      hits = 0;
      const r = tryArt(P.artById(id), Math.atan2(open.dx, open.dz), at);
      want(r.cast, `${P.artById(id).name} at a mark ${rise} over his floor was not cast (${refused.join('; ')})`);
      want(should ? hits > 0 : hits === 0, `${P.artById(id).name} at a mark ${rise > 0 ? `${rise} over` : `${-rise} under`} his floor struck it ${hits} times${should ? ': it is within a storey of him' : ''}`);
      if (hits) took += 1;
    }
    told.push(`${rise > 0 ? `${rise} over` : `${-rise} under`} his floor, ${took} of ${tried.length} struck it`);
  }
  extra.splice(extra.indexOf(mark), 1);
  console.log(`  a target on another floor: ${P.inWords(tried.length)} arts cast at a mark ${told.join('; ')}`);
}
// …and nothing is struck through a wall, nor is his aim turned to a target behind one. A place's targets in a room
// (Lady Basilia's straw man in her hall, Dame Idonea's post and pillar in her house), every door shut as a load finds
// it — each room closed all round at its floor, so a wall stands between every spot out of it and all within — and
// he on rings of spots about each, out of its room (and in the hall, facing the straw men out in its court): every art
// that strikes about him, or about a point it comes to, is cast at it — a fan of fire, a blast, a fireball's burst, a
// chain of lightning, a rain of stars, the wood's wrath, a thorn under what he looks at, stones thrown by thought —
// and none may strike a target in a room not his, nor may his aim pick one out (arts.aim, his eye turned to it). What
// stands on his side is struck as ever: the court's straw men from the court. (Master Gervase's shields stand under
// the ground: no floor out of his rooms is within a storey of them. What is thrown high — the Fire Pot, the seeds of
// the Binding Vines — goes over a wall: see below.)
{
  const THROUGH = ['flames', 'push', 'shout', 'tempest', 'fireball', 'chain', 'starfall', 'wrath', 'thorn', 'grasp'];
  const roomOf = (p) => insides.roomAt(p.x, p.y, p.z)?.id ?? null;
  const RINGS = [4, 6.5, 9.5, 12.5];
  const EACH = 2; // spots cast from, of the ones found on a ring about a target (all of them are aimed from)
  let from = 0;
  let casts = 0;
  let aimed = 0;
  let ours = 0; // blows on what stands in his own room (or out of doors with him)
  let through = 0; // blows on what stands in a room not his: each a fault
  let peeked = 0; // his aim turned to what stands behind a wall: each a fault
  const told = [];
  for (const m of MASTER_ORDER) {
    const who = masterWho(m);
    const place = masters[m].place;
    for (const sp of place.spots.filter((s) => typeof s.act === 'function' && /\b(door|gate)\b/.test(String(s.label)))) {
      want(String(sp.label).startsWith('open'), `${who}'s ${sp.id} is not shut (its E: ${String(sp.label)})`);
    }
    const targets = masters[m].targets;
    if (!targets.some((t) => roomOf(t))) continue; // (none in a room: no wall to strike through)
    // the spots: 2 before the master, facing him (where he is taught), and rings about each target, 24 ways round —
    // on the walkable land or a floor within half a storey of the target's, where he stands clear, in a room not its
    const post = place.post;
    const groups = [[{ x: post.x + Math.sin(post.facing) * 2, z: post.z + Math.cos(post.facing) * 2, toward: post }]];
    for (const t of targets) {
      for (const r of RINGS) groups.push(Array.from({ length: 24 }, (_, i) => ({ x: t.x + Math.sin((i / 24) * Math.PI * 2) * r, z: t.z + Math.cos((i / 24) * Math.PI * 2) * r, toward: t })));
    }
    const found = [];
    const picked = [];
    for (const group of groups) {
      const ok = [];
      for (const s of group) {
        if (REALM_BOUND.clamp({ x: s.x, z: s.z })) continue;
        const y = groundAt(s.x, s.z, s.toward.y + 0.5);
        if (Math.abs(y - s.toward.y) > 1 || solidAt(world.colliders, s.x, s.z, 0.45, y)) continue;
        const here = roomOf({ x: s.x, y, z: s.z });
        const beyond = targets.filter((t) => roomOf(t) !== here && Math.abs(t.y - y) <= 2);
        if (!beyond.length) continue;
        const seen = beyond.filter((t) => rectOnLine(world.colliders, s.x, s.z, t.x, t.z, y) < 0);
        if (!want(!seen.length, `${who}'s ${seen.map((t) => t.kind).join(', ')} in ${seen.map(roomOf).join(', ')} is in the open from (${s.x.toFixed(2)}, ${y.toFixed(2)}, ${s.z.toFixed(2)}) ${here ? `in ${here}` : 'out of doors'}: a gap in its walls?`)) continue;
        ok.push({ x: s.x, y, z: s.z, here, toward: s.toward });
      }
      found.push(...ok);
      for (let k = 0; k < Math.min(EACH, ok.length); k++) picked.push(ok[Math.floor((k * ok.length) / Math.min(EACH, ok.length))]);
    }
    const at = (s) => `from (${s.x.toFixed(2)}, ${s.y.toFixed(2)}, ${s.z.toFixed(2)}) ${s.here ? `in ${s.here}` : 'out of doors'}, facing ${s.toward === post ? who : `the ${s.toward.kind}`}`;
    // his aim, from every spot found
    for (const s of found) {
      put(s.x, s.z, s.toward.x, s.toward.z, s.y + 0.5);
      const a = arts.aim();
      aimed += 1;
      if (a.target && roomOf(a.target) !== s.here) {
        peeked += 1;
        want(false, `his aim ${at(s)} picked out the ${a.target.kind} in ${roomOf(a.target) ?? 'the open'}, behind a wall`);
      }
    }
    // every art, from the spots picked
    for (let n = 0; n < THROUGH.length; n += 6) {
      const keys = THROUGH.slice(n, n + 6);
      train(ALL, { mentor: m, keys, focus: 'staff' });
      for (const s of picked) {
        for (const id of keys) {
          const art = P.artById(id);
          const r = tryArt(art, Math.atan2(s.toward.x - s.x, s.toward.z - s.z), s);
          casts += 1;
          want(r.cast, `${art.name} ${at(s)} was not cast (${refused.join('; ') || 'no reason given'})`);
          for (const b of r.blows) {
            if (roomOf(b[3]) === s.here) ours += 1;
            else {
              through += 1;
              want(false, `${art.name} ${at(s)} struck the ${b[1]} in ${roomOf(b[3]) ?? 'the open'} for ${b[2].toFixed(2)}, through a wall`);
            }
          }
        }
      }
    }
    from += picked.length;
    told.push(`${who}'s ${targets.filter((t) => roomOf(t)).map((t) => t.kind).join(' and ')} in ${[...new Set(targets.map(roomOf).filter(Boolean))].join(', ')}: ${picked.length} spots cast from, ${found.length} aimed from`);
  }
  want(from > 0 && ours > 0, `through a wall: ${from} spots cast from, ${ours} blows on his side of it (the check would pass by striking nothing)`);
  console.log(`  through a wall: ${casts} casts (${THROUGH.map((id) => P.artById(id).name).join(', ')}) struck ${through ? `${through} times` : 'nothing'} in a room not his, and his aim from ${aimed} spots picked ${peeked ? `${peeked} times` : 'nothing'} out behind a wall (${told.join('; ')}); ${ours} blows on what stood on his side`);
}
// …and what is thrown high in a room comes down in it — under a roof, or under the ground, there is no "over" — while
// thrown out of doors it flies over a wall as ever, yet never comes down in a room: the artificer's Fire Pot, and the
// seeds of the meric's Binding Vines (every art whose row lobs what it throws). At each master's bench in a room
// (where a device is built, and first tried), the place's targets stood aside so that every throw flies its whole
// reach: thrown from the bench as he stands to build and 24 ways round, and 4 ways from spots about it in the room,
// what it leaves on the ground (the pot's fire, the vines) must lie in his room and on his floor (or a step up from
// it: a stair's tread, no higher than the ground is asked from); thrown out of doors from rings about the room's
// targets, facing them, it must lie out of doors. And thrown in the open over a wall — at a place's target out of
// doors, from beyond a wall before it (the court's, before Lady Basilia's straw men) — it comes down past the wall,
// and strikes it.
{
  const roomOf = (p) => insides.roomAt(p.x, p.y, p.z)?.id ?? null;
  const f2 = (v) => v.toFixed(2);
  const layFire = fx.laid;
  const lobbed = P.ARTS.filter((a) => a.does.some((piece) => piece.lob));
  want(lobbed.some((a) => a.id === 'firepot') && lobbed.some((a) => a.id === 'vines'), `the arts thrown high: ${lobbed.map((a) => a.name).join(', ')} (the Fire Pot and the Binding Vines wanted among them)`);
  for (const pot of lobbed) {
    const lob = pot.does.find((piece) => piece.lob);
    const leaves = lob.burst.zone?.look ?? lob.burst.look; // what it lays where it lands: the pot's fire, the vines
    const fires = []; // where each throw's was laid
    fx.laid = (kind, x, y, z, radius) => {
      if (kind === leaves) fires.push({ x, y, z });
      return layFire.call(fx, kind, x, y, z, radius);
    };
    // one throw, from s on its floor, facing yaw: → where it was laid (or null), and what it struck
    const throwPot = (s, yaw) => {
      fires.length = 0;
      const r = tryArt(pot, yaw, s);
      const from = `from (${f2(s.x)}, ${f2(s.y)}, ${f2(s.z)}) facing ${f2(yaw)}`;
      want(r.cast, `the ${pot.name} ${from} was not cast (${refused.join('; ') || 'no reason given'})`);
      want(fires.length === 1, `the ${pot.name} ${from} laid ${fires.length} times`);
      return { fire: fires[0] ?? null, blows: r.blows, from };
    };
    const at = (fire) => `(${f2(fire.x)}, ${f2(fire.y)}, ${f2(fire.z)}) ${roomOf(fire) ? `in ${roomOf(fire)}` : 'out of doors'}`;
    const aside = fixed.splice(0);
    let inRoom = 0;
    let inRoomOk = 0;
    let outDoors = 0;
    let outDoorsOk = 0;
    const told = [];
    for (const m of MASTER_ORDER) {
      const who = masterWho(m);
      const bench = masters[m].place.bench;
      const room = roomOf(bench);
      train(ALL, { mentor: m, keys: [pot.id], focus: 'staff' });
      if (room) {
        // from the bench, and from spots about it in its room
        const spots = [{ x: bench.x, y: bench.y, z: bench.z, ways: Array.from({ length: 24 }, (_, i) => bench.facing + (i * Math.PI) / 12) }];
        for (const r of [2, 4]) {
          for (let i = 0; i < 8; i++) {
            const a = bench.facing + (i * Math.PI) / 4;
            const x = bench.x + Math.sin(a) * r;
            const z = bench.z + Math.cos(a) * r;
            const y = groundAt(x, z, bench.y + 0.5);
            if (Math.abs(y - bench.y) > 0.3 || roomOf({ x, y, z }) !== room || solidAt(world.colliders, x, z, 0.45, y)) continue;
            spots.push({ x, y, z, ways: [a, a + Math.PI / 2, a + Math.PI, a - Math.PI / 2] });
          }
        }
        let n = 0;
        for (const s of spots) {
          for (const yaw of s.ways) {
            const { fire, from } = throwPot(s, yaw);
            n += 1;
            if (!fire) continue;
            const ok = roomOf(fire) === room && Math.abs(fire.y - s.y) <= 1;
            want(ok, `the ${pot.name} thrown in ${room} ${from} came down at ${at(fire)}, ${f2(fire.y - s.y)} over his floor`);
            if (ok) inRoomOk += 1;
          }
        }
        inRoom += n;
        told.push(`${who}'s bench in ${room}: ${n} from ${spots.length} spots`);
      }
      // out of doors, about the room's targets, facing them
      let n = 0;
      for (const t of aside.filter((a) => a.master === m && roomOf(a))) {
        for (const r of [4, 6.5, 9.5]) {
          for (let i = 0; i < 24; i += 3) {
            const x = t.x + Math.sin((i / 24) * Math.PI * 2) * r;
            const z = t.z + Math.cos((i / 24) * Math.PI * 2) * r;
            if (REALM_BOUND.clamp({ x, z })) continue;
            const y = groundAt(x, z, t.y + 0.5);
            if (Math.abs(y - t.y) > 1 || roomOf({ x, y, z }) !== null || solidAt(world.colliders, x, z, 0.45, y)) continue;
            const { fire, from } = throwPot({ x, y, z }, Math.atan2(t.x - x, t.z - z));
            n += 1;
            if (!fire) continue;
            want(roomOf(fire) === null, `the ${pot.name} thrown out of doors ${from}, at ${who}'s ${t.kind} in ${roomOf(t)}, came down at ${at(fire)}`);
            if (roomOf(fire) === null) outDoorsOk += 1;
          }
        }
      }
      outDoors += n;
      if (n) told.push(`out of doors about ${who}'s: ${n}`);
    }
    fixed.push(...aside);
    // …over a wall in the open: from beyond a wall before a target out of doors, a long throw's length off (his aim
    // does not pick out what stands behind a wall: it flies its whole reach, past the target, over the wall)
    let over = 0;
    let tried = 0;
    for (const t of fixed.filter((a) => roomOf(a) === null)) {
      let spot = null;
      for (let i = 0; i < 48 && !spot; i++) {
        const a = (i / 48) * Math.PI * 2;
        const d = lob.range - 1;
        const x = t.x + Math.sin(a) * d;
        const z = t.z + Math.cos(a) * d;
        if (REALM_BOUND.clamp({ x, z })) continue;
        const y = groundAt(x, z, t.y + 0.5);
        if (Math.abs(y - t.y) > 0.6 || roomOf({ x, y, z }) !== null || solidAt(world.colliders, x, z, 0.45, y)) continue;
        if (rectOnLine(world.colliders, x, z, t.x, t.z, y) < 0) continue; // (a wall between)
        if (fixed.some((o) => o !== t && offLine(o, x, z, t.x, t.z) < o.r + 1)) continue; // (nothing else near his line)
        spot = { x, y, z };
      }
      if (!spot) continue;
      tried += 1;
      train(ALL, { mentor: t.master, keys: [pot.id], focus: 'staff' });
      const { fire, blows, from } = throwPot(spot, Math.atan2(t.x - spot.x, t.z - spot.z));
      const past = fire && rectOnLine(world.colliders, spot.x, spot.z, fire.x, fire.z, spot.y) >= 0;
      const hit = blows.some((b) => b[3] === t);
      want(past && hit, `the ${pot.name} thrown over a wall ${from} at ${masterWho(t.master)}'s ${t.kind} out of doors: it came down at ${fire ? at(fire) : 'nowhere'}${past ? ', past the wall' : ', short of the wall'}; struck ${blows.map((b) => b[1]).join(', ') || 'nothing'}`);
      if (past && hit) over += 1;
    }
    want(tried > 0, `no target out of doors with a wall before it, to throw the ${pot.name} over at`);
    console.log(`  the ${pot.name} thrown in a room came down in it, on his floor, ${inRoomOk} of ${inRoom} times; out of doors at a room, out of doors ${outDoorsOk} of ${outDoors} (${told.join('; ')}); over a wall in the open, past it and on the target ${over} of ${tried}`);
  }
  fx.laid = layFire;
}

// what is laid on the ground (a snare, caltrops, the Living Grove about his own feet), on the open road, and a wolf
// set loose beyond: it comes for him across the thing
{
  const row = [];
  for (const id of laid) {
    const art = P.artById(id);
    train(ALL, { mentor: masterOfPath(art.path), keys: sixWith(art) });
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    refused.length = 0;
    player.hp = player.maxHp;
    put(open.x, open.z, open.x + open.dx, open.z + open.dz);
    step(0.3);
    const cast = useArt(id);
    step(1.2);
    foes.spawn('wolf', open.x + open.dx * 10, open.z + open.dz * 10, { band: 'bench' });
    for (let i = 0; i < 240 && !struck.some((s) => s[0] === id); i++) step(1 / 30);
    step(0.5);
    foes.clear();
    const blows = struck.filter((s) => s[0] === id);
    const dealt = blows.reduce((sum, s) => sum + s[2], 0);
    leftWhole(art, 'on the open road', cast);
    want(blows.length > 0 && dealt > 0, `${art.name} on the open road struck nothing`);
    want(blows.every((s) => s[1] === 'wolf'), `${art.name} struck ${blows.map((s) => s[1]).join(', ')}, not the wolf that walked into it`);
    want(blows.every((s) => Number.isFinite(s[2]) && s[2] >= 0), `${art.name} dealt ${blows.map((s) => s[2]).join(', ')}`);
    row.push(`${art.name} ${blows.length ? `${blows.length}× ${dealt.toFixed(1)}` : '—'}`);
  }
  console.log(`  on the open road, for a wolf walking into them: ${row.join(' · ')}`);
}
arts.reset();

// ---------- the plain swing: a man with no mentor swings his weapon alone ----------
// (DESIGN §1 rule 7: a trained man's arm is in his swing — the blows below weigh it — and an untrained man's is
// not: no rank's training added to it, no Athleticism in it)
delete st.training;
const mark = masters.warin.targets[0]; // (the blows are weighed on the first target of Sir Warin's place)
{
  const at = spotFor(mark, 1.2, 'warin');
  if (want(at, `nowhere on the floor of ${masterWho('warin')}'s ${mark.kind} to stand for a plain swing at it`)) {
    struck.length = 0;
    put(at.x, at.z, mark.x, mark.z, at.y + 0.5);
    arts.swing();
    want(struck.length === 1 && struck[0][0] === 'swing' && struck[0][3] === mark, `a plain swing at ${masterWho('warin')}'s ${mark.kind} struck ${JSON.stringify(struck.map((s) => s.slice(0, 3)))}`);
    want(struck[0]?.[2] === player.attackDamage, `a man with no mentor: his plain swing dealt ${struck[0]?.[2]}, his weapon's damage is ${player.attackDamage}`);
  }
}

// ---------- the blows: the Character page's figures, each art by its own virtue, the borrowed weapon, bare hands ----------
{
  const { renderCharacter, disposeCharacter } = await import('../../src/ui/character.js');
  // the page's rows, by their hooks (src/ui/character.js: data-blow, data-strike="<kind>")
  const rows = () => {
    let page = '';
    renderCharacter({
      set innerHTML(v) {
        page = String(v);
      },
      querySelector: () => null,
    });
    const out = {};
    for (const m of page.matchAll(/<div class="ch-row[^"]*"([^>]*)><span>([^<]*)<\/span><b>([^<]*)<\/b><\/div>/g)) out[m[1].trim() || m[2]] = m[3];
    return out;
  };
  const kept = { rank: st.rank, stats: structuredClone(st.stats), owned: [...st.shop.owned], chest: structuredClone(st.chest), damage: player.attackDamage };
  const arm = (id) => {
    if (id && !st.shop.owned.includes(id)) st.shop.owned.push(id);
    st.chest.wielded = id ?? CONFIG.chest.stick.id;
    delete st.chest.hungUp;
    player.attackDamage = handDamage(st, S.wieldedWeapon()); // (as main.js applyPurchases: the form's own with no gear)
  };
  // one cast at the mark from `from` paces → the damage of its first blow
  const blow = (how, from) => {
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    refused.length = 0;
    shown.length = 0;
    const at = spotFor(mark, from, 'warin');
    if (!at) return { cast: false, dealt: null, why: `nowhere on the floor of the mark to stand ${from} paces from it` };
    put(at.x, at.z, mark.x, mark.z, at.y + 0.5);
    step(0.3);
    const cast = how();
    step(3.2);
    return { cast: !!cast, dealt: struck[0]?.[2] ?? null, why: refused.join('; ') };
  };
  // an art's measure: the number its first blow lands (a stone thrown by thought is a bolt of its own)
  const measure = (id) => P.artById(id).does.map((piece) => piece.dmg || piece.bolt?.dmg || 0).find((n) => n > 0);
  const close = (a, b) => a !== null && Math.abs(a - b) < 0.006; // (the page writes two places)
  const same = (a, b) => a !== null && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)); // (the rule's own number)
  // the rule, read from where arts.js reads it: a kind's own virtue's power, his rank's training and power
  const power = (pathId) => 1 + Math.max(0, st.stats[P.PATHS[pathId].virtue].level - 1) * CONFIG.paths.powerPerLevel;
  const edge = () => CONFIG.paths.edge[st.rank] ?? 0;
  const byRank = () => CONFIG.paths.rankPower[st.rank] ?? 1;
  // A man who knows a cut, a spell, a device, a dark art and a meric's — a combined style — his five virtues at five
  // levels, so that a kind struck with another's virtue shows.
  const LV = { ath: 7, wis: 9, int: 12, inf: 15, mnd: 18 };
  want(VIRTUES.every((k) => LV[k]) && new Set(VIRTUES.map((k) => LV[k])).size === VIRTUES.length, `the bench's man has no level of his own for each of ${VIRTUES}`);
  const levels = () => {
    for (const k of VIRTUES) st.stats[k] = { level: LV[k], xp: 0 };
  };
  // one art of each kind, each with a blow for the mark: its kind → [the art, paces off]
  const ONE = { sword: ['lunge', 4], wizard: ['firebolt', 6], artificer: ['crossbow', 6], dragic: ['grasp', 6], meric: ['thorn', 6] };
  want(P.PATH_ORDER.every((id) => ONE[id] && P.artById(ONE[id][0])?.path === id), `the bench has no art of its own for each of ${P.PATH_ORDER}`);
  const FIVE = P.PATH_ORDER.map((id) => ONE[id][0]);

  // What the page says he strikes with against what arts.js then deals: his plain swing IS "Your blow" and his
  // Lunge its own measure of it; a spell, a device, a dark art and a meric's land their own number times their
  // kind's row — at every rank, through every spellcaster and from a bare hand. And each is the rule's own number
  // (DESIGN §1 rules 3 and 7): its own measure × (his weapon + his rank's training, for a cut; his rank's power, for
  // the rest) × ITS OWN virtue's power (× the spellcaster's, or a bare hand's share, for a spell).
  let weighed = 0;
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    st.rank = rank;
    levels();
    for (const weapon of [null, 'sword']) {
      arm(weapon);
      train(FIVE);
      const told = rows()['data-blow'] ?? '';
      const n = Number.parseFloat(told);
      const swing = blow(() => arts.swing(), 1.2);
      const lunge = blow(() => useArt('lunge'), 4);
      const rule = (player.attackDamage + edge()) * power('sword');
      want(close(swing.dealt, n), `a ${rank} (${weapon ?? 'the stick'}): the page says “Your blow: ${told}”, his plain swing dealt ${swing.dealt}`);
      want(same(swing.dealt, rule), `a ${rank} (${weapon ?? 'the stick'}): his plain swing dealt ${swing.dealt}, the rule makes it ${rule} (the weapon ${player.attackDamage} + ${edge()} for his training, × Athleticism ${st.stats.ath.level})`);
      want(lunge.cast && close(lunge.dealt / measure('lunge'), n), `a ${rank} (${weapon ?? 'the stick'}): “Your blow: ${told}”, a Lunge (${measure('lunge')} of it) dealt ${lunge.dealt} ${lunge.why}`);
      want(same(lunge.dealt, measure('lunge') * rule), `a ${rank} (${weapon ?? 'the stick'}): a Lunge dealt ${lunge.dealt}, the rule makes it ${measure('lunge') * rule}`);
      weighed += 2;
    }
    // (empty hands: no blow is promised, and none is struck)
    st.chest.hungUp = true;
    want(/^None with empty hands/.test(rows()['data-blow'] ?? ''), `a ${rank} with his weapon on the rack is told “${rows()['data-blow']}”`);
    arm(null);
    // (a spell: through each spellcaster — and from a bare hand, at ANY rank, at the hand's own share; the page
    // says which, and by how much)
    for (const focus of [...P.FOCUS_ORDER, null]) {
      train(FIVE, { focus });
      const told = rows()['data-strike="wizard"'] ?? '';
      const fire = blow(() => useArt('firebolt'), 6);
      const through = focus ? P.FOCI[focus].power : CONFIG.paths.hands.power;
      want(fire.cast && close(fire.dealt / measure('firebolt'), Number.parseFloat(told.slice(1))), `a ${rank} (${focus ?? 'a bare hand'}): the page says “Spells: ${told}”, a Firebolt (${measure('firebolt')}) dealt ${fire.dealt} ${fire.why}`);
      want(same(fire.dealt, measure('firebolt') * byRank() * power('wizard') * through), `a ${rank} (${focus ?? 'a bare hand'}): a Firebolt dealt ${fire.dealt}, the rule makes it ${measure('firebolt') * byRank() * power('wizard') * through} (Wisdom ${st.stats.wis.level})`);
      want(told.includes(focus ? `the ${P.FOCI[focus].name.toLowerCase()} ×${through}` : `a bare hand ×${through}`), `a ${rank} (${focus ?? 'a bare hand'}): the page's row for his spells does not say what they go through, and its share ×${through}: “${told}”`);
      weighed += 1;
    }
    train(FIVE);
    for (const id of P.PATH_ORDER.filter((k) => k !== 'sword' && k !== 'wizard')) {
      const [art, from] = ONE[id];
      const told = rows()[`data-strike="${id}"`] ?? '';
      const shot = blow(() => useArt(art), from);
      want(shot.cast && close(shot.dealt / measure(art), Number.parseFloat(told.slice(1))), `a ${rank} (${id}'s row): the page says “${told}”, the ${P.artById(art).name} (${measure(art)}) dealt ${shot.dealt} ${shot.why}`);
      want(same(shot.dealt, measure(art) * byRank() * power(id)), `a ${rank}: the ${P.artById(art).name} dealt ${shot.dealt}, the rule makes it ${measure(art) * byRank() * power(id)} (${P.PATHS[id].virtue} ${st.stats[P.PATHS[id].virtue].level})`);
      weighed += 1;
    }
  }
  console.log(`the Character page: ${weighed} blows weighed against what it says of them, at every rank — each the rule's own number`);

  // One virtue raised at a time (by six levels): that kind's blows rise by its own power, and the other four's
  // stay exactly as they were — each art strikes with its own virtue, whatever his title or his mentor.
  {
    st.rank = 'Lord';
    levels();
    arm('sword');
    train(FIVE, { mentor: 'basilia', focus: 'staff' });
    const KINDS = P.PATH_ORDER.map((id) => [id, ...ONE[id]]);
    const dealt = () => Object.fromEntries(KINDS.map(([id, art, from]) => [id, blow(() => useArt(art), from).dealt]));
    const was = dealt();
    let alone = 0;
    for (const [id] of KINDS) {
      const v = P.PATHS[id].virtue;
      const p0 = power(id);
      st.stats[v] = { level: LV[v] + 6, xp: 0 };
      const p1 = power(id);
      const now = dealt();
      st.stats[v] = { level: LV[v], xp: 0 };
      let ok = true;
      for (const [other] of KINDS) {
        if (other === id) ok = want(same(now[other], (was[other] / p0) * p1), `${v} raised by six levels: the ${other}'s blow went ${was[other]} → ${now[other]} (×${(p1 / p0).toFixed(4)} wanted)`) && ok;
        else ok = want(now[other] === was[other], `${v} raised by six levels raised the ${other}'s blow too: ${was[other]} → ${now[other]}`) && ok;
      }
      if (ok) alone += 1;
    }
    if (alone === KINDS.length) console.log(`each art by its own virtue: a cut, a spell, a device, a dark art and a meric's known together — each virtue raised in turn raised its own kind's blow alone (${KINDS.map(([id]) => `${id} ${was[id].toFixed(2)}`).join(', ')})`);
  }

  // A cut with a spellcaster in hand borrows his weapon (DESIGN §1 rule 8): his staff in hand, a Lunge is cast all
  // the same — his weapon shown in his hand for the cut, and put away after (the staff back in his hand) — and it
  // strikes as his weapon does, the same blow as with no spellcaster. A device is drawn for its shot (the
  // crossbow). With his weapon on the rack (empty hands) no cut is made, staff or none, and he is told why
  // ('unarmed'); a spell through the staff still is.
  {
    st.rank = 'Lord';
    levels();
    arm('sword');
    train(FIVE);
    const plain = blow(() => useArt('lunge'), 4);
    want(plain.cast && !shown.includes('weapon'), `a Lunge with no spellcaster in hand: cast ${plain.cast}, his hand shown ${JSON.stringify(shown)}`);
    train(FIVE, { focus: 'staff' });
    const borrowed = blow(() => useArt('lunge'), 4);
    want(borrowed.cast && shown[0] === 'weapon' && shown.at(-1) === null && S.focusInHand() === 'staff', `a Lunge with his staff in hand: cast ${borrowed.cast}, his hand shown ${JSON.stringify(shown)} (his weapon for the cut, then put away), in hand after: ${S.focusInHand()}`);
    want(borrowed.dealt === plain.dealt && same(borrowed.dealt, measure('lunge') * (player.attackDamage + edge()) * power('sword')), `a Lunge with his staff in hand dealt ${borrowed.dealt}; with his weapon alone ${plain.dealt}`);
    const bolt = blow(() => useArt('crossbow'), 6);
    want(bolt.cast && shown[0] === 'crossbow', `the Crossbow: cast ${bolt.cast}, his hand shown ${JSON.stringify(shown)} (the crossbow wanted)`);
    player.setUnarmed(true);
    st.chest.hungUp = true;
    for (const focus of ['staff', null]) {
      train(FIVE, { focus });
      const none = blow(() => useArt('lunge'), 4);
      want(!none.cast && none.dealt === null && none.why === 'lunge: unarmed', `a Lunge with his weapon on the rack${focus ? ' and his staff in hand' : ''}: cast ${none.cast}, dealt ${none.dealt}, refused “${none.why}”`);
    }
    train(FIVE, { focus: 'staff' });
    const spell = blow(() => useArt('firebolt'), 6);
    want(spell.cast && spell.dealt > 0, `a Firebolt through his staff with his weapon on the rack: ${JSON.stringify(spell)}`);
    player.setUnarmed(false);
    delete st.chest.hungUp;
    console.log(`the borrowed weapon: a Lunge with his staff in hand dealt ${borrowed.dealt?.toFixed(2)}, as with his weapon alone (shown: ${borrowed.cast ? 'weapon' : '—'}); none with empty hands`);
  }

  // A spell from a bare hand (The Five Virtues, the owner: "less powerful and more frequent"). With no spellcaster in
  // his hand every one of the wizard's spells is cast, at every rank — nothing refuses it — at CONFIG.paths.hands'
  // share of its power, ready again in its share of the spell's wait, for the spell's own cost; through the wand, the
  // book or the staff it has that spellcaster's own power, wait and cost (paths.js FOCI). Every blow it lands is one of
  // its row's own numbers × his rank's power × Wisdom's × that share. And F with a bare hand casts no Spark.
  {
    arm('sword');
    st.stats.wis = { level: 20, xp: 0 };
    const spells = P.artsOf('wizard');
    const hands = CONFIG.paths.hands;
    want(hands.power > 0 && hands.power < 1 && hands.cooldown > 0 && hands.cooldown < 1, `a bare hand's share: ×${hands.power} of a spell's power, ${hands.cooldown} of its wait (less of each wanted)`);
    // every number a spell's row can land: a blow's, a bolt's, and the burst it ends in
    const numbers = (art) => art.does.flatMap((piece) => [piece.dmg, piece.burst?.dmg, piece.bolt?.dmg]).filter((n) => n > 0);
    const spent = []; // what each cast asked of his stamina
    const trySpend = player.trySpend;
    player.trySpend = (n) => (spent.push(n), true);
    let tried = 0;
    let weighed = 0;
    for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
      st.rank = rank;
      for (const focus of [null, ...P.FOCUS_ORDER]) {
        const through = focus ? P.FOCI[focus] : { power: hands.power, cooldown: hands.cooldown, cost: 1 };
        const how = `a ${rank} ${focus ? `through his ${P.FOCI[focus].name.toLowerCase()}` : 'with a bare hand'}`;
        for (const art of spells) {
          train(allOf('wizard'), { keys: sixWith(art), focus });
          arts.reset();
          arts.readyAll();
          struck.length = 0;
          refused.length = 0;
          spent.length = 0;
          const from = atArmsLength.has(art.id) ? 1.7 : 6;
          const at = spotFor(mark, from, 'warin');
          if (!want(at, `nowhere on the floor of the mark to stand ${from} paces from it`)) continue;
          put(at.x, at.z, mark.x, mark.z, at.y + 0.5);
          step(0.3);
          const cast = useArt(art.id);
          const wait = arts.state().cooling[art.id] ?? 0; // (as it begins: the whole of its wait)
          step(art.id === 'starfall' ? 5 : 3.2);
          tried += 1;
          if (!want(cast && !refused.length, `${how}: ${art.name} was refused “${refused.join('; ')}”`)) continue;
          want(wait === +(art.cooldown * through.cooldown).toFixed(2), `${how}: ${art.name} is ready again in ${wait} s (${+(art.cooldown * through.cooldown).toFixed(2)} wanted: its ${art.cooldown} × ${through.cooldown})`);
          want(spent.length === 1 && spent[0] === Math.max(1, Math.round(art.cost * through.cost)), `${how}: ${art.name} cost ${spent.join(', ') || 'nothing'} stamina (its ${art.cost} × ${through.cost} wanted, in whole points)`);
          const rule = byRank() * power('wizard') * through.power;
          // (a spell with a blow for the mark lands it — but Starfall's stars fall where chance puts them)
          if (lands(art) && art.id !== 'starfall') want(struck.some((x) => x[0] === art.id && x[2] > 0), `${how}: ${art.name} struck nothing`);
          for (const b of struck.filter((x) => x[0] === art.id)) {
            want(b[2] === 0 || numbers(art).some((n) => same(b[2], n * rule)), `${how}: ${art.name} dealt ${b[2]} — none of its row's numbers (${numbers(art).join(', ')}) × ${rule} (his rank ${byRank()}, Wisdom ${power('wizard')}, ×${through.power})`);
            weighed += 1;
          }
        }
      }
      // F with a bare hand is his plain swing, never a Spark
      train(allOf('wizard'));
      const f = blow(() => arts.attack(), 6);
      want(!f.cast && f.dealt === null, `a ${rank} with a bare hand: F cast ${JSON.stringify(f)} (no Spark without a spellcaster)`);
    }
    player.trySpend = trySpend;
    want(weighed >= tried, `a bare hand and the spellcasters: ${weighed} blows weighed over ${tried} casts (the mark was hardly struck)`);
    console.log(`a bare hand: all ${spells.length} spells cast with no spellcaster at every rank — ×${hands.power} of their power, ready again in ${hands.cooldown} of their wait — and through the wand, the book and the staff at each one's own: ${tried} casts, none refused, ${weighed} blows each the rule's own number`);
  }
  arts.reset();
  disposeCharacter();
  delete st.training;
  st.rank = kept.rank;
  st.stats = kept.stats;
  st.shop.owned = kept.owned;
  st.chest = kept.chest;
  player.attackDamage = kept.damage;
}

// ---------- a house in its way: a foe goes round it ----------
// (Bandits drawn to the edge of Martia's Foregate pressed for good at the side of the house he stood behind:
// they never reached him and never went home, and he could strike them from there with what no wall stops.)
{
  arts.reset();
  player.hp = player.maxHp;
  const ways = [];
  for (const turn of [0, 0.5]) {
    // a house of the bench's own, 7 paces by 4.8, off the road in open country: square to the map, then turned on it
    const H = { x: open.x + open.dz * 12, z: open.z - open.dx * 12 };
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const house = turn ? { x: H.x, z: H.z, halfX: 3.5, halfZ: 2.4, cos, sin } : { minX: H.x - 3.5, maxX: H.x + 3.5, minZ: H.z - 2.4, maxZ: H.z + 2.4 };
    const at = (u, w) => ({ x: H.x + u * cos + w * sin, z: H.z - u * sin + w * cos }); // (a spot, in the house's own frame)
    const what = turn ? 'a house turned on the map' : 'a house';
    // (the corners it is led round lie on the house's own sides, grown by its girth: not off a house turned the other way)
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const k = rectCorner(house, sx, sz, 0.85);
      want(!solidAt([house], k.x, k.z, 0.84) && solidAt([house], k.x, k.z, 0.86), `${what}: the corner (${sx}, ${sz}) it would be led round is not on its sides`);
    }
    world.colliders.push(house);
    // he stands still behind it, and a bandit's ground is before it: the house square between them
    const me = at(0, 4.9);
    const its = at(0, -4.9);
    put(me.x, me.z, its.x, its.z);
    step(0.2);
    const hp0 = player.hp;
    const f = foes.spawn('bandit', its.x, its.z, { band: 'bench', home: { x: its.x, z: its.z, r: 3 } });
    f.target.hit(1, me.x, me.z, {}); // (struck from behind the house)
    let t = 0;
    for (; t < 15 && player.hp === hp0; t += 1 / 30) step(1 / 30);
    const reached = player.hp < hp0;
    want(reached, `${what} between them: struck from behind it, a bandit never reached him in 15 s (${Math.hypot(f.x - me.x, f.z - me.z).toFixed(1)} off him, ${f.state})`);
    foes.clear();
    // …and one sent home from his side of it goes round it: home, and whole
    const far = at(0, 40);
    put(far.x, far.z, H.x, H.z);
    step(0.2);
    const g = foes.spawn('bandit', me.x, me.z, { band: 'bench', home: { x: its.x, z: its.z, r: 3 } });
    g.state = 'home';
    g.hp = g.max - 10;
    let u = 0;
    let leap = 0; // (the longest step it took: it walks round, and is not set down at home as one held fast is)
    for (; u < 15 && g.state === 'home'; u += 1 / 30) {
      const [x0, z0] = [g.x, g.z];
      step(1 / 30);
      leap = Math.max(leap, Math.hypot(g.x - x0, g.z - z0));
    }
    const home = g.state !== 'home' && Math.hypot(g.x - its.x, g.z - its.z) < 2 && g.hp === g.max && leap < 1;
    want(home, `${what} between it and its ground: sent home from beyond it, a bandit is ${Math.hypot(g.x - its.x, g.z - its.z).toFixed(1)} from home after ${u.toFixed(1)} s (${g.state}, hp ${g.hp} of ${g.max}, its longest step ${leap.toFixed(2)})`);
    foes.clear();
    world.colliders.splice(world.colliders.indexOf(house), 1);
    player.hp = player.maxHp;
    if (reached && home) ways.push(`${what}: round it to him in ${t.toFixed(1)} s, and home round it in ${u.toFixed(1)} s`);
  }
  // One held fast against what it cannot get round — a broad round post square between them, which puts it
  // straight back each step — does not stay there to be struck from behind it: within seconds it has reached
  // him, or given him up and gone home whole.
  {
    const H = { x: open.x + open.dz * 12, z: open.z - open.dx * 12 };
    const post = { x: H.x, z: H.z, r: 1.2 };
    world.colliders.push(post);
    const me = { x: H.x + open.dx * 2.2, z: H.z + open.dz * 2.2 };
    const its = { x: H.x - open.dx * 6, z: H.z - open.dz * 6 };
    put(me.x, me.z, its.x, its.z);
    step(0.2);
    const hp0 = player.hp;
    const f = foes.spawn('bandit', its.x, its.z, { band: 'bench', home: { x: its.x, z: its.z, r: 3 } });
    f.target.hit(1, me.x, me.z, {});
    let t = 0;
    let gaveUp = false;
    for (; t < 10 && player.hp === hp0 && !gaveUp; t += 1 / 30) {
      step(1 / 30);
      gaveUp = f.state === 'home' && f.hp === f.max && f.roused === 0 && !f.mark;
    }
    want(player.hp < hp0 || gaveUp, `a bandit held fast against a post between them is still there after 10 s (${Math.hypot(f.x - me.x, f.z - me.z).toFixed(1)} off him, ${f.state}, hp ${f.hp} of ${f.max})`);
    foes.clear();
    world.colliders.splice(world.colliders.indexOf(post), 1);
    player.hp = player.maxHp;
    if (player.hp < hp0 || gaveUp) ways.push(`held fast at a post, ${gaveUp ? 'given up' : 'round it to him'} in ${t.toFixed(1)} s`);
  }
  if (ways.length === 3) console.log(`a house in its way: ${ways.join('; ')}`);
}

// ---------- a foe gone from the world gives its buffers back ----------
{
  let built = 0;
  let freed = 0;
  for (const kind of ['wolf', 'alpha', 'boar', 'bandit', 'chief', 'militia']) {
    const f = foes.spawn(kind, open.x, open.z, { band: 'bench', ...(kind === 'militia' ? { side: 'ally' } : {}) });
    f.body.group.traverse((o) => {
      if (!o.isMesh) return;
      built++;
      o.geometry.addEventListener('dispose', () => freed++);
    });
  }
  foes.clear();
  want(built >= 6 && freed === built && foes.list.length === 0, `${freed} of ${built} foe geometries were given back when the band was cleared`);
}

// ---------- a snare holds what steps in it: the boar's own charge ends in one ----------
{
  st.rank = 'Lord';
  st.stats.int = { level: 20, xp: 0 };
  train(allOf('artificer'));
  arts.reset();
  arts.readyAll();
  player.hp = player.maxHp;
  const bx = open.x + open.dx * 9;
  const bz = open.z + open.dz * 9;
  put(open.x, open.z, bx, bz);
  step(0.2);
  const boar = foes.spawn('boar', bx, bz, { band: 'bench', home: { x: bx, z: bz, r: 5 } });
  want(useArt('snare'), `the Snare was not set (${refused.join('; ')})`);
  struck.length = 0;
  let caught = null; // how it stood the step before the snare took it
  let was = boar.state;
  for (let t = 0; t < 16 && !caught; t += 1 / 30) {
    was = boar.state;
    step(1 / 30);
    if (struck.some((s) => s[0] === 'snare')) caught = { was, x: boar.x, z: boar.z, hp: player.hp };
  }
  let held = 0;
  for (let t = 0; t < 6 && boar.root > 0; t += 1 / 30) {
    step(1 / 30);
    held += 1 / 30;
  }
  const moved = caught ? Math.hypot(boar.x - caught.x, boar.z - caught.z) : -1;
  const root = P.artById('snare').does[0].root;
  if (
    want(
      caught?.was === 'charge' && moved < 0.5 && player.hp === caught.hp && Math.abs(held - root / 2) < 0.3,
      `a boar charging into a Snare: it was in '${caught?.was}', then moved ${moved.toFixed(1)} paces while held ${held.toFixed(1)} s (half of ${root} wanted), his HP ${caught?.hp} → ${player.hp}`
    )
  )
    console.log(`the snare: the boar's charge ended in it — held ${held.toFixed(1)} s where it was caught, and he was not touched`);
  foes.clear();

  // …and so does a rush it was only pawing the ground for. It begins to paw with him close before it
  // (as when its wind comes back with him that near); the snare is under it before it has set off.
  arts.reset();
  arts.readyAll();
  put(open.x, open.z, bx, bz);
  step(0.2);
  const pawing = foes.spawn('boar', bx, bz, { band: 'bench', home: { x: bx, z: bz, r: 5 } });
  for (let t = 0; t < 8 && !(pawing.state === 'windup' && pawing.charge); t += 1 / 30) step(1 / 30);
  want(pawing.state === 'windup' && pawing.charge, `the boar never pawed the ground for a rush (it is in '${pawing.state}')`);
  put(pawing.x - open.dx * 2.6, pawing.z - open.dz * 2.6, pawing.x, pawing.z);
  const hp = player.hp;
  want(useArt('snare'), `the Snare was not set before a pawing boar (${refused.join('; ')})`);
  struck.length = 0;
  let caughtIn = null; // how it stood the step before the snare took it
  let ran = 0;
  let rushed = false;
  let posed = 0; // the most of its pawing pose (foe.windup, 0…1) it kept while held: the snare lets it go
  for (let t = 0; t < 6 && (!caughtIn || pawing.root > 0); t += 1 / 30) {
    const stood = pawing.state;
    const [x0, z0] = [pawing.x, pawing.z];
    step(1 / 30);
    if (!caughtIn && struck.some((s) => s[0] === 'snare')) caughtIn = stood;
    if (!caughtIn) continue;
    ran += Math.hypot(pawing.x - x0, pawing.z - z0);
    if (pawing.state === 'charge') rushed = true;
    if (pawing.root > 0) posed = Math.max(posed, pawing.windup);
  }
  const still = want(
    caughtIn === 'windup' && !rushed && ran < 0.5 && player.hp === hp,
    `a boar snared while it pawed: it was in '${caughtIn}', then ${rushed ? 'made its rush' : 'made no rush'} and ran ${ran.toFixed(1)} paces while held, his HP ${hp} → ${player.hp}`
  );
  const letGo = want(posed === 0, `a boar snared while it pawed kept ${posed.toFixed(2)} of its pawing pose while held (it is let go as the snare takes it)`);
  if (still && letGo) console.log(`the snare: a boar caught still pawing the ground made no rush — it ran ${ran.toFixed(1)} paces while held, let its pawing go, and he was not touched`);
  foes.clear();

  // …but a gore it is winding up at a man in its reach still lands: the snare holds its feet, not its tusks.
  // He stands close before it as its blow comes round; it winds the gore up, and the snare closes on it first.
  arts.reset();
  arts.readyAll();
  player.hp = player.maxHp;
  put(open.x, open.z, bx, bz);
  step(0.2);
  const goring = foes.spawn('boar', bx, bz, { band: 'bench', home: { x: bx, z: bz, r: 5 } });
  goring.cool = 0.3;
  goring.facing = Math.atan2(-open.dx, -open.dz);
  put(goring.x - open.dx * 1.3, goring.z - open.dz * 1.3, goring.x, goring.z);
  for (let t = 0; t < 3 && goring.state !== 'windup'; t += 1 / 30) step(1 / 30);
  const wound = goring.state === 'windup' ? (goring.charge ? 'a rush' : 'a gore') : `nothing (it is in '${goring.state}')`;
  const whole = player.hp;
  want(useArt('snare'), `the Snare was not set before a boar winding up a gore (${refused.join('; ')})`);
  struck.length = 0;
  let tookIn = null; // how it stood the step before the snare took it
  let after = 0; // seconds since the snare took it
  // (looked for as long as the blow in hand can take to land — the rest of its windup, and the stroke: a fresh
  //  one would only be wound up once its cooldown is out)
  for (let t = 0; t < 3 && after < CONFIG.foes.boar.windup + 0.36 && player.hp === whole; t += 1 / 30) {
    const stood = goring.state;
    step(1 / 30);
    if (!tookIn && struck.some((s) => s[0] === 'snare')) tookIn = stood;
    else if (tookIn) after += 1 / 30;
  }
  if (
    want(
      wound === 'a gore' && tookIn === 'windup' && player.hp < whole,
      `a boar winding up ${wound} at him from 1.3 paces was snared in '${tookIn}': his HP ${whole} → ${player.hp} in the ${after.toFixed(2)} s after (the gore it was winding up should still land)`
    )
  )
    console.log(`the snare: a gore it was winding up at him still landed, ${after.toFixed(2)} s after it took the boar (his HP ${whole} → ${player.hp})`);
  foes.clear();
  player.hp = player.maxHp;
  arts.reset();
  delete st.training;
}

// ---------- a wall stops a man, however fast his art carries him ----------
// (A Flash Step covers a pace a frame at sixty frames a second, and three at twenty: his
// move is walked in hops no longer than his girth, each pushed out of what is solid.)
st.rank = 'Lord';
st.stats.ath = { level: 20, xp: 0 };
train(allOf('sword'));
// a spot a man may stand on: within the land he may walk (realm.js: the clearing, the road, the paths and the
// masters' places — set down anywhere else, player.js puts him back on its edge, and a run from there is no run)
const walkable = (x, z) => !REALM_BOUND.clamp({ x, z });
// The walls and rails of a master's place, found from what the place gives (never a number of the bench's): from
// spots on its floor where a man may walk, about each of its targets, its master's post, his bench and its own doors
// and gate (at the place, or just outside it), every way round, the first solid thing a few paces off. He is to run
// at it square — along its face's own normal there (found from two more hits a stride to either side) — mid-way
// along it: it must stand as near for 3.5 paces to either side of his way, so that a rush at it cannot slide along
// it and round its end (a wall, a shut gate or door, a rail: not a post, a target, nor anything round he could step
// about). Each is handed back as a spot `before` paces short of it on that floor (one he may stand on), facing it,
// with the room it is in (if any) and the door or gate it is (if it is one); its doors and gate first, then as many
// other ways as may be, `most` in all.
function wallsOf(m, before, most) {
  const { place } = masters[m];
  const doors = place.spots.filter((sp) => typeof sp.act === 'function'); // (its doors and gate: shut, each a wall)
  const origins = [];
  const about = (p, d) => {
    const floor = p.y ?? groundAt(p.x, p.z);
    const list = collidersNear(p.x, p.z, d + 1);
    for (let k = 0; k < 8; k++) {
      const x = p.x + Math.sin((k / 8) * Math.PI * 2) * d;
      const z = p.z + Math.cos((k / 8) * Math.PI * 2) * d;
      const y = groundAt(x, z, floor + 0.5);
      if (Math.abs(y - floor) <= 0.3 && walkable(x, z) && !solidAt(list, x, z, 0.5, y) && place.within(x, z, y, 4)) origins.push({ x, y, z });
    }
  };
  for (const p of [...masters[m].targets, place.post, place.bench]) for (const d of [3, 6]) about(p, d);
  for (const sp of doors) for (const d of [1.5, 3]) about(sp, d);
  const found = [];
  for (const o of origins) {
    const list = collidersNear(o.x, o.z, before + 10);
    const room = insides.roomAt(o.x, o.y, o.z)?.id ?? null;
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const [dx, dz] = [Math.sin(a), Math.cos(a)];
      const h = firstSolid(list, o.x, o.z, dx, dz, o.y, before + 4);
      if (h < before + 0.4 || h === Infinity) continue;
      // its face's line there, from a hit a stride to either side; and the way square into it
      const hl = firstSolid(list, o.x - dz, o.z + dx, dx, dz, o.y, before + 6);
      const hr = firstSolid(list, o.x + dz, o.z - dx, dx, dz, o.y, before + 6);
      if (hl === Infinity || hr === Infinity) continue;
      let tx = o.x + dz + dx * hr - (o.x - dz + dx * hl);
      let tz = o.z - dx + dz * hr - (o.z + dx + dz * hl);
      const tl = Math.hypot(tx, tz);
      [tx, tz] = [tx / tl, tz / tl];
      let [nx, nz] = [-tz, tx];
      if (nx * dx + nz * dz < 0) [nx, nz] = [-nx, -nz];
      if (nx * dx + nz * dz < Math.cos(Math.PI / 4)) continue; // (a corner, or two things: not one face)
      const hit = { x: o.x + dx * h, z: o.z + dz * h };
      const x = hit.x - nx * before;
      const z = hit.z - nz * before;
      const y = groundAt(x, z, o.y + 0.5);
      if (Math.abs(y - o.y) > 0.3 || !walkable(x, z) || solidAt(list, x, z, 0.45, y)) continue;
      // a door or gate of the place's, if he runs at it (the nearest to where he strikes it, of each, from each side)
      const sp = doors.find((d) => Math.hypot(d.x - hit.x, d.z - hit.z) < 1.6);
      // (beside a door, a thing that stands before the wall — a bench, a cask, the steps — is as solid as the wall:
      // only an opening, or the wall falling away, is a way round; elsewhere the face itself must run on)
      const whole = [-3.5, -2.5, -1.5, -0.75, 0, 0.75, 1.5, 2.5, 3.5].every((k) => {
        const off = firstSolid(list, x + tx * k, z + tz * k, nx, nz, y, before + 2) - before;
        return sp ? off < 0.7 : Math.abs(off) < 0.7;
      });
      if (!whole) continue;
      const e = { x, y, z, dx: nx, dz: nz, room, door: sp?.id ?? null, off: sp ? Math.hypot(sp.x - hit.x, sp.z - hit.z) : 0, a: Math.atan2(nx, nz) };
      const twin = found.findIndex((f) => f.room === room && (e.door ? f.door === e.door : !f.door && f.dx * nx + f.dz * nz > Math.cos(Math.PI / 4) && Math.hypot(f.x - x, f.z - z) < 4));
      if (twin < 0) found.push(e);
      else if (e.door && e.off < found[twin].off) found[twin] = e;
    }
  }
  const atDoors = found.filter((e) => e.door);
  const rest = found.filter((e) => !e.door).sort((p, q) => p.a - q.a); // (round the place: as many ways as may be)
  const left = Math.max(0, most - atDoors.length);
  return [...atDoors, ...(rest.length <= left ? rest : Array.from({ length: left }, (_, i) => rest[Math.floor((i * rest.length) / left)]))];
}
// Did an art carry him through something solid? From where he stood to where he is, on his floor, the straight
// line must meet nothing solid — and he is in the room he was in (or out of doors still).
const stoppedShort = (from, room) => clearLine(collidersNear(from.x, from.z, 12), from.x, from.z, player.pos.x, player.pos.z, from.y) && (insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null) === room;
{
  const H = LAYOUT.hovel;
  const inHovel = (p) => Math.abs(p.x - H.x) < 1.58 && Math.abs(p.z - H.z) < 1.33; // (within its four walls)
  want(!world.door.isOpen, 'the hovel door stands open: this needs it shut');
  const runs = [
    ['flash', H.x - 0.3, H.z - 0.55, 1, 0, inHovel, 'out of the hovel through its shut door'],
    ['flash', H.x - 0.3, H.z - 0.55, -1, 0, inHovel, 'out of the hovel through its back wall'],
    ['flash', H.x + 2.7, H.z - 0.52, -1, 0, inHovel, 'into the hovel through its shut door'],
    ['lunge', H.x + 0.9, H.z - 0.55, 1, 0, inHovel, 'out of the hovel through its shut door'],
    ['lunge', H.x + 2.4, H.z - 0.52, -1, 0, inHovel, 'into the hovel through its shut door'],
  ];
  // …and every master's place's own (v5's were the yard's east and north rails: the yard is Sir Warin's place now,
  // turned in its glade, and its rails are found as every place's walls are)
  const places = [];
  for (const m of MASTER_ORDER) {
    const walls = wallsOf(m, 1.2, 4);
    const who = masterWho(m);
    // (a stand-in place has nothing solid yet: its walls are looked for once the real place stands there)
    want(walls.length > 0 || masters[m].place.standIn, `${who}'s place: no wall, gate, door or rail found to try a fast carry against`);
    // its doors and gates (a place spot E swings, its label a door's or a gate's), shut: each stands in his way
    for (const sp of masters[m].place.spots.filter((d) => typeof d.act === 'function' && /\b(door|gate)\b/.test(String(d.label)))) {
      want(walls.some((e) => e.door === sp.id), `${who}'s place: its ${sp.id}, shut, was not found standing square in his way (${String(sp.label)})`);
    }
    places.push(`${who}'s ${walls.length}`);
    for (const e of walls) {
      const inside = () => stoppedShort(e.start, e.room); // (where he stood as he cast: set below)
      for (const id of ['flash', 'lunge']) runs.push([id, e.x, e.z, e.dx, e.dz, inside, `through ${e.door ? `the shut ${e.door}` : 'a wall or rail'} of ${who}'s place (from ${e.x.toFixed(1)}, ${e.z.toFixed(1)}${e.room ? `, in ${e.room}` : ''})`, e]);
    }
  }
  let held = 0;
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [id, x, z, dx, dz, within, what, e] of runs) {
      arts.reset();
      arts.readyAll();
      put(x, z, x + dx, z + dz, e ? e.y + 0.5 : Infinity);
      step(0.25, dt);
      if (e) {
        e.start = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
        want(Math.hypot(e.start.x - e.x, e.start.z - e.z) < 0.3, `${P.artById(id).name}'s run ${what}: he could not be stood where it begins (set down at ${e.x.toFixed(2)}, ${e.z.toFixed(2)}, he stood at ${e.start.x.toFixed(2)}, ${e.start.z.toFixed(2)})`);
      }
      const was = within(player.pos);
      const cast = useArt(id);
      step(1.6, dt);
      const ok = cast && within(player.pos) === was && player.mode === 'normal';
      want(ok, `${P.artById(id).name} at ${Math.round(1 / dt)} frames a second carried him ${what} (cast ${cast}, now at ${player.pos.x.toFixed(2)}, ${player.pos.z.toFixed(2)})`);
      if (ok) held++;
    }
  }
  console.log(`walls: ${held} of ${runs.length * 4} fast carries stopped by a wall, a shut door, a gate or a rail — the hovel's, and the masters' places' (${places.join(', ')} ways) — at 144, 60, 30 and 20 frames a second`);

  // …and a rush is spent short of a crack too narrow for him: a hop that would leave him jammed between two
  // solid things is not taken (else he is wedged where no walk leads out). From the reeve's toft a Flash Step
  // north runs into the gap between his house and his barn; from beside the ovenwife's oven, one runs into
  // the gap between the oven and her house. (Spots the exploits review's sweep found: were the houses
  // changed, the rush would run its whole way, and the check says it has lost its crack.)
  {
    const reeve = LAYOUT.houses.find((h) => h.id === 'reeve');
    const oven = LAYOUT.houses.find((h) => h.id === 'ovenwife');
    const cracks = [
      [reeve.x + 2.79, reeve.z - 2.02, 0, 'between the reeve’s house and his barn'],
      [oven.x - 3.8, oven.z + 1.91, (3 * Math.PI) / 4, 'between the ovenwife’s oven and her house'],
    ];
    const reach = P.artById('flash').does[0].dist;
    let clear = 0;
    for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
      for (const [x, z, yaw, what] of cracks) {
        arts.reset();
        arts.readyAll();
        put(x, z, x + Math.sin(yaw), z + Math.cos(yaw));
        step(0.25, dt);
        const [x0, z0] = [player.pos.x, player.pos.z];
        const cast = useArt('flash');
        step(1.6, dt);
        const moved = Math.hypot(player.pos.x - x0, player.pos.z - z0);
        const wedged = solidAt(world.colliders, player.pos.x, player.pos.z, 0.3); // (his girth, less a hair: the jam's own measure)
        const ok = cast && !wedged && player.mode === 'normal';
        want(ok, `Flash Step at ${Math.round(1 / dt)} frames a second into the crack ${what}: cast ${cast}, ended at ${player.pos.x.toFixed(2)}, ${player.pos.z.toFixed(2)}${wedged ? ', wedged inside something solid' : ''}, in mode ${player.mode}`);
        want(!cast || moved < reach - 1, `Flash Step toward the crack ${what} ran ${moved.toFixed(1)} of its ${reach} paces: nothing stands in its way there now, and this checks no crack`);
        if (ok) clear++;
      }
    }
    if (clear === cracks.length * 4) console.log(`walls: ${clear} of ${cracks.length * 4} Flash Steps into a crack too narrow for him were spent short of it, his girth clear`);
  }

  // …and Storm Step, which sets him down with no carry at all: it is felt for along his way and stops short of
  // the first thing solid. (From outside the hovel, he stands far enough off that the whole step would end within;
  // at a master's place, three paces short of a wall or rail, as v5 stood him short of the yard's east rail.)
  {
    st.stats.wis = { level: 20, xp: 0 };
    train(['stormstep']);
    const steps = [
      [H.x - 0.3, H.z - 0.55, 1, 0, inHovel, 'out of the hovel through its shut door'],
      [H.x - 0.3, H.z - 0.55, -1, 0, inHovel, 'out of the hovel through its back wall'],
      [H.x + 7.4, H.z - 0.52, -1, 0, inHovel, 'into the hovel through its shut door'],
    ];
    for (const m of MASTER_ORDER) {
      for (const e of wallsOf(m, 3, 3)) {
        steps.push([e.x, e.z, e.dx, e.dz, () => stoppedShort(e.start, e.room), `through ${e.door ? `the shut ${e.door}` : 'a wall or rail'} of ${masterWho(m)}'s place (from ${e.x.toFixed(1)}, ${e.z.toFixed(1)}${e.room ? `, in ${e.room}` : ''})`, e]);
      }
    }
    let stayed = 0;
    for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
      for (const [x, z, dx, dz, within, what, e] of steps) {
        arts.reset();
        arts.readyAll();
        put(x, z, x + dx, z + dz, e ? e.y + 0.5 : Infinity);
        step(0.25, dt);
        if (e) {
          e.start = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
          want(Math.hypot(e.start.x - e.x, e.start.z - e.z) < 0.3, `Storm Step's run ${what}: he could not be stood where it begins (set down at ${e.x.toFixed(2)}, ${e.z.toFixed(2)}, he stood at ${e.start.x.toFixed(2)}, ${e.start.z.toFixed(2)})`);
        }
        const was = within(player.pos);
        const cast = useArt('stormstep');
        step(1.6, dt);
        const ok = cast && within(player.pos) === was && player.mode === 'normal';
        want(ok, `Storm Step at ${Math.round(1 / dt)} frames a second set him down ${what} (cast ${cast}, now at ${player.pos.x.toFixed(2)}, ${player.pos.z.toFixed(2)})`);
        if (ok) stayed++;
      }
    }
    if (stayed === steps.length * 4) console.log(`walls: ${stayed} of ${steps.length * 4} Storm Steps stopped short of a wall, a shut door, a gate or a rail — the hovel's and the masters' places' — at 144, 60, 30 and 20 frames a second`);
  }

  // …and the Shadow Step, which is a step through shadow (The Five Virtues). WITHIN WALLS — he stands in a room, or
  // under the ground — it is stopped as the Storm Step is: by the first wall or shut door, in his own room. UNDER OPEN
  // SKY nothing that stands between stops it — a rail, a wall, a house — and it sets him down within his reach where a
  // man may stand out of doors: never in a room, never in anything solid, never where no man walks. The Storm Step's
  // own runs, at his first reach (Influence as its row's `from`) and at a long one (Influence 20).
  {
    const shadow = P.artById('shadowstep');
    const port = shadow.does.find((piece) => piece.kind === 'port');
    const inf = st.stats.inf;
    train(['shadowstep'], { mentor: 'basilia' });
    const runs = [
      [H.x - 0.3, H.z - 0.55, 1, 0, 'out of the hovel, at its shut door', null],
      [H.x - 0.3, H.z - 0.55, -1, 0, 'out of the hovel, at its back wall', null],
      [H.x + 7.4, H.z - 0.52, -1, 0, 'at the hovel, toward its shut door', null],
    ];
    for (const m of MASTER_ORDER) {
      for (const e of wallsOf(m, 3, 3)) runs.push([e.x, e.z, e.dx, e.dz, `at ${e.door ? `the shut ${e.door}` : 'a wall or rail'} of ${masterWho(m)}'s place (from ${e.x.toFixed(1)}, ${e.z.toFixed(1)}${e.room ? `, in ${e.room}` : ''})`, e]);
    }
    let within = 0; // steps begun within walls, and stopped by them
    let sky = 0; // steps begun under open sky, and ended where a man may stand out of doors
    let past = 0; // …of which, those that took him past something solid
    let tried = 0;
    for (const level of [port.from, 20]) {
      st.stats.inf = { level, xp: 0 };
      const reach = arts.portReach(shadow);
      want(reach === port.dist + port.more * (level - port.from), `the Shadow Step at Influence ${level}: a reach of ${reach} (its row: ${port.dist}, and ${port.more} a level after ${port.from})`);
      for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
        for (const [x, z, dx, dz, what, e] of runs) {
          arts.reset();
          arts.readyAll();
          refused.length = 0;
          put(x, z, x + dx, z + dz, e ? e.y + 0.5 : Infinity);
          step(0.25, dt);
          const from = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
          const room = insides.roomAt(from.x, from.y, from.z)?.id ?? null;
          const underSky = !room && Math.abs(groundAt(from.x, from.z) - from.y) <= 0.05; // (in no room, on the topmost ground)
          const cast = useArt('shadowstep');
          step(1.6, dt);
          tried += 1;
          const now = player.pos;
          const where = `the Shadow Step (Influence ${level}) at ${Math.round(1 / dt)} frames a second ${what}`;
          if (!want(cast && player.mode === 'normal', `${where} was not cast (${refused.join('; ') || 'no reason given'}), or left him in mode ${player.mode}`)) continue;
          const moved = Math.hypot(now.x - from.x, now.z - from.z);
          want(moved <= reach + 0.01, `${where} set him down ${moved.toFixed(2)} paces on: his reach is ${reach}`);
          if (!underSky) {
            if (want(stoppedShort(from, room), `${where}, begun ${room ? `in ${room}` : 'under the ground'}, set him down past a wall or out of his room, at (${now.x.toFixed(2)}, ${now.y.toFixed(2)}, ${now.z.toFixed(2)})`)) within += 1;
            continue;
          }
          const nowIn = insides.roomAt(now.x, now.y, now.z)?.id ?? null;
          const ok = nowIn === null && Math.abs(groundAt(now.x, now.z) - now.y) <= 0.05 && !solidAt(world.colliders, now.x, now.z, 0.3, now.y) && standable(now.x, now.z);
          if (want(ok, `${where}, begun under open sky, set him down at (${now.x.toFixed(2)}, ${now.y.toFixed(2)}, ${now.z.toFixed(2)})${nowIn ? ` in ${nowIn}` : ''}: ${standable(now.x, now.z) ? 'not out of doors on open ground' : 'where no man may stand'}`)) sky += 1;
          if (ok && !clearLine(collidersNear(from.x, from.z, reach + 2), from.x, from.z, now.x, now.z, from.y)) past += 1;
        }
      }
    }
    st.stats.inf = inf;
    want(within > 0 && past > 0, `the Shadow Step: ${within} steps stopped within walls, ${past} taken past something solid under open sky (both wanted, or this checks half its rule)`);
    if (within + sky === tried) console.log(`walls: ${tried} Shadow Steps at the same walls, at Influence ${port.from} and 20 — ${within} begun within walls stopped by them, in their own room; ${sky} begun under open sky set down out of doors where a man may stand, ${past} of them past what stood between — at 144, 60, 30 and 20 frames a second`);
  }

  // …and a bolt, however thin the wall and however near his hand is to it. A mark stands beyond
  // one of the hovel's walls (they are 0.12 thick) or its shut door; he looses at it from a pace
  // off, and from hard against the wall, where his hand reaches past it. A bolt the wall stops is
  // ended there: none is left hanging at the wall's face.
  let hits = 0;
  let hanging = 0; // bolts still in the air 2.2 s after they were loosed, over every volley
  const mark = { x: 0, z: 0, r: 0.4, top: 1.6, alive: true, hostile: true, name: 'mark', hit: () => ((hits += 1), true) };
  extra.push(mark);
  const loose = (pathId, artId, from, to, n = 24, focus = pathId === 'wizard' ? 'wand' : null) => {
    st.stats[P.PATHS[pathId].virtue] = { level: 20, xp: 0 };
    train(allOf(pathId), { keys: sixWith(P.artById(artId)), focus });
    hits = 0;
    let cast = 0;
    let strayed = 0;
    let hung = 0;
    for (let i = 0; i < n; i++) {
      const x = from[0] + (i % 6) * 0.07 - 0.17;
      const z = from[1] + Math.floor(i / 6) * 0.07 - 0.1;
      [mark.x, mark.z] = to;
      arts.reset();
      arts.readyAll();
      put(x, z, to[0], to[1]);
      step(0.05, 1 / 60);
      if (inHovel(player.pos) !== inHovel({ x: from[0], z: from[1] })) strayed++; // (set down in something solid and put out the wrong side: the check's own fault)
      if (useArt(artId)) cast++;
      step(2.2, 1 / 60);
      hung += arts.state().bolts; // (long since at the wall, at the mark or at the end of its reach)
    }
    want(strayed === 0, `${P.artById(artId).name}: ${strayed} of ${n} shots were not loosed from where the check meant`);
    want(hung === 0, `${P.artById(artId).name}: ${hung} of ${cast} bolts were still in the air 2.2 s after they were loosed (one a wall stops must end there)`);
    hanging += hung;
    return { cast, hits };
  };
  // (the spots are on the hovel's one stretch of bare floor, by the door: clear of the cot and the
  //  hearth within, and of the woodpile against the south wall without)
  const shots = [
    ['wizard', 'firebolt', [H.x + 0.95, H.z - 0.7], [H.x + 0.95, H.z - 6], 'out of the shut hovel through its south wall'],
    ['wizard', 'firebolt', [H.x + 0.95, H.z - 0.95], [H.x + 0.95, H.z - 2.2], 'through the south wall from hard against it, at a mark just outside'],
    ['artificer', 'crossbow', [H.x + 0.6, H.z - 0.52], [H.x + 5.5, H.z - 0.52], 'out of the shut hovel through its door'],
    ['sword', 'edge', [H.x + 5.0, H.z - 0.52], [H.x + 0.6, H.z - 0.52], 'into the shut hovel through its door'],
    ['wizard', 'wild', [H.x + 0.95, H.z - 0.95], [H.x + 0.95, H.z - 2.2], 'through the south wall from hard against it, from his open hand', null],
    ['dragic', 'grasp', [H.x + 0.95, H.z - 0.7], [H.x + 0.95, H.z - 6], 'out of the shut hovel through its south wall, with stones thrown by thought'],
  ];
  let stopped = 0;
  for (const [pathId, artId, from, to, what, focus] of shots) {
    const r = loose(pathId, artId, from, to, 24, focus);
    if (want(r.cast === 24 && r.hits === 0, `${P.artById(artId).name} struck a mark ${what}: ${r.hits} of ${r.cast} loosed`)) stopped++;
  }
  // (and the same marks are struck with no wall between: the check is not blind)
  const inRoom = loose('wizard', 'firebolt', [H.x - 0.9, H.z], [H.x + 0.9, H.z]);
  want(inRoom.hits >= 20, `Firebolt across the hovel's own room struck its mark ${inRoom.hits} times of ${inRoom.cast}`);
  console.log(`walls: bolts loosed at a mark beyond a thin wall or the shut door — ${stopped} of ${shots.length} volleys of 24 stopped whole, ${hanging} left hanging at a wall (and ${inRoom.hits} of ${inRoom.cast} strike with no wall between)`);

  // A wall stops a quarrel — so a Springald is never set down IN one, or beyond it; nor, hard up against
  // a wall, in his own legs: then it goes behind him. He stands outside the hovel, turned to its shut door
  // from hard against it out to nearly two paces off, and sets the thing down; the mark stands in the open
  // five paces behind him. It must stand on his side of the door, its middle farther from anything solid
  // than its stock reaches ahead of it (it is set down facing the way he faces), and farther from his
  // middle than his girth and the sweep of its arms as its head turns — and it turns and shoots the mark.
  st.stats.int = { level: 20, xp: 0 };
  train(allOf('artificer'));
  const outside = { x: H.x + 4, z: H.z - 0.52 };
  const face = outside.x - 3 * rectOnLine(world.colliders, outside.x, outside.z, outside.x - 3, outside.z); // the door's outer face
  want(face > H.x && face < outside.x - 1.5, `the hovel's door was not found from outside it (its face at ${face.toFixed(2)})`);
  // the thing as it is set down, and how far it reaches from its middle over the ground: ahead (its stock,
  // pointing the way he faces) and all round (the tips of its arms, as its head turns) — read off its model
  let device = null;
  const lay = fx.laid;
  fx.laid = (kind, ...rest) => {
    const laid = lay(kind, ...rest);
    if (kind !== 'springald') return laid;
    laid.group.updateWorldMatrix(true, true); // (not yet turned: its own frame is the world's, moved to its middle)
    let ahead = 0;
    let round = 0;
    const v = new THREE.Vector3();
    laid.group.traverse((o) => {
      const at = o.isMesh ? o.geometry.getAttribute('position') : null;
      for (let i = 0; at && i < at.count; i++) {
        v.fromBufferAttribute(at, i).applyMatrix4(o.matrixWorld).sub(laid.group.position);
        ahead = Math.max(ahead, v.z);
        round = Math.max(round, Math.hypot(v.x, v.z));
      }
    });
    device = { laid, ahead, round };
    return laid;
  };
  const GIRTH = 0.35; // his own (player.js RADIUS)
  const gaps = [0.35, 0.45, 0.7, 0.95, 1.1, 1.4, 1.7];
  const quarrels = [];
  const stood = []; // how far ahead of him its middle stood (behind him: less than nothing)
  let clean = 0;
  for (const gap of gaps) {
    arts.reset();
    arts.readyAll();
    hits = 0;
    device = null;
    [mark.x, mark.z] = [face + gap + 5, outside.z];
    put(face + gap, outside.z, face, outside.z);
    step(0.2);
    const [hx, hz] = [player.pos.x, player.pos.z];
    want(useArt('springald'), `the Springald was not set ${gap} from a wall (${refused.join('; ')})`);
    step(8); // (it is set in 0.7 s, looses 0.5 s later and then every 1.5 s: five quarrels in this time)
    quarrels.push(hits);
    let ok = want(hits >= 4, `a Springald set down ${gap} of a pace from the hovel's door struck the mark behind him ${hits} times of 5: it was laid in the wall, or beyond it`);
    if (!want(device, `no Springald was laid ${gap} of a pace from the hovel's door`)) continue;
    const { x, z } = device.laid.group.position;
    const off = Math.hypot(x - hx, z - hz);
    stood.push(hx - x); // (he faces the door, toward lesser x)
    ok = want(rectOnLine(world.colliders, hx, hz, x, z) < 0, `a Springald set down ${gap} of a pace from the hovel's door stood beyond it, its middle ${(hx - x).toFixed(2)} ahead of him`) && ok;
    ok = want(!solidAt(world.colliders, x, z, device.ahead), `a Springald set down ${gap} of a pace from the hovel's door stood in the wall: its middle ${(x - face).toFixed(2)} off the door's face, nearer something solid than its stock reaches (${device.ahead.toFixed(2)})`) && ok;
    ok = want(off >= GIRTH + device.round, `a Springald set down ${gap} of a pace from the hovel's door stood in him: its middle ${off.toFixed(2)} from his, within his girth (${GIRTH}) and the sweep of its arms (${device.round.toFixed(2)})`) && ok;
    if (ok) clean++;
  }
  const behind = gaps.filter((gap, i) => stood[i] < 0);
  const ahead = gaps.filter((gap, i) => stood[i] >= 0);
  if (clean === gaps.length) console.log(`walls: a Springald set down facing a wall stood behind him from ${behind.join(', ')} of a pace off, short of the wall from ${ahead.join(', ')}: clear of the wall and of him — ${quarrels.join(', ')} of 5 quarrels struck the mark behind him`);

  // …and set down beside a wall — he hard against the hovel's east wall, facing along it — it stands off the
  // wall by the sweep of its arms, not where he would have stood (its head swung a quarter of a pace into the
  // wall, and through it as it turned); and it turns only to a mark it can shoot: with one just within the wall
  // nearer to it than one in the open on his side, it looses nothing at the wall and strikes the one in the open.
  {
    let loosed = 0;
    const quarrel = fx.quarrel;
    fx.quarrel = (...a) => {
      loosed += 1;
      return quarrel(...a);
    };
    let inside = 0;
    const within = { ...mark, name: 'a mark within the wall', hit: () => ((inside += 1), true) };
    extra.push(within);
    arts.reset();
    arts.readyAll();
    hits = 0;
    device = null;
    const by = { x: face + 0.36, z: outside.z - 1.2 }; // (hard against the wall, facing along it: the thing goes down by the door)
    [within.x, within.z] = [by.x - 1.2, outside.z]; // on the hovel's bare floor, by the door
    [mark.x, mark.z] = [by.x + 2.4, outside.z]; // in the open on his side, farther off than that
    put(by.x, by.z, by.x, by.z + 1);
    step(0.2);
    want(useArt('springald'), `the Springald was not set beside the hovel's wall (${refused.join('; ')})`);
    step(6); // (four quarrels in this time)
    extra.splice(extra.indexOf(within), 1);
    fx.quarrel = quarrel;
    if (want(device, `no Springald was laid beside the hovel's wall`)) {
      const off = device.laid.group.position.x - face;
      let ok = want(off >= device.round, `a Springald set down beside the hovel's wall stood ${off.toFixed(2)} off it, within the sweep of its arms (${device.round.toFixed(2)})`);
      ok = want(inside === 0 && hits >= 3, `a Springald beside the hovel's wall, a mark just within the wall and one farther off in the open: ${loosed} quarrels loosed, ${inside} struck the one within, ${hits} the one in the open`) && ok;
      if (ok) console.log(`walls: a Springald set down beside a wall stood ${off.toFixed(2)} off it, clear of its arms' sweep, and shot only the mark in the open (${hits} of ${loosed} struck), none at the one within the wall nearer to it`);
    }
  }
  fx.laid = lay;
  extra.length = 0;
}
arts.reset();
delete st.training;

// ---------- what he is told an art does is what it does: Storm Step sets him down its whole reach on ----------
// (the other numbers he is told are read by the engine as they stand; this one is felt for in steps)
{
  st.rank = 'Lord';
  st.stats[P.PATHS.wizard.virtue] = { level: 20, xp: 0 };
  train(['stormstep']);
  const stormStep = P.artById('stormstep');
  const told = stormStep.does.find((piece) => piece.kind === 'blink').dist;
  const gone = [];
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    arts.reset();
    arts.readyAll();
    put(open.x, open.z, open.x + open.dx, open.z + open.dz);
    step(0.2, dt);
    const [x0, z0] = [player.pos.x, player.pos.z];
    const cast = useArt('stormstep');
    step(1.5, dt);
    const moved = Math.hypot(player.pos.x - x0, player.pos.z - z0);
    gone.push(moved);
    want(cast && Math.abs(moved - told) < 0.01, `Storm Step on open ground at ${Math.round(1 / dt)} frames a second set him down ${moved.toFixed(2)} paces on (cast ${cast}); he is told ${told}`);
  }
  console.log(`Storm Step: told "${P.inWords(told)} paces on" — it set him down ${[...new Set(gone.map((d) => d.toFixed(2)))].join(', ')} paces on, at 144, 60, 30 and 20 frames a second`);
  // …and the Shadow Step, as far as his Influence carries it: so many paces at the level its row begins at, and so
  // many more for each level after (the numbers he is told: paths.js `port`) — on the same open ground, where every
  // pace of its way is ground a man may stand on; below that level it carries him nowhere, and says so ('weak')
  const shadow = P.artById('shadowstep');
  const port = shadow.does.find((piece) => piece.kind === 'port');
  const inf = st.stats.inf;
  train(['shadowstep'], { mentor: 'basilia' });
  const reaches = [];
  for (const level of [port.from - 1, port.from, port.from + 1, port.from + 2]) {
    st.stats.inf = { level, xp: 0 };
    const reach = level < port.from ? 0 : port.dist + port.more * (level - port.from);
    want(arts.portReach(shadow) === reach, `the Shadow Step at Influence ${level}: its reach is ${arts.portReach(shadow)} (${reach} by its row)`);
    for (let d = 0.4; d <= reach; d += 0.4) want(standable(open.x + open.dx * d, open.z + open.dz * d) && !solidAt(world.colliders, open.x + open.dx * d, open.z + open.dz * d, 0.42), `the bench's open ground is not open ${d.toFixed(1)} paces along the road: the Shadow Step's reach cannot be measured there`);
    for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
      arts.reset();
      arts.readyAll();
      refused.length = 0;
      put(open.x, open.z, open.x + open.dx, open.z + open.dz);
      step(0.2, dt);
      const [x0, z0] = [player.pos.x, player.pos.z];
      const cast = useArt('shadowstep');
      step(1.5, dt);
      const moved = Math.hypot(player.pos.x - x0, player.pos.z - z0);
      if (!reach) want(!cast && moved < 0.01 && refused.join() === 'shadowstep: weak', `the Shadow Step at Influence ${level}, below its row's ${port.from}: cast ${cast}, moved ${moved.toFixed(2)}, refused “${refused.join('; ')}” (“weak” wanted)`);
      else want(cast && Math.abs(moved - reach) < 0.01, `the Shadow Step at Influence ${level} on open ground at ${Math.round(1 / dt)} frames a second set him down ${moved.toFixed(2)} paces on (cast ${cast}); he is told ${reach}`);
    }
    reaches.push(`${reach || 'none'} at ${level}`);
  }
  // …and it goes the way he LOOKS, drawn to nothing (its row's cast.straight). A wolf lies asleep off his line by
  // half the cone an art turns itself in (CONFIG.paths.aimCone), past where either step ends: the Storm Step, cast
  // from the same spot with his eye the same way, turns to it — the Shadow Step sets him down his whole reach on,
  // along the way he looked
  {
    st.stats.inf = { level: port.from, xp: 0 };
    train(['stormstep', 'shadowstep'], { mentor: 'basilia' });
    const reach = arts.portReach(shadow);
    const to = Math.atan2(open.dx, open.dz) + CONFIG.paths.aimCone / 2;
    const off = Math.max(reach, told) + 2;
    const went = {};
    for (const id of ['stormstep', 'shadowstep']) {
      arts.reset();
      arts.readyAll();
      foes.clear('bench');
      put(open.x, open.z, open.x + open.dx, open.z + open.dz);
      const [wx, wz] = [open.x + Math.sin(to) * off, open.z + Math.cos(to) * off];
      const wolf = foes.spawn('wolf', wx, wz, { home: { x: wx, z: wz, r: 1 }, band: 'bench', seed: 3 });
      wolf.wait = 999; // (it does not set off on a prowl)
      wolf.sleep = 30; // (…nor at him)
      step(0.2);
      const [x0, z0] = [player.pos.x, player.pos.z];
      const cast = useArt(id);
      step(1.5);
      const [mx, mz] = [player.pos.x - x0, player.pos.z - z0];
      // (how far on along the way he looked, how far off that line, and how far off the line to the wolf)
      went[id] = { cast, on: mx * open.dx + mz * open.dz, aside: Math.abs(mx * open.dz - mz * open.dx), wide: Math.abs(mx * Math.cos(to) - mz * Math.sin(to)) };
    }
    foes.clear('bench');
    const [storm, shade] = [went.stormstep, went.shadowstep];
    want(storm.cast && storm.wide < 0.05 && storm.aside > 1, `a wolf asleep ${off} paces off, ${(CONFIG.paths.aimCone / 2).toFixed(2)} rad aside of where he looks: the Storm Step did not turn to it (cast ${storm.cast}; ${storm.aside.toFixed(2)} off the way he looked, ${storm.wide.toFixed(2)} off the way to the wolf) — this bench's wolf draws nothing, and proves nothing of the Shadow Step`);
    want(shade.cast && shade.aside < 0.01 && Math.abs(shade.on - reach) < 0.01, `the Shadow Step with a wolf asleep near his line (where the Storm Step turns to it): set down ${shade.on.toFixed(2)} paces on and ${shade.aside.toFixed(2)} off the way he looked (cast ${shade.cast}); it goes the way he looks, ${reach} paces on`);
    if (storm.cast && shade.cast) console.log(`  …and the way he looks, drawn to nothing: with a wolf ${storm.aside.toFixed(1)} paces aside of a Storm Step's end (it turned to it), the Shadow Step came down ${shade.aside.toFixed(2)} off his line, ${shade.on.toFixed(2)} paces on`);
  }
  st.stats.inf = inf;
  console.log(`the Shadow Step: told "${P.inWords(port.dist)} paces at Influence ${P.inWords(port.from)}, ${P.inWords(port.more)} more for every level after" — its reach ${reaches.join(', ')}, at 144, 60, 30 and 20 frames a second`);
  arts.reset();
  delete st.training;
}

// ---------- up a stair or a flight of steps, however fast his art carries him ----------
// The ground is asked from his feet, and found no more than a step above them. A Flash Step or a Lunge is walked in
// hops and a Storm Step is felt for in steps (as a Shadow Step is within walls: it is run here at its first reach,
// and under open sky it comes down on the topmost ground), so each must rise with the treads as it goes: a rush that left them out
// of that reach would set him down on the floor under them — inside the stone of Dame Idonea's stair, or under the
// flags of Lady Basilia's hall at its sill. Every stair and flight of steps the masters' places built (the floors'
// ramps, found from what the places give) is run up from a few paces short of it, from its foot and from along it,
// every door and gate of the places open, at 144, 60, 30 and 20 frames a second. Wherever he ends, his feet must be on
// the floor there: under no stair (it is solid to the floor below), and under no floor lower than the top of his head
// (it would cut through him; a floor higher than that is a storey over him). (The places' targets are stood aside:
// the aim would turn him to one — Dame Idonea's pillar stands by the foot of her stair.)
{
  const buried = (p) => {
    let deep = 0;
    let under = null;
    for (const s of insides.surfaces) {
      if (!(p.x > s.minX && p.x < s.maxX && p.z > s.minZ && p.z < s.maxZ)) continue;
      const over = s.at(p.x, p.z) - p.y;
      if ((s.kind === 'ramp' || over < BODY_HEIGHT) && over > deep) [deep, under] = [over, s.kind === 'ramp' ? "a stair's treads" : 'a floor'];
    }
    return { deep, under };
  };
  st.rank = 'Lord';
  const CARRIES = ['flash', 'lunge', 'stormstep', 'shadowstep'];
  train(CARRIES);
  const influence = st.stats.inf;
  st.stats.inf = { level: P.artById('shadowstep').does.find((piece) => piece.kind === 'port').from, xp: 0 };
  const aside = fixed.splice(0);
  swingAll('open');
  const runs = [];
  for (const s of insides.surfaces.filter((f) => f.kind === 'ramp')) {
    const alongZ = s.axis === 'z';
    const lo = alongZ ? s.minZ : s.minX;
    const len = (alongZ ? s.maxZ : s.maxX) - lo;
    const upward = s.y1 > s.y0 ? 1 : -1; // (y0 at its low end of the axis, y1 at its high)
    const foot = upward > 0 ? lo : lo + len; // where it starts up
    const across = alongZ ? (s.minX + s.maxX) / 2 : (s.minZ + s.maxZ) / 2; // its middle, across it
    const at = (k) => (alongZ ? { x: across, z: foot + upward * k } : { x: foot + upward * k, z: across });
    const [ux, uz] = alongZ ? [0, upward] : [upward, 0];
    const bottom = Math.min(s.y0, s.y1);
    const m = MASTER_ORDER.find((id) => masters[id].place.within(at(len / 2).x, at(len / 2).z, bottom, 4));
    const what = `${m ? `${masterWho(m)}'s` : 'a'} ${len < 3 ? 'steps' : 'stair'} (up from ${bottom.toFixed(2)} to ${Math.max(s.y0, s.y1).toFixed(2)})`;
    for (const k of [-5, -4, -0.4, 1, 2, 3].filter((d) => d < len - 0.5)) {
      const p = at(k);
      // short of it: on the floor it starts from, with nothing solid between him and its foot; on it: on its treads
      const y = k < 0 ? groundAt(p.x, p.z, bottom + 0.5) : s.at(p.x, p.z);
      const list = collidersNear(p.x, p.z, 8);
      if (k < 0 && (Math.abs(y - bottom) > 0.3 || !walkable(p.x, p.z) || solidAt(list, p.x, p.z, 0.45, y) || !clearLine(list, p.x, p.z, at(0).x, at(0).z, y))) continue;
      runs.push({ ...p, y, ux, uz, k, what, ramp: s });
    }
    want(runs.some((r) => r.ramp === s), `${what}: nowhere to run up it from`);
  }
  let cast = 0;
  let fine = 0;
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const r of runs) {
      for (const id of CARRIES) {
        arts.reset();
        arts.readyAll();
        refused.length = 0;
        put(r.x, r.z, r.x + r.ux, r.z + r.uz, r.y + 0.3);
        step(0.25, dt);
        const where = `${P.artById(id).name} at ${Math.round(1 / dt)} frames a second up ${r.what}, from ${r.k < 0 ? `${-r.k} short of its foot` : `${r.k} along it`}`;
        if (!want(Math.hypot(player.pos.x - r.x, player.pos.z - r.z) < 0.3 && Math.abs(player.pos.y - r.y) < 0.3, `${where}: he could not be stood where it begins (set down at ${r.x.toFixed(2)}, ${r.y.toFixed(2)}, ${r.z.toFixed(2)}, he stood at ${player.pos.x.toFixed(2)}, ${player.pos.y.toFixed(2)}, ${player.pos.z.toFixed(2)})`)) continue;
        const ok = useArt(id);
        if (!want(ok, `${where} was not cast (${refused.join('; ') || 'no reason given'})`)) continue;
        cast++;
        step(1.6, dt);
        const { deep, under } = buried(player.pos);
        if (want(deep <= 0.05 && player.mode === 'normal', `${where} left his feet ${deep.toFixed(2)} under ${under ?? 'nothing'} at (${player.pos.x.toFixed(2)}, ${player.pos.y.toFixed(2)}, ${player.pos.z.toFixed(2)}), in mode ${player.mode}`)) fine++;
      }
    }
  }
  console.log(`stairs: ${fine} of ${cast} Flash Steps, Lunges, Storm Steps and Shadow Steps up the places' ${insides.surfaces.filter((f) => f.kind === 'ramp').length} stairs and flights of steps (from ${runs.length} spots short of them and along them, their doors open) left his feet on the floor — under no stair and no floor — at 144, 60, 30 and 20 frames a second`);
  st.stats.inf = influence;
  arts.reset();
  swingAll('shut');
  fixed.push(...aside);
  delete st.training;
}

// ---------- a door or a gate on its way home is shut from the moment it is back past half open ----------
// As a part closes back past passAt its box stands again (swing.js), as it was parked there on the way open: no
// quarrel and no Storm Step slips through the last of its close, as none slips through a shut door — while a man who
// walks into it still has it give way to him, and it is never shut on him. Each door and gate of the places (its own
// part: the one whose box is at its E), from either side of its doorway: opened wide and shut by E, and as it comes back
// past passAt a Crossbow is loosed through the doorway at a mark of the bench's beyond it — the mark is not struck —
// and, another time, a Storm Step is cast through it — he is not set down beyond; at 60 and 20 frames a second. And a
// man who walks through it 0, 0.3 and 0.6 s into its close gets through, never in its box while it stands.
{
  const aside = fixed.splice(0); // (his aim on the bench's mark alone)
  train(['crossbow', 'stormstep'], { mentor: 'basilia', focus: 'staff' });
  const f2 = (v) => v.toFixed(2);
  const middle = (b) => ({ x: (b.minX + b.maxX) / 2, z: (b.minZ + b.maxZ) / 2 });
  const parts = [];
  for (const m of MASTER_ORDER) {
    const place = masters[m].place;
    const swings = Object.values(place).filter((v) => v && typeof v.toggle === 'function' && 'passAt' in v && v.shutBox?.minX !== undefined);
    for (const sp of place.spots.filter((s) => typeof s.act === 'function' && /\b(door|gate)\b/.test(String(s.label)))) {
      const off = (s) => Math.hypot(middle(s.shutBox).x - sp.x, middle(s.shutBox).z - sp.z);
      const sw = swings.slice().sort((a, b) => off(a) - off(b))[0];
      if (want(sw && sw.state === 'shut' && off(sw) < 1, `${masterWho(m)}'s ${sp.id}: no part of its own at its E, or not shut (${sw?.state})`)) parts.push({ name: `${masterWho(m)}'s ${sp.id}`, sp, sw, box: { ...sw.shutBox } });
    }
  }
  want(parts.length >= 3, `the doors and gates of the places: ${parts.length} found (the hall's door and gate, the house's door)`);
  // he stands `d` off the doorway's middle on its `sgn` side, on the floor there, facing through it
  const sideOf = (p, sgn, d) => {
    const c = middle(p.box);
    const alongX = p.box.maxX - p.box.minX < p.box.maxZ - p.box.minZ; // (the way through the doorway is along x)
    const nx = alongX ? sgn : 0;
    const nz = alongX ? 0 : sgn;
    const at = (k) => {
      const x = c.x + nx * k;
      const z = c.z + nz * k;
      return { x, z, y: groundAt(x, z, p.sp.y + 0.5) };
    };
    return { c, nx, nz, from: at(d), beyond: at(-3), at };
  };
  // opened wide by E, then shut by E; stepped on until the part is back past passAt (→ false if it never was)
  const shutTo = (p, dt) => {
    want(p.sp.act(player) === true, `${p.name}: E would not open it`);
    step(2.4, dt);
    want(p.sw.state === 'open', `${p.name} is not open after 2.4 s (${p.sw.state})`);
    const shut = p.sp.act(player);
    want(shut === true && p.sw.state === 'closing', `${p.name}: E would not shut it with him at (${f2(player.pos.x)}, ${f2(player.pos.y)}, ${f2(player.pos.z)}): ${shut} (${p.sw.state})`);
    for (let t = 0; t < 3 && p.sw.state === 'closing' && p.sw.at >= p.sw.passAt; t += dt) step(dt, dt);
    return p.sw.state === 'closing';
  };
  // …and home again, shut by E with him stood off it (it may have given way to him)
  const home = (p, s, dt) => {
    put(s.from.x, s.from.z, s.c.x, s.c.z, s.from.y + 0.5);
    step(2.4, dt);
    if (p.sw.state !== 'shut' && p.sw.state !== 'closing') p.sp.act(player);
    step(2.4, dt);
    want(p.sw.state === 'shut', `${p.name} left ${p.sw.state}, not shut`);
  };
  let hits = 0;
  const mark = { r: 0.3, top: 1.6, alive: true, hostile: true, kind: 'mark', hit: () => ((hits += 1), true) };
  let loosed = 0;
  let stepped = 0;
  let through = 0; // quarrels that struck the mark beyond, Storm Steps that set him down beyond: each a fault
  let walks = 0;
  let walked = 0; // walks through as it closed: each must get through
  for (const p of parts) {
    for (const sgn of [1, -1]) {
      const s = sideOf(p, sgn, 2.5);
      const where = `from (${f2(s.from.x)}, ${f2(s.from.y)}, ${f2(s.from.z)})`;
      for (const dt of [1 / 60, 1 / 20]) {
        const fps = Math.round(1 / dt);
        // a Crossbow at a mark beyond the doorway
        arts.reset();
        arts.readyAll();
        put(s.from.x, s.from.z, s.beyond.x, s.beyond.z, s.from.y + 0.5);
        step(0.2, dt);
        Object.assign(mark, s.beyond);
        extra.push(mark);
        if (want(shutTo(p, dt), `${p.name} never came back past ${p.sw.passAt} open`)) {
          const at = p.sw.at;
          hits = 0;
          want(useArt('crossbow'), `a Crossbow ${where} at ${p.name} was not cast (${refused.join('; ')})`);
          step(1.2, dt);
          if (!want(hits === 0, `a Crossbow loosed through ${p.name} ${where} at ${fps} frames a second, as it closed back past ${f2(at)} open, struck the mark beyond it`)) through += 1;
          loosed += 1;
        }
        extra.splice(extra.indexOf(mark), 1);
        home(p, s, dt);
        // a Storm Step through the doorway (from as far off: clear of the house door's sweep, which reaches 1.9 in)
        const t2 = s;
        arts.reset();
        arts.readyAll();
        put(t2.from.x, t2.from.z, t2.beyond.x, t2.beyond.z, t2.from.y + 0.5);
        step(0.2, dt);
        if (shutTo(p, dt)) {
          const at = p.sw.at;
          want(useArt('stormstep'), `a Storm Step at ${p.name} was not cast (${refused.join('; ')})`);
          step(1.6, dt);
          const onHisSide = (player.pos.x - t2.c.x) * t2.nx + (player.pos.z - t2.c.z) * t2.nz > 0;
          if (!onHisSide) through += 1;
          want(onHisSide && player.mode === 'normal', `a Storm Step through ${p.name} from (${f2(t2.from.x)}, ${f2(t2.from.z)}) at ${fps} frames a second, as it closed back past ${f2(at)} open, set him down beyond it at (${f2(player.pos.x)}, ${f2(player.pos.y)}, ${f2(player.pos.z)}), mode ${player.mode}`);
          stepped += 1;
        }
        home(p, s, dt);
      }
      // a man who walks through it as it closes
      for (const late of [0, 0.3, 0.6]) {
        const w = sideOf(p, sgn, 3);
        put(w.from.x, w.from.z, w.c.x, w.c.z, w.from.y + 0.5);
        step(0.2);
        want(p.sp.act(player) === true, `${p.name}: E would not open it`);
        step(2.4);
        want(p.sp.act(player) === true && p.sw.state === 'closing', `${p.name}: E would not shut it with him 3 off (${p.sw.state})`);
        step(late);
        let arrived = false;
        let inBox = 0;
        let shutOnHim = false;
        const to = w.at(-2.5);
        player.walkRoute([w.at(2), to], () => (arrived = true));
        for (let t = 0; t < 8 && !arrived; t += 1 / 30) {
          const was = p.sw.state;
          step(1 / 30);
          const nx = Math.max(p.box.minX, Math.min(player.pos.x, p.box.maxX));
          const nz = Math.max(p.box.minZ, Math.min(player.pos.z, p.box.maxZ));
          if (p.sw.solid() && Math.hypot(player.pos.x - nx, player.pos.z - nz) < 0.33) inBox++;
          if (p.sw.state === 'shut' && was === 'closing' && p.sw.inTheWay(player)) shutOnHim = true;
        }
        player.walkRoute([], () => {});
        walks += 1;
        if (arrived && !inBox && !shutOnHim) walked += 1;
        want(arrived && !inBox && !shutOnHim, `a man walking through ${p.name} from (${f2(w.from.x)}, ${f2(w.from.z)}), ${late} s into its close: ${arrived ? 'through' : 'NOT through in 8 s'}${inBox ? `, in its standing box ${inBox} frames` : ''}${shutOnHim ? ', SHUT ON HIM' : ''} (it is ${p.sw.state}, ${f2(p.sw.at)} open)`);
        home(p, w, 1 / 30);
      }
    }
  }
  fixed.push(...aside);
  delete st.training;
  console.log(`doors and gates closing: ${loosed} Crossbows and ${stepped} Storm Steps through ${parts.map((p) => p.name).join(', ')} as each came back past half open, at 60 and 20 frames a second, ${through ? `went through ${through} times` : 'struck nothing beyond it and set him down on his own side'}; ${walked} of ${walks} men walking through 0, 0.3 and 0.6 s into a close got through, never in its standing box nor shut on`);
}

// ---------- the wolves: three watch fires ----------
const before = (id, back) => ROAD.at(CONFIG.arc[id].at - back); // a spot on the road, short of a site
st.rank = 'Lord';
st.stats.wis = { level: 1, xp: 0 };
train(['lunge', 'whirl']);
st.arc = { wolves: { taken: 'x' } };
let a = before('wolves', 30);
put(a.x, a.z, a.x + a.dx, a.z + a.dz);
step(0.5);
want(arc.state().spawned.wolves && foes.alive('wolves').length === 5, `the pack is ${foes.alive('wolves').length} (5 wanted) as he comes near`);
want(arc.fires.length === 3, `${arc.fires.length} watch fires (3 wanted)`);
arc.act(arc.fires[0]); // a man of little Wisdom: E at a fire only says why not
step(1.2);
want(!arc.state().lit.some(Boolean) && heard(/Wisdom/), 'a watch fire was not refused to a man of little Wisdom');
// The saddle is a way out of a fight, not a rest in the middle of it. Among the pack, with wolves
// hurt, he mounts: they let him be (as ever), go back to their own ground, and are whole again.
{
  const site = arc.sites.wolves;
  put(site.x + 2, site.z, site.x, site.z);
  const after = () => foes.alive('wolves').filter((f) => f.mark === 'player').length;
  for (let t = 0; t < 8 && after() < 3; t += 1 / 30) {
    player.hp = player.maxHp;
    step(1 / 30);
  }
  const were = after();
  for (const f of foes.alive('wolves')) f.hp = Math.min(f.hp, 3);
  player.riding = { rider: player }; // (in the saddle: player.mount's own mark. His body is the horse's to move — not stepped here)
  for (let t = 0; t < 16; t += 1 / 30) {
    foes.update(1 / 30);
    arc.update(1 / 30);
  }
  const pack = foes.alive('wolves');
  want(were >= 3 && pack.length === 5 && pack.every((f) => !f.mark && f.hp === f.max), `he mounted among the pack (${were} after him): now ${pack.map((f) => `${f.state} ${f.hp}/${f.max}${f.mark ? ' after him' : ''}`).join(', ')}`);
  player.riding = null;
  player.hp = player.maxHp;
  a = before('wolves', 30);
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
  console.log(`the saddle: ${were} wolves were after him; mounted, they let him be, went home and are whole again`);
}
// A blow is not forgotten in a breath (CONFIG.arc.grudge). Struck from beyond their sight, the pack
// comes for the man who struck one of them; while his blows keep landing no leash turns them home;
// left alone out there, they go back and are whole again. A man who only runs is given up at the
// leash, as ever. (Else anything could be shot dead from where it cannot see, or from past its line.)
{
  const site = arc.sites.wolves;
  const pack = () => foes.alive('wolves');
  const after = () => pack().filter((f) => f.mark === 'player').length;
  const fromHome = (f) => Math.hypot(f.x - f.home.x, f.z - f.home.z);
  const LEASH = CONFIG.arc.leash;
  const out = before('wolves', 70); // far back down the road: the way he stands off, and the way he runs
  const span = Math.hypot(out.x - site.x, out.z - site.z);
  const at = (d) => ({ x: site.x + ((out.x - site.x) / span) * d, z: site.z + ((out.z - site.z) / span) * d }); // d paces from their ground
  const stand = (d) => put(at(d).x, at(d).z, site.x, site.z);
  // (the pack whole and at ease on its own ground, and he that far from it)
  const whole = (d) => {
    arc.reset();
    player.hp = player.maxHp;
    stand(d);
    step(0.5);
  };
  // a step of the world with him kept on his feet: → the bites that landed in it
  let bites = 0;
  const live = (seconds, each = null) => {
    for (let t = 0; t < seconds; t += 1 / 30) {
      each?.(t);
      step(1 / 30);
      if (player.hp < player.maxHp) bites += 1;
      player.hp = player.maxHp;
    }
  };
  const bolt = (i) => pack()[i % pack().length].target.hit(1, player.pos.x, player.pos.z, {}); // (as a quarrel lands: one point of a wolf's eight)

  // one bolt, from well beyond the sight of the keenest of them
  const sight = Math.max(CONFIG.foes.wolf.notice, CONFIG.foes.alpha.notice) * 1.7;
  whole(sight + 8);
  live(1);
  const unseen = after() === 0 && pack().every((f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z) > sight);
  bolt(0);
  live(0.2);
  const came = after();
  bites = 0;
  live(9);
  want(unseen && came === 5 && bites > 0, `a wolf struck from ${(sight + 8).toFixed(0)} paces, beyond their sight (${unseen}): ${came} of 5 came for him, ${bites} bites in nine seconds`);
  const bitten = bites;

  // from beyond their leash, a blow every two seconds: they come out past it to him
  whole(LEASH + 9);
  bites = 0;
  let farthest = 0;
  let shots = 0;
  live(13, (t) => {
    if (t >= shots * 2) bolt(shots++);
    farthest = Math.max(farthest, ...pack().map(fromHome));
  });
  want(bites > 0 && farthest > LEASH + 5, `struck from ${LEASH + 9} paces off their ground (the leash is ${LEASH}): they came ${farthest.toFixed(1)} from it, ${bites} bites`);
  // ...and left alone out there they go home, and are whole again
  live(CONFIG.arc.grudge + 22);
  want(pack().length === 5 && pack().every((f) => !f.mark && f.hp === f.max && fromHome(f) < f.home.r + 1.5), `left alone ${CONFIG.arc.grudge + 22} s beyond their leash: ${pack().map((f) => `${f.state} ${f.hp}/${f.max} at ${fromHome(f).toFixed(0)}${f.mark ? ' after him' : ''}`).join(', ')}`);

  // a man who strikes no blow and runs: they follow to the leash and no farther
  whole(3);
  live(8, () => after() >= 3 && null);
  const chased = after();
  farthest = 0;
  live(13, (t) => {
    const p = at(Math.min(64, 3 + t * 5.2)); // (a wolf runs at 6.2: they are on his heels all the way)
    player.pos.x = p.x;
    player.pos.z = p.z;
    farthest = Math.max(farthest, ...pack().map(fromHome));
  });
  live(12);
  want(chased >= 3 && farthest > LEASH - 6 && farthest < LEASH + 2.5 && pack().every((f) => !f.mark && f.hp === f.max && fromHome(f) < f.home.r + 1.5), `a man who only ran (${chased} after him): they went ${farthest.toFixed(1)} from their ground (the leash is ${LEASH}); now ${pack().map((f) => `${f.state} at ${fromHome(f).toFixed(0)}${f.mark ? ' after him' : ''}`).join(', ')}`);
  // ...and fright drives the blow from their minds (the Commanding Shout): a pack struck and then
  // frightened runs, and those that run far enough have lost him — the respite the Shout always gave
  whole(3);
  live(8, () => after() >= 3 && null);
  bolt(0);
  live(0.2);
  const roused = pack().filter((f) => f.roused > 0).length;
  for (const f of pack()) f.target.hit(0, player.pos.x, player.pos.z, { fear: 4.5 });
  const calmed = pack().filter((f) => f.fear > 0 && f.roused === 0).length;
  let lost = 0;
  live(6, () => (lost = Math.max(lost, 5 - after())));
  want(roused === 5 && calmed >= 4 && lost >= 3, `a pack struck (${roused} roused) and then frightened: ${calmed} forgot the blow, ${lost} of 5 lost him as they ran`);
  console.log(`a blow remembered: one bolt from ${(sight + 8).toFixed(0)} paces brought all ${came} (${bitten} bites); struck from past the leash they came ${LEASH + 9} paces out; left alone, home and whole; a man who only ran was let go at ${farthest.toFixed(1)}; frightened, ${lost} of 5 lost him`);

  // One of the pack that sees him brings the rest (CONFIG.arc.rally): a wolf at the far edge of their
  // ground, out of its own sight of him, comes all the same — and fright drives the call from its mind.
  const fromHim = (f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z);
  for (const fright of [false, true]) {
    whole(sight + 8);
    const far = pack().find((f) => f.kind === 'wolf');
    far.x = at(-20).x; // (sent to the far edge of their ground: 28 paces from where he is about to stand)
    far.z = at(-20).z;
    stand(8);
    live(0.1);
    const called = far.mark === 'player' && fromHim(far) > far.C.notice * 1.7;
    const was = fromHim(far);
    if (fright) for (const f of pack()) f.target.hit(0, player.pos.x, player.pos.z, { fear: 4.5 });
    live(fright ? 0.5 : CONFIG.arc.rally);
    if (!fright) want(called && far.mark === 'player' && fromHim(far) < 4, `a wolf ${was.toFixed(0)} paces off (it sees ${far.C.notice}) when the pack saw him: told ${called}, ${far.state}, now ${fromHim(far).toFixed(1)} from him${far.mark ? ', after him' : ''}`);
    else want(called && far.mark === null, `a wolf called to the fight from ${was.toFixed(0)} paces off, and frightened: ${far.state}${far.mark ? ', still after him' : ''}`);
  }
  console.log(`the pack's call: a wolf out of its own sight of him comes when the rest see him (${CONFIG.arc.rally} s), and forgets it in a fright`);

  // Fought all the way down the road, the pack follows him no farther than CONFIG.arc.reach from its
  // ground, however fresh his blows: there it gives him up and goes home, whole — it is not to be held at
  // that line and struck from beyond it (nothing of what he deals there sticks), nor led on in among
  // the Foregate's houses. Past the dismiss line it is gone, from well out of his fight. (He backs off down
  // the road at a walk, a blow every two seconds, and on to the dismiss line and past it.)
  {
    const road = before('wolves', 100);
    const length = Math.hypot(road.x - site.x, road.z - site.z);
    const toward = (d) => ({ x: site.x + ((road.x - site.x) / length) * d, z: site.z + ((road.z - site.z) / length) * d });
    const beyond = CONFIG.arc.dismiss + 8;
    const REACH = CONFIG.arc.reach;
    whole(20);
    let shots = 0;
    let farthest = 0;
    let gaveUp = 0; // the most of them at once going home whole while his blows still fell
    let dealt = 0;
    let killed = 0;
    let nearest = Infinity; // the nearest of them, at the last look before the band was gone
    let gone = false;
    live((beyond - 20) / 4.2 + 10, (t) => {
      if (t >= shots * 2 && pack().length) {
        dealt += 1;
        bolt(shots++);
      }
      const p = toward(Math.min(beyond, 20 + t * 4.2));
      player.pos.x = p.x;
      player.pos.z = p.z;
      if (!arc.state().spawned.wolves) {
        gone = true;
        return;
      }
      killed = Math.max(killed, 5 - pack().length);
      farthest = Math.max(farthest, ...pack().map(fromHome));
      nearest = Math.min(...pack().map(fromHim));
      gaveUp = Math.max(gaveUp, pack().filter((f) => f.state === 'home' && f.hp === f.max && fromHome(f) > REACH - 1).length);
    });
    want(farthest > LEASH + 5 && farthest < REACH + 1.5 && gaveUp >= 3 && killed === 0, `led down the road, fighting: they came ${farthest.toFixed(1)} from their ground (leash ${LEASH}, reach ${REACH}); ${gaveUp} at once gave him up there whole; ${killed} killed by ${dealt} blows`);
    want(gone && nearest > CONFIG.arc.dismiss - REACH - 2, `past the dismiss line the pack ${gone ? 'was gone' : 'was never gone'}, the nearest of it ${nearest.toFixed(1)} paces from him`);
    console.log(`the reach: led out fighting, the pack came ${farthest.toFixed(1)} from its ground (no farther than ${REACH}) and gave him up there whole; past the dismiss line it was gone, ${nearest.toFixed(1)} paces off`);
  }

  // A man who has fallen finishes nothing: the last of the pack, burning, dies in the breath before he
  // wakes (main.js runs the world on behind the fade) — no wolf is down for him and nothing is paid, and
  // he wakes (arc.reset(), as ascent.fell() has it) to the pack whole in the wood.
  {
    whole(6);
    live(1);
    const coins = st.coins;
    const last = pack()[0];
    for (const f of pack().slice(1)) f.target.hit(1e3, player.pos.x, player.pos.z, {});
    last.target.hit(0, player.pos.x, player.pos.z, { burn: { dps: 60, t: 3 } });
    player.takeDamage(1e6, last.x, last.z);
    step(1.1);
    const down = player.hp <= 0 && last.hp <= 0 && pack().length === 0;
    arc.reset();
    player.hp = player.maxHp;
    whole(sight + 8);
    want(down && S.taskState('wolves') === 'taken' && !st.arc.wolves.how && st.coins === coins && pack().length === 5, `the last wolf burned to death while he lay fallen (${down}): the work ${S.taskState('wolves')} ${JSON.stringify(st.arc.wolves)}, ${st.coins - coins} coins; on his waking the pack is ${pack().length}`);
    console.log('a fallen man: the last of the pack dying of his burn as he lay there finished nothing; he woke to the pack whole');

    // ...nor the bandits' chief, burning to death as he lay there: no rout and nothing paid, and the camp is
    // whole when he wakes. Nor the boar, its rush carrying it on over the covered pit after it gored him:
    // it goes in, but not for him, and nothing is paid. (Each piece of work put in hand on a copy of the save.)
    {
      const kept = JSON.stringify(st);
      const purse = st.coins;
      st.stats.wis = { level: Math.max(CONFIG.arc.boar.wits, CONFIG.arc.bandits.wits), xp: 0 };
      // the chief, at his fire with his men about him
      st.arc = { ...JSON.parse(kept).arc, bandits: { taken: 'x' } };
      arc.reset();
      player.hp = player.maxHp;
      const camp = arc.sites.bandits;
      put(camp.x - 9, camp.z, camp.x, camp.z);
      step(0.2);
      const band = () => foes.alive('bandits');
      const chief = band().find((f) => f.kind === 'chief');
      said.length = 0;
      chief?.target.hit(0, player.pos.x, player.pos.z, { burn: { dps: 2 * chief.hp + 10, t: 1 } }); // (a burn that kills at its first touch)
      player.takeDamage(1e6, camp.x, camp.z);
      step(1.1);
      const burned = !!chief && player.hp <= 0 && chief.hp <= 0 && band().length === CONFIG.arc.bandits.band;
      const routed = heard(/heart goes out of the rest/) || band().some((f) => f.fear > 0);
      const held = S.taskState('bandits');
      arc.reset();
      player.hp = player.maxHp;
      put(camp.x - 9, camp.z, camp.x, camp.z);
      step(0.5);
      const camped = band().length;
      const ok = [
        want(burned && !routed && held === 'taken' && st.coins === purse && camped === CONFIG.arc.bandits.band + 1 && band().every((f) => f.hp === f.max), `their chief burned to death while he lay fallen (${burned}): the rest ${routed ? 'routed' : 'stood'}, the work ${held}, ${st.coins - purse} coins; on his waking the camp is ${camped} men`),
      ];
      // the boar: the pit covered while it is held fast (as by a snare: it is not to come over the brush while
      // he stands there), then it gores him and runs on over the brush
      st.arc = { ...JSON.parse(kept).arc, boar: { taken: 'x' } };
      arc.reset();
      player.hp = player.maxHp;
      const pit = arc.pit;
      put(pit.x + 1.5, pit.z, pit.x, pit.z);
      step(0.2);
      const boar = foes.alive('boar')[0];
      if (boar) boar.root = 3;
      arc.act(pit);
      step(1.2);
      const covered = pit.armed;
      said.length = 0;
      if (boar) {
        boar.root = 0;
        player.takeDamage(1e6, boar.x, boar.z);
        boar.x = pit.x + 0.8; // (its rush, on over the brush)
        boar.z = pit.z;
      }
      step(0.5);
      const fell = !!boar && covered && player.hp <= 0 && boar.hp <= 0 && !pit.armed;
      const won = heard(/brush gives way/);
      const taken = S.taskState('boar');
      arc.reset();
      player.hp = player.maxHp;
      put(pit.x + 1.5, pit.z, pit.x, pit.z);
      step(0.5);
      const again = foes.alive('boar');
      ok.push(want(fell && !won && taken === 'taken' && st.coins === purse && again.length === 1 && again[0].hp === again[0].max, `the boar went over the covered pit while he lay fallen (${fell}): ${won ? 'it was his win' : 'no win'}, the work ${taken}, ${st.coins - purse} coins; on his waking ${again.length} boar${again.length ? ` (${again[0].hp}/${again[0].max})` : ''}`));
      arc.reset();
      for (const k of Object.keys(st)) delete st[k];
      Object.assign(st, JSON.parse(kept));
      if (ok.every(Boolean)) console.log('  …nor their chief burning to death, nor the boar going over the covered pit, as he lay there: no rout, no win, nothing paid; he woke to the camp and the boar whole');
    }
  }

  // Turned for home with him standing square in its way, a wolf steps round him, half aside, and goes on:
  // it does not press at his back for as long as he stands there. (Open ground: he stands still 22 paces out
  // from their ground, and a hurt wolf is turned for home 8 paces beyond him, on the very line through him.)
  {
    const way = (d) => site.at(d, -d / 3); // (a line out from their ground with nothing on it)
    arc.reset();
    player.hp = player.maxHp;
    put(way(22).x, way(22).z, site.x, site.z);
    step(0.5);
    const wolf = pack().find((f) => f.kind === 'wolf');
    let nearest = Infinity;
    let past = null;
    let back = null;
    const touch = (wolf?.body.radius ?? 0) + 0.3; // (as near as a foe is let come to him)
    if (wolf) {
      Object.assign(wolf, { x: way(30).x, z: way(30).z, state: 'home', mark: null, roused: 0, rally: 0, hp: 3 });
      const mine = Math.hypot(player.pos.x - wolf.home.x, player.pos.z - wolf.home.z);
      for (let t = 0; t < 12 && back === null; t += 1 / 30) {
        step(1 / 30);
        nearest = Math.min(nearest, fromHim(wolf));
        if (past === null && fromHome(wolf) < mine - 1) past = t;
        if (wolf.state === 'ease' && wolf.hp === wolf.max && fromHome(wolf) < wolf.home.r + 1.5) back = t;
      }
    }
    const what = wolf ? `a wolf turned for home with him standing in its way: past him ${past === null ? 'never' : `after ${past.toFixed(1)} s`} (3.5 at most), as near as ${nearest.toFixed(2)} (${touch.toFixed(2)} is pressing at him), home and whole ${back === null ? 'never' : `after ${back.toFixed(1)} s`}` : 'no wolf of the pack to turn for home';
    if (want(!!wolf && past !== null && past < 3.5 && nearest > touch + 0.15 && back !== null && back < 10, what)) {
      console.log(`in its way home: a wolf turned for home stepped round him in ${past.toFixed(1)} s (never nearer than ${nearest.toFixed(2)}) and was home and whole in ${back.toFixed(1)} s`);
    }
  }

  // …and between two trunks, where a step aside took it only just clear of him and then turned it back
  // at him — against a trunk, for good (the "left alone" check above failed about one run in thirty on it).
  // He stands where a fight there left him, and a wolf is turned for home where it was left, at his back.
  {
    const spots = [
      { me: [4.99, 112.79], wolf: [4.96, 112.07] }, // (it at his back, a trunk at its shoulder)
      { me: [4.06, 114.31], wolf: [3.9, 113.5] },
      { me: [4.09, 113.37], wolf: [3.0, 112.99] }, // (it beside him, only just in his way: a step aside would take it only just clear)
    ];
    const homes = [];
    for (const { me, wolf: at } of spots) {
      arc.reset();
      player.hp = player.maxHp;
      put(me[0], me[1], site.x, site.z);
      step(0.5);
      const trunks = world.colliders.filter((c) => c.r !== undefined && Math.hypot(c.x - me[0], c.z - me[1]) < 3).length;
      const wolf = pack().find((f) => f.kind === 'wolf');
      if (!want(trunks >= 2 && !!wolf, `between two trunks: ${trunks} trunks by him at (${me}), and ${wolf ? 'a' : 'no'} wolf: the check's own footing is gone`)) continue;
      Object.assign(wolf, { x: at[0], z: at[1], state: 'home', mark: null, roused: 0, rally: 0, hp: 3 });
      let back = null;
      for (let t = 0; t < 20 && back === null; t += 1 / 30) {
        step(1 / 30);
        if (wolf.state === 'ease' && wolf.hp === wolf.max && fromHome(wolf) < wolf.home.r + 1.5) back = t;
      }
      if (want(back !== null, `between two trunks: a wolf turned for home in his way (he at ${me}) is ${fromHome(wolf).toFixed(1)} from home after 20 s (${wolf.state} ${wolf.hp}/${wolf.max}, at ${wolf.x.toFixed(2)}, ${wolf.z.toFixed(2)})`)) homes.push(back.toFixed(1));
    }
    if (homes.length === spots.length) console.log(`  …and between two trunks, a wolf at his back or his side got past him and home, whole, in ${homes.join(', ')} s`);
  }

  // Lost out past its leash — his blow forgotten, he out of its sight — a foe goes home as from a chase given
  // up, and is whole there. (It used to amble back as it was, and stay hurt for good.)
  {
    const way = (d) => site.at(d, -d / 3);
    arc.reset();
    player.hp = player.maxHp;
    put(way(22).x, way(22).z, site.x, site.z);
    step(0.5);
    const wolf = pack().find((f) => f.kind === 'wolf');
    let back = null;
    if (wolf) {
      Object.assign(wolf, { x: way(LEASH + 6).x, z: way(LEASH + 6).z, state: 'chase', mark: 'player', roused: 0, rally: 0, hp: 3 });
      const away = site.at(-22, 0); // (far off, out of its sight and off its way home)
      put(away.x, away.z, site.x, site.z);
      for (let t = 0; t < 20 && back === null; t += 1 / 30) {
        step(1 / 30);
        if (wolf.state === 'ease' && wolf.hp === wolf.max && fromHome(wolf) < wolf.home.r + 1.5) back = t;
      }
    }
    if (want(back !== null, `a wolf that lost him ${LEASH + 6} paces out is not home and whole after 20 s (${wolf ? `${wolf.state} ${wolf.hp}/${wolf.max}, ${fromHome(wolf).toFixed(1)} from home` : 'no wolf'})`)) {
      console.log(`lost out past its leash: a wolf that lost him ${LEASH + 6} paces out went home, whole, in ${back.toFixed(1)} s`);
    }
  }

  // A blow is remembered by the one struck and by its own band, not by every foe about: two wolves of
  // another band at the pack's ground, out of his sight, are not set on him by it.
  {
    whole(sight + 8);
    const strays = [0, 1].map((i) => foes.spawn('wolf', site.x + 1.5 - 3 * i, site.z, { band: 'strays', seed: 90 + i, home: { x: site.x, z: site.z, r: 3 } }));
    live(0.5);
    if (pack().length) bolt(0);
    live(0.2);
    const roused = pack().filter((f) => f.roused > 0).length;
    const set = strays.filter((f) => f.roused > 0 || f.mark).length;
    for (const f of strays) foes.remove(f);
    if (want(roused === 5 && set === 0, `one of the pack struck: ${roused} of 5 of it roused, and ${set} of 2 wolves of another band set on him by it`)) {
      console.log('a blow remembered by its own band: all 5 of the pack roused, and neither of 2 wolves of another band');
    }
  }

  // One turned for home from far out, beyond the ground whose solid things it keeps by it (CONFIG.arc.leash
  // + 22 paces about its home: run there in a fright, or carried by a rush; no grudge leads one past the
  // reach now), is held out of every solid thing in the world on its way, not walked through it: here a post
  // stood up 62 paces out, on the line he stands off along, square in its way.
  {
    arc.reset();
    player.hp = player.maxHp;
    const by = site.at(22, -22 / 3); // (he stands off its way, where none of them sees him)
    put(by.x, by.z, site.x, site.z);
    step(0.5);
    const post = { x: at(62).x, z: at(62).z, r: 0.8 };
    world.colliders.push(post);
    const wolf = pack().find((f) => f.kind === 'wolf');
    const [ux, uz] = [(out.x - site.x) / span, (out.z - site.z) / span];
    if (wolf) Object.assign(wolf, { x: at(65.5).x - uz * 0.3, z: at(65.5).z + ux * 0.3, state: 'home', mark: null, roused: 0, rally: 0, hp: 3 }); // (a little off the post's middle)
    const beyond = Math.hypot(post.x - site.x, post.z - site.z) > CONFIG.arc.leash + 22; // (were it a tree, it would not be among them)
    let deepest = 0; // how far its body went into the post
    let past = null;
    let back = null;
    for (let t = 0; wolf && t < 25 && back === null; t += 1 / 30) {
      step(1 / 30);
      deepest = Math.max(deepest, post.r + wolf.body.radius - Math.hypot(wolf.x - post.x, wolf.z - post.z));
      if (past === null && fromHome(wolf) < 62 - post.r - 1) past = t;
      if (wolf.state === 'ease' && wolf.hp === wolf.max && fromHome(wolf) < wolf.home.r + 1.5) back = t;
    }
    world.colliders.splice(world.colliders.indexOf(post), 1);
    const what = wolf ? `a wolf turned for home from 65 paces out (it keeps by it what stands within ${CONFIG.arc.leash + 22} of its home: the post ${beyond ? 'beyond that' : 'within it'}): it went ${deepest.toFixed(2)} into the post in its way, was past it ${past === null ? 'never' : `after ${past.toFixed(1)} s`}, home and whole ${back === null ? 'never' : `after ${back.toFixed(1)} s`}` : 'no wolf of the pack to turn for home';
    if (want(!!wolf && beyond && deepest < 0.05 && past !== null && back !== null, what)) {
      console.log(`far out: a wolf turned for home from 65 paces went round a post in its way, not through it (past it in ${past.toFixed(1)} s, home and whole in ${back.toFixed(1)} s)`);
    }
  }

  arc.reset();
  player.hp = player.maxHp;
  a = before('wolves', 30);
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
}
said.length = 0;
st.stats.wis = { level: CONFIG.arc.wolves.wits, xp: 0 };
let coins = st.coins;
xpAt = xp();
for (const f of arc.fires) {
  put(f.x + 1.2, f.z, f.x, f.z);
  step(0.3);
  if (f === arc.fires[2]) {
    // the third fire, by a man who falls as he stoops to it: it does not light itself for him after
    arc.act(f);
    step(0.3);
    player.takeDamage(1e6, f.x, f.z);
    step(1.5);
    want(player.hp <= 0 && !arc.state().lit[2] && S.taskState('wolves') === 'taken' && st.coins === coins, `a fire lit (and the bounty paid) for a man who had fallen: lit ${arc.state().lit}, ${S.taskState('wolves')}, ${st.coins - coins} coins`);
    arc.reset(); // (as his waking at home does)
    player.hp = player.maxHp;
    put(f.x + 1.2, f.z, f.x, f.z);
    step(0.5);
    // and one begun here is not finished from somewhere else
    arc.act(f);
    step(0.2);
    put(f.x + 30, f.z, f.x, f.z);
    step(1.5);
    want(!arc.state().lit[2] && S.taskState('wolves') === 'taken', 'a fire lit itself with him thirty paces off');
    put(f.x + 1.2, f.z, f.x, f.z);
    step(0.3);
  }
  arc.act(f);
  step(1.3);
}
step(6);
want(S.taskState('wolves') === 'done' && st.arc.wolves.how === 'wits', `the wolves after three fires: ${S.taskState('wolves')} ${JSON.stringify(st.arc.wolves)}`);
want(st.coins - coins === CONFIG.arc.wolves.pay, `the wolves paid ${st.coins - coins} (${CONFIG.arc.wolves.pay} wanted)`);
noXp('the wolves');
want(foes.alive('wolves').length === 0, 'wolves still abroad after the fires');
console.log(`the wolves: driven off with three fires, +${st.coins - coins} coins`);

// ---------- the boar: its charge, and the pit ----------
st.arc.boar = { taken: 'x' };
a = before('boar', 30);
put(a.x, a.z, a.x + a.dx, a.z + a.dz);
step(0.5);
// The Great Arbalest carries farther than the boar sees. One quarrel from twenty-six paces: it is
// not shot again and again where it stands — it comes for him, and charges.
{
  const b = foes.alive('boar')[0];
  const mine = st.training;
  const int = st.stats.int;
  st.stats.int = { level: 18, xp: 0 };
  train(allOf('artificer')); // (the Great Arbalest on its key, the sixth)
  if (want(!!b, 'no boar to shoot at')) {
    const d = Math.hypot(a.x - b.x, a.z - b.z) || 1;
    put(b.x + ((a.x - b.x) / d) * 26, b.z + ((a.z - b.z) / d) * 26, b.x, b.z);
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    step(0.2);
    const cast = useArt('arbalest');
    const seen = new Set();
    let nearest = 26;
    let gored = 0;
    for (let i = 0; i < 30 * 14; i++) {
      step(1 / 30);
      seen.add(b.state);
      nearest = Math.min(nearest, Math.hypot(b.x - player.pos.x, b.z - player.pos.z));
      if (player.hp < player.maxHp) gored += 1;
      player.hp = player.maxHp;
    }
    const hit = struck.filter((s) => s[0] === 'arbalest' && s[1] === 'boar').length;
    want(cast && hit === 1 && seen.has('charge') && nearest < 3 && gored > 0, `the boar shot from 26 paces (cast ${cast}, ${hit} hit): it was ${[...seen].join(', ')}, came no nearer than ${nearest.toFixed(1)}, gored him ${gored} times`);
    console.log(`the boar, shot from 26 paces with the Great Arbalest: it came for him (${[...seen].join(' → ')})`);
  }
  st.training = mine;
  st.stats.int = int;
  arts.reset();
  arc.reset(); // (whole again for what follows)
  player.hp = player.maxHp;
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
}
// Led off its ground and fought all the way, the boar comes no farther than CONFIG.arc.reach from it (save
// where a rush begun inside that line carries it), gives him up there and goes home, whole: what he deals
// out there does not stick. (He backs off at a walk on a line clear of everything, a blow every two seconds.)
{
  const site = arc.sites.boar;
  const REACH = CONFIG.arc.reach;
  const line = (d) => site.at(d, -d / 4); // (on east toward Martia, off the road: open ground to 77 paces out)
  const fromHome = (f) => Math.hypot(f.x - f.home.x, f.z - f.home.z);
  arc.reset();
  player.hp = player.maxHp;
  put(line(12).x, line(12).z, site.x, site.z);
  step(0.5);
  const b = foes.alive('boar')[0];
  let shots = 0;
  let farthest = 0;
  let gaveUp = false; // it gave him up out there, whole, while his blows still fell
  let late = 0; // steps it spent winding up or striking past the reach
  for (let t = 0; b && t < (75 - 12) / 4.2 + 4; t += 1 / 30) {
    if (t >= shots * 2 && b.hp > 0) {
      shots += 1;
      b.target.hit(1, player.pos.x, player.pos.z, {});
    }
    const p = line(Math.min(75, 12 + t * 4.2));
    player.pos.x = p.x;
    player.pos.z = p.z;
    step(1 / 30);
    player.hp = player.maxHp;
    farthest = Math.max(farthest, fromHome(b));
    if ((b.state === 'windup' || b.state === 'strike') && fromHome(b) > REACH + 1.5) late += 1;
    gaveUp ||= b.state === 'home' && b.hp === b.max && fromHome(b) > REACH - 1;
  }
  let back = null;
  for (let t = 0; b && t < 25 && back === null; t += 1 / 30) {
    step(1 / 30);
    player.hp = player.maxHp;
    if (b.state === 'ease' && !b.mark && b.hp === b.max && fromHome(b) < b.home.r + 1.5) back = t;
  }
  const ok = [
    want(!!b && farthest > CONFIG.arc.leash + 5 && farthest < REACH + CONFIG.foes.boar.run + 1.5 && late === 0 && gaveUp, `led off its ground, fighting: the boar came ${farthest.toFixed(1)} from it (leash ${CONFIG.arc.leash}, reach ${REACH}, a rush ${CONFIG.foes.boar.run}), wound up or struck ${late} steps past the reach, ${gaveUp ? 'gave him up there whole' : 'never gave him up whole'} (${shots} blows)`),
    want(back !== null, `…and left alone, the boar was not home and whole within 25 s (${b?.state} ${b?.hp}/${b?.max} at ${b ? fromHome(b).toFixed(1) : '-'})`),
  ];
  if (ok.every(Boolean)) console.log(`the reach: the boar, led off fighting, came ${farthest.toFixed(1)} from its ground and gave him up there whole; home in ${back.toFixed(1)} s`);
  arc.reset();
  player.hp = player.maxHp;
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
}
const boar = foes.alive('boar')[0];
if (want(!!boar, 'no boar as he comes near')) {
  player.hp = player.maxHp;
  put(boar.x + 9, boar.z, boar.x, boar.z);
  const seen = new Set();
  let least = player.hp;
  for (let i = 0; i < 300; i++) {
    step(1 / 30);
    seen.add(boar.state);
    least = Math.min(least, player.hp);
  }
  want(seen.has('windup') && seen.has('charge'), `the boar never charged (it was ${[...seen].join(', ')})`);
  want(least < player.maxHp, 'a man stood before the boar ten seconds was not gored');
  // a man of little Wisdom is told why the pit is no use to him
  st.stats.wis = { level: 1, xp: 0 };
  said.length = 0;
  put(arc.pit.x + 1.5, arc.pit.z, arc.pit.x, arc.pit.z);
  step(0.2);
  arc.act(arc.pit);
  step(1.2);
  want(!arc.pit.armed && heard(/Wisdom/), 'the pit was not refused to a man of little Wisdom');
  st.stats.wis = { level: CONFIG.arc.boar.wits, xp: 0 };
  // The pit is covered only by a man still at it: not for one who falls as he stoops to it (he wakes to it
  // open), nor for one who walks thirty paces off before the brush is down.
  {
    said.length = 0;
    arc.act(arc.pit);
    step(0.3);
    player.takeDamage(1e6, arc.pit.x, arc.pit.z);
    step(1.0);
    arc.reset(); // (as his waking at home does)
    player.hp = player.maxHp;
    const fell = !arc.pit.armed && !heard(/pit is covered/);
    put(arc.pit.x + 1.5, arc.pit.z, arc.pit.x, arc.pit.z);
    step(0.3);
    arc.act(arc.pit);
    step(0.2);
    put(arc.pit.x + 30, arc.pit.z, arc.pit.x, arc.pit.z);
    step(1.0);
    const left = !arc.pit.armed && !heard(/pit is covered/);
    if (want(fell && left, `the pit was covered for a man who was not at it: ${fell ? '' : 'for one who fell as he stooped to it; '}${left ? '' : 'for one thirty paces off'}`)) {
      console.log('the pit: not covered for a man who fell as he stooped to it, nor for one who walked thirty paces off');
    }
    put(arc.pit.x + 1.5, arc.pit.z, arc.pit.x, arc.pit.z);
    step(0.3);
  }
  player.hp = player.maxHp;
  coins = st.coins;
  xpAt = xp();
  said.length = 0;
  arc.act(arc.pit);
  step(1.2);
  // (the boar may be over the brush and into the pit before this second is out: the word of its covering is what is asked)
  want(heard(/pit is covered/), 'the pit was not covered by a man wise enough');
  // he keeps the pit between himself and the boar until it charges across it
  for (let i = 0; i < 40 && S.taskState('boar') !== 'done'; i++) {
    const b = foes.alive('boar')[0];
    if (!b) break;
    const dx = arc.pit.x - b.x;
    const dz = arc.pit.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    put(arc.pit.x + (dx / d) * 2.2, arc.pit.z + (dz / d) * 2.2, b.x, b.z);
    step(1.5);
  }
  step(2);
  want(S.taskState('boar') === 'done' && st.arc.boar.how === 'wits', `the boar after the pit: ${S.taskState('boar')} ${JSON.stringify(st.arc.boar)}`);
  want(st.coins - coins === CONFIG.arc.boar.pay, `the boar paid ${st.coins - coins} (${CONFIG.arc.boar.pay} wanted)`);
  noXp('the boar');
  console.log(`the boar: charged (${[...seen].join(' → ')}), taken in the pit, +${st.coins - coins} coins`);
}

// ---------- the bandits, led toward Martia: they give him up at the reach ----------
// Fought all the way, the band comes no farther than CONFIG.arc.reach from its fire however fresh his blows,
// gives him up there and goes home, whole (what he deals out there does not stick), and the toll post is his
// to call at again. They are not led on in among the Foregate's houses. (The work put in hand on a copy of
// the save, before the militia is raised; he backs off at a walk on a line clear of everything, a blow every
// two seconds to each of them in turn.)
{
  const kept = JSON.stringify(st);
  st.arc = { ...st.arc, bandits: { taken: 'x' } };
  const camp = arc.sites.bandits;
  const band = () => foes.alive('bandits');
  const fromHome = (f) => Math.hypot(f.x - f.home.x, f.z - f.home.z);
  const line = (d) => camp.at(d, d / 4); // (on toward Martia, off the road: open ground to 77 paces out)
  const REACH = CONFIG.arc.reach;
  arc.reset();
  player.hp = player.maxHp;
  put(line(10).x, line(10).z, camp.x, camp.z);
  step(0.5);
  const men = band().length;
  let shots = 0;
  let farthest = 0;
  const gave = new Set(); // those that gave him up out there and went home whole, while his blows still fell
  let late = 0; // steps any of them spent winding up or striking past the reach
  let killed = 0;
  for (let t = 0; t < (75 - 10) / 4.2 + 4; t += 1 / 30) {
    if (t >= shots * 2 && band().length) band()[shots++ % band().length].target.hit(2, player.pos.x, player.pos.z, {});
    const p = line(Math.min(75, 10 + t * 4.2));
    player.pos.x = p.x;
    player.pos.z = p.z;
    step(1 / 30);
    player.hp = player.maxHp;
    killed = Math.max(killed, men - band().length);
    farthest = Math.max(farthest, ...band().map(fromHome));
    late += band().filter((f) => (f.state === 'windup' || f.state === 'strike') && fromHome(f) > REACH + 1.5).length;
    for (const f of band()) if (f.state === 'home' && f.hp === f.max && fromHome(f) > REACH - 1) gave.add(f);
  }
  let back = null;
  for (let t = 0; t < 25 && back === null; t += 1 / 30) {
    step(1 / 30);
    player.hp = player.maxHp;
    if (band().length === men && band().every((f) => f.state === 'ease' && !f.mark && f.hp === f.max && fromHome(f) < f.home.r + 1.5)) back = t;
  }
  // (he comes to the toll post, as the walk out along the road below does)
  const toll = arc.post;
  const off = Math.hypot(toll.x - camp.x, toll.z - camp.z);
  put(toll.x + ((toll.x - camp.x) / off) * 1.2, toll.z + ((toll.z - camp.z) / off) * 1.2, camp.x, camp.z);
  step(1.0);
  const chief = band().find((f) => f.kind === 'chief');
  const fire = chief ? Math.hypot(chief.x - camp.x, chief.z - camp.z) : Infinity;
  const ok = [
    want(men === CONFIG.arc.bandits.band + 1 && farthest > CONFIG.arc.leash + 5 && farthest < REACH + 1.5 && late === 0 && gave.size >= 4 && killed === 0, `led toward Martia, fighting: the bandits (${men}) came ${farthest.toFixed(1)} from their fire (leash ${CONFIG.arc.leash}, reach ${REACH}), wound up or struck ${late} steps past the reach, ${gave.size} gave him up there whole (4 at least), ${killed} killed by ${shots} blows`),
    want(back !== null && !toll.off && band().every((f) => !f.mark) && fire < 6, `…and left alone: home and whole ${back === null ? 'never' : `after ${back.toFixed(1)} s`}; at the toll post the parley ${toll.off ? 'was not' : 'was'} his to call, ${band().filter((f) => f.mark).length} of them after him, their chief ${fire.toFixed(1)} from his fire`),
  ];
  if (ok.every(Boolean)) console.log(`the reach: the bandits, led toward Martia fighting, came ${farthest.toFixed(1)} from their fire and ${gave.size} of ${men} gave him up there whole; home in ${back.toFixed(1)} s, and the parley his to call again`);
  arc.reset();
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

// ---------- the bandits: the militia, and the parley ----------
st.folk = Object.fromEntries(Array.from({ length: CONFIG.arc.militia.friends + 1 }, (_, i) => [`neighbor${i}`, { met: 'x' }]));
st.arc.bandits = { taken: 'x' };
want(S.canRaiseMilitia() && S.raiseMilitia() && S.militiaStrength() > 0, 'the militia would not muster for a Lord the village knows');
const post = arc.post;
const camp = arc.sites.bandits;
// (he stands at the post on the side away from the camp, turned to it)
const atPost = () => {
  const out = Math.hypot(post.x - camp.x, post.z - camp.z);
  put(post.x + ((post.x - camp.x) / out) * 1.2, post.z + ((post.z - camp.z) / out) * 1.2, camp.x, camp.z);
};
// The post is come to BEFORE the camp. He walks the middle of the east road out from the village,
// as the waymark leads him, and turns off to the post: none of them sees him, and the parley is his to call.
{
  const from = CONFIG.arc.bandits.at - 70;
  const a0 = ROAD.at(from);
  put(a0.x, a0.z, a0.x + a0.dx, a0.z + a0.dz);
  step(0.5);
  const way = [];
  for (let d = from + 4; ROAD.at(d).dx * (post.x - ROAD.at(d).x) + ROAD.at(d).dz * (post.z - ROAD.at(d).z) > 0; d += 4) way.push({ x: ROAD.at(d).x, z: ROAD.at(d).z });
  const out = Math.hypot(post.x - camp.x, post.z - camp.z);
  way.push({ x: post.x + ((post.x - camp.x) / out) * 1.2, z: post.z + ((post.z - camp.z) / out) * 1.2 });
  let there = false;
  let seen = null;
  let nearest = Infinity;
  player.walkRoute(way, () => (there = true));
  for (let t = 0; t < 60 && !there; t += 1 / 30) {
    step(1 / 30);
    nearest = Math.min(nearest, Math.hypot(player.pos.x - camp.x, player.pos.z - camp.z));
    seen ??= foes.alive('bandits').some((f) => f.mark) ? Math.hypot(player.pos.x - camp.x, player.pos.z - camp.z) : null;
  }
  player.route = null;
  step(1.0);
  want(there && foes.alive('bandits').length === 6, `he never walked to the post (${way.length} points; the camp is ${foes.alive('bandits').length} men)`);
  want(seen === null && !foes.alive('bandits').some((f) => f.mark), `walking the road to the toll post he was seen ${seen?.toFixed(1)} paces from the camp, before he reached it`);
  want(!post.off, 'he walked the road to the toll post and no parley was his to call there');
  want(nearest > CONFIG.foes.bandit.notice + 4, `the way to the post passes ${nearest.toFixed(1)} paces from their fire (they see ${CONFIG.foes.bandit.notice})`);
  console.log(`the toll post: walked to along the road unseen (never nearer their fire than ${nearest.toFixed(1)} paces), the parley his to call`);
}
atPost();
step(1.0);
want(foes.alive('bandits').length === 6, `the camp is ${foes.alive('bandits').length} men (6 wanted)`);
want(foes.alive('militia', 'ally').length === S.militiaStrength(), `${foes.alive('militia', 'ally').length} of the militia fell in (${S.militiaStrength()} wanted)`);
// A militiaman's blow is his own, not the man he came with: the bandit he strikes turns on HIM, and the band
// is not roused against the man at the post (out of their sight there: only a blow of his own does that) —
// nor by any of the blows the militia land as the two sides fight it out.
{
  const band = () => foes.alive('bandits');
  const m = foes.alive('militia', 'ally')[0];
  const man = band().find((f) => f.kind === 'bandit');
  const unseen = band().every((f) => !f.mark);
  if (m && man) foes.hit(man, m.C.damage, m.x, m.z, { knock: 2.5, by: m }); // (his blow, as it lands: foes.js strikeMark)
  const turned = man?.mark === 'player' ? 'him' : man?.mark === m ? 'the militiaman' : (man?.mark?.kind ?? 'no one');
  let roused = band().filter((f) => f.roused > 0).length;
  let blows = 0;
  const hp = new Map(band().map((f) => [f, f.hp]));
  for (let t = 0; t < 6; t += 1 / 30) {
    step(1 / 30);
    player.hp = player.maxHp;
    for (const f of band()) {
      if (f.hp < hp.get(f)) blows += 1;
      hp.set(f, f.hp);
    }
    roused = Math.max(roused, band().filter((f) => f.roused > 0).length);
  }
  const ok = [want(!!m && unseen && turned === 'the militiaman' && roused === 0, `a militiaman's blow on a bandit, him at the post unseen (${unseen}): it turned on ${turned}, and ${roused} of the band were roused against him (${blows} more blows of the militia landed)`)];
  // (the camp whole again, and the militia at his back, for what follows)
  arc.reset();
  player.hp = player.maxHp;
  atPost();
  step(1.0);
  ok.push(want(band().length === 6 && band().every((f) => !f.mark && f.hp === f.max) && foes.alive('militia', 'ally').length === S.militiaStrength(), `after the militia's fight the camp is ${band().length} men (${band().filter((f) => f.mark).length} after someone), ${foes.alive('militia', 'ally').length} of the militia at his back`));
  if (ok.every(Boolean)) console.log(`the militia's blows are their own: the bandit struck turned on the militiaman, none of the band was roused against him (${blows} more blows landed)`);
}
// a man of little Wisdom has no words that will move them
st.stats.wis = { level: 3, xp: 0 };
said.length = 0;
pick = (line, replies) => Math.max(0, replies.findIndex((r) => /make you/i.test(r)));
arc.act(post);
for (let i = 0; i < 400 && arc.state().parleying; i++) {
  step(1 / 30);
  await null;
}
await new Promise((resolve) => setTimeout(resolve, 20));
step(0.5);
want(heard(/Wisdom/) && S.taskState('bandits') !== 'done' && !foes.truced(), 'an unwise man’s parley did not end in a fight');
step(8);

// The truce. He walks away and comes back (they are whole again), and calls a parley only to turn
// the toll down: "Not today." The chief has stood by him for the whole of a slow talk; he is let
// go, and standing where he is he is not set upon — the truce ends when the chief is back at his fire.
const settle = () => new Promise((resolve) => setImmediate(resolve));
const steps = async (seconds, until = () => false) => {
  for (let t = 0; t < seconds && !until(); t += 1 / 30) {
    step(1 / 30);
    await settle();
  }
};
const away = async () => {
  player.hp = player.maxHp;
  put(0, 0, 1, 1);
  step(0.5);
  await settle();
};
const back = () => {
  atPost();
  step(1.0);
  return foes.alive('bandits').find((f) => f.kind === 'chief');
};
const off = (f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z);
await away();
want(foes.list.length === 0, `${foes.list.length} foes left abroad with him back in the village`);
let chief = back();
want(foes.alive('bandits').length === 6 && !!chief, 'the camp was not whole again when he came back');
said.length = 0;
holding = true;
pick = (line, replies) => replies.indexOf('Not today.');
arc.act(post);
await steps(20, () => gate);
want(!!gate && arc.state().parleying && foes.truced(), 'the chief never came out to the parley');
const cameTo = off(chief);
await steps(25); // a slow reader: the world runs on behind the speech box
want(off(chief) < cameTo + 0.6, `the chief wandered ${off(chief).toFixed(1)} paces off in the middle of his own parley (he came to ${cameTo.toFixed(1)})`);
holding = false;
gate?.resolve(); // (if no talk came, a check says so: the bench goes on)
gate = null;
await steps(1);
want(heard(/Then go back the way you came/) && foes.truced() && arc.state().walkingOn && !arc.state().parleying, `“Not today.”: truce ${foes.truced()}, ${JSON.stringify(arc.state())}`);
await steps(25); // he does not even go back: he stands at the post
want(player.hp === player.maxHp, `told to go back, he was struck where he stood (health ${player.hp} of ${player.maxHp})`);
want(!foes.truced() && !arc.state().walkingOn, 'the truce never ended after he was let go');
want(!heard(/Take him/) && foes.alive('bandits').every((f) => !f.mark), 'let go, he was set upon all the same');
want(Math.hypot(chief.x - camp.x, chief.z - camp.z) < 6, `the chief did not go back to his fire (${Math.hypot(chief.x - camp.x, chief.z - camp.z).toFixed(1)} from it)`);
console.log('the parley: the chief held for the talk, “Not today.” lets him go back unharmed');

// ...and he does as he is told and walks back the way he came, the militia at his back: the truce holds
// till none of them is in sight of the band — nobody falls on the chief as he goes back to his fire, and
// nothing is won or lost for it
{
  await away();
  chief = back();
  said.length = 0;
  coins = st.coins;
  const men = foes.alive('militia', 'ally');
  arc.act(post);
  await steps(20, () => arc.state().walkingOn);
  const told = arc.state().walkingOn && foes.truced();
  player.walkRoute([CONFIG.arc.bandits.at - 24, CONFIG.arc.bandits.at - 62].map((d) => ({ x: ROAD.at(d).x, z: ROAD.at(d).z })), () => {});
  let fought = null;
  await steps(40, () => {
    fought ??= [...foes.alive('bandits'), ...foes.alive('militia', 'ally')].find((f) => f.mark)?.kind ?? null;
    return false;
  });
  player.route = null;
  const home = Math.hypot(chief.x - camp.x, chief.z - camp.z);
  want(told && men.length === S.militiaStrength() && fought === null && !heard(/Take him/), `“Not today.”, and he walked back the way he came with ${men.length} of the militia: ${fought ? `a ${fought} fell on the other side` : 'no fight'}, said ${said.slice(-2).join(' / ')}`);
  want(S.taskState('bandits') === 'taken' && st.coins === coins && men.every((m) => m.hp === m.max) && chief.hp === chief.max && home < 6 && !foes.truced() && !arc.state().walkingOn, `…and after: the work ${S.taskState('bandits')}, ${st.coins - coins} coins, the militia ${men.map((m) => m.hp).join('/')}, the chief ${chief.hp}/${chief.max} ${home.toFixed(1)} from his fire, truce ${foes.truced()}`);
  console.log('  …and walking back with the militia at his back, nobody falls on anybody');
}

// ...but a man who was let go and follows the chief into his camp has outstayed it
await away();
chief = back();
said.length = 0;
arc.act(post);
await steps(20, () => arc.state().walkingOn);
want(arc.state().walkingOn, 'the second parley was not turned down');
put(camp.x + 5, camp.z, camp.x, camp.z);
await steps(14, () => !foes.truced());
want(heard(/You were told to go back/) && !foes.truced(), 'a man who stayed among them under a truce was never set upon');
console.log('  …and outstaying it ends it');

// A blow under the truce (a snare laid before, a springald still loosing) ends the talk at once —
await away();
st.stats.wis = { level: CONFIG.arc.bandits.wits, xp: 0 };
chief = back();
said.length = 0;
holding = true;
pick = () => 0; // (a wise man, saying everything that would have sent them off)
coins = st.coins;
leftTalks = 0;
arc.act(post);
await steps(20, () => gate);
foes.hit(foes.alive('bandits').find((f) => f.kind === 'bandit'), 1, player.pos.x, player.pos.z);
await steps(0.5);
want(leftTalks === 1 && !gate && !arc.state().parleying && !foes.truced() && heard(/Steel is drawn under a truce/), `a blow under the truce: the talk left ${leftTalks} times, ${JSON.stringify(arc.state())}`);
// — and a talk that could not be called off wins nothing by its last word
await away();
chief = back();
said.length = 0;
deaf = true;
arc.act(post);
await steps(20, () => gate);
foes.hit(foes.alive('bandits').find((f) => f.kind === 'bandit'), 1, player.pos.x, player.pos.z);
holding = false;
gate?.resolve(); // (if no talk came, a check says so: the bench goes on)
gate = null;
await steps(1);
deaf = false;
want(heard(/We are leaving/) && S.taskState('bandits') === 'taken' && st.coins === coins, `the word of a broken parley was honoured: ${S.taskState('bandits')}, ${st.coins - coins} coins`);
console.log('  …and a blow under the truce ends the talk, with nothing won by it');

// he walks away; they are whole when he comes back, and now he has the words
await away();
want(foes.list.length === 0, `${foes.list.length} foes left abroad with him back in the village`);
st.stats.wis = { level: CONFIG.arc.bandits.wits, xp: 0 };
atPost();
step(1.0);
want(foes.alive('bandits').length === 6, 'the camp was not whole again when he came back');
said.length = 0;
pick = () => 0;
coins = st.coins;
xpAt = xp();
arc.act(post);
for (let i = 0; i < 600 && S.taskState('bandits') !== 'done'; i++) {
  step(1 / 30);
  await null;
}
await new Promise((resolve) => setTimeout(resolve, 20));
step(7);
want(S.taskState('bandits') === 'done' && st.arc.bandits.how === 'wits', `the bandits after the parley: ${S.taskState('bandits')} ${JSON.stringify(st.arc.bandits)}`);
want(st.coins - coins === CONFIG.arc.bandits.pay, `the bandits paid ${st.coins - coins} (${CONFIG.arc.bandits.pay} wanted)`);
noXp('the bandits, talked off the road');
want(foes.alive('bandits').length === 0 && !foes.truced(), 'bandits (or their truce) left on the road after the parley');
console.log(`the bandits: talked off the road, +${st.coins - coins} coins`);

// An answer given stands. The talk is left (Esc) under the chief's LAST line each way: a threat is
// still a fight, a toll turned down still lets him go, and a word given still sends them off — paid
// once. (The work is put back in hand on a copy of the save.)
{
  const kept = JSON.stringify(st);
  const again = async (wis) => {
    arc.reset();
    await away();
    st.arc = { ...st.arc, bandits: { taken: '2026-06-01' } };
    st.stats.wis = { level: wis, xp: 0 };
    S.commit('arc');
    chief = back();
    said.length = 0;
    coins = st.coins;
    xpAt = xp();
    return foes.alive('bandits').length;
  };
  const talkOut = async () => {
    arc.act(post);
    for (let i = 0; i < 700 && (arc.state().parleying || leaveAt); i++) {
      step(1 / 30);
      await settle();
    }
    await steps(0.5);
  };
  // the threat
  let men = await again(3);
  pick = (line, replies) => Math.max(0, replies.findIndex((r) => /make you/i.test(r)));
  leaveAt = /keep your boots|buried better/;
  await talkOut();
  want(men === 6 && leaveAt === null && !foes.truced() && !arc.state().walkingOn && heard(/Take him/) && S.taskState('bandits') === 'taken', `a threat, the talk left under its answer: truce ${foes.truced()}, ${JSON.stringify(arc.state())}, said ${said.slice(-2).join(' / ')}`);
  // the toll turned down
  men = await again(3);
  pick = (line, replies) => replies.indexOf('Not today.');
  leaveAt = /Then go back the way you came/;
  await talkOut();
  want(men === 6 && leaveAt === null && foes.truced() && arc.state().walkingOn && player.hp === player.maxHp && !heard(/Take him/), `“Not today.”, the talk left under its answer: truce ${foes.truced()}, ${JSON.stringify(arc.state())}`);
  // the word given
  men = await again(CONFIG.arc.bandits.wits);
  pick = () => 0;
  leaveAt = /Then keep it/;
  await talkOut();
  await steps(7);
  want(men === 6 && leaveAt === null && S.taskState('bandits') === 'done' && st.arc.bandits.how === 'wits' && st.coins - coins === CONFIG.arc.bandits.pay, `his word given, the talk left under the chief's answer: the work ${S.taskState('bandits')} ${JSON.stringify(st.arc.bandits)}, ${st.coins - coins} coins`);
  noXp('the bandits, his word given as the talk was left');
  want(foes.alive('bandits').length === 0 && !foes.truced() && player.hp === player.maxHp, `…and ${foes.alive('bandits').length} of them still on the road, truce ${foes.truced()}, health ${player.hp}`);
  console.log('  …and an answer given stands, though the chief’s last line is not heard out (a threat, a toll turned down, his word)');
  arc.reset();
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

// ---------- the parley's other doors ----------
// Each tried afresh on a copy of the save: the work put back in hand without the militia (the parley alone),
// and the band whole again as he walks away and comes back. "The last word" is the last caption he is left
// reading: the caption box shows one line, and a new one puts out the old.
{
  const kept = JSON.stringify(st);
  const spoken = (line) => /^Fulk: /.test(line); // (a line of the talk, as the talk hook above writes it)
  const lastWord = () => said.filter((line) => !spoken(line)).at(-1) ?? '';
  const fromFire = (p) => Math.hypot(p.x - camp.x, p.z - camp.z);
  const hunting = () => foes.alive('bandits').filter((f) => f.mark).length; // (how many of them are after someone)
  let least = 0; // his health at its lowest since the try began: below the whole of it, a blow has landed
  let most = 0; // the most of them after someone at once since the try began: a fight begun
  // for steps(): his health and the band looked at each step, and then whether it is done
  const watching = (done) => () => {
    least = Math.min(least, player.hp);
    most = Math.max(most, hunting());
    return done();
  };
  const afresh = async (wis = CONFIG.arc.bandits.wits) => {
    arc.reset();
    holding = false;
    gate = null;
    leaveAt = null;
    await away();
    st.arc = { ...st.arc, bandits: { taken: '2026-06-01' } };
    delete st.arc.militia;
    st.stats.wis = { level: wis, xp: 0 };
    S.commit('arc');
    chief = back();
    said.length = 0;
    coins = st.coins;
    least = player.hp;
    most = 0;
  };
  // the talk held at its question goes on, answered as pick() answers
  const goOn = () => {
    holding = false;
    gate?.resolve();
    gate = null;
  };
  const notToday = (line, replies) => replies.indexOf('Not today.');
  const outward = Math.hypot(post.x - camp.x, post.z - camp.z);
  const ux = (post.x - camp.x) / outward; // (from their fire out through the post: "back", for a man at the post)
  const uz = (post.z - camp.z) / outward;

  // A man may step back as an armed man comes at him. Called, and then 4 paces back (or 5.5 aside) while
  // the chief walks out: the chief comes on to where he waits and they talk under the truce, not a truce
  // dropped with no word and a fight. (c-input-1, c-brief-2, r3-lifecycle-1)
  {
    const n = faults.length;
    const met = [];
    for (const [how, backward, aside] of [
      ['4 paces back', 4, 0],
      ['5.5 paces aside', 0, 5.5],
    ]) {
      await afresh();
      pick = notToday;
      holding = true;
      arc.act(post);
      player.walkRoute([{ x: player.pos.x + ux * backward - uz * aside, z: player.pos.z + uz * backward + ux * aside }], () => {});
      await steps(15, watching(() => !!gate || !arc.state().parleying));
      const talking = !!gate;
      const truce = foes.truced();
      const at = off(chief);
      met.push(`${how}, met ${at.toFixed(1)} off`);
      goOn();
      await steps(10, watching(() => false)); // ("Not today.", and he stands where he is)
      player.route = null;
      want(talking && truce && at < 6, `the parley called, then ${how} as the chief came out: ${talking ? 'a talk' : 'no talk'}, the chief ${at.toFixed(1)} from him, truce ${truce}; said ${said.join(' / ')}`);
      want(least === player.maxHp && most === 0 && !heard(/Take him/), `…${how}: his health came down to ${least.toFixed(1)} of ${player.maxHp}, ${most} of them were after someone at once, the last word “${lastWord()}”`);
    }
    if (faults.length === n) console.log(`  …and a man who steps back as the chief comes out is come to, and they talk (${met.join('; ')}): no blow`);
  }

  // ...and one who walks right off, 30 paces back the way he came, is given up: "Fulk finds no one waiting
  // for him". The truce is KEPT while they are in sight of each other (it ends quietly once they are apart):
  // no blow, nobody after him, the chief back at his fire, and that is the last word he reads.
  {
    const n = faults.length;
    await afresh();
    pick = notToday;
    arc.act(post);
    player.walkRoute([{ x: player.pos.x + ux * 30, z: player.pos.z + uz * 30 }], () => {});
    await steps(15, watching(() => heard(/finds no one waiting/)));
    const held = foes.truced() && arc.state().walkingOn && !arc.state().parleying;
    const gap = off(chief);
    const then = `truce ${foes.truced()}, walk-on ${arc.state().walkingOn}, the chief ${gap.toFixed(1)} from him`;
    await steps(15, watching(() => false));
    player.route = null;
    want(heard(/^Fulk finds no one waiting for him, and walks back to his fire\.$/) && held && !said.some(spoken), `the parley called, and he walked 30 paces off: ${then}; said ${said.join(' / ')}`);
    want(least === player.maxHp && most === 0 && !heard(/Take him/), `…walked off: his health came down to ${least.toFixed(1)} of ${player.maxHp}, ${most} of them were after someone at once`);
    want(fromFire(chief) < 6 && !foes.truced() && !arc.state().walkingOn && /finds no one waiting/.test(lastWord()), `…and 15 s on: the chief ${fromFire(chief).toFixed(1)} from his fire, truce ${foes.truced()}, walk-on ${arc.state().walkingOn}, the last word “${lastWord()}”`);
    if (faults.length === n) console.log(`  …and one who walks 30 paces off is given up, the truce kept (the chief ${gap.toFixed(1)} from him then): no blow, and the chief back at his fire`);
  }

  // "Not today." twice: a second parley called while the chief is still on his way home (the post is offered
  // again at once). After the second "Not today." he is sent all the way home, not back to where that call
  // found him, and a man who stands where he was told he may stand is not set upon. (c-input-4, c-brief-5)
  {
    const n = faults.length;
    await afresh(3);
    pick = notToday;
    arc.act(post);
    await steps(20, watching(() => arc.state().walkingOn));
    await steps(1.5, watching(() => false));
    const offered = !post.off;
    const midway = fromFire(chief);
    if (offered) arc.act(post);
    await steps(20, watching(() => !arc.state().parleying));
    const turned = said.filter((line) => /Then go back the way you came/.test(line)).length;
    await steps(18, watching(() => false)); // (he stands at the post)
    want(offered && turned === 2, `a second parley 1.5 s after the first “Not today.” (offered ${offered}, the chief ${midway.toFixed(1)} from his fire): the toll turned down ${turned} times`);
    want(least === player.maxHp && most === 0 && !heard(/Take him/), `…standing at the post after the second “Not today.”: his health came down to ${least.toFixed(1)} of ${player.maxHp}, ${most} of them were after someone at once, the last word “${lastWord()}”`);
    want(fromFire(chief) < 6 && !foes.truced() && !arc.state().walkingOn, `…18 s on, the chief is ${fromFire(chief).toFixed(1)} from his fire (${midway.toFixed(1)} at the second call), truce ${foes.truced()}`);
    if (faults.length === n) console.log(`  …and “Not today.” twice, the second called with the chief ${midway.toFixed(1)} from his fire: he goes all the way home, and the man at the post is let be`);
  }

  // From Martia: he follows the mark from the Foregate's north road (where the Map's road from Highstrand
  // sets him down). It leads to the toll post on Martia's side of the camp, which he comes to before any
  // of them sees him; the parley is his to call there, and the chief comes out to it. (r-text-1, c-brief-1, c-brief-4)
  {
    const n = faults.length;
    await afresh();
    const far = arc.posts?.find((it) => it !== post);
    const north = world.foregate.marks.gateRoad; // (the Foregate's old northRoad mark: RULINGS R6)
    put(north.x, north.z, camp.x, camp.z);
    step(0.5);
    const mark = arc.waymark();
    const span = Math.hypot(mark.x - camp.x, mark.z - camp.z);
    // (straight at the mark, to stand a pace beyond it on his own side, away from their fire)
    const stand = { x: mark.x + ((mark.x - camp.x) / span) * 1.2, z: mark.z + ((mark.z - camp.z) / span) * 1.2 };
    let there = false;
    let seen = null;
    let nearest = Infinity;
    player.walkRoute([stand], () => (there = true));
    for (let t = 0; t < 45 && !there; t += 1 / 30) {
      step(1 / 30);
      nearest = Math.min(nearest, fromFire(player.pos));
      seen ??= hunting() ? fromFire(player.pos) : null;
    }
    player.route = null;
    step(1.0);
    chief = foes.alive('bandits').find((f) => f.kind === 'chief');
    const atFar = !!far && Math.hypot(mark.x - far.x, mark.z - far.z) < 0.01;
    want(there && atFar, `from the Foregate's north road the mark ${atFar ? 'led to the toll post on that side' : `stood ${span.toFixed(1)} from their fire, at no toll post on that side`}, and he ${there ? 'came to it' : 'never came to it'}`);
    want(seen === null && hunting() === 0 && nearest > CONFIG.foes.bandit.notice + 4, `walking from Martia to the mark he was seen ${seen?.toFixed(1)} paces from their fire (the nearest he came: ${nearest.toFixed(1)}; they see ${CONFIG.foes.bandit.notice})`);
    want(!!far && !far.off, 'he walked from Martia to the toll post on that side, and no parley was his to call there');
    holding = true;
    pick = notToday;
    if (far) arc.act(far);
    await steps(20, () => !!gate || !arc.state().parleying);
    const at = chief ? off(chief) : Infinity;
    want(!!gate && foes.truced() && at < 6, `a parley called at the toll post on Martia's side: ${gate ? 'a talk' : 'no talk'}, the chief ${at.toFixed(1)} from him, truce ${foes.truced()}; said ${said.join(' / ')}`);
    goOn();
    await steps(1);
    if (faults.length === n) console.log(`  …and from Martia the mark leads to the toll post on that side: walked to unseen (never nearer their fire than ${nearest.toFixed(1)} paces), and the parley called there is met`);
  }

  // Each ending is the last word he reads: "Toll, friend!" (the band's greeting to a man it has just seen)
  // does not put it out, he having called them out to talk. He outstays the kept truce among them; a blow
  // is struck in the middle of the talk; he threatens; and a blow is struck as he goes under the kept
  // truce, which breaks it at once and says so (r-checks-8). (c-text-verify's missed item)
  {
    const n = faults.length;
    const ends = [];
    const ended = (what, word) => {
      ends.push(what);
      want(lastWord() === word, `${what}: the last word he reads is “${lastWord()}”, not “${word}”`);
    };
    const bandit = () => foes.alive('bandits').find((f) => f.kind === 'bandit');
    // he outstays it among them
    await afresh(3);
    pick = notToday;
    arc.act(post);
    await steps(20, () => arc.state().walkingOn);
    put(camp.x + 5, camp.z, camp.x, camp.z);
    await steps(14, () => !foes.truced());
    await steps(1);
    ended('he outstayed the kept truce', 'You were told to go back. “Take him!”');
    // a blow in the middle of the talk
    await afresh();
    holding = true;
    arc.act(post);
    await steps(20, () => gate);
    foes.hit(bandit(), 1, player.pos.x, player.pos.z);
    await steps(1);
    holding = false;
    ended('a blow under the truce, mid-talk', 'Steel is drawn under a truce. The talking is over.');
    // the threat
    await afresh(3);
    pick = (line, replies) => Math.max(0, replies.findIndex((r) => /make you/i.test(r)));
    arc.act(post);
    await steps(20, () => !arc.state().parleying);
    await steps(1);
    ended('the threat', 'Fulk laughs, and steps back. “Take him.”');
    // a blow as he goes, under the kept truce
    await afresh();
    pick = notToday;
    arc.act(post);
    await steps(20, () => arc.state().walkingOn);
    const going = arc.state().walkingOn && foes.truced();
    foes.hit(bandit(), 1, player.pos.x, player.pos.z);
    want(going && !arc.state().walkingOn && !foes.truced(), `a blow struck as he went under the kept truce (walking on ${going}): at once, walk-on ${arc.state().walkingOn}, truce ${foes.truced()}`);
    await steps(1);
    ended('a blow as he went under the kept truce', 'Steel is drawn under a truce. The talking is over.');
    if (faults.length === n) console.log(`  …and each ending is the last word he reads, not “Toll, friend!” (${ends.join('; ')}); a blow as he goes breaks the kept truce at once`);
  }

  // Their chief at the far rim of his own ground, on the side away from the post, and E pressed at the edge
  // of the post's reach (2.15 beyond it): more than 26 paces lie between them, and still he comes out, and
  // they talk. (c-brief-verify's missed item)
  {
    const n = faults.length;
    await afresh();
    put(post.x + ux * 2.15, post.z + uz * 2.15, camp.x, camp.z);
    chief.x = chief.home.x - ux * chief.home.r;
    chief.z = chief.home.z - uz * chief.home.r;
    chief.wander = null;
    chief.wait = 99; // (he stands there)
    step(1 / 30);
    const was = off(chief);
    const offered = !post.off && Math.hypot(player.pos.x - post.x, player.pos.z - post.z) < post.radius;
    holding = true;
    pick = notToday;
    arc.act(post);
    await steps(15, () => !!gate || !arc.state().parleying);
    want(offered && !!gate && foes.truced(), `E at the edge of the post's reach (offered ${offered}), the chief at the far rim of his ground ${was.toFixed(2)} off: ${gate ? 'a talk' : 'no talk'}; said ${said.join(' / ')}`);
    goOn();
    await steps(1);
    if (faults.length === n) console.log(`  …and called from the edge of the post's reach, the chief at the far rim of his ground ${was.toFixed(1)} off, he comes out to talk`);
  }

  // A parley called while their chief is out on the road (given up somewhere, and still on his way home) is
  // refused at once, and nothing is begun: no truce, no walk-out. Called again once he is back at his fire,
  // he comes out to it.
  {
    const n = faults.length;
    await afresh();
    const road = ROAD.at(CONFIG.arc.bandits.at + 24); // (on Martia's side of the camp)
    chief.x = road.x;
    chief.z = road.z;
    chief.state = 'home'; // (walking back)
    step(1 / 30);
    const was = off(chief);
    const offered = !post.off;
    pick = notToday;
    arc.act(post);
    await steps(0.5);
    want(offered && heard(/^No one comes out to you: Fulk is not at his fire\.$/) && !heard(/You call for a parley/) && !foes.truced() && !arc.state().parleying && !arc.state().walkingOn, `a parley called with the chief out on the road ${was.toFixed(1)} off (offered ${offered}): truce ${foes.truced()}, talking ${arc.state().parleying}, walk-on ${arc.state().walkingOn}; said ${said.join(' / ')}`);
    await steps(15, () => fromFire(chief) < 2.5);
    said.length = 0;
    const again = !post.off;
    holding = true;
    arc.act(post);
    await steps(15, () => !!gate || !arc.state().parleying);
    want(again && !!gate && foes.truced(), `…and called again with him back at his fire (${fromFire(chief).toFixed(1)} from it, offered ${again}): ${gate ? 'a talk' : 'no talk'}; said ${said.join(' / ')}`);
    goOn();
    await steps(1);
    if (faults.length === n) console.log(`  …and called with the chief out on the road ${was.toFixed(1)} off, the parley is refused at once and nothing begun; called again with him home, he comes out`);
  }

  // His word refused at the end of the long talk ("No. You answer for it."), and the talk left under the
  // chief's last line (Esc): a fight, as his answer was. The truce is gone, and nothing is paid. (r-checks-4)
  {
    const n = faults.length;
    await afresh();
    pick = (line, replies) => Math.max(0, replies.indexOf('No. You answer for it.'));
    leaveAt = /nothing to say to one another/;
    arc.act(post);
    await steps(25, () => !arc.state().parleying && !leaveAt);
    await steps(0.5);
    want(leaveAt === null && !foes.truced() && !arc.state().walkingOn && heard(/Take him/) && S.taskState('bandits') === 'taken' && st.coins === coins, `his word refused, the talk left under the chief's last line: truce ${foes.truced()}, walk-on ${arc.state().walkingOn}, the work ${S.taskState('bandits')}, ${st.coins - coins} coins; said ${said.slice(-2).join(' / ')}`);
    // No talk is begun with a man who falls, or is carried home spent, while the chief walks out to him: the
    // parley ends there. (r-checks-5)
    const spent = () => {
      player.setEnabled(false); // (as main.js's beginHomeward has it: the keys are not his, and nothing harms him)
      player.invulnerable = true;
    };
    const fallen = () => (player.hp = 0);
    for (const [how, down] of [
      ['carried home spent', spent],
      ['fallen', fallen],
    ]) {
      await afresh();
      pick = notToday;
      arc.act(post);
      await steps(1);
      down();
      await steps(12, () => !arc.state().parleying);
      want(!said.some(spoken) && !arc.state().parleying && !foes.truced(), `a man ${how} as the chief came out: ${said.filter(spoken).length} lines of talk, talking ${arc.state().parleying}, truce ${foes.truced()}`);
      player.setEnabled(true);
      player.invulnerable = false;
      player.hp = player.maxHp;
    }
    // His word given by a man who falls as he gives it: no bounty by wits for a man who has fallen. (r-checks-6)
    await afresh();
    pick = (line) => {
      if (/Your word on that/.test(line)) player.hp = 0; // (he falls as he answers)
      return 0;
    };
    arc.act(post);
    await steps(20, () => !arc.state().parleying);
    await steps(3);
    const running = foes.alive('bandits').filter((f) => f.fear > 0).length;
    want(S.taskState('bandits') === 'taken' && st.coins === coins && running === 0, `his word given by a man who fell as he gave it: the work ${S.taskState('bandits')}, ${st.coins - coins} coins, ${running} of them running`);
    player.hp = player.maxHp;
    if (faults.length === n) console.log('  …and his word refused is a fight; no talk is begun with a man fallen or carried home spent; a man who fell as he gave his word is paid nothing');
  }

  arc.reset();
  holding = false;
  gate = null;
  leaveAt = null;
  player.hp = player.maxHp;
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

// ---------- and what it all paid ----------
// (virtue levels were SET above, for the gates; what is checked is that no rule of the game added a point — and
// each piece of work was looked at as it was paid, noXp, since a level set after it wipes what it paid)
const deeds = st.history.filter((h) => h.type === 'chapter').map((h) => h.questText);
want(deeds.length === 6, `${deeds.length} chapter deeds written (6 wanted: the militia, the three pieces of work, and the boar's and the bandits' won pieces)`);
want(st.history.every((h) => h.type !== 'chapter' || h.statTrained == null), 'a chapter deed names a virtue trained');
for (const k of VIRTUES.filter((v) => v !== 'wis')) want(st.stats[k].xp === JSON.parse(xp0)[k].xp, `${k} gained XP from the Ascension`);
want(st.stats.wis.xp === 0, 'Wisdom gained XP from the Ascension');
console.log(`the deed list: ${deeds.join(' · ')}`);

// ---------- the work, as arc.js writes it: every line within the speech box ----------
// (masters.node.mjs walks the work in the voice of every master, through mentorTalk.js. These are its words
// as arc.js hands them over — what a mentor offers, what he reminds, his counsel, what each reply answers
// — over every state the save can be in: each piece closed, open, in hand and done; a man wise enough for
// the other way and not; the militia out of reach, one neighbor short, within reach and raised.)
{
  const kept = JSON.stringify(st);
  const restore = () => {
    for (const k of Object.keys(st)) delete st[k];
    Object.assign(st, JSON.parse(kept));
  };
  const folk = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`neighbor${i}`, { met: '2026-01-01' }]));
  const DONE = { taken: '2026-01-01', done: '2026-01-02', how: 'arms' };
  const TAKEN = { taken: '2026-01-01' };
  const ARCS = [{}, { wolves: TAKEN }, { wolves: DONE }, { wolves: DONE, boar: TAKEN }, { wolves: DONE, boar: DONE }, { wolves: DONE, boar: DONE, bandits: TAKEN }, { wolves: DONE, boar: DONE, bandits: DONE }];
  const heard = new Set();
  let longest = '';
  let states = 0;
  const measure = (text, what) => {
    if (heard.has(text)) return; // (each line is weighed once, in the first state that says it)
    heard.add(text);
    if (text.length > longest.length) longest = text;
    want(text.length <= 118, `a line of ${text.length} letters in the work (${what}): ${text}`);
    want(!/undefined|NaN|\[object|\$\{/.test(text), `a hole in the work (${what}): ${text}`);
  };
  const near = CONFIG.arc.militia.friends;
  for (const rank of ['Peasant', 'Squire', 'Knight', 'Lord', 'King']) {
    for (const wis of [1, CONFIG.arc.wolves.wits, CONFIG.arc.boar.wits, CONFIG.arc.bandits.wits]) {
      for (const known of [0, near - 1, near]) {
        for (const raised of [false, true]) {
          for (const done of ARCS) {
            const set = () => {
              restore();
              st.rank = rank;
              st.stats.wis.level = wis;
              st.folk = folk(known);
              st.arc = { ...JSON.parse(JSON.stringify(done)), ...(raised ? { militia: { raised: '2026-01-01' } } : {}) };
            };
            const what = `a ${rank}, Wisdom ${wis}, ${known} neighbors known${raised ? ', the militia raised' : ''}, ${JSON.stringify(done)}`;
            set();
            states += 1;
            const job = arc.work();
            for (const line of job.lines) measure(line, what);
            for (let i = 0; i < (job.replies?.length ?? 0); i++) {
              set(); // (a reply may take the work or raise the militia: each is answered from the same state)
              const reply = arc.work().replies[i];
              want(reply.label.length <= 60, `a reply of ${reply.label.length} letters in the work: ${reply.label}`);
              const after = reply.run?.();
              for (const line of after?.lines ?? []) measure(line, `${what}, after “${reply.label}”`);
              if (after?.aside) want(after.aside.length <= 118 && !/undefined/.test(after.aside), `an aside in the work: ${after.aside}`);
            }
          }
        }
      }
    }
  }
  restore();
  const told = [...heard].join(' ');
  want(told.includes(`${P.inWords(CONFIG.arc.wolves.pack).replace(/^./, (c) => c.toUpperCase())}, and a big gray one`), 'the wolves he tells of are not the number that is stood up (CONFIG.arc.wolves.pack)');
  want(told.includes(`${P.inWords(CONFIG.arc.bandits.band).replace(/^./, (c) => c.toUpperCase())}, and the man who leads them`), 'the bandits he tells of are not the number that is stood up (CONFIG.arc.bandits.band)');
  console.log(`the work: ${heard.size} different lines over ${states} states of the save, the longest ${longest.length} letters`);
}

// ---------- "Break the chief and the rest will lose heart": the work's counsel is kept ----------
// (the work put back in hand on a copy of the save; an ordinary bandit killed changes nothing, the
// chief killed sends the rest running and ends it by arms, for the same pay)
{
  const kept = JSON.stringify(st);
  arc.reset();
  st.rank = 'Lord';
  st.arc = { ...st.arc, bandits: { taken: '2026-06-01' } };
  S.commit('arc');
  const camp = arc.sites.bandits;
  put(camp.x - 9, camp.z, camp.x, camp.z);
  player.hp = player.maxHp;
  said.length = 0;
  for (let i = 0; i < 20 && foes.alive('bandits').length === 0; i++) step(1 / 30);
  const band = () => foes.alive('bandits');
  const mark = (f) => foes.targets().find((t) => t.foe === f);
  const whole = band().length;
  want(whole === CONFIG.arc.bandits.band + 1 && band().some((f) => f.kind === 'chief'), `the camp, mustered again: ${band().map((f) => f.kind).join(', ')}`);
  const man = band().find((f) => f.kind === 'bandit');
  mark(man)?.hit(man.hp + 50, player.pos.x, player.pos.z, {});
  step(0.4);
  want(band().length === whole - 1 && S.taskState('bandits') === 'taken' && band().every((f) => !(f.fear > 0)), `one bandit down: ${band().length} left, the work ${S.taskState('bandits')}, ${band().filter((f) => f.fear > 0).length} running`);
  const chief = band().find((f) => f.kind === 'chief');
  const before = st.coins;
  xpAt = xp();
  player.hp = player.maxHp;
  mark(chief)?.hit(chief.hp + 50, player.pos.x, player.pos.z, {});
  step(0.2);
  const running = band();
  want(S.taskState('bandits') === 'done' && st.arc.bandits.how === 'arms', `the chief down: the work is ${S.taskState('bandits')} (${JSON.stringify(st.arc.bandits)})`);
  want(running.length === whole - 2 && running.every((f) => f.fear > 0), `the chief down: ${running.length} left on their feet, ${running.filter((f) => f.fear > 0).length} of them running`);
  want(st.coins - before === CONFIG.arc.bandits.pay, `the camp broken paid ${st.coins - before} (${CONFIG.arc.bandits.pay} wanted)`);
  noXp('the camp broken');
  want(said.some((line) => /is down, and the heart goes out of the rest/.test(line)), `nothing was said of the rout: ${said.join(' / ')}`);
  const hp = player.hp;
  for (let i = 0; i < 240; i++) step(1 / 30);
  want(foes.alive('bandits').length === 0 && foes.list.every((f) => f.band !== 'bandits' || f.hp <= 0), `eight seconds on, ${foes.alive('bandits').length} of the band are still about the camp`);
  want(player.hp === hp, `a routed band still drew blood (${hp} → ${player.hp})`);
  console.log(`the chief broken first: the ${running.length} left on their feet ran, the camp broken by arms, +${st.coins - before} coins`);
  arc.reset();
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log("all good: every art of the five kinds cast at every master's place and held to its own rule, each by its own virtue, the three pieces of work ended by wits, coin paid and no XP");
process.exit(0);
