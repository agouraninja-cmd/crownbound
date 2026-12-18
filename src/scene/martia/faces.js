import * as THREE from 'three';
import { makeRng } from '../meshUtils.js';
import { CITY } from '../martiaLand.js';

// THE FACES OF MARTIA — what the city looks like: the geometry writers of the light grey stone city.
// Owner: CITY · FACES (2026-12-07). LAZY: part of the one Martia chunk (citykit.js / city.js call it; nothing
// in the first load may import it). PURE of the scene: it makes no Mesh, no material, no collider and reads no
// plan — it writes triangles into SOUPS (growable arrays) in MAP coordinates (x east, z south, north = −z; y up
// from the ground at 0), and the assembly (city.js) turns soups into meshes. It loads in plain node.
//
// THE STYLE. Low-poly, flat-shaded, vertex-coloured, as the village and the campus are drawn — but FACES, not
// boxes: a house is the quads a man can see (a front, a back, the roof, the side walls only where they show),
// never a bottom, an inside or a party wall. Pale limestone walls in four close greys (a few warmer), darker
// warm quoins and string courses, slate-blue and lead-grey roofs (eaves to the street, gable to the street,
// some hipped, a few dormers), small-paned windows with pale shutters, muted timber doors, chimneys with pots;
// shops with a wide window, a stall board of wares, a striped or plain awning in a clear color on about half
// and a hanging board with a pictogram; workshops with a wide cart door, copper pipes, a thin tall flue and a
// gear on the board. Every choice is drawn from the lot's OWN stream (`lot.seed`), so no lot re-rolls another.
//
// THE CONTRACT (docs/martia/briefs/city-shapes.md; the frame and the shapes of plan.js are its, not this file's):
//   createSoup() → soup { tri(a, b, c, hex, k = 1), triC(a, b, c, ha, hb, hc, k = 1), quad(a, b, c, d, hex, k = 1),
//                         quadC(a, b, c, d, ha, hb, hc, hd, k = 1), poly(points, hex, k = 1), count() (triangles),
//                         vertexCount(), positions, colors (views of what is written: x, y, z / r, g, b a vertex),
//                         toGeometry({ ox, oy, oz }) }
//       a point is [x, y, z]; a face is wound counter-clockwise as seen from the side it shows (front faces);
//       hex is an sRGB color, k a shade factor applied in linear light. toGeometry → a BufferGeometry with
//       `position`, `normal` (flat: one a triangle — the sun's shadow bias reads it) and `color` (linear),
//       NON-indexed, its positions less the origin (ox, oy, oz) so a block's mesh can be POSITIONED at its centre.
//   joinSoups(soups, { ox, oy, oz }) → ONE BufferGeometry of several soups in order; userData.counts = each
//       soup's vertex count and userData.head = the FIRST soup's: setDrawRange(0, head) draws the head alone.
//   PALETTE   the city's colors (see its comment: which key is the wall, the trim, the paving, the timber)
//   eaveOf(storeys) → 3.4 + 3.0 × (storeys − 1);  ROOF_ABOVE = 4.6: nothing of a lot rises above its eave + 4.6
//   writeLot(out, lot, { arcade = false } = {})          out = { head, tail, panes } (three soups)
//       → { windows: [{ from, to, lit, base }], furniture: [[soup, from, to]], eave, top, roof }
//       windows: vertex ranges [from, to) of out.panes and each one's `lit` (0…1, from the lot's own stream) and
//       `base` (its glass by day) — what the night repaints (paintPanes). furniture: the vertex ranges
//       ('head' or 'tail', [from, to)) of what stands out over the street (a stall board, an awning, a hanging
//       board: ≤ 1.2 out) — for benches. eave: the lot's eave height; top: the highest y written; roof: the roof's kind.
//   writeTerraceEnds(out, terrace, lots) → walls written   closes a terrace end whose end lot is not flagged bare
//       (none, for a plan that flags both ends bare, as city-shapes.md has it)
//   lotSide(lot, side) → { mx, mz, nx, nz, len }      a lot's side ('left' | 'right') in the map: its middle, the way it faces
//   writeSideWindows(out, lot, side, { arcade }) → { windows }   windows on a bare side wall that faces a square (5-6)
//   writeYardWall(out, rect, { height = 2.4, seed = 0 })  a coped garden wall along a thin RECT (a gap into a yard;
//       city-shapes.md wrote it `(out, terrace, …)`: it takes the gap's rect, whoever finds the gap)
//   writeArcade(out, x0, x1, z0, z1, face, bays, { ends = true, seed = 0, endAt = null } = {})   the Strip's covered
//       walk over the rect, its arched front on the `face` side → { windows } (its lanterns' glass, lit 1). endAt
//       (CITY-assemble's mend): the end openings' middle as w out of the front (negative), else the walk's middle
//   writeWallRun(out, run, WALL)  writeTower(out, tower, WALL) → { flag }  writeGate(out, gate, WALL)
//   writePaving(soup, rect, kind, seed)                  kind: 'street' | 'square' | 'strip' | 'walk' | 'yard'
//   writeLamp(out, mx, mz) → { windows }
//   writeSignBoard(out, mx, mz, face, pictogram?) → { board: { mx, my, mz, w, h, facingMap } } (where the words go)
//   writeBanner(out, { mx, mz, y, face, w, h, device, field, charge, both, seed }) → { device }   (for the knights'
//       quarter: a chevron, bars or a beast; never a cross or a saltire)
//   paneColour(rec, night, into) / paintPanes(colorArray, windows, night, offset = 0)   the night's repaint
//   PICTOGRAMS  the pictograms a lot's `sign` may name (loaf tankard boot anvil cog needle fish pot key book)
// What goes where: HEAD = the big faces seen from afar (walls, roof slopes, gable ends, cornices, chimneys,
// dormers, awnings, arcade fronts, the wall's and the gates' stone); TAIL = the detail (plinth, bands, quoins,
// sills, lintels, shutters, doors, shop boards, signs, pipes, merlons' small sides…); PANES = every window,
// fanlight and lantern glass, unlit (the night repaints it).
// One deviation from city-shapes.md, said loudly: where a side is NOT bare, a house still writes the end
// triangle of its roof above its eave (1 triangle a side, on an eaves-to-the-street roof only). Neighbors of the
// same storeys differ in pitch and roof kind, and without it the roof's void shows through above the lower roof.
// A party wall below the eave is never written.

// ---------------------------------------------------------------------------------------------- colour
const SCRATCH = new THREE.Color();
const LINEAR = new Map(); // sRGB hex → [r, g, b] in the renderer's linear working space (three's own conversion)
function lin(hex) {
  let v = LINEAR.get(hex);
  if (!v) {
    SCRATCH.setHex(hex);
    v = [SCRATCH.r, SCRATCH.g, SCRATCH.b];
    LINEAR.set(hex, v);
  }
  return v;
}

// ---------------------------------------------------------------------------------------------- the soup
export function createSoup() {
  // growable buffers (doubled as they fill): positions in doubles — map coordinates kept exact, so a bench can hold
  // a vertex to its lot's line — colors in floats; `positions` / `colors` are views of the part written
  let pos = new Float64Array(3 * 256);
  let col = new Float32Array(3 * 256);
  let n = 0;
  const vert = (p, r, g, b) => {
    if (n + 3 > pos.length) {
      const p2 = new Float64Array(pos.length * 2);
      p2.set(pos);
      pos = p2;
      const c2 = new Float32Array(col.length * 2);
      c2.set(col);
      col = c2;
    }
    pos[n] = p[0];
    pos[n + 1] = p[1];
    pos[n + 2] = p[2];
    col[n] = r;
    col[n + 1] = g;
    col[n + 2] = b;
    n += 3;
  };
  const soup = {
    get positions() {
      return pos.subarray(0, n);
    },
    get colors() {
      return col.subarray(0, n);
    },
    tri(a, b, c, hex, k = 1) {
      const [r, g, bl] = lin(hex);
      const R = r * k;
      const G = g * k;
      const B = bl * k;
      vert(a, R, G, B);
      vert(b, R, G, B);
      vert(c, R, G, B);
    },
    triC(a, b, c, ha, hb, hc, k = 1) {
      const A = lin(ha);
      const B = lin(hb);
      const C = lin(hc);
      vert(a, A[0] * k, A[1] * k, A[2] * k);
      vert(b, B[0] * k, B[1] * k, B[2] * k);
      vert(c, C[0] * k, C[1] * k, C[2] * k);
    },
    quad(a, b, c, d, hex, k = 1) {
      soup.tri(a, b, c, hex, k);
      soup.tri(a, c, d, hex, k);
    },
    quadC(a, b, c, d, ha, hb, hc, hd, k = 1) {
      soup.triC(a, b, c, ha, hb, hc, k);
      soup.triC(a, c, d, ha, hc, hd, k);
    },
    poly(points, hex, k = 1) {
      for (let i = 1; i + 1 < points.length; i++) soup.tri(points[0], points[i], points[i + 1], hex, k);
    },
    count: () => n / 9,
    vertexCount: () => n / 3,
    toGeometry(origin = {}) {
      return joinSoups([soup], origin);
    },
  };
  return soup;
}

