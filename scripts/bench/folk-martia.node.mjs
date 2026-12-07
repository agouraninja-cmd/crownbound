// The townsfolk of Martia proved in plain node (a dev tool, not the game) — src/scene/martia/townfolk.js.
//   node scripts/bench/folk-martia.node.mjs        every check below; prints a line a check, then `all good`
// Owner: PEOPLE (folk). What it proves:
//   · every kind builds, under the parent it was given; two seeds two looks, one seed the same figure to the vertex;
//     ONE skinned mesh a figure (one draw call), and its triangles
//   · every chore, gesture and seated pose steps 10 s with no NaN AND turns a joint an idle twin (same kind, same
//     seed) does not — a name the figure would silently ignore fails this test (proved against a made-up name)
//   · sit then stand: the pose goes down and comes back to the twin's
//   · seated, the hips rest on the seat SEAT_H high (the skinned mesh's own vertices) and the feet on the floor —
//     man and woman, on a chair and on a bench
//   · x and z true after place() and all along a walker's way; turnTo then turnBack gives back the set facing
//   · a walker covers a 20-unit line at its pace within 2%, its feet planted as it goes (stride against distance)
//   · a rider's update alone leaves her where place() put her; four riders at a gallop under 0.4 ms a frame
//   · show(false) stops the stepping's cost; dispose() frees the geometry and takes the group off its parent
import './ascent-dom.mjs';
import * as THREE from 'three';
import { KINDS, SEAT_H, CHORES, GESTURES, person, walker, rider, bout } from '../../src/scene/martia/townfolk.js';
import { MAN, buildMan, createManAnimator } from '../../src/folk/man.js';
import { FIGURE, buildWoman, createWomanAnimator } from '../../src/folk/figure.js';
import { skinFigure } from '../../src/folk/skin.js';
import { HORSE } from '../../src/scene/horse.js';

