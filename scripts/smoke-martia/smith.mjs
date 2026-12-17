// MARTIA'S SMOKE SCENARIOS `smith*` — the smithy on the Strip's east side, in the running game (the SMITHY builder's
// file). The runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is the HOW-TO. This
// file imports nothing from the runner; it imports the smithy's own words (src/martia/data/smith.js, pure data) so that
// what it looks for is what the game says.
//
//   smith          a Knight with 2,100 coins at one in the afternoon: E at the forge offers "Talk to the smith"; the
//                  smith's first-meeting line, then his line on a low Athleticism with three replies; "Show me your
//                  work." opens the panel 'smith' (its five tabs, his purse); Bronze armor bought from the Buy tab by its
//                  own button: the toast, 2,000 coins gone in the stored save, the piece worn and marked his; a sword
//                  greyed with its reason (the coins); Escape shuts the panel; never more than 2 of the smithy's people
//   smith-grind    a Knight with a bronze sword in hand at an edge of 20% and 40 coins: E at the grindstone (its label
//                  offered) begins the act (the caption); stepped by hand 2.9 s nothing is taken; at 3.2 s 15 coins
//                  gone and the edge whole, in the stored save too, and the toast; then dulled again (the district's
//                  own `dull`), E, a second, two steps off the stone: cut short, nothing taken, the line said
//   smith-post     the same Knight in the yard, a step from the test post, facing it: the peace does not hold there;
//                  the Ascension's plain swing strikes it (the district counts the blow, the Ascension shows its
//                  number), and the stored save is untouched but for the time it was saved; back in the forge the
//                  peace holds again
//   smith-night    the clock pinned at 22:00: the smith abed (hidden), the apprentice minding the forge (shown); E at
//                  the forge offers "Talk to the apprentice"; Kip's first line; "Show me your work." opens the same panel
//   smith-old-blade  his old sword (the form, no row) is one blade, used once (the review's economy-1, RULINGS R43): a
//                  Knight with 9,000 coins buys a bronze sword by the panel's own button — his old soft-steel sword is
//                  KEPT as a row of his (dull, Wear), the bronze worn and offering no Put by; an aluminum one after it is
//                  told "Bought an aluminum sword." (economy-4); Wear on the old sword wears it; the stored save agrees
//   smith-wear-told  a Knight's bronze sword at 52% sharp, in Brackenley: one plain swing at a rat takes it under half,
//                  and the notice line says, once, that it is growing dull and the smith in the city can hone it (gap2-3);
//                  the next blow says nothing more
// Every scenario: the city built by the respawn at the Foregate (as city.mjs begins), the clock pinned with
// window.__game.martia.setClock (the runner's rule 3), quiet (no call-out: rule 5). A talk is walked by clicking the
// talk box's own buttons and line, never by timing; the place he stands is set and stepped by hand inside one
// evaluate (rule 2).
//
// Run by the mender of group SMITH (R43) on a build of its snapshot; `node scripts/smoke-martia.mjs --list` lists them.

import { DATA } from '../../src/martia/data/smith.js';

const say = (s) => JSON.stringify(s);
const W = DATA.words;
const fillIn = (text, map) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in map ? String(map[k]) : m));

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__sm)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const G = window.__game;
  const STEP = 1 / 60;
  const d = () => G.martia.districts.smith;
  const site = () => G.martia.city.sites.smithy;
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
  // set him at a point of the WORLD facing another, stepped a second and a half by hand (the people made)
  const standAt = (x, z, lookX, lookZ, n = 90) => {
    G.player.respawn(x, z);
    G.player.setEnabled(true);
    if (lookX !== undefined) G.player.faceYaw(Math.atan2(lookX - x, lookZ - z));
    steps(n);
    const near = G.martia.nearest();
    return { at: { x: +G.player.pos.x.toFixed(2), z: +G.player.pos.z.toFixed(2) }, near: near ? near.id : null, peaceful: G.player.peaceful };
  };
  const atSpot = (id) => {
    const s = site().spots.find((x) => x.id === id);
    const a = site().places.anvil;
    return s ? standAt(s.x, s.z, id === 'forge' ? a.x : site().places.stone.x, id === 'forge' ? a.z : site().places.stone.z) : { lost: id };
  };
  const pin = (y, mo, day, h, mi) => {
    G.martia.setClock(new Date(y, mo, day, h, mi));
    steps(30);
    return d().state();
  };
  const saved = () => JSON.parse(localStorage.getItem('crownbound_save') || 'null');
  window.__sm = { box, steps, standAt, atSpot, pin, d, site, saved };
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
  const has = await t.g(() => !!window.__game.martia.districts?.smith && !!window.__game.martia.city?.sites?.smithy);
  if (!t.want(has, 'the city has no smith district or no smithy site')) return false;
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
    await t.g(() => {
      const b = document.getElementById('talk');
      if (b.dataset.talk === 'writing') b.querySelector('[data-talk-line]').click();
      return true;
    });
    if (!(await t.until(() => document.getElementById('talk').dataset.talk === 'ready', null, 4000))) break;
    const now = await t.g(() => window.__sm.box());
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

