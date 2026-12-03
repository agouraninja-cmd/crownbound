// The library bench (a dev tool, not part of the game): the Library under the
// Falls on its own, under the game's own sky, with stand-ins for what campus.js
// builds outside it (the crag, the grotto behind the falls and the falls'
// curtain, the tunnel to the dry door), photographed from named views.
//   library.html?view=gate       (see VIEWS below)
//   &hour=15                     the hour the sky keeps
//   &cut=1                       leave the rock out (to see in from above)
// window.__bench: draw calls, triangles, spots — and errors, if any.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { createFloors } from '../../src/scene/floors.js';
import { mesh, bakeDeep, makeRng } from '../../src/scene/meshUtils.js';
import { buildLibrary, LIBRARY as L } from '../../src/scene/campus/library.js';
import { buildVines } from '../../src/scene/campus/vines.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { windTime } from '../../src/scene/wind.js';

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
const scene = new THREE.Scene();
const sky = createSky(scene, clock);
const land = (x, z) => (z > -44 && z < -36 && x > -27 && x < -13 ? -0.4 : 0.05); // the pool under the falls
const floors = createFloors(land);
const lib = buildLibrary({ floors, scene });
scene.add(lib.group);
scene.add(buildVines(lib.vines, { seed: 11 }));

// ---------- the stand-ins for what is outside ----------
const out = new THREE.Group();
const rng = makeRng(5);
const ROCKC = [0x8c7f6c, 0x7d715f, 0x978a74];
const rockBox = (x0, x1, y0, y1, z0, z1) => out.add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), ROCKC[Math.floor(rng() * 3)], { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2 }));
// the crag over and round the library (left open at its two doors)
rockBox(L.x0 - 4, L.x1 + 4, 10.6, 16, L.z0 - 4, L.z1 + 0.01); // above (the light-well pokes up into it: left a hole)
rockBox(L.x0 - 4, L.x0, -1, 16, L.z0 - 4, L.z1 + 6);
rockBox(L.x1, L.x1 + 4, -1, 16, L.z0 - 4, L.z1 + 6);
rockBox(L.x0, L.x1, -1, 16, L.z0 - 4, L.z0);
// the cliff's face south of the box, with the grotto and the tunnel in it
rockBox(L.x0, -24, -1, 16, L.z1, L.z1 + 6);
rockBox(-16, -12.6, -1, 16, L.z1, L.z1 + 6);
rockBox(-9.4, L.x1, -1, 16, L.z1, L.z1 + 6);
rockBox(-24, -16, 6.5, 16, L.z1, L.z1 + 6); // over the grotto
rockBox(-12.6, -9.4, 3.4, 16, L.z1, L.z1 + 6); // over the tunnel
// the grotto: a ledge behind the falls, its floor at the water gate's sill
out.add(mesh(new THREE.BoxGeometry(8, 0.4, 4), 0x6f6656, { x: -20, y: -0.15, z: -46 }));
// the tunnel's floor, and the light at its far end
out.add(mesh(new THREE.BoxGeometry(3.2, 0.4, 6), 0x7a6e5c, { x: -11, y: -0.15, z: -45 }));
const tunnelEnd = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.4), new THREE.MeshBasicMaterial({ color: 0xcfe3f0, toneMapped: false }));
tunnelEnd.position.set(-11, 1.7, -42.05);
tunnelEnd.rotation.y = Math.PI;
out.add(tunnelEnd);
// the pool under the falls, and the falls' curtain
const pool = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshLambertMaterial({ color: 0x3f8fa0 }));
pool.rotation.x = -Math.PI / 2;
pool.position.set(-20, -0.3, -40);
out.add(pool);
const fallsCanvas = document.createElement('canvas');
fallsCanvas.width = 128;
fallsCanvas.height = 256;
{
  const c = fallsCanvas.getContext('2d');
  c.fillStyle = '#9fd0e0';
  c.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 200; i++) {
    c.fillStyle = `rgba(255,255,255,${0.2 + rng() * 0.6})`;
    c.fillRect(rng() * 128, rng() * 256, 1 + rng() * 3, 20 + rng() * 90);
  }
}
const fallsTex = new THREE.CanvasTexture(fallsCanvas);
fallsTex.wrapS = fallsTex.wrapT = THREE.RepeatWrapping;
fallsTex.colorSpace = THREE.SRGBColorSpace;
const curtain = new THREE.Mesh(new THREE.PlaneGeometry(9, 14), new THREE.MeshBasicMaterial({ map: fallsTex, transparent: true, opacity: 0.72, side: THREE.DoubleSide, toneMapped: false }));
curtain.position.set(-20, 6.6, -43.6);
out.add(curtain);
bakeDeep(out);
out.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
if (q.get('cut') === '1') {
  out.visible = false;
  lib.group.getObjectByName('library-rock').visible = false;
}
scene.add(out);

