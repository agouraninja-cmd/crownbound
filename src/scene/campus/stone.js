import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';

// The sandstone kit: what Highstrand University is built of. Warm tan stone
// the colour of a beach in the late sun, terracotta and verdigris-copper
// roofs, arched windows, battlements, round towers — a castle, but one made
// for sitting in the sun with a book rather than for keeping anyone out.
//
// Everything here adds plain mesh() pieces to a Group, to be folded into a
// few draw calls by bakeDeep() once a building is done (meshUtils.js). Every
// piece is square to x and z: the campus is laid out on its own grid, and the
// floors and colliders that go with it (floors.js) are too.

export const SAND = 0xdcc49e; // the walls
export const SAND_LIGHT = 0xebdcbd; // dressings: arches, string courses, copings
export const SAND_DARK = 0xc6a77e; // the plinth, shaded courses
export const SAND_DEEP = 0xa98a62; // reveals and the insides of openings
export const PAVING = 0xe5d5b3;
export const PAVING_DARK = 0xcdb68e;
export const TERRACOTTA = 0xc46a43;
export const TERRACOTTA_DARK = 0xa8553a;
export const COPPER = 0x72b0a0; // weathered copper: the towers' caps, the dome
export const COPPER_DARK = 0x5b9384;
export const OPENING = 0x3b3029; // the dark of a doorway or a window seen from outside
export const OAK = 0x7a5534;
export const OAK_DARK = 0x5a3d26;
export const BRASS = 0xc9a14a;
export const SLATE = 0x2c3833; // the boards and the desks' slates
export const CLOTH_TEAL = 0x2f7f7a; // the university's colours: sea-teal and sand-gold
export const CLOTH_GOLD = 0xd7a83f;
export const WATER = 0x4fc0c2;

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// A stone, a shade off its neighbours: walls built of many pieces must not look stamped
export function stoneTone(rng, base = SAND, spread = 0.05) {
  return tone(base, 1 + (rng() - 0.5) * 2 * spread);
}

// ---------- walls ----------

// A wall along one axis, with openings (doors and windows) left in it.
//   axis   'x': the wall runs along x at z = at · 'z': it runs along z at x = at
//   from, to   its ends along that axis · y0, y1 its foot and top · t its thickness
//   openings   [{ a0, a1, b0, b1, arch }]: along the axis a0..a1, and from b0 up to b1;
//              arch: the top rounded (its spring is a half-width below b1), with a ring of
//              light dressed stones round it
//   color, rng   the stone, and the run of chance that shades it piece by piece
//   dress        the colour of the dressed stones round an arch
//   ring         false: no ring of dressed stones round the arches (a back wall's windows, where
//                nobody looks closely: a ring is eighteen little stones an arch) — or say so
//                for one opening with { …, ring: false }
// Returns the boxes it laid, as { minX, maxX, minY, maxY, minZ, maxZ } — the camera's guard.
export function wall(g, { axis, at, from, to, y0, y1, t = 0.6, openings = [], color = SAND, rng = Math.random, dress = SAND_LIGHT, ring = true }) {
  const boxes = [];
  const lay = (a0, a1, b0, b1, c = color, inset = 0) => {
    if (a1 - a0 < 1e-3 || b1 - b0 < 1e-3) return;
    const len = a1 - a0;
    const h = b1 - b0;
    const mid = (a0 + a1) / 2;
    const th = t - inset * 2;
    const m = axis === 'x' ? mesh(box(len, h, th), c, { x: mid, y: (b0 + b1) / 2, z: at }) : mesh(box(th, h, len), c, { x: at, y: (b0 + b1) / 2, z: mid });
    g.add(m);
    boxes.push(axis === 'x' ? { minX: a0, maxX: a1, minY: b0, maxY: b1, minZ: at - t / 2, maxZ: at + t / 2 } : { minX: at - t / 2, maxX: at + t / 2, minY: b0, maxY: b1, minZ: a0, maxZ: a1 });
  };
  // openings one above another (a window on each floor) share a column: the
  // wall between them is laid once, between the one's head and the next's sill
  const columns = [];
  for (const o of [...openings].sort((p, q) => p.a0 - q.a0 || p.b0 - q.b0)) {
    const col = columns.find((c) => Math.abs(c.a0 - o.a0) < 1e-6 && Math.abs(c.a1 - o.a1) < 1e-6);
    if (col) col.list.push(o);
    else columns.push({ a0: o.a0, a1: o.a1, list: [o] });
  }
  let a = from;
  for (const col of columns) {
    lay(a, col.a0, y0, y1, stoneTone(rng, color, 0.03)); // the pier before it
    let floor = y0;
    col.list.sort((p, q) => p.b0 - q.b0);
    col.list.forEach((o, k) => {
      lay(o.a0, o.a1, floor, o.b0, stoneTone(rng, color, 0.03)); // below it: a sill's worth, the wall between storeys, or nothing for a door
      const w = o.a1 - o.a0;
      const next = col.list[k + 1];
      const head = next ? next.b0 : y1; // the wall above it runs up to the next opening, or the top
      if (o.arch) {
        // the head of the opening: solid above the arch, stepped down to the curve
        const r = w / 2;
        const spring = o.b1 - r;
        lay(o.a0, o.a1, o.b1, head, stoneTone(rng, color, 0.03));
        const n = 7;
        for (let i = 0; i < n; i++) {
          const u0 = o.a0 + (w * i) / n;
          const u1 = o.a0 + (w * (i + 1)) / n;
          const u = (u0 + u1) / 2 - (o.a0 + r);
          const h = spring + Math.sqrt(Math.max(0, r * r - u * u));
          if (o.b1 - h > 0.02) {
            g.add(axis === 'x'
              ? mesh(box(u1 - u0, o.b1 - h, t * 0.98), color, { x: (u0 + u1) / 2, y: (h + o.b1) / 2, z: at })
              : mesh(box(t * 0.98, o.b1 - h, u1 - u0), color, { x: at, y: (h + o.b1) / 2, z: (u0 + u1) / 2 }));
          }
        }
        // the dressed ring of voussoirs on both faces
        for (const side of ring && o.ring !== false ? [-1, 1] : []) {
          for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * (i / 8);
            const u = o.a0 + r - Math.cos(ang) * (r + 0.09);
            const v = spring + Math.sin(ang) * (r + 0.09);
            const face = at + side * (t / 2 + 0.02);
            g.add(axis === 'x'
              ? mesh(box(0.2, 0.2, 0.06), dress, { x: u, y: v, z: face, rz: ang - Math.PI / 2 })
              : mesh(box(0.06, 0.2, 0.2), dress, { x: face, y: v, z: u, rx: Math.PI / 2 - ang }));
          }
        }
      } else {
        lay(o.a0, o.a1, o.b1, head, stoneTone(rng, color, 0.03));
      }
      floor = head;
    });
    a = col.a1;
  }
  lay(a, to, y0, y1, stoneTone(rng, color, 0.03));
  return boxes;
}

