// MARTIA — THE BODY IN THE CITY, checked in plain node (a dev tool, not the game). Owner: CORE-body (2026-12-07).
//   node scripts/bench/martia-body.node.mjs [--base <dir>]
// <dir>: a bare copy of the commit the body was built on (the ride's REPLAY runs that commit's player.js beside
// this tree's on the very same keys and ground; without it the replay is not run, and the last line says so).
//
// It builds the whole world as main.js does, makes a REAL player (player.js: his keys pressed through his own
// listeners) and a horse under him, loads the FIXTURE (world.martia.load({ fixture: true }) — the city's small true
// corner by the South Gate), begins the glue (martia.js initMartia) with a stood-in game, and checks:
//   · THE HORSE: the ride at home is what it was — walk, canter, gallop, a turn and a stop ridden on the old
//     player.js and on this one, the same x, z, facing, pace and toll at every step (at 1/60 s exactly; at 1/30 and
//     1/20 to 1e-6); floors.js `reaches` with a body height; a man walks through the gate and under the doorway's
//     lintel, and a full gallop at 1/60, 1/30 and 1/20 is stopped by the lintel (and, the lintel taken away, goes
//     through), by a room's 0.3 wall, by a 1.0-thick rect laid on world.colliders and by the 2.4 city wall;
//   · PEACE and PACE: peaceful inside the walls, not on the ring or in the yard (peace: false), put back exactly
//     as he leaves (out only CITY_MARGIN beyond the walls); a swing refused for peace in the streets and thrown
//     on the ring; a gallop through the gate reined to a trot, never above 6 in the streets, let go on the course
//     (onCourse), a district's own cap over the city's; ONE guard's word at the first spur of a visit, again
//     the next visit;
//   · E: nearest() only in the walls, the nearer spot, a spot that is off never, seated only the seat's
//     district, mounted only a 'race' spot; interact() to the spot's own district;
//   · SITTING: sitDown(spot.seat) sets him on the seat in the university chairs' pose, his hips 0.46 above the
//     ground (measured on his body), seated() says so; a movement key stands him at seat.stand and the district
//     is told abort('stood'); moveTo and ride.placeAt;
//   · TIME AND KEYS: later() and fade() run in update(dt) alone (nothing passes on the wall's clock), the keys
//     withheld and the screen dark through a fade and handed back after; abortAll drops them all (a fade → false)
//     and hands nothing back; ride.hold; the hail's one limiter (6 s, never in a talk, never quiet) and its tag;
//   · A TALK: a priced reply he cannot pay for is put off by ctx.runTalk; talk.js draws { text, price, off } and
//     will not let an off one be picked, and draws a talk of strings BYTE FOR BYTE as the old talk.js (--base);
//   · THE CAMERA: a TURNED room keeps the eye in its own frame; an open zone keeps none; at home, before the city
//     stands, main.js's own room and guard functions (read out of main.js) give the very eye the hovel's box did;
//   · HIDE: every entry of world.home, the rats, the four housewives' lamps and flames (main.js's own homeExtras,
//     from housewife.js's `lights`), the wife's things (wife.js groups()) and a stood-in ascent.homeObjects()
//     hidden by layers while the city holds him,
//     a thing added under a hidden handle hidden the next step (a grandchild within half a second: R31), his
//     horse kept while near, all shown again as he leaves;
//     with no homeObjects at all, nothing breaks;
//   · the test world's `martia` command (door.js); main.js's own lines (facts' name and doneToday, the
//     panel guard, E's last branch, the R6 road, the edge's words, the gate's word, the step's order); and every
//     word the player reads of this through the words rule (martia-words.mjs).
// Prints one `all good: …` line; exits 1 on any fault.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const BASE_DIR = args.includes('--base') ? path.resolve(args[args.indexOf('--base') + 1]) : null;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const source = (f) => readFileSync(path.join(ROOT, f), 'utf8');

