// Walk the actual room colliders, including the people in the way. E must
// select each person or instrument from at least one reachable position.
import './ascent-dom.mjs';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createHideouts } from '../../src/martia/hideouts.js';
import { residents } from '../../src/martia/meetings.js';
import { solidAt } from '../../src/combat/bump.js';
import { artsOf } from '../../src/state/paths.js';
import { checkLines } from './martia-words.mjs';

const clock = { x: 127, z: -84, facing: Math.PI / 2 };
const scene = new THREE.Scene();
const learned = {};
const player = {
  mode: 'normal', pos: new THREE.Vector3(clock.x + 3.6, 0, clock.z), facing: 0,
  mesh: { group: new THREE.Group() }, gravityScale: 1,
  faceToward() {}, startArt() {},
};
scene.add(player.mesh.group);
let talk, script;
const ctx = {
  scene, player, city: { sites: { strip: { places: { clock } } }, holds: () => true },
  state: { getState: () => ({ training: { learned } }) },
  orbitCam: { setView() {}, getView: () => ({ yaw: 0, pitch: .15, dist: 4 }) },
  sfx: { creak() {}, art() {}, strike() {}, learned() {}, glassNote(n) { script.notes.push(n); } },
  talkTo: (_, run) => { talk = run(); },
  runTalk: run => run(script),
  toast() {}, seated: () => false, fade: async () => true,
  later: (_, run) => run(),
  moveTo: ({ x, z }) => player.pos.set(x, player.groundAt?.(x, z) ?? 0, z),
};
const game = createHideouts(ctx, () => {}, () => false);
const settle = () => new Promise(resolve => setImmediate(resolve));

function flood(expected) {
  const { id, spawn, colliders, targets, actors } = game.room;
  assert(!solidAt(colliders, spawn.x, spawn.z, .35), id + ' spawn blocked');
  for (const [name, person] of Object.entries(actors)) {
    const point = targets.find(t => t.id === name);
    assert(Math.hypot(point.x - person.x, point.z - person.z) < .05, name + ' away from talk point');
  }
  const reached = new Map(), visited = new Set();
  const queue = [[0, 0]];
  // All four directions are reversible. A path from spawn to every stop
  // gives a path from each one back to the stairs or the return spell.
  for (let i = 0; i < queue.length; i++) {
    const [u, v] = queue[i];
    const tile = u * 1024 + v;
    if (visited.has(tile)) continue;
    visited.add(tile);
    const x = spawn.x + u / 5, z = spawn.z + v / 5;
    if (solidAt(colliders, x, z, .35)) continue;
    assert(Math.abs(u) < 150 && Math.abs(v) < 170, id + ' boundary is open');
    ctx.moveTo({ x, z });
    const stop = game.nearest();
    if (stop && !reached.has(stop.id)) {
      assert(stop.label, stop.id + ' has no interaction label');
      reached.set(stop.id, { x, z });
    }
    queue.push([u - 1, v], [u + 1, v], [u, v - 1], [u, v + 1]);
  }
  assert.deepEqual([...reached.keys()].sort(), expected.split(' ').sort(), id + ' reachable actions');
  console.log(id, 'reachable', [...reached.keys()].join(', '));
  return key => {
    ctx.moveTo(reached.get(key));
    assert.equal(game.nearest().id, key);
    assert(game.interact(game.nearest()));
  };
}

// Play through E with the real dialogue and scene effects. For music the
// answer comes from the demonstrated notes, never from a fixed melody.
async function choose(use, id, ...answers) {
  const lines = [], tune = [], notes = [];
  talk = null;
  script = {
    notes,
    async say(who, line, { replies, until } = {}) {
      lines.push(line);
      checkLines([line], { where: who });
      if (until) tune.push(line);
      if (!replies) return until;
      checkLines(replies, { max: 60, where: who });
      let answer = answers.shift();
      if (answer === 'miss') answer = (replies.indexOf(tune.shift()) + 1) % 3;
      if (answer === undefined) answer = replies.indexOf(tune.shift());
      assert(answer >= 0 && answer < replies.length, id + ' missing reply to ' + line);
      return answer;
    },
  };
  use(id);
  assert(talk, id + ' did not start a conversation');
  await talk;
  assert(!answers.length, id + ' skipped replies');
  game.update(.1);
  return { lines, notes };
}

