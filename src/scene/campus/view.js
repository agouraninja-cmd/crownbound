import * as THREE from 'three';
import { makeRng, soup, tintFaces, makeBatch, fbm2 } from '../meshUtils.js';
import { base, FAR } from './terrain.js';

// What is seen from the summit: the Kingdom of Aldermere laid out below, as
// the Map of the Kingdom has it (src/ui/map.js). Highstrand stands in the
// Grimfells; from its rim Lake Laney lies far below to the south-east, with
// the walls of Kingsholt on its farther shore; the sea fills the east; the
// road runs south down the fells and on along the lake's western shore toward
// Hollin Cross; the stream that goes over the western edge comes down the
// mountain as a river and winds across the plain into the lake; far to the
// south-west the Brackenwood is a dark band on the edge of sight; and the
// other fells stand round about to the north, east and west.
//
// The realm's distances are drawn in nearer than they truly are (what is twice
// as far is not drawn twice as far), so all of it sits inside the haze.
// Everything is one vertex-coloured mesh but the sea.
//
//   where they all are: terrain.js FAR (it carves the lake and the river into the plain)

export const PLAIN = FAR.plain;
const LAKE = FAR.lake;
const RIVER = FAR.river;
const ROAD = FAR.road;
const KINGSHOLT = FAR.kingsholt;
const HOLLIN = FAR.hollin;
const BRACKENWOOD = FAR.brackenwood;
const SEA_X = FAR.seaX;

const LAKE_BLUE = 0x4aa3b5;
const FOREST = [0x2f4a2a, 0x36522e, 0x2a4226, 0x3c5a32];

// a flat ribbon laid along a line on the ground (the road, the river), y from yAt(x, z)
function ribbon(batch, pts, width, color, yAt, step = 3) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 0; k < n; k++) out.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
  }
  out.push(pts[pts.length - 1]);
  const pos = [];
  for (let i = 0; i < out.length - 1; i++) {
    const [ax, az] = out[i];
    const [bx, bz] = out[i + 1];
    const L = Math.hypot(bx - ax, bz - az) || 1;
    const nx = (-(bz - az) / L) * (typeof width === 'function' ? width(i / out.length) : width) * 0.5;
    const nz = ((bx - ax) / L) * (typeof width === 'function' ? width(i / out.length) : width) * 0.5;
    const ya = yAt(ax, az);
    const yb = yAt(bx, bz);
    pos.push(ax + nx, ya, az + nz, bx + nx, yb, bz + nz, ax - nx, ya, az - nz);
    pos.push(ax - nx, ya, az - nz, bx + nx, yb, bz + nz, bx - nx, yb, bz - nz);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tintFaces(geo, (x, y, z, ny, c) => {
    c.setHex(color);
    c.multiplyScalar(0.92 + fbm2(x * 0.05, z * 0.05) * 0.16);
  });
  batch.add(geo);
}