// A sill and a dark reveal at a window, so it reads from outside as deep stone.
export function windowDressing(g, { axis, at, a0, a1, b0, t = 0.6, side = 1 }) {
  const w = a1 - a0;
  const mid = (a0 + a1) / 2;
  const out = at + side * (t / 2 + 0.06);
  g.add(axis === 'x' ? mesh(box(w + 0.3, 0.12, 0.22), SAND_LIGHT, { x: mid, y: b0 - 0.06, z: out }) : mesh(box(0.22, 0.12, w + 0.3), SAND_LIGHT, { x: out, y: b0 - 0.06, z: mid }));
}

// A level course of dressed stone along a wall's face (a string course, a plinth)
export function course(g, { axis, at, from, to, y, h = 0.22, t = 0.75, color = SAND_LIGHT }) {
  const len = to - from;
  const mid = (from + to) / 2;
  g.add(axis === 'x' ? mesh(box(len, h, t), color, { x: mid, y, z: at }) : mesh(box(t, h, len), color, { x: at, y, z: mid }));
}

// Battlements along a wall's top: merlons with gaps (crenels) between, and a coping beneath.
export function battlements(g, { axis, at, from, to, y, t = 0.7, h = 0.75, every = 1.5, w = 0.85, rng = Math.random }) {
  course(g, { axis, at, from, to, y: y + 0.09, h: 0.18, t: t + 0.18, color: SAND_LIGHT });
  const len = to - from;
  const n = Math.max(1, Math.round(len / every));
  const step = len / n;
  for (let i = 0; i < n; i++) {
    const c = from + step * (i + 0.5);
    const col = stoneTone(rng, SAND, 0.04);
    g.add(axis === 'x' ? mesh(box(w, h, t), col, { x: c, y: y + 0.18 + h / 2, z: at }) : mesh(box(t, h, w), col, { x: at, y: y + 0.18 + h / 2, z: c }));
  }
}

// ---------- towers ----------

