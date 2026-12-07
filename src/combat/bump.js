// The world's colliders, asked by things that are not the player: a foe put out
// of a tree, a bolt stopped by a wall, a blink that must not end inside a house,
// a foe's way round a house that stands between it and him.
// (player.js keeps its own copy of the first, which also takes away his speed.)
// The three shapes: a circle { x, z, r }, an upright rect { minX, maxX, minZ, maxZ },
// and a rect turned on the map { x, z, halfX, halfZ, cos, sin } (cottage.js turnedRect).
//
// HEIGHTS (Martia, 2026-12-07; CORE-fight's, RULINGS R10). Any of the three may carry a height of its own,
// { …, y0, y1 } — a doorway's lintel is { y0: 2.2, y1: 6 }. Every asker here passes over a collider whose
// heights do not reach a body standing on the ground: the rule is floors.js's own `reaches(c, y)`, asked with
// `y` the ground under the asker — the one optional LAST argument of each function, 0 when it is not given
// (the city's ground is 0). A collider with no heights reaches every body, from the ground to the sky, exactly
// as every collider did before (none of the old world's 972 has any), so nothing outside the city changes.
// (scripts/bench/spar.node.mjs proves both: a lintel is not solid to any of them; the baseline's colliders
// answer each of them as at the base.) Owner: CORE-fight.
import { reaches } from '../scene/floors.js';

const FAR = 1e4; // a collider parked off the map (the cart away, the plough in hand)

// is the point (x, z), grown by `pad`, inside anything solid? (y: the ground under it)
export function solidAt(colliders, x, z, pad = 0, y = 0) {
  for (const c of colliders) {
    if (!reaches(c, y)) continue; // (a lintel overhead: nothing at the ground)
    if (c.r !== undefined) {
      if (c.x > FAR) continue;
      const dx = x - c.x;
      const dz = z - c.z;
      const m = c.r + pad;
      if (dx * dx + dz * dz < m * m) return true;
    } else if (c.cos !== undefined) {
      const dx = x - c.x;
      const dz = z - c.z;
      const u = dx * c.cos - dz * c.sin;
      const w = dx * c.sin + dz * c.cos;
      if (Math.abs(u) < c.halfX + pad && Math.abs(w) < c.halfZ + pad) return true;
    } else if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) {
      return true;
    }
  }
  return false;
}

// Does the straight line from (ax, az) to (bx, bz) pass through a rect — a wall, a shut
// door, a stall? (The round things are not asked: a post or a trunk is solidAt's.) → how far
// along the line the first is met, 0…1, or -1 for none. It is worked out, not sampled, so a
// wall is found however thin it is and however long the line. (y: the ground the line runs over)
export function rectOnLine(colliders, ax, az, bx, bz, y = 0) {
  return firstRect(colliders, ax, az, bx, bz, y)?.at ?? -1;
}

// The same, with the rect itself: → { c, at } for the first met, or null.
export function firstRect(colliders, ax, az, bx, bz, y = 0) {
  let first = -1;
  let met = null;
  for (const c of colliders) {
    if (c.r !== undefined) continue;
    if (!reaches(c, y)) continue; // (a lintel: the way runs under it)
    // the line, seen in the rect's own frame (its middle at the origin, its sides square to the axes)
    let x0;
    let z0;
    let x1;
    let z1;
    let hx;
    let hz;
    if (c.cos !== undefined) {
      x0 = (ax - c.x) * c.cos - (az - c.z) * c.sin;
      z0 = (ax - c.x) * c.sin + (az - c.z) * c.cos;
      x1 = (bx - c.x) * c.cos - (bz - c.z) * c.sin;
      z1 = (bx - c.x) * c.sin + (bz - c.z) * c.cos;
      hx = c.halfX;
      hz = c.halfZ;
    } else {
      const mx = (c.minX + c.maxX) / 2;
      const mz = (c.minZ + c.maxZ) / 2;
      x0 = ax - mx;
      z0 = az - mz;
      x1 = bx - mx;
      z1 = bz - mz;
      hx = (c.maxX - c.minX) / 2;
      hz = (c.maxZ - c.minZ) / 2;
    }
    // the part of the line (from…to, of 0…1) that lies within the rect's width, then its depth
    let from = 0;
    let to = 1;
    const dx = x1 - x0;
    const dz = z1 - z0;
    if (Math.abs(dx) < 1e-9) {
      if (Math.abs(x0) >= hx) continue;
    } else {
      const a = (-hx - x0) / dx;
      const b = (hx - x0) / dx;
      from = Math.max(from, Math.min(a, b));
      to = Math.min(to, Math.max(a, b));
    }
    if (Math.abs(dz) < 1e-9) {
      if (Math.abs(z0) >= hz) continue;
    } else {
      const a = (-hz - z0) / dz;
      const b = (hz - z0) / dz;
      from = Math.max(from, Math.min(a, b));
      to = Math.min(to, Math.max(a, b));
    }
    if (from < to && (first < 0 || from < first)) {
      first = from;
      met = c;
    }
  }
  return met ? { c: met, at: first } : null;
}

// A corner of a rect (either kind), grown by `pad`: sx and sz, each 1 or -1, say which.
export function rectCorner(c, sx, sz, pad = 0) {
  if (c.cos !== undefined) {
    const u = sx * (c.halfX + pad);
    const w = sz * (c.halfZ + pad);
    return { x: c.x + u * c.cos + w * c.sin, z: c.z - u * c.sin + w * c.cos };
  }
  return { x: sx > 0 ? c.maxX + pad : c.minX - pad, z: sz > 0 ? c.maxZ + pad : c.minZ - pad };
}

// put the circle (p.x, p.z, radius) out of every collider it stands in; true if it was moved (y: the ground under it)
export function pushOut(colliders, p, radius, y = 0) {
  let moved = false;
  for (const c of colliders) {
    if (!reaches(c, y)) continue; // (a lintel: it stands under it, not in it)
    if (c.r !== undefined) {
      if (c.x > FAR) continue;
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      const m = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < m * m && d2 > 1e-6) {
        const d = Math.sqrt(d2);
        p.x = c.x + (dx / d) * m;
        p.z = c.z + (dz / d) * m;
        moved = true;
      }
    } else if (c.cos !== undefined) {
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      const u = dx * c.cos - dz * c.sin;
      const w = dx * c.sin + dz * c.cos;
      const hu = c.halfX + radius;
      const hw = c.halfZ + radius;
      if (u > -hu && u < hu && w > -hw && w < hw) {
        let pu = u;
        let pw = w;
        if (hu - Math.abs(u) < hw - Math.abs(w)) pu = u < 0 ? -hu : hu;
        else pw = w < 0 ? -hw : hw;
        p.x = c.x + pu * c.cos + pw * c.sin;
        p.z = c.z - pu * c.sin + pw * c.cos;
        moved = true;
      }
    } else {
      const minX = c.minX - radius;
      const maxX = c.maxX + radius;
      const minZ = c.minZ - radius;
      const maxZ = c.maxZ + radius;
      if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
        const l = p.x - minX;
        const r = maxX - p.x;
        const n = p.z - minZ;
        const f = maxZ - p.z;
        const least = Math.min(l, r, n, f);
        if (least === l) p.x = minX;
        else if (least === r) p.x = maxX;
        else if (least === n) p.z = minZ;
        else p.z = maxZ;
        moved = true;
      }
    }
  }
  return moved;
}

// the short way round from angle a to angle b, as a size: 0..π
export function angleBetween(a, b) {
  let d = Math.abs(a - b) % (Math.PI * 2);
  if (d > Math.PI) d = Math.PI * 2 - d;
  return d;
}