const KNIGHT_SWORD = {
  rank: 'Knight',
  coins: 40,
  owned: ['sword'],
  wielded: 'sword',
  gear: { items: [{ id: 'g1', slot: 'sword', mat: 'bronze', sharp: 0.2 }], worn: { sword: 'g1' } },
};

// ---------------------------------------------------------------- smith (the forge, the talk, the panel, a purchase)
async function forge(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 2100 }))) return;
  await g(() => window.__sm.pin(2026, 5, 3, 13, 0));
  const at = await g(() => window.__sm.atSpot('forge'));
  want(at.near === 'forge', `at the forge's spot E would do ${at.near}: ${say(at)}`);
  const st = await g(() => window.__sm.d().state());
  want(st.shown <= 2 && st.shown === 2 && !st.night, `by day at the forge ${st.shown} of the smithy's people are shown: ${say(st)}`);

  const one = await pressE(t, [0]);
  want(one.offered.includes(DATA.labels.forge), `the prompt at the forge says “${one.offered}”, not “${DATA.labels.forge}”`);
  want(one.heard[0]?.who === DATA.names.smith && one.heard[0]?.line === W.smithFirst, `his first line: ${say(one.heard[0])}`);
  const second = one.heard[1];
  want(DATA.ath.some((r) => r.line === second?.line), `his line on the Athleticism: ${say(second)}`);
  want(second?.replies.length === 3 && second.replies.map((r) => r.text).join('|').includes(W.showWork) && second.replies[2]?.text.includes(W.notNow), `his replies: ${say(second?.replies)}`);
  const open = await t.until(() => window.__game.openPanelId() === 'smith', null, 4000);
  want(open, 'Show me your work. did not open the smith’s panel');
  const panel = await g(() => {
    const body = document.getElementById('smith-body');
    return {
      tabs: [...body.querySelectorAll('[data-smith-tab]')].map((b) => b.dataset.smithTab),
      purse: body.querySelector('[data-smith-purse]')?.textContent ?? '',
      armor: !!body.querySelector('[data-buy="armor:bronze"]:not([disabled])'),
      sword: body.querySelector('[data-smith-row="sword:bronze"] .smith-why')?.textContent ?? '',
      style: !!document.getElementById('martia-smith-style'),
    };
  });
  want(say(panel.tabs) === say(['buy', 'won', 'gear', 'sharpen', 'mend']) && panel.style, `the panel's tabs: ${say(panel)}`);
  want(panel.purse === fillIn(DATA.panel.coins, { n: 2100 }), `the panel's purse says “${panel.purse}”`);
  want(panel.armor, `bronze armor cannot be bought with 2,100 coins: ${say(panel)}`);
  want(panel.sword === fillIn(DATA.told.why.coins, { price: 4000, have: 2100 }), `the bronze sword's row says “${panel.sword}”`);
  // buy the bronze armor by its own button
  await g(() => {
    document.querySelector('#smith-body [data-buy="armor:bronze"]').click();
    return true;
  });
  const after = await g(() => {
    const s = window.__sm.saved();
    const row = document.querySelector('#smith-body [data-smith-row="armor:bronze"]');
    return { coins: s?.coins, gear: s?.gear, row: row?.textContent.replace(/\s+/g, ' ').trim() ?? '', buy: !!row?.querySelector('[data-buy]') };
  });
  want(after.coins === 100 && after.gear?.items?.[0]?.mat === 'bronze' && after.gear?.worn?.armor === after.gear.items[0].id, `after buying bronze armor the stored save holds ${say(after)}`);
  want(!after.buy && after.row.includes(DATA.panel.yours), `the bronze armor's row is not marked his: ${say(after.row)}`);
  const toasts = await t.toasts();
  want(toasts.includes(fillIn(DATA.told.bought, { what: 'bronze armor', price: 2000 })), `no toast of the purchase: ${toasts}`);
  await t.page.keyboard.press('Escape');
  want(await t.until(() => window.__game.openPanelId() !== 'smith', null, 3000), 'Escape did not shut the smith’s panel');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- smith-grind (the 3-second act)
