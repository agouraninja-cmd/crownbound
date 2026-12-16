import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { RIG, WRIST } from './playerMesh.js';
import { ART_POSES, sampleArt } from './artPoses.js';
import { REAL_HERO } from './heroLook.js';

// The peasant's body in motion. player.js decides what he is doing and where
// he is; this file decides how that looks, and is the only thing that turns
// the rig's joints. Nothing here is keyframed from a file — every pose is
// worked out each step from his speed, his heading and the ground:
//
//   · the legs are solved, not swung: each foot is given a place to be (on
//     the ground under a stride, tucked in a leap) and the knee bends however
//     it must to put it there, so crouching, landing and hills all fold the
//     legs for free;
//   · the pose is the standing/striding body with the leap, the roll, the
//     swing, field work, sleep and the water (wading, swimming, the dive, the
//     climb out) laid over it by eased weights, so nothing ever snaps;
//   · a few springs give him weight: he leans into a start and back from a
//     stop, banks through a turn, sinks on landing, and his arms and head
//     arrive a beat late.

const P = CONFIG.player;
const TAU = Math.PI * 2;
const L1 = RIG.thigh;
const L2 = RIG.shin;
const LEG = L1 + L2;
// Airborne poses and kicks are distances from the hip on the original
// 0.52 unit leg. Retarget them to long legs before solving each knee.
// Seats, stirrups and the ground are measured in the world instead.
const LEG_SCALE = LEG / 0.52;
const HIP_HEIGHT = RIG.waist + RIG.pelvis; // the hip joints above the ground, standing tall
const REACH2 = (LEG * 0.995) ** 2; // the leg's full stretch, squared, a hair short of locked

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const ease = (now, target, rate, dt) => now + (target - now) * (1 - Math.exp(-rate * dt));
const TOE_REACH = RIG.ball + 0.05; // ankle → the tip of the shoe, where a stair's tread is felt for besides the heel

// The realistic hero's gait (heroLook.js). The figure built in code has short legs for his speeds and
// scurries — quick steps, knees always folded, little bounce — which reads as a toy's run on a man of real
// proportions. A real man's legs are half his height, so his own gait is a person's: about 2.9 steps a second at
// a jog (the game's walk, 4.2) and 3.6 at a sprint, a long stride with a flight between the steps, the pelvis
// sinking onto each planted leg and floating between, the heel kicked up behind and the knee driven forward,
// a small lean, and the arms carried bent near square, swinging from the shoulder. Every number of it is
// here; the classic figure's are untouched below (the `body` smoke scenario holds them).
const REAL_GAIT = REAL_HERO ? {
  rate: (speed) => 1.75 + 0.27 * speed, // steps a second (both feet: a stride is two)
  runFrom: 1.9, runAt: 3.3, // a walk becomes a run (flight between the steps) between these speeds
  duty: [0.62, 0.36], sprintDuty: 0.08, minDuty: 0.16, // the share of a stride each foot is down: walking, jogging; a sprint's less
  lead: [0.5, 0.3], // how much of a planted foot's travel lands ahead of the hip
  sink: [0, 0.042], sprintSink: 0.016, // the pelvis carried lower when running (the knee flexes under each step)
  bob: [0.012, -0.03], // the pelvis over a planted foot: up vaulting over it walking, down sinking into it running
  lift: [0.09, 0.3], sprintLift: 0.14, // the swinging heel's height: a jogger's comes up behind, a sprinter's near the seat
  toeOff: [0.5, 0.9], heelStrike: [0.3, 0.06], // a walker lands on his heel, a runner on the middle of his foot
  width: [0.1, 0.045], // a runner's feet fall nearly in one line
  lean: 0.05, sprintLean: 0.08, chest: 0.03, // the body's small forward lean, from the ankles; the chest's own
  hipYaw: [0.07, 0.11], chestYaw: 1.35, // the hips turn with the stride, the shoulders against them
  arm: [0.36, 0.5], sprintArm: 0.2, // the arms' swing from the shoulder (rad, each way)
  bend: [0.22, 1.35], sprintBend: 0.2, // ...bent at the elbow near square when running
  landingPace: 0.3, // the swinging foot drawn back toward the ground's pace as it lands: a little (no long reach ahead)
} : null;
// how much of the ground's pace the swinging foot has taken up as it lands (the figure built in code: 0.8)
const LANDING_PACE = REAL_GAIT ? REAL_GAIT.landingPace : 0.8;

// A damped spring chasing a target, advanced by its exact solution — steady
// at any step length (the loop simulates in slices of up to 50ms). zeta 1
// settles without overshoot; under 1 it swings past and comes back.
function chase(s, target, omega, zeta, dt) {
  const d = s.x - target;
  if (zeta >= 1) {
    const c = s.v + omega * d;
    const e = Math.exp(-omega * dt);
    s.x = target + (d + c * dt) * e;
    s.v = (s.v - omega * c * dt) * e;
  } else {
    const a = zeta * omega;
    const b = omega * Math.sqrt(1 - zeta * zeta);
    const c = (s.v + a * d) / b;
    const e = Math.exp(-a * dt);
    const cos = Math.cos(b * dt);
    const sin = Math.sin(b * dt);
    s.x = target + e * (d * cos + c * sin);
    s.v = e * (s.v * cos - (a * c + d * b) * sin);
  }
  return s.x;
}

// lay one pose over another: every channel the layer names moves w of the way
function mix(pose, layer, w) {
  for (const k in layer) pose[k] += (layer[k] - pose[k]) * w;
}

// the same for a pair of feet
function mixFeet(feet, layer, w) {
  for (let i = 0; i < 2; i++) mix(feet[i], layer[i], w);
}

// The upper-body channels that pass through a spring before they reach the
// rig, so arms, chest and head follow through instead of stopping dead.
const SPRUNG = ['chestPitch', 'chestYaw', 'chestRoll', 'headPitch', 'headYaw',
  'swing0', 'spread0', 'elbow0', 'swing1', 'spread1', 'elbow1', 'grip', 'twist'];

// ---------- the swings, each in three held moments ----------
// Arm angles: swing is the shoulder fore-and-aft (negative forward, -π
// straight up), elbow bends the same way, spread lifts the arm out from the
// side (side 0 negative, side 1 positive). With the arm swung level (swing ≈
// -1.5), spread is where it points: out to his side when positive, across his
// body when negative.
//
// The stick lies across the fist (RIG.hold), so it leaves the hand near
// square to the forearm, out of the thumb side. grip is the wrist: 0 straight,
// negative cocked back toward the thumb, positive snapped through toward the
// little finger — always inside WRIST. twist turns the forearm about its own
// length before the wrist acts: 0 thumb forward (up, with the arm raised),
// negative palm down (thumb across the body), positive palm up (thumb out).
// A chop is a hammer's blow, thumb up; a level cut has to turn the hand over.

// 0 — the chop: hauled up over the shoulder and brought straight down
const WINDUP = { // stick hauled up and back over the shoulder, chest wound open
  drop: 0.02, hipYaw: 0.18, chestPitch: -0.14, chestYaw: 0.5, headPitch: 0.05, headYaw: -0.4,
  swing0: -0.55, spread0: -0.2, elbow0: -0.7,
  swing1: -2.9, spread1: 0.25, elbow1: -1.9, grip: 0.45, twist: 0, // the stick hangs down his back
};
const IMPACT = { // the blow lands: arm thrown long, wrist snapped over, chest behind it
  drop: 0.06, hipYaw: -0.12, chestPitch: 0.32, chestYaw: -0.3, headPitch: -0.12, headYaw: 0.2,
  swing0: 0.3, spread0: -0.2, elbow0: -0.7,
  swing1: -1.0, spread1: 0.05, elbow1: -0.25, grip: 0.6, twist: 0,
};
const FOLLOW = { // carried on down across the body
  drop: 0.08, hipYaw: -0.2, chestPitch: 0.4, chestYaw: -0.55, headPitch: -0.18, headYaw: 0.35,
  swing0: 0.4, spread0: -0.22, elbow0: -0.8,
  swing1: -0.2, spread1: -0.35, elbow1: -0.4, grip: 0.6, twist: 0,
};

// 1 — the backhand: from low across the body, whipped out level to the stick side
const BACK_WINDUP = { // coiled: fist by the far hip, shoulders turned away
  drop: 0.05, hipYaw: -0.2, chestPitch: 0.15, chestYaw: -0.75, headPitch: -0.05, headYaw: 0.55,
  swing0: 0.3, spread0: -0.25, elbow0: -0.9,
  swing1: -1.15, spread1: -0.95, elbow1: -1.3, grip: -0.2, twist: -1.3,
};
const BACK_IMPACT = { // uncoiled: arm long and level out in front
  drop: 0.05, hipYaw: 0.1, chestPitch: 0.12, chestYaw: 0.25, headPitch: -0.05, headYaw: -0.15,
  swing0: -0.3, spread0: -0.3, elbow0: -0.8,
  swing1: -1.45, spread1: 0.35, elbow1: -0.2, grip: 0.5, twist: -1.4,
};
const BACK_FOLLOW = { // flung wide, chest thrown open
  drop: 0.03, hipYaw: 0.2, chestPitch: 0.02, chestYaw: 0.7, headPitch: 0, headYaw: -0.5,
  swing0: -0.5, spread0: -0.35, elbow0: -0.9,
  swing1: -1.4, spread1: 1.3, elbow1: -0.45, grip: 0.6, twist: -1.4,
};