const DT = 1 / 60;
const NEAR = { x: 2, z: 2 }; // the player, close by
let failed = 0;
const fmt = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : String(x));
function check(name, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? `  — ${detail}` : ''}`);
  if (!ok) failed++;
}
const quiet = console.warn;

// ---- reading a figure ----
const skinOf = (g) => g.children.find((o) => o.isSkinnedMesh) ?? null;
function drawCalls(g) {
  let n = 0;
  g.traverseVisible((o) => {
    if (o.isMesh) n++;
  });
  return n;
}
function triangles(g) {
  let n = 0;
  g.traverseVisible((o) => {
    if (o.isMesh) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  });
  return n;
}
function joints(p) {
  const r = p.rig;
  const list = [r.body, r.chest, r.head, ...r.arms.flatMap((a) => [a.upper, a.fore])];
  if (r.legs) list.push(...r.legs.flatMap((l) => [l.thigh, l.shin, l.foot]));
  else list.push(r.skirtUpper, r.skirtLower, ...r.feet);
  return list;
}
const snap = (p) => joints(p).map((j) => ({ q: j.quaternion.clone(), v: j.position.clone() }));
function apart(a, b) {
  let most = 0;
  for (let i = 0; i < a.length; i++) most = Math.max(most, a[i].q.angleTo(b[i].q), a[i].v.distanceTo(b[i].v) * 4);
  return most;
}
function finite(p) {
  for (const j of joints(p)) {
    const { x, y, z, w } = j.quaternion;
    if (![x, y, z, w, j.position.x, j.position.y, j.position.z].every(Number.isFinite)) return false;
  }
  return [p.x, p.z, p.group.position.y, p.group.rotation.y].every(Number.isFinite);
}
// the skinned mesh's vertices where they are drawn now (world), each with the joint it rides
function skinned(g) {
  g.updateMatrixWorld(true);
  const skin = skinOf(g);
  skin.skeleton.update();
  const pos = skin.geometry.attributes.position;
  const bone = skin.geometry.attributes.skinIndex;
  const out = [];
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    skin.getVertexPosition(i, v);
    v.applyMatrix4(skin.matrixWorld);
    out.push({ x: v.x, y: v.y, z: v.z, bone: skin.skeleton.bones[bone.getX(i)] });
  }
  return out;
}

// ---- 1. every kind builds ----
{
  const parent = new THREE.Group();
  const rows = [];
  let allUnder = true;
  let allOne = true;
  let allDiffer = true;
  let allSame = true;
  let worstTris = 0;
  for (const kind of KINDS) {
    const a = person(kind, { parent, at: { x: 0, z: 0, facing: 0 }, seed: 11 });
    const b = person(kind, { parent, at: { x: 0, z: 0, facing: 0 }, seed: 12 });
    const c = person(kind, { parent, at: { x: 0, z: 0, facing: 0 }, seed: 11 });
    const ga = skinOf(a.group).geometry.attributes;
    const gb = skinOf(b.group).geometry.attributes;
    const gc = skinOf(c.group).geometry.attributes;
    const same = ga.position.count === gc.position.count && ga.color.array.every((x, i) => x === gc.color.array[i]) && ga.position.array.every((x, i) => x === gc.position.array[i]) && a.size === c.size && a.woman === c.woman;
    const differ = a.size !== b.size || a.woman !== b.woman || ga.color.count !== gb.color.count || ga.color.array.some((x, i) => x !== gb.color.array[i]);
    const under = a.group.parent === parent && b.group.parent === parent;
    const calls = drawCalls(a.group);
    const tris = triangles(a.group);
    worstTris = Math.max(worstTris, tris, triangles(b.group));
    allUnder &&= under;
    allOne &&= calls === 1 && drawCalls(b.group) === 1;
    allDiffer &&= differ;
    allSame &&= same;
    rows.push(`${kind}${a.woman ? '(w)' : ''} ${calls}/${tris}`);
  }
  console.log(`     kinds (draw calls / triangles, seed 11): ${rows.join(' · ')}`);
  check('every kind builds under its parent', allUnder);
  check('one skinned mesh a figure: one draw call', allOne);
  check('two seeds, two looks', allDiffer);
  check('one seed, the same figure to the vertex', allSame);
  check('triangles a figure under 2400', worstTris < 2400, `worst ${worstTris}`);
  let threw = false;
  try {
    person('bishop', {});
  } catch {
    threw = true;
  }
  check('an unknown kind is refused', threw);
  const w = walker('waiter', { parent, at: { x: 1, z: 1, facing: 0 }, seed: 3 });
  check('a walker is a figure too', w.group.parent === parent && drawCalls(w.group) === 1);
}

// ---- 2. chores, gestures and seated poses move, and none is silently ignored ----
// steps `p` and its idle twin 10 s side by side; true when no NaN came up and a joint went apart from the twin's
function movesAgainstTwin(make, start, seconds = 10) {
  const p = make();
  const twin = make();
  const said = start(p);
  let most = 0;
  let nan = false;
  let tools = 0;
  for (let t = 0; t < seconds; t += DT) {
    p.update(DT, NEAR);
    twin.update(DT, NEAR);
    if (!finite(p)) nan = true;
    most = Math.max(most, apart(snap(p), snap(twin)));
    tools = Math.max(tools, drawCalls(p.group) - 1);
  }
  p.dispose();
  twin.dispose();
  return { ok: !nan && most > 0.25, most, nan, said, tools };
}
const SPOT = { x: 0, z: 0, facing: 0 };
const SEAT = { x: 0, z: 0, facing: 0 };
const WORKER = { hammer: 'smith', bellows: 'apprentice', wipe: 'barkeep', stir: 'cook', carry: 'waiter', write: 'judge', tinker: 'artificer', guard: 'guard', flag: 'steward', spar: 'knight', fold: 'doorman' };
{
  const results = [];
  let all = true;
  for (const name of CHORES) {
    const kind = WORKER[name];
    const r = movesAgainstTwin(() => person(kind, { at: SPOT, seed: 7 }), (p) => p.chore(name));
    all &&= r.ok && r.said;
    results.push(`${name} ${fmt(r.most, 2)}${r.tools ? `+${r.tools}` : ''}${r.nan ? ' NaN' : ''}${r.ok ? '' : ' (still)'}`);
  }
  console.log(`     standing chores (most a joint went apart, radians; +tool draw calls): ${results.join(' · ')}`);
  check('every chore steps 10 s without NaN and turns a joint', all);
  // a chore of chores.js's own, through the same door
  const knead = movesAgainstTwin(() => person('cook', { at: SPOT, seed: 7 }), (p) => p.chore('knead'));
  check('a chore of chores.js taken by name (knead)', knead.ok && knead.said, fmt(knead.most, 2));
  // given at creation, not by a call
  const made = movesAgainstTwin(() => person('smith', { at: SPOT, seed: 7, chore: 'hammer' }), () => true);
  check('two figures of one seed and one chore move as one', !made.ok && !made.nan, `apart ${fmt(made.most, 4)}`);
  const madeVs = (() => {
    const a = person('smith', { at: SPOT, seed: 7, chore: 'hammer' });
    const b = person('smith', { at: SPOT, seed: 7 });
    let most = 0;
    for (let t = 0; t < 4; t += DT) {
      a.update(DT, NEAR);
      b.update(DT, NEAR);
      most = Math.max(most, apart(snap(a), snap(b)));
    }
    return most;
  })();
  check('…and differs from one made without it', madeVs > 0.25, fmt(madeVs, 2));
  // the test is a real one: a name nobody knows is refused, and the figure does not move against its twin
  console.warn = () => {};
  const bogus = movesAgainstTwin(() => person('smith', { at: SPOT, seed: 7 }), (p) => p.chore('juggle'));
  console.warn = quiet;
  check('a made-up chore is refused, and this test fails it', bogus.said === false && !bogus.ok, `refused: ${bogus.said === false}, most ${fmt(bogus.most, 3)}`);

  // seated work: the judges' writing at their bench
  const write = movesAgainstTwin(() => person('judge', { seat: SEAT, seed: 9 }), (p) => p.chore('write'));
  check('seated chore (write) steps and turns a joint', write.ok && write.said, `${fmt(write.most, 2)}, ${write.tools} tool`);

  // gestures, standing and seated: each plays once, and the figure is the twin's again after it
  const rowsG = [];
  let allG = true;
  let allBack = true;
  for (const seated of [false, true]) {
    for (const g of GESTURES) {
      const make = () => (seated ? person('diner', { seat: SEAT, seed: 21 }) : person('diner', { at: SPOT, seed: 21 }));
      const r = movesAgainstTwin(make, (p) => p[g](), 4);
      // nod turns only the head, and less: its own bar
      const ok = g === 'nod' ? !r.nan && r.most > 0.08 : r.ok;
      allG &&= ok && r.said !== false;
      // after it: back to the twin's pose
      const p = make();
      const twin = make();
      p[g]();
      let after = 0;
      for (let t = 0; t < 7; t += DT) {
        p.update(DT, NEAR);
        twin.update(DT, NEAR);
        if (t > 6) after = Math.max(after, apart(snap(p), snap(twin)));
      }
      allBack &&= after < 0.05;
      rowsG.push(`${seated ? 'seated ' : ''}${g} ${fmt(r.most, 2)}${r.tools ? `+${r.tools}` : ''}/${fmt(after, 3)}`);
    }
  }
  console.log(`     gestures (most apart / apart after 6 s): ${rowsG.join(' · ')}`);
  check('every gesture, standing and seated, steps without NaN and turns a joint', allG);
  check('every gesture plays once and gives the figure back', allBack);
  const carrying = person('waiter', { at: SPOT, seed: 4 });
  carrying.carry('tray');
  check('no gesture while carrying a tray', carrying.wave() === false && carrying.clap() === false);
}

// ---- 3. sit then stand ----
{
  const p = person('diner', { at: { x: 3, z: 2, facing: 0.4 }, seed: 31 });
  const twin = person('diner', { at: { x: 3, z: 2, facing: 0.4 }, seed: 31 });
  const seat = { x: 3, z: 1.6, facing: 0.4 };
  p.sit(seat);
  for (let t = 0; t < 2.5; t += DT) {
    p.update(DT, NEAR);
    twin.update(DT, NEAR);
  }
  const down = apart(snap(p), snap(twin));
  const v = new THREE.Vector3();
  p.rig.body.getWorldPosition(v);
  const onSeat = v.y - (p.woman ? FIGURE.sitRise : MAN.sitRise) * p.size;
  const seatedNow = p.seated;
  p.stand();
  // the twin set where p now stands, so the two are compared at rest
  twin.place(p.at);
  for (let t = 0; t < 3; t += DT) {
    p.update(DT, NEAR);
    twin.update(DT, NEAR);
  }
  const back = apart(snap(p), snap(twin));
  // (a seat 0.46 high is near the top of the folk's own reach, RULINGS R26: the hips come back AND down onto it)
  check('sit: the pose changes, the hips onto the seat', seatedNow && down > 0.5 && Math.abs(onSeat - SEAT_H) < 0.006, `apart ${fmt(down, 2)}, hips' seat ${fmt(onSeat)}`);
  check('stand: and comes back', !p.seated && back < 0.05, `apart after ${fmt(back, 3)}`);
}

