import { CONFIG } from '../state/config.js';
import { createHouseholder } from './householder.js';
import { householderDay } from './households.js';

// Roger the farmer (he was the thatcher until The Farmer's Hand, 2026-12-12):
// the third of the folk. The wheat field is his, and the farmhouse by its
// gate (src/scene/houses/farmer.js). He takes a man on as his hand, teaches
// him how wheat is farmed, pays him — and turns him off for the same mistake
// made twice (src/state/farming.js the rules, farmerTalk.js his words,
// main.js the staging).
//
// His body is a householder's (householder.js): a day by the clock, a few
// stations about his yard and at the field's fence with a chore at each, the
// bench by his door of an evening, his door at night. What he has over the
// householders: he comes to a knock (`answers`), as the folk do — most
// sittings are evening ones, and a hand must be able to find his master.
//
// Every station is in his house's own frame (u along the ridge, v out of the
// front, toward the field) and stands beside something the house's file or
// field.js builds: move the thing, move the station.
//   the fence by the gate: he leans on it and looks down his ridges — where a
//     man who wants work finds him most of the day
//   the dung heap behind the house: forked over (it feeds the field)
//   the beds along the end wall: his own leeks and onions, hoed
const F = CONFIG.folk.farmer;

export const FARMER = {
  id: 'farmer',
  name: F.name,
  title: 'the farmer',
  sex: 'm',
  seed: 53,
  size: 1.04,
  pace: 0.85,
  answers: true, // he comes to a knock
  reach: F.reach,
  // an older man, weathered: a broad straw hat against the sun, an undyed tunic, his sleeves rolled
  look: { tunic: 0x8a7a58, hood: 0x6f5a3a, head: 'hat', hose: 0x5b4b3a, hair: 0x8d8475, beard: 0x8d8475, brow: 0x6f665a, skin: 0xb98a62, sleeves: 'rolled', cape: false },
  hours: { up: F.up, rest: F.rest, abed: F.abed, noon: [12, 12.5] },
  slot: 160,
  stations: [
    { at: [7.55, 5.02], to: [7.55, 5.85], chore: 'lean', eye: 0.5, w: 4 },
    { at: [-2.15, -2.5], to: [-2.75, -3.35], chore: 'fork', eye: 0.35 },
    { at: [-3.62, -0.6], to: [-2.78, -0.6], chore: 'hoe', eye: 0.1 },
  ],
  rest: { at: [1.25, 1.86], face: 0, seat: 0.36, chore: 'whittle' },
};

// Where he ought to be at this moment of the clock: 'within' | 'work' | 'rest'. Pure.
export const farmerWants = (date) => householderDay(FARMER, date).place;

// opts: what createHouseholder takes, less the spec — { scene, village, terrainHeight, colliders, statics, clock, pinned }
// (pinned: 'in' | 'out' keeps him there whatever the hour — ?farmer=, the test world)
export const createFarmer = (opts) => createHouseholder({ ...opts, spec: FARMER });