// ---------- the views ----------
// [eye x, y, z, look x, y, z, where the man stands {x, z, y?, facing} or null]
const VIEWS = {
  gate: [-20, 1.9, -45.4, -20, 2.6, -60, { x: -19.4, z: -47.2, y: 0.05, facing: Math.PI }],
  inside: [-20, 2.0, -49.2, -20, 4.6, -63, { x: -19.0, z: -51.8, facing: Math.PI }],
  dry: [-11, 1.7, -44.6, -12.5, 1.5, -54, { x: -11.2, z: -47.5, y: 0.05, facing: Math.PI }],
  hall: [-11.2, 6.9, -49.6, -25, 2.0, -60.5, { x: -20, z: -53.2, facing: Math.PI }],
  west: [-26.0, 2.2, -50.4, -33.0, 1.6, -58, { x: -28.6, z: -55.2, facing: -Math.PI / 2 }],
  bay: [-30.95, 2.0, -52.75, -33.2, 2.2, -54.9, { x: -31.6, z: -54.3, facing: -Math.PI / 2 }],
  north: [-16, 2.1, -55.0, -26, 2.4, -64, { x: -25.98, z: -62.0, facing: Math.PI }],
  carrel: [-30.9, 6.4, -51.8, -33.0, 5.0, -55.2, { x: -32.17, z: -54.07, y: 4.6, facing: -Math.PI / 2 }],
  gallery: [-20, 6.5, -64.2, -20, 2.2, -50, { x: -21.2, z: -63.2, y: 4.6, facing: 0 }],
  sebay: [-24.5, 7.4, -55.5, -26.8, 5.9, -65, { x: -25.6, z: -63.6, y: 4.6, facing: 0 }], // the Software Engineering bay, from over the nave
  sealong: [-19.6, 6.5, -63.0, -31.5, 5.6, -64.6, { x: -27.3, z: -63.6, y: 4.6, facing: 0 }], // …and along the north gallery
  computers: [-9.1, 2.1, -49.5, -7.3, 0.85, -59.5, { x: -8.75, z: -55.5, facing: Math.PI / 2 }],
  printer: [-9.3, 1.75, -50.6, -7.2, 0.95, -52.4, { x: -8.4, z: -53.6, facing: Math.PI / 2 }],
  stair: [-20, 1.9, -50.8, -20, 6.4, -62.4, { x: -20, z: -59.2, y: 2.6, facing: Math.PI }],
  librarian: [-13.6, 1.6, -53.0, -14.8, 1.1, -49.6, { x: -12.7, z: -51.9, facing: Math.PI }],
  well: [-16.5, 1.4, -59.5, -20, 9.6, -54.07, null],
  nook: [-22.3, 1.7, -53.0, -25.8, 0.8, -49.8, { x: -22.6, z: -51.5, facing: -1.0 }],
  plan: [-20, 34, -40, -20, 0, -57.5, null],
};
const v = VIEWS[view] ?? VIEWS.gate;
const camera = new THREE.PerspectiveCamera(view === 'plan' ? 40 : 58, W / H, 0.05, 1200);
camera.position.set(v[0], v[1], v[2]);
camera.lookAt(v[3], v[4], v[5]);
const man = buildPlayerMesh();
if (v[6]) {
  const s = v[6];
  man.group.position.set(s.x, s.y ?? floors.groundAt(s.x, s.z, 0.6), s.z);
  man.group.rotation.y = s.facing;
  scene.add(man.group);
}

// the printers at work: printer 0 mid-feed with one sheet already lying, printer 1 with three waiting
const at = new THREE.Vector3(v[0], v[1], v[2]);
lib.printers[1].feed({ title: 'a' });
lib.printers[1].feed({ title: 'b' });
lib.printers[1].feed({ title: 'c' });
lib.printers[0].feed({ title: 'Notes' });
for (let i = 0; i < 60 * 8; i++) lib.update(1 / 60, at);
lib.printers[0].feed({ title: 'Homework' });
for (let i = 0; i < Math.round(60 * 1.35); i++) lib.update(1 / 60, at);
windTime.value = 3;
sky.update(0.016, new THREE.Vector3(-20, 0.6, -55), camera);
lib.update(0.016, at); // once more, now the sky has set the hour's haze
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
window.__bench = { view, calls: info.calls, triangles: info.triangles, spots: lib.spots.length, colliders: lib.colliders.length, waiting: lib.printers.map((p) => p.waiting()) };
document.getElementById('tag').textContent = `${view}  calls ${info.calls}  tris ${info.triangles}`;
