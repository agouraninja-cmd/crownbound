// MARTIA'S SMOKE SCENARIOS `dining*` — the four restaurants in the running game (the DINING builder's file). The
// runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is the HOW-TO. This file
// imports nothing from the runner; it imports the restaurants' own words (src/martia/data/dining.js, pure data) so
// that what it looks for is what the game says.
//
//   dining        a man named Wat with 40 coins and 12 HP short, set at a free chair of the Merry Ladle by the
//                 test world's own road (`dine at 1`, the district's command): E offers “Sit down” and seats him;
//                 the waiter, Pip, comes (stepped by hand) and greets him BY NAME; the card is the three dishes,
//                 each with its price, and “Just looking, thanks.”; he orders the first (11 coins); stepped on, the
//                 dish is set down and the coins are gone in the stored save (29) before the second talk opens;
//                 the second talk: the kind toast (no deed yet), “You eat.” — the HP 10 higher there than at the
//                 toast — and a parting line from the house's three; his visit counted (`martia.dining.h.r1.n` 1,
//                 usual `chicken`); never more than 5 figures shown, none in another house
//   dining-brisk  25 coins and 12 HP short at Quick Plate (`dine at 2`): “Soup or stew?” with the card priced; soup
//                 (10); then “Bread? Good.”, “You eat.”, “Next!”; 15 coins in the stored save
//   dining-cut    40 coins at the Merry Ladle: he orders, and stands up (a movement key's road: player.leaveDesk)
//                 while the waiter is on his way to the hatch — no coin gone (in the save too), no `open`, no meal,
//                 not seated, no dish on any table
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned at one in the
// afternoon with window.__game.martia.setClock (the runner's rule 3), quiet (rule 5: the waiters and diners are
// there and answer under quiet). A talk is walked by clicking the talk box's own buttons and line, never by timing;
// the world between the talks is stepped by hand inside one evaluate (rule 2), in short runs with a breath between
// them so that a talk the meal opens can come up. Regen is held off while stepping by hand (the HP moves by the meal
// alone). The node bench (scripts/bench/dining.node.mjs) proves the timings, every chair's way and every cut short.
//
// Not run by its author (builders start no browser). The CHECKER ran it once (2026-12-15, a private snapshot's build):
// `dining` and `dining-cut` passed; `dining-brisk` failed on its own timing (talkThrough read Bram's two talks as
// one, so "the bowl never came"), and was mended here — `{ one: true }`, the 20 ms breaths, and 12 HP short (a hale
// man also hears COMMON.hale) — but not run again (a checker runs the scenarios once).
// `node scripts/smoke-martia.mjs --list` lists it; the lead runs it.

import { DATA } from '../../src/martia/data/dining.js';

const say = (s) => JSON.stringify(s);
const D = DATA;

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__dining)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const M = G.martia;
  const d = () => M.districts.dining;
  const box = () => {
    const b = document.getElementById('talk');
    return {
      shown: !!b && !b.classList.contains('hidden'),
      form: b?.dataset.talk ?? null,
      who: b?.querySelector('[data-talk-who]')?.textContent ?? '',
      line: b?.querySelector('[data-talk-line]')?.textContent ?? '',
      replies: [...(b?.querySelectorAll('[data-reply]') ?? [])].map((r) => ({ text: r.textContent, off: r.getAttribute('aria-disabled') === 'true' })),
      hp: G.player.hp,
      coins: G.getState().coins,
    };
  };
  let worst = 0;
  let stray = 0;
  // n steps by hand: his body (regen held off), then the city (the glue's timers, every district); the figures watched
  const steps = (n) => {
    for (let i = 0; i < n; i++) {
      G.player.lastHurtAt = G.player.time;
      G.player.update(STEP, 0, G.colliders);
      M.update(STEP);
      const s = d().state();
      worst = Math.max(worst, s.shown);
      if (Object.entries(s.shownBy).some(([h, k]) => k > 0 && h !== s.active && h !== s.meal?.h)) stray++;
    }
  };
  const talkUp = () => {
    const b = document.getElementById('talk');
    return !!b && !b.classList.contains('hidden');
  };
  // stepped by hand in runs of a tenth of a second, a breath between them (the meal's talk is a promise), until
  // `what` holds: 'talk' (the talk box is up), 'phase:<name>' (the meal's phase), 'done' (no meal) → seconds stepped
  const stepUntil = async (what, most = 90) => {
    const holds = () => {
      const m = d().state().meal;
      if (what === 'talk') return talkUp();
      if (what === 'done') return !m;
      if (what.startsWith('phase:')) return m?.phase === what.slice(6);
      return false;
    };
    let t = 0;
    while (t < most && !holds()) {
      steps(6);
      t += 0.1;
      // (a breath of real time: main.js's talkTo holds a new talk back 280 ms of REAL time after the last one closed,
      // and the meal asks again only every NUMBERS.retry of game time, NUMBERS.retries times)
      await new Promise((r) => setTimeout(r, 20));
    }
    return { t: +t.toFixed(1), held: holds(), meal: d().state().meal };
  };
  // the test world's road to a free chair of house n (the district's own command), and E offered there
  const at = (n) => {
    const said = d().command(['at', String(n)], (line) => {
      throw new Error(line);
    });
    steps(30);
    const a = M.nearest();
    return { said, near: a ? a.id : null, label: a ? a.label : null, house: a?.spot?.data?.house ?? null };
  };
  // E: the offered chair handed to the glue, as main.js hands it
  const press = () => {
    const a = M.nearest();
    const ok = !!a && M.interact(a);
    steps(2);
    return { ok, seated: M.ctx.seated() !== null, id: a ? a.id : null };
  };
  const pin = (y, mo, day, h, mi) => {
    M.setClock(new Date(y, mo, day, h, mi));
    steps(10);
    return d().state();
  };
  const saved = () => JSON.parse(localStorage.getItem('crownbound_save') || 'null');
  const dishes = () => M.city.live.children.filter((c) => c.name?.startsWith('dining-dish')).length;
  const watched = () => ({ worst, stray });
  window.__dining = { box, steps, stepUntil, at, press, pin, d, saved, dishes, watched };
  return true;
}

