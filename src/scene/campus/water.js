import * as THREE from 'three';
import { createPuffs } from '../particles.js';
import { daylight } from '../daylight.js';
import { makeRng, bakeDeep, mesh } from '../meshUtils.js';
import { POND, GROTTO, FALLS, STREAM, WATER_Y, LIBRARY_BOX, streamSurface, visualLand } from './terrain.js';

// The water of Highstrand: the falls coming down out of the crag's cleft into
// the pond, the thin spill at their western edge that the ledge path runs
// through, the pond and the grotto's pool, the stream running west, and the
// long fall where it goes over the edge of the mountain. Spray and ripples
// are two small pools drawn in one call each.
//
//   buildWater() → {
//     group                   everything, to add to the scene
//     update(dt, playerPos)   the water flowing, foam at the falls' foot, spray about a man in the falling water
//     splash(x, y, z, size)   white spray thrown up and a ring of ripples (a man going in: size ≈ 1)
//     ripple(x, y, z, size)   a ring spreading on the water (a swimmer's stroke)
//     inFalls(x, y, z)        true inside the falling water's sheet (the spill on the ledge, or the falls themselves)
//   }

const WHITE = new THREE.Color(0xffffff);
const FOAM = new THREE.Color(0xd8eef0);
const MIST = new THREE.Color(0xe8f4f6);

