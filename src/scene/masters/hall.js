// Lady Basilia's hall and its walled court, in the wood SOUTH-WEST of the village (DESIGN §6 "THE
// HALL AND COURT"; interiors.md Recipe 2; doors.md §8.2), built where LAND's site plan puts it
// (LAYOUT.masters.basilia):
//
//   THE COURT, open to the sky, keeps the land as it lies: no floor of its own, so a man walks the
//   land there bit for bit. Walls of pale stone 2.7 high and 0.5 thick, in bays that step with the
//   ground, coped; a walk of flags from the gate to the hall's steps; her post by a great brazier
//   on a stone stand; two straw men on posts to try the arts on; a stone bench along the sunny wall
//   with a vine trained over it.
//   THE GATE in the +z wall, toward the path: two ledged and braced oak leaves hung on stone piers,
//   swinging into the court and folding back flat against the wall (an open leaf stands in nobody's
//   way, so it needs no collider of its own). Anyone may open it; a rider must get down first, and
//   its rider's bar keeps a horse out of the court.
//   THE HALL behind the court, its front wall the court's back wall: one storey on a plinth (its
//   floor the site plan's — the highest land under it + 0.3), steps down into the court between two
//   cheek walls, its door onto the court swinging in and folding back flat against the wall within.
//   Inside: her dais and great chair, hangings in her murrey and gold, a brazier, a straw man, and
//   the bench where a device is built.
//
// ONE LEVEL everywhere (Recipe 2): nobody ever stands over anybody, so every collider is plain (no
// heights) and the topmost floor at any (x, z) is the floor under a man's feet — the arts, the horse
// and the walk home need nothing more.
//
//   const place = buildHall({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight,
//                             sound, fx, seed })
//   → the PLACE (DESIGN §6): { id: 'hall', group, post, bench, targets, ceremony, spots, within,
//     update } — and, for the glue and the checks: room (the hall's), gate and door (their swings),
//     court and hall (their rects, as built), floor (the hall's).
//
// What it costs to draw (DESIGN §6: ≤ 25k triangles, ≤ 14 draw calls in view, the shadow pass
// counted in): the shell is ONE baked mesh that throws a shadow (the walls, the hall and its roof,
// the steps, the flags, her brazier and its stand, the stone bench and the vine); the gate's two
// leaves are ONE mesh (each leaf's corners turned here as it swings: two leaves for the price of
// one); the door one; each straw man one (they rock); everything seen within the hall one (dressed
// for an inside, throwing no shadow: little sun comes in); every flame one unlit glow mesh, and
// every halo one cloud of points. No light is added: the hall is lit by the ONE shared room light,
// which stands at the room's `light` while he is in it.
import * as THREE from 'three';
import { mesh, bakeDeep, tone, makeRng, hull } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, IRON, STRAW, ROPE } from '../kit.js';
import { createSwing, leafSweep } from '../swing.js';
import { insideMaterial, dress } from '../interior.js';
import { softDotTexture } from '../sprites.js';
import { LAYOUT } from '../layout.js';
import { STATIONS } from '../../ascent/bodies.js';

const SITE = LAYOUT.masters.basilia;
const BRAZIER = STATIONS.basilia.brazier; // her `tend`: the bowl's middle ahead of her feet, its rim, radius and depth

// the stone of the place, and her colours
const PALE = 0xbab09a; // the pale stone of the court and the hall
const PALE_DARK = 0x9b9280; // footings, the hall's plinth
const COPE = 0xa69e8b; // copings and caps, weathered greyer
const DRESSED = 0xc9c0aa; // the dressed stones at the hall's corners and round its door and windows
const FLAG = 0x938c80; // the walk's flags
const TILE = 0x8c4c3c; // the hall's clay tiles
const OAK = 0x5b4030;
const MURREY = 0x5c1d31; // her colour (bodies.js: her gown)
const GOLD = 0xc9a14a; // ...and her gold (bodies.js: her net)
const LIME = 0xcdc2aa; // the hall's walls within, limewashed
const SACKING = 0xa88f66;
const LEAF = 0x506d36;
const GRAPE = 0x3e2542;
const FLAME = 0xff7d26; // (the hovel's hearth's)
const FLAME_HOT = 0xffd66e;
const EMBERS = 0xe8642a;

const WALL_H = 2.7; // the court's walls, above the highest land along each bay
const BAY = 3.2; // ...built in bays about this long, each level-topped, stepping with the land
const PIER = 0.9; // the gate's piers, along the wall
const HALL_WALL = 0.6; // the hall's walls
const STOREY = 4.4; // the hall's walls, floor to wall top
const CEILING = 3.9; // ...its beams' underside over the floor
const DOOR = { w: 1.2, h: 2.2 }; // the hall's door (doors.md §8.2: about 1.1 × 2.0; a lady's hall a little more)
const GATE = { w: 2.4, h: 2.15 }; // the gateway, and the leaves' height over the ground there
const NEAR = 45; // the furnishing (and the flames) shown within this of him
const FAR = 170; // the shell, within this