// Several soups → one non-indexed geometry, in order (the head first: draw `userData.head` vertices for it alone).
export function joinSoups(soups, { ox = 0, oy = 0, oz = 0 } = {}) {
  let n = 0;
  for (const s of soups) n += s.positions.length;
  const P = new Float32Array(n);
  const C = new Float32Array(n);
  const N = new Float32Array(n);
  let o = 0;
  for (const s of soups) {
    const sp = s.positions;
    for (let i = 0; i < sp.length; i += 3) {
      P[o + i] = sp[i] - ox;
      P[o + i + 1] = sp[i + 1] - oy;
      P[o + i + 2] = sp[i + 2] - oz;
    }
    C.set(s.colors, o);
    o += sp.length;
  }
  for (let i = 0; i < n; i += 9) {
    const ux = P[i + 3] - P[i], uy = P[i + 4] - P[i + 1], uz = P[i + 5] - P[i + 2];
    const vx = P[i + 6] - P[i], vy = P[i + 7] - P[i + 1], vz = P[i + 8] - P[i + 2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l > 1e-12) {
      nx /= l;
      ny /= l;
      nz /= l;
    } else {
      nx = 0;
      ny = 1;
      nz = 0;
    }
    for (let j = 0; j < 9; j += 3) {
      N[i + j] = nx;
      N[i + j + 1] = ny;
      N[i + j + 2] = nz;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  const counts = soups.map((s) => s.positions.length / 3);
  g.userData.counts = counts;
  g.userData.head = counts[0] ?? 0;
  return g;
}

// ---------------------------------------------------------------------------------------------- the palette
// THE STONE CITY'S COLORS (sRGB hex). For the room kit's ROOM_STONE (RULINGS R24) the single-value keys are the
// ones to take: the WALL is `wall` (the pale limestone; `walls` its four close greys and `wallsWarm` the warmer),
// the TRIM is `trim` (sills, lintels, cornices, copings; `band` and `quoin` the darker warm dressings), the
// PAVING is `paving` (flags; `pavingDark` the setts), the TIMBER is `timber` (`timberDark` the darker).
export const PALETTE = {
  // the houses' stone. RULINGS R34 (the owner: "the stone reads light grey"): in full sun the first greys read warm
  // greige, so the integration moved every wall stone a shade cooler and lighter (was 0xc9ccce, 0xc0c4c6, 0xd3d5d4,
  // 0xb9bdc0; warm 0xd2cfc8, 0xc8c4bb; light 0xdcdedd; dark 0xa3a7aa) and the trims with them (trim 0xe2e3e0, band
  // 0xaeaaa2, quoins 0xaaa497, 0xa09b90, 0xb4aea3, plinth 0x8f9396); the roofs are as they were.
  // AND AGAIN (the integration's walk, 2026-12-14): in the game's own noon (sky.js: a key of 0xffe0aa at 3.0, its
  // blue a third of its red) a sunlit front of 0xcfd2d4 still rendered sand (207,190,158), so every stone of the
  // houses, the ramparts and the chimneys is moved by (−8, −2, +9) more: a sunlit front now renders (198,188,166)
  // and one in shade a cool grey (91,97,106) (Lambert and the Neutral tone map, worked by hand: the first values of
  // that move are kept here: wall 0xcfd2d4, walls 0xc6cacd 0xd9dbdc 0xbfc3c7, warm 0xd5d3ce 0xcbc9c2, light
  // 0xe1e3e4, dark 0xa8acb0, trim 0xe6e7e7, band 0xb3b2ae, quoins 0xaeaca5 0xa4a29d 0xb8b5ae, plinth 0x939799,
  // ramparts 0xb7bbbd 0xafb3b5 0xbfc2c2, dark 0x989c9f, trim 0xcbcdcc, chimney 0xbab8b1)
  wall: 0xc7d0dd,
  walls: [0xc7d0dd, 0xbec8d6, 0xd1d9e5, 0xb7c1d0],
  wallsWarm: [0xcdd1d7, 0xc3c7cb],
  wallLight: 0xd9e1ed,
  wallDark: 0xa0aab9,
  trim: 0xdee5f0,
  band: 0xabb0b7,
  quoin: 0xa6aaae,
  quoins: [0xa6aaae, 0x9ca0a6, 0xb0b3b7],
  plinth: 0x8b95a2,
  soffit: 0xa3b9ee, // every underside (cornices, a jetty, the arcade's ceiling and arches): the day's fill light
  // paints a face that looks down with the GROUND's warm tan (sky.js hemiGround 0xa98c60), so a pale blue-grey here
  // reads as pale grey stone there
  // roofs
  roof: 0x58657a,
  roofs: [0x58657a, 0x646c76, 0x515a67, 0x6e757d, 0x5d6772],
  ridge: 0x40464e,
  lead: 0x777d84,
  chimney: 0xb2b6ba,
  chimneyTop: 0x5a5753,
  pot: 0x9c6449,
  flue: 0x4f4743,
  // timber and paint
  timber: 0x6a4f37,
  timberDark: 0x47362a,
  doors: [0x6a4f37, 0x3e5446, 0x6b3233, 0x3c4b60, 0x47362a, 0x77694f],
  shutters: [0xa9bcc5, 0xb2c1a2, 0xd5ccb4, 0x9cb3ae, 0xc4a698, 0xbcc5cd],
  shopfronts: [0x2e4a3a, 0x5c2b2b, 0x2b3d5b, 0x3a3a3d, 0x6b5a28, 0x2d5a5a],
  awnings: [0xb7302b, 0x2d66a8, 0x2e8a4b, 0xe1a526, 0xd56e28, 0x7a3a8c, 0x1d8a8a],
  canvas: 0xefe8d6,
  goods: [0xc8893a, 0xb8352e, 0x6f9a3a, 0xe0b842, 0x8a5a3a, 0xd9d2c2, 0x4f7fa8],
  flowers: [0xc8364a, 0xe27a9a, 0xe8c040, 0xc8562a],
  leaf: 0x4c7536,
  // metal
  iron: 0x2f3135,
  copper: 0xb4703f,
  verdigris: 0x6aa493,
  brass: 0xc9a14a,
  steel: 0xb5bac0,
  // glass: by day (the night repaints it toward `glow` by each pane's lit)
  glass: 0x2b3540,
  glassShop: 0x3c4954,
  glassLamp: 0x6f6a5a,
  glow: 0xffb45e,
  // the city wall, its towers and gates
  rampart: 0xafb9c6,
  ramparts: [0xafb9c6, 0xa7b1be, 0xb7c0cb],
  rampartDark: 0x909aa8,
  rampartTrim: 0xc3cbd5,
  // paving
  paving: 0xb9bbbb,
  pavings: [0xb9bbbb, 0xb1b3b4, 0xc1c2c0, 0xa9acae],
  pavingDark: 0x8f9194,
  setts: [0x8f9194, 0x86888c, 0x989a9b, 0x7f8286],
  square: [0xc3c5c4, 0xadb0b0, 0xb9bbba],
  border: 0x95999b,
  curb: 0xa7a6a0,
  yard: [0xa59d90, 0x9c968b, 0xada69a],
  // heraldry: banners with chevrons, bars and beasts — never a cross or a saltire
  fields: [0x9b2a2c, 0x2a4e8a, 0x2e6a3e, 0x29292d, 0x5a3a6e],
  charges: [0xd9b24a, 0xe8e5dc],
};

// ---------------------------------------------------------------------------------------------- numbers
const GROUND = 3.4; // a ground storey
const UPPER = 3.0; // an upper storey
export const ROOF_ABOVE = 4.6; // nothing of a lot rises above its eave + this (roofs, chimneys, dormers, pipes)
export const eaveOf = (storeys) => GROUND + UPPER * (storeys - 1);
const OVER = 0.2; // the front eave's overhang (the cornice closes it)
const BACK_IN = 0.08; // the back wall stands this far inside the lot's back line: nothing crosses that line
const JETTY = 0.3; // a jettied house's upper storeys stand this far over the street

const FACING = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }; // facingMap of a face (forward = (sin f, cos f))

// One salt a thing: a stream of a lot's own, never one drawn from elsewhere.
function mixSeed(seed, salt) {
  let h = (seed >>> 0) ^ Math.imul(salt | 0, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}
const seedAt = (x, z, salt) => mixSeed(Math.round(x * 16) * 73856093 ^ Math.round(z * 16) * 19349663, salt);
const pick = (rng, list) => list[Math.floor(rng() * list.length) % list.length];

// ---------------------------------------------------------------------------------------------- frames
// A FRAME maps local (u, y, w) to the map: u runs along a front from the LEFT end (as a man in the street facing
// the front sees it) to the right, w points OUT of the front (w = 0 on the front line, negative inside), y is up.
// Every frame is a proper rotation (right-handed), so a face wound counter-clockwise in (u, y, w) seen from
// outside is counter-clockwise on the map too.
//   face 's': the front looks +z · 'n': −z · 'e': +x · 'w': −x;   (ox, oz) the map point at u = 0, w = 0.
const AXES = {
  s: { ux: 1, uz: 0, wx: 0, wz: 1 },
  n: { ux: -1, uz: 0, wx: 0, wz: -1 },
  e: { ux: 0, uz: -1, wx: 1, wz: 0 },
  w: { ux: 0, uz: 1, wx: -1, wz: 0 },
};
function frame(face, ox, oz) {
  const a = AXES[face];
  if (!a) throw new Error(`faces: unknown face '${face}' (n, s, e or w)`);
  return (u, y, w) => [ox + u * a.ux + w * a.wx, y, oz + u * a.uz + w * a.wz];
}
// a rect's front-left corner and its length along / depth across, for a front looking `face`
function rectFrame(rect, face) {
  const { x0, x1, z0, z1 } = rect;
  if (face === 's') return { P: frame('s', x0, z1), W: x1 - x0, D: z1 - z0 };
  if (face === 'n') return { P: frame('n', x1, z0), W: x1 - x0, D: z1 - z0 };
  if (face === 'e') return { P: frame('e', x1, z1), W: z1 - z0, D: x1 - x0 };
  if (face === 'w') return { P: frame('w', x0, z0), W: z1 - z0, D: x1 - x0 };
  throw new Error(`faces: unknown face '${face}' (n, s, e or w)`);
}

// quads square to a frame (each wound to face the way it says)
const fw = (s, P, u0, u1, y0, y1, w, hex, k) => s.quad(P(u0, y0, w), P(u1, y0, w), P(u1, y1, w), P(u0, y1, w), hex, k); // faces +w
const bw = (s, P, u0, u1, y0, y1, w, hex, k) => s.quad(P(u1, y0, w), P(u0, y0, w), P(u0, y1, w), P(u1, y1, w), hex, k); // faces −w
function su(s, P, u, w0, w1, y0, y1, dir, hex, k) {
  // on the plane u, between w0 < w1: dir < 0 faces −u, dir > 0 faces +u
  if (dir < 0) s.quad(P(u, y0, w0), P(u, y0, w1), P(u, y1, w1), P(u, y1, w0), hex, k);
  else s.quad(P(u, y0, w1), P(u, y0, w0), P(u, y1, w0), P(u, y1, w1), hex, k);
}
function hy(s, P, u0, u1, w0, w1, y, up, hex, k) {
  // on the plane y, u0 < u1, w0 < w1: up faces +y, else −y
  if (up) s.quad(P(u0, y, w1), P(u1, y, w1), P(u1, y, w0), P(u0, y, w0), hex, k);
  else s.quad(P(u0, y, w0), P(u1, y, w0), P(u1, y, w1), P(u0, y, w1), hex, k);
}
// a band proud of the plane w: its face, and as asked its underside, its top, its ends (1 = the u0 end, 2 = the u1
// end: a band's end shows only at a corner, where a side is bare)
function band(s, P, u0, u1, y0, y1, w, out, hex, under = true, top = true, ends = 0) {
  fw(s, P, u0, u1, y0, y1, w + out, hex, 1);
  if (top) hy(s, P, u0, u1, w, w + out, y1, true, hex, 1.06);
  if (under) hy(s, P, u0, u1, w, w + out, y0, false, hex, 0.78);
  if (ends & 1) su(s, P, u0, w, w + out, y0, y1, -1, hex, 0.9);
  if (ends & 2) su(s, P, u1, w, w + out, y0, y1, 1, hex, 0.9);
}
// a small box standing proud of the plane w (front, top, left, right; and its underside if asked)
function stud(s, P, u0, u1, y0, y1, w, out, hex, under = false) {
  fw(s, P, u0, u1, y0, y1, w + out, hex, 1);
  hy(s, P, u0, u1, w, w + out, y1, true, hex, 1.05);
  su(s, P, u0, w, w + out, y0, y1, -1, hex, 0.9);
  su(s, P, u1, w, w + out, y0, y1, 1, hex, 0.9);
  if (under) hy(s, P, u0, u1, w, w + out, y0, false, hex, 0.75);
}
// any flat polygon, wound to face along `hint` (a direction [x, y, z])
function facing(s, pts, hex, k, hint) {
  const [a, b, c] = pts;
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const d = (uy * vz - uz * vy) * hint[0] + (uz * vx - ux * vz) * hint[1] + (ux * vy - uy * vx) * hint[2];
  s.poly(d < 0 ? [...pts].reverse() : pts, hex, k);
}

// ---------------------------------------------------------------------------------------------- pictograms
// Each a few flat convex pieces in a unit square (x right, y up, about −0.5…0.5): geometry, never words.
function ring(cx, cy, r, n, a0 = 0) {
  return Array.from({ length: n }, (_, i) => [cx + Math.cos(a0 + (i / n) * Math.PI * 2) * r, cy + Math.sin(a0 + (i / n) * Math.PI * 2) * r]);
}
function tooth(a, r0, r1, hw) {
  const c = Math.cos(a), s = Math.sin(a);
  return [[c * r0 + s * hw, s * r0 - c * hw], [c * r1 + s * hw, s * r1 - c * hw], [c * r1 - s * hw, s * r1 + c * hw], [c * r0 - s * hw, s * r0 + c * hw]];
}
const PICTOS = {
  loaf: [[0xc8893a, [[-0.45, -0.18], [0.45, -0.18], [0.45, 0.02], [0.3, 0.2], [0, 0.27], [-0.3, 0.2], [-0.45, 0.02]]], [0xe0b070, [[-0.18, 0.02], [-0.08, 0.02], [0.02, 0.19], [-0.08, 0.2]]]],
  tankard: [[0x9a9da2, [[-0.28, -0.38], [0.16, -0.38], [0.16, 0.28], [-0.28, 0.28]]], [0x6f7276, [[0.16, -0.2], [0.36, -0.2], [0.36, 0.16], [0.16, 0.16]]], [0xf2ede0, [[-0.31, 0.26], [0.19, 0.26], [0.19, 0.42], [-0.31, 0.42]]]],
  boot: [[0x5a3a24, [[-0.24, -0.16], [0.08, -0.16], [0.08, 0.42], [-0.24, 0.42]]], [0x5a3a24, [[-0.24, -0.4], [0.42, -0.4], [0.42, -0.24], [0.14, -0.13], [-0.24, -0.13]]], [0x2e2a26, [[-0.24, -0.46], [0.42, -0.46], [0.42, -0.4], [-0.24, -0.4]]]],
  anvil: [[0x3a3c40, [[-0.45, 0.1], [0.3, 0.1], [0.3, 0.3], [-0.45, 0.3]]], [0x3a3c40, [[0.3, 0.1], [0.5, 0.24], [0.3, 0.3]]], [0x3a3c40, [[-0.12, -0.18], [0.12, -0.18], [0.12, 0.1], [-0.12, 0.1]]], [0x3a3c40, [[-0.32, -0.4], [0.32, -0.4], [0.22, -0.18], [-0.22, -0.18]]]],
  cog: [[0xc9a14a, ring(0, 0, 0.27, 6, Math.PI / 6)], ...[0, 1, 2, 3, 4, 5].map((i) => [0xc9a14a, tooth((i * Math.PI) / 3, 0.2, 0.43, 0.085)]), [0x5a4a2a, ring(0, 0, 0.09, 6, Math.PI / 6)]],
  needle: [[0xb5bac0, [[-0.38, -0.34], [-0.34, -0.39], [0.4, 0.34], [0.35, 0.39]]], [0xb02c2c, [[0.28, 0.3], [0.33, 0.26], [0.05, -0.1], [0, -0.06]]], [0xb02c2c, [[0.05, -0.1], [0, -0.06], [-0.2, 0.12], [-0.17, 0.17]]]],
  fish: [[0x6f8fa8, [[-0.42, 0], [-0.18, -0.2], [0.18, -0.18], [0.32, 0], [0.18, 0.18], [-0.18, 0.2]]], [0x56748c, [[0.3, 0], [0.48, -0.2], [0.48, 0.2]]]],
  pot: [[0xb4703f, [[-0.32, 0.12], [-0.36, -0.08], [-0.22, -0.34], [0.22, -0.34], [0.36, -0.08], [0.32, 0.12]]], [0x8a5230, [[-0.38, 0.12], [0.38, 0.12], [0.38, 0.24], [-0.38, 0.24]]]],
  key: [[0xc9a14a, [[-0.44, 0], [-0.27, -0.17], [-0.1, 0], [-0.27, 0.17]]], [0xc9a14a, [[-0.12, -0.045], [0.42, -0.045], [0.42, 0.045], [-0.12, 0.045]]], [0xc9a14a, [[0.22, -0.2], [0.36, -0.2], [0.36, -0.045], [0.22, -0.045]]]],
  book: [[0x8a2a2a, [[-0.42, -0.3], [0.42, -0.3], [0.42, 0.3], [-0.42, 0.3]]], [0xeee6d0, [[-0.36, -0.24], [-0.03, -0.2], [-0.03, 0.26], [-0.36, 0.23]]], [0xeee6d0, [[0.03, -0.2], [0.36, -0.24], [0.36, 0.23], [0.03, 0.26]]]],
};
// every piece wound counter-clockwise (x right, y up)
for (const pieces of Object.values(PICTOS)) {
  for (const piece of pieces) {
    const pts = piece[1];
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % pts.length];
      area += x0 * y1 - x1 * y0;
    }
    if (area < 0) pts.reverse();
  }
}
export const PICTOGRAMS = Object.keys(PICTOS);
// Draw a pictogram on a plane: Q(px, py, lift) → a map point (px right, py up, lift toward the viewer); the
// pieces lie in layers 0.004 apart so none fights another.
function drawPicto(s, kind, Q, size) {
  const pieces = PICTOS[kind];
  if (!pieces) return;
  pieces.forEach(([hex, pts], i) => s.poly(pts.map(([px, py]) => Q(px * size, py * size, 0.004 * (i + 1))), hex, 1));
}

// ---------------------------------------------------------------------------------------------- the night's glass
const DARK = [0, 0, 0];
const GLOW = lin(PALETTE.glow);
// The color of a pane at `night` (0 day … 1 night): its glass by day, darkened as the light goes and lerped to
// warm lamplight by `lit` (the village's openingColour, src/scene/village.js, made for glass). Writes into `into`
// ([r, g, b], linear) and returns it.
export function paneColour(rec, night, into = [0, 0, 0]) {
  const b = lin(rec.base ?? PALETTE.glass);
  const dark = 1 - 0.8 * night;
  const t = night * (rec.lit ?? 0);
  for (let i = 0; i < 3; i++) into[i] = b[i] * dark * (1 - t) + GLOW[i] * (0.55 + 0.45 * (rec.lit ?? 0)) * t;
  return into;
}
// Repaint the given windows of a panes geometry's color array (Float32Array or plain) for this night.
export function paintPanes(colors, windows, night, offset = 0) {
  const c = DARK.slice();
  for (const rec of windows) {
    paneColour(rec, night, c);
    for (let v = rec.from + offset; v < rec.to + offset; v++) {
      colors[v * 3] = c[0];
      colors[v * 3 + 1] = c[1];
      colors[v * 3 + 2] = c[2];
    }
  }
}
// write a pane and keep its record
function pane(rec, out, pts, base, lit) {
  const from = out.panes.vertexCount();
  out.panes.poly(pts, base, 1);
  rec.push({ from, to: out.panes.vertexCount(), lit, base });
}

// ---------------------------------------------------------------------------------------------- a lot's looks
// Every draw of a lot's look, in ONE fixed order, before anything is written (each is drawn whether it is used or
// not, so tuning one part never re-rolls another). The lights at night come from a second stream of the lot's own.
function lookOf(lot, kind, arcade, W) {
  const rng = makeRng(lot.seed >>> 0);
  const L = {};
  const warm = rng() < 0.2;
  L.wall = warm ? pick(rng, PALETTE.wallsWarm) : pick(rng, PALETTE.walls);
  L.wallK = 0.94 + rng() * 0.12;
  L.quoin = pick(rng, PALETTE.quoins);
  const r = rng();
  const ends = lot.bareLeft && lot.bareRight;
  L.roof = r < (ends ? 0.5 : 0.14) ? 'hip' : r < (ends ? 0.72 : 0.42) ? 'gable' : 'eaves';
  if (L.roof === 'gable' && W > 9.2) L.roof = 'eaves';
  L.slate = pick(rng, PALETTE.roofs);
  L.slate2 = pick(rng, PALETTE.roofs);
  L.rise = 2.5 + rng() * 0.9;
  L.jetty = !arcade && kind === 'house' && rng() < 0.18;
  const qa = rng();
  const qb = rng();
  const qAll = rng() < 0.15;
  L.quoinL = (lot.bareLeft && qa < 0.6) || qAll;
  L.quoinR = (lot.bareRight && qb < 0.6) || qAll;
  L.arched = rng() < 0.32;
  L.keystone = rng() < 0.42;
  L.shutters = rng() < 0.55;
  L.shutter = pick(rng, PALETTE.shutters);
  L.door = pick(rng, PALETTE.doors);
  L.doorLeft = rng() < 0.5;
  L.dormers = L.roof === 'eaves' && rng() < 0.3 ? (W >= 7.6 && rng() < 0.5 ? 2 : 1) : 0;
  L.chimneys = 1 + (rng() < 0.45 ? 1 : 0);
  L.pot = rng() < 0.6;
  L.boxes = rng() < 0.25;
  L.flower = pick(rng, PALETTE.flowers);
  L.awning = kind === 'shop' && !arcade && rng() < 0.55;
  L.awningColor = pick(rng, PALETTE.awnings);
  L.striped = rng() < 0.55;
  L.hanging = kind !== 'house' && !arcade && rng() < 0.85;
  L.shopfront = pick(rng, PALETTE.shopfronts);
  L.goods = [pick(rng, PALETTE.goods), pick(rng, PALETTE.goods), pick(rng, PALETTE.goods)];
  const anySign = pick(rng, ['loaf', 'tankard', 'boot', 'pot', 'key', 'book', 'needle', 'fish']);
  L.sign = lot.sign && PICTOS[lot.sign] ? lot.sign : kind === 'workshop' ? 'cog' : anySign;
  L.pipes = kind === 'workshop' ? 1 + (rng() < 0.5 ? 1 : 0) : 0;
  L.flueU = 0.25 + rng() * 0.5;
  L.attic = rng() < 0.5;
  L.board = pick(rng, [0xe8dfc8, 0x2e4a3a, 0x5c2b2b, 0x2b3d5b, 0xd9c79a]);
  return L;
}

