import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bakeDeep, tone, hull, makeRng, makeBatch, soup, roughen, tintFaces, tintVerts, setSway, raggedCone, smoothstep, fbm2, hash2, paint } from './meshUtils.js';
import { WOOD_DARK, WOOD, WOOD_PALE, STONE, STONE_DARK, STRAW, IRON, ROPE, LEATHER, INK, box, cyl, boards, footing } from './kit.js';
import { raiseCottage, raiseHouse, houseColliders, turnedRect, WASH, TIMBER } from './cottage.js';
import { span, cone, lump } from './toft.js';
import { createSky } from './sky.js';
import { grassTint } from './terrain.js';
import { withWind, windTime } from './wind.js';
import { daylight } from './daylight.js';
import { openingColour } from './village.js';
import { NORTH, houseToWorld } from './layout.js';
import { createPuffs } from './particles.js';
import { buildHorse, HORSE } from './horse.js';
import { buildMan, createManAnimator } from '../folk/man.js';
import { skinFigure } from '../folk/skin.js';

// Hollin Cross: the horse dealer's yard at the north edge of the market town,
// a walkable place of its own — not a part of Brackenley's world but a scene
// beside it, with its own ground, its own sky and its own life. The player
// comes in by the road from Brackenley at the south edge, between the town's
// last houses, past the old market cross and the great holly it is named for;
// before him the yard opens — the stable on the left, its stalls open to the
// yard, the paddock on the right with horses at grass, the dealer at its gate
// with his tally of prices on a board — and the road goes on north out of the
// yard past a signpost, toward Lake Laney and the Grimfells.
//
//   buildHollin({ clock }) → {
//     scene      its own THREE.Scene (render it in place of the village's while he is here)
//     sky        createSky(scene, clock): the same sky that keeps the hour, lighting this scene
//     spawn      { x, z, facing } where he arrives from Brackenley (on the road at the south edge, facing in)
//     bound      { x, z, r } the walkable circle
//     groundAt   (x, z) → the ground's height (gentle: nowhere steeper than ~0.1 within the bound)
//     colliders  the player's collider shapes: circles { x, z, r } and turned rects (cottage.js turnedRect)
//     spots      [{ id, label, x, z, radius }]: 'dealer' · 'north-road' (the signpost) · 'south-road' (the way home)
//     dealer     { group, head, x, z, facing, update(dt, playerPos), nod(), speaking(on), anim }
//     horses     every horse here (horse.js): { group, update(dt), hold(pose), grazing, where }
//     sight      (x, y, z, dx, dy, dz, length) → how much of that line runs clear of the buildings (the camera's guard)
//     marks      named places in the world ({ x, z, facing }) — for a bench, a cut-scene, a waymark
//     update     (dt, playerPos, camera): horses, dealer, sky, wind, the hearths' smoke, the windows after dark
//   }
// Everything is in world units and the world's own axes: north lies where the
// sky puts it (layout.js NORTH), so the sun stands over the town at noon and
// the road north runs toward the fells under the pole star.
//
// The place is laid out on its own map (x east, z south, so north is -z) and
// carried into the world by one turn (MAP_TURN); toWorld / toMap go between.

// ---------- the map and the world ----------

// a group turned this far about the upright has its +z to the south and its +x to the east
const MAP_TURN = Math.atan2(-Math.cos(NORTH), -Math.sin(NORTH));
const MC = Math.cos(MAP_TURN);
const MS = Math.sin(MAP_TURN);
const toWorld = (x, z) => ({ x: x * MC + z * MS, z: -x * MS + z * MC });
const toMap = (x, z) => ({ x: x * MC - z * MS, z: x * MS + z * MC });

const BOUND = 26; // the walkable circle about the map's middle (the world's origin)

// The road: in from Brackenley at the south between the town's last houses,
// through the market place and the yard, and away north to wind up into the hills.
const roadX = (z) => 1.1 * Math.sin(z * 0.075 + 0.6) + 7 * smoothstep(-z, 14, 75) - 3 * smoothstep(-z, 70, 150);

// where everything stands, on the map
const STABLE = { x: -12.6, z: -4.4, rotY: Math.PI / 2, length: 8.8, depth: 3.6, eave: 2.2 }; // its front, the stalls' open side, looks east into the yard
const PADDOCK = { x0: 5.2, x1: 17.6, z0: -17.4, z1: -3.6, gate: -7.4, gateW: 2.2 }; // the gate is on its west side, toward the yard
const DEALER = { x: 3.95, z: -5.55, face: -0.62 }; // by the paddock gate, watching the road in
const BOOTH = { x: 3.4, z: -1.3 };
const TROUGH = { x: -8.3, z: -1.7 };
const RAIL = { x: -6.7, z: 3.5 }; // the tie rail, with the mounting block at its south end
const CROSS = { x: -3.3, z: 10.6 };
const HOLLY = { x: -7.4, z: 12.7 };
const SIGN = { x: roadX(-20.5) + 2.0, z: -20.5 };
const SPAWN = { x: roadX(23.6), z: 23.6 };

// ---------- the ground ----------

// The walkable ground: a gentle fall from the town north across the yard, and a long slow swell.
function hMap(x, z) {
  return z * 0.024 + (fbm2(x * 0.045 + 7.3, z * 0.045 - 2.1, 2) - 0.5) * 0.9 + Math.sin(x * 0.6) * Math.cos(z * 0.55) * 0.02;
}

// The land as drawn: the walkable ground, then low hills round about, the town's
// ground staying level to the south, the road keeping a broad vale north into the
// hills, and far off the Grimfells standing up blue to the north.
function landMap(x, z) {
  const h = hMap(x, z);
  const d = Math.hypot(x, z);
  if (d < 30) return h;
  const town = smoothstep(z, 14, 26) * (1 - smoothstep(Math.abs(x), 18, 40)) * (1 - smoothstep(d, 55, 85));
  const vale = z < 10 ? 0.3 + 0.7 * smoothstep(Math.abs(x - roadX(z)), 6, 34) : 1;
  const hills = smoothstep(d, 32, 140) * (2 + 8 * fbm2(x * 0.017 + 40.3, z * 0.017 - 7.1, 3) + 3 * fbm2(x * 0.05 - 3.3, z * 0.05 + 9.1, 2)) * (1 - town * 0.9) * vale;
  const north = smoothstep(-z / d, 0.1, 0.8);
  const fells = smoothstep(d, 230, 380) * (25 + 125 * Math.pow(fbm2(x * 0.0068 - 13.2, z * 0.0068 + 29.6, 3), 1.25)) * (0.2 + 0.8 * north);
  const rim = smoothstep(d, 330, 450) * (12 + 36 * fbm2(x * 0.009 + 3.1, z * 0.009 - 8.8, 2));
  return h + hills + fells + rim;
}

const inPaddock = (x, z, pad = 0) => x > PADDOCK.x0 - pad && x < PADDOCK.x1 + pad && z > PADDOCK.z0 - pad && z < PADDOCK.z1 + pad;

// How bare the ground is, 0 grass … 1 trodden earth: the road, the yard, the market place, the street.
function dirtAt(x, z) {
  const fray = (fbm2(x * 0.5 + 9.1, z * 0.5 + 4.3, 2) - 0.5) * 0.9;
  const d = Math.hypot(x, z);
  const off = Math.abs(x - roadX(z));
  let a = (1 - smoothstep(off + fray, 1.2, 2.5)) * (1 - smoothstep(d, 90, 150));
  // the yard, between the stable and the paddock
  const yard = Math.hypot((x + 2.8) / 8.8, (z + 4.4) / 8.2) + fray * 0.09;
  a = Math.max(a, 1 - smoothstep(yard, 0.8, 1.02));
  // the market place about the cross
  const market = Math.hypot((x + 1.2) / 9.5, (z - 13.2) / 6.6) + fray * 0.09;
  a = Math.max(a, 1 - smoothstep(market, 0.78, 1.0));
  // the street between the town's houses
  if (z > 13) a = Math.max(a, (1 - smoothstep(off + fray, 2.8, 4.4)) * smoothstep(z, 13, 17));
  // worn before the paddock's gate, and round the hay rack within
  a = Math.max(a, 0.85 * (1 - smoothstep(Math.hypot(x - PADDOCK.x0, z - PADDOCK.gate) + fray * 0.6, 1.0, 2.6)));
  a = Math.max(a, 0.7 * (1 - smoothstep(Math.hypot(x - 13.2, z + 14.8) + fray * 0.6, 0.8, 2.0)));
  return Math.min(1, a);
}

const DIRT = new THREE.Color(0x8a7052);
const DIRT_DARK = new THREE.Color(0x6a553d);
const DUST = new THREE.Color(0xa58e6a);
const MUD = new THREE.Color(0x56452f);
const GRAZED = new THREE.Color(0x6f9a42);
const WOODS = new THREE.Color(0x4a6a3a);
const ROCK = new THREE.Color(0x8a8590);
const SNOW = new THREE.Color(0xe6eaee);

function groundColour(x, y, z, out) {
  const d = Math.hypot(x, z);
  grassTint(x, z, out);
  if (inPaddock(x, z)) out.lerp(GRAZED, 0.4);
  out.lerp(WOODS, smoothstep(d, 50, 110) * 0.75);
  if (d > 150) out.lerp(ROCK, smoothstep(y, 40, 110) * 0.85);
  if (d > 200) out.lerp(SNOW, smoothstep(y, 125, 150));
  const dirt = dirtAt(x, z);
  if (dirt > 0) {
    const grit = fbm2(x * 0.7, z * 0.7 + 50, 2);
    const c = _dirt.copy(DIRT).lerp(DIRT_DARK, grit * 0.8).lerp(DUST, (1 - smoothstep(Math.abs(x - roadX(z)), 0.2, 1.4)) * 0.5);
    out.lerp(c, dirt);
  }
  // mud where the horses drink and stand at the rail; earth worn under the stable's eaves
  const mud = Math.max(1 - smoothstep(Math.hypot(x - TROUGH.x, z - TROUGH.z), 1.0, 2.2), 1 - smoothstep(Math.hypot(x - RAIL.x - 1.4, z - RAIL.z), 0.8, 2.0));
  if (mud > 0) out.lerp(MUD, mud * 0.6);
  return out;
}
const _dirt = new THREE.Color();

// The ground's mesh: one-unit-or-so cells over a square about the walkable
// ground, and beyond it rings that grow as they run out to the far fells (a
// square grid's long thin cells would streak the hills). The rings begin inside
// the square and are sunk a hair there, so the fine ground lies over them.
const FINE = 32;
const CELL = 1.2;
const SEGMENTS = 96;
const RINGS = (() => {
  const r = [27];
  let step = 1.5;
  while (r[r.length - 1] < 470) {
    r.push(r[r.length - 1] + step);
    step *= 1.18;
  }
  return r;
})();
const sunk = (r) => 0.09 * (1 - smoothstep(r, 44, 50));

