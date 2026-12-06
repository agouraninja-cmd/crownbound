// The props bench (a dev tool, not part of the game): the peaks' shared leaves — every prop of
// src/scene/peaks/props.js on a labelled grid, the people of people.js in a line-up, the blimp at its dock and
// each style of bridge (skyways.js) — under the game's own sky.
//   props.html?sheet=furniture     a sheet (SHEETS below): furniture · lamps · green · crops · civic · works ·
//                                  people · seated · blimp · blimpside · blimpair · bridge:<style> · gate:<style>
//   &hour=15                       the hour the sky keeps (lamps and gates look best at 21)
//   &view=front|quarter|high       where the eye stands for a grid sheet (default quarter)
//   &college=tech                  whose colours (palettes.js COLLEGE_COLORS's keys)
// window.__bench: the sheet's items with their triangles (and which are over budget), draw calls, errors.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { bakeDeep } from '../../src/scene/meshUtils.js';
import { PROPS, propTriangles, TREE_KINDS, STATUE_KINDS, INSTRUMENT_KINDS } from '../../src/scene/peaks/props.js';
import { createPerson, ROLES } from '../../src/scene/peaks/people.js';
import { buildBlimp, buildDock, buildBridge, BRIDGE_STYLES } from '../../src/scene/peaks/skyways.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const COLLEGES = {
  commons: { primary: 0x2f7f7a, accent: 0xd7a83f }, languages: { primary: 0xa8323e, accent: 0xf0e6d2 },
  law: { primary: 0x4a2d6b, accent: 0xc9c9d2 }, business: { primary: 0x1f2f5c, accent: 0xe0b23a },
  construction: { primary: 0xc4622d, accent: 0x44566b }, engineering: { primary: 0xe07a1f, accent: 0x4a4f57 },
  tech: { primary: 0xb8693a, accent: 0x4fa391 }, health: { primary: 0x2e8b57, accent: 0xf4f1e8 },
  sports: { primary: 0x2456b8, accent: 0xf2c230 }, farming: { primary: 0xd9b23a, accent: 0x4f8a3a },
};
const q = new URLSearchParams(location.search);
const sheet = q.get('sheet') || 'furniture';
const hour = parseFloat(q.get('hour') ?? (sheet === 'lamps' || sheet.startsWith('gate') ? '21' : '15'));
const view = q.get('view') || 'quarter';
const college = q.get('college') || 'tech';
const colors = COLLEGES[college] ?? COLLEGES.tech;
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
const sky = createSky(scene, clock, {});
const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 2000);

// the ground: a paving a metre a square, so that sizes can be read off it
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: 0x9a9480 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
const grid = new THREE.GridHelper(400, 400, 0x7a7462, 0x857f6c);
grid.position.y = 0.002;

// a label over a thing: words drawn on a canvas, a sprite
function label(text, x, y, z, { size = 0.32, color = '#fff' } = {}) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = 'bold 44px monospace';
  const lines = String(text).split('\n');
  c.width = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 24;
  c.height = 54 * lines.length + 8;
  ctx.font = 'bold 44px monospace';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = color;
  lines.forEach((l, i) => ctx.fillText(l, 12, 46 + i * 54));
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, fog: false }));
  s.renderOrder = 9;
  s.scale.set((size * c.width) / 54, (size * c.height) / 54, 1);
  s.position.set(x, y, z);
  scene.add(s);
  return s;
}

