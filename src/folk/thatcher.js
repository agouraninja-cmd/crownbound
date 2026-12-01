import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { smoothstep } from '../scene/meshUtils.js';
import { buildMan, createManAnimator, MAN } from './man.js';

// The thatcher, by the field lane: the second of the folk. His house is
// src/scene/houses/thatcher.js, whose front slope he is new-laying a course a
// day; this file is his body in the world — where he is, how he gets there,
// his door, the spot his E-prompt hangs on, what stops a man walking into him.
// What he says is thatcherTalk.js; main.js stages a talk.
//
// He is in one of four places: UP his ladders at work on the roof; on his
// STOOL at the door of an evening, pointing spars; WITHIN, his door shut; or in
// his DOORWAY, come to a knock. Between them he walks, and climbs — rung by
// rung, up the short ladder stood at the eave and on up the one that lies on
// the thatch. While at work he comes down now and then for another yealm from
// the stack at the corner, and carries it up on his shoulder. Where he ought
// to be is the clock's (thatcherWants), unless he is pinned (?thatcher=, the
// test world). Once the roof is done there are no ladders: by day he sits at
// his spars.

const T = CONFIG.folk.thatcher;
const SHUT = 0;
const AJAR = 0.55;
const WIDE = 1.5;
const LEAF_RATE = 2.6;
const STAND_HIP = MAN.hip - 0.025; // how high the animator holds his hips, standing (man.js)

// Where he ought to be at this moment of the clock: 'roof' · 'stool' · 'within'.
// Pure. done: the roof is finished (no ladders: by day he is at his spars).
export function thatcherWants(date, done = false) {
  const h = date.getHours() + date.getMinutes() / 60;
  if (h < T.up || h >= T.abed) return 'within';
  if (h < T.down) return done ? 'stool' : 'roof';
  return 'stool';
}

function turnToward(from, to, k) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return { facing: from + d * k, left: Math.abs(d) * (1 - k) };
}

