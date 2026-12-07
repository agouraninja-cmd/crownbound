import * as THREE from 'three';

// THE ROOM KIT — src/scene/martia/roomkit.js. Owner: PEOPLE. LAZY: part of the one Martia chunk.
// STUB — PEOPLE's; the brief's shape (S/briefs/people-rooms.md, made the contract by the lead's ruling R8,
// 2026-12-07). It builds nothing yet and writes nothing through the kit: this answers the SHAPE a room will
// have, with empty parts. Nothing imports it yet.
//
// To hold: an enterable ROOM at y 0, raised for a site's builder out of the kit's own writers and nothing lower
// (src/scene/martia/citykit.js: kit.rect, kit.doorway, kit.sightBox, kit.room, kit.add) — walls with real
// openings, each doorway's gap left and its lintel collider { y0: 2.2, y1: 6 } written by kit.doorway; the
// camera's room (kit.room: ceilY, dist, peace); the outside (`shell`) baked and always drawn with the city,
// the inside faces, floor, ceiling and furniture (`furn`) hidden unless he is in or at the room; ONE Lambert
// material a room whose emissive follows the night. He walks in at y 0: no step, no slab, no stair he can climb.
// No light is ever added.
//
//   raiseRoom(kit, { id, x0, x1, z0, z1, height = 3.4, storeysAbove = 1, style, doors, open, windows,
//                    peace = true, vault = false, emissive }) → room            (every number a MAP number)
//     storeysAbove   1 or 2: faces only, over the room
//     doors          [{ side: 'n' | 's' | 'e' | 'w', at, width = 1.6 }]
//     open           a side ('n' | 's' | 'e' | 'w') left whole open to the street, as a forge is
//     windows        [{ side, at, width }]
//     vault          a windowless barrel vault (the club's cellar)
//   room = {
//     id, rect       the id given; the room's own MAP rect { x0, x1, z0, z1 }
//     shell          a Group: the static outside, baked, always drawn with the city
//     furn           a Group: the inside and the furniture, hidden unless he is in or at the room
//     floorY         0
//     inside(mx, mz) → is that MAP spot within the room's rect
//     put(prop, { mx, mz, facingMap, solid }) → prop     a thing set down in the room
//     table({ mx, mz, seats: n, facingMap }) → { seats: [{ mx, mz, facingMap, stand: { mx, mz } }] }
//     counter(…), bench(…), hearth(…), cask(…), rack(…), lantern(…), sign(…)     furniture of the house style
//     stair({ … })   a drawn stair that climbs to a SHUT door: for looks, never walked
//     setGlow(k)     the night in the room's one material: 0 by day, about (0.30, 0.20, 0.10) × k at night
//     finish()       bakes what was put and writes it through the kit
//   }
// What the brief leaves open, and the stub therefore does not promise: the arguments of counter, bench, hearth,
// cask, rack, lantern, stair and sign, and what each of them and finish() hand back (the stub: null / nothing);
// the default of `storeysAbove` (the brief says "1 | 2": the stub takes 1). PEOPLE settles them in its report
// (S/reports/rooms.md), which is what a site's builder reads — never this stub.
export function raiseRoom(kit, { id, x0, x1, z0, z1, height = 3.4, storeysAbove = 1, style, doors = [], open, windows = [], peace = true, vault = false, emissive } = {}) {
  const shell = new THREE.Group();
  const furn = new THREE.Group();
  return {
    id,
    rect: { x0, x1, z0, z1 },
    shell,
    furn,
    floorY: 0,
    inside: (mx, mz) => mx > x0 && mx < x1 && mz > z0 && mz < z1,
    put: (prop, { mx, mz, facingMap, solid } = {}) => prop,
    table: ({ mx, mz, seats, facingMap } = {}) => ({ seats: [] }),
    counter: () => null,
    bench: () => null,
    hearth: () => null,
    cask: () => null,
    rack: () => null,
    lantern: () => null,
    stair: () => null,
    sign: () => null,
    setGlow(k) {},
    finish() {},
  };
}