// ---- 4. seated: the hips on the seat SEAT_H high, the feet on the floor ----
// "On the seat" as the village's own figures are on theirs: the hip joint sitRise above the seat top (the
// animators' own contract), and the cloth under the hips hanging no further into the seat than the folk's own
// figure's does on its own seat (its skirt and hips were made to be half sunk in a seat's top).
function underHips(group, rig, woman, seat, size) {
  const verts = skinned(group);
  const sin = Math.sin(seat.facing);
  const cos = Math.cos(seat.facing);
  const hips = new Set(woman ? [rig.body, rig.skirtUpper] : [rig.body]);
  const feet = new Set(woman ? [...rig.feet, rig.skirtLower] : rig.legs.map((l) => l.foot));
  let under = Infinity;
  let floor = Infinity;
  let lowest = Infinity;
  for (const q of verts) {
    lowest = Math.min(lowest, q.y);
    const dx = q.x - seat.x;
    const dz = q.z - seat.z;
    const lx = dx * cos - dz * sin; // across the seat
    const lz = dx * sin + dz * cos; // along its depth (+ to its front)
    if (hips.has(q.bone) && Math.abs(lx) < 0.12 * size && lz > -0.12 * size && lz < 0.02 * size) under = Math.min(under, q.y);
    if (feet.has(q.bone)) floor = Math.min(floor, q.y);
  }
  return { under, floor, lowest };
}
// the folk's own figure, at its own seat, size 1, facing +z with its seat at the origin
function nativeHang(woman) {
  const rig = woman ? buildWoman({ apron: false }) : buildMan({});
  const seatHeight = woman ? 0.31 : 0.46; // the highest seats people.js gives each (SEATS)
  const anim = woman ? createWomanAnimator(rig, { seed: 5, seatHeight }) : createManAnimator(rig, { seed: 5, seatHeight });
  rig.group.position.z = anim.seatBack;
  rig.group.updateMatrixWorld(true);
  skinFigure(rig.group, rig.cloth);
  anim.reset({ seat: 1 });
  for (let t = 0; t < 2; t += DT) anim.update(DT, { seat: 1 });
  const m = underHips(rig.group, rig, woman, { x: 0, z: 0, facing: 0 }, 1);
  return seatHeight - m.under;
}
{
  const rows = [];
  let all = true;
  const benchAt = { x: -4, z: 6, facing: Math.PI };
  const hangOf = { false: nativeHang(false), true: nativeHang(true) };
  console.log(`     the folk's own seated figure: the cloth under the hips ${fmt(hangOf.false)} (man) and ${fmt(hangOf.true)} (woman) into the seat`);
  for (const woman of [false, true]) {
    for (const furniture of ['chair', 'bench']) {
      const seats =
        furniture === 'chair'
          ? [{ x: 2.5, z: -1.5, facing: 0.7 }]
          : [-0.65, 0, 0.65].map((s) => ({ x: benchAt.x + Math.cos(benchAt.facing) * s, z: benchAt.z - Math.sin(benchAt.facing) * s, facing: benchAt.facing }));
      for (const [i, seat] of seats.entries()) {
        for (const seed of [41 + i, 77 + i, 5 + i]) {
          const p = person('diner', { seat, seed, look: { woman } });
          for (let t = 0; t < 3; t += DT) p.update(DT, NEAR);
          const { under, floor, lowest } = underHips(p.group, p.rig, woman, seat, p.size);
          const hip = new THREE.Vector3();
          p.rig.body.getWorldPosition(hip);
          const rise = (woman ? FIGURE.sitRise : MAN.sitRise) * p.size;
          const hang = (SEAT_H - under) / p.size;
          const ok = p.seated && Math.abs(hip.y - rise - SEAT_H) < 0.006 && Math.abs(hang - hangOf[woman]) < 0.015 && floor < 0.03 && lowest > -0.02;
          all &&= ok;
          if (seed === 41 + i || !ok) rows.push(`${woman ? 'woman' : 'man'} on a ${furniture}${seats.length > 1 ? ` (${i + 1} of 3)` : ''}, size ${p.size}: hip joint − sitRise ${fmt(hip.y - rise)}, cloth under the hips ${fmt(hang)} into it, soles at ${fmt(floor)}, lowest ${fmt(lowest)}${ok ? '' : ' ✗'}`);
          p.dispose();
        }
      }
    }
  }
  for (const r of rows) console.log(`     ${r}`);
  check(`seated, the hips rest on the seat ${SEAT_H} high and the feet on the floor (man, woman; chair, bench; three sizes each)`, all);
}

