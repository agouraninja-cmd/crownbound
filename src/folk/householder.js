import { CONFIG } from '../state/config.js';
import { LAYOUT, houseToWorld } from '../scene/layout.js';
import { buildWoman, createWomanAnimator, FIGURE } from './figure.js';
import { buildMan, createManAnimator, MAN } from './man.js';
import { createChores } from './chores.js';
import { skinFigure } from './skin.js';
import { makeYard } from './yardpath.js';
import { householderDay, householderStation } from './households.js';

// A householder: whoever lives in one of the neighbours' houses and is seen
// living there. Twenty-one of them (src/folk/households.js says who): each has
// a name and a trade, a day by the clock, work about the yard — a few
// stations, a chore at each (chores.js), walked between by ways found round
// what stands there (yardpath.js) — a place to take their ease of an evening,
// and a door they go in at when the day is done. They are lighter folk than
// the three of src/folk/ who came first (the flax garth's, the clerk's wife,
// the farmer): they call to no one and come to no knock, and what they say
// is a short talk (householdTalk.js). But they are built of the same figures,
// and main.js stages a talk with one exactly as it does with those.
//
// This file is one householder's body in the world: where they are, how they
// get there, their door, the spot their E-prompt hangs on, what stops a man
// walking through them. Each is drawn in ONE call (skin.js) — a village of
// them costs less than three of the old folk.
//
// Their house must have a live front door (cottage.js: `live: true`, or
// `live: 'flat'` where the wall cannot be cut).

const SHUT = 0;
const WIDE = 1.5;
const LEAF_RATE = 2.6; // radians a second
const { notice: NOTICE, reach: REACH, knock: KNOCK, far: FAR } = CONFIG.householders; // what they all share (config.js)

const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm, tall: FIGURE.height };
const MAN_D = { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm, tall: MAN.height };

function turnToward(from, to, k) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return { facing: from + d * k, left: Math.abs(d) * (1 - k) };
}

