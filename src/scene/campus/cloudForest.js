import * as THREE from 'three';
import { makeBatch, makeRng, bakeDeep, mesh, tintFaces } from '../meshUtils.js';
import { daylight } from '../daylight.js';
import { softDotTexture } from '../sprites.js';
import { withWind } from '../wind.js';
import { plantOn } from './jungle.js';
import { SUMMIT_STAIR, crag } from './terrain.js';

const TEAL = 0x256d66, BERRY = 0xa4334d, GOLD = 0xecaf49, OAK = 0x74432c, CREAM = 0xffdfa1;
const box = (g, x, y, z, w, h, d, color, ry = 0) => g.add(mesh(new THREE.BoxGeometry(w, h, d), color, { x, y, z, ry }));

// Keep the forest thick without rebuilding hundreds of individual trees.
// Each species has one wind-swayed geometry. The little things at one's
// feet need only be drawn near the player.
function nursery(scene, rng) {
  const plants = new Map();
  const mat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 0.09);
  const trunk = new THREE.Object3D();
  function grow(kind, { x, y, z }, size = 1) {
    if (!plants.has(kind)) plants.set(kind, []);
    trunk.position.set(x, y, z);
    trunk.rotation.y = rng() * 6.28;
    const height = kind === 'palm' ? 1.25 : 0.84;
    trunk.scale.set(size, size * (height + rng() * 0.36), size);
    trunk.updateMatrix();
    plants.get(kind).push(trunk.matrix.clone());
  }
  function plant() {
    const groups = [];
    for (const [name, matrices] of plants) {
      const [kind, bloom] = name.split('/');
      const batch = makeBatch({ sway: true });
      plantOn(batch, kind, 0, 0, 0, { rng, bloom: Number(bloom), flowering: !!bloom, simple: true });
      const trees = new THREE.InstancedMesh(batch.build(mat).geometry, mat, matrices.length);
      trees.name = 'crown-' + name;
      trees.castShadow = trees.receiveShadow = true;
      const distant = ['canopy', 'palm'].includes(kind);
      if (distant) matrices.forEach((m, i) => trees.setMatrixAt(i, m));
      else {
        trees.frustumCulled = false;
        trees.count = 0;
        groups.push({ trees, matrices });
      }
      scene.add(trees);
    }
    const last = new THREE.Vector3(0, -500, 0);
    const at = new THREE.Vector3();
    return p => {
      if (last.distanceToSquared(p) < 25) return;
      last.copy(p);
      for (const { trees, matrices } of groups) {
        trees.count = 0;
        for (const m of matrices) {
          if (at.setFromMatrixPosition(m).distanceToSquared(p) < 65 * 65) trees.setMatrixAt(trees.count++, m);
        }
        trees.instanceMatrix.needsUpdate = true;
        trees.visible = trees.count > 0;
      }
    };
  }
  return { grow, plant };
}

