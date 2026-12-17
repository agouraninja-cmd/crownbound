// Realistic character. Distances are in rig space, before height and age scaling.
import { a as BufferAttribute } from "./three-CJIW60EQ.js";

export const gait = {
  rate: (speed) => Math.min(4.45, 1.81 + 0.335 * speed),
  runFrom: 1.85,
  runAt: 2.8,
  duty: [0.60, 0.303],
  sprintDuty: 0.066,
  minDuty: 0.16,
  lead: [0.365, 0.294],
  sink: [0.009, 0.024],
  sprintSink: 0.014,
  bob: [0.022, -0.022],
  lift: [0.051, 0.17],
  sprintLift: 0.085,
  toeOff: [0.48, 0.69],
  heelStrike: [0.24, 0.07],
  width: [0.091, 0.061],
  lean: 0.075,
  sprintLean: 0.072,
  chest: 0.042,
  hipYaw: [0.075, 0.115],
  chestYaw: 1.72,
  arm: [0.265, 0.525],
  sprintArm: 0.12,
  bend: [0.18, 1.08],
  sprintBend: 0.21,
  landingPace: 0.62,
};
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(x, a, b) {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
}

export function travelPose(p, state, move, jog, sprint, phase, swing, bend, breath, time) {
  const free = (state.peaceful || state.unarmed) && !state.implement;
  const crouch = state.crouch01 || 0,
    quiet = 1 - move;
  const mid = 0.066 + 0.22 * jog + 0.044 * sprint - 0.16 * crouch;
  const wave = swing * phase + breath * 0.013 * quiet;
  const elbow = 0.17 * move * phase;
  // A bent elbow brings the cuff closer to the ribs and keeps the hand
  // alongside the tunic for more of the swing.
  const tucked = Math.max(jog, crouch);
  const width = 0.23 + 0.17 * tucked;
  const clear = (upper, fore) =>
    0.128 + 0.052 * tucked + 0.078 * Math.exp(-(((upper + 0.56 * fore + 0.02) / width) ** 2));
  p.swing0 = mid + wave;
  p.elbow0 = -Math.max(0.1, bend - elbow);
  p.spread0 = -clear(p.swing0, p.elbow0);
  if (free) {
    p.swing1 = mid - wave + 0.018 * quiet;
    p.elbow1 = -Math.max(0.1, bend + elbow + 0.025 * quiet);
    p.spread1 = clear(p.swing1, p.elbow1);
    p.grip = 0;
  } else if (!state.implement) {
    // Keep a stable weapon angle while the elbow follows the shoulder.
    const original = p.swing1 + p.elbow1 + p.grip;
    p.swing1 = 0.075 + 0.165 * jog - 0.51 * wave - 0.16 * crouch;
    p.elbow1 = -0.36 - 0.48 * jog - 0.115 * move * phase - 0.4 * crouch;
    p.spread1 = 0.205 + 0.014 * jog;
    p.grip = Math.min(0.6, Math.max(-0.35, original - p.swing1 - p.elbow1));
  }
  p.headYaw *= 1 - 0.44 * quiet;
  p.headPitch += 0.009 * quiet * Math.sin(time * 0.63 + 0.55);
  p.chestPitch += 0.017 * quiet;
  p.hipRoll *= 1 - 0.32 * quiet;
  p.chestRoll *= 1 - 0.32 * quiet;
}

// Turn the relaxed palms slightly inward. Preserve the original closed grip,
// including its position relative to the shaft of the held tool.
function relaxHands(geo) {
  const { position: p, normal: n } = geo.attributes;
  const { position: offset, normal: tilt } = geo.morphAttributes;
  if (!tilt || !offset[2]) return;
  for (let i = 0; i < p.count; i++) {
    const sign = Math.sign(p.getX(i)),
      right = sign > 0;
    if (p.getY(i) > 0.82 || Math.abs(p.getX(i)) < 0.067) continue;
    const x = p.getX(i) + (right ? offset[1].getX(i) : 0) - sign * 0.166;
    const z = p.getZ(i) + (right ? offset[1].getZ(i) : 0) - 0.021;
    const u = n.getX(i) + (right ? tilt[1].getX(i) : 0);
    const v = n.getZ(i) + (right ? tilt[1].getZ(i) : 0);
    const angle = sign * 0.56 * (1 - smooth(p.getY(i), 0.748, 0.815));
    const c = Math.cos(angle) - 1,
      s = Math.sin(angle);
    const dx = c * x + s * z,
      dz = c * z - s * x,
      du = c * u + s * v,
      dv = c * v - s * u;
    function add(target, a, b) {
      target.setX(i, target.getX(i) + a);
      target.setZ(i, target.getZ(i) + b);
    }
    if (right) {
      add(offset[1], dx, dz);
      add(tilt[1], du, dv);
    } else {
      add(p, dx, dz);
      add(n, du, dv);
      add(offset[2], -dx, -dz);
      add(tilt[2], -du, -dv);
    }
  }
}
// Follow the animated skeleton with delayed motion at the free fabric edges.
// Blend back to the rest shape when seated, at rest, or in water.
export function drape(rig, cloth, dt, state) {
  const weights = cloth.morphTargetInfluences;
  if (!weights || weights.length !== 2) return;
  const speed = state.mode === "normal" && state.vel ? Math.min(1, state.vel.length() / 6.2) : 0;
  const swing = rig.legs[0].thigh.rotation.x - rig.legs[1].thigh.rotation.x;
  const turn = Math.max(-1, Math.min(1, (state.turnRate || 0) * 0.14));
  weights[0] += (speed * (0.79 + 0.21 * Math.min(1, Math.abs(swing))) - weights[0]) * (1 - Math.exp(-9 * dt));
  weights[1] += (speed * Math.tanh(0.92 * swing - turn) - weights[1]) * (1 - Math.exp(-13 * dt));
}
export function tailor(geo, name) {
  // The Field Hand comes fully dyed and fitted from Blender.
  if (name === "body") relaxHands(geo);
  if (name === "clothes") {
    const { position, skinIndex } = geo.attributes;
    const trail = new BufferAttribute(new Float32Array(position.count * 3), 3);
    const sway = new BufferAttribute(new Float32Array(position.count * 3), 3);
    for (let i = 0; i < position.count; i++) {
      // Only the loose panels are weighted to both the hips and thighs.
      if (skinIndex.getX(i) !== 0 || ![3, 6].includes(skinIndex.getY(i))) continue;
      const hem = 1 - smooth(position.getY(i), .62, .94);
      trail.setXYZ(i, position.getX(i) * .04 * hem, .01 * hem, -.035 * hem);
      sway.setXYZ(i, .019 * hem, 0, -.05 * position.getX(i) * hem);
    }
    geo.morphTargetsRelative = true;
    geo.morphAttributes.position = [trail, sway];
  }
}
