// The masters' places bench (a dev tool, not part of the game): one master's place as it stands in the
// village's one world — the whole world built (the village's folk kept indoors), the masters' insides and
// the one room light made as main.js makes them, the place's own builder called as the glue will call it
// (DESIGN §6) — and one view of it rendered.
//   place.html?id=house&view=front
//     id      yard · house · hall · workshop · grove: the module src/scene/masters/<id>.js and its build<Id>
//             export (or its default) — or test: the small dark stone room built at the bottom of THIS
//             file, a pattern for the place builders to copy
//     view    path (from the path's mouth, LAYOUT.masters) · front (out before its way in) · door (close to
//             it) · inside (in its first room: he stands in the middle, so the room light is up) · upstairs
//             (its second room) · post (where the master stands) · bench (where a device is built) · above
//             · plan (from straight above; with marks=1) — or bearing,elev,dist,height: round the place's
//             middle (bearing in degrees from +z toward +x, elevation in degrees, distance, and the height
//             looked at over the ground there)
//   &hour=22    the sky's hour (default 13) — or hour=sun: the day's hour at which the sun stands most squarely
//               before the place's front (a front that faces away from the sun at 13 is in shade at 13)
//   &open=1     every door, gate and stone of the place opened (its spots acted on) before the picture
//   &t=3        seconds of life run before the picture (the doors swing, the glows flicker)
//   &marks=1    its colliders (magenta), spots (cyan), rooms (yellow, at their floors) and the eye's boxes
//               (orange)
//   &at=x,z     (test only) where to build the test room (default: a clear site, searched for)
// window.__bench is the report: errors; the PLACE as built (post, bench, ceremony, targets, spots with their
// ids, rooms with their ids, colliders, the eye's boxes and the floors it added, and how many lights it added:
// any but 0 is an error — DESIGN §6); its triangles; draw calls for the picture and the place's own share
// (the picture drawn with and without it: the shadow pass counted in); how many of its meshes are dressed
// for an inside; the sounds it asked for (nothing is played here).
import * as THREE from 'three';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
// (the test place's own: the kits a place is built with)
import { mesh, bakeDeep, tone, makeRng, hull } from '../../src/scene/meshUtils.js';
import { createSwing, leafSweep } from '../../src/scene/swing.js';
import { insideMaterial, dress } from '../../src/scene/interior.js';
import { glowSprite } from '../../src/scene/sprites.js';

const q = new URLSearchParams(location.search);
const id = q.get('id') || 'test';
const view = q.get('view') || 'front';
const askedHour = q.get('hour') ?? '13';
let hour = askedHour === 'sun' ? 13 : parseFloat(askedHour); // (hour=sun: settled once the front is known)
const W = 1600;
const H = 1000;
const MASTER_OF = { yard: 'warin', house: 'idonea', hall: 'basilia', workshop: 'gervase', grove: 'oswin' };

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const clockAt = (h) => {
  const d = new Date(2026, 5, 1);
  d.setHours(0, 0, h * 3600, 0);
  return d;
};
const clock = () => clockAt(hour);
const report = { id, view, hour, errors: [], notes: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

function countTriangles(root) {
  let tris = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });
  return Math.round(tris);
}
function countLights(scene) {
  let n = 0;
  scene.traverse((o) => o.isLight && n++);
  return n;
}
const round = (v, k = 2) => (typeof v === 'number' ? +v.toFixed(k) : v);