// what node lacks for a player's F key and the talk box's sound (a sound is nothing here)
globalThis.HTMLInputElement ??= class {};
globalThis.HTMLTextAreaElement ??= class {};
globalThis.HTMLButtonElement ??= class {};
const nothing = () => new Proxy(function () {}, { get: (t, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : nothing()), apply: () => nothing(), construct: () => nothing(), set: () => true });
globalThis.AudioContext = function () {
  return nothing();
};
// the wall's clock, ours to move (a double tap of a key is a roll by it; a fresh line of a talk is deaf for 300 ms)
let wall = 1e6;
performance.now = () => wall;

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld, toMap, mapToWorldFacing, MARTIA, ROAD, REALM_BOUND, nearestOnRoad } = await import('../../src/scene/realm.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createPlayer } = await import('../../src/player/player.js');
const { RIG } = await import('../../src/player/playerMesh.js');
const { reaches, BODY_HEIGHT } = await import('../../src/scene/floors.js');
const { CONFIG } = await import('../../src/state/config.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { martiaDoor, PEACE_WORDS } = await import('../../src/martia/door.js');
const M = await import('../../src/martia/martia.js');
const GATE = await import('../../src/scene/martia/gate.js');
const S = await import('../../src/state/state.js');
const { FIXTURE } = await import('../../src/scene/martia/fixture.js');
const { checkLines } = await import('./martia-words.mjs');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const said = []; // every line a player reads of this, for the words rule at the end
const listed = []; // the test world's long answers (a list of places): the words rule, without the speech box's length
const RD = CONFIG.travel.ride;

// ---------- the world, as main.js builds it ----------
S.loadState();
const now = new Date(2026, 11, 7, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const W = (mx, mz) => toWorld(mx, mz);
const F = (fm) => mapToWorldFacing(fm);
const NORTH_MAP = Math.PI; // a facing on the map: into the city from the South Gate (-z)
const EAST_MAP = Math.PI / 2;
const WEST_MAP = -Math.PI / 2;
want(world.colliders.every((c) => c.y0 === undefined), 'a collider of the old world has heights (none had: the plough’s probe now feels heights)');

// a body of his, its keys pressed through its own listeners (createPlayer listens on window)
function makeBody(create, at) {
  const got = [];
  const was = globalThis.addEventListener;
  globalThis.addEventListener = (type, f) => got.push([type, f]);
  let p;
  try {
    p = create(scene, at);
  } finally {
    globalThis.addEventListener = was;
  }
  p.trySpend = () => true;
  p.tired = 0;
  p.tire = (n) => (p.tired += n);
  p.setEnabled(true);
  const down = got.filter(([t]) => t === 'keydown').map(([, f]) => f);
  const up = got.filter(([t]) => t === 'keyup').map(([, f]) => f);
  const held = new Set();
  const ev = (code) => ({ code, key: '', repeat: false, ctrlKey: false, metaKey: false, altKey: false, target: null, preventDefault() {} });
  // hold exactly these keys (the wall's clock moved on first, so that no press is a double tap)
  p.hold = (...codes) => {
    wall += 5000;
    for (const c of [...held]) {
      if (codes.includes(c)) continue;
      held.delete(c);
      for (const f of up) f(ev(c));
    }
    for (const c of codes) {
      if (held.has(c)) continue;
      held.add(c);
      for (const f of down) f(ev(c));
    }
  };
  p.tap = (code) => {
    wall += 5000;
    for (const f of down) f(ev(code));
    for (const f of up) f(ev(code));
  };
  return p;
}
// a horse to sit: her place, pace and turn (her body's gait is horse.js's and no business of this file)
const makeSteed = (x, z, facing) => ({ x, y: 0, z, facing, pitch: 0, speed: 0, turn: 0, rider: null, body: { saddle: null, stance: null }, step() {} });
function mountAt(p, x, z, facing) {
  if (p.riding) p.dismount({ atOnce: true });
  p.respawn(x, z);
  const s = makeSteed(x, z, facing);
  want(p.mount(s) === true, 'he could not be put in the saddle');
  p.hold();
  for (let i = 0; i < 40; i++) p.update(1 / 60, facing + Math.PI, world.colliders); // up, and sat (MOUNT_TIME)
  return s;
}
const WIDE = { x: MARTIA.x, z: MARTIA.z, r: 2000 }; // (the land's edge is LAND's: here it is far off)

// =====================================================================================================
// 1. THE RIDE AT HOME, REPLAYED: the old player.js beside this one (before the city is loaded)
// =====================================================================================================
let replayed = 'not run (no --base)';
if (BASE_DIR) {
  const OLD = await import(pathToFileURL(path.join(BASE_DIR, 'src/player/player.js')).href);
  const start = ROAD.at(40);
  const facing0 = Math.atan2(start.dx, start.dz);
  // (his eye kept on the road ten paces ahead of where she is, as a man rides it: she stays on it, clear of every
  // tree and wall — where nothing is run into, a step taken in hops is the step taken whole)
  const SCRIPT = [
    [0.6, []],
    [2, ['KeyC', 'KeyW']], // a walk
    [3, ['KeyW']], // a canter
    [6, ['ShiftLeft', 'KeyW']], // a gallop, round the road's bends
    [0.5, ['ShiftLeft', 'KeyW', 'KeyD']], // a sharp turn at the gallop
    [2.5, ['ShiftLeft', 'KeyW']],
    [3, []], // a stop
  ];
  const ahead = (s) => {
    const q = ROAD.at(nearestOnRoad(s.x, s.z).along + 10);
    return Math.atan2(q.x - s.x, q.z - s.z) + Math.PI;
  };
  const results = [];
  for (const dt of [1 / 60, 1 / 30, 1 / 20]) {
    const bodies = [makeBody(createPlayer, start), makeBody(OLD.createPlayer, start)];
    const horses = bodies.map((p) => {
      p.bound = REALM_BOUND;
      return mountAt(p, start.x, start.z, facing0);
    });
    let worst = 0;
    let top = 0;
    let steps = 0;
    for (const [seconds, keys] of SCRIPT) {
      for (const p of bodies) p.hold(...keys);
      for (let i = 0; i < Math.round(seconds / dt); i++) {
        bodies.forEach((p, k) => p.update(dt, ahead(horses[k]), world.colliders));
        const [a, b] = horses;
        const [pa, pb] = bodies;
        const d = Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z), Math.abs(a.facing - b.facing), Math.abs(a.speed - b.speed), Math.abs(pa.tired + pa.fatigue - (pb.tired + pb.fatigue)));
        worst = Math.max(worst, d);
        top = Math.max(top, a.speed);
        steps++;
      }
    }
    const [a] = horses;
    const travelled = Math.hypot(a.x - start.x, a.z - start.z);
    results.push(`${Math.round(1 / dt)} Hz ${worst === 0 ? 'equal' : worst.toExponential(1)}`);
    want(dt === 1 / 60 ? worst === 0 : worst < 1e-6, `the ride at ${Math.round(1 / dt)} steps a second is not the old ride: they part by ${worst} over ${steps} steps`);
    want(top > RD.gallop * 0.97 && top <= RD.gallop && travelled > 120 && Math.abs(a.speed) < 0.3, `the replay did not gallop and stop (top ${top.toFixed(2)}, ${travelled.toFixed(0)} paces, ends at ${a.speed.toFixed(2)})`);
    want(RD.gallop / 60 < 0.28, 'a gallop at 1/60 s is more than one hop (the replay would not be exact)');
    for (const p of bodies) {
      p.dismount({ atOnce: true });
      scene.remove(p.mesh.group);
    }
  }
  replayed = results.join(', ');
}

// =====================================================================================================
// 2. THE CAMERA AT HOME before the city stands: main.js's own functions give the eye the old one gave
// =====================================================================================================
const mainSrc = source('src/main.js');
const grab = (re, what) => {
  const m = re.exec(mainSrc);
  want(!!m, `main.js has no ${what}`);
  return m?.[0] ?? '';
};
// (main.js's own, with the masters' insides as main.js makes them before any is built: the land and nothing else)
const insides = createInsides(terrainHeight);
const homeRoom = new Function('world', 'insides', `${grab(/const villageRooms = \(x, y, z\) => \{[\s\S]*?\n\};/, 'villageRooms')}; return villageRooms;`)(world, insides);
const homeSight = new Function('world', 'insides', `${grab(/const homeSight = \(x, y, z, dx, dy, dz, length\) => \{[\s\S]*?\n\};/, 'homeSight')}; return homeSight;`)(world, insides);
const oldSight = (x, y, z, dx, dy, dz, length) => Math.min(world.village.sight(x, y, z, dx, dy, dz, length), world.foregate.sight(x, y, z, dx, dy, dz, length)); // (main.js before)
const canvas = document.createElement('canvas');
const makeEye = () => {
  const camera = new THREE.PerspectiveCamera(60, 1.6, 0.1, 900);
  return { camera, eye: createOrbitCamera(camera, canvas, () => false) };
};
{
  const before = makeEye();
  const after = makeEye();
  before.eye.setInterior(world.hovelInterior);
  before.eye.setGuard(oldSight);
  after.eye.setGround(insides.groundAt); // (as main.js wires the village's eye)
  after.eye.setInterior(homeRoom);
  after.eye.setGuard(homeSight);
  const H = world.hovelInterior;
  const cx = (H.minX + H.maxX) / 2;
  const cz = (H.minZ + H.maxZ) / 2;
  const target = new THREE.Vector3(cx + 9, 0, cz + 2);
  let worst = 0;
  let wasIn = 0;
  for (let i = 0; i < 900; i++) {
    // in from outside, about the room, out again, along a neighbour's wall
    const t = i / 900;
    const k = t < 0.5 ? t * 2 : 2 - t * 2;
    target.set(cx + 9 * (1 - k) + Math.sin(i / 40) * 0.6, 0, cz + 2 * (1 - k) + Math.cos(i / 55) * 0.6);
    target.y = world.village.groundAt?.(target.x, target.z) ?? 0;
    if (i === 300) for (const e of [before, after]) e.eye.setView(1.1, 0.5, 7);
    before.eye.update(1 / 60, target);
    after.eye.update(1 / 60, target);
    worst = Math.max(worst, before.camera.position.distanceTo(after.camera.position), Math.abs(before.eye.indoors() - after.eye.indoors()));
    wasIn = Math.max(wasIn, after.eye.indoors());
  }
  want(worst === 0 && wasIn > 0.9, `the eye at home is not the eye it was (they part by ${worst}; indoors at most ${wasIn.toFixed(2)})`);
  for (let i = 0; i < 40; i++) {
    const a = [cx + i, 1.5, cz - i * 0.7, 0.6, -0.1, 0.79, 12];
    const n = Math.hypot(a[3], a[4], a[5]);
    a[3] /= n;
    a[4] /= n;
    a[5] /= n;
    want(homeSight(...a) === oldSight(...a), 'the guard at home is not what it was before the city stands');
  }
}

// =====================================================================================================
// 3. THE CITY: the fixture loaded, as the contract bench loads it
// =====================================================================================================
const city = await world.martia.load({ fixture: true });
want(!!city?.stats?.().fixture, 'the fixture was not built');
const R = FIXTURE.room;
const D = FIXTURE.doorway;
const spotById = (id) => city.spots.find((s) => s.id === id);
const mapOf = (x, z) => toMap(x, z);
const roomIdAt = (x, y, z) => city.roomAt(x, y, z)?.id ?? null;
const lintel = city.colliders.find((c) => c.y0 !== undefined);
want(!!lintel && lintel.y0 === 2.2, 'the fixture’s doorway has no lintel at 2.2');
// floors.js: a man passes under a lintel; a horse with him up (2.6) does not; no heights, every body
want(!reaches(lintel, 0) && !reaches(lintel, 0, BODY_HEIGHT) && reaches(lintel, 0, 2.6) && reaches({ x: 0, z: 0, r: 1 }, 0, 2.6) && reaches({ x: 0, z: 0, r: 1 }, 0), 'reaches(c, feetY, body) does not tell a man from a mounted man under the lintel');

// ---------- a man on foot: through the gate and in under the lintel ----------
const P = makeBody(createPlayer, W(0, -14));
P.bound = WIDE;
// The city's ground is LAND's: level at 0 inside the walls (the fixture's room stands on 0, its lintel at 2.2 over
// that). Where the land under it is not yet laid level (the commit the body was built on: about −0.8 there), the
// bench lays it level itself, for his feet and her hooves alike; where it is, the land is used as it is.
const LAND_LEVEL = Math.abs(terrainHeight(W(D.mx, D.mz).x, W(D.mx, D.mz).z)) < 0.05;
if (!LAND_LEVEL) P.groundAt = () => 0;
function walk(p, fromM, facingMap, seconds, dt = 1 / 60) {
  const w = W(fromM[0], fromM[1]);
  p.respawn(w.x, w.z);
  const f = F(facingMap);
  p.faceToward(w.x + Math.sin(f), w.z + Math.cos(f));
  p.hold('KeyW');
  for (let i = 0; i < Math.round(seconds / dt); i++) p.update(dt, f + Math.PI, world.colliders);
  p.hold();
  for (let i = 0; i < 30; i++) p.update(dt, f + Math.PI, world.colliders);
  return mapOf(p.pos.x, p.pos.z);
}
{
  const m = walk(P, [0, -16], NORTH_MAP, 3.5);
  want(m.z < FIXTURE.gate.mz - 4 && city.holds(P.pos.x, P.pos.z), `a man walking north did not pass the South Gate (he stands at map ${m.x.toFixed(1)}, ${m.z.toFixed(1)})`);
  const n = walk(P, [D.mx - 2.5, D.mz], EAST_MAP, 1.0);
  want(n.x > D.mx + 0.8 && roomIdAt(P.pos.x, P.pos.y, P.pos.z) === R.id, `a man did not walk in under the doorway’s lintel (he stands at map ${n.x.toFixed(2)}, ${n.z.toFixed(2)})`);
}

// ---------- a full gallop: stopped by the lintel, the room's 0.3 wall, a 1.0 rect, the 2.4 city wall ----------
const wideRect = (() => {
  const w = W(0, -70);
  return { minX: w.x - 0.5, maxX: w.x + 0.5, minZ: w.z - 6, maxZ: w.z + 6 }; // 1.0 thick across the world's x
})();
const GALLOPS = [
  // name, start (map), facing, how far past is through (map or world), does it pass with the lintel gone?
  { name: 'the doorway’s lintel', at: () => ({ ...W(D.mx - 6, D.mz), facing: F(EAST_MAP) }), through: (s) => mapOf(s.x, s.z).x > D.mx - 0.35, lintelOnly: true },
  { name: 'a room’s 0.3 wall', at: () => ({ ...W(R.x1 + 7, (R.z0 + R.z1) / 2), facing: F(WEST_MAP) }), through: (s) => mapOf(s.x, s.z).x < R.x1 + 0.35 },
  { name: 'a 1.0-thick rect', at: () => ({ x: wideRect.minX - 9, z: (wideRect.minZ + wideRect.maxZ) / 2, facing: Math.PI / 2 }), through: (s) => s.x > wideRect.minX - 0.3, rect: true },
  { name: 'the 2.4 city wall', at: () => ({ ...W(12, -36), facing: F(0) }), through: (s) => mapOf(s.x, s.z).z > FIXTURE.wall[1].mz - FIXTURE.wall[1].halfZ - 0.3 }, // (from inside, south)
];
const stoppedBy = [];
for (const g of GALLOPS) {
  if (g.rect) world.colliders.push(wideRect);
  for (const dt of [1 / 60, 1 / 30, 1 / 20]) {
    const a = g.at();
    const s = mountAt(P, a.x, a.z, a.facing);
    s.speed = RD.gallop; // (at a full gallop from the first step)
    P.hold('ShiftLeft', 'KeyW');
    let through = false;
    let top = 0;
    for (let i = 0; i < Math.round(2 / dt); i++) {
      P.update(dt, a.facing + Math.PI, world.colliders);
      through ||= g.through(s);
      top = Math.max(top, s.speed);
    }
    P.hold();
    want(!through && Math.abs(s.speed) < 1 && top >= RD.gallop * 0.99, `a gallop at ${Math.round(1 / dt)} steps a second ${through ? 'went through' : 'was not stopped by'} ${g.name} (pace ${s.speed.toFixed(2)})`);
    // …and the lintel is what stops her: taken away, she goes through the doorway
    if (g.lintelOnly) {
      const without = world.colliders.filter((c) => c !== lintel);
      const b = g.at();
      const s2 = mountAt(P, b.x, b.z, b.facing);
      s2.speed = RD.gallop;
      P.hold('ShiftLeft', 'KeyW');
      let past = false;
      for (let i = 0; i < Math.round(1.2 / dt); i++) {
        P.update(dt, b.facing + Math.PI, without);
        past ||= mapOf(s2.x, s2.z).x > D.mx + 0.6;
      }
      P.hold();
      want(past, `with the lintel taken away, a gallop at ${Math.round(1 / dt)} steps a second still does not pass the doorway (so the lintel was not what stopped her)`);
    }
  }
  if (g.rect) world.colliders.splice(world.colliders.indexOf(wideRect), 1);
  stoppedBy.push(g.name.replace(/^(the|a) /, ''));
}
P.dismount({ atOnce: true });

// =====================================================================================================
// 4. THE GLUE, with this real body and a stood-in game
// =====================================================================================================
const seen = { toasts: [], opened: [], released: 0, dims: [], said: [], blocked: [] };
const save = { coins: 100, rank: 'Knight', martia: {} };
let talkOpen = false;
const sayBox = { say: async (who, text, o) => (seen.said.push({ who, text, replies: o?.replies ?? null }), 0), pause: async () => {}, wait: async () => null, left: () => false };
const ratsGroup = new THREE.Group();
ratsGroup.name = 'rats';
scene.add(ratsGroup);
ratsGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2)));
const yard = new THREE.Group();
yard.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1)));
scene.add(yard);
const foesRoot = new THREE.Group();
scene.add(foesRoot);
const horse = { group: new THREE.Group(), x: 0, z: 0 };
horse.group.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 2)));
scene.add(horse.group);
const homeExtras = new Function('scene', 'ratsGroup', 'steed', 'player', 'world', 'LOAD_WITHIN', `${grab(/let houseLights = null;\nfunction homeExtras\(\) \{[\s\S]*?\n\}/, 'homeExtras')}; return homeExtras;`)(scene, ratsGroup, horse, P, world, GATE.LOAD_WITHIN);
let ascentHome = () => [{ id: 'warin-yard', object: yard }, { id: 'foes', object: foesRoot }];
const eye = makeEye();
const game = {
  scene,
  world,
  player: P,
  camera: eye.camera,
  orbitCam: eye.eye,
  toast: (t) => seen.toasts.push(t),
  caption: () => {},
  runTalk: async (script) => (await script(sayBox), true),
  talkTo: async (npc, script) => script(),
  talking: () => talkOpen,
  sfx: {},
  foes: {},
  arts: {},
  ascent: { homeObjects: () => ascentHome() },
  hour: () => 13,
  clock: () => now,
  facts: () => ({ hour: 13 }),
  openPanel: (id) => (seen.opened.push(id), true),
  hostPanel: null,
  addCommands: null,
  state: {
    spendCoins: (n) => (save.coins >= n ? ((save.coins -= n), { ok: true }) : { ok: false }),
    addCoins: (n) => (save.coins += n),
    commit: () => {},
    hasMet: () => false,
    meet: () => {},
    getState: () => save,
  },
  release() {
    seen.released++;
    P.setEnabled(true);
  },
  dim: (on) => seen.dims.push(on),
  homeExtras,
};
const log = [];
const spy = (id) => () => ({
  id,
  update() {},
  interact: (spot) => (log.push(`${id}.interact:${spot.id}`), true),
  step() {},
  state: () => ({}),
  abort: (reason) => log.push(`${id}.abort:${reason}`),
  vet: () => true,
});
const benchRow = { name: 'bench-stalls', group: 'Martia', usage: 'bench-stalls', about: 'A word of the bench’s.', run: () => '' };
const table = ['stalls', 'dining', 'club', 'smith', 'race'].map((id) => ({ id, site: 'fixture', create: spy(id), commands: id === 'stalls' ? [benchRow] : [] }));
const glue = M.initMartia(game, { table });
const ctx = glue.ctx;
want(JSON.stringify(glue.words) === '["bench-stalls"]', `the glue does not keep the districts’ own words (${glue.words})`);
want(!('step' in glue), 'the glue has a step of its own (its timers run in update(dt) alone)');
const DT = 1 / 60;
// one of main.js's steps: his body, then the glue (main.js step(): player.update … martia.update)
function frame(seconds, yaw = P.facing + Math.PI, colliders = world.colliders) {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    P.update(DT, yaw, colliders);
    glue.update(DT);
  }
}
function standAt(mx, mz) {
  const w = W(mx, mz);
  if (P.riding) P.dismount({ atOnce: true });
  if (P.mode === 'desk') P.leaveDesk();
  P.respawn(w.x, w.z);
  glue.update(DT);
}

