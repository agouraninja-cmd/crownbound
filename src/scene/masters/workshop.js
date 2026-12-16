// Master Gervase's place (THE FOUR MASTERS): a small glade in the wood south-east
// of the village, his trestle table under a canvas awning, and on the glade's -z
// edge an outcrop of mossy boulders with a door-stone set upright in its face.
// Knocked on by a man he has shown it to, the stone grinds down into the ground,
// and behind it a stair goes down through the rock and on under the thicket to
// his WORKSHOP: a room 14 x 18 and 3.2 high under the ground, with the great
// bench his squires build at, a forge, the frame of a trebuchet and a spring
// engine, racks of quarrels and tools, drawings pinned up, lamps, and a practice
// gallery of shields on posts.
//
// LAYOUT.masters.gervase is the site plan (layout.js: where everything is, the
// stair's ramp, the room's floor, the ring); interiors.md Recipe (c) and doors.md
// §8.3 are the recipes; DESIGN §6 is the contract.
//
//   buildWorkshop({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx, seed })
//     → the PLACE: { id: 'workshop', group, post, bench, targets, ceremony, spots, rooms, within, inside,
//                    update, stone: { spot, face, knockAt, master, state(), open(), close(man?), shownOnly },
//                    parts (what it is made of, for the benches) }
//   sound  the game's sfx (grind, art('thud')); fx the arts' effects (dust). Either may be left out.
//   seed   7 unless given: the seed scripts/bench/workshop.node.mjs and the picture bench build it with (the
//          rock, the thicket and the guard boxes drawn from them are what was proved only for that seed).
//
// How it is made, and why:
// - The WALKED land is carved out under the room and the stair (terrain.js CARVES), so the room's floor is
//   the land there; the stair is a ramp in `insides` from the room's floor up to the land at the stone's
//   back, with sixteen steps DRAWN over it (each tread's top is the ramp's height at its upper edge — the
//   campus's way — so his feet go into a tread by at most one rise, and never through one).
// - The DRAWN land stays whole over the room: seen from below it is not drawn at all, so the room has a
//   ceiling of its own, and its ceiling and walls CAST (the drawn land casts nothing): the sun never
//   reaches the room's floor through the turf. Over the stair's open part, between its walls (terrain.js
//   MOUTH, from `cover` to the stone's back), the land is not drawn at all: the passage's walls, the face
//   where its roof steps up at `cover`, and its roof close that hole, from under the treads to over the turf.
// - The stair is a passage, roofed all the way: through the outcrop's rock to `cover`, and on under the
//   land to the room. From the glade, the outcrop is a rock with a stone in its face and nothing more,
//   from wherever the eye stands.
// - Everything seen from within (the passage, the room and all in it) is drawn in the cave material, a
//   dim fill that is the same at noon and midnight; the light is the ONE shared room light, which each
//   room here places (`light`), and the forge and the lamps glow (unlit, with halos).
// - One level everywhere (no man ever stands over another), so every collider is plain — but the stair's
//   RISERS, felt only by feet more than a step under the treads (a rush up the stair would otherwise leave
//   the ramp out of his reach and set him on the room's floor under it: see where they are made).
// - What is seen only from close by is hidden from afar: the glade's things beyond ~45, the rock, the
//   stone and the thicket beyond ~170, and everything below unless he is below, or the stone stands open
//   within ~30 of him (with the stone shut nothing below can be seen from anywhere, so it is not drawn).
import * as THREE from 'three';
import { LAYOUT } from '../layout.js';
import { makeRng, hull, paint, soup, tintFaces, roughen, makeBatch } from '../meshUtils.js';
import { createSwing, rectSweep } from '../swing.js';
import { caveMaterial } from '../interior.js';
import { softDotTexture } from '../sprites.js';

const W = LAYOUT.masters.gervase;
const ST = W.stone; // the door-stone: its face's middle at its foot, the sill (the land there)
const S = W.stair; // the ramp's rect, y0 at the room's wall up to y1 at the stone's back
const R = W.room; // the room's inside, its floor at R.y
const O = W.outcrop;
const TAU = Math.PI * 2;

// ---------- the numbers everything below is built from ----------
const FLOOR = R.y; // the room's floor: the carved land
const ROOF = R.top; // the top of the room's ceiling slab: the layout's own limit, 0.2 under the lowest drawn land over it
const CEIL = ROOF - 0.3; // the ceiling under it: the room is CEIL - FLOOR high (3.24)
const SILL = ST.sill;
const DOOR = { minX: ST.x - ST.width / 2, maxX: ST.x + ST.width / 2, minZ: ST.z - ST.thick, maxZ: ST.z }; // the stone's footprint: the doorway
const STEPS = 16;
const RUN = (S.maxZ - S.minZ) / STEPS;
const RISE = (S.y1 - S.y0) / STEPS;
const rampAt = (z) => S.y0 + ((Math.min(S.maxZ, Math.max(S.minZ, z)) - S.minZ) / (S.maxZ - S.minZ)) * (S.y1 - S.y0);
// The passage's roof, in three lengths going up: under the land to `cover` (the room's height), then in
// the outcrop's rock, a storey higher, and higher again under the outcrop's crown to the face. Each is
// one of the camera's rooms (a room's ceiling is one number).
const PASSAGE = [
  { id: 'workshop-stair', minZ: R.maxZ, maxZ: S.cover, ceil: CEIL },
  { id: 'workshop-stair-mid', minZ: S.cover, maxZ: 28.6, ceil: 0.0 },
  { id: 'workshop-stair-top', minZ: 28.6, maxZ: S.maxZ, ceil: 1.6 },
];
const SLAB = 0.3; // every roof's thickness
const LINTEL = SILL + ST.height; // the doorway's head: the stone's top, shut
const SINK = ST.height + 0.2; // how far the stone goes down: its top (0.05 over the doorway's head) 0.15 under the turf
const WALL_X0 = S.minX - S.wall; // the passage's walls, outside its rect
const WALL_X1 = S.maxX + S.wall;
const POST = { x: -104.6, z: 34.6, facing: 0 }; // his post at the trestle table (y: the land, below)
const BENCH = { x: -108.8, z: 16.55, facing: 0 }; // where a man stands at the great bench, facing it
const STAIR_LAMP = { x: S.maxX - 0.06, y: -1.15, z: 27.7 }; // a lamp in a niche of the passage's east wall
const ROOM_LAMP = { x: -110.4, y: -2.3, z: 17.4 }; // where the room light stands in the workshop

// ---------- colours ----------
const ROCK = 0x8a857a;
const ROCK_DARK = 0x6c675f;
const MOSS = 0x5f7b3b;
const MOSS_DARK = 0x4b6331;
const LICHEN = 0xa3a57e;
const DRESSED = 0x8c806d; // the room's dressed stone
const FLAG = 0x7a7262;
const EARTH = 0x4d4031;
const TIMBER = 0x6b5034;
const TIMBER_DARK = 0x4d3923;
const TIMBER_PALE = 0x8e6f49;
const IRON = 0x3b3938;
const IRON_LIGHT = 0x5c5956;
const CANVAS = 0xcdbf9a;
const PARCHMENT = 0xe2d5ae;
const INK = 0x3b2f22;
const LEATHER = 0x6a4429;
const STRAW = 0xc4ad66;
const HOLLY = 0x2d4c29;
const HOLLY_LIGHT = 0x3e6533;
const BERRY = 0xa8242a;
const BRAMBLE = 0x3a5430;
const CANE = 0x5b3a2f;
const BLACKBERRY = 0x2a1b2d;
const BARK = 0x5a4936;
const COALS = 0xff7a30;
const FLAME = 0xffc068;

// the materials: what is seen in daylight (as meshUtils' bake() makes it), what is seen from within, what glows
const OUT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

// ---------- small makers: everything goes into a batch as a coloured soup ----------

const col = new THREE.Color();
// a box by its extents, one colour with a faint tone on each face (or a tint of its own)
function block(batch, x0, x1, y0, y1, z0, z1, color, { rough = 0, seed = 0, tint = null, segs = 1 } = {}) {
  const geo = soup(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0, segs, segs, segs));
  if (rough) roughen(geo, rough, seed);
  tintFaces(geo, tint ?? ((x, y, z, ny, c) => c.setHex(color).multiplyScalar(0.94 + ny * 0.06)));
  batch.add(geo, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2 });
}
// a piece of any shape, placed and turned
function piece(batch, geo, color, at = {}) {
  const g = soup(geo);
  if (typeof color === 'function') tintFaces(g, color);
  else paint(g, color);
  batch.add(g, at);
}
// a stick from one point to another (a leg, a pole, a rope, a quarrel), `w` thick, square; `open` leaves its
// ends off (a cane too thin for anyone to see into: two triangles a side and none for the ends)
function stick(batch, a, b, w, color, sides = 4, open = false) {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  const geo = soup(new THREE.CylinderGeometry(w / 2, w / 2, len, sides, 1, open));
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  geo.applyQuaternion(q);
  paint(geo, color);
  batch.add(geo, { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2 });
}
// a round of rock: a hull about a handful of points on a rough egg, mossy on its top faces.
// `keep(p)` may move a point (to keep the rock out of the passage, or behind the outcrop's face).
function rock(batch, rng, x, y, z, rx, ry, rz, { moss = 0.55, keep = null, color = ROCK } = {}) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const u = rng() * 2 - 1;
    const a = rng() * TAU;
    const s = Math.sqrt(1 - u * u);
    const k = 0.82 + rng() * 0.22;
    const p = [x + Math.cos(a) * s * rx * k, y + u * ry * k, z + Math.sin(a) * s * rz * k];
    pts.push(keep ? keep(p) : p);
  }
  const geo = soup(hull(pts));
  const shade = 0.86 + rng() * 0.16;
  tintFaces(geo, (cx, cy, cz, ny, c) => {
    if (ny > moss) c.setHex(ny > 0.85 ? MOSS : MOSS_DARK);
    else if (ny > moss - 0.25 && ((cx * 7.1 + cz * 3.3) % 1 + 1) % 1 < 0.3) c.setHex(LICHEN);
    else c.setHex(color).multiplyScalar(shade * (0.8 + Math.max(0, ny) * 0.25));
  });
  batch.add(geo);
}

// how high a mesh is drawn over any stretch of the map: its triangles felt over at points ~0.15 apart, kept;
// asked (minX, maxX, minZ, maxZ) → the highest of them over that stretch (-Infinity where there are none)
function drawnTops(mesh) {
  const pos = mesh.geometry.attributes.position;
  const index = mesh.geometry.index;
  const n = index ? index.count : pos.count;
  const pts = [];
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i + 2 < n; i += 3) {
    for (let c = 0; c < 3; c++) v[c].fromBufferAttribute(pos, index ? index.getX(i + c) : i + c).applyMatrix4(mesh.matrixWorld);
    const k = Math.max(1, Math.min(40, Math.ceil(Math.max(v[0].distanceTo(v[1]), v[0].distanceTo(v[2]), v[1].distanceTo(v[2])) / 0.15)));
    for (let a = 0; a <= k; a++)
      for (let b = 0; a + b <= k; b++) {
        const u = a / k;
        const w = b / k;
        pts.push(v[0].x + (v[1].x - v[0].x) * u + (v[2].x - v[0].x) * w, v[0].y + (v[1].y - v[0].y) * u + (v[2].y - v[0].y) * w, v[0].z + (v[1].z - v[0].z) * u + (v[2].z - v[0].z) * w);
      }
  }
  return (minX, maxX, minZ, maxZ) => {
    let top = -Infinity;
    for (let i = 0; i < pts.length; i += 3) if (pts[i] > minX && pts[i] < maxX && pts[i + 2] > minZ && pts[i + 2] < maxZ && pts[i + 1] > top) top = pts[i + 1];
    return top;
  };
}

