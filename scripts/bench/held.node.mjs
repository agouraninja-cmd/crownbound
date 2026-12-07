// What the renderer is given back, counted in plain node (a dev tool, not the game):
//   node scripts/bench/held.node.mjs
// three's own WebGLRenderer is run over the real world against a WebGL stand-in that
// only keeps books (scripts/bench/gl-book.mjs), so "what the renderer still holds" —
// geometries, GL buffers, vertex arrays, programs — is three's own count, and nothing
// here needs a browser:
//   · a band mustered, seen and sent home, time after time, leaves nothing behind
//     (foeMesh.js disposeFoe);
//   · every art of every path, cast and seen time after time, leaves nothing behind
//     (artFx.js: an artificer's quarrels, pots, snares and springalds are copies of one
//     pattern each, and a scatter of caltrops gives its geometry back);
//   · the Character tab, opened and shut, leaves no GL buffer, vertex array or program
//     of its own behind, and no listener of its dead renderer on the materials the whole
//     game shares (ui/character.js buildStage);
//   · the militia, who go wherever he leads, never stand inside a solid thing of the
//     bandits' camp (foes.js: an ally is held out of every collider in the world);
//   · a band is not made all in the one step he crosses its line: its bodies are made
//     one a step as he rides up (arc.js makeOneAhead), and the muster itself makes none;
//   · the Coronation's guard, drawn up in the yard and seen, is given back when the
//     ceremony is over, whether it is held to its end or cut short (coronation.js).
// Exits 1 on any fault. Run it after touching artFx.js, foeMesh.js, foes.js,
// coronation.js or ui/character.js.
import './ascent-dom.mjs';
const THREE = await import('three');
const { bookGL } = await import('./gl-book.mjs');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { createFoes } = await import('../../src/combat/foes.js');
const { createArc } = await import('../../src/ascent/arc.js');
const { createTrainer } = await import('../../src/ascent/trainer.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { renderCharacter, disposeCharacter, characterStage } = await import('../../src/ui/character.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};

// ---------- the world, as ascent.js puts it together ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const fx = createArtFx(scene);
const sound = () => {};
const trainer = createTrainer({ scene, colliders: world.colliders, groundAt: terrainHeight, sound, fx });
let camYaw = 0;
let arc;
const foes = createFoes({
  scene,
  player,
  colliders: () => world.colliders,
  groundAt: terrainHeight,
  hooks: { hurt: (amount, x, z) => player.takeDamage(amount, x, z), sound, struck: () => {}, died: (f) => arc.died(f), noticed: (f) => arc.noticed(f), truceBroken: () => arc.truceBroken(), fx },
});
arc = createArc({
  scene,
  player,
  foes,
  fx,
  colliders: () => world.colliders,
  groundAt: terrainHeight,
  hooks: { toast() {}, caption() {}, sound, talk: async () => null, act() {}, paid() {}, free: () => true, leaveTalk() {} },
});
const arts = createArts({
  player,
  fx,
  targets: () => [...rats.targets, ...trainer.targets, ...foes.targets()],
  colliders: () => world.colliders,
  groundAt: terrainHeight,
  camYaw: () => camYaw,
  hooks: { struck() {}, used() {}, blocked() {}, sound, shake() {}, tip: () => null, show() {} },
});
const step = (seconds, dt = 1 / 30) => {
  for (let t = 0; t < seconds; t += dt) {
    player.update(dt, camYaw, world.colliders);
    trainer.update(dt, player.pos);
    foes.update(dt);
    arc.update(dt);
    arts.update(dt);
    fx.update(dt, player);
  }
};
const put = (x, z, toX, toZ) => {
  player.respawn(x, z);
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};

// ---------- three's renderer, over a GL that only keeps books ----------
const { gl, canvas, books } = bookGL();
const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
renderer.debug.checkShaderErrors = false;
renderer.shadowMap.enabled = true;
renderer.setSize(1280, 800, false);
const camera = new THREE.PerspectiveCamera(60, 1280 / 800, 0.1, 1000);
const look = (from, to, height = 3) => {
  camera.position.set(from.x, terrainHeight(from.x, from.z) + height, from.z);
  camera.lookAt(to.x, terrainHeight(to.x, to.z) + 1, to.z);
  camera.updateMatrixWorld();
};
const draw = () => {
  world.update(1 / 60, player.pos, camera);
  renderer.render(scene, camera);
};
const held = () => `${renderer.info.memory.geometries} geometries, ${books.buffers} GL buffers, ${books.vaos} vertex arrays`;

