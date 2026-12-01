import { CONFIG } from '../state/config.js';
import { heroName, folkMet } from '../state/state.js';

// What the miller says the first time he is come near: who he is, and the two
// ways he pays — a bounty on the granary's rats, a wage for work on his strip —
// and that his coin is only coin (the sacred rule, told by the man who pays).
// A script for the speech box (ui/talk.js); main.js stages it (`meetMiller`).
// It was a card of its own until 2026-12-01 (the owner: "have the miller
// actually talk to you instead of the text pop up").
//
// He says thee and thou, as he did on his card; the player's own lines are
// plain, as they are with the folk. Every number is read from config.js as it
// is said. A line is kept to about 118 letters (two rows of the box). He has
// no name of his own: the box calls him the miller.

const WHO = 'The miller';
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const count = (n) => WORDS[n] ?? String(n);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export async function introduce(t) {
  const village = CONFIG.realm.village;
  const R = CONFIG.rewards;
  const F = CONFIG.farm;
  const rats = CONFIG.rats.count;
  const name = heroName();

  // he knows the face: everyone has heard of the newcomer in the hovel by the fire
  const opening = name
    ? `Hold there — ${name}, is it? ${folkMet('flaxwife') ? 'Mabel said as much.' : 'Word travels.'} The one from the hovel by the fire.`
    : 'Hold there, friend — I know that face. Thou art the one from the hovel by the fire.';
  const first = await t.say(WHO, opening, {
    aside: 'A broad man in a floury smock dusts off his hands and looks thee over.',
    replies: ['That I am. And who might you be?', 'Word travels fast here.'],
  });
  if (first === 1) await t.say(WHO, 'In a village this size, friend, a new face is news for a week.');
  await t.say(WHO, `I am the miller. Every ear of wheat in ${village} comes to my granary in the end.`);

  // the rats
  const r = await t.say(WHO, `And where the grain goes, the rats follow. I pay ${R.ratCoins} coins a tail for every one laid low.`, {
    replies: ['Where do I find them?', `${cap(count(R.ratCoins))} coins a tail — I’ll take that.`],
  });
  if (r === 0) await t.say(WHO, `Round the granary yonder — ${count(rats)} of them, bold as bishops. They are back by morning, so the offer never grows old.`);
  else await t.say(WHO, 'Good. Mind their teeth — they bite. And they are back by morning, so the offer never grows old.');

  // the strip
  const s = await t.say(WHO, 'I have a strip of wheat besides, out along the cart track to the north-east, and too few hands for it.', {
    replies: ['What would I do there?', 'What does it pay?'],
  });
  if (s === 0) {
    await t.say(WHO, 'One job a day, each in its turn — till, sow, weed, reap. The plough lies by the gate, if thy back is up to it.');
    await t.say(WHO, `${F.wage} coins for the day’s work, and ${F.harvestPay} when the harvest is in.`);
  } else {
    await t.say(WHO, `${F.wage} coins for the day’s work, ${F.harvestPay} when the harvest is in. One job a day, each in its turn — till, sow, weed, reap.`);
  }

  // and what coin is not
  await t.say(WHO, 'Honest coin, mind, and nothing more. My wage will fill thy purse — it will not make thee a better man.', {
    aside: 'He taps his chest with a floury finger.',
  });
  await t.say(WHO, 'That is thine own work.', { replies: ['Well met, miller.'] });
  await t.say(WHO, 'Well met. Come and tell me the tally of tails any day — I’m about the yard from dawn till dark.');
}

// told after he has had his say, however it ended (the card's old footer)
export const after = () => 'Press E beside the miller on any day for the tally of tails. The Map (M) shows the way to his strip.';
