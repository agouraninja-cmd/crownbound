import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { softDotTexture } from '../sprites.js';
import { lantern as lanternProp, wallLamp as wallLampProp, barrel as barrelProp, rack as rackProp, shelf as shelfProp } from '../peaks/props.js';
import { PALETTE } from './faces.js';
import { lightRoom } from './roomLight.js';

// THE ROOM KIT — src/scene/martia/roomkit.js. Owner: PEOPLE (rooms). LAZY: part of the Martia chunk only.
// (It reuses five factories of src/scene/peaks/props.js, so that module becomes a chunk Martia and the
// university share.)
//
// A room he can walk into, at y 0, raised for a site's builder out of the city kit's own writers and nothing
// lower (citykit.js: kit.rect, kit.circle, kit.doorway, kit.sightBox, kit.room, kit.add, kit.rng). Every number
// in and out is a MAP number (x east, z south), except near(), which takes his WORLD position.
//
// WHEN IT WRITES (RULINGS R19). The city copies a kit's stores ONCE, as its handle is made, and a site calls
// finish() from its furnish(), long after. So:
//   raiseRoom(...)          writes AT ONCE: each wall's colliders (turned rects WALL_T = 0.5 thick), each doorway
//                           (kit.doorway: the gap left, its lintel { y0: 2.2, y1: 6 }), the sight boxes, the
//                           camera's room (kit.room: ceilY, dist, peace; shut unless a side is open: R37 (f));
//                           builds `shell` and adds it and the
//                           empty, hidden `furn` to the site's group (kit.add)
//   table / counter / bench / hearth / cask / rack / stair / put({ solid })
//                           write their collider the moment they are called, and only REMEMBER what to draw
//   finish()                MESHES ONLY, and only once (a second call does nothing): the floor, the inside
//                           faces, the ceiling and every remembered piece, folded into ONE mesh (+ one cloud of
//                           glow points) inside `furn`. It writes nothing through the kit.
//
// raiseRoom(kit, spec) → room
//   spec = { id, x0, x1, z0, z1,      the room's OUTER footprint: the walls (WALL_T) stand inside it
//            height = 3.4 (4.2 for a vault: its crown), storeysAbove = 1 (0 … 2: faces only, over the room),
//            style        'tavern' | 'dining' | 'workshop' | 'cellar' | { …keys of ROOM_STYLES.tavern } (over the
//                         default: cellar for a vault, workshop for an open room, else tavern)
//            doors        [{ side: 'n' | 's' | 'e' | 'w', at, width = 1.6 }]   at: the MAP x (n, s) or z (e, w)
//                         of the door's middle (default the side's middle)
//            open         a side left whole open to the street (as a forge is): a doorway the side's width,
//                         under a beam at 2.2 (its lintel stops a rider as any door's does)
//            windows      [{ side, at, width = 1.2 }]   sill 0.95, head 2.15; the wall's collider is whole there
//            peace = true, vault = false (a windowless barrel vault: no windows, no open side),
//            emissive     the night glow at k = 1, [r, g, b] or a hex (default (0.30, 0.20, 0.10); a vault's
//                         (0.34, 0.22, 0.10) is constant)
//            paint        { shutter } (optional): the house's own shutter color outside, over ROOM_STONE's — so
//                         rooms side by side read as houses of their own (review finding 5-12, RULINGS R43)
//            roof = 'gable' | 'flat', chimneys = [{ mx, mz }], upperWindows = true }
//
//   room = {
//     id, rect (as given), inner (inside the walls), floorY: 0, record (kit.room's WORLD record),
//     shell        a Mesh: the outside in the city's stone (ROOM_STONE), the roof, chimneys and signs; ONE draw
//                  (+ its shadow). Its one child `shellInside` (also room.shellInside) holds the inside stone faces
//                  and the lid in the room's own material, so they glow with it at night: a second draw, no shadow
//     furn         a Group: empty and hidden until finish(), then shown and hidden by near(); ONE mesh in the
//                  room's own Lambert material (+ a Points cloud of halos when anything glows)
//     doors        [{ side, at, width, mx, mz (the doorway's middle), outside: { mx, mz, facingMap } (1.0 out,
//                  facing in), inside: { mx, mz, facingMap } (1.0 in, facing out), doorway (kit's record) }]
//     seats        every seat handed out so far
//     inside(mx, mz)                        within the walls (the inner rect)
//     against(side, at, depth = 0)          → { mx, mz, facingMap } the inner wall face (+ depth into the room),
//                                           facing into it — how a site sets a thing against a wall
//     put(prop, { mx, mz, facingMap = 0, y = 0, solid = false, live = false }) → prop
//                  solid: true reads prop.userData.solid ({ r } | { hx, hz }, as props.js gives it), or give one;
//                  live: true adds the prop to furn as it is (a draw call of its own) instead of folding it
//     table({ mx, mz, seats = 4, facingMap = 0, round, benches, cloth, things = true })
//                  → { seats: [{ mx, mz, facingMap, stand: { mx, mz } }], collider, top: TABLE_H }
//                  up to 4 a square table (or round), more a long one (chairs, or benches: true — a long
//                  table and its two benches, one collider over all three)
//     bench({ mx, mz, len = 1.6, facingMap = 0, back = false }) → { seats: [...same shape], collider }
//     stool({ mx, mz, facingMap = 0 }) → { seats: [one] }                        (no collider)
//     counter({ mx, mz, len = 3, facingMap = 0, depth = 0.62 } | { side, at, … })
//                  → { front: { mx, mz, facingMap }, behind: { mx, mz, facingMap }, top: COUNTER_H, collider }
//                  front faces the customers' way (+z of facingMap)
//     hearth({ side, at, kind = 'fire' | 'forge' | 'stove', w } | { mx, mz, facingMap, … })
//                  → { fire: { mx, mz, y }, front: { mx, mz, facingMap }, collider }   (a fire or forge on a
//                  side also raises a chimney through the roof)
//     cask({ mx, mz, facingMap, n = 1, lying = false, tiers = 1 } | { side, at, … }) → { collider }
//     rack({ mx, mz, facingMap, w = 1.4, with = 'wine' } | { side, at, … }) → { collider }
//                  with: 'wine' | 'blades' | 'plate' | 'tools' | 'coats' | 'staves' | 'ropes' (a props rack) |
//                  'shelf' | 'mixed' | 'jars' | 'books' | 'boxes' | 'scrolls' (a props shelf)
//     lantern({ mx, mz, y, hung = true } | { side, at, y = 2.1 })              (no collider)
//     stair({ side, at, width = 1.1, steps = 10 }) → { foot: { mx, mz, facingMap }, door: { mx, mz, y }, top,
//                  collider } — climbs toward the wall to a SHUT door: drawn, never walked (one collider over it)
//     door({ side, at, width = 1.0, height = 2.1 }) → { mx, mz, facingMap }     a shut door drawn on a wall
//     hatch({ side, at, width = 1.4, sill = 1.0, head = 1.9 }) → { mx, mz, facingMap }   a kitchen hatch
//     sign({ side, at, pictogram = 'none', y = 2.9 })    a board on a bracket outside (in the shell)
//     nameBoard({ side, at, pictogram = 'none', field, frame, width = 2.2 })   the house's name board: flat on the
//                  wall over a door (at: its middle, as sign's), its own field color, the picture big on it, no
//                  lettering (in the shell; 5-12). It sits between the door's lintel and the string course
//     finish()     builds furn, once
//     near(playerPos) → bool   WORLD { x, z }: shows furn within 12 of the record's rect (inside too) and hides
//                  it beyond 16 (an open-sided room: 40 and 46); nothing before finish()
//     setGlow(k)   0 day … 1 night: the room material's emissive = glow × k (a vault: constant); safe before
//                  finish() and kept after
//     audit() → [fault strings]   stands clear of every solid by ≥ 0.4, off every other chair by ≥ 0.4, and
//                  inside; seats inside; ≤ 40 colliders,
//                  shell ≤ 1,200 triangles (inside included), furn ≤ 4,000 (once finished), its top ≤ 14
//     stats() → { shellTris, furnTris, colliders, halos, furnObjects, finished, seats }
//     material     the room's one Lambert material (furn and shellInside wear it); height, ceilY, vault, open,
//                  doorways
//   }
// Exports beside raiseRoom: SEAT_H, TABLE_H, COUNTER_H, WALL_T, DOOR_H, STOREY, NEAR, GLOW, VAULT_GLOW, BUDGET,
// ROOM_STONE, ROOM_STYLES, PICTOGRAMS. Bad input throws (an unknown side, an opening that does not fit or meets
// another, a vault with windows or an open side, a vault too low for a door, a stair with no room for its door, a
// hearth, stair, door or hatch against the open side, a bad emissive or chimney),
// and raiseRoom checks all of its spec BEFORE its first write, so a throw leaves the kit's stores as they were.
//
// SEATS: every seat's top is SEAT_H above the floor (R26) — chair, bench, stool — and its data carries no height;
// each seat is a slab SEAT_SLAB (0.12) deep below that top (R30), so a seated man's hem never shows under it.
// A table's top is TABLE_H: forearm height for the seated pose the university's desks use (seat 0.29 behind the
// edge, the top 0.30 over the seat). The site registers each seat itself: kit.spot AT the stand point, with
// seat: { mx, mz, facingMap } (R24). A stand point is chosen when its table or bench is set down, clear by
// ≥ 0.45 of every solid the room has THEN (walls and what was set down before), and 0.5 from every seat set down
// before it: so set the solid things — counter, hearth, casks, racks, stair, put({ solid }) — down BEFORE the
// tables, and ask room.audit() (the rooms bench does) — it names any stand a later solid came too near, and any
// stand ON another seat's chair (a table jammed against a wall leaves its wall-side seats nowhere else to stand).
// THE MAN: a table is one circle (square r 0.6, round r + 0.05) or, long, one turned rect (benches inside it);
// chairs and stools have none. He walks in at y 0: nothing here is a step or a floor he stands on.
// LOOKS: no light is ever added; a flame is a bright face and a halo (a point of one additive Points cloud). The
// floor he sees is 0.05 above y 0; floorY and every collider stay at 0. The room's material is drawn with
// polygonOffset(0, −2): a constant nudge, NO factor — a factor pulls a face nearer by its own depth slope, and a
// level face (a rail's top, a sill, a door's head, the lid) seen edge-on from the street has a slope so steep that
// it was pulled through the 0.5 of stone before it: a 1-px line across the front of every room at night (review
// finding 5-8, R43; the floor's line along the walls' feet before it, LOOK-CHECK 2026-12-15). The inside faces
// stand LINING (0.02) in from the stone's, and against() measures from them. The glow (setGlow) is the room
// material's emissive, as the brief has it; its shader (tintGlow) wears it in the color of the surface it falls
// on, a little brighter on what looks up, so a lamp-lit room keeps its shapes.
// CHANCE: every piece draws its own stream, kit.rng(hash of the room's id, the piece and its place).
// NO WORDS: nothing here is read by the player (a sign's picture is drawn; there is no lettering).

// the room's material's depth nudge (see LOOKS above): units only — never a factor (review finding 5-8, R43)
export const ROOM_OFFSET = { factor: 0, units: -2 };
export const SEAT_H = 0.46; // R26: the top of every seat; folk's and the player's seated poses use the same number
export const TABLE_H = 0.76; // SEAT_H + 0.30, the university desk's top over its chair
// RULINGS R30: every seat is a slab this deep below its top, so a seated man's hem (0.115 below the top) never shows
// under it (was 0.05 a chair and stool, 0.06 a bench; the integration, 2026-12-14). Its legs stand inside it.
const SEAT_SLAB = 0.12;
export const COUNTER_H = 1.05;
export const WALL_T = 0.5;
export const DOOR_H = 2.2; // a doorway's head: kit.doorway's lintel starts here
export const STOREY = 3.0; // a storey over the room (faces only)
export const NEAR = { show: 12, hide: 16, openShow: 40, openHide: 46 };
export const GLOW = [0.3, 0.2, 0.1];
export const VAULT_GLOW = [0.34, 0.22, 0.1];
export const BUDGET = { shellTris: 1200, furnTris: 4000, colliders: 40 };

// The city's stone, as the shell wears it: the ONLY place its colors are read from. RULINGS R24: each is taken
// from FACES's PALETTE (faces.js; both are in the lazy chunk), so a room's shell beside a terrace is one stone — the
// keys FACES's report gives (the integration, 2026-12-14). `lid` and `cap` stay the room kit's own, as FACES asked.
export const ROOM_STONE = {
  wall: PALETTE.wall, // the ground storey's face
  wallUpper: PALETTE.walls[2], // the storeys over it
  inner: PALETTE.wallDark, // the stone inside (seen while furn is hidden)
  plinth: PALETTE.plinth,
  quoin: PALETTE.quoin,
  band: PALETTE.band, // string course, cornice, door surrounds
  sill: PALETTE.trim,
  roof: PALETTE.roof,
  roofCourse: PALETTE.roofs[2],
  ridge: PALETTE.ridge,
  timber: PALETTE.timber, // the beam over an open side
  shutter: PALETTE.shutters[3],
  glass: PALETTE.glass,
  lid: 0x6d6b68, // the underside of the room's ceiling, seen through a door from afar
  chimney: PALETTE.chimney,
  cap: 0xa3a19b,
};

// The inside: warm tavern and workshop colors. A spec's style may be one of these names, or an object laid
// over one.
const BASE_STYLE = {
  floor: 'planks', floorA: 0x8a6440, floorB: 0x76553a, plaster: 0xe4d6ba, wainscot: 0x6e4a2e, ceiling: 0xcfc7b8,
  beam: 0x5a3c26, wood: 0x8a5e3a, woodDark: 0x5e3e26, woodLight: 0xb08458, cloth: 0x9c3a30, metal: 0x55575c,
  brass: 0xb8913a, stone: 0x9a948a, soot: 0x2a2420, board: 0x5e3e26, ink: 0xead9b0, accent: 0xc9a24a,
  flame: 0xffb04a, ember: 0xff6a2a, pewter: 0x9a9c9e, crock: 0xc9b89a,
};
export const ROOM_STYLES = {
  tavern: { ...BASE_STYLE },
  dining: { ...BASE_STYLE, floor: 'flags', floorA: 0xb89a78, floorB: 0xa3876a, plaster: 0xeee2c8, wainscot: 0x7a5236, ceiling: 0xdcd6ca, cloth: 0xe8e0d0 },
  workshop: { ...BASE_STYLE, floor: 'flags', floorA: 0x7c766c, floorB: 0x6a645b, plaster: 0xcfc2a8, wainscot: 0x5a4a3a, ceiling: 0x9a9286, beam: 0x4a3626 },
  cellar: { ...BASE_STYLE, floor: 'flags', floorA: 0x7a7266, floorB: 0x686156, plaster: 0xb0a698, wainscot: 0x8e8478, ceiling: 0xa49a8c, beam: 0x857b6e },
};
export const PICTOGRAMS = ['none', 'anvil', 'mug', 'plate', 'helm', 'horseshoe', 'gear', 'goose', 'pie', 'bowl', 'ladle', 'sword'];

const PI = Math.PI;
const SIDES = {
  n: { f: PI, out: [0, 0, -1], along: [1, 0, 0] },
  s: { f: 0, out: [0, 0, 1], along: [1, 0, 0] },
  e: { f: PI / 2, out: [1, 0, 0], along: [0, 0, 1] },
  w: { f: -PI / 2, out: [-1, 0, 0], along: [0, 0, 1] },
};
const SILL_Y = 0.95;
const HEAD_Y = 2.15;
const FLOOR_Y = 0.05;
const LINING = 0.02; // the inside faces (furn) stand this far in from the stone's
// a ground window's glazing bars (R35, R37): outside, this far out from the wall's face (proud of the open shutters
// at −0.03); inside, BARS_PROUD in front of the lining — never set back in the reveal, where a jamb hides an upright
const BARS_OUT = -0.035;
const BARS_PROUD = 0.012;
const FLAME_BOOST = 1.7;
const MAX_TOP = 14; // DESIGN §1: no building in a street he walks is over 14 high (audit() names a room that is)

