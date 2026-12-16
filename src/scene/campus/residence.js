import * as THREE from 'three';
import { mesh, bakeDeep, hull, makeRng, tone } from '../meshUtils.js';
import { BRASS, OAK_DARK, bookcase, flowerPot, lantern } from './stone.js';
import { DECOR, THEMES } from './housingPlan.js';

export const STOREY = 3.05;
const LINEN = 0xffedc9;
const EBONY = 0x33221f;
const SIDES = [-1, 1];

// Reserve the non-shadow batch for luminous pieces. Windows, lamp glass
// and the hearth all stay bright after dark with no extra scene lights.
const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });
function finish(group) {
  bakeDeep(group);
  for (const m of group.children) if (m.isMesh && !m.castShadow) m.material = GLOW;
  return group;
}

function woodwork(g) {
  return {
    board: (x, y, z, w, h, d, color, more = {}) =>
      g.add(mesh(new THREE.BoxGeometry(w, h, d), color, { x, y, z, ...more })),
    round: (x, y, z, top, bottom, h, color, more = {}) =>
      g.add(mesh(new THREE.CylinderGeometry(top, bottom, h, 10), color, { x, y, z, ...more })),
  };
}

// Each lodge is carried by the trunk of the great tree, with a balcony
// leading to the living quarters of the faculty in its fork.
function facultyTree(g, rng, roof) {
  const { board, round } = woodwork(g);
  const y = STOREY * 2;
  round(0, y / 2, 0, 0.4, 0.67, y, 0x684433);
  round(0, 0.55, 0, 0.62, 0.94, 1.1, 0x593727);
  for (const s of SIDES) {
    round(s * 0.6, y - 1.05, 0, 0.2, 0.35, 2.55, OAK_DARK, { rz: -s * 0.54 });
    round(s * 0.36, y / 2, 0.93, 0.033, 0.033, y, 0xbd9660);
  }
  for (let j = 1; j < 18; j++) board(0, y * j / 18, 0.93, 0.85, 0.09, 0.1, 0xac7e49);

  round(0, y, 0, 2.08, 1.8, 0.3, OAK_DARK);
  round(0, y + 1.42, 0, 1.39, 1.39, 2.57, 0xcd9051);
  for (let i = 0; i < 10; i++) {
    const ry = i * Math.PI / 5;
    const at = (r) => [Math.sin(ry) * r, Math.cos(ry) * r];
    const [x, z] = at(1.42);
    const [u, v] = at(1.92);
    board(x, y + 1.46, z, 0.67, 1.33, 0.12, EBONY, { ry });
    board(x * 1.05, y + 1.46, z * 1.05, 0.52, 1.15, 0.08, 0xffcb71, { ry });
    board(x * 1.09, y + 1.6, z * 1.09, 0.64, 0.07, 0.04, OAK_DARK, { ry });
    if (i !== 0) {
      board(u, y + 0.57, v, 0.1, 1.0, 0.1, OAK_DARK);
      board(u, y + 1.0, v, 1.28, 0.08, 0.09, 0x9e6633, { ry });
    }
  }
  round(0, y + 3.55, 0, 0.5, 2.23, 1.85, roof);
  round(0, y + 5, 0, 0.3, 0.5, 2.3, OAK_DARK);
  lantern(g, { x: 0.8, y: y + 2.15, z: 1.62, chain: 0.34 });
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4;
    const leaves = mesh(new THREE.DodecahedronGeometry(1), tone(0x40754b, 0.78 + rng() * 0.65),
      { x: Math.cos(a) * 1.8, y: y + 5.5 + rng() * 2.45, z: Math.sin(a), ry: a });
    leaves.scale.set(1.6 + rng(), 1.2, 1.6);
    g.add(leaves);
    const h = rng() * 3 + 0.8;
    round(Math.cos(a) * 2.3, y + 5.8 - h / 2, Math.sin(a) * 2.1, 0.1, 0.02, h, 0x407047);
  }
}