try {
  await placeBench();
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;

async function placeBench() {
  const [{ buildWorld }, terrain, { createInsides }, interior, { createArtFx }, { LAYOUT }, { skyAt }, { CONFIG }] = await Promise.all(
    ['../../src/scene/world.js', '../../src/scene/terrain.js', '../../src/scene/insides.js', '../../src/scene/interior.js', '../../src/combat/artFx.js', '../../src/scene/layout.js', '../../src/scene/daylight.js', '../../src/state/config.js'].map(
      (m) => import(/* @vite-ignore */ m),
    ),
  );
  const { terrainHeight } = terrain;
  const landHeight = terrain.landHeight ?? terrainHeight;
  const surfaceHeight = terrain.surfaceHeight ?? terrainHeight;
  const scene = new THREE.Scene();
  const t0 = performance.now();
  const world = buildWorld(scene, clock, clock, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in', miller: 'out' });
  report.worldMs = Math.round(performance.now() - t0);
  // as main.js makes them, before any place is built: the insides of the one world, and the one room light at nothing
  const insides = createInsides(terrainHeight);
  const roomLight = interior.createRoomLight(scene);
  const fx = createArtFx(scene);
  const sounds = [];
  const sound = writtenDown(sounds);
  const lightsBefore = countLights(scene);
  const had = { colliders: world.colliders.length, rooms: insides.rooms.length, boxes: insides.boxes.length, surfaces: insides.surfaces.length };

  // ---- the place, built as the glue will build it ----
  const args = { scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx, seed: 7 };
  const t1 = performance.now();
  let place;
  if (id === 'test') {
    place = buildTest({ ...args, world, at: q.get('at') });
  } else {
    const name = `build${id[0].toUpperCase()}${id.slice(1)}`;
    const where = `../../src/scene/masters/${id}.js`; // (a name, not a pattern: the dev server's scan must not take it for a glob)
    const mod = await import(/* @vite-ignore */ where);
    const build = mod[name] ?? mod.default;
    if (typeof build !== 'function') throw new Error(`src/scene/masters/${id}.js has no ${name}() (nor a default export)`);
    place = build(args);
  }
  report.buildMs = Math.round(performance.now() - t1);

  // ---- the PLACE as DESIGN §6 has it ----
  const missing = ['id', 'group', 'post', 'bench', 'targets', 'ceremony', 'spots', 'within', 'update'].filter((k) => place?.[k] === undefined);
  if (missing.length) report.errors.push(`the PLACE has no ${missing.join(', ')} (DESIGN §6)`);
  if (place.group && !place.group.parent) report.errors.push('the place’s group is not in the scene (DESIGN §6: its root, already added)');
  const lightsAdded = countLights(scene) - lightsBefore;
  if (lightsAdded) report.errors.push(`the place added ${lightsAdded} light(s): a room is lit by the one shared room light alone (its room's \`light\`; DESIGN §6, §7)`);
  const ownColliders = world.colliders.slice(had.colliders);
  const ownRooms = insides.rooms.slice(had.rooms);
  const ownBoxes = insides.boxes.slice(had.boxes); // (a live list: a shut door's box among them)
  const ownSurfaces = insides.surfaces.slice(had.surfaces);
  const P = (p) => (p ? Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v !== 'function' && typeof v !== 'object').map(([k, v]) => [k, round(v)])) : p);
  report.place = {
    id: place.id,
    post: P(place.post),
    bench: P(place.bench),
    ceremony: P(place.ceremony),
    targets: (place.targets ?? []).map((t) => ({ ...P(t), pivot: !!t.pivot })),
    spots: (place.spots ?? []).map((s) => ({ id: s.id, label: s.label, x: round(s.x), y: round(s.y), z: round(s.z), radius: s.radius, room: typeof s.room === 'object' ? s.room?.id : s.room, act: typeof s.act === 'function' })),
    rooms: ownRooms.map((r) => ({ id: r.id, minX: round(r.minX), maxX: round(r.maxX), minZ: round(r.minZ), maxZ: round(r.maxZ), minY: round(r.minY), maxY: round(r.maxY), ceilY: round(r.ceilY), dist: r.dist, peace: r.peace, light: P(r.light) })),
    colliders: ownColliders.length,
    boxes: ownBoxes.length,
    surfaces: ownSurfaces.map((s) => `${s.kind}${s.kind === 'ramp' ? ` ${s.axis} ${round(s.y0)}→${round(s.y1)}` : ` ${round(s.y)}`}`),
    lightsAdded,
    stone: place.stone ? Object.keys(place.stone) : undefined,
  };
  report.triangles = countTriangles(place.group);
  let dressed = 0;
  let plain = 0;
  place.group.traverse((o) => {
    if (!o.isMesh) return;
    if (o.material?.userData?.inside) dressed++;
    else plain++;
  });
  report.meshes = { dressed, other: plain };

  // ---- where the man stands (the player's figure, for scale: in a room, the room light comes up for him) ----
  const box = new THREE.Box3().setFromObject(place.group);
  const mid = box.getCenter(new THREE.Vector3());
  const size = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
  const floorAt = (x, z, fromY = Infinity) => insides.groundAt(x, z, fromY);
  mid.y = floorAt(mid.x, mid.z);
  const way = (place.spots ?? []).find((s) => /door|gate|stone/.test(s.id));
  const pathOf = LAYOUT.masters?.[MASTER_OF[id]];
  const entry = way ?? (pathOf?.path ? { x: pathOf.path.at(-1)[0], z: pathOf.path.at(-1)[1] } : place.post);
  let ux = entry.x - mid.x;
  let uz = entry.z - mid.z;
  const ul = Math.hypot(ux, uz);
  if (ul < 0.5) {
    ux = Math.sin(place.post.facing ?? 0); // (a place with its way in at its middle: out the way its master faces)
    uz = Math.cos(place.post.facing ?? 0);
  } else {
    ux /= ul;
    uz /= ul;
  }
  const entryY = entry.y ?? floorAt(entry.x, entry.z);

  // ---- the sun on its front: how squarely it falls there (hour=sun: the day's hour it falls most squarely) ----
  const sunAt = (h) => {
    const s = skyAt(clockAt(h), CONFIG.sky.latitude, CONFIG.sky.sunrise, CONFIG.sky.sunset);
    return { alt: s.sunAlt, onFront: (s.sun.x * ux + s.sun.z * uz) / Math.max(1e-6, Math.hypot(s.sun.x, s.sun.z)) };
  };
  let best = null;
  for (let h = CONFIG.sky.sunrise + 1; h <= CONFIG.sky.sunset - 1; h += 0.25) {
    const s = sunAt(h);
    if (s.alt > 15 && (!best || s.onFront > best.onFront)) best = { hour: h, ...s };
  }
  if (askedHour === 'sun' && best) {
    hour = best.hour;
    report.hour = hour;
    world.sky.refresh();
  }
  const sun = sunAt(hour);
  report.sun = { alt: round(sun.alt, 1), onFront: round(sun.onFront), sunniest: best?.hour ?? null };
  if (best && /^(path|front|door|above)$/.test(view) && sun.alt > 0 && sun.onFront < 0.2) report.notes.push(`its front is in shade at ${hour}h (the sun is behind it or along it): hour=sun lights it (${best.hour}h)`);
  const roomFloor = (r) => floorAt((r.minX + r.maxX) / 2, (r.minZ + r.maxZ) / 2, (r.maxY ?? r.ceilY) - 0.01);
  const roomOf = { inside: ownRooms[0], upstairs: ownRooms[1] };
  const man = buildPlayerMesh();
  scene.add(man.group);
  const him = { pos: new THREE.Vector3(), riding: false, haul: null };
  const standAt = (x, z, y, facing) => {
    him.pos.set(x, y, z);
    man.group.position.copy(him.pos);
    man.group.rotation.y = facing;
  };
  if (view in roomOf) {
    const r = roomOf[view];
    if (!r) throw new Error(`no ${view === 'upstairs' ? 'second ' : ''}room to look in: the place added ${ownRooms.length} (insides.addRoom)`);
    const cx = (r.minX + r.maxX) / 2;
    const cz = (r.minZ + r.maxZ) / 2;
    standAt(cx, cz, roomFloor(r), Math.atan2(entry.x - cx, entry.z - cz));
  } else if (view === 'post' || view === 'bench') {
    const p = place[view];
    standAt(p.x, p.z, p.y ?? floorAt(p.x, p.z), p.facing ?? 0);
  } else {
    // out before the way in, a little to one side (the door views look past him, from the other)
    const x = entry.x + ux * 2.2 + uz * 1.3;
    const z = entry.z + uz * 2.2 - ux * 1.3;
    standAt(x, z, floorAt(x, z, entryY + 0.5), Math.atan2(entry.x - x, entry.z - z));
  }

  // ---- doors, gates, the stone: opened if asked ----
  if (q.get('open') === '1') {
    for (const s of place.spots ?? []) if (/door|gate/.test(s.id) && typeof s.act === 'function') s.act(him);
    place.stone?.open?.();
  }

  if (q.get('marks') === '1') drawMarks(scene, { colliders: ownColliders, spots: place.spots ?? [], rooms: ownRooms, boxes: ownBoxes, floorAt, roomFloor });

  // ---- the view ----
  const V = (x, z, up, y) => new THREE.Vector3(x, (y ?? floorAt(x, z)) + up, z);
  const views = {
    path: () => (pathOf?.mouth ? [V(pathOf.mouth.x, pathOf.mouth.z, 2.0), V(mid.x, mid.z, 2.5)] : [V(entry.x + ux * 24, entry.z + uz * 24, 2.2), V(entry.x, entry.z, 1.6, entryY)]),
    front: () => {
      const d = size * 0.6 + 6;
      return [V(entry.x + ux * d - uz * 2, entry.z + uz * d + ux * 2, 3.0), V(entry.x, entry.z, 1.4, entryY)];
    },
    door: () => [V(entry.x + ux * 4.4 - uz * 1.1, entry.z + uz * 4.4 + ux * 1.1, 1.8), V(entry.x, entry.z, 1.2, entryY)],
    post: () => {
      const p = place.post;
      const f = p.facing ?? 0;
      return [V(p.x + Math.sin(f) * 3.4 + Math.cos(f) * 0.9, p.z + Math.cos(f) * 3.4 - Math.sin(f) * 0.9, 1.7, p.y), V(p.x, p.z, 1.1, p.y)];
    },
    bench: () => {
      const b = place.bench;
      const f = b.facing ?? 0;
      return [V(b.x - Math.sin(f) * 2.4 + Math.cos(f) * 1.3, b.z - Math.cos(f) * 2.4 - Math.sin(f) * 1.3, 2.0, b.y), V(b.x + Math.sin(f) * 0.8, b.z + Math.cos(f) * 0.8, 0.9, b.y)];
    },
    above: () => [new THREE.Vector3(mid.x + Math.sin(0.6) * size * 1.1, mid.y + size * 1.05, mid.z + Math.cos(0.6) * size * 1.1), V(mid.x, mid.z, 0, mid.y)],
    plan: () => [V(mid.x, mid.z, size * 1.9 + 10, mid.y), V(mid.x, mid.z, 0, mid.y)],
  };
  const roomView = (r) => {
    // from the room's corner farthest from the way in, as high as the eye may go there (its ceilY)
    const y = roomFloor(r);
    const corners = [[r.minX + 0.45, r.minZ + 0.45], [r.maxX - 0.45, r.minZ + 0.45], [r.minX + 0.45, r.maxZ - 0.45], [r.maxX - 0.45, r.maxZ - 0.45]];
    corners.sort((a, b) => Math.hypot(b[0] - entry.x, b[1] - entry.z) - Math.hypot(a[0] - entry.x, a[1] - entry.z));
    const [ex, ez] = corners[0];
    return [new THREE.Vector3(ex, r.ceilY - 0.1, ez), new THREE.Vector3((r.minX + r.maxX) / 2, y + 0.8, (r.minZ + r.maxZ) / 2)];
  };
  let eye;
  let look;
  const custom = /^(-?[\d.]+),(-?[\d.]+),([\d.]+),(-?[\d.]+)$/.exec(view);
  if (custom) {
    const [b, e, dist, height] = custom.slice(1).map(Number);
    const a = (b * Math.PI) / 180;
    const el = (e * Math.PI) / 180;
    look = V(mid.x, mid.z, height, mid.y);
    eye = look.clone().add(new THREE.Vector3(Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)).multiplyScalar(dist));
  } else if (view in roomOf) {
    [eye, look] = roomView(roomOf[view]);
  } else if (views[view]) {
    [eye, look] = views[view]();
    // the master's post or the bench in a room: the eye kept within its walls and under its ceiling, as the game keeps it
    const p = place[view];
    const r = (view === 'post' || view === 'bench') && insides.roomAt(p.x, (p.y ?? floorAt(p.x, p.z)) + 0.5, p.z);
    if (r) {
      eye.x = Math.min(Math.max(eye.x, r.minX + 0.3), r.maxX - 0.3);
      eye.z = Math.min(Math.max(eye.z, r.minZ + 0.3), r.maxZ - 0.3);
      eye.y = Math.min(eye.y, r.ceilY - 0.1);
    }
  } else {
    throw new Error(`no view "${view}" — try ${[...Object.keys(views), 'inside', 'upstairs'].join(', ')}, or bearing,elev,dist,height`);
  }
  const camera = new THREE.PerspectiveCamera(view in roomOf ? 66 : 50, W / H, 0.1, 1000);
  camera.position.copy(eye);
  if (view === 'plan') camera.up.set(0, 0, -1);
  camera.lookAt(look);
  camera.updateProjectionMatrix();

  // ---- a few seconds of life: the place stepped as the glue steps it, the room light as main.js's step() ----
  const focus = view in roomOf ? him.pos : mid; // (where the sun's shadow box is centred)
  const t = parseFloat(q.get('t') ?? '3');
  for (let s = 0; s < t; s += 0.05) {
    place.update(0.05, him);
    fx.update(0.05, him);
    roomLight.set(insides.roomAt(him.pos.x, him.pos.y, him.pos.z));
    roomLight.update(0.05);
    world.sky.update(0.05, focus, camera);
  }
  place.update(0.001, him);
  world.sky.update(0.001, focus, camera);
  report.roomLight = { room: roomLight.room()?.id ?? null, intensity: round(roomLight.light.intensity) };
  report.him = { x: round(him.pos.x), y: round(him.pos.y), z: round(him.pos.z), room: insides.roomAt(him.pos.x, him.pos.y, him.pos.z)?.id ?? null };

  // ---- the picture: once without the place (what is not its own), then with it ----
  renderer.info.autoReset = true;
  place.group.visible = false;
  renderer.render(scene, camera);
  const without = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
  place.group.visible = true;
  renderer.render(scene, camera);
  report.calls = renderer.info.render.calls;
  report.placeCalls = report.calls - without.calls;
  report.drawnTriangles = renderer.info.render.triangles;
  report.placeDrawnTriangles = report.drawnTriangles - without.triangles;
  report.programs = renderer.info.programs.length;
  report.sounds = sounds;
  // DESIGN §6's budget (by day, the shell and the furnishing): ≤ 25k triangles, ≤ 14 draw calls in view
  if (report.triangles > 25000) report.notes.push(`over the budget: ${report.triangles} triangles in the place (25k)`);
  if (report.placeCalls > 14) report.notes.push(`over the budget: ${report.placeCalls} draw calls of the place's in this picture, the shadow pass counted in (14)`);
  const rooms = ownRooms.map((r) => r.id).join(',') || 'none';
  tag(`${id} · ${view} · ${hour}h — ${report.calls} calls (the place's ${report.placeCalls}) · its ${report.triangles} tris · ${ownColliders.length} colliders · rooms ${rooms} · room light ${report.roomLight.room ?? 'out'} ${report.roomLight.intensity} · lights added ${lightsAdded}${report.notes.length ? '\n' + report.notes.join('\n') : ''}`);
}

