> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# The merge of main into Martia: the one plan

This plan comes from the cross-reader. It takes scout A's plan-A.md and scout B's plan-B.md (neither kept in the repo), checks them against
the commits on both sides, and corrects them.
- Corrections are marked **[FIX]**.
- Seams that neither scout found are marked **[NEW]**.
- If this file disagrees with plan-A.md or plan-B.md, this file wins. Read those two only for more background.

What is being merged: origin/main 6bb20f8 into `claude/dazzling-pascal-f47o7s`.
- The trial merge was a worktree of its own: 52f8a1a plus `git merge --no-commit origin/main`.
- "@N" below is the line in the trial tree where that hunk's `<<<<<<<` begins.
- The real merge will run on the branch's HEAD as it is then. That is 25c0ade today, and it will be later once
  REVIEW's mends land. **Resolve by the content described here, not by line numbers.**

Labels:
- OURS is Martia (HEAD).
- THEIRS is main.

## 0. What conflicts (my own count)

There are **145 text hunks in 34 files**, plus CROWNBOUND-Guide.docx (binary), plus 2 modify/delete paths
(src/scene/cartday.js and src/folk/thatcherTalk.js). That makes 37 conflicted paths. Every hunk is planned below.
Plan A's "51" and plan B's "41" counted their own entries, not hunks.

| file | hunks | set |
|---|---|---|
| src/combat/bump.js | 5 | R1 |
| src/combat/arts.js | 26 | R1 |
| src/combat/foes.js | 8 | R1 |
| src/ascent/ascent.js | 8 | R2 |
| src/ascent/arc.js | 2 | R2 |
| src/state/state.js | 4 | R2 |
| src/state/config.js | 1 | R2 |
| src/player/armor.js | 2 | R2 |
| src/player/camera.js | 1 | R2 |
| src/ui/character.js | 6 | R2 |
| src/ui/panels.js | 6 | R2 |
| src/ai/voices.js | 1 | R2 |
| scripts/bench/armor.js | 1 | R2 |
| scripts/bench/ascent.node.mjs | 1 | R2 |
| scripts/bench/saves.node.mjs | 1 | R2 |
| scripts/smoke-ascent.mjs | 2 | R2 |
| src/scene/realm.js | 6 | R3 |
| src/scene/terrain.js | 4 | R3 |
| src/scene/scatter.js | 4 | R3 |
| src/scene/roadside.js | 2 | R3 |
| src/scene/world.js | 5 | R3 |
| src/ui/map.js | 9 | R3 |
| scripts/bench/land.node.mjs (AA) | 1 | lead, then R3 |
| src/main.js | 13 | R4 |
| index.html | 1 | R4 |
| .gitignore | 1 | R4 |
| package.json | 1 | R4 |
| src/ui/rules.js | 2 | R4 |
| src/ui/wares.js | 2 | R4 |
| src/folk/householdWords.js | 1 | R4 |
| src/proving/commands.js | 4 | R4 |
| scripts/smoke.mjs | 2 | R4 |
| scripts/build-guide.py | 5 | R4 |
| CLAUDE.md | 7 | lead |
| CROWNBOUND-Guide.docx | binary | lead, then R4 rebuilds |
| src/scene/cartday.js, src/folk/thatcherTalk.js | deleted by main | lead |

## 1. The lead goes first (before any resolver starts)

1. **CLAUDE.md is marked skip-worktree in the live checkout.** `git ls-files -v` shows `S CLAUDE.md`.
   - The working copy is the 3,953-byte slim stand-in. HEAD's copy is 602,362 B.
   - First copy the slim file aside, to the lead's own scratch folder.
   - Run `git update-index --no-skip-worktree CLAUDE.md`, then `git checkout HEAD -- CLAUDE.md`.
   - Then merge. Resolve CLAUDE.md as **main's whole file** (`git checkout --theirs CLAUDE.md`).
     - 52f8a1a's CLAUDE.md is byte-identical to FULL-CLAUDE.md, and the branch committed no Martia notes.
     - The 324 lines that main lacks are main's own older lines.
   - After the merge commit, put the slim file back and run `git update-index --skip-worktree CLAUDE.md`.
   - The Martia notes entry (written by an edit script on the notes) must be re-based onto main's CLAUDE.md later, in the docs step.
     It has 7 anchors to fix (plan B, the CLAUDE.md section). edit.py stops at the first anchor it cannot find.
2. **Merge on the current HEAD**, in a new branch or worktree. Only the lead runs git commands that write.
3. **Remove the two files main deleted:** `git rm src/scene/cartday.js src/folk/thatcherTalk.js`.
   - Ours only renamed words in them.
   - Main moved `hourWords` to src/state/dates.js, with an identical body. R3 and R4 repoint its imports.