// 2 — the sweep: from wide on the stick side, scythed level back across
const SWEEP_WINDUP = { // arm drawn out and back, chest wound open
  drop: 0.04, hipYaw: 0.25, chestPitch: 0.04, chestYaw: 0.8, headPitch: 0, headYaw: -0.6,
  swing0: -0.6, spread0: -0.3, elbow0: -0.8,
  swing1: -1.4, spread1: 1.5, elbow1: -0.9, grip: -0.3, twist: 1.4,
};
const SWEEP_IMPACT = { // through the front, arm long, hips driving
  drop: 0.07, hipYaw: -0.15, chestPitch: 0.16, chestYaw: -0.3, headPitch: -0.06, headYaw: 0.2,
  swing0: 0.35, spread0: -0.25, elbow0: -0.7,
  swing1: -1.45, spread1: 0.1, elbow1: -0.25, grip: 0.5, twist: 1.4,
};
const SWEEP_FOLLOW = { // wrapped across the body
  drop: 0.07, hipYaw: -0.25, chestPitch: 0.22, chestYaw: -0.75, headPitch: -0.08, headYaw: 0.5,
  swing0: 0.5, spread0: -0.3, elbow0: -0.8,
  swing1: -1.3, spread1: -0.85, elbow1: -0.7, grip: 0.6, twist: 1.3,
};

// player.js names the swing (pl.swing); a chain runs chop → backhand → sweep,
// each ending where the next winds up
const SWINGS = [[WINDUP, IMPACT, FOLLOW], [BACK_WINDUP, BACK_IMPACT, BACK_FOLLOW], [SWEEP_WINDUP, SWEEP_IMPACT, SWEEP_FOLLOW]];

// ---------- field work: two held moments, gone between over and over ----------
// Same channels as the swings. Each job is [drawn back, struck]: the hoe
// hauled up and brought down into the earth, seed taken from the lap and cast
// wide, the sickle drawn out and swept through the stalks. He bends to it —
// and with the chest pitched forward the arms must swing further to reach.
// The hoe is worked two-handed: the off arm's channels here are only where
// it would be, for the moment the hoe is taken up or put down — the animator
// lays that hand on the shaft (graspShaft).
const HOE_UP = {
  drop: 0.05, hipYaw: 0.2, chestPitch: 0.28, chestYaw: 0.45, headPitch: 0, headYaw: -0.1,
  swing0: -1.25, spread0: 0.3, elbow0: -1.0,
  swing1: -1.5, spread1: -1.1, elbow1: -0.6, grip: -0.15, // both fists up before his chest: the shaft stands tall
};
const HOE_DOWN = {
  drop: 0.13, hipYaw: 0.15, chestPitch: 0.62, chestYaw: 0.35, headPitch: 0.1, headYaw: 0.05,
  swing0: -0.95, spread0: 0.3, elbow0: -0.5,
  swing1: -0.2, spread1: -0.8, elbow1: -0.4, grip: 0.6, // fists dropped to his belt, wrist snapped: the blade bites ahead
};
const SEED_DRAW = { // the casting hand dips into the seed gathered at his belt
  drop: 0.02, hipYaw: -0.1, chestPitch: 0.12, chestYaw: -0.3, headPitch: 0.05, headYaw: 0.15,
  swing0: -0.5, spread0: 0.3, elbow0: -1.5,
  swing1: -0.45, spread1: -0.5, elbow1: -1.7, grip: 0,
};
const SEED_CAST = { // ...and is flung out wide across the ridge
  drop: 0.04, hipYaw: 0.15, chestPitch: 0.1, chestYaw: 0.5, headPitch: 0, headYaw: -0.25,
  swing0: -0.5, spread0: 0.3, elbow0: -1.5,
  swing1: -1.35, spread1: 0.9, elbow1: -0.2, grip: 0,
};
const SICKLE_BACK = { // bent low, the off hand gathering stalks, the blade drawn out to the side
  drop: 0.2, hipYaw: 0.15, chestPitch: 0.72, chestYaw: 0.35, headPitch: 0.1, headYaw: -0.2,
  swing0: -1.5, spread0: 0.25, elbow0: -0.3,
  swing1: -0.95, spread1: 0.8, elbow1: -0.9, grip: 0.3,
};
const SICKLE_CUT = { // swept across, low, through what the off hand holds
  drop: 0.22, hipYaw: -0.15, chestPitch: 0.76, chestYaw: -0.4, headPitch: 0.1, headYaw: 0.25,
  swing0: -1.2, spread0: 0.3, elbow0: -0.9,
  swing1: -1.3, spread1: -0.7, elbow1: -0.5, grip: 0.3,
};
// player.js names the job (pl.work.kind); weeding is hoe-work too
const WORK = { till: [HOE_UP, HOE_DOWN], tend: [HOE_UP, HOE_DOWN], sow: [SEED_DRAW, SEED_CAST], reap: [SICKLE_BACK, SICKLE_CUT] };

// ---------- a knock at a door: the free fist up by his shoulder, and three raps ----------
// (the stick stays in its hand; the other does the knocking)
const KNOCK_UP = { chestPitch: 0.05, chestYaw: -0.12, headPitch: 0.04, swing0: -1.25, spread0: -0.22, elbow0: -1.62 };
const KNOCK_RAP = { chestPitch: 0.09, chestYaw: -0.16, headPitch: 0.04, swing0: -1.42, spread0: -0.22, elbow0: -1.0 };
export const KNOCK_RAPS = [0.14, 0.34, 0.54]; // seconds after the fist comes up: each knuckle on the board (main.js sounds them)

// ---------- the leap: pushed off, afloat, reaching for the ground ----------
// Feet here are in the body's own frame, measured from each hip joint.
const LAUNCH = {
  pose: { drop: -0.02, pitch: 0.16, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.1, chestYaw: 0, chestRoll: 0,
    headPitch: -0.2, headYaw: 0, swing0: -1.7, spread0: -0.25, elbow0: -0.5, swing1: -1.3, spread1: 0.3, elbow1: -0.6, grip: 0.4 },
  feet: [{ x: 0.02, y: -0.51, z: -0.05, pitch: 0.9 }, { x: -0.02, y: -0.51, z: -0.07, pitch: 0.9 }],
};
const AFLOAT = {
  pose: { drop: 0, pitch: 0.06, bank: 0, shift: 0, hipYaw: 0.1, hipRoll: 0, chestPitch: 0.12, chestYaw: -0.12, chestRoll: 0,
    headPitch: -0.1, headYaw: 0, swing0: -0.4, spread0: -0.5, elbow0: -1.0, swing1: -0.9, spread1: 0.45, elbow1: -0.9, grip: 0.6 },
  feet: [{ x: 0.02, y: -0.3, z: 0.17, pitch: 0.3 }, { x: -0.02, y: -0.45, z: -0.16, pitch: 0.7 }],
};
const REACH = {
  pose: { drop: 0, pitch: -0.08, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.02, chestYaw: 0, chestRoll: 0,
    headPitch: 0.12, headYaw: 0, swing0: -0.2, spread0: -0.8, elbow0: -0.45, swing1: -0.3, spread1: 0.7, elbow1: -0.5, grip: 0.5 },
  feet: [{ x: 0, y: -0.47, z: 0.13, pitch: -0.12 }, { x: 0, y: -0.49, z: 0.03, pitch: 0 }],
};

// ---------- the roll: a tight tuck turning about the waist ----------
const TUCK = {
  pose: { pitch: 0, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.55, chestYaw: 0, chestRoll: 0,
    headPitch: 0.5, headYaw: 0, swing0: -1.15, spread0: 0.1, elbow0: -1.6, swing1: -1.0, spread1: -0.05, elbow1: -1.5, grip: 0.6 },
  feet: [{ x: 0.02, y: -0.22, z: 0.2, pitch: 0.3 }, { x: -0.02, y: -0.22, z: 0.2, pitch: 0.3 }],
};

// ---------- asleep: flat on the back, arms at the sides ----------
const ABED = {
  pose: { bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0, chestYaw: 0, chestRoll: 0,
    headPitch: -0.08, headYaw: 0, swing0: -0.25, spread0: -0.12, elbow0: -0.25, swing1: -0.25, spread1: 0.12, elbow1: -0.25, grip: 0.6 },
  feet: [{ x: 0, y: -0.515, z: 0, pitch: 0.5 }, { x: 0, y: -0.515, z: 0, pitch: 0.5 }],
};

// ---------- by the fire: sat on the ground, knees up, palms to the flames ----------
// The feet here are in the ground frame, like the stride's (x aside, z ahead
// of the root), so the knees fold to whatever height the pelvis has sunk to —
// he lowers himself down onto the ground and the legs work it out. drop sinks
// the waist to just above the earth; the pelvis rocks back onto the seat and
// the chest leans in toward the warmth.
const SEAT = {
  pose: { drop: HIP_HEIGHT - 0.13, pitch: -0.12, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.42, chestYaw: 0, chestRoll: 0,
    headPitch: -0.12, headYaw: 0, swing0: -0.95, spread0: 0.3, elbow0: -0.9, swing1: -0.95, spread1: -0.3, elbow1: -0.9, grip: 0 },
  feet: [{ x: -0.085, z: 0.36, pitch: -0.2 }, { x: 0.085, z: 0.36, pitch: -0.2 }],
};

// ---------- at a desk: on a chair, upright, forearms on the desk ----------
// (the university's classrooms: player.js sitAtDesk). The pelvis comes down
// onto a chair seat ~0.27 high; the thighs lie level, the shins stand, the
// feet flat on the floor a thigh's length ahead.
const DESK = {
  pose: { drop: REAL_HERO ? HIP_HEIGHT - 0.395 : 0.29, pitch: -0.04, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.16, chestYaw: 0, chestRoll: 0,
    headPitch: -0.14, headYaw: 0, swing0: -0.55, spread0: 0.16, elbow0: -1.25, swing1: -0.55, spread1: -0.16, elbow1: -1.25, grip: 0 },
  feet: [{ x: -0.1, z: 0.27, pitch: 0 }, { x: 0.1, z: 0.27, pitch: 0 }],
};

// ---------- in the saddle: astride, the reins gathered in both hands over the withers ----------
// (player.js's ride mode, 2026-12-03). His frame is stood so that his hips sit
// on the saddle's seat (horse.js HORSE.seat); the feet here are in the body's
// own frame, from each hip — down and out round the horse's barrel to the
// stirrup irons (HORSE.stirrup), the knees bent forward over the flaps.
const RIDE = {
  pose: { drop: 0, pitch: 0, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0, chestPitch: 0.1, chestYaw: 0, chestRoll: 0,
    headPitch: -0.08, headYaw: 0, swing0: -0.62, spread0: 0.2, elbow0: -1.1, swing1: -0.62, spread1: -0.2, elbow1: -1.1, grip: 0 },
  feet: [{ x: -0.13, y: -0.39, z: 0.06, pitch: 0.05 }, { x: 0.13, y: -0.39, z: 0.06, pitch: 0.05 }],
};

