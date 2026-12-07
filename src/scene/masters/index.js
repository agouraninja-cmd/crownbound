import * as THREE from 'three';
import { LAYOUT } from '../layout.js';

// The four masters' places (The Four Masters, DESIGN §6), built once at load as the world is — by the
// glue (src/ascent/mentors.js), which stands each master at his post and wires the rest:
//
//   buildPlaces(ctx) → { warin, idonea, gervase, basilia }       a PLACE each (DESIGN §6)
//   ctx: { scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx }
//
// A PLACE: { id, group, post, bench, targets, ceremony, spots, within(x, z, y, pad), update(dt, player),
// stone? } — where the master stands, where a device is built, what the arts are tried on, where he
// crowns a king, its own E spots (doors, the gate, the stone, a lever), and Master Gervase's stone.
//
// PHASE 1 (now): STAND-INS. The places themselves are being built by their own builders (yard.js,
// house.js, hall.js, workshop.js in this folder — not here yet). Until they come, each master has a
// PLACE with nothing to see: the spots where things stand and no more — his post, his bench, two plain
// posts to strike (an empty pivot each, so they rock as a pell does), the ceremony's mark, no spots of
// its own, a `within` — and Master Gervase's a stone with the real stone's handle (state, open, close),
// so the knock and the showing can be staged and checked. No collider, no light, no mesh. Each stands
// where the site plan's comments put that master's place (LAYOUT.masters): Sir Warin's in the yard as it
// is turned, Dame Idonea's on her door's side of the house, Lady Basilia's in her court, Master
// Gervase's in the glade by his stone — his bench down in the workshop, on the carved floor, in a
// stand-in of the workshop's room (the camera's, and the bench's E: a room id).
// PHASE 2: buildPlaces calls the four real builders in their stead.

const M = LAYOUT.masters;
const STAND_POST = { r: 0.2, top: 1.3, kind: 'post' }; // (a pell's girth and height: trainingYard.js)

// a rect's test, and the same grown by `pad` on every side
const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
const facingTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

// A stand-in PLACE: the spots, each set down on the floor there (the land: a stand-in lays no floor
// but the workshop's carved one, which is the land's own), and its posts each a pivot that rocks.
function standIn(id, { scene, insides }, { post, bench, targets, ceremony, within }) {
  const group = new THREE.Group();
  group.name = `place:${id} (stand-in)`;
  scene.add(group);
  const floor = (p) => p.y ?? insides.groundAt(p.x, p.z);
  const posts = targets.map((t, i) => {
    const y = floor(t);
    const pivot = new THREE.Group();
    pivot.name = `${id}-post-${i + 1}`;
    pivot.position.set(t.x, y, t.z);
    group.add(pivot);
    return { ...STAND_POST, x: t.x, y, z: t.z, pivot };
  });
  return {
    id,
    standIn: true,
    group,
    post: { x: post.x, y: floor(post), z: post.z, facing: post.facing },
    bench: { x: bench.x, y: floor(bench), z: bench.z, facing: bench.facing, radius: 1.9 },
    targets: posts,
    ceremony: { x: ceremony.x, z: ceremony.z, facing: ceremony.facing, side: ceremony.side, free: ceremony.free }, // (`free`: the box the Coronation keeps clear)
    spots: [],
    within,
    update() {},
  };
}

// ---------- Sir Warin: the yard, turned in its glade ----------
// Where trainingYard.js stands each thing in the yard's own frame (its open side −x, the pells by the
// east rail, the bench along the south fence), carried through the yard's turn.
function yard(ctx) {
  const Y = M.warin.yard;
  const c = Math.cos(Y.turn);
  const s = Math.sin(Y.turn);
  const at = (lx, lz) => ({ x: Y.x + lx * c + lz * s, z: Y.z - lx * s + lz * c });
  const pellX = Y.halfX - 2.2;
  const post = { ...at(pellX - 1.5, 1.5), facing: Math.atan2(-Y.halfX - (pellX - 1.5), -1.5) + Y.turn };
  return standIn('yard', ctx, {
    post,
    bench: { ...at(Y.halfX - 5.4, Y.halfZ - 0.72 - 0.66), facing: Y.turn },
    targets: [at(pellX, -3), at(pellX, 0)],
    ceremony: M.warin.ceremony,
    // inside the yard's rails, as it is turned (a little over: `pad`)
    within(x, z, y, pad = 1.5) {
      const dx = x - Y.x;
      const dz = z - Y.z;
      return Math.abs(dx * c - dz * s) < Y.halfX + pad && Math.abs(dx * s + dz * c) < Y.halfZ + pad;
    },
  });
}

// ---------- Dame Idonea: before her door ----------
// Her house faces the path with its door (+z); her post, her bench and her two posts stand on the door's
// side of it, clear of the Coronation's aisle (the mark's `free` box) and of the way in.
function house(ctx) {
  const H = M.idonea.house;
  const post = { x: H.maxX - 0.6, z: H.maxZ + 1.8 };
  const pathEnd = { x: M.idonea.path.at(-1)[0], z: M.idonea.path.at(-1)[1] };
  // the house and its forecourt, out to where the path comes in
  const ground = { minX: H.minX, maxX: H.maxX + 2, minZ: H.minZ, maxZ: pathEnd.z };
  return standIn('house', ctx, {
    post: { ...post, facing: facingTo(post, pathEnd) },
    bench: { x: H.minX + 2.4, z: H.maxZ + 0.9, facing: Math.PI },
    targets: [{ x: H.maxX + 1.4, z: H.maxZ + 5.2 }, { x: H.maxX + 1.4, z: H.maxZ + 7.8 }],
    ceremony: M.idonea.ceremony,
    within: (x, z, y, pad = 1.5) => inRect(ground, x, z, pad),
  });
}