// ---------- PEACE ----------
{
  P.peaceful = false;
  standAt(0, -16);
  want(P.peaceful === false && !glue.state().inside, 'he is held by the city outside its walls');
  standAt(0, -28);
  want(P.peaceful === true && glue.state().inside, 'inside the walls he is not peaceful');
  P.onActionBlocked = (why) => seen.blocked.push(why);
  P.hold();
  P.tap('KeyF');
  want(seen.blocked.includes('peace') && P.mode !== 'attack', 'a swing in the streets was not refused for peace');
  const ring = FIXTURE.zones[0];
  standAt((ring.x0 + ring.x1) / 2, (ring.z0 + ring.z1) / 2);
  want(P.peaceful === false && roomIdAt(P.pos.x, P.pos.y, P.pos.z) === ring.id, 'on the duelling floor (peace: false) he is still peaceful');
  seen.blocked.length = 0;
  P.tap('KeyF');
  want(!seen.blocked.includes('peace') && P.mode === 'attack', 'on the ring his swing was refused');
  frame(1);
  const yardZ = FIXTURE.zones[1];
  standAt((yardZ.x0 + yardZ.x1) / 2, (yardZ.z0 + yardZ.z1) / 2);
  want(P.peaceful === false, 'in the open yard (peace: false) he is still peaceful');
  standAt(0, -28);
  want(P.peaceful === true, 'back in the street he is not peaceful again');
  // the margin: just outside the walls he is still the city's; past it, what was is put back
  standAt(0, FIXTURE.gate.mz + 1.5);
  want(world.martia.gap(P.pos.x, P.pos.z) > 0 && P.peaceful === true && glue.state().inside, 'just outside the gate (inside the margin) the city let him go');
  standAt(0, FIXTURE.gate.mz + M.CITY_MARGIN + 1);
  want(P.peaceful === false && !glue.state().inside, 'past the margin the city did not let him go');
  // …put back EXACTLY: what he came in with goes out with him
  P.peaceful = 'as he came';
  standAt(0, -28);
  standAt(0, -10);
  want(P.peaceful === 'as he came', 'leaving did not put back what he came in with');
  P.peaceful = false;
}

