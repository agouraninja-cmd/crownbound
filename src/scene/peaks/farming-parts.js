import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import { toftKit } from '../toft.js';
import { glowing, halo } from './kit.js';

// GREENMANTLE's own pieces (farming.js stands them): the things of a farm that the shared props (props.js)
// do not have — the village's beasts brought up the mountain, the windmill and the waterwheel (their moving
// parts kept as Groups for P.live), the silo, the grain bins, the weather mast, the beehives, the tractor,
// the dairy, the glass range, the Great Barn's gambrel roof — and the small apparatus the labs are furnished
// with (benchTop, a bale, a jar, a tray of seedlings…).
//
// Every builder returns an UN-BAKED Group built about its own origin, its foot on y = 0 and its front toward
// +z, as props.js does; the caller stands it (P.g / P.put / R.add) and gives it its colliders. A builder that
// has moving parts returns { group, parts } and says which way they turn.

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
export const cone = (r, h, seg = 8) => new THREE.ConeGeometry(r, h, seg);
export const hoop = (r, tube, seg = 16, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
export const lump = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
export const HALF = Math.PI / 2;
const TAU = Math.PI * 2;

// the farm's colours
export const C = {
  barn: 0x9a3b2a, barnDark: 0x6e2a1e, trim: 0xf0ead8, shingle: 0x5e5248, shingleDark: 0x463c34,
  limewash: 0xeae2cc, limeDark: 0xcfc5ac, stone: 0xcfc2a0, stoneDark: 0xa8997a,
  oak: 0x7a5534, oakDark: 0x5a3d26, oakPale: 0x9a7a52, deal: 0xb8935a,
  straw: 0xd8b45a, hay: 0xc2b05c, hayDark: 0x9e8c44, soil: 0x4a3626, soilDark: 0x2e2218, loam: 0x6a4a30,
  steel: 0xb4b9bc, steelDark: 0x6c7276, galv: 0xbcc2c0, iron: 0x3a3a3f, copper: 0xc27c4a, copperDark: 0x9a5a34,
  water: 0x5aa8c0, waterDeep: 0x3f8aa8, glass: 0xbfe6dc, frame: 0x2f4a3e,
  leaf: 0x4f8a3c, leafDark: 0x2f5a3c, leafPale: 0x8fb85a, tomato: 0xd8402a, pepper: 0xe0a020,
  canvas: 0xe6dcc4, paper: 0xf2ecdc, chalk: 0xeeeeea, slate: 0x2c3833,
  tractor: 0x3f7a3a, tractorDark: 0x2c5a2a, rim: 0xe0c040, tyre: 0x262422,
  hive: [0xf2ead4, 0xe8d8a0, 0xbfd6dc, 0xf0d0b0],
};
export const GLOW = { warm: 0xffc070, grow: 0xf6b4ee, green: 0x8cf08a, red: 0xff7a5a, amber: 0xffb84a, white: 0xf4f6ff, blue: 0x8ac8ff };

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};

// a bar from a to b ([x, y, z] each), t thick, in group g
export function bar(g, a, b, t, color, shadow = true) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const m = mesh(box(t, t, va.distanceTo(vb)), color, { shadow });
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), vb.clone().sub(va).normalize());
  g.add(m);
  return m;
}

// ---------- the village's own beasts (scene/toft.js), brought up the mountain ----------

// One beast of toft.js as a Group of its own, facing +x as the village's do ('hen' 'cock' 'goose' 'pig' 'sheep'
// 'lamb' 'goat' 'cow' 'ox' 'pony' 'dog' 'cat'; lying: true for a beast lying down). s scales it (a calf: a cow at 0.55).
export function beast(kind, rng, { lying = false, colour, s = 1 } = {}) {
  const holder = new THREE.Group();
  const c = {
    rng,
    g: holder,
    at(u, v, ry = 0, lift = 0) {
      const sub = new THREE.Group();
      sub.position.set(u, lift, v);
      sub.rotation.y = ry;
      holder.add(sub);
      return sub;
    },
    solid() {},
    ground: () => 0,
  };
  toftKit(c).beast(0, 0, { kind, lying, colour });
  if (s !== 1) holder.scale.setScalar(s);
  return holder;
}
// any other prop of the toft kit the same way: 'coop', 'skep', 'trough', 'haycock', 'rick', 'tool', 'barrow', 'bucket'…
export function toft(name, rng, opts = {}) {
  const holder = new THREE.Group();
  const c = {
    rng,
    g: holder,
    at(u, v, ry = 0, lift = 0) {
      const sub = new THREE.Group();
      sub.position.set(u, lift, v);
      sub.rotation.y = ry;
      holder.add(sub);
      return sub;
    },
    solid() {},
    ground: () => 0,
  };
  toftKit(c)[name](0, 0, opts);
  return holder;
}

// ---------- small things the labs and the yards are made of ----------