// Trade-specific silhouettes on the sill. The depth stays shallow enough for
// the arcade, and the display replaces the cost of the old three boxes.
function windowDisplay(s, P, left, right, L, seed) {
  const mid = (left + right) / 2, gap = Math.min(1.05, (right - left) / 3);
  const rise = 0.85;
  const rng = makeRng(mixSeed(seed, 32));
  const block = (x, w, h, color, base = 0) =>
    stud(s, P, x - w, x + w, rise + base, rise + base + h, 0.14, 0.33, color);
  const profile = (x, a, b, h, color) => {
    // A tapering copper vessel or bolt of cloth, with a lighter lip.
    const t = rise + h;
    s.quad(P(x-a, rise, 0.46), P(x+a, rise, 0.46), P(x+b, t, 0.46), P(x-b, t, 0.46), color);
    s.quad(P(x-a, rise, 0.14), P(x-a, rise, 0.46), P(x-b, t, 0.46), P(x-b, t, 0.14), color, 0.76);
    s.quad(P(x+a, rise, 0.46), P(x+a, rise, 0.14), P(x+b, t, 0.14), P(x+b, t, 0.46), color, 0.88);
    hy(s, P, x-b, x+b, 0.14, 0.46, t, true, color, 1.24);
  };
  for (const i of [-1, 0, 1]) {
    const x = mid + (i + (rng() - 0.5) * 0.1) * gap;
    const h = 0.25 + rng() * 0.22;
    const c = L.goods[i + 1];
    if (L.sign === 'fish') {
      // A fresh catch on ice, with a forked fin.
      const nose = P(x - 0.4, 0.96, 0.38), tail = P(x + 0.2, 0.96, 0.38);
      const back = P(x, 1.08, 0.27), belly = P(x, 0.85, 0.32);
      const side = P(x, 0.96, 0.49);
      s.tri(nose, side, back, 0x678f9b);
      s.tri(side, tail, back, 0x47798b);
      s.tri(nose, belly, side, 0xe8ebe0);
      s.tri(side, belly, tail, 0xc7d2d3);
      s.tri(tail, P(x+0.4, 0.87, 0.33), P(x+0.34, 0.97, 0.35), 0x507981);
      s.tri(tail, P(x+0.34, 0.97, 0.35), P(x+0.4, 1.07, 0.33), 0x507981);
      hy(s, P, x-0.42, x+0.42, 0.12, 0.51, 0.86, true, 0xdae7ef, 1);
    } else if (L.sign === 'loaf') {
      const rim = [[-0.35,0.4],[-0.25,0.49],[0.25,0.49],[0.35,0.4],[0.35,0.22],[0.25,0.12],[-0.25,0.12],[-0.35,0.22]];
      const crown = P(x, rise + h * 0.75, 0.3);
      const at = j => P(x + rim[j][0], rise, rim[j][1]);
      for (let j = 0; j < 8; j++) s.tri(at(j), at((j+1)%8), crown, [0xbf7e3a,0xd89440,0xa36529][i+1], 0.85 + 0.18 * (j%2));
    } else if (L.sign === 'book') {
      const cx = mid + i * 0.55;
      block(cx, 0.255, h * 1.35, c);
      fw(s, P, cx-0.25, cx+0.25, rise+0.12, rise+0.15, 0.48, PALETTE.brass, 1);
    } else if (L.sign === 'boot') {
      if (i === 0) continue;
      const cx = mid + i * gap * 0.49;
      const hue = i === 1 ? 0x713d29 : 0x472f26;
      block(cx - 0.1, 0.13, h + 0.14, hue);
      profile(cx + 0.15, 0.12, 0.1, 0.14, hue);
    } else if (L.sign === 'key') {
      block(x, 0.26, h, 0x6b4130);
      fw(s, P, x-0.05, x+0.05, rise+h*0.54, rise+h*0.9, 0.48, PALETTE.brass, 1);
    } else if (L.sign === 'needle') {
      profile(x, 0.24, 0.19, h * 1.6, c);
    } else if (L.sign === 'tankard') {
      profile(x, 0.15, 0.12, h, i === 0 ? PALETTE.steel : PALETTE.copper);
    } else {
      profile(x, 0.17, 0.28, h * 0.8, i === 0 ? PALETTE.verdigris : PALETTE.pot);
    }
  }
}

