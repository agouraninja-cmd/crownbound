// MARTIA'S SMOKE SCENARIOS `stalls*` — the Strip's stalls, Gate Square, the guards and the boards, in the running game
// (the STRIP builder's file). The runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment
// is the HOW-TO. This file imports nothing from the runner; it imports the stalls' own words (src/martia/data/stalls.js,
// pure data) so that what it looks for is what the game says.
//
//   stalls         the pie man (stall11) at one in the afternoon: E at his stall's spot offers his label; his greeting
//                  with the bite (priced) and “Not now.”; bought hurt: 6 coins gone and EXACTLY +4 HP (the slow mend
//                  held off for the test), the eat line; bought hale: the pleasure line, HP at full, 6 more gone; with
//                  2 coins left the bite is greyed and “Not now.” costs nothing; the coins in the stored save; never
//                  more than 8 of the stalls' people shown, the pie man among them
//   stalls-loaf    the baker (stall19): a loaf for the larder at 10 coins (5 in it → 6, the line says “6 of 6”), the save
//                  holds it; the larder full: her line, no coin taken; her bread roll still sold (3)
//   stalls-night   the clock pinned at 22:30 (DATA.hours.close + half an hour, the guards' night too): 8 stalls open
//                  (the baker among them), 16 shut with their spots off and their lanterns drawn; at a shut stall E
//                  offers nothing of it; the gate guard Stig says his NIGHT line; the clock pinned at 13:00 again: all
//                  24 open, no lantern drawn
//   stalls-gate    a newcomer at the South Gate: Brann tells him the rule (“…no fighting…The Dented Helm keeps a ring for
//                  that.”) once, and his day line after; the city map reads its seven lines to “That will do.”; the
//                  deed board opens the journal on its Deeds page (R41), and Escape shuts it
//   stalls-quick   (RULINGS R43, review 4-2) the pie man's talk opened by E, and E pressed twice more once his greeting
//                  is up: no reply is lit, so the presses only say “Choose one…”; the box stays, no coin is spent;
//                  “Not now.” clicked ends it with the 20 coins whole, in the save too
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned with
// window.__game.martia.setClock (the runner's rule 3), quiet (no call-out, no strike: rule 5). A talk is walked by
// clicking the talk box's own buttons and line, never by timing; the place he stands is set and stepped by hand inside
// one evaluate (rule 2).
//
// NOT RUN by its author (builders start no browser): `node scripts/smoke-martia.mjs --list` lists it; the lead runs it.

import { DATA } from '../../src/martia/data/stalls.js';

const say = (s) => JSON.stringify(s);

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__st)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const d = () => G.martia.districts.stalls;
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
  const steps = (n) => {
    for (let i = 0; i < n; i++) {
      G.player.update(STEP, 0, G.colliders);
      G.martia.update(STEP);
    }
  };
  // set him at a place of the stalls' (a district travel word: a stall id, a ware, 'baker', 'gate', 'clock', 'north')
  // or at a spot (its id), facing what he came to; stepped a second and a half by hand (the people made, one a step)
  const standAt = (word) => {
    const spot = G.martia.city.spots.find((s) => s.id === word);
    const to = spot ? { x: spot.x, z: spot.z } : d().travel(word);
    if (!to) return { lost: word };
    G.player.respawn(to.x, to.z);
    if (to.look) G.player.faceToward?.(to.look.x, to.look.z);
    G.player.setEnabled(true);
    steps(90);
    const near = G.martia.nearest();
    return { at: { x: +G.player.pos.x.toFixed(2), z: +G.player.pos.z.toFixed(2) }, near: near ? near.id : null };
  };
  const pin = (y, mo, day, h, mi) => {
    G.martia.setClock(new Date(y, mo, day, h, mi));
    steps(30);
    return d().state();
  };
  window.__st = { box, steps, standAt, pin, d };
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
  const has = await t.g(() => !!window.__game.martia.districts?.stalls && !!window.__game.martia.city?.sites?.strip);
  if (!t.want(has, 'the city has no stalls district or no strip site')) return false;
  return t.g(pageHelpers);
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
    // the line written out at once (a press on a line still being written finishes it), then ready
    await t.g(() => {
      const b = document.getElementById('talk');
      if (b.dataset.talk === 'writing') b.querySelector('[data-talk-line]').click();
      return true;
    });
    if (!(await t.until(() => document.getElementById('talk').dataset.talk === 'ready', null, 4000))) break;
    const now = await t.g(() => window.__st.box());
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
    // the next line, or the box gone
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

const purse = (t) =>
  t.g(() => {
    const G = window.__game;
    const saved = JSON.parse(localStorage.getItem('crownbound_save') || 'null');
    return { coins: G.getState().coins, saved: saved?.coins ?? null, loaves: G.getState().chest?.loaves ?? null, savedLoaves: saved?.chest?.loaves ?? null, hp: G.player.hp, max: G.player.maxHp };
  });

