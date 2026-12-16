import { buildYard } from './yard.js';
import { buildHouse } from './house.js';
import { buildWorkshop } from './workshop.js';
import { buildHall } from './hall.js';
import { buildGrove } from './grove.js';

// The five masters' places (The Four Masters, DESIGN §6; five since The Five Virtues), built once at load as the world is — by the
// glue (src/ascent/mentors.js), which stands each master at his post and wires the rest:
//
//   buildPlaces(ctx) → { warin, idonea, gervase, basilia, oswin }       a PLACE each (DESIGN §6)
//   ctx: { scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx }
//
// A PLACE: { id, group, post, bench, targets, ceremony, spots, within(x, z, y, pad), update(dt, player),
// stone?, overhead?, elements? } — where the master stands, where a device is built, what the arts are tried on, where he
// crowns a king, its own E spots (doors, the gate, the stone, a lever), and Master Gervase's stone.
// `elements` (The Five Virtues): what of the place a meric may take into his body — [{ kind: 'wood' |
// 'water' | 'fire' | 'lightning', x, z, r }] (Elder Oswin's grove has all four, to learn on).
//
// Each place is its own builder's, in this folder: Sir Warin's yard (yard.js), Dame Idonea's stone house
// (house.js), Master Gervase's glade, his knocking stone and the workshop under them (workshop.js), and
// Lady Basilia's hall and its walled court (hall.js). This file only calls them, each with the seed its
// own check builds it with, after the world's colliders are made: each puts its own on the end of the
// list, its walls last among them, and adds its floors, rooms and guard boxes to `insides` itself (the
// workshop its room 'workshop' and the three of its stair; the house 'house-hall' and 'house-study').
// `sound` is the game's own (ui/audio.js sfx): each place calls it by name — sfx.creak, sfx.shut,
// sfx.grind, sfx.art('thud').

// the seed each place's own check (scripts/bench/<place>.node.mjs) builds it with: what was proved is what
// is built (the yard keeps v5's own stream of chance whatever it is given)
const SEEDS = { yard: 7, house: 7, workshop: 7, hall: 61, grove: 7 };

export function buildPlaces(ctx) {
  if (!ctx?.insides) throw new Error('buildPlaces: the places want `insides` (src/scene/insides.js)');
  return {
    warin: buildYard({ ...ctx, seed: SEEDS.yard }),
    idonea: buildHouse({ ...ctx, seed: SEEDS.house }),
    gervase: buildWorkshop({ ...ctx, seed: SEEDS.workshop }),
    basilia: buildHall({ ...ctx, seed: SEEDS.hall }),
    oswin: buildGrove({ ...ctx, seed: SEEDS.grove }), // (The Five Virtues: Elder Oswin's grove, north-west)
  };
}
