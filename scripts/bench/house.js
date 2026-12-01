// The house bench (a dev tool, not part of the game): one neighbour's house on
// its real plot, lit by the game's own sky, seen from four sides at once.
//   house.html?id=reeve            the default four views
//   &hour=21                       the hour the sky keeps (default 13)
//   &views=30,12,11;200,14,11      views as bearing,elevation,distance — bearing in degrees from the house's front
//   &marks=1                       draw the yard's bounds and every collider on the ground
//   &all=1                         stand the other houses round it too
//   &man=0                         leave out the man who stands by the door for scale
//   &door=1.5                      swing a live door's leaf this far open (radians; 0 shut)
//   &plan=1                        the yard from straight above, a numbered line at every whole u and v (add marks=1 for colliders)
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { terrainHeight, grassTint } from '../../src/scene/terrain.js';
import { LAYOUT, houseToWorld } from '../../src/scene/layout.js';
import { raiseHouse, houseColliders } from '../../src/scene/cottage.js';
import { openingColour } from '../../src/scene/village.js';
import { daylight } from '../../src/scene/daylight.js';
import { bakeDeep, hash2 } from '../../src/scene/meshUtils.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const id = q.get('id') || LAYOUT.houses[0].id;
const hour = parseFloat(q.get('hour') ?? '13');
const plot = LAYOUT.houses.find((h) => h.id === id);
const W = 1600;
const H = 1200;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const clock = () => {
  const d = new Date(2026, 5, 1);
  d.setHours(0, 0, hour * 3600, 0);
  return d;
};
const sky = createSky(scene, clock);

// the ground about the plot: the real heights, a plain faceted green
{
  const R = 34;
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  const vert = (x, z) => [x, terrainHeight(x, z), z];
  for (let i = -R; i < R; i++) {
    for (let j = -R; j < R; j++) {
      const x = Math.round(plot.x) + i;
      const z = Math.round(plot.z) + j;
      for (const tri of [[[0, 0], [0, 1], [1, 0]], [[1, 0], [0, 1], [1, 1]]]) {
        grassTint(x + 0.5, z + 0.5, c).multiplyScalar(0.96 + hash2(x * 31 + tri[0][0], z * 17) * 0.08);
        for (const [a, b] of tri) {
          pos.push(...vert(x + a, z + b));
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
}

const report = { id, errors: [] };
let colliders = [];
let floor = 0;
try {
  // only this house's own file is loaded, so a neighbour's half-written one cannot break the bench
  const house = (await import(/* @vite-ignore */ `../../src/scene/houses/${id}.js`)).default;
  report.name = house.name;
  report.note = house.note;
  const built = raiseHouse(plot, house, terrainHeight);
  floor = built.floor;
  const c = built.c;
  colliders = houseColliders(plot, c);
  report.smokes = c.smokes.length;
  report.openings = c.openings.length;
  report.embers = c.embers.length;
  // how far the house and its yard reach, in the house's own frame
  c.g.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(c.g.matrixWorld).invert();
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  c.g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) box.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv));
  });
  report.reach = { u: [+box.min.x.toFixed(2), +box.max.x.toFixed(2)], v: [+box.min.z.toFixed(2), +box.max.z.toFixed(2)], top: +box.max.y.toFixed(2) };
  // everything must stand inside the yard — but the house's own eaves may overhang it where the yard is tight to a wall
  const EAVES = 0.5;
  const u0 = Math.min(plot.yard[0], -plot.length / 2 - EAVES);
  const v0 = Math.min(plot.yard[1], -plot.width / 2 - EAVES);
  const u1 = Math.max(plot.yard[2], plot.length / 2 + EAVES);
  const v1 = Math.max(plot.yard[3], plot.width / 2 + EAVES);
  report.outsideYard = box.min.x < u0 - 0.05 || box.max.x > u1 + 0.05 || box.min.z < v0 - 0.05 || box.max.z > v1 + 0.05;
  scene.add(c.g);
  // a live door (the game hangs its leaf apart, to be opened): here it is baked in, as far open as asked
  for (const d of c.doors) d.pivot.rotation.y = d.swing * parseFloat(q.get('door') ?? '0');
  report.doors = c.doors.length;
  report.marks = Object.keys(c.marks);
  bakeDeep(c.g, { smallBelow: 0.36 });
  // doorways and windows as the village shows them at this hour: dark by day, the hearth's light after dark
  const within = new THREE.Color();
  for (const m of c.openings) m.material.color.copy(openingColour(m.userData.lit ?? 0, daylight.night, within));
  report.casting = Math.round(c.g.children.filter((o) => o.isMesh && o.castShadow).reduce((n, o) => n + o.geometry.attributes.position.count / 3, 0));
  let tris = 0;
  c.g.traverse((o) => {
    if (o.isMesh) tris += o.geometry.attributes.position.count / 3;
  });
  report.triangles = Math.round(tris);
  report.colliders = colliders.length;
} catch (err) {
  report.errors.push(String(err.stack || err));
}