function buildGround() {
  const pos = [];
  const col = [];
  const c = new THREE.Color();
  // one flat colour a triangle, wound to face up
  const tri = (a, b, cc) => {
    const ux = b[0] - a[0];
    const uz = b[2] - a[2];
    const vx = cc[0] - a[0];
    const vz = cc[2] - a[2];
    if (uz * vx - ux * vz < 0) [b, cc] = [cc, b];
    const cx = (a[0] + b[0] + cc[0]) / 3;
    const cz = (a[2] + b[2] + cc[2]) / 3;
    groundColour(cx, (a[1] + b[1] + cc[1]) / 3, cz, c);
    const k = 1 + (hash2(Math.round(cx * 31), Math.round(cz * 31)) - 0.5) * 0.085;
    for (const v of [a, b, cc]) {
      pos.push(v[0], v[1], v[2]);
      col.push(c.r * k, c.g * k, c.b * k);
    }
  };
  // the fine square
  const n = Math.round((FINE * 2) / CELL);
  const grid = [];
  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      let x = -FINE + i * CELL;
      let z = -FINE + j * CELL;
      if (i > 0 && i < n && j > 0 && j < n) {
        x += (hash2(i * 3 + 11, j * 5 + 2) - 0.5) * CELL * 0.55;
        z += (hash2(i * 9 + 4, j * 2 + 17) - 0.5) * CELL * 0.55;
      }
      grid.push([x, landMap(x, z), z]);
    }
  }
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = grid[j * (n + 1) + i];
      const b = grid[j * (n + 1) + i + 1];
      const cc = grid[(j + 1) * (n + 1) + i];
      const d = grid[(j + 1) * (n + 1) + i + 1];
      if (hash2(i * 7 + 3, j * 13 + 1) > 0.5) {
        tri(a, cc, d);
        tri(a, d, b);
      } else {
        tri(a, cc, b);
        tri(b, cc, d);
      }
    }
  }
  // the rings, out to the fells
  const H = RINGS.map((r) => Array.from({ length: SEGMENTS }, (_, k) => {
    const a = (k / SEGMENTS) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    return [x, landMap(x, z) - sunk(r), z];
  }));
  for (let r = 0; r < RINGS.length - 1; r++) {
    for (let k = 0; k < SEGMENTS; k++) {
      const k1 = (k + 1) % SEGMENTS;
      tri(H[r][k], H[r][k1], H[r + 1][k1]);
      tri(H[r][k], H[r + 1][k1], H[r + 1][k]);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  ground.receiveShadow = true;
  ground.name = 'hollin-ground';

  // the drawn ground's own height, for planting far trees on its big facets
  const surface = (x, z) => {
    if (Math.max(Math.abs(x), Math.abs(z)) < FINE - 1) return landMap(x, z);
    const r = Math.hypot(x, z);
    let i = 0;
    while (i < RINGS.length - 2 && RINGS[i + 1] <= r) i++;
    const t = (((Math.atan2(z, x) / (Math.PI * 2)) % 1) + 1) % 1 * SEGMENTS;
    const k = Math.floor(t) % SEGMENTS;
    const u = t - Math.floor(t);
    const v = Math.min(1, Math.max(0, (r - RINGS[i]) / (RINGS[i + 1] - RINGS[i])));
    const k1 = (k + 1) % SEGMENTS;
    const h00 = H[i][k][1];
    const h01 = H[i][k1][1];
    const h10 = H[i + 1][k][1];
    const h11 = H[i + 1][k1][1];
    return u >= v ? h00 + u * (h01 - h00) + v * (h11 - h01) : h00 + v * (h10 - h00) + u * (h11 - h10);
  };
  return { ground, surface };
}

// ---------- the stable ----------

// A long timber stable under one thatch, raised on the cottage kit with open
// walls (posts and plates, the kit's own roof): four bays, three of them
// stalls open to the yard — each with its manger and hay rack at the back, a
// bar across its front and straw on its floor — and the fourth boarded in for
// the tack and the feed, a saddle on its rack before it and bridles on their
// pegs. Boarded behind and at the ends; a hay loft over the stalls opens in
// the south gable. In the cottage's own frame: x along its length (+x the
// tack room's end), +z out of the open front, y up from its floor.
function buildStable(c) {
  const rng = c.rng;
  const L = c.L;
  const D = c.W;
  const hx = L / 2;
  const hz = D / 2;
  c.shell({ eave: STABLE.eave, pitch: 46, walls: 'open', roof: 'gable', thatch: 'straw', over: 0.36, barge: true, moss: 5, timber: TIMBER.grey });
  const E = c.eave;
  const P = c.peak;
  const add = (geo, colour, o) => c.add(geo, colour, o);
  const GREY = 0x8a7c66; // oak boards weathered silver
  const timber = () => tone(TIMBER.grey, 0.88 + rng() * 0.22);
  // the kit's posts stand here along the front: the stalls are laid out between them
  const n = Math.max(1, Math.round(L / 2.2));
  const postX = Array.from({ length: n + 1 }, (_, i) => -hx + 0.1 + (i * (L - 0.2)) / n);
  const bayW = (L - 0.2) / n;

  // the floor: trodden earth, a beam along the open front for a kerb, straw in the stalls
  add(box(L - 0.1, 0.9, D - 0.1), 0x5c4a36, { y: -0.42 });
  add(box(L, 0.16, 0.18), tone(WOOD_DARK, 0.9), { y: 0.02, z: hz - 0.1 });
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) add(box(0.7 + rng() * 0.5, 0.05, 0.6 + rng() * 0.5), tone(STRAW, 0.8 + rng() * 0.25), { x: postX[i] + bayW * (0.25 + rng() * 0.5), y: 0.05, z: -hz + 0.6 + rng() * (D - 1.4), ry: rng() * 3, shadow: false });
  }
  // the back wall and the two ends: a dark core boarded without and within, on a footing of stones
  // (within, where the light hardly reaches, the boards are one dark face: the battens tell them)
  add(box(L, E + 0.9, 0.12), tone(WOOD, 0.62), { y: (E - 0.9) / 2, z: -hz + 0.06 });
  for (const s of [-1, 1]) add(box(0.12, E + 0.9, D), tone(WOOD, 0.62), { x: s * (hx - 0.06), y: (E - 0.9) / 2 });
  for (let k = 0; k < 4; k++) add(box(L - 0.3, 0.07, 0.03), tone(WOOD_DARK, 0.8), { y: 0.35 + k * 0.52, z: -hz + 0.135, shadow: false });
  boards(c.g, rng, { axis: 'z', at: -hz - 0.02, from: -hx, to: hx, y0: -0.3, y1: E, color: GREY });
  for (const s of [-1, 1]) boards(c.g, rng, { axis: 'x', at: s * (hx + 0.02), from: -hz, to: hz, y0: -0.3, y1: E, color: GREY });
  footing(c.g, rng, { axis: 'z', at: -hz - 0.05, from: -hx, to: hx, top: 0.2 });
  for (const s of [-1, 1]) footing(c.g, rng, { axis: 'x', at: s * (hx + 0.05), from: -hz, to: hz, top: 0.2 });
  // the gables, boarded up to the ridge under the thatch's verges, battens over the joints
  for (const s of [-1, 1]) {
    const x = s * (hx + 0.01);
    add(hull([[x, E - 0.02, -hz], [x, E - 0.02, hz], [x, P - 0.04, 0], [x - s * 0.1, E - 0.02, -hz], [x - s * 0.1, E - 0.02, hz], [x - s * 0.1, P - 0.04, 0]]), GREY);
    for (let k = -3; k <= 3; k++) {
      const z = k * 0.27;
      const top = E + (P - E) * (1 - Math.abs(z) / hz) - 0.14;
      if (top > E + 0.08) add(box(0.03, top - E, 0.05), tone(GREY, 0.76), { x: x + s * 0.02, y: (top + E) / 2, z, shadow: false });
    }
  }
  // the hay loft's door in the south (-x) gable, open on the dark, hay at its sill
  add(box(0.04, 0.6, 0.64), 0x2a1f16, { x: -hx - 0.035, y: E + 0.45, shadow: false });
  add(box(0.06, 0.06, 0.78), WOOD_DARK, { x: -hx - 0.05, y: E + 0.13 });
  add(box(0.06, 0.06, 0.78), WOOD_DARK, { x: -hx - 0.05, y: E + 0.78 });
  add(box(0.05, 0.6, 0.3), tone(GREY, 0.9), { x: -hx - 0.2, y: E + 0.45, z: -0.48, ry: 0.9 });
  for (let i = 0; i < 4; i++) add(lump(0.12 + rng() * 0.05), tone(STRAW, 0.95 + rng() * 0.15), { x: -hx - 0.1, y: E + 0.18, z: -0.22 + i * 0.15 });

  // the frame within: tie beams across at each post, knee braces up to the plate, pad stones under the posts
  for (const x of postX) {
    add(box(0.14, 0.14, D - 0.1), timber(), { x, y: E - 0.12 });
    add(box(0.32, 0.18, 0.32), tone(STONE, 0.95 + rng() * 0.1), { x, y: 0.0, z: hz - 0.1 });
    for (const s of [-1, 1]) {
      if (x + s * 0.55 < -hx || x + s * 0.55 > hx) continue;
      span(c.g, [x + s * 0.06, E - 0.6, hz - 0.1], [x + s * 0.55, E - 0.12, hz - 0.1], 0.08, 0.07, timber());
    }
  }
  // the loft floor over the stalls, on the tie beams: hay heaped on it
  add(box(postX[3] - postX[0], 0.06, D - 0.5), tone(WOOD, 0.8), { x: (postX[0] + postX[3]) / 2, y: E - 0.02, z: -0.1 });
  for (let i = 0; i < 5; i++) add(lump(0.3 + rng() * 0.12), tone(STRAW, 0.9 + rng() * 0.15), { x: postX[0] + 0.6 + i * 1.25 + rng() * 0.3, y: E + 0.2, z: -0.45 + rng() * 0.3 });

  // the stalls: boarded partitions, high at the back and falling toward the front, a capping rail on each
  for (let i = 1; i < 3; i++) {
    const x = postX[i];
    const z0 = -hz + 0.12;
    const z1 = hz - 0.16;
    add(hull([[x - 0.04, 0, z0], [x + 0.04, 0, z0], [x - 0.04, 0, z1], [x + 0.04, 0, z1], [x - 0.04, 1.72, z0], [x + 0.04, 1.72, z0], [x - 0.04, 1.22, z1], [x + 0.04, 1.22, z1]]), tone(WOOD, 0.95));
    for (let k = 1; k < 7; k++) add(box(0.1, 0.02, 0.02), tone(WOOD_DARK, 0.9), { x, y: 0.03 + k * 0.17, z: z1 - 0.3, shadow: false });
    add(hull([[x - 0.06, 1.72, z0], [x + 0.06, 1.72, z0], [x - 0.06, 1.22, z1], [x + 0.06, 1.22, z1], [x - 0.06, 1.8, z0], [x + 0.06, 1.8, z0], [x - 0.06, 1.3, z1], [x + 0.06, 1.3, z1]]), tone(WOOD_DARK, 1.1));
  }
  // each stall: its manger and the hay rack over it on the back wall, and a bar across its front
  for (let i = 0; i < 3; i++) {
    const x = (postX[i] + postX[i + 1]) / 2;
    const w = bayW - 0.6;
    add(box(w, 0.36, 0.42), tone(WOOD, 0.9), { x, y: 0.72, z: -hz + 0.36 });
    add(box(w - 0.12, 0.03, 0.3), 0x2e2418, { x, y: 0.91, z: -hz + 0.36, shadow: false });
    for (const s of [-1, 1]) add(box(0.08, 0.72, 0.08), WOOD_DARK, { x: x + s * (w / 2 - 0.05), y: 0.36, z: -hz + 0.48 });
    add(box(w, 0.06, 0.06), WOOD_DARK, { x, y: 1.95, z: -hz + 0.5 });
    for (let k = 0; k < 7; k++) span(c.g, [x - w / 2 + 0.1 + k * ((w - 0.2) / 6), 1.95, -hz + 0.5], [x - w / 2 + 0.1 + k * ((w - 0.2) / 6), 1.18, -hz + 0.16], 0.03, 0.03, WOOD_DARK);
    add(hull([[x - w / 2 + 0.12, 1.25, -hz + 0.2], [x + w / 2 - 0.12, 1.25, -hz + 0.2], [x - w / 2 + 0.1, 1.85, -hz + 0.46], [x + w / 2 - 0.1, 1.85, -hz + 0.46], [x - w / 2 + 0.1, 1.92, -hz + 0.2], [x + w / 2 - 0.1, 1.9, -hz + 0.2], [x - 0.1, 2.0, -hz + 0.34], [x + 0.3, 1.98, -hz + 0.3]]), tone(0xa88a4c, 0.9 + rng() * 0.15));
    for (let k = 0; k < 3; k++) add(cone(0.09, 0.26, 3), tone(0xb8984f, 0.9 + rng() * 0.2), { x: x - 0.4 + k * 0.4 + rng() * 0.1, y: 1.98, z: -hz + 0.36, rz: (rng() - 0.5) * 0.8, shadow: false });
    add(cyl(0.04, 0.04, bayW - 0.1, 6), tone(WOOD_PALE, 0.95), { x, y: 0.95, z: hz - 0.08, rz: Math.PI / 2 });
  }

  // the tack room: the fourth bay boarded across its front, its door standing open on the dark
  {
    const x0 = postX[3];
    const x1 = hx;
    const xd = x0 + (x1 - x0) * 0.6; // the doorway's middle
    const dw = 0.84;
    const dh = 1.62;
    add(box(0.12, E, D - 0.2), tone(WOOD_DARK, 0.7), { x: x0, y: E / 2 }); // its wall to the stalls
    add(box(x1 - x0, E + 0.9, 0.1), tone(WOOD_DARK, 0.7), { x: (x0 + x1) / 2, y: (E - 0.9) / 2, z: hz - 0.16 });
    boards(c.g, rng, { axis: 'z', at: hz - 0.09, from: x0 + 0.06, to: xd - dw / 2, y0: 0.0, y1: E - 0.1, color: GREY });
    boards(c.g, rng, { axis: 'z', at: hz - 0.09, from: xd + dw / 2, to: x1 - 0.06, y0: 0.0, y1: E - 0.1, color: GREY });
    boards(c.g, rng, { axis: 'z', at: hz - 0.09, from: xd - dw / 2, to: xd + dw / 2, y0: dh, y1: E - 0.1, color: GREY });
    add(box(dw, dh, 0.02), 0x2a1c12, { x: xd, y: dh / 2, z: hz - 0.07, shadow: false });
    for (const s of [-1, 1]) add(box(0.1, dh + 0.06, 0.1), timber(), { x: xd + s * (dw / 2 + 0.05), y: dh / 2, z: hz - 0.04 });
    add(box(dw + 0.3, 0.12, 0.1), timber(), { x: xd, y: dh + 0.06, z: hz - 0.04 });
    // the leaf, swung out and back against the wall
    const leaf = new THREE.Group();
    leaf.position.set(xd + dw / 2 + 0.02, 0, hz - 0.02);
    leaf.rotation.y = -1.95;
    for (let k = 0; k < 4; k++) leaf.add(mesh(box(dw / 4 - 0.012, dh - 0.06, 0.045), tone(WOOD, 0.85 + rng() * 0.25), { x: -(k + 0.5) * (dw / 4), y: dh / 2 }));
    for (const y of [0.4, 1.2]) leaf.add(mesh(box(dw - 0.06, 0.1, 0.03), WOOD_DARK, { x: -dw / 2, y, z: 0.035 }));
    c.g.add(leaf);
    // bridles on their pegs beside the door, and a coiled halter by the stalls
    const peg = (x, y, colour, kind) => {
      add(box(0.04, 0.04, 0.12), WOOD_DARK, { x, y, z: hz - 0.02 });
      if (kind === 'bridle') {
        for (const s of [-1, 1]) add(box(0.03, 0.5, 0.015), colour, { x: x + s * 0.06, y: y - 0.26, z: hz + 0.04, rz: -s * 0.08, shadow: false });
        add(box(0.16, 0.03, 0.015), colour, { x, y: y - 0.38, z: hz + 0.045, shadow: false });
        for (const s of [-1, 1]) add(cyl(0.035, 0.035, 0.015, 6), IRON, { x: x + s * 0.08, y: y - 0.52, z: hz + 0.05, rx: Math.PI / 2, shadow: false });
      } else {
        const coil = c.add(new THREE.TorusGeometry(0.13, 0.025, 4, 9), colour, { x, y: y - 0.16, z: hz + 0.04 });
        coil.scale.y = 1.3;
      }
    };
    peg(x1 - 0.3, 1.62, LEATHER, 'bridle');
    peg(xd - dw / 2 - 0.25, 1.62, 0x4a281a, 'bridle');
    // a saddle on its rack before the wall, its cloth thrown over the rail
    const rack = new THREE.Group();
    rack.position.set(x0 + 0.42, 0, hz + 0.32);
    for (const s of [-1, 1]) {
      rack.add(mesh(box(0.06, 0.82, 0.06), WOOD_DARK, { x: s * 0.26, y: 0.4, z: -0.12, rx: 0.2 }));
      rack.add(mesh(box(0.06, 0.82, 0.06), WOOD_DARK, { x: s * 0.26, y: 0.4, z: 0.12, rx: -0.2 }));
    }
    rack.add(mesh(box(0.66, 0.08, 0.1), WOOD, { y: 0.8 }));
    rack.add(mesh(hull([[-0.26, 0.82, -0.22], [0.26, 0.82, -0.22], [-0.26, 0.82, 0.22], [0.26, 0.82, 0.22], [-0.2, 0.98, -0.1], [0.2, 0.98, -0.1], [-0.2, 0.98, 0.1], [0.2, 0.98, 0.1], [-0.3, 0.6, -0.24], [-0.3, 0.6, 0.24], [0.3, 0.6, -0.24], [0.3, 0.6, 0.24]]), LEATHER));
    rack.add(mesh(box(0.08, 0.2, 0.3), 0x4a281a, { x: 0.3, y: 1.02 }));
    rack.add(mesh(box(0.1, 0.16, 0.36), 0x4a281a, { x: -0.3, y: 1.0 }));
    rack.add(mesh(box(0.66, 0.42, 0.03), 0x8c3a2e, { x: 0.02, y: 0.62, z: 0.25, rx: -0.12 }));
    c.g.add(rack);
    // a pitchfork against the end, a pail by it
    c.add(box(0.035, 1.5, 0.035), WOOD_PALE, { x: hx - 0.15, y: 0.74, z: hz + 0.12, rz: 0.12 });
    for (const k of [-1, 1]) c.add(box(0.025, 0.3, 0.025), WOOD_DARK, { x: hx - 0.24 + k * 0.05, y: 1.58, z: hz + 0.12, rz: 0.12 });
    c.add(cyl(0.13, 0.11, 0.24, 8), WOOD_PALE, { x: hx - 0.5, y: 0.12, z: hz + 0.4 });
  }
  // a horse's shoe nailed over the tack room door, heels up
  c.add(new THREE.TorusGeometry(0.06, 0.014, 4, 7, Math.PI * 1.4), IRON, { x: postX[3] + (hx - postX[3]) * 0.6, y: 1.84, z: hz - 0.02, rz: -Math.PI * 0.2, shadow: false });
  return { postX, bayW };
}

