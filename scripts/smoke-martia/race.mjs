// MARTIA'S SMOKE SCENARIOS `race*` — the racecourse in the running game (the RACE builder's file). The runner,
// scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is the HOW-TO. This file imports nothing
// from the runner; it imports the racecourse's own words and numbers (src/martia/data/race.js, pure data) so that what
// it looks for is what the game says.
//
//   race         Bess stood at the start line and him up, then both placed at the rail by the steward; the clock
//                pinned at 14:30 on June 3; in the saddle E offers
//                “Talk to the steward” (nearest() is the steward, kind 'race'); E, “Enter the stakes race.”, his
//                “Two laps, five horses…” (the page's own loop held off the city from before the talk: __rc.freeze);
//                then the race stepped by hand in ONE evaluate (G.player.update and the glue's own update only; the
//                fade, the count and every caption said in it are seen), ridden down the centre-line at a full
//                gallop (W and Shift dispatched as the flag falls; the camera's yaw turned along the lane): the fee
//                taken as the count begins (coins 45), the keys held through the count, her pace not capped on the course, two laps
//                counted, he places THIRD (every date's field is dealt so; June 3's has 2.0 s either side of a clean
//                centre-line run, so a late flag or a drift does not move it), the course pays 5 through the purse (coins
//                50 again, the toast “The course pays you 5 coins.”), the save's martia.race.last is third with no
//                fee open and the day's try is used (martia.day.n['race.stakes'] 1); the riders are home in a while
//   race-trial   the test world's word through the district (`race go`, then `race trial`): he is stood at the line,
//                one lap at a full gallop on the centre-line, its time within 2% of the lap's 289.6 over a gallop from a
//                stand (21.86 s), “One lap in …” captioned, the best lap stored; ridden out of the gate, the city's trot
//                binds her again (paceCap 6)
//   race-cut     the stakes begun by E, then he gets down from her mid-race: the race is off, the 5 coins come back
//                (coins 50, the stored save too, no fee open), “The race is off. Your 5 coins are back.” captioned,
//                the keys his own; E again: the stakes race is used for the day (“You’ve run today’s stakes race…”)
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned with
// window.__game.martia.setClock (the runner's rule 3), quiet (rule 5: no riders' lap of their own). A talk is walked by
// clicking the talk box's own buttons and line, never by timing; a race is stepped by hand inside one evaluate (rule 2).
//
// NOT RUN by its author (builders start no browser): `node scripts/smoke-martia.mjs --list` lists it; the lead runs it.

import { DATA } from '../../src/martia/data/race.js';

