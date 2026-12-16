import * as THREE from 'three';
import { createPuffs } from '../scene/particles.js';
import { glowSprite } from '../scene/sprites.js';
import { clone as cloneFigure } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mesh, bake, tone } from '../scene/meshUtils.js';
import { IRON, WOOD, WOOD_DARK, ROPE } from '../scene/kit.js';
import { buildFoe, disposeFoe } from './foeMesh.js';

// What the arts look like (src/combat/arts.js decides what they DO). Everything
// here is cheap and makes no light of its own: two puff pools (one that glows,
// one that veils), a handful of pooled glow billboards, unlit rings and blades
// of light, a few lightning lines, and the small solid things an artificer
// leaves on the ground. No post-processing, no lights — the perf rule holds.
//
// The Five Virtues (2026-12-14): the dragic's shadow and the meric's green — vines and a grove on the
// ground, a thorn that stabs up, stones thrown by thought, the glow about a man who holds an element, the
// shape he puts on (a foe's own body, built for him: foeMesh.js) and the copies of his own figure that are
// his false selves and the husk he leaves when he wears another's body.

const C = (hex) => new THREE.Color(hex);

// the colours a look burns in: `core` its glow, `a` → `b` its sparks over their life
export const LOOKS = {
  spark: { core: 0xfff0b8, a: C(0xfff3c4), b: C(0xffa838) },
  fire: { core: 0xffb050, a: C(0xffd070), b: C(0xb82a0c) },
  fireball: { core: 0xff9a3a, a: C(0xffd070), b: C(0xb82a0c) },
  flame: { core: 0xff9a3a, a: C(0xffe08a), b: C(0xa82408) },
  frost: { core: 0xbfeaff, a: C(0xeafcff), b: C(0x3a78c8) },
  wild: { core: 0xc98aff, a: C(0xf0d8ff), b: C(0x6a20b0) },
  crescent: { core: 0xdff2ff, a: C(0xffffff), b: C(0x86b8e8) },
  star: { core: 0xfff0b0, a: C(0xffffff), b: C(0xffb030) },
  lightning: { core: 0xcfe6ff, a: C(0xf2faff), b: C(0x6a98ff) },
  force: { core: 0xd8c8ff, a: C(0xf0e8ff), b: C(0x9a78f0) },
  tempest: { core: 0xc8d4ff, a: C(0xeef2ff), b: C(0x6a60d8) },
  shout: { core: 0xffe6a8, a: C(0xfff4d8), b: C(0xc89a38) },
  ward: { core: 0xfff0b0, a: C(0xfff8dc), b: C(0xe0b040) },
  dust: { core: 0xb8a078, a: C(0xc8b490), b: C(0x8a7858) },
  quarrel: { core: 0xd8d0c0, a: C(0xd8ccb0), b: C(0x8a7858) },
  heavy: { core: 0xe8e0d0, a: C(0xeee2c8), b: C(0x8a7858) },
  pot: { core: 0xff9a3a, a: C(0x6a6258), b: C(0x3a3632) },
  caltrops: { core: 0x8a8a90, a: C(0xb0b0b8), b: C(0x60606a) },
  snare: { core: 0x8a8a90, a: C(0xb0b0b8), b: C(0x60606a) },
  // the dragic's: shadow (a step, a hush, a mind taken), a mind touched, the aura's burst, a stone thrown by thought
  shadow: { core: 0x8a5cd0, a: C(0xb89aff), b: C(0x2a1050) },
  mind: { core: 0xd0b8ff, a: C(0xf0e6ff), b: C(0x7a4ad0) },
  aura: { core: 0x9a4ae0, a: C(0xe0c0ff), b: C(0x3a0a70) },
  stone: { core: 0xa8a090, a: C(0xc0b8a8), b: C(0x6a6458) },
  // the meric's: seeds and vines, a grove, healing — and the four things he takes into his body
  seed: { core: 0xc8e070, a: C(0xe0f0a0), b: C(0x5a8a2a) },
  vines: { core: 0x7ac050, a: C(0xb8e888), b: C(0x2f6a22) },
  grove: { core: 0x8ad868, a: C(0xd0f8b0), b: C(0x3a8a30) },
  heal: { core: 0xb8f0a0, a: C(0xf0ffe0), b: C(0x58b858) },
  wood: { core: 0x8ab858, a: C(0xc8e898), b: C(0x4a6a28) },
  water: { core: 0x78c0f0, a: C(0xd8f0ff), b: C(0x2a68b8) },
  wave: { core: 0x78c0f0, a: C(0xe8f8ff), b: C(0x2a68b8) },
};
const lookOf = (name) => LOOKS[name] ?? LOOKS.spark;

