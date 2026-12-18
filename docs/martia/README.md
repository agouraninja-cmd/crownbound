# docs/martia — the record of the Martia build

> This folder is the record of the Martia build, 2026-12-07 … 2026-12-17, kept in the repo (its paths made the
> repo's: see below). The code wins over it, and a later ruling wins over an earlier one. Read first: CLAUDE.md's
> entry "Martia, the City of Knights and Artificers" under Noted decisions.

## The files
- DESIGN.md — the master design (v3): §0 the decisions, §1 the city on its map, §2 who owns what, §3 the contracts,
  §4 the body in the city, §5 gear, §6 what happens in Martia, §7 people, §8 proof, §9 words, §10 the order of work,
  and the owner's request, verbatim.
- RULINGS.md — the lead's forty-eight rulings (R1 … R48), made as the build went; each wins over the design, and a
  later one over an earlier one it touches. R41 … R44 rule the merge with main 6bb20f8 (2026-12-16) and the mend of
  the review's findings on the merged tree; R45 corrects R44; R46 is the ring a third time; R47 the last integration,
  the joined check and these notes; R48 the critic's finds after the joined check: Lady Basilia's chair, the city
  built in short slices, the city's own chunks pinned, and what is left for the owner (2026-12-17).
- FOUNDATION.md — what the six districts were built on, as it stood in the tree after the integration (2026-12-15):
  §0 ids, files and frames … §12 where the built thing differs from the design, §13 what a district must NOT do, §14
  the six districts joined.
- MERGE-PLAN.md — the merge's PLAN: the one plan by which main 6bb20f8 was merged into the Martia branch
  (2026-12-16). Its four resolver sets are called R1 … R4 there (they are NOT rulings); §3 A … H are the rules that
  cut across files, §9 the rulings it asked for (RULINGS R41 made them), §10 the checks after. The merge is done: it
  is history, and where it and the code differ, the code is right.
- briefs/city-shapes.md — the data shapes plan.js, faces.js and city.js agree on.
- briefs/city-plan.md — the brief for src/scene/martia/plan.js: the city's map as pure data.
- briefs/city-faces.md — the brief for src/scene/martia/faces.js: what the city looks like.
- briefs/gear-rules.md — the brief for src/state/gear.js and src/state/martiaState.js: materials, grades, wear, the
  save.
- briefs/people-crowd.md — the brief for src/scene/martia/crowd.js: the walkers as one mesh.
- briefs/DISTRICT-COMMON.md — the common brief of the six district builders (the Strip, the smith, the four
  restaurants, the club, the square, the racecourse): the district's contract, what is each one's own, the rules of
  the house (a flat thing on the ground lies 0.05 above y 0 with `polygonOffset(−2, −2)`: racecourse.js `FLAT_Y`),
  the proofs.

## How the code cites them
- "RULINGS Rn" (also "the lead's ruling Rn", "rulings R3, R5", "docs/martia/RULINGS.md Rn") — RULINGS.md, "## Rn".
- "DESIGN §n", "the master design §n" — DESIGN.md, "## n."; "§0.10" is decision 10 of §0. BUT in main's own files
  (The Four Masters and what came after: src/ascent/, src/scene/masters/, their benches, smoke-ascent.mjs,
  build-guide.py's history) "DESIGN §n" is The Four Masters' own design, which main never kept: not this one. A
  line of a Martia file that came from main keeps main's meaning.
- "FOUNDATION §n" — FOUNDATION.md, "## n.".
- "DISTRICT-COMMON" (the contract of a district or a site, the flat-thing rule) — briefs/DISTRICT-COMMON.md.
- "PLAN §n" in scripts/bench/spar.node.mjs and in RULINGS R41 … R43 — MERGE-PLAN.md, "## n."; "§3 A" is rule A of
  its §3, "§10.14" item 14 of its §10. Beside it there, "R1" … "R4" are the plan's resolver sets, not rulings.
- "docs/martia/briefs/<name>.md" — that brief.
- A builder's name in capitals is the GROUP that built a part, not a paper: ASSEMBLE (src/scene/martia/city.js, the
  city put together: buildMartia, the handle, the read boards' words, the weight table scripts/bench/martia.js
  CITY_VIEWS), PLAN (plan.js; "the merge's PLAN" is the paper above), FACES (faces.js), CITY (the city's owner line),
  ROOMS, FOLK, CROWD, BODY, FIGHT, RULES, LOOKS, LAND, GEAR, and the districts' and menders' groups (CLUB, STRIP,
  SMITH, DINING, SQUARE, RACE, LOAD, WEIGHT, CLUB2, CLUB3, FINAL …). "ASSEMBLE's" means what that group built or wrote
  in its file.
Comments also name working papers of the build that are NOT kept here: WIRING (the wiring commit's notes), COMMON (the
builders' common brief: one task, one owner, scratch and proofs), the other builders' briefs, the maps of the code and
the builders' reports; and, from the merge and the review, the scouts' plans, the merge's reports, the review's
reports and findings, the mend brief and the menders' and checkers' reports and logs. What of them still holds is in
the code, in FOUNDATION and in CLAUDE.md's entry.

## How these copies differ from the build's own
Only in their paths and the header above each: a path into the build's scratch was made the repo's (docs/martia/…),
or, where it named the scratch itself (a work folder, a report, a picture folder, a tool), dropped with its clause or
named in words. Nothing else was changed, and nothing here is kept up to date: when the code moves on, the code is
right.
