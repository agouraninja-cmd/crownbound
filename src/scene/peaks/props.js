import * as THREE from 'three';
import { mesh, makeRng, tone, roughen, setSway, paint, bake } from '../meshUtils.js';
import { glowSprite } from '../sprites.js';

// The peaks' props: the things that stand about a mountain campus, each made in code (KIT-SEAM.md's seam).
//
// Every factory takes one options object and returns an UN-BAKED THREE.Group — front toward +z, its foot on y = 0
// — for the caller (the kit) to stand, turn and bake. Every one also takes: `colors` { primary, accent } (a
// college's cloth; the commons' teal and gold when none), `rng` or `seed` (its run of chance: the same call makes
// the same prop), `s` (a scale; userData grows with it) and, where something moves, `live` (that part kept a Group
// of its own, named in userData.parts). Stone, wood and metal come in by `color` (and `wood`, `stone`…).
// userData says what it is: `prop` (its name), `solid` { r } or { hx, hz } (about its origin) or `solids` [ … ]
// (each with x, z), `h` (its height), `sway` (the wind may move it: swayPieces(prop) finds the pieces), `parts`,
// and where it has them: `seats` [ { x, z, y, facing } ], `tops`, `glows` (what shines: meshes with userData.glow
// are UNLIT vertex colour; halos are sprites named 'halo' — the kit folds both), `water`, `board`, `opening`.
//
// The catalogue — each factory, its options (defaults), its size (w × h × d at the defaults) and its triangles:
// furniture
//   bench      len 1.6, back, stone                                     1.6×0.3×0.3    48 (back 84)
//   table      w 1.4, d 0.8, h 0.74, round, cloth (a colour)            1.4×0.7×0.8    72 (round + cloth 144)
//   stool      h 0.3, r 0.17                                            0.4×0.3×0.4    68
//   chair      color                                                    0.4×0.8×0.4    96   seats[0] at 0.29
//   cabinet    w 1.0, h 1.7, d 0.45                                     1.1×1.7×0.5   108
//   shelf      w 1.4, h 1.8, d 0.34, rows 4, with books|jars|boxes|scrolls|mixed   1.5×1.8×0.4   250–620
//   crate      w 0.6, h 0.5, d 0.6, open, full (a colour)               0.7×0.5×0.7    96
//   barrel     r 0.3, h 0.8, hoops                                      0.6×0.8×0.6   112
//   sack       n 1, r 0.26                                              0.5×0.5×0.6    30 a sack
//   chest      w 0.9, d 0.5, h 0.5, open (0–1)                          0.9×0.5×0.5   112
//   lectern    h 1.05, book                                             0.6×1.2×0.4    84
//   workbench  w 1.8, d 0.7, h 0.76, tools                              1.8×0.9×0.9   182
//   easel      h 1.7, canvas, picture (a colour)                        0.7×1.7×0.7    60
//   ladder     h 3, w 0.44, lean 0.26                                   0.5×3.0×0.8    84
//   cart       w 1.7, d 1.0, load crates|sacks|hay|barrels, live (wheels)   1.4×1.0×3.0   476 (crates 764)
//   handcart   w 1.1, d 0.7, load, live (wheels)                        0.9×0.6×1.7   428
//   rack       w 1.4, h 1.6, with tools|coats|staves|ropes              1.4×1.6×0.2   192
//   displayCase w 1.1, d 0.6, h 0.9, item crystal|book|skull|gear|crown|model, cushion 1.2×1.3×0.7   156
//   bed        w 0.9, len 1.95, h 0.42, sleeper, color (the cover)      1.0×0.8×2.0   156
//   screen     panels 3, w 0.7, h 1.7                                   1.9×1.7×0.3   180
//   rug        w 2.2, d 1.4, round                                      2.3×0.0×1.4    72
//   bookPile   n 5                                                      0.3×0.3×0.3   120
// lamps (lit by glow and halo, never a light)
//   lampPost   h 3.2, arms 1|2, light, glow                             1.3×3.3×0.9   196 (2 arms 324)
//   brazier    r 0.38, h 0.85, lit                                      0.8×0.9×0.8   262
//   wallLamp   at 2.1 (its height; its back to -z)                      0.5×1.1×0.5   128
//   lantern    h 0 (on the ground) or its height, size 1, hung          0.3×0.5×0.3    80
//   candleStand h 1.5, n 5                                             0.5×1.5×0.5   238
//   lanternString len 6, n (one a pace), h 3, sag 0.45, posts           6.1×3.3×0.2   554 (grows with len)
//   crystal    h 1.0, n 5, color                                        0.6×1.0×0.6    60
// green (all sway)
//   tree       kind oak|pine|cypress|birch|cherry|orange|olive|palm|maple|apple|willow|bamboo, h, flowers   90–264
//   bush       r 0.6, flowers                                           1.6×0.9×1.5    80
//   hedge      len 4, h 1.1, w 0.6, clipped                             4.1×1.2×0.7    88
//   planter    w 1.0, d 0.6, h 0.45, round, plant flowers|herbs|shrub|sapling, bloom   1.1×0.9×0.7  108–136
//   flowerBed  w 2, d 1, blooms [colours], edge                         2.2×0.5×1.2   256
//   cropRow    len 4, kind wheat|maize|cabbage|beans|pumpkin|herb|sunflower|vine, ridge   4.1×1.3×0.5  ~140–400
//   vinePot    h 1.7, r 0.3, bloom                                      0.7×1.7×0.8   274
//   lawnStones n 5, kind stepping|zen                                   1.1×0.1×3.8   120 (zen 252)
//   haystack   r 1.3, h 2.6                                             2.7×3.0×2.7   148
//   scarecrow  h 2.0                                                    1.7×2.0×0.6   198
//   skep       n 3 (straw hives on a bench)                             2.1×0.8×0.6   360
//   trough     len 1.8, w 0.6, h 0.5, wood                              1.8×0.6×0.7    96
// cloth (in the college's colours; live: the cloth a Group of its own)
//   flagPole   h 6, w 1.5, pattern band|stripes|pales|quarters|pennant|cross|disc                 1.8×6.2×0.5   188
//   bannerPole h 4.2, w 0.75, drop 2.0, device disc|stripe|chevron              0.9×4.4×0.4   160
//   bunting    len 6, h 2.8, sag 0.4, posts                            6.0×0.7×0.0   150
//   awning     w 2.4, d 1.4, h 2.1, rise 0.45, posts                   2.4×2.6×1.4   192
//   parasol    r 1.3, h 2.3, gores 8, table                             2.6×2.5×2.6   110
// civic
//   fountain   r 2, tiers 0–3                                           4.5×2.8×4.5   108–470
//   statue     kind scholar|scales|athlete|globe|book|gear|leaf, base   1.1×3.4×1.1   108–548
//   well       r 0.8, roof                                              2.3×2.5×1.7   176
//   sundial    h 1.0                                                    0.7×1.3×0.7   194
//   noticeBoard w 2.0, h 1.2, notes 7, roof                             2.5×2.4×0.5   192
//   marketStall w 2.4, d 1.3, wares produce|cloth|books                 2.6×2.4×1.6   ~400
//   archway    w 3, h 4, d 0.8, style round|pointed|square, pier 0.6    4.3×4.6×0.9    96–204
//   obelisk    h 5, tip                                                 1.4×5.0×1.4    48
//   pedestal   w 0.6, h 1.1, top urn|bust|ball|book|null                0.8×1.1×0.8    36–186
//   column     h 4, r 0.3, broken                                       0.8×4.0×0.8   136 (broken 120)
//   podium     w 0.9                                                    0.9×1.1×0.8    72
// fences & works
//   fence      len 4, kind rail|iron|rope|hurdle                        4.1×1.1×0.1    84–192
//   bollard    h 0.8, kind stone|iron|wood                              0.2×0.9×0.3    68
//   chainPosts len 4, h 0.8                                             4.2×0.8×0.3   192
//   gearWheel  r 0.6, teeth 12, stand, live (it turns)                  1.2×1.2×0.2   288 (stand 344)
//   pipeRun    len 4, r 0.09, h 1.4, valve, drop                        4.1×1.8×0.3   344
//   tank       r 0.8, h 2, lying                                        1.6×2.9×1.8   230
//   anvil      hammer                                                   0.8×0.9×0.6   112
//   wheel      r 0.5, spokes 8, lean 0.22, stand                        1.0×1.0×0.3   172 (stand 228)
//   pulley     h 3.2, arm 1.3, load crate|sack|null                     0.9×3.2×2.1   268
//   scaffold   w 3, h 4, d 1.2, lift 2, ladder                          3.9×5.0×1.4   340
//   glassJar   kind jar|flask|bottle, r 0.09, h 0.24, fill 0.6          0.2×0.3×0.2    70
//   glassware  w 1.0, n 6                                               1.0×0.3×0.3   440
//   instrumentStand kind theodolite|scale|retort|microscope|armillary|level   0.9×1.6×0.8  64–306
//   globe      r 0.3, stand                                             0.6×1.4×0.7   230
//   telescope  len 1.5, h 1.45, tilt 0.55                               1.0×2.1×1.5   220
//   chalkEasel w 1.3, h 1.9, marks                                      1.3×1.9×1.0   356
//   brickStack w 1.0, d 0.7, h 0.7                                      1.0×0.8×0.7   204
//   timberStack len 3, n 3, rows 2, round                               3.0×0.5×0.9    96 (round 384)
//   sawhorse   w 1.2, h 0.7, work                                       1.2×0.7×0.7    60
//   skeleton   h 1.75 (on its stand)                                    0.6×2.0×0.6   418
// sport
//   weights    kind barbell|stones|rack                                 2.0×1.4×0.6   276–584
//   net        len 8, h 1.0                                             8.2×1.2×0.1   304 (len 5: 232)
//   target     r 0.6, h 1.25                                            1.2×1.9×1.1   324
//   goal       w 3.6, h 2.2, d 1.1                                      3.7×2.3×1.2   280
//
// Also exported: PROPS (name → factory), TREE_KINDS, STATUE_KINDS, INSTRUMENT_KINDS, swayPieces(prop),
// propTriangles(prop), and three of the tools for skyways.js — beam(g, a, b, t, color, { seg, d, taper, shadow,
// open }) (a bar from a to b), slung(g, a, b, sag, n, t, color) (a rope hung between two points) and
// ring(r0, r1, depth, seg) (a flat ring's geometry).
// DEVIATIONS from KIT-SEAM.md: `lantern` is a prop of its own (a lantern on the ground, at a height, or hung),
// beside lampPost / wallLamp; `beam`, `slung` and `ring` are exported for skyways.js. Over a prop's few hundred
// triangles: a cart laden with crates (764), a shelf of scrolls (~620), a long lanternString (~90 a lantern).

// ---------- the tools every prop is made with ----------

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
const cone = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg);
const ball = (r, w = 6, h = 4) => new THREE.SphereGeometry(r, w, h);
const lump = (r, detail = 0) => new THREE.IcosahedronGeometry(r, detail);
const gem = (r) => new THREE.OctahedronGeometry(r, 0);
const hoop = (r, tube, seg = 12, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
const TAU = Math.PI * 2;
const HALF = Math.PI / 2;

// The colours props are made of when none is given. Stone, wood and metal take the peak's own through `color`
// (palette.wall, palette.wood, palette.metal): these are only what stands in for them.
const C = {
  oak: 0x7a5534, oakDark: 0x5a3d26, oakPale: 0x94734a, deal: 0xb8935a,
  stone: 0xd8c7a0, stoneDark: 0xb9a57c, rock: 0x8d8a82,
  iron: 0x3a3a3f, steel: 0x6c6f72, brass: 0xc9a14a, copper: 0xb8693a, verdigris: 0x72b0a0,
  rope: 0xb8a57a, straw: 0xc8a35a, linen: 0xe6dcc4, canvas: 0xd8cfae, parchment: 0xe6d6ae, leather: 0x6b3a26,
  clay: 0xc46a43, slate: 0x2c3833, soil: 0x4a3626, water: 0x5fb6c4, glass: 0xbfe0dc,
  leaf: 0x4f8a3c, leafDark: 0x2f5a3c, leafPale: 0x8fb85a, flame: 0xffd48a, ember: 0xff8a3a,
};
// the commons' own cloth, when no college is named
const cloth = (o) => ({ primary: 0x2f7f7a, accent: 0xd7a83f, ...(o.colors ?? {}) });

// A prop begins: its Group, and its own run of chance — the caller's `rng`, or a `seed`, or one of the prop's
// own (so the same call makes the same prop, and a peak that wants its trees to differ hands on its rng).
function begin(name, o) {
  const g = new THREE.Group();
  g.name = name;
  let seed = 0;
  for (let i = 0; i < name.length; i++) seed = (Math.imul(seed, 31) + name.charCodeAt(i)) | 0;
  return { g, rng: o.rng ?? makeRng(o.seed ?? seed) };
}
// …and ends: what it says of itself (userData), which grows with it when `s` (a scale) is given
function done(g, o, data = {}) {
  const s = o.s ?? 1;
  g.userData = { prop: g.name, ...data };
  if (s === 1) return g;
  g.scale.multiplyScalar(s);
  const d = g.userData;
  const grow = (c) => {
    for (const key of ['x', 'y', 'z', 'r', 'hx', 'hz', 'w', 'h', 'size']) if (typeof c[key] === 'number') c[key] *= s;
  };
  for (const key of ['h', 'seat', 'top', 'reach', 'r']) if (typeof d[key] === 'number') d[key] *= s;
  for (const key of ['solid', 'water', 'board', 'opening']) if (d[key]) grow(d[key]);
  for (const list of [d.solids, d.glows, d.seats, d.tops]) if (list) list.forEach(grow);
  if (d.decks) d.decks = d.decks.map((y) => y * s);
  return g;
}

const put = (g, geo, color, opts) => {
  const m = mesh(geo, color, opts);
  g.add(m);
  return m;
};
const jitter = (rng, color, spread = 0.07) => tone(color, 1 - spread + rng() * spread * 2);
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _dir = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
// A bar from a to b ([x, y, z] each): a box t wide (d deep), or with `seg` a round of that many sides (r0 → r1
// lets it taper). The way to make anything that is not square to the axes: a brace, a leg, a bough.
function beam(g, a, b, t, color, { seg = 0, d = t, taper = 1, shadow = true, open = true } = {}) {
  _a.set(a[0], a[1], a[2]);
  _b.set(b[0], b[1], b[2]);
  const len = _a.distanceTo(_b);
  const m = mesh(seg ? cyl((t / 2) * taper, t / 2, len, seg, open) : box(t, len, d), color, { shadow });
  m.position.copy(_a).add(_b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, _dir.copy(_b).sub(_a).normalize());
  g.add(m);
  return m;
}
// A line hung from a to b, sagging `sag` at its middle, in n straight lengths. Returns the points along it
// (n + 1 of them), to hang things from.
function slung(g, a, b, sag, n, t, color, { seg = 0 } = {}) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    pts.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - sag * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k]);
  }
  for (let i = 0; i < n; i++) beam(g, pts[i], pts[i + 1], t, color, { seg, shadow: false });
  return pts;
}

// Another Group's pieces taken into g as g's own, where that Group stands (its place, turn and scale): they
// then bake with g as one mesh. (A prop made of other props — a laden cart — would else be a mesh each.)
function graft(g, from) {
  from.updateMatrixWorld(true);
  const pieces = [];
  from.traverse((o) => {
    if (o.isMesh) pieces.push(o);
  });
  for (const piece of pieces) {
    piece.geometry.applyMatrix4(piece.matrixWorld);
    piece.position.set(0, 0, 0);
    piece.rotation.set(0, 0, 0);
    piece.scale.set(1, 1, 1);
    g.add(piece);
  }
  return pieces;
}

// A part that can move — a wheel to turn, a lid to lift, a flag to swing. ONLY when the prop is made with
// `live: true`: its pieces are then folded into one mesh HERE and hung on a Group of their own, which is what
// userData.parts names (the kit's bake finds nothing left to fold and leaves it be; a moving part costs a draw
// call). Otherwise its pieces join the rest of the prop and bake with it, and there is no such part.
function moving(g, group, live) {
  if (!live) {
    graft(g, group);
    return null;
  }
  group.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true; // one mesh, not one that casts and one that does not
  });
  bake(group);
  g.add(group);
  return group;
}
// the parts a prop names: those that are live, or nothing at all
function partsOf(named) {
  const live = Object.entries(named).filter(([, part]) => part);
  return live.length ? Object.fromEntries(live) : undefined;
}

// Cloth the wind may take: its pieces weighed (0 where it is made fast … 1 where it flies free) and marked as
// swaying. In the kit's swaying batch (swayPieces) it stirs; baked, it hangs still.
function flutter(pieces, weigh) {
  for (const piece of pieces) {
    setSway(piece.geometry, weigh);
    piece.userData.sway = true;
  }
}

// A ring with a square section about the z axis: r0 its hole, r1 its rim, `depth` thick. (A torus's four-sided
// section is a diamond; this is the flat-faced ring a wheel's felloe, a gear and a hand wheel are.)
function ring(r0, r1, depth, seg) {
  const pos = [];
  const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d); // counter-clockwise from outside
  const at = (r, i, z) => [Math.cos((i / seg) * TAU) * r, Math.sin((i / seg) * TAU) * r, z];
  const f = depth / 2;
  for (let i = 0; i < seg; i++) {
    const j = i + 1;
    quad(at(r1, i, -f), at(r1, j, -f), at(r1, j, f), at(r1, i, f)); // the rim, facing out
    quad(at(r0, j, -f), at(r0, i, -f), at(r0, i, f), at(r0, j, f)); // the hole, facing in
    quad(at(r0, i, f), at(r1, i, f), at(r1, j, f), at(r0, j, f)); // the front
    quad(at(r0, j, -f), at(r1, j, -f), at(r1, i, -f), at(r0, i, -f)); // the back
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}
// a geometry of bare triangles: each three points [x, y, z], counter-clockwise seen from the side that shows
function tris(faces) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(faces.flat(2), 3));
  geo.computeVertexNormals();
  return geo;
}

// What glows. A lamp is never a light: its flame is an UNLIT piece (one material for every flame on a peak, its
// colour on the vertices — the kit may fold them all into one mesh) and a halo, an additive sprite. Each prop
// that glows lists its halos in userData.lit (dim them by day: halo.material.opacity = halo.userData.opacity × k)
// and says where they are in userData.glows. `glow: false` leaves both out and the flame an ordinary lit piece.
const UNLIT = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
UNLIT.name = 'prop-glow';
function flame(g, geo, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, glow = true } = {}) {
  if (!glow) return put(g, geo, color, { x, y, z, rx, ry, rz, shadow: false });
  const m = new THREE.Mesh(paint(geo.index ? geo.toNonIndexed() : geo, color), UNLIT);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.userData.glow = true;
  g.add(m);
  return m;
}
function halo(g, lit, glows, color, size, { x = 0, y = 0, z = 0, opacity = 0.55, glow = true } = {}) {
  glows.push({ x, y, z, color, size });
  if (!glow) return null;
  const sprite = glowSprite(color, size, opacity);
  sprite.position.set(x, y, z);
  sprite.name = 'halo';
  sprite.userData.opacity = opacity;
  g.add(sprite);
  lit.push(sprite);
  return sprite;
}

// A leafy piece: a geometry already in the prop's own frame (so its sway can be weighed by where it is), shown
// by a mesh that says it is foliage. bake() drops the weights and it stands still; swayPieces() keeps them.
function leafy(g, geo, color, weigh) {
  if (weigh) setSway(geo, weigh);
  const m = mesh(geo, color);
  m.userData.sway = true;
  g.add(m);
  return m;
}
// a ragged ball of leaves at (x, y, z), squashed by sy, in the prop's frame
function leafBall(rng, r, x, y, z, { sy = 0.8, sx = 1, detail = 0, rough = 0.14 } = {}) {
  const geo = roughen(lump(r, detail), r * rough, Math.floor(rng() * 9999));
  geo.scale(sx, sy, sx);
  geo.rotateY(rng() * TAU);
  geo.translate(x, y, z);
  return geo;
}
// a blade — a frond, a strand, a long leaf: a three-sided spike pressed flat, from `at`, `len` long, pointing
// along (yaw about y, pitch up from level)
function blade(len, width, at, yaw, pitch, thick = 0.25) {
  const geo = cone(width / 2, len, 3);
  geo.scale(1, 1, thick);
  geo.translate(0, len / 2, 0); // its foot at the origin, its point up
  geo.rotateX(HALF - pitch); // laid forward (+z), raised by pitch
  geo.rotateY(yaw);
  geo.translate(at[0], at[1], at[2]);
  return geo;
}

// The pieces of a prop as triangle soups for a swaying batch (meshUtils.makeBatch({ sway: true })): each in the
// prop's own frame (its scale applied), carrying `color` and `sway` — a leaf's own weights, a trunk's nought.
// For a prop whose userData.sway is true:   for (const geo of swayPieces(tree)) batch.add(geo, { x, y, z, ry });
export function swayPieces(prop) {
  prop.updateMatrixWorld(true);
  const toProp = new THREE.Matrix4().copy(prop.matrixWorld).invert();
  const scale = new THREE.Matrix4().makeScale(prop.scale.x, prop.scale.y, prop.scale.z);
  const m4 = new THREE.Matrix4();
  const out = [];
  prop.traverse((o) => {
    if (!o.isMesh || !o.material.userData.shared) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(m4.multiplyMatrices(toProp, o.matrixWorld).premultiply(scale));
    for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'sway') geo.deleteAttribute(name);
    paint(geo, o.material.color);
    if (!geo.attributes.sway) setSway(geo, () => 0);
    out.push(geo);
  });
  return out;
}

// how many triangles a prop is (the benches print it against the budget)
export function propTriangles(prop) {
  let n = 0;
  prop.traverse((o) => {
    if (o.isMesh) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  });
  return n;
}

// ======================================================================================================
// FURNITURE
// ======================================================================================================

// A bench: a plank on two board ends, a stretcher between. The seat's top is 0.30 — what the figures sit
// (people.js). back: a rail behind · stone: a slab on two blocks.
export function bench(o = {}) {
  const { len = 1.6, back = false, stone = false, color = stone ? C.stone : C.oak } = o;
  const { g, rng } = begin('bench', o);
  const top = 0.3;
  if (stone) {
    put(g, box(len, 0.1, 0.42), color, { y: top - 0.05 });
    for (const s of [-1, 1]) put(g, box(0.22, top - 0.1, 0.36), tone(color, 0.9), { x: s * (len / 2 - 0.22), y: (top - 0.1) / 2 });
  } else {
    put(g, box(len, 0.05, 0.34), jitter(rng, color), { y: top - 0.025 });
    for (const s of [-1, 1]) put(g, box(0.05, top - 0.05, 0.3), tone(color, 0.85), { x: s * (len / 2 - 0.12), y: (top - 0.05) / 2 });
    put(g, box(len - 0.3, 0.06, 0.04), tone(color, 0.8), { y: 0.12 });
  }
  if (back) {
    for (const s of [-1, 1]) put(g, box(0.05, 0.42, 0.05), tone(color, 0.85), { x: s * (len / 2 - 0.12), y: top + 0.2, z: -0.16, rx: -0.12 });
    put(g, box(len, 0.14, 0.035), jitter(rng, color), { y: top + 0.34, z: -0.185, rx: -0.12 });
  }
  const n = Math.max(1, Math.floor(len / 0.6));
  const seats = [];
  for (let i = 0; i < n; i++) seats.push({ x: (i - (n - 1) / 2) * (len / n), z: 0.0 });
  return done(g, o, { solid: { hx: len / 2, hz: 0.2 }, h: back ? 0.78 : top, seat: top, seats });
}

// A table. h: 0.55 to sit at (the desks' height), 0.72–0.78 to stand and work at (where the chores' hands are).
// round: a round top on one turned leg · cloth: a colour — a cloth laid over it, hanging at the sides.
export function table(o = {}) {
  const { w = 1.4, d = 0.8, h = 0.74, round = false, cloth: laid = null, color = C.oak } = o;
  const { g, rng } = begin('table', o);
  const wood = jitter(rng, color);
  if (round) {
    const r = w / 2;
    put(g, cyl(r, r, 0.05, 10), wood, { y: h - 0.025 });
    put(g, cyl(0.07, 0.09, h - 0.1, 6, true), tone(color, 0.85), { y: (h - 0.05) / 2 + 0.02 });
    put(g, cyl(0.3, 0.34, 0.05, 8), tone(color, 0.8), { y: 0.025 });
    if (laid !== null) put(g, cyl(r + 0.02, r + 0.06, 0.22, 10, true), laid, { y: h - 0.1 });
    if (laid !== null) put(g, cyl(r + 0.02, r + 0.02, 0.012, 10), tone(laid, 1.06), { y: h + 0.004 });
    return done(g, o, { solid: { r: r * 0.9 }, h, top: h });
  }
  put(g, box(w, 0.06, d), wood, { y: h - 0.03 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.07, h - 0.06, 0.07), tone(color, 0.84), { x: sx * (w / 2 - 0.09), y: (h - 0.06) / 2, z: sz * (d / 2 - 0.09) });
  put(g, box(w - 0.24, 0.05, 0.04), tone(color, 0.78), { y: h * 0.28 });
  if (laid !== null) {
    put(g, box(w + 0.04, 0.012, d + 0.04), tone(laid, 1.06), { y: h + 0.004 });
    for (const sz of [-1, 1]) put(g, box(w + 0.04, 0.2, 0.012), laid, { y: h - 0.1, z: sz * (d / 2 + 0.02) });
    for (const sx of [-1, 1]) put(g, box(0.012, 0.2, d + 0.04), tone(laid, 0.94), { x: sx * (w / 2 + 0.02), y: h - 0.1 });
  }
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h, top: h });
}