// ---- 5. place, x and z; turnTo and turnBack ----
{
  const p = person('guard', { at: { x: 0, z: 0, facing: 0 }, seed: 2, chore: 'guard' });
  p.place({ x: 4.5, z: -3, facing: 1 });
  check('x and z true after place()', p.x === 4.5 && p.z === -3 && p.group.position.x === 4.5 && p.group.rotation.y === 1 && p.at.facing === 1);
  for (let t = 0; t < 2; t += DT) p.update(DT, NEAR);
  const working = p.working;
  p.turnTo(4.5, -8); // behind him
  for (let t = 0; t < 3; t += DT) p.update(DT, NEAR);
  const toward = Math.atan2(4.5 - p.x, -8 - p.z);
  const faced = Math.abs(Math.atan2(Math.sin(p.group.rotation.y - toward), Math.cos(p.group.rotation.y - toward)));
  const offWork = p.working;
  p.nod();
  p.turnBack();
  for (let t = 0; t < 3; t += DT) p.update(DT, NEAR);
  const back = Math.abs(p.group.rotation.y - 1);
  check('turnTo faces the one talking, hands off the work', faced < 0.01 && working > 0.9 && offWork < 0.1, `off by ${fmt(faced, 4)}, work ${fmt(working, 2)} → ${fmt(offWork, 2)}`);
  check('turnBack gives back the set facing, and the work', back < 1e-3 && p.working > 0.9, `off by ${fmt(back, 5)}, work ${fmt(p.working, 2)}`);
  check('x and z unmoved by talking', p.x === 4.5 && p.z === -3);
  const s = person('judge', { seat: { x: 1, z: 1, facing: 2 }, seed: 3 });
  const f0 = s.group.rotation.y;
  s.turnTo(10, 10);
  for (let t = 0; t < 2; t += DT) s.update(DT, NEAR);
  s.turnBack();
  check('seated, turnTo only looks', s.group.rotation.y === f0 && s.seated);
  p.dispose();
  s.dispose();
}

