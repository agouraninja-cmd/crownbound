import { MARTIA, toWorld, mapToWorldFacing } from '../realm.js';
import { GATES, NORTH_ROAD, WALL, cityGapMap, wallRectsMap } from '../martiaLand.js';
import { daylight } from '../daylight.js';
import { PLAN } from './plan.js';

// MARTIA'S GATE — the city's static front: the little of Martia that is in the first load. world.js builds it
// and publishes what it returns as `world.martia`. Owner: CITY. Laid by the wiring commit (2026-12-07).
//
// The city itself (src/scene/martia/city.js and all it draws) is ONE lazy chunk, hung from
// src/martia/entry.js, fetched and built by load(). Until then nothing of it exists: no mesh, no collider,
// no spot — and every Martia rule in the game sleeps while `handle` is null.
//
//   CITY_BUILT   THE ONE SWITCH. While it is false (today) the real city can never load in play: no wall
//                colliders, no shut gate, no load as he comes near. The CITY builder turns it on when there is
//                a city to load. (A bench may hand buildGate `built: true` to try the path it guards.)
//
//   buildGate({ scene, colliders, built = CITY_BUILT }) → world.martia = {
//     plan       PLAN (plan.js)
//     ready      a Promise of the handle — settled only once a load has built the city (never rejected)
//     handle     null, or THE HANDLE (citykit.js makeHandle) once built
//     load(opts) → ready. ONE dynamic import, of src/martia/entry.js; builds the city through it (or, with
//                { fixture: true }, the bench's FIXTURE), appends handle.colliders to the world's list — after
//                the Foregate's, after world.js took `statics` — sets `handle`, settles `ready`. The first call
//                decides what is built; later calls only return `ready`.
//     holds(x, z)   is this spot of the WORLD inside the walls (the CITY rect)? Plain geometry: true before any city is built
//     gap(x, z)     how far outside them, signed as martiaLand.js's cityGapMap (negative inside)
//     marks      { southGate, northGate, northRoad } — WORLD { x, z, facing }:
//                  southGate  the gate's sill, looking north, into the city
//                  northGate  the far gate's sill, looking north, out of it
//                  northRoad  just beyond the North Gate, looking south at it: where the road to Highstrand is
//                             taken and where a journey down from it sets him (the only northRoad there will be)
//     update(dt, playerPos, camera)   world.js calls it every step: starts the load at gap < LOAD_WITHIN (only
//                when built), and steps the city once there is one (handle.update, and the night told to its panes)
//   }
//
// The address flag ?martia=fixture builds the fixture at boot (scripts/smoke-martia.mjs). In plain node there
// is no address: the flag reads as absent.

export const CITY_BUILT = false;
export const LOAD_WITHIN = 260; // the city is fetched and built as he comes this near its walls
const RETRY_AFTER = 10; // seconds before a load that failed (the file could not be had) is tried again

const addressFlag = () => {
  try {
    return typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('martia');
  } catch {
    return null;
  }
};

export function buildGate({ scene, colliders, built = CITY_BUILT }) {
  const COS = Math.cos(MARTIA.turn);
  const SIN = Math.sin(MARTIA.turn);
  const mark = (mx, mz, facingMap) => ({ ...toWorld(mx, mz), facing: mapToWorldFacing(facingMap) });
  const gap = (x, z) => {
    const dx = x - MARTIA.x;
    const dz = z - MARTIA.z;
    return cityGapMap(dx * COS - dz * SIN, dx * SIN + dz * COS);
  };

  let settle;
  const ready = new Promise((resolve) => (settle = resolve));
  let started = false; // a load is under way, or done
  let cool = 0; // seconds until a failed load may be tried again
  let nightTold = -1;

  // ----- only once there is a city to load: the wall's ring, and the gates barred until it is built -----
  const bars = [];
  if (built) {
    // a rect of the map, square to it, as a turned rect of the world (cottage.js turnedRect's shape)
    const solid = (r) => ({ ...toWorld(r.x, r.z), halfX: r.halfX, halfZ: r.halfZ, cos: COS, sin: SIN });
    colliders.push(...wallRectsMap().map(solid));
    // Until the city stands the openings are barred, so that no one walks in upon nothing.
    // CITY: draw the two leaves of the South Gate shut here, and swing them as the bars come away (openGates).
    for (const g of [GATES.south, GATES.north]) bars.push(solid({ x: g.x, z: g.z, halfX: g.width / 2, halfZ: WALL.thick / 2 }));
    colliders.push(...bars);
  }
  function openGates() {
    for (const b of bars) {
      const i = colliders.indexOf(b);
      if (i >= 0) colliders.splice(i, 1);
    }
    bars.length = 0;
  }

  const martia = {
    plan: PLAN,
    ready,
    handle: null,
    load({ fixture = false } = {}) {
      if (started) return ready;
      started = true;
      import('../../martia/entry.js')
        .then((m) => (fixture ? m.buildFixture({ scene, plan: PLAN }) : m.buildMartia({ scene, plan: PLAN })))
        .then((handle) => {
          colliders.push(...handle.colliders);
          openGates();
          martia.handle = handle;
          settle(handle);
        })
        .catch((e) => {
          // the file could not be had, or the city would not build: said once, the gates stay barred, tried again later
          console.error('Martia could not be built.', e);
          started = false;
          cool = RETRY_AFTER;
        });
      return ready;
    },
    holds: (x, z) => gap(x, z) < 0,
    gap,
    marks: {
      southGate: mark(GATES.south.x, GATES.south.z, Math.PI),
      northGate: mark(GATES.north.x, GATES.north.z, Math.PI),
      northRoad: mark(NORTH_ROAD.x, NORTH_ROAD.z, 0),
    },
    update(dt, playerPos, camera) {
      const city = martia.handle;
      if (city) {
        if (daylight.night !== nightTold) city.setNight((nightTold = daylight.night));
        city.update(dt, playerPos, camera);
        return;
      }
      if (!built || started) return;
      if (cool > 0) {
        cool -= dt;
        return;
      }
      if (gap(playerPos.x, playerPos.z) < LOAD_WITHIN) martia.load();
    },
  };

  if (addressFlag() === 'fixture') martia.load({ fixture: true });
  return martia;
}
