// Prints the numbers the player's guide quotes, read from the game's own
// config, as JSON — scripts/build-guide.py writes them into the document.
import { CONFIG } from '../src/state/config.js';
import { LAYOUT } from '../src/scene/layout.js';
import { HOUSEHOLDS } from '../src/folk/households.js';
import { CAMPUSES, RING, MAJORS, CLASSES, ROOMS, HALLS, PATHS, GEN_ED, genEdCodes } from '../src/school/catalogue.js';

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

// Highstrand University, as the catalogue has it: the ten peaks round their ring and what is taught there
const university = {
  peaks: RING.map((id) => ({ id, name: CAMPUSES[id].name, plain: CAMPUSES[id].plain, about: CAMPUSES[id].about })),
  majors: MAJORS.filter((m) => m.open).length,
  classes: CLASSES.length,
  rooms: Object.keys(ROOMS).length,
  halls: Object.keys(HALLS).length,
  paths: PATHS.length,
  genEd: genEdCodes(),
  genEdWhere: GEN_ED.where,
  test: CONFIG.school.test,
  // the Great Theater's programme: each show's title and what it is
  shows: CONFIG.theater.shows.map((s) => ({ title: s.title, what: s.what })),
  sitting: CONFIG.theater.sitting,
};

const { realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, sage, voices, lock, travel } = CONFIG;
console.log(JSON.stringify({ realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, lock, university, travel: { horse: travel.horse, ride: travel.ride, blimp: travel.blimp, seconds: travel.seconds }, sage: { model: sage.model, maxCents: sage.maxCents }, voices: { perDay: voices.perDay, maxCents: voices.maxCents, memory: voices.memory }, dummy, houses: LAYOUT.houses.length, villagers: HOUSEHOLDS.map((h) => ({ id: h.id, name: h.name, title: h.title })) }));