async function grind(t) {
  const { g, want } = t;
  if (!(await begin(t, KNIGHT_SWORD))) return;
  await g(() => window.__sm.pin(2026, 5, 3, 13, 0));
  const at = await g(() => window.__sm.atSpot('grindstone'));
  want(at.near === 'grindstone', `at the grindstone E would do ${at.near}: ${say(at)}`);
  const offered = await t.prompt();
  want(offered.includes(DATA.labels.grindstone), `the prompt at the grindstone says “${offered}”`);
  await t.page.keyboard.press('KeyE');
  const run = await g(() => {
    const G = window.__game;
    const read = () => ({ coins: G.getState().coins, sharp: G.getState().gear.items[0].sharp, grinding: !!window.__sm.d().state().grinding });
    const began = read();
    // (the world ran on by itself between the press and this evaluate: step to 2.9 s of the act from where it stands)
    const t0 = window.__sm.d().state().grinding?.t ?? 0;
    window.__sm.steps(Math.max(0, Math.round((2.9 - t0) * 60)));
    const mid = read();
    window.__sm.steps(18); // 3.2 s
    const end = read();
    const s = window.__sm.saved();
    return { began, mid, end, saved: { coins: s?.coins, sharp: s?.gear?.items?.[0]?.sharp } };
  });
  want(run.began.grinding && run.mid.grinding && run.mid.coins === 40 && run.mid.sharp === 0.2, `2.9 s into the act something was taken: ${say(run)}`);
  want(!run.end.grinding && run.end.coins === 25 && run.end.sharp === 1 && run.saved.coins === 25 && run.saved.sharp === 1, `as the act ended: ${say(run)}`);
  const captions = await t.captions();
  const toasts = await t.toasts();
  want(captions.includes(W.grindStart), `the act began with no caption: ${captions}`);
  want(toasts.includes(fillIn(W.grindDone, { form: 'bronze sword', price: 15 })), `no word that the edge was honed: ${toasts}`);
  // cut short: dulled again, E, a second, two steps off
  await g(() => window.__sm.d().dull() && true);
  await g(() => window.__sm.atSpot('grindstone'));
  await t.page.keyboard.press('KeyE');
  const cut = await g(() => {
    const G = window.__game;
    window.__sm.steps(60);
    const p = G.player.pos;
    const st = window.__sm.site().places.stone;
    window.__sm.standAt(p.x + (p.x - st.x) * 2, p.z + (p.z - st.z) * 2, undefined, undefined, 30);
    window.__sm.steps(240);
    return { coins: G.getState().coins, sharp: G.getState().gear.items[0].sharp, grinding: !!window.__sm.d().state().grinding };
  });
  want(!cut.grinding && cut.coins === 25 && cut.sharp === 0, `cut short, something was taken: ${say(cut)}`);
  const told = await t.toasts();
  want(told.includes(W.grindOff), `walking off the stone said nothing: ${told}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- smith-post (the test post in the yard)
async function post(t) {
  const { g, want } = t;
  if (!(await begin(t, KNIGHT_SWORD))) return;
  await g(() => window.__sm.pin(2026, 5, 3, 13, 0));
  const hit = await g(() => {
    const G = window.__game;
    const site = window.__sm.site();
    const po = site.places.post;
    const m = site.marks.yard;
    const k = 1.0 / Math.hypot(m.x - po.x, m.z - po.z);
    const where = window.__sm.standAt(po.x + (m.x - po.x) * k, po.z + (m.z - po.z) * k, po.x, po.z);
    const before = JSON.stringify({ ...window.__sm.saved(), lastPlayedAt: 0 });
    const struck0 = window.__sm.d().state().struck;
    const numbers0 = G.damageShown().length;
    G.ascent.swing();
    const after = JSON.stringify({ ...window.__sm.saved(), lastPlayedAt: 0 });
    const st = window.__sm.d().state();
    window.__sm.steps(6);
    return { where, struck: st.struck - struck0, numbers: G.damageShown().length - numbers0, damage: st.lastDamage, rocked: window.__sm.d().state().postTilt, same: before === after };
  });
  want(hit.where.peaceful === false, `in the yard the peace still holds: ${say(hit.where)}`);
  want(hit.struck === 1 && hit.damage > 0, `the plain swing did not strike the post once: ${say(hit)}`);
  want(hit.numbers >= 1, `no number was shown over the post: ${say(hit)}`);
  want(hit.rocked > 0, `the post did not rock: ${say(hit)}`);
  want(hit.same, 'striking the post changed the stored save');
  const inForge = await g(() => {
    const m = window.__sm.site().marks.forge;
    return window.__sm.standAt(m.x, m.z);
  });
  want(inForge.peaceful === true, `in the forge the peace does not hold: ${say(inForge)}`);
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- smith-night (the apprentice minds the forge)
async function night(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 10 }))) return;
  const st = await g(() => window.__sm.pin(2026, 5, 3, 22, 0));
  const at = await g(() => window.__sm.atSpot('forge'));
  const who = await g(() => {
    const f = window.__sm.d().figures();
    return { smith: !!f.smith?.shown, apprentice: !!f.apprentice?.shown, state: window.__sm.d().state() };
  });
  want(st.night && who.apprentice && !who.smith && who.state.shown === 1, `at 22:00 the smith is not abed or the apprentice not minding: ${say(who)}`);
  want(at.near === 'forge', `at the forge's spot E would do ${at.near}: ${say(at)}`);
  const one = await pressE(t, [0]);
  want(one.offered.includes(DATA.labels.forgeNight), `the prompt at night says “${one.offered}”, not “${DATA.labels.forgeNight}”`);
  want(one.heard[0]?.who === DATA.names.apprentice && one.heard[0]?.line === W.pipFirst, `the apprentice's first line: ${say(one.heard[0])}`);
  want(await t.until(() => window.__game.openPanelId() === 'smith', null, 4000), 'at night "Show me your work." did not open the smith’s panel');
  await t.page.keyboard.press('Escape');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- smith-old-blade (economy-1, economy-4)
async function oldBlade(t) {
  const { g, want } = t;
  if (!(await begin(t, { rank: 'Knight', coins: 9000, owned: ['sword'], wielded: 'sword' }))) return;
  await g(() => window.__sm.pin(2026, 5, 3, 13, 0));
  const click = (sel) => g((sel) => {
    const b = document.querySelector(sel);
    b?.click();
    return !!b;
  }, sel);
  await g(() => window.__game.martia.ctx.openPanel('smith') ?? true);
  want(await t.until(() => window.__game.openPanelId() === 'smith', null, 4000), 'the smith’s panel did not open');
  await click('#smith-body [data-smith-tab="gear"]');
  const old = await g(() => !!document.querySelector('#smith-body [data-gear-row="sword"]'));
  want(old, 'his old sword is not in Your gear before anything is bought');
  await click('#smith-body [data-smith-tab="buy"]');
  want(await click('#smith-body [data-buy="sword:bronze"]'), 'no Buy button on the bronze sword');
  await t.wait(300);
  const one = await g(() => {
    const s = window.__sm.saved();
    return { items: s?.gear?.items, worn: s?.gear?.worn, coins: s?.coins };
  });
  const kept = one.items?.find((r) => r.mat === 'soft-steel');
  const bronze = one.items?.find((r) => r.mat === 'bronze');
  want(one.coins === 5000 && kept && kept.sharp === 0 && bronze && one.worn?.sword === bronze.id && one.items.length === 2, `bronze bought over his old sword: the stored save holds ${say(one)}`);
  await click('#smith-body [data-smith-tab="gear"]');
  const gearTab = await g(() => ({
    virtual: !!document.querySelector('#smith-body [data-gear-row="sword"]'),
    putBy: [...document.querySelectorAll('#smith-body [data-putby]')].map((b) => b.dataset.putby),
    wear: [...document.querySelectorAll('#smith-body [data-wear]')].map((b) => b.dataset.wear),
  }));
  want(!gearTab.virtual && !gearTab.putBy.includes('sword') && gearTab.wear.includes(kept?.id), `Your gear with bronze worn: ${say(gearTab)} (want the old sword kept with Wear, no Put by on a blade)`);
  await click('#smith-body [data-smith-tab="buy"]');
  const ssRow = await g(() => document.querySelector('#smith-body [data-smith-row="sword:soft-steel"]')?.innerHTML ?? '');
  want(ssRow.includes(`data-wear="${kept?.id}"`) && !ssRow.includes('data-buy='), `the soft-steel sword's Buy row with his old one kept: ${say(ssRow.replace(/\s+/g, ' ').slice(0, 300))}`);
  want(await click('#smith-body [data-buy="sword:aluminum"]'), 'no Buy button on the aluminum sword');
  await t.wait(300);
  const toasts = await t.toasts();
  want(toasts.includes(fillIn(DATA.told.bought, { what: 'a bronze sword', price: 4000 })) && toasts.includes(fillIn(DATA.told.bought, { what: 'an aluminum sword', price: 1600 })) && !/\ba aluminum/.test(toasts), `the purchases were told: ${toasts}`);
  await click('#smith-body [data-smith-tab="gear"]');
  want(await click(`#smith-body [data-wear="${kept?.id}"]`), 'no Wear on his old sword');
  await t.wait(300);
  const two = await g(() => window.__sm.saved()?.gear);
  want(two?.items?.length === 3 && two.worn?.sword === kept?.id, `after wearing his old sword again the stored save holds ${say(two)}`);
  await t.page.keyboard.press('Escape');
  await g(() => window.__game.martia.setClock(null) ?? true);
}

// ---------------------------------------------------------------- smith-wear-told (gap2-3)
async function wearTold(t) {
  const { g, want } = t;
  await t.page.setViewport({ width: 1280, height: 720 });
  await t.seed(t.save({ rank: 'Knight', coins: 0, owned: ['sword'], wielded: 'sword', gear: { items: [{ id: 'g1', slot: 'sword', mat: 'bronze', sharp: 0.52 }], worn: { sword: 'g1' } } }));
  await t.load('');
  if (!want(await t.until(() => !!window.__game?.ascent && !!window.__game?.rats?.list?.some((r) => r.alive)), 'no Ascension, or no live rat in Brackenley')) return;
  // a live rat held still, him a step from it and facing it: one plain swing, stepped by hand (rule 2)
  const blow = () => g(() => {
    const G = window.__game;
    const rat = G.rats.list.find((r) => r.alive);
    rat.stun = 5;
    G.player.respawn(rat.x - 0.9, rat.z);
    G.player.setEnabled(true);
    G.player.faceYaw(Math.atan2(rat.x - G.player.pos.x, rat.z - G.player.pos.z));
    for (let i = 0; i < 4; i++) G.player.update(1 / 60, 0, G.colliders);
    rat.x = G.player.pos.x + Math.sin(G.player.facing) * 0.9;
    rat.z = G.player.pos.z + Math.cos(G.player.facing) * 0.9;
    G.ascent.swing();
    for (let i = 0; i < 30; i++) G.player.update(1 / 60, 0, G.colliders);
    return G.getState().gear.items[0].sharp;
  });
  const s1 = await blow();
  await t.wait(1500);
  const told1 = (await t.toasts()).split(' | ').filter((x) => /growing dull/.test(x));
  const dull = 'Your bronze sword is growing dull. The smith in Martia can hone it.';
  want(s1 < 0.5 && told1.length === 1 && told1[0] === dull, `one blow at a rat took the edge to ${s1}: told ${say(told1)} (want once: “${dull}”)`);
  const s2 = await blow();
  await t.wait(1500);
  const told2 = (await t.toasts()).split(' | ').filter((x) => /growing dull/.test(x));
  want(s2 < s1 && told2.length === 1, `a second blow (edge ${s2}) said it again: ${say(told2)}`);
}

export const scenarios = {
  smith: forge,
  'smith-grind': grind,
  'smith-post': post,
  'smith-night': night,
  'smith-old-blade': oldBlade,
  'smith-wear-told': wearTold,
};
