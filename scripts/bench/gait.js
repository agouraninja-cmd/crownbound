// The gait bench (a dev tool, not part of the game): one saddled horse driven over a plain gridded ground, and a
// contact sheet of him — a row a gait, frames spread evenly over one whole stride, seen from his side — stepped by
// hand at a fixed 1/60 s, never by the wall clock (the software renderer runs a few frames a second).
//   gait.html                          walk, trot, canter, gallop, a turn at the canter, a stop from the canter
//   ?rows=walk:1.8,trot:4.5             just these: a gait's name (only a label), a speed and (:1) a turn
//   &cols=6 &w=360 &h=240               frames a row, and each frame's size
//   &view=side|front|quarter|back|low   where the eye stands (his left side by default; low: at his hooves)
//   &seed=5
// Each row starts at the moment his left hind comes down, so the rows read alike. The grid is half a unit square:
// a hoof on the ground must not slide across it. window.__bench is the report (the rows, any errors) and
// window.__sheet the sheet's PNG, as a data URL.
import * as THREE from 'three';
import { buildHorse } from '../../src/scene/horse.js';

const q = new URLSearchParams(location.search);
const CW = +(q.get('w') ?? 360);
const CH = +(q.get('h') ?? 240);
const COLS = +(q.get('cols') ?? 6);
const SEED = +(q.get('seed') ?? 5);
const VIEW = q.get('view') || 'side';
const DT = 1 / 60;
const report = { rows: [], errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(CW, CH);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9cfe0);
scene.add(new THREE.HemisphereLight(0xdde8f0, 0x6a5a3a, 1.3));
const sun = new THREE.DirectionalLight(0xfff1dc, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 });
scene.add(sun, sun.target);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: 0x8f9a6c }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const grid = new THREE.GridHelper(400, 800, 0x4d5638, 0x6d7650);
grid.position.y = 0.002;
scene.add(grid);
const camera = new THREE.PerspectiveCamera(30, CW / CH, 0.1, 100);

// where the eye stands, in his own frame (+x his left), and what it looks at
const VIEWS = {
  side: { eye: [4.2, 0.85, 0.2], at: [0, 0.62, 0.15] },
  front: { eye: [0.4, 0.9, 4.4], at: [0, 0.65, 0] },
  quarter: { eye: [3.0, 1.1, 3.0], at: [0, 0.62, 0.1] },
  back: { eye: [-0.6, 1.0, -4.4], at: [0, 0.65, 0] },
  low: { eye: [2.2, 0.18, 0.1], at: [0, 0.2, 0.0] }, // down at his hooves, to see them meet the ground
};

const ROWS = q.get('rows')
  ? q.get('rows').split(',').map((r) => {
      const [label, v] = r.split(':');

      // label:speed or label:speed:turn (radians a second, from the second and a half on)
      const turn = +(r.split(':')[2] ?? 0);
      return { label, plan: (t) => ({ speed: +v * Math.min(1, t / 1.5), turn: t > 1.5 ? turn : 0 }), stride: true };
    })
  : [
      { label: 'walk 1.8', plan: (t) => ({ speed: 1.8 * Math.min(1, t / 1.5) }), stride: true },
      { label: 'trot 4.5', plan: (t) => ({ speed: 4.5 * Math.min(1, t / 1.5) }), stride: true },
      { label: 'canter 8.5', plan: (t) => ({ speed: 8.5 * Math.min(1, t / 1.5) }), stride: true },
      { label: 'gallop 13', plan: (t) => ({ speed: 13 * Math.min(1, t / 2) }), stride: true },
      { label: 'turning left at 7', plan: (t) => ({ speed: 7 * Math.min(1, t / 1.5), turn: t > 1.5 ? 1.1 : 0 }), stride: true, view: 'front' },
      // from the canter to a stand: slowing over a second and a third, frames at these seconds after it begins
      { label: 'stop from 8', plan: (t) => ({ speed: t < 3 ? 8 * Math.min(1, t / 1.5) : Math.max(0, 8 - (t - 3) * 6) }), at: [3.0, 3.5, 4.0, 4.5, 5.2, 7.0] },
    ];

const sheet = document.createElement('canvas');
sheet.width = CW * COLS;
sheet.height = CH * ROWS.length;
const ctx = sheet.getContext('2d');
ctx.fillStyle = '#222';
ctx.fillRect(0, 0, sheet.width, sheet.height);
document.body.appendChild(sheet);

const look = new THREE.Vector3();
function shoot(horse, view, col, row, label) {
  const g = horse.group;
  const V = VIEWS[view] || VIEWS.side;
  const toWorld = (p) => new THREE.Vector3(...p).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y).add(g.position);
  camera.position.copy(toWorld(V.eye));
  look.copy(toWorld(V.at));
  camera.lookAt(look);
  sun.position.copy(g.position).add(new THREE.Vector3(2.5, 6, 3));
  sun.target.position.copy(g.position);
  renderer.render(scene, camera);
  ctx.drawImage(renderer.domElement, col * CW, row * CH);
  ctx.font = '14px monospace';
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;
  ctx.strokeText(label, col * CW + 6, row * CH + 16);
  ctx.fillText(label, col * CW + 6, row * CH + 16);
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1;
  ctx.strokeRect(col * CW + 0.5, row * CH + 0.5, CW - 1, CH - 1);
}

function drive(horse, plan, t) {
  const { speed = 0, turn = 0 } = plan(t);
  const g = horse.group;
  g.rotation.y += turn * DT;
  g.position.x += Math.sin(g.rotation.y) * speed * DT;
  g.position.z += Math.cos(g.rotation.y) * speed * DT;
  horse.update(DT, { speed, turn });
}

try {
  for (let r = 0; r < ROWS.length; r++) {
    const row = ROWS[r];
    tag(`row ${r + 1} of ${ROWS.length}: ${row.label}`);
    const horse = buildHorse({ saddled: true, seed: SEED });
    horse.group.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    scene.add(horse.group);
    let t = 0;
    const step = () => {
      drive(horse, row.plan, t);
      t += DT;
    };
    if (row.stride) {
      // run on till he has settled into it, then time a stride by his left hind coming down twice
      while (t < 3.5) step();
      const lands = [];
      let was = horse.stance[3];
      while (lands.length < 2 && t < 12) {
        step();
        const now = horse.stance[3];
        if (now && !was) lands.push(t);
        was = now;
      }
      const period = lands[1] - lands[0];
      // the next landing, then a frame every period / COLS
      while (t < 30) {
        step();
        const now = horse.stance[3];
        if (now && !was) break;
        was = now;
      }
      const t0 = t;
      for (let c = 0; c < COLS; c++) {
        while (t < t0 + (period * c) / COLS - 1e-9) step();
        const st = horse.stance.map((d) => (d ? '▮' : '·')).join('');
        shoot(horse, row.view || VIEW, c, r, `${row.label}  ${(c / COLS).toFixed(2)}  ${st}`);
      }
      report.rows.push({ label: row.label, period: +period.toFixed(3), strides: +(1 / period).toFixed(2) });
    } else {
      for (let c = 0; c < row.at.length && c < COLS; c++) {
        while (t < row.at[c] - 1e-9) step();
        const st = horse.stance.map((d) => (d ? '▮' : '·')).join('');
        shoot(horse, row.view || VIEW, c, r, `${row.label}  t ${row.at[c].toFixed(1)}  ${st}`);
      }
      report.rows.push({ label: row.label });
    }
    scene.remove(horse.group);
  }
  tag('');
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__sheet = sheet.toDataURL('image/png');
window.__bench = report;
