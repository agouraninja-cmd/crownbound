import * as THREE from 'three';
import { MARTIA, toWorld, mapToWorldFacing } from '../realm.js';
import { cityGapMap } from '../martiaLand.js';
import { terrainHeight } from '../terrain.js';
import { makeRng } from '../meshUtils.js';
import { indoorWear, ownWear } from './roomkit.js';

// THE CITY KIT — Martia's writers and its handle. LAZY: part of the one Martia chunk, never in the first load.
// Owner: CITY. Laid by the wiring commit (2026-12-07) with THE KIT WRITERS and THE HANDLE for real; the
// face-building (houses, roofs, arcades, the wall's stone, paving) is CITY's to add to this file.
//
// FRAMES. A site's builder (src/scene/martia/sites/*.js) speaks only in MAP numbers (x east, z south, north
// = -z; martiaLand.js) and only through a kit's writers; it never writes a collider, room, spot or mark
// literal and never calls toWorld. Everything a kit STORES is in the WORLD: a point is { x, z }, a facing is
// facingMap + TURN, and a rect is a turned rect in the game's one convention (cottage.js turnedRect:
// { x, z, halfX, halfZ, cos, sin }, a point (px, pz) lying in it when |dx·cos − dz·sin| < halfX and
// |dx·sin + dz·cos| < halfZ). Every writer RETURNS what it stored, so a builder that must set something
// moving in the world (a door's leaf, in kit.live) reads the world's numbers back from its own mark or place.
//
//   makeRoots(scene) → { root, live }
//       root  ONE group at the map's middle, turned by TURN: all static city geometry, in MAP coordinates
//       live  an UNTURNED group, WORLD coordinates: whatever moves or is animated (figures, leaves, the crowd)
//
//   createKit({ root, live, siteId }) → kit
//       kit.rect(mx, mz, halfX, halfZ, rotYMap = 0, { y0, y1, door })   a solid turned rect → the collider
//           y0 / y1: the heights it stands between (absent: ground to sky); door: a tag kept on the
//           collider as given (a door's leaf or a gate's — the kit does nothing more with it)
//       kit.circle(mx, mz, r, { y0, y1 })                               a solid round → the collider
//       kit.room({ id, x0, x1, z0, z1, ceilY, dist, peace = true, shut = false })   a place he may stand IN → its record
//           with ceilY: a ROOM (the eye is boxed inside it, drawn in to `dist`); without: an open ZONE (ceilY
//           Infinity — nothing to box the eye in; only its `peace` tells). A zone lying inside a room is told
//           by roomAt as the room's own box under the zone's id and peace (the duelling floor in the vault).
//           shut: a room with walls and a roof all round, no side open (R37 (f): the far world is not drawn
//           while the eye is in one; the room kit says it of every room it raises without `open`)
//       kit.sightBox({ x0, x1, z0, z1, top, base = 0 })                 what the eye may not pass (the camera's guard)
//       kit.spot({ id, kind, district, mx, mz, radius, label, seat?: { mx, mz, facingMap }, data? }) → the spot
//           kind ∈ SPOT_KINDS; `district` names the district that answers its E; ids are one-of-a-kind within a site.
//           Stored: { id, kind, district, site, x, z, radius, label, off: false, seat?: { x, z, facing, stand: { x, z } }, data? }
//           (seat.stand is where he stands up to: the spot's own place). A district hides one with spot.off = true.
//       kit.mark(name, mx, mz, { facingMap = 0 }) → { x, z, facing }
//       kit.place(name, value)   value in MAP numbers: { mx, mz, facingMap? } → { x, z, facing }; an array of
//           them → an array; a rect { x0, x1, z0, z1 } → a turned rect. Other fields of a point are carried over.
//       kit.add(mesh or group)   static geometry in MAP coordinates, into the site's own group → what was given
//       kit.rng(seed)            a stream of chance of this site's own (never one drawn from elsewhere)
//       kit.doorway(mx, mz, widthAlong, facingMap, { thick = 0.4, y0 = 2.2, y1 = 6 })
//           a doorway he may walk through, `widthAlong` wide in a wall that runs square to `facingMap` (the
//           way one faces going out by it): the gap is left to the builder (it writes its wall up to the two
//           jambs returned) and the LINTEL is written — a collider over the gap from y0 to y1, which a man on
//           foot passes under (floors.js reaches). It stops a rider: the horse's probes ask with a body of 2.6
//           (player.js; the master design §4). combat/bump.js (arts, foes) reads heights too (floors.js reaches,
//           R10): a lintel is not solid to a body on the ground.
//           → { site, x, z, facing, width, lintel, jambsMap: [{ mx, mz } × 2] }
//       kit.siteId, kit.root, kit.live, kit.group, kit.store (what makeHandle reads)
//
//   makeHandle({ root, live, plan, kits, sites, setNight?, step?, stats? }) → THE HANDLE (see its comment below)
//
// A writer given something it cannot store (a number that is no number, a kind it does not know, an id used
// twice) THROWS: city.js builds every site inside try/catch, logs the fault once and leaves that site out.

export const TURN = MARTIA.turn;
const COS = Math.cos(TURN);
const SIN = Math.sin(TURN);

export const SPOT_KINDS = ['talk', 'sit', 'panel', 'door', 'board', 'buy', 'race', 'duel', 'watch'];
export const CITY_KIT = 'city'; // the id of the city's own kit (walls, terraces): its marks keep their bare names in handle.marks
export const SHOW_WITHIN = 190; // the city is drawn only while his gap to its rect is under this (no village frame contains it)
export const FURNISH_WITHIN = 40; // a site is furnished the first time he comes this near its ground
export const UPDATE_WITHIN = 80; // …and stepped only while he is this near

const num = (v, what) => {
  if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`citykit: ${what} must be a number (got ${v})`);
  return v;
};
const heights = (c, y0, y1) => {
  if (y0 === undefined && y1 === undefined) return c;
  c.y0 = num(y0, 'y0');
  c.y1 = num(y1, 'y1');
  if (c.y1 <= c.y0) throw new Error('citykit: y1 must be above y0');
  return c;
};