4. **The AA bench at scripts/bench/land.node.mjs** (two different benches at one path):
   - Run `git show :2:scripts/bench/land.node.mjs > scripts/bench/martia-land.node.mjs` (ours).
   - Then `git checkout --theirs scripts/bench/land.node.mjs` (main's).
   - Stage both. R3 then edits both of them (see §5).
5. **CROWNBOUND-Guide.docx:** `git checkout --theirs` for now. R4 rebuilds it at the very end with `npm run guide`.
6. Hand out the four sets below.
   - Each resolver edits only the files in its own set and runs `node --check` on them.
   - Each resolver reports anything another set must do. The lead stages the files.

## 2. Order of work and who owns what

### The four resolver sets (no file is in two sets)

**R1: the combat core.** One person, and the heaviest set.
- src/combat/bump.js
- src/combat/arts.js
- src/combat/foes.js
- scripts/bench/spar.node.mjs (all of it: lintel pins, v5 path rows, the buildWorld call, homeObjects ids)
- plus a node probe in R1's own scratch folder

**R2: ascent, state and the panels.**
- src/ascent/ascent.js, src/ascent/arc.js
- src/state/state.js, src/state/config.js, src/state/gear.js
- src/martia/club.js
- src/player/armor.js, src/player/camera.js
- src/ui/character.js, src/ui/panels.js
- src/ai/voices.js
- scripts/bench/armor.js, ascent.node.mjs, saves.node.mjs
- scripts/smoke-ascent.mjs
- scripts/bench/looks.node.mjs, armor.mjs, gear.node.mjs, club.node.mjs, smith.node.mjs
- scripts/bench/glue.node.mjs (line 2280 only), masters.node.mjs (line 904 only), insides.node.mjs (comments 352
  and 1127 only)

**R3: the world and the land.**
- src/scene/realm.js, terrain.js, scatter.js, roadside.js, world.js, masterwoods.js
- src/folk/wife.js (a small accessor)
- src/ui/map.js
- scripts/bench/land.node.mjs (main's bench, re-based) and scripts/bench/martia-land.node.mjs (ours, moved)

**R4: main.js and the words.**
- src/main.js, index.html, .gitignore, package.json
- src/ui/rules.js, src/ui/rulesCity.js, src/ui/mapCity.js, src/ui/wares.js
- src/folk/householdWords.js, src/folk/maidenTalk.js
- src/proving/commands.js
- src/state/farming.js
- src/martia/data/smith.js, src/martia/data/stalls.js, src/martia/stalls.js (comment only), src/martia/martia.js
  (comment only)
- scripts/build-guide.py, and CROWNBOUND-Guide.docx (rebuilt)
- scripts/smoke.mjs, scripts/smoke-martia.mjs, scripts/smoke-martia/*.mjs
- scripts/bench/map-martia.node.mjs, rules-city.node.mjs
- the buildWorld call in these Martia benches: contest, dining, figures, martia-baseline.mjs, martia-body,
  martia-contract, martia-look, martia-node.mjs, scripts/bench/martia.js, race, stalls

### Files that must be settled together

Agree these contracts first. Write them exactly as given here.

1. **R1 with R2: bump.js, foes.js, arts.js, ascent.js and spar.node.mjs.**
   - The bump `floorY` semantics (§3 B).
   - createArts' signature (arts @72).
   - `arts.ring()`.
   - ascent.js hands createArts `wear`, `roomAt`, `skyAt` and `foes`.
   - spar's pins span arts.js, foes.js and ascent.js (§4, the spar pins).
2. **R2 alone, settled as one: state.js, character.js and smith.js.**
   - state.js exports BOTH `outfitShare()` and `armorShare()` (§5 state @3360).
   - src/martia/smith.js:7 and :581 import outfitShare. Leave smith.js as it is.
3. **R3 with R4: world.js, main.js and wife.js.**
   - world.js returns `foregate` (never `hollin`), `farmer`, `weaver`, `chandler`, `wife`, `child`, `masterwoods`
     and `martia`.
   - wife.js and createChild each gain `groups()` (R3).
   - main.js homeExtras reads `groups()` (R4).
4. **R4 alone: main.js villageRooms, martia-body.node.mjs and main's five benches that lift main.js text.**
   - Main's five benches are workshop, yard, hall, house and grove. They are R4's to run, not to edit.
5. **R3 alone: realm.js, terrain.js, scatter.js, masterwoods.js and the two land benches.**
6. **R2 with R4: panels.js, index.html and main.js PANEL_IDS.**
   - The smith panel ids are `#smith-panel` and `#smith-body`.
   - 'board' and 'vow' stay as aliases.

### The order

- **Wave 1.** The lead does §1. Then all four sets resolve their hunks and their seams in parallel.
- **Wave 2.** Each set runs its own checks from §10.
- **Wave 3.** The lead runs the whole-tree checks in §10 in the order given, commits, and then runs the browser smoke.

## 3. Rules that cut across files (read these before resolving anything)

**A. The blow token (arts.js, R1).**
- Martia changed the third argument of every piece function from `art` to a token,
  `blowOf(art, focus) = { art, focus, worn: false }`:
  - steel wears once per token (R5, R24);
  - a spar foe scores once per token (the WeakSet `f.sparred`).
- Main added about 17 new piece functions written against `art`. They merged with NO conflict: port, speak, read,
  hush, hurl, stone, decoy, thrall, shift, fly, swapWith, heal, absorb, letOut, thrust, spike and spikes, plus the
  bite and the held sear.
- The queue runner auto-merged to OURS' form: `DO[q.piece.kind](q.piece, q.power, q.blow)`.
- So every one of main's functions now receives a token where it expects an art. Specifically:
  - hurl pushes `art`;
  - letOut calls `DO[out.kind](out, was.power, was.art)`;
  - cast's held letout push carries `art`;
  - the bite calls `land(..., shape?.art ?? swap.art)`.
- **Sweep the whole resolved arts.js:**
  - Every DO function takes `(piece, power, blow)` and begins with `const art = blow.art;`.
  - Every `land(...)` gets `blow`.
  - Every `queue.push` and every `launchBolt` carries `blow`.
  - `shape`, `flight`, `swap` and `held` store `art` AND `blow`.
  - letOut becomes `DO[out.kind](out, was.power, was.blow); rest(was.art);`.
  - The bite becomes `land(..., (shape ?? swap).blow ?? blowOf(shape?.art ?? swap.art, false))`.
  - The held letout push becomes `queue.push({ ..., power: held.power, blow: held.blow })`.
  - The sear tick skips `t.spar` and passes `held.blow`.

**B. The bump floor (bump.js, R1).**
- MAIN's rule wins: `floorY` is optional, and undefined means every collider counts.
  - Main's buildings carry y0/y1 at terrain height: house.js overDoor, stairSide and nook, and the workshop risers.
  - Under OURS' default of 0, those buildings would stop being solid to every caller that gives no floor.
- The callers that pass no floor:
  - arts.js:325 (OURS' side of a hunk);
  - foes.js firstRect (104), solidAt (842, whose 4th argument is the pad) and pushOut (974);
  - arc.js:76.
  - dining.js:198 passes 0 explicitly. player.js has its own copy, which uses `reaches`.
- Martia's lintels (`{y0:2.2, y1:6}`) are passed only by a caller that gives its floor. That caller is a spar foe
  (see foes.js below).

**C. v5's `state.path` is gone.**
- Main's migrate deletes it. Main uses `state.training` instead:
  `{ mentor, since, title, learned, keys[6], focus?, building?, been?, shown? }`.
- The API is `mentorId()`, `titlePath()`, `canChooseMentor()`, `chooseMentor(id)`, `learnArt`, `setKey` and
  `setFocus`. pathId, getPath, setPath and artLearned are gone.
- There are five paths, `['sword','wizard','artificer','dragic','meric']`.
  - v5's sorcerer is now the dragic: `V5_TITLE` maps sorcerer to dragic.
  - The sorcerer outfit is now `dragic`, and `meric` (bark) is new.
- Main's character.node.mjs fails the build on any read of getPath, pathId, pathLevel, canChoosePath, choosePath,
  artLearned, getArc, CONFIG.knight, state.path, handsFrom/handsPower or "sorcerer" in character.js, rules.js and
  panels.js.

**D. buildWorld's signature [NEW].**
- OURS: `buildWorld(scene, market = 'clock', skyClock, cartClock, folk)`.
- MAIN: `buildWorld(scene, skyClock, worldClock = () => new Date(), folk = {})`. `market` is gone, and `cartClock`
  is now `worldClock`. The `thatcher` folk key is now `farmer`, and `?thatcher=` is now `?farmer=`.
- Every Martia bench calls `buildWorld(scene, 'clock', clk, clk, {…, thatcher:'in'})`. Under main's signature the
  string 'clock' becomes skyClock, and the first `skyClock()` call throws.
- Fix in each bench: drop `'clock', ` and write `farmer: 'in'`.
- In src/main.js, outside the hunks, line 1130 reads `clock: cartClock`. cartClock no longer exists, so main.js
  throws a ReferenceError at load. Change it to `clock: worldClock` (R4).

**E. The Quest Board is now the Journal.**
- `openPanel('board')` opens 'journal' on its Deeds page through `PAGE_OF = {board:'deeds', ledger:'sleep',
  vow:'vow'}`, so `openPanelId()` returns `'journal'`.
- The city's second "Quest Board" therefore still works, but its words and the smoke checks are stale (§9 ruling 1).

**F. The cart lady is gone.**
- These files are deleted: stock.js, cart.js, cartday.js, houses/thatcher.js, folk/thatcher.js and thatcherTalk.js.
- These CONFIG.shop keys are gone: opens, closes, pace, always and rotation. `CONFIG.shop.items` still exists.
- Every place that names her, her cart, "the peddler", OPENS/CLOSES or `world.cart` must go (each one is listed
  below).

**G. Chance stays seeded.**
- The draws in scatter, roadside and masterwoods keep their streams through `legacyWalkGap`/`legacyRoadGap`, and are
  weeded after the draw with `cityClears` (the NOWHERE sink).
- Plan B proved this in node over 273,735 spots: main's `walkGap` equals Martia's `legacyWalkGap` exactly.

**H. Saves.**
- saveVersion is 15 after the merge (main's).
- The v14→v15 migrate adds mnd level 1 and keeps the rank.
- Martia's fields stay optional. No new bump.

## 4. R1: the combat core

### src/combat/bump.js (5 hunks: @8 @29 @62 @83 @151)

All five hunks:
- Take THEIRS' signature and body in solidAt, rectOnLine, firstRect and pushOut:
  `if (floorY !== undefined && !reaches(c, floorY)) continue;`.
- @8 header: THEIRS' floorY paragraph, plus one line: "Martia's lintels ({y0:2.2, y1:6}) are passed only by a caller
  that gives its floor (a spar foe gives its own; the city's own callers give 0)."
- Audit every rectOnLine, solidAt and pushOut call that OURS added (citykit, martia.js, districts, dining.js).
  - Any that relied on the OLD default of 0, to pass a lintel, must now pass `0` explicitly.
  - Any that is outside the city must pass nothing.

### src/combat/arts.js (26 hunks)

- **@31 header:** THEIRS' "behind its own virtue" paragraph, plus OURS' MARTIA block (the blow token, wear once per
  token, the ring).
- **@72 signature and constants [FIX]:**
  - Write the signature exactly as
    `export function createArts({ player, fx, targets, colliders, groundAt, peaceAt = () => null, roomAt = () => null, skyAt = () => true, camYaw, foes = null, hooks, wear = GEAR_WEAR })`.
    Take THEIRS' parameter list and append `wear = GEAR_WEAR` at the end.
  - spar.node.mjs pins the text `'hooks, wear = GEAR_WEAR })'`. It also pins a bare-call regex
    `/wear\.blow(Landed|Taken)\(/`, which is case-sensitive.
  - So plan A's `wear: gearWear` would FAIL both pins. Do not use it.
  - Instead, rename MAIN's inner `function wear()` (the one that sets player.swift, guard and aura) to `putOn()`.
    Rename its 12 bare calls with no arguments too (trial lines 706, 807, 815, 888, 900, 954, 970, 1067, 1076, 1605,
    1674, 1747).
  - Do NOT touch `wear.blowLanded(` (204), `foes.wear(f)` (944) or the comments.
  - Check: `grep -nE "(^|[^.])\bwear\(\)" arts.js` is empty, and `grep -c "putOn()"` is 13.
  - No bench pins main's `wear()`.
  - Keep THEIRS' STOREY, FALLING, SPARK, MIND_CONE, SHAPE_OF, SHAPES, BITE, CHARGED, `live(floorY)` and `clear()`.
  - Keep OURS' ENGINES, GEAR_WEAR and blowOf. They are at module level, already above.
- **@200 land:** the union of both bodies.
  ```js
  function land(target, damage, fromX, fromZ, effects, blow, steel = false) {
    if (!target.alive) return false;
    const dealt = target.hit(damage, fromX, fromZ, effects, blow);
    if (dealt === false) return false;
    hooks.struck(target, damage, blow.art);
    if (steel && target.hostile && !blow.worn && !blow.focus) {
      blow.worn = true;
      wear.blowLanded({ kind: target.foe ? (target.spar ? 'spar' : 'foe') : 'rat' });
    }
    if (damage > 0) {
      if (hushLeft > 0) endHush(true);
      if (shape && player.kin) { player.kin = null; hooks.say?.('unmasked'); }
    }
    return true;
  }
  ```
  Keep the lines of THEIRS' body that come after OURS' wear line in THEIRS' order. Keep `return` semantics as THEIRS
  has them if they differ.
- **@295 strike:** THEIRS' `if (!clear(px(), pz(), t)) continue;`, then OURS' `land(..., blow, steelOf(piece))`.
- **@319 launchBolt:**
  - Keep both head comments, `engine` (it passes a spar foe) and `floor`.
  - The signature is `(spec, power, blow, o)`, with `o.engine` and `o.floor`. Default the floor to `feet()` where
    THEIRS does.
- **@348 bolt object:** `spec, power, blow, engine, x, y, z, …, floor,`.
- **@387 bolt():** `launchBolt(piece, power, blow, { …, ox: px(), oz: pz(), floor: feet() })`.
- **@411 endBolt burst:** `burst({ ...b.spec.burst, at: 'point' }, b.power, b.blow, b.x, b.z, b.floor)`, plus
  THEIRS' stone-dust line.
- **@500 and @518 burst:**
  - Signature `burst(piece, power, blow, cx, cz, floorY, fromX, fromZ)`.
  - THEIRS' body (clear, under, rain from-point), with `land(t, …, blow, steelOf(piece))`.
- **@608:** `zone({ ...piece.zone, here: true }, power, blow, cx, cz, floorY)`.
- **@621 and @633 zone:**
  - THEIRS' comment and `groundAt(cx, cz, floorY + 0.5)`.
  - Signature `(piece, power, blow, cx, cz, floorY)`.
  - `zones.push({ …, blow })`.
- **@1114 chain:** THEIRS' comment and clear() body, with parameter `blow` and `land(…, blow)`.
- **@1168 rain:**
  - THEIRS' body (mark or short of a wall, `floor`, cx/cz), with parameter `blow`.
  - `rains.push({ …, blow })`.
- **@1237 refusal:**
  - OURS' isEngine and ring() comment and code, then THEIRS' refusal comment and body.
  - Keep exactly ONE `if (isEngine(art) && ring() !== null) return 'ring';`. It goes after the
    `!airborne && slot === 'air'` line and before cooling.
  - DROP OURS' v5 wizard `great`/`focus` branch. Main's rule of the hand (CONFIG.paths.hands, in cast) replaced it.
- **@1315 cast:**
  ```js
  const blow = blowOf(art, !!focus);
  for (const piece of art.does) queue.push({ at: clock + (piece.t ?? 0), piece, power, blow });
  ```
  - Then THEIRS' show lines (`showFor('weapon', …)` for a sword art with a focus in hand, otherwise `art.cast.show`).
  - THEIRS' `focus` is null for a sword art. So a cut made with a spellcaster in hand still wears his steel, which is
    right.
- **@1387 swing:** `const power = mentorId() ? pathPower('sword') : 1;`, with OURS' `blowOf(null)` passed to strike.
  (pathId is gone.)
- **@1441 cone tick:** THEIRS' `|| !clear(...)`, with `c.blow` and `steelOf` as OURS has them.
- **@1477 zones tick:** `live(z.y)`, with OURS' `if (!t.hostile || t.spar || …) continue;` and `land(…, z.blow, false)`.
- **@1502 traps:** `live(t.y).find((q) => q.hostile && !q.spar && …)`.
- **@1523 turret aim:** `for (const q of live(t.y)) { if (q.spar) continue; …`.
- **@1548 turret launch:** `launchBolt(p.bolt, t.power, t.blow, { …, floor: t.y, engine: true })`.
- **@1575 rain stars:** THEIRS' fields (`groundAt(x, z, r.floor + 0.5)`, cx, cz), with `blow: r.blow`.
- **@1595 star burst:** `burst({ ...s.burst, at: 'point' }, s.power, s.blow, s.x, s.z, s.y, s.cx, s.cz)`.
- **@1778 returned object:** THEIRS' entries, plus OURS' `ring,`.
- **Then the blow sweep** (§3 A) over THEIRS' clean-merged functions.
- **And these seams, all in arts.js:**
  - **mindAt and the non-beast list:** add `&& !t.spar`. Dominion and Body Switch must never take the duelist.
  - **stepLasting's `taken`:** add `|| player.peaceful`. Then a Shape Shift, Flight, Body Switch, False Selves or Hush
    begun outside the walls ends at the walls' line (martia.js sets `peaceful` on entering). Without it a wolf can
    bite in the ring, and a hushed man can walk past the gate guards.
  - **ring():** write `live(feet())` for clarity. Foe targets carry no `y`, so a bare `live()` also works.
  - **The ring rulings (§9 ruling 2).** The DEFAULT, unless the lead rules otherwise:
    - in the ring, `port`, `fly`, `shift`, `swap`, `thrall` and `decoy` are refused as 'ring' (hands and steel only,
      as R31 framed the Fire Pot);
    - Living Grove (a zone, so an engine) is already refused;
    - the sear skips `t.spar`;
    - Unseen Hand's stones, and Wrath's spikes, score one touch per cast through the one token.

### src/combat/foes.js (8 hunks: @27 @178 @216 @413 @556 @580 @827 @1042)

- **@27 header:** OURS' block (spar, CITY_LINE, facing, rand), plus THEIRS' Five Virtues paragraph (own, xp, sleep,
  charm, worn, lures).
- **@178:** THEIRS' `&& !player.unseen` and `fairTo`/KIN, plus OURS' rand, nearCity and isOpen helpers.
- **@216 spawn fields:** THEIRS' own, xp, sleep, down, charm and worn, plus OURS' `facing: draw() * TAU`. Keep OURS'
  `sparred: new WeakSet()` where it sits.
- **@413:** keep BOTH OURS' sparHit (and its helpers) and THEIRS' quiet, forgotten and uncharm. The shared closing `}`
  closes uncharm.
- **@556 seek loop:** `if (g === f || g.spar || g.worn || …) continue;`.
- **@580 strikeMark and @827 charge**, in this order:
  1. OURS' spar branch;
  2. `else if (m === 'player') hooks.hurt(…)`;
  3. THEIRS' `else if (m.lure) pop(m)`;
  4. the else that hits the target.
- **@1042 bar show:** `!f.spar && f.hp > 0 && (f.hp < f.max || f.mark || f.charm > 0) && shownTo(f.body.group, camera)`.
- **Seams in foes.js:**
  - **The floor in the three bump calls.** firstRect (104), solidAt (842) and pushOut (974) pass
    `f.spar ? f.y : undefined`. A spar foe then passes under a lintel; main's foes outside the city keep "every
    collider counts".
  - **`wear(f)`** (the method, about line 1104) returns false when `f.spar` is set. This is belt and braces next to
    mindAt.
  - The signature line `cityGap = null, wear = GEAR_WEAR })` (about line 164) is pinned by spar. It already holds;
    keep it as it is.

### scripts/bench/spar.node.mjs (no conflict; R1 owns all of it)

- **Line 163 [NEW]:** `buildWorld(scene, () => now, () => now, { …, farmer: 'in' })`. Drop the `'clock'` argument.
- **Lintel pins (172–184 and 807–808).** They assert "a lintel is not solid when no y is given". Change them to pass
  `0` explicitly. Then 206–218 hold, and 820 (the duelist comes out under the lintel) proves the foes.js floor seam.
- **The pins at 1455–1475:**
  - the IMPORT line and DEFAULT const in arts.js:7, foes.js:4 and ascent.js:54;
  - `'hooks, wear = GEAR_WEAR })'` in arts.js;
  - `'cityGap = null, wear = GEAR_WEAR })'` in foes.js;
  - `const wear = game.wear ?? GEAR_WEAR;` in ascent.js;
  - exactly two `^ {4}wear,$` lines in ascent.js;
  - the bare-call regex.
  - All of these hold if this plan is followed. Do not loosen them.
- **homeObjects ids (about 928).** Expect the masters' ids (`${id}-place` and `id` for each of MASTER_ORDER) and
  'foes'. Sir Warin's old yard id is gone (§5 ascent @1201).
- **v5 path rows [NEW] (724–1351).**
  - Every `setPath(…)`, `st.path`, the 'sorcerer' rows (1034, 1139–1141) and the wizard `focus` must be re-taught to
    `state.training` through `chooseMentor(id)`, `learnArt`, `setKey` and `setFocus`.
  - The sorcerer is now the dragic: re-key those rows to the dragic's arts and mentor.
- **New cases, beside OURS' blocks:**
  - every art in paths.js cast at a stub spar foe: no throw, and at most one touch per cast;
  - a sword cut with a spellcaster in hand wears once;
  - the refused set from §9 ruling 2.

## 5. R2: ascent, state and the panels

### src/ascent/ascent.js (8 hunks: @98 @235 @307 @537 @561 @639 @725 @1201)

- **@98 header:** THEIRS' keys and masters lines, plus OURS' MARTIA block (cityGap, addTarget, GEAR_WEAR, homeObjects).
- **@235 createFoes [FIX]:** THEIRS' `groundAt,`, then OURS' `cityGap: …` line, then a line that is exactly `    wear,`
  (4 spaces).
  - Spar wants exactly two `^ {4}wear,$` lines in ascent.js. The other is the createArts call (about 535).
  - `const wear = game.wear ?? GEAR_WEAR;` (about 158) stays verbatim.
- **@307 targets:**
  ```js
  const fixed = [dummyTarget, ...masters.targets];
  const extra = [];
  const targets = () => (inVillage() ? [...rats.targets, ...fixed, ...extra, ...foes.targets()] : []);
  function addTarget(target) { /* OURS' body, unchanged */ }
  ```
- **@537 struck:** OURS' `if (target.spar) return;`, plus THEIRS' used() comment and body.
- **@561 blocked:**
  - Take THEIRS' body ('empty', 'shape', 'aloft', 'roof', 'weak', 'nomind', 'nothing').
  - DROP OURS' v5 'great', 'focus' and 'unlearned'.
  - The peace line:
    `say(why, line ?? (game.place() === 'campus' ? AT_PEACE : \`No arts in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.\`))`.
    Arts refuses with 'peace' and no line when `player.peaceful` is set, so without this the city would show
    Highstrand's line.
  - Add `else if (why === 'ring') { const l = arts.ring(); if (l) say(why, l); }`.
- **@639 dress:**
  ```js
  const s = getState(); const title = titlePath();
  armor.set({ path: title, tier: armorTier(s.rank), crowned: isCrowned() });
  armor.setMetal(wornGear(s).armor);
  ```
- **@725 onChange:** THEIRS' four lines, with `|| reason === 'gear'` added to the dress line.
- **@1201 returned object:** THEIRS' `talkWithMaster` and the rest, plus OURS' `addTarget`.
  homeObjects becomes:
  ```js
  homeObjects: () => [...MASTER_ORDER.flatMap((id) => [{ id: `${id}-place`, object: masters[id].place.group }, { id, object: masters[id].body.group }]), { id: 'foes', object: foes.root }],
  ```
  - I checked mentors.js. A master is `{ id, place, body, spot, bench, npc, targets, … }`, and `place.group` and
    `body.group` exist.
  - step() sets `body.group.visible` itself. homeHandle hides by layer (31), so the two do not fight.
- **Seams in ascent.js:**
  - **namedPlaces (about 481–486).** Write `const h = world.foregate?.marks?.spawn;` and
    `martia: { name: \`${CONFIG.realm.city}’s Foregate\`, ...on(h.x, h.z), facing: h.facing }`.
    - Ruling: the key is `martia`; the name is "Martia’s Foregate", which keeps the style of "Sir Warin’s training
      yard".
    - Check in node that `groundAt(h.x, h.z, 60)` at the spawn is the street (no city floor above it).
  - **The roomAt and skyAt handed to createArts (about 531–533).**
    - `roomAt: (x, y, z) => insides.roomAt(x, y, z) ?? world.martia?.handle?.roomAt?.(x, y, z) ?? null`.
    - `skyAt` is false wherever that city room has a roof.
    - Use the name the city handle really exposes; martia.js calls `city.roomAt`.
    - Arts reads only `.id` of a room (356, 448, 744, 754, 910). City rooms are stable objects with `id`, so this is
      safe.
  - **walkable (about 609, Shadow Step).** AND it with
    `(!world.martia?.gap || (world.martia.gap(x, z) < 0) === (world.martia.gap(player.pos.x, player.pos.z) < 0))`.
    He may never step through the city wall, in either direction. `gap` is negative inside the walls (gate.js:43).

### src/ascent/arc.js (2 hunks: @10 @825)

- **@10 header:** THEIRS' "a squire's mentor" wording, with "the bandits' camp short of Martia".
- **@825:** THEIRS' boar lines, and OURS' `${CONFIG.realm.city}` in the two bandits lines ("Nearly at
  ${CONFIG.realm.city}: …" and "The camp is still there, short of ${CONFIG.realm.city}. …").
- **Not a hunk:** arc.js:76 calls bump with no floor. That is right under main's rule; leave it.

### src/state/state.js (4 hunks: @11 @1374 @2671 @3360)

- **@11 imports:** THEIRS' three lines, plus OURS' gear.js and martiaState.js imports.
- **@1374:** OURS' whole smith-mutators block (buyGear, wearGear, putByGear, reforge, sharpen, mend), then THEIRS'
  heading `// ---------- the farm (Roger's wheat field) ----------`. None of these names exists in main's state.js.
- **@2671:** "Bought from the dealer in Martia's Foregate: coins only, and once. Lands in the history as a purchase."
- **@3360 [FIX]:** `outfitShare()` does NOT exist on main, and src/martia/smith.js:7/:581 and character.js import it.
  Write:
  ```js
  export function outfitShare() {
    const t = state.training;
    const table = t ? CONFIG.paths.armor[t.title] : null;
    return table ? table[armorTier(state.rank)] : 0;
  }
  export function armorShare() { return armorShareWith(state, outfitShare()); }
  ```
  - Take main's armorShare body first, as the model of `t.title` and `armorTier`. Keep its exact table read if it
    differs.
  - Then THEIRS' healthShare stands.
  - DROP OURS' v5 `artLearned` and any line that still reads pathId().
- **Not a hunk (migrate).** After OURS' travel line (about 341), add:
  `if (plain(s.training) && Array.isArray(s.training.been)) s.training.been = [...new Set(s.training.been.map((id) => (id === 'hollin' ? 'martia' : id)))];`
  - This runs after THEIRS' training vet (about 296), which keeps `been` entries of 24 characters or fewer and at
    most 40 of them.
  - `plain` is defined once. Do not redeclare it.

### src/state/config.js (1 hunk: @12)

- OURS' two comment lines and `martia: { purse: 30 },`, then THEIRS' `saveVersion: 15` line.
- Main removed `dummy` and `knight`, and added bonds, masters, minds and tutor. Nothing else is touched.

### src/state/gear.js (no conflict) [NEW in this set]

- Line 183, heldSlot, reads `state.path?.id === 'wizard' && state.path.focus`. Write
  `if (state.training?.focus) return null;` instead.
  - Main keeps focus only for one who knows a spell.
  - Without this, a spellcaster in hand counts as a sword: steel wears, and the blade tint shows.
- The rank gates go by title (`rankIndex`) and v15 keeps every rank, so they need no change.

### src/martia/club.js (no conflict)

- `levelsShort` (about 134–137) sums four virtues against Knight's totalLevels, which is 26 now. Sum
  `['ath','int','wis','inf','mnd']` instead.
- Fix the comments at 29 and 134 that say "four levels".

### src/player/armor.js (2 hunks: @1263 @1403, plus one seam)

- **@1263:** `let worn = { path: null, tier: 0, crowned: false, pieces: 0, metal: null }; let doffed = false;`.
- **@1403:** THEIRS' HAIR_TOP, crownTop, headExtra and doff block, then
  `return { set, setMetal, layer, setHand, hand: () => shown, tip, items, worn: () => worn, headExtra, doff, doffed: () => doffed };`.
  The worn() comment must name `metal`.
- **LAYER_FITS (about 971–998) [NEW].** OURS' smith-armor fits are keyed sword, artificer, wizard and `sorcerer`.
  - Main's outfits are sword, wizard, artificer, `dragic` and `meric`.
  - Re-key `sorcerer:` to `dragic:`. Bracers only: the dragic is "light, bare-armed".
  - Add a `meric:` fit, measured on main's meric outfit (green wool under bark, line 729).
  - Without it `fitOf` falls back to 'plain', which may poke through the bark. LOOK AT A PICTURE (scripts/bench/armor.js
    `?blades`) before calling it done.
  - Fix the line 38 comment ("the wizard's and the sorcerer's robes").

### src/player/camera.js (1 hunk: @324) [FIX]

- Main's insides rooms carry `minX/maxX/minZ/maxZ/ceilY`. OURS' city rooms are TURNED:
  `{ x, z, halfX, halfZ, cos, sin, ceilY, … }`.
- camera.js has no `clamp` helper, so plan A's code would throw.
  ```js
  const boxed = (r) => {
    const y = Math.min(desired.y, r.ceilY);
    if (r.cos !== undefined) {
      const dx = desired.x - r.x, dz = desired.z - r.z;
      const hu = Math.max(0, r.halfX - 0.25), hw = Math.max(0, r.halfZ - 0.25);
      const u = Math.min(Math.max(dx * r.cos - dz * r.sin, -hu), hu);
      const w = Math.min(Math.max(dx * r.sin + dz * r.cos, -hw), hw);
      return [r.x + u * r.cos + w * r.sin, y, r.z - u * r.sin + w * r.cos];
    }
    return [Math.min(Math.max(desired.x, r.minX + 0.25), r.maxX - 0.25), y,
            Math.min(Math.max(desired.z, r.minZ + 0.25), r.maxZ - 0.25)];
  };
  ```
- Then THEIRS' `let [cx, capped, cz] = boxed(room); if (easing < 1) { … boxed(roomWas) … }`. The shared `}` closes it.
- Check OURS' rotation convention against citykit.js roomAt (368) before trusting the signs: local
  `u = dx·cos − dz·sin`, `w = dx·sin + dz·cos`. Write a 4-corner node check.

### src/ui/character.js (6 hunks: @3 @200 @289 @332 @382 @626)

- **@3:**
  - THEIRS' imports, plus `outfitShare, ownsHorse, horseName` in the state import.
  - `import { handDamage, hasGear, gearRows, materialById, wornGear } from '../state/gear.js'`.
  - Add `setWeaponMetal` to THEIRS' playerMesh import.
  - The header is THEIRS' text plus OURS' smith paragraph.
  - Keep OURS' `one`; THEIRS' module-level `cap` stands.
  - Drop OURS' duplicate import line (getPath, pathId).
- **@200:** `stage.armor.set({ path: titlePath(), … })`, plus OURS' `setMetal` and `setWeaponMetal` lines.
- **@289 vitals:**
  - THEIRS' structure.
  - Hand damage is `one(handDamage(s, w))`.
  - The outfit row reads `outfitShare()`.
  - `const gear = gearLines(s).map((r) => row(r)).join('')`, then `if (!t) return out + gear;` … `return out + gear`.
- **@332 blowWords:** THEIRS' text, with `const base = handDamage(getState(), weapon)` and `${one(base)}`.
  - DROP OURS' second `const trim`. THEIRS' `trim` at about 281 stays; two is a SyntaxError.
- **@382:** OURS' gearLines (with its local `cap` dropped in favor of the module's), plus THEIRS' virtues comment.
- **@626 WORK:** THEIRS' mentor and who lines, plus `bandits: \`The bandits’ camp short of ${CONFIG.realm.city}\``.
- character.node.mjs scans this file (§3 C): nothing here may read pathId, getPath or state.path.

### src/ui/panels.js (6 hunks: @72 @1716 @1757 @1847 @1863 @1899)

- **@72:** THEIRS' `let` line (journal), plus `let smithPanel, smithBody;` and `let smithView = null;`.
- **@1716:** THEIRS' resetPages. In THEIRS' close(), add `const was = open;` before `open = null`.
  - DROP OURS' second `close` declaration. The trial has two (ours at about 1717, common at about 1740).
- **@1757:** `smithPanel.classList.add('hidden'); if (was === 'smith') smithView?.close();`. vowPanel is gone.
- **@1847:** `smithPanel.classList.toggle('hidden', id !== 'smith');`, then `if (id === 'journal') renderJournal();`.
- **@1863:** `else if (id === 'smith') smithView?.open();`.
- **@1899:** THEIRS' journalBody lookup, plus
  `smithPanel = document.getElementById('smith-panel'); smithBody = document.getElementById('smith-body');`.

### src/ai/voices.js (1 hunk: @92, plus line 48)

- **@92:** THEIRS' line (the miller grinds the farmer's wheat; no peddler; "Lettice bakes the village's bread"), with
  OURS' ending: `…; the smith lives away in the city of ${CONFIG.realm.city}.`
- **Line 48 (in both trees):** "the fair at Hollin Cross" becomes "the fair at ${CONFIG.realm.city}". It is inside a
  template, and CONFIG is imported.
- Line 151 (the no-religion instruction to the AI) stays.

### The R2 benches

- **scripts/bench/armor.js @152:** OURS' wrapper
  `if (q.has('blades') || q.get('horse') === '1') looksBench(scene, sky); else {`, with THEIRS' setLooks line inside
  the else.
- **scripts/bench/ascent.node.mjs @76:** OURS' handDamage import, plus THEIRS'
  `const { CONFIG, MASTER_ORDER, masterWho, masterOfPath } = await import(...)`.
- **scripts/bench/saves.node.mjs @3:**
  - THEIRS' header; line 51 reads "(not the horse dealer at Martia's Foregate)".
  - Plus OURS' bullet about a save left at 'hollin'.
  - Plus a new bullet and test for `training.been` 'hollin' → 'martia'.
  - OURS' block at 960–996 fits THEIRS' `load(what, rank, fields, opts)`.
- **scripts/smoke-ascent.mjs @2473 and @2525:** THEIRS' lines, with "The bandits’ camp short of Martia" in place of
  Hollin Cross. Take THEIRS' whole Lord/Meric block.
  - Line 138 (not a hunk): `hollin: 'Hollin Cross'` becomes `martia: 'Martia’s Foregate'`, to match ascent.js.
- **gear.node.mjs [NEW]:**
  - Line 63 seeds saveVersion 14. Let migrate run, or seed 15 with five levels.
  - 94–110 and 232–237: `S.pathId` is gone. `CONFIG.paths.armor` now has meric and dragic rows.
  - 518: `st.path = { id: 'wizard', focus: 'wand' }` becomes `st.training = { …, title: 'wizard', focus: 'wand' }`.
  - 897 also needs re-teaching.
  - 845–856 (wares) pin only /soft steel/ and "N damage a blow", which hold.
- **club.node.mjs [NEW]:**
  - Line 216: the buildWorld call (§3 D).
  - 877–927 and 1462: `st.path` and `setPath('sorcerer'…)` become training and the dragic.
  - 626: the levelsShort gate cases, with five virtues.
- **smith.node.mjs [NEW]:**
  - Line 214: the buildWorld call.
  - 976: its v5 path read.
- **looks.node.mjs (14, 90, 197, 207, 245) and scripts/bench/armor.mjs (6–70):** 'sorcerer' becomes 'dragic'; add
  'meric'.
- **glue.node.mjs:2280:** NAMED 'hollin' becomes 'martia'.
- **masters.node.mjs:904:** "The carters of Hollin Cross" becomes `The carters of ${CONFIG.realm.city}` (as arc.js says).
- **insides.node.mjs:352 and 1127:** comments say "the Foregate".
- **martia-contract:** `rankStep('Knight') === 2` still holds (rankStep and armorTier are unchanged). Leave it.

## 6. R3: the world and the land

### src/scene/realm.js (6 hunks: @1 @21 @303 @417 @426 @466)

- **@1:**
  `import { pathX, NORTH, LAYOUT } from './layout.js'; import { roadX, CITY, GATES, NORTH_ROAD, cityGapMap } from './martiaLand.js';`
- **@21:** OURS' head, plus main's masterGap, underGap and 'wood' lines. Drop "(cartday.js walks LEGACY_ROAD for the
  same reason)".