// a bench top 0.8 deep × w long at h, with its carcass: the base most apparatus stands on; returns the top's height
export function benchTop(g, { h = 0.86, w = 1.5, d = 0.8, color = 0x5a4430, top = 0x6e5440, x = 0, z = 0 } = {}) {
  add(g, box(w, 0.08, d), top, { x, y: h, z });
  add(g, box(w - 0.06, h - 0.08, d - 0.1), color, { x, y: (h - 0.08) / 2, z: z - 0.02 });
  return h + 0.04;
}
// a steel table on four legs (a kitchen's, a clean bench): returns the top's height
export function steelTable(g, { h = 0.9, w = 1.5, d = 0.8, x = 0, z = 0, shelf = true } = {}) {
  add(g, box(w, 0.05, d), C.steel, { x, y: h - 0.025, z });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.05, h - 0.05, 0.05), C.steelDark, { x: x + sx * (w / 2 - 0.05), y: (h - 0.05) / 2, z: z + sz * (d / 2 - 0.05), shadow: false });
  if (shelf) add(g, box(w - 0.1, 0.03, d - 0.1), tone(C.steel, 0.9), { x, y: 0.18, z, shadow: false });
  return h;
}
// a bale of hay (or straw): its twine round it
export function bale(g, { x = 0, y = 0, z = 0, ry = 0, color = C.hay, w = 0.9, h = 0.4, d = 0.46 } = {}) {
  add(g, box(w, h, d), color, { x, y: y + h / 2, z, ry });
  for (const k of [-0.25, 0.25]) add(g, box(0.02, h + 0.01, d + 0.01), 0x7a6a40, { x: x + Math.cos(ry) * k * w, y: y + h / 2, z: z - Math.sin(ry) * k * w, ry, shadow: false });
}
// a glass jar on a shelf or a bench: a body, its fill, a lid
export function jar(g, { x = 0, y = 0, z = 0, r = 0.06, h = 0.16, fill = 0xd8402a, lid = 0xc9a14a, level = 0.8 } = {}) {
  add(g, cyl(r, r, h, 8), tone(C.glass, 1.08), { x, y: y + h / 2, z, shadow: false });
  add(g, cyl(r * 0.9, r * 0.9, h * level, 8), fill, { x, y: y + (h * level) / 2 + 0.005, z, shadow: false });
  add(g, cyl(r * 1.04, r * 1.04, 0.025, 8), lid, { x, y: y + h + 0.012, z, shadow: false });
}
// a seed tray: a black tray of cells and the seedlings in it (n × m), on top at y
export function seedTray(g, { x = 0, y = 0, z = 0, w = 0.5, d = 0.3, n = 5, m = 3, grown = 0.5, leaf = C.leaf } = {}) {
  add(g, box(w, 0.05, d), 0x2a2622, { x, y: y + 0.025, z, shadow: false });
  add(g, box(w - 0.03, 0.01, d - 0.03), C.soil, { x, y: y + 0.052, z, shadow: false });
  if (grown <= 0) return;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const px = x - w / 2 + (i + 0.5) * (w / n);
      const pz = z - d / 2 + (j + 0.5) * (d / m);
      add(g, cone(0.035 * (0.6 + grown), 0.06 + grown * 0.08, 4), tone(leaf, 0.9 + ((i * 7 + j * 3) % 5) * 0.05), { x: px, y: y + 0.08 + grown * 0.04, z: pz, shadow: false });
    }
  }
}
// a pot with a plant in it (a seedling, a cutting, a young tomato): r the pot's
export function pottedPlant(g, { x = 0, y = 0, z = 0, r = 0.08, h = 0.3, leaf = C.leaf, fruit = null, pot = 0xb5653e } = {}) {
  add(g, cyl(r, r * 0.75, r * 1.4, 6), pot, { x, y: y + r * 0.7, z, shadow: false });
  add(g, cyl(0.008, 0.01, h, 3), 0x5f7a3a, { x, y: y + r * 1.4 + h / 2, z, shadow: false });
  add(g, lump(h * 0.32), leaf, { x, y: y + r * 1.4 + h * 0.75, z, shadow: false });
  if (fruit) add(g, ball(0.03, 5, 4), fruit, { x: x + 0.04, y: y + r * 1.4 + h * 0.45, z: z + 0.04, shadow: false });
}
// a steel milk churn
export function churn(g, { x = 0, y = 0, z = 0, s = 1 } = {}) {
  add(g, cyl(0.2 * s, 0.22 * s, 0.5 * s, 10), C.steel, { x, y: y + 0.25 * s, z });
  add(g, cyl(0.1 * s, 0.2 * s, 0.16 * s, 10), C.steel, { x, y: y + 0.58 * s, z });
  add(g, cyl(0.12 * s, 0.12 * s, 0.08 * s, 10), C.steelDark, { x, y: y + 0.7 * s, z });
  add(g, hoop(0.22 * s, 0.015 * s, 12, 3), C.steelDark, { x, y: y + 0.12 * s, z, rx: HALF, shadow: false });
}
// a steel pail
export function pail(g, { x = 0, y = 0, z = 0, milk = true } = {}) {
  add(g, cyl(0.15, 0.12, 0.28, 10), C.steel, { x, y: y + 0.14, z });
  if (milk) add(g, cyl(0.135, 0.135, 0.01, 10), 0xf6f2e8, { x, y: y + 0.27, z, shadow: false });
  add(g, hoop(0.15, 0.008, 10, 3), C.steelDark, { x, y: y + 0.36, z, shadow: false });
}
// a hurdle (a woven panel) along x, len long, h high
export function hurdle(g, { x = 0, z = 0, len = 1.6, h = 0.95, ry = 0, color = 0x8a6f4c } = {}) {
  const p = new THREE.Group();
  for (let k = 0; k <= Math.round(len / 0.4); k++) add(p, box(0.04, h, 0.04), tone(color, 0.8), { x: -len / 2 + (k * len) / Math.round(len / 0.4), y: h / 2 });
  for (let i = 0; i < 4; i++) add(p, box(len, 0.1, 0.03), tone(color, 0.92 + (i % 2) * 0.12), { y: 0.16 + i * ((h - 0.25) / 3), z: i % 2 ? 0.02 : -0.02 });
  p.position.set(x, 0, z);
  p.rotation.y = ry;
  g.add(p);
}
// a car tyre / a tractor tyre lying or standing: r its outer radius
export function tyre(g, { x = 0, y = 0, z = 0, r = 0.7, w = 0.34, rx = 0, ry = 0, rim = C.rim } = {}) {
  const t = new THREE.Group();
  add(t, hoop(r - w * 0.42, w * 0.42, 16, 6), C.tyre, {});
  add(t, cyl(r * 0.5, r * 0.5, w * 0.6, 12), rim, { rx: HALF });
  add(t, cyl(r * 0.16, r * 0.16, w * 0.8, 8), C.iron, { rx: HALF });
  t.position.set(x, y, z);
  t.rotation.set(rx, ry, 0);
  g.add(t);
  return t;
}

// ======================================================================================
// THE GREAT BARN'S ROOF — a gambrel with its gable to the front, the hayloft door, the hay hood
// ======================================================================================