// ---------- PACE and the guard's word ----------
{
  const hails0 = glue.state().hails;
  const a = { ...W(0, -10), facing: F(NORTH_MAP) };
  const s = mountAt(P, a.x, a.z, a.facing);
  glue.update(DT);
  want(P.paceCap === null, 'outside the walls her pace is capped');
  s.speed = RD.gallop;
  P.hold('ShiftLeft', 'KeyW');
  let inFor = 0;
  let over = 0;
  let maxIn = 0;
  for (let i = 0; i < Math.round(4 / DT); i++) {
    P.update(DT, a.facing + Math.PI, world.colliders);
    glue.update(DT);
    if (world.martia.gap(s.x, s.z) < 0) inFor += DT;
    if (inFor > 0.35) {
      maxIn = Math.max(maxIn, s.speed);
      if (s.speed > M.CITY_TROT + 1e-9) over++;
    }
  }
  want(inFor > 2 && over === 0 && maxIn > M.CITY_TROT - 0.01, `a gallop into the streets was not held to a trot (${over} steps above ${M.CITY_TROT}, most ${maxIn.toFixed(2)})`);
  want(glue.state().hails === hails0 + 1 && glue.state().hail === M.GUARD_WORDS, `the first spur of the visit drew ${glue.state().hails - hails0} words from the guard (one: “${M.GUARD_WORDS}”)`);
  // the tag stands over the nearer gate's guard (the South Gate's), and is gone after 3.5 s
  // on the course she is let go; off it, held again; a district's own cap over the city's
  ctx.ride.onCourse(true);
  let top = 0;
  for (let i = 0; i < Math.round(3 / DT); i++) {
    P.update(DT, a.facing + Math.PI, world.colliders);
    glue.update(DT);
    top = Math.max(top, s.speed);
  }
  want(top > RD.gallop * 0.9 && P.paceCap === null, `on the racecourse (onCourse) she was still held (top ${top.toFixed(2)})`);
  ctx.ride.onCourse(false);
  frame(0.4, a.facing + Math.PI);
  want(s.speed <= M.CITY_TROT + 1e-9 && P.paceCap === M.CITY_TROT, `off the course she was not held to a trot again (${s.speed.toFixed(2)})`);
  ctx.ride.paceCap(3);
  frame(0.5, a.facing + Math.PI);
  want(s.speed <= 3 + 1e-9 && P.paceCap === 3, 'a district’s own cap was not put over the city’s');
  ctx.ride.paceCap(null);
  frame(7, a.facing + Math.PI);
  want(glue.state().hails === hails0 + 1 && glue.state().hail === null, 'the guard spoke twice in one visit, or his tag stood past its time');
  // a new visit: out beyond the margin, back in, a spur — a word again
  want(ctx.ride.placeAt({ ...W(0, -8), facing: F(NORTH_MAP) }) === true && Math.hypot(s.x - W(0, -8).x, s.z - W(0, -8).z) < 1e-9 && s.speed === 0, 'ride.placeAt did not stand her at the mark, at a stand');
  glue.update(DT);
  want(P.paceCap === null && !glue.state().inside, 'out of the city her cap was not put back');
  ctx.ride.placeAt({ ...W(0, -40), facing: F(NORTH_MAP) });
  frame(1, a.facing + Math.PI);
  want(glue.state().hails === hails0 + 2, 'a new visit drew no word from the guard at its first spur');
  // the tag, placed after the camera settles
  {
    const made = [];
    const was = document.createElement;
    document.createElement = (t) => {
      const e = was(t);
      made.push(e);
      return e;
    };
    const gate = world.martia.marks.southGate;
    const from = W(0, -34);
    try {
      // (the eye inside the walls, looking back at the South Gate, where the guard who spoke stands)
      eye.camera.position.set(from.x, 3, from.z);
      eye.camera.lookAt(gate.x, 2, gate.z);
      eye.camera.updateMatrixWorld(true);
      glue.frame(eye.camera);
    } finally {
      document.createElement = was;
    }
    const tag = made.find((e) => e.id === 'hail-tag');
    const px = /translate\(-50%, -100%\) translate\((-?\d+)px, (-?\d+)px\)/.exec(tag?.style.transform ?? '');
    want(!!tag && tag.style.visibility === '' && px && Math.abs(Number(px[1]) - innerWidth / 2) < 30 && Number(px[2]) > 0 && Number(px[2]) < innerHeight / 2, `the hail’s tag was not stood over the South Gate’s guard (${tag?.style.transform})`);
    // looking away, it is put out of sight
    eye.camera.lookAt(2 * from.x - gate.x, 2, 2 * from.z - gate.z);
    eye.camera.updateMatrixWorld(true);
    glue.frame(eye.camera);
    want(tag?.style.visibility === 'hidden', 'the hail’s tag stood on with the gate behind the eye');
  }
  P.hold();
  P.dismount({ atOnce: true });
  said.push(M.GUARD_WORDS, PEACE_WORDS);
}

// ---------- E: nearest() and interact() ----------
{
  const keeper = spotById('keeper');
  const chair = spotById('chair');
  standAt(0, -16);
  P.respawn(keeper.x, keeper.z);
  want(glue.nearest()?.spot === keeper, 'at the keeper, E does not offer him');
  // outside the walls nothing, whatever stands under his feet
  P.respawn(W(0, -10).x, W(0, -10).z);
  const home = { x: keeper.x, z: keeper.z };
  keeper.x = P.pos.x;
  keeper.z = P.pos.z;
  want(glue.nearest() === null, 'outside the walls E offers a spot of the city’s');
  Object.assign(keeper, home);
  P.respawn(keeper.x, keeper.z);
  log.length = 0;
  want(glue.interact(glue.nearest()) === true && log.join() === 'stalls.interact:keeper', `E at the keeper went to ${log.join() || 'nobody'}`);
  keeper.off = true;
  want(glue.nearest()?.spot !== keeper && glue.interact({ martia: true, spot: keeper }) === false, 'a spot that is off is still offered');
  keeper.off = false;
  // mounted: only a 'race' spot (one laid here for the bench, and taken up again)
  const race = { id: 'bench-start', kind: 'race', district: 'race', site: 'fixture', x: keeper.x, z: keeper.z, radius: 1, label: 'the start', off: false };
  city.spots.push(race);
  P.riding = {};
  want(glue.nearest()?.spot === race, 'in the saddle, E does not offer the race’s spot');
  city.spots.pop();
  want(glue.nearest() === null, 'in the saddle, E offers a spot that is not the race’s');
  P.riding = null;
  // seated: only the seat's district (the dining room's chair; the keeper is the stalls')
  P.respawn(chair.x, chair.z);
  want(ctx.sitDown(chair.seat) === true && ctx.seated() === chair.seat && glue.state().seated === 'dining', 'he could not sit on the fixture’s chair');
  const sitPos = { x: P.pos.x, z: P.pos.z };
  P.pos.x = keeper.x;
  P.pos.z = keeper.z;
  want(glue.nearest() === null, 'seated, E offers another district’s spot');
  // (the district join, R37) seated, his own district's spots — but never the sit spot of the very seat he sits
  // on, whatever its radius (the Strip's bench spots are 0.8 round a stand 0.66 from the seat): a spot of the
  // dining room's laid on the chair's own point for the bench, and taken up again
  P.pos.x = chair.x;
  P.pos.z = chair.z;
  const menu = { id: 'bench-menu', kind: 'talk', district: 'dining', site: 'fixture', x: chair.x, z: chair.z, radius: 1, label: 'the menu', off: false };
  city.spots.push(menu);
  want(glue.nearest()?.spot === menu, 'seated, E does not offer his own district’s spot (or offers his own seat over it)');
  city.spots.pop();
  const chairRadius = chair.radius;
  chair.radius = 2;
  want(glue.nearest() === null, 'seated, E offers the sit spot of the very seat he sits on');
  P.pos.x = sitPos.x;
  P.pos.z = sitPos.z;
  want(glue.nearest() === null, 'seated, on the seat itself, E offers the sit spot of the very seat he sits on');
  chair.radius = chairRadius;
}