export function buildHall({ scene, colliders, insides, terrainHeight, landHeight = terrainHeight, surfaceHeight = landHeight, sound = null, fx = null, seed = 61 }) {
  const C = SITE.court;
  const HL = SITE.hall;
  if (C.gate !== '+z' || HL.door !== '+z') throw new Error('buildHall: the gate and the door are built in the +z walls — the site plan has moved them');
  const rng = makeRng(seed);
  const T = C.wall; // the court's walls, standing outside the court's lines
  const floor0 = HL.floor; // the hall's floor: the plinth's top
  void fx; // (nothing of the place's needs the effects)
  const playOf = (name, vol) => (typeof sound === 'function' ? sound(name, vol) : sound?.[name]?.(vol));

  // ---------- the land under things ----------
  // the walked land and the drawn land are one here (the hollow round a place), but a footing goes below
  // the lowest of them, and a top above the highest, so nothing floats and nothing is buried
  const under = (x, z) => Math.min(terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  const over = (x, z) => Math.max(terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  function lie(minX, maxX, minZ, maxZ, step = 0.25) {
    const nx = Math.max(1, Math.ceil((maxX - minX) / step));
    const nz = Math.max(1, Math.ceil((maxZ - minZ) / step));
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= nz; j++) {
        const x = minX + ((maxX - minX) * i) / nx;
        const z = minZ + ((maxZ - minZ) * j) / nz;
        lo = Math.min(lo, under(x, z));
        hi = Math.max(hi, over(x, z));
      }
    }
    return { lo, hi };
  }
  const up20 = (v) => Math.ceil(v * 20) / 20; // (to the next 5 cm: a mason's numbers)

  const group = new THREE.Group();
  group.name = 'masters-hall';
  const shell = new THREE.Group(); // seen from anywhere within FAR: the plain baked material, throwing shadow
  shell.name = 'hall-shell';
  const inner = new THREE.Group(); // seen from within the hall: dressed for an inside, hidden beyond NEAR
  inner.name = 'hall-within';
  const put = (g, geo, color, at = {}) => {
    const m = mesh(geo, color, { ...at, shadow: g !== inner });
    g.add(m);
    return m;
  };
  const block = (g, minX, maxX, y0, y1, minZ, maxZ, color) => put(g, box(maxX - minX, y1 - y0, maxZ - minZ), color, { x: (minX + maxX) / 2, y: (y0 + y1) / 2, z: (minZ + maxZ) / 2 });

  const own = []; // the place's colliders: the furnishing first, the walls last (pushed at the end)
  const walls = [];
  const guard = []; // the eye's boxes (insides.boxes): what it may look over, never through

  // the hall's numbers (it is built below the court; the court's steps and walk come down from its door)
  const inX0 = HL.minX + HALL_WALL;
  const inX1 = HL.maxX - HALL_WALL;
  const inZ0 = HL.minZ + HALL_WALL;
  const inZ1 = HL.maxZ - HALL_WALL;
  const HX = (HL.minX + HL.maxX) / 2;
  const HZ = (HL.minZ + HL.maxZ) / 2;
  const wallTop = floor0 + STOREY;
  const ceiling = floor0 + CEILING; // the beams' underside
  const door = { x0: HX - DOOR.w / 2, x1: HX + DOOR.w / 2, z0: inZ1, z1: HL.maxZ, h: DOOR.h };

  // ================= THE COURT =================
  const GX = (C.minX + C.maxX) / 2; // the gate in the middle of the +z wall, toward the path
  const gate = { x0: GX - GATE.w / 2, x1: GX + GATE.w / 2 };
  const piers = [
    { minX: gate.x0 - PIER, maxX: gate.x0, minZ: C.maxZ, maxZ: C.maxZ + T + 0.22 }, // (flush within, 0.22 proud without)
    { minX: gate.x1, maxX: gate.x1 + PIER, minZ: C.maxZ, maxZ: C.maxZ + T + 0.22 },
  ];
  const runs = [
    { minX: C.minX - T, maxX: C.minX, minZ: C.minZ - T, maxZ: C.maxZ, along: 'z' }, // −x side, to the hall's front
    { minX: C.maxX, maxX: C.maxX + T, minZ: C.minZ - T, maxZ: C.maxZ, along: 'z' }, // +x side (the sunny wall)
    { minX: C.minX - T, maxX: piers[0].minX, minZ: C.maxZ, maxZ: C.maxZ + T, along: 'x' }, // the front, to the gate
    { minX: piers[1].maxX, maxX: C.maxX + T, minZ: C.maxZ, maxZ: C.maxZ + T, along: 'x' },
    { minX: C.minX, maxX: HL.minX, minZ: C.minZ - T, maxZ: C.minZ, along: 'x' }, // the back corners, to the hall
    { minX: HL.maxX, maxX: C.maxX, minZ: C.minZ - T, maxZ: C.minZ, along: 'x' },
  ].filter((r) => r.maxX - r.minX > 0.01 && r.maxZ - r.minZ > 0.01);

  // a coping: a saddle of stone along a wall's top, a little wider than the wall, shedding the rain both ways
  function coping(minX, maxX, minZ, maxZ, top, along) {
    const pts = [];
    const lip = 0.05;
    if (along === 'x') {
      for (const x of [minX, maxX]) {
        pts.push([x, top, minZ - lip], [x, top, maxZ + lip], [x, top + 0.06, minZ - lip], [x, top + 0.06, maxZ + lip]);
        pts.push([x, top + 0.15, (minZ + maxZ) / 2 - 0.04], [x, top + 0.15, (minZ + maxZ) / 2 + 0.04]);
      }
    } else {
      for (const z of [minZ, maxZ]) {
        pts.push([minX - lip, top, z], [maxX + lip, top, z], [minX - lip, top + 0.06, z], [maxX + lip, top + 0.06, z]);
        pts.push([(minX + maxX) / 2 - 0.04, top + 0.15, z], [(minX + maxX) / 2 + 0.04, top + 0.15, z]);
      }
    }
    shell.add(mesh(hull(pts), tone(COPE, 0.94 + rng() * 0.1)));
    return top + 0.15;
  }

  const wallTops = []; // every bay and pier: its rect, its top, the lowest land along it and its foot (for the checks)
  for (const r of runs) {
    const len = r.along === 'x' ? r.maxX - r.minX : r.maxZ - r.minZ;
    const n = Math.max(1, Math.round(len / BAY));
    for (let i = 0; i < n; i++) {
      const b = { ...r };
      if (r.along === 'x') {
        b.minX = r.minX + (len * i) / n;
        b.maxX = r.minX + (len * (i + 1)) / n;
      } else {
        b.minZ = r.minZ + (len * i) / n;
        b.maxZ = r.minZ + (len * (i + 1)) / n;
      }
      // the land along both faces of the bay, a man's girth out
      const { lo, hi } = lie(b.minX - (r.along === 'z' ? 0.35 : 0), b.maxX + (r.along === 'z' ? 0.35 : 0), b.minZ - (r.along === 'x' ? 0.35 : 0), b.maxZ + (r.along === 'x' ? 0.35 : 0));
      const top = up20(hi + WALL_H);
      const foot = lo - 0.45;
      block(shell, b.minX, b.maxX, foot, top, b.minZ, b.maxZ, tone(PALE, 0.93 + rng() * 0.12));
      // a footing course of the darker stone, a hair proud of both faces
      const fx0 = r.along === 'z' ? b.minX - 0.04 : b.minX;
      const fx1 = r.along === 'z' ? b.maxX + 0.04 : b.maxX;
      const fz0 = r.along === 'x' ? b.minZ - 0.04 : b.minZ;
      const fz1 = r.along === 'x' ? b.maxZ + 0.04 : b.maxZ;
      block(shell, fx0, fx1, foot, lo + 0.22, fz0, fz1, tone(PALE_DARK, 0.95 + rng() * 0.08));
      const crown = coping(b.minX, b.maxX, b.minZ, b.maxZ, top, r.along);
      guard.push({ minX: b.minX, maxX: b.maxX, minY: foot, maxY: crown, minZ: b.minZ, maxZ: b.maxZ });
      wallTops.push({ ...b, top: crown, lo, foot });
    }
    walls.push({ minX: r.minX, maxX: r.maxX, minZ: r.minZ, maxZ: r.maxZ });
  }

  // the gate's piers: taller than the wall, capped with a stone pyramid
  for (const p of piers) {
    const { lo, hi } = lie(p.minX, p.maxX, p.minZ - 0.35, p.maxZ + 0.35);
    const top = up20(hi + WALL_H + 0.45);
    block(shell, p.minX, p.maxX, lo - 0.45, top, p.minZ, p.maxZ, tone(PALE, 1.02));
    block(shell, p.minX - 0.04, p.maxX + 0.04, lo - 0.45, lo + 0.26, p.minZ - 0.04, p.maxZ + 0.04, tone(PALE_DARK, 0.98));
    block(shell, p.minX - 0.07, p.maxX + 0.07, top, top + 0.12, p.minZ - 0.07, p.maxZ + 0.07, tone(COPE, 1.02)); // its capstone
    const cx = (p.minX + p.maxX) / 2;
    const cz = (p.minZ + p.maxZ) / 2;
    shell.add(mesh(hull([[p.minX - 0.02, top + 0.12, p.minZ - 0.02], [p.maxX + 0.02, top + 0.12, p.minZ - 0.02], [p.minX - 0.02, top + 0.12, p.maxZ + 0.02], [p.maxX + 0.02, top + 0.12, p.maxZ + 0.02], [cx, top + 0.62, cz]]), tone(COPE, 0.92)));
    guard.push({ minX: p.minX, maxX: p.maxX, minY: lo - 0.45, maxY: top + 0.62, minZ: p.minZ, maxZ: p.maxZ });
    walls.push({ minX: p.minX, maxX: p.maxX, minZ: p.minZ, maxZ: p.maxZ });
    wallTops.push({ ...p, along: 'pier', top: top + 0.62, lo, foot: lo - 0.45 });
  }

  // ---------- the hall's steps down into the court, between two cheek walls ----------
  // A ramp underfoot (floors.js: the walk is smooth), treads to the eye. Its low end sunk under the land
  // there, so the ground off its foot is the land. A gentle stair: about 0.42 of rise to 1 of run.
  const steps = { x0: HX - 1.5, x1: HX + 1.5 }; // (a little wider than the walk that comes to it)
  const stepZ0 = HL.maxZ; // (at the hall's front: the door's sill)
  let run = 1.8;
  let toe = 0;
  for (let i = 0; i < 4; i++) {
    let low = Infinity;
    for (let x = steps.x0; x <= steps.x1 + 1e-9; x += 0.25) low = Math.min(low, terrainHeight(x, stepZ0 + run));
    toe = low - 0.05;
    run = Math.max(1.2, (floor0 - toe) / 0.42);
  }
  const stepZ1 = stepZ0 + run;
  insides.ramp({ minX: steps.x0, maxX: steps.x1, minZ: stepZ0, maxZ: stepZ1, axis: 'z', y0: floor0, y1: toe });
  {
    const { lo } = lie(steps.x0 - 0.3, steps.x1 + 0.3, stepZ0, stepZ1);
    const treads = Math.max(3, Math.ceil((floor0 - toe) / 0.19));
    for (let i = 0; i < treads; i++) {
      const za = stepZ0 + (run * i) / treads;
      const top = floor0 - ((floor0 - toe) * (i + 0.5)) / treads;
      block(shell, steps.x0, steps.x1, lo - 0.3, top, za - 0.01, za + run / treads + 0.01, tone(DRESSED, 0.92 + rng() * 0.1));
    }
    // the cheek walls: their tops slope with the stair, 0.32 over it
    for (const [a, b] of [[steps.x0 - 0.3, steps.x0], [steps.x1, steps.x1 + 0.3]]) {
      const pts = [];
      for (const x of [a, b]) pts.push([x, lo - 0.3, stepZ0], [x, lo - 0.3, stepZ1], [x, floor0 + 0.32, stepZ0], [x, toe + 0.32, stepZ1]);
      shell.add(mesh(hull(pts), tone(PALE, 0.97)));
      walls.push({ minX: a, maxX: b, minZ: stepZ0, maxZ: stepZ1 });
    }
  }

  // ---------- the walk of flags, from the gate to the foot of the steps (laid on the land: the court keeps it) ----------
  {
    const z0 = C.maxZ - 0.05;
    let z = z0;
    while (z > stepZ1 + 0.35) {
      const len = 0.5 + rng() * 0.22;
      const across = rng() < 0.5 ? [0.85, 0.7, 0.85] : [0.6, 0.9, 0.9];
      let x = gate.x0 + 0.02;
      for (const w0 of across) {
        const w = (w0 * (gate.x1 - gate.x0 - 0.04)) / 2.4;
        const cx = x + w / 2;
        const cz = z - len / 2;
        const top = terrainHeight(cx, cz) + 0.035;
        put(shell, box(w - 0.035, 0.14, len - 0.035), tone(FLAG, 0.88 + rng() * 0.2), { x: cx, y: top - 0.07, z: cz, ry: (rng() - 0.5) * 0.03 });
        x += w;
      }
      z -= len;
    }
  }

  // ---------- her post, and the great brazier on its stone stand (STATIONS.basilia: her `tend`) ----------
  // Stood where the land is flattest beside the hall's steps (measured: the brazier's foot within 0.003 of
  // her floor), facing the gate. Her frame: the bowl's middle BRAZIER.ahead before her feet, its rim
  // BRAZIER.rimUp over her floor, radius BRAZIER.radius, BRAZIER.depth deep; nothing of the stand within
  // BRAZIER.clear of her feet near the floor; the flames kept under ~0.81 (her hands are held over them).
  const POST = { x: -50.4, z: -113.4, facing: 0 };
  const post = { x: POST.x, y: terrainHeight(POST.x, POST.z), z: POST.z, facing: POST.facing };
  const bz = { x: post.x + Math.sin(post.facing) * BRAZIER.ahead, z: post.z + Math.cos(post.facing) * BRAZIER.ahead };
  const rim = post.y + BRAZIER.rimUp;
  const bowlFoot = rim - BRAZIER.depth;
  {
    const land = under(bz.x, bz.z);
    // the foot: an octagon of stone, 0.23 out from the bowl's middle (its near face 0.33 before her feet)
    put(shell, cyl(0.23, 0.25, post.y + 0.13 - (land - 0.12), 8), tone(PALE_DARK, 1.0), { x: bz.x, y: (post.y + 0.13 + land - 0.12) / 2, z: bz.z, ry: Math.PI / 8 });
    // the shaft (within 0.15 of the middle, from the foot to the bowl), a moulded collar under the bowl
    put(shell, cyl(0.11, 0.13, bowlFoot - (post.y + 0.13), 8), tone(PALE, 0.98), { x: bz.x, y: (bowlFoot + post.y + 0.13) / 2, z: bz.z, ry: Math.PI / 8 });
    put(shell, cyl(0.14, 0.12, 0.05, 8), tone(COPE, 1.0), { x: bz.x, y: bowlFoot - 0.025, z: bz.z, ry: Math.PI / 8 });
    // the bowl: iron, wide and shallow, a rim standing round the coals
    const bowlTop = rim - 0.06;
    put(shell, cyl(BRAZIER.radius - 0.02, BRAZIER.radius - 0.12, bowlTop - bowlFoot, 10), IRON, { x: bz.x, y: (bowlTop + bowlFoot) / 2, z: bz.z });
    // its rim: a round bar of iron, its outer edge on the bowl's radius and its top on the rim's height
    put(shell, new THREE.TorusGeometry(BRAZIER.radius - 0.025, 0.025, 4, 12), tone(IRON, 1.12), { x: bz.x, y: rim - 0.025, z: bz.z, rx: Math.PI / 2 });
  }
  own.push({ x: bz.x, z: bz.z, r: BRAZIER.radius + 0.02 });

  // ---------- the stone bench along the sunny wall, and the vine trained over it ----------
  const BENCH_Z = { z0: -114.2, z1: -110.8 }; // (where the land along the +x wall is most level)
  {
    const x1 = C.maxX;
    const x0 = x1 - 0.46;
    const { hi } = lie(x0, x1, BENCH_Z.z0, BENCH_Z.z1);
    const seat = hi + 0.45;
    block(shell, x0 - 0.03, x1, seat - 0.09, seat, BENCH_Z.z0, BENCH_Z.z1, tone(COPE, 1.05));
    for (const z of [BENCH_Z.z0 + 0.25, (BENCH_Z.z0 + BENCH_Z.z1) / 2, BENCH_Z.z1 - 0.25]) {
      const land = under(x0 + 0.2, z);
      block(shell, x0 + 0.04, x1, land - 0.2, seat - 0.09, z - 0.07, z + 0.07, tone(PALE, 0.95));
    }
    own.push({ minX: x0 - 0.03, maxX: x1, minZ: BENCH_Z.z0, maxZ: BENCH_Z.z1 });

    // the vine: an old stock at the bench's end, its arms tied along the wall at two heights
    const vx = x1 - 0.07;
    const vz = BENCH_Z.z0 - 0.35;
    const base = under(vx, vz);
    const knee = base + 1.25;
    const head = base + 2.05;
    const stem = (ax, ay, az, bx, by, bz2, r, color = WOOD_DARK) => {
      const len = Math.hypot(bx - ax, by - ay, bz2 - az);
      const m = mesh(cyl(r * 0.8, r, len, 5), color, { x: (ax + bx) / 2, y: (ay + by) / 2, z: (az + bz2) / 2 });
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(bx - ax, by - ay, bz2 - az).normalize());
      shell.add(m);
    };
    stem(vx, base - 0.1, vz, vx - 0.02, knee, vz + 0.1, 0.055);
    stem(vx - 0.02, knee, vz + 0.1, vx - 0.01, head, vz + 0.05, 0.045);
    const arms = [
      [knee, vz + 0.1, vz + 4.2],
      [knee, vz + 0.1, vz - 1.3],
      [head, vz + 0.05, vz + 3.6],
      [head, vz + 0.05, vz - 1.1],
    ];
    for (const [y, a, b] of arms) {
      stem(vx - 0.01, y, a, vx - 0.01, y + (rng() - 0.5) * 0.08, b, 0.03);
      // leaves in clumps along it, flat to the wall (none more than a hand and a half proud of it: a man
      // brushes past them, and the eye is never caught in them), and here and there a bunch of grapes
      const n = Math.round(Math.abs(b - a) / 0.42);
      for (let i = 1; i <= n; i++) {
        const z = a + ((b - a) * i) / (n + 0.4);
        const clump = mesh(new THREE.IcosahedronGeometry(0.2 + rng() * 0.06, 0), tone(LEAF, 0.82 + rng() * 0.3), { x: vx - 0.03, y: y + 0.06 + (rng() - 0.5) * 0.16, z, ry: (rng() - 0.5) * 0.3 });
        clump.scale.set(0.35, 1, 1.15);
        shell.add(clump);
        if (rng() < 0.3) put(shell, new THREE.ConeGeometry(0.07, 0.17, 5), tone(GRAPE, 0.9 + rng() * 0.2), { x: vx - 0.11, y: y - 0.16, z: z + 0.08, rx: Math.PI });
      }
    }
    // along the vine a man keeps a hand off the wall (so he brushes its leaves and does not walk into them),
    // and the eye keeps off its leaves as off the wall behind them
    own.push({ minX: x1 - 0.2, maxX: x1, minZ: vz - 1.5, maxZ: vz + 4.4 });
    guard.push({ minX: x1 - 0.25, maxX: x1, minY: base - 0.3, maxY: head + 0.35, minZ: vz - 1.5, maxZ: vz + 4.4 });
  }

  // ================= THE HALL =================
  const plinth = lie(HL.minX - 0.4, HL.maxX + 0.4, HL.minZ - 0.4, HL.maxZ + 0.4);
  const plinthFoot = plinth.lo - 0.45;

  insides.slab({ minX: HL.minX, maxX: HL.maxX, minZ: HL.minZ, maxZ: HL.maxZ, y: floor0 });

  // the plinth: the darker stone from the land to the floor, a hair proud of the walls, a chamfered course on it
  block(shell, HL.minX - 0.06, HL.maxX + 0.06, plinthFoot, floor0 - 0.14, HL.minZ - 0.06, HL.maxZ + 0.06, PALE_DARK);
  block(shell, HL.minX - 0.09, HL.maxX + 0.09, floor0 - 0.14, floor0 - 0.02, HL.minZ - 0.09, HL.maxZ + 0.09, tone(PALE_DARK, 1.08));
  block(shell, door.x0, door.x1, floor0 - 0.12, floor0, door.z0, door.z1 + 0.09, tone(DRESSED, 0.9)); // the door's sill

  // The walls, with their holes: a hole is { a0, a1, y0, y1 } in the wall's own plane (a along the wall).
  // The same holes cut the shell (seen from without) and the lining (seen from within).
  const win = { w: 0.9, sill: 1.3, head: 3.2 };
  const sideWin = { w: 0.8, sill: 1.6, head: 3.1, z: inZ1 - 1.9 };
  const frontHoles = [
    { a0: HX - 4.6 - win.w / 2, a1: HX - 4.6 + win.w / 2, y0: floor0 + win.sill, y1: floor0 + win.head },
    { a0: door.x0, a1: door.x1, y0: floor0 - 0.02, y1: floor0 + door.h },
    { a0: HX + 4.6 - win.w / 2, a1: HX + 4.6 + win.w / 2, y0: floor0 + win.sill, y1: floor0 + win.head },
  ];
  const sideHoles = [{ a0: sideWin.z - sideWin.w / 2, a1: sideWin.z + sideWin.w / 2, y0: floor0 + sideWin.sill, y1: floor0 + sideWin.head }];
  function solidOf(a0, a1, y0, y1, holes) {
    const out = [];
    let a = a0;
    for (const h of [...holes].sort((p, q) => p.a0 - q.a0)) {
      if (h.a0 > a) out.push({ a0: a, a1: h.a0, y0, y1 });
      if (h.y0 > y0) out.push({ a0: h.a0, a1: h.a1, y0, y1: Math.min(y1, h.y0) });
      if (h.y1 < y1) out.push({ a0: h.a0, a1: h.a1, y0: Math.max(y0, h.y1), y1 });
      a = h.a1;
    }
    if (a1 > a) out.push({ a0: a, a1, y0, y1 });
    return out.filter((p) => p.a1 - p.a0 > 1e-3 && p.y1 - p.y0 > 1e-3);
  }
  // a wall run along x (between z c0..c1) or along z (between x c0..c1)
  function wallOf(g, along, c0, c1, a0, a1, y0, y1, holes, color, jitter = 0.08) {
    for (const p of solidOf(a0, a1, y0, y1, holes)) {
      const k = 1 - jitter / 2 + rng() * jitter;
      if (along === 'x') block(g, p.a0, p.a1, p.y0, p.y1, c0, c1, tone(color, k));
      else block(g, c0, c1, p.y0, p.y1, p.a0, p.a1, tone(color, k));
    }
  }
  const hallWalls = {
    back: { minX: HL.minX, maxX: HL.maxX, minZ: HL.minZ, maxZ: inZ0 },
    west: { minX: HL.minX, maxX: inX0, minZ: inZ0, maxZ: inZ1 },
    east: { minX: inX1, maxX: HL.maxX, minZ: inZ0, maxZ: inZ1 },
    frontW: { minX: HL.minX, maxX: door.x0, minZ: inZ1, maxZ: HL.maxZ },
    frontE: { minX: door.x1, maxX: HL.maxX, minZ: inZ1, maxZ: HL.maxZ },
  };
  wallOf(shell, 'x', HL.minZ, inZ0, HL.minX, HL.maxX, floor0 - 0.02, wallTop, [], PALE, 0.06);
  wallOf(shell, 'z', HL.minX, inX0, inZ0, inZ1, floor0 - 0.02, wallTop, sideHoles, PALE, 0.06);
  wallOf(shell, 'z', inX1, HL.maxX, inZ0, inZ1, floor0 - 0.02, wallTop, sideHoles, PALE, 0.06);
  wallOf(shell, 'x', inZ1, HL.maxZ, HL.minX, HL.maxX, floor0 - 0.02, wallTop, frontHoles, PALE, 0.06);
  for (const w of Object.values(hallWalls)) walls.push({ ...w });
  for (const w of [hallWalls.back, hallWalls.west, hallWalls.east, hallWalls.frontW, hallWalls.frontE]) guard.push({ ...w, minY: plinthFoot, maxY: wallTop });
  guard.push({ minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, minY: floor0 + door.h, maxY: wallTop }); // over the door
  guard.push({ minX: HL.minX, maxX: HL.maxX, minZ: HL.minZ, maxZ: HL.maxZ, minY: plinthFoot, maxY: floor0 - 0.05 }); // the plinth

  // dressed stone: quoins at the four corners (a long stone and a short one, turn about), a hair proud of
  // both faces; sx, sz the way the walls run from each corner
  const span = (a, b) => [Math.min(a, b), Math.max(a, b)];
  for (const [cx, cz, sx, sz] of [[HL.minX, HL.minZ, 1, 1], [HL.maxX, HL.minZ, -1, 1], [HL.minX, HL.maxZ, 1, -1], [HL.maxX, HL.maxZ, -1, -1]]) {
    for (let i = 0, y = floor0; y < wallTop - 0.15; i++) {
      const h = Math.min(0.34, wallTop - y);
      const [lx, lz] = i % 2 ? [0.32, 0.55] : [0.55, 0.32];
      const k = tone(DRESSED, 0.97 + rng() * 0.07);
      block(shell, ...span(cx - sx * 0.02, cx + sx * lx), y, y + h - 0.02, ...span(cz - sz * 0.02, cz + sz * 0.25), k);
      block(shell, ...span(cx - sx * 0.02, cx + sx * 0.25), y, y + h - 0.02, ...span(cz - sz * 0.02, cz + sz * lz), k);
      y += h;
    }
  }
  // the door's surround: jambs, a lintel under a pointed relieving arch, a hood over it
  {
    const zf = HL.maxZ;
    block(shell, door.x0 - 0.16, door.x0, floor0 - 0.02, floor0 + door.h, zf - 0.02, zf + 0.04, DRESSED);
    block(shell, door.x1, door.x1 + 0.16, floor0 - 0.02, floor0 + door.h, zf - 0.02, zf + 0.04, DRESSED);
    block(shell, door.x0 - 0.2, door.x1 + 0.2, floor0 + door.h, floor0 + door.h + 0.24, zf - 0.02, zf + 0.05, tone(DRESSED, 1.03));
    const ay = floor0 + door.h + 0.24;
    shell.add(mesh(hull([[door.x0 - 0.2, ay, zf - 0.02], [door.x1 + 0.2, ay, zf - 0.02], [HX, ay + 0.62, zf - 0.02], [door.x0 - 0.2, ay, zf + 0.04], [door.x1 + 0.2, ay, zf + 0.04], [HX, ay + 0.62, zf + 0.04]]), tone(PALE, 1.06)));
    block(shell, door.x0 - 0.34, door.x1 + 0.34, ay + 0.62, ay + 0.72, zf - 0.02, zf + 0.12, COPE);
  }
  // the windows: dressed jambs and sills, a lintel, a stone mullion parting each into two lights
  function windowOf(along, face, out, a0, a1, y0, y1, c0, c1) {
    // face: the outer face's coordinate; out: +1 or −1, the way out of the hall
    const proud = (d) => (out > 0 ? [face - 0.02, face + d] : [face - d, face + 0.02]);
    const [p0, p1] = proud(0.05);
    const [s0, s1] = proud(0.1);
    const pieces = [
      [a0 - 0.14, a0, y0, y1, p0, p1],
      [a1, a1 + 0.14, y0, y1, p0, p1],
      [a0 - 0.16, a1 + 0.16, y0 - 0.12, y0, s0, s1], // the sill
      [a0 - 0.16, a1 + 0.16, y1, y1 + 0.2, p0, p1], // the lintel
    ];
    for (const [q0, q1, ya, yb, r0, r1] of pieces) {
      if (along === 'x') block(shell, q0, q1, ya, yb, r0, r1, tone(DRESSED, 0.98 + rng() * 0.05));
      else block(shell, r0, r1, ya, yb, q0, q1, tone(DRESSED, 0.98 + rng() * 0.05));
    }
    const m = (a0 + a1) / 2;
    if (along === 'x') block(shell, m - 0.05, m + 0.05, y0, y1, c0, c1, DRESSED);
    else block(shell, c0, c1, y0, y1, m - 0.05, m + 0.05, DRESSED);
  }
  for (const h of [frontHoles[0], frontHoles[2]]) windowOf('x', HL.maxZ, 1, h.a0, h.a1, h.y0, h.y1, inZ1, HL.maxZ);
  windowOf('z', HL.minX, -1, sideHoles[0].a0, sideHoles[0].a1, sideHoles[0].y0, sideHoles[0].y1, HL.minX, inX0);
  windowOf('z', HL.maxX, 1, sideHoles[0].a0, sideHoles[0].a1, sideHoles[0].y0, sideHoles[0].y1, inX1, HL.maxX);

  // the roof: clay tiles, its ridge along x, gable ends of stone, a louvre on the ridge for the brazier's smoke
  const PITCH = 0.62;
  const EAVE = 0.45; // the tiles' overhang past the front and back walls
  const GABLE = 0.3; // ...and past the gable ends
  const half = (HL.maxZ - HL.minZ) / 2;
  const ridgeUnder = wallTop + half * Math.tan(PITCH); // the roof's underside over the middle
  const slope = (half + EAVE) / Math.cos(PITCH);
  const TH = 0.16;
  for (const s of [-1, 1]) {
    // its underside on the line from the wall's outer top edge up to the ridge; the slab's middle off it
    // by half its thickness, square to the slope
    const zMid = HZ + s * ((half + EAVE) / 2);
    const yMid = wallTop + (half - (half + EAVE) / 2) * Math.tan(PITCH);
    put(shell, box(HL.maxX - HL.minX + GABLE * 2, TH, slope), tone(TILE, 0.98), { x: HX, y: yMid + (TH / 2) * Math.cos(PITCH), z: zMid + s * (TH / 2) * Math.sin(PITCH), rx: s * PITCH });
    // courses of tiles: low steps across the slope, a shade apart
    for (let i = 1; i < 7; i++) {
      const k = i / 7; // from the ridge (0) to the eave (1)
      const zz = HZ + s * (half + EAVE) * k;
      const yy = ridgeUnder - (half + EAVE) * k * Math.tan(PITCH);
      put(shell, box(HL.maxX - HL.minX + GABLE * 2 + 0.02, 0.05, 0.16), tone(TILE, 0.82 + (i % 2) * 0.1 + rng() * 0.06), { x: HX, y: yy + TH / Math.cos(PITCH) + 0.012, z: zz, rx: s * PITCH });
    }
  }
  const ridgeTop = ridgeUnder + TH / Math.cos(PITCH) + 0.12;
  put(shell, box(HL.maxX - HL.minX + GABLE * 2 + 0.04, 0.16, 0.3), tone(TILE, 0.74), { x: HX, y: ridgeTop - 0.06, z: HZ }); // the ridge tiles
  for (const [x0, x1] of [[HL.minX, inX0], [inX1, HL.maxX]]) {
    const pts = [];
    for (const x of [x0, x1]) pts.push([x, wallTop - 0.02, HL.minZ], [x, wallTop - 0.02, HL.maxZ], [x, ridgeUnder, HZ]);
    shell.add(mesh(hull(pts), tone(PALE, 1.0)));
  }
  // the louvre: a little roofed lantern of boards on the ridge
  {
    const ly = ridgeTop - 0.1;
    block(shell, HX - 0.5, HX + 0.5, ly, ly + 0.55, HZ - 0.35, HZ + 0.35, tone(WOOD, 0.9));
    for (let i = 0; i < 4; i++) block(shell, HX - 0.52, HX + 0.52, ly + 0.1 + i * 0.12, ly + 0.14 + i * 0.12, HZ - 0.37, HZ + 0.37, tone(WOOD_DARK, 0.9)); // its slats
    shell.add(mesh(hull([[HX - 0.68, ly + 0.55, HZ - 0.5], [HX + 0.68, ly + 0.55, HZ - 0.5], [HX - 0.68, ly + 0.55, HZ + 0.5], [HX + 0.68, ly + 0.55, HZ + 0.5], [HX - 0.68, ly + 0.9, HZ], [HX + 0.68, ly + 0.9, HZ]]), tone(TILE, 0.85)));
  }
  guard.push({ minX: HL.minX - GABLE, maxX: HL.maxX + GABLE, minZ: HL.minZ - EAVE, maxZ: HL.maxZ + EAVE, minY: ceiling, maxY: ridgeTop + 1.0 }); // the roof (and the gables under it)

  // ---------- within: what is seen from inside the hall (dressed for an inside, hidden beyond NEAR) ----------
  // the floor of flags, its joints a shade darker
  block(inner, inX0, inX1, floor0 - 0.1, floor0, inZ0, inZ1, 0x8b8478);
  for (let x = inX0 + 1.07; x < inX1 - 0.3; x += 1.07) block(inner, x - 0.012, x + 0.012, floor0 - 0.1, floor0 + 0.003, inZ0, inZ1, 0x6e685f);
  for (let z = inZ0 + 0.98; z < inZ1 - 0.3; z += 0.98) block(inner, inX0, inX1, floor0 - 0.1, floor0 + 0.003, z - 0.012, z + 0.012, 0x6e685f);
  // the walls within, limewashed over a dado of her murrey (the same holes as without)
  const LIN = 0.03;
  const lining = (along, c0, c1, a0, a1, holes) => {
    wallOf(inner, along, c0, c1, a0, a1, floor0, floor0 + 0.95, holes, tone(MURREY, 1.05), 0.04);
    wallOf(inner, along, c0 - 0.01, c1 + 0.01, a0, a1, floor0 + 0.95, floor0 + 1.0, holes, GOLD, 0); // a gilded rule along its top
    wallOf(inner, along, c0, c1, a0, a1, floor0 + 1.0, ceiling + 0.34, holes, LIME, 0.05);
  };
  lining('x', inZ0, inZ0 + LIN, inX0, inX1, []);
  lining('x', inZ1 - LIN, inZ1, inX0, inX1, frontHoles);
  lining('z', inX0, inX0 + LIN, inZ0 + LIN, inZ1 - LIN, sideHoles);
  lining('z', inX1 - LIN, inX1, inZ0 + LIN, inZ1 - LIN, sideHoles);
  // the boards overhead on their beams, a wall plate along each long wall, a corbel under each beam's end
  block(inner, inX0, inX1, ceiling + 0.28, ceiling + 0.36, inZ0, inZ1, 0x4a3a2c);
  for (const z of [inZ0 + LIN + 0.11, inZ1 - LIN - 0.11]) block(inner, inX0, inX1, ceiling + 0.06, ceiling + 0.28, z - 0.11, z + 0.11, WOOD_DARK);
  for (let i = 1; i < 6; i++) {
    const x = inX0 + ((inX1 - inX0) * i) / 6;
    block(inner, x - 0.13, x + 0.13, ceiling, ceiling + 0.28, inZ0, inZ1, tone(WOOD_DARK, 0.95 + rng() * 0.1));
    for (const [z0, z1] of [[inZ0 + LIN, inZ0 + 0.3], [inZ1 - 0.3, inZ1 - LIN]]) block(inner, x - 0.1, x + 0.1, ceiling - 0.32, ceiling, z0, z1, tone(PALE, 0.9));
  }

  // her dais at the back of the hall (a floor a step up), and her great chair on it, facing the door
  const DAIS = { minX: HX - 2.8, maxX: HX + 2.8, minZ: inZ0, maxZ: inZ0 + 1.9, y: floor0 + 0.3 };
  insides.slab(DAIS);
  block(inner, DAIS.minX, DAIS.maxX, floor0 - 0.05, DAIS.y - 0.05, DAIS.minZ, DAIS.maxZ, tone(PALE_DARK, 0.95)); // its stone
  block(inner, DAIS.minX - 0.03, DAIS.maxX + 0.03, DAIS.y - 0.05, DAIS.y, DAIS.minZ, DAIS.maxZ + 0.04, tone(OAK, 1.05)); // its boards
  const CHAIR = { x: HX, z: DAIS.minZ + 0.95 };
  {
    const y = DAIS.y;
    const { x, z } = CHAIR;
    for (const [dx, dz, h] of [[-0.3, -0.24, 1.95], [0.3, -0.24, 1.95], [-0.3, 0.24, 0.72], [0.3, 0.24, 0.72]]) block(inner, x + dx - 0.045, x + dx + 0.045, y, y + h, z + dz - 0.045, z + dz + 0.045, tone(OAK, 0.9)); // its posts
    block(inner, x - 0.31, x + 0.31, y + 0.42, y + 0.48, z - 0.26, z + 0.26, tone(OAK, 1.0)); // the seat
    block(inner, x - 0.27, x + 0.27, y + 0.48, y + 0.56, z - 0.2, z + 0.24, tone(MURREY, 1.15)); // its cushion
    block(inner, x - 0.29, x + 0.29, y + 0.5, y + 1.82, z - 0.25, z - 0.2, tone(OAK, 0.85)); // the back
    block(inner, x - 0.22, x + 0.22, y + 0.85, y + 1.7, z - 0.2, z - 0.185, MURREY); // a cloth of her colour on it
    // her flame in gold on the cloth (as tall and as wide as the cloth's middle allows: 0.45 by 0.24): a tongue of
    // fire, its full belly low, narrowing to a tip that leans a little, and a lick of flame off its left side. Never
    // an upright crossed by a bar (the owner's rule, no religion anywhere: a gold cross on a great chair reads as one).
    const flame = (outline) => inner.add(mesh(hull(outline.flatMap(([u, v]) => [[x + u, y + v, z - 0.186], [x + u, y + v, z - 0.18]])), GOLD, { shadow: false }));
    flame([[0, 1.05], [-0.06, 1.068], [0.06, 1.068], [-0.095, 1.104], [0.095, 1.104], [-0.115, 1.16], [0.115, 1.16], [-0.11, 1.22], [0.11, 1.22], [-0.085, 1.3], [0.095, 1.29], [-0.045, 1.39], [0.065, 1.38], [0.035, 1.5]]); // the body
    flame([[-0.1, 1.2], [-0.075, 1.27], [-0.122, 1.43]]); // the lick
    for (const s of [-1, 1]) {
      block(inner, x + s * 0.3 - 0.04, x + s * 0.3 + 0.04, y + 0.68, y + 0.74, z - 0.26, z + 0.3, tone(OAK, 1.05)); // the arms
      inner.add(mesh(cyl(0.0, 0.05, 0.16, 4), GOLD, { x: x + s * 0.3, y: y + 2.03, z: z - 0.24, shadow: false })); // gilt finials
    }
    inner.add(mesh(hull([[x - 0.34, y + 1.82, z - 0.27], [x + 0.34, y + 1.82, z - 0.27], [x - 0.34, y + 1.82, z - 0.18], [x + 0.34, y + 1.82, z - 0.18], [x, y + 2.12, z - 0.27], [x, y + 2.12, z - 0.18]]), tone(OAK, 0.92), { shadow: false })); // the back's gable
    block(inner, x - 0.25, x + 0.25, y, y + 0.16, z + 0.45, z + 0.75, tone(OAK, 0.95)); // her footstool
  }
  own.push({ minX: CHAIR.x - 0.36, maxX: CHAIR.x + 0.36, minZ: CHAIR.z - 0.3, maxZ: CHAIR.z + 0.76 }); // (her footstool with it)

  // the hangings: behind the dais her colour powdered with gold, a gold flame on it; on the side walls, pales
  {
    const hz = inZ0 + LIN + 0.025;
    const [x0, x1, y0, y1] = [HX - 2.4, HX + 2.4, floor0 + 1.05, floor0 + 3.6];
    block(inner, x0, x1, y0, y1, hz - 0.02, hz + 0.02, tone(MURREY, 1.2));
    for (const [a, b, c, d] of [[x0, x1, y1 - 0.12, y1], [x0, x1, y0, y0 + 0.12], [x0, x0 + 0.12, y0, y1], [x1 - 0.12, x1, y0, y1]]) block(inner, a, b, c, d, hz + 0.02, hz + 0.03, GOLD);
    for (let i = 0; i < 22; i++) {
      const sx = x0 + 0.35 + rng() * (x1 - x0 - 0.7);
      const sy = y0 + 0.35 + rng() * (y1 - y0 - 0.7);
      if (Math.abs(sx - HX) < 0.75 && sy > y0 + 0.6 && sy < y1 - 0.4) continue; // (the flame's place)
      put(inner, box(0.07, 0.07, 0.01), GOLD, { x: sx, y: sy, z: hz + 0.025, rz: Math.PI / 4 });
    }
    const fy = (y0 + y1) / 2;
    inner.add(mesh(hull([[HX, fy + 0.85, hz + 0.02], [HX - 0.38, fy - 0.1, hz + 0.02], [HX + 0.38, fy - 0.1, hz + 0.02], [HX, fy - 0.55, hz + 0.02], [HX, fy + 0.85, hz + 0.035], [HX - 0.38, fy - 0.1, hz + 0.035], [HX + 0.38, fy - 0.1, hz + 0.035], [HX, fy - 0.55, hz + 0.035]]), GOLD, { shadow: false }));
    inner.add(mesh(hull([[HX, fy + 0.4, hz + 0.036], [HX - 0.17, fy - 0.12, hz + 0.036], [HX + 0.17, fy - 0.12, hz + 0.036], [HX, fy - 0.38, hz + 0.036], [HX, fy + 0.4, hz + 0.042], [HX - 0.17, fy - 0.12, hz + 0.042], [HX + 0.17, fy - 0.12, hz + 0.042], [HX, fy - 0.38, hz + 0.042]]), MURREY, { shadow: false }));
    block(inner, x0 - 0.15, x1 + 0.15, y1 + 0.05, y1 + 0.09, hz - 0.01, hz + 0.05, IRON); // its rod
    for (const [wx, s] of [[inX0 + LIN, 1], [inX1 - LIN, -1]]) {
      const [z0, z1] = [inZ0 + 0.55, inZ0 + 4.45];
      const xx = wx + s * 0.025;
      for (let i = 0; i < 7; i++) {
        const za = z0 + ((z1 - z0) * i) / 7;
        block(inner, xx - 0.02, xx + 0.02, floor0 + 1.15, floor0 + 3.4, za, za + (z1 - z0) / 7, i % 2 ? GOLD : tone(MURREY, 1.2));
      }
      block(inner, xx - 0.03, xx + 0.03, floor0 + 3.43, floor0 + 3.47, z0 - 0.12, z1 + 0.12, IRON);
    }
  }

  // two cressets on the back wall either side of the hangings (their flames are in the glow)
  const cressets = [HX - 3.1, HX + 3.1].map((x) => ({ x, y: floor0 + 2.35, z: inZ0 + LIN + 0.24 }));
  for (const c of cressets) {
    block(inner, c.x - 0.03, c.x + 0.03, c.y - 0.45, c.y - 0.1, inZ0 + LIN, inZ0 + LIN + 0.05, IRON); // its plate
    block(inner, c.x - 0.02, c.x + 0.02, c.y - 0.2, c.y - 0.16, inZ0 + LIN, c.z, IRON); // its arm
    inner.add(mesh(cyl(0.1, 0.05, 0.14, 6), IRON, { x: c.x, y: c.y - 0.08, z: c.z, shadow: false })); // its basket
  }

  // the hall's brazier: iron, on three legs, in the middle of the floor between the door and the dais
  const HB = { x: HX, z: (inZ0 + inZ1) / 2 + 0.6, rim: floor0 + 0.82 };
  {
    inner.add(mesh(cyl(0.42, 0.3, 0.2, 10), tone(IRON, 0.95), { x: HB.x, y: HB.rim - 0.1, z: HB.z, shadow: false }));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      const leg = mesh(box(0.05, 0.75, 0.05), IRON, { x: HB.x + Math.sin(a) * 0.36, y: floor0 + 0.37, z: HB.z + Math.cos(a) * 0.36, shadow: false });
      leg.rotation.set(Math.cos(a) * 0.22, 0, -Math.sin(a) * 0.22); // (splayed out at the foot)
      inner.add(leg);
      block(inner, HB.x + Math.sin(a) * 0.43 - 0.06, HB.x + Math.sin(a) * 0.43 + 0.06, floor0, floor0 + 0.03, HB.z + Math.cos(a) * 0.43 - 0.06, HB.z + Math.cos(a) * 0.43 + 0.06, IRON);
    }
    // a ring of flags round it, scorched
    block(inner, HB.x - 0.9, HB.x + 0.9, floor0 - 0.1, floor0 + 0.006, HB.z - 0.9, HB.z + 0.9, 0x6f675d);
  }
  own.push({ x: HB.x, z: HB.z, r: 0.46 });

  // the bench where a device is built: a stout trestle table at the east wall, his tools and work on it
  const TABLE = { x0: inX1 - LIN - 0.74, x1: inX1 - LIN - 0.02, z0: sideWin.z - 0.6 - 1.1, z1: sideWin.z - 0.6 + 1.1, top: floor0 + 0.82 }; // (under the east window)
  {
    const { x0, x1, z0, z1, top } = TABLE;
    block(inner, x0, x1, top - 0.07, top, z0, z1, tone(WOOD, 1.05));
    for (const z of [z0 + 0.25, z1 - 0.25]) {
      block(inner, x0 + 0.08, x1 - 0.08, top - 0.16, top - 0.07, z - 0.04, z + 0.04, WOOD_DARK); // the trestles' heads
      for (const s of [-1, 1]) {
        const leg = mesh(box(0.07, top - 0.1, 0.07), WOOD_DARK, { x: (x0 + x1) / 2 + s * 0.2, y: floor0 + (top - 0.1 - floor0) / 2, z, rz: s * 0.18, shadow: false });
        inner.add(leg);
      }
    }
    block(inner, (x0 + x1) / 2 - 0.03, (x0 + x1) / 2 + 0.03, floor0 + 0.25, floor0 + 0.31, z0 + 0.25, z1 - 0.25, WOOD_DARK); // the stretcher
    // the work: a crossbow's tiller half made, its bow of horn beside it, a mallet, a chisel, a coil of cord
    const wx = (x0 + x1) / 2;
    const tz = (z0 + z1) / 2;
    put(inner, box(0.09, 0.06, 0.78), WOOD_PALE, { x: wx, y: top + 0.03, z: tz - 0.15, ry: 0.12 });
    put(inner, box(0.62, 0.035, 0.05), tone(0xb59a6a, 1.0), { x: wx - 0.05, y: top + 0.02, z: tz - 0.7, ry: 0.4 });
    put(inner, box(0.07, 0.07, 0.15), tone(WOOD_DARK, 1.1), { x: wx + 0.15, y: top + 0.035, z: tz + 0.45 });
    put(inner, box(0.03, 0.03, 0.26), WOOD, { x: wx + 0.15, y: top + 0.02, z: tz + 0.6 });
    put(inner, box(0.02, 0.015, 0.22), IRON, { x: wx - 0.18, y: top + 0.01, z: tz + 0.35, ry: -0.3 });
    inner.add(mesh(new THREE.TorusGeometry(0.08, 0.025, 4, 8), ROPE, { x: wx + 0.12, y: top + 0.025, z: tz - 0.85, rx: Math.PI / 2, shadow: false }));
    block(inner, x0 + 0.06, x1 - 0.02, floor0, floor0 + 0.42, z1 - 0.62, z1 - 0.12, tone(OAK, 0.9)); // a chest under it
    block(inner, x0 + 0.05, x1 - 0.01, floor0 + 0.42, floor0 + 0.46, z1 - 0.63, z1 - 0.11, tone(OAK, 0.8));
  }
  own.push({ minX: TABLE.x0 - 0.03, maxX: TABLE.x1 + LIN, minZ: TABLE.z0, maxZ: TABLE.z1 });
  const bench = { x: TABLE.x0 - 0.4, y: floor0, z: (TABLE.z0 + TABLE.z1) / 2, facing: Math.PI / 2, radius: 1.2, room: 'hall-hall' };

  // ================= THE STRAW MEN (the targets) =================
  // A stuffed sack of a body on a post, arms of bound straw on a crossbar, a sack for a head, a patch of
  // her colour on the chest to aim at, scorched where her fire has caught it. The pivot stands at its
  // foot, unturned (the glue tips it about the world's x and z as it is struck, as the yard's pells);
  // the figure inside it is turned to face where the striker stands.
  const SCORCH = tone(SACKING, 0.32);
  function strawMan({ x, z, y, facing, standing, indoors }) {
    const pivot = new THREE.Group();
    pivot.name = 'hall-straw-man';
    pivot.position.set(x, y, z);
    const fig = new THREE.Group();
    fig.rotation.set((rng() - 0.5) * 0.04, facing, (rng() - 0.5) * 0.04);
    pivot.add(fig);
    const add = (geo, color, at) => fig.add(mesh(geo, color, { ...at, shadow: !indoors }));
    if (standing) {
      // a foot of two crossed timbers (it stands on the flags of the hall, not in the ground)
      add(box(0.7, 0.09, 0.1), WOOD_DARK, { y: 0.045 });
      add(box(0.1, 0.09, 0.7), WOOD_DARK, { y: 0.045 });
      add(cyl(0.065, 0.075, 1.5, 6), WOOD, { y: 0.75 });
    } else {
      add(cyl(0.065, 0.08, 1.85, 6), WOOD, { y: 0.575 }); // a post set in the ground
    }
    add(cyl(0.2, 0.235, 0.62, 7), SACKING, { y: 0.95 }); // the body
    add(cyl(0.242, 0.242, 0.05, 7), ROPE, { y: 0.9 }); // its girdle of cord
    add(box(0.96, 0.06, 0.06), WOOD, { y: 1.2, z: -0.05 }); // the crossbar
    for (const s of [-1, 1]) {
      add(cyl(0.062, 0.078, 0.42, 6), tone(STRAW, 0.95 + rng() * 0.1), { x: s * 0.4, y: 1.2, rz: Math.PI / 2 }); // an arm of straw
      add(cyl(0.082, 0.082, 0.035, 6), ROPE, { x: s * 0.27, y: 1.2, rz: Math.PI / 2 });
      add(cyl(0.07, 0.07, 0.035, 6), ROPE, { x: s * 0.56, y: 1.2, rz: Math.PI / 2 });
      add(new THREE.ConeGeometry(0.05, 0.12, 4), STRAW, { x: s * 0.66, y: 1.2, rz: -s * Math.PI / 2 }); // its frayed end
    }
    add(cyl(0.085, 0.1, 0.08, 6), SACKING, { y: 1.3 }); // the neck
    add(cyl(0.09, 0.09, 0.03, 6), ROPE, { y: 1.31 });
    add(new THREE.SphereGeometry(0.15, 7, 5), tone(SACKING, 1.06), { y: 1.44 }); // the head
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + rng();
      add(new THREE.ConeGeometry(0.025, 0.12, 4), tone(STRAW, 1.0 + rng() * 0.12), { x: Math.sin(a) * 0.05, y: 1.6, z: Math.cos(a) * 0.05, rx: Math.cos(a) * 0.5, rz: -Math.sin(a) * 0.5 }); // straw out of its crown
      add(new THREE.ConeGeometry(0.03, 0.12, 4), tone(STRAW, 0.95 + rng() * 0.12), { x: Math.sin(a) * 0.21, y: 0.6, z: Math.cos(a) * 0.21, rx: Math.PI + Math.cos(a) * 0.4, rz: Math.sin(a) * 0.4 }); // ...and out from under the sack
    }
    add(box(0.13, 0.13, 0.014), MURREY, { y: 1.06, z: 0.218, rz: Math.PI / 4 }); // the patch to aim at
    for (let i = 0; i < 3; i++) {
      const a = (rng() - 0.5) * 1.6;
      add(box(0.12 + rng() * 0.08, 0.09 + rng() * 0.06, 0.012), SCORCH, { x: Math.sin(a) * 0.222, y: 0.75 + rng() * 0.4, z: Math.cos(a) * 0.222, ry: a, rz: rng() });
    }
    add(box(0.1, 0.07, 0.012), SCORCH, { x: 0.05, y: 1.47, z: 0.146, rz: 0.4, rx: -0.2 });
    pivot.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = !indoors;
    });
    bakeDeep(pivot);
    if (indoors) dress(pivot, insideMaterial(0.5));
    group.add(pivot);
    own.push({ x, z, r: 0.25 });
    // ...and its arms, a round one on each: a man walks up to them, not through them. (Round, as a post is:
    // arts.js stops a bolt at a box's face, and a box about its arms would keep every bolt off the straw man.)
    // A round one ends a bolt too, once it has flown 0.6 — so the straw man's strike (r) reaches its arms' ends,
    // 0.72 from its middle, less the smallest bolt's girth (a quarrel's, 0.3): a bolt that comes down the line of
    // its arms strikes it before it can end in one. (At 0.3 one Spark or quarrel in four ended in an arm, unfelt.)
    for (const s of [-1, 1]) own.push({ x: x + Math.cos(facing) * 0.5 * s, z: z - Math.sin(facing) * 0.5 * s, r: 0.22 });
    return { x, y, z, r: 0.42, top: 1.62, kind: 'straw', pivot };
  }
  const targets = [
    strawMan({ x: -50.6, z: -102.6, y: terrainHeight(-50.6, -102.6), facing: Math.PI / 2 }),
    strawMan({ x: -50.6, z: -106.6, y: terrainHeight(-50.6, -106.6), facing: Math.PI / 2 }),
    strawMan({ x: inX0 + 1.6, z: sideWin.z - 0.5, y: floor0, facing: Math.PI / 2, standing: true, indoors: true }),
  ];

  // ================= THE FLAMES: one unlit glow mesh, one cloud of halos =================
  // Every flame is a little cone whose tip flickers (its corners moved here, a few hundred of them); the
  // coals glow under them. MeshBasicMaterial: unlit, the village's own way with a fire.
  const glowPos = [];
  const glowCol = [];
  const lift = []; // per corner: how far over its flame's foot (the flicker stretches that), and which flame
  const flameOf = [];
  let flames = 0;
  const tmpC = new THREE.Color();
  function glowPiece(geo, color, at, flicker) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const m = new THREE.Matrix4().compose(new THREE.Vector3(at.x, at.y, at.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(at.rx ?? 0, at.ry ?? 0, at.rz ?? 0)), new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(m);
    const p = g.attributes.position;
    tmpC.setHex(color);
    const id = flicker ? flames++ : -1;
    for (let i = 0; i < p.count; i++) {
      glowPos.push(p.getX(i), p.getY(i), p.getZ(i));
      glowCol.push(tmpC.r, tmpC.g, tmpC.b);
      lift.push(flicker ? p.getY(i) - at.foot : 0);
      flameOf.push(id);
    }
  }
  function fire(x, z, y, r, count, tall) {
    glowPiece(new THREE.CylinderGeometry(r, r * 0.92, 0.05, 9), EMBERS, { x, y: y - 0.02, z }, false); // the coals
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + rng();
      const d = i === 0 ? 0 : r * (0.35 + rng() * 0.35);
      const h = tall * (i === 0 ? 1 : 0.6 + rng() * 0.3);
      const fx0 = x + Math.sin(a) * d;
      const fz0 = z + Math.cos(a) * d;
      glowPiece(new THREE.ConeGeometry(r * 0.32, h, 5), FLAME, { x: fx0, y: y + h / 2, z: fz0, foot: y, ry: rng() }, true);
      glowPiece(new THREE.ConeGeometry(r * 0.17, h * 0.62, 4), FLAME_HOT, { x: fx0, y: y + h * 0.31, z: fz0, foot: y, ry: rng() }, true);
    }
  }
  // her brazier: flames kept under ~0.81 over her floor at their tallest flicker (STATIONS)
  const COURT_FIRE = { y: rim - 0.04, tall: 0.12 };
  fire(bz.x, bz.z, COURT_FIRE.y, BRAZIER.radius - 0.06, 6, COURT_FIRE.tall);
  fire(HB.x, HB.z, HB.rim - 0.03, 0.34, 6, 0.28);
  for (const c of cressets) fire(c.x, c.z, c.y - 0.01, 0.085, 2, 0.24);
  const glowGeo = new THREE.BufferGeometry();
  glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowPos, 3));
  glowGeo.setAttribute('color', new THREE.Float32BufferAttribute(glowCol, 3));
  glowGeo.computeBoundingSphere();
  const glowBase = Float32Array.from(glowPos);
  const glow = new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ vertexColors: true }));
  glow.name = 'hall-flames';
  const flamePhase = Array.from({ length: flames }, () => rng() * 10);
  const STRETCH = 1.12; // the most a flame grows in its flicker (her brazier's tallest then tops at rim − 0.04 + 0.12 × 1.12)

  const HALO = [
    { x: bz.x, y: rim + 0.22, z: bz.z, color: 0xff9a3d, k: 0.42 },
    { x: HB.x, y: HB.rim + 0.3, z: HB.z, color: 0xffa040, k: 0.62 },
  ];
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.Float32BufferAttribute(HALO.flatMap((h) => [h.x, h.y, h.z]), 3));
  haloGeo.setAttribute('color', new THREE.Float32BufferAttribute(HALO.flatMap((h) => tmpC.setHex(h.color).multiplyScalar(h.k).toArray()), 3));
  const halos = new THREE.Points(haloGeo, new THREE.PointsMaterial({ size: 2.4, map: softDotTexture(), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  halos.name = 'hall-halos';
  halos.frustumCulled = false; // (two points: a sphere about them is all but nothing)

  // ================= THE GATE: two ledged and braced leaves, ONE mesh =================
  // Each leaf is built about its own hinge (its boards across the gateway, flush with the wall's inner
  // face, its ledges and braces on the court side, its straps without), baked, and folded into one mesh
  // with the other; as the gate swings, each leaf's corners are turned about its hinge here.
  let gateFloor = -Infinity; // the highest ground a leaf passes over: the leaves clear it
  for (let x = gate.x0 - GATE.w / 2; x <= gate.x1 + GATE.w / 2 + 1e-9; x += 0.2) {
    for (let z = C.maxZ - GATE.w / 2 - 0.1; z <= C.maxZ + 0.01; z += 0.2) gateFloor = Math.max(gateFloor, over(x, z));
  }
  const gateLow = lie(gate.x0, gate.x1, C.maxZ - 0.12, C.maxZ + T).lo;
  const HINGE = 0.06; // the hinges stand this far off the wall's inner face: a leaf folded back lies flat, its ledges clear
  const LW = GATE.w / 2 - 0.006; // a leaf's width (the two meet with a finger's gap)
  const hinges = [
    { x: gate.x0, z: C.maxZ - HINGE, turn: 1 }, // the −x leaf: shut, it reaches +x from its hinge
    { x: gate.x1, z: C.maxZ - HINGE, turn: -1 }, // the +x leaf: shut, it reaches −x
  ];
  function leafOf(s) {
    const g = new THREE.Group();
    const y0 = 0.05;
    const y1 = GATE.h;
    const n = 5;
    for (let i = 0; i < n; i++) {
      const bw = LW / n;
      g.add(mesh(box(bw, y1 - y0, i % 2 ? 0.06 : 0.07), tone(OAK, 0.88 + rng() * 0.22), { x: s * bw * (i + 0.5), y: (y0 + y1) / 2, z: 0.035 })); // boards: from the hinge's line out toward the wall
    }
    const ledges = [y0 + 0.28, (y0 + y1) / 2, y1 - 0.28];
    for (const y of ledges) g.add(mesh(box(LW - 0.1, 0.16, 0.05), tone(OAK, 0.8), { x: (s * LW) / 2, y, z: -0.025 })); // ledges, on the court side
    for (let i = 0; i < 2; i++) {
      const ax = s * 0.12;
      const ay = ledges[i] + 0.08;
      const bx = s * (LW - 0.12);
      const by = ledges[i + 1] - 0.08;
      g.add(mesh(box(Math.hypot(bx - ax, by - ay), 0.13, 0.045), tone(OAK, 0.84), { x: (ax + bx) / 2, y: (ay + by) / 2, z: -0.023, rz: Math.atan2(by - ay, bx - ax) }));
    }
    for (const y of ledges) {
      g.add(mesh(box(0.9, 0.055, 0.012), IRON, { x: s * 0.45, y, z: 0.082 })); // a strap hinge, without
      g.add(mesh(box(0.05, 0.1, 0.016), IRON, { x: s * 0.86, y, z: 0.083 }));
    }
    g.add(mesh(new THREE.TorusGeometry(0.075, 0.015, 4, 8), IRON, { x: s * (LW - 0.22), y: 1.05, z: 0.095 })); // its ring
    if (s < 0) g.add(mesh(box(0.06, y1 - y0 - 0.1, 0.03), tone(OAK, 0.78), { x: -(LW - 0.02), y: (y0 + y1) / 2, z: 0.085 })); // the meeting rail
    bakeDeep(g);
    return g.children[0];
  }
  const gateParts = [leafOf(1), leafOf(-1)];
  const gateMaterial = gateParts[0].material; // (meshUtils' baked material: vertex colour, flat)
  const gatePos = [];
  const gateNrm = [];
  const gateCol = [];
  const gateLeaf = [];
  gateParts.forEach((m, leaf) => {
    const g = m.geometry;
    for (let i = 0; i < g.attributes.position.count; i++) {
      gatePos.push(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i));
      gateNrm.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i));
      gateCol.push(g.attributes.color.getX(i), g.attributes.color.getY(i), g.attributes.color.getZ(i));
      gateLeaf.push(leaf);
    }
  });
  const gateBase = Float32Array.from(gatePos);
  const gateNrmBase = Float32Array.from(gateNrm);
  const gateGeo = new THREE.BufferGeometry();
  gateGeo.setAttribute('position', new THREE.Float32BufferAttribute(gatePos, 3));
  gateGeo.setAttribute('normal', new THREE.Float32BufferAttribute(gateNrm, 3));
  gateGeo.setAttribute('color', new THREE.Float32BufferAttribute(gateCol, 3));
  gateGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(GX, gateFloor + GATE.h / 2, C.maxZ - LW / 2), Math.hypot(GATE.w / 2 + LW, GATE.h / 2 + 0.2, LW / 2 + 0.3));
  const gateMesh = new THREE.Mesh(gateGeo, gateMaterial);
  gateMesh.name = 'hall-gate';
  gateMesh.castShadow = gateMesh.receiveShadow = true;
  // stand both leaves at `at` (0 shut … 1 open: folded back flat against the wall, half a turn about each hinge)
  function standGate(at) {
    const pos = gateGeo.attributes.position.array;
    const nrm = gateGeo.attributes.normal.array;
    for (let leaf = 0; leaf < 2; leaf++) {
      const h = hinges[leaf];
      const a = h.turn * at * Math.PI;
      const c = Math.cos(a);
      const s = Math.sin(a);
      for (let i = 0; i < gateLeaf.length; i++) {
        if (gateLeaf[i] !== leaf) continue;
        const x = gateBase[i * 3];
        const z = gateBase[i * 3 + 2];
        pos[i * 3] = h.x + x * c + z * s;
        pos[i * 3 + 1] = gateFloor + gateBase[i * 3 + 1];
        pos[i * 3 + 2] = h.z - x * s + z * c;
        const nx = gateNrmBase[i * 3];
        const nz = gateNrmBase[i * 3 + 2];
        nrm[i * 3] = nx * c + nz * s;
        nrm[i * 3 + 2] = -nx * s + nz * c;
      }
    }
    gateGeo.attributes.position.needsUpdate = true;
    gateGeo.attributes.normal.needsUpdate = true;
  }

  // ================= THE DOOR: a heavy ledged leaf, swinging in and folding back against the wall =================
  const DH = 0.06; // its hinge off the wall's inner face (as the gate's)
  const doorPivot = new THREE.Group();
  doorPivot.name = 'hall-door';
  doorPivot.position.set(door.x0, floor0, door.z0 - DH);
  {
    const leaf = new THREE.Group();
    const W = door.x1 - door.x0 - 0.01;
    const H = door.h - 0.01;
    const n = 4;
    for (let i = 0; i < n; i++) leaf.add(mesh(box(W / n, H - 0.012, i % 2 ? 0.07 : 0.08), tone(OAK, 0.88 + rng() * 0.2), { x: (W / n) * (i + 0.5), y: (H + 0.012) / 2, z: 0.1 })); // planks: in the doorway (from DH out), a finger over the sill
    for (const y of [0.32, H / 2, H - 0.32]) leaf.add(mesh(box(W - 0.12, 0.15, 0.05), tone(OAK, 0.8), { x: W / 2, y, z: 0.035 })); // ledges within
    leaf.add(mesh(box(Math.hypot(W - 0.2, H / 2 - 0.5), 0.13, 0.045), tone(OAK, 0.84), { x: W / 2, y: H * 0.25 + 0.08, z: 0.037, rz: Math.atan2(H / 2 - 0.5, W - 0.2) }));
    leaf.add(mesh(box(Math.hypot(W - 0.2, H / 2 - 0.5), 0.13, 0.045), tone(OAK, 0.84), { x: W / 2, y: H * 0.75 - 0.08, z: 0.037, rz: Math.atan2(H / 2 - 0.5, W - 0.2) }));
    for (const y of [0.32, H - 0.32]) leaf.add(mesh(box(W * 0.8, 0.06, 0.014), IRON, { x: W * 0.4, y, z: 0.147 })); // straps without
    for (let i = 0; i < 12; i++) leaf.add(mesh(box(0.028, 0.028, 0.014), IRON, { x: 0.18 + (i % 4) * ((W - 0.36) / 3), y: 0.62 + Math.floor(i / 4) * 0.5, z: 0.148 })); // studs
    leaf.add(mesh(new THREE.TorusGeometry(0.07, 0.016, 4, 8), IRON, { x: W - 0.16, y: 1.0, z: 0.16 })); // a ring without...
    leaf.add(mesh(new THREE.TorusGeometry(0.07, 0.016, 4, 8), IRON, { x: W - 0.16, y: 1.0, z: 0.01 })); // ...and one within
    leaf.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    bakeDeep(leaf);
    dress(leaf, insideMaterial(0.5)); // (open, it lies in the hall; shut, deep in its doorway)
    doorPivot.add(leaf);
  }

  // ================= colliders, floors, the eye, the room =================
  for (const c of own) colliders.push(c);
  for (const w of walls) colliders.push(w); // (pushed, never unshifted: the walls have the last word)
  insides.addBoxes(guard);

  const gateway = { minX: gate.x0, maxX: gate.x1, minZ: C.maxZ - 0.12, maxZ: C.maxZ + T };
  const sweeps = hinges.map((h) => leafSweep({ doorway: gateway, hinge: h, width: LW, from: (h.turn * Math.PI) / 2, to: (h.turn * 3 * Math.PI) / 2 }));
  const gateSwing = createSwing({
    part: gateMesh,
    move: standGate,
    seconds: 1.8, // (half a turn: about the folk's 2.6 rad/s at its quickest)
    shutBox: { ...gateway },
    passAt: 0.5, // (the leaves square to the wall: the gateway clear)
    sweep: (x, z, r, y) => sweeps.some((s) => s(x, z, r, y)),
    floorY: gateFloor,
    sightBox: { ...gateway, minY: gateLow - 0.3, maxY: gateFloor + GATE.h },
    colliders,
    boxes: insides.boxes,
    sounds: {
      start: (dir, vol) => dir === 'open' && playOf('creak', vol),
      end: (dir, vol) => dir === 'close' && playOf('shut', vol),
    },
    riderBar: true,
  });

  const doorway = { minX: door.x0, maxX: door.x1, minZ: door.z0 - DH, maxZ: door.z1 };
  const doorSwing = createSwing({
    part: doorPivot,
    move: (at) => (doorPivot.rotation.y = at * Math.PI), // in, and round flat against the wall within
    seconds: 1.6,
    shutBox: { ...doorway },
    passAt: 0.5,
    sweep: leafSweep({ doorway, hinge: { x: door.x0, z: door.z0 - DH }, width: door.x1 - door.x0, from: Math.PI / 2, to: (3 * Math.PI) / 2 }),
    floorY: floor0,
    sightBox: { ...doorway, minY: floor0 - 0.2, maxY: floor0 + door.h },
    colliders,
    boxes: insides.boxes,
    sounds: {
      start: (dir, vol) => dir === 'open' && playOf('creak', vol),
      end: (dir, vol) => dir === 'close' && playOf('shut', vol),
    },
    riderBar: true,
  });

  const room = insides.addRoom({
    id: 'hall-hall',
    minX: inX0,
    maxX: inX1,
    minZ: inZ0,
    maxZ: inZ1,
    ceilY: ceiling - 0.25,
    dist: 3.0,
    light: { x: HB.x, y: floor0 + 2.5, z: HB.z, intensity: 14, color: 0xffd4a3 },
  });

  // ================= put together =================
  bakeDeep(shell);
  bakeDeep(inner);
  dress(inner, insideMaterial(0.5));
  group.add(shell, inner, glow, halos, gateMesh, doorPivot);
  scene.add(group);
  group.updateMatrixWorld(true);

  // Each is offered from both sides, and reaches past the sweep of its leaves within (each folds flat into the
  // court, the hall: a half turn about a hinge beside the way) with a hand to spare. A close is refused while a
  // man stands where a leaf sweeps, so one who backs off to shut it behind him must still be offered it once he
  // is clear (at 1.8 and 1.6 the prompt was gone first, on most ways back from within).
  const spots = [
    {
      id: 'hall-gate',
      get label() {
        return gateSwing.isOpen() ? 'shut the gate' : 'open the gate';
      },
      x: GX,
      y: gateFloor,
      z: C.maxZ + T / 2,
      radius: 2.6,
      raise: 2.6,
      off: false,
      refused: 'Step clear of the gate first.', // (what to say when act() answers 'in-the-way')
      act: (man) => gateSwing.toggle(man), // → true, or 'in-the-way' (it is never shut on a man)
    },
    {
      id: 'hall-door',
      get label() {
        return doorSwing.isOpen() ? 'shut the door' : 'open the door';
      },
      x: HX,
      y: floor0,
      z: (door.z0 + door.z1) / 2,
      radius: 2.4,
      raise: 2.5,
      off: false,
      refused: 'Step clear of the door first.',
      act: (man) => doorSwing.toggle(man),
    },
  ];

  const courtRect = { minX: C.minX - T, maxX: C.maxX + T, minZ: C.minZ - T, maxZ: C.maxZ + T };
  const hallRect = { minX: HL.minX, maxX: HL.maxX, minZ: HL.minZ, maxZ: HL.maxZ };
  const inRect = (r, x, z, pad) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
  const all = { minX: Math.min(courtRect.minX, hallRect.minX), maxX: Math.max(courtRect.maxX, hallRect.maxX), minZ: hallRect.minZ, maxZ: courtRect.maxZ };
  const offPlace = (x, z) => Math.hypot(Math.max(all.minX - x, 0, x - all.maxX), Math.max(all.minZ - z, 0, z - all.maxZ));
  const C0 = SITE.ceremony;

  let clock = 0;
  let near = null;
  let seen = null;
  function flicker(t) {
    const pos = glowGeo.attributes.position.array;
    const k = [];
    for (let f = 0; f < flames; f++) {
      const p = flamePhase[f];
      k.push(0.9 + 0.11 * Math.sin(t * 9.1 + p) + 0.06 * Math.sin(t * 15.7 + p * 2.3) + 0.03 * Math.sin(t * 23.3 + p * 0.7));
    }
    for (let i = 0; i < flameOf.length; i++) {
      const f = flameOf[i];
      if (f < 0) continue;
      pos[i * 3 + 1] = glowBase[i * 3 + 1] + lift[i] * (Math.min(STRETCH, k[f]) - 1);
    }
    glowGeo.attributes.position.needsUpdate = true;
    const col = haloGeo.attributes.color.array;
    HALO.forEach((h, i) => {
      const b = h.k * (0.88 + 0.09 * Math.sin(t * 7.3 + i * 2.1) + 0.05 * Math.sin(t * 13.1 + i));
      tmpC.setHex(h.color).multiplyScalar(b);
      col[i * 3] = tmpC.r;
      col[i * 3 + 1] = tmpC.g;
      col[i * 3 + 2] = tmpC.b;
    });
    haloGeo.attributes.color.needsUpdate = true;
  }
  flicker(0);

  return {
    id: 'hall',
    // what hangs low over a man walking under it (player.js `overheads`): the door's head (the gate is open to the sky)
    overhead: [{ minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, top: floor0 + door.h }],
    group,
    post,
    bench,
    targets,
    ceremony: { x: C0.x, y: terrainHeight(C0.x, C0.z), z: C0.z, facing: C0.facing, side: C0.side },
    spots,
    within: (x, z, y, pad = 0) => inRect(courtRect, x, z, pad) || inRect(hallRect, x, z, pad),
    update(dt, player) {
      clock += dt;
      gateSwing.update(dt, player);
      doorSwing.update(dt, player);
      const p = player?.pos ?? player;
      const off = p ? offPlace(p.x, p.z) : 0;
      const nowNear = off < NEAR;
      const nowSeen = off < FAR;
      if (nowNear !== near) {
        near = nowNear;
        inner.visible = glow.visible = halos.visible = near;
        for (const t of targets) t.pivot.visible = near;
      }
      if (nowSeen !== seen) {
        seen = nowSeen;
        shell.visible = gateMesh.visible = doorPivot.visible = seen;
      }
      if (near) flicker(clock);
    },
    // for the glue and the checks
    room,
    gate: gateSwing,
    door: doorSwing,
    court: { ...C, wall: T, gate: { x0: gate.x0, x1: gate.x1, floor: gateFloor } },
    hall: { ...HL, inside: { minX: inX0, maxX: inX1, minZ: inZ0, maxZ: inZ1 }, door: { ...door }, dais: { ...DAIS }, steps: { minX: steps.x0, maxX: steps.x1, minZ: stepZ0, maxZ: stepZ1, y0: floor0, y1: toe }, ceiling, wallTop, ridgeTop, plinthFoot },
    floor: floor0,
    brazier: { x: bz.x, z: bz.z, rim, flameTop: COURT_FIRE.y + COURT_FIRE.tall * STRETCH },
    wallTops,
    guard,
  };
}