// the items of a grid sheet: [label, factory name, options]
const v = (name, opts = {}, tag = null) => [tag ?? (Object.keys(opts).length ? `${name} ${Object.entries(opts).filter(([k]) => k !== 'colors').map(([k, val]) => `${k}:${typeof val === 'number' && val > 255 ? '#' + val.toString(16) : val}`).join(' ')}` : name), name, opts];
const SHEETS = {
  furniture: [v('bench'), v('bench', { back: true }), v('bench', { stone: true }), v('table'), v('table', { round: true, cloth: colors.primary }), v('stool'), v('chair'), v('cabinet'), v('shelf', { with: 'books' }), v('shelf', { with: 'jars' }), v('shelf', { with: 'boxes' }), v('shelf', { with: 'scrolls' }), v('shelf'), v('crate'), v('crate', { open: true, full: 0xc23a2a }), v('barrel'), v('sack', { n: 3 }), v('chest'), v('chest', { open: 1 }), v('lectern'), v('workbench'), v('easel'), v('ladder'), v('cart'), v('cart', { load: 'crates' }), v('handcart'), v('rack'), v('displayCase'), v('bed'), v('bed', { sleeper: true }), v('screen'), v('rug'), v('rug', { round: true }), v('bookPile'), v('podium')],
  lamps: [v('lampPost'), v('lampPost', { arms: 2 }), v('brazier'), v('brazier', { lit: false }), v('wallLamp'), v('lantern', { hung: true, h: 2.2 }), v('lantern'), v('candleStand'), v('lanternString', { colors }), v('lanternString', { len: 8 }), v('crystal'), v('crystal', { color: 0xb87ae0 }), v('instrumentStand', { kind: 'retort' })],
  green: [...TREE_KINDS.map((k) => v('tree', { kind: k })), v('bush'), v('bush', { flowers: 0xe0679a }), v('hedge'), v('hedge', { clipped: false }), v('planter'), v('planter', { round: true, plant: 'shrub' }), v('vinePot'), v('flowerBed'), v('lawnStones'), v('lawnStones', { kind: 'zen' })],
  crops: [...['wheat', 'maize', 'cabbage', 'beans', 'pumpkin', 'herb', 'sunflower', 'vine'].map((k) => v('cropRow', { kind: k })), v('haystack'), v('scarecrow'), v('skep'), v('trough'), v('trough', { wood: true })],
  civic: [v('flagPole', { colors }), v('flagPole', { colors, pattern: 'quarters' }), v('bannerPole', { colors }), v('bunting', { colors, posts: true }), v('awning', { colors }), v('parasol', { colors }), v('fountain', { tiers: 0 }), v('fountain'), v('fountain', { tiers: 3, r: 2.6 }), ...STATUE_KINDS.map((k) => v('statue', { kind: k })), v('well'), v('sundial'), v('noticeBoard'), v('marketStall', { colors }), v('marketStall', { wares: 'cloth', colors }), v('marketStall', { wares: 'books', colors }), v('archway'), v('archway', { style: 'pointed' }), v('archway', { style: 'square' }), v('obelisk'), v('pedestal', { top: 'urn' }), v('pedestal', { top: 'bust' }), v('pedestal', { top: 'ball' }), v('pedestal', { top: 'book' }), v('column'), v('column', { broken: true })],
  works: [v('fence'), v('fence', { kind: 'iron' }), v('fence', { kind: 'rope' }), v('fence', { kind: 'hurdle' }), v('bollard'), v('bollard', { kind: 'iron' }), v('bollard', { kind: 'wood' }), v('chainPosts'), v('gearWheel', { stand: true }), v('pipeRun'), v('tank'), v('tank', { lying: true }), v('anvil'), v('wheel', { stand: true }), v('wheel'), v('pulley'), v('scaffold'), v('glassJar'), v('glassJar', { kind: 'flask' }), v('glassJar', { kind: 'bottle' }), v('glassware'), ...INSTRUMENT_KINDS.map((k) => v('instrumentStand', { kind: k })), v('globe'), v('telescope'), v('chalkEasel'), v('brickStack'), v('timberStack'), v('timberStack', { round: true }), v('sawhorse', { work: true }), v('skeleton'), v('weights'), v('weights', { kind: 'stones' }), v('weights', { kind: 'rack' }), v('net', { len: 5 }), v('target'), v('goal')],
};
const BUDGET = (name) => (name === 'tree' ? 400 : 600);

