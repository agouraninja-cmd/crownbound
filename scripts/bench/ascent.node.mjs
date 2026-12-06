// The Four Paths and the Ascension, walked in plain node (a dev tool, not the game):
//   node scripts/bench/ascent.node.mjs
// The whole world is built for real — every house, collider and tree — with the
// player, the granary's rats, Sir Warin's yard, the arts, the foes and the three
// pieces of work, and then stepped by hand at thirty frames a second:
//   · every art of every path is cast at a pell in the yard: it must be cast, do
//     what its row says (a blow where it deals one), and leave him on his feet;
//   · the plain swing strikes;
//   · a snare ends the boar's rush — one under way, and one it is still pawing the ground for;
//   · no art carries him through a wall, a shut door or a rail, at any frame rate; no bolt passes a
//     thin wall; a Springald set down hard against a wall stands on his side of it and shoots;
//   · Storm Step sets him down as far on as he is told;
//   · the wolves are driven off with three watch fires, the boar charges and is
//     taken in the covered pit, the bandits' chief is talked off the road — and
//     each of them refused to a man of too little Wisdom;
//   · a man who mounts in the middle of a fight has left it: the pack goes home and is whole again;
//   · a blow is not forgotten in a breath: struck from beyond their sight the pack comes for him, and
//     no leash turns it home while his blows keep landing (the boar, shot from afar, charges him) —
//     while a man who only runs is given up at the leash, as ever;
//   · the bandits' toll post is come to along the road before any of them sees him;
//   · the parley's truce: the chief stands where he came to for as long as the
//     talk lasts; "Not today." lets him walk on unharmed (and outstaying it does
//     not); a blow under the truce ends the talk, and its last word wins nothing;
//     an answer given stands though the chief's last line is not heard out;
//   · the bounties are paid in coin, and no virtue gains a point of XP anywhere.
// Exits 1 on any fault. Seconds, where the smoke suite's `paths` and `ascension`
// take minutes: run it after touching an art's row, arts.js, foes.js or arc.js.
import './ascent-dom.mjs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { rectOnLine } = await import('../../src/combat/bump.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { createFoes } = await import('../../src/combat/foes.js');
const { createArc } = await import('../../src/ascent/arc.js');
const { createTrainer } = await import('../../src/ascent/trainer.js');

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
player.trySpend = () => true; // (stamina is the smoke suite's to count)
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const fx = createArtFx(scene);
const sound = () => {};
const trainer = createTrainer({ scene, colliders: world.colliders, groundAt: terrainHeight, sound, fx });
let camYaw = 0;
const struck = []; // [art id | 'swing', what was struck, damage]
const refused = [];
const said = []; // every toast, caption and line of talk, as it comes
let pick = () => 0; // which reply a talk takes: (line, replies) → index
// a talk held open at its next question (the world can then be stepped behind it), and a talk left
const LEFT = Symbol('the talk was left');
let holding = false;
let gate = null; // { resolve, reject } of the question being held
let deaf = false; // the talk cannot be called off (to try what its last word is then worth)
let leftTalks = 0;
let leaveAt = null; // a line under which he leaves the talk (Esc), once: a regex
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
  hooks: {
    toast: (text) => said.push(text),
    caption: (text) => said.push(text),
    sound,
    talk: async (npc, script) => {
      try {
        return await script({
          say: async (who, text, o = {}) => {
            said.push(`${who}: ${text}${o.aside ? ` (${o.aside})` : ''}${o.replies ? ` [${o.replies.join(' | ')}]` : ''}`);
            want(text.length <= 118, `a line of ${text.length} letters at a parley: ${text}`);
            if (leaveAt?.test(text)) {
              leaveAt = null;
              throw LEFT; // (as ui/talk.js leave() ends the step in hand)
            }
            if (!o.replies) return undefined;
            for (const r of o.replies) want(r.length <= 60, `a reply of ${r.length} letters at a parley: ${r}`);
            if (holding) await new Promise((resolve, reject) => (gate = { resolve, reject }));
            return pick(text, o.replies);
          },
          pause: async () => {},
        });
      } catch (e) {
        if (e !== LEFT) throw e;
        return null; // (as ascent.js's staged() answers for a talk left part-way)
      }
    },
    act: (anim, seconds) => player.startArt({ anim, time: seconds, turn: false }),
    paid: () => {},
    free: () => player.isEnabled() && player.hp > 0,
    leaveTalk() {
      leftTalks += 1;
      if (deaf) return;
      const g = gate;
      gate = null;
      g?.reject(LEFT);
    },
  },
});
const fixed = [...trainer.targets];
const extra = []; // marks stood up by a check of its own
const arts = createArts({
  player,
  fx,
  targets: () => [...rats.targets, ...fixed, ...foes.targets(), ...extra],
  colliders: () => world.colliders,
  groundAt: terrainHeight,
  camYaw: () => camYaw,
  hooks: {
    struck: (target, damage, art) => struck.push([art?.id ?? 'swing', target.kind ?? target.foe?.kind ?? 'rat', damage]),
    used: () => {},
    blocked: (why, art) => refused.push(`${art.id}: ${why}`),
    sound,
    shake: () => {},
    tip: () => null,
    show: () => {},
  },
});

const step = (seconds, dt = 1 / 30) => {
  for (let t = 0; t < seconds; t += dt) {
    player.update(dt, camYaw, world.colliders);
    trainer.update(dt, player.pos);
    foes.update(dt);
    arc.update(dt);
    arts.update(dt);
  }
};
// he is stood at a spot, whole in limb as he was, turned (and his eye turned) to another
const put = (x, z, toX, toZ) => {
  const hp = player.hp;
  player.respawn(x, z);
  player.hp = hp;
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI; // (the eye stands behind him)
};
const st = S.getState();
const xp = () => JSON.stringify(st.stats);
const xp0 = xp();
const heard = (re) => said.some((line) => re.test(line));

// ---------- every art of every path, at a pell ----------
const pell = trainer.targets[1];
const near = new Set(['whirl', 'rising', 'falling', 'storm', 'push', 'flames', 'shout', 'tempest', 'stormstep']); // cast at arm's length
const laid = new Set(['snare', 'caltrops']); // laid on the ground: for what walks into them, which a post never does
const open = ROAD.at(150); // open country on the east road, clear of everything, for those two
console.log('every art, at a pell:');
for (const id of P.PATH_ORDER) {
  st.rank = 'Lord';
  st.stats[P.PATHS[id].virtue] = { level: 20, xp: 0 };
  st.path = { id, chosenAt: 'x', learned: Object.fromEntries(P.artsOf(id).map((a) => [a.id, 'x'])), ...(id === 'wizard' ? { focus: 'staff' } : {}) };
  const row = [];
  for (const art of P.ARTS.filter((a) => a.path === id)) {
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    refused.length = 0;
    const from = art.id === 'lunge' || art.id === 'flash' ? 4 : near.has(art.id) ? 1.7 : 6;
    let cast = false;
    try {
      if (laid.has(art.id)) {
        // laid down the road ahead of him, and a wolf set loose beyond it: it comes for him across the thing
        player.hp = player.maxHp;
        put(open.x, open.z, open.x + open.dx, open.z + open.dz);
        step(0.3);
        cast = arts.use(art.slot);
        step(1.2);
        foes.spawn('wolf', open.x + open.dx * 10, open.z + open.dz * 10, { band: 'bench' });
        for (let i = 0; i < 240 && !struck.some((s) => s[0] === art.id); i++) step(1 / 30);
        step(0.5);
        foes.clear();
      } else {
        put(pell.x - from, pell.z, pell.x, pell.z);
        step(0.3);
        if (art.slot === 'air') {
          player.launch(9.4);
          step(0.35);
          cast = arts.attack(); // (F in the air)
        } else if (art.slot === 'basic') cast = arts.attack();
        else cast = arts.use(art.slot);
        step(art.id === 'springald' ? 6 : art.id === 'starfall' ? 5 : 3.2);
      }
    } catch (e) {
      faults.push(`${art.name}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`);
      continue;
    }
    const blows = struck.filter((s) => s[0] === art.id);
    const dealt = blows.reduce((n, s) => n + s[2], 0);
    row.push(`${art.name} ${blows.length ? `${blows.length}× ${dealt.toFixed(1)}` : '—'}`);
    want(cast, `${art.name} was not cast (${refused.join('; ') || 'no reason given'})`);
    want(player.mode === 'normal', `${art.name} left him in mode ${player.mode}`);
    want(['x', 'y', 'z'].every((k) => Number.isFinite(player.pos[k])), `${art.name} left him nowhere (${player.pos.x}, ${player.pos.y}, ${player.pos.z})`);
    want(Math.abs(player.pos.y - terrainHeight(player.pos.x, player.pos.z)) < 0.05, `${art.name} left him off the ground`);
    // a ward strikes nothing, and a shout only staggers; every other art must land — on the pell, or on the wolf
    if (art.id !== 'ward' && art.id !== 'shout') want(blows.length > 0 && dealt > 0, `${art.name} struck nothing`);
    if (laid.has(art.id)) want(blows.every((s) => s[1] === 'wolf'), `${art.name} struck ${blows.map((s) => s[1]).join(', ')}, not the wolf that walked into it`);
    want(blows.every((s) => Number.isFinite(s[2]) && s[2] >= 0), `${art.name} dealt ${blows.map((s) => s[2]).join(', ')}`);
  }
  console.log(`  ${P.PATHS[id].name.padEnd(10)} ${row.join(' · ')}`);
}
arts.reset();

