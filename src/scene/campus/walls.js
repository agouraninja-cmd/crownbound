import * as THREE from 'three';
import { mesh, hash2, fbm2, tintFaces } from '../meshUtils.js';
import { landInfo, FLANK, STAIRS, SUMMIT_STAIR, WATER_Y, waterAt } from './terrain.js';

// (2026-12-02, the jungle) The ground that belongs to no pad — the jungle floor, the trail
// through it, the mountainside — is one piece (terrain.js WILD, WILD_TRAIL, FLANK: pad.wild).
// No one walks the jungle but on the trail: wherever a walkable pad meets ground no one walks,
// whatever the drop, its edge is a barrier.
import { SAND, SAND_LIGHT, SAND_DARK, SAND_DEEP, stoneTone, BRASS } from './stone.js';

// What stands at every edge of every terrace: read off the land itself. Where
// the ground on one side of a whole-pace line is a different pad from the
// ground on the other, and the one is higher (or the other is the open
// mountainside), there is an edge — a retaining wall of dressed sandstone, or
// a face of the crag's own rock — and, on top, whatever keeps a man from
// walking off it. Its collider stops a man below and (with its rail) a man
// above; where the rail is left off he may walk to the edge and over it.
//
//   deriveEdges(visual)      the runs of edge, from the walked land (colliders) or the drawn (looks)
//   edgeColliders(runs, out, boxes)   their colliders, and the camera's boxes for the tall ones
//   buildEdges(runs, { g, rock, openings, rng })   their walls, rails and rock faces
//   buildStair(g, rock, stair, { floors, colliders, boxes, rng })  a flight of steps (terrain.js STAIRS)
//   buildFootbridge / buildPlatform / parapetRun / viewFinder — the rest of the stonework

const SCAN = { x0: -62, x1: 62, z0: -60, z1: 66 };

// Where the rail is left off an edge (he may walk out over it) — the lip of the
// falls, where a man may jump from their top into the pond, and where the hall's
// terrace runs on out onto the platform over the drop. { x | z: the line, a0, a1: the span along it }
export const OPEN = [
  { z: SUMMIT_STAIR.z1, a0: SUMMIT_STAIR.x0, a1: SUMMIT_STAIR.x1 }, // the Crown Trail, above the library
  { z: -44, a0: -22, a1: -17 }, // the lip of the falls
  { x: 48, a0: -20, a1: 18 }, // the hall's terrace, onto the east platform
  { x: -60, a0: 7, a1: 11 }, // the Scriptorium's west terrace, onto the west bridge (commons.js BRIDGE_AT)
  { z: 60, a0: 34, a1: 46 }, // the south-east terrace to House Row and South Lodge
];
const isOpen = (axis, at, a) => OPEN.some((o) => (axis === 'z' ? o.x === at : o.z === at) && a >= o.a0 - 1e-6 && a <= o.a1 + 1e-6);

const inStair = (x, z) => STAIRS.some((s) => x > s.x0 && x < s.x1 && z > s.z0 && z < s.z1);
const sample = (x, z, visual) => {
  const i = landInfo(x, z, visual);
  return { y: i.y, pad: i.pad };
};

// Every unit of edge on every whole-pace line, merged into runs along each line.
// A run: { axis: 'z' (the line is x = at, running along z) | 'x' (z = at, along x),
//   at, a0, a1, side (+1: the low ground is on the + side), segs: [{ lo, hi }], hiPad, loPad, open }
export function deriveEdges(visual) {
  const runs = [];
  const scan = (axis) => {
    const [l0, l1, s0, s1] = axis === 'z' ? [SCAN.x0, SCAN.x1, SCAN.z0, SCAN.z1] : [SCAN.z0, SCAN.z1, SCAN.x0, SCAN.x1];
    for (let at = l0 + 1; at < l1; at++) {
      let run = null;
      for (let a = s0; a < s1; a++) {
        const [ax, az, bx, bz] = axis === 'z' ? [at - 0.5, a + 0.5, at + 0.5, a + 0.5] : [a + 0.5, at - 0.5, a + 0.5, at + 0.5];
        const A = sample(ax, az, visual);
        const B = sample(bx, bz, visual);
        let seg = null;
        if (A.pad.tag !== B.pad.tag && !inStair(ax, az) && !inStair(bx, bz) && !(A.pad.carve && B.pad.carve) && !A.pad.stair && !B.pad.stair) {
          const walkA = A.pad.walk;
          const walkB = B.pad.walk;
          const d = Math.abs(A.y - B.y);
          // walkable against ground no one walks: always an edge, however small the drop
          let edge = walkA || walkB ? d > 0.5 || walkA !== walkB : visual && d > 0.5;
          if (Math.max(A.y, B.y) < WATER_Y + 0.15 && (waterAt(ax, az) !== null || waterAt(bx, bz) !== null)) edge = false; // a ledge under the water
          if (edge) {
            const hiA = A.y > B.y;
            seg = { lo: Math.min(A.y, B.y), hi: Math.max(A.y, B.y), hiPad: hiA ? A.pad : B.pad, loPad: hiA ? B.pad : A.pad, side: hiA ? 1 : -1, open: isOpen(axis, at, a + 0.5) };
          }
        }
        const fits = run && seg && run.side === seg.side && run.hiPad === seg.hiPad && run.loPad.tag === seg.loPad.tag && run.open === seg.open && run.a1 === a &&
          (seg.hiPad.face === 'rock' || seg.hiPad.wild || seg.loPad.wild || (Math.abs(run.segs[0].hi - seg.hi) < 0.3 && Math.abs(run.segs[0].lo - seg.lo) < 0.6));
        if (fits) {
          run.a1 = a + 1;
          run.segs.push(seg);
        } else {
          if (run) runs.push(run);
          run = seg ? { axis, at, a0: a, a1: a + 1, side: seg.side, hiPad: seg.hiPad, loPad: seg.loPad, open: seg.open, segs: [seg] } : null;
        }
      }
      if (run) runs.push(run);
    }
  };
  scan('z');
  scan('x');
  return runs;
}