// a blade of wind: a crescent lying level, its bow forward (+z), tapering to both horns
function crescentGeometry(r = 1, sweep = 1.25, thick = 0.34) {
  const SEG = 10;
  const pos = [];
  const at = (a, rad) => [Math.sin(a) * rad, 0, Math.cos(a) * rad - r * 0.72];
  for (let i = 0; i < SEG; i++) {
    const a0 = -sweep + (2 * sweep * i) / SEG;
    const a1 = -sweep + (2 * sweep * (i + 1)) / SEG;
    const w0 = thick * Math.cos((a0 / sweep) * (Math.PI / 2));
    const w1 = thick * Math.cos((a1 / sweep) * (Math.PI / 2));
    const o0 = at(a0, r);
    const o1 = at(a1, r);
    const i0 = at(a0, r - w0);
    const i1 = at(a1, r - w1);
    pos.push(...o0, ...o1, ...i1, ...o0, ...i1, ...i0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return geo;
}

const unlit = (color, opacity = 1) =>
  new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });

// ---------- the solid things (lit like the rest of the world) ----------
// Each is put together and baked ONCE, the first time it is wanted, and handed out as copies that
// share that baked geometry and the world's one baked material: a quarrel loosed, a pot thrown, a
// snare or a springald set down bakes nothing, sends nothing new to the graphics card, and leaves
// nothing behind in the renderer when it is taken up. (A scatter of caltrops is the one exception —
// every scatter is its own — and gives its geometry back as it is cleared: laid().remove().)
const patterns = new Map();
function copyOf(name, build) {
  if (!patterns.has(name)) patterns.set(name, build());
  return patterns.get(name).clone();
}

function quarrelMesh(heavy = false) {
  const g = new THREE.Group();
  const k = heavy ? 1.7 : 1;
  g.add(mesh(new THREE.CylinderGeometry(0.014 * k, 0.014 * k, 0.5 * k, 5), 0x8a6a42, { rx: Math.PI / 2 }));
  g.add(mesh(new THREE.ConeGeometry(0.03 * k, 0.09 * k, 4), IRON, { z: 0.29 * k, rx: Math.PI / 2 }));
  g.add(mesh(new THREE.BoxGeometry(0.002, 0.07 * k, 0.1 * k), 0xd8d0c0, { z: -0.2 * k }));
  g.add(mesh(new THREE.BoxGeometry(0.07 * k, 0.002, 0.1 * k), 0xd8d0c0, { z: -0.2 * k }));
  return bake(g) ?? g;
}

function potMesh() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(0.11, 6, 5), 0x9a5a3a, { y: 0 }));
  g.add(mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.07, 6), 0x8a4e32, { y: 0.11 }));
  g.add(mesh(new THREE.BoxGeometry(0.03, 0.08, 0.03), 0xd8c8a0, { y: 0.17 }));
  return bake(g) ?? g;
}

// a scatter of caltrops over a round of ground: one merged mesh
function caltropsMesh(radius, seed) {
  const g = new THREE.Group();
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const spike = new THREE.TetrahedronGeometry(0.075);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * radius * 0.92;
    g.add(mesh(spike, tone(IRON, 0.9 + rnd() * 0.5), { x: Math.cos(a) * d, y: 0.04, z: Math.sin(a) * d, rx: rnd() * 6, ry: rnd() * 6, shadow: false }));
  }
  return bake(g) ?? g;
}

