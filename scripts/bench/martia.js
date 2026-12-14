// The Martia bench (a dev tool, not part of the game; it was hollin.* until the town
// became the city of Martia): the Foregate — the horse dealer's yard outside the city's
// south gate — as it stands in the one world (the whole world built, the village's folk
// kept in), the player's figure stood where he arrives for scale, and one view
// of it rendered.
//   martia.html?view=overview   from over the market place, up the yard (also: spawn · stable · paddock ·
//                                dealer · signpost · town · top, the plan from straight above)
//   &hour=21                     the hour the sky keeps (default 13)
//   &t=4                         seconds of life run before the picture (horses, dealer, wind, smoke; default 3)
//   &marks=1                     draw every collider and spot on the ground, and the bound
//   view=horse                   one horse from four sides, a man beside him for scale (&man=0 leaves him out)
//     &saddled=1 &halter=1 &graze=1 &pose=rest|graze|dip &look=0.5 &coat=7a4a2a &mane=2a1a10 &seed=3
//     &views=bearing,elevation,distance,lookY,lookZ;…   the four views (bearing in degrees from his front, toward his left)
// window.__bench is the report: draw calls and triangles for the picture (the shadow pass and the player's
// figure counted in), the place's own triangles (sceneTriangles, and by part), colliders, the spots and any
// outside the bound, the steepest walkable ground, whether the spawn is blocked, and a check of the camera's guard.
//
// THE CITY (CITY-assemble, 2026-12-07): martia.html?view=city-<name> — the whole world built, then the city loaded
// as the game loads it (world.martia.load(): the lazy chunk, the real SITE_TABLE), him stood at the view's place
// and the eye where the game's chase camera rides (6 behind, pitched 0.38: ≈ 5.6 back and 3.6 up; fov 60, far
// 1000, as main.js), the sky and the city stepped `t` seconds (the LOD's first pass is at once), then one view:
//   view=city-south-gate · city-gate-square · city-strip-south · city-strip-middle · city-strip-north-n ·
//        city-strip-north-s · city-clock-square · city-artificers · city-gear-street · city-north-avenue ·
//        city-bar-street · city-racecourse-gate · city-over-wall · city-road-180      (CITY_VIEWS below)
//   &hour=19.3 dusk, &hour=22 night (the panes and lamps lit by the city's own setNight, through gate.js)
//   &furnish=1  let the sites furnish (default: HELD BACK — the weight is measured before the sites are furnished:
//               each SITE_TABLE row's builder is wrapped so its furnish() does nothing; the bench's own doing)
//   &smoke=1    no crowd (city.js quietByAddress, the glue's own rule): the weight is measured before any crowd
// While he is inside the walls the world's HOME (world.home) is hidden as the glue's hide rule hides it
// (src/martia/martia.js hideRule: every handle's show(false) while the city holds him) — the bench does it itself.
// The report: calls and triangles of the view WITH the shadow pass (renderer.info, the whole scene — sky, land,
// the Foregate, his figure — as the game draws it), the same for the city's own groups alone (cityCalls,
// cityTriangles: everything else hidden but the lights), the frame's ms (the median of three renders after a warm
// one, each waited out with a readPixels), and the city's stats (blocks drawn whole and dressed, the LOD's calls).
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { grassTint } from '../../src/scene/terrain.js';
import { hash2 } from '../../src/scene/meshUtils.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { buildHorse, HORSE } from '../../src/scene/horse.js';