const railOf = (run) => (run.open || !run.hiPad.walk ? null : run.hiPad.rail);
const lowOf = (run) => Math.min(...run.segs.map((s) => s.lo));
const highOf = (run) => Math.max(...run.segs.map((s) => s.hi));

// a thin box along the run's line, `into` paces into the high side and `out` into the low
function slab(run, into, out, y0, y1) {
  const s = run.side;
  const [n0, n1] = s > 0 ? [run.at - into, run.at + out] : [run.at - out, run.at + into];
  return run.axis === 'z'
    ? { minX: n0, maxX: n1, minZ: run.a0, maxZ: run.a1, y0, y1 }
    : { minX: run.a0, maxX: run.a1, minZ: n0, maxZ: n1, y0, y1 };
}

// how high an edge's collider stands: it stops a man below it, and one on top unless the
// edge is left open for him to walk (or jump) off it
function colliderTop(r) {
  const hi = highOf(r);
  const lo = lowOf(r);
  const rail = railOf(r);
  if (r.open) return hi - 1.2; // he walks off the top; whoever is below (in the water) is stopped by it
  // a cave cut under a pad (the grotto and the tunnel under the top of the falls): only as high as its roof
  if (r.loPad.carve && r.hiPad.walk && inside(r.loPad, r.hiPad)) return r.loPad.ceil + 0.5;
  if (r.hiPad.walk && !r.loPad.walk) return hi + 1.1; // never down off a pad into the jungle
  if (!r.hiPad.walk && r.loPad.walk) return Math.max(hi, lo + 1.1); // nor up out of one, however low the bank
  return hi + (rail ? 1.1 : 0);
}
const inside = (a, b) => a.x0 >= b.x0 && a.x1 <= b.x1 && a.z0 >= b.z0 && a.z1 <= b.z1;

export function edgeColliders(runs, colliders, boxes) {
  for (const r of runs) {
    const rail = railOf(r);
    const hi = highOf(r);
    const lo = lowOf(r);
    const c = slab(r, 0.05, 0.12, lo - 1, colliderTop(r));
    colliders.push(c);
    if (hi - lo > 1.6 && !r.hiPad.wild) boxes.push({ minX: c.minX, maxX: c.maxX, minY: lo - 1, maxY: hi + (rail ? 1.0 : 0), minZ: c.minZ, maxZ: c.maxZ });
  }
}

// ---------- the look of an edge ----------

// a point on the run's line at `a` along it, `off` toward the low side, at height y
function onRun(run, a, off, y) {
  const n = run.at + run.side * off;
  return run.axis === 'z' ? [n, y, a] : [a, y, n];
}

// a box along the run from a0 to a1, from `into` the high side to `out` into the low, y0..y1
function boxAlong(g, run, a0, a1, into, out, y0, y1, color) {
  if (a1 - a0 < 1e-3 || y1 - y0 < 1e-3) return;
  const len = a1 - a0;
  const th = into + out;
  const mid = run.at + run.side * ((out - into) / 2);
  const am = (a0 + a1) / 2;
  g.add(run.axis === 'z'
    ? mesh(new THREE.BoxGeometry(th, y1 - y0, len), color, { x: mid, y: (y0 + y1) / 2, z: am })
    : mesh(new THREE.BoxGeometry(len, y1 - y0, th), color, { x: am, y: (y0 + y1) / 2, z: mid }));
}

// Battlements along a run's top: a low wall, merlons, a coping
function battlementsAlong(g, run, a0, a1, top, rng) {
  boxAlong(g, run, a0, a1, 0.42, 0.12, top, top + 0.62, stoneTone(rng, SAND, 0.03));
  boxAlong(g, run, a0 - 0.02, a1 + 0.02, 0.48, 0.16, top + 0.62, top + 0.74, SAND_LIGHT);
  const len = a1 - a0;
  const n = Math.max(1, Math.round(len / 1.8));
  for (let i = 0; i < n; i++) {
    const c = a0 + (len * (i + 0.5)) / n;
    boxAlong(g, run, c - 0.4, c + 0.4, 0.4, 0.1, top + 0.74, top + 1.22, stoneTone(rng, SAND, 0.04));
  }
}

