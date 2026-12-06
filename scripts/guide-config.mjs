// Prints the numbers the player's guide quotes, read from the game's own
// config, as JSON — scripts/build-guide.py writes them into the document.
import { CONFIG } from '../src/state/config.js';
import { LAYOUT } from '../src/scene/layout.js';
import { HOUSEHOLDS } from '../src/folk/households.js';
import { PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, ARTS, artsOf } from '../src/state/paths.js';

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

// the Four Paths (v5): each path's virtue, and its arts in the order Sir Warin teaches them
// (`great`: a wizard's spell that wants his spellcaster even once he is a Knight)
const pathList = PATH_ORDER.map((id) => ({
  id,
  name: PATHS[id].name,
  virtue: PATHS[id].virtue,
  arts: artsOf(id).map((a) => ({ name: a.name, level: a.level, slot: a.slot, great: id === 'wizard' && !a.cast.hands })),
  // the arts with no number key: F with a spellcaster in hand ('basic'), F in the air ('air')
  basic: ARTS.find((a) => a.path === id && a.slot === 'basic')?.name ?? null,
  air: ARTS.find((a) => a.path === id && a.slot === 'air')?.name ?? null,
}));
const foci = FOCUS_ORDER.map((id) => ({ id, name: FOCI[id].name, power: FOCI[id].power, cooldown: FOCI[id].cooldown, cost: FOCI[id].cost }));

const { realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, sage, voices, lock, travel, paths, arc, knight } = CONFIG;
console.log(JSON.stringify({ realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, lock, travel: { horse: travel.horse, ride: travel.ride }, sage: { model: sage.model, maxCents: sage.maxCents }, voices: { perDay: voices.perDay, maxCents: voices.maxCents, memory: voices.memory }, dummy, houses: LAYOUT.houses.length, villagers: HOUSEHOLDS.map((h) => ({ id: h.id, name: h.name, title: h.title })), paths, arc, knight, pathList, foci }));
