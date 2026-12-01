import { CONFIG } from '../state/config.js';
import { createHousewife, outByClock } from './housewife.js';

// The clerk's wife: Agnes, of the wayside house (src/scene/houses/wayside.js).
// Her husband keeps the Exchequer's great ledger — the months, the goals; she
// keeps the household's purse, a day at a time, and that is what she is for in
// the game: tell her what coin came and went today and she cuts it into her
// tally, which is the Treasury's day book (clerkwifeTalk.js).
//
// Her body in the world is housewife.js's, as Mabel's is: on the bench by her
// door she shells peas into a bowl from a basket of pods; within, a knock
// brings her to it (the door is shared with the clerk: village.js shareDoor).
// She is a wife, and dressed as one: a linen veil over a wimple, a gown of
// green, and a tally at her girdle by her purse.

const F = CONFIG.folk.clerkwife;

export const CLERKWIFE_LOOK = {
  gown: 0x56705a, // weld-and-woad green, a better cloth than Mabel's madder
  smock: 0xf0ebdc,
  linen: 0xeee8d6, // bleached: her veil and wimple, her apron
  hair: 0x4a2e1c, // (not a hair of it shows)
  skin: 0xd8a87c,
  belt: 0x4e3424,
  hose: 0x4d4436,
  headdress: 'veil',
  craft: 'shell',
  tally: true,
};

// Is she out on her bench at this moment of the clock? (her own chance of each slot: not Mabel's)
export const clerkwifeOut = (date, stranger = false) => outByClock(F, date, stranger, 4127);

// Is she asleep (no knock wakes her)? From `sleeps` till she is up. Pure.
export function clerkwifeAsleep(date) {
  const h = date.getHours() + date.getMinutes() / 60;
  return h >= F.sleeps || h < F.up;
}

// The options are housewife.js's (scene, village, terrainHeight, colliders, clock, pinned, stranger).
export const createClerkwife = (opts) =>
  createHousewife({ ...opts, id: 'clerkwife', house: 'wayside', F, out: clerkwifeOut, asleep: clerkwifeAsleep, look: CLERKWIFE_LOOK, label: 'the clerk’s house' });
