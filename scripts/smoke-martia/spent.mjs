// MARTIA'S SMOKE SCENARIOS `spent-*` — out of strength where the city puts him: in the saddle, and a spent hold
// shut under a panel (review 4-1, RULINGS R43; group PLAY's file). The runner, scripts/smoke-martia.mjs, loads every
// *.mjs of this folder; its head comment is the HOW-TO. This file imports nothing from the runner. What main.js does
// here (stepSpent, keysWithheld, beginHomeward) is pinned line by line in plain node by scripts/bench/spent.node.mjs;
// these two prove the same in the running game.
//
//   spent-saddle  Bess stood at the racecourse's start line in Martia and him up on her; the last of his strength
//                 drained in the saddle: he is sent home as a man on foot is (main.js beginHomeward → hurryHome):
//                 within a few seconds resting, the way he went 'hurried', asleep (mode 'sleep'), out of the saddle,
//                 Bess stood at her tether by the hovel (-9.5, 5.6), the rest card up. (Before R43 he rode on at
//                 nought, told nothing, for ever — and any panel shut over that left every key dead.)
//   spent-panel   by the village fire, sat down to warm himself, the last of his strength drained: he is spent and
//                 waiting (sitting is no settled stance to send home from), his keys his own; M unrolls the map and
//                 Esc rolls it up: his keys still answer (a spent hold alone never takes them); W gets him up, and he
//                 sets off for home on foot (homeward, the walk's route, the keys let go for the walk).
// Each scenario: no clock pinned (no hour or day is read), quiet (the runner's rule 5).

const say = (s) => JSON.stringify(s);
const today = () => new Date().toISOString().slice(0, 10);
const TETHER_HOME = { x: -9.5, z: 5.6 }; // (main.js TETHER_HOME: along the hovel's south wall)

// ---------------------------------------------------------------- spent-saddle
async function spentSaddle(t) {
  const { g, want } = t;
  await t.page.setViewport({ width: 1280, height: 720 });
  await t.seed(t.save({ coins: 10, horse: { bought: today(), name: 'Bess' } }));
  await t.load('');
  if (!want(await t.until(() => !!window.__game?.martia && !!window.__game?.realm), 'the game never published __game')) return;
  await g(() => {
    const G = window.__game;
    const sp = G.realm.FOREGATE.spawn;
    G.player.respawn(sp.x, sp.z);
    G.player.setEnabled(true);
    return true;
  });
  const ready = await g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 90000))]));
  if (!want(ready, 'the city was never built (__game.martia.ready did not settle in 90 s)')) return;
  // Bess at the course's start line, him beside her and up (as race.mjs puts him up)
  await g(() => {
    const G = window.__game;
    const m = G.martia.city.sites.racecourse.marks.line;
    G.horse.stand({ x: m.x, z: m.z, facing: m.facing });
    const s = G.horse.steed();
    G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
    G.player.setEnabled(true);
    G.horse.mount();
    return true;
  });
  if (!want(await t.until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 20000), 'he never got up on Bess')) return;
  const up = await g(() => {
    const G = window.__game;
    const s = G.player.riding;
    G.drainStamina(G.getState().stamina.current);
    return { stamina: G.getState().stamina.current, flag: !!G.getState().stamina.spent, mode: G.player.mode, riding: !!s, at: s ? [+s.x.toFixed(1), +s.z.toFixed(1)] : null };
  });
  want(up.stamina === 0 && up.flag && up.mode === 'ride' && up.riding, `drained in the saddle: ${say(up)}`);
  const home = await t.until(() => window.__game.spent().resting, null, 20000);
  const got = await g(() => {
    const G = window.__game;
    const c = document.getElementById('rest-card');
    const s = G.horse.steed();
    return { ...G.spent(), mode: G.player.mode, riding: !!G.player.riding, steed: s ? [+s.x.toFixed(2), +s.z.toFixed(2)] : null, card: !!c && !c.classList.contains('hidden'), enabled: G.player.isEnabled() };
  });
  want(home && got.resting && got.last === 'hurried' && got.mode === 'sleep' && !got.riding, `spent in the saddle he was not sent home: ${say(got)}`);
  want(got.steed && Math.hypot(got.steed[0] - TETHER_HOME.x, got.steed[1] - TETHER_HOME.z) < 0.5, `Bess is not at her tether by the hovel: ${say(got.steed)}`);
  want(got.card && !got.enabled, `abed the rest card is up and the keys let go: ${say({ card: got.card, enabled: got.enabled })}`);
  console.log(`  spent-saddle: drained at ${say(up.at)}; ${say(got)}`);
}