// Built in the barn's OWN frame (H.group: the front looks along +z, x along the row, y from the pad), over
// H.plan.roofRect. The ridge runs FRONT TO BACK so the gable — the barn's face everyone knows — looks south.
export function gambrelRoof(H, rng) {
  const r = H.plan.roofRect;
  const g = H.group;
  const xm = (r.x0 + r.x1) / 2;
  const a = (r.x1 - r.x0) / 2 + 0.35; // half the span, with the eaves' overhang
  const z0 = r.z0 - 0.3;
  const z1 = r.z1 + 0.6;
  const len = z1 - z0;
  const zm = (z0 + z1) / 2;
  const y0 = r.y;
  const knee = { x: a * 0.66, y: 3.4 };
  const peak = 5.4;
  // the four slopes: slabs from eave to knee and knee to ridge, each side
  const slope = (xa, ya, xb, yb, color) => {
    const L = Math.hypot(xb - xa, yb - ya);
    add(g, box(L + 0.12, 0.22, len), color, { x: xm + (xa + xb) / 2, y: y0 + (ya + yb) / 2, z: zm, rz: Math.atan2(yb - ya, xb - xa) });
  };
  for (const s of [-1, 1]) {
    slope(s * a, -0.15, s * knee.x, knee.y, C.shingle);
    slope(s * knee.x, knee.y, 0, peak, tone(C.shingle, 1.06));
  }
  add(g, box(0.36, 0.26, len + 0.1), C.shingleDark, { x: xm, y: y0 + peak + 0.08, z: zm }); // the ridge
  // the gables: red boards, the pentagon under the roof, inset from its edge; white trim along the rakes
  for (const [z, front] of [[r.z1 + 0.42, true], [r.z0 - 0.12, false]]) {
    const w = a - 0.42;
    const kx = knee.x - 0.3;
    const pts = [];
    for (const dz of [-0.08, 0.08]) pts.push([xm - w, y0 - 0.05, z + dz], [xm + w, y0 - 0.05, z + dz], [xm - kx, y0 + knee.y - 0.25, z + dz], [xm + kx, y0 + knee.y - 0.25, z + dz], [xm, y0 + peak - 0.3, z + dz]);
    g.add(mesh(hull(pts), C.barn));
    // battens: the boards' joints
    for (let x = -w + 0.6; x < w - 0.3; x += 0.6) {
      const ax = Math.abs(x);
      const top = ax > kx ? (knee.y - 0.3) * (1 - (ax - kx) / (w - kx)) : knee.y + (peak - 0.3 - knee.y) * (1 - ax / kx) - 0.25;
      if (top < 0.4) continue;
      add(g, box(0.06, top, 0.05), C.barnDark, { x: xm + x, y: y0 + top / 2, z: z + (front ? 0.1 : -0.1), shadow: false });
    }
    // the white trim along the roof's edge
    for (const s of [-1, 1]) {
      const p1 = [s * w, -0.05];
      const p2 = [s * kx, knee.y - 0.25];
      const p3 = [0, peak - 0.3];
      for (const [p, q] of [[p1, p2], [p2, p3]]) {
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
        add(g, box(L + 0.1, 0.16, 0.08), C.trim, { x: xm + (p[0] + q[0]) / 2, y: y0 + (p[1] + q[1]) / 2, z: z + (front ? 0.14 : -0.14), rz: Math.atan2(q[1] - p[1], q[0] - p[0]), shadow: false });
      }
    }
    if (!front) continue;
    // the hayloft door: a deep dark opening framed in white, its two leaves swung open, X-braced
    const dy = y0 + 0.7;
    add(g, box(2.0, 2.3, 0.12), 0x2a1a14, { x: xm, y: dy + 1.15, z: z + 0.06 });
    add(g, box(2.3, 0.14, 0.12), C.trim, { x: xm, y: dy + 2.35, z: z + 0.16, shadow: false });
    add(g, box(2.3, 0.14, 0.12), C.trim, { x: xm, y: dy - 0.04, z: z + 0.16, shadow: false });
    for (const s of [-1, 1]) {
      add(g, box(0.14, 2.4, 0.12), C.trim, { x: xm + s * 1.08, y: dy + 1.15, z: z + 0.16, shadow: false });
      const leaf = new THREE.Group();
      add(leaf, box(1.0, 2.2, 0.08), C.barn, { x: s * 0.5, y: 1.1 });
      for (const k of [0.06, 2.14]) add(leaf, box(1.0, 0.1, 0.1), C.trim, { x: s * 0.5, y: k, shadow: false });
      add(leaf, box(0.1, 2.4, 0.1), C.trim, { x: s * 0.5, y: 1.1, rz: s * 0.42, shadow: false });
      add(leaf, box(0.1, 2.4, 0.1), C.trim, { x: s * 0.5, y: 1.1, rz: -s * 0.42, shadow: false });
      leaf.position.set(xm + s * 1.02, dy, z + 0.12);
      leaf.rotation.y = -s * 1.25; // swung open, out against the boards
      g.add(leaf);
    }
    // the hay in the loft door, and the hood over it: a beam out from the peak, a pulley, a bale on its rope
    for (let k = 0; k < 3; k++) bale(g, { x: xm - 0.5 + k * 0.5, y: dy, z: z - 0.2, ry: 0.1 * (k - 1), w: 0.6, h: 0.36, d: 0.4 });
    const hy = y0 + peak - 0.1;
    add(g, box(0.24, 0.24, 2.6), C.oakDark, { x: xm, y: hy - 0.6, z: z + 1.1 });
    g.add(mesh(hull([[xm - 0.9, hy - 0.2, z], [xm + 0.9, hy - 0.2, z], [xm - 0.9, hy - 0.2, z + 2.5], [xm + 0.9, hy - 0.2, z + 2.5], [xm, hy + 0.6, z], [xm, hy + 0.6, z + 2.5]]), C.shingle));
    add(g, cyl(0.12, 0.12, 0.12, 8), C.iron, { x: xm, y: hy - 0.85, z: z + 2.2, rz: HALF });
    add(g, box(0.025, 1.7, 0.025), 0xb8a57a, { x: xm, y: hy - 1.75, z: z + 2.3, shadow: false });
    bale(g, { x: xm, y: hy - 3.05, z: z + 2.3, w: 0.7, h: 0.4, d: 0.42 });
  }
  // the cupola on the ridge — a louvred vent with its own little roof — and the weathervane's cockerel
  const cy = y0 + peak + 0.2;
  add(g, box(1.3, 1.1, 1.3), C.trim, { x: xm, y: cy + 0.55, z: zm });
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) add(g, box(1.0, 0.07, 0.06), 0x8a8274, { x: xm, y: cy + 0.3 + k * 0.25, z: zm + s * 0.67, rx: s * 0.3, shadow: false });
  g.add(mesh(new THREE.ConeGeometry(1.15, 1.0, 4).rotateY(Math.PI / 4), C.shingle, { x: xm, y: cy + 1.6, z: zm }));
  add(g, cyl(0.03, 0.03, 1.2, 4), C.iron, { x: xm, y: cy + 2.6, z: zm });
  for (const [dx, dz] of [[0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]]) add(g, box(Math.abs(dx) ? 0.4 : 0.03, 0.03, Math.abs(dz) ? 0.4 : 0.03), C.iron, { x: xm + dx / 2, y: cy + 2.4, z: zm + dz / 2, shadow: false });
  const rooster = new THREE.Group();
  add(rooster, box(0.42, 0.22, 0.03), C.iron, { y: 0.02 });
  add(rooster, box(0.12, 0.16, 0.03), C.iron, { x: 0.18, y: 0.18 });
  add(rooster, box(0.16, 0.26, 0.03), C.iron, { x: -0.2, y: 0.2, rz: 0.4 });
  rooster.position.set(xm, cy + 3.25, zm);
  rooster.rotation.y = 0.6;
  g.add(rooster);
  return { top: y0 + peak + 3.5 };
}

