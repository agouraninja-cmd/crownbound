// The Five Virtues (2026-12-14), proved in plain node (a dev tool, not the game):
//   node scripts/bench/virtues.node.mjs
// The wizard's twelve spells and the bare hand's rule, the DRAGIC's arts (Influence) and the MERIC's
// (Mindfulness), carried out in the whole village world as the glue puts it together — the world, the five
// masters' places, the real player, the real foes, the real arts — and stepped by hand:
//   · THE RULES — five virtues and five paths; twelve, eleven and six arts; every XP he has ever earned
//     (totalXp); the meric's coat the best and his health the most; a newcomer a Peasant, the ranks a level higher;
//   · THE HAND — any spell from a bare hand at any rank, at CONFIG.paths.hands' share of its power and of its
//     wait; through the wand, the book and the staff as before;
//   · THE DRAGIC — the Shadow Step's reach by Influence (none at 1), a wall, the land's edge, and at its last
//     reach a place chosen; the Hush (noticed only from near; a blow ends it); a mind read and spoken into (and
//     none there: refused); stones thrown by thought; False Selves hunted and popped; the Aura Blast felling
//     only minds under four fifths of his XP, for ten seconds; Dominion (a mind under half: it fights for him,
//     is still one of its band, and is its own again after; a stronger one throws him out and knows who tried);
//     Shape Shift (its kind let him pass until he strikes; F bites; no arts in it; its key ends it); Flight (out
//     of every reach; only what may be begun in the air; its key lands him); the Body Switch (its legs and teeth
//     his, his own body let be; its fellows turn on the body; each back in its own after — or thrown back as it dies);
//   · THE MERIC — Mending (himself and those beside him); Binding Vines (held fast, and the vines lie while they
//     hold); Absorb at Elder Oswin's grove — water, fire, wood and lightning each taken in, what each gives while it
//     is held, let out by the same key, and nothing to take refused; fire of his own laying taken up off the
//     ground; the Thorn Spear (a wound to a free foe, death to one held fast, never outright to a great one);
//     the Living Grove (he is mended in it, foes slowed); the Wrath of the Wood;
//   · GIVEN BACK — after a reset nothing of it is left on him, in the air or in the scene.
// Exits 1 on any fault. Run it after touching src/state/paths.js's dragic or meric rows, src/combat/arts.js,
// foes.js, artFx.js, the player's swift/aloft/unseen, or CONFIG.paths.hands / CONFIG.minds.
import './ascent-dom.mjs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, walkGap, masterGap } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, rankForTotalLevels, pathOfMaster } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { createFoes } = await import('../../src/combat/foes.js');
const { createMasters } = await import('../../src/ascent/mentors.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const near = (a, b, tol = 0.02) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
const f2 = (n) => (Number.isFinite(n) ? n.toFixed(2) : String(n));
const section = (name) => console.log(`— ${name}`);

// ---------- the world, as ascent.js puts it together ----------
S.loadState();
const st = S.getState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const insides = createInsides(terrainHeight);
const groundAt = (x, z, fromY) => insides.groundAt(x, z, fromY);
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.groundAt = groundAt;
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const fx = createArtFx(scene);
const sound = () => {};
const masters = createMasters({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx });
let camYaw = 0;
const struck = []; // [art id | 'swing', kind, damage, target]
const refused = [];
const said = []; // what an art found out: [what, ...]
const minded = []; // [how, mind]
let chooser = null; // (reach, go) → what the glue's chooser does: null = there is none
const died = [];
const foes = createFoes({
  scene,
  player,
  colliders: () => world.colliders,
  groundAt,
  hooks: { hurt: (amount, x, z) => player.takeDamage(amount, x, z), sound, struck: () => {}, died: (f) => died.push(f), noticed: () => {}, truceBroken: () => {}, fx },
});
const grove = masters.oswin.place;
const extra = [];
const people = []; // minds that are a person's (hooks.minds)
const arts = createArts({
  player,
  fx,
  foes,
  targets: () => [...masters.targets, ...foes.targets(), ...extra],
  colliders: () => world.colliders,
  groundAt,
  peaceAt: (x, y, z) => insides.peaceAt(x, y, z),
  roomAt: (x, y, z) => insides.roomAt(x, y, z),
  skyAt: (x, y, z, up) => insides.skyAt(x, y, z, up),
  camYaw: () => camYaw,
  hooks: {
    struck: (target, damage, art) => struck.push([art?.id ?? 'swing', target.kind ?? 'thing', damage, target]),
    used: () => {},
    blocked: (why, art, { key = null } = {}) => refused.push(`${art?.id ?? `key ${key}`}: ${why}`),
    sound,
    shake: () => {},
    tip: () => null,
    show: () => {},
    say: (...a) => said.push(a),
    minds: () => people,
    mind: (how, m) => minded.push([how, m]),
    elements: (x, z, y, range) => grove.elements.filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0)),
    choosePlace: (reach, go) => (chooser ? chooser(reach, go) : false),
    walkable: (x, z) => Math.min(walkGap(x, z), masterGap(x, z)) < 0,
  },
});
const DT = 1 / 30;
const step = (seconds, dt = DT) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, world.colliders);
    masters.update(dt, player);
    foes.update(dt);
    arts.update(dt);
  }
};
const put = (x, z, toX, toZ) => {
  player.respawn(x, z, Infinity);
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
const clear = () => {
  arts.reset();
  arts.readyAll();
  foes.clear();
  extra.length = people.length = 0;
  struck.length = refused.length = said.length = minded.length = died.length = 0;
  player.hp = player.maxHp;
};
// a man of a rank, with every virtue at a level and every art learned
const VIRTUES = Object.keys(S.STAT_NAMES);
function man({ rank = 'Lord', levels = {}, mentor = 'oswin', title = null, focus = null } = {}) {
  st.rank = rank;
  st.stats = Object.fromEntries(VIRTUES.map((k) => [k, { level: levels[k] ?? 10, xp: 0 }]));
  const learned = Object.fromEntries(P.allNumbered().map((a) => [a.id, '2026-06-01']));
  st.training = { mentor, since: '2026-06-01', title: title ?? pathOfMaster(mentor), learned, keys: [null, null, null, null, null, null] };
  if (focus) st.training.focus = focus;
  player.maxHp = CONFIG.player.maxHp * S.healthShare();
  player.hp = player.maxHp;
  player.armor = S.armorShare();
}
const art = (id) => P.artById(id);
const cast = (id) => arts.cast(art(id));
const dealt = (id) => struck.filter((s) => s[0] === id);

// open ground to work on: the middle of Elder Oswin's glade, and a line across it
const G = LAYOUT.masters.oswin.grove;
const gcos = Math.cos(G.turn);
const gsin = Math.sin(G.turn);
const spot = (lx, lz) => ({ x: G.x + lx * gcos + lz * gsin, z: G.z - lx * gsin + lz * gcos });
const A = spot(0, 2); // where he stands
const B = spot(0, 8); // …and what he looks at (down the glade, toward the way in)
const wolfAt = (lx, lz, opts = {}) => {
  const p = spot(lx, lz);
  return foes.spawn(opts.kind ?? 'wolf', p.x, p.z, { home: { x: p.x, z: p.z, r: 1 }, band: opts.band ?? 'pack', seed: opts.seed ?? 3 });
};
const still = (f) => {
  f.wait = 999; // (it does not set off on a prowl)
  return f;
};

// ====================================================================================================
section('the rules');
{
  want(VIRTUES.length === 5 && VIRTUES.includes('mnd') && S.STAT_NAMES.mnd === 'Mindfulness', `five virtues, Mindfulness among them: ${VIRTUES}`);
  want(P.PATH_ORDER.join() === 'sword,wizard,artificer,dragic,meric', `the five paths in their order: ${P.PATH_ORDER}`);
  want(P.PATHS.dragic.virtue === 'inf' && P.PATHS.meric.virtue === 'mnd' && P.PATHS.wizard.virtue === 'wis', 'the dragic grows from Influence, the meric from Mindfulness, the wizard from Wisdom');
  want(!Object.hasOwn(P.PATHS, 'sorcerer') && !P.ARTS.some((a) => a.path === 'sorcerer'), 'no path is the sorcerer’s any more');
  const counts = Object.fromEntries(P.PATH_ORDER.map((id) => [id, P.artsOf(id).length]));
  want(counts.sword === 6 && counts.wizard === 12 && counts.artificer === 6 && counts.dragic === 11 && counts.meric === 6, `arts a path: ${JSON.stringify(counts)}`);
  for (const id of ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest']) want(art(id)?.path === 'wizard', `${id} is the wizard’s now`);
  for (const id of P.PATH_ORDER) {
    const list = P.artsOf(id);
    want(list.every((a, i) => a.slot === i + 1), `${id}: its arts are numbered in their order`);
    want(list.every((a, i) => i === 0 || a.level >= list[i - 1].level), `${id}: each art is taught no sooner than the one before it`);
    want(list[0].level <= 2, `${id}: its first art is a beginner’s`);
  }
  want(MASTER_ORDER.join() === 'warin,idonea,gervase,basilia,oswin' && MASTER_ORDER.every((m, i) => pathOfMaster(m) === P.PATH_ORDER[i]), 'five masters, each his own kind, in the paths’ order');
  // every XP he has ever earned
  st.stats = Object.fromEntries(VIRTUES.map((k) => [k, { level: 1, xp: 0 }]));
  want(S.totalXp() === 0, `a newcomer has earned no XP: ${S.totalXp()}`);
  st.stats.inf = { level: 4, xp: 30 };
  want(S.totalXp() === 100 + 200 + 300 + 30, `Influence 4 and 30 XP on is 630 XP in all: ${S.totalXp()}`);
  // a newcomer's rank, and the ranks a level higher than they stood with four virtues
  want(rankForTotalLevels(5) === 'Peasant' && rankForTotalLevels(12) === 'Peasant' && rankForTotalLevels(13) === 'Squire' && rankForTotalLevels(70) === 'Lord' && rankForTotalLevels(71) === 'King', 'the ranks stand a level higher: Squire at 13, King at 71');
  // the meric's coat is the best, and his health the most
  const A2 = CONFIG.paths.armor;
  want([0, 1, 2].every((t) => P.PATH_ORDER.every((id) => id === 'meric' || A2.meric[t] > A2[id][t])), 'the meric’s outfit turns aside the most at every rank');
  man({ rank: 'Lord', title: 'meric' });
  want(near(S.armorShare(), A2.meric[2]) && S.healthShare() === CONFIG.paths.health.meric && S.healthShare() > 1, `a Lord meric: ${S.armorShare()} of a blow turned, ${S.healthShare()} of a man’s health`);
  man({ rank: 'Lord', title: 'sword', mentor: 'warin' });
  want(S.healthShare() === 1, 'no other title has more than a man’s health');
}

// ====================================================================================================
section('the hand');
{
  const pell = masters.targets.find((t) => t.master === 'oswin');
  const from = spot(0, 0);
  const tryCast = (id, focus) => {
    clear();
    man({ rank: 'Squire', levels: { wis: 8 }, mentor: 'idonea', title: 'wizard', focus });
    put(pell.x - (pell.x - from.x) * 0.0 - 4 * Math.sin(Math.atan2(pell.x - from.x, pell.z - from.z)), pell.z - 4 * Math.cos(Math.atan2(pell.x - from.x, pell.z - from.z)), pell.x, pell.z);
    const ok = cast(id);
    const wait = arts.state().cooling[id] ?? 0;
    step(1.6);
    return { ok, wait, damage: dealt(id).reduce((a, s) => a + s[2], 0), refusals: [...refused] };
  };
  const bare = tryCast('firebolt', null);
  const wand = tryCast('firebolt', 'wand');
  const staff = tryCast('firebolt', 'staff');
  const H = CONFIG.paths.hands;
  want(bare.ok && bare.damage > 0, `a Squire's bare hand throws a Firebolt: ${JSON.stringify(bare.refusals)}`);
  want(near(bare.damage / staff.damage, H.power / P.FOCI.staff.power, 0.03), `bare-handed it lands at ${H.power} of its power (the staff's ${P.FOCI.staff.power}): ${f2(bare.damage)} against ${f2(staff.damage)}`);
  want(near(bare.wait, art('firebolt').cooldown * H.cooldown, 0.03) && near(wand.wait, art('firebolt').cooldown * P.FOCI.wand.cooldown, 0.03), `…and is ready again in ${H.cooldown} of its wait: ${f2(bare.wait)} (the wand's ${f2(wand.wait)})`);
  want(H.power < 1 && H.cooldown < 1, 'a bare hand is weaker, and sooner ready again');
  for (const id of ['fireball', 'chain', 'starfall', 'tempest']) {
    const r = tryCast(id, null);
    want(r.ok && !r.refusals.length, `${id} may be thrown from a Squire's bare hand: ${JSON.stringify(r.refusals)}`);
  }
}

// ====================================================================================================
section('the dragic: the Shadow Step');
{
  const stepFrom = (level, { crouch = false } = {}) => {
    clear();
    man({ levels: { inf: level }, mentor: 'basilia' });
    put(A.x - (B.x - A.x) * 1.2, A.z - (B.z - A.z) * 1.2, B.x, B.z);
    const was = { x: player.pos.x, z: player.pos.z };
    player.crouching = crouch;
    const ok = cast('shadowstep');
    step(0.8);
    return { ok, moved: Math.hypot(player.pos.x - was.x, player.pos.z - was.z), refusals: [...refused] };
  };
  const one = stepFrom(1);
  want(!one.ok && one.refusals.includes('shadowstep: weak') && one.moved < 0.01, `at Influence 1 he cannot step at all: ${JSON.stringify(one)}`);
  const two = stepFrom(2);
  const row = art('shadowstep').does[0];
  want(two.ok && near(two.moved, row.dist, 0.04), `at Influence ${row.from} he steps ${row.dist} paces: ${f2(two.moved)}`);
  const three = stepFrom(3);
  want(near(three.moved, row.dist + row.more, 0.04), `each level after carries him ${row.more} more: ${f2(three.moved)}`);
  // A long step under open sky is not stopped by what stands between: he comes back at the FARTHEST spot within
  // his reach where a man may stand out of doors — on walkable land, in no solid thing, in no room.
  const solidThere = () => world.colliders.some((c) => (c.halfX !== undefined
    ? Math.abs((player.pos.x - c.x) * c.cos - (player.pos.z - c.z) * c.sin) < c.halfX && Math.abs((player.pos.x - c.x) * c.sin + (player.pos.z - c.z) * c.cos) < c.halfZ
    : Math.hypot(player.pos.x - c.x, player.pos.z - c.z) < (c.r ?? 0)));
  const landsWell = () => Math.min(walkGap(player.pos.x, player.pos.z), masterGap(player.pos.x, player.pos.z)) < 0.5 && !solidThere() && !insides.roomAt(player.pos.x, player.pos.y, player.pos.z);
  const far = stepFrom(19);
  const reach19 = row.dist + row.more * 17;
  want(far.ok && far.moved <= reach19 + 0.05 && far.moved > row.dist && landsWell(), `a long step lands where a man may stand under the sky, within his reach: ${f2(far.moved)} of ${reach19}, at (${f2(player.pos.x)}, ${f2(player.pos.z)})`);
  // …a thing stood square in his way does not stop him (the Storm Step it would): he is past it, at his whole reach
  {
    clear();
    man({ levels: { inf: 3 }, mentor: 'basilia' });
    put(A.x - (B.x - A.x) * 1.2, A.z - (B.z - A.z) * 1.2, B.x, B.z);
    const from = { x: player.pos.x, z: player.pos.z };
    const yaw = player.facing; // (the way he looks: the way he steps)
    const post = { x: from.x + Math.sin(yaw) * 4, z: from.z + Math.cos(yaw) * 4, r: 0.6 };
    world.colliders.push(post);
    cast('shadowstep');
    step(0.8);
    const moved = Math.hypot(player.pos.x - from.x, player.pos.z - from.z);
    world.colliders.splice(world.colliders.indexOf(post), 1);
    want(near(moved, row.dist + row.more, 0.04), `a post four paces ahead does not stop the Shadow Step: ${f2(moved)} of ${row.dist + row.more}`);
  }
  // …and a spot he may not stand on is passed over, never landed on: with the whole of his reach's far end taken
  // by a thing too wide to stand in, he lands short of it — the farthest free spot — not inside it
  {
    clear();
    man({ levels: { inf: 3 }, mentor: 'basilia' });
    put(A.x - (B.x - A.x) * 1.2, A.z - (B.z - A.z) * 1.2, B.x, B.z);
    const from = { x: player.pos.x, z: player.pos.z };
    const yaw = player.facing; // (the way he looks: the way he steps)
    const reach = row.dist + row.more;
    const rock = { x: from.x + Math.sin(yaw) * reach, z: from.z + Math.cos(yaw) * reach, r: 3 };
    world.colliders.push(rock);
    cast('shadowstep');
    step(0.8);
    const moved = Math.hypot(player.pos.x - from.x, player.pos.z - from.z);
    const clearOf = Math.hypot(player.pos.x - rock.x, player.pos.z - rock.z);
    world.colliders.splice(world.colliders.indexOf(rock), 1);
    want(moved > reach - 3 - 1.2 && moved < reach - 3 + 0.05 && clearOf >= 3, `a rock at the end of his reach: he lands before it (${f2(moved)} of ${reach}, ${f2(clearOf)} from its middle)`);
  }
  // …into a room he never steps: stood before Dame Idonea's house, looking through its wall, he is still out of doors
  {
    clear();
    man({ levels: { inf: 12 }, mentor: 'basilia' });
    const room = insides.rooms.find((r) => (r.minY ?? -Infinity) < 1.5);
    want(!!room, 'there is a room on the ground to step at');
    if (room) {
      const cx = (room.minX + room.maxX) / 2;
      const cz = (room.minZ + room.maxZ) / 2;
      // from the walkable ground nearest the room, on the line through its middle
      let from = null;
      for (let d = 4; d < 40 && !from; d += 0.5) {
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const x = cx + dx * ((room.maxX - room.minX) / 2 + d);
          const z = cz + dz * ((room.maxZ - room.minZ) / 2 + d);
          if (Math.min(walkGap(x, z), masterGap(x, z)) < -0.5 && !insides.roomAt(x, groundAt(x, z), z)) {
            from = { x, z };
            break;
          }
        }
      }
      want(!!from, `there is open ground before the room ${room.id}`);
      if (from) {
        put(from.x, from.z, cx, cz);
        want(!insides.roomAt(player.pos.x, player.pos.y, player.pos.z), 'he begins out of doors');
        cast('shadowstep');
        step(0.8);
        want(!insides.roomAt(player.pos.x, player.pos.y, player.pos.z) && landsWell(), `stepped at the room ${room.id} through its wall, he is still out of doors: at (${f2(player.pos.x)}, ${f2(player.pos.y)}, ${f2(player.pos.z)})`);
      }
    }
  }
  // at its last reach, crouched: the place he chooses
  let asked = 0;
  const home = { x: LAYOUT.playerSpawn.x, z: LAYOUT.playerSpawn.z, y: groundAt(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z, 50) };
  chooser = (reach, go) => {
    asked += 1;
    go(home);
    return true;
  };
  const any = stepFrom(row.anywhere, { crouch: true });
  want(any.ok && asked === 1 && Math.hypot(player.pos.x - home.x, player.pos.z - home.z) < 0.6, `at Influence ${row.anywhere}, crouched, he steps to a place he has stood in (asked ${asked}): at (${f2(player.pos.x)}, ${f2(player.pos.z)})`);
  asked = 0;
  const below = stepFrom(row.anywhere - 1, { crouch: true });
  want(asked === 0 && below.moved > 5, `a level short of it he is asked nothing, and steps ahead: ${f2(below.moved)}`);
  chooser = () => false; // (nowhere he has been: there is nothing to ask)
  const none = stepFrom(row.anywhere, { crouch: true });
  want(none.moved > 5, `with nowhere to choose he steps ahead: ${f2(none.moved)}`);
  chooser = null;
}

// ====================================================================================================
section('the dragic: the Hush, and minds');
{
  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  const C = CONFIG.foes.wolf;
  const hear = art('hush').does[0].hear;
  put(A.x, A.z, B.x, B.z);
  want(cast('hush'), `the Hush is cast: ${refused}`);
  step(0.8);
  const w = still(wolfAt(0, 2 + C.notice * 0.6)); // well within a wolf's notice
  step(1.2);
  want(w.mark === null && player.hushed === hear && player.silent, `hushed, a wolf at ${f2(C.notice * 0.6)} paces does not notice him (mark ${w.mark})`);
  // …but one he all but touches does
  const p = spot(0, 2 + C.notice * hear * 0.6);
  w.x = p.x;
  w.z = p.z;
  step(0.3);
  want(w.mark === 'player', 'from within the share of its notice it keeps, it does notice him');
  // a blow ends the hush
  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const near1 = still(wolfAt(0, 3.2));
  near1.sleep = 30; // (it lies still to be struck)
  cast('hush');
  step(1);
  arts.swing();
  step(0.1);
  want(player.hushed === 0 && !player.silent && said.some((s) => s[0] === 'heard'), `a blow ends the hush: hushed ${player.hushed}, said ${JSON.stringify(said.map((s) => s[0]))}`);

  // a mind read and spoken into
  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  want(!cast('readmind') && refused.includes('readmind: nomind'), `with no mind before him Read Mind is refused: ${refused}`);
  const seen = still(wolfAt(0, 9));
  seen.sleep = 30;
  want(cast('readmind'), 'a wolf before him: Read Mind is cast');
  step(0.8);
  want(minded.length === 1 && minded[0][0] === 'read' && minded[0][1].foe === seen && typeof minded[0][1].xp === 'number', `the wolf's mind is read: ${minded.map((m) => m[0])}`);
  arts.readyAll();
  // a person's mind (a neighbor, a master): heard and spoken to
  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const q = spot(0, 20);
  people.push({ x: q.x, z: q.z, person: true, name: 'Mabel' });
  want(cast('mindspeech'), `a neighbor twenty paces off: Mind Speech is cast (${refused})`);
  step(0.8);
  want(minded.length === 1 && minded[0][0] === 'speak' && minded[0][1].name === 'Mabel', 'her mind is spoken into');
  // …never taken
  arts.readyAll();
  want(!cast('dominate') && refused.includes('dominate: nomind'), `a person's mind cannot be taken hold of: ${refused}`);
}

// ====================================================================================================
section('the dragic: the Unseen Hand, False Selves');
{
  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const w = still(wolfAt(0, 9, { kind: 'boar' })); // (something that will stand three stones)
  w.sleep = 30;
  want(cast('grasp'), 'the Unseen Hand is cast');
  step(2.5);
  const n = art('grasp').does[0].count;
  want(dealt('grasp').length === n && arts.state().bolts === 0, `${n} stones strike what he looks at, and none is left hanging: ${dealt('grasp').length} (bolts ${arts.state().bolts})`);

  clear();
  man({ levels: { inf: 12 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const D = art('doubles').does[0];
  const before = fx.root.children.length;
  want(cast('doubles'), 'False Selves is cast');
  step(2.2);
  const lures = foes.lures();
  want(lures.length === D.count && arts.lasts().doubles === D.count, `${D.count} false selves walk off: ${lures.length}`);
  want(lures.every((l) => Math.hypot(l.x - A.x, l.z - A.z) > 1.5), 'each has walked away from him');
  // a wolf nearer a false self than him goes for it — and its bite ends it
  const l0 = lures[0];
  const hunter = foes.spawn('wolf', l0.x + 1.6, l0.z, { home: { x: l0.x, z: l0.z, r: 1 }, band: 'pack' });
  step(0.4);
  want(hunter.mark === l0, `a wolf beside a false self hunts it: ${hunter.mark === 'player' ? 'him' : hunter.mark === l0 ? 'it' : hunter.mark}`);
  step(4);
  want(l0.hp <= 0 && foes.lures().length === D.count - 1, 'its bite ends the illusion');
  foes.clear();
  step(D.dur);
  want(foes.lures().length === 0 && arts.lasts().doubles === 0 && fx.root.children.length <= before, `in ${D.dur} seconds they are gone, and nothing of them is left in the scene (${fx.root.children.length} against ${before})`);
}

// ====================================================================================================
section('the dragic: the Aura Blast, Dominion');
{
  const blast = art('aura').does[0];
  clear();
  man({ levels: { inf: 9, ath: 6, wis: 6, int: 6, mnd: 6 }, mentor: 'basilia' });
  const mine = S.totalXp();
  put(A.x, A.z, B.x, B.z);
  const weak = [still(wolfAt(-2, 5)), still(wolfAt(2, 5))];
  const strong = still(wolfAt(0, 7, { kind: 'chief', band: 'camp' }));
  want(CONFIG.minds.wolf < mine * blast.under && CONFIG.minds.chief >= mine * blast.under, `the wolves are under ${blast.under} of his ${mine} XP, the chief is not`);
  step(0.3); // (they have seen him)
  want(cast('aura'), 'the Aura Blast is cast');
  step(0.6);
  want(weak.every((f) => f.sleep > blast.sleep - 1) && strong.sleep === 0, `the wolves drop senseless for ${blast.sleep} seconds, the chief stands: ${weak.map((f) => f2(f.sleep))}, ${strong.sleep}`);
  want(said.some((s) => s[0] === 'aura' && s[1] === 2 && s[2] === 1), `he is told two fell and one stood: ${JSON.stringify(said)}`);
  const lay = weak.map((f) => ({ x: f.x, z: f.z }));
  foes.remove(strong);
  step(blast.sleep - 1.5);
  want(weak.every((f, i) => f.sleep > 0 && f.mark === null && Math.hypot(f.x - lay[i].x, f.z - lay[i].z) < 0.3), 'senseless, they lie where they fell and hunt no one');
  step(2.5);
  want(weak.every((f) => f.sleep === 0), 'after ten seconds they wake');
  step(0.5);
  want(weak.some((f) => f.mark === 'player'), 'awake, they see him again');

  // Dominion
  const hold = art('dominate').does[0];
  clear();
  man({ levels: { inf: 11, ath: 5, wis: 5, int: 5, mnd: 5 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const mineNow = S.totalXp();
  const taken = still(wolfAt(0, 8));
  const other = still(wolfAt(3, 9));
  taken.sleep = other.sleep = 1.2; // (they stand a moment to be looked at)
  want(CONFIG.minds.wolf < mineNow * hold.under, 'a wolf is under half his XP');
  want(cast('dominate'), `Dominion is cast: ${refused}`);
  step(0.7);
  want(taken.side === 'ally' && taken.own === 'foe' && taken.charm > hold.dur - 1.5, `the wolf he looks at is his for ${hold.dur} seconds: side ${taken.side}, ${f2(taken.charm)}`);
  want(foes.alive('pack').length === 2 && foes.targets().length === 1, 'it is still one of its band — and no target of his');
  step(3);
  want(other.mark === taken || taken.mark === other, 'it fights its fellow, or its fellow it');
  step(hold.dur);
  want(taken.hp <= 0 || (taken.side === 'foe' && taken.charm === 0), 'when it is over its mind is its own again');
  // a mind too strong throws him out — and knows who tried
  clear();
  man({ levels: { inf: 11, ath: 2, wis: 2, int: 2, mnd: 2 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const boar = still(wolfAt(0, 9, { kind: 'boar', band: 'boar' }));
  want(CONFIG.minds.boar >= S.totalXp() * hold.under, 'the great boar is not under half his XP');
  cast('dominate');
  step(0.7);
  want(boar.side === 'foe' && boar.charm === 0 && said.some((s) => s[0] === 'resists') && boar.mark === 'player', `the boar throws him out, and comes for him: ${JSON.stringify(said.map((s) => s[0]))}, mark ${boar.mark}`);
}

// ====================================================================================================
section('the dragic: Shape Shift, Flight');
{
  const sh = art('shapeshift').does[0];
  clear();
  man({ levels: { inf: 14 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const before = fx.root.children.length;
  want(cast('shapeshift'), 'Shape Shift is cast');
  step(1);
  want(player.shaped && player.kin === 'wolf' && arts.lasts().shape?.kind === 'wolf' && player.swift > 1, `he wears a wolf's shape (kin ${player.kin}, swift ${player.swift})`);
  const w = still(wolfAt(0, 5));
  step(1.5);
  want(w.mark === null, 'a wolf three paces off takes him for one of its own');
  want(!cast('firebolt') && refused.includes('firebolt: shape'), `no arts in that shape: ${refused}`);
  // F is its bite — and a blow ends the disguise
  put(w.x - 0 * 1, w.z - 1.1 * 1, w.x, w.z);
  player.shaped = true; // (respawn is the bench's own way of setting him down: the shape is still on him)
  want(arts.attack() === true, 'F is taken by the shape');
  step(0.5);
  want(struck.some((s) => s[3].foe === w && s[2] > 0), `its bite lands: ${JSON.stringify(struck.map((s) => [s[0], f2(s[2])]))}`);
  step(0.3);
  want(player.kin === null && w.mark === 'player' && said.some((s) => s[0] === 'unmasked'), 'once he strikes, its kind know him for what he is');
  // its own key turns him back
  foes.clear();
  want(cast('shapeshift') && !player.shaped && arts.lasts().shape === null && player.swift === 1, 'the same key turns him back');
  want((arts.state().cooling.shapeshift ?? 0) > 1, 'its wait begins as it ends');
  want(fx.root.children.length <= before, 'the shape is given back to the scene');
  // it ends of itself
  clear();
  man({ levels: { inf: 14 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  cast('shapeshift');
  step(sh.dur + 1.5);
  want(!player.shaped && arts.lasts().shape === null, `after ${sh.dur} seconds he is himself again`);

  // Flight
  const fl = art('flight').does[0];
  clear();
  man({ levels: { inf: 16 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  want(cast('flight'), 'Flight is cast');
  step(3);
  const up = player.pos.y - groundAt(player.pos.x, player.pos.z, player.pos.y);
  want(player.airborne && player.aloft && near(up, fl.height, 0.08), `he hangs ${fl.height} paces over the ground: ${f2(up)}`);
  const hp = player.hp;
  player.takeDamage(5, A.x, A.z + 1);
  want(player.hp === hp, 'nothing reaches him up there');
  want(!cast('firebolt') && refused.includes('firebolt: aloft'), `no arts from the air: ${refused}`);
  want(arts.refusal(art('shadowstep')) === '', 'but a Shadow Step may be begun in it');
  want(cast('flight'), 'the same key sets him down');
  step(2.5);
  want(!player.airborne && !player.aloft && arts.lasts().flight === null, 'and he is on the ground again');
  clear();
  man({ levels: { inf: 16 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  cast('flight');
  step(fl.dur + 3);
  want(!player.airborne && !player.aloft, `after ${fl.dur} seconds he comes down of himself`);

  // only under open sky: a doorway is in no room, but its lintel is no sky (a stone laid over his head here, as
  // a door's is; the camera's own boxes say what stands over a man — insides.skyAt)
  clear();
  man({ levels: { inf: 16 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const floor = groundAt(A.x, A.z, player.pos.y);
  const lintel = { minX: A.x - 0.6, maxX: A.x + 0.6, minY: floor + 2.1, maxY: floor + 2.5, minZ: A.z - 0.4, maxZ: A.z + 0.4 };
  insides.addBoxes([lintel]);
  want(!insides.roomAt(A.x, floor, A.z) && !insides.skyAt(A.x, floor + 1.2, A.z, fl.height + 0.8), 'a stone over his head, and no room about him');
  refused.length = 0;
  want(!cast('flight') && refused.includes('flight: roof'), `under a lintel Flight is refused: ${refused}`);
  step(1);
  want(!player.airborne && !player.aloft && !(arts.state().cooling.flight > 0), 'he has not left the ground, and the art is not spent');
  // …and begun a few paces off, a man who flies in under it is set down
  put(A.x, A.z - 4, B.x, B.z);
  want(cast('flight'), `four paces from it, under the sky, it is cast: ${refused}`);
  step(3);
  want(player.airborne && !!player.aloft, 'and he hangs in the air');
  player.teleport(A.x, A.z, player.pos.y);
  step(2.5);
  want(!player.airborne && !player.aloft && arts.lasts().flight === null, 'carried in under the stone he is set down');
  insides.boxes.splice(insides.boxes.indexOf(lintel), 1);
  want(insides.skyAt(A.x, floor + 1.2, A.z, fl.height + 0.8), 'the stone taken away, the sky is open again');
}

// ====================================================================================================
section('the dragic: the Body Switch');
{
  const sw = art('bodyswitch').does[0];
  clear();
  man({ levels: { inf: 18 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const body = still(wolfAt(0, 9));
  const fellow = still(wolfAt(1.3, 9.6));
  body.sleep = fellow.sleep = 1.2;
  const home = { x: player.pos.x, z: player.pos.z };
  const where = { x: body.x, z: body.z };
  want(cast('bodyswitch'), `the Body Switch is cast: ${refused}`);
  step(0.9);
  want(body.worn && player.shaped && player.unseen && Math.hypot(player.pos.x - where.x, player.pos.z - where.z) < 0.8, `he is in the wolf's body, where it stood: worn ${body.worn}, at ${f2(Math.hypot(player.pos.x - where.x, player.pos.z - where.z))}`);
  want(foes.targets().every((t) => t.foe !== body), 'the body he wears is no target of his');
  step(1.5);
  want(fellow.mark === null, 'its fellow takes no notice of him');
  const hp = player.hp;
  player.takeDamage(4, 0, 0);
  want(player.hp === hp, 'and nothing bites him');
  // its teeth are his: its fellow turns on the body
  player.faceYaw(Math.atan2(fellow.x - player.pos.x, fellow.z - player.pos.z));
  arts.attack();
  step(0.5);
  want(struck.some((s) => s[3].foe === fellow) && fellow.mark === body, `its bite lands on its fellow, who turns on the body (mark ${fellow.mark === body ? 'the body' : fellow.mark})`);
  want(body.x === player.pos.x && body.z === player.pos.z, 'the body goes where he goes');
  // its own key: each back in its own
  want(cast('bodyswitch'), 'the same key brings him back');
  want(!body.worn && !player.shaped && !player.unseen && Math.hypot(player.pos.x - home.x, player.pos.z - home.z) < 0.6, `he is back in his own body, where he left it: ${f2(Math.hypot(player.pos.x - home.x, player.pos.z - home.z))}`);
  want(fellow.mark !== body, 'and nobody hunts the body for what he did in it');
  // the body dies under him: thrown back
  clear();
  man({ levels: { inf: 18 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const doomed = still(wolfAt(0, 9));
  doomed.sleep = 1.2;
  cast('bodyswitch');
  step(0.9);
  foes.hit(doomed, 999, 0, 0, { by: doomed });
  step(0.2);
  want(!player.shaped && !player.unseen && said.some((s) => s[0] === 'thrown') && Math.hypot(player.pos.x - A.x, player.pos.z - A.z) < 0.6, `the body killed under him, he is thrown back into his own: ${JSON.stringify(said.map((s) => s[0]))}`);
  // of itself, in time
  clear();
  man({ levels: { inf: 18 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const lent = still(wolfAt(0, 9));
  lent.sleep = 1.2;
  cast('bodyswitch');
  step(sw.dur + 1.5);
  want(!lent.worn && !player.shaped && arts.lasts().swap === null, `after ${sw.dur} seconds each is back in its own`);
}

// ====================================================================================================
section('the meric: Mending, Binding Vines');
{
  clear();
  man({ rank: 'Knight', levels: { mnd: 7 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const m = art('mend').does[0];
  const friend = foes.spawn('militia', A.x + 2, A.z, { side: 'ally', band: 'militia' });
  friend.hp = 10;
  player.hp = 4;
  want(cast('mend'), 'Mending is cast');
  step(1);
  const amount = m.amount * CONFIG.paths.rankPower.Knight * S.pathPower('meric');
  want(near(player.hp, Math.min(player.maxHp, 4 + amount), 0.03), `his wounds close by ${f2(amount)}: ${f2(player.hp)} of ${player.maxHp}`);
  want(near(friend.hp, Math.min(friend.max, 10 + amount), 0.03), `and a friend's beside him: ${f2(friend.hp)}`);

  clear();
  man({ levels: { mnd: 7 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const v = art('vines').does[0];
  const w = still(wolfAt(0, 9));
  w.sleep = 0.8;
  want(cast('vines'), 'Binding Vines is cast');
  step(1.6);
  want(w.root > v.burst.root - 1.6 && arts.state().lingers === 1, `the seeds land and the vines hold it fast: root ${f2(w.root)}, vines lying ${arts.state().lingers}`);
  const at = { x: w.x, z: w.z };
  step(2);
  want(Math.hypot(w.x - at.x, w.z - at.z) < 0.4 && w.target.held, 'held fast, it goes nowhere');
  step(v.burst.root);
  want(arts.state().lingers === 0, 'the vines are gone when they let go');
}

// ====================================================================================================
section('the meric: Absorb');
{
  const ab = art('absorb').does[0];
  const el = (kind) => grove.elements.find((e) => e.kind === kind);
  const beside = (e, d = 2.6) => {
    // (he stands a little way off it, toward the middle of the glade)
    const a = Math.atan2(G.x - e.x, G.z - e.z);
    put(e.x + Math.sin(a) * d, e.z + Math.cos(a) * d, e.x, e.z);
  };
  want(['wood', 'water', 'fire', 'lightning'].every(el), `Elder Oswin's grove has all four to learn on: ${grove.elements.map((e) => e.kind)}`);
  // nothing near: refused
  clear();
  man({ levels: { mnd: 8 }, mentor: 'oswin' });
  put(LAYOUT.playerSpawn.x + 30, LAYOUT.playerSpawn.z - 14, 0, 0);
  want(!cast('absorb') && refused.includes('absorb: nothing'), `with nothing near to take in, Absorb is refused: ${refused}`);

  const take = (kind) => {
    clear();
    man({ levels: { mnd: 8 }, mentor: 'oswin' });
    beside(el(kind));
    const ok = cast('absorb');
    step(1.2);
    return ok && arts.lasts().held?.kind === kind;
  };
  // water: his wounds close while he carries it; let out, a wave
  want(take('water'), 'the spring is taken in');
  player.hp = 5;
  step(4);
  want(player.hp > 5 + 3 * ab.elements.water.held.regen, `water in him mends him as he goes: ${f2(player.hp)}`);
  const w = still(wolfAt(0, 0));
  w.sleep = 5;
  put(w.x, w.z - 3, w.x, w.z);
  want(cast('absorb') === true, 'the same key lets it out');
  step(0.8);
  want(arts.lasts().held === null && dealt('absorb').some((s) => s[3].foe === w), 'and it strikes what stands before him');
  want((arts.state().cooling.absorb ?? 0) > 0, 'its wait begins as it is let out');
  // wood: bark on him
  want(take('wood'), 'the great oak is taken in');
  want(near(player.guard, ab.elements.wood.held.guard), `wood in him turns aside ${ab.elements.wood.held.guard} of a blow: ${player.guard}`);
  // fire: what comes near is scorched
  want(take('fire'), 'the fire is taken in');
  const burnt = still(wolfAt(0, 0));
  burnt.sleep = 9;
  put(burnt.x, burnt.z - 1.4, burnt.x, burnt.z);
  step(1.5);
  want(dealt('absorb').some((s) => s[3].foe === burnt && s[2] > 0), 'fire in him scorches a foe at his elbow');
  // lightning: quick
  want(take('lightning'), 'the storm in the struck oak is taken in');
  want(near(player.swift, ab.elements.lightning.held.swift), `lightning in him makes him quick: ${player.swift}`);
  // it slips away in time
  step(ab.dur + 1);
  want(arts.lasts().held === null && player.swift === 1 && said.some((s) => s[0] === 'faded'), 'held too long, it slips away');

  // fire of his own laying is taken up off the ground
  clear();
  man({ levels: { mnd: 8, int: 8 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  cast('firepot');
  step(2.2);
  want(arts.state().zones === 1, 'a fire pot leaves ground burning');
  const zs = arts.state().zones;
  put(B.x - (B.x - A.x) * 0.25, B.z - (B.z - A.z) * 0.25, B.x, B.z);
  want(cast('absorb'), `burning ground of his own is something to take in: ${refused}`);
  step(1.2);
  want(arts.lasts().held?.kind === 'fire' && arts.state().zones === zs - 1, 'the fire is in him, and off the ground');
}

// ====================================================================================================
section('the meric: the Thorn Spear, the Living Grove, the Wrath of the Wood');
{
  const th = art('thorn').does[0];
  clear();
  man({ rank: 'Squire', levels: { mnd: 8 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const free = still(wolfAt(0, 9, { kind: 'bandit', band: 'camp' }));
  free.sleep = 0; // on his feet
  free.stun = 2; // (a moment's daze: not held fast)
  want(cast('thorn'), 'the Thorn Spear is cast');
  step(0.8);
  const hit = dealt('thorn')[0];
  want(hit && free.hp > 0 && near(hit[2], th.dmg * CONFIG.paths.rankPower.Squire * S.pathPower('meric'), 0.03), `a free foe is wounded, not killed: ${f2(hit?.[2])} of its ${free.max}`);
  // held fast: run through
  clear();
  man({ rank: 'Squire', levels: { mnd: 8 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const held = still(wolfAt(0, 9, { kind: 'bandit', band: 'camp' }));
  held.root = 5;
  cast('thorn');
  step(0.8);
  want(held.hp <= 0 && died.includes(held), 'one held fast is run through and dies of it');
  // senseless counts as held; a great one is never killed outright
  clear();
  man({ rank: 'Squire', levels: { mnd: 8 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const great = still(wolfAt(0, 9, { kind: 'boar', band: 'boar' }));
  great.root = 5;
  cast('thorn');
  step(0.8);
  want(great.hp > 0 && great.hp < great.max, `the great boar, held fast, is only wounded: ${f2(great.hp)} of ${great.max}`);

  // the Living Grove
  const gr = art('grove').does[0];
  clear();
  man({ levels: { mnd: 12 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  player.hp = 6;
  const slowed = still(wolfAt(1.5, 3));
  want(cast('grove'), 'the Living Grove is cast');
  step(4);
  want(player.hp > 6 + 2 && slowed.slowK < 1, `he is mended in it (${f2(player.hp)}) and a foe wades through roots (${slowed.slowK})`);
  step(gr.dur);
  want(arts.state().zones === 0, 'and it is gone in its time');

  // the Wrath of the Wood
  const wr = art('wrath').does;
  clear();
  man({ levels: { mnd: 18 }, mentor: 'oswin' });
  put(A.x, A.z, B.x, B.z);
  const pack = [still(wolfAt(-3, 4)), still(wolfAt(3, 5)), still(wolfAt(0, 7))];
  const boar = still(wolfAt(-4, 0, { kind: 'chief', band: 'camp' }));
  want(cast('wrath'), 'the Wrath of the Wood is cast');
  step(0.7);
  want(pack.every((f) => f.root > 0) && boar.root > 0, 'vines hold every foe within its round');
  step(1.2);
  want(pack.every((f) => f.hp <= 0) && boar.hp > 0 && boar.hp < boar.max, `…and run each through: the common ones die, the great one is wounded (${pack.map((f) => f2(f.hp))}; ${f2(boar.hp)} of ${boar.max})`);
  void wr;
}

// ====================================================================================================
section('given back');
{
  clear();
  man({ levels: { inf: 18, mnd: 18, wis: 18 }, mentor: 'basilia' });
  put(A.x, A.z, B.x, B.z);
  const before = fx.root.children.length;
  const w = still(wolfAt(0, 9));
  w.sleep = 1;
  cast('doubles');
  step(1);
  cast('hush');
  step(1);
  cast('bodyswitch');
  step(1);
  arts.reset();
  const on = arts.lasts();
  const a = arts.state();
  want(!on.shape && !on.flight && !on.swap && !on.held && on.hush === 0 && on.doubles === 0, `a reset leaves nothing on him: ${JSON.stringify(on)}`);
  want(!player.shaped && !player.unseen && !player.aloft && player.swift === 1 && player.hushed === 0 && !player.silent && player.guard === 0, 'he is himself, seen, heard, and on his own feet');
  want(!w.worn && foes.lures().length === 0, 'the body is given back and the false selves are gone');
  want(a.bolts + a.zones + a.traps + a.turrets + a.stars + a.queue + a.lingers + a.doubles === 0, `nothing of his is in the air or on the ground: ${JSON.stringify(a)}`);
  foes.clear();
  step(1.2);
  want(fx.root.children.length <= before, `nothing is left in the scene (${fx.root.children.length} against ${before})`);
}

if (faults.length) {
  console.log(`\nNOT GOOD — ${faults.length} fault${faults.length === 1 ? '' : 's'}:`);
  for (const f of faults) console.log(`  · ${f}`);
  process.exit(1);
}
console.log('\nall good: five virtues, the hand, the dragic and the meric');
