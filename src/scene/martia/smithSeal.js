// An armorer’s display conceals a passage. Local +z faces into the shop.
// Only the two sliding halves, the fingerprint and the spell need their own draws.
import * as THREE from 'three';
import { mesh, bakeDeep, tone } from '../meshUtils.js';

const iron = 0x363236, brass = 0xb37e41, bright = 0xedc78b;
const box = (g, color, x, y, z, w, h, d) =>
  g.add(mesh(new THREE.BoxGeometry(w, h, d), color, { x, y, z, shadow: false }));
function disk(g, color, x, y, z, r, d, n = 16) {
  g.add(mesh(new THREE.CylinderGeometry(r, r, d, n), color, { x, y, z, rx: Math.PI / 2, shadow: false }));
}

// The iron mantle is fixed to the wall. Its two leaves are faced with the
// same pine and display the smith's work alongside the other shields.
export function sealFrame() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    box(g, iron, s * 0.744, 1.2, 0.13, 0.15, 2.3, 0.25);
    box(g, brass, s * 0.69, 1.2, 0.26, 0.015, 2.3, 0.014);
    for (const y of [0.19, 1.14, 2.2]) {
      box(g, 0x585052, s * 0.744, y, 0.25, 0.175, 0.15, 0.05);
      disk(g, brass, s * 0.744, y, 0.29, 0.03, 0.025, 6);
    }
  }
  box(g, iron, 0, 2.37, 0.13, 1.72, 0.18, 0.28);
  box(g, brass, 0, 2.428, 0.28, 1.75, 0.034, 0.025);
  box(g, iron, 1.02, 1.13, 0.10, 0.38, 0.48, 0.2);
  disk(g, brass, 1.02, 1.13, 0.213, 0.183, 0.058);
  disk(g, 0x1b1018, 1.02, 1.13, 0.246, 0.151, 0.026);
  return g;
}

function shutter(upper) {
  const g = new THREE.Group();
  const y = upper ? 1.72 : 0.61;
  box(g, 0x211819, 0, y, 0.128, 1.36, 1.11, 0.066);
  for (let i = -3; i <= 3; i++) {
    box(g, tone(0x75462b, 1 + 0.11 * Math.sin(i * 12.83 + y)), i * 0.19, y, 0.17, 0.185, 1.101, 0.04);
  }
  for (const h of [y - 0.5, y + 0.5]) {
    box(g, iron, 0, h, 0.202, 1.34, 0.084, 0.03);
    for (const x of [-0.59, -0.24, 0.24, 0.59]) disk(g, brass, x, h, 0.218, 0.018, 0.016, 6);
  }
  // Wrought shield, boss and inset studs.
  disk(g, iron, 0, y, 0.225, 0.438, 0.059, 24);
  disk(g, brass, 0, y, 0.253, 0.416, 0.02, 24);
  disk(g, upper ? 0x3e505a : 0x6a2b23, 0, y, 0.264, 0.371, 0.02, 24);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    disk(g, bright, 0.394 * Math.cos(a), y + 0.394 * Math.sin(a), 0.267, 0.015, 0.014, 6);
  }
  disk(g, brass, 0, y, 0.28, 0.174, 0.04);
  const boss = mesh(new THREE.SphereGeometry(0.145, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0x9599a1,
    { y, z: 0.299, rx: Math.PI / 2, shadow: false });
  boss.scale.y = 0.58;
  g.add(boss);
  return bakeDeep(g);
}

function fingerprint() {
  // Broken whorls engraved in the steel. Each ridge is a tapered strip.
  const vertices = [], indices = [];
  for (let n = 0; n < 9; n++) {
    const start = vertices.length / 3;
    const r = 0.011 + 0.012 * n;
    for (let j = 0; j <= 28; j++) {
      const a = -1.24 + 5.55 * j / 28 + Math.sin(n * 0.68) * 0.75;
      const k = 0.004 * Math.pow(Math.sin(j * Math.PI / 28), 0.4);
      for (const d of [r - k, r + k]) {
        vertices.push(Math.cos(a) * d + Math.sin(2 * a) * d * 0.14, Math.sin(a) * d * 1.21, 0);
      }
      const i = start + j * 2;
      if (j) indices.push(i - 2, i - 1, i, i, i - 1, i + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  const print = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: bright, side: THREE.DoubleSide }));
  print.name = 'smith-fingerprint';
  print.position.set(1.02, 1.13, 0.263);
  return print;
}

function tunnel() {
  // A flight of steps behind the display recedes into violet fog.
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `
      varying vec2 v;
      void main() {
        v = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec2 v;
      uniform float time;
      void main() {
        float d = max(abs(v.x), abs(v.y));
        float fog = sin(7.0 * v.y + time + sin(4.1 * v.x - time))
          + sin(6.2 * v.x + 1.6 * time + cos(3.0 * v.y + time));
        float glow = 0.62 + 0.12 * fog;
        float stepLine = 1.0 - smoothstep(0.015, 0.17, fract(4.0 / max(d, 0.2)));
        float light = v.y < -abs(v.x) ? stepLine * 0.69 : stepLine * 0.16;
        vec3 purple = vec3(0.42, 0.08, 1.0);
        vec3 color = purple * ((1.0 - d) * (1.0 - d) * glow + light * d + 0.42 * pow(d, 24.0));
        color += vec3(0.74, 0.46, 1.0) * pow(max(0.0, 1.0 - length(v)), 3.0);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 2.24), material);
  door.name = 'smith-passage';
  door.position.set(0, 1.165, 0.092);
  return door;
}

export function smithSeal(group, origin, geos, materials) {
  const root = new THREE.Group();
  root.position.set(origin.x, 0, origin.z);
  root.rotation.y = origin.facing;
  const upper = shutter(true), lower = shutter(false);
  const print = fingerprint(), door = tunnel();
  root.add(upper, lower, print, door);
  group.add(root);
  root.traverse(o => { if (o.geometry) geos.push(o.geometry); });
  materials.push(print.material, door.material);
  // A violet wisp moves from the caster to Garrick, then coils about his brow.
  const geo = new THREE.BufferGeometry();
  const pos = new THREE.BufferAttribute(new Float32Array(36 * 3), 3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', pos);
  const wisp = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xcc7aff, size: 0.048, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  wisp.frustumCulled = false;
  geos.push(geo);
  materials.push(wisp.material);
  group.add(wisp);
  function show(k, now = 0, castAge = 0, p, smith) {
    door.visible = k > 0;
    door.material.uniforms.time.value = now;
    upper.position.y = 1.14 * k;
    lower.position.y = -upper.position.y;
    lower.visible = k < 1;
    print.material.color.setHex(k > 0 ? 0xcf8aff : castAge ? 0xfff4d0 : bright);
    wisp.visible = castAge > 0;
    if (!wisp.visible) return;
    for (let i = 0; i < pos.count; i++) {
      const f = i / pos.count;
      const t = THREE.MathUtils.smoothstep(castAge - 0.42 * f, 0, 0.5);
      const a = now * 4 + f * Math.PI * 2;
      const r = 0.05 + t * (0.18 + 0.07 * Math.cos(3 * a));
      pos.setXYZ(i, p.x + (smith.x - p.x) * t + Math.cos(a) * r,
        1.38 + 0.14 * t + 0.1 * Math.sin(a * 2) + t * (1 - t), p.z + (smith.z - p.z) * t + Math.sin(a) * r);
    }
    pos.needsUpdate = true;
  }
  show(0);
  return show;
}
