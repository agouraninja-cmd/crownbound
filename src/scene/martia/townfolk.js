import * as THREE from 'three';
import { mesh, bake, tone, makeRng, hull } from '../meshUtils.js';
import { buildWoman, createWomanAnimator, FIGURE } from '../../folk/figure.js';
import { buildMan, createManAnimator, MAN } from '../../folk/man.js';
import { createChores, choreIs } from '../../folk/chores.js';
import { skinFigure } from '../../folk/skin.js';
import { tailor, finishFigure } from './folkSurface.js';
import { lampLit } from './lamplight.js';
import { lookFor, personSeed } from '../peaks/people.js';
import { buildHorse, HORSE } from '../horse.js';

// THE TOWNSFOLK OF MARTIA — src/scene/martia/townfolk.js. Owner: PEOPLE (folk). LAZY: part of the one Martia chunk.
//
// Every named person of the city is made here, and nowhere lower: the smith, the waiters, the knights, the judges,
// the steward and his field. Each is the village's own figure (src/folk/man.js, src/folk/figure.js) dressed for
// what he does, folded into ONE skinned mesh (src/folk/skin.js) of the one townsfolk material — one draw call a
// figure, and one more for a tool while it is in hand. Sites make no people (DESIGN §3): a DISTRICT makes its own
// at the places its site wrote, steps them from its own update(dt), shows the nearest within its share of the
// figure budget (RULINGS R22) and disposes them.
//
// EVERYTHING IS IN WORLD COORDINATES: `at` = { x, z, facing } (facing as Object3D.rotation.y: 0 looks along +z).
// Nothing moves a figure but its owner's calls and its own update(dt, him).
//
//   KINDS     smith, apprentice, waiter, cook, barkeep, doorman, guard, knight, artificer, judge, steward,
//             stallholder, diner, rider (the jockey on foot)
//   SEAT_H    0.46 — the top of EVERY seat in Martia above its floor (RULINGS R26; its twins: SEAT_H in
//             src/scene/martia/roomkit.js and the player's seat in CORE-body's file). A seat's data carries no height.
//   CHORES    the chores (loops) the brief names, and one more: hammer (the smith's, at the anvil: an iron hammer
//             and the hot iron in his tongs), bellows, wipe, stir, carry, write (standing on a board; seated, at the
//             bench before him), tinker (at a stall's bench, about 0.85 high), guard, flag, spar, fold (arms crossed).
//             Any other name of src/folk/chores.js works too (knead, pour, sweep, tally, oversee…), and
//             'tinker-low' is chores.js's own tinker, crouched over work on the ground.
//   GESTURES  nod, wave, point, bow, clap, drink, eat, cheer: each plays once (2–3 s), standing or seated, and the
//             chore comes back after it.
//
//   person(kind, { parent, at, look?, seat?, chore?, phase?, seed? }) → p
//     parent   an Object3D in WORLD coordinates (a district hands ctx.city.live: RULINGS R14, R21); the figure's
//              group is added to it. None: the caller adds p.group itself.
//     at       WORLD { x, z, facing } where the feet stand
//     look     overrides of the drawn look: { woman: bool (not for smith, doorman, guard, knight, rider: men), ...colors
//              of man.js MAN_LOOK / figure.js WOMAN_LOOK } (headdress 'kerchief' | 'hood': a 'veil' asked for is a
//              kerchief — a wimple reads as a nun's, and Martia has no religion)
//              and a kind's own keys (knight: field, tincture, device 'chevron'|'bars'|'beast'; artificer: brass
//              'arm'|'leg'|null; guard: arm 'halberd'|'spear' (what his chore 'guard' stands); steward: flag
//              [c1, c2]; rider: silk, sash, cap; order: 'wizard'|'dragic'|'meric')
//     seat     a WORLD { x, z, facing } seat to begin on (its middle; it carries no height: SEAT_H)
//     chore    a chore to begin at (a name of CHORES, or of chores.js); phase: where in its round to begin (0…1)
//     seed     the figure's own stream of chance: two seeds, two looks; one seed, the same figure. Default: from
//              the kind and the place.
//   p = { group, kind, woman, size, seed, at, x, z, seated, shown, hit, working,
//         place(at), face(x, z), turnTo(x, z), turnBack(), show(bool), update(dt, him), say(on),
//         sit(seat) → bool, stand() → bool, chore(name | null, { phase }) → bool, carry(thing | null, { high }),
//         nod(), wave(), point(), bow(), clap(), drink(), eat(), cheer(), gesture(name) → bool, headAt(out),
//         dispose(), rig }
//     x, z       where the figure stands NOW (live getters: true after place(), and all along a walker's way)
//     at         where it was last SET: { x, z, facing } (place, a seat's stand-before point, a walk's end)
//     turnTo     turns it (at 2.2 rad/s) to face a point and takes its hands off the work; seated, it only looks;
//                a walker stops where it is. turnBack: back to the way it was set, to the work, to its way. With
//                nod(), x and z these are all main.js's talkTo(npc, script) reads: a district calls
//                ctx.talkTo(p, script) with the person itself.
//     face(x, z) sets the way it stands for good (turned to at the same pace); ignored seated (→ false).
//     update(dt, him)  him = the player's WORLD { x, z } (y optional) or null (= near). Joints are turned every call
//                within 22 of him, one call in four out to 60, not at all beyond. Hidden (show(false)): nothing.
//                A dt that is not a finite number ≥ 0 is ignored (the same for a walker's and a rider's update).
//     say(on)    a line of theirs is being said: the mouth keeps time, the head and a hand with it (a talk's onVoice)
//     sit(seat)  set before the seat at once and let down onto it (~1 s): the hips come to rest SEAT_H high, the
//                feet on the floor. stand() brings it up again over the same feet (the seat's stand-before point:
//                about 0.27 before the seat's middle, along its facing).
//     chore(name, { phase }) → false (and a warning, once) for a name nobody knows, a gesture's (they play once:
//                call the gesture) or carry()'s own rows: never silently ignored.
//                null: hands free. Left off while somebody talks to it (turnTo), taken up again after (turnBack).
//     carry(thing, { high })  'tray' | 'dish' | 'cup' | 'jug' | a THREE.Object3D of the caller's (its origin is
//                set between the hands; carry(null) takes it out of them and hands it back, unparented, for the
//                caller to put down; a later carry() of anything lets go of it the same way — the figure's
//                dispose() never frees the caller's own) | null. high: a tray borne up on the right palm (the
//                brisk waiter's flourish). While carrying, the hands keep the load: no gesture (→ false), no
//                chore (it waits).
//     working    0…1, how far its hands are in its chore (0 while it is talked to)
//     hit        what landed this update — 'clang' (the smith's blow), 'clash' (a sparring blow), 'tick' (the
//                artificer's tap), or a chores.js row's own ('tap'…) — or null: the district's to sound, or not
//     headAt(out) the top of the head in the world (for a tag over it)
//   walker(kind, { parent, at, pace = 1.3, look?, seed? }) → w: everything a person has, and
//     goTo({ x, z } | [{ x, z }…], { pace, then }) → bool   walks straight to the point (or along the points in
//                turn) at `pace` units a second (1.5 a quick waiter, 1.3 brisk, 1.1 a stroll), the feet in step with
//                the ground covered; no path-finding (the district gives the points). then() is called once, on
//                arrival (where it may sit(), or goTo() on). A seated walker stands first, and only then goes.
//                A hidden walker still goes on along its way (its place only: no joint is turned; one that was
//                seated is up at once, as nobody sees it rise).
//     arrived    true while it has nowhere left to go;  speed  its speed now;  stop()  stands where it is
//     place(at)  as a person's, and its way and its then() are dropped
//   rider(look, { parent, at, seed }) → r — a jockey astride a saddled horse, for the racecourse's field:
//     look       { silk, sash, cap, coat, mane } — a jockey's colors and the horse's (all optional, the rest drawn)
//     r = { group, horse, kind, seed, look, x, z, speed, shown, place({ x, z, facing }), setPace(unitsPerSecond),
//           update(dt), show(bool), dispose(), rig }
//     update(dt) only ANIMATES (the horse's gait by setPace, horse.js GAITS; the jockey in the saddle, his feet in
//     the irons, his hands on the reins, down over the withers as the pace rises): the district moves the pair
//     with place() each step and setPace() as its speed changes. Two draw calls (the horse's skin and the jockey's).
//   bout(a, b) → bool   two standing knights set to spar each other: each faces the other, one a half round
//                behind, so one cuts as the other parries (stand them about 1.8 apart). The club's show bout (R18).
//                false (nothing set) if either is seated.
//
// HOW (for whoever changes it): a person is a raw figure (as theater.js performer() builds one) whose chore layer
// is this file's own: chores.js's rows are worked by chores.js's own layer (createChores, untouched), and this
// file's rows (hammer, bellows, carry, write, tinker, guard, flag, spar, fold, and every gesture) by a copy of its
// engine here (TOWN_ROWS, TOWN_TOOLS) — so the figure's animator stays the only thing that turns a joint. Seated,
// the woman's figure is lifted onto the seat and her gown let down to the floor (her own seats are lower than
// 0.46); the man's legs are laid to the floor before the seat when his own reach does not get there.
// Every new thing has its own seeded stream: a figure's dress `makeRng(personSeed('townfolk:<kind>:<seed>') ^ …)`;
// its body comes from people.js lookFor() of that id (the body's own stream). No light. A figure casts a shadow as
// the village's people do; tools are plain meshes on its joints.

export const KINDS = ['smith', 'apprentice', 'waiter', 'cook', 'barkeep', 'doorman', 'guard', 'knight', 'artificer', 'judge', 'steward', 'stallholder', 'diner', 'rider'];
export const SEAT_H = 0.46;
export const CHORES = ['hammer', 'bellows', 'wipe', 'stir', 'carry', 'write', 'tinker', 'guard', 'flag', 'spar', 'fold'];
export const GESTURES = ['nod', 'wave', 'point', 'bow', 'clap', 'drink', 'eat', 'cheer'];

const NEAR = 22; // joints turned every call within this of him…
const SEEN = 60; // …one call in four out to this; beyond it, not at all
const TURN = 2.2; // radians a second, turning on the spot (people.js's own)
const WALK_TURN = 7; // …and turning to the way while walking
const RAMP = 0.1; // seconds to come up to pace, and to come down from it into the last mark
const TAU = Math.PI * 2;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pick = (rng, list) => list[Math.floor(rng() * list.length)];

// the two figures' shoulder heights and arm lengths, as chores.js wants them (people.js WOMAN_D / MAN_D, copied)
const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm };
const MAN_D = { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm };

// ONE material for every townsfolk skin: one program, one set of uniforms (no unskinned mesh may wear it: skin.js)
const TOWNSFOLK = lampLit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .65 }));
TOWNSFOLK.name = 'townsfolk';

// What the figures carry for the village's own folk and no townsman needs (people.js unburden, copied)
function unburden(rig, woman) {
  const spare = woman ? [rig.lapCloth, rig.lapFall, rig.bundle, rig.pod, rig.rush, ...(rig.thread ?? [])] : [rig.leggett, rig.handful, rig.rod, rig.hook, rig.shouldered];
  for (const o of spare) o?.parent?.remove(o);
}

// ---------------------------------------------------------------------------------------------------------------
// COLOUR — the city is pale grey stone: the people carry the colour
// ---------------------------------------------------------------------------------------------------------------
const BRIGHT = [0x2f6fb0, 0xb23a48, 0x3a8a5a, 0xd08a2a, 0x7a3f9a, 0x2f8f8a, 0xc9a23a, 0x8a3a2a, 0x4a5a8a, 0x6a7a3a, 0xa8506a, 0x3a6a7a];
const MUTED = [0x7d7058, 0x6b6f5a, 0x5f6b78, 0x8a6a4a, 0x7a5a52, 0x6a5a70, 0x9a8a5a, 0x566a5c, 0x8a7a6a, 0x70584a];
const DARK = [0x2a2a30, 0x3a2a26, 0x24303a, 0x2f3a2a, 0x3a2430, 0x30302a];
const LINEN = [0xefe8d6, 0xe6dcc4, 0xf2ece0];
const LEATHER = [0x6a4428, 0x5a3a24, 0x7a5434, 0x4a3020];
const HOODS = [0x8a4f32, 0x5a6a3a, 0x4a5560, 0x9a7a3a, 0x6a3a3a, 0x3f5a5a];
const HOSE = [0x5b4b3a, 0x4a4a52, 0x3e3a34, 0x6a5a48];
const GUARD_GREY = [0x8a8f94, 0x7f858c, 0x939a9f];
const FIELDS = [0xe6dfcd, 0x2f5a9a, 0x9a2f2f, 0x2f6a3a, 0xc9a24a, 0x4a4a58, 0x6a3a7a];
const TINCTURES = [0xa63a2c, 0xd9b23a, 0xf0e8d8, 0x1f2a46, 0x2f5a3a];
const COATS = [[0x7a4a2a, 0x2a1a10], [0x9a5428, 0x6a3a1a], [0xb8b2a6, 0x5a5650], [0x3a2a20, 0x1a120c], [0xb08d5a, 0x3a2a1a]]; // horse.js's own: bay, chestnut, grey, near black, dun
const BRASS = 0xb8913c; // the artificers' (src/player/armor.js)
const STEEL = 0x9aa0a6;
const IRON = 0x55575b;
const GILT = 0xb8963f;
const BLADE = 0x8a9096; // a waster's dull steel

