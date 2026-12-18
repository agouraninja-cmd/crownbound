> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# COMMON RULES for the six PLACE builders of Martia (read after COMMON.md; your own brief follows)

The foundation is committed: the land, the city (plan, faces,
walls, gates, streets, ~400 houses), the body's rules, gear, the crowd, the room kit and the townsfolk. You build ONE
place of the city on top of it: what stands there, who is there, and what a player can DO there.

## Read
`docs/martia/DESIGN.md` WHOLE (§3 is your contract: sites, districts, `ctx`, spots, state, cut short, quiet; §6 says what
happens in your place; §9 the words), `docs/martia/RULINGS.md` WHOLE (short; it WINS over DESIGN and WIRING; what it asks of
a district is written into this brief and your own), WIRING, and the foundation's reports (none of them kept in the repo: what they said is in the code's
head comments now) — they are the APIs you build on, as actually built: ASSEMBLE's (the city, the handle, `SITES`), PLAN's,
FACES' (the palette, the writers), ROOMS' (the room kit), FOLK's (`person`,
`walker`, `rider`), CROWD's, BODY's (the glue's `ctx` verbs: sit, hail, later, fade, ride,
panels; a talk's priced reply), FIGHT's (the spar hook, a target added), RULES' (gear's
functions and the state's mutators), LOOKS' (gear as it is drawn), LAND's, and
`docs/martia/FOUNDATION.md` (the lead's notes on what the integration changed). Then the code. Trust the code over any
document, and the reports over a stub's head comment: your own stubs' comments were written before the rulings
("never when `ctx.quiet`", "parented to `ctx.scene`", "whatever moves goes in `kit.live`") — where they differ,
this brief holds; rewrite them as you fill the files.

## Yours (and only these)
Your place has a SITE (what stands there: city.js `SITE_TABLE`) and a DISTRICT (what happens there: martia.js
`DISTRICT_TABLE`), and their ids differ: smithy → `smith` · restaurants → `dining` · bar → `club` · square →
`contest` · racecourse → `race` · strip → `stalls`. `<site>` and `<district>` below are those ids.
- your SITE file `src/scene/martia/sites/<site>.js`: `build<Name>(kit, plan) → { furnish(), update?(dt, playerPos),
  setNight?(k) }` — what STANDS STILL, in MAP coordinates, through the kit's writers and the room kit ONLY
  (`kit.rect / circle / room / sightBox / spot / mark / place / add / rng / doorway`, `raiseRoom`); no collider,
  spot or mark literal; no `toWorld`; NO people; nothing that moves or tells the time (the district's, below).
  Build inside your site's ground: the rects of `plan.SITES` that `SITE_TABLE` names for it (never from a number
  in a document).
  - EVERY kit write is made inside `build<Name>` itself, before it returns: every `kit.rect / circle / room /
    sightBox / spot / mark / place / doorway`, every `raiseRoom`, and a room's `table / counter / bench / hearth /
    cask / rack / stair / put`. The city copies each kit's colliders, spots, doorways, sight boxes, rooms and
    marks ONCE, as it is made (citykit.js `makeHandle`; R19): a thing written later, from `furnish()` or
    `update`, is never solid and never offered to E, and no error says so.
  - `furnish()` (idempotent; called the first time he comes within 40 of your ground) makes MESHES only: each
    room's `room.finish()` and your own costly dressing (`kit.add`). `update(dt, playerPos)` (WORLD; called while
    he is within 80) calls `room.near(playerPos)` for every room you raised: that alone shows a room's
    furnishing while he is in or at it (R26: shown within 12 of its rect, hidden beyond 16; a room with an
    `open` side within 40 and beyond 46). `setNight(k)` (0 day … 1 night; the city calls it as the night
    turns, and once right after your `furnish()`: R20) calls every room's `room.setGlow(k)`. No light is ever
    added. A site is handed neither the hour, nor `quiet`, nor the save.
  - A spot carries `district: '<district>'` (never the site's id: a spot of any other name is silently never
    offered) and a `kind` of citykit's `SPOT_KINDS`. It is never added or removed afterwards: the district
    switches it off and on with `spot.off` (a chair a diner holds, a stall shut for the night).
  - A chair he can sit on (R24): the room kit hands back `seats: [{ mx, mz, facingMap, stand: { mx, mz } }]`;
    register each as `kit.spot({ id, kind: 'sit', district, mx: s.stand.mx, mz: s.stand.mz, radius, label,
    seat: { mx: s.mx, mz: s.mz, facingMap: s.facingMap } })`. The spot's own point is where he stands up again
    (the kit makes it `seat.stand`), so it is the seat's clear STAND point, never the chair. EVERY seat in
    Martia is 0.46 high (R26: `SEAT_H` in roomkit.js and townfolk.js; he and your people are sat at it), and a
    seat's data carries no height: a seat you build yourself (a bench in a square, a tier of the stand) has its
    top there.
  - A ground where the peace does not hold (the smith's yard, the dueling floor) is a ZONE:
    `kit.room({ id, x0, x1, z0, z1, peace: false })` with no `ceilY`.
  - In a street or a square, whatever solid thing you build stands inside your site's `keep` rects
    (`plan.SITES.<square>.keep`, and `plan.SITES.northAvenue.keep` for the North Gate's post) or at a
    `plan.STALLS` pitch — never on a crowd LANE's band: the crowd reads no colliders.
- your DISTRICT file `src/martia/<district>.js`: `create<Name>(ctx) → { id, update(dt), interact(spot) → handled,
  step(dt), state(), abort(reason), vet(section), busy?(), dispose?() }` (`update` calls your own `step`, which
  is your clockwork alone) and `export const COMMANDS`.
  - It reads its site ONLY through `ctx.city.sites.<site>` (WORLD `marks, spots, places, rect, rects, rooms,
    doorways`) and never imports its site file.
  - PEOPLE: it makes its own with `townfolk` (`person`, `walker`, `rider`) at its site's places, with
    `parent: ctx.city.live` (R14), and steps, hides and shows them itself — only while he is within 60 of its
    ground, and within its share of the figure budget ("Cheap", below). `ctx.talkTo(p, script)` takes the person
    itself.
  - WHAT MOVES is the district's too (R21): whatever turns, swings, lights or folds by the clock, by `ctx.quiet`
    or by what he does (a clock's hands and its jack, an awning let down, an invention on the stage, sparks at
    the grindstone, a dish, a flag, a board whose WORDS change) is built in your district file, added to
    `ctx.city.live` (WORLD coordinates; shown and hidden with the city) at a `place` your site wrote, stepped
    from your `update(dt)` and taken out in `dispose()`. The site builds only what stands still (the tower
    without its hands, the board without its words). Changing words are drawn as the city's own read boards are
    (ASSEMBLE's report: a canvas texture on one small mesh), and only where there is a `document`.
  - `ctx.quiet` (the default under `?smoke=`) silences what the CITY starts by itself (R21): no `ctx.hail`,
    nothing begun by the clock (a contest, the riders' lap on the hour, the knights' show bout, the jack's
    strike), no crowd. It does NOT take people away: everyone an E of his needs (the smith, a waiter, the steward
    and the field, the doorman, a stallholder) is there and answers under `quiet` exactly as in play, and
    whatever he starts by E, or a test command starts by hand, runs whole.
  - Seat him with the spot's OWN seat — `ctx.sitDown(spot.seat)`, never a copy or a seat of your making: the
    glue knows whose seat it is by identity, offers only that district's spots while he sits, and answers false
    when he could not be sat.
  - `COMMANDS` (RULINGS R13): test-world rows `{ name, also?, group, usage, about, run(args, game, { fail }) }`
    (`game.martia.districts.<district>` is your district). ONE row, named by your district's own word — `smith`,
    `dine` (also `dining`), `club`, `contest`, `race`, `strip` (also `stalls`) — and what follows the word is
    arguments your `run` reads (`race trial`, `club rung 3`); `group: 'Martia'`, a `usage` that lists the
    sub-words and an `about` are required. `addCommands` (src/proving/commands.js) refuses a row that lacks one
    of them, or whose word is taken, with a `console.error` — and any console error fails every smoke scenario.
    Register no other word: `martia` is the glue's (`martia go <place>`, `martia hour <h | off>`, `martia load`,
    `martia list`), and `hp`, `heal`, `stamina`, `coins`, `rank`, `time`, `nextday`, `horse`, `give`, `tp` and
    `go` exist already: use them, add no second.
- your DATA file `src/martia/data/<district>.js`: every tuning number and EVERY WORD a player reads in your place.
- your node harness `scripts/bench/<district>.node.mjs` and your smoke file `scripts/smoke-martia/<district>.mjs`
  (the runner loads every file of that folder; yours exports `scenarios = { '<name>': async (t) => { … } }` and
  imports nothing from the runner; every scenario's name is your district's id or begins with it and a hyphen —
  `dining`, `dining-brisk` — because a name two files give makes the runner refuse the whole run; the HEAD
  COMMENT of `scripts/smoke-martia.mjs` is the how-to: seeded save, the world stepped by hand, clocks pinned with
  `martia.setClock`, toasts read from `window.__seen`; read `scripts/smoke-martia/fixture.mjs` as the worked
  example). In a hand-stepped loop call EITHER `G.martia.update(dt)` (the whole city: it calls your `update`,
  which calls your `step`) OR `G.martia.<district>.step(dt)` alone, never both for one tick: both together run
  your clock twice (R21). `ctx.later` and `ctx.fade` are counted in `G.martia.update(dt)` alone (R27: the glue
  has no `step` of its own), so whatever of yours waits on one — most things do — is stepped with the WHOLE
  city; your `step` alone is only for clockwork of your own that uses neither. You do NOT run a browser:
  the lead's one smoke agent runs every scenario afterwards. Write it carefully against the helpers and say what
  it asserts.
- nothing else. If the glue, the kit, the room kit, the townsfolk, gear or the plan lacks something you need,
  first look for a way inside your own files; if there is none, write the exact change under "wanted from others"
  and build your side so it works the moment the lead applies it.

## Rules of the house
- Time: every timed thing takes `dt` from `update` / `step`; everything by the clock reads `ctx.clock()` / `ctx.hour()`.
  No `setTimeout`, `setInterval`, `Date.now()`, `Math.random()` in a district: chance is `makeRng` on a seed of the
  date and a name of your own.
- Words: plain modern AMERICAN English, a speech-box line ≤ 118 letters, no real year or country, NO religion
  (DESIGN §9's banned list). `scripts/bench/martia-words.mjs` exports `checkLine(text)`, `checkLines(lines)` and
  `stringsIn(DATA)`: your harness runs EVERY string a player can read in your place through it (data, labels,
  prompts, toasts, captions, board words). It is strict by design (R15): reword a line it faults; if the rule
  itself is wrong, say so under "wanted" (the file is the lead's). Warm, funny where the owner asked for funny,
  never crude. Names of people are yours to invent (plain, no saints); the city is `CONFIG.realm.city`, never typed.
- Money (R11, R23): coins only through `ctx.state.spendCoins(n)` — it answers `{ ok: true }` or
  `{ ok: false, why: 'coins', have }`, an OBJECT either way: test `.ok`, never the answer itself — and
  `ctx.state.addCoins(n)` (it answers nothing). A STAKE is taken with `spendCoins(stake)` before the game; on a
  win it comes back with `addCoins(stake)` (his own money: not through the purse) and ONLY the prize above it is
  paid with `ctx.state.purseWin(prize)`: the ONE shared purse, 30 coins of winnings a day across all of Martia's
  games. `purseWin` pays `min(prize, purseLeft())` and returns what was actually paid; past the purse a win pays
  a ribbon and the line "The stewards have paid one man all they may today." A loss does not refill the purse.
  NOTHING grants or sells XP, streak or stamina, ever.
- Health (R24): mending HP is `const p = ctx.player; p.hp = Math.min(p.maxHp, p.hp + n); p.onHpChange(p.hp, p.maxHp);`
  and nothing else; he is hale when `p.hp >= p.maxHp - 0.01`. HP is not in the save.
- State: `ctx.state.martiaSave('<district>')` is your LIVE section; change it and call `ctx.state.commit('martia')`.
  Your `vet(section)` returns false for anything malformed (the glue then gives you {}). Daily limits through
  `ctx.state.dayCount(section, key, cap)`. Meeting a person: `ctx.state.meet('martia:<district>-<who>')` / `hasMet`
  (`martia:club-doorman`: one namespace for six builders). You reach the save through `ctx.state` ALONE (R4):
  never import `src/state/state.js` or `martiaState.js` (the smith's two files are the one exception, in their own
  brief); you may import the PURE `src/state/gear.js` and `src/state/config.js` to read their tables. `ctx` has
  28 members, `ctx.ride` 5, `ctx.state` 11: nobody adds one.
- Panels (R1): `ctx.openPanel(id)` opens exactly `'smith'`, `'board'` (the Quest Board) and `'map'`; any other id
  answers false and nothing opens. Styles (R9c): a district never edits `src/ui/ui.css`; a UI module of yours adds
  ONE `<style id="martia-<district>-style">` of its own at init (only where there is a document), built on the
  parchment classes and variables ui.css already has.
- Cut short (DESIGN §3): a bout, race or meal cut short — spent stamina, a deed's sheet, his leaving your ground,
  a talk left, a reload — is NO RESULT: the stake, entry or price comes back (after a reload, at the next load,
  from `open = { coins, date }` in your section), the day's paid try stays used, nothing is won. `abort(reason)`
  must leave everything clean: people back at their posts, him standing, keys free, no timer left.
- His real day in the city's mouths: where DESIGN §6 gives your place a line that reads his real day, take it
  from `ctx.facts()` (src/folk/householdTalk.js `facts`, and R24's two fields): `name` (his name, '' when none:
  write every such line so that it also reads without a name), `doneToday` (the texts of today's done deeds, []
  when none), `deedsDone`, `stats.ath | int | wis | inf` (a level and its fraction), `wounded`. What it has not,
  READ (never write) from the live save, `const s = ctx.state.getState()`: his rank is `s.rank`
  (`ctx.state.rankStep(s.rank)`: Knight is 2); the levels he is short of Knight are
  `CONFIG.ranks.find((r) => r.title === 'Knight').totalLevels` less the sum of his four `s.stats[k].level`
  (`rankProgress` counts only to the NEXT rank); his stamina is `s.stamina.current`. A kind line for a day with
  no deed yet; never count days (`facts().day` and `.days` are not for a district's mouth). A deed's text is his
  OWN words, in any tense and of any length (R26): never build a sentence on it ("who {deed}"); say it as a
  quotation — `A toast to {name}! Done today: "{deed}".` is the pattern, the words yours — and keep the whole
  line ≤ 118 letters by cutting a long deed short at a word and closing it with three dots.
- Cheap: ≤ 15 full figures in any view, SHARED by the districts (R22), so each has a ceiling of its own and shows
  its NEAREST people first (the rest hidden; their stalls and seats still stand and still answer E; a hidden
  holder is shown as he comes near): strip 8, smith 2, dining 5 (only in the ONE house he is in or within 12 of
  the door of), club 5 in the bar room or 6 in the vault (never both), square 8, race 6. The crowd's walkers are
  not counted. A site's static shell always drawn, a room's furnishing hidden unless he is near; no new light;
  anything flat you draw on the ground (turf, a ring, a line) lies 0.05 above y 0 with `polygonOffset(−2, −2)`
  (the land is 0, the city's paving 0.03); your site within the collider budget the assemble report gives you
  (if none is given: ≤ 110 colliders).

## Proof — your node harness `scripts/bench/<district>.node.mjs` (plain node, `all good: …`, exit 1 on any fault)
Build the world and the real city in plain node (as `scripts/bench/martia-node.mjs` does), make the glue with a
fake game (as `scripts/bench/martia-contract.node.mjs` does), and prove YOUR place: the site builds inside its
ground, every solid thing of a street or square inside a `keep` rect or at a stall pitch; every kit write is made
in `build<Name>` (after `furnishAll()` and a minute of stepping, every spot of `city.sites.<site>.spots` is one
of `city.spots`, and every table and counter stops a walking man: a write made too late fails one or the other);
every spot names your district and is reached on foot from the South Gate (and a horse cannot enter a room: test
her as `martia-node.mjs` does — her circles against the colliders `reaches(c, 0, 2.6)` keeps, handed to `solidAt`
without their heights, for `solidAt` alone passes under a lintel as a man on foot does); every
seat's stand point is clear; every talk is walked to every end (each line through `checkLine`, each reply ≤ 60
letters; a line that carries his name or a deed tried with none, with a short one and with a deed of 200 letters:
≤ 118 letters each time); every purchase and prize moves coins as it says and NOTHING else in the save (compare
the save before and after, field by field: no XP, streak, stamina); the purse caps; the daily limits; every
cut-short path refunds; `abort` from every state leaves no timer and him free; `vet` rejects junk; the clock's
events fall where they should over a whole week of `ctx.clock()`; under `quiet` nothing is hailed and nothing
begins by the clock, while everything he starts by E, or a command starts by hand, runs whole with its people;
never more figures shown than your ceiling. Run it in a private snapshot (COMMON's rule): for you the base was the
integrated foundation's commit — check the snapshot's commit before you trust a proof.

## Report (as COMMON.md asks) — plus: the test-world commands you added, what your smoke scenario asserts, and a
plain list "what a player can do here" in the owner's words, each line marked done / partly / not done.
