import * as THREE from 'three';
import { LIBRARY_BOX } from './terrain.js';

// The Library of Highstrand, in the crag behind the falls (STUB: the real one
// is built in its own file; this one only gives the campus something to call).
//
// The library's box (terrain.js LIBRARY_BOX): x -34..-6, z -66..-48, the land
// under it at 0.05, its own floor at y 0.6, ceiling up to about y 10. Its two
// ways in, both in its south wall at z -48: the water gate x -22..-18 off the
// grotto's ledge behind the falls, and the dry door x -12..-10 at the end of
// the tunnel from the pond's east bank; the library lays the steps up from
// their sills (0.05 at z -48) to its floor (0.6 at z -49.4).
//
//   buildLibrary({ floors, rng, scene }) → {
//     group, colliders, boxes, rooms, spots, vines, update(dt, playerPos), printers, seats
//   }

export function buildLibrary({ floors }) {
  const B = LIBRARY_BOX;
  const group = new THREE.Group();
  group.name = 'library';
  floors.slab({ minX: B.x0 + 0.8, maxX: B.x1 - 0.8, minZ: B.z0 + 0.8, maxZ: B.z1 - 1.4, y: B.floor });
  for (const [x0, x1] of [[-22, -18], [-12, -10]]) floors.ramp({ minX: x0, maxX: x1, minZ: B.z1 - 1.4, maxZ: B.z1, axis: 'z', y0: B.floor, y1: B.land });
  return {
    group,
    colliders: [],
    boxes: [],
    rooms: [],
    spots: [],
    vines: [],
    update() {},
    printers: [],
    seats: { carrels: [], computers: [] },
    lights: [],
  };
}