const lum = (hex) => (0.299 * ((hex >> 16) & 255) + 0.587 * ((hex >> 8) & 255) + 0.114 * (hex & 255)) / 255;
// a colour of `list` that stands out on `on` (lightness apart by `apart`), else the most apart
function against(rng, list, on, apart = 0.28) {
  const ok = list.filter((c) => Math.abs(lum(c) - lum(on)) >= apart);
  if (ok.length) return pick(rng, ok);
  return list.reduce((a, b) => (Math.abs(lum(b) - lum(on)) > Math.abs(lum(a) - lum(on)) ? b : a));
}

// ---------------------------------------------------------------------------------------------------------------
// WORN PIECES — each built on the joint it rides (man.js and figure.js say where those are), baked into the
// figure's own cloth before it is skinned, so the one skin takes it in
// ---------------------------------------------------------------------------------------------------------------
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const flat = (m, z) => ((m.scale.z = z), m);

// Each circle fastens its mantle with its own brooch. The paired cords
// follow the slope of the cape up to the shoulder seams.
function clasp({ chest }, order, woman) {
  const y = woman ? .263 : .282, z = .172;
  const metal = order === 'dragic' ? 0xc9badb : order === 'meric' ? 0xd4bb76 : 0xffcb56;
  for (const s of [-1, 1]) {
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, y, z), new THREE.Vector3(s*.066, y+.024, .163),
      new THREE.Vector3(s*.119, y+.062, .121), new THREE.Vector3(s*.149, y+.084, .084),
    ]);
    chest.add(mesh(new THREE.TubeGeometry(path, 10, .004, 4), metal));
  }
  if (order === 'meric') {
    for (const s of [-1, 1]) {
      const leaf = mesh(new THREE.SphereGeometry(.017, 8, 5), s < 0 ? 0x75bf81 : 0xb7da82,
        { x: s*.021, y, z, rz: -s*.72 });
      leaf.scale.set(.92, 1.96, .44);
      chest.add(leaf);
    }
    chest.add(mesh(new THREE.OctahedronGeometry(.018), 0x55c6b6, { y: y-.03, z }));
  } else if (order === 'dragic') {
    chest.add(mesh(new THREE.TorusGeometry(.032, .005, 4, 4), metal, { y, z }));
    const gem = mesh(new THREE.OctahedronGeometry(.020), 0x9d64df, { y, z });
    gem.scale.y = 1.33;
    chest.add(gem);
    chest.add(mesh(new THREE.OctahedronGeometry(.012), metal, { y: y-.045, z }));
  } else {
    for (let i = 0; i < 10; i++) {
      const a = TAU*i/10;
      chest.add(mesh(new THREE.ConeGeometry(.008, .023, 5), metal,
        { x: Math.sin(a)*.031, y: y+Math.cos(a)*.031, z, rz: -a }));
    }
    chest.add(mesh(new THREE.TorusGeometry(.02, .004, 4, 16), metal, { y, z }));
    chest.add(mesh(new THREE.IcosahedronGeometry(.018), 0xc84323, { y, z }));
  }
}

