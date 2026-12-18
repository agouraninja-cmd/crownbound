import * as THREE from 'three';
import { rankStep } from '../state/paths.js';
import { bindMartiaState } from '../state/martiaState.js';
import { todayStr } from '../state/dates.js';
import { homeHandle } from '../scene/world.js';
import { showHail, placeHail } from '../ui/hud.js';
import { initSmith } from '../ui/smith.js';
import { createSmith, COMMANDS as SMITH_COMMANDS } from './smith.js';
import { createDining, COMMANDS as DINING_COMMANDS } from './dining.js';
import { createClub, COMMANDS as CLUB_COMMANDS } from './club.js';
import { createContest, COMMANDS as CONTEST_COMMANDS } from './contest.js';
import { createRace, COMMANDS as RACE_COMMANDS } from './race.js';
import { createStalls, COMMANDS as STALLS_COMMANDS } from './stalls.js';
import { createHideouts } from './hideouts.js';

// THE GLUE — what happens in Martia, and the only file of it main.js talks to (through the little static
// front src/martia/door.js, which begins this once the city stands). LAZY: part of the one Martia chunk
// (src/martia/entry.js). Owner: CORE (CORE-body). Laid by the wiring commit (2026-12-07): the frame — the ctx,
// the districts' table, the one list of spots, E's dispatch, the timers, abortAll, the pinned clock; the BODY's
// part written by CORE-body the same day: sitting (the university's seated pose on a 0.46 seat), moveTo, the
// horse (placeAt, the city's trot), the screen's fade and the keys held through it, the hail's tag over a head,
// and the three rules of the master design §4 — PEACE, PACE and HIDE — kept while the city holds him.
// Proved in plain node by scripts/bench/martia-body.node.mjs (the body) and martia-contract.node.mjs (the frame).
//
//   initMartia(game, { table = DISTRICT_TABLE } = {}) → the glue = {
//     id            'martia'
//     ready         a Promise of this glue (already settled: everything here is made at once)
//     city          THE HANDLE (citykit.js makeHandle): game.world.martia.handle as it stood when this was begun
//     ctx           what every district is handed (below)
//     districts     { <id>: district } — those that were made and are still sound. Each is ALSO on the glue under
//                   its own id (glue.smith, glue.club …): `window.__game.martia.<id>` under ?smoke=
//     nearest()     → null | { id, label, martia: true, x, z, spot } — what E would do here, asked FIRST by
//                   main.js's nearestAction(): only while the city holds him; the nearest spot with dist < radius
//                   that is not `off` and whose district is sound; while seated only the seated district's, and
//                   never the sit spot of the very seat he sits on, whatever its radius (the district join, R37);
//                   in the saddle only a spot of kind 'race'. ONE object, re-used: read it, do not keep it.
//     interact(a)   → handled. E's FIRST branch in main.js: hands a.spot to its district's interact(spot)
//     update(dt)    main.js's one world's step (not under a panel, not on a journey): the rules of §4 (peace,
//                   pace, hide), the timers, every district's update(dt), and a district told abort('left') as he
//                   leaves its site's ground
//     frame(camera) after the camera has settled (the tags over heads)
//     busy()        → true while a district says something of its must not be covered by a deed's sheet
//     holdsKeys()   → true while the keys are withheld on Martia's account (ctx.ride.hold(true))
//     abortAll(reason)   every timer dropped, the hold let go, every district's abort(reason) — main.js calls it
//                   when he falls ('fell'), is spent ('spent'), travels ('travel') or a deed's sheet comes down ('lock')
//     setClock(date)     pins ctx.clock() at that Date (it stands still until it is set again); null lets it run
//     state()       → a plain reading for the benches and the smoke suite
//     words         the districts' own words of the test world, as their rows were handed on (door.js's
//                   `martia list` names them) — CORE-body
//   }
//
//   `game` is what main.js hands the door: { scene, world, player, camera, orbitCam, toast, caption, runTalk,
//   talkTo, talking, sfx, foes, arts, ascent, hour, clock, facts, openPanel, hostPanel, addCommands,
//   state: { spendCoins, addCoins, commit, hasMet, meet, getState }, quiet?,
//   — and, OPTIONAL (CORE-body; a game without them still runs: the benches' stood-in game has none) —
//   today()        → 'YYYY-MM-DD', the city's day where it is not the real date: a bench's stood-in game that walks
//                  days (main.js hands none: the real date, R43)
//   release()      the keys handed back as main.js always does (`player.setEnabled(!isPanelOpen() && !keysWithheld())`)
//                  once the glue lets go of them (a hold or a fade over)
//   dim(on)        main.js's #fade: the screen darkened (true) or lifted (false)
//   homeExtras()   → [{ id, object, keep?() }]: what of home world.js cannot reach (the rats' group, the two housewives'
//                  lamps and wall flames, his horse — kept drawn while keep() says so: ridden, or near the walls) }
//   — world.martia.handle must stand.
//
//   THE BODY'S RULES while the city holds him (with a margin: in at gap < 0, out only at gap > CITY_MARGIN, so the
//   gate's line does not flicker them), each asked every update(dt):
//     PEACE  player.peaceful on, but where city.roomAt(x, y, z).peace === false (the ring, the smith's yard);
//            main.js says the city's line for a refused swing (its PEACE_LINE sites)
//     PACE   player.paceCap = a district's own cap (ride.paceCap), else null on the course (ride.onCourse(true)),
//            else CITY_TROT; the first spur of a visit draws ONE friendly word from the nearer gate's guard
//     HIDE   every entry of world.home, game.homeExtras() and ascent.homeObjects() hidden (homeHandle.show(false),
//            by layers; said again at once to one whose children were added to, and to all every 0.5 s, so a
//            grandchild added later is hidden within half a second: RULINGS R31), all shown again as he leaves
//   As he leaves (or travels from inside — abortAll('travel')) what was before is put back exactly.
//
//   ctx — EXACTLY these members (the master design §3; scripts/bench/martia-contract.node.mjs holds the list):
//     scene, world, city, quiet, player, camera, orbitCam, toast, caption, runTalk, talkTo, sfx, foes, arts, ascent
//                   (handed through as the game gave them — but runTalk, which hands each talk on to the game's
//                   own (runTalk.through) with a priced reply he cannot pay for set `off`: price > getState().coins.
//                   A reply is a string, or { text, price?, off? } — talk.js draws the price and greys what is off)
//     hour()        → 0..24 as the sky shows it
//     clock()       → a Date: the world's clock (main.js worldClock: it runs on under &hour=), or the one setClock pinned
//                   — for the HOUR. clock.today() → 'YYYY-MM-DD': the city's DAY, the REAL date (todayStr(): under
//                   ?test=1 the test world's moved clock), never the world clock's date, which ?hour= moves by whole
//                   days (RULINGS R43, review economy-2: ?hour=37 gave a fresh purse, race and ladder on the same
//                   real day). A pinned clock is a whole moment, its date the day; a stood-in game's own today() is
//                   the day if it hands one (a bench that walks days). The purse, every daily tally and every
//                   district's dates go by it. (A member of clock, not of ctx: ctx stays at 28, R4.)
//     hail(who, text, at) → was it let through. THE ONE limiter of every call-out: at most one in 6 s city-wide,
//                   never while a talk is open, never when quiet. (The tag over the head is CORE's to draw.)
//     later(seconds, fn) → cancel(). fn is called once, after that many seconds of martia.update(dt)
//     fade(seconds) → a Promise of true (the time ran out) or false (abortAll dropped it). Both are counted in
//                   martia.update(dt): they stand still under a panel and on a journey; abortAll() drops them.
//     sitDown(seat) → bool, standUp(), seated() → seat | null   seat = a spot's own `seat`: WORLD { x, z, facing,
//                   stand: { x, z } }. The glue owns who is seated (nearest() offers only that district's spots).
//                   He sits in the university chairs' pose (player.sitAtDesk) with his hips SEAT_H above the
//                   ground; a movement key stands him up at seat.stand and that district is told abort('stood').
//                   False when he could not be sat (mounted, in the air, at work, already seated).
//     moveTo(mark)  sets him at a WORLD mark { x, z, facing } — on foot, facing along it (the eye snapped after
//                   him); mounted: as ride.placeAt. → whether he was set there. (Hold the keys with a fade over it.)
//     ride          { mounted() → bool, placeAt(mark), hold(bool), paceCap(n | null), onCourse(bool) }
//     openPanel(id) → opened. EXACTLY three ids go on to the game's own opener (the lead's ruling R1): 'smith'
//                   (the smithy's own panel), 'board' (the deed board: the journal on its Deeds page, as the
//                   village's board opens it) and 'map' (the Map). Any other id, or a game with no opener: false, and nothing opens.
//                   True once the game has been asked — unless its opener itself answers false (main.js's
//                   answers nothing today, so: true). The SPOTS that open the last two are STRIP's `city-board`
//                   and `city-map` — never `board`: main.js keys the village's waymark on that id.
//     facts()       the householders' reading of his real day (folk/householdTalk.js facts)
//     state         { spendCoins, addCoins, commit, martiaSave, dayCount, purseLeft, purseWin, rankStep, hasMet,
//                   meet, getState } — commit(reason = 'martia') SAVES (state.js commitMartia; the test world's
//                   own `commit` does nothing in real play); the middle five are martiaState.js's, bound to the
//                   live save with "today" the city's day (ctx.clock.today())
//
// A DISTRICT is made from DISTRICT_TABLE inside try/catch: one that throws, or comes back without the whole
// shape, is logged once and left out — the rest still load; one that throws later (update, interact, abort,
// busy) is logged once and left alone from then on, its spots no longer offered, and what it may have held of
// the glue's is let go as abortAll lets it go (the hold, a pace cap, the course), the keys handed back through
// game.release() if a hold had them and no fade still does (the district join, R37). As each is made: its section
// of the save is vetted (vet(section) false or throwing → {}), it is told abort('reload') ONCE — the moment to
// give back what a reload cut short (state.martia.<id>.open) — and its COMMANDS go to the test world.
//
// Nothing here may pay or sell XP, streak or stamina (the sacred rule).
//
// THE KEYS: while ride.hold(true) is in force, or a fade's dark is up (and a breath after it lifts, so what is
// done in the dark is not seen), the glue has taken the keys (player.setEnabled(false)) and holdsKeys() says so
// (main.js keysWithheld); when it lets go it asks game.release(). abortAll() lets go WITHOUT handing them back:
// whoever cut it short (a death, a journey, a deed's sheet) has the keys and gives them back itself.