// A three-legged stool, its seat 0.30 up.
export function stool(o = {}) {
  const { h = 0.3, r = 0.17, color = C.oak } = o;
  const { g, rng } = begin('stool', o);
  put(g, cyl(r, r * 0.94, 0.045, 8), jitter(rng, color), { y: h - 0.0225 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    beam(g, [Math.sin(a) * r * 0.5, h - 0.04, Math.cos(a) * r * 0.5], [Math.sin(a) * r * 1.05, 0, Math.cos(a) * r * 1.05], 0.04, tone(color, 0.82));
  }
  return done(g, o, { solid: { r: r * 0.9 }, h, seat: h, seats: [{ x: 0, z: 0 }] });
}

// A chair, the stone kit's desk chair turned to face +z: its seat 0.29 up, its back behind (-z).
export function chair(o = {}) {
  const { color = C.oak } = o;
  const { g, rng } = begin('chair', o);
  const wood = jitter(rng, color);
  put(g, box(0.44, 0.06, 0.42), tone(wood, 0.95), { y: 0.26 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.05, 0.26, 0.05), tone(wood, 0.8), { x: sx * 0.18, y: 0.13, z: sz * 0.17 });
  for (const sx of [-1, 1]) put(g, box(0.05, 0.5, 0.05), tone(wood, 0.84), { x: sx * 0.19, y: 0.53, z: -0.2, rx: -0.06 });
  put(g, box(0.42, 0.2, 0.035), wood, { y: 0.64, z: -0.21, rx: -0.06 });
  return done(g, o, { solid: { r: 0.26 }, h: 0.78, seat: 0.29, seats: [{ x: 0, z: 0.02 }] });
}

// A cupboard with two doors, a cornice and a plinth: its back to -z.
export function cabinet(o = {}) {
  const { w = 1.0, h = 1.7, d = 0.45, color = C.oak } = o;
  const { g, rng } = begin('cabinet', o);
  const wood = jitter(rng, color);
  put(g, box(w, h - 0.16, d), tone(wood, 0.9), { y: 0.08 + (h - 0.16) / 2 });
  put(g, box(w + 0.06, 0.08, d + 0.04), tone(wood, 0.74), { y: 0.04 }); // the plinth
  put(g, box(w + 0.1, 0.08, d + 0.07), tone(wood, 0.8), { y: h - 0.04 }); // the cornice
  for (const s of [-1, 1]) {
    put(g, box(w / 2 - 0.05, h - 0.3, 0.03), wood, { x: s * (w / 4 - 0.005), y: h / 2, z: d / 2 + 0.01 }); // a door
    put(g, box(w / 2 - 0.19, h - 0.46, 0.012), tone(wood, 1.12), { x: s * (w / 4 - 0.005), y: h / 2, z: d / 2 + 0.03, shadow: false }); // …its panel
    put(g, box(0.03, 0.09, 0.03), C.brass, { x: s * 0.05, y: h / 2, z: d / 2 + 0.04, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h });
}

// Open shelves against a wall (its back to -z), laden. with: 'jars' | 'books' | 'boxes' | 'scrolls' | 'mixed' |
// null (bare). rows: how many shelves.
const BOOK_COLOURS = [0x7a2e2a, 0x2f5a7a, 0x3d6b3a, 0x8a6a2a, 0x5a3a6a, 0xa8553a, 0x2f7f7a, 0xd7c9a0, 0x6b4a2e];
const JAR_COLOURS = [0x9a6a3a, 0x7a9a5a, 0xc8b06a, 0x8a4a3a, 0x5a7a8a, 0xd8d0b8, 0xa87a9a, 0x6a8a4a];
export function shelf(o = {}) {
  const { w = 1.4, h = 1.8, d = 0.34, rows = 4, with: load = 'mixed', color = C.oak } = o;
  const { g, rng } = begin('shelf', o);
  const wood = jitter(rng, color);
  put(g, box(w, h, 0.04), tone(wood, 0.72), { y: h / 2, z: -d / 2 + 0.02 });
  for (const s of [-1, 1]) put(g, box(0.05, h, d), tone(wood, 0.88), { x: s * (w / 2 - 0.025), y: h / 2 });
  put(g, box(w + 0.06, 0.05, d + 0.03), tone(wood, 0.8), { y: h - 0.025 });
  const gap = (h - 0.12) / rows;
  for (let i = 0; i < rows; i++) {
    const y = 0.07 + i * gap;
    put(g, box(w - 0.1, 0.04, d - 0.04), wood, { y, z: 0.02 });
    const kind = load === 'mixed' ? ['books', 'jars', 'boxes', 'scrolls'][(i + Math.floor(rng() * 4)) % 4] : load;
    if (!kind) continue;
    let x = -w / 2 + 0.1;
    const end = w / 2 - 0.1;
    const top = y + 0.02;
    while (x < end - 0.08) {
      if (kind === 'books') {
        // a run of books is one block of a colour; here and there one leans
        const run = Math.min(end - x, 0.1 + rng() * 0.22);
        const tall = Math.min(gap - 0.08, 0.2 + rng() * 0.1);
        const lean = rng() < 0.2 ? 0.22 : 0;
        put(g, box(run, tall, 0.2), pick(rng, BOOK_COLOURS), { x: x + run / 2, y: top + tall / 2, z: 0.03 - rng() * 0.03, rz: lean, shadow: false });
        x += run + (lean ? 0.07 : 0.012) + (rng() < 0.18 ? 0.1 : 0);
      } else if (kind === 'jars') {
        const r = 0.05 + rng() * 0.025;
        const tall = Math.min(gap - 0.1, 0.14 + rng() * 0.1);
        // (open-ended: the shelf hides its foot and the lid its mouth — a shelf of jars was a thousand triangles)
        put(g, cyl(r * 0.9, r, tall, 5, true), pick(rng, JAR_COLOURS), { x: x + r, y: top + tall / 2, z: 0.03, ry: rng() * 3, shadow: false });
        put(g, box(r * 1.3, 0.03, r * 1.3), rng() < 0.5 ? C.linen : 0x8a6a4a, { x: x + r, y: top + tall + 0.015, z: 0.03, ry: rng(), shadow: false });
        x += r * 2 + 0.05 + rng() * 0.07;
      } else if (kind === 'boxes') {
        const run = Math.min(end - x, 0.18 + rng() * 0.2);
        const tall = Math.min(gap - 0.08, 0.12 + rng() * 0.12);
        put(g, box(run, tall, 0.22), jitter(rng, rng() < 0.5 ? C.deal : C.oakPale, 0.1), { x: x + run / 2, y: top + tall / 2, z: 0.03, shadow: false });
        x += run + 0.04 + rng() * 0.08;
      } else {
        // scrolls: laid on their sides, their ends toward the room, in a heap of three
        const r = 0.04;
        const heap = rng() < 0.5 ? [[0, 0], [r * 2.1, 0], [r * 1.05, r * 1.8]] : [[0, 0], [r * 2.1, 0]];
        for (const [dx, dy] of heap) put(g, cyl(r, r, 0.26, 4), jitter(rng, C.parchment, 0.06), { x: x + r + dx, y: top + r + dy, z: 0.02, rx: HALF, ry: Math.PI / 4, shadow: false });
        x += r * 4.2 + 0.14 + rng() * 0.14;
      }
    }
  }
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h });
}
// A slatted crate. open: no lid, and what is in it showing (a colour: `full`).
export function crate(o = {}) {
  const { w = 0.6, h = 0.5, d = 0.6, open = false, full = null, color = C.deal } = o;
  const { g, rng } = begin('crate', o);
  const wood = jitter(rng, color);
  put(g, box(w, h, d), tone(wood, 0.92), { y: h / 2 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.06, h + 0.02, 0.06), tone(wood, 0.76), { x: sx * (w / 2), y: h / 2, z: sz * (d / 2) });
  for (const sz of [-1, 1]) put(g, box(w, 0.06, 0.02), tone(wood, 0.8), { y: h * 0.5, z: sz * (d / 2 + 0.01), rz: 0.5 * sz, shadow: false });
  if (!open) put(g, box(w + 0.04, 0.04, d + 0.04), tone(wood, 1.04), { y: h + 0.02 });
  else if (full !== null) put(g, box(w - 0.08, 0.05, d - 0.08), full, { y: h - 0.01, shadow: false });
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h, top: h + (open ? 0 : 0.04) });
}

// A cask on its end, bulged and hooped.
export function barrel(o = {}) {
  const { r = 0.3, h = 0.8, color = C.oak, hoops = C.iron } = o;
  const { g, rng } = begin('barrel', o);
  const wood = jitter(rng, color);
  put(g, cyl(r, r * 0.86, h / 2, 8, true), wood, { y: h * 0.25 });
  put(g, cyl(r * 0.86, r, h / 2, 8, true), tone(wood, 0.94), { y: h * 0.75 });
  put(g, cyl(r * 0.8, r * 0.8, 0.02, 8), tone(wood, 0.8), { y: h - 0.04 });
  for (const k of [0.14, 0.5, 0.86]) {
    const rr = r * (0.87 + 0.13 * (1 - Math.abs(k - 0.5) * 2)) + 0.008;
    put(g, cyl(rr, rr, 0.04, 8, true), hoops, { y: h * k, shadow: false });
  }
  return done(g, o, { solid: { r }, h, top: h - 0.03 });
}

// A sack, or a heap of them (n).
export function sack(o = {}) {
  const { n = 1, r = 0.26, color = C.canvas } = o;
  const { g, rng } = begin('sack', o);
  const spots = [[0, 0, 0], [r * 1.7, 0, r * 0.3], [r * 0.8, 0, -r * 1.4], [r * 0.8, r * 1.15, -r * 0.3], [-r * 0.9, 0, -r * 1.2]];
  for (let i = 0; i < Math.min(n, spots.length); i++) {
    const [x, y, z] = spots[i];
    const cloth = jitter(rng, color, 0.08);
    const body = put(g, roughen(lump(r), r * 0.1, i * 7 + 3), cloth, { x, y: y + r * 0.82, z, ry: rng() * TAU });
    body.scale.set(1, 0.95, 0.82);
    put(g, cone(r * 0.3, r * 0.4, 5), tone(cloth, 0.86), { x: x + (rng() - 0.5) * 0.06, y: y + r * 1.78, z, rx: Math.PI });
  }
  return done(g, o, { solid: { r: n > 1 ? r * 2 : r }, h: r * 2 });
}

// A chest with a rounded lid, iron-bound. open: how far its lid stands open (radians).
// live: userData.parts.lid, hinged at its back edge (rotation.x < 0 opens it).
export function chest(o = {}) {
  const { w = 0.9, d = 0.5, h = 0.5, open = 0, color = C.oak } = o;
  const { g, rng } = begin('chest', o);
  const wood = jitter(rng, color);
  put(g, box(w, h * 0.62, d), wood, { y: h * 0.31 });
  for (const s of [-1, 1]) put(g, box(0.05, h * 0.62 + 0.01, d + 0.02), C.iron, { x: s * w * 0.3, y: h * 0.31, shadow: false });
  put(g, box(0.1, 0.12, 0.03), C.brass, { y: h * 0.52, z: d / 2 + 0.012, shadow: false });
  const lid = new THREE.Group();
  lid.position.set(0, h * 0.62, -d / 2);
  const arch = put(lid, cyl(d / 2, d / 2, w, 8, false), tone(wood, 0.92), { z: d / 2, rz: HALF });
  arch.scale.set(0.55, 1, 1); // a low arch, not a half barrel (squashed along its own x: the world's y)
  for (const s of [-1, 1]) {
    const band = put(lid, cyl(d / 2 + 0.01, d / 2 + 0.01, 0.05, 8, true), C.iron, { x: s * w * 0.3, z: d / 2, rz: HALF, shadow: false });
    band.scale.set(0.55, 1, 1);
  }
  lid.rotation.x = -open;
  const live = moving(g, lid, o.live);
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h: h * 0.9, parts: partsOf({ lid: live }) });
}

// A lectern: a sloped desk on a post, a book lying open on it. He who reads stands behind it (-z), facing +z.
export function lectern(o = {}) {
  const { h = 1.05, color = C.oak, book = true } = o;
  const { g, rng } = begin('lectern', o);
  const wood = jitter(rng, color);
  put(g, box(0.5, 0.06, 0.42), tone(wood, 0.8), { y: 0.03 });
  put(g, box(0.12, h - 0.12, 0.12), tone(wood, 0.88), { y: h / 2 });
  put(g, box(0.56, 0.04, 0.44), wood, { y: h, rx: -0.42 });
  put(g, box(0.56, 0.05, 0.03), tone(wood, 0.8), { y: h + 0.1, z: 0.19, rx: -0.42 }); // the lip the book rests on (toward the room)
  if (book) {
    for (const s of [-1, 1]) put(g, box(0.19, 0.025, 0.28), C.parchment, { x: s * 0.1, y: h + 0.03, z: 0.0, rx: -0.42, rz: s * -0.06, shadow: false });
    put(g, box(0.41, 0.012, 0.3), 0x6a2a32, { y: h + 0.012, rx: -0.42, shadow: false });
  }
  return done(g, o, { solid: { r: 0.3 }, h: h + 0.2 });
}

// A heavy workbench: a thick top on four legs, a shelf below, a vise at one end and tools left lying.
export function workbench(o = {}) {
  const { w = 1.8, d = 0.7, h = 0.76, tools = true, color = C.oak } = o;
  const { g, rng } = begin('workbench', o);
  const wood = jitter(rng, color);
  put(g, box(w, 0.09, d), wood, { y: h - 0.045 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.1, h - 0.09, 0.1), tone(wood, 0.82), { x: sx * (w / 2 - 0.12), y: (h - 0.09) / 2, z: sz * (d / 2 - 0.1) });
  put(g, box(w - 0.3, 0.035, d - 0.24), tone(wood, 0.76), { y: 0.2 });
  // the vise: an iron jaw on the front edge, its screw and handle
  put(g, box(0.22, 0.14, 0.07), C.iron, { x: w / 2 - 0.3, y: h - 0.07, z: d / 2 + 0.035 });
  beam(g, [w / 2 - 0.3, h - 0.09, d / 2 + 0.07], [w / 2 - 0.3, h - 0.09, d / 2 + 0.22], 0.03, C.steel, { seg: 5 });
  beam(g, [w / 2 - 0.3, h - 0.2, d / 2 + 0.2], [w / 2 - 0.3, h + 0.02, d / 2 + 0.2], 0.018, C.steel, { seg: 4 });
  if (tools) {
    // a mallet, a plane and a chisel, where they were put down
    put(g, box(0.07, 0.07, 0.16), C.oakPale, { x: -w * 0.3, y: h + 0.035, z: 0.05, ry: 0.5 });
    beam(g, [-w * 0.3, h + 0.035, 0.05], [-w * 0.3 + 0.22, h + 0.02, 0.17], 0.025, C.oakDark, { seg: 4 });
    put(g, box(0.26, 0.06, 0.07), C.oakPale, { x: 0.05, y: h + 0.03, z: -0.12, ry: -0.3 });
    put(g, box(0.05, 0.05, 0.05), C.oakDark, { x: 0.0, y: h + 0.08, z: -0.105, ry: -0.3 });
    put(g, box(0.02, 0.012, 0.22), C.steel, { x: w * 0.12, y: h + 0.008, z: 0.16, ry: 1.1, shadow: false });
    put(g, box(0.3, 0.03, 0.22), jitter(rng, C.deal, 0.1), { x: -w * 0.08, y: 0.235, z: 0.02, ry: 0.15, shadow: false }); // offcuts on the shelf
    put(g, box(0.2, 0.05, 0.12), jitter(rng, C.deal, 0.1), { x: -w * 0.06, y: 0.275, z: 0.0, ry: -0.3, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h, top: h });
}

// A painter's easel: three legs, a ledge, a canvas on it (canvas: null for none; picture: a colour laid on it).
export function easel(o = {}) {
  const { h = 1.7, canvas = C.linen, picture = null, color = C.oakPale } = o;
  const { g, rng } = begin('easel', o);
  for (const s of [-1, 1]) beam(g, [s * 0.34, 0, 0.12], [s * 0.05, h, -0.12], 0.04, color);
  beam(g, [0, 0, -0.5], [0, h * 0.94, -0.13], 0.04, tone(color, 0.86));
  put(g, box(0.62, 0.04, 0.07), tone(color, 0.9), { y: 0.62, z: 0.065, rx: -0.14 });
  if (canvas !== null) {
    put(g, box(0.62, 0.74, 0.025), canvas, { y: 1.02, z: 0.0, rx: -0.14 });
    if (picture !== null) {
      put(g, box(0.5, 0.36, 0.008), picture, { y: 0.93, z: 0.03, rx: -0.14, shadow: false });
      put(g, box(0.5, 0.22, 0.008), tone(picture, 1.3), { y: 1.21, z: -0.01, rx: -0.14, shadow: false });
      put(g, cyl(0.07, 0.07, 0.008, 6), jitter(rng, 0xf0d890, 0.05), { x: 0.13, y: 1.2, z: 0.0, rx: HALF - 0.14, shadow: false });
    }
  }
  return done(g, o, { solid: { r: 0.4 }, h });
}

// A ladder, leaned back (its head toward -z by `lean` radians): two rails and a rung every 0.3.
export function ladder(o = {}) {
  const { h = 3, w = 0.44, lean = 0.26, color = C.oakPale } = o;
  const { g } = begin('ladder', o);
  const len = h / Math.cos(lean);
  const at = (k) => [0, k * h, -k * len * Math.sin(lean)];
  for (const s of [-1, 1]) {
    const a = at(0);
    const b = at(1);
    beam(g, [s * w / 2, a[1], a[2]], [s * w / 2, b[1], b[2]], 0.05, color);
  }
  const rungs = Math.floor(len / 0.3);
  for (let i = 1; i <= rungs; i++) {
    const p = at((i * 0.3) / len);
    beam(g, [-w / 2, p[1], p[2]], [w / 2, p[1], p[2]], 0.035, tone(color, 0.86), { seg: 3, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2, hz: 0.12 }, h, reach: len * Math.sin(lean) });
}

// a spoked wheel in the x–y plane about the origin (its axle along z): a rim, a hub, spokes
function spoked(g, r, { spokes = 8, color = C.oak, tyre = C.iron, thick = 0.07 } = {}) {
  put(g, ring(r - thick * 1.3, r - 0.004, thick, 10), color);
  put(g, cyl(r, r, thick * 1.08, 10, true), tyre, { rx: HALF, shadow: false });
  put(g, cyl(r * 0.16, r * 0.16, thick * 2.2, 6), tone(color, 0.8), { rx: HALF });
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * TAU;
    beam(g, [Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12, 0], [Math.cos(a) * (r - thick * 1.2), Math.sin(a) * (r - thick * 1.2), 0], thick * 0.5, tone(color, 0.9), { seg: 3, shadow: false });
  }
}
// what a cart is laden with: 'crates' | 'sacks' | 'hay' | 'barrels' | null, on a bed w × d at height y
function laden(g, rng, load, w, d, y) {
  if (load === 'crates') {
    for (const [x, z, s] of [[-w * 0.2, 0.05, 0.5], [w * 0.22, -0.08, 0.42], [w * 0.02, 0.0, 0.36]]) {
      const c = crate({ w: s, h: s * 0.8, d: s, rng });
      c.position.set(x, y + (x === w * 0.02 ? 0.4 : 0), z);
      c.rotation.y = (rng() - 0.5) * 0.5;
      graft(g, c);
    }
  } else if (load === 'sacks') {
    const s = sack({ n: 4, r: Math.min(0.24, d * 0.26), rng });
    s.position.set(-w * 0.15, y, 0.05);
    graft(g, s);
  } else if (load === 'barrels') {
    for (const x of [-w * 0.22, w * 0.2]) {
      const b = barrel({ r: Math.min(0.26, d * 0.3), h: 0.62, rng });
      b.position.set(x, y, 0);
      graft(g, b);
    }
  } else if (load === 'hay') {
    const hay = put(g, roughen(lump(1), 0.12, 5), C.straw, { y: y + d * 0.32 });
    hay.scale.set(w * 0.5, d * 0.5, d * 0.52);
    put(g, roughen(lump(0.3), 0.05, 8), tone(C.straw, 1.08), { x: w * 0.2, y: y + d * 0.62, z: 0.05 });
  }
}

// A two-wheeled cart on its shafts (they point +z, propped on a leg). load: 'crates' | 'sacks' | 'hay' |
// 'barrels' | null. live: userData.parts.wheels, the two wheels (each turns about its own z).
export function cart(o = {}) {
  const { w = 1.7, d = 1.0, load = null, color = C.oak } = o;
  const { g, rng } = begin('cart', o);
  const wood = jitter(rng, color);
  const r = 0.5;
  const bed = r + 0.1;
  // (the cart lies along z: its bed d wide across x, w long)
  put(g, box(d, 0.06, w), wood, { y: bed });
  for (const s of [-1, 1]) {
    put(g, box(0.04, 0.3, w), tone(wood, 0.9), { x: s * (d / 2 - 0.02), y: bed + 0.18 });
    put(g, box(0.05, 0.05, w + 0.1), tone(wood, 0.76), { x: s * (d / 2 - 0.02), y: bed + 0.35 });
  }
  put(g, box(d, 0.3, 0.04), tone(wood, 0.86), { y: bed + 0.18, z: -w / 2 + 0.02 });
  put(g, box(d + 0.3, 0.07, 0.07), tone(wood, 0.7), { y: r }); // the axle
  const wheels = [-1, 1].map((s) => {
    const wheel = new THREE.Group();
    wheel.position.set(s * (d / 2 + 0.12), r, 0);
    wheel.rotation.y = HALF;
    spoked(wheel, r, { color: tone(wood, 0.94) });
    return moving(g, wheel, o.live);
  });
  for (const s of [-1, 1]) beam(g, [s * (d / 2 - 0.06), bed - 0.02, w / 2 - 0.1], [s * 0.3, bed - 0.12, w / 2 + 1.25], 0.06, tone(wood, 0.8));
  beam(g, [0, bed - 0.14, w / 2 + 1.0], [0, 0, w / 2 + 1.12], 0.05, tone(wood, 0.72)); // the prop it rests on
  put(g, box(0.66, 0.05, 0.05), tone(wood, 0.72), { y: bed - 0.11, z: w / 2 + 1.0 });
  laden(g, rng, load, d, w * 0.9, bed + 0.03);
  return done(g, o, { solid: { hx: d / 2 + 0.2, hz: w / 2 + 0.1 }, h: bed + 0.4, parts: partsOf({ wheels: o.live ? wheels : null }) });
}

// A handcart: a flat barrow on two small wheels, pushed by two handles (they point +z), stood on its legs.
export function handcart(o = {}) {
  const { w = 1.1, d = 0.7, load = null, color = C.oakPale } = o;
  const { g, rng } = begin('handcart', o);
  const wood = jitter(rng, color);
  const r = 0.26;
  const bed = r + 0.12;
  put(g, box(d, 0.05, w), wood, { y: bed });
  for (const s of [-1, 1]) put(g, box(0.035, 0.16, w), tone(wood, 0.88), { x: s * (d / 2 - 0.018), y: bed + 0.1 });
  put(g, box(d, 0.16, 0.035), tone(wood, 0.84), { y: bed + 0.1, z: -w / 2 + 0.018 });
  const wheels = [-1, 1].map((s) => {
    const wheel = new THREE.Group();
    wheel.position.set(s * (d / 2 + 0.07), r, -w * 0.12);
    wheel.rotation.y = HALF;
    spoked(wheel, r, { spokes: 6, color: tone(wood, 0.9), thick: 0.05 });
    return moving(g, wheel, o.live);
  });
  put(g, box(d + 0.18, 0.05, 0.05), tone(wood, 0.7), { y: r, z: -w * 0.12 });
  for (const s of [-1, 1]) {
    beam(g, [s * (d / 2 - 0.05), bed, w / 2 - 0.05], [s * (d / 2 - 0.02), bed + 0.14, w / 2 + 0.55], 0.04, tone(wood, 0.8));
    beam(g, [s * (d / 2 - 0.06), bed, w / 2 - 0.12], [s * (d / 2 - 0.06), 0, w / 2 - 0.06], 0.04, tone(wood, 0.74));
  }
  laden(g, rng, load, d * 0.9, w * 0.8, bed + 0.025);
  return done(g, o, { solid: { hx: d / 2 + 0.1, hz: w / 2 + 0.1 }, h: bed + 0.2, parts: partsOf({ wheels: o.live ? wheels : null }) });
}

// A wall rack (its back to -z): two rails on two uprights, pegs, and what hangs there.
// with: 'tools' | 'coats' | 'staves' | 'ropes' | null.
export function rack(o = {}) {
  const { w = 1.4, h = 1.6, with: load = 'tools', color = C.oak } = o;
  const { g, rng } = begin('rack', o);
  const wood = jitter(rng, color);
  for (const s of [-1, 1]) put(g, box(0.07, h, 0.05), tone(wood, 0.84), { x: s * (w / 2 - 0.035), y: h / 2, z: 0.025 });
  const rail = h - 0.22;
  put(g, box(w, 0.09, 0.04), wood, { y: rail, z: 0.05 });
  put(g, box(w, 0.07, 0.04), wood, { y: h * 0.42, z: 0.05 });
  const n = Math.max(2, Math.floor(w / 0.28));
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n);
    put(g, box(0.03, 0.03, 0.1), tone(wood, 0.7), { x, y: rail, z: 0.11, rx: -0.3, shadow: false });
    if (!load) continue;
    if (load === 'coats') {
      const cloth = pick(rng, [0x5f6b78, 0x7a5a52, 0x566a5c, 0x8a6a4a, 0x6a5a70]);
      put(g, box(0.2, 0.62, 0.07), cloth, { x, y: rail - 0.36, z: 0.11 });
      put(g, box(0.13, 0.12, 0.09), tone(cloth, 0.86), { x, y: rail - 0.03, z: 0.11, shadow: false });
    } else if (load === 'staves') {
      beam(g, [x, 0.02, 0.2], [x, h + 0.12 - rng() * 0.3, 0.08], 0.035, jitter(rng, C.oakPale, 0.12), { seg: 4 });
    } else if (load === 'ropes') {
      put(g, hoop(0.11, 0.028, 8, 4), jitter(rng, C.rope, 0.1), { x, y: rail - 0.16, z: 0.12, shadow: false });
    } else {
      // tools: by turns a hammer, a saw, a square, tongs — hung head up
      const kind = i % 4;
      const y = rail - 0.06;
      if (kind === 0) {
        put(g, box(0.03, 0.34, 0.03), C.oakPale, { x, y: y - 0.2, z: 0.1, shadow: false });
        put(g, box(0.13, 0.06, 0.05), C.iron, { x, y: y - 0.02, z: 0.1, shadow: false });
      } else if (kind === 1) {
        put(g, box(0.11, 0.42, 0.012), C.steel, { x, y: y - 0.26, z: 0.09, rz: 0.06, shadow: false });
        put(g, box(0.13, 0.09, 0.03), C.oakDark, { x, y: y - 0.02, z: 0.09, shadow: false });
      } else if (kind === 2) {
        put(g, box(0.035, 0.36, 0.012), C.oakPale, { x: x - 0.08, y: y - 0.18, z: 0.09, shadow: false });
        put(g, box(0.2, 0.035, 0.012), C.oakPale, { x: x + 0.0, y: y - 0.34, z: 0.09, shadow: false });
      } else {
        for (const s of [-1, 1]) beam(g, [x + s * 0.015, y, 0.09], [x - s * 0.05, y - 0.42, 0.09], 0.02, C.iron, { shadow: false });
      }
    }
  }
  return done(g, o, { solid: { hx: w / 2, hz: 0.15 }, h });
}