// a surcoat (a man's): over the chest and shoulders, and hung from the belt to the knee (trainingYard.js buildKnight)
function surcoat(rig, color, { long = 0.4 } = {}) {
  const { chest, body } = rig;
  chest.add(flat(mesh(cyl(0.179, 0.16, 0.33, 10), color, { y: 0.162 }), 0.76));
  chest.add(flat(mesh(cyl(0.108, 0.208, 0.095, 10), tone(color, 0.97), { y: 0.357 }), 0.8));
  body.add(flat(mesh(cyl(0.172, 0.172 + long * 0.18, long, 10), color, { y: 0.095 - long / 2 }), 0.8));
  body.add(flat(mesh(cyl(0.173 + long * 0.18, 0.176 + long * 0.18, 0.03, 10), tone(color, 0.84), { y: 0.095 - long }), 0.8));
}
// the front of that surcoat's breast at (x, y), in the chest's frame (buildKnight's own measure)
const breastZ = (x, y) => 0.76 * (0.16 + (0.019 * (y + 0.003)) / 0.33) - 0.2466 * Math.abs(x);
// a flat shape laid ON the breast: points [x, y] of a convex outline, raised a hair off the cloth
function onBreast(chest, outline, color) {
  const pts = [];
  const lay = (x, y) => pts.push([x, y, breastZ(x, y) + 0.002], [x, y, breastZ(x, y) + 0.011]);
  for (const [x, y] of outline) lay(x, y);
  // a shape across the middle rides over the breast's ridge (the cloth stands furthest out at x = 0)
  const xs = outline.map(([x]) => x);
  if (Math.min(...xs) < 0 && Math.max(...xs) > 0) for (const [, y] of outline) lay(0, y);
  chest.add(mesh(hull(pts), color, { shadow: false }));
}
// a knight's device on his breast: a chevron, two bars, or a beast passant (never a cross)
function device(chest, kind, color) {
  if (kind === 'chevron') {
    for (const s of [-1, 1]) onBreast(chest, [[s * 0.003, 0.29], [s * 0.003, 0.236], [s * 0.1, 0.176], [s * 0.1, 0.122]].map(([x, y]) => [x, y]), color);
  } else if (kind === 'bars') {
    for (const y of [0.25, 0.17]) onBreast(chest, [[-0.1, y], [0.1, y], [0.1, y + 0.035], [-0.1, y + 0.035]], color);
  } else {
    // a beast walking to his right: a body, a head, four legs, a tail lifted
    onBreast(chest, [[-0.05, 0.2], [0.04, 0.2], [0.045, 0.235], [-0.055, 0.235]], color);
    onBreast(chest, [[-0.085, 0.225], [-0.05, 0.225], [-0.05, 0.265], [-0.085, 0.262]], color);
    for (const x of [-0.045, -0.02, 0.012, 0.036]) onBreast(chest, [[x, 0.165], [x + 0.012, 0.165], [x + 0.012, 0.205], [x, 0.205]], color);
    onBreast(chest, [[0.04, 0.226], [0.052, 0.232], [0.075, 0.27], [0.066, 0.274]], color);
  }
}
// the city's badge on a guard's breast: a gear, and a horseshoe within it (never a cross)
function badge(chest, z0 = 0) {
  const y = 0.25;
  const z = breastZ(0, y) + 0.008 + z0;
  chest.add(mesh(cyl(0.04, 0.04, 0.01, 10), BRASS, { y, z, rx: Math.PI / 2, shadow: false }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    chest.add(mesh(box(0.016, 0.016, 0.01), BRASS, { x: Math.sin(a) * 0.046, y: y + Math.cos(a) * 0.046, z, rz: -a, shadow: false }));
  }
  chest.add(mesh(new THREE.TorusGeometry(0.02, 0.0055, 3, 9, Math.PI * 1.45), IRON, { y: y + 0.002, z: z + 0.006, rz: -Math.PI * 0.225 - Math.PI / 2 + Math.PI, shadow: false }));
}
// a sash from the right shoulder to the left hip, front and back
function sash(rig, woman, color) {
  const { chest } = rig;
  const z = woman ? 0.128 : 0.133;
  chest.add(mesh(box(0.06, 0.42, 0.012), color, { x: 0.0, y: 0.2, z, rz: 0.62, rx: -0.05, shadow: false }));
  chest.add(mesh(box(0.06, 0.42, 0.012), tone(color, 0.9), { x: 0.0, y: 0.2, z: -z + 0.01, rz: -0.62, rx: 0.05, shadow: false }));
}
// a vest (a waiter's, a barkeep's): a dark body over the shirt, the shirt showing at the throat
function vest(rig, woman, color, shirt) {
  const { chest } = rig;
  if (woman) chest.add(flat(mesh(cyl(0.172, 0.146, 0.3, 10), color, { y: 0.15 }), 0.75));
  else chest.add(flat(mesh(cyl(0.176, 0.156, 0.3, 10), color, { y: 0.15 }), 0.75));
  chest.add(mesh(box(0.06, 0.1, 0.02), shirt, { y: 0.27, z: woman ? 0.12 : 0.124, rx: -0.12, shadow: false }));
}
// a waist apron (no bib), from the belt to the knee (the man's): front only
function waistApron(rig, color, long = 0.3) {
  rig.body.add(mesh(box(0.27, long, 0.014), color, { y: 0.085 - long / 2, z: 0.158, rx: -0.13 }));
}
// a cloth over the left forearm
function armCloth(rig, woman) {
  const fore = rig.arms[1].fore;
  fore.add(mesh(box(0.11, 0.13, 0.016), 0xf4f0e6, { x: 0.0, y: -0.07, z: 0.052, shadow: false }));
  fore.add(mesh(box(0.11, 0.1, 0.016), 0xe8e2d4, { x: 0.0, y: -0.06, z: -0.052, shadow: false }));
  void woman;
}
// a rag over the left shoulder
function shoulderRag(rig) {
  rig.chest.add(mesh(box(0.1, 0.03, 0.26), 0xd8d0bc, { x: 0.14, y: 0.395, z: 0.0, rz: -0.35 }));
}
// a cook's puffed linen cap
function cookCap(rig, woman) {
  const y = woman ? 0.27 : 0.28;
  rig.head.add(mesh(cyl(0.15, 0.152, 0.08, 9), 0xf6f2e8, { y, z: -0.01, rx: -0.08 }));
  rig.head.add(mesh(new THREE.SphereGeometry(0.175, 9, 4, 0, TAU, 0, Math.PI / 2), 0xf6f2e8, { y: y + 0.03, z: -0.016, rx: -0.08 }));
}
// a felt cap with a feather (the steward's)
function featherCap(rig, color, feather) {
  rig.head.add(mesh(new THREE.SphereGeometry(0.166, 8, 4, 0, TAU, 0, 1.05), color, { y: 0.17, rx: -0.1 }));
  rig.head.add(mesh(cyl(0.17, 0.17, 0.035, 9), tone(color, 0.85), { y: 0.25, rx: -0.1 }));
  rig.head.add(mesh(new THREE.ConeGeometry(0.03, 0.26, 4), feather, { x: 0.12, y: 0.33, z: -0.06, rz: -0.5, rx: -0.3, shadow: false }));
}
// a steel cap, round with a brim (a guard's)
function kettleHat(rig) {
  rig.head.add(mesh(new THREE.SphereGeometry(0.17, 8, 4, 0, TAU, 0, Math.PI / 2), STEEL, { y: 0.19 }));
  rig.head.add(mesh(cyl(0.25, 0.25, 0.02, 10), tone(STEEL, 0.88), { y: 0.2 }));
}
// goggles pushed up on the brow, on a strap round the head
function goggles(rig, woman) {
  const y = woman ? 0.25 : 0.255;
  const z = woman ? 0.135 : 0.14;
  for (const s of [-1, 1]) {
    rig.head.add(mesh(cyl(0.036, 0.036, 0.045, 8), BRASS, { x: s * 0.056, y, z, rx: Math.PI / 2 - 0.45 }));
    rig.head.add(mesh(cyl(0.028, 0.028, 0.012, 8), 0x2a3a3a, { x: s * 0.056, y: y + 0.008, z: z + 0.018, rx: Math.PI / 2 - 0.45, shadow: false }));
  }
  // the strap round the head, up at the goggles in front and down at the nape
  rig.head.add(mesh(new THREE.TorusGeometry(0.156, 0.011, 3, 12), 0x3a2a1c, { y: y - 0.04, z: -0.005, rx: Math.PI / 2 - 0.26, shadow: false }));
}
// a tool belt: wide leather, pouches, a wrench hung at the hip
function toolBelt(rig, woman) {
  const { body } = rig;
  const y = woman ? 0.085 : 0.075;
  const r = woman ? 0.158 : 0.17;
  body.add(flat(mesh(cyl(r, r + 0.004, 0.055, 10), 0x4a3020, { y }), 0.8));
  body.add(mesh(box(0.07, 0.08, 0.045), 0x6a4428, { x: -0.13, y: y - 0.05, z: 0.09, rz: 0.1 }));
  body.add(mesh(box(0.06, 0.07, 0.045), 0x6a4428, { x: 0.15, y: y - 0.045, z: 0.06, rz: -0.12 }));
  body.add(mesh(box(0.02, 0.16, 0.012), STEEL, { x: -0.175, y: y - 0.1, z: 0.0, rz: 0.12 }));
  body.add(mesh(new THREE.TorusGeometry(0.022, 0.008, 3, 7), STEEL, { x: -0.185, y: y - 0.19, z: 0.0, ry: Math.PI / 2 }));
}
// a gear at a joint (cyberware's)
function gearAt(group, { x = 0, y = 0, z = 0, r = 0.05, ry = 0 } = {}) {
  group.add(mesh(cyl(r, r, 0.016, 10), BRASS, { x, y, z, rz: Math.PI / 2, ry }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    group.add(mesh(box(0.018, 0.016, 0.016), tone(BRASS, 0.85), { x, y: y + Math.cos(a) * (r + 0.006), z: z + Math.sin(a) * (r + 0.006), rx: a, ry, shadow: false }));
  }
}
// a joint's baked cloth recoloured to brass (a mechanical arm or leg: "cyberware")
function brassen(group, cloth) {
  for (const o of group.children) {
    if (!o.isMesh || o.material !== cloth || !o.geometry.attributes.color) continue;
    const col = o.geometry.attributes.color;
    const b = new THREE.Color(BRASS);
    for (let i = 0; i < col.count; i++) {
      const k = 0.78 + 0.35 * (0.3 * col.getX(i) + 0.59 * col.getY(i) + 0.11 * col.getZ(i));
      col.setXYZ(i, Math.min(1, b.r * k), Math.min(1, b.g * k), Math.min(1, b.b * k));
    }
    col.needsUpdate = true;
  }
}
// a scabbarded sword at the left hip (buildKnight's)
function scabbard(rig) {
  const sword = new THREE.Group();
  sword.position.set(0.214, 0.072, 0.0);
  sword.rotation.set(0.42, 0, 0);
  sword.add(mesh(box(0.024, 0.56, 0.052), 0x3d2a1e, { y: -0.28 }));
  sword.add(mesh(box(0.03, 0.07, 0.056), tone(GILT, 0.9), { y: -0.54 }));
  sword.add(mesh(box(0.026, 0.026, 0.2), STEEL, { y: 0.024 }));
  sword.add(mesh(cyl(0.016, 0.018, 0.105, 6), 0x4a3526, { y: 0.09 }));
  rig.body.add(sword);
}
// a mail coif pushed back: a roll round the neck
function coifRoll(rig) {
  rig.chest.add(mesh(new THREE.TorusGeometry(0.09, 0.037, 4, 9), 0x7f858c, { y: 0.44, z: -0.012, rx: Math.PI / 2 + 0.2 }));
}
// a jockey's silks: a sash across, a peaked cap, tall boots
function silks(rig, { sash: sashColor, cap }) {
  sash(rig, false, sashColor);
  rig.head.add(mesh(new THREE.SphereGeometry(0.164, 8, 4, 0, TAU, 0, 1.2), cap, { y: 0.165, rx: -0.15 }));
  rig.head.add(mesh(box(0.16, 0.014, 0.09), tone(cap, 0.8), { y: 0.205, z: 0.16, rx: 0.12 }));
  for (const leg of rig.legs) leg.shin.add(mesh(cyl(0.054, 0.046, 0.17, 7), 0x2a1f18, { y: -0.17 }));
}
// a broad man: his chest and hips made wider, his shoulders set out to match (the doorman)
function broaden(rig, k = 1.12) {
  for (const g of [rig.chest, rig.body]) for (const o of g.children) if (o.isMesh) o.geometry.scale(g === rig.chest ? k : 1 + (k - 1) * 0.6, 1, 1 + (k - 1) * 0.5);
  for (const a of rig.arms) a.upper.position.x *= 1 + (k - 1) * 0.9;
}
// a woman's tabard or a man's: a long panel down the front (the steward's colours)
function tabardFront(rig, woman, c1, c2) {
  const { chest } = rig;
  const z = woman ? 0.128 : 0.134;
  chest.add(mesh(box(0.11, 0.3, 0.012), c1, { x: -0.055, y: 0.17, z, rx: -0.04 }));
  chest.add(mesh(box(0.11, 0.3, 0.012), c2, { x: 0.055, y: 0.17, z, rx: -0.04 }));
  if (!woman) {
    rig.body.add(mesh(box(0.11, 0.3, 0.012), c1, { x: -0.055, y: -0.06, z: 0.165, rx: -0.12 }));
    rig.body.add(mesh(box(0.11, 0.3, 0.012), c2, { x: 0.055, y: -0.06, z: 0.165, rx: -0.12 }));
  }
}

// ---------------------------------------------------------------------------------------------------------------
// THE KINDS — who may be a woman, how old they run, and what each wears. dress(c) → { look, wear(rig), size, stoop,
// tools } where c = { woman, rng, look (lookFor's body), over (the caller's look) }
// ---------------------------------------------------------------------------------------------------------------
const WOMAN_SHARE = { apprentice: 0.3, waiter: 0.5, cook: 0.5, barkeep: 0.4, artificer: 0.4, judge: 0.4, steward: 0.3, stallholder: 0.5, diner: 0.5 };
const AGE_ROLE = { apprentice: 'student', rider: 'athlete', judge: 'professor', knight: 'visitor', diner: 'visitor' };
const UPRIGHT = new Set(['knight', 'guard', 'doorman', 'rider', 'waiter', 'steward', 'apprentice', 'smith']); // never stooped
const SALT = { smith: 0x51, apprentice: 0x52, waiter: 0x53, cook: 0x54, barkeep: 0x55, doorman: 0x56, guard: 0x57, knight: 0x58, artificer: 0x59, judge: 0x5a, steward: 0x5b, stallholder: 0x5c, diner: 0x5d, rider: 0x5e };

const DRESS = {
  smith({ rng }) {
    return { look: { tunic: pick(rng, [0x8a8274, 0x7a6e5c, 0x8f7f66, 0x6f7478]), sleeves: 'rolled', apron: pick(rng, [0x4a3020, 0x5a3a24, 0x3e2a1c]), head: rng() < 0.5 ? 'bare' : 'cap', hood: 0x3a2a1e, cape: false, hose: pick(rng, HOSE) }, size: 1.05 };
  },
  apprentice({ woman, rng }) {
    if (woman) return { look: { gown: pick(rng, MUTED), linen: pick(rng, LINEN), apron: true, sleeves: 'rolled', headdress: 'kerchief' } };
    return { look: { tunic: pick(rng, MUTED), sleeves: 'rolled', apron: null, head: rng() < 0.6 ? 'cap' : 'bare', hood: pick(rng, HOODS), cape: false, hose: pick(rng, HOSE) }, wear: (rig) => waistApron(rig, 0xb8a67a, 0.26), size: 0.97 };
  },
  waiter({ woman, rng }) {
    const coat = pick(rng, DARK);
    const shirt = pick(rng, LINEN);
    if (woman) return { look: { gown: pick(rng, [0x2f4a6a, 0x6a2a32, 0x2f5a3a, 0x4a3a5a]), smock: shirt, linen: 0xf6f2e8, apron: true, sleeves: 'long', headdress: 'kerchief', purse: false }, wear: (rig) => (vest(rig, true, coat, shirt), armCloth(rig, true)) };
    return { look: { tunic: shirt, sleeves: 'long', apron: null, head: 'bare', cape: false, hose: pick(rng, [0x2a2a30, 0x3a3a40]), shoe: 0x221a14 }, wear: (rig) => (vest(rig, false, coat, shirt), waistApron(rig, 0xf6f2e8, 0.36), armCloth(rig, false)) };
  },
  cook({ woman, rng }) {
    if (woman) return { look: { gown: pick(rng, [0xd8cfae, 0xcfc6a6, 0x8a7a5a]), linen: 0xf6f2e8, apron: true, sleeves: 'rolled', headdress: 'kerchief' }, wear: (rig) => cookCap(rig, true) };
    return { look: { tunic: pick(rng, [0xe6dcc4, 0xd8cfb4, 0xefe8d6]), sleeves: 'rolled', apron: 0xf6f2e8, head: 'bare', cape: false, hose: pick(rng, HOSE) }, wear: (rig) => cookCap(rig, false) };
  },
  barkeep({ woman, rng }) {
    const coat = pick(rng, [0x5a2a2a, 0x2a3a5a, 0x3a4a2a, 0x4a3a2a]);
    if (woman) return { look: { gown: pick(rng, BRIGHT), linen: pick(rng, LINEN), apron: true, sleeves: 'rolled', headdress: rng() < 0.6 ? 'kerchief' : 'hood' }, wear: (rig) => shoulderRag(rig) };
    return { look: { tunic: pick(rng, LINEN), sleeves: 'rolled', apron: null, head: 'bare', cape: false, hose: pick(rng, HOSE), chin: rng() < 0.7 ? 'short' : 'none' }, wear: (rig) => (vest(rig, false, coat, 0xe6dcc4), waistApron(rig, pick(rng, LEATHER), 0.3), shoulderRag(rig)) };
  },
  doorman({ rng }) {
    const coat = pick(rng, [0x4a4a5c, 0x3f5a42, 0x6a4a2c, 0x5c2f30, 0x2f4a5c]);
    return { look: { tunic: tone(coat, 1.2), sleeves: 'long', apron: null, head: 'bare', cape: false, hose: pick(rng, HOSE), chin: 'short' }, wear: (rig) => (broaden(rig, 1.14), surcoat(rig, coat, { long: 0.36 })), size: 1.1 };
  },
  guard({ rng, over }) {
    const grey = pick(rng, GUARD_GREY);
    const roll = rng();
    return { look: { tunic: tone(grey, 0.82), hose: tone(grey, 0.7), sleeves: 'long', apron: null, head: 'bare', cape: false, shoe: 0x2a2622 }, wear: (rig) => (surcoat(rig, grey, { long: 0.38 }), badge(rig.chest), kettleHat(rig)), arm: over.arm ?? (roll < 0.5 ? 'halberd' : 'spear'), size: 1.02 };
  },
  knight({ rng, over }) {
    const field = over.field ?? pick(rng, FIELDS);
    const tincture = over.tincture ?? against(rng, TINCTURES, field);
    const kind = over.device ?? pick(rng, ['chevron', 'bars', 'beast']);
    return {
      look: { tunic: 0x8b9198, hose: 0x7c838a, shoe: 0x4a4440, sleeves: 'long', apron: null, head: rng() < 0.75 ? 'bare' : 'coif', coif: 0x9aa0a6, cape: false, chin: pick(rng, ['short', 'short', 'none', 'long']) },
      wear: (rig) => (surcoat(rig, field), device(rig.chest, kind, tincture), coifRoll(rig), scabbard(rig)),
      size: 1.04,
      device: kind,
    };
  },
  artificer({ woman, rng, over }) {
    const cloth = pick(rng, [0x2f4a6a, 0x3a5a7a, 0x2f6a6a, 0x2f5a5a, 0x7a5a2a, 0x4a3a5a]); // blue, teal, a russet: the artificers'
    const roll = rng();
    const brass = over.brass !== undefined ? over.brass : roll < 0.3 ? 'arm' : roll < 0.5 && !woman ? 'leg' : null;
    const wear = (rig) => {
      goggles(rig, woman);
      toolBelt(rig, woman);
      if (brass === 'arm') {
        brassen(rig.arms[0].fore, rig.cloth);
        gearAt(rig.arms[0].fore, { y: -0.01, r: 0.045 });
      }
      if (brass === 'leg' && !woman) {
        brassen(rig.legs[1].shin, rig.cloth);
        gearAt(rig.legs[1].shin, { y: 0, r: 0.05 });
      }
    };
    if (woman) return { look: { gown: cloth, linen: pick(rng, LINEN), apron: rng() < 0.5, sleeves: 'rolled', headdress: 'kerchief', purse: false }, wear, brass };
    return { look: { tunic: cloth, sleeves: 'rolled', apron: rng() < 0.5 ? pick(rng, LEATHER) : null, head: rng() < 0.6 ? 'bare' : 'cap', hood: 0x5a3a24, cape: false, hose: pick(rng, HOSE) }, wear, brass };
  },
  judge({ woman, rng }) {
    const coat = pick(rng, [0x1f2a46, 0x3a1f2a, 0x24303a, 0x2a2a30, 0x3a2a1a]);
    const band = pick(rng, [0xb23a3a, 0xd9b23a, 0x2f6fb0, 0x3a8a5a]);
    if (woman) return { look: { gown: coat, smock: 0xf2ece0, linen: 0xf2ece0, apron: false, sleeves: 'long', headdress: rng() < 0.5 ? 'hood' : 'kerchief', hood: tone(coat, 1.25), purse: false }, wear: (rig) => sash(rig, true, band) };
    return { look: { tunic: coat, sleeves: 'long', apron: null, head: rng() < 0.5 ? 'cap' : 'bare', hood: tone(coat, 0.8), cape: false, hose: 0x2a2622 }, wear: (rig) => (surcoat(rig, coat, { long: 0.46 }), sash(rig, false, band)) };
  },
  steward({ woman, rng, over }) {
    const flag = over.flag ?? [pick(rng, [0x2f6fb0, 0x3a8a5a, 0xb23a48, 0xd9a22a]), 0xf2ece0];
    if (woman) return { look: { gown: flag[0], linen: flag[1], apron: false, sleeves: 'long', headdress: 'hood', hood: flag[0] }, wear: (rig) => tabardFront(rig, true, flag[1], flag[0]), flag };
    return { look: { tunic: flag[0], sleeves: 'long', apron: null, head: 'bare', cape: false, hose: 0xe8e0cc }, wear: (rig) => (tabardFront(rig, false, flag[1], flag[0]), featherCap(rig, flag[0], flag[1])), flag };
  },
  stallholder({ woman, rng }) {
    const cloth = rng() < 0.6 ? pick(rng, BRIGHT) : pick(rng, MUTED);
    if (woman) return { look: { gown: cloth, linen: pick(rng, LINEN), apron: rng() < 0.7, sleeves: rng() < 0.5 ? 'rolled' : 'long', headdress: pick(rng, ['kerchief', 'kerchief', 'hood', 'kerchief']), hood: pick(rng, HOODS) } };
    const head = pick(rng, ['hat', 'cap', 'hood', 'bare', 'coif']);
    return { look: { tunic: cloth, sleeves: rng() < 0.5 ? 'rolled' : 'long', apron: rng() < 0.5 ? pick(rng, [...LEATHER, LINEN[0]]) : null, head, hood: pick(rng, HOODS), cape: head === 'hood' || rng() < 0.3, hose: pick(rng, HOSE) } };
  },
  diner({ woman, rng }) {
    const cloth = rng() < 0.5 ? pick(rng, BRIGHT) : pick(rng, MUTED);
    if (woman) return { look: { gown: cloth, linen: pick(rng, LINEN), apron: false, sleeves: 'long', headdress: pick(rng, ['kerchief', 'kerchief', 'hood']), hood: pick(rng, HOODS), purse: rng() < 0.6 } };
    const head = pick(rng, ['bare', 'bare', 'cap', 'hood', 'hat']);
    return { look: { tunic: cloth, sleeves: 'long', apron: null, head, hood: pick(rng, HOODS), cape: head === 'hood' || rng() < 0.5, hose: pick(rng, HOSE) } };
  },
  rider({ rng, over }) {
    const silk = over.silk ?? pick(rng, BRIGHT);
    const sashC = over.sash ?? against(rng, [...BRIGHT, 0xf2ece0, 0x1a1a1e], silk, 0.3);
    const cap = over.cap ?? (rng() < 0.5 ? sashC : silk);
    return { look: { tunic: silk, hose: 0xe8e0cc, shoe: 0x2a1f18, sleeves: 'long', apron: null, head: 'bare', cape: false, chin: 'none' }, wear: (rig) => silks(rig, { sash: sashC, cap }), size: 0.95, silk, sash: sashC, cap };
  },
};

// The look of one figure: its body from people.js lookFor (the id's own stream), its dress from a stream of its own.
function dressFor(kind, seed, over = {}) {
  const id = `townfolk:${kind}:${seed}`;
  const rng = makeRng(personSeed(id) ^ (SALT[kind] * 0x01000193));
  const share = WOMAN_SHARE[kind] ?? 0;
  const woman = share > 0 && (over.woman ?? rng() < share); // (the smith, doorman, guard, knight and jockey are men: their dress is cut for him)
  const who = lookFor(id, { woman, role: AGE_ROLE[kind] ?? 'worker' });
  const made = DRESS[kind]({ woman, rng, look: who.look, over });
  // the body's draws (skin, hair, beard, brow, lips, plait) laid under the kind's dress, the caller's look over all
  const body = {};
  for (const k of ['skin', 'hair', 'beard', 'brow', 'lips', 'chin', 'plait']) if (who.look[k] !== undefined) body[k] = who.look[k];
  const order = ['wizard', 'meric', 'dragic'].includes(over.order) ? over.order : null;
  const look = {
    order, seed: personSeed(id), age: who.age, trade: kind, tailor, brass: made.brass,
    overcoat: !woman && ['doorman', 'guard', 'knight', 'judge'].includes(kind),
    ...body, ...(woman ? {} : { pads: false, palm: false }), ...made.look,
  };
  for (const [k, v] of Object.entries(over)) if (typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') if (k in look || /^(tunic|gown|hood|hose|shoe|belt|skin|hair|apron|linen|smock|headdress|head|chin|sleeves|cape)$/.test(k)) look[k] = v;
  // no veil and wimple in Martia, even asked for (figure.js's 'veil' reads as a nun's: the no-religion rule)
  if (look.headdress === 'veil') look.headdress = 'kerchief';
  const size = Math.round(who.size * (made.size ?? 1) * 1000) / 1000;
  const stoop = UPRIGHT.has(kind) ? 0 : who.stoop;
  return { id, woman, look, wear: made.wear ?? null, size, stoop, age: who.age, made };
}

// ---------------------------------------------------------------------------------------------------------------
// TOWN CHORES — the rows chores.js does not have, in its own table's format (src/folk/chores.js says how a row is
// read: keys of places for two hands at moments of a round, in units of the shoulder's height, from the feet, +x
// the body's LEFT; `seated` rows from the hip joint), run by a copy of its engine below. Each name holds a
// standing row (`stand`) and/or a seated one (`seat`); the figure takes the one its state asks. Gestures are
// `once`: one round, then the chore it had comes back.
// ---------------------------------------------------------------------------------------------------------------
const R = 0;
const L = 1;
const HIP = 0.555; // the hip joint above the feet, in shoulder heights (both figures, near enough)
// a standing row's keys carried to the hip joint's frame, for the same gesture seated
const seatOf = (row, dz = 0) => ({
  ...row,
  seated: true,
  walks: false,
  keys: row.keys.map((k) => {
    const o = { ...k };
    for (const f of ['R', 'L']) if (k[f]) o[f] = [k[f][0], k[f][1] - HIP, k[f][2] + dz];
    delete o.crouch;
    return o;
  }),
});

const WAVE = { period: 2.0, once: true, walks: true, keys: [
  { t: 0, R: [-0.27, 0.92, 0.12] },
  { t: 0.15, R: [-0.3, 1.36, 0.14] },
  { t: 0.3, R: [-0.17, 1.39, 0.18] },
  { t: 0.45, R: [-0.31, 1.36, 0.13] },
  { t: 0.6, R: [-0.17, 1.39, 0.18] },
  { t: 0.75, R: [-0.3, 1.36, 0.14] },
  { t: 0.92, R: [-0.24, 0.86, 0.08] },
] };
const POINT = { period: 2.2, once: true, walks: true, keys: [
  { t: 0, R: [-0.24, 0.84, 0.18] },
  { t: 0.2, R: [-0.27, 1.04, 0.44] },
  { t: 0.8, R: [-0.27, 1.02, 0.44] },
  { t: 0.95, R: [-0.24, 0.72, 0.1] },
] };
const CLAP = { period: 2.4, once: true, quick: true, walks: true, keys: [
  { t: 0, R: [-0.14, 0.88, 0.28], L: [0.14, 0.88, 0.28] },
  ...[0.1, 0.25, 0.4, 0.55, 0.7].flatMap((t) => [
    { t, R: [-0.04, 0.92, 0.32], L: [0.04, 0.92, 0.32] },
    { t: t + 0.075, R: [-0.15, 0.9, 0.29], L: [0.15, 0.9, 0.29] },
  ]),
  { t: 0.9, R: [-0.2, 0.8, 0.18], L: [0.2, 0.8, 0.18] },
] };
const CHEER = { period: 2.2, once: true, quick: true, walks: true, keys: [
  { t: 0, R: [-0.22, 0.98, 0.2], L: [0.22, 0.98, 0.2] },
  { t: 0.15, R: [-0.26, 1.42, 0.08], L: [0.26, 1.42, 0.08] },
  { t: 0.3, R: [-0.24, 1.28, 0.13], L: [0.24, 1.28, 0.13] },
  { t: 0.45, R: [-0.26, 1.43, 0.08], L: [0.26, 1.43, 0.08] },
  { t: 0.6, R: [-0.24, 1.28, 0.13], L: [0.24, 1.28, 0.13] },
  { t: 0.75, R: [-0.26, 1.42, 0.08], L: [0.26, 1.42, 0.08] },
  { t: 0.92, R: [-0.22, 0.85, 0.1], L: [0.22, 0.85, 0.1] },
] };
const DRINK = { period: 3.0, once: true, tool: 'cup', keys: [
  { t: 0, R: [-0.15, 0.82, 0.3] },
  { t: 0.25, R: [-0.07, 1.1, 0.2], lean: -0.06 },
  { t: 0.6, R: [-0.07, 1.11, 0.19], lean: -0.08 },
  { t: 0.85, R: [-0.15, 0.82, 0.3] },
] };
const BOW = { period: 2.4, once: true, keys: [
  { t: 0, R: [-0.06, 0.84, 0.2], lean: 0 },
  { t: 0.3, R: [-0.06, 0.74, 0.3], lean: 0.72 },
  { t: 0.6, R: [-0.06, 0.74, 0.3], lean: 0.72 },
  { t: 0.9, R: [-0.1, 0.8, 0.16], lean: 0 },
] };

const TOWN_ROWS = {
  // at the anvil: an iron hammer in his right hand brought down on the hot iron he holds there in his tongs; one
  // ringing blow a round (the hammer's face lands about 0.57 above his feet and 0.6 ahead of them: the anvil's face)
  hammer: { stand: { period: 1.25, tools: ['smithHammer', 'tongs'], quick: true, hit: { t: 0.32, sound: 'clang' }, keys: [
    { t: 0, R: [-0.2, 1.12, 0.2], L: [0.07, 0.62, 0.38], lean: 0.2, twist: 0.08, e: 'in' },
    { t: 0.3, R: [-0.06, 0.64, 0.44], L: [0.07, 0.62, 0.38], lean: 0.38, crouch: 0.14 },
    { t: 0.42, R: [-0.09, 0.76, 0.42], L: [0.07, 0.62, 0.38], lean: 0.34, crouch: 0.1 },
    { t: 0.62, R: [-0.12, 0.88, 0.36], L: [0.08, 0.64, 0.38], lean: 0.28 },
  ] } },
  // at a stall's bench (about 0.85 high): a small hammer tapping at a brass contrivance held in the other hand, then
  // held up to the eye. (chores.js's own tinker, crouched over work on the ground, is 'tinker-low'.)
  tinker: { stand: { period: 2.8, tools: ['pein', 'gizmo'], quick: true, hit: { t: 0.15, sound: 'tick' }, keys: [
    { t: 0, R: [-0.1, 0.94, 0.33], L: [0.06, 0.84, 0.34], lean: 0.24, e: 'in' },
    { t: 0.15, R: [-0.04, 0.87, 0.37], L: [0.06, 0.84, 0.34], lean: 0.26 },
    { t: 0.3, R: [-0.1, 0.94, 0.33], L: [0.06, 0.84, 0.34], lean: 0.24, e: 'in' },
    { t: 0.45, R: [-0.04, 0.87, 0.37], L: [0.06, 0.84, 0.34], lean: 0.26 },
    { t: 0.6, R: [-0.12, 0.86, 0.3], L: [0.08, 1.06, 0.26], lean: 0.06, twist: 0.1 },
    { t: 0.82, R: [-0.12, 0.86, 0.3], L: [0.08, 1.06, 0.26], lean: 0.06, twist: 0.1 },
    { t: 0.94, R: [-0.1, 0.92, 0.33], L: [0.06, 0.84, 0.34], lean: 0.22 },
  ] } },
  // the forge's bellows worked by its lever: a bar in both hands, drawn down and let up
  bellows: { stand: { period: 1.6, tool: 'lever', rear: R, gap: 0.22, keys: [
    { t: 0, g: [-0.11, 1.02, 0.34], aim: [0, Math.PI / 2], lean: 0.06, e: 'in' },
    { t: 0.45, g: [-0.11, 0.74, 0.4], aim: [0, Math.PI / 2], lean: 0.3, crouch: 0.15 },
    { t: 0.55, g: [-0.11, 0.74, 0.4], aim: [0, Math.PI / 2], lean: 0.3, crouch: 0.15 },
  ] } },
  // a tray carried before him in both hands, on the move or standing
  carry: { stand: { period: 1.2, tool: 'tray', walks: true, keep: true, keys: [{ t: 0, R: [-0.17, 0.84, 0.3], L: [0.17, 0.84, 0.3] }] } },
  'carry-high': { stand: { period: 1.2, tool: 'trayHigh', walks: true, keep: true, keys: [{ t: 0, R: [-0.36, 1.16, 0.06], L: null }] } },
  'carry-dish': { stand: { period: 1.2, tool: 'dish', walks: true, keep: true, keys: [{ t: 0, R: [-0.14, 0.82, 0.3], L: [0.14, 0.82, 0.3] }] } },
  'carry-cup': { stand: { period: 1.2, tool: 'cup', walks: true, keep: true, keys: [{ t: 0, R: [-0.2, 0.8, 0.28] }] } },
  'carry-jug': { stand: { period: 1.2, tool: 'jug', walks: true, keep: true, keys: [{ t: 0, R: [-0.25, 0.62, 0.05] }] } },
  'carry-thing': { stand: { period: 1.2, tool: 'thing', walks: true, keep: true, keys: [{ t: 0, R: [-0.15, 0.84, 0.3], L: [0.15, 0.84, 0.3] }] } },
  // writing: on a board held in the left hand, standing; at the bench before him, seated
  write: {
    stand: { period: 2.4, tools: ['quill', 'tablet'], keys: [
      { t: 0, R: [-0.04, 0.86, 0.33], L: [0.1, 0.82, 0.3], lean: 0.16 },
      { t: 0.25, R: [0.02, 0.85, 0.34], L: [0.1, 0.82, 0.3], lean: 0.17 },
      { t: 0.5, R: [-0.05, 0.83, 0.33], L: [0.1, 0.82, 0.3], lean: 0.17 },
      { t: 0.75, R: [0.01, 0.82, 0.34], L: [0.1, 0.82, 0.3], lean: 0.16 },
    ] },
    seat: { period: 2.6, tool: 'quill', seated: true, keys: [
      { t: 0, R: [-0.07, 0.2, 0.38], L: [0.11, 0.17, 0.35], lean: 0.26 },
      { t: 0.3, R: [-0.01, 0.2, 0.4], L: [0.11, 0.17, 0.35], lean: 0.28 },
      { t: 0.6, R: [-0.08, 0.19, 0.37], L: [0.11, 0.17, 0.35], lean: 0.27 },
    ] },
  },
  // at ease at a post: a halberd (or a spear) stood beside him in his right hand, the left at his belt
  guard: { stand: { period: 6, tool: 'halberd', keys: [
    { t: 0, R: [-0.25, 0.9, 0.17], L: [0.13, 0.62, 0.14], lean: -0.02, twist: 0.05 },
    { t: 0.5, R: [-0.25, 0.9, 0.17], L: [0.13, 0.62, 0.14], lean: 0.0, twist: -0.05 },
  ] } },
  // a flag on a pole, in both hands, swept from side to side over his head
  flag: { stand: { period: 2.4, tool: 'flagpole', rear: R, gap: 0.2, keys: [
    { t: 0, g: [-0.1, 0.86, 0.26], aim: [-1.15, 0.55], lean: 0.02, twist: 0.12 },
    { t: 0.5, g: [-0.06, 0.92, 0.28], aim: [-1.15, -0.45], lean: 0.02, twist: -0.12 },
  ] } },
  // a slow bout's round with a blunt longsword in both hands: on guard, a cut from over the right shoulder, back
  // on guard; then the blade raised across the head to take the other's cut, and back on guard. Two set facing
  // each other a half round apart (bout()) cut and parry in turn.
  spar: { stand: { period: 3.2, tool: 'sword', rear: R, gap: 0.11, quick: true, hit: { t: 0.28, sound: 'clash' }, keys: [
    { t: 0, g: [-0.04, 0.68, 0.3], aim: [-0.55, 0.05], lean: 0.08, crouch: 0.12 },
    { t: 0.12, g: [-0.14, 1.12, 0.06], aim: [-2.3, 0.35], lean: -0.04, twist: 0.25, crouch: 0.05, e: 'in' },
    { t: 0.28, g: [-0.03, 0.8, 0.42], aim: [0.35, -0.15], lean: 0.26, crouch: 0.18, twist: -0.15 },
    { t: 0.4, g: [-0.04, 0.68, 0.3], aim: [-0.55, 0.05], lean: 0.08, crouch: 0.12 },
    { t: 0.55, g: [-0.04, 0.68, 0.3], aim: [-0.55, 0.05], lean: 0.08, crouch: 0.12 },
    { t: 0.68, g: [-0.2, 1.08, 0.28], aim: [-0.25, 1.2], lean: -0.04, twist: 0.2, crouch: 0.1 },
    { t: 0.84, g: [-0.2, 1.06, 0.3], aim: [-0.2, 1.15], lean: -0.02, twist: 0.18, crouch: 0.1 },
    { t: 0.95, g: [-0.04, 0.68, 0.3], aim: [-0.55, 0.05], lean: 0.08, crouch: 0.12 },
  ] } },
  // arms folded across the chest (a doorman at his door)
  fold: { stand: { period: 7, keys: [
    { t: 0, R: [0.1, 0.86, 0.2], L: [-0.1, 0.84, 0.19], lean: -0.03, twist: 0.04 },
    { t: 0.5, R: [0.1, 0.86, 0.2], L: [-0.1, 0.84, 0.19], lean: -0.01, twist: -0.04 },
  ] } },
  // ---- gestures ----
  wave: { stand: WAVE, seat: seatOf(WAVE) },
  point: { stand: POINT, seat: seatOf(POINT) },
  clap: { stand: CLAP, seat: seatOf(CLAP) },
  cheer: { stand: CHEER, seat: seatOf(CHEER) },
  drink: { stand: DRINK, seat: seatOf(DRINK) },
  bow: { stand: BOW, seat: { ...seatOf(BOW), keys: BOW.keys.map((k) => ({ ...k, R: [k.R[0], k.R[1] - HIP, k.R[2]], lean: k.lean * 0.55 })) } },
  eat: {
    stand: { period: 2.6, once: true, tools: ['spoon', 'bowl'], keys: [
      { t: 0, R: [-0.07, 0.8, 0.34], L: [0.05, 0.78, 0.31] },
      { t: 0.3, R: [-0.05, 1.08, 0.21], L: [0.05, 0.8, 0.3], lean: -0.03 },
      { t: 0.45, R: [-0.05, 1.08, 0.21], L: [0.05, 0.8, 0.3], lean: -0.03 },
      { t: 0.75, R: [-0.07, 0.8, 0.34], L: [0.05, 0.78, 0.31] },
    ] },
    seat: { period: 2.6, once: true, tool: 'spoon', seated: true, keys: [
      { t: 0, R: [-0.08, 0.18, 0.4], L: [0.13, 0.17, 0.35], lean: 0.22 },
      { t: 0.3, R: [-0.05, 0.52, 0.22], L: [0.13, 0.17, 0.35], lean: 0.12 },
      { t: 0.45, R: [-0.05, 0.52, 0.22], L: [0.13, 0.17, 0.35], lean: 0.12 },
      { t: 0.75, R: [-0.08, 0.18, 0.4], L: [0.13, 0.17, 0.35], lean: 0.22 },
    ] },
  },
};

// the tools of those rows, built (as chores.js builds its own) for a body whose shoulders stand 1 high
const wood = (len, r = 0.016) => cyl(r, r * 1.15, len, 5);
const HOT = 0xe0662a; // iron at a working heat (a colour: no light, no glow)
const TOWN_TOOLS = {
  // (hand tools are built from the fist: -y on along the forearm, +z ahead of the knuckles)
  smithHammer: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.3, 0.017), 0x5a4030, { y: -0.12, z: 0.01 }));
    g.add(mesh(box(0.05, 0.05, 0.13), IRON, { y: -0.25, z: -0.005 }));
    g.add(mesh(box(0.058, 0.058, 0.02), tone(IRON, 0.8), { y: -0.25, z: -0.075 }));
    return { mode: 'hand', arm: R, group: g };
  },
  tongs: () => {
    // held out to the anvil: tilted up off the forearm's line (which runs down to the work) by `up`
    const g = new THREE.Group();
    const up = 0.75;
    const along = (d) => ({ y: -Math.cos(up) * d, z: Math.sin(up) * d, rx: -up });
    for (const s of [-1, 1]) g.add(mesh(box(0.012, 0.34, 0.014), IRON, { x: s * 0.012, ...along(0.16) }));
    g.add(mesh(box(0.16, 0.026, 0.026), HOT, { ...along(0.34) }));
    return { mode: 'hand', arm: L, group: g };
  },
  pein: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.17, 0.011), 0x6a5034, { y: -0.06, z: 0.01 }));
    g.add(mesh(box(0.03, 0.03, 0.07), STEEL, { y: -0.14 }));
    return { mode: 'hand', arm: R, group: g };
  },
  gizmo: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.1, 0.07, 0.07), BRASS, { y: -0.04, z: 0.04 }));
    g.add(mesh(cyl(0.045, 0.045, 0.014, 8), tone(BRASS, 1.12), { x: -0.055, y: -0.04, z: 0.04, rz: Math.PI / 2 }));
    g.add(mesh(cyl(0.008, 0.008, 0.12, 5), 0xa86a3a, { y: -0.04, z: 0.11, rx: Math.PI / 2 }));
    g.add(mesh(cyl(0.02, 0.02, 0.03, 6), IRON, { x: 0.03, y: 0.0, z: 0.05 }));
    return { mode: 'hand', arm: L, group: g };
  },
  lever: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.38, 0.018), 0x8a6f4c, { z: 0.12, rx: Math.PI / 2 }));
    g.add(mesh(box(0.012, 0.5, 0.012), 0x6a5a40, { y: -0.25, z: 0.11, shadow: false }));
    return { mode: 'shaft', group: g };
  },
  tray: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.2, 0.19, 0.02, 10), 0x8a6a42, { y: 0.02 }));
    g.add(mesh(cyl(0.1, 0.08, 0.025, 9), 0xf0ead8, { x: -0.06, y: 0.042, z: 0.02 }));
    g.add(mesh(new THREE.SphereGeometry(0.055, 6, 3, 0, TAU, 0, Math.PI / 2), 0x9a5a2a, { x: -0.06, y: 0.052, z: 0.02 }));
    g.add(mesh(cyl(0.035, 0.03, 0.08, 7), 0xc9c2b2, { x: 0.09, y: 0.07, z: -0.04 }));
    return { mode: 'held', group: g };
  },
  trayHigh: () => {
    const g = new THREE.Group();
    const t = TOWN_TOOLS.tray().group;
    t.position.set(-0.07, 0.05, 0.02); // out over the palm, to his right
    g.add(t);
    return { mode: 'plumb', arm: R, group: g };
  },
  dish: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.13, 0.1, 0.025, 10), 0xf0ead8, { y: 0.02 }));
    g.add(mesh(new THREE.SphereGeometry(0.075, 7, 3, 0, TAU, 0, Math.PI / 2), 0xa8642a, { y: 0.03 }));
    g.add(mesh(box(0.06, 0.03, 0.05), 0x6a8a3a, { x: 0.07, y: 0.045, z: 0.03, shadow: false }));
    return { mode: 'held', group: g };
  },
  cup: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.04, 0.034, 0.1, 7), 0x9a7448, { y: -0.01, z: 0.015, rx: Math.PI / 2 }));
    g.add(mesh(cyl(0.034, 0.034, 0.01, 7), 0x6a3a1a, { y: -0.01, z: 0.062, rx: Math.PI / 2, shadow: false }));
    return { mode: 'hand', arm: R, group: g };
  },
  jug: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.06, 0.08, 0.2, 8), 0xa8744a, { y: -0.14 }));
    g.add(mesh(cyl(0.035, 0.05, 0.06, 8), 0xa8744a, { y: -0.02 }));
    return { mode: 'plumb', arm: R, group: g };
  },
  spoon: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.012, 0.012, 0.15), 0xc9c2b2, { y: -0.01, z: 0.06, rx: 0.3 }));
    g.add(mesh(box(0.035, 0.012, 0.045), 0xc9c2b2, { y: -0.035, z: 0.14, rx: 0.3 }));
    return { mode: 'hand', arm: R, group: g };
  },
  bowl: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.08, 0.05, 0.05, 8), 0x9a7448, { y: -0.02, z: 0.04, rx: Math.PI / 2 }));
    g.add(mesh(cyl(0.07, 0.07, 0.008, 8), 0xb88a4a, { y: -0.02, z: 0.062, rx: Math.PI / 2, shadow: false }));
    return { mode: 'hand', arm: L, group: g };
  },
  quill: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.008, 0.008, 0.2), 0xf2ece0, { y: 0.03, z: 0.08, rx: -0.5, shadow: false }));
    g.add(mesh(box(0.004, 0.04, 0.12), 0xf6f1e4, { y: 0.07, z: 0.12, rx: -0.5, shadow: false }));
    return { mode: 'hand', arm: R, group: g };
  },
  tablet: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.2, 0.26, 0.014), 0x7a5a3a, { x: -0.06, y: -0.04, z: 0.03 }));
    g.add(mesh(box(0.17, 0.22, 0.004), 0xf2ece0, { x: -0.06, y: -0.04, z: 0.04, shadow: false }));
    return { mode: 'hand', arm: L, group: g };
  },
  // stood on the ground from z 0 up; `len` is where the hand holds it
  halberd: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(1.78, 0.018), 0x6a5034, { z: 0.89, rx: Math.PI / 2 }));
    g.add(mesh(box(0.012, 0.2, 0.17), STEEL, { y: 0.09, z: 1.62 }));
    g.add(mesh(new THREE.ConeGeometry(0.03, 0.22, 4), STEEL, { z: 1.88, rx: Math.PI / 2 }));
    g.add(mesh(box(0.012, 0.06, 0.08), STEEL, { y: -0.05, z: 1.62 }));
    return { mode: 'planted', arm: R, len: 0.9, group: g };
  },
  spear: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(1.72, 0.017), 0x6a5034, { z: 0.86, rx: Math.PI / 2 }));
    g.add(mesh(new THREE.ConeGeometry(0.035, 0.24, 4), STEEL, { z: 1.84, rx: Math.PI / 2 }));
    g.add(mesh(cyl(0.022, 0.022, 0.05, 6), IRON, { z: 1.72, rx: Math.PI / 2 }));
    return { mode: 'planted', arm: R, len: 0.9, group: g };
  },
  flagpole: (fit) => {
    const [c1, c2] = fit.flag ?? [0x2f6fb0, 0xf2ece0];
    const g = new THREE.Group();
    g.add(mesh(wood(1.4, 0.015), 0x8a6f4c, { z: 0.55, rx: Math.PI / 2 }));
    g.add(mesh(new THREE.SphereGeometry(0.03, 6, 4), GILT, { z: 1.26 }));
    g.add(mesh(box(0.22, 0.01, 0.3), c1, { x: 0.12, z: 1.06, shadow: false }));
    g.add(mesh(box(0.22, 0.01, 0.3), c2, { x: 0.34, z: 1.06, shadow: false }));
    return { mode: 'shaft', group: g };
  },
  // a waster: a blunt longsword for practice — pommel, grip, cross, a broad blunt blade
  sword: () => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.SphereGeometry(0.03, 6, 4), STEEL, { z: -0.05 }));
    g.add(mesh(cyl(0.017, 0.019, 0.2, 6), 0x4a3526, { z: 0.06, rx: Math.PI / 2 }));
    g.add(mesh(box(0.2, 0.025, 0.025), STEEL, { z: 0.17 }));
    g.add(mesh(box(0.06, 0.02, 0.74), BLADE, { z: 0.55 }));
    g.add(mesh(box(0.04, 0.02, 0.05), BLADE, { z: 0.94 }));
    return { mode: 'shaft', group: g };
  },
};