const { NUMBERS, TALK, CALLS, LABELS } = DATA;
const say = (s) => JSON.stringify(s);
const NAME = 'Wat'; // (the runner's save: name 'Wat' unless told otherwise — the steward greets him by it)
const fill = (text, vals) => String(text).replace(/\{([a-z]+)\}/gi, (m, k) => (vals[k] !== undefined ? String(vals[k]) : m));
const GALLOP = 14; // CONFIG.travel.ride.gallop
const ACCEL = 6; // CONFIG.travel.ride.accel
const timeFor = (d, v, a = ACCEL) => (d <= (v * v) / (2 * a) ? Math.sqrt((2 * d) / a) : v / a + (d - (v * v) / (2 * a)) / v);

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__rc)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const d = () => G.martia.districts.race;
  const site = () => G.martia.city.sites.racecourse;
  const box = () => {
    const b = document.getElementById('talk');
    return {
      shown: !!b && !b.classList.contains('hidden'),
      form: b?.dataset.talk ?? null,
      who: b?.querySelector('[data-talk-who]')?.textContent ?? '',
      line: b?.querySelector('[data-talk-line]')?.textContent ?? '',
      // (a reply's own words are its <span>: the button also holds its key number and, if priced, its price)
      replies: [...(b?.querySelectorAll('[data-reply]') ?? [])].map((r) => ({ text: (r.querySelector('span') ?? r).textContent, off: r.getAttribute('aria-disabled') === 'true' })),
    };
  };
  let camYaw = 0;
  // THE PAGE'S OWN LOOP held off the city (freeze(true)): between two evaluates the page runs on by itself, and in
  // the gap between the talk's end and the ride's evaluate it could run the fade and the whole count, so the flag fell
  // with no key down (seen in the checker's run). Held, the city moves only when these helpers step it (`tick`, the
  // glue's own update); rideOut lets it go again at its end. (The door calls glue.update by name each frame.)
  if (!G.martia.__rcUpdate) G.martia.__rcUpdate = G.martia.update;
  const tick = G.martia.__rcUpdate;
  let frozen = false;
  G.martia.update = (dt) => (frozen ? undefined : tick(dt));
  const freeze = (on) => {
    frozen = !!on;
    return true;
  };
  const steps = (n, dt = STEP) => {
    for (let i = 0; i < n; i++) {
      G.player.update(dt, camYaw, G.colliders);
      tick(dt);
    }
  };
  const pin = (y, mo, day, h, mi) => {
    G.martia.setClock(new Date(y, mo, day, h, mi, 0));
    return true;
  };
  // Bess stood at a WORLD mark, him beside her and up (as city.mjs puts him up)
  const standHer = (mark) => {
    G.horse.stand({ x: mark.x, z: mark.z, facing: mark.facing });
    const s = G.horse.steed();
    G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
    G.player.setEnabled(true);
    G.horse.mount();
    return true;
  };
  // horse and rider at the rail by the steward (the glue's own placeAt), and a half-second stepped: what E would do
  const atRail = () => {
    const ok = G.martia.ctx.ride.placeAt(site().marks.railside);
    camYaw = site().marks.railside.facing + Math.PI;
    steps(30);
    const a = G.martia.nearest();
    return { ok, near: a ? a.id : null, kind: a?.spot?.kind ?? null, label: a?.label ?? null };
  };
  // the scripted rider: the camera turned so W points along the lane wanted (its tangent, bent back toward it by how
  // far off it she is, no more than 0.35 rad); W and Shift held from the flag. (The track's frame: the oval place.)
  const O = () => site().places.oval;
  function headingFor(lane) {
    const o = O();
    const ux = Math.sin(o.facing);
    const uz = Math.cos(o.facing);
    const wx = Math.cos(o.facing);
    const wz = -Math.sin(o.facing);
    const s = G.player.riding;
    const a = (s.x - o.x) * ux + (s.z - o.z) * uz;
    const b = (s.x - o.x) * wx + (s.z - o.z) * wz;
    const H = o.straight / 2;
    const R = o.bendR + lane;
    let ta, tb, oa, ob, err;
    if (Math.abs(a) > H) {
      const ra = a - Math.sign(a) * H;
      const r = Math.hypot(ra, b) || 1;
      err = r - R;
      [ta, tb, oa, ob] = [b / r, -ra / r, ra / r, b / r];
    } else if (b > 0) {
      err = b - R;
      [ta, tb, oa, ob] = [1, 0, 0, 1];
    } else {
      err = -b - R;
      [ta, tb, oa, ob] = [-1, 0, 0, -1];
    }
    const k = Math.max(-0.35, Math.min(0.35, 0.6 * err));
    const da = ta - k * oa;
    const db = tb - k * ob;
    return Math.atan2(da * ux + db * wx, da * uz + db * wz);
  }
  const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true }));
  // step the race of his to its end (or `cutAt` seconds after the flag: then `cut()` is done), at a full gallop on
  // `lane`; → what was seen. `said` is every caption put up while it stepped: window.__seen cannot keep them, as its
  // MutationObserver reads #caption only after this one evaluate is over, when every record shows the last caption.
  function rideOut({ lane = 0, cutAt = null, cut = null, max = 200 } = {}) {
    const dt = STEP;
    const seen = { coinsInCount: null, heldInCount: null, capOnCourse: 'unread', phases: [], t: 0, cutDone: false, said: [] };
    const capEl = document.getElementById('caption');
    let cap = capEl?.textContent ?? '';
    let pressed = false;
    while (d().busy() && seen.t < max) {
      const r = d().state().run;
      if (r && !seen.phases.includes(r.phase)) seen.phases.push(r.phase);
      if (r?.phase === 'count' && seen.coinsInCount === null) {
        seen.coinsInCount = G.getState().coins;
        seen.heldInCount = G.martia.state().held;
      }
      if (r?.phase === 'run' && G.player.riding) {
        if (!pressed) {
          key('keydown', 'ShiftLeft');
          key('keydown', 'KeyW');
          pressed = true;
        }
        camYaw = headingFor(lane) + Math.PI;
        if (r.t > 2 && seen.capOnCourse === 'unread') seen.capOnCourse = G.player.paceCap ?? null;
        if (cutAt !== null && r.t > cutAt && !seen.cutDone) {
          seen.cutDone = true;
          cut();
        }
      }
      G.player.update(dt, camYaw, G.colliders);
      tick(dt);
      seen.t += dt;
      if (capEl && capEl.textContent !== cap) seen.said.push((cap = capEl.textContent));
    }
    key('keyup', 'KeyW');
    key('keyup', 'ShiftLeft');
    freeze(false);
    const st = d().state();
    const saved = JSON.parse(localStorage.getItem('crownbound_save') || 'null');
    return { ...seen, busy: d().busy(), last: st.last, timers: st.timers, coins: G.getState().coins, saved: { coins: saved?.coins ?? null, race: saved?.martia?.race ?? null, day: saved?.martia?.day ?? null }, held: G.martia.state().held, enabled: G.player.isEnabled?.() ?? null };
  }
  window.__rc = { box, steps, pin, standHer, atRail, rideOut, freeze, d, site };
  return true;
}