// ---------- the plain swing ----------
delete st.path;
struck.length = 0;
put(pell.x - 1.2, pell.z, pell.x, pell.z);
arts.swing();
want(struck.length === 1 && struck[0][0] === 'swing', `a plain swing at a pell struck ${JSON.stringify(struck)}`);

// ---------- the Character page's figures are the blows themselves ----------
// What the page says he strikes with (src/ui/character.js striking()) against what arts.js then
// deals: a swordsman's plain swing IS "Your blow" and his Lunge its own measure of it; a spell or a
// device lands its own number times "Arts strike" — at every rank, through every spellcaster.
{
  const { renderCharacter } = await import('../../src/ui/character.js');
  const rows = () => {
    let page = '';
    renderCharacter({
      set innerHTML(v) {
        page = String(v);
      },
      querySelector: () => null,
    });
    return Object.fromEntries([...page.matchAll(/<div class="ch-row"><span>([^<]*)<\/span><b>([^<]*)<\/b><\/div>/g)].map((m) => [m[1], m[2]]));
  };
  const kept = { rank: st.rank, stats: structuredClone(st.stats), owned: [...st.shop.owned], chest: structuredClone(st.chest), damage: player.attackDamage };
  const arm = (id) => {
    if (id && !st.shop.owned.includes(id)) st.shop.owned.push(id);
    st.chest.wielded = id ?? CONFIG.chest.stick.id;
    delete st.chest.hungUp;
    player.attackDamage = S.wieldedWeapon().damage ?? CONFIG.player.attackDamage; // (as main.js applyPurchases)
  };
  // one cast at the pell → the damage of its first blow
  const blow = (how, from) => {
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    refused.length = 0;
    put(pell.x - from, pell.z, pell.x, pell.z);
    step(0.3);
    const cast = how();
    step(3.2);
    return { cast: !!cast, dealt: struck[0]?.[2] ?? null, why: refused.join('; ') };
  };
  const measure = (id) => P.artById(id).does.find((piece) => piece.dmg > 0).dmg;
  const close = (a, b) => a !== null && Math.abs(a - b) < 0.006; // (the page writes two places)
  let weighed = 0;
  for (const rank of ['Squire', 'Knight', 'Lord', 'King']) {
    st.rank = rank;
    for (const weapon of [null, 'sword']) {
      arm(weapon);
      st.stats.ath = { level: 7, xp: 0 };
      st.path = { id: 'sword', chosenAt: 'x', learned: { lunge: 'x' } };
      const told = rows()['Your blow'] ?? '';
      const n = Number.parseFloat(told);
      const swing = blow(() => arts.swing(), 1.2);
      const lunge = blow(() => arts.use(1), 4);
      want(close(swing.dealt, n), `a ${rank} swordsman (${weapon ?? 'the stick'}): the page says “Your blow: ${told}”, his plain swing dealt ${swing.dealt}`);
      want(lunge.cast && close(lunge.dealt / measure('lunge'), n), `a ${rank} swordsman (${weapon ?? 'the stick'}): “Your blow: ${told}”, a Lunge (${measure('lunge')} of it) dealt ${lunge.dealt} ${lunge.why}`);
      weighed += 2;
    }
    // (empty hands: no blow is promised, and none is struck)
    st.chest.hungUp = true;
    want(/^None with empty hands/.test(rows()['Your blow'] ?? ''), `a swordsman with his weapon on the rack is told “${rows()['Your blow']}”`);
    arm(null);
    for (const focus of [...P.FOCUS_ORDER, null]) {
      st.stats.wis = { level: 9, xp: 0 };
      st.path = { id: 'wizard', chosenAt: 'x', learned: { firebolt: 'x' }, ...(focus ? { focus } : {}) };
      const told = rows()['Arts strike'] ?? '';
      const fire = blow(() => arts.use(1), 6);
      const bare = !focus && P.rankStep(rank) < P.rankStep(CONFIG.paths.handsFrom);
      if (bare) want(/^Not without a spellcaster/.test(told) && !fire.cast && fire.dealt === null, `a ${rank} wizard with empty hands: the page says “${told}”, a Firebolt: ${JSON.stringify(fire)}`);
      else want(fire.cast && close(fire.dealt / measure('firebolt'), Number.parseFloat(told.slice(1))), `a ${rank} wizard (${focus ?? 'bare hands'}): the page says “Arts strike: ${told}”, a Firebolt (${measure('firebolt')}) dealt ${fire.dealt} ${fire.why}`);
      weighed += 1;
    }
    for (const [id, virtue, art] of [
      ['artificer', 'int', 'crossbow'],
      ['sorcerer', 'inf', 'wild'],
    ]) {
      st.stats[virtue] = { level: 12, xp: 0 };
      st.path = { id, chosenAt: 'x', learned: { [art]: 'x' } };
      const told = rows()['Arts strike'] ?? '';
      const shot = blow(() => arts.use(1), 6);
      want(shot.cast && close(shot.dealt / measure(art), Number.parseFloat(told.slice(1))), `a ${rank} ${id}: the page says “Arts strike: ${told}”, the ${P.artById(art).name} (${measure(art)}) dealt ${shot.dealt} ${shot.why}`);
      weighed += 1;
    }
  }
  arts.reset();
  delete st.path;
  st.rank = kept.rank;
  st.stats = kept.stats;
  st.shop.owned = kept.owned;
  st.chest = kept.chest;
  player.attackDamage = kept.damage;
  console.log(`the Character page: ${weighed} blows weighed against what it says of them, at every rank`);
}

// ---------- a foe gone from the world gives its buffers back ----------
{
  let built = 0;
  let freed = 0;
  for (const kind of ['wolf', 'alpha', 'boar', 'bandit', 'chief', 'militia']) {
    const f = foes.spawn(kind, open.x, open.z, { band: 'bench', ...(kind === 'militia' ? { side: 'ally' } : {}) });
    f.body.group.traverse((o) => {
      if (!o.isMesh) return;
      built++;
      o.geometry.addEventListener('dispose', () => freed++);
    });
  }
  foes.clear();
  want(built >= 6 && freed === built && foes.list.length === 0, `${freed} of ${built} foe geometries were given back when the band was cleared`);
}