const EASE = { io: (u) => u * u * (3 - 2 * u), in: (u) => u * u, lin: (u) => u };

// chores.js createChores(), copied and widened: the same row format, the same tool modes — plus a round begun
// at a given phase, a round played `once`, a seated or standing variant by the body's state, and 'thing' (the
// caller's own Object3D, held as 'held' holds). fit: { flag, size, swap } of the figure.
function createTownChores(rig, D, fit) {
  const { body, chest, arms } = rig;
  const reach = D.upper + D.fore - 0.004;
  const tools = new Map();
  let name = null; // 'spar', 'wave'…
  let variant = 'stand';
  let def = null;
  let p = 0;
  let k = 0;
  let done = false;
  const pose = { hands: [new THREE.Vector3(), new THREE.Vector3()], has: [false, false], lean: 0, crouch: 0, twist: 0, tip: 0, quick: false, seated: false };
  const dir = new THREE.Vector3();
  const a = new THREE.Vector3();
  const x = new THREE.Vector3();
  const y = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const q2 = new THREE.Quaternion();
  const UP = new THREE.Vector3(0, 1, 0);
  const got = [new THREE.Vector3(), new THREE.Vector3()];
  const thing = new THREE.Group(); // the caller's own thing in the hands
  thing.name = 'held';

  function tool(kind0) {
    const kind = fit.swap?.[kind0] ?? kind0;
    if (!tools.has(kind)) {
      let made;
      if (kind === 'thing') {
        made = { mode: 'held', group: new THREE.Group() };
        made.group.add(thing);
      } else {
        made = TOWN_TOOLS[kind](fit);
        bake(made.group);
      }
      made.group.scale.setScalar(kind === 'thing' ? 1 / (fit.size || 1) : D.H);
      made.group.visible = false;
      if (made.mode === 'hand' || made.mode === 'plumb') {
        made.group.position.y = -D.fore;
        arms[made.arm].fore.add(made.group);
      } else {
        body.add(made.group);
      }
      tools.set(kind, made);
    }
    return tools.get(kind);
  }
  const inHand = (d) => (d ? (d.tools ?? (d.tool ? [d.tool] : [])) : []);
  const rowOf = (n, v) => (n ? TOWN_ROWS[n]?.[v] ?? null : null);

  function sample() {
    const keys = def.keys;
    let i = keys.length - 1;
    while (i > 0 && keys[i].t > p) i--;
    const k0 = keys[i];
    const k1 = keys[(i + 1) % keys.length];
    const t1 = i + 1 < keys.length ? k1.t : 1 + keys[0].t;
    const u = EASE[k0.e ?? 'io'](t1 > k0.t ? Math.min(1, Math.max(0, (p - k0.t) / (t1 - k0.t))) : 0);
    const mix = (f) => (k0[f] ?? 0) + ((k1[f] ?? 0) - (k0[f] ?? 0)) * u;
    const H = D.H;
    pose.lean = mix('lean');
    pose.crouch = mix('crouch');
    pose.twist = mix('twist');
    pose.tip = mix('tip');
    pose.quick = !!def.quick;
    pose.seated = !!def.seated;
    if (k0.g) {
      const pitch = k0.aim[0] + (k1.aim[0] - k0.aim[0]) * u;
      const yaw = k0.aim[1] + (k1.aim[1] - k0.aim[1]) * u;
      dir.set(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
      const rear = def.rear ?? R;
      pose.hands[rear].set(k0.g[0] + (k1.g[0] - k0.g[0]) * u, k0.g[1] + (k1.g[1] - k0.g[1]) * u, k0.g[2] + (k1.g[2] - k0.g[2]) * u).multiplyScalar(H);
      pose.hands[1 - rear].copy(pose.hands[rear]).addScaledVector(dir, def.gap * H);
      pose.has[0] = pose.has[1] = true;
    } else {
      for (const [i2, f] of [[R, 'R'], [L, 'L']]) {
        pose.has[i2] = !!k0[f];
        if (k0[f]) {
          const b = k1[f] ?? k0[f];
          pose.hands[i2].set(k0[f][0] + (b[0] - k0[f][0]) * u, k0[f][1] + (b[1] - k0[f][1]) * u, k0[f][2] + (b[2] - k0[f][2]) * u).multiplyScalar(H);
        }
      }
    }
  }

  function hideTools() {
    for (const t of inHand(def)) tool(t).group.visible = false;
  }

  const layer = {
    pose,
    hit: null,
    get k() {
      return k;
    },
    get name() {
      return name;
    },
    get phase() {
      return p;
    },
    get done() {
      return done;
    },
    thing,
    // want: a TOWN_ROWS name or null; state: { seated, standing, still } as the animator has it; phase0: where a
    // round newly taken up begins
    step(dt, want, state, phase0 = 0) {
      const v = state.seated ? 'seat' : state.standing ? 'stand' : variant; // between the two, keep what it had
      const wanted = rowOf(want, v) ? want : null;
      if ((wanted !== name || v !== variant) && k < 0.03) {
        hideTools();
        name = wanted;
        variant = v;
        def = rowOf(name, variant);
        p = def ? phase0 % 1 : 0;
        k = 0;
        done = false;
      }
      const fit_ = def && wanted === name && v === variant && (def.seated ? state.seated : state.standing) && (def.walks || state.still);
      const rate = fit_ ? (def.once ? 9 : 4.5) : def?.once ? 10 : 7;
      k += ((fit_ ? 1 : 0) - k) * (1 - Math.exp(-dt * rate));
      if (!def) return;
      const was = p;
      if (k > 0.3 && !done) {
        p += dt / def.period;
        if (p >= 1) {
          if (def.once) {
            p = 0.9999;
            done = true;
          } else p %= 1;
        }
      }
      if (def.hit && k > 0.8 && ((was < def.hit.t && p >= def.hit.t) || (p < was && (def.hit.t <= p || def.hit.t > was)))) layer.hit = def.hit.sound;
      sample();
    },
    target(i, hipAt, out) {
      out.copy(pose.hands[i]);
      if (!pose.seated) out.sub(hipAt);
      return out;
    },
    place(hands) {
      const shown = k > 0.5;
      for (let i = 0; i < 2; i++) {
        a.copy(arms[i].upper.position).applyQuaternion(chest.quaternion).add(chest.position);
        got[i].copy(hands[i]).sub(a);
        if (got[i].length() > reach) got[i].setLength(reach);
        got[i].add(a);
      }
      for (const t of inHand(def)) {
        const made = tool(t);
        made.group.visible = shown;
        if (!shown) continue;
        if (made.mode === 'shaft') {
          const rear = def.rear ?? R;
          dir.copy(got[1 - rear]).sub(got[rear]).normalize();
          x.crossVectors(UP, dir);
          if (x.lengthSq() < 1e-4) x.set(1, 0, 0);
          x.normalize();
          y.crossVectors(dir, x);
          made.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, y, dir));
          made.group.position.copy(got[rear]);
        } else if (made.mode === 'planted') {
          a.set(got[made.arm].x, -body.position.y, got[made.arm].z + 0.04 * D.H);
          dir.copy(got[made.arm]).sub(a);
          const len = dir.length();
          dir.normalize();
          x.set(1, 0, 0);
          y.crossVectors(dir, x).normalize();
          x.crossVectors(y, dir);
          made.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, y, dir));
          made.group.position.copy(a);
          made.group.scale.set(D.H, D.H, len / made.len);
        } else if (made.mode === 'plumb') {
          const fore = arms[made.arm].fore;
          fore.updateWorldMatrix(true, false);
          made.group.quaternion.copy(fore.getWorldQuaternion(q).invert()).multiply(body.getWorldQuaternion(q2));
        } else if (made.mode === 'held') {
          made.group.position.copy(got[0]).add(got[1]).multiplyScalar(0.5);
          made.group.rotation.set(pose.tip, 0, 0);
        }
      }
    },
    reset(want, seated = false, phase0 = 0) {
      for (const made of tools.values()) made.group.visible = false;
      variant = seated ? 'seat' : 'stand';
      name = rowOf(want, variant) ? want : null;
      def = rowOf(name, variant);
      p = def ? phase0 % 1 : 0;
      k = def ? 1 : 0;
      done = false;
      layer.hit = null;
      if (def) sample();
    },
  };
  return layer;
}

