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
//   · what he had set down is put away as he mounts (nothing of his fights from the saddle);
//   · an artificer's device waiting at the bench: Sir Warin is told of it and does not teach it twice,
//     the arts behind it say it comes first (tile, key, Character page), and the mark leads to the bench
//     in the village and to the work out on the road, or once he has been sent to it;
//   · a wizard is told his bare hands can cast at the rank of CONFIG.paths.handsFrom, wherever it is set.
// Exits 1 on any fault. Run it after touching ascent.js, coronation.js, trainerTalk.js or ui/character.js.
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
const { renderCharacter } = await import('../../src/ui/character.js');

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

// ---------- a device raised for a shot is put away when the shot is cut short ----------
// The crossbow is in his hands for the length of its cast. A journey taken in the middle of it (the
// village's world is not stepped on the road, nor at Highstrand) or a fall does not leave it there.
{
  const bow = P.artsOf('artificer').find((a) => a.id === 'crossbow');
  for (const cut of ['a journey', 'a fall']) {
    put(yard.x, yard.z);
    await step(0.3);
    ascent.arts.readyAll();
    const raised = ascent.arts.use(bow.slot) && player.implement === bow.id;
    await step(0.3);
    if (cut === 'a journey') {
      place = 'campus';
      ascent.onPlace('campus');
    } else ascent.fell();
    await settle();
    const there = player.implement;
    if (cut === 'a journey') {
      place = 'village';
      ascent.onPlace('village');
    }
    await step(0.5);
    want(raised && there === null && player.implement === null, `the ${bow.name} raised (${raised}), and ${cut} in the middle of the shot: in his hands ${JSON.stringify(there)}, then ${JSON.stringify(player.implement)}`);
  }
  console.log('the crossbow: put away when a journey or a fall cuts the shot short');
}

