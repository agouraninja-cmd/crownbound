// The folk bench (a dev tool, not part of the game): the woman of the flax
// garth (src/folk/figure.js) at her own house, under the game's own sky, in a
// pose asked for and seen from several sides at once.
//   folk.html?pose=sit            sit (sewing) · rest (seated, hands in her lap) · stand · carry · walk · door (in her doorway)
//   &t=1.3                        seconds of the pose to play before the picture (the stitch, the stride)
//   &gaze=1                       she looks at the man (who stands before her, as the player would)
//   &speak=1                      as if a line of hers were being said
//   &thread=1                     (pose=sit) she threads her needle: look at t=4
//   &hour=21                      the hour the sky keeps (default 13)
//   &door=0.6                     how far her door stands open (radians)
//   &man=0                        leave the man out
//   &views=20,8,3.2,0.8;…         views as bearing,elevation,distance,height — bearing in degrees from the house's
//                                 front, all about HER (not the house)
// One of the four masters instead (src/ascent/bodies.js), stood out before her house in the open, his station's
// furniture stood before him (scripts/bench/chore.stations.js), under the same sky:
//   folk.html?master=idonea       warin · idonea · gervase · basilia
//   &state=talk                   idle (default: at his work, nobody by) · talk (the man before him: looked at, talked
//                                 to, turned to as his owner turns him) · knock (Master Gervase at the stone)
//   &t=4 &hour=22 &views=… &man=0 as above; views are about HIM, bearing 0 before him
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { terrainHeight, grassTint } from '../../src/scene/terrain.js';
import { LAYOUT, houseToWorld } from '../../src/scene/layout.js';
import { raiseHouse } from '../../src/scene/cottage.js';
import { openingColour } from '../../src/scene/village.js';
import { daylight } from '../../src/scene/daylight.js';
import { bakeDeep, hash2 } from '../../src/scene/meshUtils.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { buildWoman, createWomanAnimator, FIGURE } from '../../src/folk/figure.js';
import { buildMasterBody } from '../../src/ascent/bodies.js';
import { standStation } from './chore.stations.js';

const q = new URLSearchParams(location.search);
const master = q.get('master');
const state = q.get('state') || 'idle';
const pose = master ? `${master} ${state}` : q.get('pose') || 'sit';
const hour = parseFloat(q.get('hour') ?? '13');
const plot = LAYOUT.houses.find((h) => h.id === 'flaxwife');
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
const sky = createSky(scene, () => {
  const d = new Date(2026, 5, 1);
  d.setHours(0, 0, hour * 3600, 0);
  return d;
});

