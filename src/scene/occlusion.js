import { smoothstep } from './meshUtils.js';
import * as THREE from 'three';

// The dark that gathers where things meet the ground — ambient occlusion,
// painted ONCE into vertex colours as the world is built: no light, no pass,
// nothing a frame. The sky's fill light reaches a wall's foot, the ground by
// it and the grass under a tree less than it reaches open ground, and the
// shadow map knows nothing of that (it is the sun's alone, and gone by dusk).
// Two halves:
//
//   shadeContact(roots, groundAt)   things standing on the ground: each vertex
//     of every vertex-coloured mesh darkened by how near it is to the ground
//     beneath it (a wall's foot, a trunk's, a barrel's). Baked into the mesh's
//     own colours, so it travels with it: a door that swings, a pell that
//     rocks, keep it where it belongs.
//   shadeGround(terrain, shapes)    the ground by them: each facet of the land
//     darkened by how near it lies to a wall, a trunk, a stone, or under a
//     tree's crown. Per facet, as the land is coloured.
//
// Neither changes a shape, a collider or a stream of chance; both only
// multiply colours. They are called by world.js once the world is built.

// ---------- things on the ground ----------

const CONTACT = {
  reach: 1.0, // how high above the ground the dark reaches
  depth: 0.5, // how dark it is at the ground itself (0 none, 1 black)
};
// meshes that are not things standing on the ground: the land's own grass, flowers
// and undergrowth (lit as if flat, and everywhere), and the backdrop forest far off
const NOT_A_THING = /grass|meadow|flower|undergrowth|forest|terrain/;

const done = new WeakSet(); // a geometry is darkened once, however many meshes share it
const IDENTITY = new THREE.Matrix4();

// Most of what is searched stands well above the ground (crowns, roofs): a point is first asked of a coarse
// table of the highest ground about it, and only one within reach of that is asked of the ground itself.
const TOP_CELL = 2; // the table's cells, a side
const TOP_SLACK = 0.45; // how much higher than its corners and middle the ground in a cell may rise

// roots: Object3Ds (each searched); groundAt(x, z, y): the height of the ground or floor under (x, y, z)
// (asked with y = Infinity for the highest floor at (x, z), whatever stands over it)
export function shadeContact(roots, groundAt, { reach = CONTACT.reach, depth = CONTACT.depth } = {}) {
  const v = new THREE.Vector3();
  const tops = new Map();
  const topAt = (x, z) => {
    const i = Math.floor(x / TOP_CELL);
    const j = Math.floor(z / TOP_CELL);
    const key = i * 100003 + j;
    let top = tops.get(key);
    if (top === undefined) {
      const x0 = i * TOP_CELL;
      const z0 = j * TOP_CELL;
      top = groundAt(x0 + TOP_CELL / 2, z0 + TOP_CELL / 2, Infinity);
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) top = Math.max(top, groundAt(x0 + a * TOP_CELL, z0 + b * TOP_CELL, Infinity));
      tops.set(key, (top += TOP_SLACK));
    }
    return top;
  };
  let vertices = 0;
  for (const root of roots) {
    if (!root) continue;
    root.updateWorldMatrix(true, true);
    root.traverse((m) => {
      if (!m.isMesh || m.isSkinnedMesh || !m.material?.isMeshLambertMaterial || !m.material.vertexColors) return;
      if (NOT_A_THING.test(m.name)) return;
      const geo = m.geometry;
      const colour = geo.attributes.color;
      if (!colour || done.has(geo) || !(colour.array instanceof Float32Array)) return;
      done.add(geo);
      const pos = geo.attributes.position;
      const c = colour.array;
      const placed = !m.matrixWorld.equals(IDENTITY); // (the woods are built where they stand: nothing to carry)
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        if (placed) v.applyMatrix4(m.matrixWorld);
        if (v.y >= topAt(v.x, v.z) + reach) continue;
        const h = v.y - groundAt(v.x, v.z, v.y);
        if (h >= reach) continue;
        const t = 1 - Math.max(0, h) / reach;
        const k = 1 - depth * t * t;
        c[i * 3] *= k;
        c[i * 3 + 1] *= k;
        c[i * 3 + 2] *= k;
      }
      colour.needsUpdate = true;
      vertices += pos.count;
    });
  }
  return vertices;
}

// ---------- the ground by them ----------