// ======================================================================================
// THE WINDMILL — a limewashed tower mill, its cap, a fantail; the sails a Group of their own
// ======================================================================================

// → { group, sails }: the tower (static, about its foot) and the sails (their hub at sails.position in the
// group's frame, turning about their own z: sails.rotation.z). The sails face +z.
export function windmill(rng, { h = 13, r0 = 3.6, r1 = 2.5 } = {}) {
  const g = new THREE.Group();
  add(g, cyl(r0 + 0.35, r0 + 0.5, 0.9, 10), C.stoneDark, { y: 0.45 });
  add(g, cyl(r1, r0, h, 10), C.limewash, { y: 0.9 + h / 2 });
  for (const y of [h * 0.33, h * 0.66]) add(g, cyl(r0 - ((r0 - r1) * y) / h + 0.06, r0 - ((r0 - r1) * y) / h + 0.06, 0.18, 10), C.limeDark, { y: 0.9 + y, shadow: false });
  // the door and the windows up the south face
  add(g, box(1.2, 2.1, 0.3), C.oakDark, { y: 0.9 + 1.05, z: r0 - 0.05 });
  add(g, box(1.45, 0.2, 0.32), C.stoneDark, { y: 0.9 + 2.15, z: r0 - 0.03 });
  for (const [y, x] of [[4.6, 0.4], [8.0, -0.3], [10.8, 0.2]]) {
    const rr = r0 - ((r0 - r1) * y) / h;
    add(g, box(0.6, 0.8, 0.3), 0x2a2622, { x, y: 0.9 + y, z: rr - 0.05 });
    add(g, box(0.75, 0.1, 0.32), C.stoneDark, { x, y: 0.9 + y - 0.45, z: rr - 0.02, shadow: false });
  }
  // the reefing stage round the tower: a ring of boards on brackets and its rail
  const sy = 0.9 + h * 0.45;
  const sr = r0 - ((r0 - r1) * h * 0.45) / h;
  add(g, cyl(sr + 1.3, sr + 1.3, 0.12, 14), C.oak, { y: sy });
  add(g, hoop(sr + 1.25, 0.05, 20, 4), C.oakDark, { y: sy + 0.95, rx: HALF, shadow: false });
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * TAU;
    add(g, box(0.07, 0.95, 0.07), C.oakDark, { x: Math.cos(a) * (sr + 1.25), y: sy + 0.48, z: Math.sin(a) * (sr + 1.25), shadow: false });
    bar(g, [Math.cos(a) * (sr + 0.05), sy - 1.0, Math.sin(a) * (sr + 0.05)], [Math.cos(a) * (sr + 1.1), sy - 0.05, Math.sin(a) * (sr + 1.1)], 0.1, C.oakDark, false);
  }
  // the cap: a boat-shaped dome of tarred boards on a curb, a finial
  const ty = 0.9 + h;
  add(g, cyl(r1 + 0.25, r1 + 0.2, 0.3, 12), C.oakDark, { y: ty + 0.15 });
  const capGeo = new THREE.SphereGeometry(r1 + 0.35, 12, 6, 0, TAU, 0, HALF);
  const capMesh = mesh(capGeo, 0x4a3a2c, { y: ty + 0.3 });
  capMesh.scale.set(1, 1.25, 1.2);
  g.add(capMesh);
  add(g, ball(0.25, 8, 5), C.copper, { y: ty + 0.3 + (r1 + 0.35) * 1.25 + 0.15 });
  // the windshaft's neck out of the cap's front, and the fantail at its back
  add(g, cyl(0.42, 0.5, 1.6, 10), C.oakDark, { y: ty + 1.3, z: r1 + 0.9, rx: HALF - 0.12 });
  const fy = ty + 1.2;
  bar(g, [0, ty + 0.4, -r1], [0, fy, -r1 - 2.4], 0.14, C.oakDark);
  bar(g, [0.6, ty + 0.4, -r1], [0, fy, -r1 - 2.4], 0.1, C.oakDark);
  bar(g, [-0.6, ty + 0.4, -r1], [0, fy, -r1 - 2.4], 0.1, C.oakDark);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * TAU;
    add(g, box(0.05, 0.9, 0.45), k % 2 ? C.trim : 0xc8c0aa, { y: fy + Math.sin(a) * 0.6, z: -r1 - 2.45, x: Math.cos(a) * 0.6, rz: a, shadow: false });
  }
  // the sails: four stocks through the hub, a lattice and its cloth on each, turned a quarter apart
  const sails = new THREE.Group();
  sails.position.set(0, ty + 1.45, r1 + 1.75);
  add(sails, cyl(0.55, 0.55, 0.6, 10), C.iron, { rx: HALF });
  add(sails, cyl(0.25, 0.25, 0.3, 8), C.copper, { z: 0.4, rx: HALF });
  const len = 8.2;
  for (let k = 0; k < 4; k++) {
    const arm = new THREE.Group();
    arm.rotation.z = (k * Math.PI) / 2 + 0.2;
    add(arm, box(0.22, len, 0.18), C.oakDark, { y: len / 2 + 0.3 });
    // the lattice to the trailing side: bars across, two rails along, the canvas over most of it
    const w = 1.7;
    for (let i = 0; i <= 10; i++) add(arm, box(w, 0.05, 0.05), C.oak, { x: w / 2, y: 1.5 + (i * (len - 1.4)) / 10, z: 0.05, shadow: false });
    for (const x of [w * 0.5, w]) add(arm, box(0.06, len - 1.3, 0.06), C.oak, { x, y: 1.5 + (len - 1.4) / 2, z: 0.05, shadow: false });
    add(arm, box(w - 0.1, len - 2.0, 0.02), C.canvas, { x: w / 2 + 0.02, y: 1.7 + (len - 2.0) / 2, z: 0.1 });
    sails.add(arm);
  }
  g.add(sails);
  return { group: g, sails, height: ty + 1.45 + len + 0.3 };
}

