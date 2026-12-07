import * as THREE from 'three';
import { mesh } from '../meshUtils.js';
import { makeRoots, createKit, makeHandle } from './citykit.js';

// THE FIXTURE — a hand-made corner of Martia with the FULL shape of the handle, standing at the real South
// Gate. LAZY (the one Martia chunk). Laid by the wiring commit (2026-12-07); CITY's afterwards.
// It is a BENCH OBJECT, never part of real play: it is built only by scripts/bench/martia-contract.node.mjs
// (world.martia.load({ fixture: true })) and by the address flag ?martia=fixture (scripts/smoke-martia.mjs).
// It exists so that the handle's contract — and the glue's, and main.js's hooks — can be proved before there
// is a city, and so that whoever builds on the handle has a small true one to try against.
//
// It is made ONLY with the kit's writers (citykit.js), as every site must be:
//   · a stretch of the south wall either side of the gate's opening (no lintel: the gates are open arches);
//   · ONE terrace: one turned-rect collider and one sight box;
//   · ONE room at y 0 with a real doorway in its west wall (the lintel's collider over it), the room's box for
//     the eye, and its `peace: false` twin — a zone inside the room (told by roomAt as the room's box under the
//     zone's id) — and one more zone out in the open (a yard);
//   · spots of the kinds 'talk', 'sit' (with a seat), 'door' and 'panel', each naming a real district;
//   · marks and places.
// Plain boxes show where it stands.
//
// FIXTURE says what was built, in MAP numbers: the contract bench takes its numbers from here, never by hand.
const WEST = -Math.PI / 2; // a facing on the map: looking west (-x)
export const FIXTURE = {
  site: 'fixture',
  ground: { x0: -20, x1: 20, z0: -31.5, z1: -22.8 },
  wall: [
    { mx: -11.75, mz: -24, halfX: 8.25, halfZ: 1.2, top: 7 },
    { mx: 11.75, mz: -24, halfX: 8.25, halfZ: 1.2, top: 7 },
  ],
  gate: { mx: 0, mz: -24, width: 7 },
  terrace: { mx: -9, mz: -29, halfX: 4, halfZ: 2, top: 9 },
  room: { id: 'fixture-room', x0: 4, x1: 10, z0: -30, z1: -26, ceilY: 3.2, dist: 1.8, wall: 0.3 },
  doorway: { mx: 4, mz: -28, width: 1.4, facingMap: WEST },
  zones: [
    { id: 'fixture-ring', x0: 6.5, x1: 9.5, z0: -29.5, z1: -28, peace: false }, // inside the room
    { id: 'fixture-yard', x0: -4, x1: -1, z0: -31, z1: -27, peace: false }, // under the sky
  ],
  spots: [
    { id: 'keeper', kind: 'talk', district: 'stalls', mx: 0, mz: -27.5, radius: 1.6, label: 'talk with the gate keeper' },
    { id: 'chair', kind: 'sit', district: 'dining', mx: 8.4, mz: -26.9, radius: 0.6, label: 'take a seat', seat: { mx: 9.1, mz: -26.9, facingMap: WEST } },
    { id: 'stair', kind: 'door', district: 'club', mx: 5.2, mz: -29.3, radius: 0.8, label: 'go down the stair' },
    { id: 'forge', kind: 'panel', district: 'smith', mx: -3, mz: -26.3, radius: 1.4, label: 'the forge', data: { panel: 'smith' } },
  ],
  marks: {
    gate: { mx: 0, mz: -25.5, facingMap: Math.PI }, // just inside the gate, looking north into the city
    inside: { mx: 0, mz: -28, facingMap: Math.PI },
    door: { mx: 2.6, mz: -28, facingMap: Math.PI / 2 }, // before the room's doorway, looking east through it
  },
  places: {
    keeper: { mx: 0, mz: -28.6, facingMap: 0 },
    seats: [
      { mx: 9.1, mz: -26.9, facingMap: WEST },
      { mx: 9.1, mz: -27.9, facingMap: WEST },
    ],
    yard: { x0: -4, x1: -1, z0: -31, z1: -27 },
  },
};

