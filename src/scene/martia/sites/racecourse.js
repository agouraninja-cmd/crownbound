// A SITE OF MARTIA — sites/racecourse.js. Owner: RACE (with src/martia/race.js and its data).
// Stub laid by the wiring commit (2026-12-07): it builds nothing yet and is already registered in city.js's
// SITE_TABLE under the id 'racecourse', on the ground SITES.racecourse (its `stand` and its `oval`).
//
// The contract (master design §3):
//   buildRacecourse(kit, plan) → { furnish(), update?(dt, playerPos) } and nothing else.
//   · `kit` is this site's own kit (src/scene/martia/citykit.js createKit): MAP numbers in, and ONLY through its
//     writers — kit.rect / circle / room / sightBox / spot / mark / place / add / rng / doorway. Never a collider,
//     room, spot or mark literal, never toWorld. Whatever moves goes in kit.live (WORLD), placed by the world's
//     numbers the writers return.
//   · `plan` is PLAN (src/scene/martia/plan.js): read the ground from plan.SITES, never from the design's table.
//   · Called once as the city is built: write the shell here (what is solid, what stops the eye, the spots, the
//     marks and places a district will read as city.sites.racecourse). Every spot names its district: 'race'.
//   · furnish() dresses it — idempotent, called by the city the first time he comes within 40 of the ground.
//   · update(dt, playerPos) is called only while he is within 80 of the ground.
//   · A site makes NO people: the district makes its own (townfolk.js) at the places written here.
//   · A builder that throws is logged once and its site left out; the rest of the city still stands.
// To build here: the grandstand, the rails of the oval (turned rects, never strings of circles), the line, the times board,
//   the steward's place (a spot of kind 'race'), the track's centre-line as a place (an array of points).
export function buildRacecourse(kit, plan) {
  return {
    furnish() {},
    update() {},
  };
}