- **@303:** OURS' NORTH_WAY / cityGap / northGap / WEED_CITY / extensionGap / cityClears / legacyWalkGap block and
  walkGap.
  - Rewrite main's "DRAWS' gap" comment to say that **legacyWalkGap** is the draws' gap.
  - Main's PIECES / LANES / MASTERS_REACH / rectGap / laneGap / masterGap / underGap follow (they auto-merged).
- **@417 regionAt, in this order:**
  1. the 'martia' round;
  2. 'village';
  3. cityGap/northGap → 'martia';
  4. `if (Math.min(masterGap(x, z), underGap(x, z)) < 4) return 'wood';`;
  5. 'road'.
- **@426:** combine the clamp comments.
- **@466 clamp:**
  - OURS' early return also checks LANES: `d <= l.half` → null; otherwise push the option.
  - After choosing o, take OURS' city/north-way branch.
  - Otherwise compute best from o, run main's PIECES loop, and return best.
  - Proven: the city's ground is at least 280.5 from the village middle and at least 247 from any master's piece.
    MASTERS_REACH + 40 is about 186.6, so the two sets of branches never meet.

### src/scene/terrain.js (4 hunks: @5 @95 @326 @397)

- **@5:**
  ```js
  import { hMap, foregateColour, roadX, cityGapMap, GATES, NORTH_ROAD } from './martiaLand.js';
  import { MARTIA, toMap, roadGap, legacyRoadGap, northGap, VILLAGE_R, ROAD_HALF, masterGap, underGap, MASTERS_REACH } from './realm.js';
  ```
