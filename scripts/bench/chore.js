// The chore bench (a dev tool, not part of the game): one of the householders'
// figures at a chore (src/folk/chores.js), its round set out left to right —
// a row to a chore, a picture to each moment of it.
//   chore.html?chores=hoe,dig      the chores, a row each (default: all that fit the figure)
//   &who=man|woman                 whose body (default man)
//   &n=6                           moments of the round, left to right
//   &view=side|front|quarter       where the eye stands (default quarter: before him, to his right)
//   &block=0.75,0.45               a block standing that far before him, that high (something to work at)
//   &skin=0                        leave the figure in its joints (default: one skinned mesh, as the game draws it)
//   &seat=0.385                    for a seated chore: the seat's height
//   &look={"head":"hat"}           the look (JSON: MAN_LOOK / WOMAN_LOOK keys) · &size=1.05 · &stoop=0.2
// One of the four masters instead (src/ascent/bodies.js — his own rig, dress, size and stoop, as the game builds him):
//   &master=idonea                 warin · idonea · gervase · basilia: a row to each of his intents (default idle,talk)
//   &rows=idle,talk                …or name them (a chore's name is a row of that chore)
//   &furniture=1                   what his station wants, stood where bodies.js's STATIONS say (a lectern, a table and
//                                  the work on it, a brazier; with the knock, the face he knocks on)
//   &night=1                       after dark (daylight.night = 1): his lantern's or his flame's glow shows
//   &zoom=2&at=1.0                 closer (the lens's zoom), looking at that height
import * as THREE from 'three';
import { buildWoman, createWomanAnimator, FIGURE } from '../../src/folk/figure.js';
import { buildMan, createManAnimator, MAN } from '../../src/folk/man.js';
import { createChores, CHORE_NAMES, choreIs } from '../../src/folk/chores.js';
import { skinFigure } from '../../src/folk/skin.js';
import { buildMasterBody } from '../../src/ascent/bodies.js';
import { standStation } from './chore.stations.js';
import { daylight } from '../../src/scene/daylight.js';

const q = new URLSearchParams(location.search);
const master = q.get('master');
const who = master ?? (q.get('who') === 'woman' ? 'woman' : 'man');
const names = master
  ? (q.get('rows') || q.get('chores') || 'idle,talk').split(',').filter((n) => n === 'idle' || n === 'talk' || choreIs(n))
  : (q.get('chores') || CHORE_NAMES.join(',')).split(',').filter((n) => choreIs(n));
if (q.get('night')) daylight.night = 1;
const N = parseInt(q.get('n') ?? '6', 10);
const view = q.get('view') || 'quarter';
const W = 1600;
const H = Math.min(1200, Math.max(300, names.length * 300));

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fb8c8);
scene.add(new THREE.HemisphereLight(0xdfe9f2, 0x6a5a40, 1.5));
const sun = new THREE.DirectionalLight(0xfff0d8, 2.2);
sun.position.set(3, 6, 4);
sun.castShadow = true;
sun.shadow.camera.left = sun.shadow.camera.bottom = -3;
sun.shadow.camera.right = sun.shadow.camera.top = 3;
scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshLambertMaterial({ color: 0x7c9a54 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
// a line on the ground every half pace before him
for (let i = 1; i <= 4; i++) {
  const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.004, 0.012), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffffff : 0xffe14a }));
  l.position.set(0, 0.003, i * 0.25);
  scene.add(l);
}
const block = q.get('block');
if (block) {
  const [d, h] = block.split(',').map(Number);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, 0.4), new THREE.MeshLambertMaterial({ color: 0x8a6d43 }));
  b.position.set(0, h / 2, d + 0.2);
  b.castShadow = true;
  scene.add(b);
}

const report = { who, names, errors: [] };
try {
  const look = JSON.parse(q.get('look') || '{}');
  let rig, anim;
  let body = null;
  let furniture = null;
  if (master) {
    body = buildMasterBody(master);
    ({ rig, anim } = body);
    scene.add(rig.group);
    report.skinned = !!rig.skin;
    report.height = +body.height.toFixed(3);
    if (q.get('furniture')) {
      furniture = standStation(master);
      scene.add(furniture.post, furniture.face);
    }
  } else {
    rig = who === 'woman' ? buildWoman(look) : buildMan(look);
    const D = who === 'woman' ? { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm } : { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm };
    const chores = createChores(rig, D);
    const opts = { chores, seed: 7, stoop: parseFloat(q.get('stoop') ?? '0'), seatHeight: parseFloat(q.get('seat') ?? (who === 'woman' ? '0.243' : '0.385')) };
    anim = who === 'woman' ? createWomanAnimator(rig, opts) : createManAnimator(rig, opts);
    rig.group.scale.setScalar(parseFloat(q.get('size') ?? '1'));
    scene.add(rig.group);
    rig.group.updateMatrixWorld(true);
    if (q.get('skin') !== '0') report.skinned = !!skinFigure(rig.group, rig.cloth);
  }
  let meshes = 0;
  rig.group.traverse((o) => {
    let shown = o.isMesh;
    for (let p = o; p && shown; p = p.parent) shown = p.visible;
    if (shown) meshes++;
  });
  report.meshes = meshes;

  const camera = new THREE.PerspectiveCamera(32 / parseFloat(q.get('zoom') ?? '1'), W / N / (H / names.length), 0.05, 100);
  const eye = { side: [-4.2, 1.0, 0.25], front: [0, 1.0, 4.4], quarter: [-2.6, 1.3, 3.4], back: [0, 1.1, -4.4], left: [4.2, 1.0, 0.25] }[view] ?? [-2.6, 1.3, 3.4];
  camera.position.set(...eye);
  camera.lookAt(0, parseFloat(q.get('at') ?? '0.72'), 0.25);
  renderer.setScissorTest(true);
  names.forEach((name, row) => {
    // a master's row is one of his intents (or a chore), played as his owner plays it
    const intent = body && (name === 'idle' || name === 'talk') ? { ...body[name] } : { chore: name, seat: choreIs(name).seated ? 1 : 0 };
    const def = choreIs(intent.chore) ?? { period: 4 };
    if (furniture) {
      furniture.post.visible = name !== 'knock';
      furniture.face.visible = name === 'knock';
    }
    anim.reset(intent);
    for (let col = 0; col < N; col++) {
      // on to this moment of the round (the chore's own clock: it runs only while he is at it)
      const until = (col / N) * def.period;
      for (let s = col ? ((col - 1) / N) * def.period : 0; s < until - 1e-6; s += 1 / 120) anim.update(1 / 120, intent);
      rig.group.updateMatrixWorld(true);
      const vw = W / N;
      const vh = H / names.length;
      renderer.setViewport(col * vw, H - (row + 1) * vh, vw, vh);
      renderer.setScissor(col * vw, H - (row + 1) * vh, vw, vh);
      renderer.render(scene, camera);
    }
  });
} catch (err) {
  report.errors.push(String(err.stack || err));
}
document.getElementById('tag').textContent = `${who}: ${names.join(' · ')}${report.errors.length ? '\n' + report.errors[0] : ''}`;
window.__bench = report;
