// THE DENTED HELM, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: CLUB (the club builder).
//   node scripts/bench/club.node.mjs [--verbose]     one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), stands the REAL player up
// with src/ascent/ascent.js as main.js does (wear handed in as two counting functions, as spar.node.mjs does),
// makes the glue (src/martia/martia.js initMartia) with a game whose save functions are state.js's OWN
// (spendCoins, addCoins, commitMartia, hasMet, meet, getState) and whose foes and arts are ascent's, and proves the
// site `bar` (src/scene/martia/sites/bar.js) and the district `club` (src/martia/club.js):
//   · THE DATA: every string through checkLine (a line ≤ 118, a reply or a label ≤ 60), the rungs DESIGN §6's, the
//     stakes, the knights' duelists; the sacred rule's grep over the five files;
//   · THE SITE on its own kit: both rooms' audits clean once furnished (stands, budgets), ≤ 110 colliders, the
//     spots, marks and rooms it must write, furnish()/setNight() write nothing; in the real city: the counter and
//     every table stop a walking man, every spot's point and every seat's stand point is clear, the rooms and
//     the ring's zone are told by roomAt where the marks stand (the ring's peace false, the bar's not);
//   · ON FOOT from outside the South Gate (martia-node.mjs's own flood) every spot of the bar room is reached and
//     no spot of the vault; from the vault's stair foot every spot of the vault is reached and nothing outside
//     it (no walk between the two: the stair is a door told by E); ON HORSEBACK (R10's colliders, a circle of
//     the horse's own probe) no spot of either room is reached from the street;
//   · PEOPLE: made one an update once he is near, none far; never more than 8 shown in the bar room (5 by day; the
//     night's 3 drinkers 18:00–02:00, their chairs' 'sit' spots off and none sat on him: R43 5-9) or 6 in the
//     vault (the duelist counted), never both rooms' at once, all hidden beyond 60;
//   · THE GATE by every rank (the levels-short line counted right, the one-level line, the title not yet won),
//     the first pass making him a member (one commit) — a Knight, a Lord and a King each welcomed in their own
//     words (R43 owner-6) — a fade and then the stair foot; the foot back up;
//   · THE BAR: an ale (4 coins, nothing else in the save moves), the reply greyed when he is short, the patrons;
//     every line with a priced reply said `deliberate` (none lit by default: R43 4-2);
//   · THE TABLE: the hush ONCE a day for a Lord and a King, with and without a name, never for a Knight; the
//     gossip by the date (the same date the same lines; a Lord's teased); a toast, the dice (by date), the boast
//     (none, short, a 200-letter deed cut at a word to ≤ 118);
//   · THE DUEL: simulated bouts with the real player and the real duelist — a skilled script beats rung 1, a still
//     man loses 0–3; THE DUEL'S BALANCE (R37: the duelist open from his blow, hit or miss): a masher who only
//     keeps swinging loses or scrapes rungs 2–5 (stepping after it, or rooted where he stands by his own swings,
//     as play roots him), a slow but patient fighter wins rung 1 untouched;
//     parried swings, every Nth one scoring with a blade (gear's N), every Mth blow turned by armor
//     (gear's M); the same chance replays the same bout event for event; the fifth rung's feint; engines refused
//     with the ring's line and nothing spent; a shout scores nothing; THE START (R43 gap1-3): both safe while the
//     screen lifts (the glue's LIFT_AFTER and ui.css's #fade read from their files), the duelist on guard — no
//     step in, no windup, a touch then scores nothing; AN ART PARRIED AS A SWING (R43 gap1-1): no throw from a
//     parried art nor from the later pieces of its cast, a new cast on it stunned scoring; the Spark masher (a
//     wand, rooted) loses or scrapes rungs 2–5; only his PLAIN SWING counts toward the blade's N (a parried spell
//     does not: R43; nor, since R46, a parried art of his blade — the Lunge, Flash Step, Blade Storm, Whirlwind…);
//     HIS BLOW FROM HIS SIDE (R44, the CLUB2 checker): an art of his is judged front or behind from where he stands,
//     not from the point it strikes (a Thorn Spear from under it, Binding Vines' seeds a hair past it or at its back);
//   · THE DUEL BY A HUMAN HAND (R38; PEOPLE): the club's own friendly bouts fought by scripts/bench/duel-hand.mjs
//     (the real player.js by keys, a double tap and F; he sees the duelist 0, 120, 200 or 250 ms late; no block in
//     the game) on every rung over three dates: rungs 1–3 won every time at 250 ms, rung 4 most times, rung 5 at
//     least one bout in three at 200–250 ms; none cut short by the floor; the table printed — his keys taken up
//     when the game gives them back (LIFT_AFTER after the fade), not later;
//   · THE LADDER: once a day; the stake taken before the first blow, at evens through the ONE purse (a part paid,
//     and past the purse the ribbon and the stewards' line); a loss keeps it; the armor granted ONCE with ONE
//     commit('gear'); after a reload the stake back, and the armor handed over when `beaten` and no armor;
//     friendly bouts cost no coins; the stake asked for as the purse stands (as much again; up to what it still
//     holds; the ribbon when it is spent: R43 economy-3); every cut-short path (off the floor, abortAll,
//     mid-fade, a reload with a stake open — and a toast then: R43 4-3) gives the stake back and leaves the try
//     used; abort leaves no timer of the club's;
//   · the knights' show bout (and never under quiet), vet() refusing junk, the test world's row `club`, dispose.
// The save's clock is held at 2026-12-07 13:00 (as the other benches hold it); the city's clock is the game's,
// set by hand. Runs in about ten seconds.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const RealDate = Date;
const HELD = new RealDate(2026, 11, 7, 13, 0, 0).getTime();
globalThis.Date = class extends RealDate {
  constructor(...a) {
    if (a.length) super(...a);
    else super(HELD);
  }
  static now() {
    return HELD;
  }
};
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const T0 = performance.now();
const VERBOSE = process.argv.includes('--verbose');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const note = (...a) => VERBOSE && console.log('  ', ...a);
const js = (v) => JSON.stringify(v);
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const flush = () => new Promise((r) => setImmediate(r));

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const { createKit } = await import('../../src/scene/martia/citykit.js');
const { raiseBar } = await import('../../src/scene/martia/sites/bar.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const MESH = await import('../../src/combat/foeMesh.js');
const { checkLine, stringsIn, lettersOf } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const PATHS = await import('../../src/state/paths.js');
const GEAR = await import('../../src/state/gear.js');
const { todayStr } = await import('../../src/state/dates.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const CLUB = await import('../../src/martia/club.js');
const { DATA } = await import('../../src/martia/data/club.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const PEOPLE = await import('./martia-people.mjs');
const { makeHand, REACTIONS } = await import('./duel-hand.mjs');
const { makeRng } = await import('../../src/scene/meshUtils.js');

const { NUMBERS, RUNGS, KNIGHTS, BAR, GOSSIP, HUSH, TEASE, TABLE, BOAST, CHALLENGE, BOUT, LABELS, COMMAND, ROOMS } = DATA;
const SITE = PLAN.SITES.bar;
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const mapOf = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};

// ================================================================ THE DATA
{
  let read = 0;
  for (const s of stringsIn(DATA)) {
    read++;
    const f = checkLine(s);
    want(f.length === 0, `data/club.js: “${s}”: ${f.join('; ')}`);
  }
  const replies = [
    ...Object.values(BAR.barkeep.replies),
    BAR.doorman.reply,
    ...Object.values(TABLE.replies),
    ...Object.values(CHALLENGE.replies),
    ...Object.values(CHALLENGE.stakeReply),
    ...Object.values(LABELS),
    ...KNIGHTS.map((k) => `${k.short}.`),
  ];
  for (const r of replies) want(checkLine(r, { max: 60 }).length === 0, `the reply or label “${r}” is over 60 letters or breaks the words rule`);
  want(js(NUMBERS.stakes) === js([0, 5, 10, 15]) && NUMBERS.touches === 3 && NUMBERS.price === 4 && NUMBERS.ladderPerDay === 1, `the numbers are ${js(NUMBERS)}`);
  want(NUMBERS.figures.bar === 8 && NUMBERS.figures.vault === 6, `the figure ceilings are ${js(NUMBERS.figures)} (8 in the bar room — 5 by day and the night's 3 drinkers — and 6 in the vault: RULINGS R22, R43 5-9)`);
  want(NUMBERS.drinkers && NUMBERS.drinkers.from >= 17 && NUMBERS.drinkers.from <= 21 && NUMBERS.drinkers.to >= 0 && NUMBERS.drinkers.to <= 3, `the night's drinkers' hours are ${js(NUMBERS.drinkers)} (in the evening, gone in the small hours)`);
  // (RULINGS R43, review owner-6) Garth welcomes each rank in its own words: a Lord or a King is no "A knight!"
  const W = BAR.doorman.welcome;
  want(W && new Set([W.knight, W.lord, W.king]).size === 3 && /knight/i.test(W.knight) && !/knight/i.test(W.lord) && !/knight/i.test(W.king) && /lord/i.test(W.lord) && /majesty|king/i.test(W.king), `Garth's welcomes by rank: ${js(W)}`);
  want(CLUB.welcomeFor?.(2) === W.knight && CLUB.welcomeFor?.(3) === W.lord && CLUB.welcomeFor?.(4) === W.king && CLUB.welcomeFor?.(5) === W.king, 'welcomeFor does not pick each rank its own words');
  // (RULINGS R43, review gap1-1) the ring's words say what it allows: steel and spells, no engines; and that a spell
  // is parried as a blow is; (gap2-2) friendly bouts cost no coins and the words never say they are free of all cost
  want(/steel and spells/i.test(CHALLENGE.rules.join(' ')) && ![BOUT.refusal, ...CHALLENGE.rules].some((l) => /hands and steel/i.test(l)), `the ring's rules do not say what it allows: ${js(CHALLENGE.rules)}`);
  want(CHALLENGE.rules.some((l) => /spell/i.test(l) && /parr/i.test(l)), 'the rules do not say a spell is parried as a blow is');
  // (RULINGS R44 (a)) …and that a blow or spell he parries does nothing to him (no stun: foes.js sparHit)
  want(CHALLENGE.rules.some((l) => /spell/i.test(l) && /parr/i.test(l) && /does nothing/i.test(l)), 'the rules do not say a parried blow or spell does nothing to him');
  // (RULINGS R44 (b)) the ring's refusal (said when it refuses an art) and the rules name EVERY kind of art the ring
  // refuses, as How to Play does (src/ui/rulesCity.js): an ENGINE or a RINGLESS piece of src/combat/arts.js (its two
  // sets read from its source), or a bolt that leaves a zone burning (arts.js isEngine), for every art of paths.js.
  // A new refused art, or a piece added to either set, fails here until both lines (and SAID) name it.
  {
    const src = readFileSync(path.join(ROOT, 'src/combat/arts.js'), 'utf8');
    const setOf = (n) => new Set([...(src.match(new RegExp(`const ${n} = new Set\\(\\[([^\\]]*)\\]`))?.[1] ?? '').matchAll(/'(\w+)'/g)].map((m) => m[1]));
    const ENGINES = setOf('ENGINES');
    const RINGLESS = setOf('RINGLESS');
    const refused = PATHS.ARTS.filter((a) => a.does?.some((p) => ENGINES.has(p.kind) || RINGLESS.has(p.kind) || p.burst?.zone !== undefined));
    // each refused art by the words that name its kind (the words How to Play uses, or the art's own name)
    const SAID = {
      springald: /\bengines?\b/i, snare: /\bsnares?\b/i, caltrops: /\bsnares?\b/i, firepot: /\bfire pots?\b/i, grove: /\bgroves?\b/i,
      doubles: /\bfalse selves\b/i, flight: /\b(flight|flying)\b/i, shadowstep: /\bvanishing\b/i, shapeshift: /\b(new shapes?|changing shape)\b/i,
      dominate: /\bmind\b/i, bodyswitch: /\bbody\b/i,
    };
    const ringRules = CHALLENGE.rules.filter((l) => /engines|false selves|vanishing|changing shape|his mind/i.test(l)).join(' ');
    for (const [what, line] of [['the ring’s refusal', BOUT.refusal], ['the ring’s rules', ringRules]]) {
      const unsaid = refused.filter((a) => !SAID[a.id] || !SAID[a.id].test(line));
      want(ENGINES.size >= 3 && RINGLESS.size >= 6 && refused.length >= 11 && unsaid.length === 0, `${what} does not name every art the ring refuses (${refused.length}: arts.js ENGINES ${[...ENGINES]}, RINGLESS ${[...RINGLESS]}): not ${unsaid.map((a) => `${a.name} (${a.id})`).join(', ')} — “${line}”`);
    }
  }
  // (RULINGS R44 (c)) the smith's word when a blade is asked to be put by (src/martia/data/smith.js why.blade) agrees
  // with the Character page, which lists a blade he owns but does not wear under "Put by" (src/ui/character.js): a
  // blade IS put by — when another of his is worn in its place (state.js putByGear refuses a blade alone, 'blade';
  // wearGear puts the one worn by). It never says a blade is never put by.
  {
    const { DATA: SMITHY } = await import('../../src/martia/data/smith.js');
    const line = SMITHY.told.why.blade;
    const charPage = readFileSync(path.join(ROOT, 'src/ui/character.js'), 'utf8');
    want(/rows\.push\(\['Put by', kept/.test(charPage), 'the Character page no longer lists the gear he does not wear under “Put by” (re-read why.blade against it)');
    want(checkLine(line).length === 0 && /\bput by\b/i.test(line) && /\bwear another\b/i.test(line) && !/\bnever put by\b/i.test(line), `the smith's why.blade says a blade is never put by, or not how it is: “${line}”`);
  }
  const friendlyWords = [CHALLENGE.doneToday, ...CHALLENGE.rules];
  want(friendlyWords.every((l) => !/\bfree\b/i.test(l)) && /no coins/i.test(CHALLENGE.doneToday) && /gear/i.test(CHALLENGE.doneToday) && CHALLENGE.rules.some((l) => /gear/i.test(l) && /parried/i.test(l) && /blade/i.test(l) && /armor/i.test(l)), `the friendly bouts' words: “${CHALLENGE.doneToday}” / ${js(CHALLENGE.rules)} (no coins, but the gear wears: a parried blow dulls the blade, his blows dent the armor)`);
  // (RULINGS R43, review economy-3) the stake's two other asks: the purse spent (a ribbon, no more) and part spent
  want(/ribbon/i.test(CHALLENGE.stakeSpent ?? '') && !/as much again/i.test(CHALLENGE.stakeSpent ?? '') && String(CHALLENGE.stakeShort ?? '').includes('{n}') && /as much again/i.test(CHALLENGE.stake), `the stake's asks: ${js([CHALLENGE.stake, CHALLENGE.stakeShort, CHALLENGE.stakeSpent])}`);
  // DESIGN §6's rungs as a human hand tuned them (RULINGS R38): rung 4's window 0.5 → 0.6, rung 5's windup 0.4 → 0.38
  // and its window 0.4 → 0.6 (THE DUEL BY A HUMAN HAND below, and spar.node.mjs)
  const DESIGN6 = [
    { windup: 0.7, cooldown: 2.0, speed: 4.0, open: 1.0 },
    { windup: 0.6, cooldown: 1.8, speed: 4.3, open: 0.8 },
    { windup: 0.52, cooldown: 1.6, speed: 4.6, open: 0.65 },
    { windup: 0.45, cooldown: 1.4, speed: 4.9, open: 0.6 },
    { windup: 0.38, cooldown: 1.2, speed: 5.2, open: 0.6 },
  ];
  want(js(RUNGS) === js(DESIGN6), `the rungs are not DESIGN §6's as R38 tuned them: ${js(RUNGS)}`);
  want(KNIGHTS.length === 5 && KNIGHTS.every((k, i) => k.look === `duel-${i + 1}` && MESH.DUEL_LOOKS.includes?.(k.look) !== false), `the knights' duelists are ${KNIGHTS.map((k) => k.look)}`);
  want(new Set(KNIGHTS.map((k) => k.post)).size === 5 && KNIGHTS[0].post === 'ring', 'the knights do not each have a post of their own, or Sir Corwin is not by the ring');
  want(GOSSIP.length >= 40 && new Set(GOSSIP).size === GOSSIP.length, `${GOSSIP.length} gossip lines (≥ 40, none twice)`);
  want(TEASE.every((t) => t.named.includes('{name}') && !t.nameless.includes('{')), 'a tease has no {name}, or its nameless form has a fill');
  want(CHALLENGE.rules.some((l) => /shout/i.test(l)), 'the rules do not say a shout scores nothing');
  // the sacred rule over the five files: no XP, streak or stamina moved, nothing of the kind sold
  const files = ['src/scene/martia/sites/bar.js', 'src/martia/club.js', 'src/martia/data/club.js', 'scripts/bench/club.node.mjs', 'scripts/smoke-martia/club.mjs'];
  for (const f of files) {
    let src = '';
    try {
      src = readFileSync(path.join(ROOT, f), 'utf8');
    } catch {
      if (f.startsWith('scripts/smoke-martia')) continue;
    }
    const code = src.replace(/^\s*\/\/.*$/gm, '');
    if (f.startsWith('src/')) {
      want(!/\b(addXp|shareXp|drainStamina|spendStamina|completeDaily|postDaily|streak)\b/.test(code), `${f} touches XP, stamina or a streak`);
      want(!/Math\.random|Date\.now|setTimeout|setInterval|new Date\(\)/.test(code), `${f} draws Math.random, reads Date.now or new Date(), or sets a timer of its own`);
    }
  }
  say(`data: ${read} strings and ${replies.length} replies and labels through checkLine; the rungs DESIGN §6's; ${GOSSIP.length} gossip lines`);
}

// ================================================================ THE SITE, BUILT ON ITS OWN (its kit's stores)
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'bar' });
const raised = raiseBar(kit, PLAN);
const store = kit.store;
const MARKS = ['street', 'barIn', 'bar', 'stairHead', 'up', 'down', 'ringHim', 'ringFoe', 'ringMid'];
{
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  raised.built.furnish();
  raised.built.setNight(1);
  raised.built.setNight(0);
  raised.built.update(1 / 30, toWorld(SITE.room.x0 + 3, SITE.room.z0 + 3));
  want(counts() === before, 'furnish() / setNight() / update() wrote to the kit');
  const audits = { bar: raised.rooms.bar.audit(), vault: raised.rooms.vault.audit() };
  want(audits.bar.length === 0 && audits.vault.length === 0, `the rooms' audits: ${js(audits)}`);
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  want(js(Object.keys(store.marks).sort()) === js([...MARKS].sort()), `the site's marks are ${Object.keys(store.marks)}`);
  const ids = store.spots.map((s) => s.id);
  const need = ['barkeep', 'stairhead', 'patron0', 'patron1', 'patron2', 'stairfoot', 'challenge', 'knight-corwin', 'knight-edric', 'knight-piers', 'knight-roland', 'knight-osric', 'table0', 'table1', 'table2', 'table3'];
  want(need.filter((id) => id !== 'knight-corwin').every((id) => ids.includes(id)), `the site lacks the spots ${need.filter((id) => id !== 'knight-corwin' && !ids.includes(id))}`);
  want(new Set(ids).size === ids.length, 'two spots of the site share an id');
  want(store.spots.every((s) => s.district === 'club'), 'a spot of the site does not name the district club');
  const sits = store.spots.filter((s) => s.kind === 'sit');
  want(sits.filter((s) => s.id.startsWith('bar-seat')).length === 20 && sits.filter((s) => s.id.startsWith('club-seat')).length === 18 && sits.every((s) => s.seat && s.seat.stand), `the chairs: ${sits.filter((s) => s.id.startsWith('bar-seat')).length} in the bar room, ${sits.filter((s) => s.id.startsWith('club-seat')).length} in the vault (20 and 18, each with its seat)`);
  for (const s of store.spots) want(checkLine(s.label, { max: 60 }).length === 0, `the spot ${s.id}'s label “${s.label}”: ${checkLine(s.label, { max: 60 })}`);
  const roomIds = store.rooms.map((r) => r.id).sort();
  want(js(roomIds) === js(['bar-room', 'club-ring', 'club-vault']), `the site's rooms are ${roomIds}`);
  // everything it wrote lies on its ground (the site's rect, the yard included)
  // (but the street mark: the door's outside, on the street — within the glue's margin of 3, LEFT_MARGIN)
  const off = [...store.spots.map(mapOf), ...Object.entries(store.marks).filter(([k]) => k !== 'street').map(([, m]) => mapOf(m))].filter((m) => !inR(SITE, m.mx, m.mz));
  want(off.length === 0, `the site writes outside its ground: ${off.slice(0, 3).map((m) => `(${m.mx.toFixed(1)}, ${m.mz.toFixed(1)})`)}`);
  const street = mapOf(store.marks.street);
  want(inR(SITE, street.mx, street.mz, 1.5) && !inR(SITE, street.mx, street.mz), `the street mark (${street.mx}, ${street.mz}) is not just outside the bar's door`);
  // the places club.js builds at
  const P = store.places;
  want(P.barkeep && P.doorman && P.patronStand && P.patronSeats?.length === 2 && P.knightSeats?.length === 2 && P.knightPosts?.length === 3 && P.show?.length === 2 && P.ring, `places: ${Object.keys(P)}`);
  let tris = 0;
  kit.group.traverse((o) => {
    if (o.isMesh) tris += o.geometry.attributes.position.count / 3;
  });
  say(`site: ${store.colliders.length} colliders, ${store.spots.length} spots (${sits.length} chairs), ${Object.keys(store.marks).length} marks, ${store.rooms.length} rooms; audits clean; ${tris} triangles drawn`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.bar;
want(!!site, 'the real city has no site bar');
const M = site.marks;
const spotOf = (id) => site.spots.find((s) => s.id === id);
const VAULT_SPOT = (s) => s.id === 'stairfoot' || s.id === 'challenge' || s.id.startsWith('knight-') || s.id.startsWith('table') || s.id.startsWith('club-seat');
{
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === store.spots.length && site.spots.length === 53, `the city's site has ${site.spots.length} spots (the site wrote ${store.spots.length}; 53)`);
  const roomOf = (p) => city.roomAt(p.x, terrainHeight(p.x, p.z) + 0.1, p.z);
  for (const [mark, id] of [['barIn', ROOMS.bar], ['bar', ROOMS.bar], ['up', ROOMS.bar], ['down', ROOMS.vault], ['ringHim', ROOMS.ring], ['ringFoe', ROOMS.ring], ['ringMid', ROOMS.ring]]) {
    want(roomOf(M[mark])?.id === id, `the mark ${mark} is in ${roomOf(M[mark])?.id ?? 'no room'}, not ${id}`);
  }
  want(roomOf(M.street) === null, 'the street mark is inside a room');
  want(roomOf(M.ringMid)?.peace === false && roomOf(M.bar)?.peace !== false && roomOf(M.down)?.peace !== false, 'the ring is not the one ground without the peace');
}

// the colliders a man meets, and a horse with him up (R10), bucketed (martia-node.mjs's own way)
const RIDE_BODY = 2.6;
const bucketsOf = (list) => {
  const CELL = 4;
  const b = new Map();
  for (const c of list) {
    let x0, x1, z0, z1;
    if (c.r !== undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else if (c.cos !== undefined) {
      const ex = Math.abs(c.cos) * c.halfX + Math.abs(c.sin) * c.halfZ;
      const ez = Math.abs(c.sin) * c.halfX + Math.abs(c.cos) * c.halfZ;
      [x0, x1, z0, z1] = [c.x - ex, c.x + ex, c.z - ez, c.z + ez];
    } else [x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    if (x1 - x0 > 400 || z1 - z0 > 400) continue;
    for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++) for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) {
      const k = `${i},${j}`;
      (b.get(k) ?? b.set(k, []).get(k)).push(c);
    }
  }
  return (x, z) => b.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
};
const manAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0)));
const horseAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0, RIDE_BODY)).map(({ y0, y1, ...rest }) => rest));
const solidW = (x, z, pad) => solidAt(manAt(x, z), x, z, pad);
const solidM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidW(w.x, w.z, pad);
};
const horseM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(horseAt(w.x, w.z), w.x, w.z, pad);
};