// A show case: a table of dark wood, a cushion, and over it a frame of brass bars (the glass is left to the eye).
// item: 'crystal' | 'book' | 'skull' | 'gear' | 'crown' | 'model' | null.
export function displayCase(o = {}) {
  const { w = 1.1, d = 0.6, h = 0.9, item = 'crystal', color = C.oakDark, cushion = 0x5a2f4a } = o;
  const { g, rng } = begin('displayCase', o);
  put(g, box(w, h - 0.06, d), jitter(rng, color), { y: (h - 0.06) / 2 });
  put(g, box(w + 0.06, 0.06, d + 0.06), tone(color, 1.2), { y: h - 0.03 });
  put(g, box(w - 0.14, 0.03, d - 0.14), cushion, { y: h + 0.015, shadow: false });
  const top = h + 0.42;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.02, 0.42, 0.02), C.brass, { x: sx * (w / 2 - 0.02), y: h + 0.21, z: sz * (d / 2 - 0.02), shadow: false });
  for (const sz of [-1, 1]) put(g, box(w - 0.02, 0.02, 0.02), C.brass, { y: top, z: sz * (d / 2 - 0.02), shadow: false });
  for (const sx of [-1, 1]) put(g, box(0.02, 0.02, d - 0.02), C.brass, { x: sx * (w / 2 - 0.02), y: top, shadow: false });
  const y = h + 0.03;
  if (item === 'crystal') {
    for (const [x, z, s, lean] of [[0, 0, 1, 0], [0.09, 0.03, 0.62, 0.4], [-0.08, -0.02, 0.7, -0.35]]) {
      const shard = put(g, gem(0.07 * s), s === 1 ? 0x8fd8f0 : 0xb8e8f8, { x, y: y + 0.13 * s, z, rz: lean, shadow: false });
      shard.scale.y = 2.1;
    }
  } else if (item === 'book') {
    put(g, box(0.3, 0.05, 0.22), 0x6a2a32, { y: y + 0.025, ry: 0.3 });
    put(g, box(0.27, 0.04, 0.2), C.parchment, { y: y + 0.03, ry: 0.3, shadow: false });
    put(g, box(0.31, 0.012, 0.23), 0x6a2a32, { y: y + 0.056, ry: 0.3, shadow: false });
  } else if (item === 'skull') {
    const skull = put(g, lump(0.1), 0xe8e0cc, { y: y + 0.11 });
    skull.scale.set(0.9, 1, 1.1);
    put(g, box(0.1, 0.05, 0.08), 0xdcd4c0, { y: y + 0.03, z: 0.05 });
  } else if (item === 'gear') {
    const wheel = cog(0.14, 8, 0.03, C.brass);
    wheel.position.set(0, y + 0.065, 0);
    wheel.rotation.x = -HALF + 0.35;
    graft(g, wheel);
  } else if (item === 'crown') {
    put(g, cyl(0.1, 0.09, 0.07, 8, true), C.brass, { y: y + 0.045 });
    for (let i = 0; i < 4; i++) put(g, cone(0.03, 0.08, 4), C.brass, { x: Math.sin(i * HALF) * 0.09, y: y + 0.11, z: Math.cos(i * HALF) * 0.09, shadow: false });
  } else if (item === 'model') {
    put(g, box(0.34, 0.1, 0.22), C.stone, { y: y + 0.05 });
    put(g, cone(0.2, 0.12, 4), C.clay, { y: y + 0.16, ry: Math.PI / 4 }).scale.set(1.2, 1, 0.8);
    put(g, box(0.07, 0.24, 0.07), C.stone, { x: 0.2, y: y + 0.12 });
  }
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h: top });
}

// A bed, its head toward -z: posts, a mattress whose top is `h` up (userData.top: people.js `lie`), a pillow, a
// blanket in `color`. sleeper: the blanket is raised, to lie under — put the patient in with createPerson({ lie }).
export function bed(o = {}) {
  const { w = 0.9, len = 1.95, h = 0.42, sleeper = false, color = 0x7a9a8a, wood = C.oak } = o;
  const { g, rng } = begin('bed', o);
  const frame = jitter(rng, wood);
  for (const sx of [-1, 1]) {
    put(g, box(0.07, h + 0.38, 0.07), tone(frame, 0.82), { x: sx * (w / 2), y: (h + 0.38) / 2, z: -len / 2 });
    put(g, box(0.07, h + 0.12, 0.07), tone(frame, 0.82), { x: sx * (w / 2), y: (h + 0.12) / 2, z: len / 2 });
    put(g, box(0.04, 0.16, len), frame, { x: sx * (w / 2), y: h - 0.12 });
  }
  put(g, box(w, 0.34, 0.04), frame, { y: h + 0.14, z: -len / 2 }); // the headboard
  put(g, box(w, 0.14, 0.04), frame, { y: h - 0.02, z: len / 2 });
  put(g, box(w - 0.04, 0.14, len - 0.04), 0xe6dcc4, { y: h - 0.07 }); // the mattress
  put(g, box(w * 0.6, 0.07, 0.3), 0xf2ecdc, { y: h + 0.03, z: -len / 2 + 0.24 }); // the pillow
  const cover = jitter(rng, color, 0.05);
  if (sleeper) {
    // raised over a body from the breast down, and tucked at the sides
    put(g, box(w * 0.84, 0.3, len * 0.66), cover, { y: h + 0.15, z: len * 0.14 });
    put(g, box(w + 0.02, 0.2, len * 0.66), tone(cover, 0.92), { y: h - 0.06, z: len * 0.14 });
    put(g, box(w * 0.84, 0.05, 0.12), 0xf2ecdc, { y: h + 0.28, z: -len * 0.19 + 0.02, rx: 0.2, shadow: false }); // the sheet turned down
  } else {
    put(g, box(w + 0.02, 0.05, len * 0.66), cover, { y: h + 0.025, z: len * 0.14 });
    put(g, box(w + 0.03, 0.18, len * 0.66), tone(cover, 0.92), { y: h - 0.07, z: len * 0.14 });
    put(g, box(w + 0.02, 0.03, 0.14), 0xf2ecdc, { y: h + 0.055, z: -len * 0.19 + 0.02, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2 + 0.04, hz: len / 2 + 0.04 }, h: h + 0.38, top: h });
}

// A folding screen of cloth panels in wooden frames, stood in a zigzag along x.
export function screen(o = {}) {
  const { panels = 3, w = 0.7, h = 1.7, color = C.linen, wood = C.oak } = o;
  const { g, rng } = begin('screen', o);
  const fold = 0.42;
  const run = w * Math.cos(fold);
  for (let i = 0; i < panels; i++) {
    const leaf = new THREE.Group();
    leaf.position.set((i - (panels - 1) / 2) * run, 0, 0);
    leaf.rotation.y = i % 2 ? fold : -fold;
    for (const s of [-1, 1]) put(leaf, box(0.04, h, 0.04), wood, { x: s * (w / 2 - 0.02), y: h / 2 });
    put(leaf, box(w, 0.05, 0.04), wood, { y: h - 0.025 });
    put(leaf, box(w, 0.05, 0.04), wood, { y: 0.12 });
    put(leaf, box(w - 0.08, h - 0.22, 0.012), jitter(rng, color, 0.04), { y: h / 2 + 0.05 });
    g.add(leaf);
  }
  return done(g, o, { solid: { hx: (panels * run) / 2, hz: 0.18 }, h });
}

// ======================================================================================================
// LAMPS — never a light (see flame() and halo() above)
// ======================================================================================================

// a four-sided lantern about (x, y, z): a little roof, corner bars, a foot, and the flame's glow within
function lanternOn(g, lit, glows, { x = 0, y = 0, z = 0, color = C.iron, light = C.flame, size = 1, glow = true, bars = true }) {
  const k = size;
  put(g, cone(0.15 * k, 0.13 * k, 4), color, { x, y: y + 0.2 * k, z, ry: Math.PI / 4 });
  put(g, box(0.21 * k, 0.03 * k, 0.21 * k), color, { x, y: y - 0.135 * k, z });
  if (bars) for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(g, box(0.02 * k, 0.27 * k, 0.02 * k), color, { x: x + sx * 0.088 * k, y, z: z + sz * 0.088 * k, shadow: false });
  flame(g, box(0.16 * k, 0.24 * k, 0.16 * k), light, { x, y, z, glow });
  halo(g, lit, glows, light, 1.25 * k, { x, y, z, glow });
}

// A lamp post: an iron post on a stone foot, one or two arms, a lantern hung from each (arms: 1 looks +z).
export function lampPost(o = {}) {
  const { h = 3.2, arms = 1, color = C.iron, light = C.flame, glow = true } = o;
  const { g } = begin('lampPost', o);
  const lit = [];
  const glows = [];
  put(g, cyl(0.15, 0.2, 0.32, 6), tone(color, 1.5), { y: 0.16 });
  put(g, cyl(0.045, 0.065, h - 0.3, 6, true), color, { y: 0.3 + (h - 0.3) / 2 });
  put(g, cyl(0.08, 0.08, 0.05, 6), color, { y: h * 0.42, shadow: false });
  put(g, gem(0.075), C.brass, { y: h + 0.05 });
  const ways = arms === 2 ? [[1, 0], [-1, 0]] : [[0, 1]];
  for (const [ax, az] of ways) {
    const reach = 0.52;
    beam(g, [0, h - 0.5, 0], [ax * reach * 0.6, h - 0.08, az * reach * 0.6], 0.035, color);
    beam(g, [ax * reach * 0.6, h - 0.08, az * reach * 0.6], [ax * reach, h - 0.12, az * reach], 0.035, color);
    beam(g, [0, h - 0.02, 0], [ax * reach * 0.6, h - 0.08, az * reach * 0.6], 0.025, color, { shadow: false });
    put(g, box(0.014, 0.1, 0.014), color, { x: ax * reach, y: h - 0.17, z: az * reach, shadow: false });
    lanternOn(g, lit, glows, { x: ax * reach, y: h - 0.48, z: az * reach, color, light, glow });
  }
  return done(g, o, { solid: { r: 0.2 }, h: h + 0.12, lit, glows });
}

// A brazier: an iron bowl of coals on three legs, burning (lit: false leaves it cold).
export function brazier(o = {}) {
  const { r = 0.38, h = 0.85, lit: burning = true, color = C.iron, light = C.ember, glow = true } = o;
  const { g, rng } = begin('brazier', o);
  const lit = [];
  const glows = [];
  put(g, cyl(r, r * 0.55, 0.24, 8, true), color, { y: h - 0.12 });
  put(g, cyl(r * 0.55, r * 0.55, 0.02, 8), tone(color, 0.8), { y: h - 0.23 });
  put(g, hoop(r, 0.022, 8, 3), tone(color, 1.3), { y: h, rx: HALF, shadow: false });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    beam(g, [Math.sin(a) * r * 0.5, h - 0.22, Math.cos(a) * r * 0.5], [Math.sin(a) * r * 0.95, 0, Math.cos(a) * r * 0.95], 0.04, color);
  }
  put(g, hoop(r * 0.66, 0.015, 6, 3), color, { y: h * 0.35, rx: HALF, shadow: false });
  put(g, cyl(r * 0.9, r * 0.9, 0.03, 8), burning ? 0x3a2018 : 0x6a6660, { y: h - 0.05, shadow: false }); // the bed of coals (or ash)
  if (burning) {
    for (let i = 0; i < 4; i++) {
      const a = rng() * TAU;
      flame(g, gem(0.07 + rng() * 0.03), i % 2 ? 0xff5a2a : light, { x: Math.sin(a) * r * 0.45, y: h - 0.01, z: Math.cos(a) * r * 0.45, glow });
    }
    for (const [x, z, tall, hue] of [[0, 0, 0.5, 0xffc46a], [0.1, 0.06, 0.34, light], [-0.09, -0.05, 0.3, 0xff6a2a]]) flame(g, cone(0.1, tall, 5), hue, { x, y: h + tall / 2 - 0.02, z, glow });
    halo(g, lit, glows, light, 2.2, { y: h + 0.25, opacity: 0.6, glow });
  }
  return done(g, o, { solid: { r: r * 0.9 }, h: h + (burning ? 0.5 : 0), lit, glows });
}

// A lantern on a wall bracket. Its back plate lies in the plane z = 0 (set the group against the wall, looking
// out along +z); `at` is how high on the wall it hangs above the group's origin.
export function wallLamp(o = {}) {
  const { at = 2.1, color = C.iron, light = C.flame, glow = true } = o;
  const { g } = begin('wallLamp', o);
  const lit = [];
  const glows = [];
  put(g, box(0.16, 0.34, 0.03), color, { y: at, z: 0.015 });
  beam(g, [0, at + 0.1, 0.02], [0, at + 0.2, 0.34], 0.03, color);
  beam(g, [0, at - 0.12, 0.02], [0, at + 0.16, 0.26], 0.022, color, { shadow: false });
  put(g, box(0.014, 0.08, 0.014), color, { y: at + 0.15, z: 0.34, shadow: false });
  lanternOn(g, lit, glows, { y: at - 0.13, z: 0.34, color, light, size: 0.85, glow });
  return done(g, o, { h: at + 0.3, lit, glows });
}

// A lantern by itself — hung from a hook (its ring's top at y = h), or stood on a wall's top or a table (h: its
// foot's height, 0 on the ground). size scales it. The piece every lamp here is made of.
export function lantern(o = {}) {
  const { h = 0, size = 1, hung = false, color = C.iron, light = C.flame, glow = true } = o;
  const { g } = begin('lantern', o);
  const lit = [];
  const glows = [];
  const y = hung ? h - 0.32 * size : h + 0.15 * size;
  if (hung) put(g, box(0.014, 0.1 * size, 0.014), color, { y: h - 0.05 * size, shadow: false });
  lanternOn(g, lit, glows, { y, color, light, size, glow });
  return done(g, o, { h: y + 0.3 * size, lit, glows });
}

// A candle stand: an iron stem on three feet, a ring of candles at its head.
export function candleStand(o = {}) {
  const { h = 1.5, n = 5, color = C.iron, light = C.flame, glow = true } = o;
  const { g } = begin('candleStand', o);
  const lit = [];
  const glows = [];
  put(g, cyl(0.02, 0.028, h, 5, true), color, { y: h / 2 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.4;
    beam(g, [0, 0.22, 0], [Math.sin(a) * 0.26, 0, Math.cos(a) * 0.26], 0.03, color);
  }
  put(g, hoop(0.2, 0.014, 8, 3), color, { y: h - 0.02, rx: HALF, shadow: false });
  beam(g, [-0.2, h - 0.02, 0], [0.2, h - 0.02, 0], 0.016, color, { shadow: false });
  beam(g, [0, h - 0.02, -0.2], [0, h - 0.02, 0.2], 0.016, color, { shadow: false });
  for (let i = 0; i <= n - 1; i++) {
    const mid = i === n - 1; // the last stands on the stem itself
    const a = (i / (n - 1)) * TAU;
    const x = mid ? 0 : Math.sin(a) * 0.2;
    const z = mid ? 0 : Math.cos(a) * 0.2;
    const tall = mid ? 0.2 : 0.13;
    put(g, cyl(0.018, 0.018, tall, 4), 0xf0e8d0, { x, y: h + tall / 2, z, shadow: false });
    flame(g, gem(0.025), light, { x, y: h + tall + 0.035, z, glow }).scale.y = 1.7;
  }
  halo(g, lit, glows, light, 1.5, { y: h + 0.2, glow });
  return done(g, o, { solid: { r: 0.22 }, h: h + 0.3, lit, glows });
}

// A string of paper lanterns hung between two points len apart along x (posts: the two poles that carry it).
// colors: the lanterns' colours in turn — an array, or a college's { primary, accent }; color: all of one.
// All the lanterns are ONE unlit mesh and all their halos ONE set of points: a street of them costs two calls.
export function lanternString(o = {}) {
  const { len = 6, n = Math.max(2, Math.round(len / 1.0)), h = 3, sag = 0.45, posts = true, color = null, glow = true, wood = C.oakDark } = o;
  const { g, rng } = begin('lanternString', o);
  const shades = color !== null ? [color] : Array.isArray(o.colors) ? o.colors : o.colors ? [o.colors.primary, o.colors.accent] : [0xffd48a, 0xffa860, 0xff7a5a];
  if (posts) {
    for (const s of [-1, 1]) {
      put(g, cyl(0.04, 0.06, h + 0.2, 5), wood, { x: s * (len / 2), y: (h + 0.2) / 2 });
      put(g, gem(0.07), C.brass, { x: s * (len / 2), y: h + 0.25, shadow: false });
    }
  }
  const pts = slung(g, [-len / 2, h, 0], [len / 2, h, 0], sag, n + 1, 0.018, C.rope, { seg: 3 });
  const lit = [];
  const glows = [];
  const bodies = [];
  for (let i = 1; i <= n; i++) {
    const [x, y] = pts[i];
    const hue = shades[(i - 1) % shades.length];
    const cy = y - 0.24;
    put(g, box(0.012, 0.1, 0.012), C.rope, { x, y: y - 0.05, shadow: false });
    put(g, cyl(0.05, 0.07, 0.035, 5), 0x2a2420, { x, y: cy + 0.15, shadow: false });
    put(g, cyl(0.06, 0.04, 0.03, 5), 0x2a2420, { x, y: cy - 0.15, shadow: false });
    const body = ball(0.13, 6, 3);
    body.scale(1, 1.12, 1);
    body.rotateY(rng() * TAU);
    body.translate(x, cy, 0);
    if (glow) bodies.push(paint(body.toNonIndexed(), hue));
    else put(g, body, hue, { shadow: false });
    glows.push({ x, y: cy, z: 0, color: hue, size: 1.1 });
  }
  if (glow) {
    // every lantern's body in one unlit mesh; a halo each (the kit folds a peak's halos into one cloud of points)
    const merged = new THREE.BufferGeometry();
    for (const name of ['position', 'normal', 'color']) {
      const all = new Float32Array(bodies.reduce((sum, b) => sum + b.attributes[name].count * 3, 0));
      let at = 0;
      for (const b of bodies) {
        all.set(b.attributes[name].array, at);
        at += b.attributes[name].count * 3;
      }
      merged.setAttribute(name, new THREE.BufferAttribute(all, 3));
    }
    const lamps = new THREE.Mesh(merged, UNLIT);
    lamps.userData.glow = true;
    g.add(lamps);
    for (const f of glows) {
      const sprite = glowSprite(f.color, f.size, 0.5);
      sprite.position.set(f.x, f.y, f.z);
      sprite.name = 'halo';
      sprite.userData.opacity = 0.5;
      g.add(sprite);
      lit.push(sprite);
    }
  }
  return done(g, o, { h: h + 0.3, lit, glows, solids: posts ? [{ x: -len / 2, z: 0, r: 0.1 }, { x: len / 2, z: 0, r: 0.1 }] : [] });
}

// ======================================================================================================
// GREEN — every leafy piece carries sway weights; userData.sway says the prop may go to the swaying batch
// ======================================================================================================

// a trunk or a bough: a chain of tapering rounds through pts, r at each
function limb(g, pts, radii, color, seg = 5) {
  for (let i = 0; i < pts.length - 1; i++) beam(g, pts[i], pts[i + 1], radii[i] * 2, color, { seg, taper: radii[i + 1] / radii[i], open: false });
}
// a point on a ball of radius r about c, out toward (yaw, up from level)
const onBall = (c, r, yaw, up) => [c[0] + Math.sin(yaw) * Math.cos(up) * r, c[1] + Math.sin(up) * r, c[2] + Math.cos(yaw) * Math.cos(up) * r];
// lighter toward the top of a crown, darker beneath: the one thing that keeps a crown from reading as a blob
const sunlit = (leaf, y, low, high) => tone(leaf, 0.8 + 0.4 * clamp01((y - low) / (high - low)));

// Each kind built at its natural height (`h`), the caller's h scaling the whole: build(g, rng, o) → the trunk's radius.
const TREES = {
  // a broad crown on a stout bent trunk, three boughs showing under it
  oak: {
    h: 6,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x5c4630;
      const leaf = o.color ?? 0x4f7a34;
      const lean = (rng() - 0.5) * 0.4;
      limb(g, [[0, 0, 0], [lean * 0.4, 1.1, 0.06], [lean, 2.4, 0]], [0.36, 0.27, 0.2], bark);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + rng();
        beam(g, [lean, 2.05, 0], [lean + Math.sin(a) * 1.35, 3.3 + rng() * 0.4, Math.cos(a) * 1.35], 0.2, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      }
      const sway = (x, y) => 0.2 + 0.5 * clamp01((y - 2.6) / 3.4);
      leafy(g, leafBall(rng, 1.5, lean, 4.25, 0, { sy: 0.8 }), sunlit(leaf, 4.25, 3.4, 5.4), sway);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU + rng() * 0.6;
        const d = 1.3 + rng() * 0.35;
        const y = 3.5 + rng() * 0.9;
        leafy(g, leafBall(rng, 1.0 + rng() * 0.3, lean + Math.sin(a) * d, y, Math.cos(a) * d, { sy: 0.76 }), sunlit(leaf, y, 3.4, 5.4), sway);
      }
      leafy(g, leafBall(rng, 1.05, lean + 0.2, 5.25, -0.1, { sy: 0.72 }), sunlit(leaf, 5.4, 3.4, 5.4), sway);
      return 0.42;
    },
  },
  // tiers of ragged boughs on a straight mast, darker below
  pine: {
    h: 8,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x5a4634;
      const leaf = o.color ?? 0x2f5a3c;
      limb(g, [[0, 0, 0], [0, 7.5, 0]], [0.22, 0.05], bark);
      for (let i = 0; i < 5; i++) {
        const y = 1.9 + i * 1.12;
        const r = 1.95 - i * 0.35;
        const tier = raggedCone7(r, 1.95 - i * 0.12, rng);
        tier.translate(0, y, 0);
        leafy(g, tier, tone(leaf, 0.84 + i * 0.08), (x, yy) => 0.55 * clamp01((yy - 1.5) / 6.5));
      }
      return 0.26;
    },
  },
  // a dark flame, narrow and tall
  cypress: {
    h: 7,
    build(g, rng, o) {
      const leaf = o.color ?? 0x2a4a34;
      put(g, cyl(0.1, 0.13, 0.6, 5), o.trunk ?? 0x4a3a2c, { y: 0.3 });
      const profile = [[0.12, 0.5], [0.52, 1.3], [0.62, 2.8], [0.44, 4.8], [0.18, 6.3], [0.02, 7]];
      for (let i = 0; i < profile.length - 1; i++) {
        const [r0, y0] = profile[i];
        const [r1, y1] = profile[i + 1];
        const geo = roughen(cyl(r1, r0, y1 - y0, 6, i > 0), 0.03, i + 1);
        geo.rotateY(i * 0.4);
        geo.translate(0, (y0 + y1) / 2, 0);
        leafy(g, geo, tone(leaf, 0.9 + i * 0.05), (x, y) => 0.5 * clamp01(y / 7) ** 1.6);
      }
      return 0.3;
    },
  },
  // a slender white stem, banded dark, under a light and airy crown that trembles
  birch: {
    h: 6.5,
    build(g, rng, o) {
      const bark = o.trunk ?? 0xe8e4d8;
      const leaf = o.color ?? 0x8fb85a;
      const pts = [[0, 0, 0], [0.12, 2.0, 0.05], [-0.05, 4.0, 0], [0.1, 5.6, 0.05]];
      limb(g, pts, [0.14, 0.11, 0.07, 0.035], bark);
      for (const y of [0.6, 1.4, 2.5, 3.3]) {
        const k = y < 2 ? y / 2 : (y - 2) / 2;
        const a = y < 2 ? pts[0] : pts[1];
        const b = y < 2 ? pts[1] : pts[2];
        const r = y < 2 ? 0.14 - 0.03 * k : 0.11 - 0.04 * k;
        put(g, box(r * 1.5, 0.05, r * 2.12), 0x3a3a36, { x: a[0] + (b[0] - a[0]) * k, y, z: a[2] + (b[2] - a[2]) * k, ry: rng() * 3, shadow: false });
      }
      for (const [s, y0] of [[1, 3.0], [-1, 3.7]]) beam(g, [0, y0, 0], [s * 0.9, y0 + 1.1, s * 0.2], 0.07, bark, { seg: 4, taper: 0.4 });
      const sway = (x, y) => 0.35 + 0.65 * clamp01((y - 3) / 3.5);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU + rng();
        const d = 0.45 + rng() * 0.8;
        const y = 3.7 + (i / 7) * 2.3 + rng() * 0.3;
        leafy(g, leafBall(rng, 0.5 + rng() * 0.25, Math.sin(a) * d, y, Math.cos(a) * d, { sy: 0.95, rough: 0.2 }), sunlit(leaf, y, 3.6, 6.2), sway);
      }
      return 0.2;
    },
  },
  // a dark forked trunk under a low wide cloud of blossom
  cherry: {
    h: 4.5,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x4a3228;
      const pinks = o.color != null ? [o.color, tone(o.color, 1.12), tone(o.color, 0.9)] : [0xf4b8c8, 0xf9d2dc, 0xe89ab0, 0xfbe4ea];
      limb(g, [[0, 0, 0], [0.06, 1.15, 0]], [0.2, 0.16], bark);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + rng() * 0.8;
        beam(g, [0.06, 1.05, 0], [0.06 + Math.sin(a) * 1.25, 2.5 + rng() * 0.2, Math.cos(a) * 1.25], 0.18, tone(bark, 0.94), { seg: 4, taper: 0.45 });
      }
      const sway = (x, y) => 0.25 + 0.5 * clamp01((y - 2.2) / 2.3);
      leafy(g, leafBall(rng, 1.15, 0, 3.3, 0, { sy: 0.7 }), pinks[0], sway);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU + rng() * 0.6;
        const d = 1.2 + rng() * 0.35;
        leafy(g, leafBall(rng, 0.8 + rng() * 0.2, Math.sin(a) * d, 2.85 + rng() * 0.5, Math.cos(a) * d, { sy: 0.7 }), pinks[(i + 1) % pinks.length], sway);
      }
      leafy(g, leafBall(rng, 0.8, 0.1, 3.95, 0.05, { sy: 0.68 }), pinks[1], sway);
      return 0.26;
    },
  },
  // a neat round head on a straight stem, hung with fruit
  orange: {
    h: 3,
    build(g, rng, o) {
      const leaf = o.color ?? 0x2f6a34;
      limb(g, [[0, 0, 0], [0, 1.3, 0]], [0.09, 0.07], o.trunk ?? 0x6a5640);
      const c = [0, 2.05, 0];
      const sway = (x, y) => 0.15 + 0.35 * clamp01((y - 1.2) / 1.8);
      leafy(g, leafBall(rng, 0.95, c[0], c[1], c[2], { sy: 0.97, detail: 1, rough: 0.05 }), leaf, sway);
      for (let i = 0; i < 9; i++) {
        const [x, y, z] = onBall(c, 0.9, (i / 9) * TAU + rng() * 0.5, -0.5 + rng() * 1.2);
        const fruit = gem(0.085);
        fruit.translate(x, y, z);
        leafy(g, fruit, o.fruit ?? 0xf08a1e, sway);
      }
      return 0.16;
    },
  },
  // a gnarled grey trunk, twisted, under a loose silver crown
  olive: {
    h: 4,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x6a6052;
      const leaves = o.color != null ? [o.color] : [0x8a9a78, 0x9fae8c, 0x7a8a68];
      limb(g, [[0, 0, 0], [0.25, 0.7, 0.1], [-0.1, 1.4, -0.1], [0.15, 2.0, 0.05]], [0.32, 0.26, 0.2, 0.15], bark);
      beam(g, [-0.1, 1.4, -0.1], [-0.8, 2.3, 0.3], 0.2, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      beam(g, [0.15, 1.9, 0.05], [0.8, 2.6, -0.3], 0.18, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      const sway = (x, y) => 0.25 + 0.5 * clamp01((y - 2) / 2);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU + rng() * 0.7;
        const d = i === 0 ? 0 : 0.85 + rng() * 0.45;
        const y = 2.85 + rng() * 0.7;
        leafy(g, leafBall(rng, 0.7 + rng() * 0.25, Math.sin(a) * d, y, Math.cos(a) * d, { sy: 0.72, rough: 0.2 }), sunlit(pick(rng, leaves), y, 2.6, 3.8), sway);
      }
      return 0.36;
    },
  },
  // a tall curved stem and a crown of drooping fronds
  palm: {
    h: 7,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x8a7355;
      const leaf = o.color ?? 0x4f8a3c;
      const bend = 0.6 + rng() * 0.6;
      const pts = [];
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        pts.push([bend * t * t, 6.1 * t, 0]);
      }
      limb(g, pts, [0.23, 0.2, 0.18, 0.17, 0.16, 0.15], bark);
      const top = pts[5];
      for (let i = 0; i < 3; i++) put(g, lump(0.12), 0x5a4630, { x: top[0] + Math.sin(i * 2.1) * 0.16, y: top[1] - 0.12, z: Math.cos(i * 2.1) * 0.16, shadow: false });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU + rng() * 0.3;
        const rise = 0.25 + rng() * 0.3;
        const elbow = [top[0] + Math.sin(a) * 0.85, top[1] + rise, Math.cos(a) * 0.85];
        const stem = blade(0.95, 0.34, top, a, Math.atan2(rise, 0.85), 0.3);
        const weigh = (x, y, z) => clamp01(Math.hypot(x - top[0], z) / 2.6);
        leafy(g, stem, tone(leaf, 0.86), weigh);
        leafy(g, blade(1.75 + rng() * 0.3, 0.62, elbow, a, -0.55 - rng() * 0.25, 0.22), tone(leaf, 0.92 + (i % 3) * 0.08), weigh);
      }
      return 0.3;
    },
  },
  // an oak's cousin, taller in the head, turned to autumn
  maple: {
    h: 6,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x54402e;
      const leaves = o.color != null ? [o.color, tone(o.color, 1.15), tone(o.color, 0.88)] : [0xc8502a, 0xd9792a, 0xe0a030, 0xb23a28];
      limb(g, [[0, 0, 0], [0.08, 1.4, 0], [0.0, 2.7, 0.05]], [0.26, 0.2, 0.15], bark);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + rng();
        beam(g, [0.04, 2.2, 0], [Math.sin(a) * 1.0, 3.4 + rng() * 0.3, Math.cos(a) * 1.0], 0.15, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      }
      const sway = (x, y) => 0.25 + 0.55 * clamp01((y - 2.6) / 3.4);
      leafy(g, leafBall(rng, 1.35, 0, 4.2, 0, { sy: 1.0 }), leaves[0], sway);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU + rng() * 0.6;
        const d = 1.0 + rng() * 0.3;
        const y = 3.4 + rng() * 1.2;
        leafy(g, leafBall(rng, 0.85 + rng() * 0.25, Math.sin(a) * d, y, Math.cos(a) * d, { sy: 0.9 }), leaves[(i + 1) % leaves.length], sway);
      }
      leafy(g, leafBall(rng, 0.9, 0.1, 5.25, 0, { sy: 0.85 }), leaves[2 % leaves.length], sway);
      return 0.32;
    },
  },
  // an orchard tree: low, wide, in fruit
  apple: {
    h: 3.5,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x5a4634;
      const leaf = o.color ?? 0x5a8a3a;
      limb(g, [[0, 0, 0], [0.08, 1.05, 0]], [0.17, 0.13], bark);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + rng();
        beam(g, [0.08, 0.95, 0], [0.08 + Math.sin(a) * 0.9, 1.95, Math.cos(a) * 0.9], 0.13, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      }
      const sway = (x, y) => 0.2 + 0.4 * clamp01((y - 1.6) / 1.9);
      const balls = [[0, 2.65, 0, 1.0]];
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * TAU + rng() * 0.7;
        balls.push([Math.sin(a) * 0.85, 2.25 + rng() * 0.3, Math.cos(a) * 0.85, 0.75 + rng() * 0.15]);
      }
      for (const [x, y, z, r] of balls) leafy(g, leafBall(rng, r, x, y, z, { sy: 0.8 }), sunlit(leaf, y, 2.1, 2.9), sway);
      for (let i = 0; i < 8; i++) {
        const [bx, by, bz, br] = balls[1 + (i % 4)];
        const [x, y, z] = onBall([bx, by, bz], br * 0.78, rng() * TAU, -0.75 + rng() * 0.5);
        const fruit = gem(0.075);
        fruit.translate(x, y, z);
        leafy(g, fruit, o.fruit ?? 0xc23a2a, sway);
      }
      return 0.24;
    },
  },
  // a leaning trunk and a curtain of long strands let down all round
  willow: {
    h: 6,
    build(g, rng, o) {
      const bark = o.trunk ?? 0x5a4a38;
      const leaf = o.color ?? 0x9ab85a;
      limb(g, [[0, 0, 0], [0.3, 1.4, 0], [0.2, 2.9, 0.1]], [0.38, 0.3, 0.2], bark);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 0.4;
        beam(g, [0.22, 2.6, 0.08], [0.2 + Math.sin(a) * 1.2, 4.0, Math.cos(a) * 1.2], 0.16, tone(bark, 0.92), { seg: 4, taper: 0.5 });
      }
      const crown = (x, y) => 0.25 + 0.3 * clamp01((y - 3.5) / 2.5);
      leafy(g, leafBall(rng, 1.35, 0.2, 4.7, 0, { sy: 0.85 }), tone(leaf, 0.9), crown);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 1;
        leafy(g, leafBall(rng, 1.05, 0.2 + Math.sin(a) * 1.1, 4.4, Math.cos(a) * 1.1, { sy: 0.8 }), tone(leaf, 0.82 + i * 0.07), crown);
      }
      // the strands hang from the crown's rim nearly to the ground, and the lower the freer
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + rng() * 0.3;
        const d = 1.55 + rng() * 0.5;
        const len = 2.3 + rng() * 0.9;
        const from = [0.2 + Math.sin(a) * d, 4.45, Math.cos(a) * d];
        leafy(g, blade(len, 0.42, from, a, -1.36, 0.3), tone(leaf, 0.94 + (i % 3) * 0.07), (x, y) => clamp01(0.3 + (4.45 - y) / 3.2));
      }
      return 0.44;
    },
  },
  // a clump of canes, each with a few long leaves at its head
  bamboo: {
    h: 5,
    build(g, rng, o) {
      const cane = o.trunk ?? 0x9aa850;
      const leaf = o.color ?? 0x6a9a3e;
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU + rng();
        const d = i === 0 ? 0 : 0.12 + rng() * 0.25;
        const tall = 3.6 + rng() * 1.4;
        const tilt = 0.04 + rng() * 0.1;
        const foot = [Math.sin(a) * d, 0, Math.cos(a) * d];
        const head = [foot[0] + Math.sin(a) * tall * tilt, tall, foot[2] + Math.cos(a) * tall * tilt];
        const stem = beam(g, foot, head, 0.075, tone(cane, 0.9 + rng() * 0.2), { seg: 4, taper: 0.55 });
        setSway(stem.geometry, (x, y) => 0.6 * clamp01((y + tall / 2) / tall) ** 1.6);
        stem.userData.sway = true;
        for (let j = 0; j < 3; j++) leafy(g, blade(0.55 + rng() * 0.2, 0.13, [head[0], head[1] - j * 0.35, head[2]], a + j * 2.2 + rng(), 0.35 - j * 0.3, 0.3), tone(leaf, 0.9 + rng() * 0.2), () => 0.7);
      }
      return 0.4;
    },
  },
};
// a seven-spoked ragged cone: a pine's bough (meshUtils.raggedCone wants an rng of its own draws)
function raggedCone7(r, h, rng) {
  const rim = [];
  const turn = rng() * TAU;
  for (let i = 0; i < 7; i++) {
    const a = turn + (i / 7) * TAU;
    const rr = r * (0.84 + rng() * 0.32);
    rim.push([Math.cos(a) * rr, (rng() - 0.5) * h * 0.14, Math.sin(a) * rr]);
  }
  const p = [];
  for (let i = 0; i < 7; i++) {
    const a = rim[i];
    const b = rim[(i + 1) % 7];
    p.push(0, h, 0, b[0], b[1], b[2], a[0], a[1], a[2]); // the slope
    p.push(0, h * 0.16, 0, a[0], a[1], a[2], b[0], b[1], b[2]); // …and its underside
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.computeVertexNormals();
  return geo;
}
export const TREE_KINDS = Object.keys(TREES);

// A tree. kind: 'oak' | 'pine' | 'cypress' | 'birch' | 'cherry' | 'orange' | 'olive' | 'palm' | 'maple' | 'apple'
// | 'willow' | 'bamboo'. h: how tall (each kind has its own). color: its leaves (a cherry's blossom, a maple's
// autumn); trunk: its bark; fruit: an orange's or an apple's.
export function tree(o = {}) {
  const kind = TREES[o.kind] ? o.kind : 'oak';
  const T = TREES[kind];
  const { g, rng } = begin('tree', o);
  const r = T.build(g, rng, o);
  return done(g, { s: ((o.h ?? T.h) / T.h) * (o.s ?? 1) }, { kind, solid: { r }, h: T.h, sway: true });
}

// A bush: a few ragged balls of leaf, in flower if `flowers` is a colour.
export function bush(o = {}) {
  const { r = 0.6, flowers = null, color = 0x4a7a3a } = o;
  const { g, rng } = begin('bush', o);
  const sway = (x, y) => 0.3 * clamp01(y / (r * 1.6));
  const balls = [[0, r * 0.75, 0, r]];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + rng();
    balls.push([Math.sin(a) * r * 0.7, r * (0.5 + rng() * 0.25), Math.cos(a) * r * 0.7, r * (0.6 + rng() * 0.2)]);
  }
  for (const [x, y, z, rr] of balls) leafy(g, leafBall(rng, rr, x, y, z, { sy: 0.85 }), sunlit(color, y, r * 0.4, r), sway);
  if (flowers !== null) {
    for (let i = 0; i < 7; i++) {
      const [bx, by, bz, br] = balls[i % 4];
      const [x, y, z] = onBall([bx, by, bz], br * 0.86, rng() * TAU, 0.1 + rng() * 1.0);
      const bloom = gem(r * 0.11);
      bloom.translate(x, y, z);
      leafy(g, bloom, i % 3 ? flowers : tone(flowers, 1.2), sway);
    }
  }
  return done(g, o, { solid: { r: r * 0.8 }, h: r * 1.7, sway: true });
}

