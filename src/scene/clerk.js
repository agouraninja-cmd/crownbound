import { CONFIG } from '../state/config.js';
import { planPath } from '../player/pathfind.js';

// The clerk of the Exchequer and his day. He lives in the wayside house on the
// north knoll (src/scene/houses/wayside.js) and keeps the hours of the light:
// a little after sunrise he comes out of his door and walks down to his booth
// by the path; at dusk he shuts his ledger, comes out of the booth by its open
// side and walks home; he goes in at his door and shuts it, and a while after
// his fire is banked and his windows go dark — he is abed. Where he ought to
// be is the clock's alone (clerkDay / clerkAbed are pure); nothing is saved.
//
// He is a robed villager like the miller, so he walks as the miller does — the
// whole figure carried, a bob and a sway, his arms let down from the counter
// to swing at his sides. His road is planned once at load (pathfind.js, round
// every static collider) from the booth's open side to his doorstep. The
// Treasury is not his to close: E at the counter opens it at any hour.

const C = CONFIG.clerk;

// his door's leaf, radians open: shut · ajar (pulled to behind him by day, the house aired) · wide, to pass through
const SHUT = 0;
const AJAR = 0.5;
const WIDE = 1.5;
const LEAF_RATE = 2.6; // radians a second
const LATE = 20 * 60; // seconds: a walk this overdue is still walked (and always, with the player by)…
const WATCHED = 25; // …within this many paces of him; else he is simply put where the clock says
const STEP = 0.5; // his stride, units: a bob each step, an arm's swing each two
const BANKED = 0; // what his windows show once he is abed: dark, as a cold house's (his fire is banked, his shutters to)

const hourOf = (d) => d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Where he belongs at this hour of the clock: at his 'booth' from `comes` to
// `leaves`, else at 'home'.
export function clerkDay(h) {
  return h >= C.comes && h < C.leaves ? 'booth' : 'home';
}
// Is he abed at this hour (his windows dark)? Only ever while he is at home.
export function clerkAbed(h) {
  return h >= C.abed || h < C.rises;
}
// seconds since the clock last moved him (to the booth at `comes`, home at `leaves`)
function sinceTurn(h) {
  const turn = clerkDay(h) === 'booth' ? C.comes : C.leaves;
  return ((((h - turn) % 24) + 24) % 24) * 3600;
}

