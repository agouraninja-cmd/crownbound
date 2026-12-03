// Prints the numbers the player's guide quotes, read from the game's own
// config, as JSON — scripts/build-guide.py writes them into the document.
import { CONFIG } from '../src/state/config.js';
import { LAYOUT } from '../src/scene/layout.js';
import { HOUSEHOLDS } from '../src/folk/households.js';
import { VIRTUE_KEYS, describe } from '../src/state/substats.js';

// walk the dummy's diminishing-returns curve: [{ upTo, xp }], ending where it pays nothing
const dummy = [];
let xp = CONFIG.dummy.xpForHit(0);
for (let h = 1; h <= 500 && xp > 0; h++) {
  const next = CONFIG.dummy.xpForHit(h);
  if (next !== xp) {
    dummy.push({ upTo: h, xp });
    xp = next;
  }
}

// the Finer Virtues, worded as the game words them (src/state/substats.js describe)
const substats = {
  xpPerLevel: CONFIG.substats.xpPerLevel,
  virtues: VIRTUE_KEYS.map((v) => ({ key: v, rule: describe(v).rule, subs: CONFIG.substats.list[v].map((x) => ({ name: x.name, grows: x.grows, rule: describe(x.id).rule })) })),
};

const { realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, sage, voices } = CONFIG;
console.log(JSON.stringify({ realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, sage: { model: sage.model, maxCents: sage.maxCents }, voices: { perDay: voices.perDay, maxCents: voices.maxCents, memory: voices.memory }, dummy, substats, houses: LAYOUT.houses.length, villagers: HOUSEHOLDS.map((h) => ({ id: h.id, name: h.name, title: h.title })) }));
