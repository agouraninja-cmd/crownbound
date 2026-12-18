> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# CITY — the shapes the plan, the faces and the assembly agree on (fixed by the lead; PLAN and FACES build to it at the same time)

All numbers are MAP numbers (x east, z south, north = −z; `CITY = { x0: −140, x1: 140, z0: −310, z1: −24 }`).
`face` is the side of a lot or terrace its DOORS are on, as the outward direction of that front: `'n'` (−z), `'s'` (+z),
`'e'` (+x), `'w'` (−x). Every rect is axis-aligned on the map: `{ x0, x1, z0, z1 }` with x0 < x1, z0 < z1.
`district` in the plan is a QUARTER — one of the DISTRICTS ids — never one of the glue's six district ids (`smith`,
`dining`, `club`, `contest`, `race`, `stalls`), which belong to `kit.spot`.

## plan.js exports (PURE, seeded, node-loadable; the wiring commit laid the names)
```
STREETS   [{ id, x0, x1, z0, z1, kind: 'strip' | 'avenue' | 'street' | 'lane', ride: bool, busy: 1 | 2 | 4, district }]
SQUARES   [{ id, x0, x1, z0, z1, district, busy, ride: bool }]   // ride: true where a horse may cross the square (Gate Square and Clock Square at least)
BLOCKS    [{ id, x0, x1, z0, z1, kind: 'houses' | 'site' | 'garden' | 'course', district, seed, site?: siteId }]   // no block of kind 'houses' over 64 across
TERRACES  [{ id, block, x0, x1, z0, z1, face, eave, top, lots: [lotId…], arcade: bool, district }]   // ONE collider and ONE sight box each
LOTS      [{ id, terrace, block, x0, x1, z0, z1, face, w (along its street), d (depth), storeys: 2 | 3,
             kind: 'house' | 'shop' | 'workshop', seed, bareLeft: bool, bareRight: bool,
             district, sign?: 'loaf' | 'tankard' | 'boot' | 'anvil' | 'cog' | 'needle' | 'fish' | 'pot' | 'key' | 'book' }]
             // bareLeft / bareRight: LEFT and RIGHT as a man standing in the street facing the lot's front sees them. PLAN sets the flag true
             // wherever that side wall SHOWS: at a terrace's end, and wherever the neighbor on that side has fewer storeys. Where it is true
             // FACES writes that whole side wall, ground to roof, with its gable; where it is false FACES writes nothing on that side.
SITES     { <siteId>: { id, x0, x1, z0, z1, district, face?, door?: { mx, mz }, keep?: [rect…], …every field the stub has } }
             // siteIds — the keys the wiring laid in plan.js, kept EXACTLY (city.js SITE_TABLE and the contract bench read them; RULINGS R19: never renamed):
             //   southGate, gateSquare, strip, smithy, clockSquare, northAvenue, northGate, artificersSquare, gearStreet,
             //   bar (with .room and .vault — the club's vault has NO key of its own), racecourse (with .stand and .oval), r1, r2, r3, r4, garden
             // Every field the stub already has (x, z, opening, road, side, room, vault, stand, oval, name, manner, carriageway, walk, what) stays as it is: PLAN adds, never renames.
             // Three kinds. LOT sites (smithy, bar, r1…r4, racecourse, garden): a rect empty of lots, with `face` and `door` (the racecourse's door is its gate).
             // OPEN sites (gateSquare, strip, clockSquare, artificersSquare, gearStreet, northAvenue): the rect IS that street or square; no `face`, no `door`;
             // the three squares carry `keep` — the free ground no crowd lane touches, where a site's builder may stand solid things — and
             // `northAvenue` one too, at its north end beside the gate (RULINGS R24, R26: the North Gate's two guards and their post stand there;
             // the South Gate's two stand inside `gateSquare.keep`, at its south edge). RULINGS R28: no `keep` rect lies in a gate's PASSAGE —
             // the 7-wide band on the gate's line (|x − gate.x| < 3.5), through the wall and across the whole of the square or avenue the gate
             // opens on (Gate Square; North Avenue), the rider's way in and out — and nothing of the city's own (a lamp, a sign, dressing) stands in a `keep`.
             // GATE sites (southGate, northGate): the opening's rect in the wall, as the stub has them.
LANES     [{ id, ax, az, bx, bz, half (half-width of the walked band), busy: 1 | 2 | 4, district, links: { a: [laneId…], b: [laneId…] } }]
             // straight walk lines for the crowd down every street and round the squares (never through a `keep` rect), joined end to end at corners
WALL      { thick: 2.4, height: 7, runs: [{ x0, x1, z0, z1 }], towers: [{ mx, mz, r }] }
             // plan.js's OWN object (it stops re-exporting martiaLand's WALL; martiaLand.js is LAND's and is not touched): martiaLand's two numbers
             // kept (read from it, not retyped), `runs` and `towers` added. `runs` are for DRAWING only — the stone cut tower to tower, the two gate
             // openings left; together they cover exactly martiaLand's `wallRectsMap()` six rects, which are the wall's colliders (gate.js pushes
             // them at world build). The four towers that flank the gates are entries of `towers` like any other.
GATES     { south: { x: 0, z: −24, width: 7, mx: 0, mz: −24, face: 's' }, north: { x: 0, z: −310, width: 7, mx: 0, mz: −310, face: 'n' } }
             // plan.js's OWN object too: martiaLand's x / z / width kept, `mx`, `mz`, `face` added for the writers.
DISTRICTS [{ id: 'gate' | 'strip' | 'clock' | 'knights' | 'artificers' | 'course' | 'north' | 'west' | 'east', name, x0, x1, z0, z1, blocks: [blockId…] }]
LAMPS     [{ mx, mz }]
SIGNS     [{ id, mx, mz, face, text, pictogram? }]   // the few boards that must be READ: FACES's `writeSignBoard` writes the post, the board and the pictogram
             // if there is one; the WORDS are ASSEMBLE's (drawn in city.js), and every `text` passes `checkLine` of `scripts/bench/martia-words.mjs`
STALLS    [{ id, mx, mz, face, kind: 'food' | 'goods' | 'artificer' }]   // curb pitches on the Strip and the squares
PLAN      { CITY, GATES, WALL, NORTH_ROAD, STREETS, SQUARES, BLOCKS, TERRACES, LOTS, SITES, LANES, DISTRICTS, LAMPS, SIGNS, STALLS }
```
A house's eave is `3.4 + 3.0 × (storeys − 1)` above the ground (a ground storey of 3.4, upper storeys of 3.0). FACES
keeps every roof, chimney, dormer and pipe of a lot at or under its eave + 4.6 (a 3-storey house: 9.4 + 4.6 = 14,
DESIGN §1's limit). A terrace's `eave` is its LOWEST house's eave; its `top` is its TALLEST house's eave + 4.6 — PLAN
writes it by this sum alone (plan.js is pure and in the first load: it never imports faces.js).

## faces.js exports (geometry writers; no scene, no colliders, no plan logic — everything in MAP coordinates, y up from 0)
```
createSoup() → { tri(…), quad(…), …, count() (triangles), toGeometry() → BufferGeometry (position, color; flat-shaded by the material) }
PALETTE                       // the light grey stone city: wall greys (3–4 close, a few warmer), quoin / band, slate-blue and lead-grey roofs, shutters, doors, awning colors, paving greys
writeLot(out, lot, { arcade = false } = {})
                              // out = { head, tail, panes } — three soups. HEAD: the big faces (walls, roof slopes, chimneys, arcade fronts, awnings).
                              // TAIL: the detail (plinth, bands, sills, lintels, doors, shutters, shop boards, signs, dormers' trim). PANES: every window and doorway glass, unlit.
                              // arcade: the lot stands behind the Strip's arcade (its terrace's flag) — no awning, no hanging board, no jetty
                              // returns { windows: [{ index range in panes, lit (0…1 from the lot's stream) }] } so night can repaint
writeTerraceEnds / writeYardWall(out, terrace, …)      // what closes a terrace's ends and yard, if anything shows
writeArcade(out, x0, x1, z0, z1, face, bays)           // the Strip's covered walks: piers, arches, soffit (about 40 triangles a bay)
writeWallRun(out, run, WALL)  writeTower(out, tower, WALL)  writeGate(out, gate, WALL)
     // A gate is an OPEN arch: its passage is `gate.width` clear (no pier, plinth or leaf inside it) from y 0 to at least 4.6, nothing to collide with overhead.
     // All of a gate's stone lies within WALL.thick / 2 + 0.3 of the wall's line (across it) and within gate.width / 2 + 4 along it, so that the wall's own ring of
     // colliders is all that need be solid; the towers that flank it are entries of WALL.towers, written by writeTower.
     // writeGate draws NO leaves: the two leaves that stand shut until the city is built are gate.js's own (first load; ASSEMBLE's).
writePaving(soup, rect, kind: 'street' | 'square' | 'strip' | 'walk' | 'yard', seed)    // 0.03 proud of y 0, 2 triangles a cell (cells about 3), curbs where a walk meets a carriageway
writeLamp(out, mx, mz)        writeSignBoard(out, mx, mz, face, pictogram?)   // the post, the board, the pictogram if one is given — never words
```
Budgets (DESIGN §8): a house ≤ 180 fabric triangles on average (max 400), panes ≤ 30 a house; a wall stretch of 10 ≈ 46;
a tower ≈ 120; a gate ≤ 1,500; a lamp ≈ 40.
