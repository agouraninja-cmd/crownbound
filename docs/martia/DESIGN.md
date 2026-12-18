> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# MARTIA — the master design, v3 (the lead's; every builder works to this)

> **docs/martia/RULINGS.md WINS over this design wherever the two differ** (R1…R27, written after the wiring was built and the
> briefs audited): for example the duelist is a LOOK, not a kind (R18, R25); the race's 5 coins are an entry fee (R23).

v3 takes in three critics' findings (feasibility; the owner's intent; the build plan). The owner's request is quoted at the end.
Maps of today's code (world, player, people, gear, economy, sweep, kits, tests — the build's survey of the code, not kept in the repo) were read
as each brief named. Where this design and a map disagree, THIS DESIGN WINS; if you
believe the design is wrong, say so in your report rather than quietly diverging.

## 0. Decisions (do not reopen)

1. **Name**: the city is **Martia** (`CONFIG.realm.city`), read from config wherever the player reads it. The name is
   never explained in the game (no founder's legend, no god, no planet).
2. **Base**: this branch contains v5 (The Four Paths, the Ascension). Martia is built on it.
3. **"Knights"** = the RANK Knight or above (`rankStep(rank) >= 2`), any path.
4. **Size**: footprint **B** on the town's map frame: `CITY = { x0: −140, x1: 140, z0: −310, z1: −24 }` (280 × 286 =
   80,080: ten times the ground Brackenley's houses and yards cover, four times its whole clearing). `plan.js` cuts
   blocks from a street list, so a later growth adds streets and blocks north and east; the named SITES do not move.
5. **Frame**: the MAP FRAME (x east, z south, north = −z; anchor world (134, 294), turned by `TURN`; `toWorld` /
   `toMap` / `mapToWorldFacing` unchanged). Static city geometry is built in map coordinates under ONE root turned by
   `TURN`. Everything that MOVES or is animated (figures, horses, the crowd, door leaves) lives in an UNTURNED group
   (`ctx.live`) in WORLD coordinates — every animator in this game reads world positions and facings.
6. **The old town stays as the FOREGATE** (Hugh's horse market outside the South Gate): `foregate.js`. Its church
   and market cross are gone. The east road is extended from its present end to the South Gate's sill at map (0, −24).
7. **Ids**: `'hollin'` → `'martia'` everywhere (old saves migrated; `hollin` an alias in the test world).
8. **No religion** in the game world. The university's real-world TEACHING and scenery are untouched (the owner's call).
9. **The setting** holds artificers' machines: clockwork, brass automata ("combat robots"), mechanical limbs
   ("cyberware"), aluminum, titanium. No real year or country, no gunpowder, plain modern speech.
10. **The sacred rule**: nothing in Martia pays or sells XP, streak or stamina (riding's toll is paid on the
    racecourse as anywhere). All of Martia's games share ONE purse: `CONFIG.martia.purse` = 30 coins of net winnings
    a day; past it a win pays a ribbon and a line ("The stewards have paid one man all they may today"), never coins.
    No betting on anything he does not himself do.
11. **THE CITY IS FLAT AND ONE STOREY TO WALK**: ground y = 0 everywhere inside the walls. Upper storeys are faces
    only. No walkable slab, stair, pit or floor anywhere in this build — so the horse, foes, arts, bump.js, the
    camera's ground and `player.groundAt` need no floors. Buildings he can enter are single rooms at y 0.
12. **The knights' club "under" the bar** is a windowless barrel-vaulted wine cellar built at y 0 in the heart of the
    bar's block, with no street door: he goes "down" by E at the guarded stair-head door in the bar (a fade; he is set
    at the foot of a stair that climbs to a shut door) and comes "up" the same way. In the one world, no other scene.
