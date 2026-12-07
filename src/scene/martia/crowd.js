import * as THREE from 'three';

// THE CROWD — src/scene/martia/crowd.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// STUB — PEOPLE's; the brief's shape (S/briefs/people-crowd.md, made the contract by the lead's ruling R8,
// 2026-12-07). No one walks yet: this answers the SHAPE the crowd will have, with empty parts, so that the
// city (city.js, which will call it) can be written against it before the crowd is. Nothing imports it yet.
//
// To hold (master design §7): every walker of the city as ONE skinned mesh on the plan's LANES — at most 150
// walkers and 25,000 triangles, frustumCulled false, castShadow false, no colliders. Walkers live where he is:
// dealt only to lanes within 90 of him, weighted by lane.busy (the Strip 4, squares 2, streets 1); one more
// than 110 off is dealt again, out of sight, onto a lane leading toward him. They step aside from him at
// 1.2 + 0.5 × his speed. Density by the clock is geometry.setDrawRange over walkers ordered so the nearest
// lanes come first, never a scale of 0; walkers beyond 140 are not posed. Never when quiet.
//
//   createCrowd({ parent, lanes, seed, max = 150 }) → { object, update(dt, him, hour, on), stats(), dispose() }
//     parent   the group the crowd's one object is put under: the city's UNTURNED group (WORLD coordinates)
//     lanes    WORLD segments { id, ax, az, bx, bz, half, busy, links: { a: [id…], b: [id…] } } — the city turns
//              the plan's LANES into these
//     seed     the crowd's own stream of chance
//     max      the most walkers there may be
//     object          what was put under `parent` (the stub: an empty group named 'martia-crowd')
//     update(dt, him, hour, on)   him = { x, z, speed } (WORLD); hour 0…24 as the sky shows it; on false
//                     hides the lot. Stepped by the city (city.js), never by a district.
//     stats()         → a plain reading for the benches. The stub: { walkers: 0, shown: 0, triangles: 0 } — the
//                     brief names no field of it: these three are a proposal, PEOPLE settles them
//     dispose()       takes the object out of `parent` and frees what it made
export function createCrowd({ parent, lanes, seed, max = 150 } = {}) {
  const object = new THREE.Group();
  object.name = 'martia-crowd';
  parent?.add(object);
  return {
    object,
    update(dt, him, hour, on) {},
    stats: () => ({ walkers: 0, shown: 0, triangles: 0 }),
    dispose() {
      object.removeFromParent();
    },
  };
}
