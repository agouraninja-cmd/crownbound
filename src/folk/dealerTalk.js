import { runTalk } from '../ui/talk.js';
import { CONFIG } from '../state/config.js';
import { getState, ownsHorse, horseName, heroName, folkMet, meetFolk } from '../state/state.js';

// Hugh, the horse dealer of Martia: his yard in the Foregate, outside the
// city's south gate, where the road leaves for the Grimfells. He sells the one thing the
// road north asks for — a horse, the fastest way up to Highstrand University
// (the owner, 2026-12-02). Coins only, and once: the sacred rule holds — the
// horse is comfort and speed, never virtue.
//
//   dealerTalk({ onVoice, buy }) → Promise   buy(name) → { ok, why } (state.js buyHorse)

export const DEALER = { name: 'Hugh', trade: 'The horse dealer' };

export function dealerTalk({ onVoice, buy }) {
  return runTalk(
    async (t) => {
      const knew = folkMet('dealer');
      let who = knew ? DEALER.name : DEALER.trade; // called by his trade until he has named himself
      const say = (text, opts) => t.say(who, text, opts);
      const price = CONFIG.travel.horse.price;
      if (!knew) {
        await say('A new face! Come for a horse, or come to look? Looking’s free — and so is the advice.');
        who = DEALER.name;
        await say('I’m Hugh. I’ve sold horses to half the county, and bought most of them back again. Honest beasts, honest prices.');
        meetFolk('dealer', `Met Hugh, the horse dealer at ${CONFIG.realm.city}`); // (state.js's migrate() keeps an older save's line in step with these words)
      }
      if (ownsHorse()) {
        const name = horseName();
        await say(`How’s ${name ?? 'that mare of yours'}? Keep her shod and watered and she’ll carry you up the Grimfells and back all year.`);
        await say(`Want her dressed up for show? The smith on the Strip in ${CONFIG.realm.city} makes horse armor. She’ll look grand.`);
        return;
      }
      await say('Here’s the one for you: the bay mare in the end stall. Steady, sure-footed on the fell roads, doesn’t spook at sheep.');
      await say('On foot, the road up to the university is a long, hard day. On her back, it’s a pleasant ride.');
      const coins = getState().coins; // (the price rides with the question: a speech-box line stays within ~118 letters)
      const r = await say(`${price} coins, saddle and bridle in. What do you say?`, { replies: [`Buy her — ${price} coins (you have ${coins})`, 'Not today'] });
      if (r === 1) {
        await say('Fair enough. She’ll be here. Most good things are worth coming back for.');
        return;
      }
      if (coins < price) {
        await say(`You’re ${price - coins} coins short, friend. Honest work fills a purse — come back when yours is heavier.`);
        return;
      }
      const name = await t.say(DEALER.name, 'Sold! She’s yours. What will you call her?', { ask: { lead: 'Her name is', max: 20, placeholder: 'a name', optional: true, button: 'Name her' } });
      const res = buy(name);
      if (!res.ok) {
        await say(res.why === 'coins' ? 'Hm — your purse says otherwise. Come back when it’s fuller.' : 'You already have a horse, friend!');
        return;
      }
      await say(`${name ? `${name} — a fine name.` : 'She’ll tell you her name in time.'} Take care of her, ${heroName() || 'friend'}, and she’ll take care of you.`);
      await say('My lad will bring her out to the rail, saddled. Home is an easy canter; the road north leaves past the signpost.');
    },
    { onVoice, you: () => heroName() || 'You' }
  );
}