export function buildView() {
  const rng = makeRng(1251);
  const g = new THREE.Group();
  g.name = 'far-view';
  const batch = makeBatch();

  // From the Crown, the eye clears the near fells. Two broken ridgelines
  // recede into the haze beyond them, parting for the sea to the east.
  for (const [radius, height, seed] of [[770, 328, 31], [640, 212, 78]]) {
    const pos = [];
    const ridge = (i) => {
      const a = 2 * Math.PI * i / 180;
      const s = Math.sin(a), c = Math.cos(a);
      const n = fbm2(24 * s + seed, 24 * c);
      const coast = Math.max(0, Math.min(1, (0.96 - s) * 4));
      const h = (height * (0.56 + n * 0.67) + 26 * Math.sin(7 * a)) * coast;
      const r = radius + Math.sin(11 * a) * 26 + n * 42;
      return [0, 0.45, 0.78, 1].map(t => {
        const d = r - (1 - t) * (radius * 0.16 + 15 * Math.cos(21 * a));
        return [s * d, PLAIN - 8 + h * t, c * d - 90];
      });
    };
    let prev = ridge(0);
    for (let i = 1; i <= 180; i++) {
      const next = ridge(i);
      for (let j = 0; j < 3; j++) pos.push(...prev[j], ...prev[j + 1], ...next[j], ...next[j], ...prev[j + 1], ...next[j + 1]);
      prev = next;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    tintFaces(geo, (x, y, z, ny, c) => {
      const snow = y > 25 + 23 * Math.sin(x + z);
      c.setHex(snow ? 0xc5d9df : y > -85 ? 0x596485 : 0x335454);
      c.multiplyScalar(0.73 + 0.5 * ny);
    });
    batch.add(geo);
  }

  // (the rest of the Grimfells — west along the chain, north behind it — are part of the
  // ground itself: terrain.js FAR.fells, raised in base())

  // Lake Laney: an uneven oval, shallows paler round its rim
  {
    const SEG = 44;
    const pos = [];
    const edge = [];
    for (let i = 0; i < SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      const w = 1 + (fbm2(Math.cos(a) * 2 + 4, Math.sin(a) * 2) - 0.5) * 0.35;
      edge.push([LAKE.x + Math.cos(a) * LAKE.rx * w, LAKE.z + Math.sin(a) * LAKE.rz * w]);
    }
    for (let i = 0; i < SEG; i++) {
      const [ax, az] = edge[i];
      const [bx, bz] = edge[(i + 1) % SEG];
      const mx = (k) => [LAKE.x + (ax - LAKE.x) * k, LAKE.z + (az - LAKE.z) * k];
      const nx = (k) => [LAKE.x + (bx - LAKE.x) * k, LAKE.z + (bz - LAKE.z) * k];
      const [a1x, a1z] = mx(0.86);
      const [b1x, b1z] = nx(0.86);
      pos.push(LAKE.x, LAKE.y, LAKE.z, b1x, LAKE.y, b1z, a1x, LAKE.y, a1z);
      pos.push(a1x, LAKE.y, a1z, b1x, LAKE.y, b1z, ax, LAKE.y, az);
      pos.push(ax, LAKE.y, az, b1x, LAKE.y, b1z, bx, LAKE.y, bz);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    let f = 0;
    tintFaces(geo, (x, y, z, ny, c) => {
      const rim = f++ % 3 !== 0;
      c.setHex(rim ? 0x6cb8c2 : LAKE_BLUE);
    });
    batch.add(geo);
  }

  // the river, from where the stream comes down off the mountain, across the plain into the lake
  ribbon(batch, RIVER, (k) => 2.5 + k * 7, 0x4f9fae, (x, z) => Math.max(base(x, z) + 0.5, LAKE.y + 0.15), 3);
  // the road, down the fells in its turns and away south along the lake
  ribbon(batch, ROAD, 2.6, 0xc8b48a, (x, z) => base(x, z) + 0.45, 2);

  // the Brackenwood: a dark floor of forest, trees thick upon it
  {
    const B = BRACKENWOOD;
    const SEG = 32;
    const pos = [];
    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2;
      const a1 = ((i + 1) / SEG) * Math.PI * 2;
      const w0 = 1 + (fbm2(Math.cos(a0) * 3, Math.sin(a0) * 3) - 0.5) * 0.5;
      const w1 = 1 + (fbm2(Math.cos(a1) * 3, Math.sin(a1) * 3) - 0.5) * 0.5;
      pos.push(B.x, PLAIN + 0.8, B.z, B.x + Math.cos(a1) * B.rx * w1, PLAIN + 0.8, B.z + Math.sin(a1) * B.rz * w1, B.x + Math.cos(a0) * B.rx * w0, PLAIN + 0.8, B.z + Math.sin(a0) * B.rz * w0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    tintFaces(geo, (x, y, z, ny, c) => c.setHex(0x2c4528));
    batch.add(geo);
    for (let i = 0; i < 520; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.sqrt(rng()) * 0.95;
      const x = B.x + Math.cos(a) * B.rx * d;
      const z = B.z + Math.sin(a) * B.rz * d;
      const h = 12 + rng() * 10;
      const tree = soup(new THREE.ConeGeometry(3 + rng() * 2.5, h, 5));
      tintFaces(tree, (cx, cy, cz, ny, c) => {
        c.setHex(FOREST[Math.floor(rng() * FOREST.length)]);
        c.multiplyScalar(0.8 + ny * 0.3);
      });
      batch.add(tree, { x, y: PLAIN + 0.8 + h / 2, z });
    }
  }

  // the woods along the river and the lake's shores: a scatter of copses
  for (let i = 0; i < 160; i++) {
    const a = rng() * Math.PI * 2;
    const d = 230 + rng() * 380;
    const x = Math.cos(a) * d;
    const z = 4 + Math.sin(a) * d;
    if (x > SEA_X - 40) continue;
    if (((x - LAKE.x) / (LAKE.rx + 8)) ** 2 + ((z - LAKE.z) / (LAKE.rz + 8)) ** 2 < 1) continue;
    const y = base(x, z);
    if (y > PLAIN + 6) continue;
    const h = 7 + rng() * 6;
    const tree = soup(new THREE.ConeGeometry(2 + rng() * 2, h, 5));
    tintFaces(tree, (cx, cy, cz, ny, c) => c.setHex(FOREST[i % FOREST.length]));
    batch.add(tree, { x, y: y + h / 2, z });
  }

  // Kingsholt on the lake's far shore: its curtain wall, towers, the keep
  {
    const K = KINGSHOLT;
    const stone = (w, h, d, x, z, y0 = PLAIN, color = 0xd9ccb0) => {
      const geo = soup(new THREE.BoxGeometry(w, h, d));
      tintFaces(geo, (cx, cy, cz, ny, c) => {
        c.setHex(color);
        c.multiplyScalar(0.85 + ny * 0.2);
      });
      batch.add(geo, { x: K.x + x, y: y0 + h / 2, z: K.z + z });
    };
    const tower = (x, z, r, h) => {
      const geo = soup(new THREE.CylinderGeometry(r, r, h, 7));
      tintFaces(geo, (cx, cy, cz, ny, c) => c.setHex(0xd9ccb0).multiplyScalar(0.9 + ny * 0.15));
      batch.add(geo, { x: K.x + x, y: PLAIN + h / 2, z: K.z + z });
      const cap = soup(new THREE.ConeGeometry(r * 1.2, r * 2.2, 7));
      tintFaces(cap, (cx, cy, cz, ny, c) => c.setHex(0x5b6b7a));
      batch.add(cap, { x: K.x + x, y: PLAIN + h + r * 1.1, z: K.z + z });
    };
    for (const [w, d, x, z] of [[46, 3, 0, -20], [46, 3, 0, 20], [3, 40, -23, 0], [3, 40, 23, 0]]) stone(w, 9, d, x, z);
    for (const [x, z] of [[-23, -20], [23, -20], [-23, 20], [23, 20], [0, -20]]) tower(x, z, 3.4, 15);
    stone(12, 24, 12, 0, 2);
    tower(0, 2, 3, 34);
    for (let i = 0; i < 18; i++) stone(4 + rng() * 4, 4 + rng() * 4, 4 + rng() * 4, (rng() - 0.5) * 38, (rng() - 0.5) * 34, PLAIN, 0xc7a37a);
  }

  // Hollin Cross: a market town at the road's end, far to the south
  {
    for (let i = 0; i < 14; i++) {
      const geo = soup(new THREE.BoxGeometry(5 + rng() * 4, 4 + rng() * 3, 5 + rng() * 4));
      tintFaces(geo, (cx, cy, cz, ny, c) => c.setHex(ny > 0.5 ? 0x9a7b55 : 0xcfbf9c));
      batch.add(geo, { x: HOLLIN.x + (rng() - 0.5) * 40, y: PLAIN + 2.5, z: HOLLIN.z + (rng() - 0.5) * 30, ry: rng() * 3 });
    }
    const spire = soup(new THREE.ConeGeometry(2.4, 16, 6));
    tintFaces(spire, (cx, cy, cz, ny, c) => c.setHex(0x8c7f6c));
    batch.add(spire, { x: HOLLIN.x + 4, y: PLAIN + 12, z: HOLLIN.z - 2 });
  }

  const mesh = batch.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: false, receive: false });
  mesh.name = 'far-view-land';
  g.add(mesh);

  // the sea, east to the edge of the sky
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 8000), new THREE.MeshLambertMaterial({ color: 0x5fb3c2 }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(SEA_X + 3000, PLAIN + 0.8, 0);
  g.add(sea);
  // and a floor of lowland beyond everything, so nothing ends
  const low = new THREE.Mesh(new THREE.CircleGeometry(4000, 24), new THREE.MeshLambertMaterial({ color: 0x8a9a58 }));
  low.rotation.x = -Math.PI / 2;
  low.position.y = PLAIN - 6;
  g.add(low);
  return g;
}
