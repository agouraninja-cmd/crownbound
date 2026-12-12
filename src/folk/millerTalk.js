import { CONFIG } from '../state/config.js';
import { heroName, folkMet } from '../state/state.js';

// What the miller says the first time he is come near: who he is, the one
// way he pays (a bounty on the granary's rats), whose wheat it is he grinds (Roger the farmer's: field work is Roger's to give),
// and that his coin is only coin (the sacred rule, told by the man who pays).
// A script for the speech box (ui/talk.js); main.js stages it (`meetMiller`).
// It was a card of its own until 2026-12-01 (the owner: "have the miller
// actually talk to you instead of the text pop up").
//
// He speaks plain modern English, as every villager and the narrator do: no
// thee, thou or old words (changed 2026-12-02 at the owner's request: "cut the
// old english vocabulary turn it to modern, its too confusing" — don't put
// them back). Every number is read from config.js as it is said. A line is
// kept to about 118 letters (two rows of the box). He has no name of his own:
// the box calls him the miller.

const WHO = 'The miller';
const FARMER = CONFIG.folk.farmer.name; // whose wheat he grinds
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
    ? `Hold on — ${name}, is it? ${folkMet('flaxwife') ? 'Mabel said as much.' : 'Word travels.'} The one from the hovel by the fire.`
    : 'Hold on, friend — I know that face. You’re the one from the hovel by the fire.';
  const first = await t.say(WHO, opening, {
    aside: 'A broad man in a floury smock dusts off his hands and looks you over.',
    replies: ['I am. And who are you?', 'Word travels fast here.'],
  });
  if (first === 1) await t.say(WHO, 'In a village this size, friend, a new face is news for a week.');
  await t.say(WHO, `I’m the miller. Every ear of wheat in ${village} comes to my granary in the end.`);

  // the rats
  const r = await t.say(WHO, `And where the grain goes, the rats follow. I pay ${R.ratCoins} coins a tail for every one you kill.`, {
    replies: ['Where do I find them?', `${cap(count(R.ratCoins))} coins a tail — I’ll take that.`],
  });
  if (r === 0) await t.say(WHO, `All around the granary — ${count(rats)} of them, bold as bishops. They’re back every morning, so the offer never runs out.`);
  else await t.say(WHO, 'Good. Watch their teeth — they bite. And they’re back every morning, so the offer never runs out.');

  // the wheat field: not his — Roger the farmer's, whose wheat he grinds
  const s = await t.say(WHO, `The wheat itself is ${FARMER} the farmer’s: the fenced field out along the cart track to the north-east. I only grind it.`, {
    replies: ['Is there work on it?', 'What does he pay?'],
  });
  if (s === 0) {
    await t.say(WHO, `Ask ${FARMER}. He wants a hand, and he’ll teach one: one job a day, each in its turn — till, sow, weed, reap.`);
    await t.say(WHO, `${F.wage} coins for a day’s work, they say, and ${F.harvestPay} when the harvest is in.`);
    await t.say(WHO, 'He’s a hard master, mind. He’ll mend your mistake once and tell you why. Make it twice and you’re off his field.');
  } else {
    await t.say(WHO, `${F.wage} coins for a day’s work, they say, and ${F.harvestPay} when the harvest is in. Ask him. He teaches a hand before he trusts one.`);
  }

  // and what coin is not
  await t.say(WHO, 'Honest coin, mind you, and nothing more. My wages will fill your purse — they won’t make you a better man.', {
    aside: 'He taps his chest with a floury finger.',
  });
  await t.say(WHO, 'That’s your own work.', { replies: ['Good to meet you, miller.'] });
  await t.say(WHO, 'Likewise. Come and tell me your tally of tails any day — I’m around the yard from dawn till dark.');
}

// told after he has had his say, however it ended (the card's old footer)
export const after = () => 'Press E beside the miller on any day for the tally of tails. The Map (M) shows the way to the wheat field.';
