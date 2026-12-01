import { hash2 } from '../scene/meshUtils.js';

// The householders: who lives in each of the neighbours' houses that had
// nobody at home — one to a house, twenty-one of them. Each entry says who
// they are and how their day goes; src/folk/householder.js makes a body of it
// in the world, and householdTalk.js gives it words.
//
//   id        the house's own (LAYOUT.houses, src/scene/houses/) — one householder a house
//   name      what they are called · title: what they are to a stranger ("the potter")
//   sex       'm' | 'f' (which figure: man.js or figure.js) · look: that figure's look · size: how tall they
//             stand beside the common build (1) · stoop: an old back, bent (radians) · pace: their walk
//   seed      their own chance: which station when
//   hours     up (out at the door) · rest (the day's work put by: to their seat or their doorway) · abed (in, and
//             the door shut) · noon: [from, to] a breather at midday, if they take one. Hours of the player's own clock.
//   slot      seconds they keep to one station before the next
//   stations  where the work is, in the house's own frame (u along the ridge, v out of the front):
//               at: [u, v] where they stand · to: [u, v] what they face (or face: radians from the house's front)
//               chore: what they do there (chores.js) · eye: how high they look at it · w: how often, beside the others
//               bring: a thing carried on the way to it (a chore that walks: 'pail', 'basket', 'stave')
//   rest      where they take their ease: at, to | face as a station's · seat: the top of a seat there, above the
//             ground their feet are on (left out: they stand) · chore: what their hands do meanwhile
//   ajar      how far the door stands open while they are about (radians; left out, ajar as any door)
//   roam      [[u, v], …] far spots their ways may reach beyond the yard (the hayward's beat)
//   avoid     [[u, v, r], …] spots their ways keep clear of, beside what stands in the yard: where a neighbour
//             comes to stand in it (the old cottar at the stone house's well)
// Every spot was set on the yard's plan (scripts/bench/house.html?plan=1) and is checked by the `households`
// smoke scenario: free ground, and a way to it — from the door, and from each of their other spots — that is
// no long way round.

// cloth, as it comes: undyed wool in its greys and browns, and the few dyes a village has
const HODDEN = 0x857a66; // undyed grey-brown
const DRAB = 0x6f6552;
const RUSSET = 0x8a4f32;
const TAWNY = 0x9a6a3a;
const MADDER = 0x9f4f3a;
const WOAD = 0x4f6a8f;
const WELD = 0xb89a4a;
const GREEN = 0x5f7a4a; // weld over woad
const SOOTED = 0x4a4038;
const GREY_HAIR = 0xb9b4a8;
const WEATHERED = 0xb98a62;

