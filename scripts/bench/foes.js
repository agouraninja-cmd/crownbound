// The foe bench (a dev tool, not part of the game): one kind of foe from
// src/combat/foeMesh.js, set out as a sheet — a picture to each state its
// owner can ask of it — with the player's figure beside the first for scale.
// It drives a foe exactly as the game will: buildFoe(), then update(dt, s).
//   foes.html?kind=wolf            wolf · alpha · boar · bandit · chief · militia
//   &look=1 &seed=7                 the look and the seed handed to buildFoe
//   &seq=attack                     instead of the sheet of states, one motion in nine moments:
//                                   walk · run · windup · attack · hurt · dead · ease · turn
//   &view=side                      quarter (default) · side · front · back · rear · top, or
//                                   bearing,elev,dist,lookY — degrees round from its front toward its left,
//                                   degrees up, distance, the look's height
//   &zoom=1.4                       nearer (over 1) or further
//   &speed=3                        walk / run: the speed asked of it (default: the kind's own)
//   &step=0.05                      walk / run / ease: seconds between two pictures
//   &cells=0,4,6                    only these of the nine
//   &marks=1                        its collision circle, its reach and its height drawn in
//   &man=0                          leave the player's figure out
//   &night=1                        by moonlight
//   &flash=1                        each photographed in its hit flash
// window.__bench is the report: radius / height / reach as the foe gives them, its triangles and meshes (alive,
// and lying dead), what each picture measured (its box, any NaN in a joint), how far its feet slide on the
// ground at a walk and a run, and any error.
import * as THREE from 'three';
import { buildFoe, FOE_KINDS } from '../../src/combat/foeMesh.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const kind = q.get('kind') || 'wolf';
const look = parseInt(q.get('look') ?? '0', 10);
const seed = parseInt(q.get('seed') ?? '1', 10);
const seq = q.get('seq');
const W = 1600;
const H = 1200;
const DT = 1 / 60;

const MAN = ['bandit', 'chief', 'militia'].includes(kind);
const RUN = { wolf: 6.5, alpha: 6.5, boar: 9, bandit: 4.5, chief: 4.5, militia: 4.5 }[kind] ?? 5;
const PROWL = 1.2;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; // as the game's renderer is set (main.js)
document.body.appendChild(renderer.domElement);

// the game's own daylight (sky.js, the day's row of LOOKS) — or its night
const night = q.get('night') === '1';
const scene = new THREE.Scene();
scene.background = new THREE.Color(night ? 0x0e1836 : 0x93bcdc);
scene.add(night ? new THREE.HemisphereLight(0x5a74b8, 0x262a44, 0.78) : new THREE.HemisphereLight(0xcfe3f6, 0xa98c60, 1.55));
const sun = night ? new THREE.DirectionalLight(0xa8bcf0, 1.2) : new THREE.DirectionalLight(0xffe0aa, 3.0);
sun.position.set(-3.5, 7, 4.5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 30 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.035;
scene.add(sun);
{
  // grass, with a line every half pace (the bolder ones a whole pace apart)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshLambertMaterial({ color: 0x6f9548 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const lines = [];
  for (let i = -12; i <= 12; i++) {
    const w = i % 2 ? 0.006 : 0.012;
    lines.push(new THREE.BoxGeometry(12, 0.002, w).translate(0, 0.002, i * 0.5), new THREE.BoxGeometry(w, 0.002, 12).translate(i * 0.5, 0.002, 0));
  }
  for (const g of lines) scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x5f8540 })));
}

const report = { kind, look, seed, errors: [], cells: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);
const r2 = (v) => +v.toFixed(3);

// ---------- driving a foe ----------
// run it for `seconds`: s is the state asked of it, or (seconds so far, 0…1 of the way) → that state
function run(foe, seconds, s) {
  const n = Math.max(1, Math.round(seconds / DT));
  for (let i = 1; i <= n; i++) foe.update(DT, typeof s === 'function' ? s(i * DT, i / n) : s);
}
const fresh = () => buildFoe(kind, { seed, look });
const ALERT = { alert: true };
// brought to its guard, as it would be before any blow
function roused(seconds = 1.2) {
  const foe = fresh();
  run(foe, seconds, ALERT);
  return foe;
}
const speedAsked = (d) => parseFloat(q.get('speed') ?? String(d));

