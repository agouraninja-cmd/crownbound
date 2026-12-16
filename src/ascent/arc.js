import * as THREE from 'three';
import { CONFIG, masterWho } from '../state/config.js';
import { getState, taskState, takeTask, finishTask, militiaRaised, canRaiseMilitia, raiseMilitia, militiaStrength, knownFolk, heroName } from '../state/state.js';
import { rankStep, inWords } from '../state/paths.js';
import { ROAD, walkGap } from '../scene/realm.js';
import { mesh, bake, hull, tone, makeRng } from '../scene/meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, STONE, STONE_DARK, STRAW, LEATHER, IRON, ROPE } from '../scene/kit.js';
import { solidAt } from '../combat/bump.js';

// The Ascension's work (v5): the three things a squire's mentor has for a man who
// has risen — the wolves in the Brackenwood (a Squire's), the great boar in the open
// country (a Knight's), the bandits' camp short of Martia (a Lord's) — and
// the village militia, who will muster for a Knight enough of them know.
//
// Each is met out along the east road, at a place of its own (CONFIG.arc), and
// each can be ended TWO ways:
//   by arms   every one of them killed (the bandits with the militia at his back);
//   by wits   for a man with Wisdom enough — the wolves driven off by three watch
//             fires, the boar taken in an old wolf pit, the bandits talked off the road.
// Either way the bounty is the same, and it is coin and a line in the deed list:
// never XP, streak or stamina. Virtue is earned only by real deeds (the sacred rule).
//
// The foes exist only while their work is taken and he is near; walk away (or
// wake at home) and they are whole again when he comes back. Nothing here is
// saved but what state.js keeps (state.arc): a fire lit or a pit covered is this
// sitting's.

const TASKS = ['wolves', 'boar', 'bandits'];
const MUSTER = CONFIG.arc.muster; // they are there once he is this near their ground…
const DISMISS = CONFIG.arc.dismiss; // …and gone again (whole, next time) when he is this far off
const SHOWN = 170; // a site's scenery is not drawn beyond this
const CHIEF = 'Fulk';
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// where a site lies: `at` paces along the east road, `side` off its middle
function frameOf(id) {
  const A = CONFIG.arc[id];
  const a = ROAD.at(A.at);
  const s = Math.sign(A.side) || 1;
  const x = a.x + a.dz * A.side;
  const z = a.z - a.dx * A.side;
  return {
    x,
    z,
    // a spot `along` the road's way and `out` from the road, from the site's middle
    at: (along, out) => ({ x: x + a.dx * along + a.dz * s * out, z: z + a.dz * along - a.dx * s * out }),
    // the way the road runs there, as a turn (for things laid along it)
    yaw: Math.atan2(a.dx, a.dz),
  };
}

// What the narrator says as a bounty is paid: "+60 coins. Dame Idonea will want to hear of it." (`who`, the
// mentor who gave the work: none — a test world's work taken with no mentor — and the wood hears of it)
export const bountyLine = (payer, pay, who) => `${payer}: +${pay} coins. ${who ? `${who} will want to hear of it.` : 'The masters of the wood will hear of it.'}`;