// The place's `sound`, as the glue may hand it — sfx itself (sound.creak(vol)) or one function
// (sound('creak', vol)): either way, here, each is only written down.
function writtenDown(list) {
  const note = (name, args) => list.push(`${String(name)}(${args.map((a) => round(a)).join(', ')})`);
  return new Proxy(function sound() {}, {
    apply: (_, __, [name, ...rest]) => note(name, rest),
    get: (_, name) => (typeof name === 'string' ? (...a) => note(name, a) : undefined),
  });
}

// The marks are drawn over everything (no depth test), in three's LATE list (transparent, at full opacity: the
// same colors): the sky's dome is painted after every opaque thing, where nothing else stands (sky.js), and a mark
// drawn with the opaque things, writing no depth, was painted over wherever it crossed bare sky (RULINGS R47). Their
// renderOrder puts them right after the sky (−10, −9) and before every other transparent thing, the colliders, then
// the spots, then the rooms, then the eye's boxes (depth-tested) — the order they were drawn in among the opaque
// things, so the picture is the same (three sorts a late list by renderOrder first, then by depth, which would
// otherwise mix the kinds).
function drawMarks(scene, { colliders, spots, rooms, boxes, floorAt, roomFloor }) {
  const lift = 0.06;
  const ORDER = { 0xff3df0: -8, 0x3dffe1: -7, 0xffe23d: -6 }; // colliders, spots, rooms
  const loop = (pts, color, y) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new THREE.Vector3(x, (y ?? floorAt(x, z)) + lift, z)));
    const line = new THREE.LineLoop(g, new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true }));
    line.renderOrder = ORDER[color] ?? -6;
    scene.add(line);
  };
  const circle = (x, z, r, color, y) => loop(Array.from({ length: 28 }, (_, i) => [x + Math.cos((i / 28) * 6.283) * r, z + Math.sin((i / 28) * 6.283) * r]), color, y);
  for (const k of colliders) {
    const y = k.y0 !== undefined ? k.y0 + 1 : undefined; // (a storey's own: drawn at its floor)
    if (k.r !== undefined) circle(k.x, k.z, k.r, 0xff3df0, y);
    else if (k.cos !== undefined) loop([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [k.x + a * k.halfX * k.cos + b * k.halfZ * k.sin, k.z - a * k.halfX * k.sin + b * k.halfZ * k.cos]), 0xff3df0, y);
    else loop([[k.minX, k.minZ], [k.maxX, k.minZ], [k.maxX, k.maxZ], [k.minX, k.maxZ]], 0xff3df0, y);
  }
  for (const s of spots) circle(s.x, s.z, s.radius ?? 1, 0x3dffe1, s.y);
  for (const r of rooms) loop([[r.minX, r.minZ], [r.maxX, r.minZ], [r.maxX, r.maxZ], [r.minX, r.maxZ]], 0xffe23d, roomFloor(r));
  for (const b of boxes) {
    const helper = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(b.minX, b.minY, b.minZ), new THREE.Vector3(b.maxX, b.maxY, b.maxZ)), 0xff9a2a);
    helper.material.transparent = true; // (depth-tested as before, drawn after the marks as before: over them)
    helper.renderOrder = -5;
    scene.add(helper);
  }
}

