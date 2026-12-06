// The training yard's bench (a dev tool, not part of the game): the yard of src/scene/trainingYard.js stood on
// the real ground where the game puts it, under the game's own sky, with Sir Warin at his post and the
// player's figure beside him for scale.
//   yard.html?view=west            one of: west, nw, ne, se, sw, above, pells, pavilion, knight, butt, rack
//   &hour=21                       the hour the sky keeps (default 13); after dark the cresset is lit
//   &glow=1                        light the cresset whatever the hour
//   &marks=1                       draw every collider on the ground and a flag at each named spot
//   &x=28&z=-5&hx=4.8&hz=8         the yard's rectangle (the game's own by default)
//   &earth=0                       leave the ground green (by default the yard is painted as trodden earth —
//                                  the bench's guess at what the game will paint there)
// scripts/bench/yard.mjs loads this once and calls window.__show(view) for each picture.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { terrainHeight, grassTint } from '../../src/scene/terrain.js';
import { daylight } from '../../src/scene/daylight.js';
import { hash2 } from '../../src/scene/meshUtils.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { buildTrainingYard, buildKnight } from '../../src/scene/trainingYard.js';

const q = new URLSearchParams(location.search);
const hour = parseFloat(q.get('hour') ?? '13');
const RECT = { x: +(q.get('x') ?? 28), z: +(q.get('z') ?? -5), halfX: +(q.get('hx') ?? 4.8), halfZ: +(q.get('hz') ?? 8) };
const W = 1600;
const H = 1000;
const report = { rect: RECT, errors: [] };
window.addEventListener('error', (e) => report.errors.push(String(e.message)));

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

