import { rankStep } from '../state/paths.js';
import { bindMartiaState } from '../state/martiaState.js';
import { todayStr } from '../state/dates.js';
import { initSmith } from '../ui/smith.js';
import { createSmith, COMMANDS as SMITH_COMMANDS } from './smith.js';
import { createDining, COMMANDS as DINING_COMMANDS } from './dining.js';
import { createClub, COMMANDS as CLUB_COMMANDS } from './club.js';
import { createContest, COMMANDS as CONTEST_COMMANDS } from './contest.js';
import { createRace, COMMANDS as RACE_COMMANDS } from './race.js';
import { createStalls, COMMANDS as STALLS_COMMANDS } from './stalls.js';

// THE GLUE — what happens in Martia, and the only file of it main.js talks to (through the little static
// front src/martia/door.js, which begins this once the city stands). LAZY: part of the one Martia chunk
// (src/martia/entry.js). Owner: CORE. Laid by the wiring commit (2026-12-07): the frame is real — the ctx,
// the districts' table, the one list of spots, E's dispatch, the timers, abortAll, the pinned clock — and
// what needs the BODY's work is an honest no-op marked `// CORE:`.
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
//                   that is not `off` and whose district is sound; while seated only the seated district's; in
//                   the saddle only a spot of kind 'race'. ONE object, re-used: read it, do not keep it.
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
//   }
//
//   `game` is what main.js hands the door: { scene, world, player, camera, orbitCam, toast, caption, runTalk,
//   talkTo, talking, sfx, foes, arts, ascent, hour, clock, facts, openPanel, hostPanel, addCommands,
//   state: { spendCoins, addCoins, commit, hasMet, meet, getState }, quiet? } — world.martia.handle must stand.
//
//   ctx — EXACTLY these members (the master design §3; scripts/bench/martia-contract.node.mjs holds the list):
//     scene, world, city, quiet, player, camera, orbitCam, toast, caption, runTalk, talkTo, sfx, foes, arts, ascent
//     hour()        → 0..24 as the sky shows it
//     clock()       → a Date: the cart's clock (it runs on under &hour=), or the one setClock pinned
//     hail(who, text, at) → was it let through. THE ONE limiter of every call-out: at most one in 6 s city-wide,
//                   never while a talk is open, never when quiet. (The tag over the head is CORE's to draw.)
//     later(seconds, fn) → cancel(). fn is called once, after that many seconds of martia.update(dt)
//     fade(seconds) → a Promise of true (the time ran out) or false (abortAll dropped it). Both are counted in
//                   martia.update(dt): they stand still under a panel and on a journey; abortAll() drops them.
//     sitDown(seat) → bool, standUp(), seated() → seat | null   seat = a spot's own `seat`: WORLD { x, z, facing,
//                   stand: { x, z } }. The glue owns who is seated (nearest() offers only that district's spots).
//     moveTo(mark)  sets him at a WORLD mark { x, z, facing }
//     ride          { mounted() → bool, placeAt(mark), hold(bool), paceCap(n | null), onCourse(bool) }
//     openPanel(id) → opened. EXACTLY three ids go on to the game's own opener (the lead's ruling R1): 'smith'
//                   (the smithy's own panel), 'board' (the Quest Board — the very panel the village's board
//                   opens) and 'map' (the Map). Any other id, or a game with no opener: false, and nothing opens.
//                   True once the game has been asked — unless its opener itself answers false (main.js's
//                   answers nothing today, so: true). The SPOTS that open the last two are STRIP's `city-board`
//                   and `city-map` — never `board`: main.js keys the village's waymark on that id.
//     facts()       the householders' reading of his real day (folk/householdTalk.js facts)
//     state         { spendCoins, addCoins, commit, martiaSave, dayCount, purseLeft, purseWin, rankStep, hasMet,
//                   meet, getState } — commit(reason = 'martia') SAVES (state.js commitMartia; the test world's
//                   own `commit` does nothing in real play); the middle five are martiaState.js's, bound to the
//                   live save with "today" read from ctx.clock()
//
// A DISTRICT is made from DISTRICT_TABLE inside try/catch: one that throws, or comes back without the whole
// shape, is logged once and left out — the rest still load; one that throws later (update, interact, abort,
// busy) is logged once and left alone from then on, its spots no longer offered. As each is made: its section
// of the save is vetted (vet(section) false or throwing → {}), it is told abort('reload') ONCE — the moment to
// give back what a reload cut short (state.martia.<id>.open) — and its COMMANDS go to the test world.
//
// Nothing here may pay or sell XP, streak or stamina (the sacred rule).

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
  }

  // ----- the clock -----
  let pinned = null;
  const clock = () => (pinned !== null ? new Date(pinned) : game.clock()); // (null alone means "not pinned": 0 is a time)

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
  function fade(seconds) {
    // CORE: the screen itself goes dark and comes back here (main.js's #fade); today only the time is kept.
    return new Promise((done) => fades.push({ left: Math.max(0, Number(seconds) || 0), done }));
  }
  function stepTimers(dt) {
    for (let i = timers.length - 1; i >= 0; i--) {
      const t = timers[i];
      if ((t.left -= dt) > 0) continue;
      timers.splice(i, 1);
      try {
        t.fn();
      } catch (e) {
        console.error('Martia: something set for later failed.', e);
      }
    }
    for (let i = fades.length - 1; i >= 0; i--) {
      const f = fades[i];
      if ((f.left -= dt) > 0) continue;
      fades.splice(i, 1);
      f.done(true);
    }
  }
  function dropTimers() {
    timers.length = 0;
    for (const f of fades.splice(0)) f.done(false);
  }

  // ----- the one limiter of every call-out -----
  let ran = 0; // seconds of update(dt) so far
  let hailedAt = -Infinity;
  let hails = 0;
  function hail(who, text, at) {
    if (quiet || game.talking?.() || ran - hailedAt < HAIL_EVERY) return false;
    hailedAt = ran;
    hails++;
    // CORE: a tag of 3.5 s over the head at `at` (WORLD { x, z }) saying `text` for `who`, placed in frame(camera).
    return true;
  }

  // ----- who is seated -----
  let sat = null; // { seat, district }
  // CORE: the body's part of sitting down — he is set on the seat, facing along it, the keys' walk withheld
  // until a movement key stands him up (→ standUp(), and that district's abort('stood')). Until it is written
  // nobody can be sat: this answers false, and so does ctx.sitDown.
  const seatBody = (seat) => false;
  // CORE: …and of standing up: he is set at seat.stand.
  const unseatBody = (seat) => {};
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
    // CORE: horse and rider stood at a WORLD mark, facing along it, speed 0.
    placeAt(mark) {},
    hold(on) {
      held = !!on;
    },
    paceCap(n) {
      pace = Number.isFinite(n) ? n : null; // (read by paceRule, below)
    },
    onCourse(on) {
      onCourse = !!on;
    },
  };

  // ----- the rules of §4, asked every step with whether the city holds him -----
  // CORE: PEACE (§0.13). Inside the walls player.peaceful is on — "No fighting in Martia's streets. The Dented
  // Helm keeps a ring for that." — except where city.roomAt(x, y, z)?.peace === false (the club's duelling
  // floor, the smith's yard); a 3-unit margin at the wall against flicker; the first Shift of a visit draws
  // one friendly word from a guard. Today: nothing.
  function peaceRule(inside) {}
  // CORE: PACE. Mounted inside the walls she goes no faster than a trot: player.paceCap = 6 wherever the city
  // holds him, null while `onCourse`, a district's own `pace` over both. Today: nothing.
  function paceRule(inside) {}
  // CORE: HIDE. While the city holds him every entry of game.world.home is hidden (h.show(false)), and shown
  // again as he leaves; the land, the backdrop forest, the roadside and the Foregate stay. Today: nothing.
  function hideRule(inside) {}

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

  // ----- the save -----
  const bound = bindMartiaState({ getState: game.state.getState, addCoins: game.state.addCoins, today: () => todayStr(clock()) });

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
    runTalk: game.runTalk,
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
    // CORE: he is set at a WORLD mark { x, z, facing } (the club's stair door), the keys held through a fade.
    moveTo(mark) {},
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
    if (row.commands?.length) game.addCommands?.(row.commands);
  }
  if (mended) game.state.commit('martia'); // (a section that failed its vet is {} from here on)
  // what a reload cut short is given back now (each district's own to do, from its section's `open`)
  for (const o of order) abortOne(o, 'reload');

  const action = { id: '', label: '', martia: true, x: 0, z: 0, spot: null };
  function nearest() {
    const p = player.pos;
    if (!city.holds(p.x, p.z)) return null;
    const riding = !!player.riding;
    let best = null;
    let bestD = Infinity;
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      if (s.off || !districts[s.district]) continue;
      if (sat && s.district !== sat.district) continue;
      if (riding && s.kind !== 'race') continue; // (in the saddle E gets him down — but for the steward's line)
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (d < s.radius && d < bestD) {
        best = s;
        bestD = d;
      }
    }
    if (!best) return null;
    action.id = best.id;
    action.label = best.label;
    action.x = best.x;
    action.z = best.z;
    action.spot = best;
    return action;
  }

  function interact(a) {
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
    const p = player.pos;
    const inside = city.holds(p.x, p.z);
    peaceRule(inside);
    paceRule(inside);
    hideRule(inside);
    groundRule(p.x, p.z);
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

  // CORE: the tags of hail() are placed here, after the camera has settled.
  function frame(camera) {}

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
    dropTimers();
    held = false;
    for (const o of order) abortOne(o, reason);
    standUp(); // (whoever sat him has let go by now)
  }

  const api = {
    id: 'martia',
    ready: null,
    city,
    ctx,
    districts,
    nearest,
    interact,
    update,
    frame,
    busy,
    holdsKeys: () => held,
    abortAll,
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
