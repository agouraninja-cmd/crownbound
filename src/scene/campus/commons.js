import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, makeRng } from '../meshUtils.js';
import { raiseHall, makeFrame } from '../peaks/hallkit.js';
import { createPerson } from '../peaks/people.js';
import { paletteFor } from '../peaks/palettes.js';
import { buildBlimp, buildDock, buildBridge } from '../peaks/skyways.js';
import * as PR from '../peaks/props.js';
import * as CAT from '../../school/catalogue.js';
import { signpost, hallLines } from './signs.js';
import { drape } from './vines.js';
import { campusLand } from './terrain.js';

// Highstrand Commons: what the Gen Ed & Liberal Arts campus adds to the old
// summit (campus.js builds the summit itself — the land, the lawn, the two old
// halls, the library, the falls — and calls this once).
//
//   the west terrace (y −3)    the Agora (the social sciences), its back to the Scriptorium's
//                              platform; the Herald House (communication and journalism) at its
//                              west end, its front to the east
//   the theater's terrace (−6) one level with the gate's plaza: the Great Theater (theater.js,
//                              built by its own module when it is there)
//   the south-east terrace (−3) the Hall of Natural Sciences (the Alembic) with its glasshouse
//                              against its south end, and the sky dock jutting south off the
//                              terrace's edge, the blimp moored at it
//   the knob (y 8)             the Atheneum (history, philosophy, religious studies) under its
//                              dome, at the top of the viaduct
//   the two bridges            west off the Scriptorium's west terrace (y 3) to the farming peak,
//                              east off the Hall's platform (y 0) to the languages peak
//
// Every hall is raised with the peak kit (peaks/hallkit.js raiseHall) in the
// Commons' own sandstone, and every lab room furnished for its kind (LABS).
//
//   buildCommons({ scene, floors, colliders, boxes, spots, signs, rooms, g, vines, plant, theater, clock }) → {
//     halls        { [hallId]: { door, name } }     classrooms, teachers   (by room id)
//     people       the rooms' own people (their faces: { x, y, z, update })
//     person(opts) one more person, stepped with the rest (campus.js stands the math professors so)
//     dock, bridges, arrivals, places, bound rects (rects)
//     update(dt, playerPos)   dispose()   stats
//   }

const SEED = 6100; // this file's own stream of chance (campus.js keeps its own)
const PEOPLE_SEEN = 45;
const PEOPLE_INDOORS = 16;
const PEOPLE_NEAR = 22;
const RING = CAT.RING ?? ['commons', 'languages', 'law', 'business', 'construction', 'engineering', 'tech', 'health', 'sports', 'farming'];

const COPPER_GREEN = 0x5e9a84;
const COPPER_GREEN_DARK = 0x467a66;

// where each hall stands, and how it is dressed (hallkit's frame: front at z, facing `face`)
export const COMMONS_HALLS = {
  agora: { at: { x: -32.25, z: 37, face: 's', y: -3 }, style: { roof: 'dome', arcade: 'column', windows: 'arch', stair: 'right', palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } } },
  herald: { at: { x: -47.7, z: 26, face: 'e', y: -3 }, style: { roof: 'gable', arcade: 'none', windows: 'arch', stair: 'left', palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } } },
  alembic: { at: { x: 17, z: 38.5, face: 'w', y: -3 }, style: { roof: 'flat', arcade: 'arch', windows: 'square', stair: 'right', palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } } },
  atheneum: { at: { x: 50.5, z: -35, face: 's', y: 8 }, style: { roof: 'dome', arcade: 'arch', windows: 'arch', stair: 'left', palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } } },
};

// the Great Theater's lot (theater.js's frame: x 0..30, z 0..20 from here, its front at x 30)
export const THEATER_ORIGIN = { x: -45, z: 42, y: -6 };
// the dock's place on the south-east terrace's south edge, and the bridges' heads
export const DOCK_AT = { x: 40, z: 60, y: -3 };
export const BRIDGE_AT = { west: { x: -60, z: 9, y: 3 }, east: { x: 60, z: -1, y: 0 } };

