> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# BRIEF — PEOPLE · CROWD: "lots of people walking" as ONE mesh (one builder)

Read the build's common brief (COMMON, not kept in the repo), `docs/martia/briefs/city-shapes.md` (LANES), DESIGN §7 WHOLE, §8 (the crowd's lines), §3 "Quiet".
Maps (the build's survey of the code, not kept in the repo): people WHOLE (§3 skin.js and what a figure costs, §5 motion, §7 throttling, §12.1 is written for
you), player §G.

## Yours
`src/scene/martia/crowd.js` (a stub from the wiring commit: keep its export name; see WIRING.md), NEW
`scripts/bench/crowd.node.mjs`, NEW `scripts/bench/crowd.{html,js,mjs}` (your browser bench). Nothing else.

## The job (DESIGN §7, exactly)
`createCrowd({ parent, lanes, seed, max = 150 })` → `{ object, update(dt, him, hour, on), stats(), dispose() }`
(RULINGS R8: THIS signature is the contract and the stub in the tree carries it; where WIRING.md part 7 still shows
the wiring's older `createCrowd({ live, plan, colliders, rng })`, that is history) where `lanes` are WORLD segments
`{ id, ax, az, bx, bz, half, busy, links: { a: [id…], b: [id…] } }` (the city turns the plan's lanes for you),
`him = { x, z, speed }`, `hour` 0…24 as the sky shows it, `on` false hides the lot.
- ALL walkers are ONE skinned mesh (one draw call, `frustumCulled = false`, `castShadow = false`), ≤ 150 walkers,
  ≤ 25k triangles in all: low-poly townsfolk (men and women, a few children if cheap) in the city's clothes —
  greys, blues, russets, ochres, aprons, caps, a few artificers with goggles or a tool belt, a few knights off
  duty in surcoats with chevrons or bars; varied by a seeded stream of their own; some carry a basket or a loaf.
  They WALK (legs and arms swing in step with the distance covered, no sliding), at slightly different paces.
- They LIVE WHERE HE IS: dealt only to lanes within 90 of him, weighted by `lane.busy` (the Strip 4, squares 2,
  streets 1); a walker more than 110 off is re-dealt, out of his sight (round a corner or beyond 70), onto a lane
  leading toward him; at a lane's end he takes one of its `links` (never straight back unless it is a dead end).
  They keep to their lane's band, pass each other without piling, and step aside from him at 1.2 + 0.5 × his speed.
  No colliders, no path-finding, no scan of the world's colliders — lanes only.
- Density by the clock is `geometry.setDrawRange` over walkers ordered so the nearest lanes are first (never scale
  0): thick 11–23 (all 150), thin 23–7 (never under 40), and from 7 to 11 rising evenly from the night's count to
  150; walkers beyond 140 are not posed.
- Fallback, switched by one flag and by a measured cost (the skin costing over 3 ms a frame on the bench, or the
  bone texture failing): one CPU-posed merged mesh capped at 60.
- Deterministic for a seed and a clock; nothing by `Date.now()` or `Math.random()`; everything from `dt` and `hour`.

## See it and measure it (a browser, ONE at a time: run it as COMMON's PHOTO BENCH rule gives, from your snapshot)
`scripts/bench/crowd.mjs`: a flat street scene with a lane graph like the Strip's (use `plan.js`'s LANES if the
PLAN builder has filled them when you get there; else a hand-made graph of the same shape: a 104-long street 22
wide with two cross streets and a square), 150 walkers, a camera at a man's eye and one above; report the frame
time in SwiftShader with and without the crowd and the JS cost of `update` (ms); photographs to
a folder of your own. LOOK at them: do they read as people walking a busy street? Fix what does not.

## Proof — `scripts/bench/crowd.node.mjs` (plain node, `all good`)
Step 10 minutes of game time at dt 1/30 with him walking the Strip end to end (on plan.js's LANES if PLAN has filled them, else on the same hand-made
Strip-shaped graph as the browser bench; the integration reruns this proof on the real LANES) and standing still: every walker
always inside some lane's band; none within 0.7 of him for more than a moment; ≥ 60% of walkers on `busy: 4` lanes
when he stands on the Strip; no walker posed beyond 140; re-deals never happen within 70 of him in the open;
the count by hour (150 from 11 to 23, ≥ 40 from 23 to 7, never falling from 7 to 11 and with no jump at either
end); the same seed and inputs give the same positions; `update` under
0.6 ms a step on this machine for 150; one mesh, ≤ 25k triangles, bones within the texture's limit.