// names of chores.js's rows that a row here has taken over, by which they are still to be had
const THEIRS = { 'tinker-low': 'tinker' };

// The layer a figure's animator is handed: chores.js's own rows by chores.js's own layer, this file's rows by its
// copy — one of the two at work at a time (the one easing out is let go before the other takes up).
function createLayer(rig, D, fit) {
  const real = createChores(rig, D);
  const own = createTownChores(rig, D, fit);
  let phase0 = { name: null, at: 0 }; // where the chore set with a phase begins its round (bout: a half round apart)
  let seatedHint = false;
  const active = () => (own.k >= real.k ? own : real);
  const isOwn = (n) => !!(n && TOWN_ROWS[n]);
  const layer = {
    hit: null,
    get pose() {
      return active().pose;
    },
    get k() {
      return Math.max(real.k, own.k);
    },
    own,
    real,
    setPhase(name, at) {
      phase0 = { name, at };
    },
    setSeated(v) {
      seatedHint = v;
    },
    step(dt, want, state) {
      const mine = isOwn(want);
      const them = THEIRS[want] ?? want;
      const theirs = !mine && !!choreIs(them);
      real.step(dt, theirs && own.k < 0.03 ? them : null, state);
      own.step(dt, mine && real.k < 0.03 ? want : null, state, want === phase0.name ? phase0.at : 0);
      layer.hit = real.hit || own.hit || null;
      real.hit = own.hit = null;
    },
    target(i, hipAt, out) {
      return active().target(i, hipAt, out);
    },
    place(hands) {
      real.place(hands);
      own.place(hands);
    },
    reset(want) {
      const them = THEIRS[want] ?? want;
      real.reset(!isOwn(want) && choreIs(them) ? them : null);
      own.reset(isOwn(want) ? want : null, seatedHint, want === phase0.name ? phase0.at : 0);
    },
  };
  return layer;
}
// a name chore() takes: a chore of this file or of chores.js — never a gesture (a gesture's row plays once and would
// hold its last pose for good) nor carry()'s own rows ('carry-high', 'carry-dish'…: carry() sets those)
const ONCE = new Set(GESTURES);
const knownChore = (n) => typeof n === 'string' && !ONCE.has(n) && !n.startsWith('carry-') && !!(TOWN_ROWS[n] || THEIRS[n] || choreIs(n));

