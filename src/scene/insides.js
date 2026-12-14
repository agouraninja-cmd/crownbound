// Insides: the village's one world, with buildings a man walks into. The four
// masters keep their places out in the Brackenwood (src/scene/masters/): a
// house of two storeys, a hall on a plinth, a workshop under the ground. They
// stand in the same world as the hovel and the green, so everything a man does
// there is asked of one object, made once at load (main.js) and handed to
// whoever builds a place:
//
//   const insides = createInsides(land)   land(x, z): the bare ground (terrainHeight)
//   insides.slab({ minX, maxX, minZ, maxZ, y })               a level floor          (floors.js)
//   insides.ramp({ minX, maxX, minZ, maxZ, axis, y0, y1 })    a stair or a slope     (floors.js)
//   insides.groundAt(x, z, fromY)    the ground a man standing at fromY finds there: the highest
//                                    floor no higher than his feet and a step (fromY left out:
//                                    the topmost — where to put down something dropped from above)
//   insides.addRoom(room) → room     a room the camera keeps to, with its own light and rule
//   insides.roomAt(x, y, z)          the room a man whose FEET are at (x, y, z) stands in, or null
//   insides.boxes                    the camera's guard boxes: a LIVE array (a shut door's box comes
//                                    and goes as it opens and shuts — src/scene/swing.js)
//   insides.addBoxes(list)           { minX, maxX, minY, maxY, minZ, maxZ } each: what the eye may not pass
//   insides.sight(x, y, z, dx, dy, dz, length)   how far a line runs clear of them (the camera's guard)
//   insides.peaceAt(x, y, z)         a room's `peace` — the words an art is refused with there — or null
//   insides.skyAt(x, y, z, up)       whether a line straight up from there runs `up` clear of every box
//                                    (nothing over a man's head: no lintel, no floor, no rock — the
//                                    dragic's Flight is begun and held only so)
//
// A ROOM is { id, minX, maxX, minZ, maxZ, minY?, maxY?, ceilY, dist, peace?, light? }:
//   minX … maxZ  its inside, square to the map (the camera boxes the eye in an upright box)
//   minY, maxY   the heights of HIS FEET it holds: one storey of a house (the ground floor's room
//                ends below the upper floor's feet, so a man on the stair is in the room his feet
//                are nearer). Left out: every height.
//   ceilY        the eye's ceiling: the room's ceiling less about 0.25
//   dist         how far the eye stands off him indoors (3.0 a hall; the hovel's is 1.8)
//   peace        a line: no arts here ('Not among the books.')
//   light        { x, y, z, intensity, color?, distance? } — where the one shared room light
//                (src/scene/interior.js createRoomLight) stands while he is in this room
// Rooms must not overlap: where two would hold a point, the first added is the one.
//
// Off every slab and ramp, groundAt IS the land, bit for bit: floors.js starts
// from land(x, z) and only a surface whose rect holds (x, z) can raise it. With
// no room and no box the camera is as it was, and peaceAt says nothing. So
// wherever no master has built, the village is exactly what it was
// (scripts/bench/insides.node.mjs proves it).
import { createFloors, boxSight } from './floors.js';

const isNum = (v) => typeof v === 'number' && !Number.isNaN(v);
const finite = (v) => typeof v === 'number' && Number.isFinite(v);

export function createInsides(land) {
  const floors = createFloors(land);
  const rooms = [];
  const boxes = []; // LIVE: boxSight reads it at every call
  const sight = boxSight(boxes);

  // a room with a hole in its numbers would put NaN into the camera's place: refused at build, not at play
  function addRoom(room) {
    const name = room?.id ?? 'a room';
    for (const k of ['minX', 'maxX', 'minZ', 'maxZ', 'ceilY']) {
      if (!finite(room?.[k])) throw new Error(`insides.addRoom: ${name} wants a number for ${k}`);
    }
    if (!(room.minX < room.maxX && room.minZ < room.maxZ)) throw new Error(`insides.addRoom: ${name} has no inside (min must be under max)`);
    for (const k of ['minY', 'maxY', 'dist']) {
      if (room[k] !== undefined && !isNum(room[k])) throw new Error(`insides.addRoom: ${name}'s ${k} is not a number`);
    }
    if (room.light) {
      for (const k of ['x', 'y', 'z', 'intensity']) {
        if (!finite(room.light[k])) throw new Error(`insides.addRoom: ${name}'s light wants a number for ${k}`);
      }
    }
    if (room.id !== undefined && rooms.some((r) => r.id === room.id)) throw new Error(`insides.addRoom: there is a room ${room.id} already`);
    rooms.push(room);
    return room;
  }

  // the room a man stands in: by x and z as the camera's own box tests it, and by the height of his FEET
  function roomAt(x, y, z) {
    for (const r of rooms) {
      if (!(x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ)) continue;
      if (r.minY !== undefined && !(y >= r.minY)) continue;
      if (r.maxY !== undefined && !(y < r.maxY)) continue;
      return r;
    }
    return null;
  }

  function addBoxes(list) {
    for (const b of list) {
      for (const k of ['minX', 'maxX', 'minY', 'maxY', 'minZ', 'maxZ']) {
        if (!isNum(b?.[k])) throw new Error(`insides.addBoxes: a box wants a number for ${k}`);
      }
      boxes.push(b);
    }
    return list;
  }

  const peaceAt = (x, y, z) => roomAt(x, y, z)?.peace ?? null;
  const skyAt = (x, y, z, up) => sight(x, y, z, 0, 1, 0, up) >= up - 1e-6;

  return {
    floors,
    surfaces: floors.surfaces,
    slab: floors.slab,
    ramp: floors.ramp,
    groundAt: floors.groundAt,
    STEP: floors.STEP,
    rooms,
    addRoom,
    roomAt,
    boxes,
    addBoxes,
    sight,
    peaceAt,
    skyAt,
  };
}
