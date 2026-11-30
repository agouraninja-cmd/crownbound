import { CONFIG } from '../state/config.js';
import { createHousewife, outByClock } from './housewife.js';

// The woman of the flax garth: the first of the folk — a villager with a home
// (src/scene/houses/flaxwife.js), a day of her own, and a door that works.
// On the bench at her door she sews; within, a knock brings her to it. Her
// body in the world is housewife.js's (shared with the clerk's wife); what she
// says is flaxwifeTalk.js; main.js stages a talk between the two.

const F = CONFIG.folk.flaxwife;

// Is she out on her bench at this moment of the clock? (housewife.js outByClock, by her hours)
export const flaxwifeOut = (date, stranger = false) => outByClock(F, date, stranger);

// The options are housewife.js's (scene, village, terrainHeight, colliders, clock, pinned, stranger).
export const createFlaxwife = (opts) => createHousewife({ ...opts, id: 'flaxwife', F, out: flaxwifeOut, label: 'the flax garth' });
