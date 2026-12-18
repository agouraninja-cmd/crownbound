import * as THREE from 'three';
import { makeRoots, createKit, makeHandle, CITY_KIT } from './citykit.js';
import {
  createSoup,
  joinSoups,
  writeLot,
  writeTerraceEnds,
  writeYardWall,
  writeArcade,
  writeWallRun,
  writeTower,
  writeGate,
  writePaving,
  writeLamp,
  writeSignBoard,
  writeSideWindows,
  paintPanes,
  PALETTE,
} from './faces.js';
import { nameShops, shopSigns } from './shopSigns.js';
import { createCrowd } from './crowd.js';
import { streetFolk } from './streetFolk.js';
import { bench, barrel, planter } from '../peaks/props.js';
import { oak, birch } from '../greenery.js';
import { withWind } from '../wind.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeBatch, bakeDeep, smoothstep, mat } from '../meshUtils.js';
import { clockHour, daylight } from '../daylight.js';
import { MARTIA, toWorld } from '../realm.js';
import { cityGapMap, roadX, NORTH_ROAD, CITY as CITY_RECT } from '../martiaLand.js';
import { surfaceHeight, grassTint } from '../terrain.js';
import { buildSmithy, buildSmithySteps } from './sites/smithy.js';
import { buildRestaurants, buildRestaurantsSteps } from './sites/restaurants.js';
import { buildBar, buildBarSteps } from './sites/bar.js';
import { buildSquare, gearStreetLayout } from './sites/square.js';
import { buildRacecourse, buildRacecourseSteps } from './sites/racecourse.js';
import { buildStrip, clockGables } from './sites/strip.js';
import { foldShells } from './roomkit.js';
import { dressSurface, townHeights } from './surfaces.js';
import { gardenPlants } from './garden.js';
import { createPuffs } from '../particles.js';
import { createLamplight, paintLamplight, lampLit, LAMPLIGHT } from './lamplight.js';

// THE CITY OF MARTIA, BUILT — LAZY: part of the one Martia chunk (src/martia/entry.js), never in the first load.
// Owner: CITY (laid empty by the wiring commit; raised by CITY-assemble, 2026-12-07, from PLAN's plan.js and
// FACES's faces.js).
//
//   buildMartia({ scene, plan, table = SITE_TABLE, clock }) → a Promise of THE HANDLE (citykit.js makeHandle)
//       scene   the one world's scene: the city's two groups are added to it here (root 'martia-map', turned;
//               live 'martia-live', unturned)
//       plan    PLAN (plan.js)
//       table   the sites to load (a bench hands its own, to prove that one which throws is left out). The city's
//               own fabric is raised whatever the table.
//       clock   OPTIONAL () => Date, the sky's (world.js → gate.js): the crowd's hour (RULINGS R8). Absent: noon.
//   Built in SLICES: in a page (where there is requestAnimationFrame) the work yields to the frame after about
//   SLICE_MS of it; in plain node it runs to the end at once. A slice is the steps from one yield to the next: at
//   most SLICE_MS of them and the one step that crosses it, so every STEP is kept short (RULINGS R48: a site's
//   build is stepped at its own yields, SITE_TABLE `steps`, its first piece on a slice of its own; the city's long
//   loops pause every few pieces). Where the pauses fall changes nothing that is built: every write, and every draw
//   of chance, in the same order.
//   stats() tells the work's ms, the longest slice, the longest step and every step over 6 ms, and the wall-clock
//   ms.
//   A build that THROWS part-way takes back what it had put in the scene (its two groups, the crowd) before the
//   Promise rejects, so gate.js's retry (RETRY_AFTER) never stacks a second half-built city on the first.
//
// WHAT IS RAISED (all static geometry under the ONE root, in MAP numbers; the root turned by TURN at the anchor):
//   · a FABRIC mesh a block: its lots' HEADS first, then their TAILS (faces.js writeLot; joinSoups), positioned at
//     the block's middle with its geometry local to it; geometry.userData.head = the head's vertex count (the
//     geometry is not indexed: a vertex count is what setDrawRange takes). Shadow-casting, shadowSide DoubleSide.
//     A block's fabric also holds its terraces' arcades (the Strip's covered walks), the coped yard walls that
//     close the gaps of its street sides, the pieces of the city wall, its towers and gates nearest it (the wall
//     "joined to the edge districts": its big stone in the HEAD, always drawn) and the street lamps nearest it.
//     The garden has a fabric of its own (its low wall). The bare side walls of houses that face Clock Square
//     (strip.js clockGables) wear windows (faces.js writeSideWindows, review finding 5-6): written with their
//     house, their frames in its block's fabric and their glass in its district's panes (no draw of their own).
//   · a PAVING mesh a district (streets, squares, the gates' passages; the garden's grass and paths): always
//     drawn while the root is, receive-only, polygonOffset(−1, −1).
//   · a PANES mesh a district: every window, the arcades' lanterns and the lamps' glass, unlit; repainted by each
//     pane's `lit` (faces.js paintPanes) when the night changes — only for the districts in view, at the next
//     LOD tick (the sky's slow beat reaches it through setNight).
//   · a DRESSING group a block (barrels, planters and benches from peaks/props.js by the house fronts, clear of
//     every crowd lane's band, every keep, apron, stall, lamp and sign; the read sign boards with their WORDS on
//     a canvas each): each piece baked alone (bakeDeep(…, { smallBelow: 0.3 }): one slice's step) and a block's
//     pieces then folded into a mesh or two, drawn within 90 (DRESS_IN / DRESS_OUT).
//   · THE GARDEN (SITES.garden): green ground and paths, a low coped wall with a gap at its door, a dozen trees
//     (greenery.js oak / birch, from the city kit's own stream) and benches.
//   ONE DEVIATION, said loudly: the brief puts the street lamps in the dressing (drawn within 90). Their glass is
//   in the district's panes (the night's one repaint, drawn to 190, so the city glitters from afar after dark), and
//   a lamp's post (≈ 30 triangles) is written into the TAIL of the nearest block (drawn within 110 ± 10): beyond
//   that a post is under a pixel wide, and the far meshes (heads only) are spared 211 of them.
//
//   · a FAR mesh a district of two blocks or more: the heads of all its blocks again (the kits map §5.3, "the big
//     faces again"), drawn INSTEAD of the blocks' own meshes while every block of the district is head-only — the
//     same faces, so the change cannot be seen; one call for a district where there were up to ten.
//   The fabric, far and paving meshes draw first of the opaque things (renderOrder −1; the sky is drawn after them
//   all, sky.js): the land under the paving and what stands beyond the walls then fail the depth test, not the shader.
//   · THE LAMPLIGHT after dark (review finding merge-1, RULINGS R43; lamplight.js): main's night is dark (sky.js:
//     the fill 0.08), and the streets lie in their houses' shadow, so the city's own lamps light them — as painted
//     light, no light added: a light map of the city, painted once as it is built from every lantern of the panes
//     (the street lamps', the arcades') and every lit ground-floor window, nothing inside a terrace, a dining
//     room's or the bar's lot or beyond the wall; read after dark by FABRIC, PAVING and every other Lambert material
//     of the city's (lampCity: a site's at its build and after each furnish, the dressing's folds on a lamp-lit
//     copy of meshUtils's shared BAKED, a district's within ~2 s; gate.js's gate leaves once the city stands),
//     and main's window glows (halos.js, Rich only)
//     before every lantern and lit pane: ONE Points draw ('martia-halos'). setNight tells it the night.
//
// THE LOD RULE (CITY's step, every LOD_TICK seconds while the city is drawn): a block within FULL_IN draws its
// whole fabric and keeps it to FULL_OUT (110 ± 10); a farther one only its head; a district all of whose blocks
// are head-only draws its far mesh instead; dressing within 90 (± 5); the garden's trees within 150 (± 5) of the
// garden; the root (and with it the panes, the paving and the rest) and `live` are shown by makeHandle while his
// gap to the CITY rect is under SHOW_WITHIN (190). RULINGS R37: a district's small things under `live` (a figure,
// a tool, a lantern, a board; the crowd aside) cast their shadows only within 40 (± 4) of him; a figure's tools
// are drawn within 40 (± 4) of him and a board's words within 63 (± 3) (camera layer 0, never `visible`); each
// site's room shells and plain stone are folded into ONE draw as the site is built (roomkit.js foldShells); and
// while the whole city is far, the rooms' insides are not drawn.
//
// COLLIDERS (the city kit's, appended to world.colliders by gate.js after the Foregate's): ONE turned rect a
// terrace; a circle a tower; NONE for the wall's runs (gate.js's ring); a yard wall's rect; at each arcade a LINTEL
// over the whole covered walk { y0: 2.2, y1: 6 } (a man walks under it, a rider does not: RULINGS R9d, R26), its
// front's piers and its end walls' jambs; a trunk's circle, the garden's wall and benches; the dressing a man would
// bump (barrels, benches, planters) and the sign boards; a lamp's post in a street or square she may be ridden
// in (a circle of LAMP_R: RULINGS R34), none in a lane. The gates are open.
// SIGHT BOXES: one a terrace (top: terrace.top), one a wall run (top: WALL.height), one a tower (to its merlons:
// R34), one over each arcade's ceiling and one over each gate's arch. A street lamp is two boxes for the EYE alone,
// its post and its head (LAMP_EYE: the camera never stands in a lantern, finding 5-11), asked by the handle's sight
// of every line that runs across, never of a line straight up (Flight's sky: a lantern is no roof): lampSight.
//
// THE CROWD (RULINGS R8, R29): crowd.js createCrowd({ parent: live, lanes, seed, max: 150 }) — never when quiet
// (the glue's own rule, quietByAddress below), and dropped when it answers `object: null`; made in steps with
// the city's own pause (R34); stepped every frame the city is drawn with him = { x, z, speed, r } (r = RIDER_R
// while he rides — the handle's update hands on main.js's { riding }: R33, R34), the sky's hour and on = his gap
// to the CITY rect < CROWD_ON.
//
// The handle's colliders are NOT put into the world here: gate.js appends them to world.colliders, after the
// Foregate's (so no villager plans a way round them). The wall's own ring of colliders is gate.js's too.

// The six sites: the id a district reads it by (city.sites.<id>), the rects of the plan that are its ground
// (plan.SITES keys — it is furnished within 40 of the nearest of them and stepped within 80), and its builder.
// (RULINGS R24: the strip's ground runs on up North Avenue — STRIP stands the North Gate's guards there.)
// `steps`, where a site has it, is the same builder as a generator that yields between the pieces of its build
// (RULINGS R48: a site's build was one step of 8 to 32 ms, the city's longest slice): the city pauses at each
// yield, so a frame may be drawn between them. It writes what `build` writes, in the same order. A table without
// it (a bench's own) is built by `build`, in one step.
export const SITE_TABLE = [
  { id: 'smithy', ground: ['smithy'], build: buildSmithy, steps: buildSmithySteps },
  { id: 'restaurants', ground: ['r1', 'r2', 'r3', 'r4'], build: buildRestaurants, steps: buildRestaurantsSteps },
  { id: 'bar', ground: ['bar'], build: buildBar, steps: buildBarSteps },
  { id: 'square', ground: ['artificersSquare'], build: buildSquare },
  { id: 'racecourse', ground: ['racecourse'], build: buildRacecourse, steps: buildRacecourseSteps },
  { id: 'strip', ground: ['gateSquare', 'strip', 'clockSquare', 'northAvenue'], build: buildStrip },
];