export const DISTRICT_TABLE = [
  { id: 'smith', site: 'smithy', create: createSmith, commands: SMITH_COMMANDS },
  { id: 'dining', site: 'restaurants', create: createDining, commands: DINING_COMMANDS },
  { id: 'club', site: 'bar', create: createClub, commands: CLUB_COMMANDS },
  { id: 'contest', site: 'square', create: createContest, commands: CONTEST_COMMANDS },
  { id: 'race', site: 'racecourse', create: createRace, commands: RACE_COMMANDS },
  { id: 'stalls', site: 'strip', create: createStalls, commands: STALLS_COMMANDS },
];

export const HAIL_EVERY = 6; // seconds between two call-outs, city-wide
export const LEFT_MARGIN = 3; // how far past its site's ground he must be before a district is told he has left
export const CITY_MARGIN = 3; // …and past the walls before the city lets him go (peace, pace, hide), against flicker
// RULINGS R39 (LOOK, 2026-12-15): AT MOST FIGURES_IN_VIEW OF THE DISTRICTS' FULL FIGURES ARE DRAWN IN ANY VIEW (R22's
// 15, from any eye the orbit camera can take, not only the weight table's). frame(camera) counts the full figures
// (each outermost `townfolk:` group under city.live, drawn by its own district: its chain visible) whose body —
// a box about its feet (CAP_BODY: every part of a figure that can reach the picture is inside it) — touches the eye's
// frustum, nearest the eye first. (Three's own frustum test is LOOSER than this box: folk/skin.js gives each skin a
// fixed sphere of radius 2.2 about its middle, so a figure just off the picture may still be sent to the GPU,
// uncounted here, though no pixel of it shows. LOOK-CHECK's sweep, 56,700 turned eyes at five hours: at most 15
// figures with a part in the picture; at most 17 sent by three's sphere test, at the racecourse gate turned to yaw 50.)
// Past FIGURES_IN_VIEW the farthest are hidden: every object of the figure leaves
// layer 0 (the camera's), so three neither draws nor skins it; its district's own show() is never touched (what
// the district shows or hides is still its own). Only a figure more than FIGURE_CAP_BEYOND from the eye is ever
// hidden; a nearer one is drawn whatever the count (`overCap` says how often that was so: the sweep proves it is
// never). A hidden figure comes back only when FIGURE_CAP_SLACK fewer than FIGURES_IN_VIEW nearer ones are drawn,
// so one walking at the edge of the count never flickers. Out of the view, or as its district takes it out of the
// city's tree, a hidden figure has its layers put back as they were. Its own joints are still turned by townfolk.js
// (one call in four beyond 22 of him) — the glue does not own a figure's update.
export const FIGURES_IN_VIEW = 15;
export const FIGURE_CAP_BEYOND = 30;
export const FIGURE_CAP_SLACK = 1;
const CAP_BODY = { half: 0.5, tall: 2.0, horseHalf: 1.4, horseTall: 2.8 };
export const CITY_TROT = 6; // the most pace a horse may have in the streets (CONFIG.travel.ride: canter 8.5, gallop 14)
// EVERY seat in Martia is this high (a chair, a bench, a stool — RULINGS R26; a seat's data carries no height).
// Its twins, which must say the same: SEAT_H in src/scene/martia/roomkit.js and in src/scene/martia/townfolk.js.
export const SEAT_H = 0.46;
export const HAIL_SHOWN = 3.5; // seconds a call-out's tag stands over the head
const HAIL_RAISE = 2.3; // …this far above the ground where it was called
const LIFT_AFTER = 0.3; // seconds the dark is held after the last fade is over (what was done in it is not seen)
// the guard's friendly word at a spur (main.js says the city's line for a swing refused: door.js PEACE_WORDS)
export const GUARD_WORDS = 'Easy in the streets, friend. A trot is as fast as she goes in here.';