// ---------------------------------------------------------------------------------------------- a house
// writeLot(out, lot, { arcade }): one house of 2 or 3 storeys on its lot, every kind (house, shop, workshop).
// Local frame (rectFrame): u along the front from its left end (0 … W), w out of the front (0 on the front line,
// −D at the lot's back line), y up. Nothing is written beyond u 0 … W (the neighbors' ground), nothing behind the
// back line; out over the street only the eave and a jetty (≤ 0.5) and the furniture (≤ 1.2).
export function writeLot(out, lot, { arcade = false } = {}) {
  const { head: H, tail: T } = out;
  const { P, W, D } = rectFrame(lot, lot.face);
  const S = lot.storeys === 3 ? 3 : 2;
  const E = eaveOf(S);
  const kind = lot.kind === 'shop' || lot.kind === 'workshop' ? lot.kind : 'house';
  const L = lookOf(lot, kind, arcade, W);
  const bl = !!lot.bareLeft;
  const br = !!lot.bareRight;
  const litRng = makeRng(mixSeed(lot.seed, 0x11d));
  const home = litRng();
  const lit = (shop = false) => (shop ? 0.85 + 0.15 * litRng() : home < 0.15 || litRng() < 0.35 ? 0 : 0.45 + 0.55 * litRng());
  const windows = [];
  const furniture = [];
  // Geometry for the one shared lettering atlas, front-facing in this lot's frame.
  let fascia;
  function lettering(mid, y, width, height, w, color) {
    const x0 = mid - width / 2, x1 = mid + width / 2;
    const y0 = y - height / 2, y1 = y + height / 2;
    fascia = { trade: L.sign, color, caps: !!(lot.seed & 16),
      corners: [P(x0, y0, w), P(x1, y0, w), P(x1, y1, w), P(x0, y1, w)] };
  }
  const stone = L.wall;
  const K = L.wallK;
  const J = L.jetty ? JETTY : 0;
  const wb = -D + BACK_IN; // the back wall's plane
  const wf = J + OVER; // the front eave's line
  const roofTop = E + ROOF_ABOVE;
  let top = E;
  const mark = (y) => (top = Math.max(top, y));
  const endsOf = (u0, u1) => (bl && u0 <= 1e-6 ? 1 : 0) | (br && u1 >= W - 1e-6 ? 2 : 0);

  // ---- the roof's shape: its height over (u, w), its ridge
  const kindRoof = L.roof;
  let R;
  let roofY;
  let ridgeW = 0;
  let hr = 0;
  if (kindRoof === 'gable') {
    R = E + Math.min(3.4, Math.max(2.2, (W / 2) * (0.85 + (L.rise - 2.5) * 0.25)));
    roofY = (u) => R - Math.abs(u - W / 2) * ((R - E) / (W / 2));
  } else {
    R = E + (kindRoof === 'hip' ? Math.min(L.rise, 2.8) : L.rise);
    ridgeW = (wf + wb) / 2;
    const tf = (R - E) / (wf - ridgeW);
    const tb = (R - E) / (ridgeW - wb);
    hr = kindRoof === 'hip' ? Math.min(W / 2 - 0.35, (wf - wb) / 2) : 0;
    roofY = (u, w) => {
      let y = w >= ridgeW ? R - (w - ridgeW) * tf : R - (ridgeW - w) * tb;
      if (kindRoof === 'hip') y = Math.min(y, E + Math.min(u, W - u) * ((R - E) / hr));
      return Math.max(E, y);
    };
  }
  mark(R);

  // ---- walls (HEAD): the front (a jettied front stands its upper storeys out over the street), the back, and
  // a side wall wherever the side is bare (city-shapes.md: a terrace's ends, a step down to a lower neighbor)
  if (J > 0) {
    fw(H, P, 0, W, 0, GROUND, 0, stone, K);
    fw(H, P, 0, W, GROUND, E, J, stone, K);
    hy(H, P, 0, W, 0, J, GROUND, false, PALETTE.soffit, 0.85); // the jetty's underside
    su(H, P, 0, 0, J, GROUND, E, -1, stone, 0.9); // its two cheeks: they show wherever a neighbor stands flush
    su(H, P, W, 0, J, GROUND, E, 1, stone, 0.9);
  } else {
    fw(H, P, 0, W, 0, E, 0, stone, K);
  }
  // A bare side wall runs back to the lot's back LINE (−D), not to the back wall's plane: two rows back to back
  // (or a row's end against another's back) leave 2 × BACK_IN between their back walls, and the end walls meeting
  // on the line close that spine at each end of the block — no slit of sky through it (review finding 5-4, R43).
  // There the back wall stops BACK_IN short of the side wall and turns back to the line round a post (its return
  // and its back): a back wall butting INTO the side wall's face would fight it for depth along the joint, a
  // flickering line on the end wall seen from behind the back wall's plane; this way every joint is a corner.
  const bu0 = bl ? BACK_IN : 0;
  const bu1 = br ? W - BACK_IN : W;
  bw(H, P, bu0, bu1, 0, E, wb, stone, K * 0.94);
  if (bl) {
    su(H, P, 0, -D, 0, 0, E, -1, stone, K * 0.92);
    su(H, P, bu0, -D, wb, 0, E, 1, stone, K * 0.94); // the post's return
    bw(H, P, 0, bu0, 0, E, -D, stone, K * 0.94); // and its back, on the line
  }
  if (br) {
    su(H, P, W, -D, 0, 0, E, 1, stone, K * 0.92);
    su(H, P, bu1, -D, wb, 0, E, -1, stone, K * 0.94);
    bw(H, P, bu1, W, 0, E, -D, stone, K * 0.94);
  }

  // ---- the roof (HEAD): three courses a slope (two slates and the lead of the ridge)
  const slate = L.slate;
  const C1 = 0.42;
  const C2 = 0.9;
  if (kindRoof === 'gable') {
    // gable to the street: two slopes falling to the side walls, flush; a gable on the front and on the back.
    // At a block's end (a bare side) the slopes and the back gable reach back to the lot's back line, a soffit
    // under the step: two such roofs back to back meet there, and no crack of sky shows between them (5-4)
    const m = W / 2;
    const yAt = (c) => E + (R - E) * c;
    const wr = bl || br ? -D : wb;
    const courses = [
      [0, C1, L.slate2, 0.97],
      [C1, C2, slate, 1],
      [C2, 1, PALETTE.ridge, 1],
    ];
    for (const [c0, c1, hex, k] of courses) {
      H.quad(P(m * c0, yAt(c0), wr), P(m * c0, yAt(c0), J), P(m * c1, yAt(c1), J), P(m * c1, yAt(c1), wr), hex, k);
      H.quad(P(W - m * c0, yAt(c0), J), P(W - m * c0, yAt(c0), wr), P(W - m * c1, yAt(c1), wr), P(W - m * c1, yAt(c1), J), hex, k * 0.93);
    }
    H.tri(P(0, E, J), P(W, E, J), P(m, R, J), stone, K); // the front gable
    H.tri(P(W, E, wr), P(0, E, wr), P(m, R, wr), stone, K * 0.92); // the back gable
    if (wr < wb) hy(T, P, 0, W, wr, wb, E, false, PALETTE.soffit, 0.85); // under it, where it steps past the back wall
    // copings up the front gable's two raking edges
    const dy = (R - E) / m;
    const cop = 0.22;
    T.quad(P(0, E, J + 0.04), P(cop, E, J + 0.04), P(m, R - cop * dy, J + 0.04), P(m, R, J + 0.04), PALETTE.trim, 0.95);
    T.quad(P(W - cop, E, J + 0.04), P(W, E, J + 0.04), P(m, R, J + 0.04), P(m, R - cop * dy, J + 0.04), PALETTE.trim, 0.95);
    // the eave's string course
    band(T, P, 0, W, E - 0.24, E, J, 0.08, PALETTE.band, true, true, endsOf(0, W));
  } else {
    const ul = kindRoof === 'hip' ? hr : 0;
    const ur = kindRoof === 'hip' ? W - hr : W;
    const at = (c) => ({ y: E + (R - E) * c, f: wf + (ridgeW - wf) * c, b: wb + (ridgeW - wb) * c, l: ul * c, r: W - (W - ur) * c });
    const courses = [
      [0, C1, L.slate2, 0.97],
      [C1, C2, slate, 1],
      [C2, 1, PALETTE.ridge, 1],
    ];
    for (const [c0, c1, hex, k] of courses) {
      const a = at(c0);
      const b = at(c1);
      H.quad(P(a.l, a.y, a.f), P(a.r, a.y, a.f), P(b.r, b.y, b.f), P(b.l, b.y, b.f), hex, k); // the front slope
      H.quad(P(a.r, a.y, a.b), P(a.l, a.y, a.b), P(b.l, b.y, b.b), P(b.r, b.y, b.b), hex, k * 0.92); // the back slope
    }
    if (kindRoof === 'hip') {
      H.tri(P(0, E, wb), P(0, E, wf), P(hr, R, ridgeW), slate, 0.94);
      H.tri(P(W, E, wf), P(W, E, wb), P(W - hr, R, ridgeW), slate, 0.9);
    } else {
      // the two end gables, ALWAYS (see the head comment); a bare end's from the lot's back line, as its side wall (5-4)
      H.tri(P(0, E, bl ? -D : wb), P(0, E, wf), P(0, R, ridgeW), stone, K * 0.9);
      H.tri(P(W, E, wf), P(W, E, br ? -D : wb), P(W, R, ridgeW), stone, K * 0.9);
    }
    // the cornice that closes the front eave: its face (HEAD), its underside and its two ends (TAIL)
    fw(H, P, 0, W, E - 0.3, E, wf, PALETTE.trim, 0.97);
    hy(T, P, 0, W, J, wf, E - 0.3, false, PALETTE.soffit, 0.92);
    su(T, P, 0, J, wf, E - 0.3, E, -1, PALETTE.trim, 0.85);
    su(T, P, W, J, wf, E - 0.3, E, 1, PALETTE.trim, 0.85);
  }

  // ---- chimneys (HEAD): a stack astride the ridge near a side, a pot on the first
  let flue;
  const stacks = [];
  if (kindRoof === 'gable') stacks.push([W / 2, wb + 1.1]);
  else if (kindRoof === 'hip') stacks.push([W / 2 + (L.doorLeft ? 0.6 : -0.6) * Math.min(1, (W - 2 * hr) / 2), ridgeW]);
  else {
    stacks.push([L.doorLeft ? W - 0.6 : 0.6, ridgeW]);
    if (L.chimneys > 1) stacks.push([L.doorLeft ? 0.6 : W - 0.6, ridgeW]);
  }
  if (kind === 'workshop') stacks.length = 1;
  stacks.forEach(([cu, cw], i) => {
    const hu = 0.4;
    const hw = 0.28;
    const corners = [roofY(cu - hu, cw - hw), roofY(cu + hu, cw - hw), roofY(cu - hu, cw + hw), roofY(cu + hu, cw + hw)];
    const y0 = Math.min(...corners) - 0.2;
    const y1 = Math.min(Math.max(...corners) + 1.0, roofTop - 0.45);
    chimney(H, P, cu - hu, cu + hu, cw - hw, cw + hw, y0, y1, PALETTE.chimney);
    mark(y1);
    if (i === 0 && L.pot) {
      const py1 = Math.min(y1 + 0.4, roofTop - 0.02);
      prism(T, P, cu - 0.1, cu + 0.1, cw - 0.1, cw + 0.1, y1, py1, PALETTE.pot, PALETTE.chimneyTop);
      mark(py1);
      flue = P(cu, py1, cw);
    }
  });
  // the workshop's thin tall flue, to the very top it may reach, with an iron band
  if (kind === 'workshop') {
    const fu = Math.max(0.5, Math.min(W - 0.5, W * L.flueU));
    const fw0 = wb + 0.9;
    const y0 = roofY(fu, fw0) - 0.2;
    const y1 = roofTop - 0.05;
    flue = P(fu, y1, fw0);
    chimney(H, P, fu - 0.21, fu + 0.21, fw0 - 0.21, fw0 + 0.21, y0, y1, PALETTE.flue);
    prism(T, P, fu - 0.26, fu + 0.26, fw0 - 0.26, fw0 + 0.26, y1 - 0.55, y1 - 0.35, PALETTE.iron, PALETTE.iron);
    mark(y1);
  }

  // ---- dormers (HEAD) on an eaves roof's front slope
  if (L.dormers && kindRoof === 'eaves') {
    const tf = (R - E) / (wf - ridgeW);
    const centres = L.dormers === 2 ? [W * 0.3, W * 0.7] : [W * (L.doorLeft ? 0.58 : 0.42)];
    const wAt = (y) => wf - (y - E) / tf; // the slope's w at a height
    const left = axisOf(P, -1);
    const right = axisOf(P, 1);
    for (const c of centres) {
      const hw = 0.6;
      const wd = wf - 1.25; // its front, back from the eave
      const ys = E + (wf - wd) * tf; // where its front meets the slope
      const yc = ys + 1.2; // its cheeks' tops
      const yr = yc + 0.45; // its ridge
      if (yr > R - 0.25 || wd < ridgeW + 0.3) continue;
      fw(H, P, c - hw, c + hw, ys, yc, wd, stone, K * 1.02);
      H.tri(P(c - hw, yc, wd), P(c + hw, yc, wd), P(c, yr, wd), stone, K * 1.02);
      facing(H, [P(c - hw, ys, wd), P(c - hw, yc, wd), P(c - hw, yc, wAt(yc))], stone, 0.86, left);
      facing(H, [P(c + hw, ys, wd), P(c + hw, yc, wd), P(c + hw, yc, wAt(yc))], stone, 0.86, right);
      facing(H, [P(c - hw, yc, wd), P(c - hw, yc, wAt(yc)), P(c, yr, wAt(yr)), P(c, yr, wd)], slate, 0.98, [left[0], 1, left[2]]);
      facing(H, [P(c + hw, yc, wd), P(c + hw, yc, wAt(yc)), P(c, yr, wAt(yr)), P(c, yr, wd)], slate, 0.9, [right[0], 1, right[2]]);
      pane(windows, out, [P(c - 0.38, ys + 0.22, wd + 0.03), P(c + 0.38, ys + 0.22, wd + 0.03), P(c + 0.38, yc - 0.15, wd + 0.03), P(c - 0.38, yc - 0.15, wd + 0.03)], PALETTE.glass, lit());
      fw(T, P, c - 0.48, c + 0.48, ys + 0.1, ys + 0.22, wd + 0.06, PALETTE.trim, 1);
      mark(yr);
    }
  }

  // ---- the bays: inside a margin at each corner (wider where quoins stand)
  const mL = L.quoinL ? 0.7 : 0.3;
  const mR = L.quoinR ? 0.7 : 0.3;
  const nb = W < 7.4 ? 2 : 3;
  const bayW = (W - mL - mR) / nb;
  const bayU = (b) => mL + (b + 0.5) * bayW;
  const hw0 = nb === 3 ? 0.44 : 0.5; // a window's half-width

  // ---- the ground storey: the door, the windows or the shopfront (TAIL, PANES; an awning in HEAD); the plinth
  const gaps = []; // spans the plinth leaves open (doors)
  if (kind === 'house') {
    const doorBay = L.doorLeft ? 0 : nb - 1;
    const du = bayU(doorBay);
    door(du);
    gaps.push([du - 0.8, du + 0.8]);
    for (let b = 0; b < nb; b++) if (b !== doorBay) window1(bayU(b), 1.0, 1.5, 0, hw0, false, 0);
  } else if (kind === 'shop') {
    shopfront();
  } else {
    workshopFront();
  }
  {
    let a = 0;
    for (const [g0, g1] of gaps.sort((p, q) => p[0] - q[0])) {
      if (g0 - a > 0.05) band(T, P, a, g0, 0, 0.45, 0, 0.05, PALETTE.plinth, false, true, endsOf(a, g0));
      a = Math.max(a, g1);
    }
    if (W - a > 0.05) band(T, P, a, W, 0, 0.45, 0, 0.05, PALETTE.plinth, false, true, endsOf(a, W));
  }

  // ---- the upper storeys: a string course each (none under an arcade's roof), and their windows
  for (let s = 1; s < S; s++) {
    const yb = GROUND + UPPER * (s - 1);
    const topStorey = s === S - 1;
    if (!(arcade && s === 1)) band(T, P, 0, W, yb - 0.1, yb + 0.12, J, 0.07, PALETTE.band, true, false, endsOf(0, W));
    const ys = yb + (arcade && s === 1 ? 1.15 : 0.85);
    const limit = topStorey ? E - 0.34 : yb + UPPER - 0.14; // the cornice above, or the next string course
    const arched = L.arched && s === 1;
    const h = Math.min(s === 1 && S === 3 ? 1.6 : 1.45, limit - ys - (arched ? 0.44 : 0.32));
    for (let b = 0; b < nb; b++) window1(bayU(b), ys, h, J, hw0, arched, s);
  }
  // the gable-front's attic window
  if (kindRoof === 'gable' && L.attic && R - E > 2.4) {
    const m = W / 2;
    pane(windows, out, [P(m - 0.32, E + 0.45, J + 0.03), P(m + 0.32, E + 0.45, J + 0.03), P(m + 0.32, E + 1.35, J + 0.03), P(m - 0.32, E + 1.35, J + 0.03)], PALETTE.glass, lit());
    band(T, P, m - 0.42, m + 0.42, E + 0.33, E + 0.45, J, 0.1, PALETTE.trim, false);
  }

  // ---- quoins (TAIL): long and short blocks up a front corner — at a bare corner more often than not
  for (const [on, left] of [[L.quoinL, true], [L.quoinR, false]]) {
    if (!on) continue;
    let y = kind === 'house' ? 0.5 : GROUND + 0.1;
    let i = 0;
    while (y + 0.9 < E - 0.36) {
      const y1 = y + 0.9;
      const len = i % 2 ? 0.36 : 0.6;
      const wq = (y >= GROUND - 1e-6 ? J : 0) + 0.035;
      if (!(y < GROUND && y1 > GROUND && J > 0)) {
        if (left) fw(T, P, 0, len, y, y1, wq, L.quoin, i % 2 ? 0.96 : 1);
        else fw(T, P, W - len, W, y, y1, wq, L.quoin, i % 2 ? 0.96 : 1);
      }
      y = y1 + 0.08;
      i++;
    }
  }

  // ---- the back: a window or two each upper storey (the yards see them lit at night)
  {
    const nbb = W < 7.5 ? 1 : 2;
    for (let s = 1; s < S; s++) {
      const ys = GROUND + UPPER * (s - 1) + 0.9;
      for (let b = 0; b < nbb; b++) {
        if (paneTris() > 26) break;
        const cx = nbb === 1 ? W * (L.doorLeft ? 0.62 : 0.38) : W * (b ? 0.72 : 0.28);
        pane(windows, out, [P(cx + 0.45, ys, wb - 0.03), P(cx - 0.45, ys, wb - 0.03), P(cx - 0.45, ys + 1.4, wb - 0.03), P(cx + 0.45, ys + 1.4, wb - 0.03)], PALETTE.glass, lit());
      }
    }
  }

  return { windows, furniture, eave: E, top, roof: kindRoof, fascia, flue };

  // ================================================================ the parts (they close over the lot)
  function paneTris() {
    let n = 0;
    for (const w of windows) n += (w.to - w.from) / 3;
    return n;
  }

  // a window of the front: its pane (PANES); a lintel (and a keystone) or a dressed arch, a sill, glazing bars,
  // pale shutters open flat to the wall, a flower box (TAIL). ys its sill, h its upright height, wpl its wall.
  function window1(cx, ys, h, wpl, hw, arched, storey) {
    const yt = ys + h;
    const g = wpl + 0.03;
    if (arched) {
      // a pane with a three-sided head (rise 0.3), and a ring of dressed stone about it
      const rise = 0.3;
      const o = 0.14;
      pane(windows, out, [P(cx - hw, ys, g), P(cx + hw, ys, g), P(cx + hw, yt, g), P(cx + hw * 0.55, yt + rise, g), P(cx - hw * 0.55, yt + rise, g), P(cx - hw, yt, g)], PALETTE.glass, lit());
      const q = wpl + 0.05;
      T.quad(P(cx - hw - o, yt, q), P(cx - hw, yt, q), P(cx - hw * 0.55, yt + rise, q), P(cx - hw * 0.55 - o * 0.6, yt + rise + o, q), PALETTE.trim, 1);
      T.quad(P(cx - hw * 0.55 - o * 0.6, yt + rise + o, q), P(cx - hw * 0.55, yt + rise, q), P(cx + hw * 0.55, yt + rise, q), P(cx + hw * 0.55 + o * 0.6, yt + rise + o, q), PALETTE.trim, 1.03);
      T.quad(P(cx + hw, yt, q), P(cx + hw + o, yt, q), P(cx + hw * 0.55 + o * 0.6, yt + rise + o, q), P(cx + hw * 0.55, yt + rise, q), PALETTE.trim, 1);
    } else {
      pane(windows, out, [P(cx - hw, ys, g), P(cx + hw, ys, g), P(cx + hw, yt, g), P(cx - hw, yt, g)], PALETTE.glass, lit());
      fw(T, P, cx - hw - 0.12, cx + hw + 0.12, yt, yt + 0.24, wpl + 0.05, PALETTE.trim, 1);
      if (L.keystone) fw(T, P, cx - 0.11, cx + 0.11, yt - 0.04, yt + 0.32, wpl + 0.08, L.quoin, 1.05);
    }
    // the sill: its face (and its top, on the ground storey, which the eye looks down on)
    fw(T, P, cx - hw - 0.1, cx + hw + 0.1, ys - 0.12, ys, wpl + 0.12, PALETTE.trim, 1);
    if (storey === 0) hy(T, P, cx - hw - 0.1, cx + hw + 0.1, wpl, wpl + 0.12, ys, true, PALETTE.trim, 1.05);
    // glazing bars: TWO uprights and one across, six panes (RULINGS R35: never a lone upright crossing a lone bar,
    // which, lit at night, reads as a cross). Not one upright and two bars: the Strip's arcade roof hides the lower
    // part of the first-storey windows above it from the street, and with one upright the bar left in sight made
    // a lone cross (seen in city-night-2, 2026-12-15); with two uprights a cut window shows two uprights, with or
    // without the bar. A third storey's windows are plain sashes, no bars (so the six panes below keep the fabric
    // within its budget: faces.node, ≤ 180 a lot on average)
    if (storey < 2) {
      for (const k of [-1, 1]) fw(T, P, cx + (k * hw) / 3 - 0.025, cx + (k * hw) / 3 + 0.025, ys, yt, wpl + 0.045, PALETTE.trim, 0.95);
      fw(T, P, cx - hw, cx + hw, ys + h * 0.5 - 0.025, ys + h * 0.5 + 0.025, wpl + 0.045, PALETTE.trim, 0.95);
    }
    // shutters, open flat to the wall
    if (L.shutters && storey > 0) {
      const sw = hw * 0.85;
      fw(T, P, cx - hw - 0.04 - sw, cx - hw - 0.04, ys, yt, wpl + 0.045, L.shutter, 1);
      fw(T, P, cx + hw + 0.04, cx + hw + 0.04 + sw, ys, yt, wpl + 0.045, L.shutter, 0.97);
    }
    if (L.boxes && storey === 1) {
      fw(T, P, cx - hw - 0.04, cx + hw + 0.04, ys, ys + 0.2, wpl + 0.17, PALETTE.timber, 1);
      T.quad(P(cx - hw - 0.02, ys + 0.2, wpl + 0.17), P(cx + hw + 0.02, ys + 0.2, wpl + 0.17), P(cx + hw, ys + 0.36, wpl + 0.08), P(cx - hw, ys + 0.36, wpl + 0.08), Math.round(cx * 3) % 3 ? L.flower : PALETTE.leaf, 1);
    }
  }

  // a house's door: the leaf with a panel, a fanlight, a stone surround, a step
  function door(du, leaf = L.door) {
    fw(T, P, du - 0.55, du + 0.55, 0.14, 2.3, 0.035, leaf, 1);
    fw(T, P, du - 0.42, du + 0.42, 1.25, 2.15, 0.045, leaf, 0.82);
    pane(windows, out, [P(du - 0.5, 2.38, 0.03), P(du + 0.5, 2.38, 0.03), P(du + 0.5, 2.74, 0.03), P(du - 0.5, 2.74, 0.03)], PALETTE.glass, lit());
    fw(T, P, du - 0.74, du - 0.55, 0, 2.8, 0.06, PALETTE.trim, 0.98);
    fw(T, P, du + 0.55, du + 0.74, 0, 2.8, 0.06, PALETTE.trim, 0.98);
    band(T, P, du - 0.82, du + 0.82, 2.8, 3.04, 0, 0.08, PALETTE.trim, false);
    hy(T, P, du - 0.7, du + 0.7, 0, 0.36, 0.13, true, PALETTE.plinth, 1.08);
    fw(T, P, du - 0.7, du + 0.7, 0, 0.13, 0.36, PALETTE.plinth, 1);
  }

  // a shop: its door, a wide window over a stall board of wares, a painted fascia; an awning and a hanging board
  function shopfront() {
    const du = L.doorLeft ? 0.95 : W - 0.95;
    gaps.push([du - 0.7, du + 0.7]);
    fw(T, P, du - 0.5, du + 0.5, 0.12, 2.42, 0.035, L.shopfront, 1);
    pane(windows, out, [P(du - 0.36, 1.35, 0.045), P(du + 0.36, 1.35, 0.045), P(du + 0.36, 2.28, 0.045), P(du - 0.36, 2.28, 0.045)], PALETTE.glassShop, lit(true));
    hy(T, P, du - 0.65, du + 0.65, 0, 0.32, 0.12, true, PALETTE.plinth, 1.08);
    fw(T, P, du - 0.65, du + 0.65, 0, 0.12, 0.32, PALETTE.plinth, 1);
    const sx0 = L.doorLeft ? du + 0.75 : 0.45;
    const sx1 = L.doorLeft ? W - 0.45 : du - 0.75;
    if (sx1 - sx0 > 0.6) {
      pane(windows, out, [P(sx0, 0.85, 0.03), P(sx1, 0.85, 0.03), P(sx1, 2.55, 0.03), P(sx0, 2.55, 0.03)], PALETTE.glassShop, lit(true));
      // its lights: at least three (two uprights and the one bar across: RULINGS R35, never a lone upright
      // crossing the lone bar — with the bar high, that is the shape of a cross). The uprights stop AT the transom
      // (the light above it is one pane): seen through an arch of the arcade, a pier hides all but one upright,
      // and an upright that ran on through the transom made a lone cross there (k2-strip-night-1, 2026-12-15)
      const bars = Math.max(3, Math.round((sx1 - sx0) / 0.9));
      for (let i = 1; i < bars; i++) {
        const bx = sx0 + ((sx1 - sx0) * i) / bars;
        fw(T, P, bx - 0.035, bx + 0.035, 0.85, 2.12, 0.05, L.shopfront, 1);
      }
      fw(T, P, sx0, sx1, 2.12, 2.18, 0.05, L.shopfront, 1);
      fw(T, P, sx0, sx1, 0, 0.85, 0.05, L.shopfront, 0.85); // the stall riser
      // the stall board and the shop's own display (over the street ≤ 0.6)
      const f0 = T.vertexCount();
      const a0 = sx0 - 0.05;
      const a1 = sx1 + 0.05;
      hy(T, P, a0, a1, 0.05, 0.6, 0.85, true, PALETTE.timber, 1.05);
      fw(T, P, a0, a1, 0.73, 0.85, 0.6, PALETTE.timber, 0.95);
      hy(T, P, a0, a1, 0.05, 0.6, 0.73, false, PALETTE.timberDark, 0.8);
      su(T, P, a0, 0.05, 0.6, 0.73, 0.85, -1, PALETTE.timber, 0.85);
      su(T, P, a1, 0.05, 0.6, 0.73, 0.85, 1, PALETTE.timber, 0.85);
      windowDisplay(T, P, sx0, sx1, L, lot.seed);
      furniture.push(['tail', f0, T.vertexCount()]);
    }
    // the fascia and the pilasters, in the shop's paint
    band(T, P, 0.15, W - 0.15, 2.62, 3.1, 0, 0.1, L.shopfront, true, true, 3);
    fw(T, P, 0.15, 0.42, 0, 2.62, 0.08, L.shopfront, 0.92);
    fw(T, P, W - 0.42, W - 0.15, 0, 2.62, 0.08, L.shopfront, 0.92);
    lettering(W / 2, 2.86, Math.min(4, W - 2.4), 0.44, 0.115, L.shopfront);
    if (arcade) {
      // Keep the pictogram beside the lettering, visible from under the arcade.
      drawPicto(T, L.sign, (px, py, lift) => P((L.doorLeft ? du : W - 0.95) + px, 2.86 + py, 0.1 + lift), 0.42);
    }
    if (L.awning) awning(0.3, W - 0.3);
    if (L.hanging) hangingBoard(L.awning ? (L.doorLeft ? du + 1.0 : du - 1.0) : du, L.awning ? 3.86 : 3.0);
  }

  // a workshop: a wide cart door with iron straps, copper pipes up the front, a board with a gear
  function workshopFront() {
    const du = L.doorLeft ? 1.6 : W - 1.6;
    gaps.push([du - 1.45, du + 1.45]);
    lettering(du, 2.53, 2.24, 0.4, 0.064, L.shopfront);
    fw(T, P, du - 1.2, du + 1.2, 0.1, 2.85, 0.035, PALETTE.timberDark, 1);
    fw(T, P, du - 0.03, du + 0.03, 0.1, 2.85, 0.045, PALETTE.iron, 1);
    fw(T, P, du - 1.2, du + 1.2, 0.6, 0.72, 0.05, PALETTE.iron, 1);
    fw(T, P, du - 1.2, du + 1.2, 2.1, 2.22, 0.05, PALETTE.iron, 1);
    fw(T, P, du - 1.45, du - 1.2, 0, 2.85, 0.06, PALETTE.trim, 0.97);
    fw(T, P, du + 1.2, du + 1.45, 0, 2.85, 0.06, PALETTE.trim, 0.97);
    band(T, P, du - 1.5, du + 1.5, 2.85, 3.15, 0, 0.08, PALETTE.trim, false);
    const free0 = L.doorLeft ? du + 1.45 : 0;
    const free1 = L.doorLeft ? W : du - 1.45;
    if (free1 - free0 > 1.7) window1((free0 + free1) / 2, 1.0, 1.5, 0, 0.45, false, 0);
    for (let i = 0; i < L.pipes; i++) {
      const pu = i === 0 ? (L.doorLeft ? W - 0.32 : 0.32) : clampU(L.doorLeft ? du + 1.62 : du - 1.62);
      pipe(pu, arcade ? 3.5 - i * 0.4 : i ? E - 1.1 : E - 0.55);
    }
    if (arcade) {
      band(T, P, du - 0.5, du + 0.5, 3.2, 3.8, 0, 0.06, L.board, false);
      drawPicto(T, L.sign, (px, py, lift) => P(du + px, 3.5 + py, 0.06 + lift), 0.5);
    } else if (L.hanging) {
      hangingBoard(clampU(L.doorLeft ? du + 1.75 : du - 1.75), 3.0);
    }
  }

  // a copper pipe: out of a valve box at the foot, up the front, into the wall under the cornice
  function pipe(pu, yTop) {
    stud(T, P, pu - 0.2, pu + 0.2, 0, 0.42, 0, 0.3, PALETTE.copper);
    const a = pu - 0.07;
    const b = pu + 0.07;
    const w1 = 0.2;
    T.quadC(P(a, 0.42, w1), P(b, 0.42, w1), P(b, yTop, w1), P(a, yTop, w1), PALETTE.verdigris, PALETTE.verdigris, PALETTE.copper, PALETTE.copper);
    su(T, P, a, 0, w1, 0.42, yTop, -1, PALETTE.copper, 0.85);
    su(T, P, b, 0, w1, 0.42, yTop, 1, PALETTE.copper, 0.85);
    hy(T, P, a, b, 0, w1, yTop, true, PALETTE.copper, 1.1);
    // a collar halfway up
    stud(T, P, a - 0.03, b + 0.03, yTop * 0.55, yTop * 0.55 + 0.12, 0, w1 + 0.03, PALETTE.brass);
    mark(yTop);
  }

  // an awning in a clear color, striped or plain: its top and its underside (back to back), the valance (both
  // faces) and the cheeks (both faces) — HEAD, furniture
  function awning(a0, a1) {
    const f0 = H.vertexCount();
    const y0 = 2.6;
    const w0 = 0.12;
    const y1 = 2.16;
    const w1 = 1.15;
    const yv = 1.94;
    const col = L.awningColor;
    const n = L.striped ? Math.max(3, Math.round((a1 - a0) / 1.0)) : 1;
    for (let i = 0; i < n; i++) {
      const u0 = a0 + ((a1 - a0) * i) / n;
      const u1 = a0 + ((a1 - a0) * (i + 1)) / n;
      const c = L.striped && i % 2 ? PALETTE.canvas : col;
      H.quad(P(u0, y1, w1), P(u1, y1, w1), P(u1, y0, w0), P(u0, y0, w0), c, 1); // its top, seen from above
      fw(H, P, u0, u1, yv, y1, w1, c, 0.95); // the valance, outside
    }
    H.quad(P(a1, y1, w1), P(a0, y1, w1), P(a0, y0, w0), P(a1, y0, w0), col, 0.62); // the underside
    bw(H, P, a0, a1, yv, y1, w1, col, 0.6); // the valance, inside
    for (const [a, sgn] of [[a0, -1], [a1, 1]]) {
      const tri = [P(a, y0, w0), P(a, y1, w1), P(a, yv, w1)];
      facing(H, tri, col, 0.85, axisOf(P, sgn));
      facing(H, tri, col, 0.7, axisOf(P, -sgn));
    }
    furniture.push(['head', f0, H.vertexCount()]);
  }
  function clampU(u) {
    return Math.max(0.55, Math.min(W - 0.55, u));
  }

  // a hanging board on an iron arm, square to the street: one board of two faces back to back, the pictogram on
  // both — TAIL, furniture
  function hangingBoard(hu, yArm) {
    const f0 = T.vertexCount();
    const t = 0.03;
    hy(T, P, hu - t, hu + t, 0.04, 1.08, yArm + 0.06, true, PALETTE.iron, 1);
    su(T, P, hu - t, 0.04, 1.08, yArm, yArm + 0.06, -1, PALETTE.iron, 1);
    su(T, P, hu + t, 0.04, 1.08, yArm, yArm + 0.06, 1, PALETTE.iron, 1);
    hy(T, P, hu - t, hu + t, 0.04, 1.08, yArm, false, PALETTE.iron, 0.7);
    fw(T, P, hu - 0.06, hu + 0.06, yArm - 0.3, yArm + 0.2, 0.04, PALETTE.iron, 1); // its plate on the wall
    const b0 = 0.32;
    const b1 = 0.98;
    const y1 = yArm - 0.04;
    const y0 = y1 - 0.62;
    su(T, P, hu, b0, b1, y0, y1, -1, L.board, 1);
    su(T, P, hu, b0, b1, y0, y1, 1, L.board, 0.95);
    // the pictogram on both faces: (px along the board, py up, lift off the face)
    const mid = (b0 + b1) / 2;
    drawPicto(T, L.sign, (px, py, lift) => P(hu - lift, (y0 + y1) / 2 + py, mid + px), 0.56);
    drawPicto(T, L.sign, (px, py, lift) => P(hu + lift, (y0 + y1) / 2 + py, mid - px), 0.56);
    furniture.push(['tail', f0, T.vertexCount()]);
  }
}