// the ground about the plot
{
  const R = 24;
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

const report = { pose, errors: [] };
const focus = new THREE.Vector3();
let facing0 = plot.rotY; // (the bearing the views are taken from: her house's front, or his facing)
try {
  const house = (await import('../../src/scene/houses/flaxwife.js')).default;
  const { c, floor } = raiseHouse(plot, house, terrainHeight);
  for (const d of c.doors) d.pivot.rotation.y = d.swing * parseFloat(q.get('door') ?? (pose === 'door' ? '1.5' : '0.6'));
  scene.add(c.g);
  bakeDeep(c.g, { smallBelow: 0.36 });
  const within = new THREE.Color();
  for (const m of c.openings) m.material.color.copy(openingColour(m.userData.lit ?? 0, daylight.night, within));

  if (master) standMaster(c);
  else standHer(c, floor);
} catch (err) {
  report.errors.push(String(err.stack || err));
}

// A master, out in the open before the house (its front 3.4 m behind him), facing out; at night the sky has set
// daylight.night before he is stepped, so his glow shows as it would. Talking, the man stands before him a little to
// his left, beyond his furniture, and he is turned to the man as his owner turns him; looked at and talked to.
function standMaster(c) {
  const hz = plot.width / 2;
  const p = houseToWorld(plot, 0, hz + 3.4);
  const ground = terrainHeight(p.x, p.z);
  const body = buildMasterBody(master);
  const group = body.group;
  group.position.set(p.x, ground, p.z);
  group.rotation.y = plot.rotY;
  scene.add(group);
  // his station's furniture, where his post would stand it
  const kit = standStation(master);
  const post = new THREE.Group();
  post.position.copy(group.position);
  post.rotation.y = plot.rotY;
  post.add(state === 'knock' ? kit.face : kit.post);
  scene.add(post);
  // the man he talks with: 1.9 before him, 0.5 to his left
  const fwd = { x: Math.sin(plot.rotY), z: Math.cos(plot.rotY) };
  const left = { x: Math.cos(plot.rotY), z: -Math.sin(plot.rotY) };
  const manAt = { x: p.x + fwd.x * 1.9 + left.x * 0.5, z: p.z + fwd.z * 1.9 + left.z * 0.5 };
  const talking = state === 'talk';
  if (talking && q.get('man') !== '0') {
    const man = buildPlayerMesh();
    man.group.position.set(manAt.x, terrainHeight(manAt.x, manAt.z), manAt.z);
    man.group.rotation.y = Math.atan2(p.x - manAt.x, p.z - manAt.z);
    scene.add(man.group);
  }
  if (talking) group.rotation.y = Math.atan2(manAt.x - p.x, manAt.z - p.z);
  const eye = new THREE.Vector3(manAt.x, terrainHeight(manAt.x, manAt.z) + 1.45, manAt.z);
  const intent = state === 'knock' ? { chore: 'knock' } : { ...body[state] };
  if (talking) Object.assign(intent, { gaze: eye, speak: true });
  sky.update(0.016, group.position, new THREE.PerspectiveCamera()); // (the sky sets the night his glow reads)
  body.anim.reset(intent);
  const t = parseFloat(q.get('t') ?? '3');
  for (let s = 0; s < t - 1e-6; s += 1 / 60) body.anim.update(1 / 60, intent);
  group.updateMatrixWorld(true);
  report.height = +body.height.toFixed(3);
  report.night = +daylight.night.toFixed(2);
  let tris = 0;
  let meshes = 0;
  group.traverseVisible((o) => {
    if (o.isMesh) {
      meshes++;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    }
  });
  report.meshes = meshes;
  report.triangles = Math.round(tris);
  focus.set(p.x, ground, p.z);
  facing0 = group.rotation.y;
}

function standHer(c, floor) {
  // her places, as the game finds them
  const seat = c.marks.seat;
  const door = c.doors[0];
  const at = (u, v) => houseToWorld(plot, u, v);
  const hz = plot.width / 2;
  const rig = buildWoman();
  // as the game does (src/folk/flaxwife.js): the seat's height above the ground her feet are on, and she herself
  // stood `seatBack` before its middle — sitting, only her hips go back onto it
  const stood = at(seat.u, seat.v + 0.24);
  const anim = createWomanAnimator(rig, { seatHeight: floor + seat.y - terrainHeight(stood.x, stood.z), seed: 7 });
  report.seatHeight = +(floor + seat.y - terrainHeight(stood.x, stood.z)).toFixed(3);
  const seated = pose === 'sit' || pose === 'rest';
  let u = seat.u;
  let v = seat.v + anim.seatBack;
  let y = null;
  let facing = plot.rotY;
  if (pose === 'door') {
    u = door.at;
    v = hz - 0.18;
    y = floor + 0.012;
  } else if (!seated) {
    v = seat.v + anim.seatBack + (pose === 'walk' ? 0.3 : 0);
    if (pose === 'walk') {
      u = seat.u - 0.9;
      facing = plot.rotY - Math.PI / 2; // along her wall, toward her door
    }
  }
  const p = at(u, v);
  rig.group.position.set(p.x, y ?? terrainHeight(p.x, p.z), p.z);
  rig.group.rotation.y = facing;
  scene.add(rig.group);

  // the man she would be talking to
  const out = { x: Math.sin(plot.rotY), z: Math.cos(plot.rotY) };
  const manAt = { x: p.x + out.x * 2.1 + Math.cos(plot.rotY) * -0.5, z: p.z + out.z * 2.1 - Math.sin(plot.rotY) * -0.5 };
  if (q.get('man') !== '0') {
    const man = buildPlayerMesh();
    man.group.position.set(manAt.x, terrainHeight(manAt.x, manAt.z), manAt.z);
    man.group.rotation.y = Math.atan2(p.x - manAt.x, p.z - manAt.z);
    scene.add(man.group);
  }

  const intent = {
    seat: seated ? 1 : 0,
    sew: pose === 'sit',
    work: seated || pose === 'carry' || pose === 'walk',
    pace: pose === 'walk' ? 0.7 : 0, // (the bench poses her without moving her: in the game she measures her own going)
    gaze: q.get('gaze') ? { x: manAt.x, y: terrainHeight(manAt.x, manAt.z) + 1.3, z: manAt.z } : null,
    speak: !!q.get('speak'),
    light: daylight.night > 0.5 && !seated,
  };
  anim.reset(intent);
  if (q.get('thread')) anim.thread(); // she wants a new thread: by t=4 she is holding the needle up to the light
  const t = parseFloat(q.get('t') ?? '0');
  for (let s = 0; s < t - 1e-6; s += 1 / 60) anim.update(1 / 60, intent);
  rig.group.updateMatrixWorld(true);
  anim.headAt(focus);
  report.head = focus.toArray().map((n) => +n.toFixed(2));
  report.height = FIGURE.height;
  let tris = 0;
  let meshes = 0;
  const shown = (o) => o.visible && (!o.parent || o === rig.group || shown(o.parent)); // drawn: itself and all it hangs from
  rig.group.traverse((o) => {
    if (o.isMesh && shown(o)) {
      meshes++;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    }
  });
  report.meshes = meshes;
  report.triangles = Math.round(tris);
  focus.set(p.x, rig.group.position.y, p.z);
}

// bearing, elevation (degrees), distance, and the height looked at above her feet
// (a master talking is turned to the man, so his front is looked at from 35 degrees to his left, past the man's
// shoulder; knocking, the stone stands before him, so he is looked at from either side and from behind)
const MASTER_VIEWS = {
  idle: '0,6,3.2,0.85;-90,4,3.2,0.85;-40,12,3.2,0.85;150,8,3.2,0.85',
  talk: '35,6,3.2,0.9;-90,4,3.2,0.85;-40,12,3.2,0.85;150,8,3.2,0.85',
  knock: '-90,4,2.8,1.0;90,4,2.8,1.0;-140,8,2.8,1.0;-80,3,1.3,1.15',
};
const VIEWS = (q.get('views') || (master ? MASTER_VIEWS[state] || MASTER_VIEWS.idle : '25,8,3.0,0.75;-70,6,3.0,0.75;150,10,3.4,0.8;8,4,1.5,1.0'))
  .split(';')
  .map((s) => s.split(',').map(Number));
const camera = new THREE.PerspectiveCamera(50, W / 2 / (H / 2), 0.05, 1000);
const cols = VIEWS.length > 1 ? 2 : 1;
const rowsN = Math.ceil(VIEWS.length / cols);
renderer.setScissorTest(true);
VIEWS.forEach(([bearing, elev, dist, lookY = 0.8], i) => {
  const a = facing0 + (bearing * Math.PI) / 180;
  const e = (elev * Math.PI) / 180;
  camera.position.set(focus.x + Math.sin(a) * Math.cos(e) * dist, focus.y + lookY + Math.sin(e) * dist, focus.z + Math.cos(a) * Math.cos(e) * dist);
  camera.lookAt(focus.x, focus.y + lookY, focus.z);
  camera.aspect = W / cols / (H / rowsN);
  camera.updateProjectionMatrix();
  sky.update(0.016, focus, camera);
  const vw = W / cols;
  const vh = H / rowsN;
  const vx = (i % cols) * vw;
  const vy = H - (Math.floor(i / cols) + 1) * vh;
  renderer.setViewport(vx, vy, vw, vh);
  renderer.setScissor(vx, vy, vw, vh);
  renderer.render(scene, camera);
});

document.getElementById('tag').textContent = `${pose}  ${report.triangles ?? '?'} tris  ${report.meshes ?? '?'} meshes${report.errors.length ? '\n' + report.errors[0] : ''}`;
window.__bench = report;