// one material for every shell (it never glows); both its sides cast, so a facade throws its whole shadow
const SHELL_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, shadowSide: THREE.DoubleSide });
SHELL_MAT.name = 'room-shell';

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
uniform float uDim;
varying vec3 vTint;
void main() {
  float a = texture2D(map, gl_PointCoord).a;
  gl_FragColor = vec4(vTint * a * uDim, 1.0);
}`;

// The room's glow wears the color of what it falls on: the emissive (the knob setGlow turns, as the brief has
// it) is multiplied in the shader by the surface's own vertex color and a little more on faces that look up, so
// a lamp-lit room keeps its colors and its shapes instead of one flat wash. Still a MeshLambertMaterial; one
// program for every room. `plain`: a material with no vertex colors (a few of the player's own pieces) wears it in
// its own color instead (diffuseColor: the color, times the vertex color where there is one), its own program.
const GLOW_GAIN = 2.6;
function tintGlow(mat, plain = false) {
  const own = plain ? 'diffuseColor.rgb' : 'vColor.rgb';
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      {
        vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        float up = dot(normal, upV);
        totalEmissiveRadiance *= ${own} * (${GLOW_GAIN.toFixed(2)} * (0.68 + 0.32 * up));
      }`
    );
  };
  mat.customProgramCacheKey = () => (plain ? 'roomkit-glow-plain' : 'roomkit-glow');
}

// ----- small sure things -----
const fail = (msg) => {
  throw new Error(`roomkit: ${msg}`);
};
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const need = (v, what) => (isNum(v) ? v : fail(`${what} must be a number (got ${v})`));
function hash32(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
const _col = new THREE.Color();
const rgbCache = new Map();
function rgbOf(hex, k = 1) {
  const key = hex * 8 + k;
  let v = rgbCache.get(key);
  if (!v) {
    _col.setHex(hex);
    v = [_col.r * k, _col.g * k, _col.b * k];
    rgbCache.set(key, v);
  }
  return v;
}
// a hex color made lighter (k > 1) or darker (k < 1)
function shade(hex, k) {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((hex >> 8) & 255) * k));
  const b = Math.min(255, Math.round((hex & 255) * k));
  return (r << 16) | (g << 8) | b;
}

// A soup of triangles with a color on every vertex. quad() turns its four corners so that the face looks along
// the normal it is told (so nothing here hangs on getting a winding right by hand).
class Soup {
  constructor() {
    this.pos = [];
    this.col = [];
  }
  get tris() {
    return this.pos.length / 9;
  }
  raw(x, y, z, rgb) {
    this.pos.push(x, y, z);
    this.col.push(rgb[0], rgb[1], rgb[2]);
  }
  tri(a, b, c, n, hex, k = 1) {
    const rgb = rgbOf(hex, k);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const dot = (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2];
    const order = dot >= 0 ? [a, b, c] : [a, c, b];
    for (const p of order) this.raw(p[0], p[1], p[2], rgb);
  }
  quad(a, b, c, d, n, hex, k = 1) {
    this.tri(a, b, c, n, hex, k);
    this.tri(a, c, d, n, hex, k);
  }
  geometry() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    geo.computeBoundingBox();
    return geo;
  }
}

// A piece's own frame on the map: local x, y, z (front +z) → map; facing f turns it as three.js rotation.y does.
function frame(mx, mz, f = 0, y = 0) {
  const c = Math.cos(f);
  const s = Math.sin(f);
  return {
    mx, mz, f, y,
    p: (lx, ly, lz) => [mx + lx * c + lz * s, y + ly, mz - lx * s + lz * c],
    n: (nx, ny, nz) => [nx * c + nz * s, ny, -nx * s + nz * c],
  };
}
const BOX_FACES = [
  [[1, 0, 0], [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]]],
  [[-1, 0, 0], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]],
  [[0, 1, 0], [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]]],
  [[0, -1, 0], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]],
  [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]],
  [[0, 0, -1], [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]],
];
// a box in a frame: centre (cx, cy, cz), size (sx, sy, sz); skip: faces left out ('-y' the bottom, …)
function box(soup, F, cx, cy, cz, sx, sy, sz, hex, skip = '-y', k = 1) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  for (const [n, corners] of BOX_FACES) {
    const name = `${n[0] + n[1] + n[2] > 0 ? '+' : '-'}${n[0] ? 'x' : n[1] ? 'y' : 'z'}`;
    if (skip && skip.includes(name)) continue;
    const pts = corners.map(([a, b, c]) => F.p(cx + a * hx, cy + b * hy, cz + c * hz));
    soup.quad(pts[0], pts[1], pts[2], pts[3], F.n(n[0], n[1], n[2]), hex, k);
  }
}
// a round of n sides about an axis in a frame: axis 'y' from y0 up `len`; 'x' or 'z' centred on c; r0 → r1
function round(soup, F, axis, c, r0, r1, len, n, hex, { caps = true, start = 0, k = 1, capHex = hex } = {}) {
  const at = (t, r, i) => {
    const a = start + (i / n) * 2 * PI;
    const u = Math.cos(a) * r;
    const v = Math.sin(a) * r;
    if (axis === 'y') return [c[0] + u, c[1] + t, c[2] + v];
    if (axis === 'x') return [c[0] + t, c[1] + u, c[2] + v];
    return [c[0] + u, c[1] + v, c[2] + t];
  };
  const t0 = axis === 'y' ? 0 : -len / 2;
  const t1 = axis === 'y' ? len : len / 2;
  const axisN = axis === 'y' ? [0, 1, 0] : axis === 'x' ? [1, 0, 0] : [0, 0, 1];
  for (let i = 0; i < n; i++) {
    const a = start + ((i + 0.5) / n) * 2 * PI;
    const u = Math.cos(a);
    const v = Math.sin(a);
    const side = axis === 'y' ? [u, 0, v] : axis === 'x' ? [0, u, v] : [u, v, 0];
    const p = [at(t0, r0, i), at(t0, r0, i + 1), at(t1, r1, i + 1), at(t1, r1, i)].map((q) => F.p(q[0], q[1], q[2]));
    if (r1 <= 1e-6) soup.tri(p[0], p[1], p[2], F.n(...side), hex, k);
    else soup.quad(p[0], p[1], p[2], p[3], F.n(...side), hex, k);
  }
  if (!caps) return;
  for (const [t, r, sgn] of [[t1, r1, 1], [t0, r0, -1]]) {
    if (r <= 1e-6 || (sgn < 0 && axis === 'y')) continue; // (a post's foot stands on the floor)
    const mid = axis === 'y' ? [c[0], c[1] + t, c[2]] : axis === 'x' ? [c[0] + t, c[1], c[2]] : [c[0], c[1], c[2] + t];
    const m = F.p(mid[0], mid[1], mid[2]);
    for (let i = 0; i < n; i++) {
      const p = at(t, r, i);
      const q = at(t, r, i + 1);
      soup.tri(m, F.p(p[0], p[1], p[2]), F.p(q[0], q[1], q[2]), F.n(axisN[0] * sgn, axisN[1] * sgn, axisN[2] * sgn), capHex, k);
    }
  }
}

// Fold a prop (a Group from props.js, set where it stands) into the soup and the halos: its meshes' triangles
// with their colors (a flame's brighter), its 'halo' sprites as points.
const _v = new THREE.Vector3();
function foldProp(obj, soup, halos) {
  obj.updateMatrixWorld(true);
  obj.traverse((o) => {
    if (o.isSprite) {
      if (o.name === 'halo') {
        o.getWorldPosition(_v);
        const c = o.material.color;
        const op = o.userData.opacity ?? o.material.opacity ?? 0.5;
        halos.push({ x: _v.x, y: _v.y, z: _v.z, rgb: [c.r * op, c.g * op, c.b * op], size: o.scale.x });
      }
      return;
    }
    if (!o.isMesh || Array.isArray(o.material)) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    const p = geo.attributes.position;
    const vc = o.material.vertexColors ? geo.attributes.color : null;
    const base = o.material.color ?? new THREE.Color(1, 1, 1);
    const k = o.userData.glow ? FLAME_BOOST : 1;
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      const r = base.r * (vc ? vc.getX(i) : 1) * k;
      const g = base.g * (vc ? vc.getY(i) : 1) * k;
      const b = base.b * (vc ? vc.getZ(i) : 1) * k;
      soup.raw(_v.x, _v.y, _v.z, [r, g, b]);
    }
    if (geo !== o.geometry) geo.dispose();
  });
}

// the rects that cover span × band less the openings (each { u0, u1, y0, y1 }, inside the span)
function cut([a, b], [y0, y1], openings) {
  const out = [];
  let u = a;
  const ops = openings.filter((o) => o.u1 > a && o.u0 < b && o.y1 > y0 && o.y0 < y1).sort((p, q) => p.u0 - q.u0);
  for (const o of ops) {
    const u0 = Math.max(a, o.u0);
    const u1 = Math.min(b, o.u1);
    if (u0 > u + 1e-6) out.push([u, u0, y0, y1]);
    if (o.y1 < y1 - 1e-6) out.push([u0, u1, Math.max(y0, o.y1), y1]);
    if (o.y0 > y0 + 1e-6) out.push([u0, u1, y0, Math.min(y1, o.y0)]);
    u = Math.max(u, u1);
  }
  if (b > u + 1e-6) out.push([u, b, y0, y1]);
  return out;
}
// a span less some ranges [u0, u1]
function less([a, b], ranges) {
  const out = [];
  let u = a;
  for (const [r0, r1] of [...ranges].sort((p, q) => p[0] - q[0])) {
    if (r0 > u + 1e-6) out.push([u, Math.min(b, r0)]);
    u = Math.max(u, r1);
  }
  if (b > u + 1e-6) out.push([u, b]);
  return out;
}

// ----- pictograms: shapes on a board's face, in its own (p across, q up) of about ±0.42 × ±0.27 -----
// ['r', cx, cy, w, h, tone] a rect · ['g', cx, cy, r, n, from, to, sx, tone] part of a round (turns) · ['t', ...6, tone]
const PICTO = {
  none: [],
  anvil: [['r', 0, 0.08, 0.44, 0.08], ['t', 0.22, 0.12, 0.22, 0.04, 0.36, 0.1], ['r', 0, -0.02, 0.14, 0.12], ['r', 0, -0.13, 0.34, 0.06], ['r', -0.02, 0.2, 0.2, 0.04, 'accent']],
  mug: [['r', -0.04, -0.02, 0.2, 0.3], ['r', 0.11, -0.02, 0.04, 0.18], ['r', 0.08, 0.06, 0.07, 0.04], ['r', 0.08, -0.1, 0.07, 0.04], ['r', -0.04, 0.16, 0.24, 0.07, 'accent']],
  plate: [['g', 0, 0, 0.21, 10, 0, 1, 1], ['g', 0, 0, 0.14, 10, 0, 1, 1, 'accent'], ['r', -0.3, 0, 0.03, 0.32], ['r', 0.3, 0, 0.03, 0.32]],
  helm: [['g', 0, -0.02, 0.18, 8, 0, 0.5, 1], ['r', 0, -0.1, 0.36, 0.16], ['r', 0, -0.06, 0.26, 0.03, 'accent'], ['t', 0.04, 0.14, 0.1, 0.1, 0.03, 0.09, 'accent']],
  horseshoe: [['r', -0.1, 0.02, 0.07, 0.3], ['r', 0.1, 0.02, 0.07, 0.3], ['g', 0, -0.12, 0.135, 8, 0.5, 1, 1], ['g', 0, -0.12, 0.065, 8, 0.5, 1, 1, 'board']],
  gear: [['g', 0, 0, 0.15, 8, 0, 1, 1], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ['g', Math.cos((i * PI) / 4) * 0.18, Math.sin((i * PI) / 4) * 0.18, 0.05, 4, 0.125, 1.125, 1]), ['g', 0, 0, 0.05, 8, 0, 1, 1, 'accent']],
  goose: [['g', -0.04, -0.08, 0.12, 8, 0, 1, 1.5], ['r', 0.12, 0.05, 0.05, 0.2], ['g', 0.13, 0.16, 0.05, 6, 0, 1, 1], ['t', 0.17, 0.17, 0.17, 0.13, 0.25, 0.15, 'accent'], ['g', -0.12, 0.17, 0.03, 6, 0, 1, 1, 'accent'], ['g', -0.02, 0.22, 0.03, 6, 0, 1, 1, 'accent'], ['g', -0.24, 0.12, 0.03, 6, 0, 1, 1, 'accent']],
  pie: [['g', 0, -0.02, 0.24, 10, 0.5, 1, 1], ['r', 0, -0.01, 0.5, 0.05, 'accent'], ['r', -0.08, 0.12, 0.03, 0.1], ['r', 0.06, 0.14, 0.03, 0.12]],
  bowl: [['g', 0, 0.03, 0.22, 10, 0.5, 1, 1], ['r', 0, 0.03, 0.48, 0.04, 'accent'], ['r', 0, -0.2, 0.14, 0.04], ['r', -0.06, 0.14, 0.03, 0.12], ['r', 0.06, 0.16, 0.03, 0.12]],
  ladle: [['r', 0.02, 0.08, 0.035, 0.34], ['g', 0.02, -0.1, 0.11, 8, 0.5, 1, 1], ['r', 0.02, -0.1, 0.24, 0.03, 'accent']],
  sword: [['r', 0, 0.06, 0.05, 0.34, 'accent'], ['t', -0.025, 0.23, 0.025, 0.23, 0, 0.27, 'accent'], ['r', 0, -0.12, 0.18, 0.035], ['r', 0, -0.18, 0.035, 0.09], ['g', 0, -0.235, 0.03, 6, 0, 1, 1]],
};

// ======================================================================================================
// RULINGS R37 (the polish): A FIGURE IN A LAMP-LIT ROOM AFTER DARK. The city's handle (citykit.js) dresses a
// townsfolk figure standing in one of its rooms by night in indoorWear(its own material, k): a copy of it whose
// emissive is the rooms' own GLOW × k worn in the figure's own colors (tintGlow, as a room's walls wear theirs) —
// so a man at a lit table reads as a man, not a dark cut-out. No light is added; out of a room, or by day, the
// figure wears its own material again (a figure outside the city's rooms never changes). One copy a material.
// The player and the club's duelist wear it too (citykit.js warmFigures): the player's baked pieces are
// vertex-colored like a figure's, a few are plain (tintGlow's `plain`). A copy is never shared (bake() folds only
// `shared` materials); ownWear(copy) is the material it was copied from, ownWear(anything else) the thing itself.
const indoor = new WeakMap(); // own material → its copy (weak: a duelist's own cloth goes with him)
const copied = new WeakMap(); // copy → its own material
export function indoorWear(base, k) {
  base = ownWear(base);
  let m = indoor.get(base);
  if (!m) {
    m = base.clone();
    m.name = `${base.name}-indoor`;
    m.userData.shared = false;
    // The atlas contains the facial detail. Tint with the sampled skin and
    // garment as well as the dye, so faces stay legible in candlelight.
    tintGlow(m, !base.vertexColors || !!base.map);
    if (base.isMeshStandardMaterial && base.name === 'townsfolk') {
      const glow = m.onBeforeCompile;
      m.onBeforeCompile = (shader, renderer) => {
        base.onBeforeCompile(shader, renderer);
        glow(shader);
      };
      m.customProgramCacheKey = () => base.customProgramCacheKey() + '|indoor';
    }
    indoor.set(base, m);
    copied.set(m, base);
  }
  m.emissive.setRGB(GLOW[0] * k, GLOW[1] * k, GLOW[2] * k);
  return m;
}
export const ownWear = (m) => copied.get(m) ?? m;

