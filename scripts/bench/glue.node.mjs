// The Ascension's glue, stepped in plain node (a dev tool, not the game):
//   node scripts/bench/glue.node.mjs
// src/ascent/ascent.js itself — initAscent, as main.js calls it — is built on the
// real world with main.js's handle stood in, and stepped by hand. What it proves
// is what a browser cannot be made to show: that everything the Ascension does
// "a moment later" is counted by the WORLD's clock.
//   · the Coronation: with the world stepped and no time passed on the wall he is
//     crowned on the beat; the lock is told to wait (busy) for its whole length;
//     the guard is gone and he is on his feet after; and a ceremony cut short (the
//     world left under it) crowns no one, leaves the crown owed and the yard clear;
//   · an artificer's minute at the bench is the world's too, and a fall undoes it;
//   · E waits while his body is still an art's;
//   · what he had set down is put away as he mounts (nothing of his fights from the saddle).
// Exits 1 on any fault. Run it after touching ascent.js or coronation.js.
import './ascent-dom.mjs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};

// ---------- the world, and main.js's handle stood in ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const seen = { toasts: [], captions: [], calls: [], talks: 0 };
let place = 'village';
let runTalks = false; // a staged talk's script is run (the ceremony), or only counted (E at Sir Warin)
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats: createRats(scene),
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
  terrainHeight,
  toast: (text) => seen.toasts.push(text),
  caption: (text) => seen.captions.push(text),
  callOut: (who, text) => seen.calls.push(`${who}: ${text}`),
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage() {},
  runTalk: async () => true,
  talkTo: async (npc, script) => {
    seen.talks += 1;
    return runTalks ? script() : null;
  },
  focusOn() {},
  isPanelOpen: () => false,
  place: () => place,
  hour: () => 13,
  introductions: false,
});

// the world stepped by hand; between steps whatever was waiting on it is let run
const settle = () => new Promise((resolve) => setImmediate(resolve));
const step = async (seconds, dt = 1 / 30) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, 0, world.colliders);
    ascent.update(dt);
    await settle();
  }
};
const put = (x, z) => {
  player.respawn(x, z);
  player.setEnabled(true);
};
const st = S.getState();
const guard = () => scene.children.filter((o) => o.name === 'coronation-guard').length;
const told = (list, re) => list.some((line) => re.test(line));

// ---------- the Coronation, by the world's clock ----------
st.rank = 'King';
st.stats.ath = { level: 20, xp: 0 };
st.path = { id: 'sword', chosenAt: 'x', learned: { lunge: 'x' } };
st.coronationAt = new Date(2026, 5, 1).toISOString();
st.arc = {};
S.commit('path', 'arc');
const yard = ascent.places().warin;
put(yard.x, yard.z);
await step(0.3);
want(S.coronationOwed() && !ascent.busy(), 'a King not yet crowned is not owed his coronation (or the glue is busy at rest)');

runTalks = true;
const t0 = Date.now();
let held = ascent.crown();
await settle();
want(ascent.busy(), 'the ceremony does not tell the lock to wait');
await step(15.2); // (the crown is set on his head 15.6 seconds in)
want(!S.isCrowned(), 'he is crowned before the words are said');
want(guard() >= 6, `only ${guard()} of the guard drawn up`);
want(player.mode === 'art' && player.art?.anim === 'kneel', `he is not kneeling for it (mode ${player.mode})`);
await step(0.8);
want(S.isCrowned(), 'sixteen seconds of the world on, the crown is not on his head');
want(told(seen.calls, /— rise, King/), 'nobody said “rise, King”');
want(ascent.busy(), 'the lock is let down before the ceremony is over');
await step(9.5);
want((await held) === true, 'the ceremony did not answer that he was crowned');
const wall = (Date.now() - t0) / 1000;
want(wall < 12, `the ceremony took ${wall.toFixed(1)} s on the wall: it is not counted by the world's clock`);
want(!ascent.busy() && guard() === 0, `after the ceremony: busy ${ascent.busy()}, ${guard()} of the guard left in the yard`);
want(told(seen.captions, /Long live the King/) && told(seen.toasts, /You are crowned King/), 'the crowning was not told');
await step(0.2);
want(player.mode === 'normal', `he is left in mode ${player.mode}`);
console.log(`the Coronation: crowned on the beat by the world's clock (${wall.toFixed(1)} s on the wall for its 24 s)`);