const STATES = [
  ['at ease', () => { const f = fresh(); run(f, 3.2, {}); return f; }],
  ['alert', () => roused(2)],
  ...[0, 1, 2].map((i) => [`run ${RUN} · ${'abc'[i]}`, () => { const f = roused(0.3); run(f, 1.2 + i * (MAN ? 0.125 : kind === 'boar' ? 0.07 : 0.098), { alert: true, speed: speedAsked(RUN) }); return f; }]),
  ['windup', () => { const f = roused(); run(f, 0.5, (t, k) => ({ alert: true, windup: k })); run(f, 0.45, { alert: true, windup: 1 }); return f; }],
  ['attack 0.5', () => struck(0.5)],
  ['hurt', () => { const f = roused(); run(f, 0.05, { alert: true, hurt: 1 }); return f; }],
  ['dead', () => { const f = roused(); run(f, 0.8, (t, k) => ({ dead: k })); run(f, 1.0, { dead: 1 }); return f; }],
];
// wound up, and then through its blow as far as `a`, the whole blow lasting 0.55 s
function struck(a) {
  const f = roused();
  run(f, 0.4, (t, k) => ({ alert: true, windup: k }));
  run(f, 0.3, { alert: true, windup: 1 });
  if (a > 0) run(f, a * 0.55, (t, k) => ({ alert: true, attack: k * a }));
  else f.update(DT, { alert: true, attack: 0 });
  return f;
}
const nine = (fn) => Array.from({ length: 9 }, (_, i) => fn(i));
const SEQS = {
  walk: () => nine((i) => [`walk ${speedAsked(PROWL)} +${(i * parseFloat(q.get('step') ?? '0.075')).toFixed(2)}s`, () => { const f = fresh(); run(f, 2 + i * parseFloat(q.get('step') ?? '0.075'), { speed: speedAsked(PROWL), alert: q.get('alert') === '1' }); return f; }]),
  run: () => nine((i) => [`run ${speedAsked(RUN)} +${(i * parseFloat(q.get('step') ?? '0.04')).toFixed(2)}s`, () => { const f = roused(0.3); run(f, 1.2 + i * parseFloat(q.get('step') ?? '0.04'), { alert: true, speed: speedAsked(RUN) }); return f; }]),
  windup: () => nine((i) => [`windup ${i < 5 ? (i / 4).toFixed(2) : `1 +${((i - 4) * 0.2).toFixed(1)}s`}`, () => { const f = roused(); run(f, 0.5 * Math.min(1, i / 4) + 1e-3, (t, k) => ({ alert: true, windup: k * Math.min(1, i / 4) })); if (i > 4) run(f, (i - 4) * 0.2, { alert: true, windup: 1 }); return f; }]),
  attack: () => [0, 0.12, 0.25, 0.38, 0.5, 0.6, 0.72, 0.86, 1].map((a) => [`attack ${a}`, () => struck(a)]),
  // a blow with no telegraph before it, as an owner may ask
  snap: () => [0, 0.12, 0.25, 0.38, 0.5, 0.6, 0.72, 0.86, 1].map((a) => [`attack ${a} (no windup)`, () => { const f = roused(); run(f, Math.max(DT, a * 0.55), (t, k) => ({ alert: true, attack: k * a })); return f; }]),
  hurt: () => [1, 0.85, 0.7, 0.55, 0.4, 0.25, 0.12, 0.05, 0].map((h, i) => [`hurt ${h}`, () => { const f = roused(); run(f, 0.02 + i * 0.05, (t, k) => ({ alert: true, hurt: 1 + (h - 1) * k })); return f; }]),
  dead: () => [0.1, 0.2, 0.32, 0.45, 0.6, 0.75, 0.9, 1, 1.01].map((d) => [d > 1 ? 'dead 1 +1.5s' : `dead ${d}`, () => { const f = roused(); run(f, 0.8 * Math.min(1, d), (t, k) => ({ dead: k * Math.min(1, d) })); if (d > 1) run(f, 1.5, { dead: 1 }); return f; }]),
  ease: () => nine((i) => [`at ease +${(i * parseFloat(q.get('step') ?? '0.9')).toFixed(1)}s`, () => { const f = fresh(); run(f, 0.5 + i * parseFloat(q.get('step') ?? '0.9'), {}); return f; }]),
  // turned by its owner as it goes (the owner turns the group; the body may lean to it)
  turn: () => nine((i) => [`turning ${((i - 4) * 0.6).toFixed(1)} rad/s`, () => { const f = roused(0.3); let a = 0; for (let n = 0; n < 90; n++) { a += (i - 4) * 0.6 * DT; f.group.rotation.y = a; f.update(DT, { alert: true, speed: speedAsked(PROWL * 2) }); } f.group.rotation.y = 0; return f; }]),
};