// RULINGS R37 (b): A SITE'S STONE FOLDED INTO ONE DRAW. The city calls foldShells(kit.group) once a site's builder
// has returned (every sign and chimney is on by then: R19 — a shell is rebuilt only while its site is built, by
// sign() and hearth()). Every room shell standing in the group (SHELL_MAT, in the group's own frame) and every other
// plain stone mesh of the group (a Lambert of vertex colors, flat, casting, nothing else on it: a yard wall, a front)
// become ONE mesh in SHELL_MAT, 'martia-<site>-stone'; the shells' insides (each in its room's own glowing
// material) become ONE mesh too, 'martia-<site>-insides' (foldInsides below: each room still glows in its own color,
// read from its own material every frame), and group.userData.insides lists what draws them (the city hides it
// while he is far: R37 (a)). The rooms keep their `shell` and `shellInside` objects, out of the scene (audit()
// reads their geometry; setGlow still turns their materials). Nothing that moves or is shown and hidden is folded.
// → the folded mesh, or null.
export function foldShells(group) {
  const plain = (m) => m === SHELL_MAT || (m?.isMeshLambertMaterial && m.vertexColors && m.flatShading && !m.polygonOffset && !m.map && !m.transparent && m.side === THREE.FrontSide && m.emissive.getHex() === 0 && m.customProgramCacheKey === THREE.Material.prototype.customProgramCacheKey);
  const sign = (g) => (g.index ? 'i' : 'n') + Object.keys(g.attributes).sort().map((k) => `${k}${g.attributes[k].itemSize}`).join(',');
  const shells = group.children.filter((o) => o.isMesh && o.material === SHELL_MAT && o.visible);
  if (!shells.length) return null;
  const want = sign(shells[0].geometry);
  const stone = group.children.filter((o) => o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.visible && o.castShadow && plain(o.material) && sign(o.geometry) === want && (shells.includes(o) || o.children.length === 0));
  if (stone.length < 2) return null;
  const geos = stone.map((o) => {
    if (o.matrixAutoUpdate) o.updateMatrix();
    return o.geometry.clone().applyMatrix4(o.matrix);
  });
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) return null;
  const mesh = new THREE.Mesh(merged, SHELL_MAT);
  mesh.name = `${group.name}-stone`;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  const insides = [];
  for (const o of stone) {
    for (const inside of [...o.children]) {
      group.add(inside); // (a shell's inside: identity in the shell, as in the group)
      insides.push(inside);
    }
    group.remove(o);
  }
  group.add(mesh);
  // (a site's plain floors laid over the ground with the rooms' own depth nudge — the smithy's yard — draw with the
  // insides: their glow is none. One laid with a factor as well joins them too, and is drawn at the rooms' offset,
  // with none: 5-8)
  const m0 = insides[0]?.material;
  const laid = (o) => {
    const m = o.material;
    return o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.visible && !o.castShadow && o.children.length === 0 && !insides.includes(o) && m?.isMeshLambertMaterial && m.vertexColors && m.flatShading && m.polygonOffset && m.polygonOffsetFactor <= 0 && m.polygonOffsetUnits === m0.polygonOffsetUnits && !m.map && !m.transparent && m.side === THREE.FrontSide && m.emissive.getHex() === 0 && m.customProgramCacheKey === THREE.Material.prototype.customProgramCacheKey;
  };
  const floors = m0 ? group.children.filter(laid) : [];
  group.userData.insides = foldInsides(group, insides, floors);
  return mesh;
}

// RULINGS R37 (b): THE ROOMS' INSIDES OF A SITE IN ONE DRAW. Each room's inside faces wear its own material (its
// glow, set by setGlow, in its own color: a restaurant's is its own). Folded, each vertex carries its room's number
// (`roomIx`) and the one material reads every room's emissive from that room's own material each time it is drawn
// (uniform uGlow[], the very Color objects setGlow turns), wearing it as tintGlow does: the same pixels, one draw.
// The insides must share one kind of geometry and stand at the group's identity (as a shell's inside does); else
// they are left as they were. `floors` (plain, unlit, the same depth offset) join them with no glow (a black one).
// While the eye is in one of the site's rooms the city kit draws them first (citykit.js insidesFirst, R37: the
// frame's milliseconds); their depth nudge (the rooms' polygonOffset units) puts them nearer than any face they lie
// on, so the order never decides a pixel.
// → the meshes that draw the insides now.
function foldInsides(group, insides, floors = []) {
  const sign = (g) => (g.index ? 'i' : 'n') + Object.keys(g.attributes).sort().map((k) => `${k}${g.attributes[k].itemSize}`).join(',');
  const parts = [...insides, ...floors];
  const ok = parts.length >= 2 && parts.every((o) => o.isMesh && o.material?.isMeshLambertMaterial && o.material.vertexColors && !o.castShadow && o.geometry.attributes.position?.count > 0 && sign(o.geometry) === sign(parts[0].geometry));
  if (!ok) return insides;
  const geos = parts.map((o, i) => {
    if (o.matrixAutoUpdate) o.updateMatrix();
    const g = o.geometry.clone().applyMatrix4(o.matrix);
    g.setAttribute('roomIx', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(i), 1));
    return g;
  });
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) return insides;
  const m0 = parts[0].material;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: m0.polygonOffsetFactor, polygonOffsetUnits: m0.polygonOffsetUnits });
  mat.name = `${group.name}-insides`;
  // (the rooms' own emissive Colors: read, never written, here; a floor's is none)
  const glows = parts.map((o) => (insides.includes(o) ? o.material.emissive : new THREE.Color(0, 0, 0)));
  const n = glows.length;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = { value: glows };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float roomIx;\nvarying float vRoom;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoom = roomIx;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vRoom;\nuniform vec3 uGlow[${n}];`).replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      {
        vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        float up = dot(normal, upV);
        totalEmissiveRadiance = uGlow[int(vRoom + 0.5)] * diffuseColor.rgb * (${GLOW_GAIN.toFixed(2)} * (0.68 + 0.32 * up));
      }`
    );
  };
  mat.customProgramCacheKey = () => `roomkit-glow-${n}`;
  const mesh = new THREE.Mesh(merged, mat);
  mesh.name = `${group.name}-insides`;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  for (const o of parts) group.remove(o);
  group.add(mesh);
  return [mesh];
}

