import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { hash2, smoothstep } from '../scene/meshUtils.js';
import { glowSprite } from '../scene/sprites.js';
import { daylight } from '../scene/daylight.js';
import { buildWoman, createWomanAnimator, FIGURE } from './figure.js';
import { createChores } from './chores.js';

// her body's measures, for a chore's hand places (householder.js's own)
const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm, tall: FIGURE.height };

// A woman of the folk at home: a villager with a house of her own, a day of
// her own, and a door that works. The woman of the flax garth (flaxwife.js)
// and the clerk's wife (clerkwife.js) are each one of these, told where she
// lives, what she wears and does, and her hours.
//
// She is in one of three places. On the BENCH by her front door, at her work,
// her door standing ajar behind her. WITHIN, out of sight, her door shut. Or
// in her DOORWAY, come to a knock. She goes between them in plain sight: up
// off the bench, along her own wall, in at her door, which she shuts — and
// out again the same way. Where she ought to be is a matter of the clock
// (outByClock), unless she is pinned (?flaxwife= / ?clerkwife= in|out, the test world).
//
// This file is her body in the world: where she is, how she moves, her door,
// the spot her E-prompt hangs on, what stops a man walking through her. What
// she says is her own talk file; main.js stages a talk between the two.
//
// Her house must mark c.mark('seat') where she sits and c.mark('light') where
// her rushlight burns, and have a live front door (src/scene/cottage.js).
// A seat marked { stands: true } is no seat: she STANDS there at her work
// (`F.chore`, a chore of chores.js — the weaver's daughter spins at her door),
// and everything that says "bench" below means that spot.

// her door's leaf, radians open: shut · ajar, as she leaves it while she sits out · wide, to pass through
const SHUT = 0;
const AJAR = 0.62;
const WIDE = 1.5;
const LEAF_RATE = 2.6; // radians a second

// Is she out on her bench at this moment of the clock, by her hours `F`
// (CONFIG.folk.<her id>)? Pure: the same answer for the same minute, on any
// load. Indoors before she is up, after she is abed, and at her dinner;
// between, the day runs in slots, each out or in by a chance of that day's own
// (`salt` keeps two women's chances apart). Until he has met her (`stranger`)
// she is out all her waking day: a new neighbour should not find only a shut door.
export function outByClock(F, date, stranger = false, salt = 0) {
  const h = date.getHours() + date.getMinutes() / 60;
  if (h < F.up || h >= F.abed) return false;
  if (stranger) return true;
  if (h >= F.dinner[0] && h < F.dinner[1]) return false;
  const slot = Math.floor((h * 60) / F.slot);
  const day = (date.getFullYear() * 12 + date.getMonth()) * 31 + date.getDate();
  return hash2(day + salt, slot) < (h < CONFIG.sky.sunset ? F.outByDay : F.outByNight);
}

function turnToward(from, to, k) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return { facing: from + d * k, left: Math.abs(d) * (1 - k) };
}