- **@95:** OURS' heightAt (the city flat) and its closing `}`, then main's CARVES / MOUTH / carvedAt block.
- **@326 groundColor:** `if (mg < 3) masterEarth(x, z, out);`, then OURS' paving lerp.
- **@397 tile cells:**
  - OURS' gap/nearRoad (w.dm, MARTIA.r) plus main's `master` term. The city branches come first.
  - The else branch: `nearRoad<6 || gap<-6 || master<-6 → 1; gap<14 || master<14 → 2; …`, then OURS' city cap.
  - `w.dh - HOLLIN.r` becomes `w.dm - MARTIA.r`.
- **Line 142 comment:** `scripts/bench/land.node.mjs` becomes `scripts/bench/martia-land.node.mjs`.

### src/scene/scatter.js (4 hunks: @5 @14 @359 @385)

- **@5:** `import { legacyWalkGap, legacyRoadGap, cityClears, masterGap, underGap } from './realm.js';`
- **@14:** the head says it returns `{ meshes, colliders, trees, rocks, wood, forest }`; keep both notes.
- **@359 [FIX]:** keep main's `into` line verbatim (main's mutants pin it), then:
  ```js
  const into = Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s) ? THROWAWAY : batch;
  const gone = cityClears(x, z);
  const sink = gone ? NOWHERE : into;
  if (sink === batch) wood.push({ x, z, s: t.s, near: batch === near });
  if (sink === batch) forest.push({ x, z, s: t.s, far: batch === far });
  if (woodRng() < opts.oaks) addOak(sink, woodRng, t, y, opts.oak); else addPine(sink, woodRng, t, y, opts.pine);
  ```
  - `forest` lists only trees that are drawn, so the occlusion pass and the map never see a tree thrown into
    THROWAWAY or NOWHERE.
  - If main's own `forest` keeps THROWAWAY trees on purpose, check that in main's land and light benches first, and
    keep main's rule plus `&& !gone`.
