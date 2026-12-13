import { CONFIG } from '../state/config.js';
import { createHousewife, outByClock } from './housewife.js';

// The two young women of the village, each at home with a parent who is never
// seen: Isabel, the weaver's daughter (src/scene/houses/weaver.js), who stands
// at her door spinning yarn for her father's loom; and Beatrice, the
// chandler's daughter (houses/chandler.js), who sits on a low bench peeling
// rushes for his rushlights. Their bodies in the world are housewife.js's, as
// Mabel's and Agnes's are — a day by the clock, a door, a knock, a light after
// dark. Their words are maidenTalk.js.
//
// What may come of knowing one of them (Bonds & Bloodline, state.js) is never
// told in the game. Once one is his wife she lives at his hovel (wife.js), and
// the body at her father's door is kept within for good (`gone`).

// Isabel: auburn hair worn loose down her back under a fillet, a gown of woad
// blue — she wears the family's best cloth, and knows it.
export const WEAVER_LOOK = {
  gown: 0x3e5d86,
  smock: 0xf2ecdc,
  linen: 0xf0e9d8,
  hair: 0x9a4f24,
  skin: 0xe4b892,
  belt: 0x5a3a22,
  hose: 0x4a4038,
  apron: false,
  headdress: 'maiden', // bare-headed, as an unwed girl may go: her hair down her back
  fillet: 0xc9a25a, // a band of yellow braid about her brow
  plait: 'back',
  slim: true,
};

// Beatrice: dark hair in two plaits under a chaplet of meadow flowers, a gown
// of rose madder, a linen apron for the rushes' pith.
export const CHANDLER_LOOK = {
  gown: 0x9a4458,
  smock: 0xf0eadb,
  linen: 0xece4d0,
  hair: 0x2f1d12,
  skin: 0xdcae86,
  belt: 0x4a3020,
  hose: 0x4a4038,
  headdress: 'maiden',
  chaplet: true, // a ring of flowers
  plait: 'two',
  slim: true,
  craft: 'rush', // seated, she peels rushes into a basket at her feet
};

// Is she out at her door at this moment? Each has her own chance of each slot (`salt`).
export const weaverOut = (date, stranger = false) => outByClock(CONFIG.folk.weaver, date, stranger, 7331);
export const chandlerOut = (date, stranger = false) => outByClock(CONFIG.folk.chandler, date, stranger, 9157);

// The options are housewife.js's (scene, village, terrainHeight, colliders, clock, pinned, stranger).
export const createWeaverMaid = (opts) =>
  createHousewife({ ...opts, id: 'weaver', F: CONFIG.folk.weaver, out: weaverOut, look: WEAVER_LOOK, label: 'the weaver’s house' });
export const createChandlerMaid = (opts) =>
  createHousewife({ ...opts, id: 'chandler', F: CONFIG.folk.chandler, out: chandlerOut, look: CHANDLER_LOOK, label: 'the chandler’s house' });

export const MAIDEN_LOOKS = { weaver: WEAVER_LOOK, chandler: CHANDLER_LOOK };