// A balustrade: a plinth, square balusters, a rail
function balustradeAlong(g, run, a0, a1, top, rng) {
  boxAlong(g, run, a0, a1, 0.3, 0.08, top, top + 0.16, SAND_DARK);
  boxAlong(g, run, a0 - 0.02, a1 + 0.02, 0.32, 0.1, top + 0.9, top + 1.04, SAND_LIGHT);
  const len = a1 - a0;
  const n = Math.max(2, Math.round(len / 0.56));
  for (let i = 0; i <= n; i++) {
    const c = a0 + (len * i) / n;
    const p = onRun(run, c, -0.11, top + 0.53);
    g.add(mesh(new THREE.BoxGeometry(0.13, 0.74, 0.13), stoneTone(rng, SAND_LIGHT, 0.03), { x: p[0], y: p[1], z: p[2], ry: Math.PI / 4 }));
  }
  // a pier at each end and every few paces
  const piers = Math.max(1, Math.round(len / 4.5));
  for (let i = 0; i <= piers; i++) {
    const c = a0 + (len * i) / piers;
    boxAlong(g, run, c - 0.2, c + 0.2, 0.34, 0.12, top, top + 1.12, SAND_LIGHT);
  }
}

// rough stones laid along a rock edge, and an iron rail on posts
function kerbAlong(g, run, a0, a1, top, rng) {
  for (let a = a0; a < a1 - 0.2; a += 0.7 + rng() * 0.3) {
    const p = onRun(run, a + 0.35, -0.2, top + 0.16);
    g.add(mesh(new THREE.DodecahedronGeometry(0.28 + rng() * 0.12, 0), stoneTone(rng, 0xa08c70, 0.1), { x: p[0], y: p[1], z: p[2], rx: rng() * 3, ry: rng() * 3 }));
  }
  const len = a1 - a0;
  const n = Math.max(1, Math.round(len / 1.6));
  for (let i = 0; i <= n; i++) {
    const p = onRun(run, a0 + (len * i) / n, -0.2, top + 0.55);
    g.add(mesh(new THREE.BoxGeometry(0.07, 1.1, 0.07), 0x3c3934, { x: p[0], y: p[1], z: p[2] }));
  }
  boxAlong(g, run, a0, a1, 0.24, -0.16, top + 1.02, top + 1.08, 0x3c3934);
  boxAlong(g, run, a0, a1, 0.24, -0.16, top + 0.6, top + 0.64, 0x3c3934);
}

// A path's edge through the jungle: a low line of rounded, mossy stones, half sunk
// (the jungle module plants the growth that stands up through it)
function growthAlong(g, run, a0, a1, top, rng) {
  for (let a = a0 + 0.2; a < a1 - 0.1; a += 0.55 + rng() * 0.35) {
    const p = onRun(run, a, -0.2, top + 0.05);
    const s = 0.18 + rng() * 0.14;
    g.add(mesh(new THREE.DodecahedronGeometry(s, 0), stoneTone(rng, rng() < 0.55 ? 0x6f7f4a : 0x9a8a6e, 0.1), { x: p[0], y: p[1], z: p[2], rx: rng() * 3, ry: rng() * 3, shadow: false }));
  }
}

export function railAlong(g, run, a0, a1, top, kind, rng) {
  if (kind === 'parapet') battlementsAlong(g, run, a0, a1, top, rng);
  else if (kind === 'balustrade') balustradeAlong(g, run, a0, a1, top, rng);
  else if (kind === 'kerb') kerbAlong(g, run, a0, a1, top, rng);
  else if (kind === 'growth') growthAlong(g, run, a0, a1, top, rng);
}

