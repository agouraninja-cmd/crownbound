> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# BRIEF — CITY · PLAN: the map of Martia as pure data (one builder; FACES works beside you; ASSEMBLE follows)

Read the build's common brief (COMMON, not kept in the repo), then `docs/martia/briefs/city-shapes.md` (the data shapes — fixed), DESIGN §0, §1, §7, §8.
Maps (the build's survey of the code, not kept in the repo): kits §4.3, §4.10, §5.1; world §12.2; player §C (the horse's
turning circle).

## Yours
`src/scene/martia/plan.js` (the wiring commit laid a stub with the export names and the SITES: keep the names, the
SITES' keys and every field they have — RULINGS R19: a site key is never renamed — and fill the rest),
NEW `scripts/bench/plan.node.mjs`. Nothing else: `martiaLand.js` is LAND's, never edit it. (Of the rulings three
touch you: R19 — the site keys; R24 and R26 — `SITES.northAvenue.keep` and where the gates' guards stand, both
written below; and R2 — if your rightful work makes a line of another owner's bench untrue, change that line
alone, in the live tree, and list it under "expected changes to existing tests"; never loosen a check.)

## The job
Lay out the whole city by hand-set streets and seeded cuts, exactly to DESIGN §1's table (each named place within 6 of
the table; publish the final numbers in `SITES`):
- STREETS: the Strip (carriageway 12 + an arcaded walk 5 each side), North Avenue, Gear Street, a street round the
  inside of the wall, the street off Clock Square's east side to the bar and on to the racecourse's gate, and the
  grid of streets and lanes that cuts the rest into BLOCKS no more than 64 across (housing blocks; the
  racecourse's block is its site's rect, 76 × 136, and the garden's its own). Lanes ≥ 8 clear; every street a
  horse may be ridden in (`ride: true`) ≥ 10; she must be able to ride from the South Gate to the racecourse's gate
  and to both gates along `ride` streets and the squares marked `ride: true` (open ground she may cross), with corners she can turn (her turning circle at a trot is about 6).
- SQUARES: Gate Square, Clock Square, the Artificers' Square. The garden (NW) and the racecourse are BLOCKS of their kind.
- Every other block is housing: cut into TERRACES facing the streets about it (rows of LOTS 6–9 wide, 9–12 deep,
  2 or 3 storeys by a seeded draw, about 55% / 45%), a yard in the middle; shops on the Strip and round the
  squares, workshops about the Artificers' Square, houses elsewhere. One seeded stream a block for the cut and one a
  lot for its looks (`lot.seed`), so changing one block never re-rolls another. **380–450 LOTS in all (every lot
  is a house of 2 or 3 storeys, whatever its `kind`).** The Strip's terraces are `arcade: true`. Each lot's
  `bareLeft` / `bareRight` and each terrace's `eave` / `top` by city-shapes.md's rules (sums over storeys: plan.js
  never imports faces.js). No terrace within 1.5 of a LOT site's rect, a gate's opening or the wall's inner face.
- SITES: keep the stub's keys and every field it has; add what city-shapes.md asks. Three kinds. LOT SITES —
  `smithy`, `bar`, `r1`…`r4`, `racecourse`, `garden`: a rect EMPTY of lots, terraces, streets, squares and lanes,
  with the street side it opens on (`face`) and its `door` point on that street (the racecourse's `door` is its
  gate). The site builders build INSIDE these rects; keep a clear apron of street in front of each door. OPEN
  SITES — `gateSquare`, `strip`, `clockSquare`, `artificersSquare`, `gearStreet`, `northAvenue`: the rect IS that
  street or square (the same numbers as its STREETS / SQUARES entry), with no `face` and no `door`; lanes and
  stalls lie in them. GATE SITES — `southGate`, `northGate`: the opening's rect in the wall, as the stub has them.
- LANES for the crowd: straight walk lines down both sides of every street and across the squares, joined at
  corners (`links`), `busy` 4 on the Strip, 2 on squares and the avenue, 1 elsewhere; each lane's band (its `half`)
  clear of every terrace, LOT site rect and wall by ≥ 0.6. None crosses the racecourse or enters a LOT site.
  Across a square the lanes run round its edge and along the lines of the streets that enter it, never through
  its middle: publish the free ground of each square as `SITES.gateSquare.keep`, `SITES.clockSquare.keep` and
  `SITES.artificersSquare.keep` — a list of rects `{ x0, x1, z0, z1 }` that no lane's band touches, big enough
  for what DESIGN §1 stands there (the trough, the boards and, on its south edge, the South Gate's two guards;
  the clock tower and the fountain; the stage, the judges' bench and the benches). RULINGS R24 and R26 stand the
  North Gate's two guards and their post at North Avenue's north end, inside the wall: publish that ground the
  same way, as `SITES.northAvenue.keep` (a rect about 2 × 3 either side of the gate's line; the avenue's lanes
  stop short of it or pass between), and see that Gate Square's `keep` has ground for two guards at its south
  edge, either side of the South Gate's line. Neither gate's PASSAGE (RULINGS R28; city-shapes.md gives the band:
  7 wide on the gate's line, across the whole of Gate Square and of North Avenue) is in a `keep`: the avenue's
  10 leaves only 1.5 a side, so widen the avenue (within the 6 the table allows: a number, never a key) to give
  the post its 2. The crowd reads no colliders: the lanes and the `keep` rects are all that keeps a walker out
  of a clock tower.
- WALL (runs with both gates' openings left, towers at the corners and about every 56) and GATES (both as
  city-shapes.md gives them: plan.js's own objects with martiaLand's numbers kept), DISTRICTS (each block in
  exactly one; a district is about 3 × 3 blocks), LAMPS (about every 16 along streets, clear of doors, of every
  crowd LANE's band and of every `keep` rect), SIGNS (the few read boards: both gates, the Strip's ends, the
  Artificers' Square, the racecourse, the bar; none in a `keep` rect), STALLS (curb pitches: at least 22 down
  the Strip, of which at least 14 `food`, toward the middle, and 6 `goods`, at the ends; and 8 `artificer`
  round the Artificers' Square; each clear of every crowd LANE's band and of the carriageway's middle 6).
Everything deterministic: two loads give the same plan to the last digit.

## Proof — `scripts/bench/plan.node.mjs` (plain node, < 10 s, one `all good: …` line, exit 1 on any fault)
- every shape per city-shapes.md (keys, types, ranges); ids unique; the SITES' sixteen keys and the stub's fields
  all there; everything inside `CITY` less the wall, except the wall's own runs and towers and the two GATE sites;
- no lot, terrace or LOT site overlaps a street, a square, another terrace or another LOT site (touching is
  fine); every OPEN site's rect equals its street's or square's; every lot's front lies on a street or square;
  every LOT site's door lies on one; widths as above; no housing block over 64;
- counts: LOTS 380–450; 2-storey 45–65%; shops on the Strip ≥ 40; terraces ≤ 330; stalls as above, by `kind`;
- a flood on a 0.5 grid over streets and squares from the South Gate: reaches the North Gate, every LOT site's
  door, every stall; along `ride` streets and the squares marked `ride: true` only (with the horse's width, 1.4 clear each side) reaches the
  racecourse's gate and both gates;
- lanes: clear as above; no lane's band touches a `keep` rect; the lane graph is ONE connected piece; total
  length reported; the Strip's share reported; `keep` is there on the three squares and on `northAvenue`, every
  rect of it inside its site's own rect, clear of both gates' passages, and holding no lamp and no sign;
- words: every SIGNS `text` and every SITES `name` passes `checkLine` of `scripts/bench/martia-words.mjs`;
- determinism: the plan built twice hashes the same.
Also draw the plan in your scratch (an SVG) — a clear drawing of the plan (streets, squares, terraces by storeys, sites named,
lanes, wall, towers, gates, stalls, lamps; north up; a scale bar) — the lead will look at it.

## Report (as COMMON asks) — and the final SITES numbers in a table, the counts, and anything in DESIGN §1 you had
to move and by how much.