// streaks of falling water: white threads over a pale green-blue sheet, alpha in the picture
function streakTexture(seed, { base = 0.38, threads = 150 } = {}) {
  const rng = makeRng(seed);
  const W = 128;
  const H = 512;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = `rgba(190,228,232,${base})`;
  g.fillRect(0, 0, W, H);
  // threads of water: each brightest in its middle and fading at both ends, so
  // nothing in the sheet has a hard edge; a few darker ones between
  for (let i = 0; i < threads * 2.5; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const h = 50 + rng() * 260;
    const w = 0.7 + rng() * 2.4;
    const a = 0.2 + rng() * 0.65;
    const light = rng() < 0.78;
    const col = light ? '255,255,255' : '70,140,155';
    for (const dy of [0, -H]) {
      for (const dx of [0, -W]) {
        const grd = g.createLinearGradient(0, y + dy, 0, y + dy + h);
        grd.addColorStop(0, `rgba(${col},0)`);
        grd.addColorStop(0.35, `rgba(${col},${light ? a : a * 0.5})`);
        grd.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = grd;
        g.fillRect(x + dx, y + dy, w, h);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// a field of soft ripples for the still water's surface (a bump map)
function rippleTexture(seed) {
  const rng = makeRng(seed);
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 90; i++) {
    const x = rng() * 128;
    const y = rng() * 128;
    const r = 6 + rng() * 22;
    const light = rng() < 0.5;
    for (const dx of [-128, 0, 128]) {
      for (const dy of [-128, 0, 128]) {
        const grd = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        grd.addColorStop(0, light ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)');
        grd.addColorStop(1, 'rgba(128,128,128,0)');
        g.fillStyle = grd;
        g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---------- the rings of ripples: flat quads on the water, one draw call ----------
const RING_VERT = `
attribute float alpha;
varying vec2 vUv;
varying float vAlpha;
void main() {
  vUv = uv;
  vAlpha = alpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const RING_FRAG = `
uniform vec3 uVeil;
varying vec2 vUv;
varying float vAlpha;
void main() {
  float d = length(vUv * 2.0 - 1.0);
  float a = smoothstep(0.66, 0.84, d) * (1.0 - smoothstep(0.88, 1.0, d)) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(0.93, 0.98, 1.0) * uVeil, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function createRings(max = 64) {
  const pos = new Float32Array(max * 4 * 3);
  const uv = new Float32Array(max * 4 * 2);
  const alpha = new Float32Array(max * 4);
  const index = [];
  for (let i = 0; i < max; i++) {
    uv.set([0, 0, 1, 0, 0, 1, 1, 1], i * 8);
    index.push(i * 4, i * 4 + 2, i * 4 + 1, i * 4 + 1, i * 4 + 2, i * 4 + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1));
  geo.setIndex(index);
  const mat = new THREE.ShaderMaterial({ uniforms: { uVeil: { value: daylight.veil } }, vertexShader: RING_VERT, fragmentShader: RING_FRAG, transparent: true, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  const rings = Array.from({ length: max }, () => ({ alive: false }));
  let next = 0;
  function spawn(x, y, z, r0, r1, life, strength = 0.7, delay = 0) {
    const r = rings[next];
    next = (next + 1) % max;
    Object.assign(r, { alive: true, x, y: y + 0.03, z, r0, r1, life, age: -delay, strength });
  }
  function update(dt) {
    for (let i = 0; i < max; i++) {
      const r = rings[i];
      let s = 0;
      let a = 0;
      if (r.alive) {
        r.age += dt;
        if (r.age >= r.life) r.alive = false;
        else if (r.age > 0) {
          const k = r.age / r.life;
          s = r.r0 + (r.r1 - r.r0) * (1 - (1 - k) * (1 - k));
          a = r.strength * (1 - k) * Math.min(1, k * 8);
        }
      }
      const o = i * 12;
      const x = r.x ?? 0;
      const y = r.alive ? r.y : -999;
      const z = r.z ?? 0;
      pos.set([x - s, y, z - s, x + s, y, z - s, x - s, y, z + s, x + s, y, z + s], o);
      alpha.fill(a, i * 4, i * 4 + 4);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.alpha.needsUpdate = true;
  }
  return { mesh, spawn, update };
}

// ---------- falling water ----------

// A sheet of falling water: columns across, rows down; path(t) gives the middle of
// the sheet at t (0 the lip … 1 the foot) as [x0, x1, y, z]
function sheet(path, { cols, rows, map, opacity = 1, repeat = [1, 1], order = 1 }) {
  const pos = new Float32Array((cols + 1) * (rows + 1) * 3);
  const uv = new Float32Array((cols + 1) * (rows + 1) * 2);
  const index = [];
  let len = 0;
  let prev = null;
  const lens = [];
  for (let r = 0; r <= rows; r++) {
    const p = path(r / rows);
    if (prev) len += Math.hypot(p[2] - prev[2], p[3] - prev[3]);
    lens.push(len);
    prev = p;
  }
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const i = r * (cols + 1) + c;
      uv[i * 2] = (c / cols) * repeat[0];
      uv[i * 2 + 1] = 1 - (lens[r] / len) * repeat[1];
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      index.push(a, a + cols + 1, a + 1, a + 1, a + cols + 1, a + cols + 2);
    }
  }
  // white-blue, thinning to nothing at its two edges, whiter as it falls
  const col = new Float32Array((cols + 1) * (rows + 1) * 4);
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const i = (r * (cols + 1) + c) * 4;
      const e = Math.min(c, cols - c);
      const edge = e === 0 ? 0.05 : e === 1 && cols > 4 ? 0.6 : 1;
      const t = r / rows;
      col[i] = 0.86 + 0.14 * t;
      col[i + 1] = 0.95 + 0.05 * t;
      col[i + 2] = 1;
      col[i + 3] = edge * (r === 0 ? 0.7 : 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 4));
  geo.setIndex(index);
  const mat = new THREE.MeshLambertMaterial({ map, transparent: true, opacity, vertexColors: true, side: THREE.DoubleSide, depthWrite: false, emissive: 0x16363c });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = order;
  const set = (time) => {
    for (let r = 0; r <= rows; r++) {
      const t = r / rows;
      const [x0, x1, y, z] = path(t);
      for (let c = 0; c <= cols; c++) {
        const k = c / cols;
        const x = x0 + (x1 - x0) * k;
        const sway = Math.sin(time * 1.7 + x * 0.9 + t * 5.0) * 0.07 * t + Math.sin(time * 0.6 + x * 0.3) * 0.05 * t;
        const i = (r * (cols + 1) + c) * 3;
        pos[i] = x + Math.sin(time * 1.1 + t * 7 + c) * 0.03 * t;
        pos[i + 1] = y;
        pos[i + 2] = z + sway;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  };
  set(0);
  return { mesh, set, map };
}

// The western arm is sheltered by the old footpath. Water lilies collect
// on its banks, leaving the middle open to swimmers. One instanced shoal
// turns under the pads, darting away from anyone approaching in the water.
function inletLife(group) {
  const pads = new THREE.Group();
  const rng = makeRng(403);
  for (const [cx, cz] of [[-38, -40.6], [-43, -40], [-45, -35], [-42, -30.9], [-35, -31.7], [-12.4, -35.5], [-27, -27]]) {
    for (let i = 0; i < 10; i++) {
      const angle = i * 2.4;
      const x = cx + Math.sin(angle) * Math.sqrt(i) * 0.48;
      const z = cz + Math.cos(angle) * Math.sqrt(i) * 0.33;
      if (visualLand(x, z) > WATER_Y - 0.18) continue;
      const r = 0.15 + 0.22 * rng();
      pads.add(mesh(new THREE.CylinderGeometry(r, r, 0.018, 10, 1, false, 0, 5.81), rng() > 0.4 ? 0x538642 : 0x7b9e40, { x, y: WATER_Y + 0.025 + i * 0.002, z, ry: angle }));
      if (i % 4) continue;
      for (let j = 0; j < 8; j++) {
        const a = j * Math.PI / 4;
        const petal = new THREE.OctahedronGeometry(0.1).scale(0.54, 1, 0.45);
        pads.add(mesh(petal, j % 2 ? 0xfddde4 : 0xeb6fac, { x: x + 0.065 * Math.sin(a), y: WATER_Y + 0.1, z: z + 0.065 * Math.cos(a), ry: a, rx: 0.75 }));
      }
      pads.add(mesh(new THREE.IcosahedronGeometry(0.048, 0), 0xffd364, { x, y: WATER_Y + 0.14, z }));
    }
  }
  bakeDeep(pads);
  group.add(pads);
  const n = 11;
  const shoal = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ flatShading: true }), n * 2);
  shoal.position.set(-39.4, WATER_Y, -35.6);
  shoal.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 7);
  const m = new THREE.Object3D();
  const colour = new THREE.Color();
  for (let i = 0; i < n; i++) {
    shoal.setColorAt(2 * i, colour.setHex([0xff8e28, 0xffd472, 0xffeacb][i % 3]));
    shoal.setColorAt(2 * i + 1, colour.setHex(0xf65e2d));
  }
  group.add(shoal);
  let phase = 0;
  return (dt, pos) => {
    if (pos && Math.hypot(pos.x + 39, pos.z + 36) > 40) return;
    const startled = pos && pos.y < 0 && Math.hypot(pos.x + 39, pos.z + 36) < 5;
    phase += dt * (startled ? 0.8 : 0.28);
    for (let i = 0; i < n; i++) {
      const a = phase * (1 + i / 26) + i * 2.4;
      const x = 4.3 * Math.sin(a);
      const z = (1.7 + i * 0.12) * Math.cos(a);
      const yaw = Math.atan2(4.3 * Math.cos(a), -(1.7 + i * 0.12) * Math.sin(a));
      const wag = Math.sin(phase * 31 + i);
      m.position.set(x, -0.29 - 0.1 * Math.sin(a + i), z);
      m.scale.set(0.094, 0.114, 0.29);
      m.rotation.y = yaw + 0.12 * wag;
      m.updateMatrix();
      shoal.setMatrixAt(2 * i, m.matrix);
      m.position.x -= 0.28 * Math.sin(m.rotation.y);
      m.position.z -= 0.28 * Math.cos(m.rotation.y);
      m.rotation.y += 0.5 * wag;
      m.scale.set(0.026, 0.104, 0.13);
      m.updateMatrix();
      shoal.setMatrixAt(2 * i + 1, m.matrix);
    }
    shoal.instanceMatrix.needsUpdate = true;
  };
}

export function buildWater() {
  const group = new THREE.Group();
  group.name = 'water';
  const rng = makeRng(77);

  // ---------- the still water: pond, grotto pool, the cleft's feeding stream ----------
  const bump = rippleTexture(5);
  bump.repeat.set(0.12, 0.12);
  // (the shine is kept tight and dim: broad, it laid the sun's reflection across the pond as a pale
  // column over a swimmer facing the sun — a sparkle is what the water should give back)
  const stillMat = new THREE.MeshPhongMaterial({ color: 0x2e8d96, specular: 0x3d6f74, shininess: 180, transparent: true, opacity: 0.8, bumpMap: bump, bumpScale: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const pondShape = new THREE.Shape(POND.map(([x, z]) => new THREE.Vector2(x, -z)));
  const pondGeo = new THREE.ShapeGeometry(pondShape);
  pondGeo.rotateX(-Math.PI / 2);
  const pond = new THREE.Mesh(pondGeo, stillMat);
  pond.position.y = WATER_Y;
  pond.renderOrder = 1;
  group.add(pond);
  const shoal = inletLife(group);
  const G = GROTTO.pool;
  const poolGeo = new THREE.PlaneGeometry(G.x1 - G.x0 + 0.2, G.z1 - G.z0 + 0.05);
  poolGeo.rotateX(-Math.PI / 2);
  const pool = new THREE.Mesh(poolGeo, stillMat);
  pool.position.set((G.x0 + G.x1) / 2 - 0.1, WATER_Y, (G.z0 + G.z1) / 2 - 0.02);
  group.add(pool);

  // the stream: a ribbon over its bed, flowing west (its ripples drift along it)
  const flow = rippleTexture(9);
  flow.repeat.set(0.5, 0.25);
  const flowMat = new THREE.MeshPhongMaterial({ color: 0x3a96a0, specular: 0x4a7f84, shininess: 160, transparent: true, opacity: 0.82, bumpMap: flow, bumpScale: 0.5, depthWrite: false, side: THREE.DoubleSide });
  {
    const P = STREAM.pts;
    const pts = [];
    for (let i = 0; i < P.length - 1; i++) {
      const [ax, az] = P[i];
      const [bx, bz] = P[i + 1];
      const n = Math.max(2, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5));
      for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    pts.push(P[P.length - 1]);
    const pos = [];
    const uv = [];
    let along = 0;
    const W = STREAM.half + 0.15;
    for (let i = 0; i < pts.length; i++) {
      const [x, z] = pts[i];
      const [nx, nz] = pts[Math.min(pts.length - 1, i + 1)];
      const [px, pz] = pts[Math.max(0, i - 1)];
      let dx = nx - px;
      let dz = nz - pz;
      const L = Math.hypot(dx, dz) || 1;
      dx /= L;
      dz /= L;
      if (i) along += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      const y = streamSurface(Math.max(STREAM.edge - 0.4, x));
      pos.push(x + dz * W, y, z - dx * W, x - dz * W, y, z + dx * W);
      uv.push(0, along, 1, along);
    }
    const index = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, flowMat);
    m.renderOrder = 1;
    group.add(m);
  }
  // the stream in the crag's cleft, running to the lip, round the curb of the library's light-well
  {
    const x0 = -23.9;
    const x1 = -16.1;
    const shape = new THREE.Shape([new THREE.Vector2(x0, 44), new THREE.Vector2(x1, 44), new THREE.Vector2(x1, 58), new THREE.Vector2(x0, 58)]);
    const W = LIBRARY_BOX.well;
    shape.holes.push(new THREE.Path().absarc(W.x, -W.z, W.r + 0.5, 0, Math.PI * 2, true));
    const geo = new THREE.ShapeGeometry(shape, 12);
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, flowMat);
    m.position.y = FALLS.lip;
    group.add(m);
  }

  // ---------- the falls ----------
  const drop = FALLS.lip - WATER_Y;
  const lipZ = FALLS.face + 0.55;
  const fallZ = (t) => lipZ + (FALLS.foot - lipZ) * Math.sqrt(t);
  const fallPath = (spread) => (t) => [FALLS.x0 - spread * t, FALLS.x1 + spread * t, FALLS.lip - drop * t, fallZ(t)];
  const tex1 = streakTexture(21);
  const tex2 = streakTexture(33, { base: 0.12, threads: 90 });
  tex1.repeat.set(1, 1);
  tex2.repeat.set(1, 1);
  const back = sheet(fallPath(0.45), { cols: 10, rows: 22, map: tex1, repeat: [2.2, 3.2], order: 1 });
  const frontPath = (t) => {
    const p = fallPath(0.6)(t);
    return [p[0] + 0.1, p[1] - 0.1, p[2], p[3] + 0.16 + 0.1 * t];
  };
  const front = sheet(frontPath, { cols: 10, rows: 22, map: tex2, repeat: [2.6, 2.4], order: 2 });
  // the spill at the western edge, down the face onto the ledge path
  const tex3 = streakTexture(45, { base: 0.22, threads: 70 });
  const spill = sheet((t) => [FALLS.spill.x0, FALLS.spill.x1, FALLS.lip - 0.3 - (FALLS.lip - 0.3 - GROTTO.ledge) * t, FALLS.face - 0.12 + 0.5 * Math.sqrt(t)], { cols: 3, rows: 14, map: tex3, repeat: [0.6, 3], order: 1 });
  spill.mesh.material.opacity = 0.85;
  group.add(back.mesh, front.mesh, spill.mesh);

  // ---------- the long fall over the mountain's western edge ----------
  const tex4 = streakTexture(57, { base: 0.3, threads: 120 });
  {
    const z = STREAM.pts[STREAM.pts.length - 1][1];
    const steps = [];
    let y = -0.8;
    for (let d = 0; d <= 50; d += 0.6) {
      const free = -0.8 - 4.9 * (d / 2.3) ** 2;
      const land = visualLand(STREAM.edge - 0.3 - d, z) + 0.35;
      y = Math.min(y, Math.max(free, land));
      steps.push([STREAM.edge - 0.3 - d, y]);
      if (y < -128) break;
    }
    const W0 = STREAM.half + 0.1;
    const longFall = sheet((t) => {
      const f = t * (steps.length - 1);
      const i = Math.min(steps.length - 2, Math.floor(f));
      const k = f - i;
      const x = steps[i][0] + (steps[i + 1][0] - steps[i][0]) * k;
      const yy = steps[i][1] + (steps[i + 1][1] - steps[i][1]) * k;
      const w = W0 * (1 - 0.35 * t);
      return [z - w, z + w, yy, x];
    }, { cols: 4, rows: Math.min(70, steps.length), map: tex4, repeat: [1, 14], order: 1 });
    // that sheet runs along x: turn its columns (across z) and rows (down x)
    const pos = longFall.mesh.geometry.attributes.position;
    longFall.set = ((orig) => (time) => {
      orig(time);
      for (let i = 0; i < pos.count; i++) {
        const a = pos.getX(i); // z across
        const b = pos.getZ(i); // x along
        pos.setXYZ(i, b, pos.getY(i), a);
      }
      pos.needsUpdate = true;
      longFall.mesh.geometry.computeVertexNormals();
      longFall.mesh.geometry.computeBoundingSphere();
    })(longFall.set);
    longFall.set(0);
    group.add(longFall.mesh);
    var longSheet = longFall;
  }

  // ---------- spray and rings ----------
  const puffs = createPuffs({ max: 260 });
  puffs.points.renderOrder = 3;
  const rings = createRings(72);
  group.add(puffs.points, rings.mesh);

  function splash(x, y, z, size = 1) {
    const n = Math.round(10 + 16 * size);
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2;
      const sp = (0.6 + rng() * 1.8) * Math.sqrt(size);
      puffs.spawn({
        x: x + Math.cos(a) * 0.2 * size, y: y + 0.05, z: z + Math.sin(a) * 0.2 * size,
        vx: Math.cos(a) * sp, vy: (2.2 + rng() * 3.4) * Math.sqrt(size), vz: Math.sin(a) * sp,
        life: 0.6 + rng() * 0.6, size0: 0.22 * size, size1: (0.7 + rng() * 0.5) * size, alpha: 0.85,
        from: WHITE, to: FOAM, rise: -9.5, drag: 0.8,
      });
    }
    rings.spawn(x, y, z, 0.4 * size, 3.4 * size, 1.6, 0.85);
    rings.spawn(x, y, z, 0.2 * size, 2.0 * size, 1.2, 0.7, 0.3);
  }
  function ripple(x, y, z, size = 0.6) {
    rings.spawn(x, y, z, 0.25 * size, 2.4 * size, 1.1, 0.55);
    if (rng() < 0.5) {
      puffs.spawn({ x, y: y + 0.05, z, vx: (rng() - 0.5) * 0.6, vy: 0.6 + rng() * 0.6, vz: (rng() - 0.5) * 0.6, life: 0.5, size0: 0.15, size1: 0.45, alpha: 0.5, from: WHITE, to: FOAM, rise: -6, drag: 1 });
    }
  }

  // where the falling water is: the spill over the ledge, and the falls' own sheet near its foot
  function inFalls(x, y, z) {
    const S = FALLS.spill;
    if (x > S.x0 - 0.3 && x < S.x1 + 0.3 && z > FALLS.face - 0.3 && z < FALLS.face + 1.2 && y < 4) return true;
    if (x > FALLS.x0 - 0.7 && x < FALLS.x1 + 0.7 && Math.abs(z - fallZ(Math.min(1, Math.max(0, (FALLS.lip - y) / drop)))) < 0.9 && y < 3) return true;
    return false;
  }

  let time = 0;
  let foam = 0;
  let mist = 0;
  let rippleT = 0;
  let spray = 0;
  let spillFoam = 0;
  let edgeMist = 0;
  function update(dt, playerPos) {
    time += dt;
    shoal(dt, playerPos);
    // the water moving
    tex1.offset.y += dt * 1.35;
    tex2.offset.y += dt * 2.1;
    tex3.offset.y += dt * 1.6;
    tex4.offset.y += dt * 1.1;
    bump.offset.x += dt * 0.012;
    bump.offset.y += dt * 0.007;
    flow.offset.y -= dt * 0.35;
    back.set(time);
    front.set(time * 1.15);
    // foam where the falls come down, mist rising off it, rings spreading over the pond
    foam += dt * 26;
    while (foam >= 1) {
      foam -= 1;
      const x = FALLS.x0 - 0.4 + rng() * (FALLS.x1 - FALLS.x0 + 0.8);
      puffs.spawn({
        x, y: WATER_Y + 0.05, z: FALLS.foot + (rng() - 0.5) * 0.9,
        vx: (rng() - 0.5) * 0.8, vy: 0.6 + rng() * 1.4, vz: 0.3 + rng() * 0.9,
        life: 0.9 + rng() * 0.8, size0: 0.5, size1: 1.6 + rng(), alpha: 0.6, from: WHITE, to: FOAM, rise: -0.6, drag: 0.6,
      });
    }
    mist += dt * 4;
    while (mist >= 1) {
      mist -= 1;
      puffs.spawn({
        x: FALLS.x0 + rng() * (FALLS.x1 - FALLS.x0), y: WATER_Y + 0.6, z: FALLS.foot + 0.4,
        vx: (rng() - 0.5) * 0.5, vy: 0.5 + rng() * 0.6, vz: 0.5 + rng() * 0.5,
        life: 2.6 + rng(), size0: 1.8, size1: 4.8, alpha: 0.16, from: MIST, to: MIST, rise: 0.1, drag: 0.2,
      });
    }
    rippleT += dt * 3.2;
    while (rippleT >= 1) {
      rippleT -= 1;
      rings.spawn(FALLS.x0 + rng() * (FALLS.x1 - FALLS.x0), WATER_Y, FALLS.foot + 0.8 + rng() * 1.5, 0.6, 3.6 + rng() * 2, 2.4, 0.45);
    }
    spillFoam += dt * 5;
    while (spillFoam >= 1) {
      spillFoam -= 1;
      puffs.spawn({
        x: FALLS.spill.x0 + rng() * (FALLS.spill.x1 - FALLS.spill.x0), y: GROTTO.ledge + 0.1, z: FALLS.face + 0.35 + rng() * 0.3,
        vx: (rng() - 0.5) * 0.6, vy: 0.4 + rng() * 0.8, vz: 0.2 + rng() * 0.4,
        life: 0.7, size0: 0.3, size1: 0.9, alpha: 0.5, from: WHITE, to: FOAM, rise: -1, drag: 0.8,
      });
    }
    // a white breath of spray where the stream goes over the edge
    edgeMist += dt * 2;
    while (edgeMist >= 1) {
      edgeMist -= 1;
      puffs.spawn({
        x: STREAM.edge - 1.5 - rng() * 2, y: -2 - rng() * 3, z: STREAM.pts[STREAM.pts.length - 1][1] + (rng() - 0.5) * 2,
        vx: -0.4, vy: 0.3, vz: (rng() - 0.5) * 0.4, life: 2.2, size0: 1.2, size1: 3, alpha: 0.18, from: MIST, to: MIST, rise: 0.1, drag: 0.2,
      });
    }
    // a man standing in the falling water: the spray all about him
    if (playerPos && inFalls(playerPos.x, playerPos.y, playerPos.z)) {
      spray += dt * 30;
      while (spray >= 1) {
        spray -= 1;
        const a = rng() * Math.PI * 2;
        puffs.spawn({
          x: playerPos.x + Math.cos(a) * 0.3, y: playerPos.y + 0.4 + rng() * 1.4, z: playerPos.z + Math.sin(a) * 0.3,
          vx: Math.cos(a) * (0.8 + rng()), vy: -0.5 - rng() * 1.5, vz: Math.sin(a) * (0.8 + rng()),
          life: 0.5 + rng() * 0.3, size0: 0.25, size1: 0.8, alpha: 0.55, from: WHITE, to: FOAM, rise: -4, drag: 1.2,
        });
      }
    }
    puffs.update(dt);
    rings.update(dt);
  }

  return { group, update, splash, ripple, inFalls, longSheet };
}
