import * as THREE from 'three';
import { makeRng } from '../meshUtils.js';

// THE CROWD — src/scene/martia/crowd.js. Owner: PEOPLE (the crowd builder). LAZY: part of the one Martia chunk.
// "Lots of people walking" (master design §7; docs/martia/briefs/people-crowd.md; the lead's rulings R8 and R29): every walker
// of the city on the plan's LANES. One skinned batch for the distant street.
// No colliders or pathfinding. As they approach, the nearest walkers wear the detailed wardrobe.
//
//   createCrowd({ parent, lanes, seed, max = 150, mode = CROWD_MODE, pause, nearby }) → crowd, or a Promise of it
//     nearby   OPTIONAL close-up models for walkers. The lane simulation and
//              distant mesh remain independent of wardrobe and texture loading.
//     pause    OPTIONAL async function: given one, createCrowd answers a Promise of the crowd and awaits
//              pause('crowd') about every 5 walkers it makes, so a city built in slices never spends one slice
//              on the whole crowd (RULINGS R34; the integration). None: the crowd itself, made at once.
//     parent   the group the crowd's one object is put under: the city's UNTURNED group (WORLD coordinates);
//              none: the caller adds `crowd.object` itself
//     lanes    WORLD segments { id, ax, az, bx, bz, half, busy, links: { a: [id…], b: [id…] } } — the city turns
//              the plan's LANES into these. `links.a` are the lanes met at the end (ax, az), `links.b` at (bx, bz);
//              a linked lane is entered at whichever of ITS ends lies nearer the junction. A band is the
//              rectangle within `half` of the segment (its round ends count only where two lanes join).
//     seed     a number: the crowd's own streams of chance (its looks, and its walking) — drawn from nothing else
//     max      the most walkers there may be (at most 150; the fallback holds at most 60)
//     mode     'skin' (one SkinnedMesh, its bones in three's float texture) or 'cpu' (the fallback: one plain mesh
//              posed on the CPU, at most 60 walkers). Leave it out: CROWD_MODE, the one flag, decides.
//   crowd = {
//     object          the Group named 'martia-crowd' put under `parent`, holding the batch and close-ups; NULL when there is
//                     nothing to walk on (no lanes, or max 0) — the city then neither adds nor steps it
//     update(dt, him, hour, on)
//                     him = { x, z, speed, r? } (WORLD; r: his reach beyond his own point — 1.6 while he rides,
//                     absent or 0 on foot: walkers step aside at r + 1.2 + 0.5 × his speed and are never left
//                     within 0.75 + r of him, RULINGS R33); hour
//                     0…24 as the sky shows it; on false hides the lot and
//                     steps nothing (the city passes on = his gap to the CITY rect is under 40: RULINGS R29);
//                     so does a him that is missing or not finite. dt is clamped to 0…0.25.
//                     Everything moves by `dt` alone; chance comes only from the crowd's own seeded streams.
//     stats()         → { mode, walkers, shown, want, posed, triangles (drawn now), trianglesBuilt, perWalker,
//                         bones, boneSide, calls, deals, redeals, redealNearest, farthestPosed, lanes }
//     walkers()       → [{ slot, shown, x, z, yaw, lane (its id), laneIndex, s, off, dir, speed, busy, id, kind,
//                         woman, carry, legLength, tris }] — a plain reading for the benches and the smoke
//                     (where each walker is now; `id` is who he is, `slot` where he is drawn)
//     dispose()       takes the object out of `parent` and frees what it made
//   }
//
// HOW IT HOLDS what the design asks (DESIGN §7; the brief):
//   · ONE mesh, one draw call: walker k owns bones 7k…7k+6 (hips, chest, head, legs, arms) and a fixed slot of
//     the vertex buffer, every slot the same size (TRIS_PER_WALKER triangles, the spare made of zero-area
//     triangles), so a walker can be MOVED to another slot (its look goes with it) and the draw range can cut
//     the crowd at any walker. ≤ 150 walkers × 160 = 24,000 triangles. frustumCulled false, castShadow false.
//     The bones are not Object3Ds: their matrices are written straight into the skeleton's own array (the float
//     texture three uploads), so nothing of the crowd joins the scene graph's matrix walk. The skin is RIGID:
//     every vertex rides one bone, and the material's shader reads one bone matrix a vertex, not three's four.
//   · THEY LIVE WHERE HE IS: the first deal (as the crowd comes on, or after he is set down elsewhere) puts every
//     walker on a lane within DEAL_R (90) of him, weighted by lane.busy along the lane's length; a walker more
//     than REDEAL_R (110) off is dealt again OUT OF HIS SIGHT — never nearer him than SIGHT_R (70), on a lane
//     within 90 of him, walking toward him. ("Round a corner" would need the walls: the crowd reads none, so it
//     takes only "beyond 70".) At a lane's end a walker takes one of its links (chosen as he comes onto the
//     lane), weighted by busy SQUARED (so the Strip keeps its walkers: a man on a street that meets the Strip
//     mostly turns onto it), a little more for going straight on, DRAW_IN times more for one leading toward
//     him while the walker is farther than DRAW_R off (so the crowd comes in to where he can see it), never
//     straight back unless the end is a dead end, where he turns round. He rounds the corner where his own line
//     on the one lane meets his own line on the next, so walkers turning together come round in file.
//   · THEY KEEP TO THEIR BANDS: each walks a line offset to his right of the lane's middle (so the two ways pass),
//     follows a slower walker ahead rather than walking into him, keeps a clear SIDE_GAP from one abeam of him
//     (and where there is no room beside, the one behind drops back), and steps
//     aside from HIM at 1.2 + 0.5 × his speed (slowing, waiting and at last turning back where the band is too
//     narrow to give him room); no walker is ever left within MIN_GAP (0.75, + r while he rides) of him: one that would be is pushed
//     along his own band out of the way, and turns to walk off if that pushes him backward.
//   · DENSITY BY THE CLOCK (crowdCount, pure): all of them from 11 to 23, NIGHT_SHARE (never under 40) from 23 to
//     7, rising evenly from 7 to 11. It is the mesh's draw range: the walkers shown are the first slots (one who
//     goes is swapped to the tail; one who comes is dealt into the slot after the last). When the clock wants
//     fewer, the farthest from him are "on their way home": they take the turnings that lead away from him and
//     are gone only once beyond 70, the farthest first — so the nearest stay, and none vanishes in his sight
//     (the evening thins over a few minutes of the real clock, as the sky's hour runs); one who comes on is
//     dealt beyond 70 (and his lane's half) first. Never a scale of 0.
//   · Walkers beyond POSE_R (140) are not posed. They walk in step with the ground they cover: the stance foot
//     stays put on the ground while the body passes over it (no sliding), the swing leg comes through, the
//     hips rise and fall over the stance leg, the arms swing against the legs.
//   · The fallback (mode 'cpu'): the same walkers, the same rules, at most 60, posed into one plain mesh on the
//     CPU each frame. CROWD_MODE is the switch the bench's measure decides (the skin costing over 3 ms a frame,
//     DESIGN §7); a renderer that cannot give the bones their texture is noticed at the first frame drawn and
//     the crowd goes over to the fallback by itself.

// ---------- the numbers ----------

export const CROWD_MODE = 'skin'; // THE ONE FLAG: 'skin' | 'cpu' (scripts/bench/crowd.mjs weighs the two)

export const CROWD = Object.freeze({
  MAX: 150, // the most walkers the crowd will build (DESIGN §7)
  CPU_MAX: 60, // the fallback's cap
  TRIS_PER_WALKER: 160, // every walker's slot: 150 × 160 = 24,000 ≤ 25k
  BONES: 7, // hips, chest, head, left leg, right leg, left arm, right arm
  DEAL_R: 90, // walkers are dealt only to lanes within this of him
  REDEAL_R: 110, // one farther off is dealt again
  SIGHT_R: 70, // ...never nearer him than this
  POSE_R: 140, // walkers beyond this are not posed
  NIGHT_SHARE: 0.3, // the night's count, as a share of the day's (never under NIGHT_MIN)
  NIGHT_MIN: 40,
  ASIDE: 1.2, // he is given ASIDE + ASIDE_PER_SPEED × his speed
  ASIDE_PER_SPEED: 0.5,
  MIN_GAP: 0.75, // no walker is left nearer him than this
  TELEPORT: 30, // he moved farther than this in one step: he was set down elsewhere — deal again
  DRAW_R: 25, // a walker farther off than this favours the turnings that lead toward him...
  DRAW_IN: 6, // ...by this much
});

const T = CROWD.TRIS_PER_WALKER;
const V = T * 3; // vertices a walker
const B = CROWD.BONES;
const [HIPS, CHEST, HEAD, LEG_L, LEG_R, ARM_L, ARM_R] = [0, 1, 2, 3, 4, 5, 6];
// three's skinning chunks, for a skin whose every vertex rides one bone (see createCrowd's material)
const RIGID_SKIN = {
  base: '#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n#endif',
  normal:
    '#ifdef USE_SKINNING\n\tmat4 skinMatrix = bindMatrixInverse * boneMatX * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n' +
    '\t#ifdef USE_TANGENT\n\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif',
  position: '#ifdef USE_SKINNING\n\ttransformed = ( bindMatrixInverse * ( boneMatX * ( bindMatrix * vec4( transformed, 1.0 ) ) ) ).xyz;\n#endif',
};
const SIDE_GAP = 0.62; // two walkers abeam keep at least this between them, side to side
const ABEAM = 0.6; // ...while one is within this of the other along the lane
const LAT_EASY = 0.55; // a walker's fastest sidestep among the others (units a second)
const LAT_URGENT = 1.4; // ...and out of HIS way
const LAT_ACCEL = 2.5; // how quickly a sidestep starts and stops (units a second, a second)