// ---------- a snare holds what steps in it: the boar's own charge ends in one ----------
{
  st.rank = 'Lord';
  st.stats.int = { level: 20, xp: 0 };
  st.path = { id: 'artificer', chosenAt: 'x', learned: Object.fromEntries(P.artsOf('artificer').map((a) => [a.id, 'x'])) };
  arts.reset();
  arts.readyAll();
  player.hp = player.maxHp;
  const bx = open.x + open.dx * 9;
  const bz = open.z + open.dz * 9;
  put(open.x, open.z, bx, bz);
  step(0.2);
  const boar = foes.spawn('boar', bx, bz, { band: 'bench', home: { x: bx, z: bz, r: 5 } });
  want(arts.use(P.artById('snare').slot), `the Snare was not set (${refused.join('; ')})`);
  struck.length = 0;
  let caught = null; // how it stood the step before the snare took it
  let was = boar.state;
  for (let t = 0; t < 16 && !caught; t += 1 / 30) {
    was = boar.state;
    step(1 / 30);
    if (struck.some((s) => s[0] === 'snare')) caught = { was, x: boar.x, z: boar.z, hp: player.hp };
  }
  let held = 0;
  for (let t = 0; t < 6 && boar.root > 0; t += 1 / 30) {
    step(1 / 30);
    held += 1 / 30;
  }
  const moved = caught ? Math.hypot(boar.x - caught.x, boar.z - caught.z) : -1;
  const root = P.artById('snare').does[0].root;
  want(
    caught?.was === 'charge' && moved < 0.5 && player.hp === caught.hp && Math.abs(held - root / 2) < 0.3,
    `a boar charging into a Snare: it was in '${caught?.was}', then moved ${moved.toFixed(1)} paces while held ${held.toFixed(1)} s (half of ${root} wanted), his HP ${caught?.hp} → ${player.hp}`
  );
  console.log(`the snare: the boar's charge ended in it — held ${held.toFixed(1)} s where it was caught, and he was not touched`);
  foes.clear();

  // …and so does a rush it was only pawing the ground for. It begins to paw with him close before it
  // (as when its wind comes back with him that near); the snare is under it before it has set off.
  arts.reset();
  arts.readyAll();
  put(open.x, open.z, bx, bz);
  step(0.2);
  const pawing = foes.spawn('boar', bx, bz, { band: 'bench', home: { x: bx, z: bz, r: 5 } });
  for (let t = 0; t < 8 && !(pawing.state === 'windup' && pawing.charge); t += 1 / 30) step(1 / 30);
  want(pawing.state === 'windup' && pawing.charge, `the boar never pawed the ground for a rush (it is in '${pawing.state}')`);
  put(pawing.x - open.dx * 2.6, pawing.z - open.dz * 2.6, pawing.x, pawing.z);
  const hp = player.hp;
  want(arts.use(P.artById('snare').slot), `the Snare was not set before a pawing boar (${refused.join('; ')})`);
  struck.length = 0;
  let caughtIn = null; // how it stood the step before the snare took it
  let ran = 0;
  let rushed = false;
  for (let t = 0; t < 6 && (!caughtIn || pawing.root > 0); t += 1 / 30) {
    const stood = pawing.state;
    const [x0, z0] = [pawing.x, pawing.z];
    step(1 / 30);
    if (!caughtIn && struck.some((s) => s[0] === 'snare')) caughtIn = stood;
    if (!caughtIn) continue;
    ran += Math.hypot(pawing.x - x0, pawing.z - z0);
    if (pawing.state === 'charge') rushed = true;
  }
  want(
    caughtIn === 'windup' && !rushed && ran < 0.5 && player.hp === hp,
    `a boar snared while it pawed: it was in '${caughtIn}', then ${rushed ? 'made its rush' : 'made no rush'} and ran ${ran.toFixed(1)} paces while held, his HP ${hp} → ${player.hp}`
  );
  console.log(`the snare: a boar caught still pawing the ground made no rush — it ran ${ran.toFixed(1)} paces while held, and he was not touched`);
  foes.clear();
  arts.reset();
  delete st.path;
}

// ---------- a wall stops a man, however fast his art carries him ----------
// (A Flash Step covers a pace a frame at sixty frames a second, and three at twenty: his
// move is walked in hops no longer than his girth, each pushed out of what is solid.)
st.rank = 'Lord';
st.stats.ath = { level: 20, xp: 0 };
st.path = { id: 'sword', chosenAt: 'x', learned: Object.fromEntries(P.artsOf('sword').map((a) => [a.id, 'x'])) };
{
  const H = LAYOUT.hovel;
  const D = LAYOUT.drill;
  const inHovel = (p) => Math.abs(p.x - H.x) < 1.58 && Math.abs(p.z - H.z) < 1.33; // (within its four walls)
  const inYard = (p) => Math.abs(p.x - D.x) < D.halfX && Math.abs(p.z - D.z) < D.halfZ;
  want(!world.door.isOpen, 'the hovel door stands open: this needs it shut');
  const slotOf = (id) => P.artById(id).slot;
  const runs = [
    ['flash', H.x - 0.3, H.z - 0.55, 1, 0, inHovel, 'out of the hovel through its shut door'],
    ['flash', H.x - 0.3, H.z - 0.55, -1, 0, inHovel, 'out of the hovel through its back wall'],
    ['flash', H.x + 2.7, H.z - 0.52, -1, 0, inHovel, 'into the hovel through its shut door'],
    ['lunge', H.x + 0.9, H.z - 0.55, 1, 0, inHovel, 'out of the hovel through its shut door'],
    ['lunge', H.x + 2.4, H.z - 0.52, -1, 0, inHovel, 'into the hovel through its shut door'],
    ['flash', D.x + 1.0, D.z + 1.2, 1, 0, inYard, 'out of the yard through its east rail'],
    ['flash', D.x + 0.5, D.z - D.halfZ + 3.0, 0, -1, inYard, 'out of the yard through its north rail'],
    ['lunge', D.x + D.halfX - 1.2, D.z + 1.2, 1, 0, inYard, 'out of the yard through its east rail'],
  ];
  let held = 0;
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [id, x, z, dx, dz, within, what] of runs) {
      arts.reset();
      arts.readyAll();
      put(x, z, x + dx, z + dz);
      step(0.25, dt);
      const was = within(player.pos);
      const cast = arts.use(slotOf(id));
      step(1.6, dt);
      const ok = cast && within(player.pos) === was && player.mode === 'normal';
      want(ok, `${P.artById(id).name} at ${Math.round(1 / dt)} frames a second carried him ${what} (cast ${cast}, now at ${player.pos.x.toFixed(2)}, ${player.pos.z.toFixed(2)})`);
      if (ok) held++;
    }
  }
  console.log(`walls: ${held} of ${runs.length * 4} fast carries stopped by a wall, a shut door or a rail (at 144, 60, 30 and 20 frames a second)`);

  // …and a bolt, however thin the wall and however near his hand is to it. A mark stands beyond
  // one of the hovel's walls (they are 0.12 thick) or its shut door; he looses at it from a pace
  // off, and from hard against the wall, where his hand reaches past it.
  let hits = 0;
  const mark = { x: 0, z: 0, r: 0.4, top: 1.6, alive: true, hostile: true, name: 'mark', hit: () => ((hits += 1), true) };
  extra.push(mark);
  const loose = (pathId, artId, from, to, n = 24) => {
    st.stats[P.PATHS[pathId].virtue] = { level: 20, xp: 0 };
    st.path = { id: pathId, chosenAt: 'x', learned: Object.fromEntries(P.artsOf(pathId).map((a) => [a.id, 'x'])), ...(pathId === 'wizard' ? { focus: 'wand' } : {}) };
    hits = 0;
    let cast = 0;
    let strayed = 0;
    for (let i = 0; i < n; i++) {
      const x = from[0] + (i % 6) * 0.07 - 0.17;
      const z = from[1] + Math.floor(i / 6) * 0.07 - 0.1;
      [mark.x, mark.z] = to;
      arts.reset();
      arts.readyAll();
      put(x, z, to[0], to[1]);
      step(0.05, 1 / 60);
      if (inHovel(player.pos) !== inHovel({ x: from[0], z: from[1] })) strayed++; // (set down in something solid and put out the wrong side: the check's own fault)
      if (arts.use(P.artById(artId).slot)) cast++;
      step(2.2, 1 / 60);
    }
    want(strayed === 0, `${P.artById(artId).name}: ${strayed} of ${n} shots were not loosed from where the check meant`);
    return { cast, hits };
  };
  // (the spots are on the hovel's one stretch of bare floor, by the door: clear of the cot and the
  //  hearth within, and of the woodpile against the south wall without)
  const shots = [
    ['wizard', 'firebolt', [H.x + 0.95, H.z - 0.7], [H.x + 0.95, H.z - 6], 'out of the shut hovel through its south wall'],
    ['wizard', 'firebolt', [H.x + 0.95, H.z - 0.95], [H.x + 0.95, H.z - 2.2], 'through the south wall from hard against it, at a mark just outside'],
    ['artificer', 'crossbow', [H.x + 0.6, H.z - 0.52], [H.x + 5.5, H.z - 0.52], 'out of the shut hovel through its door'],
    ['sword', 'edge', [H.x + 5.0, H.z - 0.52], [H.x + 0.6, H.z - 0.52], 'into the shut hovel through its door'],
    ['sorcerer', 'wild', [H.x + 0.95, H.z - 0.95], [H.x + 0.95, H.z - 2.2], 'through the south wall from hard against it, from his open hand'],
  ];
  let stopped = 0;
  for (const [pathId, artId, from, to, what] of shots) {
    const r = loose(pathId, artId, from, to);
    if (want(r.cast === 24 && r.hits === 0, `${P.artById(artId).name} struck a mark ${what}: ${r.hits} of ${r.cast} loosed`)) stopped++;
  }
  // (and the same marks are struck with no wall between: the check is not blind)
  const inRoom = loose('wizard', 'firebolt', [H.x - 0.9, H.z], [H.x + 0.9, H.z]);
  want(inRoom.hits >= 20, `Firebolt across the hovel's own room struck its mark ${inRoom.hits} times of ${inRoom.cast}`);
  console.log(`walls: bolts loosed at a mark beyond a thin wall or the shut door — ${stopped} of ${shots.length} volleys of 24 stopped whole (and ${inRoom.hits} of ${inRoom.cast} strike with no wall between)`);

  // A wall stops a quarrel — so a Springald is never set down IN one, or beyond it. He stands outside
  // the hovel, turned to its shut door from hard against it and from a pace off, and sets the thing
  // down; the mark stands in the open five paces behind him. It turns and shoots the mark.
  st.stats.int = { level: 20, xp: 0 };
  st.path = { id: 'artificer', chosenAt: 'x', learned: Object.fromEntries(P.artsOf('artificer').map((a) => [a.id, 'x'])) };
  const outside = { x: H.x + 4, z: H.z - 0.52 };
  const face = outside.x - 3 * rectOnLine(world.colliders, outside.x, outside.z, outside.x - 3, outside.z); // the door's outer face
  want(face > H.x && face < outside.x - 1.5, `the hovel's door was not found from outside it (its face at ${face.toFixed(2)})`);
  const gaps = [0.45, 0.7, 0.95, 1.1];
  const quarrels = [];
  for (const gap of gaps) {
    arts.reset();
    arts.readyAll();
    hits = 0;
    [mark.x, mark.z] = [face + gap + 5, outside.z];
    put(face + gap, outside.z, face, outside.z);
    step(0.2);
    want(arts.use(P.artById('springald').slot), `the Springald was not set ${gap} from a wall (${refused.join('; ')})`);
    step(8); // (it is set in 0.7 s, looses 0.5 s later and then every 1.5 s: five quarrels in this time)
    quarrels.push(hits);
    want(hits >= 4, `a Springald set down ${gap} of a pace from the hovel's door struck the mark behind him ${hits} times of 5: it was laid in the wall, or beyond it`);
  }
  extra.length = 0;
  console.log(`walls: a Springald set down facing a wall from ${gaps.join(', ')} of a pace off — ${quarrels.join(', ')} of 5 quarrels struck the mark behind him`);
}
arts.reset();
delete st.path;

