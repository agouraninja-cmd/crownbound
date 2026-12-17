import { STRIDE, WALK, WALK_FPS } from './walkClip.js';

// Both worlds use walkSpeed as the original travel pace (a jog on the realistic
// rig). Keep that reference for sprinting, routes, and stamina per distance.
// The clip has two samples per frame. Match the normal pace to its planted stride.
const cadence = 4 * WALK_FPS / WALK.length;
const jogSpeed = 4.2; // config.player.walkSpeed in both builds
export const WALK_MULT = STRIDE * cadence / (2 * jogSpeed);
const crouchMult = .2175; // Preserve the 0.91 m/s shuffle independently of the walking clip.

export function groundPace(player, config, realistic, sprinting) {
  const p = config.player;
  if (player.route) return config.stamina.homewardPace;
  if (player.crouching) return realistic ? crouchMult : p.crouchMult;
  if (sprinting) return p.sprintMult;
  if (!realistic || player.jogging || player.aloft || player.shaped) return 1;
  return WALK_MULT;
}

// Give the first and last walking step time to settle. Keep the stronger
// brake if the player releases Shift while moving at a sprint.
export function stepAcceleration(config, pace, speed, accelerating) {
  if (pace === WALK_MULT && speed < config.walkSpeed * .5) return accelerating ? 7 : 9;
  return accelerating ? config.accel : config.brake;
}

export function groundDrain(stamina, pace, sprinting) {
  if (sprinting) return stamina.sprintDrain;
  return stamina.walkDrain * (pace === WALK_MULT ? WALK_MULT : 1);
}

export function bindJogToggle(player, panelOpen, toast) {
  player.jogging = false;
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyR' || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return;
    if (!player.isEnabled() || panelOpen() || player.mode !== 'normal' || player.haul || player.route) return;
    if (e.target?.isContentEditable || e.target?.matches?.('input, textarea, select')) return;
    player.jogging = !player.jogging;
    toast(player.jogging ? 'Jogging · R to walk' : 'Walking · R to jog', '');
  });
}

// A walker rolls from heel to toe, with both feet supporting him briefly.
// Blend the cadence into the existing run without restarting the stride.
export function strideDuration(speed, run, runRate) {
  // Keep full strides at the authored cadence. Shorten them on an incline
  // or for a taller body. A shorter body takes more steps per metre.
  const walkRate = Math.max(cadence * .65 + .7 * speed / STRIDE, 2 * speed / STRIDE);
  return 2 / (walkRate + (runRate - walkRate) * run);
}

const mix = (a, b, w) => a + (b - a) * w;

