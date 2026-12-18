> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# THE LEAD'S RULINGS (2026-12-07, after the wiring was proved) — read after COMMON, before your brief

These settle what the wiring's independent check left open (WIRING.md part 7.2). **Where a ruling differs from
DESIGN.md, WIRING.md or your brief, the ruling wins.** Rulings marked [done] are already in the tree at the BASE
commit; the others bind the owner named.

READ IT WHOLE, to the end (R1…R39): the later rulings name their owners in their own text, and several correct
an earlier one (R25 corrects R18's `seed`; R21 corrects R14's `parent`).

## R1 — which panels a district may open  [done]
`ctx.openPanel(id)` passes exactly three ids to the game and answers true: `'smith'` (the smithy's own panel),
`'board'` (the Quest Board — the very panel the village's board opens) and `'map'` (the Map). Any other id → false,
nothing opens. STRIP's second Quest Board spot has the id **`city-board`** and its map board **`city-map`** (never
`board`: main.js keys the village's waymark on that id).

## R2 — the contract bench and who may touch it
`scripts/bench/martia-contract.node.mjs` is CITY's (the assemble builder). The gear and state checks have been moved
out of it into `scripts/bench/gear.node.mjs`, which is GEAR's from here [done]. If your rightful work makes a line of
ANOTHER owner's bench or of the baseline untrue, change ONLY that line, as little as possible, in the live tree, and
list it under "expected changes to existing tests" (old → new, and why). Never loosen a check to get a pass.

## R3 — a gear change is told with the reason `'gear'`
Every GEAR mutator in state.js that changes what he owns or wears ends `save(); emit('gear');`. Two listeners are
already in place [done]: main.js re-runs `applyPurchases()` on `'gear'`, and ascent.js re-runs `dress()` on `'path'`,
`'arc'` or `'gear'`. GEAR emits exactly that word. What the body must call to SHOW gear (GEAR-looks's functions) is
written by GEAR-looks under "wanted from others"; the integration places the calls.

## R4 — the smith's road to GEAR's mutators
`src/martia/smith.js` and `src/ui/smith.js` (SMITHY's) may import `src/state/state.js` (GEAR's mutators and
selectors only) and `src/state/gear.js` directly. Every other district reaches the save through `ctx.state` alone.
Any district may import the PURE `src/state/gear.js` to read its tables. `ctx` stays at 28 members, `ctx.ride` 5,
`ctx.state` 11: nobody adds one.

## R5 — the wear hooks keep their shape
`blowLanded(target)` and `blowTaken()` in gear.js keep exactly these signatures. GEAR makes them reach the live
save inside its own files (state.js binds gear.js at load, as `bindMartiaState` is bound). CORE-fight only places
the two calls; it adds no argument.

## R6 — the road north (three owners, no edit that must land together)
- **LAND** (foregate.js): add `marks.gateRoad` — the SAME object as today's `marks.northRoad` — and KEEP
  `marks.northRoad` as an alias until the integration. The Foregate's signpost stays where it is (it now points at
  the gate). Its `north-road` spot is offered only while the city is not built:
  `import { CITY_BUILT } from './martia/gate.js'` and leave the spot out of `spots` when it is true. No draw of
  chance changes.
- **CITY** (assemble; gate.js, world.js hooks): when built, gate.js raises the signpost just beyond the North Gate
  at `NORTH_ROAD` and hands world.js ONE interactable `{ id: 'north-road', label: 'the road north to Highstrand',
  x, z, radius: 2.6 }` in WORLD numbers, folded into the world's interactables as the Foregate's spots are.
  main.js already answers that id and has its prompt.
- **CORE-body** (main.js, the two readers of the old mark): read
  `CITY_BUILT ? world.martia.marks.northRoad : (world.foregate.marks.gateRoad ?? world.foregate.marks.northRoad)`.
- The integration drops the alias and the `??`.

## R7 — the smoke scenarios' home  [done]
`scripts/smoke-martia.mjs` loads every `scripts/smoke-martia/*.mjs`; each file is one owner's and exports
`scenarios = { '<name>': async (t) => { … } }`. `fixture` lives in `scripts/smoke-martia/fixture.mjs`. How a
scenario is written is at the head of the runner. A district writes ONLY its own file there.

## R8 — PEOPLE's signatures are those of PEOPLE's briefs  [done: the stubs now carry them]
`createCrowd({ parent, lanes, seed, max = 150 }) → { object, update(dt, him, hour, on), stats(), dispose() }`,
`raiseRoom(kit, { … })` and `person / walker / rider` as `docs/martia/briefs/people-crowd.md`, `people-rooms.md` and
`people-folk.md` (the last two not kept in the repo) give them. CITY calls the crowd so. Districts read what was built (the builders' reports,
not kept in the repo; now the code itself), never the stubs.

## R9 — smaller
a. `addCommands(rows)` refuses the console's own words `help`, `make`, `forget`, and a row with no `group`,
   `usage` or `about`  [done].
b. GEAR: a mere READ must not write the save: `purseLeft()` and `dayCount(...).n / .left` leave `state.martia`
   untouched until something is actually taken or won. (`martiaSave(section)` may make the section: it is the
   district's handle for writing.)
c. `src/ui/ui.css` is CORE-body's during the foundation (the hail tag, the fade, the smith panel's frame).
   A DISTRICT never edits ui.css: its own UI module adds one `<style id="martia-<id>-style">` of its own at init
   (only where there is a document), using the parchment classes and variables ui.css already has.
d. A lintel is a collider with heights (`{ y0: 2.2, y1: 6 }`). See R10.

## R10 — heights and who honors them
None of the old world's 972 colliders has heights; the city's doorways do. CORE-body: `reaches(c, feetY, body)`
and the rider's probes (a rider is stopped by a lintel, a man on foot never). CORE-fight: `src/combat/bump.js`
`solidAt` (and whatever arts and foes ask of it) must read heights too — a lintel is not solid at the ground for
an art or a foe, and a collider with no heights is solid exactly as before. Prove both ways in your bench.

## R11 — the ONE purse, said exactly
`CONFIG.martia.purse` = 30 coins of WINNINGS a day across all of Martia's games. A stake is taken with
`ctx.state.spendCoins(stake)` before the game. On a win the stake comes back with `ctx.state.addCoins(stake)`
(his own money: not through the purse) and the prize ABOVE the stake is paid with `ctx.state.purseWin(prize)`,
which pays `min(prize, purseLeft())` and returns what was actually paid (0 past the purse: say the line DESIGN
gives and hand the ribbon). A loss does not refill the purse. A game cut short gives the stake back with
`addCoins(stake)` and pays nothing. Coins are all that is ever paid: never XP, streak or stamina.

## R12 — what was learned from the check (so nobody learns it twice)
- The Foregate's chimney smoke mesh `TOWN-smoke` is unseeded at the base: leave it out of any mesh-hash comparison.
- state.js `commit()` does nothing outside the test world; a district saves with `ctx.state.commit()`
  (= `commitMartia`: `save(); emit(reason)`).
- `player.attackDamage` and `player.armor` are CACHED by `applyPurchases()` and `dress()` — hence R3.
- vite names a lazy chunk a second time in `__vite__mapDeps`: do not count names to prove laziness; follow the
  static import graph (the contract bench's `--dist` does).
- A working browser recipe here: `SMOKE_BROWSER=/opt/pw-browsers/chromium SMOKE_WAIT=load SMOKE_OUT=<your build>
  SMOKE_PORT=<your own>` and the runner started from a scratch folder that has a `node_modules` link.

## R13 — the test world's commands are ONE word each
`addCommands` refuses a word already taken and a name of two words, so `martia <word>` rows from six districts would
collide. Each district registers ONE row, named by its own word — `smith`, `dine` (also `dining`), `club`,
`contest`, `race`, `strip` (also `stalls`) — and reads what follows as its arguments (`race trial`, `club rung 3`,
`smith give sword bronze`); `group: 'Martia'`, a `usage` listing the sub-words and an `about` are required.
CORE-body's glue registers the row `martia`: `martia go <place>`, `martia hour <h | off>`, `martia load`,
`martia list`. Nobody registers any other word.

## R14 — a person a district can talk to
`person`, `walker` (and the figure of a `rider`) take `parent` in their options: an Object3D in WORLD coordinates
(a DISTRICT passes `ctx.city.live` — sites make no people; R21); the figure's group is added to it. Each carries what main.js's `talkTo(npc, script)`
reads: `x` and `z` (live getters of its WORLD place), `turnTo(x, z)`, `turnBack()`, `nod()`. A district calls
`ctx.talkTo(p, script)` with the person itself.

## R15 — the words bench is for the CITY's words
`scripts/bench/martia-words.mjs` (`checkLine`, `checkLines`, `stringsIn`) is strict by design. Run it over every
string a player can read in Martia (your data files, labels, prompts, toasts, signs). Never sweep it over
`src/school` or `src/scene/peaks`: the university's teaching text is left as it is. If it faults a plain line
wrongly, reword the line; if the rule itself is wrong, say so under "wanted" (the file is the lead's).

## R16 — which blows wear a blade (the audit's question 1)
`blowLanded(target)` is called for a plain swing, and for an art whose piece is marked `weapon` (the blade itself
delivers it), that lands on a hostile target — once a swing or art, with the first target. It is NEVER called for
an art cast with a focus, a turret's bolt, a trap, a zone or a burn. So "a blade's metal tells in a swordsman's
arts and in anyone's plain swing", and the same blows wear it. The wear changes the live save on every such
blow; the hooks' own `save(); emit('gear')` runs at most once a second (the caches must follow the wear — R3).

## R17 — the gate line binds hostile foes of the Ascension only (question 2)
"No foe within 6 of the CITY rect" is for a hostile foe with no `spar`. A `spar` foe is the one exception (the
club spawns it inside the walls). Allies (`side: 'ally'`, the militia) keep exactly the rules they have.

## R18 — the duelist is a look, not a kind; the show bout is figures (questions 3 and 4)
No kind is added to FOE_KINDS: the club's duelist is `foes.spawn('militia', x, z, { band: 'duel', home, stats,
look, spar, seed })` — `look` a STRING naming a row of the duelists' own table in foeMesh.js (never a new row in
`MILITIA.looks`), `stats` from the club's data, and `seed` (new): when given, every draw of chance the foe makes
comes from `makeRng(seed)`, so the same bout on the same date plays the same; with no seed, as today.
The two knights who spar EACH OTHER for show are CLUB's own figures: two townsfolk knights with the chore
`spar` (PEOPLE-folk adds it: a slow cut-and-parry loop with a blunt sword; two facing each other read as a
bout). The spar hook is for his own bouts alone.

## R19 — the audit's suggestions the lead accepts as written
`sheen` a number 0…1 by grade (basic 0.3, `chain` 0.1, rare 0.5, scarce 0.7, coveted 0.85, legacy 1);
`materialById(id)`; `wornGear(state)` → `{ sword?, mace?, armor?, barding? }` of MATERIAL IDS; a won sword adds
the form `sword` to `shop.owned` (and leaves `chest.wielded` alone); a reply in a talk is a string or
`{ text, price?, off? }` (CORE-body, talk.js); `ascent.addTarget(target)` → a function that removes it
(CORE-fight); foes.js is handed the city's gap as a hook `cityGap(x, z)` by ascent.js; the terrace's sight box
takes `terrace.top`; the north signpost carries NO collider; yards and unbuilt lot sites may be pockets nobody can
walk into rather than filled with colliders; the baker's loaf is bought by STRIP in four lines on the live save
through `ctx.state` (no new `ctx.state` member); every kit write is made inside `build<Name>` / `raiseRoom`,
never in `furnish()` / `finish()` (the city copies a kit's stores ONCE, as it is made); a spot is switched off and
on with `spot.off`, never added or removed later. The site keys are plan.js's own and are never renamed:
`southGate, gateSquare, strip, smithy, clockSquare, northAvenue, northGate, artificersSquare, gearStreet, bar
(with .room and .vault), racecourse (with .stand and .oval), r1, r2, r3, r4, garden`.

## R20 — the night reaches a room; a room knows when he is near (the cross-check's decision for the lead)
A site's built object may be `{ furnish(), update?(dt, playerPos), setNight?(k) }`. The handle's `setNight(k)`
also calls every sound site's `built.setNight?.(k)`, and a site furnished later is told the night in force right
after its `furnish()` (CITY-assemble, citykit.js `makeHandle`). A room has `near(playerPos)` and `setGlow(k)`
(PEOPLE-rooms): the SITE shows and hides a room's `furn` from its own `update` by `room.near(playerPos)`, and
hands the night on with `room.setGlow(k)` from its `setNight`. No light is ever added.

## R21 — who owns what moves, and what `quiet` means
A SITE builds only what stands still. Whatever turns, swings, lights or folds by the clock, by `ctx.quiet` or by
what he does (a clock's hands and its jack, an awning let down, an invention on the stage, sparks at the
grindstone, a dish, a flag) is the DISTRICT's: built in the district file, added to `ctx.city.live` (WORLD
coordinates; shown and hidden with the city) at a `place` its site wrote, stepped from the district's
`update(dt)`, taken out in `dispose()`. People likewise (R14: `parent` = `ctx.city.live`).
`ctx.quiet` silences what the CITY starts by itself — no `ctx.hail`, nothing begun by the clock (a contest, the
riders' lap on the hour, the knights' show bout, the jack's strike), no crowd. It does NOT take people away:
everyone an E of his needs (the smith, a waiter, the steward and the field, the doorman, a stallholder) is there
and answers under `quiet` exactly as in play.
In a hand-stepped loop a scenario calls EITHER `G.martia.update(dt)` (the whole city) OR
`G.martia.<district>.step(dt)` alone — never both for one tick. The glue has no `step` of its own.

## R22 — the one figure budget, shared
At most 15 full figures in any view, shared by the districts: each has a ceiling of its own and shows its
NEAREST people first (the rest hidden; their stalls and seats still stand and still answer E; a hidden holder is
shown as he comes near): strip 8, smith 2, dining 5 (only in the ONE house he is in or within 12 of the door
of), club 5 in the bar room or 6 in the vault (never both), square 8, race 6. The crowd's walkers are PEOPLE's
own budget (the crowd bench), not these.

## R23 — money at the course and in the ring (R11 made exact for both)
The race's 5 coins are an ENTRY FEE, not a stake: taken with `spendCoins(5)` as the count begins, kept by the
course when the race is run to its end, given back with `addCoins(5)` only when it is cut short. Places 1–3 are
paid 20 / 10 / 5 WHOLE through `purseWin(n)`. The club's ladder stake (0 / 5 / 10 / 15 at evens) IS a stake: on a
win `addCoins(stake)` gives it back and `purseWin(stake)` pays the equal prize; on a loss it is kept; cut short,
`addCoins(stake)`. `spendCoins(n)` answers an OBJECT (`{ ok: true }` or `{ ok: false, why: 'coins', have }`):
always test `.ok`.

## R24 — more of the audit the lead accepts as written
- `ctx.facts()` gains `name` (his name, '' when none) and `doneToday` (the texts of today's done deeds, [] when
  none), added in main.js where the door's `facts` is made (CORE-body). His real day in the city's mouths reads
  those.
- Mending HP is `const p = ctx.player; p.hp = Math.min(p.maxHp, p.hp + n); p.onHpChange(p.hp, p.maxHp);` and
  nothing else; he is hale when `p.hp >= p.maxHp - 0.01`. HP is not in the save.
- The ring refuses engines with a line: `spar: { onHit(info), onBlow(), refusal?: string }` — while such a foe
  stands, `arts.refusal(art)` answers `'ring'` for an art whose cast is a turret, trap or zone (nothing spent, no
  cooldown) and ascent.js says `spar.refusal`, CLUB's own words (CORE-fight).
- The wear hooks reach foes.js / arts.js / ascent.js through ONE optional option `wear = { blowLanded,
  blowTaken }`, defaulting to gear.js's own, so a bench can hand in counting functions (CORE-fight).
- The strip's ground gains `northAvenue` (city.js `SITE_TABLE`, CITY-assemble): STRIP stands the North Gate's
  two guards at its north end, inside the wall.
- The steward's spot is `kind: 'race'` — the only kind the glue offers a mounted man.
- A chair he can sit on is registered with the spot at the seat's STAND point and the seat handed as
  `seat: { mx, mz, facingMap }`; `ctx.sitDown(spot.seat)` takes that very object, never a copy.
- Smoke scenario names begin with the district's id (`dining`, `dining-brisk`); meeting ids are
  `martia:<district id>-<who>` (`martia:club-doorman`).
- Hugh's second line at the Foregate (he points a horse's owner at the smith for barding) is SMITHY's:
  `src/folk/dealerTalk.js`, that one line and nothing else in the file.
- R18 stands against the audit's `spar: { pair: true }`: the show bout is CLUB's own two figures with the chore
  `spar`; PEOPLE-folk also adds the chore `bellows` (the smith's apprentice).
- R13 stands against a second row `gear` for the smithy: its sub-words are `smith give / dull / dent / won`.
- The room kit does not import faces.js (not in the BASE): it exports its own `ROOM_STONE` table in close light
  greys; the integration swaps it for FACES's `PALETTE`. A floor he SEES is drawn 0.05 above y 0 with
  `polygonOffset(−2, −2)`; `floorY` and every collider stay at 0.

## R25 — the duelist's chance has its own option (corrects R18)
foes.js `spawn` ALREADY takes `seed`: it seeds the foe's BODY, and arc.js hands one to every foe of the Ascension —
it keeps exactly that meaning. The option for seeded CHANCE is **`chance`** (a number): `foes.spawn('militia', x, z,
{ band: 'duel', home, stats, look, spar, chance })`. When `chance` is given, every draw of chance that foe makes
comes from ONE `makeRng(chance)`; with none, every foe draws as it does today. So the club may make `chance` from
the date and the rung while the duelist's look stays the one it names.

## R26 — names and numbers the menders asked for
- The ladder's fall is recorded as `martiaSave('club').beaten = true`. gear.js `owedWon(state)` reads
  `state.martia?.club?.beaten`. CLUB then calls `grantWon(ctx.state.getState(), 'ladder')` (pure gear.js) and
  `ctx.state.commit('gear')`; it is idempotent, so CLUB calls it again as the city loads if `beaten` is set.
- GEAR-rules also exports, PURE, for the test world: `giveGear(state, slot, mat)` → the row (no coins, any
  grade) and `setWear(state, slot, { sharp?, cond? })` → the worn row or null. SMITHY's `smith give / dull / dent
  / won` call them (and `grantWon`), then `ctx.state.commit('gear')`.
- EVERY seat in Martia is 0.46 high (a chair, a bench, a stool): both PEOPLE builders write `SEAT_H = 0.46` in
  their own file and build to it; CORE-body seats him at that height. A seat's data carries no height.
- A room's furnishing is shown within 12 of its rect and hidden beyond 16; a room with an `open` side (the
  smithy's forge, seen from the street) within 40 and beyond 46.
- PLAN publishes `SITES.northAvenue.keep` (ground at the avenue's north end for the North Gate's guards and
  their post); the South Gate's two guards stand inside `SITES.gateSquare.keep`.
- A rider is kept out of an arcade's covered walk along its whole front AND at its two open ends (lintels there
  too, or one lintel rect over the whole walk).
- What world.js cannot reach and the hide rule needs: CORE-fight's ascent.js exposes `ascent.homeObjects()` →
  `[{ id, object }]` (Sir Warin's yard and trainer, the foes' root); CORE-body wraps each with `homeHandle` where
  it writes the hide rule, reading `ascent.homeObjects?.() ?? []` (so its own snapshot runs without FIGHT's work).
- The club's boast and a waiter's toast must read right with ANY deed text (his deeds are his own words, not
  past-tense phrases): never "who {deed}"; say it as a quotation, for example
  `A toast to {name}! Done today: "{deed}".` (CLUB and DINING choose their words; ≤ 118 letters with a long deed
  cut short at a word and closed with three dots).

## R27 — stepping by hand (settles core-body item 8 against R21)
R21 stands: the glue has NO `step` of its own. `ctx.later` and `ctx.fade` advance only in `martia.update(dt)`.
A smoke scenario or a harness therefore steps the WHOLE city, `G.martia.update(dt)`, whenever anything it waits
on uses `later` or `fade` (most things do); `G.martia.<district>.step(dt)` alone is only for a district's pure
clockwork that uses neither. Never both for one tick.

## R28 — the last mender's open items (2026-12-07, after the cross-mend)
- ACCEPTED as written into the briefs: (a) a spar foe's body is kept OUT of the foes' root, and `ascent.homeObjects()`
  names `'warin-yard'`, `'warin'`, `'foes'`, so the club's duelist is not hidden with the other foes inside the walls;
  (b) homeHandle's `show(false)` is said again when a hidden handle gains children; (c) `giveGear` leaves the piece
  made and worn as buying leaves it (null for a piece that does not exist), `setWear` clamps sharp 0..1 and cond
  0.5..1; (d) GEAR-looks exports the barding's pieces alone for the smithy's horse-form; (e) no keep rect in a gate's
  7-wide passage, and no lamp, sign or city dressing inside any keep rect; (f) `bench()` hands back seats as
  `table()` does, and an open-sided room's `near` is proved at 35 and at 50.
- CLUB's second grant (R26 "as the city loads") goes where d-club.md puts it: in `abort('reload')`, which the glue
  calls once after it vets the section.
- The foes' health bars are DOM, drawn by foes.js `frame(camera)` over EVERY living foe in view, so they would show
  through the city's walls when the hide rule hides the foes' root. CORE-fight: `frame()` draws no bar for a foe
  whose body is not shown (its own object, or any parent up to the scene, has `visible === false`); prove it in the
  bench with a hidden root.
- integrate.md's smoke: NOT all 52 at integration. The integration runs every `smoke-martia` scenario, the city
  walk, and the scenarios whose ground the foundation touches: default, edge, ride, cart, map, market, house, crown,
  proving, combat, paths, character, ascension, coronation, front, aerial, walk, keys, body, settings, sky, alive,
  village. The whole 52 runs ONCE, after the districts and the review, before the final commit (the lead's job).
- DESIGN.md is corrected where the mender found it stale (the boast, the duelist, "the stakes race", the 13 views).
- The slim CLAUDE.md now says a townsfolk figure and a horse are skinned and the PLAYER is a rig of jointed Groups.

## R29 — when the crowd is on (settles DESIGN §4 "gap < 190" against §7 "only while city.holds")
The city's root and panes are drawn while his gap to the CITY rect is under 190 (§4). The CROWD is on (`on` = true
in `crowd.update(dt, him, hour, on)`, which ASSEMBLE's city update calls) while his gap to the rect is under 40, so
the streets seen through an open gate are already alive as he walks up; beyond 40 it is off (the walls hide the
streets). ASSEMBLE passes `on` by that rule; the integration's `city-crowd` walk proves it from 60 out to the Strip.

## R30 — after the LAND and FOLK checks (2026-12-07)
- The lively waiter's "skip in the step" (DESIGN §6) is accepted AS BUILT: a quicker walk at pace 1.5 with the
  high-tray flourish. No bounce is asked of PEOPLE now.
- Every seat the room kit builds has a slab (or an apron board under its front and sides) at least 0.12 deep below
  its 0.46 top, so a seated man's hem does not show; table tops about 0.74. The integration checks it; if ROOMS
  has not built it, the integration adds it in roomkit.js.
- While `CITY_BUILT` is false the city's rect is an empty, walkable, paved plain: accepted, because the integration
  switches the city on in the same commit (C3); the interim never reaches the owner.

## R31 — after the CORE checks (2026-12-07). The INTEGRATION applies the code changes; DISTRICTS read the rest.
- The Fire Pot is REFUSED in the ring (`arts.refusal` → `'ring'`): it is thrown, an engine, not hands and steel.
  Burning Hands may score ONE touch a cast (the cone's own hit); "burn never scores" means the after-burn.
- A spar foe's blow does NOT touch him while he is a ghost (Flash Step): foes.js skips `onBlow` then, as it skips
  hurting him. CLUB ends the bout (no win, no loss, stake given back by `addCoins(stake)`) the moment he leaves the
  floor, so a peaceful man is never chased.
- The hero's seat: his hips at 0.46 as ruled, and his SOLES ON THE FLOOR — the seated pose bends his knees for the
  seat's height (the integration changes the sit pose and proves it with a picture beside a seated townsman).
- A district never offers a talk whose only reply is greyed out: every talk has a free reply ("Not now.").
- The hide: while hidden, homeHandle says `show(false)` again every 0.5 s as well as when a handle's direct child
  count changes, so a grandchild added later is hidden within half a second.
- src/folk/housewife.js gains `api.lights = [lamp, wallFlame]` (no owner: the integration), and main.js's
  homeExtras reads it instead of searching by color.
- `sitDown` on a seat that is no spot's stays as built (true, no district).

## R32 — after the GEAR checks (2026-12-07). The INTEGRATION applies the code changes; SMITHY reads its line.
- A won piece is NOT given silently: when `grantWon` gives a row (finishTask's grant, or the grant as a save
  loads), the player is told once in the game's own notice line, e.g. "You won tungsten steel horse armor." (≤ 118
  letters, plain American English). The integration places it where the 'gear' reason is heard in main.js.
- The chest's read-more for a blade the smith has worked names HIS metal ("a sword of tempered steel"), not the
  peddler's soft steel (wares.js; the integration).
- Wear is flushed on `pagehide` (main.js: `addEventListener('pagehide', () => gearWear.flush())` or as bindGear
  exposes it; the integration).
- SMITHY: canBuy has no 'owned' answer, so the panel marks a piece he already owns ("Yours", with Wear instead of
  Buy) and never sells him a second of the same slot and metal.
- The looks: the integration photographs, IN THE GAME'S LIGHT from the follow camera, the hero holding a basic, a
  rare and the legacy blade, and wearing bronze plate on the plain tunic. If the blades read near-black or alike
  (the bench's photo is lit from behind), lift the blade's drawn color toward the table's (never change the
  table's numbers but bronze's) until a basic, a rare and a legacy blade read apart at a glance. Bronze may be
  moved brighter (about 0xc89a50) so it reads as metal against wool and the bay coat; the bench's byte-for-byte
  no-gear checks are untouched by that.
- Accepted as built: the cuirass passed by the artificer Lord's harness (≤ 3.6 cm) and the plain tunic's placket;
  mail over the plain tunic reading as a mantle and skirt; the one-sided mail trapper; a duplicate purchase being
  possible in gear.js (the panel prevents it).

## R33 — after the PEOPLE checks (2026-12-07). The INTEGRATION applies the code changes; DISTRICTS read the rest.
- A mounted man: the city hands the crowd `him = { x, z, speed, r }` with `r` = 1.6 while he rides (0 on foot),
  and crowd.js steps aside at `r + ASIDE + ASIDE_PER_SPEED × speed` (r absent = 0, so every proof stands). The
  integration adds the one term and proves no walker inside the horse's three circles at a walk on the Strip.
- Furnishing is spread: the room handle furnishes at most ONE room a frame (a queue), so four restaurants near
  each other never cost one 20–50 ms frame. The integration adds the queue and measures the worst frame.
- The vault's rib feet get colliders (circles or thin rects, 0.22 deep) in roomkit.js (the integration).
- Kept as built: the night-glow shader (tintGlow); re-dealing only beyond 70; the evening thinning over minutes;
  the CPU fallback; the thin pile margin (the bench's 2 s holds).
- DISTRICTS: a long table stands at least 1.0 off any wall (so its wall-side seats have a clear stand point);
  audit() names any that does not; a room's furniture is set down solids first.

## R34 — after the CITY check (2026-12-14). The INTEGRATION applies the code changes; CLUB reads its line.
- THE STONE READS LIGHT GREY (the owner's own words): faces.js's PALETTE walls read warm greige in full sun. The
  integration moves the wall stones a shade cooler and lighter (toward 0xcfd2d4 / 0xc6cacd, the trims to match,
  roofs unchanged) and shows a before and after of the Strip at noon and at dusk; ROOM_STONE follows PALETTE (R24).
- The crowd is built in steps: `createCrowd` takes an optional `pause` (an async function) and is awaitable,
  yielding about every 10 walkers; city.js awaits it with its own pause, so no build slice passes 8 ms.
- Riding reaches the city: main.js → world.js → gate.js → `handle.update(dt, playerPos, camera, { riding })`, and
  city.js hands the crowd `r: riding ? 1.6 : 0` (R33).
- Every lamp in a street a horse may ride gets a circle collider r 0.2 (the plan's flood already counts it solid);
  re-run martia-node's floods. Every tower gets a sight box (the camera never clips into one). The garden's paths
  are drawn clear of its grass (0.05 apart, or a different polygonOffset). The gate's open leaves swing short of
  the towers' circles.
- Accepted as is: "shops on the Strip ≥ 40" is met by its streets (74; 17 fit on its own front); the two views
  over 250k triangles (strip-north-s, road-180) are over by the world's own weight beyond the walls, not the
  city's (≤ 56.4k a view): no LOD of the old world now; the numbers go in FOUNDATION.md. SITES is the truth for
  every site's numbers where DESIGN §1's table or WIRING §2.2 differ.
- CLUB: the knights' quarter hangs banners (DESIGN §1): two on the Dented Helm's front, by faces.js's
  writeBanner, in colors and plain shapes — chevrons, bars, a lion or a star, never a cross.

## R35 — no lone cross in a window (2026-12-14, after looking at the night walk). The INTEGRATION applies it.
A lit window seen at night shows its glazing bars as a dark "+" — ordinary architecture, but the owner wants no
religion anywhere and a glowing plain cross can read as one. Every window, shop pane and door light in MARTIA
(faces.js, roomkit.js) has either no bars, or one upright and TWO across (six panes), or two uprights and one
across — never a single upright crossing a single bar. The village's own windows (BASE) are left as they are.
Prove it with a night picture of the Strip and a grep of the writers' bar code.

## R36 — after the INTEGRATION (2026-12-15). The foundation is committed (4012c07). DISTRICTS read it all.
- The first-load budget (DESIGN §8's 25 KB gz) is RE-RULED to 27 KB: the gear rules and the city's plan load first
  (the map, the land's clearing and the shops' wares need them), +26,235 B gz in all. A district adds NOTHING to the
  first load: its files are reached only through the lazy Martia chunk (never import a district, site or data file
  from main.js, world.js, the UI or the state); the contract bench's `--dist` proves it.
- The stone stays as it now is (two palette steps toward grey; in full sun it reads pale warm grey because the
  sun is warm; in shade cool grey). A district never sets a stone hex of its own: its walls, piers and slabs take
  faces.js's PALETTE or roomkit's ROOM_STONE. The owner is asked about the sunlight at the end.
- R35 as built: house windows have TWO uprights and ONE bar; a shop's uprights stop at the transom (an arcade roof
  or a pier can hide one bar of a "six panes" window and leave a lone cross). Any window, door light or pane a
  district draws itself follows THIS form, or has no bars. A district that photographs its place at night LOOKS
  for a lone cross.
- R34's "yields about every 10 walkers" is read as the code: every 5 (crowd.js PAUSE_EVERY).
- CLUB: the Shout's `onHit` at damage 0 never scores a touch (the spar hook counts a touch by damage). A bout's
  touch is whatever the club's own rule says it is: if the Shout is to count, count it in the club's scoring; if
  not, say so in its words to the player. Either way it is proved in the club's bench.
- FOUNDATION.md §8's worked example (a won piece: set the field, call the pure `grantWon`, commit ONCE with
  'gear', otherwise 'martia') is the way a district grants a won piece — never a commit with 'martia' alone, which
  leaves the prize waiting for the next load.
- Left for the lead's final review, not for a district: the North Gate opens onto bare meadow with no track; Gear
  Street's side walls are blank; a seated hero's thigh may pass the seat slab's front edge by a few cm; a room's
  door shows dark ground beyond 16 at night; a dressed horse's bare geometry is not disposed; the south gate's
  photo shows the leaves mid-swing.

## R37 — after the six DISTRICTS (2026-12-15). All six built and checked, sound; NOT yet run together. The DISTRICT JOIN applies this.
- WEIGHT, the six together. DESIGN §8 stands: every view ≤ 120 draw calls and ≤ 400 ms (SwiftShader, 1280×720),
  now measured with ALL SIX districts live and each at its busiest (the Strip at its figure ceiling, a contest on
  the stage, the riders out on the oval, the show bout in the vault), by day AND at night. city.mjs's
  `BUDGET.cityTris` was set before any district stood: at the WORLD_HEAVY views (R34) the check becomes the city's
  fabric PLUS every district site ≤ 85,000 triangles (60k the city's, 25k the districts'); every other view stays
  ≤ 250k in all. Levers, in this order: (a) a district's furnishings and dressing hidden beyond its sight distance;
  (b) a site's static pieces merged into fewer meshes; (c) no shadow cast by a small or far thing (a figure beyond
  ~40, a lantern, a goods heap); (d) cheaper goods on the Strip (7,189 of its 15,904 triangles); (e) a figure
  ceiling lowered — the Strip 8 → 6 at the least, the square 8 → 6 — never so far that the Strip stops reading as
  the busiest street in the game; (f) the world beyond the walls culled while he is inside them, ONLY if the
  pictures from the streets look the same. Record every lever pulled with its before/after numbers. If one view
  cannot come under 120 without the Strip looking empty, stop at ≤ 130 there with ms ≤ 400 and report it: the
  owner's "lots of people walking" wins over a call count; the ms is the hard line.
- THE DUEL'S BALANCE (CLUB; src/combat/foes.js's spar hook, used by the club alone): a player who only keeps
  swinging must NOT win rungs 2–4 3–0. A spar foe is open from its BLOW (hit or miss) for stats.open seconds — no
  longer from the end of its windup — or, if that proves too harsh in the bench, a swing that a guarded duelist
  turns aside leaves the hero open to its riposte. Choose by the bench: a scripted masher loses or scrapes rungs
  2–5; a scripted patient fighter (who waits out the blow, by blocking or stepping back, and strikes in the
  opening) wins every rung; rung 1 stays a gentle first step. Spar foes only: no other foe changes (the gait,
  held, ascent and baseline benches are the judge). Prove both fighters in spar.node.mjs and club.node.mjs.
- SHARED-FILE ASKS the districts made, all YOURS: (1) smith.js COMMANDS reads `(game.martia.glue ?? game.martia).ctx`
  — game.martia is the door in the real game (stalls and contest were mended the same way); (2) martia.js
  `nearest()` never offers the sit spot of the seat he sits on (whatever its radius); (3) martia.js `fault(id)`
  releases what a dead district may hold — the glue's held / pace / onCourse, and the keys back through
  game.release() if taken — as abortAll does; (4) the SONGBIRD: square.md §4a–c (structures.js's hidden `songbird`
  group on the hovel shelf, moved 0.05 along x off the pot; main.js's homeGoods(), applyHomeUpgrades on reason
  'martia', and the lark tune as he comes into the hovel while he owns it) — the baseline dump must stay true (a
  hidden group, or a stated R2 line); (5) roomkit.js's window bars at the glass face (or a third upright) so no
  angle leaves a lone cross (R35; the club's checker saw one from inside the bar room at a steep angle) — and LOOK
  at faces.js's house windows at a steep angle too.
- POLISH the checkers left: the smith's grindstone sparks larger and thrown to the side so they show past his body
  (look at the picture); the clock tower's strike a struck-bronze tone of its own in audio.js (a civic clock, never
  a bell that calls anyone anywhere; quiet mode keeps it silent), not sfx.clash; at night, figures inside the
  lantern-lit rooms read as dark silhouettes — look, and if it reads badly, warm them WITHOUT a new light (a figure
  outside Martia's rooms must not change; the folk benches are the judge), else leave it with a picture.
- Kept as built (no change): the hush once a day; the hands and jack on ctx.clock(); lanterns only on shut stalls;
  the brisk waiter's walk from a mid-room post (the meal ≤ 9.8 s); seated after "Just looking" until he stands;
  `race go` mounting at once; `race reset` leaving the purse; the times board with no E; the notice board facing
  Gear Street; his own contest entry not built (no campaign yet); won gear found "in the campaign" not built.
- Left for the FINAL REVIEW (not the join): the camera cramped on the steward's 2-wide walk; R36's list.

## R38 — after the DISTRICT JOIN (2026-12-15). The base: c91b558 ("the six districts, joined and played"). FINISH applies this.
- FIRST LOAD: R36's 27 KB is re-ruled. The join's +27,876 B gz over the pre-Martia build (the smith's gear API in
  state.js and gear.js, now kept alive by the lazy smith and club; the songbird; the clock's tone) is accepted. The
  whole first load may now grow at most 32,768 B gz (32 KiB) over the pre-Martia build (measured since with
  scripts/bench/first-load.mjs). Of the 4.9 KB left, MAP may add ≤ 2,000 B gz and WORDS ≤ 2,000 B gz
  (map.js and rules.js are in the first load: panels.js and settings.js import them); whatever a builder adds beyond
  its share goes behind a dynamic import. Each states its bytes, measured on a build. No district, site or data file
  reaches the first load (the contract bench's --dist).
- WEIGHT at strip-north-s (the Strip's north end, looking south through the South Gate): R37's 400 ms is the HARD
  line and is not met reliably (25-frame medians 376–413; city-weight red on half its runs). LOOK pulls, in this
  order, and records each with its before → after:
  (g) DRAW ORDER: while the eye is within the walls, the city's wall and fabric and the districts' sites draw before
      the world beyond the walls (renderOrder; three r169 sorts opaque draws by material before depth, so today the
      land, the forest and the Foregate can be shaded and then hidden behind the houses, and SwiftShader's frame is
      fill-bound). Opaque only; the sky stays first. The PICTURES must be the same: byte-identical, or a stated
      handful of pixels where coplanar faces meet, LOOKED at. Put back as he leaves the walls.
  (h) THE SHADOW PASS inside the walls: no shadow from what cannot throw one into view (the world wholly beyond the
      walls while he is inside them; a caster wholly beyond the shadow camera's reach) — the pictures from every
      street view the same, as (g).
  then R37's (d) cheaper Strip goods and (c) small or far casters.
  Measure: 25 single frames with the view busy, ALTERNATED with the build before the lever (as djoin-c did), nothing
  else running on the machine. DONE when strip-north-s's median is ≤ 360 by day and at night and every other view
  stays within R37. city-weight may then read the median of 5 frames instead of one (an R2 line: the line stays
  400; one frame wanders ±85 ms) and must pass 5 runs in a row. If (g), (h), (d) and (c) cannot bring it there
  without changing a picture, STOP: report the numbers and the pictures. Never empty the Strip for it.
- NAMES: every named person in Martia has a first name of their own: no two people in the city share one, and none
  shares one with a named person elsewhere in the game (the village, the road, the university, Sir Warin and the
  masters), unless the words plainly mean the same person (a stall named for its holder). PEOPLE renames in the
  districts' data and in every bench and scenario that names them (an R2 line each). Short, plain names that fit the
  world; none chosen for a religious meaning; never "Maria" or anything that reads as the city's name.
- LINES THAT KNOW THE HOUR: a line that names a time of day ("the day is still young", "good morning", "tonight",
  "this evening") is said only at hours it fits. PEOPLE greps every district's lines for such words and gates them.
- AUDIENCES: the race's figure ceiling 6 → 10 (at least 4 watchers seated in the stand while riders are out, all
  inside M5's reach of the course) and the square's 8 → 10 (at least 4 watchers on the benches through a contest).
  R22's 15 full figures in any view stands: prove it at every view of the weight table. d-oval and d-stage stay
  within R37 (calls and ms).
- THE DUEL BY A HUMAN HAND: R37's patient fighter at a human reaction of 200–250 ms, using what the hero has (block,
  dodge, step back), must win rungs 1–3 every time, rung 4 most times, and rung 5 sometimes (≥ 1 bout in 3 over
  seeds): rung 5 pays scarce armor and is meant to be hard, never superhuman. Tune only data/club.js's RUNGS
  (windup, cooldown, speed, open). The masher still loses or scrapes rungs 2–5. Prove at 0, 120, 200 and 250 ms in
  club.node.mjs and spar.node.mjs.
- THE ARTIFICERS' SQUARE NAME BOARD moves out of Gear Street's middle line to its side (LOOK, sites/square.js); a
  node walk down the street's middle line goes clear end to end.
- R36's and R37's final-review items go to LOOK now: the North Gate opens onto a track (a laid strip that follows
  terrainHeight and fades into the meadow; never terrain's dirtAmount, never flora's keepClear: weed after the draw,
  as field and houses do; its own stream of chance if it uses any); Gear Street's blank side walls dressed (signs, a
  workbench, crates, a hung gear: the square site's own pieces, merged; never plan.js); a horse's barding geometry
  disposed when the barding changes (a leak); a room's door at night showing dark ground beyond 16 (look; mend if it
  reads as a hole); the seated thigh (mend only if a sit spot's height or depth is the cause); the camera on the
  steward's 2-wide walk (look; mend in the city's files, or report what would mend it elsewhere).
- SOUNDS NEVER HEARD: LOOK renders the clock's strike (sfx.strike) and the lark's tune to WAV through an
  OfflineAudioContext in the browser, and compares their peak and loudness with the game's other sounds: within
  their range, never clipping; quiet mode silences both. Describe each in words. The owner will hear them.
- Lead's own: DESIGN.md line 71 corrected, the duel's paragraph marked superseded by R37.
- Kept as built: the infield's turf; the hush once a day; the masher losing rung 1 too (a lesson, still gentle to a
  patient hand); his own contest entry and won gear in the campaign not built (IDEAS.md).

## R39 — after wave one of FINISH (MAP and PEOPLE, both SOUND), 2026-12-15
- R22 FROM A TURNED CAMERA: R22's 15 full figures counts what the orbit camera can show from any eye a player can
  stand at (yaw all round, pitch −0.08…1.2, distance 3…10), not only the weight table's eyes. With the race at 10 it
  reads 16–17 at city-racecourse-gate turned to about yaw 70 (race 10, a dining house 4, the smithy 2). LOOK mends it
  in the glue (src/martia/martia.js, for this alone) or citykit: when more than 15 of the districts' full figures
  stand in the view, the farthest beyond 15 are hidden (not drawn, not animated) and shown again once back within 15,
  with enough slack that none flickers at the edge; only a figure more than 30 from the eye may be hidden. The
  weight table's pictures stay the same (they show ≤ 13). Proof: a sweep of the figures drawn
  (every eye of city.mjs and the weight table, 36 yaws, the pitch and distance ranges, several hours): ≤ 15 drawn
  everywhere. If holding 15 would hide a figure nearer than 30, stop and report.
- THE DUEL: rung 5 (windup 0.38, open 0.6) is only a little harder than rung 4 for a careful hand; R38's floors are
  met. Kept; the owner is asked. The hero has NO block (only a wizard's Ward art): words that teach the duel name
  what he has (step back, the roll by a double tap, the swing), never "block".
- The lead reworded the guard Stig's night line to fit 22:00–08:00 ("Out late, or out early? …"), in data/stalls.js
  and hours.js together. A line holding a time word lives word for word in src/martia/data/hours.js (HOURS or
  TIMELESS): any later rewording changes both, or every district bench fails on purpose.
- The five districts' data files now build into one shared lazy chunk (imported by the city's entry and the Map's
  lazy mapCity.js): accepted. The first load stands at +28,333 B gz over the pre-Martia build (R38: ≤ 32,768);
  WORDS may still add ≤ 2,000.
- The racecourse stand at night (22:00) is so dark its watchers can hardly be seen: LOOK looks and, if it reads as
  empty, warms the stand's watchers the way citykit warms figures in a lit room (no new light).
- Left for REVIEW: the East Road view's "to Highstrand ↑" lies over "Martia" (pre-existing in map.js).


## R40 — after wave two of FINISH (WORDS and LOOK, both SOUND after their checkers' mends), 2026-12-15
- **The lark under quiet stays.** `quiet` (R21) keeps the city from starting things by itself in a test; a sound that
  ANSWERS the player's own act (buying the songbird, walking into his own hovel) is not such a thing. The strike is
  the clock's own and stays gated. No change to contest.js or main.js (contest.node.mjs pins main.js's line).
- **The Artificers' name board** keeps its place in city.js `SIGN_AT`; plan.js's row now says so in a comment. Not
  moved into plan.js (the first load, and benches that read the plan's rows, would all move for a 6 m shift).
- **Figures the cap hides still animate** (CPU only; at most a few figures): kept. **Gear Street's dressing** stays in
  the square's one draw (within R37). **The door at night** is open as at BASE (LOOK's floor quad bled at range and
  was removed by its checker): kept; the owner may be asked.
- **The race's words**: the steward's second rules line and `COMMAND.about` (src/martia/data/race.js) were untrue
  or broken; the lead reworded both. `race.js`'s GALLOP comment no longer says every horse has the same top speed.
- **How to Play's check** is a repo bench now: `scripts/bench/rules-city.node.mjs` (from WORDS's tool), and it and
  `martia-look.node.mjs` run in `npm run martia-check`.
- **The build's notes go into the repo** at the end, as `docs/martia/` (DESIGN, RULINGS, FOUNDATION, and the five
  briefs code comments name: city-shapes, city-faces, city-plan, gear-rules, people-crowd), because 66 source files
  cite "RULINGS Rn" and others "DESIGN §n". No comment may point into the scratchpad (the lead repointed them all).
- **For REVIEW**: How to Play's older tables (the Four Paths, the Ascension) run long values into their labels (the
  shared `.kv` row in src/ui/ui.css; a `gap` would mend it, for every `.kv`): confirm with pictures and mend there.

## R41 — the merge of origin/main (6bb20f8) into the Martia branch (2026-12-16). Its plan is the merge's PLAN, kept as
docs/martia/MERGE-PLAN.md.
- The merge is done in a worktree of its own (branch `merge-main`, local only, from 25c0ade; `git merge --no-commit
  origin/main` in progress). The live repo is NOT touched until the lead fast-forwards the dev
  branch to the finished merge. REVIEW keeps reviewing the base (52f8a1a); its mends will be made on the merged tree.
- Done by the lead already (PLAN §1): cartday.js and thatcherTalk.js removed; scripts/bench/land.node.mjs is MAIN's
  land bench and Martia's land bench is now scripts/bench/martia-land.node.mjs (package.json's martia-check must
  name it); CLAUDE.md and CROWNBOUND-Guide.docx are main's (the docs step re-bases Martia's entry on main's notes;
  the guide is rebuilt at the end). 32 files stay conflicted, in the four sets of PLAN §2.
- PLAN §9's defaults are RULED: (1) the city's board stays, worded as a deed board that opens the journal on its
  Deeds page; (2) in the ring, port, fly, shift, swap, thrall and decoy are refused as 'ring', the sear skips spar,
  mindAt `!t.spar`, foes.wear refuses spar — RUNGS are not re-tuned in the merge; (3) the wedding line becomes
  "…made your promises in front of everyone" and the parish line "…for a mile around" (the owner is shown both);
  (4) the cart's loss: no change, words say "a smith in the city forged it" / "your old blade" (the owner is asked);
  (5) the guide's "Until 12 December 2026 …" stays (out-of-world; the owner is asked); (6) "the fair at Martia".
- The rules of the game hold over main's new content as over Martia's: no religion (PLAN §12), plain American
  speech, Hollin Cross renamed except history (PLAN §11), seeded chance never re-rolled (PLAN §3 G), saveVersion 15
  with Martia's fields optional (PLAN §3 H), the first load within 32,768 B gz over the pre-Martia build.

## R42 — the merge's open points, ruled by the lead (2026-12-16, after the MENDER's report)
- **PA's swing and blowLanded form stays**: arts.js swing `blowOf(null, !!focusInHand())`, gear.js blowLanded reads
  `wieldedBlade(s)`. The PLAN's own form failed §3 A and check 11 (a sword cut with a focus in hand wears once).
- **martia-land's triangle cap** is re-expressed as `LAND_BEFORE 163894 + CITY_SHARE_MAX 26626`: approved. (The old
  absolute 165,000 cannot stand on main's land, and the city's allowance is kept.)
- **build-guide.py "Your Things"**: R4's sentence stays: the city's smith sells a sword or a mace and the baker the
  loaf, and a source for the rest is still to be built. That is true of the merged game (R41 ruling 4).
- **"peddler" in the guide's v3 history row** stays. It is history (PLAN §10.14).
- **The guide's "set in England, around 1250"** stays for now. It is out-of-world and in both parents, and it goes
  to the owner beside R41 ruling 5 (the guide's real date).
- **The first load**: `PRE_MARTIA_GZ` is re-pinned to MAIN as it is, 1,084,694 B gz (6bb20f8, built and measured by
  PB with the same bench). The head comment says which build it is and why. Martia's share must come back within
  32,768 of it: the merge is +34,723, so the mend phase trims at least 2 KB gz from the first load (a lazy import),
  measured after every other mend. If no honest trim is found, the lead rules again with the numbers.
- **The merge commit** says that martia-baseline.json was re-baselined at the merge (main's work moved it) and that
  insides.node.mjs has a new seam (the old main.js lines see the merged world's `foregate` under the old name).
- Carried to the owner's list: R41's three open design points (Absorb's held element at the city's peace, the hush in
  the ring, the grove as an engine in the ring), RUNGS untested with five virtues, the meric Lord's cape slivers.

## R43 — the mend of the review's findings, on the merged tree (2026-12-16). Its brief (the mend brief) is not kept in the repo.
The review (its reports, and every finding with its verdict, not kept in the repo) confirmed 2 blockers, 4 majors and the rest minor or polish; the lead's browser check of the
merge added merge-1 (the city black at night). The mend is done on the MERGED tree (41e29ad) by nine groups with
their own files, each mender followed by an independent checker, two at a time in the waves its brief gives.
What each group mends, and what is LEFT (with why):

**Group SMITH** (src/state/gear.js, src/state/state.js's gear part, src/martia/smith.js, src/martia/data/smith.js,
src/ui/smith.js, src/martia/sites/smithy.js if needed, src/player/playerMesh.js's METAL_COLOR only;
scripts/bench/gear.node.mjs, smith.node.mjs, scripts/smoke-martia/smith.mjs):
- rules-1 (BLOCKER): the smith's test post loses its crossbar. Something may hang on the post's face (a battered
  shield nailed flat, or straw arms hanging DOWN), never a bar across it. Picture from the yard and from above (the
  shadow). Sir Warin's pell and arming stand are NOT changed (dressed, not a cross as seen; owner question #6).
- economy-1 (major): his old blade (the form with no row) is used up by its first smith service: the virtual row is
  drawn only while the slot has NO real row of his; Put by never brings soft steel back; gearRowById, ownedPiece and
  the Buy tab agree ("yours" only for what he owns). R32's "never a second of the same slot and metal" holds for
  sharpen too. Pin: buy + put by leaves no virtual row; two re-forges from one form need two blades; three sharpens
  write at most one row.
- economy-4: "an aluminum sword": pieceName writes "an" before a vowel.
- owner-12 (smith half): "Gear tells in…" / "A blade's metal tells in…" become plain ("Gear matters in…").
- 6-1: the tungsten-steel blade's DRAWN color (playerMesh.js METAL_COLOR, not gear.js's numbers, as R32 allows) is
  lifted to a mid gun-metal, lighter than star-iron and darker than soft steel; the four won/coveted blades
  photographed beside the plain sword in the follow camera's light.
- gap1-6: the won tungsten horse armor reads near black (L 15 against chain's 27): the same lighter tungsten mends
  it; photograph it on Bess by day beside chain, tempered, titanium and soft steel.
- gap1-5: in game light soft steel, tempered steel, titanium (and chain, but for its mail) read nearly the same
  gray: give each metal's ARMOR a look of its own (lightness and a small hue step: e.g. soft steel plain light gray,
  tempered blue-gray, titanium a warm pale gray, chain darker) in gear.js MATERIALS and playerMesh.js METAL_COLOR,
  keeping R32's blade rule (blades stay told apart and none near black). Prove it as the gap verifier measured it:
  mean sRGB of each armor's own pixels, behind-left and front, by day, every pair at least ~12 apart in lightness or
  plainly apart in hue, the pictures looked at. Night may stay blue (the night's light).
- gap2-3 (polish): one plain notice, once, the first time his edge goes dull and the first time his armor is
  dented past a set point (e.g. a blade under 50% sharp, armor under 80% sound), saying the smith in Martia can hone
  or mend it; not again until it has been honed or mended. State in gear.js, the toast in main.js's 'gear' listener
  ONLY (group PLAY edits main.js's stepSpent at the same time: re-read main.js before every edit). Pin it in
  gear.node.mjs.
- PLAN §10.15's pictures: armor and horse armor in two metals worn on each of the five paths' outfits (sword,
  wizard, artificer, dragic, meric), on foot and mounted; say what the meric cape does over the armor (R42's open
  point) and fix nothing there unless it is a plain leak.

**Group PLAY** (src/main.js's stepSpent / keysWithheld lines only — group SMITH edits main.js's 'gear' listener at
the same time, so re-read main.js before every edit; src/martia/{stalls,contest,dining,race,martia}.js,
src/martia/data/{stalls,contest,dining,race,hours}.js, src/state/martiaState.js, src/ui/talk.js if needed; their
benches and smoke files. NOT src/martia/club.js or data/club.js: those are group CLUB's):
- 4-1 (BLOCKER, pre-existing, also on main): out of strength in the saddle (or seated) he is sent home like a man on
  foot (beginHomeward → hurryHome dismounts him and stands the horse at home); and a spent pending hold alone never
  leaves him disabled after a panel closes. Pin it in a bench of main's or ours that steps main.js's loop (glue.node
  or a new one) and in a smoke scenario: riding at 0 → homeward; M then Esc → keys answer.
- 4-2 (major): E pressed quickly never buys: every say() whose replies carry a price passes `deliberate: true`
  (stalls' food, the curio, the dining houses' orders if priced), so no priced reply is lit by default. Pin it.
  (The barkeep's ale and the usual are group CLUB's, the same rule.)
- economy-2: Martia's day (the purse and every daily tally) is the REAL date (`todayStr()`, the test world's own
  clock under PROVING); `ctx.clock()` stays for the HOUR only. Benches that walk days are handed a today.
- economy-3, the race's half: before the stakes race's fee while today's purse is spent, one plain line says the
  prize can't be paid today. (The ladder's half is group CLUB's; How to Play's lines are group WORDS's.)
- 4-3: a refund after a reload says so (one toast each for a meal and a stake, like the race's).
- 4-4: a section's open stake or fee is vetted on its own and refunded before the rest of a bad section is dropped.
- 4-5: LEFT (save editing only; the gear section alone already grants the piece). A floor on a lap's seconds may be
  added if it is one line.
- 4-6: race.js's head comment: "a journey or a deed's sheet cuts a race; a panel pauses it".
- owner-2: nothing on a goods stall carries a price it cannot be bought at: the goods stalls' look lines and calls
  lose their prices (food keeps them); the lamp's two prices agree, or the lamp's price goes.
- rules-9: Martia's foods keep to the setting guide (no potatoes, corn, cocoa, tomato): turnips or parsnips, roast
  chestnuts, hot spiced cider (or the like); the jokes that named them change with them, and hours.js with the cocoa.
- owner-5: LEFT (the pitch-and-catch is the artificers "trying to sell": DESIGN §6; one curio is sold).

**Group CLUB** (src/martia/club.js, src/martia/data/club.js, src/martia/sites/bar.js if needed, src/combat/foes.js's
sparHit lines only, src/combat/arts.js's ring refusal lines only; scripts/bench/club.node.mjs, duel-hand.mjs,
scripts/smoke-martia/club.mjs, and a new per-path duel bench):
- gap1-1 (major): a masher with an art must not beat the ladder. The cause, proved by the gap verifier
  (its runs not kept in the repo): foes.js sparHit's
  `parried = … && !info.art …`, so an art the duelist parries still knocks him back, and a wizard who throws Spark
  whenever he may wins rungs 1-4 36-0 untouched. Mend at that cause, in the RING only: an art the duelist parries is
  parried (no touch, no knock-back) like a swing; Sir Warin's yard sparring is not changed unless the same line
  serves both and the yard's benches still pass. RUNGS are not re-tuned (R41(2)). Prove per path on the merged tree
  (sword with a bought blade; wizard with Spark and with Wild Bolt; artificer; dragic; meric; 12 dates a rung, hands
  at 200 and 250 ms, a masher and a patient hand): every masher, art or swing, loses rungs 2-5 (R37), and the patient
  hands win about as the blade does (report the table). The ring's words (data/club.js 287, 300: "Hands and steel in
  the ring. No engines, no snares") must say what the ring allows: if bolts stay allowed, "steel and spells"; keep it
  plain.
- gap1-3: a bout starts with both men safe while the screen lifts (begin() sets b.safe = NUMBERS.untouchable and
  b.guardDue = true, or the bout clock starts at the end of the lift), so the knight takes no unseen head start. Pin
  it in club.node.mjs with the lift's own timing.
- gap2-2 (the club's words): friendly bouts are free of coins, and the words must not say they cost nothing at all:
  a friendly bout wears the gear like a real fight (DESIGN §5 means it to). Say so plainly in Corwin's and the ring's
  lines. (How to Play's are group WORDS's.) Whether a PARRIED swing should wear the blade: keep the code, say it.
- 4-2 (the club's half): the barkeep's ale, the usual, anything priced in the bar: `deliberate: true`.
- economy-3 (the ladder's half): before a stake while today's purse is spent, one plain line says the prize can't be
  paid today (Corwin's "as much again" stays true).
- owner-6: Garth welcomes each rank in its own words (a Lord is not "A knight!"); the gossip itself stays (DESIGN §6,
  R37, owner question 15).
- 5-9: two or three more drinkers in the bar at night, within R22's 15 figures a view.
- gap1-2 is REFUTED (stunned counts as open by design and is told before each bout): LEFT.

**Group CITYLOOK** (before group NIGHT, which edits the same city files after it: src/scene/martia/faces.js, roomkit.js, sites/{square,racecourse,restaurants,strip}.js, city.js's
lamp dressing and the camera's sight guard where the lamps join it; martia-look.node.mjs, city.mjs smoke pins):
- 5-4: no slits of sky between back-to-back rows (close the spine at each block end).
- 5-6: Clock Square is not empty at noon (a stall or two on its edges, walkers across it, or windows on the gable ends
  that face it).
- 5-7: the contest stage's back is framed and braced, not a plain board.
- 5-8: the line across the restaurant fronts is gone (the refuter's cause: the room material's offset factor; keep
  ledge tops out of it), for every roomkit room seen from outside.
- 5-10: the racecourse stand is not a black band at night (a night tint on the tiers; no new light).
- 5-11: a street lamp never fills the screen (lamp heads join the camera's guard, or a prop within ~1 m fades).
- 5-12: each restaurant reads as its own house from the street (its own name board flat over the door, or its own
  shutter and awning colors).
- owner-7: LEFT (R36: the stone stays; the owner is shown the pictures, question 12).

**Group NIGHT** (after group CITYLOOK and its checker, so the two never edit at once: src/scene/martia/city.js's
lamps and night dressing, src/scene/martia/faces.js's night if needed, a new src/scene/martia/lamplight.js if
wanted; scripts/smoke-martia/city.mjs's city-night; martia-look.node.mjs pins):
- merge-1 (blocker for the look, found by the lead's browser check of the merge): main 6bb20f8 DELIBERATELY darkened
  full night for Rich and Classic alike (sky.js's night row: the fill 0.78 → 0.08 and a dimmer moon: "a moonless
  night is about half the old brightness"). The village is open to the moon; Martia's streets lie in their houses'
  shadow and were lit by that fill. So at 22:00 the Strip is 89.5% black (mean 0.017) and Gate Square 16.8%, where
  52f8a1a's build on the same night is 3.9% (mean 0.078) (the lead's logs and pictures; Classic is as dark as
  Rich). The lamps and panes are still lit (the warm counts match).
  Mend IN THE CITY, with no light added and no pass (the perf rule): the city's lamps light the street as painted
  light (a warm pool on the paving and the fronts by each lamp, as vertex colour written by the night, or ONE
  additive draw of soft discs in the way of main's halos.js, shown only after dark), and the city's lit panes and
  doors take main's window glows (halos.js, as village.js registers its own; Rich only, as main's are). Main's own
  night is NOT changed: the village, the road and the Foregate at 22:00 must be byte-identical before and after.
  Measure the village's own 22:00 numbers with city-night's metric first, as the reference. The city must read as
  lamp-lit streets: city-night's bar (black < 5% of the street and its fronts) stays, unless it is shown to be unfair
  beside main's own night; then write the new bar from the village's numbers, with the reason, and let the pictures
  decide. Pictures at 22:00 and 03:00, Rich and Classic, of the Strip, Gate Square, a back street, Gear Street and
  the bar's street, before and after, all looked at; city-weight stays within its budget.

**Group LAND** (src/scene/terrain.js, src/scene/foregate.js, scripts/bench/martia-baseline.mjs/.json,
martia-land.node.mjs pins, the photo bench of the green if needed):
- owner-8: foregate-b5 moves off the east road's line (its keepClear entry stays where it is, so the grass does not
  re-roll); its colliders move with it; the baseline is re-written with the reason.
- 5-5: the mountains east-north-east of Brackenley's green come back: the city's gap in hillGap counts only near
  the city. The village's own ground and the city's ground must stay the same (land benches); pictures from the
  green before and after. If it cannot be done without moving the village's or the city's ground, LEAVE it and
  write the numbers for the owner.
- 6-2: the city's far ground blocks do not cost the village's east-facing views 7–13 calls (hide them beyond the
  distance the city itself hides at, or merge them into one far mesh culled whole). Calls before and after.

**Group WORDS** (src/ui/ui.css's .kv, src/ui/map.js, src/ui/placeIcons.js, src/ai/chronicler.js, src/folk/dealerTalk.js,
src/ui/rulesCity.js, src/ui/rules.js, scripts/build-guide.py, src/school/school.css, src/ui/panels.js's Tome line;
rules-city.node.mjs, map-martia.node.mjs, words.mjs, map.mjs):
- 5-1 / 5-2: `.kv` gets a gap and the key a basis (and stacks under about 480 px), so no row runs into its key, at
  1280×720 and 390×844. Pictures of every How to Play table and Settings' keys.
- 5-3 / owner-11: the East Road view's "to Highstrand ↑" is drawn from the North Gate and clear of "Martia".
- owner-10: the Map's place note is always in sight at 1280×720 (and Walk/Ride whole).
- rules-5: the candle icon's words get word boundaries (`\b(church|chapel|temple|synagogue|shul|mass)\b`).
- rules-6: the Chronicler writes plain modern AMERICAN English.
- rules-7: the guide's "The sacred rule" becomes "The one rule" (the code and the notes keep their own name);
  'practising' is already mended by the merge; 'catalogue' stays (the university's word, R42).
- rules-8: Hugh's sale line splits after "pleasant ride."
- owner-12 (words half): How to Play and the guide: the lively houses' waiter is "cheerful and funny", not "quick";
  the other two are the fast ones (the owner's contrast).
- economy-3 (words half): How to Play's ladder line says the prize is paid while the city's purse lasts.
- gap2-2 (the words half): How to Play's ring paragraph (rulesCity.js 236-243: "nobody is hurt", "free") says a
  friendly bout costs no coins but wears the gear as a fight does; it agrees with group CLUB's words.
- gap2-4: How to Play's wear lines say what is true: armor is dented by the blows of the road's foes and in the ring
  (not a rat's bite), and every swing that lands or is parried dulls the blade.
- gap1-1 (the words half): How to Play's ring lines say what the ring allows, as group CLUB's do.
- 6-3: the Scriptorium's book list: the number column is wide enough (school.css), picture after.
- 6-4: "1 day" not "1 days" in the Tome's Chronicle.
- rules-2: LEFT (the guide's England 1250: owner question #10, R42).

**Group LOAD** (last, alone, after every other group and checker): the first load is brought within 32,768 B gz of
main 6bb20f8 (1,084,694) as R42 rules, by moving Martia's own first-load code behind a lazy import, measured on a
build of the whole tree after every other mend. scripts/bench/first-load.mjs is re-pinned (PRE_MARTIA_GZ 1,084,694,
the head comment says which build and why). If no honest trim exists, it stops and reports the numbers.

**Group WEIGHT** (after LOAD, alone, nothing else running on the machine; it may touch whatever file its lever
needs, since every other group is done): the merge's browser check had
city-weight red: city-south-gate 405 ms and city-strip-north-s 440 ms in one frame each, while the review's
browsers were also running. Calls are unchanged at strip-north-s (118, as at 52f8a1a), but the merged world draws
408,612 triangles there against 388,262 before the merge (terrain 166,020 against 140,500: main's land). Measure
first: 25 single frames at strip-north-s and south-gate, by day and at night, ALTERNATED between the merged build
and 52f8a1a's build (and main 6bb20f8's, for the terrain alone), nothing else running. If the merge is no heavier
than the run-to-run wander LOOK recorded (LOOK's report: 304–412 at strip-north-s), say so with the numbers and
change nothing. If it is heavier, find what of main's land costs it and pull a lever that changes NO picture (R38's
(g)/(h) style: the land wholly beyond the walls is not drawn or not shadowed while the eye is inside them), with the
pictures from every street view byte-identical or a stated handful of pixels, LOOKED at. DONE when city-weight
passes 5 runs in a row with nothing else running. Never empty the Strip for it. If it cannot be done without
changing a picture, STOP and report the numbers.

**LEFT for the owner, not mended** (they go to the final list): owner-1 (the city is 4.2 × Brackenley's clearing,
10.4 × its houses and yards: which did he mean), owner-3 / rules-3 (the university's religion classes and scenery,
question 5, with the ~80 passing mentions and the campanile added), owner-4 (the race tests the rider; horses that
differ would need the dealer to sell them), owner-9 (a Squire can't buy a sword), rules-2 (England 1250 in the
guide), rules-4 (bells, the pell, the candle icon, the vow candle: question 6), owner-6's gossip, owner-7's stone;
gap2-1 (the Tome prints Chronicle entries the game's AI wrote before the rule against religion, and "Hollin Cross":
the owner says whether stored entries are re-told, hidden, or kept as the record; a plain rename is NOT safe, it
could print "the church bells of Martia"). LEFT and not asked: gap1-2 and gap1-7 (refuted), gap1-4 (the sword at
rest is thin: a model choice from before Martia), gap2-5 (a race or bout across midnight is booked to the new day:
no coin gained or lost, each day still pays at most 30).

## R44 — after the mend's seven groups (all SOUND by their checkers), 2026-12-17
- Integrated by the lead (files no group owned): rooms.node.mjs's room-material pin is polygonOffset (0, −2)
  (CITYLOOK 5-8); stalls.node.mjs counts the Strip's 3 draws (CITYLOOK 5-6); main's land.node.mjs takes the LAND
  CHECKER's SINCE patch (the cone, not the mender's ramp); strip.js's
  stall 15 draws parsnips (PLAY rules-9); bar.js's comment says (0, −2); package.json runs spent.node.mjs in
  martia-check (PLAY 4-1's pin) and gains "duel-paths" (7 minutes, run alone on a shared machine, not in martia-check).
- THE RING, once more (group CLUB2; files: src/combat/foes.js's sparHit lines, src/martia/club.js, src/martia/data/club.js,
  scripts/bench/club.node.mjs, duel-paths.node.mjs, scripts/smoke-martia/club.mjs; and src/martia/data/smith.js's
  why.blade line only):
  (a) CLUB's checker found a wizard masher with several stunning arts (Force Push, Chain Lightning, Tempest, Frost
      Shard, Wild Bolt: whichever is ready, else Spark) still winning rungs 1-3 outright, because a PARRIED art still
      stuns the duelist and a stunned man counts as open (the checker's logs).
      That breaks R37 (no masher wins rungs 2-4). Mend at the same cause as gap1-1: an art the duelist parries has no
      effect on him at all (no touch, no knock-back, NO STUN), in the ring only. "Stunned counts as open" stays (the
      design, told before each bout) for a stun that landed. Prove with the checker's masher hands and duel-paths:
      every masher loses rungs 2-5; the patient hands keep R38's floors on every path (report the table).
  (b) The ring's own lines (data/club.js, the lines about what the ring refuses, ~296 and ~315) name what the ring
      refuses as How to Play now does (rulesCity.js reads arts.js's ENGINES and RINGLESS): engines, snares, fire pots,
      false selves, groves, a mind or a body taken. Plain words, within 118 letters a line.
  (c) data/smith.js why.blade ('A sword or mace is never put by.') no longer clashes with the Character page's "Put
      by: soft steel sword": e.g. "A sword or mace is changed by wearing another of yours."
  LEFT for the owner: the bandits' won tungsten blade (parry-break every 4th) lets a swing masher win rung 5 9 of 12
  (4 outright; rungs 2-4 stay 3-2 scrapes): a won coveted blade is meant to be strong, and rung 5's ease is already
  his question (R39, R42).
- LEFT for the owner from the mend (to the final list): SMITH: titanium and aluminum armor are the closest pair (told
  apart by warmth; a darker titanium was tried); main's straw dummy at Sir
  Warin's hall has arms on a crossbar (main's file). LAND: 5-5's trade (CITY_RISE: more of the snowy peak back
  east-north-east of the green means more and steeper mountain over the city's west wall). NIGHT: figures (the
  player, townsfolk, guards) are not lamp-lit; at 03:00 under Classic a lane reads like a lit evening (the tune).
  CITYLOOK: the follow camera draws in more often near lamps (they block the eye now). WORDS: the university map's
  Walk/Ride lie below the fold at 1280×720 (main's layout, before Martia); "mass transit" takes the candle icon.

## R45 — corrections to R44 (the docs check, 2026-12-17)
- R44(b) is wrong that src/ui/rulesCity.js reads arts.js's ENGINES and RINGLESS: its ring sentence is typed, and
  scripts/bench/rules-city.node.mjs holds it to arts.js (isEngine / RINGLESS) and fails if it misses a refused art.
  The ring lines in data/club.js are held to the same list (CLUB2 pins it in club.node.mjs).
- R44's "main's straw dummy at Sir Warin's hall" is Lady Basilia's court (src/scene/masters/hall.js's straw men).
- The darker full night that met Martia at the merge is The Turning Sky's retune of 2026-12-09 (main's 6c55947:
  hemi 0.78 → 0.08, a dim moon key), not The Lighting Pass, which left the night as it was.

## R46 — the ring, a third time (group CLUB3), 2026-12-17
- Integrated by the lead: CORE-fight's spar.node.mjs takes CLUB2's patch (a
  parried blow stuns, slows and throws nothing; a stun that lands in its opening holds): all good, 1033 checks.
- CLUB2's checker's mend stands (an ART of his is judged front or behind from where HE stands, not where it strikes).
- THE BRONZE DASH MASHER IS NOT LEFT: R37 holds for every blade the smith SELLS. A rooted masher with a bronze sword
  casting whichever blade art is ready (Blade Storm, Whirlwind, Rising Cut, Falling Strike, Wind's Edge, Flash Step,
  Lunge), else F, wins rung 2 outright 6/12 (3–1), rung 4 1/12, rung 5 2/12 (duel-paths' sword 'more' row; the
  same before CLUB2). Group CLUB3 finds the cause exactly (which touches: parry-break, the opening after a dash, a
  blow from behind after a dash carries him past) and mends it IN THE RING ONLY, choosing the lever by the bench as
  R37 did. Not levers: gear.js's N (parryBreakEvery: the smith, How to Play and the Character page tell it) and the
  arts themselves (they are the field's too). Levers: the duelist's own behavior in the ring (foes.js's spar foe:
  how it answers a dash that slips its blow, where it faces, its opening), the ring's counting (club.js onHit: what
  counts toward the parry-break, e.g. a parried blow counts only if it was a blow, not an art that never closed), or
  RUNGS (data/club.js). Prefer the smallest lever that can be told in one plain sentence; if it changes what the
  player is told, the words change with it (data/club.js, and src/ui/rulesCity.js's ring sentence: allowed to CLUB3).
  DONE when: every masher row of duel-paths (sword with every buyable blade metal — soft steel, copper, aluminum,
  tempered steel, titanium, bronze — with and without the dashes; wand; every path) loses or scrapes rungs 2–5 (a
  scrape is 3–2), the tungsten row at rung 5 excepted (R44 LEFT); every patient hand keeps R38's floors on every
  path; spar.node's human-hand table (250 ms: 8/8 at every rung; 200 ms rung 5 8/8) holds; the field is unchanged
  (the out-of-ring probe byte-identical); duel-paths ALL GREEN.
- Also to CLUB3: (a) the duel's score card ("You ○ / ○○") wraps on a 390-wide phone (club.js .martia-club-pips:
  position fixed, left 50%; width max-content), a picture before and after; (b) How to Play's ring sentence
  (rulesCity.js) says, as Sir Corwin now does, that a blow or spell he parries does nothing to him, within 118 letters
  a line, rules-city.node green; (c) if a long toast (the ring's refusal, 116 letters) runs off both edges at 390
  wide, find the toast's CSS and let it wrap — only if every other toast still reads as before (pictures of three).

## R47 — the last integration, the joined check and the notes (2026-12-17)
- Every mend group is SOUND by its checker: SMITH, CITYLOOK, PLAY, LAND, CLUB, NIGHT, WORDS (R43), LOAD (plan.js
  lazy: first load +26,033 over main), WEIGHT (the sky draws last, after every solid thing, at the far plane; the
  haze tint only where fogFactor > 0: 40–50 ms back, pictures the same but a sliver of far ridge; martia-look pins
  it), CLUB2 and CLUB3 (R44, R46: a parried art does nothing; only a parried plain swing counts toward the break;
  duel-paths all green; the score card one line and the toast wrapping at 390). Lead integrated: spar.node
  (CLUB2's patch), build-guide.py's ring sentence = How to Play's (pinned in rules-city).
- LAST INTEGRATION (group FINAL; files named here are FINAL's): (1) main's place bench marks (&marks=1:
  LineBasicMaterial with depthTest false, opaque) are painted over by the late sky: make that material transparent
  so it draws after the dome (find the file; picture with &marks=1 before/after). (2) The sky-order rule (every
  opaque draw writes depth and color unblended; no Group takes renderOrder < 0; the dome and sky lights draw first of
  the transparent list) is pinned only for the world's scene: pin it for the campus and every peak scene too (they
  build their own sky with createSky), in the bench that already builds them in node (peaks-node / campus-node) or a
  new small bench in ascent-check; it must fail on the old sky.js. (3) The duel's score card at a 390-wide phone covers
  part of the HP bar: on a narrow screen, set it below the HUD's top row so it covers no bar (club.js pips CSS),
  1280 unchanged, pictures. (4) npm run guide; check the docx with python-docx: the ring sentence is How to Play's,
  no 'England', no '1250', no '12 December 2026', no religion word, the city section present.
- LEFT and accepted by the lead: the plan's ~19 ms now lands in the city-arrival task (17 → 36 ms median on this
  box), the price of the first-load budget; the live tree is 53–82 ms over 52f8a1a in the city's heaviest views
  (main's grade on the pixels shown); at night the figures are not lamp-lit.
- THE JOINED CHECK runs on a snapshot of the live tree after FINAL: every bench and every scenario (R47's list in
  the final workflow), city-weight alternated with 52f8a1a's build, plough and sky re-run.
- THE NOTES: the notes' scripts (CLAUDE.md written from main's notes; this folder staged) settle every stale
  sentence the docs rebase listed against the final tree, add WEIGHT's sky note where main's notes say the dome draws
  first, CLUB2's and CLUB3's ring rules, LOAD's arrival cost, R45's corrections, and the papers the code cites
  (DISTRICT-COMMON, ASSEMBLE, the merge's PLAN §): stage them or repoint the comments. The final commit's name is
  written by the lead at the end: say "the commit after save point 35022c2" until then.

## R48 — after the joined check (green on 3f4714e), the critic's finds (2026-12-17)
- (1) THE CHAIR'S CROSS. Main's src/scene/masters/hall.js (Lady Basilia's great chair, ~531–532, "her flame in gold")
  draws a gold upright with a short bar across its upper third: a Latin cross. No religion anywhere (the owner): make
  it read as a FLAME — a gold teardrop or tongue of fire (narrow tip up, full belly, a lick to one side if you like),
  hull()-built as the chair's gable is, the same size on the cloth, the same GOLD; no other piece of the hall moves.
  Pictures before/after (main's masters scenario: smoke-masters-hall-inside), LOOKED at, and a pin: a node check
  that the chair back's gold pieces are not one upright crossed by one bar (main's hall/masters bench, or
  martia-words' kin). Sweep every other gold or pale cross-shape in the game's scenes the same way (two blocks, one
  long upright crossed high by a shorter bar, in GOLD or a pale tone) and list what you find: a window's muntins, a
  sword's guard, a signpost or a rack are NOT crosses and stay.
- (2) THE CITY'S BUILD IN SLICES. city.js builds in slices ending after SLICE_MS (3) of work, said to stay ≤ 8 ms, but
  city-walk's log shows longestSliceMs 53.7 on the final tree (DESIGN §8: 8 ms). Find which steps run long (the
  sites' furnish, the lamplight bake, merges) and split them so no slice passes 8 ms on this box if honest, else the
  smallest you can and say why; pin longestSliceMs in city-walk (scripts/smoke-martia/city.mjs) at what is met with
  headroom on this box; the pictures byte-identical (a split changes no geometry, no seeded draw, no order of
  chance). buildMs may grow a little; keep it ≤ 1.2 s.
- (3) The Martia chunk budget (DESIGN §8: 220 KB gz) is pinned nowhere: pin the sum of the city's lazy chunks
  (entry and every chunk it alone pulls) in first-load.mjs (209,674 B today).
- (4) Not run on the final tree: the photo benches (martia, armor, crowd, light, faces, rooms, folk-martia …) and
  glue.node --mutants: run them (heavy), and LOOK at every sheet.
- LEFT for the owner (to the final list): main has moved to 7d7dfae, 32 commits past the merged 6bb20f8 (voices,
  Blender-made scenery and rigs, encrypted save sync, a resume at the last grounded position, a daily journal): a
  second merge is the owner's call before publishing, because main's new direction (Blender-made Brackenley beside a
  procedural Martia) is a design choice; the follow camera can rest inside stall 15 (with the lamps' question);
  stall 15's parsnips are untapered bars (polish).