// ---------- the halos: every lamp's glow, one cloud of points (the peaks' way: one draw call) ----------
const HALO_VERT = `
attribute float size;
attribute vec3 tint;
uniform float uScale;
varying vec3 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const HALO_FRAG = `
uniform sampler2D map;
uniform float uDim;
varying vec3 vTint;
void main() {
  float a = texture2D(map, gl_PointCoord).a;
  gl_FragColor = vec4(vTint * a * uDim, 1.0);
}`;
function haloCloud(list) {
  const pos = [];
  const tint = [];
  const size = [];
  for (const h of list) {
    pos.push(h.x, h.y, h.z);
    col.setHex(h.color);
    tint.push(col.r * h.opacity, col.g * h.opacity, col.b * h.opacity);
    size.push(h.size);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
  geo.setAttribute('size', new THREE.Float32BufferAttribute(size, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { map: { value: softDotTexture() }, uScale: { value: 600 }, uDim: { value: 1 } },
    vertexShader: HALO_VERT,
    fragmentShader: HALO_FRAG,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const points = new THREE.Points(geo, material);
  points.name = 'workshop-halos';
  const buf = new THREE.Vector2();
  // a halo is as wide on the screen as a thing its size would be at its distance
  points.onBeforeRender = (renderer, _scene, camera) => {
    material.uniforms.uScale.value = renderer.getDrawingBufferSize(buf).y / (2 * Math.tan(((camera.fov ?? 50) * Math.PI) / 360));
  };
  return points;
}

// the stone grinds down in jerks: it catches, gives, catches again (k of the time → how far down)
const JERKS = [[0, 0], [0.12, 0.07], [0.3, 0.26], [0.43, 0.37], [0.61, 0.58], [0.79, 0.8], [1, 1]];
export function jerky(k) {
  for (let i = 1; i < JERKS.length; i++) {
    const [k1, a1] = JERKS[i];
    if (k <= k1) {
      const [k0, a0] = JERKS[i - 1];
      const f = (k - k0) / (k1 - k0);
      return a0 + (a1 - a0) * f * f * (3 - 2 * f);
    }
  }
  return 1;
}

export function buildWorkshop({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight = landHeight, sound = null, fx = null, seed = 7 }) {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  group.name = 'workshop';
  scene.add(group);

  // what a man walks into, in the order the world wants them: the things first, the stone's box, the walls last
  const things = [];
  const walls = [];
  const boxes = []; // the camera's guard: what the eye may not pass
  const circle = (x, z, r) => things.push({ x, z, r });
  const rect = (list, minX, maxX, minZ, maxZ) => {
    const c = { minX, maxX, minZ, maxZ };
    list.push(c);
    return c;
  };
  const guard = (minX, maxX, minY, maxY, minZ, maxZ) => boxes.push({ minX, maxX, minY, maxY, minZ, maxZ });

  // ==================== the glade: his trestle table under a canvas awning ====================
  const glade = makeBatch();
  const postY = terrainHeight(POST.x, POST.z);
  const post = { x: POST.x, y: postY, z: POST.z, facing: POST.facing };
  {
    // He faces +z (facing 0): ahead is +z, his LEFT is +x (bodies.js STATIONS.gervase, its table to the centimetre).
    const T = { near: 0.26, up: 0.7, depth: 0.7, width: 1.6 };
    const top = postY + T.up;
    const z0 = POST.z + T.near;
    const z1 = z0 + T.depth;
    const x0 = POST.x - T.width / 2;
    const x1 = POST.x + T.width / 2;
    block(glade, x0, x1, top - 0.05, top, z0, z1, TIMBER_PALE); // the board, its top at 0.70 over his feet
    block(glade, x0 + 0.05, x1 - 0.05, top - 0.09, top - 0.05, z0 + 0.08, z0 + 0.12, TIMBER); // a batten under it
    block(glade, x0 + 0.05, x1 - 0.05, top - 0.09, top - 0.05, z1 - 0.12, z1 - 0.08, TIMBER);
    // two trestles, each a pair of splayed legs and a bar, standing on the land under them
    for (const s of [-1, 1]) {
      const lx = POST.x + s * (T.width / 2 - 0.15);
      for (const lz of [z0 + 0.1, z1 - 0.1]) {
        const foot = terrainHeight(lx + s * 0.06, lz) - 0.03;
        stick(glade, [lx + s * 0.06, foot, lz], [lx, top - 0.09, lz], 0.06, TIMBER);
      }
      stick(glade, [lx, postY + 0.25, z0 + 0.1], [lx, postY + 0.25, z1 - 0.1], 0.05, TIMBER_DARK);
    }
    // THE WORK: a small engine, its top 0.13 over the board, from 0.12 to his left to 0.14 to his right,
    // 0.55 to 0.77 ahead (the mallet comes down on it at 0.66 ahead, 0.02 to his right)
    const wx0 = POST.x - 0.14;
    const wx1 = POST.x + 0.12;
    const wz0 = POST.z + 0.55;
    const wz1 = POST.z + 0.77;
    block(glade, wx0, wx1, top, top + 0.08, wz0, wz1, TIMBER); // its bed
    block(glade, wx0 + 0.03, wx1 - 0.03, top + 0.08, top + 0.13, wz0 + 0.04, wz1 - 0.04, TIMBER_PALE); // the block he pegs
    piece(glade, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), IRON_LIGHT, { x: wx0 - 0.01, y: top + 0.07, z: (wz0 + wz1) / 2, rz: Math.PI / 2 }); // a little wheel at its side
    // ...and on the board's other end (to his right, -x, clear of the mallet's swing): a model trebuchet
    {
      const mx = POST.x - 0.58;
      const mz = POST.z + 0.62;
      block(glade, mx - 0.16, mx + 0.16, top, top + 0.03, mz - 0.1, mz + 0.1, TIMBER);
      for (const s of [-1, 1]) {
        stick(glade, [mx - 0.1, top + 0.03, mz + s * 0.08], [mx, top + 0.26, mz + s * 0.08], 0.02, TIMBER_DARK);
        stick(glade, [mx + 0.1, top + 0.03, mz + s * 0.08], [mx, top + 0.26, mz + s * 0.08], 0.02, TIMBER_DARK);
      }
      stick(glade, [mx - 0.2, top + 0.35, mz], [mx + 0.1, top + 0.2, mz], 0.018, TIMBER_PALE); // the arm, cocked
      block(glade, mx + 0.07, mx + 0.13, top + 0.1, top + 0.16, mz - 0.03, mz + 0.03, IRON); // its counterweight
    }
    // gears and a set square on the left end (+x), clear of the glove's place (0.14–0.25 to his left)
    piece(glade, new THREE.CylinderGeometry(0.09, 0.09, 0.025, 12), IRON_LIGHT, { x: POST.x + 0.5, y: top + 0.012, z: POST.z + 0.45 });
    piece(glade, new THREE.CylinderGeometry(0.055, 0.055, 0.03, 9), IRON, { x: POST.x + 0.62, y: top + 0.015, z: POST.z + 0.7 });
    block(glade, POST.x + 0.42, POST.x + 0.7, top, top + 0.006, POST.z + 0.78, POST.z + 0.92, PARCHMENT); // a drawing held down...
    block(glade, POST.x + 0.62, POST.x + 0.68, top, top + 0.04, POST.z + 0.86, POST.z + 0.9, ROCK_DARK); // ...by a stone
    block(glade, POST.x + 0.44, POST.x + 0.47, top + 0.006, top + 0.008, POST.z + 0.8, POST.z + 0.9, INK);
    // the stool beside him, his left, a pace back
    {
      const sx = POST.x + 0.75;
      const sz = POST.z - 0.25;
      const sy = terrainHeight(sx, sz);
      piece(glade, new THREE.CylinderGeometry(0.19, 0.19, 0.05, 9), TIMBER_PALE, { x: sx, y: sy + 0.46, z: sz });
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * TAU + 0.3;
        stick(glade, [sx + Math.cos(a) * 0.17, sy - 0.03, sz + Math.sin(a) * 0.17], [sx + Math.cos(a) * 0.1, sy + 0.44, sz + Math.sin(a) * 0.1], 0.04, TIMBER);
      }
      circle(sx, sz, 0.2);
    }
    // the toolbox on the ground at the table's left end, its lid open
    {
      const bx = POST.x + 1.15;
      const bz = POST.z + 0.95;
      const by = terrainHeight(bx, bz);
      block(glade, bx - 0.3, bx + 0.3, by - 0.02, by + 0.24, bz - 0.17, bz + 0.17, TIMBER);
      block(glade, bx - 0.3, bx + 0.3, by + 0.24, by + 0.5, bz + 0.17, bz + 0.2, TIMBER_DARK); // the lid, up
      stick(glade, [bx - 0.18, by + 0.22, bz - 0.05], [bx + 0.05, by + 0.4, bz + 0.02], 0.03, TIMBER_PALE); // handles of tools
      stick(glade, [bx + 0.1, by + 0.22, bz - 0.08], [bx + 0.2, by + 0.36, bz + 0.04], 0.025, IRON_LIGHT);
      rect(things, bx - 0.32, bx + 0.32, bz - 0.19, bz + 0.21);
    }
    // shavings about his feet and under the board
    for (let i = 0; i < 26; i++) {
      const a = rng() * TAU;
      const d = 0.3 + rng() * 1.0;
      const sx = POST.x + Math.cos(a) * d;
      const sz = POST.z + 0.5 + Math.sin(a) * d * 0.8;
      piece(glade, new THREE.BoxGeometry(0.06 + rng() * 0.06, 0.012, 0.025 + rng() * 0.02), rng() < 0.5 ? 0xc9a774 : 0xd8bd8c, { x: sx, y: terrainHeight(sx, sz) + 0.008, z: sz, ry: rng() * TAU, rx: (rng() - 0.5) * 0.6 });
    }
    // the awning: a canvas on four poles, higher over his back than over the board, its ropes pegged out
    {
      const ax0 = POST.x - 1.35;
      const ax1 = POST.x + 1.35;
      const az0 = POST.z - 0.95; // behind him
      const az1 = POST.z + 1.55; // past the board's far edge
      const hi = postY + 2.35;
      const lo = postY + 2.05;
      for (const [px, pz, h] of [[ax0, az0, hi], [ax1, az0, hi], [ax0, az1, lo], [ax1, az1, lo]]) {
        stick(glade, [px, terrainHeight(px, pz) - 0.1, pz], [px, h + 0.08, pz], 0.08, TIMBER_DARK, 6);
        circle(px, pz, 0.08);
        const out = pz < POST.z ? -1 : 1; // the guy rope, out beyond the pole
        const gx = px + (px < POST.x ? -0.6 : 0.6);
        const gz = pz + out * 0.9;
        stick(glade, [px, h + 0.05, pz], [gx, terrainHeight(gx, gz) + 0.02, gz], 0.015, 0x9c8a64, 3);
        // ...and a man stops at it where it runs at his height (he does not walk through a guy rope)
        for (const f of [0.35, 0.55, 0.75, 0.93]) circle(px + (gx - px) * f, pz + (gz - pz) * f, 0.1);
      }
      // the canvas: a sheet sagging a little between its poles (two strips, a sag down its middle)
      const mid = (az0 + az1) / 2;
      const sheet = (za, ya, zb, yb) => {
        const geo = new THREE.BufferGeometry();
        const p = [ax0, ya, za, ax1, ya, za, ax1, yb, zb, ax0, ya, za, ax1, yb, zb, ax0, yb, zb];
        // both faces, so it reads from under it and from above
        geo.setAttribute('position', new THREE.Float32BufferAttribute([...p, ...[0, 2, 1, 3, 5, 4].flatMap((k) => p.slice(k * 3, k * 3 + 3))], 3));
        piece(glade, geo, (x, y, z, ny, c) => c.setHex(CANVAS).multiplyScalar(ny > 0 ? 1 : 0.78));
      };
      const sag = (hi + lo) / 2 - 0.12;
      sheet(az0, hi, mid, sag);
      sheet(mid, sag, az1, lo);
      // its edge, hemmed and scalloped over the front
      for (let i = 0; i < 9; i++) {
        const x = ax0 + ((ax1 - ax0) * (i + 0.5)) / 9;
        piece(glade, new THREE.ConeGeometry(0.15, 0.16, 3), CANVAS, { x, y: lo - 0.08, z: az1 + 0.01, rx: Math.PI });
      }
    }
    rect(things, x0, x1, z0, z1); // the table (his own 0.3 at his post is the glue's)
  }
  const gladeMesh = glade.build(OUT);
  gladeMesh.name = 'workshop-glade';
  group.add(gladeMesh);

  // ==================== the outcrop: mossy boulders with the door-stone in its face ====================
  const outcrop = makeBatch();
  const sinkOf = (x, z) => surfaceHeight(x, z);
  // A rock keeps out of the passage (its walls and roofs are the passage's own) and behind the face. A hull
  // is convex, so a rock is kept WHOLLY to its own side of the passage, or wholly over its roof: one with
  // points both sides would fill the passage between them.
  const roofOver = (z0, z1) => {
    let top = -Infinity;
    for (const P of PASSAGE) if (z1 >= P.minZ - 0.3 && z0 <= P.maxZ + 0.3) top = Math.max(top, P.ceil + SLAB);
    return top;
  };
  const keepOut = (cx, cz, rz) => {
    const roofY = roofOver(cz - rz * 1.1, cz + rz * 1.1);
    return (p) => {
      let [x, y, z] = p;
      z = Math.min(z, ST.z + 0.08 + (Math.abs(x - ST.x) > 1.6 ? 0.25 : 0)); // the face: flat about the doorway
      z = Math.max(z, O.minZ - 0.2);
      x = Math.min(Math.max(x, O.minX - 0.15), O.maxX + 0.15);
      if (cx < WALL_X0) x = Math.min(x, WALL_X0 - 0.02);
      else if (cx > WALL_X1) x = Math.max(x, WALL_X1 + 0.02);
      else y = Math.max(y, roofY);
      return [x, y, z];
    };
  };
  {
    // the face's two great stones and the crown over the doorway
    const ground = (x, z) => sinkOf(x, z) - 0.3;
    // (the side ones stand higher than the passage's roofs beside them, the crowns sit on its roofs: nothing of
    // the passage's own skin of rock shows over them from the glade)
    const big = [
      // [x, z, half-width, height over the land, half-depth]
      [-114.75, 31.3, 1.1, 3.1, 1.3],
      [-110.85, 31.3, 1.05, 2.9, 1.3],
      [-114.85, 28.9, 1.0, 3.3, 1.4],
      [-110.8, 28.8, 1.0, 3.1, 1.45],
      [-114.7, 26.6, 1.05, 2.3, 1.05],
      [-110.9, 26.5, 1.05, 2.1, 1.05],
      [-112.8, 30.2, 1.75, 4.3, 2.0], // the crown over the passage's upper length (its foot on that roof)
      [-112.8, 27.55, 1.5, 2.5, 0.6], // ...and over its middle (kept within that length: it sits on its roof)
    ];
    for (const [x, z, hx, h, hz] of big) {
      const y0 = ground(x, z);
      rock(outcrop, rng, x, y0 + h / 2, z, hx, h / 2 + 0.25, hz, { keep: keepOut(x, z, hz), moss: 0.42 });
    }
    // smaller stones heaped at its foot and on its shoulders
    for (const [x, z, s] of [[-115.4, 32.1, 0.5], [-110.15, 32.05, 0.45], [-115.45, 27.5, 0.55], [-110.1, 27.9, 0.5], [-114.15, 32.15, 0.35], [-111.45, 32.15, 0.33], [-114.0, 25.9, 0.6], [-111.6, 25.9, 0.55], [-113.5, 30.6, 0.5], [-112.1, 29.4, 0.45]]) {
      const y0 = sinkOf(x, z);
      rock(outcrop, rng, x, y0 + (z > 31 ? s * 0.4 : s * 1.6), z, s * 1.2, s * 0.8, s, { keep: keepOut(x, z, s) });
    }
    // the doorway: a jamb stone each side and a lintel over them (the stone itself shuts it, below)
    const jamb = (x0, x1, seedK) =>
      block(outcrop, x0, x1, SILL - 0.35, LINTEL + 0.02, DOOR.minZ - 0.05, ST.z + 0.12, ROCK, {
        rough: 0.03,
        seed: seedK,
        segs: 2,
        tint: (x, y, z, ny, c) => c.setHex(ny > 0.6 ? MOSS_DARK : ROCK).multiplyScalar(0.9 + 0.1 * ny),
      });
    jamb(DOOR.minX - 0.55, DOOR.minX, 3);
    jamb(DOOR.maxX, DOOR.maxX + 0.55, 4);
    // the lintel: one great stone over the doorway, from the stone's top (its foot a little lower, into the
    // stone's: no chink of light there) up past the upper roof's cap, where the crown stands. Its foot, its back
    // and its face are flat (a hull of the block's own corners), its top a rounded boulder's (points of an egg
    // over the block, kept within it in plan)
    {
      const x0 = DOOR.minX - 0.7;
      const x1 = DOOR.maxX + 0.7;
      const y0 = LINTEL - 0.04;
      const y1 = PASSAGE[2].ceil + SLAB + 0.1;
      const z0 = DOOR.minZ - 0.1;
      const z1 = ST.z + 0.17;
      const pts = [];
      for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) pts.push([x, y, z]);
      for (let i = 0; i < 14; i++) {
        const a = rng() * TAU;
        const u = rng();
        pts.push([
          Math.min(x1, Math.max(x0, (x0 + x1) / 2 + Math.cos(a) * (x1 - x0) * 0.62 * (0.8 + rng() * 0.3))),
          y1 + u * 0.45,
          Math.min(z1, Math.max(z0, (z0 + z1) / 2 + Math.sin(a) * (z1 - z0) * 0.7)),
        ]);
      }
      const geo = soup(hull(pts));
      tintFaces(geo, (cx, cy, cz, ny, c) => c.setHex(ny > 0.55 ? MOSS : ny > 0.25 ? MOSS_DARK : ROCK).multiplyScalar(0.84 + 0.12 * Math.max(0, ny)));
      outcrop.add(geo);
    }
    // The passage's own outside, where it stands up out of the land inside the rock: a skin of rock over its
    // walls, its roofs and the faces where its roof steps up. (Its walls and roofs are drawn for the inside, in
    // the cave's material, and hidden with the stone shut: what is seen between the boulders from out of doors
    // is rock, whatever the eye finds there.)
    const skin = (x0, x1, y0, y1, z0, z1, seedK) =>
      block(outcrop, x0, x1, y0, y1, z0, z1, ROCK, {
        rough: 0.04,
        seed: seedK,
        segs: 2,
        tint: (x, y, z, ny, c) => c.setHex(ny > 0.6 ? MOSS : ny < -0.5 ? ROCK_DARK : ROCK).multiplyScalar(0.88 + 0.1 * ny),
      });
    const landUnder = (x0, x1, z0, z1) => {
      let lo = Infinity;
      for (let x = x0; x <= x1 + 1e-9; x += 0.2) for (let z = z0; z <= z1 + 1e-9; z += 0.2) lo = Math.min(lo, sinkOf(x, z));
      return lo - 0.4;
    };
    const T = 0.12; // the skin's thickness
    const mid = PASSAGE[1];
    const top = PASSAGE[2];
    const midTop = mid.ceil + SLAB;
    const topTop = top.ceil + SLAB;
    const head = ST.z - 0.1; // (behind the face: the jambs, the lintel and the face's rock are in front)
    // ...where it comes up out of the land at `cover`: its south face, from under the turf to the middle's cap
    skin(WALL_X0 - T, WALL_X1 + T, landUnder(WALL_X0, WALL_X1, mid.minZ - 0.42, mid.minZ - 0.3), midTop + T, mid.minZ - 0.3 - T, mid.minZ - 0.3, 40);
    // ...its sides, the middle length's and the upper length's (each from under the turf to its own cap)
    for (const [k, P, z0, z1, capTop] of [[0, mid, mid.minZ - 0.3 - T, top.minZ, midTop], [1, top, top.minZ - 0.3 - T, head, topTop]]) {
      skin(WALL_X0 - T, WALL_X0, landUnder(WALL_X0 - T, WALL_X0, z0, z1), capTop + T, z0, z1, 41 + k * 3);
      skin(WALL_X1, WALL_X1 + T, landUnder(WALL_X1, WALL_X1 + T, z0, z1), capTop + T, z0, z1, 42 + k * 3);
      skin(WALL_X0 - T, WALL_X1 + T, capTop, capTop + T, z0, z1, 43 + k * 3); // its cap, over the skin of the face before it
    }
    // ...and the face where the roof steps up from the middle length to the upper, over the middle's cap
    skin(WALL_X0 - T, WALL_X1 + T, midTop, topTop + T, top.minZ - 0.3 - T, top.minZ - 0.3, 47);
  }
  // the outcrop is a rock: a man stops at it (its rects square to the map, as far out as its stones are drawn:
  // within a hand of its face about the doorway, where he stands to knock, and 0.2 before it beyond — where the
  // great stones of the face stand out further — and just past its sides)
  const FAR = ST.x - 1.6; // (the face is flat within 1.6 of the doorway's middle: keepOut)
  const FAR_E = ST.x + 1.6;
  rect(walls, O.minX - 0.05, FAR, O.minZ, ST.z + 0.2); // west of the passage...
  rect(walls, FAR, WALL_X0 + S.wall, O.minZ, ST.z); // ...its wall with it
  rect(walls, WALL_X1 - S.wall, FAR_E, O.minZ, ST.z); // east
  rect(walls, FAR_E, O.maxX + 0.05, O.minZ, ST.z + 0.2);
  rect(walls, S.minX, DOOR.minX, DOOR.minZ, ST.z); // the west jamb
  rect(walls, DOOR.maxX, S.maxX, DOOR.minZ, ST.z); // the east jamb
  const outcropMesh = outcrop.build(OUT);
  outcropMesh.name = 'workshop-outcrop';
  group.add(outcropMesh);
  // ...and the eye stops at it: boxes over each patch of it (half a pace across, a pace deep) as high as the rock
  // drawn over that patch reaches — one box to the tallest stone would stop the eye in the air over the outcrop's
  // low shoulders (and hide him, crowded, before nothing); one to a fixed height let it into the crown
  {
    const topOver = drawnTops(outcropMesh);
    const rockGuard = (minX, maxX, minY, minZ, maxZ) => {
      const top = topOver(minX - 0.05, maxX + 0.05, minZ - 0.05, maxZ + 0.05);
      if (top > minY) guard(minX, maxX, minY, top + 0.05, minZ, maxZ);
    };
    const strips = (x0, x1, n) => Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n]);
    for (let z = O.minZ - 0.2; z < ST.z - 1e-6; z += 1) {
      const z1 = Math.min(ST.z, z + 1);
      for (const [x0, x1] of strips(O.minX - 0.15, WALL_X0, 4)) rockGuard(x0, x1, FLOOR - 0.3, z, z1); // west of the passage
      for (const [x0, x1] of strips(WALL_X1, O.maxX + 0.15, 4)) rockGuard(x0, x1, FLOOR - 0.3, z, z1); // east
    }
    // the great stones of the face, where they stand out before it (only what is drawn before it counts here)
    for (const [x0, x1] of [...strips(O.minX - 0.15, FAR, 2), ...strips(FAR_E, O.maxX + 0.15, 2)]) rockGuard(x0, x1, FLOOR - 0.3, ST.z, ST.z + 0.2);
    rockGuard(DOOR.minX - 0.56, DOOR.minX, SILL - 0.4, DOOR.minZ - 0.06, ST.z + 0.13); // the jambs, as drawn
    rockGuard(DOOR.maxX, DOOR.maxX + 0.56, SILL - 0.4, DOOR.minZ - 0.06, ST.z + 0.13);
    rockGuard(DOOR.minX - 0.71, DOOR.maxX + 0.71, LINTEL - 0.05, DOOR.minZ - 0.11, ST.z + 0.18); // the lintel, from its foot
    rockGuard(WALL_X0, WALL_X1, CEIL, O.minZ - 0.2, S.cover); // the rock over the covered passage, where it comes up
    for (const P of PASSAGE.slice(1)) rockGuard(WALL_X0, WALL_X1, P.ceil + SLAB, P.minZ, P.maxZ); // the crown over the passage
  }

  // ==================== the door-stone: its own Group; it sinks into the ground ====================
  const stoneGroup = new THREE.Group();
  stoneGroup.name = 'workshop-stone';
  {
    const b = makeBatch();
    // a hewn slab, its foot a little into the turf, moss on its top and its upper corners. It is a little
    // wider than the doorway and a little taller, into the jambs and the lintel: shut, no chink of light shows
    // at its edges (it only ever moves up and down, within the rock)
    block(b, -ST.width / 2 - 0.04, ST.width / 2 + 0.04, -0.1, ST.height + 0.05, -ST.thick, 0, ROCK, {
      rough: 0.02,
      seed: 11,
      segs: 3,
      tint: (x, y, z, ny, c) => {
        if (ny > 0.6) c.setHex(MOSS);
        else if (y > ST.height - 0.35 && Math.abs(x) > 0.3) c.setHex(MOSS_DARK);
        else c.setHex(ROCK).multiplyScalar(0.86 + 0.06 * Math.sin(y * 5) + 0.05 * Math.cos(x * 7));
      },
    });
    const m = b.build(OUT);
    m.name = 'workshop-stone-slab';
    stoneGroup.add(m);
  }
  stoneGroup.position.set(ST.x, SILL, ST.z);
  group.add(stoneGroup);
  // it sinks by its own height and a little (the turf hides it once down), shaking as it goes
  const moveStone = (at) => {
    const moving = at > 0 && at < 1;
    stoneGroup.position.set(ST.x + (moving ? (Math.random() - 0.5) * 0.016 : 0), SILL - SINK * at + (moving ? (Math.random() - 0.5) * 0.012 : 0), ST.z);
  };
  const stoneBox = { minX: DOOR.minX, maxX: DOOR.maxX, minZ: DOOR.minZ, maxZ: DOOR.maxZ };
  const stoneSight = { minX: DOOR.minX, maxX: DOOR.maxX, minY: SILL - 0.2, maxY: LINTEL, minZ: DOOR.minZ, maxZ: DOOR.maxZ };

  // ==================== the passage and the room: drawn in the cave material, cast ====================
  const inside = makeBatch();
  // --- the passage: sixteen steps over the ramp, its walls, its roofs ---
  const coursed = (base) => (x, y, z, ny, c) => {
    // dressed stone in courses: each block a shade of its own
    const k = Math.floor(y / 0.42) * 7 + Math.floor((x + z + Math.floor(y / 0.42) * 0.37) / 0.7);
    c.setHex(base).multiplyScalar(0.84 + ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.2 + ny * 0.04);
  };
  for (let i = 0; i < STEPS; i++) {
    const z0 = S.minZ + i * RUN;
    const z1 = z0 + RUN;
    const top = S.y0 + (i + 1) * RISE; // the ramp's height at the step's upper edge: every tread is over it
    block(inside, S.minX - 0.04, S.maxX + 0.04, FLOOR - 0.3, top, z0, z1 + 0.002, DRESSED, { tint: (x, y, z, ny, c) => c.setHex(ny > 0.5 ? 0x948875 : DRESSED).multiplyScalar(0.9 + (i % 3) * 0.04) });
  }
  for (const P of PASSAGE) {
    const z0 = Math.max(P.minZ, S.minZ);
    const lo = rampAt(z0) - 0.4; // below the lowest tread of this length
    block(inside, WALL_X0, S.minX, lo, P.ceil, z0, P.maxZ, DRESSED, { segs: 3, tint: coursed(DRESSED) });
    block(inside, S.maxX, WALL_X1, lo, P.ceil, z0, P.maxZ, DRESSED, { segs: 3, tint: coursed(DRESSED) });
    // the roof over it: timber over the room's length, rock above
    block(inside, WALL_X0, WALL_X1, P.ceil, P.ceil + SLAB, P.minZ, P.maxZ, P.ceil === CEIL ? TIMBER_DARK : ROCK_DARK, {
      tint: (x, y, z, ny, c) => c.setHex(ny > 0.5 ? EARTH : P.ceil === CEIL ? TIMBER_DARK : ROCK_DARK).multiplyScalar(0.9 + 0.1 * Math.abs(ny)),
    });
    guard(WALL_X0, S.minX, lo, P.ceil + SLAB, z0, P.maxZ);
    guard(S.maxX, WALL_X1, lo, P.ceil + SLAB, z0, P.maxZ);
    guard(WALL_X0, WALL_X1, P.ceil, P.ceil + SLAB, P.minZ, P.maxZ);
  }
  // where the roof steps up going up the stair: a face of rock, looking up it
  for (let i = 0; i < PASSAGE.length - 1; i++) {
    const at = PASSAGE[i].maxZ;
    block(inside, WALL_X0, WALL_X1, PASSAGE[i].ceil + SLAB - 0.01, PASSAGE[i + 1].ceil + 0.01, at - 0.3, at, ROCK_DARK, { segs: 2, tint: coursed(ROCK_DARK) });
    guard(WALL_X0, WALL_X1, PASSAGE[i].ceil, PASSAGE[i + 1].ceil, at - 0.3, at);
  }
  // the head: the rock over the doorway seen from within, from the lintel up to the top length's roof
  block(inside, WALL_X0, WALL_X1, LINTEL - 0.02, PASSAGE[2].ceil + 0.01, S.maxZ - 0.04, DOOR.maxZ - 0.1, ROCK_DARK);
  // the passage's lamp: an iron cup in a niche of its east wall
  block(inside, S.maxX - 0.02, S.maxX + 0.01, STAIR_LAMP.y - 0.35, STAIR_LAMP.y + 0.25, STAIR_LAMP.z - 0.25, STAIR_LAMP.z + 0.25, 0x2c2620);
  piece(inside, new THREE.CylinderGeometry(0.09, 0.05, 0.1, 6), IRON, { x: STAIR_LAMP.x - 0.08, y: STAIR_LAMP.y - 0.05, z: STAIR_LAMP.z });
  // the walls a man is kept by, from the room's wall to the face
  rect(walls, WALL_X0, S.minX, S.minZ, S.maxZ);
  rect(walls, S.maxX, WALL_X1, S.minZ, S.maxZ);

  // --- the room: floor of flags, walls of dressed stone, a timber ceiling on posts and beams ---
  const RX0 = R.minX - R.wall;
  const RX1 = R.maxX + R.wall;
  const RZ0 = R.minZ - R.wall;
  const RZ1 = R.maxZ + R.wall;
  for (let x = R.minX; x < R.maxX - 1e-6; x += 2) {
    for (let z = R.minZ; z < R.maxZ - 1e-6; z += 2) {
      const x1 = Math.min(R.maxX, x + 2);
      const z1 = Math.min(R.maxZ, z + 2);
      const t = 0.9 + rng() * 0.16;
      block(inside, x + 0.02, x1 - 0.02, FLOOR - 0.25, FLOOR - 0.005 + rng() * 0.008, z + 0.02, z1 - 0.02, FLAG, { tint: (px, py, pz, ny, c) => c.setHex(FLAG).multiplyScalar(t) });
    }
  }
  block(inside, RX0, RX1, FLOOR - 0.3, FLOOR - 0.03, RZ0, RZ1, 0x4a443a); // the joints between the flags
  block(inside, S.minX, S.maxX, FLOOR - 0.25, FLOOR, R.maxZ, RZ1, FLAG); // the doorway's floor
  const wall = (x0, x1, z0, z1) => {
    block(inside, x0, x1, FLOOR - 0.3, CEIL + 0.01, z0, z1, DRESSED, { segs: 4, tint: coursed(DRESSED) });
    rect(walls, x0, x1, z0, z1);
  };
  wall(RX0, R.minX, RZ0, RZ1); // west
  wall(R.maxX, RX1, RZ0, RZ1); // east
  wall(R.minX, R.maxX, RZ0, R.minZ); // south
  wall(R.minX, S.minX, R.maxZ, RZ1); // north, west of the doorway
  wall(S.maxX, R.maxX, R.maxZ, RZ1); // ...and east of it
  block(inside, RX0, RX1, CEIL, ROOF, RZ0, RZ1, TIMBER_DARK, { tint: (x, y, z, ny, c) => c.setHex(ny > 0.5 ? EARTH : TIMBER_DARK).multiplyScalar(0.86 + 0.1 * (Math.floor(x / 0.3) % 2)) }); // the boards
  // (no post where the forge, the parts shelf or the quarrels' rack stand against the wall)
  const noPost = (x, z) => (x < ST.x && z > 14.0 && z < 22.4) || (x > ST.x && z > 14.4 && z < 17.8);
  for (let z = R.minZ + 1.5; z < R.maxZ - 0.5; z += 2.25) {
    block(inside, R.minX, R.maxX, CEIL - 0.24, CEIL, z - 0.13, z + 0.13, TIMBER); // a beam across...
    for (const x of [R.minX + 0.13, R.maxX - 0.13]) {
      if (noPost(x, z)) continue;
      block(inside, x - 0.13, x + 0.13, FLOOR, CEIL - 0.24, z - 0.13, z + 0.13, TIMBER); // ...on a post at each wall
      rect(walls, x - 0.13, x + 0.13, z - 0.13, z + 0.13);
    }
  }
  // the eye stops at the room's walls, and at the earth over the room and the passage (below)
  guard(RX0, R.minX, FLOOR - 0.3, ROOF, RZ0, RZ1);
  guard(R.maxX, RX1, FLOOR - 0.3, ROOF, RZ0, RZ1);
  guard(R.minX, R.maxX, FLOOR - 0.3, ROOF, RZ0, R.minZ);
  guard(R.minX, S.minX, FLOOR - 0.3, ROOF, R.maxZ, RZ1);
  guard(S.maxX, R.maxX, FLOOR - 0.3, ROOF, R.maxZ, RZ1);

  // ==================== the furnishing ====================
  const glowB = makeBatch(); // the forge's coals and the lamps' flames: unlit
  const halos = [];
  const lamp = (x, y, z, { hang = false, out = null } = {}) => {
    // an iron cup with a flame in it, on a bracket from the wall (out: the way from the wall) or hung
    piece(inside, new THREE.CylinderGeometry(0.1, 0.06, 0.09, 6), IRON, { x, y: y - 0.05, z });
    if (out) stick(inside, [x - out[0] * 0.32, y - 0.04, z - out[1] * 0.32], [x, y - 0.08, z], 0.03, IRON);
    if (hang) stick(inside, [x, y, z], [x, CEIL, z], 0.015, IRON, 3);
    piece(glowB, new THREE.ConeGeometry(0.05, 0.16, 5), FLAME, { x, y: y + 0.07, z });
    halos.push({ x, y: y + 0.08, z, size: 1.1, color: 0xffb35c, opacity: 0.55 });
  };
  // the forge on the west wall: a hearth of stone, its coals glowing in its mouth, a hood and its flue
  {
    const fx0 = R.minX;
    const fx1 = R.minX + 1.6;
    const fz0 = 19.2;
    const fz1 = 21.6;
    const hearth = FLOOR + 0.85;
    block(inside, fx0, fx1, FLOOR, hearth, fz0, fz1, 0x6e655a, { segs: 2, tint: coursed(0x6e655a) });
    block(inside, fx0 + 0.25, fx1 - 0.25, hearth - 0.12, hearth + 0.02, fz0 + 0.35, fz1 - 0.35, 0x2a2420); // the fire's bed
    piece(glowB, new THREE.BoxGeometry(fx1 - fx0 - 0.6, 0.08, fz1 - fz0 - 0.8), COALS, { x: (fx0 + fx1) / 2, y: hearth - 0.02, z: (fz0 + fz1) / 2 });
    for (let i = 0; i < 7; i++) piece(glowB, new THREE.ConeGeometry(0.07 + rng() * 0.05, 0.16 + rng() * 0.18, 4), i % 2 ? FLAME : 0xff9a40, { x: fx0 + 0.5 + rng() * 0.6, y: hearth + 0.08, z: fz0 + 0.55 + rng() * 1.3 });
    halos.push({ x: (fx0 + fx1) / 2 + 0.2, y: hearth + 0.25, z: (fz0 + fz1) / 2, size: 2.6, color: 0xff8a3a, opacity: 0.6 });
    // the hood over it, tapering into the flue that goes up through the ceiling
    const hood = new THREE.CylinderGeometry(0.42, 1.25, 1.1, 4, 1);
    hood.rotateY(Math.PI / 4);
    hood.scale(1, 1, 1.2);
    piece(inside, hood, (x, y, z, ny, c) => c.setHex(0x5b524a).multiplyScalar(0.85 + 0.15 * ny), { x: fx0 + 0.55, y: hearth + 1.15, z: (fz0 + fz1) / 2 });
    block(inside, fx0, fx0 + 0.75, hearth + 1.68, CEIL, (fz0 + fz1) / 2 - 0.4, (fz0 + fz1) / 2 + 0.4, 0x5b524a);
    // the bellows beside it: a leather bag between two boards, its nose into the hearth, a pole to work it
    {
      const bz = fz0 - 0.55;
      const by = FLOOR + 0.75;
      block(inside, fx0 + 0.1, fx0 + 1.2, by - 0.03, by, bz - 0.32, bz + 0.32, TIMBER);
      piece(inside, new THREE.CylinderGeometry(0.34, 0.12, 1.0, 6), LEATHER, { x: fx0 + 0.75, y: by + 0.14, z: bz, rz: Math.PI / 2 });
      block(inside, fx0 + 0.1, fx0 + 1.2, by + 0.28, by + 0.31, bz - 0.3, bz + 0.3, TIMBER);
      for (const s of [-1, 1]) stick(inside, [fx0 + 0.3, FLOOR, bz + s * 0.25], [fx0 + 0.3, by, bz + s * 0.25], 0.07, TIMBER_DARK);
      for (const s of [-1, 1]) stick(inside, [fx0 + 1.1, FLOOR, bz + s * 0.25], [fx0 + 1.1, by, bz + s * 0.25], 0.07, TIMBER_DARK);
      stick(inside, [fx0 + 1.2, by + 0.3, bz], [fx0 + 1.7, by + 0.62, bz], 0.05, TIMBER_PALE); // (its end within a hand of the forge's rect)
    }
    rect(things, fx0, fx1, fz0 - 0.9, fz1);
    // the eye stops at the hood and its flue (in the room it goes no lower than 1.16 over the floor: the hearth,
    // the anvil and the tub are under it)
    guard(fx0, fx0 + 1.45, hearth + 0.58, hearth + 1.72, 19.32, 21.48); // the hood (its square foot, 1.77 by 2.12)
    guard(fx0, fx0 + 0.75, hearth + 1.68, CEIL, (fz0 + fz1) / 2 - 0.4, (fz0 + fz1) / 2 + 0.4); // its flue
    // the anvil on its stump, and the quenching tub
    piece(inside, new THREE.CylinderGeometry(0.3, 0.34, 0.55, 8), TIMBER_DARK, { x: -114.5, y: FLOOR + 0.27, z: 20.4 });
    block(inside, -114.75, -114.25, FLOOR + 0.55, FLOOR + 0.68, 20.25, 20.55, IRON);
    block(inside, -114.68, -114.32, FLOOR + 0.68, FLOOR + 0.82, 20.22, 20.58, IRON_LIGHT);
    piece(inside, new THREE.ConeGeometry(0.08, 0.3, 4), IRON_LIGHT, { x: -114.86, y: FLOOR + 0.76, z: 20.4, rz: Math.PI / 2 }); // its horn
    circle(-114.5, 20.4, 0.4);
    piece(inside, new THREE.CylinderGeometry(0.36, 0.32, 0.55, 9), TIMBER, { x: -114.6, y: FLOOR + 0.27, z: 22.5 });
    piece(inside, new THREE.CylinderGeometry(0.31, 0.31, 0.02, 9), 0x2b3438, { x: -114.6, y: FLOOR + 0.5, z: 22.5 });
    circle(-114.6, 22.5, 0.4);
  }
  // THE GREAT BENCH, where devices are built: a heavy top on four legs, a vise, the work of the day
  {
    const bx0 = BENCH.x - 1.6;
    const bx1 = BENCH.x + 1.6;
    const bz0 = BENCH.z + 0.65;
    const bz1 = bz0 + 1.2;
    const top = FLOOR + 0.92;
    block(inside, bx0, bx1, top - 0.1, top, bz0, bz1, TIMBER_PALE, { tint: (x, y, z, ny, c) => c.setHex(TIMBER_PALE).multiplyScalar(0.9 + 0.08 * Math.floor(((z - bz0) / 0.3) % 2)) });
    for (const x of [bx0 + 0.12, bx1 - 0.12]) {
      for (const z of [bz0 + 0.12, bz1 - 0.12]) block(inside, x - 0.07, x + 0.07, FLOOR, top - 0.1, z - 0.07, z + 0.07, TIMBER);
      block(inside, x - 0.05, x + 0.05, FLOOR + 0.18, FLOOR + 0.26, bz0 + 0.12, bz1 - 0.12, TIMBER_DARK);
    }
    block(inside, bx0 + 0.12, bx1 - 0.12, FLOOR + 0.18, FLOOR + 0.26, (bz0 + bz1) / 2 - 0.04, (bz0 + bz1) / 2 + 0.04, TIMBER_DARK);
    block(inside, bx0 + 0.15, bx1 - 0.15, FLOOR + 0.27, FLOOR + 0.3, bz0 + 0.15, bz1 - 0.15, TIMBER); // the shelf under it
    // the vise at its near left corner
    block(inside, bx1 - 0.45, bx1 - 0.15, top, top + 0.2, bz0 - 0.05, bz0 + 0.15, IRON);
    stick(inside, [bx1 - 0.3, top + 0.08, bz0 - 0.12], [bx1 - 0.3, top + 0.08, bz0 + 0.05], 0.03, IRON_LIGHT);
    // a crossbow's tiller half made, a bow-stave, quarrels, a drawing, gears
    block(inside, BENCH.x - 0.5, BENCH.x + 0.4, top, top + 0.06, bz0 + 0.45, bz0 + 0.55, TIMBER);
    stick(inside, [BENCH.x - 0.35, top + 0.04, bz0 + 0.25], [BENCH.x - 0.35, top + 0.04, bz1 - 0.15], 0.04, 0x7a5a36);
    for (let i = 0; i < 5; i++) stick(inside, [BENCH.x + 0.6, top + 0.02, bz0 + 0.35 + i * 0.07], [BENCH.x + 1.05, top + 0.02, bz0 + 0.33 + i * 0.07], 0.018, TIMBER_PALE, 3);
    block(inside, bx0 + 0.2, bx0 + 0.75, top, top + 0.005, bz0 + 0.3, bz0 + 0.75, PARCHMENT);
    piece(inside, new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12), IRON_LIGHT, { x: bx0 + 0.95, y: top + 0.015, z: bz1 - 0.3 });
    piece(inside, new THREE.CylinderGeometry(0.07, 0.07, 0.03, 9), IRON, { x: bx0 + 1.18, y: top + 0.015, z: bz1 - 0.38 });
    rect(things, bx0, bx1, bz0, bz1);
    // two lamps hung over it
    lamp(BENCH.x - 0.8, FLOOR + 2.15, (bz0 + bz1) / 2, { hang: true });
    lamp(BENCH.x + 0.8, FLOOR + 2.15, (bz0 + bz1) / 2, { hang: true });
  }
  // THE TREBUCHET's frame, full size, cocked: its long arm down to the west, the counterweight up
  {
    const tx0 = -106.9;
    const tx1 = -103.7;
    const tz0 = 20.6;
    const tz1 = 23.0;
    const axle = { x: -105.2, y: FLOOR + 2.2 };
    for (const z of [tz0, tz1]) {
      block(inside, tx0, tx1, FLOOR, FLOOR + 0.2, z - 0.1, z + 0.1, TIMBER); // its sills
      stick(inside, [axle.x - 1.0, FLOOR + 0.2, z], [axle.x, axle.y, z], 0.14, TIMBER); // the A-frame each side
      stick(inside, [axle.x + 1.0, FLOOR + 0.2, z], [axle.x, axle.y, z], 0.14, TIMBER);
      stick(inside, [axle.x - 0.55, FLOOR + 1.2, z], [axle.x + 0.55, FLOOR + 1.2, z], 0.08, TIMBER_DARK);
    }
    for (const x of [tx0 + 0.2, axle.x, tx1 - 0.2]) block(inside, x - 0.08, x + 0.08, FLOOR + 0.2, FLOOR + 0.32, tz0, tz1, TIMBER_DARK);
    stick(inside, [axle.x, axle.y, tz0 - 0.15], [axle.x, axle.y, tz1 + 0.15], 0.1, IRON, 6); // the axle
    const a = -0.62; // the arm's turn: long end down to the west
    const long = 2.4;
    const short = 0.85;
    const tip = [axle.x - Math.cos(a) * long, axle.y + Math.sin(a) * long];
    const butt = [axle.x + Math.cos(a) * short, axle.y - Math.sin(a) * short];
    stick(inside, [tip[0], tip[1], (tz0 + tz1) / 2], [butt[0], butt[1], (tz0 + tz1) / 2], 0.16, TIMBER_PALE);
    block(inside, butt[0] - 0.35, butt[0] + 0.35, butt[1] - 0.85, butt[1] - 0.2, (tz0 + tz1) / 2 - 0.35, (tz0 + tz1) / 2 + 0.35, 0x5d554b, { segs: 2, tint: coursed(0x5d554b) }); // the counterweight's box of stones
    stick(inside, [butt[0], butt[1], (tz0 + tz1) / 2], [butt[0], butt[1] - 0.2, (tz0 + tz1) / 2], 0.04, IRON);
    stick(inside, [tip[0], tip[1], (tz0 + tz1) / 2], [tip[0] + 0.4, FLOOR + 0.12, (tz0 + tz1) / 2 + 0.2], 0.02, 0x9c8a64, 3); // the sling, slack
    piece(inside, new THREE.IcosahedronGeometry(0.16, 0), 0x77736b, { x: tip[0] + 0.5, y: FLOOR + 0.14, z: (tz0 + tz1) / 2 + 0.25 }); // its stone
    rect(things, tip[0] - 0.2, tx1, tz0 - 0.15, tz1 + 0.15);
    guard(butt[0] - 0.35, butt[0] + 0.35, butt[1] - 0.85, butt[1] - 0.2, (tz0 + tz1) / 2 - 0.35, (tz0 + tz1) / 2 + 0.35); // the eye stops at the counterweight (the frame's beams it looks between)
  }
  // THE SPRING ENGINE: a springald on its trestle, aimed down the gallery
  {
    const sx = -104.7;
    const sz = 12.2;
    const y = FLOOR + 0.75;
    for (const s of [-1, 1]) {
      for (const z of [sz - 0.75, sz + 0.75]) stick(inside, [sx + s * 0.45, FLOOR, z], [sx + s * 0.3, y - 0.1, z], 0.08, TIMBER);
    }
    block(inside, sx - 0.35, sx + 0.35, y - 0.12, y, sz - 0.9, sz + 0.9, TIMBER); // its bed
    block(inside, sx - 0.5, sx + 0.5, y, y + 0.55, sz - 0.95, sz - 0.65, TIMBER_DARK); // the frame its springs are twisted in
    for (const s of [-1, 1]) {
      piece(inside, new THREE.CylinderGeometry(0.11, 0.11, 0.5, 6), 0x8a7650, { x: sx + s * 0.3, y: y + 0.27, z: sz - 0.8 }); // a skein of sinew
      stick(inside, [sx + s * 0.3, y + 0.3, sz - 0.8], [sx + s * 0.95, y + 0.36, sz - 0.25], 0.07, TIMBER_PALE); // its arm
    }
    stick(inside, [sx - 0.95, y + 0.36, sz - 0.25], [sx, y + 0.08, sz + 0.65], 0.015, 0xd8cfae, 3); // the cord, drawn
    stick(inside, [sx + 0.95, y + 0.36, sz - 0.25], [sx, y + 0.08, sz + 0.65], 0.015, 0xd8cfae, 3);
    stick(inside, [sx, y + 0.06, sz + 0.6], [sx, y + 0.06, sz - 1.2], 0.03, IRON_LIGHT); // a heavy quarrel in its trough
    rect(things, sx - 0.55, sx + 0.55, sz - 1.25, sz + 0.95);
    for (const s of [-1, 1]) rect(things, s < 0 ? sx - 1.0 : sx + 0.55, s < 0 ? sx - 0.55 : sx + 1.0, sz - 0.6, sz - 0.15); // its arms
  }
  // racks: quarrels on the east wall, tools on the north, parts on the west; drawings pinned up
  {
    const rx = R.maxX - 0.3;
    block(inside, rx - 0.05, rx + 0.3, FLOOR, FLOOR + 0.08, 14.6, 17.6, TIMBER_DARK);
    block(inside, rx - 0.05, rx + 0.3, FLOOR + 1.05, FLOOR + 1.12, 14.6, 17.6, TIMBER_DARK);
    for (const z of [14.65, 17.55]) block(inside, rx - 0.05, rx + 0.3, FLOOR, FLOOR + 1.3, z - 0.04, z + 0.04, TIMBER);
    for (let i = 0; i < 22; i++) {
      const z = 14.8 + i * 0.125;
      stick(inside, [rx + 0.12, FLOOR + 0.06, z], [rx + 0.02 + (i % 3) * 0.03, FLOOR + 1.22, z + 0.02], 0.022, i % 4 ? TIMBER_PALE : 0x9a8a6a, 3);
    }
    rect(things, rx - 0.08, R.maxX, 14.55, 17.65);
    // the tool board east of the doorway
    const tz = R.maxZ - 0.06;
    block(inside, -111.3, -108.3, FLOOR + 0.9, FLOOR + 2.0, tz - 0.04, tz + 0.02, TIMBER);
    for (let i = 0; i < 7; i++) {
      const x = -111.05 + i * 0.42;
      stick(inside, [x, FLOOR + 1.85, tz - 0.08], [x, FLOOR + 1.85, tz], 0.03, TIMBER_DARK, 3); // its peg
      const kind = i % 3;
      if (kind === 0) {
        stick(inside, [x, FLOOR + 1.82, tz - 0.1], [x, FLOOR + 1.35, tz - 0.1], 0.04, TIMBER_PALE);
        block(inside, x - 0.09, x + 0.09, FLOOR + 1.28, FLOOR + 1.38, tz - 0.14, tz - 0.06, IRON); // a hammer
      } else if (kind === 1) {
        block(inside, x - 0.12, x + 0.12, FLOOR + 1.25, FLOOR + 1.8, tz - 0.1, tz - 0.09, IRON_LIGHT); // a saw's blade...
        block(inside, x - 0.05, x + 0.05, FLOOR + 1.75, FLOOR + 1.9, tz - 0.12, tz - 0.08, TIMBER); // ...and its grip
      } else {
        stick(inside, [x - 0.04, FLOOR + 1.83, tz - 0.1], [x - 0.08, FLOOR + 1.2, tz - 0.1], 0.025, IRON); // tongs
        stick(inside, [x + 0.04, FLOOR + 1.83, tz - 0.1], [x + 0.08, FLOOR + 1.2, tz - 0.1], 0.025, IRON);
      }
    }
    rect(things, -111.3, -108.3, R.maxZ - 0.2, R.maxZ);
    // the parts shelf on the west wall, south of the forge
    const sx = R.minX + 0.2;
    for (const y of [FLOOR + 0.5, FLOOR + 1.1, FLOOR + 1.7]) {
      block(inside, R.minX, sx + 0.2, y - 0.04, y, 14.2, 17.2, TIMBER);
      // (the parts stand at its back, within a quarter of a pace of the wall, where the room never lets the eye)
      for (let i = 0; i < 4; i++) piece(inside, new THREE.CylinderGeometry(0.08 + (i % 2) * 0.05, 0.08 + (i % 2) * 0.05, 0.04, 8), i % 2 ? IRON : IRON_LIGHT, { x: R.minX + 0.1, y: y + 0.08 + (i % 2) * 0.03, z: 14.6 + i * 0.7, rx: Math.PI / 2 });
    }
    for (const z of [14.2, 17.2]) block(inside, R.minX, sx + 0.2, FLOOR, FLOOR + 1.75, z - 0.03, z + 0.03, TIMBER_DARK);
    rect(things, R.minX, sx + 0.25, 14.15, 17.25);
    // drawings: engines on parchment, pinned to the walls
    const drawing = (x0, x1, y0, y1, z0, z1, k) => {
      block(inside, x0, x1, y0, y1, z0, z1, PARCHMENT, { tint: (x, y, z, ny, c) => c.setHex(PARCHMENT).multiplyScalar(0.92 + k * 0.03) });
      // a few lines of ink: a frame, an arm, a wheel's spokes
      const across = x1 - x0 > z1 - z0;
      const w = across ? x1 - x0 : z1 - z0;
      const inset = across ? (z0 + z1) / 2 + (z1 > R.maxZ - 0.1 ? -0.004 : 0.004) : (x0 + x1) / 2 + (x1 > R.maxX - 0.1 ? -0.004 : 0.004);
      for (let i = 0; i < 4; i++) {
        const u0 = 0.15 + ((i * 37 + k * 11) % 50) / 100;
        const u1 = Math.min(0.9, u0 + 0.25);
        const v = y0 + (y1 - y0) * (0.25 + i * 0.16);
        if (across) block(inside, x0 + w * u0, x0 + w * u1, v, v + 0.012, inset - 0.002, inset + 0.002, INK);
        else block(inside, inset - 0.002, inset + 0.002, v, v + 0.012, z0 + w * u0, z0 + w * u1, INK);
      }
    };
    drawing(-107.4, -106.4, FLOOR + 1.45, FLOOR + 2.15, R.maxZ - 0.015, R.maxZ, 1);
    drawing(-106.2, -105.4, FLOOR + 1.6, FLOOR + 2.2, R.maxZ - 0.015, R.maxZ, 2);
    drawing(-104.9, -103.7, FLOOR + 1.4, FLOOR + 2.25, R.maxZ - 0.015, R.maxZ, 3);
    drawing(R.maxX - 0.015, R.maxX, FLOOR + 1.5, FLOOR + 2.2, 19.75, 20.45, 4);
    drawing(R.maxX - 0.015, R.maxX, FLOOR + 1.35, FLOOR + 2.05, 20.65, 21.35, 5);
    drawing(R.minX, R.minX + 0.015, FLOOR + 1.5, FLOOR + 2.1, 8.6, 9.9, 6);
    // the wall lamps (between the posts)
    lamp(R.minX + 0.3, FLOOR + 1.95, 11.5, { out: [1, 0] });
    lamp(R.minX + 0.3, FLOOR + 1.95, 22.8, { out: [1, 0] });
    lamp(R.maxX - 0.3, FLOOR + 1.95, 9.3, { out: [-1, 0] });
    lamp(R.maxX - 0.3, FLOOR + 1.95, 18.3, { out: [-1, 0] });
    lamp(-109.0, FLOOR + 1.95, R.minZ + 0.3, { out: [0, 1] });
    lamp(STAIR_LAMP.x - 0.08, STAIR_LAMP.y + 0.05, STAIR_LAMP.z);
    // a barrel, crates and a stack of timber by the east wall's south end
    piece(inside, new THREE.CylinderGeometry(0.32, 0.32, 0.8, 9), TIMBER, { x: -103.45, y: FLOOR + 0.4, z: 7.5 });
    circle(-103.45, 7.5, 0.36);
    block(inside, -104.6, -103.9, FLOOR, FLOOR + 0.55, 7.2, 7.9, TIMBER_PALE);
    block(inside, -104.5, -104.0, FLOOR + 0.55, FLOOR + 0.95, 7.3, 7.8, TIMBER);
    rect(things, -104.65, -103.85, 7.15, 7.95);
    for (let i = 0; i < 5; i++) block(inside, -106.8 + i * 0.02, -104.9, FLOOR + i * 0.12, FLOOR + 0.11 + i * 0.12, R.maxZ - 0.9 + i * 0.03, R.maxZ - 0.62 + i * 0.03, i % 2 ? TIMBER : TIMBER_PALE);
    rect(things, -106.85, -104.85, R.maxZ - 0.95, R.maxZ - 0.45);
  }

  // ==================== the practice gallery: three shields on posts against a straw stop ====================
  const GALLERY = { line: 14.0, at: 8.3, xs: [-115.4, -112.9, -110.4] };
  {
    // the line a man shoots from, laid in the floor; the straw stop along the south wall
    block(inside, R.minX, -108.2, FLOOR, FLOOR + 0.05, GALLERY.line - 0.06, GALLERY.line + 0.06, TIMBER_DARK);
    for (let i = 0; i < 6; i++) {
      const x = R.minX + 0.6 + i * 1.3;
      block(inside, x - 0.62, x + 0.62, FLOOR, FLOOR + 0.6, R.minZ, R.minZ + 0.55, STRAW, { rough: 0.02, seed: 20 + i, segs: 2, tint: (px, py, pz, ny, c) => c.setHex(STRAW).multiplyScalar(0.85 + 0.12 * ny + (i % 2) * 0.05) });
      block(inside, x - 0.6, x + 0.6, FLOOR + 0.6, FLOOR + 1.2, R.minZ, R.minZ + 0.5, STRAW, { rough: 0.02, seed: 30 + i, segs: 2, tint: (px, py, pz, ny, c) => c.setHex(STRAW).multiplyScalar(0.8 + 0.12 * ny + (i % 2) * 0.06) });
    }
    rect(things, R.minX, R.minX + 7.8, R.minZ, R.minZ + 0.58);
  }
  const targets = [];
  const targetGroups = [];
  GALLERY.xs.forEach((x, i) => {
    const z = GALLERY.at;
    const pivot = new THREE.Group();
    pivot.name = `workshop-target-${i}`;
    pivot.position.set(x, FLOOR, z);
    const b = makeBatch();
    block(b, -0.3, 0.3, 0, 0.08, -0.06, 0.06, TIMBER_DARK); // its cross foot
    block(b, -0.06, 0.06, 0, 0.08, -0.3, 0.3, TIMBER_DARK);
    block(b, -0.06, 0.06, 0.08, 1.3, -0.06, 0.06, TIMBER); // the post
    const shield = new THREE.CylinderGeometry(0.38, 0.38, 0.06, 12);
    shield.rotateX(Math.PI / 2);
    const paints = [[0x8e2a22, 0xd8cfb8], [0x2f4a6e, 0xb08a3a], [0xb08a3a, 0x2a2420]][i];
    piece(b, shield, (px, py, pz, ny, c) => {
      const r = Math.hypot(px, py);
      c.setHex(Math.abs(pz) < 0.02 ? TIMBER_DARK : r < 0.12 ? IRON_LIGHT : r < 0.22 ? paints[1] : paints[0]);
    }, { y: 1.12, z: 0.06 });
    piece(b, new THREE.SphereGeometry(0.07, 6, 4), IRON_LIGHT, { y: 1.12, z: 0.1 }); // its boss
    for (let k = 0; k < 3; k++) stick(b, [(k - 1) * 0.15, 1.0 + k * 0.08, 0.08], [(k - 1) * 0.12, 1.02 + k * 0.08, 0.32], 0.016, TIMBER_PALE, 3); // quarrels stuck in it
    const m = b.build(caveMaterial(), { cast: false }); // (under the ground: the sun casts nothing here)
    m.name = `workshop-target-${i}-mesh`;
    pivot.add(m);
    group.add(pivot);
    targetGroups.push(pivot);
    // the shield, its foot and the quarrels in it: ROUND colliders, not a rect — a rect is a wall to a bolt
    // (arts.js stops a bolt at one, and lets no bolt reach a target through one), so a rect here would keep
    // every art off the very shield it stands for
    circle(x - 0.22, z + 0.1, 0.2);
    circle(x, z + 0.12, 0.22);
    circle(x + 0.22, z + 0.1, 0.2);
    targets.push({ x, y: FLOOR, z, r: 0.22, top: 1.52, kind: 'shield', pivot });
  });

  // ==================== the lever: by the stair's foot, it opens the stone from within ====================
  const LEVER = { x: S.minX - 0.55, y: FLOOR + 1.15, z: R.maxZ - 0.08 };
  block(inside, LEVER.x - 0.12, LEVER.x + 0.12, LEVER.y - 0.2, LEVER.y + 0.2, R.maxZ - 0.05, R.maxZ, IRON); // its plate on the wall
  stick(inside, [LEVER.x + 0.06, LEVER.y + 0.12, R.maxZ - 0.06], [LEVER.x + 0.06, CEIL - 0.2, R.maxZ - 0.06], 0.03, IRON, 4); // the rod up to the stone's works
  const leverPivot = new THREE.Group();
  leverPivot.name = 'workshop-lever';
  leverPivot.position.set(LEVER.x, LEVER.y, LEVER.z);
  {
    const b = makeBatch();
    block(b, -0.03, 0.03, 0, 0.62, -0.03, 0.03, IRON); // the arm, up from its pivot
    block(b, -0.05, 0.05, 0.6, 0.78, -0.05, 0.05, TIMBER_DARK); // its grip
    piece(b, new THREE.CylinderGeometry(0.05, 0.05, 0.1, 6), IRON_LIGHT, { rx: Math.PI / 2 });
    const m = b.build(caveMaterial(), { cast: false });
    m.name = 'workshop-lever-mesh';
    leverPivot.add(m);
  }
  const LEVER_UP = 0.08; // at rest: upright against the wall; pulled, it comes down toward him (-z)
  const LEVER_DOWN = -1.1;
  leverPivot.rotation.x = LEVER_UP;
  group.add(leverPivot);

  const insideMesh = inside.build(caveMaterial());
  insideMesh.name = 'workshop-inside';
  const insideGroup = new THREE.Group();
  insideGroup.name = 'workshop-below';
  insideGroup.add(insideMesh);
  const glowMesh = glowB.build(GLOW, { cast: false, receive: false });
  glowMesh.name = 'workshop-glow';
  insideGroup.add(glowMesh);
  const haloPoints = haloCloud(halos);
  insideGroup.add(haloPoints);
  group.add(insideGroup);

  // ==================== the thicket over the room, and the ring that keeps a man off it ====================
  const thicket = makeBatch();
  const onLand = (x, z) => surfaceHeight(x, z);
  // holly: two dark blobs of leaves, one over the other, and a few berries
  const holly = (x, z, s) => {
    const y = onLand(x, z) - 0.08;
    for (let k = 0; k < 2; k++) {
      const r = s * (0.72 - k * 0.2);
      const geo = new THREE.IcosahedronGeometry(r, 0);
      piece(thicket, geo, (px, py, pz, ny, c) => c.setHex(ny > 0.3 ? HOLLY_LIGHT : HOLLY).multiplyScalar(0.85 + rng() * 0.2), { x: x + (rng() - 0.5) * 0.2, y: y + r * 0.7 + k * s * 0.55, z: z + (rng() - 0.5) * 0.2, ry: rng() * TAU, sy: 1.2 });
    }
    // (berries are little tetrahedra: four faces each, where a box is twelve, and there are hundreds of them)
    for (let k = 0; k < 3; k++) piece(thicket, new THREE.TetrahedronGeometry(0.045), BERRY, { x: x + (rng() - 0.5) * s, y: y + s * (0.5 + rng() * 0.8), z: z + (rng() - 0.5) * s });
  };
  // bramble: a low mound, a few arching canes and blackberries
  const bramble = (x, z, s) => {
    const y = onLand(x, z) - 0.1;
    piece(thicket, new THREE.IcosahedronGeometry(s, 0), (px, py, pz, ny, c) => c.setHex(ny > 0.2 ? BRAMBLE : 0x324a2b).multiplyScalar(0.85 + rng() * 0.2), { x, y: y + s * 0.3, z, ry: rng() * TAU, s: 1, sy: 0.55 });
    for (let k = 0; k < 3; k++) {
      const a = rng() * TAU;
      stick(thicket, [x, y + s * 0.4, z], [x + Math.cos(a) * s * 1.1, y + s * (0.6 + rng() * 0.4), z + Math.sin(a) * s * 1.1], 0.03, CANE, 3, true);
    }
    for (let k = 0; k < 3; k++) piece(thicket, new THREE.TetrahedronGeometry(0.05), BLACKBERRY, { x: x + (rng() - 0.5) * s, y: y + s * 0.55, z: z + (rng() - 0.5) * s });
  };
  // a mound of bramble and no more: the thicket's floor between the bushes (one shape each)
  const mound = (x, z, s) =>
    piece(thicket, new THREE.IcosahedronGeometry(s, 0), (px, py, pz, ny, c) => c.setHex(ny > 0.35 ? BRAMBLE : 0x2f4527).multiplyScalar(0.8 + rng() * 0.25), { x, y: onLand(x, z) - 0.12 + s * 0.22, z, ry: rng() * TAU, sy: 0.5 });
  const boulder = (x, z, s) => rock(thicket, rng, x, onLand(x, z) + s * 0.25, z, s * 1.1, s * 0.7, s * 0.95, { moss: 0.4 });
  // the fallen trunk: along the ring's south side, over its circles there
  const trunk = { x0: -116.6, x1: -110.2, z: W.ring.reduce((m, p) => Math.min(m, p[1]), Infinity) };
  {
    const len = trunk.x1 - trunk.x0;
    const geo = new THREE.CylinderGeometry(0.42, 0.5, len, 7, 1);
    geo.rotateZ(Math.PI / 2);
    const y = Math.max(onLand(trunk.x0, trunk.z), onLand(trunk.x1, trunk.z)) + 0.25;
    piece(thicket, geo, (px, py, pz, ny, c) => c.setHex(ny > 0.75 ? MOSS_DARK : BARK).multiplyScalar(0.85 + 0.15 * ny), { x: (trunk.x0 + trunk.x1) / 2, y, z: trunk.z });
    piece(thicket, new THREE.CylinderGeometry(0.1, 0.18, 1.2, 5), BARK, { x: trunk.x0 + 1.4, y: y + 0.6, z: trunk.z + 0.2, rx: -0.5, rz: 0.3 }); // a snag of a branch
    piece(thicket, new THREE.CircleGeometry(0.42, 7), 0xb79a72, { x: trunk.x1 + 0.005, y, z: trunk.z, ry: Math.PI / 2 }); // its broken end, pale
  }
  const inOutcrop = (x, z) => x > O.minX - 0.3 && x < O.maxX + 0.3 && z > O.minZ - 0.3;
  const inThicket = (x, z) => x > W.thicket.minX && x < W.thicket.maxX && z > W.thicket.minZ && z < W.thicket.maxZ;
  const ring = W.ring;
  // is (x, z) within the ring (the room's side of it)? (the ring is closed by the line across the stone)
  const withinRing = (x, z) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, zi] = ring[i];
      const [xj, zj] = ring[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };
  ring.forEach(([x, z], i) => {
    things.push({ x, z, r: 0.5 }); // the ring's own circle (layout.js): it keeps a man off the ground over the room
    if (inOutcrop(x, z)) return; // (the outcrop's rock stands over these)
    if (z === trunk.z && x > trunk.x0 - 0.2 && x < trunk.x1 + 0.2) return; // (the trunk lies over these)
    const h = (Math.sin(i * 91.7) * 43758.5453) % 1;
    const k = h < 0 ? h + 1 : h;
    // each dressed a little off the line, so that no row shows (its collider stays on the line: the bush is over it)
    const dx = (rng() - 0.5) * 0.5;
    const dz = (rng() - 0.5) * 0.5;
    if (k < 0.5) holly(x + dx, z + dz, 0.9 + k * 0.5);
    else if (k < 0.86) bramble(x + dx, z + dz, 0.85 + k * 0.3);
    else boulder(x + dx, z + dz, 0.6 + k * 0.25);
  });
  // THE THICKET'S EDGE: a second line of plain colliders (r 0.5, every 0.8) along the glade's side of the thicket,
  // 0.8 outside the glade, either side of the outcrop and down the thicket's sides to the ring's corners, so that
  // the thicket between it and the ring is shut in. Why: the realm's bound puts a man found outside every piece
  // on the NEAREST piece's edge — the room's and the stair's too (they are pieces, under the ground) — and a Storm
  // Step's blink sets him down 7.5 on, wherever nothing solid stood in its way. Blinked from the glade's edge into
  // the thicket short of the ring, he was nearer the room's piece (or the stair's) than the glade's, and the bound
  // put him down INSIDE the workshop, through its ceiling or the outcrop's rock: a sweep of blinks from the glade
  // found ten thousand such. Behind this line no blink from the glade or its path ends nearer anything under the
  // ground than the glade (scripts/bench/workshop.node.mjs sweeps them all).
  const edgeZ = W.glade.z - W.glade.hz - 0.8;
  const top = R.maxZ + R.wall + 0.8; // the ring's line beyond the room's far wall, and its two ends (layout.js)
  const ringW = R.minX - R.wall - 0.8;
  const ringE = R.maxX + R.wall + 0.8;
  const edges = [
    [[ringW, top], [W.thicket.minX + 0.5, top], [W.thicket.minX + 0.5, edgeZ], [O.minX - 0.3, edgeZ]], // west of the outcrop
    [[O.maxX + 0.3, edgeZ], [W.thicket.maxX - 0.5, edgeZ], [W.thicket.maxX - 0.5, top], [ringE, top]], // east of it
  ];
  const onRing = (x, z) => ring.some(([rx, rz]) => Math.hypot(rx - x, rz - z) < 1e-6);
  for (const line of edges) {
    const pts = [];
    for (let i = 0; i < line.length - 1; i++) {
      const [ax, az] = line[i];
      const [bx, bz] = line[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.8 - 1e-9));
      for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    pts.push(line[line.length - 1]);
    for (const [x, z] of pts) {
      if (onRing(x, z)) continue; // (the ring's own corner: a collider already)
      things.push({ x, z, r: 0.5 });
      const h = (Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
      const k = h < 0 ? h + 1 : h;
      const dx = (rng() - 0.5) * 0.5;
      const dz = (rng() - 0.5) * 0.5;
      if (k < 0.45) holly(x + dx, z + dz, 0.9 + k * 0.5);
      else if (k < 0.88) bramble(x + dx, z + dz, 0.85 + k * 0.3);
      else boulder(x + dx, z + dz, 0.6 + k * 0.25);
    }
  }
  // ...the thicket within it, over the room and the covered passage: a floor of bramble mounds with bushes among
  // them, on a jittered grid (none in a row)
  for (let gx = R.minX - 0.6; gx < R.maxX + 0.6; gx += 1.5) {
    for (let gz = R.minZ - 0.6; gz < S.cover + 0.2; gz += 1.5) {
      const x = gx + (rng() - 0.5) * 1.1;
      const z = gz + (rng() - 0.5) * 1.1;
      const pick = rng();
      if (inOutcrop(x, z) || !withinRing(x, z)) continue;
      if (pick < 0.7) mound(x, z, 0.7 + rng() * 0.5);
      else if (pick < 0.88) bramble(x, z, 0.7 + rng() * 0.35);
      else holly(x, z, 0.7 + rng() * 0.3);
    }
  }
  // ...and out past it, here and there, as far as the thicket's own ground goes: the edge is not a line
  ring.forEach(([x, z], i) => {
    if (i % 2) return;
    const [ax, az] = ring[Math.max(0, i - 1)];
    const [bx, bz] = ring[Math.min(ring.length - 1, i + 1)];
    const tl = Math.hypot(bx - ax, bz - az) || 1;
    let nx = (bz - az) / tl;
    let nz = -(bx - ax) / tl;
    if (withinRing(x + nx * 0.3, z + nz * 0.3)) {
      nx = -nx;
      nz = -nz;
    }
    const out = 0.7 + rng() * 0.9;
    const px = x + nx * out + (rng() - 0.5) * 0.6;
    const pz = z + nz * out + (rng() - 0.5) * 0.6;
    const size = 0.55 + rng() * 0.45;
    if (inOutcrop(px, pz) || !inThicket(px, pz) || rng() < 0.3) return;
    mound(px, pz, size);
  });
  for (const [x, z, s] of [[-108.2, 12.1, 0.8], [-114.9, 18.6, 0.7], [-105.1, 23.8, 0.65]]) boulder(x, z, s);
  const thicketMesh = thicket.build(OUT);
  thicketMesh.name = 'workshop-thicket';
  group.add(thicketMesh);

  // ==================== the earth over the room and the covered passage: the eye's guard ====================
  // (interiors.md F12: the camera's floor is the walked land, carved out here, so without these the eye of a man
  // standing beside the patch dips under the turf.) A grid of boxes 2 x 2, each from the room's ceiling up to its
  // own highest drawn land + 0.2 (a drawn facet reaches up to 1.4 from where it stands).
  const earth = [];
  {
    const minX = RX0;
    const maxX = RX1;
    for (let x = minX; x < maxX - 1e-6; x += 2) {
      for (let z = RZ0; z < S.cover - 1e-6; z += 2) {
        const x1 = Math.min(maxX, x + 2);
        const z1 = Math.min(S.cover, z + 2);
        // over the passage only within its walls (the rest of that strip is the outcrop's own boxes)
        if (z >= RZ1 - 1e-6 && (x1 <= WALL_X0 || x >= WALL_X1)) continue;
        const bx0 = z >= RZ1 - 1e-6 ? Math.max(x, WALL_X0) : x;
        const bx1 = z >= RZ1 - 1e-6 ? Math.min(x1, WALL_X1) : x1;
        let top = -Infinity;
        for (let px = bx0 - 1.4; px <= bx1 + 1.4 + 1e-9; px += 0.25) {
          for (let pz = z - 1.4; pz <= z1 + 1.4 + 1e-9; pz += 0.25) top = Math.max(top, landHeight(px, pz));
        }
        earth.push({ minX: bx0, maxX: bx1, minY: CEIL, maxY: top + 0.2, minZ: z, maxZ: z1 });
      }
    }
  }
  boxes.push(...earth);

  // ==================== into the world: floors, rooms, the eye's boxes, colliders ====================
  const STEP = insides.STEP ?? 0.45;
  insides.ramp({ minX: S.minX, maxX: S.maxX, minZ: S.minZ, maxZ: S.maxZ, axis: 'z', y0: S.y0, y1: S.y1 });
  // THE RISERS: the treads are solid from under them. The ramp is found from a man's feet, within a step
  // (floors.js), and the ground a man walks on under the stair is the room's floor, 4 m down (terrain.js
  // carves it so). A rush or a blink that takes him up the stair by more than a step in one go (a Flash Step
  // at 60 frames a second rises 0.58 a frame here; a Storm Step, all of it at once) leaves the ramp out of
  // his reach and sets him on that floor: in the rock under the treads. So across the passage every 0.3 there
  // is a riser, felt only by feet more than a step under the ramp there (floors.js reaches: a collider's y1
  // stands 0.3 over the highest feet it stops). A man ON the stair never feels one: within his girth of it his
  // feet are no more than 0.24 under the ramp there. A rush up the stair is spent against the first one it
  // meets, the ramp still in reach before it, and goes on the next frame; a Storm Step up it stops short of
  // the first; a bolt loosed up the stair ends in the treads. Down the stair nothing is felt.
  const RISER_EVERY = 0.3; // (no more than 0.4: the ramp before a riser must be in reach of feet it stops)
  const risers = [];
  for (let z = S.minZ + RISER_EVERY; z < S.maxZ - 0.1; z += RISER_EVERY) {
    risers.push({ minX: S.minX, maxX: S.maxX, minZ: z - 0.05, maxZ: z + 0.05, y0: FLOOR - 1, y1: rampAt(z) - STEP + 0.3 });
  }
  const roomLight = { x: ROOM_LAMP.x, y: ROOM_LAMP.y, z: ROOM_LAMP.z, intensity: 13, color: 0xffcf9a, distance: 22 };
  const stairLight = { x: STAIR_LAMP.x - 0.35, y: STAIR_LAMP.y + 0.1, z: STAIR_LAMP.z, intensity: 6, color: 0xffc890, distance: 9 };
  const workshopRoom = insides.addRoom({ id: 'workshop', minX: R.minX, maxX: R.maxX, minZ: R.minZ, maxZ: R.maxZ, ceilY: CEIL - 0.25, dist: 3.0, light: roomLight });
  const stairRooms = PASSAGE.map((P) => insides.addRoom({ id: P.id, minX: S.minX, maxX: S.maxX, minZ: P.minZ, maxZ: P.maxZ, ceilY: P.ceil - 0.25, dist: 2.6, light: stairLight }));
  insides.addBoxes(boxes);
  for (const c of things) colliders.push(c);
  for (const c of risers) colliders.push(c);
  const swing = createSwing({
    part: stoneGroup,
    move: moveStone,
    seconds: 2.6,
    ease: jerky,
    shutBox: stoneBox,
    passAt: 0.9, // (it sinks: by 0.9 its top is under a man's ankle)
    sweep: rectSweep(DOOR),
    floorY: SILL,
    sightBox: stoneSight,
    colliders,
    boxes: insides.boxes,
    sounds: {
      start: (dir, vol) => sound?.grind?.(vol, 2.6),
      end: (dir, vol) => sound?.art?.('thud', dir === 'close' ? vol : vol * 0.6),
    },
    // On horseback, or with the plough in his hands, he gets down at the stone, as at Dame Idonea's door and Lady
    // Basilia's gate: the open doorway is held to him. (Without it he rode in, his head through the rock of its
    // lintel, and down the stair into the room.)
    riderBar: true,
  });
  for (const c of walls) colliders.push(c);

  // ==================== the stone's rules ====================
  // It shuts again by itself: 2 s after a man who came in from outside has gone down past the threshold (his
  // feet a step under the sill), or once it has stood open 25 s with him more than 6 off; never on a man in its
  // way (it tries again a second later). The lever opens it from within; nothing shuts it but those rules.
  let man = null; // the last player update() saw
  let cameFrom = null; // 'outside' | 'inside': where he was when it began to open
  let downFor = 0;
  let awayFor = 0;
  let retry = 0;
  let puff = 0;
  let pulled = -1; // the lever's pull: seconds since it began, or -1
  const posOf = (p) => (p ? p.pos ?? p : null);
  const outsideFace = (p) => p.z > DOOR.maxZ;
  // Gone down: his feet a step under the sill, inside the workshop's walls: on the stair, or anywhere in the room.
  // (Counted on the stair's line alone, a man who went on to the great bench or the lever left it in under 2 s,
  // and the stone stood open ~25 s more.) insideWalls is made further down, with what the glue is given; this is
  // read only as he goes.
  const belowSill = (p) => p.y !== undefined && p.y < SILL - STEP && insideWalls(p.x, p.z, p.y);
  function openStone(from) {
    const p = posOf(from ?? man);
    if (swing.state === 'shut' || swing.state === 'closing') cameFrom = p && outsideFace(p) ? 'outside' : 'inside';
    downFor = 0;
    awayFor = 0;
    return swing.open();
  }
  function closeStone(who) {
    const r = swing.close(who);
    if (r === 'in-the-way') retry = 1;
    return r;
  }

  // ---- the E spots ----
  // The stone offers E only to a man the GLUE has turned it on for (one shown it): `off` is the glue's wish
  // and the stone's own rule together — shut, and he outside its face.
  let glueOff = true;
  const stoneSpot = {
    id: 'workshop-stone',
    label: 'knock on the stone',
    x: ST.x,
    y: SILL,
    z: ST.z + 0.6,
    radius: 1.6,
    raise: 1.9,
    get off() {
      const p = posOf(man);
      return glueOff || swing.state !== 'shut' || (p !== null && !outsideFace(p));
    },
    set off(v) {
      glueOff = !!v;
    },
  };
  const leverSpot = {
    id: 'workshop-lever',
    label: 'pull the lever',
    x: LEVER.x,
    y: FLOOR,
    z: LEVER.z - 0.55,
    radius: 1.4,
    raise: 1.6,
    room: 'workshop',
    get off() {
      return swing.isOpen() || pulled >= 0;
    },
    act() {
      if (swing.isOpen() || pulled >= 0) return false;
      pulled = 0;
      openStone(man);
      return true;
    },
  };

  // ---- where things are, for the glue ----
  const inGlade = (x, z, pad = 0) => {
    const g = W.glade;
    return Math.abs(x - g.x) < g.hx + pad && Math.abs(z - g.z) < g.hz + pad;
  };
  const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
  const UNDER = [
    { minX: R.minX, maxX: R.maxX, minZ: R.minZ, maxZ: R.maxZ, top: CEIL },
    ...PASSAGE.map((P) => ({ minX: S.minX, maxX: S.maxX, minZ: P.minZ, maxZ: P.maxZ, top: P.ceil })),
    { ...DOOR, top: LINTEL },
  ];
  // is a point inside the workshop's walls (the room, the passage, the doorway)? y left out: in plan only
  const insideWalls = (x, z, y) => UNDER.some((u) => inRect(u, x, z) && (y === undefined || y < u.top));
  const within = (x, z, y, pad = 0) => inGlade(x, z, pad) || inRect(O, x, z, pad) || UNDER.some((u) => inRect(u, x, z, pad) && (y === undefined || y < u.top + 0.5));

  // ---- what is drawn, as he goes ----
  // By where he is (the eye is held with him: in the room, in the passage, or out of doors), so that no more
  // than the budget's draw calls are ever in view (DESIGN §6: 14, the shadow pass counted in):
  //   out of doors  the glade within 45 of his post; the rock and the thicket within 170; the stone, but not
  //                 once it is down (it is under the turf then); and what is below as far as it is seen
  //                 through the open stone, within 30 of it
  //   below         all that is below, with the lever and the targets (seen only from within: never through
  //                 the stone); the rock (the doorway's jambs are seen from within) and the stone; the glade
  //                 only from the passage while the stone is open (out of the doorway); never the thicket
  //                 (it is over his head)
  const PASSAGE_UNDER = UNDER.slice(1, 1 + PASSAGE.length);
  function show(p) {
    if (!p) return;
    const shut = swing.state === 'shut';
    const room = p.y !== undefined && p.y < CEIL && inRect(R, p.x, p.z, 0.5);
    const passage = p.y !== undefined && PASSAGE_UNDER.some((u) => inRect(u, p.x, p.z) && p.y < u.top);
    const below = room || passage;
    const doorway = !below && inRect(DOOR, p.x, p.z) && p.y !== undefined && p.y < LINTEL;
    const far = Math.hypot(p.x - W.glade.x, p.z - W.glade.z) > 170;
    insideGroup.visible = below || doorway || (!shut && Math.hypot(p.x - ST.x, p.z - ST.z) < 30);
    leverPivot.visible = below;
    for (const t of targetGroups) t.visible = below;
    gladeMesh.visible = Math.hypot(p.x - POST.x, p.z - POST.z) < 45 && !room && !(passage && shut);
    outcropMesh.visible = !far;
    stoneGroup.visible = !far && swing.state !== 'open';
    thicketMesh.visible = !far && !below;
  }

  let flicker = 0;
  function update(dt, player) {
    if (player !== undefined) man = player;
    const p = posOf(man);
    swing.update(dt, man);
    // the rules that shut it
    if (swing.state === 'open' && p) {
      if (outsideFace(p)) cameFrom = 'outside';
      const down = cameFrom === 'outside' && belowSill(p);
      downFor = down ? downFor + dt : 0;
      const away = Math.hypot(p.x - ST.x, p.z - ST.z) > 6;
      awayFor = away ? awayFor + dt : 0;
      if (retry > 0) retry -= dt;
      else if (downFor >= 2 || awayFor >= 25) closeStone(man);
    } else if (swing.state === 'shut') {
      cameFrom = null;
      downFor = awayFor = 0;
    }
    // dust off its edges while it grinds
    if (swing.state === 'opening' || swing.state === 'closing') {
      puff -= dt;
      if (puff <= 0) {
        puff = 0.2 + Math.random() * 0.25;
        const side = Math.random() < 0.5 ? -1 : 1;
        fx?.dust?.(ST.x + side * (ST.width / 2 - 0.1), SILL, ST.z + 0.08, 3, 0.45, 0.55);
      }
    }
    // the lever: down in a third of a second, back up over a second and a half
    if (pulled >= 0) {
      pulled += dt;
      const k = pulled < 0.3 ? pulled / 0.3 : Math.max(0, 1 - (pulled - 0.6) / 1.5);
      leverPivot.rotation.x = LEVER_UP + (LEVER_DOWN - LEVER_UP) * Math.min(1, k);
      if (pulled > 2.1) {
        pulled = -1;
        leverPivot.rotation.x = LEVER_UP;
      }
    }
    // the forge and the lamps breathe
    flicker += dt;
    if (insideGroup.visible) GLOW.color.setScalar(0.9 + 0.1 * Math.sin(flicker * 7.3) * Math.sin(flicker * 2.9 + 1));
    show(p);
  }

  const stone = {
    spot: stoneSpot,
    // the middle of its face at its foot (the knock lands on it 1.16–1.21 over a man's feet)
    face: { x: ST.x, y: SILL, z: ST.z, facing: ST.facing, width: ST.width, height: ST.height },
    knockAt: { x: ST.knockAt.x, z: ST.knockAt.z, facing: ST.knockAt.facing }, // the player: 0.40 out, the face's middle 0.47 to his right
    master: { x: ST.x - 0.105, z: ST.z + 0.42, facing: Math.PI }, // Master Gervase's own knock (STATIONS.gervase.knock)
    state: () => swing.state,
    open: (from) => openStone(from),
    close: (who) => closeStone(who === undefined ? man : who),
    shownOnly: true,
  };

  show(posOf(man));
  return {
    id: 'workshop',
    // what hangs low over a man walking under it (player.js `overheads`): the room's ceiling, the passage's three
    // roofs and the doorway's head under the stone (1.7: a tall man, or a tall hat, stoops to it)
    overhead: UNDER.map((u) => ({ minX: u.minX, maxX: u.maxX, minZ: u.minZ, maxZ: u.maxZ, top: u.top })),
    group,
    post,
    bench: { x: BENCH.x, y: FLOOR, z: BENCH.z, facing: BENCH.facing, radius: 1.9 },
    targets,
    ceremony: { x: W.ceremony.x, z: W.ceremony.z, facing: W.ceremony.facing, side: W.ceremony.side },
    spots: [stoneSpot, leverSpot],
    rooms: [workshopRoom, ...stairRooms],
    within,
    inside: insideWalls,
    update,
    stone,
    // for the benches (scripts/bench/workshop.node.mjs and the picture bench): what it is made of
    parts: {
      FLOOR,
      CEIL,
      ROOF,
      SILL,
      LINTEL,
      SINK,
      STEPS,
      RISE,
      RUN,
      DOOR,
      PASSAGE,
      GALLERY,
      LEVER,
      swing,
      boxes,
      earth,
      things,
      risers,
      walls,
      meshes: { glade: gladeMesh, outcrop: outcropMesh, stone: stoneGroup, inside: insideMesh, glow: glowMesh, halos: haloPoints, thicket: thicketMesh, lever: leverPivot, targets: targetGroups },
      lights: { room: roomLight, stair: stairLight },
    },
  };
}