async function checkRoom(id, expected) {
  await settle();
  const room = game.room;
  assert.equal(room?.id, id);
  assert.equal(player.mesh.group.parent, room.scene);
  assert.equal(player.gravityScale, id === 'meric' ? .34 : 1);
  if (id === 'wizard') {
    // Walk from the landing to the seal and back, with no interaction along the way.
    const { x, z } = player.pos;
    assert(player.pos.y > 2.5 && !game.nearest(), 'enter on the upper landing');
    const heights = [];
    for (let at = z; at >= clock.z + 1; at -= .1) {
      assert(!solidAt(room.colliders, x, at, .35), 'stair blocked');
      const y = player.groundAt(x, at);
      const step = (heights.at(-1) ?? y) - y;
      assert(step >= 0 && step <= .21, 'stair too high to climb back');
      heights.push(y);
    }
    assert.equal(heights.at(-1), 0);
    assert(new Set(heights).size >= 14, 'missing stair treads');
    const exit = room.targets.find(t => t.id === 'exit');
    assert.equal(exit.y, player.pos.y);
    const use = flood('exit seal');
    use('seal');
    assert(!room.opened, 'seal must require a learned spell');
    learned[artsOf('wizard')[0].id] = true;
    use('seal');
    assert(room.opened);
  }
  const use = flood(expected);
  for (const key of Object.keys(room.actors)) {
    const { lines } = await choose(use, key, 0, 0, 1);
    assert.deepEqual(lines, [residents[key].line, ...residents[key].answers]);
  }
  if (id === 'wizard') {
    for (let i = 0; i < 3; i++) {
      await choose(use, 'orrery', i);
      for (let j = 0; j < 3; j++) await choose(use, 'cauldron', i, j);
    }
    assert.equal(room.brews.size, 6);
    await choose(use, 'chimes', 0, 'miss');
    assert.equal(room.round ?? 0, 0);
    for (let length = 3; length <= 6; length++) {
      const { notes } = await choose(use, 'chimes', 0);
      assert.equal(notes.length, 2 * length);
      assert.deepEqual(notes.slice(0, length), notes.slice(length));
      assert.equal(room.round, length - 2);
    }
  } else if (id === 'dragic') {
    await choose(use, 'mirror', 0);
    for (let i = 0; i < 20; i++) game.update(.1);
    await choose(use, 'mirror', 1);
  } else {
    for (const [choice, gravity] of [.2, .62, .34].entries()) {
      await choose(use, 'spring', choice);
      assert.equal(player.gravityScale, gravity);
    }
  }
  room.scene.updateMatrixWorld();
  room.scene.traverse(o => {
    assert(o.matrixWorld.elements.every(Number.isFinite), id + ' invalid pose ' + o.name);
    if (o.geometry) assert(o.geometry.attributes.position.array.every(Number.isFinite), id + ' invalid geometry ' + o.name);
  });
  use('exit');
  await settle();
  assert.equal(game.room, null);
  assert.equal(player.gravityScale, 1);
  assert.equal(player.mesh.group.parent, scene);
  assert(Math.hypot(player.pos.x - clock.x - 3.6, player.pos.z - clock.z) < .01, id + ' wrong return point');
}

assert.equal(game.nearest().id, 'tower');
assert(game.interact(game.nearest()));
await checkRoom('wizard', 'exit wizard1 wizard2 orrery cauldron chimes');
assert(game.fromForge({ ...player.pos, facing: 0 }));
await checkRoom('dragic', 'exit dragic1 dragic2 mirror');
assert(!game.veil(), 'unlearned Meric spell');
learned[artsOf('meric')[0].id] = true;
assert(game.veil());
await checkRoom('meric', 'exit meric1 meric2 meric3 spring');
console.log('All meeting rooms enclosed. Every stop and return reachable.');