if (q.get('all')) {
  for (const other of LAYOUT.houses) {
    if (other === plot) continue;
    try {
      const o = raiseHouse(other, (await import(/* @vite-ignore */ `../../src/scene/houses/${other.id}.js`)).default, terrainHeight);
      scene.add(o.c.g);
      bakeDeep(o.c.g);
    } catch {}
  }
}

// a man by the door, for scale (man=0 leaves him out: he hides whatever a small yard keeps there)
if (q.get('man') !== '0') {
  const man = buildPlayerMesh();
  const [wall, at] = plot.door;
  const out = 1.5;
  const u = wall === 'right' ? plot.length / 2 + out : wall === 'left' ? -plot.length / 2 - out : at + 0.9;
  const vv = wall === 'front' ? plot.width / 2 + out : wall === 'back' ? -plot.width / 2 - out : at + 0.9;
  const p = houseToWorld(plot, u, vv);
  man.group.position.set(p.x, terrainHeight(p.x, p.z), p.z);
  man.group.rotation.y = plot.rotY + 2.6;
  scene.add(man.group);
}

if (q.get('marks')) {
  const lineMat = new THREE.LineBasicMaterial({ color: 0xff3df0 });
  const loop = (pts) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 0.06, z)));
    scene.add(new THREE.LineLoop(g, lineMat));
  };
  for (const k of colliders) {
    if (k.r !== undefined) {
      loop(Array.from({ length: 20 }, (_, i) => [k.x + Math.cos((i / 20) * 6.283) * k.r, k.z + Math.sin((i / 20) * 6.283) * k.r]));
    } else {
      loop([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [k.x + a * k.halfX * k.cos + b * k.halfZ * k.sin, k.z - a * k.halfX * k.sin + b * k.halfZ * k.cos]));
    }
  }
  const [u0, v0, u1, v1] = plot.yard;
  const yardMat = new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.3, gapSize: 0.2 });
  const pts = [[u0, v0], [u1, v0], [u1, v1], [u0, v1], [u0, v0]].map(([u, v]) => {
    const p = houseToWorld(plot, u, v);
    return new THREE.Vector3(p.x, terrainHeight(p.x, p.z) + 0.08, p.z);
  });
  const yard = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), yardMat);
  yard.computeLineDistances();
  scene.add(yard);
}