const q = new URLSearchParams(location.search);
const view = q.get('view') || 'overview';
const hour = parseFloat(q.get('hour') ?? '13');
const W = 1600;
const H = 1000;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const clock = () => {
  const d = new Date(2026, 5, 1);
  d.setHours(0, 0, hour * 3600, 0);
  return d;
};
const report = { view, hour, errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

// ---------- the city of Martia ----------
// Each view in MAP numbers (x east, z south; the city's own plan): where he stands, and the mark the eye is
// turned to (x, z, height). `eye` (x, z, height above the ground) puts the eye there instead of behind him.
const CITY_VIEWS = {
  'city-south-gate': { him: [0, -19], look: [0, -70, 3] }, // in the Foregate, at the open gate, looking up Gate Square
  'city-gate-square': { him: [4, -34], look: [-10, -44, 3] }, // the eye in the square's open middle, not in its corner by the wall
  'city-strip-south': { him: [0, -52], look: [0, -110, 3] },
  'city-strip-middle': { him: [-3, -100], look: [0, -150, 3] },
  'city-strip-north-n': { him: [0, -146], look: [0, -200, 4] }, // the Strip's north end, looking on into Clock Square
  'city-strip-north-s': { him: [0, -150], look: [0, -90, 3] }, // …and back down the Strip
  'city-clock-square': { him: [-24, -157], look: [0, -179, 4] },
  'city-artificers': { him: [-60, -162], look: [-80, -185, 3] },
  'city-gear-street': { him: [-31, -179], look: [-70, -179, 3] },
  'city-north-avenue': { him: [0, -214], look: [0, -300, 4] },
  'city-bar-street': { him: [40, -200], look: [60, -205, 2] },
  'city-racecourse-gate': { him: [44, -123], look: [56, -123, 2.5] },
  // outside the wall looking over the city: the land round it is flat, so the eye is RAISED (24 over the ground,
  // as from a rise or a camera pulled up) — the worst case of the city in one wedge
  'city-over-wall': { him: [60, 10], eye: [75, 20, 24], look: [0, -170, 0] },
  // from the road 180 off the city's rect (inside the 190 it is drawn within): him on the road, found below
  'city-road-180': { him: 'road-180', look: [0, -167, 6] },
};

// every triangle the scene holds (the sky's dome and stars left out: they are the game's own, not this place's)
function countTriangles(root, skip = () => false) {
  let tris = 0;
  root.traverse((o) => {
    if (!o.isMesh || skip(o)) return;
    const g = o.geometry;
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });
  return Math.round(tris);
}

try {
  if (view === 'horse') await horseBench();
  else if (view.startsWith('city-')) await cityBench();
  else await placeBench();
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;

// ---------- one horse from four sides ----------
async function horseBench() {
  const scene = new THREE.Scene();
  const sky = createSky(scene, clock);
  // a plain faceted green to stand him on
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  const R = 14;
  for (let i = -R; i < R; i++) {
    for (let j = -R; j < R; j++) {
      for (const tri of [[[0, 0], [0, 1], [1, 0]], [[1, 0], [0, 1], [1, 1]]]) {
        grassTint(i * 0.7 + 3, j * 0.7, c).multiplyScalar(0.94 + hash2(i * 31 + tri[0][0], j * 17) * 0.1);
        for (const [a, b] of tri) {
          pos.push((i + a) * 0.7, 0, (j + b) * 0.7);
          col.push(c.r, c.g, c.b);
        }
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  ground.receiveShadow = true;
  scene.add(ground);

  const opts = {
    saddled: q.get('saddled') === '1',
    halter: q.get('halter') === '1',
    graze: q.get('graze') === '1',
    seed: parseInt(q.get('seed') ?? '3', 10),
  };
  if (q.get('coat')) opts.coat = parseInt(q.get('coat'), 16);
  if (q.get('mane')) opts.mane = parseInt(q.get('mane'), 16);
  const horse = buildHorse(opts);
  scene.add(horse.group);
  const pose = q.get('pose');
  if (pose) horse.hold({ graze: pose === 'graze' ? 1 : 0, dip: pose === 'dip' ? 1 : 0, rest: pose === 'rest' ? 1 : 0, look: parseFloat(q.get('look') ?? '0') });
  const t = parseFloat(q.get('t') ?? '0');
  for (let s = 0; s < t; s += 0.05) horse.update(0.05);

  // a man at his near shoulder, for scale
  if (q.get('man') !== '0') {
    const man = buildPlayerMesh();
    man.group.position.set(-1.05, 0, 1.25);
    man.group.rotation.y = Math.PI / 2 + 0.6;
    scene.add(man.group);
  }

  report.horse = HORSE;
  report.horseTriangles = countTriangles(horse.group);
  let meshes = 0;
  horse.group.traverse((o) => o.isMesh && meshes++);
  report.horseMeshes = meshes;

  // bearing (degrees from his front, toward his left side +x), elevation, distance, look height, and how far ahead (z) to look
  const VIEWS = (q.get('views') || '90,5,3.6,0.75,0.1;35,9,3.4,0.8,0.2;200,12,3.6,0.75;-115,20,3.8,0.7,0.2').split(';').map((s) => s.split(',').map(Number));
  const camera = new THREE.PerspectiveCamera(40, W / 2 / (H / 2), 0.1, 1000);
  const focus = new THREE.Vector3(0, 0, 0);
  renderer.setScissorTest(true);
  renderer.info.autoReset = false;
  VIEWS.forEach(([bearing, elev, dist, lookY, lookZ = 0], i) => {
    const a = (bearing * Math.PI) / 180;
    const e = (elev * Math.PI) / 180;
    camera.position.set(Math.sin(a) * Math.cos(e) * dist, lookY + Math.sin(e) * dist, lookZ + Math.cos(a) * Math.cos(e) * dist);
    camera.lookAt(0, lookY, lookZ);
    camera.aspect = W / 2 / (H / 2);
    camera.updateProjectionMatrix();
    sky.update(0.016, focus, camera);
    const vx = (i % 2) * (W / 2);
    const vy = H - (Math.floor(i / 2) + 1) * (H / 2);
    renderer.setViewport(vx, vy, W / 2, H / 2);
    renderer.setScissor(vx, vy, W / 2, H / 2);
    renderer.render(scene, camera);
  });
  report.calls = Math.round(renderer.info.render.calls / VIEWS.length);
  tag(`horse  ${JSON.stringify(opts)}  ${report.horseTriangles} tris  ${meshes} mesh  withers ${HORSE.withers}`);
}

// ---------- the place ----------
async function placeBench() {
  // The Foregate is built into the one world since The East Road: the whole world is built (the village's folk
  // kept indoors) and the place looked at where it lies, at the far end of the east road
  const [{ buildWorld }, { terrainHeight }, { MARTIA }] = await Promise.all(
    ['../../src/scene/world.js', '../../src/scene/terrain.js', '../../src/scene/realm.js'].map((m) => import(/* @vite-ignore */ m)),
  );
  const scene = new THREE.Scene();
  const t0 = performance.now();
  const world = buildWorld(scene, 'clock', clock, clock, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in', miller: 'out' });
  report.buildMs = Math.round(performance.now() - t0); // (the whole world's, not the town's alone)
  const place = world.foregate;
  place.scene = place.root; // what is the town's own (its triangles, its parts)
  place.groundAt = (x, z) => terrainHeight(x, z);
  place.bound = { x: MARTIA.x, z: MARTIA.z, r: MARTIA.r };
  const { spots, colliders, marks, bound } = place;
  const spawn = marks.spawn;

  // the player, where he arrives, for scale (his own triangles are left out of the count: he is not the place's)
  const man = buildPlayerMesh();
  const isPlayer = (o) => {
    for (let p = o; p; p = p.parent) if (p === man.group) return true;
    return false;
  };
  man.group.position.set(spawn.x, place.groundAt(spawn.x, spawn.z), spawn.z);
  man.group.rotation.y = spawn.facing;
  scene.add(man.group);

  // a player stand-in that the dealer can watch (views that want him looking): the spawn, or near the dealer
  const player = new THREE.Vector3(spawn.x, place.groundAt(spawn.x, spawn.z), spawn.z);
  if (view === 'dealer' || view === 'paddock') {
    const d = place.dealer;
    const toward = { x: Math.sin(d.facing), z: Math.cos(d.facing) };
    player.set(d.x + toward.x * 2.4 - toward.z * 0.6, 0, d.z + toward.z * 2.4 + toward.x * 0.6);
    player.y = place.groundAt(player.x, player.z);
    man.group.position.copy(player);
    man.group.rotation.y = Math.atan2(d.x - player.x, d.z - player.z);
  }

  const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 1000);
  // a few seconds of life, so the horses and the dealer are caught mid-idle, not all at their first frame
  const t = parseFloat(q.get('t') ?? '3');
  for (let s = 0; s < t; s += 0.05) {
    place.update(0.05, player);
    world.sky.update(0.05, player, camera);
  }

  report.colliders = colliders.length;
  report.spots = spots.map((s) => ({ id: s.id, x: +s.x.toFixed(2), z: +s.z.toFixed(2), fromCentre: +Math.hypot(s.x - bound.x, s.z - bound.z).toFixed(2) }));
  report.spotsOutside = spots.filter((s) => Math.hypot(s.x - bound.x, s.z - bound.z) > bound.r).map((s) => s.id);
  report.spawn = spawn;
  report.bound = bound;
  report.sceneTriangles = countTriangles(place.root);
  report.horses = place.horses.length;
  // where the triangles are: each named piece of the place, the horses and the dealer
  const parts = {};
  place.scene.traverse((o) => {
    if (!o.isMesh || o.renderOrder <= -9 || o.name === 'clouds') return;
    let key = o.name || o.parent?.name || 'other';
    for (let p = o; p; p = p.parent) if (p.name === 'horse') key = 'horses';
    if (o.parent === place.dealer.group || o.parent?.parent === place.dealer.group) key = 'dealer';
    for (let p = o; p; p = p.parent) if (p === man.group) key = 'player';
    const g = o.geometry;
    parts[key] = (parts[key] ?? 0) + Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
  });
  report.parts = parts;
  // the steepest the walkable ground gets
  let steep = 0;
  for (let x = bound.x - bound.r; x <= bound.x + bound.r; x += 0.5) {
    for (let z = bound.z - bound.r; z <= bound.z + bound.r; z += 0.5) {
      if (Math.hypot(x - bound.x, z - bound.z) > bound.r) continue;
      const s = Math.hypot(place.groundAt(x + 0.25, z) - place.groundAt(x - 0.25, z), place.groundAt(x, z + 0.25) - place.groundAt(x, z - 0.25)) / 0.5;
      steep = Math.max(steep, s);
    }
  }
  report.steepest = +steep.toFixed(3);
  // the camera's guard: a line from the yard to the stable's middle stops at its front; one up into the sky does not
  {
    const from = marks.yard;
    const y = place.groundAt(from.x, from.z) + 1.6;
    const dx = marks.stable.x - from.x;
    const dz = marks.stable.z - from.z;
    const len = Math.hypot(dx, dz);
    report.sight = {
      toStable: +place.sight(from.x, y, from.z, dx / len, 0, dz / len, len).toFixed(2),
      stableAt: +len.toFixed(2),
      upward: +place.sight(from.x, y, from.z, 0, 1, 0, 10).toFixed(2),
    };
  }
  // a collider stood on the spawn would trap him where he arrives
  report.spawnBlocked = colliders.some((k) => blocks(k, spawn.x, spawn.z, 0.4));

  if (q.get('marks')) drawMarks(scene, place);

  // views: eye and target, from the place's own landmarks (world coordinates)
  const at = (p, up = 0) => new THREE.Vector3(p.x, place.groundAt(p.x, p.z) + up, p.z);
  const off = (p, f, d, up) => ({ x: p.x + Math.sin(f) * d, z: p.z + Math.cos(f) * d, up }); // d along facing f
  const views = {
    // from over the market place, looking north up the yard
    overview: () => [at(off(marks.fountain, marks.spawn.facing + Math.PI, 8.5, 0), 8.5), at(marks.yard, 0)],
    spawn: () => [at(off(marks.spawn, marks.spawn.facing + Math.PI, 2.6, 0), 1.9), at(off(marks.spawn, marks.spawn.facing, 12, 0), 1.2)],
    stable: () => [at(off(marks.stable, marks.stable.facing, 7.5, 0), 2.4), at(marks.stable, 1.0)],
    paddock: () => [at(off(marks.paddockGate, marks.paddockGate.facing - 0.75, 3.4, 0), 2.0), at(off(marks.paddock, marks.paddockGate.facing, 1.5, 0), 0.5)],
    dealer: () => [at(off(place.dealer, place.dealer.facing + 0.35, 3.4, 0), 1.45), at(place.dealer, 1.0)],
    signpost: () => [at(off(marks.signpost, marks.signpost.facing + Math.PI - 0.25, 6, 0), 1.9), at(off(marks.signpost, marks.signpost.facing, 14, 0), 1.6)],
    town: () => [at(off(marks.yard, marks.spawn.facing, -2, 0), 3.2), at(marks.fountain, 1.8)],
    top: () => [at(marks.yard, 62), at(marks.yard, 0)],
  };
  if (!views[view]) throw new Error(`no view "${view}" — try ${Object.keys(views).join(', ')}`);
  const [eye, look] = views[view]();
  camera.position.copy(eye);
  if (view === 'top') camera.up.set(Math.sin(marks.spawn.facing), 0, Math.cos(marks.spawn.facing)); // north at the top
  camera.lookAt(look);
  camera.updateProjectionMatrix();
  place.update(0.001, player);
  world.sky.update(0.001, player, camera);
  renderer.info.autoReset = true;
  // once without the player's figure (what the place itself costs), then the picture
  man.group.visible = false;
  renderer.render(scene, camera);
  report.placeCalls = renderer.info.render.calls;
  man.group.visible = true;
  renderer.render(scene, camera);
  report.calls = renderer.info.render.calls;
  report.drawnTriangles = renderer.info.render.triangles;
  tag(`${view}  ${report.calls} calls (${report.placeCalls} without him)  ${report.sceneTriangles} tris in the scene  ${report.colliders} colliders  ${report.horses} horses${report.spotsOutside.length ? '  OUTSIDE: ' + report.spotsOutside.join(',') : ''}`);
}

async function cityBench() {
  const [{ buildWorld }, { terrainHeight }, realm, land, cityModule] = await Promise.all(
    ['../../src/scene/world.js', '../../src/scene/terrain.js', '../../src/scene/realm.js', '../../src/scene/martiaLand.js', '../../src/scene/martia/city.js'].map((m) =>
      import(/* @vite-ignore */ m),
    ),
  );
  const { MARTIA, toWorld, ROAD } = realm;
  const spec = CITY_VIEWS[view];
  if (!spec) throw new Error(`no view "${view}" — try ${Object.keys(CITY_VIEWS).join(', ')}`);
  const COS = Math.cos(MARTIA.turn);
  const SIN = Math.sin(MARTIA.turn);
  const toMap = (x, z) => [(x - MARTIA.x) * COS - (z - MARTIA.z) * SIN, (x - MARTIA.x) * SIN + (z - MARTIA.z) * COS];

  // BEFORE THE SITES ARE FURNISHED: city.js's own SITE_TABLE (the module the lazy chunk loads, the one instance the
  // dev server serves) has each builder wrapped so what it builds answers a furnish() that does nothing
  report.furnishHeld = q.get('furnish') !== '1';
  if (report.furnishHeld) {
    for (const row of cityModule.SITE_TABLE) {
      const build = row.build;
      row.build = (kit, plan) => ({ ...(build(kit, plan) ?? {}), furnish() {} });
    }
  }

  const scene = new THREE.Scene();
  const t0 = performance.now();
  const world = buildWorld(scene, 'clock', clock, clock, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in', miller: 'out' });
  report.worldMs = Math.round(performance.now() - t0);
  const t1 = performance.now();
  const built = await Promise.race([world.martia.load(), new Promise((resolve) => setTimeout(() => resolve('late'), 90000))]);
  if (built === 'late' || !world.martia.handle) throw new Error('the city did not build within 90 s');
  report.cityWallMs = Math.round(performance.now() - t1);
  const city = world.martia.handle;

  // him, and the eye
  let himMap = spec.him;
  if (himMap === 'road-180') {
    // the first point on the road, walking back from the sill, whose gap to the city's rect is 180
    for (let d = ROAD.length; d > 0; d -= 0.5) {
      const p = ROAD.at(d);
      const [mx, mz] = toMap(p.x, p.z);
      if (land.cityGapMap(mx, mz) >= 180) {
        himMap = [mx, mz];
        break;
      }
    }
  }
  const hw = toWorld(himMap[0], himMap[1]);
  const him = new THREE.Vector3(hw.x, terrainHeight(hw.x, hw.z), hw.z);
  const lw = toWorld(spec.look[0], spec.look[1]);
  const look = new THREE.Vector3(lw.x, terrainHeight(lw.x, lw.z) + spec.look[2], lw.z);
  const eye = new THREE.Vector3();
  if (spec.eye) {
    const ew = toWorld(spec.eye[0], spec.eye[1]);
    eye.set(ew.x, terrainHeight(ew.x, ew.z) + spec.eye[2], ew.z);
  } else {
    const dx = look.x - him.x;
    const dz = look.z - him.z;
    const len = Math.hypot(dx, dz) || 1;
    eye.set(him.x - (dx / len) * 5.6, 0, him.z - (dz / len) * 5.6);
    eye.y = Math.max(terrainHeight(eye.x, eye.z), him.y) + 3.6;
  }
  report.him = { map: himMap.map((v) => +v.toFixed(1)), gap: +land.cityGapMap(himMap[0], himMap[1]).toFixed(1) };

  // his figure, for scale (and drawn, as the game draws him)
  const man = buildPlayerMesh();
  man.group.position.copy(him);
  man.group.rotation.y = Math.atan2(look.x - him.x, look.z - him.z);
  scene.add(man.group);

  // the glue's hide rule, done here: while the city holds him the world's home is out of the draw
  report.homeHidden = world.martia.gap(him.x, him.z) < 0;
  if (report.homeHidden) for (const h of world.home ?? []) h.show(false);

  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
  camera.position.copy(eye);
  camera.lookAt(look);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  const t = parseFloat(q.get('t') ?? '1');
  for (let s = 0; s < t; s += 0.05) {
    world.sky.update(0.05, him, camera);
    world.martia.update(0.05, him, camera);
  }
  world.sky.update(0.001, him, camera);
  world.martia.update(0.3, him, camera); // a whole LOD tick: the panes in view repainted for the hour

  // the view: once warm (shaders), then three timed, each waited out
  renderer.info.autoReset = true;
  renderer.render(scene, camera);
  const gl = renderer.getContext();
  const px = new Uint8Array(4);
  const times = [];
  for (let i = 0; i < 3; i++) {
    const a = performance.now();
    renderer.render(scene, camera);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    times.push(performance.now() - a);
  }
  report.calls = renderer.info.render.calls;
  report.triangles = renderer.info.render.triangles;
  report.frameMs = Math.round(times.sort((a, b) => a - b)[1]);

  // the city's own share: everything else out of the draw but the lights (and so the shadow they cast)
  const kept = new Map();
  for (const c of scene.children) {
    if (c === city.root || c === city.live || c.isLight) continue;
    kept.set(c, c.visible);
    c.visible = false;
  }
  renderer.render(scene, camera);
  report.cityCalls = renderer.info.render.calls;
  report.cityTriangles = renderer.info.render.triangles;
  for (const [c, v] of kept) c.visible = v;

  // the same view with the city out of the draw (its root and live): what the land, the sky, the Foregate and his
  // figure cost here on this machine, so the city's own share of the frame can be read off
  const wasShown = [city.root.visible, city.live.visible];
  city.root.visible = city.live.visible = false;
  renderer.render(scene, camera);
  const bare = [];
  for (let i = 0; i < 3; i++) {
    const a = performance.now();
    renderer.render(scene, camera);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    bare.push(performance.now() - a);
  }
  report.callsWithoutCity = renderer.info.render.calls;
  report.frameMsWithoutCity = Math.round(bare.sort((a, b) => a - b)[1]);
  [city.root.visible, city.live.visible] = wasShown;

  // &parts=1 — where the view's weight is: each of the scene's own children drawn alone (the lights kept), and the
  // frame again with the shadow map left as it stands (the shadow pass's share of the ms)
  if (q.get('parts') === '1') {
    const all = scene.children.filter((c) => !c.isLight && c.visible);
    const parts = [];
    for (const c of all) {
      for (const o of all) o.visible = o === c;
      renderer.render(scene, camera);
      const { calls, triangles } = renderer.info.render;
      if (calls) parts.push({ name: c.name || c.type, calls, triangles });
    }
    for (const o of all) o.visible = true;
    report.parts = parts.sort((a, b) => b.triangles - a.triangles);
    renderer.render(scene, camera);
    renderer.shadowMap.autoUpdate = false;
    const still = [];
    for (let i = 0; i < 3; i++) {
      const a = performance.now();
      renderer.render(scene, camera);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      still.push(performance.now() - a);
    }
    report.frameMsNoShadowPass = Math.round(still.sort((a, b) => a - b)[1]);
    renderer.shadowMap.autoUpdate = true;
  }
  renderer.render(scene, camera); // (the picture is the whole view again)

  const st = city.stats();
  report.city = {
    shown: city.root.visible,
    furnished: st.furnished,
    night: st.night,
    blocks: st.blocks,
    lodCalls: st.calls,
    meshes: st.meshes,
    trianglesBuilt: st.triangles?.total,
    buildMs: st.buildMs,
    buildWallMs: st.buildWallMs,
    longestSliceMs: st.longestSliceMs,
    longestStep: st.longestStep,
    slowSteps: st.slowSteps?.slice(0, 8),
    crowd: st.crowd ? { walkers: st.crowd.walkers ?? null, shown: st.crowd.shown ?? null } : null,
  };
  tag(`${view}  hour ${hour}  ${report.calls} calls  ${Math.round(report.triangles / 1000)}k tris  (the city: ${report.cityCalls} calls, ${Math.round(report.cityTriangles / 1000)}k)  ${report.frameMs} ms${report.homeHidden ? '  home hidden' : ''}`);
}

// is (x, z) within `pad` of collider k?
function blocks(k, x, z, pad) {
  if (k.r !== undefined) return Math.hypot(x - k.x, z - k.z) < k.r + pad;
  if (k.cos !== undefined) {
    const dx = x - k.x;
    const dz = z - k.z;
    const u = dx * k.cos - dz * k.sin;
    const w = dx * k.sin + dz * k.cos;
    return Math.abs(u) < k.halfX + pad && Math.abs(w) < k.halfZ + pad;
  }
  return x > k.minX - pad && x < k.maxX + pad && z > k.minZ - pad && z < k.maxZ + pad;
}

function drawMarks(scene, place) {
  const lineMat = new THREE.LineBasicMaterial({ color: 0xff3df0 });
  const loop = (pts, mat = lineMat) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new THREE.Vector3(x, place.groundAt(x, z) + 0.08, z)));
    scene.add(new THREE.LineLoop(g, mat));
  };
  const circle = (x, z, r, mat) => loop(Array.from({ length: 28 }, (_, i) => [x + Math.cos((i / 28) * 6.283) * r, z + Math.sin((i / 28) * 6.283) * r]), mat);
  for (const k of place.colliders) {
    if (k.r !== undefined) circle(k.x, k.z, k.r);
    else if (k.cos !== undefined) loop([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [k.x + a * k.halfX * k.cos + b * k.halfZ * k.sin, k.z - a * k.halfX * k.sin + b * k.halfZ * k.cos]));
    else loop([[k.minX, k.minZ], [k.maxX, k.minZ], [k.maxX, k.maxZ], [k.minX, k.maxZ]]);
  }
  const spotMat = new THREE.LineBasicMaterial({ color: 0x3dffe1 });
  for (const s of place.spots) circle(s.x, s.z, s.radius, spotMat);
  circle(place.bound.x, place.bound.z, place.bound.r, new THREE.LineBasicMaterial({ color: 0xffffff }));
}