const st = S.getState();
st.rank = 'Lord';
st.stats.wis = { level: 1, xp: 0 };
st.folk = Object.fromEntries(Array.from({ length: CONFIG.arc.militia.friends + 12 }, (_, i) => [`neighbor${i}`, { met: 'x' }]));
put(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z, 0, 0);
look({ x: player.pos.x - 6, z: player.pos.z - 6 }, player.pos);
draw();
console.log(`a first frame at home: the renderer holds ${held()}`);

// ---------- a band mustered, seen and sent home ----------
for (const id of ['wolves', 'bandits']) {
  st.path = { id: 'sword', chosenAt: 'x', learned: {} };
  st.arc = { [id]: { taken: 'x' } };
  if (id === 'bandits') want(S.raiseMilitia(), 'the militia could not be raised for the bench');
  const site = arc.sites[id];
  const near = ROAD.at(CONFIG.arc[id].at - 30);
  const far = ROAD.at(CONFIG.arc[id].at - 110);
  // → how many were abroad while he stood near
  const visit = () => {
    put(near.x, near.z, site.x, site.z);
    step(0.2);
    look(near, site, 4);
    draw(); // (they are seen, once)
    const abroad = foes.list.length;
    put(far.x, far.z, site.x, site.z);
    step(0.1);
    return abroad;
  };
  const settle = () => {
    look(near, site, 4);
    draw();
    return held();
  };
  visit(); // (the site's own scenery, and every program, are the renderer's from the first visit on)
  const before = settle();
  let seen = 0;
  const visits = 6;
  for (let i = 0; i < visits; i++) seen += visit();
  const after = settle();
  want(seen >= visits * 2, `the ${id}: only ${seen} bodies were abroad over ${visits} visits`);
  want(foes.list.length === 0, `the ${id}: ${foes.list.length} are still abroad with him gone`);
  want(after === before, `the ${id}, mustered and sent home ${visits} times: the renderer held ${before}, and now ${after}`);
  console.log(`the ${id}: ${seen} bodies mustered, seen and sent home over ${visits} visits — the renderer holds what it held (${after})`);
}

// ---------- the militia go where he leads, and through nothing ----------
{
  const camp = arc.sites.bandits;
  let at = CONFIG.arc.bandits.at - 100;
  for (; at < CONFIG.arc.bandits.at + 40 && foes.alive('militia', 'ally').length === 0; at += 0.5) {
    const p = ROAD.at(at);
    put(p.x, p.z, p.x + p.dx, p.z + p.dz);
    step(1 / 30);
  }
  const men = foes.alive('militia', 'ally').length;
  want(men > 0, 'the militia never fell in on the road to the camp');
  foes.clear('bandits'); // (nobody to fight: they only follow)
  // he is led straight through the camp and thirty paces out of its far side, in twenty seconds
  const from = { x: player.pos.x, z: player.pos.z };
  const d = Math.hypot(camp.x - from.x, camp.z - from.z);
  const to = { x: camp.x + ((camp.x - from.x) / d) * 30, z: camp.z + ((camp.z - from.z) / d) * 30 };
  let inside = 0;
  let steps = 0;
  for (let i = 0; i <= 900; i++) {
    const k = Math.min(1, i / 600);
    player.pos.x = from.x + (to.x - from.x) * k;
    player.pos.z = from.z + (to.z - from.z) * k;
    foes.update(1 / 30);
    for (const f of foes.alive('militia', 'ally')) {
      steps += 1;
      if (solidAt(world.colliders, f.x, f.z, -0.05)) inside += 1;
    }
  }
  want(steps > 0 && inside === 0, `the militia, led through the camp: ${inside} of ${steps} of their steps were spent standing inside a solid thing`);
  console.log(`the militia: ${men} men led through the bandits' camp and out of it — ${inside} of ${steps} steps inside a solid thing`);
  foes.clear();
  arc.reset();
}

