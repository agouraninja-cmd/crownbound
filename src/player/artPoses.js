// How the body does each art of the Five Paths (v5; five since The Five Virtues): for every `anim` an art
// names (src/state/paths.js cast.anim), a short track of held moments that
// playerAnim.js blends through as the cast goes by.
//
// A track is { keys: [[t, pose], …], spin? }: t is 0..1 through the cast's time
// and pose uses the animator's own channels (see the notes over the swings in
// playerAnim.js):
//   swingN   the shoulder fore-and-aft: 0 hanging, −1.57 level ahead, −3.1 straight up
//   spreadN  the arm lifted out from the side: side 0 NEGATIVE, side 1 POSITIVE
//            (with the arm level ahead, the other sign carries it across the body)
//   elbowN   bends the same way as the swing (negative folds the forearm up)
//   grip     the weapon wrist (0 straight … 0.6 snapped through) · twist: the forearm rolled
//   chestYaw positive turns the chest toward the weapon side · chestPitch positive bows him
//   headPitch negative looks up · drop sinks the waist (the knees fold to it)
//   pitch    leans the whole body forward · stride steps the weapon-side foot ahead
// Side 1 is the weapon hand, side 0 the off hand. EVERY key of one track names
// the same channels: a channel a track never names is left to whatever the body
// was already doing (the off hand's swing in a lunge, the legs in the air).
// spin: [from, to, turns] — he turns that many times on the spot between those two moments.

const BOTH_DOWN = { swing0: 0.1, spread0: -0.12, elbow0: -0.3 };
// the bench's work: the tapping hand raised, and brought down
const CRAFT_UP = { drop: 0.05, chestPitch: 0.26, headPitch: 0.3, swing0: -0.75, spread0: 0.12, elbow0: -0.75, swing1: -1.05, spread1: -0.05, elbow1: -1.55, grip: -0.25, twist: 0 };
const CRAFT_DOWN = { drop: 0.06, chestPitch: 0.32, headPitch: 0.32, swing0: -0.75, spread0: 0.12, elbow0: -0.75, swing1: -0.78, spread1: -0.05, elbow1: -0.7, grip: 0.4, twist: 0 };
// knelt, and still
const KNELT = { drop: 0.44, pitch: 0.12, chestPitch: 0.22, headPitch: 0.42, swing0: -0.62, spread0: 0.14, elbow0: -0.95, swing1: -0.62, spread1: -0.14, elbow1: -0.95, grip: 0, twist: 0 };