// ---------------------------------------------------------------- helpers on this side
async function begin(t, save) {
  await t.page.setViewport({ width: 1280, height: 720 });
  await t.seed(t.save(save));
  await t.load('');
  if (!t.want(await t.until(() => !!window.__game?.martia && !!window.__game?.realm), 'the game never published __game')) return false;
  await t.g(() => {
    const G = window.__game;
    const sp = G.realm.FOREGATE.spawn;
    G.player.respawn(sp.x, sp.z);
    G.player.setEnabled(true);
    return true;
  });
  const ready = await t.g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 90000))]));
  if (!t.want(ready, 'the city was never built (__game.martia.ready did not settle in 90 s)')) return false;
  const has = await t.g(() => !!window.__game.martia.districts?.race && !!window.__game.martia.city?.sites?.racecourse);
  if (!t.want(has, 'the city has no race district or no racecourse site')) return false;
  return t.g(pageHelpers);
}
// Bess stood on the course at the start line (the lane is clear either side of her, so he can walk round to her near
// side and get up; stood at the rail, he was put on the walk beyond it and never reached her), him up, then horse and
// rider placed at the rail by the steward: E offers the steward
async function upAtTheRail(t) {
  await t.g(() => {
    window.__rc.pin(2026, 5, 3, 14, 30);
    return window.__rc.standHer(window.__rc.site().marks.line);
  });
  if (!t.want(await t.until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 20000), 'he never got up on Bess')) return null;
  const at = await t.g(() => window.__rc.atRail());
  t.want(at.ok && at.near === 'steward' && at.kind === 'race' && at.label === LABELS.steward, `at the rail in the saddle E would do ${say(at)}`);
  return at;
}