// ---------- a band is not made all in one step ----------
// He rides in along the road (sixteen paces a second, sixty steps a second). A body is a few
// milliseconds' work: each is made a step apart, ahead of the band's line (arc.js makeOneAhead), and
// no step of the ride makes more than one — where the whole band was once made in the step that
// stood it up.
{
  const { buildFoe } = await import('../../src/combat/foeMesh.js');
  const made = () => new THREE.BufferGeometry().id; // (three numbers every geometry it makes: the count so far)
  let oneBody = 0; // the most geometry any one body is made of
  for (const kind of Object.keys(CONFIG.foes)) {
    const before = made();
    buildFoe(kind, { seed: 1, look: 0 });
    oneBody = Math.max(oneBody, made() - before - 1);
  }
  for (const id of ['wolves', 'boar', 'bandits']) {
    foes.clear();
    arc.reset();
    st.arc = { [id]: { taken: 'x' }, ...(id === 'bandits' ? { militia: { raised: 'x' } } : {}) };
    let most = 0; // the most geometry made in any one step of the ride
    let standing = 0; // …and in a step that stood somebody up
    let stoodUp = 0;
    for (let at = CONFIG.arc[id].at - 110; at <= CONFIG.arc[id].at - 25; at += 16 / 60) {
      const p = ROAD.at(at);
      player.pos.x = p.x;
      player.pos.z = p.z;
      const before = made();
      const abroad = foes.list.length;
      arc.update(1 / 60);
      foes.update(1 / 60);
      const built = made() - before - 1;
      most = Math.max(most, built);
      if (foes.list.length > abroad) {
        standing = Math.max(standing, built);
        stoodUp += foes.list.length - abroad;
      }
    }
    const wanted = id === 'wolves' ? CONFIG.arc.wolves.pack + 1 : id === 'boar' ? 1 : CONFIG.arc.bandits.band + 1 + S.militiaStrength();
    want(stoodUp === wanted, `riding in on the ${id}: ${stoodUp} were stood up (${wanted} wanted)`);
    want(most <= oneBody, `riding in on the ${id}: one step made ${most} geometries — more than one body's (${oneBody} at most)`);
    // (the step that stands the bandits up may make the first of the militia's bodies: still one)
    console.log(`riding in on the ${id}: ${stoodUp} stood up; no step made more than ${most} geometries (one body is up to ${oneBody}), and the steps that stood them up made ${standing}`);
  }
  foes.clear();
  arc.reset();
  want(foes.waiting() === 0, `${foes.waiting()} bodies made ahead are still kept with every band sent home`);
}

// ---------- every art, cast and seen ----------
{
  st.arc = {};
  const pell = trainer.targets[1];
  const casts = 5;
  const long = { springald: 3, starfall: 3 }; // seconds an art is watched for (1.6 otherwise)
  let all = 0;
  for (const id of P.PATH_ORDER) {
    st.stats[P.PATHS[id].virtue] = { level: 20, xp: 0 };
    st.path = { id, chosenAt: 'x', learned: Object.fromEntries(P.artsOf(id).map((a) => [a.id, 'x'])), ...(id === 'wizard' ? { focus: 'staff' } : {}) };
    for (const art of P.artsOf(id)) {
      const cast = () => {
        arts.reset();
        arts.readyAll();
        put(pell.x - 6, pell.z, pell.x, pell.z);
        look({ x: pell.x - 11, z: pell.z + 2 }, pell);
        step(0.1);
        const done = arts.use(art.slot);
        for (let k = 0; k < (long[art.id] ?? 1.6) * 30; k++) {
          step(1 / 30);
          if (k % 3 === 0) draw();
        }
        return done ? 1 : 0;
      };
      const settle = () => {
        arts.reset();
        step(1.5);
        draw();
        return held();
      };
      cast(); // (what an art is made of once and kept — a pattern, a pool — is the renderer's from its first cast)
      const before = settle();
      let done = 0;
      for (let i = 0; i < casts; i++) done += cast();
      const after = settle();
      all += done;
      want(done === casts, `${art.name}: cast ${done} times of ${casts}`);
      want(after === before, `${art.name}, cast and seen ${casts} times: the renderer held ${before}, and now ${after}`);
    }
  }
  console.log(`the arts: ${all} casts of ${P.PATH_ORDER.length * 6} arts seen — the renderer holds what it held (${held()})`);
  delete st.path;
}

// ---------- the Character tab, opened and shut ----------
{
  st.stats.ath = { level: 20, xp: 0 };
  st.path = { id: 'sword', chosenAt: 'x', learned: {} };
  // the materials the whole game shares, found on his own figure (meshUtils' BAKED and its mat() cache)
  const shared = new Set();
  player.mesh.group.traverse((o) => o.isMesh && shared.add(o.material));
  const listening = () => [...shared].reduce((n, m) => n + (m._listeners?.dispose?.length ?? 0), 0);
  put(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z, 0, 0);
  look({ x: player.pos.x - 4, z: player.pos.z - 4 }, player.pos);
  draw(); // (the game's own renderer has drawn him: whatever it hangs on them is there already)
  const before = listening();
  const opens = 6;
  let drawn = 0;
  const left = [];
  for (let i = 0; i < opens; i++) {
    const tab = bookGL();
    tab.canvas.clientWidth = 300;
    tab.canvas.clientHeight = 420;
    renderCharacter({
      set innerHTML(v) {},
      querySelector: (sel) => (sel === '[data-ch-canvas]' ? tab.canvas : null),
    });
    if (characterStage()?.triangles > 400) drawn += 1;
    disposeCharacter();
    left.push(tab.books);
  }
  want(drawn === opens, `the Character tab's figure was drawn ${drawn} times of ${opens}`);
  want(shared.size > 0 && listening() === before, `the Character tab, opened and shut ${opens} times, left ${listening() - before} listeners of dead renderers on the game's ${shared.size} shared materials`);
  for (const b of left) want(b.buffers === 0 && b.vaos === 0 && b.programs === 0 && b.contextsLost === 1, `a Character tab shut left ${b.buffers} GL buffers, ${b.vaos} vertex arrays and ${b.programs} programs (context given up: ${b.contextsLost})`);
  console.log(`the Character tab: opened and shut ${opens} times — nothing left on the game's ${shared.size} shared materials, and every drawing surface given back empty`);
  delete st.path;
}

