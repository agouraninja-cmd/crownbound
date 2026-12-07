// The townsfolk bench (a dev tool, not part of the game): Martia's people (src/scene/martia/townfolk.js) on plain
// ground under the game's own sky, a panel a subject, each played for its own seconds before the picture.
// Owner: PEOPLE (folk). Photographed by scripts/bench/folk-martia.mjs.
//   folk-martia.html?view=lineup      every kind, from the front (seed 11)
//                         lineup34    every kind, three-quarter
//                         variety     knights and artificers of seven seeds: devices, brass, faces
//                         chores      each chore mid-motion; the spar is two knights face to face
//                         gestures    each gesture mid-motion, standing
//                         seated      each gesture mid-motion, seated; the judges writing
//                         walk        the waiter walking with a dish (1.3) and a tray borne high (1.5), man and woman
//                         riders      four riders at a gallop; one close; one at a walk
//                         diners      a table of four diners eating; a man and a woman on a stool 0.46 high, side on
//   &hour=13                          the hour the sky keeps
// Sets window.__bench = { view, panels, triangles, errors } when the picture is drawn.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { KINDS, SEAT_H, CHORES, person, walker, rider, bout } from '../../src/scene/martia/townfolk.js';

const q = new URLSearchParams(location.search);
const view = q.get('view') || 'lineup';
const hour = parseFloat(q.get('hour') ?? '13');
const W = 1600;
const H = 1200;
const DT = 1 / 30;
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message)));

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
// the city's live root, as a district is handed it — turned here (a bench's liberty) so that each subject's front
// is lit: every figure and prop is laid out in its frame, and each camera turned with it
const live = new THREE.Group();
scene.add(live);
const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 1000);
{
  sky.update(0.016, new THREE.Vector3(), camera);
  const key = scene.children.find((o) => o.isDirectionalLight);
  if (key) live.rotation.y = Math.atan2(key.position.x - key.target.position.x, key.position.z - key.target.position.z) - 0.55;
  live.updateMatrixWorld(true);
}
{
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.MeshLambertMaterial({ color: 0x8f8d84 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
}
const wood = new THREE.MeshLambertMaterial({ color: 0x7a5a3a, flatShading: true });
function block(w, h, d, x, y, z, ry = 0, material = wood) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.rotation.y = ry;
  m.castShadow = m.receiveShadow = true;
  live.add(m);
  return m;
}
// a stool SEAT_H high, its top centred on the seat (as the room kit's are to be)
function stool(seat) {
  block(0.4, 0.05, 0.4, seat.x, SEAT_H - 0.025, seat.z, seat.facing);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const c = Math.cos(seat.facing);
    const s = Math.sin(seat.facing);
    block(0.05, SEAT_H - 0.05, 0.05, seat.x + (a * 0.16 * c + b * 0.16 * s), (SEAT_H - 0.05) / 2, seat.z + (-a * 0.16 * s + b * 0.16 * c));
  }
}

// ---- the panels: each a subject at a place of its own, played `t` seconds, seen from its own side ----
// { label, at: {x, z}, make() → [things with update(dt)], t, bearing (degrees from the subject's front), elev, dist,
//   look (height looked at), follow (a thing whose x, z the camera keeps to) }
const panels = [];
const SPACING = 14;
const spot = (i) => ({ x: (i % 8) * SPACING, z: Math.floor(i / 8) * SPACING });
function panel(p) {
  const at = spot(panels.length);
  panels.push({ bearing: 20, elev: 8, dist: 3.1, look: 0.8, t: 2.4, ...p, at });
}
const him = (at) => ({ x: at.x + 1.5, z: at.z + 3 }); // the player, near: joints turned every step