// ---------------------------------------------------------------- helpers on this side
// the page, a save seeded, the game loaded, him respawned at the Foregate (which starts the city's load) and the city
// built; then the helpers in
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
  const has = await t.g(() => !!window.__game.martia.districts?.dining && !!window.__game.martia.city?.sites?.restaurants);
  if (!t.want(has, 'the city has no dining district or no restaurants site')) return false;
  await t.g(pageHelpers);
  await t.g(() => window.__dining.pin(2026, 5, 3, 13, 0) && true);
  return true;
}

// walk a talk through, line by line, by its own buttons: `picks` answers the lines that ask (in order); a line that
// asks nothing is pressed on. `one`: stop as soon as the box closes — THIS talk only (in the page the world runs on
// between two evaluates, so a brisk waiter's second talk can open within the wait for a next line; the checker,
// 2026-12-15, after dining-brisk read both talks as one). → every line heard: { who, line, replies: [{ text, off }],
// hp, coins }
async function talkThrough(t, picks = [], { one = false } = {}) {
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
    const now = await t.g(() => window.__dining.box());
    heard.push(now);
    await t.wait(400); // (the talk's SETTLE: a fresh line is deaf for 300 ms)
    if (now.replies.length) {
      const pick = queue.length ? queue.shift() : 0;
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
    if (one && (await t.g(() => document.getElementById('talk').classList.contains('hidden')))) break;
  }
  await t.until(() => document.getElementById('talk').classList.contains('hidden') && !document.body.classList.contains('talking'), null, 4000);
  return heard;
}

// to a free chair of house n, sat by E, and the waiter stepped to him until the first talk is up
async function sitAt(t, n) {
  const { g, want } = t;
  const at = await g((k) => window.__dining.at(k), n);
  const h = D.ORDER[n - 1];
  want(at.house === h && at.label === D.LABELS.sit && at.said === D.COMMAND.done.at.replace('{house}', D.HOUSES[h].name), `dine at ${n}: ${say(at)}`);
  const sat = await g(() => window.__dining.press());
  want(sat.ok && sat.seated, `E at ${at.near} did not seat him: ${say(sat)}`);
  const came = await g(() => window.__dining.stepUntil('talk', 60));
  want(came.held, `the waiter never spoke (${say(came)})`);
  return sat.ok && sat.seated && came.held;
}