// the ground about the yard: the real heights; inside the rectangle, earth trodden bare (see `earth` above)
{
  const R = 40;
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  const dirt = new THREE.Color(0x8f7a55);
  const earth = q.get('earth') !== '0';
  const inYard = (x, z) => {
    const dx = Math.max(0, Math.abs(x - RECT.x) - RECT.halfX + 0.6);
    const dz = Math.max(0, Math.abs(z - RECT.z) - RECT.halfZ + 0.6);
    return Math.max(0, 1 - Math.hypot(dx, dz) / 1.6);
  };
  for (let i = -R; i < R; i++) {
    for (let j = -R; j < R; j++) {
      const x = Math.round(RECT.x) + i;
      const z = Math.round(RECT.z) + j;
      for (const tri of [[[0, 0], [0, 1], [1, 0]], [[1, 0], [0, 1], [1, 1]]]) {
        grassTint(x + 0.5, z + 0.5, c).multiplyScalar(0.96 + hash2(x * 31 + tri[0][0], z * 17) * 0.08);
        if (earth) c.lerp(dirt, inYard(x + 0.5, z + 0.5) * (0.62 + hash2(x * 7, z * 13 + tri[0][0]) * 0.2));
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

let yard = null;
let knight = null;
const player = buildPlayerMesh();
try {
  yard = buildTrainingYard({ ...RECT, terrainHeight });
  scene.add(yard.group);
  if (q.get('glow') === '1' || daylight.night > 0.5) yard.brazier.glow.visible = true;
  report.lit = yard.brazier.glow.visible;

  // what it costs: the static yard, each thing the game rocks, the fire
  const count = (root, skip = []) => {
    let triangles = 0;
    let meshes = 0;
    root.traverse((o) => {
      for (let p = o; p; p = p.parent) if (skip.includes(p)) return;
      if (o.isMesh) {
        meshes++;
        const g = o.geometry;
        triangles += (g.index ? g.index.count : g.attributes.position.count) / 3;
      } else if (o.isSprite) meshes++;
    });
    return { triangles: Math.round(triangles), meshes };
  };
  const pivots = [...yard.pells.map((p) => p.pivot), yard.butt.pivot];
  report.static = count(yard.group, [...pivots, yard.brazier.glow]);
  report.pivots = pivots.map((p) => ({ name: p.name, ...count(p) }));
  report.glow = count(yard.brazier.glow);
  report.colliders = yard.colliders.length;
  const r2 = (n) => +n.toFixed(2);
  const flat = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, r2(v)]));
  report.spots = {
    pells: yard.pells.map(flat),
    butt: { ...flat(yard.butt), mark: flat(yard.butt.mark) },
    bench: flat(yard.bench),
    post: flat(yard.post),
    tent: { ...flat(yard.tent), door: flat(yard.tent.door) },
    brazier: flat(yard.brazier),
    seat: flat(yard.seat),
  };
  // nothing solid in the clear run from the west opening, and the post clear of everything
  const run = { x0: RECT.x - RECT.halfX, x1: RECT.x - RECT.halfX + 5, z0: RECT.z - 6, z1: RECT.z + 6 };
  report.inTheRun = yard.colliders.filter((c) => c.x + c.r > run.x0 && c.x - c.r < run.x1 && c.z + c.r > run.z0 && c.z - c.r < run.z1).length;
  report.postClear = r2(Math.min(...yard.colliders.map((c) => Math.hypot(c.x - yard.post.x, c.z - yard.post.z) - c.r)));

  // Sir Warin at his post, and the player's figure beside him
  knight = buildKnight();
  const post = yard.post;
  knight.group.position.set(post.x, terrainHeight(post.x, post.z), post.z);
  knight.group.rotation.y = post.facing;
  scene.add(knight.group);
  const px = post.x + Math.cos(post.facing) * 0.95 + Math.sin(post.facing) * 0.25;
  const pz = post.z - Math.sin(post.facing) * 0.95 + Math.cos(post.facing) * 0.25;
  player.group.position.set(px, terrainHeight(px, pz), pz);
  player.group.rotation.y = post.facing + 0.5;
  if (q.get('man') !== '0') scene.add(player.group);
  let visible = 0;
  let tris = 0;
  knight.group.traverse((o) => {
    if (!o.isMesh) return;
    for (let p = o; p; p = p.parent) if (!p.visible) return;
    visible++;
    tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  });
  report.knight = { height: r2(knight.height), triangles: Math.round(tris), meshes: visible, bones: knight.rig.skin.skeleton.bones.length };
} catch (err) {
  report.errors.push(String(err.stack || err));
}

if (yard && q.get('marks')) {
  const lineMat = new THREE.LineBasicMaterial({ color: 0xff3df0 });
  for (const k of yard.colliders) {
    const pts = Array.from({ length: 20 }, (_, i) => {
      const x = k.x + Math.cos((i / 20) * 6.283) * k.r;
      const z = k.z + Math.sin((i / 20) * 6.283) * k.r;
      return new THREE.Vector3(x, terrainHeight(x, z) + 0.07, z);
    });
    scene.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }
  // a flag at each named spot: a thin stave, an arrow on the ground the way a man there faces, its name over it
  const flag = (name, s, colour) => {
    const y = terrainHeight(s.x, s.z);
    const mat = new THREE.MeshBasicMaterial({ color: colour });
    const stave = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 5), mat);
    stave.position.set(s.x, y + 1.2, s.z);
    scene.add(stave);
    if (s.facing !== undefined) {
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 4), mat);
      arrow.position.set(s.x + Math.sin(s.facing) * 0.45, y + 0.12, s.z + Math.cos(s.facing) * 0.45);
      arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.sin(s.facing), 0, Math.cos(s.facing)));
      scene.add(arrow);
    }
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 64;
    const ctx = cv.getContext('2d');
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#000';
    ctx.strokeText(name, 128, 32);
    ctx.fillStyle = '#' + colour.toString(16).padStart(6, '0');
    ctx.fillText(name, 128, 32);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true }));
    sp.position.set(s.x, y + 2.6, s.z);
    sp.scale.set(1.6, 0.4, 1);
    sp.renderOrder = 11;
    scene.add(sp);
  };
  yard.pells.forEach((p, i) => flag(`pell ${i}`, p, 0xffe14a));
  flag('butt', yard.butt, 0xffe14a);
  flag('bench', yard.bench, 0x6fe3ff);
  flag('post', yard.post, 0x6fe3ff);
  flag('tent', yard.tent, 0xffffff);
  flag('door', yard.tent.door, 0x6fe3ff);
  flag('brazier', yard.brazier, 0xff9a3d);
  flag('seat', yard.seat, 0x9dff8a);
  // the run that must stay clear, and the rectangle itself
  const dash = (pts, colour) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 0.09, z))),
      new THREE.LineDashedMaterial({ color: colour, dashSize: 0.3, gapSize: 0.2 })
    );
    line.computeLineDistances();
    scene.add(line);
  };
  const { x, z, halfX, halfZ } = RECT;
  const edge = (x0, z0, x1, z1) => Array.from({ length: 21 }, (_, i) => [x0 + ((x1 - x0) * i) / 20, z0 + ((z1 - z0) * i) / 20]);
  const loop = (x0, z0, x1, z1) => [...edge(x0, z0, x1, z0), ...edge(x1, z0, x1, z1), ...edge(x1, z1, x0, z1), ...edge(x0, z1, x0, z0)];
  dash(loop(x - halfX, z - halfZ, x + halfX, z + halfZ), 0xffffff);
  dash(loop(x - halfX, z - 6, x - halfX + 5, z + 6), 0x7dff7d);
}

