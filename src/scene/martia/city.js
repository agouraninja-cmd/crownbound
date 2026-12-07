import { makeRoots, createKit, makeHandle, CITY_KIT } from './citykit.js';
import { buildSmithy } from './sites/smithy.js';
import { buildRestaurants } from './sites/restaurants.js';
import { buildBar } from './sites/bar.js';
import { buildSquare } from './sites/square.js';
import { buildRacecourse } from './sites/racecourse.js';
import { buildStrip } from './sites/strip.js';

// THE CITY OF MARTIA, BUILT — LAZY: part of the one Martia chunk (src/martia/entry.js), never in the first load.
// Owner: CITY. Laid by the wiring commit (2026-12-07) as an EMPTY city: the two roots, the city's own kit with
// nothing written to it yet, and the six sites loaded from the table below (each a stub that builds nothing).
// CITY fills it in: the streets' paving, the terraces (ONE turned-rect collider and one sight box each), the
// wall's stone and its towers, the panes after dark, the crowd — and may build in slices (an async function:
// gate.js awaits whatever this returns).
//
//   buildMartia({ scene, plan, table = SITE_TABLE }) → THE HANDLE (citykit.js makeHandle), or a Promise of it
//       scene   the one world's scene: the city's two groups are added to it here (root 'martia-map', turned;
//               live 'martia-live', unturned)
//       plan    PLAN (plan.js)
//       table   the sites to load (a bench hands its own, to prove that one which throws is left out)
//
// The handle's colliders are NOT put into the world here: gate.js appends them to world.colliders, after the
// Foregate's (so no villager plans a way round them). The wall's own ring of colliders is gate.js's too.

// The six sites: the id a district reads it by (city.sites.<id>), the rects of the plan that are its ground
// (plan.SITES keys — it is furnished within 40 of the nearest of them and stepped within 80), and its builder.
export const SITE_TABLE = [
  { id: 'smithy', ground: ['smithy'], build: buildSmithy },
  { id: 'restaurants', ground: ['r1', 'r2', 'r3', 'r4'], build: buildRestaurants },
  { id: 'bar', ground: ['bar'], build: buildBar },
  { id: 'square', ground: ['artificersSquare'], build: buildSquare },
  { id: 'racecourse', ground: ['racecourse'], build: buildRacecourse },
  { id: 'strip', ground: ['gateSquare', 'strip', 'clockSquare'], build: buildStrip },
];

export function buildMartia({ scene, plan, table = SITE_TABLE }) {
  const { root, live } = makeRoots(scene);
  // the city's own kit: the terraces, the yards' walls, whatever belongs to no one site (CITY writes to it)
  const city = createKit({ root, live, siteId: CITY_KIT });
  const kits = [city];
  const sites = [];
  for (const row of table) {
    const kit = createKit({ root, live, siteId: row.id });
    try {
      const built = row.build(kit, plan) ?? {};
      kits.push(kit);
      sites.push({ id: row.id, kit, rects: row.ground.map((key) => plan.SITES[key]).filter(Boolean), built });
    } catch (e) {
      // one site that throws is told of once and left out, whole: nothing half-written of it stays
      kit.group.removeFromParent();
      console.error(`Martia: the site '${row.id}' could not be built and is left out.`, e);
    }
  }
  return makeHandle({ root, live, plan, kits, sites });
}