// ---------------------------------------------------------------- stalls (the pie man)
async function bite(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 20 }))) return;
  const row = DATA.stalls.stall11;
  const day = await g(() => window.__st.pin(2026, 5, 3, 13, 0));
  want(day.open.length === 24, `at 13:00 not all 24 stalls are open: ${say(day.open)}`);
  const at = await g(() => window.__st.standAt('stall11'));
  want(at.near === 'stall11', `at the pie stall's spot E would do ${at.near}: ${say(at)}`);
  const shown = await g(() => ({ st: window.__st.d().state(), hob: window.__st.d().figures().find((f) => f.id === 'stall11') }));
  want(shown.st.shown <= DATA.figures.max, `${shown.st.shown} of the stalls' people shown at once (most ${DATA.figures.max})`);
  want(shown.hob?.shown === true, `the pie man is not shown at his stall: ${say(shown.hob)}`);

  // hurt: 6 off his full, the slow mend held off while he eats (player.js mends only 5 s after the last hurt)
  const before = await g(() => {
    const p = window.__game.player;
    p.hp = p.maxHp - 6;
    p.onHpChange?.(p.hp, p.maxHp);
    p.lastHurtAt = p.time + 120;
    return { hp: p.hp, max: p.maxHp };
  });
  const one = await pressE(t, [0]);
  want(one.offered.includes(row.label), `the prompt at the pie stall says “${one.offered}”, not “${row.label}”`);
  const greet = one.heard[0];
  want(greet?.who === row.holder.name && greet.line === row.greet, `his greeting: ${say(greet)}`);
  want(greet?.replies.length === 2 && greet.replies[0].text.includes(row.bite.text) && greet.replies[0].text.includes(`${row.bite.price} coin`) && greet.replies[1].text.includes(DATA.words.notNow), `his replies: ${say(greet?.replies)}`);
  want(one.heard[1]?.line === row.eat, `the line after the bite (hurt): ${say(one.heard[1])}`);
  const after = await purse(t);
  want(after.coins === 20 - row.bite.price && after.saved === after.coins, `after the bite: ${say(after)} (20 − ${row.bite.price} wanted, in the save too)`);
  want(Math.abs(after.hp - (before.hp + DATA.heal)) < 1e-6, `the bite mended ${after.hp - before.hp} HP, not ${DATA.heal}: ${say({ before, after })}`);

  // hale: the pleasure line, never past full
  await g(() => {
    const p = window.__game.player;
    p.hp = p.maxHp;
    p.onHpChange?.(p.hp, p.maxHp);
    return true;
  });
  const two = await pressE(t, [0]);
  const hale = await purse(t);
  want(two.heard[1]?.line === row.hale, `the line after the bite (hale): ${say(two.heard[1])}`);
  want(hale.hp === hale.max && hale.coins === 20 - 2 * row.bite.price, `hale: ${say(hale)}`);

  // a third (2 coins left after it): then the bite is greyed, and “Not now.” costs nothing
  await pressE(t, [0]);
  const three = await pressE(t, [1]);
  const left = await purse(t);
  const greet3 = three.heard[0];
  want(left.coins === 20 - 3 * row.bite.price, `after three bites and a “Not now.”: ${say(left)}`);
  want(greet3?.replies[0]?.off === true && greet3.replies[1]?.off === false, `with ${left.coins} coins the bite is not greyed: ${say(greet3?.replies)}`);
  want(three.heard.length === 1, `“Not now.” led to more lines: ${say(three.heard)}`);
  await g(() => {
    window.__game.player.lastHurtAt = -99;
    window.__game.martia.setClock(null);
    return true;
  });
}