// ---- 6. the walker: straight, at pace, its feet planted ----
// The feet, two ways. Steps: a foot counts as down while its joint is within 0.012 of where it stood at rest; the
// steps taken × the figure's own step (man.js STEP 0.32, figure.js STEP 0.26, in its own lengths) must come to the
// ground covered — feet driven by the ground, not by the clock. Slide: a walking foot is down more than half its
// round, so over its slowest 40% of frames a planted foot should not move at all; how fast it moves then, against
// the pace (her feet ride under her gown in its frame, which sways with her hips: a hair more than his).
const STEP = { man: 0.32, woman: 0.26 };
function feetAlong(group, feet, move, { seconds = 40, from = 1.5, to = 18.5 } = {}) {
  group.updateMatrixWorld(true);
  const rest = feet.map((f) => f.getWorldPosition(new THREE.Vector3()).y);
  const down = feet.map(() => false);
  const last = feet.map(() => null);
  const speeds = feet.map(() => []);
  let stances = 0;
  const v = new THREE.Vector3();
  let t = 0;
  for (; t < seconds; t += DT) {
    if (move(t) === false) break;
    group.updateMatrixWorld(true);
    const along = group.position.z;
    if (along < from || along > to) {
      last.fill(null);
      continue; // the even stretch between setting off and coming in
    }
    feet.forEach((f, i) => {
      f.getWorldPosition(v);
      if (last[i]) speeds[i].push(Math.hypot(v.x - last[i].x, v.z - last[i].z) / DT);
      last[i] = v.clone();
      const isDown = v.y < rest[i] + 0.012;
      if (down[i] && !isDown) stances++;
      down[i] = isDown;
    });
  }
  const still = speeds.map((list) => {
    list.sort((a, b) => a - b);
    const slow = list.slice(0, Math.floor(list.length * 0.4));
    return slow.reduce((a, b) => a + b, 0) / Math.max(1, slow.length);
  });
  return { stances, still: Math.max(...still) };
}
function walkLine(kind, pace, seed, woman) {
  const w = walker(kind, { at: { x: 0, z: 0, facing: 0 }, seed, look: { woman } });
  const feet = w.rig.legs ? w.rig.legs.map((l) => l.foot) : w.rig.feet;
  let arrivedAt = null;
  let offLine = 0;
  let falseXZ = false;
  let t = 0;
  w.goTo({ x: 0, z: 20 }, { pace, then: () => (arrivedAt = t) });
  const m = feetAlong(w.group, feet, (time) => {
    t = time;
    if (arrivedAt !== null) return false;
    w.update(DT, NEAR);
    if (!Number.isFinite(w.x) || !Number.isFinite(w.z) || w.x !== w.group.position.x || w.z !== w.group.position.z) falseXZ = true;
    offLine = Math.max(offLine, Math.abs(w.x));
  });
  const at = { x: w.x, z: w.z };
  const size = w.size;
  w.dispose();
  const time = (arrivedAt ?? Infinity) + DT;
  const ideal = 20 / pace;
  return { time, ideal, off: time / ideal - 1, offLine, falseXZ, slide: m.still / pace, stances: m.stances, perStep: 17 / m.stances, own: (woman ? STEP.woman : STEP.man) * size, at };
}
{
  let all = true;
  let planted = true;
  let strides = true;
  for (const [kind, pace, woman] of [['waiter', 1.3, false], ['waiter', 1.5, false], ['waiter', 1.3, true], ['waiter', 1.5, true], ['diner', 1.1, false], ['knight', 1.3, false]]) {
    const r = walkLine(kind, pace, 8, woman);
    const ok = Math.abs(r.off) < 0.02 && r.offLine < 1e-9 && !r.falseXZ && Math.abs(r.at.z - 20) < 1e-9;
    all &&= ok;
    planted &&= r.slide < 0.02;
    strides &&= Math.abs(r.perStep / r.own - 1) < 0.06;
    console.log(
      `     ${kind}${woman ? '(w)' : ''} at ${pace}: 20 units in ${fmt(r.time, 2)} s (ideal ${fmt(r.ideal, 2)}, ${fmt(r.off * 100, 2)}% over), off the line ${fmt(r.offLine, 6)};` +
        ` ${r.stances} steps of ${fmt(r.perStep)} (own step ${fmt(r.own)}); a planted foot moves at ${fmt(r.slide * 100, 2)}% of the pace`,
    );
  }
  check('a walker covers 20 units at its pace within 2%, on the line, x and z true all the way', all);
  check("a walker's feet keep step with the ground: its steps × its own step = the ground covered (within 6%)", strides);
  check('…and a planted foot does not slide (under 2% of the pace)', planted);
  // a way of several points, with the dish carried, and then() once
  const w = walker('waiter', { at: { x: 0, z: 0, facing: 0 }, seed: 5 });
  w.carry('dish');
  let calls = 0;
  w.goTo([{ x: 0, z: 3 }, { x: 3, z: 3 }, { x: 3, z: 0 }], { pace: 1.5, then: () => calls++ });
  let maxTools = 0;
  let off = 0;
  const segs = [[{ x: 0, z: 0 }, { x: 0, z: 3 }], [{ x: 0, z: 3 }, { x: 3, z: 3 }], [{ x: 3, z: 3 }, { x: 3, z: 0 }]];
  const dist = (p, [a, b]) => {
    const ux = b.x - a.x;
    const uz = b.z - a.z;
    const k = Math.max(0, Math.min(1, ((p.x - a.x) * ux + (p.z - a.z) * uz) / (ux * ux + uz * uz)));
    return Math.hypot(p.x - a.x - ux * k, p.z - a.z - uz * k);
  };
  for (let t = 0; t < 15; t += DT) {
    w.update(DT, NEAR);
    maxTools = Math.max(maxTools, drawCalls(w.group) - 1);
    off = Math.max(off, Math.min(...segs.map((s) => dist({ x: w.x, z: w.z }, s))));
  }
  check('a way of points walked in straight lines, the dish in hand, then() once', calls === 1 && w.arrived && w.x === 3 && w.z === 0 && off < 1e-9 && maxTools >= 1, `then ×${calls}, off the lines ${fmt(off, 9)}, dish draw calls ${maxTools}`);
  const thing = new THREE.Group();
  w.carry(thing);
  const given = w.carry(null);
  check('carry(thing) holds the caller’s own, carry(null) gives it back unparented', given === thing && thing.parent === null);
  w.dispose();
}

