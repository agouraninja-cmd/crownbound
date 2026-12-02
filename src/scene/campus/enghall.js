import * as THREE from 'three';
import { mesh, bakeDeep, makeRng } from '../meshUtils.js';
import { PAVING, PAVING_DARK, SAND_DARK, stoneTone } from './stone.js';

// The Scriptorium — the Hall of English — STUB. The real hall is built in its own
// file by another hand; this stands in for it so the campus can be laid out round
// its site: the footprint marked in flagstones on the Scriptorium's platform, and
// its two floors (as the hall will have them) laid over it.
//
// The site (campus.js, terrain.js): the platform at y 3.0 over x -52..-22, z -18..16;
// the hall's footprint x -48..-26, z -14..12; its door on the east face at x -26,
// z -2.5..0.5, looking out on the forecourt and the stair down to the Great Lawn.
//
//   buildEnglishHall({ floors, rng }) → the same shape as cshall.js's buildHall:
//     { group, colliders, boxes, rooms, spots, classrooms, vines, lights, update(dt) }
//   classrooms keyed by room id, as cshall.js's (none in the stub)

export const ENGLISH_HALL = {
  x0: -48, x1: -26, z0: -14, z1: 12,
  floor0: 3.3, floor1: 7.3,
  door: { x: -26, z0: -2.5, z1: 0.5 },
};

export function buildEnglishHall({ floors, rng = makeRng(1611) } = {}) {
  const H = ENGLISH_HALL;
  const group = new THREE.Group();
  group.name = 'english-hall';
  floors.slab({ minX: H.x0, maxX: H.x1, minZ: H.z0, maxZ: H.z1, y: H.floor0 });
  floors.slab({ minX: H.x0, maxX: H.x1, minZ: H.z0, maxZ: H.z1, y: H.floor1 });
  // the footprint: a low course of flags round the site, and its floor laid within
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(H.x1 - H.x0, 0.3, H.z1 - H.z0), stoneTone(rng, PAVING_DARK, 0.02), { x: (H.x0 + H.x1) / 2, y: 3.15, z: (H.z0 + H.z1) / 2 }));
  for (const [x0, x1, z0, z1] of [[H.x0, H.x1, H.z0, H.z0 + 0.6], [H.x0, H.x1, H.z1 - 0.6, H.z1], [H.x0, H.x0 + 0.6, H.z0, H.z1], [H.x1 - 0.6, H.x1, H.z0, H.z1]]) {
    g.add(mesh(new THREE.BoxGeometry(x1 - x0, 0.36, z1 - z0), SAND_DARK, { x: (x0 + x1) / 2, y: 3.18, z: (z0 + z1) / 2 }));
  }
  g.add(mesh(new THREE.BoxGeometry(0.62, 0.38, H.door.z1 - H.door.z0), PAVING, { x: H.x1 - 0.3, y: 3.2, z: (H.door.z0 + H.door.z1) / 2 }));
  bakeDeep(g);
  group.add(g);
  return { group, colliders: [], boxes: [], rooms: [], spots: [], classrooms: {}, vines: [], lights: [], update() {} };
}