// A warm cedar lattice with wraparound balconies and broad, overlapping
// rain eaves. Built once per colourway, then shared across the terraces.
export function lodge(variant) {
  const g = new THREE.Group();
  const far = new THREE.Group();
  const { board } = woodwork(g);
  const outline = woodwork(far);
  const rng = makeRng(3179 + variant);
  const roof = [0x386c60, 0x79483c, 0x3e5566][variant];
  const wood = [0xbc8352, 0xae6c48, 0xa87848][variant];
  const H = STOREY * 9;
  board(0, H / 2, -1, 11.4, H, 9.3, wood);
  outline.board(0, H / 2, -1, 11.4, H, 9.3, wood);
  for (const s of SIDES) {
    for (const x of [-5.65, -2, 2, 5.65]) board(x, H / 2, -1 + s * 4.65, 0.24, H, 0.28, OAK_DARK);
    for (const z of [-2.6, 0.8]) board(5.7 * s, H / 2, z, 0.2, H, 0.24, OAK_DARK);
  }
  for (let floor = 0; floor <= 8; floor++) {
    const h = floor * STOREY;
    outline.board(0, h + 0.04, -1, 12.45, 0.44, 10.45, OAK_DARK);
    board(0, h + 0.14, -1, 12.45, 0.28, 10.45, floor ? OAK_DARK : 0x977657);
    if (floor && floor % 2 === 0) {
      board(0, h - 0.1, -1, 13, 0.2, 11, roof);
      board(0, h - 0.24, -1, 12.65, 0.1, 10.65, BRASS);
    }
    for (const s of SIDES) {
      // Dark recesses, amber panes and wooden tracery facing all four walks.
      for (let bay = -1; bay <= 1; bay++) {
        const x = bay * 3.75;
        const z = -1 + s * 4.7;
        const lit = rng() < 0.36;
        const pane = lit ? 0xfcc378 : 0x385054;
        if (!floor && bay === 0 && s > 0) continue;
        board(x, h + 1.55, z, 2.39, 1.88, 0.1, EBONY);
        board(x, h + 1.55, z + s * 0.07, 2.10, 1.64, 0.08, pane, { shadow: !lit });
        far.add(mesh(new THREE.PlaneGeometry(2.25, 1.76), pane, { x, y: h + 1.55, z, ry: s < 0 ? Math.PI : 0, shadow: !lit }));
        board(x, h + 1.55, z + s * 0.13, 0.1, 1.73, 0.08, OAK_DARK);
        board(x, h + 1.96, z + s * 0.13, 2.2, 0.09, 0.08, OAK_DARK);
        if (floor && s > 0 && rng() < 0.57) {
          board(x, h + 0.7, z + 0.27, 2.2, 0.3, 0.38, 0x965239);
          for (let i = -1; i <= 1; i++) {
            const vine = mesh(new THREE.DodecahedronGeometry(0.36), tone(0x38814b, 0.8 + rng() * 0.5),
              { x: x + i * 0.57, y: h + 0.77, z: z + 0.45 });
            vine.scale.set(1.5, 0.7 + rng() * 1.35, 0.85);
            g.add(vine);
          }
        }
      }
      for (const z of [-4.1, -1, 2.1]) {
        board(s * 5.77, h + 1.52, z, 0.14, 1.83, 2.15, EBONY);
        const lit = rng() < 0.38;
        const pane = lit ? 0xfcc378 : 0x3c5253;
        board(s * 5.83, h + 1.52, z, 0.08, 1.54, 1.9, pane, { shadow: !lit });
        far.add(mesh(new THREE.PlaneGeometry(2, 1.7), pane, { x: s * 5.78, y: h + 1.52, z, ry: s * Math.PI / 2, shadow: !lit }));
        board(s * 5.9, h + 1.52, z, 0.08, 1.7, 0.09, OAK_DARK);
      }
      if (floor) {
        board(0, h + 1.1, -1 + s * 5.09, 12.3, 0.1, 0.11, OAK_DARK);
        for (let x = -6; x <= 6; x += 2) board(x, h + 0.68, -1 + s * 5.09, 0.09, 0.92, 0.09, OAK_DARK);
      }
    }
  }
  for (let i = 0; i < 2; i++) {
    const y = H + i * 0.89;
    const x = 6.64 - i * 1.69, z = 5.87 - i * 1.62;
    const points = [];
    for (const a of SIDES) for (const b of SIDES) points.push([a * x, y, b * z - 1], [a * x * 0.43, y + 1.47, b * z * 0.39 - 1]);
    const cap = mesh(hull(points), tone(roof, 1 + 0.12 * i));
    g.add(cap);
    far.add(cap.clone());
    board(0, y - 0.08, -1, x * 2, 0.17, z * 2, EBONY);
  }
  board(0, H + 2.35, -1, 4.6, 0.19, 3.56, BRASS);
  // The magic eye belongs entirely to the world. No device camera is used.
  board(0, 0.012, 5.42, 2.75, 0.04, 2.5, 0x32645b);
  for (const s of SIDES) {
    board(s * 1.24, 0.04, 5.42, 0.054, 0.018, 2.45, BRASS);
    board(s * 1.11, 0.04, 5.42, 0.045, 0.018, 2.45, LINEN);
    board(s * 1.63, 2.62, 4.06, 0.18, 0.11, 0.82, EBONY);
    board(s * 1.63, 2.38, 4.05, 0.095, 0.1, 0.87, BRASS, { rx: -0.6 });
  }
  for (let j = 0; j < 7; j++) {
    board(-0.9 + j * 0.3, 0.04, 6.4, 0.145, 0.018, 0.145, BRASS, { ry: Math.PI / 4 });
  }
  board(0, 1.27, 3.77, 2.6, 2.54, 0.15, EBONY);
  board(0, 1.24, 3.88, 2.25, 2.48, 0.12, 0x226459);
  for (let x = -1; x <= 1.01; x += 0.25) board(x, 1.22, 3.96, 0.018, 2.43, 0.02, 0x17423f);
  for (const s of SIDES) {
    board(s * 1.17, 1.24, 3.97, 0.06, 2.48, 0.06, BRASS);
    for (const y of [0.25, 2.25]) board(s * 0.93, y, 3.98, 0.51, 0.08, 0.05, BRASS);
    lantern(g, { x: s * 1.65, y: 2, z: 4.2, chain: 0.61 });
  }
  const eye = mesh(new THREE.TorusGeometry(0.39, 0.032, 5, 20), BRASS, { y: 1.52, z: 4 });
  eye.scale.set(1.32, 0.66, 1);
  g.add(eye);
  g.add(mesh(new THREE.SphereGeometry(0.21, 10, 6), 0x55ecd1, { y: 1.52, z: 4, shadow: false }));
  g.add(mesh(new THREE.SphereGeometry(0.1, 10, 6), 0x143838, { y: 1.52, z: 4.13 }));
  flowerPot(g, { x: 3.95, y: 0, z: 4.92, r: 0.56, rng });

  const tree = new THREE.Group();
  tree.position.set(-4.5, 0, 5);
  facultyTree(tree, rng, roof);
  g.add(tree);
  // A few hundred triangles at a distance. Keep the same lights in the
  // same windows, even as the canopy and balcony railings simplify.
  outline.round(-4.5, 4, 5, 0.53, 0.81, 8, OAK_DARK);
  outline.round(-4.5, 7.56, 5, 1.61, 1.61, 2.91, wood);
  const leaves = mesh(new THREE.DodecahedronGeometry(2.71), 0x40754b, { x: -4.5, y: 12, z: 5 });
  leaves.scale.x = 1.4;
  far.add(leaves);
  return new THREE.LOD().addLevel(finish(g), 0).addLevel(finish(far), 84, 0.1);
}