// a chimney stack: four sides and its top (the sides from y0, below the roof, to y1)
function chimney(s, P, u0, u1, w0, w1, y0, y1, hex) {
  fw(s, P, u0, u1, y0, y1, w1, hex, 1);
  bw(s, P, u0, u1, y0, y1, w0, hex, 0.9);
  su(s, P, u0, w0, w1, y0, y1, -1, hex, 0.95);
  su(s, P, u1, w0, w1, y0, y1, 1, hex, 0.95);
  hy(s, P, u0, u1, w0, w1, y1, true, PALETTE.chimneyTop, 1);
}
// four sides (and a top if asked: true for its own color, or a color) of a small upright box
function prism(s, P, u0, u1, w0, w1, y0, y1, hex, topToo = false) {
  fw(s, P, u0, u1, y0, y1, w1, hex, 1);
  bw(s, P, u0, u1, y0, y1, w0, hex, 0.88);
  su(s, P, u0, w0, w1, y0, y1, -1, hex, 0.94);
  su(s, P, u1, w0, w1, y0, y1, 1, hex, 0.94);
  if (topToo) hy(s, P, u0, u1, w0, w1, y1, true, topToo === true ? hex : topToo, 1.05);
}

// ---------------------------------------------------------------------------------------------- terraces, yards
// The ends of a terrace (writeTerraceEnds(out, terrace, lots), lots = the terrace's lots): writeLot already writes a
// lot's side wall wherever bareLeft / bareRight says it shows, and PLAN flags both ends of every terrace bare
// (city-shapes.md), so for a plan that keeps that rule this writes NOTHING. It is the guard for one that does not:
// an end lot whose side lies on the terrace's end edge and is NOT flagged bare gets its side wall here (ground to
// eave), so a terrace is never left open at its end. Returns how many walls it wrote.
export function writeTerraceEnds(out, terrace, lots) {
  let n = 0;
  for (const lot of lots ?? []) {
    const { P, W, D } = rectFrame(lot, lot.face);
    const E = eaveOf(lot.storeys === 3 ? 3 : 2);
    // (from the lot's back line, as writeLot's bare side walls: 5-4)
    if (!lot.bareLeft && onTerraceEnd(P(0, 0, 0), P(0, 0, -D), terrace)) {
      su(out.head, P, 0, -D, 0, 0, E, -1, PALETTE.wall, 0.92);
      n++;
    }
    if (!lot.bareRight && onTerraceEnd(P(W, 0, 0), P(W, 0, -D), terrace)) {
      su(out.head, P, W, -D, 0, 0, E, 1, PALETTE.wall, 0.92);
      n++;
    }
  }
  return n;
}
// A lot's bare SIDE in the map (lotSide(lot, side), side 'left' = its u 0 end, 'right' = its u W end, as writeLot
// has them): { mx, mz } the middle of its line, { nx, nz } the way it faces (out of the lot), len its depth (the
// wall runs back from the front line to the back line).
export function lotSide(lot, side) {
  const { P, W, D } = rectFrame(lot, lot.face);
  const u = side === 'left' ? 0 : W;
  const a = P(u, 0, 0);
  const b = P(u, 0, -D);
  const o = P(side === 'left' ? -1 : W + 1, 0, -D / 2);
  return { mx: (a[0] + b[0]) / 2, mz: (a[2] + b[2]) / 2, nx: o[0] - (a[0] + b[0]) / 2, nz: o[2] - (a[2] + b[2]) / 2, len: D };
}

// Windows on a lot's bare side wall (writeSideWindows(out, lot, side, { arcade }) → { windows }): for a gable end
// that faces a square, so it is not a blank wall over the square (review finding 5-6, R43: the site that dresses
// the square calls it — sites/strip.js, Clock Square). One window on the ground storey and two an upper storey,
// in the lot's OWN look (lookOf, as writeLot draws it — pass the terrace's `arcade` so the draws line up): its
// shutters, keystones, the glazing bars of RULINGS R35 (two uprights and one bar; a third storey's plain). The
// glass goes in out.panes with records as writeLot's (paintPanes repaints them; `lit` from a stream of the lot's
// own, salt 0x51de), the rest in out.tail. Nothing reaches more than 0.2 off the wall.
export function writeSideWindows(out, lot, side, { arcade = false } = {}) {
  const { P, W, D } = rectFrame(lot, lot.face);
  const S = lot.storeys === 3 ? 3 : 2;
  const E = eaveOf(S);
  const kind = lot.kind === 'shop' || lot.kind === 'workshop' ? lot.kind : 'house';
  const L = lookOf(lot, kind, arcade, W);
  const T = out.tail;
  const windows = [];
  const litRng = makeRng(mixSeed(lot.seed, 0x51de));
  const lit = () => (litRng() < 0.4 ? 0 : 0.45 + 0.55 * litRng());
  // the side's own frame Q(s, y, t): s along the wall as a man facing it sees it (left to right), t out of it
  const Q = side === 'left' ? (q, y, t) => P(-t, y, q - D) : (q, y, t) => P(W + t, y, -q);
  const hw = 0.46;
  const one = (cx, ys, h, storey) => {
    const yt = ys + h;
    pane(windows, out, [Q(cx - hw, ys, 0.03), Q(cx + hw, ys, 0.03), Q(cx + hw, yt, 0.03), Q(cx - hw, yt, 0.03)], PALETTE.glass, lit());
    fw(T, Q, cx - hw - 0.12, cx + hw + 0.12, yt, yt + 0.24, 0.05, PALETTE.trim, 1);
    if (L.keystone) fw(T, Q, cx - 0.11, cx + 0.11, yt - 0.04, yt + 0.32, 0.08, L.quoin, 1.05);
    fw(T, Q, cx - hw - 0.1, cx + hw + 0.1, ys - 0.12, ys, 0.12, PALETTE.trim, 1);
    if (storey === 0) hy(T, Q, cx - hw - 0.1, cx + hw + 0.1, 0, 0.12, ys, true, PALETTE.trim, 1.05);
    if (storey < 2) {
      for (const k of [-1, 1]) fw(T, Q, cx + (k * hw) / 3 - 0.025, cx + (k * hw) / 3 + 0.025, ys, yt, 0.045, PALETTE.trim, 0.95);
      fw(T, Q, cx - hw, cx + hw, ys + h * 0.5 - 0.025, ys + h * 0.5 + 0.025, 0.045, PALETTE.trim, 0.95);
    }
    if (L.shutters && storey > 0) {
      const sw = hw * 0.85;
      fw(T, Q, cx - hw - 0.04 - sw, cx - hw - 0.04, ys, yt, 0.045, L.shutter, 1);
      fw(T, Q, cx + hw + 0.04, cx + hw + 0.04 + sw, ys, yt, 0.045, L.shutter, 0.97);
    }
  };
  // the ground storey: one window in the wall's middle; each upper storey two, at a third and two thirds
  one(D / 2, 1.0, 1.5, 0);
  for (let st = 1; st < S; st++) {
    const ys = GROUND + UPPER * (st - 1) + 0.85;
    const limit = st === S - 1 ? E - 0.34 : GROUND + UPPER * st - 0.14;
    const h = Math.min(st === 1 && S === 3 ? 1.6 : 1.45, limit - ys - 0.32);
    for (const f of [0.3, 0.7]) one(D * f, ys, h, st);
  }
  return { windows };
}

