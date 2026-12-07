// THE ONE DOOR INTO MARTIA'S LAZY CHUNK. Laid by the wiring commit (2026-12-07); CITY's and CORE's between them.
// Everything of the city that is not in the first load hangs from this module, so that the build makes ONE
// Martia chunk: it is imported dynamically — and only dynamically — from exactly two places,
//   src/scene/martia/gate.js   world.martia.load(): buildMartia (or, for a bench, buildFixture)
//   src/martia/door.js         the glue's static front: initMartia, once the handle is there
// Nothing may import this file (or anything it reaches that is under src/martia/ or src/scene/martia/, bar
// plan.js, gate.js and door.js) with a static import from the first load: a district, a site or the kit pulled
// into main.js's own chunk is the fault this file exists to prevent (scripts/bench/martia-contract.node.mjs
// checks the built files for it when handed a build: --dist <dir>).
export { buildMartia } from '../scene/martia/city.js';
export { buildFixture } from '../scene/martia/fixture.js';
export { initMartia } from './martia.js';