// ---------- what he is told an art does is what it does: Storm Step sets him down its whole reach on ----------
// (the other numbers he is told are read by the engine as they stand; this one is felt for in steps)
{
  st.rank = 'Lord';
  st.stats[P.PATHS.sorcerer.virtue] = { level: 20, xp: 0 };
  st.path = { id: 'sorcerer', chosenAt: 'x', learned: Object.fromEntries(P.artsOf('sorcerer').map((a) => [a.id, 'x'])) };
  const stormStep = P.artById('stormstep');
  const told = stormStep.does.find((piece) => piece.kind === 'blink').dist;
  const gone = [];
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    arts.reset();
    arts.readyAll();
    put(open.x, open.z, open.x + open.dx, open.z + open.dz);
    step(0.2, dt);
    const [x0, z0] = [player.pos.x, player.pos.z];
    const cast = arts.use(stormStep.slot);
    step(1.5, dt);
    const moved = Math.hypot(player.pos.x - x0, player.pos.z - z0);
    gone.push(moved);
    want(cast && Math.abs(moved - told) < 0.01, `Storm Step on open ground at ${Math.round(1 / dt)} frames a second set him down ${moved.toFixed(2)} paces on (cast ${cast}); he is told ${told}`);
  }
  console.log(`Storm Step: told "${P.inWords(told)} paces on" — it set him down ${[...new Set(gone.map((d) => d.toFixed(2)))].join(', ')} paces on, at 144, 60, 30 and 20 frames a second`);
  arts.reset();
  delete st.path;
}

