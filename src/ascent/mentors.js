import { CONFIG, MASTER_ORDER, masterWho } from '../state/config.js';
import { LAYOUT } from '../scene/layout.js';
import { buildPlaces } from '../scene/masters/index.js';
import { buildMasterBody } from './bodies.js';

// The five masters in the world (The Four Masters, five since The Five Virtues; v5's trainer.js was Sir Warin alone): each one's place
// (src/scene/masters/ — the yard, the stone house, the hall and its court, the glade and the workshop
// under it) and his body (src/ascent/bodies.js) stood at his post there — at every hour: most sittings
// are evening ones, and a man who comes to learn should find his teacher. He watches whoever comes near,
// turns to the one he talks with and back to his work after, and his head works while his lines are
// said. What he SAYS is mentorTalk.js and his voice; when, and what follows, is ascent.js.
//
//   createMasters({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, sfx, fx }) →
//   { warin, idonea, gervase, basilia,     each master (below)
//     places,                              the four PLACEs (DESIGN §6)
//     spots,                               every E spot: the five masters, their benches, the places' own
//     targets,                             what the arts may strike at the five places (they rock, never fall)
//     onStruck,                            (set) told of every blow landed on one of them
//     inside(x, z, y),                     is a point within a master's walls (the walk home hurries him)
//     update(dt, player) }                 the places and the masters, a step of the world
//   a master: { id, place, body, spot, bench, npc, targets, speaking(on), nod(), within(x, z, y, pad),
//     placeAt(x, z, facing, y?), home(), where() }
//
// Two ways to be heard: `sound(name, vol)` is the glue's (ascent.js: a name of the game's own, or an art's
// sound) — the masters' blows of work and the targets' thuds go through it; `sfx` is the game's own sound
// object (ui/audio.js), and it is what the PLACES are handed: each calls it by name as its builder wrote it —
// the doors' sfx.creak and sfx.shut, the knocking stone's sfx.grind(vol, seconds) and sfx.art('thud', vol).
// (Without `sfx` — a check's — the places are handed `sound`; the doors take either, the stone is then mute.)
//
// The targets are the places' own (the yard's pells and straw butt, Lady Basilia's straw men, a scorched
// post, a pillar): they take every blow, rock on their pivots and never fall — as the yard's pells always
// did. A pivot stands unturned in the world (each place turns what it carries inside it), so a blow tips it
// about the world's own x and z: away from the one who struck it.

const TAU = Math.PI * 2;
const turnToward = (now, want, max) => {
  let d = (want - now) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return now + Math.max(-max, Math.min(max, d));
};
const SEEN = 70; // past this he is not drawn (nor stepped)
const TURN = 2.6; // how fast he turns to the man he talks with, and back (rad a second)
const EYES = 1.45; // his eyes on a man's face: this high over the man's feet
// Turned from the work before her (to a man at her side or behind her), Lady Basilia stands back from her brazier, else
// her mantle, wide at its hem, sweeps through its bowl: BACK back once she is turned BACK_TURN (rad) from it, less as
// she is turned less — but never nearer a man than NEAR (his girth and her collider's: as near as he may stand to
// her), so a man stood close behind her is not stepped into. Only her body steps back; her collider and E stay put.
const BACK = { basilia: 0.2 };
const BACK_TURN = 0.6;
const NEAR = 0.65;

// The rects of the site plan that have walls round them (LAYOUT.masters): the house, the court (its walls
// stand outside its lines) and the hall, the workshop's room (with its walls) and its stair (with its walls,
// up to the stone's face). `y`, his feet, if known: the workshop is all under the ground, so a man is in it
// only under its ceiling, or on its stair — never on the ground over it (the room's rect lies under the wood,
// its ground a storey and more over the ceiling).
const L = LAYOUT.masters;
const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
export function insideWalls(x, z, y) {
  if (inRect(L.idonea.house, x, z)) return true;
  if (inRect(L.basilia.court, x, z, L.basilia.court.wall) || inRect(L.basilia.hall, x, z)) return true;
  const G = L.gervase;
  const R = G.room;
  if (inRect(R, x, z, R.wall) && (y === undefined || y < R.top)) return true;
  // the stair, from the room up to the stone's face: a man on it, not over it (its floor here, and a body)
  const S = G.stair;
  if (!(x > S.minX - S.wall && x < S.maxX + S.wall && z > S.minZ && z < G.stone.z)) return false;
  const k = S.axis === 'x' ? (x - S.minX) / (S.maxX - S.minX) : (z - S.minZ) / (S.maxZ - S.minZ);
  return y === undefined || y < S.y0 + (S.y1 - S.y0) * Math.min(1, Math.max(0, k)) + 1.5;
}