// A shape is one of the world's colliders — a circle { x, z, r }, an upright
// rect { minX, maxX, minZ, maxZ } or a turned one { x, z, halfX, halfZ, cos,
// sin } — or a crown { x, z, r, crown: true }: the ground under a tree's
// leaves. How far the dark spreads from each and how deep it is:
const GROUND = {
  wall: { spread: 1.7, depth: 0.38 }, // a house, a hovel's wall (a rect)
  post: { spread: 0.75, depth: 0.28 }, // a trunk, a stone, a post (a circle: spread grows with it)
  crown: { depth: 0.26 }, //              under a tree's leaves, thinning to its edge
  least: 0.55, //                        no facet darker than this, however much stands about it
};
const CELL = 4; // the grid the shapes are sorted into, to find those near a facet

// how far (x, z) lies outside a shape (negative within it)
function gap(s, x, z) {
  if (s.r !== undefined) return Math.hypot(x - s.x, z - s.z) - s.r;
  if (s.minX !== undefined) {
    const dx = Math.max(s.minX - x, 0, x - s.maxX);
    const dz = Math.max(s.minZ - z, 0, z - s.maxZ);
    return dx || dz ? Math.hypot(dx, dz) : -Math.min(x - s.minX, s.maxX - x, z - s.minZ, s.maxZ - z);
  }
  const ox = x - s.x;
  const oz = z - s.z;
  const u = Math.abs(ox * s.cos - oz * s.sin) - s.halfX;
  const w = Math.abs(ox * s.sin + oz * s.cos) - s.halfZ;
  return u > 0 || w > 0 ? Math.hypot(Math.max(u, 0), Math.max(w, 0)) : Math.max(u, w);
}

// how far a shape's dark reaches past its edge, and how dark it is at its edge
function reachOf(s) {
  if (s.crown) return { spread: s.r * 0.35, depth: GROUND.crown.depth, inside: s.r };
  if (s.r !== undefined) {
    const k = Math.min(1, s.r / 0.45); // a small post darkens less than a great trunk
    return { spread: GROUND.post.spread * (0.5 + k * 0.7), depth: GROUND.post.depth * (0.45 + 0.55 * k), inside: 0 };
  }
  return { spread: GROUND.wall.spread, depth: GROUND.wall.depth, inside: 0 };
}

// the rough middle and size of a shape, for sorting it into the grid
function bounds(s) {
  if (s.minX !== undefined) return { x0: s.minX, x1: s.maxX, z0: s.minZ, z1: s.maxZ };
  const half = s.r ?? Math.hypot(s.halfX, s.halfZ);
  return { x0: s.x - half, x1: s.x + half, z0: s.z - half, z1: s.z + half };
}

// terrain: the land's group (its near meshes are shaded; 'terrain-far' is left alone);
// shapes: as above. Returns how many facets were darkened.
export function shadeGround(terrain, shapes) {
  const grid = new Map();
  const key = (i, j) => i * 100003 + j;
  for (const s of shapes) {
    if (!s || s.y0 !== undefined || s.y1 !== undefined) continue; // a collider of one storey only: not the ground's
    if (s.r !== undefined && !(s.r > 0.05)) continue;
    const b = bounds(s);
    if (!Number.isFinite(b.x0) || Math.abs(b.x0) > 5000) continue; // parked off the map
    const r = reachOf(s);
    const shape = { s, ...r };
    for (let i = Math.floor((b.x0 - r.spread) / CELL); i <= Math.floor((b.x1 + r.spread) / CELL); i++) {
      for (let j = Math.floor((b.z0 - r.spread) / CELL); j <= Math.floor((b.z1 + r.spread) / CELL); j++) {
        const k = key(i, j);
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(shape);
      }
    }
  }
  let facets = 0;
  terrain.traverse((m) => {
    if (!m.isMesh || m.name === 'terrain-far' || done.has(m.geometry)) return;
    done.add(m.geometry);
    const p = m.geometry.attributes.position.array;
    const c = m.geometry.attributes.color.array;
    for (let f = 0; f < p.length; f += 9) {
      const x = (p[f] + p[f + 3] + p[f + 6]) / 3;
      const z = (p[f + 2] + p[f + 5] + p[f + 8]) / 3;
      const near = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL)));
      if (!near) continue;
      let lit = 1;
      for (const n of near) {
        const g = gap(n.s, x, z);
        if (g >= n.spread) continue;
        // full dark within the shape (or, under a crown, deepest at the trunk), fading to nothing at its reach
        const t = n.inside ? 1 - smoothstep(g, -n.inside, n.spread) : 1 - smoothstep(g, 0, n.spread);
        lit *= 1 - n.depth * t;
      }
      if (lit >= 0.999) continue;
      lit = Math.max(GROUND.least, lit);
      for (let k = f; k < f + 9; k++) c[k] *= lit;
      facets++;
    }
    m.geometry.attributes.color.needsUpdate = true;
  });
  return facets;
}