// ---- 7. riders ----
{
  const parent = new THREE.Group();
  const r = rider({}, { parent, at: { x: 0, z: 0, facing: 0 }, seed: 1 });
  r.place({ x: 5, z: 7, facing: 1 });
  r.setPace(14);
  let nan = false;
  let hipOff = 0;
  let footOff = 0;
  const hip = new THREE.Vector3();
  const foot = new THREE.Vector3();
  const iron = new THREE.Vector3();
  const body = r.horse.parts?.body;
  for (let i = 0; i < 300; i++) {
    r.update(DT);
    r.group.updateMatrixWorld(true);
    for (const j of [r.rig.body, r.rig.chest, ...r.rig.legs.flatMap((l) => [l.thigh, l.shin]), ...r.rig.arms.flatMap((a) => [a.upper, a.fore])]) if (![j.quaternion.x, j.quaternion.w, j.position.y].every(Number.isFinite)) nan = true;
    if (i < 60) continue;
    r.rig.body.getWorldPosition(hip).applyMatrix4(new THREE.Matrix4().copy(r.group.matrixWorld).invert());
    hipOff = Math.max(hipOff, Math.abs(hip.z - HORSE.seat.z), Math.abs(hip.x));
    // each foot against its iron (hung from the horse's body)
    for (const [k, leg] of r.rig.legs.entries()) {
      leg.foot.getWorldPosition(foot);
      foot.y -= MAN.ankle * r.rig.group.scale.y; // the sole, under the ankle
      // the iron's tread as horse.js draws it (its rig's own units, on the body joint that stands at 1.12; SHORT z)
      if (body) iron.set((k ? 1 : -1) * 0.3, 1.0 - 1.12, 0.27 * 0.88).applyMatrix4(body.matrixWorld);
      else iron.set((k ? 1 : -1) * HORSE.stirrup.x, HORSE.stirrup.y, HORSE.stirrup.z).applyMatrix4(r.group.matrixWorld);
      footOff = Math.max(footOff, foot.distanceTo(iron));
    }
  }
  check("a rider's update alone leaves her where place() put her", r.x === 5 && r.z === 7 && r.group.rotation.y === 1 && r.group.position.y === 0 && !nan);
  check('the jockey sits the saddle and her feet are in the irons', hipOff < 0.1 && footOff < 0.06, `hips off the seat ${fmt(hipOff)}, feet off the irons ${fmt(footOff)}${body ? '' : ' (irons from HORSE.stirrup)'}`);
  check('a rider is two draw calls (the horse, the jockey)', drawCalls(r.group) <= 3, `${drawCalls(r.group)} draw calls, ${triangles(r.group)} triangles`);
  // four at a gallop: their updates and their matrices, a frame
  const four = [0, 1, 2, 3].map((i) => rider({ silk: [0xb23a48, 0x2f6fb0, 0xd08a2a, 0x3a8a5a][i] }, { parent, at: { x: i * 2, z: 0, facing: 0 }, seed: 100 + i }));
  for (const f of four) f.setPace(14);
  const frame = () => {
    for (const f of four) {
      f.place({ x: f.x, z: f.z + 14 * DT, facing: 0 });
      f.update(DT);
      f.group.updateMatrixWorld(true);
    }
  };
  for (let i = 0; i < 240; i++) frame();
  const batches = [];
  for (let b = 0; b < 7; b++) {
    const t0 = performance.now();
    for (let i = 0; i < 300; i++) frame();
    batches.push((performance.now() - t0) / 300);
  }
  batches.sort((a, b) => a - b);
  const ms = batches[3];
  check('four riders at a gallop under 0.4 ms a frame', ms < 0.4, `${fmt(ms, 3)} ms (median of 7 batches; best ${fmt(batches[0], 3)})`);
  const hid = four[0];
  hid.show(false);
  const was = hid.rig.chest.quaternion.clone();
  for (let i = 0; i < 30; i++) hid.update(DT);
  check('a hidden rider is not stepped', hid.rig.chest.quaternion.equals(was) && !hid.group.visible);
  let freed = 0;
  r.group.traverse((o) => {
    if (o.isMesh) o.geometry.addEventListener('dispose', () => freed++);
  });
  r.dispose();
  check('a rider disposed leaves its parent and frees its geometry', r.group.parent === null && freed > 0, `${freed} geometries`);
}

