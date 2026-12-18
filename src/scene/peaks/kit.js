import * as THREE from 'three';
import { makeRng, mesh, bake, bakeDeep, makeBatch, tone, paint } from '../meshUtils.js';
import { createFloors, boxSight } from '../floors.js';
import { createSky } from '../sky.js';
import { daylight } from '../daylight.js';
import { NORTH } from '../layout.js';
import { windTime, withWind } from '../wind.js';
import { softDotTexture, glowSprite } from '../sprites.js';
import { signpost, hallLines } from '../campus/signs.js';
import * as CAT from '../../school/catalogue.js';
import { paletteFor } from './palettes.js';
import { createLand, stairSteps } from './land.js';
import { raiseHall, hallSize, makeFrame } from './hallkit.js';
import { createPerson } from './people.js';
import { swayPieces, shelf as shelfProp } from './props.js';
import { buildBlimp, buildDock, buildBridge } from './skyways.js';

// The peak kit: what every mountain campus of Highstrand University is put
// together with. A peak's own file (tech.js is the worked example) declares
// its summit and what stands on it, and the kit makes it a PLACE main.js can
// set the player down in — exactly as campus/campus.js is one.
//
//   const P = createPeak({ id: 'tech', clock, palette?, seed?, fog? })
//   P.pad('plaza', [x0, x1, z0, z1], y, { ground, rail, face })     the level ground (land.js)
//   P.stair('up', [x0, x1, z0, z1], 'z', yAtLowEnd, yAtHighEnd)     …joined by stairs
//   P.hall('cs', { x, z, face }, { roof, arcade, windows })         a hall of the catalogue (hallkit.js)
//   P.dock({ x, z, face })   P.bridge('west', { z })   P.bridge('east', { z })   P.advisor({ x, z })
//   P.put(prop, { x, z, ry })   P.sign({...})   P.view({...})   P.exhibit({...})   P.bookcase({ x, z, ry })
//   P.live(group, { x, y, z, ry })  P.animate(fn)  P.place(name, x, y, z)  P.solid / P.block  P.person({...})  P.light(l)
//   glowing(geo, color, at) / halo(color, size, at)                 what glows (folded into one mesh, one cloud)
//   return P.finish()                                               → the place
//
// x runs east, z south (north is −z), y up; everything is square to x and z.
// spec/KIT-GUIDE.md is the builders' guide: every call with its options.
//
// THE BUDGET (spec/PEAKS.md): ≤ 250k triangles in the whole scene, ≤ 120 draw
// calls in any view, at most THREE PointLights — the kit's own room light,
// which follows him from classroom to classroom, and two of the peak's.
// Everything still is baked (by the chunk, so what is behind him is not
// drawn); each person is one skinned mesh, hidden when far; a hall's
// furnishing is not drawn from far off; lamps are never lights.

const CHUNK = 44; // the static scenery is baked in squares this wide, so the camera's frustum can leave most of it out
const PEOPLE_SEEN = 45; // a person out of doors is drawn within this many paces
const PEOPLE_INDOORS = 16; // …and a person indoors within this
const PEOPLE_NEAR = 22; // …and their joints turned every frame within this (further off, one frame in four)
const SIGNS_SEEN = 40; // a sign's painted words are drawn within this (they cannot be read from further)
const ROOM_LIGHT = 14;

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// The ring of bridges, should the catalogue not have it yet (it does: CATALOGUE.md)
const RING = CAT.RING ?? ['commons', 'languages', 'law', 'business', 'construction', 'engineering', 'tech', 'health', 'sports', 'farming'];

// a hall of the catalogue, as hallkit wants it
export function hallOfCatalogue(hallId) {
  const h = CAT.HALLS?.[hallId];
  if (!h) throw new Error(`peak kit: the catalogue has no hall "${hallId}"`);
  const rooms = CAT.roomsOfHall(hallId).map((id) => {
    const r = CAT.ROOMS[id];
    return {
      id, name: r.name, floor: r.floor ?? 0, lab: r.lab ?? null, labNote: r.labNote ?? null,
      stations: CAT.stationsOf ? CAT.stationsOf(id) : (r.stations ?? ['the demonstration table']),
      exhibits: r.exhibits ?? [], people: r.people ?? [], teacher: r.teacher, large: r.size === 'large' || r.large === true,
    };
  });
  if (!rooms.length) throw new Error(`peak kit: hall "${hallId}" has no rooms in the catalogue yet`);
  return { id: hallId, name: h.name, subject: h.subject ?? null, look: h.look ?? null, rooms };
}

// the halls the catalogue gives a campus: the peak file places every one of them
export const hallsOf = (campusId) => (CAT.hallsOfCampus ? CAT.hallsOfCampus(campusId) : []);

