// THE CROWD — src/scene/martia/crowd.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// Stub laid by the wiring commit (2026-12-07): no one walks yet.
//
// To hold (master design §7): every walker of the city as ONE skinned mesh on the plan's LANES — at most 150
// walkers and 25,000 triangles, frustumCulled false, castShadow false, no colliders; seen only while the city
// holds him. Walkers live where he is: dealt only to lanes within 90 of him, weighted by lane.busy (the Strip 4,
// squares 2, streets 1); one more than 110 off is dealt again, out of sight, onto a lane leading toward him.
// They step aside from him at 1.2 + 0.5 × his speed. Density by the clock is geometry.setDrawRange over walkers
// ordered by lane, never a scale of 0; walkers beyond 140 are not posed. Never when quiet.
//
//   createCrowd({ live, plan, colliders, rng }) → { mesh, update(dt, playerPos, camera, hour), setDensity(k),
//                                                    count(), dispose() }
//     live       the city's UNTURNED group (WORLD coordinates): the mesh is parented to it
//     plan       PLAN (plan.js): LANES, each with its `busy`
//     colliders  the city's (lanes are proved clear of them by the bench, not stepped round here)
//     rng        a stream of chance of the crowd's own (kit.rng of the city's kit)
// It is stepped by the city (city.js hands makeHandle a `step` that calls update), never by a district.
export function createCrowd({ live, plan, colliders, rng } = {}) {
  return {
    mesh: null,
    update(dt, playerPos, camera, hour) {},
    setDensity(k) {},
    count: () => 0,
    dispose() {},
  };
}
