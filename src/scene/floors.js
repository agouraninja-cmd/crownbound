// Floors: ground with more than one storey to it. The village has only the
// land underfoot (terrain.js: one height for every x, z); a hall with an
// upstairs, a stair, or a bridge over a path has two — the path below and the
// bridge above stand at the same x, z. So the ground here is asked from where
// a man already stands: the highest surface at (x, z) no higher than his feet
// and a step.
//
//   const floors = createFloors(land)         land(x, z): the bare ground's height
//   floors.slab({ minX, maxX, minZ, maxZ, y })   a level floor (a room, a landing, a bridge's deck)
//   floors.ramp({ minX, maxX, minZ, maxZ, axis: 'x' | 'z', y0, y1, steps? })
//                                            a stair or a slope: y0 at the low end of `axis`, y1 at the high;
//                                            steps: how many treads are DRAWN on it, each as high as the slope
//                                            reaches over its run (every stair builder draws them so)
//   floors.groundAt(x, z, fromY)            the ground a man standing at fromY finds there
//                                            (fromY Infinity: the topmost — where to stand someone put down from above)
//   floors.stepAt(x, z, fromY)              on a stair with drawn steps, how far the tread there stands above the
//                                            smooth slope he walks (0 … one rise); null on anything else. The body
//                                            rides the slope; the animator sets each FOOT on its tread (the owner,
//                                            2026-12-12: "make it so you walk on the stairs and not in them")
//
// It is all axis-aligned: whatever is built on floors is built square to x and z.
//
// The walls that go with them (colliders) may carry a height of their own,
// { …, y0, y1 } — player.js passes a man under or over one that does not
// reach him (the bridge's parapet over the path, the ground floor's walls
// under an upstairs room). And sight() is the camera's guard for such
// buildings: how far a line of sight runs before it meets one of their boxes.

const STEP = 0.45; // the most a man steps up without a leap: a stair's tread, a threshold

export function createFloors(land) {
  const surfaces = [];

  function slab({ minX, maxX, minZ, maxZ, y }) {
    const s = { minX, maxX, minZ, maxZ, at: () => y, kind: 'slab', y };
    surfaces.push(s);
    return s;
  }

  function ramp({ minX, maxX, minZ, maxZ, axis = 'x', y0, y1, steps = 0 }) {
    const lo = axis === 'x' ? minX : minZ;
    const span = (axis === 'x' ? maxX - minX : maxZ - minZ) || 1;
    const kAt = (x, z) => Math.min(1, Math.max(0, ((axis === 'x' ? x : z) - lo) / span));
    const at = (x, z) => y0 + (y1 - y0) * kAt(x, z);
    const s = { minX, maxX, minZ, maxZ, at, kind: 'ramp', axis, y0, y1 };
    if (steps >= 1) {
      // tread i of n runs over the i-th n-th of the slope, its top the higher of the slope's two ends there
      s.steps = steps;
      s.tread = (x, z) => {
        const i = Math.min(steps - 1, Math.floor(kAt(x, z) * steps));
        return Math.max(y0 + ((y1 - y0) * i) / steps, y0 + ((y1 - y0) * (i + 1)) / steps);
      };
    }
    surfaces.push(s);
    return s;
  }

  // The whole mountain has hundreds of slabs. Index the permanent ones
  // after construction. Temporary room floors stay live in the tail.
  const cells = new Map();
  const cell = n => Math.floor(n / 12);
  const key = (i, j) => i * 65536 + j;
  const empty = [];
  let fixed = 0;
  function indexStatic() {
    cells.clear();
    fixed = surfaces.length;
    for (const s of surfaces) {
      for (let i = cell(s.minX); i <= cell(s.maxX); i++) {
        for (let j = cell(s.minZ); j <= cell(s.maxZ); j++) {
          const k = key(i, j);
          if (!cells.has(k)) cells.set(k, []);
          cells.get(k).push(s);
        }
      }
    }
  }
  function nearby(x, z) {
    if (!fixed) return surfaces;
    const rows = cells.get(key(cell(x), cell(z))) ?? empty;
    return fixed === surfaces.length ? rows : rows.concat(surfaces.slice(fixed));
  }

  function groundAt(x, z, fromY = Infinity) {
    let best = land(x, z);
    const reach = fromY + STEP;
    for (const s of nearby(x, z)) {
      if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
      const h = s.at(x, z);
      if (h <= reach && h > best) best = h;
    }
    return best;
  }

  // the tread under a foot, above the slope groundAt gives there (null: no drawn step under it)
  function stepAt(x, z, fromY = Infinity) {
    let best = land(x, z);
    let up = null;
    const reach = fromY + STEP;
    for (const s of nearby(x, z)) {
      if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
      const h = s.at(x, z);
      if (h <= reach && h > best) {
        best = h;
        up = s.tread ? Math.max(0, s.tread(x, z) - h) : null;
      }
    }
    return up;
  }

  // the floor a point stands over, from where it is (for the prompt's height and the camera's floor)
  return { surfaces, indexStatic, slab, ramp, groundAt, stepAt, STEP };
}

// A collider is felt only by a man whose body reaches its height: from his
// feet to the top of his head (about 1.45) against its y0..y1. One with no
// height stands from the ground to the sky, as every collider did before.
export const BODY_HEIGHT = 1.45;
export function reaches(c, feetY) {
  if (c.y0 === undefined) return true;
  return feetY + BODY_HEIGHT > c.y0 + 0.05 && feetY < c.y1 - 0.3;
}

// The camera's guard for boxes: (x, y, z) a point, (dx, dy, dz) a unit way,
// length how far to look — how far along it is clear. Boxes are
// { minX, maxX, minY, maxY, minZ, maxZ }. The slab test: the ray's entry into
// each box it meets; the nearest is where the eye must stop.
export function boxSight(boxes) {
  return function sight(x, y, z, dx, dy, dz, length) {
    let clear = length;
    // Most of the boxes on a shared campus are far outside a camera boom.
    // Reject them before allocating the three axis tests. Moving doors and
    // temporary suite walls still participate with their current bounds.
    const endX = x + length * dx, endZ = z + length * dz;
    const x0 = Math.min(x, endX), x1 = Math.max(x, endX);
    const z0 = Math.min(z, endZ), z1 = Math.max(z, endZ);
    for (const b of boxes) {
      if (b.maxX < x0 || b.minX > x1 || b.maxZ < z0 || b.minZ > z1) continue;
      let t0 = 0;
      let t1 = clear;
      let hit = true;
      for (const [o, d, lo, hi] of [
        [x, dx, b.minX, b.maxX],
        [y, dy, b.minY, b.maxY],
        [z, dz, b.minZ, b.maxZ],
      ]) {
        if (Math.abs(d) < 1e-9) {
          if (o < lo || o > hi) {
            hit = false;
            break;
          }
          continue;
        }
        let a = (lo - o) / d;
        let c = (hi - o) / d;
        if (a > c) [a, c] = [c, a];
        if (a > t0) t0 = a;
        if (c < t1) t1 = c;
        if (t0 > t1) {
          hit = false;
          break;
        }
      }
      // a box the line starts inside of is not a wall in its way (he stands in a doorway's depth)
      if (hit && t0 > 1e-4 && t0 < clear) clear = t0;
    }
    return clear;
  };
}