export function createMasters({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, sfx = null, fx }) {
  // The masters' own colliders go into the list BEFORE their places' (spliced in where the places' begin): a
  // man is pushed out of each collider in its turn, and each place puts its walls and furnishing after its
  // floor's things, so that they have the last word. Dame Idonea stands half a pace before her back shelves:
  // after hers, her collider would push a man squeezing behind her a fifth of a pace into them.
  let ownAt = colliders.length;
  const places = buildPlaces({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: sfx ?? sound, fx });
  const spots = [];
  const targets = [];
  const springs = [];
  let onStruck = null;
  const roomOf = (p) => insides.roomAt(p.x, p.y, p.z)?.id;

  function master(id) {
    const place = places[id];
    const post = place.post;
    const body = buildMasterBody(id);
    body.group.position.set(post.x, post.y, post.z);
    body.group.rotation.y = post.facing;
    scene.add(body.group);

    // where he stands is solid — under another storey (Dame Idonea's lectern, under her library), for his
    // own storey only (interiors.md Recipe 1: else he would stand in the way of a man on the floor above)
    const over = insides.groundAt(post.x, post.z); // (the topmost floor there)
    const storey = over > post.y + 1 ? { y0: post.y - 1, y1: Math.min(post.y + body.height + 0.3, over - 0.35) } : {};
    colliders.splice(ownAt++, 0, { x: post.x, z: post.z, r: 0.3, ...storey });

    // E: him, and the bench where his squires build their devices (off unless one waits there: ascent.js) —
    // each offered only in the room it stands in, if it stands in one (the place says so, else insides does:
    // Lady Basilia's bench is in her hall, 'hall-hall'; she stands out in her court)
    const room = post.room ?? roomOf(post);
    const spot = { id, label: `talk with ${masterWho(id)}`, x: post.x, y: post.y, z: post.z, radius: CONFIG.masters[id].reach, raise: body.height + 0.5, ...(room ? { room } : {}) };
    const b = place.bench;
    const benchRoom = b.room ?? roomOf(b);
    const bench = { id: `${id}-bench`, label: 'the workbench', x: b.x, y: b.y, z: b.z, facing: b.facing, radius: b.radius ?? 1.9, raise: 1.7, off: true, ...(benchRoom ? { room: benchRoom } : {}) };
    spots.push(spot, bench, ...place.spots);
    if (place.stone && !place.spots.includes(place.stone.spot)) spots.push(place.stone.spot);

    // ---- what may be struck at his place ----
    const mine = place.targets.map((p) => {
      const s = p.pivot ? { pivot: p.pivot, velX: 0, velZ: 0 } : null;
      if (s) springs.push(s);
      const t = {
        x: p.x,
        y: p.y, // (its floor: an art strikes it only from that storey — arts.js)
        z: p.z,
        r: p.r,
        top: p.top,
        kind: p.kind,
        master: id,
        alive: true, // (wood and straw and iron: it stands whatever is done to it)
        hostile: false,
        hit(damage, fromX, fromZ) {
          // it rocks away from the blow, harder for a harder one
          if (s) {
            const dx = t.x - fromX;
            const dz = t.z - fromZ;
            const d = Math.hypot(dx, dz) || 1;
            const k = Math.min(9, 3.2 + damage * 0.9);
            s.velX += (dz / d) * k;
            s.velZ += -(dx / d) * k;
          }
          if (damage > 0) sound('thud', Math.min(1, 0.5 + damage * 0.08));
          onStruck?.(t, damage);
          return true;
        },
      };
      targets.push(t);
      return t;
    });

    // ---- where he stands, and how he turns ----
    let at = { x: post.x, y: post.y, z: post.z };
    let facing = post.facing; // the way he stands when no one has his ear
    let speaking = false;
    let attending = null; // the man he is in talk with: { x, z }
    let away = false; // stood off his post by a scene of the glue's (the Coronation's mark, beside the stone)
    const nod = () => body.anim.nod?.();
    // Master Gervase works out in his glade, at a table his place draws only as a man comes near (within 45 of his
    // post, its work and awning with it: workshop.js show()): he is drawn when it is, never at work on nothing
    const table = id === 'gervase' ? place.group.getObjectByName('workshop-glade') : null;
    function placeAt(x, z, f, y = insides.groundAt(x, z)) {
      at = { x, y, z };
      facing = f;
      attending = null;
      away = Math.hypot(x - post.x, z - post.z) > 0.01;
      body.group.position.set(x, y, z);
      body.group.rotation.y = f;
    }
    // how far he may step back (against his facing) before a man at p is nearer him than NEAR — only a man behind
    // him, and less than NEAR to his side, gets nearer as he steps back
    function roomBehind(p) {
      const dx = p.x - at.x;
      const dz = p.z - at.z;
      const behind = -(dx * Math.sin(facing) + dz * Math.cos(facing));
      const aside = Math.abs(dx * Math.cos(facing) - dz * Math.sin(facing));
      if (behind <= 0 || aside >= NEAR) return Infinity;
      return Math.max(0, behind - Math.sqrt(NEAR * NEAR - aside * aside));
    }
    return {
      id,
      place,
      body,
      spot,
      bench,
      targets: mine,
      // for a talk staged by main.js talkTo(): where he stands (wherever that is now), and how he turns
      npc: {
        get x() {
          return at.x;
        },
        get z() {
          return at.z;
        },
        turnTo: (x, z) => (attending = { x, z }),
        turnBack: () => (attending = null),
        nod,
      },
      speaking: (on) => (speaking = !!on),
      nod,
      // is this spot at his place (a little over: `pad`)?
      within: (x, z, y, pad) => place.within(x, z, y, pad),
      // stood somewhere else for a while (the Coronation's mark, beside the stone), and put back after
      placeAt,
      home: () => placeAt(post.x, post.z, post.facing, post.y),
      where: () => ({ ...at, facing }),
      step(dt, p) {
        const d = Math.hypot(p.x - at.x, p.z - at.z);
        const far = d > SEEN || table?.visible === false;
        body.group.visible = !far;
        if (far) return;
        // he turns to the man he is talking with; else he stands as he stood
        const want = attending ? Math.atan2(attending.x - at.x, attending.z - at.z) : facing;
        body.group.rotation.y = turnToward(body.group.rotation.y, want, TURN * dt);
        // turned from his work, he stands back from it (BACK, above) — at his post only, where it stands
        const r = body.group.rotation.y - facing;
        const turned = Math.abs(Math.atan2(Math.sin(r), Math.cos(r)));
        const back = away ? 0 : Math.min((BACK[id] ?? 0) * Math.min(1, turned / BACK_TURN), roomBehind(p));
        body.group.position.set(at.x - Math.sin(facing) * back, at.y, at.z - Math.cos(facing) * back);
        const watching = d < CONFIG.masters[id].watch;
        // at his work only at his post, where its lectern, brazier or table stands: away from it, as he talks
        body.anim.update(dt, {
          ...(attending || speaking || away ? body.talk : body.idle),
          gaze: watching ? { x: p.x, y: p.y + EYES, z: p.z } : null,
          speak: speaking,
        });
        // a blow of his work landed (Master Gervase's mallet): as loud as it is near, as a neighbour's
        const kind = body.blow();
        if (kind) {
          const vol = Math.min(kind === 'tap' ? 0.5 : 1, Math.max(0, 1.15 - d / 14));
          if (vol > 0.05) sound(kind, vol);
        }
      },
    };
  }

  const handle = { places, spots, targets, inside: insideWalls, update };
  for (const id of MASTER_ORDER) handle[id] = master(id);
  Object.defineProperty(handle, 'onStruck', {
    set(fn) {
      onStruck = fn;
    },
  });

  function update(dt, player) {
    for (const id of MASTER_ORDER) places[id].update(dt, player);
    // the posts settle back upright (the dummy's own spring)
    for (const s of springs) {
      if (Math.abs(s.velX) + Math.abs(s.velZ) + Math.abs(s.pivot.rotation.x) + Math.abs(s.pivot.rotation.z) < 1e-4) continue;
      s.velX += (-s.pivot.rotation.x * 30 - s.velX * 4.6) * dt;
      s.velZ += (-s.pivot.rotation.z * 30 - s.velZ * 4.6) * dt;
      s.pivot.rotation.x += s.velX * dt;
      s.pivot.rotation.z += s.velZ * dt;
    }
    for (const id of MASTER_ORDER) handle[id].step(dt, player.pos);
  }

  return handle;
}