export const ART_POSES = {
  // ───── the swordsman ─────
  // the Lunge: coiled low with the fist by the hip, then the whole body thrown down the line
  thrust: {
    keys: [
      [0, { drop: 0.12, pitch: 0.04, hipYaw: 0.2, chestPitch: 0.1, chestYaw: 0.6, headPitch: -0.05, headYaw: -0.5, swing0: -1.1, spread0: -0.15, elbow0: -0.5, swing1: 0.55, spread1: 0.18, elbow1: -1.35, grip: -0.2, twist: 0, stride: 0 }],
      [0.3, { drop: 0.2, pitch: 0.34, hipYaw: -0.2, chestPitch: 0.22, chestYaw: -0.5, headPitch: -0.36, headYaw: 0.4, swing0: 0.7, spread0: -0.3, elbow0: -0.25, swing1: -1.05, spread1: -0.02, elbow1: -0.1, grip: 0.6, twist: 0, stride: 0.34 }],
      [0.7, { drop: 0.2, pitch: 0.3, hipYaw: -0.2, chestPitch: 0.2, chestYaw: -0.5, headPitch: -0.32, headYaw: 0.4, swing0: 0.7, spread0: -0.3, elbow0: -0.25, swing1: -1.05, spread1: -0.02, elbow1: -0.1, grip: 0.6, twist: 0, stride: 0.34 }],
      [1, { drop: 0.06, pitch: 0.05, hipYaw: 0, chestPitch: 0.06, chestYaw: -0.1, headPitch: -0.05, headYaw: 0.1, swing0: 0.1, spread0: -0.15, elbow0: -0.3, swing1: -0.5, spread1: 0.1, elbow1: -0.6, grip: 0.3, twist: 0, stride: 0.1 }],
    ],
  },
  // the Whirlwind: the blade held out level and the whole man turned under it, twice
  spin: {
    spin: [0.1, 0.86, 2],
    keys: [
      [0, { drop: 0.1, chestPitch: 0.08, chestYaw: 0.5, headPitch: 0, headYaw: -0.3, swing0: -0.4, spread0: -0.45, elbow0: -1.3, swing1: -1.4, spread1: 0.6, elbow1: -0.9, grip: 0.2, twist: -1.4 }],
      [0.14, { drop: 0.12, chestPitch: 0.1, chestYaw: 0.25, headPitch: 0, headYaw: 0, swing0: -0.5, spread0: -0.55, elbow0: -1.2, swing1: -1.45, spread1: 1.35, elbow1: -0.15, grip: 0.55, twist: -1.4 }],
      [0.86, { drop: 0.12, chestPitch: 0.1, chestYaw: 0.25, headPitch: 0, headYaw: 0, swing0: -0.5, spread0: -0.55, elbow0: -1.2, swing1: -1.45, spread1: 1.35, elbow1: -0.15, grip: 0.55, twist: -1.4 }],
      [1, { drop: 0.06, chestPitch: 0.1, chestYaw: -0.3, headPitch: 0, headYaw: 0.2, swing0: -0.2, spread0: -0.3, elbow0: -0.8, swing1: -1.2, spread1: 0.2, elbow1: -0.5, grip: 0.5, twist: -1.2 }],
    ],
  },
  // the Rising Cut: crouched over the blade, then the arm thrown up past his ear, back arched
  rise: {
    keys: [
      [0, { drop: 0.24, pitch: 0.1, chestPitch: 0.34, chestYaw: -0.55, headPitch: -0.2, headYaw: 0.3, swing0: -0.3, spread0: -0.3, elbow0: -0.9, swing1: 0.25, spread1: -0.45, elbow1: -0.7, grip: -0.2, twist: -1.2 }],
      [0.3, { drop: -0.03, pitch: -0.08, chestPitch: -0.28, chestYaw: 0.4, headPitch: -0.4, headYaw: -0.2, swing0: 0.6, spread0: -0.45, elbow0: -0.3, swing1: -2.75, spread1: 0.2, elbow1: -0.12, grip: 0.5, twist: 0 }],
      [1, { drop: 0, pitch: -0.06, chestPitch: -0.2, chestYaw: 0.3, headPitch: -0.3, headYaw: -0.1, swing0: 0.5, spread0: -0.4, elbow0: -0.3, swing1: -2.6, spread1: 0.25, elbow1: -0.25, grip: 0.45, twist: 0 }],
    ],
  },
  // the Falling Cut: both fists on the hilt over his head, brought down with all of him behind it
  fall: {
    keys: [
      [0, { drop: 0, pitch: 0.1, chestPitch: -0.22, chestYaw: 0, headPitch: 0.15, headYaw: 0, swing0: -2.75, spread0: 0.28, elbow0: -1.0, swing1: -2.9, spread1: 0.12, elbow1: -1.2, grip: 0.4, twist: 0 }],
      [0.45, { drop: 0.22, pitch: 0.3, chestPitch: 0.55, chestYaw: -0.1, headPitch: -0.3, headYaw: 0, swing0: -0.95, spread0: 0.32, elbow0: -0.3, swing1: -0.95, spread1: -0.1, elbow1: -0.2, grip: 0.6, twist: 0 }],
      [1, { drop: 0.26, pitch: 0.32, chestPitch: 0.6, chestYaw: -0.1, headPitch: -0.3, headYaw: 0, swing0: -0.9, spread0: 0.32, elbow0: -0.3, swing1: -0.9, spread1: -0.1, elbow1: -0.2, grip: 0.6, twist: 0 }],
    ],
  },
  // Wind's Edge: a great level cut from wide on the weapon side, snapped through and let go
  wave: {
    keys: [
      [0, { drop: 0.06, hipYaw: 0.3, chestPitch: 0.04, chestYaw: 0.9, headPitch: 0, headYaw: -0.7, swing0: -0.7, spread0: -0.3, elbow0: -0.8, swing1: -1.4, spread1: 1.55, elbow1: -1.0, grip: -0.3, twist: 1.4 }],
      [0.4, { drop: 0.1, hipYaw: -0.2, chestPitch: 0.18, chestYaw: -0.35, headPitch: -0.08, headYaw: 0.25, swing0: 0.4, spread0: -0.3, elbow0: -0.7, swing1: -1.45, spread1: 0.05, elbow1: -0.15, grip: 0.6, twist: 1.4 }],
      [0.7, { drop: 0.1, hipYaw: -0.3, chestPitch: 0.24, chestYaw: -0.85, headPitch: -0.1, headYaw: 0.6, swing0: 0.55, spread0: -0.3, elbow0: -0.8, swing1: -1.3, spread1: -0.9, elbow1: -0.6, grip: 0.6, twist: 1.3 }],
      [1, { drop: 0.05, hipYaw: -0.1, chestPitch: 0.12, chestYaw: -0.4, headPitch: -0.05, headYaw: 0.3, swing0: 0.3, spread0: -0.25, elbow0: -0.6, swing1: -1.0, spread1: -0.4, elbow1: -0.6, grip: 0.5, twist: 0.8 }],
    ],
  },
  // the Flash Step: sunk low over the hilt — and then already past, the arm flung out behind the cut
  flash: {
    keys: [
      [0, { drop: 0.26, pitch: 0.3, hipYaw: -0.2, chestPitch: 0.3, chestYaw: -0.6, headPitch: -0.4, headYaw: 0.5, swing0: 0.15, spread0: 0.3, elbow0: -1.1, swing1: 0.3, spread1: -0.5, elbow1: -1.2, grip: -0.2, twist: -1.3, stride: 0.1 }],
      [0.42, { drop: 0.2, pitch: 0.36, hipYaw: 0.25, chestPitch: 0.2, chestYaw: 0.75, headPitch: -0.3, headYaw: -0.5, swing0: 0.5, spread0: -0.5, elbow0: -0.4, swing1: -1.4, spread1: 1.45, elbow1: -0.15, grip: 0.6, twist: -1.4, stride: 0.36 }],
      [0.8, { drop: 0.2, pitch: 0.3, hipYaw: 0.25, chestPitch: 0.2, chestYaw: 0.75, headPitch: -0.3, headYaw: -0.5, swing0: 0.5, spread0: -0.5, elbow0: -0.4, swing1: -1.4, spread1: 1.45, elbow1: -0.15, grip: 0.6, twist: -1.4, stride: 0.36 }],
      [1, { drop: 0.08, pitch: 0.08, hipYaw: 0.1, chestPitch: 0.1, chestYaw: 0.3, headPitch: -0.1, headYaw: -0.2, swing0: 0.2, spread0: -0.3, elbow0: -0.4, swing1: -0.8, spread1: 0.6, elbow1: -0.4, grip: 0.4, twist: -0.8, stride: 0.15 }],
    ],
  },
  // the Storm of Blades: six cuts thrown across and back, then one hauled up and let fall
  flurry: {
    keys: [
      [0, flurryKey(1, 0.4)],
      [0.096, flurryKey(-1, 1)],
      [0.21, flurryKey(1, 1)],
      [0.32, flurryKey(-1, 1)],
      [0.43, flurryKey(1, 1)],
      [0.54, flurryKey(-1, 1)],
      [0.66, flurryKey(1, 1)],
      [0.74, { drop: 0.04, hipYaw: 0.18, chestPitch: -0.16, chestYaw: 0.5, headPitch: 0.05, headYaw: -0.4, swing0: -0.55, spread0: -0.2, elbow0: -0.7, swing1: -2.9, spread1: 0.25, elbow1: -1.9, grip: 0.45, twist: 0 }],
      [0.82, { drop: 0.1, hipYaw: -0.12, chestPitch: 0.36, chestYaw: -0.3, headPitch: -0.14, headYaw: 0.2, swing0: 0.3, spread0: -0.2, elbow0: -0.7, swing1: -1.0, spread1: 0.05, elbow1: -0.22, grip: 0.6, twist: 0 }],
      [1, { drop: 0.1, hipYaw: -0.2, chestPitch: 0.4, chestYaw: -0.5, headPitch: -0.18, headYaw: 0.3, swing0: 0.4, spread0: -0.22, elbow0: -0.8, swing1: -0.4, spread1: -0.3, elbow1: -0.4, grip: 0.6, twist: 0 }],
    ],
  },

  // ───── the casters ─────
  // a Spark: the weapon hand flicked out from the shoulder, the off hand raised palm up before him
  flick: {
    keys: [
      [0, { chestPitch: 0, chestYaw: 0.3, headPitch: 0, headYaw: -0.2, swing0: -0.35, spread0: 0.12, elbow0: -1.45, swing1: -1.35, spread1: 0.3, elbow1: -1.7, grip: -0.3, twist: 0 }],
      [0.44, { chestPitch: 0.1, chestYaw: -0.25, headPitch: -0.04, headYaw: 0.15, swing0: -0.35, spread0: 0.12, elbow0: -1.45, swing1: -1.3, spread1: 0.02, elbow1: -0.3, grip: 0.55, twist: 0 }],
      [1, { chestPitch: 0.05, chestYaw: -0.1, headPitch: 0, headYaw: 0.05, swing0: -0.3, spread0: 0.1, elbow0: -1.3, swing1: -0.9, spread1: 0.1, elbow1: -0.6, grip: 0.3, twist: 0 }],
    ],
  },
  // a spell cast through the wand or staff: drawn up and back, then thrust at the mark
  cast: {
    keys: [
      [0, { drop: 0.02, chestPitch: -0.1, chestYaw: 0.5, headPitch: 0, headYaw: -0.4, swing0: -0.4, spread0: 0.14, elbow0: -1.5, swing1: -2.1, spread1: 0.4, elbow1: -1.5, grip: -0.3, twist: 0 }],
      [0.46, { drop: 0.08, chestPitch: 0.18, chestYaw: -0.4, headPitch: -0.08, headYaw: 0.3, swing0: -0.4, spread0: 0.14, elbow0: -1.5, swing1: -1.4, spread1: -0.02, elbow1: -0.1, grip: 0.55, twist: 0 }],
      [0.8, { drop: 0.08, chestPitch: 0.16, chestYaw: -0.4, headPitch: -0.08, headYaw: 0.3, swing0: -0.4, spread0: 0.14, elbow0: -1.5, swing1: -1.4, spread1: -0.02, elbow1: -0.1, grip: 0.55, twist: 0 }],
      [1, { drop: 0.03, chestPitch: 0.06, chestYaw: -0.1, headPitch: 0, headYaw: 0.1, swing0: -0.3, spread0: 0.1, elbow0: -1.2, swing1: -0.9, spread1: 0.1, elbow1: -0.6, grip: 0.3, twist: 0 }],
    ],
  },
  // power thrown from the bare palm: the off hand drawn to the shoulder and shot out flat
  palm: {
    keys: [
      [0, { drop: 0.04, chestPitch: 0, chestYaw: -0.5, headPitch: 0, headYaw: 0.4, swing0: -0.95, spread0: 0.1, elbow0: -2.1 }],
      [0.42, { drop: 0.08, chestPitch: 0.14, chestYaw: 0.42, headPitch: -0.06, headYaw: -0.3, swing0: -1.5, spread0: 0.16, elbow0: -0.05 }],
      [0.75, { drop: 0.08, chestPitch: 0.12, chestYaw: 0.42, headPitch: -0.06, headYaw: -0.3, swing0: -1.5, spread0: 0.16, elbow0: -0.05 }],
      [1, { drop: 0.02, chestPitch: 0.04, chestYaw: 0.1, headPitch: 0, headYaw: -0.1, swing0: -0.7, spread0: 0, elbow0: -0.8 }],
    ],
  },
  // the Force Push: both palms drawn in to the chest and driven out from the belly
  shove: {
    keys: [
      [0, { drop: 0.1, pitch: -0.04, chestPitch: -0.12, chestYaw: 0, headPitch: 0, swing0: -1.0, spread0: 0, elbow0: -2.1, swing1: -1.0, spread1: 0, elbow1: -2.1, grip: 0, twist: 0, stride: 0 }],
      [0.38, { drop: 0.16, pitch: 0.16, chestPitch: 0.3, chestYaw: 0, headPitch: -0.22, swing0: -1.5, spread0: 0.2, elbow0: -0.05, swing1: -1.5, spread1: -0.2, elbow1: -0.05, grip: 0, twist: 0, stride: 0.26 }],
      [0.75, { drop: 0.16, pitch: 0.14, chestPitch: 0.28, chestYaw: 0, headPitch: -0.2, swing0: -1.5, spread0: 0.2, elbow0: -0.05, swing1: -1.5, spread1: -0.2, elbow1: -0.05, grip: 0, twist: 0, stride: 0.26 }],
      [1, { drop: 0.04, pitch: 0.02, chestPitch: 0.06, chestYaw: 0, headPitch: 0, swing0: -0.6, spread0: 0, elbow0: -0.8, swing1: -0.6, spread1: 0, elbow1: -0.8, grip: 0, twist: 0, stride: 0.1 }],
    ],
  },
  // Burning Hands: thumbs together, fingers spread, held out before him while it burns
  fan: {
    keys: [
      [0, { drop: 0.04, chestPitch: 0, headPitch: 0, swing0: -0.9, spread0: 0.1, elbow0: -1.6, swing1: -0.9, spread1: -0.1, elbow1: -1.6, grip: 0, twist: 0 }],
      [0.08, { drop: 0.1, chestPitch: 0.14, headPitch: -0.1, swing0: -1.45, spread0: 0.32, elbow0: -0.25, swing1: -1.45, spread1: -0.32, elbow1: -0.25, grip: 0, twist: 0 }],
      [0.95, { drop: 0.1, chestPitch: 0.14, headPitch: -0.1, swing0: -1.45, spread0: 0.32, elbow0: -0.25, swing1: -1.45, spread1: -0.32, elbow1: -0.25, grip: 0, twist: 0 }],
      [1, { drop: 0.04, chestPitch: 0.04, headPitch: 0, swing0: -0.8, spread0: 0.1, elbow0: -0.8, swing1: -0.8, spread1: -0.1, elbow1: -0.8, grip: 0, twist: 0 }],
    ],
  },
  // a Shout, a Tempest: gathered in over crossed arms, then flung wide, chest out, head back
  roar: {
    keys: [
      [0, { drop: 0.14, chestPitch: 0.28, headPitch: 0.15, swing0: -1.2, spread0: 0.6, elbow0: -1.5, swing1: -1.2, spread1: -0.6, elbow1: -1.5, grip: 0, twist: 0 }],
      [0.2, { drop: 0.16, chestPitch: 0.3, headPitch: 0.15, swing0: -1.2, spread0: 0.6, elbow0: -1.5, swing1: -1.2, spread1: -0.6, elbow1: -1.5, grip: 0, twist: 0 }],
      [0.36, { drop: 0, chestPitch: -0.32, headPitch: -0.42, swing0: -0.6, spread0: -1.3, elbow0: -0.2, swing1: -0.6, spread1: 1.3, elbow1: -0.2, grip: 0, twist: 0 }],
      [0.9, { drop: 0, chestPitch: -0.3, headPitch: -0.4, swing0: -0.6, spread0: -1.3, elbow0: -0.2, swing1: -0.6, spread1: 1.3, elbow1: -0.2, grip: 0, twist: 0 }],
      [1, { drop: 0.02, chestPitch: -0.05, headPitch: -0.1, swing0: -0.2, spread0: -0.4, elbow0: -0.3, swing1: -0.2, spread1: 0.4, elbow1: -0.3, grip: 0, twist: 0 }],
    ],
  },
  // a Ward, a Starfall: the spellcaster raised over his head, the off hand lifted beside it
  // the dragic's mind arts: two fingers to his temple, his head bowed to listen
  temple: {
    keys: [
      [0, { drop: 0.02, chestPitch: 0.04, chestYaw: 0, headPitch: 0.05, headYaw: 0, swing0: -0.9, spread0: -0.1, elbow0: -1.6 }],
      [0.35, { drop: 0.04, chestPitch: 0.1, chestYaw: 0.1, headPitch: 0.22, headYaw: 0.08, swing0: -1.75, spread0: -0.34, elbow0: -2.35 }],
      [0.8, { drop: 0.04, chestPitch: 0.1, chestYaw: 0.1, headPitch: 0.22, headYaw: 0.08, swing0: -1.75, spread0: -0.34, elbow0: -2.35 }],
      [1, { drop: 0.02, chestPitch: 0.04, chestYaw: 0, headPitch: 0.05, headYaw: 0, swing0: -0.6, spread0: -0.1, elbow0: -0.8 }],
    ],
  },
  raise: {
    keys: [
      [0, { drop: 0.04, chestPitch: 0.08, headPitch: 0.05, swing0: -0.8, spread0: -0.2, elbow0: -1.2, swing1: -1.0, spread1: 0.2, elbow1: -1.4, grip: 0.1, twist: 0 }],
      [0.42, { drop: -0.02, chestPitch: -0.18, headPitch: -0.38, swing0: -2.5, spread0: -0.4, elbow0: -0.45, swing1: -2.9, spread1: 0.25, elbow1: -0.15, grip: 0.3, twist: 0 }],
      [0.85, { drop: -0.02, chestPitch: -0.18, headPitch: -0.38, swing0: -2.5, spread0: -0.4, elbow0: -0.45, swing1: -2.9, spread1: 0.25, elbow1: -0.15, grip: 0.3, twist: 0 }],
      [1, { drop: 0, chestPitch: 0, headPitch: -0.1, swing0: -1.0, spread0: -0.2, elbow0: -0.8, swing1: -1.4, spread1: 0.2, elbow1: -0.7, grip: 0.2, twist: 0 }],
    ],
  },

  // ───── the artificer ─────
  // the crossbow: brought up to the shoulder in both hands, held on the mark, loosed
  aim: {
    keys: [
      [0, { drop: 0.03, chestPitch: 0.04, chestYaw: 0.1, headPitch: 0, headYaw: -0.05, swing0: -0.8, spread0: 0.3, elbow0: -1.0, swing1: -0.9, spread1: 0, elbow1: -0.9, grip: 0, twist: 0 }],
      [0.3, { drop: 0.06, chestPitch: 0.06, chestYaw: 0.22, headPitch: 0.04, headYaw: -0.18, swing0: -1.35, spread0: 0.5, elbow0: -0.5, swing1: -1.52, spread1: -0.08, elbow1: -0.12, grip: 0, twist: 0 }],
      [0.86, { drop: 0.06, chestPitch: 0.02, chestYaw: 0.22, headPitch: 0.04, headYaw: -0.18, swing0: -1.35, spread0: 0.5, elbow0: -0.5, swing1: -1.56, spread1: -0.08, elbow1: -0.12, grip: 0, twist: 0 }],
      [1, { drop: 0.03, chestPitch: 0.02, chestYaw: 0.1, headPitch: 0, headYaw: -0.05, swing0: -0.9, spread0: 0.3, elbow0: -0.9, swing1: -1.0, spread1: 0, elbow1: -0.8, grip: 0, twist: 0 }],
    ],
  },
  // caltrops: a handful swung back and strewn out underarm with the off hand
  scatter: {
    keys: [
      [0, { drop: 0.08, chestPitch: 0.1, chestYaw: -0.4, headPitch: -0.05, swing0: 0.7, spread0: -0.25, elbow0: -0.35 }],
      [0.46, { drop: 0.12, chestPitch: 0.2, chestYaw: 0.45, headPitch: -0.1, swing0: -1.25, spread0: -0.45, elbow0: -0.15 }],
      [0.8, { drop: 0.1, chestPitch: 0.16, chestYaw: 0.5, headPitch: -0.08, swing0: -1.35, spread0: -0.7, elbow0: -0.2 }],
      [1, { drop: 0.03, chestPitch: 0.05, chestYaw: 0.1, headPitch: 0, swing0: -0.4, spread0: -0.2, elbow0: -0.4 }],
    ],
  },
  // a fire pot: cocked back behind the ear in the off hand and lobbed high
  lob: {
    keys: [
      [0, { drop: 0.04, chestPitch: -0.16, chestYaw: -0.55, headPitch: -0.15, headYaw: 0.4, swing0: -2.6, spread0: -0.1, elbow0: -1.7 }],
      [0.48, { drop: 0.08, chestPitch: 0.24, chestYaw: 0.45, headPitch: -0.25, headYaw: -0.3, swing0: -1.6, spread0: 0.05, elbow0: -0.1 }],
      [0.8, { drop: 0.08, chestPitch: 0.3, chestYaw: 0.5, headPitch: -0.2, headYaw: -0.3, swing0: -0.5, spread0: 0.15, elbow0: -0.2 }],
      [1, { drop: 0.02, chestPitch: 0.06, chestYaw: 0.1, headPitch: 0, headYaw: 0, swing0: -0.1, spread0: -0.1, elbow0: -0.3 }],
    ],
  },
  // a snare, a springald: down on his haunches, both hands at the ground, setting it true
  set: {
    keys: [
      [0, { drop: 0.1, pitch: 0.1, chestPitch: 0.2, headPitch: -0.1, swing0: -0.6, spread0: 0.1, elbow0: -0.6, swing1: -0.6, spread1: -0.1, elbow1: -0.6, grip: 0, twist: 0 }],
      [0.28, { drop: 0.34, pitch: 0.3, chestPitch: 0.55, headPitch: -0.3, swing0: -0.95, spread0: 0.15, elbow0: -0.25, swing1: -0.95, spread1: -0.15, elbow1: -0.25, grip: 0, twist: 0 }],
      [0.5, { drop: 0.36, pitch: 0.3, chestPitch: 0.6, headPitch: -0.3, swing0: -0.85, spread0: 0.25, elbow0: -0.45, swing1: -1.0, spread1: -0.05, elbow1: -0.2, grip: 0, twist: 0 }],
      [0.76, { drop: 0.34, pitch: 0.3, chestPitch: 0.55, headPitch: -0.3, swing0: -0.95, spread0: 0.15, elbow0: -0.25, swing1: -0.95, spread1: -0.15, elbow1: -0.25, grip: 0, twist: 0 }],
      [1, { drop: 0.06, pitch: 0.04, chestPitch: 0.1, headPitch: 0, swing0: -0.3, spread0: 0, elbow0: -0.4, swing1: -0.3, spread1: 0, elbow1: -0.4, grip: 0, twist: 0 }],
    ],
  },

  // ───── not arts, but done with the same body ─────
  // at the workbench: stood to it, the work held down with one hand and tapped true with the other, four times
  craft: {
    keys: [
      [0, { drop: 0.02, chestPitch: 0.1, headPitch: 0.1, swing0: -0.5, spread0: 0.05, elbow0: -0.9, swing1: -0.5, spread1: -0.05, elbow1: -0.9, grip: 0, twist: 0 }],
      [0.1, { drop: 0.05, chestPitch: 0.3, headPitch: 0.3, swing0: -0.75, spread0: 0.12, elbow0: -0.75, swing1: -1.0, spread1: -0.05, elbow1: -1.5, grip: -0.2, twist: 0 }],
      [0.17, CRAFT_DOWN],
      [0.3, CRAFT_UP],
      [0.36, CRAFT_DOWN],
      [0.49, CRAFT_UP],
      [0.55, CRAFT_DOWN],
      [0.68, CRAFT_UP],
      [0.74, CRAFT_DOWN],
      [0.9, { drop: 0.05, chestPitch: 0.26, headPitch: 0.3, swing0: -0.75, spread0: 0.12, elbow0: -0.75, swing1: -0.7, spread1: -0.1, elbow1: -0.8, grip: 0, twist: 0 }],
      [1, { drop: 0.02, chestPitch: 0.08, headPitch: 0.05, swing0: -0.3, spread0: 0, elbow0: -0.5, swing1: -0.3, spread1: 0, elbow1: -0.5, grip: 0, twist: 0 }],
    ],
  },
  // before the man who crowns him: down on his haunches, head bowed, hands on his knees — and up again a king
  kneel: {
    keys: [
      [0, { drop: 0.04, pitch: 0.02, chestPitch: 0.05, headPitch: 0.05, swing0: 0.05, spread0: -0.1, elbow0: -0.3, swing1: 0.05, spread1: 0.1, elbow1: -0.3, grip: 0, twist: 0 }],
      [0.1, KNELT],
      [0.72, KNELT],
      [0.8, { drop: 0.4, pitch: 0.1, chestPitch: 0.1, headPitch: -0.25, swing0: -0.5, spread0: 0.12, elbow0: -1.0, swing1: -0.5, spread1: -0.12, elbow1: -1.0, grip: 0, twist: 0 }],
      [0.93, { drop: 0.04, pitch: 0, chestPitch: -0.06, headPitch: -0.2, swing0: 0.1, spread0: -0.18, elbow0: -0.2, swing1: 0.1, spread1: 0.18, elbow1: -0.2, grip: 0, twist: 0 }],
      [1, { drop: 0, pitch: 0, chestPitch: -0.04, headPitch: -0.1, swing0: 0.1, spread0: -0.14, elbow0: -0.25, swing1: 0.1, spread1: 0.14, elbow1: -0.25, grip: 0, twist: 0 }],
    ],
  },
};

