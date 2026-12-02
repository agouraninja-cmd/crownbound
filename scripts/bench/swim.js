// The swim bench (a dev tool, not part of the game): the player's real figure,
// body and animator (src/player/) in a small pond of their own — a deep round
// pool under a diving rock, a block to climb out onto, a shallow stream to
// wade — driven by key presses and photographed from four sides in one pose.
//   swim.html?pose=tread     treading water in the middle (also: breast · crawl · under · wade · dive ·
//                             entry · hoist · slung · slungwalk)
//   &ph=0.4                  breast / crawl: the moment of the stroke to stop at (0..1)
//   &k=0.5                   hoist: how far through the climb out
//   &y=3.5                   dive: the height of his feet to stop at, falling
//   &tier=1                  slung: the weapon (0 stick · 1 cudgel · 2 quarterstaff)
//   &water=0                 leave the water's surface out, to see the limbs under it
//   &views=bearing,elev,dist,lookY;…   four views: degrees round from his front toward his left, degrees up,
//                             distance, and the look's height above his waist
// window.__bench is the report: his state (mode, tilt, lift, flags), the lowest of his figure against the
// bottom and the top of his head against the surface, and any NaN.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { createPlayer } from '../../src/player/player.js';

const q = new URLSearchParams(location.search);
const pose = q.get('pose') || 'tread';
const W = 1600;
const H = 1000;
const DT = 1 / 60;
const SURF = -0.4;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const report = { pose, errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

// ---------- the pond ----------
const smooth = (x, a, b) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const inStream = (x, z) => Math.abs(z) < 2 && x > -17 && x < -8;
function bedAt(x, z) {
  const pond = -4.4 + 4.4 * smooth(Math.hypot(x, z), 5, 9.5);
  return inStream(x, z) ? Math.min(pond, -1.0) : pond;
}
const slabs = [
  { minX: 6, maxX: 9, minZ: -1.5, maxZ: 1.5, y: 7.5 }, // the diving rock
  { minX: -4.6, maxX: -3, minZ: 2.5, maxZ: 4.5, y: 0.3 }, // the block to climb out onto
];
function groundAt(x, z, fromY = Infinity) {
  let best = bedAt(x, z);
  for (const s of slabs) {
    if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
    if (s.y <= fromY + 0.45 && s.y > best) best = s.y;
  }
  return best;
}
const waterAt = (x, z) => (Math.hypot(x, z) < 9.6 || inStream(x, z) ? SURF : null);
const colliders = slabs.map((s) => ({ minX: s.minX, maxX: s.maxX, minZ: s.minZ, maxZ: s.maxZ, y0: -4.4, y1: s.y }));

const clock = () => {
  const d = new Date(2026, 5, 1);
  d.setHours(13, 0, 0, 0);
  return d;
};
const scene = new THREE.Scene();
const sky = createSky(scene, clock);

// the land and the bottom: faceted, mud and sand under the water, grass above it
{
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  const S = 0.5;
  const R = 20;
  for (let i = -R / S; i < R / S; i++) {
    for (let j = -R / S; j < R / S; j++) {
      for (const tri of [[[0, 0], [0, 1], [1, 0]], [[1, 0], [0, 1], [1, 1]]]) {
        const cx = (i + 0.5) * S;
        const cz = (j + 0.5) * S;
        const h = bedAt(cx, cz);
        if (h < SURF - 0.05) c.setRGB(0.52, 0.46, 0.33).multiplyScalar(0.75 + 0.25 * smooth(h, -4.4, SURF));
        else if (h < SURF + 0.25) c.setRGB(0.66, 0.6, 0.44);
        else c.setRGB(0.36, 0.52, 0.24);
        c.multiplyScalar(0.94 + ((i * 31 + j * 17) % 7) * 0.012);
        for (const [a, b] of tri) {
          const x = (i + a) * S;
          const z = (j + b) * S;
          pos.push(x, bedAt(x, z), z);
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
// the rock and the block, stone
for (const s of slabs) {
  const h = s.y + 4.4;
  const box = new THREE.Mesh(new THREE.BoxGeometry(s.maxX - s.minX, h, s.maxZ - s.minZ), new THREE.MeshLambertMaterial({ color: 0xb7a07a, flatShading: true }));
  box.position.set((s.minX + s.maxX) / 2, s.y - h / 2, (s.minZ + s.maxZ) / 2);
  box.castShadow = box.receiveShadow = true;
  scene.add(box);
}
// the water's surface
if (q.get('water') !== '0') {
  const mat = new THREE.MeshLambertMaterial({ color: 0x3f86a0, transparent: true, opacity: 0.5, depthWrite: false });
  const pool = new THREE.Mesh(new THREE.CircleGeometry(9.6, 48), mat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = SURF;
  const stream = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), mat);
  stream.rotation.x = -Math.PI / 2;
  stream.position.set(-12.5, SURF - 0.002, 0);
  scene.add(pool, stream);
}

// ---------- the man ----------
const p = createPlayer(scene, { x: 0, z: -12 });
p.groundAt = groundAt;
p.waterAt = waterAt;
p.ledges = true;
p.bound = { x: 0, z: 0, r: 30 };
p.trySpend = () => true;
const splashes = [];
p.onSplash = (x, y, z, size) => splashes.push(+size.toFixed(2));
const press = (code) => window.dispatchEvent(new KeyboardEvent('keydown', { code }));
const release = (code) => window.dispatchEvent(new KeyboardEvent('keyup', { code }));
let nan = false;
// step the world: `seconds` at most, the camera's yaw `yaw` (it says which way the keys push), until `stop()`
function run(seconds, yaw = 0, stop = null) {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    p.update(DT, yaw, colliders);
    if (![p.pos.x, p.pos.y, p.pos.z, p.mesh.roller.rotation.x, p.mesh.legs[0].shin.rotation.x, p.mesh.arms[0].upper.quaternion.w].every(Number.isFinite)) nan = true;
    if (stop?.()) return true;
  }
  return false;
}
// put him in deep water at (x, z) facing (fx, fz), and let him float up
function afloat(x, z, fx, fz) {
  p.respawn(x, z);
  p.faceToward(fx, fz);
  run(3);
}
const NORTH = Math.PI; // a camera yaw that has W push him toward +z
const WEST = Math.PI / 2; // ...toward -x
const EAST = -Math.PI / 2; // ...toward +x
const phaseAt = (want) => () => Math.abs(((p.strokePhase - want + 1.5) % 1) - 0.5) < 0.012;

const poses = {
  tread() {
    afloat(0, -2, 0, 5);
    run(1.3);
  },
  breast() {
    afloat(0, -5, 0, 5);
    press('KeyW');
    run(2.2, NORTH);
    run(2, NORTH, phaseAt(parseFloat(q.get('ph') ?? '0.2')));
  },
  crawl() {
    afloat(0, -5, 0, 5);
    press('ShiftLeft');
    press('KeyW');
    run(2.2, NORTH);
    run(2, NORTH, phaseAt(parseFloat(q.get('ph') ?? '0.15')));
  },
  under() {
    afloat(0, -4, 0, 5);
    press('KeyC');
    press('KeyW');
    run(2.2, NORTH);
  },
  wade() {
    p.respawn(-16, 0);
    p.faceToward(0, 0);
    press('KeyW');
    run(1.0, EAST);
    run(1, EAST, () => p.mesh.legs[0].shin.rotation.x > 1.0); // a knee up out of the water
  },
  dive() {
    p.respawn(8.7, 0);
    p.faceToward(0, 0);
    press('KeyW');
    run(1.5, WEST, () => p.airborne);
    release('KeyW');
    run(2, WEST, () => p.airborne && p.pos.y < parseFloat(q.get('y') ?? '3.5'));
  },
  entry() {
    p.respawn(8.7, 0);
    p.faceToward(0, 0);
    press('KeyW');
    run(1.5, WEST, () => p.airborne);
    release('KeyW');
    run(3, WEST, () => p.swimming && p.pos.y < -1.6);
  },
  hoist() {
    afloat(-3.8, 0.8, -3.8, 5);
    press('KeyW');
    run(3, NORTH, () => p.pos.z > 1.9 && p.vel.length() < 0.2);
    release('KeyW');
    run(0.3);
    press('Space');
    run(0.05);
    release('Space');
    run(2, 0, () => !p.hoist || p.hoist.t >= parseFloat(q.get('k') ?? '0.5'));
  },
  slung() {
    p.peaceful = true;
    p.setWeaponTier(parseInt(q.get('tier') ?? '0', 10));
    p.respawn(0, -12);
    p.faceToward(0, -6);
    run(2);
  },
  slungwalk() {
    p.peaceful = true;
    p.setWeaponTier(parseInt(q.get('tier') ?? '0', 10));
    p.respawn(-3, -14);
    p.faceToward(10, -14);
    press('KeyW');
    run(1.2, EAST);
  },
};

try {
  if (!poses[pose]) throw new Error(`no pose "${pose}" — try ${Object.keys(poses).join(', ')}`);
  poses[pose]();
  // what to say of him
  p.mesh.group.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(p.mesh.group);
  const head = new THREE.Vector3();
  p.mesh.head.getWorldPosition(head);
  Object.assign(report, {
    mode: p.mode,
    swimming: p.swimming,
    wading: p.wading,
    under: p.under,
    diving: p.diving,
    pos: [p.pos.x, p.pos.y, p.pos.z].map((v) => +v.toFixed(2)),
    tilt: +p.tilt.toFixed(2),
    lift: +p.lift.toFixed(2),
    float01: +p.float01.toFixed(2),
    phase: +p.strokePhase.toFixed(2),
    depth: +p.depth.toFixed(2),
    headTopOverSurface: +(head.y + 0.34 - SURF).toFixed(2),
    lowestOverBed: +(box.min.y - bedAt(p.pos.x, p.pos.z)).toFixed(2),
    weaponOn: p.mesh.weapon.parent === p.mesh.back ? 'back' : p.mesh.weapon.parent === p.mesh.slot ? 'hand' : 'elsewhere',
    splashes,
    nan,
  });

  // four views about him
  const focus = new THREE.Vector3();
  p.mesh.roller.getWorldPosition(focus);
  const VIEWS = (q.get('views') || '90,8,4,0.1;30,14,4,0.1;-90,8,4,0.1;180,30,4.4,0.1').split(';').map((s) => s.split(',').map(Number));
  const camera = new THREE.PerspectiveCamera(42, W / H, 0.05, 1000);
  renderer.setScissorTest(true);
  VIEWS.forEach(([bearing, elev, dist, lookY], i) => {
    const a = p.facing + (bearing * Math.PI) / 180;
    const e = (elev * Math.PI) / 180;
    const look = focus.clone().setY(focus.y + lookY);
    camera.position.set(look.x + Math.sin(a) * Math.cos(e) * dist, look.y + Math.sin(e) * dist, look.z + Math.cos(a) * Math.cos(e) * dist);
    camera.lookAt(look);
    camera.aspect = W / 2 / (H / 2);
    camera.updateProjectionMatrix();
    sky.update(0.016, focus, camera);
    const vx = (i % 2) * (W / 2);
    const vy = H - (Math.floor(i / 2) + 1) * (H / 2);
    renderer.setViewport(vx, vy, W / 2, H / 2);
    renderer.setScissor(vx, vy, W / 2, H / 2);
    renderer.render(scene, camera);
  });
  tag(`${pose}  mode ${report.mode}  tilt ${report.tilt}  lift ${report.lift}  phase ${report.phase}  head +${report.headTopOverSurface} over the surface  lowest +${report.lowestOverBed} over the bed  weapon: ${report.weaponOn}${nan ? '  NaN!' : ''}`);
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;
