import { restingFace } from './wardrobe.js';
import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { LAYOUT } from '../scene/layout.js';
import { HOVEL } from '../scene/structures.js';
import { mesh } from '../scene/meshUtils.js';
import { box, cyl, WOOD_PALE, WOOD_DARK } from '../scene/kit.js';
import { daylight } from '../scene/daylight.js';
import { smoothstep } from '../scene/meshUtils.js';
import { buildWoman, createWomanAnimator, buildBabe } from './figure.js';
import { buildMan, createManAnimator } from './man.js';
import { MAIDEN_LOOKS } from './maiden.js';

// His wife at home (Bonds & Bloodline). Once wed, the girl from the weaver's
// or the chandler's comes to live at his hovel: her things are there — a low
// bench under the window outside, a stool of her own by the hearth, and later
// a cradle — and so is she, by the clock:
//   by day      on the bench outside the door, at her work
//   evening     within, on her stool by the hearth (from CONFIG.sky.sunset)
//   night       asleep in the cot, on the wall side (from `abed` till `up`)
// She does not walk between them in sight: the hovel's door is his. Her place
// changes only while he is away from the hovel (more than `company` off), and
// at once when he goes to sleep — so he comes home to her where the hour has
// her, as a man does.
//
// The child, once born: a babe in the cradle by her stool; then (from
// CONFIG.bonds.toddles days old) a toddler at her side; then (from `grown`) a
// child who runs after him out of doors near home and stays at her side
// within. Words for both are wifeTalk.js; main.js stages the talks.
//
// None of this is told anywhere in the game before it happens.

const H = HOVEL;
const company = 9; // he is this near the hovel: she stays where she is
const SEAT_LOW = 0.243; // the seat that suits these folk (FIGURE.seat)

// where her things stand, in the hovel's own frame (it is unrotated: LAYOUT.hovel)
const BENCH = { x: 2.1, z: 0.72, facing: Math.PI / 2 }; // outside, under the window, facing the path
const STOOL = { x: -0.32, z: 1.05 }; // by the hearth, the bed's foot to her left
const CRADLE = { x: 0.06, z: 1.12 };
const toward = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
STOOL.facing = toward(STOOL, H.hearth);
const SLEEPER = { x: H.bed.x - 0.27, z: H.bed.z + 0.12 }; // her side of the cot (his is the middle, where the cot puts him)