// the views: [eye, what it looks at], in the world
const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 1000);
const g = (x, z, up = 0) => new THREE.Vector3(x, terrainHeight(x, z) + up, z);
const { x: cx, z: cz, halfX: hx, halfZ: hz } = RECT;
const mid = g(cx, cz, 1);
const VIEWS = {
  west: [g(cx - hx - 12.5, cz, 4.2), mid],
  nw: [g(cx - hx - 7, cz - hz - 7, 6), mid],
  ne: [g(cx + hx + 7, cz - hz - 7, 5), mid],
  se: [g(cx + hx + 7, cz + hz + 7, 5), mid],
  sw: [g(cx - hx - 7, cz + hz + 7, 6.5), mid],
  above: [new THREE.Vector3(cx, terrainHeight(cx, cz) + 27, cz + 0.01), g(cx, cz)],
};
if (yard) {
  const p1 = yard.pells[1];
  VIEWS.pells = [g(p1.x - 5.6, p1.z + 1.2, 1.9), g(p1.x, p1.z, 0.75)];
  VIEWS.pell0 = [g(yard.pells[0].x - 2.3, yard.pells[0].z + 0.9, 1.3), g(yard.pells[0].x, yard.pells[0].z, 0.8)];
  VIEWS.pell2 = [g(yard.pells[2].x - 2.3, yard.pells[2].z - 0.9, 1.3), g(yard.pells[2].x, yard.pells[2].z, 0.85)];
  const t = yard.tent;
  VIEWS.pavilion = [g(t.x - 5.6, t.z - 4.4, 2.3), g(t.x - 1.3, t.z + 0.2, 1.05)];
  VIEWS.door = [g(t.door.x - 1.9, t.door.z - 2.3, 1.5), g(t.x, t.z, 1.0)];
  VIEWS.bench = [g(yard.bench.x - 1.6, yard.bench.z - 2.4, 1.9), g(yard.bench.x, yard.bench.z + 0.6, 0.75)];
  VIEWS.benchtop = [g(yard.bench.x + 0.1, yard.bench.z - 0.5, 2.3), g(yard.bench.x, yard.bench.z + 0.62, 0.74)];
  VIEWS.butt = [g(yard.butt.x - 2.2, yard.butt.z + 4.2, 1.7), g(yard.butt.x - 0.6, yard.butt.z, 0.85)];
  VIEWS.rack = [g(cx - hx + 2.4, cz - hz + 3.6, 1.7), g(cx - hx + 1.65, cz - hz + 0.4, 0.9)];
  VIEWS.seat = [g(yard.seat.x - 3.2, yard.seat.z + 1.6, 1.6), g(yard.seat.x + 0.3, yard.seat.z, 0.5)];
  const po = yard.post;
  const ahead = [Math.sin(po.facing), Math.cos(po.facing)];
  VIEWS.knight = [g(po.x + ahead[0] * 2.9 + ahead[1] * 0.9, po.z + ahead[1] * 2.9 - ahead[0] * 0.9, 1.25), g(po.x + ahead[1] * 0.35, po.z - ahead[0] * 0.35, 0.82)];
  VIEWS.knightback = [g(po.x - ahead[0] * 2.4 - ahead[1] * 1.3, po.z - ahead[1] * 2.4 + ahead[0] * 1.3, 1.5), g(po.x, po.z, 0.85)];
  VIEWS.knightside = [g(po.x + ahead[1] * 2.3, po.z - ahead[0] * 2.3, 1.0), g(po.x, po.z, 0.8)];
  VIEWS.face = [g(po.x + ahead[0] * 1.15, po.z + ahead[1] * 1.15, 1.45), g(po.x, po.z, 1.3)];
}
report.views = Object.keys(VIEWS);

// stand him a moment so that he is at rest, looking where the picture is taken from
function settle(eye) {
  if (!knight) return;
  for (let i = 0; i < 50; i++) knight.anim.update(1 / 30, { gaze: { x: eye.x, y: eye.y, z: eye.z } });
}

renderer.info.autoReset = false;
window.__show = (name) => {
  const view = VIEWS[name] ?? VIEWS.west;
  const [eye, at] = view;
  camera.position.copy(eye);
  camera.lookAt(at);
  camera.updateProjectionMatrix();
  if (name.startsWith('knight') || name === 'face') settle(eye);
  // the close views of the yard's own things are taken without the two figures standing in the way
  const alone = /^(pell\d|butt|rack|bench|benchtop|door|seat)$/.test(name) || q.get('man') === '0';
  if (knight) knight.group.visible = !alone;
  player.group.visible = !alone;
  sky.update(0.016, at, camera);
  renderer.info.reset();
  renderer.render(scene, camera);
  report.calls = renderer.info.render.calls;
  report.view = name;
  document.getElementById('tag').textContent =
    `${name}  static ${report.static?.triangles ?? '?'} tris / ${report.static?.meshes ?? '?'} meshes  ${report.colliders ?? '?'} colliders  ${report.calls} calls` +
    (report.errors.length ? '\n' + report.errors[0] : '');
  return report;
};
window.__show(q.get('view') || 'west');
window.__bench = report;