// ======================================================================================
// THE WATERWHEEL — an overshot wheel, its axle along x; the wheel a Group of its own (turn rotation.x)
// ======================================================================================

export function waterwheel(rng, { r = 2.2, w = 1.4 } = {}) {
  const wheel = new THREE.Group();
  for (const s of [-1, 1]) {
    const rim = mesh(hoop(r, 0.1, 20, 4), C.oakDark, { x: (s * w) / 2 });
    rim.rotation.y = HALF;
    wheel.add(rim);
    const inner = mesh(hoop(r * 0.72, 0.07, 18, 4), C.oakDark, { x: (s * w) / 2 });
    inner.rotation.y = HALF;
    wheel.add(inner);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      add(wheel, box(0.1, 0.12, r * 2), C.oak, { x: (s * w) / 2, rx: a });
    }
  }
  add(wheel, cyl(0.24, 0.24, w + 1.0, 10), C.iron, { rz: HALF });
  // the buckets between the rims: boards slanted to hold the water as it falls
  const n = 18;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU;
    add(wheel, box(w, 0.06, 0.6), C.oakPale, { y: Math.cos(a) * (r * 0.86), z: Math.sin(a) * (r * 0.86), rx: -a + 0.5 });
  }
  return wheel;
}

// ======================================================================================
// THE SILO — stone, banded, a dome of copper gone green, a ladder up its side, a chute to the barn
// ======================================================================================

export function silo(rng, { r = 3.0, h = 15 } = {}) {
  const g = new THREE.Group();
  add(g, cyl(r + 0.25, r + 0.35, 0.8, 14), C.stoneDark, { y: 0.4 });
  add(g, cyl(r, r, h, 14), C.stone, { y: 0.8 + h / 2 });
  for (let k = 1; k < 6; k++) add(g, cyl(r + 0.06, r + 0.06, 0.14, 14), C.stoneDark, { y: 0.8 + (k * h) / 6, shadow: false });
  const dome = mesh(new THREE.SphereGeometry(r + 0.15, 14, 6, 0, TAU, 0, HALF), 0x6fae9a, { y: 0.8 + h });
  g.add(dome);
  add(g, ball(0.25, 6, 4), C.copper, { y: 0.8 + h + r + 0.25 });
  // the ladder up the side and its hoops
  for (const dx of [-0.25, 0.25]) add(g, box(0.06, h + 0.6, 0.06), C.iron, { x: dx, y: 0.8 + (h + 0.6) / 2, z: r + 0.28, shadow: false });
  for (let k = 0; k < Math.floor(h / 0.5); k++) add(g, box(0.5, 0.04, 0.04), C.iron, { y: 1.2 + k * 0.5, z: r + 0.28, shadow: false });
  for (let k = 0; k < 6; k++) add(g, hoop(0.42, 0.025, 10, 3), C.iron, { y: 3.5 + k * 2.1, z: r + 0.28, rx: HALF, shadow: false });
  // the doors up the chute (the silage taken out from the top down)
  for (let k = 0; k < 6; k++) add(g, box(0.7, 0.9, 0.1), C.oakDark, { x: 1.2, y: 2 + k * 2.2, z: r - 0.25, ry: -0.4 });
  return g;
}

// ---------- the grain bins: corrugated steel, a cone roof, an auger up to the top ----------
export function grainBin(rng, { r = 2.6, h = 6 } = {}) {
  const g = new THREE.Group();
  add(g, cyl(r + 0.3, r + 0.3, 0.3, 16), C.stoneDark, { y: 0.15 });
  add(g, cyl(r, r, h, 16), C.galv, { y: 0.3 + h / 2 });
  for (let k = 1; k <= 7; k++) add(g, cyl(r + 0.03, r + 0.03, 0.06, 16), tone(C.galv, 0.85), { y: 0.3 + (k * h) / 8, shadow: false });
  add(g, cone(r + 0.25, 1.8, 16), tone(C.galv, 1.05), { y: 0.3 + h + 0.9 });
  add(g, cyl(0.35, 0.35, 0.4, 8), tone(C.galv, 0.9), { y: 0.3 + h + 1.9 });
  add(g, box(0.9, 1.1, 0.12), tone(C.galv, 0.8), { y: 1.0, z: r + 0.02 }); // the hatch
  add(g, box(0.7, 0.7, 0.6), 0x5a5a5e, { x: -r * 0.6, y: 0.65, z: r * 0.75 }); // the aeration fan
  add(g, cyl(0.28, 0.28, 0.1, 10), 0x2a2a2e, { x: -r * 0.6, y: 0.65, z: r * 0.75 + 0.32, rx: HALF });
  return g;
}

// ======================================================================================
// THE WEATHER MAST — a lattice mast, the cup anemometer and the vane (Groups of their own), the screen
// ======================================================================================