// ---------------------------------------------------------------- spent-panel
async function spentPanel(t) {
  const { g, want } = t;
  await t.page.setViewport({ width: 1280, height: 720 });
  await t.seed(t.save({ coins: 10 }));
  await t.load('');
  if (!want(await t.until(() => !!window.__game?.player && !!window.__game?.spent), 'the game never published __game')) return;
  // by the fire (as main's `hearth` scenario stands him): stood still he sits to warm himself — stepped by hand
  const sat = await g(() => {
    const G = window.__game;
    const p = G.player;
    p.respawn(-3.0, 6.9);
    p.setEnabled(true);
    for (let i = 0; i < 180; i++) p.update(1 / 60, 0, G.colliders);
    return { mode: p.mode, sit01: +p.sit01.toFixed(2) };
  });
  if (!want(sat.mode === 'sit', `he never sat down by the fire: ${say(sat)}`)) return;
  const drained = await g(() => {
    const G = window.__game;
    G.drainStamina(G.getState().stamina.current);
    return { stamina: G.getState().stamina.current, ...G.spent(), mode: G.player.mode, enabled: G.player.isEnabled() };
  });
  await t.wait(600); // (the page's own frames: stepSpent runs, and finds him sat — he waits, spent)
  const waiting = await g(() => ({ ...window.__game.spent(), mode: window.__game.player.mode, enabled: window.__game.player.isEnabled() }));
  want(drained.stamina === 0 && waiting.pending && !waiting.homeward && waiting.mode === 'sit' && waiting.enabled, `spent by the fire: ${say({ drained, waiting })}`);
  // M unrolls the map; Esc rolls it up
  await t.page.keyboard.press('KeyM');
  const opened = await t.until(() => window.__game.openPanelId() === 'map', null, 5000);
  await t.wait(400);
  await t.page.keyboard.press('Escape');
  const shut = await t.until(() => !window.__game.openPanelId(), null, 5000);
  await t.wait(400);
  const after = await g(() => ({ ...window.__game.spent(), mode: window.__game.player.mode, enabled: window.__game.player.isEnabled(), panel: window.__game.openPanelId() ?? null }));
  want(opened && shut && after.enabled && after.pending && after.mode === 'sit', `M then Esc while spent and waiting: the keys ${after.enabled ? 'answer' : 'are dead'} (${say({ opened, shut, after })})`);
  // W gets him up, and from his feet he sets off for home
  await t.page.keyboard.down('KeyW');
  // Movement polls held keys each frame. On a software renderer the entire
  // key press can otherwise fall between two frames.
  await g(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
  await t.page.keyboard.up('KeyW');
  const going = await t.until(() => window.__game.spent().homeward, null, 8000);
  const walk = await g(() => ({ ...window.__game.spent(), mode: window.__game.player.mode, route: !!window.__game.player.route, enabled: window.__game.player.isEnabled() }));
  want(going && walk.homeward && walk.route && !walk.enabled, `up from the fire he did not set off for home: ${say(walk)}`);
  console.log(`  spent-panel: sat ${say(sat)}; after M and Esc ${say(after)}; up and ${say(walk)}`);
}

export const scenarios = {
  'spent-saddle': spentSaddle,
  'spent-panel': spentPanel,
};