// ---------- the talk with Sir Warin, as the glue stages it ----------
// A second glue on the same world, this one SPEAKING (introductions on: the narrator's toasts and the
// waymark are his), its talks run through a speech box that answers as it is told to.
{
  const heard = [];
  const toasts = [];
  let answer = () => 0; // (line, replies) → which reply
  const LEFT = Symbol('the talk was left');
  let leaveAt = null; // a line he walks off under (Esc as it is being said)
  const speaking = initAscent({
    scene,
    camera: null,
    player,
    world,
    rats: createRats(scene),
    dummy: createDummy(world.dummy),
    orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
    terrainHeight,
    toast: (text) => toasts.push(text),
    caption() {},
    callOut() {},
    sfx: new Proxy({}, { get: () => () => {} }),
    showDamage() {},
    // (as ui/talk.js runs one: a talk LEFT stops its script at the line it was waiting on)
    runTalk: async (script) => {
      try {
        await script({
          say: async (who, text, o = {}) => {
            heard.push(text);
            if (leaveAt?.test(text)) throw LEFT;
            return o.replies ? answer(text, o.replies) : undefined;
          },
          pause: async () => {},
        });
      } catch (e) {
        if (e !== LEFT) throw e;
        return false;
      }
      return true;
    },
    talkTo: async (npc, script) => script(),
    focusOn() {},
    isPanelOpen: () => false,
    place: () => 'village',
    hour: () => 13,
    introductions: true,
  });
  const reply = (...wanted) => (text, replies) => {
    for (const w of wanted) {
      const i = replies.findIndex((r) => (w instanceof RegExp ? w.test(r) : r === w));
      if (i >= 0) return i;
    }
    return replies.length - 1; // (the last is always the way out)
  };
  const wall = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const fresh = (rank, levels, more = {}) => {
    for (const k of ['path', 'arc', 'met', 'folk']) delete st[k];
    st.rank = rank;
    st.stats = { ath: { level: levels[0], xp: 0 }, int: { level: levels[1], xp: 0 }, wis: { level: levels[2], xp: 0 }, inf: { level: levels[3], xp: 0 } };
    st.coronationAt = null;
    Object.assign(st, more);
    S.commit('path', 'arc', 'stats');
    heard.length = 0;
  };
  put(yard.x, yard.z);
  await step(0.2);

  // a King who never took a path, meeting him for the first time and putting the crown off:
  // he says who he is ONCE, and greets a King as a King
  fresh('King', [18, 18, 17, 17], { coronationAt: new Date(2026, 5, 1).toISOString() });
  answer = reply('Not yet', 'Not today');
  await speaking.talkWithWarin();
  const intros = heard.filter((line) => /^I am Sir /.test(line)).length;
  want(intros === 1, `a King who puts the crown off hears him say who he is ${intros} times: ${heard.join(' / ')}`);
  want(heard.some((line) => /^A King, and no path yet\./.test(line)) && !heard.some((line) => /A Squire\. Good/.test(line)), `a King with no path is greeted: ${heard.join(' / ')}`);

  // a Squire chooses his path: nothing is said over the talk of the art he is that moment being
  // taught — but an art that stands ready behind it is told, as it always was
  const [first, second] = P.artsOf('sword').filter((a) => typeof a.slot === 'number');
  for (const ath of [second.level - 1, second.level]) {
    fresh('Squire', [ath, 3, 3, 3], { met: { warin: true } });
    await wall(2100); // (whatever the change of save itself had to say is said and done with)
    toasts.length = 0;
    answer = reply(/^The Swordsman/, /^I choose the Swordsman/, /^I understand\. I choose/);
    await speaking.talkWithWarin();
    want(S.pathId() === 'sword' && !!S.getPath().learned[first.id], `the choosing did not end in a swordsman who knows the ${first.name} (${JSON.stringify(S.getPath())})`);
    await wall(2100); // (the narrator's word of a new art waits 1.8 s on the wall)
    const news = toasts.filter((x) => /has a new art for you/.test(x));
    want(!news.some((x) => x.includes(first.name)), `over the choosing the narrator announced the art being taught: ${news.join(' / ')}`);
    want(news.length === (ath >= second.level ? 1 : 0) && (ath < second.level || news[0].includes(second.name)), `Athleticism ${ath} at the choosing (${second.name} is taught at ${second.level}): the narrator said ${JSON.stringify(news)}`);
  }
  // …and away from the yard, the day his virtue reaches the next art's level, he is told
  fresh('Squire', [second.level - 1, 3, 3, 3], { met: { warin: true }, path: { id: 'sword', chosenAt: 'x', learned: { [first.id]: 'x' } } });
  await wall(2100);
  toasts.length = 0;
  st.stats.ath = { level: second.level, xp: 0 };
  S.commit('stats');
  await wall(2100);
  want(told(toasts, new RegExp(`has a new art for you: ${second.name}`)), `a new art ready (${second.name}) was not announced away from the yard: ${toasts.join(' / ')}`);

  // the work taken on another day and asked after again: "Follow the mark" has a mark to follow
  fresh('Squire', [3, 3, 3, 3], { met: { warin: true }, path: { id: 'sword', chosenAt: 'x', learned: { lunge: 'x' } }, arc: { wolves: { taken: '2026-06-01' } } });
  put(yard.x, yard.z);
  await step(0.2);
  const before = speaking.waymark();
  let asked = false;
  answer = (text, replies) => {
    const i = asked ? -1 : replies.indexOf('Is there work for me?');
    if (i >= 0) asked = true;
    return i >= 0 ? i : replies.length - 1;
  };
  await speaking.talkWithWarin();
  const after = speaking.waymark();
  want(heard.some((line) => /Follow the mark\./.test(line)), `he was not reminded of the wolves: ${heard.join(' / ')}`);
  want(before === null && after?.id === 'site-wolves', `the wolves' mark in the village: ${JSON.stringify(before?.id ?? null)} before he asks, ${JSON.stringify(after?.id ?? null)} after “Follow the mark”`);

  // an artificer who walks off under the last words of a lesson has still been taught: the device
  // waits at the bench (a swordsman's art was always his before "Now show me")
  for (const path of ['artificer', 'sword']) {
    const art = P.artsOf(path).filter((a) => typeof a.slot === 'number')[0];
    fresh('Squire', [3, 3, 3, 3], { met: { warin: true } });
    await wall(2100);
    const choose = P.PATHS[path].name;
    answer = reply(new RegExp(`^The ${choose}`), new RegExp(`^I choose the ${choose}`), /^I understand\. I choose/);
    leaveAt = path === 'artificer' ? /^To the bench, then/ : /^Now show me\./;
    await speaking.talkWithWarin();
    leaveAt = null;
    const said = heard[heard.length - 1];
    if (path === 'artificer') {
      want(/^To the bench, then/.test(said) && S.artToBuild() === art.id, `he left under “${said}”: the ${art.name} waits at the bench? ${JSON.stringify(S.getPath())}`);
    } else {
      want(/^Now show me/.test(said) && !!S.getPath()?.learned?.[art.id], `he left under “${said}”: the ${art.name} is his? ${JSON.stringify(S.getPath())}`);
    }
  }
  console.log('Sir Warin, spoken with: one introduction, a King greeted as one, no word over his own lesson, a mark to follow, and a lesson kept by a man who walks off under its last words');
}

