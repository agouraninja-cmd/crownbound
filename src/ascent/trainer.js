import { CONFIG } from '../state/config.js';
import { LAYOUT } from '../scene/layout.js';
import { buildTrainingYard, buildKnight } from '../scene/trainingYard.js';

// Sir Warin and his yard, in the world (v5): the training yard north-west of the green
// (its rails, pells, straw butt, workbench and tent are src/scene/trainingYard.js)
// stood on its ground, and the knight who keeps it stood at his post — at every
// hour: most sittings are evening ones, and a man who comes to learn should
// find his teacher. He watches whoever comes near, turns to the one he talks
// with, and his head works while his lines are said. What he SAYS is
// trainerTalk.js; when, and what follows, is ascent.js.
//
// The pells and the butt are TARGETS for the arts (src/combat/arts.js): they
// take every blow, rock on their posts, and never fall.

const TAU = Math.PI * 2;
const turnToward = (now, want, max) => {
  let d = (want - now) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return now + Math.max(-max, Math.min(max, d));
};

export function createTrainer({ scene, colliders, groundAt, sound, fx }) {
  const yard = buildTrainingYard({ ...LAYOUT.drill, terrainHeight: groundAt, seed: 4117 });
  yard.group.name = 'training-yard';
  scene.add(yard.group);
  for (const c of yard.colliders) colliders.push(c);

  // ---- the knight, at his post ----
  const knight = buildKnight({ seed: 77 });
  const post = yard.post;
  const home = post.facing;
  knight.group.position.set(post.x, groundAt(post.x, post.z), post.z);
  knight.group.rotation.y = home;
  scene.add(knight.group);
  colliders.push({ x: post.x, z: post.z, r: 0.3 });
  let want = home; // the way he would be turned
  let speaking = false;
  let attending = null; // the man he is in talk with: { x, z }

  // ---- what may be struck: three pells and the straw butt ----
  const springs = [];
  let onStruck = null;
  const targets = [...yard.pells.map((p) => ({ ...p, kind: 'pell' })), { ...yard.butt, kind: 'butt' }].map((p) => {
    const s = { pivot: p.pivot, velX: 0, velZ: 0 };
    springs.push(s);
    const t = {
      x: p.x,
      z: p.z,
      r: p.r,
      top: p.top,
      kind: p.kind,
      alive: true, // (wood and straw: it stands whatever is done to it)
      hostile: false,
      yard: true,
      hit(damage, fromX, fromZ) {
        // the post rocks away from the blow, harder for a harder one
        const dx = t.x - fromX;
        const dz = t.z - fromZ;
        const d = Math.hypot(dx, dz) || 1;
        const k = Math.min(9, 3.2 + damage * 0.9);
        s.velX += (dz / d) * k;
        s.velZ += -(dx / d) * k;
        if (damage > 0) sound('thud', Math.min(1, 0.5 + damage * 0.08));
        onStruck?.(t, damage);
        return true;
      },
    };
    return t;
  });

  // ---- where E is offered ----
  const spot = { id: 'warin', x: post.x, z: post.z, radius: CONFIG.knight.reach, raise: (knight.height ?? 1.75) + 0.5 };
  const bench = { id: 'bench', x: yard.bench.x, z: yard.bench.z, facing: yard.bench.facing, radius: 1.9, raise: 1.7, off: true };

  let puff = 0;
  function update(dt, playerPos) {
    // the pells settle back upright (the dummy's own spring)
    for (const s of springs) {
      if (Math.abs(s.velX) + Math.abs(s.velZ) + Math.abs(s.pivot.rotation.x) + Math.abs(s.pivot.rotation.z) < 1e-4) continue;
      s.velX += (-s.pivot.rotation.x * 30 - s.velX * 4.6) * dt;
      s.velZ += (-s.pivot.rotation.z * 30 - s.velZ * 4.6) * dt;
      s.pivot.rotation.x += s.velX * dt;
      s.pivot.rotation.z += s.velZ * dt;
    }

    const dx = playerPos.x - post.x;
    const dz = playerPos.z - post.z;
    const d = Math.hypot(dx, dz);
    const far = d > 70;
    knight.group.visible = !far;
    if (far) return;
    // he turns to the man he is talking with; else he stands as he stood
    want = attending ? Math.atan2(attending.x - post.x, attending.z - post.z) : home;
    knight.group.rotation.y = turnToward(knight.group.rotation.y, want, 2.6 * dt);
    const watching = d < CONFIG.knight.watch;
    knight.anim.update(dt, {
      gaze: watching ? { x: playerPos.x, y: playerPos.y + 1.45, z: playerPos.z } : null,
      speak: speaking,
    });

    // the brazier by his tent: a little fire, always
    const b = yard.brazier;
    if (b && fx && d < 45) {
      puff -= dt;
      while (puff <= 0) {
        puff += 0.09;
        fx.flame(b.x + (Math.random() - 0.5) * 0.14, b.y, b.z + (Math.random() - 0.5) * 0.14, 0, 0, 0.22, 'fire');
      }
    }
  }

  return {
    yard,
    knight,
    spot,
    bench,
    targets,
    update,
    // for a talk staged by main.js talkTo(): where he stands, and how he turns
    npc: {
      x: post.x,
      z: post.z,
      turnTo: (x, z) => (attending = { x, z }),
      turnBack: () => (attending = null),
      nod: () => knight.anim.nod?.(),
    },
    speaking: (on) => (speaking = !!on),
    nod: () => knight.anim.nod?.(),
    set onStruck(fn) {
      onStruck = fn;
    },
    // is this spot within the yard's rails (a little over)?
    within(x, z, pad = 1.5) {
      const D = LAYOUT.drill;
      return Math.abs(x - D.x) < D.halfX + pad && Math.abs(z - D.z) < D.halfZ + pad;
    },
  };
}