// A retaining wall of dressed sandstone: courses shaded stone by stone, a plinth,
// a coping, buttresses on the tall ones
function masonry(g, run, rng, footAt = null) {
  const top = run.segs[0].hi;
  const foot = footAt ?? lowOf(run) - 0.8;
  const h = top - foot;
  const len = run.a1 - run.a0;
  // the face in courses of large blocks, each a shade off its neighbours
  const CH = 0.9;
  const rows = Math.max(1, Math.round(h / CH));
  for (let r = 0; r < rows; r++) {
    const y0 = foot + (h * r) / rows;
    const y1 = foot + (h * (r + 1)) / rows;
    let a = run.a0 - (r % 2 ? 0 : 0.6);
    while (a < run.a1) {
      const w = 1.4 + rng() * 1.2;
      const b0 = Math.max(run.a0, a);
      const b1 = Math.min(run.a1, a + w);
      boxAlong(g, run, b0, b1, 0.7, 0.12 + (rng() - 0.5) * 0.02, y0, y1 - 0.02, stoneTone(rng, SAND, 0.05));
      a += w;
    }
  }
  boxAlong(g, run, run.a0, run.a1, 0.2, 0.24, foot, Math.min(top, lowOf(run) + 0.5), SAND_DARK); // the plinth
  boxAlong(g, run, run.a0 - 0.04, run.a1 + 0.04, 0.12, 0.2, top - 0.2, top, SAND_LIGHT); // the coping's lip
  if (h > 4.5 && len > 5) {
    const n = Math.floor(len / 6.5);
    for (let i = 1; i <= n; i++) {
      const c = run.a0 + (len * i) / (n + 1);
      boxAlong(g, run, c - 0.45, c + 0.45, 0.1, 0.55, foot, top - 0.6, stoneTone(rng, SAND_DARK, 0.03));
      // the buttress's sloped head
      const p = onRun(run, c, 0.38, top - 0.45);
      g.add(mesh(new THREE.BoxGeometry(run.axis === 'z' ? 0.5 : 0.9, 0.35, run.axis === 'z' ? 0.9 : 0.5), SAND_LIGHT, { x: p[0], y: p[1], z: p[2] }));
    }
  }
}

// A face of the crag's own rock: a curtain of facets from the foot of the edge to its top,
// pushed out a little and broken by strata; `openings` (a, y) → true where it is left open
// palette: 'sand' (the crag's warm strata) · 'earth' (a jungle bank: loam and roots, moss on top)
export function rockFace(batch, run, visual, openings, heights = null, palette = 'sand') {
  const pts = [];
  const STEP = 1;
  const n = Math.max(1, Math.round((run.a1 - run.a0) / STEP));
  // the heights at each column: read just inside each side, where the ground mesh ends
  // (or given: heights(a) → [lo, hi], for a cave's walls)
  const col = [];
  for (let i = 0; i <= n; i++) {
    const a = run.a0 + ((run.a1 - run.a0) * i) / n;
    if (heights) {
      const [lo, hi] = heights(a);
      col.push({ a, hi, lo });
      continue;
    }
    const ai = Math.min(run.a1 - 0.02, Math.max(run.a0 + 0.02, a));
    const hi = sample(...(run.axis === 'z' ? [run.at - run.side * 0.02, ai] : [ai, run.at - run.side * 0.02]), visual).y;
    const lo = sample(...(run.axis === 'z' ? [run.at + run.side * 0.02, ai] : [ai, run.at + run.side * 0.02]), visual).y;
    col.push({ a, hi, lo: Math.min(lo, hi) - 0.4 });
  }
  const span = Math.max(...col.map((c) => c.hi - c.lo));
  const rows = Math.max(2, Math.ceil(span / 1.15));
  const vert = (i, r) => {
    const c = col[i];
    const k = r / rows;
    const y = c.lo + (c.hi - c.lo) * k;
    const edge = r === 0 || r === rows || i === 0 || i === n;
    const seed = Math.round(c.a * 7) * 131 + r * 17 + Math.round(run.at * 13);
    // the top row on the line itself, where the ground above ends, and the two end columns,
    // where the next face takes over: no crack of sky between them
    const jut = r === rows || i === 0 || i === n ? 0 : 0.1 + hash2(seed, 3) * 0.42 + (fbm2(c.a * 0.3, y * 0.4 + run.at) - 0.5) * 0.3;
    const ja = edge ? 0 : (hash2(seed, 5) - 0.5) * 0.45;
    const jy = edge ? 0 : (hash2(seed, 7) - 0.5) * 0.4;
    return onRun(run, c.a + ja, r === rows || i === 0 || i === n ? 0 : Math.max(0.02, jut), y + jy);
  };
  for (let i = 0; i < n; i++) {
    for (let r = 0; r < rows; r++) {
      const am = (col[i].a + col[i + 1].a) / 2;
      const ym = (col[i].lo + col[i + 1].lo) / 2 + (((col[i].hi + col[i + 1].hi) / 2 - (col[i].lo + col[i + 1].lo) / 2) * (r + 0.5)) / rows;
      if (openings && openings(run, am, ym)) continue;
      const p00 = vert(i, r);
      const p10 = vert(i + 1, r);
      const p01 = vert(i, r + 1);
      const p11 = vert(i + 1, r + 1);
      // wound to face the low side
      if ((run.side > 0) === (run.axis === 'z')) pts.push(...p00, ...p01, ...p10, ...p10, ...p01, ...p11);
      else pts.push(...p00, ...p10, ...p01, ...p10, ...p11, ...p01);
    }
  }
  if (!pts.length) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const top = Math.max(...col.map((k) => k.hi));
  tintFaces(geo, (x, y, z, ny, c) => {
    const n = fbm2(x * 0.4 + z * 0.3, y * 0.5);
    if (palette === 'earth') {
      // dark loam and red-brown earth, roots in it, moss growing over its top and wherever it leans back
      const m = fbm2(x * 1.1 + z * 0.9, y * 1.3);
      c.setHex(y > top - 0.45 || ny > 0.35 || m > 0.66 ? (m > 0.5 ? 0x4f6d2f : 0x5d7c35) : m < 0.3 ? 0x4a3a2a : n > 0.5 ? 0x6b5035 : 0x5a4430);
      c.multiplyScalar(0.84 + n * 0.3);
      return;
    }
    // warm sandstone rock in strata: tan, honey and grey bands, darker in the cracks; moss on the ledges
    const band = Math.floor((y + 40) / 1.3);
    const base = [0xc8ae86, 0xd4bb92, 0xb69c76, 0xccb089, 0xb09a7c][((band % 5) + 5) % 5];
    c.setHex(ny > 0.45 && fbm2(x * 0.8, z * 0.8 + y) > 0.45 ? 0x6f8a45 : base);
    c.multiplyScalar(0.82 + n * 0.32 + ny * 0.1);
  });
  batch.add(geo);
}