export function createPeak(def) {
  const id = def.id;
  if (!id) throw new Error('peak kit: createPeak({ id }) — which peak is this?');
  const campus = CAT.CAMPUSES?.[id] ?? null;
  const name = def.name ?? campus?.name ?? id;
  const palette = def.palette ?? paletteFor(id);
  const seed = def.seed ?? (hashString(id) % 100000);
  const rng = makeRng(seed);
  const k = RING.indexOf(id);
  const neighbors = def.neighbors ?? campus?.neighbors ?? (k >= 0 ? [RING[(k + RING.length - 1) % RING.length], RING[(k + 1) % RING.length]] : ['commons', 'commons']);

  const scene = new THREE.Scene();
  scene.name = `peak:${id}`;
  const sky = def.sky === false ? null : createSky(scene, def.clock ?? (() => new Date()), { turn: NORTH + Math.PI / 2 });
  if (scene.fog) {
    // the air of a mountain top: the next peaks stand clear, the far fells go to haze
    scene.fog.near = def.fog?.near ?? 80;
    scene.fog.far = def.fog?.far ?? 1000;
  }

  const land = createLand({ palette, seed });
  const floors = createFloors(land.heightAt);
  const colliders = [];
  const boxes = []; // the camera's guard (floors.js boxSight)
  const spots = [];
  const signs = [];
  const rooms = []; // the camera's rooms
  const g = new THREE.Group(); // everything still that is not a hall: baked by the chunk at finish()
  g.name = 'peak-static';
  const batches = new Map(); // the swaying green, by the chunk
  const hallsBuilt = [];
  const builtById = {};
  const halls = {};
  const classrooms = {};
  const teachers = {};
  const people = []; // { person, x, y, z, hall, intent, notice }
  const places = {};
  const arrivals = {};
  const bridges = [];
  const animators = [];
  const lights = [];
  let counselor = null;
  let dock = null;
  let blimp = null;
  let finished = false;
  const open = (what) => {
    if (finished) throw new Error(`peak "${id}": ${what} after finish() — declare everything first`);
  };

  const chunkKey = (x, z) => `${Math.floor(x / CHUNK)},${Math.floor(z / CHUNK)}`;
  const batch = {
    // P.batch.add(geo, { x, y, z, ry, s }): a swaying piece (a soup with `color` and `sway`), as meshUtils.makeBatch takes it
    add(geo, opts = {}) {
      const key = chunkKey(opts.x ?? 0, opts.z ?? 0);
      if (!batches.has(key)) batches.set(key, makeBatch({ sway: true }));
      batches.get(key).add(geo, opts);
    },
    get count() {
      let n = 0;
      for (const b of batches.values()) n += b.count;
      return n;
    },
  };

  const groundAt = (x, z, fromY = Infinity) => floors.groundAt(x, z, fromY);

  // ---------- the people ----------

  // Anyone who stands on the peak. The kit steps them (update), hides them when
  // far, and turns their eyes to him when he is near. main.js may still call a
  // professor's or the counselor's own update(dt, { gaze, speak }) as it does at
  // the Commons: here that only SAYS what they should attend to — the kit does
  // the stepping, so nobody is stepped twice.
  // P.person({ id, role, x, y, z, facing, woman, chore, seat, lie, look, wear, … }) — and, outdoors, with
  // { name, title, lines } they are someone to talk with (a spot { kind: 'person' }); solid unless solid: false.
  function person(opts) {
    open('P.person');
    const { room = null, hall = null, notice = 9, name: who = null, title = null, lines = null, solid = !room, staff = false, ...rest } = opts;
    if (rest.y === undefined || rest.y === null) rest.y = groundAt(rest.x, rest.z);
    const p = createPerson({ parent: scene, colors: palette.cloth, ...rest });
    // hall: the id of the hall they are indoors in — they are drawn with its furnishing, not by their own distance
    const entry = { person: p, x: p.x, y: p.y, z: p.z, hall: typeof hall === 'string' ? hall : hall?.id ?? null, room, notice, told: 0, gaze: null, speak: false, staff };
    people.push(entry);
    if (solid && !rest.seat && !rest.lie) colliders.push({ x: p.x, z: p.z, r: 0.3, y0: p.y - 0.3, y1: p.y + 1.7 });
    if (lines?.length && !room) {
      const n = spots.filter((s) => s.kind === 'person' && String(s.id).startsWith(`person:${id}:`)).length;
      spots.push({ id: `person:${id}:${n}`, kind: 'person', label: title ?? who ?? rest.role ?? 'someone', name: who, title, woman: !!rest.woman, lines: [...lines], x: p.x, y: p.y, z: p.z, radius: 1.6 });
    }
    const face = Object.create(p);
    face.update = (dt, { gaze = null, speak = false } = {}) => {
      entry.gaze = gaze;
      entry.speak = speak;
      entry.told = 2; // good for this frame and the next
    };
    entry.face = face;
    const spot = spots[spots.length - 1];
    if (spot?.kind === 'person' && spot.x === p.x && spot.z === p.z && !spot.person) spot.person = face;
    return face;
  }

  // ---------- what a peak calls ----------

  const P = {
    id, name, campus, palette, seed, rng, scene, sky, land, floors, colliders, boxes, spots, signs, rooms, g, batch,
    halls: hallsBuilt, people, places, neighbors,
    groundAt,
    person,

    pad(padId, rect, y, opts = {}) {
      open('P.pad');
      return land.pad(padId, rect, y, opts);
    },

    // a stair between two levels: yLow at the LOW-COORDINATE end of `axis` (x0, or z0), yHigh at the other
    stair(stairId, rect, axis, yLow, yHigh, opts = {}) {
      open('P.stair');
      const s = land.stair(stairId, rect, axis, yLow, yHigh, opts);
      floors.ramp({ minX: rect[0], maxX: rect[1], minZ: rect[2], maxZ: rect[3], axis, y0: yLow, y1: yHigh, steps: stairSteps(s) });
      return s;
    },

    // a walkable slab the peak draws itself (a footbridge, a pier): its edges are made safe, its mouths opened
    deck(deckId, rect, y) {
      open('P.deck');
      floors.slab({ minX: rect[0], maxX: rect[1], minZ: rect[2], maxZ: rect[3], y });
      return land.deck(deckId, rect, y);
    },

    hallSize(hallOrId, style = {}) {
      return hallSize(typeof hallOrId === 'string' ? hallOfCatalogue(hallOrId) : hallOrId, style);
    },

    // a hall of the catalogue, by its id: its rooms, their names, stations and professors are read there
    hall(hallId, placement, style = {}) {
      return P.hallFrom(hallOfCatalogue(hallId), placement, { signLines: safeLines(hallId), ...style });
    },

    // …or from data (a bench's fixture): { id, name, subject, rooms: [{ id, name, floor, lab, stations, teacher }] }
    hallFrom(hall, placement, style = {}) {
      open('P.hall');
      if (halls[hall.id]) throw new Error(`peak "${id}": hall "${hall.id}" is placed twice`);
      const H = raiseHall(P, hall, placement, style);
      scene.add(H.root, H.live);
      hallsBuilt.push(H);
      builtById[hall.id] = H;
      land.cover([H.bounds.minX, H.bounds.maxX, H.bounds.minZ, H.bounds.maxZ]);
      halls[hall.id] = { door: H.door, name: hall.name ?? hall.id };
      places[`hall:${hall.id}`] = { ...H.door, facing: H.frame.facing(Math.PI) };
      for (const room of hall.rooms) {
        const c = H.classrooms[room.id];
        classrooms[room.id] = c;
        teachers[room.id] = person({ id: room.id, role: 'professor', woman: room.teacher?.woman ?? null, x: c.teacher.x, y: c.teacher.y, z: c.teacher.z, facing: c.teacher.facing, hall: hall.id, room: room.id, notice: 11, staff: true });
      }
      return H;
    },

    // The landing stage and its blimp (skyways.js), on the summit's south side:
    // (x, z) the middle of the stage's landward edge, on the pad's own edge; face the way it juts out.
    dock({ x, z, face = 's', y = null }) {
      open('P.dock');
      if (dock) throw new Error(`peak "${id}": the dock is declared twice`);
      const F = makeFrame(x, z, face);
      const inside = F.pt(0, -0.6);
      const Y = y ?? land.heightAt(inside.x, inside.z);
      const D = buildDock({ colors: palette.cloth, rng, name });
      D.group.position.set(x, Y, z);
      D.group.rotation.y = F.turn;
      g.add(D.group);
      const r = F.rect(-D.stage.w / 2, D.stage.w / 2, 0, D.stage.d);
      P.deck('dock', [r.minX, r.maxX, r.minZ, r.maxZ], Y);
      railsOf(D.rails, F, Y);
      if (D.mast) colliders.push({ ...F.pt(D.mast.x, D.mast.z), r: D.mast.r ?? 0.4, y0: Y - 0.3, y1: Y + 12 });
      // the blimp at its mast
      blimp = buildBlimp({ colors: palette.cloth, id, name });
      const bp = F.pt(D.blimpAt.x, D.blimpAt.z);
      blimp.group.position.set(bp.x, Y + (D.blimpAt.y ?? 0), bp.z);
      blimp.group.rotation.y = (D.blimpAt.ry ?? 0) + F.turn;
      scene.add(blimp.group);
      // where he boards; the map of the peaks; the fare
      const at = F.pt(D.board.x, D.board.z);
      spots.push({ id: 'blimp', kind: 'blimp', label: 'the blimp', x: at.x, z: at.z, y: Y, radius: 2.2 });
      const mapAt = D.mapBoard.stand ? F.pt(D.mapBoard.stand.x, D.mapBoard.stand.z) : F.pt(D.mapBoard.x + Math.sin(D.mapBoard.facing ?? 0) * 1.0, D.mapBoard.z + Math.cos(D.mapBoard.facing ?? 0) * 1.0);
      // the board's parchment painted: the ring of the ten peaks, this one marked
      const mp = F.pt(D.mapBoard.x, D.mapBoard.z);
      const board = paintPeakMap(id, D.mapBoard.w, D.mapBoard.h);
      board.position.set(mp.x + Math.sin(F.facing(D.mapBoard.facing ?? 0)) * 0.015, Y + D.mapBoard.y, mp.z + Math.cos(F.facing(D.mapBoard.facing ?? 0)) * 0.015);
      board.rotation.y = F.facing(D.mapBoard.facing ?? 0);
      const holder = new THREE.Group();
      holder.name = 'peak-map-board';
      holder.add(board);
      signs.push({ group: holder }); // drawn only from near, as a sign is
      spots.push({ id: 'peak-map', label: 'the map of the peaks', x: mapAt.x, z: mapAt.z, y: Y, radius: 1.8 });
      const fare = D.fare ?? { x: D.board.x + 2.4, z: D.board.z, facing: Math.PI };
      const fp = F.pt(fare.x, fare.z);
      signpost(g, signs, fare.posts === false ? [] : colliders, { x: fp.x, y: Y + (fare.y ?? 0), z: fp.z, ry: F.facing(fare.facing ?? Math.PI), title: 'The Blimp', lines: ['10 coins a ride', 'to any peak of Highstrand'], width: fare.width ?? 2.2, posts: fare.posts !== false });
      // set down from the blimp: on the stage, turned to the summit
      const a = F.pt(0, D.stage.d * 0.42);
      arrivals.dock = { x: a.x, y: Y, z: a.z, facing: F.facing(Math.PI) };
      dock = { x: at.x, y: Y, z: at.z };
      places.dock = { ...arrivals.dock };
      places.blimp = { x: at.x, y: Y, z: at.z, facing: F.facing(D.board.facing ?? 0) };
      return { ...D, frame: F, y: Y };
    },

    // A bridge head toward the next peak along the ring: 'west' the one before this, 'east' the one after.
    // z: where along that edge; y, x: the pad's height and edge there (found if not given).
    bridge(side, { z, y = null, x = null, style = null, length = 56, width = 3.4, silhouette = true } = {}) {
      open('P.bridge');
      if (side !== 'west' && side !== 'east') throw new Error(`peak "${id}": a bridge goes 'west' or 'east'`);
      const to = neighbors[side === 'west' ? 0 : 1];
      if (bridges.some((b) => b.side === side)) throw new Error(`peak "${id}": the ${side} bridge is declared twice`);
      // the pad whose edge it leaves: the furthest that way at this z (and at this height, if one is given)
      const here = land.pads.filter((p) => z >= p.z0 && z <= p.z1 && (y === null || Math.abs(p.y - y) < 0.05));
      if (!here.length) throw new Error(`peak "${id}": no pad reaches z = ${z}${y === null ? '' : ` at height ${y}`} for the ${side} bridge`);
      const from = here.reduce((a, b) => (side === 'west' ? (b.x0 < a.x0 ? b : a) : b.x1 > a.x1 ? b : a));
      const X = x ?? (side === 'west' ? from.x0 : from.x1);
      const Y = y ?? from.y;
      const F = makeFrame(X, z, side === 'west' ? 'w' : 'e');
      const Bg = buildBridge({ colors: palette.cloth, style: style ?? def.bridge ?? 'stone', length, width, rng });
      Bg.group.position.set(X, Y, z);
      Bg.group.rotation.y = F.turn;
      g.add(Bg.group);
      // walked as far as two paces beyond the gate (reaching the gate is the crossing: main.js)
      const r = F.rect(-Bg.deck.w / 2, Bg.deck.w / 2, 0, Bg.gate.z + 2);
      P.deck(`bridge:${side}`, [r.minX, r.maxX, r.minZ, r.maxZ], Y);
      railsOf(Bg.rails, F, Y);
      const gate = F.pt(0, Bg.gate.z);
      bridges.push({ to, side, gate: { x: gate.x, y: Y, z: gate.z }, radius: 2.4 });
      const a = F.pt(0, Bg.gate.z - 5);
      arrivals[`bridge:${to}`] = { x: a.x, y: Y, z: a.z, facing: F.facing(Math.PI) };
      places[`gate:${side}`] = { ...arrivals[`bridge:${to}`] };
      // the sign at its foot
      const there = CAT.CAMPUSES?.[to];
      const sp = F.pt(-(Bg.deck.w / 2 + 1.7), -1.3);
      signpost(g, signs, colliders, { x: sp.x, y: Y, z: sp.z, ry: F.facing(Math.PI), title: `To ${there?.name ?? to}`, lines: [there?.plain ?? 'the next peak', 'a walk of about a hundred paces'], width: 2.6 });
      if (silhouette) land.neighbour(side, { palette: paletteFor(to), z, y: Y + (side === 'west' ? -4 : 3) });
      return { ...Bg, frame: F, to, x: X, y: Y, z };
    },

    // the peak's counselor (the catalogue names them), where he first meets them: by the dock
    advisor({ x, z, y = null, facing = 0 }) {
      open('P.advisor');
      const Y = y ?? groundAt(x, z);
      counselor = person({ id: `advisor:${id}`, role: 'advisor', woman: campus?.advisor?.woman ?? null, x, y: Y, z, facing, notice: 8, solid: false, staff: true });
      colliders.push({ x, z, r: 0.38, y0: Y - 0.5, y1: Y + 2 });
      spots.push({ id: 'counselor', kind: 'person', label: 'the counselor', x, z, y: Y, radius: 2.2 });
      places.advisor = { x: x + Math.sin(facing) * 1.4, y: Y, z: z + Math.cos(facing) * 1.4, facing: facing + Math.PI };
      return counselor;
    },

    // a board on two posts: title and a few short lines (about 40 letters each)
    sign({ x, z, y = null, ry = 0, title, lines = [], width = 2.6, posts = true }) {
      open('P.sign');
      return signpost(g, signs, colliders, { x, y: y ?? groundAt(x, z), z, ry, title, lines, width, posts });
    },

    // a look-out: E turns him to the view and names it. at: [x, y, z] what he looks toward
    view({ id: viewId, label, x, z, y = null, at, pitch = -0.08, line, finder = true }) {
      open('P.view');
      const Y = y ?? groundAt(x, z);
      spots.push({ id: `view:${viewId}`, kind: 'view', label: label ?? 'look out', x, y: Y, z, radius: 1.6, view: { at, pitch, line } });
      if (finder) {
        // a brass spyglass on a post, a pace toward the view
        const d = Math.hypot(at[0] - x, at[2] - z) || 1;
        const fx = x + ((at[0] - x) / d) * 0.95;
        const fz = z + ((at[2] - z) / d) * 0.95;
        const turn = Math.atan2(at[0] - x, at[2] - z);
        g.add(mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.15, 6), tone(palette.metal, 0.7), { x: fx, y: Y + 0.57, z: fz }));
        g.add(mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.55, 8), palette.metal, { x: fx, y: Y + 1.22, z: fz, rx: Math.PI / 2 - 0.12, ry: turn }));
        colliders.push({ x: fx, z: fz, r: 0.3, y0: Y - 0.5, y1: Y + 1.6 });
      }
      places[`view:${viewId}`] = { x, y: Y, z, facing: Math.atan2(at[0] - x, at[2] - z) };
    },

    // a thing out of doors he walks up to and reads (an orrery, a statue, a plaque): a spot { kind: 'exhibit' }
    exhibit({ x, z, y = null, label, title = label, text = '', radius = 1.8 }) {
      open('P.exhibit');
      const n = spots.filter((s) => s.kind === 'exhibit' && String(s.id).startsWith(`exhibit:${id}:`)).length;
      const spot = { id: `exhibit:${id}:${n}`, kind: 'exhibit', label, title, text, x, y: y ?? groundAt(x, z), z, radius };
      spots.push(spot);
      return spot;
    },

    // something round he cannot walk through: P.solid(x, z, r, { y0, y1 }) — heights default to a man's about the ground there
    solid(x, z, r, { y0 = null, y1 = null } = {}) {
      const base = groundAt(x, z);
      const c = { x, z, r, y0: y0 ?? base - 0.3, y1: y1 ?? base + 2.2 };
      colliders.push(c);
      return c;
    },
    // …and something square: P.block([x0, x1, z0, z1], { y0, y1, sight }) — sight: true also stops the camera's eye
    block([x0, x1, z0, z1], { y0 = null, y1 = null, sight = false } = {}) {
      const base = groundAt((x0 + x1) / 2, (z0 + z1) / 2);
      const c = { minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: y0 ?? base - 0.3, y1: y1 ?? base + 2.2 };
      colliders.push(c);
      if (sight) boxes.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, minY: c.y0, maxY: c.y1 });
      return c;
    },

    // Stand a prop of props.js (or any Group built about its own origin, front toward +z) on the peak.
    //   y    its foot (the ground there if not given) · ry its turn · solid: false leaves out its collider
    // What its userData asks is done: solid / solids → colliders; sway → the swaying batch;
    // parts → kept as Groups of their own, to be turned in P.animate.
    put(prop, { x, z, y = null, ry = 0, solid = true } = {}) {
      open('P.put');
      const Y = y ?? groundAt(x, z);
      prop.position.set(x, Y, z);
      prop.rotation.y = ry;
      const d = prop.userData ?? {};
      if (solid) addSolids(prop, x, Y, z, ry);
      if (d.sway) {
        for (const geo of swayPieces(prop)) batch.add(geo, { x, y: Y, z, ry });
        return prop;
      }
      keepParts(prop);
      g.add(prop);
      return prop;
    },

    // The peak's bookcase: E there opens the class books of this campus (main.js, spot shelf 'campus:<id>').
    // (x, z) where it stands, its back to the wall it is against; ry turns its front (+z) to where he reads.
    bookcase({ x, z, y = null, ry = 0, w = 2.2 }) {
      open('P.bookcase');
      if (spots.some((s) => s.kind === 'shelf')) throw new Error(`peak "${id}": one bookcase a peak`);
      const Y = y ?? groundAt(x, z);
      P.put(shelfProp({ w, h: 2.1, rows: 5, with: 'books', color: palette.wood ?? undefined, rng }), { x, z, y: Y, ry });
      const at = { x: x + Math.sin(ry) * 1.1, z: z + Math.cos(ry) * 1.1 };
      spots.push({ id: 'shelf', kind: 'shelf', shelf: `campus:${id}`, label: `the books of ${name}`, x: at.x, y: Y, z: at.z, radius: 1.8 });
      places.bookcase = { x: at.x, y: Y, z: at.z, facing: ry + Math.PI };
      return spots[spots.length - 1];
    },

    // name a place (the test world's "at", the benches' walks): every one must be reachable on foot
    place(placeName, x, y, z, facing = 0, extra = {}) {
      places[placeName] = { x, y: y ?? groundAt(x, z), z, facing, ...extra };
      return places[placeName];
    },

    // called every frame the peak is stepped: fn(dt, t, playerPos)
    animate(fn) {
      animators.push(fn);
    },

    // Something that MOVES, built by the peak itself (an orrery's arms, a turning wheel, a crane): a Group
    // whose meshes are folded here (each child Group to itself, keeping its transform) and which is added to
    // the scene OUTSIDE the great bake — so P.animate may turn it, or any child Group of it, every frame.
    //   P.live(group, { x, y, z, ry })   y defaults to the ground there; returns the group
    // A thing that only stands still goes to P.g (or P.put) instead: it is cheaper baked with its chunk.
    live(group, { x = null, y = null, z = null, ry = null } = {}) {
      open('P.live');
      if (x !== null && z !== null) group.position.set(x, y ?? groundAt(x, z), z);
      if (ry !== null) group.rotation.y = ry;
      bake(group); // bake() folds each Group's own meshes and goes on down into its child Groups
      scene.add(group);
      return group;
    },

    // one of the peak's own two lights (the kit keeps a third, for whichever classroom he is in)
    light(light) {
      if (lights.length >= 2) throw new Error(`peak "${id}": a peak has two lights of its own, no more (lamps are bright pieces and halos, never lights)`);
      lights.push(light);
      scene.add(light);
      return light;
    },

    finish,
  };

  function safeLines(hallId) {
    try {
      return hallLines(hallId);
    } catch {
      return null;
    }
  }

  // a skyway's rails, as segments in its own frame → thin colliders in the world
  function railsOf(rails, F, Y) {
    for (const r of rails ?? []) {
      const c = F.rect(Math.min(r.x0, r.x1) - 0.14, Math.max(r.x0, r.x1) + 0.14, Math.min(r.z0, r.z1) - 0.14, Math.max(r.z0, r.z1) + 0.14);
      colliders.push({ ...c, y0: Y + (r.y0 ?? -0.3), y1: Y + Math.max(r.y1 ?? 1.7, 1.7) }); // never lower than a leap clears
    }
  }

  // a prop's colliders: userData.solid (about its origin) and userData.solids (each at its own x, z in the prop's frame)
  function addSolids(prop, x, Y, z, ry) {
    const d = prop.userData ?? {};
    const cos = Math.cos(ry);
    const sin = Math.sin(ry);
    const quarter = Math.abs(sin) < 1e-6 || Math.abs(cos) < 1e-6;
    const one = (s) => {
      const lx = s.x ?? 0;
      const lz = s.z ?? 0;
      const wx = x + lx * cos + lz * sin;
      const wz = z - lx * sin + lz * cos;
      const y0 = Y + (s.y ?? 0) - 0.2;
      const y1 = Y + (s.y ?? 0) + (s.h ?? d.h ?? 1.2);
      if (s.r !== undefined) colliders.push({ x: wx, z: wz, r: s.r, y0, y1 });
      else if (quarter) {
        const hx = Math.abs(cos) > 0.5 ? s.hx : s.hz;
        const hz = Math.abs(cos) > 0.5 ? s.hz : s.hx;
        colliders.push({ minX: wx - hx, maxX: wx + hx, minZ: wz - hz, maxZ: wz + hz, y0, y1 });
      } else colliders.push({ x: wx, z: wz, halfX: s.hx, halfZ: s.hz, cos, sin, y0, y1 }); // turned on the map (player.js knows the shape)
    };
    if (d.solid) one(d.solid);
    for (const s of d.solids ?? []) one(s);
  }

  // a prop's moving parts are baked each to itself now, so the great bake at finish() leaves them be
  function keepParts(prop) {
    for (const part of Object.values(prop.userData?.parts ?? {})) {
      for (const one of Array.isArray(part) ? part : [part]) {
        if (!one) continue;
        if (one.isMesh) one.userData.keep = true;
        else bake(one);
      }
    }
  }

  // ====================================================================
  // finish(): everything drawn and made safe; the place handed back
  // ====================================================================

  function finish() {
    open('P.finish()');
    if (!dock && !def.partial) throw new Error(`peak "${id}": no P.dock({ x, z }) — every peak has its landing stage on the south side`);
    if (!counselor && !def.partial) throw new Error(`peak "${id}": no P.advisor({ x, z }) — every peak has its counselor by the dock`);
    if (bridges.length < 2 && !def.partial) throw new Error(`peak "${id}": P.bridge('west', …) and P.bridge('east', …) are both needed — the ring of bridges passes through every peak`);
    finished = true;

    // the land: every edge made safe, the ground, the rock, the cloud
    const built = land.build({ g, colliders, boxes });
    for (const m of built.meshes) scene.add(m);

    // the halls: walls and furnishing, each baked to itself
    for (const H of hallsBuilt) H.bake();

    // the static scenery, by the chunk
    g.updateMatrixWorld(true);
    const chunks = new Map();
    const v = new THREE.Vector3();
    for (const child of [...g.children]) {
      child.getWorldPosition(v);
      const key = chunkKey(v.x, v.z);
      if (!chunks.has(key)) {
        const c = new THREE.Group();
        c.name = `peak-chunk:${key}`;
        chunks.set(key, c);
      }
      chunks.get(key).add(child);
    }
    const flames = [];
    const halos = [];
    for (const c of chunks.values()) {
      bakeDeep(c, { smallBelow: 0.3 });
      scene.add(c);
      c.updateMatrixWorld(true);
      c.traverse((o) => {
        if (o.isMesh && o.userData.glow) flames.push(o);
        else if (o.isSprite && o.name === 'halo') halos.push(o);
      });
    }
    // …and every glowing piece stood in a hall (a lab's lamps, its glowing slates and crystals): into the same two
    for (const H of hallsBuilt) {
      H.root.updateMatrixWorld(true);
      H.root.traverse((o) => {
        if (o.isMesh && o.userData.glow) flames.push(o);
        else if (o.isSprite && o.name === 'halo') halos.push(o);
      });
    }
    // every lamp's flame folded into one unlit mesh, every halo into one cloud of points: two draw calls for all the peak's lamps
    const glow = foldGlow(flames, halos);
    if (glow.flames) scene.add(glow.flames);
    if (glow.halos) scene.add(glow.halos);

    // the swaying green
    const leaf = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.07);
    leaf.userData.own = true;
    for (const b of batches.values()) {
      if (!b.count) continue;
      const m = b.build(leaf, { cast: true, receive: true });
      m.name = 'peak-green';
      scene.add(m);
    }

    // the signs' boards (signs.js makes them unbaked: each is a canvas)
    const signGroup = new THREE.Group();
    signGroup.name = 'peak-signs';
    for (const s of signs) signGroup.add(s.group);
    scene.add(signGroup);

    // the one room light, moved to the classroom he is in (in the scene from the start: no shader is remade when it is first lit)
    const roomLight = new THREE.PointLight(0xffdcae, 0, 20, 1.0);
    roomLight.name = 'room-light';
    scene.add(roomLight);
    let litRoom = null;

    const sight = boxSight(boxes);
    const roomAt = (x, y, z) => rooms.find((r) => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ && y >= r.minY && y < r.maxY) ?? null;
    const roomList = Object.values(classrooms);
    const classroomAt = (p) => roomList.find((c) => p.x > c.box.minX && p.x < c.box.maxX && p.z > c.box.minZ && p.z < c.box.maxZ && p.y + 1 > c.box.minY && p.y + 1 < c.box.maxY) ?? null;

    const head = { x: 0, y: 0, z: 0 };
    let t = 0;
    function update(dt, playerPos, camera) {
      t += dt;
      windTime.value += dt;
      sky?.update(dt, playerPos, camera);
      for (const H of hallsBuilt) H.near = H.update(dt, playerPos);

      // the light of the room he is in
      const c = classroomAt(playerPos);
      if (c && c !== litRoom) roomLight.position.set(c.lamp.x, c.lamp.y, c.lamp.z);
      if (c) litRoom = c;
      roomLight.intensity += ((c ? ROOM_LIGHT : 0) - roomLight.intensity) * Math.min(1, dt * 6);

      // the people: those near stepped, those far hidden
      head.x = playerPos.x;
      head.y = playerPos.y + 1.15;
      head.z = playerPos.z;
      for (const e of people) {
        const d = Math.hypot(e.x - playerPos.x, e.z - playerPos.z);
        // indoors: only while their hall's furnishing is drawn, and only from near (through a door or a window)
        const show = e.hall ? !!builtById[e.hall]?.near && d < PEOPLE_INDOORS && Math.abs(e.y - playerPos.y) < 4 : d < PEOPLE_SEEN;
        if (show === e.person.hidden) e.person.setHidden(!show);
        if (!show) continue;
        const told = e.told > 0;
        if (told) e.told--;
        const attends = d < e.notice && Math.abs(e.y - playerPos.y) < 2;
        e.person.update(dt, { gaze: told ? e.gaze : attends ? head : null, speak: told ? e.speak : false, far: d > PEOPLE_NEAR });
      }

      for (const s of signs) s.group.visible = Math.hypot(s.group.position.x - playerPos.x, s.group.position.z - playerPos.z) < SIGNS_SEEN; // (a signpost's board is baked with the scenery: it stays)
      if (glow.halos) glow.halos.material.uniforms.uDim.value = 0.3 + 0.7 * daylight.night;
      blimp?.update(dt, t);
      for (const fn of animators) fn(dt, t, playerPos);
    }

    function dispose() {
      for (const H of hallsBuilt) H.dispose();
      const allLights = new Set([roomLight, ...lights]);
      scene.traverse((o) => {
        if (o.isLight) allLights.add(o); // (the sky's key light among them: its 2048² shadow map is freed only by its dispose())
        o.geometry?.dispose?.();
        o.skeleton?.dispose?.();
        const m = o.material;
        // only what is this peak's alone: the shared materials (mat(), the baked one, the people's) serve other scenes
        if (m?.userData?.own) m.dispose();
        if (m?.map?.isCanvasTexture && m.map !== softDotTexture()) {
          m.map.dispose();
          m.dispose();
        }
      });
      for (const l of allLights) l.dispose?.();
      scene.clear();
      colliders.length = spots.length = boxes.length = people.length = 0;
    }

    // a desk a student already sits at is not his to take: its seat is marked taken (main.js passes it over when it
    // seats him for a test) and its desk spot is taken away — whichever of a peak's parts seated the student there
    for (const [roomId, c] of Object.entries(classrooms)) {
      (c.seats ?? []).forEach((seat, i) => {
        if (!people.some((e) => Math.hypot(e.x - seat.x, e.z - seat.z) < 0.6 && Math.abs((e.y ?? seat.y) - seat.y) < 1.2)) return;
        seat.taken = true;
        const k = spots.findIndex((q) => q.kind === 'desk' && q.room === roomId && q.seat === i);
        if (k >= 0) spots.splice(k, 1);
      });
    }

    // what the scene holds (the benches hold it against the budget)
    let triangles = 0;
    let meshes = 0;
    let pointLights = 0;
    scene.traverse((o) => {
      if (o.isPointLight) pointLights++;
      if (!(o.isMesh || o.isPoints) || !o.geometry) return;
      meshes++;
      if (o.isMesh) triangles += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    });

    const place = {
      id: 'campus',
      peak: id,
      name,
      scene,
      sky,
      spawn: { ...(arrivals.dock ?? { x: 0, y: groundAt(0, 0), z: 0, facing: 0 }) },
      arrivals,
      bound: land.bound(),
      groundAt,
      floors,
      colliders,
      spots,
      rooms: roomAt,
      sight,
      waterAt: land.waterAt,
      classrooms,
      teachers,
      counselor,
      halls,
      // everyone else on the peak (the rooms' assistants, students, passers-by): scholar-shaped, as the teachers
      people: people.filter((e) => !e.staff).map((e) => e.face),
      dock,
      bridges: bridges.map(({ to, gate, radius }) => ({ to, gate, radius })),
      places,
      update,
      dispose,
      // is this spot of the plan ground a man may stand on? (the benches' question)
      walkable: (x, z) => !!land.walkable(x, z),
      stats: { triangles: Math.round(triangles), meshes, pointLights, rooms: roomList.length, people: people.length, colliders: colliders.length, spots: spots.length, land: built.stats },
    };
    return place;
  }

  return P;
}