// a rect of the map, square to it or turned by rotYMap, as a turned rect of the world
export function worldRect(mx, mz, halfX, halfZ, rotYMap = 0) {
  const w = toWorld(num(mx, 'mx'), num(mz, 'mz'));
  const r = num(rotYMap, 'rotYMap') + TURN;
  return { x: w.x, z: w.z, halfX: num(halfX, 'halfX'), halfZ: num(halfZ, 'halfZ'), cos: rotYMap === 0 ? COS : Math.cos(r), sin: rotYMap === 0 ? SIN : Math.sin(r) };
}
const spanRect = ({ x0, x1, z0, z1 }) => {
  if (!(num(x1, 'x1') > num(x0, 'x0')) || !(num(z1, 'z1') > num(z0, 'z0'))) throw new Error('citykit: a rect needs x0 < x1 and z0 < z1');
  return worldRect((x0 + x1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (z1 - z0) / 2, 0);
};
// does a turned rect of the world hold a point of it?
export const rectHolds = (r, x, z) => {
  const dx = x - r.x;
  const dz = z - r.z;
  return Math.abs(dx * r.cos - dz * r.sin) < r.halfX && Math.abs(dx * r.sin + dz * r.cos) < r.halfZ;
};

// a stream's seed from the site's name and the builder's own number (FNV-1a over the name, then mixed)
function seedOf(siteId, seed) {
  let h = 0x811c9dc5;
  for (let i = 0; i < siteId.length; i++) h = Math.imul(h ^ siteId.charCodeAt(i), 0x01000193);
  return (h ^ Math.imul((seed >>> 0) + 0x9e3779b9, 0x85ebca6b)) >>> 0;
}

export function makeRoots(scene) {
  const root = new THREE.Group();
  root.name = 'martia-map';
  root.position.set(MARTIA.x, 0, MARTIA.z);
  root.rotation.y = TURN;
  const live = new THREE.Group();
  live.name = 'martia-live';
  scene.add(root, live);
  root.updateMatrixWorld(true);
  return { root, live };
}

export function createKit({ root, live, siteId }) {
  if (typeof siteId !== 'string' || !siteId) throw new Error('citykit: a kit needs a siteId');
  const group = new THREE.Group();
  group.name = `martia-${siteId}`;
  root.add(group);
  const store = { siteId, group, colliders: [], rooms: [], sightBoxes: [], spots: [], marks: {}, places: {}, doorways: [], warm: [] };

  const point = (v) => {
    const w = toWorld(num(v.mx, 'mx'), num(v.mz, 'mz'));
    const { mx: _mx, mz: _mz, facingMap, ...rest } = v;
    return { ...rest, x: w.x, z: w.z, facing: mapToWorldFacing(num(facingMap ?? 0, 'facingMap')) };
  };

  const kit = {
    siteId,
    root,
    live,
    group,
    store,

    // Heavy work a site's furnish() hands on (the room kit's finish()): done at once, unless the city's handle is
    // furnishing this site as he walks up — then `queue` is the handle's, and the work waits for a frame of its
    // own (RULINGS R33: at most one room is furnished a frame). makeHandle sets `queue` and clears it again.
    queue: null,
    soon(fn) {
      if (kit.queue) kit.queue.push(fn);
      else fn();
    },

    rect(mx, mz, halfX, halfZ, rotYMap = 0, { y0, y1, door } = {}) {
      const c = heights(worldRect(mx, mz, halfX, halfZ, rotYMap), y0, y1);
      if (door !== undefined) c.door = door;
      store.colliders.push(c);
      return c;
    },

    circle(mx, mz, r, { y0, y1 } = {}) {
      const w = toWorld(num(mx, 'mx'), num(mz, 'mz'));
      const c = heights({ x: w.x, z: w.z, r: num(r, 'r') }, y0, y1);
      store.colliders.push(c);
      return c;
    },

    room({ id, x0, x1, z0, z1, ceilY, dist, peace = true, shut = false }) {
      if (typeof id !== 'string' || !id) throw new Error('citykit: a room needs an id');
      if (store.rooms.some((r) => r.id === id)) throw new Error(`citykit: room '${id}' twice in ${siteId}`);
      const open = ceilY === undefined || ceilY === null;
      const r = { id, site: siteId, ...spanRect({ x0, x1, z0, z1 }), ceilY: open ? Infinity : num(ceilY, 'ceilY'), dist: dist === undefined || dist === null ? null : num(dist, 'dist'), peace: peace !== false, shut: !open && shut === true };
      store.rooms.push(r);
      return r;
    },

    // A ROOF WITHOUT WALLS that folk are seen warm under after dark (R39's stand at night, LOOK 2026-12-15: the
    // racecourse's grandstand, where by night its watchers were dark on dark and the stand read as empty): a
    // townsfolk figure standing under it (below `top`) after dark wears roomkit indoorWear, as in a lit room. No
    // light is added; nothing else changes. → its record { x, z, halfX, halfZ, cos, sin, top } (WORLD)
    warmUnder({ x0, x1, z0, z1, top }) {
      const w = { ...spanRect({ x0, x1, z0, z1 }), top: num(top, 'top') };
      store.warm.push(w);
      return w;
    },

    sightBox({ x0, x1, z0, z1, top, base = 0 }) {
      const b = { ...spanRect({ x0, x1, z0, z1 }), base: num(base, 'base'), top: num(top, 'top') };
      if (b.top <= b.base) throw new Error('citykit: a sight box needs top above base');
      b.reach = Math.hypot(b.halfX, b.halfZ);
      store.sightBoxes.push(b);
      return b;
    },

    spot({ id, kind, district, mx, mz, radius, label, seat = null, data }) {
      if (typeof id !== 'string' || !id) throw new Error('citykit: a spot needs an id');
      if (store.spots.some((s) => s.id === id)) throw new Error(`citykit: spot '${id}' twice in ${siteId}`);
      if (!SPOT_KINDS.includes(kind)) throw new Error(`citykit: spot '${id}' has no kind the game knows (${kind})`);
      if (typeof district !== 'string' || !district) throw new Error(`citykit: spot '${id}' names no district`);
      if (typeof label !== 'string' || !label) throw new Error(`citykit: spot '${id}' needs a label in plain words`);
      const w = toWorld(num(mx, 'mx'), num(mz, 'mz'));
      const s = { id, kind, district, site: siteId, x: w.x, z: w.z, radius: num(radius, 'radius'), label, off: false };
      if (!(s.radius > 0)) throw new Error(`citykit: spot '${id}' needs a radius`);
      if (seat) {
        const at = toWorld(num(seat.mx, 'seat.mx'), num(seat.mz, 'seat.mz'));
        s.seat = { x: at.x, z: at.z, facing: mapToWorldFacing(num(seat.facingMap ?? 0, 'seat.facingMap')), stand: { x: w.x, z: w.z } };
      }
      if (data !== undefined) s.data = data;
      store.spots.push(s);
      return s;
    },

    mark(name, mx, mz, { facingMap = 0 } = {}) {
      if (typeof name !== 'string' || !name) throw new Error('citykit: a mark needs a name');
      if (name in store.marks) throw new Error(`citykit: mark '${name}' twice in ${siteId}`);
      return (store.marks[name] = point({ mx, mz, facingMap }));
    },

    place(name, value) {
      if (typeof name !== 'string' || !name) throw new Error('citykit: a place needs a name');
      if (name in store.places) throw new Error(`citykit: place '${name}' twice in ${siteId}`);
      const one = (v) => (v && typeof v === 'object' && 'x0' in v ? spanRect(v) : point(v));
      return (store.places[name] = Array.isArray(value) ? value.map(one) : one(value));
    },

    add(object) {
      group.add(object);
      return object;
    },

    rng(seed = 0) {
      return makeRng(seedOf(siteId, num(seed, 'seed')));
    },

    doorway(mx, mz, widthAlong, facingMap, { thick = 0.4, y0 = 2.2, y1 = 6 } = {}) {
      const half = num(widthAlong, 'widthAlong') / 2;
      if (!(half > 0)) throw new Error('citykit: a doorway needs a width');
      const f = num(facingMap, 'facingMap');
      const lintel = kit.rect(mx, mz, half, num(thick, 'thick') / 2, f, { y0, y1 });
      // the wall runs along the rect's own x: (cos f, −sin f) on the map
      const jambsMap = [-1, 1].map((k) => ({ mx: mx + k * half * Math.cos(f), mz: mz - k * half * Math.sin(f) }));
      const d = { site: siteId, x: lintel.x, z: lintel.z, facing: mapToWorldFacing(f), width: widthAlong, lintel, jambsMap };
      store.doorways.push(d);
      return d;
    },
  };
  return kit;
}

// THE HANDLE — the city once built: what world.martia.handle is, what the glue hands every district as
// ctx.city, and the ONLY way anything outside the city's own files reads it. All of it is in the WORLD.
//
//   makeHandle({
//     root, live, plan,
//     kits     every kit whose stores make the city, in the order their colliders are to stand
//              (the city's own first — the wall, the terraces — then each site's)
//     sites    [{ id, kit, rects: [map rects], built: { furnish(), update?(dt, playerPos), setNight?(k) } }]
//              (RULINGS R20: setNight(k) below tells every sound site's built.setNight the night, and a site
//              furnished later is told the night in force right after its furnish(); a throw leaves it as it stands)
//     setNight (k) => void         CITY's: the panes after dark (optional)
//     step     (dt, playerPos, camera, opts) => void   CITY's own stepping while the city is drawn: the
//              fabric's far and near, the crowd (optional; opts = { riding }: R34)
//     stats    () => object        more for stats() to tell (optional)
//   }) → {
//     root, live, plan,
//     holds(x, z)        is this spot inside the walls (the CITY rect)?
//     gap(x, z)          how far outside them, signed (negative inside)
//     colliders          every collider, WORLD — gate.js appends them to world.colliders
//     sight(x, y, z, dx, dy, dz, length) → how much of that line runs clear (the camera guard's own signature:
//                        village.js / foregate.js `sight`; (dx, dy, dz) a unit way)
//     roomAt(x, y, z)    → null | { id, site, x, z, halfX, halfZ, cos, sin, ceilY, dist, peace } — the smallest
//                        room or zone that holds the spot, below its ceiling (y: his feet)
//     sites              { <id>: { marks, spots, places, rect, rects, rooms, doorways } } — a district reads its site here
//     marks              all of them: the city's own by their bare names, a site's as '<site>.<name>'
//     spots              all of them, one list (the glue owns who is offered which)
//     rooms, doorways    all of them (for the camera, the peace rule and the benches)
//     furnishAll()       every site furnished now, its rooms finished at once (a bench)
//     setNight(k)        0 day … 1 night — CITY's panes, then each sound site's built.setNight?.(k) (R20)
//     update(dt, playerPos, camera, opts)   shows the city only within SHOW_WITHIN of its rect; furnishes a site
//                        the first time he is within FURNISH_WITHIN of its ground; steps a site within
//                        UPDATE_WITHIN, and ONCE more the frame he is first beyond it (RULINGS R37 (a): its rooms
//                        see him far and hide their furnishing — he may leave by a respawn or a ride, not a walk
//                        through 46 and 16); at most ONE heavy piece a frame — one site's furnish(), or one room it
//                        finished (kit.soon's queue: R33); opts ({ riding }) is handed to CITY's step
//     stats()            counts, for the benches and the test world
//   }
export function makeHandle({ root, live, plan, kits, sites = [], setNight = null, step = null, stats = null }) {
  const colliders = [];
  const spots = [];
  const marks = {};
  const doorways = [];
  const boxes = [];
  const records = []; // rooms and zones as roomAt tells them: { test (the rect that is asked), out (what is returned), area }
  for (const kit of kits) {
    const s = kit.store;
    colliders.push(...s.colliders);
    spots.push(...s.spots);
    doorways.push(...s.doorways);
    boxes.push(...s.sightBoxes);
    for (const [name, m] of Object.entries(s.marks)) marks[s.siteId === CITY_KIT ? name : `${s.siteId}.${name}`] = m;
  }
  // rooms first, then the zones: a zone whose middle lies in a room is told as that room's box under the zone's own id and peace
  const all = kits.flatMap((kit) => kit.store.rooms);
  const walled = all.filter((r) => Number.isFinite(r.ceilY));
  for (const r of all) {
    let out = r;
    if (!Number.isFinite(r.ceilY)) {
      const inside = walled.filter((w) => rectHolds(w, r.x, r.z)).sort((a, b) => a.halfX * a.halfZ - b.halfX * b.halfZ)[0];
      if (inside) out = { id: r.id, site: r.site, x: inside.x, z: inside.z, halfX: inside.halfX, halfZ: inside.halfZ, cos: inside.cos, sin: inside.sin, ceilY: inside.ceilY, dist: inside.dist, peace: r.peace, shut: inside.shut, within: inside.id, zone: r };
    }
    records.push({ test: r, out, area: r.halfX * r.halfZ });
  }
  records.sort((a, b) => a.area - b.area);
  const rooms = records.map((r) => r.out);
  const roomsOf = (id) => records.filter((r) => r.test.site === id).map((r) => r.out);

  const gap = (x, z) => {
    const dx = x - MARTIA.x;
    const dz = z - MARTIA.z;
    return cityGapMap(dx * COS - dz * SIN, dx * SIN + dz * COS);
  };
  const holds = (x, z) => gap(x, z) < 0;

  // The camera's guard over the sight boxes: the slab test, in each box's own frame. A box the line starts
  // inside of is not a wall in its way (floors.js boxSight's rule: he stands in a doorway's depth).
  function sight(x, y, z, dx, dy, dz, length) {
    let clear = length;
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      const ox = x - b.x;
      const oz = z - b.z;
      const far = clear + b.reach;
      if (ox * ox + oz * oz > far * far) continue;
      let t0 = 0;
      let t1 = clear;
      // along the box's x
      const pu = ox * b.cos - oz * b.sin;
      const du = dx * b.cos - dz * b.sin;
      if (Math.abs(du) < 1e-9) {
        if (Math.abs(pu) > b.halfX) continue;
      } else {
        const a = (-b.halfX - pu) / du;
        const c = (b.halfX - pu) / du;
        t0 = Math.max(t0, Math.min(a, c));
        t1 = Math.min(t1, Math.max(a, c));
        if (t0 > t1) continue;
      }
      // along its z
      const pw = ox * b.sin + oz * b.cos;
      const dw = dx * b.sin + dz * b.cos;
      if (Math.abs(dw) < 1e-9) {
        if (Math.abs(pw) > b.halfZ) continue;
      } else {
        const a = (-b.halfZ - pw) / dw;
        const c = (b.halfZ - pw) / dw;
        t0 = Math.max(t0, Math.min(a, c));
        t1 = Math.min(t1, Math.max(a, c));
        if (t0 > t1) continue;
      }
      // and between its base and its top
      if (Math.abs(dy) < 1e-9) {
        if (y < b.base || y > b.top) continue;
      } else {
        const a = (b.base - y) / dy;
        const c = (b.top - y) / dy;
        t0 = Math.max(t0, Math.min(a, c));
        t1 = Math.min(t1, Math.max(a, c));
        if (t0 > t1) continue;
      }
      if (t0 > 1e-4 && t0 < clear) clear = t0;
    }
    return clear;
  }

  function roomAt(x, y, z) {
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      if (y >= r.out.ceilY || y < -1) continue;
      if (rectHolds(r.test, x, z)) return r.out;
    }
    return null;
  }

  // ----- the sites -----
  const siteTable = {};
  const siteList = [];
  for (const s of sites) {
    const rects = s.rects ?? [];
    const x0 = Math.min(...rects.map((r) => r.x0));
    const x1 = Math.max(...rects.map((r) => r.x1));
    const z0 = Math.min(...rects.map((r) => r.z0));
    const z1 = Math.max(...rects.map((r) => r.z1));
    const st = s.kit.store;
    siteTable[s.id] = { marks: st.marks, spots: st.spots, places: st.places, rect: rects.length ? spanRect({ x0, x1, z0, z1 }) : null, rects: rects.map(spanRect), rooms: roomsOf(s.id), doorways: st.doorways };
    siteList.push({ id: s.id, kit: s.kit, rects, built: s.built ?? {}, furnished: false, dead: false, stepped: false });
  }
  const faulty = (s, what, e) => {
    if (s.dead) return;
    s.dead = true; // (told once, then left alone: the rest of the city goes on)
    console.error(`Martia: the site '${s.id}' failed in ${what} and is left as it stands.`, e);
  };
  // RULINGS R33: furnishing is spread. In play a site's furnish() is run in a frame of its own, and the rooms it
  // finishes (roomkit finish() → kit.soon) wait in `jobs`, one a frame — four dining rooms near each other never
  // cost one frame 20–50 ms. furnishAll() (a bench) does it all at once.
  const jobs = [];
  function furnish(s, inPlay = false) {
    if (s.furnished || s.dead) return;
    s.furnished = true;
    if (inPlay && s.kit) s.kit.queue = jobs;
    try {
      s.built.furnish?.();
    } catch (e) {
      faulty(s, 'furnish()', e);
      return;
    } finally {
      if (s.kit) s.kit.queue = null;
    }
    tellNight(s); // RULINGS R20: a site furnished later is told the night in force at once (a room's glow has no other road)
  }
  // one job of the queue, inside a guard: one that throws is told of and dropped (the city goes on)
  function runJob() {
    const job = jobs.shift();
    try {
      job();
    } catch (e) {
      console.error('Martia: a room could not be furnished and is left bare.', e);
    }
  }
  // RULINGS R20: the night reaches a sound site's own setNight, inside the same guard its update has
  function tellNight(s) {
    if (s.dead || !s.built.setNight) return;
    try {
      s.built.setNight(night);
    } catch (e) {
      faulty(s, 'setNight()', e);
    }
  }
  // how far a spot of the map is from a site's ground (0 on it)
  const away = (s, mx, mz) => {
    let best = Infinity;
    for (const r of s.rects) {
      const d = Math.hypot(Math.max(r.x0 - mx, 0, mx - r.x1), Math.max(r.z0 - mz, 0, mz - r.z1));
      if (d < best) best = d;
    }
    return best;
  };

  let night = 0;
  // RULINGS R37 (the polish): every WARM_TICK seconds, a townsfolk figure under `live` that stands in one of the
  // city's (roofed) rooms after dark wears roomkit.js indoorWear (the rooms' glow in its own colors; no light added); out of
  // a room, or by day, its own material again. The crowd walks the streets and is left alone.
  const WARM_TICK = 0.25;
  let warmTick = WARM_TICK;
  // a room with a roof (a finite ceiling): the rooms that glow at night. An open zone (the smithy's yard, under the
  // sky, its walls and flags plain) is not one: what stands there stays as dark as the street.
  // …and under a roof without walls that a site asked to be seen lit (kit.warmUnder: the racecourse's stand)
  const warmRoofs = kits.flatMap((kit) => kit.store.warm ?? []);
  const litRoomAt = (x, y, z) => Number.isFinite(roomAt(x, y, z)?.ceilY) || warmRoofs.some((w) => y < w.top && rectHolds(w, x, z));
  function warmFolk() {
    for (const top of live.children) {
      if (top.name === 'martia-crowd' || !top.visible) continue;
      top.traverse((o) => {
        if (!o.isMesh) return;
        if (!o.isSkinnedMesh) {
          warmThing(o);
          return;
        }
        const u = o.userData;
        u.ownWear ??= o.material;
        let want = u.ownWear;
        if (night > 0.02 && want?.name === 'townsfolk') {
          const e = o.matrixWorld.elements;
          if (litRoomAt(e[12], e[13] + 0.5, e[14])) want = indoorWear(u.ownWear, night);
        }
        if (o.material !== want) o.material = want;
      });
    }
  }
  // …and the THINGS under `live` that are not a figure's body (the district join's check, 2026-12-15: by night the
  // dish set on a lit table, the tray in a waiter's hands, the smith's grindstone were black in a warm room): a mesh
  // whose middle (its bounds' center) stands in one of the rooms after dark wears indoorWear of its own material too;
  // out of a room, or by day, its own again. Only an opaque Lambert with no glow of its own (a lantern, a flame, a
  // fading thing, what another hand has put on it, an instanced mesh are left alone, or given their own back). Its
  // own material is never changed: roomkit ownWear(copy) is the material copied.
  const middle = new THREE.Vector3();
  function warmThing(o) {
    if (o.isInstancedMesh) return;
    const own = ownWear(o.material);
    let want = own;
    if (night > 0.02 && own.isMeshLambertMaterial && !own.transparent && own.emissive.getHex() === 0) {
      const g = o.geometry;
      if (!g.boundingSphere) g.computeBoundingSphere();
      middle.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);
      if (litRoomAt(middle.x, middle.y, middle.z)) want = indoorWear(own, night);
    }
    if (o.material !== want) o.material = want;
  }
  // …and the figures that stand in the city's rooms though they are not the city's own: the PLAYER and a spar foe
  // (the club's duelist), each a child of the scene itself (the district join's check, 2026-12-15: at a lit table,
  // or in the ring, after dark they were the only black cut-outs in a warm room). Such a child standing in one of
  // the rooms by night (its own position, as warmFolk reads a figure's) wears indoorWear of each opaque Lambert
  // material under it; out of a room, by day, out of the scene, or as the city goes out of sight, its own again.
  // What another hand has put on one meanwhile (the hit flash's MeshBasic) is left alone and looked at again at the
  // next tick; its own materials are never changed (copies: roomkit ownWear(copy) is the material copied). Should
  // one be drawn in another scene while warm (the road to Highstrand from a room), a copy puts its own back as it
  // is first drawn there.
  let home = null; // the scene the city stands in
  const warmed = new Set(); // the scene's children wearing a copy now (or that may: a flash was on)
  const elsewhere = (renderer, scene, camera, geometry, o) => {
    if (scene !== home) o.material = ownWear(o.material);
  };
  function dress(top, on) {
    let odd = false; // a mesh in another's material, or none of ours to put on
    top.traverse((o) => {
      if (!o.isMesh) return;
      const own = ownWear(o.material);
      if (!own.isMeshLambertMaterial || own.transparent) {
        odd = true;
        return;
      }
      const want = on ? indoorWear(own, night) : own;
      if (want !== own) want.onBeforeRender = elsewhere;
      if (o.material !== want) o.material = want;
    });
    return odd;
  }
  function warmFigures(shown) {
    if (!home) {
      home = root;
      while (home.parent) home = home.parent;
    }
    const now = new Set();
    if (shown && night > 0.02) {
      for (const c of home.children) {
        if (c === root || c === live) continue;
        const q = c.position;
        if (litRoomAt(q.x, q.y + 0.5, q.z)) now.add(c);
      }
    }
    for (const c of now) warmed.add(c);
    for (const c of warmed) {
      const odd = dress(c, now.has(c));
      if (!now.has(c) && (!odd || c.parent !== home)) warmed.delete(c);
    }
  }
  // RULINGS R37 (f), at its narrowest: while the EYE is in a shut room of the city (walls and a roof all round, no
  // side open: a dining room, the bar room, the vault), what of the world lies wholly beyond the walls (the land's
  // far pieces, the roadside, the Foregate, the backdrop forest, a horse at the gate) is not drawn — nothing of it
  // can be seen from in there (a window or a door shows the street), and in a restaurant it was 270k triangles and
  // a frame over 400 ms. Its meshes are taken off camera layer 0 as the eye comes in and put back as it leaves —
  // only those that were on layer 0 alone, and only if nothing has moved them since (the glue's hide rule's layer
  // 31). The sky (anything whose bounds start FAR_SKY up) and the city's own are never touched; nothing is ever
  // taken off while the eye is in a street, so the streets' pictures are the same.
  const FAR_MARGIN = 2;
  const FAR_SKY = 30;
  let farOff = null; // the meshes taken off, while the eye is in a shut room
  const farSphere = new THREE.Sphere();
  const eyeAt = new THREE.Vector3();
  // RULINGS R37, the join (the frame's milliseconds, not its calls): while the EYE is in a room of a site, that
  // site's rooms draw first of the opaque things — its furnished rooms (each room's `room-<id>-furn` group: the
  // lining of floor, walls and ceiling and the furniture, nearest of all) at renderOrder −3, then its folded insides
  // (group.userData.insides: roomkit foldShells) at −2; the sky's are −9/−10, the city's fabric and paving −1. In
  // there the eye meets those first, and the stone behind the lining, the street, the blocks and the land fail the
  // depth test instead of being shaded and then covered (SwiftShader, each alternated 8 times with the frame as it
  // was: the insides first, the vault 443 → 395 ms and a restaurant 418 → 342; the furnishings first as well, the
  // vault 351 → 274, a restaurant 381 → 300, the bar room 279 → 220; the pictures the same but for 2 or 3 pixels in
  // 921,600 where two faces touch at one depth). NOT always: from the street the rooms' far walls would be shaded
  // before the fronts that cover them (the insides first everywhere: the Strip's north end 377 → 433 ms). Asked
  // again each tick (a room furnished while he stands in it is ordered too); put back as the eye leaves the room.
  // Only the eye's own room's furnishings: another room's behind its walls would be shaded first for nothing.
  let first = null; // { site, room }: the room the eye is in, whose site's insides and own furnishings draw first
  function insidesFirst(room) {
    const order = (at, put) => {
      const s = at ? siteList.find((x) => x.id === at.site) : null;
      if (!s) return;
      const set = (m, k) => {
        m.userData.ownOrder ??= m.renderOrder;
        m.renderOrder = put ? k : m.userData.ownOrder;
      };
      for (const m of s.kit.group.userData.insides ?? []) set(m, -2);
      for (const c of s.kit.group.children) {
        if (c.userData.room !== at.room || !c.name.endsWith('-furn')) continue;
        c.traverse((o) => o.isMesh && !o.material.transparent && set(o, -3));
      }
    };
    // (a zone inside a room — the vault's duelling floor — is told by roomAt with its room as `within`)
    const now = room?.site ? { site: room.site, room: room.within ?? room.id } : null;
    if (first && (!now || now.site !== first.site || now.room !== first.room)) order(first, false);
    order(now, true);
    first = now;
  }
  function farWorld(camera) {
    let shut = false;
    let room = null;
    if (camera) {
      camera.getWorldPosition(eyeAt);
      room = roomAt(eyeAt.x, eyeAt.y, eyeAt.z);
      shut = room?.shut === true;
    }
    insidesFirst(room);
    if (shut && !farOff) {
      farOff = [];
      const scene = root.parent;
      if (!scene) return;
      scene.updateMatrixWorld();
      for (const top of scene.children) {
        if (top === root || top === live || top.isLight || top.isCamera) continue;
        top.traverse((o) => {
          if (!(o.isMesh || o.isPoints || o.isLine) || o.isSkinnedMesh || o.layers.mask !== 1 || !o.frustumCulled) return;
          if (o.isInstancedMesh && !o.boundingSphere) o.computeBoundingSphere();
          const g = o.geometry;
          if (!o.isInstancedMesh && g && !g.boundingSphere) g.computeBoundingSphere();
          const b = o.isInstancedMesh ? o.boundingSphere : g?.boundingSphere;
          if (!b || !Number.isFinite(b.radius)) return;
          farSphere.copy(b).applyMatrix4(o.matrixWorld);
          if (farSphere.center.y - farSphere.radius > FAR_SKY) return;
          if (gap(farSphere.center.x, farSphere.center.z) <= farSphere.radius + FAR_MARGIN) return;
          o.layers.disable(0);
          farOff.push(o);
        });
      }
    } else if (!shut && farOff) {
      for (const o of farOff) if (o.layers.mask === 0) o.layers.enable(0);
      farOff = null;
    }
  }
  // RULINGS R38 (h): THE SHADOW PASS WHILE THE EYE IS WITHIN THE WALLS (LOOK, 2026-12-15). In SwiftShader the
  // frame at the Strip's north end is fill-bound (a one-pixel scissor leaves 70–120 ms of its 300–450), and its
  // shadow pass is some 40–65 ms of it. Both rules below spare work the pictures never show (the frame's bytes are
  // the same, proved at the weight table's views by day and at night when they were made), and both are put back the
  // moment the eye is out of the walls (or the city is not drawn).
  //   CASTERS. three already leaves out a caster wholly beyond the shadow box (its own frustum test). A still caster
  //       of the city's root, or of the world wholly beyond the walls, whose shadow cannot reach the eye's view casts
  //       none this frame: its bounds, grown by SHADOW_MARGIN (the soft shadow's kernel, the biases and a texel's
  //       snap, many times over), swept away from the light down to GROUND_BELOW under the lowest ground of the
  //       shadow box, do not touch the eye's frustum. Asked every frame (the eye turns between two ticks); nothing
  //       under `live` (city.js shade() keeps those) and no skinned mesh (its bounds are its rest pose).
  //   THE MAP'S SCISSOR. The shadow map is CLEARED AND DRAWN only over the texels a receiver in view can read: the
  //       shadow target's own scissor (three's setRenderTarget honours it; the clear too) is set every frame to the
  //       shadow map's rect of what lies at once in the eye's frustum, in the shadow box and between the lowest
  //       ground and the highest roof of the box (the corners of that solid: the points where three of its fourteen
  //       planes meet and no plane leaves out), grown by SCISSOR_MARGIN texels (the soft kernel reads up to two
  //       texels off; the normal bias is under one). The texels outside keep what they held, and no receiver in view
  //       reads them.
  // Weighed and NOT kept (25 frames each, alternated in one page, the pictures byte-identical): R38 (g), the world
  // beyond the walls drawn after the city's opaque meshes (+12, −2 by day, +6 at night: the city's fabric and
  // paving already draw first, at renderOrder −1, city.js); receivers wholly outside the shadow box taking no
  // shadow (−1 by day, +15 at night: SwiftShader already skips the soft shadow's taps outside the box).
  // `levers` lets a bench weigh the frame with one of them off (city.levers.scissor = false); the game never turns
  // one off.
  const levers = { shadows: true, scissor: true };
  const SHADOW_MARGIN = 0.6;
  const GROUND_BELOW = 1;
  const opaque = (m) => (Array.isArray(m) ? m.length > 0 && m.every((x) => !x.transparent) : !!m && !m.transparent);
  // a mesh's bounds in the WORLD (its geometry's, or an instanced mesh's own), into `out`; null when it has none
  const worldSphere = (o, out) => {
    if (o.isInstancedMesh && !o.boundingSphere) o.computeBoundingSphere();
    const g = o.geometry;
    if (!o.isInstancedMesh && g && !g.boundingSphere) g.computeBoundingSphere();
    const b = o.isInstancedMesh ? o.boundingSphere : g?.boundingSphere;
    if (!b || !Number.isFinite(b.radius)) return null;
    return out.copy(b).applyMatrix4(o.matrixWorld);
  };
  const orderSphere = new THREE.Sphere();
  let casters = null; // [{ o, box (its geometry's own bounds), off }] while the eye is within the walls
  let keyLight = null;
  const beam = new THREE.Vector3();
  const downBeam = new THREE.Vector3();
  const swept = new THREE.Box3();
  const moved = new THREE.Box3();
  const viewFrustum = new THREE.Frustum();
  const viewM = new THREE.Matrix4();
  let floorAt = null; // { x, z, lo, hi }: the lowest and highest ground of the shadow box, asked again when the box has moved 8
  function groundOfBox(cx, cz) {
    if (floorAt && Math.abs(floorAt.x - cx) < 8 && Math.abs(floorAt.z - cz) < 8) return floorAt;
    let lo = Infinity;
    let hi = -Infinity;
    const half = 52; // (sky.js's shadow box is 40 each way of its middle; and it moves 8 before this is asked again)
    for (let i = 0; i <= 13; i++) {
      for (let j = 0; j <= 13; j++) {
        const y = terrainHeight(cx - half + (i * half) / 6.5, cz - half + (j * half) / 6.5);
        lo = Math.min(lo, y);
        hi = Math.max(hi, y);
      }
    }
    floorAt = { x: cx, z: cz, lo, hi };
    return floorAt;
  }
  // the scissor (R38 (h)): the shadow map's rect a receiver in view may read
  const SCISSOR_MARGIN = 4; // texels
  const ABOVE_GROUND = 30; // the tallest thing standing on the land beyond the walls (a tree) stands under this
  let rootTop = -Infinity; // the highest point of the city's still casters (its towers)
  const shadowEye = new THREE.OrthographicCamera();
  const shadowFrustum = new THREE.Frustum();
  const shadowM = new THREE.Matrix4();
  const corner = new THREE.Vector3();
  const planes = new Float64Array(14 * 4);
  let scissorShare = 1; // (the share of the map drawn last frame, for stats)
  // the shadow camera as three will stand it at this frame's render (LightShadow.updateMatrices): shadowM, shadowFrustum
  function shadowEyeNow() {
    const sc = keyLight.shadow.camera;
    shadowEye.left = sc.left;
    shadowEye.right = sc.right;
    shadowEye.top = sc.top;
    shadowEye.bottom = sc.bottom;
    shadowEye.near = sc.near;
    shadowEye.far = sc.far;
    shadowEye.updateProjectionMatrix();
    shadowEye.up.copy(sc.up);
    shadowEye.position.copy(keyLight.position); // (three's LightShadow.updateMatrices, as it will be at the render)
    shadowEye.lookAt(keyLight.target.position);
    shadowEye.updateMatrixWorld();
    shadowM.multiplyMatrices(shadowEye.projectionMatrix, shadowEye.matrixWorldInverse);
    shadowFrustum.setFromProjectionMatrix(shadowM);
  }
  function shadowScissor(on, lo, hi) {
    const map = keyLight?.shadow?.map;
    if (!map) return;
    if (!on) {
      map.scissorTest = false;
      scissorShare = 1;
      return;
    }
    let n = 0;
    const put = (x, y, z, c) => {
      planes[n++] = x;
      planes[n++] = y;
      planes[n++] = z;
      planes[n++] = c;
    };
    for (const p of viewFrustum.planes) put(p.normal.x, p.normal.y, p.normal.z, p.constant);
    for (const p of shadowFrustum.planes) put(p.normal.x, p.normal.y, p.normal.z, p.constant);
    put(0, 1, 0, -lo); // above the lowest ground…
    put(0, -1, 0, hi); // …and below the highest roof
    const N = n / 4;
    let u0 = Infinity;
    let u1 = -Infinity;
    let v0 = Infinity;
    let v1 = -Infinity;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        for (let k = j + 1; k < N; k++) {
          const a = i * 4;
          const b = j * 4;
          const c = k * 4;
          // the point where the three planes meet (n·p = −c for each): Cramer's rule
          const bxc0 = planes[b + 1] * planes[c + 2] - planes[b + 2] * planes[c + 1];
          const bxc1 = planes[b + 2] * planes[c] - planes[b] * planes[c + 2];
          const bxc2 = planes[b] * planes[c + 1] - planes[b + 1] * planes[c];
          const det = planes[a] * bxc0 + planes[a + 1] * bxc1 + planes[a + 2] * bxc2;
          if (Math.abs(det) < 1e-9) continue;
          const cxa0 = planes[c + 1] * planes[a + 2] - planes[c + 2] * planes[a + 1];
          const cxa1 = planes[c + 2] * planes[a] - planes[c] * planes[a + 2];
          const cxa2 = planes[c] * planes[a + 1] - planes[c + 1] * planes[a];
          const axb0 = planes[a + 1] * planes[b + 2] - planes[a + 2] * planes[b + 1];
          const axb1 = planes[a + 2] * planes[b] - planes[a] * planes[b + 2];
          const axb2 = planes[a] * planes[b + 1] - planes[a + 1] * planes[b];
          const x = -(planes[a + 3] * bxc0 + planes[b + 3] * cxa0 + planes[c + 3] * axb0) / det;
          const y = -(planes[a + 3] * bxc1 + planes[b + 3] * cxa1 + planes[c + 3] * axb1) / det;
          const z = -(planes[a + 3] * bxc2 + planes[b + 3] * cxa2 + planes[c + 3] * axb2) / det;
          let inside = true;
          for (let q = 0; q < n && inside; q += 4) if (planes[q] * x + planes[q + 1] * y + planes[q + 2] * z + planes[q + 3] < -1e-3) inside = false;
          if (!inside) continue;
          corner.set(x, y, z).applyMatrix4(shadowM);
          if (corner.x < u0) u0 = corner.x;
          if (corner.x > u1) u1 = corner.x;
          if (corner.y < v0) v0 = corner.y;
          if (corner.y > v1) v1 = corner.y;
        }
      }
    }
    const W = map.width;
    const H = map.height;
    let x0 = 0;
    let x1 = 0;
    let y0 = 0;
    let y1 = 0;
    if (u0 <= u1) {
      // (−1…1 across the shadow camera → texels; the bottom row is y 0, as the GL scissor counts it)
      x0 = Math.max(0, Math.floor((u0 * 0.5 + 0.5) * W) - SCISSOR_MARGIN);
      x1 = Math.min(W, Math.ceil((u1 * 0.5 + 0.5) * W) + SCISSOR_MARGIN);
      y0 = Math.max(0, Math.floor((v0 * 0.5 + 0.5) * H) - SCISSOR_MARGIN);
      y1 = Math.min(H, Math.ceil((v1 * 0.5 + 0.5) * H) + SCISSOR_MARGIN);
      if (x1 < x0) x1 = x0;
      if (y1 < y0) y1 = y0;
    }
    if (x0 === 0 && y0 === 0 && x1 === W && y1 === H) {
      map.scissorTest = false;
      scissorShare = 1;
      return;
    }
    map.scissor.set(x0, y0, x1 - x0, y1 - y0);
    map.scissorTest = true;
    scissorShare = ((x1 - x0) * (y1 - y0)) / (W * H);
  }
  function shadowCull(camera, inside) {
    if (!inside || !camera) {
      if (casters) for (const c of casters) if (c.off) c.o.castShadow = true;
      casters = null;
      shadowScissor(false);
      return;
    }
    const scene = root.parent;
    if (!scene) return;
    if (!casters) {
      casters = [];
      keyLight = scene.children.find((o) => o.isDirectionalLight && o.castShadow) ?? null;
      scene.updateMatrixWorld();
      for (const top of scene.children) {
        if (top === live || top.isLight || top.isCamera) continue;
        top.traverse((o) => {
          if (!o.isMesh || !o.castShadow || o.isSkinnedMesh || o.isInstancedMesh) return;
          if (top !== root) {
            const s = worldSphere(o, orderSphere);
            if (!s || gap(s.center.x, s.center.z) <= s.radius + FAR_MARGIN) return; // the world's: only what lies wholly beyond the walls
          }
          const g = o.geometry;
          if (!g.boundingBox) g.computeBoundingBox();
          if (!g.boundingBox || g.boundingBox.isEmpty()) return;
          casters.push({ o, box: g.boundingBox, off: false });
          if (top === root) rootTop = Math.max(rootTop, swept.copy(g.boundingBox).applyMatrix4(o.matrixWorld).max.y);
        });
      }
    }
    if (!keyLight) return;
    beam.subVectors(keyLight.position, keyLight.target.position);
    const len = beam.length();
    if (!(len > 0)) return;
    beam.divideScalar(len);
    const sweep = beam.y > 0.05; // (a light near the horizon: nothing is left out)
    camera.updateMatrixWorld();
    viewFrustum.setFromProjectionMatrix(viewM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const box = groundOfBox(keyLight.target.position.x, keyLight.target.position.z);
    const floor = box.lo - GROUND_BELOW;
    shadowEyeNow();
    for (const c of casters) {
      let cast = true;
      if (sweep && levers.shadows) {
        swept.copy(c.box).applyMatrix4(c.o.matrixWorld).expandByScalar(SHADOW_MARGIN);
        const t = Math.max(0, (swept.max.y - floor) / beam.y);
        moved.copy(swept).translate(downBeam.copy(beam).multiplyScalar(-t)); // (where the box's shadow lies at the floor)
        swept.union(moved);
        cast = viewFrustum.intersectsBox(swept);
      }
      if (cast === c.off) {
        c.off = !cast;
        c.o.castShadow = cast;
      }
    }
    shadowScissor(sweep && levers.scissor, floor, Math.max(rootTop, box.hi + ABOVE_GROUND) + SHADOW_MARGIN);
  }
  // the eye within the walls? (both rules ask it every frame; the order is laid and taken back only as it changes)
  const eyeIn = new THREE.Vector3();
  function weight(camera) {
    let inside = false;
    if (camera) {
      camera.getWorldPosition(eyeIn);
      inside = gap(eyeIn.x, eyeIn.z) < 0;
    }
    shadowCull(camera, inside);
  }
  // opts: { riding } (main.js → world.js → gate.js), handed on to CITY's step as it is (RULINGS R34)
  function update(dt, p, camera, opts) {
    const dx = p.x - MARTIA.x;
    const dz = p.z - MARTIA.z;
    const mx = dx * COS - dz * SIN;
    const mz = dx * SIN + dz * COS;
    const shown = cityGapMap(mx, mz) < SHOW_WITHIN;
    root.visible = shown;
    live.visible = shown;
    if (!shown) {
      if (farOff || first) farWorld(null);
      if (warmed.size) warmFigures(false);
      if (casters) weight(null);
      return;
    }
    // at most ONE heavy piece a frame (R33): a room waiting to be finished, or else one site's furnish()
    let heavy = jobs.length > 0;
    if (heavy) runJob();
    for (const s of siteList) {
      if (s.dead) continue;
      const d = away(s, mx, mz);
      if (!s.furnished && !heavy && d < FURNISH_WITHIN) {
        furnish(s, true);
        heavy = true;
      }
      // stepped within UPDATE_WITHIN, and once more the frame he is first beyond it (R37 (a): see above)
      const within = d < UPDATE_WITHIN;
      if (!s.dead && (within || s.stepped) && s.built.update) {
        try {
          s.built.update(dt, p);
        } catch (e) {
          faulty(s, 'update()', e);
        }
      }
      s.stepped = within;
    }
    step?.(dt, p, camera, opts);
    warmTick += dt;
    if (warmTick >= WARM_TICK) {
      warmTick = 0;
      warmFolk();
      warmFigures(true);
      farWorld(camera);
    }
    weight(camera); // R38 (g), (h): every frame (the eye turns between two ticks)
  }

  return {
    root,
    live,
    plan,
    holds,
    gap,
    colliders,
    sight,
    roomAt,
    sites: siteTable,
    marks,
    spots,
    rooms,
    doorways,
    furnishAll() {
      for (const s of siteList) furnish(s);
      while (jobs.length) runJob(); // (and whatever a furnish in play left waiting)
    },
    setNight(k) {
      night = k;
      setNight?.(k);
      for (const s of siteList) tellNight(s); // R20: every sound site, furnished or not (one that throws is left alone)
    },
    update,
    levers, // R38: a bench may turn the weight's rules off to weigh the frame without them (the game never does)
    weight, // …and lay them for a camera of its own at once (as update does each frame)
    stats: () => ({
      sites: siteList.map((s) => s.id),
      furnished: siteList.filter((s) => s.furnished).map((s) => s.id),
      colliders: colliders.length,
      spots: spots.length,
      marks: Object.keys(marks).length,
      rooms: rooms.length,
      sightBoxes: boxes.length,
      doorways: doorways.length,
      night,
      weight: { casters: casters?.length ?? 0, castersOff: casters?.filter((c) => c.off).length ?? 0, scissor: Math.round(scissorShare * 1000) / 1000 },
      ...(stats?.() ?? {}),
    }),
  };
}
