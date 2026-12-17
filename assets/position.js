// A saved height selects the floor in multi-storey buildings. Always let the
// current terrain place the player, and discard locations no longer walkable.
export function resumePoint(point, { bound, groundAt }) {
  if (!point) return null;
  const { x, y, z, facing } = point;
  if (![x, y, z, facing].every(Number.isFinite)) return null;
  const edge = bound.clamp ? bound.clamp(point) : null;
  if (edge && Math.hypot(edge.x - x, edge.z - z) > 0.001) return null;
  if (!bound.clamp && Math.hypot(x - bound.x, z - bound.z) > bound.r) return null;
  const floor = groundAt(x, z, y);
  if (!Number.isFinite(floor) || Math.abs(floor - y) > 0.5) return null;
  return { x, y: floor, z, facing };
}

export function trackPosition(player, state, canSave, save) {
  function checkpoint() {
    if (!canSave() || player.hp <= 0 || player.airborne || player.swimming ||
        player.ropeSwing || player.campusTransit || player.shaped || player.mode === 'sleep') return;
    const { x, y, z } = player.pos;
    const { facing } = player;
    if (![x, y, z, facing].every(Number.isFinite)) return;
    const last = state.lastPosition;
    if (last && Math.hypot(last.x - x, last.y - y, last.z - z) < 0.001 &&
        Math.abs(last.facing - facing) < 0.001) return;
    state.lastPosition = { x, y, z, facing };
    save();
  }

  // Save promptly after stopping, and periodically on a long walk. Capture
  // lifecycle events before the account's upload handlers flush the save.
  let nextMovingSave = 0;
  window.setInterval(() => {
    const now = performance.now();
    if (player.vel.lengthSq() > 0.01 && now < nextMovingSave) return;
    nextMovingSave = now + 5000;
    checkpoint();
  }, 500);
  window.addEventListener('pagehide', checkpoint, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) checkpoint();
  }, true);
  return checkpoint;
}