// ---------- SITTING ----------
{
  const chair = spotById('chair');
  frame(1.2);
  const hips = new THREE.Vector3();
  P.mesh.group.updateMatrixWorld(true);
  P.mesh.hips.getWorldPosition(hips);
  const ground = P.groundAt(chair.seat.x, chair.seat.z);
  want(P.mode === 'desk' && P.desk01 > 0.99 && Math.hypot(P.pos.x - chair.seat.x, P.pos.z - chair.seat.z) < 0.02, `he is not sat on the seat (mode ${P.mode}, ${P.desk01.toFixed(2)})`);
  want(Math.abs(hips.y - ground - M.SEAT_H) < 0.03 && M.SEAT_H === 0.46, `his hips are ${(hips.y - ground).toFixed(3)} above the ground, not on a seat 0.46 high`);
  // ...and his soles on the floor (R31): each ankle a sole's height over the ground, the knees bent for the seat
  const ankle = new THREE.Vector3();
  for (const leg of P.mesh.legs) {
    leg.foot.getWorldPosition(ankle);
    want(Math.abs(ankle.y - ground - RIG.ankle * P.bodyScale) < 0.02, `seated, an ankle is ${(ankle.y - ground).toFixed(3)} above the floor, not a sole's ${RIG.ankle} (his feet hang)`);
  }
  want(ctx.sitDown(chair.seat) === false, 'he was sat twice');
  // a movement key stands him up at seat.stand, and the dining room is told 'stood'
  log.length = 0;
  P.hold('KeyW');
  P.update(DT, P.facing + Math.PI, world.colliders);
  glue.update(DT);
  P.hold();
  want(ctx.seated() === null && P.mode !== 'desk' && Math.hypot(P.pos.x - chair.seat.stand.x, P.pos.z - chair.seat.stand.z) < 1e-9 && log.join() === 'dining.abort:stood', `a movement key: seated ${ctx.seated() !== null}, ${Math.hypot(P.pos.x - chair.seat.stand.x, P.pos.z - chair.seat.stand.z).toFixed(3)} from the seat’s stand, told ${log.join() || 'nothing'}`);
  frame(0.5);
  // standUp() (the district's own end): at the stand, no 'stood'
  P.respawn(chair.x, chair.z);
  ctx.sitDown(chair.seat);
  frame(0.8);
  log.length = 0;
  ctx.standUp();
  want(ctx.seated() === null && P.mode === 'normal' && Math.hypot(P.pos.x - chair.seat.stand.x, P.pos.z - chair.seat.stand.z) < 1e-9 && !log.length, 'standUp() did not stand him at the seat’s stand (or told the district he stood)');
  // the university's desks are as they were (no `hips`: the old rule, line for line)
  want(/if \(d\.hips === undefined\) player\.pos\.y = d\.y \+ DESK_HIPS \* \(1 - player\.bodyScale\) \* player\.desk01;/.test(source('src/player/player.js')), 'the university chair’s height rule was changed');
  // in the saddle nobody is sat
  mountAt(P, chair.x, chair.z, 0);
  want(ctx.sitDown(chair.seat) === false && ctx.seated() === null, 'a mounted man was sat');
  P.dismount({ atOnce: true });
  // moveTo: afoot at the mark, facing along it
  const mark = city.marks['fixture.door'];
  want(ctx.moveTo(mark) === true && Math.hypot(P.pos.x - mark.x, P.pos.z - mark.z) < 1e-9 && Math.abs(Math.atan2(Math.sin(P.facing - mark.facing), Math.cos(P.facing - mark.facing))) < 1e-9, 'moveTo(mark) did not set him at the mark, facing along it');
  want(ctx.ride.placeAt(mark) === false, 'ride.placeAt answered true for a man on foot');
}

