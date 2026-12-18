> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# FOUNDATION — what the six district builders build on, as it stands in the tree (the integration, 2026-12-15)

Written by the integration (item 8 of its brief) from the CODE: the tree of commit 78fb271 (it holds the
integration's last edits to city.js, faces.js and scripts/smoke-martia/city.mjs). Trust order: the code, then this file,
then RULINGS (it wins over DESIGN and WIRING), then the reports, then DESIGN and WIRING. Every proof named here is green on that tree: `npm run martia-check` (15 steps, exit 0) and the integration's
smoke runs.

## 0. Ids, files and frames
| SITE (city.js `SITE_TABLE`) | its ground (`plan.SITES` keys) | DISTRICT (martia.js `DISTRICT_TABLE`) | site file / district file |
|---|---|---|---|
| `smithy` | smithy | `smith` | sites/smithy.js / src/martia/smith.js (+ src/ui/smith.js, the panel) |
| `restaurants` | r1 r2 r3 r4 | `dining` | sites/restaurants.js / dining.js |
| `bar` | bar (its `room` and `vault`) | `club` | sites/bar.js / club.js |
| `square` | artificersSquare | `contest` | sites/square.js / contest.js + contestClock.js |
| `racecourse` | racecourse | `race` | sites/racecourse.js / race.js |
| `strip` | gateSquare strip clockSquare northAvenue | `stalls` | sites/strip.js / stalls.js |
Every stub is in place (a site returns `{ furnish() {}, update() {} }`, a district file 60 lines, `COMMANDS = []`).
MAP: x east, z south (north = −z), numbers a site writes. WORLD: what every store, the handle and `ctx` hold
(`toWorld`, facing = facingMap + TURN). A spot, mark, place, seat or room a district reads is WORLD.
`garden` (SITES.garden) is the city's own (city.js), not a district's. `gearStreet` and `southGate` / `northGate`
have no site.

## 1. The kit (src/scene/martia/citykit.js) — a SITE's only writers, MAP numbers in, WORLD stored and returned
```
kit.rect(mx, mz, halfX, halfZ, rotYMap = 0, { y0, y1, door })   → the collider (turned rect) — absent y0/y1: ground to sky
kit.circle(mx, mz, r, { y0, y1 })                                → the collider
kit.room({ id, x0, x1, z0, z1, ceilY, dist, peace = true })      → { id, site, x, z, halfX, halfZ, cos, sin, ceilY, dist, peace }
      no ceilY: a ZONE (ceilY Infinity) — the smith's yard, the duelling floor: peace: false. A zone inside a room is
      told by roomAt as the room's box under the zone's id and peace (+ `within`, `zone`).
kit.sightBox({ x0, x1, z0, z1, top, base = 0 })                  → the box (the camera may not pass it)
kit.spot({ id, kind, district, mx, mz, radius, label, seat?: { mx, mz, facingMap }, data? })
      → { id, kind, district, site, x, z, radius, label, off: false, seat?: { x, z, facing, stand: { x, z } }, data? }
      kind ∈ SPOT_KINDS = talk sit panel door board buy race duel watch. seat.stand IS the spot's own point.
kit.mark(name, mx, mz, { facingMap = 0 })                        → { x, z, facing }
kit.place(name, { mx, mz, facingMap? } | [ …those ] | { x0, x1, z0, z1 }) → WORLD point(s) (other fields carried) or a turned rect
kit.add(object3D)         static geometry in MAP coordinates, into the site's group (`martia-<site>`) → the object
kit.rng(seed = 0)         a stream of this site's own (FNV of the site id, mixed with the seed)
kit.doorway(mx, mz, widthAlong, facingMap, { thick = 0.4, y0 = 2.2, y1 = 6 })
      → { site, x, z, facing, width, lintel, jambsMap: [{ mx, mz } × 2] } — writes the LINTEL only (a man passes
      under it, a rider's 2.6 body does not); the builder writes the wall up to the two jambs.
kit.soon(fn)              (the room kit's) heavy mesh work: queued one a frame while the handle furnishes in play (R33)
kit.siteId, kit.root, kit.live, kit.group, kit.store
```
A bad input THROWS (no number, unknown kind, an id twice, a spot with no district or label or radius); city.js
builds each site in try/catch, logs it once and leaves that site out. Constants: `SHOW_WITHIN 190`,
`FURNISH_WITHIN 40`, `UPDATE_WITHIN 80`, `TURN`, `CITY_KIT 'city'`, `worldRect`, `rectHolds(r, x, z)`.
**The site's contract**: `build<Name>(kit, plan) → { furnish(), update?(dt, playerPos), setNight?(k) }`. Every kit
write happens INSIDE build<Name> (R19: makeHandle copies the stores once). furnish() makes meshes only (idempotent),
update is called within 80 of the ground (playerPos WORLD), setNight(k) for every sound site whenever the night
changes — **also before furnish()** (handle.setNight calls every site, furnished or not) and once right after it.
Worked example (a forge's shell, a yard zone, the smith's panel spot, a place for the smith):
```js
export function buildSmithy(kit, plan) {
  const S = plan.SITES.smithy;                         // x 11…29, z −100…−82, face 'w', door (11, −91)
  const forge = raiseRoom(kit, { id: 'forge', x0: 11, x1: 21, z0: -100, z1: -88, open: 'w', style: 'workshop' });
  forge.hearth({ side: 'e', at: -94, kind: 'forge' });
  kit.room({ id: 'yard', x0: 21, x1: 29, z0: -100, z1: -88, peace: false });          // a zone: no ceilY
  kit.spot({ id: 'anvil', kind: 'panel', district: 'smith', mx: 13, mz: -91, radius: 2, label: 'Talk to the smith' });
  kit.place('smith', { mx: 15, mz: -92, facingMap: -Math.PI / 2 });
  return { furnish: () => forge.finish(), update: (dt, p) => forge.near(p), setNight: (k) => forge.setGlow(k) };
}
```

## 2. The handle as a district reads it: `ctx.city` (= world.martia.handle; WORLD throughout)
`root` (MAP group, turned), `live` (UNTURNED group, WORLD: people and whatever moves go here — R14, R21), `plan`,
`holds(x, z)`, `gap(x, z)` (signed, negative inside), `colliders`, `sight(...)`, `roomAt(x, y, z)` (y = his feet),
`sites.<site> = { marks, spots, places, rect, rects, rooms, doorways }`, `marks` (the city's bare, a site's as
`<site>.<name>`), `spots`, `rooms`, `doorways`, `furnishAll()`, `setNight(k)`, `update(dt, playerPos, camera, { riding })`,
`stats()`. `live` and `root` are shown only while his gap is under 190. A district never imports its site file.

## 3. The room kit (src/scene/martia/roomkit.js): `raiseRoom(kit, spec) → room`
spec `{ id, x0, x1, z0, z1 (OUTER footprint), height = 3.4 (vault 4.2), storeysAbove = 1 (0…2), style ('tavern' |
'dining' | 'workshop' | 'cellar' | overrides), doors: [{ side 'n'|'s'|'e'|'w', at, width = 1.6 }], open: side,
windows: [{ side, at, width = 1.2 }], peace = true, vault = false, emissive, roof 'gable'|'flat', chimneys: [{ mx, mz }],
upperWindows = true }`. Writes AT ONCE: walls (WALL_T 0.5 turned rects), doorways (lintel 2.2…6), sight boxes,
kit.room (ceilY, dist, peace), the shell mesh; furn is empty and hidden. raiseRoom checks the whole spec before its
first write (a throw leaves the stores clean).
Room members: `id, rect, inner, floorY 0, record, shell, shellInside, furn, doors [{ side, at, width, mx, mz,
outside: { mx, mz, facingMap }, inside: {…}, doorway }], seats, inside(mx, mz), against(side, at, depth)`, and
`put(prop, { mx, mz, facingMap, y, solid, live })`, `table({ mx, mz, seats = 4, facingMap, round, benches, cloth,
things })` → `{ seats, collider, top }`, `bench({ mx, mz, len = 1.6, facingMap, back })`, `stool({ mx, mz, facingMap })`
(no collider), `counter({ mx, mz, len = 3, facingMap, depth = 0.62 } | { side, at })` → `{ front, behind, top, collider }`,
`hearth({ side, at, kind 'fire'|'forge'|'stove', w })` → `{ fire, front, collider }`, `cask`, `rack({ with })`, `lantern`,
`stair({ side, at })` → `{ foot, door, top, collider }` (drawn, never walked), `door`, `hatch`, `sign({ side, at,
pictogram })`, `finish()`, `near(playerPos WORLD) → bool`, `setGlow(k)` (safe before finish), `audit() → [faults]`,
`stats()`, `material`, `height`, `ceilY`, `vault`, `open`, `doorways`. Every table/bench/counter/hearth/cask/rack/
stair/put({ solid }) writes its collider WHEN CALLED: call them inside build<Name>.
A seat: `{ mx, mz, facingMap, stand: { mx, mz } }` (MAP). **Set the solids down before the tables** (a stand point is
chosen clear of what stands THEN); a long table ≥ 1.0 off any wall (R33); ask `room.audit()` in your bench.
Exports: `SEAT_H 0.46`, `TABLE_H 0.76`, `COUNTER_H 1.05`, `WALL_T 0.5`, `DOOR_H 2.2`, `STOREY 3.0`,
`NEAR { show: 12, hide: 16, openShow: 40, openHide: 46 }`, `GLOW [0.3, 0.2, 0.1]`, `VAULT_GLOW [0.34, 0.22, 0.1]`,
`BUDGET { shellTris: 1200, furnTris: 4000, colliders: 40 }`, `ROOM_STYLES`, `PICTOGRAMS` (none anvil mug plate helm
horseshoe gear goose pie bowl ladle sword — the room kit's own list; faces.js has another for house signs).
`ROOM_STONE` keys (each read from faces.js PALETTE, R24): wall=PALETTE.wall, wallUpper=walls[2], inner=wallDark,
plinth, quoin, band, sill=trim, roof, roofCourse=roofs[2], ridge, timber, shutter=shutters[3], glass, chimney; the room
kit's own: lid 0x6d6b68, cap 0xa3a19b. A seat is registered by the SITE (R24):
```js
const t = room.table({ mx: 45, mz: -212, seats: 4 });
t.seats.forEach((s, i) => kit.spot({ id: `seat${i}`, kind: 'sit', district: 'club', mx: s.stand.mx, mz: s.stand.mz,
  radius: 0.9, label: 'Sit down', seat: { mx: s.mx, mz: s.mz, facingMap: s.facingMap } }));
```

## 4. The townsfolk (src/scene/martia/townfolk.js) — WORLD in, the district's own
`person(kind, { parent, at: { x, z, facing }, look?, seat?, chore?, phase?, seed? }) → p` with `group, kind, woman,
size, seed, at, x, z, seated, shown, hit, working, place(at), face(x, z), turnTo(x, z), turnBack(), show(bool),
update(dt, him), say(on), sit(seat) → bool, stand() → bool, chore(name | null, { phase }) → bool, carry(thing | null,
{ high }), nod/wave/point/bow/clap/drink/eat/cheer(), gesture(name), headAt(out), dispose(), rig`.
`walker(kind, { parent, at, pace = 1.3, look?, seed? })` adds `goTo(point | points, { pace, then }) → bool, arrived,
speed, stop()`. `rider(look, { parent, at, seed })` → `{ group, horse, place, setPace(u/s), update(dt), show, dispose }`.
`bout(a, b) → bool` (two standing knights ~1.8 apart). `KINDS`: smith apprentice waiter cook barkeep doorman guard
knight artificer judge steward stallholder diner rider. `CHORES`: hammer bellows wipe stir carry write tinker guard flag
spar fold (+ any chores.js row; 'tinker-low'). `GESTURES`: nod wave point bow clap drink eat cheer. `SEAT_H 0.46`.
Joints turned every call within 22 of `him`, one call in four to 60, none beyond. One draw a figure (+1 for a tool).
```js
const smith = person('smith', { parent: ctx.city.live, at: ctx.city.sites.smithy.places.smith, chore: 'hammer', seed: 7 });
// each update(dt): if (near) smith.update(dt, ctx.player.group.position); if (smith.hit === 'clang') ctx.sfx…;
// E: await ctx.talkTo(smith, async (t) => …)   — the person itself, never a copy
```
Heights the folk assume (FOLK's report): the smith's anvil face ~0.57 above his feet, 0.6 ahead; the barkeep's `wipe`
works a counter ~0.83 high, 0.4 before him — **the room kit's counter is COUNTER_H 1.05**: put the barkeep at a lower
board of your own, or accept his hands 0.2 under the top; artificers `tinker` at ~0.85; judges `write` at ~0.74
(TABLE_H 0.76 suits).

## 5. The crowd (src/scene/martia/crowd.js) — the CITY's, never a district's
city.js makes it (`createCrowd({ parent: live, lanes, seed, max: 150, pause })`, awaited in steps: R34) and steps it
in its own update with `him = { x, z, speed, r }` (r 1.6 while he rides: R33), on while his gap to the CITY rect is
under 40 (R29), and ONLY when not quiet: under `?smoke=` the crowd exists only with `&martia=live`, which the ONE
scenario `city-crowd` passes. A district never creates, steps or reads the crowd, and never counts its walkers in its
figure ceiling. Walkers keep to `plan.LANES`' bands and read no colliders: nothing solid of yours on a lane's band.
`crowdCount(hour)` (pure): all 150 from 11 to 23, 30% (≥ 40) from 23 to 7, rising 7→11.

## 6. The glue's `ctx` (src/martia/martia.js) — EXACTLY 28 members (ride 5, state 11)
`scene, world, city, quiet, player, camera, orbitCam, toast, caption, runTalk, talkTo, sfx, foes, arts, ascent,
hour() → 0..24, clock() → Date (pinned by glue.setClock), hail(who, text, at) → let through? (one in 6 s city-wide,
never in a talk, never quiet), later(s, fn) → cancel, fade(s) → Promise<bool>, sitDown(seat) → bool, standUp(),
seated() → seat | null, moveTo(mark) → bool, ride { mounted(), placeAt(mark), hold(bool), paceCap(n | null),
onCourse(bool) }, openPanel(id) ('smith' | 'board' | 'map' only), facts(), state { spendCoins, addCoins, commit,
martiaSave, dayCount, purseLeft, purseWin, rankStep, hasMet, meet, getState }`.
`spendCoins(n)` → `{ ok: true }` | `{ ok: false, why: 'coins', have }` (test `.ok`); `addCoins(n)` → nothing;
`purseWin(n)` → coins actually paid (min(floor n, purseLeft())); `dayCount(section, key, cap)` → `{ n, left, take() }`;
`martiaSave(section)` → the LIVE object (`'day'` throws: the tallies' own); `commit(reason = 'martia')` saves.
**`facts()`** (main.js; householdTalk.js `facts` + R24's two): `name` ('' when none), `doneToday` (texts of today's
done deeds, []), `deedsDone`, `waiting [{ text, plan }]`, `leftOver`, `stats { ath, int, wis, inf }` (level + fraction),
`weekly { text, done }`, `monthly`, `epic { text, pct }`, `met`, `unmet`, `day`, `days` (not for a district's mouth),
`rats`, `job`, `ridges`, `rows`, `coins`, `cudgel`, `saved`, `loaves`, `dummy`, `wounded`, `hour` (a WHOLE hour,
`getHours()`: use ctx.hour() for time), `night`, `moonLit`, `waxing`, `slept`, `cart`, `sleepHours`. In node there is
no main.js: the contract bench's fake game hands its own facts.
**A priced reply**: a reply is a string or `{ text, price?, off? }`; ctx.runTalk sets `off: true` on one whose price is
over his coins as each line is said; talk.js draws "3 coins" after it and greys an off one. `t.say` answers the INDEX
picked; nothing is paid by the box — the district calls spendCoins after the pick. Always give one free reply.
```js
await ctx.runTalk(async (t) => {
  const i = await t.say('The cook', 'Stew or pie?', { replies: [{ text: 'The stew.', price: 6 }, { text: 'The pie.', price: 9 }, 'Nothing, thanks.'] });
  if (i < 2 && ctx.state.spendCoins([6, 9][i]).ok) { /* set the dish down; HP at "You eat." */ }
});
```

## 7. The spar hook (src/combat/foes.js, arts.js) and `ascent.addTarget`
`ctx.foes.spawn(kind, x, z, { side, home, look, seed, band, name, stats, spar, chance }) → f`: `look` a number or a
duelist's name `'duel-1'…'duel-5'` (foeMesh.js `DUEL_LOOKS`; any other string throws); `seed` picks the BODY only;
`chance` (a number) seeds every draw the foe makes (same date + name → the same bout); `stats` over CONFIG.foes[kind];
`spar: { onHit({ open, fromBehind, stunned, art }), onBlow(), refusal?: string }` — takes and deals no damage, no HP bar,
stands in the scene (not the foes' root: the city does not hide it), onHit once a swing or cast (token), never for a
burn, only when the blow had damage > 0 (the Shout, damage 0, never scores); onBlow when its blow lands (never while
he is a ghost: R31). While a spar foe with a string `refusal` stands, `arts.refusal(art)` answers `'ring'` for every
ENGINE (turrets, traps, zones — and the Fire Pot, whose burst is a zone: R31) and ascent.js says the refusal string.
`f.guard(seconds)` (steps back, untouchable, not striking), `f.feint()` → bool (a windup broken off).
`ctx.ascent.addTarget({ x, z, r, top, alive, hostile: false, hit(damage, fromX, fromZ, fx, blow) }) → remove()` — the
test post; a hostile target throws; it never wears the blade. `ascent.homeObjects()` → warin-yard, warin, foes.
```js
const f = ctx.foes.spawn('militia', m.x, m.z, { band: 'duel', look: 'duel-3', seed: 3, chance: seedOf(date, 'rung3'),
  stats: { windup: 0.7, open: 0.5 }, spar: { onHit: (h) => score(h), onBlow: () => touched(), refusal: WORDS.ring } });
```

## 8. Gear (src/state/gear.js, PURE; may be imported) and the save's mutators
Read: `materialById, gradeIndex, pieceExists(slot, mat), formOf(slot), priceOf(slot, mat), reforgePrice(slot, from,
to), sharpenPrice(), mendPrice(cond), canBuy(state, slot, mat) → { ok, price } | { ok: false, why: 'unknown'|'grade'|
'rank'|'horse'|'coins', … }, canSharpen(state, slot), canMend(state, slot), handDamage(state, form), armorShareWith(state,
outfit), wornRow(state, slot), wornGear(state) → { sword?, mace?, armor?, barding? }, gearRows(state) (a peddler's form
is a VIRTUAL row), hasGear, heldSlot`. Tables: `GRADES, SLOTS (sword mace armor barding), MATERIALS (12), WON, WEAR,
SHARPEN_PRICE 15, MACE_OVER_SWORD 2500`. **The ring's counters**: `parryBreakEvery(state)` (every Nth parried blow
scores anyway; 0 = never; held 4…20) and `armorTurnEvery(state)` (every Mth touch on him is turned; 0 with no armor).
Write (pure: change the state handed in, never save — the caller commits and emits 'gear'): `addGearRow(state, slot,
mat, extra)`, `grantWon(state, 'boar'|'bandits'|'ladder')` → row | null (once ever; history line), `owedWon(state)`
(the ladder is owed when `state.martia.club.beaten === true`), `wonNotice(which)` → the one line, `giveGear(state, slot,
mat)` (the TEST WORLD's: any grade, no coins), `setWear(state, slot, { sharp, cond })` (test world), `vetGear`. Wear
hooks `blowLanded(target)`, `blowTaken()` are bound by state.js (≤ one save + 'gear' a second). A district reaches the
save through ctx.state only; only the smithy's own two files may import state.js (their brief).
```js
// the fifth rung falls (R26): the field, then the PURE grant, then ONE commit with 'gear'
ctx.state.martiaSave('club').beaten = true;
if (grantWon(ctx.state.getState(), 'ladder')) ctx.state.commit('gear'); // main.js hears 'gear': dresses him, toasts wonNotice('ladder') once (R32)
else ctx.state.commit('martia');                                          // already given: grantWon answers null
```
main.js's 'gear' listener only TELLS a won row that appeared and re-reads the body: it grants nothing. Only the
load (state.js: owedWon → grantWon) and the caller of `grantWon` give a piece, so a `beaten` committed with
'martia' alone waits for the next load (the R26 re-grant in `abort('reload')` is the same two calls).

## 9. LOOKS: the barding alone (src/scene/horse.js, first load)
`bardingModel(mat, { cloth = 0x8c3a2e })` → a NEW Group (one baked mesh, castShadow) of the barding in a horse's
standing pose, hooves' ground at its origin, facing +z, scaled as a horse is; `null` for an unknown material. The
caller keeps and disposes it. For the smith's horse-form: `kit.add(…)` is MAP, so a district adds it to ctx.city.live
at a WORLD place (it changes with his choice: R21).
```js
const form = bardingModel('bronze'); form.position.set(p.x, 0, p.z); form.rotation.y = p.facing; ctx.city.live.add(form);
```

## 10. The plan's `SITES` (src/scene/martia/plan.js; MAP; the truth over DESIGN §1 and WIRING §2.2: R34)
| key | x0…x1 | z0…z1 | face, door, apron | keep / more |
|---|---|---|---|---|
| southGate | −3.5…3.5 | −25.2…−22.8 | opening 7 | (no site) |
| gateSquare | −16…16 | −48…−25.2 | | keep [−11.8…−3.6, −41…−27], [3.6…11.8, −41…−27]; boards `city-board`, `city-map` |
| strip | −11…11 | −152…−48 | | carriageway 12, walk 5; stalls at plan.STALLS |
| smithy | 11…29 | −100…−82 | w, (11, −91), x 7…11 z −94…−88 | |
| clockSquare | −29…29 | −206…−152 | | keep [−17…17, −196…−162] |
| northAvenue | −8…8 | −308.8…−206 | | keep [−5.6…−3.6, −307.35…−304.35], [3.6…5.6, same] |
| northGate | −3.5…3.5 | −311.2…−308.8 | road (2, −314) | (no site) |
| artificersSquare | −107…−49 | −206…−152 | | keep [−99.4…−56.6, −198.4…−159.6] |
| gearStreet | −49…−29 | −184…−174 | | (no site) |
| bar | 39…65 | −232…−206 | s, (52, −206), x 49…55 z −206…−202 | room [39…65, −218…−206], vault [41…63, −231…−219] |
| racecourse | 54.8…130.8 | −172…−36 | w, (54.8, −123), x 50.8…54.8 z −126…−120 | stand [54.8…66.8, −118…−78]; oval centre (98.8, −104), track 10, straights 60, bends r 27, lap 290 |
| r1 | −29…−11 | −76…−58 | e, (−11, −67), x −11…−7 z −70…−64 | lively, The Merry Ladle |
| r2 | 11…29 | −128…−112 | w, (11, −120), x 7…11 z −123…−117 | brisk, Quick Plate |
| r3 | −29…−11 | −152…−138 | n, (−20, −152), x −23…−17 z −156…−152 | lively, The Juggling Goose |
| r4 | 39…54.8 | −118…−102 | n, (46.9, −118), x 43.9…49.9 z −122…−118 | brisk, The Starting Post |
| garden | −130.8…−92 | −300.8…−256 | s, (−111.4, −256), x −114.4…−108.4 z −256…−252 | the city's own |
`plan.STALLS`: 32 pitches `{ id, mx, mz, face, kind, w, d }` — the Strip 16 food + 8 goods, the Artificers' Square
8 artificer; `stallRect(stall)` → its MAP rect. Also `CITY` (x −140…140, z −310…−24), `GATES`, `WALL`, `NORTH_ROAD`,
`STREETS`, `SQUARES`, `BLOCKS`, `TERRACES`, `LOTS` (392), `LANES` (419), `DISTRICTS`, `LAMPS`, `SIGNS`.
Each SITES row also carries `id`, `name`, `kind`, `what` and a `district` that is the PLAN's quarter ('strip', 'clock',
'knights', 'course', 'artificers', 'gate', 'north') — never a spot's `district` (that is martia.js's id: §0).

## 11. The palette (src/scene/martia/faces.js `PALETTE`, sRGB hex; the city's ONE source of color)
Stone (moved twice for R34 — see §12): wall 0xc7d0dd · walls c7d0dd bec8d6 d1d9e5 b7c1d0 · wallsWarm cdd1d7 c3c7cb ·
wallLight d9e1ed · wallDark a0aab9 · trim dee5f0 · band abb0b7 · quoin(s) a6aaae 9ca0a6 b0b3b7 · plinth 8b95a2 ·
chimney b2b6ba · rampart(s) afb9c6 a7b1be b7c0cb · rampartDark 909aa8 · rampartTrim c3cbd5. Roofs: roof 58657a ·
roofs 58657a 646c76 515a67 6e757d 5d6772 · ridge 40464e · lead 777d84 · soffit a3b9ee. Wood: timber 6a4f37 ·
timberDark 47362a · doors 6a4f37 3e5446 6b3233 3c4b60 47362a 77694f · shutters a9bcc5 b2c1a2 d5ccb4 9cb3ae c4a698 bcc5cd.
Trade: shopfronts 2e4a3a 5c2b2b 2b3d5b 3a3a3d 6b5a28 2d5a5a · awnings b7302b 2d66a8 2e8a4b e1a526 d56e28 7a3a8c 1d8a8a ·
canvas efe8d6 · goods c8893a b8352e 6f9a3a e0b842 8a5a3a d9d2c2 4f7fa8 · flowers · leaf 4c7536. Metal: iron 2f3135 ·
copper b4703f · verdigris 6aa493 · brass c9a14a · steel b5bac0. Glass: glass 2b3540 · glassShop 3c4954 · glassLamp
6f6a5a · glow ffb45e. Ground: paving b9bbbb (+pavings) · pavingDark/setts 8f9194… · square c3c5c4 adb0b0 b9bbba ·
border 95999b · curb a7a6a0 · yard a59d90 9c968b ada69a. Heraldry: fields 9b2a2c 2a4e8a 2e6a3e 29292d 5a3a6e ·
charges d9b24a e8e5dc. A district's own stone reads `PALETTE` (or ROOM_STONE), never a hex of its own.
Also in faces.js for a site: `createSoup()`, `joinSoups`, `writeBanner(out, { mx, mz, y, face, device: 'chevron'|
'bars'|'beast', … })` (out = { head, tail, panes } soups; CLUB's banners, R34), `writeLamp`, `writeSignBoard`, `eaveOf`.
writeBanner draws a chevron for 'chevron', bars for 'bars' and the beast for ANY other word (R34's "star" draws the
beast, and the answer still says 'star'): there is no star. A soup becomes one draw in MAP coordinates:
`kit.add(new THREE.Mesh(joinSoups([out.head, out.tail]), new THREE.MeshLambertMaterial({ vertexColors: true,
flatShading: true })))` (city.js's own FABRIC is not exported).
The Map panel (`ctx.openPanel('map')`) has a Martia view since wave one of FINISH: the city's plan, drawn by the lazy
`src/ui/mapCity.js` from plan.js and the districts' data. STRIP's `city-map` board still reads its own list.

## 12. Where the built thing differs from DESIGN, WIRING, the rulings or the reports
1. SITES' numbers differ from DESIGN §1's table by up to 3.2 (gateSquare z1 −25.2 not −28; clockSquare x ±29 not ±26;
   northAvenue x ±8, z0 −308.8; artificersSquare x −107…−49, z0 −206; gearStreet x −49…−29; bar 39…65 × −232…−206,
   room −218…−206, vault −231…−219; racecourse 54.8…130.8, stand 54.8…66.8, oval centre x 98.8; r2 x 11…29;
   r3 x −29…−11; r4 39…54.8 × −118…−102; garden −130.8 × −300.8). SITES wins (R34).
2. DESIGN §1 names Gate Square's Quest Board spot `board`: it is `city-board` (and `city-map`) — main.js keys the
   village's waymark on `board`. DESIGN §3's `openPanel` "'smith' only" is three ids (R1).
3. DESIGN §3: people "parented to ctx.scene … never when ctx.quiet" — they go under `ctx.city.live` (R14) and are
   there under quiet (R21: quiet stops only what the CITY begins by itself). Site stubs' "whatever moves goes in
   kit.live" — it goes in the DISTRICT (R21).
4. The build's return has `setNight?(k)` (R20), and setNight is called before furnish too (§1 above). A room's
   furnishing appears a FRAME or more after furnish() in play (R33: one room finished a frame); in a bench
   `furnishAll()` finishes every room at once.
5. DESIGN §3's sightBox has no `base`; doorway no options; handle no `live`, `rooms`, `doorways`, `sites.<id>.rects /
   rooms / doorways`, and update no `opts`: all exist (§1, §2).
6. R34 says the crowd yields "about every 10" walkers: the code yields every 5 (crowd.js head). R34's stone example
   (0xcfd2d4 / 0xc6cacd) was applied and then moved further (wall 0xc7d0dd …): in the game's warm key light the first
   values rendered sand (207, 190, 158) on a sunlit front; the present ones render about (190, 180, 158) in sun
   (a pale WARM grey: the key light is 0xffe0aa) and (88, 93, 100) in shade — the means over the final build's
   city-walk-3. Roofs unchanged. ROOM_STONE follows. A district does not tint its stone to correct the sun.
7. R35 (no lone cross in a window): ground and first-storey house windows have TWO uprights and one bar (six panes;
   one upright and two bars was the first form, and the Strip's arcade roof hid the lower bar of the first-storey
   windows above it from the street: a lone cross, mended by the check of 2026-12-15); a third storey's windows,
   dormers, attic, back windows, fanlights, door lights and lanterns have no bars; a shop window has ≥ 2 uprights
   that STOP at its one bar, the transom (the light above is one pane: seen through an arch, a pier hides all but one
   upright); the room kit's ground windows two uprights and one bar, its upper windows none. A district that draws a
   window of its own keeps to the same rule (and thinks of what will stand in front of it: an upright that runs
   through a bar is a cross as soon as something hides its neighbours), AND keeps its bars in front of its glass
   in the same material or by a real depth (≥ 0.015): city.js's PANES are now pulled forward by a constant depth
   offset only (`polygonOffsetUnits −2`, factor 0); with the old slope offset the glass was drawn over the bars from
   about 10 m, partly, and a six-paned window showed a lone cross at night (seen in city-night-2, mended).
8. The far city: while he is outside FULL_IN (100) of every block, the far draw, paving and panes are each ONE mesh
   of the whole city (`martia-whole-far / -paving / -panes`); the district meshes `martia-far-<id>`,
   `martia-paving-<id>`, `martia-panes-<id>` are slices (drawRange) of the same buffers. A test reading a district's
   pane colors reads its slice `[drawRange.start, start + count)`, not the whole attribute.
9. Weight (DESIGN §8: ≤ 120 calls, ≤ 250k triangles, ≤ 400 ms in SwiftShader), the game itself, no district
   built yet (city-weight): every view 52–109 calls (strip-north-s 109, road-180 103,
   south-gate 101), the city's own ≤ 46 calls and ≤ 59k triangles; two views pass 250k by the WORLD's weight beyond
   the walls (strip-north-s 340k, road-180 276k: R34 accepts it). So the six districts SHARE, under the 120 calls,
   11 at the Strip's north end (strip-north-s 109), 17 on the road at 180, 19 at the South Gate (101), 27 over the
   wall and 36–68 in the other views: a district's whole site should be a handful of draws (bake its static
   dressing; one mesh a room's furnishing, as the room kit does; figures one draw each, within the ceilings).
10. The first load grows +26,231 B gz (integrate-c; the check's own tally +26,235 B: scripts +26,067, css +168),
    over DESIGN §8's 25 KB by about 1.2 kB (the foundation's: plan.js and gear in the first load) — the lead's call;
    a district adds NOTHING to the first load (its files are in the lazy chunk).
11. The Fire Pot is refused in the ring (R31: its burst counts as an engine); a spar foe's blow skips a ghost (R31).
12. FOLK's barkeep `wipe` works a 0.83 counter; the room kit's counter is 1.05 (§4).
13. There is no per-site collider budget in ASSEMBLE's report: a site keeps to ≤ 110 (DISTRICT-COMMON), a room to 40;
    the city's own are 421 of the 1,500 in all (martia-node).
14. The glue has no `step` (R27): `G.martia.update(dt)` steps the whole city, its timers and every district.
Every line of `docs/martia/briefs/DISTRICT-COMMON.md` (the districts' common brief) was checked against the code and is true of the tree, with two
qualifications said above: its counter height (FOLK's 0.83 against COUNTER_H 1.05, item 12) and setNight's first
call (before furnish, item 4). Its "(if none is given: ≤ 110 colliders)" applies: ASSEMBLE gives none (item 13).

## 13. What a district must NOT do (learned in the integration)
- Never load with `&martia=live` in a smoke scenario (only `city-crowd` may: the runner's rule 5); never assert on
  the crowd.
- Never call your district's `step(dt)` and `G.martia.update(dt)` in one tick (your clock runs twice: R21, R27); a
  `later` or `fade` advances only in `G.martia.update(dt)`.
- Never write through the kit after build<Name> returns (furnish, update, setNight): it is never solid, never offered.
- Never add a light, a post-process, a shadow-casting light, a `setTimeout`/`setInterval`/`Date.now()`/`Math.random()`.
- Never draw chance from another stream; never `keepClear()` or `dirtAmount` (they re-roll the meadow).
- Never put a solid thing on a crowd lane's band, in a street or square outside its `keep` rects or a STALLS pitch.
- Never name a spot `board` (the village's waymark), never give a spot another district's name or the site's id.
- Never import your site file, state.js or martiaState.js (the smith's two files excepted), and never add a member to
  ctx, ctx.ride or ctx.state; never open a panel but 'smith', 'board', 'map'.
- Never pay or sell XP, streak or stamina; never refill the purse on a loss; never test spendCoins' answer as a boolean.
- Never a lone upright crossing a lone bar in a window, never a cross or saltire on a banner, never a religious word.
- Never a figure over your ceiling (strip 8, smith 2, dining 5, club 5/6, square 8, race 6 — the crowd not counted).
- Never edit `src/ui/ui.css`, another builder's file or `scripts/smoke-martia.mjs`; never register a second command word.
- Never put a district mesh in `kit.root` from the district: moving things go under `ctx.city.live` (WORLD).
- Never read a pane, paving or far mesh's whole attribute as one district's (§12.8).
- Never stand a long table nearer than 1.0 to a wall, and set solids down before tables.


## 14. The six districts, joined (the district join, 2026-12-15)
All six sites stand in the city and all six districts run in the one glue (ctx 28 members, 6 districts). What each
gives the city now, and its test-world word (`?test=1`; the usage line is the district's own):

| district (site) | what it gives the city | word and usage |
|---|---|---|
| stalls (strip) | the Strip's 24 stalls (16 food, 8 goods), each with a named holder; Gate Square, Clock Square with its tower (hands and a jack that strikes the hour) and fountain; the awnings open and shut by the hours, a lantern on a shut stall at night; guards at the gates; a loaf and street food for coins; the hail | `strip go [gate \| clock \| north \| <stall: stall0…stall23, or a ware such as pies>] \| strip list` |
| smith (smithy) | the forge open to the Strip (hearth, anvil, grindstone with sparks, the horse-form in barding, racks), the yard and its test post; gear made, sharpened, mended, horse armor (the smith's panel) | `smith go \| give <slot> <material> \| dull \| dent \| won` |
| dining (restaurants) | four restaurants with a waiter each: r1 and r3 lively (a bow, a spin, a joke), r2 the Quick Plate and r4 brisk (the food first); a meal for coins | `dine at <1-4> \| dine reset` |
| club (bar) | the Dented Helm's bar room (counter, casks, hearth, five tables, two banners) and the knights' vault behind and below it: the ladder of five rungs, the duel (the spar hook, R37's balance), the show bout, the hush once a day | `club bar \| in \| duel <1-5> \| rung <0-5> \| reset` |
| contest (square) | the Artificers' Square: a judged contest on the stage by the week's clock (three judges, three inventions, captions), the eight artificer stalls, the songbird that ends on the hovel's shelf | `contest go \| next \| start <slot 0-51 \| weapon \| cyberware \| robot>` |
| race (racecourse) | the racecourse: the oval, the stand, the paddock; the riders' show laps, his trial and the stakes for coins (one purse), the times board | `race go \| trial \| stakes \| reset` |

What a later builder must not break (each is a measured cost or a seen fault; djoin-c.md has the numbers):
1. **The weight, all six live (R37).** Every city view ≤ 120 calls with all six busy, by day and night; the city's
   fabric + sites ≤ 85,000 triangles at the WORLD_HEAVY views (city.mjs `BUDGET.cityTris`). three.js r169 counts a
   draw of NOTHING (a drawRange of 0 still calls drawArrays): a writer that holds nothing must be `visible = false`
   (the contest's writers, the smith's sparks). `renderer.info.render.calls` is the main pass only: a shadow
   lever buys milliseconds, never calls. The frame at the Strip's north end looking south (city-strip-north-s),
   busy, sits AT the 400 ms line on SwiftShader (single frames: median 380 by day, 395 at night): anything new in
   view of it needs a lever back first.
2. **One draw where there were many (R37 (b)).** The city's paving and panes are ALWAYS their whole-city meshes
   (`martia-whole-paving / -panes`); the district slices stay out of the draw but are still what a district's
   panes are repainted and read by (§12.8). A site's room shells and plain stone are one mesh
   (`martia-<site>-stone`), and its rooms' insides (with any plain floor laid at the rooms' own depth offset: the
   smithy's yard) are one mesh (`martia-<site>-insides`), which reads each room's emissive from that room's own
   material every frame (roomkit.js `foldShells` / `foldInsides`, called by city.js once a site is built). So a
   shell must never be rebuilt after its site is built (a sign or chimney added later would not show), and a room's
   glow is turned only through `setGlow` (its material's emissive), never by swapping the inside's material.
3. **Near only (R37 (a)).** A figure's tools within 40 ± 4 of him and a board's words (the districts' boards and the
   city's read boards) within 63 ± 3 — through camera layer 0, NEVER `visible` (that is townfolk's and the
   district's own to turn); the rooms' insides are not drawn while the whole city is far; the racecourse's people
   are drawn within 30 (34 to hide) of its ground; a site is stepped once more the frame he is first beyond
   UPDATE_WITHIN, so what it shows near him (furnishing, dressing) is put away (the contract bench checks it).
4. **Shadows (R37 (c)).** A district's small thing under `live` (bounding radius < 3, the crowd aside) casts only
   within 40 ± 4 of him.
5. **The Strip's ceiling is 6 figures now** (guards counted; R37 (e) lowered R22's 8 — §13's "strip 8" reads 6);
   the crowd's 150 walkers are what make it the busiest street. The square stays at 8.
6. **Warm figures indoors at night (R37 polish).** citykit `warmFolk()` dresses a townsfolk figure (material named
   `townsfolk`) standing in one of the city's rooms by night in roomkit `indoorWear` (a tinted copy, no light);
   out of a room or by day it wears its own again. The THINGS under `live` that are not a figure's body (a dish set
   on a table, a tray or a tool in a figure's hands, the smith's grindstone, post and barding) are dressed the same
   way by citykit `warmThing()`, each by its bounds' center: only an opaque Lambert with no emissive of its own (a
   lantern, a flame, a fading or flashed thing and an instanced mesh are left alone); by day or out of a room its
   own again. The figures that are children of the SCENE itself — the player's
   rig and a spar foe (the club's duelist) — are dressed the same way by citykit `warmFigures()` (the join's check,
   2026-12-15: they were the only black cut-outs in a lit room): each opaque Lambert material under one standing in
   a room by night is swapped for its `indoorWear` copy (a plain-colored one glows in its own color: tintGlow's
   `plain`), and back as it leaves the room, by day, as it leaves the scene, or as the city goes out of sight; a copy
   seen drawn in another scene puts the own one back at once. NEVER change a figure's own material for this (the
   player's are shared with the whole world): `roomkit.ownWear(m)` is the material a copy was made from. A new kind
   of figure added straight to the scene in a room is warmed too, unless its materials are not Lambert. All three
   warm only in a room with a roof (a finite ceiling: citykit `litRoomAt`); the smithy's open yard (a zone, its walls
   and flags plain, not glowing) is not one, and what stands there stays as dark as the street.
7. **The bunting hangs high**: strip.js `writeBunting` top 6.2 (the lowest pennant 5.2), over the follow camera's
   eye (3.9 at rest, 5.1 at its farthest); at 4.4 every line swept through the view and blacked it out at night.
8. **The smith's sparks** fly to the stone's side (DATA.grind.throw, size 0.1) so they show past his body; his own
   piece is named without an article in "Your bronze sword is keen again" (`SMITH.ownName`).
9. **The brisk waiter's serve** may be heard inside the order's talk (the bowl is set down 0.7 s after the order):
   a scenario reads both lines from one talk or the next.
10. **The far world is off in a shut room (R37 (f), at its narrowest).** `kit.room` takes `shut` (roomkit passes
    `shut: !open`: walls and a roof all round — a dining room, the bar room, the vault; the forge and the smithy's yard
    are open). While the EYE is in a shut room (citykit `farWorld`, asked each WARM_TICK and once as the city goes
    out of sight), every world mesh outside the city's own groups that is on camera layer 0 ALONE (`layers.mask ===
    1`), not skinned and frustum-culled, whose bounds lie wholly beyond the walls (FAR_MARGIN 2) and do not start
    FAR_SKY 30 up, is taken off layer 0; as the eye leaves, each is put back only if nothing has moved it since
    (mask still 0). Nothing is taken off while the eye is in a street, so the streets' pictures are the same. In a
    restaurant this took 368k triangles to 148k and the frame from over 400 ms to 268–364. A new world mesh that
    must show through a shut room's window or door must not lie wholly beyond the walls, or must not be on layer 0
    alone.
11. **The eye's own room draws first (R37, the frame's milliseconds).** While the eye is in a room of a site
    (`roomAt`, a zone such as the vault's ring counted as its room by `within`), citykit `insidesFirst` sets that
    site's folded insides (`group.userData.insides`) to renderOrder −2 and that ONE room's own furnishings (its
    `room-<id>-furn` group, opaque meshes) to −3, so the stone, the street and the land behind the lining fail the
    depth test instead of being shaded and covered; each mesh's own order is kept in `userData.ownOrder` and put back
    as the eye leaves the room. NEVER always on and never a static order in roomkit: from the street the rooms' far
    walls would be shaded before the fronts that hide them (the Strip's north end 377 → 433 ms when the insides went
    first everywhere). The pictures are the same (0 pixels, or 2–4 of 921,600 where two faces touch at one depth:
    the insides' polygonOffset −2/−2 keeps them nearer than the faces they lie on, so order never decides a pixel).
    Measured on the final build, rule on vs off, median of 8 alternations: bar room 239 / 308 ms, vault 314 / 434,
    restaurant 1 323 / 455, restaurant 3 351 / 419; the street views unchanged.
12. **Never** load a district's site file from another, never add a light, and never add to the first load: all six
    are in the lazy Martia chunk.