// plan=1: the yard measured — a line at every whole u and v of the house's own frame (u = 0 and v = 0 in yellow,
// each line numbered at its ends), to be looked at from straight above (it sets the one view itself)
const plan = q.get('plan');
if (plan) {
  const [u0, v0, u1, v1] = plot.yard;
  const m = 1.5; // how far beyond the yard the lines run
  const up = 0.1;
  const line = (a, b, colour) => {
    const pts = [a, b].map(([u, v]) => {
      const p = houseToWorld(plot, u, v);
      return new THREE.Vector3(p.x, Math.max(terrainHeight(p.x, p.z), floor) + up, p.z);
    });
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: colour, depthTest: false, transparent: true, opacity: colour === 0xffe14a ? 0.95 : 0.5 }));
    l.renderOrder = 10;
    scene.add(l);
  };
  const label = (text, u, v, colour = '#fff') => {
    const cv = document.createElement('canvas');
    cv.width = 96;
    cv.height = 48;
    const ctx = cv.getContext('2d');
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#000';
    ctx.strokeText(text, 48, 24);
    ctx.fillStyle = colour;
    ctx.fillText(text, 48, 24);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true }));
    const p = houseToWorld(plot, u, v);
    sp.position.set(p.x, floor + 6, p.z);
    sp.scale.set(0.8, 0.4, 1);
    sp.renderOrder = 11;
    scene.add(sp);
  };
  for (let u = Math.ceil(u0 - m); u <= u1 + m; u++) {
    line([u, v0 - m], [u, v1 + m], u === 0 ? 0xffe14a : 0xffffff);
    label(`u${u}`, u, v1 + m + 0.3, '#ffe14a');
    label(`u${u}`, u, v0 - m - 0.3, '#ffe14a');
  }
  for (let v = Math.ceil(v0 - m); v <= v1 + m; v++) {
    line([u0 - m, v], [u1 + m, v], v === 0 ? 0xffe14a : 0xffffff);
    label(`v${v}`, u0 - m - 0.45, v, '#9fe8ff');
    label(`v${v}`, u1 + m + 0.45, v, '#9fe8ff');
  }
}

// bearing, elevation (degrees), distance, and the height looked at
const VIEWS = plan ? [[0, 90, 30, 0]] : (q.get('views') || '32,10,11.5,1.5;212,12,11.5,1.5;-55,38,15,1;0,6,6.5,1.3')
  .split(';')
  .map((s) => s.split(',').map(Number));
const camera = new THREE.PerspectiveCamera(55, W / 2 / (H / 2), 0.1, 1000);
const focus = new THREE.Vector3(plot.x, floor, plot.z);
const cols = VIEWS.length > 1 ? 2 : 1;
const rowsN = Math.ceil(VIEWS.length / cols);
renderer.setScissorTest(true);
renderer.info.autoReset = false;
// (the plan's own eye: straight down, no perspective, the house's front toward the foot of the picture and +u to the right)
const planCam = (() => {
  if (!plan) return null;
  const [u0, v0, u1, v1] = plot.yard;
  const mid = houseToWorld(plot, (u0 + u1) / 2, (v0 + v1) / 2);
  const half = Math.max((u1 - u0) / 2 + 2.6, ((v1 - v0) / 2 + 2.4) * (W / H));
  const cam = new THREE.OrthographicCamera(-half, half, half * (H / W), -half * (H / W), 0.1, 200);
  cam.position.set(mid.x, floor + 40, mid.z);
  cam.up.set(-Math.sin(plot.rotY), 0, -Math.cos(plot.rotY));
  cam.lookAt(mid.x, floor, mid.z);
  return cam;
})();
VIEWS.forEach(([bearing, elev, dist, lookY = 1.4], i) => {
  const a = plot.rotY + (bearing * Math.PI) / 180; // bearing 0 looks at the front
  const e = (elev * Math.PI) / 180;
  camera.position.set(plot.x + Math.sin(a) * Math.cos(e) * dist, floor + lookY + Math.sin(e) * dist, plot.z + Math.cos(a) * Math.cos(e) * dist);
  const low = terrainHeight(camera.position.x, camera.position.z) + 0.4;
  if (camera.position.y < low) camera.position.y = low;
  camera.lookAt(plot.x, floor + lookY, plot.z);
  camera.aspect = W / cols / (H / rowsN);
  camera.updateProjectionMatrix();
  sky.update(0.016, focus, planCam ?? camera);
  const vw = W / cols;
  const vh = H / rowsN;
  const vx = (i % cols) * vw;
  const vy = H - (Math.floor(i / cols) + 1) * vh;
  renderer.setViewport(vx, vy, vw, vh);
  renderer.setScissor(vx, vy, vw, vh);
  renderer.render(scene, planCam ?? camera);
});
report.calls = Math.round(renderer.info.render.calls / VIEWS.length);

document.getElementById('tag').textContent = `${id}  ${plot.length}×${plot.width}  ${report.triangles ?? '?'} tris  ${report.colliders ?? '?'} colliders${report.outsideYard ? '  OUTSIDE YARD' : ''}${report.errors.length ? '\n' + report.errors[0] : ''}`;
window.__bench = report;