// Blend the Blender action into the normal pose before the gameplay layers
// (tools, seats, attacks, stairs, etc.). The existing IK still owns the knees.
export function applyWalk(pose, feet, player, phase, weight, distance, forward, sideways, slopeF, slopeS, slopeDrop, stoop) {
  const frame = phase * WALK.length;
  const index = Math.floor(frame);
  const alpha = frame - index;
  const scale = Math.min(1, distance / STRIDE);
  const sample = (channel, side = 0) => {
    const j = (index + side * WALK.length / 2) % WALK.length;
    return mix(WALK[j][channel], WALK[(j + 1) % WALK.length][channel], alpha);
  };
  pose.drop = mix(pose.drop, sample(0) + slopeDrop, weight);
  pose.shift = mix(pose.shift, sample(1), weight);
  pose.hipYaw = mix(pose.hipYaw, sample(2), weight);
  pose.hipRoll = mix(pose.hipRoll, sample(3), weight);
  // Breathing and a small shift of attention carry on across successive strides.
  const time = player.time || 0;
  const breath = Math.sin(1.63 * time + .28 * Math.sin(.59 * time));
  const glance = player.attend ? 0 : Math.sin(.85 * time) * Math.sin(.41 * time);
  pose.chestPitch = mix(pose.chestPitch, sample(4) + stoop + .012 * breath, weight);
  pose.chestYaw = mix(pose.chestYaw, sample(5) + .023 * glance, weight);
  pose.chestRoll = mix(pose.chestRoll, sample(6), weight);
  // Keep the existing look into a turn and the compensation for body lean.
  pose.headPitch = mix(pose.headPitch, sample(7) - .01 * breath - .7 * pose.pitch - .85 * stoop, weight);
  pose.headYaw = mix(pose.headYaw, sample(8) + .095 * glance + Math.max(-.45, Math.min(.45, player.turnRate * .05)), weight);

  // Yield the extra joint rotations to the full-body actions.
  const free = player.mode === 'normal' && !player.airborne && !player.haul && !player.ropeSwing;
  pose.headRoll = free ? sample(17) * weight : 0;
  const carrying = player.implement || !(player.peaceful || player.unarmed);
  pose.armYaw0 = free ? sample(16) * weight : 0;
  pose.armYaw1 = !free || carrying ? 0 : -sample(16, 1) * weight;
  for (let i = 0; i < 2; i++) {
    // The clip stores arm 0's signed angle. Mirror it for arm 1 even
    // when a carried stick changes the swing and wrist positions.
    const spread = (i ? -1 : 1) * sample(11, i);
    // Preserve the short swing when carrying a tool.
    if (!i || !carrying) {
      pose['swing' + i] = mix(pose['swing' + i], sample(9, i) * scale, weight);
      pose['elbow' + i] = mix(pose['elbow' + i], sample(10, i), weight);
      pose['spread' + i] = mix(pose['spread' + i], spread, weight);
    } else if (!player.implement) {
      // A carried stick follows the forearm, with the wrist taking up
      // part of the swing so the tip stays steady above the ground.
      pose.swing1 = mix(pose.swing1, .095 + .64 * sample(9, i) * scale, weight);
      pose.elbow1 = mix(pose.elbow1, -.20 + .64 * sample(10, i), weight);
      pose.spread1 = mix(pose.spread1, .02 + spread, weight);
      pose.grip = mix(pose.grip, .38 - .32 * sample(9, i), weight);
      pose.twist = mix(pose.twist, .065 * Math.sin(phase * 2 * Math.PI - .7), weight);
    }
    const foot = feet[i];
    const pitch = sample(15, i) * scale;
    const pivot = pitch > 0 ? toe : -heel;
    const roll = pivot * (1 - Math.cos(pitch)) + sole * Math.sin(pitch);
    const along = sample(14, i) * scale;
    const x = (i ? 1 : -1) * (sample(12, i) + roll * Math.sin(toeOut)) + sideways * along;
    const z = forward * along + roll * Math.cos(toeOut);
    const y = sole * Math.cos(pitch) + pivot * Math.sin(pitch) + sample(13, i) * scale;
    foot.x = mix(foot.x, x, weight);
    foot.z = mix(foot.z, z, weight);
    foot.y = mix(foot.y, y + slopeF * z + slopeS * x, weight);
    foot.pitch = mix(foot.pitch, pitch - Math.atan(slopeF), weight);
  }
}

// Cancel the pelvis and shin rotation at the ankle. Otherwise the planted
// boot twists with the hips, even when its centre stays in the right place.
let parent, target;
const toeOut = .085;
export function alignWalkFoot(rig, side, pitch, weight) {
  const leg = rig.legs[side];
  parent ??= leg.foot.quaternion.clone();
  target ??= parent.clone();
  parent.copy(rig.roller.quaternion).multiply(rig.hips.quaternion)
    .multiply(leg.thigh.quaternion).multiply(leg.shin.quaternion).invert();
  const yaw = (side ? toeOut : -toeOut) / 2;
  const c = Math.cos(pitch / 2), s = Math.sin(pitch / 2);
  target.set(s * Math.cos(yaw), c * Math.sin(yaw), -s * Math.sin(yaw), c * Math.cos(yaw));
  leg.foot.quaternion.slerp(parent.multiply(target), weight);
}

const toe = 0.227,
  sole = 0.07,
  heel = 0.012;

// Compute the horizontal reach at contact and at push-off, allowing the heel
// to come up before asking the knee to straighten past its full extension.
export function contactReach(height, legSq, lead, pitch, bob, duty) {
  const y = height - sole + bob * Math.cos(2 * Math.PI * duty);
  const c = Math.cos(pitch),
    s = Math.sin(pitch);
  const reach = (h) => Math.sqrt(Math.max(0.0004, legSq - h * h));
  const back = reach(y - toe * s + sole * (1 - c)) + toe * (1 - c) + sole * s;
  return Math.min(reach(y) / lead, back / (1 - lead));
}

// Roll about the sole of the actual boot. The ball of the underlying classic
// foot is shorter. Replace its contribution without changing classic poses.
export function plantBoot(d, rig, weight = 1) {
  const angle = Math.max(0, d.pitch),
    s = Math.sin(angle),
    c = Math.cos(angle);
  d.up += weight * (sole * c + (toe - rig.ball) * s - rig.ankle + heel * Math.sin(Math.max(0, -d.pitch)));
  d.along += weight * ((toe - rig.ball) * (1 - c) + sole * s);
}