// ---------- the wolves: three watch fires ----------
const before = (id, back) => ROAD.at(CONFIG.arc[id].at - back); // a spot on the road, short of a site
st.rank = 'Lord';
st.stats.wis = { level: 1, xp: 0 };
st.path = { id: 'sword', chosenAt: 'x', learned: { lunge: 'x', whirl: 'x' } };
st.arc = { wolves: { taken: 'x' } };
let a = before('wolves', 30);
put(a.x, a.z, a.x + a.dx, a.z + a.dz);
step(0.5);
want(arc.state().spawned.wolves && foes.alive('wolves').length === 5, `the pack is ${foes.alive('wolves').length} (5 wanted) as he comes near`);
want(arc.fires.length === 3, `${arc.fires.length} watch fires (3 wanted)`);
arc.act(arc.fires[0]); // a man of little Wisdom: E at a fire only says why not
step(1.2);
want(!arc.state().lit.some(Boolean) && heard(/Wisdom/), 'a watch fire was not refused to a man of little Wisdom');
// The saddle is a way out of a fight, not a rest in the middle of it. Among the pack, with wolves
// hurt, he mounts: they let him be (as ever), go back to their own ground, and are whole again.
{
  const site = arc.sites.wolves;
  put(site.x + 2, site.z, site.x, site.z);
  const after = () => foes.alive('wolves').filter((f) => f.mark === 'player').length;
  for (let t = 0; t < 8 && after() < 3; t += 1 / 30) {
    player.hp = player.maxHp;
    step(1 / 30);
  }
  const were = after();
  for (const f of foes.alive('wolves')) f.hp = Math.min(f.hp, 3);
  player.riding = { rider: player }; // (in the saddle: player.mount's own mark. His body is the horse's to move — not stepped here)
  for (let t = 0; t < 16; t += 1 / 30) {
    foes.update(1 / 30);
    arc.update(1 / 30);
  }
  const pack = foes.alive('wolves');
  want(were >= 3 && pack.length === 5 && pack.every((f) => !f.mark && f.hp === f.max), `he mounted among the pack (${were} after him): now ${pack.map((f) => `${f.state} ${f.hp}/${f.max}${f.mark ? ' after him' : ''}`).join(', ')}`);
  player.riding = null;
  player.hp = player.maxHp;
  a = before('wolves', 30);
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
  console.log(`the saddle: ${were} wolves were after him; mounted, they let him be, went home and are whole again`);
}
// A blow is not forgotten in a breath (CONFIG.arc.grudge). Struck from beyond their sight, the pack
// comes for the man who struck one of them; while his blows keep landing no leash turns them home;
// left alone out there, they go back and are whole again. A man who only runs is given up at the
// leash, as ever. (Else anything could be shot dead from where it cannot see, or from past its line.)
{
  const site = arc.sites.wolves;
  const pack = () => foes.alive('wolves');
  const after = () => pack().filter((f) => f.mark === 'player').length;
  const fromHome = (f) => Math.hypot(f.x - f.home.x, f.z - f.home.z);
  const LEASH = CONFIG.arc.leash;
  const out = before('wolves', 70); // far back down the road: the way he stands off, and the way he runs
  const span = Math.hypot(out.x - site.x, out.z - site.z);
  const at = (d) => ({ x: site.x + ((out.x - site.x) / span) * d, z: site.z + ((out.z - site.z) / span) * d }); // d paces from their ground
  const stand = (d) => put(at(d).x, at(d).z, site.x, site.z);
  // (the pack whole and at ease on its own ground, and he that far from it)
  const whole = (d) => {
    arc.reset();
    player.hp = player.maxHp;
    stand(d);
    step(0.5);
  };
  // a step of the world with him kept on his feet: → the bites that landed in it
  let bites = 0;
  const live = (seconds, each = null) => {
    for (let t = 0; t < seconds; t += 1 / 30) {
      each?.(t);
      step(1 / 30);
      if (player.hp < player.maxHp) bites += 1;
      player.hp = player.maxHp;
    }
  };
  const bolt = (i) => pack()[i % pack().length].target.hit(1, player.pos.x, player.pos.z, {}); // (as a quarrel lands: one point of a wolf's eight)

  // one bolt, from well beyond the sight of the keenest of them
  const sight = Math.max(CONFIG.foes.wolf.notice, CONFIG.foes.alpha.notice) * 1.7;
  whole(sight + 8);
  live(1);
  const unseen = after() === 0 && pack().every((f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z) > sight);
  bolt(0);
  live(0.2);
  const came = after();
  bites = 0;
  live(9);
  want(unseen && came === 5 && bites > 0, `a wolf struck from ${(sight + 8).toFixed(0)} paces, beyond their sight (${unseen}): ${came} of 5 came for him, ${bites} bites in nine seconds`);
  const bitten = bites;

  // from beyond their leash, a blow every two seconds: they come out past it to him
  whole(LEASH + 9);
  bites = 0;
  let farthest = 0;
  let shots = 0;
  live(13, (t) => {
    if (t >= shots * 2) bolt(shots++);
    farthest = Math.max(farthest, ...pack().map(fromHome));
  });
  want(bites > 0 && farthest > LEASH + 5, `struck from ${LEASH + 9} paces off their ground (the leash is ${LEASH}): they came ${farthest.toFixed(1)} from it, ${bites} bites`);
  // ...and left alone out there they go home, and are whole again
  live(CONFIG.arc.grudge + 22);
  want(pack().length === 5 && pack().every((f) => !f.mark && f.hp === f.max && fromHome(f) < f.home.r + 1.5), `left alone ${CONFIG.arc.grudge + 22} s beyond their leash: ${pack().map((f) => `${f.state} ${f.hp}/${f.max} at ${fromHome(f).toFixed(0)}${f.mark ? ' after him' : ''}`).join(', ')}`);

  // a man who strikes no blow and runs: they follow to the leash and no farther
  whole(3);
  live(8, () => after() >= 3 && null);
  const chased = after();
  farthest = 0;
  live(13, (t) => {
    const p = at(Math.min(64, 3 + t * 5.2)); // (a wolf runs at 6.2: they are on his heels all the way)
    player.pos.x = p.x;
    player.pos.z = p.z;
    farthest = Math.max(farthest, ...pack().map(fromHome));
  });
  live(12);
  want(chased >= 3 && farthest > LEASH - 6 && farthest < LEASH + 2.5 && pack().every((f) => !f.mark && f.hp === f.max && fromHome(f) < f.home.r + 1.5), `a man who only ran (${chased} after him): they went ${farthest.toFixed(1)} from their ground (the leash is ${LEASH}); now ${pack().map((f) => `${f.state} at ${fromHome(f).toFixed(0)}${f.mark ? ' after him' : ''}`).join(', ')}`);
  // ...and fright drives the blow from their minds (the Commanding Shout): a pack struck and then
  // frightened runs, and those that run far enough have lost him — the respite the Shout always gave
  whole(3);
  live(8, () => after() >= 3 && null);
  bolt(0);
  live(0.2);
  const roused = pack().filter((f) => f.roused > 0).length;
  for (const f of pack()) f.target.hit(0, player.pos.x, player.pos.z, { fear: 4.5 });
  const calmed = pack().filter((f) => f.fear > 0 && f.roused === 0).length;
  let lost = 0;
  live(6, () => (lost = Math.max(lost, 5 - after())));
  want(roused === 5 && calmed >= 4 && lost >= 3, `a pack struck (${roused} roused) and then frightened: ${calmed} forgot the blow, ${lost} of 5 lost him as they ran`);
  console.log(`a blow remembered: one bolt from ${(sight + 8).toFixed(0)} paces brought all ${came} (${bitten} bites); struck from past the leash they came ${LEASH + 9} paces out; left alone, home and whole; a man who only ran was let go at ${farthest.toFixed(1)}; frightened, ${lost} of 5 lost him`);

  // One of the pack that sees him brings the rest (CONFIG.arc.rally): a wolf at the far edge of their
  // ground, out of its own sight of him, comes all the same — and fright drives the call from its mind.
  const fromHim = (f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z);
  for (const fright of [false, true]) {
    whole(sight + 8);
    const far = pack().find((f) => f.kind === 'wolf');
    far.x = at(-20).x; // (sent to the far edge of their ground: 28 paces from where he is about to stand)
    far.z = at(-20).z;
    stand(8);
    live(0.1);
    const called = far.mark === 'player' && fromHim(far) > far.C.notice * 1.7;
    const was = fromHim(far);
    if (fright) for (const f of pack()) f.target.hit(0, player.pos.x, player.pos.z, { fear: 4.5 });
    live(fright ? 0.5 : CONFIG.arc.rally);
    if (!fright) want(called && far.mark === 'player' && fromHim(far) < 4, `a wolf ${was.toFixed(0)} paces off (it sees ${far.C.notice}) when the pack saw him: told ${called}, ${far.state}, now ${fromHim(far).toFixed(1)} from him${far.mark ? ', after him' : ''}`);
    else want(called && far.mark === null, `a wolf called to the fight from ${was.toFixed(0)} paces off, and frightened: ${far.state}${far.mark ? ', still after him' : ''}`);
  }
  console.log(`the pack's call: a wolf out of its own sight of him comes when the rest see him (${CONFIG.arc.rally} s), and forgets it in a fright`);

  // Fought all the way, the pack follows him past the dismiss line (CONFIG.arc.dismiss) and is not taken
  // from under his eyes there; let alone, it turns for home and is gone once the last of it is
  // CONFIG.arc.clear paces from him. (He backs off down the road at a walk, a blow every two seconds.)
  {
    const road = before('wolves', 100);
    const length = Math.hypot(road.x - site.x, road.z - site.z);
    const toward = (d) => ({ x: site.x + ((road.x - site.x) / length) * d, z: site.z + ((road.z - site.z) / length) * d });
    const beyond = CONFIG.arc.dismiss + 8;
    whole(20);
    let shots = 0;
    live((beyond - 20) / 4.2, (t) => {
      if (t >= shots * 2 && pack().length) bolt(shots++);
      const p = toward(Math.min(beyond, 20 + t * 4.2));
      player.pos.x = p.x;
      player.pos.z = p.z;
    });
    const led = Math.hypot(player.pos.x - site.x, player.pos.z - site.z);
    const there = arc.state().spawned.wolves ? pack().length : 0;
    const onHim = after();
    let nearest = 0;
    let t = 0;
    for (; t < 60 && arc.state().spawned.wolves; t += 1 / 30) {
      nearest = Math.min(...pack().map(fromHim));
      step(1 / 30);
      player.hp = player.maxHp;
    }
    want(led > CONFIG.arc.dismiss && there === 5 && onHim >= 3, `led ${led.toFixed(0)} paces from their ground, fighting (the dismiss line is ${CONFIG.arc.dismiss}): ${there} of the pack still there, ${onHim} after him`);
    want(!arc.state().spawned.wolves && nearest > CONFIG.arc.clear - 0.5, `let alone out there, the pack ${arc.state().spawned.wolves ? 'was never gone' : `was gone ${t.toFixed(0)} s later`}, the nearest of it ${nearest.toFixed(1)} paces from him (${CONFIG.arc.clear} wanted)`);
    console.log(`the dismiss line: led ${led.toFixed(0)} paces out, fighting, the pack was still on him; let alone, it was gone once ${nearest.toFixed(1)} paces off`);
  }

  // A man who has fallen finishes nothing: the last of the pack, burning, dies in the breath before he
  // wakes (main.js runs the world on behind the fade) — no wolf is down for him and nothing is paid, and
  // he wakes (arc.reset(), as ascent.fell() has it) to the pack whole in the wood.
  {
    whole(6);
    live(1);
    const coins = st.coins;
    const last = pack()[0];
    for (const f of pack().slice(1)) f.target.hit(1e3, player.pos.x, player.pos.z, {});
    last.target.hit(0, player.pos.x, player.pos.z, { burn: { dps: 60, t: 3 } });
    player.takeDamage(1e6, last.x, last.z);
    step(1.1);
    const down = player.hp <= 0 && last.hp <= 0 && pack().length === 0;
    arc.reset();
    player.hp = player.maxHp;
    whole(sight + 8);
    want(down && S.taskState('wolves') === 'taken' && !st.arc.wolves.how && st.coins === coins && pack().length === 5, `the last wolf burned to death while he lay fallen (${down}): the work ${S.taskState('wolves')} ${JSON.stringify(st.arc.wolves)}, ${st.coins - coins} coins; on his waking the pack is ${pack().length}`);
    console.log('a fallen man: the last of the pack dying of his burn as he lay there finished nothing; he woke to the pack whole');
  }

  arc.reset();
  player.hp = player.maxHp;
  a = before('wolves', 30);
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
}
said.length = 0;
st.stats.wis = { level: CONFIG.arc.wolves.wits, xp: 0 };
let coins = st.coins;
for (const f of arc.fires) {
  put(f.x + 1.2, f.z, f.x, f.z);
  step(0.3);
  if (f === arc.fires[2]) {
    // the third fire, by a man who falls as he stoops to it: it does not light itself for him after
    arc.act(f);
    step(0.3);
    player.takeDamage(1e6, f.x, f.z);
    step(1.5);
    want(player.hp <= 0 && !arc.state().lit[2] && S.taskState('wolves') === 'taken' && st.coins === coins, `a fire lit (and the bounty paid) for a man who had fallen: lit ${arc.state().lit}, ${S.taskState('wolves')}, ${st.coins - coins} coins`);
    arc.reset(); // (as his waking at home does)
    player.hp = player.maxHp;
    put(f.x + 1.2, f.z, f.x, f.z);
    step(0.5);
    // and one begun here is not finished from somewhere else
    arc.act(f);
    step(0.2);
    put(f.x + 30, f.z, f.x, f.z);
    step(1.5);
    want(!arc.state().lit[2] && S.taskState('wolves') === 'taken', 'a fire lit itself with him thirty paces off');
    put(f.x + 1.2, f.z, f.x, f.z);
    step(0.3);
  }
  arc.act(f);
  step(1.3);
}
step(6);
want(S.taskState('wolves') === 'done' && st.arc.wolves.how === 'wits', `the wolves after three fires: ${S.taskState('wolves')} ${JSON.stringify(st.arc.wolves)}`);
want(st.coins - coins === CONFIG.arc.wolves.pay, `the wolves paid ${st.coins - coins} (${CONFIG.arc.wolves.pay} wanted)`);
want(foes.alive('wolves').length === 0, 'wolves still abroad after the fires');
console.log(`the wolves: driven off with three fires, +${st.coins - coins} coins`);

