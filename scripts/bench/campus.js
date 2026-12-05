// The campus bench (a dev tool, not part of the game): Highstrand University
// on its own, under the game's own sky, photographed from named views.
//   campus.html?view=gate        a named view (VIEWS below), or view=view:east (any look-out spot,
//                                seen from where a man stands there, looking where it looks)
//   &hour=13                     the hour the sky keeps
//   &t=4                         seconds of the water running before the picture
// window.__bench: draw calls, triangles, colliders, spots — and errors, if any.
import * as THREE from 'three';
import { buildCampus } from '../../src/scene/campus/campus.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const hour = parseFloat(q.get('hour') ?? '15');
const view = q.get('view') || 'gate';
const run = parseFloat(q.get('t') ?? '3');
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
let horse = null;
try {
  const mod = await import('../../src/scene/horse.js');
  horse = () => mod.buildHorse({ saddled: true });
} catch {
  horse = null;
}
const campus = buildCampus({ clock, horse });
campus.setHorse(q.get('horse') === '1');
const scene = campus.scene;
const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 1600);

// views: [eye x, y, z, look x, y, z, where the man stands {x, z, y?, facing}]
const C = campus.classrooms;
const seat = C.tambunan.seats[2];
const P = campus.places;
const at = (p) => ({ ...p });
const T = campus.trail;
const tp = (i) => T[Math.min(T.length - 1, i)];
const behind = (i, back = 4.5, up = 2.6, ahead = 6) => {
  // an eye behind the man on the trail at point i, looking on along it
  const p = tp(i);
  const q = tp(i + 4);
  const L = Math.hypot(q.x - p.x, q.z - p.z) || 1;
  const dx = (q.x - p.x) / L;
  const dz = (q.z - p.z) / L;
  const y = campus.groundAt(p.x, p.z, 20);
  return [p.x - dx * back, y + up, p.z - dz * back, p.x + dx * ahead, y + 0.6, p.z + dz * ahead, { x: p.x, z: p.z, y, facing: Math.atan2(dx, dz) }];
};
const VIEWS = {
  gate: [0, -3.4, 58.5, 0, -1, 30, at(P.gate)],
  arrival: [11, -1.5, 61, -3, -3, 40, { x: 1.2, z: 50, y: -6, facing: Math.PI }],
  counselor: [-1.2, -4.3, 55.2, 2.1, -5, 50.6, { x: 0.2, z: 53.6, y: -6, facing: 2.7 }],
  grandstair: [3, -3.2, 50, -1, 1.6, 24, { x: 0, z: 41, y: -5, facing: Math.PI }],
  landing: [6.5, -0.6, 41, -1, 0.5, 26, at(P.landing)],
  signgate: [6.6, -4.3, 48.2, 6.6, -4.3, 44.6, null],
  signlanding: [6.0, -1.3, 37.6, 6.0, -1.3, 34.0, null],
  signcs: [9.0, 1.85, 2.6, 12.8, 1.85, 2.6, null],
  signen: [-9.0, 1.85, 2.6, -12.8, 1.85, 2.6, null],
  signfork: [6.4, 9.5, -47.25, 2.9, 9.4, -47.25, null],
  signhall: [26.4, 2.0, -4.4, 29.8, 2.1, -4.4, null],
  avenue: [2, 3.4, 33, 2, 2, 0, { x: 1.5, z: 26, facing: Math.PI }],
  lawn: [-3, 6.5, 22, 10, 2, -8, { x: 0, z: 9, facing: 2.6 }],
  lawnwest: [9, 5, 9, -32, 3, -2, { x: -6, z: -1, facing: -Math.PI / 2 }],
  // where the falls would be seen from, if the screen did not stand between (a man's eye, aimed at them)
  tofalls: [-2, 1.7, -12, -19.5, 7, -44, null],
  tofallseast: [12, 1.7, -10, -19.5, 7, -44, null],
  tofallsavenue: [0, 1.7, 20, -19.5, 7, -44, null],
  tofallsscriptorium: [-36, 4.7, -16.5, -19.5, 7, -44, null],
  scriptorium: [-12, 8, 11, -38, 4, -3, at(P.scriptorium)],
  scriptoriumair: [-10, 30, 24, -36, 2, -2, null],
  hall: [6, 5, -2, 34, 5, -1, { x: 18, z: -1, facing: Math.PI / 2 }],
  hallnorth: [16, 7, -26, 34, 4, -10, null],
  trailhead: [33.6, 3.0, -15.8, 31, 0.6, -27, { x: 32, z: -19.2, facing: Math.PI }],
  trail1: behind(14),
  trail2: behind(46),
  trail3: behind(80),
  trail4: behind(112),
  trailmid: behind(Math.floor(T.length / 2)),
  fork: [11, 11, -40, 0, 9, -46, { x: 4.4, z: -45.4, y: 7.6, facing: -Math.PI / 2 }],
  descent: behind(T.length - 16, 4, 3, 8),
  glade: [-3.6, 3.2, -24.6, -20, 4.5, -42, { x: -7.5, z: -25, facing: -2.2 }],
  falls: [-13, 2.2, -24, -20, 6.5, -44, at(P.beach)],
  fallstop: [-19.5, 16.9, -46.4, -19.5, -0.4, -37.5, at(P['falls-top'])],
  fallslip: [-26, 15.6, -47.4, -12, 13.4, -43, at(P['falls-top'])],
  pond: [-3, 7, -16, -22, 1, -38, at(P.pond)],
  ledge: [-30.6, 1.8, -42.2, -21, 2.2, -44.5, at(P.ledge)],
  grotto: [-19.4, 1.4, -47.6, -20.5, 2.4, -38, at(P.grotto)],
  door: [-5, 2, -37, -11, 2.4, -44, at(P.door)],
  tunnel: [-11, 1.6, -43.2, -11, 1.0, -48, at(P.tunnel)],
  stream: [-35.5, 3.0, -21.0, -52, -0.6, -26, at(P.stream)],
  westfall: [-51, 5, -37, -66, -14, -22, null],
  westfallbelow: [-92, -40, -6, -62, -18, -25, null],
  // Highstrand Commons: the new halls, the dock and the bridges
  west: [-4, 3, 40, -40, -2, 32, at(P.west)],
  agora: [-9.6, 2.4, 38.6, -34, -0.5, 33, at(P.agora)],
  herald: [-41.9, 2.0, 35, -50, 0.5, 22, at(P.herald)],
  alembic: [3, 2.5, 46, 22, 0, 38, at(P.alembic)],
  glasshouse: [17, 2.5, 64, 27, -1.5, 53, at(P.glasshouse)],
  greenhouse: [4, 3, 24, 24, -3, 38, at(P.greenhouse)],
  atheneum: [44, 13, -17, 51, 10, -40, at(P.atheneum)],
  observatory: [45.5, 6.5, -22.5, 38, 5, -33, { x: 39, z: -24, y: 2.3, facing: Math.PI }],
  knob: [39, 13.5, -29, 39, 8, -44, at(P.observatory)],
  dock: [27, 3, 72, 43, -2, 63, at(P.dock)],
  bridgewest: [-52, 6, 20, -95, 1, 8, { x: -66, z: 9, y: 3, facing: -Math.PI / 2 }],
  bridgeeast: [52, 5, 10, 95, -1, -1, { x: 66, z: -1, y: 0, facing: Math.PI / 2 }],
  theater: [-4, 0.5, 60, -26, -1, 50, at(P.theater)],
  seminar: [36.6, 6.4, 35.6, 43, 5.4, 28, at(P.seminar)],
  bridge: [26, 2.6, 22, 40, 4.6, 20, { x: 30, z: 20.5, facing: Math.PI / 2 }],
  bridgetop: [40, 6.2, 16, 40, 5, 27, { x: 40, z: 19, y: 4.3, facing: 0 }],
  belvedere: [22, 9, 50, 40, 6, 31, { x: 33, z: 37, facing: 2.5 }],
  roof: [37.6, 11.2, 29, 44, 9.6, 36, at(P['belvedere-roof'])],
  reading: [43.6, 6.6, 28.6, 36.4, 6.2, 34.6, { x: 39, z: 30.5, y: 4.3, facing: -0.6 }],
  atrium: [25.5, 2.2, -1, 38, 4.2, -1, { x: 29.5, z: -1, facing: Math.PI / 2 }],
  stair: [35, 7.0, 3.0, 30, 2, -2, { x: 36, z: -1, y: 3.5, facing: Math.PI / 2 }],
  lantern: [26.0, 2.6, -10.8, 43, 2.0, -10.8, { ...seat, desk: true }],
  ivy: [26.0, 6.6, -10.8, 43, 6.0, -10.8, { x: 33, z: -9, y: 4.3, facing: Math.PI / 2 }],
  platform: [76, -14, 6, 54, -5, 0, null],
  terrace: [48, 2.4, 9, 58, 1.5, -6, at(P.terrace)],
  piers: [28, -22, -34, 45, -6, -18, null],
  air: [95, 115, 130, -8, -2, -12, null],
  airtop: [0, 150, 20, 0, 0, -6, null],
  airwest: [-120, 90, 40, -20, 0, -20, null],
  airnorth: [20, 70, -130, -10, 0, -20, null],
  airsouth: [-30, 55, 110, 0, 0, -10, null],
  well: [-13, 19, -49, -20, 13.6, -54.5, null],
  library: [-20, 2.6, -49.6, -20, 3.2, -62, { x: -20, z: -51, y: 0.6, facing: Math.PI }],
};
let v = VIEWS[view];
let eyeFloor = 0; // the floor the camera stands over (what the halls read to draw their rooms)
window.__views = Object.keys(VIEWS);
if (!v && view.startsWith('view:')) {
  const s = campus.spots.find((p) => p.id === view);
  if (s) {
    // as a look-out camera might: at his eye, a little forward over the parapet, turned to `at` and pitched down by `pitch`
    const d = Math.hypot(s.view.at[0] - s.x, s.view.at[2] - s.z);
    const dx = (s.view.at[0] - s.x) / d;
    const dz = (s.view.at[2] - s.z) / d;
    const p = s.view.pitch ?? 0.15;
    const ex = s.x + dx * 0.9;
    const ez = s.z + dz * 0.9;
    const ey = s.y + 2.1;
    v = [ex, ey, ez, ex + dx * 100, ey - Math.tan(p) * 100, ez + dz * 100, null];
  }
}
if (!v && view.startsWith('room:')) {
  // a classroom from its back corner, looking at the professor
  const c = C[view.slice(5)];
  if (c?.box && c.teacher) {
    const b = c.box;
    const t = c.teacher;
    const cx = (b.minX + b.maxX) / 2;
    const cz = (b.minZ + b.maxZ) / 2;
    const clampTo = (a, lo, hi) => Math.min(hi - 0.7, Math.max(lo + 0.7, a));
    const ex = clampTo(cx + (cx - t.x) * 0.55, b.minX, b.maxX);
    const ez = clampTo(cz + (cz - t.z) * 0.55, b.minZ, b.maxZ);
    v = [ex, b.minY + 2.5, ez, t.x, (t.y ?? b.minY) + 0.9, t.z, null];
    eyeFloor = b.minY;
  }
}
v ??= VIEWS.gate;
camera.position.set(v[0], v[1], v[2]);
camera.lookAt(v[3], v[4], v[5]);
const man = buildPlayerMesh();
if (v[6]) {
  const s = v[6];
  man.group.position.set(s.x, s.y ?? campus.groundAt(s.x, s.z, 0.5), s.z);
  man.group.rotation.y = s.facing ?? 0;
  scene.add(man.group);
}
// the board in the Lantern Room written, to see the chalk
C.tambunan.board.write({ title: 'Variables', lines: ['A variable is a named box for a value', 'let can change · const cannot', 'Name things for what they mean'], code: 'let price = 2400000;\nconst sqft = 16000;\nconsole.log(price / sqft); // 150' }, { atOnce: true });
const playerPos = new THREE.Vector3(v[6]?.x ?? v[0], v[6]?.y ?? eyeFloor, v[6]?.z ?? v[2]);
for (let i = 0, n = Math.round(run / 0.05); i < n; i++) campus.update(0.05, playerPos, camera);
for (const t of Object.values(campus.teachers)) t.update(0.016, {});
campus.counselor.update(0.016, {});
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = { ...renderer.info.render };
// the main pass alone: the shadow map kept as it is, the scene drawn once more
renderer.shadowMap.autoUpdate = false;
renderer.render(scene, camera);
const main = { ...renderer.info.render };
renderer.shadowMap.autoUpdate = true;
const outside = campus.spots.filter((s) => (campus.bound.clamp ? campus.bound.clamp({ x: s.x, z: s.z }) : Math.hypot(s.x - campus.bound.x, s.z - campus.bound.z) > campus.bound.r));
let lights = 0;
scene.traverse((o) => { if (o.isPointLight && o.visible && o.intensity > 0) lights++; });
window.__bench = { view, calls: info.calls, triangles: info.triangles, mainCalls: main.calls, mainTriangles: main.triangles, colliders: campus.colliders.length, spots: campus.spots.length, pointLights: lights, spotsOutside: outside.map((s) => s.id) };
document.getElementById('tag').textContent = `${view}  calls ${info.calls}  tris ${info.triangles}`;
