import * as THREE from 'three';
import { mesh, bake, tone, hull, makeRng, smoothstep } from './meshUtils.js';
import { skinFigure } from '../folk/skin.js';
import { metalLook, metalColor } from '../player/playerMesh.js'; // a material's look (GEAR · LOOKS); nothing of the save

// A riding horse: a palfrey, the ambling horse a traveller buys to ride the
// long roads on. Built as the folk are (src/folk/man.js) — every joint a Group
// pivoted where the bone turns, every piece hung on the joint it moves with —
// and then folded into ONE skinned mesh (src/folk/skin.js), so a whole horse,
// saddle and bridle and all, costs a single draw call however it moves.
//
//   group ─ rig (drawn in the horse's own measure, scaled to the game's)
//            ├ body (barrel, shoulders, quarters; the saddle and its girth)
//            │  ├ neck ─ crest ─ head ─ ears ×2     (the mane rides the neck, the bridle the head)
//            │  └ dock ─ tail ─ tail's end
//            └ legs ×4: forearm | gaskin ─ cannon (knee | hock) ─ pastern and hoof
//
// He faces +z, his hooves on the ground at the group's origin. The legs hang
// from the rig, not the body, so the barrel can breathe and roll over planted
// hooves without dragging them.
//
//   buildHorse({ coat, mane, saddled, halter, graze, dips, seed, onStep, barding })
//     → { group, update(dt, motion), hold(pose), grazing, saddle, stance, setBarding(mat), barding, parts }
//     coat     the body's colour (0x7a4a2a a bay · 0x9a5428 chestnut · 0xb8b2a6 grey · 0x3a2a20 near black · 0xb08d5a dun)
//     mane     mane and tail; when it is darker than the coat the legs darken toward it below the knee (a bay's points)
//     saddled  saddle, blanket, girth, stirrups, breast strap and crupper; a bridle, reins over the neck
//     halter   "tied" leaves the lead to the yard. Otherwise true adds a rope halter and a lead hanging from it (no bridle: for a horse stood in a stall or at a rail)
//     graze    at grass: head down cropping most of the time, up now and then to look about
//     dips     false keeps his head up (a horse in a stall, over its bar): he never lowers it to sniff the ground
//     seed     his own white socks and face marking, his own tempo: no two stand in step
//     onStep   onStep(weight, fore): called once each time a hoof comes down while he goes — weight 0…1, rising
//              with his speed; fore true for a forefoot — for the hoofbeats. None by default.
//     barding  a material id (src/state/gear.js MATERIALS: 'bronze', 'chain', …) to dress him in armor — plate
//              (peytral, crinet, crupper, chamfron, in the metal's color with his saddle cloth's color for a trim),
//              or for 'chain' a mail trapper with a crinet and chamfron of mail. null (the default) or an unknown id:
//              none, and he is built exactly as he always was. It draws nothing from his chance: it joins his one
//              skin after his own vertices, which are left as they are (≤ 260 triangles more; see the barding below)
//   update(dt, motion)
//   update(dt, motion)   Optional look (-1…1) and dip (0…1) guide the head while idle.
//                motion left out, or { speed: 0 }: idle life — breathing, the head dipping and lifting (or
//                grazing), an ear flicked or turned, a swish of the tail, now and then the weight shifted onto
//                three legs, a hind hoof rested on its toe.
//                motion { speed, turn }: he goes. speed is in the game's units a second along his own facing (+z
//                of his group; down to -1.5 backing), turn in radians a second (+ to his left: the way a rising
//                group.rotation.y turns him). The caller moves and turns the group itself; he only moves his
//                joints — walk, trot, canter or gallop by the speed (GAITS), the hooves planted where they come
//                down, leaning into a turn. When the speed comes back to 0 he steps square and stands, and his
//                idling comes back to him a little after.
//   hold(pose)   pin a pose ({ graze 0…1, dip 0…1, rest -1 | 0 | 1, look -1…1 }) for a bench or a cut-scene —
//                rest -1 rests his near (left, +x) hind hoof, 1 his off (right) one; look turns his head to his
//                left (+) or right (−); hold(null) lets him go back to his own idling
//   grazing      true while his head is down at the grass
//   setBarding(mat)
//                dress him again (a material id, or null to take it off): false at once, making and changing
//                nothing, when it is the one he wears; another metal of the same form only paints the barding again
//   barding      the material id he wears, or null
//   saddle       where the saddle's seat (HORSE.seat, a rider's hips) is now, against where it is when he stands at
//                rest — kept by every update, for a rider to be carried on: { lift, sway, surge, pitch, roll }.
//                lift (up +), sway (to his left +) and surge (forward +) in the game's units; pitch and roll are
//                his body's own turn (rotation.x, + nose down; rotation.z, + leaning to his right), Euler order XYZ
//   stance       which hooves are on the ground, in the order of parts.legs (true down): for dust, a bench, a test
//   parts        his joints, by name (body, neck, crest, head, ears, dock, tail, tailEnd, legs, skin): for a rider's
//                reins, a cut-scene, a test. Each of legs also carries toe and heel: the hoof's sole, fore and aft,
//                in the rig's frame as he stands (a point the low joint carries)
//
// HORSE is his measure, for whoever stands a rider or a tether beside him.
//
//   bardingModel(mat, { cloth })   (GEAR · LOOKS)
//                the barding ALONE as plain static geometry: a Group of one baked mesh (meshUtils' shared baked
//                material), scaled and placed as a horse's group is — his hooves' ground at its origin, facing +z,
//                as he stands drawn — for a horse-form at the smith's. cloth: the trim's color (default madder red).
//                null for no material or an unknown one. A new Group (and geometry) each call: the caller keeps it.

const WITHERS = 1.24; // the game's horse: a man (1.4 to the crown of his head) can just see over his back
const S = WITHERS / 1.55; // he is drawn below at 1.55 to the withers, and scaled by this

// The drawing below is put right in two ways as it is built (every point and joint goes through PLACE):
//   SHORT  the barrel and the legs under it drawn in fore and aft — point of shoulder to point of buttock
//          about his height at the withers, as a riding horse's is — the breast and all before it carried back
//   REACH  the neck drawn out longer, the head carried with it: nothing at the withers, all of it from the
//          poll on (only on the neck, the head and what hangs from them) — he can reach the grass
const SHORT = (z) => (z <= 0.8 ? z * 0.88 : z - 0.096);
const REACH = { y: 0.1, z: 0.24 };
function PLACE(x, y, z, reach = false) {
  if (reach) {
    const f = smoothstep(z, 0.45, 1.0);
    y += REACH.y * f;
    z += REACH.z * f;
  }
  return [x, y, SHORT(z)];
}
const G = (v) => Math.round(v * S * 1000) / 1000; // in the game's units
const muzzleAt = PLACE(0, 1.3, 1.42, true);
const pollAt = PLACE(0, 1.9, 1.03, true);

export const HORSE = {
  withers: WITHERS, // the top of the withers above the ground
  length: G(muzzleAt[2] - SHORT(-1.1)), // muzzle to the fall of the tail, standing at rest (along z)
  body: G(SHORT(0.86) - SHORT(-0.99)), // point of the shoulder to point of the buttock
  width: G(0.56), // across the barrel
  back: G(1.47), // the top of his back, where the saddle sits
  seat: { y: G(1.56), z: G(SHORT(0.16)) }, // the saddle's seat (a rider's hips), from the group's origin
  stirrup: { x: G(0.3), y: G(1.0), z: G(SHORT(0.27)) }, // each iron (±x)
  muzzle: { y: G(muzzleAt[1]), z: G(muzzleAt[2]) }, // head at rest: a lead rope is tied from here
  head: { y: G(pollAt[1]), z: G(pollAt[2]) }, // the poll, between his ears
  hooves: { x: G(0.14), front: G(SHORT(0.68)), hind: G(SHORT(-0.8)) },
  // circles along his length (z, r) that keep a man off him: turn them with the horse
  collide: [{ z: G(SHORT(0.7)), r: G(0.36) }, { z: G(SHORT(0.0)), r: G(0.38) }, { z: G(SHORT(-0.7)), r: G(0.36) }],
};

// head down at the grass: how far each joint of the neck turns, the head opened out on it, the forehand let down
const GRAZE = { neck: 1.5, crest: 0.45, head: -1.4, body: 0.08 };

// His gaits, slowest first: each row is the gait up to its `to` (the game's units a second), and across BAND
// either side of a change he goes part the one, part the next. The gallop's `to` is only the top of its table:
// faster than that he goes on as at 14. In a row:
//   stride  the ground a whole stride covers (every hoof down once), at the gait's slowest and fastest (the
//           game's units). A hoof's stride is counted off by the distance he goes, so a planted hoof keeps its
//           place on the ground however fast he is going
//   duty    the share of a stride each hoof is on the ground, slowest … fastest: a walk always has two or three
//           down; under a half there are moments with none (the trot's float, the canter's and gallop's leap)
//   beats   when in the stride each hoof comes down — right fore, left fore, right hind, left hind (the order of
//           `legs`) — in strides. The walk goes left hind, left fore, right hind, right fore; the trot in
//           diagonal pairs; the canter (on the left lead) right hind, then the left hind with the right fore,
//           then the left fore; the gallop right hind, left hind, right fore, left fore. Each row's beats are
//           written near the last row's, so a change of gait slides each hoof's beat only a little way
//   lift    how high a hoof is picked up (fore, hind; in the drawing's measure, 1.55 to the withers)
//   flex    how far the hoof is folded up under him in the air (fore, hind; radians)
//   roll    how far a hoof rolls over its toe as it leaves the ground (radians)
//   crouch  how much lower he carries his forehand and quarters (fore, hind; drawing measure)
//   rock    the forehand up and down against the quarters once a stride (the canter's and gallop's rocking)
//   bounce  the quarters let down at each diagonal's middle (the trot's spring)
//   nod     the head down and up with each forefoot (the walk's)
//   neck    how the neck takes the body's rocking: −1 holds the head still against it, + swings with it
//   reach   the neck let out and down, the nose pushed forward (a horse running)
//   tail    the tail lifted from its dock
export const GAITS = [
  { name: 'walk', to: 2.6, stride: [0.45, 1.25], duty: [0.74, 0.6], beats: [0.75, 1.25, 0.5, 1.0], lift: [0.1, 0.08], flex: [0.95, 0.75], roll: 0.55, crouch: [0, 0.01], rock: 0, bounce: 0, nod: 0.05, neck: -0.4, reach: 0.03, tail: 0.04 },
  { name: 'trot', to: 6, stride: [1.35, 2.5], duty: [0.44, 0.38], beats: [1.0, 1.5, 0.5, 1.0], lift: [0.2, 0.16], flex: [1.65, 1.2], roll: 0.65, crouch: [0, 0.04], rock: 0, bounce: 0.025, nod: 0, neck: -1, reach: 0.06, tail: 0.16 },
  { name: 'canter', to: 11, stride: [2.4, 3.6], duty: [0.32, 0.27], beats: [0.97, 1.2, 0.7, 0.97], lift: [0.26, 0.22], flex: [1.75, 1.3], roll: 0.75, crouch: [0, 0.06], rock: 0.03, bounce: 0, nod: 0, neck: 0.6, reach: 0.12, tail: 0.3 },
  { name: 'gallop', to: 14, stride: [3.6, 4.6], duty: [0.25, 0.21], beats: [1.05, 1.17, 0.7, 0.8], lift: [0.3, 0.26], flex: [1.85, 1.4], roll: 0.85, crouch: [0.02, 0.08], rock: 0.025, bounce: 0, nod: 0, neck: 0.45, reach: 0.22, tail: 0.42 },
];
// backing: short steps in diagonal pairs, as a horse backs, at no more than BACK.to
const BACK = { name: 'back', to: 1.5, stride: [0.4, 0.8], duty: [0.74, 0.64], beats: [1.0, 1.5, 0.5, 1.0], lift: [0.07, 0.06], flex: [0.7, 0.6], roll: 0.4, crouch: [0, 0.03], rock: 0, bounce: 0, nod: 0, neck: -0.4, reach: 0, tail: 0.02 };
const BAND = 0.35;
const STEP_MIN = 0.9; // creeping, he still steps this often a second (strides), only shorter
const SETTLE = 1.4; // and coming to a stand, he steps his hooves square at this pace

// One material for every horse: colour rides on the vertices, and every horse is a skin.
const HIDE = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

const EYE = 0x17100c;
const HOOF = 0x3a302a;
const HOOF_PALE = 0x9a8a6a;
const WHITE = 0xe9e3d3;
const LEATHER = 0x6b3a26;
const LEATHER_DARK = 0x4a281a;
const IRON = 0x55575b;
const ROPE = 0xb8a57a;
// saddle cloths: madder red, woad blue, a dull green, undyed
const CLOTHS = [0x8c3a2e, 0x3f5a78, 0x5c6a3a, 0xb59f74];

const TAU = Math.PI * 2;
const lerpHex = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k).getHex();
const lum = (hex) => ((hex >> 16) & 255) * 0.3 + ((hex >> 8) & 255) * 0.59 + (hex & 255) * 0.11;