// ---------- the boar: its charge, and the pit ----------
st.arc.boar = { taken: 'x' };
a = before('boar', 30);
put(a.x, a.z, a.x + a.dx, a.z + a.dz);
step(0.5);
// The Great Arbalest carries farther than the boar sees. One quarrel from twenty-six paces: it is
// not shot again and again where it stands — it comes for him, and charges.
{
  const b = foes.alive('boar')[0];
  const mine = st.path;
  const int = st.stats.int;
  st.path = { id: 'artificer', chosenAt: 'x', learned: { arbalest: 'x' } };
  st.stats.int = { level: 18, xp: 0 };
  if (want(!!b, 'no boar to shoot at')) {
    const d = Math.hypot(a.x - b.x, a.z - b.z) || 1;
    put(b.x + ((a.x - b.x) / d) * 26, b.z + ((a.z - b.z) / d) * 26, b.x, b.z);
    arts.reset();
    arts.readyAll();
    struck.length = 0;
    step(0.2);
    const cast = arts.use(6);
    const seen = new Set();
    let nearest = 26;
    let gored = 0;
    for (let i = 0; i < 30 * 14; i++) {
      step(1 / 30);
      seen.add(b.state);
      nearest = Math.min(nearest, Math.hypot(b.x - player.pos.x, b.z - player.pos.z));
      if (player.hp < player.maxHp) gored += 1;
      player.hp = player.maxHp;
    }
    const hit = struck.filter((s) => s[0] === 'arbalest' && s[1] === 'boar').length;
    want(cast && hit === 1 && seen.has('charge') && nearest < 3 && gored > 0, `the boar shot from 26 paces (cast ${cast}, ${hit} hit): it was ${[...seen].join(', ')}, came no nearer than ${nearest.toFixed(1)}, gored him ${gored} times`);
    console.log(`the boar, shot from 26 paces with the Great Arbalest: it came for him (${[...seen].join(' → ')})`);
  }
  st.path = mine;
  st.stats.int = int;
  arts.reset();
  arc.reset(); // (whole again for what follows)
  player.hp = player.maxHp;
  put(a.x, a.z, a.x + a.dx, a.z + a.dz);
  step(0.5);
}
const boar = foes.alive('boar')[0];
if (want(!!boar, 'no boar as he comes near')) {
  player.hp = player.maxHp;
  put(boar.x + 9, boar.z, boar.x, boar.z);
  const seen = new Set();
  let least = player.hp;
  for (let i = 0; i < 300; i++) {
    step(1 / 30);
    seen.add(boar.state);
    least = Math.min(least, player.hp);
  }
  want(seen.has('windup') && seen.has('charge'), `the boar never charged (it was ${[...seen].join(', ')})`);
  want(least < player.maxHp, 'a man stood before the boar ten seconds was not gored');
  // a man of little Wisdom is told why the pit is no use to him
  st.stats.wis = { level: 1, xp: 0 };
  said.length = 0;
  put(arc.pit.x + 1.5, arc.pit.z, arc.pit.x, arc.pit.z);
  step(0.2);
  arc.act(arc.pit);
  step(1.2);
  want(!arc.pit.armed && heard(/Wisdom/), 'the pit was not refused to a man of little Wisdom');
  st.stats.wis = { level: CONFIG.arc.boar.wits, xp: 0 };
  player.hp = player.maxHp;
  coins = st.coins;
  said.length = 0;
  arc.act(arc.pit);
  step(1.2);
  // (the boar may be over the brush and into the pit before this second is out: the word of its covering is what is asked)
  want(heard(/pit is covered/), 'the pit was not covered by a man wise enough');
  // he keeps the pit between himself and the boar until it charges across it
  for (let i = 0; i < 40 && S.taskState('boar') !== 'done'; i++) {
    const b = foes.alive('boar')[0];
    if (!b) break;
    const dx = arc.pit.x - b.x;
    const dz = arc.pit.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    put(arc.pit.x + (dx / d) * 2.2, arc.pit.z + (dz / d) * 2.2, b.x, b.z);
    step(1.5);
  }
  step(2);
  want(S.taskState('boar') === 'done' && st.arc.boar.how === 'wits', `the boar after the pit: ${S.taskState('boar')} ${JSON.stringify(st.arc.boar)}`);
  want(st.coins - coins === CONFIG.arc.boar.pay, `the boar paid ${st.coins - coins} (${CONFIG.arc.boar.pay} wanted)`);
  console.log(`the boar: charged (${[...seen].join(' → ')}), taken in the pit, +${st.coins - coins} coins`);
}

// ---------- the bandits: the militia, and the parley ----------
st.folk = Object.fromEntries(Array.from({ length: CONFIG.arc.militia.friends + 1 }, (_, i) => [`neighbor${i}`, { met: 'x' }]));
st.arc.bandits = { taken: 'x' };
want(S.canRaiseMilitia() && S.raiseMilitia() && S.militiaStrength() > 0, 'the militia would not muster for a Lord the village knows');
const post = arc.post;
const camp = arc.sites.bandits;
// (he stands at the post on the side away from the camp, turned to it)
const atPost = () => {
  const out = Math.hypot(post.x - camp.x, post.z - camp.z);
  put(post.x + ((post.x - camp.x) / out) * 1.2, post.z + ((post.z - camp.z) / out) * 1.2, camp.x, camp.z);
};
// The post is come to BEFORE the camp. He walks the middle of the east road out from the village,
// as the waymark leads him, and turns off to the post: none of them sees him, and the parley is his to call.
{
  const from = CONFIG.arc.bandits.at - 70;
  const a0 = ROAD.at(from);
  put(a0.x, a0.z, a0.x + a0.dx, a0.z + a0.dz);
  step(0.5);
  const way = [];
  for (let d = from + 4; ROAD.at(d).dx * (post.x - ROAD.at(d).x) + ROAD.at(d).dz * (post.z - ROAD.at(d).z) > 0; d += 4) way.push({ x: ROAD.at(d).x, z: ROAD.at(d).z });
  const out = Math.hypot(post.x - camp.x, post.z - camp.z);
  way.push({ x: post.x + ((post.x - camp.x) / out) * 1.2, z: post.z + ((post.z - camp.z) / out) * 1.2 });
  let there = false;
  let seen = null;
  let nearest = Infinity;
  player.walkRoute(way, () => (there = true));
  for (let t = 0; t < 60 && !there; t += 1 / 30) {
    step(1 / 30);
    nearest = Math.min(nearest, Math.hypot(player.pos.x - camp.x, player.pos.z - camp.z));
    seen ??= foes.alive('bandits').some((f) => f.mark) ? Math.hypot(player.pos.x - camp.x, player.pos.z - camp.z) : null;
  }
  player.route = null;
  step(1.0);
  want(there && foes.alive('bandits').length === 6, `he never walked to the post (${way.length} points; the camp is ${foes.alive('bandits').length} men)`);
  want(seen === null && !foes.alive('bandits').some((f) => f.mark), `walking the road to the toll post he was seen ${seen?.toFixed(1)} paces from the camp, before he reached it`);
  want(!post.off, 'he walked the road to the toll post and no parley was his to call there');
  want(nearest > CONFIG.foes.bandit.notice + 4, `the way to the post passes ${nearest.toFixed(1)} paces from their fire (they see ${CONFIG.foes.bandit.notice})`);
  console.log(`the toll post: walked to along the road unseen (never nearer their fire than ${nearest.toFixed(1)} paces), the parley his to call`);
}
atPost();
step(1.0);
want(foes.alive('bandits').length === 6, `the camp is ${foes.alive('bandits').length} men (6 wanted)`);
want(foes.alive('militia', 'ally').length === S.militiaStrength(), `${foes.alive('militia', 'ally').length} of the militia fell in (${S.militiaStrength()} wanted)`);
// a man of little Wisdom has no words that will move them
st.stats.wis = { level: 3, xp: 0 };
said.length = 0;
pick = (line, replies) => Math.max(0, replies.findIndex((r) => /make you/i.test(r)));
arc.act(post);
for (let i = 0; i < 400 && arc.state().parleying; i++) {
  step(1 / 30);
  await null;
}
await new Promise((resolve) => setTimeout(resolve, 20));
step(0.5);
want(heard(/Wisdom/) && S.taskState('bandits') !== 'done' && !foes.truced(), 'an unwise man’s parley did not end in a fight');
step(8);