// ---------- in the water ----------
// player.js lays the body in the water — pl.tilt, its pitch about the waist,
// and pl.lift, how high the waist rides, by pl.float01 — as it lays him on
// the cot; these are the limbs. The feet, as in the leap, are measured from
// each hip in the pelvis's frame: side 0's x negative is out, side 1's
// positive, z ahead of him (which, pitched forward in the water, is down).

// Treading water: upright, the hands sculling out and in just under the
// surface, the legs cycling under him (worked out each step: tread()).
const TREAD = { hipYaw: 0, hipRoll: 0, chestPitch: 0.08, chestYaw: 0, chestRoll: 0, headPitch: -0.12, headYaw: 0,
  swing0: -0.62, spread0: -0.62, elbow0: -0.85, swing1: -0.62, spread1: 0.62, elbow1: -0.85, grip: 0.2, twist: 0 };

// The breaststroke: from the glide — arms long ahead past his head — they
// sweep out wide, come in under his chin as his head comes up to breathe, and
// shoot ahead again as the legs kick; then the glide.
const BR_GLIDE = { hipYaw: 0, hipRoll: 0, chestPitch: 0.04, chestYaw: 0, chestRoll: 0, headPitch: -0.45, headYaw: 0,
  swing0: -2.78, spread0: 0.32, elbow0: -0.1, swing1: -2.78, spread1: -0.32, elbow1: -0.1, grip: 0.3, twist: 0 };
const BR_OUT = { hipYaw: 0, hipRoll: 0, chestPitch: -0.04, chestYaw: 0, chestRoll: 0, headPitch: -0.7, headYaw: 0,
  swing0: -2.4, spread0: -0.9, elbow0: -0.4, swing1: -2.4, spread1: 0.9, elbow1: -0.4, grip: 0.3, twist: 0 };
const BR_IN = { hipYaw: 0, hipRoll: 0, chestPitch: -0.18, chestYaw: 0, chestRoll: 0, headPitch: -1.0, headYaw: 0,
  swing0: -1.3, spread0: 0.35, elbow0: -1.85, swing1: -1.3, spread1: -0.35, elbow1: -1.85, grip: 0.3, twist: 0 };
// ...and the frog kick: legs long and together, heels drawn up toward the seat
// with the knees down and apart, swept out wide, and squeezed together again
const BR_LONG = [{ x: 0.02, y: -0.505, z: -0.04, pitch: 1.3 }, { x: -0.02, y: -0.505, z: -0.04, pitch: 1.3 }];
const BR_DRAWN = [{ x: -0.15, y: -0.27, z: -0.19, pitch: -0.25 }, { x: 0.15, y: -0.27, z: -0.19, pitch: -0.25 }];
const BR_WIDE = [{ x: -0.3, y: -0.4, z: -0.1, pitch: 0.15 }, { x: 0.3, y: -0.4, z: -0.1, pitch: 0.15 }];

// The crawl (Shift): nearly flat, the face in the water and turned out to
// breathe every other stroke, a flutter of the legs, and the arms over and
// over — those are turned by crawlArms(), after the springs.
const CRAWL = { hipYaw: 0, hipRoll: 0, chestPitch: 0, chestYaw: 0, chestRoll: 0, headPitch: -0.3, headYaw: 0,
  swing0: -2.6, spread0: 0.1, elbow0: -0.3, swing1: -2.6, spread1: -0.1, elbow1: -0.3, grip: 0.3, twist: 0 };

// Head first off a height: arms straight up over his head, the hands together
// above it, legs straight and together, toes pointed.
const DIVE = {
  pose: { hipYaw: 0, hipRoll: 0, chestPitch: 0.02, chestYaw: 0, chestRoll: 0, headPitch: 0.04, headYaw: 0,
    swing0: -3.08, spread0: 0.5, elbow0: -0.04, swing1: -3.08, spread1: -0.5, elbow1: -0.04, grip: 0.3, twist: 0 },
  feet: [{ x: 0.035, y: -0.515, z: 0, pitch: 1.35 }, { x: -0.035, y: -0.515, z: 0, pitch: 1.35 }],
};

// Climbing out onto a ledge: his hands on its edge (solved onto it:
// plantHands), leaning over them as he presses up; one knee comes up and over.
const HOIST = { hipYaw: 0, hipRoll: 0, chestPitch: 0.4, chestYaw: 0, chestRoll: 0, headPitch: -0.35, headYaw: 0,
  swing0: -1.4, spread0: -0.2, elbow0: -1.2, swing1: -1.4, spread1: 0.2, elbow1: -1.2, grip: 0.3, twist: 0 };
const HOIST_HANG = [{ x: 0.02, y: -0.5, z: 0.02, pitch: 1.0 }, { x: -0.02, y: -0.5, z: 0.02, pitch: 1.0 }];
const HOIST_KNEE = [{ x: -0.04, y: -0.24, z: 0.24, pitch: 0.1 }, { x: -0.02, y: -0.46, z: -0.08, pitch: 0.8 }];
// ...where an elbow goes with the hand pressing down on a ledge: back and a little out (side 1; side 0 its mirror)
const PRESS_POLE = new THREE.Vector3(0.45, -0.15, -1).normalize();

// where the off elbow hangs when that hand takes the hoe: down, out and a little back
const ELBOW_POLE = new THREE.Vector3(-0.6, -1, -0.25).normalize();

// ---------- at the plough: both fists on its handles ----------
// The hands are solved onto the handles' ends (reachHandles); these channels
// are only where the arms would be, for the moment they reach or let go.
const AT_PLOUGH = { swing0: -0.5, spread0: 0.12, elbow0: -0.6, swing1: -0.5, spread1: -0.12, elbow1: -0.6, grip: 0, twist: 0 };
// ...and where an elbow hangs with the fist on a handle: back, down and a little out (side 1; side 0 is its mirror)
const HANDLE_POLE = new THREE.Vector3(0.45, -0.6, -1).normalize();
const EASY_REACH = 0.4; // shoulder to handle with the elbow a little bent (the arm at full stretch is 0.49)

const foot = () => ({ x: 0, y: 0, z: 0, pitch: 0 });