export function weatherMast(rng, { h = 11 } = {}) {
  const g = new THREE.Group();
  const legs = [0, 1, 2].map((k) => (k / 3) * TAU);
  const wAt = (y) => 0.6 - (0.42 * y) / h;
  for (const a of legs) bar(g, [Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6], [Math.cos(a) * 0.18, h, Math.sin(a) * 0.18], 0.07, 0xd8d8d0);
  for (let y = 0.6; y < h - 0.4; y += 1.1) {
    for (let k = 0; k < 3; k++) {
      const a = legs[k];
      const b = legs[(k + 1) % 3];
      const r0 = wAt(y);
      const r1 = wAt(y + 1.1);
      bar(g, [Math.cos(a) * r0, y, Math.sin(a) * r0], [Math.cos(b) * r1, y + 1.1, Math.sin(b) * r1], 0.035, 0xc8c8c0, false);
    }
  }
  add(g, cyl(0.06, 0.06, 1.6, 6), 0xd8d8d0, { y: h + 0.8 });
  add(g, box(1.6, 0.06, 0.06), 0xd8d8d0, { y: h + 1.1 }); // the cross-arm
  add(g, cyl(0.015, 0.015, 1.3, 4), C.copper, { y: h + 2.2 }); // the lightning rod
  // the instrument screen at its foot (white louvres on legs), the rain gauge, the sunshine recorder
  const scr = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(scr, box(0.06, 1.1, 0.06), 0xe8e8e0, { x: sx * 0.32, y: 0.55, z: sz * 0.25 });
  add(scr, box(0.8, 0.7, 0.62), 0xf4f4ee, { y: 1.45 });
  for (let k = 0; k < 6; k++) add(scr, box(0.82, 0.03, 0.04), 0xc8c8c0, { y: 1.15 + k * 0.11, z: 0.32, rx: 0.5, shadow: false });
  g.add(mesh(hull([[-0.5, 1.8, -0.4], [0.5, 1.8, -0.4], [-0.5, 1.8, 0.4], [0.5, 1.8, 0.4], [0, 2.05, -0.4], [0, 2.05, 0.4]]), 0xf4f4ee, { x: 1.9, z: 1.2 }));
  scr.position.set(1.9, 0, 1.2);
  g.add(scr);
  add(g, cyl(0.1, 0.1, 0.5, 10), C.copper, { x: -1.6, y: 0.55, z: 1.4 });
  add(g, cyl(0.12, 0.1, 0.1, 10), C.copperDark, { x: -1.6, y: 0.84, z: 1.4 });
  add(g, cyl(0.06, 0.06, 1.0, 6), 0x5a5a5e, { x: -1.6, y: 0.25, z: 1.4 });
  add(g, cyl(0.05, 0.06, 1.2, 6), 0x5a5a5e, { x: 0.3, y: 0.6, z: 2.3 });
  g.add(glowing(ball(0.16, 8, 6), 0xe6f2ff, { x: 0.3, y: 1.34, z: 2.3 }));
  // the cups (turned about y) at one end of the cross-arm, the vane (turned about y) at the other
  const cups = new THREE.Group();
  cups.position.set(0.7, h + 1.25, 0);
  add(cups, cyl(0.03, 0.03, 0.3, 4), 0x5a5a5e, { y: -0.05 });
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * TAU;
    add(cups, box(0.45, 0.02, 0.02), 0x5a5a5e, { x: Math.cos(a) * 0.22, y: 0.1, z: Math.sin(a) * 0.22, ry: -a });
    add(cups, new THREE.SphereGeometry(0.09, 8, 4, 0, TAU, 0, HALF), 0xf0f0e8, { x: Math.cos(a) * 0.45, y: 0.1, z: Math.sin(a) * 0.45, rz: HALF, ry: -a + HALF });
  }
  const vane = new THREE.Group();
  vane.position.set(-0.7, h + 1.25, 0);
  add(vane, cyl(0.025, 0.025, 0.25, 4), 0x5a5a5e, { y: 0 });
  add(vane, box(0.03, 0.03, 0.9), 0x5a5a5e, { y: 0.12 });
  add(vane, box(0.02, 0.28, 0.32), C.tomato, { y: 0.12, z: -0.4 });
  add(vane, cone(0.06, 0.16, 4), 0x5a5a5e, { y: 0.12, z: 0.5, rx: HALF });
  g.add(cups, vane);
  return { group: g, cups, vane };
}

// ======================================================================================
// THE APIARY — box hives on stands (and the bees, a Group of their own)
// ======================================================================================

export function boxHive(rng, { color = C.hive[0], supers = 2 } = {}) {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) add(g, box(0.08, 0.42, 0.55), C.oakDark, { x: sx * 0.24, y: 0.21 });
  add(g, box(0.6, 0.06, 0.62), C.oak, { y: 0.45, z: 0.04 }); // the landing board
  let y = 0.48;
  for (let k = 0; k <= supers; k++) {
    const hh = k === 0 ? 0.3 : 0.2;
    add(g, box(0.5, hh, 0.5), tone(color, 1 - k * 0.04), { y: y + hh / 2 });
    y += hh + 0.005;
  }
  add(g, box(0.58, 0.07, 0.58), C.galv, { y: y + 0.035 });
  add(g, box(0.25, 0.025, 0.02), 0x2a2018, { y: 0.5, z: 0.26, shadow: false }); // the entrance
  return g;
}
export function bees(rng, { n = 14, r = 1.6, h = 1.2 } = {}) {
  const g = new THREE.Group();
  for (let k = 0; k < n; k++) {
    const a = rng() * TAU;
    const rr = r * (0.4 + rng() * 0.6);
    add(g, box(0.05, 0.035, 0.035), k % 3 ? 0x2a2018 : 0xe0b030, { x: Math.cos(a) * rr, y: h * (0.4 + rng() * 0.8), z: Math.sin(a) * rr, ry: -a, shadow: false });
  }
  return g;
}

// ======================================================================================
// THE TRACTOR — an open tractor with its big back wheels, a hitch, a PTO shaft
// ======================================================================================

export function tractor(rng) {
  const g = new THREE.Group();
  // (its length along z: the front, the engine, at +z)
  add(g, box(0.8, 0.5, 2.6), C.tractorDark, { y: 0.85, z: 0.3 }); // the frame
  add(g, box(0.86, 0.75, 1.7), C.tractor, { y: 1.35, z: 0.75 }); // the hood
  add(g, box(0.9, 0.1, 1.75), C.rim, { y: 1.75, z: 0.75, shadow: false });
  add(g, box(0.86, 0.6, 0.08), 0x2a2a2a, { y: 1.3, z: 1.62 }); // the grille
  add(g, cyl(0.08, 0.08, 1.0, 8), 0x2a2a2a, { x: 0.25, y: 2.2, z: 1.0 }); // the stack
  add(g, cyl(0.1, 0.08, 0.1, 8), 0x2a2a2a, { x: 0.25, y: 2.72, z: 1.0 });
  // the seat, the fenders over the back wheels, the wheel to steer by
  add(g, box(0.6, 0.12, 0.5), 0x2a2a2a, { y: 1.55, z: -0.75 });
  add(g, box(0.55, 0.6, 0.1), 0x2a2a2a, { y: 1.85, z: -1.0, rx: -0.2 });
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.5, 12, 1, true, 0, Math.PI), C.tractor, { x: s * 0.82, y: 0.85, z: -0.7, rz: HALF, rx: -HALF }));
  add(g, cyl(0.04, 0.04, 0.6, 5), 0x2a2a2a, { y: 1.7, z: -0.15, rx: 0.6 });
  add(g, hoop(0.2, 0.025, 12, 4), 0x2a2a2a, { y: 1.95, z: 0.0, rx: HALF + 0.6 });
  tyre(g, { x: 0.82, y: 0.85, z: -0.7, r: 0.85, w: 0.42, ry: HALF });
  tyre(g, { x: -0.82, y: 0.85, z: -0.7, r: 0.85, w: 0.42, ry: HALF });
  tyre(g, { x: 0.55, y: 0.42, z: 1.35, r: 0.42, w: 0.22, ry: HALF });
  tyre(g, { x: -0.55, y: 0.42, z: 1.35, r: 0.42, w: 0.22, ry: HALF });
  // the three-point hitch behind: two lower arms, the top link, the PTO stub between
  for (const s of [-1, 1]) bar(g, [s * 0.3, 0.7, -1.0], [s * 0.42, 0.55, -1.9], 0.08, 0x2a2a2a);
  bar(g, [0, 1.25, -1.0], [0, 1.1, -1.8], 0.07, C.rim);
  add(g, cyl(0.05, 0.05, 0.4, 8), C.steel, { y: 0.75, z: -1.2, rx: HALF });
  return g;
}

