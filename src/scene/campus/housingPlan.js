// A floor folds back on itself. Twenty parallel wings use the same windows,
// so the view still belongs to this part of the mountain. Only the player's
// own interior needs meshes. The address remains stable across save exports.
const WINGS = 'ABCDEFGHIJKLMNOPQRST';
export const SUITES = {
  dorm: { name: 'Dorm room', first: 1, floors: 5, rooms: 8, w: 7, d: 6, note: 'A reading nook and a bed by the window.' },
  apartment: { name: 'Apartment', first: 6, floors: 2, rooms: 4, w: 9, d: 8, note: 'A private kitchen and a fireside lounge.' },
  penthouse: { name: 'Penthouse', first: 8, floors: 1, rooms: 2, w: 11, d: 9, note: 'Panoramic windows above the canopy.' },
};

export const capacity = ({ floors, rooms }) => floors * WINGS.length * rooms;
export const perResidence = Object.values(SUITES).reduce((n, suite) => n + capacity(suite), 0);

export function roomAddress(suite, slot) {
  if (!Number.isInteger(slot) || slot < 0 || slot >= capacity(suite)) throw new RangeError('Unknown room');
  const wing = WINGS[Math.floor(slot / suite.rooms) % WINGS.length];
  const floor = suite.first + Math.floor(slot / (suite.rooms * WINGS.length));
  return { wing, floor, label: wing + ' · ' + (floor * 100 + 1 + slot % suite.rooms) };
}

export const THEMES = {
  grove: { name: 'Fern grove', wood: 0x935638, trim: 0x4e2a20, wall: 0xeac891, cloth: 0x347769, accent: 0xe49941 },
  berry: { name: 'Wild orchid', wood: 0x79535d, trim: 0x422832, wall: 0xf6cfbb, cloth: 0x993c63, accent: 0xf5b961 },
  tide: { name: 'Lagoon', wood: 0x976540, trim: 0x503336, wall: 0xeacfb3, cloth: 0x305a85, accent: 0x6cccb7 },
  amber: { name: 'Marigold', wood: 0xb57841, trim: 0x5c3929, wall: 0xf2d5ae, cloth: 0xd2792d, accent: 0x8c3d44 },
  dusk: { name: 'Moonlit', wood: 0x664859, trim: 0x332739, wall: 0xcab8c1, cloth: 0x5d4d87, accent: 0xe9aa9e },
};

// Width and depth are also the walked footprint, before quarter turns.
// The planner and the 3D room both use the centre of the boards as origin.
export const DECOR = {
  bed: { name: 'Quilted bed', w: 1.6, d: 2.4 },
  desk: { name: 'Writing desk', w: 1.8, d: 0.8 },
  chair: { name: 'Armchair', w: 0.9, d: 0.9 },
  sofa: { name: 'Sofa', w: 2.2, d: 0.9 },
  table: { name: 'Tea table', w: 1.4, d: 0.8 },
  shelf: { name: 'Bookcase', w: 1.5, d: 0.5, tall: true },
  hearth: { name: 'Fireplace', w: 1.6, d: 0.6 },
  kitchen: { name: 'Kitchen', w: 2.2, d: 0.8 },
  planter: { name: 'Parlour palm', w: 0.7, d: 0.7 },
  lamp: { name: 'Silk lantern', w: 0.5, d: 0.5 },
  rug: { name: 'Woven rug', w: 3.2, d: 2.4 },
};
export const LIMIT = 48;
export const footprint = ({ id, turn }) => {
  const { w, d } = DECOR[id];
  return turn % 2 ? { w: d, d: w } : { w, d };
};

function clashes(a, b) {
  const A = footprint(a), B = footprint(b);
  return Math.abs(a.x - b.x) < (A.w + B.w) / 2 + 0.02 && Math.abs(a.z - b.z) < (A.d + B.d) / 2 + 0.02;
}

export function fits(room, items, item, skip = -1) {
  if (typeof item?.id !== 'string' || !Object.hasOwn(DECOR, item.id) || !Number.isFinite(item.x) || !Number.isFinite(item.z) ||
      !Number.isInteger(item.turn) || item.turn < 0 || item.turn > 3) return false;
  const { w, d } = footprint(item);
  if (Math.abs(item.x) + w / 2 > room.w / 2 - 0.15 || Math.abs(item.z) + d / 2 > room.d / 2 - 0.15) return false;
  // Always leave the arrival mat and door clear. A rug can lie under a table.
  const rug = item.id === 'rug';
  if (!rug && Math.abs(item.x) < 0.95 + w / 2 && item.z + d / 2 > room.d / 2 - 2.2) return false;
  return !items.some((other, i) => i !== skip && (other.id === 'rug') === rug && clashes(item, other));
}

export function layoutOf(type, layout) {
  const room = SUITES[type];
  if (typeof layout?.theme === 'string' && Object.hasOwn(THEMES, layout.theme) && Array.isArray(layout.items) && layout.items.length <= LIMIT &&
      layout.items.every((item, i, items) => fits(room, items.slice(0, i), item))) {
    return { theme: layout.theme, items: layout.items.map(({ id, x, z, turn }) => ({ id, x, z, turn })) };
  }
  const x = room.w / 2, z = room.d / 2;
  const items = [];
  const put = (id, u, v, turn = 0) => items.push({ id, x: u, z: v, turn });
  put('bed', 1.1 - x, 1.5 - z);
  put('desk', x - 1.2, 0.7 - z);
  put('chair', x - 1.2, 1.9 - z, 2);
  put('rug', 0, -0.45);
  put('shelf', 0.6 - x, z - (type === 'dorm' ? 1.1 : 2.3), 1);
  put('lamp', 2.5 - x, 0.7 - z);
  put('planter', x - 0.7, z - 0.7);
  if (type === 'dorm') {
    put('chair', x - 1.9, z - 1.1, 2);
  } else {
    put('kitchen', 1.5 - x, z - 0.7, 2);
    put('sofa', -1.5, -0.2, 1);
    put('table', 0, -0.2, 1);
    put('hearth', x - 0.6, 0, 3);
    if (type === 'penthouse') {
      put('chair', 1.7, 0.8, 3);
      put('chair', 1.7, -1.1, 3);
      put('planter', x - 3.1, 1 - z);
      put('lamp', 3.1 - x, z - 0.7);
      put('shelf', x - 2, z - 0.6, 2);
    }
  }
  return { theme: type === 'penthouse' ? 'tide' : type === 'apartment' ? 'berry' : 'grove', items };
}
