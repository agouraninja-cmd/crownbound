// The campus bench (a dev tool, not part of the game): Highstrand University
// on its own, under the game's own sky, photographed from named views.
//   campus.html?view=gate        the view in from the gate (also: avenue, lawn, hall, bridge, keep, atrium,
//                                stair, lantern, ivy, reading, terrace, air, sites)
//   &hour=13                     the hour the sky keeps
// window.__bench: draw calls, triangles, colliders, spots — and errors, if any.
import * as THREE from 'three';
import { buildCampus } from '../../src/scene/campus/campus.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const hour = parseFloat(q.get('hour') ?? '15');
const view = q.get('view') || 'gate';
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
const scene = campus.scene;
const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 1200);

// views: [eye x, y, z, look x, y, z, where the man stands {x, z, y?, facing}]
const C = campus.classrooms;
const seat = C.wren.seats[2];
const VIEWS = {
  gate: [0, 2.6, 57.5, 0, 2.2, 30, { x: 0.8, z: 53, facing: Math.PI }],
  counselor: [-1.2, 1.7, 55.2, 2.1, 1.0, 50.6, { x: 0.2, z: 53.6, facing: 2.7 }],
  avenue: [2, 3.4, 40, 18, 3, -4, { x: 1.5, z: 30, facing: Math.PI }],
  lawn: [-16, 6, 22, 30, 4, -2, { x: -4, z: 16, facing: 2.2 }],
  hall: [6, 5, -2, 34, 5, -1, { x: 18, z: -1, facing: Math.PI / 2 }],
  bridge: [26, 2.6, 22, 40, 4.6, 20, { x: 30, z: 20.5, facing: Math.PI / 2 }],
  bridgetop: [40, 6.2, 16, 40, 5, 27, { x: 40, z: 19, y: 4.3, facing: 0 }],
  keep: [24, 9, 46, 40, 6, 30, { x: 36, z: 41, facing: 2.5 }],
  atrium: [25.5, 2.2, -1, 38, 4.2, -1, { x: 29.5, z: -1, facing: Math.PI / 2 }],
  stair: [35, 7.0, 3.0, 30, 2, -2, { x: 36, z: -1, y: 3.5, facing: Math.PI / 2 }],
  lantern: [26.0, 2.6, -10.8, 43, 2.0, -10.8, { ...seat, desk: true }],
  ivy: [26.0, 6.6, -10.8, 43, 6.0, -10.8, { x: 33, z: -9, y: 4.3, facing: Math.PI / 2 }],
  reading: [36.5, 6.6, 29, 42, 5, 33, { x: 39, z: 30.5, y: 4.3, facing: 0.5 }],
  terrace: [48, 2.4, 9, 58, 1.5, -6, { x: 51.2, z: 2, facing: Math.PI / 2 }],
  sites: [-8, 9, 18, -36, 2, -6, { x: -14, z: 6, facing: -1.6 }],
  air: [70, 70, 90, 8, 0, -2, null],
};
const v = VIEWS[view] ?? VIEWS.gate;
camera.position.set(v[0], v[1], v[2]);
camera.lookAt(v[3], v[4], v[5]);
const man = buildPlayerMesh();
if (v[6]) {
  const s = v[6];
  man.group.position.set(s.x, s.y ?? campus.groundAt(s.x, s.z, 0.5), s.z);
  man.group.rotation.y = s.facing;
  scene.add(man.group);
}
// the board in the Lantern Room written, to see the chalk
C.wren.board.write({ title: 'Variables', lines: ['A variable is a named box for a value', 'let can change · const cannot', 'Name things for what they mean'], code: 'let price = 2400000;\nconst sqft = 16000;\nconsole.log(price / sqft); // 150' }, { atOnce: true });
campus.update(0.016, new THREE.Vector3(v[0], 0, v[2]), camera);
for (const t of Object.values(campus.teachers)) t.update(0.016, {});
campus.counselor.update(0.016, {});
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
const outside = campus.spots.filter((s) => Math.hypot(s.x, s.z) > campus.bound.r);
window.__bench = { view, calls: info.calls, triangles: info.triangles, colliders: campus.colliders.length, spots: campus.spots.length, spotsOutside: outside.map((s) => s.id) };
document.getElementById('tag').textContent = `${view}  calls ${info.calls}  tris ${info.triangles}`;