// a sprung trap: two iron jaws lying open on a plate, a ring and a chain
function snareMesh() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.025, 8), tone(IRON, 0.8), { y: 0.015 }));
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 5 - 0.5) * 2.4;
      g.add(mesh(new THREE.ConeGeometry(0.022, 0.09, 4), tone(IRON, 1.25), {
        x: Math.sin(a) * 0.3, y: 0.05, z: side * (0.08 + Math.cos(a) * 0.22), rx: side * -0.5, shadow: false,
      }));
    }
    g.add(mesh(new THREE.TorusGeometry(0.3, 0.018, 4, 10, Math.PI), IRON, { y: 0.02, z: side * 0.06, rx: Math.PI / 2, rz: side > 0 ? 0 : Math.PI }));
  }
  g.add(mesh(new THREE.TorusGeometry(0.05, 0.012, 4, 6), tone(IRON, 0.9), { x: 0.4, y: 0.02, rx: Math.PI / 2 }));
  return bake(g) ?? g;
}

// a springald: a small bolt-thrower on a trestle. Its 'head' turns to its mark.
function springaldMesh() {
  const g = new THREE.Group();
  const base = new THREE.Group();
  for (const [x, z] of [[-0.26, -0.22], [0.26, -0.22], [-0.26, 0.22], [0.26, 0.22]]) {
    base.add(mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.52, 5), WOOD_DARK, { x, y: 0.25, z, rx: z * 0.5, rz: -x * 0.5 }));
  }
  base.add(mesh(new THREE.BoxGeometry(0.5, 0.06, 0.4), WOOD, { y: 0.5 }));
  base.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 6), WOOD_DARK, { y: 0.58 }));
  g.add(bake(base) ?? base);
  const head = new THREE.Group();
  head.position.y = 0.66;
  head.add(mesh(new THREE.BoxGeometry(0.09, 0.07, 0.86), WOOD, { z: 0.08 })); // the stock
  head.add(mesh(new THREE.BoxGeometry(0.44, 0.3, 0.07), WOOD_DARK, { z: 0.36 })); // the frame the skeins sit in
  head.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 6), ROPE, { x: -0.16, z: 0.36 }));
  head.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 6), ROPE, { x: 0.16, z: 0.36 }));
  head.add(mesh(new THREE.BoxGeometry(0.36, 0.03, 0.04), tone(WOOD, 1.15), { x: -0.32, z: 0.3, ry: 0.5 })); // the two arms
  head.add(mesh(new THREE.BoxGeometry(0.36, 0.03, 0.04), tone(WOOD, 1.15), { x: 0.32, z: 0.3, ry: -0.5 }));
  head.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.5, 5), 0x8a6a42, { y: 0.045, z: 0.2, rx: Math.PI / 2 })); // a bolt lying ready
  head.add(mesh(new THREE.ConeGeometry(0.03, 0.09, 4), IRON, { y: 0.045, z: 0.49, rx: Math.PI / 2 }));
  bake(head);
  head.name = 'head';
  g.add(head);
  return g;
}

// a stone the size of a fist, for the Unseen Hand
function stoneMesh() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.DodecahedronGeometry(0.13, 0), 0x8a8478, { ry: 0.4 }));
  return bake(g) ?? g;
}

// a thorn as long as a spear: built pointing up from the ground it comes out of, a pace tall (scaled to its foe)
function thornMesh() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.ConeGeometry(0.09, 1, 5), 0x4f7a34, { y: 0.5 }));
  g.add(mesh(new THREE.ConeGeometry(0.035, 0.22, 4), 0x6a9a44, { x: 0.07, y: 0.32, rz: -0.9, shadow: false }));
  g.add(mesh(new THREE.ConeGeometry(0.03, 0.18, 4), 0x6a9a44, { x: -0.06, y: 0.55, rz: 0.9, shadow: false }));
  return bake(g) ?? g;
}