const items = [];
const errors = [];
let center = new THREE.Vector3();
let eye = null;
let look = null;

// lay things out in rows, front to +z, each in a cell as wide as it is (and a pace between)
function layout(things, { width = 36 } = {}) {
  let x = 0;
  let z = 0;
  let rowDepth = 0;
  const placed = [];
  for (const t of things) {
    const box = new THREE.Box3().setFromObject(t.obj, true);
    const w = Math.max(1.6, box.max.x - box.min.x) + 1.0;
    const d = Math.max(1.4, box.max.z - box.min.z) + 1.6;
    if (x + w > width && x > 0) {
      x = 0;
      z -= rowDepth;
      rowDepth = 0;
    }
    t.obj.position.x += x + w / 2 - (box.max.x + box.min.x) / 2;
    t.obj.position.z += z - d / 2 - (box.max.z + box.min.z) / 2 + 0.3;
    placed.push({ t, x: x + w / 2, z: z - d / 2, top: box.max.y });
    x += w;
    rowDepth = Math.max(rowDepth, d);
  }
  return placed;
}

function frameGrid(placed) {
  const box = new THREE.Box3();
  for (const p of placed) box.expandByPoint(new THREE.Vector3(p.x, 0, p.z)).expandByPoint(new THREE.Vector3(p.x, p.top, p.z));
  box.getCenter(center);
  // far enough back that the rows' width fills the picture: the horizontal field of view from the vertical one
  const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
  const span = Math.max(box.max.x - box.min.x + 2, (box.max.z - box.min.z) * 1.3);
  const dist = (span / 2 / Math.tan(hfov / 2)) * 1.2; // the near row is nearer than the middle: room for its ends
  const way = view === 'front' ? new THREE.Vector3(0, 0.42, 1) : view === 'high' ? new THREE.Vector3(0, 1.6, 1) : new THREE.Vector3(0.22, 0.85, 1);
  way.normalize();
  eye = center.clone().addScaledVector(way, dist);
  look = new THREE.Vector3(center.x, 0.4, center.z - (box.max.z - box.min.z) * 0.08);
}