- **@385:** the return includes both `wood` and `forest`.

### src/scene/roadside.js (2 hunks: @99 @316)

- **@99:** OURS' gone/NOWHERE lines, plus main's `t.kind = kind;` after trees.push, plus `if (gone) t.gone = true;`.
- **@316:** OURS' approach block (APPROACH_TREES, rail, milestone), then
  `return { group, colliders, trees: trees.filter((t) => !t.gone) };`. Main's shadeContact must not shade trees that
  were never drawn.

### src/scene/world.js (5 hunks: @27 @131 @435 @453 @584)

- **@27 imports:** MARTIA, buildGate, buildMasterwoods, shadeContact/shadeGround, classicLighting, createHalos. Drop
  HOLLIN and buildHollin.
- **@131:** take main's (no quest board), but keep `const tome = placeAt(...)` and `const granary = placeAt(...)` for
  the home list.
- **@435:** drop `if (cart) interactables.push(cart.spot);`.
  - Take OURS' comment, which says "a waystone".
  - THEIRS' comment there says "a wayside cross", which is banned.
- **@453:** OURS' foregate + buildGate block, then main's masterwoods + occlusion. `hollin.root` becomes
  `foregate.root`, and `hollin.colliders` becomes `foregate.colliders`.
- **@584 return:**
  ```
  { colliders, interactables, sky, campfire, dummy, door, chest, setRackWeapons, setCandle, candle: cdl, exchequer, miller, flaxwife, clerkwife, weaver, chandler, wife, child, farmer, householders, field, village, foregate, roadside, masterwoods, homeUpgrades, applyHomeUpgrades, hovelInterior, wakeSpot, bedRest, mapMarks, update, martia, home }
  ```