export function createPlayerAnimator(m) {
  const pose = {
    // the pelvis: sunk below standing height, leaned, banked, shifted aside, twisted, tilted
    drop: 0, pitch: 0, bank: 0, shift: 0, hipYaw: 0, hipRoll: 0,
    // the spine and the head
    chestPitch: 0, chestYaw: 0, chestRoll: 0, headPitch: 0, headYaw: 0,
    // the arms and the stick
    swing0: 0, spread0: 0, elbow0: 0, swing1: 0, spread1: 0, elbow1: 0, grip: 0, twist: 0,
  };
  const ground = [foot(), foot()]; // where the ankles belong on the ground (x aside, y up, z ahead of the root)
  const treadUp = [0, 0]; // each foot set up onto the tread of a stair under it, above the slope he walks (eased)
  const treadFlat = [0, 0]; // ...and its sole laid flat on that tread, not to the slope (eased 0..1)
  const body = [foot(), foot()]; // where they belong off it (from each hip joint, in the pelvis's frame)
  const air = { pose: { ...AFLOAT.pose }, feet: [foot(), foot()] }; // scratch: the leap, blended
  const blow = { ...WINDUP }; // scratch: the swing, blended
  const toil = { ...HOE_UP }; // scratch: field work, blended
  const rapping = { ...KNOCK_UP }; // scratch: a knock, blended
  const step = { along: 0, up: 0, pitch: 0 }; // scratch: one foot's place in the stride
  const seat = [foot(), foot()]; // scratch: the seated feet, laid to the ground's tilt
  const swimPose = { ...TREAD }; // scratch: the body in the water, blended
  const swimFeet = [foot(), foot()]; // ...and its feet
  const stroke = { ...BR_GLIDE }; // scratch: one moment of a stroke (the breaststroke's, the crawl's)
  const strokeFeet = [foot(), foot()]; // ...and its feet
  const hoistFeet = [foot(), foot()]; // scratch: the feet climbing out
  let wRope = 0;
  let ropeProgress = 0;
  const hanging = [foot(), foot()];
  let wSwim = 0; // eased weight of the body afloat
  let wDive = 0; // ...of the dive, head first
  let wHoist = 0; // ...of climbing out onto a ledge
  let wUnder = 0; // ...of the head down under the water
  let wWade = 0; // ...of wading: the knees lifted high, the arms held out over the water
  let ledge = null; // where his hands go on the ledge he climbs out onto (kept while they let go)
  const rise = { x: 0, v: 0 }; // the waist come up out of the water onto his feet, eased (settle)

  let clock = 0;
  let phase = 0; // the stride, 0..1: foot 0 lands at 0, foot 1 at 0.5
  let wAir = 0; // eased weights of the layers
  let wRoll = 0;
  let wBlow = 0;
  let load = 0; // knees loading before a leap
  let blowT = 1; // how far through the swing, held at the end while it fades
  let blowKind = 0; // which swing: 0 chop, 1 backhand, 2 sweep
  let wWork = 0; // eased weight of the field-work layer
  let wGrasp = 0; // eased weight of the off hand on the hoe's shaft
  let wKnock = 0; // eased weight of a knock at a door
  let wArt = 0; // eased weight of an art of his path (artPoses.js)
  let artName = null; // ...which, and how far through it he is
  let artT = 1;
  const artPose = {};
  let wHaul = 0; // eased weight of both hands on the plough's handles
  let wPlough = 0; // ...and of his back put into it, the share in the earth
  let handles = null; // the handles' ends in the world, kept while the hands let go
  let stretch = 0; // how far the handles were from his shoulders last step (the further arm)
  let stoop = 0; // 0..1: bent to handles that lie low — he walks the turned crown, the plough runs ahead on the flat
  let workBeat = 0; // how far through the current stroke, 0..1, held while the layer fades
  let workKind = 'till';
  let lastVx = 0;
  let lastVz = 0;

  const bounce = { x: 0, v: 0 }; // the pelvis riding its knees: landings sink it
  const leanF = { x: 0, v: 0 }; // lean from speeding up and slowing down
  const leanS = { x: 0, v: 0 }; // bank from turning
  const reelF = { x: 0, v: 0 }; // reeling from a blow, fore-and-aft
  const reelS = { x: 0, v: 0 }; // ...and sideways
  const sprung = {};
  for (const k of SPRUNG) sprung[k] = { x: 0, v: 0 };

  const toPelvis = new THREE.Matrix4();
  const v3 = new THREE.Vector3();
  const toShaft = new THREE.Matrix4();
  const armFrame = new THREE.Matrix4();
  const turn4 = new THREE.Matrix4();
  const graspQ = new THREE.Quaternion();
  const target = new THREE.Vector3();
  const reachA = new THREE.Vector3();
  const reachB = new THREE.Vector3();
  const reachC = new THREE.Vector3();
  const pole = new THREE.Vector3();
  const poleC = new THREE.Vector3();
  const elbowPole = new THREE.Vector3();
  const toChest = new THREE.Matrix4();

  // One foot's place in the stride at cycle position ph. While planted
  // (ph < duty) the ground carries it back under the body at the body's own
  // pace — that is what keeps a foot from skating — landing `lead` of its
  // travel ahead of the hip, and the heel peels up into the toe-off. Swinging
  // through, it leaves at that pace, reaches ahead, and is drawn back to
  // ground speed by the moment it lands.
  function footInStride(ph, duty, travel, lead, lift, toeOff, heelStrike) {
    if (ph < duty) {
      const u = ph / duty;
      const peel = toeOff * smooth(u, 0.5, 1);
      step.along = travel * (lead - u) + RIG.ball * (1 - Math.cos(peel));
      step.up = RIG.ball * Math.sin(peel);
      step.pitch = peel - heelStrike * (1 - smooth(u, 0, 0.3));
    } else {
      const w = (ph - duty) / (1 - duty);
      const w2 = w * w;
      const w3 = w2 * w;
      const from = travel * (lead - 1);
      const to = travel * lead;
      const pace = (-travel * (1 - duty)) / duty; // the ground's pace, in swing time
      // the sole levels out of the toe-off and cocks up for the landing; the
      // ankle rides the swing's arc plus whatever the toes still point down
      step.pitch = lerp(toeOff, -heelStrike, smooth(w, 0.1, 0.85));
      const peel = Math.max(step.pitch, 0);
      step.along =
        (2 * w3 - 3 * w2 + 1) * from + (w3 - 2 * w2 + w) * pace * 0.5 +
        (3 * w2 - 2 * w3) * to + (w3 - w2) * pace * LANDING_PACE +
        RIG.ball * (1 - Math.cos(peel));
      step.up = lift * Math.sin(Math.PI * Math.pow(w, 0.75)) + RIG.ball * Math.sin(peel);
    }
  }

  // Two bones and a target: aim the thigh and bend the knee so the ankle
  // lands on (tx, ty, tz), measured from the hip joint in the pelvis's frame;
  // then turn the foot so its sole lies at solePitch whatever the leg did.
  function solveLeg(leg, tx, ty, tz, solePitch) {
    ty = Math.min(ty, -0.05);
    const down = Math.hypot(tx, ty);
    const d = clamp(Math.hypot(down, tz), 0.16, LEG * 0.998); // never quite locked straight
    const knee = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    const fold = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    const hip = -(Math.atan2(tz, down) + fold); // the knee leads: thigh ahead of the hip→ankle line
    leg.thigh.rotation.set(hip, 0, Math.atan2(tx, -ty));
    leg.shin.rotation.x = knee;
    leg.foot.rotation.x = solePitch - hip - knee;
  }

  // The off hand takes the hoe's shaft: find the spot RIG.hoeOffHand along
  // the shaft from the stick fist (up it, toward the end), in the chest's
  // frame, and turn arm 0 so its fist lands there. The elbow bends by the
  // distance; the shoulder turns the bent arm onto the spot with the elbow
  // hanging down and out, as an elbow does — a whole turn, the upper arm's
  // own twist included, which no pose channel has. w blends it over the
  // pose, so the hand reaches for the shaft and lets go.
  function graspShaft(w) {
    const a1 = m.arms[1];
    for (const o of [a1.upper, a1.fore, m.grip, m.hold]) o.updateMatrix();
    toShaft.multiplyMatrices(a1.upper.matrix, a1.fore.matrix).multiply(m.grip.matrix).multiply(m.hold.matrix);
    v3.set(0, -RIG.hoeOffHand, 0).applyMatrix4(toShaft);
    target.set(v3.x + RIG.shoulderX, v3.y - RIG.shoulderY, v3.z); // from the off shoulder
    solveArm(0, ELBOW_POLE, w);
  }

  // Two bones and a target: turn arm `i` so its fist lands on `target` (from
  // its shoulder, in the chest's frame), the elbow hanging toward `hang`.
  // w blends the solve over whatever the pose had the arm doing.
  function solveArm(i, hang, w) {
    const U = RIG.upperArm;
    const F = RIG.forearm;
    const d = clamp(target.length(), Math.abs(U - F) + 0.01, U + F - 0.001); // out of reach: reach straight for it
    const elbow = -Math.acos(clamp((d * d - U * U - F * F) / (2 * U * F), -1, 1)); // bent forward
    // the fist and the elbow in the unturned arm's frame...
    reachA.set(0, -U - F * Math.cos(elbow), -F * Math.sin(elbow)).normalize();
    reachB.set(0, -1, 0).addScaledVector(reachA, reachA.y).normalize(); // toward the elbow, square to the reach
    reachC.crossVectors(reachA, reachB);
    armFrame.makeBasis(reachA, reachB, reachC).transpose();
    // ...and where they belong: the fist on the spot, the elbow toward the pole
    target.normalize();
    pole.copy(hang).addScaledVector(target, -hang.dot(target)).normalize();
    poleC.crossVectors(target, pole);
    turn4.makeBasis(target, pole, poleC).multiply(armFrame);
    graspQ.setFromRotationMatrix(turn4);
    const arm = m.arms[i];
    arm.upper.quaternion.slerp(graspQ, w);
    arm.fore.rotation.x = lerp(arm.fore.rotation.x, elbow, w);
  }

  // Both fists onto the plough's handles: their ends are given in the world
  // (field.js plough.hands), so they are carried into the chest's frame as
  // it stands this step — leaned, striding, whatever — and each arm solved.
  function reachHandles(w) {
    m.chest.updateWorldMatrix(true, false);
    toChest.copy(m.chest.matrixWorld).invert();
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      v3.copy(handles[i]).applyMatrix4(toChest);
      target.set(v3.x - side * RIG.shoulderX, v3.y - RIG.shoulderY, v3.z);
      stretch = i ? Math.max(stretch, target.length()) : target.length();
      elbowPole.set(side * HANDLE_POLE.x, HANDLE_POLE.y, HANDLE_POLE.z);
      solveArm(i, elbowPole, w);
    }
  }

  // His hands down on the ledge he climbs out onto: the two spots on its edge
  // (pl.hoist.hands, in the world) carried into the chest's frame and each arm
  // solved, the elbows back — as his fists are put on the plough's handles.
  function plantHands(points, w) {
    m.chest.updateWorldMatrix(true, false);
    toChest.copy(m.chest.matrixWorld).invert();
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      v3.set(points[i].x, points[i].y, points[i].z).applyMatrix4(toChest);
      target.set(v3.x - side * RIG.shoulderX, v3.y - RIG.shoulderY, v3.z);
      elbowPole.set(side * PRESS_POLE.x, PRESS_POLE.y, PRESS_POLE.z);
      solveArm(i, elbowPole, w);
    }
  }

  // The line passes just in front of his face. Upper and lower hands
  // share that line, with the elbows bending out as his weight comes on.
  function graspRope(w) {
    m.chest.updateWorldMatrix(true, false);
    toChest.copy(m.chest.matrixWorld).invert().multiply(m.group.matrixWorld);
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      target.set(side * 0.012, 1.60 + side * 0.047, 0.19).applyMatrix4(toChest);
      target.x -= side * RIG.shoulderX;
      target.y -= RIG.shoulderY;
      elbowPole.set(side, -0.5, 0.1);
      solveArm(i, elbowPole, w);
    }
  }

  // The crawl's arms, over and over: each goes round once a cycle, half a
  // cycle behind the other — reached long ahead, pulled down under him to his
  // hip, then lifted out of the water and swung round out at his side, the
  // elbow high and the hand hanging from it, and reached ahead again. A whole
  // turn of the shoulder is no pose channel's to make (a spring would take
  // the long way back round), so it is laid on after the springs, as the
  // hands on a hoe or a plough are.
  const crawlQ = new THREE.Quaternion();
  const crawlE = new THREE.Euler(0, 0, 0, 'XZY'); // the swing, then out from the side, then turned about the arm's own length
  function crawlArms(ph, w) {
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      const s = -Math.PI + TAU * ((ph + i * 0.5) % 1); // -π ahead, -π/2 under him, 0 at his hip, then round over the water
      const over = s > 0; // out of the water, coming round
      const k = Math.sin(Math.abs(s)); // 0 at either end of each half, 1 in its middle — so nothing jumps between them
      const elbow = over ? -1.5 * k : -0.5 * k; // high and bent coming over; nearly long pulling through
      const spread = side * (over ? 1.25 : 0.12) * k; // coming over, the arm swings round out at his side
      // ...turned about its length, so the bent elbow lets the hand hang down toward the water, a little ahead
      const twist = over ? side * (Math.PI / 2 + 0.3) * k : 0;
      crawlE.set(s, twist, spread);
      crawlQ.setFromEuler(crawlE);
      const arm = m.arms[i];
      arm.upper.quaternion.slerp(crawlQ, w);
      arm.fore.rotation.x = lerp(arm.fore.rotation.x, elbow, w);
    }
  }

  // one moment of the breaststroke: the arms' and the legs' keyframes, laid into `stroke` / `strokeFeet`
  function breaststroke(ph) {
    if (ph < 0.3) {
      mix(stroke, BR_GLIDE, 1);
      mix(stroke, BR_OUT, smooth(ph, 0, 0.3)); // out wide
    } else if (ph < 0.45) {
      mix(stroke, BR_OUT, 1);
      mix(stroke, BR_IN, smooth(ph, 0.3, 0.45)); // in under the chin, the head up to breathe
    } else {
      mix(stroke, BR_IN, 1);
      mix(stroke, BR_GLIDE, smooth(ph, 0.45, 0.6)); // shot ahead, and the glide
    }
    mixFeet(strokeFeet, BR_LONG, 1);
    if (ph >= 0.35 && ph < 0.5) {
      mixFeet(strokeFeet, BR_DRAWN, smooth(ph, 0.35, 0.5)); // heels drawn up
    } else if (ph >= 0.5 && ph < 0.62) {
      mixFeet(strokeFeet, BR_DRAWN, 1);
      mixFeet(strokeFeet, BR_WIDE, smooth(ph, 0.5, 0.62)); // swept out
    } else if (ph >= 0.62 && ph < 0.76) {
      mixFeet(strokeFeet, BR_WIDE, 1);
      mixFeet(strokeFeet, BR_LONG, smooth(ph, 0.62, 0.76)); // and squeezed together
    }
  }

  // one moment of the crawl (all but the arms): the head turned out to breathe
  // to side 1 as side 0 pulls, every other stroke; the legs fluttering, three
  // kicks each to a cycle
  function crawlBody(ph) {
    mix(stroke, CRAWL, 1);
    stroke.headYaw = 1.0 * smooth(ph, 0.08, 0.22) * (1 - smooth(ph, 0.36, 0.5));
    stroke.headPitch -= 0.25 * stroke.headYaw;
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      const a = TAU * 3 * ph + i * Math.PI;
      const f = strokeFeet[i];
      f.x = -side * 0.02;
      f.y = -0.505;
      f.z = 0.1 * Math.sin(a);
      f.pitch = 1.3 + 0.15 * Math.sin(a);
    }
  }

  function update(dt, pl) {
    if (!(dt > 0)) return; // a zero-length step moves nothing
    clock += dt;
    m.real?.update(dt, pl);

    // ---- what the body is doing, in its own frame (z ahead, x to side 1) ----
    const sin = Math.sin(pl.facing);
    const cos = Math.cos(pl.facing);
    const vF = pl.vel.x * sin + pl.vel.y * cos; // Vector2.y holds z
    const vS = pl.vel.x * cos - pl.vel.y * sin;
    // the stride is reckoned in his own frame: a small man's legs must step
    // quicker to keep the same pace, a tall man's longer and slower — or the
    // planted foot would skate (his height: playerMesh.js applyLooks)
    const sc = m.look?.scale ?? 1;
    const speedW = Math.hypot(vF, vS);
    const speed = speedW / sc;
    // Direction must be unit length. Only stride length scales with
    // height or a tall player's feet will skate past the ground.
    const dirF = speedW > 0.05 ? vF / speedW : 1;
    const dirS = speedW > 0.05 ? vS / speedW : 0;
    const slopeF = pl.airborne ? 0 : pl.slope.x * sin + pl.slope.z * cos; // the ground's rise per unit ahead
    const slopeS = pl.airborne ? 0 : pl.slope.x * cos - pl.slope.z * sin;
    const lie = pl.lie01;
    const crouch = pl.crouch01;

    // the push he feels: speeding up, slowing, and the pull of a turn
    const ax = clamp((pl.vel.x - lastVx) / dt, -45, 45);
    const az = clamp((pl.vel.y - lastVz) / dt, -45, 45);
    const aF = ax * sin + az * cos;
    const aS = ax * cos - az * sin;
    lastVx = pl.vel.x;
    lastVz = pl.vel.y;
    const onFeet = pl.airborne || pl.mode === 'roll' || pl.mode === 'swim' ? 0 : 1;
    chase(leanF, clamp(aF * 0.011, -0.3, 0.3) * onFeet, 11, 0.7, dt);
    chase(leanS, clamp(-aS * 0.009, -0.28, 0.28) * onFeet, 11, 0.7, dt);
    chase(bounce, 0, 15, 0.7, dt);
    if (bounce.x < -0.26) bounce.x = -0.26; // the knees only fold so far
    chase(reelF, 0, 14, 0.45, dt);
    chase(reelS, 0, 14, 0.45, dt);
    if (rise.x !== 0 || rise.v !== 0) chase(rise, 0, 9, 1, dt);

    // ---- the layers' weights ----
    wAir = ease(wAir, pl.airborne ? 1 : 0, pl.airborne ? 16 : 26, dt);
    wRoll = ease(wRoll, pl.mode === 'roll' ? 1 : 0, pl.mode === 'roll' ? 30 : 11, dt);
    wBlow = ease(wBlow, pl.mode === 'attack' ? 1 : 0, pl.mode === 'attack' ? 45 : 9, dt);
    load = ease(load, pl.jumpIn > 0 ? 1 : 0, pl.jumpIn > 0 ? 35 : 20, dt);
    const atArt = pl.mode === 'art';
    wArt = ease(wArt, atArt ? 1 : 0, atArt ? 40 : 8, dt);
    if (atArt) {
      artName = pl.art.anim;
      artT = Math.min(pl.modeT / pl.art.time, 1);
    }
    if (pl.mode === 'attack') {
      blowT = Math.min(pl.modeT / P.attackDuration, 1);
      blowKind = pl.swing % SWINGS.length;
    }
    const toiling = pl.mode === 'work' && !pl.work.plough; // at the plough there are no blows: he walks behind it
    wWork = ease(wWork, toiling ? 1 : 0, toiling ? 16 : 9, dt);
    const hoeing = toiling && m.tools.hoe.visible;
    wGrasp = ease(wGrasp, hoeing ? 1 : 0, hoeing ? 14 : 18, dt);
    if (toiling) {
      workBeat = (pl.modeT / CONFIG.farm.strokeTime) % 1;
      workKind = pl.work.kind;
    }
    if (pl.haul) handles = pl.haul.hands;
    wHaul = ease(wHaul, pl.haul ? 1 : 0, pl.haul ? 9 : 12, dt);
    wPlough = ease(wPlough, pl.haul?.working ? 1 : 0, 6, dt);
    // he bends until the handles are in easy reach, and straightens as they come up
    stoop = pl.haul ? clamp(stoop + (stretch - EASY_REACH) * 10 * dt, 0, 1) : ease(stoop, 0, 8, dt);
    // the water (none of it in the village: these all stay at nought there)
    const afloat = pl.mode === 'swim' && !pl.hoist;
    wSwim = ease(wSwim, afloat ? 1 : 0, afloat ? 7 : 6, dt);
    wDive = ease(wDive, pl.diving ? 1 : 0, pl.diving ? 9 : 3, dt);
    wHoist = ease(wHoist, pl.hoist ? 1 : 0, pl.hoist ? 16 : 5, dt);
    wUnder = ease(wUnder, pl.under ? 1 : 0, 4, dt);
    wWade = ease(wWade, pl.wading ? clamp((pl.depth - 0.1) / 0.8, 0.25, 1) : 0, 5, dt);
    if (pl.hoist) ledge = pl.hoist.hands;

    // ---- the stride ----
    const pace = pl.paceScale; // the proving ground's pace (1 = normal), so a faster walk still walks
    const g = smooth(speed, 0.15, 1.1); // 0 standing … 1 in stride
    const R = REAL_GAIT;
    const run = R ? smooth(speed, R.runFrom * pace, R.runAt * pace) * g : smooth(speed, 1.8 * pace, 4.4 * pace) * g; // 0 walking … 1 running, both feet off the ground between steps
    const sprint = smooth(speedW, P.walkSpeed * pace * 1.05, P.walkSpeed * pace * P.sprintMult); // the sprint key's, not his legs'
    const cycle = R ? 2 / R.rate(speed) : 2 / (2.8 + 0.3 * speed); // seconds for both feet to step: short legs, quick steps
    let duty = R ? lerp(R.duty[0], R.duty[1], run) - R.sprintDuty * sprint : 0.62 - 0.36 * run - 0.06 * sprint; // share of the cycle each foot is planted
    const lead = R ? lerp(R.lead[0], R.lead[1], run) : lerp(0.5, 0.36, run); // a runner lands nearly under himself and pushes off far behind
    const stepWas = Math.floor(phase * 2); // foot 0 lands as the phase comes round, foot 1 at the half
    phase = (phase + dt / cycle) % 1;
    // a foot has just come down: tell whoever is listening how hard (0 a creep … 1 a sprint) —
    // or, wading, where it splashed down
    if (Math.floor(phase * 2) !== stepWas && g > 0.6 && !pl.airborne && pl.mode !== 'roll' && pl.mode !== 'swim' && lie < 0.01) {
      const weight = clamp(0.35 + 0.35 * run + 0.3 * sprint - 0.2 * crouch, 0.1, 1);
      if (pl.wading) {
        const side = stepWas ? -1 : 1; // the foot just down: 0 as the phase comes round, 1 at the half
        pl.onSplash(pl.pos.x + cos * side * RIG.hipX + sin * 0.15, pl.waterY, pl.pos.z - sin * side * RIG.hipX + cos * 0.15,
          clamp(0.08 + 0.2 * weight * wWade, 0.08, 0.35));
      } else {
        pl.onFootstep(weight);
      }
    }

    const ahead = Math.max(dirF, 0); // toes only roll when the stride goes forward
    const toeOff = g * ahead * (R ? lerp(R.toeOff[0], R.toeOff[1], run) : lerp(0.5, 0.85, run));
    const heelStrike = g * ahead * (R ? lerp(R.heelStrike[0], R.heelStrike[1], run) : lerp(0.3, 0.08, run));
    const lift = g * ((R ? lerp(R.lift[0], R.lift[1], run) + R.sprintLift * sprint : lerp(0.07, 0.2, run) + 0.05 * sprint) - 0.02 * crouch + 0.1 * wWade); // wading, the knees come high out of the water
    const width = (R ? lerp(R.width[0], R.width[1], run) : lerp(0.125, 0.075, run)) + 0.03 * crouch; // a runner's feet fall nearly in one line

    const slopeDrop = Math.min(0.1, Math.abs(slopeF) * 0.22 + Math.abs(slopeS) * 0.15); // knees soften on a hill
    const stance = 0.2 * crouch + 0.03 * g + slopeDrop + 0.13 * load + (R ? lerp(R.sink[0], R.sink[1], run) + R.sprintSink * sprint : 0); // the pelvis below standing height
    // how far a planted foot travels under the body: the ground covered while
    // it is down, held to what the leg can reach from this height — ahead with
    // the sole flat, behind with the heel peeled up
    const hipUp = HIP_HEIGHT - stance - RIG.ankle;
    const reachAhead = Math.sqrt(Math.max(0.0004, REACH2 - hipUp * hipUp));
    const reachBehind = Math.sqrt(Math.max(0.0004, REACH2 - (hipUp - RIG.ball * Math.sin(toeOff)) ** 2));
    const reachTravel = Math.min(reachAhead / lead, reachBehind / (1 - lead));
    // a real man's foot is down only as long as his leg can reach under him: a shorter stance, never a skate
    if (R && speed * duty * cycle > reachTravel) duty = Math.max(R.minDuty, reachTravel / (speed * cycle));
    const travel = Math.min(speed * duty * cycle, reachTravel);

    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      footInStride((phase + i * 0.5) % 1, duty, travel, lead, lift, toeOff, heelStrike);
      const f = ground[i];
      f.x = side * width + dirS * step.along;
      f.z = dirF * step.along - side * 0.035 * (1 - g); // at rest, one foot a little ahead
      f.y = RIG.ankle + step.up + slopeF * f.z + slopeS * f.x;
      f.pitch = step.pitch - Math.atan(slopeF);
    }

    // the pelvis rides the stride: a run sinks onto each planted leg and
    // floats between them, a walk vaults over the leg instead
    const midStance = phase - duty * 0.5;
    const beat = Math.cos(2 * TAU * midStance); // +1 over each planted foot, −1 between
    const sway = Math.cos(TAU * midStance); // +1 over foot 0, −1 over foot 1
    const idle = 1 - g;
    const breath = Math.sin(clock * 1.7);
    const shiftIdle = Math.sin(clock * 0.47) * (R ? 0.025 : 0.014) * idle; // weight wandering from foot to foot

    pose.drop = stance - g * beat * (R ? lerp(R.bob[0], R.bob[1], run) : lerp(0.016, -0.016, run)) - breath * 0.003 * idle;
    pose.pitch = (R ? R.lean * run + R.sprintLean * sprint * g : 0.1 * run + 0.09 * sprint * g) + 0.12 * crouch + 0.1 * load +
      clamp(slopeF, -0.4, 0.4) * 0.3 + leanF.x;
    pose.bank = leanS.x;
    pose.shift = -g * sway * lerp(0.02, 0.008, run) + shiftIdle;
    pose.hipYaw = g * dirF * (R ? lerp(R.hipYaw[0], R.hipYaw[1], run) : lerp(0.07, 0.14, run)) * Math.cos(TAU * phase); // the striding hip leads
    pose.hipRoll = -g * sway * 0.045 + shiftIdle * 1.2; // the swinging side hangs
    pose.chestPitch = (R ? R.chest : 0.05) * run + 0.3 * crouch + 0.2 * load + breath * 0.014 * idle;
    pose.chestYaw = -(R ? R.chestYaw : 1.6) * pose.hipYaw; // shoulders turn against the hips
    pose.chestRoll = -0.8 * pose.hipRoll + pose.bank * 0.3;
    // the head stays level over a leaning body and looks into a turn; at rest it wanders
    pose.headPitch = -0.7 * (pose.pitch + pose.chestPitch) + 0.1 * crouch;
    pose.headYaw = -0.8 * (pose.hipYaw + pose.chestYaw) + clamp(pl.turnRate * 0.05, -0.45, 0.45) +
      idle * (Math.sin(clock * 0.23) * 0.16 + Math.sin(clock * 0.71 + 2) * 0.06);
    if (R) {
      // Let the shoulders and ribcage lead a turn. Counter the pelvis' roll
      // with the eyes, settle on the conversation partner, and keep a soft
      // bend in the resting knee opposite the weighted hip.
      const turn = clamp(pl.turnRate * 0.03, -0.22, 0.22);
      pose.chestYaw += turn;
      pose.headPitch += idle * Math.sin(clock * 0.87) * 0.028;
      pose.headYaw *= pl.attend ? 0.15 : 1;
      pose.hipRoll += shiftIdle * 1.1;
      pose.chestRoll -= shiftIdle * 1.1;
      pose.drop += 0.018 * idle;
    }
    // the years bend his back; his head comes up to keep looking ahead
    const bent = m.look?.stoop ?? 0;
    pose.chestPitch += bent;
    pose.headPitch -= bent * 0.85;

    // arms swing against the legs, a touch early (the springs delay them),
    // and fold at the elbow as the pace rises
    const pump = Math.cos(TAU * (phase + 0.07)); // +1 as foot 0 reaches forward
    const reachArm = R ? g * (lerp(R.arm[0], R.arm[1], run) + R.sprintArm * sprint) : g * lerp(0.4, 0.85, run);
    const bend = (R ? lerp(R.bend[0], R.bend[1], run) + R.sprintBend * sprint : lerp(0.2, 1.3, run)) + 0.45 * crouch;
    pose.swing0 = reachArm * pump - 0.1 * run - 0.2 * crouch + breath * 0.02 * idle;
    pose.elbow0 = -Math.max(0.08, bend - 0.25 * g * pump);
    pose.spread0 = -(0.08 + 0.08 * run + 0.05 * crouch + breath * 0.008 * idle);
    // the stick arm carries more than it pumps: a shorter swing, a lower hand
    pose.swing1 = -0.55 * reachArm * pump - 0.2 * crouch - breath * 0.02 * idle;
    pose.elbow1 = -Math.max(0.08, 0.6 * bend + 0.15 + 0.3 * crouch + 0.15 * g * pump); // the elbow keeps the stick's tip off the ground
    pose.spread1 = 0.1 + 0.08 * run + 0.05 * crouch + breath * 0.008 * idle;
    // the stick keeps its own line as far as the wrist allows: carried at his
    // side pointing down ahead of him, coming up level as he runs. Its line
    // is the forearm's plus the wrist's, less the hold across the fist.
    const stickLine = lerp(-1.0, -1.5, run);
    pose.grip = clamp(stickLine - (pose.swing1 + pose.elbow1) + RIG.hold, WRIST.back, WRIST.snap);
    pose.twist = 0;

    if (R && (pl.peaceful || pl.unarmed) && !pl.implement) {
      // With both hands free, both elbows pump. Bring the forward hand
      // slightly inward across the ribs while keeping the other clear.
      pose.swing1 = -reachArm * pump - 0.1 * run - 0.2 * crouch - breath * 0.02 * idle;
      pose.elbow1 = -Math.max(0.08, bend + 0.25 * g * pump);
      pose.spread0 = -0.13 - 0.05 * run - 0.05 * crouch - 0.035 * g * pump;
      pose.spread1 = 0.13 + 0.05 * run + 0.05 * crouch - 0.035 * g * pump;
      pose.grip = 0;
    }

    // ---- wading: leaned into the water, the arms held out and up over it ----
    if (wWade > 0.001) {
      pose.chestPitch += 0.07 * wWade;
      pose.swing0 += (-0.35 - 0.6 * pose.swing0) * wWade; // the swing kept short: hands don't plough the water
      pose.swing1 += (-0.35 - 0.6 * pose.swing1) * wWade;
      pose.spread0 -= 0.38 * wWade;
      pose.spread1 += 0.38 * wWade;
      pose.elbow0 -= 0.55 * wWade;
      pose.elbow1 -= 0.35 * wWade;
    }

    // ---- the swing: wound up, landed, carried through ----
    if (wBlow > 0.001) {
      // the springs carry the arm a few hundredths late, so the pose lands at
      // 50% for the blow to arrive as player.js counts the hit, at 55%
      const strike = (blowT - 0.26) / 0.24;
      const [windup, impact, follow] = SWINGS[blowKind];
      if (strike <= 0) {
        mix(blow, windup, 1);
      } else if (strike < 1) {
        mix(blow, windup, 1);
        mix(blow, impact, strike * strike); // gathering pace into the blow
      } else {
        const through = (blowT - 0.5) / 0.5;
        mix(blow, impact, 1);
        mix(blow, follow, 1 - (1 - through) * (1 - through));
      }
      const dropWas = pose.drop;
      mix(pose, blow, wBlow);
      pose.drop = dropWas + blow.drop * wBlow; // he sinks into it from wherever he stood
      ground[0].z += 0.1 * wBlow * smooth(blowT, 0.2, 0.6); // the off foot steps into the blow
    }

    // ---- an art of his path: its own held moments, laid over whatever he was doing ----
    let spin = 0;
    const track = wArt > 0.001 ? ART_POSES[artName] : null;
    if (track) {
      sampleArt(track, artT, artPose);
      const dropWas = pose.drop;
      const pitchWas = pose.pitch;
      for (const k in artPose) if (k !== 'stride') pose[k] += (artPose[k] - pose[k]) * wArt;
      pose.drop = dropWas + (artPose.drop ?? 0) * wArt; // he sinks into it from wherever he stood
      pose.pitch = pitchWas + (artPose.pitch ?? 0) * wArt; // ...and leans into it
      if (artPose.stride) {
        ground[1].z += artPose.stride * wArt; // the weapon-side foot steps into it
        ground[0].z -= artPose.stride * 0.45 * wArt;
      }
      // a whirl: the whole man turns on the spot (a full turn is no turn, so it ends where it began)
      if (track.spin && atArt) spin = TAU * track.spin[2] * smooth(artT, track.spin[0], track.spin[1]);
    }

    // ---- field work: drawn back, struck, drawn back again ----
    if (wWork > 0.001) {
      // the pose is struck by 55% of each beat so that, a few hundredths late
      // through the springs, it lands as player.js counts the stroke at 60%;
      // held a moment in the earth, then drawn back for the next
      const [drawn, struck] = WORK[workKind];
      const strike = smooth(workBeat, 0.3, 0.55) * (1 - smooth(workBeat, 0.72, 1));
      mix(toil, drawn, 1);
      mix(toil, struck, strike);
      const dropWas = pose.drop;
      mix(pose, toil, wWork);
      pose.drop = dropWas + toil.drop * wWork; // he sinks into it from wherever he stood
    }

    // ---- a knock at a door: the free fist comes up, raps three times, comes down ----
    const knockT = pl.knocking ?? -1;
    wKnock = ease(wKnock, knockT >= 0 ? 1 : 0, knockT >= 0 ? 20 : 9, dt);
    if (wKnock > 0.001) {
      let rap = 0;
      for (const at of KNOCK_RAPS) rap = Math.max(rap, 1 - Math.abs(Math.max(knockT, 0) - at) / 0.085);
      mix(rapping, KNOCK_UP, 1);
      mix(rapping, KNOCK_RAP, rap);
      mix(pose, rapping, wKnock);
    }

    // ---- at the plough: leaned to the handles, more with the share in the earth ----
    if (wHaul > 0.001) {
      mix(pose, AT_PLOUGH, wHaul);
      const lean = (0.14 + 0.1 * wPlough + 0.45 * stoop) * wHaul; // he bends at the waist...
      pose.pitch += (0.04 + 0.05 * wPlough + 0.08 * stoop) * wHaul;
      pose.chestPitch += lean;
      pose.headPitch -= lean * 0.7; // eyes on the furrow ahead, not the ground
      pose.drop += (0.02 * wPlough + 0.06 * stoop) * wHaul; // ...and the knees give a little
    }

    // ---- sat by the fire: breathing slow, and now and then rubbing his hands ----
    const sit = pl.sit01;
    if (sit > 0.001) {
      mix(pose, SEAT.pose, sit);
      const rub = smooth(Math.sin(clock * 0.55), 0.6, 0.9); // a few seconds' rub, every eleven or so
      const scrub = Math.sin(clock * 11) * 0.07 * rub;
      pose.chestPitch += breath * 0.02 * sit;
      pose.headYaw += Math.sin(clock * 0.3) * 0.12 * sit; // gazing about the flames
      pose.swing0 += (scrub + breath * 0.02) * sit;
      pose.swing1 += (-scrub + breath * 0.02) * sit;
      pose.spread0 += 0.14 * rub * sit; // the hands come together to rub
      pose.spread1 -= 0.14 * rub * sit;
      for (let i = 0; i < 2; i++) {
        const f = SEAT.feet[i];
        const s0 = seat[i];
        s0.x = f.x;
        s0.z = f.z * LEG_SCALE;
        s0.y = RIG.ankle + slopeF * f.z + slopeS * f.x;
        s0.pitch = f.pitch - Math.atan(slopeF);
      }
      mixFeet(ground, seat, sit);
    }

    // ---- sat at a desk: listening, breathing, now and then a look about the room ----
    const desk = pl.desk01 ?? 0;
    if (desk > 0.001) {
      mix(pose, DESK.pose, desk);
      pose.chestPitch += breath * 0.015 * desk;
      pose.headYaw += Math.sin(clock * 0.21) * 0.1 * smooth(Math.sin(clock * 0.07), 0.3, 0.9) * desk;
      for (let i = 0; i < 2; i++) {
        const f = DESK.feet[i];
        const s0 = seat[i];
        s0.x = f.x;
        s0.z = R ? L1 + (i ? 0.025 : -0.04) : f.z;
        s0.y = RIG.ankle;
        s0.pitch = f.pitch;
      }
      mixFeet(ground, seat, desk);
    }

    // ---- in the saddle: sat astride, carried as the horse goes ----
    const ride = pl.ride01 ?? 0;
    if (ride > 0.001) {
      mix(pose, RIDE.pose, ride);
      const s = pl.riding;
      const sd = s?.body?.saddle;
      const pace = s ? clamp(Math.abs(s.speed) / CONFIG.travel.ride.gallop, 0, 1) : 0;
      if (sd) {
        const tip = (s.pitch ?? 0) + sd.pitch; // the saddle's own tip, nose down +
        pose.pitch += tip * ride; // his seat goes with it...
        pose.bank += sd.roll * ride;
        pose.chestPitch += (0.24 * pace - tip * 0.75) * ride; // ...his back stays upright over it, forward over the withers at speed
        pose.chestRoll -= sd.roll * 0.6 * ride;
        pose.headPitch -= tip * 0.25 * ride;
      }
      pose.chestPitch += breath * 0.012 * ride;
    }

    // ---- the leap ----
    let bodyFeet = 0; // how far the feet have left the ground's keeping
    for (let i = 0; i < 2; i++) mix(body[i], REACH.feet[i], 1);
    if (wAir > 0.001) {
      const rise = clamp(pl.vy / P.jumpSpeed, -1.2, 1); // 1 leaving the ground, 0 at the top, −1 coming down
      const launch = smooth(rise, 0.35, 0.95);
      const reachDown = smooth(-rise, 0, 0.8);
      mix(air.pose, AFLOAT.pose, 1);
      mixFeet(air.feet, AFLOAT.feet, 1);
      mix(air.pose, LAUNCH.pose, launch);
      mixFeet(air.feet, LAUNCH.feet, launch);
      mix(air.pose, REACH.pose, reachDown);
      mixFeet(air.feet, REACH.feet, reachDown);
      mix(pose, air.pose, wAir);
      mixFeet(body, air.feet, 1);
      bodyFeet = wAir;
    }

    // ---- the roll ----
    let turn = 0; // the somersault, laid straight onto the waist
    if (wRoll > 0.001) {
      if (pl.mode === 'roll') {
        // one whole turn, a little quicker through the middle; once the roll
        // is over he is upright again and only the tuck is left to fade
        const u = Math.min(pl.modeT / P.dodgeDuration, 1);
        turn = TAU * (0.5 * u + 0.5 * u * u * (3 - 2 * u));
      }
      mix(pose, TUCK.pose, wRoll);
      // the waist rides low, and a little higher as the shoulders go under
      pose.drop += ((R ? 0.49 : 0.26) - 0.1 * (1 - Math.cos(turn)) - pose.drop) * wRoll;
      mixFeet(body, TUCK.feet, wRoll / Math.max(wRoll + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - wRoll);
    }

    // ---- in the water: the body laid as player.js has it (tilt, lift) ----
    const float = pl.float01 ?? 0;
    if (float > 0.001) {
      pose.pitch += (pl.tilt - pose.pitch) * float;
      pose.drop += (-pl.lift - pose.drop) * float;
    }

    // ---- afloat: treading water, the breaststroke, the crawl, ducked under ----
    let swimRoll = 0; // the crawl rolls him from side to side about his own length
    let crawlW = 0; // how far the crawl's arms are laid on after the springs
    if (wSwim > 0.001) {
      const ph = pl.strokePhase;
      const st = pl.stroke01;
      const cr = pl.crawl01;
      // treading: the hands sculling out and in, the legs cycling, a look about
      mix(swimPose, TREAD, 1);
      const scull = Math.sin(TAU * ph);
      swimPose.spread0 += 0.32 * scull;
      swimPose.spread1 -= 0.32 * scull;
      swimPose.swing0 += 0.1 * Math.cos(TAU * ph);
      swimPose.swing1 += 0.1 * Math.cos(TAU * ph);
      swimPose.headYaw = Math.sin(clock * 0.3) * 0.25;
      for (let i = 0; i < 2; i++) {
        const side = i ? 1 : -1;
        const a = TAU * ph + i * Math.PI;
        const f = swimFeet[i];
        f.x = side * 0.07;
        f.y = -0.4 + 0.07 * Math.sin(a);
        f.z = 0.13 * Math.cos(a);
        f.pitch = 0.75 + 0.3 * Math.sin(a);
      }
      // swimming along: the breaststroke, or the crawl
      if (st > 0.001) {
        if (cr < 0.999) {
          breaststroke(ph);
          mix(swimPose, stroke, st * (1 - cr));
          mixFeet(swimFeet, strokeFeet, st * (1 - cr));
          // the shoulders come up out of the water as he breathes, and he lies out flatter in the glide
          const breast = st * (1 - cr) * wSwim;
          const breathe = smooth(ph, 0.2, 0.38) * (1 - smooth(ph, 0.45, 0.6));
          const glide = smooth(ph, 0.55, 0.7) * (1 - smooth(ph, 0.9, 1));
          pose.drop -= 0.06 * breathe * breast;
          pose.pitch += (0.14 * glide - 0.1 * breathe) * breast;
        }
        if (cr > 0.001) {
          crawlBody(ph);
          mix(swimPose, stroke, st * cr);
          mixFeet(swimFeet, strokeFeet, st * cr);
          swimRoll = 0.45 * Math.sin(TAU * ph) * st * cr * wSwim;
          crawlW = st * cr * wSwim;
        }
      }
      // ducked under: the head down in line with him, not lifted to breathe
      if (wUnder > 0.001) {
        swimPose.headPitch += (-0.15 - swimPose.headPitch) * wUnder;
        swimPose.headYaw *= 1 - wUnder;
      }
      mix(pose, swimPose, wSwim);
      pose.shift *= 1 - wSwim;
      mixFeet(body, swimFeet, wSwim / Math.max(wSwim + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - wSwim);
    }

    // ---- head first into the water, and on down under it ----
    if (wDive > 0.001) {
      mix(pose, DIVE.pose, wDive);
      mixFeet(body, DIVE.feet, wDive / Math.max(wDive + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - wDive);
    }

    // ---- climbing out onto a ledge: hands on it, a press, a knee up ----
    if (wHoist > 0.001) {
      const k = pl.hoist ? pl.hoist.t : 1;
      mix(pose, HOIST, wHoist);
      mixFeet(hoistFeet, HOIST_HANG, 1);
      mixFeet(hoistFeet, HOIST_KNEE, smooth(k, 0.4, 0.8));
      mixFeet(body, hoistFeet, wHoist / Math.max(wHoist + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - wHoist);
    }

    // ---- asleep ----
    if (lie > 0.001) {
      mix(pose, ABED.pose, lie);
      pose.swing0 += breath * 0.024 * lie;
      pose.swing1 += breath * 0.024 * lie;
      mixFeet(body, ABED.feet, lie / Math.max(lie + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - lie);
    }

    // ---- a rope between platforms ----
    // Tuck at the bottom of the arc, then reach the leading boot out
    // toward the next platform. Keep the feet in the body's own frame.
    wRope = ease(wRope, pl.ropeSwing ? 1 : 0, pl.ropeSwing ? 25 : 16, dt);
    if (wRope > 0.001) {
      if (pl.ropeSwing) ropeProgress = clamp(pl.ropeSwing.progress, 0, 1);
      const tuck = Math.sin(Math.PI * ropeProgress);
      const kick = smooth(ropeProgress, 0.23, 0.85);
      pose.drop = lerp(pose.drop, R ? 0 : -0.24, wRope);
      pose.pitch = lerp(pose.pitch, 0.035 - 0.115 * kick, wRope);
      pose.bank *= 1 - wRope;
      pose.chestPitch = lerp(pose.chestPitch, 0.09 * tuck, wRope);
      pose.headPitch = lerp(pose.headPitch, -0.23 + 0.39 * kick, wRope);
      pose.headYaw *= 1 - wRope;
      pose.grip *= 1 - wRope;
      for (let i = 0; i < 2; i++) {
        const f = hanging[i];
        f.x = i ? 0.01 : -0.01;
        f.y = -0.46 + (i ? 0.12 : 0.2) * tuck;
        f.z = lerp(i ? -0.17 : -0.06, i ? 0.05 : 0.2, kick);
        f.pitch = 0.7 * (1 - kick);
      }
      mixFeet(body, hanging, wRope / Math.max(wRope + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - wRope);
    }

    // Every off-ground target so far scales with leg length. Mounted,
    // the stirrups instead stay at the horse's fixed height.
    if (R && bodyFeet > 0) {
      for (const f of body) {
        f.x *= LEG_SCALE;
        f.y *= LEG_SCALE;
        f.z *= LEG_SCALE;
      }
    }
    // ---- in the saddle: the feet in the stirrups ----
    if (ride > 0.001) {
      mixFeet(body, RIDE.feet, ride / Math.max(ride + bodyFeet, 1e-3));
      bodyFeet = 1 - (1 - bodyFeet) * (1 - ride);
    }

    // reeling from a blow, on top of whatever he was doing
    pose.chestPitch += reelF.x;
    pose.chestRoll += reelS.x;
    pose.headPitch += reelF.x * 0.6;

    // ---- arms, chest and head arrive a beat late; a swing is crisp, work firm ----
    const stiff = lerp(40, 90, Math.max(wBlow, wWork * 0.5, wKnock, wArt));
    for (const k of SPRUNG) pose[k] = chase(sprung[k], pose[k], stiff, 0.75, dt);

    // ---- a stair's treads (the owner, 2026-12-12: "make it so you walk on the stairs and not in them") ----
    // what he walks is the stair's smooth slope (floors.js); its steps are drawn standing above it by up to a
    // rise. Each foot is set on the tread it is over — the higher of the treads under its heel and its toe, so
    // a toe never runs into a nose — with its sole flat, and the hips come up with the lower foot. Nothing of
    // where he IS changes: only where his feet are drawn. Off a stair (the village: stepAt null) it is all nought.
    {
      const yaw = m.group.rotation.y;
      const ys = Math.sin(yaw);
      const yc = Math.cos(yaw);
      const onStairs = pl.stepAt && !pl.airborne && pl.mode !== 'swim' && pl.mode !== 'roll' && lie < 0.5;
      for (let i = 0; i < 2; i++) {
        let up = 0;
        let flat = 0;
        if (onStairs) {
          const f = ground[i];
          const from = pl.pos.y + 0.25;
          let top = -Infinity;
          let base = null;
          for (const ahead of [0, TOE_REACH]) {
            const wx = pl.pos.x + sc * (f.x * yc + (f.z + ahead) * ys);
            const wz = pl.pos.z + sc * (-f.x * ys + (f.z + ahead) * yc);
            const t = pl.stepAt(wx, wz, from);
            const slope = pl.groundAt(wx, wz, from);
            if (ahead === 0) base = slope;
            if (t !== null) {
              top = Math.max(top, slope + t);
              flat = 1;
            }
          }
          if (flat) up = clamp((top - base) / sc, 0, 0.6);
        }
        treadUp[i] = ease(treadUp[i], up, 28, dt);
        treadFlat[i] = ease(treadFlat[i], flat, 10, dt);
      }
      pose.drop -= Math.min(treadUp[0], treadUp[1]);
    }

    // ---- lay the pose on the rig ----
    const standY = RIG.waist - pose.drop + bounce.x + rise.x;
    const leanX = pose.pitch * (1 - lie) - (Math.PI / 2) * lie; // lying back onto the pillow
    m.roller.position.set(pose.shift, lerp(standY, pl.restY + breath * 0.012, lie), 0);
    m.roller.rotation.set(leanX + turn, swimRoll, pose.bank);
    if (spin !== 0) m.group.rotation.y = pl.facing + spin; // (player.js set it to his facing just before this)
    m.hips.rotation.set(0, pose.hipYaw, pose.hipRoll);
    m.chest.rotation.set(pose.chestPitch, pose.chestYaw, pose.chestRoll);
    const balance = R && pl.mode === 'normal' && !pl.airborne && !pl.diving && !pl.ropeSwing
      ? clamp(-(pose.bank + pose.chestRoll + pose.hipRoll) * 0.53, -0.1, 0.1) : 0;
    m.head.rotation.set(pose.headPitch, pose.headYaw, balance);
    m.arms[0].upper.rotation.set(pose.swing0, 0, pose.spread0);
    m.arms[0].fore.rotation.x = pose.elbow0;
    m.arms[1].upper.rotation.set(pose.swing1, 0, pose.spread1);
    m.arms[1].fore.rotation.x = pose.elbow1;
    // the springs can carry the wrist a hair past its reach; the stick and
    // the hoe never go there (the sickle keeps its own line down the arm)
    const held = (m.weapon.visible && m.slot.visible && m.weapon.parent !== m.back) || m.tools.hoe.visible;
    m.grip.rotation.set(held ? clamp(pose.grip, WRIST.back, WRIST.snap) : pose.grip, pose.twist, 0);
    if (wGrasp > 0.001) graspShaft(wGrasp);
    if (wHaul > 0.001 && handles) reachHandles(wHaul);
    if (wRope > 0.001) graspRope(wRope);
    if (crawlW > 0.001) crawlArms(pl.strokePhase, crawlW);
    if (wHoist > 0.001 && ledge) plantHands(ledge, wHoist * (1 - smooth(pl.hoist ? pl.hoist.t : 1, 0.85, 1)));

    // feet: the ground's targets carried into the pelvis's frame, the body's
    // own targets already there — and the knees solved to reach the blend
    m.roller.updateMatrix();
    m.hips.updateMatrix();
    toPelvis.multiplyMatrices(m.roller.matrix, m.hips.matrix).invert();
    for (let i = 0; i < 2; i++) {
      const g0 = ground[i];
      const b0 = body[i];
      v3.set(g0.x, g0.y + treadUp[i], g0.z).applyMatrix4(toPelvis);
      solveLeg(
        m.legs[i],
        lerp(v3.x - (i ? RIG.hipX : -RIG.hipX), b0.x, bodyFeet),
        lerp(v3.y, b0.y, bodyFeet),
        lerp(v3.z, b0.z, bodyFeet),
        lerp(g0.pitch + Math.atan(slopeF) * treadFlat[i] - leanX, b0.pitch, bodyFeet)
      );
    }
  }

  return {
    update,
    // touchdown at this downward speed: the knees take it, the chest nods
    land(impact) {
      bounce.v -= impact * 0.75;
      reelF.v += impact * 0.2;
    },
    // shoved along (dx, dz) in the world: the body goes, the shoulders lag
    reel(dx, dz, facing, vel) {
      const sin = Math.sin(facing);
      const cos = Math.cos(facing);
      reelF.v -= (dx * sin + dz * cos) * 6;
      reelS.v += (dx * cos - dz * sin) * 6;
      lastVx = vel.x; // the shove itself is not his own push — keep it out of the lean
      lastVz = vel.y;
    },
    // stood up out of the water: his frame has come up `dy` onto the ground
    // in one step, so the waist is let follow it up over a moment
    settle(dy) {
      rise.x -= dy;
    },
    // stand him up fresh (respawn): no leftover lean, sink or half-blended layer
    reset() {
      wAir = wRoll = wBlow = wWork = wGrasp = wKnock = wHaul = wPlough = stoop = load = wArt = 0;
      wRope = wSwim = wDive = wHoist = wUnder = wWade = 0;
      blowT = 1;
      lastVx = lastVz = 0;
      for (const s of [bounce, leanF, leanS, reelF, reelS, rise]) s.x = s.v = 0;
      for (const k of SPRUNG) sprung[k].x = sprung[k].v = 0;
    },
  };
}