// ---- 8. the cost of a figure: near, far, beyond, hidden; and dispose ----
{
  const parent = new THREE.Group();
  const p = person('smith', { parent, at: { x: 0, z: 0, facing: 0 }, seed: 1, chore: 'hammer' });
  const time = (him, n = 1200) => {
    const t0 = performance.now();
    for (let i = 0; i < n; i++) p.update(DT, him);
    return ((performance.now() - t0) / n) * 1000; // µs a call
  };
  time(NEAR, 300);
  const near = time(NEAR);
  const far = time({ x: 40, z: 0 });
  const beyond0 = snap(p);
  const beyond = time({ x: 80, z: 0 });
  const still = apart(beyond0, snap(p));
  p.show(false);
  const hid0 = snap(p);
  const hidden = time(NEAR);
  const stillHidden = apart(hid0, snap(p));
  console.log(`     a smith at the anvil: ${fmt(near, 1)} µs a step near, ${fmt(far, 1)} out at 40, ${fmt(beyond, 2)} beyond 60, ${fmt(hidden, 2)} hidden`);
  check('beyond 60 of him no joint is turned', still < 1e-6 && beyond < near * 0.2, `apart ${still}`);
  check('out at 40, one step in four', far < near * 0.5);
  check('show(false) stops the stepping cost', stillHidden < 1e-6 && hidden < near * 0.05 && !p.group.visible, `apart ${stillHidden}, visible ${p.group.visible}`);
  p.show(true);
  let freed = 0;
  p.group.traverse((o) => {
    if (o.isMesh) o.geometry.addEventListener('dispose', () => freed++);
  });
  const count = (() => {
    let n = 0;
    p.group.traverse((o) => {
      if (o.isMesh) n++;
    });
    return n;
  })();
  p.dispose();
  check('dispose() takes the group off its parent and frees its geometry', p.group.parent === null && !parent.children.includes(p.group) && freed === count, `${freed} of ${count}`);
}