// the counter and the tables stop a walking man; every spot's point and every seat's stand point is clear
{
  const L = raised.layout;
  const middle = (t) => ({ mx: t.seats.reduce((a, s) => a + s.mx, 0) / t.seats.length, mz: t.seats.reduce((a, s) => a + s.mz, 0) / t.seats.length });
  for (const [room, list] of Object.entries(L.tables)) list.forEach((t, i) => want(solidM(middle(t).mx, middle(t).mz, 0.35), `a walking man passes through the ${room} table ${i}`));
  want(solidM(L.counter.front.mx + 1, L.counter.front.mz, 0.35), 'a walking man passes through the counter');
  for (const sp of site.spots) {
    // (a table's spot stands on the table's middle: he is offered it from any chair round it, within its radius)
    if (/^table\d$/.test(sp.id)) want(solidW(sp.x, sp.z, 0.3) && site.spots.filter((c) => c.seat && Math.hypot(c.seat.stand.x - sp.x, c.seat.stand.z - sp.z) < sp.radius - 0.2).length >= 3, `the table spot ${sp.id} is not on a table with chairs within its reach`);
    else want(!solidW(sp.x, sp.z, 0.3), `the spot ${sp.id}'s own point is inside something solid`);
    if (sp.seat) want(!solidW(sp.seat.stand.x, sp.seat.stand.z, 0.3), `the chair ${sp.id}: its stand point is not clear`);
  }
}

// ---------------------------------------------------------------- the floods: on foot and on horseback
{
  const { CITY, GATES } = LAND;
  const APRON = 6;
  const step = 0.35;
  const x0 = CITY.x0 - APRON - 2;
  const z0 = CITY.z0 - APRON - 2;
  const nx = Math.ceil((CITY.x1 - CITY.x0 + 2 * APRON + 4) / step);
  const nz = Math.ceil((CITY.z1 - CITY.z0 + 2 * APRON + 4) / step);
  const at = (i, j) => [x0 + (i + 0.5) * step, z0 + (j + 0.5) * step];
  const cell = (x, z) => [Math.floor((x - x0) / step), Math.floor((z - z0) / step)];
  const aprons = [
    { x0: GATES.south.x - APRON, x1: GATES.south.x + APRON, z0: CITY.z1, z1: CITY.z1 + APRON },
    { x0: GATES.north.x - APRON, x1: GATES.north.x + APRON, z0: CITY.z0 - APRON, z1: CITY.z0 },
  ];
  const inside = (x, z) => (x > CITY.x0 && x < CITY.x1 && z > CITY.z0 && z < CITY.z1) || aprons.some((a) => inR(a, x, z));
  // a flood over the city's grid from a map point, by a test of what is solid; `keep` bounds it further
  function flood(from, solid, keep = () => true) {
    const N = nx * nz;
    const free = new Int8Array(N).fill(-1);
    const isFree = (i, j) => {
      const k = j * nx + i;
      if (free[k] < 0) {
        const [x, z] = at(i, j);
        free[k] = solid(x, z) ? 0 : 1;
      }
      return free[k] === 1;
    };
    const reached = new Uint8Array(N);
    const queue = new Int32Array(N);
    let head = 0;
    let tail = 0;
    const [si, sj] = cell(from.mx, from.mz);
    if (isFree(si, sj)) {
      reached[sj * nx + si] = 1;
      queue[tail++] = sj * nx + si;
    }
    while (head < tail) {
      const k = queue[head++];
      const i = k % nx;
      const j = (k - i) / nx;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di;
        const b = j + dj;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const kk = b * nx + a;
        if (reached[kk] || !isFree(a, b)) continue;
        const [ax, az] = at(a, b);
        if (!inside(ax, az) || !keep(ax, az)) continue;
        reached[kk] = 1;
        queue[tail++] = kk;
      }
    }
    const hits = (mx, mz, r = 0.6) => {
      const [ci, cj] = cell(mx, mz);
      const n = Math.ceil(r / step);
      for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && reached[j * nx + i]) return true;
      return false;
    };
    const cells = [];
    for (let k = 0; k < N; k++) if (reached[k]) cells.push(at(k % nx, (k - (k % nx)) / nx));
    return { hits, count: tail, cells };
  }
  const spotHit = (f, sp) => {
    const m = mapOf(sp);
    return f.hits(m.mx, m.mz, /^table\d$/.test(sp.id) ? sp.radius - 0.4 : Math.min(0.6, sp.radius));
  };
  const barSpots = site.spots.filter((s) => !VAULT_SPOT(s));
  const vaultSpots = site.spots.filter(VAULT_SPOT);
  // ON FOOT from outside the South Gate
  const gate = flood({ mx: GATES.south.x, mz: CITY.z1 + 3 }, (x, z) => solidM(x, z, 0.35));
  const missed = barSpots.filter((s) => !spotHit(gate, s));
  want(missed.length === 0, `on foot from the South Gate the flood does not reach the bar room's spots ${missed.map((s) => s.id)}`);
  const into = vaultSpots.filter((s) => spotHit(gate, s));
  want(into.length === 0, `on foot from the South Gate the flood reaches the vault's spots ${into.map((s) => s.id)} (it has no door)`);
  // ON FOOT from the vault's stair foot: every spot of the vault, nothing outside it
  const V = SITE.vault;
  const down = flood(mapOf(M.down), (x, z) => solidM(x, z, 0.35));
  const vMissed = vaultSpots.filter((s) => !spotHit(down, s));
  want(vMissed.length === 0, `from the stair foot the flood does not reach the vault's spots ${vMissed.map((s) => s.id)}`);
  const out = down.cells.filter(([x, z]) => !inR(V, x, z));
  want(out.length === 0 && down.count > 300, `from the stair foot the flood gets out of the vault (${out.length} cells outside it of ${down.count})`);
  // ON HORSEBACK from the street (the horse's colliders; ONE probe circle of hers, kinder than her three)
  const box = { x0: SITE.x0 - 6, x1: SITE.x1 + 6, z0: SITE.z0 - 6, z1: SITE.z1 + 6 };
  const horse = flood(mapOf(M.street), (x, z) => horseM(x, z, 0.31), (x, z) => inR(box, x, z));
  const ridden = site.spots.filter((s) => spotHit(horse, s));
  want(horse.count > 50 && ridden.length === 0, `on horseback from the street (${horse.count} cells) she reaches the spots ${ridden.map((s) => s.id)}`);
  say(`on foot: the bar room's ${barSpots.length} spots reached from the South Gate, none of the vault's; the vault's ${vaultSpots.length} from its stair foot (${down.count} cells, none outside it); on horseback none of either`);
}