export const HOUSEHOLDS = [
  // ---------- north of the green ----------
  {
    id: 'reeve', name: 'Gilbert', title: 'the reeve', sex: 'm', seed: 2, size: 1.05, pace: 0.85,
    look: { tunic: 0x3f6a6a, hood: 0x7a2f2a, head: 'cap', hose: 0x4a4038, beard: 0x5a4632, hair: 0x5a4632 },
    hours: { up: 6, rest: 18, abed: 21, noon: [12, 12.5] }, slot: 120,
    stations: [
      { at: [0.85, 3.0], to: [0.85, 1.9], chore: 'tally', eye: 1.05 },
      { at: [1.3, 3.25], to: [2.0, 2.5], chore: 'setdown', eye: 0.3 },
      { at: [4.55, 2.9], to: [4.7, 0.9], chore: 'oversee', eye: 1.0, w: 2 },
      { at: [-0.25, -3.3], to: [1.0, -3.3], chore: 'fork', eye: 0.5 },
    ],
    rest: { at: [0.85, 2.22], face: 0, seat: 0.37, chore: 'whittle' },
  },
  {
    id: 'alewife', name: 'Alice', title: 'the alewife', sex: 'f', seed: 5, size: 1.02,
    look: { gown: TAWNY, linen: 0xe0d6b8, hair: 0x6a4a2a, sleeves: 'rolled' },
    hours: { up: 6.5, rest: 19, abed: 22 }, slot: 95, ajar: 1.5,
    stations: [
      { at: [-2.55, 3.55], to: [-2.55, 2.48], chore: 'stir', eye: 0.8, w: 2 },
      { at: [1.2, 2.8], to: [2.15, 2.8], chore: 'wipe', eye: 0.75 },
      { at: [0.5, 2.75], face: 0.35, chore: 'sweep', eye: 0.05 },
    ],
    rest: { at: [0.5, 2.3], face: 0, chore: null },
  },
  {
    id: 'potter', name: 'Osbert', title: 'the potter', sex: 'm', seed: 3, size: 1.0,
    look: { tunic: 0x8a8272, hose: 0x5f5648, head: 'cap', hood: 0x6f6a5c, cape: false, apron: 0x7a6a58, sleeves: 'rolled', beard: 0x6a5a48 },
    hours: { up: 6, rest: 18.5, abed: 20.5 }, slot: 105,
    stations: [
      { at: [0.85, -3.62], to: [-0.2, -3.7], chore: 'stoke', eye: 0.25, w: 2 },
      { at: [-1.75, 2.98], to: [-1.75, 2.38], chore: 'setdown', eye: 0.35 },
      { at: [3.3, 2.2], to: [3.1, 1.3], chore: 'dig', eye: 0.2 },
      { at: [1.8, 2.5], to: [1.8, 1.74], chore: 'tend', eye: 0.6 },
    ],
    rest: { at: [1.05, 2.35], face: 0, chore: 'oversee' },
  },
  // ---------- west, about the birches ----------
  {
    id: 'wright', name: 'Adam', title: 'the wright', sex: 'm', seed: 7, size: 1.06,
    look: { tunic: TAWNY, hose: 0x5b4b3a, head: 'bare', hair: 0x4a3222, beard: 0x4a3222, cape: false, apron: 0x6b4a30, sleeves: 'rolled' },
    hours: { up: 6, rest: 18.5, abed: 21 }, slot: 110,
    stations: [
      { at: [2.4, 3.3], to: [2.4, 2.55], chore: 'hew', eye: 0.6, w: 2 },
      { at: [-1.95, 2.95], to: [-1.95, 2.06], chore: 'hammer', eye: 0.7 },
      { at: [-4.05, 0.45], to: [-3.22, 0.45], chore: 'chop', eye: 0.3 },
      { at: [-1.5, -3.7], to: [-1.4, -2.5], chore: 'tend', eye: 0.6 }, // before the open half of his lean-to: the stack, and the cat on it
    ],
    rest: { at: [0.35, 2.5], face: 0, chore: 'tally' },
  },
  {
    id: 'turfhut', name: 'Godwin', title: 'the old cottar', sex: 'm', seed: 11, size: 0.95, stoop: 0.22, pace: 0.55,
    look: { tunic: HODDEN, hood: DRAB, head: 'hood', hose: 0x5f5648, chin: 'long', beard: 0xc9c4b8, brow: 0xb9b4a8, skin: WEATHERED },
    hours: { up: 6.5, rest: 17.5, abed: 19.5, noon: [11.5, 13] }, slot: 140,
    stations: [
      { at: [-2.1, 3.4], to: [-2.1, 2.66], chore: 'hoe', eye: 0.1 },
      { at: [1.5, 2.35], to: [2.36, 2.62], chore: 'groom', eye: 0.45 },
      { at: [-0.62, 4.35], to: [-0.62, 5.4], chore: 'haul', eye: 0.7 }, // over the lane, at his neighbour's well (hers is the kerb's other side)
    ],
    rest: { at: [1.05, 2.45], face: 0.15, chore: 'lean' },
  },
  {
    id: 'wellhouse', name: 'Edith', title: 'the goodwife by the well', sex: 'f', seed: 13, size: 0.97, stoop: 0.08, pace: 0.65,
    avoid: [[2.34, 3.67, 0.3]], // where the old cottar stands to draw at her well: her ways go round him, not through
    look: { gown: WOAD, linen: 0xd8cfae, headdress: 'veil', hair: GREY_HAIR, skin: 0xd4a47c },
    hours: { up: 6, rest: 18.5, abed: 20.5 }, slot: 100,
    stations: [
      { at: [1.25, 2.62], to: [2.3, 2.62], chore: 'haul', eye: 0.7, w: 2 },
      { at: [3.3, 1.85], to: [3.2, 0.8], chore: 'pour', eye: 0.35, bring: 'pail' },
      { at: [1.3, -3.45], to: [1.3, -2.55], chore: 'gather', eye: 0.2 },
      { at: [-0.4, 2.75], face: 0.2, chore: 'sweep', eye: 0.05 },
    ],
    rest: { at: [0.55, 2.4], face: 0.25, chore: 'spin' },
  },
  {
    id: 'newhouse', name: 'Tom', title: 'the young builder', sex: 'm', seed: 17, size: 1.03, pace: 0.9,
    look: { tunic: WELD, hose: 0x5b4b3a, head: 'bare', hair: 0xb08a4a, chin: 'none', cape: false, sleeves: 'rolled', skin: 0xd2a27a, brow: 0x8a6a3a },
    hours: { up: 6, rest: 18.5, abed: 21 }, slot: 100,
    stations: [
      { at: [-0.05, 2.8], to: [-1.25, 2.45], chore: 'dig', eye: 0.15, w: 2 },
      { at: [-3.35, 0.05], to: [-2.6, 0.05], chore: 'daub', eye: 1.0, w: 2 },
      { at: [1.87, 2.9], to: [1.87, 2.04], chore: 'hammer', eye: 0.6 },
      { at: [-3.2, 3.3], to: [-3.18, 2.56], chore: 'gather', eye: 0.2 },
    ],
    rest: { at: [0.5, 3.3], to: [0.5, 1.7], chore: 'oversee' },
  },
  // ---------- south, down the oak lane ----------
  {
    id: 'goosewife', name: 'Maud', title: 'the goose-wife', sex: 'f', seed: 19, size: 0.99,
    look: { gown: DRAB, linen: 0xcfc6a6, headdress: 'hood', hood: RUSSET, hair: 0x5a4632, apron: true },
    hours: { up: 5.5, rest: 18, abed: 20 }, slot: 90,
    stations: [
      { at: [-0.1, 2.95], to: [-1.4, 2.5], chore: 'scatter', eye: 0.2, w: 2 },
      { at: [2.33, 3.3], to: [2.33, 2.55], chore: 'tend', eye: 0.85 },
      { at: [3.95, -0.2], to: [2.85, -0.2], chore: 'scatter', eye: 0.3 },
      { at: [-1.3, -3.3], to: [-1.3, -2.45], chore: 'hoe', eye: 0.1 },
    ],
    rest: { at: [0.1, 2.4], face: 0, chore: 'spin' },
  },
  {
    id: 'oxhouse', name: 'Stephen', title: 'the ploughman', sex: 'm', seed: 23, size: 1.07, pace: 0.75,
    look: { tunic: 0x7a6a4a, hose: 0x4f4538, head: 'hat', hair: 0x6a4a2a, beard: 0x6a4a2a, cape: false, skin: WEATHERED },
    hours: { up: 5.5, rest: 18.5, abed: 20.5, noon: [12, 12.6] }, slot: 115,
    stations: [
      { at: [2.75, 4.15], to: [2.75, 2.9], chore: 'fork', eye: 0.6, w: 2 },
      { at: [-3.6, 4.0], to: [-3.8, 3.0], chore: 'tinker', eye: 0.25 },
      { at: [-2.2, -3.7], to: [-2.2, -2.8], chore: 'chop', eye: 0.4 },
      { at: [1.15, -3.1], to: [2.2, -2.75], chore: 'fork', eye: 0.4 },
    ],
    rest: { at: [-1.6, 2.6], face: 0, chore: 'lean' },
  },
  {
    id: 'cruckhouse', name: 'Joan', title: 'the goodwife of the orchard', sex: 'f', seed: 29, size: 1.01,
    look: { gown: GREEN, linen: 0xdcd3b4, hair: 0x9a6a3a, tie: 0xb5372a },
    hours: { up: 6, rest: 18.5, abed: 21 }, slot: 95,
    stations: [
      { at: [-1.7, 4.45], to: [-2.0, 3.75], chore: 'gather', eye: 0.1, w: 2 },
      { at: [-0.15, 3.1], to: [-0.8, 2.9], chore: 'reach', eye: 1.4 },
      { at: [0.7, 2.8], face: -0.2, chore: 'sweep', eye: 0.05 },
      { at: [2.2, 2.9], to: [2.2, 2.14], chore: 'setdown', eye: 0.5, bring: 'basket' },
    ],
    rest: { at: [1.3, 2.45], face: 0, chore: 'spin' },
  },
  {
    id: 'dairy', name: 'Margery', title: 'the dairymaid', sex: 'f', seed: 31, size: 0.98,
    look: { gown: 0x6a7a8a, linen: 0xeae4d0, smock: 0xf0ead8, headdress: 'veil', hair: 0x5a4632, sleeves: 'rolled', skin: 0xe2bb94 },
    hours: { up: 5, rest: 18, abed: 20 }, slot: 100,
    stations: [
      { at: [-0.12, 2.74], to: [-0.12, 2.34], chore: 'churn', eye: 0.8, w: 2 }, // hard by her churn: the dash goes down into it
      { at: [-1.64, 3.0], to: [-1.64, 2.1], chore: 'reach', eye: 1.2 },
      { at: [3.05, 3.5], to: [3.05, 2.55], chore: 'groom', eye: 0.8 },
      { at: [-3.3, 2.75], to: [-3.3, 1.8], chore: 'limewash', eye: 1.0 },
      { at: [-1.4, -3.8], to: [-1.4, -3.05], chore: 'tend', eye: 0.85 },
    ],
    rest: { at: [1.6, 2.5], face: 0, chore: 'spin' },
  },
  {
    id: 'cottar', name: 'Emma', title: 'the cottar', sex: 'f', seed: 37, size: 0.96,
    look: { gown: HODDEN, linen: 0xc9c0a2, hair: 0x4a3a2a, apron: false, plait: false, skin: 0xd0a078 },
    hours: { up: 5.5, rest: 18.5, abed: 20 }, slot: 105,
    stations: [
      { at: [-0.72, 2.6], to: [-1.9, 2.6], chore: 'hoe', eye: 0.15, w: 2 },
      { at: [0.9, 3.35], to: [1.2, 2.6], chore: 'scatter', eye: 0.1 },
      { at: [1.15, 2.45], to: [1.15, 1.6], chore: 'reach', eye: 1.2 },
    ],
    rest: { at: [0.45, 2.45], face: 0, chore: 'spin' },
  },
  // ---------- east, between the green and the wood ----------
  {
    id: 'beekeeper', name: 'Simon', title: 'the beekeeper', sex: 'm', seed: 41, size: 0.99, pace: 0.6,
    look: { tunic: 0x9a8a5a, hood: 0xd8cfae, head: 'hood', hose: 0x6a5f4a, beard: 0x9a948a, brow: 0x8a857a, skin: 0xc99670 },
    hours: { up: 6, rest: 17.5, abed: 20.5 }, slot: 130,
    stations: [
      { at: [3.75, -2.85], to: [2.5, -2.75], chore: 'tend', eye: 0.6, w: 3 },
      { at: [-2.5, -3.75], to: [-2.5, -2.85], chore: 'gather', eye: 0.2 },
      { at: [1.78, 2.8], to: [1.78, 2.0], chore: 'setdown', eye: 0.3 },
    ],
    rest: { at: [0.98, 2.0], face: 0, seat: 0.37, chore: 'plait' },
  },
  {
    id: 'shepherd', name: 'Hob', title: 'the shepherd', sex: 'm', seed: 43, size: 1.02, pace: 0.7,
    look: { tunic: 0x8f8672, hood: 0x6a5f4a, head: 'hood', hose: 0x5f5648, beard: 0x7a6a58, skin: WEATHERED },
    hours: { up: 5, rest: 18.5, abed: 20.5 }, slot: 125,
    stations: [
      { at: [0.3, -2.45], to: [-1.5, -2.7], chore: 'crook', eye: 0.5, w: 3 },
      { at: [1.75, -2.75], to: [2.95, -2.9], chore: 'fork', eye: 0.6 },
      { at: [2.1, 2.95], to: [2.1, 2.15], chore: 'setdown', eye: 0.3 },
      { at: [-0.95, 3.05], to: [-0.95, 2.25], chore: 'setdown', eye: 0.2 },
    ],
    rest: { at: [1.0, 2.5], face: 0.1, chore: 'crook' },
  },
  {
    id: 'carter', name: 'Jordan', title: 'the carter', sex: 'm', seed: 47, size: 1.03,
    look: { tunic: RUSSET, hood: 0x56603a, head: 'cap', hose: 0x4a4038, beard: 0x3a2a1c, hair: 0x3a2a1c, brow: 0x3a2a1c },
    hours: { up: 5.5, rest: 18.5, abed: 21 }, slot: 105,
    stations: [
      { at: [0.15, 3.25], to: [-0.5, 2.6], chore: 'fork', eye: 0.5, w: 2 },
      { at: [4.0, 0.5], to: [3.47, 0.5], chore: 'tinker', eye: 0.4 }, // at the cart's outer wheel: the blow lands on the nave's end
      { at: [1.95, 2.9], to: [1.95, 2.1], chore: 'hammer', eye: 0.5 },
    ],
    rest: { at: [1.2, 2.5], face: 0, chore: 'oversee' },
  },
  {
    id: 'widow', name: 'Sibyl', title: 'the old herb-wife', sex: 'f', seed: 53, size: 0.93, stoop: 0.24, pace: 0.5,
    look: { gown: 0x4a4440, linen: 0xcfc8b0, headdress: 'veil', hair: GREY_HAIR, apron: false, skin: 0xcfa27c },
    hours: { up: 6.5, rest: 17.5, abed: 20, noon: [12, 13] }, slot: 135,
    stations: [
      { at: [-3.75, 2.6], to: [-2.6, 2.6], chore: 'gather', eye: 0.2, w: 2 },
      { at: [1.05, 2.5], to: [1.1, 1.65], chore: 'reach', eye: 1.2 }, // before the rod of bunches, over her bench
      { at: [1.5, 2.6], to: [1.4, 1.84], chore: 'setdown', eye: 0.5 },
      { at: [-1.9, -3.45], to: [-1.9, -2.72], chore: 'tend', eye: 0.9 },
    ],
    rest: { at: [0.9, 2.35], face: 0, chore: 'spin' },
  },
  {
    id: 'ovenwife', name: 'Lettice', title: 'the baker', sex: 'f', seed: 59, size: 1.03,
    look: { gown: RUSSET, linen: 0xe6dcc0, hair: 0x6a4a2a, sleeves: 'rolled' },
    hours: { up: 4.5, rest: 17, abed: 19.5 }, slot: 100,
    stations: [
      { at: [3.12, -2.775], to: [2.0, -2.775], chore: 'peel', eye: 0.7, w: 2 },
      { at: [3.85, 1.0], to: [3.1, 1.0], chore: 'tend', eye: 0.8 },
      { at: [-1.7, 2.95], to: [-1.7, 2.2], chore: 'grind', eye: 0.3 },
    ],
    rest: { at: [0.0, 2.45], face: 0, chore: null },
  },
  {
    id: 'swineherd', name: 'Edric', title: 'the swineherd', sex: 'm', seed: 61, size: 0.98,
    look: { tunic: 0x7a6a52, hose: 0x4f4538, head: 'bare', hair: 0x7a5a3a, beard: 0x7a5a3a, chin: 'short', cape: false },
    hours: { up: 5.5, rest: 18.5, abed: 20.5 }, slot: 100,
    stations: [
      { at: [0.75, 3.3], to: [2.0, 2.6], chore: 'pour', eye: 0.4, w: 2 },
      { at: [-2.1, 2.9], to: [-3.05, 2.42], chore: 'scatter', eye: 0.2 },
      { at: [-2.5, -2.55], to: [-2.5, -3.5], chore: 'hoe', eye: 0.1 },
      { at: [2.1, -2.5], to: [3.1, -1.9], chore: 'fork', eye: 0.3 },
    ],
    rest: { at: [0.4, 2.5], face: 0, chore: 'lean' },
  },
  // ---------- by the field lane ----------
  {
    id: 'hayward', name: 'Piers', title: 'the hayward', sex: 'm', seed: 67, size: 1.04, pace: 0.85,
    look: { tunic: GREEN, hood: 0x6a5f4a, head: 'hat', hose: 0x5b4b3a, hair: 0x5a4632, beard: 0x5a4632 },
    hours: { up: 5.5, rest: 19.5, abed: 22 }, slot: 150,
    stations: [
      { at: [4.09, 2.96], to: [4.97, 0.25], chore: 'oversee', eye: 0.8 },
      { at: [-2.34, -4.35], to: [-2.69, -5.0], chore: 'lean', eye: 0.6, w: 2, bring: 'stave' },
      { at: [-7.3, -1.8], to: [-5.9, -9.5], chore: 'oversee', eye: 0.5, w: 2, bring: 'stave' },
    ],
    rest: { at: [-1.3, 1.94], face: 0, seat: 0.33, chore: 'whittle' },
  },
  // ---------- up on the hill, at the wood's edge ----------
  {
    id: 'collier', name: 'Grim', title: 'the collier', sex: 'm', seed: 71, size: 1.0,
    look: { tunic: SOOTED, hood: 0x3a332c, head: 'hood', hose: 0x3a332c, beard: 0x2e2a28, brow: 0x2e2a28, skin: 0xa07a5a, shoe: 0x2a221c },
    hours: { up: 4.5, rest: 18, abed: 23.5 }, slot: 120,
    stations: [
      { at: [-4.4, 3.4], to: [-4.25, 1.2], chore: 'rake', eye: 0.5, w: 3 },
      { at: [-2.75, 3.35], to: [-2.75, 2.5], chore: 'dig', eye: 0.2 },
      { at: [1.75, 3.4], to: [1.75, 2.6], chore: 'setdown', eye: 0.4 },
      { at: [-2.9, -3.05], to: [-2.9, -2.2], chore: 'chop', eye: 0.4 },
    ],
    rest: { at: [-5.25, 3.6], to: [-4.25, 1.2], chore: 'lean' },
  },
  {
    id: 'woodward', name: 'Ralph', title: 'the woodward', sex: 'm', seed: 73, size: 1.05,
    look: { tunic: 0x56603a, hood: 0x6a3a2a, head: 'coif', hose: 0x5b4b3a, beard: 0x8a6a4a, brow: 0x6a5a40 },
    hours: { up: 5.5, rest: 18.5, abed: 21 }, slot: 110,
    stations: [
      { at: [-1.65, 3.35], to: [-1.65, 2.55], chore: 'weave', eye: 0.7, w: 2 },
      { at: [4.6, -0.4], to: [3.6, -0.4], chore: 'tend', eye: 0.7 },
      { at: [2.45, 3.05], to: [3.3, 2.5], chore: 'hew', eye: 1.0 },
      { at: [1.5, 3.1], to: [1.5, 2.42], chore: 'setdown', eye: 0.2 },
    ],
    rest: { at: [-0.3, 2.5], face: 0, chore: 'tally' },
  },
];