if (view === 'lineup' || view === 'lineup34') {
  for (const kind of KINDS) panel({ label: kind, bearing: view === 'lineup' ? 0 : 35, dist: 2.7, look: 0.78, t: 1.0, make: (at) => [person(kind, { parent: live, at: { ...at, facing: 0 }, seed: 11 })] });
} else if (view === 'variety') {
  for (const kind of ['knight', 'artificer']) for (let s = 1; s <= 8; s++) panel({ label: `${kind} ${s}`, bearing: 25, dist: 2.6, look: 0.8, t: 1.0, make: (at) => [person(kind, { parent: live, at: { ...at, facing: 0 }, seed: s })] });
} else if (view === 'chores') {
  const who = { hammer: 'smith', bellows: 'apprentice', wipe: 'barkeep', stir: 'cook', carry: 'waiter', write: 'judge', tinker: 'artificer', guard: 'guard', flag: 'steward', fold: 'doorman' };
  for (const name of CHORES) {
    if (name === 'spar') {
      panel({
        label: 'spar (a bout)',
        bearing: 90,
        dist: 4.2,
        look: 0.85,
        t: 2.0,
        make: (at) => {
          const a = person('knight', { parent: live, at: { x: at.x, z: at.z - 0.9, facing: 0 }, seed: 1 });
          const b = person('knight', { parent: live, at: { x: at.x, z: at.z + 0.9, facing: Math.PI }, seed: 2 });
          bout(a, b);
          return [a, b];
        },
      });
      continue;
    }
    panel({ label: name, bearing: name === 'flag' ? 20 : 35, dist: name === 'flag' ? 4 : 3, look: name === 'flag' ? 1.1 : 0.8, t: 2.3, make: (at) => [person(who[name], { parent: live, at: { ...at, facing: 0 }, seed: 5, chore: name })] });
  }
  panel({
    label: 'write, seated',
    bearing: 40,
    dist: 2.8,
    look: 0.7,
    t: 2.3,
    make: (at) => {
      const seat = { x: at.x, z: at.z, facing: 0 };
      stool(seat);
      block(0.9, 0.05, 0.5, at.x, 0.74, at.z + 0.5);
      return [person('judge', { parent: live, seat, seed: 5, chore: 'write' })];
    },
  });
} else if (view === 'gestures' || view === 'seated') {
  const seated = view === 'seated';
  for (const g of ['nod', 'wave', 'point', 'bow', 'clap', 'drink', 'eat', 'cheer']) {
    panel({
      label: `${g}${seated ? ', seated' : ''}`,
      bearing: 30,
      dist: 2.8,
      look: seated ? 0.7 : 0.85,
      t: g === 'nod' ? 0.25 : g === 'bow' ? 0.95 : g === 'clap' ? 0.62 : 0.9,
      make: (at) => {
        const seat = { x: at.x, z: at.z, facing: 0 };
        if (seated) stool(seat);
        const p = person('diner', { parent: live, ...(seated ? { seat } : { at: { ...at, facing: 0 } }), seed: 21 });
        p.update(0.5, him(at));
        p[g]();
        return [p];
      },
    });
  }
} else if (view === 'walk') {
  for (const [woman, pace, load] of [[false, 1.3, 'dish'], [false, 1.5, 'high'], [true, 1.3, 'dish'], [true, 1.5, 'high']]) {
    for (const bearing of [90, 30]) {
      panel({
        label: `waiter${woman ? ' (w)' : ''} at ${pace}, ${load === 'high' ? 'tray high' : 'a dish'}`,
        bearing,
        dist: 3.2,
        look: 0.85,
        t: 3.37,
        make: (at) => {
          const w = walker('waiter', { parent: live, at: { ...at, facing: 0 }, seed: 8, look: { woman } });
          w.carry(load === 'high' ? 'tray' : 'dish', { high: load === 'high' });
          w.goTo({ x: at.x, z: at.z + 40 }, { pace });
          return [w];
        },
        follow: 0,
      });
    }
  }
} else if (view === 'riders') {
  const field = (at, from = 0, to = 4) => [0, 1, 2, 3].slice(from, to).map((i) => {
    const r = rider({ silk: [0xb23a48, 0x2f6fb0, 0xd08a2a, 0x3a8a5a][i] }, { parent: live, at: { x: at.x + (i - 1.5) * 2.2, z: at.z, facing: 0 }, seed: 100 + i });
    r.setPace(14);
    r.update = ((u) => (dt) => {
      r.place({ x: r.x, z: r.z + 14 * dt, facing: 0 });
      u(dt);
    })(r.update);
    return r;
  });
  panel({ label: 'four at a gallop', bearing: 55, elev: 12, dist: 11, look: 1.0, t: 1.5, make: field, follow: 0, followX: (at) => at.x });
  panel({ label: 'at a gallop, close', bearing: 90, elev: 4, dist: 4.2, look: 1.3, t: 1.62, make: (at) => field(at, 0, 1), follow: 0 });
  panel({ label: 'from ahead', bearing: 20, elev: 6, dist: 5, look: 1.3, t: 1.7, make: (at) => field(at, 1, 2), follow: 0 });
  panel({
    label: 'at a walk',
    bearing: 70,
    elev: 6,
    dist: 4.4,
    look: 1.2,
    t: 2.5,
    make: (at) => {
      const r = rider({}, { parent: live, at: { ...at, facing: 0 }, seed: 7 });
      r.setPace(1.6);
      const u = r.update;
      r.update = (dt) => {
        r.place({ x: r.x, z: r.z + 1.6 * dt, facing: 0 });
        u(dt);
      };
      return [r];
    },
    follow: 0,
  });
  panel({ label: 'the jockey on foot', bearing: 25, dist: 2.6, look: 0.78, t: 1.0, make: (at) => [person('rider', { parent: live, at: { ...at, facing: 0 }, seed: 3 })] });
} else if (view === 'diners') {
  panel({
    label: 'a table of four, eating',
    bearing: 30,
    elev: 22,
    dist: 3.8,
    look: 0.7,
    t: 1.3,
    make: (at) => {
      block(1.0, 0.05, 1.0, at.x, 0.74, at.z);
      block(0.1, 0.72, 0.1, at.x, 0.36, at.z);
      const people = [];
      for (let i = 0; i < 4; i++) {
        const f = (i * Math.PI) / 2;
        // a seat 0.78 from the table's middle, facing it
        const seat = { x: at.x - Math.sin(f) * 0.78, z: at.z - Math.cos(f) * 0.78, facing: f };
        stool(seat);
        const p = person('diner', { parent: live, seat, seed: 60 + i });
        p.update(0.4 * i, him(at));
        p[i % 2 ? 'drink' : 'eat']();
        people.push(p);
      }
      return people;
    },
  });
  for (const woman of [false, true]) {
    for (const bearing of [90, 20]) {
      panel({
        label: `${woman ? 'woman' : 'man'} on a stool ${SEAT_H} high`,
        bearing,
        elev: 4,
        dist: 3.1,
        look: 0.72,
        t: 2.0,
        make: (at) => {
          const seat = { x: at.x, z: at.z, facing: 0 };
          stool(seat);
          return [person('diner', { parent: live, seat, seed: 41, look: { woman } })];
        },
      });
    }
  }
  panel({
    label: 'the judges at their bench',
    bearing: 15,
    elev: 14,
    dist: 3.8,
    look: 0.75,
    t: 2.0,
    make: (at) => {
      block(2.0, 0.05, 0.5, at.x, 0.74, at.z + 0.5);
      return [-0.65, 0, 0.65].map((dx, i) => {
        const seat = { x: at.x + dx, z: at.z, facing: 0 };
        stool(seat);
        return person('judge', { parent: live, seat, seed: 30 + i, chore: 'write' });
      });
    },
  });
} else {
  errors.push(`no view "${view}"`);
}