- **The home list (about 501–524) [crash]:** it still names questBoard, cart and thatcher, which are undeclared, so
  building the world throws a ReferenceError.
  - Drop quest-board and cart.
  - Change thatcher to `homeHandle('farmer', farmer.rig.group)`.
  - Add `homeHandle('weaver', weaver.rig.group)`, `homeHandle('chandler', chandler.rig.group)` and
    `homeHandle('masterwoods', masterwoods.group)`.
  - Add the hovel halo's `hovelHalo.points` (it is an object, not a light).
  - Fix the head comment to match.

### src/scene/masterwoods.js (no conflict)

- **Line 8:** the import from `'./hollin.js'` (a file that no longer exists) becomes
  `import { birch, tuftGeometry, plantTufts } from './greenery.js';`. Otherwise the build breaks.
- **Lines 135 and 392:** `walkGap` becomes `legacyWalkGap`, in the middle of the draws (proven identical to main's
  walkGap, so the grove and wood draws stay byte-identical). Import it from realm.js.
  - Line 330 (colliders near walkable land) keeps walkGap.

### src/folk/wife.js (no conflict)

- Add to the api of createWife and createChild:
  `groups: () => [things, rig?.group].filter(Boolean)` (the child's own group or groups).
- Their rigs are built lazily, so main.js homeExtras reads them on each call (R4).
- The lamp is a PointLight. A hide passes over lights, so leave it out.

### src/ui/map.js (9 hunks: @8 @31 @180 @464 @492 @563 @771 @873 @888)

- **@8:** a combined head (the masters' places plus the city view).
- **@31:** `import { ROAD, MARTIA, legacyWalkGap, cityClears, cityGap, northGap, toWorld, masterGap, regionAt } from '../scene/realm.js';`
  plus the plan.js import. Import `hourWords` (if it is still used) from `../state/dates.js`.
- **@180:** OURS' martia entry. This drops main's "Hollin Cross … named for its old cross", which is banned.
- **@464:** bounds r:150 (main's; a mutant pins it), the road view titled with Martia, and the city view.
- **@492:** main's notes (dummy, yard, stone-house, hall, glade, grove, field), and the bounds note with
  `${CONFIG.realm.city}`.
  - DROP the `cart:` note. It reads `CONFIG.shop.opens/closes`, which are gone.
  - DROP OURS' `yard:` line that reads `CONFIG.knight`, which is gone.
- **@563:** `drawn += 1; if (!cityClears(x, z) && masterGap(x, z) > 3) wood.push(t);`
- **@771:** 'the wheat field', plus "east toward ${CONFIG.realm.city}".
- **@873:** main's info comment (no market), plus `let painted = 0;`.
- **@888:** OURS' `at === 'martia'` branch; the else adds `|| regionAt(info.x, info.z) === 'wood'`.

### scripts/bench/land.node.mjs (main's, now at this path)

- BASE must be the merge's FIRST PARENT, which is the branch's HEAD before the merge. Set the constant to that hash,
  or run with `LAND_BASE=<hash>`.
  - Its anchors exist on our side: `    if (drill < 3) {`, ` || drillGap(x, z) < 0.3 + pad`, and the thatcher layout
    row. Each must be counted once.
- In the draws list, change `['Hollin Cross','src/scene/hollin.js','buildHollin']` to
  `['the Foregate','src/scene/foregate.js','buildForegate']`.
- Change the regions 'hollin' to 'martia' (main's 1248/1252).
- Re-anchor the 'walkgap' mutant on OURS' walkGap line (`…cityGap(x, z), northGap(x, z));\n}`) and insert masterGap
  there.
- Change the comments at 454, 823 and 854 from Hollin Cross to the Foregate.
- Line 283: the buildWorld call (§3 D).
- Line 47 imports cartday.js; drop that import with the cart section.
- Run it with mutants on, not only the plain pass.

### scripts/bench/martia-land.node.mjs (ours, moved here)

- Fix the run line in its head.
- Drop "the cart" section and its cartday import, ROAD_IN, LAYOUT.cart and `thatcher: 'in'`.
- Fix the buildWorld call (§3 D).
- **Re-pin its "as before" numbers from a bare copy of 6bb20f8 [NEW].**
  - Main's tip is now "the tree before the city's land", as cf152f3 was.
  - Use the same scratch method as before (a snapshot of the tree, no files laid over it).
  - Main's carves, occlusion and village changes would otherwise fail its heights and its village-blocks colors.

## 7. R4: main.js and the words

### src/main.js (13 hunks)

- **@11:** `import { WEAPON_LOOKS, setWeaponMetal } from './player/playerMesh.js';`. Drop the `./state/stock.js` import
  (that file is deleted).
- **@27:** `{ initPanels, openPanel, closePanel, openPanelId, openJournalPage, isPanelOpen, hostPanel }`.
- **@76:** main's state import, plus `commitMartia`.
- **@219:** `peaceLine()` plus "your journal is waiting."
  - martia-body pins `peaceLine()` (at least two of them) and
    `place === 'campus' ? PEACE_LINE : MARTIA_PEACE_LINE`.
- **@326:** `let tutorHeld = false;` with its comment, and
  `keysWithheld = … || !!deedLock || tutorHeld || martia.holdsKeys();`.
- **@350:** main's condition (ascent.inside). Its comment "at Hollin Cross" becomes "in Martia".
- **@521:** keep MAIN's names and shape. Main's 5 benches lift
  `piece(MAIN, 'const villageRooms = (x, y, z) => {')` and
  `lines(MAIN, 'const villageRooms…', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);')` with the scope
  `{ orbitCam, insides, villageRooms, world }`.
  ```js
  const villageRooms = (x, y, z) => { /* hovel */ …; const room = insides.roomAt(x, y, z); if (room) return room;
    const r = world.martia.handle?.roomAt(x, y, z); return r && Number.isFinite(r.ceilY) ? r : null; };
  orbitCam.setGround(insides.groundAt); orbitCam.setInterior(villageRooms);
  const homeSight = (x, y, z, dx, dy, dz, length) => { const d = Math.min(world.village.sight(…), world.foregate.sight(…), insides.sight(…));
    const city = world.martia.handle; return city ? Math.min(d, city.sight(…)) : d; };
  orbitCam.setGuard(homeSight);
  ```
  - homeSight must keep the arrow form, so a `lines()` lift gets the whole of it.
  - A city room reaches camera.js's turned-room branch (§5 camera).
- **@2407:** `orbitCam.setGround(insides.groundAt); orbitCam.setInterior(villageRooms);`.
- **@2611 edge words:**
  - village: `Thick woods. The east road to ${CONFIG.realm.city} leaves ${CONFIG.realm.village} past the green; walk out to the north for the long road to Highstrand.`
  - OURS' CITY_BUILT 'martia' branch, then main's 'wood' line.
  - road: `The wood is thick off the road. Keep to it — east to ${CONFIG.realm.city}, west home.`
- **@3699:** main's ascent comment, plus OURS' guard `else if (PANEL_IDS.includes(a.id))`.
  - Change the auto-merged PANEL_IDS (about 972) to
    `['board','journal','tome','ledger','treasury','settings','chest','rack','map','vow','smith']`. 'shop' is dropped.
- **@3792:** "the Five Paths", plus the martia line.
- **@3809:** `window.__game.martia = martia;`, plus main's insides/roomLight, plus one realm object that holds BOTH sets
  of keys: `{ ROAD, roadGap, walkGap, regionAt, toWorld, FOREGATE: world.foregate.marks, dealer: world.foregate.dealer, foregate: world.foregate, northRoad… }`.
  smoke.mjs calls `g.realm.regionAt`.
- **@3906:** `!orbitCam.crowded() && !player.shaped`, world.update with `{ riding }`, and the songbird lines verbatim
  (contest.node.mjs pins them).
- **Not a hunk [NEW]:**
  - **Line 1130:** `clock: cartClock` becomes `clock: worldClock`. Without this, main.js throws a ReferenceError at
    load.
  - **Line 1136:** drop `cartOpen: !!world.cart?.open()`.
  - **The wedding line (about 1302, main's 1146), which is banned:** "a priest from Whitwold Abbey joined your hands"
    becomes `${F.father} gave ${F.name} away, and the two of you made your promises in front of everyone.`
- **homeExtras (about 2147):**
  - Add `world.weaver` and `world.chandler` to the house-lights loop.
  - On EVERY call (not cached), push `{ id: 'wife', object }` for each of `world.wife?.groups?.()`, and the same for
    `world.child`. Their rigs are lazy.
- `applyPurchases` (152–154) keeps handDamage, as it auto-merged.

### index.html (1 hunk: @91)

Take main's whole file. Insert OURS' `#smith-panel` div (with `#smith-body`) after map-panel and before
settings-panel.

### .gitignore (@103) and package.json (@14)

- **.gitignore:** keep both sides' lines.
- **package.json:**
  - Take main's ascent-check (16 benches, including land.node.mjs).
  - Add OURS' `martia-check`, with `land.node.mjs` changed to `martia-land.node.mjs`.
  - Keep OURS' other scripts.

### src/ui/rules.js (2 hunks: @6 @548, plus one auto line)

- **@6:** OURS' comment and main's imports, plus `import { SITES } from '../scene/martia/plan.js'`.
  - `hourWords` comes from `../state/dates.js`.
  - Drop the unused FOUR_PATHS alias.
- **@548:** OURS' words with main's "past the green": "The east road leaves ${village} past the green … to the city of
  ${city} … Outside ${city}'s south gate, Hugh the horse dealer …".
- **Auto line 406:** "road, Hollin Cross or the university alike" becomes
  `road, ${CONFIG.realm.city} or the university alike`.

### src/ui/wares.js (2 hunks: @400 @430)

- **sword:**
  - `about: 'A straight, double-edged blade of soft steel with a plain guard and a wheel pommel: the sword a knight wears. A smith in the city forged it.'`
  - Keep OURS' `worked:`.
  - `use: () => gatedUse()`.
  - `boon: (item, inChest) => { const f = weaponFacts(item, inChest); …`.
- **mace:** OURS' `worked:`, main's `use: () => gatedUse()`, and OURS' `boon(item, inChest)`.

### src/folk/householdWords.js (1 hunk: @633)

- Take OURS' `East to ${CONFIG.realm.city} and on to Kingsholt; …`. DROP the three `f.cart` peddler lines.
- Main's second line becomes a template string:
  `${CONFIG.realm.city} is the city at the road’s end. What you can’t make or win yourself, you go to the ones who make it.`

### src/proving/commands.js (4 hunks: @245 @282 @644 @675)

- **@245:** OURS' TP_ALSO (hollin, town, city, foregate → martia), plus main's tpWhere.
- **@282:** OURS' martia/dealer/signpost on world.foregate, plus main's weaver and chandler.
- **@644 tp about:** main's list with:
  - "road (halfway to ${CONFIG.realm.city})";
  - martia (the Foregate's street), dealer, and signpost (before the South Gate);
  - MASTER_ORDER and benches, yard, the work, and farmer;
  - no board, cart or thatcher;
  - plus OURS' "Inside ${city}'s walls use the city's own words…".
  - The campus refusal says "“tp” goes about Brackenley, the east road and ${CONFIG.realm.city}…".
  - Keep main's run(words) with `all[TP_ALSO[place] ?? place]`.
- **@675:** drop `stock`. Drop MAIN's copy of `lock` (the trial has two, at 551 and 688). Keep OURS' position (group
  Quests) with main's body `fail(dayFullWords(dayRoom(dailyDeeds()).left, { today: true }))`. Main's `give` follows.

### scripts/smoke.mjs (2 hunks: @3775 @9518)

- **@3775:** take main's deletion of the market and cart scenarios.
- **@9518:** keep OURS' `held.city` Thick-woods check and main's master's-path block.
  - Drop main's `/Thick woods\. The east road to Hollin Cross/`.
  - Join the two console.logs into one.

### scripts/build-guide.py (5 hunks: @243 @300 @373 @436 @471)

- **@243:** take MAIN's "Your Things" (the cart is gone; OURS' side reads OPENS/CLOSES, which no longer exist).
- **@300:**
  - m1: OURS' five-views text, with main's "today’s crop on the wheat field".
  - r1: OURS', with "past the green".
  - r2: OURS'.
  - Then all of OURS' city section, up to `city_end = b`.
  - c3: "beside soft steel, the plainest metal".
  - c1's board line follows ruling 1 (§9).
- **@373:** take MAIN's Five Masters section, anchored after the city:
  `fm_ = para_after(city_end, H2, "The Five Masters")`.
  - Rename `mh_` so it does not shadow the city heading.
  - Fix p1's anchor.
- **@436:** main's lines, with "short of {C['realm']['city']}".
- **@471:** main's tp sentence, with **tp martia** in place of **tp hollin**. Then OURS'
  "For {C['realm']['city']}: **martia load** … **race trial** (after **horse give Bess**)." before "**copy**".
- **Auto line 229:** "Spent in {C['realm']['city']} (a horse, arms and armor, food, its games) and on the blimp at
  Highstrand."
- **Auto line 421:** "the Foregate" in place of "Hollin Cross".
- Then run `npm run guide` and stage the new CROWNBOUND-Guide.docx.

### The rest of R4 (no conflicts)

- **hourWords imports** move to `../state/dates.js`:
  - src/ui/rulesCity.js:20
  - src/ui/mapCity.js:11
  - scripts/bench/map-martia.node.mjs:35
  - scripts/bench/rules-city.node.mjs:40
- **The buildWorld call (§3 D)** in contest:304, dining:222, figures:73, martia-baseline.mjs:53, martia-body:93,
  martia-contract:81, martia-look:52, martia-node.mjs:79, scripts/bench/martia.js:342, race:332 and stalls:224.
  - smoke-martia.mjs:100 `DAY`: `&thatcher=in` becomes `&farmer=in`.
- **martia-body.node.mjs:222–223** lifts `function homeRoom` and a block-form `homeSight` with
  `new Function('world', …)`.
  - Change it to lift `villageRooms` and `homeSight` with `{ world, insides: createInsides(terrainHeight) }`.
  - Pin `orbitCam.setInterior(villageRooms);`.
- **The cart and the peddler in our own words:**
  - src/martia/data/smith.js:116 `peddler:` becomes 'Your old blade: plain soft steel, never sharpened.'
  - rulesCity.js:220 "(the peddler’s own)" becomes "the plainest metal".
  - The comments at src/martia/stalls.js:39 (cartClock → worldClock) and martia.js:79 ("the cart's clock").
- **The religion fixes:**
  - src/state/farming.js:208 "…in the parish" becomes "…for a mile around".
  - src/folk/maidenTalk.js:83 "the fair at Hollin Cross" becomes "the fair at ${CONFIG.realm.city}". Make the line a
    template literal; it is 105 letters.
- **The board words (ruling 1):** rulesCity.js:192, mapCity.js:168, data/stalls.js:365, map-martia.node.mjs:264,
  rules-city.node.mjs:91.
  - smoke-martia/stalls.mjs:313 expects `openPanelId() === 'board'`; it must be `'journal'`.
  - smoke-martia/settle.mjs:2 and 18–25 expect `got.open === id` for 'board'. Expect 'journal' for it, and say it is
    on the Deeds page.
  - smoke-martia/map.mjs:129 also changes.
- **smoke-martia.mjs:41 and 169–190** seed v14 saves with four levels (RANK_FROM {Peasant:4, …}).
  - The v15 migrate adds mnd 1 and keeps the rank, so the ranks still agree. Leave it.
  - Or seed v15 with five levels. Advised, but not required.
- **martia-baseline.mjs --check** will fail because the world outside the city changed. Re-baseline it at the merge
  commit and say so.

## 8. Seams, gathered (and who fixes each)

| # | where | what breaks | fix | set |
|---|---|---|---|---|
| 1 | arts.js, main's ~17 new piece functions | they get a token as `art`; hurl/letOut/held pushes carry no `blow`; land throws on `blow.art` | §3 A sweep | R1 |
| 2 | arts.js `function wear()` | shadows the `wear` parameter; `wear.blowLanded` throws TypeError on every steel blow | rename main's to `putOn()` [FIX] | R1 |
| 3 | bump.js callers | OURS' default 0 makes main's raised colliders pass-through; main's default makes lintels solid to the duelist | main's rule; foes pass `f.spar ? f.y : undefined`; spar pins pass 0 | R1 |
| 4 | mindAt, foes.wear | Body Switch / Dominion take the duelist | `!t.spar`; wear(f) refuses spar | R1 |
| 5 | stepLasting | wolf/hush/flight carried inside the walls | `|| player.peaceful` | R1 |
| 6 | ascent namedPlaces | `world.hollin` gone, the town is silently lost | world.foregate; key martia | R2 |
| 7 | ascent roomAt/skyAt/walkable | flight under city roofs, Shadow Step through the wall | add the city room and the gap test | R2 |
| 8 | gear.js:183 | reads deleted `state.path`; a focus in hand wears steel | `state.training?.focus` | R2 |
| 9 | state.js outfitShare | smith.js and character.js import a name main lacks | §5 state @3360 [FIX] | R2 |
| 10 | club.js levelsShort | four virtues against Knight's 26 | five keys | R2 |
| 11 | armor.js LAYER_FITS [NEW] | `sorcerer` key is dead; dragic/meric get 'plain' | re-key, add meric, picture | R2 |
| 12 | camera.js boxed [FIX] | plan A's `clamp` and x0/x1 do not exist | §5 camera | R2 |
| 13 | world.js home list | ReferenceError on questBoard/cart/thatcher | §6 world | R3 |
| 14 | masterwoods.js:8 | imports deleted './hollin.js' | './greenery.js' | R3 |
| 15 | masterwoods.js 135/392 | draws re-rolled by the city's walkGap | legacyWalkGap | R3 |
| 16 | roadside/scatter trees | occlusion shades undrawn trees | filter gone; `sink === batch` [FIX] | R3 |
| 17 | martia-land pins [NEW] | pinned from cf152f3, main moved the land | re-pin from 6bb20f8 | R3 |
| 18 | main.js:1130 `cartClock` [NEW] | ReferenceError at load | worldClock | R4 |
| 19 | every Martia bench buildWorld [NEW] | 'clock' becomes skyClock and throws | drop 'clock', farmer:'in' | R1/R2/R3/R4 by file |
| 20 | v5 path in Martia benches [NEW] | spar, club, gear, smith seed/read `path` | re-teach to training | R1/R2 |
| 21 | the city's Quest Board [NEW] | panel id is 'journal' now; words stale | ruling 1 | R4 |
| 22 | hourWords imports | cartday.js deleted | ../state/dates.js | R3/R4 |
| 23 | main.js homeExtras | weaver, chandler, wife and child not hidden in the city | extras; wife.js groups() | R3+R4 |
| 24 | no seller of shop forms [NEW] | cart gone; CONFIG.shop.items (cudgel, staff, rug, loaf…) have no seller; the city smith is the only source of a sword | ruling 4 | lead/owner |
| 25 | the real repo moved [NEW] | trial on 52f8a1a; HEAD is 25c0ade (land.node.mjs comment) and will move | resolve by content; re-run the merge | lead |
| 26 | CLAUDE.md skip-worktree [NEW] | the merge meets the slim stand-in | §1 step 1 | lead |

## 9. Rulings the lead (or the owner) must make, with the default used until then

1. **The city's second Quest Board** (Gate Square, 'city-board').
   - DEFAULT: keep it, worded as "a deed board: E opens your journal on its Deeds page".
   - Smoke checks then expect 'journal'.
2. **The ring against main's new arts.**
   - DEFAULT (R1 builds it): `port`, `fly`, `shift`, `swap`, `thrall` and `decoy` are refused as 'ring'; the sear
     skips spar; mindAt `!t.spar`; foes.wear refuses spar.
   - R37's RUNGS were tuned for four paths. Re-tune them with five paths after the merge (a play test, not this
     merge).
3. **The reworded wedding line and the reworded parish line.** Show the owner both.
4. **The cart is gone, so nothing sells shop forms.**
   - Main removed the peddler. `CONFIG.shop.items` still exists, but nothing in the world sells it.
   - The city smith (a soft-steel sword at 2,500 coins, the mace gated to its rank) becomes the only place to buy a
     weapon.
   - DEFAULT: no change in this merge. Words say "a smith in the city forged it" and "your old blade".
5. **build-guide.py main:150**, "Until 12 December 2026 the deeds lived on a Quest Board", names a real date.
   - It is out-of-world guide text, and the rule is about game text.
   - DEFAULT: keep it, and ask.
6. **voices.js:48 and maidenTalk.js:83**, a childhood fair at a place renamed.
   - DEFAULT: "the fair at Martia". The lead may prefer another wording.

## 10. Checks after (in this order; all node, no browser until the last step)

1. `node --check` on every file each set touched. Then `grep -rn '^<<<<<<<\|^=======$\|^>>>>>>>' .` must find
   nothing outside fixtures, and `git diff --check` must be clean.
2. The import check (the merge's own import walker, not kept in the repo) over src/ and scripts/. It must show no MISSING FILE or NO EXPORT
   outside the school lesson strings.
   - It catches ./hollin.js, cartday.js, stock.js, hollinLand.js, outfitShare and the like.
3. Greps on arts.js. Nothing may match:
   - `land\([^)]*\bart\)`
   - `queue\.push\(\{[^}]*\bart\b[^:]`
   - `DO\[[^\]]*\]\([^)]*\.art\)`
   - `(^|[^.])\bwear\(\)`
   - `gearWear`

   And `grep -c 'putOn()'` must be 13.
4. The Hollin grep: `grep -rn "[Hh]ollin" src scripts index.html` must show only the keep-as-history lines in §11.
5. The religion grep, outside src/school, src/scene/peaks and src/scene/campus. It must show only the kept lines in
   §12. The words: church, chapel, abbey, monk, priest, saint, pray, god, bless, holy, parish, shrine, altar, heaven,
   worship, and cross as a noun.
6. `node -e` a buildWorld in the node DOM stub, with `farmer: 'in'` and both clocks. It catches the home list,
   `cartClock` and the 'clock' argument. Also import main.js's pure pieces where the benches do.
7. `npm run ascent-check`: main's 16 benches.
   - land.node.mjs runs on the first parent, with mutants on.
   - These include insides, grove, hall, house, workshop and yard, which lift villageRooms/homeSight.
8. Main's other benches: virtues.node.mjs, character.node.mjs, rules.node.mjs, masters.node.mjs, farmhand.node.mjs,
   tutor.node.mjs, light.mjs.
9. `npm run martia-check`: martia-land (re-pinned), martia-body (lifting villageRooms), map-martia and rules-city.
   Then spar, gear, club, smith, looks, contest (songbird), dining, race, stalls and figures.
10. martia-baseline `--check`. Expect a fail, read the diff (only outside the city), then re-baseline and say so in
    the commit.
11. R1's node probe: every art in paths.js cast at a stub spar foe. Expect no throw, at most one touch per cast, the
    ruling-2 set refused, and a sword cut with a focus in hand wearing once.
    - Also Flight under the bar's roof (refused 'roof'), and Shadow Step from outside the wall (never lands inside).
12. saves.node.mjs: a v14 save with `travel.at 'hollin'`, `training.been ['hollin']` and gear rows comes out v15 with
    mnd 1, 'martia', the rank kept and the gear kept.
13. `npx vite build`, then the first-load size (R38: at most 32,768 B gz).
14. `npm run guide`, then a python-docx read of the docx. It must contain no "peddler" and no "Hollin" outside
    history, and must contain "Your Things", The Five Masters and the city section.
15. Last, by the lead, with one browser:
    - `npm run smoke` (edge/road, the master's path, the farmer, bonds);
    - scripts/smoke-martia.mjs (city, club, contest, dining, fixture, map, race, settle, smith, stalls, words);
    - scripts/smoke-ascent.mjs;
    - city-weight in Rich AND in Classic (main's grade, halos and contact shade add fill);
    - pictures of the dragic and meric smith-armor fits.

## 11. Hollin Cross: what is renamed and what is kept as history

**Rename:**
- **R2:**
  - ascent.js:481/486 (§5)
  - arc.js:17, 835, 840
  - character.js:631
  - state.js:2675 comment ("the dealer in Martia's Foregate")
  - voices.js:48
  - smoke-ascent.mjs:138, 2476, 2544
  - saves.node.mjs:51
  - glue.node.mjs:2280
  - masters.node.mjs:904
  - insides.node.mjs:352, 1127
- **R3:**
  - masterwoods.js:8 (the import)
  - THEIRS' lines in realm.js, terrain.js, world.js and map.js (in the hunks)
  - land.node.mjs (draws, regions, comments)
- **R4:**
  - maidenTalk.js:83
  - rules.js:406
  - main.js @350 comment
  - THEIRS' lines in householdWords.js, commands.js, smoke.mjs and build-guide.py (in the hunks)
  - build-guide.py auto lines 229 and 421

**Keep as history:**
- journey.js:16
- commands.js:1091 and the TP_ALSO aliases
- martiaLand.js:9–10, foregate.js:18, greenery.js:9
- state.js:338/341/346/2633 (migrate)
- main.js:2216/2438
- config.js:9
- realm.js:10 (the owner's own words)
- martia-words.mjs:128/213 (the old-name guard)
- scripts/bench/martia.js:1
- saves.node.mjs:22 and 960–996
- IDEAS.md:477

## 12. Religion (the owner, 2026-12-07: none anywhere)

**Fix:**
- **src/main.js about 1302 (main's 1146):** "a priest from Whitwold Abbey joined your hands" →
  "`${F.father} gave ${F.name} away, and the two of you made your promises in front of everyone.`" (R4)
- **src/state/farming.js:208:** "every rook and pigeon in the parish" → "…for a mile around". (R4)
- **src/ui/wares.js, main's 390:** "with a cross and a wheel pommel" → "a plain guard" (wares hunk). (R4)
- **src/ui/map.js, main's 150:** "named for its old cross and the holly". It is dropped with the Hollin entry
  (@180). (R3)
- **src/scene/world.js @435, THEIRS' comment:** "a wayside cross" → take OURS' "a waystone". (R3)

**Keep:**
- coronation.js sfx.bells(): a sound only.
- grove.js:259 "masses" (of a crown).
- 'temple' in artPoses/paths (anatomy).
- "cross" as a verb or a timber's foot.
- oswin.js:10–11, masters.node.mjs:94–95 RELIGION, land.node.mjs:1161 UNFIT and voices.js:151. These state or
  enforce the rule.
- smoke.mjs:10409 'trade, faith, a crown' (typed into a test whiteboard).
- src/school, src/scene/peaks and src/scene/campus (university teaching, exempt).

**Already handled:** main's Whitwold Abbey in map.js:161–162 and householdWords.js:320 is OURS' "Whitwold Hall" in
the merged tree.

## 13. Risks

- **arts.js** is the largest single risk: 26 hunks, plus a sweep that git did not flag over about 20 functions.
  - Give it to one person, and prove it in node (check 11) before any browser.
- **The spar pins are text pins.** Any reformatting of the createArts or createFoes signature lines, or a third
  `    wear,` line in ascent.js, fails spar.node.mjs. Keep the pinned lines byte-exact.
- **camera.js's turned-room signs:** if citykit's rotation convention is the mirror of the one assumed in §5, the
  camera is boxed into the wrong quarter of a city room. Check 4 corners in node.
- **Main's land bench**, re-based on our side, may need more re-anchoring than listed. Run it with mutants on.
- **The re-pinned martia-land and the re-baselined martia-baseline** are new truths. Read their diffs before you
  accept them: only the city may differ from main, and only main's work may differ from ours.
- **Two families of benches lift main.js text** (villageRooms/homeSight). A wrong name makes a bench silently lift
  nothing or the wrong span.
- **The ring rulings change R37's balance.** The Dragic's mobility was never played against the duelist.
- **The home list and the lazy wife/child rigs:** until homeExtras reads `groups()`, they draw while he is in the city.
  This costs frame time, not correctness.
- **The CLAUDE.md skip-worktree steps.** If they are skipped, the slim stand-in can be committed over the full notes.
- **The real HEAD will have moved.** Hunks may shift or grow. Anything REVIEW changes in a conflicted file must be
  re-read before resolving.
- **CONFIG.shop.items with no seller** (ruling 4) is a hole in the game's economy until it is ruled on.
- **The Lighting Pass inside the city** (grade, halos, contact shade) has never been measured. Run city-weight in Rich
  and in Classic.
