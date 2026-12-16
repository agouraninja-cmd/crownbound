// Dame Idonea's house: two storeys of dark stone in a clearing of the wood west of the village (DESIGN §6,
// "THE STONE HOUSE"; interiors.md Recipe 1 to the number; doors.md §8.1 for its door). The glue builds it
// into the village's one world after world.js, where LAND's site plan stands it (LAYOUT.masters.idonea:
// its rect, its floor, the door's face, the ceremony's mark):
//
//   buildHouse({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx, seed })
//     → the PLACE (DESIGN §6): { id: 'house', group, post, bench, targets, ceremony, spots, within, update,
//        and for whoever wants them: rooms { hall, study }, swing (the door), floors, door, stair,
//        colliders (its own, part by part, as the check reads them), glow }
//
// Square to the map (floors.js, the camera's rooms and its guard are all square), its door in the +z face
// toward the path. Within:
//   THE HALL, room 'house-hall' (the ground floor): her practice hall. Her lectern at the back, facing the
//     door — her post, every number of it from FIGURES' STATIONS.idonea — with a pricket candle at her left
//     (her right is kept clear for her lantern staff); the work table against the front wall east of the
//     door (the bench); a scorched oak post (it rocks: its pivot) and a stone pillar with a painted ring,
//     the targets, a warded circle inlaid in the floor between them; a hooded fireplace in the east wall;
//     shelves of jars and books, a great iron-bound chest. The stair up the west wall: solid stone under
//     it, its open side walled, its foot 1.6 from the front wall, its landing at the head over a nook that
//     is walled up solid.
//   THE STUDY, room 'house-study' (the upper floor, `peace: 'Not among the books.'`): her library — shelves
//     of books, her desk with its candle under a window, a window seat, an armillary sphere, her bed. Open
//     to the rafters (a crown-post roof); the stairwell railed to the tie beam over it.
//   Nothing upstairs stands where nothing stands below it: bump.js answers in plan unless it is given a
//     floor, so each upstairs thing is ONE collider with no heights over its fellow below — the bed over
//     the work table, the desk over the chest, the window seat and the shelves over the shelves, the
//     armillary sphere over the pillar, the chimney breast over the fireplace. Only Recipe 1's two stand
//     upstairs over open floor: the rail at the stairwell's foot and the wall over the door.
//
// The light (interiors.md LIGHT): what is seen from within is in the inside material (the sky's fill at
// 0.35: dark stone, the windows still telling the hour), the shell in the plain baked one; the windows
// are unlit panes the hour colours (from within the sky's tint, from without dark glass by day and the
// firelight after dark); the hearth's and the candles' flames are ONE unlit mesh, their halos ONE cloud of
// points; no light is added — each room names its place for the one shared room light (its `light`).
// The furnishing is hidden beyond 45 of him, the shell beyond 170.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bakeDeep, tone, makeRng, hull } from '../meshUtils.js';
import { createSwing, leafSweep } from '../swing.js';
import { insideMaterial, dress } from '../interior.js';
import { softDotTexture } from '../sprites.js';
import { daylight } from '../daylight.js';
import { LAYOUT } from '../layout.js';
import { STATIONS } from '../../ascent/bodies.js';

// ---------- its measures (Recipe 1's; DESIGN §6's walls and door) ----------
const T = 0.8; // the walls
const STOREY = 3.6; // floor to floor (a Rising Cut lifts his feet ~1.8: under ~2.3 he would land upstairs)
const SLAB = 0.25; // the upper floor, boards and joists: the hall's ceiling is this under the upper floor
const UPPER = 3.35; // the upper floor to the tie beams (the eaves)
const DOOR_HALF = 0.65; // the doorway, 1.3 wide…
const DOOR_H = 2.25; // …and this high (a man is 1.45 to the top of his head)
const STAIR_W = 1.4; // the stair, along the west wall: its width (≥ 1.4)…
const STAIR_FOOT = 3.6; // …its foot this far before the middle (1.6 of clear floor before the front wall)…
const STAIR_HEAD = -3.6; // …and its head this far behind it: 7.2 of run, rising 0.5 in 1
const SIDE = 0.2; // the stair's open side, a stone wall and the well's rail over it
const PITCH = (47 * Math.PI) / 180; // the roof: steep, of dark stone slates
const EAVES = 0.35; // its overhang at the front and back
const PARAPET = 0.32; // the gables stand this far over the slates, coped
const PLINTH = 0.06; // the plinth's top over the floor
const NEAR = 45; // the furnishing and the glows are drawn within this of him
const FAR = 170; // the shell within this

// ---------- the stone, the slate, the wood ----------
const STONES = [0x565860, 0x4f5057, 0x5b5a5f, 0x4a494f, 0x55595a, 0x525359]; // slate and basalt, a shade apart
const MORTAR = 0x2a2a2e; // the walls' core, seen in the joints between the stones
const DRESSED = 0x5d5d63; // dressed stone: the quoins, the door's jambs and lintel, sills, copings
const DRESSED_DARK = 0x46464c;
const CARVED = 0x77767b; // what is carved stands out pale
const LICHEN = 0x5b6150; // the weather's green on the stones low down
const SLATES = [0x3d4047, 0x373a41, 0x43464c, 0x3a3d43];
const MOSS = 0x3e4535;
const IRON = 0x2b2b2f;
const OAK = 0x5c4128;
const OAK_DARK = 0x43301e;
const OAK_PALE = 0x7a5a3a;
// within (drawn in the inside material)
const IN_STONES = [0x6e6862, 0x66615c, 0x726c66, 0x625d59];
const IN_MORTAR = 0x3a3734;
const FLAGS = [0x6f6256, 0x66594e, 0x76685a, 0x6a5d52]; // (warm: the sky's fill on a floor is blue)
const BOARDS = [0x5a4129, 0x553d27, 0x5e452c, 0x523b26];
const SOOT = 0x17151a;
const OCHRE_RED = 0x8a2f22; // the pillar's ring
const LIME = 0xcfc7ad; // the inlay of the warded circle, the ring's pale band
const BRASS = 0xa8853e;
const WAX = 0xe6dcc0;
const BOOKS = [0x6e2a24, 0x2e4a5e, 0x3c5a36, 0x7a5c2a, 0x4e3658, 0x8a4a2c, 0x2a3a3a, 0xbfb38c, 0x5a3a28];
const JARS = [0x8a6a48, 0x5e6a5a, 0x9a8a6a, 0x6a4a3a, 0x4a5a6a, 0xa89878];
// unlit
const FLAME_CORE = new THREE.Color(1, 0.88, 0.55);
const FLAME_TIP = new THREE.Color(1, 0.46, 0.1);
const EMBER = new THREE.Color(0.95, 0.3, 0.06);
const PANE_DAY = new THREE.Color(0xcfd8dc); // a window from within: the day's sky through the glass, tinted by the hour
const GLASS_DAY = new THREE.Color(0x22252b); // …from without: dark glass by day
const GLASS_NIGHT = new THREE.Color(0xd9822e); // …and the firelight within after dark (world.js WINDOW_BY_NIGHT)

const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const C = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
// For what there are hundreds of (slates, books, jars), only the faces that are ever seen: a box's faces
// by name ('px nx py ny pz nz', three's own order), a pot without its foot. (bakeDeep unrolls the index,
// so the faces left out are gone.)
const FACE = { px: 0, nx: 1, py: 2, ny: 3, pz: 4, nz: 5 };
const faced = (w, h, d, keep) => {
  const g = B(w, h, d);
  const all = g.index.array;
  const idx = [];
  for (const f of keep.split(' ')) idx.push(...all.slice(FACE[f] * 6, FACE[f] * 6 + 6));
  g.setIndex(idx);
  g.clearGroups();
  return g;
};
const pot = (rt, rb, h, seg) => {
  const g = C(rt, rb, h, seg);
  const [sides, lid] = g.groups; // (the third group is its foot, on the shelf: never seen)
  g.setIndex(Array.from(g.index.array.slice(0, sides.count + lid.count)));
  g.clearGroups();
  return g;
};
const mix = (a, b, k) => {
  const ch = (h, s) => (h >> s) & 255;
  const m = (s) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * k);
  return (m(16) << 16) | (m(8) << 8) | m(0);
};
// a stone's shade, in steps (a thousand stones then share a few dozen colours)
const shade = (rng, c, spread = 0.08) => tone(c, 1 - spread + Math.floor(rng() * 9) * (spread / 4));