// a lot's side line lies on the terrace's END edge when both its ends share one of the terrace's edges
function onTerraceEnd(a, b, t) {
  const same = (k, v) => Math.abs(a[k] - v) < 1e-6 && Math.abs(b[k] - v) < 1e-6;
  return same(0, t.x0) || same(0, t.x1) || same(2, t.z0) || same(2, t.z1);
}

// A coped garden wall along a thin rect (its long side is its length): both faces, the coping (top, sides,
// undersides) and its two ends. Stone of the houses, a little darker.
export function writeYardWall(out, rect, { height = 2.4, seed = 0 } = {}) {
  const alongX = rect.x1 - rect.x0 >= rect.z1 - rect.z0;
  const t = alongX ? rect.z1 - rect.z0 : rect.x1 - rect.x0;
  const len = alongX ? rect.x1 - rect.x0 : rect.z1 - rect.z0;
  const P = alongX ? frame('s', rect.x0, rect.z1) : frame('e', rect.x1, rect.z1);
  const rng = makeRng(mixSeed(seed, 0x7a2d));
  const stone = pick(rng, PALETTE.walls);
  const k = 0.88 + rng() * 0.05;
  const h = height;
  const ct = 0.12; // the coping's overhang
  const S = out.head;
  fw(S, P, 0, len, 0, h - 0.18, 0, stone, k);
  bw(S, P, 0, len, 0, h - 0.18, -t, stone, k * 0.95);
  su(S, P, 0, -t, 0, 0, h - 0.18, -1, stone, k * 0.9);
  su(S, P, len, -t, 0, 0, h - 0.18, 1, stone, k * 0.9);
  // the coping
  const C = out.tail;
  hy(C, P, -0.05, len + 0.05, -t - ct, ct, h, true, PALETTE.trim, 0.95);
  fw(C, P, -0.05, len + 0.05, h - 0.18, h, ct, PALETTE.trim, 0.9);
  bw(C, P, -0.05, len + 0.05, h - 0.18, h, -t - ct, PALETTE.trim, 0.9);
  hy(C, P, -0.05, len + 0.05, 0, ct, h - 0.18, false, PALETTE.trim, 0.7);
  hy(C, P, -0.05, len + 0.05, -t - ct, -t, h - 0.18, false, PALETTE.trim, 0.7);
  su(C, P, -0.05, -t - ct, ct, h - 0.18, h, -1, PALETTE.trim, 0.85);
  su(C, P, len + 0.05, -t - ct, ct, h - 0.18, h, 1, PALETTE.trim, 0.85);
}

// ---------------------------------------------------------------------------------------------- an arched wall
// One arched wall panel in a frame Q(a, y, t) (a along it, y up, t out of its front: the front face at t = 0, the
// back at t = −thick): the piers either side of the opening and the spandrel over it on both faces, the soffit of
// the arch and the two jambs. The opening [o0, o1] springs at ys with a rise of h (h = half its width: round).
// `backTop` the back face's top (it may stop lower: under a ceiling). `k` segments.
function archPoints(o0, o1, ys, h, k) {
  const a = (o1 - o0) / 2;
  const cx = (o0 + o1) / 2;
  const rho = (a * a + h * h) / (2 * h);
  const cy = ys + h - rho;
  const th = Math.atan2(ys - cy, a);
  const pts = [];
  for (let j = 0; j <= k; j++) {
    const phi = th + ((Math.PI - 2 * th) * j) / k;
    pts.push([cx + rho * Math.cos(phi), cy + rho * Math.sin(phi)]); // from the right spring over to the left
  }
  pts[0] = [o1, ys];
  pts[k] = [o0, ys];
  return pts;
}
function archWall(s, Q, { a0, a1, o0, o1, ys, h, top, backTop = top, thick, k, hex, kFront = 1, kBack = 0.92, soffit = null }) {
  const arch = archPoints(o0, o1, ys, h, k);
  const qf = (u0, u1, y0, y1, t, hx, kk) => s.quad(Q(u0, y0, t), Q(u1, y0, t), Q(u1, y1, t), Q(u0, y1, t), hx, kk);
  const qb = (u0, u1, y0, y1, t, hx, kk) => s.quad(Q(u1, y0, t), Q(u0, y0, t), Q(u0, y1, t), Q(u1, y1, t), hx, kk);
  // front (t = 0)
  if (o0 - a0 > 1e-6) qf(a0, o0, 0, top, 0, hex, kFront);
  if (a1 - o1 > 1e-6) qf(o1, a1, 0, top, 0, hex, kFront);
  for (let j = 0; j < k; j++) {
    const [ra, ry] = arch[j];
    const [la, ly] = arch[j + 1];
    if (top - Math.max(ry, ly) > -1e-6) s.quad(Q(la, ly, 0), Q(ra, ry, 0), Q(ra, top, 0), Q(la, top, 0), hex, kFront);
  }
  // back (t = −thick)
  const tb = -thick;
  if (o0 - a0 > 1e-6) qb(a0, o0, 0, backTop, tb, hex, kBack);
  if (a1 - o1 > 1e-6) qb(o1, a1, 0, backTop, tb, hex, kBack);
  for (let j = 0; j < k; j++) {
    const [ra, ry] = arch[j];
    const [la, ly] = arch[j + 1];
    if (backTop - Math.max(ry, ly) > -1e-6) s.quad(Q(ra, ry, tb), Q(la, ly, tb), Q(la, backTop, tb), Q(ra, backTop, tb), hex, kBack);
  }
  // the soffit (facing into the opening: the `soffit` color where a segment looks mostly down) and the jambs
  for (let j = 0; j < k; j++) {
    const [ra, ry] = arch[j];
    const [la, ly] = arch[j + 1];
    const down = Math.abs(la - ra) / Math.hypot(la - ra, ly - ry);
    s.quad(Q(ra, ry, 0), Q(la, ly, 0), Q(la, ly, tb), Q(ra, ry, tb), soffit && down > 0.75 ? soffit : hex, 0.86);
  }
  s.quad(Q(o1, 0, tb), Q(o1, 0, 0), Q(o1, ys, 0), Q(o1, ys, tb), hex, 0.88);
  s.quad(Q(o0, 0, 0), Q(o0, 0, tb), Q(o0, ys, tb), Q(o0, ys, 0), hex, 0.88);
  return arch;
}

// ---------------------------------------------------------------------------------------------- the arcade
// writeArcade(out, x0, x1, z0, z1, face, bays, { ends, seed }): the Strip's covered walk over the rect (the walk
// itself), its arched front on the `face` side (the side that looks onto the carriageway), the houses' fronts at
// its back. Piers and round arches (spring 2.35 — a man walks under; a rider is kept out by the lintel colliders
// ASSEMBLE writes), the front's soffits, a flat ceiling at 3.9, a lead roof rising to the houses at 4.45 (the
// arcaded lots raise their first windows above it), a cornice; open ends with an arch each (ends: false leaves
// them open), and a lantern under every other pier (PANES, lit). About 40 triangles a bay.
export function writeArcade(out, x0, x1, z0, z1, face, bays, { ends = true, seed = 0, endAt = null } = {}) {
  const { P, W: Lr, D: Dr } = rectFrame({ x0, x1, z0, z1 }, face);
  const H = out.head;
  const n = Math.max(1, Math.round(bays) || 1);
  const b = Lr / n;
  const T = 0.55; // the front's thickness
  const p = Math.min(0.7, b * 0.25); // a pier
  const yc = 3.9; // the ceiling
  const yt0 = 3.95; // the cornice's foot
  const rng = makeRng(mixSeed(seed, 0xa4c));
  const stone = pick(rng, PALETTE.walls);
  const windows = [];
  for (let i = 0; i < n; i++) {
    const a0 = i * b;
    const a1 = (i + 1) * b;
    const o0 = a0 + (i === 0 ? p : p / 2);
    const o1 = a1 - (i === n - 1 ? p : p / 2);
    const half = (o1 - o0) / 2;
    const ys = Math.max(2.3, Math.min(2.5, yc - 0.15 - half));
    const h = Math.min(half, yc - 0.15 - ys);
    archWall(H, (a, y, t) => P(a, y, t), { a0, a1, o0, o1, ys, h, top: yt0, backTop: yc, thick: T, k: 4, hex: stone, kFront: 1 + (i % 2) * 0.015, soffit: PALETTE.soffit });
    // the ceiling and the roof, a bay at a time (the roof's slates vary)
    hy(H, P, a0, a1, -Dr, -T, yc, false, PALETTE.soffit, 1.25);
    H.quad(P(a0, 4.2, 0.12), P(a1, 4.2, 0.12), P(a1, 4.45, -Dr), P(a0, 4.45, -Dr), pick(rng, [PALETTE.lead, PALETTE.roofs[1], PALETTE.roofs[3]]), 1);
    // a lantern under every other pier, hung from the ceiling
    if (i % 2 === 1) {
      const lu = a0;
      const lw = -T - 0.55;
      fw(out.tail, P, lu - 0.02, lu + 0.02, 3.3, yc, lw, PALETTE.iron, 1);
      lantern(out, windows, P, lu, lw, 2.75, 0.17);
    }
  }
  // the cornice along the whole front: its face and underside
  fw(H, P, 0, Lr, yt0, 4.2, 0.12, PALETTE.trim, 0.97);
  hy(H, P, 0, Lr, 0, 0.12, yt0, false, PALETTE.soffit, 0.92);
  // the two ends of the front (its end piers' faces) and the roof's end profiles over the ceiling and cornice
  for (const [u, dir] of [[0, -1], [Lr, 1]]) {
    su(H, P, u, -T, 0, 0, yc, dir, stone, 0.92);
    facing(H, [P(u, yc, -Dr), P(u, yc, 0.12), P(u, 4.2, 0.12), P(u, 4.45, -Dr)], stone, 0.9, axisOf(P, dir));
  }
  // the ends: an arched wall across the walk at each end
  if (ends) {
    const wa = -Dr;
    const wz = -T;
    const span = wz - wa;
    // (CITY-assemble's mend, 2026-12-07: `endAt` sets the openings' middle, as w out of the front — under the
    // walk, negative — so that a crowd lane down the walk passes through them clear of both jambs; absent, the
    // middle of the walk as before, and the opening is kept 0.4 off each side)
    const mid = endAt === null ? (wa + wz) / 2 : Math.min(wz - 0.4 - 0.5, Math.max(wa + 0.4 + 0.5, endAt));
    const oh = Math.min(1.55, Math.min(mid - wa, wz - mid) - 0.4);
    const ys = Math.max(2.3, yc - 0.15 - oh);
    const h = Math.min(oh, yc - 0.15 - ys);
    // the left end at u = 0, facing −u: (a, y, t) → P(−t, y, a), a over [wa, wz]
    archWall(H, (a, y, t) => P(-t, y, a), { a0: wa, a1: wz, o0: mid - oh, o1: mid + oh, ys, h, top: yc, thick: 0.45, k: 4, hex: stone });
    // the right end at u = Lr, facing +u: (a, y, t) → P(Lr + t, y, −a), a over [−wz, −wa]
    archWall(H, (a, y, t) => P(Lr + t, y, -a), { a0: -wz, a1: -wa, o0: -mid - oh, o1: -mid + oh, ys, h, top: yc, thick: 0.45, k: 4, hex: stone });
  }
  return { windows };
}
function axisOf(P, sign) {
  const o = P(0, 0, 0);
  const q = P(sign, 0, 0);
  return [q[0] - o[0], 0, q[2] - o[2]];
}
// a small hanging lantern: four glass sides (PANES, lit 1), a cap and a base plate
function lantern(out, windows, P, u, w, y, r) {
  const y0 = y;
  const y1 = y + r * 2.6;
  const g = PALETTE.glassLamp;
  pane(windows, out, [P(u - r, y0, w + r), P(u + r, y0, w + r), P(u + r, y1, w + r), P(u - r, y1, w + r)], g, 1);
  pane(windows, out, [P(u + r, y0, w - r), P(u - r, y0, w - r), P(u - r, y1, w - r), P(u + r, y1, w - r)], g, 1);
  pane(windows, out, [P(u - r, y0, w - r), P(u - r, y0, w + r), P(u - r, y1, w + r), P(u - r, y1, w - r)], g, 1);
  pane(windows, out, [P(u + r, y0, w + r), P(u + r, y0, w - r), P(u + r, y1, w - r), P(u + r, y1, w + r)], g, 1);
  const T = out.tail;
  const c = r + 0.05;
  hy(T, P, u - c, u + c, w - c, w + c, y0, false, PALETTE.iron, 1);
  hy(T, P, u - c, u + c, w - c, w + c, y0, true, PALETTE.iron, 1.1);
  const apex = P(u, y1 + r * 1.2, w);
  T.tri(P(u - c, y1, w + c), P(u + c, y1, w + c), apex, PALETTE.iron, 1);
  T.tri(P(u + c, y1, w + c), P(u + c, y1, w - c), apex, PALETTE.iron, 0.9);
  T.tri(P(u + c, y1, w - c), P(u - c, y1, w - c), apex, PALETTE.iron, 0.8);
  T.tri(P(u - c, y1, w - c), P(u - c, y1, w + c), apex, PALETTE.iron, 0.9);
  hy(T, P, u - c, u + c, w - c, w + c, y1, false, PALETTE.iron, 0.7);
}

// ---------------------------------------------------------------------------------------------- the city wall
const CITY_MID = { x: (CITY.x0 + CITY.x1) / 2, z: (CITY.z0 + CITY.z1) / 2 };
// a wall run's frame: u along it, w OUT of the city, w = 0 on its middle line
function runFrame(run) {
  const alongX = run.x1 - run.x0 >= run.z1 - run.z0;
  if (alongX) {
    const zc = (run.z0 + run.z1) / 2;
    const out = run.out ?? (zc < CITY_MID.z ? 'n' : 's');
    return { P: out === 'n' ? frame('n', run.x1, zc) : frame('s', run.x0, zc), L: run.x1 - run.x0, T: run.z1 - run.z0 };
  }
  const xc = (run.x0 + run.x1) / 2;
  const out = run.out ?? (xc < CITY_MID.x ? 'w' : 'e');
  return { P: out === 'w' ? frame('w', xc, run.z0) : frame('e', xc, run.z1), L: run.z1 - run.z0, T: run.x1 - run.x0 };
}
// The wall's heights: the walk, the parapet's crenel line, the merlons' tops (= WALL.height)
const wallHeights = (WALL) => ({ walk: WALL.height - 1.45, crenel: WALL.height - 0.65, merlon: WALL.height });

