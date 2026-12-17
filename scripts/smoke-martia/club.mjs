// MARTIA'S SMOKE SCENARIOS `club*` — the Dented Helm (the bar room and the knights' club under it) in the running game
// (the CLUB builder's file). The runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is
// the HOW-TO. This file imports nothing from the runner; it imports the club's own words (src/martia/data/club.js, pure
// data) so that what it looks for is what the game says.
//
//   club         a Knight with 20 coins at 20:00: at the bar E offers “Order at the bar”; Alys's greeting with the two
//                drinks priced and “Not now.”, none of them lit (a priced talk is deliberate: R43, review 4-2); an ale:
//                4 coins gone, in the stored save too; at the stair-head door Garth's welcome to a Knight (two lines),
//                `martia.club.member` true in the stored save, and after the fade he stands at the vault's stair foot
//                (roomAt: club-vault); never more than 8 of the bar room's people shown in it (the three night drinkers
//                among them at this hour: review 5-9), nor 6 of the vault's in the vault, nor any of the other room's
//   club-door    a Squire one level short (24 levels): Garth's greeting and the one-level line; no fade, still in the
//                bar room, no member in the save
//   club-hush    a Lord named Wat, already a member, set at the vault's stair foot: he sits at the first chair of the
//                club (E); a moment later the table hushes (“…”, HUSH.lord) and knows him by name; `hushed` is today's
//                date in the stored save; up and sat again the same day: no hush
//   club-duel    a Knight with 20 coins at Sir Corwin's spot: the ladder at a stake of 5 (15 left in the save, `open` set);
//                stepped through the fade by hand, the bout is on — him at his start bar, a duelist (band 'duel', the
//                look 'duel-1') in the ring, the first line said; Sir Corwin's ask for the stake lights no reply (R43,
//                review 4-2); set off the floor (the stair foot) and stepped: cut
//                short — the stake back (20, in the save), `open` gone, the day's try used, no duelist left
//   club-refusal an artificer Knight with the Caltrops on key 1, in a ladder bout at no stake: the key pressed (a real
//                key): the ring's refusal said (BOUT.refusal, the line that names every kind it refuses: RULINGS R44),
//                nothing laid, no cooldown begun, no touch to him
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned with
// window.__game.martia.setClock (the runner's rule 3), quiet (no show bout: rule 5). A talk is walked by clicking the
// talk box's own buttons and line, never by timing; the place he stands is set and stepped by hand inside one evaluate
// (rule 2). The node bench (scripts/bench/club.node.mjs) proves the bouts, the ladder and the purse in full.
//
// NOT RUN by its author (builders start no browser): `node scripts/smoke-martia.mjs --list` lists it; the lead runs it.

import { DATA } from '../../src/martia/data/club.js';

const say = (s) => JSON.stringify(s);

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__club)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const M = G.martia;
  const site = () => M.city.sites.bar;
  const d = () => M.districts.club;
  const box = () => {
    const b = document.getElementById('talk');
    return {
      shown: !!b && !b.classList.contains('hidden'),
      form: b?.dataset.talk ?? null,
      who: b?.querySelector('[data-talk-who]')?.textContent ?? '',
      line: b?.querySelector('[data-talk-line]')?.textContent ?? '',
      replies: [...(b?.querySelectorAll('[data-reply]') ?? [])].map((r) => ({ text: r.textContent, off: r.getAttribute('aria-disabled') === 'true', lit: r.classList.contains('on') })),
    };
  };
  // n steps by hand: his body, then the city (the glue's timers and fades, every district). (What a fade's end
  // sets going — the move down the stair, the bout's beginning — runs as the evaluate ends: read it in the NEXT one.)
  const steps = (n) => {
    for (let i = 0; i < n; i++) {
      G.player.update(STEP, 0, G.colliders);
      M.update(STEP);
    }
  };
  const room = () => M.city.roomAt(G.player.pos.x, G.player.pos.y, G.player.pos.z)?.id ?? null;
  // set him at a spot of the club's (its id) or a mark of the site's ('down', 'bar' …), stepped a second by hand
  const standAt = (word) => {
    const spot = site().spots.find((s) => s.id === word);
    const at = spot ? (spot.seat ? spot.seat.stand : spot) : site().marks[word];
    if (!at) return { lost: word };
    G.player.respawn(at.x, at.z);
    G.player.setEnabled(true);
    steps(60);
    const near = M.nearest();
    return { at: { x: +G.player.pos.x.toFixed(2), z: +G.player.pos.z.toFixed(2) }, near: near ? near.id : null, room: room() };
  };
  const pin = (y, mo, day, h, mi) => {
    M.setClock(new Date(y, mo, day, h, mi));
    steps(10);
    return d().state();
  };
  const saved = () => JSON.parse(localStorage.getItem('crownbound_save') || 'null');
  window.__club = { box, steps, standAt, pin, d, room, saved, site };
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
  const has = await t.g(() => !!window.__game.martia.districts?.club && !!window.__game.martia.city?.sites?.bar);
  if (!t.want(has, 'the city has no club district or no bar site')) return false;
  await t.g(pageHelpers);
  await t.g(() => window.__club.pin(2026, 5, 3, 20, 0));
  return true;
}