// vines up out of a round of ground: arched stems and a few leaves, one merged mesh (its own, as a scatter of
// caltrops is)
function vinesMesh(radius, seed, tall = 1) {
  const g = new THREE.Group();
  let s = seed * 7919 + 104729;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const stem = new THREE.CylinderGeometry(0.022, 0.034, 1, 4);
  const leaf = new THREE.ConeGeometry(0.07, 0.16, 3);
  const n = Math.round(10 + radius * 5);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * radius * 0.94;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const h = (0.35 + rnd() * 0.6) * tall;
    const lean = 0.25 + rnd() * 0.6;
    const yaw = rnd() * Math.PI * 2;
    const green = tone(0x3f6a2a, 0.85 + rnd() * 0.5);
    // two lengths, the upper bent over: an arch of vine
    const low = mesh(stem, green, { x, y: h * 0.25, z, ry: yaw, rz: lean * 0.4, shadow: false });
    low.scale.y = h * 0.5;
    const top = mesh(stem, green, { x: x + Math.cos(yaw) * h * 0.18, y: h * 0.62, z: z - Math.sin(yaw) * h * 0.18, ry: yaw, rz: lean * 1.3, shadow: false });
    top.scale.y = h * 0.45;
    g.add(low, top);
    if (rnd() < 0.7) g.add(mesh(leaf, tone(0x5a9a3a, 0.9 + rnd() * 0.4), { x: x + Math.cos(yaw) * h * 0.3, y: h * 0.8, z: z - Math.sin(yaw) * h * 0.3, rx: rnd() * 3, rz: rnd() * 3, shadow: false }));
  }
  return bake(g) ?? g;
}