export function buildHouse({ scene, colliders, insides, terrainHeight, landHeight = terrainHeight, surfaceHeight = landHeight, sound, fx, seed = 7 }) {
  void fx; // (the signature's; the house throws no sparks)
  const site = LAYOUT.masters.idonea;
  const H = site.house;
  if (H.door !== '+z') throw new Error(`the stone house is drawn with its door in its +z face; the site plan says ${H.door}`);
  const HALF = (H.maxX - H.minX) / 2;
  if (Math.abs((H.maxZ - H.minZ) / 2 - HALF) > 1e-6) throw new Error('the stone house is square: its site plan is not');
  const rng = makeRng(0x1d0ea + (seed | 0));
  const X = (H.minX + H.maxX) / 2;
  const Z = (H.minZ + H.maxZ) / 2;
  const IN = HALF - T; // half the inside
  const ix0 = X - IN;
  const ix1 = X + IN;
  const iz0 = Z - IN;
  const iz1 = Z + IN;

  // ---- heights: the floor on a plinth over the highest land under it (LAND's number) ----
  const floor0 = H.floor;
  const floor1 = floor0 + STOREY;
  const ceil0 = floor1 - SLAB; // the hall's ceiling: the joists' underside
  const ceil1 = floor1 + UPPER; // the study's: the tie beams' underside, at the eaves
  const wallTop = ceil1 + 0.25;
  const tanP = Math.tan(PITCH);
  const ridgeY = wallTop + HALF * tanP; // the roof's plane meets the walls' outer faces at wallTop
  const roofAt = (dz) => ridgeY - Math.abs(dz) * tanP; // the roof's plane over z = Z + dz
  const rise = 0.8 * tanP; // what the roof climbs over a wall's thickness
  let lowLand = Infinity; // the lowest land, walked or drawn, round it: the plinth goes down past it
  for (let x = H.minX - 1.6; x <= H.maxX + 1.6; x += 0.4) {
    for (let z = H.minZ - 1.6; z <= H.maxZ + 1.8; z += 0.4) lowLand = Math.min(lowLand, terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  }
  const foot = lowLand - 0.4;

  const door = { x0: X - DOOR_HALF, x1: X + DOOR_HALF, z0: iz1, z1: H.maxZ, h: DOOR_H };
  const st = { x0: ix0, x1: ix0 + STAIR_W, foot: Z + STAIR_FOOT, head: Z + STAIR_HEAD };
  const run = st.foot - st.head;
  const rampAt = (z) => floor0 + (Math.min(Math.max(st.foot - z, 0), run) / run) * STOREY; // the stair's walked line

  const group = new THREE.Group();
  group.name = 'house';
  scene.add(group);
  const shell = new THREE.Group(); // seen from without: the plain baked material; it casts the shadow that keeps the sun out
  const inner = new THREE.Group(); // seen from within: dressed in the inside material, shaded, casting nothing
  shell.name = 'house-shell';
  inner.name = 'house-inside';
  group.add(shell, inner);
  const out = (geo, color, x, y, z, o = {}) => {
    const m = mesh(geo, color, { x, y, z, ...o });
    shell.add(m);
    return m;
  };
  const inn = (geo, color, x, y, z, o = {}, into = inner) => {
    const m = mesh(geo, color, { x, y, z, shadow: false, ...o });
    into.add(m);
    return m;
  };
  const playOf = (name, vol) => (typeof sound === 'function' ? sound(name, vol) : sound?.[name]?.(vol));

  // =====================================================================================================
  // THE SHELL
  // =====================================================================================================

  // Coursed stone over a face: rows of stones of random length, each its own shade, a joint apart, so the
  // wall's dark core shows between them. face '+z' | '-z' | '+x' | '-x' is the way it looks; `at` its plane;
  // a0..a1 along it, y0..y1 up it; span(yLow, yHigh) → [a0, a1] narrows a course (a gable); skip(…) leaves
  // a stone out (a doorway).
  function courses(g, { face, at, a0, a1, y0, y1, h = 0.42, min = 0.45, max = 1.05, tones, gap = 0.016, span, skip, weather = 0, shadow = true }) {
    const ry = { '+z': 0, '-z': Math.PI, '+x': Math.PI / 2, '-x': -Math.PI / 2 }[face];
    const alongX = face === '+z' || face === '-z';
    let y = y0;
    while (y < y1 - 0.06) {
      let ch = h * (0.86 + rng() * 0.28);
      if (y1 - (y + ch) < h * 0.5) ch = y1 - y; // the last course takes what is left
      const [s0, s1] = span ? span(y, y + ch) : [a0, a1];
      let a = s0;
      let first = true;
      while (a < s1 - 0.03) {
        let len = first ? min * 0.4 + rng() * (max - min * 0.4) : min + rng() * (max - min);
        first = false;
        if (s1 - (a + len) < min * 0.5) len = s1 - a;
        if (!(skip && skip(a, a + len, y, y + ch))) {
          let c = shade(rng, tones[Math.floor(rng() * tones.length)]);
          if (weather && y < y0 + weather && rng() < 0.45) c = mix(c, LICHEN, 0.3 + Math.floor(rng() * 3) * 0.15);
          const geo = new THREE.PlaneGeometry(Math.max(0.02, len - gap), Math.max(0.02, ch - gap));
          const am = a + len / 2;
          const ym = y + ch / 2;
          g.add(mesh(geo, c, alongX ? { x: am, y: ym, z: at, ry, shadow } : { x: at, y: ym, z: am, ry, shadow }));
        }
        a += len;
      }
      y += ch;
    }
  }

  // ---- the walls' cores (the joints' dark), kept 0.03 behind every face that carries stones ----
  const inset = 0.03;
  const core = (x0, x1, y0, y1, z0, z1, c = MORTAR) => out(B(x1 - x0, y1 - y0, z1 - z0), c, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const baseY = floor0 + PLINTH;
  core(H.minX + inset, door.x0 - inset, baseY - 0.2, wallTop, iz1 + inset, H.maxZ - inset); // the front, west of the door
  core(door.x1 + inset, H.maxX - inset, baseY - 0.2, wallTop, iz1 + inset, H.maxZ - inset); // …east of it
  core(door.x0 - inset, door.x1 + inset, floor0 + DOOR_H + inset, wallTop, iz1 + inset, H.maxZ - inset); // …over it
  core(H.minX + inset, H.maxX - inset, baseY - 0.2, wallTop, H.minZ + inset, iz0 - inset); // the back
  core(H.minX + inset, ix0 - inset, baseY - 0.2, wallTop, H.minZ + inset, H.maxZ - inset); // the west side
  core(ix1 + inset, H.maxX - inset, baseY - 0.2, wallTop, H.minZ + inset, H.maxZ - inset); // the east side
  // the gables (east and west), up to the parapet's line over the slates
  const parapetAt = (dz) => roofAt(dz) + PARAPET;
  for (const s of [-1, 1]) {
    const xa = s < 0 ? H.minX + inset : ix1 + inset;
    const xb = s < 0 ? ix0 - inset : H.maxX - inset;
    const pts = [];
    for (const x of [xa, xb]) pts.push([x, wallTop - 0.01, Z - HALF + inset], [x, wallTop - 0.01, Z + HALF - inset], [x, parapetAt(HALF) - 0.02, Z - HALF + inset], [x, parapetAt(HALF) - 0.02, Z + HALF - inset], [x, parapetAt(0) - 0.02, Z]);
    shell.add(mesh(hull(pts), MORTAR));
  }
  // the wall-heads front and back: from the wall's top up to the roof's plane over its thickness
  for (const s of [-1, 1]) {
    const zo = Z + s * HALF;
    const zi = Z + s * IN;
    const pts = [];
    for (const x of [ix0, ix1]) pts.push([x, wallTop - 0.01, zo], [x, wallTop - 0.01, zi], [x, wallTop + rise - 0.01, zi]);
    shell.add(mesh(hull(pts), MORTAR));
  }

  // ---- the stones of the four faces and the two gables ----
  const inDoorway = (a0, a1, y0) => a1 > door.x0 - 0.02 && a0 < door.x1 + 0.02 && y0 < floor0 + DOOR_H + 0.02;
  courses(shell, { face: '+z', at: H.maxZ, a0: H.minX, a1: H.maxX, y0: baseY, y1: wallTop, tones: STONES, weather: 1.6, skip: inDoorway });
  courses(shell, { face: '-z', at: H.minZ, a0: H.minX, a1: H.maxX, y0: baseY, y1: wallTop, tones: STONES, weather: 1.6 });
  const gableSpan = (yl, yh) => {
    const w = Math.min(HALF, (parapetAt(0) - 0.05 - yh) / tanP);
    return w > 0.12 ? [Z - w, Z + w] : [Z, Z];
  };
  for (const [face, at] of [['-x', H.minX], ['+x', H.maxX]]) {
    courses(shell, { face, at, a0: H.minZ, a1: H.maxZ, y0: baseY, y1: wallTop, tones: STONES, weather: 1.6 });
    courses(shell, { face, at, a0: H.minZ, a1: H.maxZ, y0: wallTop, y1: parapetAt(0) - 0.05, tones: STONES, span: gableSpan });
  }
  // the quoins: dressed stones lapping each corner, long and short by turns
  for (const [cx, cz, sx, sz] of [[H.minX, H.minZ, -1, -1], [H.maxX, H.minZ, 1, -1], [H.minX, H.maxZ, -1, 1], [H.maxX, H.maxZ, 1, 1]]) {
    let k = 0;
    for (let y = baseY; y < wallTop - 0.2; y += 0.5) {
      const h = Math.min(0.46, wallTop - y - 0.02);
      const lx = k % 2 ? 0.32 : 0.58;
      const lz = k % 2 ? 0.58 : 0.32;
      out(B(lx + 0.03, h, lz + 0.03), shade(rng, DRESSED, 0.06), cx - sx * (lx / 2) + sx * 0.015, y + h / 2, cz - sz * (lz / 2) + sz * 0.015);
      k++;
    }
  }

  // ---- the plinth: big dark blocks from below the land to just over the floor, broken by the steps ----
  {
    const P = 0.15; // it stands out from the walls
    const top = floor0 + PLINTH;
    // its core, up to under the hall's mortar bed (higher, its top would be the hall's floor, over the flags:
    // dark, and in the shell's light); its band round the walls is closed by the courses and the dressed edge
    const coreTop = floor0 - 0.12;
    out(B(HALF * 2 + P * 2 - 0.06, coreTop - foot + 0.01, HALF * 2 + P * 2 - 0.06), 0x2f2f34, X, (coreTop + foot - 0.01) / 2, Z);
    const side = (face, at, a0, a1, skip) => courses(shell, { face, at, a0, a1, y0: foot, y1: top, h: 0.5, min: 0.7, max: 1.4, tones: [0x3e3e44, 0x434349, 0x3a3a40], skip, weather: 9 });
    side('+z', H.maxZ + P, H.minX - P, H.maxX + P, (a0, a1) => a1 > X - 1.32 && a0 < X + 1.32);
    side('-z', H.minZ - P, H.minX - P, H.maxX + P);
    side('-x', H.minX - P, H.minZ - P, H.maxZ + P);
    side('+x', H.maxX + P, H.minZ - P, H.maxZ + P);
    // its top: a dressed edge all round
    for (const s of [-1, 1]) {
      out(B(HALF * 2 + P * 2, 0.05, P + 0.02), DRESSED_DARK, X, top - 0.02, s < 0 ? H.minZ - P / 2 : H.maxZ + P / 2, { shadow: true });
      out(B(P + 0.02, 0.05, HALF * 2), DRESSED_DARK, s < 0 ? H.minX - P / 2 : H.maxX + P / 2, top - 0.02, Z);
    }
  }

  // ---- the steps up to the door, and the threshold through the wall ----
  const stepTops = [floor0, floor0 - 0.15, floor0 - 0.3];
  const STEP_D = [0.45, 0.5, 0.5];
  {
    let z = H.maxZ;
    stepTops.forEach((top, i) => {
      out(B(2.6 - i * 0.12, top - foot, STEP_D[i] + (i ? 0 : 0.02)), shade(rng, DRESSED, 0.05), X, (top + foot) / 2, z + STEP_D[i] / 2 - (i ? 0 : 0.01));
      z += STEP_D[i];
    });
    out(B(door.x1 - door.x0, 0.12, door.z1 - door.z0), shade(rng, DRESSED, 0.04), X, floor0 - 0.06, (door.z0 + door.z1) / 2); // the threshold
  }
  const stepsEnd = H.maxZ + STEP_D[0] + STEP_D[1] + STEP_D[2];

  // ---- the doorway: dressed jambs, the reveals within, the carved lintel and the arch over it ----
  {
    // the reveals (the doorway's own sides and head, through the wall's thickness)
    const depth = door.z1 - door.z0;
    const zm = (door.z0 + door.z1) / 2;
    out(new THREE.PlaneGeometry(depth, DOOR_H), DRESSED_DARK, door.x0, floor0 + DOOR_H / 2, zm, { ry: Math.PI / 2 });
    out(new THREE.PlaneGeometry(depth, DOOR_H), DRESSED_DARK, door.x1, floor0 + DOOR_H / 2, zm, { ry: -Math.PI / 2 });
    out(new THREE.PlaneGeometry(door.x1 - door.x0, depth), DRESSED_DARK, X, floor0 + DOOR_H, zm, { rx: Math.PI / 2 });
    // the jambs on the face: big and small stones by turns
    let y = floor0;
    let k = 0;
    while (y < floor0 + DOOR_H - 0.05) {
      const h = Math.min(k % 2 ? 0.34 : 0.42, floor0 + DOOR_H - y);
      const w = k % 2 ? 0.26 : 0.4;
      for (const s of [-1, 1]) out(B(w, h - 0.015, 0.1), shade(rng, DRESSED, 0.06), X + s * (DOOR_HALF + w / 2), y + h / 2, H.maxZ + 0.03);
      y += h;
      k++;
    }
    // the lintel, carved along its foot with a row of dogtooth
    const ly = floor0 + DOOR_H;
    out(B(2.1, 0.44, 0.14), shade(rng, DRESSED, 0.03), X, ly + 0.22, H.maxZ + 0.05);
    out(B(2.14, 0.06, 0.18), CARVED, X, ly + 0.41, H.maxZ + 0.06); // a moulding along its top
    for (let i = 0; i < 12; i++) {
      const tooth = mesh(new THREE.OctahedronGeometry(0.055, 0), CARVED, { x: X - 0.88 + i * 0.16, y: ly + 0.14, z: H.maxZ + 0.13, rz: Math.PI / 4 });
      tooth.scale.set(1, 1, 0.55);
      shell.add(tooth);
    }
    // the arch over it (pointed, of dressed voussoirs) and the tympanum it frames, carved with a moon and stars
    const span = 1.9;
    const spring = ly + 0.44;
    const rArc = span; // an equilateral arch: each curve struck from the other's springing
    const apex = spring + span * 0.866;
    const tym = new THREE.Shape();
    tym.moveTo(-span / 2, 0);
    tym.absarc(span / 2, 0, rArc, Math.PI, (2 * Math.PI) / 3, true);
    tym.absarc(-span / 2, 0, rArc, Math.PI / 3, 0, true);
    tym.lineTo(-span / 2, 0);
    out(new THREE.ShapeGeometry(tym, 6), DRESSED_DARK, X, spring, H.maxZ + 0.012);
    const stones = 7;
    for (const s of [-1, 1]) {
      for (let i = 0; i < stones; i++) {
        const a0 = (i / stones) * (Math.PI / 3);
        const a1 = ((i + 1) / stones) * (Math.PI / 3);
        const am = (a0 + a1) / 2;
        // the curve struck from the far springing: (−s·span/2, spring) + r·(s·cos a, sin a)
        const r = rArc + 0.14;
        const cx = X - (s * span) / 2 + s * Math.cos(am) * r;
        const cy = spring + Math.sin(am) * r;
        out(B(0.27, 0.06 + rArc * (a1 - a0), 0.12), shade(rng, DRESSED, 0.05), cx, cy, H.maxZ + 0.04, { rz: s * am });
      }
    }
    out(B(0.26, 0.34, 0.14), CARVED, X, apex + 0.1, H.maxZ + 0.05); // the keystone
    // the moon (a half ring) and three stars, in relief
    const moon = mesh(new THREE.TorusGeometry(0.2, 0.05, 3, 9, Math.PI), CARVED, { x: X, y: spring + 0.62, z: H.maxZ + 0.04, rz: -Math.PI / 2 - 0.5 });
    moon.scale.set(1, 1, 0.5);
    shell.add(moon);
    for (const [dx, dy, r] of [[-0.42, 0.42, 0.07], [0.4, 0.5, 0.06], [0.05, 1.18, 0.08]]) {
      const star = mesh(new THREE.OctahedronGeometry(r, 0), CARVED, { x: X + dx, y: spring + dy, z: H.maxZ + 0.035, rz: Math.PI / 4 });
      star.scale.set(1, 1, 0.4);
      shell.add(star);
    }
  }

  // ---- the windows: narrow lancets, their panes unlit (the hour colours them), dressed surrounds ----
  const LANCET_W = 0.46;
  const lancets = [
    // the hall
    { wall: '+z', at: X - 2.9, sill: floor0 + 1.45, head: floor0 + 3.05 },
    { wall: '+z', at: X + 2.6, sill: floor0 + 1.45, head: floor0 + 3.05 },
    { wall: '-z', at: X, sill: floor0 + 1.45, head: floor0 + 3.05 },
    { wall: '-z', at: X + 3.0, sill: floor0 + 1.45, head: floor0 + 3.05 },
    { wall: '+x', at: Z + 2.8, sill: floor0 + 1.45, head: floor0 + 3.05 },
    // the study
    { wall: '+z', at: X - 4.5, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '+z', at: X - 1.6, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '+z', at: X + 2.6, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '-z', at: X, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '-z', at: X + 3.0, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '+x', at: Z + 2.8, sill: floor1 + 0.95, head: floor1 + 2.75 },
    { wall: '-x', at: Z - 1.0, sill: floor1 + 0.95, head: floor1 + 2.75 },
    // high in the west gable, under the ridge
    { wall: '-x', at: Z, sill: ceil1 + 0.7, head: ceil1 + 3.0, w: 0.5 },
  ];
  // a lancet's shape: straight sides, then a pointed (equilateral) head; its foot at y 0, its middle at x 0
  const lancetShape = (w, h) => {
    const hs = h - w * 0.866;
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(w / 2, 0);
    s.lineTo(w / 2, hs);
    s.absarc(-w / 2, hs, w, 0, Math.PI / 3, false);
    s.absarc(w / 2, hs, w, (2 * Math.PI) / 3, Math.PI, false);
    s.lineTo(-w / 2, 0);
    return s;
  };
  // where a face's plane is, and the turn that makes a shape (drawn facing +z) look out of it
  const FACES = {
    '+z': { outer: H.maxZ, inner: iz1, ry: 0, alongX: true, n: 1 },
    '-z': { outer: H.minZ, inner: iz0, ry: Math.PI, alongX: true, n: -1 },
    '+x': { outer: H.maxX, inner: ix1, ry: Math.PI / 2, alongX: false, n: 1 },
    '-x': { outer: H.minX, inner: ix0, ry: -Math.PI / 2, alongX: false, n: -1 },
  };
  const panesOut = [];
  const panesIn = [];
  const placed = (geo, F, plane, off, along, y, turn) => {
    geo.rotateY(F.ry + turn);
    const d = plane + F.n * off;
    geo.translate(F.alongX ? along : d, y, F.alongX ? d : along);
    return geo;
  };
  for (const L of lancets) {
    const F = FACES[L.wall];
    const w = L.w ?? LANCET_W;
    const h = L.head - L.sill;
    const hs = h - w * 0.866;
    // the panes: one looking out (just proud of the stones), one looking in (just inside the lining)
    panesOut.push(placed(new THREE.ShapeGeometry(lancetShape(w, h), 3), F, F.outer, 0.035, L.at, L.sill, 0));
    panesIn.push(placed(new THREE.ShapeGeometry(lancetShape(w, h), 3), F, F.inner, -0.035, L.at, L.sill, Math.PI));
    // the dressed surround without (jambs, sill, the pointed head in two stones) and its fellow within: each
    // drawn in a frame of its own on the face (x along it, y up from the sill, z out of the wall's face)
    for (const [side, plane, g, color] of [['out', F.outer, shell, DRESSED], ['in', F.inner, inner, IN_STONES[2]]]) {
      const frame = new THREE.Group();
      frame.position.set(F.alongX ? L.at : plane, L.sill, F.alongX ? plane : L.at);
      frame.rotation.y = F.ry + (side === 'in' ? Math.PI : 0);
      g.add(frame);
      const put = (geo, x, y, z, rz = 0) => frame.add(mesh(geo, shade(rng, color, 0.05), { x, y, z, rz, shadow: side === 'out' }));
      for (const s of [-1, 1]) put(B(0.13, hs, 0.1), s * (w / 2 + 0.065), hs / 2, 0.03);
      put(B(w + 0.36, 0.11, 0.2), 0, -0.055, side === 'out' ? 0.08 : 0.07);
      for (const s of [-1, 1]) {
        // the chord of each half of the pointed head (struck from the far springing), set out from the pane's
        // curve by half its own width: the right half rises leftward (120 degrees), the left half rightward
        put(B(w + 0.12, 0.14, 0.1), (s * w) / 4 + s * 0.866 * 0.075, hs + w * 0.433 + 0.5 * 0.075, 0.03, -s * (Math.PI / 3));
      }
    }
  }
  const paneOutMat = new THREE.MeshBasicMaterial({ color: GLASS_DAY.clone() });
  const paneInMat = new THREE.MeshBasicMaterial({ color: PANE_DAY.clone() });
  const windowsOut = new THREE.Mesh(mergeGeometries(panesOut, false), paneOutMat);
  const windowsIn = new THREE.Mesh(mergeGeometries(panesIn, false), paneInMat);
  windowsOut.name = 'house-windows-out';
  windowsIn.name = 'house-windows-in';
  group.add(windowsOut, windowsIn);

  // ---- the buttresses: two on each side wall, two at the back, stepped back once and weathered at the top ----
  const buttresses = [];
  {
    const sets = [
      ['+x', Z - 3.6], ['+x', Z + 3.6], ['-x', Z - 3.6], ['-x', Z + 3.6], ['-z', X - 3.0], ['-z', X + 3.0],
    ];
    const W = 0.7;
    const y1 = floor0 + 2.8;
    const y2 = floor1 + 1.5;
    const y3 = y2 + 0.7;
    for (const [face, along] of sets) {
      const F = FACES[face];
      const at = (d) => F.outer + F.n * d; // d out from the face
      const P = (u, y, d) => (F.alongX ? [along + u, y, at(d)] : [at(d), y, along + u]);
      const pts = (d0, d1, ya, yb, topD = d1) => {
        const p = [];
        for (const u of [-W / 2, W / 2]) p.push(P(u, ya, d0), P(u, ya, d1), P(u, yb, d0), P(u, yb, topD));
        return p;
      };
      shell.add(mesh(hull(pts(-0.02, 0.75, foot, y1)), shade(rng, STONES[0], 0.05)));
      shell.add(mesh(hull(pts(-0.02, 0.75, y1, y1 + 0.32, 0.45)), shade(rng, DRESSED, 0.04)));
      shell.add(mesh(hull(pts(-0.02, 0.45, y1 + 0.32, y2)), shade(rng, STONES[1], 0.05)));
      shell.add(mesh(hull(pts(-0.02, 0.45, y2, y3, 0.0)), shade(rng, DRESSED, 0.04)));
      const box = F.alongX
        ? { minX: along - W / 2, maxX: along + W / 2, minZ: Math.min(at(0), at(0.75)), maxZ: Math.max(at(0), at(0.75)) }
        : { minX: Math.min(at(0), at(0.75)), maxX: Math.max(at(0), at(0.75)), minZ: along - W / 2, maxZ: along + W / 2 };
      buttresses.push({ box, top: y2 });
    }
  }

  // ---- the roof: courses of dark stone slates between the parapet gables, a ridge, copings, the stack ----
  {
    const slopeLen = (HALF + EAVES) / Math.cos(PITCH);
    const eavesY = ridgeY - (HALF + EAVES) * tanP;
    const course = 0.34; // what each course shows
    const L = course + 0.12; // a slate's length down the slope: it laps the course below
    const kick = Math.atan(0.035 / L); // each course lies a little flatter, its foot standing proud
    for (const s of [-1, 1]) {
      const n = Math.ceil(slopeLen / course);
      for (let i = 0; i < n; i++) {
        const d = i * course + L / 2; // its middle, up the slope from the eaves
        if (d - L / 2 > slopeLen - 0.05) break;
        const dz = s * (HALF + EAVES - d * Math.cos(PITCH));
        const y = eavesY + d * Math.sin(PITCH);
        const lift = 0.045;
        let x = ix0;
        while (x < ix1 - 0.05) {
          let len = 1.1 + rng() * 1.7;
          if (ix1 - (x + len) < 0.6) len = ix1 - x;
          let c = shade(rng, SLATES[Math.floor(rng() * SLATES.length)], 0.07);
          if (i < 4 && rng() < 0.25) c = mix(c, MOSS, 0.5);
          // (its top and its foot are seen, the rest lies under its fellows or on the deck: and with its
          // underside gone it can throw no shadow — three draws a shadow from the faces turned AWAY from the
          // sun — so the slates only take one, and the deck under them throws the roof's)
          out(faced(len - 0.012, 0.045, L, `py ${s > 0 ? 'pz' : 'nz'}`), c, x + len / 2, y + Math.cos(PITCH) * lift, Z + dz + s * Math.sin(PITCH) * lift, { rx: s * (PITCH - kick), shadow: false });
          x += len;
        }
      }
      // the deck the slates lie on, from the eaves to just past the ridge: whole boxes, the roof's shadow (and
      // its underside the eaves' soffit, seen from below)
      const deckLen = slopeLen + 0.12;
      const dzc = s * ((HALF + EAVES) - (deckLen / 2) * Math.cos(PITCH));
      const yc = eavesY + (deckLen / 2) * Math.sin(PITCH);
      out(B(IN * 2 + 0.2, 0.06, deckLen), 0x2f3136, X, yc - 0.01 * Math.cos(PITCH), Z + dzc - s * 0.01 * Math.sin(PITCH), { rx: s * PITCH });
    }
    // the ridge: a roll of dressed stone along its top
    out(B(IN * 2, 0.2, 0.2), DRESSED_DARK, X, ridgeY + 0.08, Z, { rx: Math.PI / 4 });
    // the copings on the gables, and the kneelers at their feet
    const copeLen = (HALF + 0.05) / Math.cos(PITCH);
    for (const sx of [-1, 1]) {
      const xm = X + sx * (IN + T / 2);
      for (const s of [-1, 1]) {
        const dz = s * (HALF / 2);
        out(B(T + 0.12, 0.16, copeLen), shade(rng, DRESSED, 0.04), xm, parapetAt(dz) + 0.06, Z + dz, { rx: s * PITCH });
        out(B(T + 0.14, 0.42, 0.5), shade(rng, DRESSED, 0.04), xm, wallTop + PARAPET + 0.1, Z + s * (HALF - 0.2));
      }
    }
    // the west gable's finial
    out(B(0.34, 0.5, 0.34), DRESSED, X - IN - T / 2, parapetAt(0) + 0.3, Z);
    out(new THREE.ConeGeometry(0.2, 0.5, 4), DRESSED, X - IN - T / 2, parapetAt(0) + 0.8, Z, { ry: Math.PI / 4 });
    // the chimney stack, on the east gable's apex over the hearth
    const sx0 = ix1 - 0.15;
    const sx1 = H.maxX + 0.08;
    const stackTop = ridgeY + 1.9;
    const stackFoot = roofAt(0.8) - 0.2;
    out(B(sx1 - sx0, stackTop - stackFoot, 1.6), shade(rng, STONES[2], 0.04), (sx0 + sx1) / 2, (stackFoot + stackTop) / 2, Z);
    out(B(sx1 - sx0 + 0.16, 0.16, 1.76), DRESSED, (sx0 + sx1) / 2, stackTop - 0.08, Z); // its cap
    out(B(0.5, 0.06, 1.0), SOOT, (sx0 + sx1) / 2, stackTop + 0.01, Z); // the flue's mouth
    out(B(sx1 - sx0 + 0.06, 0.12, 1.66), DRESSED_DARK, (sx0 + sx1) / 2, stackTop - 0.9, Z); // a string course round it
    // the cornice under the eaves, front and back, and the corbels under the front's (its top kept under the
    // deck where the deck is lowest over it, at its outer edge: higher, it shows through the slates)
    const corniceTop = wallTop - 0.15 * tanP - 0.08;
    for (const s of [-1, 1]) {
      out(B(HALF * 2 + 0.1, 0.2, 0.16), DRESSED_DARK, X, corniceTop - 0.1, Z + s * (HALF + 0.07));
      if (s > 0) for (let x = H.minX + 0.5; x < H.maxX - 0.3; x += 0.75) out(B(0.14, 0.2, 0.16), DRESSED_DARK, x, corniceTop - 0.3, H.maxZ + 0.07);
    }
  }

  // ---- the herb bed by the door: a wattle kerb, dark earth, sage, rue, rosemary, lavender, fennel ----
  const herbBed = { minX: X + 1.7, maxX: X + 3.9, minZ: H.maxZ, maxZ: H.maxZ + 0.95 };
  {
    const b = herbBed;
    const land = terrainHeight((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2);
    const kerb = 0x6e5536;
    const ky = land + 0.12;
    out(B(b.maxX - b.minX, 0.3, 0.07), kerb, (b.minX + b.maxX) / 2, ky - 0.03, b.maxZ - 0.035);
    out(B(0.07, 0.3, b.maxZ - b.minZ - 0.15), kerb, b.minX + 0.035, ky - 0.03, (b.minZ + b.maxZ + 0.15) / 2);
    out(B(0.07, 0.3, b.maxZ - b.minZ - 0.15), kerb, b.maxX - 0.035, ky - 0.03, (b.minZ + b.maxZ + 0.15) / 2);
    out(B(b.maxX - b.minX - 0.12, 0.1, b.maxZ - b.minZ - 0.22), 0x3b2c20, (b.minX + b.maxX) / 2, ky + 0.02, (b.minZ + b.maxZ + 0.15) / 2);
    const HERBS = [
      [0x7f8c6c, 'clump'], [0x4d6045, 'spire'], [0x6b8a78, 'clump'], [0x7b6a9a, 'spire'], [0x8a9a4a, 'tall'], [0x6f7d5e, 'clump'], [0x5d6e4d, 'spire'],
    ];
    for (let i = 0; i < 13; i++) {
      const [c, kind] = HERBS[i % HERBS.length];
      const x = b.minX + 0.25 + (i / 12) * (b.maxX - b.minX - 0.5) + (rng() - 0.5) * 0.1;
      const z = b.minZ + 0.35 + (i % 2) * 0.3 + (rng() - 0.5) * 0.08;
      const y = ky + 0.07;
      if (kind === 'clump') {
        const m = mesh(new THREE.IcosahedronGeometry(0.15 + rng() * 0.05, 0), shade(rng, c, 0.06), { x, y: y + 0.1, z, shadow: false });
        m.scale.set(1, 0.75, 1);
        shell.add(m);
      } else if (kind === 'spire') {
        out(new THREE.ConeGeometry(0.09, 0.38 + rng() * 0.12, 5), shade(rng, c, 0.06), x, y + 0.2, z, { shadow: false });
      } else {
        out(new THREE.ConeGeometry(0.11, 0.7, 5), shade(rng, c, 0.06), x, y + 0.35, z, { shadow: false });
        out(new THREE.IcosahedronGeometry(0.07, 0), 0xc9b04a, x, y + 0.72, z, { shadow: false }); // its yellow head
      }
    }
  }

  // =====================================================================================================
  // WITHIN
  // =====================================================================================================

  // ---- the linings: coursed stone on the inner faces, both storeys ----
  const upTo = wallTop + rise - 0.06; // the front and back walls within rise to meet the roof's boards
  const inSpan = (yl, yh) => {
    if (yh <= wallTop) return [iz0, iz1];
    const w = Math.min(IN, (ridgeY - 0.16 - yh) / tanP);
    return w > 0.12 ? [Z - w, Z + w] : [Z, Z];
  };
  const lining = (face, at, a0, a1, y0, y1, extra = {}) => courses(inner, { face, at, a0, a1, y0, y1, h: 0.5, min: 0.6, max: 1.3, tones: IN_STONES, gap: 0.018, shadow: false, ...extra });
  lining('-z', iz1, ix0, ix1, floor0, ceil0, { skip: inDoorway });
  lining('+z', iz0, ix0, ix1, floor0, ceil0);
  lining('+x', ix0, iz0, iz1, floor0, ceil0);
  lining('-x', ix1, iz0, iz1, floor0, ceil0);
  lining('-z', iz1, ix0, ix1, floor1, upTo);
  lining('+z', iz0, ix0, ix1, floor1, upTo);
  lining('+x', ix0, iz0, iz1, floor1, ridgeY - 0.3, { span: inSpan });
  lining('-x', ix1, iz0, iz1, floor1, ridgeY - 0.3, { span: inSpan });
  // the joints' dark behind the linings (and the inner face of the gables' cores)
  const back = (x0, x1, y0, y1, z) => inn(B(x1 - x0, y1 - y0, 0.02), IN_MORTAR, (x0 + x1) / 2, (y0 + y1) / 2, z);
  back(ix0, door.x0, floor0, upTo, iz1 + 0.02); // the front's, round the doorway (the way in left open)
  back(door.x1, ix1, floor0, upTo, iz1 + 0.02);
  back(door.x0, door.x1, floor0 + DOOR_H, upTo, iz1 + 0.02);
  back(ix0, ix1, floor0, upTo, iz0 - 0.02); // the back's

  // ---- the hall's floor: flagstones, a joint apart ----
  inn(B(IN * 2, 0.1, IN * 2), IN_MORTAR, X, floor0 - 0.06, Z);
  {
    let z = iz0;
    while (z < iz1 - 0.05) {
      let d = 0.55 + rng() * 0.35;
      if (iz1 - (z + d) < 0.3) d = iz1 - z;
      let x = ix0;
      while (x < ix1 - 0.05) {
        let w = 0.5 + rng() * 0.45;
        if (ix1 - (x + w) < 0.3) w = ix1 - x;
        const under = x + w / 2 < st.x1 + SIDE && z + d / 2 < st.foot; // (under the stair and the nook: never seen)
        if (!under) inn(new THREE.PlaneGeometry(w - 0.025, d - 0.025), shade(rng, FLAGS[Math.floor(rng() * FLAGS.length)], 0.07), x + w / 2, floor0 - 0.004, z + d / 2, { rx: -Math.PI / 2 });
        x += w;
      }
      z += d;
    }
  }

  // ---- the warded circle, inlaid in the floor between the targets ----
  const CIRCLE = { x: X + 0.4, z: Z + 0.4, r: 1.35 };
  {
    const ring = (r, n, w, color) => {
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * Math.PI * 2;
        const len = (2 * Math.PI * r) / n + 0.01;
        inn(new THREE.PlaneGeometry(w, len), color, CIRCLE.x + Math.cos(a) * r, floor0 + 0.003, CIRCLE.z + Math.sin(a) * r, { rx: -Math.PI / 2, rz: -a });
      }
    };
    ring(CIRCLE.r, 28, 0.1, LIME);
    ring(CIRCLE.r - 0.3, 24, 0.06, LIME);
    // eight wards between the two rings, and a star of red at the middle
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = CIRCLE.r - 0.15;
      inn(new THREE.PlaneGeometry(0.06, 0.16), LIME, CIRCLE.x + Math.cos(a) * r, floor0 + 0.003, CIRCLE.z + Math.sin(a) * r, { rx: -Math.PI / 2, rz: -a });
      inn(new THREE.PlaneGeometry(0.14, 0.05), LIME, CIRCLE.x + Math.cos(a) * r, floor0 + 0.0035, CIRCLE.z + Math.sin(a) * r, { rx: -Math.PI / 2, rz: -a });
    }
    for (const turn of [0, Math.PI / 4]) inn(new THREE.PlaneGeometry(0.5, 0.5), OCHRE_RED, CIRCLE.x, floor0 + 0.003 + turn * 0.001, CIRCLE.z, { rx: -Math.PI / 2, rz: turn });
  }

  // ---- the upper floor: boards on joists, two great beams under them; open over the stairwell ----
  const upper = [
    { minX: st.x1, maxX: ix1, minZ: iz0, maxZ: iz1 }, // the study, everything east of the well
    { minX: ix0, maxX: st.x1, minZ: iz0, maxZ: st.head }, // the landing at the stair's head
    { minX: ix0, maxX: st.x1, minZ: st.foot, maxZ: iz1 }, // the corner beyond the well's foot
  ];
  for (const u of upper) {
    inn(B(u.maxX - u.minX, 0.1, u.maxZ - u.minZ), BOARDS[3], (u.minX + u.maxX) / 2, floor1 - 0.08, (u.minZ + u.maxZ) / 2); // the floor's body, seen from below between the joists
    // the boards (along z), seen from above
    for (let x = u.minX; x < u.maxX - 0.05; x += 0.3) {
      const w = Math.min(0.3, u.maxX - x);
      inn(new THREE.PlaneGeometry(w - 0.012, u.maxZ - u.minZ), shade(rng, BOARDS[Math.floor(rng() * 3)], 0.06), x + w / 2, floor1 - 0.002, (u.minZ + u.maxZ) / 2, { rx: -Math.PI / 2 });
    }
  }
  // the joists (along z, every 0.6), the great beams (along x) under them, the trimmer at the well's edge
  for (let x = ix0 + 0.35; x < ix1 - 0.2; x += 0.6) {
    const overWell = x < st.x1 + SIDE;
    const spans = overWell ? [[iz0, st.head], [st.foot, iz1]] : [[iz0, iz1]];
    for (const [z0, z1] of spans) inn(B(0.12, 0.13, z1 - z0), shade(rng, OAK_DARK, 0.05), x, ceil0 + 0.065, (z0 + z1) / 2);
  }
  for (const dz of [-1.8, 1.8]) {
    inn(B(ix1 - st.x1 - SIDE, 0.24, 0.3), OAK_DARK, (st.x1 + SIDE + ix1) / 2, ceil0 - 0.12, Z + dz);
    inn(B(0.3, 0.3, 0.42), IN_STONES[1], ix1 - 0.15, ceil0 - 0.39, Z + dz); // its corbel
  }
  inn(B(SIDE, 0.38, st.foot - st.head + 0.4), OAK_DARK, st.x1 + SIDE / 2, ceil0 + 0.03, Z); // the trimmer

  // ---- the stair: stone steps on solid stone, its open side walled, the nook under the landing walled up ----
  const STEPS = 18;
  for (let i = 0; i < STEPS; i++) {
    const zHi = st.foot - (run / STEPS) * i;
    const zLo = st.foot - (run / STEPS) * (i + 1);
    const top = floor0 + 0.1 + (STOREY / STEPS) * i; // (the walked line passes through each tread's middle)
    inn(B(STAIR_W, top - floor0 + 0.02, zHi - zLo + 0.005), shade(rng, IN_STONES[i % 4], 0.05), (st.x0 + st.x1) / 2, (top + floor0 - 0.02) / 2, (zLo + zHi) / 2);
  }
  {
    // the side: a stone wall from the floor to the parapet's line, 0.9 over the treads
    const pts = [];
    for (const x of [st.x1, st.x1 + SIDE]) pts.push([x, floor0, st.foot], [x, floor0, st.head], [x, floor0 + 1.0, st.foot], [x, floor1 + 0.9, st.head]);
    inner.add(mesh(hull(pts), IN_STONES[3], { shadow: false }));
    const len = Math.hypot(run, STOREY - 0.1);
    inn(B(SIDE + 0.08, 0.08, len), IN_STONES[2], st.x1 + SIDE / 2, (floor0 + 1.0 + floor1 + 0.9) / 2 + 0.04, Z, { rx: Math.atan2(STOREY - 0.1, run) });
    // the nook under the landing: walled up, a little door of old boards in its face
    inn(B(STAIR_W + SIDE, ceil0 - floor0, st.head - iz0), IN_STONES[0], (st.x0 + st.x1 + SIDE) / 2, (floor0 + ceil0) / 2, (iz0 + st.head) / 2);
    inn(B(0.04, 1.3, 0.8), OAK_DARK, st.x1 + SIDE + 0.02, floor0 + 0.65, (iz0 + st.head) / 2);
    for (const y of [0.3, 1.0]) inn(B(0.05, 0.05, 0.7), IRON, st.x1 + SIDE + 0.04, floor0 + y, (iz0 + st.head) / 2);
  }
  // the well's rail upstairs: rails, slats where the stone side is below the floor, posts up to the tie beam over it
  const railX = st.x1 + SIDE / 2;
  {
    const sideTop = (z) => rampAt(z) + 0.9; // the stone parapet's line
    const clearFrom = st.foot - ((STOREY - 0.12 - 0.9 - 0.1) / STOREY) * run; // where the parapet drops under the floor's rail
    inn(B(0.1, 0.09, st.foot - st.head + SIDE), OAK, railX, floor1 + 1.0, Z + SIDE / 2);
    inn(B(0.08, 0.07, st.foot - clearFrom), OAK, railX, floor1 + 0.12, (st.foot + clearFrom) / 2);
    for (let z = clearFrom + 0.15; z < st.foot - 0.05; z += 0.26) inn(B(0.05, 0.86, 0.05), OAK_PALE, railX, floor1 + 0.56, z);
    for (const z of [st.head + 0.06, Z - 1.2, Z + 1.2, st.foot + 0.1]) {
      const y0 = Math.max(floor1, sideTop(z));
      inn(B(0.13, ceil1 - y0, 0.13), OAK_DARK, railX, (y0 + ceil1) / 2, z);
    }
    // across the well's foot
    const fz = st.foot + 0.1;
    inn(B(STAIR_W + SIDE, 0.09, 0.1), OAK, (st.x0 + st.x1 + SIDE) / 2, floor1 + 1.0, fz);
    inn(B(STAIR_W + SIDE, 0.07, 0.08), OAK, (st.x0 + st.x1 + SIDE) / 2, floor1 + 0.12, fz);
    for (let x = st.x0 + 0.2; x < st.x1; x += 0.26) inn(B(0.05, 0.86, 0.05), OAK_PALE, x, floor1 + 0.56, fz);
  }

  // ---- the roof within: the boards under the slates, rafters, the tie beams and crown posts ----
  {
    const boardLen = IN / Math.cos(PITCH) + 0.02;
    for (const s of [-1, 1]) {
      const dz = s * (IN / 2);
      inn(B(IN * 2, 0.04, boardLen), BOARDS[1], X, roofAt(dz) - 0.06, Z + dz, { rx: s * PITCH });
      for (let x = ix0 + 0.3; x < ix1 - 0.2; x += 0.8) inn(B(0.1, 0.15, boardLen), OAK_DARK, x, roofAt(dz) - 0.16, Z + dz, { rx: s * PITCH });
      inn(B(IN * 2, 0.16, 0.2), OAK_DARK, X, wallTop + rise - 0.2, Z + s * (IN - 0.1)); // the wall plate
    }
    const collarY = ceil1 + 2.3;
    for (const x of [railX, X - 1.2, X + 1.4, X + 3.9]) {
      inn(B(0.24, 0.25, IN * 2), OAK_DARK, x, ceil1 + 0.125, Z); // the tie beam
      inn(B(0.18, collarY - ceil1 - 0.25, 0.18), OAK_DARK, x, (ceil1 + 0.25 + collarY) / 2, Z); // its crown post
    }
    inn(B(IN * 2, 0.16, 0.16), OAK_DARK, X, collarY + 0.08, Z); // the collar purlin
    const wCollar = (ridgeY - 0.25 - collarY - 0.16) / tanP;
    for (let x = ix0 + 0.3; x < ix1 - 0.2; x += 0.8) inn(B(0.09, 0.12, wCollar * 2), OAK_DARK, x, collarY + 0.22, Z); // the collars
  }

  // ---- the hearth: a hooded fireplace in the east wall, its breast rising through the study to the stack ----
  const hearth = { x0: X + 3.95, x1: ix1, z0: Z - 1.2, z1: Z + 1.2 }; // its foot, the hood over it
  const breast = { x0: X + 4.5, x1: ix1, z0: Z - 1.1, z1: Z + 1.1 };
  const fireAt = { x: X + 4.82, y: floor0 + 0.12, z: Z };
  {
    const openH = 1.15;
    const OH = 0.65; // half the opening
    const s = IN_STONES;
    inn(B(breast.x1 - breast.x0, openH, breast.z1 - (Z + OH)), s[0], (breast.x0 + breast.x1) / 2, floor0 + openH / 2, (Z + OH + breast.z1) / 2);
    inn(B(breast.x1 - breast.x0, openH, Z - OH - breast.z0), s[0], (breast.x0 + breast.x1) / 2, floor0 + openH / 2, (Z - OH + breast.z0) / 2);
    inn(B(breast.x1 - breast.x0, ceil1 - floor0 - openH, breast.z1 - breast.z0), s[2], (breast.x0 + breast.x1) / 2, (floor0 + openH + ceil1) / 2, Z);
    inn(B(breast.x1 - breast.x0 - 0.25, ridgeY - ceil1 - 1.2, 1.5), s[3], (breast.x0 + 0.25 + breast.x1) / 2, (ceil1 + ridgeY - 1.2) / 2, Z); // narrowing up the gable
    // the firebox: sooty within
    inn(new THREE.PlaneGeometry(OH * 2, openH), SOOT, ix1 - 0.15, floor0 + openH / 2, Z, { ry: -Math.PI / 2 });
    for (const sz of [-1, 1]) inn(new THREE.PlaneGeometry(ix1 - 0.15 - breast.x0, openH), 0x241f1e, (breast.x0 + ix1 - 0.15) / 2, floor0 + openH / 2, Z + sz * OH, { ry: sz > 0 ? Math.PI : 0 });
    inn(new THREE.PlaneGeometry(ix1 - 0.15 - breast.x0, OH * 2), SOOT, (breast.x0 + ix1 - 0.15) / 2, floor0 + openH - 0.002, Z, { rx: Math.PI / 2 });
    inn(new THREE.PlaneGeometry(ix1 - 0.15 - breast.x0, OH * 2), 0x2a2420, (breast.x0 + ix1 - 0.15) / 2, floor0 + 0.004, Z, { rx: -Math.PI / 2 });
    // the hood on its corbels, the mantel along its foot, the hearthstone before it
    const hp = [];
    for (const z of [hearth.z0, hearth.z1]) hp.push([hearth.x0 + 0.08, floor0 + 1.3, z], [breast.x0, floor0 + 1.3, z], [breast.x0, floor0 + 2.75, z * 0 + (z < Z ? breast.z0 : breast.z1)]);
    inner.add(mesh(hull(hp), s[1], { shadow: false }));
    inn(B(0.14, 0.2, hearth.z1 - hearth.z0 + 0.04), IN_STONES[2], hearth.x0 + 0.07, floor0 + 1.22, Z);
    for (const sz of [-1, 1]) inn(B(0.5, 0.18, 0.16), IN_STONES[0], hearth.x0 + 0.27, floor0 + 1.05, Z + sz * (hearth.z1 - Z - 0.08));
    inn(new THREE.PlaneGeometry(0.6, 2.4), 0x7a7066, breast.x0 - 0.3, floor0 + 0.003, Z, { rx: -Math.PI / 2 });
    // the logs in it
    for (const [dz, dy] of [[-0.12, 0.08], [0.14, 0.09], [0.0, 0.2]]) inn(C(0.07, 0.07, 0.95, 6), 0x3a2618, fireAt.x, floor0 + dy, Z + dz, { rx: Math.PI / 2, rz: dz * 0.8 });
  }

  // ---- her lectern (her post), every number from STATIONS.idonea, and a pricket candle at her left ----
  const L = STATIONS.idonea.lectern;
  const post = { x: X, y: floor0, z: iz0 + 1.25, facing: 0, room: 'house-hall' };
  {
    const frame = new THREE.Group(); // her own: origin at her feet, +z before her, +x at her LEFT
    frame.position.set(post.x, floor0, post.z);
    frame.rotation.y = post.facing;
    inner.add(frame);
    const runL = (L.far - L.near) / Math.cos(L.slope);
    const desk = new THREE.Group(); // y 0 the book's top, +z up the slope from its near edge
    desk.position.set(0, L.nearUp, L.near);
    desk.rotation.x = -L.slope;
    frame.add(desk);
    for (const s of [-1, 1]) desk.add(mesh(B(L.width / 2 - 0.03, 0.03, runL - 0.04), 0xe4dcc2, { x: s * (L.width / 4 - 0.005), y: -0.015, z: runL / 2, shadow: false }));
    // the board a little short of the far edge along the slope: tilted, its under side would else stand out past
    // the far edge FIGURES gives (bodies.node.mjs's desk is the slope's own slab, upright under the book)
    desk.add(mesh(B(L.width, 0.025, runL - 0.02), OAK, { y: -0.0425, z: (runL - 0.02) / 2, shadow: false }));
    desk.add(mesh(B(0.012, 0.004, 0.2), OCHRE_RED, { x: 0.02, y: -0.001, z: runL - 0.17, shadow: false })); // its ribbon, on the page
    const mid = (L.near + L.far) / 2;
    frame.add(mesh(C(0.04, 0.045, L.nearUp - 0.08, 7), OAK_DARK, { y: (L.nearUp - 0.06) / 2 + 0.01, z: mid, shadow: false })); // the stand
    frame.add(mesh(B(0.08, 0.06, L.far + 0.05 - L.clear - 0.01), OAK_DARK, { y: 0.03, z: (L.clear + L.far + 0.05) / 2, shadow: false })); // its foot, along…
    frame.add(mesh(B(0.38, 0.06, 0.08), OAK_DARK, { y: 0.03, z: mid, shadow: false })); // …and across
  }
  const pricket = { x: post.x + 0.62, z: post.z + 0.3 };
  const candles = []; // [x, y, z, height] for every flame
  {
    const p = pricket;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      inn(B(0.04, 0.04, 0.24), IRON, p.x + Math.sin(a) * 0.1, floor0 + 0.03, p.z + Math.cos(a) * 0.1, { ry: a });
    }
    inn(C(0.018, 0.022, 1.2, 5), IRON, p.x, floor0 + 0.6, p.z);
    inn(C(0.085, 0.06, 0.03, 8), IRON, p.x, floor0 + 1.2, p.z);
    inn(C(0.03, 0.032, 0.17, 6), WAX, p.x, floor0 + 1.3, p.z);
    candles.push([p.x, floor0 + 1.385, p.z, 0.08]);
  }

  // ---- the work table (the bench) against the front wall, east of the door ----
  const table = { x0: X + 1.4, x1: X + 3.8, z0: iz1 - 0.9, z1: iz1, top: floor0 + 0.88 };
  const bench = { x: (table.x0 + table.x1) / 2, y: floor0, z: table.z0 - 0.6, facing: 0, radius: 1.3, room: 'house-hall' };
  {
    const t = table;
    const xm = (t.x0 + t.x1) / 2;
    const zm = (t.z0 + t.z1) / 2;
    inn(B(t.x1 - t.x0, 0.07, t.z1 - t.z0), OAK, xm, t.top - 0.035, zm);
    for (const s of [-1, 1]) {
      inn(B(0.09, t.top - floor0 - 0.07, t.z1 - t.z0 - 0.2), OAK_DARK, xm + s * (xm - t.x0 - 0.25), (t.top - 0.07 + floor0) / 2, zm);
      inn(B(0.12, 0.08, t.z1 - t.z0 - 0.1), OAK_DARK, xm + s * (xm - t.x0 - 0.25), floor0 + 0.04, zm);
    }
    inn(B(t.x1 - t.x0 - 0.5, 0.07, 0.07), OAK_DARK, xm, floor0 + 0.3, zm);
    const y = t.top;
    // an alembic on its stand, jars, a mortar and pestle, an open book, a scroll, two candles
    inn(new THREE.IcosahedronGeometry(0.11, 1), 0x6f8a86, t.x0 + 0.45, y + 0.13, zm + 0.1);
    inn(C(0.025, 0.05, 0.22, 6), 0x6f8a86, t.x0 + 0.45, y + 0.3, zm + 0.1);
    inn(C(0.012, 0.012, 0.3, 4), 0x6f8a86, t.x0 + 0.58, y + 0.33, zm + 0.1, { rz: -1.0 });
    inn(C(0.07, 0.09, 0.05, 6), IRON, t.x0 + 0.45, y + 0.025, zm + 0.1);
    for (let i = 0; i < 4; i++) inn(C(0.05 + (i % 2) * 0.02, 0.055 + (i % 2) * 0.02, 0.14 + (i % 3) * 0.05, 6), JARS[i], t.x0 + 0.85 + i * 0.13, y + 0.08 + (i % 3) * 0.025, t.z1 - 0.2);
    inn(C(0.09, 0.07, 0.1, 7), 0x6e6a62, t.x0 + 1.4, y + 0.05, zm - 0.1);
    inn(C(0.018, 0.022, 0.2, 5), 0x8a8478, t.x0 + 1.43, y + 0.12, zm - 0.1, { rz: 0.5 });
    inn(B(0.36, 0.03, 0.26), 0xe4dcc2, t.x0 + 1.85, y + 0.015, zm - 0.12, { ry: 0.2 });
    inn(B(0.38, 0.02, 0.28), LEATHER(), t.x0 + 1.85, y + 0.005, zm - 0.12, { ry: 0.2 });
    inn(C(0.035, 0.035, 0.34, 6), 0xd9cba4, t.x0 + 1.2, y + 0.035, zm + 0.22, { rz: Math.PI / 2, ry: 0.4 });
    for (const [dx, h] of [[2.12, 0.16], [2.24, 0.11]]) {
      inn(C(0.045, 0.05, 0.03, 7), BRASS, t.x0 + dx, y + 0.015, t.z1 - 0.18);
      inn(C(0.022, 0.024, h, 6), WAX, t.x0 + dx, y + 0.03 + h / 2, t.z1 - 0.18);
      candles.push([t.x0 + dx, y + 0.03 + h, t.z1 - 0.18, 0.06]);
    }
  }
  // herbs hung to dry from the great beam over the table
  for (let i = 0; i < 6; i++) {
    const x = X + 1.0 + i * 0.55 + (rng() - 0.5) * 0.1;
    const z = Z + 1.8 + (rng() - 0.5) * 0.08;
    const drop = 0.25 + rng() * 0.15;
    inn(B(0.01, drop, 0.01), 0x8a7a5a, x, ceil0 - 0.24 - drop / 2, z);
    inn(new THREE.ConeGeometry(0.07, 0.28, 5), shade(rng, [0x6a7550, 0x7a7a4a, 0x5e6a4a][i % 3], 0.05), x, ceil0 - 0.24 - drop - 0.1, z, { rx: Math.PI });
  }

  // ---- shelves: a case against a wall, its shelves filled with books or with jars and pots ----
  function shelfCase({ x0, x1, z0, z1, face, y, h, rows, fill }) {
    const alongX = face === '+z' || face === '-z';
    const n = face === '+z' || face === '+x' ? 1 : -1; // the way its front looks
    const len = alongX ? x1 - x0 : z1 - z0;
    const depth = alongX ? z1 - z0 : x1 - x0;
    const backAt = alongX ? (n > 0 ? z0 : z1) : n > 0 ? x0 : x1; // its back, against the wall
    const P = (a, yy, d) => (alongX ? [x0 + a, yy, backAt + n * d] : [backAt + n * d, yy, z0 + a]);
    const put = (w, hh, dd, a, yy, d, color) => {
      const [px, py, pz] = P(a, yy, d);
      inn(alongX ? B(w, hh, dd) : B(dd, hh, w), color, px, py, pz);
    };
    // a book: its spine, its top and its sides are seen; its back and its foot never
    const seen = `${alongX ? (n > 0 ? 'pz' : 'nz') : n > 0 ? 'px' : 'nx'} py ${alongX ? 'px nx' : 'pz nz'}`;
    const book = (w, hh, dd, a, yy, d, color) => {
      const [px, py, pz] = P(a, yy, d);
      inn(alongX ? faced(w, hh, dd, seen) : faced(dd, hh, w, seen), color, px, py, pz);
    };
    put(len, h, 0.04, len / 2, y + h / 2, 0.02, OAK_DARK); // the back
    for (const a of [0.035, len - 0.035]) put(0.07, h, depth, a, y + h / 2, depth / 2, OAK); // the ends
    put(len, 0.05, depth + 0.02, len / 2, y + h - 0.025, depth / 2, OAK); // the top
    for (let r = 0; r < rows; r++) {
      const sy = y + 0.06 + (r * (h - 0.12)) / rows;
      const room = (h - 0.12) / rows - 0.06;
      put(len - 0.1, 0.035, depth - 0.02, len / 2, sy, depth / 2, OAK);
      let a = 0.09;
      while (a < len - 0.12) {
        if (fill === 'books' || (fill === 'mixed' && rng() < 0.45)) {
          // a run of books, now and then one lying flat or a gap
          const roll = rng();
          if (roll < 0.08) {
            a += 0.08 + rng() * 0.12;
            continue;
          }
          if (roll < 0.16 && a < len - 0.4) {
            const bh = 0.04 + rng() * 0.03;
            book(0.26, bh, depth * 0.7, a + 0.13, sy + 0.018 + bh / 2, depth * 0.55, BOOKS[Math.floor(rng() * BOOKS.length)]);
            a += 0.3;
            continue;
          }
          const bw = 0.045 + rng() * 0.05;
          const bh = Math.min(room, 0.22 + rng() * 0.16);
          book(bw, bh, depth * 0.72, a + bw / 2, sy + 0.018 + bh / 2, depth * 0.52, shade(rng, BOOKS[Math.floor(rng() * BOOKS.length)], 0.1));
          a += bw + 0.006;
        } else {
          // a jar, a pot or a bundle
          const r = 0.045 + rng() * 0.05;
          const jh = Math.min(room, 0.12 + rng() * 0.16);
          const [px, py, pz] = P(a + r, sy + 0.018 + jh / 2, depth * 0.5);
          inn(pot(r * 0.8, r, jh, 6), shade(rng, JARS[Math.floor(rng() * JARS.length)], 0.08), px, py, pz);
          a += r * 2 + 0.04 + rng() * 0.06;
        }
      }
    }
  }
  const shelvesBack = { minX: X - 3.3, maxX: X + 2.0, minZ: iz0, maxZ: iz0 + 0.45 };
  const shelvesEast = { minX: ix1 - 0.45, maxX: ix1, minZ: Z - 5.0, maxZ: Z - 2.0 };
  const chest = { minX: X + 2.1, maxX: X + 3.9, minZ: iz0, maxZ: iz0 + 0.8 };
  // the hall's: jars and pots and books, a low cupboard under the window behind her
  shelfCase({ x0: X - 3.3, x1: X - 1.0, z0: iz0, z1: iz0 + 0.45, face: '+z', y: floor0, h: 2.4, rows: 5, fill: 'mixed' });
  shelfCase({ x0: X + 1.0, x1: X + 2.0, z0: iz0, z1: iz0 + 0.45, face: '+z', y: floor0, h: 2.4, rows: 5, fill: 'mixed' });
  shelfCase({ x0: ix1 - 0.45, x1: ix1, z0: Z - 5.0, z1: Z - 2.0, face: '-x', y: floor0, h: 2.4, rows: 5, fill: 'mixed' });
  {
    inn(B(1.8, 0.85, 0.44), OAK_DARK, X, floor0 + 0.425, iz0 + 0.22);
    inn(B(1.86, 0.05, 0.48), OAK, X, floor0 + 0.875, iz0 + 0.24);
    for (const s of [-1, 1]) inn(B(0.8, 0.66, 0.02), OAK, X + s * 0.43, floor0 + 0.43, iz0 + 0.45);
    inn(C(0.07, 0.07, 0.05, 7), BRASS, X - 0.5, floor0 + 0.925, iz0 + 0.24); // a bowl on it…
    inn(new THREE.IcosahedronGeometry(0.09, 1), 0x9ab4b8, X + 0.55, floor0 + 0.99, iz0 + 0.24); // …and a crystal on its stand
    inn(C(0.05, 0.07, 0.06, 6), IRON, X + 0.55, floor0 + 0.93, iz0 + 0.24);
  }
  // the great chest, bound with iron
  {
    const c = chest;
    const xm = (c.minX + c.maxX) / 2;
    const zm = (c.minZ + c.maxZ) / 2;
    inn(B(c.maxX - c.minX - 0.06, 0.6, c.maxZ - c.minZ - 0.06), OAK_DARK, xm, floor0 + 0.32, zm);
    inn(B(c.maxX - c.minX, 0.16, c.maxZ - c.minZ), OAK, xm, floor0 + 0.7, zm);
    for (const dx of [-0.7, 0, 0.7]) inn(B(0.07, 0.8, c.maxZ - c.minZ + 0.02), IRON, xm + dx, floor0 + 0.4, zm);
    inn(B(0.12, 0.16, 0.04), IRON, xm, floor0 + 0.6, c.maxZ + 0.01);
  }

  // ---- the targets: a scorched oak post that rocks when it is struck, and a stone pillar with a painted ring ----
  // (r: what an art strikes; foot: what a man is stopped by — the girth of its socket or its plinth, so that no
  // foot of his goes into the stone at its foot)
  const oak = { x: X + 3.1, z: Z + 1.8, r: 0.2, top: 1.95, foot: 0.36, socket: 0.08 };
  const pillar = { x: X - 2.2, z: Z - 1.6, r: 0.32, top: 1.92, foot: 0.47 };
  const oakPivot = new THREE.Group(); // the glue rocks it (trainer.js's springs): outside every bakeDeep root
  oakPivot.name = 'house-oak-post';
  oakPivot.position.set(oak.x, floor0 + oak.socket, oak.z); // (it rocks in its socket)
  {
    const post = new THREE.Group();
    post.add(mesh(B(0.34, oak.top - oak.socket, 0.34), 0x2b2420, { y: (oak.top - oak.socket) / 2, shadow: false }));
    for (const [y, h, c] of [[0.5, 0.3, 0x1c1816], [1.1, 0.42, 0x231d1a], [1.62, 0.2, 0x3a2a1e]]) post.add(mesh(B(0.355, h, 0.355), c, { y, shadow: false, ry: (rng() - 0.5) * 0.1 }));
    post.add(mesh(B(0.37, 0.06, 0.37), IRON, { y: oak.top - 0.4, shadow: false })); // an iron band
    post.add(mesh(B(0.38, 0.12, 0.38), IRON, { y: 0.06, shadow: false })); // its shoe
    bakeDeep(post);
    oakPivot.add(post);
  }
  group.add(oakPivot);
  inn(B(0.5, oak.socket, 0.5), IN_STONES[2], oak.x, floor0 + oak.socket / 2, oak.z); // its socket stone (its corners inside `foot`)
  {
    const p = pillar;
    inn(C(0.42, 0.45, 0.18, 8), IN_STONES[1], p.x, floor0 + 0.09, p.z); // its plinth, eight-sided (inside `foot`)
    inn(C(p.r, p.r + 0.02, p.top - 0.32, 10), IN_STONES[0], p.x, floor0 + 0.18 + (p.top - 0.32) / 2, p.z);
    inn(B(0.74, 0.14, 0.74), IN_STONES[1], p.x, floor0 + p.top - 0.07, p.z);
    inn(C(p.r + 0.008, p.r + 0.008, 0.14, 10), OCHRE_RED, p.x, floor0 + 1.2, p.z); // the painted ring…
    for (const dy of [-0.11, 0.11]) inn(C(p.r + 0.006, p.r + 0.006, 0.05, 10), LIME, p.x, floor0 + 1.2 + dy, p.z); // …in its pale bands
  }

  // ---- the study: her shelves of books, the window seat, her desk and candle, the armillary sphere, her bed ----
  shelfCase({ x0: X - 3.3, x1: X - 1.0, z0: iz0, z1: iz0 + 0.45, face: '+z', y: floor1, h: 2.5, rows: 5, fill: 'books' });
  shelfCase({ x0: X + 1.0, x1: X + 2.0, z0: iz0, z1: iz0 + 0.45, face: '+z', y: floor1, h: 2.5, rows: 5, fill: 'books' });
  shelfCase({ x0: ix1 - 0.45, x1: ix1, z0: Z - 5.0, z1: Z - 2.0, face: '-x', y: floor1, h: 2.5, rows: 5, fill: 'books' });
  {
    // the window seat, under the window behind where she reads below
    inn(B(1.8, 0.42, 0.44), OAK_DARK, X, floor1 + 0.21, iz0 + 0.22);
    inn(B(1.8, 0.1, 0.42), 0x6e2a26, X, floor1 + 0.47, iz0 + 0.23);
    inn(B(0.5, 0.25, 0.12), 0x7a3a2a, X - 0.6, floor1 + 0.62, iz0 + 0.1, { rx: -0.2 });
    inn(B(0.28, 0.06, 0.2), BOOKS[1], X + 0.4, floor1 + 0.55, iz0 + 0.24, { ry: 0.3 });
  }
  {
    // her desk over the chest below, its stool pushed in under it, a candle and her work on it
    const c = chest;
    const xm = (c.minX + c.maxX) / 2;
    const top = floor1 + 0.78;
    inn(B(1.6, 0.05, 0.7), OAK, xm, top - 0.025, iz0 + 0.35);
    for (const dx of [-0.74, 0.74]) for (const dz of [0.06, 0.64]) inn(B(0.07, top - 0.05 - floor1, 0.07), OAK_DARK, xm + dx, (top - 0.05 + floor1) / 2, iz0 + dz);
    inn(B(0.62, 0.03, 0.44), OAK_PALE, xm - 0.15, top + 0.07, iz0 + 0.38, { rx: 0.25 }); // the writing slope
    inn(B(0.4, 0.01, 0.3), 0xe4dcc2, xm - 0.15, top + 0.095, iz0 + 0.39, { rx: 0.25 });
    inn(C(0.03, 0.035, 0.06, 6), 0x222226, xm + 0.4, top + 0.03, iz0 + 0.5); // ink
    inn(B(0.008, 0.008, 0.26), 0xf0ece0, xm + 0.42, top + 0.12, iz0 + 0.46, { rx: 0.7 }); // a quill
    for (let i = 0; i < 3; i++) inn(B(0.3, 0.06, 0.22), BOOKS[(i * 3) % BOOKS.length], xm + 0.55, top + 0.03 + i * 0.06, iz0 + 0.2, { ry: (rng() - 0.5) * 0.3 });
    inn(C(0.05, 0.055, 0.03, 7), BRASS, xm + 0.25, top + 0.015, iz0 + 0.15);
    inn(C(0.024, 0.026, 0.15, 6), WAX, xm + 0.25, top + 0.105, iz0 + 0.15);
    candles.push([xm + 0.25, top + 0.18, iz0 + 0.15, 0.07]);
    inn(C(0.17, 0.15, 0.05, 8), OAK, xm, floor1 + 0.44, iz0 + 0.42); // the stool, under it
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      inn(C(0.025, 0.03, 0.43, 5), OAK_DARK, xm + Math.sin(a) * 0.1, floor1 + 0.21, iz0 + 0.42 + Math.cos(a) * 0.1);
    }
  }
  {
    // the armillary sphere, on its stand over the pillar below
    const p = pillar;
    inn(C(0.26, 0.3, 0.08, 9), OAK_DARK, p.x, floor1 + 0.04, p.z);
    inn(C(0.045, 0.06, 0.95, 7), OAK, p.x, floor1 + 0.55, p.z);
    inn(C(0.14, 0.05, 0.1, 8), OAK, p.x, floor1 + 1.04, p.z);
    const cy = floor1 + 1.4;
    const rings = [
      [0.3, Math.PI / 2, 0, 0],
      [0.3, 0, 0, 0],
      [0.28, Math.PI / 2 + 0.41, 0.3, 0],
      [0.25, 0, Math.PI / 2, 0],
    ];
    for (const [r, rx, ry, rz] of rings) inn(new THREE.TorusGeometry(r, 0.013, 3, 18), BRASS, p.x, cy, p.z, { rx, ry, rz });
    inn(C(0.008, 0.008, 0.78, 4), BRASS, p.x, cy, p.z, { rz: 0.41 });
    inn(new THREE.IcosahedronGeometry(0.075, 1), 0x3d5c5a, p.x, cy, p.z);
    inn(C(0.022, 0.022, 0.32, 5), BRASS, p.x, cy - 0.3, p.z); // the post it rides on
  }
  // her bed against the front wall, over the work table below
  {
    const t = table;
    const xm = (t.x0 + t.x1) / 2;
    const zm = (t.z0 + t.z1) / 2;
    const bx0 = t.x0 + 0.15;
    const bx1 = t.x1 - 0.1;
    for (const x of [bx0, bx1]) for (const z of [t.z0 + 0.04, t.z1 - 0.04]) inn(B(0.08, x === bx1 ? 1.0 : 0.55, 0.08), OAK_DARK, x, floor1 + (x === bx1 ? 0.5 : 0.275), z);
    inn(B(bx1 - bx0, 0.12, t.z1 - t.z0 - 0.1), OAK_DARK, (bx0 + bx1) / 2, floor1 + 0.3, zm);
    inn(B(bx1 - bx0 - 0.1, 0.18, t.z1 - t.z0 - 0.16), 0xcdbf98, (bx0 + bx1) / 2, floor1 + 0.45, zm);
    inn(B(bx1 - bx0 - 0.5, 0.08, t.z1 - t.z0 - 0.08), 0x2f4848, (bx0 + bx1) / 2 - 0.2, floor1 + 0.55, zm); // the coverlet
    inn(B(0.12, 0.1, t.z1 - t.z0 - 0.06), 0x7a2c24, (bx0 + bx1) / 2 + 0.27, floor1 + 0.56, zm); // its band
    inn(C(0.1, 0.1, t.z1 - t.z0 - 0.24, 7), 0xe2d8bc, bx1 - 0.22, floor1 + 0.6, zm, { rx: Math.PI / 2 }); // the bolster
    inn(B(0.05, 0.6, t.z1 - t.z0 - 0.08), OAK, bx1 - 0.01, floor1 + 0.7, zm); // the head board
    void xm;
  }
  // a rug in the middle of the study
  inn(B(2.9, 0.008, 1.9), 0x2a3346, X + 0.6, floor1 + 0.004, Z - 1.0);
  inn(B(2.5, 0.008, 1.5), 0x6a2a26, X + 0.6, floor1 + 0.01, Z - 1.0);

  // =====================================================================================================
  // THE FLAMES AND THEIR HALOS (unlit: no light is added)
  // =====================================================================================================
  const flames = []; // { geo (world), base: [x, y, z] }
  const halos = []; // [x, y, z, size, color, opacity]
  const tongue = (x, y, z, r, h, turn = 0) => {
    const g = new THREE.ConeGeometry(r, h, 5).toNonIndexed();
    g.translate(0, h / 2, 0);
    g.rotateZ(turn);
    g.translate(x, y, z);
    const col = [];
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = Math.min(1, Math.max(0, (p.getY(i) - y) / h));
      const c = FLAME_CORE.clone().lerp(FLAME_TIP, k);
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    flames.push({ geo: g, base: [x, y, z] });
  };
  for (const [dz, h, r] of [[-0.22, 0.42, 0.09], [-0.05, 0.62, 0.12], [0.12, 0.5, 0.1], [0.28, 0.32, 0.07], [0.02, 0.3, 0.14]]) tongue(fireAt.x - 0.02, floor0 + 0.12, Z + dz, r, h, (rng() - 0.5) * 0.15);
  {
    // the embers under them
    const g = B(0.5, 0.05, 0.9).toNonIndexed();
    g.translate(fireAt.x, floor0 + 0.05, Z);
    const col = [];
    for (let i = 0; i < g.attributes.position.count; i++) col.push(EMBER.r, EMBER.g, EMBER.b);
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    flames.push({ geo: g, base: null });
  }
  halos.push([breast.x0 - 0.05, floor0 + 0.55, Z, 3.0, 0xff8a3a, 0.5]);
  for (const [x, y, z, h] of candles) {
    tongue(x, y, z, 0.016, h);
    halos.push([x, y + h * 0.5, z, 0.55, 0xffb060, 0.55]);
  }
  const flameGeo = mergeGeometries(
    flames.map((f) => {
      const g = f.geo;
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'color') g.deleteAttribute(k);
      return g;
    }),
    false,
  );
  // what each vertex of the merged flames hangs from, for the flicker: its flame's foot (or none: the embers)
  const flameBase = [];
  const flameOf = [];
  flames.forEach((f, i) => {
    for (let v = 0; v < f.geo.attributes.position.count; v++) {
      flameBase.push(f.base);
      flameOf.push(f.base ? i : -1);
    }
  });
  const flameRest = flameGeo.attributes.position.array.slice();
  const flameMesh = new THREE.Mesh(flameGeo, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  flameMesh.name = 'house-flames';
  // the halos: one cloud of points, each as wide on the screen as a thing its size would be at its distance
  const haloGeo = new THREE.BufferGeometry();
  const haloTint = new Float32Array(halos.length * 3);
  const haloRest = [];
  haloGeo.setAttribute('position', new THREE.Float32BufferAttribute(halos.flatMap((h) => [h[0], h[1], h[2]]), 3));
  haloGeo.setAttribute('size', new THREE.Float32BufferAttribute(halos.map((h) => h[3]), 1));
  halos.forEach((h, i) => {
    const c = new THREE.Color(h[4]).multiplyScalar(h[5]);
    haloRest.push(c);
    haloTint.set([c.r, c.g, c.b], i * 3);
  });
  haloGeo.setAttribute('tint', new THREE.BufferAttribute(haloTint, 3));
  const haloMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: softDotTexture() }, uScale: { value: 600 } },
    vertexShader: HALO_VERT,
    fragmentShader: HALO_FRAG,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const haloPoints = new THREE.Points(haloGeo, haloMat);
  haloPoints.name = 'house-halos';
  haloPoints.frustumCulled = false;
  const buf = new THREE.Vector2();
  haloPoints.onBeforeRender = (renderer, _scene, camera) => {
    haloMat.uniforms.uScale.value = renderer.getDrawingBufferSize(buf).y / (2 * Math.tan(((camera.fov ?? 50) * Math.PI) / 360));
  };
  const glow = new THREE.Group();
  glow.name = 'house-glow';
  glow.add(flameMesh, haloPoints);
  group.add(glow);

  // =====================================================================================================
  // BAKED: the shell into its few meshes (casting), the inside into its own, dressed for an inside
  // =====================================================================================================
  bakeDeep(shell);
  bakeDeep(inner);
  dress(inner, insideMaterial(0.35));
  dress(oakPivot, insideMaterial(0.35));

  // =====================================================================================================
  // THE FLOORS, THE COLLIDERS, THE EYE'S GUARD, THE ROOMS
  // =====================================================================================================
  // ---- what a man walks on (floors.js: the highest surface within a step of his feet) ----
  insides.slab({ minX: H.minX, maxX: H.maxX, minZ: H.minZ, maxZ: H.maxZ, y: floor0 }); // the hall, wall to wall (the doorway's sill with it)
  insides.slab({ minX: X - 1.3, maxX: X + 1.3, minZ: H.maxZ, maxZ: H.maxZ + STEP_D[0], y: floor0 }); // the top step
  const stepsFoot = Math.min(terrainHeight(X, stepsEnd), floor0) - 0.05;
  insides.ramp({ minX: X - 1.3, maxX: X + 1.3, minZ: H.maxZ + STEP_D[0], maxZ: stepsEnd, axis: 'z', y0: floor0, y1: stepsFoot }); // the steps, down to the land
  insides.ramp({ minX: st.x0, maxX: st.x1, minZ: st.head, maxZ: st.foot, axis: 'z', y0: floor1, y1: floor0 }); // the stair
  for (const u of upper) insides.slab({ ...u, y: floor1 });

  // ---- the colliders: the furnishing first, the walls last (pushed: the walls have the last word) ----
  const ground = (c, top) => ({ ...c, y0: floor0 - 1, y1: top }); // the hall's alone (an upstairs man passes over it)
  const own = [];
  const lecternBox = ground({ minX: post.x - L.width / 2, maxX: post.x + L.width / 2, minZ: post.z + L.clear, maxZ: post.z + L.far + 0.05 }, floor0 + L.nearUp + 0.12);
  own.push(lecternBox);
  own.push(ground({ x: pricket.x, z: pricket.z, r: 0.14 }, floor0 + 1.4));
  own.push(ground({ x: oak.x, z: oak.z, r: oak.foot }, floor0 + oak.top));
  own.push(ground({ minX: hearth.x0, maxX: hearth.x1, minZ: hearth.z0, maxZ: hearth.z1 }, ceil0)); // the hearth and its hood
  // one collider for each thing upstairs and its fellow below it (no heights: the same on both floors)
  own.push({ ...shelvesBack, name: 'the back shelves (the window seat and the shelves over them)' });
  own.push({ ...chest, name: 'the chest (her desk over it)' });
  own.push({ ...shelvesEast, name: 'the east shelves (and over them)' });
  own.push({ minX: breast.x0, maxX: breast.x1, minZ: breast.z0, maxZ: breast.z1, name: 'the chimney breast' });
  own.push({ minX: table.x0, maxX: table.x1, minZ: table.z0, maxZ: table.z1, name: 'the work table (her bed over it)' });
  own.push({ x: pillar.x, z: pillar.z, r: pillar.foot, name: 'the pillar (the armillary sphere over it)' });
  // the stair: its open side, a wall below and the well's rail above, run to the study's ceiling
  const stairSide = { minX: st.x1, maxX: st.x1 + SIDE, minZ: st.head, maxZ: st.foot, y0: floor0 - 1, y1: ceil1, name: 'the stair’s side and the well’s rail' };
  const nook = { minX: st.x0, maxX: st.x1 + SIDE, minZ: iz0, maxZ: st.head, y0: floor0 - 1, y1: ceil0 - 0.1, name: 'the nook under the landing' };
  const wellFoot = { minX: st.x0, maxX: st.x1 + SIDE, minZ: st.foot, maxZ: st.foot + SIDE, y0: floor1 - 0.1, y1: ceil1, name: 'the rail at the well’s foot' };
  own.push(stairSide, nook, wellFoot);
  // the wall over the door: upstairs, nobody walks out through the doorway's gap in plan
  const overDoor = { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, y0: floor1 - 0.1, y1: Infinity, name: 'the wall over the door' };
  own.push(overDoor);
  own.push({ ...herbBed, name: 'the herb bed' });
  const walls = [
    { minX: H.minX, maxX: door.x0, minZ: iz1, maxZ: H.maxZ, name: 'the front wall, west of the door' },
    { minX: door.x1, maxX: H.maxX, minZ: iz1, maxZ: H.maxZ, name: 'the front wall, east of the door' },
    { minX: H.minX, maxX: H.maxX, minZ: H.minZ, maxZ: iz0, name: 'the back wall' },
    { minX: H.minX, maxX: ix0, minZ: iz0, maxZ: iz1, name: 'the west wall' },
    { minX: ix1, maxX: H.maxX, minZ: iz0, maxZ: iz1, name: 'the east wall' },
    ...buttresses.map((b, i) => ({ ...b.box, name: `a buttress (${i + 1})` })),
  ];
  for (const c of [...own, ...walls]) colliders.push(c);

  // ---- the eye's guard: what it may not pass ----
  const roofBoxes = [];
  for (let k = 0; k < 3; k++) {
    const w = (HALF + EAVES) * (1 - k / 3);
    roofBoxes.push({ minX: H.minX - 0.1, maxX: H.maxX + 0.1, minY: wallTop + (k ? (ridgeY - wallTop) * (k / 3) : -0.3), maxY: wallTop + (ridgeY - wallTop) * ((k + 1) / 3) + 0.2, minZ: Z - w, maxZ: Z + w });
  }
  const sideBoxes = [];
  for (let k = 0; k < 6; k++) {
    const z1 = st.foot - (run * k) / 6;
    const z0 = st.foot - (run * (k + 1)) / 6;
    sideBoxes.push({ minX: st.x1, maxX: st.x1 + SIDE, minY: floor0 - 0.2, maxY: rampAt(z0) + 1.0, minZ: z0, maxZ: z1 });
  }
  const guard = [
    ...walls.slice(0, 5).map((w) => ({ minX: w.minX, maxX: w.maxX, minZ: w.minZ, maxZ: w.maxZ, minY: foot, maxY: wallTop })),
    { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, minY: floor0 + DOOR_H, maxY: wallTop }, // over the door
    { minX: H.minX - 0.15, maxX: H.maxX + 0.15, minZ: H.minZ - 0.15, maxZ: H.maxZ + 0.15, minY: foot - 2, maxY: floor0 }, // the plinth
    ...upper.map((u) => ({ ...u, minY: ceil0, maxY: floor1 })), // the upper floor (not over the well)
    ...roofBoxes,
    ...sideBoxes, // the stair's side, only as high as it is drawn (stepped up with it)
    { minX: st.x0, maxX: st.x1 + SIDE, minZ: iz0, maxZ: st.head, minY: floor0, maxY: ceil0 }, // the nook
    { minX: breast.x0, maxX: breast.x1, minZ: breast.z0, maxZ: breast.z1, minY: floor0, maxY: ridgeY }, // the chimney breast
    { minX: hearth.x0, maxX: breast.x0, minZ: hearth.z0, maxZ: hearth.z1, minY: floor0 + 1.15, maxY: floor0 + 2.75 }, // its hood
    ...buttresses.map((b) => ({ ...b.box, minY: foot, maxY: b.top })),
  ];
  insides.addBoxes(guard);

  // ---- the rooms: where the eye is kept, chosen by the height of his FEET; each with the room light's place ----
  const hall = insides.addRoom({
    id: 'house-hall',
    minX: ix0, maxX: ix1, minZ: iz0, maxZ: iz1,
    minY: floor0 - 1, maxY: floor1 - 1.8,
    ceilY: ceil0 - 0.25,
    dist: 3.0,
    light: { x: X + 1.3, y: ceil0 - 0.75, z: Z - 0.4, intensity: 12 },
  });
  const study = insides.addRoom({
    id: 'house-study',
    minX: ix0, maxX: ix1, minZ: iz0, maxZ: iz1,
    minY: floor1 - 1.8, maxY: ceil1,
    ceilY: ceil1 - 0.25,
    dist: 3.2,
    peace: 'Not among the books.',
    light: { x: X + 0.8, y: floor1 + 2.5, z: Z - 1.2, intensity: 8 },
  });

  // ---- the door: a pivot at its hinge, outside every bakeDeep root, its leaf baked onto itself ----
  const LW = door.x1 - door.x0 + 0.08; // (it laps the jambs and the lintel within: no daylight round it)
  const LH = door.h + 0.06;
  const pivot = new THREE.Group();
  pivot.name = 'house-door';
  pivot.position.set(door.x0 - 0.04, floor0, door.z0 - 0.075);
  // Its two faces apart: the face looking out drawn as the shell is, while it is shut (it is seen from the
  // path, deep in its doorway, and lit as the doorway is), and as an inside once it has swung in past half
  // way (it is then seen against the dark hall); the face looking in always as an inside. (Two materials
  // the game has compiled already: swapping between them compiles nothing.)
  const leafOut = new THREE.Group();
  const leafIn = new THREE.Group();
  {
    // boards edge to edge, every other a hair thinner (the seams show as steps): each a half thickness a side
    for (let i = 0; i < 6; i++) {
      const th = i % 2 ? 0.06 : 0.07;
      const c = shade(rng, 0x4e3524, 0.08);
      const x = (LW / 6) * (i + 0.5);
      leafOut.add(mesh(B(LW / 6, LH, th / 2), c, { x, y: LH / 2 + 0.01, z: th / 4 }));
      leafIn.add(mesh(B(LW / 6, LH, th / 2), c, { x, y: LH / 2 + 0.01, z: -th / 4, shadow: false }));
    }
    // without: iron straps with their studs, and a ring
    for (const y of [0.35, 1.15, 1.95]) {
      leafOut.add(mesh(B(LW - 0.12, 0.07, 0.02), IRON, { x: (LW - 0.12) / 2 + 0.02, y, z: 0.045 }));
      for (let x = 0.16; x < LW - 0.1; x += 0.24) leafOut.add(mesh(B(0.035, 0.035, 0.025), 0x45454a, { x, y, z: 0.06 }));
    }
    leafOut.add(mesh(new THREE.TorusGeometry(0.075, 0.016, 4, 10), IRON, { x: LW - 0.22, y: 1.05, z: 0.07 }));
    // a rim where it laps the jambs and the lintel, out to the wall's inner face: shut, it closes the gap the
    // hinge leaves between the leaf and the wall (else, from within, the day shows down the leaf's free edge)
    const RIM = 0.074 - 0.035; // (from the boards' face to a millimetre short of the wall's)
    for (const x of [0.02, LW - 0.02]) leafOut.add(mesh(B(0.04, LH, RIM), 0x4a3222, { x, y: LH / 2 + 0.01, z: 0.035 + RIM / 2 }));
    leafOut.add(mesh(B(LW, 0.06, RIM), 0x4a3222, { x: LW / 2, y: LH - 0.02, z: 0.035 + RIM / 2 }));
    // within: the ledges, the brace, a ring pull
    for (const y of [0.4, 1.9]) leafIn.add(mesh(B(LW - 0.1, 0.16, 0.035), 0x3e2a1c, { x: LW / 2, y, z: -0.052, shadow: false }));
    const brace = Math.hypot(LW - 0.3, 1.35);
    leafIn.add(mesh(B(0.14, brace, 0.03), 0x3e2a1c, { x: LW / 2, y: 1.15, z: -0.05, rz: Math.atan2(LW - 0.3, 1.35), shadow: false }));
    leafIn.add(mesh(new THREE.TorusGeometry(0.06, 0.012, 4, 10), IRON, { x: LW - 0.22, y: 1.05, z: -0.06, shadow: false })); // (open, it lies 3 mm off the wall)
    bakeDeep(leafOut);
    bakeDeep(leafIn);
    dress(leafIn, insideMaterial(0.35));
    pivot.add(leafOut, leafIn);
  }
  const leafPlain = leafOut.children[0].material; // (bakeDeep's own)
  const leafInside = insideMaterial(0.35);
  group.add(pivot);
  const OPEN = Math.PI; // a half turn: open, it lies flat against the wall within, west of the doorway
  const swing = createSwing({
    part: pivot,
    move: (k) => (pivot.rotation.y = k * OPEN), // inward: its free edge round toward −z, into the hall, then flat to the west
    seconds: 1.5,
    shutBox: { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, y0: floor0 - 1, y1: floor1 - 0.3 }, // (the hall's: under the wall over the door, overlapping it)
    passAt: 0.5,
    sweep: leafSweep({ doorway: { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1 }, hinge: { x: pivot.position.x, z: pivot.position.z }, width: LW, from: Math.PI / 2, to: Math.PI / 2 + OPEN }),
    floorY: floor0,
    sightBox: { minX: door.x0, maxX: door.x1, minY: floor0 - 0.2, maxY: floor0 + door.h, minZ: door.z0, maxZ: door.z1 },
    colliders,
    boxes: insides.boxes,
    sounds: {
      start: (dir, vol) => dir === 'open' && playOf('creak', vol),
      end: (dir, vol) => dir === 'close' && playOf('shut', vol),
    },
    riderBar: true,
  });

  // ---- what E finds: the door, one spot offered from both sides, on the hall's floor ----
  // Its middle stands on the wall's inner face, and it reaches past the leaf's sweep within with a hand to spare:
  // a close is refused while a man stands where the leaf sweeps (a half turn into the hall about a hinge beside
  // the doorway), so one who backs off to shut it behind him must still be offered it once he is clear. (Stood in
  // the doorway's middle at 1.6 the prompt was gone first, on every way back; from there it would want 2.7, and
  // that offers the door at the foot of the steps. From the inner face, 2.4 reaches 1.6 out past the doorway.)
  const spots = [
    {
      id: 'house-door',
      get label() {
        return swing.isOpen() ? 'shut the door' : 'open the door';
      },
      x: X,
      y: floor0,
      z: door.z0,
      radius: 2.4,
      raise: 2.5,
      off: false,
      refused: 'Step clear of the door first.', // (what to say when act() answers 'in-the-way')
      act: (man) => swing.toggle(man), // → true, or 'in-the-way' (nothing is ever shut on a man); with no man, the last he was told of
    },
  ];

  // ---- the targets (the glue gives them springs and its onStruck, as trainer.js does the pells) ----
  const targets = [
    { x: oak.x, y: floor0, z: oak.z, r: oak.r, top: oak.top, kind: 'post', pivot: oakPivot },
    { x: pillar.x, y: floor0, z: pillar.z, r: pillar.r, top: pillar.top, kind: 'pillar', pivot: null },
  ];

  const C0 = site.ceremony;
  const clearing = site.pieces[0];
  let t = 0;
  return {
    id: 'house',
    // what hangs low over a man walking under it (player.js `overheads`): the doorway's head
    overhead: [{ minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1, top: floor0 + DOOR_H }],
    group,
    post,
    bench,
    targets,
    ceremony: { x: C0.x, z: C0.z, facing: C0.facing, side: C0.side, free: C0.free },
    spots,
    rooms: { hall, study },
    swing,
    floors: { floor0, floor1, ceil0, ceil1, wallTop, ridgeY },
    door,
    stair: { ...st, side: SIDE, rampAt },
    colliders: { own, walls, stairSide, nook, wellFoot, overDoor, lectern: lecternBox, shut: swing.shutBox },
    glow,
    within: (x, z, y, pad = 0) => Math.abs(x - clearing.x) < clearing.hx + pad && Math.abs(z - clearing.z) < clearing.hz + pad,
    update(dt, player) {
      t += dt;
      swing.update(dt, player);
      const leafMat = swing.at < 0.5 ? leafPlain : leafInside;
      for (const o of leafOut.children) o.material = leafMat;
      const p = player?.pos ?? player;
      const far = p ? Math.hypot(p.x - X, p.z - Z) : 0;
      const near = far < NEAR;
      inner.visible = windowsIn.visible = glow.visible = oakPivot.visible = leafIn.visible = near;
      shell.visible = windowsOut.visible = pivot.visible = far < FAR;
      // the windows keep the hour: from within the sky's tint, from without dark glass by day and firelight by night
      paneInMat.color.copy(PANE_DAY).multiply(daylight.veil);
      paneOutMat.color.lerpColors(GLASS_DAY, GLASS_NIGHT, daylight.night);
      if (!near) return;
      // the flames lick (each its own rate), the halos breathe with them
      const pos = flameGeo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const b = flameBase[v];
        if (!b) continue;
        const i = flameOf[v];
        const k = 1 + 0.16 * Math.sin(t * (7.1 + i * 1.3) + i * 2.1) + 0.08 * Math.sin(t * (13.7 + i * 0.7));
        pos.array[v * 3 + 1] = b[1] + (flameRest[v * 3 + 1] - b[1]) * k;
        pos.array[v * 3] = flameRest[v * 3] + (flameRest[v * 3 + 1] - b[1]) * 0.05 * Math.sin(t * 5.3 + i);
      }
      pos.needsUpdate = true;
      const tint = haloGeo.attributes.tint;
      haloRest.forEach((c, i) => {
        const k = 0.86 + 0.1 * Math.sin(t * (6.3 + i)) + 0.05 * Math.sin(t * (11.9 + i * 0.5));
        tint.array[i * 3] = c.r * k;
        tint.array[i * 3 + 1] = c.g * k;
        tint.array[i * 3 + 2] = c.b * k;
      });
      tint.needsUpdate = true;
    },
  };
}

// leather for a book's cover (one shade: a function so it reads as a colour where it is used)
function LEATHER() {
  return 0x5e3422;
}

// the halos' points (peaks/kit.js's way): a soft dot as wide on the screen as `size` would be at its distance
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
varying vec3 vTint;
void main() {
  float a = texture2D(map, gl_PointCoord).a;
  gl_FragColor = vec4(vTint * a, 1.0);
}`;
