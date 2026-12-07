// THE ROOM KIT — src/scene/martia/roomkit.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// Stub laid by the wiring commit (2026-12-07): it builds nothing yet.
//
// To hold: an enterable ROOM at y 0, made for a site's builder out of the kit's own writers and nothing else
// (src/scene/martia/citykit.js) —
//   · its shell (walls up to the two jambs of each doorway, a ceiling) and its furnishing, BAKED APART: the
//     shell with the site's static geometry (kit.add), the furnishing in the site's furnish()
//   · a real doorway he walks through: kit.doorway(mx, mz, widthAlong, facingMap) leaves the gap and writes the
//     lintel collider { y0: 2.2, y1: 6 } (a man on foot passes under it; a rider is to be stopped by it, once
//     the horse's probes carry a height — CORE's, the master design §4)
//   · a camera room, TURNED: kit.room({ id, x0, x1, z0, z1, ceilY, dist, peace }) — the eye is boxed in it in the
//     room's own frame (city.roomAt)
//   · ONE Lambert material for a whole interior, whose `emissive` follows the night (0 by day; about
//     (0.30, 0.20, 0.10) × night; a cellar a constant (0.34, 0.22, 0.10)). No light is ever added or removed.
//
//   raiseRoom(kit, spec) → { id, record (what kit.room stored), doorways (what kit.doorway returned, each),
//                            furnish(), setNight(k) }
//   spec, in MAP numbers: { id, x0, x1, z0, z1, ceilY, dist?, peace?, wall? (thickness), cellar? (bool),
//                           doors: [{ mx, mz, width, facingMap }] }
// THE EXPORT'S NAME is `raiseRoom`: the name PEOPLE's brief and the six districts' brief both use (the stub was
// first laid as `room`; nothing imported it). The spec's fields and what comes back are the wiring commit's
// proposal: PEOPLE settles them, and says so in its report.
export function raiseRoom(kit, spec) {
  return {
    id: spec?.id ?? null,
    record: null,
    doorways: [],
    furnish() {},
    setNight(k) {},
  };
}