// ---------- ...and cut short ----------
delete st.arc.crowned;
S.commit('arc');
seen.toasts.length = 0;
put(yard.x, yard.z);
await step(0.2);
held = ascent.crown();
await step(6); // he kneels, the guard stands
want(guard() >= 6 && ascent.busy() && player.mode === 'art', 'the second ceremony never began');
place = 'campus';
ascent.onPlace('campus'); // the world left under it
await settle();
want((await held) === false, 'a ceremony cut short answers that he was crowned');
want(!S.isCrowned() && S.coronationOwed(), 'a ceremony cut short crowned him (or the crown is no longer owed)');
want(!ascent.busy() && guard() === 0, `cut short: busy ${ascent.busy()}, ${guard()} of the guard left standing`);
want(!told(seen.toasts, /You are crowned King/), 'a ceremony cut short told him he was crowned');
place = 'village';
ascent.onPlace('village');
await step(0.2);
want(player.mode === 'normal', `cut short, he is left in mode ${player.mode}`);
console.log('the Coronation cut short: no crown, still owed, the yard clear');
runTalks = false;

// ---------- E waits while his body is an art's ----------
put(yard.x, yard.z);
await step(0.3);
seen.talks = 0;
ascent.arts.readyAll();
want(ascent.arts.use(1) && player.mode === 'art', 'the Lunge was not cast');
ascent.interact(ascent.trainer.spot);
want(seen.talks === 0, 'a talk with Sir Warin began in the middle of an art');
await step(3);
ascent.interact(ascent.trainer.spot);
want(seen.talks === 1, `E at Sir Warin, on his feet again: ${seen.talks} talks begun (1 wanted)`);
await step(0.2);
console.log('E at Sir Warin: refused mid-art, taken once he is on his feet');

// ---------- an artificer's minute at the bench ----------
const device = P.artsOf('artificer').find((a) => typeof a.slot === 'number');
st.stats.int = { level: device.level, xp: 0 };
st.path = { id: 'artificer', chosenAt: 'x', learned: {} };
S.commit('path');
ascent.setBuilding(device.id);
const bench = ascent.places().bench;
put(bench.x, bench.z);
await step(0.3);
seen.toasts.length = 0;
ascent.interact(ascent.trainer.bench);
want(player.mode === 'art', 'he does not set to work at the bench');
await new Promise((resolve) => setTimeout(resolve, 400)); // (time on the wall alone builds nothing)
await step(1.0);
ascent.fell(); // a fall in the middle of it
await step(3);
want(S.getPath().learned[device.id] === undefined && S.artToBuild() === device.id, 'a device half built when he fell was built all the same');
put(bench.x, bench.z);
await step(0.3);
ascent.interact(ascent.trainer.bench);
await step(2.0);
want(S.getPath().learned[device.id] === undefined, 'the device is built before the work is done');
await step(0.6);
want(S.getPath().learned[device.id] !== undefined && told(seen.toasts, new RegExp(`You have built the ${device.name}`)), `the ${device.name} was not built at the bench`);
console.log(`the bench: the ${device.name} built in its 2.3 seconds of the world, and not by a man who fell`);

// ---------- nothing of his fights on from the saddle ----------
const springald = P.artsOf('artificer').find((a) => a.id === 'springald');
st.stats.int = { level: springald.level, xp: 0 };
st.path = { id: 'artificer', chosenAt: 'x', learned: Object.fromEntries(P.artsOf('artificer').map((a) => [a.id, 'x'])) };
S.commit('path', 'stats');
put(yard.x, yard.z);
await step(0.3);
ascent.arts.readyAll();
want(ascent.arts.use(springald.slot), 'the Springald was not set');
await step(2.5);
want(ascent.arts.state().turrets === 1, `the Springald set: ${JSON.stringify(ascent.arts.state())}`);
seen.toasts.length = 0;
player.riding = { rider: player }; // (into the saddle: player.mount's own mark — the glue alone is stepped for it)
ascent.update(1 / 30);
player.riding = null;
ascent.update(1 / 30);
want(ascent.arts.state().turrets === 0 && told(seen.toasts, /As you mount, what you had set down is put away/), `mounted, his Springald fights on: ${JSON.stringify(ascent.arts.state())}`);
console.log('the saddle: what he had set down is put away as he mounts');

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: the ceremony, the bench and E keep the world’s time');
process.exit(0);
