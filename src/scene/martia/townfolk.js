import * as THREE from 'three';

// THE TOWNSFOLK — src/scene/martia/townfolk.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// STUB — PEOPLE's; the brief's shape (S/briefs/people-folk.md, made the contract by the lead's ruling R8,
// 2026-12-07). It makes no figure yet: each maker answers the SHAPE its figure will have, with empty parts
// (an empty group, methods that do nothing). Nothing imports it yet.
//
// To hold (master design §2, §3, §6, §7): the named people of the city, made over the university's figure
// (src/scene/peaks/people.js createPerson) — each ONE skinned mesh, in WORLD coordinates.
// SITES MAKE NO PEOPLE: a DISTRICT makes its own, at the places its site wrote
// (ctx.city.sites.<site>.places.<name>: WORLD { x, z, facing }), and steps, shows and hides them in its own
// update(dt) — only while he is within 60 of the site, never when ctx.quiet. No more than 15 full figures in
// any view: a room's people are shown only while he is in it or at it.
//
//   KINDS        the kinds there are: smith, apprentice, waiter, cook, barkeep, doorman, guard, knight, artificer,
//                judge, steward, stallholder, diner, rider
//   person(kind, { at, look?, seat?, chore?, seed }) → p
//       at     WORLD { x, z, facing } — where they stand       look   what tells this one from the next of a kind
//       seat   a seat to begin on                              chore  what their hands are at, by name
//       seed   the figure's own stream of chance (two seeds: two looks; one seed: the same figure)
//     p = { group, at, place(at), face(x, z), show(bool), update(dt, him), say?(…),
//           sit(seat), stand(), chore(name | null), nod(), wave(), point(), bow(), clap(), drink(), eat(), cheer(),
//           dispose() }
//       chores (loops): hammer, wipe, stir, carry, write, tinker, guard, flag
//   walker(kind, { at, pace, look?, seed }) → w — a figure of no house that WALKS where it is sent (waiters,
//       demonstrators): everything a person has, and
//       goTo({ x, z } | [{ x, z }…], { pace, then })   a straight line, or a list of points; no path-finding
//       carry(thing | null)                             what is in the hands
//       arrived                                         true while it has nowhere left to go
//   rider(look, { at, seed }) → r — a rider on a horse, for the racecourse's field:
//     r = { group, place({ x, z, facing }), setPace(unitsPerSecond), update(dt), show(bool), dispose() }
// What the brief leaves open, and the stub therefore does not promise: `say` (the brief marks it optional: the
// stub has none); HOW a figure comes under ctx.scene (the brief says "parented to the scene given" and gives no
// scene among the arguments: the stub's group is under nothing); `group`, `show` and `dispose` on a rider (the
// brief names place, setPace and update: the other three are the person's own, kept so that its owner can hide
// and free it). PEOPLE settles them in its report (S/reports/folk.md), which is what a district reads — never
// this stub.
export const KINDS = ['smith', 'apprentice', 'waiter', 'cook', 'barkeep', 'doorman', 'guard', 'knight', 'artificer', 'judge', 'steward', 'stallholder', 'diner', 'rider'];

// the part every figure has (empty: a group with nothing in it, and nothing done)
function figure(at) {
  return {
    group: new THREE.Group(),
    at,
    place(to) {},
    face(x, z) {},
    show(on) {},
    update(dt, him) {},
    sit(seat) {},
    stand() {},
    chore(name) {},
    nod() {},
    wave() {},
    point() {},
    bow() {},
    clap() {},
    drink() {},
    eat() {},
    cheer() {},
    dispose() {},
  };
}

export function person(kind, { at, look, seat, chore, seed } = {}) {
  return figure(at);
}

export function walker(kind, { at, pace, look, seed } = {}) {
  return {
    ...figure(at),
    goTo(to, { pace, then } = {}) {},
    carry(thing) {},
    arrived: true,
  };
}

export function rider(look, { at, seed } = {}) {
  return {
    group: new THREE.Group(),
    place({ x, z, facing } = {}) {},
    setPace(unitsPerSecond) {},
    update(dt) {},
    show(on) {},
    dispose() {},
  };
}