// ---------- the town's houses (the cottage kit) ----------

// tiles, oldest course to the ridge: the better town houses are tiled, not thatched
const TILE = [0x8a4a33, 0x9a5538, 0xa6613f];
// lay courses of tile on a cottage's slopes: lines along them, and half-round ridge tiles
function tileCourses(c, ridgeHalf) {
  for (const side of [-1, 1]) {
    for (let k = 1; k <= 6; k++) {
      const down = k * 0.42;
      c.add(box(ridgeHalf * 2 + 0.55, 0.025, 0.05), tone(TILE[0], 0.7), { ...c.onRoof(side, 0, down, 0.012), shadow: false });
    }
  }
  const top = c.onRoof(1, 0, 0, 0);
  c.add(cyl(0.11, 0.11, ridgeHalf * 2 + 0.65, 6), tone(TILE[2], 0.9), { y: top.y + 0.02, rz: Math.PI / 2 });
}

const HOUSES = [
  // the saddler's: a shop board let down for a counter under its window, his sign over the door
  {
    id: 'hollin-saddler', x: -12.8, z: 16.9, rotY: Math.PI - 0.55, length: 6.0, width: 4.2,
    build(c) {
      c.shell({ eave: 1.95, pitch: 50, walls: 'daub', wash: WASH.lime, frame: 'box', timber: TIMBER.old, roof: 'gable', thatch: 'straw', barge: true, moss: 2 });
      c.door('front', -1.2, { open: 0.45 });
      c.window('front', 1.1, { w: 1.1, h: 0.62, y: 1.15, shutter: 'propped', bars: 0 });
      c.window('right', 0.4, { shutter: 'side' });
      // the counter board before the window, with his goods on it
      const shop = c.onWall('front', 1.1, 0.02);
      shop.add(mesh(box(1.2, 0.06, 0.46), WOOD_PALE, { y: 0.82, z: 0.22 }));
      for (const s of [-1, 1]) shop.add(mesh(box(0.05, 0.5, 0.05), WOOD_DARK, { x: s * 0.5, y: 0.55, z: 0.38, rx: 0.5 }));
      shop.add(mesh(box(0.3, 0.1, 0.22), LEATHER, { x: -0.3, y: 0.9, z: 0.22 }));
      shop.add(mesh(box(0.22, 0.06, 0.3), 0x4a281a, { x: 0.12, y: 0.88, z: 0.24, ry: 0.3 }));
      shop.add(mesh(new THREE.TorusGeometry(0.09, 0.02, 4, 8), IRON, { x: 0.38, y: 0.86, z: 0.22, rx: Math.PI / 2 }));
      // the sign: a little saddle cut from a board, hung from an iron bracket
      const sign = c.onWall('front', -0.2, 0.02);
      sign.add(mesh(box(0.04, 0.04, 0.62), IRON, { y: 1.88, z: 0.3 }));
      sign.add(mesh(box(0.02, 0.14, 0.02), IRON, { y: 1.8, z: 0.56, shadow: false }));
      sign.add(mesh(hull([[-0.24, 1.55, 0.56], [0.24, 1.55, 0.56], [-0.2, 1.72, 0.56], [0.2, 1.72, 0.56], [-0.26, 1.78, 0.56], [0.26, 1.78, 0.56], [-0.24, 1.55, 0.6], [0.24, 1.55, 0.6], [-0.26, 1.78, 0.6], [0.26, 1.78, 0.6]]), LEATHER));
      c.barrel(2.4, 2.6, { r: 0.28 });
      c.bench(-2.3, 2.45, { len: 1.1 });
      c.smoke('hole', 1.2);
    },
  },
  // a tall house: two floors in a close-set frame, a tile roof
  {
    id: 'hollin-tall', x: -5.4, z: 21.3, rotY: Math.PI - 0.1, length: 5.4, width: 4.0,
    build(c) {
      c.shell({ eave: 2.85, pitch: 50, walls: 'daub', wash: WASH.ochre, frame: 'box', timber: TIMBER.dark, roof: 'gable', thatch: TILE, ridge: 'none', barge: true, thick: 0.1, bay: 1.35 });
      tileCourses(c, 2.7);
      c.door('front', 0.9, { h: 1.6 });
      c.window('front', -1.2, { y: 1.05, w: 0.5, shutter: 'side', hinge: -1 });
      c.window('front', -1.2, { y: 2.3, w: 0.5, shutter: 'none' });
      c.window('front', 1.2, { y: 2.3, w: 0.5, shutter: 'side' });
      c.window('left', 0, { y: 2.3 });
      const f = c.onWall('front', 0, 0);
      f.add(mesh(box(5.4, 0.14, 0.09), TIMBER.dark, { y: 1.78, z: 0.03 })); // the upper floor's beam
      c.tub(-2.0, 2.4, { r: 0.36 });
      c.smoke('louvre', -0.8);
    },
  },
  // another, its upper floor jettied out a little over the street, reed-thatched and half-hipped
  {
    id: 'hollin-reed', x: 6.5, z: 20.9, rotY: Math.PI + 0.12, length: 5.8, width: 4.2,
    build(c) {
      c.shell({ eave: 2.7, pitch: 52, walls: 'daub', wash: WASH.limeOld, frame: 'box', timber: TIMBER.grey, roof: 'halfhip', thatch: 'reed', barge: false, bay: 1.45 });
      c.door('front', -1.4, { h: 1.6, open: 0.25 });
      c.window('front', 0.6, { y: 1.05, w: 0.6, shutter: 'propped' });
      c.window('front', -1.1, { y: 2.2, w: 0.5 });
      c.window('front', 1.4, { y: 2.2, w: 0.5, shutter: 'side' });
      const f = c.onWall('front', 0, 0);
      f.add(mesh(box(5.8, 0.15, 0.1), TIMBER.grey, { y: 1.7, z: 0.04 }));
      for (const x of [-2.2, -0.2, 2.2]) f.add(mesh(box(0.1, 0.1, 0.24), TIMBER.grey, { x, y: 1.62, z: 0.1 })); // the joists' ends
      c.woodpile(2.0, 2.45, { len: 1.3, rows: 3 });
      c.smoke('gablet', 1);
    },
  },
  // the alehouse: an ale-stake out over its door, the bush on its end that says the ale is new
  {
    id: 'hollin-alehouse', x: 13.5, z: 15.6, rotY: Math.PI + 0.62, length: 6.4, width: 4.4,
    build(c) {
      c.shell({ eave: 1.9, pitch: 48, walls: 'cob', wash: WASH.ochre, roof: 'hip', thatch: 'straw', moss: 3 });
      c.door('front', 0.6, { open: 0.7, lit: 1 });
      c.window('front', -1.6, { shutter: 'side', lit: 1 });
      c.window('front', 2.3, { shutter: 'propped', lit: 1 });
      const stake = c.onWall('front', 0.6, 0);
      span(stake, [0, 1.75, 0.0], [0, 1.95, 1.35], 0.08, 0.08, WOOD_DARK);
      span(stake, [0, 1.45, 0.0], [0, 1.85, 0.7], 0.05, 0.05, WOOD_DARK);
      const bush = mesh(lump(0.26), 0x4e6b34, { y: 1.72, z: 1.38 });
      bush.scale.set(0.9, 1.25, 0.9);
      stake.add(bush);
      stake.add(mesh(box(0.02, 0.2, 0.02), ROPE, { y: 1.88, z: 1.36, shadow: false }));
      c.bench(-0.9, 2.55, { len: 1.3 });
      c.barrel(-2.4, 2.6, { r: 0.3 });
      c.barrel(-2.95, 2.45, { r: 0.26, lid: false });
      c.smoke('seep', -1);
    },
  },
  // the dealer's own house, across the road from his stable: low and old, its door to the yard
  {
    id: 'hollin-dealers', x: 13.6, z: 2.6, rotY: -Math.PI / 2 + 0.08, length: 5.2, width: 3.8,
    build(c) {
      c.shell({ eave: 1.75, pitch: 50, walls: 'daub', wash: WASH.limeOld, frame: 'post', timber: TIMBER.old, roof: 'halfhip', thatch: 'old', moss: 3 });
      c.door('front', 0.7, { open: 0.3 });
      c.window('front', -1.3, { shutter: 'side', hinge: -1 });
      c.smoke('hole', -0.6);
      c.bench(-1.0, 2.35, { len: 1.1 });
      c.barrel(1.95, 2.3, { r: 0.3, lid: false });
      c.tool(2.45, 2.0, { kind: 'besom', ry: 0.4 });
    },
  },
];

// the town beyond, south past the bound: seen down the street and over the yard, never reached
const BACKDROP = [
  { id: 'hollin-b1', x: -7.6, z: 29.8, rotY: Math.PI + 0.05, length: 5.6, width: 4.0, eave: 2.4, thatch: 'straw', wash: WASH.limeOld },
  { id: 'hollin-b2', x: 7.8, z: 29.2, rotY: Math.PI - 0.06, length: 6.0, width: 4.0, eave: 2.7, thatch: TILE, wash: WASH.daub },
  { id: 'hollin-b4', x: 17.0, z: 24.0, rotY: Math.PI + 0.85, length: 5.6, width: 4.0, eave: 2.0, thatch: 'new', wash: WASH.lime },
  { id: 'hollin-b5', x: 0.8, z: 38.5, rotY: Math.PI, length: 7.0, width: 4.4, eave: 2.6, thatch: 'reed', wash: WASH.ochre },
];

// ---------- the yard's furniture ----------

// a post-and-rail fence along a run of points, its posts every `pace`; returns the turned rects that stop a man
function railFence(g, ground, pts, { pace = 2.1, rails = [0.5, 0.98], post = 1.28 } = {}, rng) {
  const solid = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / pace));
    for (let k = 0; k <= n; k++) {
      if (k === n && i < pts.length - 2) continue;
      const x = x0 + ((x1 - x0) * k) / n;
      const z = z0 + ((z1 - z0) * k) / n;
      g.add(mesh(box(0.13, post + 0.4, 0.13), tone(0x6e6150, 0.85 + rng() * 0.3), { x, y: ground(x, z) + post / 2 - 0.2, z, ry: rng() * 0.3, rz: (rng() - 0.5) * 0.05 }));
      if (k < n) {
        const xn = x0 + ((x1 - x0) * (k + 1)) / n;
        const zn = z0 + ((z1 - z0) * (k + 1)) / n;
        for (const y of rails) span(g, [x, ground(x, z) + y, z], [xn, ground(xn, zn) + y + (rng() - 0.5) * 0.04, zn], 0.09, 0.06, tone(0x8a7a62, 0.85 + rng() * 0.3));
      }
    }
    solid.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, half: len / 2, rotY: Math.atan2(z1 - z0, x1 - x0) });
  }
  return solid;
}

