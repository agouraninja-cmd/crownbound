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
const seat = C.wren.seats[2];
const P = campus.places;
const at = (p) => ({ ...p });
const VIEWS = {
  gate: [0, -3.4, 58.5, 0, -1, 30, at(P.gate)],
  arrival: [11, -1.5, 61, -3, -3, 40, { x: 1.2, z: 50, y: -6, facing: Math.PI }],
  counselor: [-1.2, -4.3, 55.2, 2.1, -5, 50.6, { x: 0.2, z: 53.6, y: -6, facing: 2.7 }],
  grandstair: [3, -3.2, 48, -1, 1.6, 22, { x: 0, z: 38, y: -3.5, facing: Math.PI }],
  avenue: [2, 3.4, 33, 14, 3, -6, { x: 1.5, z: 26, facing: Math.PI }],
  lawn: [-16, 6, 22, 30, 4, -2, { x: -4, z: 16, facing: 2.2 }],
  hall: [6, 5, -2, 34, 5, -1, { x: 18, z: -1, facing: Math.PI / 2 }],
  falls: [-13, 2.2, -24, -20, 6.5, -44, at(P.beach)],
  pond: [-3, 7, -16, -22, 1, -38, at(P.pond)],
  ledge: [-30.6, 1.8, -42.2, -21, 2.2, -44.5, at(P.ledge)],
  grotto: [-19.4, 1.4, -47.6, -20.5, 2.4, -38, at(P.grotto)],
  door: [-5, 2, -37, -11, 2.4, -44, at(P.door)],
  tunnel: [-11, 1.6, -43.2, -11, 1.0, -48, at(P.tunnel)],
  divebelow: [-16, 1.2, -29, -31, 5, -37, { x: -14, z: -26, facing: -2 }],
  divelip: [-29.2, 9.4, -37.2, -12, -1, -33, at(P.dive)],
  diverock: [-48, 12, -22, -36, 4, -36, at(P['dive-top'])],
  stream: [-28, 4.2, -18.5, -48, -0.6, -26, at(P.stream)],
  westfall: [-51, 5, -37, -66, -14, -22, null],
  westfallbelow: [-92, -40, -6, -62, -18, -25, null],
  commerce: [-16, 6, 7, -42, 3, -2, at(P.commerce)],
  studies: [-4, 4, 18, -28, -3, 30, at(P.studies)],
  greenhouse: [4, 3, 24, 24, -3, 38, at(P.greenhouse)],
  observatory: [-4, 6, -8, 11, 6, -33, { x: 10, z: -24, y: 2.3, facing: Math.PI }],
  knob: [6, 13, -26, 13, 8, -44, at(P.observatory)],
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
  airwest: [-120, 90, 40, -20, 0, -20, null],
  airnorth: [20, 70, -130, -10, 0, -20, null],
  well: [-13, 19, -49, -20, 13.6, -54.5, null],
  library: [-20, 2.6, -49.6, -20, 3.2, -62, { x: -20, z: -51, y: 0.6, facing: Math.PI }],
};
let v = VIEWS[view];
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
C.wren.board.write({ title: 'Variables', lines: ['A variable is a named box for a value', 'let can change · const cannot', 'Name things for what they mean'], code: 'let price = 2400000;\nconst sqft = 16000;\nconsole.log(price / sqft); // 150' }, { atOnce: true });
const playerPos = new THREE.Vector3(v[6]?.x ?? v[0], v[6]?.y ?? 0, v[6]?.z ?? v[2]);
for (let i = 0, n = Math.round(run / 0.05); i < n; i++) campus.update(0.05, playerPos, camera);
for (const t of Object.values(campus.teachers)) t.update(0.016, {});
campus.counselor.update(0.016, {});
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
const outside = campus.spots.filter((s) => Math.hypot(s.x - campus.bound.x, s.z - campus.bound.z) > campus.bound.r);
window.__bench = { view, calls: info.calls, triangles: info.triangles, colliders: campus.colliders.length, spots: campus.spots.length, spotsOutside: outside.map((s) => s.id) };
document.getElementById('tag').textContent = `${view}  calls ${info.calls}  tris ${info.triangles}`;