if (SHEETS[sheet]) {
  scene.add(ground, grid);
  const things = [];
  for (const [tag, name, opts] of SHEETS[sheet]) {
    try {
      const obj = PROPS[name](opts);
      const tris = propTriangles(obj);
      bakeDeep(obj); // as the kit draws it: a mesh or two (its flames and halos left for the kit's own folding)
      scene.add(obj);
      things.push({ obj, tag, tris, over: tris > BUDGET(name) });
      items.push({ tag, tris, over: tris > BUDGET(name), solid: obj.userData.solid ?? obj.userData.solids ?? null, h: obj.userData.h });
    } catch (e) {
      errors.push(`${tag}: ${e.message}`);
    }
  }
  const placed = layout(things, { width: sheet === 'civic' || sheet === 'works' ? 44 : 34 });
  for (const p of placed) label(`${p.t.tag}\n${p.t.tris}${p.t.over ? ' !' : ''}`, p.x, p.top + 0.55, p.z, { color: p.t.over ? '#ff8a6a' : '#fff', size: 0.26 });
  frameGrid(placed);
  // a man for scale at the front corner
  const man = buildPlayerMesh();
  man.group.position.set(-1.2, 0, 1.2);
  scene.add(man.group);
} else if (sheet === 'people' || sheet === 'seated') {
  scene.add(ground, grid);
  const people = [];
  const cols = Object.keys(COLLEGES);
  const put = (spec, x, z) => {
    try {
      people.push({ p: createPerson({ parent: scene, x, y: 0, z, facing: 0, colors: COLLEGES[spec.college ?? cols[people.length % cols.length]], ...spec }), spec });
    } catch (e) {
      errors.push(`${spec.id}: ${e.message}`);
    }
  };
  if (sheet === 'people') {
    // three rows of ten: every role standing, then at a chore, then the scholars of five colleges
    let i = 0;
    for (const role of [...ROLES, 'professor']) put({ id: `${role}:line:${i}`, role }, i++ * 1.15, 0);
    const chores = ['stir', 'tally', 'pour', 'sweep', 'hammer', 'tend', 'tinker', 'wipe', 'knead', 'setdown'];
    chores.forEach((c, k) => put({ id: `assistant:chore:${k}`, role: k % 3 ? 'assistant' : 'worker', chore: c }, k * 1.4, -2.6));
    cols.forEach((c, k) => put({ id: `prof:${c}`, role: k % 4 === 0 ? 'advisor' : 'professor', college: c }, k * 1.15, -5.2));
    for (const e of people) label(`${e.spec.role}${e.spec.chore ? ' · ' + e.spec.chore : ''}${e.spec.college ? '\n' + e.spec.college : ''}`, e.p.x, 2.2, e.p.z, { size: 0.16 });
  } else {
    // sitting: on the stone kit's desk chair (0.29), a bench (0.30), a stool (0.30), a high stool (0.6), on a bed
    let x = 0;
    const seats = [['chair', 0.29], ['chair', 0.29], ['bench', 0.3], ['stool', 0.3], ['chair', 0.29], ['stool', 0.45, { h: 0.45 }], ['stool', 0.6, { h: 0.6 }], ['chair', 0.29], ['bench', 0.3], ['chair', 0.29]];
    seats.forEach(([kind, h, opts = {}], k) => {
      const seatProp = PROPS[kind](opts);
      seatProp.position.set(x, 0, 0);
      scene.add(seatProp);
      const role = ['student', 'professor', 'visitor', 'assistant', 'patient', 'student', 'worker', 'advisor', 'performer', 'athlete'][k];
      put({ id: `sit:${k}`, role, seat: h, chore: kind === 'stool' && k === 3 ? 'whittle' : null }, x, 0);
      label(`${role}\n${kind} ${h}`, x, 2.0, 0, { size: 0.16 });
      x += 1.3;
    });
    const bed = PROPS.bed({ sleeper: true });
    bed.position.set(x + 0.6, 0, 0);
    scene.add(bed);
    put({ id: 'lie:0', role: 'patient', lie: 0.5 }, x + 0.6, 0);
    label('patient · lying', x + 0.6, 1.5, 0, { size: 0.16 });
  }
  // let them settle into their poses, a moment of their chores
  for (let f = 0; f < 120; f++) for (const e of people) e.p.update(1 / 60, {});
  for (const e of people) items.push({ tag: e.spec.id, role: e.spec.role, woman: e.p.woman });
  const xs = people.map((e) => e.p.x);
  center.set((Math.min(...xs) + Math.max(...xs)) / 2, 0.8, sheet === 'people' ? -2.6 : 0);
  const span = Math.max(...xs) - Math.min(...xs) + 2;
  eye = view === 'front' ? new THREE.Vector3(center.x, 1.6, 4 + span * 0.75) : new THREE.Vector3(center.x + span * 0.18, 2.4 + span * 0.12, 3 + span * 0.62);
  look = center.clone();
} else if (sheet.startsWith('blimp')) {
  // the dock against a block of summit, the blimp moored at it
  const summit = new THREE.Mesh(new THREE.BoxGeometry(40, 12, 24), new THREE.MeshLambertMaterial({ color: 0x8d8a82, flatShading: true }));
  summit.position.set(0, -6, -12);
  summit.receiveShadow = true;
  scene.add(summit);
  const D = buildDock({ colors, name: college });
  scene.add(D.group);
  bakeDeep(D.group); // as the kit bakes it (the blimp bakes itself)
  const B = buildBlimp({ colors, id: college, name: college });
  B.group.position.set(D.blimpAt.x, D.blimpAt.y, D.blimpAt.z);
  B.group.rotation.y = D.blimpAt.ry;
  scene.add(B.group);
  for (let t = 0; t < 4; t += 0.05) B.update(0.05, t);
  const man = buildPlayerMesh();
  man.group.position.set(D.board.x, 0, D.board.z);
  scene.add(man.group);
  // a passenger waiting, the counselor by the stage
  createPerson({ parent: scene, x: 4.6, y: 0, z: 3.7, facing: -Math.PI / 2, id: 'waiting:1', role: 'student', seat: 0.3, colors });
  const tri = (o) => {
    let n = 0;
    o.traverse((m) => {
      if (m.isMesh) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3;
    });
    return n;
  };
  items.push({ tag: 'blimp', tris: tri(B.group), over: tri(B.group) > 6000 }, { tag: 'dock', tris: tri(D.group) });
  for (const r of D.rails) {
    // the rails' colliders, drawn thin and red, to see that they stand where the rails do
    const len = Math.hypot(r.x1 - r.x0, r.z1 - r.z0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(r.x1 - r.x0) + 0.28, 0.04, Math.abs(r.z1 - r.z0) + 0.28), new THREE.MeshBasicMaterial({ color: 0xff3030 }));
    m.position.set((r.x0 + r.x1) / 2, (r.y1 ?? 1.2) + 0.02, (r.z0 + r.z1) / 2);
    if (q.get('marks') === '1' || len === 0) scene.add(m);
  }
  if (sheet === 'blimpside') {
    eye = new THREE.Vector3(8, 6, 40);
    look = new THREE.Vector3(8, 5, 10);
  } else if (sheet === 'blimpair') {
    eye = new THREE.Vector3(-22, 26, 34);
    look = new THREE.Vector3(4, 2, 6);
  } else {
    eye = new THREE.Vector3(-4, 3.2, -2.5);
    look = new THREE.Vector3(5, 3.2, 12);
  }
  center.set(0, 0, 4);
} else if (sheet.startsWith('bridge') || sheet.startsWith('gate')) {
  const style = sheet.split(':')[1] || 'stone';
  const pad = new THREE.Mesh(new THREE.BoxGeometry(30, 40, 30), new THREE.MeshLambertMaterial({ color: 0x8d8a82, flatShading: true }));
  pad.position.set(0, -20, -15);
  scene.add(pad);
  const B = buildBridge({ colors, style, rng: null });
  scene.add(B.group);
  bakeDeep(B.group);
  const man = buildPlayerMesh();
  man.group.position.set(0, 0, sheet.startsWith('gate') ? B.gate.z - 4 : 12);
  man.group.rotation.y = 0;
  scene.add(man.group);
  let n = 0;
  B.group.traverse((m) => {
    if (m.isMesh) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3;
  });
  items.push({ tag: `bridge ${style}`, tris: n, over: n > 5000, lamps: B.lamps.length, gate: B.gate, run: B.run });
  if (sheet.startsWith('gate')) {
    eye = new THREE.Vector3(-1.2, 1.7, B.gate.z - 12);
    look = new THREE.Vector3(0, 2.6, B.gate.z);
  } else {
    eye = new THREE.Vector3(-38, 16, -10);
    look = new THREE.Vector3(0, -6, 48);
  }
  center.set(0, 0, 30);
}

camera.position.copy(eye ?? new THREE.Vector3(0, 10, 20));
camera.lookAt(look ?? new THREE.Vector3());
for (let i = 0; i < 120; i++) sky.update(0.05, center, camera); // past the sky's slow repaint (CONFIG.sky.refresh)
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
window.__bench = { sheet, hour, calls: info.calls, triangles: info.triangles, items, over: items.filter((i) => i.over).map((i) => `${i.tag} ${i.tris}`), errors };
document.getElementById('tag').textContent = `${sheet}  ${college}  calls ${info.calls}  tris ${info.triangles}${errors.length ? '  ERRORS ' + errors.length : ''}`;