// ---------------------------------------------------------------- dining (the Merry Ladle, a whole lively meal)
async function lively(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 40, name: 'Wat' }))) return;
  await g(() => {
    window.__game.player.hp = window.__game.player.maxHp - 12;
    window.__game.player.onHpChange(window.__game.player.hp, window.__game.player.maxHp);
    return true;
  });
  const H = D.HOUSES.r1;
  if (!(await sitAt(t, 1))) return;
  const order = await talkThrough(t, [0], { one: true });
  want(order[0]?.who === H.waiter.name && order[0].line === H.lines.greet.replace('{name}', 'Wat'), `Pip's greeting: ${say(order[0])}`);
  const menu = order.find((x) => x.line === H.lines.menu);
  want(menu && menu.replies.length === H.menu.length + 1, `the card: ${say(menu?.replies)}`);
  want(menu && H.menu.every((it, i) => menu.replies[i].text.includes(it.text) && menu.replies[i].text.includes(String(it.price))) && menu.replies[H.menu.length].text.includes(H.replies.looking), `the card's prices or its free reply: ${say(menu?.replies)}`);
  const before = await g(() => ({ coins: window.__game.getState().coins, saved: window.__dining.saved()?.coins }));
  want(before.coins === 40 && before.saved === 40, `coins gone before the dish: ${say(before)}`);
  const served = await g(() => window.__dining.stepUntil('talk', 80));
  want(served.held, `the second talk never came: ${say(served)}`);
  const paid = await g(() => ({ coins: window.__game.getState().coins, saved: window.__dining.saved()?.coins, open: window.__dining.saved()?.martia?.dining?.open ?? null, dishes: window.__dining.dishes() }));
  want(paid.coins === 29 && paid.saved === 29 && paid.open?.coins === 11 && paid.dishes === 1, `as the dish was set down: ${say(paid)}`);
  const second = await talkThrough(t, []);
  const k = second.findIndex((x) => x.line === D.COMMON.youEat);
  want(second[0]?.line === H.lines.toastNone, `the toast with no deed: ${say(second[0])}`);
  want(k > 0 && Math.abs(second[k].hp - second[0].hp - D.NUMBERS.plate) < 0.5, `the HP at “You eat.”: ${say(second.map((x) => [x.line.slice(0, 20), x.hp]))}`);
  want(H.lines.parting.includes(second[second.length - 1]?.line), `the parting: ${say(second[second.length - 1])}`);
  const after = await g(() => {
    window.__dining.steps(30);
    return { sec: window.__dining.saved()?.martia?.dining ?? null, meal: window.__dining.d().state().meal, watched: window.__dining.watched() };
  });
  want(after.sec?.h?.r1?.n === 1 && after.sec.h.r1.usual === 'chicken' && !after.sec.open && after.meal === null, `after the meal: ${say(after)}`);
  want(after.watched.worst <= D.NUMBERS.figures && after.watched.stray === 0, `the figures: ${say(after.watched)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- dining-brisk (Quick Plate)
async function brisk(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 25, name: 'Wat' }))) return;
  // (12 HP short, as in `dining`: a hale man also hears COMMON.hale between “You eat.” and the parting — the
  // checker's run, 2026-12-15, heard it there)
  await g(() => {
    window.__game.player.hp = window.__game.player.maxHp - 12;
    window.__game.player.onHpChange(window.__game.player.hp, window.__game.player.maxHp);
    return true;
  });
  const H = D.HOUSES.r2;
  if (!(await sitAt(t, 2))) return;
  // (Quick Plate's bowl comes off the tray NUMBERS.setDown = 0.7 s after the order, and in the page the world runs
  // on between two evaluates: the serve talk can open within the order's own walk-through — the join's run,
  // 2026-12-15, heard all four lines there. So the order is the FIRST line heard, and the serve talk is the rest of
  // that walk-through, or, when nothing followed, the talk the stepped world brings.)
  const heard = await talkThrough(t, [0], { one: true });
  const order = heard.slice(0, 1);
  want(order.length === 1 && order[0].who === H.waiter.name && order[0].line === H.lines.menu && order[0].replies.length === H.menu.length + 1, `Bram's order: ${say(heard)}`);
  let second = heard.slice(1);
  if (!second.length) {
    const served = await g(() => window.__dining.stepUntil('talk', 20));
    want(served.held, `the bowl never came: ${say(served)}`);
    second = await talkThrough(t, []);
  }
  want(second.map((x) => x.line).join(' | ') === [H.lines.serve, D.COMMON.youEat, H.lines.parting[0]].join(' | '), `Bram's serving: ${say(second.map((x) => x.line))}`);
  const after = await g(() => {
    window.__dining.steps(20);
    return { coins: window.__dining.saved()?.coins, n: window.__dining.saved()?.martia?.dining?.h?.r2?.n ?? null };
  });
  want(after.coins === 15 && after.n === 1, `after the soup: ${say(after)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- dining-cut (up before the dish: nothing charged)
async function cut(t) {
  const { g, want } = t;
  if (!(await begin(t, { coins: 40 }))) return;
  if (!(await sitAt(t, 1))) return;
  await talkThrough(t, [0], { one: true });
  const going = await g(() => window.__dining.stepUntil('phase:fetch', 10));
  want(going.held, `the waiter is not on his way to the hatch: ${say(going)}`);
  const up = await g(() => {
    const G = window.__game;
    window.__dining.steps(30);
    G.player.leaveDesk?.();
    window.__dining.steps(30);
    return { coins: G.getState().coins, saved: window.__dining.saved()?.coins, open: window.__dining.saved()?.martia?.dining?.open ?? null, meal: window.__dining.d().state().meal, last: window.__dining.d().state().last, seated: G.martia.ctx.seated() !== null, dishes: window.__dining.dishes() };
  });
  want(up.coins === 40 && up.saved === 40 && up.open === null && up.meal === null && !up.seated && up.dishes === 0 && up.last?.how === 'cut:stood', `up before the dish: ${say(up)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

export const scenarios = {
  dining: lively,
  'dining-brisk': brisk,
  'dining-cut': cut,
};