// The truce. He walks away and comes back (they are whole again), and calls a parley only to turn
// the toll down: "Not today." The chief has stood by him for the whole of a slow talk; he is let
// go, and standing where he is he is not set upon — the truce ends when the chief is back at his fire.
const settle = () => new Promise((resolve) => setImmediate(resolve));
const steps = async (seconds, until = () => false) => {
  for (let t = 0; t < seconds && !until(); t += 1 / 30) {
    step(1 / 30);
    await settle();
  }
};
const away = async () => {
  player.hp = player.maxHp;
  put(0, 0, 1, 1);
  step(0.5);
  await settle();
};
const back = () => {
  atPost();
  step(1.0);
  return foes.alive('bandits').find((f) => f.kind === 'chief');
};
const off = (f) => Math.hypot(f.x - player.pos.x, f.z - player.pos.z);
await away();
want(foes.list.length === 0, `${foes.list.length} foes left abroad with him back in the village`);
let chief = back();
want(foes.alive('bandits').length === 6 && !!chief, 'the camp was not whole again when he came back');
said.length = 0;
holding = true;
pick = (line, replies) => replies.indexOf('Not today.');
arc.act(post);
await steps(20, () => gate);
want(!!gate && arc.state().parleying && foes.truced(), 'the chief never came out to the parley');
const cameTo = off(chief);
await steps(25); // a slow reader: the world runs on behind the speech box
want(off(chief) < cameTo + 0.6, `the chief wandered ${off(chief).toFixed(1)} paces off in the middle of his own parley (he came to ${cameTo.toFixed(1)})`);
holding = false;
gate.resolve();
gate = null;
await steps(1);
want(heard(/Then walk on/) && foes.truced() && arc.state().walkingOn && !arc.state().parleying, `“Not today.”: truce ${foes.truced()}, ${JSON.stringify(arc.state())}`);
await steps(25); // he does not even walk on: he stands at the post
want(player.hp === player.maxHp, `told to walk on, he was struck where he stood (health ${player.hp} of ${player.maxHp})`);
want(!foes.truced() && !arc.state().walkingOn, 'the truce never ended after he was let go');
want(!heard(/Take him/) && foes.alive('bandits').every((f) => !f.mark), 'let go, he was set upon all the same');
want(Math.hypot(chief.x - camp.x, chief.z - camp.z) < 6, `the chief did not go back to his fire (${Math.hypot(chief.x - camp.x, chief.z - camp.z).toFixed(1)} from it)`);
console.log('the parley: the chief held for the talk, “Not today.” lets him walk on unharmed');

// ...and he does as he is told and walks back the way he came, the militia at his back: the truce holds
// till none of them is in sight of the band — nobody falls on the chief as he goes back to his fire, and
// nothing is won or lost for it
{
  await away();
  chief = back();
  said.length = 0;
  coins = st.coins;
  const men = foes.alive('militia', 'ally');
  arc.act(post);
  await steps(20, () => arc.state().walkingOn);
  const told = arc.state().walkingOn && foes.truced();
  player.walkRoute([CONFIG.arc.bandits.at - 24, CONFIG.arc.bandits.at - 62].map((d) => ({ x: ROAD.at(d).x, z: ROAD.at(d).z })), () => {});
  let fought = null;
  await steps(40, () => {
    fought ??= [...foes.alive('bandits'), ...foes.alive('militia', 'ally')].find((f) => f.mark)?.kind ?? null;
    return false;
  });
  player.route = null;
  const home = Math.hypot(chief.x - camp.x, chief.z - camp.z);
  want(told && men.length === S.militiaStrength() && fought === null && !heard(/Take him/), `“Not today.”, and he walked back the way he came with ${men.length} of the militia: ${fought ? `a ${fought} fell on the other side` : 'no fight'}, said ${said.slice(-2).join(' / ')}`);
  want(S.taskState('bandits') === 'taken' && st.coins === coins && men.every((m) => m.hp === m.max) && chief.hp === chief.max && home < 6 && !foes.truced() && !arc.state().walkingOn, `…and after: the work ${S.taskState('bandits')}, ${st.coins - coins} coins, the militia ${men.map((m) => m.hp).join('/')}, the chief ${chief.hp}/${chief.max} ${home.toFixed(1)} from his fire, truce ${foes.truced()}`);
  console.log('  …and walking back with the militia at his back, nobody falls on anybody');
}

// ...but a man who was let go and follows the chief into his camp has outstayed it
await away();
chief = back();
said.length = 0;
arc.act(post);
await steps(20, () => arc.state().walkingOn);
want(arc.state().walkingOn, 'the second parley was not turned down');
put(camp.x + 5, camp.z, camp.x, camp.z);
await steps(14, () => !foes.truced());
want(heard(/You were told to walk on/) && !foes.truced(), 'a man who stayed among them under a truce was never set upon');
console.log('  …and outstaying it ends it');

// A blow under the truce (a snare laid before, a springald still loosing) ends the talk at once —
await away();
st.stats.wis = { level: CONFIG.arc.bandits.wits, xp: 0 };
chief = back();
said.length = 0;
holding = true;
pick = () => 0; // (a wise man, saying everything that would have sent them off)
coins = st.coins;
leftTalks = 0;
arc.act(post);
await steps(20, () => gate);
foes.hit(foes.alive('bandits').find((f) => f.kind === 'bandit'), 1, player.pos.x, player.pos.z);
await steps(0.5);
want(leftTalks === 1 && !gate && !arc.state().parleying && !foes.truced() && heard(/Steel is drawn under a truce/), `a blow under the truce: the talk left ${leftTalks} times, ${JSON.stringify(arc.state())}`);
// — and a talk that could not be called off wins nothing by its last word
await away();
chief = back();
said.length = 0;
deaf = true;
arc.act(post);
await steps(20, () => gate);
foes.hit(foes.alive('bandits').find((f) => f.kind === 'bandit'), 1, player.pos.x, player.pos.z);
holding = false;
gate.resolve();
gate = null;
await steps(1);
deaf = false;
want(heard(/We are leaving/) && S.taskState('bandits') === 'taken' && st.coins === coins, `the word of a broken parley was honoured: ${S.taskState('bandits')}, ${st.coins - coins} coins`);
console.log('  …and a blow under the truce ends the talk, with nothing won by it');

// he walks away; they are whole when he comes back, and now he has the words
await away();
want(foes.list.length === 0, `${foes.list.length} foes left abroad with him back in the village`);
st.stats.wis = { level: CONFIG.arc.bandits.wits, xp: 0 };
atPost();
step(1.0);
want(foes.alive('bandits').length === 6, 'the camp was not whole again when he came back');
said.length = 0;
pick = () => 0;
coins = st.coins;
arc.act(post);
for (let i = 0; i < 600 && S.taskState('bandits') !== 'done'; i++) {
  step(1 / 30);
  await null;
}
await new Promise((resolve) => setTimeout(resolve, 20));
step(7);
want(S.taskState('bandits') === 'done' && st.arc.bandits.how === 'wits', `the bandits after the parley: ${S.taskState('bandits')} ${JSON.stringify(st.arc.bandits)}`);
want(st.coins - coins === CONFIG.arc.bandits.pay, `the bandits paid ${st.coins - coins} (${CONFIG.arc.bandits.pay} wanted)`);
want(foes.alive('bandits').length === 0 && !foes.truced(), 'bandits (or their truce) left on the road after the parley');
console.log(`the bandits: talked off the road, +${st.coins - coins} coins`);