// ------------------------------------------------------------------------------------------------- the numbers
const SLICE_MS = 3; // a slice ends once this much work is done (each step after it is small: a slice stays near 8 ms)
// … or once this much is, before a site's build: its first piece (a room, 4–7 ms in a page) begins a slice of its own
const FRESH_MS = 0.5;
const LOD_TICK = 0.25; // seconds between LOD passes
const FULL_IN = 100; // a block's whole fabric is drawn once he is this near its rect…
const FULL_OUT = 120; // …and kept until he is this far
// THE WHOLE CITY AS THREE DRAWS (the integration, 2026-12-14): while every block is drawn head-only (he is at
// least FULL_IN from every one, so outside the walls), the far draw, the paving and the panes are each drawn as
// ONE mesh of the whole city instead of a slice a district: from the road 180 off the districts' 26 calls were a
// view's 127 against DESIGN §8's 120. The whole-city geometries are the districts' own buffers (cityWide).
// RULINGS R37 (b), the district join: the paving and the panes are their whole-city meshes NEAR as well (a draw
// each where a view drew up to 18 slices; +≤ 17k triangles, 9.3k paving and 7.9k panes, the whole city's).
const WIDE_O = { x: 0, z: -167 }; // the frame of the whole-city geometries: the CITY rect's middle (map)
const DRESS_IN = 85; // dressing shown within this…
const DRESS_OUT = 95; // …hidden beyond this (90 ± 5)
const TREES_IN = 145; // the garden's trees are drawn within this of the garden's rect…
const TREES_OUT = 155; // …and kept to this (beyond it they stand behind roofs and walls, or are a few pixels)
const CROWD_ON = 40; // RULINGS R29: the crowd is on while his gap to the CITY rect is under this
// RULINGS R37 (c): a SMALL thing of the districts' (under `live`, the crowd aside: a figure, a tool, a lantern, a
// board; its bounding sphere under SMALL_R) casts its shadow only within SHADE_IN of him, and stops beyond
// SHADE_OUT; a thing that never cast is never made to
const SHADE_IN = 36;
const SHADE_OUT = 44;
const SMALL_R = 3;
// RULINGS R37 (a): what is worth drawing only near him — a townsfolk figure's tools (the plain meshes it holds: a
// hammer, tongs, a halberd, a tray) within TOOLS_IN of him (TOOLS_OUT to hide them again), and a board's words (a
// canvas on a plane: the contest's notice board, the race's times board, the city's read boards) within BOARD_IN /
// BOARD_OUT (the board itself stays). Beyond, a hammer is a pixel and the words cannot be read. Hidden through
// camera layer 0, never `visible`, which is the district's own to turn (townfolk.js shows and hides a figure's
// tools by it)
const TOOLS_IN = 36;
const TOOLS_OUT = 44;
const BOARD_IN = 60;
const BOARD_OUT = 66;
const CROWD_MAX = 150;
const RIDER_R = 1.6; // RULINGS R33: the crowd's room for a mounted man, beyond his own point
const LAMP_R = 0.2; // RULINGS R34: a lamp post's collider in a ride way (plan.js's flood counts a lamp solid at 0.2)
export const LAMP_EYE = { post: 0.08, half: 0.3, head: 2.95, top: 4.1 }; // a lamp's two boxes for the eye (5-11): its apex 3.78, + 0.3
const LAMP_BOXES = [[LAMP_EYE.post, 0, LAMP_EYE.head], [LAMP_EYE.half, LAMP_EYE.head, LAMP_EYE.top]]; // [half-width, base, top]
// the city's own streams of chance (city kit rng seeds: never drawn from elsewhere)
const SEED_DRESS = 0x64726573; // 'dres'
const SEED_GARDEN = 0x67617264; // 'gard'
const SEED_CROWD = 0x63726f77; // 'crow' — handed to the crowd as its own seed
const SEED_YARD = 0x79617264; // 'yard'
const SEED_TRACK = 0x74726b6e; // 'trkn' — the North Gate's track (RULINGS R38, LOOK)
const ARCADE_BAY = 3.5; // an arcade bay's length, about
const DRESS_OUT_FRONT = 0.7; // how far out from a house front a piece of dressing stands (its middle)

const FABRIC = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, shadowSide: THREE.DoubleSide });
const PAVING = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
// The panes are pulled toward the eye by a CONSTANT offset only (units: whole steps of the depth buffer, which grow
// with the distance as its precision falls), never by the slope (factor): a pane is parallel to its wall, 0.03 out,
// so the slope term only ever fought the glazing bars 0.015–0.02 in front of it, and from about 10 m it drew the
// glass over them — partly, so a six-paned window showed a lone upright and a lone bar: a cross at night (RULINGS
// R35; the integration, 2026-12-15, seen in city-night-2). With units alone a bar wins wherever it is a pixel wide.
const PANES = new THREE.MeshBasicMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -2 });

dressSurface(FABRIC);
dressSurface(PAVING, 'street');
dressSurface(PANES, 'glass');

// THE LAMPLIGHT ON WHAT STANDS IN THE STREETS (review finding merge-1, RULINGS R43). FABRIC and PAVING read the lamp
// map (lamplight.js lampLit); so does every other Lambert material of the city's own — a site's (a stall, a stage, a
// shell), a district's, a board's — so a stall or a crate by a lamp catches its light instead of standing black in
// it. Never one the rest of the world shares: meshUtils's BAKED (every baked prop's: the village's too) is swapped,
// on the city's own meshes only, for ONE lamp-lit copy of it (CITY_BAKED: no more draws, the folds keep theirs); a
// mat() piece not yet baked (userData.shared) is left as it is (bake() folds by that material); a figure (skinned),
// an instanced or a batched mesh is left (its map point is not its vertex's own).
const SHARED_BAKED = (() => {
  // (BAKED is meshUtils's own and not exported: one tiny piece baked shows which it is)
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), mat(0xffffff)));
  bakeDeep(g);
  const m = g.children[0];
  m?.geometry.dispose();
  return m?.material ?? null;
})();
const CITY_BAKED = SHARED_BAKED ? lampLit(dressSurface(SHARED_BAKED.clone())) : null;
// every Lambert mesh under `group` made to read the lamp map (a second time does nothing); how many were changed
export function lampCity(group) {
  let changed = 0;
  group.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || o.isBatchedMesh) return;
    const m = o.material;
    if (!m || Array.isArray(m) || !m.isMeshLambertMaterial || m.userData.lampLit) return;
    if (m === SHARED_BAKED) {
      o.material = CITY_BAKED;
      changed++;
    } else if (!m.userData.shared) {
      // Apply after folding to avoid separating the architectural batches.
      if (o.name === 'racecourse-ground') dressSurface(m, 'street');
      else if (m.name === 'room-shell' || m.name === 'racecourse-shell' ||
        ['martia-strip-clock', 'martia-strip-built', 'martia-square-built'].includes(o.name)) dressSurface(m);
      else if (m.name.startsWith('room-') || m.name.endsWith('-insides')) dressSurface(m, 'inside');
      lampLit(m);
      changed++;
    }
  });
  return changed;
}

// faces.js rectFrame's twin (u along a front from its left end, w out of it): a (u, w) of a rect's `face` → the map
const AXES = { s: [1, 0, 0, 1], n: [-1, 0, 0, -1], e: [0, -1, 1, 0], w: [0, 1, -1, 0] }; // ux, uz, wx, wz
const ORIGIN = { s: (r) => [r.x0, r.z1], n: (r) => [r.x1, r.z0], e: (r) => [r.x1, r.z1], w: (r) => [r.x0, r.z0] };
const FACING = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }; // faces.js FACING: forward = (sin f, cos f)
// RULINGS R38 (LOOK, 2026-12-15): THE ARTIFICERS' SQUARE'S NAME BOARD stood on Gear Street's middle line, at the
// square's mouth (plan.js makeSigns: map −49.8, −179, facing east), where a walk down the street's middle stopped on
// it. It is drawn at the street's SOUTH side instead, facing north into the street, its back 0.75 off the blank side
// wall of the workshop there, clear of the street's two crowd lanes (their bands end 1.6 off each wall) and of
// every lamp. plan.js keeps its old record (not this file's); the board, its words and its collider are drawn here.
export const SIGN_AT = { 'sign-artificers': { mx: -46.6, mz: -174.75, face: 'n' } };
const placedSign = (s) => (SIGN_AT[s.id] ? { ...s, ...SIGN_AT[s.id] } : s);

// RULINGS R36–R38 (LOOK, 2026-12-15): THE NORTH GATE'S TRACK. Out of the North Gate the road to Highstrand is a
// journey (the north-road spot); what he sees beyond the gate's sill is a laid track of trodden earth that follows
// the vale's own line north (terrain.js valeX: the road north's line, here written again from martiaLand.js roadX)
// over the drawn ground, and fades into the meadow. It is part of the north district's PAVING (one more strip in
// that soup: no draw of its own, no collider, no light), written in MAP numbers like the rest; each vertex stands
// TRACK_LIFT over terrain.js surfaceHeight, the drawn facet (within the North Gate's way, where he walks, that is
// terrainHeight to the centimetre; out beyond it terrainHeight runs up to 0.2 under or over the coarse facets, and a
// strip laid on it would sink or float). Its colors are the land's lane colors, frayed, and toward its far end and
// its two verges they turn into the meadow's own (terrain.js grassTint), so it ends without an edge. Its chance is
// its own stream (SEED_TRACK). It reads no dirtAmount and adds nothing to flora's keepClear: nothing grows on its
// ground (realm.js cityClears weeds within 8 of the wall; no tree, boulder or tuft of the world stands within 2 of
// its band beyond that — scripts/bench/martia-look.node.mjs proves it), so nothing is weeded.
const TRACK_FROM = 1.2; // its first section, out from the wall's middle line (the gate's passage paving ends there)
const TRACK_TO = 66; // its last, where it has gone into the grass
const TRACK_STEP = 1.5; // a section every this along it
const TRACK_LIFT = 0.03; // over the drawn ground (the paving's own lift; PAVING's polygon offset keeps it on top)
const TRACK_DIRT = [0x8c7253, 0x7d6549, 0x6e5940]; // terrain.js DIRT … DIRT_DARK
const TRACK_DUST = 0xa8916c; // terrain.js DUST: its trodden middle
// the vale's line north of the gate: x on the map, n along the map's z from the gate (< 0 north of it)
const valeLine = (n, gateX) => gateX + roadX(n) - roadX(0) + NORTH_ROAD.x * smoothstep(-n, 0, 4);
export function trackBand(gate) {
  // where the track lies: [{ x, z, half }] its middle and half-width a section (for the benches)
  const out = [];
  for (let d = TRACK_FROM; d <= TRACK_TO + 1e-6; d += TRACK_STEP) out.push({ x: valeLine(-d, gate.x), z: gate.z - d, half: trackHalf(d) + 0.7 });
  return out;
}
function trackHalf(d) {
  return 2.4 - 0.8 * smoothstep(d, 2, 16); // 4.8 wide at the sill, 3.2 out in the vale
}
function writeNorthTrack(soup, rng, gate) {
  const grass = new THREE.Color();
  const dirt = new THREE.Color();
  const sections = [];
  for (let d = TRACK_FROM; d <= TRACK_TO + 1e-6; d += TRACK_STEP) {
    const n = -d;
    const cx = valeLine(n, gate.x);
    // across: due east on the map. (Square to the line it folded: the line steps 2 east over its first 4, so
    // sections square to it crossed their neighbors at the verges; parallel sections never cross, and the band is
    // at most a fifth narrower where the line runs aslant.)
    const ax = 1;
    const az = 0;
    const h = trackHalf(d);
    const fray = () => (rng() - 0.5) * 0.36;
    // six points across: the west verge's outer edge, its edge, the middle's two sides, the east edge, its verge
    const offs = [-h - 0.7 + fray(), -h + fray(), -0.35 * h + fray() * 0.5, 0.35 * h + fray() * 0.5, h + fray(), h + 0.7 + fray()];
    sections.push(
      offs.map((o) => {
        const mx = cx + ax * o;
        const mz = gate.z - d + az * o;
        const w = toWorld(mx, mz);
        return [mx, surfaceHeight(w.x, w.z) + TRACK_LIFT, mz];
      }),
    );
  }
  for (let i = 0; i < sections.length - 1; i++) {
    const a = sections[i];
    const b = sections[i + 1];
    const d = TRACK_FROM + (i + 0.5) * TRACK_STEP;
    const into = smoothstep(d, 30, TRACK_TO - 2); // how far it has gone into the grass, toward its end
    for (let k = 0; k < 5; k++) {
      // the band's color: the verges mostly grass, the middle trodden pale, the rest earth of a grit or two
      const verge = k === 0 || k === 4;
      const middle = k === 2;
      // (wound to face up in the world: the city's frame turns the map, it does not mirror it — the bench counts them)
      for (const tri of [[a[k], b[k + 1], b[k]], [a[k], a[k + 1], b[k + 1]]]) {
        const tx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
        const tz = (tri[0][2] + tri[1][2] + tri[2][2]) / 3;
        const w = toWorld(tx, tz);
        grassTint(w.x, w.z, grass);
        dirt.setHex(TRACK_DIRT[Math.floor(rng() * TRACK_DIRT.length)]);
        if (middle) dirt.lerp(grass.clone().setHex(TRACK_DUST), 0.45 * (1 - into));
        const green = verge ? 0.62 + rng() * 0.3 : (middle ? 0.05 : 0.12) + rng() * 0.14;
        dirt.lerp(grass, Math.min(1, green + into * (1 - green)));
        // (soups take sRGB hex; the face's tone wobbles a little, as the land's own facets do)
        soup.tri(tri[0], tri[1], tri[2], dirt.getHex(), 0.96 + rng() * 0.08);
      }
    }
  }
  return (sections.length - 1) * 10; // triangles
}