// a three-bottom plough to go behind it: a frame and three moldboards, on its stand
export function plough(rng) {
  const g = new THREE.Group();
  add(g, box(0.12, 0.12, 2.2), C.tomato, { y: 0.75, ry: 0.35 });
  for (let k = 0; k < 3; k++) {
    const z = -0.7 + k * 0.7;
    const x = Math.sin(0.35) * z;
    add(g, box(0.1, 0.55, 0.1), C.tomato, { x, y: 0.45, z });
    g.add(mesh(hull([[x, 0.05, z + 0.3], [x - 0.05, 0.3, z - 0.1], [x + 0.35, 0.45, z - 0.3], [x + 0.4, 0.1, z - 0.25], [x + 0.05, 0.05, z - 0.1]]), C.steel));
  }
  add(g, box(0.9, 0.08, 0.08), C.tomato, { y: 0.85, z: 0.9 });
  return g;
}

// ======================================================================================
// THE DAIRY — a small limewashed house of cool stone, its slatted vents, a hipped slate roof
// ======================================================================================

export function dairy(rng, { w = 7, d = 7, h = 3.2 } = {}) {
  const g = new THREE.Group();
  add(g, box(w + 0.3, 0.4, d + 0.3), C.stoneDark, { y: 0.2 });
  add(g, box(w, h, d), C.limewash, { y: 0.4 + h / 2 });
  const y = 0.4 + h;
  g.add(mesh(hull([[-w / 2 - 0.5, y, -d / 2 - 0.5], [w / 2 + 0.5, y, -d / 2 - 0.5], [-w / 2 - 0.5, y, d / 2 + 0.5], [w / 2 + 0.5, y, d / 2 + 0.5], [-0.6, y + 2.6, 0], [0.6, y + 2.6, 0]]), 0x5a6068));
  add(g, box(1.6, 0.22, 0.34), 0x3e444a, { y: y + 2.62 });
  // the door (its front is +z) and its lintel, the slatted vents that keep a dairy cool
  add(g, box(1.2, 2.2, 0.1), C.oak, { y: 0.4 + 1.1, z: d / 2 + 0.03 });
  add(g, box(1.5, 0.2, 0.14), C.stoneDark, { y: 0.4 + 2.3, z: d / 2 + 0.04 });
  for (const sx of [-1, 1]) {
    add(g, box(1.1, 0.7, 0.08), 0x3a3430, { x: sx * 2.3, y: 0.4 + 2.0, z: d / 2 + 0.02 });
    for (let k = 0; k < 4; k++) add(g, box(1.14, 0.06, 0.1), C.trim, { x: sx * 2.3, y: 0.4 + 1.72 + k * 0.18, z: d / 2 + 0.05, shadow: false });
    add(g, box(0.08, 0.7, 1.1), 0x3a3430, { x: sx * (w / 2 + 0.02), y: 0.4 + 2.0 });
    for (let k = 0; k < 4; k++) add(g, box(0.1, 0.06, 1.14), C.trim, { x: sx * (w / 2 + 0.05), y: 0.4 + 1.72 + k * 0.18, shadow: false });
  }
  // the word over the door
  add(g, box(1.9, 0.42, 0.06), C.oakDark, { y: 0.4 + 2.75, z: d / 2 + 0.06 });
  add(g, box(1.6, 0.06, 0.02), C.trim, { y: 0.4 + 2.75, z: d / 2 + 0.1, shadow: false });
  return g;
}

// ======================================================================================
// THE GLASS RANGE — a long glasshouse on a low wall, its panes real glass (one mesh, one material), beds within
// ======================================================================================

