// MARTIA'S SMOKE SCENARIOS `contest*` — the Artificers' Square: a contest on the stage, the songbird, the judges and
// the notice board, in the running game (the SQUARE builder's file). The runner, scripts/smoke-martia.mjs, loads every
// *.mjs of this folder; its head comment is the HOW-TO. This file imports nothing from the runner; it imports the
// square's own words (src/martia/data/contest.js, pure data) and its clock (src/martia/contestClock.js, pure) so that
// what it looks for is what the game says.
//
//   contest           the clock pinned at 14:14:55 on June 3 and stepped 10 s by hand: under quiet NO contest begins
//                     by the clock, and the judges and inventors stand at their posts (≤ 10 shown, R38); then
//                     `contest.start(17)` (the test world's hook) stepped by hand in one evaluate to its end: it runs
//                     WHOLE in 173 s of game time, every beat of the program captioned in order (the district's own
//                     log: the page's #caption is set many times inside one evaluate), the purpose in the owner's words
//                     (“Today: build the best combat robot!”), the winner named with the highest total; the judges and
//                     the three makers shown while it runs, never more than 10 (R38); the stage's mesh drawn; the last caption
//                     on the screen is the program's last line
//   contest-songbird  200 coins, between contests: E at the curio stall offers its label; her greeting with the
//                     songbird at 180 coins; bought: 20 coins left (in the stored save too), the songbird in the save's
//                     martia.contest, the sale's toast; the second time her greeting for an owner and NO songbird
//                     among the replies; the compass “not for sale yet”, and no coin taken
//   contest-judges    a newcomer at the judges' bench: Rufus Quill's first line names the next contest's time and
//                     purpose; “Can I enter a contest?” → entries for outsiders open “when the guild has its new rules
//                     written”; met, and marked so; the notice board read line by line to “Done.”
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned with
// window.__game.martia.setClock (the runner's rule 3), quiet (rule 5). A talk is walked by clicking the talk box's own
// buttons and line, never by timing; the place he stands is set and stepped by hand inside one evaluate (rule 2).
//
// NOT RUN by its author (builders start no browser): `node scripts/smoke-martia.mjs --list` lists it; the lead runs it.

import { DATA } from '../../src/martia/data/contest.js';
import { program, boardLines, nextContest, timeWords } from '../../src/martia/contestClock.js';

const say = (s) => JSON.stringify(s);

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__ct)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const d = () => G.martia.districts.contest;
  const box = () => {
    const b = document.getElementById('talk');
    return {
      shown: !!b && !b.classList.contains('hidden'),
      form: b?.dataset.talk ?? null,
      who: b?.querySelector('[data-talk-who]')?.textContent ?? '',
      line: b?.querySelector('[data-talk-line]')?.textContent ?? '',
      replies: [...(b?.querySelectorAll('[data-reply]') ?? [])].map((r) => ({ text: r.textContent, off: r.getAttribute('aria-disabled') === 'true' })),
    };
  };
  const steps = (n, dt = STEP) => {
    for (let i = 0; i < n; i++) {
      G.player.update(dt, 0, G.colliders);
      G.martia.update(dt);
    }
  };
  // set him at a spot of the square (its id) or a district travel word ('stage', 'board'), facing what he came to;
  // stepped a second and a half by hand (the people made, one a step)
  const standAt = (word) => {
    const spot = G.martia.city.spots.find((s) => s.id === word && s.district === 'contest');
    const to = spot ? { x: spot.x, z: spot.z, look: null } : d().travel(word);
    if (!to) return { lost: word };
    G.player.respawn(to.x, to.z);
    if (to.look) G.player.faceToward?.(to.look.x, to.look.z);
    G.player.setEnabled(true);
    steps(90);
    const near = G.martia.nearest();
    return { at: { x: +G.player.pos.x.toFixed(2), z: +G.player.pos.z.toFixed(2) }, near: near ? near.id : null };
  };
  const pin = (y, mo, day, h, mi, s = 0) => {
    G.martia.setClock(new Date(y, mo, day, h, mi, s));
    steps(30);
    return d().state();
  };
  window.__ct = { box, steps, standAt, pin, d };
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
  const has = await t.g(() => !!window.__game.martia.districts?.contest && !!window.__game.martia.city?.sites?.square);
  if (!t.want(has, 'the city has no contest district or no square site')) return false;
  return t.g(pageHelpers);
}