// Every movable furnishing faces +z before the player's quarter turns.
function furnishing(g, id, pal, rng) {
  const { board, round } = woodwork(g);
  const { wood, trim, cloth, accent } = pal;
  const { w, d } = DECOR[id];
  const legs = (h) => {
    for (const a of SIDES) for (const b of SIDES) {
      const x = a * (w / 2 - 0.09), z = b * (d / 2 - 0.09);
      board(x, h / 2, z, 0.1, h, 0.1, trim);
      board(x, 0.08, z, 0.11, 0.07, 0.11, BRASS);
    }
  };
  const pillow = (x, y, z, size, color, rx) => {
    const p = mesh(new THREE.SphereGeometry(1, 10, 7), color, { x, y, z, rx });
    p.scale.set(...size);
    g.add(p);
  };
  const teacup = (x, y, z) => {
    round(x, y, z, 0.13, 0.1, 0.02, LINEN);
    round(x, y + 0.08, z, 0.088, 0.058, 0.13, 0xbad1bc);
    round(x, y + 0.143, z, 0.076, 0.076, 0.01, 0x5d3322);
    g.add(mesh(new THREE.TorusGeometry(0.037, 0.014, 4, 10), LINEN, { x: x + 0.095, y: y + 0.085, z }));
  };

  if (id === 'bed') {
    legs(0.35);
    board(0, 0.36, 0, w, 0.22, d, wood);
    board(0, 0.8, -1.14, w, 0.74, 0.12, trim);
    board(0, 0.86, -1.065, w - 0.2, 0.46, 0.045, cloth);
    board(0, 0.54, 0.04, 1.56, 0.21, 2.22, LINEN);
    for (const s of SIDES) pillow(s * 0.37, 0.73, -0.8, [0.37, 0.13, 0.25], LINEN, 0.16);
    board(0, 0.57, 0.32, 1.59, 0.26, 1.7, cloth);
    board(0, 0.69, -0.43, 1.6, 0.085, 0.25, tone(cloth, 1.33));
    for (const s of SIDES) {
      board(0, 0.58, 0.85 + s * 0.08, 1.6, 0.265, 0.052, accent);
      for (let i = -1; i <= 1; i++) board(0.4 * i, 0.702, 0.18 + s * 0.2, 0.16, 0.01, 0.16, accent, { ry: Math.PI / 4 });
    }
  } else if (id === 'lamp') {
    round(0, 0.05, 0, 0.13, 0.23, 0.1, trim);
    round(0, 0.71, 0, 0.029, 0.053, 1.34, BRASS);
    round(0, 1.52, 0, 0.18, 0.24, 0.36, 0xffcd79, { shadow: false });
    for (const s of SIDES) round(0, 1.52 + s * 0.18, 0, 0.219 - 0.03 * s, 0.219 - 0.03 * s, 0.037, trim);
  } else if (id === 'planter') {
    round(0, 0.32, 0, 0.29, 0.18, 0.62, cloth);
    round(0, 0.59, 0, 0.31, 0.31, 0.06, BRASS);
    round(0, 0.64, 0, 0.26, 0.26, 0.03, trim);
    for (let i = 0; i < 19; i++) {
      const a = i * 2.4;
      const leaf = mesh(new THREE.OctahedronGeometry(1), tone(0x508249, 0.79 + rng() * 0.62));
      leaf.rotation.set(0.16 + 0.67 * rng(), a, 0, 'YXZ');
      leaf.scale.set(0.085, 0.3 + 0.38 * rng(), 0.045);
      leaf.position.y = 0.5;
      leaf.translateY(leaf.scale.y);
      g.add(leaf);
    }
  } else if (id === 'desk' || id === 'table') {
    const h = id === 'desk' ? 0.81 : 0.48;
    legs(h);
    board(0, h - 0.1, 0, w - 0.12, 0.13, d - 0.12, trim);
    board(0, h - 0.02, 0, w, 0.085, d, wood);
    teacup(0.44, h + 0.03, 0);
    for (const s of SIDES) board(-0.13 + s * 0.13, h + 0.06, 0, 0.26, 0.045, 0.34, LINEN, { rz: -s * 0.12 });
    if (id === 'desk') {
      lantern(g, { x: -0.66, y: h + 0.22, z: -0.2, chain: 0 });
      board(-0.45, h + 0.04, 0.06, 0.025, 0.025, 0.31, trim, { ry: -0.29 });
    }
  } else if (id === 'chair' || id === 'sofa') {
    legs(0.25);
    board(0, 0.36, 0, w - 0.14, 0.26, 0.82, cloth);
    board(0, 0.68, -0.32, w - 0.08, 0.7, 0.2, tone(cloth, 0.87), { rx: -0.08 });
    for (const s of SIDES) board(s * (w / 2 - 0.07), 0.46, 0, 0.14, 0.45, d, wood);
    if (id === 'chair') pillow(0, 0.51, 0.04, [0.33, 0.08, 0.34], accent, 0);
    else for (const s of SIDES) {
      pillow(s * 0.48, 0.49, 0.06, [0.47, 0.09, 0.37], tone(cloth, 1.2), 0);
      pillow(s * 0.7, 0.74, -0.06, [0.19, 0.23, 0.11], accent, -0.2);
    }
  } else if (id === 'shelf') {
    bookcase(g, { x: 0, z: -0.21, y: 0, w: w - 0.08, h: 2.15, face: 'pz', rng });
    board(0, 2.16, 0, w, 0.1, d, trim);
  } else if (id === 'hearth') {
    board(0, 0.61, -0.18, 1.45, 1.22, 0.19, EBONY);
    for (const s of SIDES) for (let i = 0; i < 5; i++) {
      board(s * 0.6, 0.12 + i * 0.239, 0, 0.29, 0.232, 0.57, tone(0xb48a69, 0.91 + rng() * 0.19));
    }
    board(0, 0.97, 0, 1.27, 0.38, 0.53, 0xa46241);
    board(0, 1.2, 0, w, 0.11, d, trim);
    board(0, 0.08, 0, w, 0.16, d, 0x715951);
    for (let i = -3; i <= 3; i++) {
      const h = 0.26 + rng() * 0.44;
      g.add(mesh(new THREE.ConeGeometry(0.12, h, 6), i % 2 ? 0xea5930 : 0xffb741, { x: i * 0.105, y: 0.16 + h / 2, z: 0.09, shadow: false }));
    }
    flowerPot(g, { x: 0.38, y: 1.26, z: 0, r: 0.15, rng });
  } else if (id === 'kitchen') {
    board(0, 0.44, 0, w, 0.86, d, trim);
    board(0, 0.91, 0, w, 0.08, d, LINEN);
    for (let i = -1; i <= 1; i++) {
      board(i * 0.7, 0.43, 0.4, 0.65, 0.74, 0.04, cloth);
      board(i * 0.7, 0.68, 0.44, 0.22, 0.04, 0.07, BRASS);
      round(i * 0.27 - 0.61, 1.08, -0.2, 0.11, 0.1, 0.26, i ? accent : cloth);
      round(i * 0.27 - 0.61, 1.23, -0.2, 0.11, 0.11, 0.06, wood);
    }
    teacup(0.79, 0.96, 0.1);
    teacup(0.44, 0.96, -0.03);
    round(0.05, 1.03, 0, 0.16, 0.24, 0.18, EBONY);
    round(0.05, 1.14, 0, 0.06, 0.18, 0.07, BRASS);
  } else if (id === 'rug') {
    board(0, 0.012, 0, w, 0.024, d, cloth);
    for (const s of SIDES) {
      board(s * 1.45, 0.025, 0, 0.05, 0.005, 2.25, accent);
      board(0, 0.025, s * 1.07, 2.85, 0.005, 0.05, accent);
      for (let i = -10; i <= 10; i++) board(s * 1.56, 0.018, i * 0.109, 0.15, 0.018, 0.043, LINEN);
    }
    for (let i = -1; i <= 1; i++) {
      const ry = Math.PI / 4;
      board(i * 0.83, 0.026, 0, 0.55, 0.005, 0.55, accent, { ry });
      board(i * 0.83, 0.029, 0, 0.37, 0.005, 0.37, cloth, { ry });
      board(i * 0.83, 0.032, 0, 0.18, 0.005, 0.18, LINEN, { ry });
    }
  }
}