// ================================================================ THE GLUE: THE REAL PLAYER, ASCENT, THE REAL SAVE FUNCTIONS
const st = S.getState();
// (his key listener caught as it is set, for the human hand: R38)
const caught = [];
const addWas = globalThis.addEventListener;
globalThis.addEventListener = (type, fn) => caught.push([type, fn]);
const player = createPlayer(scene, LAYOUT.playerSpawn);
globalThis.addEventListener = addWas;
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const worn = { landed: 0, taken: 0 };
const wear = { blowLanded: () => (worn.landed += 1), blowTaken: () => (worn.taken += 1) };
const seen = { toasts: [], captions: [], said: [], dims: [], commits: [], clash: 0, coin: 0, applause: 0, talkTo: [], added: [], released: 0 };
let camYaw = 0;
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats: createRats(scene),
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {}, snap() {} },
  terrainHeight,
  toast: (text) => seen.toasts.push(text),
  caption: (text) => seen.captions.push(text),
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage() {},
  runTalk: async () => true,
  talkTo: async () => null,
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  hour: () => 13,
  introductions: false,
  wear,
});
const { foes, arts } = ascent;

// THE TALKS: a scripted box — the replies he will choose, in turn (else the first that is not off); every line
// and reply through checkLine as it is said
let picks = [];
let offPicked = 0;
const box = {
  say: async (who, text, o = {}) => {
    const replies = o.replies ?? null;
    const f = checkLine(text);
    want(f.length === 0, `the talk said “${text}”: ${f.join('; ')}`);
    want(typeof who === 'string' && who.length > 0, `a line was said by no one: “${text}”`);
    const rs = replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null;
    for (const r of rs ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `a reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
    seen.said.push({ who, text, replies: rs, deliberate: o.deliberate === true });
    if (!rs) return undefined;
    let i = picks.length ? picks.shift() : rs.findIndex((r) => !r.off);
    if (rs[i]?.off) {
      offPicked += 1;
      i = rs.length - 1;
    }
    return i;
  },
  pause: async () => {},
  wait: async (who, p) => p,
  left: () => false,
};
const runTalk = async (script) => {
  await script(box);
  return true;
};
let clockNow = new RealDate(2026, 5, 3, 20, 0, 0);
let facts = { name: '', doneToday: [] };
const game = {
  scene,
  world,
  player,
  camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
  orbitCam: { getYaw: () => camYaw, snap() {} },
  quiet: false,
  toast: (t) => seen.toasts.push(t),
  caption: (t) => seen.captions.push(t),
  runTalk,
  talkTo: async (npc, script) => (seen.talkTo.push(npc), script()),
  talking: () => false,
  sfx: { clash: () => (seen.clash += 1), coin: () => (seen.coin += 1), applause: () => (seen.applause += 1) },
  foes,
  arts,
  ascent,
  hour: () => 13, // (the SKY's hour, held as the smoke's ?hour=13 holds it: the city's hours are ctx.clock()'s)
  clock: () => clockNow,
  today: () => todayStr(clockNow), // (the city's day: the real date in play, R43; this stood-in game walks its own)
  facts: () => facts,
  openPanel: () => false,
  addCommands: (rows) => seen.added.push(...rows),
  state: {
    spendCoins: S.spendCoins,
    addCoins: S.addCoins,
    commit: (reason) => (seen.commits.push(reason), S.commitMartia(reason)),
    hasMet: S.hasMet,
    meet: S.meet,
    getState: S.getState,
  },
  release() {
    seen.released += 1;
    player.setEnabled(true);
  },
  dim: (on) => seen.dims.push(on),
};
const ROW = DISTRICT_TABLE.find((r) => r.id === 'club');
want(ROW && ROW.site === 'bar' && ROW.create === CLUB.createClub && ROW.commands === CLUB.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { club, bar, createClub, COMMANDS }');
const glue = initMartia(game, { table: [ROW] });
const club = glue.districts.club;
want(!!club && club.id === 'club', 'the glue did not make the district club');
want(['update', 'interact', 'step', 'state', 'abort', 'vet', 'busy', 'dispose', 'command'].every((k) => typeof club[k] === 'function'), 'the district lacks a method of the contract');
want(seen.added.length === 1 && seen.added[0].name === 'club' && seen.added[0].group === 'Martia', `the test world was handed ${seen.added.map((r) => r.name)} (one row: club)`);
const ctx = glue.ctx;
const today = () => todayStr(clockNow);
const sec = () => S.getState().martia?.club ?? {};

// a frame as main.js steps one: his body, ascent, the glue (and a breath for the promises between)
const DT = 1 / 30;
async function run(seconds, each = null) {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    player.update(DT, camYaw, world.colliders);
    ascent.update(DT);
    glue.update(DT);
    if (each?.(i) === false) break;
    await null;
  }
  await flush();
}
const look = (x, z) => {
  const yaw = Math.atan2(x - player.pos.x, z - player.pos.z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
const put = (p) => {
  player.respawn(p.x, p.z);
  player.setEnabled(true);
  if (Number.isFinite(p.facing)) look(p.x + Math.sin(p.facing), p.z + Math.cos(p.facing));
};
const roomHim = () => city.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
// E at a spot: he is stood on its point, the glue's nearest() must offer it, and E hands it on
async function press(id, { stand = true } = {}) {
  const sp = spotOf(id);
  if (stand) put({ x: sp.x, z: sp.z });
  await run(0.1);
  const a = glue.nearest();
  want(a && a.id === id, `standing at the spot ${id}, E would do ${a?.id ?? 'nothing'}`);
  if (!a || a.id !== id) return false;
  const done = glue.interact(a);
  await flush();
  await flush();
  return done;
}
const saidSince = (n) => seen.said.slice(n);
const textsSince = (n) => saidSince(n).map((s) => s.text);
const setRank = (title, levels = null) => {
  st.rank = title;
  const total = levels ?? CONFIG.ranks.find((r) => r.title === title).totalLevels;
  // (spread over the five virtues since The Five Virtues: Mindfulness counts toward a rank like any other)
  const each = Math.floor(total / 5);
  ['ath', 'int', 'wis', 'inf', 'mnd'].forEach((k, i) => (st.stats[k].level = each + (i < total - each * 5 ? 1 : 0)));
};
// the save, field by field: the paths that changed between two copies
const copy = () => JSON.parse(JSON.stringify(S.getState()));
function diff(a, b, at = '', out = []) {
  if (a === b) return out;
  if (a === undefined && b && typeof b === 'object') a = Array.isArray(b) ? [] : {};
  if (b === undefined && a && typeof a === 'object') b = Array.isArray(a) ? [] : {};
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null || Array.isArray(a) !== Array.isArray(b)) {
    out.push(at || '(root)');
    return out;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at ? `${at}.${k}` : k, out);
  return out;
}
const only = (changed, allowed) => changed.filter((p) => !allowed.some((a) => (a instanceof RegExp ? a.test(p) : p === a || p.startsWith(`${a}.`))));
st.coins = 200;
st.stamina.current = 100;
setRank('Knight');

// ================================================================ PEOPLE: made near, shown nearest first, one room's at a time
{
  put(LAYOUT.playerSpawn);
  await run(0.5);
  want(club.state().made === 0, `far from the bar ${club.state().made} of its people were made`);
  let worst = { bar: 0, vault: 0, both: 0 };
  const watch = () => {
    const s = club.state().shown;
    worst.bar = Math.max(worst.bar, s.bar);
    worst.vault = Math.max(worst.vault, s.vault);
    if (s.bar > 0 && s.vault > 0) worst.both += 1;
  };
  put(M.street);
  await run(1, watch);
  want(club.state().made === 13, `by the door ${club.state().made} people were made (13: one an update — the night's three drinkers too)`);
  for (const m of ['barIn', 'bar', 'up', 'stairHead']) {
    put(M[m]);
    await run(0.5, watch);
    want(club.state().shown.bar >= 3 && club.state().shown.vault === 0, `at the mark ${m} the shown are ${js(club.state().shown)}`);
  }
  ctx.moveTo(M.down);
  await run(0.5, watch);
  want(club.state().shown.vault >= 4 && club.state().shown.bar === 0, `at the stair foot the shown are ${js(club.state().shown)}`);
  for (const id of ['table0', 'table3', 'challenge']) {
    put(spotOf(id));
    await run(0.4, watch);
  }
  want(worst.bar <= 8 && worst.vault <= 6 && worst.both === 0, `the most shown: ${js(worst)} (≤ 8 in the bar room at night, ≤ 6 in the vault, never both)`);
  // THE NIGHT'S DRINKERS (RULINGS R43, review 5-9): three more in the bar room from NUMBERS.drinkers.from, seated at
  // their chairs (those chairs' 'sit' spots off while they sit there), none by day; never more than 8 shown there
  const drinkerSeats = site.places.drinkerSeats ?? [];
  want(drinkerSeats.length === 3, `the bar site hands ${drinkerSeats.length} drinkers' seats (3)`);
  const near = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) < 0.05;
  const chairs = site.spots.filter((x) => x.kind === 'sit' && drinkerSeats.some((d) => near(d, x.seat)));
  want(chairs.length === 3 && chairs.every((x) => x.id.startsWith('bar-seat')), `the drinkers' chairs are the bar room's ${chairs.map((x) => x.id)} (3 'bar-seat' spots)`);
  const drinkersShown = () => club.state().drinkers ?? -1;
  const atHour = async (h) => {
    clockNow = new RealDate(2026, 5, 3, h, 20, 0);
    put(M.bar);
    await run(0.5, watch);
    return { shown: club.state().shown.bar, drinkers: drinkersShown(), off: chairs.filter((x) => x.off).length };
  };
  const nightAt = await atHour(20);
  want(nightAt.drinkers === 3 && nightAt.shown === 8 && nightAt.off === 3, `at 20:20 in the bar: ${js(nightAt)} (8 shown, the 3 drinkers among them, their 3 chairs off)`);
  const lateAt = await atHour(1);
  want(lateAt.drinkers === 3 && lateAt.shown === 8, `at 01:20 in the bar: ${js(lateAt)} (the drinkers still in)`);
  for (const h of [3, 9, 13, 17]) {
    const dayAt = await atHour(h);
    want(dayAt.drinkers === 0 && dayAt.shown === 5 && dayAt.off === 0, `at ${h}:20 in the bar: ${js(dayAt)} (5 shown, no drinker, their chairs free)`);
  }
  // he sits in a drinker's chair by day and stays into the night: no drinker sits on him
  clockNow = new RealDate(2026, 5, 3, 17, 50, 0);
  if (chairs.length) await press(chairs[0].id);
  want(chairs.length && ctx.seated() === chairs[0].seat, `he did not sit in the drinker's chair ${chairs[0]?.id} by day`);
  clockNow = new RealDate(2026, 5, 3, 19, 0, 0);
  await run(0.5, watch);
  want(drinkersShown() === 2 && club.state().shown.bar === 7, `seated in a drinker's chair at night: ${drinkersShown()} drinkers and ${club.state().shown.bar} shown (2 and 7: his chair's drinker stays away)`);
  player.leaveDesk?.();
  await run(0.5, watch);
  want(ctx.seated() === null && drinkersShown() === 3, `stood up at night: seated ${!!ctx.seated()}, ${drinkersShown()} drinkers`);
  clockNow = new RealDate(2026, 5, 3, 20, 0, 0);
  want(worst.bar <= 8 && worst.both === 0, `the most shown in the bar room: ${worst.bar} (≤ 8)`);
  put(LAYOUT.playerSpawn);
  await run(0.3);
  want(club.state().shown.bar === 0 && club.state().shown.vault === 0, `far away ${js(club.state().shown)} are still shown`);
  say(`people: made one an update once he is near (13), at most ${worst.bar} shown in the bar room (5 by day, 8 with the night's drinkers, 18:00–02:00) and ${worst.vault} in the vault, never both; a drinker's chair off while he sits there, and never sat on him`);
}

// ================================================================ THE GATE, by every rank
{
  const cases = [
    { rank: 'Peasant', levels: 8, line: BAR.doorman.short.replace('{n}', '18') }, // (a Knight is 26 levels since The Five Virtues)
    { rank: 'Squire', levels: 25, line: BAR.doorman.shortOne },
    { rank: 'Squire', levels: 30, line: BAR.doorman.unsworn },
  ];
  for (const c of cases) {
    setRank(c.rank, c.levels);
    const n = seen.said.length;
    await press('stairhead');
    await run(1.5);
    const t = textsSince(n);
    want(t[0] === BAR.doorman.hello && t[1] === c.line, `a ${c.rank} of ${c.levels} levels was told ${js(t)}`);
    want(roomHim() === ROOMS.bar && !sec().member, `a ${c.rank} of ${c.levels} levels went down, or was made a member`);
    want(S.hasMet(BAR.doorman.meet), 'the doorman was not met');
  }
  setRank('Knight');
  const before = copy();
  const c0 = seen.commits.length;
  const d0 = seen.dims.length;
  const n = seen.said.length;
  await press('stairhead');
  await run(1.3);
  const t = textsSince(n);
  want(t[0] === BAR.doorman.welcome.knight && t[1] === BAR.doorman.welcome2, `a Knight was told ${js(t)}`);
  want(sec().member === true && js(seen.commits.slice(c0)) === js(['martia']), `a Knight's first pass: member ${sec().member}, commits ${js(seen.commits.slice(c0))}`);
  want(roomHim() === ROOMS.vault && Math.hypot(player.pos.x - M.down.x, player.pos.z - M.down.z) < 0.05 && seen.dims.slice(d0).includes(true), `a Knight was not taken down in the dark (in ${roomHim()})`);
  want(only(diff(before, copy()), ['martia.club']).length === 0, `the first pass changed ${only(diff(before, copy()), ['martia.club'])}`);
  // up, and down again as a member: no talk
  await press('stairfoot');
  await run(1.3);
  want(roomHim() === ROOMS.bar && Math.hypot(player.pos.x - M.up.x, player.pos.z - M.up.z) < 0.05, `the stair foot did not take him up (in ${roomHim()})`);
  const n2 = seen.said.length;
  await press('stairhead');
  await run(1.3);
  want(seen.said.length === n2 && roomHim() === ROOMS.vault, 'a member was talked to at the door, or not taken down');
  want(club.state().timers === 0 && !club.state().trip, 'a timer or a trip is left after the stair');
  // a Lord's first pass and a King's: each welcomed in its own rank's words (RULINGS R43, review owner-6)
  for (const [rank, line] of [['Lord', BAR.doorman.welcome.lord], ['King', BAR.doorman.welcome.king]]) {
    ctx.moveTo(M.up);
    await run(0.3);
    delete sec().member;
    setRank(rank);
    const k = seen.said.length;
    await press('stairhead');
    await run(1.3);
    const heard = textsSince(k);
    want(heard[0] === line && heard[1] === BAR.doorman.welcome2 && !/knight/i.test(heard[0]) && sec().member === true && roomHim() === ROOMS.vault, `a ${rank}'s first pass: told ${js(heard)}, member ${sec().member}, in ${roomHim()}`);
  }
  setRank('Knight');
  say('the gate: a Peasant told the levels he lacks, a Squire one short, a Squire with the levels and not the title, a Knight made a member once and taken down, a Lord and a King each welcomed in their own words; the stair both ways');
}

// ================================================================ THE BAR: an ale, the reply greyed when short, the patrons
{
  ctx.moveTo(M.up);
  await run(0.3);
  st.coins = 50;
  let before = copy();
  picks = [0];
  let n = seen.said.length;
  await press('barkeep');
  want(textsSince(n).join('|') === [BAR.barkeep.hello, BAR.barkeep.ale].join('|') && st.coins === 46, `an ale: ${js(textsSince(n))}, coins ${st.coins}`);
  // (RULINGS R43, review 4-2) the priced replies are never lit by default: a quick E buys nothing
  want(saidSince(n)[0].deliberate === true && saidSince(n)[0].replies.some((r) => r.price > 0), `Alys's priced replies were not said deliberate: ${js(saidSince(n)[0])}`);
  const changed = only(diff(before, copy()), ['coins', /^met/, /^people/]);
  want(changed.length === 0, `an ale changed ${changed}`);
  st.coins = 3;
  n = seen.said.length;
  await press('barkeep');
  const s = saidSince(n);
  want(s[0].replies[0].off === true && s[0].replies[1].off === true && s[1].text === BAR.barkeep.bye && st.coins === 3, `short of coins: ${js(s)}`);
  st.coins = 200;
  for (const [i, P] of BAR.patrons.entries()) {
    const heard = [];
    for (let k = 0; k < 2; k++) {
      n = seen.said.length;
      await press(`patron${i}`);
      heard.push(...textsSince(n));
    }
    want(heard.length === 2 && heard.every((l) => P.lines.includes(l)) && heard[0] !== heard[1], `${P.name} said ${js(heard)}`);
  }
  say('the bar: an ale for 4 coins and nothing else moved; greyed when short; the patrons in turn');
}

// ================================================================ THE TABLE: the hush, the gossip, a toast, the dice, the boast
{
  ctx.moveTo(M.down);
  await run(0.3);
  const D = (k) => new RealDate(2026, 5, 3 + k, 20, 0, 0);
  // the gossip by the date
  const g1 = CLUB.gossipFor('2026-06-03');
  want(js(g1) === js(CLUB.gossipFor('2026-06-03')) && js(g1) !== js(CLUB.gossipFor('2026-06-04')) && g1.length === NUMBERS.gossipPerDay && g1.every((l) => GOSSIP.includes(l.text)), 'the gossip is not the same on one date and another on the next');
  const lordly = CLUB.gossipFor('2026-06-03', { lordly: true, name: 'Wat' });
  want(lordly.filter((l) => l.tease).length === 2 && lordly.filter((l) => l.tease).every((l) => l.text.includes('Wat')) && CLUB.gossipFor('2026-06-03', { lordly: true }).filter((l) => l.tease).every((l) => TEASE.some((t) => t.nameless === l.text)), 'a Lord is not teased twice, by name or without one');
  // sit at a chair of the club: the table talks a moment later
  const sitAt = async (id, pickList = [4]) => {
    picks = [...pickList];
    const n = seen.said.length;
    await press(id);
    want(ctx.seated() === spotOf(id).seat, `he did not sit at ${id}`);
    await run(1);
    return n;
  };
  const standUp = async () => {
    player.leaveDesk?.();
    await run(0.2);
    want(ctx.seated() === null && club.state().timers === 0, 'he did not stand, or a timer is left');
  };
  // a Knight: no hush, one line of gossip, the menu
  clockNow = D(0);
  facts = { name: 'Wat', doneToday: [] };
  setRank('Knight');
  let n = await sitAt('club-seat-0');
  let t = textsSince(n);
  want(t[0] === CLUB.gossipFor(today())[0].text && t[1] === TABLE.open && !t.some((l) => Object.values(HUSH).includes(l)), `a Knight sat and heard ${js(t)}`);
  await standUp();
  // a Lord with a name: hushed once, the second sitting not
  setRank('Lord');
  n = await sitAt('club-seat-1');
  t = textsSince(n);
  want(t[0] === HUSH.lord && t[1] === HUSH.known.replace('{name}', 'Wat') && sec().hushed === today(), `a Lord sat and heard ${js(t)}`);
  await standUp();
  n = await sitAt('club-seat-2');
  want(!textsSince(n).includes(HUSH.lord), 'a Lord was hushed twice in a day');
  await standUp();
  // a King without a name, the next day
  clockNow = D(1);
  setRank('King');
  facts = { name: '', doneToday: [] };
  n = await sitAt('club-seat-3');
  t = textsSince(n);
  want(t[0] === HUSH.king && t[1] === HUSH.knownNameless, `a nameless King sat and heard ${js(t)}`);
  // still seated: E at the table — the news, a toast, the dice, the boast
  const atTable = async (pick) => {
    picks = [pick];
    const n0 = seen.said.length;
    const a = glue.nearest();
    want(a && /^table\d$/.test(a.id), `seated, E would do ${a?.id}`);
    glue.interact(a);
    await flush();
    await flush();
    return saidSince(n0);
  };
  let s = await atTable(1);
  want(s[1].who === TABLE.who.you && s[2].who === TABLE.who.room, `a toast: ${js(s)}`);
  s = await atTable(2);
  want(s[1].text === CLUB.diceFor(today(), 0).text, `the dice: ${js(s)} (${CLUB.diceFor(today(), 0).text})`);
  s = await atTable(3);
  want(s[1].text === BOAST.none, `a boast with no deed: ${js(s)}`);
  facts = { name: 'Wat', doneToday: ['Ran to the mill and back'] };
  s = await atTable(3);
  want(s[1].text === 'A toast to Wat! Done today: “Ran to the mill and back”.' && s[2].text === BOAST.answer, `a boast of a short deed: ${js(s)}`);
  const long = 'Walked the whole east road from the village gate to the market and carried the miller’s sacks up the hill for him, then mended the fence by the barn, swept the yard, and still ran a mile.';
  want(long.length >= 180, 'the long deed is not long');
  facts = { name: 'Wat', doneToday: [long] };
  s = await atTable(3);
  want(s[1].text.endsWith('...”.') && lettersOf(s[1].text) <= 118 && checkLine(s[1].text).length === 0, `a boast of a long deed: ${s[1].text} (${lettersOf(s[1].text)} letters)`);
  facts = { name: '', doneToday: [long] };
  s = await atTable(3);
  want(s[1].text.startsWith(BOAST.nameless.split('{')[0]) && lettersOf(s[1].text) <= 118, `a nameless boast: ${s[1].text}`);
  for (const deed of ['x'.repeat(200), 'Short.', 'One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty']) {
    for (const name of ['', 'Wat', 'Bartholomew Longname']) want(lettersOf(CLUB.boastLine(name, deed)) <= 118, `boastLine(${name}, ${deed.slice(0, 12)}…) is ${lettersOf(CLUB.boastLine(name, deed))} letters`);
  }
  s = await atTable(0);
  want(CLUB.gossipFor(today(), { lordly: true }).some((l) => l.text === s[1].text), `the news at the table: ${js(s)}`);
  await standUp();
  // a knight's own talk: his line, then the news
  picks = [0];
  n = seen.said.length;
  await press('knight-edric');
  t = textsSince(n);
  want(KNIGHTS[1].lines.includes(t[0]) && t.length === 2, `Sir Merrick said ${js(t)}`);
  setRank('Knight');
  facts = { name: 'Wat', doneToday: [] };
  say('the table: the hush once a day for a Lord and a King (named and not), never a Knight; the gossip by date; a toast, the dice, the boast cut to 118');
}

// ================================================================ THE HOUR (RULINGS R38): a whole day of the club's talks
{
  const unplaced = PEOPLE.hourFaults(DATA, 'club');
  want(unplaced.length === 0, `the club's lines that know the hour: ${unplaced.slice(0, 3).join(' · ')}`);
  const out = [];
  let said = 0;
  st.coins = 200;
  for (const h of PEOPLE.DAY) {
    clockNow = new RealDate(2026, 5, 3, h, 20, 0);
    let n = seen.said.length;
    ctx.moveTo(M.up);
    await run(0.3);
    picks = [0];
    await press('barkeep');
    for (const i of BAR.patrons.keys()) await press(`patron${i}`);
    ctx.moveTo(M.down);
    await run(0.3);
    picks = [4];
    await press('club-seat-0');
    await run(1);
    player.leaveDesk?.();
    await run(0.2);
    picks = [0];
    await press('knight-edric');
    const t = textsSince(n);
    said += t.length;
    for (const x of PEOPLE.outOfHours(t, h)) out.push(`${h}:20: “${x}”`);
  }
  want(out.length === 0 && said >= 24 * 6, `over a day ${said} lines said; out of their hours: ${out.slice(0, 4).join(' · ')}`);
  clockNow = new RealDate(2026, 5, 3, 20, 0, 0);
  await run(0.2);
  say(`the hour: ${said} lines of the bar, the patrons, the table and a knight over a whole day (each hour at :20), none out of its hours (the club's time words are all habits: data/hours.js)`);
}

// ================================================================ THE DUEL: the real player against the real duelist
const duelist = () => foes.list.find((f) => f.band === 'duel') ?? null;
const ROWC = CLUB.COMMANDS[0];
const command = (...args) => ROWC.run(args.map(String), { martia: glue }, { fail: (line) => { throw new Error(line); } });
const RING = { x: M.ringMid.x, z: M.ringMid.z };
// a man's ways in the ring, one frame at a time:
//   skilled  out of its reach while it winds up and strikes; in, and a swing, while it is open
//   still    never moves, never swings
//   swinger  in at arm's length and swinging as fast as he can, open or not (the MASHER of R37)
//   slow     as skilled, but a third of a second late into each opening (R37: rung 1 stays a gentle first step)
//   rooted   the masher as play makes him: never steps (each swing roots his feet: player.js), turns to it and
//            swings as fast as a swing allows, open or not (the join's check: his parried blows must not push it
//            out of its own reach as it winds up — a parried blow is no blow)
// A swing is paced as player.js paces one (F starts it; it lands at 0.55 of attackDuration; the next may start
// when it is over): main.js's onAttackSwing → ascent.swing() is called then.
const SWING = CONFIG.player.attackDuration;
const SPRINT = CONFIG.player.walkSpeed * CONFIG.player.sprintMult;
function fighter(way) {
  let t = 0;
  let pressed = -Infinity;
  let landed = true;
  let openedAt = null; // (the slow man's: when the window he waits on opened)
  return () => {
    t += DT;
    if (!landed && t - pressed >= SWING * 0.55) {
      landed = true;
      ascent.swing();
    }
    const f = duelist();
    const b = club.state().bout;
    if (!f || !b || b.phase !== 'on' || way === 'still') return;
    const dx = player.pos.x - f.x;
    const dz = player.pos.z - f.z;
    const d = Math.hypot(dx, dz) || 1;
    const open = f.openLeft > 0; // (R37: open from its blow, hit or miss, for its rung's `open`)
    if (open && openedAt === null) openedAt = t;
    if (!open) openedAt = null;
    const busy = f.state === 'windup' || f.state === 'strike' || f.state === 'charge';
    // (skilled: close enough to draw its blow; from its windup to its blow just out of its reach (body.reach 1.45
    // + his 0.35 + 0.35 = 2.15), which is still within his own (attackRange 1.9 + its radius); a swing as it opens)
    let to = way === 'swinger' ? 1.3 : busy || open ? 2.22 : 1.55;
    // to the nearest point that far from it inside the ring, at no more than a sprint (walkSpeed × sprintMult)
    if (way === 'rooted') to = Math.hypot(player.pos.x - f.x, player.pos.z - f.z); // (he stays where he stands)
    let best = null;
    let bestD = Infinity;
    for (let k = 0; k < 48; k++) {
      const a = (k / 48) * Math.PI * 2;
      const x = f.x + Math.sin(a) * to;
      const z = f.z + Math.cos(a) * to;
      if (Math.hypot(x - RING.x, z - RING.z) > 4.2) continue;
      const dd = Math.hypot(x - player.pos.x, z - player.pos.z);
      if (dd < bestD) {
        bestD = dd;
        best = [x, z];
      }
    }
    if (best) {
      const most = SPRINT * DT;
      const k = bestD > most ? most / bestD : 1;
      player.pos.x += (best[0] - player.pos.x) * k;
      player.pos.z += (best[1] - player.pos.z) * k;
    }
    look(f.x, f.z);
    const late = way === 'slow' ? 0.33 : 0;
    if ((way === 'rooted' || ((way === 'swinger' || (open && t - openedAt >= late - 1e-9)) && Math.hypot(player.pos.x - f.x, player.pos.z - f.z) < 2.27)) && t - pressed >= SWING) {
      pressed = t;
      landed = false;
    }
  };
}
// a bout already asked for: stepped from the fade to its end (or `max` seconds) → the club's summary of it
async function fight(way, max = 150, watch = null) {
  let began = false;
  const each = fighter(way);
  await run(max, () => {
    const b = club.state().bout;
    if (b?.phase === 'on') began = true;
    if (began && !b) return false;
    each();
    watch?.();
    return undefined;
  });
  await run(0.1);
  return club.state().last;
}
// wait for a bout asked for to be on (past its fade)
async function untilOn(max = 3) {
  await run(max, () => (club.state().bout?.phase === 'on' ? false : undefined));
  return club.state().bout?.phase === 'on';
}
// his training as the bench sets it (state.js `training` since the Five Paths: v5's one `path` is gone): under the
// master whose own path is `title`, these arts learned (none on a key: the bench hands arts.cast the art)
const setTraining = (title, learned = {}) => {
  if (title) st.training = { mentor: Object.keys(CONFIG.masters).find((m) => CONFIG.masters[m].path === title), since: 'x', title, learned, keys: [null, null, null, null, null, null] };
  else delete st.training;
  S.commit('training');
};
const trainingWas = st.training ? JSON.parse(JSON.stringify(st.training)) : null;
const evs = (L) => L.events.map((e) => e[1]).filter((e) => !e.endsWith('-safe'));
let figuresWorst = 0;

// the screen's lift after a fade, as the game times it: the glue holds the dark LIFT_AFTER seconds after the last fade
// with his keys taken (src/martia/martia.js), then the dark fades up over ui.css's #fade transition
const LIFT = Number(/const LIFT_AFTER = ([\d.]+)/.exec(readFileSync(path.join(ROOT, 'src/martia/martia.js'), 'utf8'))?.[1]);
const FADE_UP = Number(/#fade\s*\{[^}]*transition:\s*opacity\s+([\d.]+)s/.exec(readFileSync(path.join(ROOT, 'src/ui/ui.css'), 'utf8'))?.[1]);
want(LIFT > 0 && LIFT < 1 && FADE_UP > 0 && FADE_UP < 2, `the lift could not be read: held ${LIFT} s, faded up over ${FADE_UP} s`);

// ---------------------------------------------------------------- the bout's start: both safe while the screen lifts
// (RULINGS R43, review gap1-3) the bout begins in the dark: his keys come back LIFT seconds later and the screen is
// clear LIFT + FADE_UP seconds later. Until then both are untouchable and the duelist stands on guard, facing him:
// it takes no step toward him and winds up no blow, and a touch scores nothing.
{
  ctx.moveTo(M.down);
  await run(0.3);
  const clear = LIFT + FADE_UP;
  const starts = [];
  for (const r of [1, 5]) {
    command('duel', r);
    want(await untilOn(), `a friendly bout at rung ${r} did not begin`);
    const b0 = club.state().bout;
    const f = duelist();
    const d0 = Math.hypot(player.pos.x - f.x, player.pos.z - f.z);
    let nearest = d0;
    let busy = 0;
    let tried = false;
    let t = 0;
    await run(clear, () => {
      t += DT;
      const g = duelist();
      if (!g) return;
      nearest = Math.min(nearest, Math.hypot(player.pos.x - g.x, player.pos.z - g.z));
      if (g.state === 'windup' || g.state === 'strike' || g.state === 'charge') busy += 1;
      // a touch on it as the screen lifts (the spar hook as foes.js calls it: open, from its front)
      if (!tried && t >= LIFT + 0.05) {
        tried = true;
        g.target.spar.onHit({ open: true, fromBehind: false, stunned: false, art: null });
      }
    });
    const b1 = club.state().bout;
    starts.push(`rung ${r}: safe ${b0.safe} s, ${d0.toFixed(2)} → nearest ${nearest.toFixed(2)}, ${busy} busy frames, ${b1?.me ?? '?'} touches`);
    want(b0.safe >= clear, `rung ${r}: the bout began with ${b0.safe} s safe, not the ${clear} s the screen takes to lift`);
    want(busy === 0 && nearest >= d0 - 0.05, `rung ${r}: while the screen lifted the duelist closed ${(d0 - nearest).toFixed(2)} and wound up ${busy} frames`);
    want(b1 && b1.me === 0 && b1.foe === 0 && b1.phase === 'on', `rung ${r}: a touch as the screen lifted scored (${js(b1)})`);
    club.abort('bench');
    await run(0.2);
    want(club.state().last.events.some((e) => e[1] === 'hit-safe') && !club.state().last.events.some((e) => /^(me|foe):/.test(e[1])), `rung ${r}: the touch as the screen lifted was not taken as safe: ${js(club.state().last.events)}`);
  }
  say(`the start: both safe while the screen lifts (${LIFT} s held dark, then ${FADE_UP} s up): ${starts.join('; ')}`);
}

// ---------------------------------------------------------------- an art is parried as a swing is (R43, gap1-1)
// foes.js sparHit: an art it parries (from its front, neither open nor stunned) throws it back no more than a parried
// swing does, and nor does any later piece of that same cast (its token); and (RULINGS R44 (a)) a parried art does
// NOTHING else to it either: no stun (Force Push, a stone of the Unseen Hand), no slow (Frost Shard), so a Spark after
// them is parried too. A Shout (no damage, no knock of its own) moves it not at all, from the front or behind, as it
// moves no militiaman on the road. A stun that LANDED still opens it (DESIGN §6: stunned counts as open): an art that
// scores in its opening stuns it, and a new cast while it reels scores. And a wizard who never moves and throws Spark
// whenever he may (F with a wand in hand) loses or scrapes rungs 2–5, as the plain masher does (R37) — and so does
// one who casts whichever STUNNING art is ready (Force Push, Chain Lightning, Tempest, Frost Shard, Wild Bolt), else
// the Spark: the CLUB checker's masher that won rungs 1–3 outright through parried stuns (R44 (a)).
{
  ctx.moveTo(M.down);
  await run(0.3);
  player.ghost = true; // (its blows land on nothing: only his are tried)
  command('duel', 1);
  want(await untilOn(), 'a friendly bout at rung 1 did not begin');
  await run(NUMBERS.untouchable + 0.2); // (past the start's guard)
  const f = duelist();
  const tok = (id) => ({ art: id ? PATHS.artById(id) : null, focus: false, worn: false });
  const front = () => ({ x: f.x + Math.sin(f.facing) * 1.5, z: f.z + Math.cos(f.facing) * 1.5 });
  const behind = () => ({ x: f.x - Math.sin(f.facing) * 1.5, z: f.z - Math.cos(f.facing) * 1.5 });
  const blowAt = (damage, fx, t, from = front) => {
    f.kbX = 0;
    f.kbZ = 0;
    const p = from();
    const landed = f.target.hit(damage, p.x, p.z, fx, t);
    return { landed, kb: Math.hypot(f.kbX, f.kbZ), stun: f.stun, slow: f.slowT };
  };
  f.openLeft = 0;
  f.stun = 0;
  f.slowT = 0;
  f.slowK = 1;
  f.guardLeft = 0;
  // (each art's fx as paths.js gives it)
  const swing = blowAt(1, { knock: 3 }, tok(null));
  const grasp = tok('grasp'); // (three stones a cast, each knock 4 and stun 0.4)
  const first = blowAt(3.2, { knock: 4, stun: 0.4 }, grasp);
  const second = blowAt(3.2, { knock: 4, stun: 0.4 }, grasp); // (the next stone of the same cast)
  const push = blowAt(2.5, { knock: 9, stun: 1 }, tok('push')); // (Force Push: thrown back and stunned, were it to land)
  const frost = blowAt(3.5, { slow: { k: 0.5, t: 4 } }, tok('frost')); // (Frost Shard: slowed 4 s, were it to land)
  const spark = blowAt(2.2, {}, tok('spark')); // (a new cast after all of them: it is not stunned, so it is parried too)
  const shout = blowAt(0, { fear: 4.5 }, tok('shout')); // (the Commanding Shout: no damage, no knock of its own)
  const shoutBack = blowAt(0, { fear: 4.5 }, tok('shout'), behind);
  const b = club.state().bout;
  // a stun that LANDS still opens it: struck in its opening, a stone scores and stuns it (the bench's own long stun,
  // so that it outlasts the guard the touch brings); once the guard is over, a new cast while it reels scores
  f.openLeft = 1;
  const landed = blowAt(3.2, { knock: 4, stun: 3 }, tok('grasp'));
  const b1 = club.state().bout;
  await run(NUMBERS.untouchable + 0.1);
  const reeling = f.stun;
  const sparkReel = blowAt(2.2, {}, tok('spark'));
  const b2 = club.state().bout;
  want(swing.landed && swing.kb === 0, `a parried swing threw it ${swing.kb}`);
  want(first.landed && first.kb === 0 && first.stun === 0, `a parried art threw it ${first.kb.toFixed(2)} or stunned it (${first.stun}): R44, a parried art does nothing`);
  want(second.landed && second.kb === 0 && second.stun === 0, `the next stone of a parried cast threw it ${second.kb.toFixed(2)} or stunned it (${second.stun})`);
  want(push.landed && push.kb === 0 && push.stun === 0, `a parried Force Push threw it ${push.kb.toFixed(2)} or stunned it (${push.stun})`);
  want(frost.landed && frost.kb === 0 && frost.slow === 0 && f.slowK === 1, `a parried Frost Shard slowed it (${frost.slow} s)`);
  want(spark.landed && spark.kb === 0 && b && b.me === 0, `after the parried arts a Spark from its front scored (${b?.me}) or threw it ${spark.kb.toFixed(2)}`);
  want(shout.kb === 0 && shoutBack.kb === 0, `a Shout threw it ${shout.kb.toFixed(2)} from its front, ${shoutBack.kb.toFixed(2)} from behind (no damage and no knock of its own: it moves no militiaman either)`);
  want(landed.landed && landed.kb > 0 && landed.stun > 0 && b1 && b1.me === 1, `an art in its opening did not score (${b1?.me}), throw it (${landed.kb.toFixed(2)}) or stun it (${landed.stun})`);
  want(reeling > 0 && sparkReel.kb > 0 && b2 && b2.me === 2, `a new cast while it reeled from a stun that landed did not score (${b2?.me}; stun ${reeling.toFixed(2)}, thrown ${sparkReel.kb.toFixed(2)}): stunned counts as open`);
  club.abort('bench');
  await run(0.2);
  const hows = evs(club.state().last).filter((e) => /^(me|foe):/.test(e)); // (its touches, not its parries)
  want(js(hows) === js(['me:open', 'me:stunned']), `the parried arts' bout's touches: ${js(hows)} (want one in its opening, one while it reeled)`);
  player.ghost = false;
  // two mashers, rooted where the bout set him (a wand in hand, F the Spark), at rungs 2–5: each must lose or scrape
  //   the Spark masher: F whenever he may, open or not (R43 gap1-1)
  //   the stunning masher: whichever of Force Push, Chain Lightning, Tempest, Frost Shard, Wild Bolt is ready, else
  //   the Spark (the CLUB checker's; it won rungs 1–3 outright while a parried art still stunned it: R44 (a))
  const STUNNERS = ['push', 'chain', 'tempest', 'frost', 'wild'];
  const mash = {};
  for (const [name, learned, ids] of [['Spark', { firebolt: 'x' }, []], ['stunning', Object.fromEntries(STUNNERS.map((id) => [id, 'x'])), STUNNERS]]) {
    setTraining('wizard', learned);
    st.training.focus = 'wand';
    S.commit('training');
    mash[name] = [];
    for (let r = 2; r <= 5; r++) {
      arts.reset();
      command('duel', r);
      await untilOn();
      let casts = 0;
      await run(90, () => {
        const g = duelist();
        const bb = club.state().bout;
        if (!g || !bb) return false;
        look(g.x, g.z);
        for (const id of ids) {
          if (arts.refusal(PATHS.artById(id)) === '' && arts.cast(PATHS.artById(id))) {
            casts += 1;
            return undefined;
          }
        }
        if (arts.refusal(PATHS.artById('spark')) === '') arts.attack();
        return undefined;
      });
      await run(0.1);
      const L = club.state().last;
      mash[name].push(`${r}:${L.result} ${L.me}-${L.foe}${ids.length ? ` (${casts} casts)` : ''}`);
      if (ids.length) want(casts >= 3, `the stunning masher at rung ${r} cast ${casts} of its arts: the bench does not fight as it says`);
      want(L.result === 'loss' || (L.result === 'win' && L.foe >= 2), `the ${name} masher at rung ${r} won ${L.me}–${L.foe} (R37, R43, R44: he must lose or scrape it): ${js(evs(L))}`);
    }
  }
  setTraining(null);
  if (trainingWas) st.training = trainingWas;
  arts.reset();
  say(`an art parried as a swing, and nothing else (R44): a parried swing, art, its next piece, a Push and a Frost Shard throw it 0, stun it 0, slow it 0, and a Spark after them is parried; a Shout moves it 0; a stun that landed opens it; the Spark masher (a wand, rooted): ${mash.Spark.join(', ')}; the stunning masher: ${mash.stunning.join(', ')}`);
}

// ---------------------------------------------------------------- his blow is from the side HE stands on
// foes.js sparHit: his blow is judged by the side he stands on, as the ring's rule says (CHALLENGE.rules: from its
// front, it parries), not by the point the art strikes from: a Thorn Spear stabs up under it from its very spot (the
// Wrath of the Wood's spikes the same), and Binding Vines' seeds (or a star of Starfall) fall a hair past it, or at
// its back as it comes on at him. Before (the CLUB2 checker's compass probe), that point decided it: a Thorn Spear
// thrown at its face scored "from behind" at three bearings in eight and was parried from behind at five; Binding
// Vines scored from its front at every bearing and were parried from behind at every one; and a man who kept back
// on the patient hand's feet and threw Binding Vines and Thorn Spear whenever it stood in reach won every rung,
// nearly always 3–0.
{
  ctx.moveTo(M.down);
  await run(0.3);
  player.ghost = true; // (its blows land on nothing: only his are tried)
  command('duel', 1);
  want(await untilOn(), 'a friendly bout at rung 1 did not begin (the side of his blow)');
  await run(NUMBERS.untouchable + 0.2);
  const f = duelist();
  const tok = (id) => ({ art: id ? PATHS.artById(id) : null, focus: false, worn: false });
  const stand = (bearing, side) => {
    // it stands mid-ring facing `bearing`, quiet; he stands 1.2 off on `side` of it
    f.x = M.ringMid.x;
    f.z = M.ringMid.z;
    f.facing = bearing;
    f.openLeft = 0;
    f.stun = 0;
    f.guardLeft = 0;
    f.windup = 0;
    f.cool = 99; // (it does not wind up meanwhile)
    const s = side === 'front' ? 1 : -1;
    player.respawn(f.x + Math.sin(bearing) * 1.2 * s, f.z + Math.cos(bearing) * 1.2 * s);
    return s;
  };
  const thorn = () => f.target.hit(9, f.x, f.z, { knock: 0 }, tok('thorn')); // (from its very spot)
  const seeds = (s, past = 0.12) => f.target.hit(1, f.x - Math.sin(f.facing) * past * s, f.z - Math.cos(f.facing) * past * s, { root: 5 }, tok('vines')); // (a hair past it)
  const wrong = [];
  for (let k = 0; k < 8; k++) {
    const bearing = (k / 8) * Math.PI * 2 - Math.PI;
    const s = stand(bearing, 'front');
    const me0 = club.state().bout?.me ?? 0;
    thorn();
    const me1 = club.state().bout?.me ?? 0;
    seeds(s);
    const me2 = club.state().bout?.me ?? 0;
    seeds(s, 1.2); // (at its back, 1.2 past it: it came on as they flew)
    const me3 = club.state().bout?.me ?? 0;
    if (me1 > me0) wrong.push(`the spear at bearing ${k}/8`);
    if (me2 > me1) wrong.push(`the seeds at bearing ${k}/8`);
    if (me3 > me2) wrong.push(`the seeds at its back at bearing ${k}/8`);
    if (me3 > me0) await run(NUMBERS.untouchable + 0.1); // (past the guard a touch brings, so the next is tried)
  }
  want(wrong.length === 0, `a Thorn Spear or Binding Vines from its front scored (${wrong.join('; ')}): his blow is from his side`);
  // from behind it they score, at bearings where the compass said "front" (a Thorn Spear at 2/8 and 4/8, the seeds at 0/8)
  const scored = [];
  for (const [k, what] of [[2, 'thorn'], [4, 'thorn'], [0, 'seeds']]) {
    if (!club.state().bout) break;
    const s = stand((k / 8) * Math.PI * 2 - Math.PI, 'behind');
    if (what === 'thorn') thorn();
    else seeds(s);
    scored.push(`${what}@${k}:${club.state().last && !club.state().bout ? club.state().last.me : club.state().bout.me}`);
    await run(NUMBERS.untouchable + 0.1);
  }
  await run(0.2);
  const L = club.state().last;
  const hows = evs(L).filter((e) => /^(me|foe):/.test(e));
  const parries = L?.parries ?? -1;
  want(parries === 24, `of 24 blows struck from within its body or behind it while he stood in front of it, ${parries} were parried`);
  want(scored.length === 3 && L && L.result === 'win' && L.me === 3 && js(hows) === js(['me:behind', 'me:behind', 'me:behind']), `a Thorn Spear or Binding Vines from behind it did not score (${scored.join(', ')}; ${L?.result} ${L?.me}-${L?.foe}, ${js(hows)})`);
  if (club.state().bout) club.abort('bench');
  await run(0.2);
  player.ghost = false;
  say(`his blow is from his side: a Thorn Spear and Binding Vines (a hair past it, and at its back) from its front, ${parries} parried of 24 at 8 bearings, from behind it scored (${scored.join(', ')}: ${L?.result} ${L?.me}-${L?.foe})`);
}

// ---------------------------------------------------------------- the bout's rules, in friendly bouts
{
  ctx.moveTo(M.down);
  await run(0.3);
  const coins0 = st.coins;
  const day0 = js(st.martia?.day ?? null);
  // the duelist as the ring's hook wants it
  command('duel', 1);
  want(await untilOn(), 'a friendly bout at rung 1 did not begin');
  const f = duelist();
  const b = club.state().bout;
  want(f && f.spar && f.C.windup === RUNGS[0].windup && f.C.open === RUNGS[0].open && f.C.speed === RUNGS[0].speed && f.C.cooldown === RUNGS[0].cooldown, 'the duelist is not a spar foe with the first rung’s numbers');
  want(f && f.body.group.parent === scene && foes.list.filter((x) => x.band === 'duel').length === 1, 'the duelist is not one, standing in the scene');
  want(b.kind === 'friendly' && b.stake === 0 && js(club.state().held) === js(['corwin']), `the bout: ${js(b)}, held ${club.state().held}`);
  want(roomHim() === ROOMS.ring && Math.hypot(player.pos.x - M.ringHim.x, player.pos.z - M.ringHim.z) < 0.3 && player.peaceful === false, 'he was not set at his start bar on the floor without the peace');
  want(spotOf('challenge').off === true && seen.captions.includes(BOUT.begin), 'the challenge is still offered in a bout, or the bout was not begun aloud');
  // no engine in the ring: refused with the ring's line, nothing set down; a shout scores nothing
  player.ghost = true; // (his blows only are tried here: no blow of its lands on a ghost)
  setTraining('artificer', { caltrops: 'x', snare: 'x', springald: 'x', firepot: 'x' });
  arts.reset();
  arts.readyAll();
  const t0 = seen.toasts.length;
  await run(0.6); // (the keys back after the fade, his body at rest)
  for (const id of ['caltrops', 'snare', 'springald', 'firepot']) {
    for (let k = 0; player.mode !== 'normal' && k < 60; k++) await run(DT);
    look(f.x, f.z);
    want(arts.refusal(PATHS.artById(id)) === 'ring', `${id} in the ring is refused as '${arts.refusal(PATHS.artById(id))}', not 'ring'`);
    const cast = arts.cast(PATHS.artById(id));
    const as = arts.state();
    want(cast === false && as.traps + as.turrets + as.zones === 0 && !(id in as.cooling), `${id} in the ring: cast ${cast}, something set down or cooling`);
  }
  want(seen.toasts.slice(t0).includes(BOUT.refusal), `the ring's line was not said (${js(seen.toasts.slice(t0))})`);
  setTraining('wizard', { shout: 'x' }); // (the Commanding Shout is a wizard's since the Five Paths: v5's sorcerer cast it)
  arts.reset();
  arts.readyAll();
  await run(1.3); // (out of its guard, if it was in one)
  player.pos.x = f.x + 1.2;
  player.pos.z = f.z;
  look(f.x, f.z);
  want(arts.cast(PATHS.artById('shout')) === true, 'the shout was not cast in the ring');
  await run(1.5);
  want(club.state().bout && club.state().bout.me === 0, `a shout scored (${js(club.state().bout)})`);
  setTraining(null);
  if (trainingWas) st.training = trainingWas;
  arts.reset();
  player.ghost = false;
  club.abort('bench');
  await run(0.2);
  want(!club.state().bout && !duelist() && club.state().last.result === 'off' && club.state().timers === 0 && arts.ring() === null && club.state().held.length === 0, 'a bout cut short left the duelist, a timer, the ring’s refusal or a held knight');
  // a still man loses 0–3; a skilled one beats every rung; the same chance replays the same bout
  const results = [];
  for (let r = 1; r <= 5; r++) {
    command('duel', r);
    const L = await fight('skilled', 90, () => (figuresWorst = Math.max(figuresWorst, club.state().shown.vault)));
    results.push(`${r}:${L.result} ${L.me}-${L.foe}`);
    want(L.kind === 'friendly' && L.rung === r && L.result === 'win' && L.me === 3 && evs(L).every((e) => e === 'me:open' || e === 'feint'), `the skilled script at rung ${r}: ${L.result} ${L.me}–${L.foe} ${js(evs(L))}`);
    want(L.chance === CLUB.chanceOf(today(), r) && L.spawn.look === KNIGHTS[r - 1].look && js(L.spawn.stats) === js(RUNGS[r - 1]), `rung ${r}'s duelist: chance ${L.chance}, look ${L.spawn.look}`);
  }
  command('duel', 2);
  const still = await fight('still', 60);
  want(still.result === 'loss' && still.me === 0 && still.foe === 3 && evs(still).every((e) => e === 'foe:blow'), `a still man at rung 2: ${still.result} ${still.me}–${still.foe} ${js(evs(still))}`);
  const replay = [];
  for (let k = 0; k < 2; k++) {
    arts.reset();
    command('duel', 3);
    replay.push(await fight('skilled', 90));
  }
  want(replay[0].events.length > 2 && js(replay[0].events) === js(replay[1].events) && replay[0].result === replay[1].result, `the same chance did not play the same bout: ${js(replay[0].events)} / ${js(replay[1].events)}`);
  const swing = [];
  for (let r = 1; r <= 5; r++) {
    command('duel', r);
    const L = await fight('swinger', 90);
    swing.push(`${r}:${L.result} ${L.me}-${L.foe} (${L.parries} parried)`);
    want(L.result !== 'off' && L.parries > 0 && evs(L).filter((e) => e === 'me:open').length === L.me, `the swinger at rung ${r}: ${js(evs(L))}`);
    // (the district join, R37) a man who only keeps swinging must not win rungs 2–5 outright: he loses or scrapes
    if (r >= 2) want(L.result === 'loss' || (L.result === 'win' && L.foe >= 2), `the masher at rung ${r} won ${L.me}–${L.foe} (R37: he must lose or scrape it): ${js(evs(L))}`);
    // (the join's check) …and the masher as play makes him, rooted by his own swings where the bout set him
    command('duel', r);
    const Ro = await fight('rooted', 90);
    swing.push(`${r} rooted:${Ro.result} ${Ro.me}-${Ro.foe}`);
    if (r >= 2) want(Ro.result === 'loss' || (Ro.result === 'win' && Ro.foe >= 2), `the rooted masher at rung ${r} won ${Ro.me}–${Ro.foe} (R37: he must lose or scrape it): ${js(evs(Ro))}`);
  }
  // (R37) rung 1 stays a gentle first step: a patient man a third of a second late into each opening still wins it
  command('duel', 1);
  const slow = await fight('slow', 90);
  want(slow.result === 'win' && slow.foe === 0, `rung 1 is not gentle: the slow patient man ${slow.result} ${slow.me}–${slow.foe} ${js(evs(slow))}`);
  swing.push(`rung 1 by a slow patient man: ${slow.result} ${slow.me}-${slow.foe}`);
  // the fifth rung breaks off one windup in each run of four: counted over 30 s of a ghost (no blow lands)
  player.ghost = true;
  command('duel', 5);
  await untilOn();
  let windups = 0;
  let was = '';
  await run(30, () => {
    const g = duelist();
    if (g && g.state === 'windup' && was !== 'windup') windups += 1;
    was = g?.state ?? '';
    const d = g ? Math.hypot(player.pos.x - g.x, player.pos.z - g.z) : 0;
    if (g && d > 1.5) {
      player.pos.x += ((g.x - player.pos.x) * (d - 1.4)) / d;
      player.pos.z += ((g.z - player.pos.z) * (d - 1.4)) / d;
    }
  });
  club.abort('bench');
  await run(0.1);
  const fe = club.state().last.feints;
  want(windups >= 12 && fe >= Math.floor(windups / 4) - 1 && fe <= Math.ceil(windups / 4), `the fifth rung: ${fe} feints in ${windups} windups (one in each four)`);
  player.ghost = false;
  // a friendly bout is free: no coin, no try of the day, no rung
  want(st.coins === coins0 && js(st.martia?.day ?? null) === day0 && (sec().rung ?? 0) === 0, `the friendly bouts moved coins (${coins0} → ${st.coins}), the day's tallies or the rung`);
  say(`the bout: the skilled script beats every rung (${results.join(', ')}); a still man loses 0–3; the same chance replays the same bout; a swinger: ${swing.join(', ')}; ${fe} feints in ${windups} windups at rung 5; engines refused, a shout scores nothing`);
}

// ---------------------------------------------------------------- THE DUEL BY A HUMAN HAND (RULINGS R38)
// The club's own friendly bouts (its district: the fade, the start bars, the scoring, the guard, the fifth rung's feint,
// the floor), fought by scripts/bench/duel-hand.mjs: the real player.js by keys held, a double tap and F (main.js's
// onAttackSwing → ascent.swing()), seeing the duelist 0, 120, 200 or 250 ms late; no blade, no armor (N and M 0).
// Each rung on HAND_DAYS dates (the duelist's chance and the feint's are the date's). Rungs 1–3 won every time at
// 250 ms, rung 4 most times, rung 5 at least one bout in three at 200–250 ms; every bout ends (never cut short by
// the floor); the table printed.
let handNote = '';
{
  const HAND_DAYS = 3;
  const keyDown = caught.filter(([t]) => t === 'keydown').map(([, f]) => f);
  const keyUp = caught.filter(([t]) => t === 'keyup').map(([, f]) => f);
  want(keyDown.length > 0 && keyUp.length > 0, 'the player\'s key listener could not be caught');
  const ev = (code) => ({ code, key: '', repeat: false, ctrlKey: false, metaKey: false, altKey: false, target: null, preventDefault() {} });
  const held = new Set();
  const keys = (codes) => {
    for (const c of [...held]) {
      if (codes.includes(c)) continue;
      held.delete(c);
      for (const f of keyUp) f(ev(c));
    }
    for (const c of codes) {
      if (held.has(c)) continue;
      held.add(c);
      for (const f of keyDown) f(ev(c));
    }
  };
  const nowWas = performance.now;
  let simMs = 1e6;
  performance.now = () => simMs; // (a double tap as player.js reads it: on the bouts' own clock)
  const swingWas = player.onAttackSwing;
  player.onAttackSwing = () => ascent.swing(); // (main.js)
  const clockWas = clockNow;
  const floor = Math.min(4.8, site.places.ring?.halfX ?? 4.8);
  const HDT = 1 / 60;
  async function handBout(r, reaction, day) {
    clockNow = new RealDate(2026, 6, 1 + day, 20, 0, 0);
    keys([]);
    command('duel', r);
    want(await untilOn(), `a friendly bout at rung ${r} did not begin (the hand at ${reaction * 1000} ms)`);
    await run(LIFT); // (his keys back as the glue gives them back, LIFT after the fade — the duelist on guard till the screen is clear)
    const hand = makeHand({ reaction, rng: makeRng(0x4a7d + day * 131 + r * 17 + Math.round(reaction * 1000)), ring: { x: RING.x, z: RING.z, r: floor } });
    let t = 0;
    for (let k = 0; k < 150 / HDT; k++) {
      const b = club.state().bout;
      if (!b || b.phase !== 'on') break;
      t += HDT;
      simMs += HDT * 1000;
      hand.frame(t, { foe: duelist(), safe: b.safe, me: player, keys, attack: () => player.attack(), cam: (y) => (camYaw = y) });
      player.update(HDT, camYaw, world.colliders);
      ascent.update(HDT);
      glue.update(HDT);
      if (k % 30 === 0) await null;
    }
    keys([]);
    if (club.state().bout) {
      club.abort('bench');
      await run(0.1);
    }
    await run(3); // (the fade out, and his feet back under him)
    simMs += 3000;
    return { ...club.state().last, rolls: hand.stats.rolls };
  }
  const table = [`  rung →        ${[1, 2, 3, 4, 5].map((r) => `${r}`.padEnd(15)).join('')}`];
  const wins = {};
  for (const R of REACTIONS) {
    const cells = [];
    for (let r = 1; r <= 5; r++) {
      let won = 0;
      let me = 0;
      let foe = 0;
      for (let day = 1; day <= HAND_DAYS; day++) {
        const L = await handBout(r, R, day);
        want(L.result === 'win' || L.result === 'loss', `the hand at ${R * 1000} ms, rung ${r}, day ${day}: the bout ended ${L.result} ${js(evs(L))}`);
        want(!L.events.some((e) => String(e[1]).startsWith('off:')), `the hand at ${R * 1000} ms, rung ${r}, day ${day}: cut short ${js(L.events.filter((e) => String(e[1]).startsWith('off:')))}`);
        if (L.result === 'win') won += 1;
        me += L.me ?? 0;
        foe += L.foe ?? 0;
      }
      wins[`${R}:${r}`] = won;
      cells.push(`${won}/${HAND_DAYS} ${me}–${foe}`.padEnd(15));
    }
    table.push(`  ${String(R * 1000).padStart(3)} ms        ${cells.join('')}`);
  }
  for (const r of [1, 2, 3]) want(wins[`0.25:${r}`] === HAND_DAYS, `rung ${r} is not won every time at 250 ms (${wins[`0.25:${r}`]}/${HAND_DAYS}: R38)`);
  want(wins['0.25:4'] * 2 > HAND_DAYS, `rung 4 is not won most times at 250 ms (${wins['0.25:4']}/${HAND_DAYS}: R38)`);
  for (const R of [0.2, 0.25]) want(wins[`${R}:5`] * 3 >= HAND_DAYS, `rung 5 is won fewer than one bout in three at ${R * 1000} ms (${wins[`${R}:5`]}/${HAND_DAYS}: R38)`);
  console.log(`the duel by a human hand (R38), the club's own bouts: won of ${HAND_DAYS} and touches (his–its), by his reaction and the rung:\n${table.join('\n')}`);
  handNote = `by a human hand at 250 ms ${[1, 2, 3, 4, 5].map((r) => `${r}:${wins[`0.25:${r}`]}/${HAND_DAYS}`).join(' ')}, at 200 ms rung 5 ${wins['0.2:5']}/${HAND_DAYS}`;
  performance.now = nowWas;
  player.onAttackSwing = swingWas;
  clockNow = clockWas;
  want(st.coins >= 0 && (sec().rung ?? 0) === 0, 'the friendly bouts of the hand moved the rung');
}

// ---------------------------------------------------------------- the blade's N and the armor's M (gear.js)
{
  const gear0 = JSON.parse(JSON.stringify(st.gear ?? null));
  const chest0 = JSON.parse(JSON.stringify(st.chest ?? null));
  const shop0 = JSON.parse(JSON.stringify(st.shop ?? null));
  want(GEAR.parryBreakEvery(st) === 0 && GEAR.armorTurnEvery(st) === 0, 'with no blade and no armor N or M is not 0');
  // no blade and no armor: the two counters are not counted at all (the checker's mend: a stick's parried blows
  // counted on and on would one day pass vet's 999, and a section that fails vet is wiped whole)
  sec().parried = 998;
  sec().taken = 998;
  command('duel', 1);
  const U = await fight('swinger', 90);
  want(U.parries > 0 && U.foe > 0 && sec().parried === 998 && sec().taken === 998 && club.vet(JSON.parse(JSON.stringify(sec()))), `with no blade and no armor (${U.parries} parried, ${U.foe} taken) the counters moved: parried ${sec().parried}, taken ${sec().taken}`);
  sec().parried = 0;
  sec().taken = 0;
  // no blade: a parried blow never scores (the swinger above: every touch an open one)
  GEAR.giveGear(st, 'sword', 'soft-steel');
  const N = GEAR.parryBreakEvery(st);
  want(N >= 4 && N <= 20, `the soft-steel sword's N is ${N}`);
  sec().parried = N - 2;
  command('duel', 1);
  const L = await fight('swinger', 90);
  const e = evs(L);
  const firstBreak = e.indexOf('me:break');
  want(firstBreak >= 1 && e.slice(0, firstBreak).filter((x) => x === 'parried').length === 1, `with a blade of N ${N} and ${N - 2} parried before, the second parried blow did not score: ${js(e)}`);
  want(seen.captions.includes(BOUT.parryBreak), 'the parry-break line was not said');
  // (RULINGS R43, gap1-1) a spell he throws (Wild Bolt) is parried and counts nothing toward N; a swing counts. And
  // (RULINGS R46) only the PLAIN SWING counts: an art his blade delivers (the Lunge, Flash Step, Blade Storm,
  // Whirlwind: pieces marked `weapon`) is parried and counts nothing either. Before, every parried blade art counted,
  // and a rooted masher who cast whichever blade art was ready, else F, counted two parried arts for every parried
  // swing: with a bronze sword (N 5) he broke through about twice a bout, a dash that slipped the duelist's blow
  // gave him the third touch, and he won rungs 2, 4 and 5 outright (duel-paths' sword rows; CLUB3's table)
  {
    player.ghost = true;
    command('duel', 1);
    want(await untilOn(), 'a friendly bout at rung 1 did not begin');
    await run(NUMBERS.untouchable + 0.2);
    const g = duelist();
    g.openLeft = 0;
    g.stun = 0;
    g.guardLeft = 0;
    const at = { x: g.x + Math.sin(g.facing) * 1.5, z: g.z + Math.cos(g.facing) * 1.5 };
    const tok = (id) => ({ art: id ? PATHS.artById(id) : null, focus: false, worn: false });
    sec().parried = 1;
    g.target.hit(4, at.x, at.z, { knock: 2 }, tok('wild'));
    const afterSpell = sec().parried;
    g.target.hit(1, at.x, at.z, { knock: 3 }, tok(null));
    const afterSwing = sec().parried;
    g.target.hit(1.6, at.x, at.z, { knock: 3 }, tok('lunge'));
    const afterLunge = sec().parried;
    const afterArts = [];
    for (const id of ['flash', 'storm', 'whirl', 'rising', 'falling', 'edge']) {
      g.target.hit(1.2, at.x, at.z, { knock: 2 }, tok(id));
      afterArts.push(`${id} ${sec().parried}`);
    }
    g.target.hit(1, at.x, at.z, { knock: 3 }, tok(null));
    const afterSwing2 = sec().parried;
    const bb = club.state().bout;
    club.abort('bench');
    await run(0.2);
    player.ghost = false;
    const artsLeft = afterArts.every((x) => x.endsWith(' 2'));
    want(PATHS.artById('lunge').does.some((p) => p.weapon) && PATHS.artById('flash').does.some((p) => p.weapon), 'the Lunge and Flash Step are no longer blows of the blade (paths.js `weapon`): the check below proves nothing');
    want(afterSpell === 1 && afterSwing === 2 && afterLunge === 2 && artsLeft && afterSwing2 === 3 && bb && bb.me === 0, `with a blade of N ${N}, parried counted from 1: after a Wild Bolt ${afterSpell} (1), a swing ${afterSwing} (2), a Lunge ${afterLunge} (2: an art counts nothing, R46), ${afterArts.join(', ')} (each 2), a swing ${afterSwing2} (3); touches ${bb?.me} (0)`);
    sec().parried = 0;
  }
  // armor: every Mth blow on him turned
  st.gear = gear0;
  st.chest = chest0;
  st.shop = shop0;
  GEAR.giveGear(st, 'armor', 'chain');
  const Mth = GEAR.armorTurnEvery(st);
  want(Mth >= 2, `chain armor's M is ${Mth}`);
  sec().taken = Mth - 1;
  command('duel', 1);
  const A = await fight('still', 60);
  want(js(evs(A)) === js(['turned', 'foe:blow', 'foe:blow', 'foe:blow']) && sec().taken === 3 && seen.captions.includes(BOUT.armorTurn), `with armor of M ${Mth} and ${Mth - 1} taken before: ${js(evs(A))}, taken now ${sec().taken}`);
  st.gear = gear0;
  st.chest = chest0;
  st.shop = shop0;
  if (gear0 === null) delete st.gear;
  if (chest0 === null) delete st.chest;
  if (shop0 === null) delete st.shop;
  sec().parried = 0;
  sec().taken = 0;
  S.commitMartia('martia');
  say(`gear: a soft-steel blade's N ${N} (the Nth parried blow scores), chain armor's M ${Mth} (the Mth blow turned)`);
}

// ---------------------------------------------------------------- THE LADDER: a day's bout at a stake, the purse, the armor
const DAY = (k) => new RealDate(2026, 6, 1 + k, 20, 0, 0);
const triesLeft = () => ctx.state.dayCount('club', 'ladder', NUMBERS.ladderPerDay).left;
// the challenge talked through with Sir Corwin: `choice` ladder | friendly | no, the stake or the knight
async function challenge(choice, { stake = 0, rung = 1, rules = false } = {}) {
  const s = sec();
  const r0 = s.rung ?? 0;
  const met = Math.max(s.met ?? 0, r0);
  const list = [];
  if (r0 < 5 && triesLeft() > 0) list.push('ladder');
  if (met > 0) list.push('friendly');
  list.push('rules', 'no');
  picks = [];
  if (rules) {
    picks.push(list.indexOf('rules'));
    list.splice(list.indexOf('rules'), 1);
  }
  picks.push(list.indexOf(choice));
  if (choice === 'ladder') picks.push(NUMBERS.stakes.indexOf(stake));
  if (choice === 'friendly') picks.push(rung - 1);
  const n = seen.said.length;
  ctx.moveTo(M.down);
  await run(0.1);
  await press('challenge');
  return n;
}
const captionsSince = (n) => seen.captions.slice(n);
async function ladderDay(k, { stake, way, purseUsed = 0, rules = false }) {
  clockNow = DAY(k);
  if (purseUsed) ctx.state.purseWin(purseUsed); // (another game of the city's has paid him this much today)
  const before = copy();
  const coins = st.coins;
  const c0 = seen.commits.length;
  const k0 = seen.captions.length;
  const n = await challenge('ladder', { stake, rules });
  const t = textsSince(n);
  const rung = (sec().rung ?? 0) + 1;
  // (RULINGS R43, review economy-3) the stake is asked for as the purse stands: "as much again" with the purse
  // whole, what it can still pay when it holds less than the top stake, and the ribbon when it is spent
  const left = ctx.state.purseLeft();
  const ask = left <= 0 ? CHALLENGE.stakeSpent ?? '' : left < Math.max(...NUMBERS.stakes) ? String(CHALLENGE.stakeShort ?? '').replace('{n}', String(left)) : CHALLENGE.stake;
  want(t.includes(ask) && t.at(-1) === CHALLENGE.ready.replace('{knight}', KNIGHTS[rung - 2 < 0 ? 0 : rung - 1].short), `the ladder talk at rung ${rung} with ${left} left in the purse: ${js(t)} (the ask: “${ask}”)`);
  const asked = saidSince(n).find((x) => x.text === ask);
  want(asked && asked.deliberate === true, `the stake was asked for without deliberate (a quick E would stake): ${js(asked)}`);
  want(st.coins === coins - stake && (stake === 0 ? !sec().open : js(sec().open) === js({ coins: stake, date: today() })) && triesLeft() === 0, `the stake ${stake} was not taken before the first blow (coins ${coins} → ${st.coins}, open ${js(sec().open)}, tries left ${triesLeft()})`);
  const L = await fight(way, 90, () => (figuresWorst = Math.max(figuresWorst, club.state().shown.vault)));
  await run(12); // (the lines after it, one after another: 2.6 s apart)
  return { L, before, coins, c0, k0, t, rung };
}
{
  // DAY 0: the rules asked first; rung 1 at 5, won by the skilled script: the stake back and 5 from the purse
  let r = await ladderDay(0, { stake: 5, way: 'skilled', rules: true });
  want(r.t.filter((l) => CHALLENGE.rules.includes(l)).length === CHALLENGE.rules.length && r.t[0] === CHALLENGE.fresh, `the rules were not all said first: ${js(r.t)}`);
  want(r.L.kind === 'ladder' && r.L.result === 'win' && sec().rung === 1 && sec().met === 1 && !sec().open && st.coins === r.coins + 5 && ctx.state.purseLeft() === CONFIG.martia.purse - 5 && r.L.paid === 5, `rung 1 won at 5: ${r.L.result}, rung ${sec().rung}, coins ${r.coins} → ${st.coins}, purse left ${ctx.state.purseLeft()}`);
  want(js(seen.commits.slice(r.c0)) === js(['martia', 'martia']), `rung 1's commits: ${js(seen.commits.slice(r.c0))} (one as the stake is taken, one at the end)`);
  let cap = captionsSince(r.k0);
  want(cap.includes(BOUT.win) && cap.includes(BOUT.ladderWin.replace('{knight}', KNIGHTS[0].short)) && cap.includes(BOUT.paid.replace('{n}', '5')), `rung 1's lines: ${js(cap)}`);
  const ch = only(diff(r.before, copy()), ['coins', 'martia.club', 'martia.day']);
  want(ch.length === 0, `a ladder bout changed ${ch}`);
  // the same day: no second ladder bout
  let n = await challenge('no');
  want(textsSince(n)[0] === CHALLENGE.doneToday && !saidSince(n)[0].replies.some((x) => x.text === CHALLENGE.replies.ladder) && saidSince(n)[0].replies.some((x) => x.text === CHALLENGE.replies.friendly), `the same day: ${js(saidSince(n)[0])}`);
  // DAY 1: rung 2 at 10, a still man: the stake kept
  r = await ladderDay(1, { stake: 10, way: 'still' });
  want(r.L.result === 'loss' && sec().rung === 1 && sec().met === 2 && st.coins === r.coins - 10 && !sec().open, `rung 2 lost at 10: rung ${sec().rung}, met ${sec().met}, coins ${r.coins} → ${st.coins}`);
  cap = captionsSince(r.k0);
  want(cap.includes(BOUT.loss.replace('{knight}', KNIGHTS[1].short)) && cap.includes(BOUT.ladderLoss.replace('{knight}', KNIGHTS[1].short)), `rung 2's lines: ${js(cap)}`);
  // DAY 2: 25 of the purse already paid by another game: rung 2 at 15 won pays the stake back and 5
  r = await ladderDay(2, { stake: 15, way: 'skilled', purseUsed: 25 });
  want(r.t.includes(String(CHALLENGE.stakeShort ?? '').replace('{n}', '5')) && !r.t.includes(CHALLENGE.stake), `with 5 left in the purse the stake was asked as ${js(r.t)}`);
  const coins2 = r.coins;
  want(r.L.result === 'win' && st.coins === coins2 + 5 && r.L.paid === 5 && captionsSince(r.k0).includes(BOUT.paidPart.replace('{n}', '5')) && ctx.state.purseLeft() === 0, `rung 2 at 15 with 5 left in the purse: coins ${coins2} → ${st.coins}, paid ${r.L.paid}`);
  // DAY 3: the purse spent: rung 3 at 10 won gives the stake back, the ribbon and the stewards' line
  r = await ladderDay(3, { stake: 10, way: 'skilled', purseUsed: 30 });
  want(r.t.includes(CHALLENGE.stakeSpent) && !r.t.includes(CHALLENGE.stake), `with the purse spent the stake was asked as ${js(r.t)}`);
  cap = captionsSince(r.k0);
  want(r.L.result === 'win' && st.coins === r.coins && r.L.paid === 0 && r.L.ribbon && cap.includes(BOUT.back) && cap.includes(BOUT.ribbon) && cap.includes(BOUT.stewards), `rung 3 past the purse: coins ${r.coins} → ${st.coins}, ${js(cap)}`);
  // DAY 4: rung 4 at no stake: nothing moves but the ladder
  r = await ladderDay(4, { stake: 0, way: 'skilled' });
  want(r.L.result === 'win' && st.coins === r.coins && sec().rung === 4 && !captionsSince(r.k0).some((l) => l.includes('coins')), `rung 4 at no stake: coins ${r.coins} → ${st.coins}, rung ${sec().rung}`);
  // DAY 5: rung 5: the armor, ONE commit('gear')
  want(GEAR.owedWon(st).length === 0 && !(st.gear?.items ?? []).some((x) => x.won === 'ladder'), 'the ladder armor is there before the ladder is beaten');
  const hist = (st.history ?? []).length;
  r = await ladderDay(5, { stake: 5, way: 'skilled' });
  const row = (st.gear?.items ?? []).find((x) => x.won === 'ladder');
  want(r.L.result === 'win' && sec().rung === 5 && sec().beaten === true && row && row.mat === GEAR.WON.ladder.mat && r.L.granted, `rung 5 won: rung ${sec().rung}, beaten ${sec().beaten}, the armor ${js(row)}`);
  want(js(seen.commits.slice(r.c0)) === js(['martia', 'gear']), `rung 5's commits: ${js(seen.commits.slice(r.c0))} (the stake's, then ONE 'gear')`);
  want((st.history ?? []).length === hist + 1 && st.history.at(-1).questText === GEAR.WON.ladder.line && captionsSince(r.k0).includes(BOUT.beaten), 'the armor was given without its history line or the ring’s word');
  n = await challenge('no');
  want(textsSince(n)[0] === CHALLENGE.beaten && !saidSince(n)[0].replies.some((x) => x.text === CHALLENGE.replies.ladder), `after the ladder: ${js(saidSince(n)[0])}`);
  // a reload: the armor there, nothing more; the armor gone (beaten kept), handed over once with commit('gear')
  let c0 = seen.commits.length;
  club.abort('reload');
  want(seen.commits.length === c0 && (st.gear.items ?? []).filter((x) => x.won === 'ladder').length === 1, `a reload with the armor there committed ${js(seen.commits.slice(c0))} or gave it twice`);
  st.gear.items = st.gear.items.filter((x) => x.won !== 'ladder');
  for (const [slot, id] of Object.entries(st.gear.worn ?? {})) if (!st.gear.items.some((x) => x.id === id)) delete st.gear.worn[slot];
  c0 = seen.commits.length;
  club.abort('reload');
  want(js(seen.commits.slice(c0)) === js(['gear']) && (st.gear.items ?? []).filter((x) => x.won === 'ladder').length === 1, `a reload with beaten and no armor: commits ${js(seen.commits.slice(c0))}`);
  // a friendly bout after: free
  const before = copy();
  n = await challenge('friendly', { rung: 3 });
  const F = await fight('skilled', 90);
  const changed = only(diff(before, copy()), ['martia.club.parried', 'martia.club.taken']);
  want(F.kind === 'friendly' && F.rung === 3 && changed.length === 0, `a friendly bout changed ${changed}`);
  say(`the ladder: once a day; a stake at evens through the one purse (5 paid; 5 of 15 with 5 left; the ribbon past it); a loss keeps it; rung 5 gives the armor once with one commit('gear'); the reload's grant; friendly bouts free`);
}

// ---------------------------------------------------------------- CUT SHORT: no result, the stake back, the try used
{
  command('rung', 2);
  want(sec().rung === 2 && sec().met === 2 && sec().beaten === undefined, `club rung 2: ${js(sec())}`);
  const cut = async (k, stake, how) => {
    clockNow = DAY(k);
    const coins = st.coins;
    const k0 = seen.captions.length;
    await challenge('ladder', { stake });
    want(st.coins === coins - stake, `${how}: the stake was not taken`);
    if (how === 'mid-fade') {
      glue.abortAll('lock');
    } else {
      await untilOn();
      await run(1);
      if (how === 'off the floor') {
        put(M.down);
        await run(0.2);
      } else if (how === 'off the chalk') {
        // still inside the ring's zone (a square), but in its corner, outside the chalk circle he sees
        const mid = mapOf(M.ringMid);
        const r = site.places.ring.halfX;
        const c = toWorld(mid.mx + r * 0.9, mid.mz + r * 0.9);
        put(c);
        want(city.roomAt(c.x, 0, c.z)?.id === ROOMS.ring && Math.hypot(c.x - M.ringMid.x, c.z - M.ringMid.z) > r, 'the corner probe is not in the zone and off the chalk');
        await run(0.2);
      } else glue.abortAll('fell');
    }
    await run(2);
    const L = club.state().last;
    want(!club.state().bout && L.result === 'off' && st.coins === coins && !sec().open && triesLeft() === 0 && !duelist() && club.state().timers === 0 && club.state().held.length === 0, `${how}: result ${L?.result}, coins ${coins} → ${st.coins}, open ${js(sec().open)}, tries left ${triesLeft()}, duelist ${!!duelist()}, timers ${club.state().timers}`);
    want(sec().rung === 2 && captionsSince(k0).includes(BOUT.offStake), `${how}: the rung moved, or the line was not said (${js(captionsSince(k0))})`);
  };
  await cut(10, 10, 'off the floor');
  await cut(14, 5, 'off the chalk');
  await cut(11, 5, 'abortAll');
  await cut(12, 15, 'mid-fade');
  // a reload with a stake in hand: given back
  sec().open = { coins: 10, date: today() };
  S.commitMartia('martia');
  const coins = st.coins;
  const c0 = seen.commits.length;
  const t0 = seen.toasts.length;
  club.abort('reload');
  want(st.coins === coins + 10 && !sec().open && js(seen.commits.slice(c0)) === js(['martia']), `a reload with 10 in hand: coins ${coins} → ${st.coins}, open ${js(sec().open)}, commits ${js(seen.commits.slice(c0))}`);
  // (RULINGS R43, review 4-3) …and he is told so, once
  want(js(seen.toasts.slice(t0)) === js([String(BOUT.reloadStake ?? '').replace('{n}', '10')]), `a reload with 10 in hand told him ${js(seen.toasts.slice(t0))}`);
  // too tired: nothing; too poor for a stake: greyed
  clockNow = DAY(13);
  st.stamina.current = NUMBERS.minStamina - 1;
  let n = await challenge('no');
  want(js(textsSince(n)) === js([CHALLENGE.tired]) && !club.state().bout, `too tired: ${js(textsSince(n))}`);
  st.stamina.current = 100;
  st.coins = 7;
  n = await challenge('ladder', { stake: 15 });
  const stakeAsk = saidSince(n).find((x) => x.text === CHALLENGE.stake);
  want(stakeAsk && stakeAsk.replies[2].off && stakeAsk.replies[3].off && !stakeAsk.replies[1].off && !club.state().bout && st.coins === 7, `with 7 coins the stakes are ${js(stakeAsk?.replies)}`);
  want(offPicked === 1, `the greyed stake was picked ${offPicked} times (the test asks for it once, and is turned to “Not now.”)`);
  offPicked = 0;
  st.coins = 200;
  // a member below Knight is no member after a reload
  setRank('Squire', 20);
  club.abort('reload');
  want(sec().member === undefined, 'a Squire is still a member after a reload');
  setRank('Knight');
  say('cut short: off the floor, off the chalk in the zone\'s corner, abortAll, mid-fade, a reload with a stake — the stake back, the try used, nothing won; too tired; too poor');
}

// ---------------------------------------------------------------- THE SHOW BOUT, and never under quiet
{
  clockNow = DAY(20);
  ctx.moveTo(M.down);
  const by = site.spots.find((s) => s.id === 'club-seat-6');
  put({ x: by.seat.stand.x, z: by.seat.stand.z });
  const clash0 = seen.clash;
  let on = 0;
  let spotsOff = false;
  await run(20, () => {
    const sh = club.state().show;
    if (sh.state === 'on') on += 1;
    if (sh.state !== 'idle' && spotOf('knight-roland').off && spotOf('knight-osric').off) spotsOff = true;
    figuresWorst = Math.max(figuresWorst, club.state().shown.vault);
  });
  const sh = club.state().show;
  want(on > 60 && sh.runs >= 1 && sh.clashes > 0 && seen.clash > clash0 && spotsOff, `the show bout: ${on} steps on, ${js(sh)}, ${seen.clash - clash0} clashes heard, the two knights' spots off ${spotsOff}`);
  // a talk at a table leaves the show be (he may sit and watch it); Sir Corwin's — the challenge — clears the floor
  {
    const realRun = game.runTalk;
    let release = null;
    game.runTalk = async (script, o) => {
      await new Promise((r) => (release = r));
      return realRun(script, o);
    };
    want(club.state().show.state === 'on', `before the talks the show is ${club.state().show.state}`);
    picks = [4];
    club.interact(spotOf('table0'));
    await run(2);
    const atTable = club.state().show.state;
    release?.();
    await run(0.3);
    want(atTable === 'on', `a talk at a table stopped the show bout (${atTable})`);
    picks = [3];
    club.interact(spotOf('challenge'));
    await run(1);
    const atChallenge = club.state().show.state;
    release?.();
    await run(0.3);
    game.runTalk = realRun;
    want(atChallenge === 'back' || atChallenge === 'idle', `Sir Corwin's talk left the show bout ${atChallenge}`);
    await run(10);
  }
  // he steps into the ring: they walk back to their places
  put(M.ringMid);
  await run(8);
  want(club.state().show.state === 'idle' && !spotOf('knight-roland').off && !spotOf('knight-osric').off, `with him in the ring the show is ${club.state().show.state}`);
  // under quiet: a second club of the same city, quiet, never begins one
  const quietClub = CLUB.createClub({ ...ctx, quiet: true });
  put({ x: by.seat.stand.x, z: by.seat.stand.z });
  for (let i = 0; i < Math.round(20 / DT); i++) {
    player.update(DT, camYaw, world.colliders);
    quietClub.update(DT);
  }
  want(quietClub.state().show.state === 'idle' && quietClub.state().show.runs === 0, `under quiet the show bout ran: ${js(quietClub.state().show)}`);
  quietClub.dispose();
  await run(0.5);
  say(`the show bout: Sir Talbot and Sir Ewart spar (${sh.clashes} clashes, the sound within ${NUMBERS.clashNear}) while he is in the vault and out of the ring, walk back as he steps in; never under quiet`);
}

// ---------------------------------------------------------------- a city with NO bar site (the fixture city): made, quiet, no throw
{
  const bare = { ...city, sites: { ...city.sites } };
  delete bare.sites.bar;
  let made = null;
  let threw = null;
  try {
    made = CLUB.createClub({ ...ctx, city: bare });
    made.abort('reload');
    for (let i = 0; i < 10; i++) made.update(DT);
    made.step(DT);
    want(made.interact({ id: 'barkeep', district: 'club', kind: 'buy' }) === false, 'with no bar site the club took an E');
    let refused = null;
    try {
      made.command(['bar'], null);
    } catch (e) {
      refused = e.message;
    }
    want(refused === COMMAND.fail.city, `with no bar site \`club bar\` answered ${refused}`);
    want(made.vet({}) === true && made.busy() === false && made.state().made === 0, `with no bar site the club's state is ${js(made.state())}`);
    made.abort('left');
    made.dispose();
  } catch (e) {
    threw = e;
  }
  want(made && !threw, `with no bar site the club could not be made or threw: ${threw?.stack ?? threw}`);
}

// ---------------------------------------------------------------- THE FIGURES in the vault, the duelist counted
want(figuresWorst <= NUMBERS.figures.vault, `at worst ${figuresWorst} figures were shown in the vault (≤ ${NUMBERS.figures.vault}, the duelist counted)`);
// (RULINGS R43, review 4-2) every line said with a priced reply was said deliberate: none lit by default, so a quick
// E never buys or stakes
{
  const priced = seen.said.filter((x) => x.replies?.some((r) => r.price > 0));
  want(priced.length >= 6 && priced.every((x) => x.deliberate), `${priced.filter((x) => !x.deliberate).length} of ${priced.length} lines with a priced reply were not deliberate: ${js(priced.filter((x) => !x.deliberate).map((x) => x.text))}`);
}

// ---------------------------------------------------------------- vet(): its own section and nothing else
{
  const d = today();
  const good = [{}, { member: true }, { member: false, beaten: true, rung: 5, met: 5, parried: 3, taken: 999, open: { coins: 15, date: d }, hushed: d }, { rung: 2, met: 4 }];
  const bad = [null, [], 'x', 7, { member: 'yes' }, { beaten: 1 }, { rung: 6 }, { rung: -1 }, { rung: 1.5 }, { rung: 3, met: 2 }, { met: 6 }, { parried: -1 }, { taken: 1000 }, { taken: '3' }, { open: { coins: 7, date: d } }, { open: { coins: 0, date: d } }, { open: { coins: 5 } }, { open: { coins: 5, date: d, more: 1 } }, { open: [5, d] }, { hushed: 'yesterday' }, { hushed: 20261207 }, { extra: 1 }, { rung: 2 }];
  for (const s of good) want(club.vet(s) === true, `vet refused the sound section ${js(s)}`);
  for (const s of bad) want(club.vet(s) === false, `vet passed the broken section ${js(s)}`);
}

// ---------------------------------------------------------------- the test world's row `club`
{
  const fail = (args, line) => {
    let msg = null;
    try {
      command(...args);
    } catch (e) {
      msg = e.message;
    }
    want(msg === line, `club ${args.join(' ')} said ${js(msg)}, not ${js(line)}`);
  };
  want(ROWC.name === 'club' && ROWC.group === 'Martia' && ROWC.usage === COMMAND.usage && ROWC.about === COMMAND.about, 'the row is not { club, Martia, usage, about }');
  want(command('bar') === COMMAND.done.bar && Math.hypot(player.pos.x - M.bar.x, player.pos.z - M.bar.z) < 0.05, 'club bar did not set him at the bar');
  setRank('Squire', 20);
  fail(['in'], COMMAND.fail.knight);
  setRank('Knight');
  want(command('in') === COMMAND.done.in && sec().member === true && roomHim() === ROOMS.vault, 'club in did not make him a member and take him down');
  fail(['duel', '9'], COMMAND.fail.rung);
  fail(['rung', '7'], COMMAND.fail.ladder);
  fail(['dance'], COMMAND.fail.word);
  const c0 = seen.commits.length;
  want(command('rung', 5) === COMMAND.done.rung.replace('{n}', '5') && sec().beaten === true && sec().rung === 5 && js(seen.commits.slice(c0)) === js(['martia']), `club rung 5 with the armor already his: ${js(sec())}, commits ${js(seen.commits.slice(c0))}`);
  command('rung', 0);
  want(sec().rung === 0 && sec().met === 0 && sec().beaten === undefined, `club rung 0: ${js(sec())}`);
  clockNow = DAY(30);
  setRank('Lord');
  await challenge('no');
  command('duel', 1);
  want(await untilOn(), 'club duel 1 did not begin a bout');
  fail(['bar'], COMMAND.fail.busy);
  club.abort('bench');
  await run(0.2);
  // a day's ladder bout used and the hush heard; club reset gives both back
  st.martia.day = { date: today(), n: { 'club.ladder': 1 } };
  sec().hushed = today();
  want(triesLeft() === 0, 'the try was not used');
  want(command('reset') === COMMAND.done.reset && triesLeft() === 1 && sec().hushed === undefined, `club reset: tries left ${triesLeft()}, hushed ${sec().hushed}`);
  setRank('Knight');
  say('the row `club`: bar, in (a Knight only), duel, rung, reset, and the words it refuses');
}

// ---------------------------------------------------------------- abort leaves nothing; dispose takes everything
{
  for (const reason of ['left', 'stood', 'fell', 'spent', 'travel', 'lock']) {
    club.abort(reason);
    want(club.state().timers === 0 && !club.state().bout && !club.state().trip, `abort('${reason}') left a timer, a bout or a trip`);
  }
  const live = city.live ?? null;
  const before = live ? live.children.length : 0;
  const made = club.state().made;
  club.dispose();
  want(!live || live.children.length === before - made, `dispose took ${live ? before - live.children.length : '?'} of the ${made} people out`);
  want(!duelist(), 'a duelist is left after dispose');
}

// ================================================================ THE END
if (trainingWas) st.training = trainingWas;
else delete st.training;
if (offPicked) faults.push(`the fake picked ${offPicked} replies that were off (a test asked for one)`);
for (const f of faults) console.log(`FAULT ${f}`);
const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  console.log(`${faults.length} faults in ${checks} checks (${secs} s)`);
  process.exit(1);
}
console.log(`all good: ${checks} checks in ${secs} s — the Dented Helm: its site, the floods, the people, the gate, the bar, the table, the duel and the ladder (${handNote}), the show bout, vet, the row and dispose`);
