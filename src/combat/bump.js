// The world's colliders, asked by things that are not the player: a foe put out
// of a tree, a bolt stopped by a wall, a blink that must not end inside a house.
// (player.js keeps its own copy of the first, which also takes away his speed.)
// The three shapes: a circle { x, z, r }, an upright rect { minX, maxX, minZ, maxZ },
// and a rect turned on the map { x, z, halfX, halfZ, cos, sin } (cottage.js turnedRect).

const FAR = 1e4; // a collider parked off the map (the cart away, the plough in hand)

// is the point (x, z), grown by `pad`, inside anything solid?
export function solidAt(colliders, x, z, pad = 0) {
  for (const c of colliders) {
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

// put the circle (p.x, p.z, radius) out of every collider it stands in; true if it was moved
export function pushOut(colliders, p, radius) {
  let moved = false;
  for (const c of colliders) {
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