// village: what buildVillage() returned (his door and his marks are in it) ·
// colliders: the world's list (he joins it on the ground out of doors) ·
// clock(): the moment the game is keeping · pinned: 'roof' | 'stool' | 'in'
// to keep him there whatever the hour, or null
export function createThatcher({ scene, village, terrainHeight, colliders, clock, pinned = null }) {
  const P = village.places.thatcher;
  const door = village.doors.thatcher;
  const out = { x: Math.sin(door.facing), z: Math.cos(door.facing) }; // out of his front
  const along = { x: Math.cos(door.facing), z: -Math.sin(door.facing) };
  const from = (p, a, o) => ({ x: p.x + along.x * a + out.x * o, z: p.z + along.z * a + out.z * o });
  const wallOut = (p) => (p.x - door.x) * out.x + (p.z - door.z) * out.z; // how far a spot stands out before his front wall
  const faceIn = door.facing + Math.PI;
  const done = !P.lowFoot; // the roof finished: no ladders

  const rig = buildMan();
  rig.group.name = 'thatcher';
  const stoolTop = P.stool.y - terrainHeight(P.stool.x, P.stool.z);
  const anim = createManAnimator(rig, { seatHeight: stoolTop, seed: 1250 });
  scene.add(rig.group);

  // ---------- his places ----------
  const DOORSTEP = from(door, 0, 0.62);
  const SILL = from(door, 0, 0.04);
  const WITHIN = from(door, 0, -(door.depth + 0.35));
  const SEAT = from(P.stool, 0, anim.seatBack); // where his feet are, sat on his stool
  const STACK = from(P.stack, 0, 0.42); // where he stands to take up a yealm (the stack's near end, before him)
  const LANE = 0.95; // how far out before his wall he walks the front of the house, clear of what stands along it
  const lane = (p) => from(p, 0, Math.max(0, LANE - wallOut(p))); // the same spot brought out onto that line

  // The ladders, as one climb: the short one at the eave and the long one on
  // the thatch, their rungs in the world, lowest first; and the line his hips
  // keep as they rise (they stand back from the rungs, as a climber's do).
  const V = (p) => new THREE.Vector3(p.x, p.y, p.z);
  let rungs = [];
  let BASE = null; // where he stands at the foot of it, on the ground
  let Y0 = 0; // his hips' height, stood there
  let YWORK = 0; // …and at work on the roof
  let ladder = null; // what the animator is told of it
  if (!done) {
    const run = (a, b, ts) => ts.map((t) => V(a).lerp(V(b), t));
    rungs = [...run(P.lowFoot, P.lowHead, P.lowFoot.rungs), ...run(P.roofFoot, P.roofHead, P.roofFoot.rungs)].sort((a, b) => a.y - b.y);
    BASE = from(P.lowFoot, 0, 0.34);
    Y0 = terrainHeight(BASE.x, BASE.z) + STAND_HIP;
    YWORK = Math.min(P.work.y - 0.36, P.roofHead.y - 0.2);
    ladder = { rungs, across: new THREE.Vector3(along.x, 0, along.z), out: new THREE.Vector3(out.x, 0, out.z) };
  }
  // the spot on a ladder's line at height y (its rails' middle)
  const onLine = (a, b, y) => {
    const t = Math.max(0, Math.min(1, (y - a.y) / (b.y - a.y)));
    return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
  };
  // where his feet-on-the-ground spot (the group) stands for hips at height y, and how far he leans in
  const hipLine = (y) => {
    const feet = y - 0.52;
    const lo = onLine(P.lowFoot, P.lowHead, feet);
    const hi = onLine(P.roofFoot, P.roofHead, feet);
    const k = smoothstep(feet, P.lowHead.y - 0.4, P.lowHead.y + 0.05);
    const x = lo.x + out.x * 0.34 + (hi.x + out.x * 0.24 - lo.x - out.x * 0.34) * k;
    const z = lo.z + out.z * 0.34 + (hi.z + out.z * 0.24 - lo.z - out.z * 0.34) * k;
    return { x, z, lean: 0.16 + 0.36 * k };
  };

  // what is under his feet: the earth, his doorstep, or his own floor
  function footing(p) {
    const o = wallOut(p);
    const ground = terrainHeight(p.x, p.z);
    const aside = Math.abs((p.x - door.x) * along.x + (p.z - door.z) * along.z);
    if (aside > door.w / 2 + 0.25 || o > 0.62) return ground;
    const floor = door.y + (o < 0 ? 0.012 : 0.022);
    return o < 0.4 ? floor : floor + (ground - floor) * ((o - 0.4) / 0.22);
  }

  // ---------- his state ----------
  const pos = { x: WITHIN.x, z: WITHIN.z };
  let facing = door.facing;
  let hipY = null; // on a ladder: his hips' height (null: on his feet on the ground)
  let lean = null;
  let where = 'within'; // 'roof' | 'stool' | 'within' | 'door' — where he is, or is bound
  let plan = [];
  let leaf = SHUT;
  let leafTo = SHUT;
  let pin = pinned;
  let engaged = false;
  let held = false;
  let goOn = false;
  let quiet = 0;
  let calling = false;
  let comingDown = false; // called down off the roof to talk: he is on his way…
  let expecting = 0; // …and, come down, waits this many seconds more for the man who called before he goes back up
  let checkIn = 0;
  let doorIdle = 0;
  let tripIn = T.trip[0] + Math.random() * (T.trip[1] - T.trip[0]); // seconds of work before he goes down for another yealm
  let greeted = false;
  let glance = 0;
  let nextGlance = 0;
  let playerFar = Infinity;
  const intent = { ladder: null, lean: null, work: null, carry: false, stoop: null, seat: 0, spars: false, gaze: null, speak: false };
  const him = { x: 0, z: 0 };
  const eyes = { x: 0, y: 0, z: 0 };
  const work = done ? null : { at: V(P.work), from: V(P.burden) };
  const body = { x: 0, z: 0, r: 0.3 };
  let solid = false;
  const spot = { id: 'thatcher', kind: null, label: 'the thatcher', x: door.x, z: door.z, radius: 0, raise: 2 };

  const api = {
    spot, // the E-prompt's anchor (world.interactables): kind 'talk' | 'knock' | null
    onGreet: null, // () => he has looked up at a man come near, the first time this visit
    onSound: null, // (kind 'creak' | 'shut' | 'rustle', vol) his door, the straw going on
  };
  const sound = (kind) => {
    const vol = Math.min(1, Math.max(0, 1.15 - playerFar / 14));
    if (vol > 0.05) api.onSound?.(kind, vol);
  };

  // ---------- his steps ----------
  const now = (fn) => () => (fn(), true);
  const wait = (seconds) => {
    let t = 0;
    return (dt) => (t += dt) >= seconds;
  };
  let speed = 0;
  const walk = (to) => (dt) => {
    held = !pin && !goOn && !engaged && !comingDown && hipY === null && where !== 'within' && playerFar < T.reach && wallOut(pos) > 0.4 && wallOut(him) > 0.3;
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
    const t = turnToward(facing, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6));
    facing = t.facing;
    const square = Math.max(0, Math.cos(Math.min(t.left, Math.PI / 2))) ** 3;
    speed = Math.min(speed + 2.4 * dt, T.pace * square, Math.sqrt(2 * 2.4 * d) + 0.1);
    const step = Math.min(d, speed * dt);
    pos.x += (dx / d) * step;
    pos.z += (dz / d) * step;
    return false;
  };
  const turn = (to) => (dt) => {
    speed = 0;
    const t = turnToward(facing, to, Math.min(1, (3.2 * dt) / Math.max(0.2, Math.abs(turnToward(facing, to, 0).left))));
    facing = t.facing;
    return t.left < 0.06;
  };
  const swing = (to) => () => {
    leafTo = to;
    return Math.abs(leaf - to) < 0.04;
  };
  // up or down the ladders to hips at height y (Y0: off them, onto the ground at their foot)
  const climb = (y, rate = T.climb) => (dt) => {
    if (hipY === null) hipY = Y0;
    facing = turnToward(facing, faceIn, 1 - Math.exp(-dt * 8)).facing;
    const d = y - hipY;
    hipY += Math.sign(d) * Math.min(Math.abs(d), rate * dt);
    if (Math.abs(y - hipY) > 1e-4) return false;
    if (y === Y0) {
      hipY = null; // stepped off onto the ground
      lean = null;
    }
    return true;
  };
  const sit = () => () => {
    intent.seat = 1;
    return anim.seat01 > 0.985;
  };
  const rise = () => () => {
    intent.seat = 0;
    intent.spars = false;
    return anim.seat01 < 0.015;
  };
  const stoop = (p) => {
    let t = 0;
    return (dt) => {
      t += dt;
      intent.stoop = t < 1.3 ? p : null;
      if (t > 0.75) intent.carry = true; // the yealm up onto his shoulder
      return t > 1.8;
    };
  };

  const drawLeaf = () => {
    door.pivot.rotation.y = door.swing * leaf;
  };
  function appear(at, turned) {
    pos.x = at.x;
    pos.z = at.z;
    facing = turned;
    hipY = null;
    Object.assign(intent, { seat: 0, spars: false, carry: false, stoop: null, work: null });
    speed = 0;
    anim.reset({});
    rig.group.visible = true;
  }
  function vanish() {
    rig.group.visible = false;
  }

  // ---------- his ways from one place to another ----------
  const upTheLadder = () => [walk(lane(BASE)), walk(BASE), turn(faceIn), climb(YWORK), now(() => (tripIn = T.trip[0] + Math.random() * (T.trip[1] - T.trip[0])))];
  const offTheLadder = (rate) => [now(() => (intent.work = null)), climb(Y0, rate), walk(lane(BASE))];
  const toStool = () => [walk(lane(SEAT)), walk(SEAT), turn(door.facing), sit(), now(() => (intent.spars = true))];
  const offStool = () => [rise(), walk(lane(SEAT))];
  const inAtDoor = () => [now(() => (leafTo = WIDE)), walk(lane(DOORSTEP)), walk(DOORSTEP), walk(SILL), walk(WITHIN), now(vanish), swing(SHUT)];
  const outAtDoor = () => [swing(WIDE), now(() => appear(WITHIN, door.facing)), walk(SILL), walk(DOORSTEP), now(() => (leafTo = AJAR)), walk(lane(DOORSTEP))];

  // a plan from where he is to where he is wanted
  function goTo(to) {
    const steps = [];
    if (where === 'roof') steps.push(...offTheLadder());
    else if (where === 'stool') steps.push(...offStool());
    else if (where === 'door') steps.push(turn(door.facing + Math.PI), walk(WITHIN), now(vanish), swing(SHUT));
    if (where === 'within' || where === 'door') {
      if (to !== 'within') steps.push(...outAtDoor());
    } else if (to === 'within') steps.push(...inAtDoor());
    if (to === 'roof') steps.push(...upTheLadder());
    else if (to === 'stool') steps.push(...toStool());
    where = to;
    plan = steps;
  }
  // down for another yealm, and back up with it on his shoulder
  function trip() {
    plan = [
      ...offTheLadder(),
      walk(lane(STACK)),
      walk(STACK),
      turn(faceIn),
      stoop(V(P.stack)),
      walk(lane(BASE)),
      walk(BASE),
      turn(faceIn),
      climb(YWORK),
      now(() => {
        intent.carry = false; // hung on the burden with the rest
        sound('rustle');
        tripIn = T.trip[0] + Math.random() * (T.trip[1] - T.trip[0]);
      }),
    ];
  }
  // to his doorway: someone has knocked
  function answer() {
    where = 'door';
    doorIdle = 0;
    const h = clock().getHours();
    plan = [wait(h >= T.abed || h < 5 ? 2.2 : 1), swing(WIDE), now(() => appear(WITHIN, door.facing)), walk(SILL), turn(door.facing)];
  }
  function withdraw() {
    where = 'within';
    plan = [turn(door.facing + Math.PI), walk(WITHIN), now(vanish), swing(SHUT)];
  }

  // set down where he belongs, unseen: at a load, or pinned there at once
  function place(to) {
    plan = [];
    engaged = false;
    comingDown = false;
    Object.assign(intent, { seat: 0, spars: false, carry: false, stoop: null, work: null });
    where = to;
    if (to === 'roof') {
      appear(BASE, faceIn);
      hipY = YWORK;
      leaf = leafTo = AJAR;
    } else if (to === 'stool') {
      appear(SEAT, door.facing);
      Object.assign(intent, { seat: 1, spars: true });
      leaf = leafTo = AJAR;
    } else {
      pos.x = WITHIN.x;
      pos.z = WITHIN.z;
      hipY = null;
      vanish();
      leaf = leafTo = SHUT;
    }
    drawLeaf();
    position();
    anim.reset({ seat: intent.seat, spars: intent.spars, ladder: hipY !== null ? ladder : null, work: where === 'roof' ? work : null });
    checkIn = 1.5;
  }
  const wanted = () => {
    const w = pin ? (pin === 'in' ? 'within' : pin) : thatcherWants(clock(), done);
    return done && w === 'roof' ? 'stool' : w;
  };

  // the group stood where he is: on the ground, or on the ladders by his hips' height
  function position() {
    if (hipY !== null) {
      const h = hipLine(hipY);
      pos.x = h.x;
      pos.z = h.z;
      lean = h.lean;
      rig.group.position.set(h.x, hipY - STAND_HIP, h.z);
    } else {
      rig.group.position.set(pos.x, footing(pos), pos.z);
    }
    rig.group.rotation.y = facing;
  }
  place(wanted());

  // ---------- each step of the world ----------
  api.update = function update(dt, p) {
    him.x = p.x;
    him.z = p.z;
    held = false;
    quiet = Math.max(0, quiet - dt);
    expecting = Math.max(0, expecting - dt);
    const settled = plan.length === 0;
    playerFar = where === 'within' && settled ? Math.hypot(p.x - door.x, p.z - door.z) : Math.hypot(p.x - pos.x, p.z - pos.z);

    if (settled && !engaged && !comingDown) {
      checkIn -= dt;
      if (where === 'door') {
        doorIdle += dt;
        if (doorIdle > 5) withdraw();
      } else if (checkIn <= 0) {
        checkIn = 1.5;
        const company = !pin && playerFar < T.company;
        const w = wanted();
        if (w !== where && !company) goTo(w);
        else if (where === 'roof' && hipY === null && !plan.length && expecting <= 0) plan = upTheLadder(); // come down to talk, and nobody did: back up
      }
      // at work up there: now and then down for another yealm
      if (where === 'roof' && plan.length === 0 && hipY !== null && (tripIn -= dt) <= 0) trip();
    }

    while (plan.length && plan[0](dt)) plan.shift();
    if (!plan.length) goOn = false;
    if (comingDown && !plan.length) comingDown = false;

    // Come down to talk, or in a talk on his feet out of doors: he turns his whole body to the man — off his
    // ladder he stands turned to it, and his head alone cannot reach round that far (man.js gives up the look).
    const waiting = where === 'roof' && hipY === null && expecting > 0;
    if ((engaged || waiting) && !plan.length && hipY === null && anim.seat01 < 0.1 && where !== 'door' && playerFar > 0.3) {
      facing = turnToward(facing, Math.atan2(him.x - pos.x, him.z - pos.z), 1 - Math.exp(-dt * 5)).facing;
    }

    // his door
    if (leaf !== leafTo) {
      const was = leaf;
      const d = leafTo - leaf;
      leaf += Math.sign(d) * Math.min(Math.abs(d), LEAF_RATE * dt);
      if (was < 0.02 && leaf >= 0.02) sound('creak');
      if (leaf === leafTo && leaf === SHUT) sound('shut');
      drawLeaf();
    }

    position();
    anim.dim((-wallOut(pos) - 0.1) / 0.7);

    // at work: on the roof at his height with nothing else in hand
    const atWork = where === 'roof' && plan.length === 0 && hipY !== null && !engaged && !comingDown;
    intent.work = atWork ? work : null;
    intent.ladder = hipY !== null ? ladder : null;
    intent.lean = hipY !== null ? lean : null;

    // his eyes: on him through a talk; at work, he looks down at a man come near, now and then
    eyes.x = p.x;
    eyes.y = p.y + 1.32;
    eyes.z = p.z;
    const sees = rig.group.visible && playerFar < T.notice && wallOut(p) > 0.3;
    if (sees && plan.length === 0 && (where === 'roof' || where === 'stool')) {
      if (!greeted) {
        greeted = true;
        glance = 2.4;
        anim.nod();
        api.onGreet?.();
      }
      nextGlance -= dt;
      if (nextGlance <= 0) {
        glance = Math.max(glance, 1.4);
        nextGlance = 6 + Math.random() * 5;
      }
    }
    glance = Math.max(0, glance - dt);
    intent.gaze = engaged || held || calling || (sees && (glance > 0 || where === 'door')) ? eyes : null;
    if (rig.group.visible) anim.update(dt, intent);

    // what stops him: the man himself, on the ground out of doors (the ladder's own block covers its foot)
    const out_ = rig.group.visible && hipY === null && wallOut(pos) > 0;
    body.r = 0.3 * Math.min(1, Math.max(0, wallOut(pos) / 0.5));
    if (out_) {
      body.x = pos.x - out.x * 0.1 * anim.seat01;
      body.z = pos.z - out.z * 0.1 * anim.seat01;
    }
    if (out_ !== solid) {
      solid = out_;
      const i = colliders.indexOf(body);
      if (solid && i < 0) colliders.push(body);
      else if (!solid && i >= 0) colliders.splice(i, 1);
    }

    // where E would find him: up his ladder (asked at its foot), on his stool, stopped on his way, or by a knock
    const free = !engaged && quiet === 0 && !comingDown;
    const reach = calling ? T.callGone : T.reach;
    if (free && where === 'roof' && hipY !== null) Object.assign(spot, from(BASE, 0, 0.5), { kind: 'talk', radius: reach + (calling ? 0 : 0.6), raise: 2.1 });
    else if (free && plan.length === 0 && where === 'stool') Object.assign(spot, from(SEAT, 0, 0.45), { kind: 'talk', radius: reach, raise: 1.6 });
    else if (free && held) Object.assign(spot, { x: pos.x, z: pos.z, kind: 'talk', radius: reach, raise: 1.9 });
    else if (free && plan.length === 0 && where === 'door') Object.assign(spot, from(door, 0, 0.5), { kind: 'talk', radius: T.reach, raise: 1.95 });
    else if (free && plan.length === 0 && where === 'within') Object.assign(spot, from(door, 0, 0.75), { kind: 'knock', radius: T.knock, raise: 1.95 });
    else Object.assign(spot, { kind: null, radius: 0 });
  };

  // ---------- what main.js asks of him ----------
  api.where = () => where;
  api.settled = () => plan.length === 0;
  api.at = () => ({ x: pos.x, z: pos.z });
  api.up = () => hipY !== null; // on his ladders
  api.head = (into) => anim.headAt(into);
  api.doorFront = (paces) => from(door, 0, paces);
  // how he is found: 'roof' up his ladders · 'ground' come down off them, at their foot · 'stool' at his spars ·
  // 'afoot' stopped on his way · 'door' · 'within' · 'busy'
  api.stance = () => (held ? 'afoot' : plan.length ? 'busy' : where === 'roof' ? (hipY !== null ? 'roof' : 'ground') : where);
  // Called down to talk: off the ladders, to stand at their foot turned to the man who called (false: he is not up).
  api.comeDown = () => {
    if (where !== 'roof' || hipY === null) return false;
    comingDown = true;
    expecting = 20;
    plan = [...offTheLadder(T.climb * 1.5), walk(BASE)];
    return true;
  };
  // Where the two of them stand for a talk ('ground' after coming down | 'stool' | 'afoot' | 'door'): his place, and
  // the guest's (or where he stands already, if that will do).
  api.stage = (stance, p) => {
    const his_ = stance === 'door' ? SILL : stance === 'stool' ? from(SEAT, 0, -anim.seatBack) : stance === 'ground' ? BASE : { x: pos.x, z: pos.z };
    const far = Math.hypot(p.x - his_.x, p.z - his_.z);
    // (the guest's places keep clear of the field gate's plough, which is laid by just out before his house)
    let guest = stance === 'door' ? from(door, 0, 1.3) : stance === 'stool' ? from(P.stool, 0.9, 1.3) : stance === 'ground' ? from(his_, -0.9, 0.9) : from(his_, 0, 1.45);
    const before = wallOut(p) > wallOut(his_) + 0.8 && Math.abs((p.x - his_.x) * along.x + (p.z - his_.z) * along.z) < 1.2;
    if (before && far > 1.2 && far < 2.4) guest = { x: p.x, z: p.z };
    if (stance === 'afoot') guest = { x: his_.x + ((p.x - his_.x) / (far || 1)) * 1.45, z: his_.z + ((p.z - his_.z) / (far || 1)) * 1.45 };
    if (wallOut(guest) < 1.0) guest = from(guest, 0, 1.0 - wallOut(guest));
    return { hers: his_, his: guest, along };
  };
  // would he speak to a man at p, `within` off? Up at his work, on his stool, or stopped; the man before his house.
  api.hails = (p, within) => {
    if (engaged || comingDown || plan.length) return held && Math.hypot(p.x - pos.x, p.z - pos.z) < within;
    if (where !== 'roof' && where !== 'stool') return false;
    const at = where === 'roof' ? BASE : pos;
    return wallOut(p) > 0.9 && Math.hypot(p.x - at.x, p.z - at.z) < within;
  };
  api.called = (on) => {
    calling = on;
  };
  api.knock = () => {
    if (where !== 'within' || plan.length) return false;
    answer();
    return true;
  };
  api.engage = () => {
    engaged = true;
    expecting = 0;
    anim.blink();
    intent.spars = false;
    intent.work = null;
    doorIdle = 0;
  };
  // …and the talk over: back to his spars, back up his ladder, on his way — or, from his doorway, back within
  api.release = () => {
    if (!engaged) return;
    engaged = false;
    intent.speak = false;
    quiet = 0.9;
    goOn = plan.length > 0;
    checkIn = 4;
    if (where === 'stool' && anim.seat01 > 0.5) intent.spars = true;
    else if (where === 'door' && plan.length === 0) withdraw();
    else if (where === 'roof' && hipY === null && plan.length === 0) {
      plan = [wait(1.2), ...upTheLadder()]; // a breath, and back up — though the man stands there yet
      goOn = true;
    }
  };
  api.speaking = (on) => {
    intent.speak = on;
  };
  api.nod = () => anim.nod();
  api.pin = (to, { atOnce = false } = {}) => {
    pin = to;
    checkIn = 0;
    if (atOnce) place(wanted());
  };
  api.done = done;
  // down for a yealm now, not in a minute (the smoke suite, the bench): false unless he is up at his work
  api.fetch = () => {
    if (where !== 'roof' || hipY === null || plan.length || engaged) return false;
    trip();
    return true;
  };
  api.state = () => ({ where, stance: api.stance(), settled: plan.length === 0, steps: plan.length, shown: rig.group.visible, up: hipY !== null, hipY, seat: anim.seat01, climb: anim.climb01, leaf, leafTo, solid, engaged, pin, working: !!intent.work, carrying: intent.carry, spars: intent.spars, x: pos.x, z: pos.z, y: rig.group.position.y, facing, done, tripIn });
  api.places = { BASE, SEAT, STACK, DOORSTEP, SILL, WITHIN, door, Y0, YWORK, rungs };
  api.rig = rig;
  api.anim = anim;
  return api;
}