// ======================================================================================================
// THE TEST PLACE — a pattern for the place builders: a small room of dark stone with a heavy door, built
// as DESIGN §6 asks of a place and using the plumbing as it is meant to be used (DESIGN §7):
//   - square to the map; its floor (and the doorway's) a slab of insides at the highest land under it +
//     0.3, steps up to the door a ramp (floors.js: a man walks on them, the eye stands on them)
//   - its walls colliders PUSHED after the world's (the walls have the last word), plain: one storey
//   - the eye's guard boxes over every wall, the lintel, the roof and the plinth (the eye never passes
//     into it, or out through it); the shut door's own box comes and goes with it (swing.js)
//   - a ROOM for the eye (insides.addRoom), with the one room light's place in it (`light`)
//   - what is seen from WITHIN (the floor, the ceiling, linings on the walls' inner faces, the
//     furnishing, the door's leaf) dressed in insideMaterial(0.35); the shell outside in the plain baked
//     material — or the house is dark from the lane too
//   - the door a pivot Group OUTSIDE every bakeDeep root, its leaf baked onto itself, swung by
//     createSwing: refused shut on a man, a rider's bar, its sounds as loud as it is near
//   - a glow (the brazier's coals) an unlit mesh and a glowSprite halo: no light added
//   - spots with ids prefixed by the place ('test-door', 'test-shelf'), a `y` (their floor), a `room`
//     where a thing must not be offered through a wall; act() on E
//   - the furnishing hidden beyond 45 of him, the shell beyond 170
// ======================================================================================================
function buildTest({ scene, colliders, insides, terrainHeight, sound, world, at, seed = 7 }) {
  const rng = makeRng(seed);
  const HX = 3.6; // half its outside, across
  const HZ = 3.2; // ...and deep
  const T = 0.7; // its walls
  const site = at ? Object.fromEntries(['x', 'z'].map((k, i) => [k, Number(at.split(',')[i])])) : clearSite(world, terrainHeight, HX, HZ);
  const X = site.x;
  const Z = site.z;

  // ---- heights: on a plinth over the highest land under it ----
  let high = -Infinity;
  let low = Infinity;
  for (let x = X - HX - 0.6; x <= X + HX + 0.6; x += 0.3) {
    for (let z = Z - HZ - 0.6; z <= Z + HZ + 0.6; z += 0.3) {
      high = Math.max(high, terrainHeight(x, z));
      low = Math.min(low, terrainHeight(x, z));
    }
  }
  const floor0 = Math.round((high + 0.3) * 100) / 100;
  const ceiling = floor0 + 3.0; // the room's ceiling (its beams' underside)
  const wallTop = floor0 + 3.4;
  const inX0 = X - HX + T;
  const inX1 = X + HX - T;
  const inZ0 = Z - HZ + T;
  const inZ1 = Z + HZ - T;
  const door = { x0: X - 0.65, x1: X + 0.65, z0: inZ1, z1: Z + HZ, h: 2.2 }; // in the front (+z) wall
  const foot = terrainHeight(X, Z + HZ + 2.2);
  const rise = floor0 - foot;
  const run = Math.max(1.2, rise / 0.38); // the steps' depth: a gentle stair, never a wall to walk into
  const playOf = (name, vol) => (typeof sound === 'function' ? sound(name, vol) : sound?.[name]?.(vol));

  const group = new THREE.Group();
  group.name = 'test-place';
  scene.add(group);

  // ---- the floors a man walks on ----
  insides.slab({ minX: X - HX, maxX: X + HX, minZ: Z - HZ, maxZ: Z + HZ, y: floor0 });
  insides.ramp({ minX: X - 1.0, maxX: X + 1.0, minZ: Z + HZ, maxZ: Z + HZ + run, axis: 'z', y0: floor0, y1: Math.min(foot, floor0) - 0.05 });

  // ---- the shell, seen from outside: the plain baked material ----
  const STONE = 0x6c6871; // (dark stone by its fill within; outside, stone in the sun)
  const shell = new THREE.Group();
  const block = (w, h, d, x, y, z, color = STONE, extra = {}) => shell.add(mesh(new THREE.BoxGeometry(w, h, d), color, { x, y, z, ...extra }));
  block(HX * 2 + 0.12, floor0 - low + 0.3, HZ * 2 + 0.12, X, (floor0 - 0.02 + low - 0.3) / 2, Z, 0x5a565e); // the plinth
  const wallH = wallTop - floor0;
  const walls = [
    { minX: X - HX, maxX: X + HX, minZ: Z - HZ, maxZ: inZ0 }, // back
    { minX: X - HX, maxX: inX0, minZ: inZ0, maxZ: inZ1 }, // west side
    { minX: inX1, maxX: X + HX, minZ: inZ0, maxZ: inZ1 }, // east side
    { minX: X - HX, maxX: door.x0, minZ: inZ1, maxZ: Z + HZ }, // front, either side of the door
    { minX: door.x1, maxX: X + HX, minZ: inZ1, maxZ: Z + HZ },
  ];
  for (const w of walls) block(w.maxX - w.minX, wallH, w.maxZ - w.minZ, (w.minX + w.maxX) / 2, floor0 + wallH / 2, (w.minZ + w.maxZ) / 2, tone(STONE, 0.92 + rng() * 0.16));
  block(door.x1 - door.x0, wallTop - floor0 - door.h, T, X, (floor0 + door.h + wallTop) / 2, (door.z0 + door.z1) / 2, tone(STONE, 0.9)); // the lintel's wall
  block(door.x1 - door.x0 + 0.5, 0.26, 0.2, X, floor0 + door.h + 0.13, door.z1 + 0.06, 0x837e88); // the lintel stone
  // a steep roof of dark slates, its ridge along x, and the gable ends under it
  const pitch = 0.72;
  const halfRun = HZ + 0.4;
  const roofRise = halfRun * Math.tan(pitch);
  const slope = halfRun / Math.cos(pitch);
  for (const side of [-1, 1]) {
    block(HX * 2 + 0.7, 0.2, slope, X, wallTop + roofRise / 2, Z + (side * halfRun) / 2, 0x4b4d57, { rx: side * pitch }); // dark slates
  }
  for (const side of [-1, 1]) {
    const x0 = X + side * HX;
    const x1 = X + side * (HX - T);
    const pts = [];
    for (const x of [x0, x1]) pts.push([x, wallTop, Z - HZ], [x, wallTop, Z + HZ], [x, wallTop + roofRise * (HZ / halfRun), Z]);
    shell.add(mesh(hull(pts), tone(STONE, 0.95)));
  }
  // the steps
  const treads = Math.max(2, Math.ceil(rise / 0.2));
  for (let i = 0; i < treads; i++) {
    const zs = Z + HZ + (run * i) / treads;
    const top = floor0 - (rise * (i + 0.5)) / treads;
    block(2.0, top - (low - 0.3), run / treads + 0.02, X, (top + low - 0.3) / 2, zs + run / treads / 2, tone(0x7a7680, 0.94 + rng() * 0.12));
  }
  bakeDeep(shell);
  group.add(shell);

  // ---- what is seen from within: dressed for an inside ----
  const inner = new THREE.Group();
  const piece = (geo, color, x, y, z, extra = {}) => inner.add(mesh(geo, color, { x, y, z, ...extra }));
  const inW = inX1 - inX0;
  const inD = inZ1 - inZ0;
  piece(new THREE.BoxGeometry(inW, 0.1, inD), 0x5b5650, X, floor0 - 0.05, (inZ0 + inZ1) / 2); // the flags
  piece(new THREE.BoxGeometry(inW, 0.16, inD), 0x4a3e33, X, ceiling + 0.08, (inZ0 + inZ1) / 2); // the boards over him
  for (const k of [-0.3, 0.3]) piece(new THREE.BoxGeometry(inW, 0.22, 0.24), 0x3e3229, X, ceiling - 0.11, Z + k * inD); // two beams
  // linings on the walls' inner faces (the walls themselves are the shell's): back, sides, the front round the door
  const lining = (w, h, d, x, y, z) => piece(new THREE.BoxGeometry(w, h, d), tone(0x4f4c53, 0.94 + rng() * 0.12), x, y, z);
  const lh = ceiling - floor0;
  lining(inW, lh, 0.04, X, floor0 + lh / 2, inZ0 + 0.02);
  lining(0.04, lh, inD, inX0 + 0.02, floor0 + lh / 2, (inZ0 + inZ1) / 2);
  lining(0.04, lh, inD, inX1 - 0.02, floor0 + lh / 2, (inZ0 + inZ1) / 2);
  lining(door.x0 - inX0, lh, 0.04, (inX0 + door.x0) / 2, floor0 + lh / 2, inZ1 - 0.02);
  lining(inX1 - door.x1, lh, 0.04, (door.x1 + inX1) / 2, floor0 + lh / 2, inZ1 - 0.02);
  lining(door.x1 - door.x0, lh - door.h, 0.04, X, floor0 + door.h + (lh - door.h) / 2, inZ1 - 0.02);
  // the work table at the back wall (the bench), a stool, a shelf of books, a scorched post (the target)
  const TABLE = { x: X + 1.5, z: inZ0 + 0.55 };
  piece(new THREE.BoxGeometry(1.7, 0.08, 0.8), 0x6b5038, TABLE.x, floor0 + 0.86, TABLE.z);
  for (const dx of [-0.7, 0.7]) piece(new THREE.BoxGeometry(0.1, 0.82, 0.62), 0x553f2c, TABLE.x + dx, floor0 + 0.41, TABLE.z);
  piece(new THREE.CylinderGeometry(0.2, 0.22, 0.5, 6), 0x5d4631, TABLE.x - 0.3, floor0 + 0.25, TABLE.z + 0.95);
  const SHELF = { x: inX0 + 0.25, z: Z - 0.4 };
  piece(new THREE.BoxGeometry(0.4, 1.9, 1.5), 0x4b3a2b, SHELF.x, floor0 + 0.95, SHELF.z);
  for (let i = 0; i < 9; i++) piece(new THREE.BoxGeometry(0.26, 0.28 + rng() * 0.08, 0.09), [0x6e2a22, 0x2c4a3a, 0x5a4a2a, 0x3a3456][i % 4], SHELF.x + 0.06, floor0 + 1.22 + (i % 2) * 0.5, SHELF.z - 0.55 + Math.floor(i / 2) * 0.27);
  const POST = { x: X + 1.9, z: Z + 1.0 };
  piece(new THREE.CylinderGeometry(0.22, 0.27, 1.9, 6), 0x2a2420, POST.x, floor0 + 0.95, POST.z);
  // the brazier's bowl (its coals are a glow, below)
  const BRAZIER = { x: X - 1.8, z: inZ0 + 0.9 };
  piece(new THREE.CylinderGeometry(0.42, 0.28, 0.32, 7), 0x3a3533, BRAZIER.x, floor0 + 0.62, BRAZIER.z);
  piece(new THREE.CylinderGeometry(0.08, 0.12, 0.46, 5), 0x2e2a28, BRAZIER.x, floor0 + 0.23, BRAZIER.z);
  bakeDeep(inner);
  dress(inner, insideMaterial(0.35));
  group.add(inner);

  // ---- the glow: unlit, no light added (the one room light lights the room) ----
  const glow = new THREE.Group();
  const coals = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), new THREE.MeshBasicMaterial({ color: 0xff6a1a }));
  coals.scale.set(1, 0.35, 1);
  coals.position.set(BRAZIER.x, floor0 + 0.8, BRAZIER.z);
  glow.add(coals);
  const halo = glowSprite(0xffa040, 1.7, 0.75);
  halo.position.set(BRAZIER.x, floor0 + 1.0, BRAZIER.z);
  glow.add(halo);
  group.add(glow);

  // ---- the colliders: the furnishing first, the walls last (pushed: the walls have the last word) ----
  const own = [
    { minX: TABLE.x - 0.85, maxX: TABLE.x + 0.85, minZ: TABLE.z - 0.4, maxZ: TABLE.z + 0.4 },
    { minX: SHELF.x - 0.2, maxX: SHELF.x + 0.2, minZ: SHELF.z - 0.75, maxZ: SHELF.z + 0.75 },
    { x: POST.x, z: POST.z, r: 0.27 },
    { x: BRAZIER.x, z: BRAZIER.z, r: 0.42 },
    ...walls,
  ];
  for (const c of own) colliders.push(c);

  // ---- the eye's guard: what it may not pass (boxes square to the map) ----
  insides.addBoxes([
    ...walls.map((w) => ({ ...w, minY: floor0 - 1.2, maxY: wallTop })),
    { minX: door.x0, maxX: door.x1, minY: floor0 + door.h, maxY: wallTop, minZ: door.z0, maxZ: door.z1 }, // over the door
    { minX: X - HX - 0.35, maxX: X + HX + 0.35, minY: ceiling, maxY: wallTop + roofRise, minZ: Z - halfRun, maxZ: Z + halfRun }, // the roof
    { minX: X - HX, maxX: X + HX, minY: floor0 - 3, maxY: floor0, minZ: Z - HZ, maxZ: Z + HZ }, // the plinth
  ]);

  // ---- the room: where the eye is kept, and where the one room light stands while he is in it ----
  const room = insides.addRoom({ id: 'test-room', minX: inX0, maxX: inX1, minZ: inZ0, maxZ: inZ1, ceilY: ceiling - 0.25, dist: 2.6, light: { x: X, y: ceiling - 0.6, z: Z - 0.6, intensity: 10 } });

  // ---- the door: a pivot at the hinge, outside every bakeDeep root; its leaf baked onto itself ----
  const pivot = new THREE.Group();
  pivot.position.set(door.x0 - 0.02, floor0, door.z0 - 0.06);
  const leaf = new THREE.Group();
  // (wider and taller than the doorway: shut, it laps the jambs and the lintel within, and no daylight shows round it)
  const LW = door.x1 - door.x0 + 0.08;
  const LH = door.h + 0.06;
  // five planks edge to edge (no seam to see daylight through), every other one a hair thinner: the seams show as steps
  for (let i = 0; i < 5; i++) leaf.add(mesh(new THREE.BoxGeometry(LW / 5, LH, i % 2 ? 0.06 : 0.07), tone(0x5b4030, 0.9 + rng() * 0.2), { x: (LW / 5) * (i + 0.5), y: LH / 2 + 0.02, z: 0 }));
  for (const y of [0.45, 1.75]) leaf.add(mesh(new THREE.BoxGeometry(LW - 0.1, 0.16, 0.05), 0x4a3324, { x: LW / 2, y, z: -0.06 }));
  leaf.add(mesh(new THREE.TorusGeometry(0.07, 0.015, 4, 8), 0x2a2a2a, { x: LW - 0.2, y: 1.05, z: 0.06 }));
  bakeDeep(leaf);
  dress(leaf, insideMaterial(0.35)); // (it swings in: open, it stands in the dark room; shut, deep in its stone doorway)
  pivot.add(leaf);
  group.add(pivot);
  const swing = createSwing({
    part: pivot,
    move: (k) => (pivot.rotation.y = k * 1.55), // inward: its free edge round toward −z, into the room
    seconds: 1.3,
    shutBox: { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1 }, // (one storey: no heights)
    passAt: 0.5,
    sweep: leafSweep({ doorway: { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1 }, hinge: { x: pivot.position.x, z: pivot.position.z }, width: LW, from: Math.PI / 2, to: Math.PI / 2 + 1.55 }),
    floorY: floor0,
    sightBox: { minX: door.x0, maxX: door.x1, minY: floor0 - 0.2, maxY: floor0 + door.h, minZ: door.z0, maxZ: door.z1 },
    colliders,
    boxes: insides.boxes,
    sounds: {
      start: (dir, vol) => dir === 'open' && playOf('creak', vol),
      end: (dir, vol) => dir === 'close' && playOf('shut', vol),
    },
    riderBar: true,
  });

  // ---- what the glue reads (DESIGN §6) ----
  const spots = [
    {
      id: 'test-door',
      get label() {
        return swing.isOpen() ? 'shut the door' : 'open the door';
      },
      x: X,
      y: floor0,
      z: (door.z0 + door.z1) / 2,
      radius: 1.6,
      raise: 2.5,
      act: (man) => swing.toggle(man), // → true, or 'in-the-way' (nothing is ever shut on him)
    },
    { id: 'test-shelf', label: 'look at the shelf', x: SHELF.x + 0.4, y: floor0, z: SHELF.z, radius: 1.3, raise: 2.0, room: 'test-room', act: () => {} },
  ];
  let t = 0;
  return {
    id: 'test',
    group,
    post: { x: X - 1.3, y: floor0, z: Z - 0.9, facing: 0 },
    bench: { x: TABLE.x, y: floor0, z: TABLE.z + 1.0, facing: Math.PI, radius: 1.2 },
    targets: [{ x: POST.x, y: floor0, z: POST.z, r: 0.27, top: floor0 + 1.9, kind: 'post', pivot: null }],
    ceremony: { x: X, z: Z + HZ + run + 3.5, facing: 0, side: 1 },
    spots,
    room,
    swing,
    within: (x, z, y, pad = 0) => x > X - HX - pad && x < X + HX + pad && z > Z - HZ - pad && z < Z + HZ + run + pad,
    update(dt, player) {
      t += dt;
      swing.update(dt, player);
      halo.material.opacity = 0.62 + 0.12 * Math.sin(t * 7.3) + 0.08 * Math.sin(t * 13.1);
      const p = player?.pos ?? player;
      const far = p ? Math.hypot(p.x - X, p.z - Z) : 0;
      inner.visible = glow.visible = far < 45; // (the furnishing and the glow: near)
      shell.visible = pivot.visible = far < 170; // (the shell: from anywhere it can be seen)
    },
  };
}