13. **Peace**: inside the walls `player.peaceful` is on ("No fighting in Martia's streets. The Dented Helm keeps a
    ring for that.") EXCEPT the club's duelling floor and the smith's yard (its test post). Mounted inside the walls
    she goes no faster than a trot (6) except on the racecourse; the first Shift each visit draws one friendly word
    from a guard, never a fine. No foe is spawned or led inside: foes turn for home at the gate line.
14. **Nothing he walks to Martia for is ever shut.** The clock changes dressing, the crowd and the timed shows only.
15. **Horse armor** is for show today (nothing can hurt her): the game says so honestly, and it is priced as swagger.
16. **Scarce / coveted / legacy** are never sold. Three scarce pieces exist in this build, each won at a rank that can
    use it; coveted and legacy are table rows that read "not yet found anywhere" (the campaign's).
17. **Lazy**: only `plan.js`, `martiaLand.js`, the land and the wall's ring of colliders are in the first load. The
    city itself is ONE dynamic import, built in slices when he comes within 260 of the walls (or at boot when the save
    begins him there); until `ready` the South Gate is shut (a collider and two drawn leaves).

## 1. The city on its map (map frame; the plan's hand-set skeleton)

A wall all round (2.4 thick, ~7 high; towers at the corners and about every 56), two gates (open arches: NO lintel
collider). Minimum clear widths: lanes 8, any street she may be ridden in 10. No building in a street he walks is
over 14 high except the clock tower (~20) and the gate towers.

| Place | Where (map x, z) | What |
|---|---|---|
| South Gate | x 0, z −24 (opening 7) | the east road comes in; two guards |
| Gate Square | x −16…16, z −48…−28 | a trough, the city map board, **a second Quest Board** (spot id `board`: the same panel) |
| **The Strip** | x −11…11, z −152…−48 (carriageway 12, an arcaded walk 5 each side) | the busiest street: stalls down both kerbs, the crowd, the smithy, two restaurants |
| The Smithy | east side of the Strip, lot x 11…29, z −100…−82 (open forge to the street; a small yard behind with the TEST POST) | the blacksmith |
| Clock Square | x −26…26, z −206…−152 | the clock tower (four faces, open gears, a brass jack that strikes the hour) and a fountain (a horse or an automaton) |
| North Avenue | x −5…5, z −306…−206 | to the North Gate |
| North Gate | x 0, z −310 | the road north to Highstrand; the signpost, `marks.northRoad` and the `north-road` spot just beyond (map (2, −314)) |
| **Artificers' Square** | x −104…−46, z −204…−152 | a stage and the judges' bench at its north side, benches to watch from, stalls round the edge, workshops about it |
| Gear Street | x −46…−26, z −184…−174 | joins Clock Square to the Artificers' Square |
| **The bar**, "The Dented Helm" | lot x 40…66, z −234…−208, door on the street off Clock Square's east side | the bar room (x 40…66, z −220…−208) and, walled off behind it with no street door, the CLUB vault (x 42…64, z −233…−221) |
| **Racecourse** | lot x 58…134, z −172…−36: a grandstand strip x 58…70 (the stand 12 deep, 40 long, centred on z −104); the oval east of it, centre (102, −104) (track 10 wide, straights 60, bends r 27 on the centre-line: 64 × 124 outside; lap ≈ 290) | the steward at the line, the times board |
| Restaurants | R1 lively, west side of the Strip (lot x −29…−11, z −76…−58); R2 brisk, east side (x 11…29, z −128…−112); R3 lively, on Clock Square's south-west corner (x −29…−11, z −152…−138); R4 brisk, by the racecourse's gate (x 39…54.8, z −118…−102) [lot numbers as plan.SITES builds them; corrected 2026-12-15] | §6 |
| Housing | every other block | terraces of 2- and 3-storey grey stone houses round yards |
| A garden | NW corner, x −134…−92, z −304…−256 | trees (greenery.js), benches |

The plan agent may shift a lot by a few units so streets meet squarely, but keeps every named place within 6 of the
table and PUBLISHES the final numbers as `SITES` in `plan.js`, which everything else reads (never this table).

Streets are rectangles (a hand-set list); blocks are the rectangles between them; each housing block is cut into
terraces (rows of lots 6–9 wide, 9–12 deep; 2 or 3 storeys by a seeded draw, about 55% / 45%) facing the streets
about it, a yard in the middle. One seeded stream a block for the cut, one a lot for its looks. Target 380–450 houses.

**Look**: light grey stone — pale limestone walls (three or four close greys, a few warmer), darker quoins and
bands, slate-blue and lead-grey roofs (gable-on or eaves-on, some hipped, a few dormers), small-paned windows with
pale shutters, muted timber doors, arcades on the Strip, shop boards as geometry with a pictogram, awnings in clear
colors (the Strip must read as lively), banners with chevrons, bars and beasts (never a cross or saltire) in the
knights' quarter, copper pipes, gears and thin tall chimneys in the artificers' quarter.

## 2. Who owns what (a file not listed here may not be edited: report the exact change wanted instead)

```
STATIC (first load)
src/scene/martiaLand.js      PURE: the Foregate's map (roadX, STABLE…), legacyWalkGapMap / legacyRoadGapMap (the old round and the old road, frozen), CITY, GATES, cityGapMap(mx, mz) (signed), the wall's rects                      LAND (constants frozen by the wiring commit)
src/scene/realm.js           MARTIA anchor; ROAD (the old curve bit-for-bit + an appended extension to the South Gate's sill); walkGap / regionAt / REALM_BOUND with the city rect and a stub past the North Gate                         LAND
src/scene/terrain.js         the land DRAWN and flat (y 0 where cityGap < 6, blended to the country over 6…30, applied last; exactly 0 within 6 outside every wall and gate), painted paving grey; cells 16 inside, 4 on tiles straddling the wall, in block meshes; the grid grown (NX 49, NZ 51; realm's far table 145 × 148); the north vale re-keyed to the North Gate   LAND
src/scene/greenery.js, roadside.js, scatter.js, cartday.js, src/scene/foregate.js                                                                                                                                        LAND
src/scene/martia/plan.js     PURE, seeded, node-loadable: STREETS, SQUARES, BLOCKS, LOTS, TERRACES, SITES, LANES (with `busy`), WALL, GATES, DISTRICTS, lamp / sign / stall points                                         CITY
src/scene/martia/gate.js     the static stub world.js builds: world.martia (§3); the wall's colliders appended to world.colliders; the shut gate (a collider + two leaves) until ready; starts the lazy import at gap < 260         CITY (stub by the wiring commit)
src/scene/world.js           assembly of the Foregate and world.martia; `world.home` (the list to hide); the hide rules                                                                                                       CITY (hooks by the wiring commit)
src/state/gear.js            PURE: GRADES, MATERIALS (one table), forms, prices, the rules (§5)                                                                                                                                 GEAR
src/state/martiaState.js     martiaSave, dayCount, the purse, vetMartia (calls each district's vet) — one call from state.js migrate; districts never open state.js                                                           GEAR (stub by the wiring commit)
src/state/state.js, config.js (CONFIG.martia: the purse; CONFIG.realm.city), src/player/armor.js, playerMesh.js, src/scene/horse.js (barding), src/ui/character.js, wares.js                                                 GEAR
src/main.js, src/player/player.js, playerAnim.js, camera.js, src/scene/floors.js (reaches), src/ascent/ascent.js, src/combat/foes.js, foeMesh.js, arts.js, bump.js, src/ui/talk.js, hud.js                                 CORE
src/ui/panels.js, index.html (the empty `smith` panel), src/proving/commands.js (each district exports a COMMANDS table the wiring commit already imports), scripts/smoke-martia.mjs (runner)                              LEAD

LAZY (ONE chunk: world.martia.load() imports src/scene/martia/city.js; main.js's glue imports src/martia/martia.js)
src/scene/martia/citykit.js  face-only writers: houses (walls, roofs, bands, panes, doors, arcades, boards, awnings), wall + towers + gates, paving; THE KIT WRITERS of §3                                                 CITY
src/scene/martia/city.js     buildMartia(ctx) in slices → the handle (§3); loads each site inside try/catch (a site that throws is logged once and left out)                                                                 CITY
src/scene/martia/roomkit.js  an enterable ROOM at y 0: shell + furnishing baked apart, a real doorway with a lintel collider, a camera room (turned), one emissive material per interior                                    PEOPLE
src/scene/martia/crowd.js    all walkers ONE skinned mesh on lanes (§7)                                                                                                                                                       PEOPLE
src/scene/martia/townfolk.js person / walker / rider over the raw folk figures (man.js / figure.js, body from people.js lookFor), parent = ctx.city.live (R14, R21) — kinds: smith, apprentice, waiter, cook, barkeep, doorman, guard, knight, artificer, judge, steward, stallholder, diner, rider; the built API is townfolk.js's head comment   PEOPLE
src/martia/martia.js         initMartia(game): THE GLUE — the only file main.js talks to; loads each district inside try/catch                                                                                               CORE (stub by the wiring commit)
ONE OWNER A PLACE (its site file, its district file, its data, its talk, its node harness):
  SMITHY   src/scene/martia/sites/smithy.js + src/martia/smith.js + src/martia/data/smith.js + src/ui/smith.js (+ css)
  DINING   sites/restaurants.js + src/martia/dining.js + data/dining.js
  CLUB     sites/bar.js + src/martia/club.js + data/club.js
  SQUARE   sites/square.js + src/martia/contest.js + contestClock.js (PURE) + data/contest.js
  RACE     sites/racecourse.js + src/martia/race.js + data/race.js
  STRIP    sites/strip.js (stalls, fountain, clock tower, gate square, boards, guards' posts) + src/martia/stalls.js + data/stalls.js
scripts/bench/martia-node.mjs, martia-contract.node.mjs (CITY) · gear.node.mjs (GEAR) · martia-talk.node.mjs, <district>.node.mjs (each district) · scripts/bench/martia.{html,js,mjs} (photographs, CITY)
```
Tuning numbers live in `src/martia/data/<name>.js`, never in config.js (only the purse and the city's name do).

## 3. Contracts

**FRAMES.** Everything that crosses a file boundary is WORLD unless its name ends in `Map`. A SITE file never
writes a collider, room, spot or mark literal and never calls toWorld: it calls only the KIT'S WRITERS, with MAP
numbers —
`kit.rect(mx, mz, halfX, halfZ, rotYMap = 0, { y0, y1, door })`, `kit.circle(mx, mz, r, { y0, y1 })`,
`kit.room({ id, x0, x1, z0, z1, ceilY, dist, peace = true })`, `kit.sightBox({ x0, x1, z0, z1, top })`,
`kit.spot({ id, kind, district, mx, mz, radius, label, seat?: { mx, mz, facingMap }, data? })`,
`kit.mark(name, mx, mz, { facingMap })`, `kit.place(name, value in MAP numbers: { mx, mz, facingMap? } or an array of them or a rect { x0, x1, z0, z1 })`,
`kit.add(mesh or group)` (static geometry, MAP coordinates, into the site's group), `kit.rng(seed)`.
The kit stores colliders, spots, marks, places and rooms in WORLD (facing = facingMap + TURN; a room and a rect
place become turnedRect-convention `{ x, z, halfX, halfZ, cos, sin, … }`). A doorway he may enter is
`kit.doorway(mx, mz, widthAlong, facingMap)`: it leaves the gap and writes the lintel collider `{ y0: 2.2, y1: 6 }`.
`build<Name>(kit, plan) → { furnish(), update?(dt, playerPos) }` and nothing else. furnish() is idempotent, called by
city.update the first time he comes within 40 of the site's rect (`city.furnishAll()` for benches); a site's update
is called only while he is within 80 of its rect. Colliders for the WHOLE city ≤ 1,500: walls, terraces and rails
are turned rects (one a terrace), never strings of circles.

**`world.martia`** (static, from gate.js): `{ plan, ready: Promise<handle>, handle: null | handle, load() → ready, holds(x, z), gap(x, z), marks: { southGate, northGate, northRoad } }`.
**The handle** (once built):
```
{ root, plan, holds(x, z), gap(x, z),
  colliders,                         // WORLD; already appended to world.colliders (after the Foregate's, after `statics`)
  sight(x, y, z, dx, dy, dz, length) → clear length,     // the camera guard's own signature
  roomAt(x, y, z) → null | { id, x, z, halfX, halfZ, cos, sin, ceilY, dist, peace },
  sites: { <name>: { marks, spots, places, rect } },     // WORLD — the ONLY way a district reads its site
  marks, spots,                      // all of them, WORLD
  furnishAll(), setNight(k), update(dt, playerPos, camera), stats() }
```
**Sites make no people.** A DISTRICT makes its own with `townfolk.person(kind, { at: city.sites[name].places.<x>, … })`
(places are WORLD `{ x, z, facing }`), parented to `ctx.scene`, and steps, hides and shows them in its own
`update(dt)` — only while he is within 60 of the site, never when `ctx.quiet`. The crowd is stepped by city.update.

**A district** exports `create<Name>(ctx)` → `{ id, update(dt), interact(spot) → handled, step(dt), state(), abort(reason), vet(section), busy?(), dispose?() }`, `COMMANDS` (test-world rows) and its data. `ctx` is exactly:
```
{ scene, world, city (the handle), quiet, player, camera, orbitCam, toast, caption, runTalk, talkTo, sfx, foes, arts, ascent,
  hour() → 0..24 as the sky shows it,  clock() → Date (the cart clock: runs on under &hour=; pinnable with martia.setClock),
  hail(who, text, at) — a 3.5-s tag over a head; the ONE limiter for every call-out: at most one in 6 s city-wide, never while a talk is open, never when quiet,
  later(seconds, fn), fade(seconds) → Promise — both counted in martia.update(dt): they stop while a panel is open or he travels; abortAll() drops them,
  sitDown(seat) → bool with seat = WORLD { x, z, facing, stand: { x, z } }, standUp(), seated() → seat | null   (the glue owns who is seated; a movement key stands him up → the district's abort('stood')),
  moveTo(mark) — sets him at a WORLD mark (the club's stair door), keys held through a fade,
  ride: { mounted(), placeAt(mark), hold(bool), paceCap(n | null), onCourse(bool) },
  openPanel(id) (ids: 'smith' only), facts() (the householders' reading of his real day),
  state: { spendCoins, addCoins, commit, martiaSave, dayCount, purseLeft, purseWin, rankStep, hasMet, meet, getState } }
```
Every timed thing takes `dt` from update/step; everything by the clock reads `ctx.clock()`. No setTimeout, no
setInterval, no Date.now() in a district. `window.__game.martia.<id>` is each district's handle under `?smoke=`.
`martia.abortAll(reason)` — called by the glue when he falls, is spent, travels, is deed-locked or leaves a
district's ground — calls every district's `abort(reason)`.

**Spots** never enter world.interactables. Each carries `district` and lives in ONE list owned by the glue.
main.js's nearest-action asks `martia.nearest()` first, only while the city holds him: the nearest spot with
dist < radius (or, while seated, only the seated district's spots) as `{ id, label (already a string), martia: true }`.
The E chain's FIRST branch: `if (a.martia) return martia.interact(a)`. A district hides a spot with `spot.off = true`.
`kind` ∈ `'talk' | 'sit' | 'panel' | 'door' | 'board' | 'buy' | 'race' | 'duel' | 'watch'`. Labels are plain words.

**State** (martiaState.js): `martiaSave(section)` → the LIVE object `state.martia[section]` ({} if absent); the
caller changes it and calls `commit('martia')`. `dayCount(section, key, cap)` → `{ n, left, take() }` (kept in
`state.martia.day = { date, n: {} }`, cleared when the date turns). `purseLeft()` / `purseWin(n)` → what was
actually paid of the shared 30. Meeting a city person is the existing `meet(id)` / `hasMet(id)` with ids
`martia:<who>`, all listed in MET_ELSEWHERE (they never count toward the militia). Each district's `vet(section)`
is called on load; a section that fails becomes {}. No saveVersion bump.

**Cut short**: a bout, race or meal cut short — spent stamina, a deed's sheet, his leaving its ground, a talk left,
a reload — is NO RESULT: the stake, entry or price is returned (after a reload, at the next load, from
`martia.<district>.open = { coins, date }`), the day's paid try stays used, nothing is won. None begins with less
stamina than it needs (bout 60, race 45). A meal's coins are taken as the dish is set down, its HP given at "You eat."

**Quiet is the default under `?smoke=`**: the city is live (crowd, hails, district clocks) in real play and in the
test world; under `?smoke=` only with `&martia=live`. `scripts/smoke.mjs`'s NOON is not edited.

**The duel's hook in foes.js** (CORE writes it; CLUB uses it): `foes.spawn('militia', x, z, { band: 'duel', home, stats, look, spar })`
— `stats` overrides CONFIG.foes[kind] (`{ ...CONFIG.foes[kind], ...opts.stats }`); `spar: { onHit(info) , onBlow() }` makes
the foe take no damage and deal none: a blow of his that lands calls `spar.onHit({ open, fromBehind, stunned, art })`
(open = from the end of the foe's windup until `stats.open` seconds after its blow) and the foe's own landed blow
calls `spar.onBlow()` instead of hurting him; its HP bar is hidden; band 'duel' is ignored by arc.died.

## 4. The body in the city (the core agent's)

- **Colliders**: the city's are APPENDED to `world.colliders`, after the Foregate's and after world.js takes
  `statics` (so no villager plans round them, and arts, foes, bolts, Blink, dismount and teleport all see them).
- **The horse**: `reaches(c, feetY, body = BODY_HEIGHT)` gains a body height; the rider's probes carry `y` and
  `h = 2.6`, the plough's `y`; hops `ceil(|speed|·dt / 0.28)` so a gallop cannot tunnel a wall. `player.paceCap`
  (read once in the ride step): the glue sets 6 wherever the city holds him and null while `ride.onCourse(true)`.
  `ride.placeAt(mark)` stands horse and rider at a WORLD mark facing along it, speed 0; `ride.hold(true)` raises
  `martia.holdsKeys()`, which joins `keysWithheld`.
- **Ground**: unchanged (`terrainHeight`, flat in the city). No floors, no ledges.
- **Camera**: `setInterior` takes a function: the hovel's box first, else `city.roomAt` — a TURNED room, clamped in
  the room's own frame (a patch at camera.js's room clamp); the guard is `min(village, foregate, city.sight)`.
- **E**: per §3 — `martia.nearest()` asked first while the city holds him; the E chain's FIRST branch is
  `if (a.martia) return martia.interact(a)`; the chain's last fall-through refuses an id with no panel.
- **Hide**: while `city.holds(player)`, `world.home` (a list world.js publishes: the village's groups, flora,
  scatter's near mesh, the structures, field, cart, campfire, ambient, every villager, Sir Warin's yard) is
  invisible; the land, the backdrop forest, the roadside and the Foregate stay; the village's folk and clocks are
  STEPPED exactly as today. The city's root, crowd and panes are visible only while his gap to the rect is under
  190 (the clearing's rim is never nearer than 198, so no village frame contains the city).
- **A load at Martia** always begins at `foregate.marks.spawn` (outside the walls); nothing in the city is restored
  but `state.martia`. The Foregate's old north-road mark is `foregate.marks.gateRoad`; `world.martia.marks.northRoad`
  is the only northRoad (the edge's road to Highstrand and the journey's arrival read it).
- **Peace / pace**: per §0.13, by `city.holds` with a 3-unit margin against flicker; the duelling floor and the
  smith's yard are `roomAt(...).peace === false` zones or named rects from the plan.
- **Interiors at night**: no light is ever added or removed. A room's shell and furnishing wear ONE Lambert
  material whose `emissive` follows the sky's slow beat (0 by day; about (0.30, 0.20, 0.10) × night; the cellar a
  constant (0.34, 0.22, 0.10)); flames are glow sprites.
- **The glue's hooks in main.js** (the initAscent pattern): `initMartia({...})`, `martia.update(dt)` in the one
  world's step, `martia.frame(camera)` after the camera settles, the E branch, the hide rule, `keysWithheld` /
  the deed lock asking `martia.busy()`, `travel.at` kept by region, spawn at the Foregate's mark as before.

## 5. Gear (src/state/gear.js — pure; the gear agent's)

Grades `basic < rare < scarce < coveted < legacy`. Slots: `sword`, `mace` (the two metal forms that exist, their
rank gates kept), `armor` (body), `barding` (the horse). Wood takes no material.

ONE table (edge / keen / holds for weapons; share for armor; prices sword · armor · barding; mace = sword + 2,500):

| material | grade | edge | keen | holds | sword | armor share | armor | barding |
|---|---|---|---|---|---|---|---|---|
| aluminum | basic | 0.94 | 0.04 | 120 | 1,600 | 0.07 | 450 | 150 |
| copper | basic | 0.97 | 0.10 | 30 | 1,900 | 0.09 | 550 | 180 |
| chain mail | basic | — | — | — | — | 0.10 | 650 | 220 |
| soft steel | basic | 1.00 | 0.08 | 60 | 2,500 | 0.12 | 900 | 300 |
| bronze | rare | 1.10 | 0.10 | 45 | 4,000 | 0.17 | 2,000 | 500 |
| tempered steel | rare | 1.12 | 0.08 | 90 | 5,000 | 0.185 | 2,600 | 650 |
| titanium | rare | 1.15 | 0.06 | 150 | 6,000 | 0.20 | 3,200 | 800 |
| tungsten steel, cobalt steel | scarce | 1.25 | 0.08 | 120 | never | 0.26 | never | never |
| star iron, orichalcum | coveted | 1.40 | — | — | never | 0.32 | never | never |
| adamant | legacy | 1.60 | — | — | never | 0.40 | never | never |

(The top three grades' material names are placeholders the owner may rename: keep them in the table only; history
lines for won gear name no material — "Won a scarce blade at the bandits' camp".)

Rules — **a save with no gear computes exactly v5's numbers, with ===**:
- `handDamage(state)`: the form's own `damage` untouched for wood and for a metal form with no gear row; else
  `damage × edge × (1 + sharp × keen)`. `sharp` ∈ [0, 1]: 1 when bought or honed; falls 1/`holds` for each swing or
  art that lands on a HOSTILE target (rats, foes, duelists — never the dummy, pells, butt or test post; one swing or
  art counts once). A form owned with no row (the peddler's) is soft steel at sharp 0; the first smith service writes
  its row. So a dull soft-steel blade is exactly today's blade.
- `armorShareWith(state, outfit)`: with no armor worn `return outfit` (the number itself, no arithmetic); else
  `Math.min(0.75, 1 − (1 − outfit) × (1 − share × cond))`. `cond` ∈ [0.5, 1] falls 0.02 a blow taken (the
  Ascension's hurt hook and the ring). Armor works with or without a path.
- Forms: a metal FORM is owned as today (`shop.owned` holds 'sword' / 'mace', `chest.wielded` names the form, the
  rack and `wieldedWeapon()` untouched); a gear row says only what that form is made of. Buying a sword or mace at
  the smith checks the rank gate, adds the form to `shop.owned` if absent, adds the row, wears it and puts it in
  hand. Which material a form wears is changed at the smith's "Your gear" only. Re-forging costs
  `max(new − old, 20% of new)`; won pieces cannot be re-forged. Armor and barding have no rank gate. Barding rows
  show only to a man who owns a horse (else one line sends him to Hugh).
- Services: sharpen 15 coins (a 3-second act at the grindstone: sparks, a ring); mend 1 coin a 0.01 of cond.
- Wear is written to the save at most once a second. One function each for the game, the Character page and the
  bench; the Character page adds gear rows only when he has gear (its lines for a save with none are byte-for-byte today's).
- Save: `gear: { items: [ { id, slot, mat, sharp?, cond?, won? } ], worn: { sword?, mace?, armor?, barding? } }`.
- **Scarce, won**: the boar (Knight's work) → tungsten-steel barding; the club's ladder → cobalt-steel armor; the
  bandits (Lord's work) → the chief's tungsten-steel sword. The wolves grant no gear. Granted when the work is
  finished (by arms or by wits — a question for the owner), and on load to a save that finished it before; a won
  piece is worn at once when its slot is empty or holds a lower grade. No scarce mace exists yet.
- **In the ring gear tells a little, by counters, never chance** (and wears there): every Nth PARRIED blow of his
  scores anyway, `N = round(1 / (edge − 1 + sharp × keen))` clamped 4…20, never for wood or a dull soft-steel blade;
  every Mth touch on him is turned by his armor, `M = round(1 / (share × cond))`. Both counters carry between bouts.
  The smith's panel says where gear tells: "In the work Sir Warin gives, in the ring at the Dented Helm, and in
  whatever comes after." and of weapons: "A blade's metal tells in a swordsman's arts and in anyone's plain swing."
- Looks: blade / head tinted by material (playerMesh); a worn layer in the material's color — breastplate,
  pauldrons, greaves, NEVER a helm; on the wizard's and sorcerer's outfits bracers only (it protects all the same)
  (armor.js); barding on the horse as a `buildHorse` option that draws NOTHING from the seed's stream (horse.js).

## 6. What happens in Martia

**By the clock** (dressing and shows only — nothing is shut): all stalls 8–22 (one in three at any hour); lively
kitchens 11–23, brisk kitchens always; the forge worked 8–20 (otherwise the apprentice minds the same panel);
contests every 15 minutes 10:00–22:45; the stakes race shown 8–23 (dressing: HIS races are never shut), time trials always; the bar busiest 16–2; the crowd
thick 11–23, thin (never under 40 walkers) 23–7.

**His real day in the city's mouths** (the game's purpose — one line a district, through the householders'
`facts()`): the doorman tells a man below Knight how many levels he is short; a lively waiter toasts today's done
deed; the smith remarks on his Athleticism; the club's boast. Each has a kind line for a day with no deed yet;
none counts days.

**The Strip** — food stalls: E buys a bite for 3–8 coins, eaten at once, +4 HP (never past full; hale he may still
eat for pleasure: a line). The baker also sells the loaf for the larder (10 coins, the larder's own cap, a buy
function of its own). At least six stalls of goods as dressing, a holder and one line each (cloth, pots, rope,
lamps, baskets, tools). A stallholder's call is a 3.5-second TAG over his head, at most one in 30 s, never the
speech box.

**The Smithy** — E at the forge: the smith's panel — Buy (swords, maces, armor, barding by material; a "Won, never
sold" list for the three high grades), Your gear (wear / put by / re-forge), Sharpen, Mend. The smith at the anvil
(chore `hammer`); a first-meeting line; the test post in the yard (a pell: shows the number, wears nothing).

**Restaurants** — ONE room kit, ONE waiter, four data rows. A meal mends HP only: a plate +10 (10–12 coins), a
feast to full (20–25). Lively (R1 *The Merry Ladle*, R3 *The Juggling Goose*): the waiter moves FAST (pace 1.5, a
skip in the step), jokes (at least 30 a house, one a day by seed), recommends, serves with a flourish; at most 60 s
seated, every line skippable. Brisk (R2 *Quick Plate*, R4 *The Starting Post*): there at once, three words a line,
the dish down in seconds, "Next!"; at most 12 s end to end (pace 1.3, straight lines). Different kitchens (a roast
house, a soup-and-bread kitchen, a pie counter, a noodle-bowl house; no cuisine named for a country). Flow: E at a
free chair sits him; the waiter WALKS to the table; the menu is the talk's replies, each showing its price, greyed
when he cannot pay; the dish is carried to him; "You eat."; a parting line. Standing up before the dish is down
cancels at no charge. From his third visit a house knows his usual. A handful of seated diners while he is in or
at the room.

**The Dented Helm** — the bar room is anyone's: a barkeep; a drink or a barley water, 4 coins, a line and nothing
else (no line presses him to drink; drunkenness is never a prize). The doorman at the stair-head door: below Knight
he is turned away kindly and told how many levels short he is; Knight and above pass, and the first pass makes him
a member for good (`martia.club.member`). The club: casks, racks, lanterns, tables. Knights GOSSIP about the old
king at Kingsholt (never named) and lords known by their seats on the Map (Fellgate, Saltmouth, Wendham,
Coldbrook) — a few lines a day from a long list. When a member who is a Lord or King sits, the table hushes for
ONE line ("…lovely weather, my lord"), then: "Oh, it's only {name}. He was one of us before he was one of them.
Carry on." — and the gossip goes on, some of it now about HIM. "Just have fun" is three lines, not games: a toast,
a throw of dice for nothing, a BOAST that reads today's done deed aloud as a quotation (R26: 'A toast to {name}! Done today: "{deed}".').
**The duel**: a bout is scored in TOUCHES and nothing else. No HP moves on either side (he is invulnerable for the
bout; the duelist is a `spar` foe, bar hidden; the score is six pips, first to three). After any touch both are
untouchable for 1.2 s and the duelist steps back to guard, so one art scores at most one touch. The duelist is
OPEN [SUPERSEDED by R37 and the join: open from his BLOW, hit or miss, for `open` seconds; a parried plain swing no longer throws him back] only from the end of his windup until `open` seconds after his blow (hit or miss), from behind (over 100° off
his facing), or while stunned; any other blow from his front is parried (a clash, no touch). Refused in the ring
with a line ("Hands and steel in the ring. No engines, no snares."): turrets, traps and zones; fear and root do
nothing; burn never scores. He is touched when the duelist's blow lands by the foes' own rule: stepping out is the
game. The duelist is a `militia` foe in the band `duel` with a LOOK of the duelists' table (R18, R25), five rungs (windup / cooldown / speed / open): 0.70/2.0/4.0/1.0 · 0.60/1.8/4.3/0.8 ·
0.52/1.6/4.6/0.65 · 0.45/1.4/4.9/0.6 · 0.38/1.2/5.2/0.6 [rungs 4–5 re-tuned by R38 for a human hand at 250 ms] (the fifth also breaks off one windup in four). THE LADDER:
one ladder bout a day against the next rung, stake 0 / 5 / 10 / 15 at evens (within the purse), taken before the
first blow; friendly bouts against any rung already met are free and unlimited. Five rungs won = the ladder
beaten, once (the cobalt-steel armor). It never resets; nothing is lost by staying away. When he is not in the
ring, two of the five knights spar there (the same rule) — "they can challenge each other".

**The Artificers' Square** — a contest every 15 minutes (10:00–22:45), about 3 minutes: the head judge OPENS by
stating the purpose in the owner's words ("Today: build the best long-ranged weapon!" / "…the best piece of
cyberware!" / "…the best combat robot!" — a hash of date and slot over these three); three artificers demonstrate
in turn, about 35 s each, each demonstration with a works ending and a misfires ending by seed (nine
demonstrations in all); each of three judges gives a score aloud; a winner is named. He watches from the benches
(captions, as the Great Theater). Between contests the artificers tinker and pitch at their stalls: every
invention pitched in earnest and undone by its own flaw; ONE curio is sold — the wind-up songbird (180 coins, a
home good: it sits on the hovel's shelf and sings as he comes in); the pocket compass and the spyglass are shown,
"not for sale yet". (His own entry into a contest is NOT in this build.)

**The Racecourse** — E at the steward with his own horse. A time trial is free, any number: one lap against the
clock. The STAKES RACE, once a day, 5 coins to enter: two laps against four riders (by a seed of the date, at
0.93 / 0.97 / 1.00 / 1.03 of a gallop, each on a lane −3 / −1 / +1 / +3 off the centre-line, not solid; a bump is
a small loss of pace); places 1–3 pay 20 / 10 / 5 from the purse. A clean centre-line run places third; the
inside line wins; a rail takes her pace. The board shows his best lap and best two laps beside the day's field.
The steward says it plainly: "Every horse here can run. The race is in the rider's line."

**The Foregate** — Hugh still sells the horse; his second line points at the smith for barding.

## 7. People

**The crowd** (crowd.js): ONE skinned mesh, ≤ 150 walkers, ≤ 25k triangles, `frustumCulled = false`,
`castShadow = false`, visible only while `city.holds(player)`; no colliders. Walkers LIVE WHERE HE IS: dealt only
to lanes within 90 of him, weighted by `lane.busy` (the Strip 4, squares 2, streets 1); one more than 110 off is
re-dealt, out of sight (round a corner or beyond 70), onto a lane leading toward him. They step aside from him at
1.2 + 0.5 × his speed. Density by the clock is `geometry.setDrawRange` over walkers ordered by lane, never scale 0;
walkers beyond 140 are not posed. Fallback if the bone texture fails or the skin costs over 3 ms: one CPU-posed
merged mesh capped at 60. Stallholders and seated patrons may be bodies of the same skin.
Full figures (named people) ≤ 15 in any view: a room's people are shown only while he is in or at it.
When `ctx.quiet` (the default under `?smoke=`, §3): no crowd, no hail, no event by the clock.

## 8. Proof
- `scripts/bench/martia-node.mjs`: the plan's sanity (no lot on a street; every door on a street; widths); a
  flood from the South Gate on foot (r 0.35) and as a horse (three circles r 0.31, body 2.6): every spot, door,
  seat and track point reached on foot; the horse reaches every street and the course and NO room or arcade; no
  pocket; no way out but the gates; ≤ 1,500 city colliders; crowd lanes clear of every collider; the village's and
  the roadside's colliders and the backdrop forest identical to the BASELINE DUMP the wiring commit writes from the committed rename (index, shape, numbers — never a number from this document), less exactly the Foregate trees weeded for the wall, listed by index.
- Weight, MEASURED in a browser at the named views city-assemble.md lists (13; 2 ways each) after citykit + plan and BEFORE the districts are
  furnished: ≤ 250k triangles and ≤ 120 calls a view with the shadow pass; a SwiftShader frame ≤ 400 ms. Kit
  numbers: a house ≤ 180 fabric triangles on average (max 400), panes ≤ 30; a block ≤ 64 across, its meshes
  POSITIONED at the block's centre with geometry local to it (so three's depth sort works); the fabric's head
  (walls, roofs, awnings, arcade fronts) always drawn while the city is, its tail (trim, sills, signs) within 110
  with hysteresis 100 / 120, dressing within 90; LOD tick 0.25 s; street paving one always-drawn mesh a district,
  0.03 proud with polygonOffset(−1, −1) (panes on wall planes the same); the fabric material `shadowSide: DoubleSide`.
- Budgets: first load grows ≤ 25 KB gz; the Martia chunk ≤ 220 KB gz; the city's build ≤ 1.2 s in slices of ≤ 8 ms.
- Pure benches: gear (=== identity over all twelve outfit shares and five forms; nothing above rare has a price
  or passes canBuy), every talk walked (≤ 118 letters, American spelling, the banned words of §9), the contest and
  race clocks over a week, the purse, save vetting, the cut-short refunds.
- `npm run ascent-check` and `node scripts/bench/gait-node.mjs` stay green; one browser bench draws the crowd at
  150 in SwiftShader and reports the frame.
- Smoke: `scripts/smoke-martia.mjs` — city walk (one step with the crowd ON), smith, meal, club gate by rank, duel,
  contest, race — awaiting `__game.martia.ready`, stepping by hand, clocks pinned, toasts read from `window.__seen`.

- A grep in martia-node.mjs fails on any XP, streak or stamina grant under src/martia/ (addXp, streak, refill).
- No builder starts a browser. ONE smoke agent runs each batch, one scenario at a time, nothing else heavy running:
  after the wiring commit (it must be INERT): the node benches ascent, glue, held, saves, gait + default, edge, ride,
  cart, map; after the foundation: edge, ride, cart, university, map, peaks, body, walk, house, combat, hearth,
  spent, market, proving, paths, character, ascension + the node benches + the browser weight and crowd benches;
  after each district: its own node harness only; at the end, once: everything + Martia's.

## 10. The order of work
1. **The rename and the no-religion sweep** — committed.
2. **THE WIRING COMMIT** (one agent, alone): martiaLand.js's CITY / GATES frozen; gate.js + a hand-made FIXTURE
   handle with the full §3 shape (the wall, one gate, one terrace, one turned room with a doorway) behind
   `world.martia`; martia.js's glue as a stub with EVERY main.js hook already called (nearest, interact, update, frame,
   busy, holdsKeys, abortAll, the hide rule, the peace and pace rules); gear.js as identities already called from
   applyPurchases and armorShare; martiaState.js with its one call in migrate; every site and district file as an
   empty stub already registered; the empty `smith` panel; COMMANDS tables imported; smoke-martia's runner (it
   refuses unknown scenario names); martia-contract.node.mjs (the fixture passes it; the real handle must pass it
   unchanged); the baseline collider dump. Proved inert. After it every shared file has one owner (§2).
3. **The foundation**, five owners at once: LAND · CITY (plan → kit → city) · CORE · GEAR · PEOPLE. Exit: the
   node proofs of §8, the measured weight at 12 views, the crowd's frame in SwiftShader, the batch above.
4. **The districts**, six owners at once (§2), each against the real handle, each with a node harness.
5. The Map's city plan, How to Play, the test world's commands, the guide; smoke-martia's scenarios.
6. Adversarial review in the real game; mend; the whole suite once; the notes.

If time runs short, cut in this order (each cut still leaves the owner's sentence delivered): the songbird and
goods stalls · the ladder's stakes and prize (keep friendly bouts, gossip, a toast) · race rivals and prizes (keep
the timed lap and its board) · R3 and R4 · re-forging and maces by material · the worn armor layer (keep the
tables, the blade's tint, barding) · night panes and far-mesh niceties · the Map's city zoom. Never cut: the
rename and no religion; walls, gates and ≥ 380 grey 2- and 3-storey houses; the Strip with its crowd and food
stalls; the smithy (buy, sharpen, mend, barding); two restaurants; the bar and the club gated by rank with
gossip, a duel and some fun; the artificers' stalls and one judged contest; a race on his own horse; the grades.

## 9. Words
Plain modern American English; ≤ 118 letters a speech-box line; no real year or country. NO RELIGION, and none by
the back door — one banned list shared by the sweep and `martia-talk.node.mjs`: church, chapel, abbey, minster,
monk, nun, priest, bishop, saint, holy, god(s), pray(er), bless(ing), heaven(s), hell, devil, angel, soul, sin,
sermon, parish, pilgrim, shrine, temple, altar, relic, miracle, faith, worship, amen, "good heavens", "pray tell",
"bless you", "by the saints", oath-by-anything, feast-day names, "order of" knights, crusade, graveyard, vault as a
tomb, candles in rows, a tolling bell (the city CLOCK strikes the hour). The club is a wine cellar.

## The owner's request (verbatim)
"Change the name of Hollen cross to Martia there is going to be no religion in this game. And make it a bustling city 10 times the area of brecklys villege with 2 and 3 story buildings. It will have a light grey stone theme. There will be different types of restaurants some where the waiters are nice funny full and full of energy and some where the waiters are just trying to get you your food fast. There will be a bar with an exclusive club under it only meant for knights and they can talk about the kings and lords without them knowing, they can challenge each other to a duel there or just have fun. The Artificers have a town square where they try to sell their inventions, and also have competitions with judges to see whose invention is better. The competition is targeted for a purpose. For example, a judge could say, create the best long-ranged weapon. Or create the best piece of cyberware. Or create the best combat robot. there will be a strip which will be the most popular part of the city, with lots of people walking. This is where most of the commodities will get sold, like food. There will be a blacksmith there where you can buy armor and sword, or sharpen your sword, or fix your armor. Also add armor for your horse. The wizards and sorcerers will meet in another city, so we won't worry about them. Maria is mainly for knights and artificers. You can participate in a horse racing event where you test your horses speed. The weapon and armed list goes like this basic, rare, scarce, coveted. And legecy. At basic you have soft steel, chain mill armer, copper, and aluminum then for rare you have tempered steel and titanium and bronze. You cannot buy scarce coveted or legecy in the market you have to find it in the real world by fighting or in the campaign which hasn't yet been created. Same system for the weapons and material."
