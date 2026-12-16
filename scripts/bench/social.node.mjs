// Run with node scripts/bench/social.node.mjs. Exercise the same choices
// as the campus dialog, serializing the save between interactions.
import assert from 'node:assert/strict';
import { PATH_ORDER } from '../../src/state/paths.js';

globalThis.localStorage = { getItem: () => null };
const { CHAPTERS, STORIES, STORY_FOR_PATH, WATCH, socialAction, studentPlace } = await import('../../src/scene/campus/chapterLife.js');
let state = {}, snapshot = '{}', mark, guided;
async function choose(spot, ...answers) {
  await socialAction(spot, {
    state, save() { snapshot = JSON.stringify(state); },
    menu({ choices }) {
      const pick = answers.shift();
      assert(pick === null || choices.some(c => c.id === pick), 'missing choice ' + pick);
      return pick;
    },
    mark(target) { mark = target; }, guide(hall) { guided = hall; }, toast() {},
  });
  assert.equal(answers.length, 0);
  state = JSON.parse(snapshot);
}

assert.equal(new Set(CHAPTERS.map(h => h.id)).size, 10);
for (const kind of ['Fraternity', 'Sorority']) {
  assert.deepEqual(CHAPTERS.filter(h => h.kind === kind).map(h => h.path), PATH_ORDER);
}
for (const house of CHAPTERS) {
  const { side } = house;
  const story = STORY_FOR_PATH[house.path];
  await choose({ house }, 'join');
  assert.equal(state.campusLife.chapters[house.id], 'member');
  assert.equal(state.campusLife.errand, undefined);
  await choose({ house }, 'dare');
  assert.deepEqual(mark, studentPlace(story, side));
  await choose({ house }, 'cancel');
  assert.equal(state.campusLife.errand, undefined);
  assert.equal(state.campusLife.chapters[house.id], 'member');
  await choose({ house }, 'dare');
  await choose({ story, side }, 'joke', null);
  assert.equal(state.campusLife.errand, house.id);
  await choose({ story, side }, 'joke', String(side));
  assert.equal(state.campusLife.errand, undefined);
  assert.equal(state.campusLife.chapters[house.id], 'cheer');
}

for (const [i, story] of STORIES.entries()) {
  const side = i % 2;
  await choose({ story, side }, 'listen');
  await choose({ story, side }, 'find');
  assert.equal(state.campusLife.friends[story.id].choice, undefined);
  await choose({ story, side: 1 - side }, 'listen', null);
  await choose({ story, side }, String(side));
  assert.equal(state.campusLife.friends[story.id].choice, side);
}

for (const watch of WATCH) {
  await choose({ watch }, 'tech', 'cs');
  assert.equal(guided, 'cs');
  await choose({ watch }, 'first');
  assert.equal(guided, 'en');
}
assert.deepEqual(Object.keys(state), ['campusLife']);
console.log('House Row, welcome jokes, friendship stories and campus watch passed.');