// ---------- the drawing (in his own measure: 1.55 to the withers, facing +z) ----------

// The torso, as cross-sections nose to tail: z, the top of the back and the
// belly's line there, half his width, and how each half is shaped (1 round,
// under 1 fuller, over 1 drawn up to a ridge — the withers, the breastbone).
const TORSO = [
  [0.93, 1.24, 1.02, 0.1, 1, 1], // the breast, between the shoulders
  [0.84, 1.42, 0.9, 0.17, 1.3, 0.9], // at the point of the shoulder
  [0.62, 1.53, 0.8, 0.2, 1.7, 0.8], // behind the shoulder blade
  [0.44, 1.56, 0.77, 0.235, 1.7, 0.75], // the withers, and the girth under them
  [0.22, 1.5, 0.75, 0.26, 1.2, 0.8],
  [0.0, 1.465, 0.745, 0.275, 1.0, 0.85], // the barrel, the back dipped a little
  [-0.22, 1.475, 0.78, 0.27, 0.95, 0.95],
  [-0.42, 1.5, 0.86, 0.255, 0.85, 1.0], // the loin, the flank drawn up
  [-0.62, 1.535, 0.92, 0.245, 0.75, 0.9], // the croup, broad over the points of the hips
  [-0.8, 1.5, 0.95, 0.215, 0.85, 0.85],
  [-0.93, 1.41, 1.04, 0.155, 1, 1], // the buttocks
  [-0.99, 1.31, 1.14, 0.07, 1, 1],
];

// The neck: the crest's line and the throat's, ring by ring, root to poll ([y, z] each), and its half width.
const NECK = [
  [[1.5, 0.4], [1.0, 0.8], 0.175], // buried in the shoulders
  [[1.6, 0.55], [1.13, 0.9], 0.158],
  [[1.71, 0.7], [1.28, 0.97], 0.135],
  [[1.8, 0.83], [1.42, 1.02], 0.116], // where the crest's joint turns
  [[1.855, 0.94], [1.53, 1.07], 0.102],
  [[1.875, 1.02], [1.62, 1.1], 0.094], // the throat-latch, into the head
];

// The head: the face's line (forehead to nose) and the jaw's (jowl to chin), ring by ring, and its half width.
const HEAD = [
  [[1.89, 1.03], [1.64, 1.06], 0.098, 0.8, 1.1], // the poll
  [[1.82, 1.11], [1.52, 1.09], 0.118, 0.6, 0.9], // the broad forehead over the jowl
  [[1.7, 1.2], [1.45, 1.18], 0.093, 0.7, 1.1],
  [[1.58, 1.29], [1.37, 1.26], 0.073, 0.8, 1.1], // the bridge of the nose
  [[1.47, 1.37], [1.3, 1.32], 0.077, 0.9, 0.9], // the muzzle, a little fuller
  [[1.41, 1.415], [1.3, 1.385], 0.063, 1, 0.8],
];

// the points of one cross-section, from its top T to its bottom B ([y, z] each), halfW to either side: from / to are
// how far round it runs (0 the top … π the bottom), grow scales it out from its middle (a saddle cloth over it)
function section(T, B, halfW, { top = 1, bot = 1, n = 5, from = 0, to = Math.PI, grow = 1 } = {}) {
  const pts = [];
  const my = (T[0] + B[0]) / 2;
  const mz = (T[1] + B[1]) / 2;
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    const k = (1 - Math.cos(a)) / 2;
    const y = my + (T[0] + (B[0] - T[0]) * k - my) * grow;
    const z = mz + (T[1] + (B[1] - T[1]) * k - mz) * grow;
    const s = Math.max(0, Math.sin(a));
    const w = halfW * grow * Math.pow(s, a < Math.PI / 2 ? top : bot);
    if (w < 1e-4) pts.push([0, y, z]);
    else pts.push([w, y, z], [-w, y, z]);
  }
  return pts;
}

// the torso's cross-section at any z, blended between the rows of TORSO
function torsoAt(z) {
  let i = 0;
  while (i < TORSO.length - 2 && z < TORSO[i + 1][0]) i++;
  const a = TORSO[i];
  const b = TORSO[i + 1];
  const k = Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0])));
  const m = (j) => a[j] + (b[j] - a[j]) * k;
  return { T: [m(1), z], B: [m(2), z], halfW: m(3), top: m(4), bot: m(5) };
}

// a level ring about (x, y, z), wx across and wz fore-and-aft: a leg's cross-section
function ringH(x, y, z, wx, wz, n = 6, turn = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * TAU;
    pts.push([x + Math.cos(a) * wx, y, z + Math.sin(a) * wz]);
  }
  return pts;
}

const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// ---------- barding (GEAR · LOOKS): the horse's armor, for show ----------
// From her own measure and nothing else: no draw of chance, and the same for every horse. Plate: a PEYTRAL round
// the breast, a CRINET of lames over the crest of the neck, a CRUPPER over the croup, a CHAMFRON down the face, each
// in the metal's color, the peytral and the crupper edged with a cloth trim (her saddle cloth's color). Chain mail:
// a mail TRAPPER — round the breast, a skirt down each side below the saddle, over the croup, in a checker of dull
// links, its hem trimmed in cloth — with a crinet and a chamfron of mail. Each piece rides ONE joint (body, neck,
// crest, head) and stops short of where a joint bends, so it moves with her gaits; ≤ 260 triangles either way.
// The neck's and the head's pieces are drawn on NECK and HEAD; the body's are stations measured round her (below).

// a point of a cross-section (section()'s shape) on her right (+x) side, `a` round from its top (0) to its bottom (π)
function arcPt(T, B, halfW, top, bot, a, grow) {
  const my = (T[0] + B[0]) / 2;
  const mz = (T[1] + B[1]) / 2;
  const k = (1 - Math.cos(a)) / 2;
  const s = Math.max(0, Math.sin(a));
  return [halfW * grow * Math.pow(s, a < Math.PI / 2 ? top : bot), my + (T[0] + (B[0] - T[0]) * k - my) * grow, mz + (T[1] + (B[1] - T[1]) * k - mz) * grow];
}
// a cross-section of the neck or the head at a fractional ring f, interpolated: { T, B, halfW, top, bot }
function ringAt(rows, f, top, bot) {
  const i = Math.min(rows.length - 2, Math.max(0, Math.floor(f)));
  const u = f - i;
  const [Ta, Ba, ha, ta = top, ba = bot] = rows[i];
  const [Tb, Bb, hb, tb = top, bb = bot] = rows[i + 1];
  const mix = (p, q) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
  return { T: mix(Ta, Tb), B: mix(Ba, Bb), halfW: ha + (hb - ha) * u, top: ta + (tb - ta) * u, bot: ba + (bb - ba) * u };
}
// The pieces on her body are laid out in the rig's own frame (the drawing as it is placed: PLACE done), measured
// round her as she is built — for her body and her neck meet there: the throat stands out before the breast. Each
// is a list of stations round her right (+x) side, front to back, each a column of points from the top down (x, y,
// z); a station on her midline (x 0) is shared by both sides. Clear of her by 0.02 to 0.04 everywhere, of her
// fore legs as they lift (the front's lower edge high), and of her saddle (under it the trapper hangs from below
// the flaps, outside the stirrup leathers and the irons).
//   PEYTRAL  round the breast and the points of the shoulders, over the root of the neck: top, widest, lower edge
const PEYTRAL = [
  [[0, 1.3, 1.08], [0, 1.14, 1.01], [0, 1.0, 0.875]],
  [[0.14, 1.36, 1.0], [0.175, 1.14, 0.96], [0.155, 0.99, 0.84]],
  [[0.215, 1.38, 0.86], [0.262, 1.14, 0.82], [0.245, 0.96, 0.77]],
  [[0.225, 1.36, 0.6], [0.27, 1.14, 0.6], [0.25, 0.96, 0.58]],
];
//   CRUPPER  over the croup from behind the cantle to the root of the tail: spine, upper, side, lower edge
const CRUPPER = [
  [[0, 1.52, -0.2], [0.19, 1.46, -0.2], [0.27, 1.3, -0.2], [0.275, 1.1, -0.2]],
  [[0, 1.57, -0.46], [0.2, 1.51, -0.46], [0.283, 1.34, -0.46], [0.28, 1.1, -0.46]],
  [[0, 1.555, -0.66], [0.19, 1.49, -0.66], [0.28, 1.33, -0.66], [0.274, 1.1, -0.66]],
  [[0, 1.52, -0.84], [0.13, 1.47, -0.86], [0.21, 1.33, -0.88], [0.215, 1.12, -0.88]],
];
//   TRAPPER  the mail: round the breast, down her sides below the saddle to the skirt's hem (outside her legs,
//            which swing in their own planes inside it), over the croup; top, upper, middle, hem, the trim's edge
const TRAPPER = [
  [[0, 1.33, 1.1], [0, 1.23, 1.07], [0, 1.12, 1.03], [0, 1.02, 0.91], [0, 0.97, 0.9]],
  [[0.14, 1.39, 1.02], [0.16, 1.28, 1.0], [0.18, 1.13, 0.97], [0.155, 1.0, 0.865], [0.155, 0.95, 0.855]],
  [[0.205, 1.41, 0.87], [0.245, 1.28, 0.85], [0.268, 1.12, 0.83], [0.25, 0.94, 0.77], [0.25, 0.88, 0.765]],
  [[0.21, 1.41, 0.6], [0.26, 1.28, 0.6], [0.275, 1.12, 0.6], [0.278, 0.86, 0.6], [0.278, 0.8, 0.6]],
  [[0.284, 1.04, 0.42], [0.285, 0.95, 0.42], [0.284, 0.84, 0.42], [0.282, 0.7, 0.42], [0.282, 0.64, 0.42]],
  [[0.284, 1.04, 0.12], [0.285, 0.95, 0.12], [0.284, 0.82, 0.12], [0.282, 0.66, 0.12], [0.282, 0.6, 0.12]],
  [[0.284, 1.04, -0.16], [0.285, 0.95, -0.16], [0.284, 0.84, -0.16], [0.282, 0.68, -0.16], [0.282, 0.62, -0.16]],
  [[0, 1.52, -0.24], [0.19, 1.46, -0.24], [0.28, 1.2, -0.24], [0.282, 0.76, -0.24], [0.282, 0.7, -0.24]],
  [[0, 1.57, -0.48], [0.2, 1.51, -0.48], [0.286, 1.24, -0.48], [0.284, 0.92, -0.48], [0.284, 0.86, -0.48]],
  [[0, 1.555, -0.68], [0.19, 1.49, -0.68], [0.282, 1.26, -0.68], [0.272, 1.04, -0.68], [0.272, 0.98, -0.68]],
  [[0, 1.52, -0.85], [0.13, 1.47, -0.87], [0.21, 1.31, -0.89], [0.215, 1.14, -0.89], [0.215, 1.08, -0.89]],
];
const mirror = ([x, y, z]) => [-x, y, z];
// the points of stations, both sides (a midline point once)
const bothSides = (pts) => pts.flatMap((p) => (p[0] === 0 ? [p] : [p, mirror(p)]));
// a band of cloth along a piece's lower edge (each station's last point): from `up` above it to `down` below,
// stood `out` proud of it, away from `from` (a point on her midline)
const trimBand = (stations, from, up, down, out = 0.012) =>
  bothSides(stations.flatMap((st) => {
    const [x, y, z] = st[st.length - 1];
    const dx = x;
    const dz = z - from;
    const L = Math.hypot(dx, dz) || 1;
    const ox = x + (dx / L) * out;
    const oz = z + (dz / L) * out;
    return [[ox, y + up, oz], [ox, y - down, oz]];
  }));

// both sides of a section at the angles `as` (from its top): the points of a hull (a = 0 is one point, on the spine)
function secPts(sec, as, grow) {
  const pts = [];
  for (const a of as) {
    const [w, y, z] = arcPt(sec.T, sec.B, sec.halfW, sec.top, sec.bot, a, grow);
    if (w < 1e-4) pts.push([0, y, z]);
    else pts.push([w, y, z], [-w, y, z]);
  }
  return pts;
}

const BARD_LINKS = [1, 0.8]; // mail: alternate links a shade apart…
const BARD_TWIST = 0.9; // …each link's halves a little apart again
const BARD_TRIM = 0.92; // the cloth trim: her saddle cloth's color, a shade down