// Sheltered seating at the north end of the lawn. The open centre and the
// sightline to the deck stay clear even when the benches and rugs fill up.
function picnic({ colliders }, g, crown, grow, glow, rng) {
  const { x, y, z } = crown;
  const shelter = z - 12.8;
  const obstacle = (x, z, r) => colliders.push({ x, z, r, y0: y - 0.6, y1: y + 3.5 });
  for (const [r0, r1, h, lift, color] of [
    [6.4, 6.4, 0.15, 3.8, OAK], [6.5, 6.5, 0.1, 3.95, GOLD],
    [6.58, 3.2, 1.15, 4.56, TEAL], [3.5, 3.5, 0.13, 5.14, GOLD],
    [3.65, 0.16, 2.55, 6.46, 0x275952], [0.32, 0, 1.15, 8.2, GOLD],
  ]) g.add(mesh(new THREE.CylinderGeometry(r1, r0, h, 8), color, { x, y: y + lift, z: shelter, ry: Math.PI / 8 }));
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4, u = x + Math.sin(a) * 5, v = shelter + Math.cos(a) * 5;
    g.add(mesh(new THREE.CylinderGeometry(0.15, 0.22, 3.87, 8), OAK, { x: u, y: y + 1.93, z: v }));
    for (const h of [0.3, 0.55, 3.21, 3.53]) g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.11, 8), GOLD, { x: u, y: y + h, z: v }));
    obstacle(u, v, 0.23);
    glow(u + Math.sin(a) * 0.82, y + 3, v + Math.cos(a) * 0.82, 0.72);
    if (i === 0 || i === 4) continue;
    const b = a - Math.PI / 8;
    const bx = x + Math.sin(b) * 4.23, bz = shelter + Math.cos(b) * 4.23;
    box(g, bx, y + 0.44, bz, 2.85, 0.16, 0.75, OAK, b);
    box(g, bx, y + 0.54, bz, 2.65, 0.1, 0.62, i % 2 ? TEAL : BERRY, b);
    for (const s of [-1, 1]) {
      const fx = bx + s * Math.cos(b), fz = bz - s * Math.sin(b);
      box(g, fx, y + 0.2, fz, 0.21, 0.4, 0.64, OAK, b);
      obstacle(fx, fz, 0.4);
    }
    obstacle(bx, bz, 0.4);
  }
  // An eight-point mariner's compass inlaid in brass and coloured timber.
  for (const [r, lift, color] of [[3.7, 0.02, OAK], [3.5, 0.028, GOLD], [3.32, 0.036, TEAL]]) {
    g.add(mesh(new THREE.CylinderGeometry(r, r, 0.06, 32), color, { x, y: y + lift, z }));
  }
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * i / 4;
    const length = i % 2 ? 2.23 : 3.2;
    for (const d of [-1, 1]) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(d > 0 ?
        [0, 0, 0, 0, 0, length, 0.38, 0, 1] : [0, 0, 0, -0.38, 0, 1, 0, 0, length], 3));
      g.add(mesh(geo, d < 0 ? GOLD : CREAM, { x, y: y + 0.07, z, ry: a, shadow: false }));
    }
  }
  // Picnic blankets, a fruit bowl and two mugs on each low table.
  for (const [dx, dz, color] of [[14, 8, BERRY], [-14, 9, TEAL], [10, 16, TEAL], [-9, 15, BERRY], [-14, -6, BERRY], [14, -7, TEAL]]) {
    const u = x + dx, v = z + dz;
    box(g, u, y + 0.021, v, 4.6, 0.03, 3, color);
    for (const d of [-1, 1]) {
      for (const s of [1.95, 2.09]) box(g, u + d * s, y + 0.04, v, 0.06, 0.01, 3, CREAM);
      box(g, u + d * 1.26, y + 0.15, v, 0.66, 0.24, 0.72, GOLD, rng() * 0.45);
      box(g, u + d * 0.4, y + 0.26, v, 0.2, 0.45, 0.58, OAK);
      g.add(mesh(new THREE.CylinderGeometry(0.087, 0.068, 0.14, 9), CREAM, { x: u + d * 0.46, y: y + 0.6, z: v + d * 0.14 }));
    }
    box(g, u, y + 0.49, v, 1.4, 0.1, 0.83, 0xb77b4c);
    obstacle(u, v, 0.59);
    g.add(mesh(new THREE.CylinderGeometry(0.25, 0.12, 0.16, 8), GOLD, { x: u, y: y + 0.62, z: v }));
    for (let i = 0; i < 4; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.094), [0x9dae46, 0xf27e2f, BERRY][i % 3],
      { x: u + 0.102 * Math.sin(i * 2.09), y: y + (i === 3 ? 0.82 : 0.72), z: v + 0.102 * Math.cos(i * 2.09) }));
  }
  for (const side of [-1, 1]) {
    // A garland of coloured paper flags and lamps by each picnic grove.
    const cord = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, h = y + 4.5 - Math.sin(t * Math.PI) * 0.94;
      const u = x + side * (12 + 7 * t), v = z - 15 + 11 * t;
      cord.push(new THREE.Vector3(u, h, v));
      if (i % 16 === 0) {
        box(g, u, y + 2.25, v, 0.15, 4.55, 0.15, OAK);
        obstacle(u, v, 0.14);
      } else if (i % 4 === 0) glow(u, h - 0.55, v, 0.5);
      else g.add(mesh(new THREE.ConeGeometry(0.25, 0.57, 4), [BERRY, GOLD, TEAL][i % 3], { x: u, y: h - 0.28, z: v, rx: Math.PI }));
    }
    g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cord), 16, 0.027, 4), OAK));
    for (const [dx, dz, kind] of [[17, -11, 'canopy/1'], [10, -16, 'palm'], [18, 5, 'palm'], [14, 14, 'palm']]) {
      const p = { x: x + side * dx, y, z: z + dz };
      grow(kind, p, 1.1);
      obstacle(p.x, p.z, kind === 'palm' ? 0.25 : 0.49);
      for (let i = 0; i < 8; i++) grow(i % 2 ? 'fern' : 'shrub/' + BERRY,
        { x: p.x + Math.sin(i * 0.785), y, z: p.z + Math.cos(i * 0.785) }, 0.68);
    }
  }
  for (let i = 0; i < 96; i++) {
    const a = i * Math.PI / 48;
    if (Math.cos(a) > 0.9 || Math.abs(Math.cos(a)) < 0.17) continue;
    const r = 22.4 + rng() * 0.62;
    const p = { x: x + Math.sin(a) * r, y, z: z + Math.cos(a) * r };
    grow(i % 3 ? 'shrub/' + (i % 2 ? GOLD : BERRY) : 'fern', p, rng() * 0.4 + 0.78);
    if (i % 7 === 0 && Math.cos(a) < -0.52) grow(i % 2 ? 'canopy' : 'palm', { ...p, z: p.z - 2 }, 1.2);
  }
}