export function createArtFx(scene) {
  const root = new THREE.Group();
  root.name = 'art-fx';
  scene.add(root);

  const glow = createPuffs({ max: 320, additive: true }); // sparks, flame, light
  const veil = createPuffs({ max: 110, additive: false }); // dust and smoke
  root.add(glow.points, veil.points);

  // ---- pooled glow billboards (a bolt's head, a flash) ----
  const glows = [];
  function takeGlow(color, size, opacity = 1) {
    let s = glows.find((g) => !g.visible);
    if (!s) {
      s = glowSprite(0xffffff, 1, 1);
      s.visible = false;
      glows.push(s);
      root.add(s);
    }
    s.material.color.set(color);
    s.material.opacity = opacity;
    s.scale.set(size, size, 1);
    s.visible = true;
    return s;
  }
  const freeGlow = (s) => {
    if (s) s.visible = false;
  };

  // ---- flashes: a glow that swells and dies ----
  const flashes = [];
  function flashAt(x, y, z, color, size, life = 0.22) {
    const s = takeGlow(color, size * 0.4, 0.95);
    s.position.set(x, y, z);
    flashes.push({ s, size, life, age: 0 });
  }

  // ---- rings on the ground: a burst's reach, a shout, a storm ----
  const ringGeo = new THREE.RingGeometry(0.82, 1, 28);
  ringGeo.rotateX(-Math.PI / 2);
  const rings = [];
  function ring(x, y, z, r0, r1, life, color, opacity = 0.75) {
    let r = rings.find((q) => !q.mesh.visible);
    if (!r) {
      r = { mesh: new THREE.Mesh(ringGeo, unlit(0xffffff)) };
      r.mesh.visible = false;
      r.mesh.renderOrder = 2;
      rings.push(r);
      root.add(r.mesh);
    }
    Object.assign(r, { r0, r1, life, age: 0, opacity });
    r.mesh.material.color.set(color);
    r.mesh.position.set(x, y + 0.08, z);
    r.mesh.scale.setScalar(r0);
    r.mesh.visible = true;
  }

  // ---- blades of wind ----
  const crescGeo = crescentGeometry();
  function takeCrescent(size) {
    const m = new THREE.Mesh(crescGeo, unlit(LOOKS.crescent.core, 0.85));
    m.scale.setScalar(size);
    m.renderOrder = 2;
    root.add(m);
    return m;
  }

  // ---- lightning: a jagged line between two points, gone in a blink ----
  const bolts = [];
  function lightning(ax, ay, az, bx, by, bz, life = 0.16, color = LOOKS.lightning.core) {
    const N = 9;
    const pts = new Float32Array(N * 3);
    const len = Math.hypot(bx - ax, by - ay, bz - az);
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1);
      const j = i === 0 || i === N - 1 ? 0 : Math.min(0.5, len * 0.07);
      pts[i * 3] = ax + (bx - ax) * k + (Math.random() - 0.5) * j * 2;
      pts[i * 3 + 1] = ay + (by - ay) * k + (Math.random() - 0.5) * j * 2;
      pts[i * 3 + 2] = az + (bz - az) * k + (Math.random() - 0.5) * j * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    line.frustumCulled = false;
    root.add(line);
    bolts.push({ line, life, age: 0 });
    // light along it, so it reads as more than a hairline
    for (let i = 1; i < N - 1; i += 2) {
      glow.spawn({ x: pts[i * 3], y: pts[i * 3 + 1], z: pts[i * 3 + 2], vx: 0, vy: 0, vz: 0, life: 0.22, size0: 0.5, size1: 0.1, alpha: 0.8, from: LOOKS.lightning.a, to: LOOKS.lightning.b });
    }
    flashAt(bx, by, bz, color, 1.6, 0.2);
  }

  // ---- a burst of sparks ----
  function sparks(x, y, z, look, n = 10, speed = 3, size = 0.34, life = 0.5) {
    const L = lookOf(look);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = Math.random();
      const v = speed * (0.4 + Math.random() * 0.8);
      glow.spawn({
        x, y, z, vx: Math.cos(a) * v * (1 - up * 0.5), vy: up * v * 0.9, vz: Math.sin(a) * v * (1 - up * 0.5),
        life: life * (0.6 + Math.random() * 0.7), size0: size, size1: size * 0.2, alpha: 0.9, from: L.a, to: L.b, rise: -3, drag: 2.2,
      });
    }
  }

  // one puff of a trail behind something flying
  function trail(x, y, z, look, size = 0.3) {
    const L = lookOf(look);
    glow.spawn({ x, y, z, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.3) * 0.5, vz: (Math.random() - 0.5) * 0.5, life: 0.32, size0: size, size1: size * 0.15, alpha: 0.75, from: L.a, to: L.b });
  }

  function dust(x, y, z, n = 8, spread = 1, size = 0.7) {
    const L = LOOKS.dust;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = spread * (0.6 + Math.random());
      veil.spawn({ x, y: y + 0.1, z, vx: Math.cos(a) * v, vy: 0.4 + Math.random() * 0.8, vz: Math.sin(a) * v, life: 0.7 + Math.random() * 0.5, size0: size * 0.5, size1: size * 1.6, alpha: 0.42, from: L.a, to: L.b, drag: 2.4 });
    }
  }

  function smoke(x, y, z, n = 3, size = 0.9) {
    for (let i = 0; i < n; i++) {
      veil.spawn({ x: x + (Math.random() - 0.5) * 0.5, y, z: z + (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 0.4, vy: 0.9 + Math.random() * 0.6, vz: (Math.random() - 0.5) * 0.4, life: 1.2 + Math.random() * 0.8, size0: size * 0.5, size1: size * 1.8, alpha: 0.34, from: LOOKS.pot.a, to: LOOKS.pot.b, rise: 0.4 });
    }
  }

  // a tongue of flame: a puff thrown along (dx, dz)
  function flame(x, y, z, dx, dz, reach, look = 'flame') {
    const L = lookOf(look);
    const v = reach / 0.42;
    const a = (Math.random() - 0.5) * 0.6;
    const c = Math.cos(a);
    const s = Math.sin(a);
    glow.spawn({
      x, y, z, vx: (dx * c - dz * s) * v, vy: (Math.random() - 0.3) * 1.2, vz: (dx * s + dz * c) * v,
      life: 0.42 + Math.random() * 0.12, size0: 0.22, size1: 0.95, alpha: 0.8, from: L.a, to: L.b, rise: 2.4, drag: 1.2,
    });
  }

  // ---- the wizard's ward: a shell of light about him ----
  const dome = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), unlit(LOOKS.ward.core, 0.13));
  dome.visible = false;
  dome.renderOrder = 3;
  root.add(dome);
  const domeEdge = new THREE.LineSegments(new THREE.EdgesGeometry(dome.geometry), new THREE.LineBasicMaterial({ color: LOOKS.ward.core, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  dome.add(domeEdge);
  let domeT = 0;

  // ---- what lies on the ground: fire, caltrops, a snare, a springald ----
  const discGeo = new THREE.CircleGeometry(1, 24);
  discGeo.rotateX(-Math.PI / 2);
  function groundDisc(x, y, z, radius, color, opacity) {
    const m = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, fog: true }));
    m.position.set(x, y + 0.05, z);
    m.scale.setScalar(radius);
    m.renderOrder = 1;
    root.add(m);
    return m;
  }

  let seed = 1;
  // a thing left on the ground; the caller keeps the handle and calls remove()
  function laid(kind, x, y, z, radius) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    let head = null;
    if (kind === 'caltrops') {
      group.add(caltropsMesh(radius, seed++));
    } else if (kind === 'snare') {
      group.add(copyOf('snare', snareMesh));
    } else if (kind === 'springald') {
      group.add(copyOf('springald', springaldMesh));
      head = group.getObjectByName('head');
    } else if (kind === 'vines') {
      group.add(vinesMesh(radius, seed++, 1));
    } else if (kind === 'grove') {
      group.add(vinesMesh(radius, seed++, 0.45));
    }
    root.add(group);
    const disc = kind === 'fire' ? groundDisc(x, y, z, radius, 0x2a1408, 0.5)
      : kind === 'caltrops' ? groundDisc(x, y, z, radius, 0x3a332a, 0.22)
        : kind === 'grove' ? groundDisc(x, y, z, radius, 0x4a8a3a, 0.26)
          : kind === 'vines' ? groundDisc(x, y, z, radius, 0x2a3a1a, 0.2) : null;
    return {
      group,
      head,
      remove() {
        root.remove(group);
        // (a scatter's geometry is its own — caltrops, vines; a snare's and a springald's are the shared patterns')
        if (kind === 'caltrops' || kind === 'vines' || kind === 'grove') group.traverse((o) => o.geometry?.dispose());
        if (disc) {
          root.remove(disc);
          disc.material.dispose();
        }
      },
    };
  }

  // ---- a thorn that stabs up out of the ground, stands a breath, and sinks again ----
  const thorns = [];
  function spike(x, y, z, tall = 1.4, life = 0.7) {
    const m = copyOf('thorn', thornMesh);
    m.position.set(x, y, z);
    m.rotation.y = Math.random() * Math.PI * 2;
    m.scale.set(1, 0.01, 1);
    root.add(m);
    thorns.push({ m, tall, life, age: 0 });
  }

  // ---- the glow about a man who holds an element in his body, or goes unheard ----
  let aura = null; // { s, look }
  let auraT = 0;
  function setAura(look) {
    if (!look) {
      if (aura) freeGlow(aura.s);
      aura = null;
      return;
    }
    if (!aura) aura = { s: takeGlow(lookOf(look).core, 2.2, 0.3), look };
    aura.look = look;
    aura.s.material.color.set(lookOf(look).core);
  }

  // ---- another shape for him to wear: a foe's own body, built for him (given back by remove()) ----
  function form(kind) {
    const body = buildFoe(kind, { seed: 1, look: 0 });
    root.add(body.group);
    return {
      body,
      remove() {
        root.remove(body.group);
        disposeFoe(body);
      },
    };
  }

  // ---- a copy of his own figure, as it stands this moment: a false self (ghostly), or the husk he leaves
  // when he wears another's body. It shares his geometry; a ghost's materials are its own, and given back.
  function double(figure, ghostly) {
    const group = cloneFigure(figure);
    group.visible = true;
    const mine = new Map();
    if (ghostly) {
      group.traverse((o) => {
        if (!o.material) return;
        const swapOne = (mat) => {
          if (!mine.has(mat)) {
            const c = mat.clone();
            c.transparent = true;
            c.opacity = 0.55;
            c.depthWrite = false;
            mine.set(mat, c);
          }
          return mine.get(mat);
        };
        o.material = Array.isArray(o.material) ? o.material.map(swapOne) : swapOne(o.material);
        o.castShadow = false;
      });
    }
    root.add(group);
    return {
      group,
      place(x, y, z, yaw, opacity) {
        group.position.set(x, y, z);
        group.rotation.y = yaw;
        if (ghostly && opacity !== undefined) for (const c of mine.values()) c.opacity = opacity;
      },
      remove() {
        root.remove(group);
        for (const c of mine.values()) c.dispose();
        mine.clear();
      },
    };
  }

  function update(dt, player) {
    glow.update(dt);
    veil.update(dt);
    for (let i = thorns.length - 1; i >= 0; i--) {
      const t = thorns[i];
      t.age += dt;
      const k = t.age / t.life;
      if (k >= 1) {
        root.remove(t.m);
        thorns.splice(i, 1);
        continue;
      }
      // up in a tenth of its life, held, and down again at the end
      const up = k < 0.12 ? k / 0.12 : k > 0.75 ? Math.max(0, (1 - k) / 0.25) : 1;
      t.m.scale.set(1, Math.max(0.01, up * t.tall), 1);
    }
    if (aura && player) {
      auraT += dt;
      aura.s.position.set(player.pos.x, player.pos.y + 0.8, player.pos.z);
      const sz = 2.1 + 0.25 * Math.sin(auraT * 3.1);
      aura.s.scale.set(sz, sz, 1);
      aura.s.material.opacity = 0.24 + 0.08 * Math.sin(auraT * 2.3);
      if (Math.random() < dt * 9) trail(player.pos.x + (Math.random() - 0.5) * 0.7, player.pos.y + 0.3 + Math.random() * 1.1, player.pos.z + (Math.random() - 0.5) * 0.7, aura.look, 0.2);
    }
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      f.age += dt;
      const k = f.age / f.life;
      if (k >= 1) {
        freeGlow(f.s);
        flashes.splice(i, 1);
        continue;
      }
      const sz = f.size * (0.4 + 0.6 * Math.sqrt(k));
      f.s.scale.set(sz, sz, 1);
      f.s.material.opacity = 0.95 * (1 - k);
    }
    for (const r of rings) {
      if (!r.mesh.visible) continue;
      r.age += dt;
      const k = r.age / r.life;
      if (k >= 1) {
        r.mesh.visible = false;
        continue;
      }
      const e = 1 - (1 - k) * (1 - k);
      r.mesh.scale.setScalar(r.r0 + (r.r1 - r.r0) * e);
      r.mesh.material.opacity = r.opacity * (1 - k);
    }
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      b.age += dt;
      if (b.age >= b.life) {
        root.remove(b.line);
        b.line.geometry.dispose();
        b.line.material.dispose();
        bolts.splice(i, 1);
      } else {
        b.line.material.opacity = 1 - b.age / b.life;
      }
    }
    if (dome.visible && player) {
      domeT += dt;
      dome.position.set(player.pos.x, player.pos.y + 0.72, player.pos.z);
      dome.rotation.y = domeT * 0.6;
      dome.material.opacity = 0.11 + 0.04 * Math.sin(domeT * 5);
    }
  }

  return {
    root,
    update,
    takeGlow,
    freeGlow,
    flashAt,
    ring,
    takeCrescent,
    // a thing in flight, done with: a crescent's material is its own (its geometry is shared, as a
    // quarrel's and a pot's are, with their material the world's — nothing of those is freed)
    release: (m) => {
      root.remove(m);
      m.material?.dispose?.();
    },
    quarrel: (heavy) => {
      const q = copyOf(heavy ? 'heavy quarrel' : 'quarrel', () => quarrelMesh(heavy));
      root.add(q);
      return q;
    },
    pot: () => {
      const p = copyOf('pot', potMesh);
      root.add(p);
      return p;
    },
    stone: () => {
      const p = copyOf('stone', stoneMesh);
      root.add(p);
      return p;
    },
    spike,
    setAura,
    form,
    double,
    lightning,
    sparks,
    trail,
    dust,
    smoke,
    flame,
    laid,
    setDome(on) {
      dome.visible = on;
    },
    lookOf,
  };
}