// id: hers (her E-spot's, her CONFIG.folk entry's) · house: her house's, if not the same · F: her CONFIG.folk entry · out(date, stranger):
// her hours · look: what she wears and does (figure.js WOMAN_LOOK) · label: what
// her E-spot is called · village: what buildVillage() returned (her seat and her
// door are in its places and doors) · colliders: the world's list (she joins it
// while she is out of doors) · clock(): the moment the game is keeping · pinned:
// 'in' | 'out' to keep her there whatever the hour, or null · stranger(): has he
// yet to meet her?
// asleep(date): is she abed in earnest at this moment — no knock wakes her (absent: never; Mabel has none)
export function createHousewife({ id, house = id, F, out: outAt, asleep: asleepAt = null, look = {}, label, scene, village, terrainHeight, colliders, clock, pinned = null, stranger = () => false }) {
  const seat = village.places[house].seat; // { x, y, z, facing }: the bench, where she sits
  const door = village.doors[house]; // { pivot, swing, x, z, y, facing, w, h, depth, hold }
  const out = { x: Math.sin(door.facing), z: Math.cos(door.facing) }; // the way out of her door
  const along = { x: Math.cos(door.facing), z: -Math.sin(door.facing) }; // along her front wall
  const from = (p, a, o) => ({ x: p.x + along.x * a + out.x * o, z: p.z + along.z * a + out.z * o });
  const wallOut = (p) => (p.x - door.x) * out.x + (p.z - door.z) * out.z; // how far a spot stands out before her front wall

  // the spots she uses
  const SEAT = { x: seat.x, z: seat.z }; // the middle of her bench
  const stands = !!seat.stands; // she stands at her work, there (no bench)
  const choreName = F.chore ?? 'spin';
  // She is built before her spots are named: where she stands to sit down is hers to say (figure.js: her feet stay
  // there while her hips go back onto the seat). The seat's height is taken from the ground her feet are on.
  const rig = buildWoman(look);
  rig.group.name = id;
  const stood = from(SEAT, 0, 0.24);
  const anim = createWomanAnimator(rig, stands ? { chores: createChores(rig, WOMAN_D), seed: hash2(seat.x * 7, seat.z * 13) * 1e4 } : { seatHeight: seat.y - terrainHeight(stood.x, stood.z) });
  scene.add(rig.group);
  const RISEN = stands ? SEAT : from(SEAT, 0, anim.seatBack); // on her feet before the bench — and where she IS, seated on it
  const DOORSTEP = from(door, 0, 0.62); // before her door
  // Her way between the two goes out round the bench's end: straight along the wall, her skirt went through the
  // plank's front edge and the basket on it. (Two marks, well out: past her own knees' place, and past the distaff.)
  const doorward = Math.sign((door.x - SEAT.x) * along.x + (door.z - SEAT.z) * along.z);
  const ROUND = [from(SEAT, doorward * 0.45, 0.5), from(SEAT, doorward * 1.15, 0.5)]; // (0.86 out from her wall)
  const SILL = from(door, 0, 0.04); // on her threshold, where she stands to a caller
  const WITHIN = from(door, 0, -(door.depth + 0.35)); // gone into the dark of the house

  // what is under her feet: the earth, her doorstep, or her own floor
  function footing(p) {
    const o = wallOut(p);
    const ground = terrainHeight(p.x, p.z);
    const aside = Math.abs((p.x - door.x) * along.x + (p.z - door.z) * along.z);
    if (aside > door.w / 2 + 0.25 || o > 0.62) return ground;
    const floor = door.y + (o < 0 ? 0.012 : 0.022); // the threshold · the doorstep stone
    return o < 0.4 ? floor : floor + (ground - floor) * ((o - 0.4) / 0.22);
  }

  // Her light after dark: a rushlight in a cleft stick by her bench while she
  // sits out, and one in her hand when she is on her feet. One small lamp serves
  // both (no shadow, a short reach) — left in the scene unlit by day, so
  // nothing is recompiled when it is first wanted.
  const nip = village.places[house].light;
  const lamp = new THREE.PointLight(0xffb060, 0, 4.6, 2);
  lamp.position.set(nip.x, nip.y, nip.z);
  const wallFlame = new THREE.Group();
  wallFlame.position.set(nip.x, nip.y, nip.z);
  wallFlame.add(new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 5), new THREE.MeshBasicMaterial({ color: 0xffd27a })));
  wallFlame.add(glowSprite(0xffb060, 0.55, 0.55));
  wallFlame.visible = false;
  scene.add(lamp, wallFlame);
  const flameAt = new THREE.Vector3();
  let flicker = 0;

  const pos = { x: WITHIN.x, z: WITHIN.z };
  let facing = seat.facing;
  let where = 'within'; // 'bench' | 'within' | 'door': where she is — or, while a plan is in hand, where she is bound
  let plan = []; // what she is in the middle of: steps, each (dt) => done, the first in hand
  let atBench = false; // on the bench or getting on or off it
  let leaf = SHUT; // her door, radians open
  let leafTo = SHUT;
  const intent = { seat: 0, sew: false, work: false, gaze: null, speak: false, light: false, chore: null }; // (no pace: she measures her own going)
  // at her work, or not: her needle (seated), or her chore (standing)
  const setWork = (on) => {
    if (stands) intent.chore = on ? choreName : null;
    else intent.sew = on;
  };
  const working = () => (stands ? !!intent.chore : intent.sew);
  let speed = 0; // how fast she is going, units a second
  let pin = pinned;
  let engaged = false; // a talk is in hand: she attends to him, and keeps where she is
  let greeted = false;
  let checkIn = 0; // seconds to her next look at the hour
  let glance = 0; // seconds she goes on looking up at him
  let nextGlance = 0;
  let doorIdle = 0;
  let held = false; // stopped on her way by his coming up to her: she waits, turned to him
  let goOn = false; // …but having spoken with him, she finishes what she was about
  let quiet = 0; // seconds after a talk before E will begin another
  let calling = false; // she has called to him: E answers from as far off as he heard it
  let playerFar = Infinity; // how far the player is from her (from her door, while she is within)
  const him = { x: 0, z: 0 }; // where he stands
  const eyes = { x: 0, y: 0, z: 0 }; // his head, for her to look at
  const body = { x: 0, z: 0, r: 0.3 }; // what stops him walking through her
  let solid = false;
  const spot = { id, kind: null, label, x: door.x, z: door.z, radius: 0, raise: 2 };

  const api = {
    spot, // the E-prompt's anchor (world.interactables): kind 'talk' | 'knock' | null says what E would do
    onGreet: null, // () => he has come near her bench for the first time this visit (main.js: a toast)
    onSound: null, // (kind 'creak' | 'shut', vol 0..1) her door, as loud as it is near
  };

  // ---------- her steps ----------

  const sound = (kind) => {
    const vol = Math.min(1, Math.max(0, 1.15 - playerFar / 14));
    if (vol > 0.05) api.onSound?.(kind, vol);
  };
  const now = (fn) => () => {
    fn();
    return true;
  };
  const wait = (seconds) => {
    let t = 0;
    return (dt) => (t += dt) >= seconds;
  };
  const walk = (to) => (dt) => {
    // He has come up to her on her way (out of doors, and not when she is under orders): she stops for him.
    held = !pin && !goOn && !engaged && playerFar < F.notice * 0.75 && wallOut(pos) > 0.5 && wallOut(him) > 0.3;
    if (held || engaged) {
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
    // She turns to her way before she takes it (never sideways), gathers her pace over a step, and slows into her mark.
    const t = turnToward(facing, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6));
    facing = t.facing;
    const square = Math.max(0, Math.cos(Math.min(t.left, Math.PI / 2))) ** 3;
    speed = Math.min(speed + 2.2 * dt, F.pace * square, Math.sqrt(2 * 2.2 * d) + 0.1);
    const step = Math.min(d, speed * dt);
    pos.x += (dx / d) * step;
    pos.z += (dz / d) * step;
    return false;
  };
  const turn = (to) => (dt) => {
    speed = 0;
    const t = turnToward(facing, to, Math.min(1, 3.2 * dt / Math.max(0.2, Math.abs(turnToward(facing, to, 0).left)))); // a steady turn, a step or two to it
    facing = t.facing;
    return t.left < 0.06;
  };
  const swing = (to) => () => {
    leafTo = to;
    return Math.abs(leaf - to) < 0.04;
  };
  const sit = () => (dt) => {
    atBench = true;
    if (stands) return true; // (she stands to her work: there is nothing to sit on)
    intent.seat = 1;
    facing = turnToward(facing, seat.facing, 1 - Math.exp(-dt * 8)).facing;
    return anim.seat01 > 0.985;
  };
  const rise = () => () => {
    intent.seat = 0;
    if (anim.seat01 > 0.015) return false;
    atBench = false;
    return true;
  };

  // her door, drawn as it stands (as open as she has it — or anyone else of her house: village.js shareDoor)
  const drawLeaf = () => door.hold(id, leaf);

  function appear(at, turned, work) {
    pos.x = at.x;
    pos.z = at.z;
    facing = turned;
    Object.assign(intent, { seat: 0, sew: false, chore: null, work: stands ? false : work, light: daylight.night > 0.5 });
    speed = 0;
    anim.reset(intent);
    rig.group.visible = true;
  }
  function vanish() {
    rig.group.visible = false;
    intent.work = false;
  }

  // out of the house, to her bench, her work with her
  function comeOut() {
    where = 'bench';
    plan = [
      swing(WIDE),
      now(() => appear(WITHIN, door.facing, true)),
      walk(SILL),
      walk(DOORSTEP),
      now(() => (leafTo = AJAR)), // pulled to behind her, and left ajar for the air
      walk(ROUND[1]),
      walk(ROUND[0]),
      walk(RISEN),
      turn(seat.facing),
      sit(),
      now(() => setWork(true)),
    ];
  }
  // off the bench and in at her door, which she shuts behind her
  function goIn() {
    where = 'within';
    plan = [now(() => setWork(false)), wait(0.6), rise(), now(() => (leafTo = WIDE)), walk(ROUND[0]), walk(ROUND[1]), walk(DOORSTEP), walk(SILL), walk(WITHIN), now(vanish), swing(SHUT)];
  }
  // to her doorway: someone has knocked (after she is abed it takes her longer)
  function answer() {
    where = 'door';
    doorIdle = 0;
    const h = clock().getHours();
    plan = [wait(h >= F.abed || h < 5 ? 2 : 0.9), swing(WIDE), now(() => appear(WITHIN, door.facing, false)), walk(SILL), turn(door.facing)];
  }
  // …and back within, the door shut after her
  function withdraw() {
    where = 'within';
    plan = [turn(door.facing + Math.PI), walk(WITHIN), now(vanish), swing(SHUT)];
  }

  // set down where she belongs with nothing to watch: at a load, or pinned there at once
  function place(outside) {
    plan = [];
    engaged = false;
    if (outside) {
      where = 'bench';
      atBench = true;
      appear(RISEN, seat.facing, true);
      intent.seat = stands ? 0 : 1;
      setWork(true);
      anim.reset(intent);
      leaf = leafTo = AJAR;
    } else {
      where = 'within';
      atBench = false;
      pos.x = WITHIN.x;
      pos.z = WITHIN.z;
      vanish();
      leaf = leafTo = SHUT;
    }
    drawLeaf();
    checkIn = 1.5;
  }
  const wanted = () => (pin ? pin === 'out' : outAt(clock(), stranger()));
  place(wanted());

  // ---------- each step of the world ----------

  // p: the player's position (x, y, z)
  api.update = function update(dt, p) {
    const settled = plan.length === 0;
    him.x = p.x;
    him.z = p.z;
    held = false;
    quiet = Math.max(0, quiet - dt);
    playerFar = where === 'within' && settled ? Math.hypot(p.x - door.x, p.z - door.z) : Math.hypot(p.x - pos.x, p.z - pos.z);

    // is it time she was somewhere else? Not while he is with her (unless she is pinned: that is an order)
    if (settled && !engaged) {
      checkIn -= dt;
      if (where === 'door') {
        doorIdle += dt;
        if (doorIdle > 5) withdraw(); // nobody spoke: she goes back in
      } else if (checkIn <= 0) {
        checkIn = 1.5;
        const company = !pin && playerFar < F.company;
        if (wanted() && where === 'within' && !company) comeOut();
        else if (!wanted() && where === 'bench' && !company) goIn();
      }
    }

    // the step in hand (and any that are done as soon as begun)
    while (plan.length && plan[0](dt)) plan.shift();
    if (!plan.length) goOn = false;

    // her door
    if (leaf !== leafTo) {
      const d = leafTo - leaf;
      leaf += Math.sign(d) * Math.min(Math.abs(d), LEAF_RATE * dt);
    }
    const moved = drawLeaf(); // 'creak' once, as it leaves its frame · 'shut' as it meets it
    if (moved) sound(moved);

    // where she is (on the bench, still where she stood to sit down: her feet do not move for it)
    rig.group.position.set(pos.x, footing(pos), pos.z);
    anim.dim((-wallOut(pos) - 0.1) / 0.7); // going in at her door she takes on the dark of the house
    rig.group.rotation.y = facing;

    // her eyes: on him through a talk; else, at her work, she looks up as he comes and now and then after
    eyes.x = p.x;
    eyes.y = p.y + 1.32;
    eyes.z = p.z;
    const sees = rig.group.visible && playerFar < F.notice && wallOut(p) > 0.3;
    if (sees && where === 'bench' && plan.length === 0) {
      if (!greeted) {
        greeted = true;
        glance = 2.6;
        anim.blink(); // (her eyes come up to him)
        anim.nod();
        api.onGreet?.();
      }
      nextGlance -= dt;
      if (nextGlance <= 0) {
        glance = Math.max(glance, 1.5);
        nextGlance = 5 + Math.random() * 4;
      }
    }
    glance = Math.max(0, glance - dt);
    intent.gaze = engaged || held || (sees && (glance > 0 || where === 'door')) ? eyes : null;
    // after dark she has a light by her: in the nip on her wall while she sits, in her hand on her feet
    const dark = smoothstep(daylight.night, 0.3, 0.75);
    const seated = atBench && (stands ? plan.length === 0 : anim.seat01 > 0.5); // (at her place: her light is in the nip on the wall)
    intent.light = dark > 0.05 && !seated;
    if (rig.group.visible) anim.update(dt, intent);
    wallFlame.visible = rig.group.visible && seated && dark > 0.05;
    flicker += dt;
    const flare = 1 + Math.sin(flicker * 11.3) * 0.08 + Math.sin(flicker * 27.1) * 0.05;
    if (rig.group.visible && dark > 0.05) {
      if (seated) {
        lamp.position.set(nip.x, nip.y, nip.z);
      } else {
        rig.flame.updateWorldMatrix(true, false);
        lamp.position.copy(flameAt.setFromMatrixPosition(rig.flame.matrixWorld));
      }
      lamp.intensity = 1.9 * dark * flare;
      wallFlame.scale.setScalar(flare);
    } else {
      lamp.intensity = 0;
    }

    // What stops him: her, while she is out of doors (her own wall does, in her doorway). Coming out she takes up
    // her room by degrees — full size all at once, she threw a man stood on her doorstep a third of a pace.
    const out_ = rig.group.visible && wallOut(pos) > 0;
    body.r = 0.3 * Math.min(1, Math.max(0, wallOut(pos) / 0.5));
    if (out_) {
      body.x = pos.x - out.x * 0.12 * anim.seat01; // seated, her hips are behind her feet
      body.z = pos.z - out.z * 0.12 * anim.seat01;
    }
    if (out_ !== solid) {
      solid = out_;
      const i = colliders.indexOf(body);
      if (solid && i < 0) colliders.push(body);
      else if (!solid && i >= 0) colliders.splice(i, 1);
    }

    // where E would find her: on her bench, stopped on her way, or — the door shut — by a knock
    const free = !engaged && quiet === 0;
    const reach = calling ? F.callGone ?? F.reach : F.reach;
    if (free && plan.length === 0 && where === 'bench') Object.assign(spot, from(SEAT, 0, 0.45), { kind: 'talk', radius: reach, raise: 1.6 });
    else if (free && held) Object.assign(spot, { x: pos.x, z: pos.z, kind: 'talk', radius: reach, raise: 1.85 });
    else if (free && plan.length === 0 && where === 'door') Object.assign(spot, from(door, 0, 0.5), { kind: 'talk', radius: F.reach, raise: 1.95 });
    else if (free && plan.length === 0 && where === 'within') Object.assign(spot, from(door, 0, 0.75), { kind: 'knock', radius: F.knock, raise: 1.95 });
    else Object.assign(spot, { kind: null, radius: 0 });
  };

  // ---------- what main.js asks of her ----------

  api.where = () => where;
  api.settled = () => plan.length === 0;
  api.at = () => ({ x: pos.x, z: pos.z });
  api.head = (into) => anim.headAt(into); // her head, in the world
  // a spot so many paces straight out before her door
  api.doorFront = (paces) => from(door, 0, paces);
  // how he finds her: 'bench' seated at her work · 'afoot' stopped on her way · 'door' in her doorway · 'within' · 'busy' in between
  api.stance = () => (held ? 'afoot' : plan.length ? 'busy' : where);
  // Where the two of them stand for a talk, by how it begins ('bench' | 'afoot' | 'door' — a knock is 'door'):
  // her (where she is, or will be) and him (the guest's place — or where he stands already, if that will do).
  api.stage = (stance, p) => {
    const hers = stance === 'door' ? SILL : stance === 'bench' ? SEAT : { x: pos.x, z: pos.z };
    const far = Math.hypot(p.x - hers.x, p.z - hers.z);
    let his = stance === 'door' ? from(door, 0, 1.25) : stance === 'bench' ? from(SEAT, -0.3, 1.8) : { x: hers.x + ((p.x - hers.x) / (far || 1)) * 1.5, z: hers.z + ((p.z - hers.z) / (far || 1)) * 1.5 };
    // he may stay where he is if he is before her, and neither on top of her nor across the green
    const before = stance === 'afoot' || (wallOut(p) > wallOut(hers) + 0.9 && Math.abs((p.x - hers.x) * along.x + (p.z - hers.z) * along.z) < 1.1);
    if (before && far > 1.2 && far < 2.3) his = { x: p.x, z: p.z };
    // (met on her way, his place is wherever he came at her from: never nearer her wall than a man can stand)
    if (stance === 'afoot' && wallOut(his) < 0.8) his = from(his, 0, 0.8 - wallOut(his));
    return { hers, his, along };
  };
  // Would she speak to a man standing at p, `within` units off? At her work or stopped on her way, and he before her house.
  api.hails = (p, within) => (held || (where === 'bench' && plan.length === 0)) && !engaged && wallOut(p) > 0.9 && Math.hypot(p.x - pos.x, p.z - pos.z) < within;
  // she has called to him (or her call has lapsed): while it stands, E answers from as far off as he heard it
  api.called = (on) => {
    calling = on;
  };
  // the smoke suite moves her hour without the sky's (a test's only)
  api.setClock = (fn) => {
    clock = fn;
  };
  // asleep in her bed: a knock goes unanswered (main.js raps and says so)
  api.asleep = () => where === 'within' && plan.length === 0 && !!asleepAt?.(clock());
  // he has knocked: she comes to her door (false: she is not within to hear it, or is asleep)
  api.knock = () => {
    if (api.asleep()) return false;
    if (where !== 'within' || plan.length) return false;
    answer();
    return true;
  };
  // a talk begins: her needle rests and she gives him her eyes…
  api.engage = () => {
    engaged = true;
    anim.blink();
    setWork(false);
    doorIdle = 0;
  };
  // …and ends: back to her work, on her way — or, from her doorway, back within
  api.release = () => {
    if (!engaged) return;
    engaged = false;
    intent.speak = false;
    quiet = 0.9; // the key that said goodbye is not also a new greeting
    goOn = plan.length > 0; // stopped on her way: she finishes it now, though he stands there yet
    checkIn = 4; // a breath before she thinks of the hour again
    if (where === 'bench' && atBench) setWork(true);
    else if (where === 'door' && plan.length === 0) withdraw();
  };
  api.speaking = (on) => {
    intent.speak = on;
  };
  api.nod = () => anim.nod();
  api.lit = () => lamp.intensity > 0; // her rushlight is burning (by how far the sun is down, not by the hour)
  // kept in or out whatever the hour ('in' | 'out'), or given back to the clock (null); atOnce sets her there unseen
  api.pin = (to, { atOnce = false } = {}) => {
    pin = to;
    checkIn = 0;
    if (atOnce) place(wanted());
  };
  // for the smoke suite
  api.state = () => ({ lamp: lamp.intensity, where, stance: api.stance(), held, settled: plan.length === 0, steps: plan.length, shown: rig.group.visible, seat: anim.seat01, leaf, leafTo, solid, engaged, pin, sewing: working(), chore: intent.chore, stands, stitch: anim.stitch(), x: pos.x, z: pos.z, y: rig.group.position.y, facing });
  api.places = { SEAT, RISEN, ROUND, DOORSTEP, SILL, WITHIN, door, seat };
  api.rig = rig;
  api.lights = [lamp, wallFlame]; // what of her stands outside her rig (Martia's hide: main.js homeExtras)

  return api;
}