// An answer given stands. The talk is left (Esc) under the chief's LAST line each way: a threat is
// still a fight, a toll turned down still lets him go, and a word given still sends them off — paid
// once. (The work is put back in hand on a copy of the save.)
{
  const kept = JSON.stringify(st);
  const again = async (wis) => {
    arc.reset();
    await away();
    st.arc = { ...st.arc, bandits: { taken: '2026-06-01' } };
    st.stats.wis = { level: wis, xp: 0 };
    S.commit('arc');
    chief = back();
    said.length = 0;
    coins = st.coins;
    return foes.alive('bandits').length;
  };
  const talkOut = async () => {
    arc.act(post);
    for (let i = 0; i < 700 && (arc.state().parleying || leaveAt); i++) {
      step(1 / 30);
      await settle();
    }
    await steps(0.5);
  };
  // the threat
  let men = await again(3);
  pick = (line, replies) => Math.max(0, replies.findIndex((r) => /make you/i.test(r)));
  leaveAt = /keep your boots|buried better/;
  await talkOut();
  want(men === 6 && leaveAt === null && !foes.truced() && !arc.state().walkingOn && heard(/Take him/) && S.taskState('bandits') === 'taken', `a threat, the talk left under its answer: truce ${foes.truced()}, ${JSON.stringify(arc.state())}, said ${said.slice(-2).join(' / ')}`);
  // the toll turned down
  men = await again(3);
  pick = (line, replies) => replies.indexOf('Not today.');
  leaveAt = /Then walk on/;
  await talkOut();
  want(men === 6 && leaveAt === null && foes.truced() && arc.state().walkingOn && player.hp === player.maxHp && !heard(/Take him/), `“Not today.”, the talk left under its answer: truce ${foes.truced()}, ${JSON.stringify(arc.state())}`);
  // the word given
  men = await again(CONFIG.arc.bandits.wits);
  pick = () => 0;
  leaveAt = /Then keep it/;
  await talkOut();
  await steps(7);
  want(men === 6 && leaveAt === null && S.taskState('bandits') === 'done' && st.arc.bandits.how === 'wits' && st.coins - coins === CONFIG.arc.bandits.pay, `his word given, the talk left under the chief's answer: the work ${S.taskState('bandits')} ${JSON.stringify(st.arc.bandits)}, ${st.coins - coins} coins`);
  want(foes.alive('bandits').length === 0 && !foes.truced() && player.hp === player.maxHp, `…and ${foes.alive('bandits').length} of them still on the road, truce ${foes.truced()}, health ${player.hp}`);
  console.log('  …and an answer given stands, though the chief’s last line is not heard out (a threat, a toll turned down, his word)');
  arc.reset();
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

// ---------- and what it all paid ----------
// (virtue levels were SET above, for the gates; what is checked is that no rule of the game added a point)
const deeds = st.history.filter((h) => h.type === 'chapter').map((h) => h.questText);
want(deeds.length === 4, `${deeds.length} chapter deeds written (4 wanted: the militia and the three pieces of work)`);
want(st.history.every((h) => h.type !== 'chapter' || h.statTrained == null), 'a chapter deed names a virtue trained');
for (const k of ['ath', 'int', 'inf']) want(st.stats[k].xp === JSON.parse(xp0)[k].xp, `${k} gained XP from the Ascension`);
want(st.stats.wis.xp === 0, 'Wisdom gained XP from the Ascension');
console.log(`the deed list: ${deeds.join(' · ')}`);

// ---------- Sir Warin's work, as arc.js writes it: every line within the speech box ----------
// (warin.node.mjs walks his talk with a stand-in for the work. These are the REAL words — what he
// offers, what he reminds, his counsel, what each reply answers — over every state the save can be
// in: each piece closed, open, in hand and done; a man wise enough for the other way and not; the
// militia out of reach, one neighbor short, within reach and raised.)
{
  const kept = JSON.stringify(st);
  const restore = () => {
    for (const k of Object.keys(st)) delete st[k];
    Object.assign(st, JSON.parse(kept));
  };
  const folk = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`neighbor${i}`, { met: '2026-01-01' }]));
  const DONE = { taken: '2026-01-01', done: '2026-01-02', how: 'arms' };
  const TAKEN = { taken: '2026-01-01' };
  const ARCS = [{}, { wolves: TAKEN }, { wolves: DONE }, { wolves: DONE, boar: TAKEN }, { wolves: DONE, boar: DONE }, { wolves: DONE, boar: DONE, bandits: TAKEN }, { wolves: DONE, boar: DONE, bandits: DONE }];
  const heard = new Set();
  let longest = '';
  let states = 0;
  const measure = (text, what) => {
    if (heard.has(text)) return; // (each line is weighed once, in the first state that says it)
    heard.add(text);
    if (text.length > longest.length) longest = text;
    want(text.length <= 118, `a line of ${text.length} letters in Sir Warin's work (${what}): ${text}`);
    want(!/undefined|NaN|\[object|\$\{/.test(text), `a hole in Sir Warin's work (${what}): ${text}`);
  };
  const near = CONFIG.arc.militia.friends;
  for (const rank of ['Peasant', 'Squire', 'Knight', 'Lord', 'King']) {
    for (const wis of [1, CONFIG.arc.wolves.wits, CONFIG.arc.boar.wits, CONFIG.arc.bandits.wits]) {
      for (const known of [0, near - 1, near]) {
        for (const raised of [false, true]) {
          for (const done of ARCS) {
            const set = () => {
              restore();
              st.rank = rank;
              st.stats.wis.level = wis;
              st.folk = folk(known);
              st.arc = { ...JSON.parse(JSON.stringify(done)), ...(raised ? { militia: { raised: '2026-01-01' } } : {}) };
            };
            const what = `a ${rank}, Wisdom ${wis}, ${known} neighbors known${raised ? ', the militia raised' : ''}, ${JSON.stringify(done)}`;
            set();
            states += 1;
            const job = arc.work();
            for (const line of job.lines) measure(line, what);
            for (let i = 0; i < (job.replies?.length ?? 0); i++) {
              set(); // (a reply may take the work or raise the militia: each is answered from the same state)
              const reply = arc.work().replies[i];
              want(reply.label.length <= 60, `a reply of ${reply.label.length} letters in Sir Warin's work: ${reply.label}`);
              const after = reply.run?.();
              for (const line of after?.lines ?? []) measure(line, `${what}, after “${reply.label}”`);
              if (after?.aside) want(after.aside.length <= 118 && !/undefined/.test(after.aside), `an aside in Sir Warin's work: ${after.aside}`);
            }
          }
        }
      }
    }
  }
  restore();
  const told = [...heard].join(' ');
  want(told.includes(`${P.inWords(CONFIG.arc.wolves.pack).replace(/^./, (c) => c.toUpperCase())}, and a big gray one`), 'the wolves he tells of are not the number that is stood up (CONFIG.arc.wolves.pack)');
  want(told.includes(`${P.inWords(CONFIG.arc.bandits.band).replace(/^./, (c) => c.toUpperCase())}, and the man who leads them`), 'the bandits he tells of are not the number that is stood up (CONFIG.arc.bandits.band)');
  console.log(`Sir Warin's work: ${heard.size} different lines over ${states} states of the save, the longest ${longest.length} letters`);
}

// ---------- "Break the chief and the rest will lose heart": Sir Warin's counsel is kept ----------
// (the work put back in hand on a copy of the save; an ordinary bandit killed changes nothing, the
// chief killed sends the rest running and ends it by arms, for the same pay)
{
  const kept = JSON.stringify(st);
  arc.reset();
  st.rank = 'Lord';
  st.arc = { ...st.arc, bandits: { taken: '2026-06-01' } };
  S.commit('arc');
  const camp = arc.sites.bandits;
  put(camp.x - 9, camp.z, camp.x, camp.z);
  player.hp = player.maxHp;
  said.length = 0;
  for (let i = 0; i < 20 && foes.alive('bandits').length === 0; i++) step(1 / 30);
  const band = () => foes.alive('bandits');
  const mark = (f) => foes.targets().find((t) => t.foe === f);
  const whole = band().length;
  want(whole === CONFIG.arc.bandits.band + 1 && band().some((f) => f.kind === 'chief'), `the camp, mustered again: ${band().map((f) => f.kind).join(', ')}`);
  const man = band().find((f) => f.kind === 'bandit');
  mark(man)?.hit(man.hp + 50, player.pos.x, player.pos.z, {});
  step(0.4);
  want(band().length === whole - 1 && S.taskState('bandits') === 'taken' && band().every((f) => !(f.fear > 0)), `one bandit down: ${band().length} left, the work ${S.taskState('bandits')}, ${band().filter((f) => f.fear > 0).length} running`);
  const chief = band().find((f) => f.kind === 'chief');
  const before = st.coins;
  player.hp = player.maxHp;
  mark(chief)?.hit(chief.hp + 50, player.pos.x, player.pos.z, {});
  step(0.2);
  const running = band();
  want(S.taskState('bandits') === 'done' && st.arc.bandits.how === 'arms', `the chief down: the work is ${S.taskState('bandits')} (${JSON.stringify(st.arc.bandits)})`);
  want(running.length === whole - 2 && running.every((f) => f.fear > 0), `the chief down: ${running.length} left on their feet, ${running.filter((f) => f.fear > 0).length} of them running`);
  want(st.coins - before === CONFIG.arc.bandits.pay, `the camp broken paid ${st.coins - before} (${CONFIG.arc.bandits.pay} wanted)`);
  want(said.some((line) => /is down, and the heart goes out of the rest/.test(line)), `nothing was said of the rout: ${said.join(' / ')}`);
  const hp = player.hp;
  for (let i = 0; i < 240; i++) step(1 / 30);
  want(foes.alive('bandits').length === 0 && foes.list.every((f) => f.band !== 'bandits' || f.hp <= 0), `eight seconds on, ${foes.alive('bandits').length} of the band are still about the camp`);
  want(player.hp === hp, `a routed band still drew blood (${hp} → ${player.hp})`);
  console.log(`the chief broken first: the ${running.length} left on their feet ran, the camp broken by arms, +${st.coins - before} coins`);
  arc.reset();
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, JSON.parse(kept));
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: every art cast and landed, the three pieces of work ended by wits, coin paid and no XP');
process.exit(0);