// ---------- what glows: for a peak's own pieces (a lab's slates, its crystals, a coil's spark) ----------

// glowing(geo, color, { x, y, z, rx, ry, rz }) → an UNLIT mesh (its colour on its vertices) that the kit folds,
// with every lamp flame on the peak, into ONE mesh at finish(): stand as many as you like, in a hall (R.add)
// or out of doors (P.g). In a P.live group it stays a mesh of its own (it moves), so keep those few.
// halo(color, size, { x, y, z, opacity }) → a soft additive glow about it, folded likewise into one cloud.
const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
GLOW.name = 'peak-glow';
export function glowing(geo, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0 } = {}) {
  const m = new THREE.Mesh(paint(geo.index ? geo.toNonIndexed() : geo, color), GLOW);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.userData.glow = true;
  return m;
}
export function halo(color, size, { x = 0, y = 0, z = 0, opacity = 0.5 } = {}) {
  const s = glowSprite(color, size, opacity);
  s.position.set(x, y, z);
  s.name = 'halo';
  s.userData.opacity = opacity;
  return s;
}

// ---------- the map of the peaks on the dock's board ----------

// The ten peaks in their ring, the bridges between, the blimps' lines across the middle to the
// Commons, and this peak ringed in red: "You are here". A plane of w × h (the board's face) with a
// canvas drawn once. In plain node (the benches) the canvas is a stand-in and nothing is drawn.
function paintPeakMap(hereId, w, h) {
  const W = 512;
  const H = Math.round((W * h) / w);
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  if (canvas) {
    canvas.width = W;
    canvas.height = H;
  }
  const c = canvas?.getContext?.('2d');
  if (c) {
    c.fillStyle = '#ece2c6';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#6b5232';
    c.lineWidth = 4;
    c.strokeRect(6, 6, W - 12, H - 12);
    c.fillStyle = '#3d2c18';
    c.textAlign = 'center';
    c.font = 'bold 26px "IM Fell English", Georgia, serif';
    c.fillText('The Peaks of Highstrand', W / 2, 38);
    const cx = W / 2;
    const cy = H / 2 + 16;
    const rx = W * 0.36;
    const ry = (H - 110) / 2;
    const ring = RING.filter((p) => p !== 'commons');
    const at = (i) => {
      const a = -Math.PI / 2 + (i / ring.length) * Math.PI * 2;
      return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    };
    // the bridges round the ring (the Commons in the middle; its own bridges reach the first and the last)
    c.strokeStyle = '#8a6a3a';
    c.lineWidth = 3;
    c.setLineDash?.([8, 6]);
    c.beginPath();
    ring.forEach((_, i) => {
      const [x, y] = at(i);
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    });
    c.stroke();
    c.beginPath();
    c.moveTo(...at(0));
    c.lineTo(cx, cy);
    c.lineTo(...at(ring.length - 1));
    c.stroke();
    // the blimps' lines, every peak to the Commons
    c.setLineDash?.([2, 6]);
    c.strokeStyle = '#4f8fa0';
    c.lineWidth = 2;
    ring.forEach((_, i) => {
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(...at(i));
      c.stroke();
    });
    c.setLineDash?.([]);
    const dot = (x, y, id) => {
      const here = id === hereId;
      c.fillStyle = here ? '#a8322a' : '#6b5232';
      c.beginPath();
      c.moveTo(x, y - 11);
      c.lineTo(x + 10, y + 7);
      c.lineTo(x - 10, y + 7);
      c.closePath();
      c.fill();
      if (here) {
        c.strokeStyle = '#a8322a';
        c.lineWidth = 3;
        c.beginPath();
        c.arc(x, y, 19, 0, Math.PI * 2);
        c.stroke();
      }
      c.fillStyle = here ? '#a8322a' : '#3d2c18';
      c.font = `${here ? 'bold ' : ''}17px "IM Fell English", Georgia, serif`;
      c.fillText(CAT.CAMPUSES?.[id]?.name ?? id, x, y + 27);
      if (here) {
        c.font = 'italic 15px "IM Fell English", Georgia, serif';
        c.fillText('You are here', x, y + 44);
      }
    };
    dot(cx, cy, 'commons');
    ring.forEach((p, i) => dot(...at(i), p));
    c.fillStyle = '#5a4630';
    c.font = 'italic 15px "IM Fell English", Georgia, serif';
    c.fillText('The blimp: 10 coins to any peak · the bridges: a walk', W / 2, H - 16);
  }
  const map = canvas && c ? new THREE.CanvasTexture(canvas) : null;
  if (map) map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ color: map ? 0xffffff : 0xe9dfc4, map });
  material.userData.own = true;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.96, h * 0.94), material);
  face.name = 'peak-map-face';
  return face;
}