// mentorWho(): the master who gave the work, as he is named ("Sir Warin") — the glue gives it, from his mentor
export function createArc({ scene, player, foes, fx, colliders, groundAt, hooks, mentorWho = () => masterWho('warin') }) {
  // hooks: toast(text, kind) · caption(text) · sound(name, vol) · talk(npc, script) → what the script returns
  //        act(anim, seconds) he stoops to a job of work · paid() the purse has changed
  //        free() the keys are his and he is on his feet · leaveTalk() the talk in hand is called off
  const root = new THREE.Group();
  root.name = 'ascent-sites';
  scene.add(root);
  const rng = makeRng(7719);
  const wisdom = () => getState().stats.wis.level;
  const wise = (id) => wisdom() >= CONFIG.arc[id].wits;

  // free ground near a wanted spot: clear of everything solid by `pad`, and well inside the walkable land
  function freeSpot(want, pad) {
    const ok = (x, z) => !solidAt(colliders(), x, z, pad) && walkGap(x, z) < -1.6;
    if (ok(want.x, want.z)) return want;
    for (let r = 1; r <= 6; r += 1) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + r;
        const x = want.x + Math.cos(a) * r;
        const z = want.z + Math.sin(a) * r;
        if (ok(x, z)) return { x, z };
      }
    }
    return want;
  }
  const solid = (x, z, r) => colliders().push({ x, z, r });

  // ---------- what stands at each place ----------

  const sites = {};
  for (const id of TASKS) {
    const f = frameOf(id);
    const group = new THREE.Group();
    group.name = `site-${id}`;
    root.add(group);
    sites[id] = { id, ...f, group, spawned: false, told: false };
  }

  // a thing set on the ground at a world spot, turned
  function place(group, parent, p, yaw = 0) {
    group.position.set(p.x, groundAt(p.x, p.z), p.z);
    group.rotation.y = yaw;
    parent.add(group);
    return group;
  }

  // -- the wolves' clearing: a ewe's bones, and three old watch fires round about --
  const fires = [];
  {
    const S = sites.wolves;
    const bones = new THREE.Group();
    for (let i = 0; i < 5; i++) bones.add(mesh(cyl(0.012, 0.016, 0.34, 4), 0xd8d0b8, { x: -0.25 + i * 0.12, y: 0.09, z: 0, rx: 0.5, rz: (i - 2) * 0.12, shadow: false }));
    bones.add(mesh(box(0.62, 0.03, 0.04), 0xcfc6ab, { y: 0.03, shadow: false }));
    bones.add(mesh(box(0.16, 0.1, 0.11), 0xd8d0b8, { x: 0.42, y: 0.06, z: 0.03, ry: 0.4, shadow: false }));
    bones.add(mesh(box(0.5, 0.02, 0.36), 0xb9ad94, { x: -0.1, y: 0.012, z: 0.2, ry: 0.3, shadow: false })); // a scrap of fleece
    place(bake(bones), S.group, freeSpot(S.at(0.6, -0.4), 0.4), 0.7);

    const wants = [S.at(-22, 0), S.at(22, 0), S.at(0, -23)];
    wants.forEach((want, i) => {
      const p = freeSpot(want, 1.1);
      const g = new THREE.Group();
      // a ring of stones, and wood stacked on end within it: built and never lit
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * Math.PI * 2;
        g.add(mesh(box(0.26 + rng() * 0.1, 0.16 + rng() * 0.08, 0.2), tone(k % 2 ? STONE : STONE_DARK, 0.9 + rng() * 0.2), { x: Math.cos(a) * 0.62, y: 0.07, z: Math.sin(a) * 0.62, ry: -a + rng() * 0.4 }));
      }
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2 + 0.3;
        g.add(mesh(cyl(0.045, 0.06, 1.0, 5), tone(k % 2 ? WOOD : WOOD_DARK, 0.85 + rng() * 0.3), { x: Math.cos(a) * 0.23, y: 0.46, z: Math.sin(a) * 0.23, rx: Math.sin(a) * 0.42, rz: -Math.cos(a) * 0.42 }));
      }
      g.add(mesh(cyl(0.3, 0.42, 0.12, 7), 0x3a332b, { y: 0.05, shadow: false })); // old ash
      place(bake(g), S.group, p, rng() * 3);
      solid(p.x, p.z, 0.72);
      fires.push({
        id: 'watchfire',
        n: i,
        x: p.x,
        z: p.z,
        y: groundAt(p.x, p.z),
        radius: 2.1,
        raise: 1.7,
        lit: false,
        glow: null,
        puff: 0,
        off: true,
      });
    });
  }

  // -- the boar's ground: an old wolf pit, fallen in; and rocks a charge may end against --
  const pit = { id: 'wolfpit', x: 0, z: 0, y: 0, radius: 2.3, raise: 1.3, armed: false, off: true, cover: null };
  {
    const S = sites.boar;
    const p = freeSpot(S.at(-9, 1.5), 1.6);
    Object.assign(pit, { x: p.x, z: p.z, y: groundAt(p.x, p.z) });
    const g = new THREE.Group();
    // the hole: black, a hand above the turf, ringed with the earth thrown out of it long ago
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1.42, 9), new THREE.MeshBasicMaterial({ color: 0x0c0a08 }));
    hole.rotation.x = -Math.PI / 2;
    hole.position.y = 0.035;
    hole.userData.keep = true;
    g.add(hole);
    for (let k = 0; k < 11; k++) {
      const a = (k / 11) * Math.PI * 2;
      const r = 1.56 + rng() * 0.2;
      g.add(mesh(box(0.86, 0.2 + rng() * 0.14, 0.5), tone(k % 3 ? 0x5a4630 : 0x4c5a30, 0.85 + rng() * 0.3), { x: Math.cos(a) * r, y: 0.06, z: Math.sin(a) * r, ry: -a, rx: 0.2 }));
    }
    place(bake(g), S.group, p, 0);
    // the brush laid over it, once he has covered it (its own Group: shown and hidden)
    const cover = new THREE.Group();
    for (let k = 0; k < 9; k++) {
      cover.add(mesh(cyl(0.025, 0.035, 3.1, 4), tone(k % 2 ? WOOD : WOOD_DARK, 0.8 + rng() * 0.3), { x: (k - 4) * 0.33, y: 0.1 + rng() * 0.03, z: (rng() - 0.5) * 0.2, rx: Math.PI / 2, rz: (rng() - 0.5) * 0.3 }));
    }
    for (let k = 0; k < 18; k++) {
      cover.add(mesh(box(0.42 + rng() * 0.3, 0.05, 0.3 + rng() * 0.2), tone(k % 3 ? 0x5f7a3a : 0x7c7a3c, 0.8 + rng() * 0.35), { x: (rng() - 0.5) * 2.5, y: 0.14 + rng() * 0.05, z: (rng() - 0.5) * 2.5, ry: rng() * 3, shadow: false }));
    }
    bake(cover);
    cover.visible = false;
    place(cover, S.group, p, rng() * 3);
    pit.cover = cover;

    for (const [along, out, size] of [[8, 5, 1.0], [-8, 6.5, 0.85], [14, -1, 0.9]]) {
      const b = freeSpot(S.at(along, out), size + 0.4);
      const rock = new THREE.Group();
      const pts = [];
      for (let k = 0; k < 14; k++) {
        const a = rng() * Math.PI * 2;
        const h = rng();
        const r = size * (0.55 + 0.45 * Math.sqrt(1 - h * 0.8));
        pts.push([Math.cos(a) * r, h * size * 1.15 - 0.15, Math.sin(a) * r * 0.85]);
      }
      rock.add(mesh(hull(pts), tone(STONE, 0.85 + rng() * 0.2)));
      rock.add(mesh(box(size * 0.7, 0.05, size * 0.5), 0x6f7d44, { y: size * 0.92, ry: rng() * 3, shadow: false })); // moss on its crown
      place(bake(rock), S.group, b, rng() * 3);
      solid(b.x, b.z, size * 0.82);
    }
  }

  // -- the bandits' camp: two shelters of poles and hides, a fire, what they have taken; and a toll post by the road
  // either side of it --
  const post = { id: 'parley', x: 0, z: 0, y: 0, radius: 2.2, raise: 2.5, off: true }; // (the village's side)
  const farPost = { ...post }; // (Martia's side)
  const posts = [post, farPost];
  {
    const S = sites.bandits;
    const camp = new THREE.Group();
    const shelter = (p, yaw) => {
      const g = new THREE.Group();
      // a ridge pole on two forked props, hides pegged down either side of it
      g.add(mesh(cyl(0.04, 0.05, 2.9, 5), WOOD_DARK, { y: 1.35, rz: Math.PI / 2 }));
      for (const sx of [-1.3, 1.3]) for (const sz of [-0.16, 0.16]) g.add(mesh(cyl(0.035, 0.045, 1.45, 5), WOOD, { x: sx, y: 0.68, z: sz, rx: sz > 0 ? -0.2 : 0.2 }));
      for (const side of [-1, 1]) {
        g.add(
          mesh(
            hull([
              [-1.35, 1.36, 0],
              [1.35, 1.36, 0],
              [-1.4, 0.04, side * 1.15],
              [1.4, 0.04, side * 1.15],
              [-1.35, 1.3, 0],
              [1.35, 1.3, 0],
            ]),
            tone(side > 0 ? 0x7a6448 : 0x6a563e, 0.95 + rng() * 0.1)
          )
        );
      }
      g.add(mesh(box(1.7, 0.08, 0.7), tone(STRAW, 0.8), { y: 0.05, z: 0.1, shadow: false })); // bracken to sleep on
      place(bake(g), camp, p, yaw);
      solid(p.x, p.z, 1.25);
    };
    shelter(freeSpot(S.at(-3.4, 3.0), 1.4), S.yaw + 0.35);
    shelter(freeSpot(S.at(3.6, 3.1), 1.4), S.yaw - 0.3);
    // their fire, a pot on a stick over it
    const hearth = new THREE.Group();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      hearth.add(mesh(box(0.22, 0.14, 0.18), tone(STONE_DARK, 0.85 + rng() * 0.3), { x: Math.cos(a) * 0.46, y: 0.06, z: Math.sin(a) * 0.46, ry: -a }));
    }
    hearth.add(mesh(cyl(0.26, 0.34, 0.1, 7), 0x2c2622, { y: 0.05, shadow: false }));
    hearth.add(mesh(cyl(0.03, 0.035, 1.5, 5), WOOD_DARK, { x: 0.5, y: 0.6, rz: 0.75 }));
    hearth.add(mesh(cyl(0.15, 0.12, 0.2, 7), IRON, { x: 0.05, y: 0.62 }));
    const fireAt = freeSpot(S.at(0, -0.6), 0.8);
    place(bake(hearth), camp, fireAt, rng() * 3);
    solid(fireAt.x, fireAt.z, 0.5);
    S.fire = { x: fireAt.x, z: fireAt.z, y: groundAt(fireAt.x, fireAt.z), puff: 0, glow: null };
    // what they have taken off the road: sacks, a cask, a chest
    const loot = new THREE.Group();
    loot.add(mesh(cyl(0.3, 0.3, 0.62, 8), tone(WOOD, 0.9), { x: 0, y: 0.31, z: 0 }));
    loot.add(mesh(cyl(0.31, 0.31, 0.05, 8), IRON, { y: 0.14 }));
    loot.add(mesh(cyl(0.31, 0.31, 0.05, 8), IRON, { y: 0.5 }));
    loot.add(mesh(box(0.5, 0.3, 0.36), tone(STRAW, 0.95), { x: 0.62, y: 0.15, z: 0.1, ry: 0.4 }));
    loot.add(mesh(box(0.46, 0.26, 0.34), tone(STRAW, 0.8), { x: 0.72, y: 0.4, z: 0.02, ry: -0.3 }));
    loot.add(mesh(box(0.62, 0.36, 0.4), WOOD_DARK, { x: -0.7, y: 0.18, z: 0.2, ry: 0.2 }));
    loot.add(mesh(box(0.64, 0.05, 0.42), IRON, { x: -0.7, y: 0.38, z: 0.2, ry: 0.2 }));
    const lootAt = freeSpot(S.at(5.2, -1.4), 0.9);
    place(bake(loot), camp, lootAt, S.yaw + 1);
    solid(lootAt.x, lootAt.z, 0.75);
    S.group.add(camp);

    // The toll posts: a peeled pole by the road, a pale rag tied to it — one on each side
    // of the camp, 22 paces from their fire. (A man walking the road comes to one before any
    // of them can see him, from the village or from Martia: they see 14 paces, from
    // within 6 of the fire. Past the camp, he would be seen from the road before he reached it.)
    for (const [it, along] of [[post, -21], [farPost, 21]]) {
      const p = freeSpot(S.at(along, -6), 0.6);
      Object.assign(it, { x: p.x, z: p.z, y: groundAt(p.x, p.z) });
      const pole = new THREE.Group();
      pole.add(mesh(cyl(0.04, 0.055, 2.3, 6), WOOD_PALE, { y: 1.15 }));
      pole.add(mesh(box(0.5, 0.3, 0.02), 0xe2dccb, { x: 0.27, y: 2.05, rz: -0.08, shadow: false }));
      pole.add(mesh(box(0.3, 0.2, 0.02), 0xd6cfbd, { x: 0.5, y: 1.9, rz: -0.3, shadow: false }));
      pole.add(mesh(cyl(0.05, 0.05, 0.05, 6), ROPE, { y: 2.12 }));
      pole.add(mesh(box(0.2, 0.16, 0.2), LEATHER, { x: 0.0, y: 0.08, z: 0.2 })); // the toll bowl's bag
      place(bake(pole), S.group, p, S.yaw);
      solid(p.x, p.z, 0.16);
    }
  }

  // ---------- the bands ----------

  // Who stands in each band: the body of each, as foeMesh.js makes it (its kind, seed and look), in
  // the order they are stood up.
  const each = (n, body) => Array.from({ length: n }, (_, i) => body(i));
  const BODIES = {
    wolves: () => [...each(CONFIG.arc.wolves.pack, (i) => ({ kind: 'wolf', seed: 11 + i, look: i })), { kind: 'alpha', seed: 5, look: 0 }],
    boar: () => [{ kind: 'boar', seed: 3, look: 0 }],
    bandits: () => [...each(CONFIG.arc.bandits.band, (i) => ({ kind: 'bandit', seed: 21 + i, look: i })), { kind: 'chief', seed: 9, look: 0 }],
    militia: () => each(militiaStrength(), (i) => ({ kind: 'militia', seed: 31 + i, look: i })),
  };
  // One body is a few milliseconds' work, and a band of six made in the single step he crosses their
  // line would be a frame or two lost just there. So from AHEAD paces short of that line a band's
  // bodies are made one a step and kept waiting (foes.ready); spawnBand and muster, which stand them
  // up, then find them made. (Come upon all at once — the test world's `go`, or a load at Martia
  // with the camp's work in hand — they are made on the spot, as they always were: at a load, before
  // the sitting's first frame is drawn.)
  const AHEAD = 14;
  const makeOneAhead = (id) => BODIES[id]().some((body) => foes.ready(body.kind, body));

  function spawnBand(id) {
    const S = sites[id];
    S.spawned = true;
    S.told = false;
    const home = { x: S.x, z: S.z, r: 4.5 };
    if (id === 'wolves') {
      BODIES.wolves().forEach(({ kind, seed, look }, i) => {
        const p = kind === 'alpha' ? freeSpot(S.at(0.4, 1.2), 0.7) : freeSpot(S.at(Math.cos(i * 1.7) * 2.6, Math.sin(i * 1.7) * 2.6), 0.6);
        foes.spawn(kind, p.x, p.z, { home, band: id, seed, look });
      });
    } else if (id === 'boar') {
      const [{ kind, seed, look }] = BODIES.boar();
      foes.spawn(kind, S.x, S.z, { home: { x: S.x, z: S.z, r: 5 }, band: id, seed, look });
    } else {
      const camp = { x: S.x, z: S.z, r: 2.6 };
      BODIES.bandits().forEach(({ kind, seed, look }, i) => {
        const a = -0.6 + i * 0.75;
        const p = kind === 'chief' ? freeSpot(S.at(0.2, 1.5), 0.6) : freeSpot(S.at(Math.sin(a) * 2.9, -0.6 - Math.cos(a) * 2.3), 0.5);
        foes.spawn(kind, p.x, p.z, { home: camp, band: id, seed, look, name: kind === 'chief' ? CHIEF : null });
      });
    }
  }

  function dismiss(id) {
    const S = sites[id];
    S.spawned = false;
    foes.clear(id);
    if (id === 'bandits') standDown();
    if (id === 'bandits' && (parleying || walkingOn > 0)) endParley();
  }

  // ---------- the militia ----------
  let mustered = false;
  let cheering = 0;
  function muster() {
    mustered = true;
    const men = BODIES.militia();
    const n = men.length;
    men.forEach(({ kind, seed, look }, i) => {
      const a = player.facing + Math.PI + (i - (n - 1) / 2) * 0.42;
      const p = freeSpot({ x: player.pos.x + Math.sin(a) * (3.4 + (i % 2) * 1.3), z: player.pos.z + Math.cos(a) * (3.4 + (i % 2) * 1.3) }, 0.5);
      foes.spawn(kind, p.x, p.z, { side: 'ally', band: 'militia', seed, look });
    });
    hooks.sound('horn', 0.9);
    hooks.toast(`${n} of the ${CONFIG.realm.village} militia fall in behind you. They will follow where you lead.`, 'gold');
  }
  function standDown() {
    mustered = false;
    cheering = 0;
    foes.clear('militia');
  }

  // Things that happen a moment after: counted by the WORLD's clock (this file's
  // update), never the wall's — so a panel open over the game holds them, a slow
  // frame cannot skip one, and a test that steps the world by hand sees them.
  const waits = [];
  const later = (seconds, fn) => waits.push({ left: seconds, fn });
  function stepWaits(dt) {
    for (let i = waits.length - 1; i >= 0; i--) {
      const w = waits[i];
      if ((w.left -= dt) > 0) continue;
      waits.splice(i, 1);
      w.fn();
    }
  }

  // ---------- an end made ----------
  const TOLD = {
    wolves: { arms: 'Killed the wolves in the Brackenwood', wits: 'Drove the wolves out of the Brackenwood with watch fires' },
    boar: { arms: 'Killed the great boar by the east road', wits: 'Took the great boar in the old wolf pit' },
    bandits: { arms: 'Broke the bandit camp on the east road', wits: 'Talked the bandits off the east road without a blow' },
  };
  const WON = {
    wolves: { arms: 'The last wolf is down. The Brackenwood is quiet again.', wits: 'Three fires burning: the pack breaks and runs. They will not come back to this wood.' },
    boar: { arms: 'The great boar is dead. The open country is safe to cross.', wits: 'The brush gives way under it. The great boar is in the pit, and the road is safe.' },
    bandits: { arms: 'The camp is broken. The east road is free.', wits: 'They take up their packs and go. The east road is free — and no one was hurt.' },
  };
  const PAYER = { wolves: 'The reeve pays the wolf bounty', boar: 'The village pays its thanks', bandits: `The carters of ${CONFIG.realm.city} pay their thanks` };

  // (`said`: the caption, where the end came in a way of its own)
  function finish(id, how, said = WON[id][how]) {
    const S = sites[id];
    const told = id === 'bandits' && how === 'arms' && mustered ? `${TOLD[id][how]}, with the militia` : TOLD[id][how];
    const res = finishTask(id, how, told);
    S.spawned = false; // (those left lying are the foes' own to clear away)
    if (!res) return;
    hooks.caption(said);
    hooks.sound('fanfare', 0.8);
    later(1.6, () => {
      hooks.toast(bountyLine(PAYER[id], res.pay, mentorWho()), 'gold');
      hooks.paid();
    });
    if (id === 'bandits' && mustered) cheering = 6;
  }

  // one of them has died: was it the last of its band — or the one the rest stood by?
  function died(f) {
    if ((f.own ?? f.side) === 'ally') return; // (own: a foe whose mind he held dies as one of its band)
    if (!TASKS.includes(f.band) || taskState(f.band) !== 'taken') return;
    // a man who has fallen finishes nothing — not by the last of his burns or his springald's quarrels, nor by
    // his militia, in the breath before he wakes at home: the band is whole again when he comes back, and
    // "the wolves are still in the wood" (as no fire is lit and no parley won by a man who is down)
    if (player.hp <= 0) return;
    const left = foes.alive(f.band);
    // "Break the chief and the rest will lose heart" (his mentor's counsel — hint() — and it is kept):
    // with their chief down, the bandits still on their feet run for it, and the camp is broken.
    if (f.kind === 'chief' && left.length) {
      for (const g of left) {
        foes.flee(g, player.pos.x, player.pos.z, 6);
        fleeing.push({ f: g, left: 4.6 });
      }
      finish(f.band, 'arms', `${CHIEF} is down, and the heart goes out of the rest: they run. The east road is free.`);
      return;
    }
    if (left.length > 0) return;
    finish(f.band, f.band === 'boar' && pitted ? 'wits' : 'arms');
  }

  // the first of a band to see him
  function noticed(f) {
    const S = sites[f.band];
    if (!S || S.told) return;
    S.told = true;
    if (f.band === 'wolves') {
      hooks.sound('howl', 0.9);
      hooks.caption('The pack has your scent. Watch for the crouch — then step aside.');
    } else if (f.band === 'boar') {
      hooks.caption('The boar has seen you. When it paws the ground, get off its line.');
    } else if (f.band === 'bandits') {
      hooks.caption('“Toll, friend!” The bandits have seen you.');
    }
  }

  // ---------- the wise ways ----------

  // (a job of work is finished a moment after E — only by a man still at it: not fallen, not carried off meanwhile)
  const stillAt = (spot) => player.hp > 0 && dist(spot, player.pos) < spot.radius + 2;

  // the wolves: three watch fires
  const fleeing = [];
  function lightFire(fire) {
    if (fire.lit) return;
    if (!wise('wolves')) {
      hooks.toast(`An old watch fire, built and never lit. You can’t think what good it would do. (Wisdom ${CONFIG.arc.wolves.wits})`, '');
      return;
    }
    hooks.act('set', 0.9);
    later(0.62, () => {
      if (fire.lit || taskState('wolves') !== 'taken' || !stillAt(fire)) return;
      fire.lit = true;
      fire.glow = fx.takeGlow(0xffa23a, 2.6, 0.75);
      fire.glow.position.set(fire.x, fire.y + 0.7, fire.z);
      fx.sparks(fire.x, fire.y + 0.5, fire.z, 'fire', 14, 2.6, 0.3, 0.6);
      hooks.sound('flame', 0.9);
      const lit = fires.filter((q) => q.lit).length;
      if (lit < fires.length) {
        hooks.toast(lit === 1 ? 'The watch fire catches. Two more, and no wolf will stay in this wood.' : 'Two fires burning. One more.', '');
        return;
      }
      // all three: the pack breaks
      const S = sites.wolves;
      hooks.sound('howl', 1);
      for (const f of foes.alive('wolves')) {
        foes.flee(f, player.pos.x, player.pos.z, 5);
        fleeing.push({ f, left: 4.2 });
      }
      finish('wolves', 'wits');
      S.spawned = false;
    });
  }

  // the boar: the old wolf pit, covered
  let pitted = false;
  function coverPit() {
    if (pit.armed) return;
    if (!wise('boar')) {
      hooks.toast(`An old wolf pit, half fallen in. You can’t think what use it is now. (Wisdom ${CONFIG.arc.boar.wits})`, '');
      return;
    }
    hooks.act('set', 1.0);
    later(0.7, () => {
      if (taskState('boar') !== 'taken' || pit.armed || !stillAt(pit)) return;
      pit.armed = true;
      pit.cover.visible = true;
      fx.dust(pit.x, pit.y, pit.z, 6, 1.2, 0.6);
      hooks.sound('set', 0.8);
      hooks.toast('The pit is covered. Get it between you and the boar — and let the boar come to you.', '');
    });
  }
  let sinking = null; // the boar gone into the pit: { f, t }
  function stepPit(dt) {
    if (sinking) {
      sinking.t += dt;
      sinking.f.body.group.position.set(pit.x, pit.y - Math.min(1.7, sinking.t * 3.2), pit.z);
      if (sinking.t > 6) sinking = null;
    }
    if (!pit.armed) return;
    const boar = foes.alive('boar')[0];
    if (!boar || Math.hypot(boar.x - pit.x, boar.z - pit.z) > 1.5) return;
    // over the brush with all its weight
    pit.armed = false;
    pit.cover.visible = false;
    pitted = true;
    fx.dust(pit.x, pit.y + 0.2, pit.z, 16, 2.2, 1.1);
    hooks.sound('thud', 1);
    hooks.sound('squeal', 1);
    sinking = { f: boar, t: 0 };
    boar.x = pit.x;
    boar.z = pit.z;
    foes.hit(boar, 1e6, player.pos.x, player.pos.z, { knock: 0 });
    pitted = false;
  }

  // the bandits: a parley at the toll post
  let parleying = false; // called, and not yet ended: the chief on his way out, or the two of them talking
  let coming = null; // their chief on his way out to him: { chief, t, resolve, from }
  // Told to go back the way he came (or the talk left, or never begun): the truce is KEPT while he goes —
  // it ends, quietly, once he is clear of every one of them, and with a shout if he is still among them
  // when this runs out.
  let walkingOn = 0;
  const WALK_ON = 12; // seconds he is given: their chief is back at his fire in eight
  const CALL = 30; // the farthest their chief comes out to a parley: from his fire to the far side of either post, and more
  function endParley() {
    parleying = false;
    walkingOn = 0;
    foes.truce(false);
    if (coming) {
      coming.resolve(false);
      coming = null;
    }
  }
  async function parley() {
    if (parleying) return;
    const band = foes.alive('bandits');
    const chief = band.find((f) => f.kind === 'chief') ?? band[0];
    if (!chief) return;
    // (out on the road, given up somewhere and still on his way home: he is not there to be called)
    if (dist(chief, player.pos) > CALL) {
      hooks.caption(`No one comes out to you: ${CHIEF} is not at his fire.`);
      return;
    }
    parleying = true;
    sites.bandits.told = true; // (he has called them out to talk: "Toll, friend!" is no news now, and each ending keeps its own caption)
    walkingOn = 0;
    foes.truce(true);
    hooks.sound('horn', 0.5);
    hooks.caption('You call for a parley. Their chief is coming out to you.');
    // he comes out to a few paces off, on the camp's side of where he waits (update, below)
    const came = await new Promise((resolve) => (coming = { chief, t: 0, resolve, from: null }));
    coming = null;
    // (no talk with a man who has fallen meanwhile, or is being carried home spent)
    if (!parleying || chief.hp <= 0 || !(hooks.free?.() ?? true)) {
      endParley();
      return;
    }
    // he did not wait for the chief (he went off, or kept out of his way): no talk, and no fight for it
    if (!came) {
      letGo(chief, `${CHIEF} finds no one waiting for him, and walks back to his fire.`);
      return;
    }
    const npc = {
      x: chief.x,
      z: chief.z,
      turnTo: (x, z) => (chief.facing = Math.atan2(x - chief.x, z - chief.z)),
    };
    // His answer stands from the moment he gives it (`settled`): the chief's last line need not be
    // heard out for a word given, a threat made or a toll turned down to count — a talk left under
    // that line (Esc) ends as it would have, as a lesson's art is his before "Now show me".
    let settled = null;
    const said = await hooks.talk(npc, (t) => parleyTalk(t, (how) => (settled = how)));
    const outcome = said ?? settled;
    // The parley may have ended under the talk — steel drawn, a fall, the band dismissed. Its last word
    // is then worth nothing: no bounty by wits for a truce that was broken.
    if (!parleying || !foes.truced() || chief.hp <= 0) {
      if (parleying) endParley();
      return;
    }
    if (outcome === 'go' && taskState('bandits') === 'taken' && player.hp > 0) {
      for (const f of foes.alive('bandits')) {
        foes.flee(f, player.pos.x, player.pos.z, 6);
        fleeing.push({ f, left: 5 });
      }
      finish('bandits', 'wits');
      parleying = false;
      later(5.2, () => foes.truce(false));
      return;
    }
    if (outcome === 'fight') {
      endParley();
      hooks.caption(`${CHIEF} laughs, and steps back. “Take him.”`);
      return;
    }
    // "Not today.", or the talk left with nothing settled: he may go — back the way he came. The chief
    // walks back to his fire, and the truce holds while he goes (update, below).
    letGo(chief, `${CHIEF} walks back to his fire. The truce holds while you go back the way you came.`);
  }
  function letGo(chief, caption) {
    parleying = false;
    walkingOn = WALK_ON;
    foes.send(chief, chief.home.x, chief.home.z, 2.4); // (home, from wherever the call found him)
    hooks.caption(caption);
  }

  // → 'go' | 'fight' | 'leave'. settle(how) is called as his answer is given, BEFORE the chief's last line.
  async function parleyTalk(t, settle = () => {}) {
    const smart = wise('bandits');
    const backed = mustered && foes.alive('militia', 'ally').length > 0;
    const first = await t.say(CHIEF, 'Far enough. This road is mine now. Every cart pays, and so does every man on foot.', {
      aside: smart ? '' : `A wiser head might talk him round. (Wisdom ${CONFIG.arc.bandits.wits})`,
      replies: [...(smart ? ['Let me tell you how this ends.'] : []), 'Leave this road, or I will make you.', 'Not today.'],
    });
    const pick = smart ? first : first + 1;
    if (pick === 2) {
      settle('leave');
      await t.say(CHIEF, 'Then go back the way you came. And bring your purse the next time.');
      return 'leave';
    }
    if (pick === 1) {
      settle('fight');
      await t.say(CHIEF, backed ? 'With farmers at your back? I have buried better.' : 'One man. I like your nerve. I will keep your boots.');
      return 'fight';
    }
    await t.say(CHIEF, 'Go on, then. I like a story.');
    await t.say(CHIEF, 'Well?', { replies: [`Your toll is known in ${CONFIG.realm.city}. Men are coming.`] });
    await t.say(CHIEF, 'Men are always coming. They are slow.');
    await t.say(CHIEF, 'And?', { replies: ['Slow, and many. And you sleep in the same place every night.'] });
    await t.say(CHIEF, backed ? '…And you have brought the village with you, I see. Hm.' : '…Hm.');
    await t.say(CHIEF, 'And what does a wise man do, standing in my boots?', { replies: ['He is gone by morning. And no one follows.'] });
    const word = await t.say(CHIEF, 'No one follows. Your word on that?', { replies: ['My word.', 'No. You answer for it.'] });
    if (word === 1) {
      settle('fight');
      await t.say(CHIEF, 'Then we have nothing to say to one another.');
      return 'fight';
    }
    settle('go');
    await t.say(CHIEF, 'Then keep it. Up, you lot! We are leaving. This road has grown too clever for us.');
    return 'go';
  }

  // ---------- each step ----------
  function update(dt) {
    stepWaits(dt);
    const p = player.pos;
    for (const id of TASKS) {
      const S = sites[id];
      const d = dist(S, p);
      S.group.visible = d < SHOWN;
      const taken = taskState(id) === 'taken';
      if (taken && !S.spawned && d < MUSTER) spawnBand(id);
      else if (taken && !S.spawned && d < MUSTER + AHEAD) makeOneAhead(id); // (one body a step, ahead of their line)
      else if (S.spawned && (!taken || d > DISMISS)) dismiss(id);
    }

    // the watch fires: offered while the wolves' work is in hand; burning once lit
    const wolvesOn = taskState('wolves') === 'taken';
    for (const fire of fires) {
      fire.off = !wolvesOn || fire.lit;
      if (!fire.lit) continue;
      if (dist(fire, p) > 80) continue;
      fire.puff -= dt;
      while (fire.puff <= 0) {
        fire.puff += 0.05;
        const a = Math.random() * Math.PI * 2;
        fx.flame(fire.x + Math.cos(a) * 0.18, fire.y + 0.35, fire.z + Math.sin(a) * 0.18, 0, 0, 0.3, 'fire');
      }
    }
    // the pit: offered while the boar's work is in hand and it lies open
    pit.off = taskState('boar') !== 'taken' || pit.armed;
    stepPit(dt);
    // the toll posts: a parley may be called while they are whole and have not seen him
    const band = sites.bandits.spawned ? foes.alive('bandits') : [];
    for (const it of posts) it.off = taskState('bandits') !== 'taken' || parleying || !band.length || band.some((f) => f.mark);

    // the camp's own fire, while anyone is at home
    const camp = sites.bandits;
    if (camp.spawned && dist(camp, p) < 70) {
      camp.fire.puff -= dt;
      while (camp.fire.puff <= 0) {
        camp.fire.puff += 0.07;
        fx.flame(camp.fire.x, camp.fire.y + 0.2, camp.fire.z, 0, 0, 0.25, 'fire');
      }
    }

    // told to go back: the truce holds until no one of either side is in sight of the other — him, and the
    // militia at his back, who would otherwise fall on the chief as he walks home — or he has outstayed it
    if (walkingOn > 0) {
      const left = foes.alive('bandits');
      const men = foes.alive('militia', 'ally');
      const apart = (margin) =>
        left.every((f) => dist(f, p) > f.C.notice + margin && men.every((m) => dist(f, m) > Math.max(f.C.notice, m.C.notice) + margin));
      if (!foes.truced() || apart(2)) {
        walkingOn = 0;
        foes.truce(false);
      } else if ((walkingOn -= dt) <= 0) {
        walkingOn = 0;
        foes.truce(false);
        if (!apart(0)) hooks.caption('You were told to go back. “Take him!”'); // (and they do: he is in their sight)
      }
    }

    // their chief, coming out to talk: to a few paces off, on the camp's side of wherever he waits — a man
    // may step back as an armed man comes at him (he is given up if he goes off, or will not be come to)
    if (coming) {
      coming.t += dt;
      const c = coming.chief;
      const d = dist(c, p);
      if (c.hp <= 0 || !foes.truced() || d > CALL) coming.resolve(false);
      else if (d < 3.1 || (foes.arrived(c) && d < 6)) coming.resolve(true);
      else if (coming.t > 12) coming.resolve(false);
      else if (!coming.from || foes.arrived(c) || dist(coming.from, p) > 0.75) {
        coming.from = { x: p.x, z: p.z };
        foes.send(c, p.x + ((c.x - p.x) / d) * 2.7, p.z + ((c.z - p.z) / d) * 2.7, 3.4);
      }
    }

    // the militia: they fall in as he nears the camp, and go home when it is over
    if (taskState('bandits') === 'taken' && militiaRaised() && !mustered && camp.spawned && foes.alive('bandits').length) {
      if (dist(camp, p) < 50) muster();
      else makeOneAhead('militia'); // (their bodies too, one a step, from the camp's line to theirs)
    }
    if (cheering > 0 && (cheering -= dt) <= 0) {
      hooks.toast('The militia shoulder their bills and turn for home. They will tell this one for years.', '');
      standDown();
    }

    // those driven off: gone into the trees
    for (let i = fleeing.length - 1; i >= 0; i--) {
      const q = fleeing[i];
      if ((q.left -= dt) <= 0) {
        foes.remove(q.f);
        fleeing.splice(i, 1);
      }
    }
  }

  // everything put back (a death, a journey, the day's end): the bands gone, to be whole when he returns
  function reset() {
    for (const id of TASKS) if (sites[id].spawned) dismiss(id);
    endParley();
    standDown();
    foes.forget(); // (bodies made ahead for a band he never reached)
    for (const q of fleeing) foes.remove(q.f);
    fleeing.length = 0;
    sinking = null;
  }

  // a fire or a covered pit is this sitting's; so is a won site's quiet
  function cold() {
    for (const fire of fires) {
      fire.lit = false;
      if (fire.glow) fx.freeGlow(fire.glow);
      fire.glow = null;
    }
    pit.armed = false;
    pit.cover.visible = false;
  }

  // ---------- his mentor's word on it (mentorTalk.js `work`) ----------
  // What a mentor has for a man of this rank: the first of the three not yet done. Any master may
  // say it: the way to each place is told from the village ("Take the east road into the wood").
  // `militia: false` leaves "Raise the militia" out of the replies — for a talk that offers it on its
  // own (mentorTalk.js visit, through raiseMilitiaTalk below), so it is not offered twice.
  const need = (id) => `That is work for a ${CONFIG.arc[id].rank}.`;
  // the militia raised, and what he is told of it (→ the lines to say, and the narrator's aside)
  function raiseMilitiaTalk() {
    if (!raiseMilitia()) return { lines: ['Not yet. The village must know you better first.'] };
    hooks.sound('horn', 0.8);
    const n = militiaStrength();
    return {
      lines: [`Then I will have the horn blown. ${n} of them will stand with you — the ones who know you best.`, 'They are farmers with bills and old spears. But they will come when it matters.'],
      aside: `The ${CONFIG.realm.village} militia is raised.`,
    };
  }
  function work({ militia = true } = {}) {
    const militiaReply = militia && canRaiseMilitia() ? [{ label: 'Raise the militia', run: raiseMilitiaTalk }] : [];
    const id = TASKS.find((q) => taskState(q) !== 'done');
    if (!id) {
      return {
        lines: [militiaRaised() ? 'Nothing. The wood is quiet, the road is open, and the militia can find its own spears.' : 'Nothing. The wood is quiet and the road is open. You have done all I had.', 'What is left is the work that was always yours: the deeds on the board.'],
        replies: militiaReply.length ? [...militiaReply, { label: 'Good', run: () => null }] : null,
      };
    }
    const st = taskState(id);
    if (st === 'closed') {
      const lines = [`Nothing I would send you to yet. ${need(id)}`];
      if (rankStep(getState().rank) >= rankStep(CONFIG.arc.militia.rank) && !militiaRaised() && !canRaiseMilitia()) lines.push(militiaShort());
      return { lines, replies: militiaReply.length ? [...militiaReply, { label: 'Later', run: () => null }] : null };
    }
    if (st === 'taken') return { lines: [...REMIND[id](), hint(id)], replies: militiaReply.length ? [...militiaReply, { label: 'I’m on my way', run: () => null }] : null };
    // open: he tells it, and it is taken or left
    return {
      lines: OFFER[id](),
      replies: [
        {
          label: 'I’ll see to it',
          run: () => {
            if (!takeTask(id)) return { lines: ['Not yet.'] };
            cold();
            return { lines: [GO[id], hint(id)], aside: `${NAME[id]}: follow the mark along the east road.`, leave: true };
          },
        },
        ...militiaReply,
        { label: 'Not yet', run: () => ({ lines: ['Then it will keep. Not forever.'] }) },
      ],
    };
  }
  const militiaShort = () => {
    const short = CONFIG.arc.militia.friends - knownFolk();
    return `The militia will not follow a stranger. ${short === 1 ? 'One more neighbor' : `${short} more neighbors`} must know you by name first.`;
  };
  const NAME = { wolves: 'The wolves', boar: 'The great boar', bandits: 'The bandits’ camp' };
  // how many he is told of: the very numbers spawnBand() stands up (CONFIG.arc), said in words
  const count = (n) => inWords(n).replace(/^./, (c) => c.toUpperCase());
  const OFFER = {
    wolves: () => ['Wolves have come down into the Brackenwood. They took two of Hob’s ewes off the east road.', `${count(CONFIG.arc.wolves.pack)}, and a big gray one that leads them. They lie up in a clearing in the wood, off the road.`, `The reeve pays ${CONFIG.arc.wolves.pay} coins for the pack. Coins only — no one grows stronger killing wolves.`],
    boar: () => ['A boar. A great one. It has torn up the open country past the wood and put Jordan’s pony off the road.', 'It will not chase you. It charges, in a straight line, and it does not stop. Do not be on the line.', `The village will find ${CONFIG.arc.boar.pay} coins for whoever ends it.`],
    bandits: () => [
      `Bandits. A camp of them off the east road, this side of ${CONFIG.realm.city}, taking a toll of every cart.`,
      `${count(CONFIG.arc.bandits.band)}, and the man who leads them — ${CHIEF}, they call him. That is too many for one. Even you.`,
      militiaRaised() ? 'So take the militia. They will fall in behind you when you come near the camp.' : canRaiseMilitia() ? 'So raise the militia first. The village knows you now: they will come.' : `So raise the militia first. ${militiaShort()}`,
      `The carters of ${CONFIG.realm.city} have put up ${CONFIG.arc.bandits.pay} coins.`,
    ],
  };
  const GO = {
    wolves: 'Good. Take the east road into the wood. I have marked the place.',
    boar: 'Good. Out along the east road, past the wood, where the country opens out. I have marked the place.',
    bandits: `Good. Nearly at ${CONFIG.realm.city}: you will see their toll post by the road. I have marked it.`,
  };
  const REMIND = {
    wolves: () => ['The wolves are still in the Brackenwood. East road, in among the trees. Follow the mark.'],
    boar: () => ['The boar is still out there. East road, past the wood, in the open country. Follow the mark.'],
    bandits: () => [`The camp is still there, short of ${CONFIG.realm.city}. Follow the mark.`, ...(militiaRaised() ? ['The militia will fall in when you come near it.'] : canRaiseMilitia() ? ['And raise the militia before you go. You will want them.'] : [militiaShort()])],
  };
  // one piece of counsel: the wise way, if he is wise enough to hear it; else how to fight it — and that there is another way
  function hint(id) {
    const W = CONFIG.arc[id].wits;
    if (id === 'wolves') return wise(id) ? 'You have some learning, so hear this: no wolf stays where three fires burn. Old watch fires ring that clearing.' : `Watch their haunches. A wolf sits back before it springs. (A wiser man might not need to fight at all: Wisdom ${W}.)`;
    if (id === 'boar') return wise(id) ? 'There is an old wolf pit out there. Cover it, get it between you and the boar, and let the boar charge.' : `Let it run into a rock, and strike while it is dazed. (A wiser man would know another way: Wisdom ${W}.)`;
    return wise(id) ? 'Or talk. Their chief is no fool. Call a parley at the toll post, and make him see he has already lost.' : `Break the chief and the rest will lose heart. (A wiser man might end it without a blow: Wisdom ${W}.)`;
  }

  // ---------- for the glue ----------
  const spots = [...fires, pit, ...posts];
  function act(spot) {
    if (spot.id === 'watchfire') lightFire(spot);
    else if (spot.id === 'wolfpit') coverPit();
    else if (spot.id === 'parley') parley();
  }
  const promptFor = (spot) => (spot.id === 'watchfire' ? 'light the watch fire' : spot.id === 'wolfpit' ? 'cover the pit with brush' : 'call for a parley');

  // where the work in hand lies: the mark that leads him to it (for the bandits, the nearer toll post)
  function waymark() {
    const id = TASKS.find((q) => taskState(q) === 'taken');
    if (!id) return null;
    const p = player.pos;
    const at = id === 'bandits' ? (dist(farPost, p) < dist(post, p) ? farPost : post) : sites[id];
    return { id: `site-${id}`, label: NAME[id], x: at.x, z: at.z, raise: 2.6 };
  }

  return {
    sites,
    spots,
    fires,
    pit,
    post,
    posts,
    update,
    reset,
    work,
    raiseMilitiaTalk,
    act,
    promptFor,
    waymark,
    died,
    noticed,
    // a blow struck under the truce (foes.js hit): the parley is over, whatever was being said
    truceBroken() {
      if (!parleying && walkingOn <= 0) return;
      const talkingStill = parleying;
      endParley();
      if (talkingStill) hooks.leaveTalk?.(); // (the box comes down and the keys are his: he is in a fight)
      hooks.caption('Steel is drawn under a truce. The talking is over.');
    },
    muster,
    state: () => ({
      spawned: Object.fromEntries(TASKS.map((id) => [id, sites[id].spawned])),
      lit: fires.map((f) => f.lit),
      pit: pit.armed,
      parleying,
      walkingOn: walkingOn > 0,
      mustered,
      hero: heroName(),
    }),
  };
}
