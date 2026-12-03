// The Great Theater's bench (a dev tool, not part of the game): the whole campus built as the game builds it,
// the theater photographed from named views, mid-show if asked.
//   theater.html?view=seat&show=miller&at=40   a view (VIEWS), a show started by hand, seconds into its cycle
//   &hour=20                                   the hour the sky keeps (the show is started at that hour)
//   &light=0                                   no bench light (the game's own: none of the theater's)
// window.__bench: draw calls, triangles, the show's caption and mode.
import * as THREE from 'three';
import { buildCampus } from '../../src/scene/campus/campus.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const hour = parseFloat(q.get('hour') ?? '20');
const view = q.get('view') || 'front';
const showId = q.get('show') || null;
const at = parseFloat(q.get('at') ?? '40');
const W = 1600;
const H = 1000;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);
const base = new Date(2026, 5, 3); // a Wednesday
base.setHours(0, 0, hour * 3600, 0);
let now = new Date(base);
const clock = () => now;
const campus = buildCampus({ clock });
const scene = campus.scene;
const th = campus.theater;
if (!th) throw new Error('no theater in the campus');
const O = th.origin;
const L = (x, y, z) => [O.x + x, O.y + y, O.z + z];
const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 1600);

// views: [eye, look, where the man stands {x, y, z, facing} in local terms or null, the floor (local y) he is on]
const VIEWS = {
  front: [L(46, 3.2, -4), L(26, 5.5, 10), { x: 33, y: 0, z: 8, facing: -1.2 }],
  portico: [L(36, 2.2, 13), L(28, 2.6, 6.5), { x: 30.6, y: 0.3, z: 7.4, facing: -1.6 }],
  air: [L(60, 34, 36), L(14, 2, 10), null],
  side: [L(14, 8, -22), L(14, 6, 10), null],
  seat: [L(15.7, 2.35, 10.9), L(5, 2.3, 10), { x: 15.2, y: 1.1, z: 10.9, facing: -Math.PI / 2, seat: true }],
  balcony: [L(17.6, 6.3, 6.8), L(6, 1.6, 10), { x: 16.9, y: 4.2, z: 6.8, facing: -Math.PI / 2, seat: true }],
  house: [L(6.5, 3.0, 10), L(16, 2, 10), null],
  stage: [L(12.2, 3.6, 4.4), L(5, 2.0, 10), null],
  wings: [L(7.6, 3.1, 1.4), L(3.5, 2.2, 8), null],
  foyer: [L(27.2, 2.2, 15.5), L(20, 2.2, 8), null],
  stair: [L(27.4, 2.0, 12.6), L(20.6, 4.8, 10), null],
  studio: [L(24.2, 6.9, 7.9), L(20.4, 5.0, 2.4), { x: 24.2, y: 4.5, z: 7.6, facing: 0 }],
  studio2: [L(21.0, 6.6, 7.6), L(26.5, 5, 2.4), { x: 21.0, y: 4.5, z: 7.6, facing: 0, seat: true }],
  music: [L(24.0, 6.9, 12.1), L(20.4, 5.0, 17.6), { x: 24.0, y: 4.5, z: 12.3, facing: 0 }],
  music2: [L(21.0, 6.6, 12.3), L(26.5, 5, 15.5), { x: 21.0, y: 4.5, z: 12.3, facing: 0, seat: true }],
};
const v = VIEWS[view] ?? VIEWS.front;
camera.position.set(...v[0]);
camera.lookAt(...v[1]);
let pos = new THREE.Vector3(...v[0]);
if (v[2]) {
  const s = v[2];
  const man = buildPlayerMesh();
  man.group.position.set(O.x + s.x, O.y + s.y, O.z + s.z);
  man.group.rotation.y = s.facing;
  if (!s.seat) scene.add(man.group);
  pos = new THREE.Vector3(O.x + s.x, O.y + s.y, O.z + s.z);
} else pos.y -= 1.6;
if (showId) {
  now = new Date(base);
  th.shows.start(showId);
  now = new Date(base.getTime() + Math.max(0, at - 3) * 1000);
}
const dt = 0.05;
for (let i = 0; i < 70; i++) {
  now = new Date(now.getTime() + dt * 1000);
  campus.update(dt, pos, camera);
}
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = { ...renderer.info.render };
const cap = th.shows.caption();
if (cap) {
  const el = document.getElementById('cap');
  el.style.display = 'block';
  el.textContent = `${cap.name ? cap.name + ': ' : ''}${cap.sing ? '♪ ' : ''}${cap.text}`;
}
let lights = 0;
scene.traverse((o) => {
  if (o.isPointLight && o.visible && o.intensity > 0) lights++;
});
window.__bench = { view, show: showId, at, calls: info.calls, triangles: info.triangles, pointLights: lights, mode: th.shows.mode(), caption: cap, now: th.shows.now()?.id ?? null, next: th.shows.next()?.when ?? null, stats: th.stats() };
document.getElementById('tag').textContent = `${view}${showId ? ` · ${showId} @${at}s` : ''}  calls ${info.calls}  tris ${info.triangles}`;