// ---------- a sitting of its own: an artificer with a device waiting, and a wizard rising ----------
// One more speaking glue — a sitting in which he has yet to be sent to any work — with what the DOM
// stand-in would let fall kept where the bench can read it: its keydown listener, and the words under
// its art bar's tiles (hudArts.js).
{
  const knight = `Sir ${CONFIG.knight.name}`;
  const heard = [];
  const offered = [];
  const toasts = [];
  let answer = () => 0; // (replies) → which reply
  const made = [];
  const keys = [];
  const { createElement } = document;
  const listen = globalThis.addEventListener;
  document.createElement = (tag) => {
    const e = createElement(tag);
    made.push(e);
    return e;
  };
  globalThis.addEventListener = (type, fn) => type === 'keydown' && keys.push(fn);
  let glue;
  try {
    glue = initAscent({
      scene,
      camera: null,
      player,
      world,
      rats: createRats(scene),
      dummy: createDummy(world.dummy),
      orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
      terrainHeight,
      toast: (text) => toasts.push(text),
      caption() {},
      callOut() {},
      sfx: new Proxy({}, { get: () => () => {} }),
      showDamage() {},
      runTalk: async (script) => {
        await script({
          say: async (who, text, o = {}) => {
            heard.push(text);
            if (!o.replies) return undefined;
            offered.push(...o.replies);
            return answer(o.replies);
          },
          pause: async () => {},
        });
        return true;
      },
      talkTo: async (npc, script) => script(),
      focusOn() {},
      isPanelOpen: () => false,
      place: () => 'village',
      hour: () => 13,
      introductions: true,
    });
  } finally {
    document.createElement = createElement;
    globalThis.addEventListener = listen;
  }
  // the row its art bar is drawn in (initArtBar's), its tiles made to keep what is written in them
  // (the stand-in's would make a new element at each look)
  const bar = made.find((e) => e.id === 'hud-arts');
  const fill = Object.getOwnPropertyDescriptor(bar, 'innerHTML').set;
  Object.defineProperty(bar, 'innerHTML', {
    set(markup) {
      fill.call(bar, markup);
      const ids = [...markup.matchAll(/data-art="([^"]+)"/g)].map((m) => m[1]);
      bar.children.forEach((tile, i) => {
        const parts = {};
        tile.querySelector = (selector) => (parts[selector] ??= createElement('span'));
        tile.dataset.art = ids[i];
      });
    },
  });
  const tile = (art) => bar.children.find((t) => t.dataset.art === art.id)?.querySelector('.art-note').textContent ?? null;
  const press = (art) => keys.forEach((fn) => fn({ code: `Digit${art.slot}`, target: null }));
  // what the Character page says of an art
  const page = (art) => {
    let markup = '';
    renderCharacter({
      set innerHTML(v) {
        markup = v;
      },
      querySelector: () => null,
    });
    return new RegExp(`data-art="${art.id}"[^]*?<span class="ch-art-state">([^<]*)</span>`).exec(markup)?.[1] ?? null;
  };
  // a talk with Sir Warin in which he asks for one thing, and then says goodbye
  const ask = async (label) => {
    heard.length = 0;
    offered.length = 0;
    let asked = false;
    answer = (replies) => {
      const i = asked ? -1 : replies.indexOf(label);
      asked ||= i >= 0;
      return i >= 0 ? i : replies.length - 1;
    };
    await glue.talkWithWarin();
  };
  // the world stepped with this glue in it
  const stepHere = async (seconds, dt = 1 / 30) => {
    for (let t = 0; t < seconds - 1e-9; t += dt) {
      player.update(dt, 0, world.colliders);
      glue.update(dt);
      await settle();
    }
  };
  const lv = (level) => ({ level, xp: 0 });

  // ----- an artificer with a device waiting at the bench -----
  // He is taught the Caltrops and has not built them yet; the Fire Pot is within his Intelligence behind
  // them, and the wolves were taken on another day.
  //   · Sir Warin is told what waits at the bench (words(): `building`): he does not offer to teach it
  //     again, and speaks of it in words a name of more than one can stand in ("You have not built the
  //     Caltrops yet", not "The Caltrops is not built yet");
  //   · an art ready behind it is not his for the asking: its tile says 'bench first', and its key and
  //     the Character page that the device comes first — until it is built;
  //   · the mark leads to the bench in the village, and to the work out on the road — and in the village
  //     too, once Sir Warin has sent him to it ("Follow the mark").
  {
    const was = faults.length;
    const [first, device, behind] = P.artsOf('artificer');
    for (const k of ['path', 'arc', 'met', 'folk']) delete st[k];
    st.rank = 'Squire';
    st.stats = { ath: lv(3), int: lv(behind.level), wis: lv(3), inf: lv(1) };
    st.coronationAt = null;
    st.met = { warin: true };
    // (his bar is drawn anew only when the arts on it change: a wizard's first, then his own)
    st.path = { id: 'wizard', chosenAt: 'x', learned: {} };
    S.commit('path', 'arc', 'stats');
    const yard = glue.places().warin;
    put(yard.x, yard.z);
    await stepHere(0.2);
    st.path = { id: 'artificer', chosenAt: 'x', learned: { [first.id]: 'x' } };
    st.arc = { wolves: { taken: '2026-06-01' } };
    S.commit('path', 'arc');
    await stepHere(0.2);

    // he is taught the Caltrops…
    await ask(`Teach me ${device.name}`);
    const sentOff = heard[heard.length - 1];
    want(sentOff === `To the bench, then, and build the ${device.name}. Come back and show me what you have made.` && S.artToBuild() === device.id, `taught the ${device.name}, he is sent off with “${sentOff}”, and the bench waits for ${S.artToBuild()}`);
    // …and goes back to Sir Warin before he has built them
    await ask('What comes next?');
    want(heard[0] === `You have not built the ${device.name} yet. The bench is by the east rail. What is it?` && !offered.some((r) => r.startsWith('Teach me')), `the ${device.name} waiting at the bench, Sir Warin opens “${heard[0]}” and offers [${[...new Set(offered)].join(' | ')}]`);
    want(heard[1] === `The ${device.name} first: the bench is by the east rail. Then we will see.`, `the ${device.name} waiting, “What comes next?” is answered “${heard[1]}”`);

    // the art behind it: its tile, its key, the Character page
    await stepHere(0.3);
    want(tile(device) === 'build at bench' && tile(behind) === 'bench first', `the ${device.name} waiting: its tile says “${tile(device)}”, the ${behind.name}'s “${tile(behind)}”`);
    toasts.length = 0;
    press(behind);
    await stepHere(3.6); // (a refusal is not said again within 3.5 seconds of the world)
    press(device);
    want(
      toasts.includes(`First build the ${device.name} at the workbench. Then ${knight} will teach you ${behind.name}.`) && toasts.includes(`Yours to build: the ${device.name}, at the workbench in the training yard by the east rail.`),
      `the keys of the ${behind.name} and the ${device.name}, the ${device.name} waiting, say: ${toasts.join(' / ')}`
    );
    want(page(device) === 'Taught — to be built at the workbench in the training yard' && page(behind) === `First build the ${device.name}; then ${knight} can teach you this`, `the Character page, the ${device.name} waiting: “${page(device)}” / “${page(behind)}”`);

    // the mark: the bench in the village of this sitting, the work out on the road…
    const mark = () => glue.waymark()?.id ?? null;
    const inVillage = mark();
    const road = glue.places().wolves; // (on the road, short of their clearing)
    put(road.x, road.z);
    const onRoad = mark();
    want(inVillage === 'bench' && onRoad === 'site-wolves', `the ${device.name} waiting and the wolves taken on another day: the mark in the village is ${inVillage}, on the road ${onRoad}`);
    // …and the work in the village too, once Sir Warin has sent him to it
    put(yard.x, yard.z);
    await stepHere(0.2);
    await ask('Is there work for me?');
    const sent = heard.find((line) => /Follow the mark\./.test(line)) ?? null;
    want(!!sent && mark() === 'site-wolves', `sent to the wolves (“${sent}”), the ${device.name} still waiting: the mark in the village is ${mark()}`);

    // once the Caltrops are built, the Fire Pot is Sir Warin's to teach
    const bench = glue.places().bench;
    put(bench.x, bench.z);
    await stepHere(0.3);
    glue.interact(glue.trainer.bench);
    await stepHere(3.6); // (the work is 2.3 seconds of the world)
    toasts.length = 0;
    press(behind);
    want(
      !!S.getPath().learned[device.id] && tile(behind) === `ask ${knight}` && toasts.includes(`${knight} can teach you ${behind.name} now. Find him in the training yard, north-west of the green.`) && page(behind) === `${knight} can teach you this now`,
      `the ${device.name} built (${S.getPath().learned[device.id]}): the ${behind.name}'s tile says “${tile(behind)}”, its key “${toasts.join(' / ')}”, the Character page “${page(behind)}”`
    );
    if (faults.length === was) console.log(`an artificer with the ${device.name} waiting at the bench: not taught them twice, the ${behind.name} behind them “bench first”, the mark to the bench in the village and to the work on the road or once he is sent to it`);
  }

  // ----- a wizard rising: his bare hands are told of at the rank they come with -----
  // (CONFIG.paths.handsFrom, read as the word is said: tried at each of the two ranks a rise is told at)
  {
    const was = faults.length;
    const shipped = CONFIG.paths.handsFrom;
    const wall = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    for (const handsFrom of ['Knight', 'Lord']) {
      CONFIG.paths.handsFrom = handsFrom;
      try {
        st.rank = 'Squire';
        st.path = { id: 'wizard', chosenAt: 'x', learned: {} };
        S.commit('path', 'stats');
        for (const rank of ['Knight', 'Lord']) {
          toasts.length = 0;
          st.rank = rank;
          S.commit('stats');
          await wall(1500); // (the word of a new rank waits 1.4 s on the wall)
          const said = toasts.find((line) => line.startsWith(`You are a ${rank}.`)) ?? null;
          want(said?.includes(', and your bare hands can cast') === (rank === handsFrom), `bare hands from the rank of ${handsFrom}: a wizard made a ${rank} is told “${said}”`);
        }
      } finally {
        CONFIG.paths.handsFrom = shipped;
      }
    }
    if (faults.length === was) console.log('a wizard rising: told his bare hands can cast at the rank of CONFIG.paths.handsFrom and only there (set to Knight, then to Lord)');
  }
}

