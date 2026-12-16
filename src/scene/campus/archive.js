import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { bakeDeep, mesh, makeRng, tone } from '../meshUtils.js';
import { ARCHIVE as A } from './terrain.js';
import { BRASS, OAK_DARK, flowerPot } from './stone.js';
import { createScholar } from './scholars.js';
import { ARCHIVE_SHELVES } from '../../school/archive.js';
import { CAMPUSES } from '../../school/catalogue.js';

// The three floors wrap a single double staircase. Look up through the
// armillary and you can see both galleries from the old hall's doorway.
// Previously ~723 m² inside the walls, including the gallery and Quiet
// Rooms. Add 3 × 66 × 28, less two 18 × 14 atrium openings, plus the link.
const THEME = [0x1d6060, 0x803443, 0x354579];
const GOLD = 0xe7ba64;
const OAK = 0x9e6139;
const WALNUT = 0x482823;
const PARCHMENT = 0xffedc7;
const { x0, x1, z0, z1, atrium: V, decks, door: D } = A;
const W = x1 - x0;
const L = z1 - z0;
const H = decks[1] - decks[0];
const CX = (V.x0 + V.x1) / 2;
const CZ = (z0 + z1) / 2;
const PI = Math.PI;

// A shared painted atlas for the tens of thousands of distant spines.
// Shelves, pilasters, skirting and cornices stand proud of these panels.
function bookSpines(rng) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d');
  c.fillStyle = '#2f1c19';
  c.fillRect(0, 0, 1024, 1024);
  const jackets = ['#356059', '#7b3442', '#373a57', '#755540', '#af895a', '#5f7750', '#467478', '#a55a36', '#993b36', '#46304d'];
  for (let row = 1; row <= 8; row++) {
    const y = row * 128;
    let x = 0;
    while (x < 1024) {
      const w = 11 + Math.floor(rng() * 20);
      const h = 80 + Math.floor(rng() * 43);
      c.fillStyle = jackets[Math.floor(rng() * jackets.length)];
      c.fillRect(x + 1, y - h, w - 2, h);
      c.fillStyle = 'rgba(255,229,167,0.34)';
      c.fillRect(x + 2, y - h, 2, h);
      c.fillStyle = rng() > 0.3 ? '#dbb35e' : '#453630';
      for (const d of [9, 14, h - 11]) c.fillRect(x + 2, y - d, w - 4, 2);
      if (rng() > 0.35) c.fillRect(x + w / 2 - 2, y - h * 0.6, 4, 10 + rng() * 20);
      x += w;
    }
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function buildArchive({ group, floors, boxes, colliders, spots, places, carrels, readers, chair, armchair, openBook, sign }) {
  const rng = makeRng(723);
  const archive = new THREE.Group();
  archive.name = 'lantern-archive';
  const timber = new THREE.Group();
  const glass = new THREE.Group();
  const spines = [];
  group.add(archive);
  archive.add(timber, glass);
  const part = (geo, colour, x, y, z, rx = 0, ry = 0, rz = 0, lit = false) =>
    (lit ? glass : timber).add(mesh(geo, colour, { x, y, z, rx, ry, rz, shadow: false }));
  const board = new THREE.BoxGeometry();
  function box(x, y, z, w, h, d, colour, rx = 0, ry = 0, rz = 0) {
    const piece = mesh(board, colour, { x, y, z, rx, ry, rz, shadow: false });
    piece.scale.set(w, h, d);
    timber.add(piece);
  }
  const disk = (x, y, z, r, h, colour, rt = r) => part(new THREE.CylinderGeometry(rt, r, h, 12), colour, x, y, z);
  function block(x, y, z, w, h, d, guard = true) {
    const b = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
    colliders.push({ ...b, y0: y, y1: y + h });
    if (guard) boxes.push({ ...b, minY: y, maxY: y + h });
  }
  function rug(x, y, z, w, d, colour) {
    box(x, y + 0.01, z, w, 0.02, d, GOLD);
    box(x, y + 0.02, z, w - 0.16, 0.02, d - 0.16, colour);
    for (const s of [-1, 1]) for (const t of [-1, 1]) {
      box(x + s * (w / 2 - 0.24), y + 0.031, z + t * (d / 2 - 0.24), 0.21, 0.01, 0.21, GOLD, 0, PI / 4);
    }
  }
  function lamp(x, y, z, r = 0.2) {
    part(new THREE.CylinderGeometry(r * 0.83, r, r * 1.65, 8), 0xffdf96, x, y, z, 0, 0, 0, true);
    for (const s of [-1, 1]) disk(x, y + r * s * 0.87, z, r * 1.08, r * 0.25, BRASS);
  }
  function column(x, z, top = A.ceil) {
    const y = decks[0];
    box(x, (y + top) / 2, z, 0.47, top - y, 0.47, WALNUT);
    block(x, y, z, 0.6, top - y, 0.6);
    for (const deck of decks) {
      if (deck >= top) continue;
      for (const d of [0.23, H - 0.59]) {
        box(x, deck + d, z, 0.65, 0.46, 0.65, OAK_DARK);
        box(x, deck + d, z, 0.67, 0.09, 0.67, BRASS);
      }
      for (const s of [-1, 1]) box(x + s * 0.59, deck + H - 0.86, z, 1.6, 0.18, 0.29, OAK, 0, 0, s * 0.68);
    }
  }
  // Slabs double as the camera's ceilings. Register the floor once, then
  // lay shorter cedar boards over it to break up the long lines of light.
  function deck(a, b, c, d, y) {
    const minY = y - 0.3;
    const bounds = { minX: a, maxX: b, minZ: c, maxZ: d };
    floors.slab({ ...bounds, y });
    boxes.push({ ...bounds, minY, maxY: y });
    box((a + b) / 2, y - 0.16, (c + d) / 2, b - a, 0.29, d - c, WALNUT);
    for (let z = c; z < d; z += 0.5) {
      for (let x = a; x < b; x += 5) {
        const w = Math.min(5, b - x);
        box(x + w / 2, y - 0.03, z + 0.25, w - 0.01, 0.06, 0.49, tone(0xb47f54, 0.9 + 0.16 * rng()));
      }
    }
  }
  const middle = (D.x0 + D.x1) / 2;
  const passage = D.z - z1;
  const width = D.x1 - D.x0;
  const pz = (D.z + z1) / 2;
  // Tunnel through the old north-west corner.
  floors.slab({ minX: D.x0, maxX: D.x1, minZ: z1, maxZ: D.z + 0.01, y: decks[0] });
  box(middle, 0.45, pz, width + 0.2, 0.3, passage + 0.1, OAK);
  box(middle, 3.83, pz, width + 0.3, 0.46, passage + 0.12, WALNUT);
  boxes.push({ minX: D.x0, maxX: D.x1, minZ: z1, maxZ: D.z, minY: 3.6, maxY: 4 });
  for (const x of [D.x0 - 0.12, D.x1 + 0.12]) {
    box(x, 2.1, pz, 0.24, 3.3, passage + 0.22, OAK_DARK);
    block(x, 0, pz, 0.24, 4.2, passage);
    for (const z of [D.z, pz, z1]) {
      box(x, 2, z, 0.41, 3.4, 0.2, OAK);
      for (const y of [0.9, 2.57]) box(x, y, z, 0.45, 0.09, 0.24, BRASS);
    }
  }
  lamp(middle, 3.25, pz, 0.31);
  rug(middle, decks[0], pz, 1.65, passage, THEME[0]);
  sign('Lantern Café', 'Archives  ·  Three floors', middle, 3.84, D.z + 0.31, 2.23);
  sign('Café & Archives →', 'Beyond the reading tables', -30.02, 3.45, -59, 2.45, PI / 2);
  sign('Reading Hall', 'Quiet Rooms  ·  Waterfall', middle, 4.04, z1 - 0.21, 2.4, PI);
  for (const x of [x0 - 0.18, x1 + 0.18]) {
    box(x, 7, CZ, 0.36, 15, L + 0.8, WALNUT);
    block(x, 0, CZ, 0.36, 15, L + 0.8);
  }
  for (const [a, b, z, foot] of [[x0, x1, z0 - 0.18, 0], [x0, D.x0, z1 + 0.18, 0], [D.x1, x1, z1 + 0.18, 0], [D.x0, D.x1, z1 + 0.18, 3.6]]) {
    box((a + b) / 2, (15 + foot) / 2, z, b - a, 15 - foot, 0.36, OAK_DARK);
    block((a + b) / 2, foot, z, b - a, 15 - foot, 0.36);
  }
  box(-30, A.ceil + 0.2, CZ, W, 0.4, L, 0x25394b);
  boxes.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, minY: A.ceil, maxY: A.ceil + 0.4 });
  deck(x0, x1, z0, z1, decks[0]);
  for (const y of decks.slice(1)) {
    deck(x0, V.x0, z0, z1, y);
    deck(V.x1, x1, z0, z1, y);
    deck(V.x0, V.x1, z0, V.z0, y);
    deck(V.x0, V.x1, V.z1, z1, y);
  }
  for (const x of [-59, -50, -41, -21, -12, -3]) {
    for (const z of [-91.5, -76.5]) column(x, z);
    for (const y of decks) {
      box(x, y + H - 0.42, CZ, 0.36, 0.28, L, OAK);
      box(x, y + H - 0.54, CZ, 0.37, 0.05, L, GOLD);
      for (const z of [-94, CZ, -74]) {
        disk(x, y + 3.78, z, 0.022, 0.68, WALNUT);
        lamp(x, y + 3.33, z, 0.32);
      }
    }
  }
  // Balustrades stop falls even when the player jumps. At the two
  // landings the only openings are the actual width of each stair.
  function rail(x, z, y, len, alongX) {
    const piece = (u, height, w, h, d, col) => box(x + (alongX ? u : 0), y + height, z + (alongX ? 0 : u), alongX ? w : d, h, alongX ? d : w, col);
    for (const dy of [0.13, 0.93]) piece(0, dy, len, 0.17, 0.17, WALNUT);
    piece(0, 1.04, len, 0.056, 0.18, GOLD);
    for (let i = 0; i <= len * 2; i++) piece(i / 2 - len / 2, 0.54, 0.08, 0.82, 0.08, BRASS);
    block(x, y - 0.1, z, alongX ? len : 0.17, 2, alongX ? 0.17 : len, false);
  }
  for (const y of decks.slice(1)) {
    for (const x of [V.x0, V.x1]) rail(x, CZ, y, 14, false);
    const top = y === decks[2];
    rail(CX, V.z0, y, top ? 18 : 12, true);
    rail(top ? CX - 1.5 : CX, V.z1, y, top ? 15 : 18, true);
  }
  for (const [i, x] of [[0, V.x0 + 1.5], [1, V.x1 - 1.5]]) {
    const y = decks[i];
    const dir = i ? 1 : -1;
    const n = 24;
    const depth = V.z1 - V.z0;
    const dz = depth / n;
    const rise = H / n;
    floors.ramp({ minX: x - 1.5, maxX: x + 1.5, minZ: V.z0, maxZ: V.z1, axis: 'z', y0: i ? y : y + H, y1: i ? y + H : y, steps: n });
    for (let j = 0; j < n; j++) {
      const z = CZ + dir * ((j + 0.5) * dz - depth / 2);
      const h = (j + 1) * rise;
      box(x, y + h - 0.17, z, 3, 0.34, dz + 0.015, OAK);
      box(x, y + h - 0.01, z, 1.85, 0.035, dz + 0.02, THEME[i]);
      box(x, y + h, z - dir * dz * 0.46, 2, 0.04, 0.06, GOLD);
      if (i === 0) {
        box(x, y + h / 2 - 0.15, z, 2.91, h, dz + 0.01, WALNUT);
        block(x, y - 0.3, z, 2.91, h - 0.15, dz, false);
      }
      for (const sx of [x - 1.41, x + 1.41]) {
        box(sx, y + h + 0.43, z, 0.09, 1, 0.09, BRASS);
        block(sx, y + h - 0.25, z, 0.1, 2.3, dz, false);
      }
    }
    for (const sx of [x - 1.41, x + 1.41]) box(sx, y + H / 2 + 0.95, CZ, 0.15, 0.13, Math.hypot(depth, H), WALNUT, -dir * Math.atan2(H, depth));
  }
  // The mechanical sky turns above a rose of inlaid wood.
  const planets = new THREE.Group();
  const retrograde = new THREE.Group();
  planets.position.set(CX, 7.65, CZ);
  retrograde.position.copy(planets.position);
  archive.add(planets, retrograde);
  disk(CX, 0.616, CZ, 4.6, 0.03, BRASS);
  disk(CX, 0.63, CZ, 4.45, 0.03, THEME[2]);
  for (let i = 0; i < 16; i++) {
    const a = PI * i / 8;
    box(CX + 2.81 * Math.sin(a), 0.65, CZ + 2.81 * Math.cos(a), 0.074, 0.018, i % 2 ? 1.65 : 2.9, GOLD, 0, a);
    const x = CX + 5.24 * Math.sin(a);
    const z = CZ + 5.24 * Math.cos(a);
    const y = 11 + Math.sin(a * 3);
    disk(x, (y + A.ceil) / 2, z, 0.025, A.ceil - y, BRASS);
    lamp(x, y, z, i % 2 ? 0.18 : 0.31);
  }
  disk(CX, 1, CZ, 1.58, 0.73, OAK_DARK, 1.25);
  disk(CX, 1.38, CZ, 1.3, 0.09, GOLD);
  disk(CX, 7.8, CZ, 0.1, 13.1, BRASS);
  part(new THREE.IcosahedronGeometry(1.21, 2), 0xffc45d, CX, 7.65, CZ, 0, 0, 0, true);
  colliders.push({ x: CX, z: CZ, r: 1.62, y0: 0, y1: 2 });
  for (const [i, r] of [1.78, 2.57, 3.28, 3.97].entries()) {
    const angle = [0.97, 1.78, 0.31, 1.4][i];
    const orbit = i === 3 ? retrograde : planets;
    orbit.add(mesh(new THREE.TorusGeometry(r, 0.058, 5, 56), GOLD, { rx: angle, shadow: false }));
    orbit.add(mesh(new THREE.IcosahedronGeometry([0.16, 0.29, 0.37, 0.46][i], 1), [0xf5ab97, 0xaed9ad, 0x82c0e5, 0xc95438][i], { x: i % 2 ? -r : r, shadow: false }));
  }
  bakeDeep(planets);
  bakeDeep(retrograde);
  spots.push({ id: 'archive-sky', kind: 'exhibit', title: 'A clock with no hands', label: 'read the brass dedication', text: 'For the students who stayed until the lamps went out. The first to build this sky set the little red planet going backwards so their friends would stay to argue about it.', x: CX, y: 0.6, z: CZ + 2.1, radius: 1.6 });

  function stack(x, y, z, width, id, facing = 0) {
    const side = facing === 0 ? 1 : -1;
    box(x, y + 1.67, z, width, 3.34, 0.54, WALNUT);
    block(x, y, z, width, 3.42, 0.71);
    for (let i = 0; i <= 8; i++) box(x, y + 0.12 + i * 0.39, z, width, 0.065, 0.65, OAK);
    for (let i = -1; i <= 1; i++) box(x + i * (width / 2 - 0.07), y + 1.69, z, 0.13, 3.39, 0.74, OAK_DARK);
    box(x, y + 3.4, z, width + 0.19, 0.09, 0.76, GOLD);
    const geo = new THREE.PlaneGeometry(width - 0.12, 3.12);
    if (rng() < 0.5) {
      const uv = geo.attributes.uv;
      for (let j = 0; j < uv.count; j++) uv.setX(j, 1 - uv.getX(j));
    }
    geo.rotateY(facing);
    geo.translate(x, y + 1.68, z + side * 0.278);
    spines.push(geo);
    if (!id) return;
    const college = CAMPUSES[id];
    sign(college.name, college.college.replace(/^College of /, ''), x, y + 2.06, z + side * 0.43, 2.45, facing);
    spots.push({ id: 'archive-' + id, kind: 'shelf', shelf: 'campus:' + id, label: 'browse ' + college.name + ' books', x, y, z: z + side * 1.22, radius: 1.75 });
  }
  // Across the rear wall and the wings, stacks split the long rooms into
  // smaller reading bays. Each college has an actual selectable collection.
  for (const [i, y] of decks.entries()) {
    const colour = THEME[i];
    // The back of each landing carries its floor colour and an eight-point
    // brass star. The signs hang on the gallery rails above the stairs.
    for (const x of [-38, -24]) {
      const cy = y + 2.24;
      box(x, cy, z1 - 0.05, 2.1, 3.14, 0.1, colour);
      for (const dy of [-1.4, 1.4]) box(x, cy + dy, z1 - 0.11, 2, 0.06, 0.04, GOLD);
      for (const rz of [0, PI / 4]) box(x, cy, z1 - 0.12, 1.11, 1.11, 0.05, GOLD, 0, 0, rz);
      for (const rz of [0, PI / 4]) box(x, cy, z1 - 0.14, 0.87, 0.87, 0.05, colour, 0, 0, rz);
      disk(x, cy, z1 - 0.12, 0.21, 0.24, GOLD);
    }
    if (i > 0) {
      sign(i === 1 ? 'Middle Gallery' : 'Upper Gallery', i === 1 ? 'Engineering  ·  Tech  ·  Construction' : 'Health  ·  Sport  ·  Farming', CX, y + 0.56, V.z1 - 0.1, 3.4, PI);
    }
    for (let j = 0; j < 11; j++) stack(-60 + j * 6, y, z0 + 0.45, 5.65, ARCHIVE_SHELVES[i][j - 4]);
    for (const side of [-1, 1]) {
      const x = side < 0 ? -51 : -10;
      for (const dx of [-7, 0, 7]) {
        stack(x + dx, y, -70.46, 6.1, null, PI);
        for (const z of [-89, -79]) stack(x + dx, y, z, 4.6);
      }
      rug(x, y, CZ, 19.5, 6.65, colour);
      for (const dx of [-5.5, 5.5]) {
        const tx = x + dx;
        box(tx, y + 0.6, CZ, 3.2, 0.08, 1.18, OAK);
        block(tx, y, CZ, 3.22, 0.9, 1.1, false);
        for (const a of [-1, 1]) {
          box(tx + a * 1.33, y + 0.3, CZ, 0.17, 0.58, 0.93, OAK_DARK);
          box(tx + a * 1.33, y + 0.13, CZ, 0.2, 0.13, 0.98, BRASS);
        }
        lamp(tx, y + 0.81, CZ, 0.16);
        for (const s of [-1, 1]) {
          const f = s > 0 ? PI : 0;
          for (const a of [-1, 1]) {
            const bx = tx + a * 0.68;
            const bz = CZ + s * 0.91;
            chair(timber, bx, y, bz, f, rng);
            openBook(timber, bx, y + 0.64, bz - s * 0.5, f, colour);
            if (s === side && dx < 0 && a === 1) {
              readers.sit(archive, bx, y, bz, f);
              block(bx, y, bz, 0.5, 1.2, 0.5, false);
            } else if (s === 1 && a === -1) {
              const seat = carrels.push({ x: bx, y, z: bz, facing: f }) - 1;
              spots.push({ id: 'carrel:' + seat, kind: 'carrel', label: 'sit and study', x: bx, y, z: bz, radius: 1, seat });
            }
          }
        }
      }
      for (const s of [-1, 1]) {
        armchair(timber, x + s * 1.55, y, CZ, -s * PI / 2, rng);
        block(x + s * 1.55, y, CZ, 0.8, 1.05, 0.8, false);
        for (const z of [-93.5, -74.3]) {
          flowerPot(timber, { x: x + 7.5 * s, y, z, r: 0.44, bloom: i === 1 ? 0xffbe95 : 0xe27688, rng });
          block(x + 7.5 * s, y, z, 0.8, 1, 0.8, false);
        }
      }
      disk(x, y + 0.24, CZ, 0.61, 0.42, WALNUT, 0.4);
      disk(x, y + 0.47, CZ, 0.66, 0.07, GOLD);
      openBook(timber, x, y + 0.51, CZ, PI / 2, colour);
      block(x, y, CZ, 1.1, 0.6, 1.1, false);
    }
    for (const xx of [-61.8, 1.8]) for (const z of [-94, -84, -74]) {
      const dir = xx > 0 ? -1 : 1;
      box(xx, y + 1.6, z, 0.26, 3.18, 3.5, colour);
      block(xx, y, z, 0.26, 3.18, 3.5);
      for (let j = -1; j < 2; j++) {
        box(xx + dir * 0.16, y + 1.7, z + j * 1.05, 0.06, 0.7, 0.7, GOLD, PI / 4);
        box(xx + dir * 0.21, y + 1.7, z + j * 1.05, 0.06, 0.52, 0.52, colour, PI / 4);
      }
    }
  }
  const bookMesh = new THREE.Mesh(mergeGeometries(spines), new THREE.MeshLambertMaterial({ map: bookSpines(rng), emissive: 0x271913 }));
  archive.add(bookMesh);

  // Coffee bar, striped awning, milk urn, stacked cups and sweet buns.
  const x = -36, z = -74.7, y = decks[0];
  rug(x, y, z + 0.5, 6.3, 4.6, 0x8d3b29);
  box(x, y + 0.43, z, 4.7, 0.86, 0.86, THEME[0]);
  block(x, y, z, 4.8, 0.95, 0.93, false);
  for (let i = -4; i <= 4; i++) box(x + i * 0.53, y + 0.42, z + 0.442, 0.04, 0.8, 0.04, BRASS);
  box(x, y + 0.86, z, 4.95, 0.12, 0.97, OAK);
  box(x, y + 0.81, z + 0.486, 4.95, 0.055, 0.035, GOLD);
  for (const s of [-1, 1]) {
    box(x + s * 2.24, y + 1.65, z - 0.19, 0.16, 3.3, 0.16, WALNUT);
    lamp(x + s * 1.95, y + 2.58, z + 0.48, 0.17);
  }
  for (let j = -6; j <= 6; j++) {
    const colour = j % 2 ? PARCHMENT : 0x9a442c;
    box(x + j * 0.4, y + 3.12, z - 0.24, 0.4, 0.075, 2.7, colour, 0.19);
    box(x + j * 0.4, y + 2.78, z + 1.07, 0.4, 0.21, 0.07, colour);
  }
  sign('The Lantern Café', 'Coffee  ·  Wild honey  ·  Cacao', x, y + 2.46, z + 1.12, 3.29);
  for (let j = 0; j < 6; j++) {
    const xx = x - 1.94 + (j % 3) * 0.27;
    const yy = y + 0.99 + Math.floor(j / 3) * 0.13;
    disk(xx, yy, z + 0.15, 0.067, 0.135, PARCHMENT, 0.09);
    disk(xx, yy + 0.069, z + 0.15, 0.07, 0.005, WALNUT);
    part(new THREE.TorusGeometry(0.05, 0.012, 4, 8), PARCHMENT, xx + 0.084, yy, z + 0.15);
  }
  disk(x - 0.92, y + 1.18, z, 0.16, 0.52, 0xbe743e, 0.22);
  for (const h of [0.96, 1.37, 1.45]) disk(x - 0.92, y + h, z, 0.224, 0.025, GOLD);
  disk(x - 0.92, y + 1.49, z, 0.06, 0.09, WALNUT);
  box(x + 1.31, y + 0.955, z + 0.02, 1.42, 0.065, 0.62, GOLD);
  for (let j = 0; j < 8; j++) {
    const xx = x + 0.84 + (j % 4) * 0.31;
    const zz = z + (j < 4 ? 0.16 : -0.11);
    part(new THREE.IcosahedronGeometry(0.14, 1).scale(1, 0.7, 0.78), j % 2 ? 0xc98746 : 0x91451f, xx, y + 1.05, zz);
    box(xx, y + 1.14, zz, 0.023, 0.02, 0.1, PARCHMENT, 0, 0.44);
  }
  // The house coffee goes in a blue cup on a porcelain saucer.
  disk(x, y + 0.94, z + 0.15, 0.188, 0.04, PARCHMENT);
  disk(x, y + 1.031, z + 0.15, 0.072, 0.15, 0x36648c, 0.099);
  disk(x, y + 1.106, z + 0.15, 0.086, 0.006, WALNUT);
  part(new THREE.TorusGeometry(0.058, 0.014, 4, 8), 0x36648c, x + 0.094, y + 1.03, z + 0.15);
  const pia = createScholar({ scene: archive, kind: 'pia', x, y, z: z - 0.79, seed: 221 });
  pia.group.scale.setScalar(1.11);
  block(x, y, z - 0.79, 0.5, 1.6, 0.5, false);
  spots.push({ id: 'coffee', kind: 'coffee', label: 'order a drink at the Lantern Café', x, y, z: z + 1.2, radius: 2.38 });
  places.coffee = { x, y, z: z + 2, facing: PI };
  places.archive = { x: middle, y, z: -73.3, facing: PI };

  bakeDeep(timber);
  bakeDeep(glass);
  // Retain a warm candlelit floor even at midnight, without adding a
  // point light for every lamp or changing the outdoor scene's shader.
  const wood = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x27160d });
  const flame = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  timber.traverse((o) => { if (o.isMesh) o.material = wood; });
  glass.traverse((o) => { if (o.isMesh) o.material = flame; });
  return {
    rooms: [
      { id: 'archive-passage', minX: D.x0, maxX: D.x1, minZ: z1, maxZ: D.z + 0.01, minY: 0, maxY: 3.6, ceilY: 3.28, dist: 2 },
      { id: 'archive', minX: x0, maxX: x1, minZ: z0, maxZ: z1 + 0.01, minY: -1, maxY: A.ceil, ceilY: A.ceil - 0.34, dist: 3.8 },
    ],
    update(dt, p) {
      archive.visible = !p || (p.z < -53 && p.y < A.ceil + 0.3);
      if (!archive.visible) return;
      planets.rotation.y += dt * 0.11;
      retrograde.rotation.y -= dt * 0.075;
      if (p && Math.abs(p.y - y) < 1.6 && Math.hypot(p.x - x, p.z - z) < 4.7) {
        pia.turnTo(p.x, p.z);
        pia.update(dt, { gaze: { x: p.x, y: p.y + 1.3, z: p.z } });
      } else {
        pia.turnBack();
        pia.update(dt);
      }
    },
  };
}