// ---- 9. the show bout ----
{
  const a = person('knight', { at: { x: 0, z: 0, facing: 0 }, seed: 1 });
  const b = person('knight', { at: { x: 1.8, z: 0.3, facing: 0 }, seed: 2 });
  const set = bout(a, b);
  const hits = { a: [], b: [] };
  let nan = false;
  for (let t = 0; t < 12; t += DT) {
    a.update(DT, NEAR);
    b.update(DT, NEAR);
    if (a.hit) hits.a.push(t);
    if (b.hit) hits.b.push(t);
    if (!finite(a) || !finite(b)) nan = true;
  }
  const faceA = Math.atan2(b.x - a.x, b.z - a.z);
  const faceB = Math.atan2(a.x - b.x, a.z - b.z);
  const off = (x, y) => Math.abs(Math.atan2(Math.sin(x - y), Math.cos(x - y)));
  const gap = hits.a.length && hits.b.length ? Math.min(...hits.b.map((t) => Math.min(...hits.a.map((s) => Math.abs(t - s))))) : 0;
  check('bout: two knights face each other and spar', set && !nan && off(a.group.rotation.y, faceA) < 0.01 && off(b.group.rotation.y, faceB) < 0.01 && hits.a.length >= 2 && hits.b.length >= 2, `blows ${hits.a.length} and ${hits.b.length}`);
  check('…one cutting while the other parries (a half round apart)', gap > 1.2, `nearest two blows ${fmt(gap, 2)} s apart`);
}

console.log(failed ? `${failed} FAILED` : 'all good');
process.exit(failed ? 1 : 0);