// one cut of the flurry: side +1 the blade out wide on the weapon side, −1 wrapped across the body
function flurryKey(side, k) {
  return side > 0
    ? { drop: 0.08, hipYaw: 0.15 * k, chestPitch: 0.12, chestYaw: 0.6 * k, headPitch: -0.05, headYaw: -0.3 * k, swing0: -0.5, spread0: -0.35, elbow0: -0.9, swing1: -1.42, spread1: 1.25 * k, elbow1: -0.3, grip: 0.55, twist: -1.4 }
    : { drop: 0.08, hipYaw: -0.15 * k, chestPitch: 0.16, chestYaw: -0.6 * k, headPitch: -0.05, headYaw: 0.3 * k, swing0: 0.3, spread0: -0.3, elbow0: -0.8, swing1: -1.4, spread1: -0.8 * k, elbow1: -0.5, grip: 0.55, twist: 1.3 };
}

// (kept for a track that wants the off hand simply out of the way)
export const OFF_HAND_DOWN = BOTH_DOWN;

const ease = (k) => k * k * (3 - 2 * k);

// the pose at moment t (0..1) of a track, written into `out`
export function sampleArt(track, t, out) {
  const keys = track.keys;
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [t0, a] = keys[i];
  const [t1, b] = keys[i + 1];
  const k = ease(Math.min(1, Math.max(0, (t - t0) / Math.max(t1 - t0, 1e-5))));
  for (const key in out) delete out[key];
  for (const key in a) out[key] = a[key] + ((b[key] ?? a[key]) - a[key]) * k;
  return out;
}