// ---------- TIME AND KEYS ----------
{
  standAt(0, -28);
  P.setEnabled(true);
  seen.released = 0;
  seen.dims.length = 0;
  let fired = 0;
  let faded = null;
  ctx.later(0.2, () => fired++);
  ctx.fade(0.3).then((v) => (faded = v));
  want(glue.holdsKeys() === true && P.isEnabled() === false && seen.dims.join() === 'true', 'a fade did not take the keys and darken the screen');
  // nothing passes on the wall's clock: only update(dt) moves them (main.js calls it under no panel, on no journey)
  wall += 60000;
  await new Promise((r) => setTimeout(r, 450));
  await null;
  want(fired === 0 && faded === null, 'a timer ran on the wall’s clock');
  for (let i = 0; i < 21; i++) glue.update(DT);
  await null;
  want(fired === 1 && faded === true && glue.holdsKeys() === true, `after 0.35 s of update: later ${fired}, fade ${faded}; the keys must still be held a breath (LIFT_AFTER)`);
  for (let i = 0; i < 21; i++) glue.update(DT);
  want(glue.holdsKeys() === false && seen.released === 1 && P.isEnabled() === true && seen.dims.join() === 'true,false', `the dark and the keys were not given back after the fade (${seen.dims}, released ${seen.released})`);
  // abortAll: dropped, a fade answers false, the hold let go — and the keys NOT handed back (whoever cut it short has them)
  let dropped = 0;
  let cut = null;
  ctx.later(0.1, () => dropped++);
  ctx.fade(0.1).then((v) => (cut = v));
  ctx.ride.hold(true);
  glue.abortAll('lock');
  for (let i = 0; i < 30; i++) glue.update(DT);
  await null;
  want(dropped === 0 && cut === false && glue.holdsKeys() === false && seen.released === 1 && seen.dims.at(-1) === false, 'abortAll did not drop the timers, or handed the keys back itself');
  P.setEnabled(true);
  ctx.ride.hold(true);
  want(P.isEnabled() === false && glue.holdsKeys() === true, 'ride.hold(true) did not take the keys');
  ctx.ride.hold(false);
  want(P.isEnabled() === true && seen.released === 2 && glue.holdsKeys() === false, 'ride.hold(false) did not hand them back');
  // a fn that cancels a timer set BEFORE it (a waiter's timeout put off as the dish comes) — once read past the
  // list's end and threw out of update(), which stops main.js's loop (the body's check, 2026-12-07)
  {
    const got = [];
    const cancelTimeout = ctx.later(5, () => got.push('timeout'));
    ctx.later(0.1, () => (got.push('dish'), cancelTimeout()));
    let threw = null;
    try {
      for (let i = 0; i < 30; i++) glue.update(DT);
    } catch (e) {
      threw = e;
    }
    want(!threw && got.join() === 'dish', `a later() fn that cancels an earlier timer: ${threw?.message ?? got.join()}`);
  }
  // the main.js step: the glue is stepped only under no panel and on no journey
  want(/if \(!isUiOpen\(\)\) \{[\s\S]{0,600}?if \(!travelling\) \{[\s\S]{0,300}?martia\.update\(dt\);/.test(mainSrc), 'main.js steps the glue under a panel or on a journey');
}

// ---------- the hail's one limiter ----------
{
  for (let i = 0; i < Math.round(7 / DT); i++) glue.update(DT);
  const at = W(0, -26);
  want(ctx.hail('guard', 'Welcome.', at) === true && ctx.hail('guard', 'Again.', at) === false, 'hail() let two through at once');
  for (let i = 0; i < Math.round(5.9 / DT); i++) glue.update(DT);
  want(ctx.hail('guard', 'Again.', at) === false && glue.state().hail === null, 'hail() let a second through inside six seconds, or a tag stood past 3.5 s');
  for (let i = 0; i < 10; i++) glue.update(DT);
  talkOpen = true;
  want(ctx.hail('guard', 'In a talk.', at) === false, 'hail() spoke over a talk');
  talkOpen = false;
  want(ctx.hail('guard', 'Now.', at) === true && glue.state().hail === 'Now.', 'hail() did not let one through after six seconds');
  const q = M.initMartia({ ...game, quiet: true }, { table: [] });
  want(q.ctx.hail('guard', 'Quiet.', at) === false, 'a quiet city hails');
  q.update(DT); // (a second glue on the same world: its hide is let go again below)
}

// ---------- A TALK: a priced reply he cannot pay for is off ----------
{
  seen.said.length = 0;
  save.coins = 12;
  const replies = [{ text: 'A pie', price: 5 }, { text: 'A feast', price: 500 }, 'No, thanks.', { text: 'Twelve', price: 12 }];
  await ctx.runTalk(async (t) => {
    await t.say('Cook', 'Hungry?', { replies });
    await t.say('Cook', 'Words only.', { replies: ['Yes.', 'No.'] });
    await t.say('Cook', 'Nothing to answer.');
  });
  const [r1, r2, r3] = seen.said;
  want(r1 && !r1.replies[0].off && r1.replies[1].off === true && r1.replies[2] === 'No, thanks.' && !r1.replies[3].off && r1.replies[1].price === 500 && replies[1].off === undefined, `ctx.runTalk did not put off the reply he cannot pay for (and only it): ${JSON.stringify(r1?.replies)}`);
  want(JSON.stringify(r2?.replies) === '["Yes.","No."]' && r3?.replies === null, 'ctx.runTalk changed a talk of plain lines');
  want(ctx.runTalk.through === game.runTalk && ctx.talkTo === game.talkTo, 'ctx.runTalk does not hand on to the game’s own, or talkTo is not the game’s');
  save.coins = 100;
}

// ---------- HIDE ----------
{
  const homeOf = () => world.home;
  const extras = homeExtras();
  const lights = extras.filter((x) => /^(house-lamp|wall-flame)-/.test(x.id));
  want(lights.length === 8 && lights.filter((x) => x.object.isPointLight).length === 4, `main.js’s homeExtras found ${lights.length} of the four housewives’ lamps and flames (8)`);
  // …and his wife's things (her figure and the child's are built lazily: asked afresh on every call, wife.js groups())
  const hers = extras.filter((x) => x.id === 'wife').map((x) => x.object);
  want(hers.length >= 1 && hers.length === (world.wife.groups?.().length ?? -1), `main.js’s homeExtras gave ${hers.length} of the wife’s groups (wife.js groups(): ${world.wife.groups?.().length})`);
  want(extras.filter((x) => x.id === 'child').length === (world.child.groups?.().length ?? -1), 'main.js’s homeExtras did not give the child’s groups');
  const onLayer0 = (o) => {
    let all = true;
    o.traverse((c) => {
      if (!c.isLight && !c.layers.test(new THREE.Layers())) all = false;
    });
    return all;
  };
  const offLayer0 = (o) => {
    let all = true;
    o.traverse((c) => {
      if (!c.isLight && c.layers.test(new THREE.Layers())) all = false;
    });
    return all;
  };
  standAt(0, -10);
  horse.x = W(0, -12).x; // she stands at the gate with him: kept
  horse.z = W(0, -12).z;
  standAt(0, -28);
  const flame = lights.find((x) => !x.object.isPointLight).object;
  want(homeOf().every((h) => h.shown() === false) && offLayer0(ratsGroup) && offLayer0(yard) && offLayer0(foesRoot) && offLayer0(flame) && hers.every(offLayer0), `in the city, home is still drawn: ${homeOf().filter((h) => h.shown()).map((h) => h.id).join(', ')}${onLayer0(ratsGroup) ? ' rats' : ''}${onLayer0(yard) ? ' warin-yard' : ''}`);
  want(onLayer0(horse.group), 'his horse, standing by the gate, was hidden');
  // something added under a hidden handle is hidden the next step
  const late = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1));
  ratsGroup.add(late);
  const late2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1));
  world.home.find((h) => h.id === 'village-live').object.add(late2);
  glue.update(DT);
  want(!late.layers.test(new THREE.Layers()) && !late2.layers.test(new THREE.Layers()), 'a thing added under a hidden handle was drawn');
  // a grandchild added under a hidden handle's child (no handle's count of children changes) is hidden within
  // half a second (RULINGS R31: show(false) said again every 0.5 s)
  const deep = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1));
  late.add(deep);
  glue.update(DT);
  const deepAtOnce = !deep.layers.test(new THREE.Layers());
  for (let t = 0; t < 0.5; t += DT) glue.update(DT);
  want(!deep.layers.test(new THREE.Layers()), `a grandchild added under a hidden handle was still drawn half a second later (hidden at once: ${deepAtOnce})`);
  // his horse away at home: hidden
  horse.x = 0;
  horse.z = 0;
  glue.update(DT);
  want(offLayer0(horse.group), 'his horse, left at home, was not hidden with it');
  // out: all of it again, as it was
  standAt(0, -10);
  want(homeOf().every((h) => h.shown() === true) && onLayer0(ratsGroup) && onLayer0(yard) && onLayer0(foesRoot) && onLayer0(horse.group) && onLayer0(flame) && hers.every(onLayer0), 'out of the city, home was not drawn again');
  // a lamp itself is a light: never taken off (no light comes or goes)
  want(lights.filter((x) => x.object.isPointLight).every((x) => x.object.layers.mask === 1), 'a housewife’s lamp (a light) was taken off its layer');
  // none from the Ascension (homeObjects gone, or broken): nothing breaks, the rest still hidden
  ascentHome = () => undefined;
  standAt(0, -28);
  want(homeOf().every((h) => h.shown() === false) && offLayer0(ratsGroup) && onLayer0(yard), 'with no homeObjects, hiding broke (or kept hiding what is no longer listed)');
  standAt(0, -10);
  const quietAscent = { ...game, ascent: {} };
  const bare = M.initMartia(quietAscent, { table: [] });
  standAt(0, -28);
  bare.update(DT);
  want(homeOf().every((h) => h.shown() === false), 'a game whose ascent has no homeObjects broke the hide');
  P.respawn(W(0, -10).x, W(0, -10).z);
  bare.update(DT);
  glue.update(DT);
  want(homeOf().every((h) => h.shown() === true), 'home was not drawn again after the bare glue');
  ascentHome = () => [{ id: 'warin-yard', object: yard }, { id: 'foes', object: foesRoot }];
}

// ---------- abortAll('travel') from inside: what was before is put back at once ----------
{
  P.peaceful = false;
  standAt(0, -28);
  want(P.peaceful === true && world.home[0].shown() === false, 'he is not in the city');
  glue.abortAll('travel');
  want(P.peaceful === false && world.home.every((h) => h.shown()) && P.paceCap === null, 'a journey from inside the walls did not put back what was before');
  P.respawn(W(0, -10).x, W(0, -10).z);
  glue.update(DT);
}

// ---------- (the district join, R37) a district that dies holding something: fault() lets it go ----------
// The race holds the keys through its count, may cap her pace and lets her gallop on the course; a race that throws
// mid-count would never say hold(false) or onCourse(false). The glue lets go of all three as abortAll does, and
// hands the keys back through game.release() — at once, or, while a living district's fade still holds them, as
// it lifts. Last in this part: the race's and the club's spies are dead from here on.
{
  standAt(0, -28);
  P.setEnabled(true);
  seen.released = 0;
  const told = console.error;
  const errors = [];
  console.error = (...a) => errors.push(a.join(' '));
  const dies = (id) => {
    glue.districts[id].update = () => {
      throw new Error(`the bench's ${id} fails`);
    };
    glue.update(DT);
  };
  // (0) (the district join's check) the race alive and RUNNING, another district dies: the hold, cap and course
  // are the race's own and stay (no keys handed back before its flag); the race lets them go itself
  {
    ctx.ride.hold(true);
    ctx.ride.paceCap(3);
    ctx.ride.onCourse(true);
    glue.districts.race.busy = () => true;
    dies('smith');
    const s0 = glue.state();
    want(s0.dead.includes('smith') && errors.length === 1, `the smith did not die once (${s0.dead}, ${errors.length} said)`);
    want(s0.held === true && s0.pace === 3 && s0.onCourse === true && glue.holdsKeys() === true && seen.released === 0 && P.isEnabled() === false, `a running race's hold was let go by the smith's death: held ${s0.held}, pace ${s0.pace}, onCourse ${s0.onCourse}, released ${seen.released}`);
    delete glue.districts.race.busy;
    errors.length = 0; // (the parts below count their own)
  }
  // (a) the hold alone: given back at once
  ctx.ride.hold(true);
  ctx.ride.paceCap(3);
  ctx.ride.onCourse(true);
  want(glue.holdsKeys() === true && P.isEnabled() === false && glue.state().pace === 3 && glue.state().onCourse === true, 'the race’s hold, cap and course were not in force');
  dies('race');
  let s = glue.state();
  want(s.dead.includes('race') && !('race' in glue.districts) && errors.length === 1, `the race did not die once (${s.dead}, ${errors.length} said)`);
  want(s.held === false && s.pace === null && s.onCourse === false, `a dead race still holds: held ${s.held}, pace ${s.pace}, onCourse ${s.onCourse}`);
  want(glue.holdsKeys() === false && seen.released === 1 && P.isEnabled() === true, `the keys a dead district held were not handed back once (released ${seen.released}, held ${glue.holdsKeys()})`);
  // (b) the hold, and a fade under way: kept until the fade lifts, then given back once
  let lifted = null;
  ctx.ride.hold(true);
  ctx.fade(0.2).then((v) => (lifted = v));
  dies('club');
  s = glue.state();
  want(s.dead.includes('club') && s.held === false && errors.length === 2, `the club did not die once, or its hold stayed (${s.dead}, held ${s.held})`);
  want(glue.holdsKeys() === true && seen.released === 1 && P.isEnabled() === false, 'the keys were handed back while a fade still held them');
  for (let i = 0; i < 40; i++) glue.update(DT);
  await null;
  want(lifted === true && glue.holdsKeys() === false && seen.released === 2 && P.isEnabled() === true, `after the fade the keys did not come back once (released ${seen.released}, held ${glue.holdsKeys()})`);
  console.error = told;
}