// A flock of scarlet sunbirds over the cliffs, built and animated in one
// draw. Each wing hinges at the shoulder, riding the bird's bank and climb.
function sunbirds(scene, line) {
  const geo = new THREE.BufferGeometry();
  const birds = line.filter((p, i) => i > 12 && i % 34 === 0).flatMap(p => [0, 1, 2].map(i => ({ p, i })));
  const verts = new THREE.Float32BufferAttribute(new Float32Array(birds.length * 8 * 9), 3);
  verts.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', verts);
  const colors = [];
  for (const bird of birds) for (const color of [0xed612f, GOLD, 0xeb4139, 0xeb4139, 0x208a8f, 0x208a8f, 0x225469, 0x225469]) {
    const c = new THREE.Color(color);
    for (let i = 0; i < 3; i++) colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const flock = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  flock.frustumCulled = false;
  scene.add(flock);
  return t => {
    let index = 0;
    for (const { p, i } of birds) {
      const a = t * 0.63 + p.s + i * 0.24;
      const u = Math.sin(a), v = Math.cos(a);
      const x = p.x + 8 * Math.sin(p.a) + u * (7.6 + i);
      const z = p.z + 8 * Math.cos(p.a) + v * (7.6 + i);
      const y = p.y + 4 + i * 0.6 + 1.4 * Math.sin(a * 2);
      const flap = Math.sin(24 * t + p.s + i) * (0.18 + 0.13 * Math.sin(a * 3));
      const put = (w, h, d) => verts.setXYZ(index++, x + w * u + d * v, y + h + w * 0.3, z + w * v - d * u);
      const head = () => put(0, 0, 0.23), tail = () => put(0, -0.07, -0.42);
      const body = d => put(d * 0.1, 0.015, 0);
      head(); body(-1); tail();
      head(); tail(); body(1);
      for (const d of [-1, 1]) { head(); body(d); put(d * 0.38, flap * 0.58, 0.03); }
      for (const d of [-1, 1]) { body(d); put(d * 0.38, flap * 0.58, 0.03); put(d * 0.58, flap, -0.14); }
      for (const d of [-1, 1]) { body(d); tail(); put(d * 0.58, flap, -0.14); }
    }
    verts.needsUpdate = true;
    geo.computeVertexNormals();
  };
}

export function growCloudForest(ctx, line, crown, beside, canopies) {
  const { scene } = ctx, rng = makeRng(7718);
  const { grow, plant } = nursery(scene, rng);
  const light = [], g = new THREE.Group();
  // The broken canopy between turns is visible from all over the campus.
  // A low-detail crown on each of the anchors picked when laying the rock.
  const leaf = new THREE.IcosahedronGeometry(1);
  tintFaces(leaf, (x, y, z, ny, c) => c.setHex(ny > 0.2 ? 0x609044 : 0x34563a).multiplyScalar(1 + ny * 0.42));
  const grove = new THREE.InstancedMesh(leaf, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), canopies.length);
  const tree = new THREE.Object3D();
  canopies.forEach(({ x, y, z }, i) => {
    const size = 2.1 + rng() * 3.6;
    tree.position.set(x, y, z);
    tree.rotation.y = rng() * Math.PI;
    tree.scale.set(size, size * 0.7, size);
    tree.updateMatrix();
    grove.setMatrixAt(i, tree.matrix);
  });
  scene.add(grove);
  function lantern(x, y, z, chain) {
    if (chain) box(g, x, y + chain / 2, z, 0.032, chain, 0.032, OAK);
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.36, 6), CREAM, { x, y, z }));
    for (const h of [-0.2, 0.2]) box(g, x, y + h, z, 0.33, 0.06, 0.33, GOLD);
    light.push(x, y, z);
  }
  for (let i = 0; i < 38; i++) {
    const side = i % 2 ? -1 : 1;
    const x = crown.x + side * (2.9 + rng() * 2.5), z = SUMMIT_STAIR.z1 - 1 - i * 1.54;
    grow(i % 7 === 0 ? 'palm' : i % 3 === 0 ? 'treefern' : 'shrub/' + BERRY, { x, z, y: crag(x, Math.max(-100, z)) - 0.48 }, 1.25);
  }
  for (let i = 2; i < line.length - 7; i++) {
    const p = line[i], k = p.s;
    const color = k < 180 ? 0xee6b2d : k < 380 ? 0xe94983 : k < 570 ? 0x9774f3 : k < 800 ? GOLD : CREAM;
    const underDeck = p.y > 142 && p.z > -196 && Math.abs(p.x - crown.x) < 17;
    const kind = k < 180 ? 'palm' : k < 380 ? 'canopy/1' : k < 570 ? 'canopy' : k < 800 ? 'treefern' : 'bamboo';
    if (i % 3 === 0 && !underDeck) grow(kind, beside(p, -3.3, -0.34), 0.85 + rng() * 0.47);
    if (i % 8 === 0 && k < 800) grow('palm', beside(p, 2.57, -0.32), 0.94 + rng() * 0.48);
    grow('rock', beside(p, -2.52, -0.09), 0.72 + rng() * 1.8);
    grow(i % 2 ? 'shrub/' + color : 'ear', beside(p, -2.22, -0.18), 0.75 + rng() * 0.48);
    grow(i % 3 === 0 ? 'shrub/' + color : 'fern', beside(p, 1.93, -0.12), 0.35 + rng() * 0.46);
    if (i % 2 === 0) grow('rock', beside(p, (1.1 + rng() * 0.5) * (rng() > 0.5 ? 1 : -1)), 0.09 + rng() * 0.15);
    if (i % 9 === 0) {
      const { x, y, z } = beside(p, -1.95);
      box(g, x, y + 1, z, 0.11, 2, 0.11, OAK);
      lantern(x, y + 2.2, z);
    }
  }
  picnic(ctx, g, crown, grow, lantern, rng);
  scene.add(bakeDeep(g, { smallBelow: 0.35 }));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(light, 3));
  const glow = new THREE.Points(geometry, new THREE.PointsMaterial({
    map: softDotTexture(), size: 1.6, color: 0xffbe50, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  scene.add(glow);
  const updatePlants = plant(), fly = sunbirds(scene, line);
  let time = 0;
  return (dt, player) => {
    updatePlants(player);
    time += dt;
    fly(time);
    glow.material.opacity = 0.22 + 0.74 * daylight.night;
  };
}