// A round tower: a shaft of stone, a corbelled ring at the top with merlons,
// arrow-slit windows, and a cap — a cone of copper (or terracotta) with a
// finial, or open battlements. Returns its footprint circle (a collider).
export function roundTower(g, { x, z, r = 2.2, y0 = 0, y1 = 10, cap = 'cone', capColor = COPPER, slits = 3, rng = Math.random, seg = 12 }) {
  const h = y1 - y0;
  g.add(mesh(new THREE.CylinderGeometry(r, r * 1.06, h, seg), stoneTone(rng, SAND, 0.03), { x, y: y0 + h / 2, z }));
  g.add(mesh(new THREE.CylinderGeometry(r * 1.1, r * 1.1, 0.35, seg), SAND_DARK, { x, y: y0 + 0.18, z })); // the plinth
  // the corbel ring and its parapet
  g.add(mesh(new THREE.CylinderGeometry(r * 1.16, r * 1.02, 0.5, seg), SAND_LIGHT, { x, y: y1 + 0.2, z }));
  const merl = seg;
  for (let i = 0; i < merl; i++) {
    const a = (i / merl) * Math.PI * 2;
    g.add(mesh(box(0.55, 0.7, 0.35), stoneTone(rng, SAND, 0.04), { x: x + Math.sin(a) * r * 1.08, y: y1 + 0.8, z: z + Math.cos(a) * r * 1.08, ry: a }));
  }
  if (cap === 'cone') {
    const ch = r * 2.1;
    g.add(mesh(new THREE.ConeGeometry(r * 1.16, ch, seg), capColor, { x, y: y1 + 0.45 + ch / 2, z }));
    g.add(mesh(new THREE.ConeGeometry(r * 1.2, 0.3, seg), tone(capColor, 0.85), { x, y: y1 + 0.55, z })); // the eaves' lip
    g.add(mesh(new THREE.SphereGeometry(0.16, 6, 4), BRASS, { x, y: y1 + 0.5 + ch + 0.08, z }));
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 4), BRASS, { x, y: y1 + 0.5 + ch + 0.4, z }));
  } else {
    g.add(mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.05, 0.2, seg), SAND_DARK, { x, y: y1 + 0.42, z }));
  }
  // arrow slits, all the way up, turned to look out
  for (let i = 0; i < slits; i++) {
    const a = rng() * Math.PI * 2;
    const y = y0 + h * (0.3 + (0.55 * i) / Math.max(1, slits - 1));
    g.add(mesh(box(0.16, 0.85, 0.12), OPENING, { x: x + Math.sin(a) * (r + 0.01), y, z: z + Math.cos(a) * (r + 0.01), ry: a }));
  }
  return { x, z, r: r * 1.04 };
}

// ---------- the things a hall is furnished with ----------

// A stair seen from the side: risers and treads from (x0, y0) to (x1, y1) along x, z0..z1 wide.
export function stairs(g, { x0, x1, y0, y1, z0, z1, steps = 16, color = SAND_LIGHT, rng = Math.random }) {
  const run = (x1 - x0) / steps;
  const rise = (y1 - y0) / steps;
  for (let i = 0; i < steps; i++) {
    const top = y0 + rise * (i + 1);
    g.add(mesh(box(run + 0.01, top - y0 + 0.02, z1 - z0), stoneTone(rng, color, 0.03), { x: x0 + run * (i + 0.5), y: (y0 + top) / 2 - 0.01, z: (z0 + z1) / 2 }));
  }
}

// A balustrade: a rail on a run of little stone balusters, along one axis.
export function balustrade(g, { axis, at, from, to, y, h = 0.95, rng = Math.random }) {
  const len = to - from;
  const mid = (from + to) / 2;
  g.add(axis === 'x' ? mesh(box(len, 0.14, 0.32), SAND_LIGHT, { x: mid, y: y + h, z: at }) : mesh(box(0.32, 0.14, len), SAND_LIGHT, { x: at, y: y + h, z: mid }));
  g.add(axis === 'x' ? mesh(box(len, 0.12, 0.3), SAND_DARK, { x: mid, y: y + 0.06, z: at }) : mesh(box(0.3, 0.12, len), SAND_DARK, { x: at, y: y + 0.06, z: mid }));
  const n = Math.max(2, Math.round(len / 0.32));
  for (let i = 0; i <= n; i++) {
    const c = from + (len * i) / n;
    const geo = new THREE.CylinderGeometry(0.07, 0.1, h - 0.12, 5);
    g.add(axis === 'x' ? mesh(geo, stoneTone(rng, SAND_LIGHT, 0.03), { x: c, y: y + h / 2 + 0.02, z: at }) : mesh(geo, stoneTone(rng, SAND_LIGHT, 0.03), { x: at, y: y + h / 2 + 0.02, z: c }));
  }
}