// writeWallRun(out, run, WALL): one straight run of the wall (a rect from plan.js's WALL.runs; its long side its
// length; `run.out` may name the outside — else the side away from the city's middle). The outer face to the
// crenel line with a batter at its foot and a course under the walk, the inner face to the walk, the walk, the
// parapet's inner face and top, merlons every 3.0 on the outer edge, and the run's two end sections. In
// stretches of about 10 that differ a shade in tone.
export function writeWallRun(out, run, WALL) {
  const { P, L, T: thick } = runFrame(run);
  const { walk, crenel, merlon } = wallHeights(WALL);
  const t = thick / 2;
  const pt = 0.5; // the parapet's thickness
  const H = out.head;
  const TL = out.tail;
  const rng = makeRng(seedAt(run.x0 + run.x1, run.z0 + run.z1, 0x3a11));
  const n = Math.max(1, Math.round(L / 10));
  for (let i = 0; i < n; i++) {
    const u0 = (L * i) / n;
    const u1 = (L * (i + 1)) / n;
    const st = pick(rng, PALETTE.ramparts);
    const k = 0.97 + rng() * 0.05;
    H.quadC(P(u0, 0, t), P(u1, 0, t), P(u1, crenel, t), P(u0, crenel, t), PALETTE.rampartDark, PALETTE.rampartDark, st, st, k);
    bw(H, P, u0, u1, 0, walk, -t, st, k * 0.95);
    hy(H, P, u0, u1, -t, t - pt, walk, true, PALETTE.rampartDark, 1);
    bw(H, P, u0, u1, walk, crenel, t - pt, st, k * 0.88); // the parapet's inner face
    hy(H, P, u0, u1, t - pt, t, crenel, true, PALETTE.rampartTrim, 1);
    // the batter at the outer foot
    H.quad(P(u0, 0, t + 0.28), P(u1, 0, t + 0.28), P(u1, 1.1, t), P(u0, 1.1, t), PALETTE.rampartDark, 0.95);
    // a course under the walk, outside
    band(TL, P, u0, u1, walk - 0.25, walk - 0.05, t, 0.1, PALETTE.rampartTrim, true, false);
  }
  // merlons along the outer edge: front (flush with the outer face), back, two sides, top
  const step = 3.0;
  const m = Math.max(1, Math.floor((L - 0.6) / step));
  const pad = (L - m * step) / 2;
  for (let i = 0; i < m; i++) {
    const a = pad + i * step + 0.8;
    const b2 = a + 1.4;
    merlonBox(H, P, a, b2, t - pt, t, crenel, merlon, PALETTE.ramparts[i % 3]);
  }
  // the two ends: the section of the wall (walk and parapet)
  for (const [u, dir] of [[0, -1], [L, 1]]) {
    su(H, P, u, -t, t - pt, 0, walk, dir, PALETTE.rampartDark, 0.95);
    su(H, P, u, t - pt, t, 0, crenel, dir, PALETTE.rampartDark, 0.95);
  }
}
function merlonBox(s, P, u0, u1, w0, w1, y0, y1, hex) {
  fw(s, P, u0, u1, y0, y1, w1, hex, 1);
  bw(s, P, u0, u1, y0, y1, w0, hex, 0.88);
  su(s, P, u0, w0, w1, y0, y1, -1, hex, 0.93);
  su(s, P, u1, w0, w1, y0, y1, 1, hex, 0.93);
  hy(s, P, u0, u1, w0, w1, y1, true, PALETTE.rampartTrim, 1);
}

// writeTower(out, tower, WALL): a round tower of ten faces, r from plan.js's WALL.towers, its body 2.2 over the
// wall, a corbelled parapet with merlons on alternate faces, a flat roof inside it, two arrow slits; on about one
// tower in three a flag on a pole above it (bars or a chevron).
export function writeTower(out, tower, WALL) {
  const N = 10;
  const { mx, mz } = tower;
  const r = tower.r;
  const H = out.head;
  const TL = out.tail;
  const yb = WALL.height + 2.2; // the body's top
  const yc = yb + 0.75; // the crenel line
  const ym = yc + 0.7; // the merlons' tops
  const yr = yb + 0.15; // the roof inside the parapet
  const ro = r + 0.28; // the parapet's outer radius
  const ri = ro - 0.45; // its inner
  const rng = makeRng(seedAt(mx, mz, 0x70e));
  const st = pick(rng, PALETTE.ramparts);
  const at = (a, rad, y) => [mx + Math.cos(a) * rad, y, mz + Math.sin(a) * rad];
  const ang = (i) => (i / N) * Math.PI * 2;
  const up = [0, 1, 0];
  for (let i = 0; i < N; i++) {
    const a0 = ang(i);
    const a1 = ang(i + 1);
    const am = (a0 + a1) / 2;
    const outward = [Math.cos(am), 0, Math.sin(am)];
    const inward = [-Math.cos(am), 0, -Math.sin(am)];
    const k = 0.94 + 0.06 * Math.cos(am - 0.8);
    // the body
    facing(H, [at(a0, r, 0), at(a1, r, 0), at(a1, r, yb - 0.4), at(a0, r, yb - 0.4)], st, k, outward);
    // the corbelled band: a slope out to the parapet
    facing(H, [at(a0, r, yb - 0.4), at(a1, r, yb - 0.4), at(a1, ro, yb), at(a0, ro, yb)], PALETTE.rampartDark, k * 0.85, [outward[0], -0.6, outward[2]]);
    // the parapet's outer face, to the crenel line or (on a merlon) to the top
    const merl = i % 2 === 0;
    const y1 = merl ? ym : yc;
    facing(H, [at(a0, ro, yb), at(a1, ro, yb), at(a1, ro, y1), at(a0, ro, y1)], st, k, outward);
    facing(H, [at(a0, ri, yr), at(a1, ri, yr), at(a1, ri, y1), at(a0, ri, y1)], st, 0.82, inward);
    facing(H, [at(a0, ri, y1), at(a1, ri, y1), at(a1, ro, y1), at(a0, ro, y1)], PALETTE.rampartTrim, 1, up);
    if (merl) {
      // the merlon's two sides
      const tan0 = [-Math.sin(a0), 0, Math.cos(a0)];
      const tan1 = [-Math.sin(a1), 0, Math.cos(a1)];
      facing(TL, [at(a0, ri, yc), at(a0, ro, yc), at(a0, ro, ym), at(a0, ri, ym)], st, 0.9, [-tan0[0], 0, -tan0[2]]);
      facing(TL, [at(a1, ri, yc), at(a1, ro, yc), at(a1, ro, ym), at(a1, ri, ym)], st, 0.9, tan1);
    }
  }
  // the roof inside the parapet
  const roof = Array.from({ length: N }, (_, i) => at(ang(i), ri, yr));
  facing(H, roof, PALETTE.rampartDark, 0.95, up);
  // two arrow slits facing away from the city's middle
  const away = Math.atan2(mz - CITY_MID.z, mx - CITY_MID.x);
  for (const d of [-0.5, 0.5]) {
    const a = away + d;
    const t0 = [-Math.sin(a), 0, Math.cos(a)];
    const c = at(a, r + 0.02, 0);
    const pt = (s, y) => [c[0] + t0[0] * s, y, c[2] + t0[2] * s];
    facing(TL, [pt(-0.09, 4.2), pt(0.09, 4.2), pt(0.09, 5.5), pt(-0.09, 5.5)], 0x26282c, 1, [Math.cos(a), 0, Math.sin(a)]);
  }
  // a flag on a pole over about one tower in three
  const flies = rng() < 0.36;
  if (flies) {
    const ph = 3.2;
    const pr = 0.06;
    const ns = [[pr, 0], [0, pr], [-pr, 0], [0, -pr]];
    for (let i = 0; i < 4; i++) {
      const [x0, z0] = ns[i];
      const [x1, z1] = ns[(i + 1) % 4];
      facing(TL, [[mx + x0, yr, mz + z0], [mx + x1, yr, mz + z1], [mx + x1, ym + ph, mz + z1], [mx + x0, ym + ph, mz + z0]], PALETTE.iron, 1, [(x0 + x1), 0, (z0 + z1)]);
    }
    const a = away + Math.PI / 2;
    const device = rng() < 0.5 ? 'bars' : 'chevron';
    flag(out, [mx, ym + ph - 0.05, mz], a, 2.2, 1.3, device, pick(rng, PALETTE.fields), pick(rng, PALETTE.charges));
  }
  return { flag: flies };
}
// a flag flying from a pole top: a cloth (both faces) with its device (both faces); dir = the way it flies
function flag(out, [x, y, z], dir, len, h, device, field, charge) {
  const ux = Math.cos(dir);
  const uz = Math.sin(dir);
  const n = [-uz, 0, ux]; // its one side
  for (const side of [1, -1]) {
    // the two faces of the cloth lie back to back; px from −0.5 (the pole) to 0.5 (the fly), py −0.5…0.5
    const Q = (px, py, lift = 0) => [x + ux * (px + 0.5) * len + n[0] * lift * side, y - (0.5 - py) * h, z + uz * (px + 0.5) * len + n[2] * lift * side];
    const hint = [n[0] * side, 0, n[2] * side];
    facing(out.tail, [Q(-0.5, -0.5), Q(0.5, -0.4), Q(0.5, 0.5), Q(-0.5, 0.5)], field, 1, hint);
    deviceOn(out.tail, device, Q, charge, hint);
  }
}
// a banner's device: a chevron, bars, or a beast — drawn in a unit square (px, py −0.5…0.5), lifted off the cloth
function deviceOn(s, device, Q, hex, hint) {
  const L = (px, py) => Q(px, py, 0.006);
  if (device === 'bars') {
    for (const y of [0.18, -0.12]) facing(s, [L(-0.5, y - 0.07), L(0.5, y - 0.07), L(0.5, y + 0.07), L(-0.5, y + 0.07)], hex, 1, hint);
  } else if (device === 'chevron') {
    facing(s, [L(-0.5, -0.25), L(-0.5, -0.05), L(0, 0.3), L(0, 0.1)], hex, 1, hint);
    facing(s, [L(0, 0.1), L(0, 0.3), L(0.5, -0.05), L(0.5, -0.25)], hex, 1, hint);
  } else {
    // a beast rampant, in five pieces: body, head, a raised fore leg, a hind leg, a tail
    const pieces = [
      [[-0.12, -0.2], [0.12, -0.2], [0.18, 0.15], [-0.02, 0.22]],
      [[0.02, 0.2], [0.2, 0.14], [0.26, 0.32], [0.1, 0.38]],
      [[0.12, 0.08], [0.32, 0.18], [0.3, 0.24], [0.1, 0.16]],
      [[-0.1, -0.2], [0.0, -0.2], [0.08, -0.42], [-0.02, -0.42]],
      [[-0.12, -0.08], [-0.08, 0.0], [-0.3, 0.2], [-0.34, 0.14]],
    ];
    for (const pts of pieces) facing(s, pts.map(([x, y]) => L(x, y)), hex, 1, hint);
  }
}

// writeBanner(out, { mx, mz, y, face, w = 1.3, h = 2.6, device, field, charge, both = false, seed }): a banner hung
// flat on a wall face whose front looks `face`; (mx, mz) a point ON that face, y the top of the banner. A rod
// across its head, a cloth ending in a point, its device (a chevron, bars or a beast — never a cross or a
// saltire). `both`: a free-hanging banner (drawn on both faces). Colors from PALETTE.fields / charges by `seed`.
export function writeBanner(out, { mx, mz, y, face = 's', w = 1.3, h = 2.6, device, field, charge, both = false, seed = 0 } = {}) {
  const rng = makeRng(mixSeed(seed, 0xba1));
  const dev = device ?? pick(rng, ['chevron', 'bars', 'beast']);
  const fld = field ?? pick(rng, PALETTE.fields);
  const chg = charge ?? pick(rng, PALETTE.charges);
  const a = AXES[face];
  if (!a) throw new Error(`faces: unknown face '${face}'`);
  const sides = both ? [1, -1] : [1];
  for (const side of sides) {
    const lift0 = both ? 0.005 * side : 0.06;
    const Q = (px, py, lift = 0) => {
      const u = px * w * side;
      const out_ = lift0 + lift * side;
      return [mx + a.ux * u + a.wx * out_, y - (0.5 - py) * h * 0.82 - h * 0.09, mz + a.uz * u + a.wz * out_];
    };
    const hint = [a.wx * side, 0, a.wz * side];
    facing(out.tail, [Q(-0.5, -0.5), Q(0.5, -0.5), Q(0.5, 0.5), Q(-0.5, 0.5)], fld, 1, hint);
    // the point below
    facing(out.tail, [Q(-0.5, -0.5), Q(0, -0.72), Q(0.5, -0.5)], fld, 0.95, hint);
    deviceOn(out.tail, dev, Q, chg, hint);
  }
  // the rod across its head
  const P = frame(face, mx, mz);
  const r0 = -w / 2 - 0.12;
  const r1 = w / 2 + 0.12;
  fw(out.tail, P, r0, r1, y - 0.06, y + 0.04, both ? 0.04 : 0.1, PALETTE.iron, 1);
  hy(out.tail, P, r0, r1, both ? -0.04 : 0, both ? 0.04 : 0.1, y + 0.04, true, PALETTE.iron, 1);
  return { device: dev };
}