// ---------- the word at a load of what waits in the yard: said once, and in the village ----------
// Two more glues made as a load makes one, on a save with a path to be chosen: one that begins in the
// village, and one that begins on a peak at Highstrand — still on the road there, behind the load's
// fade, when the word falls due — and comes home later in the sitting, in a deed's hour; and one that
// begins under a deed's sheet. (main.js's game.covered: the sheet down, or due at the lock's next look.)
{
  for (const k of ['path', 'arc', 'met', 'folk']) delete st[k];
  st.rank = 'Squire';
  st.stats = { ath: { level: 3, xp: 0 }, int: { level: 3, xp: 0 }, wis: { level: 3, xp: 0 }, inf: { level: 3, xp: 0 } };
  st.coronationAt = null;
  S.commit('path', 'arc', 'stats');
  const load = (where) => {
    const said = [];
    const at = { place: where, road: where !== 'village', covered: false };
    const glue = initAscent({
      scene,
      camera: null,
      player,
      world,
      rats: createRats(scene),
      dummy: createDummy(world.dummy),
      orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
      terrainHeight,
      toast: (text) => said.push(text),
      caption() {},
      callOut() {},
      sfx: new Proxy({}, { get: () => () => {} }),
      showDamage() {},
      runTalk: async () => true,
      talkTo: async () => null,
      focusOn() {},
      isPanelOpen: () => false,
      place: () => (at.road ? 'village' : at.place), // (main.js: the place is the village's until he is set down)
      onTheRoad: () => at.road,
      covered: () => at.covered,
      hour: () => 13,
      introductions: true,
    });
    return { glue, said, at, owed: () => said.filter((x) => /it is time you chose your path/.test(x)).length };
  };
  const wall = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const home = load('village');
  const away = load('campus');
  const sheet = load('village');
  sheet.at.covered = true;
  await wall(5600);
  want(home.owed() === 1, `a load in the village: the word of what waits was said ${home.owed()} times (${home.said.join(' / ')})`);
  want(away.owed() === 0, `a load still on its way to a peak: the word was said behind the fade (${away.said.join(' / ')})`);
  want(sheet.owed() === 0, `a load under a deed's sheet: the word was said under it (${sheet.said.join(' / ')})`);
  sheet.at.covered = false; // (the sheet lifts: done, or its time over)
  await wall(2200);
  want(sheet.owed() === 1, `the sheet lifted: the word kept under it was said ${sheet.owed()} times (${sheet.said.join(' / ')})`);
  // he is set down on the peak…
  away.at.road = false;
  away.glue.onPlace('campus');
  await wall(2200);
  want(away.owed() === 0, `on the peak the word of the yard was said (${away.said.join(' / ')})`);
  // …and comes home, in one of his deeds' hours: the sheet is due, and comes down at the lock's next look
  away.at.place = 'village';
  away.at.covered = true;
  away.glue.onPlace('village');
  await wall(2200);
  want(away.owed() === 0, `home from the peak in a deed's hour: the word was said as the sheet came down (${away.said.join(' / ')})`);
  away.at.covered = false;
  await wall(2200);
  want(away.owed() === 1, `home from the peak he began on, the sheet lifted: the word was said ${away.owed()} times (${away.said.join(' / ')})`);
  // (and once is once: away again and home again, nothing more)
  for (const g of [home, away, sheet]) {
    g.at.place = 'campus';
    g.glue.onPlace('campus');
    g.at.place = 'village';
    g.glue.onPlace('village');
  }
  await wall(2200);
  want(home.owed() === 1 && away.owed() === 1 && sheet.owed() === 1, `the word of what waits, after another journey: ${home.owed()}, ${away.owed()} and ${sheet.owed()} times`);
  console.log('the word at a load: said once in the village — kept, for a load that begins on a peak, until he is home, and under a deed’s sheet until it lifts');
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: the ceremony, the bench and E keep the world’s time');
process.exit(0);
