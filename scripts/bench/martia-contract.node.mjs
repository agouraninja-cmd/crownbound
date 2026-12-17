// MARTIA'S CONTRACT, checked in plain node (a dev tool, not the game):
//   node scripts/bench/martia-contract.node.mjs            the FIXTURE's handle (src/scene/martia/fixture.js)
//   node scripts/bench/martia-contract.node.mjs --real     the real city's handle (src/scene/martia/city.js)
//   … --dist <dir>     also: in a build made with `npx vite build --outDir <dir>`, the first load's script and
//                      every chunk it imports statically (followed to the end) hold none of the lazy city, and ONE
//                      other chunk holds all of it; the sizes (raw and gzipped) are told
// It builds the whole world as main.js does, sees that Martia is DORMANT in it, loads the city through
// world.martia.load(…), and checks
//   · THE HANDLE CONTRACT (the master design §3): every key and its type; the colliders in the WORLD and
//     appended AFTER the Foregate's; what holds, gap, sight, roomAt, sites, marks, spots, furnishAll,
//     setNight, update and stats must answer; every spot's fields; every doorway's lintel;
//   · on the fixture, with the numbers of its own exported description (FIXTURE — never typed here): the
//     turned-rect math (a rect of the map → the world → back), roomAt inside, outside and above the ceiling
//     and for a `peace: false` twin, sight clear and blocked, the lintel a walker passes under, the site's
//     marks and places, furnish within 40 and update within 80 (and once more the frame he leaves: R37);
//   · the kit's writers: a rect turned on the map, what they refuse;
//   · THE GLUE CONTRACT with a stood-in game: the door dormant until the city stands; ctx with exactly the
//     design's members (ctx 28, ctx.ride 5, ctx.state 11 — each of ctx.state's a function); the three panels a
//     district may open and no other (the lead's ruling R1); every district of the table with the full shape;
//     nearest() and interact() dispatch; abortAll reaches every district; a district or a site that throws is
//     left out and the rest still load; the timers, the pinned clock (and that ctx.state's day is that
//     clock's), the one limiter of call-outs;
//   · the static front: gate.js with its switch on (the wall's ring, the gates barred until the city is built);
//   · the test world's hook: addCommands adds a whole row and refuses, row by row and saying so once, a word
//     that is taken or the console's own (help, make, forget), and a row with no name, run, group, usage or about.
// NOT HERE: what the save's Martia part and gear ARE (src/state/martiaState.js, src/state/gear.js — the purse,
// the day's tallies, vetting, the two identities). Those checks were moved, whole, to GEAR's own bench,
// scripts/bench/gear.node.mjs (the lead's ruling R2, 2026-12-07): this file is CITY's and pins no rule of GEAR's.
// THE REAL HANDLE MUST PASS THIS FILE UNCHANGED: the checks are written against the contract; only the block
// marked "the fixture's own numbers" reads the fixture, and it is skipped for any other handle.
// Prints one `all good: …` line; exits 1 on any fault. (`npm run martia-check` runs it both ways, with the
// words bench, the baseline and GEAR's bench.)
import './ascent-dom.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const args = process.argv.slice(2);
const REAL = args.includes('--real');
const DIST = args.includes('--dist') ? args[args.indexOf('--dist') + 1] : null;

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { MARTIA, toWorld, toMap, mapToWorldFacing } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const GATE = await import('../../src/scene/martia/gate.js');
const { martiaDoor } = await import('../../src/martia/door.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const S = await import('../../src/state/state.js');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const fn = (v) => typeof v === 'function';
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const sameKeys = (o, keys) => JSON.stringify(Object.keys(o).sort()) === JSON.stringify([...keys].sort());
// what is said through console.error while `run` runs (a site or district left out says so once)
async function hearing(run) {
  const said = [];
  const was = console.error;
  console.error = (...a) => said.push(a.map(String).join(' '));
  try {
    await run();
  } finally {
    console.error = was;
  }
  return said;
}

// ---------- the world, as main.js builds it ----------
S.loadState();
const now = new Date(2026, 11, 7, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const martia = world.martia;

// ---------- dormant: nothing of Martia is in the world until it is loaded ----------
const before = [...world.colliders];
const lastForegate = world.colliders.indexOf(world.foregate.colliders.at(-1));
want(sameKeys(martia, ['plan', 'ready', 'handle', 'load', 'holds', 'gap', 'marks', 'update']), `world.martia's keys are ${Object.keys(martia)}`);
want(martia.handle === null, 'world.martia.handle is not null before any load');
want(martia.plan === null, 'world.martia.plan is not null before any load (the plan comes with the lazy chunk: RULINGS R43)');
want(martia.ready instanceof Promise && fn(martia.load) && fn(martia.holds) && fn(martia.gap) && fn(martia.update), 'world.martia lacks ready / load / holds / gap / update');
// (gate.js's one switch: off, nothing at all stands after the Foregate; on, the wall's ring and the two gates' bars do)
const RING = GATE.CITY_BUILT ? LAND.wallRectsMap().length : 0;
const BARS = GATE.CITY_BUILT ? 2 : 0;
want(lastForegate === world.colliders.length - 1 - RING - BARS, `${world.colliders.length - 1 - lastForegate} colliders stand after the Foregate’s before any load (${RING + BARS} with CITY_BUILT ${GATE.CITY_BUILT ? 'on: the wall’s ring and the gates’ bars' : 'off'})`);
want(!scene.getObjectByName('martia-map') && !scene.getObjectByName('martia-live'), 'the city has a group in the scene before any load');
for (const [name, m] of Object.entries(martia.marks)) want(num(m.x) && num(m.z) && num(m.facing), `world.martia.marks.${name} is not { x, z, facing }`);
want(sameKeys(martia.marks, ['southGate', 'northGate', 'northRoad']), `world.martia.marks are ${Object.keys(martia.marks)}`);
{
  // the gates and the road beyond, where the land's own numbers say (martiaLand.js), signed as cityGapMap
  const g = toWorld(LAND.GATES.south.x, LAND.GATES.south.z);
  want(near(martia.marks.southGate.x, g.x) && near(martia.marks.southGate.z, g.z), 'marks.southGate is not at the South Gate’s sill');
  want(near(martia.marks.southGate.facing, mapToWorldFacing(Math.PI)), 'marks.southGate does not look north, into the city');
  want(near(martia.gap(g.x, g.z), 0, 1e-9), 'gap at the South Gate’s sill is not 0');
  const inside = toWorld(0, -100);
  const outside = toWorld(0, 30);
  want(martia.holds(inside.x, inside.z) && near(martia.gap(inside.x, inside.z), LAND.cityGapMap(0, -100)) && martia.gap(inside.x, inside.z) < 0, 'holds / gap wrong inside the walls');
  want(!martia.holds(outside.x, outside.z) && near(martia.gap(outside.x, outside.z), 54), 'holds / gap wrong outside the walls (54 south of the gate line)');
  want(!martia.holds(0, 0), 'the village is held by the city');
  const n = martia.marks.northRoad;
  want(martia.gap(n.x, n.z) > 0 && near(n.facing, mapToWorldFacing(0)), 'marks.northRoad is not beyond the North Gate, looking south at it');
}
// stepping the world does not start a load: with the switch off not even before the South Gate; with it on, not from beyond LOAD_WITHIN
const camera = new THREE.PerspectiveCamera(60, 1.6, 0.1, 900);
{
  const g = GATE.CITY_BUILT ? toWorld(0, LAND.CITY.z1 + GATE.LOAD_WITHIN + 60) : toWorld(0, 0);
  for (let i = 0; i < 5; i++) world.update(0.05, new THREE.Vector3(g.x, 0, g.z), camera);
}
await new Promise((r) => setTimeout(r, 20));
want(martia.handle === null && world.colliders.length === before.length, `stepping the world ${GATE.CITY_BUILT ? 'beyond LOAD_WITHIN' : 'before the South Gate (CITY_BUILT is off)'} began the city`);

// world.home: built and published, applied by no one
want(Array.isArray(world.home) && world.home.length > 20, 'world.home is no list');
for (const h of world.home) want(typeof h.id === 'string' && h.object?.isObject3D && fn(h.show) && fn(h.shown) && h.shown() === true, `world.home's '${h.id}' is not { id, object, shown(), show() } shown`);
{
  const h = world.home.find((x) => x.id === 'hovel');
  const seen = [];
  h.object.traverse((o) => seen.push([o, o.visible, o.layers.mask]));
  want(seen.every(([, , mask]) => mask === 1), 'something of the hovel is off layer 0 before anything is hidden');
  h.show(false);
  want(h.shown() === false && seen.every(([o, v]) => o.visible === v && (o.isLight ? o.layers.mask === 1 : !o.layers.test(new THREE.Layers()))), 'show(false) did not take the hovel off the camera’s layer (lights kept, `visible` untouched)');
  h.show(true);
  want(h.shown() === true && seen.every(([o, v, mask]) => o.visible === v && o.layers.mask === mask), 'show(true) did not put the hovel back as it was');
}

// ---------- the door, made before there is a city: every call a no-op ----------
const seen = { toasts: [], opened: [], added: [], commits: [] };
const save = { coins: 100, rank: 'Knight' };
const player = { pos: { x: 0, y: 0, z: 0 }, riding: null };
let talkOpen = false;
const game = {
  scene,
  world,
  player,
  camera,
  orbitCam: {},
  toast: (t) => seen.toasts.push(t),
  caption: () => {},
  runTalk: async () => null,
  talkTo: async () => null,
  talking: () => talkOpen,
  sfx: {},
  foes: {},
  arts: {},
  ascent: {},
  hour: () => 13,
  clock: () => now,
  facts: () => ({ hour: 13 }),
  openPanel: (id) => seen.opened.push(id),
  hostPanel: null,
  addCommands: (rows) => seen.added.push(...rows),
  state: {
    spendCoins: (n) => (save.coins >= n ? ((save.coins -= n), { ok: true }) : { ok: false, why: 'coins', have: save.coins }),
    addCoins: (n) => (save.coins += n),
    commit: (reason) => seen.commits.push(reason),
    hasMet: (who) => save.met?.[who] === true,
    meet: (who) => (save.met = { ...save.met, [who]: true }),
    getState: () => save,
  },
};
const door = martiaDoor(game);
const API = ['nearest', 'interact', 'update', 'frame', 'busy', 'holdsKeys', 'abortAll', 'setClock'];
want(door.id === 'martia' && door.ready instanceof Promise && API.every((k) => fn(door[k])), 'the door lacks id / ready / the glue’s method names');
want(door.glue === null && door.nearest() === null && door.interact({ martia: true }) === false && door.busy() === false && door.holdsKeys() === false, 'the door answers before there is a city');
want(door.update(0.05) === undefined && door.frame(null) === undefined && door.abortAll('fell') === undefined && door.setClock(now) === undefined && JSON.stringify(door.districts) === '{}', 'the door’s no-ops are not no-ops');

// ---------- the city, loaded ----------
const ready = martia.load(REAL ? {} : { fixture: true });
want(ready === martia.ready, 'load() does not return world.martia.ready');
const city = await ready;
want(martia.handle === city && martia.load() === ready, 'the handle is not world.martia.handle, or a second load() began again');
const FIX = city.stats?.().fixture ? (await import('../../src/scene/martia/fixture.js')).FIXTURE : null;
want(REAL || !!FIX, 'load({ fixture: true }) did not build the fixture');

// ===== THE HANDLE CONTRACT (any handle) =====
const HANDLE = { root: 'object', plan: 'object', holds: 'function', gap: 'function', colliders: 'object', sight: 'function', roomAt: 'function', sites: 'object', marks: 'object', spots: 'object', furnishAll: 'function', setNight: 'function', update: 'function', stats: 'function' };
for (const [k, t] of Object.entries(HANDLE)) want(typeof city[k] === t && city[k] !== null, `handle.${k} is ${city[k] === null ? 'null' : typeof city[k]}, not ${t}`);
want(city.root?.isObject3D && city.root.parent === scene, 'handle.root is not a group in the scene');
want(city.plan === PLAN && martia.plan === PLAN, 'handle.plan or world.martia.plan is not PLAN');
want(Array.isArray(city.colliders) && Array.isArray(city.spots), 'handle.colliders / spots are not lists');

// holds / gap: the same as the static front's
for (const [mx, mz] of [[0, -100], [0, 30], [-139, -30], [141, -200], [0, -24], [60, -311]]) {
  const w = toWorld(mx, mz);
  want(city.holds(w.x, w.z) === martia.holds(w.x, w.z) && near(city.gap(w.x, w.z), LAND.cityGapMap(mx, mz), 1e-9), `handle.holds / gap disagree with the land at map (${mx}, ${mz})`);
}

// colliders: the three shapes of the game, in the WORLD, appended after the Foregate's and after everything else
// (the gates' bars, the last of what stood before, come away as the city is built)
const kept = before.length - BARS;
want(world.colliders.length === kept + city.colliders.length, `world.colliders is ${world.colliders.length} long: ${kept} stood, the handle has ${city.colliders.length}`);
want(before.slice(0, kept).every((c, i) => world.colliders[i] === c), 'a collider that stood before the load has moved or gone');
want(city.colliders.every((c, i) => world.colliders[kept + i] === c), 'the handle’s colliders are not the tail of world.colliders, in order');
want(city.colliders.length === 0 || world.colliders.indexOf(city.colliders[0]) > lastForegate, 'the city’s colliders do not come after the Foregate’s');
want(city.colliders.length <= 1500, `the city has ${city.colliders.length} colliders (1,500 at most)`);
for (const [i, c] of city.colliders.entries()) {
  const shape = c.r !== undefined ? 'circle' : c.cos !== undefined ? 'turned' : c.minX !== undefined ? 'rect' : null;
  const ok =
    shape === 'circle' ? num(c.x) && num(c.z) && c.r > 0
    : shape === 'turned' ? num(c.x) && num(c.z) && c.halfX > 0 && c.halfZ > 0 && near(c.cos * c.cos + c.sin * c.sin, 1, 1e-9)
    : shape === 'rect' ? c.maxX > c.minX && c.maxZ > c.minZ
    : false;
  want(ok, `collider ${i} is no circle, upright rect or turned rect of the game: ${JSON.stringify(c)}`);
  want((c.y0 === undefined) === (c.y1 === undefined) && (c.y0 === undefined || (num(c.y0) && num(c.y1) && c.y1 > c.y0)), `collider ${i} has half a height: ${JSON.stringify(c)}`);
  const x = shape === 'rect' ? (c.minX + c.maxX) / 2 : c.x;
  const z = shape === 'rect' ? (c.minZ + c.maxZ) / 2 : c.z;
  want(martia.gap(x, z) < LAND.WALL.thick, `collider ${i} does not stand in the city (in the WORLD?): ${JSON.stringify(c)}`);
}

// spots
const KINDS = ['talk', 'sit', 'panel', 'door', 'board', 'buy', 'race', 'duel', 'watch'];
const DISTRICTS = ['smith', 'dining', 'club', 'contest', 'race', 'stalls'];
const ids = new Set();
for (const s of city.spots) {
  const tag = `spot ${s.site}.${s.id}`;
  want(typeof s.id === 'string' && s.id && typeof s.site === 'string' && typeof s.district === 'string' && s.district, `${tag}: id / site / district`);
  // (the kit takes any name, and the glue never offers a spot whose district it has not: a misspelled one is silent)
  want(DISTRICTS.includes(s.district), `${tag}: its district '${s.district}' is none of ${DISTRICTS.join(', ')} — E would never find it`);
  want(KINDS.includes(s.kind), `${tag}: kind '${s.kind}'`);
  want(num(s.x) && num(s.z) && s.radius > 0, `${tag}: x / z / radius`);
  want(typeof s.label === 'string' && s.label.length > 0 && s.label.length <= 60, `${tag}: label “${s.label}”`);
  want(s.off === false, `${tag}: off is not false as built`);
  want(city.holds(s.x, s.z), `${tag}: not inside the walls (in the WORLD?)`);
  want(!ids.has(`${s.site}.${s.id}`), `${tag}: twice`);
  ids.add(`${s.site}.${s.id}`);
  want(s.site in city.sites && city.sites[s.site].spots.includes(s), `${tag}: not in its site’s own list`);
  if (s.kind === 'sit') want(!!s.seat, `${tag}: a 'sit' spot with no seat`);
  if (s.seat) want(num(s.seat.x) && num(s.seat.z) && num(s.seat.facing) && num(s.seat.stand?.x) && num(s.seat.stand?.z), `${tag}: seat is not { x, z, facing, stand: { x, z } }`);
}

// marks
for (const [name, m] of Object.entries(city.marks)) want(num(m.x) && num(m.z) && num(m.facing), `mark ${name} is not { x, z, facing }`);

// sites
const turned = (r) => r && num(r.x) && num(r.z) && r.halfX > 0 && r.halfZ > 0 && near(r.cos * r.cos + r.sin * r.sin, 1, 1e-9);
for (const [id, site] of Object.entries(city.sites)) {
  want(['marks', 'spots', 'places', 'rect'].every((k) => k in site), `sites.${id} lacks marks / spots / places / rect`);
  want(site.marks && typeof site.marks === 'object' && Array.isArray(site.spots) && site.places && typeof site.places === 'object', `sites.${id}: marks / spots / places are not object / list / object`);
  want(site.rect === null || turned(site.rect), `sites.${id}.rect is no turned rect`);
  for (const s of site.spots) want(city.spots.includes(s), `sites.${id} has a spot the handle’s list has not`);
  for (const [name, m] of Object.entries(site.marks)) want(num(m.x) && num(m.z) && num(m.facing) && Object.values(city.marks).includes(m), `sites.${id}.marks.${name} is not a mark of the handle’s`);
  for (const [name, p] of Object.entries(site.places)) {
    for (const one of [].concat(p)) want(turned(one) || (num(one.x) && num(one.z) && num(one.facing)), `sites.${id}.places.${name} is neither a point { x, z, facing } nor a turned rect`);
  }
}
if (REAL) want(['smithy', 'restaurants', 'bar', 'square', 'racecourse', 'strip'].every((id) => id in city.sites), `the real city’s sites are ${Object.keys(city.sites)}`);

// roomAt: null far from any room; a record with every field where there is one
const ROOM = ['id', 'x', 'z', 'halfX', 'halfZ', 'cos', 'sin', 'ceilY', 'dist', 'peace'];
const roomOk = (r) => r && ROOM.every((k) => k in r) && typeof r.id === 'string' && turned(r) && typeof r.ceilY === 'number' && r.ceilY > 0 && (r.dist === null || num(r.dist)) && typeof r.peace === 'boolean';
want(city.roomAt(0, 0, 0) === null, 'roomAt answers in the village');
for (const r of city.rooms ?? []) {
  want(roomOk(r), `room ${r?.id} is not { id, x, z, halfX, halfZ, cos, sin, ceilY, dist, peace }`);
  want(num(r?.x) && num(r?.z) && martia.gap(r.x, r.z) < LAND.WALL.thick, `room ${r?.id} does not stand in the city (in the WORLD?): its middle is at (${r?.x}, ${r?.z})`);
  const at = city.roomAt(r.zone?.x ?? r.x, 0, r.zone?.z ?? r.z);
  want(roomOk(at), `roomAt at the middle of ${r.id} is ${JSON.stringify(at)}`);
  if (Number.isFinite(r.ceilY)) want(city.roomAt(r.x, r.ceilY + 0.1, r.z)?.ceilY !== r.ceilY, `roomAt above the ceiling of ${r.id} still answers a room that low`);
}

// sight: the camera guard's own signature — never more than was asked, the whole of it where nothing stands
{
  const far = toWorld(0, 600);
  const away = toWorld(0, 700);
  const d = Math.hypot(away.x - far.x, away.z - far.z);
  want(city.sight(far.x, 2, far.z, (away.x - far.x) / d, 0, (away.z - far.z) / d, 7) === 7, 'sight is not clear out on the south road, looking away from the city');
  let ok = true;
  for (let i = 0; i < 400; i++) {
    const a = i * 2.39996;
    const p = toWorld(-130 + ((i * 37) % 260), -300 + ((i * 53) % 270));
    const got = city.sight(p.x, 1.6, p.z, Math.sin(a), 0.1, Math.cos(a), 6);
    if (!(got > 0 && got <= 6)) ok = false;
  }
  want(ok, 'sight answered something that is not in (0, length] somewhere in the city');
}

// doorways: each has its lintel among the colliders, over the heads of those on foot
for (const d of city.doorways ?? []) {
  const l = d.lintel;
  want(city.colliders.includes(l) && l.y0 === 2.2 && l.y1 === 6, `the doorway at (${d.x.toFixed(1)}, ${d.z.toFixed(1)}) has no lintel collider { y0: 2.2, y1: 6 }`);
  want(!reaches(l, 0), 'a lintel stops a man on foot (floors.js reaches)');
  want(0 + 2.6 > l.y0 + 0.05 && 0 < l.y1 - 0.3, 'a lintel does not stop a rider (a body of 2.6)');
  want(num(d.x) && num(d.z) && num(d.facing) && d.width > 0, 'a doorway is not { x, z, facing, width, lintel }');
}

// update: shown only within 190 of the walls; furnishAll, setNight and stats answer
{
  const farOff = toWorld(0, 300);
  city.update(0.05, { x: farOff.x, y: 0, z: farOff.z }, null);
  want(city.root.visible === false, 'the city is drawn 324 from its walls');
  const close = toWorld(0, 100);
  city.update(0.05, { x: close.x, y: 0, z: close.z }, null);
  want(city.root.visible === true, 'the city is not drawn 124 from its walls');
  city.setNight(0.4);
  const st = city.stats();
  want(st && typeof st === 'object' && st.night === 0.4, 'stats() does not tell the night that was set');
  want(st.colliders === city.colliders.length && st.spots === city.spots.length, 'stats() miscounts colliders or spots');
  city.setNight(0);
}

// ===== the fixture's own numbers (skipped for any other handle) =====
if (FIX) {
  const F = FIX;
  const site = city.sites[F.site];
  want(!!site && Object.keys(city.sites).length === 1, 'the fixture is not one site under its own id');
  const feet = (cs) => cs.filter((c) => reaches(c, 0));

  // --- a rect of the map → the world → back (the terrace: 4 by 2, so a swapped axis shows) ---
  const T = F.terrace;
  const tw = toWorld(T.mx, T.mz);
  const terrace = city.colliders.find((c) => c.cos !== undefined && near(c.x, tw.x) && near(c.z, tw.z));
  want(!!terrace && terrace.halfX === T.halfX && terrace.halfZ === T.halfZ && terrace.y0 === undefined, 'the terrace is not ONE turned rect with the map’s own half sizes');
  if (terrace) {
    const back = toMap(terrace.x, terrace.z);
    want(near(back.x, T.mx) && near(back.z, T.mz), 'the terrace’s middle does not come back to the map where it was written');
    const probe = (mx, mz) => {
      const w = toWorld(mx, mz);
      return solidAt([terrace], w.x, w.z);
    };
    const e = 0.02;
    want(probe(T.mx + T.halfX - e, T.mz) && !probe(T.mx + T.halfX + e, T.mz) && probe(T.mx - T.halfX + e, T.mz) && !probe(T.mx - T.halfX - e, T.mz), 'the terrace’s east and west faces are not where the map says (bump.js solidAt)');
    want(probe(T.mx, T.mz + T.halfZ - e) && !probe(T.mx, T.mz + T.halfZ + e) && probe(T.mx, T.mz - T.halfZ + e) && !probe(T.mx, T.mz - T.halfZ - e), 'the terrace’s north and south faces are not where the map says');
    want(probe(T.mx + T.halfX - e, T.mz - T.halfZ + e) && !probe(T.mx + T.halfX + e, T.mz - T.halfZ - e), 'the terrace’s corner is not where the map says');
  }
  // the wall either side of the gate, and the opening left
  for (const w of F.wall) {
    const p = toWorld(w.mx, w.mz);
    want(solidAt(city.colliders, p.x, p.z), 'the fixture’s wall is not solid at its middle');
  }
  for (const k of [-0.4, 0, 0.4]) {
    const p = toWorld(F.gate.mx + k * F.gate.width, F.gate.mz);
    want(!solidAt(feet(city.colliders), p.x, p.z, 0.35), 'the gate’s opening is not open to a man on foot');
  }

  // --- the room: inside, outside, above the ceiling; its peace: false twin; a zone under the sky ---
  const R = F.room;
  const ring = F.zones.find((z) => z.x0 >= R.x0 && z.x1 <= R.x1 && z.z0 >= R.z0 && z.z1 <= R.z1);
  const yard = F.zones.find((z) => z !== ring);
  const inRoom = toWorld(R.x0 + 0.6, R.z1 - 0.6); // a corner of the room, clear of the ring
  const got = city.roomAt(inRoom.x, 0, inRoom.z);
  const mid = toWorld((R.x0 + R.x1) / 2, (R.z0 + R.z1) / 2);
  want(got?.id === R.id && got.peace === true && got.ceilY === R.ceilY && got.dist === R.dist, `roomAt inside the room is ${JSON.stringify(got)}`);
  want(got && near(got.x, mid.x) && near(got.z, mid.z) && got.halfX === (R.x1 - R.x0) / 2 && got.halfZ === (R.z1 - R.z0) / 2 && near(got.cos, Math.cos(MARTIA.turn)) && near(got.sin, Math.sin(MARTIA.turn)), 'the room’s record is not the map’s rect, turned as the map is');
  want(city.roomAt(inRoom.x, R.ceilY + 0.1, inRoom.z) === null && city.roomAt(inRoom.x, R.ceilY - 0.1, inRoom.z)?.id === R.id, 'roomAt does not end at the ceiling');
  const outRoom = toWorld(R.x0 - 1, (R.z0 + R.z1) / 2);
  want(city.roomAt(outRoom.x, 0, outRoom.z) === null, 'roomAt answers just outside the room’s wall');
  const inRing = toWorld((ring.x0 + ring.x1) / 2, (ring.z0 + ring.z1) / 2);
  const twin = city.roomAt(inRing.x, 0, inRing.z);
  want(twin?.id === ring.id && twin.peace === false && twin.ceilY === R.ceilY && twin.dist === R.dist && near(twin.x, mid.x) && twin.halfX === (R.x1 - R.x0) / 2, `the peace: false twin is not the room’s own box under the zone’s id: ${JSON.stringify(twin)}`);
  const inYard = toWorld((yard.x0 + yard.x1) / 2, (yard.z0 + yard.z1) / 2);
  const open = city.roomAt(inYard.x, 0, inYard.z);
  want(open?.id === yard.id && open.peace === false && open.ceilY === Infinity && open.dist === null, `a zone under the sky is ${JSON.stringify(open)}`);

  // --- sight: blocked by the terrace, clear beside it and over it ---
  const eye = toWorld(T.mx, T.mz - T.halfZ - 2); // 2 north of its north face
  const dir = { x: tw.x - eye.x, z: tw.z - eye.z };
  const len = Math.hypot(dir.x, dir.z);
  dir.x /= len;
  dir.z /= len;
  want(near(city.sight(eye.x, 1.5, eye.z, dir.x, 0, dir.z, 6), 2, 1e-6), `sight toward the terrace stops at ${city.sight(eye.x, 1.5, eye.z, dir.x, 0, dir.z, 6)}, not at its face 2 away`);
  want(city.sight(eye.x, 1.5, eye.z, -dir.x, 0, -dir.z, 6) === 6, 'sight away from the terrace is not clear');
  want(city.sight(eye.x, T.top + 0.5, eye.z, dir.x, 0, dir.z, 6) === 6, 'sight over the terrace’s top is not clear');
  want(city.sight(eye.x, 1.5, eye.z, dir.x, 0, dir.z, 1.5) === 1.5, 'sight short of the terrace is not the whole length');
  const within = city.sight(tw.x, 1.5, tw.z, dir.x, 0, dir.z, T.halfZ + 0.5);
  want(within === T.halfZ + 0.5, 'a line begun inside a box is stopped by that box (floors.js boxSight’s rule: it is not a wall in its way)');

  // --- the doorway: a walker goes through under the lintel; the wall either side is solid ---
  const D = F.doorway;
  const dw = city.doorways.find((d) => near(d.x, toWorld(D.mx, D.mz).x) && near(d.z, toWorld(D.mx, D.mz).z));
  want(!!dw && dw.width === D.width && near(dw.facing, mapToWorldFacing(D.facingMap)), 'the doorway is not where the fixture says, facing as it says');
  const along = { x: Math.cos(D.facingMap), z: -Math.sin(D.facingMap) }; // the wall's own run, on the map
  let through = true;
  for (let k = -1.5; k <= 1.5; k += 0.1) {
    const p = toWorld(D.mx + Math.sin(D.facingMap) * k, D.mz + Math.cos(D.facingMap) * k);
    if (solidAt(feet(city.colliders), p.x, p.z, 0.3)) through = false;
  }
  want(through, 'a man on foot (r 0.3) cannot walk through the doorway');
  const lintelAt = toWorld(D.mx, D.mz);
  want(solidAt([dw.lintel], lintelAt.x, lintelAt.z, 0, dw.lintel.y0) && !solidAt(feet([dw.lintel]), lintelAt.x, lintelAt.z), 'the lintel is not over the gap, or reaches a walker');
  for (const k of [-1, 1]) {
    const p = toWorld(D.mx + along.x * k * (D.width / 2 + 0.3), D.mz + along.z * k * (D.width / 2 + 0.3));
    want(solidAt(feet(city.colliders), p.x, p.z), 'the wall beside the doorway is not solid');
  }

  // …and the game's own body does it: the player (player.js), set before the doorway and walked by hand,
  // comes through it into the room — and is stopped by the wall beside it (what scripts/smoke-martia.mjs
  // `fixture` does in a browser)
  {
    const { createPlayer } = await import('../../src/player/player.js');
    const { LAYOUT } = await import('../../src/scene/layout.js');
    const { REALM_BOUND } = await import('../../src/scene/realm.js');
    const man = createPlayer(scene, LAYOUT.playerSpawn);
    man.bound = REALM_BOUND;
    man.trySpend = () => true;
    man.tire = () => {};
    man.setEnabled(true);
    const before2 = site.marks.door;
    const fwd = { x: Math.sin(before2.facing), z: Math.cos(before2.facing) };
    const side = { x: Math.cos(before2.facing), z: -Math.sin(before2.facing) };
    const go = (from, to) => {
      man.respawn(from.x, from.z);
      let arrived = false;
      man.walkRoute([to], () => (arrived = true));
      for (let i = 0; i < 600 && !arrived; i++) man.update(1 / 60, 0, world.colliders);
      man.route = null;
      return { arrived, at: city.roomAt(man.pos.x, man.pos.y, man.pos.z)?.id ?? null };
    };
    // a point of the room on the doorway's own line, 1.5 in from its west wall and clear of the zone inside it
    // (CITY-assemble's mend, 2026-12-14: the room's middle, map (7, −28), lies exactly on the ring zone's edge
    // z −28, so where the walk ended by a hair decided whether roomAt named the room or the zone — a knife edge
    // LAND's flat ground tipped; the check itself is unchanged)
    const mid2 = toWorld(R.x0 + 1.5, D.mz);
    const byDoor = go(before2, mid2);
    want(byDoor.arrived && byDoor.at === R.id, `the player did not walk through the doorway into the room: ${JSON.stringify(byDoor)}`);
    for (const k of [-1, 1]) {
      const aside = { x: before2.x + side.x * k * (D.width / 2 + 0.9), z: before2.z + side.z * k * (D.width / 2 + 0.9) };
      const atWall = go(aside, { x: aside.x + fwd.x * 3, z: aside.z + fwd.z * 3 });
      want(!atWall.arrived && atWall.at === null, `the player walked through the wall beside the doorway: ${JSON.stringify(atWall)}`);
    }
    man.mesh?.group?.removeFromParent();
  }

  // --- spots, marks, places: the world's numbers of the map's ---
  for (const fs of F.spots) {
    const s = site.spots.find((x) => x.id === fs.id);
    const w = toWorld(fs.mx, fs.mz);
    want(!!s && s.kind === fs.kind && s.district === fs.district && s.site === F.site && s.radius === fs.radius && s.label === fs.label && near(s.x, w.x) && near(s.z, w.z), `the fixture’s spot '${fs.id}' is not stored as written`);
    if (fs.seat && s) {
      const sw = toWorld(fs.seat.mx, fs.seat.mz);
      want(near(s.seat.x, sw.x) && near(s.seat.z, sw.z) && near(s.seat.facing, mapToWorldFacing(fs.seat.facingMap)) && near(s.seat.stand.x, w.x) && near(s.seat.stand.z, w.z), `the seat of '${fs.id}' is not WORLD { x, z, facing, stand }`);
    }
    if (fs.data && s) want(s.data === fs.data, `the data of '${fs.id}' is not carried`);
  }
  want(['talk', 'sit', 'door', 'panel'].every((k) => site.spots.some((s) => s.kind === k)), 'the fixture lacks a spot of the kinds talk, sit, door, panel');
  for (const [name, m] of Object.entries(F.marks)) {
    const w = toWorld(m.mx, m.mz);
    const got2 = site.marks[name];
    want(got2 && near(got2.x, w.x) && near(got2.z, w.z) && near(got2.facing, mapToWorldFacing(m.facingMap)) && city.marks[`${F.site}.${name}`] === got2, `the fixture’s mark '${name}' is not WORLD, facing + TURN, or not in handle.marks as '${F.site}.${name}'`);
  }
  {
    const k = site.places.keeper;
    const w = toWorld(F.places.keeper.mx, F.places.keeper.mz);
    want(k && near(k.x, w.x) && near(k.z, w.z) && near(k.facing, mapToWorldFacing(F.places.keeper.facingMap)), 'places.keeper is not WORLD { x, z, facing }');
    want(Array.isArray(site.places.seats) && site.places.seats.length === F.places.seats.length && site.places.seats.every((p, i) => near(p.x, toWorld(F.places.seats[i].mx, F.places.seats[i].mz).x)), 'places.seats is not a list of WORLD points');
    const y = site.places.yard;
    const yw = toWorld((F.places.yard.x0 + F.places.yard.x1) / 2, (F.places.yard.z0 + F.places.yard.z1) / 2);
    want(turned(y) && near(y.x, yw.x) && near(y.z, yw.z) && y.halfX === (F.places.yard.x1 - F.places.yard.x0) / 2 && y.halfZ === (F.places.yard.z1 - F.places.yard.z0) / 2, 'places.yard is not the map’s rect as a turned rect');
    const g = F.ground;
    const gw = toWorld((g.x0 + g.x1) / 2, (g.z0 + g.z1) / 2);
    want(turned(site.rect) && near(site.rect.x, gw.x) && near(site.rect.z, gw.z) && near(site.rect.halfX, (g.x1 - g.x0) / 2) && near(site.rect.halfZ, (g.z1 - g.z0) / 2), 'sites.fixture.rect is not its ground');
  }

  // --- furnish within 40, update within 80 (distances from the site's ground, straight south of it) ---
  const at = (d) => {
    const w = toWorld(0, F.ground.z1 + d);
    return { x: w.x, y: 0, z: w.z };
  };
  const calls = () => city.stats().calls;
  const c0 = calls();
  want(c0.furnish === 0 && c0.update === 0, 'the fixture’s site was furnished or stepped before he came near');
  city.update(0.05, at(100), null);
  want(calls().furnish === 0 && calls().update === 0, 'a site 100 off was furnished or stepped');
  city.update(0.05, at(60), null);
  want(calls().furnish === 0 && calls().update === 1, 'a site 60 off was not stepped, or was furnished');
  city.update(0.05, at(30), null);
  city.update(0.05, at(30), null);
  want(calls().furnish === 1 && calls().update === 3, 'a site 30 off was not furnished exactly once and stepped each time');
  // RULINGS R37 (a): stepped ONCE more the frame he is first beyond 80 (its rooms see him far), then no more
  city.update(0.05, at(100), null);
  want(calls().update === 4, 'a site he has just left (100 off) was not stepped once more');
  city.update(0.05, at(100), null);
  want(calls().update === 4, 'a site 100 off was stepped again after the once more');
  city.furnishAll();
  want(calls().furnish === 1, 'furnishAll() furnished a furnished site again');
}

// ===== the kit's writers =====
const KIT = await import('../../src/scene/martia/citykit.js');
{
  const roots = KIT.makeRoots(new THREE.Scene());
  want(roots.root.position.x === MARTIA.x && roots.root.position.z === MARTIA.z && roots.root.rotation.y === MARTIA.turn && roots.live.rotation.y === 0, 'the city’s root is not at the map’s middle turned by TURN, or its live group is turned');
  const kit = KIT.createKit({ ...roots, siteId: 'bench' });
  // a rect turned on the map by f: its long side runs along (cos f, −sin f) there
  const f = 0.5;
  const c = kit.rect(20, -200, 3, 1, f);
  const on = (k, side) => toWorld(20 + k * Math.cos(f) + side * Math.sin(f), -200 - k * Math.sin(f) + side * Math.cos(f));
  const hit = (p) => solidAt([c], p.x, p.z);
  want(hit(on(2.9, 0)) && !hit(on(3.1, 0)) && hit(on(0, 0.9)) && !hit(on(0, 1.1)) && hit(on(-2.9, -0.9)), 'a rect turned on the map does not stand where the map says');
  want(near(c.cos, Math.cos(f + MARTIA.turn)) && near(c.sin, Math.sin(f + MARTIA.turn)), 'a turned rect’s cos / sin are not those of rotYMap + TURN');
  const round = kit.circle(22, -210, 0.5, { y0: 0, y1: 1 });
  want(round.r === 0.5 && round.y0 === 0 && round.y1 === 1 && near(round.x, toWorld(22, -210).x), 'kit.circle does not store a WORLD circle with its heights');
  const m = kit.mark('here', 1, -50, { facingMap: 1 });
  want(near(m.facing, mapToWorldFacing(1)) && near(m.x, toWorld(1, -50).x) && kit.store.marks.here === m, 'kit.mark does not return what it stored, WORLD');
  const a = kit.rng(7);
  const b = kit.rng(7);
  const other = KIT.createKit({ ...roots, siteId: 'bench2' }).rng(7);
  const run = (r) => [r(), r(), r()].join();
  const first = run(a);
  want(first === run(b) && first !== run(other), 'kit.rng is not one stream a seed, a site’s own');
  const refuses = (what, go) => {
    let threw = false;
    try {
      go();
    } catch {
      threw = true;
    }
    want(threw, `the kit does not refuse ${what}`);
  };
  refuses('a number that is none', () => kit.rect(NaN, 0, 1, 1));
  refuses('a kind it does not know', () => kit.spot({ id: 'x', kind: 'shop', district: 'smith', mx: 0, mz: -50, radius: 1, label: 'x' }));
  refuses('a spot with no district', () => kit.spot({ id: 'y', kind: 'talk', mx: 0, mz: -50, radius: 1, label: 'y' }));
  refuses('a mark named twice', () => kit.mark('here', 0, 0));
  refuses('a rect with nothing in it', () => kit.room({ id: 'r', x0: 1, x1: 1, z0: 0, z1: 2 }));
  kit.spot({ id: 'z', kind: 'talk', district: 'smith', mx: 0, mz: -50, radius: 1, label: 'z' });
  refuses('a spot id used twice', () => kit.spot({ id: 'z', kind: 'talk', district: 'smith', mx: 0, mz: -50, radius: 1, label: 'z' }));
}

// ===== a site that throws is left out, and the rest still load =====
const ENTRY = await import('../../src/martia/entry.js');
want(sameKeys(ENTRY, ['PLAN', 'buildMartia', 'buildFixture', 'initMartia']), `entry.js exports ${Object.keys(ENTRY)}`);
const CITY = await import('../../src/scene/martia/city.js');
{
  const sc = new THREE.Scene();
  let half = null;
  const table = [
    { id: 'good', ground: ['smithy'], build: (kit) => (kit.rect(20, -91, 1, 1), kit.mark('m', 20, -91), { furnish() {} }) },
    { id: 'bad', ground: ['bar'], build: (kit) => ((half = kit.rect(50, -220, 1, 1)), kit.spot({ id: 'gone', kind: 'talk', district: 'club', mx: 50, mz: -220, radius: 1, label: 'gone' }), (() => { throw new Error('a site that throws'); })()) },
    { id: 'also', ground: ['racecourse'], build: () => ({}) },
  ];
  let h = null;
  const said = await hearing(async () => (h = await CITY.buildMartia({ scene: sc, plan: PLAN, table })));
  want(h && sameKeys(h.sites, ['good', 'also']), `with a site that throws the sites are ${h && Object.keys(h.sites)}`);
  // (the city's own colliders and spots — its terraces, towers, yard walls, dressing — stand whatever the table: they
  // are counted on a build with no site at all. CITY-assemble's mend, 2026-12-07: this check was written against the
  // wiring's empty city, whose own kit held nothing; it still proves that only the good site's one rect was added.)
  const own = await CITY.buildMartia({ scene: new THREE.Scene(), plan: PLAN, table: [] });
  want(h && h.colliders.length === own.colliders.length + 1 && !h.colliders.includes(half) && h.spots.length === own.spots.length && 'good.m' in h.marks, 'something half-written by the site that threw is in the handle');
  want(said.length === 1 && said[0].includes('bad'), `a site that throws is said ${said.length} times, not once`);
  want(!sc.getObjectByName('martia-bad') && !!sc.getObjectByName('martia-good'), 'the group of the site that threw is still in the scene');
  // …and one that throws later, in furnish or update, is told of once and the others go on
  let ticks = 0;
  const table2 = [
    { id: 'breaks', ground: ['smithy'], build: () => ({ furnish() { throw new Error('furnish'); }, update() { ticks += 100; } }) },
    { id: 'runs', ground: ['smithy'], build: () => ({ update() { ticks += 1; } }) },
  ];
  const h2 = await CITY.buildMartia({ scene: new THREE.Scene(), plan: PLAN, table: table2 });
  const p = toWorld(20, -91);
  const said2 = await hearing(async () => {
    h2.update(0.05, { x: p.x, y: 0, z: p.z }, null);
    h2.update(0.05, { x: p.x, y: 0, z: p.z }, null);
  });
  want(ticks === 2 && said2.length === 1, `a site whose furnish throws: the other was stepped ${ticks} times (2), it was said ${said2.length} times (1)`);
}
// ===== RULINGS R20: the night reaches the sites (CITY-assemble's check, 2026-12-07) =====
// the handle's setNight(k) also calls every sound site's built.setNight?.(k); a site furnished later is told the
// night in force right after its furnish(); one that throws in setNight is told of once and left as it stands
{
  const told = { a: [], b: [], c: 0 };
  let furnished = false;
  const table3 = [
    { id: 'night-a', ground: ['smithy'], build: () => ({ furnish() {}, setNight(k) { told.a.push(k); } }) },
    { id: 'night-b', ground: ['bar'], build: () => ({ furnish() { furnished = true; }, setNight(k) { told.b.push([k, furnished]); } }) },
    { id: 'night-c', ground: ['racecourse'], build: () => ({ setNight() { told.c++; throw new Error('a setNight that throws'); } }) },
  ];
  const h3 = await CITY.buildMartia({ scene: new THREE.Scene(), plan: PLAN, table: table3 });
  const said3 = await hearing(async () => {
    h3.setNight(0.7);
    h3.setNight(0.8);
  });
  want(told.a.join() === '0.7,0.8', `a site's setNight was told ${told.a.join() || 'nothing'}, not the handle's 0.7 then 0.8`);
  want(told.c === 1 && said3.length === 1 && said3[0].includes('night-c'), `a site whose setNight throws was called ${told.c} times and said ${said3.length} times (once each)`);
  told.b.length = 0;
  const bar = toWorld(52, -215); // on the bar's ground: it is furnished now, and told the night in force at once
  h3.update(0.05, { x: bar.x, y: 0, z: bar.z }, null);
  want(furnished && told.b.length === 1 && told.b[0][0] === 0.8 && told.b[0][1] === true, `a site furnished later was told ${JSON.stringify(told.b)}, not the night in force (0.8) right after its furnish()`);
  want(h3.stats().night === 0.8, 'the handle does not keep the night it was told');
}
// the real table: six sites, each a builder
want(CITY.SITE_TABLE.length === 6 && CITY.SITE_TABLE.every((r) => typeof r.id === 'string' && fn(r.build) && r.ground.every((k) => k in PLAN.SITES)), 'city.js SITE_TABLE is not six sites on the plan’s ground');

// ===== THE GLUE CONTRACT =====
const glue = await door.ready;
want(door.glue === glue && glue.id === 'martia' && glue.city === city, 'the door did not begin the glue once the city stood');
want(API.every((k) => fn(glue[k])) && glue.ready instanceof Promise && (await glue.ready) === glue && glue.districts && typeof glue.districts === 'object', 'the glue lacks id / ready / districts / its methods');

// ctx: exactly the design's members
const CTX = ['scene', 'world', 'city', 'quiet', 'player', 'camera', 'orbitCam', 'toast', 'caption', 'runTalk', 'talkTo', 'sfx', 'foes', 'arts', 'ascent', 'hour', 'clock', 'hail', 'later', 'fade', 'sitDown', 'standUp', 'seated', 'moveTo', 'ride', 'openPanel', 'facts', 'state'];
const RIDE = ['mounted', 'placeAt', 'hold', 'paceCap', 'onCourse'];
const STATE = ['spendCoins', 'addCoins', 'commit', 'martiaSave', 'dayCount', 'purseLeft', 'purseWin', 'rankStep', 'hasMet', 'meet', 'getState'];
const ctx = glue.ctx;
want(sameKeys(ctx, CTX), `ctx’s members are not exactly the design’s: ${Object.keys(ctx).filter((k) => !CTX.includes(k))} too many, ${CTX.filter((k) => !(k in ctx))} missing`);
want(sameKeys(ctx.ride, RIDE) && RIDE.every((k) => fn(ctx.ride[k])), `ctx.ride is ${Object.keys(ctx.ride)}`);
want(sameKeys(ctx.state, STATE) && STATE.every((k) => fn(ctx.state[k])), `ctx.state is ${Object.keys(ctx.state)}`);
want(ctx.scene === scene && ctx.world === world && ctx.city === city && ctx.player === player && ctx.camera === game.camera && ctx.toast === game.toast && (ctx.runTalk === game.runTalk || ctx.runTalk.through === game.runTalk) && ctx.talkTo === game.talkTo && ctx.ascent === game.ascent, 'ctx does not hand through what the game gave');
want(typeof ctx.quiet === 'boolean' && ctx.quiet === false, 'ctx.quiet is not false in the test world (no ?smoke=)');
for (const k of ['hour', 'clock', 'hail', 'later', 'fade', 'sitDown', 'standUp', 'seated', 'moveTo', 'openPanel', 'facts']) want(fn(ctx[k]), `ctx.${k} is no function`);
want(ctx.hour() === 13 && ctx.clock().getTime() === now.getTime() && ctx.facts().hour === 13, 'ctx.hour / clock / facts do not read the game’s');
want(ctx.seated() === null && ctx.ride.mounted() === false && ctx.state.rankStep('Knight') === 2 && ctx.state.getState() === save, 'ctx.seated / ride.mounted / state.rankStep / getState');
// the panels a district may open (the lead's ruling R1): EXACTLY three ids go on to the game's own opener, in the
// order asked, each answered true; any other id is refused — false, and the game is never asked
{
  const PANELS = ['smith', 'board', 'map'];
  const answers = PANELS.map((id) => ctx.openPanel(id));
  want(answers.every((a) => a === true) && seen.opened.join() === PANELS.join(), `ctx.openPanel does not pass 'smith', 'board' and 'map' on to the game, in that order, answering true: it answered ${answers}, the game was asked for ${seen.opened.join() || 'nothing'}`);
  // (each case is measured from where it began, so a fault names only the id that was let through)
  for (const id of ['treasury', 'chest', '', undefined]) {
    const before = seen.opened.length;
    const answer = ctx.openPanel(id);
    want(answer === false && seen.opened.length === before, `ctx.openPanel(${JSON.stringify(id) ?? 'undefined'}) is not refused (it must answer false and open nothing): it answered ${answer}${seen.opened.length > before ? ' and the game was asked for it' : ''}`);
  }
  // …nor any other panel of the game's, nor anything that is not one of the three words itself
  const others = ['tome', 'ledger', 'shop', 'settings', 'rack', 'vow', 'city-board', 'city-map', 'Smith', 'board ', ' map', null, 0, ['smith'], { toString: () => 'map' }];
  const asked = seen.opened.length;
  const let_in = others.filter((id) => ctx.openPanel(id) !== false);
  want(let_in.length === 0 && seen.opened.length === asked, `ctx.openPanel lets through ${let_in.map((id) => JSON.stringify(String(id))).join(', ') || 'no answer but false'}: the game was asked for ${seen.opened.slice(asked).map(String).join(', ') || 'nothing more'}`);
  // a game with no opener opens nothing; one whose opener itself refuses (answers false) is not said to have opened
  const glueOf = (openPanel) => ENTRY.initMartia({ ...game, addCommands: null, openPanel }, { table: [] });
  want(glueOf(null).ctx.openPanel('smith') === false, 'with no opener handed in, ctx.openPanel answers true');
  want(glueOf(() => false).ctx.openPanel('map') === false, 'ctx.openPanel answers true though the game’s opener refused');
  seen.opened.length = 0;
}

// the real table: every district with the full shape
const { DISTRICT_TABLE } = await import('../../src/martia/martia.js');
want(JSON.stringify(DISTRICT_TABLE.map((r) => r.id)) === JSON.stringify(DISTRICTS), `the districts’ table is ${DISTRICT_TABLE.map((r) => r.id)}`);
want(sameKeys(glue.districts, DISTRICTS), `the glue’s districts are ${Object.keys(glue.districts)}`);
for (const row of DISTRICT_TABLE) {
  const d = glue.districts[row.id];
  if (!want(!!d, `the district '${row.id}' was not made`)) continue;
  want(d.id === row.id && ['update', 'interact', 'step', 'state', 'abort', 'vet'].every((k) => fn(d[k])) && ['busy', 'dispose'].every((k) => !(k in d) || fn(d[k])), `the district '${row.id}' has not the full shape`);
  want(glue[row.id] === d, `the glue has not the district '${row.id}' under its id`);
  want(Array.isArray(row.commands) && fn(row.create) && typeof row.site === 'string' && (!REAL || row.site in city.sites), `the table’s row '${row.id}' lacks commands / create / a site of the city’s`);
  const st = d.state();
  want(st && typeof st === 'object' && typeof d.vet({}) === 'boolean' && typeof d.interact({ id: 'none', kind: 'talk', district: row.id }) === 'boolean' && (!d.busy || typeof d.busy() === 'boolean'), `the district '${row.id}' answers state / vet / interact / busy with the wrong kind of thing`);
  d.abort('left');
  d.step(0.05);
  d.update(0.05);
}
want(!glue.busy() && !glue.holdsKeys(), 'the glue is busy or holds the keys with nothing begun');

// ----- dispatch, with districts that tell what was asked of them -----
const { initMartia } = ENTRY;
const log = [];
const spy = (id, more = {}) => (c) => ({
  id,
  update: (dt) => log.push(`${id}.update`),
  interact: (spot) => (log.push(`${id}.interact:${spot.id}`), true),
  step() {},
  state: () => ({}),
  abort: (reason) => log.push(`${id}.abort:${reason}`),
  vet: (section) => section.ok !== false,
  busy: () => false,
  ...more,
});
// every district a spot of this city names, and where the table gives none a site, the first there is
const named = [...new Set(city.spots.map((s) => s.district))];
const aSite = Object.keys(city.sites)[0];
const table = [
  ...named.map((id) => ({ id, site: aSite, create: spy(id), commands: [{ name: `bench-${id}`, group: 'Martia', usage: `bench-${id}`, about: 'a bench row', run: () => 'ok' }] })),
  { id: 'throws', site: aSite, create: () => { throw new Error('a district that throws'); }, commands: [] },
  { id: 'halfmade', site: aSite, create: () => ({ id: 'halfmade', update() {} }), commands: [] },
  { id: 'misnamed', site: aSite, create: spy('other'), commands: [] },
  { id: 'extra', site: null, create: spy('extra', { busy: () => true }), commands: [] },
];
save.martia = { extra: { ok: false, junk: 1 }, [named[0] ?? 'none']: { kept: 1 } };
seen.added.length = 0;
seen.commits.length = 0;
let g2 = null;
const saidOfDistricts = await hearing(async () => (g2 = initMartia(game, { table })));
want(sameKeys(g2.districts, [...named, 'extra']), `with three faulty districts the rest are ${Object.keys(g2.districts)}`);
want(saidOfDistricts.length === 3 && ['throws', 'halfmade', 'misnamed'].every((id) => saidOfDistricts.some((l) => l.includes(`'${id}'`))), `the three faulty districts are said ${saidOfDistricts.length} times`);
want(seen.added.length === named.length, `the districts’ commands were not handed to the test world (${seen.added.length} of ${named.length})`);
want(JSON.stringify(save.martia.extra) === '{}' && seen.commits.includes('martia'), 'a section that fails its district’s vet did not become {} and get saved');
want(named.length === 0 || save.martia[named[0]].kept === 1, 'a sound section was not kept');
want([...named, 'extra'].every((id) => log.includes(`${id}.abort:reload`)), 'a district is not told abort(\'reload\') as it is made');
want(g2.busy() === true, 'the glue is not busy while a district says it is');

if (city.spots.length) {
  const spot = city.spots.find((s) => !city.spots.some((o) => o !== s && Math.hypot(o.x - s.x, o.z - s.z) < o.radius)) ?? city.spots[0];
  const stand = (x, z) => ((player.pos.x = x), (player.pos.z = z));
  // out of the city: nothing, whatever lies near
  stand(0, 0);
  want(g2.nearest() === null, 'nearest() answers in the village');
  // …and outside the walls with a spot under his very feet (the spot is carried out to the south road and
  // back: every spot of a city stands inside its walls, so none is in reach from outside them as built)
  {
    const out = toWorld(0, 600);
    const home = { x: spot.x, z: spot.z };
    want(!city.holds(out.x, out.z), 'the south road at map (0, 600) is inside the walls');
    spot.x = out.x;
    spot.z = out.z;
    stand(out.x, out.z);
    want(g2.nearest() === null, 'nearest() offers a spot to a man who stands outside the walls');
    spot.x = home.x;
    spot.z = home.z;
  }
  stand(spot.x + spot.radius * 0.5, spot.z);
  const a = g2.nearest();
  want(a && a.id === spot.id && a.label === spot.label && typeof a.label === 'string' && a.martia === true && a.spot === spot && num(a.x) && num(a.z), `nearest() at a spot is ${JSON.stringify(a && { ...a, spot: undefined })}`);
  // …just out of reach: nothing of this spot's
  stand(spot.x + spot.radius + 0.01, spot.z);
  want(g2.nearest()?.spot !== spot, 'nearest() offers a spot from beyond its radius');
  stand(spot.x, spot.z);
  log.length = 0;
  want(g2.interact(g2.nearest()) === true && log.join() === `${spot.district}.interact:${spot.id}`, `interact() did not go to the spot’s own district: ${log}`);
  // in the saddle: E is the horse's, but for a spot of kind 'race'
  player.riding = {};
  want(spot.kind === 'race' ? g2.nearest()?.spot === spot : g2.nearest() === null, 'nearest() offers a spot that is not the racecourse’s to a mounted man');
  player.riding = null;
  // a spot put away
  spot.off = true;
  want(g2.nearest()?.spot !== spot && g2.interact({ martia: true, spot }) === false, 'a spot that is off is still offered or answered');
  spot.off = false;
  // the nearer of two
  const two = city.spots.filter((s) => s !== spot);
  if (two.length) {
    const o = two[0];
    stand(o.x, o.z);
    want(g2.nearest()?.spot === o, 'nearest() does not offer the spot he stands on');
  }
  // E at every spot goes to that spot's own district and to no other (not to the table's first, say)
  for (const s of city.spots) {
    log.length = 0;
    want(g2.interact({ martia: true, spot: s }) === true && log.join() === `${s.district}.interact:${s.id}`, `interact() at ${s.site}.${s.id} went to ${log.join() || 'nobody'}, not to '${s.district}'`);
  }
  // every district is stepped; abortAll reaches every one
  log.length = 0;
  g2.update(0.05);
  want([...named, 'extra'].every((id) => log.includes(`${id}.update`)), `update(dt) did not step every district: ${log}`);
  log.length = 0;
  g2.abortAll('fell');
  want([...named, 'extra'].every((id) => log.includes(`${id}.abort:fell`)), `abortAll('fell') did not reach every district: ${log}`);
  // leaving a district's ground: abort('left'), once
  const ground = city.sites[aSite].rect;
  if (ground) {
    stand(ground.x, ground.z);
    g2.update(0.05);
    log.length = 0;
    stand(ground.x + 400, ground.z + 400);
    g2.update(0.05);
    g2.update(0.05);
    want(named.every((id) => log.filter((l) => l === `${id}.abort:left`).length === 1) && !log.includes('extra.abort:left'), `leaving a site’s ground did not tell its districts abort('left') once: ${log.filter((l) => l.includes('abort'))}`);
  }
  // a district that throws while stepped is left alone from then on, its spots no longer offered; the rest go on
  const victim = spot.district;
  g2.districts[victim].update = () => { throw new Error('a district that throws in update'); };
  log.length = 0;
  const saidLater = await hearing(async () => {
    g2.update(0.05);
    g2.update(0.05);
  });
  stand(spot.x, spot.z);
  want(saidLater.length === 1 && !(victim in g2.districts) && g2.nearest()?.spot !== spot && log.filter((l) => l === 'extra.update').length === 2, `a district that throws in update: said ${saidLater.length} times, still offered: ${g2.nearest()?.spot === spot}`);
} else {
  // (a city with no spots yet: the dispatch is proved on the fixture — run this file without --real)
  log.length = 0;
  g2.update(0.05);
  g2.abortAll('fell');
  want(log.includes('extra.update') && log.includes('extra.abort:fell'), 'update / abortAll did not reach the district');
}
player.pos.x = 0;
player.pos.z = 0;

// ----- timers, the pinned clock, the limiter -----
{
  const g = initMartia({ ...game, addCommands: null }, { table: [{ id: 'one', site: null, create: spy('one'), commands: [] }] });
  const c = g.ctx;
  let fired = 0;
  c.later(0.2, () => fired++);
  const cancel = c.later(0.1, () => (fired += 10));
  cancel();
  let faded = null;
  c.fade(0.3).then((v) => (faded = v));
  for (let i = 0; i < 3; i++) g.update(0.05);
  await null;
  want(fired === 0 && faded === null, 'a timer fired before its time');
  for (let i = 0; i < 4; i++) g.update(0.05);
  await null;
  want(fired === 1 && faded === true, `later() fired ${fired} times (1; the cancelled one never), fade() resolved ${faded} (true)`);
  let dropped = 0;
  let cut = null;
  c.later(0.1, () => dropped++);
  c.fade(0.1).then((v) => (cut = v));
  c.ride.hold(true);
  want(g.holdsKeys() === true, 'ride.hold(true) does not raise holdsKeys()');
  g.abortAll('travel');
  for (let i = 0; i < 4; i++) g.update(0.05);
  await null;
  want(dropped === 0 && cut === false && g.holdsKeys() === false, 'abortAll() did not drop the timers (a fade → false) and let the keys go');
  // the clock: the game's until it is pinned, then that moment exactly
  const pin = new Date(2026, 11, 7, 10, 15, 0);
  g.setClock(pin);
  want(c.clock().getTime() === pin.getTime() && c.clock() !== pin, 'setClock(date) does not pin ctx.clock()');
  g.update(1);
  want(c.clock().getTime() === pin.getTime(), 'a pinned clock runs on');
  g.setClock(null);
  want(c.clock().getTime() === now.getTime(), 'setClock(null) does not give the game’s clock back');
  // …and state().pinned says what clock() does: a date that reads as no time pins nothing, the first instant pins
  g.setClock('no date at all');
  want(g.state().pinned === false && c.clock().getTime() === now.getTime(), 'a date that reads as no time is told as pinned, or stops the clock');
  g.setClock(new Date(0));
  want(g.state().pinned === true && c.clock().getTime() === 0, 'a clock pinned at the first instant of all runs on, or is not told as pinned');
  g.setClock(null);
  want(g.state().pinned === false, 'setClock(null) leaves the clock told as pinned');
  // ctx.state's "today" is the day of ctx.clock(): of a day's tries one is used, and more are left again once the
  // pinned clock stands in the next day. (THE GLUE'S HALF ONLY — that it binds the save's day to its own clock.
  // What dayCount, the purse and a section ARE is GEAR's to prove: scripts/bench/gear.node.mjs, where the two
  // checks that stood here went, 2026-12-07.)
  {
    g.setClock(new Date(2026, 11, 8, 9, 0, 0));
    const took = c.state.dayCount('one', 'try', 2).take();
    const thatDay = c.state.dayCount('one', 'try', 2).left;
    g.setClock(new Date(2026, 11, 9, 9, 0, 0));
    const nextDay = c.state.dayCount('one', 'try', 2).left;
    want(took === true && thatDay < nextDay, `ctx.state does not keep the day’s tries by the day of ctx.clock(): ${thatDay} left that day, ${nextDay} the next`);
    g.setClock(null);
  }
  // the one limiter of call-outs: one in six seconds, never in a talk
  want(c.hail('guard', 'Welcome to Martia.', { x: 0, z: 0 }) === true && c.hail('guard', 'Again.', { x: 0, z: 0 }) === false, 'hail() let two through at once');
  for (let i = 0; i < 119; i++) g.update(0.05);
  want(c.hail('guard', 'Again.', { x: 0, z: 0 }) === false, 'hail() let a second through inside six seconds');
  for (let i = 0; i < 2; i++) g.update(0.05);
  talkOpen = true;
  want(c.hail('guard', 'In a talk.', { x: 0, z: 0 }) === false, 'hail() spoke over a talk');
  talkOpen = false;
  want(c.hail('guard', 'Now.', { x: 0, z: 0 }) === true, 'hail() did not let one through after six seconds');
  // quiet: never
  const q = initMartia({ ...game, addCommands: null, quiet: true }, { table: [] });
  want(q.ctx.quiet === true && q.ctx.hail('guard', 'Quiet.', { x: 0, z: 0 }) === false, 'a quiet city hails');
  // sitDown answers whether he sat, and seated() says the same; standUp() ends it. (Today nobody can be sat —
  // the body's part is CORE's — and the answer is false. The CONTRACT is checked here, not the stub: this passes
  // unchanged once CORE has written the sitting, which CORE's own bench proves.)
  const seat = city.spots.find((s) => s.seat)?.seat ?? { x: 0, z: 0, facing: 0, stand: { x: 0, z: 0 } };
  const didSit = c.sitDown(seat);
  want(typeof didSit === 'boolean' && (didSit ? c.seated() === seat : c.seated() === null), `ctx.sitDown answered ${didSit} and ctx.seated() does not say the same`);
  c.standUp();
  want(c.seated() === null, 'ctx.standUp() leaves him seated');
}

// ===== the static front with its switch on =====
{
  const cols = [{ x: 1, z: 1, r: 1 }];
  const sc = new THREE.Scene();
  const g = GATE.buildGate({ scene: sc, colliders: cols, built: true });
  const rects = LAND.wallRectsMap();
  want(cols.length === 1 + rects.length + 2 && cols[0].r === 1, `with the switch on the wall’s ring is ${cols.length - 1} colliders, not ${rects.length} and the two gates’ bars`);
  const at = (mx, mz) => {
    const w = toWorld(mx, mz);
    return solidAt(cols, w.x, w.z);
  };
  const C = LAND.CITY;
  want(at(C.x0, -150) && at(C.x1, -150) && at(-70, C.z0) && at(70, C.z1) && at(C.x0, C.z0) && at(C.x1, C.z1), 'the wall’s ring is not solid along the CITY rect');
  want(at(LAND.GATES.south.x, LAND.GATES.south.z) && at(LAND.GATES.north.x, LAND.GATES.north.z), 'the gates are not barred before the city is built');
  want(!at(0, -100) && !at(0, -20) && !at(0, -28), 'the wall’s ring is solid where it does not stand');
  // far off: no load; within LOAD_WITHIN: the city is fetched, built, and the gates open
  const far = toWorld(0, GATE.LOAD_WITHIN + 10);
  g.update(0.05, { x: far.x, y: 0, z: far.z }, null);
  await new Promise((r) => setTimeout(r, 10));
  want(g.handle === null, 'the city was begun from beyond LOAD_WITHIN');
  const close = toWorld(0, GATE.LOAD_WITHIN - 40);
  g.update(0.05, { x: close.x, y: 0, z: close.z }, null);
  const h = await g.ready;
  want(g.handle === h && !!sc.getObjectByName('martia-map'), 'coming within LOAD_WITHIN did not build the city');
  want(!at(LAND.GATES.south.x, LAND.GATES.south.z) && !at(LAND.GATES.north.x, LAND.GATES.north.z) && at(C.x0, -150), 'the gates are still barred once the city stands, or the wall went with the bars');
  want(cols.length === 1 + rects.length + h.colliders.length, 'the city’s colliders did not join the list after the wall’s');
  g.update(0.05, { x: close.x, y: 0, z: close.z }, null); // (the city is stepped through the gate from here on)
  // the wall as the land gives it: six rects that leave the two gates' openings and nothing else
  const open = (mx, mz) => !rects.some((r) => Math.abs(mx - r.x) < r.halfX && Math.abs(mz - r.z) < r.halfZ);
  want(rects.length === 6 && open(0, C.z1) && open(3.4, C.z1) && !open(3.6, C.z1) && open(0, C.z0) && !open(-3.6, C.z0) && !open(C.x0, C.z0) && !open(C.x1, C.z1), 'wallRectsMap() is not the ring with the two 7-wide openings');
  want(LAND.cityGapMap(0, C.z1) === 0 && LAND.cityGapMap(0, -25) === -1 && LAND.cityGapMap(0, -20) === 4 && LAND.cityGapMap(C.x1 + 3, C.z1 + 4) === 5 && LAND.cityGapMap(0, -167) === -140, 'cityGapMap is not the signed distance to the CITY rect');
}

// ===== the test world's hook =====
{
  const C = await import('../../src/proving/commands.js');
  const n0 = C.COMMANDS.length;
  // a whole row: name, group, usage, about, run (the three in the middle are what `help` prints)
  const row = (more) => ({ name: 'bench-martia', group: 'Martia', usage: 'bench-martia', about: 'a bench row', run: () => 'ok', ...more });
  let got = null;
  const added = C.addCommands([row({ also: ['bench-also'], run: (a, g, tools) => ((got = tools), 'ok') })]);
  const made = C.COMMANDS.at(-1);
  want(added === 1 && C.COMMANDS.length === n0 + 1 && made.name === 'bench-martia' && made.run([], {}) === 'ok' && got?.fail === C.fail, 'addCommands does not add a row whose run is handed { fail }');
  // each of these is a whole row but for ONE fault: refused (0 added, nothing in COMMANDS), and said once
  const taken = C.COMMANDS.find((c) => c.also?.length);
  const REFUSED = [
    ['a name that is taken (a row added before)', row()],
    ['a name that is one of the game’s own commands', row({ name: 'coins' })],
    ['a name that is another command’s second word', row({ name: taken.also[0] })],
    ['a second word that is a command’s name', row({ name: 'bench-two', also: ['coins'] })],
    ['a second word that is a row’s added before', row({ name: 'bench-two', also: ['bench-also'] })],
    ['no name', row({ name: undefined })],
    ['a name that is no string', row({ name: 7 })],
    ['no run', row({ name: 'bench-two', run: undefined })],
    // the console's own words (src/proving/console.js RESERVED): it answers them itself and never looks them up
    ['the console’s own word help', row({ name: 'help' })],
    ['the console’s own word make', row({ name: 'make' })],
    ['the console’s own word forget', row({ name: 'forget' })],
    ['the console’s own word as a second word', row({ name: 'bench-two', also: ['help'] })],
    ['the console’s own word among the second words', row({ name: 'bench-two', also: ['bench-three', 'forget'] })],
    // `help` lists a command by its group, usage and about
    ['no group', row({ name: 'bench-two', group: undefined })],
    ['no usage', row({ name: 'bench-two', usage: undefined })],
    ['no about', row({ name: 'bench-two', about: undefined })],
    ['a group that is no string', row({ name: 'bench-two', group: 7 })],
    ['an empty usage', row({ name: 'bench-two', usage: '' })],
    ['an about of spaces', row({ name: 'bench-two', about: '   ' })],
    // …and what the console could never be typed, or would read wrongly
    ['a name of two words', row({ name: 'bench two' })],
    ['a name with a capital', row({ name: 'Bench-two' })],
    // (letters only, so that this row is refused for being no LIST and for nothing else: taken letter by letter,
    // 'q', 'x' and 'z' would each be a word that could be typed)
    ['second words that are no list', row({ name: 'bench-two', also: 'qxz' })],
    ['nothing at all', null],
  ];
  for (const [what, r] of REFUSED) {
    const before = C.COMMANDS.length; // (measured from where the case began: a fault names only its own row)
    let n = null;
    const said = await hearing(async () => (n = C.addCommands([r])));
    want(n === 0 && C.COMMANDS.length === before && said.length === 1, `addCommands does not refuse, and say once, a row with ${what}: ${n} added, said ${said.length} times`);
    C.COMMANDS.length = before;
  }
  // refused row by row: the sound rows either side of a bad one are still added
  let n = null;
  const saidOfThree = await hearing(async () => (n = C.addCommands([row({ name: 'bench-two' }), row({ name: 'help' }), row({ name: 'bench-three', also: ['bench-four'] })])));
  want(n === 2 && saidOfThree.length === 1 && C.COMMANDS.length === n0 + 3 && C.COMMANDS.at(-2).name === 'bench-two' && C.COMMANDS.at(-1).name === 'bench-three', `of two sound rows and one bad one addCommands added ${n} and said ${saidOfThree.length}`);
  const afterThree = C.COMMANDS.length;
  want(C.addCommands() === 0 && C.addCommands([]) === 0 && C.COMMANDS.length === afterThree, 'addCommands of nothing adds something');
  C.COMMANDS.length = n0; // (the bench's own rows taken out again)
}

// ===== the build (asked for with --dist <dir>) =====
let built = '';
if (DIST) {
  const html = readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const entry = html.match(/<script[^>]+src="([^"]+)"/)?.[1];
  const dir = path.join(DIST, 'assets');
  const files = readdirSync(dir).filter((f) => f.endsWith('.js'));
  const read = (f) => readFileSync(path.join(dir, f), 'utf8');
  const main = entry ? read(path.basename(entry)) : '';
  // words only the lazy city holds, and words only its static front does
  const LAZY = ['martia-map', 'martia-live', 'fixture-room', 'fixture-ring', 'could not be made and is left out'];
  const FRONT = ['Martia could not be built.', 'what happens in it could not be begun'];
  want(!!main, 'the build has no entry script');
  for (const w of LAZY) want(!main.includes(w), `the first load’s script holds “${w}” (the lazy city)`);
  // the first load is the entry script AND every chunk it imports statically, followed to the end (`from"./x.js"`,
  // `import"./x.js"`; never `import("./x.js")`, which is the lazy road) — none of them may hold the lazy city
  // (CITY-assemble, 2026-12-14: R12's "follow the static import graph", made true; before, the entry alone was read)
  const staticOf = (code) => [...code.matchAll(/(?:\bfrom\s*|\bimport\s*)["']\.\/([^"'()]+?\.js)["']/g)].map((m) => m[1]);
  const first = new Set();
  const queue = entry ? [path.basename(entry)] : [];
  while (queue.length) {
    const f = queue.shift();
    if (first.has(f) || !files.includes(f)) continue;
    first.add(f);
    queue.push(...staticOf(read(f)));
  }
  for (const f of first) for (const w of LAZY) want(!read(f).includes(w), `the first load’s chunk ${f} (imported statically) holds “${w}” (the lazy city)`);
  for (const w of FRONT) want(main.includes(w), `the first load’s script lacks “${w}” (the static front)`);
  const holders = files.filter((f) => LAZY.some((w) => read(f).includes(w)));
  want(holders.length === 1 && LAZY.every((w) => read(holders[0]).includes(w)), `the lazy city is in ${holders.length} chunks (${holders}), not one`);
  want(holders.length !== 1 || !html.includes(holders[0]), 'the page itself asks for the city’s chunk (a preload?)');
  want(holders.length !== 1 || main.includes(`import("./${holders[0]}")`), 'the first load’s script never asks for the city’s chunk (gate.js’s import, door.js’s)');
  want(holders.length !== 1 || !first.has(holders[0]), 'the city’s chunk is imported statically by the first load');
  const gz = (f) => gzipSync(readFileSync(path.join(dir, f))).length / 1024;
  built = `; the build: the first load (${path.basename(entry)} ${(main.length / 1024).toFixed(0)} KB, ${gz(path.basename(entry)).toFixed(1)} KB gz; ${first.size} chunks imported statically, ${[...first].reduce((a, f) => a + gz(f), 0).toFixed(1)} KB gz in all) holds none of the city; one chunk (${holders[0]}, ${holders[0] ? `${(read(holders[0]).length / 1024).toFixed(1)} KB, ${gz(holders[0]).toFixed(1)} KB gz` : '?'}) holds all of it`;
}

if (faults.length) {
  console.error(`MARTIA'S CONTRACT: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'} (${checks} checks)\n  · ${faults.join('\n  · ')}`);
  process.exit(1);
}
console.log(`all good: ${checks} checks — ${FIX ? 'the fixture' : 'the real city'}: ${city.colliders.length} colliders after the ${kept} that stood, ${city.spots.length} spots, ${Object.keys(city.marks).length} marks, ${(city.rooms ?? []).length} rooms, ${Object.keys(city.sites).length} site${Object.keys(city.sites).length === 1 ? '' : 's'}; the glue: ctx ${CTX.length} members, ${DISTRICTS.length} districts${built}`);
process.exit(0);