// A hedge len long along x: clipped square (clipped: false lets it grow out), h tall, w thick.
export function hedge(o = {}) {
  const { len = 4, h = 1.1, w = 0.6, clipped = true, color = 0x3f6a36 } = o;
  const { g, rng } = begin('hedge', o);
  const sway = (x, y) => 0.12 * clamp01(y / h);
  if (clipped) {
    const n = Math.max(2, Math.round(len / 0.8));
    const geo = roughen(new THREE.BoxGeometry(len, h, w, n, 1, 1), 0.035, Math.floor(rng() * 999));
    geo.translate(0, h / 2, 0);
    leafy(g, geo, color, sway);
    // a lighter top, as clipped box has where the new growth is
    const top = new THREE.BoxGeometry(len - 0.06, 0.05, w - 0.08, n, 1, 1);
    top.translate(0, h + 0.005, 0);
    leafy(g, top, tone(color, 1.18), sway);
  } else {
    const n = Math.max(2, Math.round(len / 0.75));
    for (let i = 0; i < n; i++) {
      const x = -len / 2 + (i + 0.5) * (len / n);
      const y = h * (0.52 + rng() * 0.12);
      leafy(g, leafBall(rng, h * (0.52 + rng() * 0.12), x, y, (rng() - 0.5) * 0.15, { sy: 0.95, sx: Math.max(0.7, w / h) }), sunlit(color, y + rng() * 0.2, h * 0.5, h * 0.75), sway);
    }
  }
  return done(g, o, { solid: { hx: len / 2, hz: w / 2 }, h, sway: true });
}

// A planter: a box of stone, wood or clay (round: a tub) with earth and something growing.
// plant: 'flowers' | 'shrub' | 'herbs' | 'sapling' | null · bloom: the flowers' colour.
export function planter(o = {}) {
  const { w = 1.0, d = 0.6, h = 0.45, round = false, plant = 'flowers', bloom = 0xe0679a, color = C.stone, leaf = 0x4f8a3c } = o;
  const { g, rng } = begin('planter', o);
  const tub = jitter(rng, color, 0.04);
  if (round) {
    put(g, cyl(w / 2, w * 0.4, h, 8), tub, { y: h / 2 });
    put(g, cyl(w / 2 + 0.04, w / 2 + 0.04, 0.07, 8), tone(tub, 0.88), { y: h - 0.035 });
    put(g, cyl(w / 2 - 0.05, w / 2 - 0.05, 0.02, 8), C.soil, { y: h + 0.005, shadow: false });
  } else {
    put(g, box(w, h, d), tub, { y: h / 2 });
    put(g, box(w + 0.06, 0.07, d + 0.06), tone(tub, 0.88), { y: h - 0.035 });
    put(g, box(w - 0.1, 0.02, d - 0.1), C.soil, { y: h + 0.005, shadow: false });
  }
  const span = round ? w * 0.3 : w * 0.4;
  const depth = round ? w * 0.3 : d * 0.3;
  const sway = (x, y) => 0.4 * clamp01((y - h) / 0.6);
  if (plant === 'shrub') {
    leafy(g, leafBall(rng, Math.min(w, d * 1.6) * 0.42, 0, h + 0.3, 0, { sy: 0.9 }), leaf, sway);
    leafy(g, leafBall(rng, Math.min(w, d * 1.6) * 0.3, span * 0.5, h + 0.42, 0.02, { sy: 0.9 }), tone(leaf, 1.14), sway);
  } else if (plant === 'sapling') {
    put(g, cyl(0.025, 0.035, 0.9, 4, true), 0x6a5640, { y: h + 0.45 });
    leafy(g, leafBall(rng, 0.36, 0, h + 1.05, 0, { sy: 1.0 }), leaf, sway);
    leafy(g, leafBall(rng, 0.25, 0.1, h + 1.32, 0.03, {}), tone(leaf, 1.15), sway);
  } else if (plant) {
    const n = Math.max(4, Math.round(w * 6));
    for (let i = 0; i < n; i++) {
      const x = (rng() * 2 - 1) * span;
      const z = (rng() * 2 - 1) * depth;
      const tall = plant === 'herbs' ? 0.16 + rng() * 0.14 : 0.2 + rng() * 0.16;
      const tuft = cone(0.09, tall, 4);
      tuft.translate(x, h + tall / 2, z);
      leafy(g, tuft, tone(plant === 'herbs' ? pick(rng, [0x6a8a5a, 0x7a9a78, 0x4f7a3c]) : leaf, 0.9 + rng() * 0.2), sway);
      if (plant === 'flowers' && i % 2 === 0) {
        const head = gem(0.055);
        head.translate(x + (rng() - 0.5) * 0.06, h + tall + 0.02, z);
        leafy(g, head, rng() < 0.75 ? bloom : tone(bloom, 1.25), sway);
      }
    }
  }
  return done(g, o, { solid: round ? { r: w / 2 } : { hx: w / 2, hz: d / 2 }, h: h + (plant === 'sapling' ? 1.5 : 0.5), sway: !!plant });
}

// A flower bed w × d on the ground: dark earth, an edging of stones, tufts and blooms in `blooms` (colours).
export function flowerBed(o = {}) {
  const { w = 2, d = 1, blooms = [0xe0679a, 0xf2c94a, 0xf4efe2, 0xb86ad0], edge = true, n = Math.round(w * d * 7), color = C.stoneDark, leaf = 0x4f8a3c } = o;
  const { g, rng } = begin('flowerBed', o);
  put(g, box(w, 0.08, d), C.soil, { y: 0.04, shadow: false });
  if (edge) {
    for (const sz of [-1, 1]) put(g, box(w + 0.1, 0.12, 0.1), jitter(rng, color, 0.05), { y: 0.06, z: sz * (d / 2 + 0.03) });
    for (const sx of [-1, 1]) put(g, box(0.1, 0.12, d - 0.04), jitter(rng, color, 0.05), { x: sx * (w / 2 + 0.03), y: 0.06 });
  }
  const sway = (x, y) => 0.5 * clamp01((y - 0.08) / 0.4);
  for (let i = 0; i < n; i++) {
    const x = (rng() - 0.5) * (w - 0.24);
    const z = (rng() - 0.5) * (d - 0.24);
    const tall = 0.16 + rng() * 0.2;
    const tuft = cone(0.08, tall, 3);
    tuft.rotateY(rng() * 3);
    tuft.translate(x, 0.08 + tall / 2, z);
    leafy(g, tuft, tone(leaf, 0.85 + rng() * 0.3), sway);
    const head = gem(0.05 + rng() * 0.02);
    head.translate(x, 0.1 + tall, z);
    leafy(g, head, pick(rng, blooms), sway);
  }
  return done(g, o, { h: 0.5, sway: true });
}

// A ridge of crops len long along x, planted in `kind`: 'wheat' | 'maize' | 'cabbage' | 'beans' | 'pumpkin' |
// 'herb' | 'sunflower' | 'vine' (grapes on stakes and a wire). Rows side by side make a field.
const CROPS = ['wheat', 'maize', 'cabbage', 'beans', 'pumpkin', 'herb', 'sunflower', 'vine'];
export function cropRow(o = {}) {
  const { len = 4, kind = 'wheat', ridge = true } = o;
  const { g, rng } = begin('cropRow', o);
  if (ridge) {
    const earth = put(g, cyl(0.24, 0.3, len, 5, false), jitter(rng, C.soil, 0.06), { y: 0.02, rz: HALF, shadow: false });
    earth.scale.set(0.42, 1, 1); // a low bank, not a log (its own x is the world's y, lying on its side)
  }
  const along = (step, fn) => {
    const n = Math.max(1, Math.floor(len / step));
    for (let i = 0; i < n; i++) fn(-len / 2 + (i + 0.5) * (len / n), i);
  };
  let h = 0.5;
  if (kind === 'wheat') {
    h = 0.95;
    // the standing corn: a ragged-topped band, and ears lifting out of it
    const n = Math.max(2, Math.round(len / 0.5));
    const band = roughen(new THREE.BoxGeometry(len, 0.8, 0.34, n, 1, 1), 0.05, Math.floor(rng() * 999));
    band.translate(0, 0.46, 0);
    leafy(g, band, 0xd8b44e, (x, y) => 0.8 * clamp01(y / 0.9) ** 1.4);
    along(0.42, (x) => leafy(g, blade(0.5 + rng() * 0.15, 0.09, [x + (rng() - 0.5) * 0.2, 0.55, (rng() - 0.5) * 0.24], rng() * 6, 1.25 + rng() * 0.2, 0.5), 0xe6c860, () => 0.9));
  } else if (kind === 'maize') {
    h = 1.7;
    along(0.5, (x) => {
      const z = (rng() - 0.5) * 0.1;
      const tall = 1.4 + rng() * 0.35;
      const stalk = cyl(0.02, 0.03, tall, 4, true);
      stalk.translate(x, tall / 2, z);
      leafy(g, stalk, 0x7a9a3e, (xx, y) => 0.7 * clamp01(y / tall) ** 1.5);
      for (let j = 0; j < 3; j++) leafy(g, blade(0.6, 0.11, [x, tall * (0.35 + j * 0.2), z], rng() * 6, 0.5 - j * 0.1, 0.3), tone(0x5f8a34, 0.9 + rng() * 0.2), () => 0.5 + j * 0.15);
      const cob = cyl(0.035, 0.045, 0.2, 4);
      cob.rotateZ(0.5);
      cob.translate(x + 0.07, tall * 0.55, z);
      leafy(g, cob, 0xe6c24a, () => 0.45);
    });
  } else if (kind === 'cabbage') {
    h = 0.35;
    along(0.46, (x, i) => {
      const head = roughen(lump(0.17), 0.02, i + 3);
      head.scale(1, 0.72, 1);
      head.translate(x, 0.2, (rng() - 0.5) * 0.06);
      leafy(g, head, tone(0x8ab87a, 0.9 + rng() * 0.2), () => 0.05);
      const ruff = cone(0.26, 0.12, 5);
      ruff.rotateX(Math.PI);
      ruff.translate(x, 0.14, 0);
      leafy(g, ruff, 0x4f7a44, () => 0.1);
    });
  } else if (kind === 'beans') {
    h = 1.9;
    // a row of hazel poles crossed in pairs, green to the top
    along(0.7, (x) => {
      for (const s of [-1, 1]) beam(g, [x, 0, s * 0.26], [x, 1.85, -s * 0.05], 0.03, C.oakPale, { seg: 3 });
      const vine = cone(0.26, 1.5, 5);
      vine.translate(x, 0.8, 0);
      leafy(g, vine, tone(0x4f8a3c, 0.9 + rng() * 0.2), (xx, y) => 0.3 * clamp01(y / 1.6));
      for (let j = 0; j < 2; j++) {
        const bloom = gem(0.04);
        bloom.translate(x + (rng() - 0.5) * 0.3, 0.5 + rng() * 0.8, 0.16);
        leafy(g, bloom, 0xd8402a, () => 0.3);
      }
    });
    beam(g, [-len / 2 + 0.2, 1.72, 0], [len / 2 - 0.2, 1.72, 0], 0.025, C.oakPale, { seg: 3, shadow: false });
  } else if (kind === 'pumpkin') {
    h = 0.4;
    along(0.85, (x, i) => {
      const z = (rng() - 0.5) * 0.2;
      const gourd = roughen(lump(0.19 + rng() * 0.05), 0.012, i + 1);
      gourd.scale(1, 0.74, 1);
      gourd.translate(x, 0.2, z);
      leafy(g, gourd, tone(0xe07a1e, 0.9 + rng() * 0.2), () => 0);
      put(g, box(0.03, 0.07, 0.03), 0x5a6a2a, { x, y: 0.37, z, shadow: false });
      for (let j = 0; j < 2; j++) {
        const pad = cone(0.2, 0.06, 5);
        pad.translate(x + (j ? 0.34 : -0.3), 0.17, z + (rng() - 0.5) * 0.3);
        leafy(g, pad, tone(0x4f8a3c, 0.85 + rng() * 0.25), () => 0.2);
      }
    });
  } else if (kind === 'sunflower') {
    h = 1.8;
    along(0.7, (x) => {
      const tall = 1.4 + rng() * 0.3;
      const z = (rng() - 0.5) * 0.1;
      const stalk = cyl(0.02, 0.028, tall, 4, true);
      stalk.translate(x, tall / 2, z);
      leafy(g, stalk, 0x5f8a34, (xx, y) => 0.6 * clamp01(y / tall) ** 1.5);
      for (let j = 0; j < 2; j++) leafy(g, blade(0.34, 0.2, [x, tall * (0.4 + j * 0.22), z], j * 3 + rng(), 0.2, 0.3), 0x4f8a3c, () => 0.4);
      const face = cyl(0.17, 0.17, 0.03, 7);
      face.rotateX(HALF - 0.25);
      face.translate(x, tall + 0.05, z + 0.03);
      leafy(g, face, 0xf2c230, () => 0.6);
      const heart = cyl(0.08, 0.08, 0.04, 6);
      heart.rotateX(HALF - 0.25);
      heart.translate(x, tall + 0.05, z + 0.045);
      leafy(g, heart, 0x5a3a1c, () => 0.6);
    });
  } else if (kind === 'vine') {
    h = 1.4;
    along(1.3, (x) => put(g, box(0.06, 1.4, 0.06), C.oakPale, { x, y: 0.7 }));
    for (const y of [0.75, 1.25]) beam(g, [-len / 2 + 0.3, y, 0], [len / 2 - 0.3, y, 0], 0.015, C.iron, { seg: 3, shadow: false });
    along(0.55, (x, i) => {
      const y = 0.95 + rng() * 0.25;
      leafy(g, leafBall(rng, 0.26 + rng() * 0.06, x, y, 0, { sy: 0.9, sx: 1 }), tone(0x5f8a34, 0.88 + rng() * 0.24), () => 0.25);
      if (i % 2 === 0) {
        const grapes = cone(0.07, 0.18, 4);
        grapes.rotateX(Math.PI);
        grapes.translate(x + 0.08, y - 0.24, 0.12);
        leafy(g, grapes, 0x5a2f6a, () => 0.3);
      }
    });
  } else {
    // herbs: low tufts in greens and greys, some in flower
    h = 0.4;
    along(0.26, (x, i) => {
      const tall = 0.18 + rng() * 0.16;
      const tuft = cone(0.1, tall, 4);
      tuft.rotateY(rng() * 3);
      tuft.translate(x, 0.1 + tall / 2, (rng() - 0.5) * 0.12);
      leafy(g, tuft, pick(rng, [0x6a8a5a, 0x7a9a78, 0x4f7a3c, 0x8aa07a]), () => 0.3);
      if (i % 3 === 0) {
        const bloom = gem(0.035);
        bloom.translate(x, 0.14 + tall, 0);
        leafy(g, bloom, pick(rng, [0x9a6ad0, 0xf4efe2, 0xf2c94a]), () => 0.4);
      }
    });
  }
  return done(g, o, { kind: CROPS.includes(kind) ? kind : 'herb', h, sway: true });
}

// A vine in a pot, trained up three canes tied at the top, in leaf and in flower.
export function vinePot(o = {}) {
  const { h = 1.7, r = 0.3, bloom = 0xc23a7a, color = C.clay, leaf = 0x4f8a3c } = o;
  const { g, rng } = begin('vinePot', o);
  put(g, cyl(r, r * 0.7, r * 1.3, 8), jitter(rng, color, 0.04), { y: r * 0.65 });
  put(g, cyl(r * 1.08, r * 1.08, 0.07, 8), tone(color, 0.86), { y: r * 1.3 - 0.02 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    beam(g, [Math.sin(a) * r * 0.7, r * 1.25, Math.cos(a) * r * 0.7], [0, h, 0], 0.025, C.oakPale, { seg: 3, shadow: false });
  }
  const sway = (x, y) => 0.3 * clamp01((y - r) / h);
  for (let i = 0; i < 8; i++) {
    const k = i / 7;
    const a = k * TAU * 1.6;
    const d = r * 0.75 * (1 - k * 0.8);
    const y = r * 1.4 + k * (h - r * 1.7);
    leafy(g, leafBall(rng, 0.2 - k * 0.06, Math.sin(a) * d, y, Math.cos(a) * d, { sy: 1.0, rough: 0.2 }), tone(leaf, 0.86 + rng() * 0.3), sway);
    if (i % 2) {
      const flower = gem(0.055);
      flower.translate(Math.sin(a) * (d + 0.14), y + 0.05, Math.cos(a) * (d + 0.14));
      leafy(g, flower, bloom, sway);
    }
  }
  return done(g, o, { solid: { r }, h, sway: true });
}

// Stones set in a lawn. kind: 'stepping' (n flat stones, a pace apart, along +z from the origin) | 'boulders'
// (a group of n, a big one and its fellows) | 'zen' (three upright stones in a ring of raked gravel).
export function lawnStones(o = {}) {
  const { n = 5, kind = 'stepping', color = C.rock } = o;
  const { g, rng } = begin('lawnStones', o);
  if (kind === 'stepping') {
    for (let i = 0; i < n; i++) {
      const slab = put(g, roughen(cyl(0.3, 0.33, 0.07, 6), 0.03, i + 1), jitter(rng, color, 0.08), { x: (rng() - 0.5) * 0.22, y: 0.03, z: i * 0.72, ry: rng() * 3, shadow: false });
      slab.scale.set(1 + rng() * 0.25, 1, 0.85 + rng() * 0.2);
    }
    return done(g, o, { h: 0.07, reach: (n - 1) * 0.72 });
  }
  if (kind === 'zen') {
    put(g, cyl(1.5, 1.5, 0.04, 12), 0xdcd6c6, { y: 0.02, shadow: false });
    for (const r of [0.75, 1.2]) put(g, hoop(r, 0.02, 12, 3), 0xc8c2b2, { y: 0.045, rx: HALF, shadow: false });
  }
  const stones = kind === 'zen' ? [[0, 0, 0.42, 1.9], [0.5, 0.25, 0.26, 1.2], [-0.42, 0.3, 0.2, 0.8]] : [];
  if (kind !== 'zen') {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + rng();
      const d = i === 0 ? 0 : 0.6 + rng() * 0.7;
      stones.push([Math.sin(a) * d, Math.cos(a) * d, i === 0 ? 0.55 : 0.2 + rng() * 0.25, 0.75 + rng() * 0.3]);
    }
  }
  for (const [x, z, r, tall] of stones) {
    const stone = put(g, roughen(lump(r), r * 0.16, Math.floor(rng() * 999)), jitter(rng, color, 0.1), { x, y: r * tall * 0.42, z, ry: rng() * 3 });
    stone.scale.set(1, tall, 0.85);
  }
  return done(g, o, { solid: { r: kind === 'zen' ? 0.6 : 0.7 }, h: 0.9 });
}