// A wooden door leaf in an arched doorway (shut, or ajar to show the way in)
export function doorLeaf(g, { axis, at, a0, a1, b0, b1, open = 0, studs = true }) {
  const w = a1 - a0;
  const leaf = new THREE.Group();
  const h = b1 - b0 - w / 2 + 0.05;
  for (let i = 0; i < 4; i++) leaf.add(mesh(box(w / 4 - 0.02, h, 0.1), tone(OAK, 1 + (i % 2) * 0.06), { x: (w / 4) * (i + 0.5), y: h / 2 }));
  leaf.add(mesh(box(w, 0.1, 0.12), OAK_DARK, { x: w / 2, y: h * 0.25 }));
  leaf.add(mesh(box(w, 0.1, 0.12), OAK_DARK, { x: w / 2, y: h * 0.75 }));
  if (studs) leaf.add(mesh(new THREE.SphereGeometry(0.07, 5, 4), BRASS, { x: w * 0.82, y: h * 0.48, z: 0.08 }));
  leaf.position.set(axis === 'x' ? a0 : at, b0, axis === 'x' ? at : a0);
  leaf.rotation.y = (axis === 'x' ? 0 : -Math.PI / 2) - open;
  g.add(leaf);
  return leaf;
}

// A desk with its chair and the slate on it. The desk faces +x (a student at it
// looks along +x to the front of the room). (x, z): the desk's middle; y the floor.
// Returns where a student sits: { x, z, y, facing }.
export function desk(g, { x, z, y, rng = Math.random }) {
  const top = y + 0.55;
  const wood = stoneTone(rng, OAK, 0.06);
  g.add(mesh(box(0.62, 0.07, 1.15), wood, { x, y: top, z }));
  for (const dz of [-0.5, 0.5]) g.add(mesh(box(0.5, 0.52, 0.06), tone(wood, 0.85), { x, y: y + 0.27, z: z + dz })); // the sides
  g.add(mesh(box(0.04, 0.4, 1.0), tone(wood, 0.8), { x: x + 0.28, y: y + 0.32, z })); // the modesty board
  // the slate: a dark tablet in a brass frame, lit faintly from within
  g.add(mesh(box(0.42, 0.03, 0.62), BRASS, { x: x - 0.02, y: top + 0.05, z, rz: 0.18 }));
  g.add(mesh(box(0.38, 0.035, 0.56), SLATE, { x: x - 0.02, y: top + 0.06, z, rz: 0.18 }));
  // an inkwell and a quill
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.06, 6), 0x2a2a3a, { x: x + 0.18, y: top + 0.065, z: z + 0.42 }));
  g.add(mesh(box(0.01, 0.01, 0.24), 0xf2efe6, { x: x + 0.16, y: top + 0.12, z: z + 0.36, rx: 0.6 }));
  // the chair behind it
  const cx = x - 0.62;
  g.add(mesh(box(0.42, 0.06, 0.46), tone(wood, 0.92), { x: cx, y: y + 0.26, z }));
  for (const [dx, dz] of [[-0.17, -0.19], [0.17, -0.19], [-0.17, 0.19], [0.17, 0.19]]) g.add(mesh(box(0.05, 0.26, 0.05), tone(wood, 0.8), { x: cx + dx, y: y + 0.13, z: z + dz }));
  g.add(mesh(box(0.05, 0.5, 0.42), tone(wood, 0.92), { x: cx - 0.2, y: y + 0.52, z }));
  return { x: cx + 0.02, z, y, facing: Math.PI / 2 };
}

// A bookcase against a wall: shelves of books in many colours. face: the way it faces (+x, -x, +z, -z as 'px' …)
export function bookcase(g, { x, z, y, w = 1.8, h = 2.4, face = 'px', rng = Math.random }) {
  const along = face === 'px' || face === 'nx' ? 'z' : 'x';
  const out = { px: [1, 0], nx: [-1, 0], pz: [0, 1], nz: [0, -1] }[face];
  const depth = 0.42;
  const put = (a, yy, o, sx, sy, sz, c) => {
    const px = along === 'z' ? x + out[0] * o : x + a;
    const pz = along === 'z' ? z + a : z + out[1] * o;
    g.add(mesh(along === 'z' ? box(sz, sy, sx) : box(sx, sy, sz), c, { x: px, y: yy, z: pz }));
  };
  put(0, y + h / 2, 0, w, h, 0.06, OAK_DARK); // the back
  for (const s of [-1, 1]) put((s * w) / 2, y + h / 2, depth / 2, 0.07, h, depth, OAK); // the ends
  const shelves = 5;
  const BOOKS = [0x7a2e2a, 0x2f5a7a, 0x3d6b3a, 0x8a6a2a, 0x5a3a6a, 0xa8553a, 0x2f7f7a, 0xd7c9a0, 0x6b4a2e];
  for (let i = 0; i < shelves; i++) {
    const sy = y + 0.08 + (i * (h - 0.1)) / shelves;
    put(0, sy, depth / 2, w, 0.05, depth, OAK);
    let a = -w / 2 + 0.06;
    while (a < w / 2 - 0.12) {
      const bw = 0.05 + rng() * 0.06;
      const bh = 0.25 + rng() * 0.17;
      if (rng() > 0.1) put(a + bw / 2, sy + 0.03 + bh / 2, depth / 2 + 0.02, bw, bh, 0.28, BOOKS[Math.floor(rng() * BOOKS.length)]);
      a += bw + 0.008;
    }
  }
}