// walk a talk through by its own buttons (as stalls.mjs does): `picks` answers the lines that ask, in order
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
    const now = await t.g(() => window.__ct.box());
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
const purse = (t) =>
  t.g(() => {
    const G = window.__game;
    const saved = JSON.parse(localStorage.getItem('crownbound_save') || 'null');
    return { coins: G.getState().coins, saved: saved?.coins ?? null, bird: G.getState().martia?.contest?.songbird ?? null, savedBird: saved?.martia?.contest?.songbird ?? null };
  });

// ---------------------------------------------------------------- contest (a whole contest, begun by hand)
async function contest(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 0 }))) return;
  const slot = 17;
  const prog = program('2026-06-03', slot);
  // under quiet: nothing by the clock, the people at their posts
  const quiet = await g(() => {
    window.__ct.pin(2026, 5, 3, 14, 14, 55);
    const at = window.__ct.standAt('stage');
    window.__ct.steps(600); // ten seconds: past 14:15:00
    const st = window.__ct.d().state();
    const figs = window.__ct.d().figures();
    return { at, quiet: window.__game.martia.ctx.quiet, runs: st.runs, running: st.running, shown: st.shown, judges: figs.filter((f) => f.kind === 'judge' && f.shown && f.seated).length };
  });
  want(quiet.quiet === true, `the smoke's city is not quiet: ${say(quiet)}`);
  want(quiet.runs === 0 && !quiet.running, `under quiet a contest began by the clock: ${say(quiet)}`);
  want(quiet.shown > 0 && quiet.shown <= DATA.figures.max && quiet.judges === 3, `under quiet the people at their posts: ${say(quiet)}`);

  // begun by hand, stepped to its end in ONE evaluate
  const ran = await g((n) => {
    const d = window.__ct.d();
    const ok = d.start(n);
    const G = window.__game;
    const dt = 1 / 30;
    let t = 0;
    let most = 0;
    let drawn = 0;
    let crew = 0;
    while (d.state().running && t < 260) {
      G.player.update(dt, 0, G.colliders);
      G.martia.update(dt);
      t += dt;
      const st = d.state();
      most = Math.max(most, st.shown);
      drawn = Math.max(drawn, st.drawn);
      if (st.t > 30 && st.t < 140) crew = Math.max(crew, d.figures().filter((f) => f.shown && (f.kind === 'judge' || f.kind === 'maker')).length);
    }
    const st = d.state();
    return { ok, t, most, drawn, crew, last: st.last, wholes: st.wholes, captions: st.captions, onScreen: document.getElementById('caption')?.textContent ?? '' };
  }, slot);
  want(ran.ok === true, 'contest.start(17) was refused');
  want(ran.last?.whole === true && ran.wholes === 1 && Math.abs(ran.t - prog.length) < 0.2, `the contest did not run whole in ${prog.length} s: ${say({ t: ran.t, last: ran.last })}`);
  want(ran.last?.winner === prog.winner && ran.last.totals.join() === prog.totals.join(), `the winner or totals: ${say(ran.last)} (${prog.winner}, ${prog.totals})`);
  const lines = prog.beats.map((b) => b.line);
  const heard = ran.captions.slice(-lines.length);
  want(say(heard) === say(lines), `the captions were not the program's lines in order: ${heard.length} of ${lines.length}; first ${say(heard.slice(0, 2))}`);
  want(heard.includes(`${DATA.judges[0].name}: ${DATA.purposes[prog.purpose].call}`), `the purpose was not called in the owner's words: ${say(heard.slice(0, 3))}`);
  const top = Math.max(...prog.totals);
  want(prog.totals[prog.winner] === top && heard.some((l) => l.includes(DATA.inventions[prog.entrants[prog.winner].id].maker.name) && /winner/.test(l)), `the winner was not named, or not the highest: ${say(prog.totals)}`);
  want(ran.most <= DATA.figures.max && ran.crew === 6, `figures: at most ${ran.most} shown (${DATA.figures.max}), judges and makers ${ran.crew} (6)`);
  want(ran.drawn > 0, 'the stage drew nothing during the contest');
  want(ran.onScreen === lines.at(-1), `the caption on the screen is “${ran.onScreen}”, not the program's last line`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- contest-songbird (the one thing sold here)
async function songbird(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 200 }))) return;
  const C = DATA.curio;
  const row = DATA.stalls[C.stall];
  await g(() => window.__ct.pin(2026, 5, 3, 13, 5));
  const at = await g((id) => window.__ct.standAt(id), C.stall);
  want(at.near === C.stall, `at the curio stall's spot E would do ${at.near}: ${say(at)}`);
  const one = await pressE(t, [0]);
  want(one.offered.includes(row.label), `the prompt at the curio stall says “${one.offered}”, not “${row.label}”`);
  const greet = one.heard[0];
  want(greet?.who === row.name && greet.line === C.greet, `her greeting: ${say(greet)}`);
  want(greet?.replies[0]?.text.includes(C.buy) && greet.replies[0].text.includes(`${C.price} coins`) && greet.replies[0].off === false, `the songbird's reply: ${say(greet?.replies)}`);
  want(one.heard[1]?.line === C.sold, `the line after the sale: ${say(one.heard[1])}`);
  const after = await purse(t);
  want(after.coins === 200 - C.price && after.saved === after.coins && after.bird && after.savedBird === after.bird, `after the songbird: ${say(after)}`);
  want((await t.toasts()).includes(C.soldToast), `the sale's toast: ${await t.toasts()}`);
  // the second time: the greeting for an owner, no songbird to buy; the compass is not for sale; no coin taken
  const two = await pressE(t, [0]);
  want(two.heard[0]?.line === C.greetOwned && two.heard[0].replies.every((r) => !r.text.includes(C.buy)), `the second time: ${say(two.heard[0])}`);
  want(two.heard[1]?.line === C.compass && /not for sale yet/i.test(two.heard[1].line), `the compass: ${say(two.heard[1])}`);
  const last = await purse(t);
  want(last.coins === after.coins && last.bird === after.bird, `the second talk moved the purse or the bird: ${say(last)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- contest-judges (and the notice board)
async function judges(t) {
  const { g, want } = t;
  if (!(await begin(t, {}))) return;
  const J = DATA.judgesTalk;
  const head = DATA.judges[0];
  await g(() => window.__ct.pin(2026, 5, 3, 13, 5));
  const n = nextContest(new Date(2026, 5, 3, 13, 5, 30));
  const at = await g(() => window.__ct.standAt('judges'));
  want(at.near === 'judges', `at the judges' bench E would do ${at.near}: ${say(at)}`);
  const one = await pressE(t, [0]);
  const first = J.first.replace('{time}', timeWords(n.slot)).replace('{title}', DATA.purposes[n.purpose].title);
  want(one.heard[0]?.who === head.name && one.heard[0].line === first, `his first line: ${say(one.heard[0])}, not “${first}”`);
  want(one.heard[1]?.line === J.enterNo && /when the guild has its new rules written/.test(J.enterNo) && one.heard[2]?.line === J.enterMore, `entering: ${say(one.heard.slice(1))}`);
  const met = await g((id) => window.__game.martia.ctx.state.hasMet?.(id) ?? null, `martia:contest-${head.id}`);
  want(met === true, `met, he is not marked as met: ${met}`);
  // the notice board, line by line, to “Done.”
  const board = boardLines(new Date(2026, 5, 3, 13, 5, 30));
  const atBoard = await g(() => window.__ct.standAt('contest-board'));
  want(atBoard.near === 'contest-board', `at the notice board E would do ${atBoard.near}`);
  const read = await pressE(t, board.map(() => 0));
  want(say(read.heard.map((h) => h.line)) === say(board), `the board read ${say(read.heard.map((h) => h.line))}, not ${say(board)}`);
  const drawn = await g(() => !!window.__game.martia.city.live.getObjectByName('martia-contest-board'));
  want(drawn, 'the notice board has no words drawn on it (martia-contest-board)');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

export const scenarios = {
  contest,
  'contest-songbird': songbird,
  'contest-judges': judges,
};
