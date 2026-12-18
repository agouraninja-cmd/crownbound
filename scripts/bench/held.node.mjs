// What the renderer is given back, counted in plain node (a dev tool, not the game):
//   node scripts/bench/held.node.mjs
// three's own WebGLRenderer is run over the real world against a WebGL stand-in that
// only keeps books (scripts/bench/gl-book.mjs), so "what the renderer still holds" —
// geometries, GL buffers, vertex arrays, programs — is three's own count, and nothing
// here needs a browser. The Ascension is the game's own: the glue booted as main.js
// boots it (src/ascent/ascent.js initAscent — the five masters at their places, the
// arts, the foes and their work), and stepped by hand:
//   · a band mustered, seen and sent home, time after time, leaves nothing behind
//     (foeMesh.js disposeFoe);
//   · every art of every path — all five kinds, each art on a key of its own in its turn
//     — cast at its master's place and seen time after time, leaves nothing behind
//     (artFx.js: an artificer's quarrels, pots, snares and springalds are copies of one
//     pattern each, and a scatter of caltrops gives its geometry back). The dragic's and
//     the meric's are given what they work on, so that each is really done and seen: a
//     wolf stood before him for the arts that reach a mind (it is spoken to, read, taken,
//     its body worn — and its own body given back with it), the open sky for a flight,
//     and each of the four things of Elder Oswin's grove for Absorb (taken in, and let
//     out again) — false selves, a shape put on, a husk left standing, stones lifted,
//     vines and thorns: none of it is left with the renderer;
//   · a talk held with each of the five masters — the choosing, his first lesson (and
//     Master Gervase's showing of his stone), a visit, a lesson and the work — seen line
//     by line, time after time, leaves nothing behind, and the master at his post;
//   · the Character tab, opened and shut in each title's outfit (the dragic's and the
//     meric's among them), leaves no GL buffer, vertex array or program of its own
//     behind, and no listener of its dead renderer on the materials the whole game
//     shares, even after previewing every art (ui/characterStage.js);
//   · the militia, who go wherever he leads, never stand inside a solid thing of the
//     bandits' camp (foes.js: an ally is held out of every collider in the world);
//   · a band is not made all in the one step he crosses its line: its bodies are made
//     one a step as he rides up (arc.js makeOneAhead), and the muster itself makes none;
//   · the Coronation's guard, drawn up at each master's ceremony mark and seen, is given
//     back when the ceremony is over, whether it is held to its end or cut short
//     (coronation.js).
// Exits 1 on any fault. Run it after touching artFx.js, arts.js, foeMesh.js, foes.js,
// coronation.js, the masters' bodies or places, player/armor.js, or ui/character.js.
import './ascent-dom.mjs';
const THREE = await import('three');
const { bookGL } = await import('./gl-book.mjs');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho, masterOfPath } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const T = await import('../../src/ascent/mentorTalk.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { solidAt, rectOnLine } = await import('../../src/combat/bump.js');
const { renderCharacter, disposeCharacter, characterStage } = await import('../../src/ui/character.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const settled = () => new Promise((resolve) => setImmediate(resolve));

// ---------- the world, and the glue on it as main.js boots it ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const dummy = createDummy(world.dummy);
const insides = createInsides(terrainHeight); // (the floors of the masters' places: the workshop under the ground)
player.groundAt = (x, z, fromY) => insides.groundAt(x, z, fromY);
let camYaw = 0;
let answer = () => -1; // (a menu, its replies) → which reply (-1: the last, the way out)
let beat = () => {}; // what is done as each line of a talk is said: the world stepped a beat, and seen
const G = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats,
  dummy,
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {}, setGaze() {}, getView: () => ({ yaw: camYaw, pitch: 0.3, dist: 6, taken: false }) },
  terrainHeight,
  toast() {},
  caption() {},
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage() {},
  // (as ui/talk.js runs one: each line in the box while the world goes on, each menu answered)
  runTalk: async (script, { onVoice } = {}) => {
    let lines = 0;
    await script({
      say: async (who, text, o = {}) => {
        if ((lines += 1) > 400) throw new Error(`a talk that never ends: “${text}”`);
        onVoice?.(who, true);
        beat();
        if (!o.replies) return undefined;
        const i = answer(text, o.replies);
        return Number.isInteger(i) && i >= 0 && i < o.replies.length ? i : o.replies.length - 1;
      },
      pause: async () => {},
    });
    return true;
  },
  // (as main.js stages one: the keys withheld, the two turned to each other, all put back after)
  talkTo: async (npc, script) => {
    player.setEnabled(false);
    player.route = null;
    player.attend = { x: npc.x, z: npc.z };
    npc.turnTo?.(player.pos.x, player.pos.z);
    try {
      return await script();
    } finally {
      player.attend = null;
      npc.turnBack?.();
      player.setEnabled(true);
    }
  },
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  onTheRoad: () => false,
  covered: () => false,
  hour: () => 13,
  introductions: false,
  insides,
});
const step = (seconds, dt = 1 / 30) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, world.colliders);
    G.update(dt);
  }
};
// a promise of the glue's (a talk, a scene) seen through: the world stepped (and drawn) until it is over
async function hold(p, seconds, seen = () => {}) {
  let done = false;
  p.then(
    () => (done = true),
    () => (done = true)
  );
  for (let i = 0; i < 5 && !done; i++) await settled();
  for (let k = 0; k < seconds * 30 && !done; k++) {
    step(1 / 30);
    if (k % 3 === 0) seen();
    await settled();
  }
  want(done, `a talk or a scene did not end in ${seconds} s of the world`);
  return done ? p : null;
}
const put = (x, z, toX, toZ, y = Infinity) => {
  player.riding = null;
  player.respawn(x, z, y);
  player.setEnabled(true);
  player.attend = null;
  player.route = null;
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
// the eye at `from`, `height` over its floor, on `to` (a floor given is that of both: a place's own)
const look = (from, to, height = 3, y = null) => {
  camera.position.set(from.x, (y ?? terrainHeight(from.x, from.z)) + height, from.z);
  camera.lookAt(to.x, (y ?? terrainHeight(to.x, to.z)) + 1, to.z);
  camera.updateMatrixWorld();
};
const draw = () => {
  world.update(1 / 60, player.pos, camera);
  renderer.render(scene, camera);
};
const held = () => `${renderer.info.memory.geometries} geometries, ${books.buffers} GL buffers, ${books.vaos} vertex arrays`;

// ---------- the save, set as each part wants it ----------
const st = S.getState();
const VIRTUES = Object.keys(S.STAT_NAMES); // (the five virtues, as the save names them)
const NULL6 = () => [null, null, null, null, null, null];
// every virtue at `rest`, but those given their own level: { wis: 1 }
const lv = (own = {}, rest = 3) => Object.fromEntries(VIRTUES.map((k) => [k, own[k] ?? rest]));
// …and one path's own virtue at n, the rest at 3
const lvFor = (pathId, n) => lv({ [P.PATHS[pathId].virtue]: n });
// six keys, with these arts on the first of them
const keysWith = (...ids) => [...ids, ...NULL6()].slice(0, 6);
// his mentor's training as this build writes it (the title by the rule, from the levels the save has)
const trainingOf = (mentor, more = {}) => ({ mentor, since: '2026-06-01', title: P.titleOf(st.stats, null, CONFIG.masters[mentor].path), learned: {}, keys: NULL6(), ...more });
// the save changed by hand and told (the test world's commit: the glue dresses him, the bar is drawn anew)
function fresh({ rank = 'Lord', levels = null, mentor = null, training = {}, arc = {}, crownOwed = false } = {}) {
  for (const k of ['training', 'met']) delete st[k];
  st.rank = rank;
  if (levels) st.stats = Object.fromEntries(VIRTUES.map((k) => [k, { level: levels[k], xp: 0 }]));
  st.coronationAt = crownOwed ? '2026-06-01T12:00:00.000Z' : null;
  st.arc = arc;
  if (mentor) st.training = trainingOf(mentor, training);
  S.commit('training', 'arc', 'stats');
  G.arts.reset();
  G.arc.reset();
  G.arts.readyAll();
}

fresh({ rank: 'Lord', levels: lv({ wis: 1 }), mentor: 'warin' });
st.folk = Object.fromEntries(Array.from({ length: CONFIG.arc.militia.friends + 12 }, (_, i) => [`neighbor${i}`, { met: 'x' }]));
put(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z, 0, 0);
look({ x: player.pos.x - 6, z: player.pos.z - 6 }, player.pos);
draw();
console.log(`a first frame at home: the renderer holds ${held()}`);

// ---------- a band mustered, seen and sent home ----------
for (const id of ['wolves', 'bandits']) {
  fresh({ rank: 'Lord', mentor: 'warin', arc: { [id]: { taken: 'x' } } });
  if (id === 'bandits') want(S.raiseMilitia(), 'the militia could not be raised for the bench');
  const site = G.arc.sites[id];
  const near = ROAD.at(CONFIG.arc[id].at - 30);
  const far = ROAD.at(CONFIG.arc[id].at - 110);
  // → how many were abroad while he stood near
  const visit = () => {
    put(near.x, near.z, site.x, site.z);
    step(0.2);
    look(near, site, 4);
    draw(); // (they are seen, once)
    const abroad = G.foes.list.length;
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
  want(G.foes.list.length === 0, `the ${id}: ${G.foes.list.length} are still abroad with him gone`);
  want(after === before, `the ${id}, mustered and sent home ${visits} times: the renderer held ${before}, and now ${after}`);
  console.log(`the ${id}: ${seen} bodies mustered, seen and sent home over ${visits} visits — the renderer holds what it held (${after})`);
}

// ---------- the militia go where he leads, and through nothing ----------
{
  const foes = G.foes;
  const camp = G.arc.sites.bandits;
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
  G.arc.reset();
}

// ---------- a band is not made all in one step ----------
// He rides in along the road (sixteen paces a second, sixty steps a second). A body is a few
// milliseconds' work: each is made a step apart, ahead of the band's line (arc.js makeOneAhead), and
// no step of the ride makes more than one — where the whole band was once made in the step that
// stood it up.
{
  const { foes, arc } = G;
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

// ---------- every art, cast at its master's place and seen ----------
// Where he stands to cast at a target of a place: `d` paces from it, on its own floor, clear of anything
// solid there, with no wall between — on the side of the master's post first (the way his place opens).
function standBefore(t, toward, d = 6) {
  const floor = t.y ?? terrainHeight(t.x, t.z);
  const base = Math.atan2(toward.x - t.x, toward.z - t.z);
  for (const r of [d, d - 1, d + 1, d - 2, d - 3]) {
    for (let i = 0; i < 72; i++) {
      const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 36);
      const x = t.x + Math.sin(a) * r;
      const z = t.z + Math.cos(a) * r;
      const y = insides.groundAt(x, z, floor + 0.5);
      if (Math.abs(y - floor) > 0.3 || solidAt(world.colliders, x, z, 0.5, y) || rectOnLine(world.colliders, x, z, t.x, t.z, y) >= 0) continue;
      return { x, y, z };
    }
  }
  return null;
}
// …and where he stands by a thing of a place to take it into his body (the meric's Absorb): a step and a
// half clear of it, on the side of `toward`, facing it
function standBy(e, toward) {
  const base = Math.atan2(toward.x - e.x, toward.z - e.z);
  const r = (e.r ?? 0) + 1.5;
  for (let i = 0; i < 72; i++) {
    const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 36);
    const x = e.x + Math.sin(a) * r;
    const z = e.z + Math.cos(a) * r;
    const y = insides.groundAt(x, z, Infinity);
    if (!solidAt(world.colliders, x, z, 0.5, y)) return { x, y, z };
  }
  return null;
}
{
  const casts = 5;
  const long = { springald: 3, starfall: 3 }; // seconds an art is watched for (1.6 otherwise)
  const has = (art, ...kinds) => art.does.some((d) => kinds.includes(d.kind));
  let all = 0;
  let wanted = 0;
  for (const id of P.PATH_ORDER) {
    // the master known for this kind of fighting is his mentor; the arts are tried on a target of his place
    const mentor = masterOfPath(id);
    const arts = P.artsOf(id);
    const m = G.masters[mentor];
    const t = m.targets[1];
    const post = m.place.post;
    const at = standBefore(t, post);
    if (!want(!!at, `${masterWho(mentor)}'s place: nowhere to stand to cast at his target (${t.x.toFixed(1)}, ${t.z.toFixed(1)})`)) continue;
    // the eye behind him, a little to the side, on the target
    const back = { x: at.x + ((at.x - t.x) / 6) * 5 + ((at.z - t.z) / 6) * 2, z: at.z + ((at.z - t.z) / 6) * 5 - ((at.x - t.x) / 6) * 2 };
    // (…and behind him the same way, wherever else he is stood: by a thing of the place)
    const eyeBehind = (from, to) => {
      const d = Math.hypot(from.x - to.x, from.z - to.z) || 1;
      return { x: from.x + ((from.x - to.x) / d) * 5 + ((from.z - to.z) / d) * 2, z: from.z + ((from.z - to.z) / d) * 5 - ((from.x - to.x) / d) * 2 };
    };
    // The dragic's and the meric's arts are given what they work on: a wolf stood between him and the target,
    // senseless (so that it stays where it is put) — a mind to speak into, to read, to take and to wear, a
    // body for the vines to hold and to run through. It is the game's own (foes.js), and goes home with each cast.
    const living = id === 'dragic' || id === 'meric';
    const beast = { x: at.x + (t.x - at.x) * 0.6, z: at.z + (t.z - at.z) * 0.6 };
    const wolf = () => {
      const f = G.foes.spawn('wolf', beast.x, beast.z, { home: { x: beast.x, z: beast.z, r: 1 }, band: 'bench', seed: 3 });
      f.wait = 999;
      f.sleep = 30;
      return f;
    };
    // (a flight wants open sky: the bench must not have set him under a roof for it)
    const sky = !insides.roomAt(at.x, at.y, at.z);
    // the six keys hold six arts: a kind with more is carried six at a time, each art on a key in its turn
    for (let from = 0; from < arts.length; from += 6) {
      const six = arts.slice(from, from + 6);
      fresh({ rank: 'Lord', levels: lvFor(id, 20), mentor, training: { learned: Object.fromEntries(arts.map((a) => [a.id, 'x'])), keys: keysWith(...six.map((a) => a.id)), ...(id === 'wizard' ? { focus: 'staff' } : {}) } });
      for (const art of six) {
        const k = S.keysOf().indexOf(art.id) + 1;
        const again = !!art.cast.again; // (an art that lasts: the same key ends it)
        // Absorb is cast by each thing of the place that can be taken in, one after another; every other art
        // from the one spot, at the target
        const stands = has(art, 'absorb')
          ? (m.place.elements ?? []).map((e) => ({ from: standBy(e, post), to: e, holds: e.kind }))
          : [{ from: at, to: t, holds: null }];
        if (has(art, 'absorb')) want(stands.length >= 4 && stands.every((s) => s.from), `${art.name}: ${masterWho(mentor)}'s place has ${stands.length} things to take in, and a place to stand by ${stands.filter((s) => s.from).length} of them`);
        if (has(art, 'fly')) want(sky, `${art.name}: the bench stood him under a roof at ${masterWho(mentor)}'s place`);
        // what the art leaves ON HIM, asked of the arts a moment after the cast: an art that lasts is really begun
        const begun = (holds) => {
          const on = G.arts.lasts();
          if (has(art, 'shift')) return !!on.shape;
          if (has(art, 'fly')) return !!on.flight;
          if (has(art, 'swap')) return !!on.swap;
          if (has(art, 'absorb')) return on.held?.kind === holds;
          if (has(art, 'decoy')) return on.doubles > 0;
          if (has(art, 'hush')) return on.hush > 0;
          return true;
        };
        const cast = () => {
          let done = 0;
          for (const s of stands) {
            if (!s.from) continue;
            G.arts.reset();
            G.foes.clear();
            G.arts.readyAll();
            player.hp = player.maxHp;
            put(s.from.x, s.from.z, s.to.x, s.to.z, s.from.y + 0.5);
            if (living) wolf();
            look(s.from === at ? back : eyeBehind(s.from, s.to), s.to, 3, s.from.y);
            step(0.1);
            let ok = G.arts.use(k);
            for (let f = 0; f < (long[art.id] ?? 1.6) * 30; f++) {
              step(1 / 30);
              if (f % 3 === 0) draw();
            }
            ok = ok && begun(s.holds);
            if (again) {
              // …and ended by its own key (an element held is let out: a cast of its own), and that seen too
              ok = G.arts.use(k) && ok;
              for (let f = 0; f < 36; f++) {
                step(1 / 30);
                if (f % 3 === 0) draw();
              }
              const on = G.arts.lasts();
              ok = ok && !on.shape && !on.flight && !on.swap && !on.held;
            }
            done += ok ? 1 : 0;
          }
          return done;
        };
        const settle = () => {
          G.arts.reset();
          G.foes.clear();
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
        wanted += casts * stands.length;
        want(done === casts * stands.length, `${art.name}, at ${masterWho(mentor)}'s place: cast${again ? ' (begun, and ended by its own key)' : ''} ${done} times of ${casts * stands.length}`);
        want(after === before, `${art.name}, cast and seen ${casts * stands.length} times: the renderer held ${before}, and now ${after}`);
      }
    }
  }
  player.hp = player.maxHp;
  want(G.foes.list.length === 0 && G.foes.waiting() === 0, `after the arts ${G.foes.list.length} of the bench's wolves are still abroad, and ${G.foes.waiting()} bodies kept`);
  console.log(`the arts: ${all} casts of ${wanted} seen, of ${P.allNumbered().length} arts — each kind at its master's place, the dragic's and the meric's with a wolf to work on — the renderer holds what it held (${held()})`);
}

// ---------- a talk held with each master ----------
// He comes to the master a Squire with no mentor: the talk of the choosing (the master's introduction,
// what a mentor is, the warning, his title and outfit, his first lesson — and Master Gervase's showing of
// the stone, staged once the box has closed); then a visit, a lesson and the work taken. Each line is seen
// as it is said (the world goes on while the box is up: the master turned to him, speaking), and the
// whole of it, time after time, leaves the renderer holding what it held — and the master at his post.
{
  const stone = G.masters.gervase.place.stone;
  const pick =
    (...wanted) =>
    (text, replies) => {
      for (const w of wanted) {
        const i = replies.findIndex((r) => (w instanceof RegExp ? w.test(r) : r === w));
        if (i >= 0) return i;
      }
      return -1;
    };
  // each of these once, in this order, and the way out at every other menu
  const inTurn = (...wanted) => {
    const left = [...wanted];
    return (text, replies) => {
      for (let w = 0; w < left.length; w++) {
        const i = replies.findIndex((r) => (left[w] instanceof RegExp ? left[w].test(r) : r === left[w]));
        if (i >= 0) {
          left.splice(w, 1);
          return i;
        }
      }
      return -1;
    };
  };
  for (const id of MASTER_ORDER) {
    const m = G.masters[id];
    const post = m.place.post;
    let lines = 0;
    const seen = () => {
      const dx = player.pos.x - post.x;
      const dz = player.pos.z - post.z;
      const d = Math.hypot(dx, dz) || 1;
      look({ x: player.pos.x + (dx / d) * 3, z: player.pos.z + (dz / d) * 3 }, { x: m.where().x, z: m.where().z }, 2.5, player.pos.y);
      draw();
    };
    beat = () => {
      lines += 1;
      step(0.2);
      seen();
    };
    const talk = async (policy) => {
      answer = policy;
      await hold(G.talkWithMaster(id), 40, seen);
    };
    const round = async () => {
      fresh({ rank: 'Squire', levels: lv({}, 10) });
      if (stone && stone.state() !== 'shut') {
        stone.close();
        step(3);
      }
      const at = G.places()[id];
      put(at.x, at.z, post.x, post.z, at.y + 0.5);
      await talk(pick(T.REPLY.want, T.REPLY.sure));
      const chosen = S.mentorId() === id;
      await talk(inTurn(/^Teach me /, 'Is there work for me?', 'I’ll see to it'));
      const home = m.where();
      // (One Kind Each: each teaches his own kind's next — but Master Gervase's first device still waits at the
      // bench, and while it does he teaches no other: one art, not two)
      const arts = Object.keys(S.getTraining()?.learned ?? {}).length + (S.artToBuild() ? 1 : 0);
      return chosen && arts >= (id === 'gervase' ? 1 : 2) && S.taskState('wolves') === 'taken' && Math.hypot(home.x - post.x, home.z - post.z) < 1e-6 && (id !== 'gervase' || S.stoneShown());
    };
    const settle = () => {
      step(1.5);
      seen();
      return held();
    };
    want(await round(), `${masterWho(id)}: the first talks did not go as wanted (his squire, two arts taught, the wolves taken${id === 'gervase' ? ', the stone shown' : ''}, he at his post)`);
    const before = settle();
    const rounds = 3;
    let good = 0;
    lines = 0;
    for (let i = 0; i < rounds; i++) good += (await round()) ? 1 : 0;
    const after = settle();
    want(good === rounds, `${masterWho(id)}: ${good} of ${rounds} rounds of talks went as wanted`);
    want(after === before, `${masterWho(id)}, talked with ${rounds} times over (${lines} lines seen): the renderer held ${before}, and now ${after}`);
    console.log(`a talk held with ${masterWho(id)}: chosen, taught and sent to the wolves ${rounds} times over, ${lines} lines seen — the renderer holds what it held (${after})`);
  }
  beat = () => {};
  answer = () => -1;
}

// ---------- the Character tab, opened and shut ----------
// In each title's outfit in its turn (his title is the path of his strongest virtue: the glue dresses him
// in it, and the tab's own figure wears what he wears).
{
  const opens = 3; // (in each outfit)
  let drawn = 0;
  let dressed = 0;
  let most = 0;
  const left = [];
  for (const id of P.PATH_ORDER) {
    fresh({ rank: 'Lord', levels: lvFor(id, 20), mentor: masterOfPath(id) });
    want(G.armor.worn().path === id, `a man whose strongest virtue is ${S.STAT_NAMES[P.PATHS[id].virtue]} is dressed as “${G.armor.worn().path}” (the ${P.PATHS[id].name.toLowerCase()}'s outfit wanted)`);
    // the materials the whole game shares, found on his own figure (meshUtils' BAKED and its mat() cache)
    const shared = new Set();
    player.mesh.group.traverse((o) => o.isMesh && shared.add(o.material));
    const listening = () => [...shared].reduce((n, m) => n + (m._listeners?.dispose?.length ?? 0), 0);
    put(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z, 0, 0);
    look({ x: player.pos.x - 4, z: player.pos.z - 4 }, player.pos);
    draw(); // (the game's own renderer has drawn him: whatever it hangs on them is there already)
    const before = listening();
    for (let i = 0; i < opens; i++) {
      const tab = bookGL();
      tab.canvas.clientWidth = 300;
      tab.canvas.clientHeight = 420;
      renderCharacter({
        set innerHTML(v) {},
        querySelector: (sel) => (sel === '[data-ch-canvas]' ? tab.canvas : null),
      });
      if (characterStage()?.triangles > 400) drawn += 1;
      if (characterStage()?.worn.path === id) dressed += 1;
      disposeCharacter();
      left.push(tab.books);
    }
    most = Math.max(most, shared.size);
    want(shared.size > 0 && listening() === before, `the Character tab, opened and shut ${opens} times in the ${P.PATHS[id].name.toLowerCase()}'s outfit, left ${listening() - before} listeners of dead renderers on the game's ${shared.size} shared materials`);
  }
  const all = opens * P.PATH_ORDER.length;
  want(drawn === all, `the Character tab's figure was drawn ${drawn} times of ${all}`);
  want(dressed === all, `the Character tab's figure wore his title's outfit ${dressed} times of ${all}`);
  for (const b of left) want(b.buffers === 0 && b.vaos === 0 && b.programs === 0 && b.contextsLost === 1, `a Character tab shut left ${b.buffers} GL buffers, ${b.vaos} vertex arrays and ${b.programs} programs (context given up: ${b.contextsLost})`);
  console.log(`the Character tab: opened and shut ${all} times, ${opens} in each of the ${P.PATH_ORDER.length} titles' outfits — nothing left on the game's shared materials (up to ${most} on his figure), and every drawing surface given back empty`);
}

// A fresh character can see even the arts he cannot cast. Advance the tab's
// own animation loop on the book GL and close it with another clip pending.
{
  const { createCharacterStage } = await import('../../src/ui/characterStage.js');
  fresh({ rank: 'Peasant', levels: lv({}, 1) });
  const saved = JSON.stringify(st);
  const tab = bookGL();
  Object.assign(tab.canvas, { clientWidth: 456, clientHeight: 312 });
  const progress = { value: 0 };
  const panel = { dataset: {}, querySelector: (s) => s === 'progress' ? progress : null };
  const { requestAnimationFrame, cancelAnimationFrame } = globalThis;
  const now = performance.now;
  let time = 0;
  let next;
  globalThis.requestAnimationFrame = (f) => { next = f; return 1; };
  globalThis.cancelAnimationFrame = () => { next = null; };
  performance.now = () => time;
  try {
    const stage = createCharacterStage(tab.canvas);
    for (const art of P.ARTS) {
      await stage.play(art, panel);
      want(panel.dataset.playback === 'playing', `${art.name} did not start`);
      for (let i = 0; i < 40 && next; i++) {
        time += 125;
        next();
      }
      want(panel.dataset.playback === 'ended' && progress.value === 1 && stage.info().triangles > 400, `${art.name} did not finish drawing`);
      want(JSON.stringify(st) === saved, `previewing ${art.name} changed the save`);
    }
    const pending = stage.play(P.ARTS[0], panel);
    stage.dispose();
    await pending;
    const b = tab.books;
    want(!next && !b.buffers && !b.vaos && !b.programs && b.contextsLost === 1, `a preview outlived its tab: ${JSON.stringify(b)}`);
    console.log(`the Character tab: watched all ${P.ARTS.length} arts, closed during the next one`);
  } finally {
    Object.assign(globalThis, { requestAnimationFrame, cancelAnimationFrame });
    performance.now = now;
  }
}

// ---------- the Coronation's guard, drawn up and dismissed ----------
// The men of the village are built to stand in two lines down the aisle of his mentor's ceremony mark
// (coronation.js), and given back when it is over — held to its end, or cut short by a fall under it (the
// glue's fell(): every wait of the world's clock answered "cut short"). The glue holds it as the game does
// (crown(): staged before his mentor, every beat by the world's clock), and it is seen as it goes.
{
  const was = faults.length;
  const standing = () => scene.children.filter((o) => o.name === 'coronation-guard').length;
  // a ceremony held at `id`'s mark, and cut short `cutAt` seconds in if that is given → { crowned, stood: the most of the guard there }
  const ceremony = async (id, cutAt = Infinity) => {
    fresh({ rank: 'King', levels: lv({}, 18), mentor: id, crownOwed: true });
    const mark = G.masters[id].place.ceremony;
    const floor = insides.groundAt(mark.x, mark.z);
    const eye = { x: mark.x + Math.sin(mark.facing) * 12, z: mark.z + Math.cos(mark.facing) * 12 }; // down the aisle, looking up it
    const at = G.places()[id];
    put(at.x, at.z, mark.x, mark.z, at.y + 0.5);
    let crowned = null;
    const holding = G.crown().then((out) => (crowned = out));
    let stood = 0;
    for (let k = 0; crowned === null && k < 40 * 30; k++) {
      if (k === Math.round(cutAt * 30)) G.fell();
      step(1 / 30);
      look(eye, mark, 4, floor);
      if (k % 3 === 0) draw();
      stood = Math.max(stood, standing());
      await settled();
    }
    await holding;
    return { crowned, stood };
  };
  const settle = (id) => {
    const mark = G.masters[id].place.ceremony;
    step(1.5);
    look({ x: mark.x + Math.sin(mark.facing) * 12, z: mark.z + Math.cos(mark.facing) * 12 }, mark, 4, insides.groundAt(mark.x, mark.z));
    draw();
    return held();
  };
  for (const id of MASTER_ORDER) {
    await ceremony(id); // (whatever a ceremony makes once and keeps — and what is seen from this mark — is the renderer's from the first)
    const before = settle(id);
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
      whole = await ceremony(id);
      cut = await ceremony(id, 6);
    } finally {
      THREE.Skeleton.prototype.dispose = dispose;
    }
    const after = settle(id);
    const m = G.masters[id];
    const home = m.where();
    want(whole.crowned === true && cut.crowned === false && whole.stood >= 6 && cut.stood >= 6, `${masterWho(id)}'s mark: the ceremony held whole (crowned ${whole.crowned}, ${whole.stood} of the guard stood) and cut short (crowned ${cut.crowned}, ${cut.stood} stood)`);
    want(standing() === 0 && after === before && skeletons === whole.stood + cut.stood, `${masterWho(id)}'s mark: the guard drawn up and dismissed twice (once cut short): ${standing()} left standing, ${skeletons} skeletons of ${whole.stood + cut.stood} given back, and the renderer held ${before}, and now ${after}`);
    want(Math.hypot(home.x - m.place.post.x, home.z - m.place.post.z) < 1e-6, `${masterWho(id)} is not back at his post after his ceremonies`);
    if (faults.length === was) console.log(`the Coronation at ${masterWho(id)}'s mark: its guard of ${whole.stood} drawn up and dismissed, held whole and cut short — every skeleton given back, and the renderer holds what it held (${after})`);
  }
  fresh({ rank: 'Lord' });
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: what is mustered, cast, said or opened is given back when it is done with');
process.exit(0);