// ---------- the Coronation's guard, drawn up and dismissed ----------
// The men of the village are built to stand in two lines down the yard for the ceremony (coronation.js),
// and given back when it is over — held to its end, or cut short by the world being left under it. The
// ceremony is counted by the world's clock as ascent.js keeps it (later, pause, each), and seen as it goes.
{
  const was = faults.length;
  const { holdCeremony } = await import('../../src/ascent/coronation.js');
  const waits = [];
  const later = (seconds, fn, must = false) => waits.push({ left: seconds, fn, must });
  const pause = (seconds) => new Promise((resolve) => later(seconds, resolve, true));
  let playing = null;
  const each = (fn) => {
    playing = fn;
    return () => {
      if (playing === fn) playing = null;
    };
  };
  const tick = (dt) => {
    for (const w of [...waits]) {
      if ((w.left -= dt) > 0) continue;
      waits.splice(waits.indexOf(w), 1);
      w.fn(true);
    }
    playing?.(dt);
  };
  const leave = () => {
    for (const w of waits.splice(0)) if (w.must) w.fn(false); // (every pause answered: cut short)
  };
  const game = { scene, player, world, terrainHeight, orbitCam: { setView() {}, glideTo() {}, zoomTo() {} }, caption() {}, callOut() {}, toast() {}, sfx: { bells() {} }, focusOn() {} };
  const post = trainer.yard.post;
  const eye = { x: post.x + Math.sin(post.facing) * 12, z: post.z + Math.cos(post.facing) * 12 }; // down the aisle, looking up it
  const standing = () => scene.children.filter((o) => o.name === 'coronation-guard').length;
  // a ceremony held, and cut short `cutAt` seconds in if that is given → { crowned, stood: the most of the guard in the yard }
  const ceremony = async (cutAt = Infinity) => {
    st.rank = 'King';
    st.coronationAt = '2026-06-01T12:00:00.000Z';
    st.arc = {};
    let crowned = null;
    const holding = holdCeremony({ game, trainer, fx, sound, pause, later, each }).then((out) => (crowned = out));
    let stood = 0;
    for (let k = 0; crowned === null && k < 40 * 30; k++) {
      if (k >= cutAt * 30) leave();
      else tick(1 / 30);
      step(1 / 30);
      look(eye, post, 4);
      if (k % 3 === 0) draw();
      stood = Math.max(stood, standing());
      await new Promise((resolve) => setImmediate(resolve));
    }
    await holding;
    return { crowned, stood };
  };
  const settle = () => {
    step(1.5);
    look(eye, post, 4);
    draw();
    return held();
  };
  await ceremony(); // (whatever a ceremony makes once and keeps is the renderer's from the first)
  const before = settle();
  // (a body's bone texture is never made over the books-only GL — it keeps no uniforms — so each
  // skeleton given back is counted as it is disposed)
  let skeletons = 0;
  const { dispose } = THREE.Skeleton.prototype;
  THREE.Skeleton.prototype.dispose = function () {
    skeletons += 1;
    return dispose.call(this);
  };
  let whole;
  let cut;
  try {
    whole = await ceremony();
    cut = await ceremony(6);
  } finally {
    THREE.Skeleton.prototype.dispose = dispose;
  }
  const after = settle();
  want(whole.crowned === true && cut.crowned === false && whole.stood >= 6 && cut.stood >= 6, `the ceremony held whole (crowned ${whole.crowned}, ${whole.stood} of the guard stood) and cut short (crowned ${cut.crowned}, ${cut.stood} stood)`);
  want(standing() === 0 && after === before && skeletons === whole.stood + cut.stood, `the Coronation's guard, drawn up and dismissed twice (once cut short): ${standing()} left in the yard, ${skeletons} skeletons of ${whole.stood + cut.stood} given back, and the renderer held ${before}, and now ${after}`);
  if (faults.length === was) console.log(`the Coronation: its guard of ${whole.stood} drawn up and dismissed, held whole and cut short — every skeleton given back, and the renderer holds what it held (${after})`);
  st.arc = {};
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: what is mustered, cast or opened is given back when it is done with');
process.exit(0);
