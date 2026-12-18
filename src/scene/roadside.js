import * as THREE from 'three';
import { mesh, makeBatch, makeRng, smoothstep, fbm2, soup, roughen, tintFaces, hash2, bakeDeep, tone } from './meshUtils.js';
import { box, cyl, STONE, WOOD_DARK, INK } from './kit.js';
import { turnedRect } from './cottage.js';
import { cone } from './toft.js';
import { terrainHeight, surfaceHeight } from './terrain.js';
import { withWind } from './wind.js';
import { LEGACY_ROAD, legacyRoadGap, legacyWalkGap, cityClears, MARTIA, VILLAGE_R, ROAD_HALF, toWorld } from './realm.js';
import { oak, pine, birch, tuftGeometry, plantTufts, flowerGeometry, FLOWERS, railFence } from './greenery.js';

// The east road between Brackenley and Martia (2026-12-03): what grows
// and stands along it. Out of the clearing the road runs on through the
// Brackenwood — trees close on both sides, solid, the wood's edge the edge of
// where a man can go — and then out into open country, fields fenced off
// either side of a broad grassy way, an oak standing alone here and there,
// until the Foregate's first houses. A signpost where it leaves the village, a
// waystone on its steps half way. Grass, and flowers in drifts, on the verges.
//
//   buildRoadside({ scene }) → { group, colliders, trees }   (colliders: circles and turned rects, in the world;
//                                                          trees: those drawn, { x, z, s, kind }, and the boulders)
//
// Everything is drawn from streams of its own (makeRng), so the village's
// woods and meadow are what they were; the village's own far forest keeps
// out of the way (scatter.js asks legacyWalkGap).
//
// The city (2026-12-07; owner of this file in the Martia build: LAND). Since the road runs on across
// the Foregate's yard to the South Gate's sill (realm.js ROAD), what stood along it before is FROZEN:
// it is laid along the road AS IT LAY (realm.js LEGACY_ROAD, legacyRoadGap, legacyWalkGap), so its streams
// draw what they always drew and its 111 colliders are the same, in the same order. Anything of it
// standing where the city clears (realm.js cityClears) would be drawn and then left out (none does: it ends
// short of the Foregate's round). The road's NEW stretch — the gate's approach: a few trees, a post-and-rail
// along its west verge, a milestone — comes last, from streams of its own, its colliders after the old 111.

const STEP = 2; // paces along the road between one look to either side and the next
const WOOD_END = 150; // how far along the road the Brackenwood runs before the country opens out
const WAYSTONE_AT = 161; // how far along the road the waystone stands: a fixed pace of the road, not worked out from where the road's own stretch ends (it was (A0 + A1) / 2 + 12 = 161 — and would have slid down the road, colliders and all, with any change to the city's round)

// The new stretch's things, on the city's map (x east, z south: the gate's sill is (0, -24)). Each stands
// short of the ground the city clears (8 from the wall's line: map z -16 and south of it) or is not a thing
// that grows; clear of the Foregate's yard (its rick and hay at x -12…-16, the paddock's fence at x 5.2 …
// 17.6) and of the road's middle, which he rides up to the gate.
const APPROACH_TREES = [
  [-8.6, -14.2, 0.95, 'birch'], // where the yard ends and the approach begins, west of the road
  [-20.8, -15.4, 1.15, 'oak'], // beyond the rick
  [22.4, -14.2, 1.2, 'oak'], // east, beyond the paddock
];
const APPROACH_RAIL = [[-4.4, -10.6], [-4.4, -15.8]]; // the west verge, as the paddock's fence lines the east
const MILESTONE = { x: -3.6, z: -17.0 }; // where the lane opens onto the apron before the gate

// the stretch of road that is the road's own: out of the village's clearing, short of the Foregate's round
// (along the road as it lay: LEGACY_ROAD — the same numbers as ROAD this far along it, by construction)
const ROAD = LEGACY_ROAD;
function stretch() {
  let a0 = 0;
  while (a0 < ROAD.length && Math.hypot(ROAD.at(a0).x, ROAD.at(a0).z) < VILLAGE_R + 2) a0 += 1;
  let a1 = a0;
  while (a1 < ROAD.length) {
    const p = ROAD.at(a1);
    if (Math.hypot(p.x - MARTIA.x, p.z - MARTIA.z) < MARTIA.r + 10) break;
    a1 += 1;
  }
  return [a0, a1];
}