// ---------------------------------------------------------------- stalls-loaf (the baker)
async function loaf(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 25, chest: { wielded: 'stick', loaves: 5 } }))) return;
  const row = DATA.stalls[DATA.baker];
  await g(() => window.__st.pin(2026, 5, 3, 13, 0));
  const at = await g((id) => window.__st.standAt(id), DATA.baker);
  want(at.near === DATA.baker, `at the baker's spot E would do ${at.near}: ${say(at)}`);
  const before = await purse(t);
  want(before.loaves === 5, `the seeded larder holds ${before.loaves}, not 5: ${say(before)}`);

  const one = await pressE(t, [1]);
  const greet = one.heard[0];
  want(greet?.replies.length === 3 && greet.replies[1].text.includes(row.loafReply) && greet.replies[1].text.includes(`${DATA.loaf.price} coins`), `her replies: ${say(greet?.replies)}`);
  const laid = row.loafLaid.replace('{n}', String(DATA.loaf.cap)).replace('{cap}', String(DATA.loaf.cap));
  want(one.heard[1]?.line === laid, `the line after the loaf: ${say(one.heard[1])}, not “${laid}”`);
  const after = await purse(t);
  want(after.coins === 25 - DATA.loaf.price && after.loaves === 6 && after.savedLoaves === 6 && after.saved === after.coins, `after the loaf: ${say(after)}`);

  const two = await pressE(t, [1]);
  const full = await purse(t);
  want(two.heard[1]?.line === row.larderFull, `the larder full: ${say(two.heard[1])}`);
  want(full.coins === after.coins && full.loaves === 6, `the larder full took coins or laid a loaf: ${say(full)}`);

  const three = await pressE(t, [0]);
  const roll = await purse(t);
  want(three.heard.length === 2 && roll.coins === after.coins - row.bite.price, `her bread roll: ${say({ heard: three.heard, roll })}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- stalls-night (by the clock)
async function night(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 20 }))) return;
  // half past the closing hour (every stall stands until DATA.hours.close; the guards' night began at nightFrom)
  const late = await g((h) => {
    const st = window.__st.pin(2026, 5, 3, h, 30);
    const spots = window.__game.martia.city.spots.filter((s) => s.district === 'stalls' && /^stall\d+$/.test(s.id));
    const lanterns = window.__game.scene.getObjectByName('martia-stalls-lanterns');
    return { open: st.open, shut: st.shut, lantern: st.lantern, off: spots.filter((s) => s.off).map((s) => s.id).sort(), lanternsDrawn: !!lanterns?.visible };
  }, DATA.hours.close);
  want(late.open.length === DATA.hours.nightFood + DATA.hours.nightGoods + 1 && late.shut.length === 24 - late.open.length, `at ${DATA.hours.close}:30 open ${late.open.length}, shut ${late.shut.length}: ${say(late)}`);
  want(late.open.includes(DATA.baker), `the baker is shut at ${DATA.hours.close}:30: ${say(late.open)}`);
  want(say(late.off) === say([...late.shut].sort()), `the spots off are not the shut stalls': ${say({ off: late.off, shut: late.shut })}`);
  want(late.lantern === late.shut.length && late.lanternsDrawn, `the shut stalls' lanterns: ${late.lantern} lit, drawn ${late.lanternsDrawn}`);

  const shutOne = late.shut[0];
  const atShut = await g((id) => window.__st.standAt(id), shutOne);
  want(atShut.near !== shutOne, `at the shut stall ${shutOne} E would still do it: ${say(atShut)}`);

  const guard = DATA.guards['south-e'];
  const atGuard = await g(() => window.__st.standAt('guard-south-e'));
  want(atGuard.near === 'guard-south-e', `at the guard's spot E would do ${atGuard.near}`);
  const talk = await pressE(t, [0]);
  want(talk.heard[0]?.who === guard.name && talk.heard[0].line === guard.night, `the guard by night: ${say(talk.heard[0])}`);
  want(talk.heard[0]?.replies[0]?.text.includes(DATA.words.goodNight), `his reply by night: ${say(talk.heard[0]?.replies)}`);

  const noon = await g(() => {
    const st = window.__st.pin(2026, 5, 4, 13, 0);
    window.__st.steps(120); // (the awnings let down again, the lanterns out)
    const lanterns = window.__game.scene.getObjectByName('martia-stalls-lanterns');
    const off = window.__game.martia.city.spots.filter((s) => s.district === 'stalls' && s.off).map((s) => s.id);
    return { open: st.open.length, lantern: window.__st.d().state().lantern, lanternsDrawn: !!lanterns?.visible, off };
  });
  want(noon.open === 24 && noon.lantern === 0 && !noon.lanternsDrawn && noon.off.length === 0, `at 13:00 again: ${say(noon)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- stalls-gate (the newcomer at the South Gate)
async function gate(t) {
  const { g, want, until } = t;
  if (!(await begin(t, {}))) return;
  await g(() => window.__st.pin(2026, 5, 3, 13, 0));
  const brann = DATA.guards['south-w'];
  const at = await g(() => window.__st.standAt('guard-south-w'));
  want(at.near === 'guard-south-w', `at Brann's spot E would do ${at.near}: ${say(at)}`);
  const first = await pressE(t, [0]);
  want(first.offered.includes(brann.label), `the prompt at the guard says “${first.offered}”`);
  want(first.heard[0]?.who === brann.name && first.heard[0].line === DATA.words.rule && first.heard.length === 1, `the rule, to a newcomer: ${say(first.heard)}`);
  want(/no fighting in .+ streets\. The Dented Helm keeps a ring for that\./i.test(first.heard[0]?.line ?? ''), `the rule's words: ${say(first.heard[0]?.line)}`);
  const met = await g(() => window.__game.martia.ctx.state.hasMet?.('martia:stalls-guard') ?? null);
  want(met === true, `told the rule, he is not marked as told: ${met}`);
  const second = await pressE(t, [0]);
  want(second.heard[0]?.line === brann.day, `Brann the second time: ${say(second.heard[0])}`);

  // the city map: seven lines, “Read on.” to the last, then “That will do.”
  const atMap = await g(() => window.__st.standAt('city-map'));
  want(atMap.near === 'city-map', `at the city map E would do ${atMap.near}`);
  const map = await pressE(t, [0, 0, 0, 0, 0, 0, 0]);
  const lines = DATA.boards['city-map'].lines.length;
  want(map.heard.length === lines && map.heard.every((h) => h.who === DATA.boards['city-map'].who), `the city map read ${map.heard.length} lines of ${lines}: ${say(map.heard.map((h) => h.who))}`);
  want(map.heard.at(-1)?.replies.length === 1 && map.heard.at(-1).replies[0].text.includes(DATA.words.done), `the map's last line: ${say(map.heard.at(-1))}`);
  want(map.heard.every((h) => !/\{\w+\}/.test(h.line)), `a name left unfilled on the map: ${say(map.heard.map((h) => h.line))}`);

  // the deed board (R41): E there opens the journal on its Deeds page (panels.js PAGE_OF board → deeds)
  const atBoard = await g(() => window.__st.standAt('city-board'));
  want(atBoard.near === 'city-board', `at the deed board E would do ${atBoard.near}`);
  const offered = await t.prompt();
  want(offered.includes(DATA.labels.quest), `the prompt at the deed board says “${offered}”`);
  await t.page.keyboard.press('KeyE');
  want(await until(() => window.__game.openPanelId() === 'journal' && window.__game.openJournalPage() === 'deeds', null, 5000), 'E at the deed board did not open the journal on its Deeds page');
  await t.page.keyboard.press('Escape');
  want(await until(() => window.__game.openPanelId() === null, null, 5000), 'Escape did not shut the journal');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- stalls-quick (E pressed quickly buys nothing)
// (RULINGS R43, review 4-2) the pie man's talk opened by E and E pressed again once the line is up: no reply is lit,
// so the press only says “Choose one…”, the box stays, nothing is bought; then “Not now.” clicked: nothing spent
async function quick(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 20 }))) return;
  const row = DATA.stalls.stall11;
  await g(() => window.__st.pin(2026, 5, 3, 13, 0));
  const at = await g(() => window.__st.standAt('stall11'));
  if (!want(at.near === 'stall11', `at the pie stall's spot E would do ${at.near}: ${say(at)}`)) return;
  await t.prompt();
  await t.page.keyboard.press('KeyE');
  const up = await t.until(() => {
    const b = document.getElementById('talk');
    return !!b && !b.classList.contains('hidden') && (b.dataset.talk === 'writing' || b.dataset.talk === 'ready');
  }, null, 6000);
  if (!want(up, 'E at the pie stall opened no talk')) return;
  await g(() => {
    const b = document.getElementById('talk');
    if (b.dataset.talk === 'writing') b.querySelector('[data-talk-line]').click();
    return true;
  });
  await t.until(() => document.getElementById('talk').dataset.talk === 'ready', null, 4000);
  await t.wait(400); // (the talk's SETTLE)
  const lit = await g(() => [...document.querySelectorAll('#talk [data-reply]')].map((r) => r.classList.contains('on') || r.getAttribute('aria-selected') === 'true' || r.dataset.on === '1'));
  for (let k = 0; k < 2; k++) {
    await t.page.keyboard.press('KeyE');
    await t.wait(300);
  }
  const after = await g(() => {
    const b = document.getElementById('talk');
    return { shown: !b.classList.contains('hidden'), line: b.querySelector('[data-talk-line]')?.textContent ?? '', hint: b.querySelector('[data-talk-hint]')?.textContent ?? '', coins: window.__game.getState().coins };
  });
  want(after.shown && after.line === row.greet && /^Choose one/.test(after.hint) && after.coins === 20, `E pressed twice on the pie man's greeting: ${say({ lit, after })}`);
  await g(() => {
    document.querySelector('#talk [data-reply="1"]')?.click();
    return true;
  });
  await t.until(() => document.getElementById('talk').classList.contains('hidden') && !document.body.classList.contains('talking'), null, 4000);
  const end = await purse(t);
  want(end.coins === 20 && end.saved === 20, `after “${DATA.words.notNow}”: ${say(end)}`);
  console.log(`  stalls-quick: the replies lit ${say(lit)}; after two quick E presses ${say(after)}`);
}

export const scenarios = {
  stalls: bite,
  'stalls-loaf': loaf,
  'stalls-night': night,
  'stalls-gate': gate,
  'stalls-quick': quick,
};