// a clear site in the clearing for the test room: off every collider, spot and the strip, level enough
function clearSite(world, terrainHeight, HX, HZ) {
  const R = 76; // (realm.js VILLAGE_R, less a little)
  const pad = 1.2;
  for (let r = 34; r <= 66; r += 2) {
    for (let a = 0; a < Math.PI * 2; a += 0.07) {
      const x = Math.round(Math.cos(a) * r * 10) / 10;
      const z = Math.round(Math.sin(a) * r * 10) / 10;
      const box = { minX: x - HX - pad, maxX: x + HX + pad, minZ: z - HZ - pad, maxZ: z + HZ + 6 + pad };
      if ([[box.minX, box.minZ], [box.maxX, box.minZ], [box.minX, box.maxZ], [box.maxX, box.maxZ]].some(([cx, cz]) => Math.hypot(cx, cz) > R)) continue;
      if (world.colliders.some((c) => touches(c, box))) continue;
      if (world.interactables.some((s) => touches({ x: s.x, z: s.z, r: (s.radius ?? 2) + 1 }, box))) continue;
      let lo = Infinity;
      let hi = -Infinity;
      let strip = false;
      for (let px = box.minX; px <= box.maxX; px += 0.5) {
        for (let pz = box.minZ; pz <= box.maxZ; pz += 0.5) {
          const h = terrainHeight(px, pz);
          lo = Math.min(lo, h);
          hi = Math.max(hi, h);
          if (world.field.riseAt(px, pz) !== 0) strip = true;
        }
      }
      if (strip || hi - lo > 1.0) continue;
      return { x, z };
    }
  }
  throw new Error('no clear site for the test room in the clearing (give one: &at=x,z)');
}
function touches(c, b) {
  if (c.r !== undefined) {
    const nx = Math.min(Math.max(c.x, b.minX), b.maxX);
    const nz = Math.min(Math.max(c.z, b.minZ), b.maxZ);
    return Math.hypot(c.x - nx, c.z - nz) < c.r;
  }
  if (c.cos !== undefined) return touches({ x: c.x, z: c.z, r: Math.hypot(c.halfX, c.halfZ) }, b);
  return c.minX < b.maxX && c.maxX > b.minX && c.minZ < b.maxZ && c.maxZ > b.minZ;
}