// build the look of every run: masonry and rails into g (baked by the caller), rock and
// banks into the batch. Returns the lines along which the jungle should grow thick:
// { ax, az, bx, bz, y, out: [nx, nz] (toward the jungle) }
export function buildEdges(runs, { g, rock, openings, rng, visual = true }) {
  const hedges = [];
  for (const r of runs) {
    const hi = highOf(r);
    const lo = lowOf(r);
    if (r.hiPad.wild) rockFace(rock, r, visual, openings, null, hi - lo > 3.2 || r.hiPad === FLANK ? 'sand' : 'earth'); // the jungle above a path: a bank
    else if (r.hiPad.face === 'rock') rockFace(rock, r, visual, openings);
    else if (r.hiPad.face === 'bank') rockFace(rock, r, visual, openings, null, 'earth');
    else if (hi - lo > 3.4) {
      // a tall wall: dressed stone founded on the mountain's own rock, which shows below it
      const base = hi - 2.6;
      const lowAt = (a) => {
        const ai = Math.min(r.a1 - 0.02, Math.max(r.a0 + 0.02, a));
        return sample(...(r.axis === 'z' ? [r.at + r.side * 0.02, ai] : [ai, r.at + r.side * 0.02]), visual).y;
      };
      rockFace(rock, r, visual, openings, (a) => [Math.min(lowAt(a), base) - 0.4, base + 0.15], 'sand');
      masonry(g, r, rng, base - 0.2);
    } else masonry(g, r, rng);
    const rail = railOf(r);
    if (rail) railAlong(g, r, r.a0, r.a1, hi, rail, rng);
    // where a walkable pad meets the jungle, the jungle grows thick along the line
    const wildSide = r.loPad.wild && !r.loPad.walk ? 1 : r.hiPad.wild && !r.hiPad.walk ? -1 : 0;
    if (wildSide && (r.hiPad.walk || r.loPad.walk)) {
      const [ax, , az] = onRun(r, r.a0, 0, 0);
      const [bx, , bz] = onRun(r, r.a1, 0, 0);
      const s = r.side * wildSide; // toward the jungle
      hedges.push({ ax, az, bx, bz, hi, lo, wildHigh: wildSide < 0, rail, out: r.axis === 'z' ? [s, 0] : [0, s] });
    }
  }
  return { hedges };
}

// ---------- stairs ----------