export function createWife({ scene, terrainHeight, colliders, clock }) {
  const hx = LAYOUT.hovel.x;
  const hz = LAYOUT.hovel.z;
  const W = (p) => ({ x: hx + p.x, z: hz + p.z });
  const floorY = terrainHeight(hx, hz);
  let who = null; // 'weaver' | 'chandler': whose daughter she was (null: no wife)
  let rig = null;
  let anim = null;
  let seatBack = 0.24;

  // ---------- her things (shown once she lives here) ----------
  const things = new THREE.Group();
  things.name = 'wife-things';
  things.position.set(hx, 0, hz);
  scene.add(things);
  // the bench outside: a low form on four stakes, set to the ground
  const bench = new THREE.Group();
  {
    const g = W(BENCH);
    const top = terrainHeight(g.x + 0.24, g.z) + SEAT_LOW;
    bench.add(mesh(box(0.3, 0.05, 1.0), WOOD_PALE, { x: BENCH.x, y: top - 0.025, z: BENCH.z }));
    for (const dz of [-0.4, 0.4]) {
      for (const dx of [-0.09, 0.09]) {
        const foot = terrainHeight(g.x + dx, g.z + dz) - 0.08;
        bench.add(mesh(cyl(0.026, 0.032, top - 0.03 - foot, 5), WOOD_DARK, { x: BENCH.x + dx, y: (top - 0.03 + foot) / 2, z: BENCH.z + dz }));
      }
    }
    bench.userData.top = top;
  }
  // her stool by the hearth (low: the stool that was there is a man's)
  const stool = new THREE.Group();
  {
    const top = floorY + SEAT_LOW;
    stool.add(mesh(cyl(0.14, 0.13, 0.045, 7), WOOD_PALE, { x: STOOL.x, y: top - 0.022, z: STOOL.z }));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      stool.add(mesh(cyl(0.018, 0.024, top - floorY, 5), WOOD_DARK, { x: STOOL.x + Math.cos(a) * 0.08, y: floorY + (top - floorY) / 2, z: STOOL.z + Math.sin(a) * 0.08 }));
    }
    stool.userData.top = top;
  }
  // the cradle: a rocking box on two rockers, a hood at its head
  const cradle = new THREE.Group();
  {
    const c = new THREE.Group();
    c.position.set(CRADLE.x, floorY, CRADLE.z);
    c.add(mesh(box(0.5, 0.2, 0.3), 0x8a6a44, { y: 0.17 }));
    c.add(mesh(box(0.44, 0.04, 0.24), 0xd8cfb4, { y: 0.26, shadow: false })); // its linen
    c.add(mesh(box(0.1, 0.18, 0.3), 0x7a5c3a, { x: -0.22, y: 0.32 })); // the hood
    for (const dx of [-0.17, 0.17]) c.add(mesh(box(0.05, 0.05, 0.38), WOOD_DARK, { x: dx, y: 0.04, rz: 0 })); // the rockers
    cradle.add(c);
    cradle.userData.box = c;
    // a swaddled babe on its back, its head under the hood (figure.js buildBabe: it lies along +z, head at +z)
    const babe = buildBabe();
    babe.group.rotation.y = -Math.PI / 2;
    babe.group.position.set(0.01, 0.275, 0);
    babe.eyes.scale.y = 0.15; // asleep
    cradle.userData.babe = babe.group;
    c.add(babe.group);
  }
  // her side of the cot, asleep: a long shape under the blanket and her head on the pillow
  const sleeper = new THREE.Group();
  {
    const top = floorY + H.bed.topY;
    const shape = mesh(new THREE.CapsuleGeometry(0.13, 0.85, 3, 7), 0x6b5a44, { x: SLEEPER.x, y: top + 0.05, z: SLEEPER.z + 0.08, rx: Math.PI / 2 });
    shape.scale.set(1, 1, 0.6); // (flattened under the blanket)
    sleeper.add(shape);
    sleeper.userData.head = mesh(new THREE.SphereGeometry(0.085, 8, 7), 0x4a2e1c, { x: SLEEPER.x, y: top + 0.08, z: H.bed.z - 0.43 });
    sleeper.add(sleeper.userData.head);
    sleeper.userData.small = mesh(new THREE.CapsuleGeometry(0.09, 0.32, 3, 6), 0x6b5a44, { x: H.bed.x + 0.05, y: top + 0.04, z: H.bed.z + 0.6, rz: Math.PI / 2 }); // the child, across the cot's foot
    sleeper.add(sleeper.userData.small);
  }
  // (each is laid out in the hovel's own frame across, and in the world's heights: `things` stands at the hovel, at y 0)
  things.add(bench, stool, cradle, sleeper);
  things.visible = false;

  // her light after dark, on the bench: a rushlight in a cleft stick by the door
  const lamp = new THREE.PointLight(0xffb060, 0, 4.2, 2);
  scene.add(lamp);

  // ---------- where she is ----------
  const pos = { x: 0, z: 0 };
  let facing = 0;
  let where = 'none'; // 'bench' | 'hearth' | 'abed' | 'none'
  const intent = { seat: 1, sew: true, work: false, gaze: null, speak: false, light: false };
  let engaged = false;
  let quiet = 0;
  let greeted = false;
  let glance = 0;
  let nextGlance = 0;
  let checkIn = 0;
  let playerFar = Infinity;
  const eyes = { x: 0, y: 0, z: 0 };
  const body = { x: 0, z: 0, r: 0.28 };
  let solid = false;
  const spot = { id: 'wife', kind: null, label: 'your wife', x: hx, z: hz, radius: 0, raise: 1.6 };

  const api = { spot, onGreet: null, onSound: null };

  // where the clock would have her
  function wanted() {
    const d = clock();
    const h = d.getHours() + d.getMinutes() / 60;
    const F = CONFIG.folk[who];
    if (h >= F.abed || h < F.up) return 'abed';
    if (h >= CONFIG.sky.sunset) return 'hearth';
    return 'bench';
  }

  function build(id) {
    if (rig) {
      scene.remove(rig.group);
      rig = null;
    }
    who = id;
    if (!id) {
      things.visible = false;
      where = 'none';
      return;
    }
    const look = { ...MAIDEN_LOOKS[id], craft: MAIDEN_LOOKS[id].craft === 'rush' ? 'rush' : 'sew' };
    rig = buildWoman(look);
    rig.group.name = 'wife';
    rig.group.visible = false;
    scene.add(rig.group);
    anim = createWomanAnimator(rig, { seatHeight: SEAT_LOW, seed: id === 'weaver' ? 1201 : 3307 });
    seatBack = anim.seatBack;
    sleeper.userData.head.material = sleeper.userData.head.material.clone();
    sleeper.userData.head.material.color.setHex(look.hair);
    restingFace(sleeper, look);
    things.visible = true;
    place(wanted());
  }

  // set her down where she belongs, unseen
  function place(to) {
    where = to;
    if (!rig) return;
    const seat = to === 'bench' ? { ...W(BENCH), facing: BENCH.facing } : { ...W(STOOL), facing: STOOL.facing };
    pos.x = seat.x + Math.sin(seat.facing) * seatBack;
    pos.z = seat.z + Math.cos(seat.facing) * seatBack;
    facing = seat.facing;
    rig.group.visible = to !== 'abed';
    sleeper.visible = to === 'abed';
    Object.assign(intent, { seat: 1, sew: true, light: false });
    anim.reset(intent);
    checkIn = 1.5;
  }

  api.update = function update(dt, p) {
    if (!who) return;
    quiet = Math.max(0, quiet - dt);
    playerFar = Math.hypot(p.x - hx, p.z - hz);
    // the hour's changes, while he is away from home
    checkIn -= dt;
    if (checkIn <= 0 && !engaged) {
      checkIn = 1.5;
      const w = wanted();
      if (w !== where && playerFar > company) place(w);
    }
    // her body
    const groundY = where === 'bench' ? terrainHeight(pos.x, pos.z) : floorY;
    if (rig.group.visible) {
      rig.group.position.set(pos.x, groundY, pos.z);
      rig.group.rotation.y = facing;
      const near = Math.hypot(p.x - pos.x, p.z - pos.z);
      const sees = near < 6 && (where === 'bench' ? p.x > hx + H.halfX : p.x < hx + H.halfX); // (he is on her side of the wall)
      if (sees && !greeted) {
        greeted = true;
        glance = 2.6;
        anim.nod();
        api.onGreet?.();
      }
      if (!sees && near > 12) greeted = false;
      nextGlance -= dt;
      if (sees && nextGlance <= 0) {
        glance = Math.max(glance, 1.5);
        nextGlance = 5 + Math.random() * 5;
      }
      glance = Math.max(0, glance - dt);
      eyes.x = p.x;
      eyes.y = p.y + 1.32;
      eyes.z = p.z;
      intent.gaze = engaged || (sees && glance > 0) ? eyes : null;
      intent.sew = !engaged;
      anim.update(dt, intent);
    }
    // a rushlight by her on the bench after dark (she is within by then — only on a long midsummer evening)
    const dark = smoothstep(daylight.night, 0.3, 0.75);
    if (where === 'bench' && dark > 0.05) {
      const g = W(BENCH);
      lamp.position.set(g.x - 0.25, terrainHeight(g.x, g.z) + 1.0, g.z - 0.55);
      lamp.intensity = 1.6 * dark;
    } else lamp.intensity = 0;
    // what stops him walking through her
    const out = rig.group.visible;
    if (out) {
      body.x = pos.x - Math.sin(facing) * 0.12;
      body.z = pos.z - Math.cos(facing) * 0.12;
    }
    if (out !== solid) {
      solid = out;
      const i = colliders.indexOf(body);
      if (solid && i < 0) colliders.unshift(body);
      else if (!solid && i >= 0) colliders.splice(i, 1);
    }
    // where E finds her
    if (rig.group.visible && !engaged && quiet === 0) {
      const s = where === 'bench' ? W({ x: BENCH.x + 0.75, z: BENCH.z }) : { x: pos.x + Math.sin(facing) * 0.4, z: pos.z + Math.cos(facing) * 0.4 };
      Object.assign(spot, s, { kind: 'talk', radius: where === 'bench' ? 2.2 : 1.3, raise: 1.5, label: CONFIG.folk[who].name });
    } else Object.assign(spot, { kind: null, radius: 0 });
  };

  // ---------- what main.js asks of her (as of the folk: housewife.js's names) ----------
  api.wed = (id) => build(id); // she comes home with him (or `null`: none)
  api.who = () => who;
  api.where = () => where;
  api.stance = () => (where === 'bench' ? 'bench' : where === 'hearth' ? 'hearth' : where);
  api.settled = () => true;
  api.at = () => ({ x: pos.x, z: pos.z });
  api.head = (into) => anim?.headAt(into);
  api.inside = () => where === 'hearth' || where === 'abed';
  // the hour has her somewhere else: put her there now (he has lain down to sleep)
  api.settle = () => who && place(wanted());
  api.stage = (stance, p) => {
    const hers = { x: pos.x, z: pos.z };
    const far = Math.hypot(p.x - hers.x, p.z - hers.z);
    let his;
    if (stance === 'bench') his = W({ x: BENCH.x + 1.55, z: BENCH.z - 0.2 });
    else his = far > 0.9 && far < 2.2 ? { x: p.x, z: p.z } : W({ x: 0.55, z: -0.35 }); // within: the floor before the hearth
    const along = stance === 'bench' ? { x: 0, z: 1 } : { x: 1, z: 0 };
    return { hers, his, along };
  };
  api.hails = () => false;
  api.called = () => {};
  api.asleep = () => where === 'abed';
  api.knock = () => false;
  api.engage = () => {
    engaged = true;
    anim?.blink();
  };
  api.release = () => {
    if (!engaged) return;
    engaged = false;
    intent.speak = false;
    quiet = 0.9;
    checkIn = 4;
  };
  api.speaking = (on) => {
    intent.speak = on;
  };
  api.nod = () => anim?.nod();
  api.lit = () => lamp.intensity > 0;
  api.setClock = (fn) => {
    clock = fn;
  };
  api.state = () => ({ who, where, shown: !!rig?.group.visible, sleeper: sleeper.visible, engaged, solid, x: pos.x, z: pos.z, seat: anim?.seat01 ?? 0, things: things.visible });
  api.places = { BENCH: W(BENCH), STOOL: W(STOOL), CRADLE: W(CRADLE), door: null };
  api.things = { bench, stool, cradle, sleeper };
  // what of her the city's hide takes out of the draw while he is in Martia (main.js homeExtras): her things and,
  // once she lives here, her figure — built lazily, so asked afresh each time. (Her lamp is a light: a hide
  // passes over lights, so it is left out.)
  api.groups = () => [things, rig?.group].filter(Boolean);
  return api;
}