// figure: { group, sway, head, armR, armL } as buildExchequer made him (he faces his group's +x)
// booth: { x, z, rotY } the Exchequer as it stands · door: village.doors.wayside
// colliders: the world's list (planned round at load; his own body joins it while he walks)
// avoid: colliders to leave out of the plan (the ones that move) · clock(): the moment his day is read from
// glow(k): how much of his hearth his windows show after dark (1 up, BANKED abed)
export function createClerk({ figure, booth, door, colliders, avoid = [], terrainHeight, clock, glow }) {
  const { group, armR, armL } = figure;
  group.rotation.order = 'YXZ'; // turned to his way, then his sway about his own forward line

  const cos = Math.cos(booth.rotY);
  const sin = Math.sin(booth.rotY);
  const inBooth = (lx, lz) => ({ x: booth.x + lx * cos + lz * sin, z: booth.z - lx * sin + lz * cos });
  const AT_WORK = booth.rotY + Math.PI / 2; // his facing behind the counter (the booth's +x)
  const STAND = inBooth(0.05, 0);
  // out by the open side: between the table's end and the coffer, under the
  // eave, and out a pace clear of the booth
  const GATE = [inBooth(0.1, 0.4), inBooth(0.1, 1.45), inBooth(0.3, 2.15)];

  const out = { x: Math.sin(door.facing), z: Math.cos(door.facing) }; // the way out of his door
  const along = { x: Math.cos(door.facing), z: -Math.sin(door.facing) };
  const fromDoor = (o) => ({ x: door.x + out.x * o, z: door.z + out.z * o });
  const DOORSTEP = fromDoor(0.62);
  const SILL = fromDoor(0.04);
  const WITHIN = fromDoor(-(door.depth + 0.35)); // gone into the dark of the house
  const wallOut = (p) => (p.x - door.x) * out.x + (p.z - door.z) * out.z;
  // how far into his doorway he stands (0 out of doors; only in the doorway itself, not anywhere behind his wall's line)
  const inDoor = (p) => {
    const aside = Math.abs((p.x - door.x) * along.x + (p.z - door.z) * along.z);
    return aside < door.w / 2 + 0.3 && wallOut(p) > -(door.depth + 1) ? Math.max(0, -wallOut(p)) : 0;
  };

  // the road between, planned once round everything that stands still
  const fixed = colliders.filter((c) => !avoid.includes(c));
  const road = planPath(fixed, GATE[2], DOORSTEP) ?? [DOORSTEP];
  const WAY = [GATE[2], ...road]; // booth to doorstep, outside

  // what is under his feet: the earth, his doorstep, or his own floor
  function footing(p) {
    const ground = terrainHeight(p.x, p.z);
    const o = wallOut(p);
    const aside = Math.abs((p.x - door.x) * along.x + (p.z - door.z) * along.z);
    if (aside > door.w / 2 + 0.25 || o > 0.62) return ground;
    const floor = door.y + (o < 0 ? 0.012 : 0.022);
    return o < 0.4 ? floor : floor + (ground - floor) * ((o - 0.4) / 0.22);
  }

  // His own materials, so that going in at his door he can take on the dark of
  // the house (one program, as every baked thing's: nothing is recompiled).
  const cloth = [];
  group.traverse((o) => {
    if (o.isMesh) {
      o.material = o.material.clone();
      cloth.push({ m: o.material, base: o.material.color.clone() });
    }
  });
  let dimmed = -1;
  function dim(k) {
    k = Math.max(0, Math.min(1, k));
    if (Math.abs(k - dimmed) < 0.01) return;
    dimmed = k;
    for (const c of cloth) c.m.color.copy(c.base).multiplyScalar(1 - 0.85 * k);
  }

  const pos = { x: STAND.x, z: STAND.z };
  let facing = AT_WORK;
  let where = null; // 'booth' | 'home': where he is, or — while a plan is in hand — where he is bound
  let plan = []; // steps, each (dt) => done, the first in hand
  let shown = true;
  let moving = false;
  let walked = 0; // units walked, all told: his stride's phase
  let stride = 0; // 0 standing … 1 walking, eased
  let leaf = SHUT;
  let leafTo = SHUT;
  let pace = 1; // the smoke suite quickens him (hurry); his timetable is the clock's
  let clockFn = clock;
  let holding = false;
  let abed = false;
  let armsAt = -1; // the arms' last walking weight (they are left to the gestures at the counter)
  const him = { x: Infinity, z: Infinity };
  const body = { x: 1e4, z: 1e4, r: 0.3 }; // what stops the player walking through him, on his road
  colliders.push(body);

  const api = {
    held: null, // () => true while he should not leave his counter (main.js: the player is at his ledger)
    onSound: null, // (kind 'creak' | 'shut', vol 0..1) his door, as loud as it is near
    onEvent: null, // ('leaves' | 'home' | 'abed' | 'comes', near) — near: the player is within a few paces of him
  };
  const tell = (kind) => api.onEvent?.(kind, Math.hypot(him.x - pos.x, him.z - pos.z));

  // ---------- the steps a plan is made of ----------
  const now = (fn) => () => {
    fn();
    return true;
  };
  let passes = 0; // times his door has stood wide for him (the smoke suite counts them)
  const swing = (to) => () => {
    leafTo = to;
    const done = Math.abs(leaf - to) < 0.05;
    if (done && to === WIDE) passes += 1;
    return done;
  };
  const turn = (to) => (dt) => {
    facing += wrap(to - facing) * (1 - Math.exp(-dt * 6));
    return Math.abs(wrap(to - facing)) < 0.05;
  };
  // the player stood in his way: a little ahead of him and on his line
  function inTheWay() {
    const dx = him.x - pos.x;
    const dz = him.z - pos.z;
    const ahead = dx * Math.sin(facing) + dz * Math.cos(facing);
    const aside = dx * Math.cos(facing) - dz * Math.sin(facing);
    return ahead > 0 && ahead < 0.95 && Math.abs(aside) < 0.6;
  }
  const walk = (p) => (dt) => {
    const dx = p.x - pos.x;
    const dz = p.z - pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.04) return true;
    const want = Math.atan2(dx, dz);
    facing += wrap(want - facing) * (1 - Math.exp(-dt * 7));
    if (shown && inTheWay()) return false; // he waits for the player to step aside
    const off = Math.abs(wrap(want - facing));
    const step = Math.min(d, C.pace * pace * dt * (off > 1.2 ? 0.25 : 1)); // a sharp corner is turned, not slid round
    pos.x += (dx / d) * step;
    pos.z += (dz / d) * step;
    walked += step;
    moving = true;
    return d - step < 0.04;
  };

  function appear(at, turned) {
    pos.x = at.x;
    pos.z = at.z;
    facing = turned;
    shown = true;
  }
  function vanish() {
    shown = false;
  }

  // ---------- his two walks ----------
  // home: out of the booth by its open side, up the road, in at his door, which he shuts
  function goHome() {
    where = 'home';
    tell('leaves');
    plan = [
      ...GATE.map(walk),
      ...WAY.slice(1).map(walk),
      turn(door.facing + Math.PI),
      swing(WIDE),
      walk(SILL),
      walk(WITHIN),
      now(vanish),
      swing(SHUT),
      now(() => tell('home')),
    ];
  }
  // to work: out of his door (pulled to behind him), down the road, in at the booth's side, to his counter
  function goToWork() {
    where = 'booth';
    const back = [...WAY].reverse(); // doorstep … the booth's side
    plan = [
      swing(WIDE),
      now(() => appear(WITHIN, door.facing)),
      walk(SILL),
      walk(DOORSTEP),
      now(() => (leafTo = AJAR)), // pulled to behind him
      ...back.slice(1).map(walk),
      walk(GATE[1]),
      walk(GATE[0]),
      walk(STAND),
      turn(AT_WORK),
      now(() => tell('comes')),
    ];
  }

  // put where he belongs with nothing to watch: at a load, or the clock moved a long way
  function place(at) {
    plan = [];
    where = at;
    if (at === 'booth') {
      appear(STAND, AT_WORK);
      leaf = leafTo = AJAR;
    } else {
      appear(WITHIN, door.facing);
      vanish();
      leaf = leafTo = SHUT;
    }
  }

  let started = false;
  api.update = (dt, p) => {
    const hold = !!api.held?.();
    if (p) {
      him.x = p.x;
      him.z = p.z;
    }
    holding = hold;
    const h = hourOf(clockFn());
    const want = clerkDay(h);
    const late = sinceTurn(h);
    const fresh = !started;
    if (!started) {
      started = true;
      // a load just after he should have set out finds him setting out; any other, where he belongs
      place(late < LATE ? (want === 'home' ? 'booth' : 'home') : want);
    }
    if (plan.length === 0 && where !== want) {
      const watched = Math.hypot(him.x - pos.x, him.z - pos.z) < WATCHED;
      if (late > LATE && !watched && !(shown && where === 'booth' && hold)) place(want);
      else if (want === 'booth') goToWork();
      else if (!hold) goHome(); // not while the player is at his ledger: he waits till it is shut
    }

    // the plan in hand: as many steps as finish at once (no step is a frame's wait for nothing)
    moving = false;
    for (let guard = 0; plan.length && guard < 8; guard++) {
      if (!plan[0](dt)) break;
      plan.shift();
    }

    // his door, as it stands
    if (leaf !== leafTo) {
      const was = leaf;
      leaf += Math.sign(leafTo - leaf) * Math.min(Math.abs(leafTo - leaf), LEAF_RATE * dt);
      const vol = 1 - Math.hypot(him.x - door.x, him.z - door.z) / 14;
      if (vol > 0.05 && was < 0.02 && leaf >= 0.02) api.onSound?.('creak', vol); // as it leaves its frame
      if (vol > 0.05 && leaf === leafTo && leaf === SHUT) api.onSound?.('shut', vol);
    }
    door.pivot.rotation.y = door.swing * leaf;

    // abed: his fire banked and his windows dark, once he is home and the hour is late
    const nowAbed = where === 'home' && plan.length === 0 && clerkAbed(h);
    if (nowAbed !== abed) {
      abed = nowAbed;
      glow?.(abed ? BANKED : 1);
      if (abed && !fresh) tell('abed'); // (not at a load: he was abed already)
    }

    // the figure: on his feet where he stands, turned his way, bobbing and swaying as he walks
    stride += ((moving ? 1 : 0) - stride) * (1 - Math.exp(-dt * 6));
    group.visible = shown;
    const ph = (walked / STEP) * Math.PI;
    group.position.set(pos.x, footing(pos) + Math.abs(Math.sin(ph)) * 0.03 * stride, pos.z);
    group.rotation.y = facing - Math.PI / 2;
    group.rotation.x = Math.sin(ph) * 0.04 * stride;
    arms(stride, ph);
    dim((inDoor(pos) - 0.1) / 0.7); // in at his door, the dark of the house takes him

    // what stops the player: him, while he is out on his road (the booth stops a man at the counter)
    const solid = shown && plan.length > 0 && Math.hypot(pos.x - booth.x, pos.z - booth.z) > 1.6 && Math.hypot(pos.x - door.x, pos.z - door.z) > 0.3;
    body.x = solid ? pos.x : 1e4;
    body.z = solid ? pos.z : 1e4;
  };

  // His arms: forward onto the counter at work (alive.js's gestures move them
  // there), let down to swing at his sides as he walks. Each arm's pivot is at
  // its middle, so it is placed from the shoulder for the angle it is at.
  const HALF = 0.18; // half an arm
  function arms(w, ph) {
    if (w < 0.002) {
      if (armsAt !== 0) {
        for (const [arm, side] of [[armR, -1], [armL, 1]]) {
          arm.position.set(0.2, 0.1, side * 0.13);
          arm.rotation.z = -1.15;
        }
        armsAt = 0;
      }
      return;
    }
    armsAt = w;
    for (const [arm, side] of [[armR, -1], [armL, 1]]) {
      const swing = Math.sin(ph) * 0.32 * side;
      const rz = -1.15 + (-Math.PI + swing + 1.15) * w;
      const sx = 0.036 - 0.036 * w;
      const sy = 0.026 + (0.24 - 0.026) * w;
      const sz = 0.13 + (0.2 - 0.13) * w;
      arm.position.set(sx - HALF * Math.sin(rz), sy + HALF * Math.cos(rz), side * sz);
      arm.rotation.z = rz;
    }
  }

  // for alive.js (it is his `stroll`): where he stands, and whether he is at his counter to fidget or out of sight
  api.pose = () => ({ x: pos.x, z: pos.z, bodyYaw: facing });
  api.idle = () => shown && plan.length === 0 && where === 'booth';
  api.away = () => !shown;
  // for main.js and the smoke suite
  api.walking = () => plan.length > 0;
  api.where = () => where;
  api.abed = () => abed;
  api.collider = body;
  api.road = () => [STAND, ...GATE, ...WAY.slice(1), SILL, WITHIN];
  api.places = { STAND, GATE, DOORSTEP, SILL, WITHIN, door };
  api.setClock = (fn) => (clockFn = fn ?? clock);
  api.hurry = (k) => (pace = k);
  api.state = () => ({ where, walking: plan.length > 0, x: pos.x, z: pos.z, facing, shown, leaf, abed, holding, steps: plan.length, passes });
  return api;
}