// ---------- lamps: flames to one mesh, halos to one cloud of points ----------

const HALO_VERT = `
attribute float size;
attribute vec3 tint;
uniform float uScale;
varying vec3 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const HALO_FRAG = `
uniform sampler2D map;
uniform float uDim;
varying vec3 vTint;
void main() {
  float a = texture2D(map, gl_PointCoord).a;
  gl_FragColor = vec4(vTint * a * uDim, 1.0);
}`;

function foldGlow(flames, halos) {
  const out = { flames: null, halos: null };
  if (flames.length) {
    const pos = [];
    const col = [];
    const v = new THREE.Vector3();
    for (const m of flames) {
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
      const p = geo.attributes.position;
      const c = geo.attributes.color;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
        pos.push(v.x, v.y, v.z);
        if (c) col.push(c.getX(i), c.getY(i), c.getZ(i));
        else col.push(1, 0.83, 0.54);
      }
      m.parent?.remove(m);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    out.flames = new THREE.Mesh(geo, flames[0].material);
    out.flames.name = 'peak-flames';
  }
  if (halos.length) {
    const pos = [];
    const tint = [];
    const size = [];
    const v = new THREE.Vector3();
    for (const s of halos) {
      s.getWorldPosition(v);
      pos.push(v.x, v.y, v.z);
      const c = s.material.color;
      const o = s.userData.opacity ?? s.material.opacity ?? 0.5;
      tint.push(c.r * o, c.g * o, c.b * o);
      size.push(s.scale.x);
      s.parent?.remove(s);
      s.material.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
    geo.setAttribute('size', new THREE.Float32BufferAttribute(size, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: { map: { value: softDotTexture() }, uScale: { value: 600 }, uDim: { value: 1 } },
      vertexShader: HALO_VERT,
      fragmentShader: HALO_FRAG,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    material.userData.own = true;
    const points = new THREE.Points(geo, material);
    points.name = 'peak-halos';
    points.frustumCulled = false;
    const buf = new THREE.Vector2();
    // a halo is as wide on the screen as a thing its size would be at its distance
    points.onBeforeRender = (renderer, _scene, camera) => {
      material.uniforms.uScale.value = renderer.getDrawingBufferSize(buf).y / (2 * Math.tan(((camera.fov ?? 50) * Math.PI) / 360));
    };
    out.halos = points;
  }
  return out;
}