export function raiseRoom(kit, spec = {}) {
  if (!kit || typeof kit.rect !== 'function' || typeof kit.doorway !== 'function') fail('raiseRoom needs a city kit (citykit.createKit)');
  const { id, doors = [], open = null, windows = [], peace = true, vault = false, emissive, roof = 'gable', chimneys = [], upperWindows = true, paint = null } = spec;
  if (typeof id !== 'string' || !id) fail('a room needs an id');
  const x0 = need(spec.x0, 'x0'), x1 = need(spec.x1, 'x1'), z0 = need(spec.z0, 'z0'), z1 = need(spec.z1, 'z1');
  if (!(x1 - x0 >= 3 && z1 - z0 >= 3)) fail(`room '${id}' must be at least 3 × 3 (its rect is the outer footprint)`);
  const H = need(spec.height ?? (vault ? 4.2 : 3.4), 'height');
  if (H < 2.8 || H > 6) fail(`room '${id}': height ${H} is not between 2.8 and 6`);
  const storeys = spec.storeysAbove ?? 1;
  if (![0, 1, 2].includes(storeys)) fail(`room '${id}': storeysAbove must be 0, 1 or 2`);
  if (open !== null && !SIDES[open]) fail(`room '${id}': open must be a side 'n' | 's' | 'e' | 'w'`);
  if (vault && (open !== null || windows.length)) fail(`room '${id}': a vault has no windows and no open side`);
  if (roof !== 'gable' && roof !== 'flat') fail(`room '${id}': roof must be 'gable' or 'flat'`);
  const styleBase = ROOM_STYLES[typeof spec.style === 'string' ? spec.style : vault ? 'cellar' : open ? 'workshop' : 'tavern'];
  if (!styleBase) fail(`room '${id}': no style '${spec.style}'`);
  const style = typeof spec.style === 'object' && spec.style ? { ...styleBase, ...spec.style } : styleBase;
  // the house's own shutters (5-12): only the shutter color may be its own; the stone stays the city's (R24)
  if (paint !== null && (typeof paint !== 'object' || (paint.shutter !== undefined && !Number.isInteger(paint.shutter)))) fail(`room '${id}': paint is { shutter: a hex }`);
  const stone = paint?.shutter !== undefined ? { ...ROOM_STONE, shutter: paint.shutter } : ROOM_STONE;

  const T = WALL_T;
  const ix0 = x0 + T, ix1 = x1 - T, iz0 = z0 + T, iz1 = z1 - T;
  const E = H + STOREY * storeys; // the eave
  const longX = x1 - x0 >= z1 - z0;
  const halfShort = (longX ? z1 - z0 : x1 - x0) / 2;
  const rise = roof === 'gable' ? Math.min(3.6, halfShort * 0.7) : 0;
  const R = E + rise; // the ridge
  // the vault: a segmental barrel along the long axis
  const vHalf = (longX ? iz1 - iz0 : ix1 - ix0) / 2;
  const vRise = vault ? Math.min(1.5, vHalf * 0.5) : 0;
  const spring = H - vRise;
  const vRho = vault ? (vHalf * vHalf + vRise * vRise) / (2 * vRise) : 0;
  const vYc = spring + vRise - vRho;
  const archY = (w) => (vault ? vYc + Math.sqrt(Math.max(0, vRho * vRho - w * w)) : H); // the vault's height w off its axis
  // the ceiling's height over a MAP spot of the room (the vault's arc there, else the flat ceiling)
  const ceilingAt = (mx, mz) => (vault ? archY(longX ? mz - (z0 + z1) / 2 : mx - (x0 + x1) / 2) : H);
  const ceilY = vault ? spring + 0.6 * vRise : H - 0.2;
  const innerW = ix1 - ix0, innerD = iz1 - iz0;
  const camDist = Math.min(3.2, Math.max(1.8, 0.32 * Math.min(innerW, innerD)));

  // a point on a side's wall: u along it (MAP x for n/s, z for e/w), y up, d in from its outer face
  const P = (side, u, y, d) => {
    if (side === 'n') return [u, y, z0 + d];
    if (side === 's') return [u, y, z1 - d];
    if (side === 'e') return [x1 - d, y, u];
    return [x0 + d, y, u];
  };
  const outerSpan = (side) => (side === 'n' || side === 's' ? [x0, x1] : [z0, z1]);
  const innerSpan = (side) => (side === 'n' || side === 's' ? [ix0, ix1] : [iz0, iz1]);
  const neg = (n) => [-n[0], -n[1], -n[2]];
  const intoF = (side) => {
    const f = SIDES[side].f + PI;
    return f > PI ? f - 2 * PI : f;
  };
  const sideOf = (side) => SIDES[side] ?? fail(`room '${id}': no side '${side}' (n, s, e or w)`);
  // a piece that needs a wall behind it (a hearth and its chimney, a stair's shut door, a door, a hatch)
  const wallSide = (side, what) => {
    sideOf(side);
    if (side === open) fail(`room '${id}': a ${what} against the open side ${side} (there is no wall there)`);
  };
  // a vault's doorway must come under its barrel: the spring at least a door's head (+ 0.1) over the floor
  if (vault && doors.length && spring < DOOR_H + 0.1) fail(`room '${id}': a vault this low (its spring ${spring.toFixed(2)}) has no room for a door of ${DOOR_H}: raise its height`);
  const isGableSide = (side) => roof === 'gable' && (longX ? side === 'e' || side === 'w' : side === 'n' || side === 's');

  // ----- the openings, checked -----
  const openings = { n: [], s: [], e: [], w: [] };
  const addOpening = (side, o) => {
    const [a, b] = innerSpan(side);
    if (o.u0 < a + 0.3 - 1e-6 || o.u1 > b - 0.3 + 1e-6) fail(`room '${id}': a ${o.kind} on side ${side} at ${(o.u0 + o.u1) / 2} does not fit in the wall`);
    for (const p of openings[side]) if (o.u0 < p.u1 + 0.3 && o.u1 > p.u0 - 0.3) fail(`room '${id}': two openings meet on side ${side}`);
    openings[side].push(o);
    return o;
  };
  const doorList = [];
  for (const d of doors) {
    sideOf(d.side);
    if (d.side === open) fail(`room '${id}': a door on its open side`);
    const [a, b] = innerSpan(d.side);
    const at = d.at ?? (a + b) / 2;
    const width = d.width ?? 1.6;
    need(at, 'door.at');
    if (!(width >= 1.0)) fail(`room '${id}': a door must be at least 1.0 wide`);
    doorList.push(addOpening(d.side, { kind: 'door', side: d.side, at, width, u0: at - width / 2, u1: at + width / 2, y0: 0, y1: DOOR_H }));
  }
  if (open) {
    const [a, b] = innerSpan(open);
    openings[open].push({ kind: 'open', side: open, at: (a + b) / 2, width: b - a - 0.4, u0: a + 0.2, u1: b - 0.2, y0: 0, y1: DOOR_H });
  }
  for (const wdw of windows) {
    sideOf(wdw.side);
    if (wdw.side === open) fail(`room '${id}': a window on its open side`);
    const [a, b] = innerSpan(wdw.side);
    const at = wdw.at ?? (a + b) / 2;
    const width = wdw.width ?? 1.2;
    addOpening(wdw.side, { kind: 'window', side: wdw.side, at: need(at, 'window.at'), width, u0: at - width / 2, u1: at + width / 2, y0: SILL_Y, y1: HEAD_Y });
  }

  // the night glow and the chimneys, checked too BEFORE anything is written (a throw leaves the kit as it was)
  const glowAt = (() => {
    if (emissive === undefined || emissive === null) return vault ? VAULT_GLOW : GLOW;
    if (Array.isArray(emissive) && emissive.length === 3 && emissive.every(isNum)) return emissive;
    if (isNum(emissive)) return [((emissive >> 16) & 255) / 255, ((emissive >> 8) & 255) / 255, (emissive & 255) / 255];
    return fail(`room '${id}': emissive must be [r, g, b] or a hex`);
  })();
  if (!Array.isArray(chimneys)) fail(`room '${id}': chimneys must be a list of { mx, mz }`);
  const stacks = chimneys.map((c) => ({ mx: need(c?.mx, 'chimney.mx'), mz: need(c?.mz, 'chimney.mz') }));

  // ----- the kit's writes, AT ONCE -----
  const written = []; // every collider this room wrote
  const solids = []; // the same at the ground, in MAP numbers: { mx, mz, r } | { mx, mz, hx, hz, f }
  const wallRect = (mx, mz, hx, hz) => {
    written.push(kit.rect(mx, mz, hx, hz, 0));
    solids.push({ mx, mz, hx, hz, f: 0 });
  };
  const doorways = [];
  const doorsOut = [];
  for (const side of ['n', 's', 'e', 'w']) {
    const gaps = openings[side].filter((o) => o.kind !== 'window');
    const span = side === 'n' || side === 's' ? [x0, x1] : [iz0, iz1];
    for (const [a, b] of less(span, gaps.map((o) => [o.u0, o.u1]))) {
      const mid = (a + b) / 2;
      const half = (b - a) / 2;
      if (side === 'n') wallRect(mid, z0 + T / 2, half, T / 2);
      else if (side === 's') wallRect(mid, z1 - T / 2, half, T / 2);
      else if (side === 'e') wallRect(x1 - T / 2, mid, T / 2, half);
      else wallRect(x0 + T / 2, mid, T / 2, half);
    }
    for (const o of gaps) {
      const [mx, , mz] = P(side, o.at, 0, T / 2);
      const dw = kit.doorway(mx, mz, o.u1 - o.u0, SIDES[side].f, { thick: T });
      written.push(dw.lintel);
      doorways.push(dw);
      const [ox, , oz] = P(side, o.at, 0, -1.0);
      const [nx, , nz] = P(side, o.at, 0, T + 1.0);
      doorsOut.push({ side, at: o.at, width: o.u1 - o.u0, open: o.kind === 'open', mx, mz, outside: { mx: ox, mz: oz, facingMap: intoF(side) }, inside: { mx: nx, mz: nz, facingMap: SIDES[side].f }, doorway: dw });
    }
  }
  // the sight boxes: each wall's solid runs (a window does not see through), and over each gap from its head
  const sideTop = (side) => (isGableSide(side) ? R : E + (roof === 'flat' ? 0.6 : 0));
  for (const side of ['n', 's', 'e', 'w']) {
    const gaps = openings[side].filter((o) => o.kind !== 'window');
    const span = side === 'n' || side === 's' ? [x0, x1] : [iz0, iz1];
    const boxOf = (a, b, base) => {
      const p = P(side, a, 0, 0);
      const q = P(side, b, 0, T);
      kit.sightBox({ x0: Math.min(p[0], q[0]), x1: Math.max(p[0], q[0]), z0: Math.min(p[2], q[2]), z1: Math.max(p[2], q[2]), top: sideTop(side), base });
    };
    for (const [a, b] of less(span, gaps.map((o) => [o.u0, o.u1]))) boxOf(a, b, 0);
    for (const o of gaps) boxOf(o.u0, o.u1, DOOR_H);
  }
  const record = kit.room({ id, x0: ix0, x1: ix1, z0: iz0, z1: iz1, ceilY, dist: camDist, peace, shut: !open }); // (shut: R37 (f))

  // ----- the room's own material: the shell's inside and the furnishing; its emissive is the night's glow -----
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: ROOM_OFFSET.factor, polygonOffsetUnits: ROOM_OFFSET.units });
  mat.name = `room-${id}`;
  mat.userData.floor = style.floor;
  tintGlow(mat, true);
  let glowK = 0;
  let haloMat = null;
  const applyGlow = () => {
    const k = vault ? 1 : glowK;
    mat.emissive.setRGB(glowAt[0] * k, glowAt[1] * k, glowAt[2] * k);
    if (haloMat) haloMat.uniforms.uDim.value = vault ? 1 : 0.35 + 0.65 * glowK;
  };
  applyGlow();

  // ----- the shell: built now, rebuilt when a sign, a name board or a chimney is added -----
  const signs = [];
  const boards = [];
  const shell = new THREE.Mesh(new THREE.BufferGeometry(), SHELL_MAT);
  shell.name = `room-${id}-shell`;
  shell.castShadow = true;
  shell.receiveShadow = true;
  shell.userData.room = id;
  shell.matrixAutoUpdate = false; // (it stands where the site's group puts it: the map's own numbers)
  // the shell's inside (its stone inside faces and the lid), a child of the shell, always drawn with it: it wears
  // the room's ONE material (the brief: "a room's shell-inside and furnishing wear ONE Lambert material"), so a
  // room seen through its door or windows from the street after dark glows warm even while furn is hidden
  const shellInside = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  shellInside.name = `room-${id}-shell-inside`;
  shellInside.castShadow = false; // (the outside faces throw the shadow)
  shellInside.receiveShadow = true;
  shellInside.matrixAutoUpdate = false;
  shell.add(shellInside);
  let shellTris = 0;

  // the roof's frame: a along the ridge, h across it from the middle
  const rc = longX ? (z0 + z1) / 2 : (x0 + x1) / 2;
  const [ra0, ra1] = longX ? [x0, x1] : [z0, z1];
  const rp = (a, h, y) => (longX ? [a, y, rc + h] : [rc + h, y, a]);
  const rn = (na, nh, ny) => (longX ? [na, ny, nh] : [nh, ny, na]);
  const roofY = (h) => R - (Math.min(Math.abs(h), halfShort) / halfShort) * rise;

  function buildShell() {
    const s = new Soup();
    const si = new Soup(); // the shell's INSIDE (the stone inside faces, the lid): it wears the room's material

    const strip = (side, ua, ub, ya, yb, dOut, dIn, hex, ends = true) => {
      const o = SIDES[side].out;
      const al = SIDES[side].along;
      s.quad(P(side, ua, ya, dOut), P(side, ub, ya, dOut), P(side, ub, yb, dOut), P(side, ua, yb, dOut), o, hex);
      s.quad(P(side, ua, yb, dOut), P(side, ub, yb, dOut), P(side, ub, yb, dIn), P(side, ua, yb, dIn), [0, 1, 0], hex, 1.06);
      if (ya > 0.01) s.quad(P(side, ua, ya, dOut), P(side, ub, ya, dOut), P(side, ub, ya, dIn), P(side, ua, ya, dIn), [0, -1, 0], hex, 0.8);
      if (!ends) return;
      s.quad(P(side, ua, ya, dOut), P(side, ua, yb, dOut), P(side, ua, yb, dIn), P(side, ua, ya, dIn), neg(al), hex, 0.92);
      s.quad(P(side, ub, ya, dOut), P(side, ub, yb, dOut), P(side, ub, yb, dIn), P(side, ub, ya, dIn), al, hex, 0.92);
    };
    for (const side of ['n', 's', 'e', 'w']) {
      const out = SIDES[side].out;
      const al = SIDES[side].along;
      const [oa, ob] = outerSpan(side);
      const [ia, ib] = innerSpan(side);
      const ops = openings[side];
      // the faces, out and in
      for (const [u0, u1, y0, y1] of cut([oa, ob], [0, H], ops)) s.quad(P(side, u0, y0, 0), P(side, u1, y0, 0), P(side, u1, y1, 0), P(side, u0, y1, 0), out, stone.wall);
      for (const [u0, u1, y0, y1] of cut([ia, ib], [0, H], ops)) si.quad(P(side, u0, y0, T), P(side, u1, y0, T), P(side, u1, y1, T), P(side, u0, y1, T), neg(out), stone.inner);
      if (E > H) s.quad(P(side, oa, H, 0), P(side, ob, H, 0), P(side, ob, E, 0), P(side, oa, E, 0), out, stone.wallUpper);
      if (isGableSide(side)) s.tri(P(side, oa, E, 0), P(side, ob, E, 0), P(side, (oa + ob) / 2, R, 0), out, stone.wallUpper);
      // the reveals: jambs, heads, sills
      for (const o of ops) {
        s.quad(P(side, o.u0, o.y0, 0), P(side, o.u0, o.y1, 0), P(side, o.u0, o.y1, T), P(side, o.u0, o.y0, T), al, stone.inner, 1.05);
        s.quad(P(side, o.u1, o.y0, 0), P(side, o.u1, o.y1, 0), P(side, o.u1, o.y1, T), P(side, o.u1, o.y0, T), neg(al), stone.inner, 1.05);
        s.quad(P(side, o.u0, o.y1, 0), P(side, o.u1, o.y1, 0), P(side, o.u1, o.y1, T), P(side, o.u0, o.y1, T), [0, -1, 0], stone.inner, 0.85);
        if (o.kind === 'window') s.quad(P(side, o.u0, o.y0, 0), P(side, o.u1, o.y0, 0), P(side, o.u1, o.y0, T), P(side, o.u0, o.y0, T), [0, 1, 0], stone.sill);
      }
      // the plinth (broken at each door), the string course at the room's head, the cornice at the eave
      const doorRanges = ops.filter((o) => o.kind !== 'window').map((o) => [o.u0, o.u1]);
      for (const [a, b] of less([oa - 0.05, ob + 0.05], doorRanges)) strip(side, a, b, 0, 0.35, -0.05, 0, stone.plinth);
      if (E > H) strip(side, oa - 0.06, ob + 0.06, H - 0.08, H + 0.08, -0.06, 0, stone.band, false);
      if (!isGableSide(side)) strip(side, oa - 0.12, ob + 0.12, E - 0.22, E, -0.12, 0, stone.band, false);
      if (roof === 'flat') {
        // a parapet: its face up from the eave, its coping, its inside
        s.quad(P(side, oa, E, 0), P(side, ob, E, 0), P(side, ob, E + 0.6, 0), P(side, oa, E + 0.6, 0), out, stone.wallUpper);
        s.quad(P(side, oa, E + 0.6, -0.05), P(side, ob, E + 0.6, -0.05), P(side, ob, E + 0.6, T), P(side, oa, E + 0.6, T), [0, 1, 0], stone.cap);
        const [pa, pb] = side === 'n' || side === 's' ? [x0, x1] : [z0 + T, z1 - T];
        s.quad(P(side, pa, E, T), P(side, pb, E, T), P(side, pb, E + 0.6, T), P(side, pa, E + 0.6, T), neg(out), stone.inner);
      }
      // the doors' surrounds; the windows' sills, shutters and bars
      for (const o of ops) {
        if (o.kind === 'door') {
          strip(side, o.u0 - 0.16, o.u0, 0.35, DOOR_H + 0.18, -0.05, 0, stone.band);
          strip(side, o.u1, o.u1 + 0.16, 0.35, DOOR_H + 0.18, -0.05, 0, stone.band);
          strip(side, o.u0 - 0.2, o.u1 + 0.2, DOOR_H, DOOR_H + 0.22, -0.07, 0, stone.band);
        } else if (o.kind === 'open') {
          // the beam the storeys stand on, seen from both sides
          const a = o.u0 - 0.1, b = o.u1 + 0.1, ya = DOOR_H, yb = DOOR_H + 0.32;
          s.quad(P(side, a, ya, -0.04), P(side, b, ya, -0.04), P(side, b, yb, -0.04), P(side, a, yb, -0.04), out, stone.timber);
          s.quad(P(side, a, ya, T + 0.04), P(side, b, ya, T + 0.04), P(side, b, yb, T + 0.04), P(side, a, yb, T + 0.04), neg(out), stone.timber);
          s.quad(P(side, a, ya, -0.04), P(side, b, ya, -0.04), P(side, b, ya, T + 0.04), P(side, a, ya, T + 0.04), [0, -1, 0], stone.timber, 0.8);
        } else {
          const w = o.u1 - o.u0;
          strip(side, o.u0 - 0.1, o.u1 + 0.1, o.y0 - 0.1, o.y0, -0.1, 0, stone.sill);
          s.quad(P(side, o.u0 - w / 2 - 0.05, o.y0, -0.03), P(side, o.u0 - 0.05, o.y0, -0.03), P(side, o.u0 - 0.05, o.y1, -0.03), P(side, o.u0 - w / 2 - 0.05, o.y1, -0.03), out, stone.shutter);
          s.quad(P(side, o.u1 + 0.05, o.y0, -0.03), P(side, o.u1 + w / 2 + 0.05, o.y0, -0.03), P(side, o.u1 + w / 2 + 0.05, o.y1, -0.03), P(side, o.u1 + 0.05, o.y1, -0.03), out, stone.shutter);
          // the glazing bars: two upright and one across at the middle — six lights. Each side's set stands AT its own
          // face, just proud of what is beside it (outside the open shutters at −0.03, inside the lining LINING): set
          // back in the 0.5 reveal, a steep look hid one upright behind a jamb and left a lone cross (R35; the club's
          // checker saw one from inside the bar room — the district join, R37). Each set faces its own side only.
          const yt = (o.y0 + o.y1) / 2;
          for (const [d0, n] of [[BARS_OUT, out], [T + LINING + BARS_PROUD, neg(out)]]) {
            for (const um of [o.u0 + w / 3, o.u0 + (2 * w) / 3]) s.quad(P(side, um - 0.03, o.y0, d0), P(side, um + 0.03, o.y0, d0), P(side, um + 0.03, o.y1, d0), P(side, um - 0.03, o.y1, d0), n, stone.timber);
            s.quad(P(side, o.u0, yt - 0.03, d0), P(side, o.u1, yt - 0.03, d0), P(side, o.u1, yt + 0.03, d0), P(side, o.u0, yt + 0.03, d0), n, stone.timber);
          }
        }
      }
      // the storeys over it: windows on their faces
      if (upperWindows && storeys > 0) {
        const L = ob - oa;
        const n = Math.max(1, Math.floor((L - 1.0) / 3.3));
        for (let k = 0; k < storeys; k++) {
          const base = H + k * STOREY;
          const ya = base + 0.85, yb = base + 2.25;
          for (let i = 0; i < n; i++) {
            const um = oa + (L * (i + 0.5)) / n;
            const u0 = um - 0.5, u1 = um + 0.5;
            s.quad(P(side, u0, ya, -0.012), P(side, u1, ya, -0.012), P(side, u1, yb, -0.012), P(side, u0, yb, -0.012), out, stone.glass);
            strip(side, u0 - 0.08, u1 + 0.08, ya - 0.09, ya, -0.09, 0, stone.sill);
            s.quad(P(side, u0 - 0.52, ya, -0.03), P(side, u0 - 0.04, ya, -0.03), P(side, u0 - 0.04, yb, -0.03), P(side, u0 - 0.52, yb, -0.03), out, stone.shutter);
            s.quad(P(side, u1 + 0.04, ya, -0.03), P(side, u1 + 0.52, ya, -0.03), P(side, u1 + 0.52, yb, -0.03), P(side, u1 + 0.04, yb, -0.03), out, stone.shutter);
          }
        }
      }
      // the quoins at its two corners
      for (const [u, dir] of [[oa, 1], [ob, -1]]) {
        const v = u + dir * 0.42;
        s.quad(P(side, Math.min(u, v), 0.35, -0.025), P(side, Math.max(u, v), 0.35, -0.025), P(side, Math.max(u, v), E - 0.22, -0.025), P(side, Math.min(u, v), E - 0.22, -0.025), out, stone.quoin);
        s.quad(P(side, v, 0.35, -0.025), P(side, v, E - 0.22, -0.025), P(side, v, E - 0.22, 0), P(side, v, 0.35, 0), dir > 0 ? al : neg(al), stone.quoin, 0.9);
      }
    }
    // the lid over the room, seen from inside while furn is hidden
    si.quad([ix0, H, iz0], [ix1, H, iz0], [ix1, H, iz1], [ix0, H, iz1], [0, -1, 0], stone.lid);
    // (NO floor here — LOOK-CHECK 2026-12-15, R38 "the door at night": a floor in the room's material was pulled
    // nearer by the polygonOffset factor it had then (−2: two pixels' worth of its own depth slope); seen low from
    // beyond ~25 m a floor is so steep in depth that it beat the wall's foot in front of it: a line of floor, lit at
    // night, along the foot of every room's walls across the city. The door seen from beyond NEAR.hide keeps the
    // street under it. The factor is gone since (ROOM_OFFSET, 5-8), for the same fault in the rail's top.)
    // the roof
    if (roof === 'gable') {
      const oe = 0.4, ov = 0.3, t = 0.16;
      const hE = halfShort + oe;
      const yE = E - (oe / halfShort) * rise;
      const a0 = ra0 - ov, a1 = ra1 + ov;
      for (const sg of [-1, 1]) {
        const up = rn(0, sg * rise, halfShort);
        const down = neg(up);
        s.quad(rp(a0, sg * hE, yE), rp(a1, sg * hE, yE), rp(a1, 0, R), rp(a0, 0, R), up, stone.roof);
        s.quad(rp(a0, sg * hE, yE - t), rp(a1, sg * hE, yE - t), rp(a1, 0, R - t), rp(a0, 0, R - t), down, stone.cap, 0.8);
        s.quad(rp(a0, sg * hE, yE), rp(a1, sg * hE, yE), rp(a1, sg * hE, yE - t), rp(a0, sg * hE, yE - t), rn(0, sg, 0), stone.ridge);
        for (const [a, na] of [[a0, -1], [a1, 1]]) s.quad(rp(a, 0, R), rp(a, sg * hE, yE), rp(a, sg * hE, yE - t), rp(a, 0, R - t), rn(na, 0, 0), stone.ridge);
        // the courses: stripes down the slope
        const n = Math.max(3, Math.floor(hE / 0.55));
        for (let i = 1; i < n; i++) {
          const h0 = (hE * i) / n;
          const h1 = h0 + 0.12;
          const lift = 0.02;
          const y0 = R - (h0 / hE) * (R - yE) + lift;
          const y1 = R - (h1 / hE) * (R - yE) + lift;
          s.quad(rp(a0, sg * h0, y0), rp(a1, sg * h0, y0), rp(a1, sg * h1, y1), rp(a0, sg * h1, y1), up, stone.roofCourse);
        }
      }
      // the ridge cap
      for (const sg of [-1, 1]) s.quad(rp(a0, 0, R + 0.12), rp(a1, 0, R + 0.12), rp(a1, sg * 0.2, R - 0.02), rp(a0, sg * 0.2, R - 0.02), rn(0, sg, 1), stone.ridge);
      for (const [a, na] of [[a0, -1], [a1, 1]]) s.tri(rp(a, 0, R + 0.12), rp(a, -0.2, R - 0.02), rp(a, 0.2, R - 0.02), rn(na, 0, 0), stone.ridge);
    } else {
      s.quad([x0, E + 0.3, z0], [x1, E + 0.3, z0], [x1, E + 0.3, z1], [x0, E + 0.3, z1], [0, 1, 0], stone.lid);
    }
    // the chimneys: through the roof, never above eave + 4.6, and the pot's top (0.42 over `top`) never over
    // MAX_TOP (DESIGN §1: no building in a street over 14) unless the ridge itself is (then 0.2 over it)
    for (const c of stacks) {
      const h = longX ? c.mz - rc : c.mx - rc;
      const foot = roof === 'gable' ? roofY(h) - 0.4 : E + 0.3;
      const top = Math.min(E + 4.6, Math.max(MAX_TOP - 0.42, R + 0.2), Math.max(foot + 1.6, (roof === 'gable' ? R : E) + 0.9));
      const F = frame(c.mx, c.mz, 0, 0);
      box(s, F, 0, (foot + top) / 2, 0, 0.9, top - foot, 0.62, stone.chimney, '-y');
      box(s, F, 0, top + 0.06, 0, 1.04, 0.12, 0.76, stone.cap, '-y');
      round(s, F, 'y', [0.18, top + 0.12, 0], 0.09, 0.08, 0.3, 6, 0x8a5a44, { caps: false });
    }
    // the signs: a bracket and a board out from the wall
    for (const g of signs) drawSign(s, g);
    // the name boards: flat on the wall over a door
    for (const g of boards) drawBoard(s, g);
    return [s, si];
  }

  // A HOUSE'S NAME BOARD (review finding 5-12, RULINGS R43): a framed board flat on the wall over its door, in
  // the house's own field color, its picture painted big on it (no lettering) and a small painted diamond each side
  // of it. Its frame stands 0.05 proud of the wall, the field 0.02 proud of the frame, the paint 0.006 on that.
  function drawBoard(s, { side, at, pictogram, field, frame, width, y0, y1 }) {
    const out = SIDES[side].out;
    const al = SIDES[side].along;
    const hw = width / 2;
    // the frame: a shallow box (no top: 0.05 of it, seen only from over the eave; the shell's budget is tight)
    const dF = -0.05;
    s.quad(P(side, at - hw, y0, dF), P(side, at + hw, y0, dF), P(side, at + hw, y1, dF), P(side, at - hw, y1, dF), out, frame);
    s.quad(P(side, at - hw, y0, dF), P(side, at + hw, y0, dF), P(side, at + hw, y0, 0), P(side, at - hw, y0, 0), [0, -1, 0], frame, 0.78);
    s.quad(P(side, at - hw, y0, dF), P(side, at - hw, y1, dF), P(side, at - hw, y1, 0), P(side, at - hw, y0, 0), neg(al), frame, 0.9);
    s.quad(P(side, at + hw, y0, dF), P(side, at + hw, y1, dF), P(side, at + hw, y1, 0), P(side, at + hw, y0, 0), al, frame, 0.9);
    // the field
    const m = 0.07;
    const dP = dF - 0.02;
    const fu0 = at - hw + m, fu1 = at + hw - m, fy0 = y0 + m, fy1 = y1 - m;
    s.quad(P(side, fu0, fy0, dP), P(side, fu1, fy0, dP), P(side, fu1, fy1, dP), P(side, fu0, fy1, dP), out, field);
    // the paint: p runs to the right of one who faces the wall (so the picture is never mirrored), q up
    const dI = dP - 0.006;
    const yc = (fy0 + fy1) / 2;
    const k = Math.min(1.25, (fy1 - fy0) / 0.56); // the picture's own ±0.27 fills the field's height
    const sg = side === 'n' || side === 'e' ? -1 : 1;
    const pt = (p, q) => P(side, at + p * k * sg, yc + q * k, dI);
    const tones = { undefined: style.ink, accent: style.accent, board: field };
    for (const sh of PICTO[pictogram]) {
      if (sh[0] === 'r') {
        const [, cx, cy, w, h, t] = sh;
        s.quad(pt(cx - w / 2, cy - h / 2), pt(cx + w / 2, cy - h / 2), pt(cx + w / 2, cy + h / 2), pt(cx - w / 2, cy + h / 2), out, tones[t]);
      } else if (sh[0] === 't') {
        const [, ax, ay, bx, by, cx, cy, t] = sh;
        s.tri(pt(ax, ay), pt(bx, by), pt(cx, cy), out, tones[t]);
      } else {
        const [, cx, cy, r, sides, from, to, sx, t] = sh;
        const steps = Math.max(1, Math.round(sides * (to - from)));
        for (let i = 0; i < steps; i++) {
          const a = (from + ((to - from) * i) / steps) * 2 * PI;
          const b = (from + ((to - from) * (i + 1)) / steps) * 2 * PI;
          s.tri(pt(cx, cy), pt(cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r), pt(cx + Math.cos(b) * r * sx, cy + Math.sin(b) * r), out, tones[t]);
        }
      }
    }
    // a painted diamond each side of the picture, in the accent (never a cross: R35's rule for any device)
    const dh = Math.min(0.12, (fy1 - fy0) * 0.3);
    for (const du of [-1, 1]) {
      const uc = at + du * (hw - m - 0.08 - dh * 0.7);
      s.quad(P(side, uc, yc - dh, dI), P(side, uc + dh * 0.7, yc, dI), P(side, uc, yc + dh, dI), P(side, uc - dh * 0.7, yc, dI), out, style.accent);
    }
  }

  function drawSign(s, { side, at, pictogram, y }) {
    const out = SIDES[side].out;
    const al = SIDES[side].along;
    const board = style.board;
    // the arm and its stay
    const arm = (u, ya, yb, da, db, hex) => {
      s.quad(P(side, u - 0.03, ya, da), P(side, u + 0.03, ya, da), P(side, u + 0.03, yb, db), P(side, u - 0.03, yb, db), [out[0], 0, out[2]], hex);
      s.quad(P(side, u - 0.03, ya + 0.06, da), P(side, u + 0.03, ya + 0.06, da), P(side, u + 0.03, yb + 0.06, db), P(side, u - 0.03, yb + 0.06, db), [0, 1, 0], hex);
      for (const sg of [-1, 1]) s.quad(P(side, u + sg * 0.03, ya, da), P(side, u + sg * 0.03, yb, db), P(side, u + sg * 0.03, yb + 0.06, db), P(side, u + sg * 0.03, ya + 0.06, da), sg > 0 ? al : neg(al), hex);
    };
    arm(at, y, y, 0, -1.3, 0x3a3634);
    arm(at, y - 0.5, y - 0.02, 0, -0.9, 0x3a3634);
    s.quad(P(side, at - 0.12, y - 0.6, -0.02), P(side, at + 0.12, y - 0.6, -0.02), P(side, at + 0.12, y + 0.12, -0.02), P(side, at - 0.12, y - 0.12, -0.02), out, 0x3a3634);
    // the board hangs under the arm, 0.85 wide out from the wall
    const dc = -0.78, yc = y - 0.42, hw = 0.43, hh = 0.28, th = 0.03;
    for (const sg of [-1, 1]) {
      const u = at + sg * th;
      s.quad(P(side, u, yc - hh, dc + hw), P(side, u, yc - hh, dc - hw), P(side, u, yc + hh, dc - hw), P(side, u, yc + hh, dc + hw), sg > 0 ? al : neg(al), board);
      // its chains
      for (const dd of [dc - hw + 0.08, dc + hw - 0.08]) s.quad(P(side, at - 0.012, yc + hh, dd), P(side, at + 0.012, yc + hh, dd), P(side, at + 0.012, y, dd), P(side, at - 0.012, y, dd), sg > 0 ? al : neg(al), 0x3a3634);
    }
    s.quad(P(side, at - th, yc + hh, dc - hw), P(side, at + th, yc + hh, dc - hw), P(side, at + th, yc + hh, dc + hw), P(side, at - th, yc + hh, dc + hw), [0, 1, 0], board, 1.1);
    s.quad(P(side, at - th, yc - hh, dc - hw), P(side, at + th, yc - hh, dc - hw), P(side, at + th, yc - hh, dc + hw), P(side, at - th, yc - hh, dc + hw), [0, -1, 0], board, 0.8);
    for (const [dd, sg] of [[dc - hw, 1], [dc + hw, -1]]) s.quad(P(side, at - th, yc - hh, dd), P(side, at + th, yc - hh, dd), P(side, at + th, yc + hh, dd), P(side, at - th, yc + hh, dd), [out[0] * sg, 0, out[2] * sg], board, 0.9);
    // the picture, painted on both faces
    const tones = { undefined: style.ink, accent: style.accent, board };
    for (const sg of [-1, 1]) {
      const u = at + sg * (th + 0.004);
      const n = sg > 0 ? al : neg(al);
      // p runs to the right of one who looks at this face (so the picture is never mirrored)
      const pt = (p, q) => P(side, u, yc + q, dc + p * sg * (side === 'n' || side === 'e' ? -1 : 1));
      for (const sh of PICTO[pictogram]) {
        if (sh[0] === 'r') {
          const [, cx, cy, w, h, t] = sh;
          s.quad(pt(cx - w / 2, cy - h / 2), pt(cx + w / 2, cy - h / 2), pt(cx + w / 2, cy + h / 2), pt(cx - w / 2, cy + h / 2), n, tones[t]);
        } else if (sh[0] === 't') {
          const [, ax, ay, bx, by, cx, cy, t] = sh;
          s.tri(pt(ax, ay), pt(bx, by), pt(cx, cy), n, tones[t]);
        } else {
          const [, cx, cy, r, sides, from, to, sx, t] = sh;
          const steps = Math.max(1, Math.round(sides * (to - from)));
          for (let i = 0; i < steps; i++) {
            const a = (from + ((to - from) * i) / steps) * 2 * PI;
            const b = (from + ((to - from) * (i + 1)) / steps) * 2 * PI;
            s.tri(pt(cx, cy), pt(cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r), pt(cx + Math.cos(b) * r * sx, cy + Math.sin(b) * r), n, tones[t]);
          }
        }
      }
    }
  }

  function rebuildShell() {
    const [soup, inside] = buildShell();
    shell.geometry.dispose();
    shell.geometry = soup.geometry();
    shellInside.geometry.dispose();
    shellInside.geometry = inside.geometry();
    shellTris = soup.tris + inside.tris;
  }
  rebuildShell();

  const furn = new THREE.Group();
  furn.name = `room-${id}-furn`;
  furn.visible = false;
  furn.userData.room = id;
  kit.add(shell);
  kit.add(furn);

  // ----- what the pieces share -----
  const pieces = []; // (soup, halos) => void, drawn at finish()
  const lives = []; // props kept whole
  const seats = [];
  const streamOf = (tag, mx = 0, mz = 0) => kit.rng(hash32(`${id}|${tag}|${Math.round(mx * 100)}|${Math.round(mz * 100)}`));
  let pieceNo = 0;

  const insideBy = (mx, mz, pad = 0) => mx > ix0 + pad && mx < ix1 - pad && mz > iz0 + pad && mz < iz1 - pad;
  // how clear a MAP spot is of the room's ground solids (the square-padded measure bump.js's solidAt uses)
  const clearance = (mx, mz) => {
    let best = Infinity;
    for (const c of solids) {
      const dx = mx - c.mx;
      const dz = mz - c.mz;
      if (c.r !== undefined) best = Math.min(best, Math.hypot(dx, dz) - c.r);
      else {
        const cs = Math.cos(c.f), sn = Math.sin(c.f);
        const u = dx * cs - dz * sn;
        const w = dx * sn + dz * cs;
        best = Math.min(best, Math.max(Math.abs(u) - c.hx, Math.abs(w) - c.hz));
      }
    }
    return best;
  };
  const solidCircle = (mx, mz, r) => {
    const c = kit.circle(mx, mz, r);
    written.push(c);
    solids.push({ mx, mz, r });
    return c;
  };
  const solidRect = (mx, mz, hx, hz, f) => {
    const c = kit.rect(mx, mz, hx, hz, f);
    written.push(c);
    solids.push({ mx, mz, hx, hz, f });
    return c;
  };
  // RULINGS R33: a vault's rib feet stand 0.22 into the room from its two long walls (drawInside draws them, the
  // same numbers): each a thin rect he bumps, written now with the walls (the integration, 2026-12-14)
  if (vault) {
    const [ra, rb] = longX ? [ix0, ix1] : [iz0, iz1];
    const vMid = longX ? (iz0 + iz1) / 2 : (ix0 + ix1) / 2;
    const ribs = Math.max(1, Math.round((rb - ra) / 2.6));
    for (let r = 1; r < ribs; r++) {
      const a = ra + ((rb - ra) * r) / ribs;
      for (const sg of [-1, 1]) {
        const w = sg * (vHalf - 0.11);
        if (longX) solidRect(a, vMid + w, 0.16, 0.11, 0);
        else solidRect(vMid + w, a, 0.11, 0.16, 0);
      }
    }
  }
  // where a piece stands: given { mx, mz, facingMap }, or against a wall { side, at } with its depth
  const placeOf = (o, depth, what) => {
    if (o.side !== undefined) {
      sideOf(o.side);
      const [a, b] = innerSpan(o.side);
      const at = o.at ?? (a + b) / 2;
      return against(o.side, need(at, `${what}.at`), depth / 2);
    }
    return { mx: need(o.mx, `${what}.mx`), mz: need(o.mz, `${what}.mz`), facingMap: o.facingMap ?? 0 };
  };
  function against(side, at, depth = 0) {
    sideOf(side);
    const [x, , z] = P(side, need(at, 'at'), 0, T + LINING + depth);
    return { mx: x, mz: z, facingMap: intoF(side) };
  }
  const local = (F, lx, lz) => {
    const p = F.p(lx, 0, lz);
    return { mx: p[0], mz: p[2] };
  };
  // a seat: its point, the way he looks, and a stand point on clear ground (tried in the seat's own frame). Clear
  // of the solids by 0.45, and of every chair, bench or stool seat set down before it by CHAIR_CLEAR (chairs have
  // no collider, so only this keeps him from standing up inside the next chair; audit() names one that is)
  const STAND_TRY = [[0, -0.72], [0.6, -0.6], [-0.6, -0.6], [0, -0.95], [0.75, 0], [-0.75, 0], [0.85, -0.85], [-0.85, -0.85], [0, -1.2]];
  const CHAIR_CLEAR = 0.5;
  const chairGap = (mx, mz) => {
    let best = Infinity;
    for (const s of seats) best = Math.min(best, Math.hypot(mx - s.mx, mz - s.mz));
    return best;
  };
  function seatAt(mx, mz, facingMap, tries = STAND_TRY) {
    const F = frame(mx, mz, facingMap);
    let best = null;
    for (const [lx, lz] of tries) {
      const p = local(F, lx, lz);
      if (!insideBy(p.mx, p.mz, 0.45)) continue;
      const c = Math.min(clearance(p.mx, p.mz), chairGap(p.mx, p.mz) - (CHAIR_CLEAR - 0.45));
      if (c >= 0.45) {
        best = p;
        break;
      }
      if (!best || c > best.c) best = { ...p, c };
    }
    const stand = best ? { mx: best.mx, mz: best.mz } : local(F, 0, -0.72);
    const seat = { mx, mz, facingMap, stand };
    seats.push(seat);
    return seat;
  }
  const faceTo = (fromX, fromZ, toX, toZ) => Math.atan2(toX - fromX, toZ - fromZ);

  // a chair at a seat, its back away from where he looks (the seat frame's −z)
  function chair(s, seat, hex) {
    const F = frame(seat.mx, seat.mz, seat.facingMap);
    box(s, F, 0, SEAT_H - SEAT_SLAB / 2, 0, 0.42, SEAT_SLAB, 0.4, hex); // (a slab SEAT_SLAB deep: R30)
    for (const sx of [-1, 1]) box(s, F, sx * 0.18, (SEAT_H - 0.05) / 2, 0, 0.04, SEAT_H - 0.05, 0.36, shade(hex, 0.8), '-y+y');
    box(s, F, 0, SEAT_H + 0.25, -0.19, 0.4, 0.5, 0.04, shade(hex, 0.9));
  }
  // a candle and its halo; a plate and a mug before a seat
  function candle(s, halos, F, x, y, z) {
    box(s, F, x, y + 0.06, z, 0.04, 0.12, 0.04, 0xeee6d0, '-y');
    round(s, F, 'y', [x, y + 0.12, z], 0.022, 0, 0.07, 4, style.flame, { caps: false, k: FLAME_BOOST });
    const p = F.p(x, y + 0.17, z);
    halos.push({ x: p[0], y: p[1], z: p[2], rgb: rgbOf(style.flame, 0.5), size: 0.7 });
  }
  function plate(s, F, x, z, y = TABLE_H) {
    const pts = [];
    for (let i = 0; i < 6; i++) pts.push(F.p(x + Math.cos((i / 6) * 2 * PI) * 0.13, y + 0.008, z + Math.sin((i / 6) * 2 * PI) * 0.13));
    for (let i = 1; i < 5; i++) s.tri(pts[0], pts[i], pts[i + 1], [0, 1, 0], style.crock);
  }

  // ----- the room's furniture -----
  const room = {
    id,
    rect: { x0, x1, z0, z1 },
    inner: { x0: ix0, x1: ix1, z0: iz0, z1: iz1 },
    floorY: 0,
    height: H,
    ceilY,
    record,
    shell,
    shellInside,
    furn,
    material: mat,
    doors: doorsOut,
    doorways,
    seats,
    vault: !!vault,
    open,
    inside: (mx, mz) => insideBy(mx, mz, 0),
    against,

    put(prop, { mx, mz, facingMap = 0, y = 0, solid = false, live = false } = {}) {
      if (!prop || !prop.isObject3D) fail(`room '${id}': put() needs an Object3D`);
      need(mx, 'put.mx');
      need(mz, 'put.mz');
      prop.position.set(mx, y, mz);
      prop.rotation.set(0, facingMap, 0);
      if (solid) {
        const sd = solid === true ? prop.userData.solid : solid;
        if (!sd) fail(`room '${id}': put({ solid: true }) on a prop that names no userData.solid`);
        if (isNum(sd.r)) solidCircle(mx, mz, sd.r);
        else if (isNum(sd.hx) && isNum(sd.hz)) solidRect(mx, mz, sd.hx, sd.hz, facingMap);
        else fail(`room '${id}': a solid is { r } or { hx, hz }`);
      }
      if (live) lives.push(prop);
      else pieces.push((s, halos) => foldProp(prop, s, halos));
      return prop;
    },

    table({ mx, mz, seats: n = 4, facingMap = 0, round: isRound = false, benches = false, cloth = false, things = true } = {}) {
      need(mx, 'table.mx');
      need(mz, 'table.mz');
      if (!Number.isInteger(n) || n < 0 || n > 12) fail(`room '${id}': a table seats 0 … 12`);
      const F = frame(mx, mz, facingMap);
      const no = pieceNo++;
      let collider;
      const out = [];
      let draw;
      const clothHex = cloth === true ? style.cloth : isNum(cloth) ? cloth : null;
      if ((n > 4 || benches) && !isRound) {
        // a long table: seats down both sides, chairs or two benches
        const per = Math.ceil(n / 2);
        const L = Math.max(1.4, per * 0.72 + 0.3);
        const D = 0.85;
        const zs = D / 2 + 0.29;
        collider = benches ? solidRect(mx, mz, L / 2 + 0.05, zs + 0.2, facingMap) : solidRect(mx, mz, L / 2 + 0.05, D / 2 + 0.05, facingMap);
        for (const [side, count] of [[1, per], [-1, n - per]]) {
          for (let i = 0; i < count; i++) {
            const lx = (i - (count - 1) / 2) * 0.72;
            const p = local(F, lx, side * zs);
            const tries = STAND_TRY.map(([a, b]) => [a, b - (benches ? 0.12 : 0)]);
            out.push(seatAt(p.mx, p.mz, facingMap + (side > 0 ? PI : 0), tries));
          }
        }
        draw = (s, halos) => {
          box(s, F, 0, TABLE_H - 0.03, 0, L, 0.06, D, style.wood);
          if (clothHex !== null) box(s, F, 0, TABLE_H + 0.003, 0, L * 0.7, 0.008, D + 0.02, clothHex, '-y');
          for (const sx of [-1, 1]) {
            box(s, F, sx * (L / 2 - 0.25), (TABLE_H - 0.06) / 2, 0, 0.08, TABLE_H - 0.06, 0.5, style.woodDark, '-y+y');
            box(s, F, sx * (L / 2 - 0.25), 0.04, 0, 0.12, 0.08, D - 0.1, style.woodDark);
          }
          box(s, F, 0, 0.3, 0, L - 0.5, 0.07, 0.06, style.woodDark, '-x+x');
          if (benches) {
            for (const side of [1, -1]) {
              box(s, F, 0, SEAT_H - SEAT_SLAB / 2, side * zs, L, SEAT_SLAB, 0.34, style.woodLight);
              for (const sx of [-1, 1]) box(s, F, sx * (L / 2 - 0.2), (SEAT_H - 0.06) / 2, side * zs, 0.06, SEAT_H - 0.06, 0.28, style.woodDark, '-y+y');
            }
          } else for (const seat of out) chair(s, seat, style.wood);
          if (things) {
            for (const seat of out) {
              const sF = frame(seat.mx, seat.mz, seat.facingMap);
              const p = sF.p(0, 0, 0.42);
              plate(s, frame(p[0], p[2], 0), 0, 0);
            }
            candle(s, halos, F, 0, TABLE_H, 0);
          }
        };
      } else {
        // a square table (up to four), or a round one
        const r = isRound ? (n > 4 ? 0.75 : 0.55) : 0.45;
        const reach = r + 0.29;
        collider = solidCircle(mx, mz, isRound ? r + 0.05 : 0.6);
        const ways = isRound
          ? Array.from({ length: n }, (_, i) => (i / Math.max(1, n)) * 2 * PI)
          : [0, PI, PI / 2, -PI / 2].slice(0, n);
        for (const a of ways) {
          const p = local(F, Math.sin(a) * reach, Math.cos(a) * reach);
          out.push(seatAt(p.mx, p.mz, faceTo(p.mx, p.mz, mx, mz)));
        }
        draw = (s, halos) => {
          if (isRound) {
            round(s, F, 'y', [0, TABLE_H - 0.05, 0], r, r, 0.05, 10, style.wood);
            round(s, F, 'y', [0, 0, 0], 0.07, 0.07, TABLE_H - 0.05, 6, style.woodDark, { caps: false });
            box(s, F, 0, 0.03, 0, r * 1.1, 0.06, 0.1, style.woodDark);
            box(s, F, 0, 0.03, 0, 0.1, 0.06, r * 1.1, style.woodDark);
          } else {
            box(s, F, 0, TABLE_H - 0.03, 0, 0.9, 0.06, 0.9, style.wood);
            for (const sx of [-1, 1]) box(s, F, sx * 0.32, (TABLE_H - 0.06) / 2, 0, 0.07, TABLE_H - 0.06, 0.62, style.woodDark, '-y+y');
          }
          if (clothHex !== null) box(s, F, 0, TABLE_H + 0.003, 0, r * 1.5, 0.008, r * 1.5, clothHex, '-y');
          for (const seat of out) chair(s, seat, style.wood);
          if (things) {
            for (const seat of out) {
              const sF = frame(seat.mx, seat.mz, seat.facingMap);
              const p = sF.p(0, 0, 0.42);
              plate(s, frame(p[0], p[2], 0), 0, 0);
            }
            if (no % 3 === 0) box(s, F, 0.12, TABLE_H + 0.07, -0.1, 0.08, 0.14, 0.08, style.pewter, '-y');
            candle(s, halos, F, -0.05, TABLE_H, 0.05);
          }
        };
      }
      pieces.push(draw);
      return { seats: out, collider, top: TABLE_H };
    },

    bench({ mx, mz, len = 1.6, facingMap = 0, back = false } = {}) {
      need(mx, 'bench.mx');
      need(mz, 'bench.mz');
      const F = frame(mx, mz, facingMap);
      const collider = solidRect(mx, mz, len / 2, 0.2, facingMap);
      const n = Math.max(1, Math.floor(len / 0.6));
      const out = [];
      for (let i = 0; i < n; i++) {
        const p = local(F, (i - (n - 1) / 2) * 0.6, 0);
        out.push(seatAt(p.mx, p.mz, facingMap, [[0, 0.72], [0, 0.95], [0.6, 0.7], [-0.6, 0.7], [0, -0.75], [0, -1.0]]));
      }
      pieces.push((s) => {
        box(s, F, 0, SEAT_H - SEAT_SLAB / 2, 0, len, SEAT_SLAB, 0.36, style.woodLight);
        for (const sx of [-1, 1]) box(s, F, sx * (len / 2 - 0.15), (SEAT_H - 0.06) / 2, 0, 0.06, SEAT_H - 0.06, 0.3, style.woodDark, '-y+y');
        if (back) box(s, F, 0, SEAT_H + 0.3, -0.17, len, 0.5, 0.05, style.wood);
      });
      return { seats: out, collider };
    },

    stool({ mx, mz, facingMap = 0 } = {}) {
      need(mx, 'stool.mx');
      need(mz, 'stool.mz');
      const seat = seatAt(mx, mz, facingMap);
      const F = frame(mx, mz, facingMap);
      pieces.push((s) => {
        round(s, F, 'y', [0, SEAT_H - SEAT_SLAB, 0], 0.17, 0.17, SEAT_SLAB, 6, style.woodLight);
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * 2 * PI;
          box(s, frame(...[F.p(Math.sin(a) * 0.1, 0, Math.cos(a) * 0.1)].map((p) => [p[0], p[2]])[0], a), 0, (SEAT_H - 0.05) / 2, 0, 0.04, SEAT_H - 0.05, 0.04, style.woodDark, '-y+y');
        }
      });
      return { seats: [seat] };
    },

    counter(o = {}) {
      const len = o.len ?? 3;
      const depth = o.depth ?? 0.62;
      const at = placeOf(o, depth, 'counter');
      const F = frame(at.mx, at.mz, at.facingMap);
      const collider = solidRect(at.mx, at.mz, len / 2 + 0.05, depth / 2 + 0.05, at.facingMap);
      const front = { ...local(F, 0, depth / 2 + 0.75), facingMap: at.facingMap + PI };
      const behind = { ...local(F, 0, -depth / 2 - 0.6), facingMap: at.facingMap };
      const rng = streamOf('counter', at.mx, at.mz);
      const mugs = Array.from({ length: Math.max(2, Math.floor(len / 0.8)) }, () => [(rng() - 0.5) * (len - 0.4), (rng() - 0.5) * 0.3]);
      pieces.push((s) => {
        box(s, F, 0, (COUNTER_H - 0.05) / 2, 0, len, COUNTER_H - 0.05, depth - 0.08, style.woodDark);
        box(s, F, 0, COUNTER_H - 0.025, 0, len + 0.1, 0.05, depth + 0.06, style.woodLight);
        box(s, F, 0, 0.06, depth / 2 - 0.02, len, 0.12, 0.04, shade(style.woodDark, 0.7), '-y-z');
        // panels on its front and a foot rail
        const panels = Math.max(2, Math.round(len / 0.75));
        for (let i = 0; i < panels; i++) {
          const x = (i - (panels - 1) / 2) * (len / panels);
          box(s, F, x, COUNTER_H * 0.52, depth / 2 - 0.035, len / panels - 0.12, COUNTER_H * 0.6, 0.02, style.wood, '-y-z');
        }
        box(s, F, 0, 0.22, depth / 2 + 0.12, len - 0.2, 0.04, 0.04, style.brass, '-y-z');
        for (const [x, z] of mugs) box(s, F, x, COUNTER_H + 0.07, z, 0.08, 0.14, 0.08, style.pewter, '-y');
      });
      return { front, behind, top: COUNTER_H, collider };
    },

    hearth(o = {}) {
      const kind = o.kind ?? 'fire';
      if (!['fire', 'forge', 'stove'].includes(kind)) fail(`room '${id}': a hearth is 'fire', 'forge' or 'stove'`);
      const w = o.w ?? (kind === 'forge' ? 1.5 : kind === 'stove' ? 1.0 : 1.7);
      const depth = kind === 'forge' ? 1.0 : kind === 'stove' ? 0.7 : 0.62;
      if (o.side !== undefined) wallSide(o.side, 'hearth');
      const at = placeOf(o, depth, 'hearth');
      const F = frame(at.mx, at.mz, at.facingMap);
      const extraW = kind === 'forge' ? 0.7 : 0; // the bellows at its side
      const collider = solidRect(...Object.values(local(F, extraW / 2, 0)), (w + extraW) / 2 + 0.05, depth / 2 + 0.05, at.facingMap);
      const fireY = kind === 'forge' ? 0.85 : kind === 'stove' ? 0.4 : 0.3;
      const fire = { ...local(F, 0, kind === 'fire' ? -0.05 : 0), y: fireY };
      const front = { ...local(F, 0, depth / 2 + 0.9), facingMap: at.facingMap + PI };
      const top = ceilingAt(at.mx, at.mz) - 0.02;
      if (o.side !== undefined && kind !== 'stove') {
        const [cx, , cz] = P(o.side, o.at ?? (innerSpan(o.side)[0] + innerSpan(o.side)[1]) / 2, 0, 0.65);
        stacks.push({ mx: cx, mz: cz });
        rebuildShell();
      }
      const rng = streamOf(`hearth${pieceNo++}`, at.mx, at.mz);
      pieces.push((s, halos) => {
        const hz = depth / 2;
        const glowAt = (x, y, z, size, hex = style.flame, k = 0.6) => {
          const p = F.p(x, y, z);
          halos.push({ x: p[0], y: p[1], z: p[2], rgb: rgbOf(hex, k), size });
        };
        if (kind === 'fire') {
          // two piers, a mantel, the breast up to the ceiling, the soot, the hearthstone, logs and flames
          for (const sx of [-1, 1]) box(s, F, sx * (w / 2 - 0.15), 0.6, 0, 0.3, 1.2, depth, style.stone, '-y');
          box(s, F, 0, 1.27, 0.02, w + 0.24, 0.14, depth + 0.12, style.woodDark);
          box(s, F, 0, (1.34 + top) / 2, -0.05, w, top - 1.34, depth - 0.1, style.stone, '-y');
          s.quad(F.p(-w / 2 + 0.3, 0.05, -hz + 0.02), F.p(w / 2 - 0.3, 0.05, -hz + 0.02), F.p(w / 2 - 0.3, 1.2, -hz + 0.02), F.p(-w / 2 + 0.3, 1.2, -hz + 0.02), F.n(0, 0, 1), style.soot);
          s.quad(F.p(-w / 2 + 0.3, 1.2, -hz), F.p(w / 2 - 0.3, 1.2, -hz), F.p(w / 2 - 0.3, 1.2, hz), F.p(-w / 2 + 0.3, 1.2, hz), F.n(0, -1, 0), style.soot);
          box(s, F, 0, 0.065, hz + 0.18, w + 0.3, 0.03, 0.4, shade(style.stone, 0.85), '-y');
          box(s, F, 0, 0.065, 0, w - 0.6, 0.03, depth, style.soot, '-y');
          for (const [x, a] of [[-0.12, 0.3], [0.1, -0.25]]) round(s, frame(...[F.p(x, 0, -0.05)].map((p) => [p[0], p[2]])[0], at.facingMap + a), 'x', [0, 0.14, 0], 0.07, 0.07, 0.55, 5, style.woodDark);
          for (let i = 0; i < 4; i++) round(s, F, 'y', [(rng() - 0.5) * 0.35, 0.18, (rng() - 0.5) * 0.15 - 0.05], 0.08, 0, 0.3 + rng() * 0.25, 5, i % 2 ? style.ember : style.flame, { caps: false, k: FLAME_BOOST });
          glowAt(0, 0.45, 0, 2.4);
        } else if (kind === 'forge') {
          // a brick bed of coals, a hood over it and its flue, the bellows beside
          box(s, F, 0, 0.42, 0, w, 0.84, depth, 0x8a5e53);
          box(s, F, 0, 0.86, 0, w - 0.3, 0.04, depth - 0.3, 0x3a1a12, '-y');
          for (let i = 0; i < 6; i++) box(s, F, (rng() - 0.5) * (w - 0.5), 0.9, (rng() - 0.5) * (depth - 0.45), 0.12, 0.06, 0.12, i % 2 ? style.ember : style.flame, '-y', FLAME_BOOST);
          round(s, F, 'y', [0, 0.88, 0], 0.16, 0, 0.32, 5, style.flame, { caps: false, k: FLAME_BOOST });
          const hb = 1.85, ht = 2.7, wb = w / 2 + 0.05, db = depth / 2 + 0.05, wt = 0.3, dt = 0.25;
          const c = [[-wb, -db], [wb, -db], [wb, db], [-wb, db]];
          const ct = [[-wt, -dt], [wt, -dt], [wt, dt], [-wt, dt]];
          for (let i = 0; i < 4; i++) {
            const j = (i + 1) % 4;
            const nx = (c[i][0] + c[j][0]) / 2, nz = (c[i][1] + c[j][1]) / 2;
            s.quad(F.p(c[i][0], hb, c[i][1]), F.p(c[j][0], hb, c[j][1]), F.p(ct[j][0], ht, ct[j][1]), F.p(ct[i][0], ht, ct[i][1]), F.n(nx, 0.4, nz), 0x4a4440);
          }
          box(s, F, 0, (ht + top) / 2, 0, 0.6, Math.max(0.1, top - ht), 0.5, 0x4a4440, '-y');
          for (const sx of [-1, 1]) box(s, F, sx * (w / 2 - 0.05), (0.84 + hb) / 2, -depth / 2 + 0.05, 0.08, hb - 0.84, 0.08, 0x3a3634, '-y');
          // the bellows: a wedge of leather between two boards, on a frame
          const bx = w / 2 + 0.35;
          box(s, F, bx, 0.35, 0, 0.5, 0.7, 0.6, style.woodDark);
          s.quad(F.p(bx - 0.25, 0.75, -0.3), F.p(bx + 0.25, 0.75, -0.3), F.p(bx + 0.25, 0.95, 0.3), F.p(bx - 0.25, 0.95, 0.3), F.n(0, 1, -0.3), 0x6a4a30);
          s.quad(F.p(bx - 0.25, 0.7, 0.3), F.p(bx + 0.25, 0.7, 0.3), F.p(bx + 0.25, 0.95, 0.3), F.p(bx - 0.25, 0.95, 0.3), F.n(0, 0, 1), 0x4a3424);
          box(s, F, bx, 1.1, 0.1, 0.05, 0.5, 0.05, style.woodDark, '-y');
          glowAt(0, 1.0, 0, 2.6, style.ember, 0.7);
          glowAt(0, 1.3, 0, 1.6, style.flame, 0.45);
        } else {
          // an iron range, its pipe to the ceiling, pots, the grate's glow
          box(s, F, 0, 0.42, 0, w, 0.84, depth, 0x3a3a3c);
          box(s, F, 0, 0.86, 0, w + 0.06, 0.04, depth + 0.06, 0x2c2c2e, '-y');
          s.quad(F.p(-0.25, 0.2, depth / 2 + 0.005), F.p(0.25, 0.2, depth / 2 + 0.005), F.p(0.25, 0.5, depth / 2 + 0.005), F.p(-0.25, 0.5, depth / 2 + 0.005), F.n(0, 0, 1), style.ember, FLAME_BOOST);
          round(s, F, 'y', [0, 0.88, -depth / 2 + 0.12], 0.08, 0.08, top - 0.88, 6, 0x2c2c2e, { caps: false });
          round(s, F, 'y', [-0.22, 0.88, 0.05], 0.15, 0.13, 0.22, 7, style.metal);
          round(s, F, 'y', [0.24, 0.88, 0.08], 0.12, 0.12, 0.14, 7, style.brass);
          glowAt(0, 0.35, depth / 2 + 0.1, 1.4, style.ember, 0.6);
        }
      });
      return { fire, front, collider };
    },

    cask(o = {}) {
      const n = o.n ?? 1;
      const lying = !!o.lying;
      const tiers = lying ? Math.min(2, Math.max(1, o.tiers ?? 1)) : 1;
      if (!Number.isInteger(n) || n < 1 || n > 8) fail(`room '${id}': cask n is 1 … 8`);
      const step = lying ? 0.74 : 0.66;
      const depth = lying ? 0.95 : 0.62;
      const at = placeOf(o, depth, 'cask');
      const F = frame(at.mx, at.mz, at.facingMap);
      const W = n * step;
      const collider = !lying && n === 1 ? solidCircle(at.mx, at.mz, 0.32) : solidRect(at.mx, at.mz, W / 2, depth / 2, at.facingMap);
      const rng = streamOf(`cask${pieceNo++}`, at.mx, at.mz);
      pieces.push((s, halos) => {
        if (!lying) {
          for (let i = 0; i < n; i++) {
            const p = F.p((i - (n - 1) / 2) * step, 0, 0);
            const prop = barrelProp({ r: 0.3, h: 0.82, rng });
            prop.position.set(p[0], 0, p[2]);
            prop.rotation.y = at.facingMap + rng() * 2;
            foldProp(prop, s, halos);
          }
          return;
        }
        // lying casks on a cradle, their heads to the room; a second tier sits in the first's saddles
        for (const sz of [-0.3, 0.3]) box(s, F, 0, 0.08, sz, W, 0.16, 0.12, style.woodDark);
        const r = 0.34;
        for (let t = 0; t < tiers; t++) {
          const count = n - t;
          for (let i = 0; i < count; i++) {
            const x = (i - (count - 1) / 2) * step;
            const y = 0.16 + r + t * (r * 1.7);
            const c = [x, y, 0];
            const hue = shade(0x8a5a36, 0.9 + rng() * 0.2);
            round(s, F, 'z', c, r * 0.9, r * 0.9, 0.9, 8, hue, { capHex: shade(hue, 0.78) });
            for (const zz of [-0.3, 0.3]) round(s, F, 'z', [x, y, zz], r, r, 0.08, 8, 0x3c3a38, { caps: false });
            box(s, F, x, y - r * 0.5, 0.48, 0.05, 0.08, 0.08, style.brass, '-y');
          }
        }
      });
      return { collider };
    },

    rack(o = {}) {
      const w = o.w ?? 1.4;
      const load = o.with ?? 'wine';
      const propRack = ['tools', 'coats', 'staves', 'ropes'].includes(load);
      const propShelf = ['shelf', 'mixed', 'jars', 'books', 'boxes', 'scrolls'].includes(load);
      if (!propRack && !propShelf && !['wine', 'blades', 'plate'].includes(load)) fail(`room '${id}': no rack of '${load}'`);
      const depth = load === 'plate' ? 0.6 : load === 'wine' ? 0.45 : 0.36;
      const at = placeOf(o, depth, 'rack');
      const F = frame(at.mx, at.mz, at.facingMap);
      const collider = solidRect(at.mx, at.mz, w / 2, depth / 2, at.facingMap);
      const rng = streamOf(`rack${pieceNo++}`, at.mx, at.mz);
      pieces.push((s, halos) => {
        const back = local(F, 0, -depth / 2);
        if (propRack || propShelf) {
          const prop = propRack ? rackProp({ w, h: 1.6, with: load, rng }) : shelfProp({ w, h: 1.8, d: 0.34, rows: 4, with: load === 'shelf' ? 'mixed' : load, rng });
          prop.position.set(back.mx, 0, back.mz);
          prop.rotation.y = at.facingMap;
          foldProp(prop, s, halos);
          return;
        }
        if (load === 'wine') {
          const h = 1.9;
          box(s, F, 0, h / 2, -depth / 2 + 0.02, w, h, 0.04, style.woodDark, '-y');
          for (const sx of [-1, 1]) box(s, F, sx * (w / 2 - 0.03), h / 2, 0, 0.06, h, depth, style.wood, '-y');
          box(s, F, 0, h - 0.03, 0, w, 0.06, depth, style.wood, '-y');
          const rows = 6, cols = Math.max(3, Math.floor((w - 0.1) / 0.2));
          for (let r = 0; r < rows; r++) {
            const y = 0.12 + r * 0.28;
            box(s, F, 0, y - 0.1, 0, w - 0.1, 0.03, depth - 0.04, style.wood, '-y');
            for (let c = 0; c < cols; c++) {
              const x = (c - (cols - 1) / 2) * ((w - 0.12) / cols);
              const hue = rng() < 0.3 ? 0x5a2430 : rng() < 0.5 ? 0x2e4a30 : 0x25382a;
              s.quad(F.p(x - 0.06, y - 0.06, depth / 2 - 0.05), F.p(x + 0.06, y - 0.06, depth / 2 - 0.05), F.p(x + 0.06, y + 0.06, depth / 2 - 0.05), F.p(x - 0.06, y + 0.06, depth / 2 - 0.05), F.n(0, 0, 1), hue);
            }
          }
        } else if (load === 'blades') {
          const h = 1.7;
          for (const sx of [-1, 1]) box(s, F, sx * (w / 2 - 0.04), h / 2, -depth / 2 + 0.05, 0.07, h, 0.07, style.woodDark, '-y');
          box(s, F, 0, 1.3, -depth / 2 + 0.08, w, 0.08, 0.06, style.wood);
          box(s, F, 0, 0.15, -depth / 2 + 0.14, w, 0.1, 0.18, style.wood);
          const n = Math.max(2, Math.floor((w - 0.2) / 0.22));
          for (let i = 0; i < n; i++) {
            const x = (i - (n - 1) / 2) * ((w - 0.2) / n);
            const len = 0.9 + rng() * 0.25;
            box(s, F, x, 0.2 + len / 2, -depth / 2 + 0.14, 0.05, len, 0.012, 0xc9ced4, '-y');
            box(s, F, x, 0.2 + len + 0.02, -depth / 2 + 0.14, 0.2, 0.035, 0.04, style.brass);
            box(s, F, x, 0.2 + len + 0.12, -depth / 2 + 0.14, 0.035, 0.16, 0.035, 0x4a3020, '');
          }
        } else {
          // plate: two armor stands: a post, a cross bar, a breastplate and a helm
          for (const sx of [-0.3, 0.3]) {
            const x = sx * w * 0.8;
            round(s, F, 'y', [x, 0, 0], 0.18, 0.18, 0.06, 6, style.woodDark);
            box(s, F, x, 0.8, 0, 0.06, 1.5, 0.06, style.woodDark, '-y');
            box(s, F, x, 1.42, 0, 0.5, 0.06, 0.06, style.woodDark);
            const plateHex = 0xaab0b8;
            const yA = 0.95, yB = 1.45;
            for (const sg of [-1, 1]) {
              s.quad(F.p(x, yA, 0.13), F.p(x + sg * 0.2, yA + 0.03, 0.04), F.p(x + sg * 0.24, yB, 0.06), F.p(x, yB, 0.16), F.n(sg * 0.5, 0, 1), plateHex, sg > 0 ? 1.08 : 0.94);
              s.quad(F.p(x, yA, -0.08), F.p(x + sg * 0.2, yA + 0.03, -0.02), F.p(x + sg * 0.24, yB, -0.04), F.p(x, yB, -0.1), F.n(sg * 0.5, 0, -1), plateHex, 0.85);
            }
            round(s, F, 'y', [x, 1.5, 0.01], 0.13, 0.11, 0.2, 7, plateHex);
            round(s, F, 'y', [x, 1.7, 0.01], 0.11, 0.0, 0.1, 7, plateHex, { caps: false });
            box(s, F, x, 1.6, 0.115, 0.14, 0.025, 0.02, 0x2a2c30, '-y');
          }
        }
      });
      return { collider };
    },

    lantern(o = {}) {
      const rng = streamOf(`lantern${pieceNo++}`, o.mx ?? o.at ?? 0, o.mz ?? 0);
      if (o.side !== undefined) {
        sideOf(o.side);
        const [a, b] = innerSpan(o.side);
        const at = against(o.side, o.at ?? (a + b) / 2, 0);
        const y = o.y ?? 2.1;
        pieces.push((s, halos) => {
          const prop = wallLampProp({ at: y, rng });
          prop.position.set(at.mx, 0, at.mz);
          prop.rotation.y = at.facingMap;
          foldProp(prop, s, halos);
        });
        return { mx: at.mx, mz: at.mz, y };
      }
      need(o.mx, 'lantern.mx');
      need(o.mz, 'lantern.mz');
      const hung = o.hung ?? true;
      const ceiling = vault ? archY(longX ? o.mz - (iz0 + iz1) / 2 : o.mx - (ix0 + ix1) / 2) : H - 0.02;
      const y = o.y ?? (hung ? Math.min(ceiling - 0.5, 2.6) : 0);
      pieces.push((s, halos) => {
        const prop = lanternProp({ h: hung ? y : y, hung, rng });
        prop.position.set(o.mx, 0, o.mz);
        foldProp(prop, s, halos);
        if (hung && ceiling - y > 0.02) box(s, frame(o.mx, o.mz), 0, (y + ceiling) / 2, 0, 0.018, ceiling - y, 0.018, 0x3a3634, '-y');
      });
      return { mx: o.mx, mz: o.mz, y };
    },

    stair(o = {}) {
      const side = o.side;
      wallSide(side, 'stair');
      const [a, b] = innerSpan(side);
      const at = need(o.at ?? (a + b) / 2, 'stair.at');
      const width = o.width ?? 1.1;
      const rise = 0.19, run = 0.28, landing = 0.85, doorH = 2.0;
      const edgeA = P(side, at - 0.6, 0, T);
      const edgeB = P(side, at + 0.6, 0, T);
      const avail = Math.min(ceilingAt(edgeA[0], edgeA[2]), ceilingAt(edgeB[0], edgeB[2])) - 0.06;
      const can = Math.floor((avail - doorH - 0.1) / rise);
      const steps = Math.min(o.steps ?? 10, can);
      if (steps < 2) fail(`room '${id}': no room for a stair on side ${side} (it needs a door of ${doorH} over two steps)`);
      if (at - width / 2 < a + 0.05 || at + width / 2 > b - 0.05) fail(`room '${id}': the stair does not fit on side ${side}`);
      const topY = steps * rise;
      const L = landing + (steps - 1) * run;
      const F = frame(...[against(side, at, 0)].map((p) => [p.mx, p.mz])[0], intoF(side));
      const collider = solidRect(...Object.values(local(F, 0, L / 2)), width / 2 + 0.05, L / 2 + 0.05, intoF(side));
      const foot = { ...local(F, 0, L + 0.8), facingMap: intoF(side) };
      const doorAt = { ...local(F, 0, 0), y: topY };
      pieces.push((s) => {
        // each step a block on the floor, the top one a landing against the wall
        for (let i = steps; i >= 1; i--) {
          const z0s = i === steps ? 0 : landing + (steps - 1 - i) * run;
          const z1s = i === steps ? landing : z0s + run;
          box(s, F, 0, (i * rise) / 2, (z0s + z1s) / 2, width, i * rise, z1s - z0s, shade(style.stone, i % 2 ? 0.74 : 0.68));
          // its nosing: a darker edge on each tread, so the steps read from across the room
          box(s, F, 0, i * rise - 0.015, z1s - 0.03, width + 0.01, 0.03, 0.06, shade(style.stone, 0.5), '-y-z');
        }
        // a rail along its open side, the door shut at its head
        box(s, F, width / 2 + 0.03, topY / 2 + 0.5, L / 2, 0.05, 0.05, L, style.woodDark);
        s.quad(F.p(-0.5, topY, 0.012), F.p(0.5, topY, 0.012), F.p(0.5, topY + doorH, 0.012), F.p(-0.5, topY + doorH, 0.012), F.n(0, 0, 1), style.woodDark);
        box(s, F, 0, topY + doorH + 0.06, 0.03, 1.2, 0.12, 0.06, style.wood);
        for (const sx of [-1, 1]) box(s, F, sx * 0.56, topY + doorH / 2, 0.03, 0.1, doorH, 0.06, style.wood, '-y');
        box(s, F, 0.32, topY + 1.0, 0.03, 0.06, 0.06, 0.04, style.brass, '');
      });
      return { foot, door: doorAt, top: topY, collider };
    },

    door(o = {}) {
      const side = o.side;
      wallSide(side, 'door');
      const [a, b] = innerSpan(side);
      const at = need(o.at ?? (a + b) / 2, 'door.at');
      const width = o.width ?? 1.0;
      const height = o.height ?? 2.1;
      const F = frame(...[against(side, at, 0)].map((p) => [p.mx, p.mz])[0], intoF(side));
      pieces.push((s) => {
        s.quad(F.p(-width / 2, 0.05, 0.012), F.p(width / 2, 0.05, 0.012), F.p(width / 2, height, 0.012), F.p(-width / 2, height, 0.012), F.n(0, 0, 1), style.woodDark);
        for (let i = 1; i < 4; i++) box(s, F, -width / 2 + (width * i) / 4, height / 2, 0.016, 0.012, height - 0.1, 0.008, shade(style.woodDark, 0.8), '-y');
        box(s, F, 0, height + 0.06, 0.03, width + 0.2, 0.12, 0.06, style.wood);
        for (const sx of [-1, 1]) box(s, F, sx * (width / 2 + 0.05), height / 2, 0.03, 0.1, height, 0.06, style.wood, '-y');
        box(s, F, width * 0.32, 1.0, 0.03, 0.06, 0.06, 0.04, style.brass, '');
      });
      return { ...local(F, 0, 0.7), facingMap: intoF(side) + PI };
    },

    hatch(o = {}) {
      const side = o.side;
      wallSide(side, 'hatch');
      const [a, b] = innerSpan(side);
      const at = need(o.at ?? (a + b) / 2, 'hatch.at');
      const { width = 1.4, sill = 1.0, head = 1.9 } = o;
      const F = frame(...[against(side, at, 0)].map((p) => [p.mx, p.mz])[0], intoF(side));
      pieces.push((s) => {
        s.quad(F.p(-width / 2, sill, 0.012), F.p(width / 2, sill, 0.012), F.p(width / 2, head, 0.012), F.p(-width / 2, head, 0.012), F.n(0, 0, 1), 0x2a2420);
        box(s, F, 0, sill - 0.03, 0.12, width + 0.2, 0.06, 0.26, style.woodLight);
        box(s, F, 0, head + 0.05, 0.03, width + 0.2, 0.1, 0.06, style.wood);
        for (const sx of [-1, 1]) box(s, F, sx * (width / 2 + 0.05), (sill + head) / 2, 0.03, 0.1, head - sill, 0.06, style.wood, '-y');
        for (const x of [-0.35, 0.05, 0.4]) box(s, F, x * width * 0.6, sill + 0.05, 0.14, 0.18, 0.06, 0.18, style.crock, '-y');
      });
      return { ...local(F, 0, 0.7), facingMap: intoF(side) + PI };
    },

    sign(o = {}) {
      const side = o.side;
      sideOf(side);
      const [a, b] = outerSpan(side);
      const at = need(o.at ?? (a + b) / 2, 'sign.at');
      const pictogram = o.pictogram ?? 'none';
      if (!PICTO[pictogram]) fail(`room '${id}': no pictogram '${pictogram}' (${PICTOGRAMS.join(', ')})`);
      const y = o.y ?? Math.min(2.9, H - 0.2);
      signs.push({ side, at, pictogram, y });
      rebuildShell();
      return { side, at, y };
    },

    nameBoard(o = {}) {
      const side = o.side;
      sideOf(side);
      const [a, b] = outerSpan(side);
      const width = need(o.width ?? 2.2, 'nameBoard.width');
      const at = need(o.at ?? (a + b) / 2, 'nameBoard.at');
      if (!(width >= 0.8 && at - width / 2 >= a + 0.3 && at + width / 2 <= b - 0.3)) fail(`room '${id}': a name board ${width} wide at ${at} does not fit its wall`);
      const pictogram = o.pictogram ?? 'none';
      if (!PICTO[pictogram]) fail(`room '${id}': no pictogram '${pictogram}' (${PICTOGRAMS.join(', ')})`);
      const field = o.field ?? style.board;
      const frame = o.frame ?? 0x3a3634;
      if (!Number.isInteger(field) || !Number.isInteger(frame)) fail(`room '${id}': a name board's field and frame are hexes`);
      // between the door surround's lintel (DOOR_H + 0.22) and the string course (H − 0.08), or the eave's band
      const y0 = DOOR_H + 0.32;
      const y1 = Math.min(y0 + 0.74, (E > H ? H - 0.08 : E - 0.22) - 0.06);
      if (!(y1 - y0 >= 0.4)) fail(`room '${id}': no room for a name board over the door (${(y1 - y0).toFixed(2)} high)`);
      boards.push({ side, at, pictogram, field, frame, width, y0, y1 });
      rebuildShell();
      return { side, at, y0, y1 };
    },

    finish() {
      if (finished || queued) return furn;
      // the building is handed to the kit: done at once, or — while the city's handle furnishes this site in
      // play — in a frame of its own (citykit kit.soon; RULINGS R33). Until it is done furn stays empty and hidden.
      if (typeof kit.soon === 'function') {
        queued = true;
        kit.soon(build);
      } else build();
      return furn;
    },

    near(playerPos) {
      if (!finished || !playerPos) return false;
      const r = record;
      const dx = playerPos.x - r.x;
      const dz = playerPos.z - r.z;
      const u = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
      const w = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
      const gap = Math.hypot(Math.max(0, u), Math.max(0, w));
      const showAt = open ? NEAR.openShow : NEAR.show;
      const hideAt = open ? NEAR.openHide : NEAR.hide;
      if (gap <= showAt) shown = true;
      else if (gap > hideAt) shown = false;
      furn.visible = shown;
      return shown;
    },

    setGlow(k) {
      glowK = Math.min(1, Math.max(0, isNum(k) ? k : 0));
      applyGlow();
    },

    audit() {
      const faults = [];
      for (const [i, seat] of seats.entries()) {
        if (!insideBy(seat.mx, seat.mz)) faults.push(`seat ${i} at (${seat.mx.toFixed(2)}, ${seat.mz.toFixed(2)}) is not inside`);
        const c = clearance(seat.stand.mx, seat.stand.mz);
        if (c < 0.4) faults.push(`seat ${i}'s stand is only ${c.toFixed(2)} clear of a solid`);
        if (!insideBy(seat.stand.mx, seat.stand.mz, 0.4)) faults.push(`seat ${i}'s stand is not inside by 0.4`);
        for (const [j, other] of seats.entries()) {
          const d = Math.hypot(seat.stand.mx - other.mx, seat.stand.mz - other.mz);
          if (j !== i && d < 0.4) faults.push(`seat ${i}'s stand is on seat ${j}'s chair (${d.toFixed(2)} from it)`);
        }
      }
      if (written.length > BUDGET.colliders) faults.push(`${written.length} colliders (budget ${BUDGET.colliders})`);
      if (shellTris > BUDGET.shellTris) faults.push(`shell ${shellTris} triangles (budget ${BUDGET.shellTris})`);
      const topY = shell.geometry.boundingBox?.max.y ?? 0;
      if (topY > MAX_TOP + 1e-6) faults.push(`its top is ${topY.toFixed(2)} high (DESIGN §1: none over ${MAX_TOP} in a street)`);
      if (finished && furnTris > BUDGET.furnTris) faults.push(`furnishing ${furnTris} triangles (budget ${BUDGET.furnTris})`);
      return faults;
    },

    stats() {
      return { shellTris, furnTris, colliders: written.length, halos: haloCount, furnObjects: furn.children.length, finished, seats: seats.length };
    },
  };
  let finished = false;
  let queued = false; // finish() was asked and its work handed to the kit (kit.soon), not yet done
  let shown = false;
  let furnTris = 0;
  let haloCount = 0;
  // finish()'s work: the floor, the inside faces, the ceiling and every remembered piece folded into furn, once
  function build() {
    if (finished) return;
    finished = true;
    const s = new Soup();
    const halos = [];
    drawInside(s);
    for (const draw of pieces) draw(s, halos);
    if (halos.length) lightRoom(mat, room.rect, halos, solids, seats);
    furnTris = s.tris;
    const m = new THREE.Mesh(s.geometry(), mat);
    m.name = `room-${id}-inside`;
    m.receiveShadow = true;
    furn.add(m);
    haloCount = halos.length;
    if (halos.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(halos.flatMap((h) => [h.x, h.y, h.z]), 3));
      geo.setAttribute('tint', new THREE.Float32BufferAttribute(halos.flatMap((h) => h.rgb), 3));
      geo.setAttribute('size', new THREE.Float32BufferAttribute(halos.map((h) => h.size), 1));
      haloMat = new THREE.ShaderMaterial({
        uniforms: { map: { value: softDotTexture() }, uScale: { value: 600 }, uDim: { value: 1 } },
        vertexShader: HALO_VERT,
        fragmentShader: HALO_FRAG,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
      });
      const points = new THREE.Points(geo, haloMat);
      points.name = `room-${id}-halos`;
      points.frustumCulled = false;
      const buf = new THREE.Vector2();
      points.onBeforeRender = (renderer, _scene, camera) => {
        haloMat.uniforms.uScale.value = renderer.getDrawingBufferSize(buf).y / (2 * Math.tan(((camera.fov ?? 50) * PI) / 360));
      };
      furn.add(points);
    }
    for (const p of lives) furn.add(p);
    applyGlow();
    furn.visible = shown;
  }

  // the floor, the inside faces, the ceiling (or the vault), the sills, the open door leaves
  function drawInside(s) {
    const rng = streamOf('inside');
    // the floor, 0.05 over the ground
    const y = FLOOR_Y;
    if (style.floor === 'planks') {
      const across = longX ? [iz0, iz1] : [ix0, ix1];
      const alongSpan = longX ? [ix0, ix1] : [iz0, iz1];
      const rows = Math.max(1, Math.round((across[1] - across[0]) / 0.32));
      const wRow = (across[1] - across[0]) / rows;
      for (let r = 0; r < rows; r++) {
        let a = alongSpan[0];
        const c0 = across[0] + r * wRow;
        const c1 = c0 + wRow;
        let first = true;
        while (a < alongSpan[1] - 1e-6) {
          const len = first ? 0.6 + rng() * 2.4 : 2.4 + rng() * 1.8;
          first = false;
          const b = Math.min(alongSpan[1], a + len);
          const hex = rng() < 0.5 ? style.floorA : style.floorB;
          const k = 0.93 + rng() * 0.14;
          const pt = (al, ac) => (longX ? [al, y, ac] : [ac, y, al]);
          s.quad(pt(a, c0), pt(b, c0), pt(b, c1), pt(a, c1), [0, 1, 0], hex, k);
          a = b;
        }
      }
    } else {
      const g = 1.3;
      const nz = Math.max(1, Math.round((iz1 - iz0) / g));
      const dz = (iz1 - iz0) / nz;
      for (let j = 0; j < nz; j++) {
        const za = iz0 + j * dz, zb = za + dz;
        const nx = Math.max(1, Math.round((ix1 - ix0) / g));
        const dx = (ix1 - ix0) / nx;
        const shift = j % 2 ? dx / 2 : 0;
        const cuts = [ix0];
        for (let i = 1; i <= nx; i++) cuts.push(Math.min(ix1, ix0 + i * dx - shift));
        if (shift) cuts.push(ix1);
        for (let i = 0; i < cuts.length - 1; i++) {
          if (cuts[i + 1] - cuts[i] < 1e-4) continue;
          const hex = rng() < 0.5 ? style.floorA : style.floorB;
          s.quad([cuts[i], y, za], [cuts[i + 1], y, za], [cuts[i + 1], y, zb], [cuts[i], y, zb], [0, 1, 0], hex, 0.9 + rng() * 0.2);
        }
      }
    }
    // the doorways' sills, at the floor's height
    for (const side of ['n', 's', 'e', 'w']) {
      for (const o of openings[side]) {
        if (o.kind === 'window') continue;
        s.quad(P(side, o.u0, y, -0.02), P(side, o.u1, y, -0.02), P(side, o.u1, y, T), P(side, o.u0, y, T), [0, 1, 0], style.stone);
      }
    }
    // the walls' inside faces: wainscot to 1.05, plaster above, up to the ceiling or the vault's spring
    const lid = vault ? spring : H - 0.02;
    for (const side of ['n', 's', 'e', 'w']) {
      const n = neg(SIDES[side].out);
      const d = T + LINING;
      const endWall = vault && (longX ? side === 'e' || side === 'w' : side === 'n' || side === 's');
      for (const [u0, u1, y0, y1] of cut(innerSpan(side), [0, vault ? spring : lid], openings[side])) {
        if (y0 < 1.05) s.quad(P(side, u0, y0, d), P(side, u1, y0, d), P(side, u1, Math.min(1.05, y1), d), P(side, u0, Math.min(1.05, y1), d), n, style.wainscot);
        if (y1 > 1.05) s.quad(P(side, u0, Math.max(1.05, y0), d), P(side, u1, Math.max(1.05, y0), d), P(side, u1, y1, d), P(side, u0, y1, d), n, style.plaster);
      }
      // a rail on the wainscot's head
      for (const [u0, u1] of less(innerSpan(side), openings[side].filter((o) => o.y0 < 1.1).map((o) => [o.u0, o.u1]))) {
        s.quad(P(side, u0, 1.05, d + 0.04), P(side, u1, 1.05, d + 0.04), P(side, u1, 1.1, d + 0.04), P(side, u0, 1.1, d + 0.04), n, style.woodDark);
        s.quad(P(side, u0, 1.1, d), P(side, u1, 1.1, d), P(side, u1, 1.1, d + 0.04), P(side, u0, 1.1, d + 0.04), [0, 1, 0], style.woodDark);
      }
      if (endWall) {
        // the lunette under the vault's arc
        const [ia, ib] = innerSpan(side);
        const mid = (ia + ib) / 2;
        const N = 8;
        for (let i = 0; i < N; i++) {
          const wa = -vHalf + (2 * vHalf * i) / N;
          const wb = -vHalf + (2 * vHalf * (i + 1)) / N;
          s.quad(P(side, mid + wa, spring, d), P(side, mid + wb, spring, d), P(side, mid + wb, archY(wb), d), P(side, mid + wa, archY(wa), d), n, style.plaster);
        }
      }
      // the inner sills of its windows
      for (const o of openings[side]) {
        if (o.kind !== 'window') continue;
        s.quad(P(side, o.u0 - 0.05, o.y0, T - 0.05), P(side, o.u1 + 0.05, o.y0, T - 0.05), P(side, o.u1 + 0.05, o.y0, T + 0.12), P(side, o.u0 - 0.05, o.y0, T + 0.12), [0, 1, 0], style.woodLight);
        s.quad(P(side, o.u0 - 0.05, o.y0 - 0.06, T + 0.12), P(side, o.u1 + 0.05, o.y0 - 0.06, T + 0.12), P(side, o.u1 + 0.05, o.y0, T + 0.12), P(side, o.u0 - 0.05, o.y0, T + 0.12), n, style.woodLight);
      }
      // the leaves of its doors, open against the wall inside
      for (const o of openings[side]) {
        if (o.kind !== 'door') continue;
        const w = o.u1 - o.u0;
        const leaves = w >= 1.4 ? [[o.u0 - w / 2, o.u0], [o.u1, o.u1 + w / 2]] : [[o.u1, o.u1 + w]];
        for (const [ua, ub] of leaves) {
          const [ia, ib] = innerSpan(side);
          const a = Math.max(ia, ua), b = Math.min(ib, ub);
          if (b - a < 0.3) continue;
          s.quad(P(side, a, 0.06, d + 0.08), P(side, b, 0.06, d + 0.08), P(side, b, 2.12, d + 0.08), P(side, a, 2.12, d + 0.08), n, style.woodDark);
          s.quad(P(side, a, 2.12, d), P(side, b, 2.12, d), P(side, b, 2.12, d + 0.08), P(side, a, 2.12, d + 0.08), [0, 1, 0], style.woodDark);
        }
      }
    }
    // the ceiling and its beams, or the vault
    if (!vault) {
      const cy = H - 0.02;
      s.quad([ix0, cy, iz0], [ix1, cy, iz0], [ix1, cy, iz1], [ix0, cy, iz1], [0, -1, 0], style.ceiling);
      const [aa, ab] = longX ? [ix0, ix1] : [iz0, iz1];
      const n = Math.max(1, Math.round((ab - aa) / 2.2));
      for (let i = 1; i < n; i++) {
        const a = aa + ((ab - aa) * i) / n;
        const F = longX ? frame(a, (iz0 + iz1) / 2, 0) : frame((ix0 + ix1) / 2, a, PI / 2); // (its length along local z: across the short span)
        const span = longX ? iz1 - iz0 : ix1 - ix0;
        box(s, F, 0, cy - 0.13, 0, 0.2, 0.26, span, style.beam, '+y+z-z');
      }
    } else {
      const N = 8;
      const [aa, ab] = longX ? [ix0, ix1] : [iz0, iz1];
      const mid = longX ? (iz0 + iz1) / 2 : (ix0 + ix1) / 2;
      const vp = (a, w, y2) => (longX ? [a, y2, mid + w] : [mid + w, y2, a]);
      for (let i = 0; i < N; i++) {
        const wa = -vHalf + (2 * vHalf * i) / N;
        const wb = -vHalf + (2 * vHalf * (i + 1)) / N;
        const wm = (wa + wb) / 2;
        const ny = -(archY(wm) - vYc);
        const nw = -wm;
        const nrm = longX ? [0, ny, nw] : [nw, ny, 0];
        s.quad(vp(aa, wa, archY(wa)), vp(ab, wa, archY(wa)), vp(ab, wb, archY(wb)), vp(aa, wb, archY(wb)), nrm, style.ceiling, i % 2 ? 1 : 0.96);
      }
      // the ribs
      const ribs = Math.max(1, Math.round((ab - aa) / 2.6));
      for (let r = 1; r < ribs; r++) {
        const a = aa + ((ab - aa) * r) / ribs;
        for (let i = 0; i < N; i++) {
          const wa = -vHalf + (2 * vHalf * i) / N;
          const wb = -vHalf + (2 * vHalf * (i + 1)) / N;
          const wm = (wa + wb) / 2;
          const nrm = longX ? [0, -(archY(wm) - vYc), -wm] : [-wm, -(archY(wm) - vYc), 0];
          const ya = archY(wa) - 0.12, yb = archY(wb) - 0.12;
          s.quad(vp(a - 0.16, wa, ya), vp(a + 0.16, wa, ya), vp(a + 0.16, wb, yb), vp(a - 0.16, wb, yb), nrm, style.beam);
          for (const sg of [-1, 1]) s.quad(vp(a + sg * 0.16, wa, ya), vp(a + sg * 0.16, wb, yb), vp(a + sg * 0.16, wb, archY(wb)), vp(a + sg * 0.16, wa, archY(wa)), longX ? [sg, 0, 0] : [0, 0, sg], style.beam, 0.9);
        }
        // its feet on the walls, down to the floor
        for (const sg of [-1, 1]) {
          const w = sg * (vHalf - 0.11);
          const F = longX ? frame(a, mid + w, 0) : frame(mid + w, a, 0);
          box(s, F, 0, spring / 2, 0, longX ? 0.32 : 0.22, spring, longX ? 0.22 : 0.32, style.beam, '-y');
        }
      }
    }
  }

  return room;
}