// ---------- growing things ----------

const col = (hex) => new THREE.Color(hex);
const BARK = col(0x6e553d);
const LEAF = [[col(0x3c6b33), col(0x7da446)], [col(0x487636), col(0x93b04f)], [col(0x55782f), col(0xa6b556)]];
const PINE = [[col(0x29522f), col(0x4f7f3e)], [col(0x2f5c36), col(0x5d8c46)], [col(0x28503f), col(0x4a7d5c)]];
const BIRCH_BARK = col(0xd8d0bd);
const BIRCH_LEAF = [col(0x7a933f), col(0xc6c75c)];
const HOLLY_LEAF = [col(0x1f3a24), col(0x3f6a3c)];
const BERRY = col(0xb8241c);
const swayBy = (height) => (x, y) => Math.pow(Math.max(0, y) / height, 1.7);

function trunk(batch, place, height, top, base, bark, sway, seg = 6) {
  // (a far tree's trunk, four-sided: one length, its ends never seen)
  const t = soup(seg < 5 ? new THREE.CylinderGeometry(top, base, height, seg, 1, true) : new THREE.CylinderGeometry(top, base, height, seg, 2));
  t.translate(0, height / 2, 0);
  tintFaces(t, (x, y, z, ny, out) => out.copy(bark).multiplyScalar(0.86 + hash2(Math.round(x * 90 + y * 37), Math.round(z * 90)) * 0.28));
  setSway(t, sway);
  batch.add(t, place);
}
function blob(batch, place, { x, y, z, r, shade, light, sway, detail = 1, seed }) {
  const g = soup(new THREE.IcosahedronGeometry(r, detail));
  roughen(g, r * 0.14, seed);
  g.scale(1, 0.84, 1);
  g.translate(x, y, z);
  tintFaces(g, (fx, fy, fz, ny, out) => {
    const jit = hash2(Math.round(fx * 53 + seed), Math.round(fz * 53 + fy * 29)) * 0.22;
    out.copy(shade).lerp(light, Math.min(1, smoothstep(ny, -0.35, 0.85) * 0.85 + jit));
  });
  setSway(g, sway);
  batch.add(g, place);
}
function oak(batch, rng, t, y, { detail = 1, blobs = 0, bole = true, seg = 6 } = {}) {
  const [shade, light] = LEAF[Math.floor(rng() * LEAF.length)];
  const stem = 1.9 + rng() * 0.6;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(stem + 2.9);
  if (bole) trunk(batch, place, stem + 0.9, 0.14, 0.28, BARK, sway, seg);
  const n = blobs || 4 + Math.floor(rng() * 2);
  const seed = Math.round(t.x * 7 + t.z * 13);
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rng() * 0.6;
    const out = 0.75 + rng() * 0.45;
    blob(batch, place, { x: Math.cos(a) * out, y: stem + 1.15 + rng() * 0.5, z: Math.sin(a) * out, r: 1.0 + rng() * 0.4, shade, light, sway, detail, seed: seed + k });
  }
  blob(batch, place, { x: 0, y: stem + 2.0, z: 0, r: 1.15 + rng() * 0.3, shade, light, sway, detail, seed: seed + 9 });
}
function pine(batch, rng, t, y, { boughs = 5, spokes = 7, bole = true, seg = 5 } = {}) {
  const [shade, light] = PINE[Math.floor(rng() * PINE.length)];
  const height = 5.0 + rng() * 1.3;
  const reach = 1.25 + rng() * 0.4;
  const clear = 1.3 + rng() * 0.6;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(height);
  if (bole) trunk(batch, place, height * 0.7, 0.06, 0.2, BARK, sway, seg);
  const boughH = ((height - clear) / boughs) * 1.8;
  let at = clear;
  for (let k = 0; k < boughs; k++) {
    const f = k / (boughs - 1);
    const r = reach * (1 - f * 0.8);
    const h = boughH * (1 - f * 0.12);
    const g = raggedCone(r, h, spokes, rng);
    const tn = 0.92 + rng() * 0.16;
    tintVerts(g, (x, vy, z, out) => out.copy(shade).multiplyScalar(0.8).lerp(light, smoothstep(Math.hypot(x, z) / r, 0.2, 1) * (0.55 + f * 0.35)).multiplyScalar(tn));
    g.translate(0, at, 0);
    setSway(g, sway);
    batch.add(g, place);
    at += h * 0.5;
  }
}
function birch(batch, rng, t, y, { detail = 1 } = {}) {
  const stem = 3.0 + rng() * 0.8;
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = swayBy(stem + 1.9);
  const b = soup(new THREE.CylinderGeometry(0.06, 0.12, stem + 0.6, 6, 4));
  b.translate(0, (stem + 0.6) / 2, 0);
  tintFaces(b, (x, fy, z, ny, out) => {
    const fleck = hash2(Math.round(x * 71 + fy * 43), Math.round(z * 71 + t.x * 3));
    out.copy(fleck > 0.8 ? col(0x3d362e) : BIRCH_BARK).multiplyScalar(0.92 + fleck * 0.1);
  });
  setSway(b, sway);
  batch.add(b, place);
  const seed = Math.round(t.x * 11 + t.z * 5);
  for (let k = 0; k < 4; k++) {
    const a = rng() * Math.PI * 2;
    const out = k === 3 ? 0 : 0.35 + rng() * 0.35;
    blob(batch, place, { x: Math.cos(a) * out, y: stem + 0.2 + k * 0.5, z: Math.sin(a) * out, r: 0.62 + rng() * 0.28, shade: BIRCH_LEAF[0], light: BIRCH_LEAF[1], sway, seed: seed + k, detail });
  }
}
// The holly the town is named for: old and broad, dark and glossy, berried red.
function holly(batch, rng, t, y) {
  const place = { x: t.x, y, z: t.z, ry: t.ry, s: t.s };
  const sway = (x, yy) => Math.pow(Math.max(0, yy) / 6, 1.7) * 0.4;
  trunk(batch, place, 2.2, 0.16, 0.32, col(0x7d7466), sway, 7);
  const masses = [[0, 1.75, 0, 1.5], [0.95, 2.1, 0.3, 1.15], [-0.85, 2.2, -0.4, 1.2], [0.2, 2.3, -0.95, 1.1], [-0.3, 2.2, 0.95, 1.1], [0.1, 3.3, 0.1, 1.2], [-0.1, 4.3, 0.05, 0.9], [0.05, 5.1, 0.0, 0.55]];
  masses.forEach(([x, yy, z, r], k) => blob(batch, place, { x, y: yy, z, r, shade: HOLLY_LEAF[0], light: HOLLY_LEAF[1], sway, seed: 77 + k }));
  // the berries, in clusters over the crown's skin
  for (let i = 0; i < 54; i++) {
    const [x, yy, z, r] = masses[Math.floor(rng() * masses.length)];
    const a = rng() * Math.PI * 2;
    const up = (rng() * 1.4 - 0.5) * r * 0.8;
    const out = Math.sqrt(Math.max(0.05, r * r - up * up)) * 0.98;
    const g = soup(new THREE.TetrahedronGeometry(0.075, 0));
    paint(g, BERRY.clone().multiplyScalar(0.85 + rng() * 0.3));
    g.translate(x + Math.cos(a) * out, yy + up * 0.84, z + Math.sin(a) * out);
    setSway(g, sway);
    batch.add(g, place);
  }
}