export const householder = (id) => HOUSEHOLDS.find((h) => h.id === id);

// the local day, numbered (the same number all that day, another the next)
const dayNumber = (date) => (date.getFullYear() * 12 + date.getMonth()) * 31 + date.getDate();

// Which station in a slot of the day: by a chance of that day's own, weighed by each station's `w`.
function pick(spec, day, slot) {
  const total = spec.stations.reduce((sum, s) => sum + (s.w ?? 1), 0);
  let at = hash2(day * 131 + spec.seed, slot) * total;
  for (let i = 0; i < spec.stations.length; i++) {
    at -= spec.stations[i].w ?? 1;
    if (at < 0) return i;
  }
  return spec.stations.length - 1;
}

// Where a householder ought to be at this moment of the clock: { place: 'within' | 'work' | 'rest', station }.
// Pure: the same answer for the same moment on any load. Within before they are up and once they are abed; at
// their ease from `rest` (and over their nooning); between, the day goes by in slots, a station to each — never
// the same one twice running.
export function householderDay(spec, date) {
  const H = spec.hours;
  const h = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  if (h < H.up || h >= H.abed) return { place: 'within', station: -1 };
  if (spec.rest && (h >= H.rest || (H.noon && h >= H.noon[0] && h < H.noon[1]))) return { place: 'rest', station: -1 };
  return { place: 'work', station: householderStation(spec, date) };
}

// The station their work has them at, at this moment of the clock — whatever the hour (a householder kept out at
// work past their bedtime goes on round their stations by it).
export function householderStation(spec, date) {
  const h = date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
  return round(spec, dayNumber(date))[Math.floor((h * 3600) / spec.slot)];
}

// A day's round of the stations, slot by slot from midnight: each slot's pick — or, where that is the station
// they are at already, the next one on. (Each slot hangs on the one before it, so a day is worked out whole, once.)
const rounds = new Map();
function round(spec, day) {
  const key = `${spec.id}:${day}`;
  let slots = rounds.get(key);
  if (!slots) {
    const n = spec.stations.length;
    slots = new Int8Array(Math.ceil(86400 / spec.slot) + 1);
    for (let i = 0; i < slots.length; i++) {
      const want = pick(spec, day, i);
      slots[i] = i > 0 && n > 1 && want === slots[i - 1] ? (want + 1) % n : want;
    }
    if (rounds.size > 64) rounds.clear(); // (a day past is not asked for again)
    rounds.set(key, slots);
  }
  return slots;
}
