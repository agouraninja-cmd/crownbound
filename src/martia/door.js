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
//
// THE TEST WORLD'S `martia` COMMAND (one row, handed to game.addCommands as the door is made — CORE-body,
// 2026-12-07; the districts' own rows come with the glue):
//   martia go <place>      the city built first if it is not; then he is set down there on his feet (off his horse,
//                          out of his seat, whatever was under way in the city cut short as a journey cuts it):
//                          a site's id (its ground's middle: smithy, bar, racecourse … as city.sites names them),
//                          `gate` (just inside the South Gate), `north` (just inside the North Gate), or a mark's
//                          name (city.marks: the city's own by their bare names, a site's as <site>.<name>, or the
//                          bare <name> where only one site has it)
//   martia hour <h | h:mm | off>   the city's clock pinned at that hour of today (the glue's setClock), or let run
//   martia load [fixture]  the city fetched and built now (fixture: the bench's little FIXTURE instead)
//   martia list            the places `go` knows, and each district's own word (once the city stands)
import { CONFIG } from '../state/config.js';

// The line said when a swing is refused while the city holds him (main.js's PEACE_LINE sites: player.onUnarmed and
// player.onActionBlocked). Here, in the first load, because main.js says it; the city's name read from CONFIG.
export const PEACE_WORDS = `No fighting in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.`;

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

  const door = {
    id: 'martia',
    ready,
    get glue() {
      return glue;
    },
    get districts() {
      return glue ? glue.districts : {};
    },
    nearest: () => (glue ? glue.nearest() : null),
    get room() { return glue?.room ?? null; },
    veil: () => glue?.veil(),
    castAtSeal: (art) => glue?.castAtSeal(art),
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
  game.addCommands?.([martiaCommand(game, door)]);
  return door;
}

// ---------- the test world's `martia` command ----------
const STEP_IN = 5; // how far inside a gate `go gate` / `go north` sets him

// where `go <word>` is, once the city stands: { x, z, facing } or null
export function placeIn(martia, word) {
  const w = String(word ?? '').trim();
  const m = martia.marks;
  if (w === 'gate' || w === 'north') {
    const g = w === 'gate' ? m.southGate : m.northGate;
    const k = w === 'gate' ? STEP_IN : -STEP_IN; // (the South Gate's sill looks into the city, the North Gate's out of it)
    return { x: g.x + Math.sin(g.facing) * k, z: g.z + Math.cos(g.facing) * k, facing: w === 'gate' ? g.facing : g.facing + Math.PI };
  }
  const city = martia.handle;
  if (!city) return null;
  const site = city.sites?.[w];
  if (site?.rect) return { x: site.rect.x, z: site.rect.z, facing: null };
  const marks = city.marks ?? {};
  if (marks[w]) return marks[w];
  const tail = Object.keys(marks).filter((k) => k.endsWith(`.${w}`));
  return tail.length === 1 ? marks[tail[0]] : null;
}

function martiaCommand(game, door) {
  const world = game.world;
  // set him down at `at`, on his feet: whatever was under way in the city cut short as a journey cuts it
  function setDown(cg, at) {
    door.abortAll('travel');
    const p = cg?.player ?? game.player;
    if (cg?.moveTo) cg.moveTo(at.x, at.z);
    else {
      if (p.riding) p.dismount?.({ atOnce: true });
      p.pos.x = at.x;
      p.pos.z = at.z;
      p.pos.y = p.groundAt?.(at.x, at.z) ?? p.pos.y;
    }
    if (p.mode === 'desk') p.leaveDesk?.();
    if (Number.isFinite(at.facing)) p.faceToward?.(at.x + Math.sin(at.facing), at.z + Math.cos(at.facing));
    game.orbitCam?.snap?.();
  }
  const known = () => {
    const city = world.martia.handle;
    if (!city) return 'gate, north (and every site and mark once it stands: martia load)';
    return ['gate', 'north', ...Object.keys(city.sites ?? {}), ...Object.keys(city.marks ?? {})].join(', ');
  };
  return {
    name: 'martia',
    group: 'Martia',
    usage: 'martia go <place> | hour <h> | hour off | load [fixture] | list',
    about: 'The city: stand in it (a site, gate, north or a mark), pin its clock, load it and its own commands, list its places.',
    run(args, cg, { fail } = {}) {
      const no = (line) => (fail ? fail(line) : line);
      const [verb, ...rest] = args.map((a) => String(a));
      if (cg?.place && cg.place() === 'campus') return no('You are at Highstrand. Go home first (go martia), then ask again.');
      if (verb === 'load') {
        if (world.martia.handle) return 'The city already stands.';
        world.martia.load({ fixture: rest[0] === 'fixture' });
        return rest[0] === 'fixture' ? 'Building the fixture…' : 'Building the city…';
      }
      if (verb === 'list') {
        const own = door.glue?.words?.length ? ` Each district’s own word: ${door.glue.words.join(', ')}.` : world.martia.handle ? '' : ' Each district’s own word comes with the city.';
        return `Places to go: ${known()}.${own}`;
      }
      if (verb === 'hour') {
        if (!door.glue) return no('The city is not built yet. Type martia load first.');
        if (rest[0] === 'off') {
          door.setClock(null);
          return 'The city keeps the game’s own clock again.';
        }
        const t = /^(\d{1,2})(?::(\d{2}))?$/.exec(rest[0] ?? '');
        const h = t ? Number(t[1]) : NaN;
        const min = t ? Number(t[2] ?? 0) : NaN;
        if (!(h >= 0 && h <= 23 && min >= 0 && min <= 59)) return no('Which hour? A number from 0 to 23 (or 7:30), or off.');
        const d = new Date(game.clock?.() ?? Date.now());
        d.setHours(h, min, 0, 0);
        door.setClock(d);
        return `The city’s clock stands at ${h}:${String(min).padStart(2, '0')}.`;
      }
      if (verb === 'go') {
        const word = rest.join(' ');
        if (!word) return no(`Go where? ${known()}.`);
        if (world.martia.handle && door.glue) {
          const at = placeIn(world.martia, word);
          if (!at) return no(`${CONFIG.realm.city} has no place called “${word}”. Places: ${known()}.`);
          setDown(cg, at);
          return `You stand at ${word}.`;
        }
        // not built yet: built, the glue begun, then set down there
        world.martia.load();
        door.ready.then(() => {
          const at = placeIn(world.martia, word);
          if (at) setDown(cg, at);
          else game.toast?.(`${CONFIG.realm.city} has no place called “${word}”.`);
        });
        return `Building the city. You will stand at ${word} once it is up.`;
      }
      return no('martia go <place> | hour <h> | hour off | load [fixture] | list');
    },
  };
}