// Steps from one level to another along x or z (terrain.js STAIRS): the ramp
// underfoot (floors.js), the treads, a wall each side down to whatever ground
// is beside it and a rail on top, and the colliders that keep a man on it and
// off its sides. A viaduct stair crosses a gorge on arches.
export function buildStair(g, rock, st, { floors, colliders, boxes, rng }) {
  const { axis } = st;
  floors.ramp({ minX: st.x0, maxX: st.x1, minZ: st.z0, maxZ: st.z1, axis, y0: st.ya, y1: st.yb, steps: st.steps }); // (its treads: drawn below)
  const [a0, a1] = axis === 'x' ? [st.x0, st.x1] : [st.z0, st.z1];
  const [w0, w1] = axis === 'x' ? [st.z0, st.z1] : [st.x0, st.x1];
  const run = a1 - a0;
  const n = st.steps;
  const rise = (st.high - st.low) / n;
  const up = st.yb > st.ya ? 1 : -1; // which way along the axis it climbs
  const at = (a) => st.ya + ((st.yb - st.ya) * (a - a0)) / run; // the ramp's height
  const place = (along, across) => (axis === 'x' ? [along, across] : [across, along]);
  const boxAt = (b0, b1, c0, c1, y0, y1, color) => {
    if (y1 - y0 < 1e-3) return;
    const [x, z] = place((b0 + b1) / 2, (c0 + c1) / 2);
    const [sx, sz] = axis === 'x' ? [b1 - b0, c1 - c0] : [c1 - c0, b1 - b0];
    g.add(mesh(new THREE.BoxGeometry(sx, y1 - y0, sz), color, { x, y: (y0 + y1) / 2, z }));
  };
  const tread = st.rock ? 0xa8937a : SAND_LIGHT;
  const floorY = st.viaduct ? null : st.low; // what the steps stand on
  for (let i = 0; i < n; i++) {
    // step i counted from the low end of the climb
    const s0 = up > 0 ? a0 + (run * i) / n : a1 - (run * (i + 1)) / n;
    const s1 = s0 + run / n;
    const top = st.low + rise * (i + 1);
    const bottom = st.viaduct ? top - 0.9 - rise : floorY - 0.3;
    boxAt(s0, s1, w0 + 0.01, w1 - 0.01, bottom, top, stoneTone(rng, tread, st.rock ? 0.08 : 0.03));
    if (st.grand) boxAt(s0, s1, w0 + 0.01, w1 - 0.01, top - 0.03, top + 0.01, stoneTone(rng, 0xf0e4c8, 0.02)); // a pale nosing
  }
  // the sides: each down to the ground beside it, with its rail; and their colliders
  const sideLow = (w) => {
    let lo = Infinity;
    let hi = -Infinity;
    for (let a = a0 + 0.25; a < a1; a += 0.5) {
      const [x, z] = place(a, w);
      const y = landInfo(x, z, false).y;
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
    }
    return { lo, hi };
  };
  const SEG = Math.max(2, Math.round(run / 1.2));
  for (const [w, out] of [[w0, -1], [w1, 1]]) {
    const beside = sideLow(w + out * 0.5);
    const c0 = out < 0 ? w - 0.45 : w;
    const c1 = out < 0 ? w : w + 0.45;
    for (let k = 0; k < SEG; k++) {
      const b0 = a0 + (run * k) / SEG;
      const b1 = a0 + (run * (k + 1)) / SEG;
      const hi = Math.max(at(b0), at(b1));
      const [gx, gz] = place((b0 + b1) / 2, w + out * 0.6);
      const ground = landInfo(gx, gz, false).y;
      const foot = st.viaduct ? Math.min(ground, hi - 1.2) - 0.5 : Math.min(ground, st.low) - 0.5;
      const top = Math.max(hi, ground);
      if (st.viaduct) {
        // a pier every other piece, an arch's spandrel between
        if (k % 2 === 0) boxAt(b0, b1, c0 - 0.1, c1 + 0.1, foot, hi - 0.4, stoneTone(rng, SAND_DARK, 0.04));
        else boxAt(b0, b1, c0, c1, hi - 1.6, hi - 0.4, stoneTone(rng, SAND, 0.04));
      } else if (!st.rock) {
        boxAt(b0, b1, c0, c1, foot, top, stoneTone(rng, SAND, 0.04));
      }
    }
    // a stair cut in the rock: its sides are the rock itself — below the steps a face
    // looking out (where the ground beside falls away), above them one looking in at the
    // steps (where the rock rises over them)
    if (st.rock) {
      const ground = (a) => landInfo(...place(a, w + out * 0.6), false).y;
      const line = { axis: axis === 'x' ? 'x' : 'z', at: w, a0, a1 };
      rockFace(rock, { ...line, side: out }, false, null, (a) => [Math.min(ground(a), at(a) - 0.6) - 0.5, at(a) - 0.02], 'sand');
      rockFace(rock, { ...line, side: -out }, false, null, (a) => [at(a) - 0.3, Math.max(at(a) + 0.4, ground(a))], 'sand');
    }
    // The rail along the top, following the slope, and the collider under it —
    // except where the steps come level with a terrace they lead onto, beside
    // the stair's own end: there a man steps off it sideways onto that terrace
    const RN = Math.max(3, Math.round(run / 0.5));
    let span = null;
    const spans = [];
    for (let k = 0; k < RN; k++) {
      const b0 = a0 + (run * k) / RN;
      const b1 = a0 + (run * (k + 1)) / RN;
      const ramp = (at(b0) + at(b1)) / 2;
      const ground = landInfo(...place((b0 + b1) / 2, w + out * 0.6), false).y;
      const level = Math.abs(ramp - ground) < 0.45 && (Math.abs(ground - st.low) < 0.05 || Math.abs(ground - st.high) < 0.05);
      if (level) {
        span = null;
        continue;
      }
      if (!span) spans.push((span = { b0, b1, lo: Math.min(ground, ramp), hi: Math.max(ground, ramp) }));
      span.b1 = b1;
      span.lo = Math.min(span.lo, ground, ramp);
      span.hi = Math.max(span.hi, ground, ramp);
      const y = Math.max(ramp, ground);
      if (st.rock) {
        // a post every few paces, the rail itself laid along the slope between them
        if (k % 3 === 0) boxAt(b0, b0 + 0.07, c0 + 0.18, c0 + 0.25, y, y + 1.05, 0x3c3934);
        const ya = Math.max(at(b0), ground) + 1.02;
        const yb = Math.max(at(b1), ground) + 1.02;
        const [mx, mz] = place((b0 + b1) / 2, c0 + 0.215);
        const len = Math.hypot(b1 - b0, yb - ya) + 0.02;
        const tilt = Math.atan2(yb - ya, b1 - b0);
        g.add(axis === 'x'
          ? mesh(new THREE.BoxGeometry(len, 0.07, 0.07), 0x3c3934, { x: mx, y: (ya + yb) / 2, z: mz, rz: tilt })
          : mesh(new THREE.BoxGeometry(0.07, 0.07, len), 0x3c3934, { x: mx, y: (ya + yb) / 2, z: mz, rx: -tilt }));
      } else {
        boxAt(b0, b1, c0 + 0.05, c1 - 0.05, y, y + 0.55, stoneTone(rng, SAND, 0.03));
        boxAt(b0 - 0.01, b1 + 0.01, c0, c1, y + 0.55, y + 0.68, SAND_LIGHT);
      }
    }
    for (const s of spans) {
      const [x0, x1, z0, z1] = axis === 'x' ? [s.b0, s.b1, Math.min(c0, c1) - (out < 0 ? 0.05 : 0), Math.max(c0, c1) + (out > 0 ? 0.05 : 0)] : [Math.min(c0, c1), Math.max(c0, c1), s.b0, s.b1];
      const y0 = Math.min(beside.lo, st.low, s.lo) - 1;
      const y1 = Math.max(s.hi, st.viaduct ? st.high : s.hi) + 1.1;
      colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0, y1 });
      if (y1 - y0 > 2.6) boxes.push({ minX: x0, maxX: x1, minY: y0, maxY: y1 - 0.1, minZ: z0, maxZ: z1 });
    }
  }
  // a viaduct's arches under its deck: the deck's underside, stepped
  if (st.viaduct) {
    for (let k = 0; k < SEG; k++) {
      const b0 = a0 + (run * k) / SEG;
      const b1 = a0 + (run * (k + 1)) / SEG;
      const hi = Math.min(at(b0), at(b1));
      if (k % 2 === 0) {
        const [gx, gz] = place((b0 + b1) / 2, (w0 + w1) / 2);
        const ground = landInfo(gx, gz, false).y;
        boxAt(b0, b1, w0, w1, Math.min(ground, hi - 1.5) - 0.5, hi - 1.4, stoneTone(rng, SAND_DARK, 0.04));
      }
    }
  }
}