// =====================================================================================================
// 5. THE CAMERA IN THE CITY: a turned room boxes the eye in its own frame; an open zone keeps none
// =====================================================================================================
{
  const e = makeEye();
  e.eye.setInterior(homeRoom); // (main.js's own villageRooms: the hovel, else a master's room, else the city's — now that it stands)
  const room = city.rooms.find((r) => r.id === R.id);
  const mid = W((R.x0 + R.x1) / 2, (R.z0 + R.z1) / 2);
  const target = new THREE.Vector3(mid.x, 0, mid.z);
  let worst = -Infinity;
  for (const yaw of [0, 0.7, 1.6, 2.5, 3.3, 4.4, 5.6]) {
    e.eye.setView(yaw, 0.45, 9);
    for (let i = 0; i < 240; i++) e.eye.update(1 / 60, target);
    const p = e.camera.position;
    const dx = p.x - room.x;
    const dz = p.z - room.z;
    const u = Math.abs(dx * room.cos - dz * room.sin) - (room.halfX - 0.25);
    const w = Math.abs(dx * room.sin + dz * room.cos) - (room.halfZ - 0.25);
    worst = Math.max(worst, u, w, p.y - room.ceilY);
  }
  want(worst < 1e-3 && e.eye.indoors() > 0.99, `in the turned room the eye stands ${worst.toFixed(3)} beyond its box (in the room’s own frame)`);
  const yardZ = FIXTURE.zones[1];
  const y = W((yardZ.x0 + yardZ.x1) / 2, (yardZ.z0 + yardZ.z1) / 2);
  want(city.roomAt(y.x, 0, y.z)?.ceilY === null || !Number.isFinite(city.roomAt(y.x, 0, y.z)?.ceilY ?? NaN), 'the yard is not an open zone');
  want(homeRoom(y.x, 0, y.z) === null, 'main.js keeps the eye in an open zone (a yard has no walls)');
  target.set(y.x, 0, y.z);
  for (let i = 0; i < 300; i++) e.eye.update(1 / 60, target);
  want(e.eye.indoors() < 0.01, 'in the open yard the eye is still boxed');
  // the guard: the city's sight boxes join the village's and the Foregate's once it stands
  const g = W(R.x1 + 6, (R.z0 + R.z1) / 2);
  const to = W(R.x0 - 4, (R.z0 + R.z1) / 2);
  const len = Math.hypot(to.x - g.x, to.z - g.z);
  const dx = (to.x - g.x) / len;
  const dz = (to.z - g.z) / len;
  want(homeSight(g.x, 1.5, g.z, dx, 0, dz, len) < len - 1 && homeSight(g.x, 1.5, g.z, dx, 0, dz, len) === Math.min(oldSight(g.x, 1.5, g.z, dx, 0, dz, len), city.sight(g.x, 1.5, g.z, dx, 0, dz, len)), 'the guard at home does not stop at the city’s walls');
}

// =====================================================================================================
// 6. TALK.JS: { text, price, off } drawn and refused; a talk of strings byte for byte as before
// =====================================================================================================
let talkNote = 'priced replies only (no --base)';
{
  // a box of its own for each talk.js: every element keeps what is written into it
  function talkRoom() {
    const keys = [];
    const el = (name) => {
      const e = { name, html: '', text: '', style: {}, dataset: {}, focus() {}, offsetWidth: 0, scrollIntoView() {} };
      e.classList = { add() {}, remove() {}, toggle() {}, contains: () => false };
      Object.defineProperty(e, 'innerHTML', { get: () => e.html, set: (v) => (e.html = String(v)) });
      Object.defineProperty(e, 'textContent', { get: () => e.text, set: (v) => (e.text = String(v)) });
      e.querySelector = () => null;
      e.querySelectorAll = () => [];
      e.addEventListener = (t, f) => keys.push([t, f]);
      e.contains = () => false;
      return e;
    };
    const parts = { '.talk-who': el('who'), '.talk-aside': el('aside'), '.talk-line': el('line'), '.talk-answer': el('answer'), '.talk-hint': el('hint') };
    const root = el('root');
    root.querySelector = (sel) => parts[sel] ?? null;
    return { root, parts, keys };
  }
  async function loadTalk(file) {
    const T = await import(`${pathToFileURL(file).href}?talk=${Math.random()}`);
    const room = talkRoom();
    const wasGet = document.getElementById;
    const wasAdd = globalThis.addEventListener;
    const wasMatch = globalThis.matchMedia;
    document.getElementById = (id) => (id === 'talk' ? room.root : wasGet(id));
    globalThis.addEventListener = (t, f) => room.keys.push([t, f]);
    try {
      T.initTalk();
    } finally {
      document.getElementById = wasGet;
      globalThis.addEventListener = wasAdd;
    }
    globalThis.matchMedia = wasMatch;
    const key = (code, k = code === 'Enter' || code === 'Escape' ? code : '') => {
      wall += 1000; // (past the line's deaf 300 ms)
      for (const [t, f] of room.keys) if (t === 'keydown') f({ code, key: k, repeat: false, ctrlKey: false, metaKey: false, altKey: false, target: null, preventDefault() {} });
    };
    const click = (i) => {
      wall += 1000;
      const target = { closest: (sel) => (sel === '[data-reply]' ? { dataset: { reply: String(i) } } : null) };
      for (const [t, f] of room.keys) if (t === 'click') f({ target });
    };
    // one line with replies: what the box drew, and what the answer was after `act`
    async function line(replies, act, opts = {}) {
      globalThis.matchMedia = () => ({ matches: true }); // (the line written at once)
      let answer = 'none';
      const done = T.runTalk(async (t) => {
        answer = await t.say('Cook', 'Hungry?', { replies, ...opts });
      });
      const drawn = { html: room.parts['.talk-answer'].html, hint: room.parts['.talk-hint'].text };
      await act({ key, click });
      await new Promise((r) => setImmediate(r));
      const before = answer;
      if (answer === 'none') T.leave();
      await done;
      globalThis.matchMedia = wasMatch;
      return { ...drawn, answer: before };
    }
    return { T, line };
  }
  const mine = await loadTalk(path.join(ROOT, 'src/ui/talk.js'));
  const priced = [{ text: 'A pie', price: 5 }, { text: 'A feast', price: 500, off: true }, 'No, thanks.', { text: 'A bun', price: 1 }];
  let r = await mine.line(priced, async ({ key }) => key('Digit2', '2'));
  want(/<span>A pie<\/span><em class="talk-price">5 coins<\/em>/.test(r.html) && /class="off" aria-disabled="true"><kbd>2<\/kbd><span>A feast<\/span><em class="talk-price">500 coins<\/em>/.test(r.html) && /<span>No, thanks\.<\/span><\/button>/.test(r.html) && /1 coin</.test(r.html), `talk.js did not draw the prices and the greyed reply: ${r.html}`);
  want(r.answer === 'none', `a greyed reply was picked by its digit (${r.answer})`);
  said.push('1 coin', '5 coins');
  r = await mine.line(priced, async ({ click }) => click(1));
  want(r.answer === 'none', 'a greyed reply was picked by a click');
  r = await mine.line(priced, async ({ key }) => {
    key('ArrowDown');
    key('Enter');
  });
  want(r.answer === 2, `↓ from the first did not step over the greyed reply to the third (answered ${r.answer})`);
  r = await mine.line([{ text: 'A feast', price: 500, off: true }, 'No, thanks.'], async ({ key }) => key('Enter'));
  want(r.answer === 1 && /class="on"><kbd>2<\/kbd>/.test(r.html), `with the first reply greyed, the second did not stand chosen (answered ${r.answer})`);
  r = await mine.line(priced, async ({ key }) => key('Digit4', '4'));
  want(r.answer === 3, 'a reply he can pay for was not picked by its digit');
  // strings: byte for byte the old box
  if (BASE_DIR) {
    const old = await loadTalk(path.join(BASE_DIR, 'src/ui/talk.js'));
    const CASES = [
      [['Yes.', 'No.', 'Maybe <later> & "then".'], ({ key }) => key('Digit2', '2')],
      [['Only this.'], ({ key }) => key('KeyE')],
      [['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'], ({ key }) => (key('ArrowUp'), key('Enter'))],
      [['A', 'B', 'C'], ({ key }) => (key('Enter'), key('ArrowDown'), key('Enter')), { deliberate: true }],
      [['A', 'B'], ({ click }) => click(1)],
    ];
    let same = 0;
    for (const [replies, act, opts] of CASES) {
      const a = await old.line(replies, act, opts);
      const b = await mine.line(replies, act, opts);
      if (want(a.html === b.html && a.hint === b.hint && a.answer === b.answer && a.html.length > 0, `a talk of strings is not drawn and answered as before: ${JSON.stringify(a)} / ${JSON.stringify(b)}`)) same++;
    }
    talkNote = `${same} talks of strings byte for byte as before`;
  }
}