// ======================================================================================================
// CLOTH
// ======================================================================================================

// a flag's or a banner's colours: an array as given, or a college's two (its first, its second, its first)
function hues(o) {
  if (Array.isArray(o.colors)) return [o.colors[0], o.colors[1] ?? o.colors[0], o.colors[2] ?? o.colors[0]];
  const c = cloth(o);
  return [c.primary, c.accent, c.primary];
}
// A flag's cloth, hung from its hoist (x = 0) out along +x, its head at y = 0 and its foot `tall` below, caught
// in a ripple. pattern: 'plain' | 'band' (a level band of the second colour) | 'stripes' (three, level) |
// 'pales' (three, upright) | 'disc' | 'cross' | 'quarters' | 'pennant' (a long triangle).
const FLAG_PATTERNS = ['plain', 'band', 'stripes', 'pales', 'disc', 'cross', 'quarters', 'pennant'];
function flagCloth(g, wide, tall, [a, b, c], pattern, x0 = 0) {
  const n = 6;
  const sw = wide / n;
  const wave = (x) => Math.sin((x / wide) * Math.PI * 1.7) * wide * 0.07;
  for (let i = 0; i < n; i++) {
    const xa = i * sw;
    const xm = xa + sw / 2;
    const z = wave(xm);
    const ry = -Math.atan2(wave(xa + sw) - wave(xa), sw);
    const part = (y0, y1, color, proud = 0) => put(g, box(sw * 1.04, y1 - y0, 0.02 + proud), color, { x: x0 + xm, y: -(y0 + y1) / 2, z, ry, shadow: proud === 0 });
    if (pattern === 'stripes') {
      part(0, tall / 3, a);
      part(tall / 3, (tall * 2) / 3, b);
      part((tall * 2) / 3, tall, c);
    } else if (pattern === 'pales') {
      part(0, tall, [a, b, c][Math.floor((i * 3) / n)]);
    } else if (pattern === 'quarters') {
      part(0, tall / 2, i < n / 2 ? a : b);
      part(tall / 2, tall, i < n / 2 ? b : a);
    } else if (pattern === 'pennant') {
      const k = 1 - (i + 0.5) / n;
      part((tall * (1 - k)) / 2, (tall * (1 + k)) / 2, i % 2 ? b : a);
    } else {
      part(0, tall, a);
      if (pattern === 'band') part(tall * 0.38, tall * 0.62, b, 0.008);
      if (pattern === 'cross') {
        part(tall * 0.4, tall * 0.6, b, 0.008);
        if (i === 1 || i === 2) part(0, tall, b, 0.006);
      }
    }
  }
  if (pattern === 'disc') put(g, cyl(tall * 0.27, tall * 0.27, 0.034, 9), b, { x: x0 + wide / 2, y: -tall / 2, z: wave(wide / 2), rx: HALF, shadow: false });
}

// A flag on a tall pole with a stone foot. colors: the college's { primary, accent }, or an array of up to three
// (a homeland's flag: with `pattern`). The flag flies out along +x, and stirs in the kit's swaying batch.
// live: userData.parts.flag instead — a rigid flag that turns about the pole (rotation.y).
export function flagPole(o = {}) {
  const { h = 6, w = 1.5, pattern = 'band', color = C.oakPale, stone = C.stone } = o;
  const { g } = begin('flagPole', o);
  put(g, box(0.52, 0.18, 0.52), stone, { y: 0.09 });
  put(g, box(0.34, 0.2, 0.34), tone(stone, 0.92), { y: 0.28 });
  put(g, cyl(0.032, 0.055, h, 6, true), color, { y: h / 2 });
  put(g, gem(0.085), C.brass, { y: h + 0.07 }).scale.y = 1.4;
  const flag = new THREE.Group();
  flag.position.set(0, h - 0.08, 0);
  flagCloth(flag, w, w * 0.62, hues(o), FLAG_PATTERNS.includes(pattern) ? pattern : 'plain', 0.045);
  if (o.live) return done(g, o, { solid: { r: 0.28 }, h: h + 0.15, parts: { flag: moving(g, flag, true) } });
  flutter(graft(g, flag), (x) => clamp01((x - 0.045) / w) * 1.4);
  return done(g, o, { solid: { r: 0.28 }, h: h + 0.15, sway: true });
}

// A long banner hung from a crossbar on a pole, swallow-tailed. device: 'disc' | 'chevron' | 'stripe' | 'none'.
// It stirs in the kit's swaying batch. live: userData.parts.banner instead, hung from the bar (rotation.x swings it).
export function bannerPole(o = {}) {
  const { h = 4.2, w = 0.75, drop = 2.0, device = 'disc', color = C.oakDark } = o;
  const { g } = begin('bannerPole', o);
  const [a, b] = hues(o);
  put(g, cyl(0.16, 0.2, 0.18, 6), tone(color, 0.8), { y: 0.09 });
  put(g, cyl(0.04, 0.055, h, 6, true), color, { y: h / 2 });
  put(g, gem(0.08), C.brass, { y: h + 0.07 }).scale.y = 1.4;
  beam(g, [-w / 2 - 0.1, h - 0.15, 0.06], [w / 2 + 0.1, h - 0.15, 0.06], 0.045, color, { seg: 5, open: false });
  const banner = new THREE.Group();
  banner.position.set(0, h - 0.17, 0.06);
  put(banner, box(w, drop, 0.02), a, { y: -drop / 2 });
  for (const s of [-1, 1]) put(banner, box(0.07, drop, 0.028), b, { x: s * (w / 2 - 0.035), y: -drop / 2, shadow: false });
  put(banner, box(w, 0.08, 0.03), b, { y: -0.04, shadow: false });
  for (const s of [-1, 1]) {
    const tail = cone(w / 4, 0.34, 3);
    tail.scale(1, 1, 0.1);
    tail.rotateX(Math.PI);
    put(banner, tail, a, { x: s * (w / 4), y: -drop - 0.17 });
  }
  if (device === 'disc') put(banner, cyl(w * 0.24, w * 0.24, 0.032, 9), b, { y: -drop * 0.42, rx: HALF, shadow: false });
  else if (device === 'stripe') put(banner, box(w - 0.14, drop * 0.16, 0.028), b, { y: -drop * 0.45, shadow: false });
  else if (device === 'chevron') for (const s of [-1, 1]) beam(banner, [s * (w / 2 - 0.09), -drop * 0.34, 0], [0, -drop * 0.56, 0], 0.09, b, { d: 0.03, shadow: false });
  if (o.live) return done(g, o, { solid: { r: 0.2 }, h: h + 0.15, parts: { banner: moving(g, banner, true) } });
  flutter(graft(g, banner), (x, y) => clamp01((h - 0.2 - y) / drop) * 0.7);
  return done(g, o, { solid: { r: 0.2 }, h: h + 0.15, sway: true });
}

// A string of little pennants len long along x, sagging between its ends (posts: two poles to carry it).
export function bunting(o = {}) {
  const { len = 6, h = 2.8, sag = 0.4, posts = false, n = Math.max(3, Math.round(len / 0.36)), color = C.oakDark } = o;
  const { g } = begin('bunting', o);
  const [a, b] = hues(o);
  const cycle = [a, b, 0xf0e6d2];
  if (posts) for (const s of [-1, 1]) put(g, cyl(0.035, 0.05, h + 0.15, 5), color, { x: s * (len / 2), y: (h + 0.15) / 2 });
  slung(g, [-len / 2, h, 0], [len / 2, h, 0], sag, 8, 0.016, C.rope, { seg: 3 });
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n;
    const pennant = cone(0.12, 0.3, 3);
    pennant.scale(1, 1, 0.12);
    pennant.rotateX(Math.PI);
    const m = put(g, pennant, cycle[i % 3], { x: -len / 2 + len * k, y: h - sag * 4 * k * (1 - k) - 0.16, shadow: false });
    flutter([m], (x, y) => clamp01(0.5 - y / 0.3) * 0.5); // made fast along its top edge, free at its point
  }
  return done(g, o, { h: h + 0.15, sway: true, solids: posts ? [{ x: -len / 2, z: 0, r: 0.08 }, { x: len / 2, z: 0, r: 0.08 }] : [] });
}

// a striped cloth roof: from its back edge (z0, y0) down to its front (z1, y1), w wide, in stripes of the two colours
function stripedRoof(g, w, z0, y0, z1, y1, [a, b], { valance = 0.2 } = {}) {
  const n = Math.max(3, Math.round(w / 0.36));
  const sw = w / n;
  const run = Math.hypot(z1 - z0, y1 - y0);
  const slope = Math.atan2(y0 - y1, z1 - z0);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + 0.5) * sw;
    const hue = i % 2 ? b : a;
    put(g, box(sw, 0.03, run), hue, { x, y: (y0 + y1) / 2, z: (z0 + z1) / 2, rx: slope });
    if (valance) put(g, box(sw * 0.92, valance, 0.02), i % 2 ? a : b, { x, y: y1 - valance / 2, z: z1, shadow: false });
  }
}

// An awning: a striped cloth roof standing out d from a wall (its back edge on z = 0, `h` + its rise up; its
// front on two posts). free: on four posts, to stand alone. posts: false, when the wall carries it all.
export function awning(o = {}) {
  const { w = 2.4, d = 1.4, h = 2.1, rise = 0.45, posts = true, free = false, color = C.oakPale } = o;
  const { g } = begin('awning', o);
  const [a] = hues(o);
  stripedRoof(g, w, 0, h + rise, d, h, [a, 0xf0e6d2]);
  const solids = [];
  if (posts || free) {
    for (const s of [-1, 1]) {
      put(g, box(0.06, h, 0.06), color, { x: s * (w / 2 - 0.05), y: h / 2, z: d - 0.05 });
      solids.push({ x: s * (w / 2 - 0.05), z: d - 0.05, r: 0.08 });
    }
  }
  if (free) {
    for (const s of [-1, 1]) {
      put(g, box(0.06, h + rise, 0.06), color, { x: s * (w / 2 - 0.05), y: (h + rise) / 2, z: 0.05 });
      solids.push({ x: s * (w / 2 - 0.05), z: 0.05, r: 0.08 });
    }
  }
  return done(g, o, { h: h + rise, solids });
}

// ======================================================================================================
// CIVIC
// ======================================================================================================

// A fountain: a round basin of water, a column, `tiers` bowls one above another spilling down (0: a plain pool).
export function fountain(o = {}) {
  const { r = 2, tiers = 2, color = C.stone, water = C.water } = o;
  const { g, rng } = begin('fountain', o);
  const stone = jitter(rng, color, 0.03);
  put(g, cyl(r * 1.1, r * 1.12, 0.12, 12), tone(stone, 0.9), { y: 0.06 }); // the step it stands on
  put(g, cyl(r, r * 1.03, 0.5, 12, true), stone, { y: 0.37 });
  put(g, new THREE.RingGeometry(r - 0.18, r + 0.05, 12), tone(stone, 1.08), { y: 0.62, rx: -HALF });
  put(g, new THREE.CircleGeometry(r - 0.02, 12), water, { y: 0.5, rx: -HALF, shadow: false });
  let y = 0.5;
  for (let i = 0; i < tiers; i++) {
    const br = r * (0.52 - i * 0.18);
    const lift = i === 0 ? 0.85 : 0.75;
    put(g, cyl(0.13 - i * 0.02, 0.2 - i * 0.03, lift, 8, true), tone(stone, 0.94), { y: y + lift / 2 });
    y += lift;
    put(g, cyl(br, br * 0.3, 0.2, 10, true), stone, { y: y - 0.02 });
    put(g, new THREE.RingGeometry(br - 0.08, br + 0.03, 10), tone(stone, 1.08), { y: y + 0.085, rx: -HALF });
    put(g, new THREE.CircleGeometry(br - 0.03, 10), water, { y: y + 0.04, rx: -HALF, shadow: false });
    // the water spilling over its lip, at four points, down to the level below
    const fall = i === 0 ? lift - 0.04 : lift - 0.04;
    for (let j = 0; j < 4; j++) {
      const a = (j / 4) * TAU + i * 0.8;
      put(g, box(0.06, fall, 0.03), tone(water, 1.25), { x: Math.sin(a) * (br + 0.03), y: y + 0.06 - fall / 2, z: Math.cos(a) * (br + 0.03), ry: a, shadow: false });
    }
    y += 0.08;
  }
  if (tiers > 0) {
    put(g, cyl(0.05, 0.09, 0.3, 6, true), tone(stone, 0.94), { y: y + 0.12 });
    put(g, gem(0.11), tone(stone, 1.05), { y: y + 0.36 }).scale.y = 1.4;
  }
  return done(g, o, { solid: { r: r * 1.06 }, h: tiers ? y + 0.5 : 0.64, water: { y: 0.5, r: r - 0.1 } });
}

// a stepped plinth for a statue to stand on: returns the height of its top
function plinth(g, color, w = 0.8, h = 1.05) {
  put(g, box(w + 0.24, 0.16, w + 0.24), tone(color, 0.9), { y: 0.08 });
  put(g, box(w, h - 0.26, w), color, { y: 0.16 + (h - 0.26) / 2 });
  put(g, box(w + 0.14, 0.1, w + 0.14), tone(color, 1.06), { y: h - 0.05 });
  return h;
}
const STATUES = {
  // a robed scholar in a square cap, a book held to the breast and a scroll raised
  scholar(g, y, c) {
    put(g, cyl(0.2, 0.34, 1.15, 6), c, { y: y + 0.575 });
    put(g, cyl(0.24, 0.2, 0.42, 6), tone(c, 1.05), { y: y + 1.33 }).scale.z = 0.7;
    put(g, lump(0.14), tone(c, 1.08), { y: y + 1.7 });
    put(g, box(0.36, 0.03, 0.36), c, { y: y + 1.84, ry: 0.5 });
    put(g, cyl(0.1, 0.12, 0.07, 5), c, { y: y + 1.8 });
    beam(g, [0.24, y + 1.46, 0], [0.42, y + 1.72, 0.12], 0.1, c);
    beam(g, [0.42, y + 1.72, 0.12], [0.44, y + 2.06, 0.16], 0.09, c);
    beam(g, [0.44, y + 2.0, 0.16], [0.44, y + 2.3, 0.16], 0.07, tone(c, 1.1), { seg: 5, open: false });
    beam(g, [-0.24, y + 1.46, 0], [-0.2, y + 1.18, 0.2], 0.1, c);
    beam(g, [-0.2, y + 1.18, 0.2], [0.02, y + 1.22, 0.26], 0.09, c);
    put(g, box(0.22, 0.28, 0.06), tone(c, 0.92), { x: 0.04, y: y + 1.24, z: 0.26, rx: -0.2 });
    return y + 2.3;
  },
  // the scales: a post, a beam across its head, and two pans hung level
  scales(g, y, c) {
    put(g, cyl(0.07, 0.12, 1.7, 6), c, { y: y + 0.85 });
    put(g, cyl(0.26, 0.3, 0.1, 8), tone(c, 0.92), { y: y + 0.05 });
    put(g, gem(0.11), tone(c, 1.1), { y: y + 1.86 }).scale.y = 1.5;
    put(g, box(1.7, 0.07, 0.08), c, { y: y + 1.66 });
    for (const s of [-1, 1]) {
      const x = s * 0.8;
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * TAU + 0.5;
        beam(g, [x, y + 1.64, 0], [x + Math.sin(a) * 0.26, y + 0.98, Math.cos(a) * 0.26], 0.02, tone(c, 0.9), { seg: 3, shadow: false });
      }
      put(g, cyl(0.3, 0.1, 0.12, 8, true), c, { x, y: y + 0.92 });
      put(g, new THREE.CircleGeometry(0.3, 8), tone(c, 0.86), { x, y: y + 0.975, rx: -HALF, shadow: false });
    }
    return y + 2.0;
  },
  // a runner caught in his stride, a wreath held high
  athlete(g, y, c) {
    put(g, cyl(0.19, 0.14, 0.5, 5), c, { y: y + 1.25, rx: 0.16 }).scale.z = 0.7;
    put(g, box(0.28, 0.16, 0.18), c, { y: y + 0.96 });
    put(g, lump(0.12), tone(c, 1.08), { y: y + 1.68, z: 0.08 });
    beam(g, [0.09, y + 0.92, 0], [0.12, y + 0.5, 0.3], 0.13, c); // the leading thigh
    beam(g, [0.12, y + 0.5, 0.3], [0.12, y + 0.04, 0.2], 0.1, c);
    beam(g, [-0.09, y + 0.92, 0], [-0.1, y + 0.52, -0.24], 0.13, c); // the trailing leg
    beam(g, [-0.1, y + 0.52, -0.24], [-0.1, y + 0.22, -0.58], 0.1, c);
    beam(g, [0.2, y + 1.44, 0.04], [0.34, y + 1.78, 0.14], 0.09, c);
    beam(g, [0.34, y + 1.78, 0.14], [0.3, y + 2.1, 0.2], 0.08, c);
    put(g, hoop(0.15, 0.03, 8, 3), tone(c, 1.12), { x: 0.3, y: y + 2.2, z: 0.2, rx: 0.3 });
    beam(g, [-0.2, y + 1.44, 0.04], [-0.3, y + 1.16, -0.2], 0.09, c);
    beam(g, [-0.3, y + 1.16, -0.2], [-0.26, y + 1.0, 0.04], 0.08, c);
    return y + 2.35;
  },
  // the world on a pillar, in its ring
  globe(g, y, c) {
    put(g, cyl(0.16, 0.24, 0.5, 6), c, { y: y + 0.25 });
    put(g, lump(0.55, 1), tone(c, 1.05), { y: y + 1.05 });
    put(g, hoop(0.66, 0.035, 14, 3), tone(c, 0.88), { y: y + 1.05, rz: 0.4 });
    put(g, hoop(0.62, 0.03, 14, 3), tone(c, 0.94), { y: y + 1.05, rx: HALF });
    return y + 1.75;
  },
  // a great book lying open on a sloped block
  book(g, y, c) {
    put(g, box(1.0, 0.5, 0.7), tone(c, 0.92), { y: y + 0.25 });
    for (const s of [-1, 1]) {
      put(g, box(0.56, 0.12, 0.76), c, { x: s * 0.29, y: y + 0.62, rx: -0.35, rz: s * -0.1 });
      put(g, box(0.5, 0.05, 0.7), tone(c, 1.14), { x: s * 0.29, y: y + 0.7, z: -0.02, rx: -0.35, rz: s * -0.1, shadow: false });
    }
    put(g, box(0.05, 0.02, 0.5), tone(c, 0.7), { x: 0.12, y: y + 0.76, z: 0.08, rx: -0.35, shadow: false }); // the ribbon
    return y + 1.0;
  },
  // a great toothed wheel and its pinion
  gear(g, y, c) {
    const big = cog(0.66, 12, 0.16, c);
    big.position.set(-0.1, y + 0.84, 0);
    graft(g, big);
    const small = cog(0.3, 7, 0.14, tone(c, 1.12), { solid: false, spokes: 4 });
    small.position.set(0.74, y + 0.56, 0);
    small.rotation.z = 0.18;
    graft(g, small);
    put(g, box(1.5, 0.12, 0.34), tone(c, 0.86), { x: 0.25, y: y + 0.06 });
    beam(g, [-0.1, y + 0.1, -0.14], [-0.1, y + 0.84, -0.14], 0.12, tone(c, 0.86));
    beam(g, [0.74, y + 0.1, -0.14], [0.74, y + 0.56, -0.14], 0.1, tone(c, 0.86));
    return y + 1.52;
  },
  // a single leaf, upright: the emblem of the healers
  leaf(g, y, c) {
    put(g, cyl(0.12, 0.2, 0.4, 6), tone(c, 0.9), { y: y + 0.2 });
    beam(g, [0, y + 0.38, 0], [0.04, y + 0.75, 0], 0.07, c, { seg: 5 });
    const tip = put(g, cone(0.5, 1.15, 4), c, { x: 0.06, y: y + 1.6 });
    tip.scale.z = 0.16;
    const foot = put(g, cone(0.5, 0.6, 4), tone(c, 0.94), { x: 0.06, y: y + 0.73, rx: Math.PI });
    foot.scale.z = 0.16;
    beam(g, [0.05, y + 0.5, 0.085], [0.07, y + 2.05, 0.03], 0.05, tone(c, 1.16), { d: 0.03, shadow: false }); // the midrib
    for (const s of [-1, 1]) for (const t of [0.3, 0.55, 0.78]) beam(g, [0.06, y + 0.55 + t * 1.2, 0.075], [0.06 + s * 0.3 * (1 - t * 0.6), y + 0.75 + t * 1.2, 0.07], 0.03, tone(c, 1.12), { d: 0.02, shadow: false });
    return y + 2.2;
  },
};
export const STATUE_KINDS = Object.keys(STATUES);

// A statue on its plinth. kind: 'scholar' | 'scales' | 'athlete' | 'globe' | 'book' | 'gear' | 'leaf'.
// color: what it is cast or cut in; base: its plinth's stone (base: null — none: it stands on the ground).
export function statue(o = {}) {
  const { kind = 'scholar', color = 0x7f9a8c, base = C.stone } = o;
  const { g } = begin('statue', o);
  const build = STATUES[kind] ?? STATUES.scholar;
  const y = base === null ? 0 : plinth(g, base, kind === 'gear' || kind === 'scales' ? 1.3 : 0.85);
  const top = build(g, y, color);
  return done(g, o, { kind, solid: { r: kind === 'gear' || kind === 'scales' ? 0.95 : 0.65 }, h: top });
}

// A well: a round stone kerb, two posts, a windlass with its rope and bucket, a little roof.
export function well(o = {}) {
  const { r = 0.8, roof = true, color = C.stone, wood = C.oak } = o;
  const { g, rng } = begin('well', o);
  const stone = jitter(rng, color, 0.04);
  put(g, cyl(r, r * 1.05, 0.75, 10, true), stone, { y: 0.375 });
  put(g, new THREE.RingGeometry(r - 0.2, r + 0.04, 10), tone(stone, 1.08), { y: 0.75, rx: -HALF });
  put(g, new THREE.CircleGeometry(r - 0.02, 10), 0x1c2a30, { y: 0.56, rx: -HALF, shadow: false }); // the dark of the shaft
  for (const s of [-1, 1]) put(g, box(0.1, 1.5, 0.1), wood, { x: s * (r + 0.02), y: 1.3 });
  beam(g, [-r - 0.1, 1.62, 0], [r + 0.2, 1.62, 0], 0.12, tone(wood, 0.86), { seg: 6, open: false });
  beam(g, [r + 0.2, 1.62, 0], [r + 0.2, 1.4, 0.16], 0.03, C.iron, { shadow: false }); // the crank
  beam(g, [0.1, 1.6, 0], [0.1, 1.02, 0], 0.02, C.rope, { seg: 3, shadow: false });
  put(g, cyl(0.13, 0.1, 0.2, 6), tone(wood, 1.1), { x: 0.1, y: 0.92 });
  if (roof) {
    for (const s of [-1, 1]) put(g, box(r * 2 + 0.6, 0.05, 0.75), tone(wood, 0.74), { y: 2.22, z: s * 0.3, rx: s * 0.62 });
    put(g, box(r * 2 + 0.66, 0.06, 0.08), tone(wood, 0.66), { y: 2.44 });
  }
  return done(g, o, { solid: { r: r * 1.1 }, h: roof ? 2.5 : 2.1 });
}

// A sundial on a stone pillar.
export function sundial(o = {}) {
  const { h = 1.0, color = C.stone } = o;
  const { g } = begin('sundial', o);
  put(g, cyl(0.3, 0.34, 0.12, 8), tone(color, 0.9), { y: 0.06 });
  put(g, cyl(0.16, 0.22, h - 0.2, 8, true), color, { y: 0.12 + (h - 0.2) / 2 });
  put(g, cyl(0.36, 0.3, 0.09, 10), tone(color, 1.06), { y: h - 0.03 });
  put(g, cyl(0.31, 0.31, 0.012, 10), C.brass, { y: h + 0.02, shadow: false });
  const fin = put(g, cone(0.17, 0.26, 3), 0x8a6a2a, { y: h + 0.14, z: -0.02, rx: 0.5 });
  fin.scale.x = 0.12;
  for (let i = 0; i < 5; i++) {
    const a = -1.2 + i * 0.6;
    put(g, box(0.02, 0.006, 0.07), 0x5a4420, { x: Math.sin(a) * 0.25, y: h + 0.028, z: Math.cos(a) * 0.25, ry: a, shadow: false });
  }
  return done(g, o, { solid: { r: 0.32 }, h: h + 0.28 });
}

// A notice board on two posts under a little roof, papered with notes (some sealed in red). Reads from +z.
export function noticeBoard(o = {}) {
  const { w = 2.0, h = 1.2, notes = 7, roof = true, color = C.oak } = o;
  const { g, rng } = begin('noticeBoard', o);
  const foot = 0.85;
  for (const s of [-1, 1]) put(g, box(0.1, foot + h + 0.25, 0.1), tone(color, 0.82), { x: s * (w / 2 + 0.03), y: (foot + h + 0.25) / 2 });
  put(g, box(w, h, 0.05), jitter(rng, color, 0.05), { y: foot + h / 2 });
  put(g, box(w - 0.12, h - 0.12, 0.012), tone(color, 1.16), { y: foot + h / 2, z: 0.03, shadow: false });
  if (roof) {
    put(g, box(w + 0.5, 0.05, 0.34), tone(color, 0.7), { y: foot + h + 0.3, z: 0.1, rx: 0.35 });
    put(g, box(w + 0.5, 0.05, 0.2), tone(color, 0.66), { y: foot + h + 0.32, z: -0.1, rx: -0.35 });
  }
  const cols = Math.ceil(notes / 2);
  for (let i = 0; i < notes; i++) {
    const nw = 0.2 + rng() * 0.12;
    const nh = 0.24 + rng() * 0.14;
    const x = -w / 2 + 0.22 + (i % cols) * ((w - 0.44) / Math.max(1, cols - 1)) + (rng() - 0.5) * 0.08;
    const y = foot + h * (i < cols ? 0.7 : 0.3) + (rng() - 0.5) * 0.08;
    put(g, box(nw, nh, 0.008), jitter(rng, C.parchment, 0.07), { x, y, z: 0.042, rz: (rng() - 0.5) * 0.3, shadow: false });
    if (i % 3 === 0) put(g, box(0.04, 0.04, 0.012), 0xa8323e, { x: x + nw * 0.25, y: y - nh * 0.3, z: 0.048, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2 + 0.08, hz: 0.12 }, h: foot + h + 0.4 });
}