// ---------- what a picture measures ----------
const shown = (o, root) => {
  for (let p = o; p && p !== root.parent; p = p.parent) if (!p.visible) return false;
  return true;
};
function measure(foe) {
  const root = foe.group;
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const b = new THREE.Box3();
  let tris = 0;
  let meshes = 0;
  let nan = false;
  root.traverse((o) => {
    if (![o.position.x, o.position.y, o.position.z, o.quaternion.x, o.quaternion.y, o.quaternion.z, o.quaternion.w, o.scale.x, o.scale.y, o.scale.z].every(Number.isFinite)) nan = true;
    if (!o.isMesh || !shown(o, root)) return;
    meshes++;
    tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    if (o.isSkinnedMesh) {
      o.computeBoundingBox();
      b.copy(o.boundingBox);
    } else {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      b.copy(o.geometry.boundingBox);
    }
    box.union(b.applyMatrix4(o.matrixWorld));
  });
  if (![box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z].every(Number.isFinite)) nan = true;
  return { tris, meshes, nan, min: box.min.toArray().map(r2), max: box.max.toArray().map(r2) };
}

// How far its feet slide: the foe is carried over the ground at `speed` as its owner would carry it, and every
// point of it that is down on the ground (the lowest of each foot's bone) is watched: what it moves along the
// ground while it is down, against the ground covered. 0 is a foot that keeps its place.
function slide(speed) {
  const foe = roused(0.2);
  const feet = [];
  foe.group.traverse((o) => {
    if (o.userData.sole) feet.push({ o, at: new THREE.Vector3(...o.userData.sole), was: null, p: new THREE.Vector3() });
  });
  if (!feet.length) return null;
  let slid = 0;
  let down = 0;
  let z = 0;
  const steps = 240;
  for (let i = 0; i < steps + 60; i++) {
    z += speed * DT;
    foe.group.position.z = z;
    foe.update(DT, { alert: true, speed });
    foe.group.updateMatrixWorld(true);
    for (const f of feet) {
      f.p.copy(f.at).applyMatrix4(f.o.matrixWorld);
      const on = f.p.y < 0.02;
      if (i >= 60 && on && f.was) {
        slid += Math.hypot(f.p.x - f.was.x, f.p.z - f.was.z);
        down++;
      }
      f.was = on ? (f.was ?? new THREE.Vector3()).copy(f.p) : null;
    }
  }
  // (of the ground covered in the steps a foot was down)
  return down ? r2(slid / (down * speed * DT)) : null;
}

