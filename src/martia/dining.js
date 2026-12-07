import { DATA } from './data/dining.js';

// A DISTRICT OF MARTIA — src/martia/dining.js. Owner: DINING (with src/scene/martia/sites/restaurants.js and data/dining.js).
// Stub laid by the wiring commit (2026-12-07): it does nothing yet and is already registered in the glue's
// DISTRICT_TABLE (src/martia/martia.js) under the id 'dining', beside its site 'restaurants'. LAZY: the one Martia chunk.
//
// What it is to be: the four restaurants: ONE waiter's machine and four rows of data — a chair sits him, the waiter walks to the
// table, the menu is the talk's replies, the dish is carried to him, "You eat.", a parting line.
//
// The contract (master design §3):
//   createDining(ctx) → {
//     id            'dining' — its section of the save is state.martia.dining (ctx.state.martiaSave('dining')), and every
//                   spot its site writes names it (spot.district)
//     update(dt)    called by the glue every step of the world while the keys' world runs (not under a panel, a
//                   deed's sheet or a journey). Here it makes, steps, shows and hides its own people — only while
//                   he is within 60 of its site, never when ctx.quiet — and calls step(dt)
//     interact(spot) → handled (true / false): E at one of its spots (the glue's nearest() offered it)
//     step(dt)      its own clockwork alone (a bout, a race, a meal's timing): update() calls it; a bench or the
//                   smoke suite may call it by hand. Everything timed takes dt from here; everything by the clock
//                   reads ctx.clock(). No setTimeout, no setInterval, no Date.now()
//     state()       → a plain object: what a bench or the smoke suite may read of it
//     abort(reason) whatever is in hand is cut short as NO RESULT — the stake, entry or price handed back, the
//                   day's paid try left used, nothing won. reason: 'fell' | 'spent' | 'travel' | 'lock' | 'left' |
//                   'stood' | 'reload'. Called by the glue (martia.abortAll) and safe to call with nothing in hand
//     vet(section)  → true if its section of the save is sound (the glue calls it as the city loads; false or a
//                   throw and the section becomes {})
//     busy()        → true while something of it must not be covered by a deed's sheet (optional)
//     dispose()     everything it made taken out of the scene (optional)
//   }
//   `ctx` is the glue's (src/martia/martia.js: exactly the master design's members): the site is read through
//   ctx.city.sites.restaurants and nowhere else; people are made with townfolk.js at its places, parented to ctx.scene.
//   COMMANDS: its rows for the test world's command line, each { name, also?, group, usage, about,
//   run(args, game, { fail }) } — registered by the glue through commands.js addCommands (game.martia is the
//   glue's front; game.martia.districts.dining is this district).
// The sacred rule holds here as everywhere: nothing in this file pays or sells XP, streak or stamina.
export const COMMANDS = [];

export function createDining(ctx) {
  return {
    id: 'dining',
    update(dt) {},
    interact(spot) {
      return false;
    },
    step(dt) {},
    state() {
      return {};
    },
    abort(reason) {},
    vet(section) {
      return true;
    },
    busy() {
      return false;
    },
    dispose() {},
  };
}

export { DATA };