// walk a talk through by its own buttons (as contest.mjs does): `picks` answers the lines that ask, in order
async function talkThrough(t, picks = []) {
  const heard = [];
  const queue = [...picks];
  for (let n = 0; n < 16; n++) {
    const up = await t.until(() => {
      const b = document.getElementById('talk');
      return !!b && !b.classList.contains('hidden') && (b.dataset.talk === 'writing' || b.dataset.talk === 'ready');
    }, null, n === 0 ? 6000 : 2500);
    if (!up) break;
    await t.g(() => {
      const b = document.getElementById('talk');
      if (b.dataset.talk === 'writing') b.querySelector('[data-talk-line]').click();
      return true;
    });
    if (!(await t.until(() => document.getElementById('talk').dataset.talk === 'ready', null, 4000))) break;
    const now = await t.g(() => window.__rc.box());
    heard.push(now);
    await t.wait(400); // (the talk's SETTLE: a fresh line is deaf for 300 ms)
    if (now.replies.length) {
      const pick = queue.length ? queue.shift() : now.replies.length - 1;
      await t.g((i) => {
        document.querySelector(`#talk [data-reply="${i}"]`)?.click();
        return true;
      }, pick);
    } else {
      await t.g(() => {
        document.querySelector('#talk [data-talk-line]').click();
        return true;
      });
    }
    await t.until((prev) => {
      const b = document.getElementById('talk');
      return b.classList.contains('hidden') || b.dataset.talk !== 'ready' || b.querySelector('[data-talk-line]').textContent !== prev;
    }, now.line, 4000);
  }
  await t.until(() => document.getElementById('talk').classList.contains('hidden') && !document.body.classList.contains('talking'), null, 4000);
  return heard;
}
async function pressE(t, picks) {
  const offered = await t.prompt();
  await t.page.keyboard.press('KeyE');
  const heard = await talkThrough(t, picks);
  return { offered, heard };
}
const today = () => new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------- race (the stakes, by E, to the end)
async function race(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 50, horse: { bought: today(), name: 'Bess' } }))) return;
  if (!(await upAtTheRail(t))) return;
  await g(() => window.__rc.freeze(true)); // (the page's own loop held off the city until the ride: see freeze)
  const talk = await pressE(t, [1]);
  want(talk.offered.includes(LABELS.steward), `the prompt at the rail says “${talk.offered}”`);
  want([TALK.hello, fill(TALK.helloNamed, { name: NAME })].includes(talk.heard[0]?.line) && talk.heard[0].replies.map((r) => r.text).includes(TALK.replies.no), `the steward's hello: ${say(talk.heard[0])}`);
  want(talk.heard[1]?.line === TALK.stakesGo, `after “${TALK.replies.stakes}” he said ${say(talk.heard[1])}`);
  const ran = await g(() => {
    window.__rc.steps(1); // (the race begun as the talk ended)
    return window.__rc.rideOut({ lane: 0 });
  });
  // (the page's own loop was held off the city since before the talk: the fade and the count are stepped here)
  want(ran.phases.at(-1) === 'run' && ran.phases[0] !== 'run' && !ran.busy, `the race went ${say(ran.phases)} and ended ${ran.busy ? 'not at all' : 'whole'} in ${ran.t.toFixed(1)} s`);
  want(ran.coinsInCount === 50 - NUMBERS.fee && ran.heldInCount === true, `the fee and the keys as the count began: ${say({ coins: ran.coinsInCount, held: ran.heldInCount })}`);
  want(ran.capOnCourse === null, `her pace was capped on the course: ${ran.capOnCourse}`);
  want(ran.last?.kind === 'stakes' && ran.last.place === 3 && ran.last.paid === 5, `a clean centre-line gallop did not place third and take 5: ${say(ran.last)}`);
  want(ran.coins === 50 && ran.saved.coins === 50, `after third place his coins are ${ran.coins} (stored ${ran.saved.coins}); 50 wanted`);
  want(ran.saved.race?.last?.place === 3 && !ran.saved.race.open && ran.saved.day?.n?.['race.stakes'] === 1 && ran.saved.day.n.purse === 5, `the stored save: ${say(ran.saved)}`);
  want(!ran.held && ran.enabled === true && ran.timers === 0, `after the race the keys are not his (held ${ran.held}, enabled ${ran.enabled}) or a timer is left (${ran.timers})`);
  const toasts = await t.toasts();
  want(toasts.includes(CALLS.fee) && toasts.includes(fill(CALLS.won, { paid: 5 })), `the toasts: ${toasts}`);
  const captions = [await t.captions(), ...ran.said].join(' | ');
  want(CALLS.count.every((c) => ran.said.includes(c)) && ran.said.includes(CALLS.go) && /(You finish|Wat finishes) third in \d+\.\d seconds[.!]/.test(ran.said.join(' | ')), `the captions: ${captions}`);
  // the riders home in a while (they cool off past the line and walk back to the paddock)
  const home = await g(() => {
    window.__rc.steps(30 * 40, 1 / 30);
    return window.__rc.d().state().riders.map((r) => r.mode);
  });
  want(home.every((m) => m === 'rest'), `40 s after the race the riders are ${say(home)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- race-trial (the test world's word, one lap)
async function raceTrial(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 0, horse: { bought: today(), name: 'Bess' } }))) return;
  if (!(await upAtTheRail(t))) return;
  const ran = await g(() => {
    const G = window.__game;
    const fails = [];
    const fail = (m) => {
      fails.push(m);
      throw new Error(m);
    };
    const game = { martia: G.martia, steed: () => G.horse.steed() };
    const go = window.__rc.d().command(['go'], fail, game);
    const s = G.player.riding;
    const line = window.__rc.site().marks.line;
    const atLine = s ? Math.hypot(s.x - line.x, s.z - line.z) : null;
    const trial = window.__rc.d().command(['trial'], fail, game);
    return { go, atLine, trial, fails, ...window.__rc.rideOut({ lane: 0 }) };
  });
  want(ran.go === DATA.COMMAND.done.go && ran.atLine !== null && ran.atLine < 0.01 && ran.trial === DATA.COMMAND.done.trial, `race go / race trial: ${say({ go: ran.go, atLine: ran.atLine, trial: ran.trial, fails: ran.fails })}`);
  const lap = 2 * 60 + 2 * Math.PI * 27; // the centre-line (DESIGN: lap 290)
  const ideal = timeFor(lap, GALLOP);
  want(ran.last?.kind === 'trial' && Math.abs(ran.last.time - ideal) / ideal < 0.02, `the trial's lap took ${ran.last?.time} s, not within 2% of ${ideal.toFixed(2)} s`);
  want(Math.abs((ran.saved.race?.lap ?? 0) - ran.last.time) < 0.01, `the stored best lap is ${ran.saved.race?.lap}`);
  const captions = await t.captions();
  want(/One lap in \d+\.\d seconds\./.test(captions), `the trial's time was not captioned: ${captions}`);
  // ridden out of the gate: the city's trot again
  const out = await g(() => {
    const G = window.__game;
    const m = window.__rc.site().marks.gate;
    G.martia.ctx.ride.placeAt({ x: m.x - Math.sin(m.facing) * 6, z: m.z - Math.cos(m.facing) * 6, facing: m.facing + Math.PI });
    window.__rc.steps(30);
    return { cap: G.player.paceCap ?? null, onCourse: G.martia.state().onCourse };
  });
  want(out.cap === 6 && out.onCourse === false, `off the course her cap is ${say(out)} (the city's trot, 6, wanted)`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- race-cut (got down mid-race: the fee back)
async function raceCut(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 50, horse: { bought: today(), name: 'Bess' } }))) return;
  if (!(await upAtTheRail(t))) return;
  await g(() => window.__rc.freeze(true)); // (as in `race`)
  const talk = await pressE(t, [1]);
  want(talk.heard[1]?.line === TALK.stakesGo, `after “${TALK.replies.stakes}” he said ${say(talk.heard[1])}`);
  const ran = await g(() => {
    window.__rc.steps(1);
    return window.__rc.rideOut({ lane: 0, cutAt: 5, cut: () => window.__game.player.dismount({ atOnce: true }) });
  });
  want(ran.cutDone && !ran.busy && ran.last?.cut === 'dismounted', `got down mid-race: ${say({ cut: ran.cutDone, busy: ran.busy, last: ran.last })}`);
  want((ran.coinsInCount === null || ran.coinsInCount === 45) && ran.coins === 50 && ran.saved.coins === 50 && !ran.saved.race?.open, `the fee was not given back: ${say({ inCount: ran.coinsInCount, coins: ran.coins, saved: ran.saved })}`);
  want(!ran.held && ran.timers === 0, `after the cut the keys are held (${ran.held}) or a timer is left (${ran.timers})`);
  const captions = await t.captions();
  want(captions.includes(CALLS.cutStakes), `the cut was not said: ${captions}`);
  // up again at the rail: the stakes race is used for the day
  if (!(await upAtTheRail(t))) return;
  const again = await pressE(t, [1]);
  want(again.heard[1]?.line === TALK.usedToday, `a second stakes race the same day: ${say(again.heard[1])}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

export const scenarios = {
  race,
  'race-trial': raceTrial,
  'race-cut': raceCut,
};