// two-bone reach (man.js solve, copied): the middle joint bent toward `bend`; root and target in the parent's frame
const DOWN = new THREE.Vector3(0, -1, 0);
function makeSolver() {
  const aim = new THREE.Vector3();
  const knee = new THREE.Vector3();
  const pole = new THREE.Vector3();
  const w = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const qi = new THREE.Quaternion();
  return function solve(upper, lower, a, b, root, target, bend) {
    aim.copy(target).sub(root);
    const d = clamp(aim.length(), Math.abs(a - b) + 0.01, a + b - 0.004);
    aim.normalize();
    const along = (a * a - b * b + d * d) / (2 * d);
    const off = Math.sqrt(Math.max(0, a * a - along * along));
    pole.copy(bend).addScaledVector(aim, -bend.dot(aim)).normalize();
    knee.copy(aim).multiplyScalar(along).addScaledVector(pole, off);
    q.setFromUnitVectors(DOWN, w.copy(knee).normalize());
    upper.quaternion.copy(q);
    knee.multiplyScalar(-1).addScaledVector(aim, d).normalize();
    qi.copy(q).invert();
    lower.quaternion.setFromUnitVectors(DOWN, knee.applyQuaternion(qi));
  };
}

// ---------------------------------------------------------------------------------------------------------------
// A FIGURE — the body of a person or a walker
// ---------------------------------------------------------------------------------------------------------------
function defaultSeed(kind, at) {
  return personSeed(`${kind}@${Math.round((at?.x ?? 0) * 10)},${Math.round((at?.z ?? 0) * 10)}`) % 100000;
}