// writeGate(out, gate, WALL): a gate is an OPEN arch through the wall (city-shapes.md): a gatehouse on the wall's
// line — its stone within WALL.thick / 2 + 0.3 across the line and gate.width / 2 + 4 along it — with a round
// arch whose springs stand at 4.8 (the passage is gate.width clear from the ground to over 4.6, nothing in it),
// its soffit and jambs, a ring of voussoirs about the arch on both faces, a string course with corbels, merlons
// on both faces, a batter at its foot, arrow slits, and two banners on each face. NO leaves (gate.js's), NO
// paving in the passage (writePaving's, on the gate's own rect).
export function writeGate(out, gate, WALL) {
  const face = gate.face ?? 's';
  const gx = gate.mx ?? gate.x;
  const gz = gate.mz ?? gate.z;
  const P = frame(face, gx, gz); // u along the wall, w out of the city, (0, 0) the gate's middle
  const half = gate.width / 2;
  const A = half + 3.0; // the gatehouse's half-length along the wall (the limit is half + 4)
  const ft = WALL.thick / 2 + 0.18; // its faces, across the line
  const lim = WALL.thick / 2 + 0.3;
  const H = out.head;
  const TL = out.tail;
  const ys = 4.8;
  const top = WALL.height + 3.0; // the parapet's crenel line over the gate
  const ym = top + 0.7;
  const rng = makeRng(seedAt(gx, gz, 0x6a7e));
  const stone = pick(rng, PALETTE.ramparts);
  const thick = ft * 2;
  // the arched block: front = outside (w = +ft), back = inside (w = −ft)
  const arch = archWall(H, (a, y, t) => P(a, y, ft + t), { a0: -A, a1: A, o0: -half, o1: half, ys, h: half, top, thick, k: 10, hex: stone, kBack: 0.95, soffit: PALETTE.soffit });
  // its two ends and its top
  su(H, P, -A, -ft, ft, 0, top, -1, stone, 0.9);
  su(H, P, A, -ft, ft, 0, top, 1, stone, 0.9);
  hy(H, P, -A, A, -ft, ft, top - 0.5, true, PALETTE.rampartDark, 1);
  // the parapets: an inner face and a top each side, merlons along both edges
  for (const side of [1, -1]) {
    const w0 = side > 0 ? ft - 0.45 : -ft;
    const w1 = side > 0 ? ft : -ft + 0.45;
    if (side > 0) bw(H, P, -A, A, top - 0.5, top, w0, stone, 0.85);
    else fw(H, P, -A, A, top - 0.5, top, w1, stone, 0.85);
    hy(H, P, -A, A, w0, w1, top, true, PALETTE.rampartTrim, 1);
    const m = Math.floor((2 * A - 0.4) / 1.6);
    const pad = (2 * A - m * 1.6) / 2;
    for (let i = 0; i < m; i++) {
      const a = -A + pad + i * 1.6 + 0.35;
      merlonBox(H, P, a, a + 0.9, w0, w1, top, ym, stone);
    }
  }
  // a ring of voussoirs about the arch, both faces (alternate tones), and a keystone
  for (const side of [1, -1]) {
    const w = side * (ft + 0.06);
    const k = arch.length - 1;
    for (let j = 0; j < k; j++) {
      const [ra, ry] = arch[j];
      const [la, ly] = arch[j + 1];
      const ext = (pa, py) => {
        const dx = pa;
        const dy = py - ys;
        const l = Math.hypot(dx, dy) || 1;
        return [pa + (dx / l) * 0.55, py + (dy / l) * 0.55];
      };
      const [rA, rY] = ext(ra, ry);
      const [lA, lY] = ext(la, ly);
      const hint = [0, 0, 0];
      const p0 = P(0, 0, 0);
      const p1 = P(0, 0, side);
      hint[0] = p1[0] - p0[0];
      hint[2] = p1[2] - p0[2];
      facing(TL, [P(la, ly, w), P(ra, ry, w), P(rA, rY, w), P(lA, lY, w)], j % 2 ? PALETTE.rampartTrim : stone, j === k / 2 || j === k / 2 - 1 ? 1.08 : 1, hint);
    }
    // the keystone, a little prouder
    const kw = side * (ft + 0.1);
    const kp = (a, y) => P(a, y, kw);
    const hintK = (() => {
      const p0 = P(0, 0, 0);
      const p1 = P(0, 0, side);
      return [p1[0] - p0[0], 0, p1[2] - p0[2]];
    })();
    facing(TL, [kp(-0.32, ys + half - 0.05), kp(0.32, ys + half - 0.05), kp(0.4, ys + half + 0.65), kp(-0.4, ys + half + 0.65)], PALETTE.rampartTrim, 1.06, hintK);
  }
  // the string course over the arch and corbels under it (outside), a batter at the foot (both faces)
  const sc = ys + half + 0.95;
  band(TL, P, -A, A, sc, sc + 0.3, ft, Math.min(0.1, lim - ft), PALETTE.rampartTrim, true);
  for (const a of [-A + 0.6, -A + 1.6, A - 1.6, A - 0.6]) stud(TL, P, a - 0.18, a + 0.18, sc - 0.45, sc, ft, Math.min(0.1, lim - ft), PALETTE.rampartDark, true);
  for (const side of [1, -1]) {
    const w = side * ft;
    const wo = side * Math.min(lim, ft + 0.1);
    for (const [u0, u1] of [[-A, -half], [half, A]]) {
      const hint = (() => {
        const p0 = P(0, 0, 0);
        const p1 = P(0, 0, side);
        return [p1[0] - p0[0], 0.5, p1[2] - p0[2]];
      })();
      facing(TL, [P(u0, 0, wo), P(u1, 0, wo), P(u1, 0.9, w), P(u0, 0.9, w)], PALETTE.rampartDark, 0.95, hint);
    }
  }
  // arrow slits on the outer face, either side of the arch
  for (const a of [-A + 1.1, A - 1.1]) fw(TL, P, a - 0.08, a + 0.08, 5.6, 6.9, ft + 0.02, 0x26282c, 1);
  // two banners each face, hung from under the string course
  const dev = rng() < 0.34 ? 'beast' : rng() < 0.5 ? 'chevron' : 'bars';
  const fld = pick(rng, PALETTE.fields);
  const chg = pick(rng, PALETTE.charges);
  for (const side of [1, -1]) {
    for (const a of [-(half + 1.35), half + 1.35]) {
      const p = P(a, 0, side * ft);
      const bf = side > 0 ? face : { s: 'n', n: 's', e: 'w', w: 'e' }[face];
      writeBanner(out, { mx: p[0], mz: p[2], y: sc - 0.15, face: bf, w: 1.15, h: 2.6, device: dev, field: fld, charge: chg });
    }
  }
}

// ---------------------------------------------------------------------------------------------- paving
// writePaving(soup, rect, kind, seed): the ground's stone, 0.03 proud of y 0, two triangles a cell (cells about 3).
//   'street'  setts along its length; when 10 or more across, a flagged walk of 1.6 down each side and a curb
//             between (a strip a little raised, its top and its two faces)
//   'strip'   the Strip: its middle `carriageway` (the rect's width less 10) in setts with a gutter of darker
//             stone down the middle, a walk of 5 each side in flags (the arcades stand on them), curbs between
//   'square'  a checker of close greys with a border of darker stone
//   'walk'    flags only (an arcade's walk, a pavement)
//   'yard'    rough warmer flags
// Rows of setts and flags are staggered (running bond). Nothing here is a collider; the city is flat at y 0.
export function writePaving(soup, rect, kind, seed = 0) {
  const { x0, x1, z0, z1 } = rect;
  const rng = makeRng(mixSeed(seed, 0x9a7));
  const y = 0.03;
  const alongX = x1 - x0 >= z1 - z0;
  const width = alongX ? z1 - z0 : x1 - x0;
  // a strip of the rect across its width [c0, c1] (measured from the rect's x0 / z0 side), laid in cells
  const lay = (c0, c1, cellA, cellC, tones, stagger, kSpread = 0.05) => {
    const len = alongX ? x1 - x0 : z1 - z0;
    const rows = Math.max(1, Math.round((c1 - c0) / cellC));
    for (let r = 0; r < rows; r++) {
      const ca = c0 + ((c1 - c0) * r) / rows;
      const cb = c0 + ((c1 - c0) * (r + 1)) / rows;
      const n = Math.max(1, Math.round(len / cellA));
      const cell = len / n;
      const shift = stagger && r % 2 ? cell / 2 : 0;
      let a = 0;
      let first = true;
      while (a < len - 1e-6) {
        const b = Math.min(len, first && shift ? shift : a + cell);
        first = false;
        cellQuad(a, b, ca, cb, pick(rng, tones), 1 - kSpread + rng() * kSpread * 2);
        a = b;
      }
    }
  };
  const cellQuad = (a0, a1, c0, c1, hex, k) => {
    if (alongX) quadUp(soup, x0 + a0, x0 + a1, z0 + c0, z0 + c1, y, hex, k);
    else quadUp(soup, x0 + c0, x0 + c1, z0 + a0, z0 + a1, y, hex, k);
  };
  const curb = (c) => {
    // a curb on the line c across the width: a raised strip 0.25 wide, its top and two faces
    const yc = 0.09;
    const c0 = c - 0.125;
    const c1 = c + 0.125;
    const len = alongX ? x1 - x0 : z1 - z0;
    if (alongX) {
      quadUp(soup, x0, x0 + len, z0 + c0, z0 + c1, yc, PALETTE.curb, 1);
      soup.quad([x0, y, z0 + c1], [x0 + len, y, z0 + c1], [x0 + len, yc, z0 + c1], [x0, yc, z0 + c1], PALETTE.curb, 0.85);
      soup.quad([x0 + len, y, z0 + c0], [x0, y, z0 + c0], [x0, yc, z0 + c0], [x0 + len, yc, z0 + c0], PALETTE.curb, 0.85);
    } else {
      quadUp(soup, x0 + c0, x0 + c1, z0, z0 + len, yc, PALETTE.curb, 1);
      soup.quad([x0 + c1, y, z0 + len], [x0 + c1, y, z0], [x0 + c1, yc, z0], [x0 + c1, yc, z0 + len], PALETTE.curb, 0.85);
      soup.quad([x0 + c0, y, z0], [x0 + c0, y, z0 + len], [x0 + c0, yc, z0 + len], [x0 + c0, yc, z0], PALETTE.curb, 0.85);
    }
  };
  if (kind === 'strip') {
    const walk = width >= 16 ? 5 : Math.max(1.6, (width - 6) / 2);
    const cw = width - walk * 2;
    lay(0, walk - 0.125, 3.0, 2.5, PALETTE.pavings, true);
    lay(walk + 0.125, walk + cw / 2 - 0.3, 3.0, 3.0, PALETTE.setts, true, 0.06);
    lay(walk + cw / 2 - 0.3, walk + cw / 2 + 0.3, 3.0, 0.6, [PALETTE.pavingDark], false, 0.04);
    lay(walk + cw / 2 + 0.3, walk + cw - 0.125, 3.0, 3.0, PALETTE.setts, true, 0.06);
    lay(walk + cw + 0.125, width, 3.0, 2.5, PALETTE.pavings, true);
    curb(walk);
    curb(walk + cw);
  } else if (kind === 'street') {
    if (width >= 10) {
      const walk = 1.6;
      lay(0, walk - 0.125, 3.0, 1.6, PALETTE.pavings, true);
      lay(walk + 0.125, width - walk - 0.125, 3.0, 3.0, PALETTE.setts, true, 0.06);
      lay(width - walk + 0.125, width, 3.0, 1.6, PALETTE.pavings, true);
      curb(walk);
      curb(width - walk);
    } else {
      lay(0, width, 3.0, 3.0, PALETTE.setts, true, 0.06);
    }
  } else if (kind === 'square') {
    // a border of darker stone, and a checker inside it
    const bw2 = Math.min(1.2, Math.min(x1 - x0, z1 - z0) / 6);
    quadUp(soup, x0, x1, z0, z0 + bw2, y, PALETTE.border, 1);
    quadUp(soup, x0, x1, z1 - bw2, z1, y, PALETTE.border, 1);
    quadUp(soup, x0, x0 + bw2, z0 + bw2, z1 - bw2, y, PALETTE.border, 1);
    quadUp(soup, x1 - bw2, x1, z0 + bw2, z1 - bw2, y, PALETTE.border, 1);
    const ix0 = x0 + bw2;
    const ix1 = x1 - bw2;
    const iz0 = z0 + bw2;
    const iz1 = z1 - bw2;
    const nx = Math.max(1, Math.round((ix1 - ix0) / 3));
    const nz = Math.max(1, Math.round((iz1 - iz0) / 3));
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const tone = (i + j) % 2 ? PALETTE.square[0] : rng() < 0.5 ? PALETTE.square[1] : PALETTE.square[2];
        quadUp(soup, ix0 + ((ix1 - ix0) * i) / nx, ix0 + ((ix1 - ix0) * (i + 1)) / nx, iz0 + ((iz1 - iz0) * j) / nz, iz0 + ((iz1 - iz0) * (j + 1)) / nz, y, tone, 0.97 + rng() * 0.06);
      }
    }
  } else if (kind === 'walk') {
    lay(0, width, 3.0, 2.5, PALETTE.pavings, true);
  } else if (kind === 'yard') {
    lay(0, width, 3.0, 3.0, PALETTE.yard, true, 0.07);
  } else {
    throw new Error(`faces: unknown paving '${kind}' (street, square, strip, walk, yard)`);
  }
}
// a cell of ground, facing up
function quadUp(s, x0, x1, z0, z1, y, hex, k) {
  s.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], hex, k);
}

// ---------------------------------------------------------------------------------------------- lamps and boards
// writeLamp(out, mx, mz): a street lamp of faces: a stone foot, an iron post, a lantern of four glass sides
// (PANES, lit 1: the night lights it), its cap. About 40 triangles. Returns { windows } (the lantern's glass).
export function writeLamp(out, mx, mz) {
  const P = frame('s', mx, mz);
  const windows = [];
  const T = out.tail;
  prism(T, P, -0.2, 0.2, -0.2, 0.2, 0, 0.45, PALETTE.plinth, true);
  prism(T, P, -0.06, 0.06, -0.06, 0.06, 0.45, 3.1, PALETTE.iron, false);
  lantern(out, windows, P, 0, 0, 3.1, 0.18);
  return { windows };
}

// writeSignBoard(out, mx, mz, face, pictogram?): a board that is READ (the words are ASSEMBLE's): two posts, a
// board of both faces under a little roof, and the pictogram, if given, on a plaque above it (both faces).
// Returns { board: { mx, my, mz, w, h, facingMap } } — the centre of the board's front face (MAP), its size and
// the way it looks (facingMap: forward = (sin f, cos f)): lay the words on it 0.01 out.
export function writeSignBoard(out, mx, mz, face, pictogram) {
  const P = frame(face, mx, mz);
  const T = out.tail;
  const w = 1.8;
  const h = 0.95;
  const y0 = 1.25;
  const y1 = y0 + h;
  const bt = 0.08; // the board's thickness
  for (const a of [-w / 2 - 0.05, w / 2 + 0.05]) prism(T, P, a - 0.06, a + 0.06, -0.06, 0.06, 0, y1 + 0.22, PALETTE.timberDark, true);
  // the board: front, back, top, two ends
  fw(T, P, -w / 2, w / 2, y0, y1, bt / 2, 0xe4dcc6, 1);
  bw(T, P, -w / 2, w / 2, y0, y1, -bt / 2, PALETTE.timber, 1);
  hy(T, P, -w / 2, w / 2, -bt / 2, bt / 2, y1, true, PALETTE.timber, 1);
  hy(T, P, -w / 2, w / 2, -bt / 2, bt / 2, y0, false, PALETTE.timber, 0.75);
  su(T, P, -w / 2, -bt / 2, bt / 2, y0, y1, -1, PALETTE.timber, 0.9);
  su(T, P, w / 2, -bt / 2, bt / 2, y0, y1, 1, PALETTE.timber, 0.9);
  // a frame round its front
  fw(T, P, -w / 2, w / 2, y1 - 0.06, y1, bt / 2 + 0.015, PALETTE.timber, 1);
  fw(T, P, -w / 2, w / 2, y0, y0 + 0.06, bt / 2 + 0.015, PALETTE.timber, 1);
  // its little roof
  const ry = y1 + 0.3;
  const ro = 0.26;
  T.quad(P(-w / 2 - 0.15, y1 + 0.04, ro), P(w / 2 + 0.15, y1 + 0.04, ro), P(w / 2 + 0.15, ry, 0), P(-w / 2 - 0.15, ry, 0), PALETTE.roof, 1);
  T.quad(P(w / 2 + 0.15, y1 + 0.04, -ro), P(-w / 2 - 0.15, y1 + 0.04, -ro), P(-w / 2 - 0.15, ry, 0), P(w / 2 + 0.15, ry, 0), PALETTE.roof, 0.9);
  T.quad(P(-w / 2 - 0.15, y1 + 0.04, -ro), P(w / 2 + 0.15, y1 + 0.04, -ro), P(w / 2 + 0.15, y1 + 0.04, ro), P(-w / 2 - 0.15, y1 + 0.04, ro), PALETTE.timberDark, 0.7);
  if (pictogram && PICTOS[pictogram]) {
    const py = ry + 0.32;
    // a plaque of six sides, both faces, and the pictogram on each
    const hex = ring(0, 0, 0.3, 6, Math.PI / 6);
    T.poly(hex.map(([a, b]) => P(a, py + b, 0.035)), 0xe4dcc6, 1);
    T.poly(hex.map(([a, b]) => P(-a, py + b, -0.035)), 0xe4dcc6, 0.95);
    drawPicto(T, pictogram, (px, ppy, lift) => P(px, py + ppy, 0.035 + lift), 0.46);
    drawPicto(T, pictogram, (px, ppy, lift) => P(-px, py + ppy, -0.035 - lift), 0.46);
    prism(T, P, -0.03, 0.03, -0.03, 0.03, ry - 0.05, py - 0.28, PALETTE.iron, false);
  }
  // the board's face between the frame's two strips, for the words
  const [fx, fy, fz] = P(0, (y0 + y1) / 2, bt / 2);
  return { board: { mx: fx, my: fy, mz: fz, w, h: h - 0.12, facingMap: FACING[face] } };
}
