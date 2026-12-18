# CROWNBOUND — Medieval Productivity RPG

## Vision
A third-person, low-poly 3D medieval life RPG — set in **England, around 1250** — that is also the owner's personal goal tracker.
The player lives in **Brackenley**, a village in a clearing of the Brackenwood — his hovel and
twenty-six neighbours' houses about a green, someone at home in every one and his first friend among them — in the **Kingdom of Aldermere**
(both fictional; names in `CONFIG.realm`, shown on the Map of the Kingdom). The east road runs out of the clearing to
**Martia**, in the same world — walked, or ridden on the horse bought there: a walled city of light grey stone for
knights and artificers (until 2026-12-07 the market town of Hollin Cross), whose horse dealer's yard is now the
Foregate under its South Gate.
**Real life levels you up; the game is where you feel it.** The player completes real-world goals
(lifting, tennis, business, learning, saving), writes them as deeds in his journal (Esc → Journal), and
the character grows. Sessions are short (10–15 min daily). Honor system — no verification.
The Epic Quest is the year's great work, and **the Coronation is earned, not scheduled: it
happens the moment the character reaches King** (71 total virtue levels over the five virtues; 70 over four, until
The Five Virtues, 2026-12-14).

## Tech
- Vite + vanilla JS + Three.js (^0.169). No frameworks. ES modules.
- @anthropic-ai/sdk in the browser, pointed at the game's OWN server (src/ai/line.js →
  server.js, since The Sage's House, 2026-12-03): the server holds the Anthropic key, as
  CompNinja's does, so no player gives one. The Sage, the Chronicler, the folk's free talk and
  the professors all go through it. Models + tuning in CONFIG.sage / chronicler / voices /
  teacher; the server's address in CONFIG.ai.
- One small server (server.js + server/aiproxy.js): plain Node 18+, no npm packages, on Render
  (render.yaml). It serves only the AI; the game itself is the static build on GitHub Pages.
- All art is procedural low-poly geometry, flat-shaded, warm earth tones under a painterly sky.
  No model files and no image files — the few textures are drawn on a canvas at load: a soft
  round dot (sprites.js), the sun's disc and the moon's face (sky.js). Pictures in the UI
  (the Map, the shop's wares) are SVG built in code.
- UI is DOM overlay (HTML/CSS), parchment-and-ink styling, font: IM Fell English (Google Fonts, serif fallback).
- Persistence: localStorage key `crownbound_save`, `saveVersion: 15`, migration hook in `state.js`
  (v1→v2 adds the monthly campaign; v2→v3 adds sleep tracking; v3→v4 the sleep ledger log;
  v4→v5 the chapman's shop; v5→v6 the earned Coronation — drops the epic deadline;
  v6→v7 the monthly reckoning — grows the treasury; v7→v8 the Chronicler's weekly chronicle;
  v8→v9 the chest — weapon in hand + loaf larder; v9→v10 the virtues renamed —
  str→ath, agi→int; v10→v11 Intelligence reset to level 1, rank recounted; v11→v12 the
  miller's strip — the field begins fallow; v12→v13 the day book — coin laid in by month
  becomes day-book entries; v13→v14 several deeds a day — the one daily slot becomes the
  day's list; v14→v15 the fifth virtue — Mindfulness, `stats.mnd`, begins at level 1). His name and the folk he has met (`name`, `folk`) came after, as optional
  fields: no version bump. The test world (`?test=1`, The Proving Ground)
  keeps a save of its own under `crownbound_test_save` and never writes the true one.
- Target 60fps on mid-range laptop: merged static geometry (props are baked — meshUtils.bake),
  one shadow-casting directional light, cheap particles, no post-processing. The look's finishing
  touches cost no pass and no light (The Lighting Pass): a colour grade laid into the tone mapping
  and the fog's shader chunks (src/scene/grade.js), ambient occlusion painted into vertex colours
  once at load (src/scene/occlusion.js), and additive glows for lit windows (src/scene/halos.js).

## File structure
(Since The Five Virtues, 2026-12-14, the paths and the masters are FIVE: wherever a line below says "four paths" or
"four masters" of a file, read five — that Noted decision says what each file gained. The new files are listed.)
```
index.html            DOM skeleton: canvas mount, HUD, panels
server.js             the game's one server (npm start): a .env loader and Node's http, serving server/aiproxy.js — holds ANTHROPIC_API_KEY (the Sage's House)
server/aiproxy.js     the Sage's House: POST /api/ai/v1/messages passed to Anthropic under the server's key, only as the game asks (CORS origins, the config's models and max_tokens, text only, no tools/stream), within a day's budget, a visitor's day and a visitor's minute; /healthz; / → the game
render.yaml           the Render Blueprint for server.js (the service crownbound-sage; the key entered in Render)
src/main.js           boot: state load, world build, systems, game loop
src/state/config.js   all tuning constants (XP curve, ranks, rewards, stamina, combat, campfire tiers; v5's `paths`, `arc` and `foes`; the four masters, `masters`, with MASTER_ORDER and masterWho — The Four Masters; pathOfMaster / masterOfPath — the one kind each master teaches, and the one master of each kind: One Kind Each)
src/state/dates.js    local-date helpers (YYYY-MM-DD, Monday week start); hourWords (an hour as words)
src/state/state.js    save/load/migrate, rollover (on a load, and turnTheDay while the game stays open past midnight), XP/coins/streak/stamina mutations, pub/sub events; "the training" (The Four Masters: his mentor, his title, the arts he has learned, his six keys, his spellcaster, the stone shown — getTraining … showStone) and the Ascension's `arc`
src/state/plans.js    a deed's when & where (pure): hourLabel / timeLabel / spanLabel / lengthLabel, deedPlan (its start and place as words, "at 3:15 PM, at the library"), splitPlan / composePlan, the chips' rows, planStart (an hour guessed from old free-text plans) and calendarUrl (Google Calendar's new-event link)
src/state/farming.js  how wheat is really farmed, as Roger teaches it (The Farmer's Hand; pure, loads in plain node): FARMING_JOBS, RULES — twelve rules, three a job (till: wet, across, deep · sow: rate, cover, seed · tend: root, thistle, damp · reap: ripe, dew, stook), each { id, job, name, mistake, lesson[], fix[2], cases[{ id, signs[], options[{ say, ok?, rest?, bad? }], right[], meh? }] } —, ruleById / rulesOf / caseOf, lessonDue(job, taught, crops) (one new rule each time a job comes round), drawCall(job, { taught, date, crops, rested }) (the day's case, seeded by the date; a rule taught today is the one asked), judgeCall(rule, kase, pick) → right | meh | bad (+ rest: the field is left today), JOB_WORDS
src/state/sleep.js    the sleep plan read (pure, plain node — The Journal): parseHm / hmOf / hmLabel ("10:30 PM"), shiftDate, bedTimeOf / wakeTimeOf (a night is named by its evening: a bedtime before noon is after midnight), planHours / hoursWords, nightToAsk / sleepQuestion (the night to ask about once its planned waking has passed — never one before the plan was written, nor one answered or passed over), nightVerdict ('kept' | 'partly' | 'missed'), nightEntry, nightOfEntry / hoursSlept (the cot's old nights and the journal's alike), lastNights
src/state/vow.js      the vow read (pure): a day's verdict (dayVerdict), the month's tally, the pattern of the pulls (urgePattern / patternWords), sleep and coin side by side (sleepSideBySide / coinKept), the triggers and their hints, the if-then plan's words; loads in plain node
src/state/paths.js    the Four Paths (v5; reshaped by The Four Masters; pure, loads in plain node): PATHS (sword / wizard / artificer / sorcerer — each one's virtue and its words), FOCI (a wizard's wand, spell book and staff: power, cooldown, cost), ARTS — one row an art: its slot (1–6: its place in its path's order, the order it is taught — not a key; 'basic' = F with a spellcaster in hand, 'air' = F in the air), the level of ITS virtue it is taught at, its cost and cooldown, how it is cast (`cast`: anim, time, air, hands, show) and what it does (`does`: pieces, each at its moment), a line for the Character page (`tell`: every number in it a HOLE — {dash.dist}, {#strike}, {trap.root} … — filled from that art's own row as the table is read, in words to the nearest half by `inWords`; a hole that names nothing in its row throws at load) and its lesson (teacher-neutral: each master frames it in his own voice) — artById / artsOf / allNumbered / artStatus ('learned' | 'ready' | 'locked', by the art's OWN virtue) / levelsOf / nextOf / teachable / upcoming (each with `only`, a path: what ONE master can teach — One Kind Each) / titleOf (his TITLE: the path of his strongest virtue) / builtAtBench, rankStep, armorTier, inWords
src/state/gear.js     gear (Martia, 2026-12-07; pure, in the first load, loads in plain node; it does not import state.js): what his sword, mace and armor and his horse's barding are MADE OF and what that is worth in a fight — GRADES (the owner's basic / rare / scarce / coveted / legacy), SLOTS (sword, mace, armor, barding), MATERIALS (twelve metals: edge, keen, holds, share, the prices, color and sheen), WON (the three scarce pieces won, never sold), WEAR, SHARPEN_PRICE, MACE_OVER_SWORD; priceOf / reforgePrice / mendPrice, canBuy / canSharpen / canMend (the smith asks, and state.js asks the same), handDamage / armorShareWith (a save with no gear computes v5's numbers exactly), parryBreakEvery / armorTurnEvery (the ring's counters), oldBlade / keepOldBlade (HIS OLD BLADE: a sword or mace he owns with no row of its slot is soft steel and dull, written as a row the first time anything is written in its slot), addGearRow (a blade bought also gives him its form, `shop.owned`, and puts it in his hand: since the peddler went the city's smith is the only seller of blades), owedWon / grantWon, vetGear (from migrate), the wear hooks blowLanded / blowTaken and wearNotices (a dull blade or dented armor told once); state.js buyGear / wearGear / putByGear / reforge / sharpen / mend are the acts that write it
src/state/martiaState.js  Martia's part of the save, `state.martia` (pure, in the first load; it does not import state.js): vetMartia (from migrate) and bindMartiaState → martiaSave / dayCount / purseLeft / purseWin, which the glue puts into its ctx.state; a read writes nothing; the ONE purse of a day's winnings (`CONFIG.martia.purse`; the day the real date)
src/state/prefs.js    device preferences (mouse feel; the lighting, rich or classic — read once at load; the voices — on, volume, move on by itself), own localStorage slots outside the save
src/state/mirror.js   dev-only save mirror: pushes each change to /__save; an empty boot adopts the file
vite.config.js        dev server config + save-mirror plugin (/__save ⇄ saves/crownbound-save.json); the build's manualChunks (three.js and the university's catalogue built as files of their own, kept by a browser across a new build)
src/scene/layout.js   where everything stands: LAYOUT positions, NORTH (the compass), the path's centreline, dirt patches, the field's own frame (fieldToWorld / worldToField / fieldGap / trackGap), the neighbours' plots and the lanes between them (houseToWorld / worldToHouse / doorstep / houseGap / yardGap / doorGap / laneGap); `masters`, the four masters' places out in the Brackenwood (The Four Masters: each a few walkable `pieces`, a `path` in from its `mouth`, its own rects and its `ceremony` mark — v5's `drill` and drillGap are gone)
src/scene/meshUtils.js  shared geometry tools: seeded rng, value noise, mesh() + bake() / bakeDeep() static batching, hull() for any convex solid, tint/sway/batch helpers, hit flash
src/scene/kit.js      the building kit: palette, thatch roofs, boarding, stone footings, villager heads/arms/robes
src/scene/cottage.js  the cottage kit the neighbours' houses are raised from: walls (daub/cob/stone/turf, wattle/plank/open for outbuildings), frames (box/cruck/post), thatch in three courses (gable/hip/half-hip), doors (`live`: a real doorway and a leaf on a hinge of its own; `live: 'flat'`: no doorway cut — the leaf or hurdle hung on the wall's face, for walls that cannot be cut), windows, smoke holes, lean-tos, outbuildings, a lean, c.mark() (named places for whoever lives there); raiseHouse() stands one on its plot, turnedRect() is its collider
src/scene/toft.js     the yard kit: fences and hedges, garden beds and their crops, vessels, woodpiles, ricks, tools, a pond, the beasts at rest
src/scene/houses/     the neighbours' houses, one file each (26; weaver.js and chandler.js, the two young women's, since Bonds & Bloodline — a live door each, and `seat` / `light` marks: the weaver's `seat` is marked { stands: true }): its name, its line on the map, and build(c) — its walls and roof and the touch that sets it apart; index.js lists them (every front door is live since The Householders — someone goes in and out at each; three have more: flaxwife.js — a live door, her bench, the marks `seat` and `light` — wayside.js, the clerk's and his wife's — a live door, her pea bench, the marks `seat` and `light` — and farmer.js — the farmhouse at the wheat field's gate, the thatcher's cottage until The Farmer's Hand: a live door, his bench, a little barn, a rick and a dung heap behind)
src/scene/village.js  the 26 houses assembled: each built, stood on its plot (LAYOUT.houses) and baked into its row; their colliders, hearth smoke, doorways and windows lit after dark, and sight() — what the camera's guard may not pass; `live` (every door's leaf, lifted out of the bake and folded into ONE skin whose bones are the hinges), `doors` and `places` (a house's door and marks, in the world)
src/scene/terrain.js  analytic terrain height fn (gameplay) + the drawn land: faceted vertex-colored ground, dirt path, the worn earth about the neighbours' houses and down the lanes, outer hills, far mountains — one land from Brackenley along the east road to Martia (the village's heights exactly as they were within 92; the Foregate's from martiaLand.js — hollinLand.js until Martia, 2026-12-07 — and the city's ground flat within its walls, its coarse tiles ONE mesh, 'terrain-city', culled whole; beyond 20 of the walls the land as if there were no city, held to a cone over the city's land by `CITY_RISE`; the road's country between, blended), drawn in 32-unit tiles fine along the way and coarse out to the mountains (buildTerrain); about the four masters' places (The Four Masters) the HOLLOW (the drawn hills let down onto the walked land within 14 of a place), their glades' earth and their paths' dirt, the CARVES (the WALKED land only, lowered under the workshop's room and stair) and the MOUTH (no drawn land over the stair's open part)
src/scene/realm.js    the land between (pure): MARTIA (where Martia's own map lies in the world, turned; HOLLIN until Martia, 2026-12-07) and toWorld / toMap / mapToWorldFacing, ROAD (the east road as one curve: points, length, at(d); since Martia it runs on across the Foregate's yard to the South Gate's sill, LEGACY_ROAD the old road alone), nearestOnRoad / roadGap, cityGap / northGap, walkGap / REALM_BOUND (the walkable land — the clearing, a way 20 either side of the road, the Foregate's round, the city within its walls and the way out of its North Gate — as player.js's `bound`, with clamp()), masterGap / underGap / MASTERS_REACH (the masters' places and paths, and the workshop's under pieces: REALM_BOUND and regionAt ask them beside walkGap, which is unchanged), regionAt ('village' | 'road' | 'martia' | 'wood' — at a master's place or on the way there), cityClears (where nothing that grows may stand: weeded after the draw)
src/scene/martiaLand.js  Martia's map (pure; hollinLand.js until Martia, 2026-12-07): roadX (the Foregate's street and the road north), where the Foregate's things stand (STABLE, PADDOCK, DEALER, BOOTH, TROUGH, RAIL, FOUNTAIN — where the market cross stood —, HOLLY, SIGN, SPAWN), hMap (its ground), inPaddock, the city's frozen lines (CITY, GATES, WALL, NORTH_ROAD; cityGapMap, wallRectsMap), dirtAt / foregateColour
src/scene/greenery.js the trees, rail fences, tufts and flowers of the Foregate and the east road (railFence, oak, pine, birch, holly, tuftGeometry / plantTufts, FLOWERS / flowerGeometry), moved out of hollin.js when it became foregate.js (Martia, 2026-12-07)
src/scene/grass.js    grassTint(x, z, out): the grass's colour, shared by every ground in the world and the flora on it
src/scene/roadside.js the east road's own dressing (buildRoadside): the Brackenwood either side of the way (trees with colliders where a man can reach them), rail fences along the open country, a signpost at the village's end, a waystone (a wayside cross until Martia, 2026-12-07: `WAYSTONE_AT`), boulders, grass and flowers
src/scene/daylight.js the hour of the real day: skyAt(date) — where sun and moon stand by the player's own clock (pure), + `daylight`, what unlit things read of it
src/scene/sky.js      the sky that keeps the hour: dome, sun, moon in her phase, stars, low-poly clouds, fog, the key + fill light, the shadow box that follows the player
src/scene/scatter.js  merged woodland: pines/oaks/birches, boulders, pebbles, and the backdrop forest beyond the village's clearing (kept off the east road's way: walkGap; off the masters' places and paths by a SKIP after each tree's draw — THROWAWAY, never a re-roll)
src/scene/flora.js    grass tufts, meadow grass, wildflowers, ferns, bushes — no colliders, all wind-swayed (addFern / addBush, with a `y`, for the masters' woods)
src/scene/masterwoods.js  the woods about the four masters' places (The Four Masters; buildMasterwoods, built last by world.js from streams of its own, its trees in a list of its own — never scatter.trees, which flora.js reads mid-draw): near trees with trunks, shadows and sway about each place and its path, a collider on each trunk a man can reach, undergrowth where the wood meets the open ground, the markers at the paths' mouths (none at Master Gervase's)
src/scene/wind.js     the shared wind clock + the vertex-shader patch that sways foliage and grass
src/scene/ambient.js  ambient life: smoke from the hovel's roof and the neighbours' hearths, motes in the light, birds, butterflies
src/scene/particles.js  soft-puff particle pool (one Points draw call per pool): smoke
src/scene/sprites.js  the canvas-drawn soft dot texture + additive glow billboards
src/scene/grade.js    the look laid over the whole picture, no pass of its own (The Lighting Pass): THE GRADE (vibrance, a mid-tone S-curve that leaves blacks and whites put, cool shade / warm light) laid into three's Neutral tone mapping — every renderer and bench draws with it — and the fog, mixed after it, graded the same; THE SUN IN THE HAZE (the fog toward the sun takes the sky's glow, setFogSun — two uniforms shared by typed array with every material three makes); patched into three's shader chunks when sky.js first imports it
src/scene/occlusion.js  ambient occlusion painted once into vertex colours as the world is built (The Lighting Pass): shadeContact (what stands on the land darkened toward its foot) and shadeGround (the land's facets darkened by walls, trunks, stones and under trees' crowns); world.js calls both at the end of buildWorld; only colours change
src/scene/halos.js    after dark, a soft additive glow before each lit window and doorway (the village's, the hovel's): one Points draw, hidden by day; createHalos / haloSpot
src/scene/structures.js  hovel (+interior, the sleep board on the wall — it opens the journal's Sleep page —, the vow candle on the pot shelf, shop upgrades), tome pedestal, exchequer booth (+ the clerk, a group of his own), granary, miller, the miller's shed (+its hinged door, SHED_DOOR), dummy mesh
src/scene/clerk.js    the clerk's day: clerkDay / clerkAbed by the clock (pure), createClerk — his walk between the Exchequer and the wayside house (a road planned once round the fixed colliders), his door, his windows dark abed
src/scene/field.js    the wheat field (Roger the farmer's; "the miller's strip" until The Farmer's Hand): the ploughed bed, the seven looks a ridge can wear, fence + gate + hayrick + harrow + scarecrow; draw(looks) rebuilds the crop; kick() throws earth/seed/chaff as he works; `plough` — the heavy plough, its own Group that is taken by the handles and wheeled about
src/scene/alive.js    villager aliveness driver: breathing, head-tracking, fidgets, greet nod, waypoint stroll (+errands off the rounds: errand / hold / rejoin / place / setHidden)
src/scene/millerday.js  the miller's night: millerAbed(date) (pure: his hours, CONFIG.miller) + createMillerNight — the walk to his shed, its door, abed out of sight, and out again in the morning
src/scene/campfire.js campfire mesh, tongues of flame, sparks, smoke; scales with streak tier
src/scene/trainingYard.js  Sir Warin's training yard, built (buildTrainingYard: rails open to the west, three pells, a straw butt, a rack of spears and wooden swords, a trestle workbench, a striped arming pavilion and its cresset — in world coordinates, on the real ground; its colliders and named spots: post, bench, pells, butt) and the knight himself (buildKnight: a man of the village's rig in mail and a surcoat) — unchanged inside since v5; since The Four Masters stood in a glade south of the village by src/scene/masters/yard.js, which turns it
src/scene/masters/    the four masters' places (The Four Masters), built by the glue (src/ascent/mentors.js) once world.js has taken `statics`: index.js (buildPlaces — each place's builder called with the seed its own bench proved: yard 7, house 7, workshop 7, hall 61), yard.js (Sir Warin's training yard, trainingYard.js's turned into its glade, its pells and butt rocking unturned), house.js (Dame Idonea's stone house of two storeys, west of the village), hall.js (Lady Basilia's hall on its plinth behind a gated court, south-west), workshop.js (Master Gervase's glade, the knocking stone that sinks, and the workshop down a stair under the thicket, south-east). Each gives a PLACE { id, group, post, bench, targets, ceremony, spots, within(x, z, y, pad), update(dt, player), stone? }; its colliders go on after the world's, its walls last; it adds no light (its rooms name theirs: interior.js)
src/scene/masters/grove.js  Elder Oswin's grove (The Five Virtues; buildGrove, LAYOUT.masters.oswin): a glade in the wood north-west of the village — his round hut, a spring in a ring of stones, a fire ring, a great oak and a storm-struck oak (`elements`: water, fire, wood, lightning — what the meric's Absorb takes in), two herb beds, a split-log table (the bench), three figures of straw and withy (targets), two stones at the way in; no door and no peace
src/ascent/voices/oswin.js  Elder Oswin's own words (the meric's master; no religion in him): every part mentorTalk.js reads, as the other four voices have
scripts/bench/virtues.node.mjs  The Five Virtues' own check (plain node): the five virtues and the ranks one level higher, the save's step to v15, the hand rule measured (0.7 of a spell's power, 0.6 of its wait), and every art of the dragic and the meric carried out in the real engine — the XP gates both ways, Shadow Step's reach by level and its chooser, each element taken in and let out — and everything given back at a reset
scripts/bench/grove.node.mjs  Elder Oswin's grove proved in plain node, as yard/hall/house/workshop.node.mjs prove the other four places
scripts/bench/sky-order.node.mjs  the sky's draw order in each scene with its own sky (Martia; last of ascent-check)
src/scene/world.js    assembles scene, exposes interactables + terrainHeight; update() drives the ambient scenery; the masters' woods built last (masterwoods.js), after `statics` is taken
src/player/playerMesh.js  procedural peasant figure: a jointed rig (knees, ankles, elbows, spine) + RIG, its measurements; the hoe and sickle, hidden in the stick hand; lookFor / applyLooks — his height and age worn (size, head, hair, beard, lines, stoop)
src/player/heroLook.js  which body the hero wears (The Realistic Hero, a test): 'classic' | 'real' — a device preference (localStorage crownbound_hero) or ?hero=, read once at load; REAL_HERO, heroLookId, setHeroLook; and which outfit the realistic body wears (HERO_OUTFITS: hood, ploughman, harvester, shepherd — localStorage crownbound_hero_outfit or ?outfit=): heroOutfitId, heroOutfitFile, setHeroOutfit
src/player/realHero.js  the realistic hero's body put on the player's OWN rig: hideClassic(m) (the figure built in code hidden — before armor.js notes its meshes), wearRealBody(m) (public/hero/ loaded once — hero.json/.bin, or hero-<outfit>.json/.bin for the outfit chosen; seven SkinnedMeshes (six under a coif: no hair) — clothes (wool and linen), leather (boots, belt, pouch; an older outfit file has none), body, eyes, brows, lashes, hair — whose bones are the rig's joints, bound to a rest rig built afresh); the wool's weave and the leather's grain drawn on canvases at load
src/player/realHeroRig.js  GENERATED (scripts/realhero/build.mjs): REAL_RIG, a real man's joint measures, laid over RIG by playerMesh.js when REAL_HERO
src/player/playerAnim.js  the body in motion: solved legs, the stride, pose layers (leap/roll/swing/field work/the plough/sleep/the saddle — RIDE), springs — the only thing that turns the rig; since v5 an art's pose layer too (artPoses.js: the cast in hand, blended in and out)
src/player/player.js  movement physics (momentum, braking, air, walls, hills) + sprint/jump/crouch/dodge/attack/work state machine, the plough in hand (`haul`), on horseback (mode 'ride': mount / dismount, the horse steered, its gaits, its body bumped through the world, a walker's toll), HP, stamina spend; since v5 mode 'art' (startArt / carry / launch / teleport / faceYaw — driven by combat/arts.js; and EVERY move of his walked in hops no longer than his own girth, each pushed out of what is solid before the next, so that a wall stops him however fast an art carries him — a hop that would leave him jammed between two solid things is not taken, and the carry ends there), `armor` and `guard` (the shares of a blow his outfit and a ward turn aside), `ghost`, `implement` (a wand, staff, book or crossbow in hand: the weapon rides on his back), `onAttack` (F offered to his path first); `overheads` (since The Four Masters, finished: what hangs low over him — he stoops to it, crouch01, and `hatOff` when stooping is not enough; headTop / bareTop set by the glue)
src/player/camera.js  pointer-lock third-person orbit camera; the arrow keys, − and = turn, tilt and zoom it too (no mouse needed); setGaze / glideTo (yaw, pitch, seconds, dist? — The Four Masters: the zoom carried on the glide's own curve), the opening's two camera moves; setGuard, the eye stopped at a neighbour's wall (crowded(): so near his head that he is left undrawn); setOnLockLost, the player's own Esc (the lock lost that the game's unlock() did not let go); lock()
src/player/pathfind.js  the walk home: grid A* around the colliders (circles, upright rects, turned rects), pockets that lead nowhere shut first, path pulled taut
src/player/armor.js   what he wears once he has a mentor — his TITLE's outfit (v5; The Four Masters; buildArmor(rig)): the four paths' outfits at Squire, Knight and Lord, the crown, and the things held (wand, staff, spell book, crossbow) — every piece ONE baked Group on a joint of his own rig, built once and hidden; set({ path, tier, crowned }) only shows and hides (and hides the body's own mesh where an outfit stands in for it), setHand(item), tip(out) (the end of what is held: where a spell leaves it), worn(); headExtra() (how much taller his hat and crown make him) and doff(on) (his hat taken off under a low door — The Four Masters, finished)
src/player/artPoses.js  how his body does each art (v5): ART_POSES, a track of keyed poses for every `anim` an art names (thrust, spin, rise, fall, wave, flash, flurry, flick, cast, palm, shove, fan, roar, raise, aim, scatter, lob, set — and craft, kneel), in the animator's own channels
src/combat/dummy.js   training dummy wobble — practice only; a hit pays no XP
src/combat/rats.js    granary rats: wander/chase/bite AI, bounty, daily respawn; strike() (a blow with an art's knock, stun, root or fear) and `targets` — each rat as a thing an art can strike
src/combat/arts.js    the arts of the Four Paths carried out (v5; The Four Masters; createArts): use(key) for the number keys (the art set on that key; each art strikes with ITS OWN virtue, pathPower(art.path)), attack() for F (the Spark with a spellcaster in hand, the Falling Cut in the air), swing() — the plain swing landing on every target in its arc —, the aim (where the camera looks, bent onto a foe near that line), an art's refusals (peace — a room's own words too, peaceAt —, cooling, empty, focus, great, unarmed, stamina), a cut cast with a spellcaster in hand BORROWING the weapon (hooks.show), its cost and cooldown through a spellcaster, and the pieces of a cast at their moments: strike, dash, bolt, burst, cone, zone, trap, turret, ward, blink, chain, rain, plunge. A bolt stops at a wall's face, however thin the wall and however near (bump.js rectOnLine, asked for the whole of every step and for the reach from the man to his own hand) — so a springald is stood on his own side of any wall nearer than its long pace, off a wall beside it by the sweep of its arms, and turns only to a mark with no wall between; a blink is felt for in short steps, the last cut to end at the row's whole reach. A TARGET is { x, z, r, top, alive, hostile, hit(damage, fromX, fromZ, fx), y? } (`y` its floor: a target on another storey is not struck); the ground is asked from a height (groundAt(x, z, fromY)) and the walls on that floor
src/combat/artFx.js   what the arts look like (v5; createArtFx): two puff pools (one that glows, one that veils), pooled glow billboards, unlit rings, a blade of light or a lightning line made and freed a stroke, and the LIT baked things an artificer shoots and leaves on the ground (quarrels, a fire pot, caltrops, a snare, a springald: each baked once and handed out as copies that share its geometry — `copyOf` —, a scatter of caltrops giving its own back when cleared) — no lights, no post-processing
src/combat/foes.js    the foes of the Ascension, and the militia (v5; createFoes): one machine for all — at ease about their ground → someone noticed → the chase → a WARNING held → the blow → a breath; the boar's straight charge; sides 'foe' and 'ally'; knock, stun, slow, burn, fear, root as each kind takes them (WEIGHT); a blow of his remembered a few seconds by the foe and its band (`roused`, CONFIG.arc.grudge: not lost for distance, not turned home at the leash, until it fades or they are frightened — and never past CONFIG.arc.reach, where it gives him up and goes home whole; a militiaman's blow is the militiaman's — `fx.by`); one of a band that sees him brings the rest (`rally`); a foe on its way home steps round him, and one that lost him out past its leash goes home and is whole there; a house or a wall in its way it goes round by a corner (`wayTo`), and one held fast, getting nowhere, tries the other way and then gives him up (`stall`); a rider let be, and a man who mounts amid a fight left (they go home and are whole); an ally, and a foe drawn out past its leash, held out of EVERY collider in the world; spawn / remove / hit / clear / truce / truced / send / flee / showBars; ready / forget / waiting (bodies made ahead of a muster, one a step); their HP bars (#foe-bars), placed each frame; each foe a target for the arts
src/combat/foeMesh.js buildFoe(kind, { seed, look }) (v5): the wolf, the pack's leader ('alpha'), the great boar, a bandit, their chief, a militiaman — jointed low-poly bodies with their own gaits, each { group, radius, height, update(dt, { speed, alert, windup, … }) }; disposeFoe(body) (a body removed gives back its merged skin and its skeleton); FOE_KINDS
src/combat/bump.js    solidAt / pushOut / angleBetween / rectOnLine / firstRect / rectCorner (v5): the world's colliders (circles, upright rects, turned rects) asked by things that are not the player — a foe's body, a foe's way round a house (firstRect: the first rect on its line; rectCorner: a corner of it, grown by a girth), a bolt in flight (rectOnLine: a line against the rects, worked out and not sampled — how far along it the first wall stands), a spot to stand a militiaman; since The Four Masters an optional last argument `floorY` on solidAt, rectOnLine, firstRect and pushOut (given, a collider with heights, y0/y1, that would not stop a man on that floor is passed by — floors.js reaches; not given, every answer as before)
src/folk/figure.js    a woman of the village: the gowned, jointed figure (FIGURE, her measurements; WOMAN_LOOK: a kerchief or a wife's veil and wimple, sewing or shelling peas, a tally at her girdle; for the householders a hood, rolled sleeves, no apron, no plait; for the two young women a maiden's bare head, a fillet or a chaplet, a slim gown, peeling rushes; `child`: a girl, head scaled by CHILD_HEAD) + createWomanAnimator, the only thing that turns her joints — she stands, sits, walks, sews or shells, looks, nods, speaks, carries a light, and takes a chore layer (chores.js); for the masters (The Four Masters) a lady's white barbette and light 'palm' (a flame upright in her open hand: Lady Basilia)
src/folk/housewife.js a woman of the folk at home, in the world (createHousewife): bench / within / doorway and the walk between, her day by the clock (outByClock), her door (shared: village.js shareDoor), her light after dark, her E-spot and collider — Mabel and Agnes are each one; a `seat` mark { stands: true } has her STAND at her work there (`F.chore`, chores.js — the weaver's daughter spins)
src/folk/maiden.js    the two young women (Bonds & Bloodline): Isabel, the weaver's daughter (WEAVER_LOOK: a maiden's bare head and fillet, a plait down her back, a slim woad gown — she stands spinning) and Beatrice, the chandler's daughter (CHANDLER_LOOK: two plaits, a chaplet, rose madder — she sits peeling rushes); their hours and createWeaverMaid / createChandlerMaid, housewife.js told who they are
src/folk/maidenTalk.js  their words, and the courtship told nowhere else: the introduction (he tells his name, never asked), a friend's visit (her work, her own story, a kind word worded afresh each day, the walk, the question), the walks (darkened under the box: ui/wedding.js veil), the proposal, the wedding day; ALL_LINES for the suite
src/folk/wife.js      his wife at home (createWife): her bench outside the hovel's window by day, her stool by the hearth of an evening, asleep on her side of the cot at night — moved only while he is away from home, or as he lies down; her things (bench, stool, cradle); createChild — the babe in the cradle, the toddler at her side, the child at his heels near home
src/folk/wifeTalk.js  her words: her news (a child on the way), the child's name asked, how today's deeds she set went, and of an evening what tomorrow holds (set on tomorrow's board, `wife: true`); childWord(), the child's
src/ui/wedding.js     the walk's darkness under the speech box (veil) and the wedding told over black, bells and lines of ink (playWedding); bondSheet() for the suite
src/folk/flaxwife.js  the first of the folk (the owner's "elite NPCs"): the woman of the flax garth — her hours (flaxwifeOut) and createFlaxwife, housewife.js told who she is
src/folk/flaxwifeTalk.js  her words: the introduction (it asks his name), a friend's visit, the narrator's toasts about her
src/folk/clerkwife.js the clerk's wife, Agnes, of the wayside house: her look (CLERKWIFE_LOOK), her hours (clerkwifeOut) and createClerkwife
src/folk/clerkwifeTalk.js  her words: the introduction (asks his name if no one has), her tally — coin in / out / put by, cut straight into the Treasury's day book (logMoney) — and the narrator's toasts
src/folk/man.js       a man of the village: the tunicked, jointed figure on two solved legs (MAN, his measurements; MAN_LOOK: coif / bare head / hood / hat / cap, the beard's cut, an apron, rolled sleeves — the householders' looks; `child`: a boy) + createManAnimator — he walks, climbs a ladder rung by rung, lays and beats straw on a roof, stoops, carries a yealm, sits at his spars, looks, nods, speaks, and takes a chore layer (chores.js) — the ladder, the thatching and the spars were the thatcher's, and nobody uses them since The Farmer's Hand
src/folk/farmer.js    the third of the folk: Roger the farmer (the thatcher until The Farmer's Hand) — FARMER, a householder's spec (his look, his hours, his stations: the wheat field's fence, his dung heap, his leek bed; his bench of an evening; `answers`: he comes to a knock), farmerWants(date) (pure), createFarmer — householder.js told who he is
src/folk/millerTalk.js  the miller's introduction, said in the speech box the first time he is come near (main.js meetMiller stages it): who he is, the rat bounty, whose wheat he grinds (the farmer's) and what a hand is paid there, numbers from config.js
src/folk/farmerTalk.js  his words: the introduction (never asks a name), the work offered and its terms told before the yes (takeOn), a lesson (teach: the rule his BEFORE its last line), a visit's menu (work today · teach me again · how do I stand · about my pay · advice · take me back), theCall(t, call) — the signs he finds at the ridge, his choice, Roger's word on it (answerFarmCall at once) —, and the narrator's lines (notHired, turnedOff, lessonFirst, fieldWaits, paid)
src/folk/households.js  the householders — the folk of the other 21 houses: HOUSEHOLDS, one entry a house (name, trade, look, hours, the stations of their work, their ease by the door), and their day by the clock, householderDay / householderStation (pure; loads in plain node)
src/folk/householder.js  one householder's body in the world (createHouseholder): a woman's or a man's figure skinned to one mesh, the walk between door, stations and ease by ways found round the yard, the door, the E-spot and collider, pin(); one whose spec says `answers` comes to a knock at his shut door and talks in the doorway (answer / withdraw, stance 'door' — Roger the farmer), `spec.reach` his own E-reach
src/folk/chores.js    the work a figure's hands do: a layer over either animator — rounds of keyed hand places with lean, crouch and twist, and the tool in hand (hoe, spade, rake, fork, besom, churn dash, axe, mallet, pail, distaff…); `hit`, for a blow's sound; for the masters (The Four Masters) `read`, `staffLean` (the `lanternStaff`), `peg` and `knock` (three raps of the fist on a face before him)
src/folk/skin.js      skinFigure(): a jointed figure folded into ONE SkinnedMesh with rigid weights, its bones the rig's own Groups — one draw call a villager (and one for all the village's door leaves: village.js)
src/folk/yardpath.js  makeYard(): one yard's static colliders drawn once onto a fine grid; a way across it found by A*, pulled taut, and kept
src/folk/householdWords.js  what the householders say, one entry a villager (WORDS: first words, his reply, who they are, greetings, a line a station, news…), and ANSWERS — the one question each answers from how his day stands; words only, loads in plain node
src/folk/householdTalk.js  their scripts for the speech box: householdWords(spec) → introduce / visit / the narrator's toasts; facts() gathers what the answers read
src/folk/chat.js      free talk on a friend's visit ("Talk about something else…"): the script that asks his words, waits on voices.js, says the reply and remembers it — and each one's written words for when it can't
src/proving/proving.js   the Proving Ground (?test=1): which world this is, its save slot, the moved clock — must stay main.js's FIRST import
src/proving/commands.js  the test world's commands, one table entry each (add a command = add an entry); the Ascension's and the masters' are spread in from ascentCommands.js; `tp` goes to each master (on his floor), his bench, and the stone and the workshop (ascent.places(): the last two named in its list only once he has been shown the stone); `tutor` / `tutor forget`, `homework [set|done <lesson> | clear]`, `board clear [1|2]` (the Quiet Rooms: none pays)
src/proving/console.js   the test world's command line (/), the owner's own commands (make / forget); "forget <a master>" is passed on as that master's own "<master> forget"
src/proving/ascentCommands.js  the test world's commands for the Four Masters and the Ascension, one table entry each (mentor, title, art, keys, cool, focus, stone, <master> forget, task, militia, foes, crown), spread into commands.js; `tp <master> | <master> bench | yard | stone | workshop | wolves | boar | bandits` come from ascent.places()
src/ai/line.js        the game's line to its server: aiReady() (a server, not resting, not switched off), aiClient() (the SDK pointed at CONFIG.ai.server/api/ai), noteTrouble() (a 429 / 502 / 503 rests the AI a while); clears an old Tome key from the browser
src/ai/sage.js        the Sage: Anthropic API (Haiku 5.5) names a deed's virtue — a daily's as it is set on the calendar, a bounty's or campaign's at completion; priced before every call and never asked past CONFIG.sage.maxCents (0.005¢); the last cost kept outside the save
src/ai/chronicler.js  the Chronicler: weekly prose entries from history + sleep log, through the game's server; run once after boot
src/ai/voices.js      the folk's own words (v2): Mabel, Agnes and Roger answer what he types, in character, through the game's server — charge() (who they are, the village, his day, what they remember), speak(), intoLines() (a reply cut to the box's lines); priced before every call, capped a day on the device
src/ui/ui.css         parchment styling
src/ui/hud.js         HP/stamina bars, coins, his name over his rank, streak flame, interact prompt, the waymark (a newcomer shown the way)
src/ui/talk.js        the speech box, for talk with the folk: runTalk(script) — a line said, his replies, a thing he writes — over a box that is NOT a panel; callOut(), its quiet form (a line called to him, the keys still his); since The Voices every line spoken aloud (speech.js), the box its subtitles
src/ui/speech.js      the folk's voices (The Voices): every speaker in a voice of their own from the browser's speechSynthesis — castVoice (who is a man or a woman, young or old), speakLine / stopSpeaking / lineSaid, the voices chosen by name, sort and accent, pitched and paced by age and a hash
src/ui/toasts.js      flavor message queue
src/ui/damage.js      damage numbers: a blow's damage thrown up over the dummy, projected each frame like the prompt tag — since v5 over whatever a blow struck (a rat, a pell, a wolf), fractions shown to a tenth
src/ui/panels.js      the journal (#journal-panel, the Esc panel's third tab, drawn full screen in the settings' place under the same row of tabs — #journal-top, showEscTab: three pages — Deeds, the old Quest Board: its daily deeds on a calendar, days, hours, coloured boxes —, Sleep (journal.js) and The Vow (vow.js); openPanel('journal', { page }), and 'board' / 'ledger' / 'vow' opening it on their page; openJournalPage / showJournalPage), Character Sheet, Shop, Weapon Rack, Chest panel UIs; opens/closes every panel; Esc (shuts what is open, else opens the settings); crownText() (exported): the crown's word — his mentor waits at his place to set it on his head, or, with no mentor, choose one
src/ui/journal.js     the journal's Sleep page (The Journal): last night's question (in bed by? up by? — for a no, roughly when — or "I don't remember"), the sleep plan written, changed or taken away, the last seven nights; renderSleep / resetSleep
src/ui/vow.js         the journal's Vow page (the Esc panel's Journal tab, or E at the candle on the hovel's shelf): swearing it, the last seven days, a slip looked at, the candle while it burns (breathing, what came before, where, what instead), if-then plans, the pattern, sleep and coin side by side, the vow itself
src/ui/treasury.js    the Treasury panel: the coffer that fills, the track to the goal, the opening questions, the day book (money in / out / into savings), the seals and the climb chart (all SVG built here)
src/ui/settings.js    the Settings panel (Esc): Return to the game, the Reins (camera feel), the Keys and How to Play (folds), the Sage (what he costs — no key since The Sage's House), the Scribe (save copy), the Proving Ground's door; since v5 the panel has tabs — Settings and Character (ui/character.js), and since The Journal in the Settings (2026-12-12) Journal, which is the journal panel shown in their place (ESC_TABS / escTabsHtml; showSettingsTab('journal') hands over to it): showSettingsTab / settingsTab, always opened on Settings
src/ui/rules.js       How to Play (rulesHtml) and the keys (keysHtml), shown in the settings: the in-game rule sheet that was the Village Charter, numbers rendered live from config.js; pathsSection() — The Four Masters (a row a master, `data-rules-master`: his kind, its virtue, where he trains) and The Ascension; the university section has Homework and The Quiet Rooms
src/ui/rest.js        the rest card shown abed once stamina is spent: his line, "come back tomorrow", buttons for the journal, the Tome and the Exchequer (it marks no bedtime)
src/ui/lock.js        a deed's time: the sheet over the game while an undone deed's time runs (the deed, its line, the time left, Mark it done, the road to Highstrand); main.js decides when
src/ui/notify.js      the device's notifications: notifyState / askNotify (from a click) / notify — only while the game is open in a tab
src/ai/motivator.js   the lock sheet's line: one or two sentences written for the deed by Haiku 5.5 through the game's server (motivate), kept on the deed; writtenLine, the fallback by virtue
src/ui/intro.js       the opening a blank save begins with: the title, the dream of the crown, the waking, who you are (his height and age), the oath; caption() — a line of ink over the scene
src/ui/looks.js       his height and age chosen: the two sliders (the opening's "Who Are You?" and the Tome's "Your Look"), looksWords — what they make of him in a line
src/ui/map.js         the Map of the Kingdom (M): the realm drawn once as SVG + the village plan drawn live from LAYOUT (five views since Martia, 2026-12-15: The Green, The Village, The Bounds, The East Road and Martia — the city's plan, src/ui/mapCity.js, opened first when he is inside its walls; every neighbour's house reads its own line); the four masters' places drawn on The Bounds (out to 150) with their ways and a note each — 'yard', 'stone-house', 'hall', 'glade' (Master Gervase's never names the workshop); it opens on The Bounds wherever regionAt says 'wood'
src/ui/mapCity.js     the Map's fifth view (Martia, 2026-12-15; lazy: map.js loadCityPlan): drawCity — the city's plan drawn from plan.js and martiaLand.js, "you are here" — and cityNotes, a note for every named place read from the districts' data
src/ui/rulesCity.js   How to Play's section on Martia (2026-12-15; lazy: rules.js loadCityRules): cityFacts (every number and name it quotes, read from the config, gear.js, plan.js and the districts' data; its sentence of what the ring refuses is held to arts.js by scripts/bench/rules-city.node.mjs; scripts/build-guide.py runs it in node for the guide) and cityRulesHtml
src/ui/smith.js       the smith's panel (Martia; lazy, the glue hosts it): initSmith → open / close over index.html's #smith-panel / #smith-body — tabs Buy, Won (never sold), Your gear, Sharpen, Mend; every price, damage and gate in it gear.js's, every act one of state.js's
src/ui/placeIcons.js  a small ink mark for each planned place (book, racket, weights, roof, quill, bowl, purse, candle, tree; else a waymark), chosen by its words
src/ui/wares.js       the wares pictured and explained: an ink-and-wash SVG per shop item + the stick, and each one's "read more" (shop + chest)
src/ui/audio.js       WebAudio synth blips (hit, ding, squeak, page, footfall, landing, hoe/seed/sickle, the dream's bells, a knock, a door pulled to, an axe's chop and a mallet's tap); v5: sfx.art(name) — a cast, a whoosh, a twang, a thud… —, a growl, yelp, howl, grunt, squeal, clash, the horn, an art learned, the fanfare; The Four Masters: sfx.knock(vol) and sfx.grind(vol, seconds) (the stone: a low rumble under short gritty bursts, never even)
src/scene/floors.js   ground of more than one storey: createFloors(land) — slabs and ramps (stairs) over the land, groundAt(x, z, fromY) the highest surface no higher than his feet and a step; stepAt(x, z, fromY) the drawn tread's lift over a stepped ramp (a ramp's `steps`: his feet laid on the treads — The University's Five Bugs); reaches(c, feetY), whether a collider with a height of its own (y0/y1) stops him; boxSight(boxes), the camera's guard for box walls (Highstrand); in the village's world made through insides.js
src/scene/insides.js  the masters' insides in the village's one world (The Four Masters; createInsides(land), made once by main.js and handed to whoever builds a place): slab / ramp (floors.js), groundAt(x, z, fromY) (off every slab and ramp the land, bit for bit), addRoom / roomAt(x, y, z) (by the height of his FEET; a room's `peace` and `light`), boxes / addBoxes (the camera's guard, a live list), sight, peaceAt
src/scene/swing.js    createSwing: one machine for what swings in a place — a door, a gate of two leaves, a stone that sinks: its shut box kept in the world's list for good, PARKED off the map while open (back only once the part is home); a close refused on a man where the part sweeps, a closing part giving way to one who steps in; its eye box in the guard only while shut; `riderBar`; its sounds at the frame
src/scene/interior.js  what is seen from within: insideMaterial(fill) (the sky's fill scaled under a roof), caveMaterial(color) (a constant fill: the workshop), dress(group, material) (only what is seen from WITHIN), and createRoomLight(scene) — the ONE point light the masters' rooms share, made at load at intensity 0 and eased up at the `light` of the room he stands in
src/scene/horse.js    the horse (buildHorse: coat, mane, saddled, seed, onStep): a jointed low-poly palfrey, one skin, with idle life — breathing, head, ears, tail, a weight shift — and gaits (update(dt, { speed, turn }): walk, trot, canter, gallop, backing, the hooves planted — GAITS; `saddle`, where a rider's seat is carried; `stance`); HORSE, its measurements (the Foregate's yard, his own horse in the world, his horse at Highstrand's rail); since Martia (2026-12-07) her armor from the smith, for show — buildHorse({ …, barding }), setBarding, bardingModel; its bench scripts/bench/gait.* and gait-node.mjs
src/scene/foregate.js the Foregate (hollin.js, Hollin Cross, until Martia, 2026-12-07): the horse dealer's yard and the old houses before Martia's South Gate, built into the village's own scene out along the east road (buildForegate({ scene }): root, spawn, colliders, spots — the dealer, the signpost north while the city is not yet built —, dealer, horses, sight, marks — gateRoad among them —, setSold, trees, update); a house moved since keeps where it stood (`was`: its seed and the meadow's clearing), and what grows where it stands now is weeded after the draw
src/scene/martia/     the city of Martia (2026-12-07 … 12-17; see "Martia, the City of Knights and Artificers" under Noted decisions). In the FIRST load only gate.js (buildGate → `world.martia`: the wall's colliders from the world's build, both gates shut until the city stands, load() as he comes within `LOAD_WITHIN` of the walls; `CITY_BUILT`; `world.martia.plan` null until the chunk comes). LAZY, the one Martia chunk: plan.js (`PLAN`: the city's map as pure data — CITY, WALL, GATES, BLOCKS, LOTS, TERRACES, STREETS, SQUARES, LANES, STALLS, LAMPS, SIGNS, DISTRICTS, SITES; loads in plain node; in the first load until 2026-12-17), city.js (buildMartia → THE HANDLE: the fabric, the six sites of `SITE_TABLE`, the crowd, the lamplight, built in slices, the four big sites a piece at a time), citykit.js (createKit, a site's only writers; makeHandle; makeRoots; `SHOW_WITHIN`, `FURNISH_WITHIN`, `UPDATE_WITHIN`, `SPOT_KINDS`), faces.js (the light grey stone's geometry writers and `PALETTE`; pure of the scene), roomkit.js (raiseRoom: a room at y 0 out of the kit's writers; foldShells; nameBoard; `SEAT_H`, `ROOM_OFFSET`), lamplight.js (the city lit by its own lamps after dark as PAINTED light — a light map read by the city's materials, `lampLit`, and main's window glows; no light added), townfolk.js (every named person of the city: person / walker / rider / bout, each one skinned mesh), crowd.js (createCrowd: the walkers on the plan's LANES, one skinned mesh), fixture.js (a small hand-made corner with the handle's full shape, for benches and `?martia=fixture`), and sites/ (one a district: strip.js, smithy.js, restaurants.js, bar.js, square.js, racecourse.js — build<Name>(kit, plan) → { furnish, update?, setNight? }: what stands still; the smithy, restaurants, bar and racecourse also as generators, build<Name>Steps)
src/martia/           what happens in Martia (LAZY, but door.js): martia.js (THE GLUE: initMartia, the ctx of 28 members, `DISTRICT_TABLE`, E's dispatch, the hail, PEACE / PACE / HIDE, the figure cap, the city's clock and its day), door.js (martiaDoor: the glue's little static front, in the first load, made once in main.js beside initAscent), entry.js (the ONE door into the lazy chunk, imported only dynamically, from gate.js and door.js), the six districts — stalls.js (the Strip), smith.js, dining.js, club.js (the Dented Helm), contest.js (the Artificers' Square), race.js — each create<Name>(ctx) with its test-world `COMMANDS`, contestClock.js (the contests' timetable, pure), and data/ (pure: every tuning number and every word a player reads — stalls.js, smith.js, dining.js, club.js, contest.js, race.js, and hours.js, the lines that know the hour)
src/scene/campus/     Highstrand University, built into the summit of the Grimfells and mixed with its jungle, a scene of its own: campus.js (buildCampus — puts it all together: the gatehouse and the arrival terrace, the grand stair and its landing, the Great Lawn and its fountain, the halls still being built on their pads, the eight look-outs, the gardens, the counselor and the professors, the signs, `halls` (each open hall's door), `trail`, `waterAt` / `splash` / `ripple` / `inFalls` / `places`; CAMPUS), terrain.js (campusLand — PADS, the level pads every hall and walk stands on, the jungle floor between them (WILD), every stair and cliff, the Waterfall Trail's line (TRAIL, TRAIL_HW) cut into the hillside, the fork (FORK) and the top of the falls (FALLS_TOP), the pond's bed, the library's box (LIBRARY_BOX: the land there is ≤ 0.05, the library lays its own floors); the ground drawn), jungle.js (buildJungle — the trees and the undergrowth between the pads and along the trail, two swaying meshes, nothing solid; plantOn, one plant in a garden), trail.js (buildTrail — the trail's walls of hidden posts, its log steps, stones and roots; its line, its branch up to the falls' top, its length), signs.js (the signs at the stairs, the landing, the fork and each hall's door: which hall is this way and which classes are taught in which room, read from the catalogue; HALLS, roomsOf, hallLines, signpost; createSign — every sign's painted board, one mesh, two-sided where it stands free — and signBody, its oak board baked with the scenery), enghall.js (the Scriptorium — the Hall of English on its platform west of the lawn: two storeys about a cloister garden and its banyan, a rose window, a bell tower, four classrooms the CS hall's shape, its own signs; its floors, colliders with heights, the camera's rooms, classrooms, places), walls.js (what stands at every terrace's edge, read off the land: retaining walls, the crag's faces, parapets — their colliders stop a man below and, with the rail, a man above; where the rail is left off he may walk over), water.js (the falls out of the crag's cleft, the pond, the grotto's pool, the stream west and the long fall off the mountain's edge; spray and ripples), crag.js (what is cut into the crag: the falls' lip and the flat rocks either side of it where he may stand and jump, the stair up from the trail's fork, the grotto behind the falls with its ledge, pool and steps, the water gate, the dry door and its tunnel), view.js (the Kingdom laid out below, as the Map has it: Lake Laney and Kingsholt, the sea, the road to Martia (to Hollin Cross until Martia, 2026-12-07), the river, the Brackenwood), library.js (the Library under the Falls: the reading hall in the rock, the gallery and its stair, the shelves (a bay a hall: the CS classes and the English), carrels, computers, printers (feed / waiting / take), the librarian, the light-well, the falls' light at the water gate), cshall.js (the Hall of Computer Science — two storeys, four classrooms, the grand stair and the gallery, the dome, the bridge to the Belvedere — the old Library Keep, a lookout tower with its reading room and a roof to look out from; HALL, its measurements; its floors, colliders with heights, the camera's rooms), stone.js (the sandstone kit: wall() with arched openings stacked by column, battlements, roundTower, stairs, balustrade, desk + chair + slate, bookcase, banner, lantern, flowerPot), vines.js (buildVines/drape: ivy hanging in strands, one swaying mesh), scholars.js (the counselor, the eight professors and the librarian: the village's figures in academic dress, LOOKS) Since The Ten Peaks (2026-12-04) this campus is "the Commons", one peak of ten: commons.js (buildCommons — what the Gen Ed & Liberal Arts campus adds to the old summit: the halls raised on the old building sites with the peaks' hall kit (the Agora, the Herald House, the Alembic and its glasshouse, the Atheneum on the knob), the Graduate College in the Belvedere's round room, the sky dock south-east and the two bridge heads, a shelf a hall in the library and its card catalogue; `dispose`), theater.js (the Great Theater: buildTheater — a portico, a foyer and grand stair, a raked house and a balcony of seats he can sit in, the stage with its curtain, wings, fly tower and lighting gallery, the Art Studio and the Music Room upstairs; THEATER, its measurements; the shows by the clock — compileShow, performerAt, curtainAt, captionAt, sittingsOn, sittingAt, nextSitting, pure and exported; `shows`: now / next / start / stop / caption / playbill / mode); cshall.js is now the Hall of Mathematics & Physics (its rooms keep their names; Computer Science moved to Coppercrown); library.js also builds the Quiet Rooms (the library's east wing: the passage, two study rooms with their whiteboards, the tutors' room and its three tutors; three swinging doors; `studyRooms`, `tutors`, `tutorsRoom`, `passage`, `doors`, `places` — quiet, study-1, study-2, tutors; holdsAt, a camera room's `holds`), whiteboard3d.js a board's face
src/scene/campus/whiteboard3d.js  a study room's whiteboard face for the Quiet Rooms: createWhiteboardFace({ width, height, frame }) → { group, face, canvas (2048 × 1024, the texture's source), texture, width, height, refresh() (needsUpdate only), blank() (PAINTS it clean: boardmodel paintGround), dispose() }, whiteboardFrame, BOARD_PX
src/scene/peaks/      the nine other peaks of Highstrand, each a scene of its own, all built with ONE kit: index.js (PEAKS[id]() — a lazy import a peak, by Vite's glob), kit.js (createPeak — a peak's own file declares its summit and what stands on it, and the kit makes it a PLACE main.js can enter: scene, groundAt, bound, colliders with heights, rooms, sight, spots, classrooms (box, seats, stations), teachers, counselor, people, halls' doors, the dock, the bridges' gates, arrivals, places, update, dispose, stats; its head comment is the contract), land.js (the mountain top cut into level PADS joined by STAIRS; every pad's edge walled, so nothing can be fallen off), hallkit.js (the generic teaching hall: classrooms off an arcade, a gallery and an outside stair when the catalogue gives it an upstairs, each room's desks, board, stations, exhibits and people read from the catalogue's ROOMS), people.js (every professor, counselor, assistant, student and passer-by: the village's two figures in each campus's dress, one skin each), props.js (the shared apparatus and furniture, a factory each: benches, microscopes, lathes, looms, hospital beds, a wind tunnel…), skyways.js (the blimp moored at its dock, the bridge heads and their long spans, the sky gates), palettes.js (a palette a peak: its stone, roofs, trim, banners), and a file a peak, with `<id>-parts.js` for its furnishing where it is large — tech.js (Coppercrown), languages.js (Manytongues), law.js (Gavelrock), business.js (Goldmark), construction.js (Keystone), engineering.js (Ironhold), health.js (Heartsease), sports.js (Laurelcrest), farming.js (Greenmantle); each begins with its DESIGN in a head comment — read it before changing the peak
src/school/           the university's teaching: catalogue.js (UNIVERSITY, LEVELS, HALLS — the open halls —, ROOMS — the eight classrooms, four a hall, and their professors —, CLASSES — the twenty-six classes, CS, SE and ENG —, MAJORS — each open one with its `degree` —, GEN_ED — ENG 101 and 102, general education —, PICKING, hallFor, degreeOf / programOf / isGenEd / codeRange / genEdCodes; words only, plain node), lessons/ (one file a class, 131 lessons; index.js is the FORMAT SPEC of a lesson, its steps, boards and exercises — code, web and write), classroom.js (holdClass: the professor's greeting, the class and lesson chosen, the lesson taught step by step, the lesson bar and the board card, Q / hold V / N / B, the end: recap, homework onto the Quest Board, the lesson logged as a deed), board.js (the slate board: a canvas texture written up as chalk is), counselorTalk.js (the counselor at the gate: the three ways in, the way to the major's hall, and general education for every major), notebook.js (writeNote, openNotebook — notes, words, questions, homework, the Markdown download —, openCatalogue: a tab a hall, and Degrees), askbox.js (a question for the professor, typed or spoken), voice.js (push to talk: the Web Speech API; the professor's voice read aloud), runner.js (the slate's sandbox: runJs in a Web Worker with a timeout, runWeb in a sandboxed frame — lessons-check's judgment, kept in step), computer.js + computer.css (the slate: the full-screen editor, tests, hints, the solution, ask; a writing exercise it hands to the writing desk), writer.js + writer.css (the writing desk: the English slate — a sheet of paper full screen, the counts and checks ticking as he writes, a hint at a time, the model answer once he has had a go, the professor's reading of his draft), writecheck.js (judgeWriting: a piece of writing read against its tests — words, sentences, paragraphs, patterns; plain node, the very judge lessons-check uses), rich.js (escape, then `code` and fenced blocks), school.css; and the library's: books.js (a book a class, compiled from its lessons; FURTHER, the real books and courses to read beyond the game), library.js (openShelf — the book or the further-reading shelf —, openStudy, openPapers), study.js (the review cards from the lessons heard, Leitner boxes), workbench.js (openWorkbench: the slate in a free mode — drafts, Run, Print), papers.js (what is printed: a self-contained paper, made to be handed to another player one day), librarianTalk.js (Aldous Penn, the librarian) Since The Ten Peaks (2026-12-04): catalogue.js gathers the data files of catalogue/ (university.js — UNIVERSITY, CAMPUSES and RING (the ten peaks and their order), GEN_ED, DOCTORAL, JOB_HUNT, PICKING —, and a file or two a campus: commons*.js, tech*.js, languages-*.js, law.js, business.js, construction.js, engineering-*.js, health-*.js, sports.js, farming.js — each exports its HALLS, ROOMS (with lab, stations, exhibits, people, lang), CLASSES (each with a four-lesson outline), MAJORS (degree, minor, careers) and PATHS (the road maps to a profession)) and keeps every older export, with planOf, minorOf, doctorateOf, careersOf, pathsOfCampus, majorsOfCampus, hallsOfCampus, stationsOf, langOf, lessonCount; lessonLoader.js (a class's lessons fetched the first time they are needed — lessons/manifest.js, GENERATED by scripts/lessons-sync.mjs, says which classes have a file and how many lessons); lessons/ now holds a file a class in format v2 for every class since (LESSONS ×4 and EXAM ×10; the 26 first classes keep their longer files); steps.js (the new kinds of step: runLab at a station, runSolve on a sheet, and the languages' runPhrase / runSpeak / runTranslate / runListen; roomCard), exam.js (runTest — a class's final test, seated), progress.js (finishedClass, classProgress, drawTest, passMarkFor — pure), session.js (what the game reads of the school every frame: inClass, classHoldsKeys, classRoaming, classLab, classRoom, testing…), roomway.js (the way from a hall's door to a classroom, pure: routeTo(room, place, hallDoor) — a walking map of the floors flooded from the room — and inRoom; the counselor's waymark to a class's ROOM), answercheck.js (the judge of a typed answer: numbers with units and a tolerance, translations with accents and romanizations, a phrase heard — plain node, the judge lessons-check uses), ui.js (the whole school behind one dynamic import); counselorTalk.js is now every peak's counselor (majors by peak, a minor, a doctorate, the road maps to a profession, the hunt for an internship or a job); library.js opens a hall's or a peak's shelf; teacher.js reads writing, answers in a language class and charges by subject; tutors.js, homework.js, homeworkSheet.js, boardmodel.js, whiteboard.js, tutorTalk.js, tutorSheet.js: the Quiet Rooms (below)
src/school/tutors.js  the Quiet Rooms' three tutors (TUTORS: ines, theo, hana — name, short, woman, field, about, halls, campuses, table), tutorById, tutorOfClass(classId) (every class has one); words only, plain node
src/school/homework.js  the in-game homework and the practice test's machinery (PURE, plain node): homeworkSet (a lesson's CONFIG.school.homework.items questions: its checks, problems, translations and words, one from an earlier lesson), lessonItems, labContext, judgeItem, practicePool / drawPractice (the lessons heard), PRACTICE_MIN, examGuard / plainAsk (never the EXAM, punctuation set aside), weakLessons, lessonEndLine
src/school/homeworkSheet.js  (+ homework.css) the homework's sheets in the library's conventions: openHomework({ lessonId, helper }), openPractice({ classId, helper }), openDesk({ where: 'carrel' | 'study' }) — a set, a practice test, a desk's chooser; a tutor's `helper` adds "Ask <name> for a hint" (never the answer: only "Show me how" shows it and counts it missed); nothing pays
src/school/boardmodel.js  the whiteboard's model (PURE, no imports): MODEL { v, items: ink | erase | text, at }, INKS, SIZES, blankBoard, normalize, simplify, pack / unpack, addStroke / addText, compact (what is saved), renderBoard / paintGround / paintInk / paintTexts, lessonNotes, fitsBoard; BOARD_MAX = state.js's
src/school/whiteboard.js  (+ whiteboard.css) the whiteboard full screen: openWhiteboard({ id, name, canvas, model, onSave, heard }) on the ROOM BOARD'S OWN canvas — marker (four colours, three sizes), eraser, typed words, undo/redo, clear, "Write up a lesson", download; saved 450 ms after each change and on leaving; paintBoard(canvas, model); every key and pointer kept from the game
src/school/tutorTalk.js  a tutor in the speech box: talkWithTutor({ tutorId, onVoice }) → { mode: 'lesson' | 'test' | 'homework', classId, lessonId? } | null — met the first time (who they are, what they take), then a lesson / a test / homework / where to work in private; a class of another field sent to its tutor; tutorLines() for the benches
src/school/tutorSheet.js  (+ tutor.css) the tutor's sheet: openTutor({ tutorId, mode, classId, lessonId }) — Go over a lesson (its parts, "Say that another way", Quiz me), Get ready for the test (his record, a practice test of up to 12 laid over it once PRACTICE_MIN can be dealt, "What should I go over?"), Homework (the sets, the real-life homework a step at a time); the question box (typed, or V held); resolves when shut
src/ai/teacher.js     the professors' answers: askTeacher (a question, with the lesson, the board and his code), reviewExplanation (his explain-it-back read), through the game's server; CONFIG.teacher; every failure a line the class can show (NO_ANSWER); subjectRules(teacher, lesson): a subject's part of the charge, for the tutors too
src/ai/tutor.js       the tutors' answers through the game's server (Sonnet 5.5, low effort, CONFIG.tutor): askTutor, explainAgain, hintFor, prepPlan, tutorHelper (for the homework's sheets), quizPool (Quiz me: never the EXAM, by plainAsk) — each → { text, cents } | { text: null, why, written } (the lesson's own words when the AI is away); the charge (tutorCharge) over teacher.js subjectRules; priced before every ask; billedTokens sums usage.iterations
src/ai/tutorLedger.js  what the tutors have cost on this device (localStorage, never the save): spentToday, keepSpend, lastTutorCost, keepCost (`crownbound_tutor_spend`, `crownbound_tutor_cost`) — apart, so the settings say it without the school's chunk
src/folk/dealerTalk.js  Hugh, the horse dealer of Martia's Foregate (of Hollin Cross until Martia, 2026-12-07): met, the horse offered, bought and named (state.js buyHorse); to a man who owns a horse, a line sending him to the smith for her armor
src/ui/journey.js     a journey between places, told on the Map of the Kingdom: the road drawn, a red mark travelling it, the country named as it passes (routeFor, secondsFor; CONFIG.travel)
src/ascent/           the Ascension Arc (v5) and the four masters (The Four Masters), everything of it that is not a rule, a place or a pose: ascent.js (initAscent(game) — the GLUE, and the one file main.js talks to: the keys 1–6 and X, what an art may strike, his outfit (his title's), what he is told as he rises (and the one word at a load, kept until he is home and no deed's sheet is down or due), the talk with each master staged and its script chosen, the knock and the stone's showing, his mentor's workbench (a device not yet his to make is not begun, and he is told why), the waymark, a fall, a journey; a clock of its own, the WORLD's — later / pause / each, answered from update(dt), never a timeout —; busy() (a scene of its own is being played: no deed's lock over it); its handle is `window.__game.ascent` under ?smoke=), mentors.js (createMasters — the four places built, src/scene/masters/, handed the game's own sfx and the arts' fx, and each master stood at his post there at every hour, his collider put in the list BEFORE his place's: watching, turning to the man he talks with; their E spots, benches and targets; inside(x, z, y)), bodies.js (buildMasterBody — the four masters' bodies, one skin each; STATIONS, the furniture each one's work wants), mentorTalk.js (the scripts every master speaks: peasant / offer — the WARNING whole before any yes — / lesson / visit / comesNext / work / pupilOf / ceremonyAsk / ceremonyWords, and the narrator's lines) with voices/ (warin.js, idonea.js, gervase.js, basilia.js: each one's own words), arc.js (createArc — the three pieces of work out along the east road and what stands at each: the wolves' clearing and its watch fires, the boar's ground and the old wolf pit, the bandits' camp and its two toll posts, by the road on either side of it; who stands in each band (BODIES), their bodies made ahead one a step as he comes (AHEAD), mustered and dismissed by how near he is; the wise ways, each finished only by a man alive and still at the spot; the militia; the parley (called only while their chief is at his fire), its truce and its kept truce; the chief's rout; work(), what his mentor says of it), coronation.js (holdCeremony at his mentor's place, on its mark: the guard drawn up, the knee bent, the crown; the eye's moves mirrored to the mark's side), hudArts.js (the six art tiles along the foot of the screen, #hud-arts, and his title under his rank, #hud-path (v5's id) — it only draws: the word under a tile is the glue's to say, `tileNote`), ascent.css
src/ui/character.js   the Character page (v5; The Four Masters; + character.css): the Esc panel's second tab — his figure turning (or dragged round) in a small scene and renderer of its own, alive only while the tab is open, in the outfit of his title and rank; his name, rank, title and whose squire he is (since the day he chose), health, stamina and the weapon in hand, the four virtues, the four masters and where each trains (before he has a mentor) or what his outfit turns aside and what he strikes for ("Your blow", and "Arts strike" a row a kind he knows: every part of the sum, read where arts.js reads it), THE KEYS (six boxes with a × each, and a row of buttons 1–6 for every art he has learned — onto a key that holds another art, the two change places: state.js setKey), every art of the four paths and how it stands, and the Ascension's work in its order. Read-only but for the keys; it draws itself again, whole, on 'training' and 'title' while it is open. Its stage wears COPIES of the game's shared materials and disposes them with its renderer (disposeCharacter). setCharacterView (main's live HP), characterStage (the suite's window on the figure)
src/ui/peaksmap.js    the Peaks of Highstrand: the ten summits round their ring as an ink-and-wash SVG sheet in the Map's style (each peak a little mountain with its emblem, name and plain name; the bridges between neighbours; "you are here"; what is taught there) — the Map's sheet at the university, the blimp's chooser (peaks as buttons; arrows, digits, Enter, Esc), the flight shown while the far peak builds, the docks' map boards
public/hero/           the realistic hero's built files (served as they are): hero.json + hero.bin (the parts: positions, normals, UVs, skin joints and weights, indices; the clothes' colours; the build's `frame`) — the first outfit, the woad hood — and hero-ploughman, hero-harvester, hero-shepherd (.json + .bin, the other outfits), skin.jpg, eye.png, brow.png, lash.png, hair.png, hairn.jpg — MakeHuman's CC0 assets, resized
scripts/realhero/      the realistic hero's build (dev tools, not the game): cleanface.py (the skin texture's head washed of its grime), build.mjs (MakeHuman's base mesh shaped as a young labourer, posed by forward kinematics on MakeHuman's own skeleton into the rig's rest pose — arms hanging, legs plumb, the stick hand a fist —, shrunk to 1.58, its weights moved onto the rig's 14 joints; eyes, brows, lashes and hair fitted from .mhclo proxies; writes public/hero/ and src/player/realHeroRig.js), mh.mjs (readers: .obj, .target, .mhskel/.mhw, .mhclo fitting), clothes.mjs (OUTFITS — four mock-ups, each a spec of garments — and the clothes grown off the body: shells clipped to clean hems — tunic, hose, the boots' shafts, the hood's capelet and the hood's bag lying down the back —, each pushed out, smoothed (the sleeves more), HUNG (`hangShape`: the trunk's cloth falls straight from the chest and shoulder blades, and a capelet is wrapped taut over the hollows from the neck down), then creased (`after`: folds from `foldSet` — tubes of cloth with narrow valleys, laid unevenly by a seed —, the elbow, the cuff, the gathers over the belt, the hose at the knee and over the boot, the boot at the ankle), their free edges given a thickness (`lip`: a rounded rim and a turned hem under it); lofts — the skirt gathered under the belt into deep folds at its hem, turned up inside, the belt with its buckle, strap end and a drawstring purse, the hood's fallen collar, the boots' turned-down cuffs — and the shoes lofted heel to toe round the foot's convex outline; the body's faces under them hidden), shade.mjs (what a garment's colour does across it, baked into its vertices: creases darker, a turned hem along every edge (measured from a part's `hemSeeds` where its edges were given a thickness), the dye's unevenness — and, through build.mjs, the skin's creases and the scalp taken toward the hair's colour; build.mjs then bakes AMBIENT OCCLUSION into the clothes', the leather's and the neck's and wrists' colours by rays — `NO_AO=1` leaves it out), textures.mjs (MakeHuman's textures made web-sized in a headless browser's canvas), shot.mjs (the hero photographed in a build: views, close-ups, walk/swing/sit/sleep, the Settings and Character panels, draw calls; outfit=), gait.mjs (his gait frame by frame: stepped by hand at sixty steps a second down the meadow, drawn from his side at even moments of a stride — run, sprint, walk; outfit=), compose.mjs (pictures side by side), shots/ (before and after; outfit-mocks.png, the four outfits side by side)
scripts/bench/counselor.node.mjs  the counselor's talk in plain node: every way through it, every line within her box, every open major to its own hall and first class, general education told to every major
scripts/bench/homework.node.mjs  every lesson's homework set and every class's practice pool over the whole corpus, in plain node (`node scripts/bench/homework.node.mjs [class…]`, ~6 s): shapes, sizes, never an EXAM ask
scripts/bench/whiteboard.node.mjs  the whiteboard's model in plain node: pack/unpack round trips, compact, normalize of saves this build did not write, BOARD_MAX, a board the device refuses taken back out of memory, the painting's measures
scripts/bench/tutor.node.mjs  the tutors in plain node (fetch and localStorage stubbed): the charge, every request through the server's own refuseBody, the AI away / spent / too dear / refused, the written help, Quiz me never the EXAM, every line of the talk within the box and in American idiom, the ledger; 8b runs main.js's own staging of a tutor (keys and eye held) a millisecond at a time
scripts/bench/libui.tutor.js  (+ libui.tutor.checks.mjs) the library bench's tutor scenes (tutor-lesson, -test, -homework, -ask, -keys, -voice, -homework-start, -handoff), gathered by libui.mjs beside its hw-* and wbd-* scenes
scripts/bench/farming.node.mjs  the farmer's twelve rules read in plain node: every rule's shape (three a job, one right answer a case, a broken rule only where a rule can be broken), every line within the speech box and every reply within its row, the game's spelling, and the dice (the same call all day, the rule taught today the one asked, no two "leave it" days running) (`node scripts/bench/farming.node.mjs` — run it after touching farming.js)
scripts/bench/farmhand.node.mjs  the farmer's hand in plain node: the save's rules (hired once, a lesson a job crop by crop, the call right / harmless / warned / fired, the days served and taken back with his warnings standing, wage and share, NO XP), saves this build did not write (the thatcher's meeting carried to the farmer, the roof dropped, every farm field vetted), the test world's `farm` and `farmer` commands, and every script of Roger's talk and of the call over every state that changes a line (`node scripts/bench/farmhand.node.mjs` — run it after touching state.js's farm, farming.js, farmerTalk.js or those commands)
scripts/smoke-ascent.mjs  the smoke suite's four v5 scenarios — paths, character, ascension, coronation — kept in a file of their own (smoke.mjs calls runAscent): every save is SEEDED before the game's own code runs, and the arts and the fights are stepped by hand, sixty steps a second, inside the page (see Session notes); moved onto the Four Masters: five scenarios now, each seeding the save's `training` in place of v5's `path` and reading the masters' own voices (paths — every master chosen in turn —, character, ascension, coronation at each master's mark, and the new `masters`, walking the four places, their doors, the gate, the stair and the knocking stone); its head comment says what each checks
scripts/ai-proxy-check.mjs  checks the Sage's House (server/aiproxy.js) against a fake Anthropic: the real SDK through it, the server's key sent and the browser's never, CORS, every refusal, the minute / visitor / day limits (`npm run ai-check`)
scripts/lessons-check.mjs  checks every lesson's shape and lengths and RUNS every JavaScript exercise and JUDGES every writing exercise (writecheck.js): its solution must pass all its tests, its starter must not (`node scripts/lessons-check.mjs [class…]`)
scripts/catalogue-check.mjs  checks the course catalogue (its spec in its head comment): every id and reference, rooms and halls and their campuses, degrees, minors, needs, a shared class written once at its home campus, lengths the speech box and the signs can hold, the paths' steps; warnings for what is odd but allowed (`node scripts/catalogue-check.mjs` — run it after touching any catalogue file)
scripts/lessons-sync.mjs  writes src/school/lessons/manifest.js from the lesson files that are there (`--check` only says whether it is in step); run it, then lessons-check, after adding or removing a lesson file
scripts/fixtures/lessons/  a fixture class in format v2 (sample101…) that lessons-check's `--fixtures` and the classroom benches prove themselves on
scripts/bench/roomway-node.mjs  every hall's door to every classroom of the ten peaks, the waymark followed in plain node as a man would walk it (`ROOMWAY OK (120 rooms)`)
scripts/bench/peaks-node.mjs  the peaks built in plain node and PROVED: every catalogue room built, every spot, door, station and gate reached from the dock, no edge escapable, the budgets (`node scripts/bench/peaks-node.mjs [peak…] --quiet`); peaks.* photographs a peak from named views, props.* its props by the sheet, peaks-fixture.js is a peak only the benches build, peaks-cycle.mjs laps more peaks than are kept (leaks); theater-node.mjs walks the Great Theater and plays every show in plain node, theater.* photographs it, theater-live.mjs watches a show from a seat in the REAL game; classroom.node.mjs (the judges and reckonings), classroom.mjs and classroom-flow.mjs (a class, a lab, a test and every way in and out of them, in the real game; vite with classroom.vite.config.mjs), classroom.steps.* (the new steps on a bare page); sheets.* (the catalogue, the Degrees and the books at the scale of ten peaks)
scripts/smoke.mjs     the headless regression suite (see Session notes); the four v5 scenarios are scripts/smoke-ascent.mjs, which it calls; its crown, edge, settings and map scenarios moved onto the four masters: they read the masters and their places in the wood where they read Sir Warin and his yard; `tutors` (the Quiet Rooms)
scripts/bench/light.mjs  the lighting bench: the real game (a build) photographed from named views at named hours — the green, a lane, the golden hour, sunset, night, the hovel, Dame Idonea's house, the Commons, Coppercrown — before against after (see Session notes)
scripts/bench/        the benches (dev tools, not the game): house.html + house.js stand one neighbour's house on its real plot under the game's own sky, shot.mjs photographs it from four sides; folk.html + folk.js + folk.mjs do the same for the woman of the flax garth, posed at her own house; chore.* lays one chore out as a sheet of poses; household.* stands one householder at each of their stations, in the whole village; campus.* photographs Highstrand from named views (gate, hall, lantern, bridge, atrium, stair, air…); slate.* opens the slate on sample exercises and proves the runner (the timeout, the errors, web tests) against lessons-check's judgment; martia.* photographs the Foregate and the horse, and `martia.mjs city` the city's weight views (hollin.* until Martia, 2026-12-07); campus-node.mjs builds the campus in plain node and walks it (every place stood on, the routes and the trail, every cliff tried); enghall.* photographs the Scriptorium and enghall-node.mjs walks it in plain node; writer.* opens the writing desk on sample exercises (writer-samples.mjs); swim.* photographs the player in the water; library.* photographs the library's hall; libui.* opens every library sheet, libui.node.mjs checks the books, the deck, the papers and the librarian in plain node (see Session notes); v5's: arts.* (a sheet a path: every art's cast in six moments, what it struck and for how much), armor.* (every outfit × tier, the things held, the crown), foes.* (a sheet a kind: its gaits and its blow), yard.* (v5's training yard from nine views, its colliders marked — still stood at its old place in the meadow by default: the yard as the game now stands it is place.mjs's `yard`); The Four Masters': place.html + place.js + place.mjs (a master's place — yard, house, hall, workshop — built into the real village world as the glue builds it and photographed from named views: path, front, sunlit, door, open, inside, upstairs, post, bench, above, plan, night, night-inside; each view's report the PLACE, its draw calls and triangles, the room light, the sounds — see Session notes), chore.stations.js (a master's furniture from bodies.js STATIONS, stood as plain solids for the chore and folk benches), and in plain node, over ascent-dom.mjs (their DOM stand-in), the fourteen of `npm run ascent-check`, in its order: rules.node.mjs (the save's and the arts' rules: the title, the mentor, the migration, the keys, the lessons, each art by its own virtue, floors), masters.node.mjs (every script of every master over every state that changes a line, within the speech box), bodies.node.mjs (the four bodies: NaN-free, one draw call and one shadow, their hands on their stations, the knock), insides.node.mjs (the plumbing on a prototype two-storey house in the real world, and the village as it was), land.node.mjs (the land against the commit the masters were built on: never re-rolled, the hollow, the carves, the mouth, regionAt, the woods; `--mutants`), yard.node.mjs, hall.node.mjs, house.node.mjs and workshop.node.mjs (each place built, walked, seen and struck; the workshop's `--mutants`), character.node.mjs (the Character page, the crown's word and How to Play), glue.node.mjs (initAscent itself booted and stepped: which script each master runs, a lesson on its key, the bench, the knock and the showing, the waymark, the Coronation at each place on the world's clock, E mid-art, a load's word; `--mutants`), ascent.node.mjs (the whole world built: every art of every kind cast at every master's targets from their floors, each blow by its own virtue, walls against a carried man and a bolt, the three pieces of work by wits and the camp by arms, the truce, the grudge, the saddle, the real words of his work over 840 states of the save), saves.node.mjs (150 saves this build did not write, v5's among them, each loaded, booted, stepped and drawn) and held.node.mjs (three's own renderer over gl-book.mjs, a WebGL stand-in that only keeps books: what is still held after bands, arts, talks, the Character tab and the Coronation's guard have come and gone)
scripts/bench/ (Martia) `npm run martia-check` (nineteen benches in plain node, twenty runs: martia-words.mjs — the words rule, checkLine —, martia-contract.node.mjs (on the fixture, then again `--real`), martia-baseline.mjs and its .json — the world before Martia —, gear, martia-land (Martia's land bench; land.node.mjs is main's), plan, faces, martia-node.mjs, martia-body, spar, looks, crowd, rooms, folk-martia, figures, map-martia, rules-city, martia-look, spent — main.js's spent-day lines); the six districts' own stalls / smith / dining / club / contest / race .node.mjs; martia-people.mjs (one first name a person, lines that know the hour) and duel-hand.mjs (the duel fought by a human hand); duel-paths.node.mjs (`npm run duel-paths`: the ladder on all five paths, ten to fifteen minutes, not in martia-check); first-load.mjs (the first load's bytes against its budget, and the city's own lazy chunks against theirs, 220,000 B gzip); faces.*, rooms.*, crowd.*, folk-martia.* photograph the stone, a room, the crowd, the townsfolk — see "Martia's own checks" in Session notes
scripts/smoke-martia.mjs  Martia's smoke runner (`--list`, names, or all): loads every scenario of scripts/smoke-martia/*.mjs (city, stalls, smith, dining, club, contest, race, map, words, settle, spent, fixture), one at a time; its head comment is how to write one
scripts/build-guide.py  builds CROWNBOUND-Guide.docx (`npm run guide`): the prose, with every number read from config.js via scripts/guide-config.mjs, laid over scripts/guide-template.docx
scripts/guide.mjs     `npm run guide`: finds a real Python 3 (py -3 / python3 / python) and runs build-guide.py
```

## Data model (localStorage `crownbound_save`)
```
{
  saveVersion: 15,
  createdAt, lastPlayedAt, lastQuestDate,        // lastQuestDate = last day a DAILY was completed
  rank: "Peasant",
  stats: { ath|int|wis|inf|mnd: { level, xp } }, // Athleticism, Intelligence, Wisdom, Influence, Mindfulness (v15);
                                                 //   next level costs 100 × current level XP
  coins,
  treasury: {                                    // real savings, manual, never converts with coins
    name, current, goal,                         // the named cumulative summit (goal 0 = none raised)
    pledge,                                      // standing monthly savings commitment (verdict yardstick)
    log: [ { date: "YYYY-MM-DD", kind: in|out|save|fix,   // the day book: entries of months not yet closed;
             amount, note? } ],                  //   'save' grows `current` when entered, 'fix' is a recount's
                                                 //   signed delta; a month's entries leave when it is closed
    rolls: [ { month: "YYYY-MM", earned, spent, saved, counted,   // one closed month each, append-only, closed
               verdict: fat|held|bled|unreckoned } ],             //   by the clerk on load (closeMonths); earned+spent
                                                                  //   only when both kinds were entered; unreckoned
                                                                  //   rolls (nothing entered) carry month+verdict only
    conquered: [ { name, goal, conqueredAt } ]   // summits taken; conquests also land in history as "treasury"
  },
  streak: { current, best },
  quests: {
    daily:  { date, deeds: [ { text, completed, at?, mins?, hour?, where?, plan?, virtues?, missed?,
                               reminded?, quote? } ] },  // today's deeds
                                                 //   together at most quests.dayMinutes (16 hours; no length counts as an hour), set on the
                                                 //   board's calendar; the list turns over each local day.
                                                 //   at = its start in minutes from midnight, on a quarter hour;
                                                 //   mins = how long (15…480; absent = 60) — it pays 5 XP a
                                                 //   quarter hour; hour = floor(at / 60), kept for older
                                                 //   readers (a deed with only `hour` starts on that hour);
                                                 //   absent all three: not yet given a time;
                                                 //   reminded = 'soon' | 'now', the reminders already given;
                                                 //   quote = the line the AI wrote for its lock screen;
                                                 //   wife = true: his wife set it of an evening (Bonds & Bloodline);
                                                 //   where = the place, shown under it; plan = the two as words
                                                 //   ("at 3 PM, at the library" — older saves: free text);
                                                 //   virtues = named when it is SET (the Sage or the player:
                                                 //   its colour), and what it trains when done;
                                                 //   missed = days a carried deed had already gone undone
    ahead: { 'YYYY-MM-DD': [ deed ] },           // deeds set on the calendar's later days (≤ calendarDays − 1
                                                 //   ahead), moved onto the board when their day comes; a day
                                                 //   gone by unopened leaves its deeds undone; absent = none
    unfinished: [ { text, from, days, plan?, virtues? } ], // deeds left undone, waiting to be settled at the board
                                                 //   (carry / make smaller / let go); absent = none
    weekly: { text, completed, weekStart },      // resets each Monday (local)
    monthly:{ text, completed, monthStart },     // resets the 1st of each month (local)
    epic:   { text, progressPct }                // no deadline — the crown is earned, not dated
  },
  history: [ { date, questText, statTrained, virtues?, type, planned? } ],  // append-only; the Chronicler reads this.
                                                 //   planned: a daily done that had a when & where (an hour)
                                                 //   statTrained = the first virtue named; virtues only when
                                                 //   a deed named more than one (deedVirtues(h) reads both)
                                                 //   v5's types, all with statTrained null (they pay no XP): 'path'
                                                 //   ("Chose the path of the Wizard" — no longer written; a v5
                                                 //   save keeps its own), 'lesson' ("Learned Firebolt from Dame
                                                 //   Idonea": since One Kind Each from the master of its kind, by name),
                                                 //   'chapter' (the Ascension's work ended, the militia raised);
                                                 //   The Four Masters', statTrained null too: 'mentor' ("Became
                                                 //   the squire of Dame Idonea"), 'title' ("Became a Wizard:
                                                 //   Wisdom is now his strongest virtue" — as his title changes,
                                                 //   never at the choosing or at a load)
  chronicle: [ { week, text, writtenAt } ],      // the Chronicler's weekly entries, append-only, oldest first
  // v1 additions beyond original spec (documented deviations):
  daysPlayed,                                    // incremented on first login of each local day
  stamina: { current, date, spent },             // daily pool, persisted within the day; spent: true once
                                                 //   it hit 0 today (abed till the morrow; absent = false)
  counters: { date, dummyHits, ratsKilled },     // per-day scratch: blows on the dummy (the swineherd
                                                 //   notices; a hit pays no XP), rat respawn.
                                                 //   An older save's dummyHits still loads.
  sleep: { plan?: { bed, wake, set },                   // the journal's sleep plan ('HH:MM' each; set = when it was
                                                        //   written — a night before it is never asked about); absent = none
           asked?,                                      // the last night (its evening, YYYY-MM-DD) asked about
           log: [ { night, plan: { bed, wake }, bedOk, wakeOk,   // every night answered, append-only, kept in full;
                    verdict: kept|partly|missed, bed?, wake? } ] }, //   bed / wake ISO times when known (the plan's for
                                                        //   a yes, his rough time for a no). Older saves keep the cot's
                                                        //   nights as they were ({ bed, wake, verdict: dawn|late|
                                                        //   unwitnessed }); retiredAt, lastRewardDate and wellRestedDate
                                                        //   are dropped at the load (The Journal, 2026-12-12; no version bump)
  shop: { owned: [] },                                  // ids of one-time chapman purchases (and since
                                                        //   Martia a blade's form bought from the city's
                                                        //   smith, or won); purchases
                                                        //   also land in history as type "purchase"
  chest: { wielded, loaves, hungUp },                   // weapon in hand ('stick' or an owned hand item; the
                                                        //   rest hang on the peg rack by the door) + loaves in
                                                        //   the chest's larder; hungUp: true while the one in
                                                        //   hand hangs on the rack too (empty hands; absent =
                                                        //   in hand, no version bump)
  farm: { stage, done, workedOn, part,                 // the wheat field: the job owed (0 till · 1 sow ·
                                                        //   2 tend · 3 reap), the ridges done of it, the local
                                                        //   day the last job was finished (one job a day);
                                                        //   part: { [row]: { end: ±1, k } } the ridges begun —
                                                        //   worked from that end for k (0..1) of the length;
                                                        //   emptied when the job is done (absent = {}, no
                                                        //   version bump); a harvest also lands in history
                                                        //   as type "harvest"
          hired?, taught?: { <rule id>: 'YYYY-MM-DD' }, //   The Farmer's Hand (all optional, absent = a stranger to
          warned?: { <rule id>: 'YYYY-MM-DD' },         //   the field; no version bump): the day Roger took him on;
          fired?: { on, rule },                         //   the rules taught (farming.js RULES) and the day of each;
          call?: { date, rule, kase, pick, result },    //   the rules he has broken ONCE (a warning each); turned off
          rested?, crops?, slips?, terms?: 'share' },   //   the field — the day and the rule broken twice; today's
                                                        //   call as answered (right | meh | warned | fired); rested:
                                                        //   the field was left today on his call; crops: harvests
                                                        //   brought in (a new rule a job each crop); slips: rules
                                                        //   broken on THIS crop (they cut a share); terms: 'share'
                                                        //   of the crop, absent = the day wage. Hiring, a firing and
                                                        //   a taking-back land in history as type "farm" (statTrained
                                                        //   null). VETTED at every load (migrate → vetFarm): a rule
                                                        //   that is none, a day that is none, a firing with no hiring
                                                        //   are dropped
  coronationAt,                                         // ISO timestamp, set once at rank King (else null)
  name,                                                 // the character's name: given to the first neighbour who asks it (the
                                                        //   flax garth's), his to rewrite in the Tome. Absent = unnamed (no version bump)
  looks: { height, age },                               // his height (inches, 24–84) and age (13–99), set in the opening's
                                                        //   "Who Are You?" or the Tome; absent = 5′7″ and 25, as he always
                                                        //   looked (CONFIG.hero.looks; no version bump). Looks only
  folk: { flaxwife|clerkwife|farmer|weaver|chandler|<a householder's house id>: { met, noticed? } },  // the villagers who know him; absent = none met (no version bump). A
                                                        //   meeting also lands in history as type "meeting" (statTrained null);
                                                        //   noticed: the day Mabel last remarked on his deeds;
                                                        //   talk: [ { date, you, them } ] — a friend's free talks
                                                        //   remembered, the last CONFIG.voices.memory (12); absent = none.
                                                        //   An older save's `folk.thatcher` is carried to `folk.farmer` by
                                                        //   migrate() (the meeting kept, his talk about the roof dropped),
                                                        //   and its `thatch` (the roof's first day) is deleted
                                                        //   court (weaver | chandler only — Bonds & Bloodline): { visits, last,
                                                        //   stage: friend|fond|walking|betrothed|wed, fondOn, sinceFond, walks,
                                                        //   lastWalk, walkingOn, yesOn, weddingOn }; absent = a friend, no more
  family: { wife: 'weaver'|'chandler', wedOn,           // his household, once wed (Bonds & Bloodline); absent = unwed (no version
            expectingOn?, child?: { born, sex: son|daughter, name? },   //   bump). The wedding and the birth also land in history as types
            asked?: { today, tomorrow } },              //   "wedding" and "birth" (statTrained null); asked: the days she last
                                                        //   asked how today went and what tomorrow holds
  met: { miller, warin, idonea, gervase, basilia },     // the mute villagers who have introduced themselves (true once
                                                        //   the card has been shown), and the four masters he has
                                                        //   talked with (The Four Masters; v5 had Sir Warin's alone);
                                                        //   absent = none met — a blank save and every older one
                                                        //   alike (no version bump)
  planChips: { when: [], where: [] },                   // quick chips learned from what he writes: his own places (the
                                                        //   calendar teaches `where`; `when` was taught by the old when &
                                                        //   where box and is still read by the vow), newest first, ≤ 8
                                                        //   each; absent = none (no version bump)
  misses: [ { date, text, fate: carry|shrink|let,       // every deed left undone and how it was settled (date =
              reason?: big|forgot|time|want, into?,     //   the day it went undone; into = the smaller words;
              planned?, virtues? } ],                   //   planned = it had a when & where; virtues = what it would train);
                                                        //   append-only, absent = none (no version bump)
  vow: { text, limit, begun, days: { 'YYYY-MM-DD': uses }, // the vow (the candle on the shelf): his words for it, times a week
         cost?, putBy?, slips: [ { date, before?, seen? } ], //   allowed (0 = not at all), the day it began, the days marked (0 = kept clean,
         urges: [ { at, before?, where?, instead?, outcome? } ], // n = used n times); what a day of it costs and how much of the coin
         candle?: { lit }, instead: [], plans: [ { when, where, then } ], // it kept is put by; each slip and each candle lit; his
         chips?: { when, where } },                     //   things to do instead and if-then plans. Absent = none sworn (no version bump).
                                                        //   NEVER in the history (the Sage and Chronicler never hear of it); left out of
                                                        //   the Scribe's copy unless ticked (exportSave({ vow }))
  introOwed,                                            // true on a save begun from nothing, until the opening has
                                                        //   been played or skipped; absent = owes nothing (every
                                                        //   older save — no version bump). Never set in the test world.
  // Highstrand University and the roads (2026-12-02) — all optional, absent = none (no version bump):
  travel: { at: 'martia' | 'campus', peak? },           // where he was when the game was left; absent = Brackenley.
                                                        //   A load begins him there (not abed, not in the opening);
                                                        //   'martia' since Martia (2026-12-07; 'hollin' from
                                                        //   2026-12-03, renamed by migrate, as is a 'hollin' in
                                                        //   training.been): on the Foregate's street, in the one
                                                        //   world (kept as he walks in and out of the city);
                                                        //   peak (The Ten Peaks): which of Highstrand's ten he is on (a
                                                        //   campus id; absent = the Commons) — set with the blimp's fare,
                                                        //   so a reload in mid-air lands him there
  horse: { bought, name? },                             // his horse, bought from the Foregate's dealer (where she
                                                        //   stands in the world is not saved: by the hovel at each load)
  school: {                                             // the university's register
    enrolled, major: id | null, track: 'major'|'gened', //   the counselor's choice (catalogue.js MAJORS)
    met: { counselor|<room id>: date },                 //   who has introduced themselves
    done: { <lesson id>: date },                        //   lessons heard to the end
    resume: { lesson, step },                           //   where a lesson was left
    code: { <lesson id>: { <step>: { code, passed } } },//   his work on the slate
    checks: { <lesson id>: { right, tries } },          //   the quick questions
    notes: [ { id, lesson, at, prompt?, text } ],       //   his notebook
    asked: [ { lesson, q, a, at } ],                    //   the questions he asked and the answers (the last 100)
    // The Ten Peaks (2026-12-04) — all optional, absent = none:
    minor: id,                                          //   a second major's `minor` list taken on (setMinor / dropMinor)
    phd: { field, begun, attested? },                   //   a doctorate begun in a field (a major id); attested: its
                                                        //   degree was earned elsewhere, on his word (planOf leaves it out)
    paths: { <path id>: [ step index, … ] },            //   the steps of a road map to a profession he has ticked
    tests: { <class id>: { passed?, best, of, tries, last? } }  // final tests taken; a class is FINISHED when every
                                                        //   lesson is heard AND its test is passed (progress.js)
    // The Tutors and the Quiet Rooms (2026-12-13) — all optional, absent = none (no version bump):
    homework: { <lesson id>: { set, best, of, tries,     //   the in-game homework: a set given (at a lesson's end, by a
                               last?, done?, missed? } }, //   tutor, or the test world's `homework set`) on `set`; done =
                                                        //   the day first finished; best of `of`; missed = item ids
    practice: { <class id>: { best, of, tries, last } }, //   practice tests handed in (NEVER `tests`: the real test's
                                                        //   record is untouched by them)
    // and in `met` above: 'tutor:<ines|theo|hana>': date — the tutors met, beside the counselor and the professors
  },
  // the Library under the Falls (2026-12-02) — optional, absent = none (no version bump):
  papers: [ { id, kind: 'code'|'page'|'notes'|'chapter',   // what he has printed, oldest first, the newest 60 kept;
              title, body, lang?: 'js'|'web', author,      //   each self-contained (the words copied in, no ids into
              printedAt, where } ],                        //   the save) so it can one day be handed to another player
  library: {
    drafts: [ { id, name, lang: 'js'|'web', code, at } ],  // the workbench's drafts (at most 20)
    open,                                               //   the draft last open
    study: { cards: { <card id>: { box: 1–5, due, seen, right, miss } }, sessions, last },
                                                        //   card ids 'w:<term>' and 'c:<lesson id>:<hash>'
    boards: { 'study:0'|'study:1': { v, items, at } }   // the Quiet Rooms' whiteboards (2026-12-13; boardmodel.js
                                                        //   MODEL: strokes and typed words, never a picture), at
                                                        //   most BOARD_MAX (64 KB) of JSON each; painted on the
                                                        //   room's board at every load
  }
  // Outside the save (the device's localStorage, as the folk's and the Sage's are): `crownbound_tutor_spend`
  // { date, replies, cents } (today's tutor answers, CONFIG.tutor.perDay a day) and `crownbound_tutor_cost` (the
  // last answer's { cents, model, inTok, outTok, at }).
  // The Four Masters (2026-12-07; v5's `path` reshaped) and the Ascension (v5) — optional, absent = none (no
  // version bump):
  training: { mentor: 'warin'|'idonea'|'gervase'|'basilia'|'oswin', // his MENTOR, chosen at Squire: once, for the whole game
              since,                                    //   the day he became that master's squire (an ISO time)
              title: 'sword'|'wizard'|'artificer'|'dragic'|'meric', // his TITLE: the path of his strongest virtue, kept
                                                        //   ('sorcerer' until The Five Virtues: settled anew at a load)
              been?: [ <place id> ],                    //   the named places he has stood in since he had a mentor
                                                        //   (Shadow Step at Influence 20; state.js notePlace)
                                                        //   by settleTitle (a tie keeps it)
              learned: { <art id>: 'YYYY-MM-DD' },      //   the numbered arts of ANY path he has been taught (a
                                                        //   device: built at his mentor's bench)
              keys: [ <art id>|null ] × 6,              //   what is on the keys 1–6 (set on the Character page)
              focus?: 'wand'|'book'|'staff'|null,       //   the spellcaster in hand (null/absent: his weapon); the
                                                        //   wand comes with his first spell
              building?: <art id>,                      //   a device taught and waiting at his mentor's bench
                                                        //   (cleared as it is built)
              shown?: 'YYYY-MM-DD' },                   //   Master Gervase showed him the knocking stone (his own
                                                        //   squires only)
                                                        // v5's `path` { id, chosenAt, learned, focus?, building? }
                                                        //   is turned into a training by migrate() and DELETED (a
                                                        //   reader left behind finds nothing): Sir Warin its mentor
                                                        //   (he taught every v5 save), since = chosenAt, title = its
                                                        //   id (settled at once if a virtue has passed it), learned
                                                        //   kept, key n the art of slot n if learned (the keys do what
                                                        //   they did), focus and building kept (then vetted). A path
                                                        //   that was none of the four is dropped.
  arc: { wolves|boar|bandits: { taken, done?,           // the Ascension's work: the day it was taken from his mentor, the
                                how?: 'arms'|'wits' },  //   day it was ended and how (the bounty is paid as `done` is set)
         militia?: { raised }, crowned? },              //   the day the militia was raised; the day the Coronation was HELD
                                                        //   (coronationAt is still the day it was earned). NOT saved: a
                                                        //   watch fire lit, the pit covered, any foe, any cooldown — all
                                                        //   are the sitting's. These fields are VETTED at every load
                                                        //   (migrate(), saves.node.mjs its check): a training whose
                                                        //   mentor is none of the four (Object.hasOwn on CONFIG.masters:
                                                        //   never `__proto__`) is none, and he may choose again; every
                                                        //   other part is put right, never the whole thrown away — since
                                                        //   a string, `learned` a table of numbered arts each learned by
                                                        //   a day that is truly there, `keys` exactly six, each an art he
                                                        //   has learned or null and none twice, a spellcaster one of the
                                                        //   three and only for a man who knows a spell, a device waiting
                                                        //   one the bench makes (`builtAtBench`) and not yet made, `shown`
                                                        //   a day and Master Gervase's squire's alone, the title settled
                                                        //   (silently: a load tells nothing); arc, its three tasks, its
                                                        //   militia and met tables or nothing; the crown held `true` or
                                                        //   a day, and a King's alone
  // Martia, the City of Knights and Artificers (2026-12-07) — optional, absent = none (no version bump):
  gear: { items: [ { id, slot, mat, sharp?, cond?, won? } ],  // what his blades, his armor and his horse's
          worn: { sword?, mace?, armor?, barding? } },  //   armor are MADE OF (src/state/gear.js): id 'g1',
                                                        //   'g2' …; slot 'sword' | 'mace' (the form's metal:
                                                        //   shop.owned still names the form) | 'armor' |
                                                        //   'barding'; mat a MATERIALS id; sharp 0…1 and cond
                                                        //   0.5…1 (absent = 1); won 'boar' | 'bandits' |
                                                        //   'ladder' (never sold or re-forged). worn[slot] is
                                                        //   a row's id. A form owned with no row of its slot
                                                        //   is HIS OLD BLADE, soft steel at sharp 0, never
                                                        //   stored: written as a row the first time anything
                                                        //   is written in that slot. A blade slot with rows
                                                        //   and none worn wears its newest. No gear = v5's
                                                        //   numbers exactly; vetGear at load (from migrate)
  martia: { day: { date, n: { '<section>.<key>': count, purse } },  // the day's tallies, cleared when the
            smith: {}, stalls: {},                      //   date (the real date) turns: the day's paid tries
                                                        //   and what the one purse paid out.
            dining: { h: { r1…r4: { n, usual } }, open? },  // meals in each house and his usual (its last
                                                        //   dish's key)
            club: { member, beaten, rung, met, parried, taken, open?, hushed? },  // the knights' club: a
                                                        //   member for good; the ladder's highest rung won
                                                        //   (0…5) and faced; the ring's two counters; the
                                                        //   day the table last hushed
            contest: { songbird? },                     //   the day the wind-up songbird was bought
            race: { lap, two, open?, last? } },         //   his best trial lap and two-lap time; the last
                                                        //   stakes race { date, place, time }. open, in each:
                                                        //   { coins, date }, a stake, a fee or a dish's price
                                                        //   in hand, given back once if a reload cut it short.
                                                        //   vetMartia at load (from migrate); each section
                                                        //   vetted by its own district as the city loads; a
                                                        //   read writes nothing. `met` also takes the city's
                                                        //   people met: 'martia:<district>-<who>' (e.g.
                                                        //   'martia:club-doorman')
}
```

## Core rules (tuned in config.js)
- The five virtues (keys in `STAT_NAMES`, state.js): Athleticism `ath` (lifting, sport,
  labour), Intelligence `int` (strategy, judgment, solving problems, decisions, money), Wisdom `wis`
  (learning, study, coursework, reading, coding), Influence `inf`
  (business, people), and — since The Five Virtues, 2026-12-14 — Mindfulness `mnd` (making the bed, meditating,
  planning the day, eating well, showering, chores, journaling, discipline).
- Stats start level 1. Next level = 100 × level XP. Rank by total stat levels:
  Peasant (5+) → Squire (13) → Knight (26) → Lord (46) → King (71) (each one level higher than with four virtues, so
  the fifth virtue's first level moved no save's rank). v1 renders only Peasant visuals.
- The Coronation fires in `addXp()` the moment rank first reaches King: `coronationAt` is set,
  a history entry (type "coronation") is appended, and `emit('coronation')` rings the bells
  (toasts in main.js). Once only — the timestamp guards re-triggering. The journal and Tome show the
  road to the crown ("N of 70 virtue levels won"), then the crowning date ever after. The
  ceremony itself is HELD since v5 — since The Four Masters by his MENTOR, at his mentor's own place —
  whenever he says he is ready (The Ascension, below): `coronationAt` is still the day it was earned.
- Daily quests: together at most `CONFIG.quests.dayMinutes` (960 minutes, 16 hours; a deed with no length counts as an hour), each +5 XP for every 15 minutes it is set
  for (`CONFIG.rewards.daily.xpPer15`; an hour is 20 XP — `deedXp`) and +10 coins, in full.
  Only the FIRST done each day claims it: refills stamina and raises its cap for the day (even
  from bed, spent — it gets him up; see below) and feeds the streak. Later deeds pay XP and coins
  only. See "Many Deeds, Many Virtues" under Noted decisions. They are SET on the journal's
  calendar (its Deeds page — the Quest Board until The Journal) — at an hour of today or one of the next six days, with a place — and each wears the
  colour of the virtue it trains (Athleticism red, Intelligence blue, Wisdom yellow, Influence
  purple), named as it is set by the Sage (when he can be reached, and only under 0.005¢ a judgment) or the
  player. See "The Calendar" under Noted decisions. While a deed's time runs and it is not done the
  game is LOCKED (anywhere but Highstrand University) until it is marked done or its time is over,
  with reminders 10 minutes before and as it starts — see "A Deed's Time".
- Any quest may train more than one virtue: its XP is shared evenly among those named
  (`shareXp`, the odd points to the first named), so naming more never pays more.
- Weekly bounty: +200 XP to chosen stat, +50 coins. Monthly campaign: +300 XP, +150 coins.
  Epic: manual progress %, logged to history.
- Streak: daily completion counts the day. Missing a full day resets to 0 → "The fire died in the night."
- Campfire tiers by streak: 0 embers / 1–6 small flame / 7–29 healthy fire / 30+ roaring blaze.
  Until today's daily is done the fire gutters (45% size/light, unsteady flicker) as a living
  reminder; it swells to full tier the moment the deed is logged.
- Stamina: base cap 480 (attack 5, dodge 8). Daily completion → refill + cap 960 for that day.
  (Doubled 2026-12-03, to make up for the deed lock — see "A Deed's Time".)
  The legs draw on it too: 0.25/s walking (crouched included), 1/s sprinting, on the ground
  only — a leap and standing still are free (`walkDrain`/`sprintDrain`). Too little for a
  swing/roll: "Your arms are spent. Earn your strength — the board awaits." At exactly 0 the
  day is over ("Spent for the day", below).
- Spent for the day: the moment stamina hits 0, `stamina.spent` is set and he walks himself
  home — the keys let go, a path is found round everything (out through the field gate if need
  be), the door opens, he lies down on the cot — and the rest card says play resumes tomorrow,
  with a motivational line he says to himself. E hurries the walk (fade, abed). The journal,
  Tome and Exchequer open from the card; today's daily posted from bed refills the pool (960),
  clears `spent` and gets him up beside the cot (`rouse`, main.js) — once the daily is
  done, a second emptying is final till tomorrow. Nothing marks a real bedtime (the sleep plan in the
  journal does that work since The Journal). Opening the game again that day finds him abed; the next day's
  rollover clears it.
- Dummy: a straw target by the campfire, kept for the swing — it rocks, thuds, and throws up
  its damage (the weapon in hand: stick 1, cudgel 2, quarterstaff 3). Looks only; the dummy has
  no HP, and a hit grants no XP to any virtue. `counters.dummyHits` still counts the day's blows
  so the swineherd can say whether the straw man was struck; it is scratch, not a reward, and an
  older save that still carries the counter loads unchanged (no saveVersion bump).
- Rats: 3 at the granary, chase + bite chip damage, 3 HP, +2 coins each ("the miller pays a bounty per tail"),
  dead rats respawn next day. Player death (0 HP): wake on the cot inside the hovel, full HP, flavor text, no penalty.
- The wheat field (the farming job; "the miller's strip" until The Farmer's Hand, 2026-12-12): a fenced
  wheat field of 10 ridges (`CONFIG.farm.rows`), each 18.4 long and 1.4 wide, out past the granary to the
  north-east at (27, 33), reached by a cart track from the granary yard — **Roger the farmer's**, whose farmhouse
  stands at its gate. It is worked AS HIS HAND: ask him for work (E at him; a knock at night) and he takes the
  player on. One job per real local day, each in its turn — till, sow, tend (weed), reap — and a job is every
  ridge: E at a ridge → he walks to its head and works his way along it (hoe, sowing hand or sickle in place of
  the stick), the ridge changing its look only as far as each blow has reached (~12s a ridge at
  `CONFIG.farm.workPace`). A movement key calls him off; the stretch worked is kept. Before a job is begun:
  **a lesson** — each time a job comes round Roger teaches ONE new rule of it (twelve in all, three a job:
  src/state/farming.js `RULES`, each how wheat is really farmed), and the field is barred until it is heard —
  and then **the call**: at the ridge he reads the day's signs (the soil a hand deep, the sky, the weeds, the
  grain between his teeth) and chooses what to do. Right, and the work goes on — or, where the right call is to
  leave the field today, the day is used and paid a wage. Wrong but harmless, and Roger only corrects him.
  **A rule broken: Roger puts it right and warns him, once** (`farm.warned[rule]`); **the same rule broken
  again and he is turned off the field** (`farm.fired`) — after `CONFIG.farm.firedDays` (3) days Roger takes him
  back if asked, his warnings standing. He is never held to a rule he has not been taught. The last ridge
  finishes the job and Roger pays: +4 coins for a day's tilling, sowing or weeding, +20 for the harvest (`wage` /
  `harvestPay`) — or, on **a share** struck before a crop's first furrow, nothing by the day and at harvest
  `share.full` (60) less `share.perSlip` (15) for every rule broken on that crop. The crop grows only across the
  days worked (shoots the night after sowing, ripe wheat the night after weeding). Nothing spoils: a missed day
  costs only the day, and a half-done job keeps its ridges. The plough laid by outside the gate is the quicker
  way to till: E at its handles takes them, it is wheeled in at the gate (W on, A/D round, S back; C sets it
  down), and E at a ridge ploughs it at a steady walk (`ploughPace`, ~6s a ridge) — the same job, the same pay.
  COINS ONLY — field work pays no XP, costs no stamina and feeds no streak; virtue is still earned only by real
  deeds. See "The Farmer's Hand" under Noted decisions.
- No shop (since The Cart Lady Gone, 2026-12-12): the peddler and her cart are gone, and nothing in
  the village sells anything. Items are to come from their SOURCE — fought for, earned, or bought
  from whoever makes them — in a system still to be built (/channel_private/items-plan.md in project
  memory). `CONFIG.shop.items` stays as the table of the things there are (weapons, home goods,
  loaves, the trophy, the lantern: their tiers, damage and the hovel meshes they show), and
  `shop.owned` stays in the save, so what a player already owns is kept. THE SACRED RULE stands for
  whatever comes next: coins buy comfort and swagger, never virtue — no XP, no streak repair, no
  stamina is ever for sale. Coins are spent today on the horse in Martia's Foregate (at Hollin Cross
  until Martia, 2026-12-07), the blimp and, since Martia, in the city: the smith's gear (the only blades
  for sale), food, an ale, the songbird, a race's fee and a bout's stake (the Martia rules at the end of
  these rules).
- The chest by the cot (E inside the hovel → lid up + Chest panel; closing the panel lowers it)
  is the larder (since The Full Rack, 2026-11-28, the weapons hang on the rack — next bullet).
  Loaves land in the larder (cap `CONFIG.chest.larderCap` = 6 — none come in the village now that
  the cart is gone; since Martia the baker on its Strip sells them, one at a time, at the config's
  price; the test world's `give loaf` still adds one) and are eaten from the chest for a full heal,
  wounded only. Bread mends HP and nothing else — the sacred rule holds.
- The peg rack by the door (inside, on the +x wall between the door and the window, `HOVEL.rack`)
  holds every owned weapon not in hand, each on its own pair of pegs (one slot per tier:
  stick, cudgel, quarterstaff — `HOVEL.rack.slots`). E opens the Weapon Rack panel (panels.js
  `renderRack`): "Take up" puts a weapon in hand (`wieldWeapon`, `chest.wielded`) and the one
  held goes on the pegs; "Hang up" on the one in hand hangs it too — he walks about
  empty-handed and a swing is refused with a line ("Thy hands are empty…", no stamina spent).
  `chest.hungUp` (`weaponHungUp` / `hangUpWeapon`, state.js); taking one up or buying one
  clears it. A newly bought weapon goes straight to hand. Field work still takes up its tools.
  main.js `applyPurchases` sets `player.setUnarmed` (hides `mesh.slot`, the stick's own Group
  in the fist) and `world.setRackWeapons(looks)` (looks[tier] from `WEAPON_LOOKS`,
  playerMesh.js, shared with the hand; null = empty pegs).
- The folk (the owner's "elite NPCs", 2026-11-29): villagers with a name, a home, a day of their
  own and a memory of him. The first is the woman of the flax garth — **Mabel**
  (`CONFIG.folk.flaxwife.name`), his first friend. By the clock she is on the bench at her door,
  sewing (her door ajar), or within (her door shut); she walks between the two in plain sight.
  Until they have met she calls to a stranger who comes within `hail` (4.6) of her — his keys
  still his: E answers, walking up to her answers, walking on lets it lapse (and she calls again
  the next time he comes by) — and that first talk asks his name (`name` in the save: over his
  rank in the HUD, his to rewrite in the Tome).
  From then E at her is a visit (her greeting, what she is making, a word of advice by how his
  day stands, and her story — a widow who keeps the garth by free bench). When she is within, E at her door knocks and she comes to it — a rushlight in her
  hand after dark. A talk pays NOTHING — no XP, no coin, no stamina, no streak: a friend is not
  a quest. See "The First Friend" under Noted decisions.
  The second is the clerk's wife, **Agnes** (`CONFIG.folk.clerkwife`), of the wayside house: the
  same day and door, shelling peas on the bench under the rose. She calls to no one (a stranger
  gets a nod; E greets her). Her part is the household purse: a visit asks coin came in / went
  out / put some by, how much and (optionally) for what, and `logMoney` enters it in the
  Treasury's day book — no panel opened. Still pays nothing. See "The Clerk's Wife".
  The third is the farmer, **Roger** (`CONFIG.folk.farmer`; the thatcher until The Farmer's Hand, 2026-12-12),
  of the farmhouse at the wheat field's gate: by day leaning on his fence or at work about his yard; on the bench
  by his door of an evening, whittling; within at night, when a knock brings him to his door. He calls to no one,
  turns to face the man he talks with, never asks his name (he is told the one Mabel had). He is the one who gives
  work on the field, teaches it and pays for it (the wheat field, above); a talk in itself pays nothing. See "The
  Farmer's Hand" (and, for the man he was, "The Thatcher").
  The householders (2026-12-01): the other twenty-one houses have their people too — one named
  villager a house, each with a trade (`HOUSEHOLDS`, src/folk/households.js: Gilbert the reeve,
  Alice the alewife, Osbert the potter, …). By the clock each is out at work about the yard by
  day (a few stations, a chore at each, walked between), at ease by the door of an evening, and
  within at night. They call to no one and come to no knock (a knock is answered through the
  door). E at one: the first time they say who they are (met: `folk.<house id>`); after that, a
  short visit — what they are about, the village's news, and one question that each answers
  from how his real day stands (the reeve reads the weekly bounty, the collier whether the
  day's fire has caught, …). Pays nothing. See "The Householders".
- The hovel is enterable: E opens/closes the hinged door (closed = solid collider), furnished
  one-room peasant interior, indoor camera pulls in close. E on the cot sleeps: fade out, full heal —
  and nothing more since The Journal (2026-12-12): it marks no bedtime, and there is no Well-Rested
  bonus (it paid XP, coins and stamina; gone at the owner's word).
- The journal (the Esc panel's third tab, Journal — beside Settings and Character; The Journal, 2026-12-12): three pages — Deeds (all the
  old Quest Board was: the calendar, Left Undone, the bounty, the campaign, the Epic), Sleep and The Vow.
  On the Sleep page he writes a sleep plan (in bed by, up by); once a night's planned waking has passed,
  the next time the game is open the journal opens itself there and asks — in bed on time? up on time?
  (for a no, roughly when) — or "I don't remember". Each night is asked once and appended to sleep.log
  (kept / half kept / not kept); the page shows the last 7 nights. IT PAYS NOTHING AND TAKES NOTHING —
  no XP, coin, stamina or streak — and writes nothing into the history (the owner: "for right now you
  dont get any xp for it but it just is used as a tool"). The plank board on the hovel's -z wall (the
  old Sleep Ledger) opens the Sleep page. The Chronicler still reads the log. See "The Journal".
- The Vow (the journal's last page — Esc → Journal, or E at the candle at the pot shelf's end in the hovel): a thing
  he has sworn off, or cut down to N times a week (`limit`, 0 = not at all). Days are marked kept or
  slipped (or, cut down, a count); days kept are counted up and NEVER back down — there is no streak.
  A day of none is always kept; a day with uses is kept while the week (Monday on) is within the
  limit, a slip once past it. A slip of a day gone by is looked at the next morning (what came before
  it — one tap — one thing to try, "the vow still stands"). "I feel the pull" lights the candle:
  `CONFIG.vow.candleMinutes` (10) by the wall clock, panel open or not, then it goes out ("it
  passed"). It PAYS NOTHING AND TAKES NOTHING — no XP, coin, streak or stamina — and writes nothing
  into the history. See "The Vow" under Noted decisions.
- The Four Masters (2026-12-07; v5's Four Paths reshaped): four masters in the Brackenwood each teach one KIND of
  fighting, which grows out of one virtue — **Sir Warin** the **Swordsman**'s (Athleticism), in his training yard in
  the wood south of the village; **Dame Idonea** the **Wizard**'s (Wisdom), in her stone house to the west; **Master
  Gervase** the **Artificer**'s (Intelligence), in his glade to the south-east (and the workshop under it, shown only
  to his own squires); **Lady Basilia** the **Sorcerer**'s (Influence), in her hall and walled court to the
  south-west. They are at their posts at every hour. At the rank of Squire (`CONFIG.paths.minRank`) he chooses ONE of
  them as his MENTOR — once, for the whole game, after being told how the arts grow. EACH MASTER TEACHES ONLY HIS
  OWN KIND (since One Kind Each, 2026-12-12) — Sir Warin the swordsman's cuts, Dame Idonea the spells, Master Gervase
  the devices, Lady Basilia the sorcery — and teaches it to ANY squire, his own or another master's: so a squire may
  still learn all four kinds, a master a kind. Six arts a kind, each taught once ITS OWN virtue reaches the art's
  level (1, 3, 5, 8, 12, 18: `ARTS` in src/state/paths.js), a kind's arts in their order. Only his mentor gives him
  the Ascension's work, raises the militia and crowns him (and, Master Gervase, shows the way into the workshop); the
  other three teach him their kinds and nothing more. Each art costs stamina, then rests a cooldown, and strikes with its own virtue: every level of it past the
  first makes the art 5% harder (`CONFIG.paths.powerPerLevel`) — an art is only as strong as the real deeds behind ITS
  virtue, and none of it changes which deeds count. His TITLE — Swordsman, Wizard, Artificer or Sorcerer — is the kind
  of his strongest virtue (the highest level), and his outfit is his title's; it changes only when another virtue's
  level passes it (a tie keeps the title he holds), and he is told. The keys 1–6 carry any six arts he has learned,
  set on the Character page (a new art goes on the first empty key); F with a spellcaster in hand is the Spark, and in
  the air, once the Rising Cut is his, the Falling Cut. A trained man's cuts and his plain swing multiply the weapon
  in his hand plus his training (`edge`: +1 / +2 / +3 / +4 from Squire to King) — with a spellcaster in hand a cut
  borrows the weapon —; spells and devices have a damage of their own, scaled by rank (`rankPower`). Spells are cast
  through a wand (quick), a spell book (thrifty) or a staff (strongest) — X changes which is in his hand; the wand
  comes with his first spell, from Dame Idonea — and from Knight (`handsFrom`) the lesser spells from a bare hand at 70% (`handsPower`);
  the three greater spells always want the spellcaster. Sorcery is from the hand from the first day. A device, once
  taught (by Master Gervase), is built at his MENTOR's workbench, one at a time (one he cannot make yet — out of its path's order, or
  under its virtue's level — is not begun there, and he is told why). His title's outfit turns aside a share of every
  blow (`CONFIG.paths.armor`: the swordsman's 30 / 45 / 60% at Squire / Knight / Lord, the artificer's 20 / 30 / 40,
  the sorcerer's 12 / 20 / 28, the wizard's 10 / 18 / 25 — the swordsman's the best, having no magic). NOTHING OF IT
  IS FOR SALE and nothing of it pays XP: an art is bought with real deeds alone, and a master teaches, he neither
  sells nor pays. No arts at Highstrand, on horseback, or upstairs among Dame Idonea's books. See "The Four Masters"
  (and, for v5 as it was built, "The Four Paths and the Ascension") under Noted decisions.
- The Five Virtues (2026-12-14) — WHAT THE BULLET ABOVE SAYS OF FOUR IS NOW FIVE, and this supersedes it where they
  differ: five kinds (`PATH_ORDER`: sword · wizard · artificer · dragic · meric) and five masters (`MASTER_ORDER`: Sir
  Warin · Dame Idonea · Master Gervase · Lady Basilia · Elder Oswin), each master teaching only their own kind to any
  squire. **Sorcery is the WIZARD's** (Wisdom): twelve spells at Wisdom 1 · 2 · 3 · 4 · 5 · 6 · 8 · 10 · 12 · 14 · 16 ·
  18, ANY of them cast from a bare hand at any rank at `CONFIG.paths.hands` (0.7 of its power, ready again in 0.6 of
  its wait) or through a wand, book or staff at the spellcaster's own numbers; `handsFrom` / `handsPower` and the
  "greater spells" are gone. **Influence grows the DRAGIC** (dark magic; Lady Basilia): eleven arts at Influence 1 · 2
  · 3 · 4 · 5 · 7 · 9 · 11 · 13 · 15 · 18 — Mind Speech, Shadow Step (none at 1; 10 paces at 2, +3 a level; any place
  he has stood in at 20), Hush, Read Mind, Unseen Hand, False Selves, Aura Blast (minds under four fifths of his XP
  senseless 10 s), Dominion and Body Switch (a foe under half his XP), Shape Shift, Flight. A creature's mind has an
  XP (`CONFIG.minds`), weighed against everything his five virtues have earned (state.js `totalXp`). **Mindfulness
  grows the MERIC** (Elder Oswin, in his grove north-west of the village): six arts at 1 · 3 · 5 · 8 · 12 · 18 —
  Mending, Binding Vines, Absorb (wood, water, fire or lightning taken into his body and let out again), Thorn Spear
  (kills a foe held fast or senseless, all but the greatest), Living Grove, Wrath of the Wood — the best outfit
  (`CONFIG.paths.armor.meric` 36 / 52 / 68%) and, while Meric is his title, 1.5 × health (`CONFIG.paths.health`). The
  titles are Swordsman, Wizard, Artificer, Dragic and Meric. Still nothing of it for sale, nothing that pays XP. See
  "The Five Virtues" under Noted decisions.
- The Ascension (v5): his mentor has work for those who rise (whichever master it is: the same work in
  the same words), met out along the east road and given one at a time, in this order — the wolves in
  the Brackenwood (work for a Squire, 60 coins), the great boar in the open country (a Knight's, 120),
  the bandits' camp short of Martia (Hollin Cross until Martia, 2026-12-07) (a Lord's, 250) (`CONFIG.arc`).
  Each is ended BY ARMS (every
  one of them killed — at the camp their chief is enough: the rest lose heart and run) or, with Wisdom
  enough (4 / 8 / 12), BY WITS: three old watch fires lit, an old wolf pit covered for the boar to
  charge into, a parley at either of the bandits' toll posts. The bounty is the same either way, and it
  is COINS and a line in the history (type "chapter") — never XP, streak or stamina. A fall wakes him on
  his cot with nothing lost, and a band walked away from is whole again when he comes back. NOTHING IS
  KILLED FROM WHERE IT CANNOT ANSWER: a blow of his is remembered `CONFIG.arc.grudge` (8) seconds by the
  foe and its band — struck from beyond their sight they come for him, and no leash turns them home
  while his blows keep landing, short of `CONFIG.arc.reach` (48) from their own ground, where they give
  him up and are whole again —, a wall stops a bolt and a man alike, and in the saddle no foe troubles
  him and nothing of his fights on. From Knight, once 8 neighbours know him by name, his mentor will
  raise the village militia: floor(known / 3) of them — at least 2, at most 6 — fall in behind him at
  the bandits' camp. The Coronation is still EARNED in `addXp()` the moment he reaches King; since v5
  the ceremony is HELD — out of doors at his mentor's place, when he tells his mentor he is ready
  (`arc.crowned`; a King with no mentor chooses one first) — and he wears the crown ever after. It pays
  nothing. The Character page (Esc, the tab beside Settings) shows his figure, his title and his mentor,
  his virtues, his keys (set there), every art and this work.
- Highstrand University (the ten peaks; since The Ten Peaks, 2026-12-04): real subjects, taught in classes of four
  lessons and a final test (`CONFIG.school.test`: 8 questions drawn, 6 to pass [STALE: now 12 and 9], taken seated, retaken freely; the 26
  first classes keep their longer courses). A class is finished when every lesson is heard AND its test is passed.
  The first time a lesson is heard to the end it is logged as a daily deed of Wisdom (real study); nothing else at the
  university pays — a test, a counselor, a show, a flight. On every peak no stamina is spent, there is no fighting,
  and a deed's lock does not reach him. Between peaks: the bridges to the two neighbours are free, the blimp to any
  peak is `CONFIG.travel.blimp.fare` (10) coins — comfort and speed, never virtue. A minor is five classes; a PhD is
  a field's degree and the Graduate College's four classes. See "The Ten Peaks" under Noted decisions.
- Gear and Martia's smith (since Martia, 2026-12-07; every number in src/state/gear.js). What his sword, mace and
  armor and his horse's armor (barding) are MADE OF has a grade, the owner's own list: BASIC (aluminum, copper, chain
  mail, soft steel), RARE (bronze, tempered steel, titanium), then SCARCE, COVETED and LEGACY, which are never sold —
  "you have to find it in the real world by fighting or in the campaign". The smith on Martia's Strip prices them
  (coins, sword / armor / barding; a mace is a sword's price + `MACE_OVER_SWORD` 2500; chain mail makes no blade):
  aluminum 1600 / 450 / 150, copper 1900 / 550 / 180, chain mail — / 650 / 220, soft steel 2500 / 900 / 300, bronze
  4000 / 2000 / 500, tempered steel 5000 / 2600 / 650, titanium 6000 / 3200 / 800. A blade's metal multiplies its
  form's damage (× edge × (1 + sharp × keen)), and every blow it lands, parried or not, dulls it a little; armor turns
  a share of every blow, joined to his path's outfit (min(0.75, 1 − (1 − outfit) × (1 − share × repair))), and loses
  0.02 of its repair to each blow a foe of the road or a duelist lands (a rat's bite does not dent it), never below
  0.5. A blade first growing dull (below half its edge) and armor first dented (below 0.8) are told once in a toast
  that sends him to the smith (`wearNotices`). Since the merge with The Cart Lady Gone (2026-12-16) the smith is the
  only seller of blades in the game: a blade bought there gives him its FORM too (`shop.owned`) and puts it in his
  hand. The forms keep their rank gates (the sword a Knight's, the mace a Lord's: `CONFIG.shop.items`), and horse
  armor wants a horse. HIS OLD BLADE: a sword or mace he owns with no row of its slot (the peddler's, bought before
  she went) is soft steel and dull, shown as a row of its own (gear.js `oldBlade`) and written as a real row
  (`keepOldBlade`) the first time anything is written in its slot — a smith's service (then it is worn), or another
  blade bought, given or won (then it is kept, not worn). The smith sells, puts on, puts by (armor and horse armor
  only: a blade is put by only by wearing another of his in its place — state.js `putByGear` refuses a sword or mace —
  and the Character page's "Put by" lists every row of his not worn, his old blade among them once written), re-forges
  (max(new − old, 20% of new)), sharpens (`SHARPEN_PRICE` 15, at the grindstone) and mends (a coin for each hundredth
  of repair); nothing above rare is ever forged. Three scarce pieces are WON, never sold (`WON`): the great boar's
  horse armor and the bandits' blade (tungsten steel; given as that work is ended, by arms or by wits, beside its
  bounty) and the Dented Helm's ladder's armor (cobalt steel). The top grades' metal names are placeholders. Horse
  armor is FOR SHOW: it changes nothing. A save with no gear computes exactly v5's numbers; a history line names the
  grade, never the metal. See "Martia, the City of Knights and Artificers" under Noted decisions.
- Food in Martia mends HP and nothing else — the sacred rule holds (since Martia, 2026-12-07): a bite at a food stall
  on the Strip (3–8 coins, +4 HP, eaten at once), a plate in a restaurant (10–12 coins, +10 HP), a feast (20–25 coins,
  to full HP); the Strip's baker also sells the loaf for the larder, at `CONFIG.shop.items`' price (10) and under the
  larder's cap — since the cart went, the only loaves for sale in the game. Coins in Martia buy comfort and swagger
  only (food, gear, an ale, the wind-up songbird): nothing there pays or sells XP, streak or stamina.
- Martia's stakes and the ONE PURSE (since Martia, 2026-12-07): its fights and races pay coins only. Every win in the
  city is paid out of one purse a day shared by all its games (`CONFIG.martia.purse`, 30 coins; martiaState.js
  `purseWin`; its day the real date — under `?test=1` the test world's — never the world clock's, which `?hour=`
  moves by whole days): past it a win pays a ribbon and a line, never coins, and a loss does not refill it; a stake
  or a fee is asked in words that say what the purse has left. A stake
  or a fee is his own money, taken before and given back if a reload cuts the game short. The stakes race: once a
  day, 5 coins to enter, places 1–3 paid 20 / 10 / 5 through the purse; the time trial is free. The ladder at the
  Dented Helm: one bout a day against the next of five rungs, at a stake of 0, 5, 10 or 15 coins at evens (a win
  gives the stake back and pays the same through the purse); friendly bouts against a rung already faced cost no
  coins and pay nothing, but wear his gear as a real fight does; the dice are thrown for nothing. A race begins only
  with 45 stamina or more, a bout only with 60. A priced reply in any of the city's talks is never the one a press
  of E alone picks (`deliberate`): he chooses it.
- Martia's knights' club, under the Dented Helm, admits a Knight or better — the RANK, of any path (since Martia,
  2026-12-07); the first pass makes him a member for good. Inside the city walls there is no fighting (the guards' one
  rule) but in the club's chalk ring and the smith's yard, and a horse is held to a trot (`CITY_TROT`) but on the
  racecourse. The ring takes steel and spells only: it refuses an engine, a snare, a fire pot or a grove (arts.js
  `isEngine`) and flight, the Shadow Step, a shape put on, a mind or a body taken and false selves (`RINGLESS`); a
  blow or an art the duelist parries does nothing to him (no throw, no stun, no slow, no touch), and an art of his is
  judged front or behind from where he stands. The one exception is the ring's parry-break: every Nth parried PLAIN
  SWING of a keen blade scores anyway (gear.js `parryBreakEvery`), never an art.
- NO RELIGION anywhere in the game (the owner, 2026-12-07: "there is going to be no religion in this game"): no
  church, chapel, abbey, cross, monk, priest, saint, prayer, god, blessing or holy day in any word, place, picture or
  voice, and none may be added. Taken out that day (923fd71): the Foregate's church; its market cross (a fountain
  stands there: martiaLand.js `FOUNTAIN`) and the wayside cross on the east road (a waystone: roadside.js
  `WAYSTONE_AT`), on the same colliders; the crosses on shields, armor and the Map (plain bars now); Edricminster
  (Edricsford) and Whitwold Abbey (Whitwold Hall) on the Map; and the spoken lines that named holy days or churchmen
  (Michaelmas is "each fall", "God bless you, neighbor" is "Good luck to you, neighbor"). The folk's free talk and the
  Chronicler are told the world has none (src/ai/voices.js, src/ai/chronicler.js). A window shows no lone cross
  (docs/martia/RULINGS.md R35); a brace is a chevron, never a cross. What main brought in the merge (2026-12-16) was
  held to it too, and what that sweep missed is taken out once found, but in the university, whose teaching and
  scenery wait on the owner (below): the gold cross on Lady Basilia's great chair (main's hall.js, "her flame") is a
  gold flame since 2026-12-17 (docs/martia/RULINGS.md R48; hall.node.mjs fails an upright crossed by a bar). Left as
  they were, the owner to say: the university's teaching (its Religious Studies, and about 80 passing mentions and the
  campanile) and its world-culture scenery, with what R48's sweep found on main's peaks (gold crosses on Manytongues'
  three onion domes, languages.js `russianFront`; the torii exhibit's "sacred place" and "shrine"; law.js's "Roman
  goddess"); kept as plain: the crowning bells, Sir Warin's arming stand, the pell, the candle icon, the vow candle,
  the straw figures whose arms cross their stakes (Lady Basilia's and Elder Oswin's), and the sports peak's green
  first-aid banner with its white cross and the peaks' cross-pattern flags (not religious marks); and the Chronicle
  entries the game's AI wrote before the rule (a few name a church or Hollin Cross: re-told, hidden or kept as the
  record is the owner's call).

## Noted decisions (simplest reasonable choices where spec was ambiguous)
- Daily/weekly rollover is detected on page load (sessions are short; no mid-session midnight handling).
- Dates use the player's local timezone; weeks start Monday local.
- Weekly bounty also asks which stat to train on completion (spec implied stat-selection for completions generally).
- Epic progress updates are appended to history (type "epic") so the future Chronicler can see the arc.
- Player position is not persisted; each session starts at the hovel.
- While a UI panel is open, the whole sim pauses except ambient visuals (campfire), not just input.
- Slow passive HP regen out of combat (no items exist in v1, so this is the "way back").
- Added /src/combat directory beyond the five spec'd folders to keep enemy logic out of /scene.
- The Tome's Chronicle section lists every recorded deed from history (newest first, scrollable) —
  a plain-prose preview of what the v2 Chronicler will narrate.
- The settings (Esc; the Tome until 2026-12-02) offer save backup ("The Scribe"): download the save as JSON; restore validates the file,
  stashes the replaced save at `crownbound_save_prev`, writes the copy, and reloads the page so the
  standard load/migrate/rollover path vets it like any stored save.
- Controls: Space jumps (grounded gravity arc, no double-jump, free — stamina blocks combat only);
  dodge-roll is double-tap of a movement key, rolling in that key's camera-relative direction;
  hold C to crouch (visual stance + slower walk, no stealth effect — Ctrl was rejected because
  Ctrl+W closes the browser tab); M opens the Map of the Kingdom; E is the one interact key — tome, cot, the hovel
  door all use it, nearest target wins, and with nothing near it does nothing (for an afternoon, 2026-12-12, it opened the journal, as J did; the journal is the Esc panel's Journal tab now) (a separate F-for-doors binding was tried and consolidated
  away). None work while a UI panel is open. Esc opens the settings (see "The Settings").
- No mouse needed (2026-11-16, the owner: "Make it easier to play crowbound on a labtop if you
  dont have a mouse"). The keys do everything the mouse does: ← → turn the camera, ↑ ↓ tilt it
  (↑ looks up, as the mouse pushed forward does), − and = zoom, F swings (the mouse's click
  still does). The arrows were free — they only ever took the pointer lock — so WASD stays the
  walk and the arrows are the right hand's "mouse"; W with ← or → walks a curve. Speeds are
  `CONFIG.keyLook` at the Steady feel, scaled by the Tome's feel (`lookScale()`, prefs.js); each
  axis eases up and down over ~0.1s so a tap nudges. A press let go before any frame saw it is
  kept for one step (`held` in camera.js: `seen` / `up`), so a quick tap always moves the view
  however slow the frames are. − and = are known by their character too (`LOOK_CHARS`), so
  layouts that put them elsewhere still zoom. A panel or a text box takes the keys and
  stops the eye dead. Two things fixed on the way: the showcase orbit only stopped on a mouse
  movement, so a keyboard player's view drifted round forever — now the first movement or look
  key stops it; and a touchpad's two-finger glide (dozens of tiny wheel turns) leapt the zoom
  end to end — the wheel now zooms by how far it turned (a mouse notch is still one 0.7 step),
  and a pinch (a wheel with Ctrl) zooms the camera instead of the page. Ctrl is still no game
  key (Ctrl+W). The Tome's "Reins" now say they set mouse, touchpad and arrow keys alike.
- Hovel interior (post-v1 "Hearth & Home"): same footprint, walls became hollow shell + furniture;
  the hovel must stay unrotated (rotY 0) — its colliders are axis-aligned rects (collision system
  supports circles + AABBs only). Interior floor is the terrain itself with a packed-earth dirt
  patch painted under the footprint. The hearth adds the scene's one extra light (PointLight,
  no shadows, tight falloff) — still within the perf budget. Indoor camera: orbit distance clamps
  to ~1.8 and stays under ceilY while the player is inside the room bounds.
- (Gone since The Journal, 2026-12-12: the cot's bedtime and its Well-Rested rules — `evaluateSleep`,
  `applySleepReward`. The sleep plan's rules are src/state/sleep.js, pure, for the same reason.)
  Sleeping always heals fully.
- Sleeping plays a tuck-in animation (player mode 'sleep': glide to the cot, lie back on the
  pillow, breathe; the stick is hidden while lying) before the 0.7s fade — full timeline ~2.6s,
  timed in main.js `sleepAtCot()`. `respawn()` is the universal way out of the sleep pose.
- The Treasury lives at the Exchequer — an open-fronted money-changer's booth by the path at
  (6.5, 3), counter toward the road (E at the counting table opens the Treasury panel). Checkered
  counting cloth, scales, coffer; the clerk behind it is mute scenery with a breathing sway
  (world.exchequer.update) and is a natural v2 NPC candidate. Since The Clerk Goes Home
  (2026-11-30) he walks home to the wayside house at dusk and back in the morning; the
  Treasury still opens at the counter at any hour. The Tome's Wealth section shows
  coins only. Data model unchanged. (Lived briefly at the hovel's chest before getting its own
  building the same week.)
- The Village Charter (post by the path at (1.2, 0.4), E → guide panel) was the in-game rule
  sheet until 2026-12-02; the post is gone and the sheet is How to Play in the settings (Esc,
  src/ui/rules.js — see "The Settings"). Wherever an older entry here says "the Charter tells of
  it", read How to Play. All numbers on it — rewards, stamina costs, streak tiers, rank ladder,
  sleep clock — are read from config.js at render time so re-tuning can never leave it stale;
  only the prose in src/ui/rules.js is fixed. The Chapman section renders only while
  CONFIG.shop exists. (Companion out-of-game doc: CROWNBOUND-Guide.docx, built by
  `npm run guide` from the same config — see "The Guide Caught Up" in Build status.)
- The chapman's cart was pulled forward from v3 at the owner's request (2026-07-03), in mute
  form: the chapman and mule are scenery (breath/nod/tail sways via world.cart.update) until v2
  gives them dialogue. Stock rotation from the original pitch is deferred until the catalogue
  outgrows one cart-load — all nine items show every day. (Since The Turning Stock, 2026-12-02,
  it has: her stock turns over day by day.) (Market days, fixed per load, are
  gone since The Chapwoman's Hours: the chapman is a chapwoman and keeps daily hours.)
- The wares have pictures (2026-11-16, the owner: "Add pictures of each item in the chapman's
  cart"). Each shop row shows a 60px ink-and-wash drawing beside its name — the Map's style, an
  SVG string from `warePicture(id)` in src/ui/wares.js, no image file. The washes are the
  colours the item wears in the 3D world (the cudgel's dark oak, the rug's madder and gold, the
  oxblood door), so the picture matches what turns up in the hand or the hovel. A ware above
  the player's rank is shown faded. The pictures carry no ids or gradients (nine share one
  page). A new item in `shop.items` still sells without a picture (warePicture returns '');
  give it one by adding a drawing to `PICTURES` under its id. The Chest panel shows them too
  (asked for the same day): each weapon row (the stick has its own drawing, as it is never
  sold) and the larder's loaf, faded when the larder is empty.
- Each ware reads more (2026-11-16, the owner: "a description of the item and how they can use
  it in the game and how it benefits them … something they can click and read more of").
  Clicking a ware's picture, or the "Read more ▾" after its flavor line, unfolds a box under
  its row: a large picture, a line of what it is, "How to use it" and "What it does for thee".
  Same in the Chest, where the cart's talk of buying (the Squire gate, "goes straight to thy
  hand") is left out. The prose is `LORE` in wares.js; like the Charter, every number in it
  (damage, reach, blows to fell a rat, stamina per swing, larder cap, max HP, the rank gate)
  is read from config.js as it is shown. Every comfort says plainly it earns no XP, streak or
  stamina — the sacred rule, told at the point of sale. Unfolded boxes stay open across a
  purchase or a swap (panels.js `openWares`) and all fold when the panel closes. A new item
  without a `LORE` entry still sells — its picture is just not a button.
- The miller lives in his granary yard, home post (9.0, 9.3) — the rat bounty's flavor text made
  flesh. Third mute villager, v2 NPC candidate alongside the clerk and chapman. E opens no panel:
  it toasts a one-line tally of today's ratsKilled (`millerGreeting()` in main.js).
- The Miller's Introduction (2026-11-28), the owner: "Add an introduction for the miller when
  you first meet him in the game." The first time the player ever comes within the miller's
  notice (4 units — `MEET_RANGE`, main.js `stepMeeting`), the miller stops him and says who he
  is, the bounty on the rats, the wage on his strip, and that his coin is only coin (the sacred
  rule, told by the man who pays). It began as a card (a panel with his likeness in SVG); on
  2026-12-01 the owner asked "have the miller actually talk to you instead of the text pop up",
  and it is now a TALK in the folk's speech box (ui/talk.js). What a future session must know:
  - His words are src/folk/millerTalk.js `introduce(t)`: a script like the folk's, in his own
    thee-and-thou voice (as the card had it), with three choices of reply (who he is / word
    travels; where are the rats / I'll take that; what would I do / what does it pay) that
    change a line or two, never what he tells. Every number is read from config.js as it is
    said; lines ≤ ~118 letters. He knows the player's name if someone has it (Mabel's word, if
    she met him). He asks for nothing and pays nothing. After it, a toast: E beside him for
    the tally, the Map (M) for the strip — the card's old footer. The box calls him "The miller".
  - main.js `meetMiller()` stages it as `visit()` stages a neighbour's talk: `visiting` (so the
    keys, the camera's isUiOpen, the console's busy all wait), he steps to a guest's distance
    (1.7–2.4), the eye comes round on the side away from the granary (`frameTalk`), the miller
    stands and turns his body to him (`world.miller.attend(p)` → makeStroll's `attend`: while
    set his rounds and errands simply wait), nods, and his head works while his lines are said
    (makeAlive's `speaking(on)`, `nod()`). All is put back after; the keys 280 ms late.
  - Once a save: `met.miller` (state.js `hasMet` / `meet`), set as the talk BEGINS — a talk left
    with Esc is still an introduction made. Absent = not met, so an older save is introduced once.
  - It waits its turn: only while he is `atLeisure()` (keys his, on his feet, mode `normal`, not
    airborne, not hauling the plough), never under a panel, across another talk, on the walk
    home spent, abed or over the opening. Come near at such a moment and it is said as soon as
    he is free.
  - His passing wave ("The miller raises a floury hand.") is left out on the visit he introduces
    himself, and is his greeting on every load after. E beside him is unchanged — the tally.
  - `?intro=0` leaves the introduction out along with the opening and the cold fire
    (`introductions`, main.js): the smoke suite's other scenarios stand in his yard on blank
    saves. Only `miller` (and `intro`) load without it.
  - The test world is introduced on its own save; `reset miller` there forgets the meeting.
  - Found on the way (2026-11-28) and fixed: his E-prompt never did follow him on his rounds
    (world.js listed a fixed copy of `millerSpot`); the list now holds `millerSpot` itself.
  - Not in the Charter (it is not a rule). CROWNBOUND-Guide.docx tells it in the tour.
- The miller walks his rounds (makeStroll in alive.js): post → yard's west corner → south corner,
  fixed waypoints pre-cleared of colliders (scatter is seeded RNG, so cleared once = cleared
  forever), pausing 6–14s to work at each. He stops walking while the player is within notice
  range (company on the rounds), his collision circle and E-prompt follow him (mutated live via
  onMove), and his sack + fork stay planted at the post (separate `props` group). Smoke tests
  that need him must stand relative to `miller.at()`, not his layout spot.
- The Miller's Night (2026-11-30), the owner: "make the miller go into his shed at night to
  sleep." He had no shed, so one was built: a plank hut on a stone footing in the grass behind
  his granary (LAYOUT.millerShed, (15.8, 7.0), door on its own +x toward the yard), thatched
  like the granary, a straw pallet and a blanket within. Its form and his hours were left to
  Claude. What a future session must know:
  - His hours are `CONFIG.miller` (`up` 6, `abed` 21) by `skyClock` — so `?hour=` and the test
    world's moved clock move him. `millerAbed(date)` (millerday.js) is pure; the suite tests it.
    `?miller=in|out` pins him (`world.miller.night.pin('in' | 'out' | null)` in a page).
  - The night is a controller over his stroll (`createMillerNight`), never a second walker: the
    stroll gained ERRANDS (alive.js) — a path walked in turn without stopping to work, then a
    callback; `hold` stands him where an errand left him; `rejoin(i)` puts him back on his
    rounds at waypoint i; `setHidden` takes him out of the scene's sight. Company still stops
    him on an errand as on his rounds.
  - The walk, both ways, goes by the yard's south corner (`waypoints[2]`): straight from his
    post to the shed passes through the granary's staddle corner. At the shed he waits a pace
    out and to the +z side (`ASIDE`) while the door swings OUT (it is hung on the -z jamb and
    sweeps the ground before the doorway), goes in through `MOUTH` to `BED`, turns, pulls it
    shut, and is hidden once it is shut. Morning is the reverse: shown, door open, out to
    `ASIDE`, the door pulled to behind him as he goes, back to the south corner and his rounds.
    A clock change mid-walk waits till that walk is done.
  - A load in the night finds him already abed (`settle(true)`): no walk to bed on every load.
  - Abed: makeAlive notices nothing (no nod, no wave — `stroll.hidden()`), his introduction
    waits for morning (main.js `stepMeeting`), and his prompt, which still follows him, reads
    "the miller’s shed" — E there toasts his snoring (`millerGreeting`). The rat bounty and the
    strip's wage are paid as before, abed or not (they are toasts, not him).
  - The shed is solid (one turned rect, world.js) and nobody goes in but him. The ground under
    it is painted bare (terrain.js) and the meadow is weeded from it AFTER the draw (`shedGap`
    in flora.js `built`) — never added to `dirtPatches` or `keepClear`, which the flora reads
    while it draws its random numbers and would re-roll the meadow. The door creaks and shuts
    by `sfx`, as loud as it is near. The Map draws it (`shed`) with its hours.
  - Charter ("Arms & the Yard") and CROWNBOUND-Guide.docx (rebuilt) give his hours. Smoke
    scenario `shed`.
- The Sage (2026-07-04): AI names the virtue of a completed deed, replacing the manual
  four-button pick when appointed. (Since The Calendar, 2026-12-02, a DAILY deed is named when it
  is set, not when it is done, and every judgment is held to the owner's cost limit — see there.
  What follows still holds for the weekly bounty and the monthly campaign.) His verdict is FINAL (auto-completes the quest with a toast);
  the manual picker is every failure's fallback — no key, network trouble, a timeout
  (CONFIG.sage.timeoutMs), refusal, or an off-list answer all resolve to the picker, so the game
  never blocks on the network. A "Choose thyself" button cancels a pending judgment (stale verdicts are orphaned
  by a sequence guard, incl. on panel close). The key was granted/dismissed in the settings (the Tome
  until 2026-12-02), stored in its own localStorage slot OUTSIDE the save — a Scribe export could never
  leak it. (Since The Sage's House, 2026-12-03, there is no key in the browser at all: the game's
  server holds it.) First Anthropic API integration (v2 groundwork pulled forward). The sage smoke
  scenario stubs window.fetch with canned Claude responses — wiring tested without tokens.
- The Breath of Life (2026-07-04): all three villagers run on `makeAlive()` (src/scene/alive.js) —
  layered breathing (amplitude ~3× the old sway, phase/tempo seeded from position so the village
  never breathes in unison), a head that turns to watch the player within 4 units (clamped ±0.7 rad,
  eased, drifts back to the work), random arm fidgets every 6–14s (gesture `apply(k)` fns with
  `apply(0)` = exact rest pose), and a once-per-load greet: head nod + a toast wired in main.js
  (`onGreet` — the clerk's line changes when a reckoning is owed). Each head is its own pivot
  group and gained a nose (plus cap brim / hood lip) because a bare sphere-and-cylinder head
  turns invisibly. update(dt, playerPos) — main.js passes player.pos. All group rotations on
  existing meshes; gesture sfx deliberately omitted (reusing reward chimes would read as income).
- The Day Book (2026-11-21), the owner: "it is november and it is talking about income and
  spending from the last month october… it should just be a daily tracker and then it will
  keep track for you so you dont have to remember". The Treasury no longer asks for figures
  at month's end. What a future session must know (it supersedes the reckoning form and
  "lay in coin" described under The Reckoning and The Coffer below; verdicts, goals, the
  pledge and the Goal's Prize are unchanged):
  - The day book is `treasury.log`. The "Today" card has three buttons — Money in, Money
    out, Into savings — each an amount and an optional note (`logMoney(kind, amount, note)`).
    Into savings grows `current` at once (the coffer and pledge meter fill). Each entry has
    a × to strike it out (`unlogMoney(index)`, undoing what it did to the savings). Recount
    (`recount(n)`) sets the savings and logs the difference as a 'fix' entry, so the month it
    happened in carries it. `setTreasury` is now only the opening questions' raw setter.
    `layIn(n)` remains as `logMoney('save', n)`.
  - The clerk closes months himself: `closeMonths()` runs in `rollover()` on every load and
    turns each finished month (after the last roll; on a ledger with no rolls, from the first
    month with an entry) into a roll from its entries — earned/spent only if both kinds were
    entered (so a month with only spending isn't always "bled"), saved, and counted = today's
    savings less the save/fix entries of later months. A month with no entries is
    'unreckoned'. Its entries then leave the log. Goals fall only here (the typo rule
    stands), at most one per close; the conquest's toasts and the XP come as boot messages.
    `reckoningDue` and `fileReckoning` are gone; `monthTally(month)`, `monthsToClose`,
    `loggedToday` are new. The clerk's greeting asks "Any coin come or gone today?" until
    something is entered that day.
  - v12→v13 turns each `laid[month]` into one 'save' entry dated that month's 1st (note
    "laid in") and drops `laid`.
  - Earlier days of this month are in an "Earlier in <Month>" fold, grouped by day.
  - Smoke hooks: `data-log-open="in|out|save"`, `data-log-amount`, `data-log-note`,
    `data-log-set`, `data-unlog`, `data-sums`, plus the old `data-count-*`, `data-s-*`,
    `data-t-*`, `data-w-*`.
- The Reckoning (2026-07-03): the Treasury is a monthly statement of the player's real money — a
  virtual summarized spreadsheet that never pays coins and pays XP for ONE thing only: a goal
  won (see The Goal's Prize, Build status); otherwise quests reward the deed of saving and the
  roll only records the fact. Two figures are needed per month (laid in
  the hoard, hoard counted true — the last reconciles `current`); earned and spent are optional
  since The Coffer (below), and kept and keep-rate are derived when they are given. The verdict
  judges laid-in against the standing `pledge` (fat ≥ pledge; else held / bled by earned − spent
  when given, by whether the savings fell since the last reckoning when not), thresholds
  pledge-relative, not config numbers. Goals are cumulative
  summits: named, climbed by month, archived to `conquered` on conquest — which fires ONLY at a
  filing (`fileReckoning`), never from goal edits, so a typo can't take a summit. Skipped months
  are backfilled as `unreckoned` rolls at the next filing, sleep-ledger style. One roll per
  month, ever (`reckoningDue` guards). Pure fns `judgeReckoning`/`reckoningDue` exported for the
  smoke suite. Panel shows the last 12 rolls; the full log is kept for the v2 Chronicler.
- The Coffer (2026-11-16): the Treasury rebuilt to be used, at the owner's word ("it seems
  confusing and overwhelming… more fun to use and more pleasant to look at while keeping the
  idea in mind to have a positive impact on the user's actual life" — the changes were left to
  Claude). What a future session must know:
  - The panel is its own file, src/ui/treasury.js (panels.js calls `renderTreasury(body)` and
    `resetTreasury()` on close). One screen, one job: a coffer drawn in code that heaps with
    coin by % of the goal, the savings in large numerals, a track with wax-dotted quarter
    marks and the pace ("about N months at the pledge — around Mon ’YY"), this month's pledge
    meter — then ONE clerk's card (the three opening questions, or the reckoning owed, or the
    next goal to name, or last month's seal and what to do next). Months past, goals won, the
    plan and the how-to are `<details>` folds, shut until asked for.
  - Lay in coin (`layIn(amount)`, state.js): the between-months action. The player moves real
    money into savings and says so — `current` grows at once and `laid[thisMonth]` remembers
    it. That is what makes the Treasury answer the deed on the day it is done instead of once
    a month. It never wins a goal (only a filed reckoning does — the typo rule stands) and
    pays nothing. "Recount" is the correction (`setTreasury`): it moves `current`, not `laid`.
  - The reckoning asks two figures: put into savings (pre-filled from `laid[dueMonth]`) and
    savings now (pre-filled; it follows what is typed beyond the coin already laid in, until
    typed over — so nothing is counted twice). Income and spending sit in a fold, given
    together or not at all. This was the friction that kept the ledger unused: a balance can
    be read off a bank app, a month's spending has to be added up.
  - Verdicts are wax seals with a mark each — risen (fat), level (held), fallen (bled), an
    empty ring (unreckoned) — so the verdict never rests on colour alone. Plain meanings
    everywhere: pledge kept / no ground lost / ground lost. A bled month is answered with a
    next step (cut one cost, post it as a quest), never a scolding.
  - An untouched ledger (no rolls, no conquests, nothing saved, no pledge, no name) opens on
    three questions, one at a time. What the goal is for is TYPED by the player and required
    (2026-11-28, the owner: "have the user type what they are saving for") — the preset chips
    are gone, and Next / "Raise the goal" refuse a blank name. The name is what marks a ledger
    as opened.
  - Inputs are never focused when the panel opens (the E that opened it would be typed into
    the box) — only after a click inside it. Esc closes the panel from inside a box.
  - The `data-*` hooks the smoke suite drives (`data-w-*` the questions, `data-lay-*`,
    `data-count-*`, `data-r-*` the reckoning, `data-s-*` the next goal, `data-t-*` the plan)
    are the panel's contract with scripts/smoke.mjs.
- The Renovation (2026-11-13): the whole 3D look rebuilt inside the same art rules. What a
  future session must know:
  - Static batching. Every prop is still assembled from mesh() pieces; the builder then calls
    `bake(group)` (meshUtils), which folds each Group's plain meshes into ONE vertex-coloured
    mesh (two if some skip shadows). Child Groups bake separately and keep their transforms —
    so anything the game moves, hides or re-materials must be its own Group or be made with
    `keep: true` (the weapon, the door paint). Invisible meshes and non-Lambert materials are
    left alone. Village views fell from ~285 draw calls to ~100 while showing far more.
  - The legacy scatter stream. The original 42 trees + 16 rocks come from `legacyLayout()` in
    scatter.js, which draws from rng(1337) in exactly the old order (it even burns the values
    the old trees used). Their 57 colliders were checked identical to before the renovation.
    New trees (4 hand-set, 46 in the outer ring) use their own streams and are appended after.
    Never reorder or add a draw inside legacyLayout — the miller's rounds depend on it.
  - Flora never collides. Grass, flowers, ferns and bushes are collider-less by design;
    keepClear() in flora.js lists the ground they must leave bare — add new structures there.
    Two colliders did arrive, for new props that would otherwise be walked through: the
    hovel's water butt and woodpile (HOVEL.barrel / HOVEL.woodpile).
  - The drawn land vs the walked land. terrainHeight() is unchanged and still the only height
    gameplay uses. landHeight() adds hills and far mountains beyond radius 92 (the player is
    held to 78); surfaceHeight() reads the actual coarse facet out there, so far trees sit on
    the ground. The mesh is jittered one-unit cells to ±86, then growing cells out to ~±476.
  - Grass is MERGED per 36-unit ground square, not instanced: InstancedMesh was the slowest
    thing in SwiftShader (the headless tests) and no faster on a real GPU. Blades are lit with
    a constant up-normal on both faces (wind.js `upNormals`), so they shade like the ground.
  - The sky rides the camera with depth off, so camera.far (1000) only has to reach the
    mountains. Fog runs 45→560 (a pale blue haze by day); the far hills are just fogged
    terrain. Clouds are a hand-shaded unlit mesh turning slowly about the valley. (Colours
    and light now follow the hour — see The Turning Sky.)
  - Tone mapping is Neutral (was ACES): the palette's hues survive as painted (since The Lighting Pass a grade
    is laid in after it — grade.js). Light is a cool
    sky / warm ground hemisphere plus the one shadow-casting sun; the shadow box (±40) follows
    the player in whole-texel steps (`followShadow`), so shadows exist wherever he walks and
    don't shimmer.
  - The game loop sub-steps: a slow frame is simulated as several ≤50ms slices (cap 0.5s), so
    the sim keeps real time at any frame rate. That is what keeps the smoke suite's fixed
    waits honest now that software-rendered headless Chrome runs ~9fps (it was ~24).
  - Pixel governor (main.js `governPixels`): under ~45fps for two straight seconds → the pixel
    ratio steps down, never below 1 and never back up. A safety net for weak hi-DPI machines.
  - Glow without post-processing: additive billboards (sprites.glowSprite) at the fire, hearth,
    lantern and sun, and a CSS #vignette over the canvas. No EffectComposer — it would cost
    MSAA and frame time for little.
  - Measured on this machine's Intel integrated GPU (headless hardware-accelerated Chrome,
    whole frame, each frame forced to finish): old 7.6ms → new 8.6ms at 1080p, 10.8 → 12.0ms
    at 2880×1620 — 60fps needs under 16.6. ~250–280k triangles, 40–106 draw calls.

- The Living Body (2026-11-14): the player got weight and a body that shows it. Asked for by
  the owner ("realistic animations and physics"). No rule, reward or save changed, and the
  numbers the game is balanced on are where they were: walk/sprint/crouch speeds, the leap's
  height (~0.8), the roll's reach (~4.05), the swing's length and the moment it lands (55%).
  What a future session must know:
  - Who owns what. player.js decides what he is doing and where he is; playerAnim.js decides
    how that looks and is the ONLY thing that turns the rig's joints (sleep included — player.js
    just sets `lie01`/`restY`). playerMesh.js exports `RIG`, the bone lengths and joint heights
    both files measure from: move a joint, move its number.
  - The rig. roller (waist) → hips (pelvis) → legs [thigh → shin → foot] and chest (spine at
    the belt) → arms [upper → fore] and head; the stick hangs from a `grip` pivot in the fist
    of arm 1. Sides are 0 (-x) and 1 (+x, the stick hand). ~6 more draw calls than the old
    one-piece limbs. `mesh.roller.rotation.x` is still the lie-down angle the house smoke reads.
  - The stick lies across the fist (2026-11-16, the owner: "hold the stick more realistically").
    It used to run on down the line of the forearm, its butt buried in the wrist. Now a fixed
    `hold` Group turns it `RIG.hold` (1.3 rad, a little short of square) out of the thumb
    side, held near its butt in a leather wrap, with knuckles and a thumb on the stick fist.
    `pose.grip` is the WRIST — 0 straight, cocked back / snapped through within `WRIST`
    (playerMesh.js) — and `pose.twist` turns the forearm about its length first (grip pivot
    order YXZ): 0 thumb forward/up for the chop's hammer blow, about -1.4 palm down for the
    backhand, +1.4 palm up for the sweep, so the level cuts lay the stick flat and whip it
    through tip-last. Walking it is carried pointing down ahead, coming up level in a run.
    Looks only — reach, arc, damage and hit timing are unchanged. The sickle still runs
    down the forearm's line (it hangs on `grip`, not `hold`, with no wrist clamp).
  - The hoe is worked two-handed (2026-11-16, the owner: "make the hoe use the same realistic
    grip"). It hangs on `hold` like the stick, gripped a quarter of the way down the shaft
    (`RIG.hoeDrop`), and the off hand takes the shaft above it (`RIG.hoeOffHand`, negative =
    up toward the end). That hand is SOLVED, not posed: playerAnim.js `graspShaft()` finds
    the spot on the shaft in the chest's frame each step and turns arm 0 onto it — elbow
    from the distance, shoulder as a whole rotation (quaternion, the upper arm's own twist
    included, which no pose channel has) with the elbow hanging toward `ELBOW_POLE`. It is
    blended in by `wGrasp` while working with the hoe out (till and tend), so the hand
    reaches for the shaft and lets go. The arms are short for the shoulders' width, so both
    hands only meet near his middle: HOE_UP/HOE_DOWN bring the hoe hand across (spread1
    -1.1/-0.8) — found by a search for blade-in-the-earth-ahead with the shaft in reach —
    and the off arm's channels in those poses are only the blend's far end.
  - Legs are solved, not swung. Each foot is given a place to be and a two-bone solve bends
    the knee to put it there — on the ground (targets in the figure's ground frame, carried
    into the pelvis's frame each step) or off it (targets from the hip, for the leap, the roll
    and the cot), blended by how far the feet have left the ground. So crouching, landing and
    hills fold the legs with no pose of their own. Feet tilt to the slope under them
    (`player.slope`, felt once per step).
  - The stride is built so planted feet don't skate: a foot on the ground is carried back at
    the body's own pace, as far as the leg can reach. The legs are short for his speeds, so
    cadence is quick and a run is mostly flight; what reach can't cover is the ~10% of skate
    the `body` smoke scenario allows for (it was ~50% before).
  - Layers and springs. The standing/striding pose has the leap, roll, swing and sleep laid
    over it by eased weights; arms, chest and head then pass through springs (follow-through),
    stiffened during a swing. The swing's pose lands at 50% so that, a few hundredths late
    through the springs, the blow arrives as the hit is counted. Separate springs carry the
    lean from speeding up/slowing, the bank of a turn, the landing's sink and the reel from
    a bite. All springs use an exact step — steady at the loop's 50ms slices.
  - Physics (CONFIG.player): speed is gathered at `accel` and shed at `brake` (a stop slides
    a step, a hard turn is carved); mid-leap the keys only nudge (`airAccel`); a wall takes
    away the speed that ran into it (he slides along it, stands against it); a climb costs
    pace and a descent lends a little (`climbDrag`/`descentGain`); Space loads the knees for
    `jumpWindup` before the feet leave; a touchdown keeps `landKeep` of the pace; the roll
    dives in fast and tumbles out slow around the same average `dodgeSpeed`.
  - He faces where he is steered, not where he is moving: a rat's bite shoves him back still
    facing the rat (velocity-facing used to spin him away from it).
  - Three swings (2026-11-15, the owner: "make the stick hit more than just one animation"):
    the chop, a backhand whipped out level to the stick side, and a sweep scythed back across.
    A swing begun within `CONFIG.player.comboWindow` (0.9s) of the last chains to the next
    kind (`player.swing`: 0 → 1 → 2 → 0); a pause starts over with the chop. Looks only —
    cost, reach, arc, damage and the 55% hit moment are the same for all three. Each is three
    held poses in playerAnim.js (`SWINGS`); a fourth is one more row there and a bigger modulus
    in player.js `startAttack`.
  - Footfalls and landings are heard (2026-11-15, asked for by the owner). The animator knows
    when a foot comes down (the stride's phase crossing 0 or ½) and calls `player.onFootstep(weight)`
    — never while standing, airborne, rolling or abed; a touchdown calls `player.onLand(speed)`.
    main.js wires both to `sfx.step` / `sfx.land` (audio.js): synthesized like every other
    sound, pitched a little differently each step, quieter crouched and louder sprinting.

- The Virtues Renamed (2026-11-15), at the owner's request: Strength became Athleticism and
  Agility made way for Intelligence. The save keys changed with the names (`str`→`ath`,
  `agi`→`int`) so the code never says one thing and shows another. Athleticism takes Strength's level;
  old history deeds tagged `str` OR `agi` both become `ath` (lifting and tennis are athletic
  under the new names), so the Tome and the Chronicler never call an old tennis match
  Intelligence. The smoke suite's old-version seeds still carry `str`/`agi` on purpose — they
  are what exercises the migration. Two things the owner corrected the same day (do not undo):
  - Intelligence begins at level 1. v10 first seated it at Agility's old level to spare the
    rank; the owner wanted a new virtue to start like any other, so v10→v11 resets it to
    level 1 / 0 XP and recounts `rank`. Agility's levels are gone for good.
  - Wisdom is LEARNING, Intelligence is CONDUCT. The Sage's prompt gives Wisdom the study,
    coursework, reading, writing and coding (what Wisdom always held), and Intelligence the
    planning, strategy, discipline, judgment and personal finance. The first draft had these
    the other way round (the tabletop-RPG convention) and the owner reversed it.

- The Miller's Strip (2026-11-15): the farming job, asked for by the owner ("Add a Farming
  Job"), who chose a crop that grows across real days over flat daily chores, and coins only
  over coins plus Athleticism. What a future session must know:
  - The rules are three functions in state.js, all taking `now` so the smoke suite can pin
    the clock: `farmJob()` (today's job, or null once it is done), `farmRowLooks()` (what each
    ridge looks like) and `workFarmRow(row)` (work one ridge; pays when the last one lands).
    The `FARM_LOOKS` table there is the whole crop: per job, how a ridge looks once it has had
    that job, while it waits after a night, and while it waits on the day the last job ended.
  - field.js only draws. It knows seven looks (stubble, furrow, sown, weedy, tended, ripe,
    stook) and `draw(looks)` rebuilds the whole strip as two meshes — the earth (a faceted
    heightfield bed with ridges, plus the sheaves) and what grows (blades under the wind
    shader). main.js redraws on the save's 'farm' change. Each ridge-and-look has its own
    seeded stream, so working one ridge never reshuffles its neighbours.
  - The strip is turned on the map (rotY 0.6) and built in world coordinates, as the wind
    shader needs. Anything that asks about it works in field coordinates (u along the ridges,
    v across) through layout.js: `fieldToWorld`, `worldToField`, `fieldGap`, `FIELD`.
  - The meadow was NOT re-rolled. Flora draws its random numbers exactly as before and the
    strip is weeded out afterwards (`ploughed()` in flora.js); the bare earth under it is
    painted in terrain.js `groundColor`, deliberately not in `dirtAmount` (flora reads that
    mid-draw). Adding the field to keepClear() or dirtAmount would move every tuft and flower.
  - One interactable, `field.spot`, re-aimed every step by main.js `aimFieldSpot` at the
    nearest ridge that still wants today's job (any ridge once the job is done — E then only
    says what the strip is waiting on). No prompt shows while he is working.
  - Player mode `work`: he walks a line along the ridge (see "Worked along the ridge"
    below); `onWorkStroke` (sounds, the ridge worked up to the blow) and `onWorkDone`
    (main.js finishes the ridge) fire from player.js. The hoe and sickle are hidden Groups in the stick hand
    (`mesh.tools`); `takeUp()` swaps them for the stick, `stopWork()` puts it back — also on
    death and respawn. Poses are [drawn, struck] pairs in playerAnim.js (`WORK`): a fifth job
    is one more row there, one in `FARM_JOBS`/`FARM_LOOKS`, and a look if it needs one.
  - The miller himself is unchanged — still mute, his E still tallies rats. "The miller
    pays" is flavor, as with the bounty. No panel, no HUD element: toasts only.
  - Bigger, farther, more of a farm (same day, at the owner's word: "4 times the size, look
    more realistic and farther away from the village"). It began as 5 ridges × 6.4 at (11, -9)
    by the Quest Board; it is now 10 ridges × 12.8 at (27, 33), 43 units out and 27 from the
    granary (the rats roam to ~11, though the walk there passes their yard), on ground that
    rises ~1.5 across it, 11.8 from the nearest tree or boulder. A day's job is therefore ten
    ridges; the pay was left as it was.
  - The yard (field.js): a split-rail fence round a 1.3 headland with the gate standing open
    in the middle of the village-ward side, seed sacks inside it, a hayrick outside, the
    scarecrow on the far headland. The field is turned, so rails cannot be box colliders:
    each run of fence is a string of small circles (r 0.22 every 0.4) too close to pass —
    about 135 colliders, with the gate leaf, the rick and the scarecrow's stake. The only way
    in is the gate.
  - The cart track from the gate to the granary yard is paint only (`trackGap` in
    layout.js, drawn in terrain.js `groundColor`; flora thins its middle after the draw).
    It is not a dirtPatch, for the same reason the field is not.
  - The bed's edge is ragged on purpose (its outer ring of points is pushed out unevenly and
    sunk). What grows on a ridge under a look is built once and cached, and so are each
    ridge's stooks; a redraw costs a few ms after the first.
  - Twice the size and true to the year (2026-11-28, the owner: "make the farming look more
    realistic. and make the farm twice as big"). What a future session must know:
    - The ploughland doubled by making the ridges longer and broader (12.8 × 1.0 → 18.4 ×
      1.4, `LAYOUT.field`), NOT by adding ridges: a day's job is still ten ridges and the
      pay is unchanged (Claude's choice; 20 ridges a day was the other way). Same centre,
      same turn. The nearest tree now stands ~1.3 outside the fence at the far (-u) end.
      Broad ridges are the real thing: medieval ridge and furrow, the crown 0.26 up and the
      furrow between nearly at ground level.
    - Broadcast, not drilled: shoots, leaves and wheat are strewn across a ridge (`strew`,
      thickest on the crown, shorter toward the furrows), never set in lines. Only the
      stubble is in rows (the sickle's). Offsets are fractions of half a ridge (`HALF`), so
      `spacing` can be re-tuned without re-placing anything.
    - Each look has its realism: fresh furrows are lumpy (`ROUGH` per look, lit/shaded
      plough slices) and strewn with clods, some turned sod showing grass; sown ridges are
      harrowed fine, drying pale on the crown, small clods and a little seed; weeds come in
      three kinds (dock, thistle, charlock); tended shoots have arching leaves (`leaf`); the
      wheat is bearded and nods, a stretch of some ridges is laid flat by the wind, and
      poppies and cornflowers stand in it (cupped `bloom`s); stooks are three or four pairs
      of bound sheaves leaned head to head along the ridge; stubble has straw lying.
    - Clods, seed and straw lying are in the growth mesh with sway 0. That mesh is lit as if
      every face lay flat (upNormals), so clods carry their own hand shading against a fixed
      light (`SHADE_LIGHT`) — keep that if adding solid things to it.
    - Laid by outside the fence on the gate's other hand: a heavy wheeled plough (beam,
      coulter, share, mouldboard, handles) and a harrow leaned on the fence. The harrow is
      baked into the yard (`buildTools`, one circle collider); the plough has been its own
      Group since The Plough (below), because it is used.
    - Working throws things: `field.kick(kind, x, z, facing)` (a 64-puff pool in field.js,
      `field.update` from world.update) — earth and dust off the hoe, a fan of seed from the
      hand, chaff drifting off the sickle. main.js `onWorkStroke` calls it at the stroke's
      landing spot, a step ahead of him. Looks only.
    - Worked along the ridge, standing on it (2026-11-28, the owner's three bugs: "you
      just do it in one spot and the whole row goes down", "the hoe is invisable when you
      are using it at first", "you litterly just walk through the dirt instead of over it"):
      - A ridge is worked from one end to the other. E at a ridge: main.js `workTheField`
        picks the end (the one a begun ridge was begun from, else the nearer), walks him
        there (`walkRoute(..., { yields: true })` — a movement key calls the walk off) and
        starts `player.startWork(kind, from, to, facing)`. In work mode player.js walks
        him along that line at `CONFIG.farm.workPace` (a blow each `strokeTime`, his feet
        still as it lands and stepping on between), and a movement key, Space, C or a roll
        stops it (`onWorkStopped`). He walks the furrow side `FURROW_SIDE` (0.5) off the
        crown, on the side he stood, turned in toward it so the blow (`workReach` ahead)
        lands on the crown.
      - Each blow calls `workFarmStretch(row, end, k)` (state.js) with k = how far along
        the ridge it landed; `farm.part[row] = { end, k }` is saved, never shrinks, and
        refuses the other end while it stands. k ≥ 1 (onWorkDone) is `workFarmRow` — the
        ridge done, the job paid when it is the last. `farmRowParts()` gives the drawn
        stretches; field.js `draw(looks, parts)` shows the worked look up to the blow
        and the old look past it: each cached growth keeps the u of every triangle
        (`triU`) and is filtered by it, stooks are cached one by one with their u, and
        the earth takes a `lookOf(row, u)`. A redraw a blow (~every 0.5s).
      - He stands on the earth: `player.groundAt` (default terrainHeight) is set by
        main.js to terrainHeight + `field.riseAt(x, z)` — the crowns and furrows as drawn,
        ramped where a ridge changes partway and at its ends, the lumps left out. It is
        used for his feet, landings and the slope probes, so he rises over the ridges
        and his soles lie to their flanks. The camera's floor still reads terrainHeight.
      - The hoe was hidden in the old way twice over: he stood ~0.25 sunk in the ridge, so
        the blade struck out of sight, and from the usual camera behind him his body hid
        the rest. Now he stands on top, turned three-quarters to the ridge, and as each
        ridge begins the camera glides round to his side (`orbitCam.glideTo(facing + π −
        1.0, …, 0.9s)`). Any mouse movement or look key now cancels a glide (camera.js).
      - The `farm` smoke scenario checks a stretch partway (the crown up where worked,
        down where not), his feet on the earth, a movement key keeping and saving the
        stretch, E resuming from the same place, the tilled crown higher underfoot than
        its furrow, and on a pinned clock a stretch refused from the other end. It
        works the other nine ridges at `workPace` 9 to keep its time.
    - The seedlip (same day, the owner: "the stick is still invisable" — seen sowing,
      when the stick was put away and the hand cast seed from nothing): sowing now takes
      up `mesh.tools.seedlip`, a wicker seed basket carried at the left hip (on the
      chest, not a fist; `TOOL_FOR.sow`). It first had a shoulder strap — a straight
      brown band across his round chest, which the owner rightly read as "the stick is
      in his stomick"; the strap is gone, do not put one back as a straight box. The
      stick is still put away for all four jobs and back in hand when he stops.
    - About 5 draw calls. Triangles for the whole field in one look (yard included):
      stubble ~25k, furrow ~19k, sown ~17k, weedy ~27k, tended ~38k, ripe ~56k, stook ~51k
      (was ~20k in wheat). The village view measured ~290k in all with the fallow strip.
      The first stook draw takes ~90ms in SwiftShader (each ridge's sheaves built once).
  - The Plough (2026-11-28), the owner: "make it so you can use the plow". He left the how
    to Claude; what was chosen, and what a future session must know:
    - The plough is taken by its handles and goes where he goes. E at the handles
      (`field.plough.spot`, an interactable that moves with it) walks him behind them, turns
      him the way it points and puts both fists on them (`player.takeHaul(plough)` →
      `player.haul`). He then wheels it about himself, in at the gate and onto the strip; E
      at a ridge on a TILLING day ploughs that ridge; C sets the plough down anywhere, and so
      does E wherever no ridge wants it (`player.dropHaul()`). It may be taken up on any day
      and wheeled anywhere — only tilling has a use for it. The hoe still tills as before
      for a man with empty hands: the plough is the quicker way, not the only one (a ridge
      ~6s behind the plough, ~12s under the hoe; the whole job roughly a third less time once
      the bringing-round is counted). Same job, same wage, no XP, no stamina beyond the walk.
    - No oxen. A heavy wheeled plough wants a team; here he is his own (the comment in
      field.js says the oxen are out at grass). An ox team yoked and walking is the honest
      next step if the owner asks — it was left out as a build of its own.
    - With the plough in hand (player.js, mode `normal` with `player.haul` set) he steers
      like a cart: he turns toward where the keys point no faster than `CONFIG.farm.haulTurn`
      and walks on only as he lines up (`haulPace` × the walk); a direction more than ~125°
      behind him is drawn BACKWARD instead (S with the camera behind). No sprint, crouch,
      leap, roll, swing or sitting by the fire; the stick is put away (`takeUp('plough')`)
      and comes back when he lets go. Walking with it drains stamina as walking does. Spent
      for the day, death, the cot and `respawn` all let go of it first.
    - The plough collides while carried by two PROBES — circles ahead of him along his
      facing (`PLOUGH.probes`, field.js) put out of every collider each step, moving him by
      as much (`resolveHaul`; `resolveCollisions(colliders, p, radius)` now takes any
      circle). So a fence stops the wheels, and turning it into a wall shoves him off
      instead. Set down, it is three circle colliders along its length (`PLOUGH.rest`),
      moved to wherever it stands; in hand they are parked far off the map (x = 1e6).
    - Where it stands is `plough.stand` { x, z, facing } — the place and heading of the man
      who holds or last held it; `plough.place()` draws it from that (the axle's foot on the
      ground ahead of him, tipped to the ground between the wheels and the sole's heel, the
      handles raised a little when wheeled and borne down at work, the wheels turned by the
      ground covered) and gives `plough.hands`, the handles' ends in the world. NOT SAVED:
      every load finds it back by the gate.
    - His hands are solved onto the handles, as the off hand is onto the hoe: playerAnim.js
      `reachHandles()` carries `plough.hands` into the chest's frame and `solveArm(i, pole,
      w)` (the old graspShaft's solve, now for either arm) turns each arm onto its handle.
      He leans to it (`wHaul`, more with the share in the earth, `wPlough`) and STOOPS as
      far as the handles need (`stoop`, a slow servo on last step's reach — he walks the
      turned crown, a hand higher than the stubble the wheels run on).
    - Ploughing a ridge (main.js `ploughTheRidge`) is the same work mode with
      `startWork('till', from, to, facing, { plough: true })`: he walks the CROWN (the hoe
      walks the furrow beside it) at `ploughPace`, no blows, the earth counted turned every
      `ploughBeat` (each a `workFarmStretch` up to the share, `plough.reach` ahead of him —
      so `farm.part`, calling-off and resuming are the hoe's own rules, and a ridge begun
      with one tool can be finished with the other). Before the furrow there are two moves,
      because a plough 3.2 long cannot turn on a headland 1.3 wide: a walk out into the open
      field to bring it round (`walkRoute(..., { facing })` — a route may now end with a
      turn; `PLOUGH_ROOM` in from the start, and for the two outermost ridges a little
      inward of their line, clear of the side fence), then `backing`, the plough drawn
      backward to where the furrow begins. He starts `PLOUGH_HEAD` (0.6) out on the headland
      with the fence at his back, so the share first bites ~1.3 into the ridge, and stops
      with the wheels at the far fence, the share `PLOUGH_SHORT` (0.45) from the end: both
      stubs are counted with the ridge. Standing already on a ridge's line and turned down
      it (called off, then E), he goes straight on.
    - The prompts: "take the plough" at its handles (they win over a ridge underfoot within
      1.0, so a plough left on the strip can be taken up again); in hand, "plough this ridge
      (C sets the plough down)" within `PLOUGH_REACH` (2.6) of a ridge that wants tilling —
      only from inside the fence — else "leave the plough". A walk he was only asked to take
      (`yields`) is now given up after 2s stopped dead, so a way blocked never holds him.
    - The gate was thrown wider open for it (swing 1.25 → 2.75 rad): the leaf used to stand
      across the first ridge's crown, where the hoe's man slid past it and the plough could
      not. It stands on the headland now, back near the fence.
    - The test world's `tp plough` stands him at its handles, wherever it was left.
- The Setting (2026-11-15), the owner's choice: Crownbound takes place in **England, around
  1250** — the High Middle Ages. Everything new should fit that year: watermills and windmills,
  smiths, longbows and crossbows, chainmail, timber-and-thatch, silver pennies, hand-copied
  books are in; guns, printing, mechanical clocks, full plate armour, potatoes, coffee, tea
  and forks are not. Glass windows exist but are a luxury (hence the shop's price). The
  setting is a design guide ONLY — the owner does not want the period mentioned in the game
  (corrected the same day): no year, century or country in any in-game text or AI prompt.
  The Chronicler is told to name no year, century or country and to avoid those
  anachronisms; the Sage's prompt just says "medieval". The IM Fell font is later (1600s)
  but stays — the style, not the history. (The thee/thy voice that went with it is gone
  since Plain Speech, 2026-12-02: the game speaks plain modern English.)
- The Map of the Kingdom (2026-11-15), asked for by the owner ("Create a Kingdom map and add our
  village in it, keep the game boundaries the same for now"; the village's name was left to
  Claude). M opens and closes it (nothing while asleep, dead or under another panel; Esc also
  closes). No save change, no world change — the walkable world is exactly as it was. What a
  future session must know:
  - Names. The village is **Brackenley** ("the clearing among the bracken" — the flora has
    ferns), the kingdom **Aldermere**, the great lake at its heart **Lake Laney** (named by the
    owner, 2026-11-16; it was first "the Alder Mere"). All three live in `CONFIG.realm`; the
    Charter's key list reads the first two. Every other place name on the map
    (Kingsholt the royal seat, Martia, Saltmouth, Edricsford, Wendham, Coldbrook,
    Whitwold Hall, Fellgate — Hollin Cross, Edricminster and Whitwold Abbey until Martia,
    2026-12-07; the Grimfells, the Brackenwood, Blackmoor, the King's Chase, the
    Marches, the Whale's Road) is fixed art in map.js, with a hover note each. All fictional —
    the setting rule holds: no real country, year or century appears.
  - Two sheets. The realm (1000×700 SVG) is drawn once per load from seeded rng(1250) and
    cached; it is a picture only, no place on it can be visited. The village plan beside it is
    redrawn every time the map opens, from the game's own data: LAYOUT positions and turns, the
    path (`pathX`), the strip (`fieldToWorld`, each ridge coloured by today's `farmRowLooks`),
    the real trees and boulders (`world.mapMarks`, scatter's own arrays), the cart only while
    it stands on its pitch (`cart.present()`), the bounds (radius 78) — and the player as a red arrow along `player.facing`.
    Three zooms (two until The Neighbours): The Green (the village's heart), The Village
    (every neighbour's house) and The Bounds (all the walkable land); the first open picks
    by where he stands, then the choice holds for the session.
  - North. The plan is drawn north-up with the world turned by `NORTH` (0.45 rad, layout.js
    since The Turning Sky — the sun rises and sets by it too): that puts the miller's strip
    to the north-east, as the Charter says. The realm's roads agree: the village path leaves east-north-east for
    Hollin Cross and west-south-west for the Marches.
  - Wiring: panels.js `openPanel('map')` calls `renderMap(body, mapView())`; `mapView` is a hook
    main.js passes to initPanels. panels.js now exports `closePanel` and `openPanelId`.
  - The Chronicler knows the village (2026-11-16, the owner's ask): his charge names Brackenley
    and the kingdom from `CONFIG.realm` and tells him to name the village in every entry. The
    `chronicle` smoke scenario checks the charge it was sent (the stub can't judge real prose).

- The Turning Sky (2026-11-16), asked for by the owner ("make the game know what time zone
  you are in so it can have a daylight cycle based on what time it is you are playing").
  Looks only: no rule, reward or save changed. What a future session must know:
  - The clock is the browser's. `new Date()` is already in the player's time zone, so nothing
    is asked of him and nothing is stored. daylight.js `skyAt(date, latitude, rise, set)` is
    the whole reckoning and is pure. The sun keeps a FIXED TIMETABLE by the wall clock
    (2026-11-20, the owner: "it should start setting at 6pm wherever the user is playing"):
    it clears the hills at `CONFIG.sky.sunrise` (6) and meets them at `sunset` (18), every
    day, in every time zone, summer time or not (`clockHour` — no summer-time correction).
    The season still sets how HIGH it rides (`latitude`, 45°N: high in June, low in December):
    the day's arc is spread evenly over the twelve hours and the night's beneath
    (`sunAngle`/`halfDay`). So the golden hour comes before six and dusk after it. Before
    that change the sun kept true solar time and set ~4:30 in a November at 45°N. The moon
    is placed from the sun's (warped) hour angle and her true age — tonight's real phase.
  - sky.js paints it. `LOOKS` is the whole palette: six rows keyed by the sun's height
    (night −14°, late dusk −8°, dusk −4°, sunset 0°, golden 6°, day 20°+), every colour and
    light strength blended between rows; dawn wears dusk's rows. The day row WAS the old fixed
    look (until The Lighting Pass, which took fill from the day, golden and sunset rows and gave
    the sun more). To re-tune a time of day, edit its row.
  - Repainted on a slow beat, not per frame: `CONFIG.sky.refresh` (5s) → dome vertex colours,
    cloud facets (~22k vertices relit by hand), sprites, lights, fog. Per frame only the dome
    riding the camera, the cloud drift and the shadow box.
  - One key light still (the perf rule holds): the sun by day, the moon by night. Its power
    is zero between the two dusk rows, and that is when it changes hands (at −6°), so the
    beam never swings while lit. By night it falls from the moon when she is up, else from a
    fixed `STARLIGHT` quarter, and a fuller moon lights the night better. The beam never lies
    flatter than 18° (`LOWEST_BEAM` — raking light speckles the shadow map); the SEEN sun
    still sinks to the hills. `followShadow`'s axes are re-laid at each re-aim.
  - Sun, moon and stars are drawn straight after the dome and before any land: additive,
    no depth, renderOrder −9, and deliberately `transparent: false` (a transparent flag would
    send them to the late pass, on top of the mountains). So land and clouds cover them for
    free. (So until Martia's mends of 2026-12-17. Since then the dome (−10) and they (−9) ARE
    `transparent`, but depth-tested, writing no depth and set at the far plane in their vertex
    shaders (sky.js `FAR()`), so they draw first of the late pass, AFTER the land, and only
    where nothing stands: the dome is no longer worked out and graded under every pixel the
    land then covers (with the haze's tint, marked under The Lighting Pass: 32–57 ms a frame
    in the city's heaviest views). It holds while every opaque draw writes depth and color,
    unblended, and no Group takes a renderOrder below 0; martia-look.node.mjs and
    sky-order.node.mjs pin it. See THE SKY under "Martia, the City of Knights and
    Artificers".)
    Stars are one Points call, hidden by day; the moon's face is a canvas texture drawn
    at load for the night's phase.
  - Unlit things read `daylight` (daylight.js): smoke is tinted by `daylight.veil`
    (particles.js `uVeil`), butterflies too; birds and butterflies are hidden once the sun is
    4° down; motes dim. The hovel's window shows the sky's colour from within and firelight
    from without after dark (world.js `sky.onLook`). Fires, the hearth and the lantern were
    already lights — night is simply when they show.
  - Night (retuned 2026-12-09) is a dark, moonlit one, not a blue-washed dusk. The old
    night row was bright enough that midnight grass outshone the dusk, and blue enough
    (hemiSky `0x5a74b8`, key `0xa8bcf0`, hemi 0.78, keyPower 1.2) that the ground read as
    a tinted daytime. Now the night row (−14°) is a very low cool-grey fill (`hemi` 0.08,
    `hemiSky` `0x8494a6`) plus a dim desaturated moon key (`key` `0x748496`, `keyPower` 0.74,
    then ×0.6–1 by the moon — a moonless night is about half as bright as before, a full
    moon lifts the ground back toward twilight). The blue-hour row (−8°, `hemi` 0.32,
    darker sky) and a slightly lower dusk fill (−4°, `hemi` 0.86, sky colours unchanged)
    carry sunset down to it, so the light falls and does not come back. Day, golden hour
    and the sunset row are unchanged. Windows, the hearth and the campfire stay the warm
    lights against it. If night reads too dark, raise `hemi` and `keyPower` in the night
    row only.
  - `?hour=17.5` holds the sky at that hour of today (any hour, for a look); the smoke suite
    opens every page with `?hour=13` so screenshots do not depend on when it is run.
    `__game.sky.setClock(date)` pins any moment; `sky.state` is what was last painted.

- The Proving Ground (2026-11-16), asked for by the owner ("Create a Seperate Crown Bound world
  for Testing where I can create my own commands such as reset my stamina to full, Level me up
  to sage, etc"). A second world on the same page: `?test=1`. The settings' last section (the Tome's, until 2026-12-02) is the
  door both ways; the `leave` command goes back. (There was a banner across the top with a Leave button; the owner had it removed, 2026-12-01 — the tab's title still names the world.) What a future session
  must know:
  - The separation is one constant. `SAVE_KEY` (proving.js) is `crownbound_save`, or in the
    test world `crownbound_test_save`, and state.js reads and writes nothing else. In the test
    world the true save is read by one function (`copyTrueSave()`, the `copy` command) and
    written by none; the dev save mirror is inert there. `commit()`, `wipeSave()` and
    `copyTrueSave()` (state.js) return at once outside the test world, so nothing in the true
    world can hand-edit the save. The `proving` smoke scenario ends by checking that the true
    save's text is the same to the letter after every command has run.
  - Shared by both worlds, being the device's and not the save's: the Sage's key (so the
    Sage and the Chronicler work — and spend — in the test world too) and the mouse feel.
    (Since The Sage's House the AI is the server's, in both worlds alike: it spends there too.)
  - The moved clock. The test world swaps `globalThis.Date` for `MovedDate`, which runs
    `shift` ms ahead for "now" only (`new Date()`, `Date.now()`); dates built from a value are
    untouched. So `nextday` is a stored count of days plus a reload, and the ordinary load
    path — rollover, the chapwoman’s hours, the dawn verdict, the sky, the Chronicler's weeks — finds a
    new day with no test-only branch anywhere in the game. This is why
    `import './proving/proving.js'` must stay the first line of main.js. `time 7:30` moves the
    hour at once (same day, nothing to roll over). Stored in `crownbound_test_clock`
    `{ days, ms }`; cleared by `time real`, `reset world` and `copy`.
  - Commands are a table: commands.js `COMMANDS`, each `{ name, also, group, usage, about,
    run(args, game) }` — `help` is drawn from it. Where the game has a function the command
    calls it, so it tests the real rule: `rank king` holds the real Coronation (addXp),
    `stamina 0` the real walk home (drainStamina), `daily` the real completion. Only what no
    rule does (set a level, a streak, a purse) is edited on `getState()` and then
    `commit('coins' | 'stats' | …)`-ed. `game` is the handle main.js gives `initConsole`:
    player, world, rouse, moveTo, applyPurchases, abed, typing, busy.
  - The built-ins: stamina, heal, hp · rank, level, xp · coins, streak · daily, weekly,
    monthly · nextday, time · tp, market, give, take, farm · reset, copy, newgame, intro, leave. "Sage" is
    not a rank — `rank sage` answers with the ladder (Peasant … King) and changes nothing.
    Setting levels below King takes the crown back, so the Coronation can be tried again.
  - The owner's own commands: `make fresh = stamina full; heal` then `fresh`; `forget fresh`.
    `$1`, `$2` are filled from the words typed after the name; `;` chains commands, stopping
    at the first refused. Kept in `crownbound_test_commands`, outside the save, so
    `reset world` keeps them. They cannot take a built-in's name.
  - The command line is not a panel: the sim runs on under it, so a command's effect is seen
    at once. Its input stops key events reaching the game, and `typing(true)` lets go of the
    player and frees the mouse (so the first Esc closes the line instead of being spent on
    the pointer lock). `/` or the backquote opens it — not under a panel or mid-nap, but it
    does abed. P opens it with every command already listed, read from the top (2026-12-01,
    the owner: "make the key p bring upp all of the different commands"; console.js
    `openHelp`, the same list `help` gives). P is no key in the true world.
    Commands that only take hold on a load (nextday, market, copy, reset world, reset rats)
    reload the page and leave their line in sessionStorage to be shown on return.
  - `rouse()` (main.js) gets him up from any stage of going to bed spent when stamina is
    handed back: the console, and since Up at Midnight (2026-12-06) a new day or the day's
    first deed too. `restTimer` holds the tuck-in's and the hurry's timeouts so
    it can call them off.
  - `importSave` now seals the session (`sealed`, state.js): once the stored save has been
    replaced — a Scribe restore in either world, a wipe, a copy — nothing more is written
    before the reload, so a stray step cannot put the old save back.
  - Not told in the game: the Charter has no section for it (it is a tool, not a rule).
    CROWNBOUND-Guide.docx has one (in scripts/build-guide.py, after Saving).

- The Opening (2026-11-23), asked for by the owner ("Give me some good ideas of introductions
  when they are first loading into the game", then "build the full chain" of the four he was
  offered). A blank save no longer drops a newcomer by the fire with two toasts: it plays an
  opening of about 45 seconds and then shows him the way. No rule, reward or number changed.
  What a future session must know:
  - The chain, in src/ui/intro.js (`BEATS`, one function each; `go(beat)` moves on, and each
    beat's timings are `later(ms, fn)` calls inside it):
    **title** — black, "Crownbound", the premise in one line, "Press Enter to begin". It waits
    for the key: a browser plays no sound before a gesture, and that key press is what lets
    the bells be heard (`wakeAudio()`). The title was not one of the four ideas; it is there
    for that reason.
    **dream** — bells (`sfx.bells()`, on a gain bus of their own so they can be hushed), a
    crown drawn in SVG lowered in gold light, "Thou art King." At 5.6s it is snatched away,
    bells and all; then "Not yet."
    **waking** — the dark lifts on him lying on his cot, seen side-on; two lines of ink
    ("Another morning in Brackenley." — morning / day / night by the hour the sky keeps, the
    village from `CONFIG.realm` — and "Nothing changes unless thou dost."); then he gets up.
    **oath** — a parchment, one question at a time: the year's great work (`setEpicText`)
    and today's deed (`postDaily`). They are the Quest Board's own Epic and Daily, written
    here so the board is not found empty. Either can be left for "Later". The numbers in it
    (the daily's XP and coins, the 70 levels) are read from config.js.
  - Enter, Space or a click hurries a beat on; Esc (or "Skip the opening") ends the whole
    thing from wherever it stands. However it ends, he is on his feet at the wake spot with
    his door ahead, and `end()` (main.js) hands over the keys.
  - `introOwed` (the save): set by `defaultState()`, dropped by `introDone()` when the opening
    ends. So an opening left unfinished (the tab shut mid-dream) plays again next load, and
    no older save ever sees it. `?intro=1` plays it over any save, once (main.js takes the
    word back off the address, or every reload would replay it); it changes nothing unless
    an oath is rewritten — the questions open on what is already sworn and posted.
    `?intro=0` never plays it, and switches the cold fire off too: the old first load, which
    is what the smoke suite's other scenarios stand on. It never plays on a day already
    spent (he is abed under the rest card).
  - intro.js owns the screen and the order; the world is main.js's, through the handle it
    gives `initIntro`: `lieDown`, `rise`, `stand`, `end`, `hour`. While it plays,
    `introPlaying()` keeps the keys from him (`keysWithheld()` = abed or the opening), the
    mouse unlocked, and the test world's command line shut. The sim itself runs on — he
    breathes abed, and gets up in the world, not in a cutscene.
  - Two things the player's body and the camera learned for it, both small. `player.rise(spot,
    facing, onUp)` (player.js): the tuck-in played the other way, in plain sight — every
    other rising (a nap, a death, the daily from bed) still happens behind a fade or snaps.
    `orbitCam.setGaze(height)` looks at a spot lower than his head (he is lying down), and
    `orbitCam.glideTo(yaw, pitch, seconds)` swings the eye round behind him as he rises, so
    the keys are handed over with the door straight ahead and not behind the camera.
  - The Cold Fire is what follows, and it outlives the opening: `fireCold` (main.js) is true
    while `noDeedYet()` — no daily deed has ever been logged. A gold **waymark** (hud.js:
    `showWaymark` / `placeWaymark`; main.js `waymarkPlace`) hangs over the target with the
    paces to it, or waits at the side of the screen to turn toward when the target is out of
    view. Straight out of the opening it is on his door; once he is outside the line is said
    (`caption()`: "The fire is cold. Only a deed done will light it.") and it moves to the
    Quest Board; opening the board puts it away for the sitting. A newcomer who comes back
    with still no deed logged gets the line and the board's waymark again at each load. The
    first daily ever completed ends it for good, with one toast ("The fire catches…") — the
    fire lighting is the streak's own rule (0 → 1), nothing new.
  - One exception to "nearest target wins", for one moment: while the waymark is on the door
    and the door is shut, E is the door from anywhere within its reach (`nearestAction`). At
    the wake spot the cot is nearer, and a newcomer's first E would have put him back to bed.
  - The test world owes no opening (`introOwed` is never set there); its `intro` command
    plays it by reloading with `?intro=1`. `newgame` (also `beginning`, `start`; 2026-11-27,
    the owner: "a command in the proving ground to start from the beginning of the game")
    is `reset world` + `intro` in one: wipes the test save, puts back the real clock, and
    reloads with `?intro=1` — a newcomer's first load, title card first. Own commands kept.
  - Not in the Charter (it is not a rule). CROWNBOUND-Guide.docx tells it under getting started.

- Many Deeds, Many Virtues (2026-11-27), the owner: multiple daily quests, and "I dont think
  streaks are healthy and I dont want them to have to be forced to only one type of virtue per
  goal, cause in the end your charecter will kind of represent who you are as a person". His
  three answers (do not undo): streaks stay in the game but the extra deeds never touch them;
  every deed pays the full daily XP (no taper — King comes faster for a full day, accepted);
  only the day's first deed refills stamina. What a future session must know:
  - `quests.daily` is `{ date, deeds: [] }`. `postDaily(text)` appends (false for blank words, a day off the calendar, or a day that would pass 16 hours),
    `removeDaily(i)` takes down an undone deed, `completeDaily(virtues, i)` completes one
    (`i` defaults to the first waiting; returns `first: true` when it claimed the day).
    `dailyDeeds()` is today's list; `dailyDoneToday()` = any deed done today.
  - All three complete functions take a key or a list of keys and return
    `{ xp, coins, gains: [ { stat, xp, levelUps } ] }` (was `levelUps`). `rewardQuest()` in
    state.js is the shared payout.
  - The board: one Daily Quests block, a row per deed (`data-slot="daily:N"`; weekly and
    monthly are `data-slot="weekly"` / `"monthly"`), a "Take down" button on undone deeds, and
    one box to post another. The manual picker is toggles (`data-pick` →
    `.chosen`) plus `data-pick-done` ("Claim", disabled until one is ticked) with the share
    shown live (`data-pick-share`).
  - The Sage replies with one or more keys ("ath inf"); one word off the list and the whole
    answer is distrusted (picker). The prompt asks for a second virtue only when plain.
  - The opening's oath posts the first deed; the test world's `daily ath inf` shares XP and
    posts a fresh deed whenever none is waiting.

- The Neighbours (2026-11-28), the owner: "Add 24 more houses to the villege dont, make all of
  the houses look the same, have a unique touch to each one of the houses, make sure to have
  it look like an actual villege for peasents in 1250 AD for the english." Brackenley was a
  hovel and a granary; it is now twenty-five roofs about a green. The neighbours' houses are
  SCENERY (Claude's reading — he asked for houses, not for people): solid, lit from within
  after dark, their hearths smoking, but no door opens, E does nothing at one and nobody is
  seen living there — the villagers are v2's. (Lived in since: three of the folk, and from
  2026-12-01 someone at home in every house — The Householders.) No rule, reward or save changed. What a future
  session must know:
  - Where they stand: `LAYOUT.houses` (layout.js), one plot each — `{ id, row, seed, x, z,
    rotY, length, width, door: [wall, at], yard: [u0, v0, u1, v1] }`. A plot has a frame of
    its own, u along the ridge and v out of the front (the door's side), turned onto the map
    by `houseToWorld` / `worldToHouse`; `doorstep(plot, out)` is the spot before its door.
    `yard` is the toft: everything a house's file builds must stand inside it (the bench
    reports `outsideYard`). `row` is the handful of neighbours a house is baked with. `seed`
    is the house's own stream of chance (its weathering, its footing stones, where its hens
    stand): each house was built and looked at with the number it has, so never change one,
    and give a new plot a new one.
  - The village's shape is the land's. A village of the time was not a street of equal
    plots: Brackenley is a green village in six knots (`row`) — `north` on the knoll past the
    green and out along the road, `west` about the birches, `south` down the oak lane, `east`
    between the green and the wood, `lane` by the field lane, `hill` at the wood's edge — and
    about one house in three stands gable-end to its lane. The plots were found by a survey
    of free ground (clear of every tree, boulder and building, the road, the strip and its
    track, the rats' yard; no steep fall under a footprint) and then checked against every
    line the smoke suite walks or photographs. Three of that check's warnings were accepted
    and are worth knowing: the wayside house's front yard must stay low toward +u (the `sky`
    scenario's night camera looks across it), the flax garth has no front yard (the `body`
    scenario strafes along z = -9 past it), and the thatcher's yard ends where the walk home
    from the strip passes. Move a plot and the `village` scenario says whether its ground
    is free.
  - Lanes and yards. `LAYOUT.lanes` are worn ways of [x, z] points — eight laid by hand, and
    a short spur to every door — and, like the cart track, paint only: `laneGap`, `doorGap`
    (the trodden patch before a door), `yardGap` (a toft, its turf worn thin) and `houseGap`
    (the earth a house stands on) are read by terrain.js `groundColor`, NOT by `dirtAmount`,
    and flora weeds them out after its random draws (`built` / `trodden` in flora.js; a bush
    or fern that would stand in a yard is drawn into a scrap batch). A whole yard is weeded:
    what stands in it — a pond, a bed of leeks, a heap of chips — must not have meadow
    growing up through it. The meadow was not re-rolled and `legacyLayout` is untouched.
    Never add a house to `keepClear()` or `dirtAmount` — the field's rule, for its reason.
  - One file a house: src/scene/houses/<id>.js exports `{ id, name, note, build(c) }`, and
    houses/index.js lists them. `name` and `note` are what the map says of it (the note one
    sentence, "The … — what is seen there", under 150 characters, naming no year, country,
    village or person — the `village` scenario checks). `build(c)` raises it with the
    cottage it is handed. `c` is cottage.js's kit — `c.shell({ eave, pitch, walls, wash,
    frame, timber, roof, thatch, ridge, over, hip, barge, moss, bay, thick })`, `c.door`,
    `c.window`, `c.smoke`, `c.leanTo`, `c.outbuilding`, `c.lean`, and for hand-made pieces
    `c.add`, `c.at`, `c.onWall`, `c.onRoof`, `c.solid`, `c.block`, `c.ember`, `c.smokeAt` —
    with toft.js's yard on top: `c.fence`, `c.bed` and thirty props (`c.barrel`,
    `c.woodpile`, `c.rick`, `c.tool`, `c.skep`, `c.pond`, `c.tree`, `c.beast`, …; a yard
    prop may never take the name of a cottage call — `raiseCottage` refuses). Colours are
    the kit's (`WASH`, `TIMBER`, `THATCHES`, kit.js's palette) and all chance is `c.rng`, so
    a house is the same on every load. `raiseHouse()` stands it: the floor is the highest
    ground under the footprint (less 0.04), the walls run 0.9 below it so a slope shows more
    footing and never a gap, and yard things sit on the real ground (`c.at`, `c.ground`).
    No house is called a "cot", in its name, its note or its comments: in this game the
    cot is the player's bed.
  - How a house of the time is made (the kit's defaults — keep to them): low walls (eaves
    1.3–1.9; a man stoops at the door) under steep thatch (45–55°, turf 40°) that is most of
    the house's height; NO chimney — smoke leaves by a hole, a louvre or a gablet, or seeps
    through the thatch (`c.smoke`'s four kinds); few windows, small, barred, unglazed, with a
    shutter; oak weathered silver-grey, not black; limewash on a few houses only (four here).
    Fences are wattle, dead hedge, quick hedge or cleft pales, their gaps shut with slip-poles
    or a hurdle; washing dries on a hedge. In the garth: leeks, onions, garlic, worts (kale),
    beans, peas, herbs, hemp, flax. Straw skeps, a two-man hand-barrow, small dark pigs,
    small red or black cattle, a shaggy pony, geese, hens. Kept out: chimneys, staddle
    stones, spinning wheels, wheelbarrows, bales, box hives, clothes-lines, round cabbages,
    picket fences, a roofed well with a windlass, porches, donkeys, dovecotes, rabbits,
    saw-pits. And not a trade at every door: most of a village farmed.
  - The 24, so that no two are alike (walls · frame · roof · thatch — its touch):
    - north — `reeve` limewash · box · half-hip · straw, barge boards, the one louvre: the
      long house, a barn of its own gable-on behind, a fold yard with a pony, tally sticks ·
      `alewife` ochre · box · gable · straw: the ale-stake (a bush on a pole over the open
      door), mash vat, jugs on a board · `wayside` daub · box · gable · straw: the clerk's
      home, its front door live (2026-11-30, "The Clerk Goes Home"; no trade is shown there — it
      was the smithy until 2026-11-29, see "The Wayside House"): a
      garth of beans and peas, wood under the back eave, a haycock, a dog-rose by the door ·
      `potter` clay wash · post · hip · heather: a domed kiln that smokes, boards of grey
      pots, wasters, a claypit.
    - west — `flaxwife` daub · box · gable · straw: dyed skeins under the eave, hemp taller
      than a man, flax in flower, a retting pit · `wright` daub · new-oak box · half-hip ·
      reed: a beam half hewn on trestles, a wheel short of two felloes, chips · `turfhut`
      turf walls · no frame · hip · turf: a green hummock, a hurdle for a door, a goat ·
      `wellhouse` rubble stone (the one stone house) · gable · old mossy thatch: a well's
      bare kerb, bucket and rope · `newhouse` clean daub · new-oak box · gable · new gold
      thatch, no hearth yet (dark at night): the daub pit, the builders' ladder.
    - south — `goosewife` old limewash · post · hip · straw: geese on a long muddy pond,
      washing on a hedge · `oxhouse` earth wash · cruck · gable · straw: a long house with
      the byre under the same roof, two oxen in a hurdle yard, the yoke, a plough ·
      `cruckhouse` daub · cruck (the blades show in both gables) · gable · straw: apple and
      plum trees, a ladder, a pig at the windfalls · `dairy` fresh limewash · box · hip ·
      straw: cheeses on a rack under the eaves, a churn, a red cow at her stake · `cottar`
      cob (the one cob house: rounded corners) · hip · bracken, turf ridge: a garth of leeks
      and kale, ropes of onions under the eaves, hens.
    - east — `beekeeper` ochre · box · half-hip · straw: skeps in a row under a thatch of
      their own · `shepherd` clay wash · post · hip · heather: ewes folded in hurdles, a
      sheepskin pegged to the wall, a crook, a dog · `carter` daub · box · gable · straw: a
      cart tipped back under an open hovel, a spare wheel, a tethered pony · `widow` soot ·
      post · gable · old mossy thatch, turf ridge: the whole house out of plumb (`c.lean`)
      and shored with three poles; herbs · `ovenwife` clay wash · box · gable · straw: a
      clay bread oven under its own thatch, the batch on a board, a quern · `swineherd`
      daub patched in four clays, one panel fallen to the wattle · post · half-hip · old
      thatch: lean dark pigs penned under the oak.
    - lane — `thatcher` daub · box · gable · straw: his own roof half laid in new gold
      strakes, a ladder on the slope, yealms and spars (since The Thatcher he lives there, and
      the roof goes on a course a day) · `hayward` old limewash · box · hip ·
      straw, its hearth cold (dark at night — Piers the hayward lives there since The Householders, out on
      his beat all day): the pinfold with a stray cow, his horn by the door.
    - hill — `collier` soot · post · hip · heather, turf ridge: a smoking charcoal mound,
      black ground, panniers of charcoal · `woodward` daub · box · gable · straw: a pollard
      ash, cordwood in long rows, a hurdle half woven on its mould.
  - Solid, and seen from outside. A house is closed solids — the walls one block, each
    course of thatch a hull — with no inside, so nothing is drawn that is never seen. The
    price: an eye inside one sees the backs of its timbers and the underside of its thatch,
    and a house between the eye and the player hid him altogether. So the camera has a guard
    (`orbitCam.setGuard(world.village.sight)`): `sight()` (village.js) says how far the line
    from his head to the eye runs clear of every house (its footprint out to the eaves, up
    to its roof; a line climbing steeper than the thatch clears it; a line that starts under
    the eaves is stopped only by the wall it runs into), and the orbit is drawn in to stop
    0.3 short of the wall — quickly in, slowly out, the wheel's own zoom left as he set it.
    With his back against a wall there is no room behind him at all: the eye then comes
    right up behind his head (never past the wall), looks out level along its own line, and
    main.js leaves him undrawn while it is that close (`orbitCam.crowded()`). The hovel
    keeps its own indoor rule.
  - Colliders. A house is one rect TURNED on the map — `{ x, z, halfX, halfZ, cos, sin }`,
    made by `turnedRect()` (cottage.js) — a third collider shape beside the circle and the
    upright rect. Two things read colliders and both know it: player.js `resolveCollisions`
    and pathfind.js `blockedGrid`. The rect is the walls and 0.2 more on the eave sides (all
    four on a hip — `c.drip`): the thatch hangs to chest height there, and his head went up
    through it. Yard things are circles; a fence or hedge is a string of them (r 0.27–0.32
    every 0.4), as round the field. A pen is a pocket no path leads out of, and the walk
    home must not begin in one: `sealPockets()` (pathfind.js) floods out from the goal and
    shuts every open cell it cannot reach before the start is chosen. Checked on the whole
    village: a way home is found from every spot a man can reach (about 5,900 sampled). Left
    as it was before the village: a start hard against a fence can snap to the fence's far
    side, and the walk then stalls and he is hurried home (a handful of nooks; one was there
    already, by the plough at the field gate).
  - After dark. Every doorway and window in the village is one unlit mesh
    (`village-windows`) whose colours `village.setNight(night)` rewrites on the sky's slow
    beat (world.js `sky.onLook`): `openingColour(lit, night)` — the dark within by day,
    firelight by night by each opening's own `lit`, and a cold house's openings sinking to
    black (an unlit brown would glow against a night wall). What glows of itself (the oven's
    mouth, the kiln's stoke holes; the smithy's forge, till it went) is a `c.ember` piece in a second unlit mesh.
    No light was added — the perf rule holds. Hearth smoke is the ambient pool's (ambient.js
    `hearths`; six more puffs a hearth, still the one draw call).
  - The cost. Each row is baked with `bakeDeep()` (meshUtils) into two meshes — what throws
    a shadow, and what only takes one (anything under 0.36 on every side, and every piece
    made with `shadow: false`: unlike `bake()`, such a piece is still shaded here, or moss
    on a roof's dark side would shine) — and the empty Groups are dropped. The 24 houses and
    their yards are 14 draw calls and about 105k triangles (65k of them in the shadow pass),
    3,200–5,300 a house. Views about the village measured 40–130 draw calls and 250–410k
    triangles in all (they were 40–106 and 250–290k); the rows cull by the frustum, so a
    view pays for the knots it sees. Not measured on a real GPU.
  - The map (M). A third zoom, The Village, between The Green and The Bounds; every house
    is drawn as its roof, turned as it stands, and reads its own `note` on hover.
  - The bench (scripts/bench/, a dev tool, not the game): `npx vite --port 5180 --strictPort`
    and then `node scripts/bench/shot.mjs <id> out.png [hour=21] [marks=1] [man=0]
    [views=bearing,elevation,distance,height;…]` photographs one house on its real plot
    from four sides and prints its triangles, its colliders and whether anything stands
    outside its yard. A new house is built there, not in the game.
  - How it was built, for whoever adds a twenty-fifth: the kits and the layout first, then
    one builder a house, each given the common rules and a brief of its own (its plot, the
    walls and roof assigned to it so the 24 differ, its hearth, its touch), working in
    rounds on the bench. The builders' own reports found the kits' real faults (a prop
    that shadowed a collider call of the same name, water hidden in its vessel, moss hung
    off a hip, the wall plate cut above every window) — fix the kit, not the house.
  - Left as they were, though the same reading of the period frowned on them: the granary's
    staddle stones (a later fashion), the scarecrow shaped like a man, and the hovel's roof
    (flatter than thatch was laid).

- The Chapwoman's Hours (2026-11-28), the owner: "Have her come every day from 8am to 5pm but
  in the morning have an animation of her actually walking to the villege with her cart a
  little before 8 and then leaving at 5pm." (He had asked what time "the cart women" came, and
  then how a peddler came through a village in the period.) The chapman became a woman — he
  called her "her" — and every word the player read said "chapwoman" (Claude's word; the
  period's "huckster" now reads as a swindler) until Plain Speech (2026-12-02), when it became
  "peddler", the plain word. The code still says `cart.chapman` for the
  alive controller. No rule, reward or save changed. What a future session must know:
  - Her day is the clock's (cartday.js, pure). `timetable()` works back from `opens`: she
    comes over the world's edge on the east road (+z, toward Hollin Cross) ROAD_IN.length /
    `pace` seconds before, plus `SETTLE` (4s) to step from the mule's head to her place — so
    with `pace` 1.2 she sets out at 7:58:48 and her stall opens at 8:00:00. At `closes` she
    steps back to the mule's head and leads it on down the west road (-z, the Marches), gone
    by 5:01:27. `cartDay(seconds)` names the phase: before · coming · settling · stall ·
    packing · going · after. The shop's E is offered only in `stall`.
  - Two roads, hand-set points through a Catmull-Rom curve (`road()`): in down the middle of
    the path and onto the pitch square to it; out straight off the pitch, past the Charter
    post on its far side and back past the Tome, then down the middle. The `cart` smoke
    scenario sweeps the cart's, mule's and her footprint along both against every collider
    (clear by 2.87 in and 0.81 out, at the Charter post) — move a structure near the path and
    it says so. The heading at the pitch is exact on both roads, so she never jumps there.
  - cart.js `createCart()` drives it: each step it reads her clock and `reconcile`s — a
    little behind the timetable (≤ 30 min, `LATE`) she catches up by herself (walks on, or
    starts out late and further along); a little ahead (≤ 3 min, `EARLY` — the frame clock
    and the wall clock drift) she waits; otherwise she is put where the clock says (the test
    world's `time`, a load mid-walk, midnight). A load in the middle of her day says nothing;
    seen live, her day raises three toasts (`onEvent`: coming, opened, packing; main.js).
  - She will not pack up on him: while the shop panel is open at closing she stays (`hold`,
    main.js passes `openPanelId() === 'shop'`). He standing ahead of the mule's nose holds
    her up on the road (`blockedBy`). Her two colliders (bed r 1.5, mule r 0.9) follow the
    cart and are parked at 10,000 while she is away; the shop's spot carries `off`, which
    main.js `nearestInteractable` now honours.
  - Under `?hour=` the sky holds still but her clock runs on from that hour (main.js
    `cartClock`), so `?hour=7.97` shows her coming. `cart.setClock(fn)` pins it and
    `cart.hurry(k)` quickens or stills her feet without moving her timetable (tests only).
    In the test world, `time 7:58` / `time 16:59` show her come and go; `market on | off |
    auto` keeps her at every hour, away, or to her hours.
  - The model: every moving part is its own Group (bake keeps them) — the two wheels roll
    by distance / radius, the mule's four legs swing in a walk (hind, fore, other hind, other
    fore) by distance / `STRIDE` with a head bob, and her figure (russet gown, linen apron
    and wimple, madder hood, purse) is its own Group whose arms hang from shoulder pivots
    aimed by quaternion: one hand on the mule's cheek-strap and her staff in the other while
    they walk, folded before her at the stall (her two fidgets: holding out a ware, smoothing
    her apron). The staff is leaned on the cart while she trades, and the prop under the bed
    shows only then. The cart pitches and rolls to the ground under it (Euler 'YZX').
  - Left as it was: the wheel ruts painted on her pitch, the flora kept clear there, and her
    stall spot (`LAYOUT.cart`, the same as the chapman's).

- The First Friend (2026-11-29), the owner: "make the women who lives their the first elite NPC,
  she will sometimes be sewing outside and … when shes not in the house you can knock and she
  opens the door if shes in the house. her first role is to be your friend." He gave her
  introduction beat by beat (she: never seen you, are you my new neighbour — he: just moved from
  afar, spent the last of my coin on this place — she: I see, my name is … and yours? — he
  names himself, "thats when you create your charecter name" — she: good to meet you, ask if you
  need anything, I will be around — he: goodbye), asked for the wording to be put right, and
  left her name to Claude. "The woman who lives there" is the flax garth's (he had just asked
  what that house was). No rule, reward or number of the game changed. What a future session
  must know:
  - Words. "Elite NPC" is the owner's; the code and this file say **the folk** (src/folk/): a
    villager with a name, a home, a day of her own and a memory of him — as against the clerk,
    the miller and the chapwoman, who only nod (the miller says who he is once, on a card:
    The Miller's Introduction — that is `met` in the save; the folk's own record is `folk`).
    She is **Mabel** (from Amabel, "lovable":
    common in her time; Claude's choice, in `CONFIG.folk.flaxwife.name` — change it there and
    every line follows). Her id everywhere is `flaxwife`, her house's.
  - Who owns what. flaxwife.js is her body in the world (where she is, her walk, her door, her
    light, her E-spot, what stops a man walking through her). flaxwifeTalk.js is her words.
    ui/talk.js is the speech box. main.js stages a talk (`visitHer`): the keys, where the two
    stand, the eye. figure.js is the figure and its animator, and knows nothing of her day.
  - Her day. `flaxwifeOut(date, stranger)` is pure: indoors before `up` (6:00), after `abed`
    (22:00) and at her dinner; between, 20-minute slots, each out or in by a hash of the day —
    about 70% out by day, 40% after sunset. Until they have met (`stranger`) she is out all her
    waking day, so a new neighbour does not find only a shut door. She reads `skyClock` (so
    `?hour=` and the test world's clock move her). `?flaxwife=in|out` pins her; so does
    `her.pin('in' | 'out' | null, { atOnce })`. The clock's changes wait while he is within
    `company` (6.5) of her; a pin is an order and does not.
  - Three places and the walk between: `where` is 'bench' | 'within' | 'door', and a `plan` (a
    list of steps, each `(dt) => done`) carries her from one to the next — rise, out round the
    end of her bench (`ROUND`: straight along the wall her skirt went through the plank and the
    basket), along to her door, in, the door shut; and the reverse. She turns to her way before
    she takes it, gathers her pace over a step and slows into each mark (`walk()`; `pace` 0.7).
    If he comes up to her on her way (unpinned, out of doors) she stops and turns to him
    (`held`, stance 'afoot'), can be talked with there, and goes on once the talk is over.
    `her.state()` is the smoke suite's window on all of it.
  - Her door is real (cottage.js `c.door(..., { live: true })`): `doorway()` takes the daub
    block out and puts back the house behind a room 1 deep and ONE slab with the hole in it
    (ExtrudeGeometry: no seam can open about the door), lines the room with five unlit planes
    (they join `village-windows`: dark by day, firelit by night), notches the plinth so the way
    in is level, and lays a threshold; `hang()` hangs the leaf on a pivot at its hinge, opening
    INWARD (`pivot.rotation.y = swing × angle`). village.js lifts the leaf out of the row's bake
    onto a mount in `village.live` (a sibling of the group named `village`, which the suite
    holds to 14 meshes) and hands it over as `village.doors.flaxwife`. One live door a house;
    front or back wall of a daub house only. The player still cannot go in: the house's
    collider is unchanged.
  - THE STREAM OF CHANCE IS KEPT. A live door draws from `c.rng` exactly what the flat door of
    the same `open` did, so `open: 0.55` on her house's call must stay (it is only that count
    now), the leaf's own tones come from a stream of its own, and the new bench, marks, doorway
    and light draw nothing. Checked: her house draws 946 values before and after, and the other
    23 houses are piece-for-piece what they were.
  - `c.mark(name, u, v, { y, face })` in a house's file names a place for whoever lives there;
    village.js carries it into the world as `village.places[id][name]` = { x, y, z, facing }.
    Hers: `seat` (the bench: a form on four stakes, its top 0.243 above the ground her feet are
    on — `FIGURE.seat`, the seat that suits these short-legged folk: thighs a little below level,
    shins plumb, soles flat — rebuilt free of the wall, she at its end away from the propped
    shutter) and `light`.
    Her yard was run out before her bench (`yard` v1 1.9 → 2.55): the meadow is weeded from under
    it and the turf painted worn, as every yard's is (after the draw: nothing re-rolled).
  - The figure (figure.js): built like the player — every joint a Group — but with one skirt in
    two lengths (hip→knee, knee→hem) where he has legs: standing they hang in one line, seated
    the upper folds forward into a lap and the lower hangs plumb from the knees. Arms are SOLVED
    to hand targets (a two-bone solve, `reach()`), every pose a pair of targets in the body's
    frame (`HANDS`), blended. As she faces +z, −x is her RIGHT: the needle hand is arm 0.
    `update(dt, intent)` takes what she is about — seat, sew, work (the cloth with her), gaze (a
    world point), speak, light. What the second review round (a reviewer with a bench of his
    own, measuring) put right, and a future session should keep:
    - SITTING NEVER MOVES HER FEET. She stands `anim.seatBack` (~0.24) before the middle of her
      seat and stays there: to sit, her hips swing back and down about her knees. (Set between
      two heights instead, her feet hung off the ground and were dragged as she sat.) So her
      place seated is RISEN, not SEAT, and what stops a man is 0.12 behind it.
    - Her feet keep to the ground they are put on. She is given no pace: the animator measures
      how the group was moved and turned since the last step and steps to it — a planted foot
      stays where it is in the world, a carried one comes down ahead (`STEP` 0.26, `DUTY` 0.6);
      stopped with her feet apart she takes a closing step; a turn on the spot is stepped round.
      (A bench that poses her without moving her passes `pace`.)
    - The knees are a ball pressed long across her, the apron over them an open quarter-pipe:
      a cylinder laid across stood 5 cm proud of the standing gown, front and back.
    - A look to the side is shared: her shoulders come a third of the way (`CHEST_TURN`), her
      head the rest. The thread is two slivers meeting at a belly — one length, taut only at
      the top of the draw. She blinks; her mouth moves while a line of hers is said; one stitch
      in five she looks her work over; now and then she threads her needle, both hands held up
      to the light at her right.
    - She wears a material of her own (`rig.cloth`, the same program as every baked mesh's) so
      that `anim.dim(k)` can darken her alone: going in at her door she takes on the dark of
      the house, and is not seen to be cut off by the doorway's back.
    - Her chance is seeded (`createWomanAnimator(rig, { seed })`): a bench or a test can have
      her the same every time.
    Her look is her time's and her station's: a madder gown, a linen apron, hair under a
    kerchief set back on the head, one plait over her left shoulder, a purse at her girdle, the
    hem clear of her ankles (no wimple, no long sleeves: a young working woman, not a lady).
    14 meshes standing, 18 sewing, ~1,650 triangles. (figure.js cannot be imported in plain
    node — the rushlight's halo is a canvas sprite — so it is tried on the folk bench.)
  - After dark she has a light: a rushlight in a cleft stick by her bench while she sits, one in
    her hand on her feet (`intent.light`). ONE small PointLight (no shadow, reach 4.6) serves both
    and is left in the scene unlit by day, so no shader is recompiled when it is first wanted.
    It is the scene's third lamp after the campfire and the hovel's hearth; the perf rule was
    stretched for her because most sittings are evening ones and she could not be seen.
  - The speech box (ui/talk.js) is NOT a panel: the sim runs on behind it. A talk is an async
    script — `await t.say(who, line, { aside, replies, ask })`, `t.pause(ms)` — run by
    `runTalk()`; Esc, or the box's own button, refuses the step in hand with `LEFT` and the
    script simply stops. E / Enter / Space / a click move a line on (the first press finishes
    the writing of it), 1–9 or ↑ ↓ and Enter choose, and a line is deaf for 300 ms after it is
    written. `callOut()` is the box's quiet form: a line said TO him while the keys are his
    (her hail, her word at parting) — it takes no key and no click. Hooks for the suite:
    `[data-talk-who]`, `[data-talk-line]`, `[data-reply="N"]`, `[data-talk-input]`,
    `[data-talk-say]`, `[data-talk-leave]`, `[data-talk-hint]`, `#talk[data-talk="writing |
    ready | call"]`, `talkShown()`.
  - While a talk is staged `visiting` is true, and it is asked wherever the keys are handed
    back: `keysWithheld()`, the camera's `isUiOpen`, the test console's `busy`, `stepSpent`.
    The keys come back 280 ms AFTER the box closes, and main's E handler ignores a held key
    (`e.repeat`): the E that says goodbye must not also knock again. A spent man is never
    stopped for a talk (`abed()`), and the walk home leaves one that is in hand.
  - The hail is a call, not a seizure (changed from the first draft on a reviewer's finding:
    taking the keys of a man running past was wrong). Within `hail` (4.6), before her house, on
    his feet: her first line in the quiet form, standing `callFor` (9 s) or until he is
    `callGone` (7.5) off. While it stands E reaches her from that far; and once she has called,
    coming within `reach` (2.4) at a walk begins the talk of itself (`beckoned`) — the owner's
    "her introduction is based on if the player approaches her". She speaks ONCE each time he
    comes by (`hailed`): not again while he stays about — E at her then offers "greet thy
    neighbor" — but afresh once he has been `callGone` off and comes back. A talk begun (and
    left) counts as her having spoken. Her call is counted by the world's clock (`callLeft`;
    `callOut(..., { seconds: 0 })` sets no timer of its own) and is taken back when any panel
    opens over it (`dropCall`). A man wheeling the plough is not called to.
  - Staging (`visitHer`, `her.stage()`, `frameTalk`): he steps to a guest's place (1.8 out
    before her seat, 1.25 before her door — or stays put if he stands well already), she
    attends, and the eye glides round to 0.6 rad off the line between them, on the side toward
    her door (the birches stand on the other), pitch 0.18, zoom 3.2, turning about a spot 35%
    of the way from her to him (`talkFocus`, passed to `orbitCam.update` in place of the
    player). Yaw, pitch and zoom are put back after. `orbitCam.zoomTo()` is new (it sets the
    wheel's own target, so it eases); the camera's mousemove now asks `isUiOpen` (a hand still
    on the mouse as a talk begins must not call off the eye's move).
  - Met means NAMED: `setHeroName` + `meetFolk` run in the tick he gives his name; a talk left
    before that keeps nothing and is simply had again. Names are tidied by `cleanName` (one
    line, 20 letters, a capital first). The meeting is told when the box closes, however it
    closes: "Thou art known in Brackenley as …", then the gold "Thou hast a friend…".
  - The knock (E at her shut door): he steps up to it, turns square, and raps three times with
    his free hand (arm 0; the stick stays in the other) — `player.knock()`, a pose layer of its
    own in playerAnim.js (`wKnock`, the knuckles landing at `KNOCK_RAPS`), `sfx.knock()` timed
    to the first — and she comes to it: in under a second by day, two when she was abed
    (`answer()` in flaxwife.js).
  - Her words (flaxwifeTalk.js) were set down by a reviewer briefed on her time and on the
    game's voice, and each is one function or table: `firstWords(at, hour)` (by where he finds
    her — bench, afoot, door — and at her door by whether it is dark), `introduce()` (the
    owner's beats in his order; a man who has played more than ten days "came here not so long
    ago"), `greeting()`, `HER_WORK` (five lines: the hem, the flax, the pit, the dyes, the hem
    again), `advice(now)` (the FIRST that holds of: wounded, a deed posted and none done, no
    deed posted, late, the strip owes a job, the chapwoman within an hour of packing up, else a
    kind word — never the streak's count), `parting(hour)`, `looksUp(hour, lit)`. The two lines that speak of her
    flame ask the lamp (`her.lit()`), not the hour: it is lit by how far the sun is down, which
    at midsummer is not till 19:23. A line of hers is kept to about 118 letters, two rows of
    the box — whatever his name (20 letters at most) — and the word that stands in for a name
    he has not got ("neighbor") is given a capital where it begins a sentence. Her speech is
    plain "you", as the owner drafted her lines. (The narrator's toasts and the miller said thee
    until Plain Speech, 2026-12-02; now everyone speaks plain modern English.) Nothing she says
    names a year, a century or a country, nor anything she could not have (a spinning wheel,
    scissors that cross). No AI call: her words are written (v2 will give the folk the Sage's
    plumbing).
  - Spelling. What the PLAYER reads is spelled the American way, as the rest of the game's text
    already was ("honor", "labor"): neighbor, colors. Comments, this file and the smoke
    scenario's name (`neighbour`) keep the spelling they had. The Proving Ground takes both.
  - Claude's choices beyond what was asked (the owner may revisit any): her name; that she
    calls rather than seizes; that a stranger always finds her out by day; what a friend's
    visit holds (what she is making — it tells the flax, the dyes and the retting pit he had
    asked about — and advice by the state of his day); the name over the rank and the Tome's
    rename; the rushlight; the knock's three raps; the Charter's "Thy Neighbors"; a word at each
    load, until they have met, of where she sits (not on a newcomer's first morning — the cold
    fire has that).
  - The Proving Ground: `neighbor out | in | free | forget` (also `neighbour`, `flaxwife`),
    `name <a name> | none`, `tp neighbor`.
  - The map's line for the flax garth is unchanged (a house's `note` names no person).

- The Wayside House (2026-11-29), the owner, looking at the smithy: "the smith is going to be
  in a different city, change this house to just a normal looking house with no occupation."
  The smithy is gone; its plot (same place, turn, size and seed) holds `wayside`, "The wayside
  house" (src/scene/houses/wayside.js) — a family who hold their strips like most of the
  village. Daub on grey oak under straw, a smoke hole, a door at front and back; a wattled garth
  of beans and peas toward the road, two hens by the door, the winter's wood under the back
  eave, a haycock, faggots, a chopping block, a rain butt, a spade, a midden, a cow's stake. Its
  touch, the one thing done for its own sake: a dog-rose trained up the wall by the door, over
  a bench. The forge, anvil, grindstone, slag and scorched ground went with the smith; the
  village has no ember by day now. Its front yard is still kept low toward +u (the `sky`
  scenario's camera). The id changed with the house (`smith` → `wayside`: layout.js, the
  houses' index, the bench's examples), so the code never says one thing and shows another.
  Where the smith now lives is the owner's — noted in IDEAS.md ("The Smith's Town"), not built.
  Looks only; no rule, reward or save change. CROWNBOUND-Guide.docx rebuilt (its list of
  houses named the smithy).

- The Clerk Goes Home (2026-11-30), the owner, pointing at the wayside house: "have this house be
  the clerks house and make sure he walks back home and goes to bed during night time." The
  Exchequer's clerk lives in the wayside house (map name "The clerk’s house"; its id stays
  `wayside` — the house itself did not change, only who lives there). No rule, reward or save
  changed. What a future session must know:
  - His day is the clock's (src/scene/clerk.js, `CONFIG.clerk`): `clerkDay(h)` — 'booth' from
    `comes` (7:00) to `leaves` (18:30, dusk), else 'home'; `clerkAbed(h)` — from `abed` (20:00)
    to `rises` (6:30). Pure, nothing saved. Read from main.js `cartClock` (it runs on under
    `?hour=`, as the chapwoman's does; the test world's clock moves it).
  - The Treasury is NOT closed at night (Claude's choice: most sittings are evening ones and the
    ledger is the owner's real money). E at the counter opens it at any hour, the clerk there or
    not. He will not leave his counter while the Treasury panel is open (`clerk.held`, main.js);
    he goes when it is shut.
  - His figure was lifted out of the booth's bake into a group of his own
    (`buildExchequer().clerk`), stood as before. He is robed, so he walks as the miller does: the
    whole figure carried, a bob a step and a sway (rotation order 'YXZ', the sway about his own
    forward line), his arms let down from the counter to swing at his sides (each arm's pivot is
    at its middle, so `arms()` places it from the shoulder). At the counter alive.js still
    breathes, turns his head, nods and fidgets him: the clerk controller is makeAlive's `stroll`
    (pose / idle / update), and its new `away()` — out of sight indoors — stops the watching and
    the greeting. The booth's +z side rail is gone: that is his way in and out, between the
    table's end and his coffer.
  - His road: the booth's open side (three hand-set points, `GATE`) → a route planned ONCE at
    load by pathfind.js `planPath` round the fixed colliders (the miller's and the cart's left
    out: they move) → his doorstep → sill → within. Today it is nearly one straight line up the
    green past the Quest Board (clear of every collider by ~0.69). Move a structure on the green
    and the `clerk` scenario says whether his road is still clear.
  - His door is the wayside house's front door made live (`c.door(..., { live: true, open:
    0.35 })` — the 0.35 must stay: it is only the old flat door's count of boards now, the
    house's stream of chance). It stands ajar by day while he is out, opens wide for him, and is
    shut behind him at night. (Since The Clerk's Wife the door is shared with Agnes — village.js
    `shareDoor` — and E at it, while she is within, knocks for her.) The house's collider is
    unchanged (no one goes in but the two of them).
  - Abed (and since Her Bed, 2026-12-01, only once his wife is asleep too — see The Clerk's Wife):
    once he is home and the hour is past `abed`, his house's openings are turned down to
    `BANKED` (0: dark, as a cold house) — `village.setGlow(id, k)`, a per-house multiplier on each opening's `lit`
    (village.js; `glowOf(id)` reads it). The hearth's smoke is left rising (a banked fire smokes).
  - Going in he takes on the dark of the doorway (his own cloned materials, `dim()`, only while
    he stands in the doorway itself — a first draft dimmed him anywhere behind his wall's line,
    i.e. black across half the village). He is solid (a 0.3 circle) only while out on his road;
    he stops for a player standing just ahead of him on his line.
  - A load finds him where the clock says; a load within `LATE` (20 min) of a change finds him
    setting out. A clock moved far (test world `time`) puts him where he belongs, unless the
    player is within 25 paces — then he walks it, late.
  - Toasts (main.js `onEvent`), only to a player near enough to see: setting off home, going in
    at his door, his windows going dark ("He is abed."), at his counter in the morning; his
    greeting while walking is "The clerk nods to thee on his way home." Nothing on a load.
  - The Proving Ground: `tp clerk` (before his door). `time 18:29` / `time 6:59` show him go and
    come. Not in the Charter (it is not a rule); CROWNBOUND-Guide.docx tells his hours (rebuilt;
    its houses line no longer names the forge).
  - Not done (ask first): a light in his hand after dark (his hours keep him in the light by the
    six-to-six sun), a bed seen within (the houses have no insides), words of his own.

- Her Story (2026-11-30), the owner: "make Mabel a widow who tells her story" (after asking how
  she afforded her house and when women of her time married). A visit offers a third question,
  "How did you come by this house?", once a visit like the others; she tells it whole each time
  (`HER_STORY` in flaxwifeTalk.js, nine lines, each within the box's two rows). What is now
  true of her, and should be kept to: the house was her husband Hugh's and his father's; a
  fever took him four winters ago, in the lean weeks before harvest; no child of theirs lived;
  the lord took their cow as the heriot; she holds the garth for her life by free bench (the
  manor's custom for widows), paying rent each fall (at Michaelmas until Martia, 2026-12-07)
  and her days at harvest; Hugh grew
  barley, she put it all to flax; the reeve's brother has asked for her twice, and she will not
  remarry — wed, the garth would go to her husband; as she is, it and her thread's earnings are
  hers. (The leaning house in the east knot is also called `widow` — a different neighbour:
  Sibyl, the old herb-wife, one of the householders. In the villagers' mouths "the widow" is
  always Mabel, "at the flax garth".) No rule, reward or save change: a talk still pays nothing.

- The Clerk's Wife (2026-11-30), the owner: "I want to give the clerk a wife, who lives in his
  house with him, but I don't know what she would do?" Of four roles offered (household purse,
  brewster, coin-weigher, thrift adviser) he chose the first: she keeps the household's purse as
  her husband keeps the Exchequer's. Her name, **Agnes**, and the clerk's, **Walter** (said only by
  her: `CONFIG.folk.clerkwife.husband` — the narrator still says "the clerk"), are Claude's. No
  rule, reward or number changed; `folk.clerkwife` is a new optional save key. What a future
  session must know:
  - Her body is Mabel's code. flaxwife.js's body went into src/folk/housewife.js
    (`createHousewife({ id, house, F, out, look, label, … })`, `outByClock(F, date, stranger,
    salt)`); flaxwife.js and clerkwife.js are a few lines each telling it who she is. Mabel is
    unchanged to the bit — `outByClock` with salt 0 is the old `flaxwifeOut` — and her
    `neighbour` scenario passes. A third woman of the folk is one more such file, a house with
    `c.mark('seat')`, `c.mark('light')` and a live front door, and a CONFIG.folk entry.
  - Her house: the wayside house's old bench (`c.bench`, 0.45 high — her feet would hang) is
    now `peaBench` in wayside.js, a low form like Mabel's (`SEAT_HIGH` 0.243) beside the rose,
    a basket of pods at her right hand, the empty pods by its foot, her rushlight's cleft stick
    at her left, and the two marks. It draws nothing from the house's stream of chance; the
    old bench's two collider circles are gone (she is solid while she sits, as Mabel is).
  - One door, two people. The clerk and his wife go in and out of the same live door, so
    village.js gives every live door `hold(who, angle)` (`shareDoor`): each keeps a leaf of
    its own and the door stands as open as the more open of them; it answers 'creak' / 'shut'
    as the shared leaf leaves or meets its frame, for whoever moved it to sound. clerk.js and
    housewife.js both use it (never set `pivot.rotation.y` directly again).
  - Her look (figure.js `WOMAN_LOOK`, all optional): `headdress: 'veil'` — a married woman's
    linen veil over a wimple, no plait, no hair showing; `craft: 'shell'` — a bowl of peas in
    her lap (its own Group turned 1.22 rad to stand level on the folded lap), the right hand
    out to the basket (`TO_BASKET`), a pod in it (`rig.pod`), both hands splitting it over the
    bowl (`SPLIT_AT`), no needle-threading, no thread; `tally: true` — a notched stick at her
    girdle. Gown weld-and-woad green. Mabel's defaults are untouched.
  - Her day: `up` 6.5 and `abed` 20, with the clerk's (`CONFIG.clerk` rises / abed — keep
    them together: their windows go dark then), out ~55% of a friend's day by her own chance of
    each 25-minute slot (`salt` 4127 keeps her slots apart from Mabel's), out all a stranger's
    waking day. A knock after dark brings her with a rushlight; if Walter is truly abed
    (`clerk.state().abed`) she says so.
  - Her bed (2026-12-01, the owner: "make the clerk's wife go to bed too"; of three ways put to
    him he chose "bed at 10 PM, then asleep"). From `abed` (20) she is within and still comes to
    a knock; from `sleeps` (22) till `up` she is ASLEEP: `clerkwifeAsleep(date)` (clerkwife.js,
    pure), housewife.js's optional `asleep` (Mabel has none) and `api.asleep()` (within, nothing
    in hand, and the hour). A knock then is his three raps and no one comes — main.js `visit`
    toasts `clerkwifeTalk.asleep()` and no talk begins; her `api.knock()` refuses too. The
    wayside house's windows now go dark only when BOTH are abed: the clerk's `glow` callback no
    longer sets the house (world.js keeps it as `clerkGlow`) and world.update sets
    `setGlow('wayside', clerkwife.asleep() ? clerkGlow : 1)`. So his 'abed' toast no longer says
    his windows go dark ("A light still shows within — Agnes sits up a while yet"), and her going
    to bed is told to a player within 18 of the door ("The last light goes out…", main.js
    `stepAgnesAsleep`; never on a load). `api.setClock(fn)` moves her hour for a test (her clock
    is the held `?hour=` one, the clerk's runs on). Charter and CROWNBOUND-Guide.docx say so.
    `clerkwife` checks her hours and the unanswered knock; `clerk` checks the light kept while she
    sits up and gone once she sleeps.
  - Her talk (clerkwifeTalk.js): the introduction names her and Walter; if he has no name yet
    (Mabel has not had it) she asks it, the same `cleanName` ask, and is then the one he is
    named by (the "Thou art known…" toast). Then she shows her tally and asks him to come of
    an evening, and goes straight into a visit. A visit: her greeting (with today's count of
    notches, "Three notches today already — any more?") and five replies — Coin came in · Coin
    went out · I put some by · What does Walter do with it? (once a visit: the day book, the
    month closing itself, striking a wrong notch at the counter, it pays nothing) · Goodbye.
    A kind asks the sum (talk.js `ask.number`; `cleanAmount` takes figures, a coin sign or
    commas, refuses nothing-but-words and 0) and then what for (`ask.optional`: Enter on an
    empty box is fine), then `logMoney` — the very entry the Today card makes — the coin's
    chink (`now.onCut`), and she reads it back; the month's sums lead the next question.
    Putting by tells what is left to the goal. Striking a mistake is left to the Treasury
    panel (she says where). Six replies were tried first and the box covered the scene.
  - talk.js gained `ask.optional` and `ask.number` (inputmode decimal).
  - main.js: a talk is staged by `visitFolk(id, how)` from a `FOLKS` table (body, introduce,
    visit, parting, turnsBack, met); `visitHer(how)` is `visitFolk('flaxwife', how)`. Mabel's
    hail (calling to strangers) is hers alone. `folkPrompt` reads "greet the clerk's wife" /
    "tell Agnes the day's coin" / "knock at Agnes's door". `?clerkwife=in|out` pins her.
  - The smoke suite keeps her indoors on every address (`NOON` has `&clerkwife=in`), as Mabel
    is, so no other scenario's screenshots or walks change; only `clerkwife` brings her out.
  - The Proving Ground: `wife out | in | free | forget` (also `clerkwife`, `agnes`), `tp
    wife`. `neighbor forget` now forgets Mabel only (it used to drop every meeting).
  - Charter ("Thy Neighbors", and a line under The Two Purses) and CROWNBOUND-Guide.docx
    (rebuilt) tell of her.

- Left Undone (2026-11-30), the owner asked what could replace undone deeds simply vanishing
  at midnight "to benefit the players actual life", and then "build your recommendation" (a
  morning card: carry it / make it smaller / let it go, and an optional reason). What a future
  session must know:
  - The day's turn (`turnDailyList`, state.js — rollover and `postDaily` both call it) moves
    every undone deed of the old list into `quests.unfinished` as `{ text, from, days }`,
    `days` being how many days those words have gone undone (a carried deed carries `missed`).
    The same words are never listed twice. A waiting deed nobody settled simply keeps waiting.
    The load says how many were left ("2 deeds left undone yesterday wait at the Quest Board").
  - The board shows them at its top, in a "Left Undone" block (panels.js `unfinishedBlock` /
    `bindUnfinished`), one row each: an optional reason (Too big · Forgot · No time · Didn't
    want to — `MISS_REASONS`), then Carry to today · Make it smaller · Let it go
    (`settleUnfinished(i, fate, { text, reason })`). Make it smaller asks for a first piece he
    could start in two minutes; unchanged or blank words are refused. Carry and smaller
    land on today's list unless that hour would pass the day's 16 hours (let go always works). From two days undone the
    row says it is probably too big and "Make it smaller" becomes the primary button.
  - NOTHING IS PAID OR TAKEN: no XP, coins, streak or stamina either way (Claude's reading of
    the owner's ADHD and "healthy" brief: penalties breed avoidance; partial credit would
    cheapen the honor system). A carried deed done today pays as any deed.
  - Each settling is kept in `misses`; `missReasons(30)` tallies the last 30 days' reasons and
    the block ends with that pattern and one suggestion for the commonest (`REASON_HINTS`).
  - Mabel's advice speaks of it first after a wound. The Charter's Law of the Land and
    CROWNBOUND-Guide.docx tell it. Smoke hooks: `[data-undone="i"]`, `[data-reason]`,
    `[data-carry]`, `[data-shrink]`, `[data-shrink-input]`, `[data-shrink-post]`, `[data-let]`,
    `[data-undone-pattern]`.
  - (Since The Calendar, 2026-12-02, the two notes below are history: the when & where box and its
    chips are gone — a deed is set at an HOUR of the board's calendar with a place, and its `plan`
    is written from the two. What reads a plan reads it as before. See "The Calendar".)
  - When & where (2026-12-01, the owner: "add the time and place idea to the board" — the
    third idea of the list he was first given, an implementation intention). Any undone deed
    on today's list has a quiet "When & where?" button; it opens a box (`PLAN_MAX` 40 letters,
    "e.g. after class, at the library") and `planDaily(i, text)` sets `plan` on the deed
    (blank words clear it). The plan then shows under the deed ("When & where: …", with
    Change). A deed carried or made smaller is ASKED at once — its box opens with "It slipped
    once…" (or, if the last plan didn't hold, "The last time and place didn't hold…"); "Not
    now" leaves it without. A deed left undone takes its plan with it into `unfinished`, and
    its Left Undone row asks whether that was the right time and place; the carried deed
    starts without one (asked afresh). Mabel's advice names a waiting deed's plan. Pays and
    costs nothing; no saveVersion bump. Panel state `planFor` / `planNote` (panels.js);
    hooks `[data-plan-open]`, `[data-plan-input]`, `[data-plan-save]`, `[data-plan-cancel]`,
    `[data-plan-shown]`, `.undone-plan`.
  - Chips, marks and the calendar (2026-12-01). The owner asked whether to put Google Maps in the
    when & where box "to have a visual reference so it's less overwhelming"; Claude advised
    against it (a map is more to read, not less; an API key in a page with no server; his routine
    sent to Google; a modern street map on the parchment) and offered three things instead, and
    he said "Create the 3 alternatives". What a future session must know:
    - A plan is still ONE line of words on the deed (`plan`); nothing about how it is kept,
      carried, judged or noticed changed. src/state/plans.js reads it in two halves —
      `splitPlan` cuts at the first comma and tells each half by whether it speaks of time
      (`isWhen`: day-words, before/after, class, a digit…); one half alone is a when if it speaks
      of time, else a where — and `composePlan` puts them back ("after class, at the library").
    - The chips. The plan box shows a When row and a Where row (`planChips()`, state.js): his
      own words first, newest first, then `DEFAULT_WHEN` / `DEFAULT_WHERE` (a student's day:
      this morning, after class… at home, at the library, at the gym, at the courts), six a
      row. Tapping one sets that half of what is in the box (typed or tapped); tapping it again
      empties it. Every plan set teaches both halves (`learnPlan` in `planDaily`; a half over
      `CHIP_MAX` 26 letters is not learned), into `state.planChips`, kept to `CHIPS_KEPT` 8 —
      so a typo falls off on its own. In the save, not the device: they are his life's.
      Panel state `planDraft` (panels.js) holds the box's words across a re-render.
    - The marks (src/ui/placeIcons.js): each where chip, and the plan shown under a deed, wears
      an ink SVG chosen by the place's words; anything unknown gets the waymark. currentColor,
      no ids, aria-hidden (the chip's words say it). A new kind is one drawing in `ICONS` and
      one line in `BY_WORDS`.
    - The calendar: a deed with a plan shows "Add to my calendar", a plain link (target _blank,
      rel noopener) to Google Calendar's new-event page (`calendarUrl`): the deed as the title,
      the where as the location ("at " taken off), today at the hour `planStart` guesses — a
      clock time written in the when ("7pm", "4:30" — a bare 1–7 is the afternoon), else the
      hour its words mean (`HOURS`: morning 9, after class 15, before dinner 17, evening 19…),
      else, or if that hour has gone, the next half hour — an hour long, in the browser's own
      zone (`ctz`). No API, no key, no account: nothing leaves the game until he follows the
      link, and nothing is saved until he presses Save there. Google's editor lets him move
      the time first. (An .ics download, for a calendar not Google's, was not built.)
    - Pays and costs nothing. Charter and CROWNBOUND-Guide.docx (rebuilt) tell of it. The
      `undone` smoke scenario checks the two rows (learned first, no twice, marks on places
      only), taps (two make a plan, one again takes its half out), the plan set by them, the
      mark and the link (its address, title, location, dates, new tab) and what was learned
      (screenshot → scripts/smoke-plan-chips.png).
  - The Pattern (2026-12-01, the owner: "add the pattern line to the Tome" — the sixth idea of
    the first list, "Athleticism deeds: 9 of 10 done. Wisdom: 3 of 8"). A Tome section, "The
    Pattern — the last 30 days" (panels.js `patternSection`, state.js `dailyPattern(30)`):
    daily deeds done of all posted (with a bar), done with a when & where against without
    (shown once any deed has had one; a word when either way leads by 10 points and both
    have 3+), what the deeds done trained and which virtue none did, and the reasons tally
    with its one hint (the board's `REASON_HINTS`). An undone deed names no virtue — virtues
    are named only on completion — so the owner's "N of M by virtue" could not be had; the
    split by virtue is of the deeds DONE, and "Untouched" names the virtues with none (a
    choice the owner may revisit, e.g. by naming a virtue when a deed is posted). Undone =
    each day a deed went undone (`misses`, and deeds still waiting in `unfinished`), so a
    deed carried twice and missed twice counts twice. A completed daily now keeps `planned:
    true` on its history deed, and a miss on its `misses` entry, when it had a plan (older
    entries count as without). Read-only; pays nothing. Hooks `[data-pattern]`,
    `[data-pattern-done]`, `-plans`, `-trained`, `-why`.
  - Mabel notices (2026-12-01, the owner: "add 7 mabel noticing" — the seventh idea of the
    first list). On a friend's visit, after her greeting, she remarks on his deeds by name,
    once a day (`folk.flaxwife.noticed`, a date; state.js `noticedToday` / `markNoticed`; no
    saveVersion bump): flaxwifeTalk.js `notice()`, the FIRST of — a deed that had slipped
    (`missed`) done today ("done at last … well done, truly"); a deed waiting in Left Undone
    ("was left on the board … No shame in that. Carry it, or cut it smaller."); a carried deed
    two or more days undone ("again? … small enough to start before supper"); a carried deed
    once ("back on the board … a second day", or with its when & where, "you said. I'll hold
    you to it"). Never a scolding, never a count of days. A deed's words are clipped to 34
    letters and a plan to 30, so a line stays in her two rows. Her greeting is then said
    alone and the noticing carries the menu; her advice skips its own Left Undone line that
    visit. Pays nothing. `__game.folk.notice` for the suite.

- The Thatcher (2026-11-30) — **SUPERSEDED by The Farmer's Hand (2026-12-12): Roger is the farmer now, his roof
  whole, and thatcher.js, thatcherTalk.js, houses/thatcher.js, `thatch` in the save, `thatchLaid`, `c.today` in use,
  the `thatcher` scenario and the `thatcher` / `roof` commands are gone. Kept as it was written, for the man he was
  and for man.js's ladder and thatching poses, which still stand unused.** The owner, looking at the thatcher's cottage ("what does this house do?",
  then "have the thatcher be an NPC"). He chose, of the options put to him: a man who talks, like Mabel
  (not a mute villager); up on his own roof, coming down to talk; and both roles offered — a neighbor
  with sayings AND a roof that gets finished over the real days. What a future session must know:
  - Who he is: **Roger** (`CONFIG.folk.thatcher.name`; Claude's choice — a very common name in his
    time; first Walter, changed at the merge because the clerk had just been named Walter), older, gruff, a coif and a grey-brown beard, a russet hood thrown back, leather pads over
    his knees for the roof and a leather palm on his right hand. His id everywhere is `thatcher`.
  - The roof is the village's time passing, not a reward. `thatch.begun` (the save) and
    `thatchLaid(now)` (state.js): `roof.first` (12) courses down on the first day, `perDay` (1) more
    each REAL day, played or not, to `courses` (24) — about twelve days. The house is built from that
    count at each load (main.js passes `today: { thatcher: { laid } }` → world.js → `buildVillage(terrainHeight,
    today)` → `raiseHouse(…, today)` → `c.today`), so it changes only between loads, like the rest of
    the day's rollover. houses/thatcher.js `roofPlan(laid)`: the order the courses go on (the twelve
    the house was first built with — the stair — then each strake finished in turn, eave first), the
    course he is at, and the strake his ladder lies on. The roof ladder lies on the thatch; a short
    ladder now stands in the yard at the eave under its foot (`standEaveLadder`), and both move with
    the work from day to day; the burden of yealms hangs beside them, within reach. When the last
    course is laid the ladders are put by against the gables and by day he sits at his spars.
  - THE STREAM OF CHANCE IS KEPT, as at the flax garth: the roof's pieces draw from the house's
    `c.rng` exactly what the first-built roof drew (`drawAsFirstBuilt`: 28 values, thrown away), and
    today's roof is built from a stream of its own — so everything after it in his yard is what it
    was (checked: the yard's pieces, tones and places unchanged). His short ladder, which stood at
    the gable, is still drawn there and lifted out while the roof is going on; the roof's own ladder,
    put by once it is done, is drawn last of all. His front door was made live (`open: 0.5` kept).
    The yealm stack moved to the yard's front corner (along the gable's line) to leave the eave
    ladder's foot clear; its collider moved with it.
  - The figure (src/folk/man.js) is a man's, built as figure.js's woman is, but on two LEGS solved to
    their feet (two bones, knee forward) — the feet planted as hers are while he walks, or on rungs.
    On a ladder the animator is given its rungs in the world (`intent.ladder`) and takes them by
    how high his hips are: each hand and foot steps to the next rung in turn as he rises. His
    owner (thatcher.js) moves only his hips up `hipLine(y)` — the two ladders as one climb, his
    hips standing back from the rungs and leaning in more on the roof's slope. At work
    (`intent.work`): his left hand takes a handful from the burden and lays it, his right beats it
    up with the leggett, every `THATCH` (5.2) seconds. `intent.carry`: a yealm on his shoulder
    (one hand climbs, the other steadies it). `intent.stoop`, `intent.seat` + `spars` (a hazel rod
    on his knee, the spar hook drawn up it and brought down).
  - His day (`thatcherWants`, pure): within before `up` (7) and from `abed` (21); up his roof till
    `down` (18); on his stool between. No chance in it — work is work — and a stranger finds him
    the same. While at work he goes down for another yealm every `trip` (55–95) seconds: down the
    ladders, to the stack, stoops, the yealm on his shoulder, back up (~17 s). `?thatcher=roof|stool|in`
    and `him.pin()` hold him; `him.fetch()` sends him down for a yealm now.
  - Talk: main.js's folk code is now a table, NEIGHBOURS, one entry a neighbour (body, config, words,
    the stances a talk may begin from, what the words want of the world, how the parting is said),
    and one `stepHail`, `visit(n, how)`, `dropCall`, `folkPrompt` serve both. `visitHer` is kept
    (the smoke suite calls it). He calls to NO ONE (`calls: false`, 2026-12-01, the owner: "only
    have him talk to you if you approach him"): a stranger gets no hail and no call box. E at his
    ladder's foot ("call up to the thatcher" / "call up to Roger") has him call "Hold there — I'll
    come down to you", come down (`comeDown()`, stance 'ground') and the talk is staged at the
    ladder's foot; afterwards he goes back up. (`CONFIG.folk.thatcher.hail`/`callFor`/`callGone`
    are unread while `calls` is false.)
  - He faces the man he talks to (2026-12-01, the owner: "the thatcher doesnt look at you"). Off
    his ladder he stood turned to it, and the head's look (man.js) gives up past HEAD_TURN +
    CHEST_TURN + 0.5 — so nothing looked. Now, come down and waiting (`expecting`) or engaged, on
    his feet, not seated, not in his doorway, his body turns to the man each step (thatcher.js,
    after the plan runs). The `thatcher` scenario checks he faces him within 0.35 rad. On his stool or at his door, as hers. Guests' places keep clear of
    the field gate's plough, laid by just out before his house (his front yard opens on the gate).
  - His words (thatcherTalk.js): the introduction (his name; he NEVER asks the man's — 2026-12-01,
    the owner: "when you tell mabel your name the system saves it and then you just automatically
    tell the thatcher your name": the man's reply says "I'm <name>" and Roger takes it, quoting
    Mabel if she has met him; a man with no name yet just says "Good to meet you" and is met unnamed); his one
    piece of counsel ("A roof doesn't go on in a day…"); a visit's three questions — how goes the
    roof (`roofReport`: courses down, to go, days left; "Done." after), any advice (by how his day
    stands, as hers, in his voice — else one of SAYINGS, a different one each day), what is all
    this straw (his craft). "Thou art known as…" is never told by him now (he changes no name).
  - A talk pays nothing, as with her. The Charter's "Thy Neighbors" and CROWNBOUND-Guide.docx tell
    of him. The Proving Ground: `thatcher roof | stool | in | free | fetch | forget` (also `roger`),
    `roof <courses> | done | new` (reloads), `tp thatcher`.
  - Claude's choices (the owner may revisit): his name and look; one course a day (twelve days to
    finish); the front slope only; that the roof goes on whether or not the game is played; his
    hours; the stool by day once the roof is done. (That he called down to strangers was one, until
    the owner took it out, 2026-12-01.)

- The Householders (2026-12-01), the owner: "Add NPCs to all of the houses that dont have them to make
  the world feel more alive." Three of the twenty-four houses had their folk (Mabel; the clerk and
  Agnes; Roger). Each of the other twenty-one now has one villager. How much of a person each should
  be was left to Claude: they are a middle kind — more than scenery (a name, a trade, a day by the
  clock, work that is seen being done, a short talk), less than the three folk (they call to no one,
  come to no knock, ask no name, tell no long story). No rule, reward or number changed;
  `folk.<house id>` is a new optional save key for each (no saveVersion bump). What a future session
  must know:
  - Words. This file and the code call them **householders**; what the player reads says neighbors,
    or their trade. "The folk" is still the three who came first, and "the elders" (in comments)
    means those three as against these.
  - Who they are is data: `HOUSEHOLDS` (households.js), one entry a house — `id` (the house's),
    `name`, `title` (their trade, as the prompt and the speech box say it: "the potter"), `sex`,
    `seed`, `size` / `stoop` / `pace`, `look` (handed to buildWoman / buildMan), `hours` { up, rest,
    abed, noon? }, `slot` (seconds at a station), `stations` [{ at: [u, v], to | face, chore, eye, w?,
    bring? }], `rest` { at, to | face, seat?, chore } and `ajar?`. Every place is in the house's own
    frame (layout.js houseToWorld), so a station is set down beside the thing it is work at: read the
    house's build() for where that stands. `avoid` [[u, v, r]] names spots a yard's ways keep clear
    of beside what stands there (the goodwife's go round where the old cottar stands at her well).
    The 21 (their chores are the stations in order):
    - `reeve` Gilbert, the reeve · up 6, at ease 18, abed 21 · tally / setdown / oversee / fork · ease: whittling, seated
    - `alewife` Alice, the alewife · 6:30, 19, 22 · stir / wipe / sweep · ease: stands
    - `potter` Osbert, the potter · 6, 18:30, 20:30 · stoke / setdown / dig / tend · ease: oversee
    - `wright` Adam, the wright · 6, 18:30, 21 · hew / hammer / chop / tend · ease: tally
    - `turfhut` Godwin, the old cottar · 6:30, 17:30, 19:30 · hoe / groom / haul (at the stone house's well, over the lane) · ease: lean
    - `wellhouse` Edith, the goodwife by the well · 6, 18:30, 20:30 · haul / pour / gather / sweep · ease: spin
    - `newhouse` Tom, the young builder · 6, 18:30, 21 · dig / daub / hammer / gather · ease: oversee
    - `goosewife` Maud, the goose-wife · 5:30, 18, 20 · scatter / tend / scatter / hoe · ease: spin
    - `oxhouse` Stephen, the ploughman · 5:30, 18:30, 20:30 · fork / tinker / chop / fork · ease: lean
    - `cruckhouse` Joan, the goodwife of the orchard · 6, 18:30, 21 · gather / reach / sweep / setdown · ease: spin
    - `dairy` Margery, the dairymaid · 5, 18, 20 · churn / reach / groom / limewash / tend · ease: spin
    - `cottar` Emma, the cottar · 5:30, 18:30, 20 · hoe / scatter / reach · ease: spin
    - `beekeeper` Simon, the beekeeper · 6, 17:30, 20:30 · tend / gather / setdown · ease: plaiting a skep, seated
    - `shepherd` Hob, the shepherd · 5, 18:30, 20:30 · crook / fork / setdown / setdown · ease: crook
    - `carter` Jordan, the carter · 5:30, 18:30, 21 · fork / tinker / hammer · ease: oversee
    - `widow` Sibyl, the old herb-wife · 6:30, 17:30, 20 · gather / reach / setdown / tend · ease: spin
    - `ovenwife` Lettice, the baker · 4:30, 17, 19:30 · peel / tend / grind · ease: stands
    - `swineherd` Edric, the swineherd · 5:30, 18:30, 20:30 · pour / scatter / hoe / fork · ease: lean
    - `hayward` Piers, the hayward · 5:30, 19:30, 22 · oversee (the pinfold) / lean (the strip's fence) / oversee (the field's corner) · ease: whittling, seated
    - `collier` Grim, the collier · 4:30, 18, 23:30 · rake / dig / setdown / chop · ease: lean, by his clamp
    - `woodward` Ralph, the woodward · 5:30, 18:30, 21 · weave / tend / hew / setdown · ease: tally
    (The reeve, the old cottar, the ploughman and the herb-wife also take their ease over a nooning.)
  - Their day is the clock's (`householderDay(spec, date)`, pure): within before `up` and from `abed`;
    at ease from `rest` (and over `noon`); else at work — the working day goes by in slots of `slot`
    seconds, a station to each by a hash of the day weighed by each station's `w`, and never the same
    station twice running. (A day's round is worked out whole, slot by slot from midnight, and kept —
    `round()`: each slot hangs on the one before it. The first draft compared raw picks and repeated.)
    It reads `skyClock`, so `?hour=` and the test world's clock move them. `?village=in` keeps them all
    indoors and `?village=out` all at work round their stations whatever the hour (world.js
    `folk.village`); `h.pin('in' | 'out' | null, { at: station | 'rest', atOnce })` does it for one.
  - One body for all of them: householder.js `createHouseholder`. As the housewife's, what they are
    in the middle of is a `plan` — a list of steps, each `(dt) => done`: out at the door, `route(to)`
    (a way across the yard, found as they set out), `turn`, `sit` / `rise`, `takeUp(chore)`. They look
    at the hour every second and a half and, when it would have them elsewhere, go. A load sets them
    where they belong, unseen (`place()`). On a way they stop for a man stood before them (three
    seconds, then on: he is put aside by their collider — their patience comes back only once he is
    out of the way; given back as soon as they moved, it had them stop at every step); a man stood on
    the very mark they are bound for is waited out, never pushed on to; spoken to, they stop and turn
    to him. Going in they duck a low lintel and take on the dark of the house (`anim.dim`, only in
    the doorway itself). Out of doors each is a circle collider (r 0.28) that joins and leaves the
    world's list — at its HEAD (`unshift`): player.js puts him out of each collider in turn, and
    the walls and fences must have the last word, or a villager's body drove him into a wall.
    `h.state()` is the smoke suite's window on all of it.
  - Ways about a yard (yardpath.js `makeYard`): the yard's STATIC colliders (world.js `statics`: all
    but the miller's, the cart's and the plough's) drawn once onto a quarter-pace grid, clearance
    0.32; A* with no squeezing between corners, pulled taut, each way kept once found. The yards
    stand closer than their plans suggest (the alewife's vat is 0.6 from the clerk's rain butt; the
    beekeeper's skeps back onto the shepherd's house; a tree stands in the new house's front yard),
    so a new station must be tried in the WORLD, not on the house bench: the `households` scenario
    fails a spot that is hard against something, or reached only by a long way round — from the door
    or from any other of their spots. (The baker's oven and her cooling board were three paces apart
    and twenty-one by the only way the grid found: a tree off her gable left a gap a hand too narrow.
    Her board was stood 0.35 nearer the lane — one of the two pieces of scenery this change moved.)
  - ONE DRAW CALL A VILLAGER (skin.js). A figure is a dozen and more meshes, one a joint — twice
    that with the shadow pass — which was nothing for three neighbours and would be the whole frame
    for a village. `skinFigure(rig.group, rig.cloth)` folds every piece that is always drawn into ONE
    SkinnedMesh with rigid weights whose bones are the rig's own Groups: the animators go on turning
    those Groups and know nothing of it. Left out, and drawn only while shown: whatever is hidden when
    it is called (the tools). Its bounding sphere is set by hand (a pace or two about the feet) so
    none is worked out each frame. Every skin wears a depth material of its own (`SKIN_DEPTH`): in the
    sun's shadow pass three draws everything with one shared depth material, and had to change its
    program at every step from an unskinned mesh to a skinned one. Each villager is about 1,300–1,650
    triangles and one or two draw calls; a view of the green with the village out measured +11 calls
    and +9,400 triangles over the same view with them kept in. Beyond `far` (60) from the player a
    figure is moved every step but its joints are turned only every fourth. The three elders are NOT
    skinned (their work pieces show and hide); no light was added.
  - Chores (chores.js `createChores(rig, D)`): a layer both animators take (`intent.chore`). A chore is
    a round of keys — where the two hands are (in the frame of the feet, in units of shoulder height,
    so one table serves man and woman), lean, crouch, twist — with a tool: laid through both hands
    (`shaft`: hoe, spade, rake, fork, besom, peel, paddle, churn dash, axe, the well's rope), in one
    hand (mallet, knife, switch, float, brush), hung plumb from one (pail, basket), planted (staff,
    crook), or the distaff-and-spindle of `spin`. A tool held in ONE hand is built along the forearm's
    own line (−y) — built along +z it pointed at the face; a shaft is built along +z from the rear
    hand's grip and laid through both hands. `hit: { t, sound }` names a blow's moment; main.js plays
    `sfx.chop` / `sfx.tap` / `sfx.hoe`, as loud as it is near (and not at all over the opening). `bring`
    on a station is a chore that walks (a pail, a basket, a stave carried). The 37 chores (three of
    them the things carried) are one table (`CHORES`): a new one is a row there, tried on the chore
    bench.
  - Seats. These figures' legs are short: a woman cannot sit a bench 0.41–0.47 high with her feet on
    the ground, so every woman takes her ease standing (spinning, or with folded hands); three men
    sit, on their own house's bench with `rest.seat` set lower than the bench is (0.33–0.37), which
    reads as seated. A low form like Mabel's (0.243) would let anyone sit.
  - Doors. Every house's front door is live now (village.js `doors[id]`, shared by `hold(who, angle)`
    as the clerk's and his wife's is). Twenty-one are cut doorways (`live: true` — daub walls: the
    three elders' and eighteen of the householders'). The cob, stone and turf houses (`cottar`,
    `wellhouse`, `turfhut`) cannot be cut: cottage.js `live: 'flat'` hangs the leaf (or the turf hut's
    hurdle) on a pivot on the wall's face, swinging OUT, over a dark plane, and its `doors` entry says
    `flat: true, depth: 0` — whoever lives there is lost to sight at the wall's face. A leaf that
    swings out sweeps the doorstep: it is opened wide before they step up to it and pulled to only
    once they are clear, and they start their ways further out before it (1.3, not 1.0). THE STREAM OF
    CHANCE IS KEPT: every `open`, colour, hinge and width on those door calls is what it was, and all
    21 houses were compared piece for piece before and after — walls, yards, colliders, smoke and the
    next number of each house's stream the same, only the door's own pieces changed (three reviewers
    built all 24 both ways and found the same). By day a door stands ajar (`ajar`, 0.62; the
    alewife's wide) and is shut at night. Two doorways show NO fire (`lit: 0` on the door call): the
    new house's, whose hearth is not laid, and the hayward's, whose hearth is cold — both were dark
    at night before, and a cut doorway's default would have lit them.
  - ALL THE LEAVES ARE ONE MESH. Twenty-four leaves each on a pivot of its own were 47 meshes (bake()
    splits what casts a shadow from what does not), half of them drawn again by the sun — more than
    the villagers cost. village.js folds them into one skin (`village-leaves`, skin.js) whose bones
    are the pivots: `hold()` goes on turning the pivots exactly as before. It throws no shadow and is
    never culled. `village.doors[id].pivot` is still the thing to read or turn; there is no leaf mesh
    under it any more.
  - One piece of scenery went: the dairy churn's fixed dasher (dairy.js). It is in Margery's hands now
    when she churns, and a second one standing still in the tub read as a pole she slid her hands on.
    Taking it out draws nothing from that house's stream. (And one moved — the baker's board, above.
    The potter's map note says "gray pots" now, as the rest of what the player reads is spelled.)
  - Talk. main.js's NEIGHBOURS table holds them too — one entry a householder, `light: true`,
    `calls: false`, `talksAt: ['work', 'rest', 'afoot']` — so a talk is staged by the same `visit()`
    (the guest's place, the eye, the speech box, the keys back a beat late). What `light` changes: the
    meeting's toast is plain, not gold; a nod is told of only from one who knows him, and at most
    once in `CONFIG.householders.nodEvery` (25 s) across the whole village — a stranger's glance is
    seen, not told; and a knock at their shut door is `knockAt()`: he steps up and raps, and is
    answered through the door by a toast ("The dairymaid calls through the door: …" — by name, once
    met). `b.attend()` stops a householder on a way the moment E is pressed (the three elders stop of
    themselves when he comes near; these do not). Spoken to at their work they turn from it to him;
    seated, they only look round. Prompts: "greet the potter" · "talk with Osbert" · "knock at the
    door" / "knock at Osbert’s door". Two things visit() and knockAt() learned in review: the talk's
    invulnerability is set AGAIN as the talk begins (a roll he was in when he pressed E ends by
    taking it back — and the reeve's fold is within a rat's leash of the granary), and a knock reads
    their stance again before it is answered (their rising hour may come as he steps up).
  - Words (householdWords.js; scripts in householdTalk.js). A meeting is three lines: their first
    words under their trade ("The potter") and his reply — each villager's own (`first`, `reply`: the
    first draft gave all 21 one pattern and one reply, and by the fifth meeting the mould showed) —
    then, met as they name themselves (a talk left before that keeps nothing), who they are. His name
    they have from the neighbours or go without ("neighbor"): asking it is the elders'. A visit: a
    greeting (`hello[0]`; `hello[1]`, the evening's, only at their ease from four in the afternoon —
    four of them rest over a nooning), then "What are you about?" (the line for the station he finds
    them at, `work[i]`, or `ease`), the one question that is theirs alone, "What news in the
    village?" (three pieces each, one a day), goodbye. Each line was checked against what stands at
    its station — by hand, and then by a reviewer who built every house in node and measured (the
    herb-wife now reaches at the rod her bunches hang from, the carter knocks at his cart's wheel, the
    wright stands at the open half of his lean-to) — move a station and its line moves with it. And
    against their own bodies and hours: no woman says she sits (none has a seat), nobody says they
    never sleep who is abed by nine. Plain "you"; American spelling; nothing out of period; a line
    within 118 letters whatever his name; the village's name only from `CONFIG.realm`. The suite reads
    every fixed line, and every branch of every answer over 270 ways a day can stand, for length,
    three British spellings, a year, a stray brace and a hole ("undefined"); plain "you", the period
    and the village's name are kept by eye (two answers stand at exactly 118 letters).
  - The question that is theirs alone (`ANSWERS`, from `facts()`): each reads how his real day stands
    and says it back in their own terms — the game's purpose, in twenty-one mouths. Gilbert: the
    weekly bounty · Alice: deeds done today · Osbert: a deed left undone ("make it smaller, and fire
    it again") · Adam: a waiting deed and its when & where · Godwin: which virtue runs ahead and which
    lags · Edith: how many of the village he knows, and where to find the next · Tom: days played ·
    Maud: rats killed today · Stephen: the strip's job (and the plough, on a tilling day) · Joan: the
    monthly campaign · Margery: the day's first deed (strength is made by spending it) · Emma: his
    purse, and the sacred rule · Simon: whether anything was put into savings this month · Hob: the
    moon tonight (her true phase) · Jordan: the roads, the Map, the chapwoman's hours · Sibyl: a
    wound, or how today's rising was judged · Lettice: loaves in the chest · Edric: whether the dummy
    was struck today · Piers: the strip's ridges done · Grim: whether today's fire has caught (never
    the streak's count) · Ralph: the Epic and how far it stands. None of them pays or takes anything.
  - What the village now says of itself (keep to it): Tom is Stephen's son; his house wants its
    hearth yet and the last of its daub, and he weds Cecily, Maud's daughter, when the hearth is laid;
    Adam cut his frame (and only watches him daub it) and Roger laid his roof before he began his own
    — said so that it stays true when Roger's roof is done; Roger has a jug of Alice's at his own door
    of an evening (he is on his stool there, not at hers); the reeve's brother has asked Mabel twice
    (her story's own fact) and Piers once pounded the reeve's cow; Sibyl was midwife to half the
    village and she and Godwin are its oldest; Godwin draws water at Edith's well; Lettice bakes the
    chapwoman's loaves; Emma spins WOOL for Mabel (whose own thread is flax); a young sow of Edric's
    roots under Joan's trees (his old sow is at home); Jordan carts Osbert's pots, Margery's cheeses
    and Grim's charcoal; the clay digs gray and fires red; the charcoal goes to "the smith, away in
    the town" — which town is still the owner's to say (IDEAS.md, The Smith's Town); Stephen's oxen
    are Bran (the black) and Broad (the red), Margery's cow is Rose. Things that are always drawn are
    never said to be otherwise: the alewife's bush is always up, the geese are always on the pond,
    the kiln and the clamp always burn. No lane runs up to the hill houses (the woodward says "over
    the open hill"), and "north of the green" on the Map is not the knot the code calls `north`: the
    well-wife's directions were checked against the Map's own compass (layout.js NORTH).
  - Checked against the other walkers: no spot or way of theirs comes within 0.8 of the clerk's road,
    2.3 of the chapwoman's two roads (her cart is wide), or 1.6 of an elder's bench, marks or door.
  - The smoke suite keeps them indoors on every address (`&village=in` on `NOON` and on the few loads
    that do not use it); only `households` brings them out.
  - Charter ("Thy Neighbors") and CROWNBOUND-Guide.docx (rebuilt — "The villagers") tell of them. The
    Proving Ground: `villagers out | rest | in | free | forget [house or name]`, and `tp <house id>`.
  - Claude's choices (the owner may revisit any): one person a house, their names, trades and hours;
    that they are a lighter kind than the three folk; that a meeting does not ask his name; what each
    one's question reads; the village's gossip; that only neighbours who know him are told of in
    toasts; that meetings are written to the history (the Chronicler will tell of them); the collier
    awake till half past eleven and the baker up at half past four.
  - Not done (ask first): families seen (Cecily, a child, a second figure in a house), villagers on
    errands beyond their yards or visiting one another, any of them at the cart or the alewife's of an
    evening, a light in the hand after dark (at ease in the dark they are lit by the night alone),
    reactions to the weather or to a swung stick, the AI's words (v2), and the Tome listing who is known.

- The Vow (2026-12-01), the owner asked for ideas "for helping with people's addictions", was given
  ten, and said "Implement ideas 1 through 5 and 10": (1) the vow — "not ___" or "no more than N a
  week", total days kept that never reset; (2) a slip, not a fall — the next morning, what came
  before it, one thing to try, the vow still stands, nothing taken; (3) the ten-minute candle —
  "I feel the pull" lights a candle in the hovel, breathe with it, his own list of things to do
  instead, "it passed"; (4) the trigger ledger — the pattern read back, and if-then plans on the When &
  Where chips; (5) sleep and coin side by side, and the clerk's wife asking to put by what it kept;
  (10) privacy — never sent to the Sage or Chronicler, named in code, out of the save export unless
  chosen. NOT built (he left them out): pilgrim tokens / a sapling that grows (6), a confidant villager
  (7), a real friend one tap away (8), help lines (9). It answers the open questions of The Vices in
  IDEAS.md — not the "going past it weakens your guy" of that note: Claude advised against any cost
  for honesty (the abstinence-violation effect; an honor system where logging costs you is an honor
  system nobody logs in), and the owner's pick kept that out. What a future session must know:
  - Where things are. src/state/vow.js READS a vow (pure, plain node); state.js changes it (the
    "the vow" section: swearVow, editVow, forgetVow, markVowDay, settleSlip, lightCandle, noteUrge,
    putOutCandle, tendCandle, gaveInAfter, addInstead / removeInstead, addVowPlan / removeVowPlan,
    putVowCoinBy, vowChips, insteadChips); src/ui/vow.js is the panel; structures.js `HOVEL.candle` /
    `furnish` the candle (its own Group of kept meshes — the bake leaves it whole); world.js the E-spot
    (`id: 'vow'`, kept out of reach of the wake spot, where E must stay the cot) and `setCandle(left)`;
    main.js `stepCandle` (every half second, OUTSIDE the paused block: it burns under a panel too).
  - One rule for both kinds: a vow of "not at all" is a limit of 0 a week. `days[date]` is the uses
    that day (0 = clean). `dayVerdict`: none → kept; some → kept while `weekUses` (Monday to that day)
    ≤ limit, else slip. So a change to Monday can change Wednesday: every mark re-reads the slips
    (`syncSlips`), which keeps one record a slipped day and drops the record of a day no longer over.
  - Days kept can be backdated when it is sworn ("Days already kept", ≤ `keptBackMax`): `begun` moves
    back and those days are marked 0. Days before `begun` cannot be marked. The month's line counts
    marked days only ("24 days kept this month · of 26 marked · 3 not marked yet") — an unmarked day
    is not counted against him.
  - The slip card shows a slip from a day BEFORE today, not yet looked at (`slipsToLookAt`); today's
    slip waits for the morning (the idea's own words). The load says once a day, without its words,
    "A slip waits by the candle on thy shelf." "Plan for next time" settles it and opens the plans.
  - The candle: `vow.candle.lit` (ISO) in the save, so it burns across a reload; a load after it would
    have gone out puts it out with a word. Each candle lit is an urge in `vow.urges` (what came before,
    where, what instead, and the outcome: 'passed' — by "It passed" or by the clock — or 'gave', which
    marks a use on the urge's day). "It didn't pass" (`gaveInAfter`) can still be said of the last
    candle for twelve hours. The HUD shows the minutes left under the streak (`#hud-candle`), never the
    vow's words. The panel's breathing (in 4 s, out 6 s, a CSS animation) and the shelf flame's swell
    (world.js update) keep the same 10-second beat. No light was added: a glow sprite.
  - If-then plans (≤ 3): "If <when>, <where> — <then> instead." The when and where chips are the vow's
    own learned words, then the Quest Board's learned when & where (read, never taught by the vow — the
    board stays free of it), then `VOW_WHEN` / `VOW_WHERE`. The "then" is from his instead list
    (`DEFAULT_INSTEAD` until he has his own; newest first, ≤ 8).
  - The pattern (30 days): the hour band most pulls come in (morning / afternoon / evening / late at
    night), the trigger most often before them (urges and looked-at slips), the place he says most; said
    in a sentence only once there are three things to read. One hint (`TRIGGER_HINTS`) for the top one.
  - Sleep side by side: each night in the Sleep Ledger with a morning belongs to the day its bedtime
    less six hours falls on (`nightOf`: 1 AM is still the night before), and is set beside that day's
    verdict — averages after kept days and after slips, compared once each has two nights.
  - Coin: `cost` (what a day of it costs, optional) × clean days (uses 0) = coin kept; `putBy` what of
    it has gone into savings. "Put N into savings" (the panel) and the clerk's wife (clerkwifeTalk.js
    `putByVow`: once a day — `noticedToday('clerkwife')` — at the start of a friend's visit, not the
    meeting) both call `putVowCoinBy`, which is `logMoney('save', n, 'kept by the vow')` — the same
    day-book entry as "Into savings" — and remembers it. She says "your vow", never its words.
  - Privacy. Nothing about the vow is written into `history` — the Chronicler reads only history and
    the sleep log, and the Sage is sent only a deed's words, so neither ever hears of it (a deed he
    posts about it himself is his choice). `exportSave({ vow })` leaves `state.vow` out unless asked:
    the Tome's Scribe has a "Put thy vow in the copy too" box (shown only with a vow; unticked by
    default; reset on close). `importSave` of a copy without a vow keeps the vow already there. The dev
    mirror (a file on his own disk) keeps it (`exportSave({ vow: true })`). The day-book note "kept by
    the vow" says that a vow exists, not what it is.
  - The one line of caution (setup and the Charter): drink or pills — don't stop all at once without a
    doctor; cut down instead. Kept because stopping some things suddenly is dangerous; the help lines
    (idea 9) were not asked for and are not in the game.
  - It pays nothing and takes nothing. Do not give it XP for kept days without the owner: a reward for
    a day kept is a cost for a day slipped, and an honor system with a cost for honesty is lied to.
  - Copy voice: plain modern English (since Plain Speech); the slip is never scolded; the words "a slip
    is one day" and "the vow still stands" are the point of it. The big count is set in Palatino (IM
    Fell's old-style 1 reads as I — the damage numbers' reason).
  - The Proving Ground: `vow` (how it stands), `vow swear <words>`, `vow kept <days>`, `vow slip`
    (yesterday), `vow burn` (the lit candle out now), `vow forget`; `tp candle`. Smoke scenario `vow`.
  - Renamed (2026-12-14, the owner: "when you left click on the vow add a way to rename it"): a click on the vow's words at the top of its page opens a box in their place — Enter or Rename keeps the new name (`editVow({ text })`: only the words change, every day kept stays), Cancel keeps the old; an empty name is refused. Hooks `[data-vow-words]` (a button now), `[data-vow-rename-input]`, `-save`, `-cancel`; the `vow` scenario checks it.
  - Not done (ask first): rewards or tokens for days kept (idea 6), a villager who asks after it (7 —
    Agnes only asks after the coin), a real friend one tap away (8), help lines (9), several vows at
    once, notifications or reminders outside the game, the vow on the Map.

- Plain Speech (2026-12-02), the owner: "cut the old english vocabulary turn it to modern, its too
  confusing. Keep the names of the players." Every word the player reads is now plain, modern,
  American English: no thee / thou / thy / thine / art / hast / dost, no -est and -eth verbs, no
  morrow, abed, naught, ere, nay, aye, anon, 'tis, "Well met", "heartbeats" for seconds. The
  medieval SETTING stays (the village, the miller, wheat, coins, a king); only the language
  changed. What a future session must know:
  - THE RULE FOR NEW TEXT: write it as a person would say it today. Warm and a little
    old-fashioned in what is said is fine; archaic grammar or words are not. This covers the
    narrator's toasts, panels, the Charter, the opening, every villager's lines, the test world's
    replies and the AI's output. The Chronicler is now asked for plain modern English with a
    storybook feel (and told no thee/thou/thy, hath, doth, ere or 'tis); the Sage only names keys.
  - Kept as they were (names): every person (Mabel, Agnes, Walter, Roger, Hugh, the 21
    householders, the player's own name), every place (Brackenley, Aldermere, Lake Laney, the map's
    places, the houses' names such as "The flax garth"), the in-world names of things (the Quest
    Board, the Tome, the Charter, the Exchequer, the Treasury, the Sage, the Chronicler, the
    Proving Ground, the Sleep Ledger, the Vow, the Epic Quest), the villagers' trades as titles (the
    reeve, the hayward, the cottar, the collier…), the virtues and the ranks. "hovel" and "cot"
    stay, and so does the British "plough" (it runs through prompts, toasts and the suite; switching
    to "plow" would have to be done everywhere at once — not done).
  - Words that were only vocabulary changed: the chapwoman is **the peddler** (the cart's prompt,
    the Charter's "The Peddler’s Cart", the map, the toasts, the test world's `market`); the
    Treasury's month verdicts read **Strong / Steady / Losing** and an empty month "no entries"
    (the save's keys `fat` / `held` / `bled` / `unreckoned` are unchanged); "hoard" is "savings";
    the Well-Rested "boon" is a "bonus"; the Sleep Ledger's tags read "well rested" / "up too
    late" / "morning not logged"; the Tome's metaphor headings keep their names with a plain
    subtitle ("The Scribe — back up your save", "The Reins — camera speed"). A craft word a
    villager or a map note still uses (yealm, spars, leggett, skep, pinfold…) is explained in the
    same line the first time.
  - No rule, reward, number, id or save key changed. Speech-box lines are still kept within about
    118 letters with a 20-letter name; the `households` scenario still reads every householder
    line. CROWNBOUND-Guide.docx rebuilt (it was already in plain "you"; its quotes of the game's
    buttons and verdicts follow the new words).
- The Calendar (2026-12-02), the owner: "create a calender system in crowbound, and instead of the
  when and where and have the user create the tasks and in the hour of the calender instead of just
  saying it in general. The AI uses haiku 5.5 to determine what type of task it is but only if that
  costs less then 0.005 cents per use of determining a task. Each type of task will show up as a
  different color strength red. Wisdom yellow, intellegence blue, influence purple. on the calender.
  you will also say the where part and it will format it in the same box you as the task under it."
  No rule, reward or number changed; `quests.ahead`, and `hour` / `where` / `virtues` on an undone
  deed, are new optional fields (no saveVersion bump). What a future session must know:
  - The board's Daily Quests block IS the calendar (panels.js `calendarBlock` / `bindCalendar`): a
    strip of days (today and the next six, `CONFIG.quests.calendarDays` 7), the day's name and the
    colours' key, a tray of deeds with no hour yet, and the 24 hours in a scroll of their own (kept
    across a re-drawing; brought round to the hour that matters — one just set, an open deed's, the
    hour now). An hour's "+" opens the form: the deed, the place (with his places as chips), the
    four virtues, "Set at 3 PM". A deed's box shows its words, the place under them, its virtue in
    small letters; it opens to move it (an hour select and the place), change its virtue, take it
    down, send it to Google Calendar (`calendarUrl` with its exact hour), and — on its day only —
    Mark Complete (disabled until a virtue is named). A done deed's box is struck through.
  - The colours are the owner's: Athleticism red (he said "strength": its old name), Intelligence
    blue, Wisdom yellow, Influence purple — ui.css `.v-ath` … `--vc` (the box) and `--vt` (the
    ink that reads on it); a second virtue is a band down the box's right edge (`.v2-*`, `--vc2`).
    An unnamed deed is a dashed parchment box ("no virtue named"). The virtue's name is written on
    every box too, so the colour is never the only sign.
  - The virtue is named when a deed is SET, not when it is done (it is its colour). With the Sage
    appointed and under the limit, a deed set without a virtue ticked is sent to him
    (`askSage`, once a sitting a deed): "the sage is reading…" until his verdict colours it ("The
    sage names it …"); a silence, a refusal or a garble leaves it for the player. A virtue ticked by hand
    is never sent. Any undone deed of the shown day with no virtue (the opening's oath, the test
    console's, one carried from before the calendar) is sent once when the board is drawn. Done,
    a daily pays the virtues it was set with (`completeDaily(null, i)`); the picker at completion is
    the weekly's and the monthly's alone now.
  - The owner's cost limit: "only if that costs less than 0.005 cents per use" — read literally,
    0.005¢ = $0.00005 (`CONFIG.sage.maxCents`). Haiku 5.5 is $0.10 / $0.50 a million tokens
    (`CONFIG.sage.price`, to be changed with the model), so a judgment of ~200 tokens in and ~4 out
    is ~0.002¢. sage.js prices every judgment BEFORE asking (`estimateCents`: the prompt and deed
    at three letters a token — English runs about four — plus framing, or the last judgment's
    measured tokens if higher, and the reply at its ceiling, `maxTokens` 8): at most ~0.003¢ for a
    120-letter deed. At or past the limit he is not asked (`tooDear`): the form says so and the
    player names it. After a call the reply's `usage` is priced and kept in localStorage
    `crownbound_sage_cost` (the device's, beside the key; `lastJudgmentCost`), shown in the Tome
    ("his last cost 0.0019¢ (182 + 3 tokens)"). The prompt was cut short for it (`JUDGMENT`), and
    thinking is turned off (`CONFIG.sage.thinking`): Haiku 5.5 thinks unless told not to, and
    thinking is paid as output. Should the owner have meant HALF A CENT ($0.005), raise `maxCents`
    to 0.5 — nothing else changes.
  - Found on the way and fixed: since the switch to Haiku 5.5 (2026-11-16) both the Sage and the
    Chronicler read `content[0]` as their answer, and a thinking block can stand first — the Sage's
    16 tokens could be spent thinking before a word was written. Both now take the first TEXT block
    and send `thinking: { type: 'disabled' }` (the Chronicler's `CONFIG.chronicler.thinking`). Not
    tried against the real API here (no key in the container): the suite's stub returns a thinking
    block before the text, and the Haiku 5.5 documentation allows `disabled` at its default effort.
  - The state (state.js "the calendar"): `postDaily(text, { date, hour, where, virtues })` returns
    the deed (or null: blank, a day off the calendar, a day full); `deedsOn(date)`,
    `calendarDays()`, `scheduleDeed(date, i|deed, { hour, where })`, `nameDeedVirtues(date, i|deed,
    keys)` (an empty list unnames it), `removeDeed(date, i)`. A deed's `plan` is rewritten from its
    hour and place whenever either is set (`deedPlan`: "at 3 PM, at the library" — a place without
    its own little word gets "at"), so Mabel's notice, the wright's answer, the Left Undone row
    and the Pattern's `planned` read it as they did. `turnDailyList` now also brings the day's
    `ahead` deeds onto the board and leaves undone any day ahead that went by unopened; undone and
    carried deeds keep their `virtues` (a carried or smaller deed keeps its colour, and comes back
    without an hour: the board opens its box and asks for one). `misses` keep `virtues` too, for
    the day a pattern by virtue is wanted (the Pattern still splits only the deeds DONE by virtue).
  - The places learned: `whereChips()` — his own places first, then `DEFAULT_WHERE`, "the courts"
    and "at the courts" counted once. The when chips are gone from the board; `planChips.when`
    stays in older saves and the vow's if-then chips still read it.
  - Claude's choices (the owner may revisit): a week of days (today and six ahead) rather than today
    alone — most sittings are evening ones, when tomorrow is what wants planning; whole hours, not
    half hours; 24 hours shown, scrolled to the hour now; a deed with no sage must have its virtue
    named before it is set (the colour is the point); the Sage asked for unnamed deeds as the board
    is drawn; "Add to Google Calendar" kept from Quick Plans; the virtue's name written on the box.
  - Not done (ask first): a reminder when a deed's hour comes in the game, deeds of more than an
    hour (or minutes), past days on the calendar, moving a deed to another day, the Pattern by
    virtue (the data is kept now), and the AI for anything but naming a virtue.

- Highstrand University (2026-12-02), asked for by the owner: "Aldermere is going to be the map of
  the swordsmen. I want you to make a fantasy themed university that is nice, has green vines
  hanging from bridges, is built with castle architecture with kind of a tan beachy look to make it
  look relaxing and like a cool nice place to study, and has different buildings for different
  majors … at least 2 floors … spread out … Just start with the Computer Science building … The
  teaching will be in classroom format … 10 different computer science classes with basic,
  intermediate and advanced … a counselor standing at an entrance congratulating you on your
  journey there. Then she asks you if you already have a major in mind or want help picking one,
  or want to enroll in gen ed." And, the same night: "the university will be located on the top of
  the Grimfells mountains, you will most likely have to buy a horse in Hollin Cross and then from
  there go north to the left side of the lake to the mountains as the fastest way there … all
  majors will be how they are in real life with fantasy dress up … lesson outlines pre written but
  a teacher is teaching it in a classroom; you can ask the teacher questions and the teacher uses
  AI to answer them; for CS you have a virtual computer that goes full screen when you need to work
  on something. Make the learning as engaging as possible: encourage note taking, question asking,
  and problem solving, and they can actually take the information they learn from the game into
  the real world. Make the question asking press to talk … or you can type it." What a future
  session must know:
  - **The setting rule bends here, and only here.** The university teaches real subjects as they
    are studied today (JavaScript, git, SQL, AI), in fantasy dress: sandstone halls, "the slate"
    on each desk (a real code editor). Everywhere else the 1250 rule stands. No year or country is
    named in it either.
  - **Places.** Brackenley is no longer the only walkable place: Hollin Cross (the horse dealer's
    yard) and Highstrand are scenes of their own (each its own THREE.Scene and createSky), built
    the first time he goes there (main.js buildPlace, a dynamic import — the campus is heavy) and
    rendered instead of the village while he is there (`place`, `away`). enterPlace() moves the
    player's mesh into the scene and swaps what he walks on: player.groundAt, player.bound (no
    longer a fixed 78 about the origin), player.ledges, and the camera's setGround / setInterior
    (now a room or a function naming the room a point is in) / setGuard. While he is away the
    village is not stepped at all — the folk keep their days by the clock and are where the clock
    says when he comes home. The save keeps where he was (`travel.at`) and a load begins him there.
    Spent away from home, he is carried home in a fade and wakes abed (beginHomeward → hurryHome).
  - **The roads.** Travel is from the Map's new roads row (M), at Hollin Cross's signposts, at the
    campus gate, or at his horse. A journey is told on the map itself (ui/journey.js): the road
    north leaves Hollin Cross up the west shore of Lake Laney to Highstrand, on the realm sheet
    (map.js ROAD_NORTH, PLACE_AT; Highstrand a new place, its glyph a domed hall). Seconds a road
    takes are CONFIG.travel.seconds, walking and riding; home to the university walks 30s and
    rides 10.5s. **A horse is the fastest way, not the only way** — walking is never refused, so
    the classes are never behind a purse. The horse is 150 coins (CONFIG.travel.horse.price) from
    Hugh at Hollin Cross: comfort and speed, never virtue (the sacred rule).
  - **Floors.** The Hall has two storeys, a stair and a bridge over a path: the ground is asked
    from where he stands (floors.js groundAt(x, z, fromY)), colliders may carry a height (y0/y1:
    a lintel stops no one, the ground floor's walls do not stop a man upstairs), and he may step
    off a ledge and fall (player.ledges). The village passes no fromY and has no heights: it is
    exactly as it was.
  - **Sitting at a desk** is a new player mode, 'desk' (player.sitAtDesk / leaveDesk; playerAnim
    DESK — on a chair, forearms on the desk). A movement key stands him up.
  - **The classroom** (school/classroom.js) runs a lesson's script in the speech box: says (and the
    board written up, mirrored on the readable board card), quick checks (a wrong pick hears why
    and tries again), notes in his own words (the notebook), an explain-it-back (read by the AI
    when a key is set; else the model answer beside his), the slate (school/computer.js, full
    screen; its runner judges exactly as scripts/lessons-check.mjs does — keep the two in step),
    and pauses for questions. Q opens the question box, holding V asks aloud (voice.js, the
    browser's own speech recognition — Chrome and Edge), N the notebook, B the board card. Esc
    leaves; his place is kept. The end: the recap, the homework (onto tomorrow's or today's Quest
    Board, in Wisdom's yellow), and, the first time, the lesson itself logged as today's deed of
    Wisdom (posted at this hour and done: +25 XP, +10 coins, the streak — a lesson heard is real
    study). The talk box now ignores keys typed in another box (notebook, question) and while
    body.talk-held is set.
  - **The professors' AI** (ai/teacher.js) is Claude Sonnet 5.5 at medium effort (the owner's
    choice, 2026-12-02; it was Opus 5.5 at low), under the Sage's key, adaptive thinking (its
    default), the server-side refusal fallback on; about a cent an answer, the cost shown under
    each. The model and its price are CONFIG.teacher — Haiku 5.5 is the cheap alternative
    written beside it. Without a key the class runs in full: only the answers are missing (a
    plain line says so, and the question is kept for the notebook).
  - **The lessons** are written, not generated: 10 classes, 51 lessons, 90 exercises
    (school/lessons/, the format in lessons/index.js). Every exercise is RUN by
    scripts/lessons-check.mjs: its solution passes every test and its starter does not. A web
    exercise's page runs in a frame with `sandbox="allow-scripts"` only — never same-origin: the
    save and the key live in localStorage.
  - **The notebook** is his to take out of the game: "Download my notes" writes it all (notes,
    words, questions and answers, homework) as Markdown.
  - The Proving Ground (?test=1) has `go village|hollin|campus` (there at once, no journey),
    `at <place>` (any of the campus's `places`: gate, lawn, hall, lantern, ivy, gallery, bridge,
    belvedere, pond, beach, ledge, grotto, door, dive, dive-low, stream, observatory…; `at` alone
    lists them), `horse give [name] | take`, and `school | school forget | school pass
    <class>`. `tp` refuses away from Brackenley.
  - Only the Hall of Computer Science is built. The other halls stand as plots with scaffolding,
    a treadwheel crane and a sign each (Commerce, General Studies, the Observatory, the
    Greenhouse); the counselor offers every major and says which hall is still being built.
  - Open questions for the owner: whether the other halls' majors should get lessons next, and
    which first (answered since: stamina — none at Highstrand; the model — Sonnet 5.5 medium; the
    horse — 150 coins); Aldermere as "the map of the
    swordsmen" is noted in IDEAS.md (The Four Paths) — nothing else about the swordsman changed.

- The Mountain Campus and the Library under the Falls (2026-12-02, the same day), the owner:
  "make the professor use sonnet 5.5 medium instead. yes the horse should cost 150 coins walking
  around campus should not use stamina and its also a no combat zone. I was thinking the campus is
  more built in with the mountains with platforms to keep some of the buildings up and bridges to
  connect some buildings, steps to go from building to buildings there will still be some flat
  areas but not the whole campus. there should be a lot of places to admire the view of aldermere
  from the mountains. There should be [a] beautiful waterfall that has a small pond where students
  can swim and that small lake leads to the river they should also be able to go cliff diving into
  the pond. You can either swim under the waterfall or go through it or take a door to the right
  of the waterfall to get in the library. Inside the library you can study, read, it has lots of
  books it also has computers, and printers, that you can put out papers that you can use in the
  game, meant for multiplayer later on." What a future session must know:
  - **A place of peace.** At Highstrand no stamina is spent at all (main.js `staminaFree`:
    `player.trySpend` and `player.tire` pass while `place === 'campus'`), and there is no
    fighting: `player.peaceful` (set in enterPlace) slings his weapon across his back
    (`mesh.back`) and refuses a swing with "No fighting at Highstrand — your stick stays on your
    back." (`onActionBlocked('peace')`). Hollin Cross is unchanged. A swing away from Brackenley
    no longer reaches the village's rats and dummy by their coordinates (found on the way).
  - **The layout** (terrain.js; x east, z south): the gate terrace at y −6 (spawn (0, −6, 52.2),
    the counselor, the map board, the hitching rail) and the grand stair up to the avenue and the
    Great Lawn at 0; the Hall of Computer Science unchanged on its terrace, an east platform on
    arched piers over the drop; the Belvedere (the old Library Keep) on its bastion, a stair up to
    its roof at 10; Commerce at +3, General Studies and the Greenhouse at −3, the Observatory on a
    knob at +8 reached by a stair on arches over the gorge; the pond terrace before the crag; the
    stream terrace west. The crag's south face runs along z −44; the falls drop from its lip at
    +14 (x −22.8..−16.2) into the pond (centred about (−20, −32), surface −0.4, 4.5 deep under the
    falls, ≥ 4 under both diving lips, a beach south and east). Every terrace edge is a wall with
    heights (walls.js) — the heightfield has no step limit, so a cliff is only a cliff because a
    collider says so; `scripts/bench/campus-node.mjs` stands on 2,820 places and walks eight ways
    from each to prove none can be climbed. Eight look-outs (spots of kind 'view': east, Belvedere
    roof, diving rock, gate, west fall, Observatory, Commerce, Greenhouse) — E turns him to the view
    and a caption names it (main.js `lookOut`, the spot's `view: { at, pitch, line }`).
  - **The water** (player.js; CONFIG.swim): `player.waterAt(x, z)` — the place's surface or null
    (the village: none). Depth 0.25–1.1: wading (slowed, splashing). Deeper: mode 'swim' —
    breaststroke, Shift for the crawl, a tread when still, no stamina, no swing or roll; hold C to
    duck under (up to 6 s); Space hoists him onto a ledge up to 0.9 above the surface. Off a height
    over water he goes in head first (`diving`), plunges, and bobs up; a fall into the water is no
    landing (no thump). Flags: `swimming`, `wading`, `under`, `diving`; events `onSplash` (main.js
    → `sfx.splash` and the place's `splash`) and `onSwimStroke` (`sfx.stroke`, `ripple`). The
    camera keeps above the water (`orbitCam.setWater`). Nothing is offered on E while he swims.
  - **Three ways into the library**, as asked: swim across the pond under the falls to the
    grotto's steps; walk the ledge along the cliff's foot from the west bank, through the spill of
    the falls, into the grotto (`inFalls`); or the dry door in the cliff to the right of the falls
    and its tunnel. The grotto's back wall has the water gate. The library's box is x −34..−6,
    z −66..−48; its floor 0.6, its gallery 4.6.
  - **The library** (campus/library.js the building; school/library.js, books.js, study.js,
    workbench.js, papers.js, librarianTalk.js what it does; main.js "the Library under the Falls"
    the glue): ten class shelves and Further Reading (E: `openShelf` — a class's book compiled from
    its own lessons, a chapter a lesson; FURTHER, 22 real free books and courses with links, which
    could not be checked from the cloud container for want of network access); four carrels on
    the gallery (he sits; `openStudy` — review cards from the lessons heard, Leitner boxes saved
    in `library.study`); four computers (he sits; `openWorkbench` — the slate free: named drafts,
    JavaScript or a web page, Run, Print — his draft, a page he writes, his notes, a chapter's
    summary); two printers. A printed paper is added to `papers` AT ONCE (nothing he wrote is lost
    if he never goes to the tray) and the printer by the computers puts its sheet out over ~2 s;
    E at the printer collects it and shows it (`openPapers`). The tray is not saved. Papers are read,
    renamed, downloaded (a real file) or thrown away in the notebook's Papers tab — N opens the
    notebook anywhere at the university. A paper is plain self-contained data so that it can one
    day be handed to another player (the owner: "meant for multiplayer later on"); nothing else is
    done with papers yet. The librarian is Aldous Penn (an old scholar in spectacles, the keys at his
    belt): an introduction once (`met.librarian`), then where to find things, what to read next,
    how the printers work.
  - Built by four agents at once in worktrees (the water; the campus; the library's building; what
    the library does), merged and wired by the lead. Each agent's worktree was first made from
    `main`, not the branch in hand, and each noticed and reset onto it — brief a future agent with
    the base commit, not only the branch's name.
  - Not done (ask first): lessons for the other majors and their halls; papers handed between
    players, pinned on boards or carried home; sitting in the library's window seat; a breath limit
    under water; weather, or the pond in winter.

- The Jungle Campus and the Scriptorium (2026-12-02, the same night), the owner: "The university
  should not all be together. The buildings and stuff should be close together but not all
  attached. The look I'm going for is to have the university be built in and mixed with the nature.
  I'm going for kind a a jugly vibe with trees. … signs as you go up the stairs as to where the
  classes are. Make the waterfall in a secluded area that you have to hike to get to in a dirt
  pathed path. And don't have the diving boards have people be able to jump from the top of the
  waterfall into the pond. English is the next major. Build it with 10 classes like you did with
  computer science." What a future session must know:
  - **Pads, not one platform.** Every hall and walk stands on a level pad of its own
    (terrain.js `PADS`: an id, its rect, its height, what its edge is — wall, bank or rock — and
    its rail — parapet, balustrade, kerb or the growth itself), close to the next and joined to it
    only by a stair, a walk or a bridge; between them is the jungle floor (`WILD`), lower and rough,
    where nobody walks — the pads' edges stop him (walls.js), and the jungle grows thickest along
    them to hide the line. Kept from before: the gate terrace (y −6), the grand stair (now in two
    flights with a landing at −3, from which walks go west to General Studies and Commerce and east
    to the Greenhouse), the Great Lawn (0), the Hall of Computer Science and its east platform, the
    bridge to the Belvedere, the Observatory on its knob, the library in the crag.
  - **The jungle** (jungle.js): great broadleaf trees on buttress roots with lianas, palms, tree
    ferns, bananas, elephant ears, bamboo, hibiscus and bougainvillea, ferns and mossy rocks — all of
    it TWO meshes (what throws a shadow and what does not) swaying in the wind, with no colliders.
    The air view measured ~112 draw calls and ~366k triangles; views on the ground 41–79 calls.
  - **Signs** (signs.js): chalk boards on oak posts at the foot of the grand stair, on its
    landing, at the fork in the trail and before each hall's door. A hall's sign lists its rooms and
    the classes taught in each ("Upstairs, the Ivy Room: CS 201–203"), READ FROM THE CATALOGUE
    (ROOMS / CLASSES), so a class moved or a hall opened is on the signs at the next load.
  - **The Waterfall Trail** (trail.js; terrain.js `TRAIL`): the falls are no longer in sight of the
    lawn. A dirt path leaves the trailhead behind the Hall of Computer Science (32, 0, −21; two
    carved posts and a sign) and climbs five switchbacks through the jungle — log steps on the bends,
    stones and roots in it — to a fork under the crag (y 7.6), then comes down rough stone steps into
    the glade, ~153 paces in all. It is 2.2 wide and walled on both sides by hidden posts (r 0.3
    every 0.36, y-limited), so the only way along it is the way it goes. The glade (−33..−6 ×
    −44..−21) holds the pond, its beach, the ledge to the grotto and the stream's meadow; the
    library's three ways in are unchanged.
  - **Out of sight** (jungle.js "the screen", its own random stream `makeRng(5150)`, so the rest
    of the jungle is planted as it was): the falls were still seen from the lawn through the
    look-out's clear cone. A belt of lower canopy trees, bamboo and palms with an understory of
    bananas and tree ferns runs along the ridge between the lawn and the glade (about ten above the
    lawn: the look-out at the top of the falls sees the halls' roofs and the sea over it), and a
    hedge stands at the foot of the Scriptorium's north wall in the stream's meadow — walkable
    ground, so it is solid: `buildJungle` returns `colliders` (29 circles) and campus.js adds
    them. The campus bench's `tofalls`, `tofallseast`, `tofallsavenue` and `tofallsscriptorium`
    views look from those places straight at the falls; move a hall or a pad near the glade and
    look again.
  - **The jump** replaces the diving rock (its two lips are gone): from the fork a stair cut in the
    crag climbs to the top of the falls (`FALLS_TOP`, y 13.8), flat rock either side of the stream
    where it pours over, with no rail at the lip. He walks out and goes in head first, ~14 into the
    pond (4.5 deep under the falls) — the dive is the water's own rule (player.js `diving`), nothing
    new. The diving rock's look-out is now "look out from the top of the falls". The Proving
    Ground's `at` lost `dive` / `dive-low` and gained `landing`, `scriptorium`, `trailhead`,
    `trail-mid`, `fork`, `falls-top`.
  - **English** is the second major, built as CS was: `HALLS` in the catalogue (`cs`, `en`); four
    rooms with `hall: 'en'` — the Quill Room (Professor Elena Marsh: ENG 101, 103), the Hearth Room
    (Professor Desmond Abara: ENG 102, 104), the Rose Room upstairs (Professor Iris Vale: ENG
    201–203), the Bell Room upstairs (Professor Julian Thorne: ENG 301–303); ten classes, 50 lessons,
    82 writing exercises (Writing Clearly, The Essay, Reading Closely, Grammar That Matters; Research
    & Argument, Writing for Work, Creative Writing; Rhetoric & Persuasion, Great Works, Capstone:
    Your Portfolio). The major is open (`MAJORS` english, `hallId: 'en'`); general education starts
    with ENG 101 and CS 101. The counselor's talk is read from the catalogue and, the major chosen,
    sends the waymark to that hall's door (main.js `hallWay`, WAYMARKS.hall). A room with no `hall`
    is CS's (the first four were written before there was a second).
  - **The Scriptorium** (enghall.js): on its platform at y 3 west of the lawn, up a flight of steps;
    floors 3.3 and 7.3. Tall arched windows, verdigris roofs over three gables, a rose window over
    the door, a bell tower, and a cloister garden open to the sky with a banyan growing up through
    the building. Each classroom is cshall.js's shape (desks facing a board on the east wall, the
    professor beside it), with its own touch (the Hearth Room's fire, the Rose Room's trellises, the
    Bell Room's ropes). Its furnishing is left undrawn while he is far off.
  - **The writing desk** (writer.js, writecheck.js): an exercise of kind `'write'` opens a sheet of
    paper full screen instead of the slate (computer.js `openSlate` hands it over). Words, sentences
    and paragraphs are counted live and the checks tick as he writes — never a red mark for a
    sentence still being written; one hint at a time; the model answer only after he has had a go;
    "Ask the professor" sends his draft to teacher.js `reviewWriting` (what works, then the ONE
    thing to improve; the model answer is in the prompt for the professor's eyes only). The tests
    are six kinds (words / sentences / paragraphs ranges, `uses`, `lacks`, `count`), and the
    counting rules in writecheck.js's header are what every English exercise was written against —
    change them and re-run lessons-check, which judges every writing exercise with that same file
    (its solution passes, its starter does not). A sentence does not end at the dot of a title
    before a name (Mr. Ms. Mrs. Dr. Prof. St. Jr. Sr.) or of e.g. / i.e. / vs. (`SENTENCE_END`,
    changed the same night — "Hi Ms. Reyes, …" was two sentences; all 82 re-judged). A quoted
    "Stop!" inside a sentence still ends one. The professors' AI now gets a charge by subject.
  - **The library** has an English bay: ten shelves `shelf:eng101` … `shelf:eng303`, each a
    book compiled from its class's lessons, as the CS shelves are. The atlas of the library is
    laid out by fixed position, so twenty classes fit.
  - Built as before: agents in worktrees (the campus as a jungle; the Scriptorium; the writing desk
    and the catalogue; three on the lessons), each briefed with the branch's base commit this time,
    merged and wired by the lead.
  - Not done (ask first): the other majors and their halls (Commerce, General Studies, the
    Observatory and the Greenhouse still stand in scaffolding); the jungle's creatures (birds,
    monkeys, insects); rain; a second trail.
- Their Own Words (2026-12-02), the owner: "Finish V2". The one piece of v2 left was the AI's dialogue
  (the Chronicler, the API plumbing and the villagers with a day and written words were all here).
  The three folk — Mabel, Agnes and Roger, the spec's "2–3 NPC villagers" — now talk freely. How was
  left to Claude. What a future session must know:
  - The door in: a friend's visit offers **"Talk about something else…"** (before goodbye) while the
    sage's key is appointed and the day's replies are not spent (`canChat`, chat.js). It opens on a
    written line and a text box (`ask.optional`): he types anything (≤ `maxSaid` 200 letters), she
    thinks (talk.js's new `t.wait(who, promise)` step: an ellipsis under her name, Esc still leaves),
    and answers in one to three of the box's lines, the last carrying the box for his next word.
    Enter on an empty box goes back to her questions. `turns` (10) words a talk, then a written line
    sends him on (the menu still offers it again; the day's cap is the real limit). Not in the
    introduction, and not for the miller or the householders (ask first).
  - The charge (voices.js `charge(id, { at, now })`), built fresh for every reply: who they are
    (`PERSONAS`, kept to what CLAUDE.md and their written words already say: Mabel's story, Agnes's
    tally and Walter, Roger's roof and its courses today), the village (all 21 householders by name
    and trade, and the gossip the village already tells), his day (the hour, where they stand, his
    name, rank and levels, today's deeds with done / not and their plans, what waits in Left Undone,
    the bounty, campaign and Epic, his virtues, whether his fire has caught, a wound, the savings
    goal), what they remember of him, and the RULES: plain modern American English (Plain Speech),
    1–3 short sentences under 230 letters, only spoken words, no year / century / country, curious
    rather than knowing about things beyond the village (his deeds are real-life work and may name a
    gym or a class), kindly steering him back to his own deeds without scolding or counting days
    missed, no promises of coins, items or XP (talk changes nothing in the game), a decent
    neighbour's answer to cruelty. (It also had a line urging a man who sounded in danger to call or text
    988; the owner had it removed on 2026-12-14 — "We will add therapy groups later in the game".)
  - Agnes notches nothing in free talk: the charge tells her to send him to her own choices for
    that, so the day book is only ever written by `logMoney` (her tally) or the Treasury.
  - Memory: each exchange (`{ date, you, them }`) is kept in the SAVE (`folk[id].talk`, the last
    `memory` 12; state.js `talkMemory` / `rememberTalk`, only once met) — it is his life with them,
    and a Scribe copy carries it. This talk's own exchanges go as real user/assistant turns; older
    talks go in the charge. A reply that failed, or came after he left, is not kept.
  - Money (the owner set the Sage's limit at 0.005¢ a judgment; free talk is a different thing and
    has its own, `CONFIG.voices`): every reply is priced before it is asked, reckoned high from its
    letters (`estimateCents`, as the sage's), and never asked at `maxCents` (0.1¢) or more; a real
    reply measured ~0.02–0.03¢ in the stub's terms (~1,200 tokens in, ~40 out at Haiku 5.5's
    prices). The day's replies and their true cost are counted on the DEVICE
    (`crownbound_voices_spend`, like the sage's last cost — a key's spend is the device's), capped at
    `perDay` (60, all three together: at most ~6¢ a day); past it the door is not offered, and a
    talk that reaches it ends on a written line. Thinking is off (`thinking: disabled`, paid as
    output). The Tome's Sage section says what they cost and today's count (`[data-voices-line]`).
  - Every failure falls back to written words, the sage's law: no key (no door), the day spent,
    too dear, the network, a timeout (`timeoutMs` 15s), an error, an empty answer → each one's `lost`
    line, back at their questions. A refused key also raises the sage's toast ("check it in the
    Tome"). The game never waits on it but for the one reply he asked for, and Esc leaves that.
  - `intoLines()` tidies what comes back — an action in asterisks, a name before the words, quote
    marks — and cuts it into lines of ≤ 118 letters at sentences (a long one broken at a space, with
    an ellipsis each side), at most three. Pure; `__game.voices.intoLines` for the suite.
  - The box: six or more replies now stand in two columns (`.talk-answer.many`; one column under
    560px wide) — Agnes's menu is six with the key, and six in one column hid her (an older note says
    so too). Menus of five and fewer are drawn as before, so no other screenshot changed.
  - In the test world the key is shared (it is the device's), so free talk works and spends there
    too, as the sage does. `neighbor forget` / `wife forget` / `thatcher forget` forget what they
    remembered along with the meeting.
  - Charter ("Your Neighbors"), the Tome and CROWNBOUND-Guide.docx (rebuilt; its road table says v2 is
    complete) tell of it. Smoke scenario `voices` (the API stubbed at the fetch layer, as `sage`).
  - Claude's choices (the owner may revisit any): the three folk only; a typed box rather than
    AI-written reply choices; memory in the save; the 0.1¢ / 60-a-day limits; the 988 line; the
    persona details beyond what the game already said (Mabel "young"; Roger's ale with Alice).
  - Not done (ask first): free talk with the householders or the miller, a villager who starts a
    talk with words of the AI's, the AI choosing their greetings, voice (speech), and the Chronicler
    reading these talks.

- The Turning Stock (2026-12-02), the owner: "Start v3". v3 is four things (festival mini-games,
  rotating cart stock, more gear tiers, home upgrades); Claude began with the three that make the
  shop — festivals are a build of their own, next. Nothing about the sacred rule changed: every new
  ware is coin for comfort or swagger, no XP, streak or stamina. What a future session must know:
  - The stock (src/state/stock.js, pure): bread (`CONFIG.shop.always`) every day; the other wares
    in rounds of `CONFIG.shop.rotation` (3) days, each round its own seeded shuffle (by the round's
    number) cut into that many days — so every ware is on the cart once in every round (at most
    five days between two showings), 4–6 a day, and a day carries the same wares on every load
    and device. Days are counted by the calendar from 2026-01-01 (`dayNumber`), local date. Nothing
    is saved. `buyItem` refuses a ware not carried today (`why: 'stock'`). `?stock=all` (main.js
    `setStockAll`) has her carry everything; the test world's `stock all | auto` sets it.
  - The shop (panels.js renderShop) shows today's share with OWNED wares left out (with the stock
    turning, an owned row only took a place); a kind with nothing today says so; "Coming Another
    Day" lists every ware still to be had with when it comes (`daysUntil`: "tomorrow", "in 3 days")
    and its price. Her opening toast names up to two of today's new wares (main.js `todaysWares`).
  - Weapons are built, not scaled, from tier 3 up. playerMesh.js `weaponModel(tier)` makes every
    tier's weapon as a Group whose origin is the fist (`top`: the butt above it, for the rack's
    pegs; `rest` and `lie`: how it lies on the ground by the fire). Tiers 0–2 are still the stick's
    shaft scaled and recoloured (`WEAPON_LOOKS[t].scale/color`), built so they look as before;
    3 (`buildSword`: wheel pommel, bound grip, cross, a tapering blade with a fuller, its edges
    toward ±z so the edge leads the chop) and 4 (`buildMace`: brass knob and collar, ash haft, six
    iron flanges) have a `build`. The hand holds all five, one shown (`m.weaponTiers`,
    `player.setWeaponTier` — `m.weapon` is now the Group holding them, still what layStick moves).
    The rack (structures.js) has five slots, 0.1 apart on a wider plank, each built once with
    `weaponModel`; `setRackWeapons` only shows and hides them. The sword hangs with its cross out
    from the wall (across, it reached over its neighbours). A sixth tier is one more `WEAPON_LOOKS`
    row with a `build`, a slot in `HOVEL.rack.slots`, and a ware with that `tier`.
  - Home: `bolster` (a striped bolster at the cot's head, a woad-blue coverlet), `cloth` (a painted
    linen hunt — trees, a hart, a huntsman — on the +z wall over the cot's foot), `hens` (two hens
    by the garden side of the hovel, outside; no colliders; world.js `stepHens` makes them peck and
    turn while shown). Each is a hidden Group in structures.js, shown by `applyHomeUpgrades`.
  - Pictures and read-mores (wares.js) for all five; the quarterstaff's rank-gate words are now
    `gatedUse()`, shared with the sword and mace.
  - Claude's choices (the owner may revisit any): a sword for a Knight and a mace (the sign of a
    lord's authority) for a Lord, carried by the peddler "from the smith in town" (The Smith's Town
    in IDEAS.md is still the owner's to settle); the prices (2500, 5000; 350, 400, 500); a round of
    three days; owned wares left off the cart; the three home goods.
  - Charter ("The Peddler's Cart"), CROWNBOUND-Guide.docx (rebuilt) and the Proving Ground
    (`stock all | auto`) tell of it. `market` smoke scenario: everything bought with `&stock=all`,
    then the turnover checked over forty rounds, an off-stock ware refused, and the shop's rows
    and "Coming Another Day" list against `stockOn` (screenshot → scripts/smoke-shop-today.png).
  - Not done (ask first): festivals (the rest of v3), wares that sell out, prices that change,
    the smith himself, armour or clothes for the player, more for the home.

- No Wall (2026-12-03), the owner, after the roads were built: "There are still bounderies I cant
  leave brackenly", then "theres still a boundry". The edge of a place is no longer a wall: walked
  into, it sets him on the road. (Since The East Road, the same day, the road to Hollin Cross is
  walked, and only two edges are roads — to Highstrand; the rest hold, with a word. See there.)
  What a future session must know:
  - player.js still holds him inside `bound`, but sets `player.atEdge` for any step in which he
    walked into it (cleared at the top of `update`). main.js `stepEdge` (called after
    `player.update` in the village and away) counts how long he presses into it, keys his own (on his
    feet, mode `normal`, no `route`, not in a talk or on the road already); at `EDGE_PUSH` (0.6 s)
    it calls `travelTo(edgeRoad(), ownsHorse() ? 'ride' : 'walk')` — the Map's own journey.
  - `edgeRoad()`: from Brackenley, within 0.7 rad of north (layout.js `NORTH`) is the road to
    Highstrand, every other way out the road to Hollin Cross (it is the crossroads; the Marches and
    the Brackenwood lead nowhere yet). At Hollin Cross, the nearer of its two road spots
    (`north-road` → Highstrand, `south-road` → home). At Highstrand, home (its walls and cliffs stop
    him long before its bound).
  - With the plough in hand he is not taken: a toast says to set it down first (once a sitting).
  - The Map's note on the bounds, the Charter's Roads section and CROWNBOUND-Guide.docx (rebuilt; its
    "Only the village can be walked" line was stale) say so. Smoke scenario `edge`;
    `__game.places.edgeRoad()`.
  - Not done (ask first): roads drawn on the ground beyond the bound, a road west to the Marches,
    walking the road itself instead of the journey on the map.
- The Settings (2026-12-02), the owner: "Remove the villege charter and have the butten esc. be
  settings". The Village Charter's post by the path is gone, and Esc opens a Settings panel. What
  went into it was left to Claude. What a future session must know:
  - What is in it (src/ui/settings.js, `openPanel('settings')`, `#settings-panel`): "Return to the
    game" (shuts it and takes the mouse again — a click is a gesture, so the lock may be asked for at
    once: main.js `onResume` → `orbitCam.lock()`); the Reins (the camera's feel); the Keys and How to
    Play, two folds shut on every opening (kept open across a redraw while it stays open); the Sage's
    key; the Scribe (with the vow's tick box); the Proving Ground's door. The Reins, the Sage, the
    Scribe and the door were moved out of the Tome, which is now his character only (a line at its
    foot says where they went); their `data-*` hooks are unchanged. The Quest Board
    (`data-board`, "Open the Quest Board"): the same panel as the post in the village
    (`openPanel('board', { from: 'settings' })`). Closing it — Esc, a click on the dim ground,
    or Back to settings — returns to the settings (folds kept; the pointer-lock Esc guard is
    not re-armed, so the next Esc leaves the game). Opened from the post, from bed, or by
    `openPanel('board')`, Esc still returns to the game, and that board shows no Back button.
    Nothing on the board checks that he is standing at the post: rewards, toasts and the save
    are the panel's own. While a deed's time-lock is up, the settings stay shut, as before —
    the lock sheet is how that deed is marked done. "The realm waits while this is
    open": it is a panel like any other, so the sim pauses under it. It fills the whole screen
    (2026-12-02, the owner: "make the settings full screen" — `#settings-panel` in ui.css), its
    writing kept to a column ~820 wide down the middle. Its title is plain "Settings",
    not a medieval name: it must be found at a glance.
  - How to Play is the Charter's sheet, unchanged but for its Keys, which are their own fold
    (src/ui/rules.js: `rulesHtml()`, `keysHtml()`; was guide.js `renderGuide`). Claude kept it
    rather than delete the rules outright (the owner asked for the post to go, and the rules are
    the only place in the game that tells them); the owner may yet want it gone.
  - Esc (panels.js): whatever panel is open shuts; with none open the settings open — not on a held
    key's repeat, not where another handler took the Esc (the opening and a talk preventDefault it;
    the command line, the oath's and a talk's input boxes stop it), and only when main.js's
    `settingsAllowed()` says the moment is his: not over the opening, across a talk, mid-tuck-in, and
    only while the keys are his (`player.isEnabled()`) or abed under the rest card (`resting`) — so
    not on the walk home or in a fall. The map's M asks the same, less the rest card.
  - With the mouse locked to the scene a browser keeps Esc for itself: it lets go of the mouse and
    the page hears no key. So camera.js now tells a lock the GAME let go of (`unlock()`, which every
    panel, talk, nap and the console use) from one it did not (`setOnLockLost`), and main.js opens the
    settings on the latter — unless the window lost focus (`document.hasFocus()`), which also lets go
    of the lock. Where a browser does hand on that Esc as well, the settings it opened are not shut
    by it (panels.js ignores an Esc within 300 ms of the settings opening). Untested headlessly:
    headless Chrome grants no pointer lock, so the suite only drives the keydown path.
  - The post: `buildCharter`, `LAYOUT.charter`, its collider, its E-spot ('guide'), its map dot and
    note, and `tp charter` are gone. Kept on purpose: the bare ground where it stood is still in
    flora.js `keepClear()` as a literal circle at (1.2, 0.4) — the meadow is one stream of chance and
    a tuft no longer refused there would move every tuft and flower after it; and the chapwoman's
    road out still swings round the far side of where it stood (her road was left as it was walked).
  - `KEYS_LINE` (the first load's keys toast) ends "· Esc settings". The Tome's and the sage's lines
    that pointed at the Tome for the key now point at the settings, as does the Vow's privacy line.
    The map's line for the Tome no longer names the Scribe and the Sage.
  - CROWNBOUND-Guide.docx rebuilt: the tour's Charter row became "Settings (Esc)", and the Sage's
    key, the Scribe, the camera's feel and the test world's door are found in the settings there.
  - Merged after Plain Speech, The Calendar, Highstrand University and No Wall (2026-12-03): the
    settings' words are main's plain-English ones (the Tome's old Scribe / Reins / Sage / Proving
    Ground text, with the Sage's cost line and the neighbours' voices line, `sageCostLine` /
    `voicesLine`, moved from panels.js to settings.js); How to Play is main's reworded Charter, with
    the university's keys (Q, V, N, B) in the Keys fold. Two guards came with the school: Esc opens
    the settings only when nothing has the focus (`atLarge`: body, document or the canvas — the
    notebook, library, slate and ask box take Esc to shut themselves, some without preventDefault),
    and camera.js wraps `document.exitPointerLock` so a release the school's screens call straight is
    marked the game's, not the player's Esc. Lines elsewhere that pointed at the Tome for the Sage's
    key (chat.js, teacher.js, classroom.js, the board's picker) point at the settings. (Since The Sage's
    House, 2026-12-03, there is no key: the settings' Sage section says what he costs and that there is
    nothing to set up, and those lines say only that he can't be reached.)
  - Not done (ask first): a sound volume or mute (the game has none), a way to show or hide the HUD,
    rebinding keys, a graphics quality setting.

- A Deed's Time (2026-12-03), the owner: "add a reminder when a deed's hour comes and make it so you
  cant play the game during that hour unless you are at school in the game. Double stamina for all
  classes." Asked what he meant, he answered: school is Highstrand University ("Theirs allready a
  university in the game"); "You just have double stamina overall now to make up for not being able to
  play during your task hour. Also make a calender editing option like Google Calender every 15 minute
  of a task is 5xp"; the way out of the lock is "mark it done and have a motivational quote tailored to
  that task … use haiku 5.5"; and "Also a phone/PC notification". What a future session must know:
  - Time and length. A daily deed has `at` (minutes from midnight, a multiple of
    `CONFIG.quests.quarter`, 15) and `mins` (15 to `maxMinutes`, 480; absent = `rewards.daily.minutes`,
    60). `hour` is still written (`floor(at / 60)`) for older readers; a deed with only `hour` starts on
    that hour (`deedTime(q)`, state.js, reads either). `postDaily` / `scheduleDeed` take `{ at, mins }`
    (or the old `hour`), snapped and kept within the day (`fitTime`); `plan` is "at 3:15 PM, at the gym"
    (plans.js `deedPlan(at, where)` — minutes now — with `timeLabel`, `spanLabel`, `lengthLabel`).
  - The pay. `deedXp(q)` = `rewards.daily.xpPer15` (5) × its quarter hours: an hour is 20 XP (it was a
    flat 25), half an hour 10, eight hours 160. Coins are a flat 10 a deed. It is paid by the length the
    deed was SET for — honor system, as everything else. A lesson logged as a deed (main.js
    `logLessonDeed`) is an hour.
  - Stamina doubled: base 480, after the day's first deed 960, Well-Rested +80 (config `stamina`,
    `sleep.staminaBonus`). Walking and fighting cost what they did, so a day goes twice as far.
  - The calendar (panels.js) is laid out like Google Calendar: the day a column of 24 hours, 56 px an
    hour (`HOUR_PX`; 14 px a quarter), each deed a box at its start as tall as its length, deeds that
    overlap side by side (`layoutDay`: clusters, columns). Every quarter hour is an invisible button
    (`data-cal-q` = its minute; the hour's own also `data-cal-add` = the hour): click it for a deed an
    hour long, or press and drag down over the time it takes (a ghost shows the span) for that length.
    A box is dragged to move it (snapped to quarters) and its bottom edge (`.cal-grip`) dragged to make
    it longer or shorter (`dragFrom`: a press that travels under 4 px is a click; the click a drag ends
    in is swallowed, `calSwallow`). Clicked, a box opens the editor ABOVE the column (not inside it):
    Starts and For selects (every quarter hour; every length with its XP), the place, the virtues, Close,
    Take down, Google Calendar (with its real length now), Mark Complete. The new deed's form is the same
    card. A deed with no time yet sits in the tray above. On a touch screen a box takes the drag
    (`touch-action: none`); the empty column still scrolls (the quarters `pan-y`).
  - The lock (main.js "a deed's time", ui/lock.js). Every `CONFIG.lock.every` (5) seconds, by a
    `setInterval` — not the frame loop, so a hidden tab still reminds (browsers slow it to about once a
    minute there) — and on the tab coming back into view: `remindersDue(now)` (state.js) gives each
    reminder once (`reminded`: 'soon' within `lock.ahead`, 10, minutes before the start, 'now' as it
    runs), and `lockingDeed(now)` the undone deed of TODAY whose time runs now (the earliest start if
    several). With one, and not exempt, the sheet comes down (`engageLock`): any panel is shut, a talk
    left, the keys withheld (`keysWithheld` and `isUiOpen` both include `deedLock`, so the world waits as
    under a panel), the mouse freed. It lifts (`liftLock`) when the deed is done (from the sheet or —
    the next look — anywhere), when its time is over (a toast says to mark it done at the board if it
    was), or when he is exempt. Exempt: at Highstrand (`place === 'campus'`), over the opening, and on
    the road (`travelling`) — the sheet's "Go to Highstrand University" sets him on the road there
    (riding if he owns a horse), and nothing comes down at the university. Abed and spent, the sheet
    covers the rest card; "Mark it done" from it refills the pool and gets him up as the board does.
    The sheet asks which virtue a deed set without one trained before it may be marked done. Its z-index
    (25) is over the panels, the talk, the rest card and the road, under the opening; the test world's
    command line is raised over it.
  - The line (src/ai/motivator.js): one or two sentences written for the deed by Claude Haiku 5.5
    (`CONFIG.motivator`: thinking disabled, `maxTokens` 90, 8 s), through the game's server (since The
    Sage's House; it was under the Sage's key), plain modern
    English, specific to the deed (the words, the place, its virtue). Asked at the ten-minute reminder
    (or as the lock comes down) and kept on the deed (`quote`, state.js `keepDeedQuote`) — a reload in
    the hour shows the same line and never pays twice; at most one asked a deed a sitting. No key, or any
    failure: a written line by the deed's first virtue (`writtenLine`, the same line for the same
    words). About 0.003¢ a line (~150 tokens in, ~40 out). It is NOT held to the Sage's 0.005¢-a-judgment
    limit (the owner said only "you can use api credits"), and it is not counted in voices' daily cap.
  - Reminders: a toast and `sfx.remind` (two soft falling notes) in the game, and the device's own
    notification (ui/notify.js `notify`) when allowed — "Remind me on this device" on the board's
    calendar and on the sheet asks (a page may ask only from a click). Notifications come only while the
    game is open in a tab: a closed game can send nothing, and this game has no server or service worker
    to push from. Google Calendar's link (each deed's editor) remains the reminder that reaches a phone
    with the game shut — the board and the Charter say so.
  - `?lock=0` never locks; under the smoke suite (`?smoke=`) the lock is OFF unless `&lock=1` (every
    scenario sets deeds by the hour on the real date, whatever the real clock reads). The test world's
    `lock` command: `lock` (how it stands), `lock off | on` (for the sitting), `lock now [minutes]
    [words]` (a deed set to start now). `__game.lock` { check, state, mode, lockingDeed, remindersDue }.
  - The rules (Settings → How to Play, src/ui/rules.js) and CROWNBOUND-Guide.docx (rebuilt) tell of it.
    New smoke scenario `lock`; `quests`, `sage`, `crown`, `rollover`, `spent`, `house`, `undone`, `proving`, `settings` and
    `intro` were moved to the new XP and stamina (a 60-minute deed 20 XP, shares 10 + 10 and 7 + 7 + 6;
    caps 480 / 960; the crown's seed 20 XP short).
  - Claude's choices (the owner may revisit): only DAILY deeds lock (the weekly and monthly have no
    time); the earliest of overlapping deeds holds the lock; a deed's time over lifts the lock with no
    penalty (it waits at the board as any undone deed); the lock also covers the rest card abed; the
    reminder ten minutes ahead; the line not held to the Sage's limit; deeds of 15 minutes to 8 hours;
    56 px an hour; the editor above the column rather than a popover.
  - Not done (ask first): a lock for the weekly or monthly; reminders with the game shut (it would need
    a server and push); dragging a deed to another day; repeating deeds; a penalty for a deed's time
    let pass; a tab left open across midnight (the day's list turns over only on a load, as every
    rollover does — until the page is loaded again that day's deeds neither remind nor lock).

- The Sage's House (2026-12-03), the owner: "Make the api key for crowbound for everyone like
  compninja and remove the Required password from the tomb." The AI no longer runs on a key each
  player pastes into the Tome: Crownbound has one small server of its own that holds the owner's
  Anthropic key, as CompNinja's server holds its own, and every player's Sage, Chronicler, free
  talk, professors and deed-lock line (the motivator) go through it. The key box ("the password")
  and "Dismiss the sage" are gone — from the Tome, and from the settings (Esc) they had moved to
  the day before (The Settings, merged in after). No rule, reward or save change. What a future session must know:
  - Where it runs. server.js (+ server/aiproxy.js) is plain Node 18+ with no npm packages — it
    imports only Node and src/state/config.js (pure) — on Render as the service `crownbound-sage`
    (render.yaml: build `true`, start `node server.js`, `/healthz`, the key entered in Render, plan
    free). The game stays the static build on GitHub Pages and calls the server across origins:
    `CONFIG.ai.server` (https://crownbound-sage.onrender.com — change it if Render gives the
    service another address, and rebuild). `VITE_AI_SERVER` overrides it at build time (a local
    server: `PORT=8787 npm start`, then `VITE_AI_SERVER=http://localhost:8787 npm run dev`).
  - What it lets through (server/aiproxy.js `refuseBody`): POST /api/ai/v1/messages only, from an
    allowed Origin (`ALLOWED_ORIGINS`; default the game on GitHub Pages and the local dev and
    preview servers); only the fields the game sends (model, max_tokens, system, messages,
    thinking, output_config with effort only, fallbacks 'default'); only the models CONFIG.sage /
    voices / motivator / chronicler / teacher name, and never more max_tokens than the game asks of that
    model (`modelRules`, read from the config so the two cannot drift); text only — no tools,
    stream, images or documents; a body under 64 KB; the one beta the professors use. Add an AI
    use with a new model or field and the server refuses it until `USES` / `FIELDS` learn it.
  - The money (the owner's: the game is public). Every reply is counted at its true cost (its
    usage at the config's prices) against a UTC day's budget for everyone (`AI_DAILY_BUDGET_CENTS`,
    200), one visitor's day (`AI_VISITOR_CENTS`, 25) and one visitor's minute (`AI_PER_MINUTE`, 20);
    over any: 429 with `x-should-retry: false`. The visitor is the LAST x-forwarded-for entry
    (CompNinja's clientIp, the same host). The counts are in memory — a restart (a deploy) begins
    the day afresh — so a monthly spend limit in the Anthropic Console is the backstop. The
    client-side limits (the sage's 0.005¢ estimate, the folk's 60 replies a day on the device)
    still stand; they are the polite half, the server's the real one.
  - The server's key refused by Anthropic (401/403, or an account out of credit) is answered 502
    "the Sage is away" and logged on the server: nothing a player can mend, so nothing about a
    key is ever told in the game. The `keyTrouble` paths (sage, voices) and the "check it in the
    Tome" toasts are gone; the professors' 'nokey' / 'key' lines became 'away'.
  - The client (src/ai/line.js): `aiReady()` — a server, not resting, and not switched off on the
    device (localStorage `crownbound_ai` = 'off'); `aiClient()` — the SDK with baseURL
    `${server}/api/ai` and the placeholder key 'crownbound' (the server puts its own in its
    place); `noteTrouble(err)` — a 429 rests the AI `CONFIG.ai.restMs` (5 min), a 502/503/403
    three times that, so a spent budget is not asked at every deed (a network failure does not
    rest it: a free Render server waking from its sleep answers the next time). `sageEnabled()`,
    `teacherReady()`, `voicesReady()` and the Chronicler read `aiReady()`. An old key left in a
    browser by the Tome (`crownbound_sage_key`) is removed at load.
  - The smoke suite: every page switches the AI off (`crownbound_ai` = 'off') and refuses any
    `/api/ai/` call with a 503, so no scenario can reach the real server or spend; `sage`,
    `chronicle` and `voices` switch it back on and stub the server at the fetch layer (matching
    `/api/ai/v1/messages`). `sage` checks the call went to `${CONFIG.ai.server}/api/ai/v1/messages`
    with no key of the player's, a resting server (429) leaving the deed for the player and not
    asked again, and a Tome with no key box; `voices` a resting server's written words and no
    word of a key. `node scripts/ai-proxy-check.mjs` checks the server itself.
  - Claude's choices (the owner may revisit): a server of Crownbound's own rather than a route on
    CompNinja's (a game's traffic and its budget kept off the business site); Render's free plan
    (it sleeps after 15 idle minutes — the first AI call after a sleep times out and falls back;
    Starter, $7 a month, does not); the budgets ($2 a day for everyone, 25¢ a player); no switch
    in the Tome to turn the AI off (a virtue ticked by hand is never sent anyway).
  - Not done (ask first): accounts or sign-in for players (the budget is by IP), the budget kept
    across restarts, the game itself served from the server.

- General Education and Software Engineering (2026-12-03), the owner: "Move English to the Gen Ed
  area. Add a software engineering degree." Asked what he meant, he chose: English stays a major
  AND its four basic classes become the general education every student takes, as at a real
  college — the Scriptorium is not moved ("expand the college if you need to": nothing needed
  expanding); Software Engineering is taught in the Hall of Computer Science; and it shares the CS
  core and adds six classes of its own. No rule, reward or save change (`school.major` may now be
  'software'; no saveVersion bump). What a future session must know:
  - The catalogue (src/school/catalogue.js) now says what a degree IS: each open major has
    `degree`, its classes in the order best taken — Computer Science CS 101–303; Software
    Engineering CS 101–104, CS 201–203 and SE 201–303 (thirteen); English & Writing ENG 101–303.
    `GEN_ED` is `{ name, short: 'Gen Ed', about, classes: ['eng101' … 'eng104'], start: ['eng101',
    'eng102'], where: 'downstairs in the Scriptorium' }` — ENG 101–104, which are still the
    English major's first four. CS 101 is no longer in general education's start (a student with
    no major begins ENG 101, then ENG 102). New: `isGenEd`, `degreeOf`, `programOf` (the degree,
    then the general education it does not already hold), `majorsOfClass`, `codeRange` ('ENG
    101–104'; 'CS 101–104, CS 201–203'). `firstClassFor` reads the degree; books.js
    `currentClass` orders by `programOf(major)` — and the librarian and the library's study deck
    now pass `major` to it (they never did: a major's student was sent along the catalogue's whole
    order). A major's hall is still `hallId`; a class's is its room's.
  - The six (Software Engineering, in the CS hall; lessons by three agents, one a pair of classes):
    SE 201 Software Design, SE 202 Testing & Quality, SE 203 Requirements & User Experience — the
    Ivy Room upstairs, Professor Calder; SE 301 Teamwork & Agile, SE 302 Architecture & DevOps,
    SE 303 Capstone: Build It as a Team — the Tower Room upstairs, Professor Okafor. Both now say
    so in `about` / `hello`. All six are intermediate or advanced, so the floor rule (basic
    downstairs, the rest upstairs) holds; their rooms each have six classes now (the class menu
    goes to two columns). `needs`: SE 201 and 202 need CS 101; 203 CS 101 and 102; 301 CS 101 and 104; 302 CS 203
    and SE 201; 303 SE 202, 301 and 302 (302 needing 201). The professors' AI charge (teacher.js) names software
    engineering among what a CS professor teaches; the classroom's homework line says "in real life"
    (it said "for real" until 2026-12-07) for an SE class (its homework is as often a person, a sketch or a team as a computer).
  - The counselor offers Software Engineering (open) after Computer Science — ten majors now — and
    tells EVERY student of general education: an open major after its first class ("Every major also
    takes general education: ENG 101–104, downstairs in the Scriptorium."; to an English major,
    that they are its general education too), a major still being built and general education
    itself "start with general education: ENG 101–104 count toward every major", then ENG 101 and
    ENG 102 and where. Her directions add the same line. `scripts/bench/counselor.node.mjs` runs
    every way through her talk (192 ways of helping pick) and checks every line within 118 letters.
  - The course catalogue (notebook.js openCatalogue): a tab a hall — "Computer Science & Software
    Engineering" and "English & General Education" (`HALLS[].tab`) — and a last tab, **Degrees**:
    General Education first, then each open degree (its classes as chips, done ones filled, "N of
    M finished", what it shares with another degree, his own marked "your major"), then the majors
    still being built. A hall that teaches two subjects lists them under their own headings; the
    general education classes wear a "Gen Ed" tag. `openCatalogue({ hall: 'degrees' })` opens on
    it; `__game.school.openCatalogue` for the suite.
  - Signs: the grand stair's sign reads "The Great Lawn and its halls: / Computer Science ·
    Software Engineering / English · General Education / …"; the lawn's sign for the Scriptorium
    adds "General Education: ENG 101–104, downstairs"; the lawn's own says "West: the Scriptorium ·
    Gen Ed"; inside the Scriptorium the door's board is "This floor · General Education" and the
    plaque over the door "Hall of English · General Education". signs.js `hallLines` says a whole
    sign in a shorter form ("Ivy Room (up): CS 201–203, SE 201–203") when a line would pass 40
    letters; `GEN_ED_LINE`.
  - The library: a Software Engineering bay on the north gallery, west of Further Reading (where
    plain bookcases stood): six shelves, a brass cog on each crown, plaque cells 25–30 and the
    bay's sign (31) over the north arcade, clear of the great lantern. enghall-node.mjs checks all
    six are reached from both doors; the library bench has `sebay` and `sealong` views. FURTHER
    gained twelve real books and guides, two a class (Refactoring.Guru, Clean Code JavaScript, Jest,
    Google's code review guide, Nielsen's heuristics, the W3C's accessibility introduction, the
    Scrum Guide, GitHub's pull requests, the Twelve-Factor App, GitHub Actions, Software
    Engineering at Google, Keep a Changelog) — not fetched from here (no network), all long-lived
    addresses.
  - How to Play (rules.js) names the open majors and general education from the catalogue; the
    map's note on Highstrand names both halls' subjects.
  - Claude's choices (the owner may revisit): the six classes and their names; CS 301–303 left out
    of the SE degree (algorithms is in many real SE degrees — one line in `degree` adds it); the SE
    classes in the CS professors' rooms rather than new professors; general education as ENG
    101–104 only (math, history and science would come with the General Studies hall); "Software
    Engineering" placed second in her list; no graduation — a degree is a list to work through, not
    an event (ask first).
  - Two, not four (same day, the owner: "for all majors only make english 101 and 102
    required"). `GEN_ED.classes` is ['eng101', 'eng102'] — ENG 103 and 104 are the English
    major's alone now. Where this entry says ENG 101–104 of general education, read ENG 101 and
    102. Every line is read from the catalogue: `genEdCodes()` says the pair as "ENG 101 and 102"
    (`codeRange` would give "ENG 101, ENG 102", which reads badly mid-sentence); `GEN_ED_LINE` is
    "Gen Ed: ENG 101 and 102" (kept short for the lawn's sign); the catalogue's Gen Ed tag is on
    ENG 101 and 102 only. counselor.node.mjs and the `university` scenario check the pair.
  - Not done (ask first): a hall or professors of Software Engineering's own; a ceremony or reward for
    finishing a degree; general education beyond English; a minor or a double major.

- The East Road (2026-12-03), the owner: "Expand the area you are able to walk around and explore
  all the way to Hollin Cross so you don't teleport there anymore and you can actually use your
  horse." Brackenley, the road and Hollin Cross are ONE world now — one scene, one sky, one land —
  and the horse bought from Hugh is ridden in it. Highstrand University is still a place of its own,
  reached by a journey on the Map. No rule, reward or save shape changed (`travel.at: 'hollin'` now
  means Hollin's yard in the one world). What a future session must know:
  - Where things lie (src/scene/realm.js, pure). Hollin Cross keeps its own map (hollinLand.js: x
    east, z south, about its yard — everything there is still built on it) and that map is laid
    down at `HOLLIN` (134, 294), ENE of the village, turned so its north is the world's (`TURN`,
    from layout.js `NORTH`); `toWorld` / `toMap` / `mapToWorldFacing` go between. `ROAD` is the east
    road as one Catmull-Rom curve (~295 long): the village path's own line out of the clearing, five
    hand-set points through the wood and the open country, and up Hollin's street (its `roadX`) to
    the market place. `roadGap(x, z)` (a grid near the road, a coarse table far off — it is asked
    for every vertex of the land) and `walkGap(x, z)`: the walkable land is the clearing (r 78), a
    way 20 either side of the road (`ROAD_HALF`), and a round of 32 about Hollin's yard. It is
    player.js's `bound` as `REALM_BOUND = { clamp(p) }` — player.js asks a bound with `clamp` for
    the nearest point and outward normal of its edge (`atEdge` as before); a plain circle bound
    (the campus's) is unchanged. `regionAt(x, z)`: 'village' within 82, 'hollin' within 46 of Hollin,
    else 'road'.
  - The land (terrain.js). `terrainHeight` is the village's own formula, EXACTLY, within 92 of the
    middle (the fast path; everything in the village stands on it as before), Hollin's `hMap`
    within 34 of it, and the road's country between (a gentle swell, `countryHeight`), blended over
    92–132 and 34–70. `landHeight` adds the hills and the far mountains back from the walkable land
    (`hillGap`, and a vale of its own up the road north out of Hollin). The ground is drawn in
    32-unit tiles over x −576…704 and z −576…896, fine (1–2 unit cells, jittered within) about the walkable land
    and coarse far off, each tile's edge snapped to a coarser neighbour's so no crack opens; baked
    into 12 near blocks (shadow-receiving) and one far mesh — 13 meshes, ~138k triangles, built in
    ~0.5 s. Ground colour: the village's as before, the road's dust and verges (`roadDirt`), Hollin's
    (`hollinColour`); grass everywhere from grass.js `grassTint`. The meadow was NOT re-rolled.
  - Hollin Cross in the village's scene (hollin.js): built once at load by world.js, into `root`
    laid at HOLLIN and turned; its ground is the world's (`terrainHeight(toWorld(...))`), its own
    ground mesh and sky are gone; its colliders, spots ('dealer' — "talk with the horse dealer" —
    and 'north-road', the signpost: "the road north to Highstrand") and camera guard (`sight`,
    min'd with the village's — main.js `homeSight`) join the village's. Its colliders are added
    AFTER world.js takes `statics` (no villager plans round them). The 'south-road' spot is gone: the
    road south is walked. `root` is hidden beyond 260 of Hollin, its horses and the dealer beyond 180.
  - The road's dressing (roadside.js): the Brackenwood either side (trees with colliders only where
    a man can reach them — within the walkable land or just outside it), rail fences along the
    corridor's edge in the open country, a signpost at the village's end, a wayside cross, boulders,
    grass and flower drifts; scatter.js's backdrop forest keeps off the road's way (`walkGap`), its
    old straight corridor along the path's line now following the road.
  - The edges (main.js `stepEdge` / `edgeRoad`): the village's north edge (within 0.7 rad of north)
    and the road north out of Hollin Cross (within 14 of the signpost) are roads to Highstrand, as
    No Wall made them; every other edge holds, and says where the roads are (`edgeWords`, once in 25
    s). No edge teleports him to Hollin Cross any more. The Map's roads row (M) offers only Highstrand
    from home or Hollin, and from Highstrand both home (set down on the east road at z 70, as before)
    and Hollin Cross (set down at its north road); `travelTo('hollin')` is refused from the one world.
  - Where he is: `place` is 'village' (the one world) or 'campus'; `regionHere()` says 'hollin'
    within Hollin's round, and `stepRegion` keeps `travel.at` by it once a second, so a load begins
    him in Hollin's street (`hollin.marks.spawn`) if he left the game there. The test world's
    `place()` is `regionHere()`; `go hollin` / `tp hollin` set him there; `tp road | dealer |
    signpost | horse` are new.
  - Spent far from home (beyond 72 of the middle, or riding): hurried home in a fade (the pathfind
    grid is only ±80), and his horse, if more than 40 off, is put back by the hovel.
  - The peddler (cartday.js): she now comes from Hollin Cross — from the south end of its street
    down the east road, ~280 paces, setting out ~3.9 minutes before eight (it was ~1). Her road out is
    unchanged. The `cart` scenario pins her clock nearer her pitch before quickening her feet (she
    waits out anything more than three minutes ahead of her clock).
  - His horse in the world (main.js "his horse, in the world"; player.js ride mode; playerAnim.js
    RIDE). The bay mare from the end stall (`MARE`, the stall's own looks — hollin `setSold` takes her
    out of it once he owns her). Not saved where she stands: tied along the hovel's south wall at each
    load (`TETHER_HOME`, clear of everything by 1.5), at Hollin's rail if he begins there or has just
    bought her (`tetherRail`: led out by the dealer's lad — the dealer's last line says so), beside him
    after a journey home from Highstrand. Standing, she is solid (three circles, HORSE.collide) and
    idles; E beside her ("ride Bess") walks him round to her free side and up (0.5 s, an arc into the
    saddle). Ridden: W A S D steer her camera-relative, as on foot — she turns toward the way asked no
    faster than `CONFIG.travel.ride.turn` (2.4 rad/s standing … 1.0 at a gallop), gathers pace only as
    she comes round to it, canters (8.5), gallops with Shift (14), walks with C held (3.2), reins back
    (1.3) when the way asked is more than ~125° behind her; she bumps the world by her three circles
    (a wall takes her pace), and the land's edge is met by her leading end (atEdge, as for a man —
    so the edges' roads work mounted). His frame sits on the saddle: hips on HORSE.seat, carried with
    horse.js's `saddle` (lift, sway, surge, pitch, roll) and her own pitch to the ground; RIDE poses
    him astride, feet in the stirrups, reins gathered, forward at speed; his weapon rides on his
    back. E gets him down: reined in first, then down on her near side (the off side if that is
    blocked). No swing, leap or roll from the saddle; nothing bites him (takeDamage refuses); no talk
    starts (E is "get down", and the folk's hails want mode 'normal').
  - THE SACRED RULE: coins bought the horse; she buys time, never stamina. Every pace ridden costs
    what a pace walked does (`stamina.walkDrain / player.walkSpeed`, paid through `player.tire`) —
    a gallop gets him there more than three times sooner for the same toll. At Highstrand there is still no
    riding (its own horse at its rail is the journey's).
  - Her gaits (horse.js `update(dt, { speed, turn })`; `GAITS`, one table): walk to 2.6, trot to 6,
    canter (3-beat, left lead) to 11, gallop to 14, backing to 1.5, each blended over a band either
    side; the stride's clock is counted off by the ground covered, so a planted hoof never slides
    (0% at every steady speed in `scripts/bench/gait-node.mjs`; ~1.5% in a turn). Each leg is solved
    to its hoof, the body carried on the legs that are down, leaning into a turn; she steps square
    when she stops, and her idling comes back after ~3 s. With no motion (or speed 0) the idle is
    bit for bit what it was, so Hollin's yard horses are unchanged. `saddle` { lift, sway (+ her
    left), surge, pitch (+ nose down), roll (+ leaning right) } is where the seat is against where it
    is at a stand; `stance` which hooves are down; `onStep(weight, fore)` each hoof's landing. The
    bench: `node scripts/bench/gait-node.mjs` (plain node: slide, ground, joint speed), and
    `node scripts/bench/gait.mjs` with vite on 5196 (a contact sheet of each gait). Known and left:
    the gallop's hind hock folds fast mid-swing; the trot's forehand is a touch low in suspension;
    a speed leapt to in one frame slides a hoof while the gait blends (riding ramps at `accel`).
  - Hoofbeats: horse.js `onStep(weight, fore)` → `sfx.hoof(vol, fore)` (audio.js), as loud as she is near.
  - The Map: a fourth zoom, The East Road (the road, the wood off it, Brackenley's clearing, Hollin
    Cross and the road north), which the map opens on at Hollin Cross; The Bounds' circle reads "the
    edge of the clearing". How to Play (Esc), the keys (on horseback) and CROWNBOUND-Guide.docx tell
    of the road and the riding.
  - Cost: views about the village measured 150–180 draw calls and 440–510k triangles (the land's
    tiles and the roadside's near chunks are in view); on the road and at Hollin 50–65 calls and
    140–240k. Not measured on a real GPU.
  - Smoke: `edge` rewritten (north and Hollin's north road → Highstrand, the west, south and the
    road's verge → none, the whole road inside the land, the west edge held with its word); new `ride`
    (the horse by the hovel, E to mount, the road galloped to Hollin Cross with the eye kept down the
    road, top speed, a walker's toll, the save saying Hollin, E down beside her and she solid again,
    up again and a wall taking her pace); `university` goes to Hollin by the world, not the Map, and
    checks the bought mare at the rail; `cart` as above.
  - Claude's choices (the owner may revisit any): where Hollin Cross lies (~320 from the village:
    ~25 s at a gallop, 70 on foot); the road's line; the corridor's width (20 either side); the
    speeds; that the horse costs a walker's stamina; that she waits by the hovel at each load; the
    bay mare from the end stall; Highstrand still a journey.
  - Not done (ask first): Highstrand built into the same world (the Grimfells are far: the journey
    stays), the road west to the Marches, other riders or travellers on the road, the horse fed,
    stabled or named anew, riding at Highstrand, jumping on horseback, a cart or the plough drawn by
    her.

- The Ten Peaks (2026-12-03), the owner: "I want HI strand to be finished. … This Campus will be the gen ed
  mountain … There will be 5 different mountain tops with campuses on them, and you will take a blimp to get to each
  one of them. … The campuses/mountains need to be designed with thought and care based on the specialty of the
  category that mountain is teaching. … Create a PhD and a minor option as well. … things that need to be displayed
  or any labs that need to be done, those classrooms will have those items and people with it rather than just sitting
  at the desk. … you also have the option to look around the classroom, walk on the board, except when you're taking
  a test. Create a big theater that occasionally will host live performances or plays or talent shows. Kind of like a
  bus, you have to pay 10 coin to use the blimp. So create bridges or walkways to go from campus to campus." (His list
  named nine kinds of campus besides the first; ten peaks were built.) No rule of the village changed; no saveVersion
  bump (every new save field is optional). What a future session must know:
  - **The ten peaks** (src/school/catalogue/university.js `CAMPUSES`, `RING`), each a mountain top of its own, always
    shown with its plain name: Highstrand Commons (the Gen Ed & Liberal Arts Campus — the campus that was there),
    Manytongues (languages), Gavelrock (law), Goldmark (business), Keystone (real estate & construction), Ironhold
    (engineering), Coppercrown (tech), Heartsease (health), Laurelcrest (sports), Greenmantle (farming & agriculture).
    They stand in a RING in that order: each is joined to the one before and the one after by a stone bridge (free, on
    foot), and the blimp flies from any dock to any other for `CONFIG.travel.blimp.fare` (10) coins — comfort and
    speed, never virtue (the sacred rule). The road from the village and Hollin Cross still arrives at the Commons'
    gate, and only there.
  - **What is taught**: 113 majors, 589 classes, 120 rooms (a professor each) in 48 halls. The catalogue is data, one
    file a campus under src/school/catalogue/ (the big ones split in two or three), gathered by catalogue.js, which
    keeps every old export. `node scripts/catalogue-check.mjs` checks it all (ids, rooms, halls, degrees, minors,
    lengths, shared classes written once at their home campus — spec in its head comment); run it after touching any
    catalogue file. Shared classes (MATH, PHYS, CHEM, BIO on the Commons; the business core on Goldmark; the ENGR core
    on Ironhold; …) live at ONE home campus and other degrees name them by id — so a degree can send him to another
    peak, as a real one sends a student across campus.
  - **Moved**: Computer Science and Software Engineering (hall `cs`, rooms wren / hale / calder / okafor, their
    professors and all 16 classes unchanged) are on Coppercrown now. The old Hall of Computer Science on the Commons is
    the Hall of Mathematics & Physics (hall `math`): the Lantern, Tide, Ivy and Tower Rooms keep their names and have
    four new professors (rooms tambunan, osterhaus, ogunbanjo, mkrtchyan). The Belvedere's round room is the Graduate
    College (hall `grad`, room eszterhazy, the dean). The four building sites are built: the Agora (psychology,
    sociology, politics, criminal justice), the Herald House (communication, journalism), the Alembic and its
    glasshouse (biology, chemistry, environmental science), the Atheneum on the knob (history, philosophy, religion),
    and the Great Theater (visual arts, music, theater). A save whose `school.major` was `cs`, `software` or `english`
    is unchanged; his lessons heard, notes and code are kept (ids did not change).
  - **A peak is a scene of its own** (src/scene/peaks/): `PEAKS[id]()` (index.js, a dynamic import a peak) →
    `buildPeak({ clock })` → a place object like the campus's. `place` in main.js is still `'campus'` for all ten —
    "at the university" (no stamina, no fighting, the deed lock's exemption, N for the notebook) is true on every peak
    — and `peak` says which. At most three peaks are kept built; the others are disposed. The nine new ones are built
    with ONE kit (kit.js `createPeak`: pads at their heights joined by stairs, halls raised from the catalogue's rooms
    by hallkit.js, the dock, the two bridge heads, the advisor, signs, look-outs, exhibits, a bookcase; land.js walls
    every pad's edge so nothing can be fallen off; people.js figures; props.js the shared apparatus; skyways.js the
    blimp and the bridges; palettes.js a palette a peak). Each peak's own file (`<id>.js`, and `<id>-parts.js` for its
    furnishing) begins with its design in a head comment — read it before changing the peak. Budgets, held by the
    bench: ≤ 250k triangles, ≤ 120 draw calls a view, one room light. `node scripts/bench/peaks-node.mjs [peak…]
    --quiet` builds a peak in plain node and proves every catalogue room built, every spot, door, station and gate
    reached from the dock, and no edge escapable; `node scripts/bench/peaks.mjs <peak> <views…>` photographs it (vite
    on BENCH_PORT).
  - **Each peak is its subject** (the owner: "designed with thought and care"): Coppercrown — copper domes, a clock of
    gears, a wafer fab behind glass, a server hall, a robot yard. Manytongues — eleven language houses in a ring, each
    in its people's building style, round a turning globe. Gavelrock — a civic axis: Lady Justice, a wall of rights, a
    courthouse with a moot court. Goldmark — an exchange with a ticker, a bull and a bear, a bank vault, a market
    street of student stalls, a wharf. Keystone — a town square on a survey grid, a working arch, a street of five
    houses at five stages of building, a house staged for sale. Ironhold — a works town: a truss under a crane, a
    rocket on its stand, a wind tunnel, a mine head, a towing basin. Heartsease — a teaching hospital in white stone
    with a green leaf for its sign (never a red cross), a physic garden, an operating theatre under a viewing gallery.
    Laurelcrest — a sunk stadium with a track, a fieldhouse, a pool with a diving platform, a climbing tower.
    Greenmantle — a working farm on terraces: a red barn, trial plots, an orchard, a dairy, a glasshouse, a windmill
    and a mill pond. Every lab room holds the real things of its lab and the people the catalogue lists (ROOMS[].lab,
    labNote, stations, exhibits, people).
  - **The Commons grown** (src/scene/campus/: commons.js the new halls, raised with the peaks' hall kit; theater.js;
    terrain.js the new pads): a sky dock south-east, bridges west (to Greenmantle) and east (to Manytongues). The
    library's shelves are a hall each now (spot shelf `hall:<id>`), with a card catalogue for the whole peak; every
    other peak has one bookcase (shelf `campus:<id>`) — school/library.js opens either as a list of that hall's or
    peak's class books. The Commons draws 350–520k triangles a view (it drew 330–445k before); the 300k aim was never
    met there and is not now.
  - **The Great Theater** (theater.js; CONFIG.theater): a portico under comedy and tragedy masks, a raked house and a
    balcony (186 seats he can sit in — spot kind `sit`), a stage with a curtain that opens, wings, a fly tower, a
    lighting gallery. SIX shows by the real clock — a play, a concert, a talent night, poems, a dance, a debate —
    every evening on the hour from 6 to 10 PM and weekend matinees at 2–5, about eight minutes each, with a rehearsal
    between; the playbill by the door (spot `playbill`) says what is on and what is next. The shows are pure functions
    of the clock (compileShow, performerAt, curtainAt … exported), so they need no save. Watching pays nothing.
    `node scripts/bench/theater-node.mjs`; the test world's `show <id>` starts one now.
  - **Lessons, format v2** (src/school/lessons/index.js is still the format spec): a new class is FOUR lessons and a
    final test — its file exports `LESSONS` (4) and `EXAM` (10 questions). New step kinds: `lab` (a procedure at one of
    the room's stations: steps, what he sees, a reading or a prediction), `solve` (a worked problem: a number within a
    tolerance, or a word), and for the languages `phrase`, `speak` (said aloud, judged by the browser's speech
    recognition where there is one, else typed), `translate` and `listen`. Lessons are no longer imported up front:
    lessonLoader.js fetches a class's file when it is first needed, and `lessons/manifest.js` (GENERATED — `node
    scripts/lessons-sync.mjs`, never by hand) says what is on the shelf; a class with no file is "still being written"
    wherever it shows. `node scripts/lessons-check.mjs [class…]` judges every file (shape, lengths, every solve's
    answer, every exercise run or judged, the exam's keys spread); run the sync and then the check after touching a
    lesson. The 26 old classes keep their five-or-more lessons and have no EXAM [STALE: they have since 2026-12-14]: their test is drawn from their
    lessons' quick questions.
  - **How the lessons were written** (so their trust is understood): each room's classes by one writer agent from the
    catalogue's brief (the class's blurb, learn list, four-lesson outline, room, stations, people), judged by
    lessons-check, then read by a second, independent critic agent told to find what is wrong (facts, every answer
    key recomputed, a second defensible answer, the foreign words) and to correct it in place. The 90 classes a critic
    graded below A, or did not grade, were read a second time by a stronger model; none is now below A-. In all:
    589 classes, 2,383 lessons, 663 exercises (477 of them writing), 2,226 labs, 2,185 worked problems, 3,978 language
    steps and 563 final tests, every one passing lessons-check. They are careful drafts by an AI, not a faculty's: a
    real expert would still find things, and nothing could be checked against the web from the build's container (no
    network) — dates, license rules and every link are from memory. The languages are the likeliest to hold a slip.
    Two things a lesson writer must know: (1) the game SHOWS `accept[0]` of a `translate` step as the right answer, so
    it is written as a textbook prints it — capitals, accents, sentence marks, the native script first where the ask
    asks for it — while the judge (answercheck.js) ignores case, marks and accents, so plain typing still passes;
    (2) the slate runs JavaScript only: a class whose own language is Python, SQL or Verilog practises the same idea in
    JavaScript and its prompt says so (thirteen of the newer tech classes — AI, data science, cybersecurity, IT — got
    thirty such exercises, each written by one agent and then solved three ways and broken by another; a slate
    prompt may hold a fenced code block, computer.js renders it with `rich`).
  - **Advising** (school/counselorTalk.js; state.js `setMajor`, `setMinor`, `dropMinor`, `beginPhd`, `leavePhd`,
    `tickPath`): every peak has a counselor by its dock who knows that peak's majors (the Commons' counselor at the
    gate knows all ten peaks and says how to reach each: bridges from here, or the blimp and its fare). A **minor** is
    any major's `minor` list (5 classes). A **PhD** is in any field: that field's degree (finished here, or ATTESTED
    on his word — the honor system) and then the Graduate College's GRAD 601–604 on the Commons, whose last class is
    the dissertation in pieces; the J.D. is the law's professional doctorate, a major of its own. **Careers**: each
    peak's `PATHS` are road maps to a licensed profession ("How to become a doctor", "… a lawyer", a nurse, a CPA, a
    PE, an architect, a real-estate agent …, 34 in all, real exams and licenses, U.S. practice), told step by step by
    that peak's counselor, the steps he has done ticked (`school.paths`); and she helps him look for an internship or a
    job (JOB_HUNT: a résumé, where to look, how to ask) — advice and real links, since the game can reach nobody for
    him. `planOf(book)` (catalogue.js) is everything he has taken on, in order: his major, general education, his
    minor, his doctorate. `node scripts/bench/counselor.node.mjs` runs every way through every counselor's talk.
  - **Getting about, in main.js** ("the ten peaks"): `buildPeak(id, { ready })` (the Commons from campus.js, the others
    from scene/peaks/index.js — `import.meta.glob`, because Vite leaves a computed import unbundled; plain node falls
    back to the import), `letGoOfPeaks` (the three most recently used kept, `CONFIG.travel.keepPeaks`; the Commons and
    the one he is on never let go), `enterPlace(…, arrival)` with arrival keys `gate` / `dock` / `bridge:<from>`.
    **The blimp**: E at the dock's `blimp` spot opens the chooser (`chooseByBlimp` — the peaks map, its peaks as
    buttons; arrows, digits, Enter, Esc); `boardBlimp(to)` takes the fare through `spendCoins`, saves the destination
    WITH the fare (a reload in mid-air lands him there), shows the flight on the peaks map while the far peak builds,
    and sets him down at the far dock. Short of coins he hears the fare, what he has and which bridges are free, and
    nothing is taken. A far peak that will not build: the fare given back, a plain line, he stays. No history entry.
    **The bridges**: `stepBridges` crosses him when he walks into a sky gate (`place.bridges [{ to, gate, radius }]`)
    on his feet with the keys his — not in a class, a talk, the water or the saddle — a card over the fade naming the
    far peak; a gate he arrived in is held (`gatesHeld`) until he steps out of it, so he is never carried straight
    back. **The road home** leaves only from the Commons' round edge (`edgeRoad()`; `onDeck()` says an edge on the
    dock or a bridge head is no road); on another peak the Map's roads row and the signposts say so and name the two
    bridges and the fare. **The peaks map** (src/ui/peaksmap.js): the ten summits round their ring in ink and wash,
    used by M at the university, the blimp's chooser, the flight and the docks' map boards. **The waymark** follows
    `hallWay = { campus, hall }`: on the right peak to the hall's door, on another to this peak's dock, labelled
    "<Peak> · by blimp or bridge". **The save**: `travel.peak` (absent = the Commons); a load begins him at that
    peak's dock (the Commons: its gate); a peak that will not build → the Commons with a line. New spot kinds read by
    `spotLabel` / `actAway`: `blimp`, `peak-map`, `exhibit` (a card), `person` (their lines, one a press), `sit`,
    `playbill`, `catalogue` with a hall, `shelf` with `hall:<id>` or `campus:<id>`; unknown kinds do nothing. What
    main.js reads of a place object is listed in the head comment of src/scene/peaks/kit.js. Test hooks:
    `__game.places` (`peak()`, `builtPeaks()`, `enter(id, arrival)`, `blimp(to)`, `crossBridge(to)`, `gatesHeld()`,
    `failNext(id)` — the next build of that peak throws, the only way to try the ways back —, `roads()`, `hallWay()`).
    The Proving Ground: `go <peak>` (no fare), `at <place>` on any peak, `blimp <peak>` (the real ride and its fare),
    `peaks`, `show <id>`. The smoke suite: scenario `peaks` (two peaks, a fare refused and paid, a failed flight's
    refund, a bridge walked, a test begun seated, a reload); `SMOKE_OUT=<dir>` serves a build other than dist/.
  - **In class** (school/classroom.js, steps.js, exam.js, progress.js, session.js; main.js `stepClass`): he is no
    longer held at his desk. A movement key stands him up and the lesson goes on while he walks the room, looks at
    the displays (E at an `exhibit` reads its card) and goes up to the board; a desk of the room offers "sit back
    down". Walking out of the room's box PAUSES the lesson (`pauseClass`; his place is kept, as with Esc). A `lab`
    step waits at its station: a waymark hangs over it, E offers "go to <the station>" and walks him there; its
    steps are buttons, what he sees is told as a narrator's line, a reading is asked until it is right. `solve`
    opens a small sheet (Check, a hint at a time, "Show me how" after two wrong tries; answercheck.js judges numbers
    with units, commas and a tolerance). The language steps can each be finished with no microphone and no AI (typed,
    or "I said it aloud"). **The final test** (exam.js; `CONFIG.school.test`: 8 [STALE: now 12, 9 to pass] questions drawn from the class's EXAM
    — or, for the 26 older classes, from their lessons' quick questions —, 6 to pass) is taken SEATED and he stays
    seated: movement, N, Q, V and B do nothing until it is handed in ("except when you're taking a test"). It may be
    taken again at once; `school.tests[classId] = { passed?, best, of, tries, last? }`. A class is FINISHED when every
    lesson is heard AND its test is passed (`finishedClass`, `classProgress` — progress.js, pure) — so a class whose
    lessons were all heard before the tests came reads "test not yet taken" until its test is passed. The class menu
    shows each class's progress and "needs X" (a suggestion: "Take it anyway"). `holdClass({ room, classroom,
    scholar, openSlate, logDeed, where, seated, seat, deskView, takesE, begin })`; `runTalk(script, { roam })` leaves
    the keys his under a talk. `node scripts/bench/classroom.node.mjs` (the judges and the reckonings, plain node);
    the browser bench `scripts/bench/classroom.mjs` (vite with scripts/bench/classroom.vite.config.mjs on 5232).
  - **The theater's words and seats**: what is said on the stage is written up as a strip of ink under the scene
    (main.js `stepStage` → `#stage-caption`; the theater says what he can hear, `shows.caption()` — null out of the
    house) — sung lines between notes, "In rehearsal" between shows. A peak's students keep their desks
    (`seat.taken`, kit.js): he is sat at the nearest desk nobody sits at.
  - **What the final reviews changed** (2026-12-04; five reviewer agents each played one part of it in the real game,
    told to break it and to mend what they found — a student through a class, a lab and a test on a far peak; advising;
    the save and the day's rules; every word on the screen; weight). So that nobody undoes them:
    - board.js `compose(content)` fits a board's writing to the slate at scales 1.0 down to 0.5 — 1,848 of the
      lessons' boards ran off the slate before, none now.
    - Arrived at a lab's station, the camera glides round behind him to face it (main.js `walkToStation`).
    - The librarian and the library's study deck follow `planOf({ major, minor, phd })` (books.js `currentClass`); a
      newcomer is sent to ENG 101. A career whose classes are on another campus says so; the catalogue's Degrees tab
      says "Also on <peak>: …"; a class with every lesson heard reads "only its final test is left".
    - A final test hides every button of the lesson bar but Leave (`#sc-bar.testing`) and writes "Final test · No
      notes. No questions." on the board.
    - **The day turns while the game is open** (state.js `turnTheDay()`, called each tick by main.js
      `checkDeedTime`): rollover ran only on a load, so a class or a show sat through midnight left yesterday's
      board up, today's deeds set ahead never came (no reminder, no lock), and a man spent stayed abed. Now the new
      day is turned as a load turns it; abed and spent, he is woken ("A new day — your strength is back. Up you
      get!"). A clock set back turns nothing. This is the one change of The Ten Peaks that reaches the village.
    - classroom.js `finish()`: a first hearing is marked heard only once the deed offer has been made, so leaving at
      the homework question no longer loses the lesson's deed; nothing is ever paid twice.
    - Two road maps corrected (the doctor's licensing steps for M.D. and D.O.; the JLPT's months), and the game's own
      new text made American throughout (travelling, colour, storey … in 27 lesson files).
  - **Weight** (measured by the last reviewer, headless, against `main`): the village draws exactly what it did
    (the suite's frame 12: 165 calls, 414,335 triangles) and steps as fast. Each of the nine new peaks is within its
    budget everywhere a man can stand — from the dock, at every hall door and in every classroom (119 places, two
    ways each): at most 107 draw calls and 174k triangles. A peak builds in 0.4–0.7 s behind the flight or the
    bridge's fade. Nothing leaks over three laps of four peaks (geometries, textures and programs flat). Lessons,
    peaks and the campus are fetched only when first wanted: a class's file is 12–24 KB, a peak 18–46 KB. What grew:
    **the first load, 545 → 840 KB gzipped**, nearly all of it the catalogue (state.js, main.js, map.js, rules.js and
    the test world import catalogue.js, so every player downloads all 589 classes' blurbs and every room's people);
    and the heap — 95 MB in the village, ~230 MB on the Commons, ~340 MB with the Commons and two peaks kept.
    vite.config.js `manualChunks` builds three.js and the catalogue as files of their own (`three-*.js`,
    `catalogue-*.js`, both preloaded from index.html), so a returning player keeps them across a new build; neither
    imports anything of the game's, so proving.js is still the first of the game's modules to run. The build is some
    614 files and 28 MB. A tab left open across a deploy would ask for files that are gone: main.js listens for
    Vite's `vite:preloadError` and tells him, once, to reload. The Commons is still the heavy peak (405–553k
    triangles in its rooms, up to 139 calls in the theater's classroom) — its old merged meshes are drawn through
    walls, as before the peaks. The first load could be cut back by splitting the catalogue into a light index (ids,
    names, degrees) and its text, loaded with the school's screens — a change across state.js and main.js, not made.
  - **Known and left** (found by the reviews, not mended — each a choice or an older matter): two tabs of the game are
    last-writer-wins, and `save()` has no guard against a full or refused localStorage (both older than the peaks); a
    lesson's deed is posted with an hour but no place; an exhibit's card and the board card share the top-right
    corner; the Degrees tab's second row of peak tabs can read as a duplicate; "The Peaks of Highstrand" heads the
    university map twice (map.js and peaksmap.js); seated in the theater his head sits below the stage's edge; the
    chooser still offers a flight he cannot pay for (it is refused, nothing taken); a save left on another peak has
    no waymark until he asks a counselor; a road map's five-year step is posted as one deed; Coppercrown's bookcase
    is one list of sixty books; word cards carry no pronunciation; a speech recognizer that returns kanji fails the
    kana comparison ("I said it aloud" always passes); some room people's lines run past 118 letters and a few first
    names repeat across rooms; SE 303's test draws 8 from a pool of 7 (the game scales it); the writing exercises'
    keyword tests are loose. Never judged at a real frame rate (headless Chrome draws ~3 a second here): how the
    board reads at speed, the camera's glide, the blimp's flight, the shows.
  - Claude's choices (the owner may revisit): TEN peaks and their names; the ring's order; bridges only between
    neighbours (the blimp for the rest); the horse stays on the Commons (the bridges are crossed on foot); four
    lessons and a ten-question test for a new class (the 26 first classes keep their longer courses); the test's
    8-of-10 draw and 6 to pass [STALE: CONFIG.school.test is now 12 and 9], retaken freely; a minor as five classes; the PhD as a field's degree plus four
    graduate classes, a degree earned elsewhere taken on his word; Computer Science moved to Coppercrown and its old
    hall given to Mathematics & Physics; the theater's six shows and their hours; exhibits' cards may name real
    people, places and years (the university teaches the real world — the setting rule already bends here); no
    stamina, no fighting on any peak; watching a show, riding the blimp and hearing a counselor pay nothing.
  - Not done (ask first): graduation — a ceremony or a reward for a degree, a minor or a doctorate; professors who
    walk to a station (they turn to it); students seated in the desks; a ride across a bridge on horseback; real
    people's voices for the languages (the browser's own speech is used); the lessons read by a human expert; other
    players (papers handed over, a shared theater); weather on the peaks; a second blimp line down to the village.

- The Four Paths and the Ascension (2026-12-06) — **v5**, **RESHAPED the next day by The Four Masters (the entry
  after this one: read it first; this one is kept as v5 was built).** The owner, over a screenshot of a local
  session that had been given this and had not finished it, "Finish working on this": "Finish V5 Make it
  so when you turn to a squire you get to choose what you want to specilize in, Athleticism you become a
  swordsmen, wizdom a wizard, intelegence an artificer, and influence a sorcerer. They each get their
  own type of armer that is tailered to their abilities I think swordmen should have the best armer
  because they do not have magical powers. Wizards learn spells and can use a wand , spell book or staff
  to cast a spell and when they become a knight they can start using their hands but they would use
  their spellcaster for more powerfull spells. Then with the sorcerer, they start out casting spells
  with their hands. Artificer, they can create different weapons and technology to have an advantage in
  battle. And swordsman, they learn different types of swings. And can even do long-range attacks and
  air attacks, kind of like in anime. In a separate tab from Settings, when you press Escape, you should
  have a character page where you can see your character and its stats. When you become a squire, you
  train. First, you choose what specialty you want. With a warning on how the leveling up system works,
  because they have to be committed to that specialty in order to do good. And there is a knight
  teaching you all the moves or different things you know at how to be good at that specialty." That,
  and the roadmap's own v5 (Squire / Knight / Lord chapters, real enemies, Wisdom-based alternate
  solutions, militia, the Coronation ceremony), is what was built; everything he did not say was left to
  Claude. It is also the idea noted as The Four Paths in IDEAS.md, now asked for. Nothing of the
  real-life game changed — deeds, XP, the streak, the stamina pool and the sacred rule are as they were
  — and `path`, `arc` and `met.warin` are new optional save fields (no saveVersion bump). What a future
  session must know:
  - **THIS BRANCH HAS NO V4 — and, since the merge, all of `main`.** The screenshot showed a session
    called "Finish V4" on the owner's own machine, on `main`, with about 15,000 lines changed and never
    pushed; this cloud session could not reach that machine, and no branch on GitHub holds that work. So
    v5 was built on `main` as GitHub had it (9b1ba9a, 2026-12-03: everything up to The East Road), on
    the branch `claude/wizardly-johnson-gz4czd`, with nearly all of it in NEW files and only small hooks
    in the shared ones, so that the two can be merged when v4 is pushed. Until then nothing here knows
    of courtship, marriage or family, and nothing of v4's may be assumed. `main` itself moved 67 commits
    while v5 was built (The Ten Peaks and The Four Units: e2523dd) and was merged INTO this branch on
    2026-12-06 (b9cc62b). Ten files conflicted, and both sides stand in each: main.js (the waymark asks
    a lab's station first, then the game's own, then the Ascension's); rules.js and guide-config.mjs
    (the catalogue's `PATHS` — roads to a licensed profession — keep their name there, and v5's four are
    imported as `FOUR_PATHS`); commands.js, audio.js, smoke.mjs and .gitignore (both sides' additions);
    build-guide.py (the Four Paths and the Ascension after the East Road, then the university; the guide
    rebuilt); and this file. One thing the merge changed in v5 itself: at Highstrand a class is now a
    talk he walks about under, its menus answered with the digits — so the keys 1–6 and X are the
    VILLAGE world's, and do nothing and say nothing on a peak or under any talk (4c61bd2). For the merge
    with v4, the shared files v5 touched are: main.js (the hooks listed below), state.js (one new
    section at its end, before the Proving Ground's; a block in `migrate()`), config.js (`paths`, `arc`,
    `foes`, `knight`), player.js and playerAnim.js (mode 'art'; every move walked in hops), rats.js
    (`strike`, `targets`), layout.js / terrain.js / flora.js (the yard's ground), settings.js (the
    tabs), panels.js (the crown's line on the Board and in the Tome), rules.js, map.js, damage.js,
    audio.js, commands.js, smoke.mjs, build-guide.py and guide-config.mjs, package.json
    (`ascent-check`), .gitignore and IDEAS.md. A save keeps the fields this build does not know (a load
    keeps the save's own object and mends it in place: tried in node, with a later `saveVersion` too),
    so what v4 writes should outlive a sitting in this build — untested, v4 never having been seen; v5's
    own fields are vetted. NOT merged into `main`, not deployed, no pull request: the owner's to say
    (this session was held to its own branch, and his unpushed v4 will want merging with it).
  - **Who owns what.** src/state/paths.js says WHAT a path and an art are (pure data: the game, the
    guide and the node checks all read it). state.js's section "the Four Paths, and the Ascension" is
    the save's rules: canChoosePath / choosePath, learnArt, pathLevel / pathPower / armorShare,
    focusInHand / setFocus, taskState / takeTask / finishTask, knownFolk, canRaiseMilitia / raiseMilitia
    / militiaStrength, coronationOwed / holdCoronation / isCrowned. combat/arts.js is what an art DOES
    in the world; combat/artFx.js what it looks like; player/artPoses.js how his body does it;
    player/armor.js what he wears. combat/foes.js is every enemy's wits and foeMesh.js its body;
    ascent/arc.js is where they are met and why. ascent/trainer.js is Sir Warin's body and
    trainerTalk.js his words. ascent/ascent.js is the glue, and the ONLY file main.js speaks to.
  - **main.js's hooks**, all of them: `initAscent({ scene, camera, player, world, rats, dummy, orbitCam,
    terrainHeight, toast, caption, callOut, sfx, showDamage, runTalk, talkTo, focusOn, isPanelOpen,
    place, onTheRoad, covered, hour, introductions })` (`covered`: a deed's sheet down, or about to come
    down at the lock's next look); `ascent.update(dt)` in the village's step, beside the rats' — so it
    waits under a panel and under a deed's lock (a talk is no panel, and the world runs on behind it),
    and NEITHER is stepped while a journey is under way (`if (!travelling)`: before the review he could
    be killed behind the journey's card); `ascent.frame(camera)` after the camera has settled (the foes'
    bars); `ascent.swing()` where the plain swing lands (`player.onAttackSwing` — it used to strike the
    rats and the dummy by hand; now every target is struck one way, in arts.js); `ascent.fell()` and
    `ascent.deathLine()` in `player.onDeath`; `ascent.waymark()` behind a lab's station and the
    opening's own waymarks; `ascent.owns(a)` / `ascent.interact(a)` in the E handler — which waits, at
    every one of E's doors, while his body is still an art's or in the air (it used to wait only at v5's
    own: a talk with a neighbor, the dealer or a knock begun mid-art had the art's pieces fire on under
    the speech box); `ascent.onPlace(id)` in `enterPlace`; `ascent.busy()` in `lockExempt` (no deed's
    lock comes down over the Coronation: it comes down when the crown is on); the handle given to the
    test world's console; `window.__game.ascent`. `travelTo` takes no road with a man felled that moment
    (the cot is a second away). ascent.js itself sets `player.onAttack` (F offered to his path before
    the swing is thrown) and listens for 1–6 and X — not under a panel, not in a text box, not on a held
    key, and not outside the village or under a talk: at Highstrand the digits answer a class's menus
    while he walks its room, so there the keys of his path do nothing and SAY nothing. (F and a click at
    Highstrand get the place's own "No fighting at Highstrand" from player.js before the glue is asked.
    The art's own refusal 'peace', and its line "No arts at Highstrand. It is a place of peace.", still
    stand in arts.js and ascent.js as a second guard — only a call made past the keys, the test world's
    or a check's, can reach them.)
  - **A path is chosen once.** `canChoosePath()`: no path yet, and the rank of `CONFIG.paths.minRank`
    (Squire) or above — so an older save already a Knight or a King may still choose. `choosePath(id)`
    writes `path` and a history deed (type 'path'); a new wizard is handed the wand. There is no way to
    change it in the game (the test world's `path none` gives it up). A path changes nothing about which
    deeds count: `pathLevel()` is simply the level of the path's virtue, read each time.
  - **The warning** (the owner's ask) is the choosing's own shape (trainerTalk.js `choosing` / `rule`):
    Sir Warin tells each path when asked (what it is, how it fights, what it grows from, "Yours stands
    at level N"), and "How does a path grow?" is on the menu before any choice. "I choose the …" does
    not choose: he first says "Before you say yes, hear how this works" — a path is only as strong as
    its virtue; he teaches each art when the virtue reaches the art's level; every level makes every art
    strike harder; nothing raises it but real deeds of that kind, logged at the Quest Board; his own
    level of it set against his strongest virtue ("Ask yourself which you will still be doing next
    year"); "Choose the Wizard and then neglect your Wisdom, and you will be a poor Wizard for the rest
    of your days" — and only then "One path, for good. There is no changing it later. Are you sure?",
    with "Let me think again" beside the yes. Nothing is kept until that yes. On every later visit "How
    does my path grow?" says it again.
  - **The arts** (the whole table is `ARTS`; the numbers below are its, not a second copy to keep):
    Swordsman — Lunge 1 (a thrust that carries him three and a half paces), Whirlwind 3 (a full turn,
    two cuts all round), Rising Cut 5 (an upward cut that takes him off the ground; F in the air is then
    the Falling Cut, a plunge that bursts where he lands), Wind's Edge 8 (a blade of wind thrown fifteen
    paces through all it meets — the long-range attack, and it may be begun in the air), Flash Step 12
    (six and a half paces in a blink, untouchable on the way), Storm of Blades 18 (six cuts and a last
    thrown one). Wizard — Spark (F, with a spellcaster in hand), Firebolt 1, Frost Shard 3 (slows), Ward
    5 (turns aside 60% of every blow while it stands), Fireball 8 (bursts), Chain Lightning 12 (leaps to
    four more), Starfall 18 (stars rained on a ring of ground) — the last three are the "more powerful
    spells" that always want the spellcaster (`cast.hands` absent). Artificer — Crossbow 1, Caltrops 3
    (ground that hurts and slows what walks on it), Fire Pot 5 (a thrown pot, burning ground), Snare 8
    (holds what steps in it), Springald 12 (a bolt-thrower that shoots by itself for a while: set down a
    long pace ahead of him, or on his own side of any wall nearer than that — one laid in a wall, or
    beyond it, would never land a quarrel now that walls stop them; and, hard up against a wall, where
    it would stand in his own legs, behind him if there is more room there; and off a wall beside it —
    he stands along one — by the sweep of its arms, 0.62 (its head swung into the wall as it turned);
    and it turns only to a mark with no wall between: it turned to the nearest, behind a wall or not,
    and loosed quarrels the wall stopped), Great Arbalest 18. Sorcerer — Wild Bolt 1, Force Push 3,
    Burning Hands 5 (a fan of flame he may turn while it burns), Commanding Shout 8 (it deals no damage:
    a pack about him is frightened off for a few breaths), Storm Step 12 (a burst, a blink of seven and
    a half paces, a burst — he stands as far on as he is told: the way is felt for in short steps and
    the last is cut to end at the row's whole reach), Tempest 18.
  - **The damage rule** is one line (arts.js `damageOf`): a piece's `dmg` × (for a `weapon: true` piece
    the weapon in his hand + `edge` by rank; for every other piece `rankPower` by rank) × power, where
    power is `pathPower()` (1 + 5% a level of the path's virtue past the first) × the spellcaster's
    (wand 0.9, book 1, staff 1.3 — or a bare hand's 0.7). A cast's stamina is the art's cost × the
    spellcaster's (book 0.6, staff 1.1), at least 1; its cooldown × the spellcaster's (wand 0.75, book
    1.1, staff 1.2). The plain swing is 1 × the weapon (+ edge and pathPower for a swordsman only) — so
    a peasant's stick is still 1, and the cudgel 2, as before. It is AIMED where the camera looks, and
    bent onto the nearest foe within `aimCone` (0.45 rad) of that line and `aimRange` (24): what fights
    back before what does not. Refused, with a line said at most once in 3.5 s: still cooling (no line:
    the tile shows it), not yet taught ('unlearned': told whether Sir Warin can teach it now, that it
    waits to be built at the bench, or what level it wants), a wizard with no spellcaster below Knight
    ('focus') or casting a great spell bare-handed ('great'), a swordsman with empty hands ('unarmed'),
    too little stamina. Never on horseback, wheeling the plough, sat by the fire, or mid-anything — and
    never at Highstrand, where the keys are not his path's at all (main.js's hooks, above). The
    Character page gives this same sum part by part (below).
  - **Adding or re-tuning an art** is a row in `ARTS`: its slot, level, cost, cooldown, `cast` (anim,
    time, air / hands / show / turn) and `does` — pieces of the kinds arts.js knows (strike, dash, bolt,
    burst, cone, zone, trap, turret, ward, blink, chain, rain, plunge), each at its moment `t`. A new
    `anim` wants a track in ART_POSES; a new look, a row in artFx.js `LOOKS`. Its `tell` — what the
    Character page and Sir Warin say of it — and its `lesson` lines name no number outright: each is a
    hole ({dash.dist}, {bolt.range}, {#strike} for how many strike pieces, {trap.root} …) filled from
    the row as the table is read, in words to the nearest half (`inWords`), so a reach, a count or a
    time re-tuned cannot leave the words behind; a hole that names nothing in its row throws at load.
    Sir Warin teaches whatever the table holds, at its level, with its `lesson` lines (each within the
    box); the Character page, How to Play, the art bar and the guide all read the table. A seventh
    numbered art would want a seventh key and tile. `npm run ascent-check` after any of it.
  - **His body in an art.** player.js mode 'art': `startArt({ anim, time, turn })` holds him at it for
    the cast's time (his keys steer nothing unless `turn`), `carry(vx, vz, seconds)` moves him (a lunge,
    a flash step) — and a wall stops him however fast: EVERY move of his is walked in hops no longer
    than his own girth, each pushed out of what is solid before the next (a walk or a run is one hop a
    step, as ever; a Flash Step is a pace a frame at sixty frames a second and three at twenty, and
    taken in one hop it landed beyond a thin wall and was pushed out of its FAR side — through the
    hovel's walls, its shut door, fences and Sir Warin's own rail), and an art's rush is spent against
    what it cannot pass: a hop that would leave him jammed between two solid things is not taken, and
    the carry ends where he stands; `launch(vy)` throws him up (the Rising Cut; in the air an art in
    hand falls at `CONFIG.paths.hang` of his weight), `teleport`, `faceYaw`. `takeDamage` multiplies a
    blow by (1 − `armor`) × (1 − `guard`) and refuses it while `ghost` (`armor`: his outfit's share, set
    by ascent.js `dress()`; `guard`: a ward's; both 0 for a man with no path, so a peasant is hurt
    exactly as before). `implement` (a wand, staff, book or crossbow in hand) sends his weapon to his
    back, as at Highstrand. A death, the cot and `respawn` end any art. playerAnim.js lays the art's
    track over the body as it does a swing; nothing else of the animator changed, and the three plain
    swings are as they were.
  - **His outfit** (player/armor.js) is hung on the joints of his own rig, one baked Group a joint,
    built once for all four paths and three tiers and only shown and hidden — so the animator never
    hears of it. Where a piece stands in for the body (the trunk, a thigh under a robe) the body's own
    mesh on that joint is hidden with it. Swordsman: a quilted gambeson and kettle hat; then mail, coif
    and a red surcoat under a nasal helm; the Lord's the grander. Wizard: robes to the ankle and a hat,
    grey-blue, then blue trimmed yellow, then midnight and gold. Artificer: a leather apron and tool
    belt; a studded jack with a bracer; a master's long coat with a brass pauldron. Sorcerer: light and
    bare-armed, in purple and gold. The colours are the virtues' own (the calendar's red, yellow, blue,
    purple). The crown (once the Coronation is held) puts any headgear off. A figure in an outfit is
    20–23 meshes and 1,400–2,300 triangles against the peasant's 16 and 1,150. `buildArmor(rig)` shares
    nothing between rigs: the Character page dresses a second figure of its own.
  - **Sir Warin and his yard.** `LAYOUT.drill` (28, −5), 9.6 by 16, in the meadow NORTH-WEST of the
    green by the Map's compass (layout.js `NORTH`: the compass the Map is drawn by and the player is
    told everything by), between the reeve's fold and the hill houses, open along the side that looks
    back toward the green: three pells, a straw butt at its west end, a rack, the workbench by its east
    rail, his striped pavilion and its cresset. (trainingYard.js's own comments keep their builder's
    compass, −z north, and say so. v5 as first built TOLD the player by that one — "east of the green",
    "the south rail" — which no one could follow on the Map; every line, toast, page and the guide now
    follow the Map.) About 7,500 triangles and 110 colliders (the rails are strings of circles, as round
    the field), in 6 meshes by day — after dark the cresset's three small unlit flame meshes and one
    halo sprite besides. Its trampled earth is painted by `drillGap` (terrain.js) and the meadow is
    weeded from it AFTER the draw (flora.js `built`) — never keepClear() or dirtAmount, the field's
    rule. Its colliders join the world's AFTER world.js takes `statics`, so no villager plans a way
    round it (none comes near). He is `CONFIG.knight.name` (Warin: Claude's choice), a man of the
    village's rig in mail, one skinned mesh, and he stands at his post at EVERY hour — he has no day by
    the clock, because most sittings are evening ones and a man who comes to learn should find his
    teacher. He watches whoever comes within `watch` (9), turns to the man he talks with, and his head
    works while his lines are said. E within `reach` (2.7): a peasant is told what a path is and how
    many levels he is short ("talk with the knight" until met — `met.warin`, set as the talk begins); a
    Squire or more with no path is taken through the choosing and straight into his first lesson; after
    that a visit — "Teach me …" when an art is ready, "What comes next?" (the next art and the level it
    wants), "Is there work for me?" (the Ascension), "How does my path grow?", "Goodbye". An art taught
    is his as the lesson ends (a history deed, type 'lesson') — except an artificer's, which he must
    BUILD at the workbench (E there: "build the Crossbow", a few seconds' work) before it is learned; a
    device taught and not yet built is kept in the save (`path.building`, state.js artToBuild /
    setArtToBuild; read by truth, as `learned` is everywhere: an entry of null, false, 0 or "" is no art
    learned), so a lesson heard is not lost with the tab: the next load says it is his to build, and the
    bench still offers it. It is set to wait at the bench BEFORE Sir Warin's last line is said, as a
    swordsman's art is his before "Now show me" — a man who walks off under that line (Esc) has lost
    nothing; and one who goes back to Sir Warin before building is told to build ("You have not built
    the Crossbow yet. The bench is by the east rail."), not taught the same device twice — nor anything
    else: a device waiting is built before another art is taught. Its tile reads "build at bench"
    meanwhile, the tile of an art ready behind it "bench first", and that art's key "First build the
    Crossbow at the workbench. Then Sir Warin will teach you Caltrops." (they said "ask Sir Warin", and
    he would teach nothing). He greets a man by the rank he holds (a save already a Knight, a Lord or a
    King when the paths came is not "A Squire. Good.") and introduces himself once. E at him, at the
    bench or at a site waits while the player's body is still an art's. The art just taught, tried
    within 7 paces of the yard, gets a nod and a word. The pells and the butt take every blow and show
    its weight; they never fall.
  - **What he is told as he rises** (ascent.js; all silent under `?intro=0`): at Squire "You are a
    Squire. Sir Warin is waiting for you in the training yard, north-west of the green." (gold); at
    Knight and Lord a line of what the rank brings (a wizard's "and your bare hands can cast" at
    `CONFIG.paths.handsFrom`); at King, after the bells, that a crown waits to be set on his head;
    whenever his path's virtue reaches an art's level, "Sir Warin has a new art for you: …" (never over
    the choosing, for the very art he is that moment being taught); and at each load ONE word of
    whatever waits in the yard — a crown, a path to choose, a device to build, a new art — kept until he
    is in the village with no journey under way (a save left at Highstrand begins him on its peak,
    behind the load's fade) and no deed's sheet is down or about to come down (`game.covered`: looked at
    again every two seconds or so until it has lifted — the word used to be spent under the sheet), and
    said once (`wordOwed`). The waymark (hud.js, the opening's own) leads to him while a choosing or a
    coronation is owed and he has not been there this sitting; then to the work in hand — always once he
    is out on the road, and from the yard on in a sitting in which it was taken OR asked after again
    (the bandits' nearer toll post); and only then, in the village, to the workbench while a device
    waits to be built (that came first, and "Follow the mark" pointed an artificer at his bench). Sir
    Warin's "Follow the mark" is said only to a man who has one.
  - **The foes** (combat/foes.js, CONFIG.foes): one machine for all. At ease about their own ground →
    one notices him (and so does its whole band) → the chase → a WARNING held (`windup` seconds: the
    wolf sat back, the man's weapon drawn back) → the blow → a breath → again. The warning is the point:
    every blow can be seen coming and stepped out of. The boar does not chase: it paws the ground and
    charges in a straight line, and whatever it meets at the end of it — a tree, a rock — stuns it (a
    snare in its path ends the charge where it takes it, one sprung under a boar still pawing the ground
    ends the rush it was pawing for, and the boar breaks out in half the time: the Snare says so). A foe
    loses a man who is well out of its sight (1.7 × `notice`), and beyond `leash` (34) from home it
    gives up, goes all the way back and is whole again there — BUT NOT WHILE A BLOW OF HIS IS FRESH: a
    blow of the player's that draws blood is remembered `CONFIG.arc.grudge` (8 s) by the foe and its
    whole band (`roused`); while it lasts they do not lose him for distance and no leash turns them
    home, so they come for him from farther off — but never past `CONFIG.arc.reach` (48) from home:
    there a foe gives him up at once, turns for home and is whole again. (So no line is held to be
    struck from beyond, and no band is led far on in among Hollin Cross's houses — its first stand 27 to
    45 paces from the camp, and a foe goes round one, below: drawn on by the grudge, bandits and the
    boar were left wedged between two houses, never home and deaf to him, and could be killed from
    behind them with what is not walled.) (Before this the great boar could be shot dead from twenty-six
    paces, by the Great Arbalest or a springald left near it, without ever coming for the man; and a
    band stopped at its leash could be shot from the far side of it.) Left alone past the leash they go
    home and are whole; a man who strikes no blow and runs is given up at the leash as ever; fright
    clears the grudge (a pack scattered by the Commanding Shout that runs far enough has lost him, as it
    always had); one of a band that sees him brings the rest (`CONFIG.arc.rally`, 5 s) though the fight
    is out of their own sight — a bandit at the edge of the camp, or a wolf at the edge of the clearing,
    no longer fights alone — and fright drives that from its mind too; a foe on its way home steps half
    aside round a man who stands in its way, on the side he is not on, and keeps on until it is well
    clear of him (it used to press at his back for good; and a first mend that stepped it only just
    clear, then turned it back at him, held a wolf against a trunk at his side: 8 runs in 300 of the
    bench's seeded check, 0 in 600 since); a foe that lost him out past its leash with no one to fight
    goes home as from a chase given up, and is whole there (it ambled back as it was, hurt for good); a
    house or a wall between a foe and him — or its ground — it goes round, by the corner on the shorter
    way (`wayTo`: the first rect on its line, gone round a corner at a time, the side kept until it is
    past; no path is searched for), and one held fast against the world, getting nowhere (`stall`),
    tries the other way round at 1.5 seconds and at 4 gives him up: a chasing foe turns for home, whole,
    and one on its way home and out of his sight is set down there (drawn to the edge of Hollin Cross,
    bandits pressed for good at the side of the house he stood behind — never reaching him, never home —
    while he struck them with what no wall stops); a militiaman's blow is laid to the militiaman
    (`fx.by`), not the player. A RIDER is let be, as by the rats — and a foe whose mark takes to the
    saddle goes home and is whole again, so the saddle is a way out of a fight and not a rest in it;
    what he had set down (a springald, a snare, burning ground) and whatever is in the air is put away
    as he mounts, with a word saying so: nothing of his fights on while he rides. Each kind takes an
    art's knock, stun and fear by its own `WEIGHT`; the three great ones (the pack's leader, the boar,
    the chief) have a wider bar and do not flinch at a plain blow. The militia are the same machine on
    side 'ally'; an ally, and a foe drawn out past its leash, is held out of every collider in the world
    (a foe at home asks only those about its own ground, `near`). Numbers as tuned: wolf 8 HP / 1.5 a
    bite, leader 22 / 3, boar 95 / 5, bandit 80 / 4, chief 260 / 6.5, militiaman 40 / 5 — he has 20 HP,
    so they are for stepping out of, not trading blows with. Every body is one skinned mesh of 700–1,900
    triangles; one removed gives back its skin and skeleton (foeMesh.js `disposeFoe`).
  - **The work** (ascent/arc.js, CONFIG.arc). Each site lies `at` paces along the east road (realm.js
    `ROAD`) and `side` off it: the wolves' clearing in the Brackenwood (111), the boar's ground in the
    open country (202), the bandits' camp short of Hollin Cross (234) — and their two toll posts, by the
    road 21 paces either side of the camp: a man walking the road to the mark, from the village or from
    Hollin Cross (where the Map's road from Highstrand ends), comes to one before any of them has seen
    him, and the waymark leads to the nearer. (As first built one post stood 21 paces PAST the camp, he
    was seen 33 paces short of it, and the parley Sir Warin had promised was never offered; the first
    review moved it to the village's side, and from Hollin Cross he then passed the camp to reach it.)
    The scenery of each stands always (drawn within 170); its band — four wolves and their leader, the
    boar, five bandits and Fulk their chief: `BODIES`, read by all — is there only while that work is
    TAKEN and he is within `muster` (62), and is gone, to be whole again, beyond `dismiss` (92) — never
    under his eyes: no band follows him past `reach` (48) —, on a death, on a journey or a reload. From
    `AHEAD` (14) paces short of that line their bodies are made one a step and kept waiting
    (`foes.ready`), so the muster finds them made — five or six made in the one step he crossed the line
    was a frame or two lost just there. Sir Warin gives the first of the three not yet done, if his rank
    is enough ("That is work for a Knight." otherwise), with one piece of counsel: the wise way, if his
    Wisdom is enough to hear it, else how to fight it and that a wiser man would know another way. BY
    ARMS: the last of the band killed — or, at the camp, Fulk: "Break the chief and the rest will lose
    heart" is Sir Warin's counsel and it is kept (the bandits still standing run and are gone a few
    seconds on, and the work is finished by arms with a line of its own). BY WITS (`wits`: Wisdom 4 / 8
    / 12; a spot's E only says what it is and "(Wisdom N)" to a man without it): the wolves — three
    unlit watch fires round the clearing, each lit with E; with the third the pack breaks and runs. The
    boar — the old wolf pit, covered with brush by E; it is then for him to stand so that the pit lies
    between them, and when the boar charges across it, it goes in. A fire is lit, and the pit covered, a
    moment after E — and only by a man still at it: alive, and standing at the spot (`stillAt`; the
    third fire used to light itself, and pay the bounty, for a man who had fallen in that moment). The
    bandits — E at either toll post calls a parley, if Fulk is at his fire (within `CALL`, 30 paces, of
    the man: out on the road, given up somewhere and still walking home, he is not there to be called —
    "No one comes out to you: Fulk is not at his fire."): a truce (nobody prowls or seeks a fight under
    it, and "Toll, friend!" is no news to cry over an ending's caption: `told`), Fulk comes out to a few
    paces off — sent again whenever the man moves, so a man may step back as an armed man comes at him —
    and stands by him for as long as the talk lasts, and a talk in the speech box. A man who goes off
    (beyond `CALL` of Fulk) or will not be come to within twelve seconds is given up without a fight —
    "Fulk finds no one waiting for him, and walks back to his fire.", the truce kept while he goes, as
    below (it used to be dropped there and then, with the chief six paces off). A wise man's first reply
    ("Let me tell you how this ends.") and his word at the end send them packing; "Leave this road, or I
    will make you." or a broken word is a fight; "Not today." (or the talk left with nothing settled)
    lets him go — "Then go back the way you came. And bring your purse the next time.": Fulk walks home
    (to his own ground, from wherever the call found him) and THE TRUCE HOLDS WHILE HE GOES
    (`walkingOn`: until neither he nor the militia at his back is in the sight of any of them, `WALK_ON`
    = 12 seconds at most among them; outstaying it — or walking on past the camp, which the words no
    longer offer — is "You were told to go back. 'Take him!'"). A second parley called while Fulk walks
    back is a parley like the first. (Before the second review the kept truce ended by his distance
    alone, so the militia behind him fell on the chief as he walked home and the camp could be broken
    and paid for with no blow of his; and the words were "Then walk on.", which on down the road held
    for under three seconds.) His answer stands from the moment it is given (`settled`) — the chief's
    last line need not be heard out, as an art is his before "Now show me". A blow under the truce
    (steel drawn, or a device set down before the parley that shoots during it) ends the truce and the
    talk, and the word of a broken parley wins nothing; no parley with a man fallen or being carried
    home spent; no bounty by wits to a man who has fallen. Either way `finishTask` pays the bounty once
    and writes the deed ("Killed the wolves in the Brackenwood" / "Drove the wolves out of the
    Brackenwood with watch fires", and so on; "…, with the militia" when they stood with him) — coin and
    a line, never XP. A fire lit or a pit covered is that sitting's. Whatever happens "a moment later"
    there is counted by the world's own clock (`later()`), never a timeout: a panel holds it and a test
    that steps the world by hand sees it.
  - **The militia** (`CONFIG.arc.militia`): from Knight, once `friends` (8) of the VILLAGE know him
    (`knownFolk()` — every `folk.<id>.met` but those met along the road: Hugh, the horse dealer at
    Hollin Cross, is no neighbor of Brackenley), "Raise the militia" is among Sir Warin's replies; it is
    raised once (a 'chapter' deed). They are `militiaStrength()` strong — floor(known / 3), at least 2,
    at most `max` (6) — and fall in behind him when he comes within 50 of the bandits' camp with that
    work taken; they fight the bandits as allies — held out of every collider in the world, wherever he
    leads them (they used to keep only the colliders about the spot where they fell in, and walked
    through the camp's shelters) —, and go home a few breaths after it is over. They fight on while he
    is mounted (it is HIS devices that are put away). They come to no other fight (the wolves and the
    boar are a man's own).
  - **A fall** costs nothing, as with the rats: `player.onDeath` asks `ascent.deathLine()` (felled
    within 8 seconds of a wolf's, the boar's or a bandit's blow: "You wake up on your straw cot, aching.
    The wolves are still in the wood.") and `ascent.fell()` puts every band and every art in the air
    away (and a crossbow raised for a shot: as a journey does). The work is still taken, and nothing
    that ends in the breath before he wakes is his: the last of a band dying meanwhile — of a burn, a
    springald's quarrel, the militia, the pit or the chief's rout — finishes nothing and pays nothing
    (`died()` waits for a man on his feet), and the band is whole when he comes back.
  - **The Coronation** (ascent/coronation.js). `coronationOwed()` = the rank is King, `coronationAt` set
    and `arc.crowned` not — so a save already King before v5 is owed it, and is told so at a load (and a
    save the old v11 migration left a Lord again with `coronationAt` still set is owed nothing until he
    truly stands at King). In that case Sir Warin's talk opens with the asking: "There is a crown
    waiting for you. Are you ready?" "Not yet" keeps it for another day (and the talk goes on as a
    visit: "Was there something else?"). "I am ready" holds it once the box has closed, the keys still
    withheld (about 25 seconds, not to be skipped, and counted by the WORLD's clock — the glue's `pause`
    and `each`, stepped from update: a panel or a hidden tab holds it where it stands, so he cannot be
    crowned unseen; while it runs `ascent.busy()` keeps a deed's lock off it; cut short — a fall, the
    world left under it — it crowns no one, clears the yard, and is still owed): a fade; he is stood
    before the knight; up to eight men of the village drawn up in two lines down the yard (militia
    figures, each named 'coronation-guard', gone again after); the bells; "Kneel." and he kneels (the
    `kneel` track); Sir Warin's words over him; at "— rise, King <name> of Aldermere" `holdCoronation()`
    sets `arc.crowned`, the crown is on his head, the fanfare, gold sparks, the guard's salute, "Long
    live the King!"; a fade back, and one gold toast. It pays nothing. The eye's four moves keep to the
    north side of the two of them and within 8 of them: the pavilion stands to the south and the reeve's
    barn to the west, and the eye would pass through either. From then on he wears the crown, the
    Character page reads "King, crowned", and Sir Warin is a teacher to visit as before. The Quest Board
    and the Tome (panels.js `crownText`): between the crown earned and the crown set on his head, "The
    crown is earned. Sir Warin waits in the training yard to set it on your head."; after the ceremony
    the day it was HELD (`arc.crowned`), not the day it was earned. A load keeps `arc.crowned` only as
    that day or `true` (anything else is dropped, and the crown is owed again), and only a King wears
    it.
  - **The Character page** (ui/character.js; the owner's "separate tab from Settings"). The Esc panel
    has two tabs, Settings and Character; it always OPENS on Settings (Esc must stay the way to the
    settings), and Esc shuts it from either. The page: his figure — the player's own rig built a second
    time, in the outfit of his path and rank with what is in his hand, turning slowly or dragged round,
    in a small scene and WebGL renderer of its own that exist only while the tab is open (freed on
    leaving it; the stage wears COPIES of the game's shared materials and disposes them with itself —
    three hangs a listener on every material a renderer draws, and on the shared ones each opening of
    the tab left its dead renderer held for good) — and beside it his name, rank and path; health,
    stamina today and the weapon in hand; the four virtues with their XP bars (his path's marked);
    before a path is chosen the Four Paths and what each grows from, after it what his outfit turns
    aside and how hard he truly strikes — a swordsman's "Your blow: 6.2 — the weapon’s 1 + 3 for a
    Lord’s training, ×1.55 for Athleticism 12", the others' "Arts strike: ×3.33 — Wisdom 13 ×1.60, a
    Knight ×1.6, the staff ×1.3" (a wizard's bare hands ×0.7 in the staff's place), every figure read
    where arts.js reads it ("Arts strike ×1.60" used to give the virtue's share alone); every art with
    its key, what it does and how it stands (learned · Sir Warin can teach it now · taught, to be built
    at the workbench · first build the device waiting, then Sir Warin can teach it · the level it waits
    for); and, from Squire, the Ascension — each piece of work in its order (closed, open — "Sir Warin
    has it to give" of the FIRST not yet done only, "After the wolves" / "After the boar" of those
    behind it —, taken, done and how), the militia ("3 of 8 neighbors know you by name"), the crown.
    READ-ONLY: nothing is bought, set or changed there. It reads the save, the paths' table and config
    live, as How to Play does.
  - **The HUD.** With a path: his path's name under his rank (`#hud-path`) and six tiles along the foot
    of the screen (`#hud-arts`): the key, the art's name, and its state — ready (gold), waiting (a veil
    that drains with the cooldown), not yet taught ("ask Sir Warin" — or, of a device taught and
    waiting, "build at bench", and of an art ready behind it, "bench first"), locked (the level it
    wants), or (a wizard) wanting his spellcaster. The word under a tile is the glue's (`tileNote`);
    hudArts.js only draws. The keys do the work; nothing there is clicked. The row gives way to the
    speech box (it is hidden while a talk or a call stands), and the toasts are raised clear of it. The
    foes' bars are DOM in `#foe-bars`, placed each frame like the prompt tag. Damage numbers now show
    fractions to a tenth (a swordsman's 17.2), whole numbers as before.
  - **The dummy and the rats** are targets like any other: an art's every blow on the dummy is one hit
    of its own diminishing curve (the day's cap holds — a seven-cut art only reaches it sooner), and a
    rat killed by an art pays the miller's bounty as a rat killed by the stick does.
  - **The cost.** Nothing was added that makes light (the perf rule holds: the lights are as many as
    before). The arts are two puff pools, pooled glows and rings, one mesh or line made and freed per
    blade of wind or lightning stroke, and LIT baked meshes for an artificer's bolts and devices — each
    baked once and handed out as copies sharing that geometry, and freed when they end. The yard is 6
    meshes by day, 9 and a sprite by night; a band at most 6 skinned meshes, there only while fought,
    its bodies made one a step as he comes and given back when it is sent home; the art bar and the bars
    over the foes are DOM. scripts/bench/held.node.mjs counts what three's own renderer still holds
    after bands, arts and the Character tab have come and gone (nothing). Not measured on a real GPU.
  - Told in the game by How to Play (rules.js `pathsSection`, every number from config and the paths'
    table), the keys' fold (1 to 6, X, F), the Map (the yard, with its note) and CROWNBOUND-Guide.docx
    (rebuilt: two new sections, the tour's rows, the keys, the test commands).
  - The Proving Ground (src/proving/ascentCommands.js): `path [sword | wizard | artificer | sorcerer |
    none]`, `art [<name> | all | none]`, `cool` (every art ready), `focus wand | book | staff | none`,
    `task [wolves | boar | bandits take | reset]`, `militia raise | reset | here`, `foes <kind> [n] |
    clear` (foes set down before him; the militia come as allies), `crown | crown reset`, `warin
    forget`, and `tp yard | warin | bench | wolves | boar | bandits`. `rank squire` and `level wis 12`
    are the old commands that go with them. `tp bandits` sets him down by the toll post. Mended after
    the review: `hp 0` fells a man in an outfit again (his armor used to turn the blow); levels set
    below King take back the crown HELD (`arc.crowned`) with the crown earned; `reset miller` forgets
    only the miller. After the second: `focus` takes only the three's own names (`focus __proto__` was
    saved, and the Character tab then threw).
  - The checks are in Session notes ("The Four Paths' own checks"): four smoke scenarios (`paths`,
    `character`, `ascension`, `coronation` — scripts/smoke-ascent.mjs — and `crown` reads the Board's
    new line), five node benches (`npm run ascent-check`: warin, ascent, glue, saves, held) and four
    benches of pictures (arts, armor, foes, yard).
  - **The review (2026-12-06), and what it changed.** Once v5 was merged with `main`, nine independent
    reviewers read and ran it in plain node, each by one lens — the seams with main, input, lifecycle,
    exploits, text, the save, performance, the owner's brief, Highstrand — and nine skeptics then tried
    to refute each finding: 65 findings, all 65 confirmed, and 4 more from the skeptics. All were mended
    but those listed under "Known and left" below. What they were, so that no later change brings one
    back: he could be killed behind a journey's card; the Coronation ran on wall-clock timers (crowned
    unseen under a hidden tab or a deed's lock); "Not today." at the parley was an instant fight, and
    Fulk walked off in the middle of his own talk; the toll post stood past the camp; a parley's word
    was honoured after the truce was broken; the third watch fire lit itself for a fallen man; the
    saddle was a safe house in a fight, with his devices fighting on below; Flash Step and Lunge went
    through walls and bolts through thin ones; a foe struck from afar forgot him in a step (the boar
    shot dead from 26 paces); an artificer's lesson was lost under its last line, and taught twice; a
    `path` this build did not write stopped the game at boot; the militia counted the horse dealer and
    walked through the camp; the crown was owed to a Lord, and the Board said "crowned" the day King was
    reached; the yard was "east of the green"; a Knight was greeted as a Squire; the Character page's
    "Arts strike" was only the virtue's share; numbers were told as fixed prose beside the table that
    held them; bands, an artificer's devices, the ceremony's guard and the Character tab's renderer were
    never given back; a band was built whole inside one step; the test world's `hp 0`, crown and `reset
    miller`. A SECOND review then went over the mending itself — the fixes had been read by no one but
    their author: reviewers by area of the diff, hunting for what a fix broke, and reviewers by the
    first review's lenses, re-trying every finding against the mended tree by another door, with a
    skeptic behind each. Its first reviewer (the arts) found three more things, mended in 04bcc4f with a
    check each: a boar snared while it was still pawing the ground made its whole rush "held", through
    him; a Springald could be set down in a wall, or beyond it, where — since walls began to stop
    quarrels — it never landed one; and Storm Step, told as seven and a half paces, stepped 7.2. That
    review was cut short by an account's usage limit (eleven of its reports, which lived only in the
    agents' last messages, were lost) and was run again on 04bcc4f: twelve reviewers — eight of the
    first review's lenses, re-trying every finding by another door, and the arts, the foes, the glue and
    the checks by area — with a skeptic behind each, every report kept on disk: 47 findings (42
    confirmed, 5 in part, none refuted) and 12 more from the skeptics, one of which was itself wrong
    (that his arts strike nothing in Hollin Cross's round: its harness asked main.js's regionHere(), and
    the glue is given `place`, which is 'village' in all of the one world). All were mended (e0cffa8,
    9698685) but one, under Known and left. What they were: from Hollin Cross (where the Map's road from
    Highstrand ends) he passed the camp to reach the toll post, and was seen; a parley he stepped back
    from, or called while Fulk stood at the far side of his fire, was dropped with Fulk six paces off,
    and Fulk fell on him; after "Not today." Fulk walked back only to where the call found him, and
    "walk on" did not hold for walking on; a parley's ending caption was at once written over by "Toll,
    friend!"; a band fought followed him past the dismiss line and vanished on his heels, and, kept from
    that, followed him on into Hollin Cross, where bandits and the boar were left wedged between houses
    and could be killed from behind them; the last of a band dying of a burn, a quarrel, the militia,
    the pit or the rout paid a fallen man; the kept truce ended by his distance alone, and the militia
    at his back fell on the chief; one of a band fought alone while the rest looked on; a crossbow
    raised stayed raised through a journey or a fall; the word at a load was spent under a deed's sheet;
    E mid-art at a neighbor's, the dealer's or a door had the art fire on under the talk; an art ready
    behind an artificer's unbuilt device said "ask Sir Warin", and he taught nothing; the work's mark
    came after the bench's; a Lord or a King who chose the sword late was promised heavier coats; the
    wizard's bare hands, the Snare's two and Tempest's three were written by hand; a Springald faced to
    a wall within a pace stood in his body, its head in the wall; saves this build did not write (a
    `building` that is no device, a `learned` of null, a crown on a Lord's save or one that is no day);
    the test world's `focus __proto__`; and the checks' own holes — seventeen things a mutation could
    break with every bench still passing (a militiaman's blow taken for his, the grudge's band, the pit,
    the parley's fourth answer, the jam rule, a bolt hanging at a wall, the Coronation guard's release,
    the test world's three mends …) — and the ascent bench failing at random, about one run in eight.
    Writing those checks found three more, mended in 9698685: a wolf stepping round him was held against
    a trunk at his side; Hollin Cross's first houses stand within the reach, and a foe that met a wall
    pressed into it for good (foes now go round a house); and a foe that lost him out past its leash
    went home hurt for good.
  - Known and left: the guard's salute is their spear-levelled pose, not a salute of its own; one
    guardsman can stand close to the eye in the kneeling shot; the yard's ground falls about a pace
    across its length (everything in it is built down to the ground it stands on); outfits were not
    looked at swimming, riding, seated at a desk or asleep. From the review: bursts, cones, chains,
    falling stars and burning or snaring ground are not walled (only a bolt and a carried man are), a
    pot is thrown over a wall, and a post or a trunk stops a bolt only once it has flown a little (his
    hand may be against one); the foes notice only the player and the militia — the peddler's cart and
    mule pass within a dozen paces of all three sites each morning and are let be; a device set down
    before a parley still shoots under the truce (the truce then breaks, the talk is left, and the
    caption says why); a load at Hollin Cross with the bandits' work in hand stands their band up whole
    in its first step (the one door left beside the test world's `go`: one body a step covers a man
    walking or riding in) — before the sitting's first frame is drawn, so nothing is seen to stall (its
    skeptic measured 18–31 ms in node, about 1% of that start-up); the militia fight on while he sits
    mounted; the history's own line for the crown ("The Coronation — crowned sovereign of the realm",
    written by `addXp()` the day King is reached) still stands on that day, before the ceremony is held;
    in the test world a journey begun by `go` within a second of a fall is not refused (real play cannot
    reach it: `travelTo` refuses a man who is down). (One bug of `main`'s own, found by the lifecycle
    reviewer, was left to the owner, not being v5's: spent and walking home as midnight turned, a man
    was still tucked in, abed with a full pool. `main` has since mended it — "Up at Midnight" (d8fa752):
    `rouse()` gets him up from any stage of going to bed — and the mend came in with the merge e58ea85.)
  - Claude's choices (the owner may revisit any): ONE knight who teaches all four paths (IDEAS.md had a
    teacher a path) and his name; the yard and where it stands; that he is there at every hour; the six
    arts of each path, their names, levels (1, 3, 5, 8, 12, 18), costs and cooldowns; 5% a level; the
    armor shares; what the wand, the book and the staff each trade; which three spells are the great
    ones and the bare hand's 70%; that an artificer builds each device at a bench; that the path can
    never be changed; the three pieces of work, their order, their bounties (60 / 120 / 250) and their
    wise ways (Wisdom 4 / 8 / 12); that all of it pays coins and never XP; that the militia wants 8
    neighbours who know him and comes only to the bandits' camp; that the Coronation is held in the yard
    by Sir Warin, when the player says so, and is owed to a save already King; that a fall costs
    nothing; every number in `CONFIG.paths`, `CONFIG.arc` and `CONFIG.foes`. From the review's mending:
    that a blow is remembered 8 seconds and by the whole band, and that fright clears it; that the
    chief's fall routs the camp (Sir Warin had said so); that the toll post stands short of the camp;
    that "Not today." is honoured with twelve seconds' truce; that a rider is simply left (the band goes
    home whole) and his devices are put away; that an answer at the parley counts from the moment it is
    given. From the second review's: that a grudge carries a foe no farther than 48 paces from home,
    where it is whole again at once; that one of a band that sees him brings the rest; two toll posts;
    that Fulk comes out only from his fire, and is given up without a fight; that "Not today." sends him
    back the way he came; that a device waiting at the bench is built before anything more is taught;
    that a foe finds its way round a house by the house's corners, not by searching for a path, and
    gives him up when it is held fast; that a Springald turns only to what it can shoot.
  - Not done (ask first): v4, and v5's merge with it; changing a path; a second teacher, or the paths'
    own teachers and kingdoms (IDEAS.md, The Four Paths / The Four Crowns); armour or arts for sale (the
    sacred rule says no); more enemies or a second round of work once the three are done; foes anywhere
    but their three sites; the militia at the wolves or the boar; PvP; arts at Highstrand or on
    horseback; a wizard's spells learned from the library's books; the artificer's devices seen built
    piece by piece; sounds judged by ear; the Chronicler told what a 'chapter' is (he reads the deed's
    words, as he reads a meeting's); the Tome listing his path (the Character page does).

- The Four Masters (2026-12-07) — **v5 RESHAPED**. The owner, the day after v5 was built: "I changed my mind don't
  have to be constrained to one type of fighting style or group. However, whatever stat you are at the highest level,
  that is the fighting style you have. So if you are high in athleticism, you will be labeled as a swordsman. But you
  have only have one mentor so whoever you choose as a squire that is going to be your mentor for the whole game. They
  just train you right now but eventually you will act as a squire in. Battle in other kingdoms, right now the whole
  map is just one kindom, I plan to have 3 more." Then: "Sorry I meant you can combine fighting styles". Asked where
  the mentors train: "I like the 4 masters option but have them spread out in the bracken wood the swordsmen would
  train outside, the wizards would train inside with in a dark stone 2 story building. The soccers [sorcerers] would
  train a mix of inside and outside but the outside would be gated. The artifers [artificers] would train in a hidden
  underground facility that the mentor will show you have to knock 3 times on a certain stone for the stone to
  automatically open up and let you in." Asked what the keys 1–6 carry: "Choose your six". Asked what his strongest
  virtue gives him: "Title and outfit". The option he chose also said: four masters, one a style; ANY of them teaches
  every style's arts; his mentor gives the work along the east road and holds his Coronation. Put off ("eventually",
  IDEAS.md, The Squire Rides Out): serving his master as a squire in battles in other kingdoms, and three more
  kingdoms. Nothing of the real-life game changed — deeds, XP, the streak, the stamina pool and the sacred rule are as
  they were — and the save's new optional `training` replaces v5's `path` (no saveVersion bump). Built from the
  foundation commit b835971 on `claude/wizardly-johnson-gz4czd` (the masters' table and the pure rules), by builders
  each in a worktree and branch of its own, merged into an integration branch, `mentors/int` (Session notes: "How The
  Four Masters was built"). What a future session must know:
  - **What it reshapes, and why.** v5 (the entry before this one, kept as it was written: read it for the arts, the
    foes, the work, the militia and the Coronation, whose rules did not change) had a Squire choose ONE of four paths,
    for good, from ONE teacher, Sir Warin, in a yard in the meadow north-west of the green; the path was his name, his
    outfit and the only arts he could ever learn. The owner changed his mind the next day: a man combines the styles,
    his name follows his strongest virtue, and what is chosen once and for good is his MENTOR — one of four masters,
    each at a place of his own in the Brackenwood. So the save's `path` became `training` (migrate() makes every v5
    save Sir Warin's squire, its arts on the keys they were on); `CONFIG.knight` became `CONFIG.masters` (with
    `MASTER_ORDER` and `masterWho`, config.js 1320–1328); trainer.js and trainerTalk.js became mentors.js, bodies.js,
    mentorTalk.js and a voice a master (src/ascent/voices/); warin.node.mjs became masters.node.mjs; Sir Warin's yard
    left the meadow (`LAYOUT.drill`, `drillGap` and v5's weeding and paint there are gone, and the meadow grows back
    tuft for tuft: v5 had weeded it only after the draws) for a glade in the wood south of the village; and three
    places were built that the village's one world had no way to hold — a house of two storeys, a hall on a plinth
    behind a gated court, a workshop under the ground — so the world learned floors, rooms, doors and a room light
    (insides.js, swing.js, interior.js). What did NOT change: the 24 arts and every number in their rows (paths.js:
    only their `lesson` lines were made teacher-neutral), how an art is cast and what it looks like (arts.js's pieces,
    artFx.js, artPoses.js), the outfits (armor.js), the foes, the three pieces of work and their rules, the militia,
    the Coronation's beats. Only WHO teaches, gives, raises and crowns moved: his mentor, at his mentor's place.
  - **The rules** (DESIGN §1; the save's are state.js's section "the training", 2430–2645; the arts' are arts.js): (1)
    At Squire (`CONFIG.paths.minRank`) he chooses ONE of the four masters as his MENTOR, once, for the whole game
    (`canChooseMentor` / `chooseMentor`). Before Squire the masters talk with him but take no squire; a man above
    Squire with no mentor (an older save) may choose too. (2) His mentor teaches the arts of ALL FOUR paths — 24
    numbered arts, six a path — each once ITS OWN path's virtue reaches the art's level (1, 3, 5, 8, 12, 18 in every
    path), a path's arts in their order (`slot` is now the order taught, not a key; learnArt refuses one out of
    order). The other three masters teach him nothing, give him no work and crown no one. (3) Every art strikes with
    its own virtue: `pathPower(path)` = 1 + `powerPerLevel` (0.05) × (that virtue's level − 1). (4) His TITLE is the
    path of his strongest virtue (the highest LEVEL). It is kept in the save and changes only when another virtue's
    level PASSES it — a tie keeps it. When it must be chosen anew (none yet, or passed): among the virtues level at
    the top, his mentor's own path; then the most XP toward its next level (xp / (xpPerLevel × level)); then
    `PATH_ORDER` (paths.js `titleOf`; state.js `titleFor` wraps it so that a title is always one of the four). It is
    shown from the moment he has a mentor (under his rank on the HUD, on the Character page), and a change is told
    with a gold toast and a history line. (5) His outfit and the share of a blow it turns aside
    (`CONFIG.paths.armor[title][tier]`) are his title's. (6) The keys 1–6 carry any six numbered arts he has learned
    (`training.keys`). A new art — or a device once it is built — goes on the first empty key; with none empty it is
    carried on none, and he is told to set it on the Character page. The F-arts are never on keys: the Spark (F with a
    spellcaster in hand, once he knows any spell) and the Falling Cut (F in the air, once the Rising Cut is learned, a
    weapon in hand). (7) The plain swing of a TRAINED man (he has a mentor) is (weapon + `edge[rank]`) ×
    pathPower('sword'); with no mentor, the weapon alone (a peasant's stick 1, as ever). (8) A cut's weapon pieces are
    the same sum × the piece's `dmg`. Cast with a spellcaster in hand, a cut BORROWS the weapon (shown in his hand for
    the cut, the spellcaster back after) — never refused for it; with the weapon on the rack it is refused
    ('unarmed'), as in v5. (9) Spells go through the spellcaster in hand. With his weapon in hand, from Knight
    (`handsFrom`) the lesser spells come from his bare hand at `handsPower` (0.7); the great ones, and any spell below
    Knight, are refused ("X takes up your spellcaster") — nothing is swapped for him. The wand goes into his hand with
    his first spell; X cycles wand → book → staff → weapon once he knows one (before that it says, at most once in a
    while, that he has no spellcaster yet). (10) Sorcery is from the hand, whatever is held, as ever. A device is
    taught, then BUILT at his MENTOR's workbench before it is his (`training.building`, one at a time: a device
    waiting holds back only the next DEVICE, never another path's art). (11) His mentor gives the Ascension's work
    (the same three pieces, the same rules), raises the militia and holds the Coronation at his own place, out of
    doors. A King with no mentor is told to choose one first; his mentor crowns him after. (12) Nothing of it is for
    sale and nothing pays XP (the sacred rule); no arts at Highstrand or on horseback. (13) The masters are at their
    posts at every hour (most sittings are evening ones). (14) Upstairs at Dame Idonea's the arts are refused in the
    room's own words, "Not among the books." (its `peace`); everywhere else at the four places they may be used, and
    each place has targets to try them on.
  - **The twenty questions** (the survey of v5's every one-path line asked them, D1–D20; DESIGN answered each). D1 a
    first title over a tie: his mentor's path if it is among the leaders, then the most XP toward a level, then
    PATH_ORDER. D2 the title kept in `training.title`, settled at the end of addXp, inside chooseMentor, silently in
    migrate() at a load, and by the test world after it edits stats; the glue re-dresses him on every 'stats',
    'training' and 'title'. D3 the first lessons: one in the choosing talk (the next art of his title's path if he is
    ready for it, else the first he is ready for); then "Teach me something" offers up to four, one a path, and the
    visit goes on after each, so a new Squire ready for many arts takes them a lesson at a time in one talk. D4 a new
    art on the first empty key; a v5 save's arts on the keys of their old slots. D5 the Spark once any spell is known
    (with a spellcaster in hand); the Falling Cut once the Rising Cut is known, whether or not it is on a key. D6
    every man with a mentor swings with Athleticism's power and his rank's edge. D7 a spellcaster for anyone who knows
    a spell; the wand with the first. D8 a cut borrows the weapon. D9 one device waits at a time, at his mentor's
    bench — so every place has a bench. D10 the other three greet him, say whose squire he is and where that master
    is, give a line of their own place, and each, in his own words, will not teach him; before Squire every master
    gives a peasant's talk (who he is, what a mentor is, how far off Squire is). D11 a King with no mentor chooses one
    first. D12 before a mentor, the mark leads to the nearest master he has not been to this sitting. D13 Master
    Gervase shows the stone to his own squires, at the choosing (`training.shown`); the Map never draws the workshop.
    D14 every Coronation out of doors at the mentor's place, on a mark planned for it, the eye on the mark's side with
    the zoom carried on its glides. D15 the work's words one set, said by any master ("Sir Warin" became "his
    mentor"). D16 a new optional `training` in place of `path`, no version bump. D17 the lessons' lines in paths.js
    teacher-neutral, each master framing them in his own voice. D18 Dame Idonea, Master Gervase and Lady Basilia
    (`CONFIG.masters`). D19 the keys set on the Character page: six boxes with a × each, and a row of buttons 1–6 for
    every art he has learned (onto a key that holds another art, the two change places). D20 history lines 'mentor',
    'lesson' (naming the mentor) and 'title'.
  - **Who owns what.** src/state/paths.js says what a path and an art are (pure; `levelsOf`, `allNumbered`, `nextOf`,
    `teachable`, `upcoming`, `titleOf`, `artStatus` called with the ART's own virtue level; v5's `artOn`, `nextLesson`
    and `nextLocked` are gone). state.js's section "the training" is the save's rules: `getTraining`, `mentorId`,
    `titlePath`, `canChooseMentor` / `chooseMentor`, `settleTitle`, `virtueLevelOf`, `pathPower`, `armorShare`,
    `learnArt` (→ `{ key }`: 1–6, or null with all six full), `artToBuild` / `setArtToBuild`, `artsKnown`, `keysOf` /
    `firstEmptyKey` / `setKey` (a swap), `knowsWizardArt` / `focusInHand` / `setFocus`, `stoneShown` / `showStone`;
    v5's `getPath`, `pathId`, `pathLevel`, `canChoosePath`, `choosePath` and `artLearned` are gone, and so is every
    `p.id === 'wizard'` gate. combat/arts.js is what an art does, now by the keys, each art by its own virtue, with
    floors (`groundAt`, `peaceAt`, a target's `y`). src/ascent/mentors.js stands the four places and the four bodies
    up and keeps them (createMasters: each master's post, E spot, bench spot, targets, `inside`); src/ascent/bodies.js
    is each master's body; mentorTalk.js and voices/<id>.js are their words; src/scene/masters/ are the four places
    (index.js calls each place's builder with the seed its own check proved); insides.js, swing.js and interior.js are
    the plumbing; masterwoods.js and realm.js / terrain.js / scatter.js the land. ascent.js is the GLUE, and still the
    ONLY file main.js speaks to of all of it — but for `insides` and the room light, which main.js makes and hands on.
  - **main.js's new hooks.** `insides = createInsides(terrainHeight)` and `roomLight = createRoomLight(scene)` at load
    (the light made at nothing, so the count of lights never changes); `player.groundAt = (x, z, fromY) =>
    insides.groundAt(x, z, fromY) + field.riseAt(x, z)`; the camera's ground `insides.groundAt`, its room
    `villageRooms` (the hovel by x and z as ever, else `insides.roomAt(x, y, z)` — by the height of his FEET, a storey
    each), its guard min(village.sight, hollin.sight, insides.sight); E's chooser offers a spot with a `y` only from
    that floor (within 1.3 of the floor under him, not his feet: a leap keeps it) and a spot with a `room` only in
    that room; `focusOn(x, z, y?)`; the edge's 'wood' words ("The wood is too thick to go on. The path leads back to
    the village."); the walk home is told in a fade from within a master's walls (`ascent.inside(x, z, y)`); each
    frame `roomLight.set(insides.roomAt(…))` and `roomLight.update(dt)`; `__game.insides` and `__game.roomLight`.
  - **The site plan** (layout.js `LAYOUT.masters`, 117–228: every place builder built to it, and the site plan won
    where DESIGN differed). Bearings are the Map's, clockwise from its north (layout.js `NORTH` 0.45: world +x is
    bearing 334°, +z 64°); r is the distance from the village's middle; every mouth stands a pace inside the
    clearing's rim (`VILLAGE_R` 78). Chosen against the land survey's every constraint: never within 43° of north (the
    road to Highstrand), 77 and more off the east road, 130 and more from the work, 30 and more from the west road,
    the paths clear of the clearing's trees, the ground level enough. A place is walkable `pieces` (rects { x, z, hx,
    hz, yaw }; `under: true` for the workshop's room and stair), a `path` from its `mouth`, its `half` width, its own
    rects and its `ceremony` mark ({ x, z, facing, side }; `side` −1 is the master's right, where the eye stands;
    `free`, the box kept clear for the guard and the eye, 9.55 by 6.9 and 3.4 high). Sir Warin's training yard, in a
    glade 26 × 32, at 172° and 126.0 (south): its path 33.2 long and 2 to either side of its line, from a mouth at
    174°, r 77.1, marked by a capped oak post with his shield (white, a red chevron). Dame Idonea's stone house, in a
    clearing 20 × 26, at 269° and 106.8 (west): its path 16.0 (12 and 4, a bend of 30°), 2, from 274°, r 77.0, marked
    by a standing stone with a cup and two rings cut in it. Lady Basilia's hall and walled court, on ground 23 × 38.5,
    at 222° and 120.5 (south-west): its path 28.9, 2, from 210°, r 77.0, marked by a dark staff 3.1 tall with a long
    red pennon. Master Gervase's glade, 16 × 16 — and under the thicket beyond it, the workshop — at 134° and 117.0
    (south-east): its path 32.5, 1.5, from 132°, r 77.0, marked by NOTHING: a narrow way between two close oaks.
  - **Sir Warin's training yard** (src/scene/masters/yard.js). v5's yard — trainingYard.js `buildTrainingYard`,
    unchanged inside: the rails, three pells, the straw butt, the rack, the workbench, the striped pavilion and its
    cresset — stood at the back of its glade and TURNED (rotation.y 2.831) so that its open side looks up the glade at
    the path's end. buildTrainingYard knows nothing of turning, so yard.js builds it about (0, 0) on the glade's
    ground turned back into its frame, turns the group, and carries every point and collider it hands back through the
    same turn (all its colliders are circles: exact). What the game ROCKS — the pells and the butt — is taken out of
    the turned group: the game tips a pivot about the WORLD's x and z (the blow's own way), and in a turned group a
    pell would lean sideways; each pivot stands unturned at its own spot, the post turned inside it. v5's stream of
    chance is kept (`YARD_SEED` 4117; the seed it is handed is ignored), so the yard is drawn post for post as it was.
    Out of doors and on one level: no floor, room, guard box or light; 110 colliders on the end of the world's list;
    near, 7,506 triangles and 6 draw calls (+5 in the shadow pass) by day, 7,560 and 10 at night; the pells and the
    butt (a mesh each, the game rocks them) put away beyond 75 — not a house's 45: the yard is seen straight down its
    path — the rest beyond 170. Targets: the three pells and the butt; the bench is v5's workbench; the Coronation is
    held just before the yard's open side, looking up the glade. No guard for the pavilion (v5's had none, and a box
    will not fit a round tent): the eye can still be swung into it from behind the back rail.
  - **Dame Idonea's stone house** (src/scene/masters/house.js). Two storeys of dark stone (slate and basalt tones),
    square to the map (floors.js, the camera's rooms and its guard are all square), 12 × 12 outside with walls 0.8
    (10.4 × 10.4 within), at the back of its clearing, its door in the +z face toward the path across a forecourt 10
    deep. Floor 0.89 (the highest land under it + 0.3); a storey of 3.6 (the upper floor 4.49; the hall's ceiling
    4.24, under boards 0.25 thick); the upper storey 3.35 to the tie beams (7.84), open to the rafters under a steep
    roof (47°) of dark slates. The door, 1.3 × 2.25, hinged at its west jamb, swings INWARD a half turn and lies flat
    against the wall (swing.js; a rider's bar). THE HALL (room 'house-hall', its light 12): her lectern at the back
    facing the door — her post, every number of it from bodies.js `STATIONS.idonea` —, a pricket candle on her left
    (her right is kept clear for her lantern staff), the work table against the front wall east of the door (the
    bench), a scorched oak post that rocks and a stone pillar with a painted ring (the targets: both ROUND colliders,
    which a bolt reaches — a box is a wall to a bolt), a warded circle inlaid between them, a hooded fireplace,
    shelves, an iron-bound chest; the stair up the west wall, 1.4 wide, its foot 1.6 from the front wall, rising 0.5
    in 1 to a landing over a nook walled up solid. THE STUDY (room 'house-study', `peace: 'Not among the books.'`, its
    light 8): her shelves, desk, window seat, armillary sphere and bed. Nothing upstairs stands where nothing stands
    below it (bump.js answers in plan unless it is given a floor): each thing upstairs is ONE plain collider over its
    fellow below — the bed over the work table, the desk over the chest, the sphere over the pillar, the chimney
    breast over the fireplace —, and only the well's rail and the wall over the door stand upstairs over open floor,
    with heights (y0/y1). The stairwell is railed to the CEILING: its check shows a rail 1.1 high lets a Rising Cut
    carry him over. What is seen from within is in `insideMaterial(0.35)`; the windows are unlit panes the hour
    colours. 27 colliders (walls last), 29 guard boxes, 7 floors, 2 rooms; 21,207 triangles and 10 draw calls (+2 in
    the shadow pass) near; 8,048 and 4 (+2) from 45 to 170; nothing beyond. The Coronation in the forecourt.
  - **Lady Basilia's hall and court** (src/scene/masters/hall.js). ONE LEVEL everywhere: nobody ever stands over
    anybody, so every collider is plain and the topmost floor is the floor under his feet. THE COURT, open to the sky,
    16 × 18 within walls of pale stone 0.5 thick and 2.7 over the highest land along each bay (in bays that step with
    the ground), keeps the land as it lies (no floor of its own): her post by a great brazier (`STATIONS.basilia`),
    two straw men, a stone bench under a vine. THE GATE, 2.4 wide, in the +z wall toward the path: two oak leaves
    swinging into the court and folding flat against the wall; anyone may open it with E; a rider's bar. THE HALL
    behind (14 × 10 outside, walls 0.6), its front wall the court's back wall, on a plinth: floor 1.16 (the highest
    land 0.864 + 0.3), steps 1.89 long down into the court between cheek walls, its door (1.2 × 2.2) onto the court;
    within (room 'hall-hall', light 14, `insideMaterial(0.5)`): her dais (0.3) and great chair, hangings in her murrey
    and gold, a brazier, the third straw man and the bench. The straw men's arms are round colliders. 32 colliders
    (the gate's and the door's shut boxes among them), 31 guard boxes, 3 floors, 1 room; 10,000 triangles and 9 draw
    calls (+5 in the shadow pass) near; 3 (+3) at 100; nothing beyond 170. The Coronation in the court, 3 before the
    hall, looking toward the gate.
    (Her great chair's gold, "her flame", was drawn as an upright crossed high by a short bar, a Latin cross, until
    Martia's mends of 2026-12-17; since then it is a gold flame, a teardrop with a lick to one side, the same size
    and place (docs/martia/RULINGS.md R48; hall.node.mjs 2c holds its shape), and the 10,000 triangles near are
    10,032.)
  - **Master Gervase's glade, the knocking stone and the workshop** (src/scene/masters/workshop.js). His glade: his
    trestle table under a canvas awning (his post, `STATIONS.gervase`), and on its −z edge an outcrop of mossy
    boulders with the DOOR-STONE upright in its face (1.2 wide, 1.7 tall, 0.45 thick, its sill −0.588). Knocked on by
    a man he has shown it to — one E: he is walked to `knockAt` (0.40 out), turned square, and raps three times — it
    grinds DOWN into the ground in 2.6 s, in jerks (`jerky`), dust at its jambs, `sfx.grind` and a thud, 1.9 deep, its
    top under the turf. (It sinks rather than slides: a slab sliding aside wants a slot in the rock that a camera can
    look into, and sweeps a man beside the doorway.) It shuts itself 2 s after he has gone a step under the sill, or
    once he has stood more than 6 off for 25 s; never on a man in its way; a lever below ("pull the lever", offered
    only in the room) opens it from within. To a man not shown it, it offers no E: a stone like any other. Behind it a
    stair of 16 steps (rise 0.256, run 0.431; drawn over a walked ramp from −0.608 down to −4.7, 1.6 wide, open to the
    sky between its walls for 5.25 and then roofed) goes down under the thicket to the WORKSHOP: a room 14 × 18 and
    3.24 high, its floor −4.7 (4.11 under the sill) and its roof at −1.16 (0.2 under the lowest drawn land over it),
    with the great bench (his squires'), a forge, a trebuchet's frame and a spring engine, racks, drawings pinned up,
    lamps, and a gallery of three shields on posts (the targets; three round colliders each). Four rooms ('workshop',
    and the stair's three: the room light 13 below, 6 on the stair) in `caveMaterial` (a constant dim fill: the same
    at noon and midnight). 238 colliders — the RING of 109 (r 0.5, 0.8 outside the walls of the room and the stair:
    layout.js works it out) and THE THICKET'S EDGE (below) dressed as bramble, boulders and a fallen trunk, the 22
    risers, the stone's box, the walls last —, 168 guard boxes, 1 ramp, 4 rooms; at most 19,171 triangles and 14 draw
    calls in view (the shadow pass counted in); 2 at 100 off. Built with seed 7 (its default, and its check's). The
    Coronation in the glade, looking across it toward the way in.
  - **The land** (the LAND builder's; land.md was the survey). realm.js: `walkGap` is UNCHANGED (scatter, roadside,
    Hollin Cross and the Map's East Road wood test it in the middle of their draws: a change re-rolls 1,268 of the
    1,280 backdrop trees); new beside it are `masterGap(x, z)` (how far outside every surface piece and path; < 0
    inside), `underGap` (the same for the under pieces) and `MASTERS_REACH` (146.64, the farthest corner of any
    master's ground). min(walkGap, masterGap, underGap) is asked only where walking is meant: `REALM_BOUND.clamp`, and
    `regionAt` → 'wood' where min(masterGap, underGap) < 4 (asked after 'hollin' and 'village'). terrain.js: the
    HOLLOW — the drawn hills × smoothstep(masterGap, 14, 40) (:136), so within 14 of a place the drawn land IS the
    walked land and past 40 it is the base's; the glades' earth and the paths' dirt painted before the `d > 74` early
    return, by a gap of their own; the tiles fine near the places. THE CARVES (`CARVES`, :80) lower the WALKED land
    only (terrainHeight) to −4.7 under the workshop's room and stair, walls and all, asked before anything else; the
    drawn land stays whole over the room (seen from below it is not drawn at all, so the room has a ceiling of its
    own). THE MOUTH (`MOUTH`, :84): over the stair's open part, between its walls from the roof's edge to the stone's
    back, the drawn land is not drawn at all — 8 cells, 16 triangles — its vertex lines laid exactly on the walls'
    inner faces, and the workshop closes the hole (walls up past the land, the portal's face, the roof). (A first way,
    letting the land down over the stair, left a bank of turf across it: one height for every x and z cannot open a
    stair under a hill.) scatter.js: the trees about the places are SKIPPED AFTER THEIR DRAW — `const into =
    Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s) ? THROWAWAY : batch` (:343), never a `continue`, never
    a re-roll —, near trees cleared 2.2 × their size and the far trunkless ones out to `FAR_CLEAR` 32. The masters'
    near woods are a module of their own, src/scene/masterwoods.js (`buildMasterwoods`, built last by world.js, from
    streams of its own, its trees in a list of its own — never `scatter.trees`, which flora.js reads in the middle of
    its draws): trees of the near kind with trunks, shadows and sway, out to FAR_CLEAR about each place and its path,
    a collider on each trunk a man can reach, undergrowth where the wood meets the open ground, and the markers at the
    mouths (Master Gervase's two oaks instead). 413 trees, 58,366 triangles in 8 meshes, 2 a place (+ the trees'
    shadow pass: 3 draw calls a place); 29 colliders (the trunks a man can reach, the three markers): the world's
    1,003. flora.js lost the old yard's weeding (`drillGap`) and exports `addFern` and `addBush` with a `y`. map.js:
    The Bounds out to 150 (`VIEWS.bounds.r`, 100 before; its wood picture re-rolled: a picture only), the four places
    drawn with their ways and a note each — ids 'yard', 'stone-house', 'hall' and 'glade' — and Master Gervase's only
    ever "A clearing in the wood south-east of the village. A gruff old man works there." The Bounds opens wherever
    regionAt says 'wood'.
  - **The plumbing** (the PLUMBING builder's). src/scene/insides.js, `createInsides(land)`: ONE object, made once by
    main.js and handed to whoever builds a place — `slab` and `ramp` (floors.js), `groundAt(x, z, fromY)` (the highest
    floor no higher than his feet and a step; off every slab and ramp the land, bit for bit), `addRoom` / `roomAt(x,
    y, z)` (by the height of his FEET), `boxes` (the camera's guard: a LIVE array) / `addBoxes`, `sight`, `peaceAt`. A
    room is { id, minX…maxZ, minY?, maxY?, ceilY, dist, peace?, light? }; rooms must not overlap. src/scene/swing.js,
    `createSwing`: one machine for a door, a gate of two leaves and a stone that sinks — the SHUT BOX stays in the
    world's list for good, PARKED off the map (1e6) while open so it keeps its place in the order (the walls have the
    last word), back only once the part is home; a close refused while a man stands where the part sweeps, and a
    closing part giving way to one who steps in; its eye box in the guard only while shut; `riderBar` (a rider or a
    man with the plough is held out); its sounds at the frame. src/scene/interior.js: `insideMaterial(fill)` (the
    sky's fill scaled within: under a roof a floor was still 37–61% as bright as sunlit ground), `caveMaterial(color)`
    (the fill replaced by a constant), `dress(group, material)` (only what is seen from WITHIN: the outer faces keep
    the plain baked material, or the house is dark from the lane), and `createRoomLight(scene)`, the ONE point light
    the masters' rooms share — made at load at intensity 0 (three counts it all the same, so no program is ever
    compiled again; a light added later recompiles 7), eased up at the `light` of the room he stands in and to 0 out
    of every room. combat/bump.js: an optional last argument `floorY` on solidAt, rectOnLine, firstRect and pushOut —
    given, a collider with heights (y0/y1) that would not stop a man on that floor is passed by (floors.js `reaches`);
    not given, every answer as before (62,000 answers checked against the base). camera.js: `glideTo(yaw, pitch,
    seconds, dist?)` — the zoom carried on the glide's own curve (a zoomTo beside a glide flew the eye 7.6 out to the
    side before it came round). audio.js: `sfx.grind(vol, seconds)` (a low rumble under short gritty bursts, never
    even) and `sfx.knock(vol)`. And the places' picture bench (scripts/bench/place.*: Session notes).
  - **The bodies** (src/ascent/bodies.js; src/ascent/mentors.js keeps them). Sir Warin is v5's knight, built as before
    (trainingYard.js `buildKnight`, seed 77; the thatcher's five hidden tools now taken off him, :787). The three new
    masters are built the way he is: a village rig (a woman of figure.js, a man of man.js), their dress hung on the
    rig's own joints and folded with the rest into ONE skin (skin.js) — one draw call standing and one in the sun's
    shadow pass, as a householder costs; no light in any of them (after dark a glow sprite, the village's way). Their
    characters (keep to them in every line): Dame Idonea, forty winters among books, patient and dry, says little,
    exactly (a woman tall for one, ×1.1: a soot-black gown, a lichen-green hood with a long liripipe, a girdle book;
    she reads at her lectern and leans on her lantern staff to talk — chores.js `read`, `staffLean`, the staff a new
    tool, `lanternStaff`); Master Gervase, who built siege engines for the king at Kingsholt and now builds stranger
    things under the ground, gruff, half-deaf from his machines, delighted by anyone who asks how a thing works
    (×1.05, his back bent 0.1 rad from his bench: a scorched leather over-cote, a felt cap, a satchel of drawings; he
    works at his table with his mallet, `peg`); Lady Basilia, who holds a hall in the wood and every guest in it with
    her voice, and says the harder trick than fire in the hand is getting a room to listen (×1.1: a murrey gown, a
    black mantle lined with vair, the white barbette — a headdress new to figure.js —; she tends her brazier, `tend`,
    and talks with fire in her open palm, figure.js's light 'palm'); Sir Warin as v5 built him, an old knight, plain,
    dry, kind under it. Each place builds its furniture to the master's `STATIONS` (bodies.js: the lectern, the table,
    the brazier, in his own frame), so the hands find the book, the work, the coals. Standing: 1,860 triangles (Sir
    Warin), 1,598 (Dame Idonea; 1,882 with all she shows), 1,908 (Master Gervase; 1,952), 1,908 (Lady Basilia; 1,920).
    Master Gervase has a knock of his own (chores.js `knock`, three raps of the fist on a face 0.42 before him), built
    and checked but not used: at the showing the MAN knocks — a pose new to the player (`player.knock()`,
    playerAnim.js `KNOCK_RAPS` 0.14 / 0.34 / 0.54 s after the fist comes up; the sound, `sfx.knock`, three raps 0.2 s
    apart). mentors.js stands each master at his post on the floor there (a collider r 0.3, with a storey's heights
    where a floor is over his post), draws and steps him within 70 (`SEEN`), watches whoever comes within `watch` (9:
    his eyes on the man's face, 1.45 over his feet), turns to the man he talks with at 2.6 rad a second and back to
    his work after; E reaches him from `reach` (2.7).
  - **The words** (src/ascent/mentorTalk.js — its head lists every script and the `w` the glue hands it — and a voice
    a master, src/ascent/voices/<id>.js). The scripts are the same for all four; each voice is a table of parts (a
    line, a list, or a function of the moment's facts) in that master's own words, and names his place three ways:
    `place`, his own word ("the training yard", "the stone house", "the glade", "the hall"); `home`, as another speaks
    of it ("her stone house, in the wood west of the village"); and `bench`, where a device is built — Master
    Gervase's is "the great bench in Master Gervase's workshop, under his glade" only to a man he has shown the stone,
    and else "the bench where Master Gervase works. Ask him to show you the way". Each frames another kind's art in
    his own voice (Sir Warin: "I am no wizard. But I rode eleven years beside one…"). Before Squire every master gives
    a peasant's talk (who he is, what a mentor is, how many levels to Squire). THE OFFER, to a Squire with no mentor:
    who he is (to a man he has not met) and his place, then What is a mentor? · Where are the other masters? · Will
    you be my mentor? · Not today. Asked, the WARNING comes whole before any yes: what a mentor is (if not yet heard);
    every art grows with its own virtue; only real deeds, logged at the Quest Board, raise one; a neglected virtue's
    arts stay weak; the title his levels give him beside THIS master (a tie his master's own kind decides is said so);
    another virtue passing it changes his title and his coat; six arts at the ready (the aside "Keys 1 to 6. Set them
    on the Character page (Esc)."); one master, for good; and the line of war (`WAR`, mentorTalk.js:92: "One day there
    may be war beyond our borders, and a squire rides with his master."). Then "I am sure. Be my mentor." · "Let me
    think again" (which keeps nothing). `w.choose()` makes him the master's squire BEFORE the line that tells it (a
    talk left under that line keeps the choice), and he is dressed for his title there and then; his outfit is told,
    his first lesson given, and — Master Gervase only — "Come. I'll show you how to get in." (`w.show()`, asked for
    before the line). A LESSON: the master's frame for the art's kind, the art's own lines (paths.js, now
    teacher-neutral), and the art his (`w.teach`) or set to wait at the bench (`w.build`) as the LAST line BEGINS; the
    key it landed on is told, or the Character page when all six are full. HIS MENTOR'S VISIT: (Show me the way in,
    for Master Gervase's squire not yet shown it) · Teach me something (when there is something: up to four arts, one
    a kind, never a device while one waits; the visit goes on after a lesson) · What comes next? · Is there work for
    me? · Raise the militia (once offered) · How do the arts grow? · Goodbye. ANOTHER MASTER'S SQUIRE (`pupilOf`): a
    greeting, whose squire he is and where that master is, a line of this master's own place, goodbye — no lesson, no
    work, no crown, and in his own words one master to a squire. The work's words are arc.js's, ONE set said by any
    master ("Sir Warin" became his mentor: `mentorWho`, the bounty's word; `work({ militia: false })` — the militia is
    a reply of the visit's own, so it is not offered twice; `raiseMilitiaTalk`). His mentor asks whether he is ready
    to be crowned (`ceremonyAsk`) and says the words over him in his own voice (`ceremonyWords`). The narrator's lines
    are mentorTalk.js's too (became, owes, hasLesson, toBuild, titleChanged, risen, crownWaits, canTeach, noFocus,
    learnedLine, builtLine). Nothing of the workshop is ever said to a man not shown the stone (`w.shown`, which the
    WORDS builder added to DESIGN's `w`). masters.node.mjs walks every script in every voice over every state that
    changes a line: 22,294 ways, 2,297 different lines, the longest 118 letters ("Your mentor teaches you every art of
    every kind, as your virtues allow. Gives you work. And one day, perhaps, a crown.").
  - **The glue** (src/ascent/ascent.js, still the one file main.js speaks to: `initAscent(game)`; coronation.js the
    ceremony). It builds the masters at their places (createMasters), the foes, the work (createArc), the arts, the
    outfit and the art bar, and answers E, the keys 1–6 and X, each step and each frame. TALKS: E on a master stages a
    talk where the two stand and runs ONE script, chosen by what he is to this master — his mentor, with a crown owed:
    `ceremonyAsk` first (put off, the visit goes on in the master's own "What else?"); his mentor: `visit`; another
    master's squire: `pupilOf`; a man who may choose: `offer`; anyone else: `peasant`. What a talk asks of the world
    after it (the crowning, the stone's showing) is staged once the speech box has CLOSED, the keys still withheld.
    THE KNOCK: E at the stone — offered only to a man shown it, from before its face, while it stands shut — walks him
    to `knockAt`, turns him square, and he knocks; the stone opens if he is still there and on his feet. THE SHOWING
    (Master Gervase's squire, after the talk that asked for it): in a fade, the master a pace to one side of the face
    and the man where a knock is made, the eye before the face on the master's side; "This is the way in. Knock on it,
    as you would knock on a door. Go on."; he knocks, and as the stone BEGINS to open he has been shown it
    (`showStone()` before any later beat: cut short after that, it is his; before it, the master offers "Show me the
    way in" at the next visit); the grind; the master's last lines; a fade, and the master back at his post. THE
    BENCH: E at his mentor's bench with a device waiting — 2.6 s of work (`craft`, four taps), the device his at 2.3 s
    (learnArt: onto the first empty key) with a gold toast; any other master's bench is off. THE WAYMARK, first that
    holds: a crown owed and his mentor not yet visited this sitting; a choosing owed — the nearest master he has not
    been to this sitting; a lesson his mentor has for him; the work in hand (on the road, or once he has asked after
    it); a device waiting — for Master Gervase's squire not yet shown the way in, Master Gervase; once shown, the
    stone; else the bench. A master's mark is put away once he has been to him this sitting; no label names the
    workshop. THE NARRATOR's words wait on a queue of their own by the world's clock (`soon` / `tell`): never under a
    panel or a deed's sheet or on the road, and KEPT over a fall or a journey (dropWaits leaves them); at each load a
    word of what waits (the crown, a mentor to choose, a device, a lesson). THE KEYS: 1–6 cast what is on them (with
    no mentor nothing happens and nothing is said; an empty key: "Nothing on this key — set your keys on the Character
    page (Esc)."; a refused key's tile blinks); X changes the spellcaster once he knows a spell (else a word that he
    has none yet, not over and over); F is arts.js's attack(). HIS OUTFIT is put on again at every 'stats',
    'training', 'title' and 'arc' change (`dress()`: his title's outfit at his rank's tier, the crown, the title
    line); what is in his hand is `hand()`'s (the weapon borrowed for a cut, a device shown for its cast, else his
    spellcaster). THE CORONATION (coronation.js `holdCeremony`) at his mentor's place, on its `ceremony` mark, out of
    doors: the master on his mark, the guard of 8 in two lines down the aisle, every beat by the world's clock; the
    eye's moves were set for the master's right (Sir Warin's) and are mirrored for a mark whose `side` is his left,
    the zoom carried on the glides (camera `glideTo`'s `dist`); `busy()` keeps a deed's lock off it and off the
    showing. The test world's `crown` waits `a.later(0.3)` (the console is not a panel). `inside(x, z, y)` tells
    main.js a point is within a master's walls (a man spent there is hurried home in a fade). THE GLUE'S LAST RUN (2b,
    merged into `mentors/int` at 4d92027, after this entry's base) put the real house and workshop in place of the
    stand-ins index.js built at the base, with the seeds their benches build them with (7 each), and decided: the
    masters' 0.3 colliders go into the world's list BEFORE their places' (spliced in where the places' begin,
    mentors.js:71 and :91), so that a place's walls and furnishing have the last word — pushed after them, Dame
    Idonea's left a man squeezing behind her 0.20 into her back shelves; the places are handed the game's own `sfx` as
    their `sound` (createMasters' `sfx`; handed the glue's sound() function, the real stone was mute); the Coronation
    (coronation.js:96) and the showing (ascent.js:630) set the eye down at once, `orbitCam.snap?.()` after `focusOn`,
    while the screen is dark — eased from her lectern, it passed out through her house's walls; a device waiting that
    learnArt would refuse is not begun at the bench, and he is told why in a toast (ascent.js `notYet`, :670): "You
    cannot build the <device> yet: it needs <Virtue> <level>, and yours is <his level>." or "You cannot build the
    <device> yet: the <device before it> comes before it." (the longest, 83 letters: "You cannot build the Great
    Arbalest yet: it needs Intelligence 18, and yours is 17."); the glue sets only its WISH on the stone's E
    (`stone.spot.off = !stoneShown()`, ascent.js:728) and the stone keeps its own two rules (it stands shut, and the
    man is before its face: workshop.js `get off`), E being handed the places' spots themselves, never copies; the
    stone's dust goes through the fx the glue hands the places; and at the showing Master Gervase stands a pace aside
    — `stone.master`, where he would knock himself, is not used: the man knocks there.
  - **The page, the HUD, How to Play, the Map and the guide.** THE CHARACTER PAGE (src/ui/character.js, v5's second
    tab on Esc, rewritten): his figure in his title's outfit; his name, rank and title, and "squire of <his mentor>"
    since the day he chose (none of it before he has a mentor); his outfit's share, his blow and what his arts strike,
    one row a kind he knows ("Cuts", "Spells", "Devices", "Sorcery"), every figure read from config.js and paths.js as
    arts.js reckons it; the four virtues; THE KEYS — six boxes, each with a ×, and for every art he has learned a row
    of buttons 1–6 (put onto a key that holds another art, the two change places: state.js `setKey`), the one thing
    set on the page; before a mentor, the four masters and where each trains; every art of the four paths in its state
    — learned (on key N, or on no key), taught and waiting at his mentor's bench, his mentor can teach it now, after
    the art before it, at <Virtue> N, and for a man with no mentor "A mentor teaches this, from <Virtue> N"; the
    Ascension's work as in v5. It draws itself again, whole, on 'training' and 'title' while it is open. Its hooks for
    the smoke suite: `data-ch-name`, `-rank`, `-title`, `-mentor`, `-vitals`, `-virtues`, `-keys` (`data-key-slot`,
    `data-clear`, `data-put="<art>:<k>"`), `-masters` (where v5 had `data-ch-nopath`), `-arts`, `-arc`. THE HUD: the
    title line under his rank (still `#hud-path`, v5's id, which the smoke suite reads; empty with no mentor); the art
    bar's six tiles by key, shown only with a mentor (an empty key an empty tile; "X: spellcaster" under a spell's
    tile with none in hand). THE CROWN's word (panels.js `crownText`, exported): "The crown is earned. Sir Warin waits
    in the training yard to set it on your head." (v5's sentence, word for word; each master's name and `waitsAt` from
    his voice), and with no mentor "The crown is earned. Choose a mentor among the four masters of the Brackenwood:
    your mentor will set it on your head." HOW TO PLAY (rules.js): "The Four Masters" (a row a master,
    `data-rules-master`: his name, his kind and its virtue, where he trains in his own words) and "The Ascension"; the
    keys' rows for F, 1 to 6 and X. THE MAP: the four places, their ways and a note each (above, "The land"). THE
    GUIDE (`npm run guide`): guide-config.mjs exports `masters` (no longer `knight`); build-guide.py has the keys'
    rows, the tour's Character and "The four masters" rows, a section "The Four Masters", the test world's new
    commands, and on the road table a row "After — Other Kingdoms" ("One day there may be war beyond the borders, and
    a squire rides with his master: three more kingdoms beyond this one"); CROWNBOUND-Guide.docx rebuilt.
  - **The test world** (src/proving/ascentCommands.js, spread into commands.js's table: `help` lists them). `mentor`
    (show him; `mentor warin | idonea | gervase | basilia` — or the kind he is known for — takes one through
    chooseMentor, below Squire set by hand; `mentor none`), `title` (his title and the share its outfit turns aside),
    `art` (`art <name>`, `art all [kind]`, `art none`: learned whatever his levels, each onto the first empty key),
    `keys` (`keys <1–6> <art | none>`, `keys clear`), `cool`, `focus wand | book | staff | none`, `stone` (`stone
    shown | hidden`), `<master> forget` (that master has never met him; the console's own `forget <name>` is for the
    owner's commands, and "forget idonea" is passed on as "idonea forget"), and `task`, `militia`, `foes` and `crown`
    as in v5 — the crown held at his mentor's place (none: refused). `tp <master>` sets him before a master on his
    floor, `tp <master> bench` at that bench, `tp yard` as v5 named it; `tp stone` and `tp workshop` go there for
    anyone but are named in its list only once he has been shown the stone; `tp wolves | boar | bandits` as v5.
  - **The checks** — `npm run ascent-check`: fourteen benches in plain node, one after another (at this entry's base
    every one "all good", about 141 s in all on a loaded machine), the pure rules and words first, then the bodies,
    the floors, the land and the four places, the page, the glue, and last the three that play the game over it, so a
    fault shows first in the bench that owns it. rules.node.mjs 2.6 s (the title over every level, the mentor once,
    the migration of every shape of v5's `path`, the keys, what his mentor can teach, learnArt's refusals, each art's
    blow by its own virtue, arts on floors) · masters.node.mjs 1.2 s (v5's warin.node.mjs remade: the words, above) ·
    bodies.node.mjs 2.2 s (each body a minute idle and talking, NaN-free, one call and one shadow within 2,300
    triangles, no light, its hands on its station's furniture, the knock) · insides.node.mjs 4.1 s (the plumbing on a
    prototype house in the real world; the village as it was — 62,000 bump.js answers unchanged over the world's 1,016
    colliders, E at 9,439 places, the eye over 894 frames) · land.node.mjs 7.2 s (72 checks: the backdrop's every
    batch.add as it was but the trees the places took, walkGap at 20,000 spots, the clamp, the mouths walked from the
    hovel, the drawn and walked land, the carves and the mouth, the meadow back tuft for tuft, regionAt, the woods) ·
    yard 3.7 s, hall 5.2 s, house 11.9 s, workshop 44.6 s (each place: every field DESIGN §6 asks, its land, what is
    drawn kept within its colliders and the eye's boxes, the walk in from the mouth and about it with the real player,
    its doors, the eye at every pitch, every art cast at its targets and at its walls, its mark, its triangles and
    draw calls; the workshop's 96 checks also the stone, the stair and the shell) · character.node.mjs 0.4 s (3,854
    checks) · glue.node.mjs 8.5 s (initAscent as main.js calls it, the world stepped by hand: the script each master
    runs, a lesson on the key the narrator names, the bench, the knock and the showing cut short at every beat, the
    waymark's ten marks, the Coronation at each place) · ascent.node.mjs 11.7 s (every art of the four kinds cast at
    every target of every place from its own floor, each blow by its virtue, no art through a wall or a shut door; the
    work's 39 lines over 840 states, the longest 114; the three pieces of work ended by wits, coin paid and no XP) ·
    saves.node.mjs 21.0 s (150 saves this build did not write, v5's among them, loaded through loadState and the real
    glue booted on each) · held.node.mjs 17.0 s (what the renderer is given back: the bands, every art, a talk with
    each master, the Character tab, the guard of 8 at each mark). EVERY GUARD TAKEN OUT AND SEEN TO FAIL (a scratch
    runner each, or the bench's own `--mutants`): rules 125 (one missed and one caught only by a crash, the check
    mended for both and one more added: then all); masters 24 of 24; bodies each guard (the old knock, the old lectern
    and brazier, the thatcher's tools, a light in the lantern …); insides 78 (77 caught; the one left, L8, is
    equivalent: the next test refuses the same material); land 28 of 28 (`--mutants`); yard 32 of 32 (and 2 controls
    that pass, as they must); hall 54 of 54; house 67 (one hid under its mortar; the check mended, it and one more
    then fail); workshop 27 of 27 (`--mutants`); character 46 of 46; glue 39 of 39 at run 2a (`--mutants`; at this
    entry's base its 'old-yard' mutant counts MISSED, ending in ERR_MODULE_NOT_FOUND now that trainer.js is gone);
    ascent 56 of 56, held 9 of 9, saves 33 of 33. At the glue's last run glue.node.mjs runs on the four real places,
    two sections new — `house` (her door, her collider holding her own storey only, a man squeezing behind her left in
    no shelf, the study's peace, the oak post and the pillar, crowned from upstairs) and `workshop` (its four rooms, E
    handed its spots themselves, the stone's grind, thud and dust through the game's sfx and the glue's fx, the stone
    shutting itself behind a man gone down, the lever, the showing clear of the rock, the walk home's test agreeing
    with the workshop's own) — and its 46 guards are each caught: run 2a's 39 less 'stone-from-behind' (dropped: the
    glue's guard was the stone's own two rules over again, so no behaviour could tell them apart, and it went
    uncaught) and 'hinges-as-arts' (nothing of the game reaches the glue's own sound now), 'old-yard' rebuilt as a
    call to trainingYard.js's builder, and nine new (places-deaf, stone-dustless, spots-copied, master-last,
    storey-free, eye-eased, showing-eased, bench-unready, man-not-lowered). Run again by these notes on the merge
    (0f63cce), on a machine shared with other runs: all fourteen benches good (3 m 34 s), and `glue.node.mjs
    --mutants` "all 46 guards, each taken out in turn, caught by a check" (2 m 48 s). The browser suite:
    all 50 runs (the render and 49 scenarios) pass on the merge with `main` (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time, 2026-12-12); `masters` first failed on its own check — the passage's middle room, under two paces long, stepped over by a look every 300 ms at a few frames a second — and passes since the rooms are read at every step of the world.
  - **What could not be checked.** Sounds were written down, never heard (a stand-in AudioContext): the grind, the
    knock, the hinges, the masters' work. Draw calls and triangles were counted by three's own renderer over a
    stand-in for WebGL (scripts/bench/gl-book.mjs), not timed on a GPU; frame rates on the owner's machine are not
    known. The places' pictures were taken on the picture bench and looked at by the builder of each place, not by the
    owner. The browser suite ran only in a software renderer at a few frames a second. The review: a review by area once `main` was merged in (the places, the arts in them, the rules, the words, the checks, the glue, the masters' bodies, a newcomer's journey, the Character page, the eye): 27 findings, each mended in a commit of its own named for it (places-a-01 … words-05) and merged as mentors/mend-places, -arts, -words and -glue — straw men struck down their arms; the doors and the gate shut from within; the stone bars a rider and shuts 2 s after he goes down; the eye eased from room to room on a stair; a Flash Step, Lunge or Storm Step up a stair kept to its treads; no blast, cut, fan, chain or rain of stars struck through a wall, nor the aim turned to a target behind one; a Fire Pot thrown in a room comes down in it; a closing door shut to bolts from half way; a device waiting out of its order dropped at a load; sorcery said to grow with rank as spells and devices do; How to Play telling the keys' own count; 'two stories'; the test world's words read from paths.js and its help silent on the workshop; a key set from the keyboard on the Character page keeping its place; a squire who knows no art told what will fill his keys; Master Gervase drawn only with his glade and praising nothing tried under it; Lady Basilia stepping back from her brazier; no master working at furniture away from his post — and four checks tightened (no XP unseen, Wisdom paid seen, the workshop kept from the other squires, the glue bench failing when the Character page cannot link). The last four items left open at that session's end were finished on 2026-12-12 ("The Four Masters, finished", below).
  - **The lessons, for whoever builds the like.** (1) Never re-roll a stream to make room: SKIP after the draw (`into
    = … ? THROWAWAY : batch`, scatter.js:343), never a `continue`; walkGap, read in the middle of four streams' draws,
    stays as it was, and the places have gaps of their own. (2) THE TRAP DOOR: REALM_BOUND.clamp puts a man found
    outside every piece on the NEAREST piece's edge, and an underground room is a piece — a Storm Step's blink from
    the glade into the thicket was put down INSIDE the workshop, through its ceiling. Mended in the workshop by the
    thicket's edge (a second line of colliders, r 0.5 every 0.8, 0.8 outside the glade: workshop.js:1028); the bound
    itself should never clamp onto an underground piece (not done). (3) THE PLUG: one height for every x and z cannot
    open a stair under a hill — the drawn land was left out over the stair (`MOUTH`) and the place closes the hole.
    (4) player.js asks the ground once a frame from where his feet were: a fast carry up a ramp can be put back under
    it — the workshop's stair has 22 RISERS (every 0.3, felt only by feet more than a step under the treads), at the
    cost of a Flash Step up the stair going short at a slow frame rate. (5) A place handed a FUNCTION where it wanted
    the game's `sfx` goes silent, and an own sound sent through `sfx.art` is lost: call a place's sounds through a
    helper that takes either (playOf) — and the glue did the same once more: the real stone was mute until the places
    were handed `sfx` itself. (6) A mutant that cannot load is not a mutant caught: a runner counts only a failure of
    the guard's OWN check (ERR_MODULE_NOT_FOUND counted MISSED, rightly); and a bench that throws where it should tell
    hides the guard it was written for. (7) In a turned group a pivot the game tips about the world's x and z leans
    sideways: what rocks stands unturned, outside it. (8) A room is found by the height of his FEET; E by the floor
    under him (a leap keeps it); every spot inside has a `y`, and a `room` where a wall could stand between. (9) Run
    rails and upper edges to the CEILING: a 1.1 rail lets a Rising Cut over. (10) Nothing upstairs over open floor:
    bump.js answers in plan unless it is given a floor — stand each thing upstairs over its fellow below. (11) ONE
    room light, made at load at nothing: a light added later recompiles every lit program (7 then). (12) A place's
    colliders go on after the world's, its walls last (the swings park their boxes in place, so nothing keeps an index
    into the list). (13) Keep anything that moves (a door's box) more than 56 from a foe's home: the foes cache what
    is near them. (14) A front that faces away from the afternoon sun reads dark by day: look at a place sunlit as
    well. (15) A check that needs a chance art to land (the Starfall's stars) casts it again when chance drops every
    one wide, rather than counting a miss a fault. (16) The last collider to push a man has the last word: a master's
    goes into the list BEFORE his place's walls and furnishing — after them, Dame Idonea's pushed a man into her
    shelves. (17) A guard that says again what the thing it guards already says guards nothing, and its mutant goes
    uncaught, rightly: set only your own wish (the stone's E), and hand on the thing itself, never a copy.
  - **Claude's choices (the owner may revisit any):** the three new masters — their names, honors, looks, voices and
    places; where each place stands (the site plan) and what marks each path's mouth (nothing at Master Gervase's);
    that the swordsman trains in a yard in the open, the wizard in a house of two storeys, the sorcerer in a hall
    behind a gated court, the artificer under the ground; that the stone SINKS (it does not slide), opens to three
    knocks of a man shown it, shuts itself, and is shown only to Master Gervase's own squires (to anyone else a stone
    like any other, and never on the Map); that a title is kept through a tie and settled by his mentor's path, then
    XP, then the paths' order; that the first lesson is given in the choosing and "Teach me something" offers up to
    four; that a new art goes on the first empty key and a v5 save's arts on their old slots; that a cut borrows the
    weapon; one device waiting at a time, at his mentor's bench; that the other three teach a mentor's squire nothing
    and say so in their own words; one set of words for the work; the Coronation out of doors at every place; no arts
    upstairs at Dame Idonea's ("Not among the books."); the masters at their posts at every hour; the warning's line
    of war, which promises nothing.
  - **Not done (ask first):** the squire riding with his master to war in other kingdoms, and the three more kingdoms
    (IDEAS.md, The Squire Rides Out); a kingdom or a crown by title; changing a mentor, or a second one; a lesson or
    an art for sale (the sacred rule says no); arts at Highstrand or on horseback; the masters walking about (a day's
    round, a visit to the village); the workshop drawn on the Map; smoke from Dame Idonea's chimney (a draw call).
    KNOWN AND LEFT (told to their owners, not mended in this change): area arts (a blast, a chain, a rain, a firepot,
    a shout, a tempest) ask no wall — arts.js `burst` (:292) strikes a target through one — while a bolt is stopped by
    ANY box collider (so a place gives its targets round colliders); Chain Lightning and the Springald strike the
    NEAREST target, not the one aimed at; on the move the eye can graze into a wall or the workshop's rock for a few
    frames (never at rest); below ground the man is still lit by the daylight hemisphere while the workshop's own
    material is the same at noon and midnight; the yard's pavilion has no guard box for the eye (as in v5); a device
    waiting that its path's order or its virtue does not yet allow — reachable only from an odd save or the test world
    — is not begun at the bench, and he is told why (the glue's last run), but one out of its path's order can never
    be mended: teachable() (paths.js:450) teaches no device while one waits, learnArt() (state.js:2538) refuses the
    one that waits, and migrate() (state.js:257) keeps it (told to CORE by the glue: migrate should drop a `building`
    that is not its path's next); foes.js's clearing of marks as a truce begins is seen by no check; old comments
    still name trainer.js or trainerTalk.js (trainingYard.js:19, voices/warin.js:2, bodies.js:410, house.js:921 and
    :1281, yard.js and yard.node.mjs as history).
  - **The review:** A review by area once `main` was merged in (the places, the arts in them, the rules, the words, the checks, the glue, the masters' bodies, a newcomer's journey, the Character page, the eye): 27 findings, each mended in a commit of its own named for it (places-a-01 … words-05) and merged as mentors/mend-places, -arts, -words and -glue — straw men struck down their arms; the doors and the gate shut from within; the stone bars a rider and shuts 2 s after he goes down; the eye eased from room to room on a stair; a Flash Step, Lunge or Storm Step up a stair kept to its treads; no blast, cut, fan, chain or rain of stars struck through a wall, nor the aim turned to a target behind one; a Fire Pot thrown in a room comes down in it; a closing door shut to bolts from half way; a device waiting out of its order dropped at a load; sorcery said to grow with rank as spells and devices do; How to Play telling the keys' own count; 'two stories'; the test world's words read from paths.js and its help silent on the workshop; a key set from the keyboard on the Character page keeping its place; a squire who knows no art told what will fill his keys; Master Gervase drawn only with his glade and praising nothing tried under it; Lady Basilia stepping back from her brazier; no master working at furniture away from his post — and four checks tightened (no XP unseen, Wisdom paid seen, the workshop kept from the other squires, the glue bench failing when the Character page cannot link). The last four items left open at that session's end were finished on 2026-12-12 ("The Four Masters, finished", below).

- The Four Masters, finished (2026-12-12), the owner, of the session that built them and ran out of its week: "finish
  those and deploy it" — the four things it left open. What a future session must know:
  - **The merge.** The masters' branch (`claude/wizardly-johnson-gz4czd`, ddb6035) was merged into
    `claude/gifted-fermi-qpuzas`, which already held `main`'s later work (the dummy pays no XP, the Quest Board in the
    settings, no daily cap, the night darkened, the Proving Ground's speed): How to Play, the guide and the map keep
    `main`'s dummy and the masters' places; CLAUDE.md's daily line is `main`'s (dayMinutes, no dailyMax).
  - **Starfall at the pillar.** The house bench's "starfall at the pillar: landed false" was no fault of the merge's:
    its eight stars fall where chance puts them within 4.5 of the mark, and on the dice of that run (the bench's one
    seeded stream, moved by `main`'s code drawing differently first) all eight fell more than 3 off it — a thing that
    befell a real player too, about one cast in fifteen at a lone foe. Now a Starfall AIMED at a foe brings its FIRST
    star down on the mark itself (arts.js `rain`: `onMark`; the same random draws are taken either way, so every other
    bench's dice are as they were). The house bench casts it 24 more times and wants the first star on the pillar
    every time (seen to fail, 10 of 24, with the fix taken out).
  - **His height and age at the masters' places.** Measured (the figure's top, standing, by outfit): 1.53 at 5′7″
    bare-headed, the wizard's pointed hat 1.88 at Knight and 2.00 at Lord, the swordsman's helm 1.71 at Lord; ×1.25 at
    seven feet (a Lord wizard 2.46). The doorway under Master Gervase's stone is 1.7, the passage below 2.2–2.6, the
    house's door 2.25, the hall's 2.2 (the court's gate is open to the sky). So a tall man's head, and a tall hat at
    any height, went through the stone's lintel. Now each PLACE lists what hangs low over a man (`overhead`: { minX,
    maxX, minZ, maxZ, top } — the house's and hall's door heads, the workshop's room, its passage's three roofs and
    its doorway; the yard none), the glue hands them to player.js (`player.overheads`, the village's world only:
    none at Highstrand), and the glue measures him (`measure()`: 1.48 × his scale, his crown and his hat by
    armor.js `headExtra()` — each headgear piece's top measured in the head's frame at build). Coming under one lower
    than he stands, a step ahead (on the ground there: a stair down counts), he STOOPS to it (`crouch01`, up to a full
    crouch, about 0.26 × his scale off his head: looks only — his pace and footprint are as ever), and a hat too tall
    to stoop under comes OFF (`player.hatOff` → armor.js `doff`) until there is room for it again. A man of the
    figure's own height, bare-headed, walks under all of them without a stoop. The glue bench's `stoop` section: a
    5′7″ peasant through the stone's doorway (no stoop), a seven-foot Lord wizard (stooped, his hat off under the
    stone and on again in the room), none at Highstrand (seen to fail with the stoop taken out).
  - **The outfits on him.** Every outfit was photographed at 7′0″ and 80 and at 2′0″ and 13 (the armor bench now takes
    `height=` and `age=`): nothing of an outfit is out of place; an old man's full beard shows over the mail coif's
    chin, as a beard would.
  - **The Character page** now wears his height and age (it built the figure as he was before His Height and Age):
    `applyLooks` on its own rig, the years' stoop in its chest and head, the eye framed to him (a tall man and his hat
    kept in the picture, a small one smaller but never lost: `fit` = max(0.62, scale)), redrawn on 'looks'. His hair,
    built afresh by applyLooks with the game's SHARED materials, is put on the stage's own copies — the held bench
    caught the dead renderers' listeners it left before that was done.
  - **The browser suite:** all 50 runs (the render and 49 scenarios) pass on the merge with `main` (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time, 2026-12-12); `masters` first failed on its own check — the passage's middle room, under two paces long, stepped over by a look every 300 ms at a few frames a second — and passes since the rooms are read at every step of the world.
  - Claude's choices (the owner may revisit): the first star on the mark; ducking rather than raising the stone's
    doorway (the land, the stone's sink and the workshop's benches all stand on its 1.7); the hat taken off rather
    than squashed; the crown never taken off (he stoops lower for it).

- His Height and Age (2026-12-07), the owner: "When you create your character have a way to create a hight minimum 2
  feet and maximum 7 feet. And create an age for your character too. Your character looks different based off of those
  factors." No rule, reward or number changed; `looks` is a new optional save field (no saveVersion bump). What a future
  session must know:
  - Where he is made. The opening gained a beat, **who you are** (`'self'`), between the waking and the oath: the eye
    comes round in front of him (main.js `faceMe`, then `behindMe` for the oath), and a parchment at the side holds two
    sliders — Height 2′0″ to 7′0″, Age 13 to 99 — and a line of what they make of him ("A towering old man — gray-haired,
    with a full beard, his back bent."). He changes as a slider moves; "This is me" or Enter goes on to the oath, Esc
    skips the rest as before. The same sliders are the Tome's "Your Look" section, for every save (an older save never
    saw the opening). His NAME is still the first neighbour's to ask (The First Friend) — not asked here.
  - The numbers are `CONFIG.hero.height` (min 24, max 84, base 67 — the height the figure was always built at) and
    `.age` (13–99); `CONFIG.hero.looks` (67, 25) is what a save that never chose looks like — EXACTLY the figure as it
    was (no beard, dark hair). state.js `heroLooks()` (clamped, with `chosen`) / `setHeroLooks({ height, age })`
    (emits 'looks'); main.js `wearLooks()` puts them on the body at load and on every 'looks'.
  - What they do (playerMesh.js `lookFor`, pure): `scale` = height / 67, the whole figure (`m.group.scale`); `head`,
    the head against it (scale^-0.22, and up to 6% more under 18 — a small man's head is larger for his frame);
    hair dark until 38, graying to 60, white by 76; `recede` 1 from 55 (no fringe), 2 from 68 (thin on top), 3 from 80
    (a fringe round the back); `beard` 1 from 28, 2 from 45; `lines` on the brow from 50 and 65 (and bushier brows);
    `stoop` 0 → 0.3 rad from 55 to 88 (playerAnim.js adds it to the chest's pitch and takes most of it off the head's).
    The hair, brows, beard and lines are a Group of their own, `m.hairdo`, rebuilt by `dressHead` on each change; the
    rest of the head is baked as before.
  - LOOKS ONLY: his collider, pace, reach, stamina, the camera's distance are a man's whatever his size. What had to
    learn his size: the stride is reckoned in his own frame (playerAnim.js divides the speed by his scale, so short legs
    step quicker and a planted foot does not skate; the sprint layer still reads the true speed); the cot's `restY`
    (divided by the scale); a desk's chair (player.js `DESK_HIPS`: a small man is lifted onto the seat, his feet
    hanging; a tall man sits a little lower); the saddle (`HIP_UP` × the scale); the weapon laid by the fire (scaled
    with him); the camera (`orbitCam.setBodyScale`: the eye looks at his head, and rides no lower than 0.55 of a man's).
    Not adjusted (known, left): a very small man's hands do not reach the plough's handles or his feet the stirrups (the
    solves stretch as far as they go); a very tall man's head reaches the hovel's rafters and herbs.
  - "He": the figure is the one peasant man it always was; only height and age were asked for.
  - The Proving Ground: `height <inches | 5'7 | 5ft7>` (also `tall`) and `age <years>`. Smoke: `intro` (the creator: its
    defaults, the sliders saving and changing him, then the oath; hurried, one more Enter), `tome` (an older save is
    5′7″ and 25; the Tome's sliders make him a tiny lad; he walks without a NaN; kept across a reload), `proving` (the
    two commands and their bounds).
  - Claude's choices (the owner may revisit): ages 13–99; 5′7″ as the figure's own height; what each age shows and
    when; the words; the creator after the waking (he is seen standing) rather than before the dream; no build, hair
    colour or face choices (not asked).

- Where a Class Meets (2026-12-07), the owner: "In high strand make it so the counselor can show you where a certain
  class is that you are looking for." Every peak's counselor's "Where do I find…?" now offers **A particular class**
  (between "My next class" and "A hall here"): he types its code or its name in the speech box, she says where it
  meets (its room, its floor, its hall, its peak — `placeOf`, as for his next class; "only its final test is left" or
  "still being written" where so), how to get to another peak (bridges or the blimp), and marks the way — the same
  `{ point: 'hall' }` her next-class answer gives, so main.js's waymark goes to the hall's door (or the dock, on
  another peak) with its toast. `findClasses(query)` (counselorTalk.js, pure, exported): an exact code however spaced
  or cased ("eng101") → that class; a code's start ("CHEM") → every class it begins, in code order; else every word of
  the title, whole or begun ("organic chem"), titles that begin with them first. Several found → a paged menu of at
  most `FOUND_MAX` (18), with "Look for another"; none → she says so and he may try again; left empty → nothing. Pays
  nothing; no save change. How to Play and CROWNBOUND-Guide.docx (rebuilt) say so. counselor.node.mjs finds every one
  of the 589 classes by its code and walks the talk on every peak (its stub now types: a `{ typed }` in a script);
  the `university` scenario asks Maren for "eng 101" and checks the waymark goes to the Scriptorium. Claude's choices
  (the owner may revisit): typed rather than browsed peak → hall → class; the waymark to the hall's door, not the room.
- No "For Real" (2026-12-07), the owner: "the teacher says for real a lot. Please remove that from their vocabulary
  because it sounds like slang." Every "for real" meaning "actually" (about 450, nearly all in the lessons: "done for
  real", "Do it for real", "Now it is for real") was reworded — "in real life" for homework and things done outside the
  game, and for what is done in the room "properly", "hands-on", "yourself", "in practice", or nothing at all; the
  counselor and the classroom's own lines too. The 139 left are adjectives ("for real estate", "for real users") and stay.
  The professors' AI is told: no slang (never "for real", "super", "gonna", "awesome") — ai/teacher.js. THE RULE FOR NEW
  LESSON TEXT: no "for real" in that sense. No rule or save change. lessons-check --full, catalogue-check, classroom.node,
  libui.node and counselor.node all good.

- The Week Ahead (2026-12-07), the owner: "make it so you can schedule your tasks in advance for the week."
  The calendar already held today and six days ahead, one day at a time; this makes the week plannable as a
  week. No rule, reward or save shape changed (copies and moves live in `quests.ahead` as any deed set ahead).
  What a future session must know:
  - **Day / Week** (panels.js `calView`, `weekGrid`): Week draws the seven days side by side (two columns on a
    narrow screen), each day's deeds in hour order, colored by virtue, done ones struck through. A deed clicked
    opens on its own day in the Day view; "+ Add" opens that day's form. Hooks `[data-cal-view]`,
    `[data-cal-mode="week"]`, `[data-wk-col]`, `[data-wk-deed]` + `[data-wk-day]`, `[data-wk-add]`.
  - **Also on** (state.js `repeatDeed(date, which, days)`): the new deed's form and an open deed's editor offer
    the calendar's other days as chips, and a "Weekdays" chip (Mon–Fri). Each picked day gets a deed of its own
    (same words, time, length, place and virtues; paid on its own day). A full day, or one already holding the
    same words at the same time, is passed over and told. Hooks `[data-cal-also-day]`, `[data-cal-also-week]`,
    `[data-deed-also-day]`, `[data-deed-also-week]`, `[data-deed-repeat]`.
  - **Day** (state.js `moveDeedDay(from, which, to)`): an open undone deed's editor has a Day select; changing it
    moves the deed at once (its time, place and virtues kept, `reminded` and `missed` dropped) and the board
    follows it there. Refused for a full day. ("Moving a deed to another day", under The Calendar's "Not done",
    is done now.)
  - Still a rolling seven days from today (`CONFIG.quests.calendarDays`), not a Monday-to-Sunday week.
  - **Renamed** (2026-12-16, the owner: "Above where it says tomorrow, you should be able to left click and rename the
    task"): an open undone deed's title, at the top of its editor, is a button; a click opens a box in its place —
    Enter or Rename keeps the new words (state.js `renameDeed(date, which, text)`: its time, place, virtues and day
    kept, the lock's line written for the old words, `quote`, let go), Esc or Cancel keeps the old, an empty name is
    refused. Hooks `[data-deed-rename]`, `[data-deed-rename-input]`, `-save`, `-cancel`; the `quests` scenario checks it.
  - Not done (ask first): repeating deeds that renew every week by themselves, dragging a deed between days in
    the Week view, more than seven days ahead.

- The Farmer's Hand (2026-12-12), the owner: "I want the farming to involve critical thinking and strategy while
  also being a fun learning experience that teaches you how farming really works in the real world. if you mess up
  something he fixes it for you and then warns you not to make that mistake again if you make that same mistake
  again you get fired. the farm in brekenridge is a weat farm and move the roofer next to the farm and change him
  to a farmer that trains you and pays you." Roger the thatcher is **Roger the farmer**; the wheat field is his;
  the player works it as his hand, is taught it a rule at a time, must THINK before each job, and is warned once
  and then turned off for the same mistake twice. Everything he did not say was left to Claude. The sacred rule
  holds: the field pays COINS ONLY. `farm.hired / taught / warned / fired / call / rested / crops / slips / terms`
  are new optional save fields (no saveVersion bump). What a future session must know:
  - **"Move the roofer next to the farm."** The thatcher's cottage ALREADY stood beside the field — six paces from
    its fence, its door looking at the gate, the plough laid by between them — so the plot was kept (same place,
    turn, size and seed: `LAYOUT.houses` id `farmer`) and the HOUSE was changed: src/scene/houses/farmer.js, "The
    farmhouse" — the same daub-and-oak shell under a whole roof (two patches of new straw), a bench by the door
    (he sits it: `rest.seat` 0.36), corn sacks and a seed basket, a flail and a winnowing basket, seed sheaves
    hung at the gable, and behind it a little barn (the threshing floor), a rick, a dung heap with a fork in it, a
    leek bed, an onion bed and two hens. Its yard was run out wider and deeper for them (`yard` [-4.0, -5.1, 3.1,
    2.6], was [-3.0, -2.4, 2.4, 2.4]): the meadow is weeded from it and its turf painted worn AFTER the draws, as
    every yard's is — land.node.mjs proves the meadow bit for bit what it was everywhere else (its `SINCE` list
    names this one deliberate change to the land since the masters' base commit). The roof no longer goes on by
    the day: `thatch` is deleted from a save at load, and `thatchLaid`, `c.today` in use, the ladders and the
    `roof` command are gone. If the owner meant the house itself to stand somewhere else, it is one row of
    `LAYOUT.houses` — and then the `village` scenario says whether the new ground is free.
  - **Who Roger is now** (keep to it): the farmer of Brackenley, as his father and his father's father were; older,
    gruff, short with words, fair, says a thing once. The wheat is his and the miller only grinds it (the miller
    still pays the rat bounty, and now says whose field it is and what a hand is paid there). `CONFIG.folk.farmer`
    { name, reach 2.6, knock, up 5.5, rest 19, abed 22 }. A save that had met the thatcher knows the farmer
    (migrate(): `folk.thatcher.met` → `folk.farmer`; what he remembered of free talk — about a roof — is dropped).
    The village's gossip follows: Alice's jug stands on his bench of an evening; the straw on Tom's new roof came
    off Roger's own rick; the hayward counts Roger's ridges and the ploughman points a man to Roger for a field to
    practice on. His free talk (voices.js) knows how the player stands as his hand, and is told to give no work,
    lesson, warning or pay there — for those, his own questions.
  - **His body is a householder's** (src/folk/farmer.js `FARMER`, a spec for householder.js — no file of his own
    like the thatcher's): by the clock at work — leaning on the field's fence by the gate (weight 4), forking his
    dung heap, hoeing his leeks —, on his bench whittling from seven (and over a nooning), within from ten. One
    skinned mesh, a straw hat. Two things householder.js learned for him: `spec.answers` — a knock at his shut
    door brings him to stand in his doorway (`answer()` / `withdraw()`, stance 'door'; 'busy' on his way to it or
    back), where the talk is had and after which he goes in and shuts it; and `spec.reach`, his own E-reach. The
    other twenty-one are untouched (they still answer a knock through the door). main.js's NEIGHBOURS entry
    `farmer` (`calls: false`, `talksAt` work / rest / afoot / door); his prompt reads "greet the farmer", then
    "talk with Roger", or "ask Roger about the day's work" while he is his hand and the field wants a job.
    `?farmer=in|out` pins him; the suite's addresses carry `&farmer=in`.
  - **The twelve rules** (src/state/farming.js `RULES`, pure data — the lessons' lines, the call's signs and
    choices, Roger's word on a right answer, his two lines of mending): TILL — `wet` Never plough wet ground
    (squeeze a handful from a hand deep: crumbles = fit, holds like clay = leave it) · `across` Along the ridge,
    never across (the furrows are the field's drains) · `deep` Turn the dark earth, and no deeper (yellow clay is
    dead ground). SOW — `rate` Sow even: a handful to two steps · `cover` Seed is not sown till it is covered
    (harrow it in the same day: rooks, and drying) · `seed` Sow your best grain (musty or floating seed is dead).
    TEND — `root` Know the weed, and take its root (a dock cut at the top comes back double) · `thistle` Thistles:
    cut them in bud (too early they shoot again, too late they seed) · `damp` The hoe only kills on a dry day.
    REAP — `ripe` The tooth decides, not the eye (milky = wait, firm = cut, hard = cut today or it sheds) · `dew`
    Cut dry, bind dry · `stook` Stand the sheaves the same day. Each is real husbandry of ridge-and-furrow wheat,
    said in his voice with no year or country; each was written from memory (no network here) and none was checked
    against a source — an agronomist or a farming historian would find things to sharpen. A thirteenth rule, or a
    new case of an old one, is a row there: farming.node.mjs holds its shape (one right answer a case; `bad` only
    where the rule is truly broken; `rest` where the right call is to leave the field).
  - **Lessons** (state.js `farmLessonDue`, `teachFarmRule`; farmerTalk.js `teach`): each time a job comes round
    while he still has a rule of it to learn — the first crop its first rule, the second crop its second, the third
    its third (`lessonDue`: taught rules of the job ≤ `farm.crops`) — the field is BARRED for that job until Roger
    has shown him the rule (a toast at the ridge says so and where Roger is). Four lessons a crop, twelve over three
    crops (about two real weeks of days each), and after that only the calls. A rule is his as the lesson's LAST
    line begins (the talk's law: settle before the line that tells it). "Teach me again…" on a visit says any of
    them over, as often as he likes.
  - **The call** (state.js `farmCall` / `answerFarmCall`; farming.js `drawCall` / `judgeCall`; main.js
    `makeTheCall`; farmerTalk.js `theCall`): owed once a job, before its first ridge — E at a ridge reads "look at
    what the field needs today". The narrator tells what he finds (two or three signs), the last carrying two or
    three choices; his pick is settled in the save AT ONCE (`farm.call`), and then Roger is heard — from his fence,
    or from his door if he is within. The day's case is drawn by a hash of the date, the job and the crop's count
    from the rules he has been TAUGHT of that job (the rule taught today is the one asked; the same case all day,
    reload or not; never two "leave it" days running — `farm.rested`). RIGHT: the work begins at that ridge — or,
    where the right call is to leave the field (wet ground, milky grain, dew), the day is used, the field stands as
    it stood, and on the wage he is paid a day's wage for it (Roger: "the wage all the same"). HARMLESS (`meh`):
    corrected, and the work goes on. A RULE BROKEN (`bad`): `farm.slips` + 1; the first time for that rule Roger
    puts it right and warns him (`farm.warned[rule]`: "That's your one warning for …") and, on a working day, sets
    him to work the right way (a day that should have been left is lost, unpaid); the SECOND time for that same
    rule he is turned off (`farm.fired` { on, rule }, a 'farm' line in the history). A different rule broken is a
    warning of its own. Warnings never fade.
  - **Turned off** (`farmStanding()` 'fired'): `farmJob()` is null — no ridge can be worked, by E or by the plough
    — and the ridge's toast says why and for how long. After `CONFIG.farm.firedDays` (3) real days "Will you take me
    back?" is granted (`farmAskBack`; before that, "Not yet" and the days left), with every warning standing — the
    same rule again and he is off again. The crop waits as it stood (nothing spoils).
  - **Wage or share — the strategy** (`farmTerms` / `setFarmTerms` / `farmShare`; "About my pay…" on a visit, only
    before a crop's first furrow): the WAGE is safe (4 a working or rightly-rested day, 20 at harvest: 32 a crop
    and more); a SHARE pays nothing by the day and `share.full` (60) at harvest less `share.perSlip` (15) for every
    rule broken on that crop — better than the wage with none or one, worse with two. The terms and the slips are
    cleared at each harvest.
  - **The gate in main.js** (`farmSchooling`, `fieldBarred`, `workTheField`): E at a ridge → barred (a toast: not
    his hand / turned off / a lesson first) → else the call, if owed → else the work, as it always was. The plough
    obeys the same gate. `farmSchooling` is OFF under `?intro=0` unless `?farm=1` (and off with `?farm=0`): then
    the field is worked as before the farmer, which is what the suite's older scenarios stand on.
  - **An older save** is a stranger to the field (`farm.hired` absent): its crop stands where it stood, and the
    field is barred until he asks Roger for work — who then teaches the rule of whatever job is owed.
  - The Proving Ground: `farm` (how he stands), `farm hire | teach [rule | all] | call [n] | warn <rule> | fire
    [rule] | back | fresh`, with `farm <job> | grow | finish` as before; `farmer out | rest | in | free | forget`
    (also `roger`); `tp farmer`. `thatcher` and `roof` are gone.
  - How to Play ("The Wheat Field", and Roger under "Your Neighbors"), the Map (the field's and the village's
    notes), the wares' read-mores, Mabel's, the miller's and the householders' lines and CROWNBOUND-Guide.docx
    (rebuilt) say so; nothing the player reads says "the miller's strip" any more. In older entries of this file,
    "the miller's strip" is the wheat field and "the miller pays" is Roger.
  - Checks: farming.node.mjs and farmhand.node.mjs (plain node; six guards of the rules each taken out and seen
    caught by its own check: never fired, no warning kept, a rested day unpaid, a rested day not used, taken back
    at once, a line too long for the box); the `farmer` smoke scenario in place of `thatcher`; the house bench
    (`node scripts/bench/shot.mjs farmer out.png`: nothing outside its yard); `households` reads the villagers'
    answers over how he stands with the farmer too.
  - Claude's choices (the owner may revisit any): the plot kept and the house rebuilt; twelve rules, three a job,
    and which they are; one new rule each time a job comes round rather than all at once; that the thinking is a
    choice read off the day's signs before a job, not a puzzle on every ridge; that some days the right call is to
    leave the field, and that such a day is paid; that "fixes it for you" costs the mistake nothing in coin on the
    wage (only the warning) but 15 off a share; that a firing lasts three days and the warnings stand for good; the
    share and its numbers; that he is never held to a rule he has not been taught; that Roger comes to a knock;
    his hours; that an older save must ask him for work before touching the field again.
  - Not done (ask first): the field's look changing with a mistake (wet ground smeared, a crop thinner for a
    slip — the harm is told, not drawn); a yield that varies with how well the year was farmed; weather drawn in
    the sky to match the day's signs (the signs are words); more crops than wheat, fallow years, the three-field
    round; threshing and winnowing in his barn as jobs; oxen at the plough; Roger walking out to the ridge to
    mend it (he calls from where he stands); a second warning tier or forgiveness of old warnings; the miller
    buying the grain; XP of any kind for the field (the sacred rule says no).
- The University's Five Bugs (2026-12-12), the owner: "for the univercity fix all of these bugs. The press V to speak to
  the teacher doesnt work. Make it so you walk on the stairs and not in them. When your looking at the text book, the
  blue text overlaps the black one. The counsiler still doesnt show you where a certain class is. The signs are all
  weird." No rule, reward or save change. What a future session must know:
  - **Hold V.** The first V of a class worked; every one after it did not. The question box (askbox.js) stays open after
    a question, its focus in its text box, and its own V only listened when the key was NOT typed into that box — so
    each later V went into the box as the letter v (the classroom's handler ignores a key typed in a text field). Now
    V held in the box talks whenever the box is EMPTY (and from anywhere in it but the text box, as before); a V tapped
    and let go within `TAP_MS` (260 ms) is still the letter, so a typed question may begin with v (`listenCancel`: the
    listening it began is called off unheard). Only where the browser can hear (`voiceSupported()`); late words from a
    listening already over are not shown. And V in a classroom with no class in session (before he sits) is no longer
    nothing: a toast says to sit at a desk, then hold V or press Q (main.js, once in 15 s). Tried with the browser's
    speech recognition stubbed (three holds, three questions; a tap typed "v"); never with a real microphone.
  - **The stairs.** A stair is still a RAMP to everything that walks (floors.js groundAt, colliders, the benches, the
    foes): only his feet and hips are laid on the drawn treads. A ramp may carry `steps` (how many treads it is drawn
    with); `floors.stepAt(x, z, fromY)` says how far the tread under a point stands above the ramp's line there (null
    where no stepped ramp is the surface). main.js sets `player.stepAt` from the place's floors (null in the village);
    playerAnim.js samples each planted foot's heel and toe, lifts the foot onto the tread (`treadUp`, eased fast) and
    lays it flat on it (`treadFlat`), and the body rises by the LESSER lift so the hips ride the treads. Stepped: the
    campus's grand stairs (walls.js, from their own `steps`), the Hall of Mathematics & Physics' stair, door steps and
    the Belvedere's roof stair, the Scriptorium's stair and door step, the library's grand stair, the hall kit's front
    steps (2) and outside stair (20), and every peak stair (land.js `stairSteps`: its own `steps`, else a tread each
    0.2 of rise — the same count it is drawn with). Left as ramps: the village's, the theater's raked floors, the crag's
    and the footbridges'. A new stair drawn with treads should carry `steps` to match.
  - **The textbook.** A book's chapter rows put the class code (MATH 101, teal) in a 34 px column, over the title. The
    first grid column is 6.2em now, the code left-set on one line (school.css `.lib-case .lib-ch`). Checked on every
    shelf of the ten bookcases (589 rows) and a full page of five books: no overlap.
  - **Where a class meets, to the room.** "Where do I find… → A particular class" marked only the hall's DOOR, and he
    was left to find the room inside. Now the counselor's point carries the room and the class (`{ point: 'hall',
    campus, hall, room, cls }`) and the waymark goes all the way to the room: src/school/roomway.js `routeTo(room,
    place, hallDoor)` (pure) floods a walking map of the peak's floors (a 0.5 grid, a man's girth, colliders with
    heights, the steps a man may climb, the drops he may not) out from the room's box, and `from(pos)` gives the
    point a man can walk to in a straight line from where he stands (up to 14 ahead on the route) and the paces left.
    main.js `roomMark()` (four times a second) feeds WAYMARKS.hall's `at` and `paces`; the label is the class and
    the room ("MATH 201 · The Lantern Room"; on another peak, the dock as before). Inside the room the mark is put
    away and a toast says the class meets here. A route that cannot be found falls back to the hall's door.
    scripts/bench/roomway-node.mjs follows the mark, step by step, from each hall's door to all 120 classrooms of the
    ten peaks; the `university` scenario checks ENG 101's mark, its paces and the toast in the Quill Room.
  - **The signs.** They were a classroom's chalk slate on posts (ledge and chalk stick and all), the words bunched in
    its top-left corner and shrunk on a small board, and from afar or from behind an empty frame. signs.js
    `createSign({ width, height, frame, twoSided, body })`: a green-painted board in an oak frame, a gilt title and
    cream lines (bulleted when more than one, wrapped with a hanging indent, class codes never split), the whole block
    centred and set as large as fits up to 0.12 m a letter. Its painted face — and its back, for a sign that stands
    free, reading rightly from behind — is ONE mesh. A signpost's board is baked with its posts and roof
    (`signBody`), so from afar the board is there and only its words (a canvas each) are hidden, beyond 40 of the
    player (campus.js, peaks kit.js `SIGNS_SEEN`). Every sign that was a slate is one now: the campus's gate name and
    map, the library's name, the halls' catalogues, the Scriptorium's door and stair signs, the theater's foyer
    boards, name and playbill, the hall kit's catalogue. The classroom boards are still chalk slates (they are
    written up as a lesson goes). Worst view on the peaks 109 draw calls (budget 120).
  - Found on the way: scripts/bench/counselor.node.mjs could not load on Windows (a bare C:\ path handed to import());
    it imports by URL now.
- The Journal (2026-12-12), the owner: "Instead of the task board in settings and in the game make it a journal
  that you open pressing e you have the sleep tracker in there also along with the addiction thing and remove the
  feature that going to bed in the game sets up what time you actually go to bed in real life. you write down what
  time you want to go to bed and the next time your on the game it asks you did you go to bed and wake up at the same
  time for right now you dont get any xp for it but it just is used as a tool". What a future session must know:
  - The Quest Board is gone, from the village and from the settings (its post, `buildQuestBoard`,
    `LAYOUT.questBoard`, its collider and E-spot; the settings' "Open the Quest Board" button and its Back to
    settings; the map's mark; `tp board`). Everything it held is the journal's **Deeds** page, unchanged (the
    calendar, Left Undone, the bounty, the campaign, the Epic): renderBoard now writes #journal-body. Wherever an
    older entry here says the Quest Board or "the board", read the journal's Deeds page; what the player reads
    says "your journal". The bare ground where the post stood is still in flora.js `keepClear()` as a literal
    circle at (4, -2) — the meadow's stream of chance, as with the Charter's.
  - Opening it: since the same evening, the Esc panel's **Journal** tab (below, "The journal in the settings"). For
    its first afternoon it was J anywhere and E with nothing in reach (`journalByE`); both are gone. The rest card's "Your Journal"; the plank board on the hovel's wall (the old Sleep
    Ledger) opens the Sleep page; the vow candle the Vow page. `openPanel('board' | 'ledger' | 'vow')` still works
    and opens the journal on that page; `openPanelId()` says 'journal'; `openJournalPage()` which page. Tabs
    `[data-journal-page]`; it always opens on Deeds unless a page is asked for (or a night is to be asked about).
    Changing page lets go of the page left (the calendar's open box, the vow's ticker, the sleep page's answers).
  - The cot only heals. `recordBedtime`, `evaluateSleep`, `applySleepReward`, rollover's judging of the night,
    the Well-Rested bonus (+10 Wisdom XP, +10 coins, +80 stamina) and the rest card's "Retire for the night" are
    gone; `CONFIG.sleep` is now { bed: '22:30', wake: '06:30' } (the plan's starting times) and `hours` (7 — the
    herb-wife's "enough sleep"). Taking away the bonus was the owner's ("you dont get any xp for it").
  - The sleep plan (state.js "the sleep plan"; src/state/sleep.js, pure): `setSleepPlan(bed, wake)` — a standing
    plan, 'HH:MM' each, `set` the time it was written; `clearSleepPlan`; `sleepAsks(now)` — the night to ask about,
    the latest of the last three whose planned waking has passed, never one whose bedtime came before the plan was
    written, nor one already answered or passed over (`sleep.asked`); `answerSleep(night, { bedOk, wakeOk, bedAt?,
    wakeAt? })` → a log entry (kept / partly / missed, with ISO bed and wake times where known); `passSleep(night)`
    ("I don't remember": asked no more, nothing written). A night is named by its evening; a planned bedtime
    before noon is after midnight.
  - Log a night (2026-12-16, the owner: "make sure I can log my sleep in the sleep tab in settings"): the Sleep page
    has a "Log a night" card — any of the last seven nights (last night first), when he went to bed and got up —
    with or without a plan (state.js `logSleep`, sleep.js `loggedEntry`: `logged: true`, ISO bed and wake; judged
    kept / partly / missed against a plan if there is one, else verdict 'logged'). A night already written is
    replaced; the log is kept in the order of its nights. Pays nothing. Hooks `[data-sleep-log-night]`,
    `-bed`, `-wake`, `-save`; the `journal` scenario's step 8 checks it.
  - The question: main.js `stepSleepAsk` (every 1.5 s, from 3 s after boot) opens the journal on its Sleep page
    once a night a sitting when `sleepAsks()` has one and the moment is his (no panel, talk, opening, journey,
    class, lock, nap or walk home; keys his or abed). Shut without answering, it waits for the next load, on the Journal tab's Sleep page.
  - NOTHING IS PAID OR TAKEN and nothing goes into the history. Old saves keep the cot's nights in the log (shown
    as before: well rested / up too late / morning not logged); the Chronicler reads both kinds; the vow's "sleep
    side by side" and the herb-wife's answer read the new entries (her "dawn" / "late" now mean last night's plan
    kept / not kept).
  - Claude's choices (the owner may revisit): the plan standing until changed rather than written
    afresh each night; asked once the planned waking has passed (so a morning check-in, as the old dawn rule was);
    the rough time asked only for a "no", and optional; "I don't remember"; the post removed outright rather than
    left as scenery; How to Play and CROWNBOUND-Guide.docx rewritten to match.
  - The suite, learned on the way: an E pressed a frame too soon after a teleport (the prompt still last frame's)
    does nothing (for the afternoon E opened the journal it paused the game and stalled what followed). `farm` still
    waits for the field's spot to be in reach from where he stands (not only aimed at the ridge). A new scenario that
    presses E should wait for the prompt first (`promptOffered`).
  - The journal in the settings (the same evening, the owner: "Never mind just move that to settings with the escape
    button it will be labeled in one of the tabs as journal"). The Esc panel has three tabs — Settings · Character ·
    Journal (settings.js `ESC_TABS`). Journal is the journal panel itself, not a copy: it is drawn full screen in the
    settings' place (#settings-panel and #journal-panel share the rule in ui.css), titled "Journal", with the same
    row of tabs over its own three pages (#journal-top, drawn once by panels.js from `escTabsHtml('journal')`, with
    "Return to the game" at its end). Going from tab to tab is going from panel to panel (panels.js `showEscTab`):
    openPanel lets go of the panel left (resetPages / resetSettings, as close() would) and neither panel eases in
    (`.tab-switch`), so it reads as one sheet. The Journal tab opens on Deeds, or on Sleep while last night's
    question waits. Esc shuts it as it shuts the settings; Esc opens the settings on their Settings tab, as before.
    J and E with nothing near open nothing now (`journalByE` and the J handler removed). Still opening it straight
    on a page: the hovel's board (Sleep), the candle (The Vow), the rest card (Deeds) and the sleep question at a load. `openPanelId()` still says 'journal' while it shows. What the player reads says "Esc, then
    Journal" where it said J (the cold fire's line, the opening's oath, the first toasts, How to Play and its keys,
    CROWNBOUND-Guide.docx, rebuilt). Claude's choices: the tab's place (last), its name on the panel ("Journal"),
    the Esc panel still opening on Settings, and J taken away rather than kept beside it (the owner's "just move
    that to settings").
  - Not done (ask first): XP or any reward for nights kept (the owner: "for right now"), a reminder at bedtime,
    a different plan for weekends, the plan on the Map or the HUD.
- Bonds & Bloodline (2026-12-03), the owner: "Finish V4". His answers to the questions put to him:
  "Add a couple of houses with hot single women around my age in brackenly"; "their shouldent be
  anything indicating that in the game this is possible if the player likes the girl then they can
  try and persue her. It should be like a suprise to the player that this is possible."; a wife and
  then a child ("Wife + a child"); and love pays "Nothing" — instead his wife asks each evening what
  tomorrow holds and holds him to it. What a future session must know:
  - **IT IS NEVER TOLD.** No sheet, prompt, toast, map note, How to Play line, guide line or test-world
    `help` entry says that courting is possible. The two women are, to anyone who has not tried, two
    more neighbours who chat. Keep it so: the `bonds` scenario fails if How to Play says marry,
    wedding, courting, sweetheart, romance, bride, pursue or flirt, and CROWNBOUND-Guide.docx says
    nothing of the two women (its "some two dozen houses" covers the two new ones). A new line about it belongs in maidenTalk.js or
    wifeTalk.js, said in a talk the player chose to have — nowhere else. The test world's two
    commands are `hidden: true` (commands.js; `help` and P skip them).
  - **Two new houses** (26 now): `weaver` — Hamo the weaver's: new linen pegged out to whiten on the
    grass, skeins under the eave, a loom heard through the door — and `chandler` — Nicholas the
    chandler's: green rushes heaped and peeled ones drying, tallow dips under the eaves, fat melting
    over a fire in the yard. Plots in layout.js (seeds of their own; the meadow not re-rolled),
    each a live front door, a `seat` and a `light` mark. Their map notes name no person.
  - **The two women** (maiden.js on housewife.js; CONFIG.folk.weaver / .chandler): **Isabel**, the
    weaver's daughter — quick and teasing; stands spinning at her door (a `seat` mark { stands: true }
    has housewife.js keep her on her feet at a chore, `F.chore` 'spin', through chores.js); a maiden's
    bare head with a fillet, a plait, a woad gown. **Beatrice**, the chandler's daughter — quieter,
    wry; sits peeling rushes for rushlights (figure.js craft 'rush'); two plaits, a chaplet, rose
    madder. Mabel's day and door (`outByClock`, their own salts), but they call to no one and never ask
    his name — he tells it them, as with Agnes and Roger the farmer. `?weaver=` / `?chandler=` in | out pin them.
  - **The courtship** (state.js "bonds & bloodline"; maidenTalk.js; CONFIG.bonds): `folk[id].court`.
    Each day he talks with her counts once (`noteCourtVisit`). A kind word — one of her `kind` replies,
    reworded each day — is laughed off until he has come by on `fond` (3) days; then it lands
    (stage 'fond'). She will walk out with him once he has kept `walk` (3) days since and come by
    `walkVisits` (2) more — and only on a day he has done a deed ("do that first"): the walk is a talk
    with the scene darkened UNDER the speech box (ui/wedding.js `veil`), out past the houses and back
    to her door (stage 'walking'). After `walks` (3) evenings out and `kept` (7) days kept since the
    first, "There's something I want to ask you" offers the question, and she says yes ('betrothed');
    the wedding is `banns` (3) days on. On the day (or any day after: it waits for him), her greeting
    asks whether he is ready, and the wedding is told over black with bells (`playWedding`): the green,
    Alice's barrel, Mabel crying, her father giving her away, a priest from Whitwold Abbey. While it is
    dark she moves into the hovel. One courtship at a time: walking out with or promised to one, or wed,
    the other answers a kind word with "Shouldn't you be saying that to …?" (`spokenFor`). "Days kept"
    are DAYS ON WHICH A DAILY DEED WAS DONE (`daysKeptSince`, read from the history) — not the streak:
    the roadmap said "gated by sustained streaks", and the owner had said streaks are not healthy
    (Many Deeds), so a missed day slows it and never undoes it. Nothing ever goes backward.
  - **His wife** (wife.js, wifeTalk.js; the NEIGHBOURS entry `wife`, `known()` standing in for a
    meeting): by day on a bench outside the hovel's window at her work, from sunset on a stool by the
    hearth, at night asleep on her side of the cot. She moves only while he is more than 9 from home,
    or as he lies down (`wife.settle()`), so she is never seen to blink from place to place. Her father's
    house keeps its door: a knock there is answered by him ("She lives at your house now, son. Go
    home!" — NEIGHBOURS `gone()`). What she does, as the owner asked: of an evening (from `evening`,
    17) she asks what tomorrow holds — up to `tomorrowMax` (3) deeds, each set on TOMORROW's board in
    his words (`wifeSets` → `postDaily(…, { date: tomorrow })`, `wife: true` on the deed, kept when
    `ahead` moves onto the board); the next day she asks how they went, glad of what was done, never
    scolding what was not (`reviewToday`). Asked once a day each (`family.asked`). "Let's plan
    tomorrow" asks it again. She talks freely too (voices.js persona `weaver` / `chandler` with
    `bond(id)` — the charge knows she is his wife, or his sweetheart).
  - **The child**: once he has kept `expecting` (14) days since the wedding she tells him, at a talk, that
    a child is on the way; `born` (10) days later it is born in the night (rollover's gold message; its
    sex by a hash of its birthday — the same on every load; history type 'birth'); she asks him to name
    it. A babe in the cradle by the cot till `toddles` (21) days old, then a toddler at her side, from
    `grown` (56) a child who follows him about out of doors near home (within `follow`, 9). E at it: a
    word (`childWord`). The child's figure is figure.js / man.js scaled small (the agent's `child`
    options); the babe is a swaddled bundle.
  - **It pays nothing and takes nothing.** No XP, coin, stamina or streak for a kind word, a walk, the
    wedding or the child — the owner's "Nothing". A deed his wife set pays exactly what any deed pays,
    when he does it. The wedding and the birth go into the history (the Chronicler may tell of them).
  - The Proving Ground, unlisted: `bond <weaver|chandler> <stranger|friend|fond|walking|betrothed|wed>`
    (also `court`) and `family expecting | born | <days old>`; both reload. `tp weaver`,
    `tp chandler`.
  - The smoke suite keeps both women indoors on every address (`&weaver=in&chandler=in` beside the
    other pins); only `bonds` brings them out. New scenario `bonds`.
  - Claude's choices (the owner may revisit): their names, fathers, trades, looks and voices; the
    numbers in CONFIG.bonds (about four weeks of play from meeting to wedding, two more to a child); days
    kept rather than a streak; one courtship at a time and no way to undo a marriage; the walk needing
    the day's deed done; the wedding told over black rather than staged in the world; the wife's places
    in and about the hovel; a priest from the abbey; one child (not more).
  - Not done (ask first): a second child, the child growing past a little one, the child's own talk
    beyond a word, the wife walking about the village or visiting, a wedding staged on the green with the
    villagers there, rings or gifts bought at the cart, jealousy or a falling-out, the householders
    remarking on it, any reward.

- One Kind Each (2026-12-12), the owner: "Change the Combat system so the diffrent mentors only teach what their skill
  is so if they are a wizard they only teach wizidry." Asked whether a squire may still learn the other kinds from the
  other masters, he chose "Each teaches their own kind": any of the four teaches ONLY his own kind, to ANY squire —
  his own or another master's — so styles can still be mixed, a master a kind. His one mentor still gives the
  Ascension's work, raises the militia and crowns him. No save change. What a future session must know:
  - The rule: config.js `pathOfMaster(id)` / `masterOfPath(path)`; paths.js `teachable(levels, learned, building,
    only)` and `upcoming(levels, learned, only)` — `only`, a path, is what ONE master can teach; state.js
    `learnArt(id, from)` returns false for an art not of `from`'s kind (`from` null — the test world's commands, a
    device built at the bench — as before). The history line names the art's own master ("Learned Lunge from Sir
    Warin"), whoever the mentor.
  - The talk (mentorTalk.js): the offer's first lesson is the master's OWN kind's first art (no longer his title's
    kind); `lesson(t, w, art)` refuses an art of another kind with nothing said or done; a visit offers "Teach me
    <art>" — his kind's next, by its name, one at a time (the old "Teach me something" → one art a kind → "Not now"
    is gone); "What comes next?" tells his own kind, then a line for each other master with an art ready ("Sir Warin
    can teach you Lunge now." — `elseLine`, `w.elsewhere`); `pupilOf` (another master's squire) now TEACHES: the
    greeting, whose squire and where, a crown owed told as the mentor's, `anySquire` ("I teach the sword to any squire
    who asks…"), then the visit's menu less work, militia and the way in (`talkOn`, own: false).
  - The voices: `first` is one line and `frames` a list, of his own kind only; `arts` keeps only his kind's stories;
    `firstSpell` is Dame Idonea's alone; `which`, `notNow`, `notMine` and the others' `toBench` are gone; `anySquire`
    is new, and Master Gervase has a pupil's `toBench` and `pupilBuild`; the warning, `teaches`, `mentorIs`,
    `othersLead`, `offerPlace`, `rule` and `allDone` say the one kind.
  - Devices: Master Gervase teaches every device, to any squire; it is built at the squire's MENTOR's bench, as
    before — so another master's squire never goes below and the workshop stays his own squires' secret. A device
    waiting is spoken of by the mentor, and by Master Gervase ("Build it first, at <mentor>'s bench").
  - The narrator (ascent.js): a new art is told with its master ("Dame Idonea has a new art for you: Frost Shard." ·
    two: "… Lunge from Sir Warin and Frost Shard from Dame Idonea." · three or four: "New arts wait for you with Sir
    Warin, Dame Idonea and Lady Basilia. The Character page (Esc) names them."), and never while he talks with ANY
    master; X before a spell names Dame Idonea; an empty key with nothing learned adds "The other masters teach
    their own kinds."; the praise after an art is tried comes from the master who taught it (`toShow = { id, by }`;
    a device built: his mentor, at whose bench it was made).
  - The waymark: a crown owed, a choosing owed, a lesson with his MENTOR (not been to this sitting), the work, a
    device at the bench — as before — and only then the nearest OTHER master with an art for him, not been to this
    sitting (Claude's choice: so the gold mark shows where the other kinds are taught).
  - The Character page names each kind's master (its group's line; "Lady Basilia teaches this to a squire, from
    Influence 3"; "Dame Idonea can teach you this now"), and its masters' paragraph; How to Play's rows end
    "· teaches spells only" and its paragraph is rewritten; CROWNBOUND-Guide.docx rebuilt.
  - The checks moved to the rule: masters.node.mjs (each art refused by the other three masters, 288 ways; taught
    to the other three's squires; pupilOf teaching; the narrator's new lines), rules, character, glue (the praise
    by each master's own first art — Master Gervase's built at his bench —, the lesson waymark in a glue of its
    own), saves, held and ascent; the browser `paths` scenario reworked (each squire's first lesson his master's
    kind, the second asked of its own master — Sir Warin's wizard the Firebolt from Dame Idonea, Lady Basilia's
    artificer the Crossbow from Master Gervase, built at HER bench; X refused for Master Gervase's sorcerer).
  - Found on the way (Windows): eight node checks read source text expecting `\n` and failed on this checkout's
    CRLF line ends, on `main` too — glue's re-tuned test world and beginHomeward, masters' re-tuned Tempest, and
    insides / yard / hall / house / workshop reading main.js. They now take either. land.node.mjs's three
    "backdrop" checks (the woods against its base commit) still fail on this checkout, on `main` too: not looked into.
  - Not done (ask first): a master refusing or charging another's squire, any reward for learning from all four,
    the masters remarking on whom else he trains with.
- The Lighting Pass (2026-12-12), the owner asked whether to move the game to Unreal Engine and Blender "to make
  this look like a more professional game". Claude advised against it (a rewrite of everything, no browser build,
  much less a cloud session can do with it, and an engine does not make the art) and offered four smaller things;
  the owner: "yes start with number 1" — lighting and atmosphere: softer shadows, darker corners and creases, a
  gentle glow and a colour grade. No rule, reward or save changed. No light, no pass and no draw call added by
  day; one at night (the window glows). What a future session must know:
  - THE GRADE (src/scene/grade.js), patched into three's own shader chunks when sky.js first imports it (before
    any material is compiled). Every renderer in the game and every bench draws with NeutralToneMapping, so the
    grade is laid into Neutral itself: three's function is renamed `paintedNeutral` and the new
    `NeutralToneMapping` is it followed by `gradeDisplay` (in gamma 2.2): vibrance (VIBRANCE 0.16: muted colours
    gain more than vivid ones — wood, thatch and dirt, not the grass), an S-curve in the middle tones (CONTRAST
    0.24, faded out below 0.08 and above 0.9 — a dark night stays exactly as dark), and the shade a breath
    cooler, the light a breath warmer. Three mixes the fog in AFTER the tone mapping, so the fog colour is graded
    by the same function (only where TONE_MAPPING is defined). Tune at the top of grade.js. If three changes how
    it writes NeutralToneMapping or mixes its fog, grade.js throws at load instead of silently doing nothing.
  - THE SUN IN THE HAZE: the fog was one colour every way. Now fog_vertex hands the fragment the world-space way
    from the eye (`vFogWay`, from mvPosition and viewMatrix — every three material has both there) and the fog
    mixes toward the sky's glow on the sun's side, as the dome is washed: toSun³ × the look's `wash` × FOG_SUN
    (0.9, sky.js). Its two uniforms (`fogSunWay`, `fogSunGlow`) are added to every ShaderLib entry that has fog,
    and their values are TYPED ARRAYS: three hands a typed array on by reference when it copies a material's
    uniforms, so `setFogSun` reaches every material three makes. A ShaderMaterial with fog (none in the game)
    reads zero and fogs as before. Each sky hands its sun over every slice (`update`), so whichever sky is drawn
    owns the haze — the village's, or a peak's.
    (Since Martia's mends of 2026-12-17, grade.js works the tint out only `if ( fogFactor > 0.0 )`: nearer than
    the fog's start the mix threw it away. The same picture, less work; see THE SKY under Martia's entry.)
  - THE LIGHT'S BALANCE (sky.js LOOKS): less fill and more sun, so the lit and shaded sides of a thing differ
    more (the flat look): day hemi 1.55 → 1.4 and keyPower 3.0 → 3.35; golden hour hemi 1.35 → 1.24, keyPower
    2.7 → 3.0; sunset hemi 1.1 → 0.98. Night, the blue hour and dusk untouched (the owner's dark night of
    2026-12-09 stands). Interiors lit by the fill (insideMaterial) are a little darker with it; the hearth reads
    the more for it.
  - BAKED OCCLUSION (src/scene/occlusion.js), called once at the end of world.js `buildWorld`:
    `shadeContact(roots, landHeight)` darkens each vertex of every vertex-coloured Lambert mesh by how near it
    stands to the drawn land beneath it (reach 1.0, depth 0.5 at the ground) — the village's rows, the hovel and
    its furniture, everything `placeAt` sets down (but the miller, who walks), the near woods
    (`scatter.meshes[0]`), the roadside, Hollin Cross and the masters' woods; never grass, meadow, flowers,
    undergrowth, the backdrop forest or the land (by name: `NOT_A_THING`), never a skinned mesh (the folk, the door
    leaves), never the field (its crop is drawn afresh as it grows). It is baked into the mesh's own colours, so
    it travels with it (a door, a pell). A coarse table of the highest ground (2-unit cells) lets crowns and roofs
    skip the exact height. `shadeGround(terrain, shapes)` darkens each facet of the near land by how near it lies
    to a collider (`statics`, the roadside's, Hollin's, the masters' woods'; a rect spreads 1.7 at depth 0.38, a
    circle by its size; colliders with heights are skipped) or under a tree's crown (oak 2.1, pine 1.45, birch 1.2
    × its size; depth 0.26), no facet darker than 0.55 of itself. Only colours change: `buildTerrain`'s own
    colours are untouched (land.node.mjs holds them bit for bit), no stream of chance is drawn, no collider or
    shape moves. A geometry is shaded once (a WeakSet). Cost at load: about 0.2 s in plain node (852,000 vertices,
    32,000 facets); nothing a frame. roadside.js now returns its `trees` (each told its kind after the draws) for
    the crowns.
  - WINDOW GLOWS (src/scene/halos.js): after dark a soft additive glow hangs 0.3 before every lit doorway and
    window of the village (a doorway's five lining planes gathered into one, as bright as the brightest) and before
    the hovel's window — one Points draw, coloured where village.js's `lit` colours the openings (firelight × the
    house's glow × night², HALO 0.7), so a house that goes dark (the clerk's) loses its glow too; hidden while
    there is nothing to show (by day it is not drawn). It lights nothing.
  - NOT changed: the shadow map (PCFSoft, 2048 over ±40 — already soft-filtered), the night's levels, the
    one-light rule, every shape. NOT done (ask first): occlusion at the masters' places (built later by the glue;
    their floors want insides.groundAt) and on Highstrand's peaks; window glows there and at Hollin Cross; a real
    bloom or SSAO (a post-processing pass — against the perf rule).
  - Seen only in the cloud container's software renderer (scripts/bench/light.mjs, twelve views before and
    after), not on the owner's screen or a real GPU; draw calls and triangles counted the same before and after
    (+1 at night).
- The Cart Lady Gone (2026-12-12), the owner (from the project chat): remove the cart lady — "players
  should fight, earn, or buy items from the source", the replacement economy NOT to be built yet.
  What a future session must know:
  - Gone: src/scene/cart.js, src/scene/cartday.js, src/state/stock.js; the shop panel (`#shop-panel`,
    panels.js renderShop / buyItem), `LAYOUT.cart`, the cart's colliders, E-spot and map mark, her
    toasts and the clerk's/Mabel's/householders' lines about her, How to Play's "The Peddler's Cart"
    (now "Your Things"), the test world's `market`, `stock` and `tp cart`, `?market=` and `?stock=`,
    `CONFIG.shop.opens / closes / rotation / always`. `cartClock` in main.js is `worldClock` (the
    clerk's day still runs on it, held under `?hour=` as before). `hourWords` moved to dates.js.
  - Kept: `CONFIG.shop.items` (read by the rack, the chest, wares.js, applyPurchases — their prices
    left in for whatever comes next), `shop.owned` in the save (no saveVersion bump: an older save
    keeps what it bought), the wares' pictures and read-mores (the shop's buying talk taken out).
    Every older note above that speaks of the peddler, her hours or her stock is HISTORY.
  - The meadow was not re-rolled: the cart's old pitch is still in flora.js `keepClear()` and the
    ruts' dirt patch kept as literal numbers (the stream-of-chance rule), so the bare ground where she
    stood remains (the `village` scenario calls it "the old cart pitch").
  - Nothing in the game now sells or grants the wares; a player who owns none can get them only from
    the test world's `give` (so until the merge with Martia, 2026-12-16; since then the city's smith
    sells the sword and the mace, a sword is won at the bandits' camp, and the Strip's baker sells the
    loaf — see "Martia, the City of Knights and Artificers"; the other wares are still the test world's
    alone). Smoke: the `cart` scenario is gone, `market` checks the rack, the chest and that no cart or
    shop panel exists. CROWNBOUND-Guide.docx rebuilt.

- The Classic Lighting (2026-12-13), the owner: "Add in settings to revert the lighting back to the old version if
  they want a better frame rate." The settings (Esc) have a Lighting section: **Rich** (the default — The Lighting
  Pass: the grade, the sun in the haze, the baked shade, the window glows) or **Classic (faster)** — the look before
  it. Kept in localStorage `crownbound_lighting` (prefs.js `lightingId` / `classicLighting` / `setLighting`),
  outside the save, and READ ONCE AT LOAD: choosing reloads the page. Classic leaves grade.js's shader patch and
  fog-sun uniforms out, puts the sky's sunset / golden / day rows' hemi and keyPower back as they were (sky.js
  `CLASSIC_ROWS`), paints no occlusion (world.js) and shows no halos (halos.js). The darker nights (2026-12-09) are
  NOT part of it — they stay in both. No rule or save change. How much faster classic is on a real GPU is not measured
  (the grade is a few operations a fragment, the halos one draw at night; the occlusion is load time, not frames).

- The Realistic Hero (2026-12-13), a TEST, the owner: "How should we go about making the charecters look as realistic as
  possible" — and, offered a code-only polish or a real-model test of the main character, "Yes use whatever tools necessary
  to make the charecter as realistic as possible start by testing out the main charecter". Behind a switch: Settings →
  "Your Character's Look" → Classic | Realistic (test) (heroLook.js; reloads), or ?hero=real. Classic is the default and is
  untouched: every smoke scenario and bench runs it. No rule, reward or save change. What a future session must know:
  - THE ART RULE IS BENT for this test only: the realistic hero is model data and image files (public/hero/), made from
    MakeHuman's assets, which are CC0 (its base mesh, targets, skeleton, weights and the system assets pack — skins, eyes,
    brows, lashes, hair; LICENSE.ASSETS of makehumancommunity/makehuman; the pack from files.makehumancommunity.org, named
    _cc0). The clothes are not MakeHuman's (theirs are modern): they are grown off the body in code (clothes.mjs), in the
    old figure's colours, with a twill weave drawn on a canvas at load. Rebuild: download the two MakeHuman sources into a
    folder (mh/: base.obj, targets/macrodetails, rigs from the makehuman repository; sys/: the system assets zip,
    unzipped), then `node scripts/realhero/build.mjs <folder>` and `node scripts/realhero/textures.mjs <folder>`.
  - ONE RIG, TWO BODIES. The realistic body is skinned to the player's OWN joints (the Groups playerMesh.js builds), so
    playerAnim.js, player.js, the weapons, tools and held things drive it unchanged. Only the rig's MEASURES differ: a real
    man's legs are half his height (the classic figure's are a third), so REAL_RIG (generated) is laid over RIG in
    playerMesh.js before anything reads it — playerAnim.js and armor.js take parts of RIG into constants as they load,
    after it. MakeHuman's 163 bones map onto 14 joints (build.mjs mapBone: the lumbar shared by the hips and the chest, the
    deltoid by the chest and the upper arm, the neck's base by the chest and the head, the stick hand's wrist and fingers on
    `grip` — the fist —, the off hand's on its forearm). The figure stands 1.58 bare-headed; height and age still scale and
    stoop him (applyLooks), but his hair, beard and lines by age are the classic figure's and are hidden (not made for him).
  - Bound from REST: the body may load after the animator has posed the live rig, so realHero.js builds a second rig at
    rest and binds each joint's inverse from it (the mesh a child of the figure's group, bindMatrix that group's).
  - The clothes polished (the same day, the owner: "Polish the hero more and make his cloths fit him and look realistic
    also"). What reads as cloth, and should be kept:
    - Fit: the tunic easy on the trunk and bloused over the belt from the belt's top up (begun lower, it poked through the
      belt at the back), its hem tucked under the belt; the sleeves smoothed ten passes more than the trunk (a sleeve does
      not show the arm's muscles), easy at the shoulder, close at the wrist, creased at the elbow and bunched over the cuff.
    - The skirt close over the hips and hanging in folds (a sum of four sines round it, deepening as t^1.25 toward the hem),
      the hem uneven; it still follows each thigh in part, so it swings with the stride.
    - The hood a capelet with a round, wavy hem in folds, and the hood itself gathered about the neck — lifted and full at the
      back, lying lower on the shoulders there — with its short point hanging between the shoulder blades (no liripipe: a
      later fashion).
    - The belt buckled at the front (an iron frame and tongue as five small solids), its end hanging, a leather purse on the
      left hip on a loop; the boots' tops turned down in a soft cuff.
    - Shading baked into the vertices (shade.mjs): creases darker and crests a little lighter, a turned hem a shade darker
      along every garment's edge, dirt toward the ground on the hose, boots and skirt, the dye uneven by smooth noise.
    - The material: MeshPhysicalMaterial with wool's sheen, and the weave a 2/2 twill drawn on a canvas at load as BOTH a
      colour map and a normal map from one height field (realHero.js `woolTextures`; repeat 26, normalScale 0.35 — coarser
      or stronger read as chain mail).
    - The skin: vertex colours over its texture — its creases a little darker, and the scalp under the hair taken toward the
      hair's brown, fading out over 2 cm (build.mjs 6b), so the hairline is hair thinning into skin, not a card's edge; a
      faint sheen and warmth in the shade (MeshPhysicalMaterial). The hair's cards use alpha to coverage (soft edges under
      the renderer's multisampling).
    - About 42,000 triangles now (the clothes 20,600), the same 6 meshes and draw calls; 1.7 MB of mesh data.
  - Cost: about 36,000 triangles in 6 skinned meshes (the clothes one mesh, their colours in the vertices), so fewer draw
    calls than the classic figure's ~20 baked pieces, and ~70k more triangles a frame with the shadow pass; 8 more shader
    programs (MeshStandardMaterial for skin, eyes, hair, clothes); ~3.3 MB fetched, and only when chosen. Software
    rendering measured ~14% slower a frame; not measured on a real GPU.
  - NOT done (the test's edges): only the player — the villagers and masters are the low-poly folk they were, so he stands
    out among them; no outfit for squire, knight or lord (armor.js shows none for him — its pieces are cut for the classic
    figure; held things and the crown, resized, still show); no beard or grey hair by age; no facial motion or blinking;
    riding, the desk at the university, the plough and field work, swimming and the arts were not looked at with him; the
    skirt can be poked by a thigh at the far end of a stride (it follows each thigh only in part); no sound changes.
  - Clean, shod, running, and four outfits (2026-12-13, the owner: "Remove the dirt, just cause he is a peasnt doesnt mean
    he has to have dirt on his face. Also create a couple of more mocks of the peasnt outfit, I dont like the look of it
    right now and the running animations does not look realistic at all and it looks like he doesnt have shoes also"):
    - THE FACE: no crease shading on the head or neck (it lay in the eye sockets and about the nose and read as grime); the
      scalp is taken toward the hair's colour only where the hair's own SURFACE lies within 4–7 mm of it (point to
      triangle — the cards' corners stand centimetres apart, and the old 2 cm fade from them painted a brown band across the
      brow), more softly ([0.55, 0.47, 0.42]), and not at all under a coif; the hair throws no shadow (at the sun's
      shadow-map texel, a few centimetres, it was a smudge on the forehead). No garment is dirtied toward the ground now
      (`dirt` gone from shade.mjs's callers; less mottle): clean wool.
    - THE SHOES: tan leather that stands apart from the hose; the upper smoothed round and along the foot into a rounded
      toe (no toes show); a SOLE of its own — the footprint's hull let out 9 mm, 1.9 cm deep, dark, its top edge lit, so a
      line runs between sole and upper; a vamp seam; ankle shoes with a toggle strap, or boots with the shaft and cuff.
    - THE LEGS WERE NEVER PLUMB: build.mjs aimed only the first bone of the thigh and of the shin (upperleg01, lowerleg01);
      the thigh proper (upperleg02) stayed as MakeHuman holds it, so the mesh's knee stood 8 cm outside and 7 cm behind the
      rig's knee joint and every bend swung the shin about the wrong point. Every bone of the leg (and the arm's
      upperarm02) is aimed now: the hip line 0.848 against the legs' 0.849 (it was 0.838 / 0.852). The body came out 1.4%
      smaller (scale 0.0898), so REAL_RIG changed.
    - THE GAIT (playerAnim.js `REAL_GAIT`, only for the realistic body — the classic figure's every number is untouched and
      the `body` scenario holds it): steps a second 1.75 + 0.27 × speed (2.9 at the game's 4.2, 3.5 at the sprint — the old
      formula gave 4 and 5, a scurry); a walk turns to a run between 1.9 and 3.3; a planted foot down only as long as the leg
      can reach under him (the duty cut to it: a shorter stance, never a skate); the pelvis carried lower when running and
      sinking 3 cm onto each planted leg; the swinging heel up 30 cm jogging, 44 sprinting (the knee drives forward of
      itself: the leg is solved to the foot); a runner lands on the middle of his foot, nearly under himself (the swinging
      foot takes up 0.3 of the ground's pace as it lands — 0.8 overstrode); feet nearly in one line; a small lean; the arms
      bent near square, swinging 0.5 rad each way, more in a sprint. scripts/realhero/gait.mjs photographs it.
    - THE OUTFITS (clothes.mjs `OUTFITS`, `DEFAULT_OUTFIT` 'hood'): the woad hood (the first, cleaned up and shod); the
      ploughman (a straw hat — a domed crown, a band, a drooping brim, plaited by `toneAt` —, a faded-woad tunic to
      mid-thigh with a slit at the throat over a linen shirt, a knife in a sheath on his right hip, ankle shoes); the
      harvester (a linen coif tied under the chin — a smooth egg over the ears, a seam over the crown; the hair dropped —, a
      madder-russet tunic to mid-thigh with its sleeves rolled below the elbow, the forearms bare, a hemp cord knotted at the
      left front with two hanging ends, cream hose bound with brown leg wraps wound spirally to below the knee, ankle shoes);
      the shepherd (a weld-green tunic to the knee, an undyed cream hood and a smaller capelet, boots). Chosen in Settings →
      Your Character's Look (four buttons, shown only with the realistic body; reloads) or ?outfit=. Each outfit is its own
      files (1.8–2.0 MB of mesh), fetched only when chosen. A part may vary along itself by `toneAt(x, y, z)` (multiplied
      into its vertex colour by build.mjs). Pictures: scripts/realhero/shots/outfit-mocks.png, run-before-after.png,
      face-shoes-before-after.png.
    - REBUILT IN THE CLOUD: makehuman/data in the makehuman repository on GitHub holds the base mesh, the targets and the
      rig (a shallow clone through the git proxy: `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1
      https://github.com/makehumancommunity/makehuman`, then a folder whose mh/ is a link to makehuman/makehuman/data); the
      system assets (hair, brows, lashes) are on an asset server a cloud session cannot reach, so build.mjs takes them from
      the last build in public/hero/ when sys/ is missing, carried from that build's frame to this one (hero.json `frame`
      { k, h }; a build without one is the first builds' frame, worked out from the splayed legs). The textures were not
      rebuilt (textures.mjs needs sys/; the old ones stand). `node scripts/realhero/build.mjs <folder> [outfit=<id>|all]`.
  - The Woad Hood made more real (2026-12-14, the owner, of the four outfits: "Nevermind I like the outfit you have now it
    just needs to look more realistic"). The other three outfits stay (rebuilt with the same garment code, so they share
    every change below); the woad hood is still the default. What reads as cloth now, and should be kept:
    - THE HANG (clothes.mjs `hangShape`): wool does not cling. The body's girth is taken in rows a centimetre apart and
      each row made as full as any above it within the cloth's fall (0.3), so the tunic drops straight from the chest and
      the shoulder blades over the waist and the small of the back, is drawn in under the belt and bloused out over it
      (more in some places than others). The capelet (`taut`) is also wrapped in each angle's UPPER HULL from the neck
      down: taut in straight lines over the hollow under the collarbone and along the spine — a cone from the collar, not
      a bust. The sides are hung less (the arms hang there). Points are moved radially about the trunk's axis, faded in by
      height and out toward the arms; never inside the body.
    - THE FOLDS (`foldSet(seed, count)`): never sines — tubes of cloth side by side, rounded crests and narrow valleys,
      uneven widths and depths, drifting along their fall. The skirt: gathered small under the belt, running together into
      ten deep folds by the hem, the hem uneven and lower at each crest. The capelet: ten folds opening toward a hem cut as
      a smooth curve (its waves come from the folds, not from a ragged cut). The tunic: gathers over the belt and a few
      long folds falling from the chest. The sleeves: aslant at the elbow and bunched above the cuff (their phase turns
      round the arm by the body's normal). The hose: bagged at the knee, creased behind it, wrinkled over the boot. The
      boots: creased across the front of the ankle.
    - THICKNESS (`lip` on shell(), `addLip`): every free edge of a shell (the cuffs, the neckline, the capelet's hem, the
      hood's bag) turns over a rounded rim and runs back under itself as a narrow turned hem; the skirt's hem is turned up
      inside (three rings). Edges are welded by position first, so a UV seam is never mistaken for an edge. The hem's
      shade is measured from the true edge (`hemSeeds`, shade.mjs `seeds`).
    - THE HOOD WORN DOWN: the face opening a soft collar, open and low at the throat, fuller at the sides and back; the
      hood's bag a shell of its own lying on the capelet down the back, domed, narrowing to its point, its folds fanning
      from the point (it is held to the back by the body's normal — it once crept over the top of a shoulder as a flap).
    - LEATHER (build.mjs `LEATHER`, by part name): boots, cuffs, shoes, soles, belt, buckle, strap, pouch and its string,
      knife sheath and hilt are a mesh of their own with a leather material (realHero.js: roughness 0.68, a fine pebbled
      grain drawn on a canvas, a faint clear coat) — no wool weave on leather. One draw call more (and one shadow). The
      pouch is a purse drawn shut (`purse` on solid()); the sole's welt line is a shade lighter, not a white rim.
    - CONTACT SHADOWS (build.mjs 7b): ambient occlusion baked into the vertex colours by rays (36 a point, cosine-weighted,
      reach 8.5 cm, a grid of 2 cm cells; ~4 s a build). Only what keeps its place shadows a point: a vertex's limb is
      read from its weights, and an arm never shadows the trunk nor one leg the other (but within 2.2 cm). A loft is asked
      from both its faces (its normals may face in). The skin takes it only below the neck's base, from clothes alone —
      never the face (the owner's "no dirt on his face").
    - THE WEAVE softened (realHero.js: the texture's contrast and the normal map's strength lowered): at a man's distance
      wool's weave barely shows; stronger, it read as burlap.
    - FOUND ON THE WAY: the ploughman's and the harvester's tunics had a hole at the top of each shoulder (the neckline
      was a flat cut across the body, and clipped the deltoid). The neckline now rises away from the neck (`neckZ`).
    - Pictures: scripts/realhero/shots/hood-realism-before-after.png and hood-realism-sunlit.png. shot.mjs takes `face=`
      (his facing: 4.2 turns him to the 1 PM sun — the default views are backlit).
  - The face washed (2026-12-14, the owner: "remove the dirt from his face"). The grime was in MakeHuman's skin texture
    itself: its head island is darker and browner than the body and speckled all over (stubble and pores that read as
    dirt in the game's light). scripts/realhero/cleanface.py (Pillow + numpy) washes public/hero/skin.jpg: the head
    island's broad colour brought to the body's, what is still darker lifted toward it (the lips and nostrils, being
    redder, left), the fine speckle kept at 0.3, the change faded in from the island's edge so the neck's seam holds.
    It marks the file with a JPEG comment and leaves a washed file alone; run it after textures.mjs. Before and after:
    scripts/realhero/shots/face-washed-before-after.png.
    The forehead (the same day, the owner: "the stuff on top of his forehead is still there"): two more things there —
    a pale stepped patch the texture paints about the eyes and up the brow (cleanface.py v3 now brings what is PALER
    than the body's skin toward it too, LIFT 0.85, and keeps 0.6 of the middle detail but for the redder features),
    and a brown band under the fringe from build.mjs 6b's scalp tint (no tint now where the head faces forward, so
    only the crown and the back under the hair are shaded toward its colour). It must be washed from the UNWASHED
    texture (a v2 file is not v3's mark): `git show e6d8347:public/hero/skin.jpg > public/hero/skin.jpg` first.
    Before and after: scripts/realhero/shots/forehead-before-after.png.
- The Tutors and the Quiet Rooms (2026-12-13), the owner: "Add tutors in the library to help you with a class and
  lesson and prepare you for a test or help you with homework and add homework too in the game to reinforce what you
  already learned. Expand the library to add a more private closed off section and add a couple of private rooms with
  a white board that is big enough so you can see what you wrote." The Library under the Falls (the Commons) gains
  **the Quiet Rooms**, a wing carved into the rock east of its hall behind an oak door in the hall's east wall: a
  passage; north of it two **study rooms** (Study Room I and II), each with its own door, a table and chair and a
  **whiteboard** 3.2 × 1.6 m written on full screen; south of it, through an open archway, the **tutors' room**, where
  **Ines Duarte** (math, the sciences, engineering, technology, health, farming), **Theo Lindqvist** (writing,
  languages, history, communication, the arts) and **Hana Mensah** (psychology and society, law, business, building,
  sports) stand at their tables (src/school/tutors.js: every one of the 589 classes has a tutor). And **in-game
  homework**: every lesson heard to the end leaves a set of CONFIG.school.homework.items (5) practice questions. Built
  by four agents at once in worktrees (the building, the homework, the whiteboard, the tutors) on a foundation commit
  (fc1608f: CONFIG.tutor, the homework and practice sizes, tutors.js, the save's functions), each reviewed by a second
  agent, merged by the lead, wired into the game by a fifth (the glue) and its reviewer, then reviewed whole by five
  finders (the sacred rule and the save, the words, the AI, play in the browser, the seams), a skeptic per area and
  one mender (36 findings: 30 confirmed and mended, 5 left for the owner, 1 refuted). What a future session must know:
  - **THE SACRED RULE holds: none of it pays.** No XP, coins, stamina, streak, daily deed or history line from a
    tutor, a homework set, a practice test, a study room or a whiteboard. Only a lesson's FIRST HEARING is a deed (as
    before). Nothing new calls `recordTest`, `finishLesson`, `keepPlace`, `logDeed` or `postDaily`. No homework item,
    practice question or "Quiz me" question is ever drawn from a class's `EXAM`: homework.js `examGuard` keeps the
    final test's asks back, compared by `plainAsk` (case, spaces and punctuation set aside — two lesson checks differ
    from their EXAM question only by a colon or a comma), and tutor.js `quizPool` uses the same `plainAsk`. The 26
    first classes have had an EXAM of their own since 2026-12-14 (The Owner's Answers, below), so none of their
    final test can be seen in practice either. The `tutors` smoke scenario snapshots
    stats, coins, stamina, streak, the daily deeds, the history's length, the rank and `school.tests`, `done` and
    `resume` before and after the whole walk and fails on any change.
  - **The practice test is not the test.** `school.practice[class]` is written (recordPractice), `school.tests` never
    is; it draws UP TO CONFIG.school.practice.questions (12) from the lessons HEARD, with the real test's pass share
    (`passMarkFor`), one try a question, nothing told until it is handed in. "Take a practice test" is offered only
    once the lessons heard can deal homework.js `PRACTICE_MIN` (4) questions; before that the tab says to hear a few
    more lessons. A finished set tried again and left says "Nothing was kept of that try. Your best still stands."
  - **The final test is 12 questions, 9 to pass** (`CONFIG.school.test = { questions: 12, pass: 9 }`, so before this
    feature too). The older lines of these notes that say "8 questions drawn, 6 to pass" (the University's Noted
    decision, the Ten Peaks' exam.js line, the catalogue's "8-of-10 draw") are STALE (each is marked); How to Play and
    the guide read the config.
  - **The doors are the campus's first that swing** (src/scene/swing.js `createSwing`, on campus.js's LIVE colliders
    and camera boxes): `quiet-door`, `study-door:0`, `study-door:1`, shut at every load. Their E spots act for
    themselves (`act(man)` → true, or `'in-the-way'`: a door is NEVER shut on a man in its sweep — main.js actAway's
    FIRST branch toasts the spot's `refused`, "Step clear of the door first."), are offered only from the camera rooms
    on either side (`sides`: never through a partition), and creak open and thud shut through `buildCampus({ sound })`
    → main.js `sfx[name]`.
  - **The camera in the wing.** The wing's five cases of books have camera boxes, as the hall's do. By a study room's
    open door a camera room has `holds` (library.js `holdsAt`, used by campus.js roomAt and library.js roomOf): the
    floor where he must stand for that room to be his, while its box ends at the open leaf's face and keeps its full
    depth — so the eye never sits behind the leaf, nor in front of him as he walks out (the review's simpler
    door-corner box did that: 5 of 17 views bad in the browser). Room ids are unchanged. In the 1.8 m passage and the
    4.1 m tutors' room the eye sits close behind his head (asked of the owner, below).
  - **A tutor, a whiteboard and a study room's table are offered only in their own camera room** (main.js nearestAway:
    the kinds `whiteboard`, `study-seat` and `tutor` — ROOM_HELD — are held to `away.rooms(pos).id === spot.room`).
    Only those three kinds: a classroom's desks, professor, exhibits and people carry `room` = their CLASSROOM id,
    which is not always a camera room (the English hall's camera rooms are `en-<id>`, the theater's `theater:<id>`,
    the cshall seminar has none), so a universal filter would have hidden them. The tutors' spots reach 1.4 from 1.15
    before each table: unfiltered, a man in the archway's mouth (z −61.15…−61.1, the passage's camera room) was
    offered Theo.
  - **The E tag.** hud.js `placePrompt` measures the tag once a wording and keeps it whole on the screen, its top
    below the bars (72 px): before, the doors' tags sat over the bars from 27 of 32 positions. The whiteboard's tag
    hangs under the board (raise 0.75), and seated at a study table the prompt stands at `SEAT_RAISE = { study: 0.9 }`
    (main.js, beside SEAT_AGAIN), over his shoulders, not across the board; the carrel and the computer keep 1.6.
  - **The keys AND the eye are not his from E at a tutor until the tutor's sheet is shut** (main.js `tutorHeld`, in
    `keysWithheld` and in the orbit camera's pause test): `talkTo` hands the keys back 280 ms after the box closes
    (`visiting` false), which would have been under the sheet that follows; the sheet opens 320 ms after the talk, and
    whatever it lays over itself (a practice test, a set) keeps them held. tutor.node.mjs section 8b lifts main.js's
    own talkWithTutor, talkTo, overlay, keysWithheld and the camera's test out of its text and runs them a millisecond
    at a time — re-teach it if those functions change shape. The tutors' lips move by `tutorSpeaking` (the talk's
    onVoice); they look at him only from within their own room.
  - **The whiteboard's editor writes on the ROOM BOARD'S OWN CANVAS** (whiteboard3d.js `createWhiteboardFace`: 2048 ×
    1024, the texture's source): openWhiteboard puts that canvas on its stage while open and gives it back painted;
    main.js calls `board.refresh()` once after (needsUpdate). Saved as a model of strokes and typed words, never a
    picture (boardmodel.js: packed points, `compact` joins a run of strokes of one colour and width into one item, '.'
    between them; BOARD_MAX 64 KB — past it the editor says the board is full). main.js paints both boards from the
    save when the Commons is built and again after `document.fonts.ready` (the typed words are drawn in the board's
    hand). NOTE `board.blank()` PAINTS the board clean with boardmodel's `paintGround` (it is not a test of
    blankness). **keepBoard takes a board the device refused to store back out of memory** and returns false: a 64 KB
    board left in the state after a QuotaExceededError made every later save throw, a real deed's XP with it. The
    three new maps (`school.homework`, `school.practice`, `library.boards`) are replaced by `{}` when a save brings
    one as an array (JSON drops an array's string keys).
  - **The tutors' AI** (src/ai/tutor.js): Sonnet 5.5, effort low, the professors' price, max_tokens 3000 (under the
    teacher's 4000: the server's model rule unchanged — server/aiproxy.js only adds `tutor` to USES), priced before
    each ask (maxCents 5), at most CONFIG.tutor.perDay (40) answers a day on a device (tutorLedger.js:
    `crownbound_tutor_spend`, `crownbound_tutor_cost`, never the save; answers in flight count against the cap, and an
    answer that timed out is counted). `billedTokens` sums `usage.iterations`, so an answer that fell back is priced
    for both attempts (the server's own centsOf still prices only the top level: asked of the lead, below). An answer
    cut at its ceiling is shown as cut. The charge is the tutor's own (a graduate student standing at her table, no
    board behind her; short answers, a hint before an answer, the homework his to do, no slang, never
    "an AI") over the subject's rules as its professor is given them (teacher.js `subjectRules`, refactored out of the
    professors' charges, byte-for-byte the same for them) and the lesson's own words. With the AI away or spent every
    function resolves with written help from the lesson (`{ text: null, why, written }`); a practice miss gone over
    gives the lesson's lines around the question, under her note that she can't look anything up. Its own
    `fallbackRefused` (a tutor's 400 never switches off the professors' fallbacks).
  - **Where homework is done**: the notebook (N, anywhere at Highstrand: its Homework tab has "In the game" and "In
    real life"), a carrel ("Homework (N waiting)"), a study room's table (openDesk where 'study': the sets waiting,
    practice any lesson heard, study cards, the notebook), or with a tutor (the set opened over the tutor's sheet,
    "Ask <name> for a hint" on each question). A tutor's hint never shows the answer or counts a question missed: with
    the AI away her written help climbs the question's own hints (listed as the Hint button lists them) and then
    points to "Show me how" — only that button shows the answer and counts it missed. A lab's reading is asked with
    its lab before it (homework and Quiz me alike). A strict translation's box says "The accents count, but capitals
    don't." A class's lesson end says one line about its new set (classroom.js `lessonEndLine`).
  - Perf: no light added (the campus's ONE moving room light also serves the study rooms, the tutors' room and the
    passage via `classroomList`; 8 lights, 1 casting shadows, before and after every flow). Everything in the wing
    that is not baked (the tutors, the boards, the rooms' doors, the wing's books) is one group drawn only while he is
    in the wing or its door is open. The library's stream of chance `makeRng(1838)` is untouched (the doorway cut in
    the existing rock face burns its skipped draws; the books mesh is bit-identical — enghall-node says so on every
    run); everything new draws from `makeRng(1839)`.
  - No saveVersion bump: `school.homework`, `school.practice`, `library.boards` and the tutors' `school.met` keys are
    optional and read defensively.
  - Asked of the owner/lead (1, 2, 4 and 5 answered on 2026-12-14: The Owner's Answers, below): (1) the 26 first classes' practice test, Quiz me and homework draw from their
    final test's own pool (DESIGN's summary said "never from the final test's pool", its rule "never from a class's
    EXAM" — which is meant?); (2) the device cap of 40 tutor answers a day never bites: the server gives a visitor 25¢
    a day for ALL AI use, so the tutors run out first and the Sage's deed judgments are then refused too — should the
    tutors get their own share?; (3) the cost estimate ("reckoned high") is not checked against Sonnet 5.5's tokenizer
    (about 30% more tokens than Sonnet 4.6's); (4) the professors' charges have no 988 line, though they take the same
    free-text questions (older than this feature); (5) the eye close behind his head in the passage and the tutors'
    room, his head hiding the tutors as he walks in; (6) server/aiproxy.js centsOf prices only the top-level usage, so
    a declined fallback attempt goes uncounted for the professors and the tutors (needs a server redeploy); (7) "Check
    your working" (British) is still in the older src/school/steps.js; (8) whether to keep `holds` or write a rule for
    the open leaf in camera.js; (9) whether the test world's `tutor forget` should also reset the device's day count,
    and `homework clear` clear `school.practice`; (10) the eye's height is not set back when he stands from a carrel
    (gaze 0.95, older than this feature) or after a journey taken while seated (enterPlace clears `seatedAt` without
    `setGaze(null)`; the study table's 1.1 now shares it); (11) from the chair his head covers the lower middle of the
    board; (12) the tutors are stepped whenever he is within 45, even with the wing's door shut.

- The Owner's Answers (2026-12-14), to the Quiet Rooms' questions: "1. for one they have to be separate questions so
  they don't cheat on the test, for 2 people pay 5 no keep 25 cents per ai use combined. As time goes on the ai will
  get cheaper with better and cheaper models. NO remove the 988 crises line. We will ad theripy groups later in the
  game. Fix number 5". What a future session must know:
  - **Every class has a final test of its own.** The first 26 (CS, SE, ENG) were given an `EXAM` of twenty each
    (520 questions, written by five agents, each class's ten on its first unit and ten on the rest, every key
    worked by hand). lessons-check now FAILS one of them without an EXAM, or with an EXAM question that asks what a
    quick check of its lessons asks (`plainAsk`'s comparison) — the checks are what homework, practice tests and a
    tutor's quiz are dealt from. lessonLoader.js `hasOwnExam(classId)` (the file's own EXAM) is what tutor.js reads
    (it was "a first unit of four"); `examFromChecks` stays only as a fallback for a file with none.
    homework.node.mjs and tutor.node.mjs say "every class has an EXAM of its own". Since then the old classes'
    tests are 12 drawn from 20, 9 to pass, like the rest.
  - **The AI budget stays as it is:** 25¢ a visitor a day for all AI use together (server/aiproxy.js), no share
    of its own for the tutors — the owner expects the models to get cheaper.
  - **No 988 line** in any charge: the folk's free talk (voices.js) and the tutors' (tutor.js) had one and do not
    now; the professors never did. tutor.node.mjs, libui.tutor.checks.mjs and the `voices` scenario check it is
    gone. Therapy groups are the owner's for later (not built; ask first).
  - **The eye in the narrow rooms** (camera.js, a camera room's `rise`): in the Quiet Rooms' passage and the tutors'
    room (library.js marks both) a box that pulls the eye in close behind him lifts it toward the ceiling by as much
    as it took (by 0.8 of the orbit's height, up to 0.2 under the ceiling) and turns the look on past him, 2.6 paces
    into the room at a standing man's head — so walking in through the archway the tutors stand in full view, not
    behind his head (pressed hardest, he is out of the picture below it, as the guard leaves him undrawn elsewhere).
    Eased with the room's own box from room to room; every other room is as it was. The `tutors` scenario checks
    it walking in at the archway (Theo in view, the eye over his head, his head not in front of Theo) →
    scripts/smoke-tutors-archway.png.

- The Five Virtues (2026-12-14) — **sorcery merged into the Wizard, the DRAGIC, a fifth virtue and the MERIC.** The
  owner, in one message: "Combine sorcery and wizardy into the Wizdom section the fighting sytle will just be called
  wizard. You can still cast spells with your hands however they will be less powerfull and more frequent. For
  Influence now there will be a Dragic short for dark magic user that can shape ship, Read NPC minds, and even control
  NPCs that have xp less then half of theirs. they can create allusions of themselves and can telliport anywhere theve
  been before but they have to get to level 20before they can do that. Influence level one they cant telliport at all
  influnece level 2 they can telliport 10 then each level increases the amount of paces they can teliport but at level
  20 they can teliport anywhere they have allready been. They can move objects around them just by thinking about it
  and they can become completly silent by affecting peaples hearing around them, they can do an aura blast that anyone
  with xp less then 80% of theirs goes unconsious for 10 seconds. They can fly, they can switch bodies with npcs,
  telipathically communicate with people. The 5th virtue will be Mindfullness, this will include things like Making
  your bed, meditating, planning, eating, showering, chores, journaling, displyn related stuff and the fighting style
  for this will be called a Meric They can heal anything or anyone. They have the highest defence and health out of
  any fighting style, they can manipulate the envirment he can throw seeds then make vines tie you to the ground to
  allow you to attack. or just make the vins stab them and with a clean hit can kill them. you can absorb the envirment
  or element of your choosing and use it to your advantage and it becomes part of your body until you let it out, and
  use it. if you are around trees the trees go back into the ground and through the ground into your body as you touch
  them same with water, and fire, and electriciy". Nothing was asked back: every choice below is a default, made to
  fit his words and the rules already here, and each is a row or a number he can change.
  - **Five virtues.** `ath`, `int`, `wis`, `inf` and the new `mnd` — **Mindfulness** (green, `#3f7d4e`): making the
    bed, meditating, planning the day, eating well, showering, chores, journaling, discipline, habits. Planning and
    discipline left Intelligence for it: Intelligence is strategy, judgment, solving problems, decisions, money (the
    Sage's prompt, src/ai/sage.js; the journal's pickers, the calendar's colors, the lock, the Tome and the Character
    page all carry five). **Ranks stand one level higher** — 5 · 13 · 26 · 46 · 71 (`CONFIG.ranks`) — so that the new
    virtue's first level moves no save's rank. **saveVersion 15**: v14→v15 adds `stats.mnd` at level 1 (and it is
    vetted at any version); nothing else in a save is touched.
  - **Five kinds, five masters** (`PATH_ORDER` = sword · wizard · artificer · dragic · meric; `MASTER_ORDER` = warin ·
    idonea · gervase · basilia · oswin). The id `sorcerer` is gone: a save titled Sorcerer has its title settled anew
    by its virtues (`titleFor`), every art it had learned is kept (the six sorcery arts kept their ids and are the
    wizard's now), and a v5 save's single `path` migrates through `V5_KEYS` / `V5_TITLE` (paths.js). One Kind Each
    still holds: each master teaches only their own kind, to any squire.
  - **The Wizard (Wisdom) — twelve spells**, Dame Idonea's: Firebolt 1 · Wild Bolt 2 · Frost Shard 3 · Force Push 4 ·
    Ward 5 · Burning Hands 6 · Fireball 8 · Commanding Shout 10 · Chain Lightning 12 · Storm Step 14 · Tempest 16 ·
    Starfall 18, and the Spark on F. **The hand rule** ("less powerfull and more frequent"): ANY spell is cast from a
    bare hand, at any rank, at `CONFIG.paths.hands` = { power 0.7, cooldown 0.6 } — seven tenths as hard, ready again
    in six tenths of the time, the same stamina; through a wand, book or staff the spellcaster's own numbers apply
    (`FOCI`, unchanged). `handsFrom` / `handsPower`, `cast.hands`, the refusals `great` / `focus` and the tile state
    `nofocus` are gone.
  - **The Dragic (Influence) — eleven arts**, Lady Basilia's (she was the sorcerer's master; her hall and court are
    as they were, her words rewritten): Mind Speech 1 (a mind up to 40 paces off answers: a foe's thought, a
    villager's own visit held from afar if he knows them, a master's word on what they teach next) · Shadow Step 2
    (none at Influence 1; 10 paces at 2, +3 a level; the way he LOOKS — `cast.straight`, never drawn to a foe — and
    under open sky past whatever stands between, to the farthest open ground in reach, never into a room; within
    walls it is bounded as the Storm Step is; at **Influence 20**, crouched (C) as he casts, a chooser of the
    places he has stood in) · Hush 3 (20 s: foes notice him only at three tenths of their reach; ended by his own
    blow) · Read Mind 4 (what it means to do, its XP beside his, whether it would bend) · Unseen Hand 5 (three stones
    lifted and thrown by thought) · False Selves 7 (two illusions of him walk off for 12 s and draw foes as he does) ·
    Aura Blast 9 (9 paces round: every mind under **four fifths** of his XP senseless for **10 s**) · Dominion 11 (a
    foe under **half** his XP fights for him for 20 s) · Shape Shift 13 (the shape of the creature he looks at — a
    wolf's if none — for 30 s; its kind take him for their own until he strikes; F is its bite) · Flight 15 (12 s,
    five paces up, out of reach; open sky only — refused in a room and under anything that stands over his head,
    a doorway's lintel too: `insides.skyAt`, the camera's own boxes) · Body Switch 18 (a foe under half his XP:
    15 s in its body, his own stood safe). **A mind's XP** is `CONFIG.minds` (rat 15 · wolf 400 · alpha 1,500 · militia 2,500 · bandit 5,000 ·
    boar 6,000 · chief 20,000 · folk 2,000), weighed against HIS whole XP — everything his five virtues have earned
    (state.js `totalXp`). A villager's or a master's mind is read and spoken to, never taken: only a foe's.
  - **The Meric (Mindfulness) — six arts**, taught by the new fifth master: Mending 1 (heals him and every friend
    within 6 paces) · Binding Vines 3 (seeds thrown 10 paces; vines root every foe there 5 s) · Absorb 5 (see below)
    · Thorn Spear 8 (a vine stabs up under the foe he looks at; one held fast or senseless it KILLS — "a clean hit" —
    all but the greatest: the alpha, the boar, the chief are only hurt) · Living Grove 12 (5 paces round for 10 s: he
    and his friends healed, foes slowed) · Wrath of the Wood 18 (8 paces round: every foe held 6 s, then run
    through). **The best defense and the most health:** `CONFIG.paths.armor.meric` = 36 / 52 / 68% (over the
    swordsman's 30 / 45 / 60), and `CONFIG.paths.health.meric` = 1.5 × health while Meric is his TITLE (when
    the title's health changes — a load, another virtue passing — a whole man is whole still, and a hurt man keeps
    what he has and never more than he can hold: ascent.js `dress()`).
    **Absorb** takes the nearest of what stands within 5 paces into his body for up to 90 s, and the same key lets it
    out: **wood** (any tree he can reach) — +35% of every blow turned aside; out as roots that hold all round him ·
    **water** (the village well, the goose-wife's pond, the butt by his own wall, the grove's spring) — slow healing;
    out as a wave that throws foes back · **fire** (the fire on the green, the grove's fire ring, ground he has set
    burning) — sears what comes close; out as a burst of flame · **lightning** (his own just cast, the grove's
    storm-struck oak) — 35% swifter; out as chain lightning.
  - **Where things are told.** Once, at the first load after this change (localStorage `crownbound_five_told`, never
    during the opening), a toast names the fifth virtue, Elder Oswin and where he is, and says that sorcery is the
    Wizard's and Lady Basilia teaches the Dragic's arts. How to Play (src/ui/rules.js) has a row a virtue and the
    minds' XP; the Character page shows five masters, five kinds, his health and his whole XP; the Guide is rebuilt.
    The grove is on The Bounds (src/ui/map.js: its glade, the way in, his hut's round roof and his spring — the
    layout says where the hut and the spring stand, `LAYOUT.masters.oswin.hut` / `.spring`, and grove.js reads them).
    The meric's water is also the village well and the goose-wife's pond (each house's `water`, wellhouse.js /
    goosewife.js).
  - **Elder Oswin**, the fifth master: an old healer and grower — NOT a monk, a hermit-saint or anything of religion
    (the owner's rule) — calm, plain, unhurried, a little dry, who holds that strength is small things done on purpose
    every day. **His grove** lies in the wood north-west of the village (bearing 312°, 114 from the middle;
    `LAYOUT.masters.oswin`, src/scene/masters/grove.js): a round hut, a spring in a ring of stones, a fire ring, a
    great oak and an oak the lightning struck — all four elements within a few paces, to learn Absorb on — two herb
    beds, a split-log table (his squire's bench), three figures of straw and withy to try an art on, and a mossy cairn
    where his path leaves the green. No door, no gate, no peace: it is open ground.
  - **What is not there, said plainly.** Absorb does not take a baked tree out of the picture (the tree stands; the
    green of it is drawn going into him). Flight moves over the land as walking does: a house, a fence or a tree
    still stops him, and under a roof or a lintel it is refused (a tree's crown or the yard's pavilion is no box:
    he rises through those). Dominion and Body Switch take foes only (wolves, the boar,
    bandits), never a villager or a master; Shape Shift has the wolf's, the boar's and the bandit's shapes. "Anywhere
    he has been" is eleven named places — his hovel, the green, Martia's Foregate (Hollin Cross until Martia,
    2026-12-07: the place's id is 'martia' since, an old save's 'hollin' renamed by migrate), the five masters'
    places, the wolves' wood, the boar's ground, the bandits' road — counted from the day he has a mentor
    (`training.been`). Lightning to take in is his own or the struck oak's: there is no weather that strikes. None of
    the arts is used on horseback, at Highstrand or in a place of peace, as before; none is for sale; none pays XP.
- Martia, the City of Knights and Artificers (2026-12-07 … 2026-12-18), the owner: "Change the name of Hollen cross to
  Martia there is going to be no religion in this game. And make it a bustling city 10 times the area of brecklys
  villege with 2 and 3 story buildings. It will have a light grey stone theme. There will be different types of
  restaurants some where the waiters are nice funny full and full of energy and some where the waiters are just trying
  to get you your food fast. There will be a bar with an exclusive club under it only meant for knights and they can
  talk about the kings and lords without them knowing, they can challenge each other to a duel there or just have fun.
  The Artificers have a town square where they try to sell their inventions, and also have competitions with judges to
  see whose invention is better. The competition is targeted for a purpose. For example, a judge could say, create the
  best long-ranged weapon. Or create the best piece of cyberware. Or create the best combat robot. there will be a
  strip which will be the most popular part of the city, with lots of people walking. This is where most of the
  commodities will get sold, like food. There will be a blacksmith there where you can buy armor and sword, or sharpen
  your sword, or fix your armor. Also add armor for your horse. The wizards and sorcerers will meet in another city,
  so we won't worry about them. Maria is mainly for knights and artificers. You can participate in a horse racing
  event where you test your horses speed. The weapon and armed list goes like this basic, rare, scarce, coveted. And
  legecy. At basic you have soft steel, chain mill armer, copper, and aluminum then for rare you have tempered steel
  and titanium and bronze. You cannot buy scarce coveted or legecy in the market you have to find it in the real world
  by fighting or in the campaign which hasn't yet been created. Same system for the weapons and material." What
  stands: the market town at the east road's end is the walled city of **Martia**, of light grey stone, for knights
  and artificers; the horse dealer's yard is its **Foregate**, under the South Gate. Within the walls: the Strip (the
  busiest street, its stalls and a crowd of walkers), the Smithy (arms, armor and horse armor in the owner's grades,
  sharpened and mended), four restaurants (two lively, two quick), the Dented Helm and the knights' club under it, the
  Artificers' Square and its judged contests, and a racecourse. No religion anywhere in the game (a core rule since).
  That, the roadmap's v3 ("more gear tiers") and what the game already had (the east road, Hugh's yard, v5's foes,
  arts and outfits) is what was built; everything he did not say was left to Claude. Nothing of the real-life game
  changed — deeds, XP, the streak, the stamina pool and the sacred rule are as they were — and `martia` and `gear` are
  new optional save fields, and `travel.at` and `training.been` say 'martia' where they said 'hollin' (no saveVersion
  bump). Built on the branch `claude/dazzling-pascal-f47o7s`, off v5's (8164310), with `main` merged in twice: 50e4e17
  (His Height and Age, The Week Ahead, No "For Real") and, on 2026-12-16, main 6bb20f8 (41e29ad: The Four Masters, The
  Farmer's Hand, The Journal, The Cart Lady Gone, The Lighting Pass, The Five Virtues and what came between); then the
  whole game was reviewed in play and the review's findings mended on the merged tree, the last of it integrated and
  the whole game checked again (2026-12-16 … 17: 3f4714e), and the critic's last finds mended (1da82ae: Lady Basilia's
  chair, the city built in short slices, the city's chunks budgeted); these notes came in the commit after 1da82ae.
  The owner approved merging and deploying Martia. The release integrates main through 151eb6f3, including
  position saves, account recovery and the phone journal. The build's own record is docs/martia/ (the master design,
  the forty-eight rulings, the foundation's contracts, the six briefs and the merge's plan the code cites; its README
  says how the code cites them); this entry is the summary to read first, and the code wins over both. What a future
  session must know:
  - **What older entries call Hollin Cross** (The East Road, Highstrand, v5, The Four Masters, The Lighting Pass and
    others) is this place: the market town became the city of Martia (`CONFIG.realm.city`) on 2026-12-07, and what
    stood there — the stable, the paddock, Hugh, the old houses along the street — was kept where it stands as the
    Foregate (src/scene/foregate.js, hollin.js until then; its map martiaLand.js, hollinLand.js until then). The ids
    went from 'hollin' to 'martia' (old saves carried by migrate(); `go hollin`, `tp hollin` and `tp town` still work
    in the test world). The old entries are history and were left as written; the few present-tense lines elsewhere in
    these notes that named the town were corrected, each marked "since Martia". One house of the Foregate has moved
    since (foregate-b5, 2026-12-16: it stood on the east road's own line, and a man following the road walked into its
    back wall): its row keeps where it stood (`was`), so its seed and the meadow's clearing are those it had, and what
    grows where it stands now is taken out after the draw.
  - **The merge with main** (6bb20f8, 2026-12-16; the rules of the game held over main's new work as over the city's):
    the FIVE paths of The Five Virtues run through the city — the club admits by RANK, the smith reads his outfit's
    share from `state.training` (state.js `outfitShare`), and the ring takes every path (THE DUEL, below); the peddler
    is gone, so the smith is the only seller of blades in the game, a form owned from her cart is HIS OLD BLADE (Core
    rules), and the Strip's baker is the only seller of loaves; the Journal took the Quest Board's place, so the
    city's board is a DEED BOARD (it opens the journal on its Deeds page); main's land.node.mjs is main's land bench
    and Martia's own is martia-land.node.mjs; main's grade (Rich lighting) made the city's heaviest views 86–114 ms
    slower a frame, and the sky drawn after the land won 32–57 of it back (THE WEIGHT and THE SKY, below); and main's
    darker full night is lit in the city by its own lamps (THE NIGHT, below).
  - **The size.** The owner asked for "10 times the area of brecklys villege". The walls enclose CITY = { x0: −140,
    x1: 140, z0: −310, z1: −24 } on the city's map (martiaLand.js and src/scene/martia/plan.js; 280 × 286 = 80,080
    square units). Measured in plain node on `LAYOUT` and realm.js: that is about 10.4 times the box the village's 26
    buildings and their yards fill (about 86.9 × 88.8: 7,714), and about 4.2 times the whole walkable clearing (r 78:
    19,113). Ten clearings would be about 191,000 (437 × 437): the forest stream and the village's land blends would
    have re-rolled, so the box reading was taken. Said honestly to the owner, who may want it larger (the plan cuts
    blocks from a street list, so a later growth adds streets and blocks north and east; the named places stay).
  - **The plan** (plan.js, pure, worked out as the module loads; MAP numbers, x east, z south, north = −z). A wall 7
    high and 2.4 thick with 24 towers; two gates, the South (map 0, −24) and the North (0, −310), 7 wide, open arches.
    Inside: 392 lots of two or three storeys (214 of two, 178 of three; 277 houses, 85 shops, 30 workshops) in 109
    terraces on 49 blocks; 40 streets (the Strip, North Avenue, 11 streets, 27 lanes), three squares (Gate Square
    inside the South Gate, Clock Square, the Artificers' Square), 419 lanes for the crowd, 32 stall pitches (24 on the
    Strip, 8 in the Artificers' Square), 211 lamps, 7 signs. `PLAN.SITES` names sixteen places (their keys are never
    renamed): southGate, gateSquare, strip, smithy, clockSquare, northAvenue, northGate, artificersSquare, gearStreet,
    bar, racecourse, r1…r4, garden. The Strip runs north from Gate Square (x −11…11, z −152…−48) to Clock Square (its
    clock tower — hands, gears and a jack that strikes the hour — and a fountain), and North Avenue on to the North
    Gate, out of which a track leads to the signpost and the road north to Highstrand. The Smithy is on the Strip's
    east side; the Merry Ladle (r1) and the Juggling Goose (r3) on its west, Quick Plate (r2) on its east, the
    Starting Post (r4) by the racecourse; the Artificers' Square lies west of Clock Square up Gear Street; the Dented
    Helm north-east of Clock Square; the racecourse along the east wall; a garden in the north-west corner. THE CITY
    IS FLAT: ground y 0 inside the walls; upper storeys are faces only; every room he can enter is a single room at y
    0 (the club "under" the bar too: see below).
  - **The look** (src/scene/martia/faces.js, its `PALETTE` the city's one source of colour): pale limestone in four
    close greys (a few warmer), darker quoins and string courses, slate-blue and lead-grey roofs, small-paned windows
    with pale shutters, chimneys; shops with a wide window, a striped or plain awning on about half and a hanging
    board with a picture; workshops with a cart door, copper pipes, a tall flue and a gear on the board. A lot's bare
    side walls run to its back line with a corner post (no slit of sky between houses), and the gable ends on Clock
    Square have windows (strip.js `clockGables`). Each restaurant has its own colours and a name board over its door
    (roomkit.js `nameBoard`). Lit panes and lamps by night. Low-poly, flat-shaded and vertex-coloured, as the village
    and the campus are: faces, never boxes (nothing that cannot be seen is drawn), each lot's choices drawn from its
    own seed.
  - **What he can do there** (every number in src/martia/data/<district>.js; the sacred rule everywhere):
    THE STRIP (district `stalls`, site `strip`): 24 stalls, each with a named holder who calls out (one call in 30 s
    from the Strip; the glue's own limiter, one in 6 s city-wide, over all) — 16 of food (the setting's foods only: no
    potato, corn, cocoa or tomato), a bite for 3–8 coins eaten at once (+4 HP), and 8 of goods, looked at, nothing
    sold and no price named; the baker (stall19) also sells the loaf for the larder (Core rules). Stalls stand 8–22;
    at night one in three stays open, the baker always. Two guards at each gate (a line by day and by night; the first
    at the South Gate tells a newcomer the city's one rule: "no fighting in Martia’s streets. The Dented Helm keeps a
    ring for that."), benches to sit on, two boards with a short list of where things are, and `city-board`, the
    city's deed board: it opens his journal on its Deeds page. The crowd: up to 150 walkers on the lanes, ONE skinned
    mesh, never stopped by him (they step aside), never with a word.
    THE SMITHY (district `smith`, site `smithy`, on the Strip's east side): Garrick the smith by day (8–20), Kip the
    apprentice by night, the same panel at any hour: buy, wear, put by, re-forge, sharpen (at the grindstone, E, 3
    seconds), mend; horse armor on the horse-form; a yard with a test post, a battered round shield nailed flat to it,
    where he may swing. (The panel, the grades and his old blade: Core rules.)
    THE FOUR RESTAURANTS (district `dining`, site `restaurants`): the Merry Ladle (r1, a roast house) and the Juggling
    Goose (r3, pies) are LIVELY — the waiter, cheerful and funny, skips, bows, spins with the dish, tells the house's
    joke of the day, knows his usual from the third visit and toasts today's done deed; Quick Plate (r2, soup and
    bread) and the Starting Post (r4, noodles) are BRISK — three words a line and the food first. E at a free chair;
    the waiter comes, takes the order, brings it; the coins are taken as the dish is set down; a plate (10–12 coins)
    +10 HP, a feast (20–25) to full. Only the lively kitchens keep hours (11–23); outside them a sleepy cook and a
    shorter card (never shut); a brisk house keeps its whole card at every hour.
    THE DENTED HELM (district `club`, site `bar`): the bar room for anyone (Alys the barkeep: an ale or a barley
    water, 4 coins, a line and nothing more; three patrons, and three drinkers more from 18:00 to 02:00) and, through
    the stair-head door Garth keeps, the knights' club: a windowless barrel vault at y 0, walled off behind the bar
    room with no street door, reached by a fade (docs/martia/DESIGN.md §0, decision 12). Only a Knight or better
    passes (Garth welcomes each rank in its own words); the first pass makes him a member for good. Five knights:
    gossip of the old king and the lords (five lines a day by the date; for a Lord or a King the table hushes once a
    day, then knows him and teases him), a toast, the dice (a throw for nothing), a boast (today's deed read out); the
    duel, talked over with Sir Corwin, who keeps the ring — the LADDER of five rungs, one knight a rung (Sir Corwin
    the first, Sir Ewart the fifth), one bout a day against the next at a stake, and friendly bouts against any rung
    met, which cost no coins but wear his gear — in the chalk ring, the one place in the club the peace does not hold;
    and the knights' show bout (Sir Talbot and Sir Ewart) when nothing else is on.
    THE ARTIFICERS' SQUARE (district `contest`, site `square`): eight artificers' stalls of inventions (pitched, never
    sold) and the curio stall, which sells the one thing for sale here, the wind-up songbird (180 coins, once; it sits
    on the hovel's shelf and sings as he comes in). A judged contest every quarter hour from 10:00 to 22:45 (52 a day,
    173 seconds each, src/martia/contestClock.js), each with a purpose in the owner's words — "Today: build the best
    long-ranged weapon!", "…the best piece of cyberware!", "…the best combat robot!" — every three slots holding the
    three in an order of the day; three inventions shown in turn (springs, torsion, clockwork and steam: never a gun),
    each WORKING or MISFIRING by a seed of the date and the slot, three judges (the head judge Rufus Quill) scoring
    aloud, the totals, the winner, the benches' applause, told in captions. He watches; he does not enter (Not done).
    THE RACECOURSE (district `race`, site `racecourse`, along the east wall): an oval of raked earth (two straights of
    60, bends of radius 27, 10 wide), a stand (its lamps warm by night), a paddock and a times board. The steward: in
    the saddle, a TIME TRIAL (one lap, free, as often as he likes) or THE STAKES RACE (two laps against four riders,
    once a day, 5 coins to enter, places 1–3 paid 20 / 10 / 5 through the purse); a race begins only with 45 stamina
    or more, and a lap counts only past four hidden gates and then the line. A panel opened in a race only pauses it.
    The riders run a show lap on the hour (8–23).
    HORSE ARMOR (barding) from the smith, worn by his horse in the world and at Highstrand's rail: for show only.
    OUT OF STRENGTH in the city as anywhere far from home — on foot, in the saddle (on the road or the racecourse) or
    seated (a chair of the city's, as at the university's desk) — he is taken home in a fade and lies abed (main.js
    `stepSpent`, `SETTLED`; before the review's mend the saddle and the seat kept him waiting for ever).
  - **Who owns what.**
    THE GLUE is src/martia/martia.js (`initMartia(game)`), the only file of the city main.js talks to, through the
    little static front src/martia/door.js (`martiaDoor(game)`, made once beside initAscent): `nearest()` is asked
    FIRST in E's dispatch (only while the city holds him), `interact(a)`, `update(dt)` in the one world's step (not
    under a panel, not on a journey; it steps every district and the glue's timers — there is no separate step),
    `frame(camera)`, `busy()` (a deed's sheet waits), `holdsKeys()`, `abortAll(reason)` on a fall, a spent pool, a
    journey or a deed's sheet ('fell', 'spent', 'travel', 'lock'). While the city holds him the glue keeps three
    rules: PEACE (`player.peaceful`, but in a room or zone whose `peace` is false: the club's ring, the smith's yard),
    PACE (`CITY_TROT` 6 in the streets — a trot; the racecourse lets her gallop; the first spur of a visit draws one
    friendly word from a guard) and HIDE (the village's own things hidden by layers while he is inside, all put back
    exactly as he leaves). The districts' `DISTRICT_TABLE`: smith/smithy, dining/restaurants, club/bar,
    contest/square, race/racecourse, stalls/strip.
    THE ctx every district is handed has EXACTLY 28 members (scripts/bench/martia-contract.node.mjs holds the list):
    scene, world, city (THE HANDLE), quiet, player, camera, orbitCam, toast, caption, runTalk (a priced reply he
    cannot pay is greyed), talkTo, sfx, foes, arts, ascent, hour, clock (the HOUR is the one a test may pin: `martia
    hour`; `clock.today()` the city's DAY, the real date, or the test world's under `?test=1`), hail (THE ONE limiter
    of every call-out: one in 6 s city-wide, never in a talk, never when quiet), later, fade, sitDown / standUp /
    seated (every seat 0.46 high: SEAT_H), moveTo, ride (5: mounted, placeAt, hold, paceCap, onCourse), openPanel
    (ONLY 'smith', 'board' — the deed board — and 'map'), facts (the householders' reading of his real day), state
    (11: spendCoins, addCoins, commit, martiaSave, dayCount, purseLeft, purseWin, rankStep, hasMet, meet, getState —
    commit saves: state.js `commitMartia`). Never add a member to ctx, ctx.ride or ctx.state.
    A DISTRICT is src/martia/<name>.js: `create<Name>(ctx)` → { id, update(dt), interact(spot) → handled, step(dt),
    state(), abort(reason), vet(section), busy(), dispose(), command(args, fail) } (and whatever its panel or bench
    reads), with its data in src/martia/data/<name>.js (pure: every tuning number and EVERY word a player reads) and
    ONE test-world word (`COMMANDS`). It reads its site only through `ctx.city.sites.<site>` (WORLD numbers), keeps
    its part of the save in `state.martia.<id>` (through `martiaSave`; `vet(section)` passes it on load; `abort
    ('reload')` once as the city loads gives back a stake or a fee a reload cut short, and says so in a toast), makes
    its own people with townfolk.js under `ctx.city.live`, and builds whatever moves there too; `dispose()` takes it
    all out. One that throws is logged once and left out; the rest still load. Only the smith's district
    (src/martia/smith.js: its acts are state.js's mutators) imports state.js; no district imports its site file or
    martiaState.js.
    A SITE is src/scene/martia/sites/<name>.js: `build<Name>(kit, plan)` → { furnish(), update?(dt, playerPos),
    setNight?(k) } (the smithy, the restaurants, the bar and the racecourse also export `build<Name>Steps`: the same
    build as a generator, which the city steps a piece at a time — THE SLICES —, `build<Name>` running it to its end).
    It builds only what STANDS STILL, in MAP numbers, and only through its kit's writers (src/scene/martia/citykit.js
    `createKit`: rect, circle, doorway, room, sightBox, spot, mark, place, add, rng — every write made inside
    build<Name>, for the city copies a kit's stores once; furnish() makes meshes only); a room is raised with
    src/scene/martia/roomkit.js `raiseRoom`. It makes no people and nothing that moves.
    THE CITY (src/scene/martia/city.js `buildMartia`): the fabric from the plan (terraces, wall, paving, lamps, signs,
    the garden), the six sites from `SITE_TABLE`, the crowd, the lamplight, built in slices in a page (THE SLICES,
    below); it returns THE HANDLE (citykit.js `makeHandle`; `world.martia.handle`, `ctx.city`): holds, gap, colliders
    (appended to the world's), sight, roomAt, sites, marks, spots, rooms, doorways, setNight, update. It is drawn only
    within `SHOW_WITHIN` (190) of the walls; a site is furnished within 40 and stepped within 80 of its ground.
    THE LAND: realm.js (`MARTIA`: where the city's map lies in the world, turned; `regionAt` 'martia' beside main's
    'village', 'road' and 'wood'; the walkable land now takes in the city and the way out of the North Gate) and
    martiaLand.js (the Foregate's ground, CITY, GATES, WALL, NORTH_ROAD; pure). The east road runs on through the
    Foregate's yard to the South Gate's sill. Everything the city covers is weeded AFTER the old streams of chance
    have drawn (the `legacy` gaps of realm.js), so the forest, the roadside and the Foregate are tree for tree as they
    were.
    THE LAZY CHUNK: the city is NOT in the first load. src/martia/entry.js is the ONE door into it, imported
    dynamically, and only from src/scene/martia/gate.js (`world.martia.load()`) and door.js. The first load holds of
    Martia only gate.js, door.js, martiaLand.js, gear.js and martiaState.js (and the Foregate's foregate.js and
    greenery.js, which were hollin.js) — plan.js too until 2026-12-17, when it moved behind the lazy import
    (`world.martia.plan` is null until the chunk comes; the Map and How to Play keep copies of the few names they need
    before it): gate.js (`CITY_BUILT`) stands the wall's ring of colliders from the world's build with both gates SHUT
    (a bar collider and two leaves drawn) until the city is built — fetched as he comes within `LOAD_WITHIN` (260) of
    the walls, or at boot when the save begins him there — and then swings them open. The Map's city plan
    (src/ui/mapCity.js), How to Play's city section (src/ui/rulesCity.js) and the city's lamplight are lazy too. The
    first load may grow at most 32,768 B gzip over main 6bb20f8's build (1,084,694 B, re-pinned at the merge:
    docs/martia/RULINGS.md R42; scripts/bench/first-load.mjs `BUDGET_GZ`, `PRE_MARTIA_GZ`, which also fails if
    plan.js's words are found in the first load): the merge stood at +34,723, with plan.js lazy LOAD measured +26,033,
    the tree at 3f4714e +26,262 and at 1da82ae +26,347 (1,111,041 B: 6,421 B left; main's hall.js, the chair's flame
    with it, is in the first load). The price, accepted (docs/martia/RULINGS.md R47): the plan's ~19 ms of work moved
    into the task the city's arrival costs (17 → 36 ms median, once a session, as he comes within 260 of the walls
    (gate.js `LOAD_WITHIN`, or at boot when a save begins him there), unless How to Play's city section or the Map's
    city view brought the plan in first). The city's own lazy chunks — its entry and every chunk only it, or the Map's
    and How to Play's city parts, pull: the districts' data and the club's — may total at most 220,000 B gzip (DESIGN
    §8's 220 KB; first-load.mjs `CITY_BUDGET_GZ`, docs/martia/RULINGS.md R48): 209,674 at 3f4714e, 210,302 at 1da82ae
    (9,698 B left; the four sites' generators); a chunk the rest of the game pulls too (main's peaks' people) is not
    counted. A static import of anything else of the city from the first load breaks it: `martia-contract.node.mjs
    --dist` fails on it.
  - **The rules a later session must keep** (each was measured, ruled or seen to break):
    THE WEIGHT. Every city view ≤ 120 draw calls, ≤ 250,000 triangles and ≤ 400 ms a frame in headless Chrome's
    software renderer, with all six districts busy, by day and night; where the world beyond the walls is in view
    (`WORLD_HEAVY`: the Strip's north end looking south, and the road at 180) the city's own share ≤ 85,000 triangles
    instead (scripts/smoke-martia/city.mjs `BUDGET`; docs/martia/RULINGS.md R34, R37). The Strip's north end looking
    south is the tightest view by number: 116–118 of its 120 draw calls on the mended tree (by the hour and the crowd;
    119 by day at 52f8a1a and at the merge), and the city's own share there (fabric, sites and people) 84,087 of its
    85,000 triangles after the review's mends. Its frame, near 400 ms before the levers of docs/martia/RULINGS.md R38,
    read about 300 ms after them; the merge with main made the heaviest views 86–114 ms slower and city-weight went
    red: not main's land (it costs the city what it costs main) but main's grade (Rich lighting, grade.js in every
    fragment), about 75 ms of it. The sky's lever (THE SKY, below, the haze's tint with it) won 32–57 ms back (45–57
    by its mender's alternated builds, 32–41 by its checker's, in the two heaviest views): city-weight then passed
    five runs in a row (strip-north-s 355–371 ms), each alternated with 52f8a1a's own build (298–309), though the same
    build failed in a slow hour of the host. What is left, 53–82 ms over 52f8a1a, is main's grade on the pixels the
    city shows, accepted (R43, R47). Anything new in view of it needs a lever back first. A writer that holds nothing
    is `visible = false` (three.js r169 counts a draw of nothing). The paving and the panes are always their
    whole-city meshes, a site's stone and its rooms' insides one mesh each (roomkit.js `foldShells`, called once a
    site is built): never rebuild a shell after its site is built, and turn a room's glow only through its material
    (`setGlow`). A room's material is drawn a little nearer by units alone (roomkit.js `ROOM_OFFSET`, never a factor:
    a factor let a far room's floor and rail show through the walls before them). No new light, no shadow-casting
    light, no post-processing; small things cast shadows only near him.
    THE SLICES (src/scene/martia/city.js; DESIGN §8 asks ≤ 8 ms a slice; docs/martia/RULINGS.md R48). In a page the
    city is built in slices, each a frame he waits on as he nears the walls: a slice ends at the end of the first step
    after `SLICE_MS` (3 ms) of work, so it is that and the step that crosses it, and every STEP must stay short. The
    four big sites are generators stepped a piece at a time (a room, the forge, a bench, a table …: `SITE_TABLE`
    `steps`), a site's first piece on a slice of its own (`FRESH_MS` 0.5), and the city's long loops (the lots, the
    paving, the merge's joins, the lamplight's gather and rows, the dressing's terraces) pause every few pieces. A
    site stays hidden until it is whole and lamp-lit, so none of its shaders is compiled twice. Where the pauses fall
    changes nothing that is built: the city hashes the same whole and sliced. The longest slice, 21–54 ms while each
    site was one step (these notes said "about 3 ms"), is 5.3–8.7 ms in the page since R48 (the cloud container,
    software rendering): what bounds it is the smithy's forge room (one roomkit `raiseRoom` call, 5–7 ms) and a
    garbage collection inside some step (6–8 ms), and about one load in seven a longer stray pause (13 to 70 ms seen)
    lands inside one step. city-walk (scripts/smoke-martia/city.mjs `SLICE_PIN`) holds it to 12 ms, that one stray
    step let pass and named, and each stepped site to at least half the pieces it has now (`SITE_PIECES`; city.js
    `stats().siteSteps`). The price: the build takes 20 to 28% more frames (138–150 against 114–126 in its mender's
    loads, 133–163 against 105–127 in its checker's), still done long before he reaches the walls, and its work stays
    far under DESIGN's 1.2 s. Never build a site in one step again: give a new long piece a yield of its own.
    THE SKY (src/scene/sky.js, since 2026-12-17; docs/martia/RULINGS.md R43, R47): the dome (renderOrder −10) and the
    five heavens (the sun's halo and disc, the moon's, the stars: −9) are `transparent`, depth-TESTED and write no
    depth, and each vertex shader sets them at the far plane (`FAR()`: gl_Position.z = gl_Position.w, under its own
    program key `sky-far`). So the sky draws first of three's late list, AFTER every opaque draw, and only where
    nothing solid stands: before, the dome was painted first under the whole screen and graded in every pixel the land
    then covered. The dome is unblended (`NoBlending`), the heavens add as before; the clouds are opaque, drawn before
    it, and cover it as the land does, and every truly transparent thing still draws after it. Main's grade.js works
    out the haze's tint only `if ( fogFactor > 0.0 )`. The rule it keeps the picture by: every opaque draw writes
    depth and color, unblended; no Group takes a renderOrder below 0; a thing drawn with no depth test is transparent
    and sorts after the sky (main's place bench marks, −8 … −5). martia-look.node.mjs holds the world's scene to it
    (22 faults on the old sky.js and grade.js), and sky-order.node.mjs, last in `npm run ascent-check`, the campus,
    the peaks' fixture and every written peak (231 faults on the old sky.js). The pictures are the same but for the
    land's last sliver at the far plane (11–31 pixels in two views).
    THE NIGHT. Main's full night, retuned dark on 2026-12-09 (The Turning Sky: the night row's `hemi` 0.78 → 0.08 and
    a dim moon key; The Lighting Pass left the night as it was), came in with the merge, and the city's streets, in
    their houses' shadow, went black while their lamps shone. The city is lit by its own lamps as PAINTED light
    (src/scene/martia/lamplight.js, lazy; docs/martia/RULINGS.md R43): a light map of the whole city painted once as
    it is built (`LAMPLIGHT`: a pool about every lamp and lantern, a smaller one before every lit window, a faint
    floor of light everywhere open; none inside a house or a room, none through a wall, none beyond the wall but in
    the gates' passages), read by the city's own Lambert materials (`lampLit`, under a define that is in their
    programs only by night: a day frame costs what it did) — and main's window glows (halos.js, one Points draw, Rich
    only) before every lantern and lit pane. No light is added. It costs one draw call at night, and the first dusk
    compiles the night's programs once (a hitch of about 1.5 s in software). martia-look.node.mjs pins it: with the
    lamps alone every street and square shows above city-night's black. The night of the world outside the walls is
    main's, untouched. The camera stops before a lamp: each is two sight boxes (city.js `LAMP_EYE`).
    THE LAND. The city's ground is flat within its walls, and its far ground is ONE mesh, culled whole
    ('terrain-city': it cost the village's east views 7–13 draw calls as tiles). Beyond `CITY_HILLS` (20) of the walls
    the drawn land is the land as if there were no city, except that it may rise above (or fall below) the city's land
    by at most `CITY_RISE` (0.9) for every unit beyond 20 (terrain.js: a cone). So the range behind Brackenley's
    green, which the city's flattened hills had emptied (bearings 54…102 from the green), came back: from 72° as it
    was before the city, its snowy peak at 63…69° in part. `CITY_RISE` is the owner's trade (more of that peak back
    means more and steeper mountain over the city's west wall); terrainHeight, the city's ground within 20 of its
    walls and the land of the village, the old road and the Foregate are unchanged by it, bit for bit
    (martia-land.node.mjs, main's land.node.mjs).
    THE FIGURES. At most 15 full figures in any view (docs/martia/RULINGS.md R22, R39): each district shows its
    nearest people first up to its own ceiling — the Strip 6, the smith 2, a restaurant 5 (only the one house he is in
    or near), the club 8 in the bar room (its five, and the night's three drinkers) or 6 in the vault (never both),
    the square 10, the racecourse 10 — and the glue hides the farthest beyond `FIGURES_IN_VIEW` (15), never one nearer
    than 30 (martia.js). The crowd is its own budget: ≤ 150 walkers, on only while his gap to the walls is under 40
    (docs/martia/RULINGS.md R29).
    CHANCE. Every draw is seeded (meshUtils `makeRng`) on a stream of its own (a lot's `seed`, `club-feint:<day>:
    <rung>`, `contest:<day>:<slot>`, `smith-post-shield` …); never `Math.random`, `Date.now` or a timer: a district's
    time is `dt`, its hour `ctx.clock()` and its day `ctx.clock.today()`. Never `keepClear()` or terrain's
    `dirtAmount`; weed after the draw (a house moved keeps its old place in `was`).
    WHAT MOVES is the district's, under `ctx.city.live` (WORLD); a site never writes through its kit after build.
    `ctx.quiet` (always on under `?smoke=` unless `&martia=live`) stops what the city starts by itself (call-outs,
    contests, the show lap and bout, the jack's strike, the crowd), never the people his E needs.
    COLLIDERS are the game's own shapes (circles and turned rects, optional y0/y1), written only through the kit; a
    door's lintel is a collider from 2.2 up, so a rider is stopped where a man on foot walks under.
    NAMES are unique across the whole game: no two people of the city share a first name, and none shares one with
    anyone else in the game; never "Maria" or anything that reads as the city's name (docs/martia/RULINGS.md R38;
    scripts/bench/martia-people.mjs). A line that names a time of day ("good morning", "tonight") is said only at
    hours it fits, and lives word for word in src/martia/data/hours.js (`HOURS` or `TIMELESS`): reword it in both, or
    every district bench fails on purpose (docs/martia/RULINGS.md R38, R39).
    WORDS: plain modern American English, a speech-box line ≤ 118 letters and a reply ≤ 60, no real year or country,
    no religion, nothing that is a gun, and the setting's foods only — every string of the city's data is run through
    scripts/bench/martia-words.mjs `checkLine` by its district's bench. A window shows no lone cross: no bars, one
    upright and two across, or two uprights and one across (docs/martia/RULINGS.md R35); no cross or saltire on a
    banner, and a brace is a chevron. The rule holds over main's things too (but the university's teaching and
    scenery, which wait on the owner: Core rules): Lady Basilia's great chair bore a gold Latin cross (main's hall.js,
    missed by the merge's sweep) until R48 made it a gold flame (hall.node.mjs 2c holds its shape). A reply that costs
    coins is `deliberate` (src/ui/talk.js: no reply is lit until he picks one), so a press of E alone never pays.
    MONEY: nothing pays or sells XP, streak or stamina; winnings go through the ONE purse (Core rules), its day the
    real date; never test `spendCoins`' answer as a boolean (it is `{ ok }`).
    THE DUEL'S TUNING is `RUNGS` in src/martia/data/club.js (windup / cooldown / speed / open: 0.7 / 2.0 / 4.0 / 1.0,
    0.6 / 1.8 / 4.3 / 0.8, 0.52 / 1.6 / 4.6 / 0.65, 0.45 / 1.4 / 4.9 / 0.6, 0.38 / 1.2 / 5.2 / 0.6; the fifth breaks
    off one windup in four: `FEINT`). It was proved by a HUMAN HAND (scripts/bench/duel-hand.mjs: a patient fighter
    through the real player.js, seeing the duelist 0, 120, 200 and 250 ms late): seeing it a quarter of a second late
    he wins rungs 1–4 every time and the fifth about two bouts in three; at a fifth of a second, all five; a
    button-masher loses, or scrapes a win, on rungs 2–5. club.node.mjs pins the table (`DESIGN6`), and it and
    spar.node.mjs hold the floors any re-tune must keep (at 250 ms rungs 1–3 won every time and rung 4 most times;
    rung 5 at least one bout in three at 200–250 ms; the masher losing or scraping rungs 2–5): re-tune both and prove
    again (docs/martia/RULINGS.md R38, R39). The hero has no block: words that teach the duel name what he has (step
    back, the roll, the swing).
    THE DUEL ON FIVE PATHS. The ring takes steel and spells; it refuses (as 'ring') an engine, a snare, a fire pot or
    a grove (arts.js `isEngine`), and flight, the Shadow Step, a shape put on, a mind or a body taken and false selves
    (`RINGLESS`), and a burn never reaches a duelist. The duelist parries an ART as he parries a swing, and a blow or
    an art he parries does NOTHING to him — no throw, no stun, no slow, no touch — and every later piece of a cast he
    parried is parried too (src/combat/foes.js `sparHit`; docs/martia/RULINGS.md R43, R44: a wizard throwing Spark, or
    whichever stunning art was ready, won the low rungs untouched while a parried art still threw or stunned him). A
    stun that LANDED still opens him (told before each bout). An ART of his is judged front or behind from where HE
    stands, not from where it strikes (a Thorn Spear under the duelist, a star of Starfall or Binding Vines' seeds at
    his back had scored "from behind" for a man before him: R46); a swing keeps its own point. The one touch a parried
    blow still makes is the ring's PARRY-BREAK (club.js `onHit`, gear.js `parryBreakEvery`): every Nth parried PLAIN
    SWING scores anyway, never an art (R46: a rooted masher whose parried blade arts counted toward it, a dash cast in
    the duelist's windup making its blow fall on air, won rungs 2, 4 and 5 outright with bronze). N is the blade's,
    from its edge and keenness (a fresh edge: 5 for bronze, tempered steel and titanium, 13 soft steel, 14 copper, 4
    tungsten steel and up; never aluminum, wood or empty hands; rarer as it dulls, and never for copper or soft steel
    gone dull). Sir Corwin's rules (data/club.js `CHALLENGE.rules`, eight lines, the third on the break) and How to
    Play's ring sentence (src/ui/rulesCity.js) say so, and the refusal's toast names what the ring refuses
    (`BOUT.refusal`, 116 letters; club.node.mjs holds the eleven refused arts to arts.js). The score card stays one
    line (`.martia-club-pips`, width max-content) and on a screen 760 wide or less sits below the HUD's top row (top
    100, left 14), covering no bar; a toast wider than the screen wraps within it (src/ui/ui.css `.toast`). `npm run
    duel-paths` (scripts/bench/duel-paths.node.mjs; ten to fifteen minutes: a heavy job, not in martia-check) fights
    the ladder on every path — the blade as the yardstick, the wizard's Spark and Wild Bolt, the artificer's Crossbow,
    the dragic's Unseen Hand, the meric's Thorn Spear — with patient hands at 200 and 250 ms and forty mashers on
    twelve dates: each path's first art and every striking art of it the ring allows (the wand's stunning masher and
    the Storm Step among them), and the sword with every blade the smith sells (soft steel, copper, aluminum, tempered
    steel, titanium, bronze) and the bandits' tungsten, four ways each (F alone; Flash Step and Lunge; the five blade
    arts; all seven). Every masher loses or scrapes rungs 2–5 (tungsten's rung 5 printed, not held: Not done), and
    every patient hand keeps the blade's floors and wins about as the blade does: 481 checks. RUNGS were not re-tuned
    for the five paths. Run it after touching the ring, the arts, gear's N or RUNGS.
    GEAR: a save with no gear computes exactly v5's numbers (`handDamage`, `armorShareWith`; gear.node.mjs). A blade
    is never put by alone, and his old blade is written as a row only once something is written in its slot (Core
    rules): a blade put by once gave his old soft-steel one back, again and again.
  - **Adding to it.** A stall: the Strip's 24 pitches fill its curbs (plan.js `STALLS`, the eight at the ends goods,
    the rest food); a stall is its row in src/martia/data/stalls.js (`stall0`…`stall23`: holder, `ware`, label, words;
    food has `bite` { text, price 3–8 }, goods `look`, which names no price): edit the row; a new `ware` wants a
    drawing in sites/strip.js `goods()`; a new pitch is a change to plan.js (plan.node.mjs, martia-node.mjs and the
    baseline must still hold). A dish: a row in that house's `menu` in src/martia/data/dining.js ({ key, text, price
    within `NUMBERS.priceRange`, heal: a plate or the feast }), its `dish` look (one of the shapes
    src/martia/dining.js draws: roast, feast, pie, pies, bowl, bigbowl, noodles) and, in a lively house, its
    `recommend` line (and its key in `sleepyCard` if the sleepy cook should serve it too). A contest purpose: a key in
    `purposeOrder` and `purposes` ({ title, call }) of src/martia/data/contest.js, three inventions with that
    `purpose` (each with its WORKS and MISFIRES words and its maker) and a drawing for each in src/martia/contest.js
    `DRAW`; contestClock.js `purposeOf` deals the three purposes over each three slots, so a fourth changes that rule,
    and `contest start <purpose>`, the scenarios and contest.node.mjs (nine inventions, three a purpose) name the
    three. A rung: `RUNGS` and `KNIGHTS` (each knight a duelist's look `duel-<n>`) in src/martia/data/club.js, and
    club.js's ladder of five (the top that wins the armor, the feint's rung, the section's 0…5, `club rung`),
    re-proved by a human hand and on every path. Every new person's first name unique; every new line through the
    words rule and, if it names a time of day, hours.js. A site or street renamed: src/ui/map.js `CITY_PLACES` and
    src/ui/rules.js `CITY_WAY` copy three of the plan's site names and its way through the city for the first load
    (map-martia and rules-city hold them to the plan).
  - Told in the game by How to Play's city section (src/ui/rulesCity.js, every number read from the config, gear.js
    and the districts' data when drawn, and its sentence of what the ring refuses held to arts.js by
    scripts/bench/rules-city.node.mjs), the Map's fifth view
    (src/ui/mapCity.js: the city's plan drawn from plan.js, a note for every named place read from the data, "you are
    here"), Hugh's line pointing a horse's owner to the smith, the toasts that tell a dull blade or dented armor once,
    and CROWNBOUND-Guide.docx (a section on the city, built from scripts/build-guide.py). The Proving Ground: `go
    martia` / `tp martia` (the Foregate's street; `hollin`, `town` and `city` say the same), `tp dealer`, `tp
    signpost` (before the South Gate), and once the city stands, one word a district — `martia go <place> | hour <h |
    off> | load [fixture] | list`, `strip go [gate | clock | north | <stall>] | list`, `smith go | give <slot>
    <material> | dull | dent | won`, `dine at <1-4> | reset`, `club bar | in | duel <1-5> | rung <0-5> | reset`,
    `contest go | next | start <slot | weapon | cyberware | robot>`, `race go | trial | stakes | reset`.
  - The checks are in Session notes ("Martia's own checks"): `npm run martia-check` (nineteen benches in plain node,
    twenty runs), the six district benches (the ladder fought by a human hand among them), `npm run duel-paths`, 37
    scenarios of scripts/smoke-martia.mjs, the city-weight table and the first-load measure; main's `npm run
    ascent-check` ends with sky-order.node.mjs (THE SKY). The last joined check (every bench and every scenario,
    city-weight alternated with 52f8a1a's build, plough and sky re-run: docs/martia/RULINGS.md R47) ran on 3f4714e's
    tree, all green: every node bench (41 runs; main's libui.node.mjs red on its stale save-version pin, as on main
    itself, until it was set to 15), smoke-martia 37 of 37, main's smoke.mjs 52 of 52, city-weight 5 of 5 in a row.
    R48's mends (1da82ae) were proved by their own checker; the joined re-check of what they reach is in Build status.
    city-walk also holds the longest slice of the city's build (THE SLICES), and first-load.mjs the city's own chunks.
  - Claude's choices (the owner may revisit any): the name read as Martia (the request writes "Maria" once); the
    reading of "10 times the area" (above); the plan — where each place stands, the Strip from the South Gate to Clock
    Square, two gates, a racecourse inside the walls, a garden; the club as a vault at y 0 reached by a fade at a
    guarded door (the city is flat); every name (the Dented Helm, the four houses, the smith, the knights, the judges,
    the holders, the riders) and every word; "knights" as the RANK Knight or better, of any path; the four houses'
    kitchens and manners; the prices (the owner's grades, with every number in gear.js); the three scarce pieces and
    where each is won; the top grades' metal names (tungsten steel and cobalt steel, star iron and orichalcum, adamant
    — placeholders); horse armor for show; the one purse of 30 coins a day; the duel by touches, first to three, and
    the ladder of five; the stakes (0 / 5 / 10 / 15 at evens) and the race's fee and prizes; the contests every
    quarter hour and their nine inventions; the songbird; the crowd's 150; the peace inside the walls but for the ring
    and the smith's yard; a trot in the streets; the city's deed board; "nothing he walks to Martia for is ever shut"
    (the hour changes the dressing, the crowd and the timed shows only); the first load's allowance of 32 KiB gzip
    over the build before Martia (the plan had 25 KB; docs/martia/RULINGS.md R38), kept over main's at the merge; what
    was taken out for no religion and what was kept as plain; at the merge, his old blade from the peddler's form ("a
    smith in the city forged it"), the ring's refusals, and two of main's lines reworded for no religion (v4's
    wedding: "…made your promises in front of everyone"; the farmer's rooks "for a mile around").
  - **Owner decisions for release.** Merge current main and deploy Martia. Keep the built footprint
    (10.4 times Brackenley’s houses and yards), tungsten steel, cobalt steel, star iron, orichalcum and
    adamant. Horse armor stays cosmetic and the race tests the rider. Keep the guide’s fictional setting.
    Remove the Religious Studies program and devotional scenery and references identified in the review.
  - **Remaining design questions** (original numbering, for future work).
    3. Main's Brackenley is now made in Blender and Martia is built in code: are the two looks right side by side?
    5. The first load grew about 26 KB gzip (the design said 25), and the city's arrival costs ~19 ms once: accept?
    8. Does "find it by fighting" take in the wise ways (the boar and the camp give their piece by arms or by wits)?
    9. Only three pieces are won now (no campaign yet): should scarce and coveted gear drop from more fights?
    12. A Squire can't buy a sword at the smith (the rank gate): keep that, or let him?
    13. The peddler is gone and the smith sells only gear: does the city need a seller of other wares?
    14. Titanium and aluminum armor differ only by warmth: keep, or make titanium darker (a sample exists)?
    15. Rung 5 is only a little harder than rung 4 for a careful hand, and he has no block: keep, add one, or retune?
    16. The bandits' tungsten blade lets a masher win rung 5 eight bouts in twelve: keep, or tame it in the ring?
    17. Should the city ever take a stake on anything but his own race or bout?
    18. Should he be able to enter a contest himself?
    21. Kept as plain: the crowning bells, Sir Warin's arming stand and pell, the candle icon, the vow candle. Keep?
    22. Straw figures with arms across their stakes (Lady Basilia's, Elder Oswin's) may read as crosses: change?
    23. The sports peak's green first-aid banner (a white "+") and cross-pattern flags are not religious: keep them?
    24. Old Chronicle entries the AI wrote before the rule (a church, Hollin Cross): retell, hide, or keep?
    25. Agree with the rewordings for no religion: the wedding's promises, the rooks' "mile around", the old blade?
    27. The club hushes once a day when a lord is near, and a Lord or King still hears gossip after: keep both?
    28. At the city's peace: Absorb's element held, the hush in the ring, the grove refused as an engine. Keep?
    29. The stone reads pale sand in full sun: keep, or make it cooler?
    30. The North Gate and Gear Street as they stand: accept?
    31. More snowy peak back east-north-east of the green means more mountain over the west wall: keep the balance?
    32. At night the figures are not lamp-lit, and 03:00 in Classic looks like a lit evening: accept, or light them?
    33. The camera draws in near lamps and can rest inside a stall across the street: accept, or let it pass through?
    34. The heaviest city views run 53–82 ms over the pre-merge build, in software only: try it on your GPU first?
    35. The city now builds in slices of 5 to 9 ms (21 to 54 before) but takes 20 to 28% more frames: fair?
    36. On a phone the duel's score card sits under the top bar, at the left: is that the right place?
    37. The university map's Walk and Ride buttons sit below the fold at 1280 × 720 (main's layout): move them?
    38. Fix later or accept: the meric Lord's cape slivers, the seated thigh, a far lit doorway's dark ground?
    39. Hidden figures that still animate, and stall 15's parsnips drawn as straight bars: fix later or accept?
    40. A deed planned at a place named with the word "mass" ("mass transit") gets the candle mark: fix or accept?
    41. Only the clock's strike and the lark were rendered and compared: will you listen to the sounds in the game?
  - Known and left, not asked (docs/martia/RULINGS.md R43): the sword at rest is thin (a model choice from before
    Martia), and a race or bout across midnight is booked to the new day (no coin gained or lost; each day still pays
    at most 30).
  - The release uses the Vite game below the mountain and the Highstrand runtime on campus.
    See highstrand/README.md for the production entry points and travel between them.
- The Voices (2026-12-15), the owner: "I want to make all of the NPCs actually speak instead of you having to read.
  but with subtitles". Every line said in the speech box is now spoken aloud in its speaker's own voice, and the box
  is its subtitles. No rule, reward or save changed. What a future session must know:
  - The voice is the BROWSER'S OWN (window.speechSynthesis): free, nothing downloaded, nothing sent to the game's
    server, no key. What it sounds like is the machine's — Edge on Windows has many natural British and Irish voices,
    Chrome on Windows has Microsoft David, Mark and Zira and Google's UK and US voices, a phone its own. Claude's
    choice (the owner may revisit): a paid voice service would need a second key on the server and a budget, and
    recorded lines would break "no model files" and could not say his name or the day's numbers.
  - src/ui/speech.js: `castVoice(names, { key, sex, age, pitch?, rate? })` — who a speaker is, by every name the box
    may call them (a stranger's name and their own share a key, so Mabel is one voice as "A neighbor" and as
    "Mabel"); main.js `castTheVoices()` tells it at load of the folk, the householders (old by `stoop` or "old" in the
    title, young by "young"), Hugh, the librarian, every counselor, professor, tutor and classroom person (the catalogue's
    `woman`), the theater's cast; the child is told as it speaks. A name nobody told of is guessed from its words
    (Lady, Dame, wife, maid… a woman; else a man). `CONFIG.speech.cast` tunes a few by hand (the masters, the
    miller, the folk). A voice is chosen from the machine's English voices of that sex (`sexOfVoice`: known by NAME,
    the browsers say nothing of sex), the best sort first (natural/neural/online > Google > the rest; with fewer than
    three of the best, the next sort too), the voices of these islands first when there are two or more; then a
    pitch and rate by age (`CONFIG.speech.ages`) set apart by a hash of the speaker's key (`jitter`) — the same voice
    on every load. Child voices (Maisie, Ana…) only for a child. `spokenText` strips what is for the eye (links,
    backticks, ♪, " — " and " · " made commas).
  - The box (talk.js "SPOKEN ALOUD"): a voiced line is shown WHOLE at once (no letter-by-letter writing) and its
    replies or answer box at once; the lips move until the voice ends (onVoice false then, not as the writing ends).
    Said to its end, a line with nothing to answer moves the talk on by itself `CONFIG.speech.beat` (650 ms) later —
    unless the settings say "Wait for E", the line was cut off or refused by the browser (it waits for a press, as
    every line did), or a sheet of his stands over the talk (body.talk-held: the notebook, a question box — it waits
    for them). E / Enter / Space move on at once and CUT the voice; choosing a reply or writing an answer cuts it too;
    Esc stops it. The narrator's lines and his own are never spoken. runTalk's `voice(who, step)` may return false to
    keep a line silent (the classroom: never over a phrase of the room's language on the screen). A callOut is spoken
    too (tag 'call') and its subtitle stands until the voice is done; a talk whose first line is the very line just
    called out takes it up without saying it twice. Lines are tied to their own talk (`step.talk`).
  - Spoken outside the box as well: the theater's stage captions (in the performer's voice, never over a talk of his;
    a song's lines are not), the miller's tally at E, and a neighbour's words called through a shut door (main.js
    `sayToast`: "X calls through the door: “…”"). The Coronation's and the stone's showing's timed call-outs wait
    for the master's words to end before the next (speech.js `lineSaid`), so he is never cut off by himself — with the
    voices off that wait is nothing. A classroom person's card (E at a person mid-lesson) is NOT spoken: it would cut
    the professor.
  - The classroom's old "Read aloud" (its own speak() of the professor's lines, off by default) is gone: the speech
    box speaks her lines; the bar's button is now "Voices", the game's own setting. Her typed answers and her reading
    of a draft are spoken in her voice (`speakLine(T.short, …)`); a line cut that way waits for his press.
  - Settings (Esc) → Voices: "Spoken, with subtitles" / "Subtitles only" (`crownbound_voices`), the volume
    (`crownbound_voice_volume`, default `CONFIG.speech.volume` 0.9), "Hear the village" (four voices in turn), and
    "Move on by itself" / "Wait for E" (`crownbound_voice_auto`) — device preferences in prefs.js, outside the save,
    read live. The section says how many women's and men's voices the browser has.
  - OFF under the smoke suite (`?smoke=`) unless `&voices=1`, and with `?voices=0` anywhere. Scenario `speech` (the
    browser's speaker stood in by a silent recorder) checks it; every other scenario is as it was.
  - How to Play ("Your Neighbors") and CROWNBOUND-Guide.docx (rebuilt) say so.
  - Not done (ask first): a voice for the narrator or for his own lines; voices fading with distance; a paid,
    more natural voice service; the classroom people's cards spoken; the toasts read aloud; lip shapes.

## Roadmap (do NOT build before its phase)
- **v2 — The Living Village** — **COMPLETE (2026-12-02, "Their Own Words")**: 2–3 NPC villagers with
  AI-driven dialogue via the Anthropic API; The Chronicler writes weekly journal entries in medieval
  prose from the history log. (Mabel, Agnes and Roger talk freely — see "Their Own Words" under
  Noted decisions. What was here before it:)
  (The API plumbing — SDK, key management, fallback pattern — arrived early with the Sage, 2026-07-04.
  The first of the folk arrived early too, 2026-11-29 — the woman of the flax garth, with a
  day, a door and written words; v2 gives her and the others the AI's. The clerk got a home
  and a day of his own on 2026-11-30, still without words. Since 2026-12-01 every house has
  someone at home — the householders, each with a day, work and a short written talk.)
- **v3 — Coin & Commerce** — **BEGUN (2026-12-02, "The Turning Stock")**: festival mini-games,
  rotating cart stock, more gear tiers and home upgrades. (Done: the stock turns, a sword and a
  mace, three more home goods — see "The Turning Stock" under Noted decisions; and the more gear tiers, at Martia's
  smith in the owner's grades (built 2026-12-15) — see "Martia, the City of Knights and Artificers". To come:
  festivals.) (The chapman's cart itself arrived early, 2026-07-03 — coins already have their sink.)
- **v4 — Bonds & Bloodline** — **COMPLETE (2026-12-03; carried onto `main` and deployed 2026-12-12)**: relationships, courtship, marriage, family — gated by
  sustained streaks (built as days kept, not the streak — see "Bonds & Bloodline" under Noted decisions:
  two young women, a courtship never told of, a wedding, a wife who holds him to tomorrow, a child).
- **v5 — The Ascension Arc** — **BUILT (2026-12-06, "The Four Paths and the Ascension"; five virtues, kinds and
  masters since The Five Virtues, 2026-12-14)**: Squire /
  Knight / Lord chapters, real enemies (wolves, boar, bandits), Wisdom-based alternate solutions,
  militia, the Coronation ceremony — and, at the owner's word, the Four Paths chosen at Squire, their
  outfits, Sir Warin who teaches them, and the Character page. See "The Four Paths and the Ascension"
  under Noted decisions. Merged with `main` as of 2026-12-06 (The Ten Peaks, The Four Units), reviewed and
  mended — on the branch `claude/wizardly-johnson-gz4czd`; merged into `main` and deployed on 2026-12-12 with The Four Masters. (Built on
  a `main` WITHOUT v4: the owner's v4 was in a local checkout that had not been pushed. The two were merged
  on 2026-12-12 — see "Bonds & Bloodline, carried onto main" in Build status.) **RESHAPED (2026-12-07, "The Four Masters")** at the owner's
  word: the styles combined, the title and outfit by the strongest virtue, and ONE mentor chosen at Squire for
  good among four masters at four places in the Brackenwood, who teaches every kind of art, gives the work and
  holds the Coronation. See "The Four Masters" under Noted decisions. (Since "One Kind Each", 2026-12-12, each master
  teaches only his own kind, to any squire; the mentor still gives the work and the crown.) Built on the integration branch
  `mentors/int` from the session branch's b835971; reviewed by area (27 findings, all mended) and finished on 2026-12-12. The squire riding with his master to
  war, and three more kingdoms, are the owner's for later (IDEAS.md, The Squire Rides Out).
- **Martia, the City of Knights and Artificers** — the owner's ask of 2026-12-07, on no phase of its own — **BUILT
  (2026-12-15)**: Hollin Cross made the walled city of Martia, with v3's more gear tiers at its smith; main 6bb20f8
  (The Five Virtues and all before it) merged in on 2026-12-16 and the review's findings mended on the merged tree
  (2026-12-16 … 17). See that entry under Noted decisions. On the branch `claude/dazzling-pascal-f47o7s`: NOT yet
  merged into `main`, not deployed.

Ideas not yet on this roadmap live in `IDEAS.md`, each under its own name (The Finer Virtues —
substats; Kingdoms — multiplayer, in two rival shapes, The Homelands and The Four Crowns; The Squire
Rides Out — a squire at war beside his master, in kingdoms beyond this one).
They are the owner's notes, not plans — never build from that file unasked, and add new loose
ideas there, named, rather than here.

## Working agreement
- Ask before adding any feature not in the spec. Scope discipline is a feature.
- Readable code over clever code — this will be iterated on for a year.
- Commit after each milestone. Keep the Build status below current so any session can resume instantly.
- Publish without asking (the owner, 2026-11-15: "commit, push, merge and deploy whatever I tell
  you to do to save time"). When requested work is done and the smoke suite passes: commit,
  push `main` (merge `origin/main` first if the push is refused — never force-push `main`),
  and deploy to Pages by the recipe in Session notes. Say plainly if a step failed.

## Build status
- [x] M1 — Scaffold + world scene (terrain, lighting, trees, structures), camera orbiting idle character
- [x] M2 — Third-person controller: movement, sprint, dodge, camera follow, E-interaction prompts
- [x] M3 — Quest Board + Character Sheet UI: quest write/complete flow, stats, XP, coins, Treasury
- [x] M4 — Persistence: save/load, streak logic, daily/weekly rollover on load
- [x] M5 — Campfire streak visuals + stamina system
- [x] M6 — Combat: training dummy + granary rats, HP, hit feedback, rat bounty
- [x] M7 — Polish: HUD, flavor messages, parchment styling, performance check

**v1 COMPLETE** (2026-06-11). Verified headlessly: ~63–92 draw calls, ~37k triangles — comfortable
60fps territory for a mid-range GPU. Pointer-lock mouse camera and audio could not be exercised
headlessly; everything else covered by the regression suite below.

- [x] Post-v1 — "Hearth & Home" (2026-06-12): enterable hovel (hollow shell, hinged E-door, furnished
  peasant interior, indoor camera), cot sleep = full heal + death respawn point, Well-Rested
  dawn reward (7+ h, up by 8:00), saveVersion 3.
- [x] Post-v1 — "The Sleep Ledger" (2026-06-12): wall board in the hovel logging every judged night
  (bed/wake/verdict), panel shows the last 7 with hours slept + weekly tally, saveVersion 4.
- [x] Post-v1 — "The Strongbox" (2026-07-03): Treasury moved out of the Tome to the hovel's
  chest (E → Treasury panel); Tome's Wealth section shows coins only.
- [x] Post-v1 — "The Exchequer" (2026-07-03): the Treasury gets its own building — a
  money-changer's booth by the path (counting table, checkered cloth, scales, breathing clerk,
  coffer, hanging coin sign) replaces the hovel-chest interactable; chest is furniture again.
- [x] Post-v1 — "The Chapman's Cart" (2026-07-03, v3 pulled forward): the shop. Mule cart by
  the path on market days (Sun/Wed/Fri), nine-item catalogue (gear/home/comforts), coins get
  their sink, saveVersion 5. Chapman is mute scenery until v2.
- [x] Post-v1 — "The Earned Crown" (2026-07-03): the Coronation date and countdown removed;
  the Coronation now fires the moment rank reaches King (70 total levels), recorded in
  `coronationAt` + history, celebrated with bells. saveVersion 6.
- [x] Post-v1 — "The Village Charter" (2026-07-03): in-game rule sheet — a parchment-on-post
  by the path (E → scrollable guide panel); numbers render live from config.js. No save change.
- [x] Post-v1 — "The Miller" (2026-07-03): the bounty-payer made flesh — flour-dusted figure
  in the granary yard, breathing sway, E toasts today's rat tally. No save change.
- [x] Post-v1 — "The Reckoning" (2026-07-03): the Treasury becomes a monthly financial
  statement — pledge, four-line monthly rolls with verdicts, cumulative named summits with a
  conquered-goals list, all in the Treasury panel (no world changes). saveVersion 7.
- [x] Post-v1 — "The Breath of Life" (2026-07-04): the three villagers stop being statues —
  visible layered breathing, head-tracking of the player, idle arm fidgets, and a first-approach
  nod + greeting toast (clerk's line is reckoning-aware). No save change.
- [x] Post-v1 — "The Miller's Rounds" (2026-07-04): the first villager who walks — a slow
  three-point amble around the granary yard with a waddle-and-bob gait, pausing to work at each
  corner and stopping when the player comes near; prompt and collider follow him. No save change.
- [x] Post-v1 — "The Sage" (2026-07-04): AI names the virtue of each completed deed (Anthropic
  API, browser-direct; key appointed in the Tome, kept outside the save). Verdict is final;
  the manual picker is every failure's fallback. First API integration — v2 groundwork.
  No save change. (2026-07-06: model retuned to claude-haiku-4-5-20251001 — a one-word verdict
  needs no Opus, and Haiku stays well inside the 8s timeout. 2026-11-16, the owner: both AI
  uses — the Sage and the Chronicler — moved to claude-haiku-5-5, in CONFIG.sage / CONFIG.chronicler.)
- [x] Post-v1 — "The Scribe's Mirror" (2026-07-06): dev-only auto-backup to one file. Every
  state change is pushed (debounced 1s + pagehide beacon) to a vite dev-server endpoint
  (/__save, vite.config.js plugin) that keeps saves/crownbound-save.json current; a browser
  that boots with NO save adopts the file and reloads through the normal vet path (Scribe
  pattern). Inert in builds, so the smoke suite never sees it. Dev script pinned to
  --port 5173 --strictPort — the owner lost progress to Vite silently bumping to 5174
  (localStorage is per-origin, so a new port is a blank save). saves/ is gitignored.
  No save change.

- [x] Post-v1 — "The Steady Hand" (2026-07-06): the "swimmy" camera fixed — pointer lock asks
  for raw input (unadjustedMovement, plain-lock fallback) and the orbit answers the mouse
  rigidly: a smoothed pivot chases the player (wheel zoom eases via its own smoothDist), but
  yaw/pitch place the camera directly each frame. setView snaps the zoom for smoke shots.
  No save change.
- [x] Post-v1 — "The Reins" (2026-07-06): mouse sensitivity became three feels
  (gentle/steady/swift, CONFIG.mouse) picked in the Tome; the choice lives in
  src/state/prefs.js — a device preference in its own localStorage slot OUTSIDE the save
  (sage-key pattern), read live so a Tome change takes hold at once. No save change.

- [x] Post-v1 — "The Laid Parchment" (2026-07-06): panels ease in — a 160ms fade + settle
  (scale 0.98, 8px rise) on the panel and a dim-in on the overlay, CSS-only, replaying on each
  unhide; close stays instant; prefers-reduced-motion disables both. No save change.

- [x] Post-v1 — "The Willing Reins" (2026-07-06): the mouse connects itself — any movement key
  (WASD/arrows/Space/C/Shift, deliberately not E or Esc, which drive panels) requests pointer
  lock exactly like a canvas click, so play never demands a deliberate click: W after boot or
  after closing a panel takes the reins at once. A page can never seize the mouse with no
  gesture at all — browser rule, no way around it. Lock-denied rejections are swallowed
  (automated contexts). No save change.

- [x] Post-v1 — "The Hanging Tag" (2026-07-06): the E-prompt anchors to its object — main.js
  projects a point 2.0 above the target's terrain through the camera each frame (after the
  orbit settles, so no one-frame trail) and hud.placePrompt sets the transform; the tag grew a
  little down-pointing tail. Behind-the-camera hides it; near-edge positions clamp into view,
  so an off-screen target pins the tag at the viewport edge toward it. The miller's tag follows
  him for free (his interactable spot is mutated live). No save change.

- [x] Post-v1 — "The Quill" (2026-07-06): the OS arrow replaced by an ink quill cursor —
  a data-URI SVG in ui.css (--cursor-quill; ink fill, parchment outline so it reads on the
  dark scene, nib-tip hotspot) on body and buttons alike; text inputs keep their I-beam
  (UA default outranks inheritance) and pointer lock hides the cursor as ever. No save change.

- [x] Post-v1 — "The Vital Signs" (2026-07-06): HUD hierarchy — the HP bar throbs (border
  glow pulse) at ≤30% and not at 0 (respawn refills); the stamina bar's gold grays out when
  too spent to swing (< attackCost, config-read); the streak flame row pops (scale + gold
  flash) when the streak grows, never on a load's first paint. All three sit in the existing
  prefers-reduced-motion block. No save change.

- [x] Post-v1 — "The Loose Reins" (2026-11-13): mouse-look where pointer lock is refused.
  Embedded browser panes (the Claude desktop app's pane) reject requestPointerLock with
  WrongDocumentError, so the view never turned there. camera.js now falls back to hold-and-drag:
  left button held on the scene turns the view, and — only once a lock request has actually
  been denied (`lockDenied`, cleared if a lock is ever granted) — a press that travelled under
  5px is handed to `setOnTap` (main.js wires it to player.attack, gated on player.isEnabled).
  Browsers that grant the lock behave as before. Verified by hand in the pane (drag turns,
  click swings); the full smoke suite passed afterwards (run in Chrome).
  Also added .claude/launch.json (dev server on 5173). No save change.

- [x] v2 — "The Chronicler" (2026-11-13): the first true v2 arrival. Each finished week gets
  one short entry of medieval prose written from the deed history + sleep log, under the sage's
  key (`sageKey()` exported from sage.js; no key, no chronicler). main.js calls
  `keepChronicle()` once after boot, off the critical path; a written entry raises one toast
  and is read in the Tome's "Weekly Chronicle" section (newest first). His laws
  (src/ai/chronicler.js): weeks with no deeds are marked blank for free (no API call); at most
  ONE written entry per load, so a long absence catches up a week per session; any failure
  writes nothing and the next load is the retry; entries always land in week order.
  `state.chronicle` + `addChronicleEntry` (emits 'chronicle'), CONFIG.chronicler, saveVersion 8.
  Tested with a stubbed API only — no entry has yet been written by the real model.

- [x] Post-v1 — "The Open Road" (2026-11-13): deployed. Public repo
  github.com/agouraninja-cmd/crownbound; the game is served by GitHub Pages at
  https://agouraninja-cmd.github.io/crownbound/ from the `gh-pages` branch (built files only).
  vite `base: './'` so the build runs under the /crownbound/ sub-path. The hosted origin has
  its OWN blank save (localStorage is per-origin) and no save mirror — carry progress across
  with the Tome's Scribe export/restore. No save change.

- [x] Post-v1 — "The Renovation" (2026-11-13): the graphics rebuilt top to bottom under the same
  art rules (procedural, low-poly, flat-shaded, no model files). Sky: gradient dome with a sun,
  drifting low-poly clouds, distance fading into blue haze. Land: jittered faceted ground with
  noise-driven colour, rising into wooded hills and far mountains. Woodland: pines, oaks and
  birches (some autumn-turned) that sway in the wind, mossy boulders, a backdrop forest; grass
  tufts, meadow grass, wildflowers, ferns, bushes. Buildings: a timber-framed daub hovel under
  layered thatch, a boarded granary, detailed booth / boards / lectern / cart, each baked to a
  few draw calls. Characters: a new jointed hero (hair, face, woad cowl, belt, boots),
  villagers with faces and hands, rounder rats. Life: tongues of flame, sparks, woodsmoke,
  hearth smoke from the roof, motes, birds, butterflies. No gameplay, rule or save change;
  the original 57 scatter colliders are unchanged (+50 new tree colliders: 46 in the outer ring,
  4 hand-set at the village edge; +2 beside the hovel). All 18 smoke scenarios pass. Details:
  "The Renovation" under Noted decisions.

- [x] Post-v1 — "The Lid" (2026-11-13): the chest beside the cot opens. E (inside only)
  swings its lid up off the back edge on its own pivot Group (`hovel.chestLid`, eased like the
  door) to show a peasant's goods — a folded tunic, a coin pouch, a whetstone — with a flavor
  toast; E again lowers it. Pure scenery: it holds no items, touches no state, and the lid
  isn't saved (each load starts shut). The cot crowds its front, so you stand at its corner,
  against the -z wall. No save change.

- [x] Post-v1 — "The Larder" (2026-11-14): the chest stores things. One weapon in hand, the
  rest in the chest, swapped in the Chest panel; loaves from the cart go to its larder (cap 6)
  instead of being eaten on the spot, and are eaten there when wounded. The lid now opens with
  the panel and lowers when it closes. v8→v9 migration puts the best owned weapon in hand (the
  old behaviour). The Charter's Chapman section mentions the larder. Stored items aren't drawn
  in the chest — the quarterstaff alone would be twice its length. saveVersion 9.

- [x] Post-v1 — "The Living Body" (2026-11-14): realistic movement and animation for the
  player. A new jointed rig (knees, ankles, elbows, a spine) driven by a procedural animator:
  a real stride with planted feet, a run with flight and arm pump, leaning into starts and
  back from stops, banking through turns, a leap that loads, floats and lands on folding
  knees, a tucked shoulder roll, a full-body overhead swing, a reel when bitten, breathing
  and wandering weight at rest, feet laid to the slope. Movement has momentum: wind-up,
  sliding stops, carved turns, little air control, walls that stop him, hills that slow him.
  Speeds, leap height, roll reach and hit timing unchanged; no save change. New smoke
  scenario `body`. The suite was run on Linux in a cloud container, not on the owner's
  machine: all 19 scenarios passed there, `house` and `combat` each only on a re-run (a
  stalled frame outran a fixed wait — see Session notes). Details: "The Living Body" under
  Noted decisions.

- [x] Post-v1 — "The Three Blows" (2026-11-15): the stick has three swings instead of one —
  chop, backhand, sweep — chained when swung in quick succession. Animation only: every swing
  costs, reaches and hits as before. `body` smoke scenario extended; `body` and `combat` pass
  (cloud container). No save change.

- [x] Post-v1 — "The Tread" (2026-11-15): footsteps and landings have sound — a soft scuff
  per footfall in time with the stride, a thump coming down from a leap. `body` smoke scenario
  checks the events fire (it cannot hear them); the sounds themselves are untested by ear.
  No save change.

- [x] Post-v1 — "The Virtues Renamed" (2026-11-15): Strength → Athleticism (`ath`), Agility →
  Intelligence (`int`); Wisdom and Influence unchanged. Stat keys renamed throughout (state,
  dummy, Sage prompt, Charter, CROWNBOUND-Guide.docx); v9→v10 migration moves Strength's level to
  Athleticism and re-tags old str/agi deeds as athletic; v10→v11 starts Intelligence at
  level 1 (Agility's levels dropped, rank recounted). The Sage reads Wisdom as learning and
  Intelligence as planning/discipline/judgment/money. saveVersion 11. Details: "The Virtues
  Renamed" under Noted decisions.

- [x] Post-v1 — "The Miller's Strip" (2026-11-15): the farming job. A fenced ten-ridge wheat
  field out past the granary (gate, hayrick, cart track, scarecrow), worked one job per real day — till, sow, weed, reap — with a
  hoe, a sowing hand and a sickle, so the crop grows across the days you turn up: stubble,
  furrows, seed, shoots and weeds, clean shoots, standing wheat, sheaves. The miller pays 4
  coins a working day and 20 at harvest; coins only, never XP. A scarecrow marks it; the
  Charter gained a section. saveVersion 12. New smoke scenario `farm`; all 20 scenarios pass
  (run on the owner's machine, headless Edge). Looked at in the Browser pane on the real GPU;
  the three work sounds are untested by ear. CROWNBOUND-Guide.docx was NOT updated — it has
  fallen well behind the game (it still speaks of a dated Coronation and no shop). Details:
  "The Miller's Strip" under Noted decisions.

- [x] Post-v1 — "The Long Road" (2026-11-15), at the owner's request ("4 times more stamina but
  make walking and running drain stamina"): caps ×4 (240 base, 480 after the daily, Well-Rested
  +40), attack/dodge costs unchanged. Walking costs 0.25/s and sprinting 1/s on the ground,
  gathered in `player.fatigue` and paid in whole points through `player.tire` →
  `drainStamina()` (state.js; takes down to 0, never refuses) so a save happens at most once a
  second. A dry pool refuses the sprint (`player.canSprint`) and combat, never the walk. The
  Charter's Stamina section lists both drains. `body` smoke scenario checks the toll; seeds
  and expected numbers in other scenarios were moved to the new caps. No save change.

- [x] Post-v1 — "The Map of the Kingdom" (2026-11-15): M unrolls a hand-drawn map of the
  Kingdom of Aldermere — coast and sea, the Grimfells, the lake, rivers, woods, roads,
  the royal seat of Kingsholt and seven more places, Lake Laney at its heart, each read aloud on hover — with the home
  village, Brackenley, ringed in wax. Beside it, a plan of Brackenley drawn live from the game's
  layout (buildings, real trees, today's crop on the strip, the bounds, the player's arrow), in
  two zooms. The walkable world is unchanged. No save change. New smoke scenario `map`; all
  21 scenarios pass (cloud container, headless Chromium, run on top of The Long Road). Not yet seen on the owner's machine.
  Since then (2026-11-16): the lake renamed Lake Laney, and the Chronicler names Brackenley in
  every entry. `map` and `chronicle` pass.
  Details: "The Map of the Kingdom" under Noted decisions.

- [x] Fix — "The Cot Within Reach" (2026-11-16), the owner: "I can't sleep in the bed". E
  never offered the cot: its prompt was measured from the cot's middle, which no one can
  stand near (the cot and the hearth hem it in), so from every spot the player could reach,
  the chest, the ledger or the door was nearer and won. The cot is now measured from its
  open corner (`HOVEL.bedReach`, radius 1.2): stand on the floor at the cot's foot-corner
  and E sleeps; the chest is opened from its corner against the -z wall. The sleep pose
  still lies on the cot's centre (`bedRest`). The `house` smoke scenario now walks up and
  presses E instead of calling `sleepAtCot()` directly (which is how this slipped by);
  `house` and `market` stand at the chest's new spot. No save change.

- [x] Post-v1 — "The Hearthside" (2026-11-16), asked for by the owner ("after 2 seconds of
  standing near the fire pit the player sits down to warm up"): stood still within
  `CONFIG.player.sitNear` (2.0) of the campfire for `sitDelay` (2s), he turns to the flames and
  sits on the ground — knees drawn up, palms held out, now and then rubbing his hands, the
  stick laid on the ground at his side. Too close to the ring, he shuffles back to `sitSeat` (1.45). Any movement
  key, Space, C, a roll, a click or a bite stands him up; the click swings nothing, and his
  pace is held back while he finds his feet (`sit01`). Looks only — no rule, reward or save
  change. The spawn (2.2 from the fire) is deliberately just outside the range, so a load
  doesn't sit him down. Player mode `sit` (player.js), the `SEAT` layer (playerAnim.js, feet in
  the ground frame so the knees solve themselves), a line in the Charter's fire section. New
  smoke scenario `hearth`; all 22 scenarios pass (cloud container, headless Chromium —
  `exchequer` only on a re-run: its fixed 400ms wait read the prompt before a frame drew it);
  after merging The Cot Within Reach, `hearth`, `house`, `market` and `body` pass again on
  the merge. Not yet seen on the owner's machine.

- [x] Post-v1 — "The Honest Grip" (2026-11-16): the player holds the stick like a real fist
  does — across the palm near its butt, in a leather wrap, wrist cocking and snapping it,
  forearm turning the hand over for the level cuts — instead of the stick continuing the
  line of his arm. Carried pointing down ahead of him at rest, up level in a run. All three
  swings re-posed (the chop is a hammer's blow; the backhand and sweep whip flat). Animation
  only; no rule or save change. All 21 smoke scenarios pass (cloud container, headless Chromium), `guide` only on a re-run (its 400ms prompt wait read a stalled frame — see Session notes). Seen only in a pose bench, not yet on the owner's machine. After merging The Hearthside (its SEAT pose's wrist is in range; the stick is laid aside seated) `hearth`, `body` and `combat` pass on the merge; `house` passes all but its first check (the closed door pushing him out), which failed the same way on plain `main` — no frame drew inside its 300ms wait. Details: under "The Living Body" in
  Noted decisions.

- [x] Post-v1 — "To Bed, Spent" (2026-11-16), at the owner's request ("when stamina hits 0 make
  the user automatically walk to his bed and go to sleep... tell the player he can start playing
  again tomorrow... something motivational... talking to himself"). At 0 stamina: control lets
  go, he walks home on a route from src/player/pathfind.js (grid A*, 0.5 cells, colliders grown
  by 0.45, string-pulled; static colliders only — main.js hurries him home if he stalls 3s or
  no route exists), opens the door, crosses to the wake spot, tucks in, and src/ui/rest.js
  shows his line (one per day, from a done/owed list) + "Come back tomorrow". `player.route`
  steers in place of the keys at `homewardPace` 0.8; `player.lieDownAt` puts him abed at once
  for a load on a spent day. State: `stamina.spent` (set at 0 by spend/drain, cleared by the
  new day's pool; also set on a same-day load at 0), `staminaSpent()`; completeDaily and the
  Well-Rested grant don't refill a spent pool. The earlier "a dry pool can still walk, not
  sprint" rule (`canSprint`) is gone. Decisions taken without asking (owner may revisit): the
  ledgers stay usable from bed, a daily from bed doesn't wake him, the walk home records no
  bedtime ("Retire for the night" does). New smoke scenario `spent`; `fire` now spends to 1.
  No saveVersion bump (absent `spent` = false).
  Same day, the owner revisited one of those: "make doing the daily from bed refill stamina".
  completeDaily refills unconditionally again (the fresh pool drops `spent`), and main.js
  `wakeFromRest` (since 2026-12-06 `rouse`) stands him up by the cot with a toast and hands back the keys once the board
  closes. The card's owed-deed line now promises that. `spent` checks the refill, the rise,
  and a second emptying (daily done) putting him back abed for good.

- [x] Post-v1 — "The Chapman's Pictures" (2026-11-16): every ware on the cart has a picture —
  an ink-and-wash drawing beside its row in the shop (the cudgel, the quarterstaff, the rug,
  the door paint, the glass pane, the garden plot, the loaf, the mounted rat, the candle
  lantern), drawn in code like the Map; wares above the player's rank are faded. The Chest
  panel shows them too — each weapon (the stick drawn for it) and the larder's loaf. Click a
  picture (or "Read more") to unfold what the ware is, how to use it and what it does for
  thee, numbers live from config. No save change. `market` smoke scenario checks each ware
  has its picture and its read-more in the shop and the chest, and screenshots the shop. All
  21 scenarios pass (cloud container, headless Chromium; `house` and `exchequer` each only on
  a re-run alone — the fixed-wait stalls described in Session notes); after merging The Cot
  Within Reach, The Hearthside and The Honest Grip (the read-mores now send the player to
  stand at the chest, where the cot fix moved its E), all 22 pass on the merge, first time.
  After merging To Bed, Spent: `market`, `spent`, `fire`, render and `house` pass on the merge
  (`house`'s closed-door check failed twice straight after a busy run, then passed three
  times alone — plain `main` behaved the same). Not yet seen on the owner's machine.
  Details: "The wares have pictures" under Noted decisions.

- [x] Post-v1 — "The Turning Sky" (2026-11-16): the sky keeps the hour of the player's own
  clock. The sun rises in the east, crosses the south and sets in the west at the real time
  of day (since 2026-11-20 up at 6 and down at 6 PM by the clock, high in summer, low in winter); dawn and dusk colour the sky, the
  clouds and the light; night brings stars, the moon in her true phase, moonlight, a lit
  window in the hovel and the campfire as the village's light. Birds and butterflies keep
  the sun's hours. Looks only — no rule or save change. New smoke scenario `sky`.
  (2026-11-20: the sun now rises at 6 and sets at 6 PM by the player's clock everywhere —
  `CONFIG.sky.sunrise`/`sunset`; `sky` passes, cloud container. In this container headless
  Chromium never reaches `networkidle2` — the Google Fonts connection stays open — so the
  suite was run from a copy with `load` in its place.) After merging
  The Hearthside, The Honest Grip and To Bed, Spent, all 24 scenarios pass first time (cloud
  container, headless Chromium; `exchequer` and `market` now wait for their prompt instead
  of a blind 400ms — see Session notes). After merging The Chapman's Pictures as well (UI only),
  `''`, `sky`, `market` and `house` pass on the merge.
  Seen only in a cloud container's software renderer, not yet on the owner's screen — the
  night's brightness in particular wants his eye. Details: "The Turning Sky" under Noted
  decisions.

- [x] Post-v1 — "Two Hands on the Hoe" (2026-11-16): the hoe gets the stick's grip — across
  the fist, not along the arm — and both hands: the stick hand a quarter of the way down the
  shaft, the off hand above it, solved onto the shaft every step. The stroke re-posed: both
  fists raised before his chest with the shaft standing tall, then dropped to his belt with
  the wrist snapped so the blade bites the earth ahead. Tilling and weeding only; sowing and
  reaping as before. Looks only; no rule or save change. `farm`, `body`, `combat` (on a
  re-run — the second dummy swing's fixed wait) and `''` pass (cloud container, headless
  Chromium); seen only in a pose bench, not yet on the owner's machine. Details: under
  "The Living Body" in Noted decisions.

- [x] Post-v1 — "The Plain Ledger" (2026-11-16): the Treasury made to make sense, at the
  owner's word ("make the treasury make more sense" — the save showed it never used). Same
  rules and data; the panel rewritten. Every figure is a labelled field with a line of help
  in plain words (savings, goal, monthly pledge, income, spending, put into savings, savings
  now), the medieval names kept for headings only. A "How the Exchequer works" list (open
  on an untouched ledger, which also shows The Terms before the reckoning). The goal shows
  % and amount to go, and months left at the pledge. The reckoning judges live as you type
  (left over, savings change, the verdict and why); "Savings now" follows savings + "put
  into savings" until typed over; a blank figure is refused (it used to file as 0 and could
  zero the savings). The goal can be renamed under The Terms. The rolls show a verdict
  legend and each month's closing savings. The Charter's Two Purses paragraph rewritten to
  match. No save change.

- [x] Post-v1 — "The Coffer" (2026-11-16): the Treasury rebuilt to be glanced at and used in a
  minute. A coffer that fills with coin, the savings in large numerals, a track to the goal
  with quarter marks and the date the pledge reaches it, and this month's pledge filling as
  coin is laid in. One thing asked at a time: three opening questions on a fresh ledger; a
  reckoning of two figures (income and spending optional); wax seals for the verdicts with a
  line of what to do next; "Lay in coin" any day real money goes into savings; months past
  (a bar chart of the climb and the rolls), goals won, the plan and the how-to folded away.
  New: `treasury.laid`, `layIn()`, rolls without earned/spent, the two-figure verdict — no
  saveVersion bump (absent `laid` = {}). The Charter's Two Purses paragraph rewritten.
  `exchequer` and `reckoning` smoke scenarios rewritten for it. All 24 scenarios pass, first
  time (cloud container, headless Chromium). Seen only there, not yet on the owner's screen; the coin sound on laying in is untested by ear.
  Details: "The Coffer" under Noted decisions.

- [x] Docs — "The Guide Caught Up" (2026-11-16), the owner: "update the CROWNBOUND-Guide.docx
  to match the game". The out-of-game guide had stopped at v1 (a dated Coronation, no shop,
  stamina 60/120). It now covers the game as it stands: the earned crown, the hosted address
  and per-address saves, M and the three blows, the Charter, the miller and his strip, the
  new stamina and "spent for the day", the Treasury as rebuilt, the chapman's cart and the
  chest, the Sage and the Chronicler, the map and the turning sky.
  Same day, the owner ("fix those things you mentioned" — the hand-copied numbers and the
  unnamed setting): the guide is now BUILT, not kept by hand. `npm run guide` runs
  scripts/build-guide.py (prose + layout; needs Python with python-docx), which reads every
  number from config.js through scripts/guide-config.mjs and writes CROWNBOUND-Guide.docx
  over scripts/guide-template.docx (the v1 guide, kept only for its styles). Never edit the
  .docx by hand — edit build-guide.py and rebuild; rebuild after re-tuning config.js or
  changing a rule the guide tells. The guide names the setting (England, around 1250): it
  is out-of-game, so the no-year-or-country rule — which covers in-game text and AI
  prompts — does not reach it, and it says the game itself never names them. (So until
  Martia's mends of 2026-12-17: since then the guide names no real year or country either —
  "set in a world like the High Middle Ages" — by the lead's ruling, docs/martia/RULINGS.md R47.)

- [x] Post-v1 — "The Proving Ground" (2026-11-16): a separate world for testing. `?test=1`
  (or the Tome's last section) opens the game on a save of its own; the true save is never
  written there, and a dark banner says always which world this is. `/` opens a command line:
  `stamina full`, `rank king`, `level wis 10`, `xp`, `coins`, `streak`, `heal`, `hp`, `daily` /
  `weekly` / `monthly`, `tp <place>`, `market on`, `give` / `take` a ware, `farm …`, `reset …`,
  `copy` (the true save copied in to experiment on), `leave` — and a clock that moves:
  `nextday` lets a night pass, `time 7:30` sets the hour. The owner makes commands of his own
  with `make fresh = stamina full; heal`. No rule, reward or save shape changed; the true
  world gains only the Tome's door. CROWNBOUND-Guide.docx has a section (build-guide.py).
  New smoke scenario `proving`; all 25 scenarios pass, first time (cloud container, headless
  Chromium), and `proving`, `spent`, `tome` and the render again on the final build. Seen only
  there, not yet on the owner's screen. Untested, because headless Chromium grants no pointer
  lock: the mouse being freed as the command line opens, and taken back by the next
  movement key.
  Details: "The Proving Ground" under Noted decisions.

- [x] Post-v1 — "The Goal's Prize" (2026-11-16), the owner's rule change ("Real money should
  never mix however there should be some type of reward for hitting your goal... maybe
  intelligence XP?"): a savings goal won at a reckoning pays `CONFIG.rewards.goalXp` (300 —
  a monthly campaign's worth, Claude's pick) Intelligence XP through `addXp`, so it can level
  him and even crown him. XP only, NEVER coins — the two purses still never mix. At most one
  goal a month (one filing, one goal), and laying in coin or editing the goal still wins
  nothing. `fileReckoning` returns `{ roll, conquered, xp, levelUps }`; the history deed is
  tagged `int`. The panel says the prize under the goal's track, in the opening questions'
  footer and in the how-to; the Charter's Two Purses reads the number from config. Same day:
  the opening's three bars are named (The goal / Saved so far / Each month) instead of
  "Question N of 3", the goal field says it is the full total and not a monthly sum, and the
  savings question answers as it is typed (warning when savings already stand past the
  goal). build-guide.py's Treasury line was reworded (the .docx rebuilt 2026-11-17, along
  with No Mouse Needed's). `reckoning` smoke scenario
  checks the 300 XP (Intelligence 1 → 3), the `int` deed and that no coin is paid.

- [x] Post-v1 — "No Mouse Needed" (2026-11-16): a laptop plays on the keys alone. The arrow
  keys turn (← →) and tilt (↑ ↓) the camera, − and = zoom it, F swings the stick; W with ← or
  → walks a curve. The Tome's feel sets their speed too. A touchpad's two-finger glide now
  zooms smoothly and its pinch zooms the camera, not the page; the showcase orbit stops at
  the first key, not only at a mouse movement. Charter, first-boot hint, the stick's read-more
  and build-guide.py name the keys. No rule or save change. New smoke scenario `keys`.
  All 24 scenarios pass on the owner's machine (headless Edge) — `keys` once its checks
  stepped the camera by hand (timed key holds read stalled frames); after the last camera
  change (a tap kept for one step, − by its character) `keys`, render, `walk`, `body`,
  `hearth`, `combat`, `proving`, `spent`, `map` and `guide` pass again. Seen in the Browser
  pane on the real GPU: real ←/↓/−/F key events turn, tilt, zoom and swing. Untested by hand:
  a real touchpad's glide and pinch (synthetic wheel events only). CROWNBOUND-Guide.docx rebuilt
  2026-11-17 on the owner's machine, The Goal's Prize included (see Session notes).
  Details: "No mouse needed" under Noted decisions.

- [x] Post-v1 — "The Day Book" (2026-11-21): the Treasury becomes a daily tracker. A
  "Today" card enters money in, money out and money put into savings the day it happens
  (an optional note each, a × to strike a mistake), with the month's running sums beneath;
  on the 1st the clerk closes the month just ended by himself from those entries — no
  more end-of-month form asking for last month's income and spending. Verdicts, goals,
  the pledge and the 300 Intelligence XP for a goal won are unchanged. saveVersion 13
  (coin laid in becomes day-book entries). Charter and build-guide.py reworded (the .docx
  not rebuilt — no python-docx here). `reckoning` and `exchequer` rewritten; they and
  `''`, `tome`, `crown`, `chronicle`, `guide`, `proving`, `rollover`, `quests` pass
  (cloud container, headless Chromium, with `networkidle2` swapped for `load` in a local
  copy — see Session notes). `farm` failed there, on `main` before this change too; fixed
  2026-11-23 (see Session notes). Details: "The Day Book" under Noted decisions.

- [x] Post-v1 — "The Opening" (2026-11-23): a newcomer's first load is no longer two toasts by
  the fire. A title card ("Press Enter to begin"), then the chain the owner chose: **the
  dream** — bells, a crown in gold light, "Thou art King.", snatched away: "Not yet."; **the
  waking** — the dark lifts on him abed in his hovel, two lines of ink, and he gets up;
  **the oath** — a parchment that asks the year's great work and today's deed, so the Quest
  Board is not found empty; **the cold fire** — a gold waymark to his door and on to the
  Quest Board, the line "The fire is cold. Only a deed done will light it.", and a word when
  the first deed lights it. Enter hurries, Esc skips. Only a save begun from nothing sees it
  (`introOwed`; no saveVersion bump); `?intro=1` plays it again, and so does `intro` in the
  Proving Ground. No rule, reward or number changed. CROWNBOUND-Guide.docx rebuilt with it
  (python-docx was to hand), so The Day Book's and the six-to-six day's wording is in the
  .docx now too.
  New smoke scenario `intro`. After merging The Day Book and the six-to-six day, 24 of the
  25 scenarios passed first time (cloud container, headless Chromium, `SMOKE_WAIT=load`);
  `combat` failed twice on its overlapping-hit-flash check — the red was read 600ms after
  the bites, under two frames there — and passes now that the check waits for the red to
  go (up to 5s). `intro` and the render pass again on the final build.
  Seen only in a cloud container's software renderer (~3fps), not yet on the owner's screen:
  the motion — the crown's descent, the rise off the cot, the camera's swing behind him — was
  judged from slowed stills, and the bells are untested by ear.
  Details: "The Opening" under Noted decisions.

- [x] Post-v1 — "The Peg Rack" (2026-11-27), the owner: "add a place in the house to put the
  stick" (and chose: hang it up, go empty-handed). A peg rack on the wall by the hovel door;
  E hangs up the weapon in hand and takes it down again; empty hands cannot swing. The Chest
  panel says where it is; the Charter and build-guide.py mention it (the .docx not rebuilt).
  No saveVersion bump (absent `hungUp` = in hand). `house` smoke scenario checks it (rack
  screenshot → scripts/smoke-rack.png); `house`, `market`, `combat`, `body`, `proving` and the
  render pass (cloud container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the
  owner's screen.
  Next day — "The Full Rack" (2026-11-28), the owner: "make the rack hold all the weapons,
  not just one". Every weapon not in hand hangs on the rack, side by side; E at it opens a
  Weapon Rack panel (Take up / Hang up), and the Chest panel keeps only the larder. The
  wares' read-mores, the Charter and build-guide.py send the player to the rack. No save
  change. `house` (three weapons listed, all hung up, the cudgel taken up) and `market` (the
  stick ⇄ cudgel swap at the rack, the chest's one picture) rewritten; they, `body`,
  `proving`, `combat` and the render pass (cloud container, `SMOKE_WAIT=load`).

- [x] Post-v1 — "Many Deeds, Many Virtues" (2026-11-27): the Quest Board takes several
  daily deeds a day, together at most 16 hours, each paid in full (+25 XP, +10 coins) — the first one done still claims
  the day (stamina refill, the fire, the streak), the rest touch neither. Any quest — daily,
  weekly or monthly — may train more than one virtue: tick each in the picker and the XP is
  shared evenly (13 + 12, 9 + 8 + 8), shown before "Claim". The Sage may name two. A deed
  posted in error can be taken down. The Tome's deed list and the Chronicler name every
  virtue a deed trained. saveVersion 14 (the one daily slot becomes the day's list). Charter,
  opening oath, test-world `daily` command and CROWNBOUND-Guide.docx (rebuilt) say so.
  `quests` and `sage` smoke scenarios extended; `proving`'s farm check expects the day's
  deeds' coins. `quests`, `sage`, `rollover`, `fire`, `crown`, `spent`, `intro`,
  `proving` (on a re-run, after that fix), `chronicle`, `tome`, `guide` and the render pass
  (cloud container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's
  screen. Details: "Many Deeds, Many Virtues" under Noted decisions.

- [x] Post-v1 — "Ridge and Furrow" (2026-11-28), the owner: "make the farming look more
  realistic. and make the farm twice as big". The miller's strip is twice the ploughland —
  the same ten ridges, now long and broad as real medieval ridge and furrow — so a day's job
  and its pay are unchanged. Fresh ploughing is lumpy and strewn with clods and turned sod;
  sown ridges are harrowed fine; the corn is broadcast, not in rows, with arching leaves;
  dock, thistle and charlock among the shoots; bearded wheat that nods, a patch laid flat
  by the wind, poppies and cornflowers in it; stooks of paired, bound sheaves; straw lying
  on the stubble. A heavy wheeled plough and a harrow lie by the gate, and earth, seed and
  chaff fly as he works. Looks only; no rule or save change. `farm`, `spent`, `map` and the
  render pass (cloud container, headless Chromium, `SMOKE_WAIT=load`). Seen only in the
  software renderer, not yet on the owner's screen. Details: "Twice the size and true to
  the year" under "The Miller's Strip" in Noted decisions.

- [x] Fix — "Along the Ridge" (2026-11-28), the owner's three farming bugs. (1) Working one
  spot changed the whole ridge: now E sends him to the head of the ridge and he works his way
  along it, blow by blow, the ridge changing only as far as he has got. A movement key calls
  him off, keeping (and saving) the stretch done, and E later resumes where he left off.
  `farm.part` holds the begun ridges (no saveVersion bump). (2) The hoe was out of sight: he
  stood sunk in the ridge and his body hid the tool from behind. Now he walks the furrow side
  turned in to the crown, and the camera swings round to his side as each ridge begins.
  (3) He walked through the raised earth: he now walks on the ridges and furrows
  (`player.groundAt`). A ridge takes ~12s (`CONFIG.farm.workPace`). The day's job is
  unchanged, and so is the pay. The Charter and CROWNBOUND-Guide.docx (rebuilt) say
  so. `farm` was rewritten for it; it, `spent`, `body`, `intro`, `keys`, `proving`, `walk`,
  `hearth`, `guide` and the render pass (cloud container, `SMOKE_WAIT=load`).
  Not yet seen on the owner's screen. Details: "Worked along the ridge, standing on it"
  under "The Miller's Strip".
- [x] Post-v1 — "Thine Own Words" (2026-11-28), the owner: "in the what are you saving for
  part have the user type what they are saving for". The opening question's three preset
  buttons (A rainy-day fund / A great purchase / A lord's fortune) are gone; the player
  writes the goal in a "Saving for" box, and it is required there and when naming the next
  goal (no more silent "The Hoard"). No save change. `exchequer` and `reckoning` pass
  (cloud container, headless Chromium, `SMOKE_WAIT=load`).
- [x] Fix — "The Stick Laid Down" (2026-11-27), the owner: "if the stick is in hand make sure to
  put the stick down rather then the stick disapeering". Sat by the fire, the stick used to be
  hidden; now the weapon mesh itself moves from the fist into a group on the ground at his
  stick-hand side (player.js `layStick`, as he sits half down, placed for facing the flames),
  so a cudgel or quarterstaff lies there as it is, and goes back to the fist (`slot`) as he rises; empty-handed (the weapon on the peg rack) there is nothing to lay. Looks
  only; no save change. `hearth` checks it is shown, beside him, on the ground and flat;
  `hearth`, `body`, `combat`, `farm`, `house`, `spent` and the render pass (owner's machine,
  headless Edge).

- [x] Post-v1 — "The Plough" (2026-11-28), the owner: "make it so you can use the plow". The
  heavy plough laid by outside the field gate is no longer scenery. E at its handles takes
  them and it goes before him wherever he walks — turning like a cart, stopping at a fence,
  its wheels rolling, his fists on the handles; S draws it back, C sets it down. Wheeled in
  at the gate on a tilling day, E at a ridge ploughs it: he brings the plough round in the
  open field, draws it back to the head of the ridge and walks it down the crown with the
  share in the earth, the furrow turning dark behind it and clods flying. About half the
  hoe's time on a ridge; the same job, the same wage; the hoe still works for empty hands.
  Left anywhere, it stands there (solid) until the game is next opened. The gate now stands
  wider open, off the first ridge. No rule, reward or save changed; Charter and
  CROWNBOUND-Guide.docx (rebuilt) tell of it. New smoke scenario `plough`. All 27 scenarios pass, first time (cloud container, headless
  Chromium, `SMOKE_WAIT=load`); `plough` and `farm` again on the final build.
  After merging The Tally of Blows and The Miller's Introduction: `plough`, `miller`, `proving`
  and the render pass on the merge; `combat` fails one check there ("no damage number of 1 over
  the dummy", the number never seen within its 4s wait) — and fails the same way on plain
  `main` in this container, so it is not the plough's. Not looked into further.
  Seen only in the software renderer, not yet on the owner's screen; a real touch at the
  keys — how the steering feels — wants his hand. No oxen draw it (a build of its own).
  Details: "The Plough" under "The Miller's Strip" in Noted decisions.

- [x] Post-v1 — "The Neighbours" (2026-11-28), the owner: "Add 24 more houses to the villege
  dont, make all of the houses look the same, have a unique touch to each one of the houses,
  make sure to have it look like an actual villege for peasents in 1250 AD". Brackenley is a
  village now: twenty-four neighbours' houses about the green and down its lanes, on the
  knoll, among the birches, up at the wood's edge — low walls under steep thatch, no chimney
  among them, and no two alike: the reeve's long limewashed house with its own barn, the
  alewife's bush on a pole, the smithy, the potter's kiln, hemp and flax, a wright's yard, a
  turf hut, a stone house by a well, a house built this year, geese on a pond, a long house
  with the oxen under the same roof, cruck gables, a dairy, a cob croft under bracken thatch,
  bee skeps, a sheepfold, a cart hovel, a leaning cottage shored up, a bread oven, pigs, a
  roof half re-thatched, the pinfold, a charcoal mound, a pollard ash. Smoke rises from their
  roofs; after dark their doorways and windows show firelight. They are scenery — solid, but
  no door opens and nobody is seen at home (v2's villagers will move in). The map has a third
  zoom, The Village, where every roof reads whose it is. Also new, because the houses needed
  them: a collider turned on the map, a path-finder that will not start a walk inside a pen,
  and a camera that is drawn in rather than let a house hide the player. No rule, reward or
  save change. New smoke scenario `village`. All 28 scenarios pass, first time, on the build
  with `main` merged in (cloud container, headless Chromium, `SMOKE_WAIT=load`), and a way home
  is found from every spot a man can reach. Each house was built in rounds on the bench by its
  own builder; the fresh-eyed review planned for each was cut short when the session's model
  ran out its week's usage, so Claude looked over all 24 on the bench and in the game, and a
  second model reviewed the engine and kit code (it found the camera passing into a house when
  his back was to a wall — put right). Seen only in the software renderer, not yet on the
  owner's screen; the frame rate on a real GPU is not measured, and night in the lanes wants
  his eye. CROWNBOUND-Guide.docx rebuilt. Details: "The Neighbours" under Noted decisions.

- [x] Post-v1 — "The Tally of Blows" (2026-11-28), the owner: "Add a damage counter for each
  hit on the dummy." Each blow that lands on the dummy throws up its damage — a gold number
  ringed in ink that pops, rises about a unit and fades in under a second, a little scattered
  so a flurry doesn't stack. Heavier weapons show bigger, warmer numbers. src/ui/damage.js
  (DOM in #hud, projected each frame after the camera, like the prompt tag); the digits are
  set in Palatino Linotype, not IM Fell, whose old-style figures make a 1 a short "I".
  Reduced motion holds the number still and only fades it. Rats show none (not asked).
  Looks only; no rule or save change. `combat` checks it; `combat`, render, `body`, `walk`,
  `keys` and `proving` pass (owner's machine, headless Edge); after merging The Neighbours, `combat`, render and `village` pass on the merge. Not seen in a visible pane.

- [x] Post-v1 — "The Miller's Introduction" (2026-11-28), the owner: "Add an introduction for
  the miller when you first meet him in the game." The first time the player comes near the
  miller, a card opens with his portrait and his own words: who he is, the two coins a tail
  for the granary's rats, the strip to the north-east and its wage, and that his coin will
  fill the purse but make no one a better man. Enter, Esc or "Well met, miller" closes it;
  it is said once a save (`met.miller`, no saveVersion bump — older saves are introduced
  once too). The test world's `reset miller` plays it again. Fixed with it: the miller's
  E-prompt now truly follows him on his rounds. CROWNBOUND-Guide.docx rebuilt. New smoke
  scenario `miller`; it, `alive`, `combat`, `intro`, `proving`, `guide`, `spent` and the
  render pass (cloud container, headless Chromium, `SMOKE_WAIT=load`; `miller` failed once
  before the prompt fix, on E beside the walking miller). After merging The Tally of Blows,
  `miller` and the render pass on the merge; `combat` fails there on that feature's own
  check ("no damage number of 1 over the dummy") — and fails the same way on plain `main`
  without this work, in this container: the number lives under a second, two or three
  frames of the software renderer. Seen only in the software renderer, not yet on the
  owner's screen.
  Details: "The Miller's Introduction" under Noted decisions.

- [x] Post-v1 — "The Chapwoman's Hours" (2026-11-28): the chapman is a chapwoman, and she
  comes every day. A little before 8 AM she leads her mule and cart up the east road into the
  village — wheels turning, the mule walking, her hand on his cheek-strap and her staff in the
  other — pulls onto her pitch by the path, steps round to her wares, and the stall opens at 8.
  At 5 PM she packs up and leads them on down the west road, past the Charter post and the
  Tome, and out of sight a minute and a half later. If he is at her wares at five she waits
  for him; if he stands in the road ahead of the mule she stops. Every in-game word (Charter,
  map, shop, wares, test-world `market`) and CROWNBOUND-Guide.docx (rebuilt) give her hours;
  market days are gone. No rule, reward or save change. New smoke scenario `cart`. Cloud container, headless Chromium, `SMOKE_WAIT=load`: 26 of the 28
  scenarios passed on the branch before `main` (The Miller's Introduction) was merged in; `cart`
  then failed its new empty-pitch check (written after that build — fixed: no nod from an empty
  pitch) and `combat` its damage-number check, which fails the same way on plain `main` in this
  container (not this change's). On the merge, `cart`, `alive`, `miller`, `market`, `guide` and
  the render pass. `promptOffered()` (smoke.mjs) now waits two frames and for a shown prompt: a
  hidden prompt keeps its last words, and `alive` read the chapwoman's old prompt as the miller's.
  After merging The Plough as well: `cart`, `plough`, `guide`, `spent` and the render pass.
  Seen only in the software renderer, not yet on the owner's screen; the walk was judged from
  stills. Details: "The Chapwoman's Hours" under Noted decisions.

- [x] Post-v1 — "The First Friend" (2026-11-29), the owner: "make the women who lives their the
  first elite NPC, she will sometimes be sewing outside and … you can knock and she opens the
  door if shes in the house. her first role is to be your friend." The woman of the flax garth
  is the first of the folk: **Mabel**. By the clock she sits sewing on a bench at her door or
  is within; she walks between the two in plain sight. A stranger who comes near is called to
  ("Well now — I've not seen your face before. Are you my new neighbor?"), and the talk that
  follows — in a speech box, his replies chosen with E or the number keys — is the
  introduction the owner wrote, put into her voice: he has come from afar and spent the last
  of his coin on the hovel; she gives her name and asks his; he TYPES it (the character is
  named here: it stands over his rank, and the Tome can rewrite it); she is glad to meet him by
  name and is "never far"; he says goodbye. After that she is a friend: E at her is a visit (a
  greeting by the hour, what she is making, a word of advice by how his day stands), and when
  she is indoors E at her door knocks — three raps of his fist — and she comes to it, a
  rushlight in her hand after dark. Her door is the first of the neighbours' that opens (he
  still cannot go in). A talk pays nothing. No rule, reward or number changed; `name` and
  `folk` are new optional fields of the save (no saveVersion bump). New: src/folk/ (figure.js,
  flaxwife.js, flaxwifeTalk.js), src/ui/talk.js, a live door and named places in the cottage
  kit, the folk bench. Charter ("Thy Neighbors"), CROWNBOUND-Guide.docx (rebuilt) and the
  Proving Ground (`neighbor …`, `name …`) say so. New smoke scenario `neighbour`; `combat`'s
  damage-number check hardened (it could not pass at a slow frame rate). Built with two review
  rounds: a design panel while the wiring was being finished (staging, integration,
  period-and-voice, the figure, the test plan — her lines and her dress are the period
  reviewer's; how she sits, steps and turns her head is the figure reviewer's, who measured
  each fault and handed back patches), and an adversarial review of the finished change in
  four areas (the talk's staging, her body in the world, everything else the change touched,
  her words), each reviewer running the real modules in plain node: one fault of the last
  hour's making (a call heard out for its nine seconds was never taken down) and eleven small
  ones, all put right; the area of regressions came back clean (the other 23 houses piece for
  piece, the player's joints bit for bit, the true save untouched). `main` had moved meanwhile
  (The Miller's Introduction, The Plough, The Chapwoman's Hours): merged, her advice taught
  the chapwoman's hours, a man wheeling the plough left uncalled, and the merge itself
  reviewed (five small things, put right). All 32 runs of the suite (its 31
  scenarios and the render) pass on the merge with `main` (cloud container, headless Chromium,
  `SMOKE_WAIT=load`, run from a worktree); after the last small fixes — her words, the E key
  against a plough left by her bench, the hour of her word about the cart — `neighbour`,
  `plough`, `cart`, `market`, `house`, `miller`, `village` and the render pass again on the
  final build. Seen only in a cloud container's
  software renderer, not yet on the owner's screen: her walk, the door's swing, the knock and
  the night light were judged from stills, and the knock and the door are untested by ear.
  Details: "The First Friend" under Noted decisions.

- [x] Post-v1 — "The Wayside House" (2026-11-29), the owner: "the smith is going to be in a
  different city, change this house to just a normal looking house with no occupation." The
  smithy on the north knoll is now a plain family home: daub under straw, beans and peas in a
  wattled garth, the winter's wood under the back eave, hay, two hens, and a dog-rose climbing
  the wall by the door over a bench. Forge, anvil and grindstone gone; id `smith` → `wayside`;
  the map reads its new line. The smith's town is an idea in IDEAS.md, not built. No rule or
  save change. CROWNBOUND-Guide.docx rebuilt. Photographed on the house bench; `village` and
  `sky` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the
  owner's screen.

- [x] Post-v1 — "The Clerk Goes Home" (2026-11-30), the owner: "have this house be the clerks
  house and make sure he walks back home and goes to bed during night time." The wayside house
  is the Exchequer clerk's home. At dusk (6:30 PM) he shuts his ledger, comes out of the booth's
  open side and walks home up the green; his door opens for him and shuts behind him; at 8 PM
  his windows go dark — he is abed. At 7 AM he comes out of his door, pulls it to, and walks
  back to his counter. He will not leave while the Treasury is open, and the Treasury opens at
  any hour. Looks only; no rule, reward or save change. New: src/scene/clerk.js, `CONFIG.clerk`,
  a per-house window glow (village.js `setGlow`), the clerk lifted out of the booth's bake,
  `tp clerk`. CROWNBOUND-Guide.docx rebuilt. New smoke scenario `clerk`; it, `alive`,
  `exchequer`, `village`, `sky`, the render, `proving`, `cart`, `neighbour` and `house` pass
  (cloud container, headless Chromium, `SMOKE_WAIT=load`). Seen only in the
  software renderer (stills of him walking, at his door, his house lit and dark), not yet on
  the owner's screen. Details: "The Clerk Goes Home" under Noted decisions.

- [x] Post-v1 — "Left Undone" (2026-11-30): a deed not done no longer vanishes at midnight.
  Next morning it waits at the top of the Quest Board: carry it to today, make it smaller (a
  first step — suggested once it has gone undone two days), or let it go, with an optional
  one-tap reason (too big, forgot, no time, didn't want to). The board then shows what most
  often stops him and one thing to try. Nothing is paid or taken either way. New optional
  save fields `quests.unfinished`, `misses` (no saveVersion bump). Charter, Mabel's advice and
  CROWNBOUND-Guide.docx (rebuilt) tell of it. New smoke scenario `undone`; `quests` checks the
  morrow's waiting deeds. `undone`, `quests`, `rollover`, `guide`, `proving` and `neighbour`
  pass (cloud container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's
  screen. Details: "Left Undone" under Noted decisions.

- [x] Post-v1 — "Her Story" (2026-11-30): Mabel is a widow, and tells how she came by her
  house — Hugh's death, the heriot, keeping the garth by free bench, flax in place of barley,
  and why she will not wed again. A visit's third question. No rule, reward or save change.
  `neighbour` checks the new question and the story. Details: "Her Story" under Noted
  decisions.

- [x] Post-v1 — "The Clerk's Wife" (2026-11-30), the owner: "give the clerk a wife, who lives in
  his house with him" — and, of the roles offered, "she keeps the household purse". **Agnes**
  lives with the clerk (Walter, she calls him) in the wayside house. By day she sits shelling
  peas on a low bench under the rose by their door — veil and wimple, a green gown, a tally at
  her girdle — or is within and comes to a knock, a rushlight in her hand after dark. Greet her
  once; after that each visit asks what coin came in, went out or was put by today, how much
  and what for, and cuts it straight into the Treasury's day book — no panel to open. It pays
  nothing. Mabel's body code became the shared src/folk/housewife.js; the clerk and his wife
  share one door (village.js `shareDoor`). `folk.clerkwife` is a new optional save key (no
  saveVersion bump). Charter, CROWNBOUND-Guide.docx (rebuilt) and the Proving Ground (`wife …`,
  `tp wife`) say so. New smoke scenario `clerkwife`. Details: "The Clerk's Wife" under Noted
  decisions.

- [x] Post-v1 — "The Thatcher" (2026-11-30), the owner: "have the thatcher be an NPC". The
  thatcher by the field lane, **Roger**, is the third of the folk. By day he is up on his own
  roof, new-laying the front slope: he climbs rung by rung up a short ladder at the eave and on up
  the one on the thatch, lays straw and beats it home with his leggett, and now and then climbs
  down for another yealm from the stack and carries it up on his shoulder. His roof goes on a
  course a real day — twelve days from a save's first day with him — and the ladders move along it;
  then it is done and the ladders are put by. Of an evening he sits on his stool at his door
  pointing spars; at night a knock brings him to his door. He calls down to a stranger; E at the
  ladder's foot calls him down to talk: an introduction, then a friend's visits (the roof, a saying,
  his craft). A talk pays nothing. New: src/folk/man.js, thatcher.js, thatcherTalk.js; the folk code
  in main.js made a table of neighbours; `thatch.begun` (no saveVersion bump); `c.today` for a house
  that changes by the day; marks that carry data. Charter, CROWNBOUND-Guide.docx (rebuilt), the
  Proving Ground (`thatcher …`, `roof …`). New smoke scenario `thatcher`. Built in a worktree of its
  own (another session was at work in the main checkout). Owner's machine, headless Edge, the
  whole suite (33 runs): 29 passed first time; `clerk` passed alone (a harness timeout under a
  second session's suite); `plough` failed on a race in the scenario — `promptSays` read the
  prompt left from where the player had been before he was moved, at ~4 frames a second — and
  passes now that it waits two frames first (as `promptOffered` does); `farm` (ridges 1, 4, 6, 8
  never finished) and `intro` (the dream never snatched away) failed alone and fail the same way
  on plain `main` at that frame rate — not this change's, not looked into further. After merging
  The Clerk's Wife (the clerk is called Walter, so the thatcher became Roger), the render,
  `thatcher`, `clerkwife`, `neighbour`, `clerk`, `village`, `proving`, `guide` and `plough` pass
  on the merge. Seen in the Browser pane on the real GPU (the climb, the work, the trip for a
  yealm, the stool, the knock, the roof at 18 courses and done); the motion is not yet judged
  by the owner, and the door's and the straw's sounds are untested by ear. Details: "The
  Thatcher" under Noted decisions.

- [x] Post-v1 — "The Miller's Night" (2026-11-30), the owner: "make the miller go into his shed
  at night to sleep." He had no shed, so one stands in the grass behind his granary: planks on a
  stone footing, thatched, a straw pallet within, its door toward the yard. From 9 PM till 6 AM
  (`CONFIG.miller`, by the player's clock) he sleeps there: at bedtime he leaves his rounds,
  goes round the granary's south corner to the shed, stands aside while its door swings out,
  goes in and pulls it shut; in the morning he comes out, shuts it behind him and goes back to
  work. A load at night finds him already abed. While he sleeps he notices no one, his
  introduction waits for the morning, and E at the shed hears him snore. The shed is solid,
  the Map draws it with his hours, and the Charter and CROWNBOUND-Guide.docx (rebuilt) say so.
  No rule, reward or save change: the rat bounty and the strip's wage are paid as before. New:
  src/scene/millerday.js, errands on the stroll (alive.js), `buildMillerShed`, `?miller=in|out`.
  New smoke scenario `shed`. `shed`, `alive`, `map`, `spent`, `village`, `farm`, `sky` and the
  render pass pass (cloud container, headless Chromium, `SMOKE_WAIT=load`); `miller` and
  `combat` failed once each when run three suites at a time (the wave's toast read early;
  the dummy's damage number and the respawn — not the miller's part, which passed) and both
  passed run alone. Seen only in the software renderer, judged from stills, not yet on the
  owner's screen. Details: "The Miller's Night" under Noted decisions.

- [x] Post-v1 — "When & Where" (2026-12-01): any deed waiting on today's board can be given a
  time and place ("after class, at the library"), shown under it; a deed carried over or made
  smaller is asked for one at once, and a deed left undone shows the plan it had so he can
  judge it. Mabel holds him to it. Nothing paid or taken; optional `plan` field (no saveVersion
  bump). Charter and CROWNBOUND-Guide.docx (rebuilt) tell of it; `undone` smoke scenario checks
  it (screenshot → scripts/smoke-plan.png); `undone`, `quests`, `guide` and `neighbour` pass
  (cloud container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's screen. Details: "When & where" under "Left Undone".

- [x] Post-v1 — "The Pattern" (2026-12-01): the Tome reads back the last 30 days — daily deeds
  done of those posted, done with a when & where against without, what the deeds done trained
  (and which virtue none did), and why the rest slipped, with one thing to try. Read-only,
  pays nothing; completed dailies and misses now note `planned` (no saveVersion bump). Charter
  and CROWNBOUND-Guide.docx (rebuilt) tell of it; `undone` smoke scenario checks it (screenshot
  → scripts/smoke-pattern.png); `undone`, `tome`, `quests` and `guide` pass (cloud container,
  headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's screen. Details: "The
  Pattern" under "Left Undone".

- [x] Post-v1 — "The List at a Key" (2026-12-01), the owner: "in the proving ground make the key p
  bring upp all of the different commands". In the test world, P opens the command line with
  every command already listed (the same list `help` gives, read from its top); the banner says
  so. P does nothing in the true world. No rule or save change. CROWNBOUND-Guide.docx rebuilt.
  `proving` checks it and passes (cloud container, headless Chromium, `SMOKE_WAIT=load`).

- [x] Post-v1 — "The Miller Speaks" (2026-12-01), the owner: "Have the miller actually talk to
  you instead of the text pop up". The miller's introduction is no longer a card: he stops the
  player, turns to him and talks in the speech box the folk use — who he is, two coins a tail
  for the rats, the strip's wage — with replies to choose, his head working as he speaks, and a
  toast after (E for the tally, M for the strip). Same words and numbers as the card, same
  once-a-save rule (`met.miller`); no save change. src/ui/miller.js, its panel and CSS removed;
  new src/folk/millerTalk.js, `meetMiller` (main.js), makeStroll `attend`, makeAlive
  `speaking` / `nod`. `miller` smoke scenario rewritten for the talk. CROWNBOUND-Guide.docx
  reworded. Details: "The Miller's Introduction" under Noted decisions.

- [x] Post-v1 — "Mabel Notices" (2026-12-01): on a visit, after her greeting, Mabel speaks of
  his deeds by name, once a day — glad of one that slipped and is done at last, gentle about
  one left on the board, a nudge to make one small that has followed him two days, and his
  own when & where held up to him. Never a scolding. Pays nothing; `folk.flaxwife.noticed`
  (no saveVersion bump). Charter and CROWNBOUND-Guide.docx (rebuilt) tell of it; the `undone`
  smoke scenario checks it; `undone`, `neighbour` and `guide` pass (cloud container, headless
  Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's screen. Details: "Mabel notices"
  under "Left Undone".

- [x] Post-v1 — "Her Bed" (2026-12-01), the owner: "make the clerk's wife go to bed too". Agnes
  sits up a while after the clerk has turned in (indoors from 8 PM, still answering a knock with
  a rushlight); at 10 PM she goes to her bed, the last light goes out in the wayside house, and
  till she is up at 6:30 a knock is his three raps and no one comes ("The house is dark — Agnes
  and Walter are asleep"). The house's windows now go dark only when both are abed. No rule,
  reward or save change; the Exchequer's counter still takes the day's coin at any hour. Charter
  and CROWNBOUND-Guide.docx (rebuilt) say so. `clerk`, `clerkwife` (alone), `village`, `sky` and
  the render pass (cloud container, headless Chromium, `SMOKE_WAIT=load`); after merging The
  Miller Speaks: `clerk`, `proving`, `shed`, `miller` (alone) and the render pass; `clerkwife`
  then failed once alone on its DAYTIME knock (her greeting not seen within its 9 s) — replayed
  by hand on the merged build, the knock at 1 PM brings her greeting in ~5 s and at 11 PM no one
  comes and the asleep line is told, so the wait, not her door. `neighbour` fails its
  check after the reload ("a friend's door offers … knock at Mabel's door" — the prompt read
  inside 5 s of a reload) on plain `main` too, and here also the greeting that follows; a knock
  at Mabel's door replayed by hand on both builds behaves the same to the second (prompt in
  ~0.9 s, her greeting at ~5 s), so the scenario's wait, not her door. Not yet seen on the
  owner's screen. Details: "Her bed" under "The Clerk's Wife" in Noted decisions.

- [x] Post-v1 — "The Householders" (2026-12-01), the owner: "Add NPCs to all of the houses that dont
  have them to make the world feel more alive." Every house in Brackenley has someone at home now.
  The twenty-one that stood empty each have a villager with a name and a trade: Gilbert the reeve,
  Alice the alewife, Osbert the potter, Adam the wright, old Godwin in his turf hut, Edith by her
  well, young Tom at his unfinished house, Maud the goose-wife, Stephen the ploughman, Joan of the
  orchard, Margery the dairymaid, Emma the cottar, Simon the beekeeper, Hob the shepherd, Jordan the
  carter, old Sibyl the herb-wife, Lettice the baker, Edric the swineherd, Piers the hayward, Grim
  the collier and Ralph the woodward. By the player's own clock each is out at work about their
  yard by day — feeding a kiln, churning, hewing a beam, drawing water, forking hay, weaving a
  hurdle — going from one job to the next; at ease by the door of an evening (some spinning, three
  sat on their benches); and within at night, behind a door that opens and shuts for them. They
  look up as he passes. E greets one, and they say who they are; after that a visit — what they are
  about (by what he finds them doing), the village's news, and one question each answers from how
  his real day stands. A knock at night is answered through the door. A talk pays nothing. New:
  src/folk/households.js, householder.js, chores.js, skin.js (one draw call a villager),
  yardpath.js, householdWords.js, householdTalk.js; a `live: 'flat'` door for walls that cannot be
  cut, and every house's front door live; `CONFIG.householders`; `?village=in|out`; the house
  bench's plan, the chore bench and the household bench; `folk.<house id>` (no saveVersion bump).
  Charter, CROWNBOUND-Guide.docx (rebuilt) and the Proving Ground (`villagers …`, `tp <house>`) say
  so. New smoke scenario `households`; every other scenario keeps them indoors (`&village=in`).
  The whole suite on the merge with `main` (The Miller Speaks, Her Bed, Mabel Notices) — cloud
  container, headless Chromium, `SMOKE_WAIT=load`, nothing else running: 34 of its 38 runs pass,
  `households` among them. The four that fail — `neighbour` (a friend's door after the reload: its
  prompt, and her greeting), `clerkwife` (a stranger's prompt; her greeting at a daytime knock),
  `miller` (his word after the talk) and `intro` (the dream's snatching, the waking's lines) — fail
  the SAME checks on plain `main` (b1ea17b), built in a worktree and run back to back with this
  branch in the same container: the suite's waits there, not this change (the entries above say as
  much of the first two). They were put right the same day (Fix — "What Came and Went", below). Measured: a
  view of the green with everyone out costs 11 draw calls and 9,400 triangles more than the same view
  with them kept in; the `village` scenario's view is 129 calls (it was 130 before any of this — the
  door leaves folded into one mesh paid for the doorways). Reviewed three times while it was built,
  all read-only: an engine review and a words review, each running the real modules in plain node,
  and then six lenses on the merge with a skeptic set on every finding. None found a crash, a way to
  be paid, a change in the three elders (their joints bit for bit over thousands of frames) or in
  any house's stream of chance; what they did find — a stop-start walk, two neighbours crossing at
  the well, doors drawn as 47 meshes, two cold houses lit, stations a pace from their things, lines
  the game itself made false — is put right, and told under Noted decisions.
  Seen only in a cloud container's software renderer, not yet on the owner's screen: their walk and
  their work were judged from stills, the frame rate on a real GPU with skinned figures is not
  measured, and the new sounds (an axe's chop, a mallet's tap) are untested by ear. Details: "The
  Householders" under Noted decisions.


- [x] Fix — "Face to Face" (2026-12-01), the owner: "The thatcher doesnt look at you when he is
  talking to you, fix it. also only have him talk to you if you approach him, and dont have him
  ask you your name". Roger now turns to face the man he talks to (come down off his ladder, he
  stood turned to it and his head gave up the look); he calls down to no one — E at his ladder's
  foot brings him down; and he never asks a name: the man tells him the one Mabel had ("I'm
  Wat"), or none if he has none yet. No rule, reward or save change. Charter unchanged (it already
  said "call up to him"); build-guide.py reworded and the .docx rebuilt. `thatcher` (rewritten
  for it), `neighbour` and `proving` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`).
  Seen in the smoke suite's still of the talk, not yet on the owner's screen. Details under "The
  Thatcher".

- [x] Fix — "Only Mabel Asks" (2026-11-30, carried onto main 2026-12-02), the owner: "From now on
  the only charecter that asks your name in the villege is malbel ... i would tell agnes my name is
  jacob." Agnes no longer asks a name or shows a name box: after she names herself and Walter, his
  reply tells his own ("Good to meet you, Agnes. My name is Jacob."), and she greets him by it
  (as Mabel's new neighbor, if Mabel has met him); with no name yet he only says "Good to meet you"
  and is met without one. (Roger's half of the same request landed separately as "Face to Face".)
  The commit was made on Nov 30 but never pushed; it was re-applied to the current code. Charter
  (rules.js), build-guide.py and the `clerkwife` scenario say so. A neighbor added later should do
  the same: ask no name, let the reply tell it. No rule or save change.

- [x] Post-v1 — "Quick Plans" (2026-12-01): the when & where box made quick, in place of a
  Google Maps the owner had asked about (Claude advised against it; he chose the three
  alternatives offered). One tap for a time and one for a place — his own, learned from the
  plans he writes, then a few to begin with; each place wears a small ink mark (a book for the
  library, a racket for the courts); and a deed with a plan has "Add to my calendar", opening
  Google Calendar with the deed, a likely hour and the place filled in. Nothing paid or taken;
  `planChips` is a new optional save field (no saveVersion bump). New: src/state/plans.js,
  src/ui/placeIcons.js. Charter and CROWNBOUND-Guide.docx (rebuilt) say so. `undone` checks it
  and passes, and `quests` (cloud container, headless Chrome, `SMOKE_WAIT=load`). The link was
  not followed into a real Google account (no browser signed in here). Not yet seen on the
  owner's screen. Details: "Chips, marks and the calendar" under "Left Undone".

- [x] Post-v1 — "The Bounty Taken Down" (2026-12-01), the owner: "make a way to take down the
  weekly goal." A weekly bounty not yet done has a "Take down" button on the Quest Board, as a
  daily deed has: the bounty is cleared (`removeWeekly()`, state.js — never one already done) and
  the box to post another comes back the same week. Nothing paid or taken. The monthly campaign
  got the same the same day (`removeMonthly()`; the owner: "do the same for the monthly
  campaign"). No save change. CROWNBOUND-Guide.docx rebuilt. `quests` checks it and
  passes (owner's machine, headless Edge).

- [x] Fix — "No Banner" (2026-12-01), the owner: "in the proving ground remove the thing that says
  proving ground in the top". The test world's banner (its name, the keys, the moved clock, Leave)
  is gone; the tab's title still says "the Proving Ground", `leave` and the Tome go back, and
  `time` still tells the moved clock. No rule or save change. CROWNBOUND-Guide.docx rebuilt.
  `proving` updated (checks the tab's title instead).

- [x] Fix — "What Came and Went" (2026-12-01): the four smoke scenarios that failed on `main` in a
  cloud container pass again — `miller`, `intro`, `neighbour` and `clerkwife`. Two causes, both the
  suite's, not the game's: toasts and captions that came and went while the page was frozen by a heavy
  frame (now read from `window.__seen`, a record the page keeps from its first instant — see Session
  notes), and waits too short for ~3 frames a second (a knock answered, a prompt after a reload: the
  speech box's line now waits 20 s, a prompt 15 s, the keys after a goodbye are waited for rather than
  read 700 ms later — `main` had lengthened the same waits in two other sessions meanwhile, and its version was kept at the merge, as was its own toast log in `miller`). The game is unchanged. The four, the render and `combat` pass (cloud container,
  headless Chromium, `SMOKE_WAIT=load`, each alone).

- [x] Post-v1 — "The Vow" (2026-12-01), the owner, of ten ideas he was given for helping with
  addictions: "Implement ideas 1 through 5 and 10". A candle stands at the end of the pot shelf in the
  hovel. E there swears a vow — a thing he keeps from, or cuts down to so many times a week, named
  however he likes (in code, if he would rather) — and counts the days kept, this month and in all,
  never back down. The last seven days are seals to tap: kept, slipped, or how many times. A slip is
  looked at the next morning: what came before it (tired, lonely, bored, stressed, with friends,
  hungry — one tap), one thing to try, and "the vow still stands". When the pull comes, "I feel the
  pull" lights the candle: it burns ten minutes on the shelf and under the streak, the panel breathes
  with him (in four, out six), offers his own things to do instead and his if-then plans, and "it
  passed" — or he gave in, and nothing is taken. If-then plans on the When & Where chips; the pattern of
  the pulls; his sleep after a day kept beside his sleep after a slip; the coin it kept from going out,
  put into savings at the panel or by the clerk's wife, who asks after it once a day. It pays nothing
  and takes nothing, writes nothing into the history (so neither the Sage nor the Chronicler hear of
  it), and the Scribe's copy leaves it out unless ticked. One line of caution about stopping drink or
  pills all at once. New: src/state/vow.js, src/ui/vow.js, `CONFIG.vow`, `vow` in the save (no
  saveVersion bump), the candle in the hovel, `#hud-candle`, the rest card's "The Vow", the Proving
  Ground's `vow` and `tp candle`. Charter ("The Vow") and CROWNBOUND-Guide.docx (rebuilt) tell of it.
  New smoke scenario `vow`. `vow`, `house`, `market`, `rollover`, `tome`, `guide`, `proving`, `spent`,
  `clerkwife`, `exchequer` and the render pass (cloud container, headless Chromium, `SMOKE_WAIT=load`,
  one at a time). `house` first failed: the candle's E reached the corner where the chest is opened —
  its spot was moved a step toward the ledger (`HOVEL.candle.reach`), and `house` and `market` (which
  opens the chest from the same corner) pass since. Seen only in the software renderer, not yet on the
  owner's screen; the candle on the shelf and the panel's breathing judged from stills.
  Details: "The Vow" under Noted decisions.

- [x] Post-v1 — "The Road to the Next Rank" (2026-12-02), the owner: "add a bar to indicate how
  close you are to the next level up for example how close I am to becoming a squire." Under the
  rank's title in the HUD, a thin gold bar fills from the current rank's threshold to the next
  ("4 levels to Squire · 8 of 12"); each virtue's XP counts as a fraction of a level, so it moves
  with every deed. Hidden once crowned. config.js `rankProgress(stats)` (pure), hud.js
  `setRankProgress`, `#hud-rankup`. No rule or save change. The render and `tome` pass (cloud
  container, headless Chromium, `SMOKE_WAIT=load`). Not yet seen on the owner's screen.

- [x] Fix — "Plain Speech" (2026-12-02), the owner: "cut the old english vocabulary turn it to
  modern, its too confusing. Keep the names of the players." Every word the player reads is plain
  modern English: no thee/thou/thy, -est verbs, morrow, abed or "Well met"; the chapwoman is the
  peddler; the Treasury's verdicts read Strong / Steady / Losing. Every name is kept (people,
  places, the in-world things, virtues, ranks). The Chronicler is asked for plain prose. No rule,
  reward, id or save key changed. CROWNBOUND-Guide.docx rebuilt. The whole suite, 37 runs, passes
  (cloud container, headless Chromium, `SMOKE_WAIT=load`; `intro` on a re-run after its oath check
  was taught the new words). Details: "Plain Speech" under Noted decisions.
- [x] Post-v1 — "The Calendar" (2026-12-02): the Quest Board's daily deeds live on a calendar.
  Today and the next six days, hour by hour: choose an hour, write the deed and where — the place
  is written under it in the same box — and the box takes the colour of the virtue it trains
  (Athleticism red, Intelligence blue, Wisdom yellow, Influence purple; a second virtue as a band).
  The Sage (Claude Haiku 5.5) names the virtue as a deed is set — only while a judgment costs under
  0.005¢, priced before every call (~0.002¢ each) — or the player does. Open a deed to move it,
  change its virtue, take it down, send it to Google Calendar, or mark it done on its day. A deed
  set ahead comes onto the board on its day. The when & where box and its chips are gone; a carried
  deed is asked its hour on the calendar. Fixed on the way: the Sage and the Chronicler read a
  reply's first block, which on Haiku 5.5 can be a thinking block. `quests.ahead` and a deed's
  `hour` / `where` / `virtues` are new optional fields (no saveVersion bump). Charter, Tome and
  CROWNBOUND-Guide.docx (rebuilt) say so. `quests`, `undone` and `sage` rewritten; `rollover`,
  `crown`, `spent` and `intro` set and complete their deeds on the calendar (the suite's `setDeed`
  / `completeDeed`, words put in whole — typed, a deed took over a minute at ~3 frames a second).
  `quests`, `undone`, `sage` (on its second run, after a fix to the scenario: its day was full),
  `rollover`, `crown`, `spent`, the render, `tome`, `guide`, `chronicle`, `proving`, `intro` and
  `households` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time). Seen
  in the suite's stills and a bench look, not yet on the owner's screen; never tried against the
  real Anthropic API (no key here — the stub answers as Haiku 5.5 would). `main` moved under it
  (Plain Speech): merged, and the calendar's words put into plain modern English with the rest
  (no thee/thy; "color" as the player reads it). Details: "The Calendar" under Noted decisions.

- [x] Post-v1 — "Highstrand University" (2026-12-02): the owner's university on the summit of the
  Grimfells, and the roads to it. Brackenley is no longer the only place: the Map's roads (M) lead
  east to Hollin Cross — the horse dealer's yard, a scene of its own, where Hugh sells a horse for
  150 coins — and north from there up the west shore of Lake Laney to Highstrand, told on the map
  as the journey goes (on foot or, faster, riding). Highstrand: a level summit ringed by a parapet,
  the gatehouse where Counselor Maren congratulates him and asks the owner's question (a major in
  mind · help picking one · general education), an avenue of cypresses to the Great Lawn and its
  fountain, tan sandstone castle architecture with copper-capped towers and ivy, the halls still to
  come in scaffolding, and the Hall of Computer Science — two storeys, a grand stair to a gallery,
  four classrooms with four professors, a copper dome, and an ivy-hung bridge from the upstairs
  north room over the path to the Library Keep's reading room. Ten classes (CS 101–104, 201–203,
  301–303), 51 written lessons, 90 exercises: taught in the classroom at a desk (board, checks,
  notes, explain-it-back, the slate — a full-screen editor that really runs the code —, pauses for
  questions, homework onto the Quest Board, the lesson logged as a deed of Wisdom). Questions to the
  professor typed or spoken (hold V), answered by Claude under the Sage's key. A notebook to take
  out of the game (Markdown). New: floors and stairs (floors.js), colliders with heights, sitting at
  a desk, places beyond the village (main.js enterPlace / travelTo), the horse (horse.js). No
  saveVersion bump: `travel`, `horse`, `school` are optional. Details: "Highstrand University" under
  Noted decisions. Verified headlessly: `node scripts/lessons-check.mjs` (all good: 51 lessons, 90
  exercises), the slate's bench (14 scenes, the runner in parity with lessons-check), the campus,
  Hollin Cross and horse benches, and the `university` smoke scenario (see Session notes). Not yet on
  the owner's screen; never tried against the real Anthropic API or a real microphone (no key, no
  microphone in the container).

- [x] Post-v1 — "The Mountain Campus and the Library under the Falls" (2026-12-02, the owner's
  second message of the day): the professors on Sonnet 5.5 at medium effort; the horse kept at 150
  coins; no stamina spent and no fighting at Highstrand (his stick slung on his back). The campus
  rebuilt INTO the summit: terraces at five levels with retaining walls and the crag's faces between
  them, a grand stair from the gate terrace up to the lawn, the halls still to come on terraces and
  a knob of their own, an east platform on arched piers, bridges and footbridges, eight look-outs
  that name what is in sight (Lake Laney and Kingsholt, the sea, the road to Hollin Cross, the river,
  the Brackenwood). A waterfall from the crag into a pond he can swim in, with a diving rock at two
  heights; the stream it spills into goes over the mountain's western edge and down to a river. The
  player wades, swims (breaststroke, the crawl), ducks under, climbs out and dives head first. The
  Library under the Falls, carved into the rock behind the falls, reached three ways (swimming under
  the falls, the ledge through them, the dry door to their right): ten class shelves whose books are
  the classes' own lessons, Further Reading (free real books and courses), study carrels with review
  cards, computers (a free workbench) and printers whose papers are kept, read, downloaded — made to
  be handed between players one day — and the librarian, Aldous Penn. The Library Keep became the
  Belvedere. The campus's sky is turned to its own compass (createSky `turn`). Built by four agents
  in worktrees and merged. No saveVersion bump (`papers`, `library` optional). Verified (cloud
  container, headless Chromium, `SMOKE_WAIT=load`): the `university` scenario end to end with all the
  new parts (it failed once on its own route through the grotto's pool, fixed); campus-node.mjs (18
  walks, 2,820 places × 8 ways, every cliff refused); the swim, library and libui benches and
  libui.node.mjs; lessons-check; and, after the player's and camera's changes, the render, `walk`,
  `body`, `keys`, `combat`, `hearth`, `house`, `sky`, `map`, `proving`, `spent`, `farm` and `plough` (all 13 first time). Not yet seen on the
  owner's screen; the splash and stroke sounds untested by ear; 19 of the 22 further-reading links
  could not be fetched from the container (its network allows few hosts). Details: "The Mountain
  Campus and the Library under the Falls" under Noted decisions.

- [x] Post-v1 — "The Jungle Campus and the Scriptorium" (2026-12-02, the owner's third message of
  the day): the halls apart on pads of their own with jungle between (great trees and lianas, palms,
  bamboo, bananas, ferns, flowers — two swaying meshes); signs at the stairs, the landing, the fork
  and each hall's door, read from the catalogue; the falls hidden in a glade at the end of the
  Waterfall Trail, a dirt path of ~150 paces and five switchbacks from behind the Hall of Computer
  Science, screened from the lawn and the Scriptorium by a belt of jungle; the diving rock gone, the
  jump made from the top of the falls (a stair from the trail's fork). English, the second major:
  ten classes (ENG 101–104, 201–203, 301–303), 50 lessons, 82 writing exercises, four professors in
  the Scriptorium (a hall of its own on a platform west of the lawn: a cloister garden and its banyan,
  a rose window, a bell tower), the writing desk (writer.js, writecheck.js; the professor's reading
  of a draft), an English bay in the library; the counselor offers it and general education starts
  with ENG 101 and CS 101. Built by agents in worktrees (the jungle; the Scriptorium; the writing desk
  and the catalogue; three on the lessons) and merged. No save change. Verified (cloud container,
  headless Chromium, `SMOKE_WAIT=load`): the `university` scenario end to end with the trail, the
  jump, the Scriptorium, Professor Marsh's class and the writing desk (passed on the merge, and again
  after the screen and the hedge); lessons-check (101 lessons, 172 exercises, 82 of them writing);
  campus-node.mjs (2,134 places, 0 faults, the trail and every route); enghall-node.mjs; libui.node.mjs;
  the campus bench's views toward the falls. Not yet seen on the owner's screen; never tried against
  the real API (the professor's reading of a draft); 39 of the 42 further-reading links (all 20 new
  English ones among them) could not be reached from the container. Details: "The Jungle Campus and
  the Scriptorium" under Noted decisions.
- [x] **v2 COMPLETE** — "Their Own Words" (2026-12-02), the owner: "Finish V2". Mabel, Agnes and Roger
  talk freely: on a friend's visit, "Talk about something else…" opens a box, he types anything, and
  they answer in their own voice through the Anthropic API under the Sage's key — knowing his day
  (today's deeds and their plans, what was left undone, bounty, campaign, Epic, his rank), the
  village, and what he has told them before (the last 12 exchanges each, kept in the save). Plain
  modern English, 1–3 short lines in the speech box, no promises of anything in the game, and a
  kind pointer to real help (988) if he sounds in danger. Every reply priced before it is asked
  (never at 0.1¢ or more; ~0.03¢ each) and at most 60 a day on the device; every failure falls back
  to their written words. Pays nothing. New: src/ai/voices.js, src/folk/chat.js, talk.js `t.wait`,
  `CONFIG.voices`, `folk[id].talk` (no saveVersion bump), six or more replies in two columns.
  Charter, Tome and CROWNBOUND-Guide.docx (rebuilt) say so. New smoke scenario `voices`; it passes
  first time, and `neighbour`, `clerkwife`, `thatcher`, `sage`, `guide` and `tome` pass after it (cloud
  container, headless Chromium, `SMOKE_WAIT=load`, one at a time). Never tried against the real
  Anthropic API (no key in this container — the stub answers as Haiku 5.5 would), so what they
  actually say has not been read; not yet seen on the owner's screen. Details: "Their Own Words"
  under Noted decisions.

- [x] v3 begun — "The Turning Stock" (2026-12-02), the owner: "Start v3". The shop half of Coin &
  Commerce. The peddler's stock turns over: bread every day, and of everything else a share, each
  ware coming round once in every three days; her cart lists what is coming another day, and her
  arrival names what is new. Two more weapons: an arming sword for a Knight (damage 4, long reach)
  and a flanged mace for a Lord (damage 5) — built piece by piece, in the hand, laid by the fire and
  on a rack of five pegs. Three more home goods: a feather bolster and blue coverlet on the cot, a
  pair of hens pecking about the hovel, a painted hunting cloth on the wall. No rule, reward or save
  changed (no saveVersion bump). New: src/state/stock.js, `weaponModel` (playerMesh.js),
  `?stock=all`, the test world's `stock`. Charter and CROWNBOUND-Guide.docx (rebuilt) say so.
  `market` extended; `market`, `hearth`, `house`, `guide`, `proving`, `body` and `combat` pass
  (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time). Seen in stills (the
  rack, the cot, the cloth, the hens, the sword and mace in hand, the shop), not yet on the owner's
  screen. Festivals are next. Details: "The Turning Stock" under Noted decisions.

- [x] Fix — "No Wall" (2026-12-03), the owner: "theres still a boundry". Walking into the edge of
  Brackenley sets him on the road — north to Highstrand, any other way to Hollin Cross — and the
  same at Hollin Cross (north to Highstrand, south home). No rule or save change. Map note, Charter
  and CROWNBOUND-Guide.docx (rebuilt) say so. New smoke scenario `edge`. Details: "No Wall" under
  Noted decisions.

- [x] Post-v1 — "The Settings" (2026-12-02), the owner: "Remove the villege charter and have the
  butten esc. be settings". The Village Charter's post by the path is gone (and off the map), and
  Esc opens a Settings panel: Return to the game, the camera's feel, the keys, How to Play (the
  Charter's rules, folded), the Sage's key, the Scribe (save copy) and the door to the Proving
  Ground — the last four moved out of the Tome. Esc still shuts any open panel first; with the mouse
  locked, the browser's own Esc (which it keeps) opens them too, through the lock it let go. No rule,
  reward or save change. New: src/ui/settings.js; src/ui/guide.js → src/ui/rules.js; camera.js
  `setOnLockLost` / `lock`. CROWNBOUND-Guide.docx rebuilt. The `guide` smoke scenario became
  `settings`; `keys`, `map`, `farm`, `plough`, `village`, `miller`, `vow`, `sage` and `proving` read
  the settings where they read the Charter or the Tome. `settings`, the render, `keys`, `map`, `sage`,
  `tome`, `proving`, `vow`, `miller`, `farm`, `plough`, `village`, `cart`, `clerk`, `intro` and
  `neighbour` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time). The
  lock-loss path (Esc with the mouse locked) is untested: headless Chrome grants no pointer lock.
  Not yet seen on the owner's screen. Details: "The Settings" under Noted decisions.

- [x] Post-v1 — "A Deed's Time" (2026-12-03), the owner: a reminder when a deed's time comes, the game
  locked during it except at Highstrand University, double stamina, a calendar edited like Google
  Calendar with 5 XP each 15 minutes, a tailored motivational line from Haiku 5.5, and a phone/PC
  notification. Deeds have a start on any quarter hour and a length (15 minutes to 8 hours), dragged
  to move and to stretch on a day-column calendar; they pay 5 XP a quarter hour (an hour 20). Ten
  minutes before a deed and as it starts, a reminder (in the game, and on the device if allowed);
  while its time runs and it is not done, a sheet covers the game with the deed and a line written for
  it, until it is marked done or its time is over — never at Highstrand. Stamina caps 480 / 960. New:
  src/ui/lock.js, src/ui/notify.js, src/ai/motivator.js, `CONFIG.lock`, `CONFIG.motivator`, a deed's
  `at` / `mins` / `reminded` / `quote` (no saveVersion bump), the test world's `lock`. How to Play and
  CROWNBOUND-Guide.docx (rebuilt) say so. New smoke scenario `lock`. On the merge with `main` (The
  Settings): `lock`, `quests` (on its second run, its check taught the form's new pointer to the
  settings), `sage`, `crown`, `rollover`, `spent`, `fire`, `house`, `undone`, `proving`, `settings`,
  `intro`, the render and `tome` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at
  a time). Never tried against the real Anthropic API (the stub answers as Haiku 5.5 would) or a real
  device's notifications (stubbed); seen in stills of the calendar and the sheet, not yet on the
  owner's screen. Details: "A Deed's Time" under Noted decisions.

- [x] Post-v2 — "The Sage's House" (2026-12-03), the owner: "Make the api key for crowbound for
  everyone like compninja and remove the Required password from the tomb." The AI is everyone's:
  a small server of the game's own (server.js, server/aiproxy.js, render.yaml) holds the Anthropic
  key, and the Sage, the Chronicler, the folk's free talk and the professors all ask through it,
  within a daily budget it keeps. The Tome's key box and "Dismiss the sage" are gone; an old key
  is cleared from the browser. No rule, reward or save change. Charter, Tome and
  CROWNBOUND-Guide.docx (rebuilt) say so. New check `node scripts/ai-proxy-check.mjs` (34 checks
  against a fake Anthropic, the real SDK through the server: all pass); `sage` rewritten for it and
  passes, and `voices`, `chronicle`, `quests`, `tome` and `guide` pass after it (cloud container, headless
  Chromium, `SMOKE_WAIT=load`, one at a time). `university` was run twice: the first run failed only
  on its check of the old "set the key in the Tome" line (the game said the new one; the check was
  taught the new words), the second passed that and missed only the wading step at the beach (a
  sampling race at ~3 frames a second; it passed in the first run, and nothing here touches the
  player or the water). A real browser end to end — the built game (`VITE_AI_SERVER` set to a local
  server.js) → the server → a fake Anthropic — passed: the preflight accepted, the deed named, the
  server's key the one sent upstream, no console errors. NOT LIVE until the Render service exists with the key (see Session
  notes): until then the game falls back as it does offline. Never tried against the real API or
  a real Render deploy from here. Merged with `main` (The Settings, A Deed's Time): the key box
  came out of the settings too and the deed lock's line goes through the server; `ai-check` (34),
  `sage`, `settings`, `lock` and `voices` pass on the merge (cloud container, `SMOKE_WAIT=load`,
  one at a time). Details: "The Sage's House" under Noted decisions.

- [x] Post-v2 — "General Education and Software Engineering" (2026-12-03), the owner: "Move English to
  the Gen Ed area. Add a software engineering degree." English stays a major, and ENG 101–104 are now
  the general education every student takes (downstairs in the Scriptorium; the building not moved).
  Software Engineering is a new open major in the Hall of Computer Science: CS 101–104 and 201–203
  shared with Computer Science, and six classes of its own — SE 201 Software Design, 202 Testing &
  Quality, 203 Requirements & User Experience (Professor Calder), SE 301 Teamwork & Agile, 302
  Architecture & DevOps, 303 Capstone: Build It as a Team (Professor Okafor) — thirty lessons, written
  by three agents and checked by the lead. The counselor offers it and tells every major of general
  education; the course catalogue has a Degrees tab; the library a Software Engineering bay; the signs,
  How to Play and the map name both. No save change. Checks (cloud container): lessons-check all good
  (131 lessons, 222 exercises, 95 of them writing); every web exercise in the game (11) run in a real
  browser through the slate's own runner — each model answer passes, each starter does not;
  counselor.node.mjs, libui.node.mjs, enghall-node.mjs (the SE shelves reached from both doors) and
  campus-node.mjs all good; the build. The `university` scenario (`SMOKE_WAIT=load`) was run twice: the
  first run failed only on a fault in its own new check (it counted Computer Science's card for
  Software Engineering's), the second passed every new check and missed only the beach's wade-then-swim
  step (the sampling race noted under The Sage's House; it passed in the first run). Not yet seen on
  the owner's screen; the further-reading links were not fetched (no network). Details: "General
  Education and Software Engineering" under Noted decisions.
- [x] Post-v2 — "The East Road" (2026-12-03), the owner: "Expand the area you are able to walk
  around and explore all the way to Hollin Cross so you don't teleport there anymore and you can
  actually use your horse." Brackenley, the east road and Hollin Cross are one world: the road
  leaves the village past the peddler's pitch, runs through the Brackenwood (trees, a signpost, a
  wayside cross) and over open fenced country, and comes up Hollin Cross's street to the horse
  dealer's yard — about 320 paces, a minute and more on foot. The land is drawn finely along the
  way and the clearing is exactly as it was. Off the road the wood holds him (with a word of where
  the roads are); north out of the village or past Hollin's signpost is the road to Highstrand,
  still a journey on the Map. The horse is ridden: tied by the hovel at each load (at Hollin's rail
  when bought), E to mount, W A S D to steer her where he looks at a canter, Shift a gallop, C a
  walk, E to get down; she walks, trots, canters and gallops with her hooves planted and hoofbeats
  heard, bumps the world by her own body, and costs the stamina the same distance walked would.
  The peddler now comes down the east road from Hollin Cross. The Map has a fourth zoom, The East
  Road. No rule, reward or save shape changed. New: src/scene/realm.js, hollinLand.js, grass.js,
  roadside.js; ride mode (player.js) and the RIDE layer (playerAnim.js); horse gaits (horse.js);
  `sfx.hoof`; the test world's `tp road | hollin | dealer | signpost | horse`. How to Play and
  CROWNBOUND-Guide.docx (rebuilt) tell of it. `edge` rewritten, new `ride`; `university` and `cart`
  moved to the one world. The whole suite passes — all 44 scenarios, one at a time, nothing else
  running (cloud container, headless Chromium, `SMOKE_WAIT=load`). `combat` first failed on its
  stamina check, which still expected 230 from before the pool was doubled (it fails on `main` too);
  it now reads the cap from config and passes. `ride`: 237 paces galloped to Hollin Cross in 19 s
  at a top speed of 14.0, the toll 14.2 against a walker's 14.1, the hooves and the saddle seen to
  move. `node scripts/bench/gait-node.mjs`: no hoof slides at any steady speed. The Hollin bench
  (rewritten to build the whole world): no errors, 34 draw calls over the town. Not yet seen on the
  owner's screen; the hoofbeats are untested by ear, and how the riding feels wants his hand.
  Merged with `main` (General Education and Software Engineering): How to Play keeps both its
  roads and its majors; `university`, `settings`, `map`, `ride` and `edge` pass on the merge, and
  lessons-check, counselor.node.mjs, campus-node.mjs and libui.node.mjs are all good.
  Details: "The East Road" under Noted decisions.

- [x] Post-v2 — "The Ten Peaks" (2026-12-03 to 12-04), the owner: "I want HI strand to be finished." Highstrand is
  ten mountain campuses in a ring now — Highstrand Commons (gen ed & liberal arts: the campus that was there, grown),
  Manytongues (languages), Gavelrock (law), Goldmark (business), Keystone (real estate & construction), Ironhold
  (engineering), Coppercrown (tech), Heartsease (health), Laurelcrest (sports), Greenmantle (farming) — each a scene
  of its own built around what it teaches, joined to its two neighbours by a stone bridge (free, on foot) and to
  every other by the blimp (10 coins a ride: comfort and speed, never virtue). 113 majors, 589 classes, 120
  professors in 48 halls; every class with its lessons and a final test (2,383 lessons, 2,226 labs at stations in
  the rooms, 2,185 worked problems, 3,978 language steps, 663 exercises, 563 final tests). In class he may stand,
  walk the room, read the displays and talk to the people there; a lab is done at its station; the final test is
  taken seated, with no notes and no questions. A counselor on every peak: a minor (five classes), a PhD in any
  field (the Graduate College), the J.D., 34 career road maps (doctor, lawyer, nurse, CPA, PE, architect …) with
  steps to tick, and help looking for an internship or a job. The Great Theater on the Commons: 186 seats, six
  shows by the real clock, evenings and weekend matinees. Computer Science and Software Engineering moved to
  Coppercrown (their rooms, professors, classes and every lesson id unchanged); their old hall is Mathematics &
  Physics; the four building sites of the Commons are built. Also: the day now turns while the game is left open
  past midnight (`turnTheDay` — before, only a load turned it). No rule of the village changed; no saveVersion
  bump (`travel.peak`, `school.minor` / `phd` / `paths` / `tests` are optional). How to Play, the map and
  CROWNBOUND-Guide.docx (rebuilt) tell of it.
  Checked (cloud container, headless Chromium, `SMOKE_WAIT=load`): the whole smoke suite passes — all 45 runs (the
  default and 44 scenarios, the new `peaks` among them), one at a time with nothing else running, on a fresh build.
  `plough` first failed on a race in its own script (it pressed Esc within 300 ms of opening the settings, which
  panels.js ignores by design; a quiet machine is fast enough to hit it) — the scenario now waits as a hand would,
  and passes. catalogue-check: all good (17 warnings). lessons-check: all good for all 589 classes (one note: SE
  303's test pool is 7 for a draw of 8; the game scales it). counselor.node: 2,340 talks, 46,260 lines.
  classroom.node: 6,866 checks. peaks-node: all nine peaks PEAKS OK; campus-node: 675 of 675 places reached from
  the gate; enghall-node, theater-node, libui.node, `npm run ai-check`: all good. In the real game (headless): a
  class, a lab and a final test end to end (classroom.mjs, 52 checks), the classroom's ways in and out
  (classroom-flow.mjs, 30), a show watched from a seat (theater-live.mjs, 17). Weight: the village draws what it
  did; every new peak within 107 calls and 174k triangles at 119 places; no leaks; the first load grew from 545 to
  840 KB gzipped (the catalogue).
  NOT done or not known: the lessons are careful AI drafts read by AI critics, not by a faculty, and no fact, rule
  or link in them could be checked against the web from here; nothing has been seen on the owner's screen or at a
  real frame rate (how the peaks look, the blimp's flight, the shows, the board at speed, any sound); the languages'
  speech (the browser's own voices and recognizer) is untested by ear; no graduation; the Commons is still the
  heavy peak. Merged into `main` and deployed to Pages with The Four Units (2026-12-06).
  Details: "The Ten Peaks" under Noted decisions.

- [x] Post-v2 — "The Four Units" (2026-12-04 to 12-06), the owner: "Quadruple the coursework needed to get a
  major. And also make sure the coursework helps them with real life work and tasks." Every class is sixteen
  lessons in four units — Foundations, Practice, On the Job, Your Project — and its final test twenty questions
  (the first 26 classes: their first unit, then three units of four, and no EXAM). The format, the numbers, the
  units' jobs and the rules for real-life homework (safe, legal, free, something to show) are THE FOUR UNITS in
  src/school/lessons/index.js; lessons-check holds every class to them, and `--full` calls a class short of its
  four units a problem. Written by agents in two sessions, a writer and then an independent critic per class
  (the critic re-worked every number and answer and fixed what was wrong in the file itself). The first session
  finished 413 classes before its weekly limit; the second (this branch, `claude/eloquent-cannon-w425z7`, which
  carries on from `claude/busy-sagan-qbnbew`) the other 170. `node scripts/lessons-check.mjs --full`: all good —
  589 classes, 9,451 lessons, 4,017 exercises, 6,727 labs, 9,715 problems, 563 final tests; catalogue-check,
  counselor.node.mjs, libui.node.mjs, classroom.node.mjs and the build pass. Not tried in a browser; the homework
  links were not fetched (no network). Merged into `main` (fast-forward) and deployed to Pages 2026-12-06, the
  render and `peaks` smoke scenarios passing on the final build.
  Lessons learned for a run this size: the agents read CLAUDE.md on every step, so the writers were given a short
  temporary copy (this file restored after); agents running together must each keep scratch files in a folder of
  their own (a shared scratch folder let writers paste lessons into each other's class files — all taken out,
  and the critics checked each file holds only its own class); commit every class the moment it passes `--full`,
  so a usage limit loses nothing.

- [x] Fix — "Up at Midnight" (2026-12-06): a man who spent the last of his stamina just before midnight
  was still put to bed after the new day (`turnTheDay`, the game left open) had refilled his pool — the
  `'day'` handler woke him only from the rest card, not on the walk home, while waiting to set off, or in
  the tuck-in / the hurry's fade; he lay abed under "come back tomorrow" with a full pool. Now `rouse()`
  (main.js — `wakeFromRest` folded into it) gets him up from ANY of those stages whenever the pool is no
  longer spent: on `'day'` and on `'quests'` (the day's first deed, which also covered a deed marked done
  from a deed's sheet while he walked home — the same gap). On his way he stops where he stands; lying
  down he is up beside the cot; the keys are his unless something else holds them (it used to hand them
  back under a deed's sheet too). Two last looks: `goToRest()` and `stepSpent()`'s waiting branch rouse
  him instead if the pool is not spent. A man truly spent is put to bed as before. `spent` step 9 proves
  it (its three new cases fail on the old code, each from a clean start); `spent`, `rollover`, `lock` and
  `proving` pass (cloud container, headless Chromium, `SMOKE_WAIT=load`, one at a time). Not seen at a
  real midnight or on the owner's screen.

- [x] **v5** — "The Four Paths and the Ascension" (2026-12-06), the owner, over a screenshot of a local session that
  had not finished it: "Finish working on this." — "Finish V5 Make it so when you turn to a squire you get to choose
  what you want to specilize in…". At the rank of Squire, Sir Warin — a knight who keeps a training yard north-west of
  the green — has him choose one of four paths, once and for good, after warning him how a path grows: the Swordsman
  (Athleticism), the Wizard (Wisdom), the Artificer (Intelligence), the Sorcerer (Influence). Each has six arts on the
  keys 1 to 6, taught by Sir Warin as the path's virtue rises and struck harder with every level of it: a swordsman's
  lunge, a whirl, a cut that carries him into the air and a plunge out of it, a blade of wind thrown fifteen paces, a
  flash step, a storm of blades; a wizard's spells through a wand, a spell book or a staff (X changes which) — from
  Knight with a bare hand too, the greater spells still wanting the spellcaster; an artificer's crossbow, caltrops,
  fire pot, snare, springald and great arbalest, each built at the yard's workbench; a sorcerer's bolts, shoves,
  flames and shouts, thrown from his hands from the first day. Each path has an outfit for Squire, Knight and Lord
  that turns aside a share of every blow — the swordsman's the best. Esc has a second tab, Character: his figure
  turning in what he wears, his virtues, what he strikes for, his arts and how each stands, the work. Sir Warin also
  has work, out along the east road: wolves in the Brackenwood (a Squire's), a great boar (a Knight's), a bandits'
  camp (a Lord's) — each ended by arms or, with Wisdom enough, by wits (watch fires, a covered pit, a parley), for the
  same coin and never XP; a Knight whom eight neighbors know may raise the village militia to stand with him at the
  camp. And the Coronation, earned at King as ever, is now held: he kneels in the yard with the village drawn up, and
  wears the crown after. No rule of the real-life game changed; `path`, `arc` and `met.warin` are new optional save
  fields (no saveVersion bump). New: src/state/paths.js, src/combat/ arts.js, artFx.js, foes.js, foeMesh.js and
  bump.js, src/player/ armor.js and artPoses.js, src/scene/trainingYard.js, src/ascent/, src/ui/character.js,
  src/proving/ascentCommands.js, `CONFIG.paths` / `arc` / `foes` / `knight`, player mode 'art', four benches of
  pictures and five node benches. How to Play, the Map, CROWNBOUND-Guide.docx (rebuilt) and the Proving Ground tell of
  it. BUILT WITHOUT v4 (the owner's v4 was local and unpushed), on the branch `claude/wizardly-johnson-gz4czd`; then
  MERGED WITH `main` (The Ten Peaks and The Four Units, 67 commits: b9cc62b), REVIEWED by nine independent reviewers
  and nine skeptics (65 findings, all confirmed, and 4 more) and MENDED. A second review, of the fixes themselves,
  found three more things in the arts (mended: 04bcc4f) before a usage limit cut it short; run again on 04bcc4f
  (twelve reviewers and twelve skeptics) it found 47 more and its skeptics 12, one of them wrong: all mended in
  e0cffa8 and 9698685 but one, left (a band stood up whole at a load at Hollin Cross), each with a check where a node
  bench can reach it (E at main.js's own doors it cannot). Writing the checks found three more, mended there too. Not
  merged into `main`, not deployed: the owner's to say. Verified (cloud container, headless Chromium in software,
  `SMOKE_WAIT=load`, one scenario at a time): on the merge, the build, `npm run ascent-check`, main's own node checks
  (catalogue, lessons-sync, lessons-check, counselor, classroom, theater, libui, ai-check, peaks-node, campus-node,
  enghall-node) and the whole smoke suite — 48 of 49, the one failure `ascension`: not the merge but the scenario's
  own dice (the Squire killed the pack before any wolf had bitten him, where it wanted a bite to read; about one fight
  in five — the fight now takes its first bite on purpose). On the fixes (6ab7085) the whole suite was run again: 49
  of 49. Then came the second review's mending (04bcc4f, e0cffa8, 9698685) and main's next four commits, merged
  (e58ea85: Up at Midnight, ten deeds a day, a 200-XP bounty); on that merge `npm run ascent-check` (all five good),
  main's new and changed node checks (daily-cap, counselor) and the whole smoke suite once more: 49 of 49 (101
  minutes). The game was also played through in a real page with the introductions on (a blank save to Squire, the
  gold toast and the waymark to Sir Warin, the choosing, a lesson, the workbench, work taken and its mark out on the
  road, a reload). Each mended fault that a check can catch has one, and each of those checks was seen to FAIL on the
  old code (the old line put back, the bench run, the line restored). NOT verified: anything on a real GPU (the frame
  rate is unmeasured; seen only in the software renderer's stills); any sound by ear; how the arts FEEL at the keys;
  night in the yard and at the sites; v4. Details: "The Four Paths and the Ascension" under Noted decisions.
- [ ] **v5 reshaped — The Four Masters** (2026-12-07; "The Four Masters" under Noted decisions), the owner, the day
  after v5 was built: "I changed my mind don't have to be constrained to one type of fighting style or group. …" —
  "Sorry I meant you can combine fighting styles". A man now combines the four kinds of fighting. At Squire he chooses
  ONE of four masters in the Brackenwood as his mentor, for the whole game: Sir Warin (the Swordsman's, his yard moved
  to a glade in the wood south of the village), Dame Idonea (the Wizard's, in a dark stone house of two storeys to the
  west), Master Gervase (the Artificer's, in a glade to the south-east — and a workshop under the ground, behind a
  stone that opens to three knocks of a man he has shown it to) or Lady Basilia (the Sorcerer's, in her hall behind a
  gated court to the south-west). His mentor teaches him the arts of all four kinds, each as ITS OWN virtue rises and
  struck with that virtue's power; his title and his outfit follow his strongest virtue; he sets which six arts ride
  on the keys 1 to 6 on the Character page; his mentor gives him the work along the east road, raises the militia and
  crowns him, out of doors at his own place. No rule of the real-life game changed; `training` replaces v5's `path`
  (migrate() makes every v5 save Sir Warin's squire, its arts on the keys they were on; no saveVersion bump). New:
  src/ascent/ mentors.js, bodies.js, mentorTalk.js and voices/; src/scene/masters/ (index, yard, house, hall,
  workshop), insides.js, swing.js, interior.js and masterwoods.js; `CONFIG.masters`, MASTER_ORDER and masterWho
  (CONFIG.knight, trainer.js, trainerTalk.js and warin.node.mjs gone); the place bench, and nine new node benches
  beside v5's five (warin.node.mjs remade as masters.node.mjs) — `npm run ascent-check` is fourteen. How to Play, the
  Map, the Character page, CROWNBOUND-Guide.docx (rebuilt) and the Proving Ground tell of it. Built from a design by
  builders each in a worktree of their own, merged into `mentors/int` (Session notes: "How The Four Masters was
  built"). Verified at 5860220 in plain node: all fourteen benches good, and every guard of every bench seen to fail
  with it taken out (the tallies under the Noted decision). Then the glue's last run (merged at 4d92027) put the real
  house and workshop in place of the stand-ins: on that merge all fourteen benches good again (3 m 34 s) and every one
  of the glue's 46 guards caught (2 m 48 s). (The browser suite and the review: see "The Four Masters, finished".) NOT verified: anything on a
  real GPU; any sound by ear; how the places FEEL to walk and the arts at the keys; v4. Merged into `main` and
  deployed on 2026-12-12 ("The Four Masters, finished").

- [x] Post-v2 — "The Four Masters, finished" (2026-12-12), the owner: "finish those and deploy it". The masters' branch
  merged with `main`'s latest; Starfall aimed at a foe always lands its first star on him (the house bench's last
  fault); a tall man, or a tall hat, stoops under the masters' low doors and the workshop's doorway (the hat taken off
  when stooping is not enough); the Character page wears his height and age; the CLAUDE.md notes filled in. All
  fourteen of `npm run ascent-check` good; the whole browser suite, 50 runs, passes (cloud container, headless Chromium). Merged into `main` and deployed to Pages. NOT verified: anything on a
  real GPU, sounds by ear, how the stoop looks at a real frame rate. Details: "The Four Masters, finished" under
  Noted decisions.

- [x] Post-v2 — "His Height and Age" (2026-12-07), the owner: a height from 2 to 7 feet and an age, chosen when the
  character is made, and the character looks different by them. The opening asks "Who Are You?" after the waking —
  two sliders beside him, the figure changing as they move — and the Tome's "Your Look" changes them later. Height sizes
  the whole figure (a small man's head larger for his frame); age brings a beard, gray and then white hair, a receding
  brow, lines on the brow and a bent back. Looks only. `looks` in the save (no saveVersion bump), `CONFIG.hero.height` /
  `.age`, src/ui/looks.js, the test world's `height` and `age`. How to Play and CROWNBOUND-Guide.docx (rebuilt) say so.
  Details: "His Height and Age" under Noted decisions.

- [x] Post-v2 — "Where a Class Meets" (2026-12-07): ask any counselor at Highstrand "Where do I find…?" → "A particular
  class", type its code or name, and she says where it meets and marks the way. Details under Noted decisions.
- [x] Post-v2 — "The Week Ahead" (2026-12-07), the owner: "make it so you can schedule your tasks in advance for
  the week." The Quest Board's calendar gains a Week view (all seven days side by side), "Also on" days to set a deed
  on several days at once (or every weekday), and a Day select to move a deed to another day. No save change. How to
  Play and CROWNBOUND-Guide.docx (rebuilt) say so. `quests` extended (screenshot → scripts/smoke-week.png). Details:
  "The Week Ahead" under Noted decisions.

- [x] Post-v2 — "The Farmer's Hand" (2026-12-12), the owner: "I want the farming to involve critical thinking and
  strategy while also being a fun learning experience that teaches you how farming really works in the real world.
  if you mess up something he fixes it for you and then warns you not to make that mistake again if you make that
  same mistake again you get fired. the farm in brekenridge is a weat farm and move the roofer next to the farm and
  change him to a farmer that trains you and pays you." Roger the thatcher is Roger the farmer, and the wheat field
  is his. Ask him for work and he takes the player on as his hand. Before each job he teaches one rule of real
  wheat farming — twelve in all, three a job: never plough wet ground, plough along the ridge, turn only the dark
  earth; sow even, cover the seed the same day, sow the best grain; take a weed by the root, cut thistles in bud,
  hoe on a dry day; bite a grain to judge it, cut dry, stand the sheaves the same day. Then, before a job is begun,
  the player reads the day's signs at the ridge and chooses what to do — some days the right call is to leave the
  field alone, and that day is paid. A rule broken: Roger puts it right and warns him, once. The same rule broken
  again: turned off the field (taken back after three days if he asks, the warnings standing). Wage or a share of
  the crop is struck before a crop's first furrow. His cottage, already at the field's gate, was rebuilt as a
  farmhouse (a barn, a rick, a dung heap, leeks, a bench he whittles on of an evening; a knock at night brings him
  to his door). Coins only, as ever. New: src/state/farming.js, src/folk/farmer.js, farmerTalk.js,
  src/scene/houses/farmer.js, `spec.answers` in householder.js, `CONFIG.folk.farmer`, `CONFIG.farm.share` /
  `firedDays`, the `farm.*` fields above (no saveVersion bump), the test world's `farm …` and `farmer …`, two
  plain-node benches; gone: thatcher.js, thatcherTalk.js, houses/thatcher.js, `thatch` in the save, the roof that
  went on by the day. How to Play, the Map and CROWNBOUND-Guide.docx (rebuilt) say so.
  Checked (cloud container, headless Chromium in software, `SMOKE_WAIT=load`, one scenario at a time):
  farming.node.mjs and farmhand.node.mjs all good (12 rules, 27 cases; 211,076 checks, 52,232 lines of Roger's
  read), six guards each seen caught with the rule taken out; `npm run ascent-check` all fourteen good — the land
  bench only once it was told of the farmhouse's wider yard (its `meadow` section then proves nothing else in the
  meadow moved). The browser suite, all 50 runs: the first pass was stopped by the two-hour limit of its background
  job after 45 runs, of which 44 passed and one failed truly (`households`: the ploughman's new line about Roger
  was 121 letters — shortened; the scenario now also reads every villager's answer for a stranger, a hand and a man
  turned off, 810 ways); `households`, the last five (`ascension`, `coronation`, `masters`, `aerial`, `front`) and
  the render then passed on the rebuilt game. After that the house bench found the barn's eave and the hens a
  hand's width outside the farmhouse's yard (the yard deepened a quarter pace, the hens moved in), and `farmer`,
  `village`, `households` and the render were run once more on that last build: all four pass. So 40 of the
  scenarios last ran on a build three small edits older than the last (four of Roger's lines, two unused names in
  main.js, that yard) — none of which they read.
  NOT verified: anything on a real GPU or the owner's screen (Roger at his fence, his walk, the door's swing at a
  knock — judged from stills); any sound; how the call reads at a real frame rate; the farming itself against a
  source (the rules were written from memory; no network here) — a farmer would find things to sharpen; the AI's
  free talk as the farmer (never tried against the real API).
  Merged with `main` (The Journal, The University's Five Bugs: Roger's advice speaks of the journal; the guide
  rebuilt), then merged into `main` and deployed to Pages on 2026-12-12 at the owner's word. On that merge: all
  fourteen of `npm run ascent-check`, the two farming benches, and the render, `farmer`, `farm`, `households`,
  `proving` and `settings` scenarios pass (the rest of the browser suite was not run again on the merge).
  Details: "The Farmer's Hand" under Noted decisions.
- [x] Fix — "The University's Five Bugs" (2026-12-12), the owner: "for the univercity fix all of these bugs". Holding V
  asks the professor every time (after the first question the box kept the focus and every later V was typed into it as
  a letter), and V before a class begins says how; he walks ON the stairs (his feet and hips laid on the drawn treads; the
  stair is still a ramp to everything else); a book's class codes no longer run over its chapter titles; the counselor's
  "A particular class" marks the way to the class's ROOM, not the hall's door (src/school/roomway.js); the signs are
  painted boards, their words centred and sized to fit, readable from behind, the board there from afar. No rule or save
  change. Checks (owner's machine, headless Edge): roomway-node (120 rooms), peaks-node (worst view 109 draw calls),
  campus-node, enghall-node, counselor.node (now loads on Windows), libui.node all good; `walk`, `body`, `keys` pass;
  `university` passes (the mark from the Scriptorium's door "ENG 101 · The Quill Room · 8 paces", put away in the room
  with its word). Two fixes to the scenario on the way: the slate's choice pressed only past the speech box's deaf
  300 ms (a race that lost the key on a fast machine), and the room's way asked from the hall's door. NOT verified: a real microphone (speech recognition stubbed), anything
  on a real GPU. Details: "The University's Five Bugs" under Noted decisions.
- [x] Post-v2 — "The Journal" (2026-12-12), the owner: the task board (in the village and in the settings) becomes a
  journal opened with E, holding the sleep tracker and the vow too; going to bed in the game no longer marks a real
  bedtime — instead he writes when he means to sleep and wake, and the next time he plays the journal asks whether he
  did; no XP for it, "just used as a tool". The Quest Board's post, its settings button and its waymark are gone; J
  opens the journal anywhere and E opens it when nothing is in reach; three pages: Deeds (the board as it was),
  Sleep (the plan, last night's question, the last seven nights) and The Vow. The cot only heals; the Well-Rested
  bonus and "Retire for the night" are gone. The board on the hovel wall and the candle open their pages. No
  saveVersion bump (the old sleep bookkeeping dropped at the load, the old nights kept). New: src/state/sleep.js,
  src/ui/journal.js; How to Play, every villager's and master's line that sent him to the board, the lessons'
  homework lines, the Chronicler's and the folk's charges, and CROWNBOUND-Guide.docx (rebuilt) say "journal". New
  smoke scenario `journal` (screenshot → scripts/smoke-journal-sleep.png); `house`, `settings`, `spent`, `intro`,
  `proving`, `village` and `vow` rewritten where they read the board, the cot's bedtime or the vow's old panel.
  Checks (owner's machine, headless Edge, `SMOKE_WAIT=load`, three or four at a time): `journal` passes first time,
  and so do `house`, `settings`, `spent`, `intro`, `proving`, `village`, `vow`, `quests`, `undone`, `crown`,
  `rollover`, `sage`, `lock`, `fire`, `tome`, `chronicle`, `map`, `households`, `paths`, `combat`, `plough`,
  `keys`, `walk`, `hearth`, `body`, `market`, `exchequer`, `cart`, `alive`, `miller`, `shed`, `clerk`,
  `clerkwife`, `reckoning`, `sky`, `ride`, `character`, `coronation`, `voices` and the render. `farm` failed (an E
  pressed while the field's spot was still aimed from where he had stood opened the journal and stalled every ridge
  after): E now opens the journal only to a man simply on his feet (`journalByE`) and the scenario waits for the
  spot to be in reach — it passes. `masters` failed the same way at Master Gervase's stone: it shuts the journal
  now, and passes. `edge`, `neighbour` and `thatcher` failed under the load and pass alone. `ascension` fails
  one check ("no warning as the pack sees him") — the same on unchanged `main` (58fdbdb), so not this change's.
  `university` failed once on the slate's key (the race The University's Five Bugs fixed in the scenario); merged
  with `main`, `university`, `journal`, `house`, `intro`, `settings`, `aerial` and `front` pass; `peaks` fails on
  "no welcome from Manytongues' counselor" — the same on unchanged `main` (58fdbdb). Plain node: counselor.node (352
  ways), roomway-node (120 rooms), lessons-check and catalogue-check all good; of `npm run ascent-check`, rules,
  bodies, insides, yard, hall, house, character, ascent, saves and held good — land (3, the backdrop), masters (1,
  "rows were not re-tuned") and glue (1, "a seventh art in every path") fail on Windows' CRLF line endings, land
  the same on unchanged `main`: not this change's. Not yet seen on the owner's screen. Details: "The Journal"
  under Noted decisions.

- [x] Post-v5 — "The Journal in the Settings" (2026-12-12, the same evening), the owner: "Never mind just move that to
  settings with the escape button it will be labeled in one of the tabs as journal." The journal is the Esc panel's
  third tab — Settings · Character · Journal — drawn full screen in the settings' place under the same row of tabs
  (with "Return to the game" at its end); J and E with nothing near open nothing any more. The hovel's board, the
  candle, the rest card and the sleep question still open it straight on their page. No rule,
  reward or save change. How to Play (its keys too), the opening's oath, the first toasts, the cold fire's line and
  CROWNBOUND-Guide.docx (rebuilt) say "Esc, then Journal". `settings`, `journal`, `intro` and `character`
  rewritten where they pressed J or counted two tabs; `masters`' check at the stone is tightened (E opens nothing).
  Checks (owner's machine, headless Edge, `SMOKE_WAIT=load`): `settings`, `journal`, `character`, `masters`,
  `spent`, `house`, `vow`, `farm`, `paths`, `lock` and the render pass; `intro` timed out loading with three
  browsers at once, then failed alone on its own check (it looked for "journal" in lower case in the cold fire's line,
  which now says "Journal") and passes since. Not yet seen on the owner's screen. Details: "The journal in the settings" under "The Journal" in Noted decisions.
- [x] **v4 COMPLETE** — "Bonds & Bloodline" (2026-12-03), the owner: "Finish V4". Two more houses in Brackenley
  (26 now): the weaver's and the chandler's, and their daughters at their doors — Isabel, standing at her
  spindle, and Beatrice, peeling rushes on her bench — two more neighbours to chat with. What else a talk
  with one of them may come to is NEVER told (the owner: "It should be like a suprise to the player that
  this is possible"): kind words that land once he has come by on a few days, evening walks once he keeps
  his days, a question asked, a wedding told over black with the bells, his wife at home (on a bench by
  the hovel by day, by the hearth of an evening, asleep at night) who asks each evening what tomorrow holds,
  sets it on tomorrow's board, and asks the next day how it went — and a child, born in the night, named
  by him, in the cradle, then on its feet, then at his heels. Gated by days kept, not the streak. Love pays
  nothing (the owner's choice). New: src/folk/maiden.js, maidenTalk.js, wife.js, wifeTalk.js, src/ui/wedding.js,
  houses weaver.js and chandler.js, a standing housewife (a chore at her door), maiden and child looks in
  figure.js and man.js, `CONFIG.bonds`, `folk[id].court` and `family` in the save (no saveVersion bump),
  unlisted test-world commands `bond` and `family`. How to Play says "twenty-six houses" and nothing of it;
  CROWNBOUND-Guide.docx is unchanged (its prose already says "some two dozen houses"). New smoke scenario
  `bonds`; it and the render, `village`, `households`, `neighbour`, `clerkwife`, `thatcher`, `house`, `spent`,
  `proving`, `settings`, `voices`, `map`, `clerk`, `cart`, `intro`, `alive`, `walk`, `sage` and `lock` pass
  (owner's machine, headless Edge, one at a time). The two houses were built by agents on the house bench and
  the maidens', child's and babe's looks by an agent on the folk bench. Seen in the suite's stills (Isabel
  spinning, the walk's dark, the wedding's first line, his wife on her bench) and in the dev pane, not yet
  played through by the owner; what the women say in free talk (the AI) has not been read against the real
  server. Details: "Bonds & Bloodline" under Noted decisions.

- [x] Merge — "Bonds & Bloodline, carried onto main" (2026-12-12). v4 (and "Only Mabel Asks") had been committed
  only on the owner's LOCAL `main` on 2026-12-03 and never pushed; `origin/main` went 333 commits on without it
  (The Ten Peaks, v5's Four Paths and Four Masters, The Week Ahead, The Farmer's Hand, The Journal…). Both commits
  were cherry-picked onto `origin/main` in a worktree and their conflicts settled against everything since. What
  changed in v4 on the way: the thatcher is Roger the FARMER now, so v4's thatcher pieces (createThatcher in
  world.js, his voices persona and chat lines, `&thatcher=in`) gave way to main's farmer, and the `bonds` address
  carries `&farmer=in`; the Quest Board is the journal, so his wife says "It’s in your journal"; figure.js keeps the
  masters' barbette and palm light beside v4's maiden, chaplet, fillet, child and babe; the households and farmer
  scenarios' own addresses now pin the two women in; land.node.mjs's `SINCE` names the two new plots and lanes
  (the meadow check then passes, proving nothing else re-rolled). The courtship is still told nowhere. `npm run
  build` clean; `bonds`, the render, `village`, `households`, `neighbour`, `clerkwife`, `farmer` (main's in place
  of `thatcher`), `house` (on a re-run alone: its 300 ms closed-door wait read before a frame, as noted before),
  `spent`, `proving`, `settings`, `voices`, `map` and `intro` pass (owner's machine, headless Edge, one at a time).
  `npm run ascent-check`, run from an LF worktree (see Session notes): every bench passes but land.node.mjs's three
  `backdrop` checks, which fail identically on plain `origin/main`; farming and farmhand pass. The owner's main
  checkout (its local `main`, a merge of PR #55 stalled there, an untracked src/paths/paths.js) was not touched.
- [x] Post-v5 — "The Lighting Pass" (2026-12-12), the owner, of four ways offered to make the game look more
  professional without leaving Three.js for Unreal: "yes start with number 1" — lighting and atmosphere. A colour
  grade laid into the tone mapping (richer muted colours, deeper shade, clearer light, cool shade and warm light —
  blacks and whites untouched, so the night is as dark as the owner made it); the haze toward a low sun takes its
  glow, as the sky does; less flat fill and more sun by day, at the golden hour and at sunset; ambient occlusion
  painted once into vertex colours — the feet of walls, trunks, stones, barrels and furniture darkened, and the
  ground by walls and under trees' crowns; and after dark a soft glow before every lit window and doorway in the
  village and the hovel. No rule, reward or save changed; nothing a frame (the grade is a few operations a
  fragment), no light or pass added, the same draw calls and triangles by day (+1 at night). New:
  src/scene/grade.js, occlusion.js, halos.js, scripts/bench/light.mjs (the lighting bench). Details: "The Lighting
  Pass" under Noted decisions.
  Checks (cloud container, headless Chromium in software, `SMOKE_WAIT=load`, one at a time): all fourteen of
  `npm run ascent-check` good (land.node.mjs among them: the land's own colours bit for bit as they were); the
  render, `sky`, `village`, `house`, `clerk`, `character`, `hearth`, `peaks`, `aerial` and `front` pass; then the whole
  browser suite was run on the merge with `main` (One Kind Each): all 51 runs pass; after merging
  The Cart Lady Gone, the render, `village`, `market`, `house`, `sky` and `clerk` pass again. Merged into `main` and
  deployed to Pages (2026-12-13). The lighting bench photographed twelve views before and after with no page error
  (so every shader compiles: the village, the hovel, Dame Idonea's house, the Commons, Coppercrown). The occlusion
  pass measured about 0.2 s at load in plain node. NOT verified: anything on a real GPU or the owner's screen (the
  frame cost of the grade is a few operations a fragment, not timed), how the night glows read at a real frame rate.

- [x] Post-v5 — "One Kind Each" (2026-12-12), the owner: "Change the Combat system so the diffrent mentors only teach
  what their skill is so if they are a wizard they only teach wizidry" — and, asked, "Each teaches their own kind".
  Each of the four masters teaches ONLY his own kind — Sir Warin the swordsman's cuts, Dame Idonea the spells, Master
  Gervase the devices, Lady Basilia the sorcery — and teaches it to any squire, his own or another master's, so the
  kinds can still be mixed by going to each master; the mentor still gives the work, raises the militia and crowns.
  The first lesson at the choosing is the master's own kind; a visit offers "Teach me <art>" by name; "What comes
  next?" sends him to the other masters for theirs; another master's squire is taught; a device from Master Gervase
  is built at the squire's own mentor's bench; the narrator and the waymark name each art's master. No save change.
  How to Play, the Character page and CROWNBOUND-Guide.docx (rebuilt) say so. Also fixed: the suite's caption
  recorder (smoke.mjs `__seen`) read the caption box's text when its observer ran, so two captions set in one task
  — the wolves' warning and their end, in a fight stepped by hand inside the page — kept only the last, and
  `ascension` failed "no warning as the pack sees him" on `main` every time; each caption is now recorded by the
  text node it put in, and `ascension` passes. Checks (owner's machine, headless Edge, one at a
  time): on the branch `paths` (reworked), `character`, `coronation`, `masters`, `settings` and `crown` pass;
  merged with `main` (Bonds & Bloodline), `npm run build` clean and `ascension`, `paths`, `bonds`, `settings` and
  `character` pass. Plain node, on the merge and a CRLF
  checkout: every bench of `npm run ascent-check` passes but land.node.mjs's three `backdrop` checks (the same
  on `main`), and farming and farmhand pass. Not yet seen on the owner's screen. Details: "One
  Kind Each" under Noted decisions.
- [x] Post-v2 — "The Cart Lady Gone" (2026-12-12): the peddler, her cart, mule, hours, rotating stock and shop
  panel removed; owned items kept. Details: "The Cart Lady Gone" under Noted decisions.
- [x] Post-v5 — "The Realistic Hero" (2026-12-13), a TEST behind Settings → Your Character's Look (Classic is the default
  and unchanged): the player as a lifelike man — MakeHuman's CC0 body, skin, eyes, brows, lashes and hair, in clothes grown
  off his own body (a wool tunic and skirt, a belt, hose, boots, a woad hood) — skinned to the player's own rig, so every
  animation drives it. Details: "The Realistic Hero" under Noted decisions. Checked (owner's machine, headless Edge):
  standing, walking, the three swings, sitting by the fire, the hovel, the Character page and the Settings switch
  photographed with no page error (scripts/realhero/shots/); in Classic mode the render, body, walk, character, settings,
  hearth, combat, house, paths and coronation smoke scenarios and the character, rules and bodies benches pass; intro fails
  on a harness screenshot timeout, the same on unchanged main (5005214).
  Not seen on the owner's screen or a real GPU.
  The clothes polished the same day (the owner: "make his cloths fit him and look realistic"): folds, hems, a bloused
  tunic, a gathered hood, a buckle and purse, boot cuffs, a wool weave and sheen, the hairline softened — photographed
  standing, walking, swinging, by the fire, close up and on the Character page (scripts/realhero/shots/clothes-*.png); in
  Classic mode the render, character, settings, body and walk scenarios pass again. Draw calls unchanged (278 in the
  quarter view against classic's 318), ~22k more triangles a frame with the shadow pass.
  Then (same day, the owner: no dirt on his face, more mocks of the outfit, a realistic run, real shoes): a clean face,
  shoes with soles, the legs made truly plumb (the knee had stood 11 cm off the rig's), a gait of his own, and four
  outfits to choose between (the woad hood, the ploughman, the harvester, the shepherd) — rebuilt in a cloud container
  from the makehuman repository on GitHub, the hair, brows and lashes carried over from the last build. Checked (cloud
  container, headless Chromium in software): every outfit photographed standing, close up and running, the run cycle
  frame by frame before and after (scripts/realhero/shots/), the Settings outfit row and the Character page with no page
  error; in Classic mode the render, body, walk and settings scenarios pass. Not seen on the owner's screen or a real GPU.
  Then (2026-12-14, the owner kept the woad hood: "it just needs to look more realistic"): the tunic hangs from the chest
  instead of clinging, the capelet falls taut from the collar, uneven folds everywhere, hems with thickness, the hood lying
  down the back, leather boots and belt in a leather material, and contact shadows baked in. Checked (cloud container,
  headless Chromium in software): the hood photographed front, side, back, close up, in the sun and against the light, and
  running and walking frame by frame; the other three outfits photographed (their shoulder holes, older than this, mended);
  the Character page with the realistic body; in Classic mode the render, body, walk, settings and character scenarios pass.
  Not seen on the owner's screen or a real GPU.
- [x] Post-v5 — "The Tutors and the Quiet Rooms" (2026-12-13/14), the owner: tutors in the library for a class, a
  lesson, a test and homework; in-game homework to reinforce what was learned; a closed-off private section with a
  couple of private rooms and whiteboards big enough to read. The Library under the Falls' east wing: an oak door
  from the hall, two study rooms (a door each, a table, a 3.2 × 1.6 m whiteboard written on full screen and kept on
  the wall), the tutors' room with Ines, Theo and Hana (a lesson gone over and said another way, Quiz me, questions
  answered by the AI or by the lesson's own words, a practice test of up to 12 from the lessons heard and what to go
  over, the homework with hints); every lesson heard leaves 5 practice questions, done from the notebook, a carrel, a
  study room's table or with a tutor. Nothing pays. No saveVersion bump. Details: "The Tutors and the Quiet Rooms"
  under Noted decisions (with the twelve questions left for the owner). Checked (cloud container, headless Chromium,
  `SMOKE_WAIT=load`, on the final tree): the new `tutors` scenario passes, and `university`, `settings`, `proving`
  and `peaks` pass; the libui browser bench (all 56 scenes: the homework's, the whiteboard's and the tutors'
  together) passes; `npx vite build`, `npm run ai-check`, `lessons-check --full`, `catalogue-check` (17 warnings, as
  before) and every node bench in scripts/bench pass. Not seen on the owner's screen or a real GPU.

- [x] Post-v5 — "The Five Virtues" (2026-12-14), the owner, in one message: sorcery and wizardry combined under Wisdom
  as the WIZARD ("You can still cast spells with your hands however they will be less powerfull and more frequent"),
  Influence growing the DRAGIC ("short for dark magic user"), and "The 5th virtue will be Mindfullness … the fighting
  style for this will be called a Meric". Built whole, nothing asked back: five virtues (`mnd`, green; the ranks one
  level higher, 5 · 13 · 26 · 46 · 71; saveVersion 15), five kinds and five masters (Elder Oswin, the meric's, in a
  new grove in the wood north-west of the village, drawn on The Bounds), the wizard's twelve spells from a bare hand
  at 0.7 of their power and 0.6 of their wait, the dragic's eleven arts (minds weighed by XP — `CONFIG.minds` against
  his whole XP — for Dominion and Body Switch under half and the Aura Blast under four fifths; Shadow Step by
  Influence, to any place he has stood in at 20) and the meric's six (the best outfit, 1.5 × health, vines that hold
  and a Thorn Spear that kills what is held, Absorb of wood, water, fire and lightning). How to Play, the Character
  page, the journal's pickers, the Sage's prompt, the map and CROWNBOUND-Guide.docx (rebuilt) say so; a toast tells
  it once at the first load. Found and fixed on the way: a Shadow Step begun at the head of the workshop's stair did
  nothing (the glue let a man under the ground only from a pace below the turf); Flight could be begun on an open
  door's threshold and rose through the lintel (now `insides.skyAt`); a freshly loaded Meric stood at 20 of 30
  health (a whole man is whole still when his title's health changes); a v10 save with a stray or missing virtue
  could be thrown away at its recount; the fifth virtue is vetted at every load (a level that was a word or a list
  made a Lord a Peasant, or a King, at his next deed). Two checks of the browser suite that failed for reasons of
  their own were put right: `bonds` failed one day in five (the weaver's kind word of the day, "the best part of my
  walk", was taken for the asking — on `main` too), and `proving`, `farm` and `reckoning` counted four virtues or
  save version 14. (So did `libui.node.mjs`, which is in no suite and not among the checks below: it failed on that
  one check until Martia's joined check set it to 15, 2026-12-17, in 3f4714e.)
  Checks (a cloud container, plain node 22 and headless Chromium in software, 2026-12-14). Plain node, on the final
  tree: all sixteen of `npm run ascent-check` pass — rules (11.6 million titles), masters, bodies, insides, land (97),
  the new grove, yard, hall, house, workshop, character (82,296), glue (and its 73 guards, each taken out in
  turn and caught), ascent, saves (256 saves, each loaded whole), held and the new
  virtues; `npm run ai-check` passes; `npm run build` is clean. The browser suite, one scenario a process: all 47 of
  smoke.mjs (the render pass and its 46 scenarios) passed on the build one fix before the last — 45 of them run three
  at a time, where `farmer` and `undone` failed on timing alone (a key not yet taken, a toast not yet raised, with
  three software-rendered browsers on four cores) and both passed run alone. The last fix after that (the Meric
  whole at a load — ascent.js `dress()`, reached only under the Meric's title, which no scenario of smoke.mjs wears)
  was then checked on the FINAL build: the five Ascension scenarios (`paths`, `character`, `ascension`, `coronation`,
  `masters` — all moved to five, Elder Oswin's grove and the new arts in them) and the render pass, `crown`,
  `proving`, `combat`, `keys`, `settings`, `map`, `farmer` and `undone` — fourteen runs, all passing, two at a time.
  NOT checked: nothing of it has been seen on the owner's screen or a real GPU (how the new arts, the outfits and
  the grove LOOK and sound is judged only from headless screenshots and a software rasteriser); `npm run smoke` as
  one command was not run (the scenarios were run one a process, as above); `node scripts/lessons-check.mjs` and the campus, slate, Hollin and swim benches were not run
  (nothing of theirs was touched); land.node.mjs `--mutants` was run one mutant at a time, not whole. Known and left:
  the camera's eye can pass inside Elder Oswin's hut (18 looks of 8,959, as the yard's pavilion); a King's Shadow
  Step toward a straw figure carries him out of the glade; a lob does not clear Lady Basilia's court wall (as the
  Fire Pot before); the other four virtues are still not vetted at a load as `mnd` now is (a level written as a word
  in a hand-edited save — older than this change). Details: "The Five Virtues" under Noted decisions.
- [x] Post-v5 — "The Voices" (2026-12-15), the owner: "make all of the NPCs actually speak instead of you having to
  read. but with subtitles". Everyone who talks in the speech box speaks aloud in a voice of their own (the browser's
  speech; a woman's or a man's, older or younger, the same each time), the box showing the line whole as its subtitle;
  a line said moves the talk on by itself, E skips ahead. Also the stage's players, the miller's tally and words called
  through a door. Settings → Voices: on / subtitles only, volume, a sample, wait for E. New: src/ui/speech.js,
  `CONFIG.speech`, prefs.js's voice slots, smoke scenario `speech`. Details: "The Voices" under Noted decisions.
- [x] Expressive voices. The local neural cast keeps each person's identity across lines. In
  `t.say`, use the optional `emotion` field for scripted beats (happy, angry, scared, sad or neutral).
  Other lines use the words and stage directions in `src/ui/expression.js`. Short sentences with the
  same mood can share a take. The model takes stress and pause controls from `src/ui/voiceModel.js`
  before synthesis, and `src/ui/intonation.js` gently adjusts pitch and volume afterwards. Browser speech approximates one mood per line if the model fails.
  Settings → Voices → Hear Mabel’s moods plays the four examples in order. Rebuild the fixed clips
  with `node scripts/render-greetings.mjs` after tuning. Check `scripts/bench/cast.node.mjs`,
  `scripts/bench/emotion.node.mjs` and the `neural` and `speech` smoke scenarios.

- [x] Post-v5 — Character previews (2026-12-16). Esc → Character now puts the portrait and vitals beside
  the five fighting styles. Click a style for a sample or any of the 43 arts for its own three- or four-second
  clip, even before choosing a mentor. Replay repeats it and × returns to the portrait. The clips use the
  game's animator, arts and effects in a separate practice yard. They leave the player, stamina and keys
  alone. See src/ui/characterStage.js, artDemo.js and previewYard.js, the character and held benches and
  the character browser smoke test.

- [x] Post-v2 — "Martia, the City of Knights and Artificers" (2026-12-07 … 2026-12-18), the owner: "Change the name of
  Hollen cross to Martia there is going to be no religion in this game. And make it a bustling city 10 times the area
  of brecklys villege with 2 and 3 story buildings. …" The market town at the east road's end is the walled city of
  Martia, light grey stone in two and three storeys (about 10.4 times the area the village's houses and yards fill),
  and the dealer's yard is its Foregate. Inside: the Strip and its crowd, the smith (arms, armor and horse armor in
  the owner's grades — v3's more gear tiers — and since the merge the only seller of blades), four restaurants (lively
  and brisk), the Dented Helm and its knights' club with a duel ladder for every path, the Artificers' Square and its
  judged contests, a racecourse. No religion anywhere in the game. `gear` and `martia` in the save, `travel.at`
  'martia' (no saveVersion bump); the city is one lazy chunk (the first load within 32,768 B gzip of main 6bb20f8's).
  How to Play, the Map (a fifth view) and CROWNBOUND-Guide.docx say so. Verified at 52f8a1a, before the merge (cloud
  container, headless Chromium in software, one scenario at a time): `npm run martia-check`, the six district benches,
  `npm run ascent-check`, peaks-node, libui, the build, the contract on the build, the first-load measure, all 31
  Martia scenarios then, and nine of the main suite's (default, edge, map, settings, proving, ride, cart, walk,
  combat). Main 6bb20f8 merged in on 2026-12-16 (41e29ad: checked there by martia-check, every district bench,
  ascent-check, peaks-node, libui, saves, insides, land, the contract on the build, main's smoke.mjs scenarios and the
  Martia scenarios, all green but city-night, city-weight and city-crowd's frame time); the whole game was then
  reviewed in play and the findings the lead ruled to mend were mended on the merged tree, each group's work checked
  by a checker of its own (docs/martia/RULINGS.md R43 … R46): among them the plan out of the first load (+26,262 B
  over main's), the sky drawn after the land (the merge's heaviest frames 32–57 ms lighter), and the ring's rules for
  every path (a parried art does nothing; only a parried plain swing counts toward the break). Then the last
  integration (R47: the place bench's marks drawn after the sky, the sky's rule pinned for every scene —
  sky-order.node.mjs, last of ascent-check —, the score card on a phone, the guide rebuilt; and main's libui.node.mjs,
  whose save-version pin had stood at 14 since The Five Virtues made the save 15, set to 15), committed as 3f4714e,
  the tree the joined check of the whole game ran on, all green: every node bench (41 runs, libui once its pin was
  set), smoke-martia 37 of 37, main's smoke.mjs 52 of 52, city-weight 5 of 5 in a row alternated with 52f8a1a's build.
  Then R48, 1da82ae (each mend proved by its own checker; the photo benches and glue's `--mutants` run by its mender):
  the gold cross on Lady Basilia's great chair (main's) made a gold flame, the city built in short slices (its longest
  5.3–8.7 ms but for a stray pause, was 21–54), the city's own lazy chunks held to 220,000 B gzip; its joined
  re-check, on 1da82ae's tree, all green: the build, first-load (+26,347 B over main's; the city's chunks 210,302 B),
  the contract bench --dist, martia-check, ascent-check, the hall and masters benches, 36 smoke-martia scenarios and
  the 16 of main's smoke.mjs scenarios the change reaches, each on its first try (city-walk's longest slice 5.6 ms);
  the 37th, city-weight, 5 of 5 in a row alternated with 52f8a1a's build, and 5 of 5 with 3f4714e's, after a first
  round lost to a slow host (5 of 5 red, 52f8a1a's own build red once beside it). These notes came in the commit after
  1da82ae. NOT verified: a real GPU, anything by ear but the two new sounds rendered and compared. Not merged into
  `main`, not deployed. Details: "Martia, the City of Knights and Artificers" under Noted decisions.

### Session notes
- The lighting bench (2026-12-12, The Lighting Pass): `npx vite build --outDir <dir>`, then
  `node scripts/bench/light.mjs <dir> <out-prefix> [view…] [scale=1] [port=5207]` serves that build, loads the real
  game on a blank save (the opening skipped, every villager within) and photographs each named view to
  `<out-prefix>-<view>.png` with its draw calls and triangles: green-noon, green-wide, lane-noon, golden,
  golden-wide, sunset, night, night-lane, hovel (the village, at pinned hours), idonea and idonea-night (stood on
  Dame Idonea's ceremony mark), commons and coppercrown (set down on the peak, the eye as it falls). Build the old
  commit into one folder and the new into another and photograph both: a change to the light, the fog or the grade
  is judged before against after. It exits non-zero on a page error (a shader that will not compile is one). The
  browser is SMOKE_BROWSER, else /opt/pw-browsers/chromium.
- Headless Chrome renders in software (SwiftShader) at ~9fps since the Renovation; the loop's
  sub-stepping keeps sim time real, so the suite's waits still hold. `render info` is captured
  at frame 12 as well as frame 90. For a real-GPU look, build and open the `crownbound-preview`
  launch config in the Browser pane (it is its own origin: a blank save, no mirror, so it
  cannot touch the real save) — but timings from a hidden pane are worthless.
- Deploying (manual — the gh token has no `workflow` scope, so there is no Actions workflow):
  `npm run build`, copy dist/ to a temp folder, add an empty `.nojekyll`, `git init -b gh-pages`
  there, commit, and force-push that folder to the repo's `gh-pages` branch. Pages rebuilds in
  about a minute. Pushing `main` alone does NOT update the live site.
- The server (The Sage's House, 2026-12-03) is a Render web service from render.yaml, deployed by
  Render from `main` (Render auto-deploys on push once the Blueprint is connected). First time:
  Render → New → Blueprint → this repo → enter ANTHROPIC_API_KEY. Check it with
  `https://crownbound-sage.onrender.com/healthz` (`{"ok":true,"key":true}`). If Render named it
  otherwise, change `CONFIG.ai.server` and rebuild Pages. Changing a model or a max_tokens in
  config.js changes what the SERVER allows too — push `main` so Render redeploys, as well as
  Pages. `npm run ai-check` before either.
- The university's own checks, besides the `university` scenario: `node scripts/lessons-check.mjs`
  (every lesson's shape, and every JS exercise run: solution passes, starter fails — run it after
  touching a lesson); the slate's bench (`npx vite --port 5181 --strictPort`, then
  `node scripts/bench/slate.mjs`); the campus bench (port 5183, `node scripts/bench/campus.mjs
  [view…]` → scripts/bench/campus-<view>.png; `node scripts/bench/campus-node.mjs` walks the whole
  campus in plain node — run it after moving anything on the campus); the Foregate's (port 5182,
  `node scripts/bench/martia.mjs` — hollin.mjs until Martia, 2026-12-07; since The East Road it
  builds the whole world and looks at the Foregate where it lies, and `martia.mjs city` at the
  city's weight views); the swim bench (`node scripts/bench/swim.mjs`, vite on 5191);
  the library's (`node scripts/bench/library.mjs`, vite on 5195); the library's sheets (`node
  scripts/bench/libui.mjs`, vite on 5197; and `node scripts/bench/libui.node.mjs`, plain node); the
  counselor's talk (`node scripts/bench/counselor.node.mjs`, plain node — run it after touching the
  catalogue's majors or general education); the library's shelves and every spot reached from its
  doors (`node scripts/bench/enghall-node.mjs`, plain node). In a
  cloud container the browser is `SMOKE_BROWSER=/opt/pw-browsers/chromium`.
- Headless verification: `npm run smoke` (or `node scripts/smoke.mjs <scenario>` after a build) serves dist,
  loads it in headless Edge via puppeteer-core (devDependency only), fails on console errors, writes
  scripts/smoke.png. `?smoke=` URL param exposes window.__game (camera setView etc.) for screenshots.
- The suite opens every page with `&hour=13` (the sky held at one in the afternoon), so its
  screenshots are daylit whenever it is run. For a look at another hour: `?hour=21`.
- It also opens every page with `&intro=0` (`DAY` in smoke.mjs): no opening, no cold fire's
  waymark — a blank save as it was before The Opening. Only the `intro` scenario loads
  without it. A new scenario that begins on a blank save must keep `${DAY}` on its address,
  or it will sit on the title card with the keys withheld.
- And with `&farmer=in` (`NOON` again; `&thatcher=in` until The Farmer's Hand): the farmer kept within, so
  that nobody stands at the field's fence or in his yard in a walk the suite takes (the walk home from the
  field passes his door) or takes its E. Only the `farmer` scenario brings him out. And because `&intro=0`
  switches the field's schooling off (main.js `farmSchooling`: no hiring, lesson or call — the field worked
  as it was before the farmer), `farm`, `plough`, `spent` and `proving` work the field as they always did;
  `farmer` loads with `&farm=1` to have it.
- And with `&weaver=in&chandler=in` (`NOON`, and on every load that builds its own address, 2026-12-03):
  the weaver's and the chandler's daughters kept within, so no scenario meets them, takes their E or
  photographs them by the hour. Only `bonds` brings them out. A new scenario with its own address must
  carry it too.
- And with `&village=in` (`NOON` again, and written onto the eight loads that build their own
  address — `cart`, `neighbour`, `miller`, `shed`, `clerk`, `clerkwife`, `farmer`): the
  householders kept indoors, so that nobody stands in a walk the suite takes, takes its E (nearest
  wins) or is in a screenshot by the hour. Only `households` loads without it. A new scenario that
  builds its own address must carry it too.
- And with `&flaxwife=in&clerkwife=in` (`NOON` in smoke.mjs, which `DAY` is built on; the clerk's
  wife was added 2026-11-30 and is kept in the same way — only `clerkwife` brings her out): the woman of the
  flax garth kept indoors, so that nobody calls out to a man the suite walks past her house
  (the `body` scenario strafes by it, `village` photographs the birch lane from inside her
  hail) and no screenshot depends on her hour. Only the `neighbour` scenario brings her out
  (`flaxwife.pin('out', { atOnce: true })`) or leaves her to the clock (its own two loads
  without the pin). Traps a reviewer found, for whoever writes the next scenario about her:
  the pin belongs on `NOON`, not `DAY` (`intro` loads with `NOON` only); main.js reads the
  FIRST `flaxwife=` on the address, so one appended after a pinned `DAY` does nothing; a
  STRANGER's day is the same on every date (out all her waking hours) but a FRIEND's slot is
  a hash of the date — never leave a friend unpinned and expect a place by the calendar; and
  `?hour=` holds the hour she reads even in the test world, so `time` moves her only on an
  address without it.
- Regression scenarios (run all after meaningful changes):
  `undone` deeds left undone: a fresh save shows none; yesterday's undone deeds (not the done one) wait, with their days (a carried deed's counted on), and the load says so; the board's first block, the nudge only on the two-day deed; carry with a reason (on today's list, `missed` kept, the miss saved); an unchanged "smaller" deed refused, a smaller one posted afresh; nothing paid or taken; a second morning lists the same words once and keeps an older waiting deed; carry still offered while the day has an hour left, the pattern line, let go clears the block; the hour — a carried deed's box opened on the calendar's tray and asked outright, given 3 PM and "the library" (spaces tidied: its plan "at 3 PM, at the library") and shown at 3 PM with its place, a smaller one asked too and, shut, left in the tray with no hour, a legacy plan carried into `unfinished` and shown on its row; the quick places — learned first, then the defaults, "the library" and "at the library" once, ink marks on all, a tap filling the place and a tap again emptying it, a deed set at 7 PM with its place's mark and the calendar link (Google's new-event address, the deed, the place, today 19:00–20:00, a new tab), the place learned; the Tome's Pattern — "No deeds yet" on a fresh save, then a deed set at an hour done keeping `planned`, done 1 of 6 (17%), set at an hour 1 of 2 against 0 of 4 without, Athleticism 1 and the three untouched, too big ×1 · forgot ×1 with its hint; Mabel notices — a carried deed's plan held up, on a visit her greeting alone then the waiting deed named (with her menu), kept for the day and not said on a second visit, glad of a slipped deed done, nudging one two days undone, silent when nothing slipped (screenshots → scripts/smoke-undone.png, -plan.png, -pattern.png) ·
  `''` render · `quests` the calendar (24 hours, seven days from Today, the colours' key; no deed set unnamed without a sage) + a deed set at 7 AM with its place under it in its red box, kept with its hour, place, plan and virtue, and done (planned) + weekly+monthly complete flow + a second deed of two virtues (red with a purple band, XP shared 13 + 12, coins in full, no streak or stamina change, the share shown before Mark Complete) + a virtue unticked leaving nothing to claim, yellow Wisdom and blue Intelligence, a deed moved to 1 PM, the board shut forgetting the open box, a deed taken down + the day filled to 16 hours, a further deed refused + purple Influence + three virtues sharing 9 + 8 + 8 + a deed set for tomorrow (kept ahead, counted on its day's button, not to be marked done today) + on the morrow the undone waiting with their virtues, tomorrow's deed on the board at its hour, the streak kept (screenshot → scripts/smoke-quests.png) · `rollover` stale-save day handling ·
  `fire` streak-35 blaze + stamina drain (to 1 — nought would send him to bed) · `combat` dummy (its damage number shown over its head, legible size; screenshot with the page clock held → scripts/smoke-damage.png)/rats/miller-tally greeting/death
  (respawn at the cot) ·
  `walk` movement · `keys` no mouse, the camera stepped by hand: F swings (5 stamina), ← held 1s turns 2.2 rad and stops dead on letting go, → turns back, a tap nudges (even one let go before any frame saw it), − known by its character alone, ↑ ↓ to the pitch bounds, − = to the zoom bounds, a touchpad glide zooms by how far and a pinch zooms the eye not the page, W + → walks a curve, a panel opened mid-turn stops the eye and the arrows do nothing under it, the Charter lists F and the arrows · `body` the player's weight and limbs, stepped by hand at a fixed rate:
  sprint wind-up and sliding stop, knees straight standing / folded crouched with the sole
  planted, the leap's wind-up + height + landing fold, a wall taking his speed, the roll's
  reach and upright finish, planted feet skating under 25%, no NaN joint, the three swings
  chaining 0→1→2→0 and starting over after a pause, footfalls reported while running (none
  standing) and one landing per leap (mid-stride screenshot →
  scripts/smoke-body.png) ·
  `hearth` by the fire: not sat at 1.5s, sat by 2.2s (waist low, knees up, facing the
  fire, the stick lying flat on the ground beside him, not vanished), W stands him up (stick back in the fist) slowly then walks on, the spawn is not near enough,
  too close he shuffles back, a click (no swing, no stamina) and a bite both get him up
  (screenshot → scripts/smoke-hearth.png) ·
  `tome` save export/import round-trip + chronicle deed list + screenshot ·
  `house` door collider open/close + the peg rack (E opens its panel, all three weapons listed, Hang up empties the hands — no swing, no stamina, saved — and Take up the cudgel puts it in hand) + chest E opens lid + panel, Esc lowers it + cot sleep/heal (mid-nap pose screenshot → scripts/smoke-sleep.png)
  + the cot heals and marks no night (no bedtime, nothing in the log) + an older save's cot nights kept and its
  bedtime bookkeeping dropped at the load, read on the journal's Sleep page (openPanel('ledger')) +
  interior screenshot · `exchequer` counter prompt + E-open + an untouched ledger's three questions (no preset chips, a goal with no name refused, a goal with no sum refused, the pace line, sealed) + coffer/figure/track shown + money put into savings from the Today card (savings, the month's saving, pledge kept, today's entry listed) + a recount leaves the month's saving + booth screenshot ·
  `market` (since The Cart Lady Gone) no cart in the world, no shop panel, no cart in the layout; owned wares seeded and shown in the hovel; the rack (stick ⇄ cudgel), the chest's pictures and read-mores, a loaf from the larder heals (panel → scripts/smoke-chest.png) ·
  `crown` v5→current migration (incl. best owned weapon → chest.wielded, str's level
  landing on ath, and int reset to level 1 with the rank recounted)
  + last-level daily completion → King + coronation once-only · `farm` v10→current migration
  (a fallow strip) + ridge prompt + E takes up the hoe, the ridge is redrawn, no pay before the
  last ridge + the wage paid once + one job a day + the field kept across a reload + the rest
  of the crop on a pinned clock (sow/weed/reap, half-done looks, nothing spoils, harvest pay
  and its history deed, back to stubble) + no XP earned + the Charter's section (screenshot →
  scripts/smoke-farm.png) · `settings` the settings (Esc): no Charter post where it stood (no
  prompt, nothing solid, off the layout), Esc with nothing open opens them (the keys let go), the
  Reins, Sage, Scribe and test-world door in them, the Keys and How to Play folded, the keys listed
  (Esc named), How to Play's rules drawn from config (daily reward, stamina caps, the King's levels,
  the chapwoman's hours) and no word of the Charter, a fold kept open across a redraw, Esc shuts them
  (keys back) and a second Esc opens them again with the folds shut, "Return to the game" shuts them,
  no Quest Board in them, three tabs (Settings · Character · Journal); the Journal tab opens the journal where he
  stands, in the settings' place (titled Journal, the same row of tabs with Journal chosen and Return to the game,
  full screen, not easing in; Deeds, Sleep, The Vow tabs; the board's deeds, bounty and campaign posted, done and
  taken down with their pay and save — screenshot → scripts/smoke-settings-board.png), its Character tab back to
  the settings' Character page and Journal back again, Esc shuts it, J opens nothing, its Return to the game shuts
  it; nothing where the board's post stood, and E there opens nothing; Esc over the
  board shuts only the board, the Tome without them and saying where they went (screenshot → scripts/smoke-settings.png) ·
  `journal` the journal (The Journal, 2026-12-12): no post and a blank save's empty sleep; Esc and the Journal tab open it on Deeds
  ("Journal", the tabs Deeds · Sleep · The Vow, the calendar and the bounty; a deed set there kept); the Sleep
  page with no plan (the config's times, "8 hours of sleep", no question, "earns no XP"); a plan written (10:30 PM,
  6:30 AM), no question about a night before it, nothing paid; The Vow page; Esc and the Journal tab again, J and E with nothing near opening nothing; the
  ledger and the candle opening their pages; the plan backdated three days and a reload: the journal opens itself on
  the Sleep page asking about last night (Save held until both are answered — screenshot →
  scripts/smoke-journal-sleep.png); in bed yes, up no at 7:15 → half kept, its times, nothing paid, told, not asked
  again after Esc or a reload; "I don't remember" passes it over with nothing written; the plan changed and taken
  away; no night in the history ·
  `reckoning` v6→current migration (no month closed on an empty ledger) + verdict rules (with and without income/spending) + a day's money through the panel (blank refused, in/out/save with notes, a mistake struck out, the month's sums) + the month closed on a pinned clock (fat from in/out/saved, conquest, 300 Intelligence XP, no coin, log cleared, no second close) & next summit + a v12 save's `laid` migrated and its owed months closed on load (two unreckoned, one held) + a recount and a later month's entry counted apart (bled, then held) + the climb's bars and the seals (months past unfolded → scripts/smoke-reckoning.png) ·
  `alive` villager breathing spread + head-track/greet for all three (off-axis stand, or the
  turn is ~0) + head returns at distance + fidget fires + miller walks his rounds & his prompt
  follows (stood beyond him, out of his post's reach) (screenshot → scripts/smoke-alive.png) ·
  `sage` fetch-stubbed (a thinking block before the text, 200 + 4 tokens of usage): a deed set unnamed is named Athleticism and coloured red, the request (claude-haiku-5-5, max_tokens 8, thinking disabled), the word of his verdict, done with no picker and no second call; two virtues named and shared 13 + 12; a deed named by hand never sent; the Tome's cost line (under 0.005¢, 0.0022¢, 200 + 4 tokens); a judgment that came back dear (600 tokens) raises the next estimate past the limit — the form asks the player, no call is made — and a fresh estimate is back under it; a nonsense verdict at a bounty's completion falls back to the picker, and on the calendar leaves the deed unnamed; Tome dismissal clears the key and the form asks the player (screenshot → scripts/smoke-sage.png) ·
  `chronicle` v7→current migration (old str/agi deeds re-tagged ath) + fetch-stubbed weekly entries: a failing call writes nothing,
  the next load retries, one written entry per load, the empty week left blank for free, week
  order kept, Tome journal newest-first (screenshot → scripts/smoke-chronicle.png) ·
  `spent` stamina to 0 inside the field fence → he walks home through the gate (not hurried),
  door opened, abed, keys dead, rest card says tomorrow + the owed deed; daily posted from bed
  counts, refills to 480 and gets him up; emptied again (daily done) he goes back abed and the
  card offers no refill; the card marks no bedtime (no "Retire for the night"); reload finds him abed; a new day
  frees him with a full pool; E hurries a second walk; midnight with the game open (the save's day marks set
  back on the live state, then the deed clock's `lock.check()` turns the day) gets him up with his keys
  abed, on the walk home (stopped where he stands), waiting to set off under a panel and in a hurry's fade,
  and a man emptied on the new day is still put to bed (screenshot → scripts/smoke-spent.png) ·
  `map` M opens the map, both sheets draw, kingdom + village named, home ringed, hover caption,
  plan opens on The Green at the spawn, The Bounds button, M closes and frees the player, the
  arrow moves north-east when he stands by the strip, the zoom kept for the session, Esc
  closes, M does nothing under the Charter, the Charter lists the key (screenshots →
  scripts/smoke-map.png, scripts/smoke-map-bounds.png) ·
  `sky` the pinned ?hour=, the sun east in the morning / due south at noon / west in the
  evening, noon's light and haze, sunset at six by the clock (up at 17:45, down at 18:15, June and December alike, a New York July too), no key light
  at dusk, stars + moonlight + dark haze at midnight, the beam never flatter than 18°, June
  against December, a known full moon and new moon, the wall clock read as is under an emulated New York
  clock (screenshots → scripts/smoke-sky-noon.png, -sunset.png, -dusk.png, -night.png) ·
  `proving` the test world: the true world has no command line, the Tome's door leads to
  `?test=1`, a save of its own and the tab's title, `/` opens the line and typing there moves no
  one, then by command: stamina, rank (and `rank sage` refused), level, xp, the Coronation
  held and taken back, coins, streak, daily + reset, give/take, farm, tp (the board's prompt
  offered), stamina handed back on the road home and abed, own commands made / run with a
  word passed on / forgotten / kept through a reload and a wipe, built-in names refused,
  `help` and P (the line opened with every command listed, nothing typed into it),
  `time`, `nextday` (the game's day moves, the streak holds; two missed nights kill it),
  `time real`, `market on`, `copy`, `reset world` — and at the end THE TRUE SAVE UNCHANGED to
  the letter, then `leave` back onto it (screenshot → scripts/smoke-proving.png) ·
  `intro` the opening on a blank save: the title with him abed and the game's keys dead, an
  unfinished opening owed again on reload, Enter → the dream (crown, "Thou art King.", snatched
  away), the waking's two lines (the village named, the hour kept), he rises by himself to the
  wake spot, the oath (an empty answer refused, the Epic inscribed, the daily's config numbers,
  the Daily posted), the keys handed over (owed no more, the keys told, no "humble clearing"),
  his door offered first though the cot is nearer and E opens it, outside the line said and
  the waymark put away (no board since The Journal) with the line sending him to his journal ("press Esc, open your Journal"), Esc and the Journal tab opening it
  on its Deeds page with the oath's words, the first deed lighting the fire with its one toast, an
  ordinary load after, `?intro=1` once (the word taken off the address; Esc skips, nothing
  lost; played through, the oath shows what is sworn), a newcomer back with no deed shown the
  way again, skipped at the title, `?intro=0` the old first load, the test world owing none
  and its `intro` command (screenshots → scripts/smoke-intro-dream.png, -waking.png,
  -oath.png, -door.png, -fire.png) ·
  `village` the 24 neighbours' houses: 24 plots, houses and names; each house's own collider
  puts out a man set inside it; each on ground of its own (clear of the old things, the trees
  and boulders, the road, the strip and its track, the rats' yard, the bounds and each other);
  every doorstep standable and the way home found from it (no long way round), and from five
  other spots; windows dark by day and lit at night; hearths smoking; the rows baked (≤14
  meshes) and under 144k triangles; the map's The Village showing 24 roofs, each with a line
  of its own that names no year or country (screenshots → scripts/smoke-village-green-north.png,
  -green-south.png, -oak-lane.png, -birch-lane.png, -east.png, -from-strip.png, -hill.png,
  -air.png, -dusk.png, -night.png, -map.png) ·
  `plough` the plough by the gate on a blank save, every step of the player taken by hand:
  laid by it is solid and offers its handles; E takes them (turned the way it points, fists on
  the handles, the stick put away, its colliders parked); no swing, leap or stamina spent with
  it in hand; a second's walk at the hauling pace with the wheels turning, a turn no faster
  than `haulTurn`, S drawing it straight back; the far fence stopping the wheels; E at a ridge
  → brought round, drawn back to the head, the share in the earth on the crown's line, the
  crown turned up behind the share and flat ahead, no pay yet, the wheels never through a
  rail; a movement key calling him off with the plough still in hand and E going straight
  on to the ridge's end; the outermost ridge ploughed without touching the side fence, in
  under 70% of the hoe's time; C setting it down (solid again, the stick back, its handles
  offered over the ridge underfoot, the hoe's prompt a step away); the last ridge paying the
  wage once and E then only setting it down; the Charter's lines; spent with it in hand he
  lets go and turns for home (screenshot → scripts/smoke-plough.png) ·
  `miller` the miller's introduction: with `?intro=0` only his wave; on a true load nothing
  from six paces, the talk on coming near (no panel, the keys withheld, he steps to a guest's
  distance and is turned to the miller, the meeting saved, no wave told over it), heard out
  to the end (the village named, the config numbers, "better man"), the keys back and the
  word after of the tally and the map, not said twice, E beside him still tells the tally, the
  next load has only the wave, a save without `met` is introduced once it is free (not under
  the Charter) and Esc part-way still keeps the meeting, the test world meets him on its own
  save and `reset miller` brings the introduction back (screenshot → scripts/smoke-miller.png) ·
  `farmer` Roger the farmer and his hand (`&farm=1`; it replaced `thatcher`): his day by the clock (pure);
  on a blank save at ten he leans on the fence of his wheat (one skinned mesh, 0.3–1.6 outside the fence, his
  door ajar, the farmhouse on the layout where the thatcher's cottage was); a stranger's E at a ridge is "look
  over the field" and sends him to Roger (no work, no call); E at him — "greet the farmer", the introduction a
  guest's distance off with Roger turned to him, his name, the man telling his own, met with its deed, the work
  offered, the terms and the warning said BEFORE the yes, taken on (its 'farm' deed), the first lesson (the rule
  his only as its last line begins), nothing paid, the friend's toast, "ask Roger about the day's work"; at the
  ridge "look at what the field needs today" → the call put by the narrator with its choices; a day the wet
  ground must be left answered right (Roger's word, the wage paid, the day used, the field not worked, E after
  says it was left); a fit day answered right (set to work at once, no pay for the call; the ridges done pay the
  wage on wage terms); a rule broken (the second ploughing rule, made the fresh one) — Roger's two lines of
  mending, "That's your one warning for filling the furrows", then set to work; the same rule broken again —
  "I warned you…", "off my field", `fired`, no job, the ridge back to "look over the field" with its word, the
  firing in the history, and NO XP, rank or streak moved by any of it; asked back too soon ("Not yet", the days
  named) and, the days served, taken back with his warning standing (its deed); pinned to his bench — seated,
  whittling; sent in — within, his door shut, "knock at Roger's door", the knock bringing him to stand in his
  doorway (stance 'door', the leaf wide) with a hand's menu, Esc sending him back in; How to Play's "The Wheat
  Field" and the Map's "the wheat field" (no "Miller's Strip") (screenshots → scripts/smoke-farmer-house.png,
  -talk.png, -call.png, -warned.png, -bench.png) ·
  `neighbour` the woman of the flax garth: her day by the clock (abed early and late, at her
  dinner, the same answer for the same slot, out all a stranger's waking day, ~70% of the day
  and less after sunset); kept within, a stranger's door offers a knock; the knock takes the
  keys and brings her to her door (it opens on her; the speech box itself shows her line and
  his reply under his own tag), Esc before the name keeps nothing and she shuts it again;
  pinned out she is seated, sewing, her door ajar, solid, and her soles on the ground; her
  call at four paces leaves him his keys ("answer her") and is on the screen as a call, the
  map opened over it takes it back, she does not call again while he stands about, but does
  when he has gone off and comes by again; a call he only stands and hears out lapses of
  itself (nine seconds of the world's time), and one walked away from lapses at once; called
  a fourth time he walks right up to her and the talk begins of itself, no key pressed; left with Esc it keeps nothing and she
  neither calls nor draws him in again, but E greets her; the talk draws the eye in and stands
  him a guest's distance off; an empty name refused, `wat` kept as Wat, she met today, the
  "meeting" deed, the HUD, and nothing paid (coins, streak, levels, XP; stamina no higher);
  the E that says goodbye begins no second talk, the meeting told in two toasts, the eye put
  back, her needle taken up; a friend's visit (four replies, advice, what she is making — a
  hem, the flax, the dyes — and her story: husband, heriot, free bench) writes no deed; told in she walks in and shuts her door, told out
  she comes, and stops for a man who walks up to her ("afoot"); the Tome's name (one with
  markup in it kept as plain text, there and over his rank), rename and friend; a
  reload keeps both, her door then offers her by name and a greeting, not an introduction;
  left to the clock a stranger finds her on her bench at 13 and within at 23; the Proving
  Ground's `neighbor` / `name` / `tp neighbor` (both spellings) and the true save unchanged
  (screenshots → scripts/smoke-neighbour-door.png, -bench.png, -call.png, -talk.png,
  -name.png, -visit.png, -afoot.png) ·
  `clerkwife` the clerk's wife: her day (within at dawn, at night and at her dinner, out at noon to a stranger, ~55% of a friend's day, her slots not Mabel's); kept within by the suite's own address; pinned out she is seated and shelling, solid, a pod in her hand now and then and no thread, the shared door drawn as the more open of her leaf and the clerk's; a stranger nodded to (not called, his keys still his) and E offered as "greet the clerk's wife"; the introduction staged (her first words, her name and Walter's, his name asked and kept, the meeting deed), her menu of five; coin went out (an empty sum and one with no figures refused, "$1,200" taken, an empty note allowed), put by (the savings grow) and came in (with words) — all three in the day book and nothing paid; what Walter does with it, then offered no more that visit; goodbye with the friendship told; the Treasury's sums show her notches; a friend's visit counts "Three notches today already"; within, a knock brings her to the door and Esc sends her back in; the Proving Ground's `wife` / `agnes` / `tp wife`, `agnes forget` keeping Mabel's meeting, and the true save unchanged (screenshots → scripts/smoke-clerkwife-bench.png, -talk.png, -door.png) ·
  `clerk` the clerk's day: clerkDay / clerkAbed; his road home clear of every fixed collider
  (> 0.25) and a real length; at his counter at 13:00, windows as built; at 18:30 with the
  Treasury open he waits, shut he sets off; out of the booth and solid on his road; his door
  opens for him and shuts behind him, his collider put away; not yet abed at half past six; at
  night abed with his windows dark and the word of it told; at 6:45 up and still within; at 7:00
  out of his door and back to the same spot at his counter, his door left ajar; a load at 23:00
  finds him abed with no word said; the Treasury opens at night (screenshots →
  scripts/smoke-clerk-road.png, -night.png) ·
  `households` the folk of the other 21 houses: they are the houses that stood empty, no name shared
  (nor an elder's), a live door each; the day (within at three and at a quarter to midnight, at work
  at ten, at ease after their hour, every station visited and none twice running, one answer for one
  moment though another day's round was worked out between); every line read — its length with the
  longest name, the game's spelling, no year, no hole — the fixed ones and every branch of every
  answer over 270 ways a day can stand; kept in by the suite's address (hidden, doors shut, not
  solid, a knock offered); by the clock at 13:00 all at work, solid, to be spoken to, doors ajar, at
  the chore of their station — and then every station of every one of them in turn, whatever the
  day's round (which stations the clock picks is a chance of the date); one skinned mesh each; every
  station and ease free ground, with a way that is no long way round from the door and from each of
  their other spots; a frame's cost against the same view with them kept in; the wright a stranger
  ("greet the wright", nothing told of him), the meeting (he turns from his beam, the keys taken, met
  only as he names himself, the "meeting" deed, the plain toast, nothing paid, "talk with Adam", back
  to his beam); a visit (four replies, the station's own line, his answer reading the day's deed and
  its when & where, a piece of news, no deed written); his nod told once and not again at the next
  pass (three seconds on: past the toasts' own refusal to repeat a line); the walk to another station
  (clear of everything, solid, the mallet taken up) and a word on the way (he stops and turns, and
  goes on after); at his ease at midday the day's greeting, not the evening's; at 19:45 each where
  the hour would have them, the three with a bench sat down, those abed unseen, the evening's
  greeting; at 23:00 all within but the collier, a stranger's knock answered by trade through the
  door and a neighbour's by name (no talk, nobody comes out, the keys back); the Proving Ground's
  `villagers out` / `in margery` / `rest reeve` / `forget` / `free` and `tp potter`, and the true
  save unchanged (screenshots → scripts/smoke-households-green.png, -work.png, -talk.png,
  -evening.png) ·
  `vow` the vow: the candle unlit on a blank save and offered from the floor before it, E opening the vow to be sworn (the caution about drink or pills), no words refused, sworn with three days already kept and a cost (`begun` moved back, those days kept), the count; the seven seals (three before it began, three kept, today in hand), today kept; yesterday slipped (nothing taken, the kept days still kept, its record), the slip card (its words, a trigger's hint), looked at (seen, what came before kept, the card gone); the candle lit (the shelf's flame, the HUD's minutes, the card), what came before, where and what instead (learned), the breathing; on the shelf with the panel shut and still burning; burned down by the clock (out, it passed, the word, the shelf and the HUD dark, the panel turned), lit again and given in to (a use today, today a slip not shown till the morrow); an empty plan refused, a plan tapped together, the fold left open; the pattern (late at night, when tired, the candles' tally); sleep side by side (8 h against 5 h, 3 h more) and the coin it kept (16 from two clean days at 8), put into savings (the day book's entry, `putBy`, the button gone); Agnes asking after the rest once a day (her script driven in the page: 8 put by, `putBy` 24, not asked again, the vow's words never said); rewritten to no more than 3 a week (its days kept, today's slip dropped, the stepper, the week's count), the rule of a day on a fixed week; nothing paid or written into the history, left out of a plain copy and in an asked-for one, the Scribe's box, the Charter's section, a copy restored without it keeping it; the test world's `vow` / `vow swear` / `vow kept` / `vow slip` / `tp candle` / `vow forget` with the true save unchanged (screenshots → scripts/smoke-vow.png, -slip.png, -candle.png, -shelf.png) ·
  `university` Highstrand University and the roads (2026-12-02): the map's roads row (one road from
  home since The East Road — Highstrand — riding refused without a horse, Highstrand on the sheet,
  "you are here"), set down in the Foregate's street (Hollin Cross's until Martia, 2026-12-07)
  in the one world (the region and the save
  saying so), Hugh met and the horse bought for 150 and named
  through his talk (the bay mare then tied at the rail), the ride north, set down inside the gate, the counselor's congratulation and
  the owner's three ways in, enrolled in Computer Science with the waymark to the hall; up the grand
  stair to the gallery (y 4.3), into the Ivy Room upstairs, onto the bridge (y 4.3) and along the
  path under it (y 0); a desk in the Lantern Room, seated, CS 101's first lesson heard through
  (Professor Wren's lines, the checks answered, the slate opened full screen and left, the notes and
  the explain skipped), the lesson marked heard, logged as today's deed done and its homework on
  tomorrow's board; the notebook's Markdown; then the mountain campus: no stamina spent sprinting
  and no swing (the peace line), a look-out naming the sea, in from the beach wading then swimming,
  C taking him under and back up, the Waterfall Trail walked from the trailhead to the glade, the
  top of the falls (stood at y 13.8, jumped: head first, a big splash, swimming after),
  the ledge through the falls into the grotto and in at the water gate (y 0.6), in at the dry door,
  a shelf's book, a carrel (seated, studying), a computer (the workbench), a page printed, its
  sheet in the tray, collected and kept in his papers, the librarian (Aldous Penn, met); the
  Scriptorium (on its platform, in at its door, a desk in the Quill Room, ENG 101 begun with
  Professor Marsh speaking, the class left; the writing desk opened on ENG 101's first writing
  exercise, the model answer written in, every check ticked, left passed); a reload
  begun at the university; the ride home to the
  east road (screenshots → scripts/smoke-martia.png — smoke-hollin.png until Martia —,
  -uni-gate.png, -uni-upstairs.png,
  -uni-slate.png, -uni-class.png) ·
  `voices` the folk's free talk (the API stubbed): Mabel's menu offers "Talk about something else…" (five replies), the talk opens on a question with a box, his words answered and tidied for the box (no asterisks, quotes or her name in front, ≤ 118 letters a line), the charge knowing her, his name, today's deed and its plan, the village and its rules (plain speech, 988), the model, thinking off, his words sent as said, her last line carrying the box, the exchange remembered in the save; a second word carrying the talk so far and the memory; the server erring → her written words and her questions, nothing remembered; an empty word back to her questions; Esc while she thinks ends the talk and her late answer is neither said nor kept; nothing paid; the day's replies counted and told in the Tome; Agnes's six replies in two columns and her charge (notches nothing), Roger's charge (his courses, never asks a name) and his menu; a refused key told of; not offered past the day's limit, nor with no key (screenshots → scripts/smoke-voices.png, -agnes.png) ·
  `lock` a deed's time (`&lock=1`, the API and the device's notifications stubbed): a deed set on the board for the quarter hour now, half an hour long; the lock comes down over the board (shut), the keys dead, the sheet with its words, place and time left, the way out offered; the line written by Haiku 5.5 (thinking off, the deed and place sent), tidied of its quotes and kept on the deed; the reminder in the game and on the device; W walks no one and M opens no map under it (screenshot → scripts/smoke-lock.png); its time over, the sheet lifts with a word; back in its time, "Go to Highstrand University" lifts it for the road and at Highstrand it never comes down; home, it comes down again with its kept line; Mark it done lifts it, pays half an hour 10 XP and 10 coins and claims the day (960, the streak); a deed six minutes off is a reminder only (toast and notification); its time come with no virtue named, the sheet asks which and Mark it done waits for one, then pays a quarter hour 5 XP ·
  `bonds` Bonds & Bloodline (never told in the game — How to Play is checked for it): both women at their doors (Isabel standing at her spindle, Beatrice seated at her rushes, 26 houses), every line of theirs within the box and spelled the game's way; meeting Isabel (she never asks his name: his reply tells it), met and the day counted; a kind word too soon laughed off; after three days it lands (fond); the walk put off till his day's deed is done, then taken (the scene darkened under the box, lifted after); the question put after enough walks and days kept, and yes; Beatrice answering a kind word with "Shouldn't you be saying that to Isabel?"; the wedding day (her greeting, the wedding told over black, wed, she at home); his wife on her bench by day, her father answering a knock at her old door; of an evening tomorrow's deed set on tomorrow's board (`wife: true`) and the next day how it went; the child — her news, born in the night with the gold word, named, in the cradle, on its feet, at his heels; she abed at night; nothing paid (coins, streak, levels, XP unchanged) (screenshot → scripts/smoke-bonds-isabel.png) ·
  `edge` the land's edges (since The East Road): north out of Brackenley and the road out of Martia's North Gate (Hollin Cross's north road until Martia, 2026-12-07) lead to Highstrand; the west, the south and the east road's verge lead nowhere; the whole road lies inside the walkable land; W into the west edge holds him at the clearing's rim with the word of where the roads are ·
  `ride` his horse in the world: given (`horse give Bess`) she stands tied by the hovel, solid, offering "ride Bess"; E puts him in the saddle (seated at her saddle's height, her colliders parked, E then "get down", F swings nothing); galloped down the east road with the eye kept along it until the region is Martia (Hollin Cross until Martia, 2026-12-07; top speed near `gallop`, the stamina paid what the same distance walked costs, the save saying Martia); E gets him down beside her and she is solid again with "ride Bess" offered; up again and into the stable's back wall, which takes her pace (screenshots → scripts/smoke-ride-mounted.png, -ride-martia.png — -hollin.png until Martia) ·
  `paths` the Four Paths (every save seeded; every art stepped by hand, sixty steps a second, in the page): the tables (four paths and their virtues, six arts a path on the keys 1–6 taught in turn at rising levels, every lesson line within 118 letters, the outfits' shares rising by rank and the swordsman's the best, his long-range art and his air art, a wizard's lesser and great spells, every sorcerer's art a bare hand's); a peasant ("talk with the knight", the number keys doing nothing, his talk, `met.warin`, a stick's swing at a pell 1 for 5 stamina); a Squire's choosing of the Wizard (how a path grows heard first, "Let me think again" keeping nothing, the warning's lines said before the yes, then the path, the wand in hand, Firebolt learned, the two history deeds, the outfit worn, his path under his rank and the art bar, nothing paid, no second choosing), key 2 answered "Sir Warin can teach you Frost Shard now", a visit (what comes next, how the path grows, the wolves offered and left, Frost Shard taught), Firebolt through wand, book and staff with each one's own damage and stamina, a Spark on F, an art still cooling refused, a Squire's bare hand refused, the plain swing, X's toasts, a locked art's line; a Knight wizard (a bare-handed Firebolt at 70%, Fireball refused to bare hands, the Ward turning aside 60% of a blow of 10, Fireball through the wand bursting); a Lord swordsman with the arming sword (the swing 17.15, Lunge 27.44 and carried 2.65, Whirlwind's four blows on two pells, Rising Cut and then F in the air — the Falling Cut, 36.015 —, Wind's Edge from ten paces and begun in the air, Flash Step's 6.5 paces untouchable, Storm of Blades' seven blows, the outfit's 60%, each art's stamina); an artificer (the lesson, the Crossbow's tile reading "build at bench", Sir Warin visited again before it is built — "The Crossbow is not built yet. The bench is by the east rail.", and no second lesson —, the bench's "build the Crossbow", built, a shot of 6.875 with the crossbow shown and put away); a sorcerer (Wild Bolt, Force Push and Burning Hands from a Squire's bare hands, the plain swing); and Highstrand, a place of peace — set down on a real peak, the keys of his path cast nothing, spend nothing and SAY nothing, the art bar is put away, his outfit kept, F is turned away by the game's own "No fighting at Highstrand", and home again the Wild Bolt strikes (screenshots → scripts/smoke-paths-chosen.png, -wizard.png, -sword.png) ·
  `character` the Character page: Esc opens the panel on Settings with its two tabs; a peasant's page (its title, "No name yet", health, stamina and the stick in hand, the four virtues, the Four Paths told, no Ascension, the figure drawn — triangles on its own canvas, nothing worn); Esc shuts it and frees the figure, and it opens on Settings again; a wounded Knight wizard (his vitals, with "Arts strike" and every part of its sum — Wisdom's, a Knight's, the staff's —, his own virtue marked, each art's state, the Ascension's rows — the wolves done, the boar taken, the bandits closed —, the militia's "3 of 8 neighbors know you by name", the crown's row, "never XP", the figure in a wizard's second outfit with the staff in hand, nothing on the page to press, the Settings tab back, "Return to the game"); a Lord swordsman who has done none of the work ("Your blow" with the weapon's, a Lord's training and Athleticism's share; the wolves "Sir Warin has it to give", the boar "After the wolves", the camp "After the boar") (screenshot → scripts/smoke-character.png) ·
  `ascension` the Ascension's work (saves seeded; the fights stepped by hand): a peasant's gates; a Squire swordsman takes the wolves from Sir Warin in talk — the mark, the pack of five whole, a watch fire refused to a man of little Wisdom, the pack fought and killed after its first bite is taken on purpose (each bite its damage less his outfit's 30%), +60 coins and no XP, the 'chapter' deed, the caption and the bounty's toast, quiet afterwards, and "That is work for a Knight."; a Squire wizard felled by them (the line of the wolves, awake and whole at home, the foes gone, the work kept, nothing paid), the pack whole again, the three fires lit with real presses of E (by wits, +60, its deed); the road — with the pack on him he takes the Map's road to Highstrand, is not touched behind the journey's card, arrives whole with no foe abroad and the work still his; a Knight wizard: Sir Warin raises the militia and gives the boar, the pit covered, the boar seen to wind up and charge and taken in the pit with him unhurt (by wits, +120); a Knight swordsman kills it by arms (its blows 5 less 45%); a Lord wizard: the camp of six, three of the militia fallen in, the toll post's "call for a parley", Fulk talked off the road (by wits, +250, "without a blow"); a Lord swordsman of little Wisdom: "Not today." in the speech box — Fulk beside him seven seconds into his own talk, "Then go back the way you came.", the truce holding while he stands, no one marking him, no "Take him" —, then a second parley that offers no wise word and names the Wisdom it wants, the threat answered, and the camp broken by arms with the militia ("…, with the militia") (screenshots → scripts/smoke-ascension-wolves.png, -fires.png, -pit.png, -parley.png, -camp.png) ·
  `coronation` a King not yet crowned (seeded): owed, and not crowned; the Quest Board's "The crown is earned. Sir Warin waits in the training yard to set it on your head."; "Not yet" holds nothing and the talk goes on as a visit; "I am ready" → the village come to the yard, the keys withheld, a deed's lock told to wait (`ascent.busy()`), he kneels, the guard drawn up (six or more, gone afterwards), `arc.crowned`, the crown worn, "Long live the King", the gold toast, the keys back, the lock no longer held off, nothing paid; the Board then giving the day the crown was SET (today), not the day it was earned; a visit after is only a visit; a reload keeps the crown; the Character page reads "King, crowned" (screenshots → scripts/smoke-coronation-kneel.png, -crowned.png, -page.png) ·
  `speech` the folk's voices (the browser's speaker stood in by a silent recorder, `&voices=1`): three speakers spoken whole at once in voices of their own (women's and men's, Roger lower and slower), the talk running to its end by itself a beat after each, the words tidied for the voice, the volume the setting's, the cast's voices the same on every ask; E cutting a line short; a line with replies waiting once said and a reply ending it; the narrator unspoken and waiting; a sheet of his (talk-held) holding a spoken line; a hail taken up by the talk said once; Mabel's real greeting in her voice; the settings' Voices section and what the browser has, Subtitles only kept and the box as it was (written out, nothing spoken, waiting for E), and on again (screenshot → scripts/smoke-speech-settings.png) ·
  `aerial`/`front` screenshots.
- The Four Paths' own checks (2026-12-06), besides its four scenarios. (As v5 built them. Since The Four Masters `npm
  run ascent-check` runs FOURTEEN — "The Four Masters' own checks", below: warin.node.mjs was remade as
  masters.node.mjs; glue, ascent, saves and held were moved onto the four masters, and saves.node.mjs stores 150
  saves; yard.mjs still photographs v5's yard where it stood, x 28, z −5, and place.mjs the masters' places.) `npm run
  ascent-check` runs FIVE benches in plain node, about a minute in all (most of it the ascent bench's), over
  scripts/bench/ascent-dom.mjs (a DOM stand-in, imported first) — and each says in its head what to run it after:
  `warin.node.mjs` walks every script of Sir Warin's talk — a peasant, the choosing at every rank, each lesson, a
  visit at every state of every path, the Coronation's asking — some 31,000 ways with a twenty-letter name, and fails
  a line over 118 letters, a reply over 60 or a hole; it also holds the numbers he says to the rows that hold them
  (each re-tuned in the run: the wizard's bare hands, the Snare's traps, the Tempest's rings) and the Swordsman's coat
  promised heavier only to a Squire and a Knight. `ascent.node.mjs` builds the whole world and steps it by hand: every
  art cast at a pell (the caltrops and the snare against a wolf: a post never walks into them); the Character page's
  "Your blow" weighed against forty real blows; a snare in the boar's charge, under a boar still pawing, and under a
  gore it was winding up at him (which still lands); Flash Step and Lunge at the hovel's walls, its shut door and the
  yard's rails at 144, 60, 30 and 20 frames a second, Flash Steps into a crack too narrow for him, and Storm Steps at
  the same walls; volleys of bolts at a mark beyond a thin wall (none left hanging at it); a Springald set down facing
  a wall from 0.35 to 1.7 paces off (behind him, or short of the wall), and beside one (0.65 off it, shooting only the
  mark in the open); Storm Step's reach; the saddle taken amid the pack; the grudge (one bolt from beyond their sight,
  blows from past the leash, a man who only runs, a pack frightened; the boar shot from 26 paces with the real Great
  Arbalest; a blow remembered by the struck foe's own band only); the pack's call; the reach (the pack, the boar and
  the bandits led out fighting give him up at 48 paces, whole, and the dismiss line beyond it); a wolf turned for home
  stepping round him in the open and between two trunks, one lost 40 paces out going home whole, and one from 65 paces
  going round a post; a house in a foe's way, upright and turned on the map (round it to him and round it home, its
  corners where they are said to be, and a foe held fast at a post giving him up); a fallen man winning nothing (the
  last of a band dying of a burn, the chief burning, the boar over the pit); the three fires, and the third lit by a
  fallen man or from thirty paces off; the pit (covered only by a man at it); a toll post walked to along the road
  unseen, from the village and from Martia (Hollin Cross until Martia, 2026-12-07); the parley's truce four ways
  (the walk back with the militia at his
  back among them), and the talk left under the chief's last line three ways; a man who steps back as the chief comes
  out, and one who walks off; a call with the chief out on the road, and one from the edge of the post's reach; "Not
  today." twice; each ending's caption the last word; his word refused; no talk with a man fallen or carried home
  spent; the militia's blows their own; the chief broken first; the REAL words of Sir Warin's work over 840 states of
  the save; coin paid and no XP. `glue.node.mjs` boots src/ascent/ascent.js itself (initAscent, with main.js's handle
  stood in): the Coronation crowned on the beat by the world's clock with no time passed on the wall, and cut short;
  the bench's minute, and a fall undoing it; E refused mid-art; the saddle putting his devices away, and a journey or
  a fall his raised crossbow; the talk staged through the real glue (one introduction, a King greeted as one, no toast
  over his own lesson, a mark to follow, a lesson kept under its last words); the word at a load, in the village, for
  a load that begins on a peak, and under a deed's sheet until it lifts; an artificer with a device waiting at the
  bench (not taught it twice, the art behind it "bench first", the mark to the bench in the village and to the work
  out on the road); a wizard told his bare hands cast at `CONFIG.paths.handsFrom` and only there (re-tuned to Lord in
  the run). `saves.node.mjs` stores 56 saves this build did not write (a path whose id is 'swordsman' or
  'constructor', no table of what is learned, a swordsman holding a wand or with a Crossbow waiting at the bench, work
  and a militia that are not tables, a spell or a cut waiting at the bench, a device learned as null, a crown on a
  Lord's save or one that is no day …), loads each through loadState(), boots the real glue on it, steps it and draws
  the Character page; also the militia's count, the crown owed, the test world's `rank`, `level`, `reset miller` and
  `hp 0`, and "__proto__", "constructor" and "toString" refused as spellcasters. `held.node.mjs` runs three's own
  WebGLRenderer over scripts/bench/gl-book.mjs — a WebGL2 stand-in that draws nothing and only keeps books — and
  counts what the renderer still holds (geometries, GL buffers, vertex arrays, programs, listeners on the shared
  materials) after bands are mustered and sent home, every art is cast, the Character tab opened and shut, the militia
  led through the camp, each site ridden in on, and the Coronation's guard drawn up and dismissed, held whole and cut
  short. It is how a leak is proved without a browser; the stand-in will serve any other "is it given back" question.
  The four benches of pictures are served like the others, each on a port of its own, and none loads the game or a
  save: `node scripts/bench/arts.mjs [path]` (vite on 5204: a sheet a path, each art's cast in six moments, what it
  struck and for how much), `armor.mjs` (5201: every outfit × tier, the things held, the crown, each outfit's
  triangles and draw calls), `foes.mjs [kind]` (5202: its gaits, its blow, how far its feet slide), `yard.mjs [view]`
  (5203: the yard from nine views; `marks=1` draws every collider). In a cloud container the browser is
  `SMOKE_BROWSER=/opt/pw-browsers/chromium`.
- How scripts/smoke-ascent.mjs is written, for whoever adds to it. (As v5 wrote it: its saves seed v5's `path` and its
  blows are counted by v5's trainer, both gone from the game since The Four Masters — since 2f3c119 they seed `training` and read the masters' own voices; the file's head comment says what each scenario checks.) (1)
  Every save is SEEDED: `seed({ rank, levels, path, arc, … })` makes a whole v14 save, `load()` leaves it in
  sessionStorage ('smoke-seed') and an `evaluateOnNewDocument` hook writes it into localStorage before any of the
  game's code runs — so a scenario begins a Lord swordsman or a King not yet crowned without playing there. (2) Arts
  and fights are STEPPED BY HAND inside one `page.evaluate`: `window.__v5.run(seconds)` calls `player.update(DT, yaw,
  colliders)` and then `ascent.update(DT)` sixty times a second, so a cast's 0.5 s is thirty steps however slow the
  frames are; a key is a real `KeyboardEvent` on `window` (Digit1–6, KeyX, KeyF), a blow is counted by
  `ascent.trainer.onStruck`, and every expected number is worked out from `window.__game.CONFIG` and `ascent.rules`,
  never typed in. (3) A talk is driven by `talk(pick)`, which reads the speech box and presses the reply's own number
  key. (4) A fight is DICE: `V.fight(band, keys, { takeFirst: true })` holds his hand until the first blow has landed
  on him when the scenario means to read a foe's blow — set down among a pack already bunched, his first whirl kills
  all five before one bites about one time in five (the merge's one failure).
- What v5's checks taught (2026-12-06). A talk's picker in a test must ALWAYS be able to leave: `coronation` hung for
  ten minutes because "Not yet" leads on into a visit, and a picker that fell back on reply 0 asked "What comes next?"
  for ever — it now takes the last reply (Goodbye) when the one it wants is not offered. A real-time wait beside a foe
  is a fight: `foes.truce(true)` for the wait, and off again. An element's `textContent` runs a row's label and its
  value together ("Health20 of 20"): read the two spans apart. A WebGL canvas cannot be read back through a 2D canvas:
  ask the thing that drew it (`ascent.figure()`). And three lessons of the review's mending: (1) CODE AFTER AN AWAITED
  LINE OF A TALK DOES NOT RUN IF THE TALK IS LEFT THERE — Esc rejects the step in hand — so whatever a talk settles (a
  lesson learned, a device set to wait, a parley's answer) must be settled BEFORE the line that tells of it is said;
  the same fault was found twice (the artificer's lesson, the parley's answer). (2) "A moment later" in the world is
  the world's clock (the glue's `later` / `pause`, arc.js's own `later`), never setTimeout: a hidden tab, a panel and
  a deed's lock all stop the world and not the wall. (3) The new checks were MUTATION TESTED — the mended line put
  back as it was, the bench seen to say NOT GOOD, the line restored — and a bench with dice in it (the foes') was run
  a dozen times before it was trusted.
- Martia's own checks (2026-12-07 … 2026-12-18), besides its 37 scenarios. `npm run martia-check` runs NINETEEN
  benches in plain node, twenty runs, seconds each (each says in its head what to run it after): martia-words.mjs (the
  words rule, `checkLine`, on its own cases), martia-contract.node.mjs (the handle's, the glue's and every district's
  contract, on the FIXTURE) and again with `--real` (on the real city), martia-baseline.mjs `--check` (the world as it
  stood before Martia — the village's, the roadside's and the Foregate's colliders, the forest, the scatter, the
  Foregate's trees and marks — compared by index with scripts/bench/martia-baseline.json, re-baselined at the merge
  with main and when foregate-b5 moved; `--write` only when a change to the old world is meant, and say so), gear,
  martia-land (the city's land: Martia's own, as land.node.mjs is main's), plan, faces (`.node.mjs`), martia-node.mjs
  (the city built in node: floods, pockets, lanes, the horse, the counts), martia-body, spar, looks, crowd, rooms,
  folk-martia, figures (the 15 in any view), map-martia, rules-city, martia-look (the lamplight among it) and spent
  (main.js's spent-day lines: out of strength in the saddle or a seat). The six districts' own benches run apart, tens
  of seconds each: `node scripts/bench/stalls.node.mjs` (and smith, dining, club, contest, race), each the site, its
  spots and floods, the talks, the money, cut short, quiet, the test world's row, every string through the words rule,
  and the people's checks (scripts/bench/martia-people.mjs: one first name a person in the whole game, lines that know
  the hour); club.node.mjs fights the ladder by a human hand (scripts/bench/duel-hand.mjs). `npm run duel-paths`
  (scripts/bench/duel-paths.node.mjs) fights it on every path of The Five Virtues, patient hands and mashers on twelve
  dates: ten to fifteen minutes, a heavy job of its own (one at a time on a shared machine), and NOT in martia-check;
  `--dates 3` for a quick look. In a browser, one scenario at a time: `node scripts/smoke-martia.mjs --list`, `node
  scripts/smoke-martia.mjs <names>`, or all of them (on the owner's machine `npx vite build && node
  scripts/smoke-martia.mjs`; the last line `SMOKE OK (Martia: …)`), with SMOKE_BROWSER (in a cloud container
  `/opt/pw-browsers/chromium`), SMOKE_PORT (default 5198), SMOKE_WAIT (`load` under SwiftShader) and SMOKE_OUT (the
  build's folder). A scenario loads at `?smoke=1`, where the city is QUIET (no call-outs, no contest by the clock, no
  crowd) but for `city-crowd` (`&martia=live`); `?martia=fixture` stands the small fixture in its place. `city-weight`
  is the weight table (scripts/smoke-martia/city.mjs `BUDGET`: ≤ 120 draw calls, ≤ 250,000 triangles, ≤ 400 ms a
  frame, the city's own ≤ 85,000 triangles in the two `WORLD_HEAVY` views; the median of five frames): run it alone on
  a quiet machine, and alternate it with a build of an older commit run with its own scenario (52f8a1a's, for WEIGHT)
  to tell the code from the host's pace, which wandered by 100 ms and more within hours on the cloud container.
  `city-walk` also holds the longest slice of the city's build to 12 ms (one stray step let pass and named) and each
  stepped site to at least half its pieces (THE SLICES in the entry). The first load: `npx vite build --outDir <dir>
  && node scripts/bench/first-load.mjs <dir>` (fails past +32,768 B gzip over main 6bb20f8's 1,084,694, if plan.js's
  words are in the first load, or if the city's own lazy chunks pass 220,000 B gzip) and `node
  scripts/bench/martia-contract.node.mjs --dist <dir>` (fails if anything of the city but its static front is in it).
  Pictures: the Foregate's bench (`npx vite --port 5182 --strictPort`, then `node scripts/bench/martia.mjs [view …]`,
  or `martia.mjs city` for the city's weight views, dusk and night); faces.mjs, rooms.mjs, crowd.mjs and
  folk-martia.mjs start their own servers and photograph the stone, a room, the crowd and the townsfolk.
- How v5 was reviewed (2026-12-06), for whoever does the like: a Workflow of nine reviewers, each given ONE lens, the
  base and head commits and a scratch folder of its own, forbidden to edit the tree or start a browser (the suite was
  running), and asked for a file, a line, a scenario and a node run for every finding; then a skeptic per lens told to
  refute. Their harnesses were kept and re-run against each fix (and one was itself wrong: it teleported him every
  four seconds). The fixes were made in a SECOND worktree while the suite served the first one's `dist/` — never touch
  `scripts/` or `dist/` under a running suite: each scenario re-reads smoke.mjs. The slim-CLAUDE.md practice (The Ten
  Peaks) was used again, with the review's own rules written into it. Then a SECOND review, of the mending itself —
  the fixes had been read by no one but their author: reviewers by AREA of the diff hunting for what a fix broke,
  reviewers by the first review's lenses re-trying every finding against the mended tree "by another door", and a
  skeptic behind each. Two things learned there. An account's usage limit can cut every agent off at once, and a
  report that exists only in an agent's last message is then lost (eleven were): have each agent keep its report ON
  DISK from its first finding. And a pipeline's first stage is queued whole before its second, so twelve reviewers two
  at a time is hours: several small Workflows side by side are not (when no suite is running). The second review was
  then run again with every agent writing its report to disk from its first finding: nothing was lost. Its seventeen
  findings against the CHECKS (a mutation that every bench survived) went to four writers of checks, by area — the
  parley, the arts, the foes, the glue — each to write its checks in a copy of the benches of its own, see each fail
  with its fix taken out, and say what else it found; their copies were merged back with `git merge-file` against the
  benches they began from. Three faults came of it. A check meant to hold a fix in a fight with dice in it was run
  from fixed seeds hundreds of times (the trunk: 0 of 600) before it was trusted.
- `tutors` The Tutors and the Quiet Rooms (2026-12-13), in the real built game, the AI stubbed at the fetch layer
  (every body kept and put to server/aiproxy.js `refuseBody(body, modelRules())` in node at the end): a save seeded
  at the Commons (enrolled; HIST 101's first three lessons heard; lessons 2 and 3's sets waiting); the wing's places
  (library, quiet, study-1, study-2, tutors — what the test world's `at` reads) each in its own camera room; the
  wing's door opened by E from the hall, then E stood in its sweep refused ("Step clear of the door first.") with
  the door left open; a tutor NOT offered from the archway's mouth (the passage's camera room) and offered a step
  in; Theo met through the talk (a lesson → HIST 101, every line ≤ 118, every reply ≤ 60; his lips counted at his
  own update: the steps, `speak` and a gaze main.js hands him), his sheet on HIST 101's lesson 3, a question
  answered and a part said another way, the test tab's practice test laid over the sheet (12 questions,
  `school.tests` untouched, `school.practice.hist101` written), a missed question asked about, the plan, the
  homework tab's lesson 2 set (a hint asked, five answered, kept done), the sheet shut — the player's `setEnabled`
  wrapped to log every hand-back: none from E until the sheet was shut; Study Room I's door opened and walked
  through; its whiteboard (clean at first; the editor on the board's own canvas; two marker strokes by synthetic
  PointerEvents, words typed with real keys; kept in the save; the board on the wall inked and its texture told);
  the room's table (seated, the board's corners projected from the chair clear of the prompt, the desk's chooser,
  "homework and study" again); a reload (the board painted from the save); with `crownbound_ai` off, Theo answers
  from his notes and sends no request; and nothing paid (`paid()` holds stats, coins, stamina, streak, the deeds,
  the history, the rank and `school.tests`, `done`, `resume`). Screenshots: scripts/smoke-tutors-door.png (the
  wing's door open, from the hall), -wing.png (the passage), -room.png (the tutors' room), -editor.png (the board
  full screen), -board.png (the board from the table). About 4 minutes in the cloud container.
- The Quiet Rooms' own checks (2026-12-13/14), plain node, seconds each: `node scripts/bench/homework.node.mjs`,
  `whiteboard.node.mjs`, `tutor.node.mjs` (fetch and localStorage stubbed — it says "0 strays"; its section 8b lifts
  main.js's staging of a tutor out of its text, so re-teach it if talkWithTutor, talkTo, overlay or keysWithheld
  change shape), `libui.node.mjs` (the homework's and tutors' exports, a save's array-shaped maps over a reload),
  `enghall-node.mjs` (the library's books still bit-identical: its stream of chance), `campus-node.mjs` (the wing
  walked, its doors, the eye through them, the wing's cases and the open leaves stopping a line of sight, the E
  tags' heights), `classroom.node.mjs` (`lessonEndLine`); `npm run ai-check` (the server with `tutor` in its uses).
  peaks-node.mjs and roomway-node.mjs stub localStorage now (state.js reads it at import). In a browser: `node
  scripts/bench/libui.mjs` (vite on 5197, or BENCH_PORT: the homework's hw-*, the whiteboard's wbd-* and the tutors'
  scenes, 56 in all) and `node scripts/bench/library.mjs` (vite on 5195: the wing's views). The test world: `at
  quiet | study-1 | study-2 | tutors`, `tutor`, `tutor forget`, `homework`, `homework set <lesson>`, `homework done
  <lesson>`, `homework clear`, `board clear [1|2]` — none of them pays.
- The Farmer's Hand's own checks (2026-12-12), besides the `farmer` scenario. Plain node, under a minute together:
  `node scripts/bench/farming.node.mjs` (the twelve rules' shape, every line's length and spelling, the dice — after
  touching farming.js) and `node scripts/bench/farmhand.node.mjs` (the save's rules, odd saves, the test world's
  `farm` / `farmer` commands, and every script of Roger's talk and of the call over every state that changes a line
  — after touching state.js's farm, farmerTalk.js or those commands; its talk walker branches only the first three
  menus deep and then takes the last reply, or a looping menu runs it out of memory). Its faults are told even if a
  later check throws (`report()` on an uncaught exception): a broken rule used to crash it before it said which.
  Six guards were each taken out and seen caught by their OWN check (never fired · no warning kept · a rested day
  unpaid · a rested day not used · taken back at once · a line too long); a new guard wants the same by hand.
- The land bench and a yard (2026-12-12): scripts/bench/land.node.mjs holds the meadow and the ground's paint bit
  for bit to the commit the masters were built on, so ANY change to a house's `yard` in `LAYOUT.houses` (the meadow
  is weeded from a yard, its turf painted worn) fails its `meadow` section. A deliberate one goes in that bench's
  `SINCE` list (the base's own files are given it as they load): the check then still proves the change re-rolled
  nothing anywhere else. The farmhouse's wider yard is its first entry.
- In the `farmer` scenario the day's CALL is a hash of the date, the job and `farm.crops`, so the scenario turns
  `farm.crops` until the case it wants comes up (`caseWhere`), and makes the rule it wants the "fresh" one by
  dating it today in `farm.taught` (a rule taught today is the one asked). The wet ground's working case has no
  wrong answer, so a rule is BROKEN with the second ploughing rule (`across`). And a householder sent in while the
  man stands between him and his door waits for him: move the man off first.
- The Four Masters' own checks (2026-12-07), besides the browser suite's five scenarios (paths, character, ascension, coronation, masters — scripts/smoke-ascent.mjs). `npm run ascent-check`
  runs FOURTEEN benches in plain node, one after another, stopping at the first that fails; every one runs over
  scripts/bench/ascent-dom.mjs (three register a loader hook before it: rules.node.mjs to log bump.js's calls, land
  and workshop for a mutant's edits or the old base's files), exits 1 on any fault and says in its head what to run it
  after. In the script's order: `rules.node.mjs` (after state.js's training, paths.js's rules or arts.js) ·
  `masters.node.mjs`, v5's warin.node.mjs remade (mentorTalk.js, a voice, an art's name or lesson, arc.js's words) ·
  `bodies.node.mjs` (bodies.js, the masters' rows, chores.js's lantern staff, figure.js's barbette or palm flame,
  trainingYard.js's buildKnight) · `insides.node.mjs` (insides.js, swing.js, interior.js, floors.js, bump.js,
  camera.js, main.js's village wiring) · `land.node.mjs` (the land held against the commit the masters were built on,
  b835971, read with `git show`; `LAND_BASE=<commit>` names another) · `yard.node.mjs`, `hall.node.mjs`,
  `house.node.mjs` (the place's own file, its row of LAYOUT.masters and the land about it, and what it is built with:
  the yard trainingYard.js; the hall and the house swing.js, insides.js and camera.js, the house floors.js too) ·
  `workshop.node.mjs` (workshop.js, LAYOUT.masters.gervase, the land about it; `WS_ONLY=<section,…>` runs only those
  sections) · `character.node.mjs` (character.js, rules.js, panels.js crownText) · `glue.node.mjs` (ascent.js,
  mentors.js, coronation.js, hudArts.js, src/scene/masters/, voices/gervase.js's showing, the tp and crown commands) ·
  `ascent.node.mjs` (an art's row, arts.js, foes.js, arc.js) · `saves.node.mjs` (migrate(), the save's fields of the
  Four Masters) · `held.node.mjs` (artFx.js, foeMesh.js, foes.js, coronation.js, the masters' bodies or places,
  character.js). (Since The Five Virtues also `grove.node.mjs`, after land, and `virtues.node.mjs`, last; since
  Martia's mends of 2026-12-17, `sky-order.node.mjs` after them: seventeen.)
  On the merge of the glue's last run (0f63cce) all fourteen took 3 m 34 s on a machine shared with
  other runs (bench by bench under the Noted decision's checks, at 5860220). THREE TAKE `--mutants` — land, workshop
  and glue: each guard taken out in turn, each in a node of its own, the run failing if one is not caught
  (`GLUE_MUTANTS=a,b` runs only those; the glue's 46 took 2 m 48 s); run it after adding or moving a guard. The other
  benches' guards were taken out once by their builders, with scratch runners (the tallies under the Noted decision):
  a new guard there wants the same by hand. THE PLACES' PICTURE BENCH (the plumbing builder's): serve it with `npx
  vite --port <port> --strictPort`, then `node scripts/bench/place.mjs <yard|house|hall|workshop|test> [views…]
  [hour=…] [port=…] [-- k=v …]` (`test` is the bench's own room) — the views path, front, sunlit (the front at the
  hour the sun falls most squarely on it), door, open (its ways opened), inside, upstairs, post, bench, above, plan
  (from straight above, marked), night (the front at 22) and night-inside, or `bearing,elev,dist,height` round the
  place's middle; none named, every view but upstairs. The port is `port=`, else BENCH_PORT, else 5241; what follows
  `--` goes on every view's query (open=1, marks=1, t=5, at=x,z: place.js says what). The pictures go to
  scripts/bench/place-<id>-<view>.png (ignored by git); it prints each view's report (the PLACE as built, its draw
  calls and triangles, the room light, the sounds asked for) and exits non-zero on a page error. The browser is
  SMOKE_BROWSER, else /opt/pw-browsers/chromium — one browser at a time. scripts/bench/chore.stations.js stands each
  master's furniture as plain boards, boxes and drums where bodies.js's STATIONS puts it (`standStation(id)` → { post,
  face }, in his own frame) for the chore and folk benches, so that a picture shows whether a body meets its station.
  v5's picture benches stay: arts.mjs learns a path's arts of its own master (`&mentor=` another of the four), and
  yard.mjs shows v5's yard.
- How The Four Masters was built (2026-12-07), for whoever plans the like. SURVEYS FIRST, before a line of the game
  was touched: five, each measuring one thing the change would stand on — the land (where four places could stand
  without re-rolling a stream; the hollow; the regions), the interiors (floors, two storeys, under the ground, light:
  the plumbing it would want), the doors (a door, a gate and a stone on one controller; the knock; E; the eye at a
  door), the figures (three new bodies; a Coronation anywhere) and the surface (every line of v5 that took one path or
  one teacher for granted) — each with measured numbers, its traps and line numbers, and prototype scripts in plain
  node beside it. THEN ONE DESIGN (DESIGN.md: the owner's words verbatim, the rules, the site plan, each builder's
  files and the contracts between them, the checks each owes, the rules every builder keeps) and a brief for each
  builder. THEN BUILDERS IN WAVES: the core (the save and the arts' rules), the words, the figures, the plumbing and
  the land; the four places, each to the land builder's site plan; the glue — in three runs as the places came in:
  over stand-in places, then the yard and the hall, then the house and the workshop — and the UI; the benches (v5's
  node benches moved onto the masters), the browser suite and these notes; then the review. EACH BUILDER IN A GIT
  WORKTREE OF ITS OWN, on a branch of its own (`git worktree add -b mentors/<id> <scratch>/wt/<id> <base>`, its
  node_modules a link to the main tree's): told its base commit and its files (another's touched only by the smallest
  hunk, said in its report), its report kept ON DISK from its first step (v5's review lost eleven that were not), and
  its part proved in plain node with every guard taken out and seen to fail. It committed on its own branch and never
  pushed, never touched another branch or worktree, nor the main working tree but to read it. AN INTEGRATOR merged
  each branch into `mentors/int` (in a worktree of its own) with `git merge --no-edit` once its work was proved, ran
  the benches on the merge, and based later builders on `mentors/int` at a named commit; a builder whose base moved
  merged `mentors/int` into its own branch. While builders ran, the main working tree's CLAUDE.md was a SLIM COPY (as
  for The Ten Peaks: marked `git update-index --skip-worktree`, NEVER committed) pointing to the full file and to
  DESIGN.md, with the rules every builder keeps; the full file was edited by one builder only, these notes, from the
  builders' reports and the code. How the change was reviewed: a review by area once `main` was merged in (the places, the arts in them, the rules, the words, the checks, the glue, the masters' bodies, a newcomer's journey, the Character page, the eye): 27 findings, each mended in a commit of its own named for it (places-a-01 … words-05) and merged as mentors/mend-places, -arts, -words and -glue — straw men struck down their arms; the doors and the gate shut from within; the stone bars a rider and shuts 2 s after he goes down; the eye eased from room to room on a stair; a Flash Step, Lunge or Storm Step up a stair kept to its treads; no blast, cut, fan, chain or rain of stars struck through a wall, nor the aim turned to a target behind one; a Fire Pot thrown in a room comes down in it; a closing door shut to bolts from half way; a device waiting out of its order dropped at a load; sorcery said to grow with rank as spells and devices do; How to Play telling the keys' own count; 'two stories'; the test world's words read from paths.js and its help silent on the workshop; a key set from the keyboard on the Character page keeping its place; a squire who knows no art told what will fill his keys; Master Gervase drawn only with his glade and praising nothing tried under it; Lady Basilia stepping back from her brazier; no master working at furniture away from his post — and four checks tightened (no XP unseen, Wisdom paid seen, the workshop kept from the other squires, the glue bench failing when the Character page cannot link). The last four items left open at that session's end were finished on 2026-12-12 ("The Four Masters, finished", below).
- The house bench (2026-11-28): `npx vite --port 5180 --strictPort` serves it beside the game's
  own dev server, and `node scripts/bench/shot.mjs <id> [out.png] [hour=21] [marks=1] [man=0]
  [views=…]` photographs one neighbour's house on its real plot (the browser is found as the
  smoke suite finds it; `SMOKE_BROWSER` overrides) and prints its report. `marks=1` draws the
  yard's bounds and every collider; `all=1` stands the other houses round it. The bench page
  loads no game and no save. (The game itself opened through a dev server mirrors its save
  into saves/ — that folder is ignored by git; a stray one from a test session can be deleted.)
- The whole world builds in plain node (2026-12-01, found by the reviewers of The Householders): the
  few canvas-drawn textures are all that want a DOM, so a ten-line stub is enough — `globalThis.
  document = { createElement: () => canvas, … }` with a canvas whose getContext() swallows every call
  (a Proxy), `window` and `performance` stubs — and then `buildWorld(new THREE.Scene(), 'clock', () =>
  now, () => now, { village: 'in', … })` runs: every house, collider, yard and villager for real, no
  browser. That is how every station was measured against the scenery, every way between two spots
  walked, a whole day of all 21 stepped at sixty frames a second, the elders' joints compared bit
  for bit old against new, and all 24 houses' streams of chance compared. Use it for anything that
  is geometry or state and not pixels: it is seconds where the suite is minutes, and it does not
  care how loaded the machine is.
- A scratch worktree for a merge or a baseline wants `node_modules`; link the main checkout's
  (`ln -s`). `.gitignore` now ignores `node_modules` folder or link alike — it said `node_modules/`,
  which matches only a folder, and a `git add -A` in a worktree swept the link into a merge commit
  (2026-12-01; the branch's history was remade without it before it reached main).
- 2026-12-01, "What Came and Went": `window.__seen` (smoke.mjs, set on every page by
  `evaluateOnNewDocument` before any of the game's own code) records every toast, every caption, the
  waking's lines and the dream's snatching THE MOMENT THEY HAPPEN; `seenToasts()` / `seenCaptions()`
  read it back as one string. Use it for anything that shows for a few seconds of wall-clock time: one
  heavy frame (a first draw, a screenshot) in the software renderer can freeze the page longer than a
  toast's 4.2 s, and a check that looks at the screen afterwards finds nothing (it is how `miller`'s
  word after the talk and `intro`'s dream, waking and greetings were missed). Every load starts a fresh
  record.
- 2026-12-01: reviewers and the suite on one 4-CPU machine again — eight agents reading code and
  running node harnesses took the load average past 4, and `neighbour`, `clerkwife`, `thatcher`
  and `miller` each failed a timed wait they pass alone. Run the suite when the agents are done.
- The house bench's plan (2026-12-01): `plan=1` on shot.mjs's address photographs the yard from
  straight above with a numbered u / v grid (the front toward the foot of the picture, +u to the
  right) — what a station's `at` and `to` are read off.
- The chore bench and the household bench (2026-12-01), served like the others:
  `node scripts/bench/chore.mjs out.png chores=hoe,dig who=man|woman [n=6] [view=quarter|side|front]
  [seat=0.37] [look={…}] [size=…] [stoop=…] [skin=0]` lays each chore out as a row of poses round its
  period; `node scripts/bench/household.mjs out.png id=potter [only=0,rest] [t=2.2] [hour=13]
  [view=bearing,elev,dist,height] [door=1]` builds the whole village, stands one householder at each
  station and at their ease, photographs each from a bearing the houses do not hide, and prints the
  chore and the free ground at each. Neither loads the game or a save. The household bench has every
  OTHER yard's colliders in it, which the house bench has not: a spot that looks free on the house
  bench can stand in a neighbour's rain butt.
- The folk bench (2026-11-29), beside the house bench and served the same way:
  `node scripts/bench/folk.mjs <sit|rest|stand|carry|walk|door> [out.png] [t=1.2] [gaze=1]
  [speak=1] [thread=1] [hour=21] [door=1.5] [man=0] ["views=bearing,elev,dist,height;…"]`
  stands the woman of the flax garth at her own house in one pose, from four sides, with
  the player's figure beside her for scale. It has no lamp of her own: a night shot there
  shows her rush's flame but not its light (the game adds the PointLight).
- 2026-11-29: `combat`'s damage-number check waited from outside the page for a number that
  hangs in the air under a second; with frames slower than ~half a second (a cloud container
  with anything else running) no polled frame ever saw it. It is now measured by a
  MutationObserver set before the swing, the moment it is placed. Likewise `intro`'s
  "a returning newcomer is shown the way" reads a caption that shows for seven seconds from
  1.8 s after boot: on a machine too busy to reach the check in time it fails — re-run alone.
- 2026-11-29: `main` moved under this session — three other sessions' work landed in the
  hours it took. Fetch `origin/main` BEFORE the last full run of the suite, not after it. The
  merge was first tried in a scratch worktree (`git worktree add --detach`, the uncommitted
  work snapshotted there with a temporary index, `rerere` on) so that reviewers still reading
  the working tree were not disturbed; the suite runs from any worktree that has a
  `node_modules` link and its own `dist/`.
- 2026-11-29, the review rounds for The First Friend: this container has 4 CPUs, so a
  workflow runs two agents at a time; reviewers that drive a headless browser (the folk
  bench, the game) and the smoke suite fight over them, and the suite's fixed waits then
  read too early (`combat`'s respawn and `intro`'s caption each failed only with a second
  browser at work). Run the suite when the browser-driving agents are done, or forbid the
  reviewers a browser (a code-reading review costs the suite nothing). The whole suite, 32
  runs, takes about 30 minutes here alone: `quests` 7, `neighbour` and `intro` 5 each.
- 2026-11-30: `intro` failed on the owner's machine (on `main` too) for two reasons. (1) A page's FIRST
  screenshot freezes it for ~18 s in the software renderer, whatever is on screen (later ones take
  under 2 s); `intro`'s first was taken mid-dream, so the opening's clock ran past the snatching and
  the waking while the suite waited. It now spends a throwaway screenshot under the title. Any new
  scenario that screenshots during something timed should do the same. (2) Its dozen loads waited
  for `networkidle2`, which now and then never came on a page opening on the opening; they now
  wait for `load` (`OPEN`), `booted()` doing the rest.
- 2026-12-01: `neighbour` step 11 (a friend's door after a reload) failed in the cloud container on
  plain `main` too: it gave the knock prompt 5 s after the reload and her greeting 9 s after E, and a
  reload's first frames are slow there (the village and its shaders built afresh), so E was pressed
  before the prompt stood and no knock happened. It now waits for the game and for her to be settled
  within before timing anything, gives the prompt 15 s and her greeting 20 s, and presses E only once
  the knock is offered. Passes alone there since.
- 2026-12-01: `clerkwife` the same way (a stranger's prompt read 5 s after she was reached; her
  greeting at a daytime knock in 9 s; "told in" and "wife out" under load). It now waits for the game
  and for her to be settled on her bench after its reload, gives every prompt 15 s, the lines that
  follow a slow step (her first words, a friend's greeting, the knock's) 20 s, her going in and out
  30 s, and presses E at a friend's visit and the daytime knock only once the prompt is offered.
- 2026-12-01: `miller` likewise (his word after the talk, the wave). It read the toast box itself,
  and a toast can come and fade between two slow polls; it now keeps a log of every toast as it is
  posted (a MutationObserver set at each load, as `clerkwife` has) and asks that, gives the talk,
  the keys and his prompt 15–20 s, and presses E beside him only once his prompt stands.
- 2026-11-28: the `reckoning` scenario's v12 seed check still said `gap.version !== 13` after
  saveVersion went to 14 (Many Deeds), so it failed on plain `main`; it now expects 14.
- 2026-11-28, building the 24 houses: many agents at once exhausted the week's usage limit of
  the session's model part-way (every builder stopped mid-run; their files were far enough on
  to finish by hand). For a job of that size, run fewer at a time, and say which model.
- Two sessions sharing this folder (no worktree) both serve the suite on port 5199 by default,
  and whichever binds second silently tests the other's server — an old build ("getView is
  not a function"). Give one `SMOKE_PORT=5198` (2026-11-16). They still share dist/: a build
  in one lands under the other's run. Worktrees are no cure (2026-12-12): another session's worktree took the very
  port this one had picked (5194) between two of its runs, and the second run tested that worktree's build ("roomMark
  is not a function"). Before a run, `netstat -ano | grep :<port>` — nothing listening — and pick another if not.
- If headless Edge quits at once ("Failed to launch the browser process: Code: 0" — seen
  2026-11-13 with Edge already open), point the suite at Chrome:
  `SMOKE_BROWSER="C:\Program Files\Google\Chrome\Application\chrome.exe" node scripts/smoke.mjs <scenario>`.
- The suite is written for Windows (Edge/Chrome paths, `taskkill` to stop the preview server).
  On Linux (a cloud session) it runs unchanged with `SMOKE_BROWSER=<path to chromium>` and a
  tiny `taskkill` stand-in script on PATH that kills the given PID's process tree; without the
  stand-in the run ends in an unhandled spawn error and leaves `vite preview` holding port 5199.
  The stand-in must kill the WHOLE tree of the PID in its second argument
  (`taskkill /PID <pid> /T /F`): vite preview runs four processes deep under the spawned
  shell, and while it lives node never exits after "SMOKE OK" (2026-11-27). One that works:
  `tree() { for c in $(pgrep -P "$1"); do tree "$c"; done; echo "$1"; }; kill -9 $(tree "$2")`.
- In a cloud container the software renderer manages ~3fps (measured 2026-11-14: median frame
  ~350ms, worst ~900ms, for the build before The Living Body and after it alike), so a check
  that waits a fixed 300–600ms for the next frame can read too early. `house` (the closed door
  pushing him out), `combat` (the second dummy swing landing), `guide` (the charter prompt,
  read 400ms after he is placed) and `exchequer` (the counter's prompt read as empty,
  2026-11-16) each failed once that way and passed re-run; stepped by hand, both behave. A failure there with otherwise sane numbers is
  the wait, not the game — re-run that scenario alone with nothing else busy on the machine.
  (2026-11-16: median frame ~400ms there, before The Turning Sky and after it alike.
  `exchequer` and `market` failed the same way — a prompt read 400ms after the player was
  moved — and now wait for the prompt to appear, `promptOffered()` in smoke.mjs.)
- 2026-11-21, cloud container: `page.goto(..., { waitUntil: 'networkidle2' })` never settled
  (no request pending — likely a connection the agent proxy holds open), so every scenario
  died at "Navigation timeout". The game itself loads fine. Running a local copy with
  `networkidle2` → `load` worked (`sed "s/networkidle2/load/g" scripts/smoke.mjs >
  scripts/_smoke_local.mjs`, delete it after); the suites already wait 2s after each load.
  2026-11-23, the same again, and the cause found: no request is pending, but Chrome only
  counts the network as idle while the page's main thread is idle too, and at ~2.6fps of
  software rendering it never is. The suite now has a switch, so no local copy is needed:
  `SMOKE_WAIT=load` waits for the load event instead (the default is unchanged).
- 2026-11-23: `farm` failed in the cloud container on every run ("tilling with hoe false /
  stick true", "prompt still showing while he works") — on `main` too. The game was right:
  the ~1.5s of tilling is only 3–4 frames at ~400ms a frame, so the old wait-for-work, then
  wait-for-the-prompt-to-go, then read landed after the ridge was done. The check now polls
  every frame (`polling: 'raf'`) and snapshots the first work frame with the prompt gone;
  passes twice running there.
- Looking at motion in a cloud container (2026-11-23, the opening): real time is ~3fps, so
  the page's own clock was slowed instead — `performance.now` made to run at a tenth before
  the page loads (`evaluateOnNewDocument`), then a burst of screenshots. The sim moves in
  slow motion; timers and CSS animations do not.
- Terrain is colored per-FACE (non-indexed, centroid-sampled) for the faceted low-poly look — keep it that way.
- `npm run guide` runs scripts/guide.mjs, which finds a real Python 3 (`py -3`, then
  `python3`, then `python` — on the owner's machine `python` is only the Microsoft Store
  alias) and runs build-guide.py with it. python-docx is installed for the owner's Python
  (`py -m pip install --user python-docx`, 2026-11-17).
- Git identity is passed per-commit via `-c` flags (no global git config on this machine).
- `npm run ascent-check` on the owner's machine (2026-12-12): the repo keeps LF, but `core.autocrlf` is true there,
  so a checkout is CRLF — and insides, yard, hall, house, workshop, glue and masters cut main.js out of its own
  text by `\n};\n` and fail (a TypeError reading `index`, or "not found"), on plain `main` as much as on any branch.
  Run them from an LF worktree: `git -c core.autocrlf=false worktree add --detach <dir> HEAD`, a node_modules
  junction into it (PowerShell `New-Item -ItemType Junction`), and the benches from there. On LF all pass, but
  land.node.mjs's three `backdrop` checks fail on plain `main` too (its loader records 0 trees for the current
  build's scatter; the base's 1280) — found while carrying v4 over, not looked into. (Since One Kind Each,
  2026-12-12, those seven benches and glue's and masters' other source reads take CRLF or LF alike, so a
  CRLF checkout passes them too; land's three `backdrop` checks still fail either way.)
- The Ten Peaks' own checks (2026-12-04), besides the `peaks` and `university` scenarios. Plain node, seconds each:
  `node scripts/catalogue-check.mjs` (after any catalogue file), `node scripts/lessons-sync.mjs` then
  `node scripts/lessons-check.mjs [class…]` (after any lesson file; all 589 classes take about twelve seconds),
  `node scripts/bench/peaks-node.mjs [peak…] --quiet` (after moving anything on a peak), `campus-node.mjs` and
  `enghall-node.mjs` (the Commons), `theater-node.mjs`, `classroom.node.mjs`, `counselor.node.mjs`, `libui.node.mjs`.
  In a browser: `scripts/bench/classroom.mjs` and `classroom-flow.mjs` (vite with
  scripts/bench/classroom.vite.config.mjs on 5232 — a class, a lab, a test and every way in and out, in the real
  game), `theater-live.mjs` (a `vite preview` of a build on BENCH_PORT: a show watched from a seat), `peaks.mjs
  <peak> <views…>` (photographs), `peaks-cycle.mjs` (more peaks than are kept: leaks).
- `SMOKE_OUT=<dir>` makes the smoke suite serve a build other than dist/ and `SMOKE_PORT` moves its port, so several
  agents can each test a private build (`npx vite build --outDir <dir> --emptyOutDir`, about eleven seconds, some
  420 files and 20 MB now that every class's lessons are a chunk of their own).
- `&hour=N` HOLDS the clock, and the Great Theater's shows are told by the clock: under it a show stands still.
  theater-live.mjs loads without it; a scenario that watches a show must too.
- 2026-12-04, the cloud container (16 GB, 4 CPUs) was killed and restarted (exit 137: out of memory) with eight
  lesson workflows, five reviewers each building and driving a browser, and the smoke suite all running together.
  Nothing committed was lost (every agent's work was being committed as save points every few minutes — keep doing
  that), and each workflow was resumed from its journal. What the container holds: any number of agents that only
  read, write and run node; at most FOUR that build and drive a browser; the smoke suite alone.
- How The Ten Peaks was built, for whoever plans something as large: a master plan first; then the catalogue as data
  with a checker before anything was drawn or taught; ONE kit and one proved fixture peak before nine builders each
  raised a peak with it; engineers for the classroom and for the roads, each followed by reviewers told to break it;
  then the lessons by 150-odd writer agents, a room each, every file judged by lessons-check and read by an
  independent critic, and every class a critic graded below A read a second time. While that many agents ran, the
  CLAUDE.md in the working tree was a slim copy (marked `git update-index --skip-worktree`) — every agent pays for
  this file on every step — and the full file was restored at the end. Agents were briefed with the base COMMIT,
  told which files were theirs, and forbidden git's history commands; the lead alone committed.
- 2026-12-06: the day turning with the game open (`turnTheDay`) is tried without moving the clock: set the
  live save's `counters.date` (its gate), `stamina.date` and `quests.daily.date` to yesterday through
  `__game.getState()` and call `__game.lock.check()` — the deed clock's own check, which turns the day first
  (even with the lock off). `spent` step 9's `midnight()` does it.
- 2026-12-04: a scenario that opens the settings with `openPanel('settings')` and presses Esc straight after can
  leave them OPEN — panels.js ignores an Esc within 300 ms of the settings opening (the browser's own Esc, handed
  on) — and the realm waits under an open panel, so whatever the scenario does next in the world never happens.
  `plough` failed that way on a quiet machine ("spent, the plough is still in his hands") after always passing on
  a busy one; it now waits 350 ms before the key and checks `__game.openPanelId()` is null. `sage`, `farm`,
  `miller`, `voices` and `vow` press Esc after the settings the same way; none needs the world afterwards, so none
  has failed — but give a new scenario the wait.
