// A way across a yard: the householders' walks between their door, their
// work and their seat (src/folk/householder.js). The player's walk home has a
// path-finder of its own (src/player/pathfind.js) over the whole village, a
// grid drawn afresh for each walk; a householder goes the same few ways about
// one yard all day, so here the yard's colliders are drawn ONCE onto a small
// fine grid, and each way across it is found when first wanted and kept.
//
// Static colliders only (walls, fences, what stands in the yard): whoever
// else is about is no part of it — a walker stops for a man in his way.

const SQRT2 = Math.SQRT2;
const STEPS = [
  [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
  [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2],
];

// colliders: the world's static ones — circles { x, z, r }, upright rects { minX, maxX, minZ, maxZ }, turned rects
// { x, z, halfX, halfZ, cos, sin } · bounds: { minX, maxX, minZ, maxZ } the ground the yard's ways may cross ·
// cell: the grid's step · clearance: how far a walker keeps from anything (his own half-width, and a little)
export function makeYard(colliders, bounds, { cell = 0.25, clearance = 0.32 } = {}) {
  const nx = Math.max(2, Math.ceil((bounds.maxX - bounds.minX) / cell));
  const nz = Math.max(2, Math.ceil((bounds.maxZ - bounds.minZ) / cell));
  const blocked = new Uint8Array(nx * nz);
  const cx = (i) => bounds.minX + (i + 0.5) * cell;
  const cz = (j) => bounds.minZ + (j + 0.5) * cell;
  const ix = (x) => Math.min(nx - 1, Math.max(0, Math.floor((x - bounds.minX) / cell)));
  const iz = (z) => Math.min(nz - 1, Math.max(0, Math.floor((z - bounds.minZ) / cell)));

  // how far a spot stands clear of collider c (negative: inside it)
  function gapTo(c, x, z) {
    if (c.r !== undefined) return Math.hypot(x - c.x, z - c.z) - c.r;
    if (c.cos !== undefined) {
      const dx = x - c.x;
      const dz = z - c.z;
      const u = Math.abs(dx * c.cos - dz * c.sin) - c.halfX;
      const v = Math.abs(dx * c.sin + dz * c.cos) - c.halfZ;
      return u > 0 || v > 0 ? Math.hypot(Math.max(u, 0), Math.max(v, 0)) : Math.max(u, v);
    }
    const u = Math.max(c.minX - x, x - c.maxX);
    const v = Math.max(c.minZ - z, z - c.maxZ);
    return u > 0 || v > 0 ? Math.hypot(Math.max(u, 0), Math.max(v, 0)) : Math.max(u, v);
  }
  // only what stands in or by these bounds is ever asked about
  const near = colliders.filter((c) => {
    const reach = (c.r ?? (c.cos !== undefined ? Math.hypot(c.halfX, c.halfZ) : Math.hypot(c.maxX - c.minX, c.maxZ - c.minZ) / 2)) + clearance + cell;
    const x = c.x ?? (c.minX + c.maxX) / 2;
    const z = c.z ?? (c.minZ + c.maxZ) / 2;
    return x > bounds.minX - reach && x < bounds.maxX + reach && z > bounds.minZ - reach && z < bounds.maxZ + reach;
  });
  // how far a spot stands clear of everything in the yard
  function gapAt(x, z) {
    let best = Infinity;
    for (const c of near) best = Math.min(best, gapTo(c, x, z));
    return best;
  }
  for (const c of near) {
    const reach = (c.r ?? (c.cos !== undefined ? Math.hypot(c.halfX, c.halfZ) : Math.hypot(c.maxX - c.minX, c.maxZ - c.minZ) / 2)) + clearance;
    const x = c.x ?? (c.minX + c.maxX) / 2;
    const z = c.z ?? (c.minZ + c.maxZ) / 2;
    for (let j = iz(z - reach); j <= iz(z + reach); j++) {
      for (let i = ix(x - reach); i <= ix(x + reach); i++) {
        if (!blocked[j * nx + i] && gapTo(c, cx(i), cz(j)) < clearance) blocked[j * nx + i] = 1;
      }
    }
  }

  // the open cell nearest a spot (it may stand hard by something)
  function nearestOpen(x, z) {
    const i0 = ix(x);
    const j0 = iz(z);
    for (let ring = 0; ring <= 10; ring++) {
      let best = -1;
      let bestD = Infinity;
      for (let j = j0 - ring; j <= j0 + ring; j++) {
        for (let i = i0 - ring; i <= i0 + ring; i++) {
          if (i < 0 || j < 0 || i >= nx || j >= nz) continue;
          if (Math.max(Math.abs(i - i0), Math.abs(j - j0)) !== ring || blocked[j * nx + i]) continue;
          const d = Math.hypot(cx(i) - x, cz(j) - z);
          if (d < bestD) {
            bestD = d;
            best = j * nx + i;
          }
        }
      }
      if (best >= 0) return best;
    }
    return -1;
  }

  // a straight walk from a to b crosses no blocked cell
  function clearLine(ax, az, bx, bz) {
    const steps = Math.ceil(Math.hypot(bx - ax, bz - az) / (cell * 0.4));
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      if (blocked[iz(az + (bz - az) * t) * nx + ix(ax + (bx - ax) * t)]) return false;
    }
    return true;
  }

  const kept = new Map();

  // A way from `from` to `to` ({ x, z } each): the points to walk through in turn, ending at `to`; null if there is none.
  function path(from, to) {
    const key = `${from.x.toFixed(2)},${from.z.toFixed(2)}>${to.x.toFixed(2)},${to.z.toFixed(2)}`;
    if (kept.has(key)) return kept.get(key);
    const found = plan(from, to);
    kept.set(key, found);
    return found;
  }

  function plan(from, to) {
    const start = nearestOpen(from.x, from.z);
    const goal = nearestOpen(to.x, to.z);
    if (start < 0 || goal < 0) return null;
    const n = nx * nz;
    const g = new Float32Array(n).fill(Infinity);
    const f = new Float32Array(n).fill(Infinity);
    const parent = new Int32Array(n).fill(-1);
    const closed = new Uint8Array(n);
    const gi = goal % nx;
    const gj = (goal / nx) | 0;
    const h = (c) => {
      const dx = Math.abs((c % nx) - gi);
      const dz = Math.abs(((c / nx) | 0) - gj);
      return Math.max(dx, dz) + (SQRT2 - 1) * Math.min(dx, dz);
    };
    // (a yard is a few thousand cells: the open list is simply searched for its least)
    const open = [start];
    g[start] = 0;
    f[start] = h(start);
    while (open.length) {
      let at = 0;
      for (let k = 1; k < open.length; k++) if (f[open[k]] < f[open[at]]) at = k;
      const cur = open[at];
      open[at] = open[open.length - 1];
      open.pop();
      if (cur === goal) break;
      if (closed[cur]) continue;
      closed[cur] = 1;
      const ci = cur % nx;
      const cj = (cur / nx) | 0;
      for (const [di, dj, cost] of STEPS) {
        const i = ci + di;
        const j = cj + dj;
        if (i < 0 || j < 0 || i >= nx || j >= nz) continue;
        const next = j * nx + i;
        if (blocked[next] || closed[next]) continue;
        if (di && dj && (blocked[cj * nx + i] || blocked[j * nx + ci])) continue; // no squeezing between two corners
        const ng = g[cur] + cost;
        if (ng < g[next]) {
          g[next] = ng;
          f[next] = ng + h(next);
          parent[next] = cur;
          open.push(next);
        }
      }
    }
    if (parent[goal] < 0 && goal !== start) return null;
    const cells = [];
    for (let c = goal; c >= 0; c = parent[c]) cells.push({ x: cx(c % nx), z: cz((c / nx) | 0) });
    cells.reverse();
    cells[cells.length - 1] = { x: to.x, z: to.z };
    // pulled taut: from each point, on to the farthest one in plain sight
    const route = [];
    let ax = from.x;
    let az = from.z;
    let i = 0;
    while (i < cells.length - 1) {
      let j = cells.length - 1;
      while (j > i + 1 && !clearLine(ax, az, cells[j].x, cells[j].z)) j--;
      route.push(cells[j]);
      ax = cells[j].x;
      az = cells[j].z;
      i = j;
    }
    if (!route.length) route.push({ x: to.x, z: to.z });
    return route;
  }

  return {
    path,
    gapAt, // how far a spot stands clear of everything here (negative: inside something)
    free: (p) => gapAt(p.x, p.z) >= clearance - 0.02, // a man may stand there
    length: (from, route) => route.reduce((sum, p, i) => sum + Math.hypot(p.x - (i ? route[i - 1].x : from.x), p.z - (i ? route[i - 1].z : from.z)), 0),
  };
}