// How many walkers the clock wants (pure): `max` from 11 to 23; the night's count from 23 to 7; from 7 to 11
// rising evenly from the night's count to `max` (so neither end jumps). The night's count is NIGHT_SHARE of
// `max`, never under NIGHT_MIN (nor over `max`).
export function crowdCount(hour, max = CROWD.MAX) {
  const night = Math.min(max, Math.max(CROWD.NIGHT_MIN, Math.round(max * CROWD.NIGHT_SHARE)));
  let h = Number(hour);
  if (!Number.isFinite(h)) h = 12;
  h = ((h % 24) + 24) % 24;
  if (h >= 11 && h < 23) return max;
  if (h >= 7 && h < 11) return Math.floor(night + ((max - night) * (h - 7)) / 4);
  return night;
}

// ---------- the walkers' looks (the city's clothes: greys, blues, russets, ochres) ----------

const PAL = {
  skin: [0xf1caa8, 0xe4b690, 0xd6a07a, 0xc28a62, 0xa8724e, 0x8e5c3c, 0x6e452c, 0xe9bf9e],
  hair: [0x2a1e16, 0x3a2a1e, 0x5a3a22, 0x7a4e2a, 0x9a6a3a, 0xc8a060, 0x8c8a84, 0x1c1a18],
  cloth: [
    [0x6f6e6a, 0x85827a, 0x5d5f63, 0x9b968b, 0x4e4f52], // greys
    [0x3f5a7a, 0x4d6a8c, 0x2f4660, 0x5b7896, 0x37506e], // blues
    [0x8a4a2e, 0x7a3f2a, 0x9c5a38, 0x6e3a26], // russets
    [0xb0863a, 0xa0782e, 0xc29a4a, 0x8f6a2a], // ochres
    [0x5a6b45, 0x4a5a3a], // a few greens
  ],
  hose: [0x4a3a2c, 0x3a2e24, 0x5c4a38, 0x4a4a4e, 0x3c4656, 0x6a5a48],
  shoe: [0x2e241c, 0x3a2c20, 0x241e1a, 0x4a3828],
  apron: [0xd8d0bc, 0xc9bea4, 0xe0d8c6, 0x7a5a3a],
  cap: [0x3a3a3c, 0x6a4a30, 0x8a2e2a, 0x2e3e5a, 0x5a5a40],
  kerchief: [0xe6e0d0, 0xd8cdb4, 0xb8c4cc, 0xc9a86a, 0x9aa88a],
  field: [0x2f4a8a, 0x8a2a2a, 0x2a6a3a, 0x2a2a2e, 0xd8d0b8, 0x5a2a5e], // knights' surcoats
  charge: [0xd8b84a, 0xe8e4d8, 0x1c1c1e, 0xb83a2a], // the chevron or the bars on them (never a cross)
  mail: [0x8a8d90, 0x7a7e82],
  leather: [0x6a4a2c, 0x5a3e26, 0x7a5434],
  brass: 0xb08d3a,
  glass: 0x2c3438,
  basket: 0xa8823e,
  wicker: 0x8a6a30,
  bread: 0xc08a48,
  fruit: [0xb8402a, 0x9aa83a, 0xd8a03a, 0xc8b8a0],
};

const pick = (rng, list) => list[Math.floor(rng() * list.length) % list.length];
const clothOf = (rng) => {
  const r = rng();
  return pick(rng, PAL.cloth[r < 0.3 ? 0 : r < 0.56 ? 1 : r < 0.76 ? 2 : r < 0.94 ? 3 : 4]);
};
// the same colour a shade lighter or darker, so two of a kind are not stamped
const shade = (hex, k) => {
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return (f((hex >> 16) & 255) << 16) | (f((hex >> 8) & 255) << 8) | f(hex & 255);
};

// One walker's look, from the crowd's looks stream (a draw order that never changes for a given walker).
function lookOf(rng) {
  const r = rng();
  const kind = r < 0.05 ? 'knight' : r < 0.12 ? 'artificer' : r < 0.2 ? 'child' : r < 0.58 ? 'man' : 'woman';
  const woman = kind === 'woman' || (kind === 'artificer' && rng() < 0.3) || (kind === 'child' && rng() < 0.5);
  const k = kind === 'child' ? 0.62 + rng() * 0.1 : woman ? 0.92 + rng() * 0.08 : 0.95 + rng() * 0.11;
  const tone = 0.94 + rng() * 0.12;
  const look = {
    kind,
    woman,
    k,
    skin: pick(rng, PAL.skin),
    hair: pick(rng, PAL.hair),
    cloth: shade(clothOf(rng), tone),
    sleeve: null,
    hose: pick(rng, PAL.hose),
    shoe: pick(rng, PAL.shoe),
    apron: null,
    head: 'bare', // bare | cap | hood | hat | kerchief
    headColor: 0,
    carry: null, // basket | loaf
    fill: pick(rng, PAL.fruit),
    goggles: false,
    belt: false,
    charge: null, // chevron | bars (knights)
    chargeColor: 0,
    pace: 1.05 + rng() * 0.4,
  };
  look.sleeve = rng() < 0.3 ? shade(clothOf(rng), tone) : look.cloth;
  const h = rng();
  if (woman) {
    look.head = h < 0.5 ? 'kerchief' : h < 0.72 ? 'hood' : 'bare';
    look.headColor = look.head === 'hood' ? shade(clothOf(rng), 0.9) : pick(rng, PAL.kerchief);
    if (rng() < 0.45) look.apron = pick(rng, PAL.apron);
  } else {
    look.head = h < 0.3 ? 'cap' : h < 0.45 ? 'hood' : h < 0.55 ? 'hat' : 'bare';
    look.headColor = look.head === 'hood' ? shade(clothOf(rng), 0.9) : pick(rng, PAL.cap);
    if (rng() < 0.2) look.apron = pick(rng, PAL.apron);
  }
  const c = rng();
  if (kind === 'man' || kind === 'woman') {
    if (look.head !== 'hat') look.carry = c < 0.16 ? 'basket' : c < 0.25 ? 'loaf' : null;
  }
  if (kind === 'knight') {
    look.cloth = pick(rng, PAL.field);
    look.sleeve = pick(rng, PAL.mail);
    look.hose = shade(look.sleeve, 0.85);
    look.charge = rng() < 0.55 ? 'chevron' : 'bars';
    look.chargeColor = pick(rng, PAL.charge);
    if (look.chargeColor === look.cloth) look.chargeColor = PAL.charge[0];
    look.head = rng() < 0.6 ? 'bare' : 'cap';
    look.apron = null;
    look.pace = 1.15 + rng() * 0.25;
  }
  if (kind === 'artificer') {
    const g = rng();
    look.goggles = g < 0.75;
    look.belt = g > 0.4;
    look.apron = pick(rng, PAL.leather);
    if (look.head === 'hat') look.head = 'cap';
  }
  if (kind === 'child') {
    look.head = woman ? (rng() < 0.5 ? 'kerchief' : 'bare') : rng() < 0.3 ? 'cap' : 'bare';
    look.carry = null;
    look.pace = 1.2 + rng() * 0.4;
  }
  return look;
}

// ---------- one walker's body: triangles on its seven bones ----------