function makeFigure(kind, { parent = null, at = { x: 0, z: 0, facing: 0 }, look = null, seat = null, chore = null, phase = 0, seed = null } = {}) {
  if (!KINDS.includes(kind)) throw new Error(`townfolk: no kind "${kind}" (the kinds are ${KINDS.join(', ')})`);
  const s = seed ?? defaultSeed(kind, at);
  const d = dressFor(kind, s, look ?? {});
  const woman = d.woman;
  const rig = woman ? buildWoman({ ...d.look, craft: 'sew', tally: false }) : buildMan(d.look);
  unburden(rig, woman);
  if (d.wear || d.look.order) {
    d.wear?.(rig);
    if (d.look.order) clasp(rig, d.look.order, woman);
    // fold the new pieces as the figure folded its own, and into its one cloth
    bake(rig.group);
    rig.group.traverse((o) => {
      if (o.isMesh && o.material.vertexColors && o.material !== rig.cloth) o.material = rig.cloth;
    });
  }
  const size = d.size;
  const D = woman ? WOMAN_D : MAN_D;
  const fit = { flag: d.made.flag, size, swap: d.made.arm === 'spear' ? { halberd: 'spear' } : null };
  const layer = createLayer(rig, D, fit);
  rig.group.scale.setScalar(size);
  rig.group.name = `townfolk:${kind}:${s}`;
  // the seat each figure is built to: the man's own (his legs fold to 0.46 at most), the woman's (her thighs slope
  // no further than her lowest seats): what is left of SEAT_H is made up by lifting the whole figure
  const seatOwn = SEAT_H / size;
  const animSeed = (personSeed(d.id) % 9001) + 17;
  const anim = woman
    ? createWomanAnimator(rig, { seed: animSeed, chores: layer, stoop: d.stoop, seatHeight: seatOwn })
    : createManAnimator(rig, { seed: animSeed, chores: layer, stoop: d.stoop, seatHeight: Math.min(0.46, seatOwn) });
  const builtSeat = woman ? FIGURE.shin + FIGURE.thigh * Math.cos(anim.sitThigh) - FIGURE.sitRise : Math.min(0.46, seatOwn);
  const lift = Math.max(0, SEAT_H - builtSeat * size); // world units, seated
  rig.group.updateMatrixWorld(true);
  const skin = skinFigure(rig.group, rig.cloth, { wear: TOWNSFOLK });
  finishFigure(skin);
  skin.name = `townfolk-${kind}`;

  // ---- the state of it ----
  let setAt = { x: at.x ?? 0, z: at.z ?? 0, facing: at.facing ?? 0 }; // where it was last set, and its way
  let want = setAt.facing; // the way it is turning to
  let attending = null; // { x, z } somebody talking to it: its hands left off the work
  let shown = true;
  let lag = 0;
  let tick = 0;
  let baseChore = knownChore(chore) ? chore : null;
  let oneShot = null; // a gesture in play
  let oneShotAge = 0;
  let carrying = null; // what carry() put in the hands: a name, or the caller's Object3D
  let carryChore = null;
  let speak = false;
  let hit = null;
  const intent = { seat: 0, chore: baseChore, gaze: null, speak: false };
  const gazeAt = new THREE.Vector3();
  let glance = 0;
  const attentionSpan = 1.2 + (animSeed % 19)*.08;
  const warned = new Set();
  const solve = makeSolver();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const m1 = new THREE.Matrix4();
  if (chore && !baseChore) warnOnce(chore);
  layer.setPhase(baseChore, phase);
  function warnOnce(n) {
    if (warned.has(n)) return;
    warned.add(n);
    console.warn(`townfolk: no chore or gesture "${n}" (${kind})`);
  }

  // the man's feet laid on the floor before the seat when his own legs do not reach it (a seat as high as 0.46
  // takes all of his reach: a smaller man's feet would hang)
  const hipAt = [new THREE.Vector3(-MAN.hipX, 0, 0), new THREE.Vector3(MAN.hipX, 0, 0)];
  const KNEE = [new THREE.Vector3(-0.15, 0.1, 1), new THREE.Vector3(0.15, 0.1, 1)];
  const UPV = new THREE.Vector3(0, 1, 0);
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();
  function feetDown(k) {
    if (woman || k < 0.01) return;
    rig.body.updateMatrix();
    m1.copy(rig.body.matrix).invert();
    for (let i = 0; i < 2; i++) {
      const leg = rig.legs[i];
      // the ankle as the animator has it (body frame), and where it should be: on the floor, no further forward than
      // the leg reaches from the hip
      leg.thigh.updateMatrix();
      leg.shin.updateMatrix();
      leg.foot.updateMatrix();
      v1.set(0, 0, 0).applyMatrix4(leg.foot.matrix).applyMatrix4(leg.shin.matrix).applyMatrix4(leg.thigh.matrix); // body frame
      v2.copy(v1).applyMatrix4(rig.body.matrix); // group frame
      const groundY = MAN.ankle - (lift * k) / size; // the floor, in the group's frame (the group is lifted by lift·k)
      if (v2.y <= groundY + 0.005) continue;
      const hip = v1.copy(hipAt[i]).applyMatrix4(rig.body.matrix); // the hip joint, group frame
      const dy = hip.y - groundY;
      const reachL = MAN.thigh + MAN.shin - 0.01;
      const dz = Math.sqrt(Math.max(0, reachL * reachL - dy * dy));
      const wantZ = Math.min(v2.z, hip.z + dz);
      v2.set(v2.x, groundY + (v2.y - groundY) * (1 - k), v2.z + (wantZ - v2.z) * k);
      v2.applyMatrix4(m1); // back to the body frame
      solve(leg.thigh, leg.shin, MAN.thigh, MAN.shin, hipAt[i], v2, KNEE[i]);
      qa.copy(rig.body.quaternion).multiply(leg.thigh.quaternion).multiply(leg.shin.quaternion).invert();
      leg.foot.quaternion.copy(qa).multiply(qb.setFromAxisAngle(UPV, i ? -0.1 : 0.1));
    }
  }
  // the woman lifted onto a seat higher than her own, and her gown let down to the floor (her feet with it)
  function seatedLift(k) {
    rig.group.position.y = lift * k;
    if (!woman) return;
    const stretch = 1 + ((lift / size) * k) / (FIGURE.shin - 0.03);
    rig.skirtLower.scale.y = stretch;
    for (const f of rig.feet) f.scale.y = 1 / stretch;
  }

  function standAt(to) {
    rig.group.position.set(to.x, 0, to.z);
    rig.group.rotation.y = to.facing;
  }
  standAt(setAt);
  if (seat) {
    const f = seat.facing ?? 0;
    const back = anim.seatBack * size;
    setAt = { x: seat.x + Math.sin(f) * back, z: seat.z + Math.cos(f) * back, facing: f };
    want = setAt.facing;
    standAt(setAt);
    intent.seat = 1;
  }
  parent?.add(rig.group);
  layer.setSeated(!!seat);
  intent.chore = baseChore;
  anim.reset({ seat: intent.seat, chore: baseChore });
  seatedLift(intent.seat);
  feetDown(intent.seat);
  rig.group.updateMatrixWorld(true);

  const fig = {
    rig,
    anim,
    layer,
    skin,
    kind,
    woman,
    size,
    seed: s,
    look: d,
    get x() {
      return rig.group.position.x;
    },
    get z() {
      return rig.group.position.z;
    },
    get at() {
      return { ...setAt };
    },
    get seated() {
      return intent.seat === 1;
    },
    get shown() {
      return shown;
    },
    get hit() {
      return hit;
    },
    get chosen() {
      return carrying ? carryChore : baseChore;
    },
    get attending() {
      return !!attending;
    },
    standAt,
    setFacing(f) {
      setAt.facing = f;
      if (!attending) want = f;
    },
    setAt(p) {
      setAt = p;
    },
    turnRaw(dt) {
      if (intent.seat) return;
      const d0 = wrap(want - rig.group.rotation.y);
      if (d0) rig.group.rotation.y += Math.sign(d0) * Math.min(Math.abs(d0), dt * TURN);
    },
    place(to) {
      setAt = { x: to.x, z: to.z, facing: to.facing ?? setAt.facing };
      want = setAt.facing;
      intent.seat = 0;
      standAt(setAt);
      layer.setSeated(false);
      anim.reset({ seat: 0, chore: fig.wantedChore() });
      seatedLift(0);
      rig.group.updateMatrixWorld(true);
    },
    face(px, pz) {
      if (intent.seat) return false;
      fig.setFacing(Math.atan2(px - rig.group.position.x, pz - rig.group.position.z));
      return true;
    },
    turnTo(px, pz) {
      attending = { x: px, z: pz };
      if (!intent.seat) want = Math.atan2(px - rig.group.position.x, pz - rig.group.position.z);
    },
    turnBack() {
      attending = null;
      want = setAt.facing;
    },
    nod() {
      anim.nod();
      return true;
    },
    say(on = true) {
      speak = !!on;
    },
    headAt(out = new THREE.Vector3()) {
      return anim.headAt(out);
    },
    sit(st) {
      if (!st || !Number.isFinite(st.x) || !Number.isFinite(st.z)) return false;
      const f = st.facing ?? 0;
      const back = anim.seatBack * size;
      setAt = { x: st.x + Math.sin(f) * back, z: st.z + Math.cos(f) * back, facing: f };
      want = setAt.facing;
      standAt(setAt);
      intent.seat = 1;
      layer.setSeated(true);
      return true;
    },
    stand() {
      if (!intent.seat) return false;
      intent.seat = 0;
      layer.setSeated(false);
      return true;
    },
    chore(n, { phase: ph = 0 } = {}) {
      if (n !== null && n !== undefined && !knownChore(n)) {
        warnOnce(n);
        return false;
      }
      baseChore = n ?? null;
      layer.setPhase(baseChore, ph);
      return true;
    },
    carry(what, { high = false } = {}) {
      if (what === null || what === undefined) {
        const was = carrying;
        carrying = null;
        carryChore = null;
        if (was && typeof was === 'object') {
          was.removeFromParent();
          return was;
        }
        return true;
      }
      if (typeof what === 'string') {
        const n = what === 'tray' ? (high ? 'carry-high' : 'carry') : `carry-${what}`;
        if (!TOWN_ROWS[n]) {
          warnOnce(`carry ${what}`);
          return false;
        }
        // an Object3D of the caller's carried before is let go (unparented, never disposed with the figure)
        if (carrying && typeof carrying === 'object') carrying.removeFromParent();
        carrying = what;
        carryChore = n;
      } else if (what?.isObject3D) {
        layer.own.thing.clear(); // (lets go of one carried before)
        layer.own.thing.add(what);
        carrying = what;
        carryChore = 'carry-thing';
      } else return false;
      oneShot = null;
      return true;
    },
    gesture(n) {
      if (n === 'nod') return fig.nod();
      if (!TOWN_ROWS[n]) {
        warnOnce(n);
        return false;
      }
      if (carrying) return false;
      oneShot = n;
      oneShotAge = 0;
      return true;
    },
    wantedChore() {
      if (oneShot) return oneShot;
      if (carrying) return carryChore;
      return attending ? null : baseChore;
    },
    show(on) {
      shown = !!on;
      rig.group.visible = shown;
      lag = 0;
    },
    // the joints, by the time owed: `walking` is how the walker moved the group this step
    step(dt, him) {
      hit = null;
      if (!shown) return;
      let far = false;
      if (him) {
        const dist = Math.hypot(him.x - rig.group.position.x, him.z - rig.group.position.z);
        // At an approach, acknowledge the visitor and then look away. A
        // pause and a little hysteresis keep the whole room from staring.
        if (dist > 4.5) glance = 0;
        else if (dist < 3.6 || glance > 0) glance += dt;
        if (dist > SEEN) {
          lag = 0;
          return;
        }
        far = dist > NEAR;
      }
      if (far) {
        lag += dt;
        if (++tick % 4) return;
        dt = lag;
        lag = 0;
      } else if (lag) {
        dt += lag;
        lag = 0;
      }
      if (oneShot) {
        oneShotAge += dt;
        if (layer.own.name === oneShot && layer.own.done) oneShot = null;
        else if (oneShotAge > 4 && layer.own.name !== oneShot) oneShot = null; // it never got going: let it go
      }
      intent.chore = fig.wantedChore();
      intent.speak = speak;
      if (attending) {
        gazeAt.set(attending.x, (him?.y ?? 0) + 1.5, attending.z);
        intent.gaze = gazeAt;
      } else if (him && !baseChore && !carrying && !intent.seat && glance > .15 && glance < attentionSpan) {
        intent.gaze = gazeAt.set(him.x, (him.y ?? 0) + 1.48, him.z);
      } else intent.gaze = null;
      anim.update(dt, intent);
      const k = anim.seat01;
      seatedLift(k);
      feetDown(k);
      if (layer.hit) hit = layer.hit;
      layer.hit = null;
    },
    dispose() {
      if (carrying && typeof carrying === 'object') carrying.removeFromParent();
      rig.group.removeFromParent();
      rig.group.traverse((o) => {
        if (o.isMesh) o.geometry?.dispose();
        if (o.isSkinnedMesh) o.skeleton.dispose();
      });
      rig.cloth.dispose();
    },
  };
  return fig;
}

const okDt = (dt) => Number.isFinite(dt) && dt >= 0;