// ---------- Lady Basilia: in her court ----------
function hall(ctx) {
  const C = M.basilia.court;
  const gate = { x: (C.minX + C.maxX) / 2, z: C.maxZ };
  const post = { x: C.minX + 3, z: C.minZ + 10 };
  return standIn('hall', ctx, {
    post: { ...post, facing: facingTo(post, gate) },
    bench: { x: C.minX + 2.5, z: C.minZ + 1.6, facing: Math.PI },
    targets: [{ x: C.maxX - 2, z: C.minZ + 9 }, { x: C.maxX - 2, z: C.minZ + 6 }],
    ceremony: M.basilia.ceremony,
    within: (x, z, y, pad = 1.5) => inRect(C, x, z, pad) || inRect(M.basilia.hall, x, z, pad),
  });
}

// ---------- Master Gervase: his glade, his stone, and the workshop under them ----------
function workshop(ctx) {
  const G = M.gervase;
  const R = G.room;
  const glade = { minX: G.glade.x - G.glade.hx, maxX: G.glade.x + G.glade.hx, minZ: G.glade.z - G.glade.hz, maxZ: G.glade.z + G.glade.hz };
  const pathEnd = { x: G.path.at(-1)[0], z: G.path.at(-1)[1] };
  // the workshop's room, as the camera and E know it (the real builder adds its own: id 'workshop'). Its
  // floor is the walked land carved down to R.y; a man's feet stand in it only down there.
  ctx.insides.addRoom({ id: 'workshop', minX: R.minX, maxX: R.maxX, minZ: R.minZ, maxZ: R.maxZ, maxY: R.y + 2, ceilY: R.y + 3.2 - 0.25, dist: 3.0 });
  const post = { x: G.stone.x + 2.4, z: G.stone.z + 3.2 };
  const place = standIn('workshop', ctx, {
    post: { ...post, facing: facingTo(post, pathEnd) },
    bench: { x: R.maxX - 1.8, z: R.minZ + 5.4, facing: Math.PI / 2 },
    targets: [{ x: R.minX + 1.8, z: R.minZ + 4 }, { x: R.minX + 1.8, z: R.minZ + 7 }],
    ceremony: G.ceremony,
    // the glade, and all of it under the ground: the stair and the room
    within: (x, z, y, pad = 1.5) => inRect(glade, x, z, pad) || inRect(R, x, z, pad) || inRect(G.stair, x, z, pad),
  });
  place.stone = standInStone(ctx);
  place.update = (dt, player) => place.stone.update(dt, player);
  return place;
}

// The stone, stood in: the real one's handle and its timings (doors.md §8.3), with nothing to move.
// open() grinds it open over OPENING seconds; it shuts itself again once he has gone down (his feet a
// storey under the sill) for 2 s, or stayed outside more than 6 off for 25 s — and never on a man in
// its doorway. close() → true, or 'in-the-way'.
const OPENING = 2.6;
function standInStone({ insides, sound }) {
  const S = M.gervase.stone;
  const out = { x: Math.sin(S.facing), z: Math.cos(S.facing) };
  const face = { x: S.x, y: S.sill, z: S.z, facing: S.facing };
  const spot = { id: 'workshop-stone', label: 'knock on the stone', x: S.x + out.x * 0.6, y: S.sill, z: S.z + out.z * 0.6, radius: 1.6, raise: 1.9, off: true };
  let state = 'shut';
  let k = 0; // how far open, 0..1
  let down = 0; // how long he has been below
  let away = 0; // …or far off outside
  // a man in its doorway: across the face within its width, and from just before the face to just behind the stone
  const inDoorway = (p) => {
    const across = (p.x - S.x) * out.z - (p.z - S.z) * out.x;
    const before = (p.x - S.x) * out.x + (p.z - S.z) * out.z;
    return Math.abs(across) < S.width / 2 + 0.35 && before > -S.thick - 0.35 && before < 0.35;
  };
  let last = null; // the man, as the last step saw him (close() asks whether he is in its way)
  return {
    spot,
    face,
    knockAt: { ...S.knockAt },
    shownOnly: true,
    state: () => state,
    open() {
      if (state === 'open' || state === 'opening') return false;
      state = 'opening';
      sound?.('grind', 0.9, OPENING * (1 - k));
      return true;
    },
    close() {
      if (state === 'shut' || state === 'closing') return false;
      if (last && inDoorway(last)) return 'in-the-way';
      state = 'closing';
      return true;
    },
    update(dt, player) {
      const p = player?.pos;
      last = p ?? null;
      if (state === 'opening' && (k += dt / OPENING) >= 1) {
        k = 1;
        state = 'open';
        down = away = 0;
      } else if (state === 'closing' && (k -= dt / OPENING) <= 0) {
        k = 0;
        state = 'shut';
      }
      if (state !== 'open' || !p) return;
      down = p.y < S.sill - 2 ? down + dt : 0;
      away = p.y >= S.sill - 2 && Math.hypot(p.x - S.x, p.z - S.z) > 6 ? away + dt : 0;
      if ((down > 2 || away > 25) && !inDoorway(p)) state = 'closing';
    },
    // (for a check: how far open it stands)
    open01: () => k,
  };
}

export function buildPlaces(ctx) {
  if (!ctx?.insides) throw new Error('buildPlaces: the places want `insides` (src/scene/insides.js)');
  return { warin: yard(ctx), idonea: house(ctx), gervase: workshop(ctx), basilia: hall(ctx) };
}