// grass: one tuft, a fan of single-triangle blades (dark at the root, light at the tip); bend gives tall seeded grass
function tuftGeometry(rng, { blades, height, width, splay, bend = 0 }) {
  const p = [];
  const c = [];
  const sway = [];
  const ROOT = [0.6, 0.64, 0.56];
  const MID = [0.9, 0.95, 0.78];
  const TIP = bend ? [1.32, 1.22, 0.82] : [1.2, 1.26, 0.92];
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + rng() * 0.9;
    const h = height * (0.6 + rng() * 0.6);
    const w = width * (0.8 + rng() * 0.5);
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz;
    const pz = dx;
    const root = 0.02 + rng() * 0.05;
    const reach = root + h * splay * (0.5 + rng());
    const free = h / height;
    if (!bend) {
      p.push(dx * root - px * w, -0.03, dz * root - pz * w, dx * root + px * w, -0.03, dz * root + pz * w, dx * reach, h, dz * reach);
      c.push(...ROOT, ...ROOT, ...TIP);
      sway.push(0, 0, free);
    } else {
      const kh = h * 0.55;
      const kr = root + (reach - root) * 0.3;
      const kw = w * 0.6;
      const l0 = [dx * root - px * w, -0.03, dz * root - pz * w];
      const r0 = [dx * root + px * w, -0.03, dz * root + pz * w];
      const l1 = [dx * kr - px * kw, kh, dz * kr - pz * kw];
      const r1 = [dx * kr + px * kw, kh, dz * kr + pz * kw];
      const tip = [dx * reach * (1 + bend), h, dz * reach * (1 + bend)];
      p.push(...l0, ...r0, ...r1, ...l0, ...r1, ...l1, ...l1, ...r1, ...tip);
      c.push(...ROOT, ...ROOT, ...MID, ...ROOT, ...MID, ...MID, ...MID, ...MID, ...TIP);
      sway.push(0, 0, free * 0.4, 0, free * 0.4, free * 0.4, free * 0.4, free * 0.4, free);
    }
  }
  return { position: p, color: c, sway };
}
const STRAWY = col(0xb5a763);
function plantTufts(tuft, material, spots, ground) {
  const n = tuft.sway.length;
  const position = new Float32Array(spots.length * n * 3);
  const color = new Float32Array(spots.length * n * 3);
  const sway = new Float32Array(spots.length * n);
  const c = new THREE.Color();
  spots.forEach((s, i) => {
    const cos = Math.cos(s.ry);
    const sin = Math.sin(s.ry);
    const y0 = ground(s.x, s.z);
    grassTint(s.x, s.z, c).lerp(STRAWY, s.dry).multiplyScalar(s.tone);
    for (let v = 0; v < n; v++) {
      const bx = tuft.position[v * 3] * s.size;
      const by = tuft.position[v * 3 + 1] * s.size * s.tall;
      const bz = tuft.position[v * 3 + 2] * s.size;
      const o = (i * n + v) * 3;
      position[o] = s.x + bx * cos + bz * sin;
      position[o + 1] = y0 + by;
      position[o + 2] = s.z - bx * sin + bz * cos;
      color[o] = tuft.color[v * 3] * c.r;
      color[o + 1] = tuft.color[v * 3 + 1] * c.g;
      color[o + 2] = tuft.color[v * 3 + 2] * c.b;
      sway[i * n + v] = tuft.sway[v];
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geo.setAttribute('sway', new THREE.BufferAttribute(sway, 1));
  const m = new THREE.Mesh(geo, material);
  m.receiveShadow = true;
  return m;
}
const FLOWERS = [
  [col(0xf6f1e4), col(0xe9b93a)], // daisy
  [col(0xf2cc3c), col(0xd28f24)], // buttercup
  [col(0xcf4a32), col(0x3a241c)], // poppy
  [col(0x7484d6), col(0x3f4c8e)], // cornflower
  [col(0xdc8fab), col(0xf2d58a)], // campion
];
const STEM = col(0x5f8a3c);
function flowerGeometry(rng, [petal, heart]) {
  const p = [];
  const c = [];
  const sway = [];
  const h = 0.2 + rng() * 0.2;
  const tx = (rng() - 0.5) * 0.12;
  const tz = (rng() - 0.5) * 0.12;
  p.push(-0.012, 0, 0, 0.012, 0, 0, tx, h, tz);
  c.push(STEM.r * 0.7, STEM.g * 0.7, STEM.b * 0.7, STEM.r * 0.7, STEM.g * 0.7, STEM.b * 0.7, STEM.r, STEM.g, STEM.b);
  sway.push(0, 0, 0.8);
  const r = 0.05 + rng() * 0.035;
  const turn = rng() * Math.PI * 2;
  for (let k = 0; k < 5; k++) {
    const a0 = turn + (k / 5) * Math.PI * 2;
    const a1 = turn + ((k + 0.72) / 5) * Math.PI * 2;
    p.push(tx, h + 0.012, tz, tx + Math.cos(a0) * r, h - 0.006, tz + Math.sin(a0) * r, tx + Math.cos(a1) * r, h - 0.006, tz + Math.sin(a1) * r);
    c.push(heart.r, heart.g, heart.b, petal.r, petal.g, petal.b, petal.r, petal.g, petal.b);
    sway.push(0.8, 0.8, 0.8);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  geo.setAttribute('sway', new THREE.Float32BufferAttribute(sway, 1));
  return geo;
}

// ---------- the dealer ----------

// The horse dealer: a lean, weathered man in a leather jerkin over a green
// tunic, a broad felt hat, a coiled halter rope in his left hand and a hazel
// switch in his right. He stands at his paddock's gate and watches the road;
// when a man comes near he turns to him, looks him in the eye and nods.
const DEALER_LOOK = {
  tunic: 0x58663f, hood: 0x5a3a24, hose: 0x4a3c30, shoe: 0x2e241c, belt: 0x3a2618, skin: 0xc0875e,
  beard: 0x5a4632, brow: 0x3e2e20, hair: 0x4a3626, head: 'bare', chin: 'short', cape: false, pads: false, palm: false, sleeves: 'long',
};
const JERKIN = 0x6e4a2c;
const HAT = 0x4e4630;

function buildDealer(world) {
  const rig = buildMan(DEALER_LOOK);
  const { group, body, chest, head, arms, cloth } = rig;
  // pieces of his own, worn on his joints and folded into his one skin with the rest of him
  const wear = (parent, geo, colour, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    paint(g, colour);
    const m = new THREE.Mesh(g, cloth);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  // the jerkin: leather close over his chest, its skirt to the top of his thighs, laced up the front
  wear(chest, new THREE.CylinderGeometry(0.182, 0.163, 0.3, 10), JERKIN, { y: 0.16, sz: 0.76 });
  wear(chest, new THREE.CylinderGeometry(0.11, 0.185, 0.08, 10), tone(JERKIN, 0.9), { y: 0.33, sz: 0.8 });
  wear(chest, new THREE.BoxGeometry(0.02, 0.26, 0.012), tone(JERKIN, 0.55), { y: 0.17, z: 0.136 });
  for (let i = 0; i < 4; i++) wear(chest, new THREE.BoxGeometry(0.05, 0.008, 0.01), 0x2a1c12, { y: 0.07 + i * 0.065, z: 0.14 });
  wear(body, new THREE.CylinderGeometry(0.175, 0.23, 0.2, 10), tone(JERKIN, 0.94), { y: -0.04, sz: 0.8 });
  wear(body, new THREE.CylinderGeometry(0.17, 0.17, 0.045, 10), 0x2e1e14, { y: 0.09, sz: 0.8 }); // his belt, over it
  wear(body, new THREE.BoxGeometry(0.1, 0.12, 0.05), 0x5a3a22, { x: -0.13, y: 0.02, z: 0.1, rz: 0.1 }); // the purse
  wear(body, new THREE.BoxGeometry(0.035, 0.035, 0.012), 0xb08d4f, { x: 0, y: 0.09, z: 0.138 }); // the buckle
  // a broad felt hat, its brim turned down a little at the front
  wear(head, new THREE.CylinderGeometry(0.29, 0.3, 0.02, 12), HAT, { y: 0.262, rx: -0.07 });
  wear(head, new THREE.CylinderGeometry(0.12, 0.155, 0.13, 10), tone(HAT, 1.08), { y: 0.325, rx: -0.07 });
  wear(head, new THREE.CylinderGeometry(0.157, 0.157, 0.03, 10), 0x6a2a1e, { y: 0.28, rx: -0.07 }); // a red band
  wear(head, new THREE.BoxGeometry(0.03, 0.12, 0.012), 0x9a8a5a, { x: 0.13, y: 0.34, z: -0.04, rz: -0.5 }); // a feather in it

  const anim = createManAnimator(rig, { seed: 4242 });
  group.position.set(world.x, world.y, world.z);
  group.rotation.y = world.facing;
  anim.reset();
  for (let i = 0; i < 20; i++) anim.update(0.05, {});
  group.updateMatrixWorld(true);
  // what he holds, hung from his fists as his hands stand at rest (thumbs at his belt): the rope's
  // coil hangs from his left fist, the switch slants down from his right
  const hold = (fore, build) => {
    const g = new THREE.Group();
    g.position.set(0, -0.25, 0);
    fore.add(g);
    g.updateMatrixWorld(true);
    // turned so that its own frame lines up with the world's: built as if hanging in plain air
    const q = new THREE.Quaternion();
    g.parent.getWorldQuaternion(q);
    g.quaternion.copy(q.invert()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), world.facing));
    build(g);
  };
  hold(arms[1].fore, (g) => {
    for (let k = 0; k < 3; k++) wear(g, new THREE.TorusGeometry(0.11 - k * 0.01, 0.014, 4, 10), tone(ROPE, 0.9 + k * 0.06), { x: 0.02 * k, y: -0.12 - k * 0.012, z: 0.02, sy: 1.5, rx: 0.1 * k, ry: 1.4 + k * 0.2 });
    wear(g, new THREE.BoxGeometry(0.018, 0.34, 0.018), ROPE, { y: -0.2, z: 0.06, rx: 0.2 });
  });
  hold(arms[0].fore, (g) => {
    wear(g, new THREE.CylinderGeometry(0.007, 0.012, 0.62, 5), 0x6a4a2e, { x: -0.04, y: -0.25, z: 0.14, rx: 0.5, rz: 0.12 });
  });
  skinFigure(group, cloth);

  let facing = world.facing;
  let nodded = false;
  let speak = false;
  let glance = null; // somewhere he looks while nobody is near: a horse in the paddock
  let glanceFor = 0;
  let glanceIn = 3;
  const gaze = new THREE.Vector3();
  const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
  const dealer = {
    group,
    head,
    anim,
    x: world.x,
    z: world.z,
    facing: world.facing,
    look: null, // set by the place: () => a point in the paddock to watch
    nod: () => anim.nod(),
    speaking(on) {
      speak = on;
    },
    update(dt, p) {
      const d = p ? Math.hypot(p.x - world.x, p.z - world.z) : Infinity;
      let want = world.facing;
      let eyes = null;
      if (d < 7) {
        // someone come to the yard: he turns toward him, partly, and looks him in the face
        const off = Math.max(-1.4, Math.min(1.4, wrap(Math.atan2(p.x - world.x, p.z - world.z) - world.facing)));
        want = world.facing + off * 0.65;
        eyes = gaze.set(p.x, (p.y ?? 0) + 1.25, p.z);
        if (!nodded && d < 4.6) {
          nodded = true;
          anim.nod();
        }
        glance = null;
      } else {
        if (d > 9) nodded = false;
        // and while no one is near, an eye on his horses now and then
        glanceIn -= dt;
        if (glance) {
          glanceFor -= dt;
          eyes = glance;
          if (glanceFor <= 0) glance = null;
        } else if (glanceIn <= 0 && dealer.look) {
          glance = dealer.look(gaze);
          glanceFor = 2.5 + Math.random() * 3;
          glanceIn = 6 + Math.random() * 8;
        }
      }
      facing += wrap(want - facing) * (1 - Math.exp(-dt * 2.2));
      group.rotation.y = facing;
      anim.update(dt, { gaze: eyes, speak });
    },
  };
  return dealer;
}

// ---------- the place ----------

export function buildHollin({ clock = () => new Date() } = {}) {
  const scene = new THREE.Scene();
  scene.name = 'hollin';
  const sky = createSky(scene, clock);
  const rng = makeRng(1249);

  // the map, turned into the world: everything still is built on it
  const root = new THREE.Group();
  root.name = 'hollin-map';
  root.rotation.y = MAP_TURN;
  scene.add(root);
  const groundAt = (x, z) => {
    const m = toMap(x, z);
    return landMap(m.x, m.z);
  };
  const { ground, surface } = buildGround();
  root.add(ground);

  const built = new THREE.Group(); // everything that never moves again, baked to two meshes at the end
  built.name = 'hollin-built';
  root.add(built);
  root.updateMatrixWorld(true);
  const colliders = []; // in the world
  const keepClear = []; // map circles { x, z, r } and rects { x, z, hx, hz, rotY } where nothing wild grows
  const blocks = []; // the camera's guard: what the eye may not pass (world turned rects, with heights)
  const glass = []; // { geo, lit } the dark of doorways and windows, lit after dark
  const mapCircle = (x, z, r) => {
    const w = toWorld(x, z);
    colliders.push({ x: w.x, z: w.z, r });
  };
  const mapRect = (x, z, halfX, halfZ, rotY) => {
    const w = toWorld(x, z);
    const k = turnedRect(w.x, w.z, halfX, halfZ, rotY + MAP_TURN);
    colliders.push(k);
    return k;
  };
  const mapToWorldFacing = (f) => f + MAP_TURN;

  // ----- the stable -----
  let stalls = null;
  {
    const S = STABLE;
    const plot = { id: 'hollin-stable', x: S.x, z: S.z, rotY: S.rotY, length: S.length, width: S.depth, seed: 31, door: ['front', 0] };
    const { c, floor } = raiseHouse(plot, { build: (c) => (stalls = buildStable(c)) }, hMap);
    built.add(c.g);
    S.floor = floor;
    mapRect(S.x + 0.2 * Math.sin(S.rotY), S.z + 0.2 * Math.cos(S.rotY), S.length / 2 + 0.15, S.depth / 2 + 0.4, S.rotY);
    keepClear.push({ x: S.x, z: S.z, hx: S.length / 2 + 0.6, hz: S.depth / 2 + 1.1, rotY: S.rotY });
    const w = toWorld(S.x, S.z);
    blocks.push({ ...turnedRect(w.x, w.z, S.length / 2 + 0.4, S.depth / 2 + 0.45, S.rotY + MAP_TURN), wallX: S.length / 2, wallZ: S.depth / 2, eave: floor + c.eave + 0.4, top: floor + c.peak + 0.4 });
  }
  // the stable's own frame → the map
  const stableAt = (u, v) => ({ x: STABLE.x + u * Math.cos(STABLE.rotY) + v * Math.sin(STABLE.rotY), z: STABLE.z - u * Math.sin(STABLE.rotY) + v * Math.cos(STABLE.rotY) });

  // ----- the town's houses -----
  const hearths = []; // world { x, y, z }: where a lit hearth's smoke leaves a roof
  const houseOf = (spec, build) => {
    const plot = { id: spec.id, x: spec.x, z: spec.z, rotY: spec.rotY, length: spec.length, width: spec.width, seed: Math.round(hash2(spec.x * 10, spec.z * 10) * 1e6), door: ['front', 0] };
    const { c, floor } = raiseHouse(plot, { build }, hMap);
    built.add(c.g);
    for (const sm of c.smokes) {
      const p = houseToWorld(plot, sm.u, sm.v);
      hearths.push({ ...toWorld(p.x, p.z), y: floor + sm.y });
    }
    c.g.updateMatrixWorld(true);
    for (const m of c.openings) {
      m.updateWorldMatrix(true, false);
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      geo.applyMatrix4(new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(m.matrixWorld));
      for (const name of Object.keys(geo.attributes)) if (name !== 'position') geo.deleteAttribute(name);
      glass.push({ geo, lit: m.userData.lit ?? 0 });
      m.parent.remove(m);
    }
    for (const e of c.embers) e.parent.remove(e);
    return { c, plot, floor };
  };
  for (const spec of HOUSES) {
    const { c, plot, floor } = houseOf(spec, spec.build);
    for (const k of houseColliders(plot, c)) {
      if (k.r !== undefined) mapCircle(k.x, k.z, k.r);
      else mapRect(k.x, k.z, k.halfX, k.halfZ, Math.atan2(k.sin, k.cos));
    }
    keepClear.push({ x: spec.x, z: spec.z, hx: spec.length / 2 + 0.9, hz: spec.width / 2 + 1.0, rotY: spec.rotY });
    const w = toWorld(spec.x, spec.z);
    blocks.push({ ...turnedRect(w.x, w.z, spec.length / 2 + 0.3, spec.width / 2 + 0.3, spec.rotY + MAP_TURN), wallX: spec.length / 2, wallZ: spec.width / 2, eave: floor + c.eave + 0.5, top: floor + c.peak + 0.45 });
  }
  for (const b of BACKDROP) {
    houseOf(b, (c) => {
      // (cob, no frame: they are seen only from afar, and should cost little)
      c.shell({ eave: b.eave, pitch: 50, walls: 'cob', wash: b.wash, roof: b.eave > 2.3 ? 'gable' : 'halfhip', thatch: b.thatch, ridge: Array.isArray(b.thatch) ? 'none' : 'roll', thick: Array.isArray(b.thatch) ? 0.1 : undefined });
      if (Array.isArray(b.thatch)) tileCourses(c, b.length / 2);
      c.door('front', -b.length * 0.2, { h: 1.55, step: false });
      c.window('front', b.length * 0.22, { shutter: 'side' });
      if (b.eave > 2.3) c.window('front', -b.length * 0.2, { y: b.eave - 0.5 });
      c.smoke('hole', 0.5, { lit: false });
    });
    keepClear.push({ x: b.x, z: b.z, hx: b.length / 2 + 0.8, hz: b.width / 2 + 0.9, rotY: b.rotY });
  }
  // the church's tower, over the roofs to the south: the town has its parish
  {
    const g = new THREE.Group();
    const x = -10;
    const z = 47;
    const y = landMap(x, z) - 0.5;
    g.position.set(x, y, z);
    g.rotation.y = 0.15;
    g.add(mesh(box(4.0, 12, 4.0), tone(STONE, 1.02), { y: 6 }));
    g.add(mesh(box(4.2, 0.4, 4.2), tone(STONE_DARK, 1.0), { y: 12 }));
    for (const [sx, sz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      g.add(mesh(box(sx ? 0.05 : 0.6, 1.2, sz ? 0.05 : 0.6), 0x2a241e, { x: sx * 2.02, y: 10.4, z: sz * 2.02, shadow: false }));
      for (const k of [-1, 1]) g.add(mesh(box(0.3, 12.2, 0.3), STONE_DARK, { x: sx ? sx * 2.05 : k * 2.05, y: 6, z: sz ? sz * 2.05 : k * 2.05 }));
    }
    g.add(mesh(new THREE.ConeGeometry(3.1, 4.2, 4), 0x6a6a72, { y: 14.3, ry: Math.PI / 4 }));
    g.add(mesh(box(7.5, 5.5, 6.5), tone(STONE, 0.98), { y: 2.5, z: -6.0 }));
    g.add(mesh(hull([[-3.9, 5.2, -9.4], [3.9, 5.2, -9.4], [-3.9, 5.2, -2.6], [3.9, 5.2, -2.6], [0, 8.4, -9.4], [0, 8.4, -2.6]]), 0x7a6a5a));
    built.add(g);
  }

  // ----- the market cross on its steps, and the holly beside it -----
  {
    const g = new THREE.Group();
    const y = hMap(CROSS.x, CROSS.z);
    g.position.set(CROSS.x, y, CROSS.z);
    g.rotation.y = 0.2;
    const crng = makeRng(88);
    [[2.9, 0], [2.2, 1], [1.5, 2]].forEach(([w, k]) => {
      g.add(mesh(box(w, 0.5, w), tone(k % 2 ? STONE : 0x9a968c, 0.96 + crng() * 0.08), { y: -0.1 + k * 0.26 }));
      // the steps' edges worn and their joints showing
      for (const s of [-1, 1]) g.add(mesh(box(w + 0.02, 0.03, 0.04), tone(STONE_DARK, 0.85), { y: 0.15 + k * 0.26, z: s * (w / 2 - 0.4), shadow: false }));
    });
    g.add(mesh(box(0.66, 0.42, 0.66), tone(STONE_DARK, 1.05), { y: 0.95 }));
    g.add(mesh(cyl(0.11, 0.15, 2.6, 8), tone(STONE, 1.05), { y: 2.45 }));
    g.add(mesh(box(0.16, 0.5, 0.16), tone(STONE, 1.08), { y: 3.85 }));
    g.add(mesh(box(0.5, 0.14, 0.14), tone(STONE, 1.08), { y: 3.9 }));
    g.add(mesh(box(0.2, 0.08, 0.2), tone(STONE_DARK, 1.0), { y: 3.68 }));
    // lichen on the north faces, and a market-day basket left on the steps
    g.add(mesh(box(0.3, 0.2, 0.02), 0x9aa06a, { y: 0.9, z: -0.335, shadow: false }));
    g.add(mesh(cyl(0.17, 0.13, 0.2, 8), 0xa98a55, { x: 0.8, y: 0.52, z: 0.75 }));
    g.add(mesh(cyl(0.18, 0.18, 0.03, 8), 0xb5372a, { x: 0.8, y: 0.63, z: 0.75, shadow: false }));
    built.add(g);
    mapCircle(CROSS.x, CROSS.z, 1.75);
    keepClear.push({ x: CROSS.x, z: CROSS.z, r: 2.0 });
  }

  // ----- the yard's things -----
  const yard = raiseCottage({ id: 'hollin-yard', length: 0, width: 0 }, { ground: hMap, seed: 4711 });
  built.add(yard.g);
  // the water trough before the stable: a long stone trough, a pail beside it
  {
    const g = yard.at(TROUGH.x, TROUGH.z, 0.05);
    // hewn from one stone: its floor, two long sides and two ends, the water standing near the brim
    g.add(mesh(box(0.6, 0.3, 1.8), tone(STONE, 0.92), { y: 0.0 }));
    for (const s of [-1, 1]) {
      g.add(mesh(box(0.1, 0.5, 1.8), tone(STONE, 0.96 + s * 0.03), { x: s * 0.25, y: 0.2 }));
      g.add(mesh(box(0.6, 0.5, 0.1), tone(STONE_DARK, 1.05), { y: 0.2, z: s * 0.85 }));
    }
    g.add(mesh(box(0.42, 0.02, 1.62), 0x55767e, { y: 0.38, shadow: false }));
    g.add(mesh(box(0.2, 0.012, 0.3), 0x7a9aa0, { x: 0.06, y: 0.392, z: -0.3, shadow: false })); // the sky in it
    yard.bucket(TROUGH.x + 0.6, TROUGH.z + 1.15, { water: true });
    mapRect(TROUGH.x, TROUGH.z, 0.4, 1.05, 0);
    keepClear.push({ x: TROUGH.x, z: TROUGH.z, r: 1.4 });
  }
  // the tie rail, and the mounting block at its end
  {
    const g = yard.at(RAIL.x, RAIL.z);
    for (const s of [-1, 1]) g.add(mesh(cyl(0.07, 0.09, 1.5, 6), tone(WOOD_DARK, 1.1), { y: 0.55, z: s * 1.4 }));
    g.add(mesh(cyl(0.05, 0.05, 3.1, 6), WOOD_PALE, { y: 1.0, rx: Math.PI / 2 }));
    g.add(mesh(box(0.1, 0.1, 0.1), ROPE, { y: 1.0, z: 0.1, shadow: false }));
    mapRect(RAIL.x, RAIL.z, 0.12, 1.45, 0);
    const b = yard.at(RAIL.x + 1.3, RAIL.z + 0.85, 0);
    b.add(mesh(box(0.95, 0.36, 0.8), tone(STONE, 1.0), { y: 0.1 }));
    b.add(mesh(box(0.95, 0.34, 0.42), tone(STONE, 0.94), { y: 0.43, z: -0.19 }));
    b.add(mesh(box(0.98, 0.04, 0.44), tone(STONE_DARK, 0.9), { y: 0.61, z: -0.19, shadow: false }));
    mapRect(RAIL.x + 1.3, RAIL.z + 0.85, 0.5, 0.42, 0);
    keepClear.push({ x: RAIL.x + 0.8, z: RAIL.z + 0.6, r: 2.6 });
  }
  // fodder: trusses of hay stacked against the stable's north gable, a thatched rick beyond
  {
    const n = stableAt(STABLE.length / 2 + 0.75, 0);
    const g = yard.at(n.x, n.z, 0);
    const truss = (x, y, z, ry, k) => {
      const t = mesh(box(0.95, 0.42, 0.5), tone(0xc8ab5c, 0.9 + k * 0.12), { x, y: y + 0.21, z, ry });
      g.add(t);
      g.add(mesh(box(0.05, 0.44, 0.52), tone(ROPE, 0.8), { x: x + Math.cos(ry) * 0.22, y: y + 0.21, z: z - Math.sin(ry) * 0.22, ry, shadow: false }));
      g.add(mesh(box(0.05, 0.44, 0.52), tone(ROPE, 0.8), { x: x - Math.cos(ry) * 0.22, y: y + 0.21, z: z + Math.sin(ry) * 0.22, ry, shadow: false }));
    };
    truss(-0.6, 0, 0.05, 0.05, 0);
    truss(0.45, 0, 0.1, -0.08, 0.5);
    truss(1.5, 0, 0.0, 0.1, 0.2);
    truss(0.0, 0.42, 0.05, 0.12, 0.8);
    truss(1.0, 0.42, 0.12, -0.05, 0.4);
    truss(-0.9, 0, -0.75, 1.45, 0.6);
    mapRect(n.x + 0.45, n.z - 0.2, 1.3, 0.75, 0);
    yard.rick(-16.0, -13.0, { r: 1.05, h: 2.1 });
    yard.tool(-12.0, -11.7, { kind: 'pitchfork', ry: 2.6 });
    keepClear.push({ x: -14.3, z: -12.0, r: 3.0 });
  }
  // the dealer's booth: a board on trestles under an awning, his stool, his tally of prices on a post
  {
    const g = yard.at(BOOTH.x, BOOTH.z, -Math.PI / 2 + 0.1);
    // (this group's +z looks west, at the road; its +x runs south)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) g.add(mesh(box(0.05, 0.76, 0.05), WOOD_DARK, { x: s * 0.55, y: 0.35, z: t * 0.15, rx: t * 0.22 }));
    }
    g.add(mesh(box(1.5, 0.05, 0.62), WOOD_PALE, { y: 0.74 }));
    g.add(mesh(box(0.44, 0.02, 0.34), 0x3f5a78, { x: 0.25, y: 0.775, shadow: false })); // a cloth spread for the coin
    for (let i = 0; i < 5; i++) g.add(mesh(cyl(0.028, 0.028, 0.012 + (i % 2) * 0.01, 7), 0xc9c6bc, { x: 0.18 + i * 0.035, y: 0.79, z: -0.05 + (i % 3) * 0.04, shadow: false })); // silver pennies
    g.add(mesh(cyl(0.06, 0.07, 0.2, 7), 0x9c5e3c, { x: -0.45, y: 0.86 })); // a jug of ale
    g.add(mesh(cyl(0.045, 0.04, 0.09, 7), 0x7a5a3a, { x: -0.25, y: 0.81, z: 0.12 }));
    g.add(mesh(box(0.16, 0.06, 0.12), 0x5a3a22, { x: -0.05, y: 0.8, z: -0.12 })); // his purse
    // the stool behind it
    g.add(mesh(cyl(0.16, 0.16, 0.05, 7), WOOD_PALE, { y: 0.42, z: -0.75 }));
    for (let i = 0; i < 3; i++) g.add(mesh(box(0.04, 0.42, 0.04), WOOD_DARK, { x: Math.cos(i * 2.1) * 0.1, y: 0.2, z: -0.75 + Math.sin(i * 2.1) * 0.1 }));
    // the awning: a striped cloth on four poles, sloping back
    for (const [x, z, h] of [[-0.85, 0.55, 1.95], [0.85, 0.55, 1.95], [-0.85, -1.0, 2.25], [0.85, -1.0, 2.25]]) g.add(mesh(cyl(0.035, 0.04, h + 0.3, 5), WOOD_DARK, { x, y: (h - 0.3) / 2, z }));
    const slope = Math.atan2(0.3, 1.55);
    for (let i = 0; i < 6; i++) g.add(mesh(box(0.32, 0.03, 1.7), i % 2 ? 0xd8cfae : 0x8c3a2e, { x: -0.8 + i * 0.32, y: 2.12, z: -0.22, rx: -slope }));
    for (let i = 0; i < 6; i++) g.add(mesh(box(0.32, 0.16, 0.02), i % 2 ? 0xd8cfae : 0x8c3a2e, { x: -0.8 + i * 0.32, y: 1.88, z: 0.6, shadow: false }));
    // the tally board: three rows, each a horse's head drawn in chalk and the strokes of its price
    const t = new THREE.Group();
    t.position.set(0.95, 0, 0.1);
    t.rotation.y = -0.35;
    g.add(t);
    t.add(mesh(cyl(0.05, 0.06, 1.9, 6), WOOD_DARK, { y: 0.8 }));
    t.add(mesh(box(0.72, 0.62, 0.04), 0x3a3026, { y: 1.42, z: 0.05 }));
    t.add(mesh(box(0.78, 0.05, 0.06), WOOD, { y: 1.75, z: 0.05 }));
    const CHALK = 0xe8e2d0;
    for (let r = 0; r < 3; r++) {
      const y = 1.6 - r * 0.18;
      // a horse's head: a muzzle, a neck, an ear
      t.add(mesh(box(0.09, 0.025, 0.01), CHALK, { x: -0.23, y, z: 0.075, rz: -0.6, shadow: false }));
      t.add(mesh(box(0.02, 0.08, 0.01), CHALK, { x: -0.27, y: y - 0.02, z: 0.075, rz: 0.3, shadow: false }));
      t.add(mesh(box(0.012, 0.03, 0.01), CHALK, { x: -0.25, y: y + 0.045, z: 0.075, shadow: false }));
      const strokes = [5, 7, 4][r];
      for (let k = 0; k < strokes; k++) {
        const across = k === 4 || k === 9;
        t.add(mesh(box(across ? 0.12 : 0.012, across ? 0.012 : 0.09, 0.01), CHALK, { x: across ? -0.04 + (k - 4) * 0.025 : -0.1 + k * 0.04 + (k > 4 ? 0.03 : 0), y, z: 0.076, rz: across ? 0.4 : 0, shadow: false }));
      }
    }
    // a halter hung on the post's peg
    t.add(mesh(box(0.15, 0.03, 0.03), WOOD_DARK, { y: 1.0, z: 0.09 }));
    const halter = mesh(new THREE.TorusGeometry(0.11, 0.018, 4, 8), ROPE, { y: 0.85, z: 0.11 });
    halter.scale.y = 1.4;
    t.add(halter);
    mapRect(BOOTH.x + 0.2, BOOTH.z, 0.85, 1.05, 0.1);
    keepClear.push({ x: BOOTH.x, z: BOOTH.z, r: 1.6 });
  }
  // the signpost by the road north: two arms, one for the lake and the fells, one back the way he came
  {
    const g = yard.at(SIGN.x, SIGN.z, 0.55); // turned a little across the road, so its arms are read as one comes up it
    g.add(mesh(cyl(0.08, 0.1, 2.5, 6), tone(0x6e6150, 1.05), { y: 1.05 }));
    g.add(mesh(cone(0.11, 0.12, 6), WOOD_DARK, { y: 2.36 }));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      g.add(mesh(lump(0.12 + (i % 2) * 0.04), tone(STONE, 0.9 + i * 0.04), { x: Math.cos(a) * 0.2, y: 0.03, z: Math.sin(a) * 0.2 }));
    }
    const arm = (y, dir, tilt) => {
      // a board with a pointed end, toward -z (north) for dir -1, +z (south) for dir 1
      const z0 = dir * 0.06;
      const z1 = dir * 0.95;
      const zt = dir * 1.12;
      const pts = [];
      for (const x of [-0.03, 0.03]) pts.push([x, y - 0.1, z0], [x, y + 0.1, z0], [x, y - 0.1, z1], [x, y + 0.1, z1], [x, y, zt]);
      const m = mesh(hull(pts), tone(0x9a8664, 0.95), { rx: tilt });
      g.add(m);
      for (const s of [-1, 1]) {
        for (let k = 0; k < 4; k++) g.add(mesh(box(0.01, 0.06 - (k % 2) * 0.02, 0.1 + (k % 3) * 0.04), INK, { x: s * 0.034, y: y + (k % 2 ? 0.02 : -0.01), z: dir * (0.25 + k * 0.17), rx: tilt, shadow: false }));
      }
      g.add(mesh(box(0.08, 0.06, 0.06), WOOD_DARK, { y, z: dir * 0.02 }));
    };
    arm(2.0, -1, 0.04);
    arm(1.68, 1, -0.05);
    mapCircle(SIGN.x, SIGN.z, 0.3);
    keepClear.push({ x: SIGN.x, z: SIGN.z, r: 0.7 });
  }
  // the paddock's fence, post and rail, its gate on the yard side; a hay rack and a tub within
  {
    const P = PADDOCK;
    const gz0 = P.gate - P.gateW / 2;
    const gz1 = P.gate + P.gateW / 2;
    const runs = [
      [[P.x0, gz0], [P.x0, P.z0], [P.x1, P.z0], [P.x1, P.z1], [P.x0, P.z1], [P.x0, gz1]],
    ];
    const frng = makeRng(512);
    for (const pts of runs) {
      for (const k of railFence(built, hMap, pts, {}, frng)) mapRect(k.x, k.z, k.half + 0.1, 0.13, -k.rotY);
    }
    // the gate: two heavy posts, the leaf shut on its hinges: five bars and a brace
    for (const z of [gz0, gz1]) built.add(mesh(box(0.18, 1.7, 0.18), tone(0x5e5242, 1.0), { x: P.x0, y: hMap(P.x0, z) + 0.6, z }));
    const gate = new THREE.Group();
    gate.position.set(P.x0, hMap(P.x0, gz1), gz1 - 0.1);
    for (let k = 0; k < 5; k++) gate.add(mesh(box(0.06, 0.09, P.gateW - 0.24), tone(WOOD_PALE, 0.92 + k * 0.03), { y: 0.25 + k * 0.22, z: -(P.gateW - 0.2) / 2 }));
    for (const z of [-0.06, -(P.gateW - 0.26)]) gate.add(mesh(box(0.08, 1.15, 0.1), WOOD, { y: 0.66, z }));
    span(gate, [0, 0.27, -0.1], [0, 1.1, -(P.gateW - 0.3)], 0.08, 0.06, WOOD);
    gate.add(mesh(box(0.05, 0.05, 0.2), IRON, { x: 0.03, y: 0.9, z: -(P.gateW - 0.28), shadow: false })); // its latch
    built.add(gate);
    mapRect(P.x0, P.gate, 0.12, P.gateW / 2 + 0.1, 0);
    // the hay rack within: a slatted crib on legs, hay heaped in it
    const r = yard.at(13.2, -14.8, 0.4);
    for (const [x, z] of [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]]) r.add(mesh(box(0.08, 1.3, 0.08), WOOD_DARK, { x, y: 0.6, z }));
    for (const s of [-1, 1]) {
      r.add(mesh(box(1.7, 0.07, 0.07), WOOD, { y: 1.2, z: s * 0.5 }));
      r.add(mesh(box(1.7, 0.07, 0.07), WOOD, { y: 0.62, z: s * 0.18 }));
      for (let k = 0; k < 7; k++) span(r, [-0.75 + k * 0.25, 0.62, s * 0.18], [-0.75 + k * 0.25, 1.2, s * 0.5], 0.035, 0.035, WOOD_DARK);
    }
    r.add(mesh(hull([[-0.75, 0.66, -0.15], [0.75, 0.66, -0.15], [-0.75, 0.66, 0.15], [0.75, 0.66, 0.15], [-0.78, 1.25, -0.45], [0.78, 1.25, -0.45], [-0.78, 1.25, 0.45], [0.78, 1.25, 0.45], [-0.5, 1.42, 0.1], [0.2, 1.46, -0.1], [0.6, 1.38, 0.05]]), tone(0xb8984f, 0.95)));
    for (let k = 0; k < 5; k++) r.add(mesh(cone(0.1, 0.3, 3), tone(0xc8ab5c, 0.85 + k * 0.06), { x: -0.6 + k * 0.3, y: 1.42, z: (k % 2 ? 0.2 : -0.2), rz: (k - 2) * 0.25, shadow: false }));
    for (let k = 0; k < 4; k++) r.add(mesh(box(0.4, 0.03, 0.14), tone(0xc8ab5c, 0.8 + k * 0.08), { x: -0.9 + k * 0.6, y: 0.02, z: (k % 2 ? 0.6 : -0.7), ry: k, shadow: false }));
    mapRect(13.2, -14.8, 0.95, 0.6, 0.4);
    yard.tub(6.6, -12.4, { r: 0.45 });
    mapCircle(6.6, -12.4, 0.5);
    keepClear.push({ x: 13.2, z: -14.8, r: 1.6 }, { x: 6.6, z: -12.4, r: 0.8 });
  }
  // the dealer's dog, asleep in the dust by his booth
  yard.beast(2.3, -2.7, { kind: 'dog', lying: true, ry: 2.2, colour: 0x8a6a44 });
  // a two-wheeled cart left by the stable's south end, its shafts down on the ground
  {
    const g = yard.at(-13.6, 2.4, 0.35);
    const tilt = -0.12;
    const bed = new THREE.Group();
    bed.position.y = 0.72;
    bed.rotation.z = tilt;
    g.add(bed);
    bed.add(mesh(box(1.7, 0.08, 1.05), tone(WOOD, 0.95), {}));
    for (const s of [-1, 1]) {
      bed.add(mesh(box(1.7, 0.3, 0.06), tone(WOOD_PALE, 0.9), { y: 0.18, z: s * 0.52 }));
      bed.add(mesh(box(2.9, 0.08, 0.08), WOOD_DARK, { x: 1.1, y: -0.08, z: s * 0.4 })); // the shafts
    }
    bed.add(mesh(box(0.06, 0.3, 1.05), tone(WOOD_PALE, 0.85), { x: -0.84, y: 0.18 }));
    for (let i = 0; i < 3; i++) bed.add(mesh(lump(0.22), tone(0xc8ab5c, 0.9 + i * 0.06), { x: -0.4 + i * 0.4, y: 0.24, z: (i % 2) * 0.15 - 0.05 }));
    for (const s of [-1, 1]) {
      const wheel = new THREE.Group();
      wheel.position.set(-0.05, 0.62, s * 0.68);
      g.add(wheel);
      wheel.add(mesh(new THREE.TorusGeometry(0.58, 0.05, 4, 12), WOOD_DARK, {}));
      wheel.add(mesh(cyl(0.11, 0.11, 0.2, 7), WOOD, { rx: Math.PI / 2 }));
      for (let k = 0; k < 6; k++) wheel.add(mesh(box(0.05, 1.1, 0.04), tone(WOOD, 0.9), { rz: (k / 6) * Math.PI }));
    }
    mapRect(-13.6, 2.4, 1.6, 0.85, 0.35);
    keepClear.push({ x: -13.2, z: 2.4, r: 2.0 });
  }
  // the muck heap behind the stable, a fork stood in it
  yard.midden(-16.0, -3.8, { r: 1.0 });
  yard.tool(-15.7, -3.4, { kind: 'pitchfork', ry: 1.2, lean: 0.35 });
  keepClear.push({ x: -16.0, z: -3.8, r: 1.4 });
  // straw dragged out of the stalls and trodden into the yard
  {
    const srng = makeRng(77);
    for (let i = 0; i < 18; i++) {
      const p = stableAt((srng() - 0.5) * STABLE.length, STABLE.depth / 2 + 0.6 + srng() * 3.0);
      built.add(mesh(box(0.14 + srng() * 0.2, 0.015, 0.1 + srng() * 0.12), tone(0xa08a58, 0.8 + srng() * 0.25), { x: p.x, y: hMap(p.x, p.z) + 0.035, z: p.z, ry: srng() * 3.14, shadow: false }));
    }
  }
  // a few more signs of life: a barrow by the stable, a basket and a sack set down in the market, hens scratching there
  yard.barrow(-9.0, 1.9, { ry: 1.2, load: 0x6a553d });
  for (const [x, z, ry, kind] of [[-0.8, 14.8, 0.5, 'hen'], [-1.4, 15.4, 2.5, 'hen'], [-0.3, 15.9, 4.0, 'cock']]) {
    yard.beast(x, z, { kind, ry });
    mapCircle(x, z, 0.14); // (he walks round a hen, not through it)
  }
  yard.basket(4.2, 15.0, {});
  yard.sack(4.7, 14.8, {});
  // the yard kit's colliders, carried out into the world
  for (const k of yard.colliders) {
    if (k.r !== undefined) mapCircle(k.u, k.v, k.r);
    else if (k.ry !== undefined) mapRect(k.u, k.v, k.halfU, k.halfV, k.ry);
    else mapRect((k.u0 + k.u1) / 2, (k.v0 + k.v1) / 2, (k.u1 - k.u0) / 2, (k.v1 - k.v0) / 2, 0);
  }
  // cobbles: set in rows before the stalls, where the hooves stand most — each stone's face only, laid on the
  // ground just proud of it, the trodden earth showing dark between; the rows thin out raggedly into the yard
  {
    const crng = makeRng(99);
    const TONES = [0x8d8a82, 0x7f7a70, 0x9a968c, 0x857a6a];
    const faces = TONES.map(() => []);
    const rows = 9;
    for (let r = 0; r < rows; r++) {
      const v = STABLE.depth / 2 + 0.18 + r * 0.21;
      for (let u = -STABLE.length / 2 + (r % 2) * 0.13; u < STABLE.length / 2; u += 0.26) {
        if (r > 4 && crng() < (r - 4) * 0.2) continue; // the paving gives out, stone by stone
        const w = 0.2 + crng() * 0.04;
        const d = 0.16 + crng() * 0.03;
        const turn = (crng() - 0.5) * 0.25;
        const corners = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => {
          const p = stableAt(u + a * Math.cos(turn) - b * Math.sin(turn), v + a * Math.sin(turn) + b * Math.cos(turn));
          return [p.x, hMap(p.x, p.z) + 0.03, p.z];
        });
        const mid = stableAt(u, v);
        if (Math.hypot(mid.x - TROUGH.x, mid.z - TROUGH.z) < 1.15) continue;
        const f = faces[Math.floor(crng() * TONES.length)];
        f.push(...corners[0], ...corners[2], ...corners[1], ...corners[0], ...corners[3], ...corners[2]);
      }
    }
    faces.forEach((f, i) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(f, 3));
      built.add(mesh(geo, TONES[i], { shadow: false }));
    });
  }

  // ----- trees -----
  const near = makeBatch({ sway: true });
  const far = makeBatch({ sway: true });
  const trng = makeRng(2024);
  holly(near, trng, { x: HOLLY.x, z: HOLLY.z, s: 1.0, ry: 0.4 }, hMap(HOLLY.x, HOLLY.z) - 0.05);
  mapCircle(HOLLY.x, HOLLY.z, 0.55);
  keepClear.push({ x: HOLLY.x, z: HOLLY.z, r: 1.4 });
  const NEAR_TREES = [
    { x: 21.2, z: -4.5, s: 1.3, kind: 'oak' },
    { x: -20.6, z: -7.0, s: 1.15, kind: 'oak' },
    { x: -5.4, z: -19.6, s: 1.0, kind: 'birch' },
    { x: -6.9, z: -18.3, s: 0.85, kind: 'birch' },
    { x: 19.6, z: 9.6, s: 1.1, kind: 'oak' },
    { x: -19.4, z: 7.5, s: 0.95, kind: 'birch' },
  ];
  for (const t of NEAR_TREES) {
    const y = hMap(t.x, t.z) - 0.08;
    const tt = { ...t, ry: trng() * 6.28 };
    if (t.kind === 'oak') oak(near, trng, tt, y);
    else birch(near, trng, tt, y);
    mapCircle(t.x, t.z, 0.45 * t.s);
    keepClear.push({ x: t.x, z: t.z, r: 0.6 * t.s });
  }
  // a ring of wood beyond the bound, and the far forest up the hills — none in the town, none on the road
  const clearOfTown = (x, z) => !(z > 16 && Math.abs(x) < 26 && z < 60);
  const clearOfRoad = (x, z, w) => Math.abs(x - roadX(z)) > w || z > 20;
  let planted = 0;
  for (let tries = 0; tries < 2000 && planted < 40; tries++) {
    const a = trng() * Math.PI * 2;
    const r = 29 + trng() * 30;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!clearOfTown(x, z) || !clearOfRoad(x, z, 6)) continue;
    const t = { x, z, s: 0.85 + trng() * 0.8, ry: trng() * 6.28 };
    const k = trng();
    const y = surface(x, z) - 0.15;
    if (k < 0.45) oak(near, trng, t, y, { detail: 0, blobs: 3 });
    else if (k < 0.85) pine(near, trng, t, y, { boughs: 4, spokes: 6 });
    else birch(near, trng, t, y, { detail: 0 });
    planted++;
  }
  planted = 0;
  for (let tries = 0; tries < 3000 && planted < 140; tries++) {
    const a = trng() * Math.PI * 2;
    const r = Math.sqrt(60 * 60 + trng() * (210 * 210 - 60 * 60));
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (!clearOfTown(x, z) || !clearOfRoad(x, z, 9)) continue;
    if (fbm2(x * 0.02 + 5, z * 0.02 - 3, 2) < 0.42) continue; // in woods and copses, not evenly
    const t = { x, z, s: 1.4 + trng() * 1.4, ry: trng() * 6.28 };
    const y = surface(x, z) - 0.3;
    if (trng() < 0.35) oak(far, trng, t, y, { detail: 0, blobs: 2, seg: 4 });
    else pine(far, trng, t, y, { boughs: 3, spokes: 5, seg: 4 });
    planted++;
  }
  const leafMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.08);
  const nearTrees = near.build(leafMat);
  nearTrees.name = 'hollin-trees';
  const farTrees = far.build(leafMat, { cast: false, receive: false });
  farTrees.name = 'hollin-forest';
  root.add(nearTrees, farTrees);

  // ----- the grass and the flowers -----
  const cleared = (x, z, pad = 0) => {
    for (const k of keepClear) {
      if (k.r !== undefined) {
        if (Math.hypot(x - k.x, z - k.z) < k.r + pad) return true;
      } else {
        const dx = x - k.x;
        const dz = z - k.z;
        const u = dx * Math.cos(k.rotY) - dz * Math.sin(k.rotY);
        const v = dx * Math.sin(k.rotY) + dz * Math.cos(k.rotY);
        if (Math.abs(u) < k.hx + pad && Math.abs(v) < k.hz + pad) return true;
      }
    }
    // the paddock's fence line
    const onFence = (Math.abs(x - PADDOCK.x0) < 0.3 || Math.abs(x - PADDOCK.x1) < 0.3) && z > PADDOCK.z0 - 0.3 && z < PADDOCK.z1 + 0.3;
    const onRail = (Math.abs(z - PADDOCK.z0) < 0.3 || Math.abs(z - PADDOCK.z1) < 0.3) && x > PADDOCK.x0 - 0.3 && x < PADDOCK.x1 + 0.3;
    return onFence || onRail;
  };
  const bladeMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 0.11, { upNormals: true });
  const grng = makeRng(2718);
  const tufts = [];
  for (let tries = 0; tries < 40000 && tufts.length < 1450; tries++) {
    const a = grng() * Math.PI * 2;
    const r = Math.sqrt(grng()) * 44;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (grng() > 1 - smoothstep(r, 22, 44) * 0.8) continue;
    const dirt = dirtAt(x, z);
    if (grng() < dirt * 1.4 || cleared(x, z)) continue;
    const grazed = inPaddock(x, z);
    tufts.push({ x, z, ry: grng() * 6.28, size: 0.8 + grng() * 0.6, tall: (grazed ? 0.55 : 0.8) + grng() * 0.5, dry: Math.min(1, dirt * 1.6) * 0.7, tone: 0.9 + grng() * 0.2 });
  }
  const grass = plantTufts(tuftGeometry(grng, { blades: 4, height: 0.34, width: 0.05, splay: 0.42 }), bladeMat, tufts, hMap);
  grass.name = 'hollin-grass';
  const meadow = [];
  for (let tries = 0; tries < 20000 && meadow.length < 130; tries++) {
    const a = grng() * Math.PI * 2;
    const r = 8 + Math.sqrt(grng()) * 34;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (inPaddock(x, z, 0.5) || dirtAt(x, z) > 0.04 || cleared(x, z, 0.3)) continue;
    if (grng() > smoothstep(fbm2(x * 0.08 + 100.5, z * 0.08 - 60.2, 2), 0.45, 0.7)) continue;
    meadow.push({ x, z, ry: grng() * 6.28, size: 0.85 + grng() * 0.5, tall: 0.8 + grng() * 0.5, dry: 0.25 + grng() * 0.3, tone: 0.95 + grng() * 0.15 });
  }
  const tall = plantTufts(tuftGeometry(grng, { blades: 5, height: 0.72, width: 0.045, splay: 0.3, bend: 0.5 }), bladeMat, meadow, hMap);
  tall.name = 'hollin-meadow';
  const blooms = makeBatch({ sway: true });
  for (let n = 0; n < 22; n++) {
    const a = grng() * Math.PI * 2;
    const r = 6 + Math.sqrt(grng()) * 32;
    const px = Math.cos(a) * r;
    const pz = Math.sin(a) * r;
    const kind = Math.floor(grng() * FLOWERS.length);
    const count = 5 + Math.floor(grng() * 8);
    for (let i = 0; i < count; i++) {
      const aa = grng() * Math.PI * 2;
      const d = Math.sqrt(grng()) * (0.8 + grng() * 1.2);
      const x = px + Math.cos(aa) * d;
      const z = pz + Math.sin(aa) * d;
      const geo = flowerGeometry(grng, FLOWERS[kind]);
      const s = 0.85 + grng() * 0.6;
      const ry = grng() * 6.28;
      if (dirtAt(x, z) > 0.25 || cleared(x, z) || inPaddock(x, z, 0.3)) continue;
      blooms.add(geo, { x, y: hMap(x, z), z, ry, s });
    }
  }
  const flowers = blooms.build(bladeMat, { cast: false });
  flowers.name = 'hollin-flowers';
  root.add(grass, tall, flowers);

  // ----- bake what never moves -----
  bakeDeep(built, { smallBelow: 0.36 });
  // the dark of every doorway and window, in one mesh, lit from within after dark
  let glassMesh = null;
  let night = -1;
  if (glass.length) {
    const merged = mergeGeometries(glass.map((w) => w.geo), false);
    merged.setAttribute('color', new THREE.BufferAttribute(new Float32Array(merged.attributes.position.count * 3), 3));
    glassMesh = new THREE.Mesh(merged, new THREE.MeshBasicMaterial({ vertexColors: true }));
    glassMesh.name = 'hollin-windows';
    root.add(glassMesh);
  }
  const relight = () => {
    if (!glassMesh || Math.abs(daylight.night - night) < 0.01) return;
    night = daylight.night;
    const colours = glassMesh.geometry.attributes.color;
    const c = new THREE.Color();
    let o = 0;
    for (const w of glass) {
      openingColour(w.lit, night, c);
      for (let i = 0; i < w.geo.attributes.position.count; i++, o++) colours.setXYZ(o, c.r, c.g, c.b);
    }
    colours.needsUpdate = true;
  };
  relight();

  // ----- the horses -----
  const horses = [];
  const stand = (opts, x, z, face) => {
    const h = buildHorse(opts);
    const w = toWorld(x, z);
    h.group.position.set(w.x, opts.floor ?? hMap(x, z), w.z);
    h.group.rotation.y = mapToWorldFacing(face);
    h.where = { x: w.x, z: w.z, facing: h.group.rotation.y };
    scene.add(h.group);
    horses.push(h);
    // three circles along his length keep a man off him
    for (const k of HORSE.collide) mapCircle(x + Math.sin(face) * k.z, z + Math.cos(face) * k.z, k.r);
    return h;
  };
  // in the stalls, heads out over the bars
  const inStalls = [
    { coat: 0x7a4a2a, mane: 0x2a1a10, saddled: true, seed: 3 }, // a bay, saddled for the road
    { coat: 0xb8b2a6, mane: 0x7a756c, halter: true, seed: 8 }, // a grey in a rope halter
    { coat: 0x9a5428, mane: 0xb87a3a, saddled: true, seed: 5 }, // a chestnut, flaxen in mane and tail
  ];
  inStalls.forEach((o, i) => {
    const p = stableAt((stalls.postX[i] + stalls.postX[i + 1]) / 2, 0.88);
    stand({ ...o, dips: false, floor: STABLE.floor }, p.x, p.z, STABLE.rotY);
  });
  // at the rail, saddled and ready: tied short, his head to the rail
  stand({ coat: 0x5a3a24, mane: 0x1e1410, saddled: true, seed: 21 }, RAIL.x + 1.38, RAIL.z, -Math.PI / 2);
  // in the paddock, at grass
  stand({ coat: 0xb08d5a, mane: 0x2e241a, graze: true, seed: 11 }, 9.4, -11.4, 2.3);
  stand({ coat: 0x4a3426, mane: 0x1c1410, graze: true, seed: 14 }, 13.8, -7.6, -0.8);
  stand({ coat: 0x8a5a36, mane: 0x2a1a10, halter: true, seed: 17 }, 11.4, -14.6, 0.5);

  // ----- the dealer, at his gate -----
  const dw = toWorld(DEALER.x, DEALER.z);
  const dealer = buildDealer({ x: dw.x, y: hMap(DEALER.x, DEALER.z), z: dw.z, facing: mapToWorldFacing(DEALER.face) });
  scene.add(dealer.group);
  mapCircle(DEALER.x, DEALER.z, 0.35);
  const paddockHorses = horses.slice(4);
  dealer.look = (into) => {
    const h = paddockHorses[Math.floor(Math.random() * paddockHorses.length)];
    return into.set(h.where.x, h.group.position.y + 1.0, h.where.z);
  };

  // ----- where he comes and goes, and what he can speak to -----
  const sp = toWorld(SPAWN.x, SPAWN.z);
  const spawn = { x: sp.x, z: sp.z, facing: mapToWorldFacing(Math.PI) }; // facing north, up the street into the yard
  const north = toWorld(roadX(-21.2), -21.2);
  const spots = [
    { id: 'dealer', label: 'the horse dealer', x: dealer.x, z: dealer.z, radius: 2.2 },
    { id: 'north-road', label: 'the road north', x: north.x, z: north.z, radius: 2.6 },
    { id: 'south-road', label: 'the road home', x: sp.x, z: sp.z, radius: 2.6 },
  ];
  const mark = (x, z, face) => ({ ...toWorld(x, z), facing: mapToWorldFacing(face) });
  const marks = {
    spawn,
    yard: mark(-1.5, -4.5, Math.PI),
    stable: mark(stableAt(0, STABLE.depth / 2).x, stableAt(0, STABLE.depth / 2).z, STABLE.rotY),
    paddock: mark((PADDOCK.x0 + PADDOCK.x1) / 2, (PADDOCK.z0 + PADDOCK.z1) / 2, -Math.PI / 2),
    paddockGate: mark(PADDOCK.x0, PADDOCK.gate, -Math.PI / 2),
    booth: mark(BOOTH.x, BOOTH.z, -Math.PI / 2),
    trough: mark(TROUGH.x, TROUGH.z, 0),
    rail: mark(RAIL.x, RAIL.z, Math.PI / 2),
    cross: mark(CROSS.x, CROSS.z, 0),
    holly: mark(HOLLY.x, HOLLY.z, 0),
    signpost: mark(SIGN.x, SIGN.z, Math.PI),
    northRoad: { x: north.x, z: north.z, facing: mapToWorldFacing(Math.PI) },
  };

  // ----- the camera's guard -----
  // How much of the line from (x, y, z) along the unit way (dx, dy, dz), `length`
  // long, runs clear before it meets a building (village.js's rule: a line that
  // meets one above its ridge, or above its eaves and climbing more steeply than
  // its roof, passes over it).
  const STEEP = 1.15;
  function sight(x, y, z, dx, dy, dz, length) {
    let clear = length;
    const climb = dy / (Math.hypot(dx, dz) || 1e-6);
    for (const b of blocks) {
      const ox = x - b.x;
      const oz = z - b.z;
      if (ox * ox + oz * oz > (length + 9) * (length + 9)) continue;
      const pu = ox * b.cos - oz * b.sin;
      const pw = ox * b.sin + oz * b.cos;
      const du = dx * b.cos - dz * b.sin;
      const dw2 = dx * b.sin + dz * b.cos;
      const meets = (halfX, halfZ) => {
        let enter = 0;
        let leave = clear;
        for (const [p, d, half] of [[pu, du, halfX], [pw, dw2, halfZ]]) {
          if (Math.abs(d) < 1e-6) {
            if (Math.abs(p) > half) return Infinity;
            continue;
          }
          const t0 = (-half - p) / d;
          const t1 = (half - p) / d;
          enter = Math.max(enter, Math.min(t0, t1));
          leave = Math.min(leave, Math.max(t0, t1));
        }
        return enter >= leave ? Infinity : enter;
      };
      let enter = meets(b.halfX, b.halfZ);
      if (enter === 0) enter = meets(b.wallX, b.wallZ);
      if (enter === Infinity) continue;
      const at = y + dy * enter;
      if (at > b.top || (at > b.eave && climb > STEEP)) continue;
      clear = enter;
    }
    return clear;
  }

  // the town's hearths: a thin thread of smoke from each, leaning with the wind (one pool, one draw call)
  const smoke = createPuffs({ max: 12 + hearths.length * 7 });
  smoke.points.name = 'hollin-smoke';
  scene.add(smoke.points);
  const SMOKE_NEW = new THREE.Color(0x6a635b);
  const SMOKE_OLD = new THREE.Color(0xb5afa6);
  let hearthAcc = 0;
  let hearthTurn = 0;

  function hearthSmoke(dt) {
    hearthAcc += dt * 0.85 * hearths.length;
    while (hearthAcc >= 1) {
      hearthAcc -= 1;
      const at = hearths[hearthTurn++ % hearths.length];
      smoke.spawn({
        x: at.x + (Math.random() - 0.5) * 0.25, y: at.y, z: at.z + (Math.random() - 0.5) * 0.2,
        vx: 0.18 + Math.random() * 0.2, vy: 0.4 + Math.random() * 0.22, vz: 0.07 + Math.random() * 0.12,
        life: 4.5 + Math.random() * 2, size0: 0.26, size1: 1.5, alpha: 0.2, from: SMOKE_NEW, to: SMOKE_OLD,
      });
    }
    smoke.update(dt);
  }
  for (let t = 0; t < 7; t += 0.2) hearthSmoke(0.2); // the fires were lit long before he came: the smoke is up already

  function update(dt, playerPos, camera) {
    windTime.value += dt;
    hearthSmoke(dt);
    for (const h of horses) h.update(dt);
    dealer.update(dt, playerPos);
    if (camera) sky.update(dt, playerPos, camera);
    relight();
  }

  scene.updateMatrixWorld(true);
  return { scene, sky, spawn, bound: { x: 0, z: 0, r: BOUND }, groundAt, colliders, spots, dealer, horses, sight, marks, update };
}
