> The record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (paths made the repo's: see
> docs/martia/README.md). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

# BRIEF — GEAR · RULES: materials, grades, wear, the save (one builder; GEAR · LOOKS works beside you)

Read the build's common brief (COMMON, not kept in the repo), DESIGN §0.10, §0.15, §0.16, §3 "State", §5 WHOLE (it is your specification, number for
number), §6 "The Smithy" (what the smith's panel will ask of you). Maps (the build's survey of the code, not kept in the repo): gear WHOLE,
economy §2, §3, §12.1, §12.3.

## Yours
`src/state/gear.js` (PURE), `src/state/martiaState.js` (PURE), `src/state/state.js`, `src/state/config.js`,
`src/ui/character.js`, `src/ui/wares.js`, `scripts/bench/gear.node.mjs` (it EXISTS, laid by the settle step and
yours from here: add to it, never start it over).
LOOKS owns `src/player/armor.js`, `playerMesh.js`, `src/scene/horse.js`; FIGHT owns the combat files its brief
names (it CALLS your `blowLanded(target)` / `blowTaken()`); BODY owns main.js. The wiring commit already routes the
hand's damage and the armor share through `gear.js` (identities) — see WIRING.md for the exact call sites and
signatures; keep those signatures, or say loudly what changed.
Who reaches what (RULINGS R4): the smith's two files (`src/martia/smith.js`, `src/ui/smith.js`) import state.js
(your mutators and selectors only) and gear.js directly. Every other district reaches the save through `ctx.state`
alone and may import only the PURE gear.js, handing it `ctx.state.getState()` — so whatever CLUB needs of you (the
ring's counters, `grantWon`) is a pure function of gear.js over a state object. `ctx.state` keeps its 11 members:
add none.

## The job (DESIGN §5, exactly)
1. `gear.js`: `GRADES`; `SLOTS` (sword, mace, armor, barding); ONE `MATERIALS` table (edge / keen / holds; armor
   share; prices sword · armor · barding; mace = sword + 2,500; `grade`; a display `name`; a `color` and a `sheen`
   for LOOKS on each row). `MATERIALS` stays the ARRAY of twelve rows it is; add `materialById(id)` (the row or
   null). Colors by ID, so both of you agree without waiting: `aluminum` 0xc9d0d6, `copper` 0xb87333, `chain`
   0x8d9399, `soft-steel` 0x9aa3ad, `bronze` 0xb08d57, `tempered-steel` 0x6f7f95, `titanium` 0x878c99,
   `tungsten-steel` 0x4b5560, `cobalt-steel` 0x3f5f9e, `star-iron` 0x2b2f3a, `orichalcum` 0xd9a441, `adamant`
   0xd8f0ee. `sheen` is a number 0…1 by grade: basic 0.3 (`chain` 0.1), rare 0.5, scarce 0.7, coveted 0.85,
   legacy 1. The rules, as pure functions over a state object:
   - `handDamage`, `armorShareWith` (=== v5 with no gear), `priceOf(slot, mat)`, `reforgePrice`, `sharpenPrice`
     (15), `mendPrice` (1 coin a 0.01);
   - `canBuy(state, slot, mat)` → `{ ok: true }` or `{ ok: false, why }`, `why` one of `'grade'` (above rare: never
     sold), `'rank'` (the form's gate, with `need` the rank), `'horse'` (barding and no horse), `'coins'` (with
     `have` and `price`), asked in that order (the rank gates of the two forms kept; armor and barding ungated;
     NOTHING above rare ever has a price or passes);
   - `wornGear(state)` → `{ sword?, mace?, armor?, barding? }`, each the MATERIAL ID of the row worn in that slot, a
     slot with nothing worn left out, `{}` for a save with no gear; `gearRows(state)` (for the Character page and
     the smith's panel);
   - the ring's counters, both whole numbers, 0 meaning NEVER: `parryBreakEvery(state)`, with
     `s = edge − 1 + sharp × keen` of the blade in his hand (keen counted 0 where the table has none), is 0 when he
     holds wood, has no row, or `s ≤ 0` (aluminum always; copper and soft steel gone dull), else `round(1 / s)`
     clamped to 4…20; `armorTurnEvery(state)` is 0 with no armor worn, else `round(1 / (share × cond))`, NOT
     clamped (§5 clamps N only);
   - the wear hooks, `blowLanded(target)` / `blowTaken()`, exactly these signatures (R5). FIGHT calls
     `blowLanded(target)` ONLY for a plain swing, or an art whose piece is marked `weapon`, that landed on a hostile
     target — once a swing or art, with `target = { kind: 'rat' | 'foe' | 'spar' }` and nothing else (no `hostile`
     field, no foe object) — and never for an art cast with a focus, a turret, a trap, a zone or a burn (R16). So
     every call wears the blade in his hand (sharp falls 1/holds): do not test the target. `blowTaken()` is called
     once for each blow he takes from the Ascension's foes or in the ring: cond falls 0.02, floor 0.5. The LIVE save
     object is changed on every blow; the hooks' own `save(); emit('gear')` runs at most once a second, and the
     reason MUST be emitted, or the cached `player.attackDamage` / `player.armor` never follow the wear (R3, R12);
   - the WON pieces: the boar → tungsten-steel barding, the club's ladder → cobalt-steel armor, the bandits → the
     chief's tungsten-steel sword. `grantWon(state, which)` with `which` = `'boar' | 'bandits' | 'ladder'` is PURE
     and lives in gear.js: it changes the state object handed in (adds the row with `won: which`, wears it when its
     slot is empty or holds a lower grade, pushes the history line), returns the row, or null when that piece was
     already given (a row with that `won` exists), and never saves. `owedWon(state)` lists the `which` a save has
     earned and not been given: `state.arc?.boar?.done`, `state.arc?.bandits?.done`, and for the ladder
     `state.martia?.club?.beaten` (RULINGS R26 fixes that name: CLUB sets `martiaSave('club').beaten = true` as
     the fifth rung falls). History lines name NO material and use an EXISTING `type` (`'chapter'` for a won
     piece, as `finishTask` does; `'purchase'` for a thing bought): panels.js draws history by type and knows no
     other. A won SWORD also gives him the form: `'sword'` is added to `shop.owned` if absent (as buying one does)
     and the row is worn, but `chest.wielded` is left alone (he takes it up at the chest);
   - for the TEST WORLD (R26), PURE and in gear.js like `grantWon`, over the state handed in, never saving:
     `giveGear(state, slot, mat)` → the row, made and worn as buying leaves it (RULINGS R28: a sword or mace adds
     its form to `shop.owned` and is put in hand, as `buyGear` does) but with no coins taken and no gate asked,
     ANY grade (null for an unknown slot or material, or a material that has no such piece: no chain-mail sword); `setWear(state, slot, { sharp?, cond? })` → the row worn in that
     slot with the numbers given set on it (clamped to their ranges: sharp 0…1, cond 0.5…1), or null when nothing
     is worn there. SMITHY's test command calls them, then `ctx.state.commit('gear')`.
2. `state.js`: the save field `gear: { items: [{ id, slot, mat, sharp?, cond?, won? }], worn: { sword?, mace?, armor?,
   barding? } }` (optional; vetted on load; absent = none); the mutators the smith's panel will call —
   `buyGear(slot, mat)`, `wearGear(id)`, `putByGear(slot)`, `reforge(id, mat)`, `sharpen(slot)`, `mend(slot)` — each
   taking coins through the existing `spendCoins` path (it answers `{ ok: true }` or
   `{ ok: false, why: 'coins', have }`, never a boolean), each answering `{ ok: true, … }` or `{ ok: false, why }`
   with `canBuy`'s codes, each ending `save(); emit('gear')` (RULINGS R3: the reason is exactly `'gear'`; main.js
   and ascent.js already listen for it and re-run `applyPurchases()` / `dress()`); buying a sword or mace follows §5
   "Forms" to the letter (rank gate, `shop.owned`, wears it, puts it in hand).
   state.js binds gear.js's two wear hooks to the live save at load, in the manner of martiaState.js's
   `bindMartiaState` (gear.js exports the binder and is handed the save, `save` and `emit`; R5: it stays pure and
   never imports state.js).
   state.js calls `grantWon` for the boar and the bandits inside `finishTask` (before its `save()`; it then also
   emits `'gear'`) and for every `owedWon` at load. The LADDER's grant at the moment it is beaten is CLUB's call:
   CLUB may not import state.js (R4), so it calls the pure `grantWon(ctx.state.getState(), 'ladder')` and then
   `ctx.state.commit('gear')`, and once more as the city loads while `beaten` is set (R26: it gives one row
   however often it is asked). Say this in your report.
3. `martiaState.js`: check what the wiring commit wrote against §3 "State" (martiaSave, dayCount, purseLeft,
   purseWin, vetMartia, vetSection) and make it right; the purse is 30 a day of WINNINGS, shared by all games,
   exactly as RULINGS R11 says it (the stake comes back by `addCoins`; only the prize above it goes through
   `purseWin`, which pays `min(prize, purseLeft())` and answers what was actually paid, 0 past the purse; a loss
   does not refill it); a mere READ (`purseLeft()`, `dayCount(...).n / .left`) must not write the save (R9b:
   `state.martia` stays untouched until something is actually taken or won; `martiaSave(section)` may make the
   section, being the district's handle for writing).
4. `character.js`: gear rows ONLY when he has gear (a save with none prints byte-for-byte today's page); the armor
   line shows the share with and without the worn piece honestly; barding says plainly it is for show today.
   The two places that print the hand's damage (`w.damage ?? CONFIG.player.attackDamage` and
   `weapon.damage ?? CONFIG.player.attackDamage`) read `handDamage(getState(), <that weapon>)` instead: the same
   number with no gear (===), so the page stays byte-for-byte; with gear, shown to one decimal when it is not
   whole. `src/ui/panels.js` `damageOf` (the chest's rows; not yours) needs the same: write it under "wanted from
   others". The page's FIGURE (`dressStage`) is dressed in his gear by a call LOOKS writes and the integration
   places (R3): leave it as it is.
5. `wares.js`: the peddler's sword and mace are soft steel (their read-more says so in a clause; the peddler's
   prices and rows otherwise untouched). Nothing else is sold anywhere but at the smith.
6. `config.js`: only `CONFIG.martia.purse` and what §5 needs that truly belongs there (prefer gear.js).

## Proof — `scripts/bench/gear.node.mjs` (plain node, `all good: …`, exit 1 on any fault)
(Keep what the file checks today unless your rightful work changes the rule — then change the check and say so —
and add:)
- IDENTITY with ===: for every outfit share and every form, with no gear, `handDamage` and `armorShareWith` return
  v5's own numbers (take them from the same functions v5 used, not from a table you typed);
- the whole §5 table round-trips (prices, shares, edges); mace = sword + 2,500; nothing above rare has a price or
  passes `canBuy`; `canBuy`'s codes in their order; rank gates; barding needs a horse; re-forge
  `max(new − old, 20% of new)`; won pieces cannot be re-forged or sold; every row has its `color` (twelve, all
  different) and its `sheen`; `materialById`; `wornGear`'s shape; `giveGear` gives a piece of any grade free and
  worn (a sword its form and the hand) and refuses what does not exist; `setWear` sets and clamps, null with nothing worn; neither saves;
- wear: sharp falls 1/holds a call of `blowLanded`; cond 0.02 a blow, floor 0.5; a dull soft-steel blade is exactly
  today's blade; the live save changes on every blow, while the save is written and `'gear'` emitted at most once a
  second (count both);
- counters per §5 over every material and sharpness: N clamped 4…20, and 0 (never) for wood, for no row and
  wherever `edge − 1 + sharp × keen ≤ 0`; M = `round(1 / (share × cond))` unclamped, 0 with no armor;
- saves: a save with no gear and with neither the boar's nor the bandits' work done loads, steps and writes
  byte-for-byte as before; a save with one of them done (or with the club's `beaten` set) and no gear is given that
  piece at load, ONCE (load it twice: one row), and nothing else in it changes; a malformed `gear` is vetted to
  none; `grantWon` asked twice gives one row and answers null the second time; a won sword adds the form and leaves
  `chest.wielded`;
- the purse: wins past 30 pay 0; a new day refills; `dayCount`; a read leaves a save with no `martia` without one;
- the sacred rule: a grep over your files for any XP, streak or stamina grant.
Then `node scripts/bench/saves.node.mjs`, and `npm run ascent-check`.
If your rightful work makes a line of ANOTHER owner's bench untrue, change ONLY that line, as little as possible, in
the live tree and list it under "expected changes to existing tests" (R2); never loosen a check to get a pass.
No browser.