function frameOf(rect, face) {
  const [ux, uz, wx, wz] = AXES[face];
  const [ox, oz] = ORIGIN[face](rect);
  return (u, w) => [ox + u * ux + w * wx, oz + u * uz + w * wz];
}
// a box (u0…u1 × w0…w1) of a frame as a map rect
function boxOf(F, u0, u1, w0, w1) {
  const [ax, az] = F(u0, w0);
  const [bx, bz] = F(u1, w1);
  return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz) };
}
const rectDist = (r, x, z) => Math.hypot(Math.max(r.x0 - x, 0, x - r.x1), Math.max(r.z0 - z, 0, z - r.z1));
const inRect = (r, x, z, pad = 0) => x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad;
// the pieces of rect `r` that no rect of `holes` covers (cut on the holes' edges; each piece whole in or out)
function clearOf(r, holes) {
  const cuts = (lo, hi, a, b) => [...new Set([lo, hi, ...holes.flatMap((h) => [h[a], h[b]]).filter((v) => v > lo && v < hi)])].sort((p, q) => p - q);
  const xs = cuts(r.x0, r.x1, 'x0', 'x1');
  const zs = cuts(r.z0, r.z1, 'z0', 'z1');
  const out = [];
  for (let i = 0; i + 1 < xs.length; i++) {
    for (let j = 0; j + 1 < zs.length; j++) {
      const q = { x0: xs[i], x1: xs[i + 1], z0: zs[j], z1: zs[j + 1] };
      if (!holes.some((h) => inRect(h, (q.x0 + q.x1) / 2, (q.z0 + q.z1) / 2))) out.push(q);
    }
  }
  return out;
}
const overlaps = (a, b, pad = 0) => a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.z0 < b.z1 + pad && a.z1 > b.z0 - pad;
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

// RULINGS R8: the glue's own rule, written again here because city.js has no `quiet` handed to it — its twin is
// src/martia/martia.js quietByAddress: the address has ?smoke= and martia is not 'live'; false with no location.
function quietByAddress() {
  try {
    if (typeof location === 'undefined') return false;
    const q = new URLSearchParams(location.search);
    return q.has('smoke') && q.get('martia') !== 'live';
  } catch {
    return false;
  }
}

// a lane's band as a map rect (lanes run square to the map: plan.js)
const bandOf = (l, pad = 0) => ({ x0: Math.min(l.ax, l.bx) - l.half - pad, x1: Math.max(l.ax, l.bx) + l.half + pad, z0: Math.min(l.az, l.bz) - l.half - pad, z1: Math.max(l.az, l.bz) + l.half + pad });

// THE WORDS of a read board (plan.SIGNS[i].text): drawn on a canvas, one small plane laid 0.012 out on the board's
// face (campus signs.js's way, its own code: that file brings the university's catalogue). Lambert, so the words
// darken with the board at dusk. Null where there is no document (plain node without a stand-in).
function signWords(text, board) {
  if (typeof document === 'undefined') return null;
  const W = 512;
  const H = Math.round((W * board.h) / board.w);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext?.('2d');
  if (!ctx) return null;
  // a sentence a line where there are two; else the words, wrapped to the board
  const lines = text.includes('. ') ? text.split(/(?<=\.)\s+/) : [text];
  const draw = () => {
    ctx.fillStyle = '#e4dcc6';
    ctx.fillRect(0, 0, W, H);
    const start = lines.length > 1 ? 58 : 84;
    const font = (px) => `${px}px 'IM Fell English', Georgia, serif`;
    ctx.font = font(start);
    // the words' width grows with the size: measured ONCE at the start size, then cut in steps of 4 until they fit
    // 0.9 of the board, never under 24 (a loop of measures here was a build step of 10 ms in a software canvas)
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width || 0));
    let size = start;
    while (size > 24 && (widest * size) / start > W * 0.9) size -= 4;
    ctx.font = font(size);
    ctx.fillStyle = '#2b2118';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const step = size * 1.15;
    const top = H / 2 - ((lines.length - 1) * step) / 2;
    lines.forEach((l, i) => ctx.fillText(l, W / 2, top + i * step));
  };
  draw();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  // the game's face may still be on its way: written again once the page's fonts are in
  document.fonts?.ready?.then?.(() => {
    draw();
    map.needsUpdate = true;
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(board.w * 0.96, board.h * 0.92), new THREE.MeshLambertMaterial({ map }));
  const f = board.facingMap;
  m.position.set(board.mx + Math.sin(f) * 0.012, board.my, board.mz + Math.cos(f) * 0.012);
  m.rotation.y = f;
  m.receiveShadow = true;
  m.name = 'martia-sign-words';
  return m;
}

export async function buildMartia(args) {
  const undo = []; // what the build has put in the scene so far, taken out again (last first) if it throws
  try {
    return await raiseMartia(args, undo);
  } catch (e) {
    for (const takeBack of undo.reverse()) {
      try {
        takeBack();
      } catch {
        /* (already gone) */
      }
    }
    throw e;
  }
}

