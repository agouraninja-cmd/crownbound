// THE CONTEST'S CLOCK — src/martia/contestClock.js. PURE: no DOM, no scene, no save; loadable in plain node.
// Owner: SQUARE (with contest.js). Stub laid by the wiring commit (2026-12-07).
//
// To hold: when the Artificers' Square's contests fall — one every quarter hour from 10:00 to 22:45, about
// three minutes each — and which purpose each is judged for (a hash of the date and the slot over the three),
// worked out from a Date alone, so that a bench can walk a week of them and contest.js only asks ctx.clock().
//
//   contestAt(date) → null (no contest is on at that moment) | { slot, since, purpose }   — the names are SQUARE's to settle
export function contestAt(date) {
  return null;
}