// what a district must be (optional: busy, dispose)
const MUST = ['update', 'interact', 'step', 'state', 'abort', 'vet'];
const MAY = ['busy', 'dispose'];

// the address's own word on it: ?smoke= is quiet unless &martia=live (no address in plain node: live)
function quietByAddress() {
  try {
    if (typeof location === 'undefined') return false;
    const q = new URLSearchParams(location.search);
    return q.has('smoke') && q.get('martia') !== 'live';
  } catch {
    return false;
  }
}

export function initMartia(game, { table = DISTRICT_TABLE } = {}) {
  const city = game.world.martia.handle;
  if (!city) throw new Error('initMartia: the city is not built (world.martia.handle is null)');
  const { player } = game;
  const quiet = game.quiet ?? quietByAddress();
  const spots = city.spots; // THE ONE LIST: every spot of the city (the kits wrote them; the glue offers them)

  const districts = {};
  const dead = new Set();
  const order = []; // [{ id, site, d }] in the table's order
  function fault(id, what, e) {
    if (dead.has(id)) return;
    dead.add(id); // (told once, then left alone: the rest of the city goes on)
    delete districts[id];
    console.error(`Martia: the district '${id}' failed in ${what} and is left alone from here on.`, e);
    // what a dead district may hold is let go, as abortAll lets it go (R37): it will never say hold(false),
    // paceCap(null) or onCourse(false) now. (ctx.ride is one for all: today only the race uses these three.)
    // Unlike abortAll nobody else has cut anything short, so the keys a hold took are handed back here
    // (keysCheck: game.release(), once no fade of a living district still holds them).
    // Only what the DEAD may hold, though: while the race lives and is running they are its own (another district
    // that fails during its count must not hand him the keys before the flag: the district join's check), and it
    // lets them go itself as ever.
    let raceOn = false;
    try {
      raceOn = id !== 'race' && !!districts.race?.busy?.();
    } catch {
      raceOn = false;
    }
    if (raceOn) return;
    held = false;
    pace = null;
    onCourse = false;
    keysCheck();
  }

  // ----- the clock -----
  let pinned = null;
  const clock = () => (pinned !== null ? new Date(pinned) : game.clock()); // (null alone means "not pinned": 0 is a time)
  // the city's DAY (see clock() above): the real date, a pin's date, or a stood-in game's own
  const day = () => (pinned !== null ? todayStr(new Date(pinned)) : typeof game.today === 'function' ? String(game.today()) : todayStr());
  clock.today = day;

  // ----- timers: counted in update(dt), so they stand still under a panel and on a journey -----
  const timers = []; // { left, fn }
  function later(seconds, fn) {
    const t = { left: Math.max(0, Number(seconds) || 0), fn };
    timers.push(t);
    return () => {
      const i = timers.indexOf(t);
      if (i >= 0) timers.splice(i, 1);
    };
  }
  const fades = []; // { left, done }
  let lifting = 0; // seconds left of the dark held after the last fade (LIFT_AFTER)
  let dimmed = false; // the glue has darkened the screen (game.dim)
  function fade(seconds) {
    // the screen goes dark (main.js's #fade: 0.7 s down) and the keys are held, until the time is out
    const p = new Promise((done) => fades.push({ left: Math.max(0, Number(seconds) || 0), done }));
    lifting = 0;
    dim(true);
    keysCheck();
    return p;
  }
  function dim(on) {
    if (dimmed === on) return;
    dimmed = on;
    game.dim?.(on);
  }
  // the keys: taken as a hold or a dark begins, handed back (game.release) as the last of them ends
  let keysTaken = false;
  const holding = () => held || fades.length > 0 || lifting > 0;
  function keysCheck() {
    const want = holding();
    if (want && !keysTaken) {
      keysTaken = true;
      player.setEnabled?.(false);
    } else if (!want && keysTaken) {
      keysTaken = false;
      game.release?.();
    }
  }
  function stepTimers(dt) {
    // (stepped over a copy of the list, latest first: a fn may cancel a timer set before it — a waiter's timeout
    // put off as the dish comes — or set a new one, and an index walk over the live list would then read past its
    // end and throw out of main.js's step, which stops the game's loop. Each timer is stepped once; one cancelled
    // by a fn that ran before it this update is passed over; one set by a fn waits its own time from the next.)
    for (const t of timers.slice().reverse()) {
      const i = timers.indexOf(t);
      if (i < 0) continue;
      if ((t.left -= dt) > 0) continue;
      timers.splice(i, 1);
      try {
        t.fn();
      } catch (e) {
        console.error('Martia: something set for later failed.', e);
      }
    }
    if (lifting > 0 && (lifting -= dt) <= 0) {
      lifting = 0;
      dim(false);
      keysCheck();
    }
    let ended = false;
    for (let i = fades.length - 1; i >= 0; i--) {
      const f = fades[i];
      if ((f.left -= dt) > 0) continue;
      fades.splice(i, 1);
      f.done(true);
      ended = true;
    }
    if (ended && fades.length === 0) lifting = LIFT_AFTER; // (lifted a breath later: see LIFT_AFTER)
  }
  function dropTimers() {
    timers.length = 0;
    for (const f of fades.splice(0)) f.done(false);
    lifting = 0;
    dim(false);
  }

  // ----- the one limiter of every call-out -----
  let ran = 0; // seconds of update(dt) so far
  let hailedAt = -Infinity;
  let hails = 0;
  let tag = null; // the call-out on show: { who, text, x, y, z, left } — its tag placed in frame(camera)
  function hail(who, text, at) {
    if (quiet || game.talking?.() || ran - hailedAt < HAIL_EVERY) return false;
    hailedAt = ran;
    hails++;
    if (text && at && Number.isFinite(at.x) && Number.isFinite(at.z)) {
      const y = Number.isFinite(at.y) ? at.y : (player.groundAt?.(at.x, at.z) ?? 0);
      tag = { who: String(who ?? ''), text: String(text), x: at.x, y: y + HAIL_RAISE, z: at.z, left: HAIL_SHOWN };
    }
    return true;
  }

  // ----- who is seated -----
  let sat = null; // { seat, district }
  const groundAt = (x, z) => player.groundAt?.(x, z) ?? 0;
  // he is set on the seat, facing along it, in the university chairs' pose (player.sitAtDesk: he steps round to
  // it and sits), his hips SEAT_H above the ground; a movement key gets him up (player.js), and update() sees it
  const seatBody = (seat) => {
    if (typeof player.sitAtDesk !== 'function' || player.riding) return false;
    if (!Number.isFinite(seat.x) || !Number.isFinite(seat.z)) return false;
    const facing = Number.isFinite(seat.facing) ? seat.facing : player.facing;
    return player.sitAtDesk({ x: seat.x, z: seat.z, y: groundAt(seat.x, seat.z), facing, hips: SEAT_H }) === true;
  };
  // …and up: stood at seat.stand (or where the seat is, if it names none), on the ground
  const unseatBody = (seat) => {
    player.leaveDesk?.();
    const at = seat.stand && Number.isFinite(seat.stand.x) && Number.isFinite(seat.stand.z) ? seat.stand : seat;
    setAt(at.x, at.z);
  };
  function setAt(x, z) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return;
    player.pos.x = x;
    player.pos.z = z;
    player.pos.y = groundAt(x, z);
    player.vel?.set?.(0, 0);
    if ('vy' in player) player.vy = 0;
    if ('airborne' in player) player.airborne = false;
  }
  function sitDown(seat) {
    if (sat || !seat) return false;
    if (!seatBody(seat)) return false;
    sat = { seat, district: spots.find((s) => s.seat === seat)?.district ?? null };
    return true;
  }
  function standUp() {
    if (!sat) return;
    unseatBody(sat.seat);
    sat = null;
  }

  // ----- the horse -----
  let held = false; // ctx.ride.hold(true): the keys withheld (the race's line-up)
  let pace = null; // ctx.ride.paceCap(n): a district's own cap, over the city's
  let onCourse = false; // ctx.ride.onCourse(true): on the racecourse the city's trot does not bind her
  const ride = {
    mounted: () => !!player.riding,
    // horse and rider stood at a WORLD mark, facing along it, speed 0 (player.placeRide) → whether they were
    placeAt(mark) {
      if (!player.riding || typeof player.placeRide !== 'function') return false;
      const ok = player.placeRide(mark) === true;
      if (ok) game.orbitCam?.snap?.();
      return ok;
    },
    hold(on) {
      held = !!on;
      keysCheck();
    },
    paceCap(n) {
      pace = Number.isFinite(n) ? n : null; // (read by paceRule, below)
    },
    onCourse(on) {
      onCourse = !!on;
    },
  };

  // ----- the rules of §4, kept while the city holds him -----
  // A VISIT: begun as he crosses into the walls (gap < 0), ended only once he is CITY_MARGIN beyond them. It keeps
  // what was before it began, to put back exactly as he leaves.
  let visit = null; // { peaceful, paceCap, spurred }
  function beginVisit() {
    visit = { peaceful: player.peaceful, paceCap: player.paceCap, spurred: false };
  }
  function endVisit() {
    if (!visit) return;
    player.peaceful = visit.peaceful;
    player.paceCap = visit.paceCap;
    visit = null;
    hideRule(false);
  }
  // PEACE (§0.13): no swing in the streets — but where a room or zone of the city says peace === false (the
  // club's duelling floor, the smith's yard)
  function peaceRule(p) {
    player.peaceful = city.roomAt(p.x, p.y ?? 0, p.z)?.peace !== false;
  }
  // PACE: a horse goes no faster than a trot in the streets; on the racecourse she is let go; a district's own
  // cap over both. The first time in a visit he spurs her, the nearer gate's guard says a friendly word (a hail:
  // the one limiter may make him wait for it — it is asked again while he spurs).
  function paceRule(p) {
    player.paceCap = pace !== null ? pace : onCourse ? null : CITY_TROT;
    if (!visit.spurred && player.spurring && player.riding) {
      const m = game.world.martia?.marks;
      const gates = [m?.southGate, m?.northGate].filter(Boolean);
      const at = gates.sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] ?? p;
      if (hail('guard', GUARD_WORDS, at)) visit.spurred = true;
    }
  }
  // HIDE: home is not drawn while he is in the city (its land, the backdrop forest, the roadside and the Foregate
  // are — they are none of these). Everything is stepped as ever; only the draw is spared.
  const extraHandles = new Map(); // object → { h, keep } for game.homeExtras() and ascent.homeObjects()
  const hidden = new Map(); // handle → the count of its object's children when it was hidden
  function homeList() {
    const list = [];
    for (const h of game.world.home ?? []) list.push({ h, keep: null });
    let extras = [];
    try {
      extras = [...(game.homeExtras?.() ?? []), ...(game.ascent?.homeObjects?.() ?? [])];
    } catch (e) {
      console.error('Martia: what of home is to be hidden could not be read.', e);
    }
    const live = new Set();
    for (const x of extras) {
      if (!x?.object?.isObject3D) continue;
      live.add(x.object);
      let e = extraHandles.get(x.object);
      if (!e) extraHandles.set(x.object, (e = { h: homeHandle(x.id, x.object), keep: null }));
      e.keep = typeof x.keep === 'function' ? x.keep : null;
      list.push(e);
    }
    // (one no longer listed — a horse sold, a group made anew — is given back as it was, and forgotten)
    for (const [object, e] of extraHandles) {
      if (live.has(object)) continue;
      if (hidden.has(e.h)) e.h.show(true);
      hidden.delete(e.h);
      extraHandles.delete(object);
    }
    return list;
  }
  const HIDE_AGAIN = 0.5; // seconds: while hidden, show(false) is said again this often (something added deep under a handle)
  let hiddenSaid = 0;
  function hideRule(inside) {
    if (!inside) {
      if (!hidden.size) return;
      for (const h of hidden.keys()) h.show(true);
      hidden.clear();
      return;
    }
    // (said again to every hidden handle each HIDE_AGAIN seconds: RULINGS R31)
    const again = ran - hiddenSaid >= HIDE_AGAIN;
    if (again) hiddenSaid = ran;
    for (const { h, keep } of homeList()) {
      let kept = false;
      try {
        kept = !!keep?.();
      } catch {
        kept = false;
      }
      if (kept) {
        if (hidden.has(h)) {
          h.show(true);
          hidden.delete(h);
        }
        continue;
      }
      const n = h.object.children.length;
      if (!hidden.has(h)) {
        h.show(false);
        hidden.set(h, n);
      } else if (again || hidden.get(h) !== n) {
        h.show(false); // (something was added under it while hidden — a child at once, a grandchild within HIDE_AGAIN: hidden too)
        hidden.set(h, n);
      }
    }
  }

  // ----- a district is told as he leaves its ground -----
  // (a turned rect of the world, grown by a margin: the same test as citykit.js rectHolds)
  const near = (r, x, z, m) => {
    const dx = x - r.x;
    const dz = z - r.z;
    return Math.abs(dx * r.cos - dz * r.sin) < r.halfX + m && Math.abs(dx * r.sin + dz * r.cos) < r.halfZ + m;
  };
  function groundRule(x, z) {
    for (const o of order) {
      if (dead.has(o.id)) continue;
      const rects = city.sites[o.site]?.rects;
      if (!rects?.length) continue;
      const on = rects.some((r) => near(r, x, z, o.on ? LEFT_MARGIN : 0));
      if (o.on && !on) abortOne(o, 'left');
      o.on = on;
    }
  }

  function abortOne(o, reason) {
    if (dead.has(o.id)) return;
    try {
      o.d.abort(reason);
    } catch (e) {
      fault(o.id, `abort('${reason}')`, e);
    }
  }

  // ----- a talk: a priced reply he cannot pay for is put off before the box is handed on -----
  // (talk.js draws { text, price?, off? }: the price after the words, an `off` one greyed and not to be picked;
  // it reads no save — the purse is read here, as each line is said, so a reply bought earlier in the same talk
  // counts.) Every district's talk takes this road, a talkTo's script too (it runs its talk through ctx.runTalk).
  const coins = () => Number(game.state.getState?.()?.coins) || 0;
  const markReply = (r) => (r && typeof r === 'object' && Number.isFinite(r.price) && r.price > coins() && !r.off ? { ...r, off: true } : r);
  function runTalk(script, opts) {
    return game.runTalk((t) => {
      const box = { ...t, say: (who, text, o) => t.say(who, text, Array.isArray(o?.replies) ? { ...o, replies: o.replies.map(markReply) } : o) };
      return script(box);
    }, opts);
  }
  runTalk.through = game.runTalk; // (the game's own runTalk, which this hands every talk on to: the benches read it)

  // ----- the save -----
  const bound = bindMartiaState({ getState: game.state.getState, addCoins: game.state.addCoins, today: day });

  const ctx = {
    scene: game.scene,
    world: game.world,
    city,
    quiet,
    player,
    camera: game.camera,
    orbitCam: game.orbitCam,
    toast: game.toast,
    caption: game.caption,
    runTalk,
    talkTo: game.talkTo,
    sfx: game.sfx,
    foes: game.foes,
    arts: game.arts,
    ascent: game.ascent,
    hour: () => game.hour(),
    clock,
    hail,
    later,
    fade,
    sitDown,
    standUp,
    seated: () => sat?.seat ?? null,
    // he is set at a WORLD mark { x, z, facing } (the club's stair door): afoot, facing along it; mounted, horse
    // and all (ride.placeAt). Hold the keys over it with a fade. → whether he was set there.
    moveTo(mark) {
      if (!mark || !Number.isFinite(mark.x) || !Number.isFinite(mark.z)) return false;
      if (player.riding) return ride.placeAt(mark);
      if (sat) standUp();
      setAt(mark.x, mark.z);
      if (Number.isFinite(mark.facing)) player.faceToward?.(mark.x + Math.sin(mark.facing), mark.z + Math.cos(mark.facing));
      game.orbitCam?.snap?.();
      return true;
    },
    ride,
    // The panels a district may open: 'smith', 'board' and 'map', and no other (the lead's ruling R1). The
    // body's part — the pointer let go, the panel raised — is main.js's own opener, handed in; an id that is
    // none of the three never reaches it.
    openPanel(id) {
      const PANELS = ['smith', 'board', 'map'];
      if (!PANELS.includes(id) || !game.openPanel) return false;
      return game.openPanel(id) !== false; // (an opener that answers nothing has opened it)
    },
    facts: () => game.facts(),
    state: {
      spendCoins: game.state.spendCoins,
      addCoins: game.state.addCoins,
      commit: game.state.commit,
      martiaSave: bound.martiaSave,
      dayCount: bound.dayCount,
      purseLeft: bound.purseLeft,
      purseWin: bound.purseWin,
      rankStep,
      hasMet: game.state.hasMet,
      meet: game.state.meet,
      getState: game.state.getState,
    },
  };

  // ----- the districts -----
  let mended = false;
  const words = []; // the districts' own test-world words, as their rows were handed on
  for (const row of table) {
    try {
      const d = row.create(ctx);
      if (!d || d.id !== row.id) throw new Error(`it must come back with the id '${row.id}'`);
      for (const k of MUST) if (typeof d[k] !== 'function') throw new Error(`it has no ${k}()`);
      for (const k of MAY) if (k in d && typeof d[k] !== 'function') throw new Error(`its ${k} is no function`);
      districts[row.id] = d;
      order.push({ id: row.id, site: row.site, d, on: false });
    } catch (e) {
      console.error(`Martia: the district '${row.id}' could not be made and is left out.`, e);
      continue;
    }
    if (!bound.vetSection(row.id, (section) => districts[row.id].vet(section))) mended = true;
    if (row.commands?.length) {
      game.addCommands?.(row.commands);
      for (const c of row.commands) if (c?.name) words.push(String(c.name));
    }
  }
  if (mended) game.state.commit('martia'); // (a section that failed its vet is {} from here on)
  // what a reload cut short is given back now (each district's own to do, from its section's `open`)
  for (const o of order) abortOne(o, 'reload');

  // The meeting rooms share neither the streets' collisions nor their E targets.
  // Only the smith has the callback for a successful fingerprint.
  const hideouts = createHideouts(ctx, game.roomCamera, () => busy() || holding());
  districts.smith?.setDragicEntrance?.(hideouts.fromForge);

  const action = { id: '', label: '', martia: true, x: 0, z: 0, spot: null };
  function nearest() {
    if (hideouts.room) return hideouts.nearest();
    const p = player.pos;
    if (!city.holds(p.x, p.z)) return null;
    const riding = !!player.riding;
    let best = null;
    let bestD = Infinity;
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      if (s.off || !districts[s.district]) continue;
      if (sat && s.district !== sat.district) continue;
      if (sat && s.seat && s.seat === sat.seat) continue; // (never his own seat: he is on it — R37)
      if (riding && s.kind !== 'race') continue; // (in the saddle E gets him down — but for the steward's line)
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (d < s.radius && d < bestD) {
        best = s;
        bestD = d;
      }
    }
    if (!best) return !riding && !sat ? hideouts.nearest() : null;
    action.id = best.id;
    action.label = best.label;
    action.x = best.x;
    action.z = best.z;
    action.spot = best;
    return action;
  }

  function interact(a) {
    if (a?.hideout) return hideouts.interact(a);
    const spot = a?.spot;
    const d = spot && !spot.off ? districts[spot.district] : null;
    if (!d) return false;
    try {
      return d.interact(spot) !== false;
    } catch (e) {
      fault(spot.district, 'interact()', e);
      return false;
    }
  }

  function update(dt) {
    ran += dt;
    if (hideouts.room) {
      tag = null;
      stepTimers(dt);
      hideouts.update(dt);
      return;
    }
    const p = player.pos;
    // the city holds him: in at the walls' line, out only CITY_MARGIN beyond it
    const gap = city.gap(p.x, p.z);
    if (!visit && gap < 0) beginVisit();
    else if (visit && gap > CITY_MARGIN) endVisit();
    if (visit) {
      peaceRule(p);
      paceRule(p);
      hideRule(true);
      hideouts.hint();
    }
    // up off his seat by a movement key (player.js): stood at seat.stand, and the seat's district told
    if (sat && player.mode !== undefined && player.mode !== 'desk') {
      const was = sat;
      sat = null;
      unseatBody(was.seat);
      const o = order.find((x) => x.id === was.district);
      if (o) abortOne(o, 'stood');
    }
    groundRule(p.x, p.z);
    if (tag && (tag.left -= dt) <= 0) tag = null;
    stepTimers(dt);
    for (const o of order) {
      if (dead.has(o.id)) continue;
      try {
        o.d.update(dt);
      } catch (e) {
        fault(o.id, 'update()', e);
      }
    }
  }

  // R39: the figures drawn in the view, at most FIGURES_IN_VIEW (see FIGURES_IN_VIEW above)
  const capped = new Map(); // a hidden figure's group → [[object, its layers' mask as it was]]
  const capFrustum = new THREE.Frustum();
  const capM = new THREE.Matrix4();
  const capEye = new THREE.Vector3();
  const capAt = new THREE.Vector3();
  const capBox = new THREE.Box3();
  const capList = [];
  let overCap = 0; // frames in which more than FIGURES_IN_VIEW stood within FIGURE_CAP_BEYOND (never, by the sweep)
  let cappedMost = 0;
  function capHide(g) {
    let masks = capped.get(g);
    if (!masks) capped.set(g, (masks = []));
    g.traverse((o) => {
      if (!(o.layers.mask & 1)) return; // (already off layer 0: its own, or hidden here before)
      masks.push([o, o.layers.mask]);
      o.layers.disable(0);
    });
  }
  function capShow(g) {
    for (const [o, mask] of capped.get(g) ?? []) o.layers.mask = mask;
    capped.delete(g);
  }
  function capFigures(camera) {
    const live = city?.live;
    // what left the city's tree (a district took a figure away) or a hidden figure's object that left it: put back
    for (const [g, masks] of capped) {
      let inTree = false;
      for (let o = g; o; o = o.parent) if (o === live) inTree = true;
      if (!inTree || !camera) {
        capShow(g);
        continue;
      }
      for (let i = masks.length - 1; i >= 0; i--) {
        let o = masks[i][0];
        while (o && o !== g) o = o.parent;
        if (o === g) continue;
        masks[i][0].layers.mask = masks[i][1];
        masks.splice(i, 1);
      }
    }
    if (!live || !camera) return;
    camera.updateMatrixWorld();
    capFrustum.setFromProjectionMatrix(capM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    camera.getWorldPosition(capEye);
    capList.length = 0;
    const walk = (o) => {
      if (!o.visible) return;
      if (o.name?.startsWith('townfolk:')) {
        o.getWorldPosition(capAt);
        const horse = o.name.startsWith('townfolk:rider');
        const hw = horse ? CAP_BODY.horseHalf : CAP_BODY.half;
        capBox.min.set(capAt.x - hw, capAt.y - 0.1, capAt.z - hw);
        capBox.max.set(capAt.x + hw, capAt.y + (horse ? CAP_BODY.horseTall : CAP_BODY.tall), capAt.z + hw);
        if (capFrustum.intersectsBox(capBox)) capList.push({ g: o, d: capAt.distanceTo(capEye) });
        else if (capped.has(o)) capShow(o);
        return;
      }
      for (const c of o.children) walk(c);
    };
    walk(live);
    for (const [g] of capped) if (!capList.some((f) => f.g === g)) capShow(g); // (hidden, then out of the view)
    capList.sort((a, b) => a.d - b.d);
    let drawn = 0;
    let near = 0;
    for (const f of capList) {
      const was = capped.has(f.g);
      const room = drawn < FIGURES_IN_VIEW - (was ? FIGURE_CAP_SLACK : 0);
      if (room || f.d <= FIGURE_CAP_BEYOND) {
        if (f.d <= FIGURE_CAP_BEYOND) near++;
        drawn++;
        if (was) capShow(f.g);
      } else capHide(f.g);
    }
    if (near > FIGURES_IN_VIEW) overCap++;
    cappedMost = Math.max(cappedMost, capped.size);
  }

  // the tag of a hail, placed after the camera has settled (as main.js places the E prompt)
  const tagAt = new THREE.Vector3();
  let tagShown = null; // the call-out whose words the tag holds (null: none) — a NEW one is written in, even when
  // no frame saw the last one end (the eye away: main.js `if (!away) martia.frame(camera)`)
  function frame(camera) {
    capFigures(camera); // R39
    if (!tag || !camera) {
      if (tagShown) showHail(null);
      tagShown = null;
      return;
    }
    if (tagShown !== tag) showHail(tag.text);
    tagShown = tag;
    camera.updateMatrixWorld?.();
    tagAt.set(tag.x, tag.y, tag.z).project(camera);
    const w = globalThis.innerWidth ?? 0;
    const h = globalThis.innerHeight ?? 0;
    if (tagAt.z > 1 || Math.abs(tagAt.x) > 1.1 || Math.abs(tagAt.y) > 1.1) placeHail(null);
    else placeHail([(tagAt.x * 0.5 + 0.5) * w, (-tagAt.y * 0.5 + 0.5) * h]);
  }

  function busy() {
    for (const o of order) {
      if (dead.has(o.id) || !o.d.busy) continue;
      try {
        if (o.d.busy()) return true;
      } catch (e) {
        fault(o.id, 'busy()', e);
      }
    }
    return false;
  }

  function abortAll(reason) {
    hideouts.abort();
    dropTimers();
    held = false;
    keysTaken = false; // (let go, not handed back: whoever cut it short has the keys — see THE KEYS above)
    pace = null;
    onCourse = false;
    tag = null;
    for (const o of order) abortOne(o, reason);
    standUp(); // (whoever sat him has let go by now)
    if (reason === 'travel') endVisit(); // (he is going from here: what was before is put back now)
  }

  const api = {
    id: 'martia',
    ready: null,
    city,
    ctx,
    districts,
    get room() { return hideouts.room; },
    veil: hideouts.veil,
    castAtSeal: (art) => hideouts.room ? hideouts.castAtSeal(art) : districts.smith?.castAtSeal?.(art),
    nearest,
    interact,
    update,
    frame,
    busy,
    holdsKeys: () => holding(),
    abortAll,
    words,
    setClock(date) {
      // a Date, or anything `new Date()` reads; nothing, or a date that reads as no time at all, lets the clock run
      const at = date ? new Date(date).getTime() : NaN;
      pinned = Number.isFinite(at) ? at : null;
    },
    state: () => ({
      quiet,
      districts: Object.keys(districts),
      dead: [...dead],
      seated: sat?.district ?? null,
      timers: timers.length + fades.length,
      hails,
      held,
      pace,
      onCourse,
      pinned: pinned !== null,
      // (CORE-body's readings)
      inside: !!visit,
      hidden: hidden.size,
      hail: tag ? tag.text : null,
      dark: dimmed,
      // (R39, LOOK: the figures hidden by the cap now, the most ever, and the frames that held more than 15 within 30)
      capped: capped.size,
      cappedMost,
      overCap,
    }),
  };
  api.ready = Promise.resolve(api);
  for (const o of order) if (!(o.id in api)) api[o.id] = o.d;

  // ----- the smith's panel: the parchment is in the first load (index.html, panels.js); what fills it is here -----
  if (districts.smith && game.hostPanel) {
    try {
      let view = null;
      const el = game.hostPanel('smith', { open: () => view?.open(), close: () => view?.close() });
      if (el) view = initSmith(el, { ctx, smith: districts.smith });
    } catch (e) {
      console.error('Martia: the smith’s panel could not be made.', e);
    }
  }

  // the smoke suite's handle: the glue itself, each district under its id
  if (typeof window !== 'undefined' && window.__game) window.__game.martia = api;
  return api;
}