// A small arched footbridge over the stream: up from one bank, over, down to the other.
//   x0..x1 its width, z0..z1 bank to bank, crown: where over the water it is highest
export function buildFootbridge(g, { x0, x1, z0, z1, crown, top = 0.85, floors, colliders, rng }) {
  floors.ramp({ minX: x0, maxX: x1, minZ: z0, maxZ: crown, axis: 'z', y0: 0.02, y1: top });
  floors.ramp({ minX: x0, maxX: x1, minZ: crown, maxZ: z1, axis: 'z', y0: top, y1: 0.02 });
  const yAt = (z) => (z < crown ? 0.02 + ((top - 0.02) * (z - z0)) / (crown - z0) : top + ((0.02 - top) * (z - crown)) / (z1 - crown));
  const N = 10;
  for (let i = 0; i < N; i++) {
    const za = z0 + ((z1 - z0) * i) / N;
    const zb = z0 + ((z1 - z0) * (i + 1)) / N;
    const y = (yAt(za) + yAt(zb)) / 2;
    const under = 0.35 + 0.5 * (1 - Math.abs((za + zb) / 2 - crown) / Math.max(crown - z0, z1 - crown)) ** 0.5;
    g.add(mesh(new THREE.BoxGeometry(x1 - x0, Math.max(0.3, y - (y - under)) , zb - za + 0.02), stoneTone(rng, SAND, 0.04), { x: (x0 + x1) / 2, y: y - Math.max(0.3, under) / 2, z: (za + zb) / 2 }));
    g.add(mesh(new THREE.BoxGeometry(x1 - x0 - 0.3, 0.05, zb - za + 0.02), stoneTone(rng, SAND_LIGHT, 0.03), { x: (x0 + x1) / 2, y: y + 0.01, z: (za + zb) / 2 }));
    for (const px of [x0 + 0.1, x1 - 0.1]) {
      g.add(mesh(new THREE.BoxGeometry(0.2, 0.55, zb - za + 0.02), stoneTone(rng, SAND, 0.03), { x: px, y: y + 0.3, z: (za + zb) / 2 }));
      g.add(mesh(new THREE.BoxGeometry(0.28, 0.08, zb - za + 0.04), SAND_LIGHT, { x: px, y: y + 0.6, z: (za + zb) / 2 }));
    }
  }
  for (const px of [x0 + 0.1, x1 - 0.1]) colliders.push({ minX: px - 0.14, maxX: px + 0.14, minZ: z0 + 0.5, maxZ: z1 - 0.5, y0: 0.55, y1: 1.6 });
}

