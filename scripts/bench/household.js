// The household bench (a dev tool, not part of the game): one householder
// (src/folk/households.js) in their own yard, the whole village standing
// round, seen at each of their stations in turn — a picture to a station,
// and one of them at their ease.
//   household.html?id=potter        every station, then the rest
//   &only=0,2,rest                  these only
//   &t=2.2                          seconds of the chore to play before each picture
//   &hour=13                        the hour the sky keeps
//   &view=35,14,4.6,0.8             the eye, about THEM: bearing from the way they face (degrees), elevation,
//                                   distance, height looked at
//   &door=1                         a last picture: going in at their door (halfway over the sill)
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { terrainHeight, grassTint } from '../../src/scene/terrain.js';
import { LAYOUT } from '../../src/scene/layout.js';
import { buildVillage } from '../../src/scene/village.js';
import { daylight } from '../../src/scene/daylight.js';
import { hash2 } from '../../src/scene/meshUtils.js';
import { createHouseholder } from '../../src/folk/householder.js';
import { HOUSEHOLDS } from '../../src/folk/households.js';

const q = new URLSearchParams(location.search);
const id = q.get('id') || HOUSEHOLDS[0].id;
const hour = parseFloat(q.get('hour') ?? '13');
const spec = HOUSEHOLDS.find((h) => h.id === id);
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
{
  const R = 30;
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  for (let i = -R; i < R; i++) {
    for (let j = -R; j < R; j++) {
      const x = Math.round(plot.x) + i;
      const z = Math.round(plot.z) + j;
      for (const tri of [[[0, 0], [0, 1], [1, 0]], [[1, 0], [0, 1], [1, 1]]]) {
        grassTint(x + 0.5, z + 0.5, c).multiplyScalar(0.96 + hash2(x * 31 + tri[0][0], z * 17) * 0.08);
        for (const [a, b] of tri) {
          pos.push(x + a, terrainHeight(x + a, z + b), z + b);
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

const report = { id, errors: [], stations: [] };
try {
  if (!spec) throw new Error(`no householder at "${id}"`);
  const village = buildVillage(terrainHeight);
  scene.add(village.group, village.live);
  village.setNight(daylight.night);
  const colliders = [...village.colliders];
  const who = createHouseholder({ spec, scene, village, terrainHeight, colliders, statics: village.colliders, clock, pinned: 'out' });
  const P = who.places;
  const shots = (q.get('only') ? q.get('only').split(',') : [...P.stations.map((_, i) => String(i)), ...(P.rest ? ['rest'] : []), ...(q.get('door') ? ['door'] : [])]);
  const [bearing, elev, dist, lookY] = (q.get('view') || '38,14,4.4,0.75').split(',').map(Number);
  const t = parseFloat(q.get('t') ?? '2.2');
  const cols = shots.length > 4 ? 3 : shots.length > 1 ? 2 : 1;
  const rowsN = Math.ceil(shots.length / cols);
  const camera = new THREE.PerspectiveCamera(42, W / cols / (H / rowsN), 0.05, 1000);
  const far = { x: plot.x + 300, y: 0, z: plot.z }; // (a "player" nowhere near)
  renderer.setScissorTest(true);
  shots.forEach((name, i) => {
    let facing;
    if (name === 'door') {
      who.pin('in');
      who.pin('out', { atOnce: true, at: 0 });
      who.pin('in');
      // walked until they stand on their own sill
      for (let s = 0; s < 60 && !(who.state().passing && Math.hypot(who.state().x - P.SILL.x, who.state().z - P.SILL.z) < 0.3); s += 1 / 30) who.update(1 / 30, far);
      facing = P.door.facing + Math.PI;
    } else {
      who.pin('out', { atOnce: true, at: name === 'rest' ? 'rest' : Number(name) });
      for (let s = 0; s < t; s += 1 / 60) who.update(1 / 60, far);
      facing = who.state().facing;
    }
    const st = who.state();
    const gap = who.yard.gapAt(st.x, st.z);
    report.stations.push({ name, chore: st.doing, into: +st.into.toFixed(2), gap: +gap.toFixed(2), seated: st.seated });
    const e = (elev * Math.PI) / 180;
    const fy = who.rig.group.position.y;
    // the eye: at the bearing asked, or the nearest to it from which no house stands in the way
    let a = facing + (bearing * Math.PI) / 180;
    for (const turn of [0, -76, 50, -130, 100, 180, -40, 140]) {
      const b = facing + ((bearing + turn) * Math.PI) / 180;
      const dx = Math.sin(b) * Math.cos(e);
      const dz = Math.cos(b) * Math.cos(e);
      if (village.sight(st.x, fy + lookY, st.z, dx, Math.sin(e), dz, dist) >= dist - 0.01 && who.yard.gapAt(st.x + dx * dist, st.z + dz * dist) > 0.2) {
        a = b;
        break;
      }
    }
    camera.position.set(st.x + Math.sin(a) * Math.cos(e) * dist, fy + lookY + Math.sin(e) * dist, st.z + Math.cos(a) * Math.cos(e) * dist);
    camera.lookAt(st.x, fy + lookY, st.z);
    camera.updateProjectionMatrix();
    sky.update(0.016, new THREE.Vector3(st.x, fy, st.z), camera);
    const vw = W / cols;
    const vh = H / rowsN;
    renderer.setViewport((i % cols) * vw, H - (Math.floor(i / cols) + 1) * vh, vw, vh);
    renderer.setScissor((i % cols) * vw, H - (Math.floor(i / cols) + 1) * vh, vw, vh);
    renderer.render(scene, camera);
  });
  let meshes = 0;
  who.rig.group.traverse((o) => {
    let shown = o.isMesh;
    for (let p = o; p && shown; p = p.parent) shown = p.visible;
    if (shown) meshes++;
  });
  report.meshes = meshes;
} catch (err) {
  report.errors.push(String(err.stack || err));
}
document.getElementById('tag').textContent = `${id}: ${spec?.name ?? '?'} ${spec?.title ?? ''}  ${report.stations.map((s) => `${s.name}:${s.chore ?? '-'}(${s.gap})`).join('  ')}${report.errors.length ? '\n' + report.errors[0] : ''}`;
window.__bench = report;