let glassMat = null;
function paneMaterial() {
  if (glassMat) return glassMat;
  glassMat = new THREE.MeshLambertMaterial({ color: 0xd8f2ea, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
  glassMat.userData.own = true;
  return glassMat;
}
// Along x, len long and w wide; the beds inside are planted (rows of seedlings, a few tomatoes up their canes).
export function glassRange(rng, { len = 18, w = 5, wall = 0.7, eave = 2.0, ridge = 3.4 } = {}) {
  const g = new THREE.Group();
  const frame = C.frame;
  // the dwarf wall and the floor within
  for (const s of [-1, 1]) add(g, box(len, wall, 0.3), C.stone, { y: wall / 2, z: (s * w) / 2 });
  for (const s of [-1, 1]) add(g, box(0.3, wall, w), C.stone, { x: (s * len) / 2, y: wall / 2 });
  add(g, box(len - 0.3, 0.05, w - 0.3), 0x8a7a5a, { y: 0.03, shadow: false });
  // the beds within, either side of the walk down the middle, and what grows in them
  for (const s of [-1, 1]) {
    add(g, box(len - 1.2, 0.5, w * 0.3), C.stoneDark, { y: 0.25, z: s * w * 0.28 });
    add(g, box(len - 1.3, 0.04, w * 0.28), C.soil, { y: 0.52, z: s * w * 0.28, shadow: false });
    for (let x = -len / 2 + 1.0; x < len / 2 - 0.8; x += 0.55) {
      if (s > 0 && (Math.floor(x) % 3 === 0)) {
        add(g, box(0.03, 1.4, 0.03), C.oakPale, { x, y: 1.2, z: s * w * 0.28, shadow: false });
        add(g, lump(0.24), tone(C.leaf, 0.9 + rng() * 0.2), { x, y: 1.4, z: s * w * 0.28, shadow: false });
        add(g, ball(0.05, 5, 4), C.tomato, { x: x + 0.1, y: 1.15, z: s * w * 0.28 + 0.1, shadow: false });
      } else {
        add(g, cone(0.12, 0.3 + rng() * 0.2, 4), tone(C.leafPale, 0.85 + rng() * 0.3), { x, y: 0.7, z: s * w * 0.28 + (rng() - 0.5) * 0.3, shadow: false });
      }
    }
  }
  // the iron frame: posts, eaves, rafters, the ridge, the vents propped open along it
  const rise = ridge - eave;
  const slope = Math.hypot(w / 2, rise);
  const tilt = Math.atan2(rise, w / 2);
  const n = Math.round(len / 1.5);
  for (let i = 0; i <= n; i++) {
    const x = -len / 2 + (i * len) / n;
    for (const s of [-1, 1]) add(g, box(0.07, eave - wall, 0.07), frame, { x, y: wall + (eave - wall) / 2, z: (s * w) / 2, shadow: false });
    add(g, box(0.07, 0.07, slope), frame, { x, y: eave + rise / 2, z: -w / 4, rx: -tilt, shadow: false });
    add(g, box(0.07, 0.07, slope), frame, { x, y: eave + rise / 2, z: w / 4, rx: tilt, shadow: false });
  }
  for (const s of [-1, 1]) add(g, box(len, 0.08, 0.08), frame, { y: eave, z: (s * w) / 2, shadow: false });
  add(g, box(len, 0.1, 0.1), frame, { y: ridge });
  for (let i = 0; i < n; i += 2) {
    const x = -len / 2 + ((i + 0.5) * len) / n;
    add(g, box(len / n - 0.2, 0.04, 0.9), tone(C.glass, 0.95), { x, y: ridge - 0.12, z: -0.55, rx: -tilt - 0.35, shadow: false });
  }
  // the glass itself: every pane in one mesh of its own material
  const panes = [];
  const pushBox = (geo, x, y, z, rx = 0) => {
    geo.rotateX(rx);
    geo.translate(x, y, z);
    panes.push(geo.toNonIndexed());
  };
  for (const s of [-1, 1]) pushBox(new THREE.PlaneGeometry(len, eave - wall).rotateY(0), 0, wall + (eave - wall) / 2, (s * w) / 2);
  for (const s of [-1, 1]) pushBox(new THREE.PlaneGeometry(w, eave - wall).rotateY(HALF), (s * len) / 2, wall + (eave - wall) / 2, 0);
  pushBox(new THREE.PlaneGeometry(len, slope), 0, eave + rise / 2, -w / 4, -HALF - tilt);
  pushBox(new THREE.PlaneGeometry(len, slope), 0, eave + rise / 2, w / 4, -HALF + tilt);
  for (const s of [-1, 1]) {
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([(s * len) / 2, eave, -w / 2, (s * len) / 2, eave, w / 2, (s * len) / 2, ridge, 0], 3));
    panes.push(tri);
  }
  const merged = mergeAll(panes);
  merged.computeVertexNormals();
  const glass = new THREE.Mesh(merged, paneMaterial());
  glass.userData.keep = true;
  glass.renderOrder = 2;
  g.add(glass);
  return g;
}
function mergeAll(geos) {
  let count = 0;
  for (const gg of geos) count += gg.attributes.position.count;
  const pos = new Float32Array(count * 3);
  let o = 0;
  for (const gg of geos) {
    pos.set(gg.attributes.position.array, o);
    o += gg.attributes.position.array.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return out;
}

// cold frames: low boxes with glass lids propped open, seedlings within
export function coldFrame(rng, { len = 2.4, d = 1.1 } = {}) {
  const g = new THREE.Group();
  add(g, box(len, 0.4, 0.08), C.oak, { y: 0.2, z: -d / 2 });
  add(g, box(len, 0.25, 0.08), C.oak, { y: 0.125, z: d / 2 });
  for (const s of [-1, 1]) add(g, box(0.08, 0.4, d), C.oak, { x: (s * len) / 2, y: 0.2 });
  add(g, box(len - 0.1, 0.04, d - 0.1), C.soil, { y: 0.1, shadow: false });
  for (let k = 0; k < 2; k++) {
    const lid = new THREE.Group();
    add(lid, box(len / 2 - 0.05, 0.04, d + 0.05), C.frame, {});
    add(lid, box(len / 2 - 0.15, 0.02, d - 0.05), tone(C.glass, 1.08), { y: 0.02, shadow: false });
    lid.position.set(-len / 4 + (k * len) / 2, 0.62, 0);
    lid.rotation.x = -0.45; // propped open toward the back
    g.add(lid);
  }
  for (let x = -len / 2 + 0.2; x < len / 2 - 0.1; x += 0.24) for (const z of [-0.25, 0.1]) add(g, cone(0.06, 0.14, 4), tone(C.leafPale, 0.9 + rng() * 0.2), { x, y: 0.18, z, shadow: false });
  return g;
}

// ---------- a little stake with a white tag, as every trial plot has ----------
export function plotTag(g, { x = 0, z = 0, ry = 0, color = C.trim } = {}) {
  add(g, box(0.04, 0.6, 0.04), C.oakPale, { x, y: 0.3, z, shadow: false });
  add(g, box(0.26, 0.16, 0.02), color, { x, y: 0.56, z: z + 0.03, ry, shadow: false });
}

// ---------- water in a stone channel (a rill, a leat, a tail race): along z, len long ----------
export function channel(g, { len = 4, w = 0.8, wall = 0.18, h = 0.32, axis = 'z' } = {}) {
  const along = axis === 'z';
  const geo = (a, b, c) => (along ? box(a, b, c) : box(c, b, a));
  for (const s of [-1, 1]) add(g, geo(wall, h, len), C.stoneDark, { x: along ? (s * (w - wall)) / 2 : 0, z: along ? 0 : (s * (w - wall)) / 2, y: h / 2 });
  add(g, geo(w - wall * 2, 0.04, len), C.water, { y: h - 0.1, shadow: false });
  add(g, geo(w - wall * 2, h - 0.12, len), C.stoneDark, { y: (h - 0.12) / 2, shadow: false });
}
export { glowing, halo };
