// The colours of the ten peaks. Every campus of Highstrand University stands
// on a mountain top of its own and is built of its own stone: the kit (kit.js,
// land.js, hallkit.js) paints nothing of its own choosing — it asks the
// peak's palette for a wall, a roof, a rock.
//
// Two things live here:
//   COLLEGE_COLORS   the CLOTH of each college: gowns' hoods, banners, flags, the
//                    blimp's envelope (people.js, props.js and skyways.js take them
//                    as `colors`)
//   PALETTES         a default palette for each peak; a peak file may override any
//                    field: paletteFor('tech', { roof: 0x3f8f80 })
//
// A palette:
//   wall, wallLight, wallDark   the building stone: its face, its dressings (arches,
//                               copings, string courses), its plinths and shaded courses
//   deep                        reveals and the insides of openings
//   paving, pavingDark          the flags underfoot
//   roof, roofDark              tiles, slates, sheet metal or thatch
//   wood, woodDark              timber: posts, doors, benches
//   metal                       fittings: brass, iron, silver
//   glass                       panes, lanterns, anything that should read as glazed
//   rock, rockDark              the mountain itself
//   grass, earth                lawns and bare ground
//   cloth                       COLLEGE_COLORS[id]: { primary, accent }
// Two more that the land reads if they are there (each has a default):
//   water                       a pool's surface            (0x4fc0c2)
//   haze                        far rock seen through air   (0x8f9db0)
//
// Words only — loads in plain node.

export const COLLEGE_COLORS = {            // cloth: gowns' hoods, banners, flags, the blimp's envelope
  commons:      { primary: 0x2f7f7a, accent: 0xd7a83f },   // sea-teal and sand-gold (as today)
  languages:    { primary: 0xa8323e, accent: 0xf0e6d2 },   // crimson and ivory
  law:          { primary: 0x4a2d6b, accent: 0xc9c9d2 },   // purple and silver
  business:     { primary: 0x1f2f5c, accent: 0xe0b23a },   // navy and gold
  construction: { primary: 0xc4622d, accent: 0x44566b },   // brick and slate-blue
  engineering:  { primary: 0xe07a1f, accent: 0x4a4f57 },   // orange and iron
  tech:         { primary: 0xb8693a, accent: 0x4fa391 },   // copper and verdigris
  health:       { primary: 0x2e8b57, accent: 0xf4f1e8 },   // leaf green and white
  sports:       { primary: 0x2456b8, accent: 0xf2c230 },   // royal blue and yellow
  farming:      { primary: 0xd9b23a, accent: 0x4f8a3a },   // maize and leaf
};

const WATER = 0x4fc0c2;
const HAZE = 0x8f9db0;