// what a stall sells, set out on a table whose top is at y: 'produce' | 'cloth' | 'pots' | 'books' | 'bread'
function setOut(g, rng, wares, w, y, z) {
  const spots = [-w * 0.33, 0, w * 0.33];
  if (wares === 'produce') {
    const fruits = [0xd8402a, 0xe07a1e, 0x7fae47, 0xf2c94a, 0x8a4a8a];
    spots.forEach((x, i) => {
      put(g, box(w * 0.26, 0.1, 0.4), jitter(rng, C.deal, 0.08), { x, y: y + 0.05, z, rx: -0.12 });
      const hue = fruits[(i + Math.floor(rng() * 5)) % 5];
      for (let j = 0; j < 4; j++) put(g, gem(0.075), tone(hue, 0.9 + rng() * 0.2), { x: x + ((j % 2) - 0.5) * 0.18, y: y + 0.14, z: z + (j < 2 ? -0.08 : 0.1), ry: rng(), shadow: false });
    });
  } else if (wares === 'cloth') {
    const dyes = [0xa8323e, 0x2456b8, 0xd9b23a, 0x2e8b57, 0x6a3a8a];
    for (let i = 0; i < 5; i++) put(g, cyl(0.09, 0.09, 0.5, 6), dyes[i], { x: -w * 0.36 + i * w * 0.18, y: y + 0.09 + (i % 2) * 0.012, z, rx: HALF, ry: (rng() - 0.5) * 0.3 });
    put(g, box(0.5, 0.03, 0.42), dyes[1], { x: w * 0.1, y: y + 0.2, z, ry: 0.3, shadow: false });
  } else if (wares === 'pots') {
    for (let i = 0; i < 6; i++) {
      const r = 0.07 + rng() * 0.05;
      const tall = 0.14 + rng() * 0.14;
      put(g, cyl(r * 0.7, r, tall, 6), jitter(rng, pick(rng, [C.clay, 0x9a6a4a, 0x7a8a8a]), 0.08), { x: -w * 0.38 + i * w * 0.15, y: y + tall / 2, z: z + (i % 2 ? 0.1 : -0.08) });
    }
  } else if (wares === 'books') {
    spots.forEach((x) => {
      for (let j = 0; j < 3; j++) put(g, box(0.26, 0.05, 0.2), pick(rng, BOOK_COLOURS), { x: x + (rng() - 0.5) * 0.04, y: y + 0.025 + j * 0.052, z, ry: (rng() - 0.5) * 0.5, shadow: j === 2 });
    });
  } else if (wares === 'bread') {
    for (let i = 0; i < 7; i++) {
      const loaf = put(g, lump(0.09), jitter(rng, 0xc8964a, 0.1), { x: -w * 0.36 + i * w * 0.12, y: y + 0.06, z: z + (i % 2 ? 0.09 : -0.07), ry: rng() * 3, shadow: false });
      loaf.scale.set(1.4, 0.7, 1);
    }
  }
}

// A market stall: a trestle table under a striped cloth roof on four posts, its wares set out toward +z.
// wares: 'produce' | 'cloth' | 'pots' | 'books' | 'bread' | null.
export function marketStall(o = {}) {
  const { w = 2.4, d = 1.3, wares = 'produce', color = C.oakPale } = o;
  const { g, rng } = begin('marketStall', o);
  const [a] = hues(o);
  const top = 0.74;
  put(g, box(w - 0.1, 0.05, d * 0.62), jitter(rng, color, 0.05), { y: top - 0.025, z: d * 0.14 });
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.4);
    beam(g, [x, 0, d * 0.4], [x, top - 0.05, -d * 0.1], 0.05, tone(color, 0.82));
    beam(g, [x, 0, -d * 0.1], [x, top - 0.05, d * 0.4], 0.05, tone(color, 0.82));
    put(g, box(0.06, 2.3, 0.06), tone(color, 0.9), { x: s * (w / 2 - 0.04), y: 1.15, z: -d / 2 + 0.04 });
    put(g, box(0.06, 1.98, 0.06), tone(color, 0.9), { x: s * (w / 2 - 0.04), y: 0.99, z: d / 2 - 0.04 });
  }
  stripedRoof(g, w + 0.2, -d / 2 - 0.1, 2.34, d / 2 + 0.2, 1.96, [a, 0xf0e6d2], { valance: 0.18 });
  if (wares) setOut(g, rng, wares, w - 0.2, top, d * 0.14);
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h: 2.4 });
}

// An arch to walk under: two piers and the arch between. style: 'round' | 'pointed' | 'square'. w and h are the
// OPENING's. Its two piers are userData.solids; the way through is clear.
export function archway(o = {}) {
  const { w = 3, h = 4, d = 0.8, style = 'round', pier = 0.6, color = C.stone } = o;
  const { g, rng } = begin('archway', o);
  const stone = () => jitter(rng, color, 0.045);
  const rise = style === 'round' ? w / 2 : style === 'pointed' ? Math.min(h - 1.2, w * 0.866) : 0;
  const spring = h - rise; // where the arch leaves its piers
  for (const s of [-1, 1]) {
    const x = s * (w / 2 + pier / 2);
    put(g, box(pier + 0.12, 0.22, d + 0.12), tone(color, 0.9), { x, y: 0.11 });
    put(g, box(pier, spring - 0.22, d), stone(), { x, y: 0.22 + (spring - 0.22) / 2 });
    put(g, box(pier + 0.1, 0.14, d + 0.1), tone(color, 1.06), { x, y: spring - 0.07 });
  }
  let top = h + pier;
  if (style === 'square') {
    put(g, box(w + pier * 2 + 0.2, pier * 0.8, d + 0.04), stone(), { y: h + pier * 0.4 });
    put(g, box(w + pier * 2 + 0.4, 0.14, d + 0.2), tone(color, 1.06), { y: h + pier * 0.8 + 0.07 });
    top = h + pier * 0.8 + 0.14;
  } else {
    // the ring of stones: round about the opening's middle; pointed, two arcs struck from across the opening
    const ring = pier * 0.85;
    const stones = (cx, r, a0, a1, n) => {
      for (let i = 0; i < n; i++) {
        const a = a0 + ((i + 0.5) / n) * (a1 - a0);
        const mid = r + ring / 2;
        const long = (Math.abs(a1 - a0) / n) * (r + ring) * 1.03;
        put(g, box(ring, long, d * (i % 2 ? 1.0 : 1.03)), stone(), { x: cx + Math.cos(a) * mid, y: spring + Math.sin(a) * mid, rz: a });
      }
    };
    if (style === 'round') {
      stones(0, w / 2, 0, Math.PI, 9);
      put(g, box(ring * 0.7, ring * 1.2, d * 1.08), tone(color, 1.1), { y: spring + w / 2 + ring * 0.55 }); // the keystone, proud
      top = spring + w / 2 + ring * 1.15;
    } else {
      // each arc is struck from a centre on the springing line; its radius is what brings the two to the apex
      const r = (w * w * 0.25 + rise * rise) / w;
      const reach = Math.atan2(rise, r - w / 2);
      stones(w / 2 - r, r, 0, reach, 5);
      stones(-w / 2 + r, r, Math.PI, Math.PI - reach, 5);
      put(g, box(ring * 0.8, ring * 1.3, d * 1.08), tone(color, 1.1), { y: spring + rise + ring * 0.5 });
      top = spring + rise + ring * 1.15;
    }
  }
  const solids = [-1, 1].map((s) => ({ x: s * (w / 2 + pier / 2), z: 0, hx: pier / 2 + 0.06, hz: d / 2 + 0.06 }));
  return done(g, o, { solids, h: top, opening: { w, h } });
}

// An obelisk: a tapering four-sided needle on a stepped foot, its tip gilded.
export function obelisk(o = {}) {
  const { h = 5, color = C.stone, tip = C.brass } = o;
  const { g } = begin('obelisk', o);
  const w = h * 0.11;
  put(g, box(w * 2.6, 0.2, w * 2.6), tone(color, 0.9), { y: 0.1 });
  put(g, box(w * 2.0, 0.34, w * 2.0), tone(color, 0.96), { y: 0.37 });
  const shaft = h - 0.54 - w * 1.2;
  put(g, cyl(w * 0.42, w * 0.74, shaft, 4), color, { y: 0.54 + shaft / 2, ry: Math.PI / 4 });
  put(g, cone(w * 0.42, w * 1.2, 4), tip, { y: h - w * 0.6, ry: Math.PI / 4 });
  return done(g, o, { solid: { hx: w * 1.3, hz: w * 1.3 }, h });
}

// A pedestal, and on it: top: 'urn' | 'bust' | 'ball' | 'book' | null (bare, to stand something on: userData.top).
export function pedestal(o = {}) {
  const { w = 0.6, h = 1.1, top: on = null, color = C.stone } = o;
  const { g } = begin('pedestal', o);
  put(g, box(w + 0.16, 0.14, w + 0.16), tone(color, 0.9), { y: 0.07 });
  put(g, box(w, h - 0.24, w), color, { y: 0.14 + (h - 0.24) / 2 });
  put(g, box(w + 0.12, 0.1, w + 0.12), tone(color, 1.06), { y: h - 0.05 });
  let tall = h;
  if (on === 'urn') {
    put(g, cyl(0.1, 0.14, 0.1, 7), color, { y: h + 0.05 });
    put(g, cyl(0.24, 0.1, 0.3, 7, true), tone(color, 1.04), { y: h + 0.25 });
    put(g, cyl(0.2, 0.24, 0.12, 7), tone(color, 0.96), { y: h + 0.46 });
    tall = h + 0.52;
  } else if (on === 'bust') {
    put(g, cyl(0.2, 0.26, 0.26, 6), tone(color, 1.04), { y: h + 0.13 }).scale.z = 0.7;
    put(g, cyl(0.07, 0.08, 0.1, 5), tone(color, 1.04), { y: h + 0.31 });
    put(g, lump(0.15), tone(color, 1.08), { y: h + 0.49 });
    tall = h + 0.64;
  } else if (on === 'ball') {
    put(g, lump(0.24, 1), tone(color, 1.05), { y: h + 0.24 });
    tall = h + 0.48;
  } else if (on === 'book') {
    for (const s of [-1, 1]) put(g, box(0.24, 0.05, 0.34), tone(color, 1.1), { x: s * 0.125, y: h + 0.07, rz: s * -0.12 });
    tall = h + 0.12;
  }
  return done(g, o, { solid: { hx: w / 2 + 0.08, hz: w / 2 + 0.08 }, h: tall, top: h });
}

// ======================================================================================================
// FENCES — each runs len along x, centred on the origin
// ======================================================================================================

// kind: 'rail' (split rails on posts) | 'iron' (railings) | 'rope' (a rope slung between low posts) | 'hurdle' (wattle).
export function fence(o = {}) {
  const { len = 4, kind = 'rail' } = o;
  const { g, rng } = begin('fence', o);
  const every = (step) => {
    const n = Math.max(1, Math.round(len / step));
    return Array.from({ length: n + 1 }, (_, i) => -len / 2 + (i * len) / n);
  };
  let h = 1.05;
  if (kind === 'iron') {
    const color = o.color ?? C.iron;
    h = o.h ?? 1.2;
    const posts = every(2);
    for (const x of posts) {
      put(g, box(0.06, h + 0.1, 0.06), color, { x, y: (h + 0.1) / 2 });
      put(g, gem(0.055), color, { x, y: h + 0.15, shadow: false });
    }
    for (const y of [0.16, h - 0.1]) put(g, box(len, 0.035, 0.03), color, { y });
    const n = Math.round(len / 0.24);
    for (let i = 0; i < n; i++) put(g, cyl(0.013, 0.013, h - 0.1, 3, true), color, { x: -len / 2 + (i + 0.5) * (len / n), y: (h + 0.1) / 2 + 0.02, shadow: false });
  } else if (kind === 'rope') {
    const color = o.color ?? C.oakDark;
    h = o.h ?? 0.9;
    const posts = every(2);
    for (const x of posts) {
      put(g, cyl(0.05, 0.065, h, 6), color, { x, y: h / 2 });
      put(g, gem(0.06), C.brass, { x, y: h + 0.04, shadow: false });
    }
    for (let i = 0; i < posts.length - 1; i++) slung(g, [posts[i], h - 0.1, 0], [posts[i + 1], h - 0.1, 0], 0.16, 4, 0.03, 0x9a2f3a, { seg: 4 });
  } else if (kind === 'hurdle') {
    const color = o.color ?? 0x8a6f4c;
    h = o.h ?? 1.0;
    for (const x of every(0.42)) put(g, box(0.04, h + (rng() - 0.5) * 0.08, 0.04), tone(color, 0.8), { x, y: h / 2 });
    for (let i = 0; i < 5; i++) put(g, box(len, 0.11, 0.03), jitter(rng, color, 0.1), { y: 0.14 + i * ((h - 0.22) / 4), z: i % 2 ? 0.025 : -0.025, shadow: i % 2 === 0 });
  } else {
    const color = o.color ?? C.oakPale;
    h = o.h ?? 1.05;
    const posts = every(1.9);
    for (const x of posts) put(g, box(0.1, h + (rng() - 0.5) * 0.08, 0.1), tone(color, 0.82), { x, y: h / 2 });
    for (let i = 0; i < posts.length - 1; i++) {
      for (const y of [h * 0.42, h * 0.82]) beam(g, [posts[i], y + (rng() - 0.5) * 0.06, 0.03], [posts[i + 1], y + (rng() - 0.5) * 0.06, 0.03], 0.07, jitter(rng, color, 0.1), { d: 0.04 });
    }
  }
  return done(g, o, { kind, solid: { hx: len / 2, hz: 0.1 }, h });
}

// A bollard: a short post with a cap. kind: 'stone' | 'iron' | 'wood'.
export function bollard(o = {}) {
  const { h = 0.8, kind = 'stone', color = kind === 'iron' ? C.iron : kind === 'wood' ? C.oakDark : C.stone } = o;
  const { g } = begin('bollard', o);
  put(g, cyl(0.1, 0.14, h - 0.1, 6), color, { y: (h - 0.1) / 2 });
  put(g, cyl(0.13, 0.13, 0.05, 6), tone(color, 0.9), { y: h - 0.14, shadow: false });
  put(g, lump(0.11), tone(color, 1.08), { y: h - 0.04 });
  return done(g, o, { solid: { r: 0.16 }, h });
}

// Bollards len apart along x, a chain slung between them.
export function chainPosts(o = {}) {
  const { len = 4, h = 0.8, color = C.stone, chain = C.iron } = o;
  const { g } = begin('chainPosts', o);
  const n = Math.max(1, Math.round(len / 2));
  const xs = Array.from({ length: n + 1 }, (_, i) => -len / 2 + (i * len) / n);
  for (const x of xs) {
    put(g, cyl(0.09, 0.13, h - 0.1, 6), color, { x, y: (h - 0.1) / 2 });
    put(g, lump(0.1), tone(color, 1.08), { x, y: h - 0.04 });
  }
  for (let i = 0; i < n; i++) slung(g, [xs[i], h - 0.14, 0], [xs[i + 1], h - 0.14, 0], 0.2, 5, 0.035, chain, { seg: 3 });
  return done(g, o, { solid: { hx: len / 2, hz: 0.14 }, h });
}

// ======================================================================================================
// WORKSHOP & LAB
// ======================================================================================================

// a toothed wheel's pieces about the origin, its face to +z: a rim on spokes (or, solid, a plate), its teeth, a boss
function cog(r, teeth, thick, color, { solid = r < 0.25, spokes = 4 } = {}) {
  const g = new THREE.Group();
  const root = r * 0.84; // where the teeth stand
  if (solid) {
    put(g, cyl(root, root, thick, teeth), color, { rx: HALF });
  } else {
    put(g, ring(r * 0.6, root, thick, teeth), color);
    for (let i = 0; i < spokes / 2; i++) put(g, box(r * 1.24, r * 0.13, thick * 0.6), tone(color, 0.9), { rz: (i / (spokes / 2)) * Math.PI + 0.3 });
  }
  const wide = ((TAU * root) / teeth) * 0.5;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU;
    put(g, box(wide, r * 0.2, thick * 0.92), tone(color, 1.06), { x: Math.cos(a) * (root + r * 0.07), y: Math.sin(a) * (root + r * 0.07), rz: a - HALF, shadow: false });
  }
  put(g, cyl(r * 0.2, r * 0.2, thick * 1.5, 6), tone(color, 0.8), { rx: HALF });
  return g;
}

// A gear wheel, its face to +z, to spin: userData.parts.wheel turns about z (rotation.z). Bare, it is the wheel
// alone about the origin — mount it on a wall or a machine; stand: on an A-frame on the ground.
// solid: a plate, not spokes (small ones are) · live: false — a gear that never turns: it bakes with the rest.
export function gearWheel(o = {}) {
  const { r = 0.6, teeth = 12, thick = Math.max(0.03, r * 0.18), color = C.brass, stand = false, live = true, frame = C.oakDark } = o;
  const { g } = begin('gearWheel', o);
  const wheel = cog(r, teeth, thick, color, { solid: o.solid, spokes: o.spokes });
  const axle = stand ? r + 0.22 : 0;
  wheel.position.y = axle;
  const parts = partsOf({ wheel: moving(g, wheel, live) });
  if (!stand) return done(g, o, { r, parts });
  const back = -thick * 1.4;
  for (const s of [-1, 1]) beam(g, [s * r * 0.7, 0, back], [0, axle + 0.05, back], 0.08, frame, { d: 0.06 });
  put(g, box(r * 1.7, 0.07, 0.3), tone(frame, 0.86), { y: 0.035, z: back + 0.08 });
  put(g, cyl(0.035, 0.035, thick * 3.4, 5), C.iron, { y: axle, z: back / 2, rx: HALF, shadow: false });
  return done(g, o, { r, solid: { hx: r, hz: 0.24 }, h: axle + r, parts });
}

// A run of pipe len along x, `h` up on its stands: flanged joints, a valve with its hand wheel, and (drop) an
// elbow down to the ground at its +x end.
export function pipeRun(o = {}) {
  const { len = 4, r = 0.09, h = 1.4, valve = true, drop = true, color = C.copper, stand = C.iron } = o;
  const { g } = begin('pipeRun', o);
  put(g, cyl(r, r, len, 7, true), color, { y: h, rz: HALF });
  const joints = Math.max(2, Math.round(len / 1.6) + 1);
  for (let i = 0; i < joints; i++) {
    const x = -len / 2 + 0.03 + (i * (len - 0.06)) / (joints - 1);
    put(g, cyl(r * 1.45, r * 1.45, 0.06, 6), tone(color, 0.8), { x, y: h, rz: HALF, shadow: false });
  }
  const stands = Math.max(2, Math.round(len / 2.2) + 1);
  for (let i = 0; i < stands; i++) {
    const x = -len / 2 + 0.3 + (i * (len - 0.6)) / (stands - 1);
    put(g, box(0.07, h - r, 0.07), stand, { x, y: (h - r) / 2 });
    put(g, box(0.2, 0.05, r * 2.6), stand, { x, y: h - r - 0.02, shadow: false }); // the saddle the pipe lies in
  }
  if (valve) {
    const x = len * 0.18;
    put(g, cyl(r * 1.3, r * 1.3, 0.2, 6), tone(color, 0.86), { x, y: h, rz: HALF });
    put(g, cyl(0.025, 0.025, 0.3, 4, true), C.iron, { x, y: h + r + 0.15, shadow: false });
    put(g, ring(0.085, 0.12, 0.03, 6), 0xa8323e, { x, y: h + r + 0.3, rx: HALF, shadow: false });
    for (const ry of [0, HALF]) put(g, box(0.2, 0.02, 0.025), 0xa8323e, { x, y: h + r + 0.3, ry, shadow: false });
  }
  if (drop) {
    const x = len / 2;
    put(g, lump(r * 1.5), tone(color, 0.9), { x, y: h }); // the elbow
    put(g, cyl(r, r, h, 7, true), color, { x, y: h / 2 });
    put(g, cyl(r * 1.5, r * 1.5, 0.06, 6), tone(color, 0.8), { x, y: 0.03, shadow: false });
  }
  return done(g, o, { solid: { hx: len / 2 + (drop ? r : 0), hz: 0.16 }, h: h + (valve ? r + 0.34 : r) });
}

// A tank: a banded drum on three legs under a domed head, a gauge glass and a tap toward +z.
// lying: on its side in two cradles, along x (a boiler), a stack rising from it.
export function tank(o = {}) {
  const { r = 0.8, h = 2, lying = false, color = C.copper, legs = C.iron } = o;
  const { g } = begin('tank', o);
  const band = o.band ?? tone(color, 0.72);
  const dome = () => new THREE.SphereGeometry(r, 10, 2, 0, TAU, 0, HALF);
  if (lying) {
    const y = r + 0.3;
    put(g, cyl(r, r, h, 10, true), color, { y, rz: HALF });
    for (const s of [-1, 1]) {
      put(g, dome(), tone(color, 0.94), { x: s * (h / 2), y, rz: -s * HALF }).scale.y = 0.35;
      put(g, cyl(r * 1.02, r * 1.02, 0.07, 10, true), band, { x: s * (h / 2 - 0.12), y, rz: HALF, shadow: false });
      put(g, box(0.16, y - r * 0.55, r * 1.5), legs, { x: s * (h / 2 - 0.45), y: (y - r * 0.55) / 2 });
    }
    put(g, cyl(r * 0.22, r * 0.26, 0.24, 7), tone(color, 0.9), { y: y + r + 0.06 });
    put(g, cyl(r * 0.09, r * 0.09, r * 1.3, 5, true), band, { x: -h * 0.26, y: y + r + r * 0.55 });
    return done(g, o, { solid: { hx: h / 2 + r * 0.35, hz: r }, h: y + r + r * 1.2 });
  }
  const foot = 0.4;
  put(g, cyl(r, r, h, 10, true), color, { y: foot + h / 2 });
  put(g, dome(), tone(color, 0.94), { y: foot + h }).scale.y = 0.45;
  put(g, cyl(r, r * 0.55, foot * 0.5, 10, true), tone(color, 0.8), { y: foot * 0.75 });
  for (const y of [foot + h * 0.18, foot + h * 0.82]) put(g, cyl(r * 1.02, r * 1.02, 0.08, 10, true), band, { y, shadow: false });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + Math.PI;
    beam(g, [Math.sin(a) * r * 1.1, 0, Math.cos(a) * r * 1.1], [Math.sin(a) * r * 0.86, foot + 0.3, Math.cos(a) * r * 0.86], 0.09, legs);
  }
  put(g, box(0.05, h * 0.5, 0.04), C.glass, { y: foot + h * 0.5, z: r + 0.02, shadow: false });
  for (const y of [foot + h * 0.25, foot + h * 0.75]) put(g, box(0.09, 0.05, 0.07), C.brass, { y, z: r + 0.02, shadow: false });
  put(g, cyl(0.035, 0.035, 0.26, 5), C.brass, { x: r * 0.5, y: foot + 0.22, z: r * 0.86 + 0.06, rx: HALF });
  put(g, cyl(r * 0.2, r * 0.24, 0.14, 7), tone(color, 0.86), { y: foot + h + r * 0.45 + 0.03 });
  return done(g, o, { solid: { r: r * 1.1 }, h: foot + h + r * 0.45 + 0.1 });
}

// An anvil on its oak block, its horn toward +x, a hammer laid on its face.
export function anvil(o = {}) {
  const { color = 0x3c3f45, block = C.oakDark, hammer = true } = o;
  const { g } = begin('anvil', o);
  put(g, cyl(0.26, 0.3, 0.5, 7), block, { y: 0.25 });
  put(g, cyl(0.31, 0.31, 0.04, 7, true), C.iron, { y: 0.4, shadow: false });
  put(g, box(0.3, 0.08, 0.2), color, { y: 0.54 });
  put(g, box(0.16, 0.14, 0.13), color, { y: 0.65 });
  put(g, box(0.46, 0.1, 0.17), tone(color, 1.25), { x: -0.03, y: 0.77 });
  put(g, cone(0.075, 0.26, 5), tone(color, 1.15), { x: 0.33, y: 0.775, rz: -HALF });
  if (hammer) {
    put(g, box(0.035, 0.03, 0.3), C.oakPale, { x: -0.1, y: 0.835, z: 0.02, ry: 0.5, shadow: false });
    put(g, box(0.13, 0.06, 0.07), C.steel, { x: -0.03, y: 0.85, z: 0.15, ry: 0.5, shadow: false });
  }
  return done(g, o, { solid: { r: 0.36 }, h: 0.82 });
}

// A spare wheel leaned back against a wall (lean, radians; its foot on z = 0, userData.reach: how far back its
// top comes), or (stand) upright on an axle trestle. live: userData.parts.wheel turns about its axle (rotation.z).
export function wheel(o = {}) {
  const { r = 0.5, spokes = 8, lean = 0.22, stand = false, color = C.oak } = o;
  const { g } = begin('wheel', o);
  const turning = new THREE.Group();
  spoked(turning, r, { spokes, color });
  if (stand) {
    const axle = r + 0.16;
    turning.position.y = axle;
    const parts = partsOf({ wheel: moving(g, turning, o.live) });
    for (const s of [-1, 1]) beam(g, [s * r * 0.55, 0, -0.16], [0, axle, -0.16], 0.06, C.oakDark);
    put(g, box(r * 1.3, 0.05, 0.05), C.oakDark, { y: axle * 0.35, z: -0.16 });
    put(g, cyl(0.03, 0.03, 0.3, 5), C.iron, { y: axle, z: -0.08, rx: HALF, shadow: false });
    return done(g, o, { solid: { hx: r, hz: 0.2 }, h: axle + r, parts });
  }
  turning.rotation.x = -lean;
  turning.position.set(0, r * Math.cos(lean), -r * Math.sin(lean));
  const parts = partsOf({ wheel: moving(g, turning, o.live) });
  return done(g, o, { solid: { hx: r, hz: 0.14 }, h: 2 * r * Math.cos(lean), reach: 2 * r * Math.sin(lean), parts });
}