// ---- play each panel's seconds, then draw it in its place ----
const cols = Math.min(4, panels.length) || 1;
const rowsN = Math.ceil(panels.length / cols);
const vw = W / cols;
const vh = H / rowsN;
renderer.setScissorTest(true);
let triangles = 0;
const tags = document.getElementById('tags');
for (const [i, p] of panels.entries()) {
  const things = p.make(p.at);
  const near = him(p.at);
  for (let t = 0; t < p.t; t += DT) for (const thing of things) thing.update(DT, near);
  const lead = p.follow !== undefined ? things[p.follow] : null;
  const focus = live.localToWorld(new THREE.Vector3(p.followX ? p.followX(p.at) : lead ? lead.x : p.at.x, 0, lead ? lead.z : p.at.z));
  const a = (p.bearing * Math.PI) / 180 + live.rotation.y;
  const e = (p.elev * Math.PI) / 180;
  camera.position.set(focus.x + Math.sin(a) * Math.cos(e) * p.dist, p.look + Math.sin(e) * p.dist, focus.z + Math.cos(a) * Math.cos(e) * p.dist);
  camera.lookAt(focus.x, p.look, focus.z);
  camera.aspect = vw / vh;
  camera.updateProjectionMatrix();
  sky.update(0.016, focus, camera);
  const vx = (i % cols) * vw;
  const vy = H - (Math.floor(i / cols) + 1) * vh;
  renderer.setViewport(vx, vy, vw, vh);
  renderer.setScissor(vx, vy, vw, vh);
  renderer.render(scene, camera);
  for (const thing of things) {
    thing.group.traverseVisible((o) => {
      if (o.isMesh) triangles += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    });
  }
  const tag = document.createElement('div');
  tag.className = 'tag';
  tag.style.left = `${vx + 6}px`;
  tag.style.top = `${H - vy - vh + 4}px`;
  tag.textContent = p.label;
  tags.appendChild(tag);
  // out of the next panels' way
  for (const thing of things) thing.show?.(false);
}
window.__bench = { view, panels: panels.length, triangles, errors };