// A body is written in each bone's own frame (y up, +z ahead, +x the walker's LEFT), then scaled by the
// walker's size. A face is wound to face away from a point inside its solid, so no face is ever turned inward.
function writeBody(look) {
  const pos = new Float32Array(V * 3);
  const col = new Float32Array(V * 3);
  const bone = new Uint8Array(V);
  let n = 0;
  const c = new THREE.Color();
  const tri = (b, p, q, r, hex) => {
    if (n + 3 > V) throw new Error(`crowd: a ${look.kind} is over ${T} triangles`);
    c.setHex(hex);
    for (const v of [p, q, r]) {
      pos[n * 3] = v[0];
      pos[n * 3 + 1] = v[1];
      pos[n * 3 + 2] = v[2];
      col[n * 3] = c.r;
      col[n * 3 + 1] = c.g;
      col[n * 3 + 2] = c.b;
      bone[n] = b;
      n++;
    }
  };
  // a convex face (3 or 4 points), turned to face away from `inside`
  const face = (b, pts, hex, inside) => {
    const [p, q, r] = pts;
    const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2];
    const vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    let cx = 0, cy = 0, cz = 0;
    for (const s of pts) (cx += s[0] / pts.length), (cy += s[1] / pts.length), (cz += s[2] / pts.length);
    const out = nx * (cx - inside[0]) + ny * (cy - inside[1]) + nz * (cz - inside[2]) >= 0;
    const ps = out ? pts : [...pts].reverse();
    for (let i = 1; i + 1 < ps.length; i++) tri(b, ps[0], ps[i], ps[i + 1], hex);
  };
  // both sides of a thin panel (a brim, a visor)
  const panel = (b, pts, hex) => {
    for (let i = 1; i + 1 < pts.length; i++) {
      tri(b, pts[0], pts[i], pts[i + 1], hex);
      tri(b, pts[0], pts[i + 1], pts[i], hex);
    }
  };
  // a ring of n points at height y about (cx, cz): radii rx (across) and rz (ahead); with rot 0 a FACE looks ahead
  const ring = (count, cx, y, cz, rx, rz, rot = 0) => {
    const out = [];
    for (let i = 0; i < count; i++) {
      const a = rot + (i * Math.PI * 2) / count;
      out.push([cx + rx * Math.cos(a), y, cz + rz * Math.sin(a)]);
    }
    return out;
  };
  const rect = (cx, y, cz, w, d) => [
    [cx - w / 2, y, cz - d / 2],
    [cx + w / 2, y, cz - d / 2],
    [cx + w / 2, y, cz + d / 2],
    [cx - w / 2, y, cz + d / 2],
  ];
  // a prism between two rings of the same count; color(i) for the side between point i and i + 1
  const prism = (b, r0, r1, color, { top = null, bottom = null } = {}) => {
    const m = r0.length;
    const inside = [0, 0, 0];
    for (const p of [...r0, ...r1]) for (let a = 0; a < 3; a++) inside[a] += p[a] / (2 * m);
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m;
      face(b, [r0[i], r0[j], r1[j], r1[i]], color(i), inside);
    }
    if (top !== null) face(b, r1, top, inside);
    if (bottom !== null) face(b, r0, bottom, inside);
  };
  const box = (b, x0, x1, y0, y1, z0, z1, color, { bottom = false, back = true } = {}) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const inside = [cx, (y0 + y1) / 2, cz];
    const p = (x, y, z) => [x, y, z];
    face(b, [p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)], color('front'), inside);
    if (back) face(b, [p(x0, y0, z0), p(x1, y0, z0), p(x1, y1, z0), p(x0, y1, z0)], color('back'), inside);
    face(b, [p(x0, y0, z0), p(x0, y0, z1), p(x0, y1, z1), p(x0, y1, z0)], color('side'), inside);
    face(b, [p(x1, y0, z0), p(x1, y0, z1), p(x1, y1, z1), p(x1, y1, z0)], color('side'), inside);
    face(b, [p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], color('top'), inside);
    if (bottom) face(b, [p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1)], color('side'), inside);
  };

  const w = look.woman;
  // the rig, unscaled (a man of about 1.55, a woman of about 1.47, as the folk's figures are)
  const L = w ? 0.74 : 0.78; // the hip joint above the sole
  const hx = w ? 0.08 : 0.09;
  const waist = 0.1; // the chest's joint above the hips'
  const shoulderY = w ? 0.35 : 0.37;
  const sx = w ? 0.18 : 0.205;
  const neck = w ? 0.4 : 0.42; // the head's joint above the chest's
  const FRONT = 1; // with rot 0 a six-sided ring's side 1 looks straight ahead; 0 and 2 are the front corners

  // the legs (one rigid piece each, from the hip joint to the sole), and the feet
  for (const b of [LEG_L, LEG_R]) {
    prism(b, rect(0, -L + 0.075, 0, 0.09, 0.1), rect(0, 0.04, 0, 0.12, 0.13), () => look.hose);
    box(b, -0.05, 0.05, -L, -L + 0.075, -0.05, 0.135, () => look.shoe);
  }
  // the hips: a man's tunic to the thigh, a knight's surcoat longer, a woman's skirt to the calf
  if (w) {
    prism(HIPS, ring(6, 0, -L + 0.2, 0, 0.22, 0.2), ring(6, 0, 0.11, 0, 0.14, 0.11), (i) => (look.apron && i === FRONT ? look.apron : look.cloth));
  } else {
    const hem = look.kind === 'knight' ? -0.34 : -0.2;
    prism(HIPS, ring(6, 0, hem, 0, 0.17, 0.13), ring(6, 0, 0.11, 0, 0.15, 0.11), (i) => (look.apron && i === FRONT ? look.apron : look.cloth), { bottom: shade(look.cloth, 0.8) });
  }
  if (look.carry === 'basket') {
    // on the right hip, the right hand resting on its rim (that arm is held still: see the pose)
    box(HIPS, -0.33, -0.13, -0.13, 0.05, -0.09, 0.13, (f) => (f === 'top' ? look.fill : f === 'side' ? PAL.wicker : PAL.basket));
  }
  if (look.belt) {
    // a tool belt about the waist
    prism(HIPS, ring(6, 0, 0.03, 0, 0.165, 0.125), ring(6, 0, 0.11, 0, 0.16, 0.12), (i) => (i === 3 || i === 0 ? PAL.brass : PAL.leather[0]));
  }
  // the chest: the shoulders broader than the waist; its top is the shoulders (a hood's mantle)
  {
    const [r0x, r1x] = w ? [0.14, 0.17] : [0.15, 0.19];
    const top = look.head === 'hood' ? look.headColor : look.cloth;
    prism(CHEST, ring(6, 0, 0, 0, r0x, 0.11), ring(6, 0, 0.4, 0, r1x, 0.12), (i) => (look.apron && i === FRONT && !w ? look.apron : look.cloth), { top });
    if (look.charge) {
      // a knight's charge, a little proud of the front of his surcoat: a chevron or two bars (never a cross)
      const zAt = (y) => 0.866 * (0.11 + (0.01 * y) / 0.4) + 0.012;
      if (look.charge === 'chevron') {
        panelFront(CHEST, [[-0.072, 0.1], [-0.072, 0.16], [0, 0.29], [0, 0.23]], zAt, look.chargeColor);
        panelFront(CHEST, [[0, 0.23], [0, 0.29], [0.072, 0.16], [0.072, 0.1]], zAt, look.chargeColor);
      } else {
        panelFront(CHEST, [[-0.072, 0.12], [-0.072, 0.165], [0.072, 0.165], [0.072, 0.12]], zAt, look.chargeColor);
        panelFront(CHEST, [[-0.072, 0.22], [-0.072, 0.265], [0.072, 0.265], [0.072, 0.22]], zAt, look.chargeColor);
      }
    }
    if (look.carry === 'loaf') {
      // a long loaf under the left arm (that arm is held close: see the pose)
      box(CHEST, 0.15, 0.25, 0.15, 0.24, -0.16, 0.17, (f) => (f === 'top' ? shade(PAL.bread, 1.1) : PAL.bread));
    }
  }
  function panelFront(b, pts2, zAt, hex) {
    // a flat piece on the front of a body: (x, y) points, at z = zAt(y), facing ahead
    face(b, pts2.map(([x, y]) => [x, y, zAt(y)]), hex, [0, 0.2, 0]);
  }
  // the head: two bands of six and a crown; what covers it is told by colour
  {
    const r0 = ring(6, 0, 0, 0.005, 0.075, 0.085);
    const r1 = ring(6, 0, 0.12, 0.005, 0.105, 0.115);
    const r2 = ring(6, 0, 0.235, 0, 0.08, 0.09);
    const front = (i) => i === 0 || i === 1 || i === 2;
    const cover = look.head === 'bare' ? look.hair : look.head === 'hat' ? look.hair : look.headColor;
    const lower = (i) => (front(i) ? look.skin : look.head === 'hood' || look.head === 'kerchief' ? look.headColor : look.hair);
    const upper = (i) => (i === FRONT ? look.skin : cover); // the brow, and whatever covers the rest
    prism(HEAD, r0, r1, lower);
    prism(HEAD, r1, r2, upper, { top: cover });
    // Keep the eye sockets and lip line readable at the handoff to a
    // detailed head. These sit on the front facets of the two bands.
    if (!look.goggles) {
      for (const s of [-1, 1]) {
        face(HEAD, [[s*.013, .118, .106], [s*.048, .118, .106], [s*.035, .130, .105]],
          shade(look.skin, .42), [0, .12, 0]);
      }
    }
    face(HEAD, [[-.027, .061, .093], [0, .052, .092], [.027, .061, .093]],
      shade(look.skin, .63), [0, .061, 0]);
    if (look.head === 'cap') panel(HEAD, [[-0.075, 0.2, 0.08], [0.075, 0.2, 0.08], [0.07, 0.185, 0.17], [-0.07, 0.185, 0.17]], shade(look.headColor, 0.85));
    if (look.head === 'hat') {
      prism(HEAD, ring(6, 0, 0.2, 0, 0.11, 0.12), ring(6, 0, 0.31, 0, 0.09, 0.1), () => look.headColor, { top: shade(look.headColor, 1.1) });
      panel(HEAD, ring(6, 0, 0.2, 0, 0.2, 0.21, Math.PI / 6), shade(look.headColor, 0.9));
    }
    if (look.goggles) {
      box(HEAD, -0.078, 0.078, 0.1, 0.15, 0.055, 0.135, (f) => (f === 'front' ? PAL.glass : PAL.brass), { back: false });
    }
  }
  // the arms (one rigid piece each, from the shoulder), leaning out a little at the hand
  for (const [b, s] of [[ARM_L, 1], [ARM_R, -1]]) {
    const out = 0.018 * s;
    prism(b, rect(out, -0.42, 0, 0.085, 0.085), rect(0, 0.03, 0, 0.1, 0.1), () => look.sleeve);
    prism(b, rect(out, -0.54, 0.005, 0.06, 0.07), rect(out, -0.42, 0, 0.07, 0.08), () => look.skin, { bottom: look.skin });
  }

  const tris = n / 3;
  // the walker's size, and its spare slot as triangles of no area at the hips' joint (never drawn as anything)
  for (let i = 0; i < n * 3; i++) pos[i] *= look.k;
  for (let i = n; i < V; i++) bone[i] = HIPS; // positions and colours already 0
  // a face normal for each triangle, in its bone's frame (the skin turns it; flat shading needs nothing else)
  const nor = new Float32Array(V * 3);
  for (let t = 0; t < n; t += 3) {
    const o = t * 3;
    const ux = pos[o + 3] - pos[o], uy = pos[o + 4] - pos[o + 1], uz = pos[o + 5] - pos[o + 2];
    const vx = pos[o + 6] - pos[o], vy = pos[o + 7] - pos[o + 1], vz = pos[o + 8] - pos[o + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len, ny /= len, nz /= len;
    for (let k = 0; k < 3; k++) (nor[o + k * 3] = nx), (nor[o + k * 3 + 1] = ny), (nor[o + k * 3 + 2] = nz);
  }
  for (let i = n; i < V; i++) nor[i * 3 + 1] = 1;
  const k = look.k;
  const rig = {
    L: L * k,
    hx: hx * k,
    waist: waist * k,
    shoulderY: shoulderY * k,
    sx: sx * k,
    neck: neck * k,
    step: (w ? 0.5 : 0.58) * k, // ground covered in one step (two make a stride)
    carry: look.carry,
  };
  return { pos, nor, col, bone, tris, rig };
}