// the person's face to the world: what a district holds
function personOf(fig) {
  const p = {
    get group() {
      return fig.rig.group;
    },
    kind: fig.kind,
    woman: fig.woman,
    size: fig.size,
    seed: fig.seed,
    get at() {
      return fig.at;
    },
    get x() {
      return fig.x;
    },
    get z() {
      return fig.z;
    },
    get seated() {
      return fig.seated;
    },
    get shown() {
      return fig.shown;
    },
    get hit() {
      return fig.hit;
    },
    get working() {
      return fig.layer.k;
    },
    chore: (n, o) => fig.chore(n, o),
    place: (to) => fig.place(to),
    face: (x, z) => fig.face(x, z),
    turnTo: (x, z) => fig.turnTo(x, z),
    turnBack: () => fig.turnBack(),
    show: (on) => fig.show(on),
    say: (on) => fig.say(on),
    sit: (st) => fig.sit(st),
    stand: () => fig.stand(),
    carry: (what, o) => fig.carry(what, o),
    nod: () => fig.nod(),
    wave: () => fig.gesture('wave'),
    point: () => fig.gesture('point'),
    bow: () => fig.gesture('bow'),
    clap: () => fig.gesture('clap'),
    drink: () => fig.gesture('drink'),
    eat: () => fig.gesture('eat'),
    cheer: () => fig.gesture('cheer'),
    gesture: (n) => fig.gesture(n),
    headAt: (out) => fig.headAt(out),
    update(dt, him) {
      // (a dt that is not a finite number ≥ 0 is ignored: one NaN in the animator would hold every joint at NaN for good)
      if (!fig.shown || !okDt(dt)) return;
      fig.turnRaw(dt);
      fig.step(dt, him);
    },
    dispose: () => fig.dispose(),
    // for benches and the curious: the figure's joints and its animator (read-only use)
    rig: fig.rig,
  };
  return p;
}

export function person(kind, opts = {}) {
  return personOf(makeFigure(kind, opts));
}

// ---------------------------------------------------------------------------------------------------------------
// A WALKER — a person of no house that walks where it is sent, in straight lines
// ---------------------------------------------------------------------------------------------------------------
export function walker(kind, { pace = 1.3, ...opts } = {}) {
  const fig = makeFigure(kind, opts);
  const p = personOf(fig);
  const g = fig.rig.group;
  let way = []; // the points left to go to
  let speed = 0;
  let wantPace = pace;
  let then = null;
  let held = false; // somebody is talking to it: it waits

  const walkTurnTo = (heading, dt) => {
    const d = wrap(heading - g.rotation.y);
    if (d) g.rotation.y += Math.sign(d) * Math.min(Math.abs(d), dt * WALK_TURN);
    return Math.abs(wrap(heading - g.rotation.y));
  };
  function walk(dt) {
    if (!way.length || held) {
      speed = 0;
      return false;
    }
    if (fig.seated) return true; // (sat down again on its way: it waits)
    if (fig.anim.seat01 > 0.03) {
      if (fig.shown) return true; // getting up first
      // hidden, its joints are not stepped and nobody sees it rise: up at once, where it is, and away
      fig.place({ x: g.position.x, z: g.position.z, facing: g.rotation.y });
    }
    const to = way[0];
    let dx = to.x - g.position.x;
    let dz = to.z - g.position.z;
    let dist = Math.hypot(dx, dz);
    if (dist < 1e-4) {
      way.shift();
      if (!way.length) return arrive();
      return true;
    }
    const off = walkTurnTo(Math.atan2(dx, dz), dt);
    // as quick as the pace, slowed to turn a corner, and brought down into the last mark
    let rest = dist;
    for (let i = 1; i < way.length; i++) rest += Math.hypot(way[i].x - way[i - 1].x, way[i].z - way[i - 1].z);
    const accel = wantPace / RAMP;
    const top = Math.min(off > 1.2 ? 0 : wantPace * (1 - Math.max(0, off - 0.35) / 0.85), Math.sqrt(2 * accel * rest));
    speed += clamp(top - speed, -accel * dt, accel * dt);
    let go = speed * dt;
    // along the line from where it stands to the mark: a straight line, whatever its facing is doing
    while (go > 0 && way.length) {
      const t = way[0];
      dx = t.x - g.position.x;
      dz = t.z - g.position.z;
      dist = Math.hypot(dx, dz);
      if (go >= dist) {
        g.position.x = t.x;
        g.position.z = t.z;
        go -= dist;
        way.shift();
      } else {
        g.position.x += (dx / dist) * go;
        g.position.z += (dz / dist) * go;
        go = 0;
      }
    }
    if (!way.length) return arrive();
    return true;
  }
  function arrive() {
    speed = 0;
    fig.setAt({ x: g.position.x, z: g.position.z, facing: g.rotation.y });
    fig.setFacing(g.rotation.y);
    const t = then;
    then = null;
    t?.();
    return false;
  }

  Object.assign(p, {
    goTo(to, { pace: pc, then: th } = {}) {
      const list = (Array.isArray(to) ? to : [to]).filter((q) => q && Number.isFinite(q.x) && Number.isFinite(q.z)).map((q) => ({ x: q.x, z: q.z }));
      if (!list.length) return false;
      way = list;
      wantPace = pc ?? pace;
      then = th ?? null;
      if (fig.seated) fig.stand();
      return true;
    },
    stop() {
      way = [];
      then = null;
      speed = 0;
      fig.setAt({ x: g.position.x, z: g.position.z, facing: g.rotation.y });
      fig.setFacing(g.rotation.y);
    },
    // set standing at `to` at once: its way and its then() are dropped (as a person's place())
    place(to) {
      way = [];
      then = null;
      speed = 0;
      fig.place(to);
    },
    turnTo(x, z) {
      held = true;
      fig.turnTo(x, z);
    },
    turnBack() {
      held = false;
      fig.turnBack();
    },
    update(dt, him) {
      if (!okDt(dt)) return;
      const going = walk(dt);
      if (!fig.shown) return; // hidden: it goes on along its way, and nothing more
      if (!going || held) fig.turnRaw(dt);
      fig.step(dt, him);
    },
  });
  // (live getters: Object.assign would copy their values once)
  Object.defineProperties(p, {
    arrived: { get: () => way.length === 0, enumerable: true },
    speed: { get: () => speed, enumerable: true },
  });
  return p;
}

// ---------------------------------------------------------------------------------------------------------------
// A RIDER — a jockey astride a saddled horse (horse.js), for the racecourse's field
// ---------------------------------------------------------------------------------------------------------------
const RIDE_KNEE = [new THREE.Vector3(-0.55, 0.15, 1), new THREE.Vector3(0.55, 0.15, 1)];
const RIDE_ELBOW = [new THREE.Vector3(-0.5, -0.7, -0.4), new THREE.Vector3(0.5, -0.7, -0.4)];
const GALLOP = 14; // horse.js's fastest gait

export function rider(look = {}, { parent = null, at = { x: 0, z: 0, facing: 0 }, seed = null } = {}) {
  const s = seed ?? defaultSeed('rider', at);
  const over = typeof look === 'number' ? { silk: look } : look ?? {};
  const d = dressFor('rider', s, over);
  const rng = makeRng(personSeed(d.id) ^ 0x6a09e667); // the horse's colours: a stream of their own
  const [coat0, mane0] = pick(rng, COATS);
  const horse = buildHorse({ saddled: true, coat: over.coat ?? coat0, mane: over.mane ?? mane0, seed: (s % 9973) + 3 });
  const rig = buildMan(d.look);
  unburden(rig, false);
  d.wear(rig);
  bake(rig.group);
  rig.group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors && o.material !== rig.cloth) o.material = rig.cloth;
  });
  const size = d.size;
  rig.group.scale.setScalar(size);
  rig.group.updateMatrixWorld(true);
  const skin = skinFigure(rig.group, rig.cloth, { wear: TOWNSFOLK });
  finishFigure(skin);
  skin.name = 'townfolk-jockey';
  horse.group.add(rig.group);
  horse.group.name = `townfolk:rider:${s}`;
  const G = horse.group;
  G.position.set(at.x ?? 0, 0, at.z ?? 0);
  G.rotation.y = at.facing ?? 0;
  parent?.add(G);

  const solve = makeSolver();
  const hipAt = [new THREE.Vector3(-MAN.hipX, 0, 0), new THREE.Vector3(MAN.hipX, 0, 0)];
  const v = new THREE.Vector3();
  // the irons as horse.js draws them: hung from his body joint (parts.body, "for a rider's reins"), which stands at
  // rest where it was built; HORSE.stirrup is their place at rest in the game's units, his rig is drawn at 1/S of it
  const hb = horse.parts?.body ?? null;
  const S = hb?.parent?.scale.y || 1;
  const IRON = hb ? [-1, 1].map((side) => new THREE.Vector3((side * HORSE.stirrup.x) / S, HORSE.stirrup.y / S - hb.position.y, HORSE.stirrup.z / S)) : null;
  function ironAt(i, sd, out) {
    if (!IRON) return out.set((i ? 1 : -1) * HORSE.stirrup.x, HORSE.stirrup.y + sd.lift, HORSE.stirrup.z + sd.surge);
    out.copy(IRON[i]);
    for (let o = hb; o && o !== G; o = o.parent) {
      o.updateMatrix();
      out.applyMatrix4(o.matrix);
    }
    return out;
  }
  const mBody = new THREE.Matrix4();
  const mChest = new THREE.Matrix4();
  const qa = new THREE.Quaternion();
  let speed = 0;
  let lastFacing = G.rotation.y;
  let shown = true;
  let pace01 = 0;

  // the jockey, laid on the saddle as it now is (horse.saddle: kept by the horse's own update)
  function pose(dt) {
    const sd = horse.saddle;
    pace01 += (clamp(Math.abs(speed) / GALLOP, 0, 1) - pace01) * (1 - Math.exp(-dt * 3));
    const up = 0.07 * pace01; // up out of the saddle at speed, his knees taking the horse's lift
    const hipY = HORSE.seat.y + sd.lift * (1 - 0.6 * pace01) + up;
    rig.group.position.set(sd.sway * (1 - 0.5 * pace01), hipY - MAN.hip * size, HORSE.seat.z + sd.surge - 0.04 * pace01);
    rig.group.rotation.set(0, 0, 0);
    const body = rig.body;
    body.position.set(0, MAN.hip, 0);
    body.rotation.set(sd.pitch * 0.6, 0, sd.roll * 0.6);
    body.updateMatrix();
    rig.group.updateMatrix();
    // his feet to the irons (which hang from the saddle, and ride with it), jockey-short
    mBody.copy(rig.group.matrix).multiply(body.matrix).invert(); // the horse's frame → the body's
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      ironAt(i, sd, v);
      v.x -= side * 0.015; // the inside of the tread
      v.y += MAN.ankle * size + 0.008; // the ball of the foot on it, the ankle over
      v.applyMatrix4(mBody);
      solve(rig.legs[i].thigh, rig.legs[i].shin, MAN.thigh, MAN.shin, hipAt[i], v, RIDE_KNEE[i]);
      qa.copy(body.quaternion).multiply(rig.legs[i].thigh.quaternion).multiply(rig.legs[i].shin.quaternion).invert();
      rig.legs[i].foot.quaternion.copy(qa);
    }
    // his back: upright at a walk, down over the withers at a gallop; his head up to see the way
    const lean = 0.12 + 0.62 * pace01 - sd.pitch * 0.5;
    rig.chest.position.set(0, MAN.spine, 0);
    rig.chest.rotation.set(lean, 0, -sd.roll * 0.4);
    rig.chest.updateMatrix();
    rig.head.rotation.set(-lean * 0.85, 0, 0);
    // his hands to the reins, low over the withers
    mChest.copy(rig.group.matrix).multiply(body.matrix).multiply(rig.chest.matrix).invert();
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      v.set(side * 0.07, HORSE.seat.y + sd.lift + 0.16 - 0.06 * pace01, HORSE.seat.z + sd.surge + 0.4 + 0.08 * pace01).applyMatrix4(mChest);
      solve(rig.arms[i].upper, rig.arms[i].fore, MAN.upperArm, MAN.forearm, rig.arms[i].upper.position, v, RIDE_ELBOW[i]);
    }
  }
  horse.update(0, { speed: 0, turn: 0 });
  pose(0);
  G.updateMatrixWorld(true);

  return {
    group: G,
    horse,
    kind: 'rider',
    seed: s,
    look: { silk: d.made.silk, sash: d.made.sash, cap: d.made.cap },
    get x() {
      return G.position.x;
    },
    get z() {
      return G.position.z;
    },
    get speed() {
      return speed;
    },
    get shown() {
      return shown;
    },
    place({ x, z, facing } = {}) {
      if (Number.isFinite(x)) G.position.x = x;
      if (Number.isFinite(z)) G.position.z = z;
      if (Number.isFinite(facing)) G.rotation.y = facing;
    },
    setPace(unitsPerSecond) {
      speed = Number.isFinite(unitsPerSecond) ? unitsPerSecond : 0;
    },
    update(dt) {
      if (!shown || !(dt > 0) || !Number.isFinite(dt)) return;
      const turn = wrap(G.rotation.y - lastFacing) / dt;
      lastFacing = G.rotation.y;
      horse.update(dt, { speed, turn: clamp(turn, -3, 3) });
      pose(dt);
    },
    show(on) {
      shown = !!on;
      G.visible = shown;
      lastFacing = G.rotation.y;
    },
    dispose() {
      G.removeFromParent();
      G.traverse((o) => {
        if (o.isMesh) o.geometry?.dispose();
        if (o.isSkinnedMesh) o.skeleton?.dispose(); // the horse's and the jockey's bone textures
      });
      rig.cloth.dispose(); // (the horse's hide is horse.js's one shared material: kept)
    },
    rig,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// THE SHOW BOUT — two knights set to spar each other (RULINGS R18): each faces the other, one a half round behind
// ---------------------------------------------------------------------------------------------------------------
export function bout(a, b) {
  if (a.seated || b.seated) return false; // the spar is stood (stand() them first)
  a.face(b.x, b.z);
  b.face(a.x, a.z);
  return a.chore('spar', { phase: 0 }) && b.chore('spar', { phase: 0.5 });
}