// One piece: positions (whole triangles: the drawing's frame, or with rig the rig's), and per vertex its shade (k),
// how it glints (g), whether it is cloth (c). bone: the joint it rides.
function hullPiece(bone, pts, { k = 1, g = 1, cloth = false, rig = false } = {}) {
  const pos = Array.from(hull(pts).attributes.position.array);
  const n = pos.length / 3;
  return { bone, rig, pos, k: Array(n).fill(k), g: Array(n).fill(cloth ? 0 : g), c: Array(n).fill(cloth ? 1 : 0) };
}
// A sheet of mail through a grid of points (grid[row][col]), each face turned away from inside(centroid); its
// faces shaded in a checker of links; the columns from `clothFrom` on are the cloth trim
function sheetPiece(bone, grid, inside, { clothFrom = Infinity, rig = false } = {}) {
  const pos = [];
  const k = [];
  const g = [];
  const c = [];
  const tri = (a, b, d, kk, cloth) => {
    const cx = (a[0] + b[0] + d[0]) / 3;
    const cy = (a[1] + b[1] + d[1]) / 3;
    const cz = (a[2] + b[2] + d[2]) / 3;
    const [ix, iy, iz] = inside([cx, cy, cz]);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * (cx - ix) + ny * (cy - iy) + nz * (cz - iz) < 0) [b, d] = [d, b];
    pos.push(...a, ...b, ...d);
    for (let i = 0; i < 3; i++) {
      k.push(kk);
      g.push(cloth ? 0 : 0.4);
      c.push(cloth ? 1 : 0);
    }
  };
  for (let r = 0; r + 1 < grid.length; r++) {
    for (let j = 0; j + 1 < grid[r].length; j++) {
      const cloth = j >= clothFrom;
      const kk = cloth ? BARD_TRIM : BARD_LINKS[(r + j) % 2];
      tri(grid[r][j], grid[r][j + 1], grid[r + 1][j + 1], kk, cloth);
      tri(grid[r][j], grid[r + 1][j + 1], grid[r + 1][j], cloth ? kk : kk * BARD_TWIST, cloth);
    }
  }
  return { bone, rig, pos, k, g, c };
}

const NECK_ROWS = NECK.map(([T, B, hw]) => [T, B, hw]);
const HEAD_ROWS = HEAD.map(([F, U, hw, top, bot]) => [F, U, hw, top, bot]);

// the pieces of a form ('plate' | 'mail'): the body's in the rig's frame, the neck's and the head's in the drawing's
function bardingPieces(form) {
  const out = [];
  const neckSec = (f) => ringAt(NECK_ROWS, f, 1.5, 1.2);
  const headSec = (f) => ringAt(HEAD_ROWS, f);
  // the chamfron: down the face from under the forelock to the nose, clear of the eyes
  const chamfron = [[1.15, 0.55], [2.3, 0.85], [3.85, 1.05]].flatMap(([f, a1]) => secPts(headSec(f), [0, a1 / 2, a1], 1.13));
  if (form === 'plate') {
    // the peytral round the breast, its cloth trim along its lower edge (in the rig's frame)
    out.push(hullPiece('body', bothSides(PEYTRAL.flat()), { rig: true }));
    out.push(hullPiece('body', trimBand(PEYTRAL, 0.55, 0.03, 0.04), { k: BARD_TRIM, cloth: true, rig: true }));
    // the crupper over the croup, and its trim
    out.push(hullPiece('body', bothSides(CRUPPER.flat()), { rig: true }));
    out.push(hullPiece('body', trimBand(CRUPPER, -0.3, 0.03, 0.05), { k: BARD_TRIM, cloth: true, rig: true }));
    // the crinet: lames shingled down the crest of the neck, the upper two on the upper neck's own joint
    const lames = [[0.25, 1.15, 'neck'], [1.1, 2.0, 'neck'], [1.95, 2.95, 'neck'], [2.75, 3.85, 'crest'], [3.8, 4.85, 'crest']];
    lames.forEach(([f0, f1, bone], i) => {
      out.push(hullPiece(bone, [f0, f1].flatMap((f) => secPts(neckSec(f), [0, 0.62, 1.25], 1.16)), { k: i % 2 ? 0.86 : 1 }));
    });
    out.push(hullPiece('head', chamfron));
    return out;
  }
  // mail: the trapper, each side a sheet through its stations, its last column the cloth trim at the hem; each face
  // turned away from a point within her (on her midline, at its height up to the barrel's, toward her middle)
  const inside = ([, y, z]) => [0, Math.min(y, 1.15), Math.max(-0.45, Math.min(0.45, z))];
  for (const s of [1, -1]) out.push(sheetPiece('body', TRAPPER.map((st) => st.map(([x, y, z]) => [s * x, y, z])), inside, { clothFrom: 3, rig: true }));
  // the crinet of mail: a sheet over the crest of the neck, on the neck and on the upper neck
  const across = [-1.25, -0.62, 0, 0.62, 1.25];
  const neckGrid = (fs, grow) => fs.map((f) => {
    const sec = neckSec(f);
    return across.map((a) => {
      const [w, y, z] = arcPt(sec.T, sec.B, sec.halfW, sec.top, sec.bot, Math.abs(a), grow);
      return [Math.sign(a) * w, y, z];
    });
  });
  const neckMid = (f) => {
    const sec = neckSec(f);
    return [0, (sec.T[0] + sec.B[0]) / 2, (sec.T[1] + sec.B[1]) / 2];
  };
  const toward = (fs) => ([, , z]) => {
    // the neck's middle line nearest this face (by z along it)
    let best = neckMid(fs[0]);
    for (const f of fs) if (Math.abs(neckMid(f)[2] - z) < Math.abs(best[2] - z)) best = neckMid(f);
    return best;
  };
  const lower = [0.25, 1.2, 2.1, 3.0];
  const upper = [2.6, 3.7, 4.85];
  out.push(sheetPiece('neck', neckGrid(lower, 1.13), toward(lower)));
  out.push(sheetPiece('crest', neckGrid(upper, 1.15), toward(upper)));
  // a chamfron of mail
  const cham = hullPiece('head', chamfron);
  cham.k = cham.k.map((_, i) => BARD_LINKS[Math.floor(i / 3) % 2]);
  cham.g = cham.g.map(() => 0.4);
  out.push(cham);
  return out;
}

// A form's pieces placed as she is built (a point of the drawing's through PLACE, the neck's and the head's with its
// reach; a rig's point as it is), with
// their faces' normals: worked out once a form, shared by every horse.
const BONE_REACH = { body: false, neck: true, crest: true, head: true };
const bardings = new Map();
function bardingDrawing(form) {
  if (bardings.has(form)) return bardings.get(form);
  const pieces = bardingPieces(form);
  const pos = [];
  const bone = [];
  const k = [];
  const g = [];
  const c = [];
  for (const p of pieces) {
    for (let i = 0; i < p.pos.length; i += 3) {
      if (p.rig) pos.push(p.pos[i], p.pos[i + 1], p.pos[i + 2]);
      else pos.push(...PLACE(p.pos[i], p.pos[i + 1], p.pos[i + 2], BONE_REACH[p.bone]));
      bone.push(p.bone);
    }
    k.push(...p.k);
    g.push(...p.g);
    c.push(...p.c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals(); // (whole triangles, unshared: each face's own normal)
  const drawing = { geo, bone, k: Float32Array.from(k), g: Float32Array.from(g), c: Uint8Array.from(c) };
  bardings.set(form, drawing);
  return drawing;
}

// a barding's colors into `color` (a color attribute) from vertex `at` on: metal in the look, cloth in `cloth`
const _bc = new THREE.Color();
const _cloth = new THREE.Color();
function paintBarding(color, at, drawing, look, cloth) {
  _cloth.setHex(cloth);
  const nrm = drawing.geo.attributes.normal;
  for (let i = 0; i < drawing.k.length; i++) {
    if (drawing.c[i]) _bc.copy(_cloth).multiplyScalar(drawing.k[i]);
    else metalColor(look, drawing.k[i], drawing.g[i] * Math.max(0, 0.6 * nrm.getY(i) + 0.4 * Math.abs(nrm.getX(i))), _bc);
    color.setXYZ(at + i, _bc.r, _bc.g, _bc.b);
  }
  color.needsUpdate = true;
}

// Her skin's geometry (bare) with a barding's drawing after it: her own vertices first and as they were, then the
// barding's, each rigidly on its piece's joint (bones: the joints' indices in her skeleton). Colors left to paint.
function dressSkin(bare, drawing, bones) {
  const n0 = bare.attributes.position.count;
  const n1 = drawing.k.length;
  const geo = new THREE.BufferGeometry();
  const join = (name, fill) => {
    const a = bare.attributes[name];
    const out = new a.array.constructor((n0 + n1) * a.itemSize);
    out.set(a.array);
    fill?.(out, n0 * a.itemSize, a.itemSize);
    geo.setAttribute(name, new THREE.BufferAttribute(out, a.itemSize, a.normalized));
  };
  join('position', (out, at) => out.set(drawing.geo.attributes.position.array, at));
  join('normal', (out, at) => out.set(drawing.geo.attributes.normal.array, at));
  join('color', (out, at, size) => {
    if (size === 4) for (let i = 0; i < n1; i++) out[at + i * 4 + 3] = 1;
  });
  join('skinIndex', (out, at) => {
    for (let i = 0; i < n1; i++) out[at + i * 4] = bones[drawing.bone[i]];
  });
  join('skinWeight', (out, at) => {
    for (let i = 0; i < n1; i++) out[at + i * 4] = 1;
  });
  return geo;
}

// The barding ALONE, as plain static geometry in her standing pose (as she is drawn, scaled to the game's measure,
// her hooves' ground at the origin, facing +z): a Group holding one baked mesh, wearing the material every baked
// prop shares — for a horse-form at the smith's. mat: a material id (src/state/gear.js); cloth: the trim's color.
// null for no material.
let BAKED = null; // meshUtils' shared baked material, as bake() hands it out
export function bardingModel(mat, { cloth = CLOTHS[0] } = {}) {
  const look = metalLook(mat);
  if (!look) return null;
  const drawing = bardingDrawing(look.mail ? 'mail' : 'plate');
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', drawing.geo.attributes.position.clone());
  geo.setAttribute('normal', drawing.geo.attributes.normal.clone());
  geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(drawing.k.length * 3), 3));
  paintBarding(geo.attributes.color, 0, drawing, look, cloth);
  BAKED ??= bake(new THREE.Group().add(mesh(new THREE.BoxGeometry(), 0xffffff))).children[0].material;
  const group = new THREE.Group();
  group.name = 'barding';
  group.scale.setScalar(S);
  const m = new THREE.Mesh(geo, BAKED);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return group;
}

// ---------- one horse ----------

