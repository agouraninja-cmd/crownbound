// node scripts/bench/center.node.mjs
import assert from 'node:assert/strict';
import { CONFIG } from '../../src/state/config.js';
import {
  BOUTS, SPELLS, LIGHT, startBout, playTurn, intent, itemFor, collectPrizes,
} from '../../src/scene/campus/sparring.js';

// Explore all legal turns. Each contest must be winnable and must end even
// if a player only blocks. A completed contest cannot produce more turns.
for (const bout of BOUTS) {
  const outcomes = { win: 0, loss: 0 };
  function visit(state) {
    Object.freeze(state);
    assert(state.turn <= bout.cues.length && state.light >= 0 && state.light <= LIGHT);
    assert(state.focus >= 0 && state.focus <= 2);
    if (state.result) {
      outcomes[state.result]++;
      assert.equal(playTurn(bout, state, 'spark'), null);
      if (state.result === 'win') {
        assert(state.light > 0 && state.strength === 0);
        assert.equal(state.rival, bout.rivals.length - 1);
      } else assert(!state.light || state.turn === bout.cues.length);
      return;
    }
    assert(intent(bout, state));
    for (const { id } of SPELLS) {
      const step = playTurn(bout, state, id);
      if (id === 'nova' && state.focus < 2) {
        assert.equal(step, null);
        continue;
      }
      const { next, reflected, hit } = step;
      assert.equal(next.turn, state.turn + 1);
      if (id === 'ward') assert.equal(next.light, state.light);
      if (id === 'nova') assert.equal(next.focus, 0);
      if (reflected) {
        assert.equal(hit, 0);
        assert.equal(next.light, Math.max(0, state.light - 2));
      }
      visit(next);
    }
  }
  visit(startBout(bout));
  assert(outcomes.win && outcomes.loss, bout.id);
  console.log(bout.name, outcomes);
}

// Old saves, earned rewards below rank, a later promotion and return visits.
const state = { rank: 'Peasant', shop: { owned: [] } };
assert.deepEqual(collectPrizes(state), []);
state.studentCenter = { wins: BOUTS.map(bout => bout.id) };
assert.equal(collectPrizes(state).length, 1);
assert.deepEqual(state.shop.owned, ['cudgel']);
const restored = JSON.parse(JSON.stringify(state));
for (const { title } of CONFIG.ranks) {
  restored.rank = title;
  collectPrizes(restored);
  for (const bout of BOUTS) {
    const item = itemFor(bout);
    assert.equal(item.category, 'hand');
    if (item.minRank === title) assert(restored.shop.owned.includes(item.id));
  }
  assert.deepEqual(collectPrizes(restored), []);
}
assert.deepEqual(restored.shop.owned, BOUTS.map(bout => bout.prize));