// ---------- the lanes ----------

// The lanes as the crowd walks them: indices for ids, unit vectors, lengths, and each end's links resolved to
// { lane, enterAtA }. A lane of no length is kept (so the links stay right) but never dealt to or entered.
function prepareLanes(lanes) {
  const byId = new Map();
  const out = lanes.map((l, i) => {
    const dx = l.bx - l.ax, dz = l.bz - l.az;
    const len = Math.hypot(dx, dz);
    const ux = len > 1e-6 ? dx / len : 1, uz = len > 1e-6 ? dz / len : 0;
    const lane = {
      i,
      id: l.id ?? i,
      ax: l.ax, az: l.az, bx: l.bx, bz: l.bz,
      len, ux, uz,
      nx: -uz, nz: ux, // the lane's normal: to the left of a → b
      half: Math.max(0, Number(l.half) || 0),
      busy: Math.max(0, Number(l.busy) || 1),
      linkA: [],
      linkB: [],
    };
    byId.set(lane.id, lane);
    return lane;
  });
  const resolve = (from, ids, ex, ez) => {
    const res = [];
    for (const id of ids ?? []) {
      const m = byId.get(id);
      if (!m || m === from || m.len < 1e-6) continue;
      const enterAtA = Math.hypot(m.ax - ex, m.az - ez) <= Math.hypot(m.bx - ex, m.bz - ez);
      res.push({ lane: m.i, enterAtA });
    }
    return res;
  };
  lanes.forEach((l, i) => {
    out[i].linkA = resolve(out[i], l.links?.a, l.ax, l.az);
    out[i].linkB = resolve(out[i], l.links?.b, l.bx, l.bz);
  });
  return out;
}

// the stretches of a lane (as [s0, s1] along it) lying between rMin and rMax of the point (x, z)
function stretches(lane, x, z, rMin, rMax, into) {
  into.length = 0;
  if (lane.len < 1e-6) return into;
  const px = x - lane.ax, pz = z - lane.az;
  const s0 = px * lane.ux + pz * lane.uz;
  const h = Math.abs(px * lane.nx + pz * lane.nz);
  if (h > rMax) return into;
  const outer = Math.sqrt(rMax * rMax - h * h);
  const lo = Math.max(0, s0 - outer), hi = Math.min(lane.len, s0 + outer);
  if (hi <= lo) return into;
  if (rMin > h) {
    const inner = Math.sqrt(rMin * rMin - h * h);
    const a = Math.min(hi, s0 - inner), b = Math.max(lo, s0 + inner);
    if (a > lo) into.push(lo, a);
    if (hi > b) into.push(b, hi);
  } else into.push(lo, hi);
  return into;
}

// ---------- the crowd ----------

export function createCrowd(opts = {}) {
  const build = crowdBuild(opts ?? {});
  let r = build.next();
  if (typeof opts?.pause !== 'function') {
    while (!r.done) r = build.next();
    return r.value; // no pause: built at once, the crowd itself (as every bench calls it)
  }
  // with a pause: a Promise of the crowd, the work handed back to the caller about every PAUSE_EVERY walkers
  return (async () => {
    while (!r.done) {
      await opts.pause('crowd');
      r = build.next();
    }
    return r.value;
  })();
}
const PAUSE_EVERY = 5; // walkers made between two of the caller's pauses (RULINGS R34: no build slice over 8 ms;
// at 10 the first, cold ten took 4–9 ms in plain node, and a slice ran to 11 ms: the integration's check)