// walk a talk through, line by line, by its own buttons: `picks` answers the lines that ask (in order); a line that
// asks nothing is pressed on. → every line heard: { who, line, replies: [{ text, off }] }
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
    const now = await t.g(() => window.__club.box());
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

// E at the place he stands: the prompt read first (→ its words), then the press, then the talk walked through
async function pressE(t, picks) {
  const offered = await t.prompt();
  await t.page.keyboard.press('KeyE');
  const heard = await talkThrough(t, picks);
  return { offered, heard };
}

const D = DATA;

// ---------------------------------------------------------------- club (the bar, an ale, the door, down)
async function bar(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 20 }))) return;
  const at = await g(() => window.__club.standAt('barkeep'));
  want(at.near === 'barkeep' && at.room === D.ROOMS.bar, `at the counter E would do ${at.near} (in ${at.room}): ${say(at)}`);
  const ale = await pressE(t, [0]);
  want(ale.offered.includes(D.LABELS.barkeep), `the prompt at the counter says “${ale.offered}”`);
  const hello = ale.heard[0];
  want(hello?.who === D.BAR.barkeep.name && hello.line === D.BAR.barkeep.hello, `Alys's greeting: ${say(hello)}`);
  want(hello?.replies.length === 3 && hello.replies[0].text.includes(D.BAR.barkeep.replies.ale) && hello.replies[0].text.includes(`${D.NUMBERS.price} coin`) && hello.replies[2].text.includes(D.BAR.barkeep.replies.no), `her replies: ${say(hello?.replies)}`);
  want(hello && !hello.replies.some((r) => r.lit), `a priced talk lit a reply before he chose one: ${say(hello?.replies)}`);
  want(ale.heard[1]?.line === D.BAR.barkeep.ale, `the line after the ale: ${say(ale.heard[1])}`);
  const coins = await g(() => ({ now: window.__game.getState().coins, saved: window.__club.saved()?.coins }));
  want(coins.now === 20 - D.NUMBERS.price && coins.saved === coins.now, `after the ale: ${say(coins)}`);
  const shownBar = await g(() => window.__club.d().state().shown);
  want(shownBar.bar <= D.NUMBERS.figures.bar && shownBar.bar >= 3 && shownBar.vault === 0, `in the bar room the shown are ${say(shownBar)}`);
  const drinkers = await g(() => window.__club.d().state().drinkers ?? null);
  want(drinkers === 3, `at 20:00 the night drinkers in the bar: ${drinkers}`);

  const door = await g(() => window.__club.standAt('stairhead'));
  want(door.near === 'stairhead', `at the stair-head door E would do ${door.near}`);
  const pass = await pressE(t, [0]);
  want(pass.offered.includes(D.LABELS.stairDown), `the prompt at the door says “${pass.offered}”`);
  want(pass.heard[0]?.who === D.BAR.doorman.name && pass.heard[0].line === D.BAR.doorman.welcome.knight && pass.heard[1]?.line === D.BAR.doorman.welcome2, `Garth's welcome: ${say(pass.heard)}`);
  await g(() => window.__club.steps(150) ?? true); // (the fade, stepped by hand: 0.8 s, and a breath after)
  const down = await g(() => {
    const C = window.__club;
    C.steps(10);
    return { room: C.room(), member: C.saved()?.martia?.club?.member ?? null, shown: C.d().state().shown };
  });
  want(down.room === D.ROOMS.vault && down.member === true, `after the door: in ${down.room}, member ${down.member} in the save`);
  want(down.shown.vault <= D.NUMBERS.figures.vault && down.shown.vault >= 3 && down.shown.bar === 0, `in the vault the shown are ${say(down.shown)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- club-door (one level short)
async function door(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Squire', levels: [6, 6, 6, 6] }))) return;
  const at = await g(() => window.__club.standAt('stairhead'));
  want(at.near === 'stairhead', `at the stair-head door E would do ${at.near}`);
  const told = await pressE(t, [0]);
  want(told.heard[0]?.line === D.BAR.doorman.hello && told.heard[1]?.line === D.BAR.doorman.shortOne, `Garth to a Squire one level short: ${say(told.heard)}`);
  const after = await g(() => {
    window.__club.steps(90);
    return { room: window.__club.room(), member: window.__club.saved()?.martia?.club?.member ?? null };
  });
  want(after.room === D.ROOMS.bar && after.member === null, `a Squire went down, or was made a member: ${say(after)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- club-hush (a Lord at the table)
async function hush(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Lord', name: 'Wat', martia: { club: { member: true } } }))) return;
  await g(() => {
    window.__game.martia.ctx.moveTo(window.__club.site().marks.down);
    window.__club.steps(30);
    return true;
  });
  const at = await g(() => window.__club.standAt('club-seat-0'));
  want(at.near === 'club-seat-0' && at.room === D.ROOMS.vault, `at the club's first chair E would do ${at.near} (in ${at.room})`);
  await t.page.keyboard.press('KeyE');
  await g(() => window.__club.steps(60) ?? true); // (sat; the table talks a moment later)
  const heard = await talkThrough(t, [4]);
  const known = D.HUSH.known.replace('{name}', 'Wat');
  want(heard[0]?.line === D.HUSH.lord && heard[1]?.line === known, `the table as a Lord sits: ${say(heard.slice(0, 3))}`);
  const saved = await g(() => window.__club.saved()?.martia?.club?.hushed ?? null);
  want(saved === '2026-06-03', `hushed in the save: ${saved}`);
  // up (as a movement key gets him up: player.js leaves the desk pose, and the glue stands him at the chair's
  // stand point), and sat again the same day: no hush
  await g(() => {
    window.__game.player.leaveDesk?.();
    window.__club.steps(30);
    return window.__game.martia.ctx.seated() === null;
  });
  const again = await g(() => window.__club.standAt('club-seat-1'));
  want(again.near === 'club-seat-1', `at the second chair E would do ${again.near}`);
  await t.page.keyboard.press('KeyE');
  await g(() => window.__club.steps(60) ?? true);
  const second = await talkThrough(t, [4]);
  want(second.length > 0 && !second.some((h) => h.line === D.HUSH.lord), `sat again the same day: ${say(second.slice(0, 2))}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- club-duel (a ladder bout begun, then cut short)
async function duel(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 20, martia: { club: { member: true } } }))) return;
  await g(() => {
    window.__game.martia.ctx.moveTo(window.__club.site().marks.down);
    window.__club.steps(30);
    return true;
  });
  const at = await g(() => window.__club.standAt('challenge'));
  want(at.near === 'challenge', `by Sir Corwin E would do ${at.near}`);
  const talk = await pressE(t, [0, 1]); // the ladder, at 5
  want(talk.offered.includes(D.LABELS.challenge), `the prompt by Sir Corwin says “${talk.offered}”`);
  want(talk.heard[0]?.line === D.CHALLENGE.fresh && talk.heard[0].replies[0]?.text.includes(D.CHALLENGE.replies.ladder), `Sir Corwin's first line: ${say(talk.heard[0])}`);
  const asked = talk.heard.find((h) => h.line === D.CHALLENGE.stake);
  want(asked && !asked.replies.some((r) => r.lit), `Sir Corwin's ask for the stake lit a reply: ${say(asked?.replies)}`);
  want(talk.heard.some((h) => h.line === D.CHALLENGE.stake) && talk.heard.at(-1)?.line === D.CHALLENGE.ready.replace('{knight}', D.KNIGHTS[0].short), `the ladder talk: ${say(talk.heard.map((h) => h.line))}`);
  const staked = await g(() => ({ coins: window.__game.getState().coins, open: window.__club.saved()?.martia?.club?.open ?? null }));
  want(staked.coins === 15 && staked.open?.coins === 5, `the stake: ${say(staked)}`);
  await g(() => window.__club.steps(90) ?? true); // (the fade, by hand)
  const on = await g(() => {
    const C = window.__club;
    C.steps(2);
    const f = window.__game.ascent.foes.list.find((x) => x.band === 'duel');
    return { bout: C.d().state().bout, room: C.room(), duelist: f ? { look: f.body?.look ?? null, spar: !!f.spar } : null };
  });
  want(on.bout?.phase === 'on' && on.room === D.ROOMS.ring && on.duelist?.spar, `the bout: ${say(on)}`);
  // (The safe start as the screen lifts — R43, review gap1-3 — is pinned in the node bench, with the lift's own timing:
  // here the page's own loop runs the fade and the bout on between two evaluates, so the bout is already some way in.)
  want((await t.captions()).includes(D.BOUT.begin), 'the bout was not begun aloud');
  const off = await g(() => {
    const C = window.__club;
    const m = C.site().marks.down;
    window.__game.player.respawn(m.x, m.z);
    C.steps(30);
    const s = C.saved();
    return { last: C.d().state().last?.result ?? null, coins: window.__game.getState().coins, saved: s?.coins, open: s?.martia?.club?.open ?? null, tries: s?.martia?.day?.n?.['club.ladder'] ?? 0, duelist: window.__game.ascent.foes.list.some((x) => x.band === 'duel') };
  });
  want(off.last === 'off' && off.coins === 20 && off.saved === 20 && off.open === null && off.tries === 1 && !off.duelist, `off the floor: ${say(off)}`);
  want((await t.captions()).includes(D.BOUT.offStake), 'the stake’s line was not said as the bout was cut short');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- club-refusal (an engine pressed in a bout)
async function refusal(t) {
  const { g, want } = t;
  const training = { mentor: 'gervase', since: '2026-06-01', title: 'artificer', learned: { crossbow: '2026-06-01', caltrops: '2026-06-01' }, keys: ['caltrops', 'crossbow', null, null, null, null] };
  if (!(await begin(t, { rank: 'Knight', coins: 20, training, martia: { club: { member: true } } }))) return;
  await g(() => {
    window.__game.martia.ctx.moveTo(window.__club.site().marks.down);
    window.__club.steps(30);
    return true;
  });
  const at = await g(() => window.__club.standAt('challenge'));
  want(at.near === 'challenge', `by Sir Corwin E would do ${at.near}`);
  await pressE(t, [0, 0]); // the ladder, at no stake
  await g(() => window.__club.steps(90) ?? true); // (the fade, by hand)
  const on = await t.until(() => window.__club.d().state().bout?.phase === 'on' && window.__game.player.isEnabled(), null, 8000);
  want(on, `the bout never began, or his keys never came back: ${say(await g(() => window.__club.d().state().bout?.phase ?? null))}`);
  await t.page.keyboard.press('Digit1');
  const told = await t.until((line) => (window.__seen?.toasts ?? []).some((x) => String(x).includes(line)), D.BOUT.refusal, 4000);
  want(told, `the Caltrops on key 1 in the ring: the refusal was not said (toasts: ${await t.toasts()})`);
  const after = await g(() => {
    const b = window.__club.d().state().bout;
    const a = window.__game.ascent.arts.state();
    return { phase: b?.phase ?? null, me: b?.me ?? null, foe: b?.foe ?? null, zones: a.zones, cooling: a.cooling.caltrops ?? 0 };
  });
  // (the page's own loop runs the bout on between two evaluates: his foe may score meanwhile, he may not)
  want(after.me === 0 && after.zones === 0 && after.cooling === 0, `after the refused Caltrops (nothing laid, no cooldown begun, nothing scored): ${say(after)}`);
  await g(() => {
    const m = window.__club.site().marks.down;
    window.__game.player.respawn(m.x, m.z);
    window.__club.steps(30);
    return window.__game.martia.setClock(null) ?? true;
  });
}

export const scenarios = {
  club: bar,
  'club-door': door,
  'club-hush': hush,
  'club-duel': duel,
  'club-refusal': refusal,
};