// A hoist: a post on a braced sole, a jib out toward +z, a pulley wheel at its end and the rope over it — down
// to a hook and its load, and back to a cleat on the post. load: 'crate' | 'sack' | 'bucket' | 'stone' | null.
// live: userData.parts.wheel turns (rotation.z).
export function pulley(o = {}) {
  const { h = 3.2, arm = 1.3, load = 'crate', color = C.oak } = o;
  const { drop = h * 0.5 } = o;
  const { g, rng } = begin('pulley', o);
  const wood = jitter(rng, color);
  put(g, box(0.9, 0.1, 0.16), tone(wood, 0.8), { y: 0.05 });
  put(g, box(0.16, 0.1, 0.9), tone(wood, 0.8), { y: 0.05 });
  put(g, box(0.16, h, 0.16), wood, { y: h / 2 });
  for (const [x, z] of [[0.38, 0], [-0.38, 0], [0, -0.38]]) beam(g, [x, 0.08, z], [0, 0.9, 0], 0.08, tone(wood, 0.86));
  beam(g, [0, h - 0.12, -0.25], [0, h - 0.12, arm + 0.1], 0.13, wood);
  beam(g, [0, h - 1.1, 0.06], [0, h - 0.2, arm * 0.72], 0.09, tone(wood, 0.86));
  const sheave = new THREE.Group();
  sheave.position.set(0, h - 0.32, arm);
  sheave.rotation.y = HALF; // its axle across the jib
  put(sheave, cyl(0.15, 0.15, 0.05, 8), C.iron, { rx: HALF });
  put(sheave, cyl(0.045, 0.045, 0.1, 5), tone(C.iron, 1.5), { rx: HALF, shadow: false });
  const parts = partsOf({ wheel: moving(g, sheave, o.live) });
  for (const s of [-1, 1]) put(g, box(0.02, 0.26, 0.06), C.iron, { x: s * 0.045, y: h - 0.26, z: arm, shadow: false });
  const lz = arm + 0.15; // where the rope falls
  const hook = h - 0.32 - drop;
  beam(g, [0, h - 0.32, lz], [0, hook + 0.1, lz], 0.025, C.rope, { seg: 3, shadow: false });
  beam(g, [0, h - 0.32, arm - 0.15], [0, 1.0, 0.1], 0.025, C.rope, { seg: 3, shadow: false });
  put(g, box(0.05, 0.05, 0.14), C.iron, { y: 1.0, z: 0.12, shadow: false });
  put(g, hoop(0.05, 0.014, 6, 3), C.iron, { y: hook + 0.06, z: lz, shadow: false });
  if (load === 'crate') {
    put(g, box(0.5, 0.42, 0.5), jitter(rng, C.deal, 0.08), { y: hook - 0.34, z: lz });
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) beam(g, [0, hook + 0.02, lz], [sx * 0.24, hook - 0.13, lz + sz * 0.24], 0.018, C.rope, { seg: 3, shadow: false });
  } else if (load === 'sack') {
    put(g, lump(0.24), jitter(rng, C.canvas, 0.06), { y: hook - 0.28, z: lz }).scale.set(1, 1.25, 1);
    put(g, cone(0.08, 0.14, 5), tone(C.canvas, 0.9), { y: hook - 0.0, z: lz, shadow: false });
  } else if (load === 'bucket') {
    put(g, cyl(0.17, 0.13, 0.28, 7), jitter(rng, C.oakPale, 0.06), { y: hook - 0.3, z: lz });
    put(g, hoop(0.16, 0.012, 8, 3), C.iron, { y: hook - 0.16, z: lz, shadow: false });
  } else if (load === 'stone') {
    put(g, box(0.5, 0.36, 0.4), jitter(rng, C.stone, 0.05), { y: hook - 0.3, z: lz });
    for (const s of [-1, 1]) beam(g, [0, hook + 0.02, lz], [s * 0.25, hook - 0.12, lz], 0.02, C.iron, { shadow: false });
  }
  const solids = [{ x: 0, z: 0, r: 0.45 }];
  if (load && hook - 0.55 < 1.9) solids.push({ x: 0, z: lz, r: 0.34 }); // what hangs low enough to walk into
  return done(g, o, { solid: { r: 0.45 }, solids, h, reach: lz, parts });
}

// Builders' scaffolding w long (along x), h high and d deep: poles, ledgers, a deck of planks at every lift
// (userData.decks: their heights), a guard rail on the +z side, braces, a ladder up its +x end.
export function scaffold(o = {}) {
  const { w = 3, h = 4, d = 1.2, lift = 2, ladder: withLadder = true, color = C.deal } = o;
  const { g, rng } = begin('scaffold', o);
  const pole = tone(color, 0.8);
  const bays = Math.max(1, Math.round(w / 2));
  const xs = Array.from({ length: bays + 1 }, (_, i) => -w / 2 + (i * w) / bays);
  for (const x of xs) for (const z of [-d / 2, d / 2]) beam(g, [x, 0, z], [x, h + 0.95, z], 0.07, pole, { seg: 4 });
  const decks = [];
  for (let y = lift; y <= h + 0.01; y += lift) {
    decks.push(y + 0.02);
    for (const z of [-d / 2, d / 2]) beam(g, [-w / 2 - 0.15, y - 0.1, z], [w / 2 + 0.15, y - 0.1, z], 0.06, pole, { seg: 4 });
    for (const x of xs) beam(g, [x, y - 0.045, -d / 2 - 0.1], [x, y - 0.045, d / 2 + 0.1], 0.06, pole, { seg: 4, shadow: false });
    for (let i = 0; i < 3; i++) put(g, box(w + 0.1, 0.04, d / 3 - 0.03), jitter(rng, color, 0.09), { x: (rng() - 0.5) * 0.12, y, z: (i - 1) * (d / 3) });
    beam(g, [-w / 2 - 0.1, y + 0.95, d / 2], [w / 2 + 0.1, y + 0.95, d / 2], 0.05, pole, { seg: 4, shadow: false });
  }
  const first = Math.min(h, lift) - 0.15;
  beam(g, [xs[0], 0.2, d / 2], [xs[1], first, d / 2], 0.05, pole, { seg: 4, shadow: false });
  beam(g, [xs[bays], 0.2, -d / 2], [xs[bays - 1], first, -d / 2], 0.05, pole, { seg: 4, shadow: false });
  if (withLadder) {
    const top = (decks[decks.length - 1] ?? h) + 0.7;
    const foot = w / 2 + 0.75; // it stands out from the +x end and leans in
    const at = (k) => foot - 0.62 * k;
    for (const s of [-1, 1]) beam(g, [at(0), 0, s * 0.2], [at(1), top, s * 0.2], 0.045, color);
    for (let y = 0.32; y < top - 0.1; y += 0.32) beam(g, [at(y / top), y, -0.2], [at(y / top), y, 0.2], 0.03, pole, { seg: 3, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2 + 0.1, hz: d / 2 + 0.1 }, h: h + 0.95, decks });
}

// Glass, to stand on a bench or a shelf (y = 0 is what it stands on: a table's userData.top).
// kind: 'jar' (lidded) | 'flask' (cone-bodied, a narrow neck) | 'bottle' (dark glass, corked) | 'beaker' (open).
// color: what is in it · fill: how full, 0–1.
export function glassJar(o = {}) {
  const { kind = 'jar', r = 0.09, h = 0.24, fill = 0.6, color = 0x7fb86a, glass = C.glass } = o;
  const { g } = begin('glassJar', o);
  const k = Math.min(0.95, Math.max(0.08, fill));
  if (kind === 'flask') {
    const body = h * 0.62;
    const neck = r * 0.28;
    const at = (y) => r - (r - neck) * (y / body); // its radius, up the cone
    put(g, cyl(at(body * k), r, body * k, 7), color, { y: (body * k) / 2 });
    put(g, cyl(neck, at(body * k), body * (1 - k), 7, true), glass, { y: body * (1 + k) / 2, shadow: false });
    put(g, cyl(neck, neck, h - body, 6, true), glass, { y: (body + h) / 2, shadow: false });
    put(g, cyl(neck * 1.3, neck * 1.3, 0.012, 6), tone(glass, 0.9), { y: h, shadow: false });
  } else if (kind === 'bottle') {
    put(g, cyl(r * 0.8, r * 0.8, h * 0.6, 7), color, { y: h * 0.3 });
    put(g, cyl(r * 0.26, r * 0.8, h * 0.16, 7, true), tone(color, 1.1), { y: h * 0.68, shadow: false });
    put(g, cyl(r * 0.26, r * 0.26, h * 0.2, 6, true), tone(color, 1.1), { y: h * 0.86, shadow: false });
    put(g, cyl(r * 0.22, r * 0.2, 0.03, 5), 0xb89a6a, { y: h * 0.96 + 0.015, shadow: false });
  } else {
    put(g, cyl(r, r, h * k, 7), color, { y: (h * k) / 2 });
    put(g, cyl(r, r, h * (1 - k), 7, true), glass, { y: h * (1 + k) / 2, shadow: false });
    if (kind !== 'beaker') put(g, cyl(r * 1.06, r * 1.06, 0.03, 7), 0x8a6a4a, { y: h + 0.015, shadow: false });
  }
  return done(g, o, { kind, h: h + 0.03 });
}
const LAB_COLOURS = [0x7fb86a, 0xc8743a, 0x6a9ac8, 0xd8c04a, 0xa85a8a, 0x8fd0c0, 0xb83a3a, 0xe0d8c0];
// A bench's worth of glass in one prop: n jars, flasks, bottles and beakers of many colours along w (set it on a
// table: y = 0 is the table's top).
export function glassware(o = {}) {
  const { w = 1.0, n = 6 } = o;
  const { g, rng } = begin('glassware', o);
  for (let i = 0; i < n; i++) {
    const kind = pick(rng, ['jar', 'flask', 'bottle', 'beaker', 'flask']);
    const one = glassJar({ kind, r: 0.05 + rng() * 0.04, h: 0.14 + rng() * 0.16, fill: 0.3 + rng() * 0.6, color: pick(rng, LAB_COLOURS) });
    one.position.set(-w / 2 + ((i + 0.5) / n) * w + (rng() - 0.5) * 0.04, 0, (rng() - 0.5) * 0.16);
    graft(g, one);
  }
  return done(g, o, { h: 0.33 });
}

// the small table a bench instrument stands on when it is not `bare`: returns its top
function standTable(g, wood) {
  put(g, box(0.56, 0.05, 0.56), wood, { y: 0.755 });
  put(g, cyl(0.05, 0.07, 0.68, 6, true), tone(wood, 0.84), { y: 0.39 });
  put(g, cyl(0.24, 0.28, 0.05, 7), tone(wood, 0.78), { y: 0.025 });
  return 0.78;
}
const INSTRUMENTS = {
  // a surveyor's: a tripod, a brass head, a sighting tube and its upright circle, a plumb bob
  theodolite(g, c, o) {
    const top = 1.3;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU;
      beam(g, [Math.sin(a) * 0.05, top, Math.cos(a) * 0.05], [Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5], 0.05, o.wood);
    }
    put(g, cyl(0.1, 0.1, 0.05, 7), c, { y: top + 0.02 });
    put(g, box(0.12, 0.18, 0.1), tone(c, 0.9), { y: top + 0.14 });
    put(g, cyl(0.03, 0.036, 0.4, 6), c, { y: top + 0.26, rx: HALF - 0.12 });
    put(g, cyl(0.09, 0.09, 0.012, 8), tone(c, 1.1), { x: 0.07, y: top + 0.16, rz: HALF, shadow: false });
    beam(g, [0, top, 0], [0, 0.34, 0], 0.01, C.rope, { seg: 3, shadow: false });
    put(g, cone(0.035, 0.1, 5), c, { y: 0.29, rx: Math.PI, shadow: false });
    return { h: top + 0.4, r: 0.5 };
  },
  // a balance: a column, a beam, two pans on their chains
  scale(g, c, o) {
    const y = o.bare ? 0 : standTable(g, o.wood);
    put(g, box(0.34, 0.04, 0.16), o.wood === C.oakDark ? 0x3a2a20 : tone(o.wood, 0.7), { y: y + 0.02 });
    put(g, cyl(0.018, 0.026, 0.42, 6), c, { y: y + 0.25 });
    put(g, box(0.5, 0.022, 0.022), c, { y: y + 0.45 });
    put(g, gem(0.03), c, { y: y + 0.49, shadow: false });
    for (const s of [-1, 1]) {
      const x = s * 0.24;
      const low = s < 0 ? 0.03 : 0; // one pan a little heavier
      for (const sz of [-1, 1]) beam(g, [x, y + 0.45, 0], [x, y + 0.2 - low, sz * 0.07], 0.008, tone(c, 0.8), { seg: 3, shadow: false });
      put(g, cyl(0.085, 0.04, 0.03, 7), tone(c, 1.08), { x, y: y + 0.185 - low });
    }
    return { h: y + 0.52, r: 0.3 };
  },
  // a flask held over a burner by an iron stand, its neck led down to a receiver
  retort(g, c, o, lit, glows) {
    const y = o.bare ? 0 : standTable(g, o.wood);
    put(g, box(0.22, 0.02, 0.16), C.iron, { x: -0.1, y: y + 0.01 });
    put(g, cyl(0.01, 0.01, 0.46, 4), C.iron, { x: -0.18, y: y + 0.23 });
    put(g, box(0.14, 0.014, 0.02), C.iron, { x: -0.12, y: y + 0.3, shadow: false });
    put(g, lump(0.07), o.liquid, { x: -0.06, y: y + 0.24 });
    beam(g, [-0.04, y + 0.3, 0], [0.16, y + 0.16, 0], 0.028, C.glass, { seg: 4, shadow: false });
    put(g, cyl(0.045, 0.045, 0.1, 6), tone(o.liquid, 1.2), { x: 0.17, y: y + 0.05 });
    put(g, cyl(0.045, 0.045, 0.07, 6, true), C.glass, { x: 0.17, y: y + 0.135, shadow: false });
    put(g, cyl(0.026, 0.034, 0.08, 6), c, { x: -0.06, y: y + 0.04 });
    flame(g, cone(0.022, 0.07, 4), 0x8ac8ff, { x: -0.06, y: y + 0.12, glow: o.glow });
    halo(g, lit, glows, 0x8ac8ff, 0.5, { x: -0.06, y: y + 0.12, opacity: 0.4, glow: o.glow });
    return { h: y + 0.48, r: 0.3 };
  },
  microscope(g, c, o) {
    const y = o.bare ? 0 : standTable(g, o.wood);
    put(g, box(0.14, 0.03, 0.18), C.iron, { y: y + 0.015 });
    beam(g, [0, y + 0.03, -0.06], [0, y + 0.3, -0.02], 0.03, c);
    put(g, box(0.11, 0.012, 0.11), C.iron, { y: y + 0.13, z: 0.03 });
    put(g, cyl(0.022, 0.026, 0.2, 6), c, { y: y + 0.28, z: 0.035, rx: -0.2 });
    put(g, cyl(0.03, 0.03, 0.03, 6), tone(c, 0.8), { y: y + 0.385, z: 0.014, rx: -0.2, shadow: false });
    put(g, cyl(0.03, 0.03, 0.008, 6), 0xdfeff0, { y: y + 0.07, z: 0.03, rx: 0.5, shadow: false });
    return { h: y + 0.41, r: 0.3 };
  },
  // the rings of the heavens about a little earth, on a turned stand
  armillary(g, c, o) {
    const y = o.bare ? 0.08 : 1.0;
    if (o.bare) put(g, cyl(0.1, 0.13, 0.08, 7), o.wood, { y: 0.04 });
    else {
      put(g, cyl(0.2, 0.26, 0.07, 7), o.wood, { y: 0.035 });
      put(g, cyl(0.035, 0.06, 0.93, 6, true), tone(o.wood, 0.86), { y: 0.5 });
    }
    const r = 0.3;
    const cy = y + r + 0.04;
    put(g, hoop(r, 0.014, 10, 3), c, { y: cy });
    put(g, hoop(r, 0.014, 10, 3), tone(c, 0.9), { y: cy, ry: HALF });
    put(g, hoop(r * 0.96, 0.02, 10, 3), tone(c, 1.1), { y: cy, rx: HALF, rz: 0 });
    put(g, hoop(r * 0.8, 0.012, 10, 3), tone(c, 0.82), { y: cy, rx: HALF - 0.41, shadow: false });
    beam(g, [-Math.sin(0.41) * r * 1.1, cy - Math.cos(0.41) * r * 1.1, 0], [Math.sin(0.41) * r * 1.1, cy + Math.cos(0.41) * r * 1.1, 0], 0.012, C.iron, { seg: 3, shadow: false });
    put(g, lump(0.055), 0x4a86a8, { y: cy, shadow: false });
    return { h: cy + r + 0.05, r: 0.34 };
  },
  // a builder's level: an A of deal, a plumb line from its head, a mark on the bar where it should hang
  level(g, c, o) {
    const top = 1.25;
    for (const s of [-1, 1]) beam(g, [s * 0.5, 0, 0], [0, top, 0], 0.06, C.deal, { d: 0.035 });
    put(g, box(0.62, 0.05, 0.03), C.deal, { y: top * 0.42, z: 0.02 });
    beam(g, [0, top - 0.03, 0.03], [0, top * 0.34, 0.03], 0.008, C.rope, { seg: 3, shadow: false });
    put(g, cone(0.03, 0.09, 5), c, { y: top * 0.3, z: 0.03, rx: Math.PI, shadow: false });
    put(g, box(0.012, 0.07, 0.008), 0x5a2a20, { y: top * 0.42, z: 0.04, shadow: false });
    return { h: top, r: 0.5 };
  },
};
export const INSTRUMENT_KINDS = Object.keys(INSTRUMENTS);

// An instrument. kind: 'theodolite' | 'scale' | 'retort' | 'microscope' | 'armillary' | 'level'.
// The small ones (scale, retort, microscope) stand on a table of their own; bare: the instrument alone, to set
// on a bench (y = 0 is then the bench's top). The retort's burner glows (glow: false — no).
export function instrumentStand(o = {}) {
  const { kind = 'theodolite', color = C.brass, wood = C.oakDark, liquid = 0x7fb86a, bare = false, glow = true } = o;
  const { g } = begin('instrumentStand', o);
  const lit = [];
  const glows = [];
  const made = (INSTRUMENTS[kind] ?? INSTRUMENTS.theodolite)(g, color, { wood, liquid, bare, glow }, lit, glows);
  const data = { kind, h: made.h };
  if (!bare) data.solid = { r: made.r };
  if (glows.length) Object.assign(data, { lit, glows });
  return done(g, o, data);
}

// a ball's faces sorted into two geometries: those whose middle `test` takes, and the rest
function splitFaces(geo, test) {
  const src = (geo.index ? geo.toNonIndexed() : geo).attributes.position;
  const yes = [];
  const no = [];
  for (let i = 0; i < src.count; i += 3) {
    const mid = [0, 1, 2].map((axis) => (src.getComponent(i, axis) + src.getComponent(i + 1, axis) + src.getComponent(i + 2, axis)) / 3);
    const into = test(mid[0], mid[1], mid[2]) ? yes : no;
    for (let k = 0; k < 3; k++) into.push(src.getX(i + k), src.getY(i + k), src.getZ(i + k));
  }
  const make = (list) => {
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(list, 3));
    out.computeVertexNormals();
    return out;
  };
  return [make(yes), make(no)];
}
// the world as a ball about the origin: sea, and lands about a handful of middles strewn over it
function worldBall(g, rng, r, sea, land, detail = 1) {
  const lands = Array.from({ length: 6 }, () => {
    const up = Math.asin(rng() * 1.6 - 0.8);
    const yaw = rng() * TAU;
    return { x: Math.cos(up) * Math.sin(yaw), y: Math.sin(up), z: Math.cos(up) * Math.cos(yaw), reach: Math.cos(0.32 + rng() * 0.3) };
  });
  const [dry, wet] = splitFaces(lump(r, detail), (x, y, z) => lands.some((c) => (x * c.x + y * c.y + z * c.z) / Math.hypot(x, y, z) > c.reach));
  if (wet.attributes.position.count) put(g, wet, sea);
  if (dry.attributes.position.count) put(g, dry, land);
}

// A globe in its floor stand: sea and lands, a brass meridian, tilted on its axis. stand: false — a table
// globe on a small foot. live: userData.parts.globe turns about that axis (rotation.y).
export function globe(o = {}) {
  const { r = 0.3, stand = true, color = 0x4a86a8, land = 0x8a9a54, wood = C.oakDark, metal = C.brass } = o;
  const { g, rng } = begin('globe', o);
  const cy = stand ? (o.h ?? 1.05) : r + 0.1;
  const tilt = 0.41;
  const world = new THREE.Group();
  world.position.y = cy;
  world.rotation.order = 'ZYX'; // turned about its own axis first, and then tilted
  world.rotation.z = tilt;
  worldBall(world, rng, r, color, land);
  const parts = partsOf({ globe: moving(g, world, o.live) });
  put(g, hoop(r + 0.03, 0.013, 12, 3), metal, { y: cy, ry: HALF, rx: 0, shadow: false });
  beam(g, [-Math.sin(tilt) * (r + 0.05), cy + Math.cos(tilt) * (r + 0.05), 0], [Math.sin(tilt) * (r + 0.05), cy - Math.cos(tilt) * (r + 0.05), 0], 0.014, metal, { seg: 3, shadow: false });
  if (stand) {
    put(g, cyl(0.03, 0.045, cy - r - 0.12, 6, true), wood, { y: (cy - r - 0.12) / 2 + 0.06 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU;
      beam(g, [0, 0.3, 0], [Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3], 0.045, tone(wood, 0.86));
    }
    put(g, cyl(0.07, 0.04, 0.08, 6), tone(wood, 1.1), { y: cy - r - 0.07 });
    return done(g, o, { solid: { r: r + 0.06 }, h: cy + r + 0.04, parts });
  }
  put(g, cyl(0.1, 0.13, 0.05, 7), wood, { y: 0.025 });
  put(g, cyl(0.02, 0.03, 0.08, 5), metal, { y: 0.08, shadow: false });
  return done(g, o, { h: cy + r + 0.04, parts });
}

// A telescope on a tripod, its tube raised `tilt` (radians) and looking along +z.
// live: userData.parts.tube tips about its trunnion (rotation.x: more negative looks higher).
export function telescope(o = {}) {
  const { len = 1.5, r = 0.08, h = 1.45, tilt = 0.55, color = C.brass, wood = C.oakDark } = o;
  const { g } = begin('telescope', o);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + Math.PI; // one leg straight back, two forward and out
    beam(g, [Math.sin(a) * 0.05, h - 0.08, Math.cos(a) * 0.05], [Math.sin(a) * 0.55, 0, Math.cos(a) * 0.55], 0.05, wood);
  }
  put(g, cyl(0.07, 0.09, 0.1, 6), C.iron, { y: h - 0.05 });
  for (const s of [-1, 1]) put(g, box(0.02, 0.22, 0.08), color, { x: s * (r + 0.02), y: h + 0.07 });
  const tube = new THREE.Group();
  tube.position.set(0, h + 0.13, 0);
  tube.rotation.x = -tilt;
  put(tube, cyl(r, r, len * 0.6, 8), color, { z: len * 0.25, rx: HALF });
  put(tube, cyl(r * 1.12, r * 1.12, 0.05, 8), tone(color, 0.8), { z: len * 0.55, rx: HALF, shadow: false });
  put(tube, cyl(r * 0.72, r * 0.72, len * 0.4, 7), tone(color, 1.12), { z: -len * 0.25, rx: HALF });
  put(tube, cyl(r * 0.45, r * 0.6, 0.1, 6), C.iron, { z: -len * 0.45 - 0.05, rx: HALF, shadow: false });
  put(tube, cyl(r * 0.28, r * 0.28, len * 0.3, 5), tone(color, 0.86), { y: r + 0.05, z: len * 0.1, rx: HALF, shadow: false });
  const parts = partsOf({ tube: moving(g, tube, o.live) });
  return done(g, o, { solid: { r: 0.5 }, h: h + 0.13 + len * 0.58 * Math.sin(tilt) + r, parts });
}

// A slate on an easel (it reads from +z), a ledge for the chalk. marks: lines of chalk and a figure already on
// it; false — a clean slate. userData.board says where its face is, to lay writing on: { y, z, w, h, tilt }.
export function chalkEasel(o = {}) {
  const { w = 1.3, h = 1.9, marks = true, color = C.oak, slate = C.slate } = o;
  const { g, rng } = begin('chalkEasel', o);
  const run = 0.3; // how far the front legs' feet stand out before their heads
  const tilt = Math.atan2(run, h);
  const bh = w * 0.72;
  const by = h - 0.14 - bh / 2;
  const zc = run * (1 - by / h) + 0.045;
  for (const s of [-1, 1]) beam(g, [s * w * 0.42, 0, run], [s * w * 0.3, h, 0], 0.055, tone(color, 0.86));
  beam(g, [0, h - 0.08, -0.02], [0, 0, -0.6], 0.05, tone(color, 0.8));
  const face = new THREE.Group();
  face.position.set(0, by, zc);
  face.rotation.x = -tilt;
  put(face, box(w, bh, 0.035), jitter(rng, color, 0.05), {});
  put(face, box(w - 0.1, bh - 0.1, 0.012), slate, { z: 0.02, shadow: false });
  put(face, box(w * 0.9, 0.035, 0.09), tone(color, 0.8), { y: -bh / 2 - 0.02, z: 0.05 });
  put(face, box(0.07, 0.016, 0.016), 0xf0ece0, { x: w * 0.2, y: -bh / 2 + 0.006, z: 0.07, ry: 0.3, shadow: false });
  if (marks) {
    const chalk = 0xdcd8cc;
    for (let row = 0; row < 4; row++) {
      let x = -w / 2 + 0.14;
      const y = bh / 2 - 0.16 - row * 0.12;
      const far = row === 3 ? -0.05 : w * 0.08; // the lines stop short of the figure
      while (x < far) {
        const word = 0.07 + rng() * 0.14;
        if (x + word > far + 0.08) break;
        put(face, box(word, 0.022, 0.004), chalk, { x: x + word / 2, y, z: 0.028, shadow: false });
        x += word + 0.045;
      }
    }
    // a figure: a triangle and the ring about it
    const fx = w * 0.27;
    const fy = 0.02;
    const pts = [[-0.14, -0.1], [0.14, -0.1], [0.02, 0.14]];
    for (let i = 0; i < 3; i++) {
      const [ax, ay] = pts[i];
      const [bx, by2] = pts[(i + 1) % 3];
      beam(face, [fx + ax, fy + ay, 0.028], [fx + bx, fy + by2, 0.028], 0.014, chalk, { d: 0.004, shadow: false });
    }
    put(face, ring(0.165, 0.178, 0.004, 10), tone(chalk, 0.9), { x: fx + 0.007, y: fy - 0.02, z: 0.028, shadow: false });
  }
  graft(g, face);
  return done(g, o, { solid: { hx: w / 2, hz: 0.38 }, h, board: { y: by, z: zc + 0.03, w: w - 0.1, h: bh - 0.1, tilt } });
}

// ======================================================================================================
// MORE — things the nine peaks will want more than once
// ======================================================================================================

// A column: a base, a shaft that tapers, a capital. broken: a stump, its fallen drum lying by it.
export function column(o = {}) {
  const { h = 4, r = 0.3, broken = false, color = C.stone } = o;
  const { g, rng } = begin('column', o);
  const stone = jitter(rng, color, 0.03);
  put(g, box(r * 2.7, 0.16, r * 2.7), tone(color, 0.9), { y: 0.08 });
  put(g, cyl(r * 1.15, r * 1.25, 0.14, 8), tone(color, 0.96), { y: 0.23 });
  if (broken) {
    const stump = h * 0.34;
    put(g, cyl(r * 0.94, r, stump, 8), stone, { y: 0.3 + stump / 2 });
    put(g, roughen(cone(r * 0.94, r * 0.5, 6), r * 0.12, 4), tone(stone, 0.92), { y: 0.3 + stump + r * 0.2 });
    put(g, cyl(r * 0.9, r * 0.92, r * 1.8, 8), tone(stone, 0.95), { x: r * 3.2, y: r * 0.9, z: r * 0.8, rx: HALF, ry: 0.5 });
    return done(g, o, { solid: { r: r * 1.3 }, solids: [{ x: 0, z: 0, r: r * 1.3 }, { x: r * 3.2, z: r * 0.8, r: r * 1.1 }], h: 0.3 + stump + r * 0.45 });
  }
  const shaft = h - 0.3 - 0.34;
  put(g, cyl(r * 0.84, r, shaft, 8, true), stone, { y: 0.3 + shaft / 2 });
  put(g, cyl(r * 1.05, r * 0.84, 0.12, 8), tone(color, 1.04), { y: h - 0.28 });
  put(g, cyl(r * 1.3, r * 1.05, 0.1, 8), tone(color, 1.06), { y: h - 0.17 });
  put(g, box(r * 2.7, 0.12, r * 2.7), tone(color, 1.02), { y: h - 0.06 });
  return done(g, o, { solid: { r: r * 1.3 }, h });
}

