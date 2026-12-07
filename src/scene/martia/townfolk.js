// THE TOWNSFOLK — src/scene/martia/townfolk.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// Stub laid by the wiring commit (2026-12-07): it makes no one yet (both makers answer null).
//
// To hold (master design §2, §3, §7): the named people of the city, made over the university's figure
// (src/peaks/people.js createPerson) — each ONE skinned mesh, parented to ctx.scene in WORLD coordinates.
// SITES MAKE NO PEOPLE: a DISTRICT makes its own, at the places its site wrote
// (ctx.city.sites.<site>.places.<name>: WORLD { x, z, facing }), and steps, shows and hides them in its own
// update(dt) — only while he is within 60 of the site, never when ctx.quiet. No more than 15 full figures in
// any view: a room's people are shown only while he is in it or at it.
//
//   KINDS        the kinds there are: smith, apprentice, waiter, cook, barkeep, doorman, guard, knight, artificer,
//                judge, steward, stallholder, diner, rider
//   person(kind, { at, look?, seat?, chore? }) → null | a person
//       at     WORLD { x, z, facing } — where they stand (or the seat they sit: seat: true)
//       look   what tells this one from the next of their kind (a seed, or colors)
//       chore  what their hands are at (the smith's hammer, the cook's pan …)
//   walker(kind, { at, look? }) → null | a walker — a figure that belongs to no house and WALKS where it is sent
//       (the waiters): walkTo(mark) → a Promise, carry(thing | null)
//   Both come back with at least: { kind, group, x, z, turnTo(x, z), update(dt), show(on), dispose() }
//   (x, z and turnTo are what main.js's talkTo(npc, script) asks of whoever he talks with).
// The names past `person` and `walker` are the wiring commit's proposal: PEOPLE settles them, and says so.
export const KINDS = ['smith', 'apprentice', 'waiter', 'cook', 'barkeep', 'doorman', 'guard', 'knight', 'artificer', 'judge', 'steward', 'stallholder', 'diner', 'rider'];

export function person(kind, { at, look, seat, chore } = {}) {
  return null;
}

export function walker(kind, { at, look } = {}) {
  return null;
}