// what each peak is built of (the cloth is added below, from COLLEGE_COLORS)
const STONE = {
  // Highstrand Commons: the sandstone the university began with (campus/stone.js)
  commons: {
    wall: 0xdcc49e, wallLight: 0xebdcbd, wallDark: 0xc6a77e, deep: 0xa98a62,
    paving: 0xe5d5b3, pavingDark: 0xcdb68e,
    roof: 0xc46a43, roofDark: 0xa8553a,
    wood: 0x7a5534, woodDark: 0x5a3d26, metal: 0xc9a14a, glass: 0x9fd0d6,
    rock: 0xb9a27c, rockDark: 0x8f7a5c, grass: 0x6f9a4c, earth: 0x9a7a52,
  },
  // Manytongues: ivory stone under crimson tiles, a plaza of flags
  languages: {
    wall: 0xe8dcc6, wallLight: 0xf5eee0, wallDark: 0xcfc0a4, deep: 0xa9977a,
    paving: 0xe3d6c0, pavingDark: 0xc9b99c,
    roof: 0xa8323e, roofDark: 0x86242f,
    wood: 0x6e4a30, woodDark: 0x4c3220, metal: 0xc9a14a, glass: 0xa6d2d8,
    rock: 0xa89a86, rockDark: 0x7d7264, grass: 0x74a050, earth: 0x97805e,
  },
  // Gavelrock: white marble on grey granite, slate roofs with a cast of purple
  law: {
    wall: 0xe9e7e2, wallLight: 0xf6f5f1, wallDark: 0xbdbcc0, deep: 0x8a8990,
    paving: 0xd9d8d6, pavingDark: 0xb5b4b8,
    roof: 0x5a4a78, roofDark: 0x43365c,
    wood: 0x4a3528, woodDark: 0x33241b, metal: 0xc9c9d2, glass: 0xa9c4d6,
    rock: 0x8d8f96, rockDark: 0x666870, grass: 0x6a9455, earth: 0x7c7468,
  },
  // Goldmark: golden stone, navy slates, gilt fittings
  business: {
    wall: 0xe6c77a, wallLight: 0xf3dfa0, wallDark: 0xc9a655, deep: 0x9a7b3a,
    paving: 0xe9d9a8, pavingDark: 0xcdb87c,
    roof: 0x2a3d70, roofDark: 0x1f2f5c,
    wood: 0x6b4a2a, woodDark: 0x4a3219, metal: 0xe0b23a, glass: 0xa8cfd8,
    rock: 0xb89a5e, rockDark: 0x8c7444, grass: 0x7aa04e, earth: 0x9c8250,
  },
  // Keystone: fresh-quarried pale stone, slate-blue roofs, new timber everywhere
  construction: {
    wall: 0xc9c2b4, wallLight: 0xe0dacd, wallDark: 0xa39c8e, deep: 0x7d766a,
    paving: 0xcfc9bc, pavingDark: 0xa9a294,
    roof: 0x44566b, roofDark: 0x33414f,
    wood: 0xa37a48, woodDark: 0x735532, metal: 0x6f7a86, glass: 0xa4c8d4,
    rock: 0xa7a196, rockDark: 0x7a756b, grass: 0x6f9450, earth: 0xa08660,
  },
  // Ironhold: brick on dark iron-grey rock, iron roofs and girders
  engineering: {
    wall: 0x9a4f3a, wallLight: 0xb86a50, wallDark: 0x7a3d2e, deep: 0x4a2a22,
    paving: 0x8d8a86, pavingDark: 0x6c6966,
    roof: 0x4a4f57, roofDark: 0x383c43,
    wood: 0x5e4630, woodDark: 0x3e2e20, metal: 0x5c626b, glass: 0x9cc0cc,
    rock: 0x5c5f66, rockDark: 0x3f4248, grass: 0x5f8648, earth: 0x6e6258,
  },
  // Coppercrown: rosy stone on red-brown rock, verdigris roofs, brass and glass
  tech: {
    wall: 0xd8b594, wallLight: 0xecd3b8, wallDark: 0xb98f6c, deep: 0x8a6548,
    paving: 0xd9c7ae, pavingDark: 0xbda888,
    roof: 0x4fa391, roofDark: 0x3d8273,
    wood: 0x6e4a30, woodDark: 0x4c3220, metal: 0xc9a14a, glass: 0x8fd3d0,
    rock: 0x9a5a3c, rockDark: 0x74412b, grass: 0x7c9a4e, earth: 0x8f6444,
  },
  // Heartsease: white stone, green roofs, pewter
  health: {
    wall: 0xf1eee4, wallLight: 0xfbfaf4, wallDark: 0xd3cfc0, deep: 0xa5a090,
    paving: 0xe6e2d4, pavingDark: 0xc6c2b2,
    roof: 0x2e8b57, roofDark: 0x226b43,
    wood: 0x8a6a44, woodDark: 0x624a2e, metal: 0xb9c2c4, glass: 0xa9dcd6,
    rock: 0xa9a79c, rockDark: 0x7e7c72, grass: 0x6aa552, earth: 0x8f8062,
  },
  // Laurelcrest: pale stone in an alpine meadow, royal-blue roofs
  sports: {
    wall: 0xe3ddd0, wallLight: 0xf2eee4, wallDark: 0xc2bbab, deep: 0x938c7c,
    paving: 0xd8d2c2, pavingDark: 0xb8b2a2,
    roof: 0x2456b8, roofDark: 0x1b428e,
    wood: 0x8a633c, woodDark: 0x5e4226, metal: 0xc8ccd2, glass: 0xa6cfe0,
    rock: 0x8f9388, rockDark: 0x6a6e64, grass: 0x6fb24a, earth: 0xa3835a,
  },
  // Greenmantle: limewashed walls and timber on green terraces, straw roofs
  farming: {
    wall: 0xd8c49a, wallLight: 0xeadcb8, wallDark: 0xb8a47a, deep: 0x8a7650,
    paving: 0xc9b98f, pavingDark: 0xa8986e,
    roof: 0xc2a04e, roofDark: 0x9a7c36,
    wood: 0x8a5f34, woodDark: 0x5e3f20, metal: 0x7a6a50, glass: 0xa8d0c4,
    rock: 0x8a8266, rockDark: 0x66604a, grass: 0x5f9a3e, earth: 0x7a5a38,
  },
};

export const PEAK_IDS = Object.keys(COLLEGE_COLORS);

// the fields every palette must carry (the node bench checks a peak's palette against it)
export const PALETTE_FIELDS = ['wall', 'wallLight', 'wallDark', 'deep', 'paving', 'pavingDark', 'roof', 'roofDark', 'wood', 'woodDark', 'metal', 'glass', 'rock', 'rockDark', 'grass', 'earth', 'cloth'];

// A peak's palette: its default with anything in `over` laid on top. Always a
// fresh object (the cloth too), so a peak that tints its own copy changes no
// other peak's. An unknown id takes the Commons' stone and cloth.
export function paletteFor(id, over = {}) {
  const stone = STONE[id] ?? STONE.commons;
  const cloth = COLLEGE_COLORS[id] ?? COLLEGE_COLORS.commons;
  return { water: WATER, haze: HAZE, ...stone, ...over, cloth: { ...cloth, ...(over.cloth ?? {}) } };
}

export const PALETTES = Object.fromEntries(PEAK_IDS.map((id) => [id, paletteFor(id)]));
