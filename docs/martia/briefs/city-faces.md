> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# BRIEF — CITY · FACES: what Martia looks like (one builder; PLAN works beside you; ASSEMBLE follows)

Read the build's common brief (COMMON, not kept in the repo), then `docs/martia/briefs/city-shapes.md` (the shapes — fixed), DESIGN §1 "Look", §8 (budgets), §9.
Maps (the build's survey of the code, not kept in the repo): kits WHOLE (§4 is written for you: faces not boxes, the
measured prototype, head-first buffers, panes, arcades, the wall).

## Yours
NEW `src/scene/martia/faces.js` (the writers of city-shapes.md), NEW `scripts/bench/faces.html`, `faces.js`,
`faces.mjs` (your photo bench), NEW `scripts/bench/faces.node.mjs`. Nothing else. (citykit.js, city.js, plan.js are
others'. Of the rulings none changes your job: those for CITY bind PLAN's and ASSEMBLE's files. One touches your
REPORT — R24: the room kit's own `ROOM_STONE` is set from your `PALETTE` at the integration, so list `PALETTE`'s
keys there, and say which are the wall, the trim, the paving and the timber.)

## The job
The owner asked for "a bustling city … with 2 and 3 story buildings … a light grey stone theme". You make the stone.
Write the geometry writers of `city-shapes.md` so that a street of them reads at once as a handsome, lively,
LIGHT GREY STONE city in this game's low-poly, flat-shaded, vertex-coloured style (look at how the village and the
campus are drawn: `src/scene/cottage.js`, `src/scene/campus/stone.js`, `src/scene/kit.js` for palette habits):
- houses of 2 and 3 storeys, plainly told apart; pale limestone walls in three or four close greys and a few warmer,
  darker quoins and bands, slate-blue and lead-grey roofs (gable to the street, eaves to the street, some hipped, a
  few dormers), small-paned windows with pale shutters, muted timber doors, chimneys; variety from the lot's own
  stream (`lot.seed`) — widths, storeys, roof kind, arched or square heads, a jetty, shutter and door colors — so no
  two neighbors match and no lot re-rolls another; nothing of a lot above its eave + 4.6 (city-shapes.md: roofs,
  chimneys, dormers and pipes alike — no house over 14);
- shops (`kind: 'shop'`): a wide ground-floor window, a stall board, an awning in a clear color on about half, a
  hanging board with a pictogram (`lot.sign`) as geometry; workshops (`'workshop'`): a wide door, a copper pipe or
  two, a thin tall chimney, a gear on the board; a lot written with `{ arcade: true }` stands behind the Strip's
  arcade: no awning, no hanging board, no jetty;
- the Strip's arcade; the city wall with a walk and merlons, towers, the two gates as open arches a rider passes
  under (the passage `gate.width` clear to a height of at least 4.6, the stone within the limits city-shapes.md
  gives, NO leaves: the shut gate's leaves are gate.js's), banners with chevrons, bars and beasts — never a cross
  or a saltire, nothing religious;
- paving (streets, squares, the Strip, arcaded walks, yards) in close greys, 0.03 proud; lamps; sign boards (the
  post, the board and a pictogram: geometry only, never words — a read board's words are ASSEMBLE's).
Everything is written into soups in MAP coordinates: HEAD (big faces) / TAIL (detail) / PANES (glass) as the shapes
file says, so the assembly can draw heads far off and tails near. Faces only: no bottoms, no insides, and no party
walls — except the side wall a lot's `bareLeft` / `bareRight` asks for (city-shapes.md), written whole, ground to
roof, with its gable. Winding and normals right from every side a man can stand (the city is seen from the street,
from towers' height never — but from OUTSIDE the walls over the roofs, yes: backs and roofs must be closed to the eye).
Budgets: a house ≤ 180 fabric triangles on average (max 400), ≤ 30 panes; the rest as city-shapes.md.

## See it (you may use a browser for photographs — ONE at a time)
Make the bench `scripts/bench/faces.*` like the repo's other photo benches (`scripts/bench/martia.{html,js,mjs}`,
`armor.*`: a small page served by vite's dev server, photographed by the `.mjs` with puppeteer-core) — with two
differences. Those two expect a server already running and write their PNGs beside themselves; YOURS starts its
own dev server (vite's `createServer({ root: process.cwd(), server: { port: <a port of your own>, strictPort: true } })`
and `listen()`) and writes its PNGs to a folder of your own, so that ONE command run from your snapshot —
`node scripts/bench/faces.mjs` — does everything (never a server in one heavy call and the bench in
another: the second waits for the first). End it, in a `finally`, by closing the browser and then
`process.exit(code)`: the server lives in the bench's own process and goes with it. Do not hang the exit on
`await server.close()` — while vite's first scan of the dependencies runs it never settles, and node then leaves
with code 13.
The page shows: a street of ~30 lots both sides with an arcade stretch, a square's corner, a wall stretch with a
tower and a gate, lit by the game's own sky at noon, at dusk and at night (panes lit by the lot's stream), from a
man's eye in the street, from across a square and from outside the wall. LOOK at the pictures (Read the PNG) and
improve until it is good: proportions, the storeys reading clearly, enough color in awnings and shutters to feel
alive, nothing z-fighting, nothing see-through (a taller house's side wall above its lower neighbor's roof is the
place to look).
Keep the best set of pictures for the lead.

## Proof — `scripts/bench/faces.node.mjs` (plain node)
Over 1,000 seeded lots of every kind, width, depth and storeys: triangles a house (mean, max) for head, tail and
panes within budget; no NaN; every vertex inside its lot's footprint (± an eave's overhang ≤ 0.5 on any side; a
jetty ≤ 0.5 and an awning, a stall board or a hanging sign ≤ 1.2, on the lot's `face` side only; never over a
neighbor's footprint); no vertex above the lot's eave + 4.6; the same lot written twice is identical; writing 450
houses takes < 150 ms. Wall, tower, gate, arcade, paving, lamp: their triangle counts; a gate's stone within
city-shapes.md's limits and its passage empty.

## Report (as COMMON asks) — plus the exact signatures as built, the palette, the measured triangle table, and where
the pictures are.