// =====================================================================================================
// 7. THE TEST WORLD'S `martia` COMMAND (door.js)
// =====================================================================================================
let commandNote = '';
{
  const added = [];
  const door = martiaDoor({ ...game, addCommands: (rows) => added.push(...rows) });
  const row = added.find((r) => r.name === 'martia');
  want(row && row.group === 'Martia' && row.usage && row.about && typeof row.run === 'function', 'the door did not hand the test world its `martia` row (with group, usage and about)');
  const settled = await Promise.race([door.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 20000))]);
  want(settled, 'the door’s glue was not begun within 20 s of the city standing');
  class Refused extends Error {}
  const fail = (line) => {
    throw new Refused(line);
  };
  const cg = { player: P, place: () => 'village', moveTo: (x, z) => P.respawn(x, z) };
  const run = (...words) => {
    try {
      const out = row.run(words, cg, { fail });
      said.push(out);
      return out;
    } catch (e) {
      if (!(e instanceof Refused)) throw e;
      said.push(e.message);
      return e;
    }
  };
  const list = run('list');
  said.pop();
  listed.push(list);
  want(typeof list === 'string' && /gate/.test(list) && /north/.test(list) && /fixture/.test(list) && /door/.test(list) && door.glue.words.every((w) => list.includes(w)), `martia list: ${list}`);
  run('go', 'gate');
  want(city.holds(P.pos.x, P.pos.z) && mapOf(P.pos.x, P.pos.z).z < FIXTURE.gate.mz - 3, `martia go gate did not set him inside the South Gate (${JSON.stringify(mapOf(P.pos.x, P.pos.z))})`);
  run('go', 'fixture');
  const site = city.sites.fixture.rect;
  want(Math.hypot(P.pos.x - site.x, P.pos.z - site.z) < 1e-6, 'martia go <site> did not set him at its ground’s middle');
  run('go', 'door');
  const mk = city.marks['fixture.door'];
  want(Math.hypot(P.pos.x - mk.x, P.pos.z - mk.z) < 1e-6, 'martia go <mark> did not set him at the mark');
  mountAt(P, mk.x, mk.z, 0);
  run('go', 'gate');
  want(!P.riding && P.mode === 'normal', 'martia go left him in the saddle');
  want(run('go', 'nowhere-at-all') instanceof Refused && run('hour', 'teatime') instanceof Refused && run('fly') instanceof Refused, 'martia refused nothing it should');
  run('hour', '21');
  want(door.glue.ctx.clock().getHours() === 21 && door.glue.state().pinned, 'martia hour 21 did not pin the city’s clock');
  run('hour', 'off');
  want(!door.glue.state().pinned, 'martia hour off did not let the clock run');
  want(run('load') === 'The city already stands.', 'martia load once it stands');
  const away = row.run(['go', 'gate'], { ...cg, place: () => 'campus' }, { fail: (l) => l });
  want(/Highstrand/.test(away), 'martia go at Highstrand was not refused');
  said.push(away, row.usage, row.about);
  commandNote = `martia list / go (gate, a site, a mark) / hour / load`;
  P.respawn(W(0, -10).x, W(0, -10).z);
  door.glue.update(DT);
  glue.update(DT);
}

// =====================================================================================================
// 8. MAIN.JS'S OWN LINES
// =====================================================================================================
{
  const has = (text, what) => want(mainSrc.includes(text), `main.js: ${what}`);
  has('name: heroName(),', 'facts() lacks name: heroName()');
  has('doneToday: dailyDeeds().filter((d) => d.completed).map((d) => d.text),', 'facts() lacks doneToday');
  has('if (isPanelOpen() || deedLock) return false;', 'the door’s openPanel is not refused under a panel or a deed’s sheet');
  has('} else if (PANEL_IDS.includes(a.id)) {', 'E’s last branch opens any id');
  const ids = /const PANEL_IDS = \[([^\]]*)\]/.exec(mainSrc)?.[1].match(/'(\w+)'/g)?.map((s) => s.slice(1, -1)) ?? [];
  const panelsSrc = source('src/ui/panels.js');
  // (openPanel's own panels, and the ids it opens as a page of the journal: PAGE_OF — 'board', 'ledger', 'vow')
  const pages = [.../const PAGE_OF = \{([^}]*)\}/.exec(panelsSrc)?.[1].matchAll(/(\w+):/g) ?? []].map((m) => m[1]);
  const panels = [...[...panelsSrc.matchAll(/classList\.toggle\('hidden', id !== '(\w+)'\)/g)].map((m) => m[1]), ...pages];
  want(ids.length > 5 && pages.length > 0 && JSON.stringify([...ids].sort()) === JSON.stringify([...new Set(panels)].sort()), `main.js’s PANEL_IDS (${ids}) are not panels.js openPanel’s (${panels})`);
  has('const northRoadMark = () => (CITY_BUILT ? world.martia.marks.northRoad : world.foregate.marks.gateRoad);', 'the R6 road'); // (the alias and its ?? dropped at the integration: R6)
  want((mainSrc.match(/northRoadMark\(\)/g) ?? []).length >= 2 && !/world\.foregate\.marks\.northRoad;/.test(mainSrc), 'the edge’s road and the journey’s arrival do not both read the R6 road');
  has('createRats(ratsGroup)', 'the rats are not in a group of their own');
  has("toast('The gate is opening…', '');", 'the gate’s word');
  // …and said as R6's gate is shut: once as he comes up to a gate while the city is not yet up, again the next time
  const gateSrc = grab(/const GATE_NEAR = 5;\nlet gateTold = false;\nfunction stepGate\(\) \{[\s\S]*?\n\}/, 'stepGate');
  const told = [];
  const atGate = (built, handle) => {
    const body = { pos: { x: 0, y: 0, z: 0 } };
    const shut = { martia: { handle, marks: world.martia.marks } };
    return { body, step: new Function('world', 'CITY_BUILT', 'player', 'toast', `${gateSrc}; return stepGate;`)(shut, built, body, (t) => told.push(t)) };
  };
  const g = atGate(true, null);
  const sg = world.martia.marks.southGate;
  const ng = world.martia.marks.northGate;
  for (const [x, z] of [[sg.x + 30, sg.z], [sg.x + 2, sg.z], [sg.x + 1, sg.z + 1], [sg.x + 9, sg.z], [sg.x + 6, sg.z], [sg.x + 3, sg.z], [ng.x + 40, ng.z], [ng.x - 2, ng.z]]) {
    g.body.pos.x = x;
    g.body.pos.z = z;
    g.step();
  }
  const never = [atGate(false, null), atGate(true, city)];
  for (const n of never) {
    n.body.pos.x = sg.x;
    n.body.pos.z = sg.z;
    n.step();
  }
  want(told.join('|') === 'The gate is opening…|The gate is opening…|The gate is opening…', `the shut gate's word came ${told.length} times (three: up to the South Gate, again after going 8 off, at the North Gate)`);
  want((mainSrc.match(/peaceLine\(\)/g) ?? []).length >= 2 && mainSrc.includes("place === 'campus' ? PEACE_LINE : MARTIA_PEACE_LINE"), 'the refusals for peace do not say the city’s line at home');
  has('orbitCam.setInterior(villageRooms);', 'the eye at home is not given villageRooms');
  const edge = /'Other men’s fields and closes\. The road north to Highstrand leaves by the city’s North Gate; the road south goes home\.'/.exec(mainSrc);
  want(!!edge, 'edgeWords lacks the city’s North Gate line');
  said.push('The gate is opening…', 'Other men’s fields and closes. The road north to Highstrand leaves by the city’s North Gate; the road south goes home.');
}

// =====================================================================================================
// the words
// =====================================================================================================
let words = 0;
try {
  words = checkLines(said.filter((s) => typeof s === 'string'), { where: 'the body in Martia' });
  words += checkLines(listed, { max: 4000, where: 'the test world’s lists' });
} catch (e) {
  want(false, String(e.message ?? e));
}

if (faults.length) {
  console.log(`FAULTS (${faults.length} of ${checks} checks):`);
  for (const f of faults) console.log(`  · ${f}`);
  process.exit(1);
}
console.log(`all good: ${checks} checks — the ride replayed: ${replayed}; a gallop stopped by ${stoppedBy.join(', ')} at 60, 30 and 20 Hz (and through the doorway without its lintel); peace, pace and one guard's word a visit; sitting at ${M.SEAT_H}; the timers, the keys and the dark; the hail's limiter; ${talkNote}; the eye in a turned room; home hidden and shown; ${commandNote}; ${words} lines by the words rule`);
process.exit(0);
