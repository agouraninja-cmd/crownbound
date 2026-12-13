import * as THREE from 'three';
import { makeRng, hash2, fbm2, tone, mesh } from '../meshUtils.js';

// The land of a peak: a mountain top cut into level PADS at their own heights,
// joined by STAIRS. Every campus of Highstrand University but the first is
// built on one (kit.js puts the halls, the people and the skyways on it).
//
//   const land = createLand({ palette, seed })
//   land.pad(id, [x0, x1, z0, z1], y, { ground, rail, face, open, color, depth, steps, leap })
//   land.stair(id, [x0, x1, z0, z1], axis, yLow, yHigh, { steps, rail, color })
//   land.deck(id, [x0, x1, z0, z1], y)        a walkable slab somebody else draws (a dock's stage, a bridge)
//   land.cover([x0, x1, z0, z1])              a building's footprint: no rail is drawn through it
//   land.neighbour('west' | 'east', { palette, y, z })   the next peak along the ring, seen in the haze
//   land.heightAt(x, z)                       the bare ground: what floors.js is built over
//   land.waterAt(x, z)                        a pool's surface there, or null
//   land.build({ g, colliders, boxes })       everything drawn, every edge made safe (once, when all is declared)
//
// x runs east, z south, y up, and everything is square to x and z.
//
// THE ONE RULE OF AN EDGE. Wherever walkable ground ends — against lower
// ground, against higher ground, against the bare mountain — there is a
// collider with a height of its own (floors.js `reaches`): from below the lower
// side to a rail's height above the upper. So a man above cannot leave and a
// man below cannot come up, whatever is or is not DRAWN there. The edges are
// not listed by hand: build() cuts the plan into cells along every piece's
// sides and reads each boundary between two cells off the plan —
//   the same height (or within a step, STEP_OK)   open; a kerb is drawn if there is a rise
//   a stair's end at the height of what it meets   open: that is its mouth
//   a stair's side                                 always shut (a stair is entered by its ends)
//   a deck leaving at the upper side's height      open above; walled below
//   a pool against paving at its own height        open (he steps in, or dives); shut to a swimmer below
//   anything else                                  shut: a retaining wall below, a rail on top
// The heightfield has no step limit of its own (player.js walks whatever
// groundAt returns), so a cliff is only a cliff because one of these says so —
// scripts/bench/peaks-node.mjs walks every peak to prove none is missing.

// how many treads a stair is drawn with (its own `steps`, else one to every fifth of a pace it climbs)
export const stairSteps = (s) => s.steps ?? Math.max(2, Math.round(Math.abs(s.y1 - s.y0) / 0.2));
export const STEP_OK = 0.4; // two levels this close are joined, not walled: a man simply steps up
const RAIL_TOP = 1.7; // how far above the upper ground an edge's collider stands: past a leap's 0.83 (player.js passes over a collider whose top is within 0.3 of his feet)
const FREEBOARD = 0.22; // a pool's surface below its rim
const CLOUD_DROP = 34; // the sea of cloud lies this far below the lowest pad
const ROCK_CELL = 3.2; // the mountain's own facets, across

// the grain of each kind of ground: its cells' size across x and z
const CELLS = {
  paving: [1.6, 1.6], cobble: [1.0, 1.0], checker: [1.2, 1.2], lawn: [2.4, 2.4], dirt: [2.2, 2.2], gravel: [1.4, 1.4],
  court: [3.0, 3.0], field: [3.0, 0.8], sand: [2.2, 2.2], timber: [2.8, 0.45], rock: [2.0, 2.0],
};

function mix(a, b, t) {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

// one cell of ground, coloured by its kind: (ix, iz) its place in the kind's own grid, half which of its two triangles
function groundColor(kind, pal, base, ix, iz, half) {
  const h = hash2(ix, iz);
  const j = hash2(ix * 2 + half + 57, iz - 23);
  switch (kind) {
    case 'lawn': return tone(mix(base ?? pal.grass, tone(base ?? pal.grass, 0.78), fbm2(ix * 0.21, iz * 0.21, 2)), 0.93 + 0.14 * j);
    case 'dirt': return tone(base ?? pal.earth, 0.88 + 0.22 * j);
    case 'gravel': return tone(base ?? mix(pal.pavingDark, pal.earth, 0.35), 0.9 + 0.2 * j);
    case 'court': return tone(base ?? 0xb5553a, 0.98 + 0.04 * h);
    case 'field': return tone(base ?? pal.earth, (iz & 1 ? 0.74 : 0.98) + 0.08 * j);
    case 'sand': return tone(base ?? 0xe2cf9c, 0.94 + 0.1 * j);
    case 'timber': return tone(base ?? pal.wood, 0.86 + 0.26 * h);
    case 'rock': return tone(mix(base ?? pal.rock, pal.rockDark, h * 0.6), 0.95 + 0.1 * j);
    case 'checker': return tone((ix + iz) & 1 ? pal.wallLight : (base ?? pal.pavingDark), 0.97 + 0.05 * h);
    case 'cobble': return tone(mix(base ?? pal.paving, pal.pavingDark, h), 0.92 + 0.12 * hash2(ix + 91, iz - 17));
    default: return tone(mix(base ?? pal.paving, pal.pavingDark, h * h * 0.9), 0.97 + 0.06 * hash2(ix + 91, iz - 17)); // paving: one flag a cell
  }
}

// ---------- a triangle soup with a colour a face (the faceted look), built by hand ----------

function makeSoup() {
  const pos = [];
  const col = [];
  const seen = new Map();
  const c = new THREE.Color();
  const rgb = (hex) => {
    let v = seen.get(hex);
    if (!v) {
      c.setHex(hex);
      v = [c.r, c.g, c.b];
      seen.set(hex, v);
    }
    return v;
  };
  const tri = (a, b, d, hex) => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], d[0], d[1], d[2]);
    const v = rgb(hex);
    col.push(v[0], v[1], v[2], v[0], v[1], v[2], v[0], v[1], v[2]);
  };
  return {
    tri,
    // a, b, c, d round the face, counter-clockwise seen from its front; hex2: the second triangle's own shade
    quad(a, b, cc, d, hex, hex2 = hex) {
      tri(a, b, cc, hex);
      tri(a, cc, d, hex2);
    },
    get count() {
      return pos.length / 9;
    },
    mesh(material, { cast = false, receive = true } = {}) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      geo.computeVertexNormals(); // unshared triangles: true face normals
      const m = new THREE.Mesh(geo, material);
      m.castShadow = cast;
      m.receiveShadow = receive;
      return m;
    },
  };
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const near = (a, b) => Math.abs(a - b) < 1e-4;

// sorted, with near-equal values folded together (two pads that share a side share its coordinate)
function distinct(list) {
  const out = [];
  for (const v of [...list].sort((a, b) => a - b)) if (!out.length || v - out[out.length - 1] > 1e-4) out.push(v);
  return out;
}