// the crowd's making, as a generator: it yields where the caller may pause (createCrowd above runs it)
function* crowdBuild({ parent, lanes, seed, max = CROWD.MAX, mode = CROWD_MODE, nearby }) {
  const L = prepareLanes(Array.isArray(lanes) ? lanes : []);
  const walkable = L.some((l) => l.len > 0.5);
  const built = Math.max(0, Math.min(Math.floor(Number(max) || 0), CROWD.MAX));
  if (!walkable || built === 0) {
    // nothing to walk on: the city neither adds this nor steps it (citykit's `object: null` rule)
    return {
      object: null,
      update() {},
      stats: () => ({ mode: 'none', walkers: 0, shown: 0, want: 0, posed: 0, triangles: 0, trianglesBuilt: 0, perWalker: T, bones: 0, boneSide: 0, calls: 0, deals: 0, redeals: 0, redealNearest: Infinity, farthestPosed: 0, lanes: L.length }),
      walkers: () => [],
      dispose() {},
    };
  }

  yield; // (the lanes made ready are a slice of their own)
  const seed32 = Math.floor(Number(seed) || 0) >>> 0;
  const lookRng = makeRng((seed32 ^ 0x9e3779b9) >>> 0); // the crowd's looks
  const walkRng = makeRng((seed32 + 0x51ed270b) >>> 0); // the crowd's walking: every deal and every turning

  // every walker of the crowd, in slot order (slot = index): his look's triangles and his state
  const all = [];
  for (let k = 0; k < built; k++) {
    const look = lookOf(lookRng);
    const body = writeBody(look);
    all.push({
      id: k, // who he is, whichever slot he is drawn in
      look,
      body,
      rig: body.rig,
      pace: look.pace,
      phase0: lookRng(), // where in his stride he starts
      side: 0.25 + lookRng() * 0.55, // how far to his right of the lane's middle he keeps, as a share of the room
      lane: -1, s: 0, off: 0, dir: 1,
      offWant: 0, speed: 0, slow: 1, block: 0,
      x: 0, z: 0, yaw: 0, walked: 0, stride: 0, glance: 0,
      dist: Infinity, posed: false, leave: false, latV: 0, urgent: false, next: -1, nextDir: 1,
    });
    if (k % PAUSE_EVERY === PAUSE_EVERY - 1) yield;
  }

  const object = new THREE.Group();
  object.name = 'martia-crowd';
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  material.name = 'martia-crowd';
  // RIGID skinning: every vertex rides ONE bone (skinIndex.x, weight 1), so the skin reads one bone matrix a vertex,
  // not three's four (a quarter of the texture reads and the sums; the same picture). Measured on the bench: the
  // four-bone skin cost 5.6–6.6 ms a frame in SwiftShader over the same triangles unskinned, over DESIGN's 3 ms.
  // Where a chunk is not found (another three), three's own four-bone skinning stands, which draws the same.
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <skinbase_vertex>', RIGID_SKIN.base)
      .replace('#include <skinnormal_vertex>', RIGID_SKIN.normal)
      .replace('#include <skinning_vertex>', RIGID_SKIN.position);
  };
  material.customProgramCacheKey = () => 'martia-crowd-rigid';

  let current = null; // { mode, mesh, geometry, cap, skeleton? }
  function makeMesh(kind) {
    const cap = kind === 'cpu' ? Math.min(built, CROWD.CPU_MAX) : built;
    const geometry = new THREE.BufferGeometry();
    const position = new THREE.BufferAttribute(new Float32Array(cap * V * 3), 3);
    const color = new THREE.BufferAttribute(new Float32Array(cap * V * 3), 3);
    position.setUsage(THREE.DynamicDrawUsage);
    color.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', position);
    geometry.setAttribute('color', color);
    let mesh;
    let skeleton = null;
    if (kind === 'skin') {
      const normal = new THREE.BufferAttribute(new Float32Array(cap * V * 3), 3);
      const skinIndex = new THREE.Uint16BufferAttribute(new Uint16Array(cap * V * 4), 4);
      const weights = new Float32Array(cap * V * 4);
      for (let i = 0; i < cap * V; i++) weights[i * 4] = 1; // rigid: every vertex rides one bone
      normal.setUsage(THREE.DynamicDrawUsage);
      skinIndex.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute('normal', normal);
      geometry.setAttribute('skinIndex', skinIndex);
      geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
      mesh = new THREE.SkinnedMesh(geometry, material);
      // the bones are no Object3Ds: their matrices are written straight into the skeleton's array (see pose)
      skeleton = new THREE.Skeleton(new Array(cap * B).fill(null));
      skeleton.update = () => {
        // three calls this once a frame to copy bones into the texture; the crowd has already written them
        if (skeleton.boneTexture && poseDirty) skeleton.boneTexture.needsUpdate = true;
        poseDirty = false;
      };
      mesh.bindMode = THREE.DetachedBindMode;
      mesh.bind(skeleton, new THREE.Matrix4());
      mesh.receiveShadow = true;
      // a renderer that cannot give the bones a texture: go over to the fallback at the next step
      mesh.onBeforeRender = (renderer) => {
        mesh.onBeforeRender = () => {};
        const caps = renderer?.capabilities;
        if (caps && (!(caps.maxVertexTextures > 0) || boneSide(cap) > (caps.maxTextureSize || 0))) wantCpu = true;
      };
    } else {
      mesh = new THREE.Mesh(geometry, material);
      mesh.receiveShadow = false; // no normals to bias a shadow by
    }
    mesh.name = 'martia-crowd';
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.matrixAutoUpdate = false;
    mesh.raycast = () => {}; // nothing aims at the crowd, and a skin's ray test poses every vertex on the CPU
    // a sphere by hand (the sort's depth only: it is never culled); its centre follows him
    const sphere = new THREE.Sphere(new THREE.Vector3(), 200);
    geometry.boundingSphere = sphere;
    if (mesh.isSkinnedMesh) mesh.boundingSphere = sphere;
    geometry.setDrawRange(0, 0);
    return { mode: kind, mesh, geometry, cap, skeleton, sphere };
  }
  const boneSide = (cap) => Math.max(4, Math.ceil(Math.sqrt(cap * B * 4) / 4) * 4);

  // mark a stretch of an attribute to be sent again (many stretches before a frame is drawn: the whole of it)
  function touch(attr, start, count) {
    if (attr.updateRanges.length >= 48) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, attr.array.length);
    } else if (!(attr.updateRanges.length === 1 && attr.updateRanges[0].count === attr.array.length)) {
      attr.addUpdateRange(start, count);
    }
    attr.needsUpdate = true;
  }
  // write walker `w`'s look into slot k of the buffers (CPU: colours only — the positions are posed each frame)
  function writeSlot(k, w) {
    const a = current.geometry.attributes;
    const o = k * V * 3;
    a.color.array.set(w.body.col, o);
    touch(a.color, o, V * 3);
    if (current.mode === 'skin') {
      a.position.array.set(w.body.pos, o);
      a.normal.array.set(w.body.nor, o);
      const si = a.skinIndex.array;
      for (let v = 0; v < V; v++) si[(k * V + v) * 4] = k * B + w.body.bone[v];
      touch(a.position, o, V * 3);
      touch(a.normal, o, V * 3);
      touch(a.skinIndex, k * V * 4, V * 4);
    }
    w.posed = false;
  }

  let slots = all; // slots[k] is the walker drawn in slot k (all of them, in order: the shown ones first)
  let cpuMats = null; // the fallback's bone matrices
  let wantCpu = false;
  let poseDirty = false;
  // (as steps: the build yields between them, R34; a change of mode in play runs them all at once, useMode)
  function* useModeSteps(kind) {
    if (current) {
      current.mesh.removeFromParent();
      current.geometry.dispose();
      current.skeleton?.dispose();
    }
    current = makeMesh(kind);
    object.add(current.mesh);
    yield; // (the mesh's buffers are a step of their own: with the first slots it ran to 8 ms, R34)
    for (let k = 0; k < current.cap; k++) {
      writeSlot(k, slots[k]);
      if (k % (PAUSE_EVERY * 5) === PAUSE_EVERY * 5 - 1) yield;
    }
    cpuMats = kind === 'cpu' ? new Float32Array(current.cap * B * 16) : null;
    if (shown > current.cap) shown = current.cap;
    current.geometry.setDrawRange(0, shown * V);
  }
  function useMode(kind) {
    for (const step of useModeSteps(kind)); // eslint-disable-line no-unused-vars
  }

  // ---------- state of the whole ----------
  let shown = 0; // walkers drawn: slots [0, shown)
  let want = 0;
  let dealt = false;
  let wasOn = false;
  let himX = 0, himZ = 0, himVX = 0, himVZ = 0, himSpeed = 0, himR = 0, himKnown = false;
  const distBuf = new Float64Array(built);
  let deals = 0, redeals = 0, redealNearest = Infinity, farthestPosed = 0, posedCount = 0;

  yield;
  yield* useModeSteps(mode === 'cpu' ? 'cpu' : 'skin');
  parent?.add(object);
  object.visible = false;

  const scratch = [];
  // a walker is set down on his own line, up to a lane's half off its middle: deal that much beyond SIGHT_R
  const dealIn = CROWD.SIGHT_R + Math.min(8, L.reduce((m, l) => Math.max(m, l.half), 0)) + 0.1;
  // a place for a walker on the lanes, between rMin and rMax of him, weighted by busy along their length (made
  // once a step for a given ring: he does not move within a step); false when no lane has any stretch there
  const table = { lane: [], s0: [], s1: [], acc: [], total: 0, key: '' };
  let stepNo = 0;
  function buildTable(rMin, rMax) {
    const key = `${stepNo}:${rMin}:${rMax}`;
    if (table.key === key) return table.total > 0;
    table.key = key;
    table.lane.length = table.s0.length = table.s1.length = table.acc.length = 0;
    table.total = 0;
    for (const lane of L) {
      if (lane.len < 0.5) continue;
      stretches(lane, himX, himZ, rMin, rMax, scratch);
      for (let i = 0; i < scratch.length; i += 2) {
        const wgt = lane.busy * (scratch[i + 1] - scratch[i]);
        if (wgt <= 0) continue;
        table.total += wgt;
        table.lane.push(lane.i);
        table.s0.push(scratch[i]);
        table.s1.push(scratch[i + 1]);
        table.acc.push(table.total);
      }
    }
    return table.total > 0;
  }
  function drawFromTable() {
    const r = walkRng() * table.total;
    let lo = 0, hi = table.acc.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (table.acc[mid] < r) lo = mid + 1;
      else hi = mid;
    }
    const s = table.s0[lo] + walkRng() * (table.s1[lo] - table.s0[lo]);
    return { lane: L[table.lane[lo]], s };
  }
  // set walker w down on a lane at s, walking dir, keeping his own side of it
  function setOn(w, lane, s, dir) {
    w.lane = lane.i;
    w.s = s;
    w.dir = dir;
    w.offWant = keepSide(w, lane, dir);
    w.off = w.offWant;
    w.latV = 0;
    w.urgent = false;
    w.leave = false; // dealt again, he is no longer on his way home (the clock's loop says so again if he is)
    chooseNext(w);
    w.speed = w.pace;
    w.slow = 1;
    w.block = 0;
    w.walked = 0;
    w.stride = 1;
    w.glance = 0;
    place(w, lane);
    w.yaw = Math.atan2(lane.ux * dir, lane.uz * dir);
    w.dist = Math.hypot(w.x - himX, w.z - himZ);
    w.posed = false;
  }
  // his own side: right of the lane's middle as he walks it (so the two ways pass), within the band
  function keepSide(w, lane, dir) {
    const room = Math.max(0, lane.half - 0.3);
    return -dir * w.side * room; // the normal points left of a → b: walking a → b, his right is −normal
  }
  function place(w, lane) {
    w.x = lane.ax + lane.ux * w.s + lane.nx * w.off;
    w.z = lane.az + lane.uz * w.s + lane.nz * w.off;
  }
  // is any walker shown already near (x, z)? (so a deal does not put one on top of another)
  function crowded(x, z, upTo) {
    for (let k = 0; k < upTo; k++) {
      const o = slots[k];
      if (o.lane >= 0 && Math.abs(o.x - x) < 1.1 && Math.abs(o.z - z) < 1.1) return true;
    }
    return false;
  }
  // deal walker w out of his sight: on a lane within DEAL_R of him, beyond SIGHT_R, walking toward him
  function redeal(w, upTo) {
    if (!buildTable(dealIn, CROWD.DEAL_R) && !buildTable(dealIn, CROWD.REDEAL_R)) return false;
    let at = null;
    for (let tries = 0; tries < 4; tries++) {
      at = drawFromTable();
      const lane = at.lane;
      const x = lane.ax + lane.ux * at.s, z = lane.az + lane.uz * at.s;
      if (!crowded(x, z, upTo)) break;
    }
    const lane = at.lane;
    const s0 = (himX - lane.ax) * lane.ux + (himZ - lane.az) * lane.uz; // where along it he is nearest
    setOn(w, lane, at.s, at.s < s0 ? 1 : -1);
    const d = Math.hypot(w.x - himX, w.z - himZ);
    redeals++;
    if (d < redealNearest) redealNearest = d;
    return true;
  }
  // the first deal (the crowd coming on, or he was set down elsewhere): every walker shown, anywhere within
  // DEAL_R of him, the nearest in the first slots
  function dealAll(count) {
    deals++;
    if (!buildTable(0, CROWD.DEAL_R)) {
      shown = 0;
      return;
    }
    const spots = [];
    for (let k = 0; k < count; k++) {
      let at = null;
      for (let tries = 0; tries < 4; tries++) {
        at = drawFromTable();
        const x = at.lane.ax + at.lane.ux * at.s, z = at.lane.az + at.lane.uz * at.s;
        if (!spots.some((p) => Math.abs(p.x - x) < 1.1 && Math.abs(p.z - z) < 1.1)) break;
      }
      const x = at.lane.ax + at.lane.ux * at.s, z = at.lane.az + at.lane.uz * at.s;
      spots.push({ ...at, x, z, d: Math.hypot(x - himX, z - himZ), dir: walkRng() < 0.5 ? 1 : -1 });
    }
    spots.sort((a, b) => a.d - b.d);
    for (let k = 0; k < count; k++) setOn(slots[k], spots[k].lane, spots[k].s, spots[k].dir);
    shown = count;
    dealt = true;
  }
  function swapSlots(i, j) {
    if (i === j) return;
    const a = slots[i];
    slots[i] = slots[j];
    slots[j] = a;
    writeSlot(i, slots[i]);
    writeSlot(j, slots[j]);
  }

  // ---------- walking ----------

  // the spatial hash of the shown walkers (cells of 2), rebuilt each step: who is near whom
  const HASH = 1024;
  const head = new Int32Array(HASH);
  const next = new Int32Array(built);
  // Two of a walker's nine cells may share a bucket, so a neighbour is now and then counted twice in a step (a
  // slightly stronger sidestep for that pair, that step). Known and kept: an exact count was tried by the crowd's
  // check (2026-12) and let a pair merging at a corner overlap 2.3 s on one seed, past the bench's 2.
  const cellOf = (x, z) => ((Math.floor(x / 2) * 92837111) ^ (Math.floor(z / 2) * 689287499)) & (HASH - 1);

  function step(dt) {
    const aside = himR + CROWD.ASIDE + CROWD.ASIDE_PER_SPEED * himSpeed; // (himR: his horse's reach, R33)
    // 1. who is near whom
    head.fill(-1);
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      const c = cellOf(w.x, w.z);
      next[k] = head[c];
      head[c] = k;
    }
    // 2. what each wants: his own side of the lane, his own pace — less what the others and HE ask of him
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      const lane = L[w.lane];
      const tx = lane.ux * w.dir, tz = lane.uz * w.dir;
      let off = keepSide(w, lane, w.dir);
      let slow = 1;
      let push = 0;
      // where beside the others he may walk: a clear SIDE_GAP from any one abeam of him, within the band
      let lo = -lane.half, hi = lane.half;
      let behindOne = false; // one abeam of him is a little ahead, the same way: he is the one to give way
      // the others: follow one slower ahead, edge away from one beside
      for (let cx = -1; cx <= 1; cx++) {
        for (let cz = -1; cz <= 1; cz++) {
          for (let j = head[cellOf(w.x + cx * 2, w.z + cz * 2)]; j >= 0; j = next[j]) {
            if (j === k) continue;
            const o = slots[j];
            const rx = o.x - w.x, rz = o.z - w.z;
            if (rx * rx + rz * rz > 2.6) continue;
            const ahead = rx * tx + rz * tz;
            const lat = rx * lane.nx + rz * lane.nz;
            if (Math.abs(lat) >= 0.6 && Math.abs(lat) >= SIDE_GAP + 0.2) continue;
            const same = o.lane === w.lane ? o.dir === w.dir : L[o.lane].ux * o.dir * tx + L[o.lane].uz * o.dir * tz > 0.5;
            if (Math.abs(lat) < 0.6 && ahead > 0 && ahead < 1.2) {
              if (same) {
                // one slower ahead, the same way: keep behind him, and edge out to pass where there is room
                slow = Math.min(slow, Math.max(0, (ahead - 0.55) / 0.65) + (o.speed / w.pace) * 0.9);
                if (o.speed < w.pace * 0.9) push += lat >= 0 ? -0.45 : 0.45;
              } else push += lat >= 0 ? -0.5 : 0.5; // one coming the other way: both keep right
            }
            // abeam of him: he keeps a clear SIDE_GAP to his side of the other (a tie by slot). The gap asked
            // fades out over 0.3 beyond ABEAM, and the rule holds a little wider than the gap it keeps, so that
            // what he is asked for never flickers from one step to the next (a flicker is a foot that slides)
            const fade = Math.min(1, Math.max(0, (ABEAM + 0.3 - Math.abs(ahead)) / 0.3));
            const gap = SIDE_GAP * fade;
            if (fade > 0 && Math.abs(lat) < gap + 0.2) {
              const at = w.off + lat;
              if (lat > 0 || (lat === 0 && j > k)) hi = Math.min(hi, at - gap);
              else lo = Math.max(lo, at + gap);
              if (same && Math.abs(lat) < gap && (ahead > 0 || (ahead === 0 && j < k))) behindOne = true;
            }
          }
        }
      }
      off += push;
      // HE is given room: aside, at 1.2 + 0.5 × his speed
      const hx = himX - w.x, hz = himZ - w.z;
      const hd = Math.hypot(hx, hz);
      let urgent = false;
      if (hd < aside + 4) {
        // where he is, and where he will be in a moment
        for (let pass = 0; pass < 2; pass++) {
          const lead = pass * 0.6;
          const px = hx + himVX * lead, pz = hz + himVZ * lead;
          const along = px * tx + pz * tz; // ahead of the walker
          const lat = px * lane.nx + pz * lane.nz; // beside him, along the lane's normal
          if (along > -aside && along < aside + 2.5 && Math.abs(lat) < aside + 0.3) {
            const hisOff = w.off + lat;
            const room = Math.max(0, lane.half - 0.15);
            const sideA = Math.min(room, hisOff + aside), sideB = Math.max(-room, hisOff - aside);
            const clearA = Math.abs(sideA - hisOff), clearB = Math.abs(hisOff - sideB);
            // the side with the more room; the side he is already on when there is little in it
            const onA = w.off >= hisOff;
            const goA = clearA > clearB + 0.3 ? true : clearB > clearA + 0.3 ? false : onA;
            off = goA ? sideA : sideB;
            urgent = true;
            const clear = goA ? clearA : clearB;
            if (clear < aside && along > 0) {
              // not room to give him all he is owed: go slow past him, or wait where there is no room at all
              const k2 = clear >= 0.9 ? Math.max(0.35, (along - 0.6) / (aside + 0.5)) : Math.max(0, (along - 1.1) / (aside + 0.5));
              slow = Math.min(slow, k2);
            }
          }
        }
      }
      // and whatever he wants, never into one abeam of him (two stepping aside from HIM step aside in file)
      if (lo <= hi) off = Math.max(lo, Math.min(hi, off));
      else {
        // no room beside: the middle of what there is, and the one behind drops back
        off = (lo + hi) / 2;
        if (behindOne) slow = Math.min(slow, 0.55);
      }
      w.offWant = Math.max(-lane.half, Math.min(lane.half, off));
      w.urgent = urgent;
      w.slow = Math.max(0, Math.min(1, slow));
      w.block = w.slow < 0.08 ? w.block + dt : 0;
      if (w.block > 3) {
        // held up too long: turn and walk the other way
        w.dir = -w.dir;
        w.block = 0;
        chooseNext(w);
      }
    }
    // 3. move
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      const lastX = w.x, lastZ = w.z;
      const wantSpeed = w.pace * w.slow;
      w.speed += Math.max(-4 * dt, Math.min(1.5 * dt, wantSpeed - w.speed));
      if (w.speed < 0) w.speed = 0;
      let lane = L[w.lane];
      let from = w.s; // where on this lane he was (or came onto it) this step
      w.s += w.dir * w.speed * dt;
      for (let guard = 0; ; guard++) {
        // he leaves the lane where his own line meets his line on the next one (or at the end)
        const at = turnAt(w, lane);
        if ((w.s - at) * w.dir < 0) break;
        if (guard > 4) {
          w.s = at;
          break;
        }
        const sTurn = (at - from) * w.dir < 0 ? from : at; // already past that place: he turns from here
        const over = Math.max(0, (w.s - sTurn) * w.dir);
        w.s = sTurn;
        lane = turnOnto(w, lane, over);
        from = w.s - w.dir * over;
      }
      // drift to his line only within the lane's length (at a corner he is still on the last lane's ground),
      // easing into it and out of it: a sidestep that starts and stops at once is a foot that slides
      if (w.s >= 0 && w.s <= lane.len) {
        const most = w.urgent ? LAT_URGENT : LAT_EASY;
        const wantV = Math.max(-most, Math.min(most, (w.offWant - w.off) * 3));
        const dv = LAT_ACCEL * dt;
        w.latV += Math.max(-dv, Math.min(dv, wantV - w.latV));
        w.off = Math.max(-lane.half, Math.min(lane.half, w.off + w.latV * dt));
      } else w.latV = 0;
      place(w, lane);
      // never left within MIN_GAP (+ his horse's reach, himR) of him: pushed along his own band out of the way
      const gx = w.x - himX, gz = w.z - himZ;
      const g = Math.hypot(gx, gz);
      if (g < CROWD.MIN_GAP + himR) shoveFrom(w, lane);
      // facing: toward the way he moves (if he moves), else along his lane
      const mx = w.x - lastX, mz = w.z - lastZ;
      const moved = Math.hypot(mx, mz);
      const want = moved > 0.02 * dt + 1e-5 ? Math.atan2(mx, mz) : Math.atan2(L[w.lane].ux * w.dir, L[w.lane].uz * w.dir);
      let dy = want - w.yaw;
      dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
      const turn = 5 * dt;
      w.yaw += Math.max(-turn, Math.min(turn, dy));
      // the stride: by the ground covered, never by the clock
      w.walked += moved;
      w.stride += (Math.min(1, moved / Math.max(dt, 1e-6) / 0.3) - w.stride) * Math.min(1, 6 * dt);
      w.dist = Math.hypot(w.x - himX, w.z - himZ);
    }
  }

  // On coming onto a lane (or turning about on it): which of the links at the end he walks toward he will take
  // there — by busy SQUARED, so the busy ways keep their walkers; a little more for straight on; never straight
  // back; one on his way home favours the ways leading away from him. -1: a dead end, where he turns round.
  function chooseNext(w) {
    const lane = L[w.lane];
    const links = w.dir > 0 ? lane.linkB : lane.linkA;
    const tx = lane.ux * w.dir, tz = lane.uz * w.dir;
    let total = 0;
    const opts = [];
    for (const link of links) {
      const m = L[link.lane];
      const d = link.enterAtA ? 1 : -1;
      const dot = m.ux * d * tx + m.uz * d * tz;
      if (dot < -0.9) continue; // straight back
      let wgt = m.busy * m.busy * (dot > 0.9 ? 1.5 : 1);
      if (w.leave || w.dist > CROWD.DRAW_R) {
        // the turnings that lead away from HIM, for one on his way home; toward him for one still far off (so
        // the crowd comes in to where he can see it, and the busy ways near him keep it)
        const fx = d > 0 ? m.bx : m.ax, fz = d > 0 ? m.bz : m.az;
        const nx = d > 0 ? m.ax : m.bx, nz = d > 0 ? m.az : m.bz;
        const away = (fx - himX) ** 2 + (fz - himZ) ** 2 > (nx - himX) ** 2 + (nz - himZ) ** 2;
        if (w.leave) wgt *= away ? 4 : 0.25;
        else wgt *= away ? 1 : CROWD.DRAW_IN;
      }
      total += wgt;
      opts.push({ m, d, acc: total });
    }
    if (!opts.length) {
      w.next = -1;
      return;
    }
    const r = walkRng() * total;
    const pickd = opts.find((o) => o.acc >= r) ?? opts[opts.length - 1];
    w.next = pickd.m.i;
    w.nextDir = pickd.d;
  }
  // is (x, z) inside lane m's own band (its rectangle)?
  function inBand(m, x, z) {
    const px = x - m.ax, pz = z - m.az;
    const s = px * m.ux + pz * m.uz, o = px * m.nx + pz * m.nz;
    return s >= -1e-6 && s <= m.len + 1e-6 && Math.abs(o) <= m.half + 1e-6;
  }
  // Where along his lane he turns: where his own line on it meets his own line on the next lane — before the
  // end for a turning to his right (he cuts the corner on his own side), beyond it for one to his left only
  // where the way there lies inside the band of a lane met at that end (a crossing), else at the end itself;
  // straight on, and at a dead end, at the end. So two who turn together come round in file, each on his line.
  function turnAt(w, lane) {
    const end = w.dir > 0 ? lane.len : 0;
    if (w.next < 0) return end;
    const m = L[w.next];
    const un = lane.ux * m.nx + lane.uz * m.nz;
    if (Math.abs(un) < 0.3) return end;
    const oB = keepSide(w, m, w.nextDir);
    const base = (lane.ax - m.ax) * m.nx + (lane.az - m.az) * m.nz;
    const nn = lane.nx * m.nx + lane.nz * m.nz;
    const s = (oB - base - w.off * nn) / un;
    const beyond = (s - end) * w.dir; // > 0: beyond the end
    if (beyond <= 0) return beyond < -3 ? end - 3 * w.dir : s;
    if (beyond > 3) return end;
    const links = w.dir > 0 ? lane.linkB : lane.linkA;
    const ex = lane.ax + lane.ux * end + lane.nx * w.off, ez = lane.az + lane.uz * end + lane.nz * w.off;
    const cx = lane.ax + lane.ux * s + lane.nx * w.off, cz = lane.az + lane.uz * s + lane.nz * w.off;
    for (const link of links) {
      const o = L[link.lane];
      if (inBand(o, ex, ez) && inBand(o, cx, cz)) return s;
    }
    return end;
  }
  // He turns at w.s: onto the next lane (from exactly where he stands, going on by what he overshot), or round
  // at a dead end. Then he chooses his next turning.
  function turnOnto(w, lane, over) {
    if (w.next < 0) {
      w.dir = -w.dir;
      w.s = Math.max(0, Math.min(lane.len, w.s + w.dir * over));
      chooseNext(w);
      return lane;
    }
    const m = L[w.next];
    const px = lane.ax + lane.ux * w.s + lane.nx * w.off;
    const pz = lane.az + lane.uz * w.s + lane.nz * w.off;
    w.lane = m.i;
    w.dir = w.nextDir;
    w.s = (px - m.ax) * m.ux + (pz - m.az) * m.uz + w.dir * over;
    w.off = Math.max(-m.half, Math.min(m.half, (px - m.ax) * m.nx + (pz - m.az) * m.nz));
    w.offWant = keepSide(w, m, w.dir);
    w.latV = 0;
    chooseNext(w);
    return m;
  }

  // a walker HE has come within MIN_GAP (+ himR) of: moved along his own band to the nearest place at that gap
  // from him (to the side if there is room there, else along the lane); one pushed backward turns and walks off.
  // (himR, 1.6 while he rides: the step aside alone let a walker into the horse's front circle now and then —
  // the integration's ride down the Strip, RULINGS R33)
  function shoveFrom(w, lane) {
    const hs = (himX - lane.ax) * lane.ux + (himZ - lane.az) * lane.uz;
    const ho = (himX - lane.ax) * lane.nx + (himZ - lane.az) * lane.nz;
    const gap = CROWD.MIN_GAP + himR + 0.01;
    const room = lane.half;
    // to the side, at the same s
    const ds = w.s - hs;
    const needLat = Math.sqrt(Math.max(0, gap * gap - ds * ds));
    const up = ho + needLat, down = ho - needLat;
    let best = null;
    if (w.s >= 0 && w.s <= lane.len) {
      if (up <= room && Math.abs(up - w.off) < 0.5) best = { s: w.s, off: up };
      if (down >= -room && Math.abs(down - w.off) < 0.5 && (!best || Math.abs(down - w.off) < Math.abs(best.off - w.off))) best = { s: w.s, off: down };
    }
    if (!best) {
      // along the lane, ahead of him or behind him, whichever is nearer
      const dl = w.off - ho;
      const along = Math.sqrt(Math.max(0, gap * gap - dl * dl));
      const fwd = hs + along, back = hs - along;
      const s = Math.abs(fwd - w.s) <= Math.abs(back - w.s) ? fwd : back;
      best = { s: Math.max(0, Math.min(lane.len, s)), off: w.off };
    }
    const moved = (best.s - w.s) * w.dir;
    w.s = best.s;
    w.off = best.off;
    place(w, lane);
    if (moved < -1e-4) {
      w.dir = -w.dir; // pushed back toward where he came from: he turns and goes
      chooseNext(w);
    }
  }

  // ---------- posing ----------

  // seven bone matrices for walker w, from its place and stride, into `m` at walker offset o (16 floats each,
  // column-major as three keeps them)
  function poseWalker(w, m, o) {
    const r = w.rig;
    const C = 2 * r.step; // a stride: two steps
    const u = (w.walked / C + w.phase0) % 1;
    const amt = w.stride;
    const footR = footAt(u, r.step) * amt;
    const footL = footAt((u + 0.5) % 1, r.step) * amt;
    const stance = u < 0.5 ? footR : footL; // the foot on the ground
    const hy = Math.sqrt(Math.max(0, r.L * r.L - stance * stance));
    const yaw = w.yaw;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    // hips
    writeRYRX(m, o, cy, sy, 1, 0, w.x, hy, w.z);
    // legs: the foot `x` ahead of the hip joint is a turn of −asin(x / L) about the hip's x axis
    legM(m, o + 3 * 16, cy, sy, footL / r.L, w.x + cy * r.hx, hy, w.z - sy * r.hx);
    legM(m, o + 4 * 16, cy, sy, footR / r.L, w.x - cy * r.hx, hy, w.z + sy * r.hx);
    // the chest turns a little against the legs; the head turns back (and toward him, if he is near and ahead)
    const tw = -0.12 * (footR - footL) / r.L;
    const ca = Math.cos(yaw + tw), sa = Math.sin(yaw + tw);
    const chY = hy + r.waist;
    writeRYRX(m, o + 16, ca, sa, 1, 0, w.x, chY, w.z);
    const hyaw = yaw + w.glance;
    writeRYRX(m, o + 2 * 16, Math.cos(hyaw), Math.sin(hyaw), 1, 0, w.x, chY + r.neck, w.z);
    // the arms swing against the legs (the left with the right leg); one that carries is held still
    const shY = chY + r.shoulderY;
    let aL = -0.95 * footR / r.L - 0.05, aR = -0.95 * footL / r.L - 0.05;
    if (r.carry === 'basket') aR = -0.12;
    if (r.carry === 'loaf') aL = 0.02;
    armM(m, o + 5 * 16, ca, sa, aL, w.x + ca * r.sx, shY, w.z - sa * r.sx);
    armM(m, o + 6 * 16, ca, sa, aR, w.x - ca * r.sx, shY, w.z + sa * r.sx);
  }
  // the foot's place ahead of the hip (negative: behind) at stride phase p: on the ground for the first half
  // (moving back exactly as fast as the body moves on: no sliding), swung through for the second
  function footAt(p, stepLen) {
    if (p < 0.5) return stepLen / 2 - (p / 0.5) * stepLen;
    const q = (p - 0.5) / 0.5;
    return -stepLen / 2 + (stepLen * (1 - Math.cos(Math.PI * q))) / 2;
  }
  function legM(m, o, cy, sy, ahead, tx, ty, tz) {
    const sb = -Math.max(-0.95, Math.min(0.95, ahead)); // sin of the turn about x
    const cb = Math.sqrt(1 - sb * sb);
    writeRYRX(m, o, cy, sy, cb, sb, tx, ty, tz);
  }
  function armM(m, o, cy, sy, angle, tx, ty, tz) {
    writeRYRX(m, o, cy, sy, Math.cos(angle), Math.sin(angle), tx, ty, tz);
  }
  // a turn about y (cos cy, sin sy) then about x (cb, sb), and a place
  function writeRYRX(m, o, cy, sy, cb, sb, tx, ty, tz) {
    m[o] = cy; m[o + 1] = 0; m[o + 2] = -sy; m[o + 3] = 0;
    m[o + 4] = sy * sb; m[o + 5] = cb; m[o + 6] = cy * sb; m[o + 7] = 0;
    m[o + 8] = sy * cb; m[o + 9] = -sb; m[o + 10] = cy * cb; m[o + 11] = 0;
    m[o + 12] = tx; m[o + 13] = ty; m[o + 14] = tz; m[o + 15] = 1;
  }

  // the fallback: each shown walker's triangles carried by his bones into the one plain mesh
  function cpuPose(k, w) {
    const pos = current.geometry.attributes.position.array;
    const src = w.body.pos, bone = w.body.bone;
    const m = cpuMats;
    const base = k * B * 16;
    let o = k * V * 3;
    for (let v = 0; v < V; v++) {
      const mo = base + bone[v] * 16;
      const x = src[v * 3], y = src[v * 3 + 1], z = src[v * 3 + 2];
      pos[o] = m[mo] * x + m[mo + 4] * y + m[mo + 8] * z + m[mo + 12];
      pos[o + 1] = m[mo + 1] * x + m[mo + 5] * y + m[mo + 9] * z + m[mo + 13];
      pos[o + 2] = m[mo + 2] * x + m[mo + 6] * y + m[mo + 10] * z + m[mo + 14];
      o += 3;
    }
  }

  function poseAll(dt) {
    posedCount = 0;
    farthestPosed = 0;
    const skin = current.mode === 'skin';
    const m = skin ? current.skeleton.boneMatrices : cpuMats; // three may swap the array for a bigger one: read it each time
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      // the glance: toward him while he is near and ahead of the walker
      let g = 0;
      if (w.dist < 6) {
        const a = Math.atan2(himX - w.x, himZ - w.z) - w.yaw;
        const d = a - Math.round(a / (Math.PI * 2)) * Math.PI * 2;
        if (Math.abs(d) < 1.4) g = Math.max(-0.7, Math.min(0.7, d));
      }
      w.glance += (g - w.glance) * Math.min(1, 3 * dt);
      if (w.dist > CROWD.POSE_R && w.posed) continue; // beyond 140: left as he was last posed
      // A detailed passerby replaces, rather than overlays, this slot. Keep
      // the matrices valid and tuck the unused body beneath the pavement.
      poseWalker(w, m, k * B * 16);
      if (w.detailed) {
        for (let b = 0; b < B; b++) m[(k * B + b) * 16 + 13] -= 50;
      }
      if (!skin) cpuPose(k, w);
      w.posed = true;
      posedCount++;
      if (w.dist > farthestPosed) farthestPosed = w.dist;
    }
    if (skin) poseDirty = true;
    else {
      const p = current.geometry.attributes.position;
      p.clearUpdateRanges();
      p.addUpdateRange(0, shown * V * 3);
      p.needsUpdate = true;
    }
  }

  // ---------- the step ----------

  function update(dt, him, hour, on) {
    if (wantCpu && current.mode === 'skin') {
      wantCpu = false;
      useMode('cpu');
    }
    // off, or no place for him (missing or not finite): hidden, nothing steps, the walkers keep where they were
    // (a NaN read as 0 would deal the crowd at the world's origin and then all of it again round him on his return)
    const hxNow = Number(him?.x), hzNow = Number(him?.z);
    if (!on || !him || !Number.isFinite(hxNow) || !Number.isFinite(hzNow)) {
      object.visible = false;
      wasOn = false;
      return;
    }
    const step_ = Math.max(0, Math.min(Number(dt) || 0, 0.25));
    const jump = himKnown ? Math.hypot(hxNow - himX, hzNow - himZ) : Infinity;
    stepNo++;
    if (wasOn && step_ > 0 && jump < CROWD.TELEPORT) {
      himVX = (hxNow - himX) / step_;
      himVZ = (hzNow - himZ) / step_;
    } else himVX = himVZ = 0;
    himX = hxNow;
    himZ = hzNow;
    himSpeed = Math.max(0, Number(him.speed) || 0);
    himR = Math.max(0, Number(him.r) || 0); // 1.6 while he rides (the city's word: RULINGS R33), else 0
    himKnown = true;
    want = crowdCount(hour, current.cap);
    if (!dealt || jump >= CROWD.TELEPORT) dealAll(want);
    wasOn = true;
    object.visible = true;

    // the clock: more come on (each dealt out of his sight first), or the farthest go home: the (shown − want)
    // farthest from him take the turnings away from him, and once beyond SIGHT_R they are gone (the farthest
    // of all first). Who is shown is the draw range's first `shown` slots: one gone is swapped to the tail.
    for (let n = 0; shown < want && n < 12; n++) {
      if (!redeal(slots[shown], shown)) break;
      shown++;
    }
    let cut = Infinity; // walkers at least this far off are the ones going home
    if (shown > want) {
      for (let k = 0; k < shown; k++) distBuf[k] = slots[k].dist;
      cut = distBuf.subarray(0, shown).sort()[want];
    }
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      const leave = w.dist >= cut;
      if (leave === w.leave) continue;
      w.leave = leave;
      // one just sent home thinks again about his next turning (while it is still a few steps off)
      const lane = L[w.lane];
      if (leave && w.lane >= 0 && w.s >= 0 && w.s <= lane.len && (w.dir > 0 ? lane.len - w.s : w.s) > 3.5) chooseNext(w);
    }
    for (let n = 0; shown > want && n < 3; n++) {
      let far = -1;
      for (let k = 0; k < shown; k++) if (slots[k].dist > CROWD.SIGHT_R && (far < 0 || slots[k].dist > slots[far].dist)) far = k;
      if (far < 0) break;
      swapSlots(far, shown - 1);
      shown--;
    }
    // one more than REDEAL_R off: dealt again out of his sight, toward him
    for (let k = 0; k < shown; k++) {
      const w = slots[k];
      w.dist = Math.hypot(w.x - himX, w.z - himZ);
      if (w.dist > CROWD.REDEAL_R && !w.leave) redeal(w, shown);
    }
    if (step_ > 0) step(step_);
    nearby?.update(object, slots, shown, step_, current.mode === 'skin');
    poseAll(step_);
    current.geometry.setDrawRange(0, shown * V);
    current.sphere.center.set(himX, 1, himZ);
  }

  return {
    object,
    update,
    stats: () => ({
      mode: current.mode,
      walkers: current.cap,
      shown,
      want,
      posed: posedCount,
      triangles: object.visible ? shown * T + (nearby?.triangles ?? 0) : 0,
      trianglesBuilt: current.cap * T,
      perWalker: T,
      bones: current.mode === 'skin' ? current.cap * B : 0,
      boneSide: current.mode === 'skin' ? boneSide(current.cap) : 0,
      calls: object.visible && shown > 0 ? 1 + (nearby?.calls ?? 0) : 0,
      deals,
      redeals,
      redealNearest,
      farthestPosed,
      lanes: L.length,
    }),
    walkers: () =>
      slots.slice(0, current.cap).map((w, k) => ({
        slot: k,
        shown: k < shown,
        x: w.x,
        z: w.z,
        yaw: w.yaw,
        lane: w.lane >= 0 ? L[w.lane].id : null,
        laneIndex: w.lane,
        s: w.s,
        off: w.off,
        dir: w.dir,
        speed: w.speed,
        busy: w.lane >= 0 ? L[w.lane].busy : 0,
        id: w.id,
        kind: w.look.kind,
        woman: w.look.woman,
        carry: w.look.carry,
        legLength: w.rig.L,
        tris: w.body.tris,
      })),
    dispose() {
      nearby?.dispose();
      object.removeFromParent();
      current.mesh.removeFromParent();
      current.geometry.dispose();
      current.skeleton?.dispose();
      material.dispose();
    },
  };
}