// A banner in the university's colours hung from a wall (face as bookcase)
export function banner(g, { x, z, y, face = 'px', h = 2.2, w = 0.9 }) {
  const along = face === 'px' || face === 'nx' ? 'z' : 'x';
  const out = { px: [1, 0], nx: [-1, 0], pz: [0, 1], nz: [0, -1] }[face];
  const px = x + out[0] * 0.06;
  const pz = z + out[1] * 0.06;
  const sheet = (sw, sh, sd) => (along === 'z' ? box(sd, sh, sw) : box(sw, sh, sd));
  g.add(mesh(sheet(w, h, 0.03), CLOTH_TEAL, { x: px, y: y - h / 2, z: pz }));
  g.add(mesh(sheet(w + 0.2, 0.06, 0.06), BRASS, { x: px, y: y + 0.02, z: pz })); // the rod
  // the swallowtail: two points below the hem
  for (const s of [-1, 1]) {
    const tx = along === 'z' ? px : px + (s * w) / 4;
    const tz = along === 'z' ? pz + (s * w) / 4 : pz;
    g.add(mesh(hull([[0, 0, 0], [0, -0.45, 0], [0, 0, 0.0001], ...(along === 'z' ? [[0, 0, (s * w) / 4], [0.0001, 0, (s * w) / 4]] : [[(s * w) / 4, 0, 0], [(s * w) / 4, 0, 0.0001]])]), CLOTH_TEAL, { x: tx, y: y - h, z: tz }));
  }
  // the device: a gold sun over a wave
  const dev = (sw, sh, dy, c) => g.add(mesh(sheet(sw, sh, 0.035), c, { x: px + out[0] * 0.01, y: y - h * 0.38 + dy, z: pz + out[1] * 0.01 }));
  dev(w * 0.5, w * 0.5, 0.08, CLOTH_GOLD);
  dev(w * 0.75, 0.1, -0.3, 0xeae0c8);
  dev(w * 0.6, 0.08, -0.45, 0xeae0c8);
}

// A lantern hung from a bracket or a chain: brass cage, warm glass
export function lantern(g, { x, y, z, chain = 0.6 }) {
  if (chain > 0) g.add(mesh(box(0.03, chain, 0.03), 0x4a4038, { x, y: y + 0.2 + chain / 2, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.08, 6), BRASS, { x, y: y + 0.18, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 6), 0xffd48a, { x, y: y + 0.0, z, shadow: false }));
  g.add(mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.06, 6), BRASS, { x, y: y - 0.17, z }));
}

// A clay pot of flowers (bougainvillea-pink, or white, or lavender)
export function flowerPot(g, { x, y, z, r = 0.35, bloom = 0xe0679a, rng = Math.random }) {
  g.add(mesh(new THREE.CylinderGeometry(r, r * 0.72, r * 1.2, 8), stoneTone(rng, TERRACOTTA, 0.05), { x, y: y + r * 0.6, z }));
  g.add(mesh(new THREE.CylinderGeometry(r * 1.06, r * 1.06, 0.08, 8), TERRACOTTA_DARK, { x, y: y + r * 1.2, z }));
  for (let i = 0; i < 6; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * r * 0.6;
    g.add(mesh(new THREE.IcosahedronGeometry(r * (0.35 + rng() * 0.2), 0), i < 4 ? stoneTone(rng, 0x4f8a3c, 0.1) : bloom, { x: x + Math.sin(a) * d, y: y + r * 1.35 + rng() * r * 0.5, z: z + Math.cos(a) * d }));
  }
  g.add(mesh(new THREE.IcosahedronGeometry(r * 0.3, 0), bloom, { x, y: y + r * 1.9, z }));
}