async function raiseMartia({ scene, plan, table = SITE_TABLE, clock = null }, undo) {
  const begun = now();
  const yields = typeof requestAnimationFrame === 'function';
  let sliceAt = now();
  let work = 0;
  let longest = 0;
  let stepAt = now();
  const slowSteps = []; // every step over 6 ms (what to cut finer)
  const longestStep = { ms: 0, what: '' }; // the longest single step between two pauses (what bounds a slice)
  const siteSteps = {}; // a site built a piece a step: how many pieces (R48 check: city-walk's pin reads it)
  // end the slice once SLICE_MS of work is done (in a page): the frame is drawn, then the next slice begins. `fresh`:
  // the next step is a big one, so the slice ends once FRESH_MS is done
  const pause = async (what = '', fresh = false) => {
    const t = now();
    if (t - stepAt > longestStep.ms) Object.assign(longestStep, { ms: Math.round((t - stepAt) * 10) / 10, what });
    if (t - stepAt > 6) slowSteps.push(`${what} ${(t - stepAt).toFixed(1)}`);
    stepAt = t;
    const spent = t - sliceAt;
    if (!yields || spent < (fresh ? FRESH_MS : SLICE_MS)) return;
    work += spent;
    longest = Math.max(longest, spent);
    await new Promise((r) => setTimeout(r, 0));
    sliceAt = stepAt = now();
  };

  const { root, live } = makeRoots(scene);
  undo.push(
    () => root.removeFromParent(),
    () => live.removeFromParent(),
  );
  // the city's own kit: the terraces, the wall's towers, the yards' walls, the garden (CITY writes to it)
  const city = createKit({ root, live, siteId: CITY_KIT });
  const { TERRACES, LOTS, BLOCKS, DISTRICTS, STREETS, SQUARES, WALL, GATES, LAMPS, SIGNS, STALLS, SITES, LANES } = plan;
  const lotById = new Map(LOTS.map((l) => [l.id, l]));
  const kinds = { terrace: 0, tower: 0, lamp: 0, yardWall: 0, arcadeLintel: 0, arcadePier: 0, gardenWall: 0, trunk: 0, dressing: 0, sign: 0, gearStreet: 0 };
  const meshes = []; // every static mesh raised here (for the counts)
  const arcades = []; // the covered walks as written: { terrace, x0, x1, z0, z1 (the walk, its end walls beyond), bays, ends: [cut at the low end, at the high] }
  const tris = { head: 0, tail: 0, far: 0, panes: 0, paving: 0, dressing: 0, trees: 0, words: 0 };
  await pause('roots');

  // ---------- what may not be stood on by the dressing ----------
  const keeps = Object.values(SITES).flatMap((s) => s.keep ?? []);
  const aprons = Object.values(SITES).filter((s) => s.apron).map((s) => s.apron);
  const lotGrounds = Object.values(SITES).filter((s) => s.kind === 'lot');
  const stallRects = STALLS.map((s) => {
    const along = s.face === 'n' || s.face === 's';
    return along ? { x0: s.mx - s.w / 2, x1: s.mx + s.w / 2, z0: s.mz - s.d / 2, z1: s.mz + s.d / 2 } : { x0: s.mx - s.d / 2, x1: s.mx + s.d / 2, z0: s.mz - s.w / 2, z1: s.mz + s.w / 2 };
  });
  const bands = LANES.map((l) => bandOf(l));
  const gatesWay = [GATES.south, GATES.north].map((g) => ({ x0: g.x - 8, x1: g.x + 8, z0: g.z - 9, z1: g.z + 9 }));
  await pause('lanes');
  const clearOfAll = (r) =>
    !bands.some((b) => overlaps(r, b, 0.1)) &&
    !keeps.some((k) => overlaps(r, k, 0.2)) &&
    !aprons.some((a) => overlaps(r, a, 0.3)) &&
    !lotGrounds.some((s) => overlaps(r, s, 0.1)) &&
    !stallRects.some((s) => overlaps(r, s, 0.6)) &&
    !gatesWay.some((g) => overlaps(r, g)) &&
    !LAMPS.some((l) => inRect(r, l.mx, l.mz, 1.0)) &&
    !SIGNS.map(placedSign).some((s) => inRect(r, s.mx, s.mz, 1.6));

  // ---------- the blocks: who holds what ----------
  const houses = BLOCKS.filter((b) => b.kind === 'houses');
  const nearestHouses = (x, z) => {
    let best = null;
    let bd = Infinity;
    for (const b of houses) {
      const d = rectDist(b, x, z);
      if (d < bd) {
        bd = d;
        best = b;
      }
    }
    return best;
  };
  const districtOf = new Map(DISTRICTS.map((d) => [d.id, d]));
  const terracesOf = new Map();
  for (const t of TERRACES) (terracesOf.get(t.block) ?? terracesOf.set(t.block, []).get(t.block)).push(t);
  // per district: its paving soup, its panes soup and the windows that soup holds
  const D = new Map(DISTRICTS.map((d) => [d.id, { d, paving: createSoup(), panes: createSoup(), windows: [], mesh: null, dirty: true, pavingMesh: null }]));
  const dist = (id) => D.get(id) ?? D.get(DISTRICTS[0].id);
  // per block (houses and the garden): its head and tail soups, what joins it from outside (wall pieces, lamps)
  const B = new Map();
  for (const b of BLOCKS) if (b.kind === 'houses' || b.kind === 'garden') B.set(b.id, { b, head: createSoup(), tail: createSoup(), wall: [], lamps: [], signs: [], mesh: null, headCount: 0, full: null, dressing: null, dressed: null });
  await pause('soups');
  for (const run of WALL.runs) B.get(nearestHouses((run.x0 + run.x1) / 2, (run.z0 + run.z1) / 2).id).wall.push(['run', run]);
  for (const tower of WALL.towers) B.get(nearestHouses(tower.mx, tower.mz).id).wall.push(['tower', tower]);
  for (const g of [GATES.south, GATES.north]) B.get(nearestHouses(g.mx ?? g.x, g.mz ?? g.z).id).wall.push(['gate', g]);
  for (const l of LAMPS) B.get(nearestHouses(l.mx, l.mz).id).lamps.push(l);
  for (const s of SIGNS.map(placedSign)) B.get(nearestHouses(s.mx, s.mz).id).signs.push(s);
  await pause('blocks'); // (R48: what went before the towers was a step of 4 to 7 ms with them)

  // ---------- the colliders and sight boxes that do not wait on geometry ----------
  // Gear Street's dressing (R38): the square site draws it (sites/square.js gearStreetLayout); what a man bumps
  // there — the workbench, the crates — is the city's, Gear Street being the city's ground
  for (const p of gearStreetLayout(plan)) {
    if (!p.solid) continue;
    const r = p.solid;
    city.rect((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, (r.x1 - r.x0) / 2, (r.z1 - r.z0) / 2);
    kinds.gearStreet++;
  }
  await pause('gear street');
  for (const tower of WALL.towers) {
    city.circle(tower.mx, tower.mz, tower.r);
    kinds.tower++;
    // RULINGS R34: a sight box round each tower, to its merlons' tops (faces.js writeTower: the body WALL.height +
    // 2.2, the crenels 0.75 over it, the merlons 0.7 more; the parapet's outer radius r + 0.28) — the eye never in one
    const ro = tower.r + 0.28;
    city.sightBox({ x0: tower.mx - ro, x1: tower.mx + ro, z0: tower.mz - ro, z1: tower.mz + ro, top: WALL.height + 2.2 + 0.75 + 0.7 });
  }
  // RULINGS R34: a lamp in a street or square she may be ridden in is a post that stops her (and him): a circle of
  // 0.2, as the plan's own flood already counts it. A lamp in a lane he walks stands as it did, with none.
  const rideWays = [...STREETS, ...SQUARES].filter((w) => w.ride);
  for (const l of LAMPS) {
    if (!rideWays.some((w) => inRect(w, l.mx, l.mz))) continue;
    city.circle(l.mx, l.mz, LAMP_R);
    kinds.lamp++;
  }
  // (The street lamps stand in the eye's way too, but not as the kit's sight boxes: see lampSight, at the handle.)
  await pause('towers');
  for (const run of WALL.runs) city.sightBox({ x0: run.x0, x1: run.x1, z0: run.z0, z1: run.z1, top: WALL.height });
  for (const g of [GATES.south, GATES.north]) {
    // over the arch (faces.js writeGate: the gatehouse ±(width / 2 + 3) along, ±(thick / 2 + 0.18) across, its top
    // WALL.height + 3): the eye may pass under the arch's crown, not through the stone above it
    const half = g.width / 2;
    city.sightBox({ x0: g.x - half, x1: g.x + half, z0: g.z - WALL.thick / 2 - 0.18, z1: g.z + WALL.thick / 2 + 0.18, base: 4.8 + half * 0.85, top: WALL.height + 3 });
  }
  await pause('colliders');

  // ---------- each block's fabric: terraces (lots, ends, arcades), yard walls, the wall's pieces, lamps ----------
  let treeMesh = null; // the garden's trees (one batch)
  const grove = [];
  let groveMesh = null;
  const gardenProps = []; // the garden's benches and planters, dressed with the rest
  // the bare side walls facing Clock Square, by lot (5-6: windows on them, written with the house)
  const shopBoards = [];
  const hearths = [];
  const gablesOf = new Map();
  for (const g of clockGables(plan)) gablesOf.set(g.lot.id, [...(gablesOf.get(g.lot.id) ?? []), g.side]);
  for (const [id, blk] of B) {
    const b = blk.b;
    const out = { head: blk.head, tail: blk.tail, panes: null };
    const own = dist(b.district);
    out.panes = own.panes;
    for (const t of terracesOf.get(id) ?? []) {
      const lots = t.lots.map((lid) => lotById.get(lid));
      const panesOf = dist(t.district ?? b.district);
      const lotOut = { head: blk.head, tail: blk.tail, panes: panesOf.panes };
      for (const lot of lots) {
        const r = writeLot(lotOut, lot, { arcade: !!t.arcade });
        if (r.fascia) shopBoards.push(r.fascia);
        if (r.flue && lot.seed % (lot.kind === 'workshop' ? 3 : 9) === 0) hearths.push(r.flue);
        panesOf.windows.push(...r.windows);
        for (const side of gablesOf.get(lot.id) ?? []) panesOf.windows.push(...writeSideWindows(lotOut, lot, side, { arcade: !!t.arcade }).windows);
        await pause(`lot ${lot.id}`); // (R48: a terrace's lots together were a step of up to 4.5 ms)
      }
      writeTerraceEnds(lotOut, t, lots);
      // ONE collider and one sight box a terrace
      city.rect((t.x0 + t.x1) / 2, (t.z0 + t.z1) / 2, (t.x1 - t.x0) / 2, (t.z1 - t.z0) / 2);
      kinds.terrace++;
      city.sightBox({ x0: t.x0, x1: t.x1, z0: t.z0, z1: t.z1, top: t.top });
      if (t.arcade) arcade(t, lotOut, panesOf);
      await pause(`terrace ${t.id}`);
    }
    // the yard walls: every stretch of the block's sides that no terrace fronts (a gap into its yards)
    if (b.kind === 'houses') yardWalls(b, terracesOf.get(id) ?? [], out);
    await pause(`yard walls ${id}`);
    for (const [what, piece] of blk.wall) {
      const wallOut = { head: blk.head, tail: blk.tail, panes: own.panes };
      if (what === 'run') writeWallRun(wallOut, piece, WALL);
      else if (what === 'tower') writeTower(wallOut, piece, WALL);
      else writeGate(wallOut, piece, WALL);
      await pause(`wall ${id}`);
    }
    // the street lamps nearest this block: posts in the TAIL (drawn within 110: beyond it a post is under a pixel
    // wide), glass in the district's panes (drawn while the city is: the glitter after dark)
    for (const l of blk.lamps) {
      const r = writeLamp({ head: blk.tail, tail: blk.tail, panes: own.panes }, l.mx, l.mz);
      own.windows.push(...r.windows);
    }
    if (b.kind === 'garden') await garden(b, blk, own);
    await pause(`block ${id}`);
  }

  // the Strip's covered walk before an arcaded terrace: writeArcade over the walk, its lintel, piers and jambs
  function arcade(t, lotOut, panesOf) {
    const walk = SITES.strip?.walk ?? 5;
    const E = 0.45; // faces.js writeArcade's end walls stand this thick beyond the walk's two ends
    const T = 0.55; // …its front this thick
    const runsZ = t.face === 'e' || t.face === 'w';
    // the walk before the terrace, each of its two ends drawn in by E at least, so that the end walls stand within
    // the terrace's front (and out of the cross street's lanes) — and more, a quarter at a time, while a crowd lane
    // crossing the walk would meet that end's wall or pier: the walk then stops short of the lane, which passes by
    // in the open (c0 the end at the rect's low x / z, c1 at its high)
    const rectFor = (c0, c1) => (t.face === 'e' ? { x0: t.x1, x1: t.x1 + walk, z0: t.z0 + c0, z1: t.z1 - c1 } : t.face === 'w' ? { x0: t.x0 - walk, x1: t.x0, z0: t.z0 + c0, z1: t.z1 - c1 } : t.face === 's' ? { x0: t.x0 + c0, x1: t.x1 - c1, z0: t.z1, z1: t.z1 + walk } : { x0: t.x0 + c0, x1: t.x1 - c1, z0: t.z0 - walk, z1: t.z0 });
    // u along the front (faces.js's frame: from the front's left end as one in the street sees it) of a map point
    const uOf = (r, x, z) => (t.face === 'e' ? r.z1 - z : t.face === 'w' ? z - r.z0 : t.face === 's' ? x - r.x0 : r.x1 - x);
    // the crowd lanes that cross the walk (square to it), as spans [lo, hi] along the walk's run (z, or x), widened by 0.1
    const crossing = LANES.filter((l) => (runsZ ? Math.abs(l.az - l.bz) < 1e-6 : Math.abs(l.ax - l.bx) < 1e-6) && overlaps(bandOf(l), rectFor(0, 0), 1)).map((l) => (runsZ ? [l.az - l.half - 0.1, l.az + l.half + 0.1] : [l.ax - l.half - 0.1, l.ax + l.half + 0.1]));
    const hits = (lo, hi) => crossing.some(([a, c]) => lo < c && hi > a);
    const lo0 = runsZ ? t.z0 : t.x0;
    const hi0 = runsZ ? t.z1 : t.x1;
    const pEnd = Math.min(0.7, ARCADE_BAY * 0.25); // an end pier, about
    let c0 = E;
    let c1 = E;
    while (c0 < 6 && hits(lo0 + c0 - E, lo0 + c0 + pEnd)) c0 += 0.25;
    while (c1 < 6 && hits(hi0 - c1 - pEnd, hi0 - c1 + E)) c1 += 0.25;
    const r = rectFor(c0, c1);
    const along = runsZ ? r.z1 - r.z0 : r.x1 - r.x0;
    const spans = crossing.map(([a, c]) => {
      const ua = runsZ ? uOf(r, 0, a) : uOf(r, a, 0);
      const uc = runsZ ? uOf(r, 0, c) : uOf(r, c, 0);
      return [Math.min(ua, uc), Math.max(ua, uc)];
    });
    const hitsU = (u0, u1) => spans.some(([a, c]) => u0 < c && u1 > a);
    const pOf = (bay) => Math.min(0.7, bay * 0.25);
    // the bays: as near ARCADE_BAY as may be with no pier in a crossing lane's band (the arches over the lanes)
    const ideal = along / ARCADE_BAY;
    let n = Math.max(1, Math.round(ideal));
    for (const k of [...Array(9).keys()].map((i) => Math.round(ideal) + [0, 1, -1, 2, -2, 3, -3, 4, -4][i]).filter((k) => k >= 1)) {
      const bay = along / k;
      const p = pOf(bay);
      let ok = true;
      for (let i = 1; i < k && ok; i++) if (hitsU(i * bay - p / 2, i * bay + p / 2)) ok = false;
      if (ok) {
        n = k;
        break;
      }
    }
    // the walk's own crowd lane runs down its middle (plan.js: the Strip's lines at x ±8.5): the end walls' openings
    // are centred on it, so that its band passes clear of both jambs (faces.js writeArcade's `endAt`, the mend)
    const laneW = -walk / 2;
    const got = writeArcade(lotOut, r.x0, r.x1, r.z0, r.z1, t.face, n, { ends: true, seed: lotById.get(t.lots[0]).seed ^ 0xa4c, endAt: laneW });
    panesOf.windows.push(...got.windows);
    // its numbers, as faces.js writeArcade has them: a pier p, the end walls' openings of half-width oh about laneW
    const b = along / n;
    const p = pOf(b);
    const wa = -walk;
    const wz = -T;
    const oh = Math.min(1.55, Math.min(laneW - wa, wz - laneW) - 0.4);
    const F = frameOf(r, t.face);
    const solid = (u0, u1, w0, w1, h) => {
      const q = boxOf(F, u0, u1, w0, w1);
      return city.rect((q.x0 + q.x1) / 2, (q.z0 + q.z1) / 2, (q.x1 - q.x0) / 2, (q.z1 - q.z0) / 2, 0, h);
    };
    // the LINTEL over the whole covered walk, from end wall to end wall (RULINGS R9d, R26)
    solid(-E, along + E, -walk, 0, { y0: 2.2, y1: 6 });
    kinds.arcadeLintel++;
    // the front's piers between the bays, and at each end the end pier with the end wall's front jamb; the end
    // wall's jamb against the houses
    for (let i = 1; i < n; i++) solid(i * b - p / 2, i * b + p / 2, -T, 0);
    solid(-E, p, laneW + oh, 0);
    solid(along - p, along + E, laneW + oh, 0);
    solid(-E, 0, wa, laneW - oh);
    solid(along, along + E, wa, laneW - oh);
    kinds.arcadePier += n + 3;
    // the eye may not rise through its ceiling and roof
    const q = boxOf(F, -E, along + E, -walk, 0.12);
    city.sightBox({ ...q, base: 3.85, top: 4.5 });
    arcades.push({ terrace: t.id, ...r, bays: n, ends: [c0, c1] });
  }

  // close the stretches of a housing block's street sides that no terrace fronts, with a coped wall of 2.4 (each
  // with its collider: it is a wall, not a filling of the yard behind it)
  function yardWalls(b, ts, out) {
    const t = 0.5;
    const rng = city.rng(SEED_YARD ^ (b.seed >>> 0));
    const sides = [
      ['n', b.x0, b.x1, (a0, a1) => ({ x0: a0, x1: a1, z0: b.z0, z1: b.z0 + t })],
      ['s', b.x0, b.x1, (a0, a1) => ({ x0: a0, x1: a1, z0: b.z1 - t, z1: b.z1 })],
      ['w', b.z0, b.z1, (a0, a1) => ({ x0: b.x0, x1: b.x0 + t, z0: a0, z1: a1 })],
      ['e', b.z0, b.z1, (a0, a1) => ({ x0: b.x1 - t, x1: b.x1, z0: a0, z1: a1 })],
    ];
    for (const [f, a0, a1, rectOf] of sides) {
      const key = { n: 'z0', s: 'z1', w: 'x0', e: 'x1' }[f];
      const segs = ts
        .filter((x) => Math.abs(x[key] - b[key]) < 1e-6)
        .map((x) => (f === 'n' || f === 's' ? [x.x0, x.x1] : [x.z0, x.z1]))
        .sort((p, q) => p[0] - q[0]);
      let at = a0;
      const gaps = [];
      for (const [s0, s1] of segs) {
        if (s0 > at + 0.05) gaps.push([at, s0]);
        at = Math.max(at, s1);
      }
      if (a1 > at + 0.05) gaps.push([at, a1]);
      for (const [g0, g1] of gaps) {
        const r = rectOf(g0, g1);
        writeYardWall(out, r, { height: 2.4, seed: Math.floor(rng() * 0xffffffff) });
        city.rect((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, (r.x1 - r.x0) / 2, (r.z1 - r.z0) / 2);
        kinds.yardWall++;
      }
    }
  }

  // ---------- the garden: green ground and paths, a low wall with a gap at its door, trees and benches ----------
  async function garden(b, blk, own) {
    const g = SITES.garden ?? b;
    const rng = city.rng(SEED_GARDEN);
    const door = g.door ?? { mx: (g.x0 + g.x1) / 2, mz: g.z1 };
    const cx = door.mx;
    const cz = (g.z0 + g.z1) / 2;
    const pw = 1.5; // half a path's width
    const plaza = { x0: cx - 5, x1: cx + 5, z0: cz - 5, z1: cz + 5 };
    const paths = [
      { x0: cx - pw, x1: cx + pw, z0: plaza.z1, z1: g.z1 }, // from the door to the middle
      { x0: cx - pw, x1: cx + pw, z0: g.z0 + 3, z1: plaza.z0 }, // on to the north wall's walk
      { x0: g.x0 + 3, x1: plaza.x0, z0: cz - pw, z1: cz + pw },
      { x0: plaza.x1, x1: g.x1 - 3, z0: cz - pw, z1: cz + pw },
      plaza,
    ];
    for (const [i, p] of paths.entries()) writePaving(own.paving, p, i === 4 ? 'square' : 'walk', b.seed + i);
    await pause('garden paths'); // (R48: the garden's ground was one step of 3 ms)
    // the grass: cells of about 4, each a shade of its own, a little under the paths
    const greens = [0x5f8f3e, 0x689a44, 0x587f3a, 0x6f9c4a];
    const nx = Math.max(1, Math.round((g.x1 - g.x0) / 4));
    const nz = Math.max(1, Math.round((g.z1 - g.z0) / 4));
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const x0 = g.x0 + ((g.x1 - g.x0) * i) / nx;
        const x1 = g.x0 + ((g.x1 - g.x0) * (i + 1)) / nx;
        const z0 = g.z0 + ((g.z1 - g.z0) * j) / nz;
        const z1 = g.z0 + ((g.z1 - g.z0) * (j + 1)) / nz;
        const y = 0.02;
        const hex = greens[Math.floor(rng() * greens.length)];
        const k = 0.95 + rng() * 0.1;
        // RULINGS R34: laid round the paths, never under them (1 cm below them it fought them for the eye far off)
        for (const q of clearOf({ x0, x1, z0, z1 }, paths)) own.paving.quad([q.x0, y, q.z1], [q.x1, y, q.z1], [q.x1, y, q.z0], [q.x0, y, q.z0], hex, k);
      }
    }
    await pause('garden grass');
    // the low wall round it, a gap of 4 at the door (on its south side)
    const t = 0.5;
    const h = 1.1;
    const gap = 2;
    const walls = [
      { x0: g.x0, x1: g.x1, z0: g.z0, z1: g.z0 + t },
      { x0: g.x0, x1: g.x0 + t, z0: g.z0 + t, z1: g.z1 - t },
      { x0: g.x1 - t, x1: g.x1, z0: g.z0 + t, z1: g.z1 - t },
      { x0: g.x0, x1: door.mx - gap, z0: g.z1 - t, z1: g.z1 },
      { x0: door.mx + gap, x1: g.x1, z0: g.z1 - t, z1: g.z1 },
    ];
    for (const [i, w] of walls.entries()) {
      writeYardWall({ head: blk.head, tail: blk.tail }, w, { height: h, seed: b.seed + 17 * i });
      city.rect((w.x0 + w.x1) / 2, (w.z0 + w.z1) / 2, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2);
      kinds.gardenWall++;
    }
    await pause('garden ground');
    // a dozen trees, clear of the paths, the wall and one another; each trunk a circle
    const batch = makeBatch({ sway: true });
    const placed = [];
    for (let tries = 0; placed.length < 12 && tries < 400; tries++) {
      const x = g.x0 + 3 + rng() * (g.x1 - g.x0 - 6);
      const z = g.z0 + 3 + rng() * (g.z1 - g.z0 - 6);
      if (paths.some((p) => inRect(p, x, z, 2.2))) continue;
      if (placed.some((q) => Math.hypot(q.x - x, q.z - z) < 5.2)) continue;
      placed.push({ x, z });
    }
    for (const [i, p] of placed.entries()) {
      const s = 0.95 + rng() * 0.3;
      const tr = { x: p.x, z: p.z, ry: rng() * Math.PI * 2, s };
      const isBirch = i % 5 === 2 || i % 5 === 4;
      grove.push({ ...tr, kind: isBirch ? 'birch' : 'oak' });
      if (isBirch) birch(batch, rng, tr, 0);
      else oak(batch, rng, tr, 0);
      city.circle(p.x, p.z, 0.3 * s);
      kinds.trunk++;
      await pause('garden tree');
    }
    if (batch.count) {
      treeMesh = batch.build(withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.08));
      treeMesh.name = 'martia-garden-trees';
      city.add(treeMesh);
      meshes.push(treeMesh);
      tris.trees += treeMesh.geometry.attributes.position.count / 3;
    }
    // four benches about the middle, facing it (north of it facing south, f 0; south of it facing north, f π),
    // and two planters inside the gap
    for (const [bz, f] of [[plaza.z0 - 0.45, 0], [plaza.z1 + 0.45, Math.PI]]) {
      for (const side of [-1, 1]) gardenProps.push({ kind: 'bench', mx: cx + side * 3.2, mz: bz, f, seed: Math.floor(rng() * 1e9) });
    }
    for (const side of [-1, 1]) gardenProps.push({ kind: 'planter', mx: door.mx + side * (gap + 0.9), mz: g.z1 - t - 0.5, f: 0, seed: Math.floor(rng() * 1e9) });
  }

  // ---------- join each block's fabric: head first, then tail, positioned at the block's middle ----------
  for (const [, blk] of B) {
    const b = blk.b;
    if (!blk.head.count() && !blk.tail.count()) continue;
    const ox = (b.x0 + b.x1) / 2;
    const oz = (b.z0 + b.z1) / 2;
    const geo = joinSoups([blk.head, blk.tail], { ox, oy: 0, oz });
    const m = new THREE.Mesh(geo, FABRIC);
    m.name = `martia-fabric-${b.id}`;
    m.position.set(ox, 0, oz);
    m.castShadow = true;
    m.receiveShadow = true;
    blk.headCount = geo.userData.head;
    blk.mesh = m;
    blk.full = false;
    geo.setDrawRange(0, blk.headCount); // far until the first LOD pass says otherwise
    city.add(m);
    meshes.push(m);
    tris.head += blk.head.count();
    tris.tail += blk.tail.count();
    await pause('join');
  }

  // ONE geometry for the whole city from each district's soups (in D's order, in the city's frame about WIDE_O),
  // and a SLICE of it for each district that wrote any: a geometry of its own over the very same attributes (three
  // uploads a buffer once, whichever geometry draws it), its own draw range, and its own bounds (three's
  // computeBoundingSphere reads the whole buffer, never the draw range) → { geo, slices: Map(dd → { geo, start,
  // count }) }, or null when no district wrote any. Built a district a STEP (joined and bounded alone, then the
  // pause), the whole then laid end to end from the districts' own arrays (a copy, no arithmetic): one step of
  // the whole city's join was 10–20 ms, against R34's 8 ms slice (the integration measured it).
  async function cityWide(soupsOf, what) {
    const parts = [];
    for (const dd of D.values()) {
      const soups = soupsOf(dd);
      if (!soups.length) continue;
      const g = joinSoups(soups, { ox: WIDE_O.x, oy: 0, oz: WIDE_O.z });
      if (!g.attributes.position.count) continue;
      g.computeBoundingBox();
      g.computeBoundingSphere();
      parts.push({ dd, g });
      await pause(what);
    }
    if (!parts.length) return null;
    const total = parts.reduce((n, p) => n + p.g.attributes.position.count, 0);
    const geo = new THREE.BufferGeometry();
    for (const [name, first] of Object.entries(parts[0].g.attributes)) {
      const size = first.itemSize;
      const arr = new Float32Array(total * size);
      let at = 0;
      for (const p of parts) {
        arr.set(p.g.attributes[name].array, at * size);
        at += p.g.attributes[name].count;
      }
      geo.setAttribute(name, new THREE.BufferAttribute(arr, size));
      await pause(what); // (an attribute a step: the whole join was a step of up to 8 ms in a page, R48)
    }
    const slices = new Map();
    const box = new THREE.Box3();
    let start = 0;
    for (const p of parts) {
      const count = p.g.attributes.position.count;
      const g = new THREE.BufferGeometry();
      for (const [name, attr] of Object.entries(geo.attributes)) g.setAttribute(name, attr);
      g.setDrawRange(start, count);
      g.boundingBox = p.g.boundingBox;
      g.boundingSphere = p.g.boundingSphere;
      box.union(p.g.boundingBox);
      slices.set(p.dd, { geo: g, start, count });
      start += count;
    }
    // the whole's bounds from its parts' (so the first frame it is drawn does not walk every vertex for them)
    const centre = box.getCenter(new THREE.Vector3());
    let r = 0;
    for (const p of parts) r = Math.max(r, centre.distanceTo(p.g.boundingSphere.center) + p.g.boundingSphere.radius);
    geo.boundingBox = box;
    geo.boundingSphere = new THREE.Sphere(centre, r);
    await pause(what);
    return { geo, slices };
  }

  // ---------- THE FAR DRAW: the heads of every block again (the kits map §5.3, "the big faces again") as ONE
  // geometry for the whole city. Each district of two blocks or more draws its own slice of it (a geometry of its
  // own over the very same buffers: cityWide above) while every block of it is drawn head-only, and the WHOLE of
  // it is one draw while every block of the city is (the integration: WIDE_O). Same faces: no pop. ----------
  for (const [, dd] of D) {
    dd.blocks = [...B.values()].filter((blk) => blk.mesh && blk.b.district === dd.d.id);
    dd.far = null;
    dd.farOn = false;
  }
  const farWide = await cityWide((dd) => dd.blocks.map((blk) => blk.head), 'far');
  if (farWide) {
    for (const [dd, slice] of farWide.slices) {
      if (dd.blocks.length < 2) continue; // (one block: its own mesh is the same one draw)
      const m = new THREE.Mesh(slice.geo, FABRIC);
      m.name = `martia-far-${dd.d.id}`;
      m.position.set(WIDE_O.x, 0, WIDE_O.z);
      m.castShadow = true;
      m.receiveShadow = true;
      m.visible = false; // (the LOD pass shows it)
      city.add(m);
      meshes.push(m);
      dd.far = m;
    }
    tris.far += farWide.geo.attributes.position.count / 3;
  }
  await pause('far');

  // ---------- each district's paving and panes ----------
  const paveKind = (s) => (s.kind === 'strip' ? 'strip' : s.kind === 'lane' ? 'walk' : 'street');
  for (const [i, s] of STREETS.entries()) {
    writePaving(dist(s.district).paving, s, paveKind(s), (s.x0 * 31 + s.z0 * 17) | 0);
    if (i % 3 === 2) await pause('paving-write'); // (every three streets: every six was a step of up to 4 ms, R48)
  }
  for (const q of SQUARES) {
    writePaving(dist(q.district).paving, q, 'square', (q.x0 * 31 + q.z0 * 17) | 0);
    await pause('paving-write');
  }
  for (const key of ['southGate', 'northGate']) {
    const g = SITES[key];
    if (g) writePaving(dist(g.district).paving, g, 'walk', (g.x0 * 31 + g.z0 * 17) | 0);
  }
  // the North Gate's track (R38): into the north district's paving, its own stream of chance
  if (SITES.northGate) tris.track = writeNorthTrack(dist(SITES.northGate.district).paving, city.rng(SEED_TRACK), GATES.north);
  await pause('paving-write');
  // (each district's paving and panes are slices of one geometry for the whole city, as the far draw is: drawn
  // a district each, or whole as one draw while every block is head-only; a district's panes are repainted in
  // their slice: dd.paneAt is where it starts)
  const paveWide = await cityWide((dd) => (dd.paving.count() ? [dd.paving] : []), 'paving');
  const paneWide = await cityWide((dd) => (dd.panes.count() ? [dd.panes] : []), 'panes');
  for (const [, dd] of D) {
    const d = dd.d;
    const pave = paveWide?.slices.get(dd);
    if (pave) {
      const m = new THREE.Mesh(pave.geo, PAVING);
      m.name = `martia-paving-${d.id}`;
      m.position.set(WIDE_O.x, 0, WIDE_O.z);
      m.receiveShadow = true;
      city.add(m);
      meshes.push(m);
      dd.pavingMesh = m;
      tris.paving += dd.paving.count();
    }
    const panes = paneWide?.slices.get(dd);
    if (panes) {
      const m = new THREE.Mesh(panes.geo, PANES);
      m.name = `martia-panes-${d.id}`;
      m.position.set(WIDE_O.x, 0, WIDE_O.z);
      city.add(m);
      meshes.push(m);
      dd.mesh = m;
      dd.paneAt = panes.start;
      tris.panes += dd.panes.count();
    }
  }
  // the three WHOLE-CITY meshes (the far one shown by the LOD pass instead of the districts' while every block is
  // head-only; the paving and the panes always, R37 (b))
  const whole = [];
  for (const [wide, mat, name] of [[farWide, FABRIC, 'far'], [paveWide, PAVING, 'paving'], [paneWide, PANES, 'panes']]) {
    if (!wide) continue;
    const m = new THREE.Mesh(wide.geo, mat);
    m.name = `martia-whole-${name}`;
    m.position.set(WIDE_O.x, 0, WIDE_O.z);
    if (mat === FABRIC) m.castShadow = true;
    if (mat !== PANES) m.receiveShadow = true;
    m.visible = false;
    city.add(m);
    meshes.push(m);
    whole.push(m);
  }
  await pause('district');

  // ---------- THE LAMPLIGHT after dark (review finding merge-1, RULINGS R43): lamplight.js ----------
  // Where light falls from: every lantern of the city's panes (the street lamps' and the arcades': four glass sides
  // each, gathered into one) and every lit window on a ground storey (a shop's the more), its pool a little out from
  // its glass; where a glow hangs: every lantern, and every lit pane a hand out from its glass. Where no light is:
  // every terrace (the houses), the four dining rooms' and the bar's lots, beyond the wall but its two gates.
  const lampSources = [];
  const glowSpots = [];
  const { SPILL } = LAMPLIGHT;
  for (const [, dd] of D) {
    const P = dd.panes.positions;
    const lanterns = [];
    let seen = 0;
    for (const rec of dd.windows) {
      if (++seen % 250 === 0) await pause('lamplight-gather'); // (R48: a district's windows were a step of up to 6.6 ms)
      if (!(rec.lit > 0) || rec.to - rec.from < 3) continue;
      let cx = 0;
      let cy = 0;
      let cz = 0;
      for (let v = rec.from; v < rec.to; v++) {
        cx += P[v * 3];
        cy += P[v * 3 + 1];
        cz += P[v * 3 + 2];
      }
      const n = rec.to - rec.from;
      [cx, cy, cz] = [cx / n, cy / n, cz / n];
      if (rec.base === PALETTE.glassLamp) {
        const near = lanterns.find((l) => Math.hypot(l.x / l.n - cx, l.y / l.n - cy, l.z / l.n - cz) < 0.6);
        if (near) [near.x, near.y, near.z, near.n] = [near.x + cx, near.y + cy, near.z + cz, near.n + 1];
        else lanterns.push({ x: cx, y: cy, z: cz, n: 1 });
        continue;
      }
      // the glass's own way out (its first triangle's normal: a pane is written facing the street), level
      const a = rec.from * 3;
      const ux = P[a + 3] - P[a];
      const uy = P[a + 4] - P[a + 1];
      const uz = P[a + 5] - P[a + 2];
      const vx = P[a + 6] - P[a];
      const vy = P[a + 7] - P[a + 1];
      const vz = P[a + 8] - P[a + 2];
      let nx = uy * vz - uz * vy;
      let nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, nz) || 1;
      [nx, nz] = [nx / l, nz / l];
      glowSpots.push({ mx: cx + nx * 0.3, my: cy, mz: cz + nz * 0.3, kind: 'pane', lit: rec.lit });
      if (cy < 3.4) lampSources.push({ mx: cx + nx * SPILL.out, mz: cz + nz * SPILL.out, kind: rec.base === PALETTE.glassShop ? 'shop' : 'home', lit: rec.lit });
    }
    for (const l of lanterns) {
      const [x, y, z] = [l.x / l.n, l.y / l.n, l.z / l.n];
      lampSources.push({ mx: x, mz: z, kind: 'lamp', lit: 1 });
      glowSpots.push({ mx: x, my: y, mz: z, kind: 'lamp', lit: 1 });
    }
    await pause('lamplight-gather');
  }
  const inner = WALL.thick / 2; // the wall's runs stand on the CITY rect's edges: its inner faces this far in
  const lamplight = createLamplight({
    root,
    sources: lampSources,
    glows: glowSpots,
    solids: [...TERRACES, ...['r1', 'r2', 'r3', 'r4', 'bar'].map((k) => SITES[k]).filter(Boolean)],
    interior: { x0: CITY_RECT.x0 + inner, x1: CITY_RECT.x1 - inner, z0: CITY_RECT.z0 + inner, z1: CITY_RECT.z1 - inner },
    gates: ['southGate', 'northGate'].map((k) => SITES[k]).filter(Boolean),
    box: { x0: CITY_RECT.x0 - 6, x1: CITY_RECT.x1 + 6, z0: CITY_RECT.z0 - 6, z1: CITY_RECT.z1 + 6 },
  });
  // the night as it stands now (sky.js keeps daylight.night; gate.js tells the city again once it is built): at a
  // night's load the city's programs are compiled with the lamp code from the first, not once without it and again
  lamplight.setNight(daylight.night);
  await pause('lamplight-made');
  let painted = 0;
  await paintLamplight(lamplight, () => pause(`lamplight ${++painted}`));
  townHeights(lamplight, LOTS);
  lampLit(FABRIC);
  lampLit(PAVING);
  await pause('lamplight lit');

  // ---------- the dressing: by the house fronts, a block's own group; the read boards; the garden's ----------
  const dressRng = city.rng(SEED_DRESS);
  const dressItems = []; // { block, kind, mx, mz, f, rect } — for the benches' checks (handle.stats().dressing)
  // (the planning is paused at every terrace: one step of it all was 12–13 ms, R34's 8 ms slice; every dozen ran to
  // 6 ms in a page, and every six to 8, R48)
  for (const t of TERRACES) {
    await pause('dressing-plan');
    if (t.arcade || t.lots.length < 2) continue;
    const blk = B.get(t.block);
    if (!blk) continue;
    const lots = t.lots.map((lid) => lotById.get(lid));
    const F = frameOf(t, t.face);
    const along = t.face === 'n' || t.face === 's' ? t.x1 - t.x0 : t.z1 - t.z0;
    // the party lines along the front, as u from the terrace's left end (faces.js's frame)
    const lines = [];
    for (const lot of lots) {
      const c = t.face === 'n' || t.face === 's' ? [lot.x0, lot.x1] : [lot.z0, lot.z1];
      for (const v of c) {
        const u = t.face === 's' ? v - t.x0 : t.face === 'n' ? t.x1 - v : t.face === 'e' ? t.z1 - v : v - t.z0;
        if (u > 0.5 && u < along - 0.5 && !lines.some((x) => Math.abs(x - u) < 0.01)) lines.push(u);
      }
    }
    for (const u of lines) {
      // both neighbors houses (a shop's boards and awnings stand out over its front)
      const [px, pz] = F(u, -0.5);
      const pair = lots.filter((l) => inRect(l, px, pz, 0.6));
      if (pair.length !== 2 || pair.some((l) => l.kind !== 'house')) continue;
      const roll = dressRng();
      if (roll > 0.42) continue;
      const kind = roll < 0.16 ? 'planter' : roll < 0.3 ? 'barrel' : 'bench';
      const half = kind === 'bench' ? [0.75, 0.3] : kind === 'planter' ? [0.5, 0.3] : [0.34, 0.34];
      const [mx, mz] = F(u, DRESS_OUT_FRONT);
      const rect = boxOf(F, u - half[0], u + half[0], DRESS_OUT_FRONT - half[1], DRESS_OUT_FRONT + half[1]);
      if (!clearOfAll(rect)) continue;
      dressItems.push({ block: t.block, kind, mx, mz, f: FACING[t.face], rect, seed: Math.floor(dressRng() * 1e9) });
    }
  }
  await pause('dressing-plan');
  const gardenBlock = BLOCKS.find((b) => b.kind === 'garden');
  for (const p of gardenProps) {
    const half = p.kind === 'bench' ? [0.75, 0.3] : [0.5, 0.3];
    const cos = Math.abs(Math.cos(p.f));
    const hx = cos > 0.5 ? half[0] : half[1];
    const hz = cos > 0.5 ? half[1] : half[0];
    dressItems.push({ block: gardenBlock.id, kind: p.kind, mx: p.mx, mz: p.mz, f: p.f, rect: { x0: p.mx - hx, x1: p.mx + hx, z0: p.mz - hz, z1: p.mz + hz }, seed: p.seed, garden: true });
  }
  // each piece is made, set down and baked ALONE (its own pieces folded into a mesh or two, in its own frame: one
  // step each, so a slice stays short); a block's pieces are folded together below, once its boards are written
  for (const it of dressItems) {
    const blk = B.get(it.block);
    if (!blk.dressing) {
      blk.dressing = new THREE.Group();
      blk.dressing.name = `martia-dressing-${it.block}`;
    }
    const o =
      it.kind === 'bench'
        ? bench({ len: 1.4, back: true, seed: it.seed })
        : it.kind === 'barrel'
          ? barrel({ r: 0.3, h: 0.82, seed: it.seed })
          : planter({ w: 0.9, d: 0.5, h: 0.45, plant: 'flowers', bloom: [0xc8364a, 0xe27a9a, 0xe8c040][it.seed % 3], color: 0xb9b3a6, seed: it.seed });
    o.position.set(it.mx, 0, it.mz);
    o.rotation.y = it.f;
    await pause('dressing-make');
    const before = new Set(o.children);
    bakeDeep(o, { smallBelow: 0.3 });
    (blk.pieces ??= []).push({ o, baked: o.children.filter((c) => !before.has(c)) });
    // what a man would bump: a barrel's round, a bench's or planter's rect
    if (it.kind === 'barrel') city.circle(it.mx, it.mz, 0.32);
    else city.rect((it.rect.x0 + it.rect.x1) / 2, (it.rect.z0 + it.rect.z1) / 2, (it.rect.x1 - it.rect.x0) / 2 - 0.05, (it.rect.z1 - it.rect.z0) / 2 - 0.05);
    kinds.dressing++;
    await pause('dressing-place');
  }
  // the read boards: FACES's board and pictogram (one soup mesh), my words on it; a collider where it is clear of
  // every lane's band
  const boards = [];
  const boardWords = []; // every board's words (R37 (a): drawn within BOARD_IN of him: shade())
  for (const [id, blk] of B) {
    if (!blk.signs.length) continue;
    const head = createSoup();
    const tail = createSoup();
    if (!blk.dressing) {
      blk.dressing = new THREE.Group();
      blk.dressing.name = `martia-dressing-${id}`;
    }
    const words = [];
    for (const s of blk.signs) {
      const r = writeSignBoard({ head, tail, panes: null }, s.mx, s.mz, s.face, s.pictogram);
      boards.push({ id: s.id, mx: s.mx, mz: s.mz, face: s.face, text: s.text, board: r.board, block: id });
      const w = signWords(s.text, r.board);
      if (w) words.push(w);
      const across = s.face === 'n' || s.face === 's';
      const rect = across ? { x0: s.mx - 1.0, x1: s.mx + 1.0, z0: s.mz - 0.12, z1: s.mz + 0.12 } : { x0: s.mx - 0.12, x1: s.mx + 0.12, z0: s.mz - 1.0, z1: s.mz + 1.0 };
      if (!bands.some((b) => overlaps(rect, b, 0.05))) {
        city.rect(s.mx, s.mz, (rect.x1 - rect.x0) / 2, (rect.z1 - rect.z0) / 2);
        kinds.sign++;
      }
      await pause('board'); // a board's words are a canvas drawn: one step each
    }
    const geo = joinSoups([head, tail]);
    const m = new THREE.Mesh(geo, FABRIC);
    m.name = `martia-boards-${id}`;
    m.castShadow = true;
    m.receiveShadow = true;
    blk.dressing.add(m);
    blk.boardsTris = geo.attributes.position.count / 3;
    for (const w of words) blk.dressing.add(w);
    boardWords.push(...words);
    tris.words += words.length * 2;
  }
  for (const [, blk] of B) {
    if (!blk.dressing) continue;
    // fold the block's baked pieces into a mesh or two (what throws a shadow, what only takes one: as bakeDeep
    // sorts them); anything of a piece that was not baked stays on it, in its place. The boards and words are left
    // as they are.
    const fold = { cast: [], shaded: [] };
    let material = null;
    for (const { o, baked } of blk.pieces ?? []) {
      o.updateMatrix();
      for (const m of baked) {
        m.updateMatrix();
        fold[m.castShadow ? 'cast' : 'shaded'].push(m.geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(o.matrix, m.matrix)));
        material = m.material;
        o.remove(m);
      }
      if (o.children.length) blk.dressing.add(o);
      await pause('dressing-fold');
    }
    for (const [key, geos] of Object.entries(fold)) {
      if (!geos.length) continue;
      const m = new THREE.Mesh(mergeGeometries(geos, false), material);
      for (const g of geos) g.dispose();
      m.name = `martia-dressing-${blk.b.id}-${key}`;
      m.castShadow = key === 'cast';
      m.receiveShadow = true;
      blk.dressing.add(m);
      await pause('dressing-join');
    }
    blk.dressing.visible = false;
    blk.dressed = false;
    city.add(blk.dressing);
    blk.dressing.traverse((o) => {
      if (o.isMesh) {
        meshes.push(o);
        if (o.name !== 'martia-sign-words' && !o.name.startsWith('martia-boards-')) tris.dressing += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      }
    });
    tris.dressing += blk.boardsTris ?? 0;
    await pause('dressing-bake');
  }

  // ---------- the crowd (RULINGS R8, R29): under `live`, on the plan's lanes turned to the WORLD ----------
  let crowd = null;
  if (!quietByAddress()) {
    const lanes = LANES.map((l) => {
      const a = toWorld(l.ax, l.az);
      const b = toWorld(l.bx, l.bz);
      return { id: l.id, ax: a.x, az: a.z, bx: b.x, bz: b.z, half: l.half, busy: l.busy, links: l.links };
    });
    try {
      // made in steps of about ten walkers, the city's own pause between them (RULINGS R34: no slice over 8 ms)
      crowd = await createCrowd({ parent: live, lanes, seed: SEED_CROWD, max: CROWD_MAX, pause, nearby: streetFolk() });
      if (!crowd || crowd.object === null) crowd = null;
      const made = crowd;
      if (made) undo.push(() => made.dispose?.());
    } catch (e) {
      console.error('Martia: the crowd could not be made; the city stands without it.', e);
      crowd = null;
    }
  }
  await pause('crowd');

  // ---------- the six sites: each inside try/catch; every write of a site's is made inside its builder ----------
  const kits = [city];
  const sites = [];
  const insides = []; // every room's inside faces (R37 (a): not drawn while the whole city is far: the LOD pass)
  for (const row of table) {
    const kit = createKit({ root, live, siteId: row.id });
    // (R48 check: a site built a piece a step is drawn by the frames between its pieces, which compiled its own
    // shaders unlit, before lampCity, and again lamp-lit after: so it is not drawn until it is whole and lamp-lit)
    kit.group.visible = false;
    try {
      let built;
      if (row.steps) {
        // the site's build, a piece a step (R48): the generator's yields are the city's pauses; its first piece on a
        // slice of its own
        await pause(`site ${row.id} (begins)`, true);
        const steps = row.steps(kit, plan);
        siteSteps[row.id] = 0;
        for (;;) {
          const { value, done } = steps.next();
          if (done) {
            built = value ?? {};
            break;
          }
          siteSteps[row.id]++;
          await pause(`site ${row.id} ${value ?? ''}`);
        }
      } else {
        built = row.build(kit, plan) ?? {};
      }
      await pause(`site ${row.id}`);
      foldShells(kit.group); // R37 (b): the site's room shells and plain stone, one draw
      // (the lamplight, merge-1: what the site made now, and what its furnish() makes — the handle tells a site the
      // night right after its furnish, before a frame is drawn, so its new materials are compiled once, lamp-lit)
      lampCity(kit.group);
      kit.group.visible = true;
      const ownNight = built.setNight;
      built.setNight = (k) => {
        lampCity(kit.group);
        return ownNight?.call(built, k);
      };
      insides.push(...(kit.group.userData.insides ?? []));
      kits.push(kit);
      sites.push({ id: row.id, kit, rects: row.ground.map((key) => plan.SITES[key]).filter(Boolean), built });
    } catch (e) {
      // one site that throws is told of once and left out, whole: nothing half-written of it stays
      kit.group.removeFromParent();
      console.error(`Martia: the site '${row.id}' could not be built and is left out.`, e);
    }
    await pause('site');
  }

  // The lettering on shops, workshops and dining houses shares one atlas.
  nameShops(shopBoards);
  for (const site of sites) if (site.built.nameBoards) shopBoards.push(...site.built.nameBoards);
  const signs = shopSigns(shopBoards);
  if (signs) {
    city.add(signs);
    meshes.push(signs);
    tris.words += shopBoards.length * 2;
  }
  await pause('shop signs');

  // The same woodsmoke as the village, rising from the actual chimney pots.
  // Only track nearby hearths. A single particle pool carries all of them.
  const smoke = createPuffs({ max: 192 });
  const soot = new THREE.Color(0x615752), haze = new THREE.Color(0xc5beb3);
  const drift = city.rng(0x68656174);
  smoke.points.name = 'martia-hearths';
  city.add(smoke.points);
  let smokeTime = 0;
  function chimneys(dt, mx, mz) {
    smokeTime += dt;
    if (smokeTime > .51) {
      smokeTime %= .51;
      for (const [x,y,z] of hearths) {
        if ((x-mx)**2 + (z-mz)**2 > 64**2) continue;
        smoke.spawn({
          x, y, z, vx: .21 + drift() * .17, vy: .52 + drift() * .21, vz: .09 + drift() * .12,
          life: 4 + drift() * 2, size0: .26, size1: 1.87, alpha: .16, from: soot, to: haze,
        });
      }
    }
    smoke.update(dt);
  }

  // ---------- CITY's step: the LOD pass, the panes' repaint, the crowd ----------
  const COS = Math.cos(MARTIA.turn);
  const SIN = Math.sin(MARTIA.turn);
  const toMapXZ = (x, z) => {
    const dx = x - MARTIA.x;
    const dz = z - MARTIA.z;
    return [dx * COS - dz * SIN, dx * SIN + dz * COS];
  };
  const frustum = new THREE.Frustum();
  const m4 = new THREE.Matrix4();
  let lastCamera = null;
  let night = 0;
  let tick = LOD_TICK; // the first step makes a pass at once
  let sweeps = 0; // LOD passes made (every 8th sweeps the city for new materials to lamp-light)
  let last = null; // his last place and the speed worked out from it
  let speed = 0;
  let treesOn = true; // (the first pass decides)
  let wholeOn = false; // the whole city drawn as its three whole meshes (the LOD pass decides)
  let lodOnce = false; // (the first LOD pass sets the rooms' insides either way)
  const blocks = [...B.values()].filter((b) => b.mesh || b.dressing);
  const repaint = (dd) => {
    if (!dd.mesh) return;
    // (the district's slice of the whole city's panes: its windows count from dd.paneAt; only that slice is sent)
    const col = dd.mesh.geometry.attributes.color;
    paintPanes(col.array, dd.windows, night, dd.paneAt);
    col.addUpdateRange(dd.paneAt * 3, dd.mesh.geometry.drawRange.count * 3);
    col.needsUpdate = true;
    dd.dirty = false;
  };
  function setNightCity(k) {
    night = k;
    lamplight.setNight(k); // the pools and the glows (lamplight.js): their uniforms and colors, no repaint of geometry
    for (const [, dd] of D) dd.dirty = true;
    if (!lastCamera) for (const [, dd] of D) repaint(dd); // (no eye yet — a bench: every district at once)
  }
  function lod(mx, mz) {
    for (const blk of blocks) {
      const d = rectDist(blk.b, mx, mz);
      if (blk.mesh) {
        const full = blk.full ? d < FULL_OUT : d < FULL_IN;
        if (full !== blk.full) {
          blk.full = full;
          blk.mesh.geometry.setDrawRange(0, full ? Infinity : blk.headCount);
        }
      }
      if (blk.dressing) {
        const on = blk.dressed ? d < DRESS_OUT : d < DRESS_IN;
        if (on !== blk.dressed) blk.dressed = blk.dressing.visible = on;
      }
    }
    // the garden's trees, within TREES_IN of the garden (TREES_OUT to hide them again)
    if (treeMesh) {
      const d = rectDist(SITES.garden ?? gardenBlock, mx, mz);
      const on = treesOn ? d < TREES_OUT : d < TREES_IN;
      treesOn = on;
      // The simpler crowns keep their place at a distance or while the models load.
      if (!groveMesh && d < 40) {
        groveMesh = gardenPlants(scene, grove, SEED_GARDEN);
        if (groveMesh) city.add(groveMesh);
      }
      if (groveMesh) groveMesh.visible = d < (groveMesh.visible ? 46 : 40);
      treeMesh.visible = on && !groveMesh?.visible;
    }
    // a district whose every block is drawn head-only is drawn as its one far mesh (the same faces: no pop); and
    // while EVERY block of the city is, the whole city's far draw, paving and panes are three draws in all (WIDE_O)
    // R37 (b): the paving and the panes are ALWAYS their whole-city meshes (one draw each, near or far: the same
    // faces and the same shared buffers as the districts' slices, which stay out of the draw — a slice is still
    // what a district's panes are repainted and read by)
    const allFar = blocks.every((blk) => !blk.mesh || !blk.full);
    for (const [, dd] of D) {
      if (dd.far) dd.farOn = dd.blocks.every((blk) => !blk.full);
      if (dd.far) dd.far.visible = dd.farOn && !allFar;
      for (const blk of dd.blocks) blk.mesh.visible = !(dd.far && dd.farOn) && !allFar;
      if (dd.pavingMesh) dd.pavingMesh.visible = false;
      if (dd.mesh) dd.mesh.visible = false;
    }
    for (const m of whole) m.visible = m.material === FABRIC ? allFar : true;
    // R37 (a): while the whole city is far (he is outside the walls, every block head-only) no room's window can be
    // seen into: the rooms' inside faces are not drawn (a site's furnishing is hidden by its own room.near)
    if (allFar !== wholeOn || !lodOnce) for (const m of insides) m.visible = !allFar;
    lodOnce = true;
    wholeOn = allFar;
    if (lastCamera) {
      lastCamera.updateMatrixWorld?.();
      frustum.setFromProjectionMatrix(m4.multiplyMatrices(lastCamera.projectionMatrix, lastCamera.matrixWorldInverse));
      for (const [, dd] of D) if (dd.dirty && dd.mesh && frustum.intersectsObject(dd.mesh)) repaint(dd);
    }
  }
  // R37 (c): the districts' small things cast only near him; R37 (a): a figure's tools and a board's words (the
  // districts' and the city's read boards') are drawn only near him (every LOD tick; WORLD numbers)
  const nearOnly = (o, d, kind) => {
    const on = o.layers.isEnabled(0);
    const want = kind === 'board' ? (on ? d < BOARD_OUT : d < BOARD_IN) : on ? d < TOOLS_OUT : d < TOOLS_IN;
    if (want !== on) {
      if (want) o.layers.enable(0);
      else o.layers.disable(0);
    }
  };
  function shade(p) {
    for (const o of boardWords) {
      if (!o.parent?.visible) continue; // (its block's dressing is not drawn: beyond DRESS_OUT)
      const e = o.matrixWorld.elements;
      nearOnly(o, Math.hypot(e[12] - p.x, e[14] - p.z), 'board');
    }
    for (const top of live.children) {
      if (top.name === 'martia-crowd' || !top.visible) continue;
      const figure = top.name.startsWith('townfolk:');
      top.traverse((o) => {
        if (!o.isMesh && !o.isPoints) return;
        const u = o.userData;
        if (u.casts === undefined) {
          const g = o.geometry;
          if (g && !g.boundingSphere) g.computeBoundingSphere();
          u.casts = !!o.castShadow && !!g?.boundingSphere && g.boundingSphere.radius < SMALL_R;
          u.nearOnly = o.isMesh && !o.isSkinnedMesh && (figure || !!o.material?.map) ? (o.material?.map ? 'board' : 'tool') : null;
        }
        if (!u.casts && !u.nearOnly) return;
        const e = o.matrixWorld.elements;
        const d = Math.hypot(e[12] - p.x, e[14] - p.z);
        if (u.casts) o.castShadow = o.castShadow ? d < SHADE_OUT : d < SHADE_IN;
        if (u.nearOnly) nearOnly(o, d, u.nearOnly);
      });
    }
  }
  function step(dt, p, camera, opts) {
    if (camera) lastCamera = camera;
    const [mx, mz] = toMapXZ(p.x, p.z);
    chimneys(dt, mx, mz);
    if (last && dt > 0) speed = speed * 0.8 + 0.2 * (Math.hypot(p.x - last.x, p.z - last.z) / dt);
    last = { x: p.x, z: p.z };
    if (crowd) {
      try {
        // r: a horse's reach while he rides (RULINGS R33, R34: walkers step aside at r + 1.2 + 0.5 × speed)
        crowd.update(dt, { x: p.x, z: p.z, speed, r: opts?.riding ? RIDER_R : 0 }, clock ? clockHour(clock()) : 12, cityGapMap(mx, mz) < CROWD_ON);
      } catch (e) {
        console.error('Martia: the crowd failed and is let go; the city stands without it.', e);
        crowd.dispose?.();
        crowd = null;
      }
    }
    tick += dt;
    if (tick < LOD_TICK) return;
    tick = 0;
    lod(mx, mz);
    shade(p);
    // (the lamplight, merge-1: what the districts made since — a stall's awning, a board — every 8th pass, ~2 s)
    if (++sweeps % 8 === 0) {
      lampCity(root);
      lampCity(live);
    }
  }

  // THE CITY DRAWS BEFORE THE LAND: the fabric, the far meshes and the paving go first of the opaque things, so the
  // terrain under the paving and whatever stands beyond the walls fail the depth test instead of being shaded and
  // then covered. Set on each mesh, never on a group (a group's order comes before every mesh's own: a group below
  // 0 would put its transparent things before the sky's dome, which sky.js draws first of the late, transparent
  // list and unblended, and the dome would paint over them).
  for (const m of meshes) if (m.material === FABRIC || m.material === PAVING) m.renderOrder = -1;
  lampCity(root); // (the lamplight, merge-1: the dressing's folds and every material of the city's built so far)

  work += now() - sliceAt;
  longest = Math.max(longest, now() - sliceAt);
  const built = {
    buildMs: Math.round(work),
    buildWallMs: Math.round(now() - begun),
    longestSliceMs: Math.round(longest * 10) / 10,
    sliced: yields,
    longestStep: { ...longestStep },
    slowSteps,
    siteSteps,
  };
  const drawnMeshes = () => {
    if (!root.visible) return 0;
    let n = 0;
    for (const m of meshes) {
      let shown = true;
      for (let o = m; o && o !== root; o = o.parent) if (!o.visible) shown = false;
      if (shown && (!m.geometry.drawRange || m.geometry.drawRange.count !== 0)) n++;
    }
    return n;
  };
  const colliderCount = () => Object.values(kinds).reduce((a, b) => a + b, 0);
  const handle = makeHandle({
    root,
    live,
    plan,
    kits,
    sites,
    setNight: setNightCity,
    step,
    stats: () => ({
      ...built,
      houses: LOTS.length,
      terraces: TERRACES.length,
      cityColliders: colliderCount(),
      collidersByKind: { ...kinds },
      // (total: all the city holds in the scene graph, the far meshes' copy of the heads in)
      triangles: { ...tris, fabric: tris.head + tris.tail, total: tris.head + tris.tail + tris.far + tris.panes + tris.paving + tris.dressing + tris.trees + tris.words },
      meshes: meshes.length,
      calls: drawnMeshes(), // the city's meshes drawn as the LOD stands (before the frustum; the shadow pass aside)
      blocks: { fabric: blocks.filter((b) => b.mesh).length, full: blocks.filter((b) => b.full).length, dressed: blocks.filter((b) => b.dressed).length, farDistricts: [...D.values()].filter((dd) => dd.farOn).length, whole: wholeOn },
      dressing: dressItems.map(({ block, kind, mx, mz, rect, garden: g }) => ({ block, kind, mx, mz, rect, garden: !!g })),
      arcades,
      boards: boards.map(({ id, mx, mz, face, text, board, block }) => ({ id, mx, mz, face, text, board, block })),
      crowd: crowd ? (crowd.stats?.() ?? {}) : null,
    }),
  });

  // ---------- the street lamps in the eye's way (review finding 5-11, RULINGS R43) ----------
  // Every street lamp is two boxes for the follow camera, so it stops short of a lamp on his side and never stands
  // in its lantern or hard against its post (a lamp between him and the eye used to fill the screen): its post
  // (± LAMP_EYE.post, to LAMP_EYE.head) and its head (± LAMP_EYE.half about faces.js writeLamp's lantern, whose cap
  // is ± 0.23 from 3.1 to its apex at 3.78), on every lamp, lane or not, square to the map.
  // They are asked HERE, not as the kit's sight boxes, because the handle's sight is also Flight's sky (ascent.js
  // citySky asks it a line straight up from his shoulders, his flight's height and more): as kit boxes a lamp was a
  // roof, and a man flying at 5 over a lane's lamp (it has no collider to keep him off it) was put down, or refused
  // Flight standing under it. A lantern 3 m up is no roof, so a line straight up passes the lamps; the camera's
  // own line never runs straight up (camera.js PITCH_MAX 1.2). The slab test, as the kit's: a box the line starts
  // in is no wall in its way.
  const lampSight = (x, y, z, dx, dy, dz, length) => {
    if (dx * dx + dz * dz < 1e-12) return length; // straight up or down: the sky's line, not the eye's
    const [ou, ow] = toMapXZ(x, z);
    const [eu, ew] = toMapXZ(x + dx, z + dz);
    const du = eu - ou;
    const dw = ew - ow;
    let clear = length;
    let t0 = 0;
    let t1 = 0;
    const narrow = (p, d, lo, hi) => {
      if (Math.abs(d) < 1e-9) return p >= lo && p <= hi;
      const a = (lo - p) / d;
      const c = (hi - p) / d;
      t0 = Math.max(t0, Math.min(a, c));
      t1 = Math.min(t1, Math.max(a, c));
      return t0 <= t1;
    };
    for (const l of LAMPS) {
      const ru = l.mx - ou;
      const rw = l.mz - ow;
      if (ru * ru + rw * rw > (clear + 0.5) * (clear + 0.5)) continue;
      for (const [h, y0, y1] of LAMP_BOXES) {
        t0 = 0;
        t1 = clear;
        if (narrow(ou, du, l.mx - h, l.mx + h) && narrow(ow, dw, l.mz - h, l.mz + h) && narrow(y, dy, y0, y1) && t0 > 1e-4 && t0 < clear) clear = t0;
      }
    }
    return clear;
  };
  handle.lamplight = lamplight; // the night's painted light (lamplight.js): its map, glows and night, for the benches
  // The gates' leaves (gate.js 'martia-gates', outside the city's root) stand open in the two gate squares: they read
  // the lamp map as the city's own pieces do, or they are two black slabs beside the lit gatehouse at night. (The
  // signpost in that group stands beyond the North Gate, where the map holds no light: it is drawn as before.)
  const gateGroup = scene.getObjectByName('martia-gates');
  if (gateGroup) lampCity(gateGroup);
  const kitSight = handle.sight;
  handle.sight = (x, y, z, dx, dy, dz, length) => lampSight(x, y, z, dx, dy, dz, kitSight(x, y, z, dx, dy, dz, length));
  return handle;
}