// a spot `off` to one side of the road at `a` along it (+ to the road's left as one walks out to Martia)
function beside(a, off) {
  const p = ROAD.at(a);
  return { x: p.x - p.dz * off, z: p.z + p.dx * off };
}

export function buildRoadside({ scene }) {
  const colliders = [];
  const group = new THREE.Group();
  group.name = 'roadside';
  scene.add(group);
  const [A0, A1] = stretch();
  const rng = makeRng(1251);
  const H = (x, z) => terrainHeight(x, z);

  // Nothing grows where it would be in the village's clearing or the Foregate's
  // round (they have their own), on the road, or on another tree.
  const trees = [];
  const free = (x, z, gap) => {
    if (Math.hypot(x, z) < VILLAGE_R + 3) return false;
    if (Math.hypot(x - MARTIA.x, z - MARTIA.z) < MARTIA.r + 6) return false;
    if (legacyRoadGap(x, z) < 5.5) return false;
    for (const t of trees) if (Math.abs(t.x - x) < gap && Math.abs(t.z - z) < gap && Math.hypot(t.x - x, t.z - z) < gap) return false;
    return true;
  };
  // the trees go into three meshes along the road, so the camera can leave out what it cannot see
  const CHUNKS = 3;
  const near = Array.from({ length: CHUNKS }, () => makeBatch({ sway: true }));
  const far = makeBatch({ sway: true });
  const chunkOf = (a) => Math.min(CHUNKS - 1, Math.floor(((a - A0) / (A1 - A0)) * CHUNKS));
  const NOWHERE = { add() {} }; // where a tree the city clears is drawn (its stream draws it all the same)
  const plant = (a, x, z, s, kind, batch) => {
    const t = { x, z, s, ry: rng() * Math.PI * 2 };
    const reach = legacyWalkGap(x, z) < 0.8; // he can walk up to it: it has a trunk to stop him
    const y = (reach ? H(x, z) : surfaceHeight(x, z)) - 0.1;
    const gone = cityClears(x, z);
    if (kind === 'oak') oak(gone ? NOWHERE : batch, rng, t, y, { detail: 0, blobs: 3 });
    else if (kind === 'birch') birch(gone ? NOWHERE : batch, rng, t, y, { detail: 0 });
    else pine(gone ? NOWHERE : batch, rng, t, y, { boughs: 4, spokes: 6 });
    trees.push(t); // (kept, gone or not: the next tree's spacing asks it)
    t.kind = kind; // (after the draws: what kind it is, for the shade under its crown — occlusion.js)
    if (gone) t.gone = true; // (never drawn: no shade under it, and not in the list returned)
    if (reach && !gone) colliders.push({ x, z, r: 0.45 * s });
  };
  const kindIn = (woodK) => {
    const k = rng();
    if (woodK > 0.5) return k < 0.5 ? 'pine' : k < 0.85 ? 'oak' : 'birch';
    return k < 0.7 ? 'oak' : k < 0.85 ? 'birch' : 'pine';
  };

  for (let a = A0; a < A1; a += STEP) {
    const wood = 1 - smoothstep(a, WOOD_END - 25, WOOD_END + 15); // 1 in the Brackenwood … 0 in the open
    const ck = chunkOf(a);
    for (const side of [-1, 1]) {
      // the wood's edge, or the hedgerow trees, along the edge of where he can go
      if (rng() < 0.42 * wood + 0.1) {
        const off = side * (ROAD_HALF + (wood > 0.5 ? -1.5 + rng() * 6 : 0.8 + rng() * 3));
        const p = beside(a + rng() * STEP, off);
        if (free(p.x, p.z, 2.6)) plant(a, p.x, p.z, 0.9 + rng() * 0.8, kindIn(wood), near[ck]);
      }
      // within the way: the Brackenwood's trees standing about the road; out in the open, an oak alone in a field
      if (rng() < 0.3 * wood + 0.045 * (1 - wood)) {
        const off = side * (7 + rng() * (ROAD_HALF - 9));
        const p = beside(a + rng() * STEP, off);
        if (free(p.x, p.z, wood > 0.5 ? 3.2 : 9)) plant(a, p.x, p.z, wood > 0.5 ? 0.85 + rng() * 0.9 : 1.2 + rng() * 0.5, wood > 0.5 ? kindIn(wood) : 'oak', near[ck]);
      }
      // the wood beyond, up the slopes: no trunks to stop him, and none needed
      if (rng() < 0.55 * wood + 0.08) {
        const off = side * (ROAD_HALF + 4 + rng() * 38);
        const p = beside(a + rng() * STEP, off);
        if (legacyWalkGap(p.x, p.z) > 3 && free(p.x, p.z, 3.4)) plant(a, p.x, p.z, 1.2 + rng() * 1.2, kindIn(wood), far);
      }
    }
  }
  const leafMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.08);
  near.forEach((b, i) => {
    if (!b.count) return;
    const m = b.build(leafMat);
    m.name = `roadside-trees-${i}`;
    group.add(m);
  });
  if (far.count) {
    const m = far.build(leafMat, { cast: false, receive: false });
    m.name = 'roadside-wood';
    group.add(m);
  }

  // ----- the fields' fences, out in the open, along the edge of the way -----
  // (post and rail, as the dealer's paddock; where the road bends hard the
  // fence on the inside of the bend is left out rather than doubled back)
  const built = new THREE.Group();
  built.name = 'roadside-built';
  group.add(built);
  const frng = makeRng(1252);
  for (const side of [-1, 1]) {
    let run = [];
    const flush = () => {
      if (run.length > 1) {
        for (const k of railFence(built, H, run, { pace: 2.6 }, frng)) colliders.push(turnedRect(k.x, k.z, k.half + 0.1, 0.13, -k.rotY));
      }
      run = [];
    };
    for (let a = WOOD_END + 10; a < A1 - 6; a += 4) {
      const p = beside(a, side * (ROAD_HALF + 0.35));
      const ok = Math.abs(legacyRoadGap(p.x, p.z) - (ROAD_HALF + 0.35)) < 0.4 && Math.hypot(p.x - MARTIA.x, p.z - MARTIA.z) > MARTIA.r + 8;
      // a gate's width left open now and then, as a field has its way in
      if (!ok || frng() < 0.04) flush();
      else run.push([p.x, p.z]);
    }
    flush();
  }

  // ----- a signpost where the road leaves the village, and a waystone half way -----
  {
    let a = A0;
    while (a < A1 && Math.hypot(ROAD.at(a).x, ROAD.at(a).z) < VILLAGE_R + 6) a += 0.5;
    const p = beside(a, 3.4);
    const r = ROAD.at(a);
    const g = new THREE.Group();
    g.position.set(p.x, H(p.x, p.z), p.z);
    g.rotation.y = Math.atan2(r.dx, r.dz) + Math.PI / 2; // its arm points on along the road
    g.add(mesh(cyl(0.08, 0.1, 2.4, 6), tone(0x6e6150, 1.0), { y: 1.0 }));
    g.add(mesh(cone(0.11, 0.12, 6), WOOD_DARK, { y: 2.26 }));
    const arm = new THREE.Group();
    arm.position.set(0, 1.9, 0);
    arm.rotation.y = -Math.PI / 2;
    g.add(arm);
    arm.add(mesh(box(0.06, 0.2, 0.95), tone(0x9a8664, 0.95), { z: 0.5 }));
    arm.add(mesh(box(0.06, 0.14, 0.14), tone(0x9a8664, 0.95), { z: 1.02, rx: Math.PI / 4 }));
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) arm.add(mesh(box(0.01, 0.06 - (k % 2) * 0.02, 0.1 + (k % 3) * 0.03), INK, { x: s * 0.034, y: k % 2 ? 0.02 : -0.01, z: 0.2 + k * 0.14, shadow: false }));
    built.add(g);
    colliders.push({ x: p.x, z: p.z, r: 0.3 });
  }
  // The waystone: two worn steps and a squared stone on them with a rounded head, a panel cut in the face
  // it turns to the road — an arrow on toward the city, and the paces to it tallied underneath. (A wayside
  // cross stood on these steps until 2026-12-07; what stops a man is the same round, at the same spot.)
  {
    const a = WAYSTONE_AT;
    const p = beside(a, -4.2);
    const r = ROAD.at(a);
    const g = new THREE.Group();
    g.position.set(p.x, H(p.x, p.z) - 0.05, p.z);
    g.rotation.y = Math.atan2(-r.dz, r.dx); // its face (+z) to the road; its own +x runs on along the road, toward the city
    const CUT = 0x4a4740; // what is cut into the stone, dark with weather
    g.add(mesh(box(1.5, 0.4, 1.5), tone(STONE, 0.96), { y: 0.1 }));
    g.add(mesh(box(0.95, 0.3, 0.95), tone(STONE, 1.02), { y: 0.42 }));
    g.add(mesh(box(0.42, 1.3, 0.3), tone(STONE, 1.06), { y: 1.22 }));
    g.add(mesh(cyl(0.21, 0.21, 0.3, 8), tone(STONE, 1.06), { y: 1.87, rx: Math.PI / 2 })); // its head, rounded over
    g.add(mesh(box(0.3, 0.62, 0.02), tone(STONE, 0.86), { y: 1.36, z: 0.151, shadow: false })); // the panel
    g.add(mesh(box(0.2, 0.034, 0.012), CUT, { y: 1.53, z: 0.166, shadow: false })); // the arrow: its shaft…
    for (const s of [-1, 1]) g.add(mesh(box(0.09, 0.034, 0.012), CUT, { x: 0.068, y: 1.53 + s * 0.026, z: 0.166, rz: -s * 0.62, shadow: false })); // …and its head
    for (let k = 0; k < 5; k++) g.add(mesh(box(0.018, 0.07, 0.012), CUT, { x: -0.1 + k * 0.05, y: 1.33, z: 0.166, shadow: false })); // the paces, in fives
    for (let k = 0; k < 4; k++) g.add(mesh(box(0.018, 0.07, 0.012), CUT, { x: -0.1 + k * 0.05, y: 1.21, z: 0.166, shadow: false }));
    g.add(mesh(box(0.22, 0.3, 0.02), 0x9aa06a, { x: 0.05, y: 1.0, z: -0.16, shadow: false })); // lichen on the face away from the road
    built.add(g);
    colliders.push({ x: p.x, z: p.z, r: 0.95 });
  }

  // ----- a few grey boulders in the grass -----
  {
    const brng = makeRng(1253);
    let n = 0;
    for (let tries = 0; tries < 400 && n < 12; tries++) {
      const a = A0 + brng() * (A1 - A0);
      const off = (brng() < 0.5 ? -1 : 1) * (6 + brng() * (ROAD_HALF - 6));
      const p = beside(a, off);
      if (!free(p.x, p.z, 3)) continue;
      const s = 0.45 + brng() * 0.7;
      if (cityClears(p.x, p.z)) {
        brng(); // (its turn, drawn as it would have been: the next boulder is the same boulder)
        trees.push({ x: p.x, z: p.z, gone: true });
        n++;
        continue;
      }
      const g = soup(new THREE.IcosahedronGeometry(s, 0));
      roughen(g, s * 0.22, n * 17 + 3);
      g.scale(1.25, 0.7, 1);
      const base = new THREE.Color(0x8d8a82);
      const moss = new THREE.Color(0x6f7f4a);
      tintFaces(g, (x, y, z, ny, out) => out.copy(base).lerp(moss, Math.max(0, ny) * 0.5).multiplyScalar(0.85 + hash2(Math.round(x * 40), Math.round(z * 40)) * 0.25));
      built.add(mesh(g, 0xffffff, { x: p.x, y: H(p.x, p.z) + s * 0.15, z: p.z, ry: brng() * 6 }));
      trees.push({ x: p.x, z: p.z });
      colliders.push({ x: p.x, z: p.z, r: s * 1.05 });
      n++;
    }
  }
  bakeDeep(built, { smallBelow: 0.36 });

  // ----- grass on the verges, and flowers -----
  const bladeMat = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 0.11, { upNormals: true });
  const grng = makeRng(1254);
  const tuft = tuftGeometry(grng, { blades: 4, height: 0.34, width: 0.05, splay: 0.42 });
  const tall = tuftGeometry(grng, { blades: 5, height: 0.72, width: 0.045, splay: 0.3, bend: 0.5 });
  const shortSpots = Array.from({ length: CHUNKS }, () => []);
  const tallSpots = Array.from({ length: CHUNKS }, () => []);
  const tooNear = (x, z) => Math.hypot(x, z) < VILLAGE_R + 4 || Math.hypot(x - MARTIA.x, z - MARTIA.z) < MARTIA.r + 12;
  for (let i = 0; i < 9000; i++) {
    const a = A0 + grng() * (A1 - A0);
    const off = (grng() * 2 - 1) * (ROAD_HALF + 3);
    const p = beside(a, off);
    if (tooNear(p.x, p.z)) continue;
    const gap = legacyRoadGap(p.x, p.z);
    if (gap < 2.6 + grng() * 1.2) continue; // the road's own dirt
    const thin = 0.55 + 0.45 * fbm2(p.x * 0.09 + 3.3, p.z * 0.09 - 8.1, 2); // in drifts, not evenly
    if (grng() > thin) continue;
    const ck = chunkOf(a);
    if (grng() < 0.16 && gap > 4) tallSpots[ck].push({ x: p.x, z: p.z, ry: grng() * 6.28, size: 0.85 + grng() * 0.5, tall: 0.8 + grng() * 0.5, dry: 0.25 + grng() * 0.3, tone: 0.95 + grng() * 0.15 });
    else shortSpots[ck].push({ x: p.x, z: p.z, ry: grng() * 6.28, size: 0.8 + grng() * 0.6, tall: 0.75 + grng() * 0.55, dry: gap < 4 ? 0.45 : 0.1 + grng() * 0.2, tone: 0.9 + grng() * 0.2 });
  }
  for (let k = 0; k < CHUNKS; k++) {
    if (shortSpots[k].length) {
      const spots = shortSpots[k].filter((t) => !cityClears(t.x, t.z));
      const m = plantTufts(tuft, bladeMat, spots, H);
      m.userData.sward = spots;
      m.name = `roadside-grass-${k}`;
      group.add(m);
    }
    if (tallSpots[k].length) {
      const spots = tallSpots[k].filter((t) => !cityClears(t.x, t.z));
      const m = plantTufts(tall, bladeMat, spots, H);
      m.userData.meadow = spots;
      m.name = `roadside-meadow-${k}`;
      group.add(m);
    }
  }
  const blooms = makeBatch({ sway: true });
  for (let n = 0; n < 34; n++) {
    const a = A0 + grng() * (A1 - A0);
    const c = beside(a, (grng() < 0.5 ? -1 : 1) * (5 + grng() * (ROAD_HALF - 4)));
    const kind = Math.floor(grng() * FLOWERS.length);
    const count = 6 + Math.floor(grng() * 9);
    for (let i = 0; i < count; i++) {
      const aa = grng() * Math.PI * 2;
      const d = Math.sqrt(grng()) * (0.8 + grng() * 1.4);
      const x = c.x + Math.cos(aa) * d;
      const z = c.z + Math.sin(aa) * d;
      const geo = flowerGeometry(grng, FLOWERS[kind]);
      const s = 0.85 + grng() * 0.6;
      const ry = grng() * 6.28;
      if (tooNear(x, z) || legacyRoadGap(x, z) < 3.2 || cityClears(x, z)) continue;
      blooms.add(geo, { x, y: H(x, z), z, ry, s });
    }
  }
  if (blooms.count) {
    const flowers = blooms.build(bladeMat, { cast: false });
    flowers.name = 'roadside-flowers';
    group.add(flowers);
  }

  // ----- the road's new stretch (2026-12-07): across the Foregate's yard to the city's South Gate -----
  // Last of all, and from streams of its own, so the old road's things and their 111 colliders are as they were.
  const approachTrees = [];
  {
    const approach = new THREE.Group();
    approach.name = 'roadside-approach';
    group.add(approach);
    // a few trees either side of the gate's approach, solid (he can walk to every one)
    const arng = makeRng(1261);
    const grove = makeBatch({ sway: true });
    for (const [mx, mz, s, kind] of APPROACH_TREES) {
      const p = toWorld(mx, mz);
      const t = { x: p.x, z: p.z, s, ry: arng() * Math.PI * 2 };
      const y = H(p.x, p.z) - 0.1;
      if (kind === 'oak') oak(grove, arng, t, y, { detail: 0, blobs: 3 });
      else birch(grove, arng, t, y, { detail: 0 });
      t.kind = kind; // (after the draws, as the old road's: the shade under its crown)
      approachTrees.push(t);
      colliders.push({ x: p.x, z: p.z, r: 0.45 * s });
    }
    const groveMesh = grove.build(leafMat);
    groveMesh.name = 'roadside-approach-trees';
    group.add(groveMesh);
    // a post-and-rail along the approach's west verge
    const rrng = makeRng(1262);
    const run = APPROACH_RAIL.map(([mx, mz]) => {
      const p = toWorld(mx, mz);
      return [p.x, p.z];
    });
    for (const k of railFence(approach, H, run, { pace: 2.6 }, rrng)) colliders.push(turnedRect(k.x, k.z, k.half + 0.1, 0.13, -k.rotY));
    // the milestone: a squared stone with a rounded head on a low step, its face to the road, an arrow cut in it
    // on toward the gate (as the waystone's), and a single pace mark under it: the last stone before the city
    {
      const p = toWorld(MILESTONE.x, MILESTONE.z);
      const e = toWorld(MILESTONE.x + 1, MILESTONE.z); // the road lies to the stone's east
      const g = new THREE.Group();
      g.position.set(p.x, H(p.x, p.z) - 0.04, p.z);
      g.rotation.y = Math.atan2(e.x - p.x, e.z - p.z); // its face (+z) to the road; its own +x runs on toward the gate
      const CUT = 0x4a4740;
      g.add(mesh(box(0.9, 0.24, 0.7), tone(STONE, 0.95), { y: 0.08 }));
      g.add(mesh(box(0.46, 0.8, 0.3), tone(STONE, 1.05), { y: 0.6 }));
      g.add(mesh(cyl(0.23, 0.23, 0.3, 8), tone(STONE, 1.05), { y: 1.0, rx: Math.PI / 2 }));
      g.add(mesh(box(0.32, 0.4, 0.02), tone(STONE, 0.86), { y: 0.78, z: 0.151, shadow: false }));
      g.add(mesh(box(0.2, 0.034, 0.012), CUT, { y: 0.88, z: 0.166, shadow: false }));
      for (const s of [-1, 1]) g.add(mesh(box(0.09, 0.034, 0.012), CUT, { x: 0.068, y: 0.88 + s * 0.026, z: 0.166, rz: -s * 0.62, shadow: false }));
      g.add(mesh(box(0.018, 0.07, 0.012), CUT, { y: 0.7, z: 0.166, shadow: false }));
      g.add(mesh(box(0.2, 0.22, 0.02), 0x9aa06a, { x: -0.06, y: 0.5, z: -0.16, shadow: false })); // lichen, away from the road
      approach.add(g);
      colliders.push({ x: p.x, z: p.z, r: 0.45 });
    }
    bakeDeep(approach, { smallBelow: 0.36 });
  }

  // the trees drawn (the old road's, less any the city cleared, and the approach's), for the shade under their
  // crowns (world.js, occlusion.js); the boulders kept in `trees` for spacing have no size and shade nothing
  return { group, built, colliders, trees: [...trees.filter((t) => !t.gone), ...approachTrees] };
}