export function createLand({ palette, seed = 1 }) {
  const pal = palette;
  const rng = makeRng(seed * 7919 + 13);
  const pads = []; // dry pads
  const pools = []; // water pads: they cut into whatever they lie in
  const stairs = [];
  const decks = [];
  const covers = [];
  const neighbours = [];
  const n1 = (seed * 37.1) % 211;
  const n2 = (seed * 91.7) % 173;

  const within = (p, x, z) => x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1;

  // ---------- declaring ----------

  function pad(id, [x0, x1, z0, z1], y, opts = {}) {
    if (!(x1 > x0) || !(z1 > z0)) throw new Error(`peak land: pad "${id}" has no size (its rect is [x0, x1, z0, z1])`);
    const water = opts.ground === 'water';
    const p = {
      kind: 'pad', id, x0, x1, z0, z1, y, water,
      ground: opts.ground ?? 'paving',
      rail: opts.rail === undefined ? (water ? 'kerb' : 'parapet') : opts.rail,
      face: opts.face === undefined ? 'wall' : opts.face,
      open: opts.open ?? [],
      leap: opts.leap ?? [],
      color: opts.color ?? null,
      cell: opts.cell ?? null,
    };
    if (water) {
      p.depth = opts.depth ?? 1.6;
      p.steps = opts.steps ?? null; // 'n' | 's' | 'e' | 'w': the side its bed shelves up to, so he can walk out
      p.surface = y - FREEBOARD;
      pools.push(p);
    } else {
      pads.push(p);
    }
    return p;
  }

  // yLow: its height at the low end of `axis` (x0 or z0) · yHigh: at the high end (x1 or z1)
  function stair(id, [x0, x1, z0, z1], axis, yLow, yHigh, opts = {}) {
    if (axis !== 'x' && axis !== 'z') throw new Error(`peak land: stair "${id}" needs an axis of 'x' or 'z'`);
    const s = { kind: 'stair', id, x0, x1, z0, z1, axis, y0: yLow, y1: yHigh, rail: opts.rail === undefined ? 'cheek' : opts.rail, steps: opts.steps ?? null, color: opts.color ?? null };
    stairs.push(s);
    return s;
  }

  function deck(id, [x0, x1, z0, z1], y) {
    const d = { kind: 'deck', id, x0, x1, z0, z1, y };
    decks.push(d);
    return d;
  }

  function cover([x0, x1, z0, z1]) {
    covers.push({ x0, x1, z0, z1 });
  }

  function neighbour(side, opts = {}) {
    neighbours.push({ side, ...opts });
  }

  // ---------- heights ----------

  function stairY(s, x, z) {
    const k = s.axis === 'x' ? (x - s.x0) / (s.x1 - s.x0) : (z - s.z0) / (s.z1 - s.z0);
    return s.y0 + (s.y1 - s.y0) * Math.min(1, Math.max(0, k));
  }
  const pieceY = (p, x, z) => (p.kind === 'stair' ? stairY(p, x, z) : p.y);

  // a pool's bed: level, but for the end that shelves up to wading depth
  function bedAt(p, x, z) {
    const deep = p.y - p.depth;
    if (!p.steps) return deep;
    const SHELF = 2.6;
    const d = p.steps === 'n' ? z - p.z0 : p.steps === 's' ? p.z1 - z : p.steps === 'w' ? x - p.x0 : p.x1 - x;
    if (d >= SHELF) return deep;
    const shallow = p.surface - 0.3;
    return shallow + (deep - shallow) * Math.max(0, d / SHELF);
  }

  function topPad(x, z) {
    let top = null;
    for (const p of pads) if (within(p, x, z) && (!top || p.y > top.y)) top = p;
    return top;
  }

  // The bare mountain where nothing is built: a shoulder of rock a little
  // below the nearest pad, then the cliff. Nobody walks it (every edge is
  // shut) — it is what is seen between the pads and over the parapets.
  function wildAt(x, z) {
    let wsum = 0;
    let hsum = 0;
    let dmin = Infinity;
    for (const p of pads) {
      const dx = Math.max(p.x0 - x, 0, x - p.x1);
      const dz = Math.max(p.z0 - z, 0, z - p.z1);
      const d = Math.hypot(dx, dz);
      if (d < dmin) dmin = d;
      const w = 1 / (d * d * d + 0.05);
      wsum += w;
      hsum += w * p.y;
    }
    if (!wsum) return 0;
    const base = hsum / wsum;
    const n = fbm2(x * 0.11 + n1, z * 0.11 + n2, 3);
    const crag = fbm2(x * 0.035 + n2, z * 0.035 + n1, 2);
    const skirt = 4 + crag * 7; // how far the shoulder runs before the cliff
    const lip = 1.0 + n * 1.3 + Math.min(dmin, skirt) * 0.22;
    const fall = Math.max(0, dmin - skirt);
    return Math.max(base - lip - fall * (2.3 + n * 1.3), lowest() - 150);
  }

  let lowY = null;
  function lowest() {
    if (lowY === null || lowY.n !== pads.length) lowY = { n: pads.length, y: pads.reduce((m, p) => Math.min(m, p.y), Infinity) };
    return lowY.y;
  }

  function heightAt(x, z) {
    for (const p of pools) if (within(p, x, z)) return bedAt(p, x, z);
    const top = topPad(x, z);
    if (top) return top.y;
    // open ground under a stair that spans a gap is the stair's own low end (it is drawn solid to the rock)
    for (const s of stairs) if (within(s, x, z)) return Math.min(s.y0, s.y1) - 0.02;
    return wildAt(x, z);
  }

  function waterAt(x, z) {
    for (const p of pools) if (within(p, x, z)) return p.surface;
    return null;
  }

  // whose ground a point is: a pool, a stair (unless a pad stands over it), the highest pad — or nobody's
  function ownerAt(x, z) {
    for (const p of pools) if (within(p, x, z)) return p;
    const top = topPad(x, z);
    for (const s of stairs) {
      if (!within(s, x, z)) continue;
      if (!top || top.y <= stairY(s, x, z) + 0.05) return s;
    }
    return top;
  }
  const deckAt = (x, z, y) => decks.find((d) => within(d, x, z) && Math.abs(d.y - y) <= STEP_OK) ?? null;
  const walkable = (x, z) => ownerAt(x, z) ?? decks.find((d) => within(d, x, z)) ?? null;

  function bounds() {
    const all = [...pads, ...pools, ...stairs, ...decks];
    return {
      minX: Math.min(...all.map((p) => p.x0)), maxX: Math.max(...all.map((p) => p.x1)),
      minZ: Math.min(...all.map((p) => p.z0)), maxZ: Math.max(...all.map((p) => p.z1)),
    };
  }

  // how far he could ever go: a circle well outside every wall (the walls stop him, never this)
  function bound() {
    const b = bounds();
    const x = (b.minX + b.maxX) / 2;
    const z = (b.minZ + b.maxZ) / 2;
    return { x, z, r: Math.hypot(b.maxX - x, b.maxZ - z) + 30 };
  }

  // ====================================================================
  // build(): the edges read off the plan, and everything drawn
  // ====================================================================

  function build({ g, colliders, boxes }) {
    if (!pads.length) throw new Error('peak land: no pad was declared before finish()');
    const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    material.userData.own = true; // this peak's alone: dispose() may free it
    const meshes = [];
    const yLow = lowest();
    const B = bounds();

    // a stair must lie OUTSIDE the pads it joins (between them): under a pad it is never walked
    for (const s of stairs) {
      const mx = (s.x0 + s.x1) / 2;
      const mz = (s.z0 + s.z1) / 2;
      const over = topPad(mx, mz);
      if (over && over.y > stairY(s, mx, mz) + 0.05) throw new Error(`peak land: stair "${s.id}" lies under pad "${over.id}" — a stair goes in the gap BETWEEN the pads it joins (end the pad where the stair begins)`);
    }

    // ---------- 1. the plan cut into cells ----------
    const xs = [];
    const zs = [];
    for (const p of [...pads, ...pools, ...stairs, ...decks, ...covers]) {
      xs.push(p.x0, p.x1);
      zs.push(p.z0, p.z1);
    }
    // where a stair passes the height of a pad beside it: above that point its side is the higher, below it the pad's
    for (const s of stairs) {
      for (const p of pads) {
        const k = (p.y - s.y0) / (s.y1 - s.y0);
        if (!(k > 0.001 && k < 0.999)) continue;
        if (s.axis === 'x') xs.push(s.x0 + (s.x1 - s.x0) * k);
        else zs.push(s.z0 + (s.z1 - s.z0) * k);
      }
    }
    const X = distinct(xs);
    const Z = distinct(zs);
    const own = []; // own[i][j]: who has the cell X[i]..X[i+1] × Z[j]..Z[j+1]
    for (let i = 0; i < X.length - 1; i++) {
      own.push([]);
      for (let j = 0; j < Z.length - 1; j++) own[i].push(ownerAt((X[i] + X[i + 1]) / 2, (Z[j] + Z[j + 1]) / 2));
    }
    const cell = (i, j) => (i < 0 || j < 0 || i >= X.length - 1 || j >= Z.length - 1 ? null : own[i][j]);

    // ---------- 2. every boundary between two cells, read ----------
    // axis 'z': the line x = at, running along z (a is west of it, b east) · axis 'x': the line z = at (a north, b south)
    const edges = [];
    function read(a, b, axis, at, s0, s1) {
      if (a === b) return;
      const pt = (s) => (axis === 'z' ? [at, s] : [s, at]);
      const ya = a ? [pieceY(a, ...pt(s0)), pieceY(a, ...pt(s1))] : null;
      const yb = b ? [pieceY(b, ...pt(s0)), pieceY(b, ...pt(s1))] : null;
      const mid = (s0 + s1) / 2;
      const ma = a ? pieceY(a, ...pt(mid)) : -Infinity;
      const mb = b ? pieceY(b, ...pt(mid)) : -Infinity;
      const aHigh = ma >= mb;
      const hi = aHigh ? a : b;
      const lo = aHigh ? b : a;
      const side = aHigh ? 1 : -1; // the lower ground lies on the + side of the line, or the −
      const hiY = aHigh ? ya : yb;
      const loY = aHigh ? yb : ya;
      const e = { axis, at, s0, s1, side, hi, lo, hiY0: hiY[0], hiY1: hiY[1], loY0: loY ? loY[0] : null, loY1: loY ? loY[1] : null };
      const stairSide = (a?.kind === 'stair' && a.axis === axis) || (b?.kind === 'stair' && b.axis === axis);
      if (a && b && !stairSide && Math.abs(ya[0] - yb[0]) <= STEP_OK && Math.abs(ya[1] - yb[1]) <= STEP_OK) {
        if (a.water && b.water) return;
        if (a.water || b.water) {
          // the pool is the lower side whatever its rim's height: its bed is
          const pool = a.water ? a : b;
          const land = a.water ? b : a;
          edges.push({ ...e, kind: 'rim', hi: land, lo: pool, side: a.water ? -1 : 1, hiY0: land.y, hiY1: land.y });
        } else if (Math.max(Math.abs(ya[0] - yb[0]), Math.abs(ya[1] - yb[1])) > 0.03) {
          edges.push({ ...e, kind: 'kerb' });
        }
        return;
      }
      // just beyond the line, on the lower side
      const beyond = axis === 'z' ? [at + side * 0.05, mid] : [mid, at + side * 0.05];
      const hiMid = aHigh ? ma : mb;
      const way = axis === 'z' ? (side > 0 ? 'e' : 'w') : side > 0 ? 's' : 'n';
      let kind = 'closed';
      if (deckAt(beyond[0], beyond[1], hiMid)) kind = 'under'; // a deck leaves here at this height
      else if (hi.kind === 'pad' && hi.leap.includes(way)) {
        if (lo?.water && lo.depth >= 1.6) kind = 'under'; // a leap into deep water: nothing above the lip
        else console.warn(`peak land: pad "${hi.id}" asks to leap ${way}, but what lies there is not water 1.6 deep: the edge stays shut`);
      }
      edges.push({ ...e, kind, way });
    }
    for (let i = 0; i < X.length; i++) for (let j = 0; j < Z.length - 1; j++) read(cell(i - 1, j), cell(i, j), 'z', X[i], Z[j], Z[j + 1]);
    for (let j = 0; j < Z.length; j++) for (let i = 0; i < X.length - 1; i++) read(cell(i, j - 1), cell(i, j), 'x', Z[j], X[i], X[i + 1]);

    // a deck's own sides: open where it meets ground at its height, shut everywhere else
    const deckEdges = [];
    for (const d of decks) {
      const sides = [
        ['z', d.x0, -1, d.z0, d.z1, Z], ['z', d.x1, 1, d.z0, d.z1, Z],
        ['x', d.z0, -1, d.x0, d.x1, X], ['x', d.z1, 1, d.x0, d.x1, X],
      ];
      for (const [axis, at, side, from, to, cuts] of sides) {
        const marks = distinct([from, to, ...cuts.filter((c) => c > from && c < to)]);
        for (let k = 0; k < marks.length - 1; k++) {
          const mid = (marks[k] + marks[k + 1]) / 2;
          const [bx, bz] = axis === 'z' ? [at + side * 0.05, mid] : [mid, at + side * 0.05];
          const o = ownerAt(bx, bz);
          const level = (o && Math.abs(pieceY(o, bx, bz) - d.y) <= STEP_OK) || decks.some((q) => q !== d && within(q, bx, bz) && Math.abs(q.y - d.y) <= STEP_OK);
          if (!level) deckEdges.push({ axis, at, side, s0: marks[k], s1: marks[k + 1], y: d.y });
        }
      }
    }

    // ---------- 3. neighbours along one line joined into runs ----------
    const key = (e) => `${e.kind}|${e.axis}|${e.at.toFixed(4)}|${e.side}|${e.hi.kind}:${e.hi.id}`;
    const runs = [];
    const byKey = new Map();
    for (const e of edges) {
      if (!byKey.has(key(e))) byKey.set(key(e), []);
      byKey.get(key(e)).push(e);
    }
    for (const list of byKey.values()) {
      list.sort((p, q) => p.s0 - q.s0);
      let run = null;
      for (const e of list) {
        if (run && near(run.s1, e.s0)) {
          run.s1 = e.s1;
          run.spans.push(e);
        } else {
          run = { ...e, spans: [e] };
          runs.push(run);
        }
      }
    }

    // ---------- 4. the mountain's rock, as a grid of heights ----------
    const M = 54;
    const gx0 = B.minX - M;
    const gz0 = B.minZ - M;
    const nx = Math.ceil((B.maxX - B.minX + 2 * M) / ROCK_CELL);
    const nz = Math.ceil((B.maxZ - B.minZ + 2 * M) / ROCK_CELL);
    const solid = [...pads, ...pools]; // what stands on the rock (a stair or a deck spans it)
    const padNear = (x, z, r) => {
      let low = Infinity;
      for (const p of solid) {
        const dx = Math.max(p.x0 - x, 0, x - p.x1);
        const dz = Math.max(p.z0 - z, 0, z - p.z1);
        if (dx * dx + dz * dz <= r * r) low = Math.min(low, p.water ? p.y - p.depth : p.y);
      }
      return low;
    };
    const inSolid = (x, z) => solid.some((p) => within(p, x, z));
    const RH = new Float32Array((nx + 1) * (nz + 1));
    const RX = new Float32Array((nx + 1) * (nz + 1));
    const RZ = new Float32Array((nx + 1) * (nz + 1));
    const at = (i, j) => j * (nx + 1) + i;
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const x = gx0 + i * ROCK_CELL;
        const z = gz0 + j * ROCK_CELL;
        // never proud of a pad a cell away: whatever a facet touches, it lies under
        const cap = padNear(x, z, ROCK_CELL * 1.5);
        const inside = inSolid(x, z);
        const h = inside ? cap - 0.9 : Math.min(wildAt(x, z), cap - 0.7);
        const far = cap === Infinity; // out on the cliffs: its place may be shaken, to break the grid
        RX[at(i, j)] = x + (far ? (hash2(i * 3 + 1, j * 5 + seed) - 0.5) * ROCK_CELL * 0.6 : 0);
        RZ[at(i, j)] = z + (far ? (hash2(i * 7 + seed, j * 2 + 9) - 0.5) * ROCK_CELL * 0.6 : 0);
        RH[at(i, j)] = h + (far ? (fbm2(x * 0.09 + n2, z * 0.09 - n1, 2) - 0.5) * Math.min(9, (yLow - h) * 0.25 + 1) : 0);
      }
    }
    // the lowest the rock comes anywhere about a point: what a wall's foot must go below
    // (near a pad the grid is square, and the cell a point lies in bounds the rock
    // under it; out where the vertices have been shaken, `wide` looks a cell further)
    function rockLow(x, z, wide = false) {
      const ci = Math.floor((x - gx0) / ROCK_CELL);
      const cj = Math.floor((z - gz0) / ROCK_CELL);
      const m = wide ? 1 : 0;
      let low = Infinity;
      for (let j = cj - m; j <= cj + 1 + m; j++) {
        for (let i = ci - m; i <= ci + 1 + m; i++) {
          if (i < 0 || j < 0 || i > nx || j > nz) continue;
          low = Math.min(low, RH[at(i, j)]);
        }
      }
      return low === Infinity ? yLow - 20 : low;
    }

    // the lower side's height along a run: the pad or stair there, or the rock's lowest
    function lowAlong(run) {
      return (s) => {
        const span = run.spans.find((e) => s >= e.s0 - 1e-6 && s <= e.s1 + 1e-6) ?? run.spans[0];
        if (span.lo) {
          const k = (s - span.s0) / (span.s1 - span.s0 || 1);
          const y = span.loY0 + (span.loY1 - span.loY0) * Math.min(1, Math.max(0, k));
          return span.lo.water ? y - span.lo.depth : y;
        }
        const [x, z] = run.axis === 'z' ? [run.at + run.side * 0.4, s] : [s, run.at + run.side * 0.4];
        return rockLow(x, z) - 0.3;
      };
    }

    // ---------- 5. the colliders (and the camera's guard for the tall walls) ----------
    const slab = (axis, line, s0, s1, lo, hi, y0, y1) => {
      const c = axis === 'z' ? { minX: line + lo, maxX: line + hi, minZ: s0, maxZ: s1, y0, y1 } : { minX: s0, maxX: s1, minZ: line + lo, maxZ: line + hi, y0, y1 };
      colliders.push(c);
      return c;
    };
    let shut = 0;
    for (const run of runs) {
      if (run.kind === 'kerb') continue;
      const low = lowAlong(run);
      let loMin = Infinity;
      let hiMax = -Infinity;
      for (const e of run.spans) {
        loMin = Math.min(loMin, low(e.s0 + 1e-3), low(e.s1 - 1e-3));
        hiMax = Math.max(hiMax, e.hiY0, e.hiY1);
      }
      const walked = run.spans.some((e) => e.lo);
      const y0 = (walked ? loMin : hiMax - 3) - 1;
      // 'closed': thin, at the line, for the man above and the man below alike.
      // 'under' and 'rim': shut only to whoever is below the lip (a swimmer, a
      // man under a deck's mouth) — thick into the higher ground, where it is in nobody's way.
      if (run.kind === 'closed') slab(run.axis, run.at, run.s0, run.s1, run.side > 0 ? -0.05 : -0.3, run.side > 0 ? 0.3 : 0.05, y0, hiMax + RAIL_TOP);
      else if (hiMax - loMin > 0.5) slab(run.axis, run.at, run.s0, run.s1, run.side > 0 ? -0.3 : -0.12, run.side > 0 ? 0.12 : 0.3, y0, hiMax - 0.35);
      shut++;
      if (run.kind === 'closed' && walked && run.hi.kind !== 'stair' && hiMax - loMin > 1.6) {
        boxes.push(run.axis === 'z'
          ? { minX: run.at - 0.15, maxX: run.at + 0.15, minZ: run.s0, maxZ: run.s1, minY: loMin, maxY: hiMax }
          : { minX: run.s0, maxX: run.s1, minZ: run.at - 0.15, maxZ: run.at + 0.15, minY: loMin, maxY: hiMax });
      }
    }
    for (const e of deckEdges) slab(e.axis, e.at, e.s0, e.s1, e.side > 0 ? -0.05 : -0.3, e.side > 0 ? 0.3 : 0.05, e.y - 0.3, e.y + RAIL_TOP);

    // ---------- 6. the walls and rails, drawn ----------
    // a piece set along a run: `along` its place on the line, `out` how far toward the lower side
    const set = (run, geoAlong, color, along, y, out = 0, opts = {}) => {
      const m = run.axis === 'z'
        ? mesh(geoAlong, color, { x: run.at + run.side * out, y, z: along, ry: Math.PI / 2, ...opts })
        : mesh(geoAlong, color, { x: along, y, z: run.at + run.side * out, ...opts });
      g.add(m);
      return m;
    };
    // a flat face on the line, looking out over the lower side
    const facing = (run) => (run.axis === 'z' ? (run.side > 0 ? Math.PI / 2 : -Math.PI / 2) : run.side > 0 ? 0 : Math.PI);
    const face = (run, a0, a1, y0, y1, color, out = 0) => {
      if (a1 - a0 < 0.02 || y1 - y0 < 0.02) return;
      const m = mesh(new THREE.PlaneGeometry(a1 - a0, y1 - y0), color, { y: (y0 + y1) / 2, ry: facing(run) });
      const mid = (a0 + a1) / 2;
      if (run.axis === 'z') m.position.set(run.at + run.side * out, (y0 + y1) / 2, mid);
      else m.position.set(mid, (y0 + y1) / 2, run.at + run.side * out);
      g.add(m);
    };

    // courses of dressed stone from the lip down to the ground on the lower side
    function masonry(run, hi, low, colors) {
      const COURSE = 0.9;
      let floor = Infinity;
      for (let s = run.s0; s <= run.s1 + 1e-6; s += Math.min(1, Math.max(0.25, (run.s1 - run.s0) / 4))) floor = Math.min(floor, low(Math.min(s, run.s1)));
      floor = Math.min(floor, low(run.s1));
      for (let top = hi, row = 0; top > floor - 0.05 && row < 60; top -= COURSE, row++) {
        let a = run.s0 - (row % 2 ? 0.9 : 0); // every other course breaks joint
        while (a < run.s1 - 1e-6) {
          const len = 1.3 + rng() * 1.3;
          const b0 = Math.max(a, run.s0);
          const b1 = Math.min(a + len, run.s1);
          a += len;
          const ground = Math.min(low(b0), low((b0 + b1) / 2), low(b1));
          if (top <= ground + 0.02) continue; // below the ground here: nothing to see
          const bottom = Math.max(top - COURSE, ground - 0.6);
          const plinth = bottom <= ground + 0.3;
          face(run, b0, b1, bottom, top, tone(plinth ? colors.dark : colors.wall, 0.95 + rng() * 0.1));
        }
      }
    }

    // living rock: a curtain of rough facets from the lip down, bulging as it falls
    const rock = makeSoup();
    function rockFace(run, hi, low) {
      const cols = Math.max(1, Math.round((run.s1 - run.s0) / 1.3));
      const pts = [];
      for (let c = 0; c <= cols; c++) {
        const s = run.s0 + ((run.s1 - run.s0) * c) / cols;
        const foot = low(s) - 0.5;
        const rows = Math.max(1, Math.ceil((hi - foot) / 1.15));
        const col = [];
        for (let r = 0; r <= rows; r++) {
          const y = hi - ((hi - foot) * r) / rows;
          // the lip and the two ends keep to the line, so the curtain closes on its neighbours
          const edge = r === 0 || c === 0 || c === cols;
          const out = edge ? 0 : 0.15 + (r / rows) * 0.7 + (hash2(c * 13 + r, Math.round(run.at * 10) + r * 7) - 0.5) * 0.5;
          const slip = edge ? 0 : (hash2(c + r * 5, r + 3) - 0.5) * 0.5;
          col.push(run.axis === 'z' ? [run.at + run.side * out, y, s + slip] : [s + slip, y, run.at + run.side * out]);
        }
        pts.push(col);
      }
      for (let c = 0; c < cols; c++) {
        const A = pts[c];
        const Bc = pts[c + 1];
        const rows = Math.max(A.length, Bc.length) - 1;
        for (let r = 0; r < rows; r++) {
          const a0 = A[Math.min(r, A.length - 1)], a1 = A[Math.min(r + 1, A.length - 1)];
          const b0 = Bc[Math.min(r, Bc.length - 1)], b1 = Bc[Math.min(r + 1, Bc.length - 1)];
          const shade = mix(pal.rock, pal.rockDark, hash2(c * 3 + r, r * 11 + c));
          // wound so the face looks out over the lower side
          const flip = (run.axis === 'x') === (run.side > 0);
          if (flip) {
            rock.tri(a0, a1, b1, tone(shade, 0.96));
            rock.tri(a0, b1, b0, tone(shade, 1.05));
          } else {
            rock.tri(a0, b1, a1, tone(shade, 0.96));
            rock.tri(a0, b0, b1, tone(shade, 1.05));
          }
        }
      }
    }

    // sawn planks stood on end, walers along them, posts standing proud
    function timberFace(run, hi, low) {
      for (let a = run.s0; a < run.s1 - 1e-6; a += 0.42) {
        const b1 = Math.min(a + 0.42, run.s1);
        face(run, a, b1, low((a + b1) / 2) - 0.4, hi, tone(pal.wood, 0.82 + rng() * 0.3));
      }
      const len = run.s1 - run.s0;
      const mid = (run.s0 + run.s1) / 2;
      for (const dy of [0.35, 1.5]) set(run, box(len, 0.16, 0.12), pal.woodDark, mid, hi - dy, 0.06);
      for (let a = run.s0 + 0.3; a < run.s1; a += 2.6) {
        const foot = low(a) - 0.4;
        set(run, box(0.22, hi - foot, 0.2), pal.woodDark, a, (hi + foot) / 2, 0.1);
      }
    }

    // --- the rails: each lays one stretch a0..a1 of a run, at the lip's height y ---
    const RAILS = {
      // a low battlemented wall: the castle's own edge
      parapet(run, a0, a1, y) {
        const len = a1 - a0;
        const mid = (a0 + a1) / 2;
        set(run, box(len, 0.62, 0.4), tone(pal.wall, 0.97 + rng() * 0.05), mid, y + 0.31);
        set(run, box(len, 0.12, 0.52), pal.wallLight, mid, y + 0.68);
        const n = Math.max(1, Math.round(len / 1.7));
        for (let i = 0; i < n; i++) set(run, box(0.8, 0.38, 0.4), tone(pal.wall, 0.94 + rng() * 0.1), a0 + (len * (i + 0.5)) / n, y + 0.93);
      },
      // the same wall plain, with a coping to lean on
      wall(run, a0, a1, y) {
        const len = a1 - a0;
        const mid = (a0 + a1) / 2;
        set(run, box(len, 0.9, 0.36), tone(pal.wall, 0.97 + rng() * 0.05), mid, y + 0.45);
        set(run, box(len, 0.12, 0.5), pal.wallLight, mid, y + 0.96);
      },
      balustrade(run, a0, a1, y) {
        const len = a1 - a0;
        const mid = (a0 + a1) / 2;
        set(run, box(len, 0.12, 0.34), pal.wallDark, mid, y + 0.06);
        set(run, box(len, 0.14, 0.36), pal.wallLight, mid, y + 0.97);
        const n = Math.max(1, Math.round(len / 0.56));
        for (let i = 0; i < n; i++) set(run, box(0.12, 0.8, 0.12), tone(pal.wallLight, 0.95 + rng() * 0.06), a0 + (len * (i + 0.5)) / n, y + 0.5);
      },
      // a timber post-and-rail fence
      fence(run, a0, a1, y) {
        const len = a1 - a0;
        const mid = (a0 + a1) / 2;
        const n = Math.max(1, Math.round(len / 2.1));
        for (let i = 0; i <= n; i++) set(run, box(0.14, 1.08, 0.14), tone(pal.woodDark, 0.92 + rng() * 0.16), a0 + (len * i) / n, y + 0.54);
        for (const dy of [0.45, 0.92]) set(run, box(len, 0.1, 0.07), tone(pal.wood, 0.92 + rng() * 0.14), mid, y + dy);
      },
      // iron railings: posts, two rails and upright bars
      iron(run, a0, a1, y) {
        const len = a1 - a0;
        const mid = (a0 + a1) / 2;
        const iron = tone(pal.metal, 0.55);
        const n = Math.max(1, Math.round(len / 2.4));
        for (let i = 0; i <= n; i++) set(run, box(0.1, 1.12, 0.1), iron, a0 + (len * i) / n, y + 0.56);
        for (const dy of [0.16, 1.0]) set(run, box(len, 0.06, 0.05), iron, mid, y + dy);
        const bars = Math.max(1, Math.round(len / 0.45));
        for (let i = 0; i < bars; i++) set(run, box(0.035, 0.84, 0.035), iron, a0 + (len * (i + 0.5)) / bars, y + 0.58, 0, { shadow: false });
      },
      // a clipped hedge, in lengths a little unlike one another
      hedge(run, a0, a1, y) {
        const len = a1 - a0;
        const n = Math.max(1, Math.round(len / 2.2));
        for (let i = 0; i < n; i++) {
          const w = len / n;
          const h = 1.0 + rng() * 0.22;
          set(run, box(w + 0.04, h, 0.62 + rng() * 0.12), tone(mix(pal.grass, 0x2f5a2a, 0.45), 0.86 + rng() * 0.2), a0 + w * (i + 0.5), y + h / 2);
        }
      },
      // posts with a rope swagged between them
      rope(run, a0, a1, y) {
        const len = a1 - a0;
        const n = Math.max(1, Math.round(len / 2.4));
        const w = len / n;
        for (let i = 0; i <= n; i++) set(run, box(0.13, 1.05, 0.13), tone(pal.woodDark, 0.9 + rng() * 0.2), a0 + w * i, y + 0.52);
        for (let i = 0; i < n; i++) {
          for (const half of [-1, 1]) {
            const m = set(run, box(w / 2 + 0.03, 0.05, 0.05), 0xb9a06a, a0 + w * (i + 0.5) + (half * w) / 4, y + 0.84, 0, { shadow: false });
            // each half slopes down to the middle of its span: a swag, not a tent
            if (run.axis === 'z') m.rotation.set(0, Math.PI / 2, -half * 0.16, 'YXZ');
            else m.rotation.z = half * 0.16;
          }
        }
      },
      // a low kerb of stones: a lip, not a barrier (the barrier is the collider)
      kerb(run, a0, a1, y) {
        let a = a0;
        while (a < a1 - 1e-6) {
          const len = Math.min(0.9 + rng() * 0.8, a1 - a);
          set(run, box(len - 0.03, 0.2 + rng() * 0.06, 0.34), tone(pal.wallLight, 0.92 + rng() * 0.1), a + len / 2, y + 0.11);
          a += len;
        }
      },
    };
    // a pier where a rail begins and ends: it reads as a gatepost at a stair's head
    const PIERS = { parapet: 1.22, wall: 1.12, balustrade: 1.14 };
    function pier(run, a, y, kind) {
      const h = PIERS[kind];
      if (!h) return;
      set(run, box(0.5, h, 0.5), tone(pal.wall, 0.98), a, y + h / 2);
      set(run, box(0.62, 0.12, 0.62), pal.wallLight, a, y + h + 0.06);
    }

    // a run less whatever a building's footprint takes of it
    function uncovered(run, margin = 0.45) {
      let parts = [[run.s0, run.s1]];
      for (const c of covers) {
        const [lo, hi, c0, c1] = run.axis === 'z' ? [c.x0, c.x1, c.z0, c.z1] : [c.z0, c.z1, c.x0, c.x1];
        if (run.at < lo - margin || run.at > hi + margin) continue;
        const next = [];
        for (const [a, b] of parts) {
          if (c1 <= a || c0 >= b) next.push([a, b]);
          else {
            if (c0 > a) next.push([a, c0]);
            if (c1 < b) next.push([c1, b]);
          }
        }
        parts = next;
      }
      return parts.filter(([a, b]) => b - a > 0.2);
    }

    const cheeks = []; // a stair's shut sides, for drawStair
    for (const run of runs) {
      const hi = run.hi;
      const low = lowAlong(run);
      if (run.kind === 'kerb') {
        // a step between two levels: its riser
        face(run, run.s0, run.s1, Math.min(run.loY0, run.loY1), Math.max(run.hiY0, run.hiY1), pal.wallLight);
        continue;
      }
      if (hi.kind === 'stair') {
        cheeks.push(run);
        continue;
      }
      const y = hi.y;
      if (run.kind === 'rim') {
        // a pool's side, down to its bed, and a coping round the water
        face(run, run.s0, run.s1, run.lo.y - run.lo.depth - 0.05, y, tone(mix(pal.glass, 0xffffff, 0.35), 0.95));
        set(run, box(run.s1 - run.s0 + 0.3, 0.07, 0.36), pal.wallLight, (run.s0 + run.s1) / 2, y + 0.035, -0.18, { shadow: false });
        continue;
      }
      const colors = { wall: pal.wall, dark: pal.wallDark };
      // a pool at the land's edge: its outer wall, seen from within the water
      if (hi.water) face({ ...run, side: -run.side }, run.s0, run.s1, y - hi.depth - 0.05, y, tone(mix(pal.glass, 0xffffff, 0.35), 0.95), 0.02);
      if (hi.face === 'rock') rockFace(run, y, low);
      else if (hi.face === 'timber') timberFace(run, y, low);
      else if (hi.face) masonry(run, y, low, colors);
      if (run.kind !== 'closed') continue; // a deck's mouth, a leap: no rail
      const rail = hi.open.includes(run.way) ? null : hi.rail;
      if (!rail || !RAILS[rail]) continue;
      for (const [a0, a1] of uncovered(run)) {
        // long rails are laid a stretch at a time, so the frustum's culling and the stones' shades both have joints to work with
        const n = Math.max(1, Math.round((a1 - a0) / 9));
        for (let i = 0; i < n; i++) RAILS[rail](run, a0 + ((a1 - a0) * i) / n, a0 + ((a1 - a0) * (i + 1)) / n, y);
        pier(run, a0, y, rail);
        pier(run, a1, y, rail);
      }
    }

    // ---------- 7. the stairs ----------
    for (const s of stairs) {
      const span = s.axis === 'x' ? s.x1 - s.x0 : s.z1 - s.z0;
      const wide = s.axis === 'x' ? s.z1 - s.z0 : s.x1 - s.x0;
      const cross = s.axis === 'x' ? (s.z0 + s.z1) / 2 : (s.x0 + s.x1) / 2;
      const from = s.axis === 'x' ? s.x0 : s.z0;
      const n = stairSteps(s);
      const run = span / n;
      const stone = s.color ?? pal.wallLight;
      const mine = cheeks.filter((c) => c.hi === s && c.axis === s.axis);
      for (let i = 0; i < n; i++) {
        const a0 = from + run * i;
        const a1 = a0 + run;
        const top = Math.max(s.y0 + ((s.y1 - s.y0) * i) / n, s.y0 + ((s.y1 - s.y0) * (i + 1)) / n);
        const mid = (a0 + a1) / 2;
        const [mx, mz] = s.axis === 'x' ? [mid, cross] : [cross, mid];
        const under = topPad(mx, mz);
        const foot = under && under.y < top ? under.y - 0.05 : Math.min(rockLow(mx, mz, true) - 0.4, top - 0.3);
        const tread = s.axis === 'x' ? box(run + 0.01, top - foot, wide) : box(wide, top - foot, run + 0.01);
        g.add(mesh(tread, tone(stone, 0.95 + (i % 2) * 0.05 + rng() * 0.03), { x: mx, y: (top + foot) / 2, z: mz }));
        // its cheeks: a stepped wall up each shut side, wherever the stair is the higher ground
        for (const c of mine) {
          if (mid < c.s0 || mid > c.s1 || !s.rail) continue;
          const [cx, cz] = s.axis === 'x' ? [mid, c.at] : [c.at, mid];
          if (s.rail === 'posts') {
            if (i % 3 === 0) g.add(mesh(box(0.14, 1.05, 0.14), pal.woodDark, { x: cx, y: top + 0.52, z: cz }));
            g.add(mesh(s.axis === 'x' ? box(run + 0.02, 0.09, 0.08) : box(0.08, 0.09, run + 0.02), pal.wood, { x: cx, y: top + 0.95, z: cz }));
          } else {
            g.add(mesh(s.axis === 'x' ? box(run + 0.02, 0.84, 0.34) : box(0.34, 0.84, run + 0.02), tone(pal.wall, 0.95 + rng() * 0.08), { x: cx, y: top + 0.42, z: cz }));
            g.add(mesh(s.axis === 'x' ? box(run + 0.04, 0.1, 0.44) : box(0.44, 0.1, run + 0.04), pal.wallLight, { x: cx, y: top + 0.89, z: cz }));
          }
        }
      }
    }

    // ---------- 8. the ground of every pad ----------
    const ground = makeSoup();
    const water = makeSoup();
    for (let i = 0; i < X.length - 1; i++) {
      for (let j = 0; j < Z.length - 1; j++) {
        const o = own[i][j];
        if (!o || o.kind !== 'pad') continue;
        if (o.water) {
          // its bed (shelving where it has steps), and the water over it
          const tile = mix(pal.glass, 0x2a6f86, 0.45);
          const xa = X[i], xb = X[i + 1], za = Z[j], zb = Z[j + 1];
          const nxc = Math.max(1, Math.round((xb - xa) / 1.3));
          const nzc = Math.max(1, Math.round((zb - za) / 1.3));
          for (let a = 0; a < nxc; a++) {
            for (let b = 0; b < nzc; b++) {
              const x0 = xa + ((xb - xa) * a) / nxc, x1 = xa + ((xb - xa) * (a + 1)) / nxc;
              const z0 = za + ((zb - za) * b) / nzc, z1 = za + ((zb - za) * (b + 1)) / nzc;
              const c = tone(tile, 0.92 + 0.14 * hash2(Math.round(x0 * 3), Math.round(z0 * 3)));
              ground.quad([x0, bedAt(o, x0, z0), z0], [x0, bedAt(o, x0, z1), z1], [x1, bedAt(o, x1, z1), z1], [x1, bedAt(o, x1, z0), z0], c);
            }
          }
          water.quad([xa, o.surface, za], [xa, o.surface, zb], [xb, o.surface, zb], [xb, o.surface, za], pal.water ?? 0x4fc0c2);
          continue;
        }
        const [cx, cz] = o.cell ?? CELLS[o.ground] ?? CELLS.paving;
        const cutsX = distinct([X[i], X[i + 1], ...range(Math.ceil(X[i] / cx + 1e-6) * cx, X[i + 1], cx)]);
        const cutsZ = distinct([Z[j], Z[j + 1], ...range(Math.ceil(Z[j] / cz + 1e-6) * cz, Z[j + 1], cz)]);
        for (let a = 0; a < cutsX.length - 1; a++) {
          for (let b = 0; b < cutsZ.length - 1; b++) {
            const x0 = cutsX[a], x1 = cutsX[a + 1], z0 = cutsZ[b], z1 = cutsZ[b + 1];
            const ix = Math.floor((x0 + x1) / 2 / cx);
            const iz = Math.floor((z0 + z1) / 2 / cz);
            ground.quad([x0, o.y, z0], [x0, o.y, z1], [x1, o.y, z1], [x1, o.y, z0], groundColor(o.ground, pal, o.color, ix, iz, 0), groundColor(o.ground, pal, o.color, ix, iz, 1));
          }
        }
      }
    }
    const groundMesh = ground.mesh(material);
    groundMesh.name = 'peak-ground';
    meshes.push(groundMesh);
    if (water.count) {
      const wm = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.72, depthWrite: false });
      wm.userData.own = true;
      const waterMesh = water.mesh(wm, { receive: false });
      waterMesh.name = 'peak-water';
      waterMesh.renderOrder = 1;
      meshes.push(waterMesh);
    }

    // ---------- 9. the rock between and below the pads ----------
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const x = gx0 + i * ROCK_CELL;
        const z = gz0 + j * ROCK_CELL;
        // a cell wholly under the pads is never seen
        let hidden = true;
        for (const [fx, fz] of [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5], [0.5, 0], [0, 0.5], [1, 0.5], [0.5, 1]]) {
          if (!inSolid(x + fx * ROCK_CELL, z + fz * ROCK_CELL)) {
            hidden = false;
            break;
          }
        }
        if (hidden) continue;
        const v = (ii, jj) => [RX[at(ii, jj)], RH[at(ii, jj)], RZ[at(ii, jj)]];
        const a = v(i, j), b = v(i, j + 1), c = v(i + 1, j + 1), d = v(i + 1, j);
        for (const [p, q, r] of (i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) rock.tri(p, q, r, rockColor(p, q, r));
      }
    }
    function rockColor(p, q, r) {
      const cy = (p[1] + q[1] + r[1]) / 3;
      const cx = (p[0] + q[0] + r[0]) / 3;
      const cz = (p[2] + q[2] + r[2]) / 3;
      // how level the facet lies: ledges catch the light and a little grass, faces are banded like strata
      const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2];
      const vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
      const nxn = uy * vz - uz * vy, nyn = uz * vx - ux * vz, nzn = ux * vy - uy * vx;
      const up = Math.abs(nyn) / (Math.hypot(nxn, nyn, nzn) || 1);
      const band = hash2(Math.floor((cy + fbm2(cx * 0.05, cz * 0.05, 2) * 6) / 2.4), seed);
      let col = mix(pal.rock, pal.rockDark, 0.2 + band * 0.6);
      if (up > 0.8) {
        col = tone(mix(pal.rock, pal.rockDark, band * 0.4), 1.08);
        if (cy > yLow - 6 && fbm2(cx * 0.12 + n1, cz * 0.12, 2) > 0.52) col = mix(col, tone(pal.grass, 0.82), 0.7);
      } else if (up < 0.35) {
        col = tone(col, 0.9);
      }
      return tone(col, 0.94 + 0.12 * hash2(Math.round(cx * 2), Math.round(cz * 2)));
    }
    const rockMesh = rock.mesh(material);
    rockMesh.name = 'peak-rock';
    meshes.push(rockMesh);

    // ---------- 10. what lies beyond: the sea of cloud, the far fells, the next peaks ----------
    const far = makeSoup();
    const cloudY = yLow - CLOUD_DROP;
    const cxm = (B.minX + B.maxX) / 2;
    const czm = (B.minZ + B.maxZ) / 2;
    {
      // the cloud deck: rings of gentle swells out to where the haze takes it
      const RINGS = [0, 45, 95, 150, 215, 290, 380, 490, 630, 800, 1020];
      const SEG = 26;
      const pt = (r, k) => {
        const a = (k / SEG) * Math.PI * 2 + r * 0.004;
        const x = cxm + Math.cos(a) * r;
        const z = czm + Math.sin(a) * r;
        return [x, cloudY + fbm2(x * 0.011 + n1, z * 0.011 + n2, 2) * 7 - (r > 700 ? 6 : 0), z];
      };
      for (let ri = 0; ri < RINGS.length - 1; ri++) {
        for (let k = 0; k < SEG; k++) {
          const a = pt(RINGS[ri], k), b = pt(RINGS[ri], k + 1), c = pt(RINGS[ri + 1], k + 1), d = pt(RINGS[ri + 1], k);
          const white = mix(0xf4f6f8, 0xd9e2ec, hash2(ri * 7 + k, k * 3 + ri));
          if (ri === 0) far.tri(a, c, d, white);
          else far.quad(a, b, c, d, white, tone(white, 0.97));
        }
      }
      // billows standing up out of it, the nearer ones round the mountain's foot
      const ico = new THREE.IcosahedronGeometry(1, 0).attributes.position;
      const reach = Math.hypot(B.maxX - B.minX, B.maxZ - B.minZ) / 2;
      for (let k = 0; k < 64; k++) {
        const a = rng() * Math.PI * 2;
        const r = reach + 25 + rng() * rng() * 560;
        const size = 16 + rng() * 26 + r * 0.05;
        const px = cxm + Math.cos(a) * r;
        const pz = czm + Math.sin(a) * r;
        const py = cloudY + 1 + rng() * 5;
        const turn = rng() * 6.28;
        const flat = 0.26 + rng() * 0.14;
        const wide = 0.8 + rng() * 0.7;
        const white = mix(0xfbfcfd, 0xdfe7ef, rng());
        for (let t = 0; t < ico.count; t += 3) {
          const v = [];
          for (let q = 0; q < 3; q++) {
            const x = ico.getX(t + q) * wide, y = ico.getY(t + q) * flat, z = ico.getZ(t + q);
            v.push([px + (x * Math.cos(turn) + z * Math.sin(turn)) * size, py + y * size, pz + (-x * Math.sin(turn) + z * Math.cos(turn)) * size]);
          }
          const lit = (v[0][1] + v[1][1] + v[2][1]) / 3 > py ? 1 : 0.9; // undersides a shade greyer
          far.tri(v[0], v[1], v[2], tone(white, lit));
        }
      }
    }
    // the far Grimfells: snow-capped fells standing out of the cloud all round (but not where the next peaks are)
    const haze = pal.haze ?? 0x8f9db0;
    function fell(px, pz, radius, height, { snow = true, rockHex = haze, seg = 7 } = {}) {
      const turn = hash2(Math.round(px), Math.round(pz)) * 6.28;
      const ring = (r, y, wob) => {
        const out = [];
        for (let k = 0; k < seg; k++) {
          const a = turn + (k / seg) * Math.PI * 2;
          const rr = r * (1 + (hash2(k * 7 + Math.round(px), Math.round(pz) + Math.round(y)) - 0.5) * wob);
          out.push([px + Math.cos(a) * rr, y, pz + Math.sin(a) * rr]);
        }
        return out;
      };
      const base = ring(radius, cloudY - 14, 0.3);
      const waist = ring(radius * 0.52, cloudY + height * 0.5, 0.45);
      const neck = ring(radius * 0.2, cloudY + height * 0.84, 0.5);
      const tip = [px + (hash2(Math.round(px), 3) - 0.5) * radius * 0.2, cloudY + height, pz];
      const band = (lo, hi2, hex) => {
        for (let k = 0; k < seg; k++) {
          const a = lo[k], b = lo[(k + 1) % seg], c = hi2[(k + 1) % seg], d = hi2[k];
          const shade = tone(hex, 0.9 + 0.2 * hash2(k + Math.round(px), Math.round(a[1])));
          far.tri(a, c, b, shade);
          far.tri(a, d, c, tone(shade, 0.95));
        }
      };
      band(base, waist, rockHex);
      band(waist, neck, snow ? mix(rockHex, 0xeef2f6, 0.55) : tone(rockHex, 1.06));
      for (let k = 0; k < seg; k++) far.tri(neck[k], tip, neck[(k + 1) % seg], snow ? 0xf4f7fa : tone(rockHex, 1.12));
    }
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + 0.17;
      // west and east are kept clear: the ring's next peaks stand there
      if (Math.abs(Math.cos(a)) > 0.93) continue;
      const r = 520 + hash2(k, seed) * 330;
      fell(cxm + Math.cos(a) * r, czm + Math.sin(a) * r, 120 + hash2(k + 9, seed) * 110, 110 + hash2(seed, k * 3) * 150);
    }
    // the next peak along the ring each way: a summit of its own colours, with its halls on it, small in the haze
    for (const nb of neighbours) {
      const sign = nb.side === 'west' ? -1 : 1;
      const np = nb.palette ?? pal;
      const dist = nb.dist ?? 250;
      const px = (sign < 0 ? B.minX : B.maxX) + sign * dist;
      const pz = nb.z ?? czm;
      const top = nb.y ?? yLow;
      const R = 52;
      const seg = 9;
      const ringAt = (r, y, wob) => Array.from({ length: seg }, (_, k) => {
        const a = (k / seg) * Math.PI * 2;
        const rr = r * (1 + (hash2(k * 5 + nb.side.length, Math.round(y)) - 0.5) * wob);
        return [px + Math.cos(a) * rr, y, pz + Math.sin(a) * rr];
      });
      const crown = ringAt(R, top, 0.12);
      const waist = ringAt(R * 1.25, top - 26, 0.3);
      const foot = ringAt(R * 1.9, cloudY - 12, 0.3);
      for (let k = 0; k < seg; k++) {
        const k1 = (k + 1) % seg;
        far.tri([px, top, pz], crown[k1], crown[k], tone(np.paving, 0.92 + 0.1 * hash2(k, 4)));
        far.quad(crown[k], crown[k1], waist[k1], waist[k], mix(np.rock, np.rockDark, hash2(k, 7)));
        far.quad(waist[k], waist[k1], foot[k1], foot[k], mix(np.rockDark, np.rock, hash2(k, 11) * 0.5));
      }
      // its halls: blocks under their own roofs, one tower among them
      const block = (bx, bz, w, d, h, roofH) => {
        const x0 = bx - w / 2, x1 = bx + w / 2, z0 = bz - d / 2, z1 = bz + d / 2, y0 = top, y1 = top + h;
        const c = [[x0, z0], [x0, z1], [x1, z1], [x1, z0]];
        for (let k = 0; k < 4; k++) {
          const [ax, az] = c[k];
          const [bx2, bz2] = c[(k + 1) % 4];
          far.quad([ax, y0, az], [bx2, y0, bz2], [bx2, y1, bz2], [ax, y1, az], tone(np.wall, k % 2 ? 0.9 : 1.0));
        }
        const apex = [bx, y1 + roofH, bz];
        for (let k = 0; k < 4; k++) far.tri([c[k][0], y1, c[k][1]], [c[(k + 1) % 4][0], y1, c[(k + 1) % 4][1]], apex, tone(np.roof, k % 2 ? 0.88 : 1.0));
      };
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.4;
        const r = 14 + hash2(k, nb.side.length * 7) * 22;
        block(px + Math.cos(a) * r, pz + Math.sin(a) * r, 12 + hash2(k, 3) * 10, 9 + hash2(3, k) * 8, 6 + hash2(k, k) * 5, 3 + hash2(k, 9) * 3);
      }
      block(px - sign * 6, pz + 4, 5, 5, 19, 6);
    }
    const farMesh = far.mesh(material, { receive: false });
    farMesh.name = 'peak-far';
    farMesh.frustumCulled = false; // it is all round him, always
    meshes.push(farMesh);

    return {
      meshes,
      rockLow,
      cloudY,
      stats: { pads: pads.length + pools.length, stairs: stairs.length, decks: decks.length, edges: shut, deckEdges: deckEdges.length },
    };
  }

  return { pads, pools, stairs, decks, pad, stair, deck, cover, neighbour, heightAt, waterAt, ownerAt, topPad, walkable, stairY, bounds, bound, build };
}

function range(from, to, step) {
  const out = [];
  for (let v = from; v < to - 1e-6; v += step) out.push(v);
  return out;
}
