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