// Modelled in the same frame as the plan, with a broad window toward the
// walk, and the door at the foot of the plan. The penthouse wraps the view
// around both sides of the room.
export function suiteInterior({ w, d }, { theme, items }) {
  const rng = makeRng(593);
  const g = new THREE.Group();
  const pal = THEMES[theme];
  const { wood, trim, wall, cloth, accent } = pal;
  const { board, round } = woodwork(g);
  const X = w / 2, Z = d / 2;
  const H = STOREY;
  board(0, H + 0.08, 0, w, 0.16, d, tone(wall, 0.81));
  for (let i = 0; i < d * 4; i++) board(0, -0.07, 0.125 + i / 4 - Z, w, 0.14, 0.251, tone(wood, 0.89 + rng() * 0.22));
  for (let i = -2; i <= 2; i++) board(i * (w - 0.3) / 4, H - 0.1, 0, 0.16, 0.2, d, trim);
  for (const s of SIDES) {
    // Tied curtains sweep clear of the view. Brass rings hang on their rod.
    const dx = s * (X - 0.44);
    for (let j = 0; j < 6; j++) {
      const u = s * (0.1 * j - 0.19);
      board(dx + u, 1.87, 0.19 - Z, 0.16, 1.97, 0.12, j % 2 ? cloth : tone(cloth, 1.15), { rz: s * 0.17 });
      board(dx + u + s * 0.1, 0.64, 0.19 - Z, 0.15, 0.95, 0.13, j % 2 ? cloth : tone(cloth, 1.15), { rz: -s * 0.16 });
    }
    board(dx + s * 0.12, 0.99, 0.23 - Z, 0.69, 0.095, 0.12, BRASS);
    board(s * X, 0.43, 0, 0.14, 0.86, d, wood);
    board(s * X, 2.87, 0, 0.16, 0.36, d, trim);
    board(s * X, 1.52, d / 4, 0.12, 2.96, d / 2, wall);
    if (w < 11) board(s * X, 1.52, -d / 4, 0.13, 2.96, d / 2, wall);
    for (const z of [-Z, -Z / 2, 0, Z / 2, Z]) board(s * X, 1.5, z, 0.2, H, 0.16, trim);
    board(s * X, 0.82, 0, 0.26, 0.14, d, trim);
    board(s * X, 0.15, 0, 0.16, 0.3, d, trim);
    // Wall hangings of a sun setting over the fells.
    const z = d / 4;
    board(s * (X - 0.09), 1.85, z, 0.09, 1.34, 1.18, trim);
    board(s * (X - 0.15), 1.85, z, 0.04, 1.2, 1.04, cloth);
    round(s * (X - 0.18), 1.98, z, 0.23, 0.23, 0.04, accent, { rz: Math.PI / 2 });
    for (const f of SIDES) board(s * (X - 0.21), 1.57, z + f * 0.2, 0.05, 0.44, 0.44, f < 0 ? 0x1c514e : 0x4d8970, { rx: Math.PI / 4 });
    lantern(g, { x: s * (X - 0.22), z: -Z / 2, y: 2.23, chain: 0.61 });
  }
  board(0, 0.4, -Z, w, 0.8, 0.18, wood);
  board(0, 0.78, -Z, w, 0.14, 0.28, trim);
  board(0, 2.89, -Z, w, 0.32, 0.19, trim);
  board(0, 2.76, 0.21 - Z, w, 0.06, 0.06, BRASS);
  board(0, 2.31, -Z, w, 0.055, 0.07, trim);
  for (let i = -2; i <= 2; i++) board(i * w / 6, 1.8, -Z, 0.085, 1.99, 0.09, trim);
  board(0, 1.52, Z, w, H, 0.13, wall);
  board(0, 0.43, Z, w, 0.86, 0.17, wood);
  board(0, 0.8, Z, w, 0.12, 0.2, trim);
  board(0, 1.18, Z - 0.13, 1.83, 2.36, 0.12, trim);
  board(0, 1.11, Z - 0.17, 1.55, 2.22, 0.11, wood);
  round(0.56, 1.04, Z - 0.26, 0.07, 0.07, 0.1, BRASS, { rx: Math.PI / 2 });
  for (const item of items) {
    const piece = new THREE.Group();
    furnishing(piece, item.id, pal, rng);
    piece.position.set(item.x, 0, item.z);
    piece.rotation.y = item.turn * Math.PI / 2;
    g.add(piece);
  }
  return finish(g);
}