// ---------- the sheet ----------
const VIEWS = {
  quarter: [-48, 11, 1, 0],
  side: [-90, 4, 1, 0],
  left: [90, 4, 1, 0],
  front: [0, 6, 1, 0],
  back: [180, 8, 1, 0],
  rear: [140, 14, 1, 0],
  top: [-90, 78, 1.1, 0],
};
try {
  if (!FOE_KINDS.includes(kind)) throw new Error(`no kind "${kind}" — try ${FOE_KINDS.join(', ')}`);
  if (seq && !SEQS[seq]) throw new Error(`no seq "${seq}" — try ${Object.keys(SEQS).join(', ')}`);
  let cells = seq ? SEQS[seq]() : STATES;
  if (q.get('cells')) cells = q.get('cells').split(',').map((i) => cells[parseInt(i, 10)]).filter(Boolean);
  const cols = cells.length <= 1 ? 1 : cells.length <= 4 ? 2 : 3;
  const rows = Math.ceil(cells.length / cols);
  const vw = W / cols;
  const vh = H / rows;

  const first = fresh();
  Object.assign(report, { radius: first.radius, height: first.height, reach: first.reach });
  const view = q.get('view') || 'quarter';
  const [bearing, elev, far, lookY] = VIEWS[view] ?? view.split(',').map(Number);
  // far enough to hold a man of 1.55 and all its length, whichever is the more
  const span = MAN ? 3.5 : Math.max(2.3, first.radius * 5.2);
  const dist = (span / 0.7) * far / parseFloat(q.get('zoom') ?? '1');
  const camera = new THREE.PerspectiveCamera(30, vw / vh, 0.05, 200);
  const a = (bearing * Math.PI) / 180;
  const e = (elev * Math.PI) / 180;
  const at = new THREE.Vector3(0, (MAN ? 0.86 : 0.62) + (lookY || 0), 0);
  camera.position.set(at.x + Math.sin(a) * Math.cos(e) * dist, at.y + Math.sin(e) * dist, at.z + Math.cos(a) * Math.cos(e) * dist);
  camera.lookAt(at);

  const man = buildPlayerMesh();
  man.group.position.set(first.radius + 0.62, 0, -0.15);
  const marks = new THREE.Group();
  if (q.get('marks') === '1') {
    const line = new THREE.MeshBasicMaterial({ color: 0xffe14a });
    const ring = new THREE.Mesh(new THREE.RingGeometry(first.radius - 0.012, first.radius + 0.012, 40), line);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.006;
    const reach = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.004, 0.02), new THREE.MeshBasicMaterial({ color: 0xff5039 }));
    reach.position.set(0, 0.006, first.reach);
    const tall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.012, 0.012), line);
    tall.position.set(0, first.height, 0);
    marks.add(ring, reach, tall);
  }
  scene.add(marks);

  renderer.setScissorTest(true);
  cells.forEach(([name, make], i) => {
    const foe = make();
    const m = measure(foe);
    if (m.nan) report.nan = true;
    report.cells.push({ name, ...m });
    if (!seq && name === 'at ease') Object.assign(report, { triangles: m.tris, meshes: m.meshes });
    if (!seq && name === 'dead') report.deadMeshes = m.meshes;
    scene.add(foe.group);
    if (q.get('flash') === '1') foe.flash(); // photographed in its hit flash
    const withMan = i === 0 && q.get('man') !== '0';
    if (withMan) scene.add(man.group);
    const col = i % cols;
    const row = Math.floor(i / cols);
    renderer.setViewport(col * vw, H - (row + 1) * vh, vw, vh);
    renderer.setScissor(col * vw, H - (row + 1) * vh, vw, vh);
    renderer.render(scene, camera);
    scene.remove(foe.group);
    if (withMan) scene.remove(man.group);
    const cap = document.createElement('div');
    cap.className = 'cap';
    cap.style.left = `${col * vw}px`;
    cap.style.top = `${row * vh}px`;
    cap.textContent = `${name}${m.nan ? '  NaN!' : ''}`;
    document.body.appendChild(cap);
  });
  if (!seq) {
    report.slide = { walk: slide(PROWL), run: slide(RUN) };
    // one flashed, to see that it does and that it comes back
    const f = roused(0.2);
    f.flash();
    report.flashed = true;
  }
  tag(`${kind}${look ? ` look ${look}` : ''} seed ${seed} · ${seq ?? 'states'} · ${view} · radius ${first.radius}  height ${first.height}  reach ${first.reach}` + (report.triangles ? ` · ${report.triangles} triangles in ${report.meshes} mesh${report.meshes === 1 ? '' : 'es'}` : '') + (report.nan ? ' · NaN!' : ''));
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;
