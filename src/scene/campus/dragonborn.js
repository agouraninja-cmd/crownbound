import * as THREE from 'three';
import { mesh, tone, bakeDeep } from '../meshUtils.js';

// The campus watch. The head, lower jaw, eyelids and tail have their own
// pivots. The plate rides with the chest as the knight breathes.
export function dragonborn({ name, scales, x, y, z, facing }) {
  const root = new THREE.Group();
  root.name = name;
  const brass = 0xe2ad52, steel = 0x9badb5, dark = 0x29354a, mantle = 0x234667;
  const chin = tone(scales, 1.48), brow = tone(scales, 0.68), horn = 0xeed5a0;
  const bone = (X, Y, Z) => {
    const g = new THREE.Group();
    g.position.set(X, Y, Z);
    return g;
  };
  const oval = (g, c, x, y, z, a, b, d, rz = 0, rx = 0) => {
    const part = mesh(new THREE.IcosahedronGeometry(1, 1), c, { x, y, z, rz, rx });
    part.scale.set(a, b, d);
    g.add(part);
  };
  const ring = (g, c, x, y, z, r, base, h, rz = 0, rx = 0, depth = 1) => {
    const part = mesh(new THREE.CylinderGeometry(r, base, h, 9), c, { x, y, z, rz, rx });
    part.scale.z = depth;
    g.add(part);
  };
  const chest = bone(0, 0.88, 0);
  const head = bone(0, 0.76, 0.035);
  const jaw = bone(0, 0.04, 0.075);
  const tail = bone(0, 0.81, -0.105);
  const eyes = bone(0, 0.165, 0.142);

  // Riveted greaves, alternating faulds over the tunic, and folded shoulders.
  for (const s of [-1, 1]) {
    const x = 0.15 * s;
    oval(root, dark, x, 0.09, 0.05, 0.119, 0.096, 0.2);
    oval(root, steel, x, 0.108, 0.135, 0.118, 0.076, 0.14);
    ring(root, dark, x, 0.45, 0, 0.117, 0.082, 0.74);
    ring(root, steel, x, 0.293, 0, 0.105, 0.093, 0.291);
    ring(root, brass, x, 0.405, 0, 0.114, 0.109, 0.032);
    oval(root, 0x58667a, x, 0.492, 0.067, 0.122, 0.129, 0.074);
    oval(root, brass, x, 0.5, 0.136, 0.044, 0.049, 0.021);
    ring(chest, dark, s * 0.325, 0.285, 0, 0.111, 0.077, 0.49, s * 0.14);
    for (let i = 0; i < 3; i++) {
      ring(chest, i === 2 ? brass : steel, s * 0.335, 0.369 + i * 0.079, 0, 0.102, 0.136, 0.125, s * 0.18);
    }
    oval(chest, 0x788c9f, s * 0.319, 0.538, 0, 0.19, 0.13, 0.2, s * 0.152);
    for (let i = 0; i < 3; i++) oval(chest, brass, s * (0.295 + i * 0.055), 0.529, 0.195 - i * i * 0.004, 0.016, 0.016, 0.016);
    ring(chest, steel, s * 0.352, -0.015, 0.065, 0.115, 0.08, 0.268, -s * 0.13, -0.405);
    ring(chest, brass, s * 0.34, -0.115, 0.106, 0.093, 0.083, 0.04, -s * 0.13, -0.405);
    oval(chest, brow, s * 0.328, -0.191, 0.132, 0.073, 0.106, 0.081);
    for (let i = -1; i < 2; i++) oval(chest, scales, s * 0.34, -0.221, 0.14 + i * 0.038, 0.055, 0.076, 0.023);
  }
  ring(root, mantle, 0, 0.71, 0, 0.206, 0.331, 0.4, 0, 0, 0.72);
  ring(root, brass, 0, 0.537, 0, 0.33, 0.333, 0.021, 0, 0, 0.72);
  ring(root, dark, 0, 0.884, 0, 0.244, 0.254, 0.116, 0, 0, 0.78);
  oval(root, brass, 0, 0.883, 0.19, 0.081, 0.061, 0.034);
  ring(chest, scales, 0, 0.648, 0, 0.144, 0.16, 0.312);
  ring(chest, steel, 0, 0.321, 0, 0.311, 0.204, 0.502, 0, 0, 0.752);
  ring(chest, mantle, 0, 0.601, 0, 0.169, 0.333, 0.131, 0, 0, 0.787);
  ring(chest, brass, 0, 0.657, 0, 0.174, 0.211, 0.04, 0, 0, 0.867);
  for (let i = 0; i < 3; i++) ring(chest, i === 1 ? dark : 0x86969e, 0, 0.099 + i * 0.072, 0, 0.228 + i * 0.012, 0.248 + i * 0.012, 0.08, 0, 0, 0.75);
  for (const s of [-1, 1]) oval(chest, brass, s * 0.069, 0.476, 0.22, 0.04, 0.137, 0.026, -s * 0.58);
  oval(chest, brass, 0, 0.409, 0.222, 0.063, 0.079, 0.031);
  oval(chest, 0x51cab4, 0, 0.409, 0.248, 0.038, 0.053, 0.022);
  // A heavy tapered tail with a sawtooth ridge.
  for (let i = 0; i < 8; i++) {
    const t = i / 8, r = 0.13 - t * 0.112;
    const y = -0.704 * Math.sin(t * 1.7);
    oval(tail, scales, 0, y, -t * 0.93, r, r + 0.071 * (1 - t), 0.15, 0, -0.65 * (1 - t));
    ring(tail, brass, 0, y + r, -t * 0.93, 0, r * 0.48, r * 1.2, 0, -0.5);
  }

  // Scaled cheeks sweeping back under a pair of segmented ivory horns.
  oval(head, scales, 0, 0.12, 0, 0.192, 0.205, 0.207);
  oval(head, scales, 0, 0.099, 0.172, 0.15, 0.09, 0.188);
  oval(jaw, dark, 0, 0, 0.119, 0.135, 0.04, 0.15);
  oval(jaw, chin, 0, -0.036, 0.116, 0.129, 0.053, 0.148);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const b = i * 0.045;
      ring(head, i === 0 ? brass : horn, s * (0.126 + b), 0.291 + b * 1.5, -0.054 - b * 1.59, 0.055 - i * 0.027, 0.082 - i * 0.027, 0.13, -s * 0.41, -0.73);
      ring(head, i % 2 ? scales : brow, s * (0.185 + b * 0.37), 0.039 + b * 1.5, -0.02 - b, 0, 0.067, 0.203, -s * 0.74, -0.97);
    }
    oval(head, brow, s * 0.12, 0.219, 0.139, 0.091, 0.039, 0.082, s * 0.27);
    oval(eyes, dark, s * 0.122, 0, 0.008, 0.053, 0.048, 0.047);
    oval(eyes, 0xffcc39, s * 0.123, 0, 0.022, 0.038, 0.035, 0.041);
    oval(eyes, 0x24212b, s * 0.119, 0, 0.061, 0.009, 0.028, 0.01);
    oval(head, brow, s * 0.08, 0.121, 0.299, 0.034, 0.027, 0.036);
    oval(head, dark, s * 0.08, 0.13, 0.317, 0.018, 0.021, 0.026);
    ring(head, horn, s * 0.102, 0.032, 0.259, 0.022, 0, 0.069);
  }
  for (let i = 0; i < 4; i++) ring(head, i === 0 ? brass : brow, 0, 0.308 - i * 0.04, 0.025 - i * 0.068, 0, 0.067, 0.105 + 0.021 * i, 0, -0.63);
  for (const g of [root, chest, head, jaw, eyes, tail]) bakeDeep(g);
  head.add(jaw, eyes);
  chest.add(head);
  root.add(chest, tail);
  root.position.set(x, y, z);
  root.rotation.y = facing;
  return {
    group: root,
    update(t, dt, p, speaking) {
      const dx = p.x - x, dz = p.z - z;
      const d = Math.hypot(dx, p.y - y, dz);
      root.visible = d < 42;
      if (!root.visible) return;
      const pace = t * 1.94 + x;
      const angle = Math.atan2(dx, dz) - facing;
      const turn = Math.atan2(Math.sin(angle), Math.cos(angle));
      const target = d < 6 && Math.abs(turn) < 2.2 ? THREE.MathUtils.clamp(turn, -1.07, 1.07) : Math.sin(pace * 0.39) * 0.38;
      head.rotation.y = THREE.MathUtils.damp(head.rotation.y, target, 6, dt);
      head.rotation.x = Math.sin(pace) * 0.021 + (d < 4 ? 0.14 : 0) + (speaking ? 0.051 * Math.sin(t * 7) : 0);
      chest.position.y = 0.88 + Math.sin(pace) * 0.009;
      jaw.rotation.x = speaking ? 0.12 + Math.sin(t * 17) * 0.095 : 0.012;
      tail.rotation.y = Math.sin(pace * 0.8) * 0.23;
      eyes.scale.y = Math.min(1, Math.abs((t + Math.abs(x)) % 4.311 - 2) * 13 + 0.03);
    },
  };
}