const STONE = 0xb9bcc0;
const STONE_DARK = 0x9a9ea4;
const PLASTER = 0xcfd0cc;

export function buildFixture({ scene, plan }) {
  const F = FIXTURE;
  const { root, live } = makeRoots(scene);
  const kit = createKit({ root, live, siteId: F.site });
  // a plain box standing on the ground, on the map
  const box = (mx, mz, halfX, halfZ, h, color) => kit.add(mesh(new THREE.BoxGeometry(halfX * 2, h, halfZ * 2), color, { x: mx, y: h / 2, z: mz }));

  // the wall, either side of the gate's opening
  for (const w of F.wall) {
    kit.rect(w.mx, w.mz, w.halfX, w.halfZ);
    kit.sightBox({ x0: w.mx - w.halfX, x1: w.mx + w.halfX, z0: w.mz - w.halfZ, z1: w.mz + w.halfZ, top: w.top });
    box(w.mx, w.mz, w.halfX, w.halfZ, w.top, STONE);
  }

  // one terrace
  const T = F.terrace;
  kit.rect(T.mx, T.mz, T.halfX, T.halfZ);
  kit.sightBox({ x0: T.mx - T.halfX, x1: T.mx + T.halfX, z0: T.mz - T.halfZ, z1: T.mz + T.halfZ, top: T.top });
  box(T.mx, T.mz, T.halfX, T.halfZ, T.top, STONE_DARK);

  // one room, its doorway in the west wall
  const R = F.room;
  const t = R.wall / 2;
  kit.room({ id: R.id, x0: R.x0, x1: R.x1, z0: R.z0, z1: R.z1, ceilY: R.ceilY, dist: R.dist });
  const D = F.doorway;
  const door = kit.doorway(D.mx, D.mz, D.width, D.facingMap);
  const [north, south] = door.jambsMap.map((j) => j.mz).sort((a, b) => a - b); // the gap's two ends along the wall
  const walls = [
    { x0: R.x0 - t, x1: R.x1 + t, z0: R.z0 - t, z1: R.z0 + t }, // north
    { x0: R.x0 - t, x1: R.x1 + t, z0: R.z1 - t, z1: R.z1 + t }, // south
    { x0: R.x1 - t, x1: R.x1 + t, z0: R.z0 + t, z1: R.z1 - t }, // east
    { x0: R.x0 - t, x1: R.x0 + t, z0: R.z0 + t, z1: north }, // west, north of the doorway
    { x0: R.x0 - t, x1: R.x0 + t, z0: south, z1: R.z1 - t }, // west, south of it
  ];
  for (const w of walls) {
    const mx = (w.x0 + w.x1) / 2;
    const mz = (w.z0 + w.z1) / 2;
    kit.rect(mx, mz, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2);
    kit.sightBox({ ...w, top: R.ceilY + 0.2 });
    box(mx, mz, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2, R.ceilY + 0.2, PLASTER);
  }
  // the head of the doorway, drawn where its lintel's collider is (from 2.2 up)
  kit.add(mesh(new THREE.BoxGeometry(R.wall, R.ceilY + 0.2 - 2.2, D.width), PLASTER, { x: D.mx, y: (R.ceilY + 0.2 + 2.2) / 2, z: D.mz }));

  for (const z of F.zones) kit.room(z);
  for (const s of F.spots) kit.spot(s);
  for (const [name, m] of Object.entries(F.marks)) kit.mark(name, m.mx, m.mz, { facingMap: m.facingMap });
  for (const [name, p] of Object.entries(F.places)) kit.place(name, p);

  // a site's two calls, counted (the bench reads them through stats())
  const calls = { furnish: 0, update: 0 };
  const built = {
    furnish() {
      calls.furnish += 1;
    },
    update() {
      calls.update += 1;
    },
  };
  return makeHandle({ root, live, plan, kits: [kit], sites: [{ id: F.site, kit, rects: [F.ground], built }], stats: () => ({ fixture: true, calls: { ...calls } }) });
}
