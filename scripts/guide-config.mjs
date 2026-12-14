// Prints the numbers the player's guide quotes, read from the game's own
// config, as JSON — scripts/build-guide.py writes them into the document.
import { CONFIG, MASTER_ORDER, masterWho } from '../src/state/config.js';
import { LAYOUT } from '../src/scene/layout.js';
import { HOUSEHOLDS } from '../src/folk/households.js';
import { RULES, FARMING_JOBS, rulesOf } from '../src/state/farming.js';
import { CAMPUSES, RING, MAJORS, CLASSES, ROOMS, HALLS, PATHS, GEN_ED, genEdCodes } from '../src/school/catalogue.js';
import { TUTORS } from '../src/school/tutors.js';
// (the catalogue's PATHS are the roads to a licensed profession; the five paths of the arts are named apart)
import { PATHS as ART_PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, ARTS, artsOf, artById, inWords } from '../src/state/paths.js';
// the masters' own words for where each one trains (src/ascent/mentorTalk.js homeOf reads the same): the
// voices need no page to load, as mentorTalk.js (through state.js) does
import { VOICE as warin } from '../src/ascent/voices/warin.js';
import { VOICE as idonea } from '../src/ascent/voices/idonea.js';
import { VOICE as gervase } from '../src/ascent/voices/gervase.js';
import { VOICE as basilia } from '../src/ascent/voices/basilia.js';
import { VOICE as oswin } from '../src/ascent/voices/oswin.js';

// The Five Masters: each one's name, kind and where he trains — never the workshop under Master
// Gervase's glade, which is shown only to his own squire (the voices' `home` never names it)
const VOICES = { warin, idonea, gervase, basilia, oswin };
const masters = MASTER_ORDER.map((id) => ({ id, who: masterWho(id), path: CONFIG.masters[id].path, home: VOICES[id].home }));

// the five paths of the arts: each path's virtue, and its arts in the order they are taught (`tell`: what
// the art does, as the Character page tells it; `flies`: how far a thing it looses flies, in words, read
// from the art's own row)
const pathList = PATH_ORDER.map((id) => ({
  id,
  name: ART_PATHS[id].name,
  virtue: ART_PATHS[id].virtue,
  arts: artsOf(id).map((a) => ({ id: a.id, name: a.name, level: a.level, slot: a.slot, tell: a.tell, flies: a.does.find((piece) => piece.kind === 'bolt')?.range ? inWords(a.does.find((piece) => piece.kind === 'bolt').range) : null })),
  // the arts with no number key: F with a spellcaster in hand ('basic'), F in the air ('air' — his once
  // the art it comes with, `airWith`, is learned)
  basic: ARTS.find((a) => a.path === id && a.slot === 'basic')?.name ?? null,
  air: ARTS.find((a) => a.path === id && a.slot === 'air')?.name ?? null,
  airWith: artById(ARTS.find((a) => a.path === id && a.slot === 'air')?.with)?.name ?? null,
}));
// what each art does, piece by piece, as its own row has it (the guide quotes the dragic's and the meric's numbers from these)
const artPieces = Object.fromEntries(ARTS.map((a) => [a.id, a.does]));
const foci = FOCUS_ORDER.map((id) => ({ id, name: FOCI[id].name, power: FOCI[id].power, cooldown: FOCI[id].cooldown, cost: FOCI[id].cost }));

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
  // the library's Quiet Rooms (The Tutors and the Quiet Rooms): a lesson's set of homework, the practice test, the tutors
  homework: CONFIG.school.homework.items,
  practice: CONFIG.school.practice.questions,
  tutors: TUTORS.map((t) => ({ name: t.name, short: t.short, field: t.field })),
  tutorPerDay: CONFIG.tutor.perDay,
  // the Great Theater's programme: each show's title and what it is
  shows: CONFIG.theater.shows.map((s) => ({ title: s.title, what: s.what })),
  sitting: CONFIG.theater.sitting,
};

const { realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, sage, voices, lock, travel, paths, arc, minds } = CONFIG;
console.log(JSON.stringify({ realm, xpPerLevel, ranks, rewards, quests, stamina, sleep, shop, chest, player, rats, miller, farm, folk, clerk, campfireTiers, vow, lock, university, travel: { horse: travel.horse, ride: travel.ride, blimp: travel.blimp, seconds: travel.seconds }, sage: { model: sage.model, maxCents: sage.maxCents }, voices: { perDay: voices.perDay, maxCents: voices.maxCents, memory: voices.memory }, farming: { rules: RULES.length, perJob: rulesOf(FARMING_JOBS[0]).length }, houses: LAYOUT.houses.length, villagers: HOUSEHOLDS.map((h) => ({ id: h.id, name: h.name, title: h.title })), paths, arc, minds, masters, pathList, artPieces, foci }));