// spec: one entry of HOUSEHOLDS · village: what buildVillage() returned · colliders: the world's list (they join
// it while out of doors) · statics: the colliders that never move (their ways are found round these) · clock():
// the moment the game is keeping · pinned: 'in' | 'out' to keep them there whatever the hour, or null
export function createHouseholder({ spec, scene, village, terrainHeight, colliders, statics, clock, pinned = null }) {
  const plot = LAYOUT.houses.find((h) => h.id === spec.id);
  const door = village.doors[spec.id]; // { pivot, swing, x, z, y, facing, w, h, depth, flat, hold }
  const out = { x: Math.sin(door.facing), z: Math.cos(door.facing) }; // the way out of the door
  const along = { x: Math.cos(door.facing), z: -Math.sin(door.facing) }; // along the front wall
  const from = (p, a, o) => ({ x: p.x + along.x * a + out.x * o, z: p.z + along.z * a + out.z * o });
  const wallOut = (p) => (p.x - door.x) * out.x + (p.z - door.z) * out.z; // how far a spot stands out before the front wall
  const aside = (p) => Math.abs((p.x - door.x) * along.x + (p.z - door.z) * along.z);
  const world = (uv) => houseToWorld(plot, uv[0], uv[1]);
  const facingOf = (at, s) => (s.to ? Math.atan2(world(s.to).x - at.x, world(s.to).z - at.z) : plot.rotY + (s.face ?? 0));

  // ---------- the figure ----------
  const woman = spec.sex === 'f';
  const rig = woman ? buildWoman(spec.look) : buildMan({ pads: false, palm: false, ...spec.look });
  const D = woman ? WOMAN_D : MAN_D;
  const size = spec.size ?? 1;
  const chores = createChores(rig, D);
  rig.group.name = spec.id;
  rig.group.scale.setScalar(size);
  const seatTop = spec.rest?.seat ?? null; // the seat's top above the ground they stand on, or none: they take their ease standing
  const animOpts = { chores, seed: spec.seed * 97 + 13, stoop: spec.stoop ?? 0, ...(seatTop !== null ? { seatHeight: seatTop / size } : {}) };
  const anim = woman ? createWomanAnimator(rig, animOpts) : createManAnimator(rig, animOpts);
  rig.group.updateMatrixWorld(true);
  skinFigure(rig.group, rig.cloth);
  scene.add(rig.group);

  // ---------- their places ----------
  const flat = !!door.flat; // a door that cannot be gone in at for real: they are lost to sight at the wall's face
  // before the door, clear of the eaves: where every way about the yard begins (further out before a leaf that swings
  // outward, which sweeps the ground before it)
  const DOOR_OUT = from(door, 0, flat ? 1.3 : 1.0);
  const DOORSTEP = from(door, 0, 0.6);
  const SILL = from(door, 0, 0.04);
  const WITHIN = from(door, 0, flat ? -0.5 : -(door.depth + 0.35));
  const stations = spec.stations.map((s) => {
    const at = world(s.at);
    const look = s.to ? world(s.to) : { x: at.x + Math.sin(plot.rotY + (s.face ?? 0)), z: at.z + Math.cos(plot.rotY + (s.face ?? 0)) };
    return { ...s, x: at.x, z: at.z, facing: facingOf(at, s), look };
  });
  const rest = spec.rest
    ? (() => {
        const at = world(spec.rest.at);
        const facing = facingOf(at, spec.rest);
        // seated, their feet stay where they stood: the seat's middle is `seatBack` behind them
        const back = seatTop !== null ? anim.seatBack * size : 0;
        return { ...spec.rest, x: at.x + Math.sin(facing) * back, z: at.z + Math.cos(facing) * back, facing };
      })()
    : null;

  // the ways about the yard: found round what never moves, over the yard and a little more (and as far as they roam)
  const reachPts = [[plot.yard[0], plot.yard[1]], [plot.yard[2], plot.yard[1]], [plot.yard[2], plot.yard[3]], [plot.yard[0], plot.yard[3]], ...spec.stations.map((s) => s.at), ...(spec.roam ?? [])].map(world);
  const bounds = { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity };
  for (const p of [...reachPts, DOOR_OUT]) {
    bounds.minX = Math.min(bounds.minX, p.x - 2.5);
    bounds.maxX = Math.max(bounds.maxX, p.x + 2.5);
    bounds.minZ = Math.min(bounds.minZ, p.z - 2.5);
    bounds.maxZ = Math.max(bounds.maxZ, p.z + 2.5);
  }
  // (and round any spot they are told to keep clear of: where a neighbour comes to stand in their yard — spec.avoid)
  const keepOut = (spec.avoid ?? []).map(([u, v, r]) => ({ ...world([u, v]), r }));
  const yard = makeYard([...statics, ...keepOut], bounds);

  // what is under their feet: the earth, the doorstep, or their own floor
  function footing(p) {
    const o = wallOut(p);
    const ground = terrainHeight(p.x, p.z);
    if (aside(p) > door.w / 2 + 0.25 || o > 0.62 || o < -(door.depth + 0.8)) return ground;
    const floor = door.y + (o < 0 ? 0.012 : 0.022);
    return o < 0.4 ? floor : floor + (ground - floor) * ((o - 0.4) / 0.22);
  }

  // ---------- their state ----------
  const pos = { x: WITHIN.x, z: WITHIN.z };
  let facing = door.facing;
  let where = 'within'; // 'within' | 'work' | 'rest': where they are — or, while a plan is in hand, where they are bound
  let station = -1; // …and at which station, at work
  let plan = []; // what they are in the middle of: steps, each (dt) => done, the first in hand
  let passing = false; // going in or coming out at the door
  let afoot = false; // on a way between two places
  let seated = false;
  let leaf = SHUT;
  let leafTo = SHUT;
  const intent = { seat: 0, chore: null, gaze: null, speak: false, duck: 0 };
  let carrying = null; // a thing carried on the way (a chore that walks)
  let speed = 0;
  let pin = pinned;
  let pinnedAt = null; // a station they are kept at (the bench, the smoke suite)
  let engaged = false; // a talk is in hand
  let quiet = 0; // seconds after a talk before E will begin another
  let greeted = false;
  let glance = 0;
  let nextGlance = 0;
  let checkIn = 0;
  let doorIdle = 0; // seconds stood in the doorway, come to a knock, with nobody speaking (spec.answers)
  let waited = 0; // seconds stopped for a man in the way
  let playerFar = Infinity;
  let lag = 0; // time owed to joints not turned (a figure far off)
  let tick = 0;
  const him = { x: 0, z: 0 };
  const eyes = { x: 0, y: 0, z: 0 };
  const workEye = { x: 0, y: 0, z: 0 };
  const body = { x: 0, z: 0, r: 0.28 };
  let solid = false;
  const spot = { id: spec.id, kind: null, label: spec.title, x: door.x, z: door.z, radius: 0, raise: 2 };
  const AJAR = spec.ajar ?? 0.62; // how the door stands while they are out and about
  const MY_REACH = spec.reach ?? REACH; // how near E is offered

  const api = {
    spec,
    spot, // the E-prompt's anchor (world.interactables): kind 'talk' | 'knock' | null says what E would do
    onGreet: null, // () => he has come near them for the first time this visit
    onSound: null, // (kind, vol 0..1) their door, their work — as loud as it is near
  };
  const sound = (kind, cap = 1) => {
    const vol = Math.min(cap, Math.max(0, 1.15 - playerFar / 14));
    if (vol > 0.05) api.onSound?.(kind, vol);
  };

  // ---------- their steps ----------
  const now = (fn) => () => (fn(), true);
  const wait = (seconds) => {
    let t = 0;
    return (dt) => (t += dt) >= seconds;
  };
  const walk = (to) => (dt) => {
    if (engaged) {
      // spoken to on the way: they stop, and turn to him
      speed = 0;
      facing = turnToward(facing, Math.atan2(him.x - pos.x, him.z - pos.z), 1 - Math.exp(-dt * 5)).facing;
      return false;
    }
    const dx = to.x - pos.x;
    const dz = to.z - pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.03) {
      speed = 0;
      return true;
    }
    // a man stood in the way: they wait for him a moment — and then go on, and he is put aside. (Their patience
    // comes back only once he is out of the way: given back as soon as they moved, it had them stop at every step.)
    const hx = him.x - pos.x;
    const hz = him.z - pos.z;
    const inWay = Math.hypot(hx, hz) < 0.95 && hx * dx + hz * dz > 0;
    // …but never onto a man stood on the very mark they are bound for: there they wait him out (pushed on to it,
    // their body would drive him into whatever the mark stands by)
    const onMark = Math.hypot(him.x - to.x, him.z - to.z) < 0.65;
    if (inWay && (waited < 3 || onMark)) {
      waited += dt;
      speed = 0;
      return false;
    }
    if (!inWay) waited = Math.max(0, waited - dt * 0.5);
    // they turn to the way before they take it, gather pace over a step, and slow into the mark
    const t = turnToward(facing, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6));
    facing = t.facing;
    const square = Math.max(0, Math.cos(Math.min(t.left, Math.PI / 2))) ** 3;
    speed = Math.min(speed + 2.2 * dt, (spec.pace ?? 0.8) * square, Math.sqrt(2 * 2.2 * d) + 0.1);
    const step = Math.min(d, speed * dt);
    pos.x += (dx / d) * step;
    pos.z += (dz / d) * step;
    return false;
  };
  // across the yard to a spot, by the way round whatever stands there (found as they set out)
  const route = (to) => {
    let legs = null;
    return (dt) => {
      if (!legs) {
        legs = (yard.path(pos, to) ?? [to]).map((p) => walk(p));
        afoot = true;
      }
      while (legs.length && legs[0](dt)) legs.shift();
      if (legs.length) return false;
      afoot = false;
      return true;
    };
  };
  const turn = (to) => (dt) => {
    speed = 0;
    if (engaged) return false;
    const t = turnToward(facing, to, Math.min(1, (3.2 * dt) / Math.max(0.2, Math.abs(turnToward(facing, to, 0).left))));
    facing = t.facing;
    return t.left < 0.06;
  };
  const swing = (to) => () => {
    leafTo = to;
    return Math.abs(leaf - to) < 0.04;
  };
  const sit = () => () => {
    seated = true;
    intent.seat = 1;
    return anim.seat01 > 0.985;
  };
  const rise = () => () => {
    intent.seat = 0;
    if (anim.seat01 > 0.015) return false;
    seated = false;
    return true;
  };

  function appear(at, turned) {
    pos.x = at.x;
    pos.z = at.z;
    facing = turned;
    Object.assign(intent, { seat: 0, chore: null, duck: 0 });
    seated = false;
    speed = 0;
    position();
    anim.reset({});
    rig.group.visible = true;
  }
  function vanish() {
    rig.group.visible = false;
    intent.chore = null;
  }

  // Out at the door, which is left as it stands by day. A leaf that swings OUT (a flat door's) sweeps the doorstep:
  // it is pulled to only once they are clear of it, and going in it is opened wide before they step up.
  const outAtDoor = () => [
    now(() => (passing = true)), swing(WIDE), now(() => appear(WITHIN, door.facing)), walk(SILL), walk(DOORSTEP),
    now(() => (leafTo = flat ? WIDE : AJAR)), walk(DOOR_OUT), now(() => ((leafTo = AJAR), (passing = false))),
  ];
  // …and in at it, shut behind them
  const inAtDoor = () => [route(DOOR_OUT), now(() => (passing = true)), flat ? swing(WIDE) : now(() => (leafTo = WIDE)), walk(DOORSTEP), walk(SILL), walk(WITHIN), now(vanish), swing(SHUT), now(() => (passing = false))];

  // what they are about at a station, or at their ease
  const takeUp = (s) => now(() => (intent.chore = engaged ? null : s.chore ?? null));
  const carry = (what) => now(() => (carrying = what ?? null));

  // a plan from where they are to where the day would have them: { place, station }
  function goTo(day) {
    const steps = [];
    // leave what they are at
    if (where === 'within') steps.push(...outAtDoor());
    else {
      steps.push(now(() => (intent.chore = null)));
      if (seated) steps.push(rise());
      steps.push(wait(0.45));
    }
    if (day.place === 'within') {
      steps.push(...inAtDoor());
    } else if (day.place === 'rest') {
      steps.push(route(rest), turn(rest.facing));
      if (seatTop !== null) steps.push(sit());
      steps.push(takeUp(rest));
    } else {
      const s = stations[day.station];
      steps.push(carry(s.bring), route(s), carry(null), turn(s.facing), takeUp(s));
    }
    where = day.place;
    station = day.place === 'work' ? day.station : -1;
    plan = steps;
  }

  // To the doorway: someone has knocked (only those who come to a knock — spec.answers: the farmer). Slower from bed.
  function answer() {
    where = 'door';
    station = -1;
    doorIdle = 0;
    const h = clock().getHours() + clock().getMinutes() / 60;
    const late = h >= spec.hours.abed || h < spec.hours.up;
    plan = [wait(late ? 2.2 : 1), swing(WIDE), now(() => appear(WITHIN, door.facing)), walk(SILL), turn(door.facing)];
  }
  // …and back within, the door shut
  function withdraw() {
    where = 'within';
    plan = [turn(door.facing + Math.PI), walk(WITHIN), now(vanish), swing(SHUT)];
  }

  // the group stood where they are
  function position() {
    rig.group.position.set(pos.x, footing(pos), pos.z);
    rig.group.rotation.y = facing;
  }
  const drawLeaf = () => door.hold(spec.id, leaf);

  // set down where they belong with nothing to watch: at a load, or pinned there at once
  function place(day) {
    plan = [];
    engaged = false;
    passing = afoot = false;
    carrying = null;
    where = day.place;
    station = day.place === 'work' ? day.station : -1;
    if (day.place === 'within') {
      pos.x = WITHIN.x;
      pos.z = WITHIN.z;
      seated = false;
      vanish();
      leaf = leafTo = SHUT;
    } else {
      const s = day.place === 'rest' ? rest : stations[day.station];
      pos.x = s.x;
      pos.z = s.z;
      facing = s.facing;
      seated = day.place === 'rest' && seatTop !== null;
      Object.assign(intent, { seat: seated ? 1 : 0, chore: s.chore ?? null, duck: 0 });
      speed = 0;
      position();
      anim.reset({ seat: intent.seat, chore: intent.chore });
      rig.group.visible = true;
      leaf = leafTo = AJAR;
    }
    drawLeaf();
    position();
    checkIn = 1 + ((spec.seed * 0.37) % 1.5); // (no two look at the hour in the same step)
  }
  // where the day would have them now
  function wanted() {
    if (pin === 'in') return { place: 'within', station: -1 };
    if (pin !== 'out') return householderDay(spec, clock());
    // kept out: at the station named, at their ease — or, no place named, at their work round its stations as by day
    if (pinnedAt === null) return { place: 'work', station: householderStation(spec, clock()) };
    return pinnedAt === 'rest' && rest ? { place: 'rest', station: -1 } : { place: 'work', station: Math.min(stations.length - 1, Math.max(0, pinnedAt | 0)) };
  }
  place(wanted());

  // ---------- each step of the world ----------
  // p: the player's position (x, y, z)
  api.update = function update(dt, p) {
    him.x = p.x;
    him.z = p.z;
    quiet = Math.max(0, quiet - dt);
    const settled = plan.length === 0;
    const shown = rig.group.visible;
    playerFar = shown ? Math.hypot(p.x - pos.x, p.z - pos.z) : Math.hypot(p.x - door.x, p.z - door.z);

    // is it time they were somewhere else?
    if (where === 'door') {
      // come to a knock: a few breaths in the doorway with nobody speaking, and back in
      if (settled && !engaged && (doorIdle += dt) > 5) withdraw();
    } else if (settled && !engaged && (checkIn -= dt) <= 0) {
      checkIn = 1.5;
      const day = wanted();
      if (day.place !== where || (day.place === 'work' && day.station !== station)) goTo(day);
    }

    // the step in hand (and any that are done as soon as begun)
    while (plan.length && plan[0](dt)) plan.shift();
    // spoken to at their work, they turn from it to him (seated, they only look round)
    if (engaged && plan.length === 0 && !seated && shown && where !== 'door') facing = turnToward(facing, Math.atan2(him.x - pos.x, him.z - pos.z), 1 - Math.exp(-dt * 4)).facing;

    // the door
    if (leaf !== leafTo) {
      const d = leafTo - leaf;
      leaf += Math.sign(d) * Math.min(Math.abs(d), LEAF_RATE * dt);
    }
    const moved = drawLeaf(); // 'creak' as it leaves its frame · 'shut' as it meets it
    if (moved) sound(moved);

    if (shown) {
      position();
      // going in at the door: under the lintel they bow, and take on the dark of the house
      const o = wallOut(pos);
      const atDoor = aside(pos) < door.w / 2 + 0.2 && o < 1.2 && o > -(door.depth + 0.8);
      const low = Math.min(1, Math.max(0, (D.tall * size + 0.06 - door.h) / 0.3));
      intent.duck = atDoor ? low * Math.min(1, Math.max(0, 1 - (Math.abs(o) - 0.25) / 0.5)) : 0;
      anim.dim(atDoor ? (flat ? (0.2 - o) / 0.3 : (-o - 0.1) / 0.7) : 0);

      // their eyes: on him through a talk; else on the work — looking up as he comes, and now and then after
      eyes.x = p.x;
      eyes.y = p.y + 1.32;
      eyes.z = p.z;
      const sees = playerFar < NOTICE && !passing;
      if (sees) {
        if (!greeted) {
          greeted = true;
          glance = 2.6;
          anim.blink();
          anim.nod();
          api.onGreet?.();
        }
        if ((nextGlance -= dt) <= 0) {
          glance = Math.max(glance, 1.5);
          nextGlance = 5 + ((tick * 0.618) % 1) * 5;
        }
      } else if (playerFar > NOTICE * 3) {
        greeted = false; // gone off: they will look up again when he comes back
      }
      glance = Math.max(0, glance - dt);
      let gaze = null;
      if (engaged || (sees && glance > 0)) gaze = eyes;
      else if (where === 'work' && settled && station >= 0) {
        const s = stations[station];
        workEye.x = s.look.x;
        workEye.z = s.look.z;
        workEye.y = terrainHeight(s.look.x, s.look.z) + (s.eye ?? 0.45);
        gaze = workEye;
      }
      intent.gaze = gaze;
      // on the way, a thing carried; at a station, the chore set there (their hands are their own through a talk)
      const chore = intent.chore;
      if (afoot && carrying && !engaged) intent.chore = carrying;
      // a figure far off is moved, but its joints are turned only now and then
      tick++;
      lag += dt;
      if (playerFar < FAR || tick % 4 === 0) {
        anim.update(lag, intent);
        lag = 0;
      }
      intent.chore = chore;
      if (chores.hit) {
        sound(chores.hit, 0.5);
        chores.hit = null;
      }
    }

    // what stops him: them, while they are out of doors (in their doorway they dwindle to nothing as they go in)
    const o_ = wallOut(pos);
    const inDoorway = aside(pos) < door.w / 2 + 0.25 && o_ < 0.5 && o_ > -(door.depth + 0.8);
    const out_ = shown && !(inDoorway && o_ <= 0.05);
    body.r = 0.28 * (inDoorway ? Math.min(1, Math.max(0.2, o_ / 0.5)) : 1);
    if (out_) {
      body.x = pos.x - Math.sin(facing) * 0.1 * anim.seat01;
      body.z = pos.z - Math.cos(facing) * 0.1 * anim.seat01;
    }
    if (out_ !== solid) {
      solid = out_;
      const i = colliders.indexOf(body);
      if (solid && i < 0) colliders.unshift(body); // first of the list: he is put out of them BEFORE the walls and fences, which then have the last word
      else if (!solid && i >= 0) colliders.splice(i, 1);
    }

    // where E would find them: wherever they are out of doors, or — gone in — by a knock
    const free = !engaged && quiet === 0;
    if (free && shown && where === 'door') Object.assign(spot, from(door, 0, 0.5), { kind: settled ? 'talk' : null, radius: settled ? MY_REACH : 0, raise: 1.95 });
    else if (free && shown && !passing) Object.assign(spot, { x: pos.x, z: pos.z, kind: 'talk', radius: MY_REACH, raise: (seated ? 1.25 : 1.75) * size + 0.2 });
    else if (free && !shown && settled) Object.assign(spot, from(door, 0, 0.75), { kind: 'knock', radius: KNOCK, raise: 1.95 });
    else Object.assign(spot, { kind: null, radius: 0 });
  };

  // ---------- what main.js asks of them ----------
  api.where = () => where;
  api.settled = () => plan.length === 0;
  api.at = () => ({ x: pos.x, z: pos.z });
  api.head = (into) => anim.headAt(into);
  api.doorFront = (paces) => from(door, 0, paces);
  api.shown = () => rig.group.visible;
  // how they are found: 'work' at a chore · 'rest' at their ease · 'afoot' on a way · 'within' · 'busy' in the doorway
  // (and, for one who comes to a knock: 'door', stood in the doorway — 'busy' while on the way to it or back)
  api.stance = () => (passing ? 'busy' : !rig.group.visible ? 'within' : where === 'door' ? (plan.length ? 'busy' : 'door') : plan.length ? 'afoot' : where);
  api.seated = () => seated && anim.seat01 > 0.5;
  // Where the two stand for a talk: theirs (where they are), and the guest's — where he stands already, if that
  // will do, else a pace and a half off on the side he came from.
  api.stage = (stance, p) => {
    if (stance === 'door') return { hers: SILL, his: from(door, 0, 1.3), along }; // in the doorway: the guest a pace back off the step
    const hers = { x: pos.x, z: pos.z };
    const far = Math.hypot(p.x - hers.x, p.z - hers.z) || 1;
    let his = { x: p.x, z: p.z };
    if (far < 1.15 || far > 2.3) {
      const off = { x: hers.x + ((p.x - hers.x) / far) * 1.5, z: hers.z + ((p.z - hers.z) / far) * 1.5 };
      if (yard.free(off)) his = off;
    }
    return { hers, his, along };
  };
  api.hails = () => false; // they call to no one
  // spoken to: they stop where they are, whatever they were on the way to, and turn to him (engage() follows, or release())
  api.attend = () => {
    if (where === 'door' && plan.length) return; // on the way to the door for him: they come on
    engaged = true;
    intent.chore = null;
  };
  api.called = () => {};
  // …and come to no knock (main.js answers it for them, from within) — but for one who does (spec.answers)
  api.knock = () => {
    if (!spec.answers || where !== 'within' || plan.length || rig.group.visible) return false;
    answer();
    return true;
  };
  // a talk begins: the work rests, and they give him their eyes…
  api.engage = () => {
    engaged = true;
    doorIdle = 0;
    anim.blink();
    intent.chore = null;
  };
  // …and ends: back to it
  api.release = () => {
    if (!engaged) return;
    engaged = false;
    intent.speak = false;
    quiet = 0.9; // the key that said goodbye is not also a new greeting
    checkIn = 3; // a breath before they think of the hour again
    if (where === 'door') {
      if (plan.length === 0) withdraw(); // the talk in the doorway over: back within
    } else if (plan.length === 0) {
      const s = where === 'rest' ? rest : where === 'work' ? stations[station] : null;
      if (s) plan = [turn(s.facing), takeUp(s)];
    }
  };
  api.speaking = (on) => {
    intent.speak = on;
  };
  api.nod = () => anim.nod();
  api.lit = () => false;
  // kept in, or out at their work, whatever the hour ('in' | 'out'), or given back to the clock (null); `at`: a
  // station to be kept at (its number, or 'rest' for their ease); atOnce sets them there unseen
  api.pin = (to, { atOnce = false, at = null } = {}) => {
    pin = to;
    pinnedAt = to === 'out' ? at : null;
    checkIn = 0;
    if (atOnce) place(wanted());
  };
  // for the smoke suite and the bench
  api.state = () => ({ where, station, stance: api.stance(), settled: plan.length === 0, steps: plan.length, shown: rig.group.visible, seated, seat: anim.seat01, chore: intent.chore, doing: chores.name, into: chores.k, leaf, leafTo, solid, engaged, pin, x: pos.x, z: pos.z, y: rig.group.position.y, facing, afoot, passing });
  api.places = { door, DOOR_OUT, DOORSTEP, SILL, WITHIN, stations, rest };
  api.yard = yard;
  api.rig = rig;
  api.anim = anim;
  return api;
}
