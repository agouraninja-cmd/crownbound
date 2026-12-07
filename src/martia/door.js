// MARTIA'S DOOR — the little STATIC front of the glue: the one thing of src/martia/ that is in the first load.
// main.js makes it once, beside initAscent, and calls it from the loop, the E key, a death and a journey.
// Owner: CORE. Laid by the wiring commit (2026-12-07).
//
// The glue itself (src/martia/martia.js: the districts, their spots, the rules of the city) is in the lazy
// Martia chunk. Until the city stands — `world.martia.handle` — there is no glue, and every call here is a
// no-op, null or false: nothing of Martia answers E, holds a key, exempts a deed's sheet or is stepped. Once
// the city is built (world.martia.ready) the door fetches the same chunk the city came in (src/martia/entry.js),
// begins the glue with the `game` it was handed, and from then on only hands each call through.
//
//   martiaDoor(game) → {
//     id: 'martia',
//     ready         a Promise of the glue (settled only once it is alive; never rejected)
//     glue          null, or the glue (martia.js initMartia's handle) — also: districts → {} until then
//     nearest() · interact(a) · update(dt) · frame(camera) · busy() · holdsKeys() · abortAll(reason) ·
//     setClock(date)      the glue's own, by the same names (see martia.js)
//   }
//   game: what the glue needs of main.js (martia.js lists it); game.world.martia must be world.js's (gate.js).
export function martiaDoor(game) {
  let glue = null;
  let settle;
  const ready = new Promise((resolve) => (settle = resolve));

  game.world.martia.ready
    .then(() => import('./entry.js'))
    .then((m) => {
      glue = m.initMartia(game);
      settle(glue);
    })
    .catch((e) => {
      // said once; the city stands and can be walked, but nothing in it answers
      console.error('Martia: the city stands, but what happens in it could not be begun.', e);
    });

  return {
    id: 'martia',
    ready,
    get glue() {
      return glue;
    },
    get districts() {
      return glue ? glue.districts : {};
    },
    nearest: () => (glue ? glue.nearest() : null),
    interact: (a) => (glue ? glue.interact(a) : false),
    update(dt) {
      if (glue) glue.update(dt);
    },
    frame(camera) {
      if (glue) glue.frame(camera);
    },
    busy: () => (glue ? glue.busy() : false),
    holdsKeys: () => (glue ? glue.holdsKeys() : false),
    abortAll(reason) {
      if (glue) glue.abortAll(reason);
    },
    setClock(date) {
      if (glue) glue.setClock(date);
    },
  };
}