// ---------- the child ----------

// A child of his, by its days old (state.js childStage): the babe lies in the
// cradle (wife.js's own `cradle`); the toddler stands at its mother's side; the
// child runs after its father out of doors near home. A boy is the village's
// man figure made small, a girl the woman's. E at it: a word from it (wifeTalk.js).
export function createChild({ scene, terrainHeight, colliders, clock, wife }) {
  const hx = LAYOUT.hovel.x;
  const hz = LAYOUT.hovel.z;
  const floorY = terrainHeight(hx, hz);
  let sex = null;
  let stage = null; // 'babe' | 'toddler' | 'child'
  let fig = null; // { group, anim, man }
  const pos = { x: hx, z: hz };
  let facing = 0;
  let speed = 0;
  let hop = 0;
  const spot = { id: 'child', kind: null, label: 'your child', x: hx, z: hz, radius: 0, raise: 1.1 };
  const api = { spot };

  function build(s, st) {
    if (fig) scene.remove(fig.group);
    fig = null;
    sex = s;
    stage = st;
    const things = wife.things;
    things.cradle.visible = !!st; // the cradle stays by her stool (empty once it can walk)
    things.cradle.userData.babe.visible = st === 'babe';
    things.sleeper.userData.small.visible = st && st !== 'babe';
    if (!st || st === 'babe') return;
    const scale = st === 'toddler' ? 0.46 : 0.66;
    if (s === 'son') {
      const rig = buildMan({ head: 'bare', chin: 'none', tunic: 0x6f7a3e, hair: wife.who() === 'weaver' ? 0x8a4a22 : 0x3a2616, child: true });
      const anim = createManAnimator(rig, { seed: 77 });
      fig = { group: rig.group, anim, man: true, scale };
    } else {
      const rig = buildWoman({ gown: 0x8a6a3e, headdress: 'maiden', plait: 'back', hair: wife.who() === 'weaver' ? 0x9a4f24 : 0x2f1d12, apron: false, child: true });
      const anim = createWomanAnimator(rig, { seed: 91 });
      fig = { group: rig.group, anim, man: false, scale };
    }
    fig.group.scale.setScalar(scale);
    fig.group.name = 'child';
    scene.add(fig.group);
  }

  // where it would be: at its mother's side, or after him
  function home() {
    const w = wife.at();
    const inside = wife.inside();
    if (inside) return { x: hx + CRADLE.x + 0.05, z: hz + CRADLE.z - 0.32, inside: true };
    return { x: w.x + 0.55, z: w.z - 0.65, inside: false };
  }

  api.update = function update(dt, p, { set, playerInside }) {
    if (set.sex !== sex || set.stage !== stage) build(set.sex, set.stage);
    if (!fig) {
      // a babe in the cradle: E there looks in on it (while its mother is up: abed, the cot is what E is for)
      if (stage === 'babe' && wife.who() && wife.where() !== 'abed') Object.assign(spot, wife.places.CRADLE, { kind: 'look', radius: 0.9, raise: 0.8 });
      else Object.assign(spot, { kind: null, radius: 0 });
      return;
    }
    const abed = wife.where() === 'abed';
    fig.group.visible = !abed;
    if (abed) {
      Object.assign(spot, { kind: null, radius: 0 });
      return;
    }
    // where it wants to be
    let goal = home();
    const nearHome = Math.hypot(p.x - hx, p.z - hz) < 24;
    if (stage === 'child' && !goal.inside && nearHome && !playerInside) {
      // a pace or two behind him, to the side
      const back = 1.4;
      goal = { x: p.x - Math.sin(p.facing ?? 0) * back + Math.cos(p.facing ?? 0) * 0.6, z: p.z - Math.cos(p.facing ?? 0) * back - Math.sin(p.facing ?? 0) * 0.6 };
    }
    const dx = goal.x - pos.x;
    const dz = goal.z - pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 14 || (goal.inside !== undefined && goal.inside !== (Math.abs(pos.x - hx) < H.halfX - 0.1 && Math.abs(pos.z - hz) < H.halfZ - 0.1))) {
      // too far to run, or through a wall: it is simply there (it ran round while he was not looking)
      pos.x = goal.x;
      pos.z = goal.z;
      speed = 0;
    } else if (d > 0.35) {
      const want = Math.min(stage === 'child' ? 3.6 : 0.9, d * 1.6);
      speed += Math.sign(want - speed) * Math.min(Math.abs(want - speed), 6 * dt);
      facing = Math.atan2(dx, dz);
      pos.x += (dx / d) * speed * dt;
      pos.z += (dz / d) * speed * dt;
    } else {
      speed = Math.max(0, speed - 6 * dt);
      facing += Math.atan2(Math.sin(Math.atan2(p.x - pos.x, p.z - pos.z) - facing), Math.cos(Math.atan2(p.x - pos.x, p.z - pos.z) - facing)) * Math.min(1, dt * 3);
    }
    const inside = Math.abs(pos.x - hx) < H.halfX && Math.abs(pos.z - hz) < H.halfZ;
    hop += dt * speed * 3;
    fig.group.position.set(pos.x, inside ? floorY : terrainHeight(pos.x, pos.z), pos.z);
    fig.group.rotation.y = facing;
    const gaze = Math.hypot(p.x - pos.x, p.z - pos.z) < 5 ? { x: p.x, y: p.y + 1.3, z: p.z } : null;
    if (fig.man) fig.anim.update(dt, { gaze, speak: false });
    else fig.anim.update(dt, { seat: 0, gaze, speak: false });
    Object.assign(spot, { x: pos.x, z: pos.z, kind: 'talk', radius: 1.3, raise: stage === 'toddler' ? 0.9 : 1.2 });
  };
  api.stage = () => stage;
  api.at = () => ({ x: pos.x, z: pos.z });
  api.state = () => ({ sex, stage, x: pos.x, z: pos.z, shown: !!fig?.group.visible });
  // the child's own figure, for the city's hide (main.js homeExtras), as the wife's groups(): built lazily, so
  // asked afresh each time (its cradle and its bed are among the wife's things)
  api.groups = () => [fig?.group].filter(Boolean);
  return api;
}