export function buildCommons({ scene, floors, colliders, boxes, spots, signs, rooms, g, vines, plant = null, theater = null, clock = null }) {
  const rng = makeRng(SEED);
  const pal = paletteFor('commons');
  const classrooms = {};
  const teachers = {};
  const people = []; // { person, face, x, y, z, hall, notice, told, gaze, speak, staff }
  const places = {};
  const arrivals = {};
  const halls = {};
  const built = {};
  const rects = []; // the walkable ground beyond the summit's round (the decks): campus.js's bound
  const animators = [];

  // ---------- the people ----------
  function person(opts) {
    const { room = null, hall = null, notice = 9, name: who = null, title = null, lines = null, solid = !room, staff = false, ...rest } = opts;
    if (rest.y === undefined || rest.y === null) rest.y = floors.groundAt(rest.x, rest.z);
    const p = createPerson({ parent: scene, colors: pal.cloth, ...rest });
    const e = { person: p, x: p.x, y: p.y, z: p.z, hall: typeof hall === 'string' ? hall : hall?.id ?? null, room, notice, told: 0, gaze: null, speak: false, staff };
    people.push(e);
    if (solid && !rest.seat && !rest.lie) colliders.push({ x: p.x, z: p.z, r: 0.3, y0: p.y - 0.3, y1: p.y + 1.7 });
    if (lines?.length && !room) spots.push({ id: `person:commons:${people.length}`, kind: 'person', label: title ?? who ?? rest.role ?? 'someone', name: who, title, lines: [...lines], x: p.x, y: p.y, z: p.z, radius: 1.6 });
    const face = Object.create(p);
    face.update = (dt, { gaze = null, speak = false } = {}) => {
      e.gaze = gaze;
      e.speak = speak;
      e.told = 2;
    };
    e.face = face;
    return face;
  }

  // what raiseHall is handed: the campus's own lists, in the Commons' palette
  const P = { palette: pal, colliders, boxes, floors, spots, rooms, signs, g, person, land: { heightAt: campusLand } };

  // ---------- the halls ----------
  for (const [id, { at, style }] of Object.entries(COMMONS_HALLS)) {
    if (!CAT.HALLS?.[id]) continue; // (a hall the catalogue has not got: nothing raised)
    const def = hallDef(id);
    const H = raiseHall(P, def, at, { signLines: safeLines(id), ...style });
    scene.add(H.root, H.live);
    built[id] = H;
    halls[id] = { door: H.door, name: def.name };
    places[`hall:${id}`] = { ...H.door, facing: H.frame.facing(Math.PI) };
    for (const room of def.rooms) {
      const c = H.classrooms[room.id];
      classrooms[room.id] = c;
      teachers[room.id] = person({ id: room.id, role: 'professor', woman: room.teacher?.woman ?? null, x: c.teacher.x, y: c.teacher.y, z: c.teacher.z, facing: c.teacher.facing, hall: id, room: room.id, notice: 11, staff: true });
    }
    for (const R of Object.values(H.rooms)) LABS[R.lab]?.(R, rng);
    ivyOn(H, vines, rng);
  }
  // the Alembic's still-head on its roof, and its glasshouse
  if (built.alembic) {
    const H = built.alembic;
    const top = H.plan.top;
    H.group.add(mesh(new THREE.CylinderGeometry(1.1, 1.3, 1.6, 10), 0xb87333, { x: -3, y: top + 1.2, z: -7 }));
    H.group.add(mesh(new THREE.SphereGeometry(1.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xc98a4a, { x: -3, y: top + 2.0, z: -7 }));
    H.group.add(mesh(new THREE.CylinderGeometry(0.16, 0.22, 2.6, 6), 0xb87333, { x: -1.6, y: top + 3.0, z: -7, rz: -0.9 }));
    glasshouse({ x0: 21.5, x1: 31, z0: 48.6, z1: 58, y: -3 });
  }
  if (built.herald) {
    // the bell on its gable
    const H = built.herald;
    H.group.add(mesh(new THREE.BoxGeometry(1.2, 1.6, 1.2), pal.wallLight, { x: 0, y: H.plan.top + 3.6, z: -1.6 }));
    H.group.add(mesh(new THREE.ConeGeometry(0.42, 0.6, 8, 1, true), pal.metal, { x: 0, y: H.plan.top + 3.9, z: -1.6 }));
  }

  // ---------- the Great Theater (theater.js), when it is there ----------
  let show = null;
  if (typeof theater === 'function') {
    show = theater({ floors, origin: { ...THEATER_ORIGIN }, clock });
    scene.add(show.group);
    colliders.push(...(show.colliders ?? []));
    boxes.push(...(show.boxes ?? []));
    rooms.push(...(show.rooms ?? []));
    spots.push(...(show.spots ?? []));
    for (const l of show.lights ?? []) if (!l.parent) show.group.add(l);
    for (const [id, c] of Object.entries(show.classrooms ?? {})) {
      classrooms[id] = c;
      if (c.teacher && !show.teachers?.[id]) teachers[id] = person({ id, role: 'professor', woman: CAT.ROOMS?.[id]?.teacher?.woman ?? null, x: c.teacher.x, y: c.teacher.y, z: c.teacher.z, facing: c.teacher.facing, hall: 'theater', room: id, notice: 11, staff: true });
    }
    Object.assign(teachers, show.teachers ?? {});
    Object.assign(places, show.places ?? {});
    halls.theater = { door: show.door ?? { x: THEATER_ORIGIN.x + 31.5, y: THEATER_ORIGIN.y, z: THEATER_ORIGIN.z + 10 }, name: CAT.HALLS?.theater?.name ?? 'the Great Theater' };
  }

  // ---------- the sky dock and its blimp ----------
  let dock = null;
  let blimp = null;
  {
    const { x, z, y: Y } = DOCK_AT;
    const F = makeFrame(x, z, 's');
    const D = buildDock({ colors: pal.cloth, rng, name: 'Highstrand Commons' });
    D.group.position.set(x, Y, z);
    D.group.rotation.y = F.turn;
    g.add(D.group);
    const r = F.rect(-D.stage.w / 2, D.stage.w / 2, 0, D.stage.d);
    floors.slab({ ...r, y: Y });
    rects.push(r);
    railsOf(D.rails, F, Y);
    if (D.mast) colliders.push({ ...F.pt(D.mast.x, D.mast.z), r: D.mast.r ?? 0.4, y0: Y - 0.3, y1: Y + 12 });
    blimp = buildBlimp({ colors: pal.cloth, id: 'commons', name: 'Highstrand Commons' });
    const bp = F.pt(D.blimpAt.x, D.blimpAt.z);
    blimp.group.position.set(bp.x, Y + (D.blimpAt.y ?? 0), bp.z);
    blimp.group.rotation.y = (D.blimpAt.ry ?? 0) + F.turn;
    scene.add(blimp.group);
    const at = F.pt(D.board.x, D.board.z);
    spots.push({ id: 'blimp', kind: 'blimp', label: 'the blimp', x: at.x, z: at.z, y: Y, radius: 2.2 });
    const mb = D.mapBoard;
    const mapAt = mb.stand ? F.pt(mb.stand.x, mb.stand.z) : F.pt(mb.x + Math.sin(mb.facing ?? 0), mb.z + Math.cos(mb.facing ?? 0));
    const mp = F.pt(mb.x, mb.z);
    const board = peakMap(mb.w, mb.h);
    const turn = F.facing(mb.facing ?? 0);
    board.position.set(mp.x + Math.sin(turn) * 0.015, Y + mb.y, mp.z + Math.cos(turn) * 0.015);
    board.rotation.y = turn;
    const holder = new THREE.Group();
    holder.name = 'peak-map-board';
    holder.add(board);
    signs.push({ group: holder });
    spots.push({ id: 'peak-map', label: 'the map of the peaks', x: mapAt.x, z: mapAt.z, y: Y, radius: 1.8 });
    const fare = D.fare ?? { x: D.board.x + 2.4, z: D.board.z, facing: Math.PI };
    const fp = F.pt(fare.x, fare.z);
    signpost(g, signs, fare.posts === false ? [] : colliders, { x: fp.x, y: Y + (fare.y ?? 0), z: fp.z, ry: F.facing(fare.facing ?? Math.PI), title: 'The Blimp', lines: ['10 coins a ride', 'to any peak of Highstrand'], width: fare.width ?? 2.2, posts: fare.posts !== false });
    const a = F.pt(0, D.stage.d * 0.42);
    arrivals.dock = { x: a.x, y: Y, z: a.z, facing: F.facing(Math.PI) };
    dock = { x: at.x, y: Y, z: at.z };
    places.dock = { ...arrivals.dock };
    places.blimp = { x: at.x, y: Y, z: at.z, facing: F.facing(D.board.facing ?? 0) };
    // the way to it, from the terrace
    signpost(g, signs, colliders, { x: x - 7.6, y: Y, z: z - 1.4, ry: 0, title: 'The Sky Dock', lines: ['The blimp to every peak', '10 coins a ride'], width: 2.3 });
  }

  // ---------- the bridges ----------
  const bridges = [];
  for (const side of ['west', 'east']) {
    const { x: X, z, y: Y } = BRIDGE_AT[side];
    const to = RING[(RING.indexOf('commons') + (side === 'west' ? RING.length - 1 : 1)) % RING.length];
    const F = makeFrame(X, z, side === 'west' ? 'w' : 'e');
    const B = buildBridge({ colors: pal.cloth, style: 'stone', length: 56, width: 3.4, rng });
    B.group.position.set(X, Y, z);
    B.group.rotation.y = F.turn;
    g.add(B.group);
    const r = F.rect(-B.deck.w / 2, B.deck.w / 2, -0.6, B.gate.z + 2);
    floors.slab({ ...r, y: Y });
    rects.push(r);
    railsOf(B.rails, F, Y);
    // the deck's far end: no walking off it past the gate
    colliders.push({ ...F.rect(-B.deck.w / 2, B.deck.w / 2, B.gate.z + 2, B.gate.z + 2.4), y0: Y - 1, y1: Y + 3 });
    const gate = F.pt(0, B.gate.z);
    bridges.push({ to, side, gate: { x: gate.x, y: Y, z: gate.z }, radius: 2.4 });
    const a = F.pt(0, B.gate.z - 5);
    arrivals[`bridge:${to}`] = { x: a.x, y: Y, z: a.z, facing: F.facing(Math.PI) };
    places[`gate:${side}`] = { ...arrivals[`bridge:${to}`] };
    const there = CAT.CAMPUSES?.[to];
    const sp = F.pt(-(B.deck.w / 2 + 1.7), -1.3);
    signpost(g, signs, colliders, { x: sp.x, y: Y, z: sp.z, ry: F.facing(Math.PI), title: `To ${there?.name ?? to}`, lines: [there?.plain ?? 'the next peak', 'a walk of about a hundred paces'], width: 2.6 });
  }

  // ---------- the glasshouse: iron and glass on a sandstone sill, full of living plants ----------
  function glasshouse({ x0, x1, z0, z1, y }) {
    const IRON = 0x3c4a44;
    const glass = new THREE.MeshLambertMaterial({ color: 0xbfe3e0, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
    glass.userData.own = true;
    const gh = new THREE.Group();
    gh.name = 'glasshouse';
    const W = x1 - x0;
    const D = z1 - z0;
    const cx = (x0 + x1) / 2;
    const eave = 2.8;
    const ridge = 4.6;
    // the sill, all round but the door at its south end
    const door = { a0: cx - 0.9, a1: cx + 0.9 };
    for (const [ax, at, from, to] of [['x', z0, x0, x1], ['z', x0, z0, z1], ['z', x1, z0, z1], ['x', z1, x0, door.a0], ['x', z1, door.a1, x1]]) {
      const len = to - from;
      const geo = ax === 'x' ? new THREE.BoxGeometry(len, 0.6, 0.3) : new THREE.BoxGeometry(0.3, 0.6, len);
      gh.add(mesh(geo, pal.wallLight, ax === 'x' ? { x: (from + to) / 2, y: y + 0.3, z: at } : { x: at, y: y + 0.3, z: (from + to) / 2 }));
      const pane = ax === 'x' ? new THREE.PlaneGeometry(len, eave - 0.6) : new THREE.PlaneGeometry(len, eave - 0.6);
      const p = new THREE.Mesh(pane, glass);
      p.position.set(ax === 'x' ? (from + to) / 2 : at, y + 0.6 + (eave - 0.6) / 2, ax === 'x' ? at : (from + to) / 2);
      if (ax === 'z') p.rotation.y = Math.PI / 2;
      gh.add(p);
      const c = ax === 'x' ? { minX: from, maxX: to, minZ: at - 0.2, maxZ: at + 0.2 } : { minX: at - 0.2, maxX: at + 0.2, minZ: from, maxZ: to };
      colliders.push({ ...c, y0: y - 0.5, y1: y + eave });
    }
    // the iron ribs and the pitched glass roof (its ridge along z)
    for (let z = z0; z <= z1 + 1e-6; z += D / 6) {
      for (const x of [x0, x1]) gh.add(mesh(new THREE.BoxGeometry(0.08, eave, 0.08), IRON, { x, y: y + eave / 2, z }));
      const half = W / 2;
      const slope = Math.hypot(half, ridge - eave);
      const tilt = Math.atan2(ridge - eave, half);
      for (const s of [-1, 1]) gh.add(mesh(new THREE.BoxGeometry(slope, 0.07, 0.07), IRON, { x: cx + (s * half) / 2, y: y + (eave + ridge) / 2, z, rz: s * -tilt }));
    }
    for (const s of [-1, 1]) {
      const half = W / 2;
      const slope = Math.hypot(half, ridge - eave);
      // a pane laid flat, then tipped about the ridge's line (z): down toward the eaves on its side
      const tip = new THREE.Group();
      tip.position.set(cx + (s * half) / 2, y + (eave + ridge) / 2, (z0 + z1) / 2);
      tip.rotation.z = -s * Math.atan2(ridge - eave, half);
      const roof = new THREE.Mesh(new THREE.PlaneGeometry(slope, D), glass);
      roof.rotation.x = -Math.PI / 2;
      tip.add(roof);
      gh.add(tip);
    }
    gh.add(mesh(new THREE.BoxGeometry(0.1, 0.1, D), IRON, { x: cx, y: y + ridge, z: (z0 + z1) / 2 }));
    // the gable ends' glass, and a little finial of copper at each end of the ridge
    for (const z of [z0, z1]) {
      const tri = new THREE.BufferGeometry();
      tri.setAttribute('position', new THREE.Float32BufferAttribute([x0, y + eave, z, x1, y + eave, z, cx, y + ridge, z], 3));
      tri.computeVertexNormals();
      gh.add(new THREE.Mesh(tri, glass));
      gh.add(mesh(new THREE.ConeGeometry(0.16, 0.5, 6), 0xb87333, { x: cx, y: y + ridge + 0.25, z }));
    }
    // inside: beds of plants either side of a walk, a pitcher plant on a stand, a bench
    for (const side of [-1, 1]) {
      const bx = cx + side * (W / 2 - 1.3);
      gh.add(mesh(new THREE.BoxGeometry(1.8, 0.5, D - 1.6), pal.wallDark, { x: bx, y: y + 0.25, z: (z0 + z1) / 2 }));
      colliders.push({ minX: bx - 0.9, maxX: bx + 0.9, minZ: z0 + 0.8, maxZ: z1 - 0.8, y0: y - 0.5, y1: y + 1.1 });
      if (plant) {
        for (let z = z0 + 1.4; z < z1 - 1; z += 1.25) {
          const k = rng();
          plant(k < 0.35 ? 'fern' : k < 0.6 ? 'ear' : k < 0.8 ? 'shrub' : 'banana', bx + (rng() - 0.5) * 0.8, y + 0.5, z, { rng, size: 0.7, s: 0.75, bloom: k > 0.6 && k < 0.8 ? 0xd9468c : null });
        }
      }
    }
    if (plant) plant('palm', cx, y, (z0 + z1) / 2 - 1.2, { rng, tall: 0.7 });
    colliders.push({ x: cx, z: (z0 + z1) / 2 - 1.2, r: 0.3, y0: y - 0.5, y1: y + 3 });
    // every pane into one mesh (the glass is not the baked material: it would be a draw call apiece)
    gh.updateMatrixWorld(true);
    const panes = [];
    gh.traverse((o) => {
      if (o.isMesh && o.material === glass) panes.push(o);
    });
    const geos = panes.map((o) => {
      const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
      for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'normal') geo.deleteAttribute(name);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      return geo;
    });
    for (const o of panes) o.parent.remove(o);
    const glazing = new THREE.Mesh(mergeGeometries(geos, false), glass);
    glazing.name = 'glasshouse-glass';
    glazing.userData.keep = true;
    scene.add(glazing);
    g.add(gh);
    places.glasshouse = { x: cx, y, z: z1 - 1.2, facing: Math.PI };
  }

  // a skyway's rails (segments in its own frame) as thin colliders
  function railsOf(list, F, Y) {
    for (const r of list ?? []) {
      const c = F.rect(Math.min(r.x0, r.x1) - 0.14, Math.max(r.x0, r.x1) + 0.14, Math.min(r.z0, r.z1) - 0.14, Math.max(r.z0, r.z1) + 0.14);
      colliders.push({ ...c, y0: Y + (r.y0 ?? -0.3), y1: Y + Math.max(r.y1 ?? 1.7, 1.7) });
    }
  }

  // ---------- stepping ----------
  const head = { x: 0, y: 0, z: 0 };
  let t = 0;
  function update(dt, playerPos) {
    t += dt;
    const near = {};
    for (const [id, H] of Object.entries(built)) near[id] = H.update(dt, playerPos);
    near.theater = true;
    show?.update?.(dt, playerPos);
    head.x = playerPos.x;
    head.y = playerPos.y + 1.15;
    head.z = playerPos.z;
    for (const e of people) {
      const d = Math.hypot(e.x - playerPos.x, e.z - playerPos.z);
      const indoors = e.hall && built[e.hall] ? near[e.hall] : true;
      const show2 = e.hall ? indoors && d < PEOPLE_INDOORS && Math.abs(e.y - playerPos.y) < 4 : d < PEOPLE_SEEN;
      if (show2 === e.person.hidden) e.person.setHidden(!show2);
      if (!show2) continue;
      const told = e.told > 0;
      if (told) e.told--;
      const attends = d < e.notice && Math.abs(e.y - playerPos.y) < 2;
      e.person.update(dt, { gaze: told ? e.gaze : attends ? head : null, speak: told ? e.speak : false, far: d > PEOPLE_NEAR });
    }
    blimp?.update(dt, t);
    for (const fn of animators) fn(dt, t, playerPos);
  }

  function bake() {
    for (const H of Object.values(built)) H.bake();
  }

  function dispose() {
    for (const H of Object.values(built)) H.dispose();
    show?.dispose?.();
  }

  return {
    halls,
    built,
    classrooms,
    teachers,
    people: people.filter((e) => !e.staff).map((e) => e.face),
    allPeople: people,
    person,
    dock,
    bridges,
    arrivals,
    places,
    rects,
    theater: show,
    bake,
    update,
    dispose,
  };
}

// ---------- a hall of the catalogue, as hallkit wants it ----------
function hallDef(hallId) {
  const h = CAT.HALLS[hallId];
  const rooms = CAT.roomsOfHall(hallId).map((id) => {
    const r = CAT.ROOMS[id];
    return {
      id, name: r.name, floor: r.floor ?? 0, lab: r.lab ?? null, labNote: r.labNote ?? null,
      stations: CAT.stationsOf ? CAT.stationsOf(id) : (r.stations ?? ['the demonstration table']),
      exhibits: r.exhibits ?? [], people: r.people ?? [], teacher: r.teacher, large: r.size === 'large' || r.large === true,
    };
  });
  return { id: hallId, name: h.name, subject: h.subject ?? null, look: h.look ?? null, rooms };
}

function safeLines(hallId) {
  try {
    return hallLines(hallId);
  } catch {
    return null;
  }
}

// ivy hung from the eaves over a hall's front and its two ends, in patches
function ivyOn(H, vines, rng) {
  const F = H.frame;
  const { L, zFront, zBack, top } = H.plan;
  const y = H.y + top;
  const half = L / 2 + 0.25;
  const out = (lx, lz) => {
    const a = F.pt(0, 0);
    const b = F.pt(lx, lz);
    return [b.x - a.x, b.z - a.z];
  };
  const seg = (a, b, dir) => {
    const p = F.pt(a[0], a[1]);
    const q = F.pt(b[0], b[1]);
    vines.push(...drape([p.x, p.z], [q.x, q.z], y, dir, { every: 0.55, len: [1.2, 4.8], rng, gaps: 0.55 }));
  };
  seg([-half + 1, zFront + 0.35], [half - 1, zFront + 0.35], out(0, 1));
  seg([-half - 0.1, zBack + 1], [-half - 0.1, zFront - 1], out(-1, 0));
  seg([half + 0.1, zBack + 1], [half + 0.1, zFront - 1], out(1, 0));
}

// ---------- the map of the peaks, painted on the dock's board ----------
function peakMap(w, h) {
  const W = 512;
  const Hh = Math.round((W * h) / w);
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const c = canvas?.getContext?.('2d');
  if (canvas && c) {
    canvas.width = W;
    canvas.height = Hh;
    c.fillStyle = '#ece2c6';
    c.fillRect(0, 0, W, Hh);
    c.strokeStyle = '#6b5232';
    c.lineWidth = 6;
    c.strokeRect(6, 6, W - 12, Hh - 12);
    c.fillStyle = '#3a2a1a';
    c.font = 'bold 30px "IM Fell English", Georgia, serif';
    c.textAlign = 'center';
    c.fillText('The Peaks of Highstrand', W / 2, 44);
    const cx = W / 2;
    const cy = Hh / 2 + 22;
    const R = Math.min(W, Hh) * 0.34;
    const at = (i) => [cx + Math.sin((i / RING.length) * Math.PI * 2) * R * 1.25, cy - Math.cos((i / RING.length) * Math.PI * 2) * R];
    c.strokeStyle = '#8a6a3a';
    c.lineWidth = 3;
    c.beginPath();
    RING.forEach((_, i) => (i ? c.lineTo(...at(i)) : c.moveTo(...at(i))));
    c.closePath();
    c.stroke();
    c.setLineDash([6, 6]);
    for (let i = 1; i < RING.length; i++) {
      c.beginPath();
      c.moveTo(...at(0));
      c.lineTo(...at(i));
      c.stroke();
    }
    c.setLineDash([]);
    c.font = '17px "IM Fell English", Georgia, serif';
    RING.forEach((id, i) => {
      const [x, y] = at(i);
      const here = id === 'commons';
      c.fillStyle = here ? '#b43a2e' : '#2f7f7a';
      c.beginPath();
      c.arc(x, y, here ? 11 : 8, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#3a2a1a';
      const name = CAT.CAMPUSES?.[id]?.name ?? id;
      c.fillText(name, x, y + (y > cy ? 28 : -16));
    });
    c.fillStyle = '#b43a2e';
    c.font = 'italic 18px "IM Fell English", Georgia, serif';
    c.fillText('You are here', at(0)[0], at(0)[1] + 30);
  }
  const tex = canvas ? new THREE.CanvasTexture(canvas) : null;
  if (tex) tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, color: tex ? 0xffffff : 0xece2c6 });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

// ======================================================================================
// THE LABS — each furnished in its room frame (u from the board wall 0..W, v from the
// front wall 0..D; stations 1 and 2 stand at the far wall). hallkit.js has the frame.
// ======================================================================================

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const add = (g, geo, color, at = {}) => g.add(mesh(geo, color, at));
const DARK = 0x2a2e32;
const BRASS = 0xc9a14a;
const OAKD = 0x5a3d26;

// the apparatus stood at a station in place of its plain table
function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77 } = {}) {
  if (!R.stations[i]) return null;
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
function bench(g, { w = 1.5, d = 0.8, h = 0.86, color = 0x5a4430, top = 0x6e5440 } = {}) {
  add(g, box(w, 0.08, d), top, { y: h });
  add(g, box(w - 0.06, h - 0.08, d - 0.1), color, { y: (h - 0.08) / 2, z: -0.02 });
  return h + 0.04;
}
// a group along the station's long side: its length runs along the room's v (the table is 1.5 that way)
function along(fn) {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  inner.rotation.y = Math.PI / 2;
  g.add(inner);
  fn(inner);
  return g;
}

const LABS = {
  physics(R) {
    onDemo(R, along((g) => { const p = PR.instrumentStand({ kind: 'level' }); p.scale.setScalar(0.6); g.add(p); }));
    atStation(R, 1, along((g) => {
      const h = bench(g);
      add(g, box(1.4, 0.05, 0.16), BRASS, { y: h + 0.03 });
      add(g, box(0.2, 0.12, 0.12), 0xb43a2e, { x: -0.3, y: h + 0.12 });
    }));
    atStation(R, 2, along((g) => {
      const h = bench(g);
      add(g, box(1.2, 0.08, 0.6), 0x7fb0b8, { y: h + 0.05 });
    }));
    // the long pendulum, from the ceiling
    const p = new THREE.Group();
    add(p, new THREE.CylinderGeometry(0.01, 0.01, 2.6, 3), 0x3a3a3a, { y: 2.3 });
    add(p, new THREE.SphereGeometry(0.16, 8, 6), BRASS, { y: 0.95 });
    R.add(p, R.W / 2 + 0.8, 1.6, 0);
    R.solid(R.W / 2 + 0.8, 1.6, 0.3, 1.2);
  },
  chemistry(R) {
    onDemo(R, along((g) => g.add(PR.glassware({ w: 1.2, n: 6 }))));
    atStation(R, 1, along((g) => {
      bench(g);
      add(g, box(1.4, 1.2, 0.7), 0x8a9aa0, { y: 1.5 });
      add(g, box(1.3, 0.9, 0.04), 0xbfe3e0, { y: 1.4, z: 0.36 });
    }), { h: 2.2 });
    atStation(R, 2, along((g) => { const h = bench(g); const s = PR.instrumentStand({ kind: 'scale' }); s.position.y = h; s.scale.setScalar(0.55); g.add(s); }));
  },
  biology(R) {
    onDemo(R, along((g) => { const m = PR.instrumentStand({ kind: 'microscope' }); m.scale.setScalar(0.5); g.add(m); }));
    atStation(R, 1, along((g) => {
      const h = bench(g);
      for (const x of [-0.45, 0, 0.45]) { const m = PR.instrumentStand({ kind: 'microscope' }); m.position.set(x, h, 0); m.scale.setScalar(0.45); g.add(m); }
    }));
    atStation(R, 2, along((g) => {
      add(g, box(1.4, 2.3, 0.12), 0x6a8a5a, { y: 1.15, z: -0.3 });
      add(g, box(1.1, 2.0, 0.06), 0xbfe3e0, { y: 1.1, z: -0.22 });
    }), { h: 2.4, hu: 0.3 });
  },
  biochemistry(R) {
    onDemo(R, along((g) => g.add(PR.glassware({ w: 1.0, n: 5 }))));
    atStation(R, 1, along((g) => {
      const h = bench(g);
      add(g, box(0.5, 0.12, 0.3), 0xd8d8d0, { x: -0.3, y: h + 0.06 });
      add(g, box(0.3, 0.2, 0.22), DARK, { x: 0.4, y: h + 0.1 });
    }));
    atStation(R, 2, along((g) => {
      const h = bench(g);
      add(g, box(0.6, 0.35, 0.45), 0xe6e2d6, { y: h + 0.18 });
      add(g, box(0.3, 0.12, 0.02), 0x7fb86a, { y: h + 0.25, z: 0.23 });
    }));
  },
  earth(R) {
    onDemo(R, along((g) => { const s = PR.globe({ r: 0.28 }); g.add(s); }));
    atStation(R, 1, along((g) => {
      add(g, box(1.4, 0.7, 0.7), OAKD, { y: 0.35 });
      add(g, box(1.3, 0.1, 0.6), 0xd8c08a, { y: 0.75 });
      add(g, box(0.9, 0.02, 0.1), 0x5a8ab0, { y: 0.81, rz: 0.04 });
    }), { h: 0.9 });
    atStation(R, 2, along((g) => g.add(PR.shelf({ w: 1.3, h: 1.8, rows: 4, with: 'jars' }))), { h: 1.9, hu: 0.25 });
  },
  psychology(R) {
    onDemo(R, along((g) => g.add(PR.bookPile({ n: 3 }))));
    atStation(R, 1, along((g) => {
      add(g, box(1.6, 2.6, 0.12), 0x3a4048, { y: 1.3, z: -0.1 });
      add(g, box(1.4, 1.5, 0.04), 0x4a5a66, { y: 1.5, z: -0.03 });
    }), { h: 2.6, hu: 0.2 });
    atStation(R, 2, along((g) => {
      g.add(PR.table({ w: 1.2, d: 0.7 }));
      for (const z of [-0.6, 0.6]) { const c = PR.chair(); c.position.z = z; c.rotation.y = z > 0 ? Math.PI : 0; g.add(c); }
    }), { h: 1.0 });
  },
  forensics(R) {
    onDemo(R, along((g) => add(g, box(0.4, 0.02, 0.3), 0xf1e9d2, {})));
    atStation(R, 1, along((g) => {
      const c = PR.chair();
      c.rotation.z = Math.PI / 2;
      c.position.y = 0.25;
      g.add(c);
      for (const [x, z] of [[-0.5, 0.3], [0.3, -0.3], [0.6, 0.2]]) add(g, new THREE.ConeGeometry(0.06, 0.16, 3), 0xe0b23a, { x, y: 0.08, z });
      add(g, box(1.2, 0.01, 0.01), 0xf2eee4, { y: 0.01 });
    }), { h: 0.8 });
    atStation(R, 2, along((g) => {
      const h = bench(g);
      for (let i = 0; i < 4; i++) add(g, box(0.18, 0.02, 0.25), 0xf1e9d2, { x: -0.5 + i * 0.32, y: h + 0.01 });
    }));
  },
  chamber(R) {
    onDemo(R, along((g) => g.add(PR.bookPile({ n: 4 }))));
    atStation(R, 1, along((g) => g.add(PR.lectern())), { h: 1.2, hu: 0.35, hv: 0.35 });
    atStation(R, 2, along((g) => {
      const h = bench(g);
      add(g, box(0.4, 0.35, 0.35), OAKD, { y: h + 0.18 });
      add(g, box(0.16, 0.02, 0.04), DARK, { y: h + 0.36 });
    }));
  },
  speaking(R) {
    onDemo(R, along((g) => add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.3, 8), BRASS, { y: 0.15 })));
    atStation(R, 1, along((g) => {
      add(g, box(1.4, 0.25, 1.3), OAKD, { y: 0.12 });
      const l = PR.lectern();
      l.position.y = 0.25;
      g.add(l);
    }), { h: 1.3, hu: 0.7, hv: 0.7 });
    atStation(R, 2, along((g) => { for (const x of [-0.45, 0.45]) { const c = PR.chair(); c.position.x = x; g.add(c); } }), { h: 1.0 });
  },
  newsroom(R) {
    onDemo(R, along((g) => add(g, box(0.5, 0.03, 0.35), 0xf1e9d2, {})));
    atStation(R, 1, along((g) => {
      const h = bench(g, { w: 1.5, d: 0.9 });
      for (let i = 0; i < 3; i++) add(g, box(0.3, 0.01, 0.4), 0xf1e9d2, { x: -0.45 + i * 0.45, y: h });
      add(g, box(0.02, 0.02, 0.16), 0xb43a2e, { x: 0.2, y: h + 0.02 });
    }));
    atStation(R, 2, along((g) => {
      add(g, box(0.9, 1.1, 0.7), DARK, { y: 0.55 });
      add(g, box(0.2, 0.9, 0.2), 0x3a3a3a, { y: 1.55 });
      add(g, new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6), 0x4a4a4a, { y: 1.95, rz: Math.PI / 2 });
    }), { h: 2.0, hu: 0.45, hv: 0.5 });
  },
  studio(R) {
    onDemo(R, along((g) => add(g, new THREE.CylinderGeometry(0.03, 0.05, 0.3, 6), DARK, { y: 0.15 })));
    atStation(R, 1, along((g) => {
      add(g, box(1.4, 2.3, 1.4), 0x4a3a44, { y: 1.15 });
      add(g, box(1.0, 1.4, 0.02), 0x6a5a64, { y: 1.3, z: 0.71 });
    }), { h: 2.4, hu: 0.7, hv: 0.7 });
    atStation(R, 2, along((g) => {
      add(g, box(1.5, 1.6, 0.08), 0xece2c6, { y: 1.3, z: -0.3 });
      for (let i = 0; i < 4; i++) add(g, box(0.18, 0.1 + i * 0.12, 0.02), 0x2f7f7a, { x: -0.5 + i * 0.3, y: 0.8 + (0.1 + i * 0.12) / 2, z: -0.25 });
    }), { h: 2.2, hu: 0.25 });
  },
  maps(R) {
    onDemo(R, along((g) => g.add(PR.bookPile({ n: 2 }))));
    atStation(R, 1, along((g) => { const s = PR.globe({ r: 0.55 }); s.scale.setScalar(1.2); g.add(s); }), { h: 1.6, hu: 0.6, hv: 0.6 });
    atStation(R, 2, along((g) => {
      add(g, box(1.5, 1.3, 0.06), 0xe8dcc0, { y: 1.5, z: -0.3 });
      for (let i = 0; i < 6; i++) add(g, box(0.04, 1.1, 0.02), i % 2 ? 0xb43a2e : 0x2f7f7a, { x: -0.6 + i * 0.24, y: 1.5, z: -0.26 });
    }), { h: 2.2, hu: 0.25 });
  },
  archive(R) {
    onDemo(R, along((g) => add(g, box(0.3, 0.02, 0.45), 0xf1e9d2, {})));
    atStation(R, 1, along((g) => g.add(PR.displayCase({ w: 1.3, d: 0.65, item: 'book' }))), { h: 1.2 });
  },
  artifacts(R) {
    onDemo(R, along((g) => add(g, new THREE.TorusGeometry(0.2, 0.03, 4, 12), BRASS, { y: 0.05, rx: Math.PI / 2 })));
    atStation(R, 1, along((g) => g.add(PR.shelf({ w: 1.3, h: 1.9, rows: 4, with: 'books' }))), { h: 2.0, hu: 0.25 });
    atStation(R, 2, along((g) => g.add(PR.displayCase({ w: 1.2, d: 0.6, item: 'crystal' }))), { h: 1.2 });
  },
};