// The east platform: a terrace floor carried out over the drop on arched piers
export function buildPlatform(g, { x0, x1, z0, z1, y = 0, floors, colliders, boxes, rng, rails }) {
  floors.slab({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y });
  // the deck: paving on a thick slab
  g.add(mesh(new THREE.BoxGeometry(x1 - x0, 0.9, z1 - z0), stoneTone(rng, SAND, 0.02), { x: (x0 + x1) / 2, y: y - 0.45, z: (z0 + z1) / 2 }));
  for (let x = x0; x < x1 - 0.1; x += 1.6) {
    for (let z = z0; z < z1 - 0.1; z += 1.6) {
      const w = Math.min(1.6, x1 - x);
      const d = Math.min(1.6, z1 - z);
      g.add(mesh(new THREE.BoxGeometry(w - 0.03, 0.06, d - 0.03), stoneTone(rng, (Math.round(x / 1.6) + Math.round(z / 1.6)) % 2 ? 0xe5d5b3 : 0xcdb68e, 0.03), { x: x + w / 2, y: y + 0.02, z: z + d / 2, shadow: false }));
    }
  }
  // the piers: a row under its outer edge and one under its middle, arches between
  const PX = [x0 + 1.4, (x0 + x1) / 2 + 1, x1 - 0.8];
  const nz = Math.round((z1 - z0) / 5);
  for (const px of PX) {
    for (let i = 0; i <= nz; i++) {
      const pz = z0 + 0.8 + ((z1 - z0 - 1.6) * i) / nz;
      const ground = landInfo(px, pz, true).y;
      const h = y - 0.9 - ground + 1;
      if (h < 0.5) continue;
      g.add(mesh(new THREE.BoxGeometry(1.5, h, 1.5), stoneTone(rng, SAND_DARK, 0.04), { x: px, y: ground - 1 + h / 2, z: pz }));
      g.add(mesh(new THREE.BoxGeometry(1.8, 0.35, 1.8), SAND_LIGHT, { x: px, y: y - 1.05, z: pz }));
      if (i < nz) {
        // the arch's spandrel to the next pier: deep at the springings, shallow at the crown
        const pz2 = z0 + 0.8 + ((z1 - z0 - 1.6) * (i + 1)) / nz;
        const K = 6;
        for (let k = 0; k < K; k++) {
          const za = pz + ((pz2 - pz) * k) / K;
          const zb = pz + ((pz2 - pz) * (k + 1)) / K;
          const t = Math.abs((k + 0.5) / K - 0.5) * 2;
          const dep = 0.4 + 2.3 * t * t;
          g.add(mesh(new THREE.BoxGeometry(1.3, dep, zb - za + 0.02), stoneTone(rng, SAND, 0.03), { x: px, y: y - 0.9 - dep / 2, z: (za + zb) / 2 }));
        }
      }
    }
  }
  // its rails, where it overhangs the drop
  for (const r of rails) {
    const run = { axis: r.axis, at: r.at, a0: r.a0, a1: r.a1, side: r.side, segs: [{ hi: y, lo: y - 1 }] };
    railAlong(g, run, r.a0, r.a1, y, 'parapet', rng);
    const c = slab(run, 0.05, 0.12, y - 1, y + 1.1);
    colliders.push(c);
    boxes.push({ minX: c.minX, maxX: c.maxX, minY: y - 1.2, maxY: y + 1.0, minZ: c.minZ, maxZ: c.maxZ });
  }
}

// a brass view-finder on a stone pedestal, turned to look toward (tx, tz)
export function viewFinder(g, { x, y, z, tx, tz, rng }) {
  const yaw = Math.atan2(tx - x, tz - z);
  g.add(mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.95, 8), stoneTone(rng, SAND_LIGHT, 0.03), { x, y: y + 0.47, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 8), SAND_DEEP, { x, y: y + 0.97, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 6), BRASS, { x, y: y + 1.15, z }));
  const tube = new THREE.Group();
  tube.position.set(x, y + 1.32, z);
  tube.rotation.set(0, yaw, 0);
  tube.add(mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.85, 8), BRASS, { z: 0.12, rx: Math.PI / 2 - 0.12 }));
  tube.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 8), 0x8c6a2a, { z: 0.56, y: 0.05, rx: Math.PI / 2 - 0.12 }));
  g.add(tube);
}

// a run of parapet anywhere (for edges the land does not make: the platform, the grotto's ledge)
export function parapetRun(g, colliders, { axis, at, a0, a1, side, y, kind = 'parapet', rng, collide = true }) {
  const run = { axis, at, a0, a1, side, segs: [{ hi: y, lo: y - 1 }] };
  railAlong(g, run, a0, a1, y, kind, rng);
  if (collide) colliders.push(slab(run, 0.05, 0.12, y - 1, y + 1.1));
}