// A parasol over a pole: gores of the two colours, seen from above and from beneath. table: a round table
// beneath it and its stools (userData.seats).
export function parasol(o = {}) {
  const { r = 1.3, h = 2.3, gores = 8, table: withTable = false, color = C.oakPale } = o;
  const { g } = begin('parasol', o);
  const [a] = hues(o);
  const b = o.second ?? 0xf0e6d2;
  put(g, cyl(0.03, 0.04, h + 0.12, 5, true), color, { y: (h + 0.12) / 2 });
  put(g, cyl(0.2, 0.24, 0.1, 7), tone(color, 0.7), { y: 0.05 });
  put(g, gem(0.06), C.brass, { y: h + 0.16, shadow: false });
  const rim = (i) => [Math.sin((i / gores) * TAU) * r, h - r * 0.3, Math.cos((i / gores) * TAU) * r];
  const top = [0, h + 0.1, 0];
  for (const [hue, odd] of [[a, 0], [b, 1]]) {
    const over = [];
    const under = [];
    for (let i = odd; i < gores; i += 2) {
      over.push([top, rim(i), rim(i + 1)]);
      under.push([top, rim(i + 1), rim(i)]);
    }
    put(g, tris(over), hue);
    put(g, tris(under), tone(hue, 0.72), { shadow: false });
  }
  for (let i = 0; i < gores; i++) {
    const p = rim(i);
    beam(g, [0, h - r * 0.42, 0], [p[0] * 0.98, p[1] - 0.02, p[2] * 0.98], 0.016, tone(color, 0.8), { seg: 3, shadow: false }); // the ribs
  }
  const seats = [];
  if (withTable) {
    put(g, cyl(0.5, 0.5, 0.05, 9), color, { y: 0.72 });
    for (let i = 0; i < 3; i++) {
      const at = (i / 3) * TAU + 0.5;
      const x = Math.sin(at) * 0.85;
      const z = Math.cos(at) * 0.85;
      put(g, cyl(0.16, 0.16, 0.04, 7), color, { x, y: 0.28, z });
      put(g, cyl(0.03, 0.05, 0.26, 5, true), tone(color, 0.8), { x, y: 0.13, z });
      seats.push({ x, z });
    }
  }
  return done(g, o, { solid: { r: withTable ? 0.55 : 0.22 }, h: h + 0.2, seat: withTable ? 0.3 : undefined, seats });
}

// A rug on the floor: a field of the first colour, a border and a lozenge of the second, fringed ends.
export function rug(o = {}) {
  const { w = 2.2, d = 1.4, round = false } = o;
  const { g } = begin('rug', o);
  const [a, b] = Array.isArray(o.colors) ? o.colors : o.colors ? [o.colors.primary, o.colors.accent] : [0x8a2f36, 0xd7b06a];
  if (round) {
    put(g, cyl(w / 2, w / 2, 0.016, 12), b, { y: 0.008, shadow: false });
    put(g, cyl(w / 2 - 0.12, w / 2 - 0.12, 0.02, 12), a, { y: 0.01, shadow: false });
    put(g, cyl(w * 0.2, w * 0.2, 0.024, 8), b, { y: 0.012, shadow: false });
    return done(g, o, { h: 0.03 });
  }
  put(g, box(w, 0.016, d), b, { y: 0.008, shadow: false });
  put(g, box(w - 0.2, 0.02, d - 0.2), a, { y: 0.01, shadow: false });
  put(g, box(d * 0.42, 0.024, d * 0.42), b, { y: 0.012, ry: Math.PI / 4, shadow: false });
  put(g, box(d * 0.22, 0.028, d * 0.22), tone(a, 0.8), { y: 0.014, ry: Math.PI / 4, shadow: false });
  for (const s of [-1, 1]) put(g, box(0.06, 0.008, d * 0.96), tone(b, 1.15), { x: s * (w / 2 + 0.03), y: 0.004, shadow: false });
  return done(g, o, { h: 0.03 });
}

// A pile of books, askew (to stand on a floor or a table).
export function bookPile(o = {}) {
  const { n = 5 } = o;
  const { g, rng } = begin('bookPile', o);
  let y = 0;
  for (let i = 0; i < n; i++) {
    const thick = 0.04 + rng() * 0.035;
    const w = 0.22 + rng() * 0.08;
    const ry = (rng() - 0.5) * 0.7;
    put(g, box(w, thick, w * 0.75), pick(rng, BOOK_COLOURS), { y: y + thick / 2, ry, shadow: i === n - 1 });
    put(g, box(w - 0.02, thick * 0.7, 0.01), C.parchment, { x: Math.sin(ry) * w * 0.37, y: y + thick / 2, z: Math.cos(ry) * w * 0.37, ry, shadow: false });
    y += thick;
  }
  return done(g, o, { h: y });
}

// A winners' podium: three steps (userData.tops: where each stands — first in the middle), fronted in the colours.
export function podium(o = {}) {
  const { w = 0.9, color = 0xe8e2d0 } = o;
  const { g } = begin('podium', o);
  const [a, b] = hues(o);
  const tops = [];
  for (const [x, tall, hue] of [[0, 0.6, b], [-w, 0.42, a], [w, 0.28, a]]) {
    put(g, box(w, tall, w * 0.9), color, { x, y: tall / 2 });
    put(g, box(w * 0.6, tall * 0.5, 0.02), hue, { x, y: tall * 0.55, z: w * 0.45 + 0.01, shadow: false });
    tops.push({ x, y: tall, z: 0 });
  }
  return done(g, o, { solid: { hx: w * 1.5, hz: w * 0.45 }, h: 0.6, tops });
}

// Weights: kind 'barbell' (a bar loaded with plates in a rack) | 'rack' (a row of dumb-bells on a stand) |
// 'stones' (lifting stones, small to great).
export function weights(o = {}) {
  const { kind = 'barbell', color = C.iron } = o;
  const { g } = begin('weights', o);
  const [a] = hues(o);
  if (kind === 'stones') {
    [0.16, 0.22, 0.28, 0.35].forEach((r, i) => put(g, roughen(lump(r, 1), r * 0.08, i + 3), tone(C.rock, 0.9 + i * 0.05), { x: -0.75 + i * 0.5 + r * 0.3, y: r * 0.92 }));
    return done(g, o, { kind, solid: { hx: 1.05, hz: 0.38 }, h: 0.7 });
  }
  if (kind === 'rack') {
    for (const s of [-1, 1]) {
      beam(g, [s * 0.7, 0, 0.22], [s * 0.7, 0.9, -0.12], 0.05, color);
      put(g, box(0.06, 0.04, 0.5), color, { x: s * 0.7, y: 0.02, z: 0.05 });
    }
    for (const [y, z] of [[0.42, 0.06], [0.8, -0.08]]) {
      put(g, box(1.46, 0.03, 0.2), tone(color, 1.3), { y, z, rx: 0.3 });
      for (let i = 0; i < 4; i++) {
        const x = -0.52 + i * 0.35;
        const big = 0.05 + (y > 0.5 ? i : 3 - i) * 0.012;
        put(g, cyl(0.014, 0.014, 0.2, 4), C.steel, { x, y: y + 0.07, z, rx: HALF, shadow: false });
        for (const sz of [-1, 1]) put(g, cyl(big, big, 0.06, 6), i % 2 ? a : tone(color, 1.2), { x, y: y + 0.07, z: z + sz * 0.09, rx: HALF, shadow: false });
      }
    }
    return done(g, o, { kind, solid: { hx: 0.78, hz: 0.3 }, h: 0.95 });
  }
  for (const s of [-1, 1]) {
    put(g, box(0.07, 1.1, 0.07), color, { x: s * 0.55, y: 0.55 });
    put(g, box(0.07, 0.05, 0.6), color, { x: s * 0.55, y: 0.025 });
    put(g, box(0.05, 0.08, 0.14), tone(color, 1.3), { x: s * 0.55, y: 1.06, z: 0.07 });
  }
  put(g, cyl(0.02, 0.02, 2.0, 5), C.steel, { y: 1.12, z: 0.09, rz: HALF });
  for (const s of [-1, 1]) {
    put(g, cyl(0.24, 0.24, 0.05, 9), a, { x: s * 0.76, y: 1.12, z: 0.09, rz: HALF });
    put(g, cyl(0.19, 0.19, 0.045, 9), tone(color, 1.3), { x: s * 0.82, y: 1.12, z: 0.09, rz: HALF });
    put(g, cyl(0.035, 0.035, 0.07, 5), C.steel, { x: s * 0.88, y: 1.12, z: 0.09, rz: HALF, shadow: false });
  }
  return done(g, o, { kind, solid: { hx: 1.0, hz: 0.32 }, h: 1.4 });
}

// a net's mesh between two heights along x: tapes top and bottom and a lattice of cord
function netting(g, len, y0, y1, color, z = 0) {
  const rows = Math.max(2, Math.round((y1 - y0) / 0.24));
  for (let i = 1; i < rows; i++) put(g, box(len, 0.012, 0.008), color, { y: y0 + ((y1 - y0) * i) / rows, z, shadow: false });
  const cols = Math.round(len / 0.5);
  for (let i = 1; i < cols; i++) put(g, box(0.012, y1 - y0, 0.008), color, { x: -len / 2 + (len * i) / cols, y: (y0 + y1) / 2, z, shadow: false });
}
// A net across a court, len along x: two posts, a white tape, the mesh. h: its top (1.0 a tennis net's, 2.4 a
// volley net's — that one hangs high, its foot clear of the ground).
export function net(o = {}) {
  const { len = 8, h = 1.0, color = 0x2a2a2a, post = C.oakDark } = o;
  const { g } = begin('net', o);
  const foot = h > 1.6 ? h - 1.0 : 0.04;
  for (const s of [-1, 1]) {
    put(g, cyl(0.045, 0.055, h + 0.1, 6), post, { x: s * (len / 2 + 0.06), y: (h + 0.1) / 2 });
    put(g, gem(0.05), C.brass, { x: s * (len / 2 + 0.06), y: h + 0.13, shadow: false });
  }
  put(g, box(len, 0.06, 0.02), 0xf2efe6, { y: h - 0.03 });
  put(g, box(len, 0.025, 0.012), color, { y: foot, shadow: false });
  netting(g, len, foot, h - 0.06, color);
  return done(g, o, { solid: { hx: len / 2 + 0.12, hz: 0.08 }, h: h + 0.15 });
}

// An archer's target: a round straw butt faced in rings, on a three-legged stand, leaned back.
export function target(o = {}) {
  const { r = 0.6, h = 1.25, color = C.oak } = o;
  const { g } = begin('target', o);
  const lean = 0.2;
  const face = new THREE.Group();
  face.position.set(0, h, 0);
  face.rotation.x = -lean;
  put(face, cyl(r, r, 0.14, 12), C.straw, { rx: HALF });
  [[1, 0xf2efe6], [0.8, 0x2a2a2a], [0.6, 0x3a78c0], [0.4, 0xc23a32], [0.2, 0xe8c040]].forEach(([k, hue], i) => {
    put(face, cyl(r * k, r * k, 0.01, 12), hue, { z: 0.071 + i * 0.004, rx: HALF, shadow: false });
  });
  graft(g, face);
  for (const s of [-1, 1]) beam(g, [s * r * 0.9, 0, 0.3], [s * r * 0.3, h + r * 0.6, -0.12], 0.05, color);
  beam(g, [0, h + r * 0.5, -0.14], [0, 0, -0.75], 0.05, tone(color, 0.86));
  return done(g, o, { solid: { hx: r, hz: 0.4 }, h: h + r });
}

// A goal: two posts and a bar, a net hung behind (it opens toward +z).
export function goal(o = {}) {
  const { w = 3.6, h = 2.2, d = 1.1, color = 0xf2efe6 } = o;
  const { g } = begin('goal', o);
  for (const s of [-1, 1]) {
    put(g, cyl(0.05, 0.05, h, 6), color, { x: s * (w / 2), y: h / 2 });
    beam(g, [s * (w / 2), h, 0], [s * (w / 2), 0, -d], 0.03, tone(color, 0.8), { seg: 4, shadow: false });
  }
  put(g, cyl(0.05, 0.05, w + 0.1, 6), color, { y: h, rz: HALF });
  put(g, box(w, 0.03, 0.03), tone(color, 0.8), { y: 0.015, z: -d, shadow: false });
  const back = new THREE.Group();
  back.position.set(0, 0, -d);
  back.rotation.x = Math.atan2(d, h); // from the ground bar up to the crossbar
  netting(back, w, 0, Math.hypot(d, h), 0x9a9a92);
  graft(g, back);
  const solids = [-1, 1].map((s) => ({ x: s * (w / 2), z: 0, r: 0.1 }));
  return done(g, o, { solids, h: h + 0.05, opening: { w, h } });
}

// A haystack about its pole, thatched to a point and roped down.
export function haystack(o = {}) {
  const { r = 1.3, h = 2.6, color = C.straw } = o;
  const { g, rng } = begin('haystack', o);
  const seed = Math.floor(rng() * 999);
  put(g, roughen(cyl(r * 0.96, r * 0.86, h * 0.5, 9), r * 0.07, seed), tone(color, 0.9), { y: h * 0.25 });
  put(g, roughen(cone(r * 1.08, h * 0.56, 9), r * 0.08, seed + 1), color, { y: h * 0.5 + h * 0.26 });
  put(g, cyl(0.025, 0.035, 0.5, 4), C.oakDark, { y: h + 0.1, shadow: false });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.4;
    beam(g, [0, h * 0.98, 0], [Math.sin(a) * r * 1.02, h * 0.5, Math.cos(a) * r * 1.02], 0.025, C.rope, { seg: 3, shadow: false });
    put(g, lump(0.09), C.rock, { x: Math.sin(a) * r * 1.02, y: h * 0.44, z: Math.cos(a) * r * 1.02, shadow: false }); // the weights on the ropes
  }
  return done(g, o, { solid: { r: r * 0.95 }, h: h + 0.3 });
}

// A trough of stone (or wood: wood: true) along x, water in it.
export function trough(o = {}) {
  const { len = 1.8, w = 0.6, h = 0.5, wood = false, water = C.water } = o;
  const color = o.color ?? (wood ? C.oak : C.stone);
  const { g, rng } = begin('trough', o);
  const hue = jitter(rng, color, 0.04);
  const t = 0.08;
  for (const s of [-1, 1]) {
    put(g, box(len, h, t), hue, { y: h / 2 + 0.06, z: s * (w / 2 - t / 2) });
    put(g, box(t, h, w - t * 2), tone(hue, 0.94), { x: s * (len / 2 - t / 2), y: h / 2 + 0.06 });
    put(g, box(0.22, 0.12, w + 0.06), tone(color, 0.8), { x: s * (len / 2 - 0.3), y: 0.06 });
  }
  put(g, box(len - t, 0.04, w - t), tone(hue, 0.8), { y: 0.1 });
  if (water !== null) put(g, box(len - t * 2, 0.02, w - t * 2), water, { y: h - 0.04, shadow: false });
  return done(g, o, { solid: { hx: len / 2, hz: w / 2 }, h: h + 0.06 });
}

// A scarecrow: a post and a crossbar in an old coat, a sack for a head under a straw hat.
export function scarecrow(o = {}) {
  const { h = 2.0, color = 0x6a5a48 } = o;
  const { g, rng } = begin('scarecrow', o);
  put(g, cyl(0.035, 0.05, h, 5), C.oakDark, { y: h / 2 });
  beam(g, [-0.72, h * 0.74, 0], [0.72, h * 0.72, 0], 0.045, C.oakDark, { seg: 5, open: false });
  const coat = jitter(rng, color, 0.08);
  put(g, cyl(0.2, 0.3, 0.75, 6, true), coat, { y: h * 0.74 - 0.36 }).scale.z = 0.6;
  for (const s of [-1, 1]) {
    put(g, cyl(0.1, 0.085, 0.55, 5, true), tone(coat, 0.92), { x: s * 0.42, y: h * 0.73, rz: HALF });
    for (let i = 0; i < 3; i++) put(g, blade(0.16, 0.035, [s * 0.7, h * 0.73, 0], s * HALF + (i - 1) * 0.5, -0.3 + (i - 1) * 0.3), C.straw, { shadow: false });
  }
  put(g, lump(0.15), 0xcfc0a0, { y: h * 0.74 + 0.2 }).scale.y = 1.12;
  put(g, cyl(0.32, 0.32, 0.02, 8), C.straw, { y: h * 0.74 + 0.31, rz: 0.12 });
  put(g, cone(0.17, 0.22, 7), tone(C.straw, 0.92), { y: h * 0.74 + 0.42, rz: 0.12 });
  for (let i = 0; i < 4; i++) put(g, blade(0.2, 0.04, [0, h * 0.74 - 0.72, 0], i * HALF + 0.4, -1.1), C.straw, { shadow: false });
  return done(g, o, { solid: { r: 0.2 }, h: h * 0.74 + 0.55 });
}

// Bee skeps: n domes of coiled straw in a row on a plank bench.
export function skep(o = {}) {
  const { n = 3, color = C.straw } = o;
  const { g, rng } = begin('skep', o);
  const len = n * 0.62 + 0.2;
  put(g, box(len, 0.06, 0.6), C.oak, { y: 0.42 });
  for (const s of [-1, 1]) put(g, box(0.08, 0.4, 0.5), C.oakDark, { x: s * (len / 2 - 0.2), y: 0.2 });
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 0.62;
    const hue = jitter(rng, color, 0.07);
    [[0.24, 0.22, 0.14], [0.22, 0.17, 0.13], [0.17, 0.08, 0.11]].forEach(([rb, rt, tall], k) => {
      put(g, cyl(rt, rb, tall, 8), tone(hue, 1 - k * 0.05), { x, y: 0.45 + [0.07, 0.205, 0.325][k] });
    });
    put(g, box(0.07, 0.035, 0.02), 0x2a2018, { x, y: 0.47, z: 0.235, shadow: false }); // the way in
  }
  return done(g, o, { solid: { hx: len / 2, hz: 0.3 }, h: 0.85 });
}

// A stack of bricks (or cut stone): courses laid crosswise, a few loose on top.
export function brickStack(o = {}) {
  const { w = 1.0, d = 0.7, h = 0.7, color = 0xb5563a } = o;
  const { g, rng } = begin('brickStack', o);
  const course = 0.1;
  const n = Math.max(1, Math.round(h / course));
  for (let i = 0; i < n; i++) {
    const cross = i % 2 === 1;
    for (const s of [-1, 1]) {
      const hue = jitter(rng, color, 0.1);
      if (cross) put(g, box(w / 2 - 0.02, course - 0.012, d), hue, { x: s * (w / 4), y: i * course + course / 2 });
      else put(g, box(w, course - 0.012, d / 2 - 0.02), hue, { y: i * course + course / 2, z: s * (d / 4) });
    }
  }
  for (let i = 0; i < 3; i++) put(g, box(0.24, 0.08, 0.11), jitter(rng, color, 0.12), { x: (rng() - 0.5) * w * 0.6, y: n * course + 0.04, z: (rng() - 0.5) * d * 0.5, ry: rng() * 3, shadow: false });
  return done(g, o, { solid: { hx: w / 2, hz: d / 2 }, h: n * course + 0.08 });
}

// A stack of timber len along x: squared baulks on bearers (round: logs, in a heap).
export function timberStack(o = {}) {
  const { len = 3, n = 3, rows = 2, round = false, color = C.deal } = o;
  const { g, rng } = begin('timberStack', o);
  const t = round ? 0.3 : 0.22;
  for (const s of [-1, 1]) put(g, box(0.14, 0.1, n * t + 0.2), C.oakDark, { x: s * len * 0.3, y: 0.05 });
  let top = 0.1;
  for (let row = 0; row < rows; row++) {
    const across = round ? n - row : n;
    if (across < 1) break;
    for (let i = 0; i < across; i++) {
      const z = (i - (across - 1) / 2) * t;
      const y = 0.1 + row * (round ? t * 0.87 : t) + t / 2;
      const long = len * (0.92 + rng() * 0.08);
      const x = (rng() - 0.5) * 0.12;
      if (round) {
        put(g, cyl(t * 0.47, t * 0.47, long, 6), jitter(rng, C.oak, 0.1), { x, y, z, rz: HALF });
        for (const s of [-1, 1]) put(g, cyl(t * 0.36, t * 0.36, 0.01, 6), C.deal, { x: x + s * (long / 2 + 0.004), y, z, rz: HALF, shadow: false });
      } else {
        put(g, box(long, t - 0.02, t - 0.02), jitter(rng, color, 0.1), { x, y, z });
      }
      top = y + t / 2;
    }
  }
  return done(g, o, { solid: { hx: len / 2, hz: (n * t) / 2 + 0.05 }, h: top });
}

// A sawhorse: a bar on four splayed legs. work: a plank across it and a saw left in the cut.
export function sawhorse(o = {}) {
  const { w = 1.2, h = 0.7, work = false, color = C.deal } = o;
  const { g } = begin('sawhorse', o);
  put(g, box(w, 0.09, 0.1), color, { y: h - 0.045 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) beam(g, [sx * (w / 2 - 0.12), h - 0.09, sz * 0.03], [sx * (w / 2 - 0.02), 0, sz * 0.3], 0.06, tone(color, 0.84));
  if (work) {
    put(g, box(0.24, 0.045, 1.5), tone(color, 1.1), { x: w * 0.1, y: h + 0.022, z: 0.3, ry: 0.12 });
    put(g, box(0.5, 0.11, 0.008), C.steel, { x: w * 0.1 + 0.02, y: h + 0.1, z: 0.4, ry: HALF + 0.12, rz: 0.5, shadow: false });
    put(g, box(0.12, 0.1, 0.03), C.oakDark, { x: w * 0.1 + 0.05, y: h + 0.24, z: 0.2, ry: HALF + 0.12, shadow: false });
  }
  return done(g, o, { solid: { hx: w / 2, hz: 0.32 }, h: work ? h + 0.3 : h });
}

// A cluster of crystals growing from a rock, glowing from within (glow: false — only bright stone).
export function crystal(o = {}) {
  const { h = 1.0, n = 5, color = 0x7fe0d8, rock = C.rock, glow = true } = o;
  const { g, rng } = begin('crystal', o);
  const lit = [];
  const glows = [];
  put(g, roughen(lump(h * 0.34, 0), h * 0.05, 3), rock, { y: h * 0.1 }).scale.y = 0.55;
  for (let i = 0; i < n; i++) {
    const big = i === 0 ? 1 : 0.4 + rng() * 0.35;
    const a = rng() * TAU;
    const out = i === 0 ? 0 : h * (0.12 + rng() * 0.1);
    const shard = flame(g, gem(h * 0.13 * big), tone(color, 0.85 + rng() * 0.3), { x: Math.sin(a) * out, y: h * (0.14 + 0.36 * big), z: Math.cos(a) * out, rx: i === 0 ? 0 : Math.cos(a) * 0.45, rz: i === 0 ? 0 : -Math.sin(a) * 0.45, glow });
    shard.scale.y = 3.2;
  }
  halo(g, lit, glows, color, h * 1.7, { y: h * 0.5, opacity: 0.4, glow });
  return done(g, o, { solid: { r: h * 0.32 }, h, lit, glows });
}

// A skeleton hung on a stand, for the anatomy room: skull, ribs, spine, the long bones.
export function skeleton(o = {}) {
  const { h = 1.75, color = 0xe8e0cc, wood = C.oakDark } = o;
  const { g } = begin('skeleton', o);
  const k = h / 1.75;
  const y = (v) => 0.12 + v * k; // heights of a man 1.75 tall, hung a hand above the foot of the stand
  put(g, cyl(0.26, 0.3, 0.06, 7), wood, { y: 0.03 });
  put(g, cyl(0.025, 0.03, y(1.9), 5, true), wood, { y: y(1.9) / 2, z: -0.16 });
  beam(g, [0, y(1.9), -0.16], [0, y(1.86), 0.02], 0.025, wood, { shadow: false });
  const bone = (a, b, t = 0.035) => beam(g, a, b, t * k, color, { seg: 4 });
  put(g, lump(0.1 * k), color, { y: y(1.66), z: 0.01 }).scale.set(0.92, 1.1, 1.05);
  put(g, box(0.09 * k, 0.05 * k, 0.07 * k), tone(color, 0.94), { y: y(1.55), z: 0.045 * k });
  bone([0, y(1.52), 0], [0, y(0.98), 0], 0.04); // the spine
  for (let i = 0; i < 4; i++) {
    const rib = put(g, hoop(0.13 * k - i * 0.006, 0.012 * k, 8, 3), tone(color, 0.97), { y: y(1.4 - i * 0.075), z: 0.03 * k, rx: HALF, shadow: false });
    rib.scale.set(1, 0.72, 1);
  }
  put(g, box(0.34 * k, 0.03 * k, 0.03 * k), color, { y: y(1.47) }); // the collar bones
  put(g, box(0.26 * k, 0.1 * k, 0.1 * k), color, { y: y(0.96) }); // the pelvis
  for (const s of [-1, 1]) {
    bone([s * 0.18 * k, y(1.46), 0], [s * 0.21 * k, y(1.16), 0]);
    bone([s * 0.21 * k, y(1.16), 0], [s * 0.22 * k, y(0.88), 0.03 * k], 0.03);
    put(g, box(0.035 * k, 0.09 * k, 0.02 * k), tone(color, 0.95), { x: s * 0.222 * k, y: y(0.82), z: 0.035 * k, shadow: false });
    bone([s * 0.09 * k, y(0.93), 0], [s * 0.1 * k, y(0.5), 0.01 * k], 0.045);
    bone([s * 0.1 * k, y(0.5), 0.01 * k], [s * 0.1 * k, y(0.07), 0], 0.036);
    put(g, box(0.05 * k, 0.03 * k, 0.14 * k), tone(color, 0.95), { x: s * 0.1 * k, y: y(0.045), z: 0.04 * k, shadow: false });
  }
  return done(g, o, { solid: { r: 0.3 }, h: y(1.92) });
}

// ======================================================================================================
// the index: every prop by its name
// ======================================================================================================

export const PROPS = {
  // furniture
  bench, table, stool, chair, cabinet, shelf, crate, barrel, sack, chest, lectern, workbench, easel, ladder,
  cart, handcart, rack, displayCase, bed, screen, rug, bookPile,
  // lamps
  lampPost, brazier, wallLamp, lantern, candleStand, lanternString, crystal,
  // green
  tree, bush, hedge, planter, flowerBed, cropRow, vinePot, lawnStones, haystack, scarecrow, skep, trough,
  // cloth
  flagPole, bannerPole, bunting, awning, parasol,
  // civic
  fountain, statue, well, sundial, noticeBoard, marketStall, archway, obelisk, pedestal, column, podium,
  // fences
  fence, bollard, chainPosts,
  // workshop & lab
  gearWheel, pipeRun, tank, anvil, wheel, pulley, scaffold, glassJar, glassware, instrumentStand, globe,
  telescope, chalkEasel, brickStack, timberStack, sawhorse, skeleton,
  // sport
  weights, net, target, goal,
};

// The few tools skyways.js builds with too (a bar between two points, a line slung between two, a flat ring).
export { beam, slung, ring };