export function buildHorse({ coat = 0x7a4a2a, mane = 0x2a1a10, saddled = false, halter = false, drawEye, graze = false, dips = true, seed = 1, onStep = null, barding = null } = {}) {
  const rng = makeRng(seed * 7919 + 101);
  const group = new THREE.Group();
  group.name = 'horse';
  const rig = new THREE.Group();
  rig.scale.setScalar(S);
  group.add(rig);

  // a joint: a Group at `at` (in the drawing's frame), hung from `parent`; reach: it is the neck's, or hangs from it
  const bone = (parent, at, reach = parent.userData.reach ?? false) => {
    const b = new THREE.Group();
    const [x, y, z] = PLACE(...at, reach);
    const [px, py, pz] = parent.userData.at ? PLACE(...parent.userData.at, parent.userData.reach) : [0, 0, 0];
    b.position.set(x - px, y - py, z - pz);
    b.userData.at = at;
    b.userData.reach = reach;
    parent.add(b);
    return b;
  };
  // a piece, drawn in the drawing's frame, hung on the joint it moves with
  const put = (b, geo, colour, shadow = true) => {
    const reach = b.userData.reach;
    const [x, y, z] = PLACE(...(b.userData.at ?? [0, 0, 0]), reach);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [vx, vy, vz] = PLACE(p.getX(i), p.getY(i), p.getZ(i), reach);
      p.setXYZ(i, vx - x, vy - y, vz - z);
    }
    b.add(mesh(geo, colour, { shadow }));
  };
  const solid = (b, pts, colour, shadow = true) => put(b, hull(pts), colour, shadow);
  // A lofted run of whole cross-sections (section()'s points, from 0 to π): the skin between each pair of
  // neighbours, and a cap at either end — no inner walls where one length meets the next.
  const loop = (pts) => {
    const R = [];
    const L = [];
    for (let i = 1; i < pts.length - 1; i += 2) {
      R.push(pts[i]);
      L.push(pts[i + 1]);
    }
    return [pts[0], ...R, pts[pts.length - 1], ...L.reverse()];
  };
  const centre = (ring) => ring.reduce((m, p) => [m[0] + p[0] / ring.length, m[1] + p[1] / ring.length, m[2] + p[2] / ring.length], [0, 0, 0]);
  const facet = (out, a, b, c, toward) => {
    // wound so its face looks away from `toward` (a point inside the solid)
    const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
    const d = n[0] * (a[0] - toward[0]) + n[1] * (a[1] - toward[1]) + n[2] * (a[2] - toward[2]);
    out.push(...a, ...(d >= 0 ? b : c), ...(d >= 0 ? c : b));
  };
  const loft = (b, rings, colours) => {
    const loops = rings.map(loop);
    const mids = loops.map(centre);
    for (let i = 0; i < loops.length - 1; i++) {
      const A = loops[i];
      const B = loops[i + 1];
      const inside = mids[i].map((v, j) => (v + mids[i + 1][j]) / 2);
      const p = [];
      for (let k = 0; k < A.length; k++) {
        const k1 = (k + 1) % A.length;
        facet(p, A[k], A[k1], B[k1], inside);
        facet(p, A[k], B[k1], B[k], inside);
      }
      // the two ends are closed, each facing out along the run
      if (i === 0) for (let k = 1; k < A.length - 1; k++) facet(p, A[0], A[k], A[k + 1], mids[1]);
      if (i === loops.length - 2) for (let k = 1; k < B.length - 1; k++) facet(p, B[0], B[k], B[k + 1], mids[i]);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      geo.computeVertexNormals();
      put(b, geo, typeof colours === 'function' ? colours(i) : colours);
    }
  };
  // a strap from a to b, `w` wide, its face turned toward `out` (all in the drawing's frame). Lying on him it is
  // only ever seen from outside, so it is one face standing `t` proud of where it lies; `solidStrap` makes it a
  // thin block instead, for what hangs free and is seen from both sides (the reins, the stirrups, a lead rope);
  // `ext` is how far it runs on past its ends, to meet the next length of a run
  const X = new THREE.Vector3();
  const Y = new THREE.Vector3();
  const Z = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const strap = (b, a, c, w, t, colour, out = [0, 1, 0], solidStrap = false, ext = w * 0.6) => {
    X.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    const len = X.length();
    X.normalize();
    Z.set(...out).addScaledVector(X, -X.dot(Z.set(...out))).normalize();
    Y.crossVectors(Z, X);
    const geo = solidStrap ? new THREE.BoxGeometry(len + ext, w, t) : new THREE.PlaneGeometry(len + ext, w);
    const lift = solidStrap ? 0 : t / 2;
    m4.makeBasis(X, Y, Z).setPosition((a[0] + c[0]) / 2 + Z.x * lift, (a[1] + c[1]) / 2 + Z.y * lift, (a[2] + c[2]) / 2 + Z.z * lift);
    geo.applyMatrix4(m4);
    put(b, geo, colour, solidStrap);
  };
  const run = (b, pts, w, t, colour, out, solidStrap = false) => {
    for (let i = 0; i < pts.length - 1; i++) strap(b, pts[i], pts[i + 1], w, t, colour, typeof out === 'function' ? out(pts[i], pts[i + 1]) : out, solidStrap);
  };

  // ----- his colours -----
  const dark = lum(mane) < lum(coat) - 25; // a bay's or a dun's black points
  const legLow = dark ? lerpHex(coat, mane, 0.78) : tone(coat, 0.9);
  const legMid = dark ? lerpHex(coat, mane, 0.35) : tone(coat, 0.95);
  const muzzle = lerpHex(coat, lum(coat) > 150 ? 0x6a625a : 0x2c2622, 0.55);
  const belly = tone(coat, 0.93);
  const shade = tone(coat, 0.9);
  // white socks, more often behind, and a mark on his face, by his seed
  const socks = [0, 1, 2, 3].map((i) => rng() < (i < 2 ? 0.16 : 0.3));
  const stocking = socks.map((s) => s && rng() < 0.35);
  const face = ['none', 'none', 'star', 'star', 'blaze', 'strip'][Math.floor(rng() * 6)];
  const cloth = CLOTHS[Math.floor(rng() * CLOTHS.length)];

  // ----- the body -----
  const body = bone(rig, [0, 1.12, 0]);
  const rings = TORSO.map(([z, yt, yb, hw, top, bot]) => section([yt, z], [yb, z], hw, { top, bot }));
  loft(body, rings, (i) => (i === 0 ? tone(coat, 1.04) : i >= 3 && i <= 6 ? coat : i % 2 ? tone(coat, 0.97) : coat));
  // the belly's line, a shade under the flank
  for (const z of [0.2, -0.2]) {
    const t = torsoAt(z);
    solid(body, [...section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, from: 2.3, to: Math.PI, n: 3, grow: 1.01 }), ...(() => {
      const u = torsoAt(z + 0.24);
      return section(u.T, u.B, u.halfW, { top: u.top, bot: u.bot, from: 2.3, to: Math.PI, n: 3, grow: 1.01 });
    })()], belly, false);
  }
  // the shoulders: the blade sloping down to the point of the shoulder, the arm back to the elbow
  for (const s of [-1, 1]) {
    solid(body, [
      [s * 0.1, 1.52, 0.56], [s * 0.2, 1.42, 0.44], [s * 0.225, 1.22, 0.46], [s * 0.2, 1.14, 0.84], [s * 0.205, 1.0, 0.78],
      [s * 0.2, 0.84, 0.56], [s * 0.18, 0.86, 0.74], [s * 0.22, 1.02, 0.52], [s * 0.13, 1.2, 0.9], [s * 0.06, 1.0, 0.7], [s * 0.06, 1.4, 0.5],
    ], tone(coat, 1.03));
    // the quarters: the round of the hip down the back of the thigh to the gaskin, and forward to the stifle
    solid(body, [
      [s * 0.245, 1.4, -0.56], [s * 0.235, 1.33, -0.8], [s * 0.175, 1.19, -0.98], [s * 0.15, 0.96, -0.96], [s * 0.165, 0.85, -0.84],
      [s * 0.21, 0.88, -0.54], [s * 0.255, 1.14, -0.48], [s * 0.26, 1.2, -0.7], [s * 0.06, 1.0, -0.86], [s * 0.07, 0.95, -0.6], [s * 0.06, 1.34, -0.72],
    ], tone(coat, 1.02));
  }

  // ----- the legs (from the rig, not the body) -----
  const legs = [];
  // (below the knee and the hock the legs are drawn a shade stouter than life: thinner, they read as twigs)
  const legRing = (x, y, z, wx, wz, n, turn) => (y < 0.56 ? ringH(x, y, z, wx * 1.14, wz * 1.1, n, turn) : ringH(x, y, z, wx, wz, n, turn));
  // a front leg: forearm (elbow → knee), cannon (knee → fetlock), pastern and hoof
  const frontLeg = (s, i) => {
    const x = s * 0.13;
    const white = socks[i];
    const forearm = bone(rig, [x, 0.86, 0.63]);
    solid(forearm, [...legRing(x, 1.0, 0.64, 0.075, 0.12), ...legRing(x, 0.8, 0.635, 0.07, 0.1), [x, 0.82, 0.52]], tone(coat, 0.98));
    solid(forearm, [...legRing(x, 0.8, 0.635, 0.07, 0.1), ...legRing(x, 0.52, 0.64, 0.045, 0.055)], legMid);
    const cannon = bone(forearm, [x, 0.47, 0.64]);
    solid(cannon, [...legRing(x, 0.53, 0.64, 0.05, 0.058), ...legRing(x, 0.42, 0.642, 0.047, 0.056)], legLow); // the knee
    solid(cannon, [...legRing(x, 0.43, 0.638, 0.036, 0.046), ...legRing(x, 0.3, 0.635, 0.034, 0.045)], legLow);
    solid(cannon, [...legRing(x, 0.31, 0.635, 0.034, 0.045), ...legRing(x, 0.2, 0.632, 0.035, 0.046)], white && stocking[i] ? WHITE : legLow);
    const pastern = bone(cannon, [x, 0.19, 0.632]);
    solid(pastern, [...legRing(x, 0.235, 0.632, 0.04, 0.05), ...legRing(x, 0.15, 0.628, 0.043, 0.058)], white ? WHITE : legLow); // the fetlock
    solid(pastern, [...legRing(x, 0.16, 0.638, 0.034, 0.038), ...legRing(x, 0.085, 0.672, 0.04, 0.044)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.088, 0.678, 0.041, 0.043, 8), ...legRing(x, 0.0, 0.69, 0.055, 0.06, 8)], white ? HOOF_PALE : HOOF);
    legs.push({ top: forearm, mid: cannon, low: pastern, hind: false, side: s });
  };
  // a hind leg: gaskin (stifle → hock), cannon (hock → fetlock), pastern and hoof
  const hindLeg = (s, i) => {
    const x = s * 0.145;
    const white = socks[i];
    const gaskin = bone(rig, [x, 0.92, -0.68]);
    solid(gaskin, [...legRing(x, 0.98, -0.72, 0.08, 0.16), ...legRing(x, 0.8, -0.79, 0.068, 0.11), [x, 0.95, -0.9]], tone(coat, 0.98));
    solid(gaskin, [...legRing(x, 0.8, -0.79, 0.068, 0.11), ...legRing(x, 0.6, -0.87, 0.048, 0.07)], legMid);
    const cannon = bone(gaskin, [x, 0.57, -0.87]);
    solid(cannon, [...legRing(x, 0.64, -0.87, 0.05, 0.07), ...legRing(x, 0.5, -0.865, 0.044, 0.062), [x, 0.6, -0.955], [x, 0.66, -0.92]], legLow); // the hock, its point behind
    solid(cannon, [...legRing(x, 0.52, -0.866, 0.038, 0.052), ...legRing(x, 0.33, -0.86, 0.035, 0.048)], legLow);
    solid(cannon, [...legRing(x, 0.34, -0.86, 0.035, 0.048), ...legRing(x, 0.2, -0.856, 0.035, 0.048)], white && stocking[i] ? WHITE : legLow);
    const pastern = bone(cannon, [x, 0.19, -0.856]);
    solid(pastern, [...legRing(x, 0.235, -0.856, 0.04, 0.052), ...legRing(x, 0.15, -0.852, 0.043, 0.058)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.16, -0.846, 0.034, 0.038), ...legRing(x, 0.085, -0.812, 0.04, 0.044)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.088, -0.806, 0.041, 0.043, 8), ...legRing(x, 0.0, -0.794, 0.054, 0.058, 8)], white ? HOOF_PALE : HOOF);
    legs.push({ top: gaskin, mid: cannon, low: pastern, hind: true, side: s });
  };
  frontLeg(-1, 0);
  frontLeg(1, 1);
  hindLeg(-1, 2);
  hindLeg(1, 3);

  // ----- the neck and the mane -----
  const neck = bone(body, [0, 1.4, 0.56], true);
  const crest = bone(neck, [0, 1.66, 0.89]); // the upper neck turns on the lower, so it can arch down to graze
  const nr = NECK.map(([T, B, hw]) => section(T, B, hw, { top: 1.5, bot: 1.2 }));
  loft(neck, nr.slice(0, 4), (i) => [tone(coat, 1.02), coat, tone(coat, 0.98)][i]);
  // the upper neck reaches back past its joint, so no crease opens on the crest as it bends
  const back = section(...(() => {
    const [T0, B0, h0] = NECK[2];
    const [T1, B1, h1] = NECK[3];
    return [[(T0[0] + T1[0]) / 2, (T0[1] + T1[1]) / 2], [(B0[0] + B1[0]) / 2, (B0[1] + B1[1]) / 2], (h0 + h1) / 2 - 0.004];
  })(), { top: 1.5, bot: 1.2 });
  loft(crest, [back, nr[3], nr[4], nr[5]], (i) => [tone(coat, 0.99), tone(coat, 0.99), coat][i]);
  // the jugular groove, a shade darker along the lower neck
  for (const s of [-1, 1]) solid(neck, [[s * 0.1, 1.2, 0.86], [s * 0.106, 1.24, 0.82], [s * 0.084, 1.45, 0.99], [s * 0.08, 1.48, 0.96]], shade, false);
  // the mane: a ridge along the crest, and locks falling to his right (−x) side, ragged at their ends
  const crestPts = NECK.map(([T]) => T);
  const crestAt = (k) => {
    const f = k * (crestPts.length - 1);
    const i = Math.min(crestPts.length - 2, Math.floor(f));
    const u = f - i;
    return [crestPts[i][0] + (crestPts[i + 1][0] - crestPts[i][0]) * u, crestPts[i][1] + (crestPts[i + 1][1] - crestPts[i][1]) * u];
  };
  const LOCKS = 9;
  for (let i = 0; i < LOCKS; i++) {
    const k0 = 0.12 + (i / LOCKS) * 0.86;
    const k1 = 0.12 + ((i + 1) / LOCKS) * 0.86 + 0.02;
    const [y0, z0] = crestAt(k0);
    const [y1, z1] = crestAt(k1);
    const fall = 0.17 + rng() * 0.08 - k0 * 0.04; // longest toward the withers
    const lift = 0.035;
    const pts = [
      [0.02, y0 + lift, z0], [0.02, y1 + lift, z1], [-0.035, y0 + lift * 0.6, z0], [-0.035, y1 + lift * 0.6, z1],
      [-0.1, y0 - fall * 0.55, z0 + 0.02], [-0.1, y1 - fall * 0.55, z1 + 0.02], [-0.085, y0 - fall, z0 + 0.05 + rng() * 0.03],
      [-0.03, y0 - 0.02, z0 + 0.01], [-0.03, y1 - 0.02, z1 + 0.01],
    ];
    solid(k0 < 0.6 ? neck : crest, pts, tone(mane, 0.85 + rng() * 0.3));
  }
  // the forelock and the crest's ridge between the ears are the head's

  // ----- the head -----
  const head = bone(crest, [0, 1.79, 1.05]);
  const hr = HEAD.map(([F, U, hw, top, bot]) => section(F, U, hw, { top, bot }));
  loft(head, hr, (i) => (i < 3 ? (i === 1 ? tone(coat, 1.03) : coat) : muzzle));
  // the head reaches back into the neck: hidden there while he holds it up, it fills the throat as the head
  // opens out on the neck to graze
  solid(head, [...section(...NECK[4].slice(0, 2), NECK[4][2] - 0.008, { top: 1.5, bot: 1.2 }), ...hr[0]], coat);
  // the round of the jowl, each side
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      for (const dx of [0.07, 0.112]) pts.push([s * dx, 1.565 + Math.sin(a) * 0.08 * (dx > 0.1 ? 0.8 : 1), 1.11 + Math.cos(a) * 0.075 * (dx > 0.1 ? 0.8 : 1)]);
    }
    solid(head, pts, tone(coat, 0.97));
    // the eye, set high and to the side, under a bony brow
    if (drawEye) drawEye(head, s, bone, put);
    else strap(head, [s * 0.103, 1.722, 1.13], [s * 0.097, 1.716, 1.166], 0.032, 0.014, EYE, [s, 0.15, 0.3]);
    strap(head, [s * 0.1, 1.748, 1.122], [s * 0.093, 1.744, 1.17], 0.016, 0.016, tone(coat, 0.86), [s, 0.6, 0.3]);
    // a nostril, opening forward and out
    strap(head, [s * 0.036, 1.375, 1.404], [s * 0.046, 1.345, 1.398], 0.024, 0.01, EYE, [s * 0.45, 0.2, 1]);
    // the line of the mouth
    strap(head, [s * 0.046, 1.314, 1.39], [s * 0.054, 1.33, 1.32], 0.01, 0.008, tone(muzzle, 0.6), [s, -0.2, 0]);
  }
  // a mark on his face: a star on the forehead, a blaze down it, or a thin strip
  if (face !== 'none') {
    const F = HEAD.map(([f]) => f);
    const fy = (k) => {
      const f = k * (F.length - 1);
      const i = Math.min(F.length - 2, Math.floor(f));
      const u = f - i;
      return [0, F[i][0] + (F[i + 1][0] - F[i][0]) * u + 0.004, F[i][1] + (F[i + 1][1] - F[i][1]) * u + 0.004];
    };
    if (face === 'star') {
      strap(head, fy(0.28), fy(0.4), 0.05, 0.008, WHITE, [0, 0.62, 0.78], false, 0);
      strap(head, fy(0.31), fy(0.37), 0.075, 0.008, WHITE, [0, 0.62, 0.78], false, 0);
    } else {
      const w = face === 'blaze' ? 0.075 : 0.04;
      const steps = face === 'blaze' ? [0.26, 0.42, 0.6, 0.78, 0.9] : [0.3, 0.45, 0.6, 0.72];
      for (let i = 0; i < steps.length - 1; i++) strap(head, fy(steps[i]), fy(steps[i + 1]), w * (1 - i * 0.1), 0.008, WHITE, [0, 0.62, 0.78], false, 0.01);
    }
  }
  // the forelock, falling between the eyes
  solid(head, [[0.035, 1.915, 1.035], [-0.035, 1.915, 1.035], [0.045, 1.84, 1.118], [-0.04, 1.83, 1.122], [0.005, 1.8, 1.14], [0.02, 1.885, 1.065], [-0.02, 1.87, 1.09]], tone(mane, 0.95));
  // the ears: on joints of their own at the poll, upright and pricked a little forward
  const ears = [-1, 1].map((s) => {
    const ear = bone(head, [s * 0.052, 1.9, 1.035]);
    ear.rotation.order = 'YXZ';
    const up = [s * 0.22, 1, 0.12];
    const L = Math.hypot(...up);
    const u = up.map((v) => v / L);
    const tip = [s * 0.052 + u[0] * 0.15, 1.9 + u[1] * 0.15, 1.035 + u[2] * 0.15];
    const mid = (k, w, d) => {
      const c = [s * 0.052 + u[0] * 0.15 * k, 1.9 + u[1] * 0.15 * k, 1.035 + u[2] * 0.15 * k];
      return [[c[0] + w, c[1], c[2] - d], [c[0] - w, c[1], c[2] - d], [c[0], c[1], c[2] - d * 2.2], [c[0] + w * 0.7, c[1], c[2] + d * 0.5], [c[0] - w * 0.7, c[1], c[2] + d * 0.5]];
    };
    solid(ear, [...mid(0, 0.027, 0.018), ...mid(0.5, 0.031, 0.02), tip], tone(coat, 0.95));
    // the hollow of it, facing forward
    solid(ear, [lerp3([s * 0.052, 1.9, 1.035], tip, 0.12).map((v, j) => v + [0, 0, 0.011][j]), [s * 0.052 + 0.017, 1.915, 1.047], [s * 0.052 - 0.017, 1.915, 1.047], lerp3([s * 0.052, 1.9, 1.035], tip, 0.8).map((v, j) => v + [0, 0, 0.005][j])], tone(coat, 0.55), false);
    return ear;
  });

  // ----- the tail: the dock, and the hair falling from it in two lengths -----
  const dock = bone(body, [0, 1.43, -0.95]);
  solid(dock, [...ringH(0, 1.45, -0.94, 0.05, 0.05, 6), ...ringH(0, 1.33, -1.02, 0.048, 0.05, 6), [0, 1.49, -0.96]], tone(mane, 1.0));
  const tail = bone(dock, [0, 1.33, -1.02]);
  solid(tail, [...ringH(0, 1.37, -1.0, 0.055, 0.06, 7), ...ringH(0, 1.15, -1.07, 0.075, 0.085, 7, 0.3), ...ringH(0, 0.98, -1.1, 0.085, 0.095, 7)], tone(mane, 1.1));
  const tailEnd = bone(tail, [0, 0.99, -1.1]);
  solid(tailEnd, [...ringH(0, 1.02, -1.1, 0.086, 0.096, 7), ...ringH(0, 0.66, -1.085, 0.088, 0.098, 7, 0.4)], tone(mane, 0.96));
  // its ragged end: locks of differing lengths
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + rng();
    const x = Math.cos(a) * 0.05;
    const z = -1.085 + Math.sin(a) * 0.055;
    solid(tailEnd, [...ringH(x, 0.7, z, 0.042, 0.046, 4, a), [x * 1.4, 0.47 + rng() * 0.1, z + Math.sin(a) * 0.02]], tone(mane, 0.82 + rng() * 0.3));
  }

  // ----- saddle and bridle -----
  if (saddled) {
    // the saddle cloth, over the back and well down his sides, its edge bound darker
    const arcs = (zs, opts) => zs.flatMap((z) => {
      const t = torsoAt(z);
      return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 8, ...opts });
    });
    const sweep = 1.98; // how far round the sides it reaches (0 the spine … π the belly)
    solid(body, arcs([0.53, 0.38, 0.18, -0.02, -0.16], { from: -sweep, to: sweep, grow: 1.035 }), cloth);
    solid(body, arcs([0.55, -0.18], { from: -sweep - 0.04, to: sweep + 0.04, grow: 1.03 }), tone(cloth, 0.7));
    // the seat: leather over the tree, its pommel standing up before, the cantle curving up behind
    solid(body, arcs([0.42, 0.28, 0.12, -0.01], { from: -1.15, to: 1.15, grow: 1.075 }), LEATHER);
    const pommel = torsoAt(0.43);
    solid(body, [...section(pommel.T, pommel.B, pommel.halfW, { top: pommel.top, from: -0.6, to: 0.6, n: 4, grow: 1.08 }), ...section([pommel.T[0] + 0.02, 0.39], [pommel.T[0] - 0.05, 0.39], 0.1, { n: 2, from: -1.2, to: 1.2 }), [0.04, 1.665, 0.45], [-0.04, 1.665, 0.45]], LEATHER_DARK);
    const cantle = torsoAt(-0.02);
    solid(body, [...section(cantle.T, cantle.B, cantle.halfW, { top: cantle.top, from: -0.8, to: 0.8, n: 4, grow: 1.08 }), ...section([cantle.T[0] + 0.03, 0.02], [cantle.T[0] - 0.05, 0.02], 0.13, { n: 2, from: -1.3, to: 1.3 }), [0.1, 1.63, -0.05], [-0.1, 1.63, -0.05], [0.05, 1.655, -0.055], [-0.05, 1.655, -0.055]], LEATHER_DARK);
    // the flaps hanging over the cloth, and the girth under his belly behind the elbow
    for (const s of [-1, 1]) {
      const flap = [0.34, 0.06].flatMap((z) => {
        const t = torsoAt(z);
        return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 3, from: 1.05, to: 1.75, grow: 1.1 }).filter(([x]) => Math.sign(x) === s);
      });
      solid(body, [...flap, ...flap.map(([x, y, z]) => [x * 0.94, y, z])], tone(LEATHER, 0.92));
    }
    const girth = (z) => {
      const t = torsoAt(z);
      return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 7, grow: 1.025 });
    };
    solid(body, [...girth(0.4), ...girth(0.34)], tone(LEATHER, 0.8));
    // stirrup leathers and their irons
    for (const s of [-1, 1]) {
      strap(body, [s * 0.285, 1.36, 0.26], [s * 0.3, 1.0, 0.27], 0.035, 0.012, LEATHER_DARK, [s, 0, 0], true);
      strap(body, [s * 0.3, 1.0, 0.22], [s * 0.3, 1.0, 0.32], 0.03, 0.02, IRON, [0, 1, 0], true); // the tread
      strap(body, [s * 0.3, 1.0, 0.22], [s * 0.3, 1.1, 0.265], 0.018, 0.018, IRON, [s, 0, 0], true);
      strap(body, [s * 0.3, 1.0, 0.32], [s * 0.3, 1.1, 0.275], 0.018, 0.018, IRON, [s, 0, 0], true);
      // the breast strap, from the saddle's front round the point of the shoulder to the breast
      run(body, [[s * 0.2, 1.42, 0.5], [s * 0.2, 1.2, 0.78], [s * 0.1, 1.11, 0.92], [0, 1.09, 0.95]], 0.04, 0.012, LEATHER_DARK, (a, b) => [s * 0.7, 0, 0.7]);
    }
    // the crupper, from the cantle along the croup to under the tail
    run(body, [-0.06, -0.3, -0.5, -0.66, -0.8, -0.9].map((z) => [0, torsoAt(z).T[0] + 0.012, z]), 0.035, 0.012, LEATHER_DARK, [0, 1, 0]);
    // the bridle: crownpiece behind the ears, browband, cheekpieces down to the bit, a noseband round the nose
    for (const s of [-1, 1]) {
      run(head, [[s * 0.104, 1.6, 1.12], [s * 0.1, 1.82, 1.05], [s * 0.04, 1.915, 1.02], [0, 1.92, 1.02]], 0.026, 0.01, LEATHER_DARK, [s, 0.4, -0.2]);
      run(head, [[s * 0.104, 1.6, 1.12], [s * 0.08, 1.45, 1.27], [s * 0.072, 1.345, 1.355]], 0.024, 0.01, LEATHER_DARK, [s, 0, 0.2]);
      run(head, [[s * 0.112, 1.8, 1.1], [s * 0.06, 1.835, 1.13], [0, 1.845, 1.14]], 0.022, 0.01, cloth, [0, 0.6, 0.8]);
      // the bit's ring at the corner of his mouth
      solid(head, [...ringH(0, 0, 0, 0.02, 0.02, 6).map(([x, , z]) => [s * 0.072, 1.335 + x, 1.36 + z]), ...ringH(0, 0, 0, 0.02, 0.02, 6).map(([x, , z]) => [s * 0.082, 1.335 + x, 1.36 + z])], IRON, false);
    }
    const nose = (k) => {
      const [F, U, hw] = [lerp3([0, ...HEAD[2][0]], [0, ...HEAD[3][0]], k), lerp3([0, ...HEAD[2][1]], [0, ...HEAD[3][1]], k), HEAD[2][2] + (HEAD[3][2] - HEAD[2][2]) * k];
      return section([F[1], F[2]], [U[1], U[2]], hw, { top: 0.8, bot: 1.1, n: 7, grow: 1.07 });
    };
    solid(head, [...nose(0.55), ...nose(0.75)], LEATHER_DARK);
    // the reins: from the bit back along his neck to lie over it before the pommel
    for (const s of [-1, 1]) {
      strap(head, [s * 0.08, 1.335, 1.36], [s * 0.112, 1.44, 1.14], 0.026, 0.01, LEATHER, [s, 0, 0], true);
      strap(crest, [s * 0.112, 1.44, 1.14], [s * 0.125, 1.4, 0.92], 0.026, 0.01, LEATHER, [s, 0, 0], true);
      run(neck, [[s * 0.125, 1.4, 0.92], [s * 0.16, 1.38, 0.74], [s * 0.15, 1.5, 0.52], [s * 0.04, 1.6, 0.46]], 0.026, 0.01, LEATHER, [s, 0.3, 0], true);
    }
  } else if (halter) {
    // a rope halter: round the nose, up each cheek and over the poll, a throat-rope, and the lead hanging from the chin
    const nose = (k) => {
      const [F, U, hw] = [lerp3([0, ...HEAD[2][0]], [0, ...HEAD[3][0]], k), lerp3([0, ...HEAD[2][1]], [0, ...HEAD[3][1]], k), HEAD[2][2] + (HEAD[3][2] - HEAD[2][2]) * k];
      return section([F[1], F[2]], [U[1], U[2]], hw, { top: 0.8, bot: 1.1, n: 7, grow: 1.08 });
    };
    solid(head, [...nose(0.6), ...nose(0.75)], ROPE);
    for (const s of [-1, 1]) {
      run(head, [[s * 0.085, 1.5, 1.24], [s * 0.104, 1.62, 1.12], [s * 0.1, 1.82, 1.05], [s * 0.04, 1.915, 1.02], [0, 1.92, 1.02]], 0.026, 0.02, ROPE, [s, 0.3, 0]);
      strap(head, [s * 0.09, 1.62, 1.12], [0, 1.6, 1.07], 0.024, 0.02, ROPE, [s * 0.3, -1, 0], true);
    }
    if (halter !== 'tied') run(head, [[0, 1.37, 1.27], [0.01, 1.22, 1.29], [0.02, 1.08, 1.27], [0.02, 0.98, 1.24]], 0.03, 0.03, ROPE, [1, 0, 0], true);
  }

  // ----- one skin -----
  bake(rig);
  rig.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = HIDE;
  });
  const skin = skinFigure(rig, HIDE);
  skin.boundingSphere.set(new THREE.Vector3(0, 1.0, 0.1), 1.9);
  group.updateMatrixWorld(true);

  // ----- barding: put on the skin after her own vertices, which are kept as they are -----
  // Her own geometry (bare) is kept: no barding wears it again. A form (plate or mail) is one geometry of her own
  // vertices then the barding's, each barding vertex riding the joint its piece rides; a change of metal within a
  // form only paints those vertices again. The trim is her saddle cloth's color, drawn above with the rest.
  const bare = skin.geometry;
  const bardingBones = Object.fromEntries(Object.entries({ body, neck, crest, head }).map(([k, b]) => [k, skin.skeleton.bones.indexOf(b)]));
  const dressed = { mat: null, form: null, geo: null };
  function setBarding(mat = null) {
    const look = metalLook(mat);
    const id = look ? look.id : null;
    if (id === dressed.mat) return false; // the same: nothing is made, nothing is changed
    dressed.mat = id;
    if (!look) {
      dressed.geo?.dispose();
      dressed.geo = dressed.form = null;
      skin.geometry = bare;
      return true;
    }
    const form = look.mail ? 'mail' : 'plate';
    const drawing = bardingDrawing(form);
    if (dressed.form !== form) {
      dressed.geo?.dispose();
      dressed.geo = dressSkin(bare, drawing, bardingBones);
      dressed.form = form;
      skin.geometry = dressed.geo;
    }
    paintBarding(dressed.geo.attributes.color, bare.attributes.position.count, drawing, look, cloth);
    return true;
  }
  setBarding(barding);

  // ---------- idling ----------
  // Each horse keeps his own tempo and his own dice: the seed sets both.
  const dice = makeRng(seed * 131 + 7);
  const between = (a, b) => a + dice() * (b - a);
  const ease = (now, want, rate, dt) => now + (want - now) * (1 - Math.exp(-dt * rate));
  let t = dice() * 100;
  let bt = t; // the breath's own clock: it runs with t, and quicker while he is blown
  const breath = between(3.2, 4.4);
  const now = { graze: graze ? 1 : 0, dip: 0, rest: [0, 0], look: 0, tailLift: 0 };
  const want = { graze: now.graze, dip: 0, rest: [0, 0], look: 0 };
  let held = null;
  const lead = dice() < 0.5 ? -1 : 1; // the forefoot he puts forward to graze
  const timers = {
    head: between(2, 10), // next time the head goes down to sniff, or up from grazing
    look: between(3, 9),
    rest: between(4, 20),
    swish: between(1, 7),
    ears: [between(1, 6), between(1, 6)],
  };
  let swish = { t: 9, amp: 0, side: 1 };
  const earNow = [{ turn: 0, flick: 9 }, { turn: 0, flick: 9 }];
  const earWant = [0, 0];

  function schedule(dt) {
    for (const k of ['head', 'look', 'rest', 'swish']) timers[k] -= dt;
    if (timers.head <= 0) {
      if (graze) {
        // at grass: a long while cropping, then a little while with his head up, looking about
        want.graze = want.graze > 0.5 ? 0 : 1;
        timers.head = want.graze ? between(14, 34) : between(4, 9);
      } else {
        // stood about: now and then the head goes down to sniff the ground, or droops in a doze
        want.dip = want.dip > 0.5 || !dips ? 0 : 1;
        timers.head = want.dip ? between(1.5, 4) : between(7, 18);
      }
    }
    if (timers.look <= 0) {
      want.look = dice() < 0.35 ? 0 : between(-1, 1);
      timers.look = between(3, 9);
    }
    if (timers.rest <= 0) {
      // the weight shifted: one hind hoof rested on its toe, or square on all four again
      const r = dice();
      want.rest = r < 0.38 ? [1, 0] : r < 0.76 ? [0, 1] : [0, 0];
      timers.rest = between(12, 32);
    }
    if (timers.swish <= 0) {
      swish = { t: 0, amp: between(0.35, 0.6), side: dice() < 0.5 ? -1 : 1 };
      timers.swish = between(3.5, 11);
    }
    for (let i = 0; i < 2; i++) {
      timers.ears[i] -= dt;
      if (timers.ears[i] <= 0) {
        if (dice() < 0.55) earNow[i].flick = 0; // a quick flick, at a fly
        else earWant[i] = dice() < 0.4 ? 0 : between(-1, 1); // turned to a sound, or forward again
        timers.ears[i] = between(1.5, 7);
      }
    }
  }

  // going, his idling is put by: head up, square on all four, ears to the front, no swishing — and it comes back
  // to him CALM seconds after he has stood
  function quiet() {
    want.graze = 0;
    want.dip = 0;
    want.look = 0;
    want.rest[0] = want.rest[1] = 0;
    earWant[0] = earWant[1] = 0;
  }

  function update(dt, motion) {
    t += dt;
    bt += dt * (1 + 0.8 * gait.blow);
    const moving = stride(dt, motion);
    if (!moving && gait.w === 0 && gait.calm > 0) gait.calm -= dt;
    if (held) {
      Object.assign(want, { graze: held.graze ?? 0, dip: held.dip ?? 0, look: held.look ?? 0, rest: [held.rest === -1 ? 1 : 0, held.rest === 1 ? 1 : 0] });
    } else if (gait.calm > 0) {
      quiet();
    } else {
      schedule(dt);
    }
    now.graze = ease(now.graze, want.graze, 1.6, dt);
    now.dip = ease(now.dip, motion?.dip ?? want.dip, 1.8, dt);
    now.look = ease(now.look, motion?.look ?? want.look, 1.2, dt);
    for (let i = 0; i < 2; i++) now.rest[i] = ease(now.rest[i], want.rest[i], 1.4, dt);
    const g = now.graze;
    const up = 1 - g;

    // breathing: the barrel swells and settles (deeper and quicker while he is blown from a gallop)
    const b = Math.sin((bt * TAU) / breath);
    const heave = 1 + 2 * gait.blow;
    body.scale.set(1 + 0.012 * b * heave, 1 + 0.005 * b * heave, 1);
    // the weight on three legs: the rested side's hip lets down a little
    const [rl, rr] = now.rest;
    body.rotation.z = (rl - rr) * 0.028;
    body.position.y = 1.12 - 0.012 * Math.max(rl, rr);
    body.rotation.x = GRAZE.body * g; // the forehand let down a little to reach
    for (const leg of legs) {
      if (!leg.hind) {
        // grazing, he steps one forefoot forward a little to reach
        const fore = leg.side === lead; // the leading foot reaches forward, the other stays back under him
        leg.top.rotation.x = g * (fore ? -0.22 : 0.06);
        leg.mid.rotation.x = g * (fore ? 0.06 : -0.02);
        leg.low.rotation.x = g * (fore ? 0.16 : -0.04);
        continue;
      }
      const k = leg.side < 0 ? rr : rl;
      // the rested hind leg: the stifle eased forward, the hock let down and bent, the hoof tipped onto its toe
      leg.top.rotation.x = -0.1 * k;
      leg.mid.rotation.x = -0.3 * k;
      leg.low.rotation.x = 0.95 * k;
      leg.top.position.y = leg.top.userData.at[1] - 0.02 * k;
    }

    // the head: idle drift, a dip to sniff or doze, or down at the grass cropping
    const drift = Math.sin(t * 0.31 + seed) * 0.05 + Math.sin(t * 0.17 + seed * 2.3) * 0.04;
    const crop = g * Math.max(0, Math.sin(t * 7.5)) * 0.05; // each mouthful torn
    neck.rotation.set(0.04 + drift * up + now.dip * 0.42 + g * GRAZE.neck, now.look * 0.16 * up + g * 0.1 * Math.sin(t * 0.23 + seed), 0, 'YXZ');
    crest.rotation.set(drift * 0.6 * up + now.dip * 0.22 + g * GRAZE.crest, now.look * 0.24 * up, now.look * -0.06 * up, 'YXZ');
    head.rotation.set(-0.04 + drift * 0.5 - now.dip * 0.2 + g * GRAZE.head + crop, now.look * 0.3 * up, 0, 'YXZ');

    // the ears: pricked, turned toward a sound, flicked at a fly; laid a little back while he grazes
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      const e = earNow[i];
      e.turn = ease(e.turn, held ? 0 : earWant[i], 6, dt);
      e.flick += dt;
      const flick = e.flick < 0.3 ? Math.sin((e.flick / 0.3) * Math.PI) : 0;
      ears[i].rotation.set(-0.15 + 0.35 * g + 0.25 * flick, s * (e.turn * 0.9) + now.look * 0.25, s * (0.12 * flick));
    }

    // the tail: hanging easy, swaying a hair; now and then a swish from side to side, the end lagging the root
    swish.t += dt;
    const fade = Math.max(0, 1 - swish.t / 1.6);
    const w = swish.amp * fade * fade;
    dock.rotation.x = -0.06 * w - 0.03;
    dock.rotation.z = swish.side * Math.sin(swish.t * 7) * w * 0.4;
    tail.rotation.z = Math.sin(t * 0.7 + seed) * 0.025 + swish.side * Math.sin(swish.t * 7 - 0.5) * w;
    tailEnd.rotation.z = Math.sin(t * 0.7 + seed - 0.6) * 0.03 + swish.side * Math.sin(swish.t * 7 - 1.2) * w * 1.2;
    tail.rotation.x = -0.05 * w;

    if (gait.w > 0) going(dt);
    else if (gait.dirty) stood();
    keepSaddle();
  }

  // ---------- going ----------
  // His legs are set by where his hooves are, not swung by a clock. A hoof is put down on the ground and left
  // there — carried back under him as he goes on over it — until its turn to be picked up; then it is carried
  // forward through the air to where it will come down, and each leg is bent to reach its hoof: a fore leg at the
  // knee, a hind at the hock (a two-bone reach, as the player's legs are solved). The stride's clock is counted
  // off by the ground he covers, so a hoof on the ground never slides. His body rides on the legs that are down:
  // a fore leg on the ground is kept straight, as a horse's is, and the forehand is let down as far as it must be
  // for the hooves to reach the ground (the walk's and the trot's rise and fall come of it).
  const BODY = new THREE.Vector3(...PLACE(0, 1.12, 0)); // the body's joint as he stands (the rig's frame)
  const SEAT = new THREE.Vector3(...PLACE(0, 1.56, 0.16)); // the saddle's seat as he stands
  const seatOnBody = SEAT.clone().sub(BODY);
  const seatNow = new THREE.Vector3();
  const saddle = { lift: 0, sway: 0, surge: 0, pitch: 0, roll: 0 };
  const CALM = 3; // seconds stood before his idling comes back to him
  const SQUARE = 0.045; // a hoof this near its place as he stands is square (drawing measure)
  const GIVE = 0.06; // how far a fore leg's top may sink into the shoulder before the forehand must come down
  const RISE = 2.5; // how fast the body comes back up to its carriage when the legs let it (drawing measure a second)
  const SCAPULA = { fore: [0.38, 0.2], hind: [0.28, 0.15] }; // the leg's top carried with its hoof (share, at most)
  const SOFT = 0.05; // the last of a leg's length eased into as it straightens in the air (drawing measure)
  const BREAKOVER = 0.09; // seconds a hoof takes to roll over its toe before it leaves the ground
  const LAND_EASE = 12; // how quickly a hoof in the air takes up a new place to come down (a second)
  const landNow = new THREE.Vector3();
  const m1Now = new THREE.Vector3();
  const SWING_EASE = 0.8; // how much of the ground's going a hoof keeps as it leaves it and takes up as it meets it

  const feet = legs.map((leg, i) => {
    const x = leg.top.userData.at[0];
    leg.toe = new THREE.Vector3(...PLACE(x, 0, leg.hind ? -0.73 : 0.756));
    leg.heel = new THREE.Vector3(...PLACE(x, 0, leg.hind ? -0.858 : 0.624));
    // swung fore and aft first, then the whole leg leaned out: with nothing leaned (z and y both 0, as ever while
    // he idles) this is the same turn as the order he was built with
    leg.top.rotation.order = 'ZXY';
    const root = leg.top.position.clone();
    const knee = leg.mid.position; // the knee (hock) from the leg's top
    const fet = leg.low.position; // the fetlock from the knee
    const F0 = root.clone().add(knee).add(fet);
    return {
      leg,
      i,
      fore: !leg.hind,
      root, // the leg's top as he stands
      onBody: root.clone().sub(BODY), // where that is on his body
      a: knee.length(),
      b: fet.length(),
      phi1: Math.atan2(knee.z, -knee.y), // each bone's lean forward from plumb, as he stands
      phi2: Math.atan2(fet.z, -fet.y),
      toeToFet: [F0.y - leg.toe.y, F0.z - leg.toe.z], // the fetlock from the toe (y, z), as he stands
      N: leg.toe.clone(), // where the toe stands when he stands square
      down: true, // on the ground
      k: 1, // how far through its time down, or in the air (0…1)
      hold: true, // down and square, staying put while the others come square
      toe: leg.toe.clone(), // where the toe is now
      from: leg.toe.clone(), // where it was picked up from (carried with the ground)
      target: new THREE.Vector3(), // where it will come down
      psi: 0, // the hoof's turn: + rolled over its toe, its sole to the back
      psiFrom: 0,
      p0: leg.toe.clone(), // where it left the ground, as it was under him then
      m0: new THREE.Vector3(), // and the ground's way under it then, over its time in the air
      m1: new THREE.Vector3(), // the ground's way under where it will come down, over its time in the air
      at: root.clone(), // the leg's top now
      F: new THREE.Vector3(), // the fetlock, where it is wanted
      th: [0, 0, 0], // the joints' turns that put it there
      soft: 0, // how far its straightening is eased (0 on the ground, where the hoof must be reached exactly)
      lean: 0, // and the leg's lean out to the side
    };
  });
  const FORE_Z = feet[0].root.z;
  const HIND_Z = feet[2].root.z;
  const SPAN = FORE_Z - HIND_Z; // from the fore legs' tops to the hind's

  const gait = {
    w: 0, // how far he is going: 0 stood (all idling), 1 going (all gait)
    dirty: false, // the gait has had his joints, and they have not been put back
    phase: 0, // the stride's clock, in strides
    v: 0, // his speed and turn, eased: what the gait is chosen by
    turn: 0,
    f: 0, // strides a second, now
    speed: 0, // and the speed and turn he was last told
    turnRate: 0,
    calm: 0,
    blow: 0, // blown from a gallop: 0 … 1
    Sf: 0, // how far the forehand and the quarters are let down below their carriage for the hooves to reach
    Sh: 0,
    df: 0, // the gait's own carriage of the forehand and quarters, before that
    dh: 0,
    pitchLag: 0,
    mix: { stride: 0, duty: 0, beats: [0, 0, 0, 0], lift: [0, 0], flex: [0, 0], roll: 0, crouch: [0, 0], rock: 0, bounce: 0, nod: 0, neck: 0, reach: 0, tail: 0 },
  };
  const idleBody = { y: 0, rx: 0, rz: 0 };
  const tmp = new THREE.Vector3();
  const lerp = (a, c, k) => a + (c - a) * k;
  const clamp = (x, a, c) => Math.min(c, Math.max(a, x));
  const frac = (x) => x - Math.floor(x);
  const wrapHalf = (x) => x - Math.round(x);
  const square = (ft) => ft.down && Math.hypot(ft.toe.x - ft.N.x, ft.toe.z - ft.N.z) < SQUARE;

  // the gait at speed v (backing when v is under 0), blended across a change: into gait.mix
  const MIX_ONE = ['roll', 'rock', 'bounce', 'nod', 'neck', 'reach', 'tail'];
  function addRow(row, from, v, w) {
    const m = gait.mix;
    const k = clamp((v - from) / (row.to - from), 0, 1);
    m.stride += w * lerp(row.stride[0], row.stride[1], k);
    m.duty += w * lerp(row.duty[0], row.duty[1], k);
    for (let i = 0; i < 4; i++) m.beats[i] += w * row.beats[i];
    for (let i = 0; i < 2; i++) {
      m.lift[i] += w * row.lift[i];
      m.flex[i] += w * row.flex[i];
      m.crouch[i] += w * row.crouch[i];
    }
    for (const key of MIX_ONE) m[key] += w * row[key];
  }
  function gaitAt(v) {
    const m = gait.mix;
    m.stride = m.duty = 0;
    m.beats.fill(0);
    m.lift.fill(0);
    m.flex.fill(0);
    m.crouch.fill(0);
    for (const key of MIX_ONE) m[key] = 0;
    const s = Math.abs(v);
    if (v < 0) {
      const w = smoothstep(s, 0, 0.3);
      addRow(GAITS[0], 0, s, 1 - w);
      addRow(BACK, 0, s, w);
      return m;
    }
    let i = 0;
    while (i < GAITS.length - 1 && s > GAITS[i].to + BAND) i++;
    const w = i < GAITS.length - 1 ? smoothstep(s, GAITS[i].to - BAND, GAITS[i].to + BAND) : 0;
    addRow(GAITS[i], i ? GAITS[i - 1].to : 0, s, 1 - w);
    if (w > 0) addRow(GAITS[i + 1], GAITS[i].to, s, w);
    return m;
  }

  // the ground under him carried back as he goes forward dz and turns yaw: what is fixed on the ground, in his frame
  function carry(p, dz, yaw) {
    p.z -= dz;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const x = p.x * c - p.z * s;
    p.z = p.x * s + p.z * c;
    p.x = x;
  }
  // the ground's way under a point p of his frame over `seconds`, as he goes v and turns `turn` (a second)
  function ground(p, v, turn, seconds, out) {
    return out.set(-p.z * turn * seconds, 0, (p.x * turn - v / S) * seconds);
  }
  // the fetlock, for a toe at `toe` with the hoof rolled psi over it
  function fetlock(ft, toe, psi, out) {
    const [y, z] = ft.toeToFet;
    const c = Math.cos(psi);
    const s = Math.sin(psi);
    return out.set(toe.x, toe.y + y * c - z * s, toe.z + y * s + z * c);
  }
  // how high the leg's top may stand over the fetlock F and still reach it, the leg straight
  function reachY(ft, F) {
    const dx = ft.at.x - F.x;
    const dz = ft.at.z - F.z;
    const L = (ft.a + ft.b) * (ft.fore ? 0.998 : 0.985);
    const h2 = L * L - dx * dx - dz * dz;
    return F.y + (h2 > 0 ? Math.sqrt(h2) : 0);
  }

  function lift(ft) {
    ft.down = false;
    ft.hold = false;
    ft.k = 0;
    ft.from.copy(ft.toe);
    ft.psiFrom = ft.psi;
    ft.p0.copy(ft.toe);
    ft.m0.set(0, 0, 0);
  }
  function land(ft, weight) {
    ft.down = true;
    ft.hold = false;
    ft.k = 0;
    ft.toe.set(ft.target.x, 0, ft.target.z);
    ft.psi = 0;
    if (onStep) onStep(weight, ft.fore);
  }

  // The stride: carry the ground under him, choose the gait, move each hoof on through its time down or in the
  // air. Returns whether he is going (or turning) at all.
  function stride(dt, motion) {
    const v = motion?.speed ?? 0;
    const turn = motion?.turn ?? 0;
    const moving = Math.abs(v) > 0.02 || Math.abs(turn) > 0.02;
    if (!moving && gait.w === 0) return false; // stood, as ever: the gait has nothing to do

    const m = gaitAt(gait.v);
    if (gait.w === 0) {
      // setting off from a stand: every hoof down where it stands, the stride's clock put where a hind hoof
      // is first to lift (a horse moves off from behind)
      gait.phase = m.beats[0] + 0.001;
      for (const ft of feet) {
        ft.toe.copy(ft.N);
        ft.down = true;
        ft.hold = false;
        ft.psi = 0;
        const p = frac(gait.phase - m.beats[ft.i]);
        if (p < m.duty) ft.k = p / m.duty;
        else {
          lift(ft);
          ft.k = (p - m.duty) / (1 - m.duty);
        }
      }
    }
    gait.v = ease(gait.v, v, 5, dt);
    gait.turn = ease(gait.turn, turn, 6, dt);
    gaitAt(gait.v);
    const D = m.duty;

    // the ground under him, carried back
    const dz = (v * dt) / S;
    const yaw = turn * dt;
    for (const ft of feet) {
      if (ft.down) carry(ft.toe, dz, yaw);
      else carry(ft.from, dz, yaw);
    }

    // how many strides a second: by the ground passing under his hooves, never slower than STEP_MIN while he
    // goes; stood, SETTLE while any hoof is not yet square under him, else none
    const travel = Math.hypot(v, 0.6 * turn);
    let f;
    if (moving) f = Math.max(travel / m.stride, STEP_MIN);
    else f = feet.every(square) ? 0 : SETTLE;
    gait.f = f;
    gait.speed = v;
    gait.turnRate = turn;
    gait.phase += f * dt;
    const weight = moving ? Math.min(1, 0.15 + (0.85 * Math.abs(v)) / 14) : 0.1;

    for (const ft of feet) {
      const want = frac(gait.phase - m.beats[ft.i]); // where in its stride this hoof should be
      const now = ft.down ? ft.k * D : D + ft.k * (1 - D); // and where it is
      const late = wrapHalf(want - now); // + behind its beat: it hurries a little to catch it up
      if (ft.down) {
        if (ft.hold) continue;
        ft.k += ((f * dt) / D) * clamp(1 + 1.5 * late, 0.6, 1.6);
        // left too far behind (or before) the leg's top, it is picked up whatever the clock says
        const over = moving && Math.hypot(ft.at.x - ft.toe.x, ft.at.z - ft.toe.z) > (ft.a + ft.b) * 0.92;
        if (ft.k >= 1 || over) {
          if (!moving && square(ft)) {
            ft.k = 1;
            ft.hold = true;
          } else {
            lift(ft);
            ground(ft.p0, v, turn, ((1 - D) / f) * SWING_EASE, ft.m0);
            aim(ft, f, v, turn, D, ft.target, 1);
            ground(ft.target, v, turn, ((1 - D) / f) * SWING_EASE, ft.m1);
          }
        }
      } else {
        ft.k += ((f * dt) / (1 - D)) * clamp(1 + 3 * late, 0.5, 2.2);
        if (ft.k >= 1) {
          ft.k = 1;
          land(ft, weight);
        }
      }
    }

    // where each hoof is now, and how it is rolled
    const fore = (ft) => (ft.fore ? 0 : 1);
    for (const ft of feet) {
      if (ft.down) {
        // rolling over the toe as it is about to leave the ground: over the stance's last BREAKOVER seconds (but
        // from no earlier than a fifth of the way through it, at the gallop's short stance)
        const from = f > 0 ? clamp(1 - (BREAKOVER * f) / D, 0.2, 0.55) : 0.55;
        ft.psi = ft.hold ? 0 : m.roll * smoothstep(ft.k, from, 1) * Math.min(1, gait.f / 1.2);
        continue;
      }
      // from where it left the ground to where it will come down: a curve under him that leaves the ground and
      // meets it again going as the ground goes, so the hoof neither skids off nor skids on. Where it will come
      // down is followed a moment behind, so a sudden stop or start or turn moves it smoothly, never at a jump.
      const r = 1 - Math.exp(-dt * LAND_EASE);
      ft.target.lerp(aim(ft, f, v, turn, D, landNow, 1), r);
      ft.m1.lerp(ground(landNow, v, turn, ((1 - D) / f) * SWING_EASE, m1Now), r);
      const u = ft.k;
      const reach = Math.hypot(ft.target.x - ft.from.x, ft.target.z - ft.from.z);
      const big = clamp(reach / 0.45, 0.35, 1); // a short step is a low one
      const u2 = u * u;
      const u3 = u2 * u;
      const h00 = 2 * u3 - 3 * u2 + 1;
      const h10 = u3 - 2 * u2 + u;
      const h01 = 3 * u2 - 2 * u3;
      const h11 = u3 - u2;
      ft.toe.x = h00 * ft.p0.x + h10 * ft.m0.x + h01 * ft.target.x + h11 * ft.m1.x;
      ft.toe.z = h00 * ft.p0.z + h10 * ft.m0.z + h01 * ft.target.z + h11 * ft.m1.z;
      // up off the ground gently (a leg straight under him cannot snatch its hoof up), highest early, down to it
      ft.toe.y = m.lift[fore(ft)] * big * Math.sin(Math.PI * Math.pow(u, 0.85)) * smoothstep(u, 0, 0.3);
      // folded up under him, then let out to reach, the toe a little up as it comes down
      const up = smoothstep(u, 0, 0.3);
      const out = smoothstep(u, 0.4, 0.92);
      ft.psi = lerp(ft.psiFrom, m.flex[fore(ft)] * big, up) * (1 - out) - 0.08 * out * (1 - smoothstep(u, 0.92, 1));
    }

    // the gait's own carriage of the body: crouched, rocked fore and aft, the quarters sprung
    const rock = Math.cos(TAU * (gait.phase - m.beats[1] - D / 2)); // the forehand lowest as the leading fore bears
    const spring = 0.5 + 0.5 * Math.cos(2 * TAU * (gait.phase - m.beats[3] - D / 2));
    gait.df = -m.crouch[0] - m.rock * rock;
    gait.dh = -m.crouch[1] + m.rock * rock * 0.5 - m.bounce * spring;

    // blown: a while at the gallop, and it takes a while to pass
    const s = Math.abs(v);
    if (s > 9) gait.blow = Math.min(1, gait.blow + (dt * (s - 9)) / 40);
    else gait.blow = Math.max(0, gait.blow - dt / 25);

    // (taken up the quicker the faster he is asked to go: half done, a planted hoof would be seen to slide)
    if (moving || f > 0) gait.w = Math.min(1, gait.w + dt * (5 + 3 * Math.abs(v)));
    else gait.w = Math.max(0, gait.w - dt * 2.5);
    if (moving) gait.calm = CALM;
    return moving;
  }

  // where a hoof in the air will come down: the spot on the ground that will be under its place as he stands by
  // the middle of its next time down, as far as he will have gone and turned by then
  // (`k` 1: where it comes down as it will be under him then, rather than as it is from him now)
  function aim(ft, f, v, turn, D, out = ft.target, k = ft.k) {
    const remain = (1 - k) * (1 - D) + D / 2; // strides till then
    const ahead = f > 0 ? remain / f : 0; // seconds
    const yaw = turn * ahead;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    return out.set(ft.N.x * c + ft.N.z * s, 0, -ft.N.x * s + ft.N.z * c + (v * ahead) / S);
  }

  // the body set on the gait's carriage, less what it is let down by (Sf, Sh), leaned into the turn; and every
  // leg's top found on it, carried a little with its hoof (the shoulder blade's swing, the thigh's)
  function placeBody(roll) {
    const w = gait.w;
    const df = gait.df - gait.Sf;
    const dh = gait.dh - gait.Sh;
    const pitch = Math.atan2(dh - df, SPAN); // + the forehand lower: nose down
    const y0 = dh + ((df - dh) * -HIND_Z) / SPAN; // at the body's joint
    body.position.y = idleBody.y + w * (y0 + BODY.y * (Math.cos(roll) - 1));
    body.position.x = w * -(BODY.y + y0) * Math.sin(roll); // leaned about the ground, his hooves where they are
    body.rotation.x = idleBody.rx + w * pitch;
    body.rotation.z = idleBody.rz + w * roll;
    body.updateMatrix();
    for (const ft of feet) {
      const [share, most] = ft.fore ? SCAPULA.fore : SCAPULA.hind;
      const swing = clamp((ft.toe.z - ft.N.z) * share, -most, most);
      tmp.copy(ft.onBody);
      tmp.z += swing;
      tmp.y += (swing * swing) / 1.0; // round an arc from the top of the shoulder blade
      ft.at.copy(tmp).applyMatrix4(body.matrix);
      ft.at.lerp(ft.root, 1 - w);
    }
    return pitch;
  }

  // a leg bent to put its toe at ft.toe, the hoof rolled ft.psi, from its top at ft.at: knee forward for a fore
  // leg, hock back for a hind. The whole leg leans out in one plane through its top, the toe in that plane too.
  function solve(ft) {
    const lean = Math.atan2(ft.toe.x - ft.at.x, ft.at.y - ft.toe.y);
    ft.lean = lean;
    // the toe, and the fetlock over it, in the leg's own plane: up that plane, and forward
    const up = -(ft.toe.x - ft.at.x) * Math.sin(lean) + (ft.toe.y - ft.at.y) * Math.cos(lean);
    const [y, z] = ft.toeToFet;
    const c = Math.cos(ft.psi);
    const s = Math.sin(ft.psi);
    const drop = -(up + y * c - z * s); // plumb down the plane to the fetlock
    const dz = ft.toe.z - ft.at.z + y * s + z * c;
    const { a, b } = ft;
    let d = Math.hypot(drop, dz);
    // in the air, a leg let out toward a hoof beyond its reach straightens smoothly into it, never with a snap at
    // the last (a straight leg's knee is quickest at the very end): the last SOFT of its length eased in
    const soft = SOFT * ft.soft;
    const knee = a + b - soft;
    if (soft > 0 && d > knee) d = knee + soft * (1 - Math.exp((knee - d) / soft));
    d = clamp(d, Math.abs(a - b) + 1e-4, (a + b) * 0.9999);
    const toward = Math.atan2(dz, drop); // the line from the top to the fetlock: its lean forward from plumb
    const bend = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
    const phi1 = ft.fore ? toward + bend : toward - bend;
    const ky = -a * Math.cos(phi1);
    const kz = a * Math.sin(phi1);
    const phi2 = Math.atan2(d * Math.sin(toward) - kz, -(-d * Math.cos(toward) - ky));
    ft.th[0] = ft.phi1 - phi1;
    ft.th[1] = ft.phi2 - phi2 - ft.th[0];
    ft.th[2] = ft.psi - (ft.phi2 - phi2);
  }

  const Fland = new THREE.Vector3();
  // the gait laid over his idling, by how far he is going
  function going(dt) {
    const m = gait.mix;
    const w = gait.w;
    gait.dirty = true;
    idleBody.y = body.position.y;
    idleBody.rx = body.rotation.x;
    idleBody.rz = body.rotation.z;
    // leaned into a turn, the more the faster he goes
    const roll = clamp(-gait.turn * Math.abs(gait.v) * 0.014, -0.12, 0.12);

    // let the body down as far as the hooves on the ground need, and no further; come back up as they let it
    for (const ft of feet) fetlock(ft, ft.toe, ft.psi, ft.F);
    placeBody(roll);
    let lo = -Infinity; // the forehand must come down at least this much more (or a hoof would hang)
    let hi = Infinity; // and no more than this (or a fore leg on the ground would bend at the knee)
    let loH = -Infinity;
    for (const ft of feet) {
      let F = ft.F;
      let share = 1;
      if (!ft.down) {
        // a hoof about to come down counts already, more as it nears the ground
        share = smoothstep(ft.k, 0.6, 1);
        if (share === 0) continue;
        F = fetlock(ft, ft.target, 0, Fland);
      }
      const gap = ft.at.y - reachY(ft, F);
      if (ft.fore) {
        lo = Math.max(lo, (gap - GIVE) * share);
        if (ft.down) hi = Math.min(hi, gap);
      } else loH = Math.max(loH, gap * share);
    }
    const back = (S0) => clamp(-S0, -RISE * dt, RISE * dt); // toward the gait's own carriage
    // (the forehand comes down at once as far as a hoof needs, but rises no quicker than RISE: a fore leg on the
    // ground left a little slack meanwhile rides up in the shoulder, below)
    const dSf = Math.max(lo, -RISE * dt, Math.min(back(gait.Sf), hi));
    gait.Sf = clamp(gait.Sf + dSf, -0.03, 0.4);
    gait.Sh = clamp(gait.Sh + Math.max(back(gait.Sh), loH), 0, 0.4);
    const pitch = placeBody(roll);

    // a fore leg on the ground stands straight: its top sinks into the shoulder as far as it must, or — with the
    // forehand let down for the other fore leg — rides up in it (the chest hangs between the shoulder blades), and
    // past that the shoulder blade swings it further from its hoof, to stand straight still rather than bend at
    // the knee under him. So it goes on a moment after the hoof leaves the ground, and the sinking comes on as it
    // reaches to come down.
    for (const ft of feet) {
      const after = ft.down ? 1 : 1 - smoothstep(ft.k, 0, 0.35);
      const bear = ft.down ? 1 : Math.max(after, smoothstep(ft.k, 0.5, 1));
      if (ft.fore) {
        if (!ft.down) fetlock(ft, ft.toe, ft.psi, ft.F);
        const gap = reachY(ft, ft.F) - ft.at.y;
        ft.at.y += (clamp(gap, -1.5 * GIVE, 0) * bear + clamp(gap, 0, GIVE) * after) * w;
        if (gap > GIVE && after > 0) {
          const L = (ft.a + ft.b) * 0.998;
          const h = ft.at.y - ft.F.y;
          const dx = ft.at.x - ft.F.x;
          const dz = ft.at.z - ft.F.z;
          const want = Math.sqrt(Math.max(0, L * L - h * h - dx * dx));
          const more = clamp(want - Math.abs(dz), 0, 0.14);
          ft.at.z += more * Math.tanh(dz / 0.1) * w * after;
        }
      }
      ft.soft = ft.down ? 0 : 1 - smoothstep(ft.k, 0.8, 1);
      solve(ft);
      const sh = ft.th;
      const { top, mid, low } = ft.leg;
      top.position.set(ft.root.x, ft.fore ? ft.root.y : top.position.y, ft.root.z).lerp(ft.at, w);
      top.rotation.x += (sh[0] - top.rotation.x) * w;
      top.rotation.z = ft.lean * w;
      mid.rotation.x += (sh[1] - mid.rotation.x) * w;
      low.rotation.x += (sh[2] - low.rotation.x) * w;
    }

    // the head and neck: nodding at the walk, held still at the trot against the body's rise and fall, swung with
    // the canter's rocking, let out and down at speed; turned into a turn
    gait.pitchLag = ease(gait.pitchLag, pitch, 7, dt);
    const steady = Math.max(0, -m.neck);
    const swings = Math.max(0, m.neck);
    const fall = gait.df - gait.Sf; // how far the forehand is let down
    const nod = m.nod * Math.cos(2 * TAU * (gait.phase - m.beats[1] - 0.05));
    const look = clamp(gait.turn * 0.35, -0.35, 0.35) * Math.min(1, 0.4 + Math.abs(gait.v) / 3);
    neck.rotation.x += w * (m.reach + nod + steady * (fall / 0.6 - pitch) - swings * 1.6 * gait.pitchLag);
    crest.rotation.x += w * m.reach * 0.25;
    head.rotation.x += w * -m.reach * 0.8;
    neck.rotation.y += w * look * 0.35;
    crest.rotation.y += w * look * 0.45;
    head.rotation.y += w * look * 0.4;
    // the ears pricked to the front, and toward a turn
    for (let i = 0; i < 2; i++) {
      const e = ears[i].rotation;
      e.set(lerp(e.x, 0.2, w), lerp(e.y, look * 0.5, w), lerp(e.z, 0, w), e.order);
    }
    // the tail lifted from the dock, its hair streaming
    dock.rotation.x += w * m.tail;
    tail.rotation.x += w * m.tail * 0.7;
    tailEnd.rotation.x = w * m.tail * 0.5; // (the idling never turns it this way)
    tail.rotation.z += w * Math.sin(t * 9) * 0.06 * m.tail;
    tailEnd.rotation.z += w * Math.sin(t * 14 - 0.8) * 0.14 * m.tail;
  }

  // stood again and his joints his own: what the gait moved that the idling does not set, put back as built
  function stood() {
    gait.dirty = false;
    gait.Sf = gait.Sh = gait.pitchLag = 0;
    body.position.x = 0;
    body.position.z = 0;
    tailEnd.rotation.x = 0;
    for (const ft of feet) {
      ft.leg.top.position.x = ft.root.x;
      ft.leg.top.position.z = ft.root.z;
      if (ft.fore) ft.leg.top.position.y = ft.root.y;
      ft.leg.top.rotation.z = 0;
      ft.toe.copy(ft.N);
      ft.down = ft.hold = true;
      ft.k = 1;
      ft.psi = 0;
    }
  }

  // where the saddle's seat has gone, from the body as it now stands
  function keepSaddle() {
    body.updateMatrix();
    seatNow.copy(seatOnBody).applyMatrix4(body.matrix);
    saddle.lift = (seatNow.y - SEAT.y) * S;
    saddle.sway = seatNow.x * S;
    saddle.surge = (seatNow.z - SEAT.z) * S;
    saddle.pitch = body.rotation.x;
    saddle.roll = body.rotation.z;
  }

  update(0);
  for (let i = 0; i < 4; i++) update(0.5); // settled: not every horse starts in the same pose

  return {
    group,
    update,
    saddle,
    // which hooves are on the ground (the order of legs): for dust, a test
    get stance() {
      return feet.map((ft) => ft.down);
    },
    hold(pose) {
      held = pose;
      if (pose) {
        // set down in it at once
        now.graze = want.graze = pose.graze ?? 0;
        now.dip = want.dip = pose.dip ?? 0;
        now.look = want.look = pose.look ?? 0;
        now.rest = [pose.rest === -1 ? 1 : 0, pose.rest === 1 ? 1 : 0];
        swish = { t: 9, amp: 0, side: 1 };
        update(0);
      }
    },
    get grazing() {
      return now.graze > 0.5;
    },
    setBarding,
    get barding() {
      return dressed.mat;
    },
    parts: { body, neck, crest, head, ears, dock, tail, tailEnd, legs, skin },
  };
}
