import { STRIDE, WALK } from './walkClip.js';

// Both worlds use walkSpeed as the original travel pace (a jog on the realistic
// rig). Keep that reference for sprinting, routes, and stamina per distance.
export const WALK_MULT = 0.29; // 1.22 m/s at the 30 fps Blender playback rate

export function groundPace(player, config, realistic, sprinting) {
  const p = config.player;
  if (player.route) return config.stamina.homewardPace;
  if (player.crouching) return realistic ? WALK_MULT * 0.75 : p.crouchMult;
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
  const walkRate = Math.max(1.25 + .51 * speed, 2 * speed / STRIDE);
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
  pose.chestPitch = mix(pose.chestPitch, sample(4) + stoop, weight);
  pose.chestYaw = mix(pose.chestYaw, sample(5), weight);
  pose.chestRoll = mix(pose.chestRoll, sample(6), weight);
  // Keep the existing look into a turn and the compensation for body lean.
  pose.headPitch = mix(pose.headPitch, sample(7) - .7 * pose.pitch - .85 * stoop, weight);
  pose.headYaw = mix(pose.headYaw, sample(8) + Math.max(-.45, Math.min(.45, player.turnRate * .05)), weight);

  const carrying = player.implement || !(player.peaceful || player.unarmed);
  for (let i = 0; i < 2; i++) {
    // Preserve the short swing when carrying a tool.
    if (!i || !carrying) {
      pose['swing' + i] = mix(pose['swing' + i], sample(9, i) * scale, weight);
      pose['elbow' + i] = mix(pose['elbow' + i], sample(10, i), weight);
      pose['spread' + i] = mix(pose['spread' + i], (i ? -1 : 1) * sample(11, i), weight);
    } else if (!player.implement) {
      // A carried stick follows the forearm, with the wrist taking up
      // part of the swing so the tip stays steady above the ground.
      pose.swing1 = mix(pose.swing1, .08 + .4 * sample(9, i), weight);
      pose.elbow1 = mix(pose.elbow1, -.29 + .35 * sample(10, i), weight);
      pose.grip = mix(pose.grip, .38 - .28 * sample(9, i), weight);
    }
    const foot = feet[i];
    const pitch = sample(15, i) * scale;
    const pivot = pitch > 0 ? toe : -heel;
    const along = sample(14, i) * scale + pivot * (1 - Math.cos(pitch)) + sole * Math.sin(pitch);
    const x = (i ? 1 : -1) * sample(12, i) + sideways * along;
    const z = forward * along;
    const y = sole * Math.cos(pitch) + pivot * Math.sin(pitch) + sample(13, i) * scale;
    foot.x = mix(foot.x, x, weight);
    foot.z = mix(foot.z, z, weight);
    foot.y = mix(foot.y, y + slopeF * z + slopeS * x, weight);
    foot.pitch = mix(foot.pitch, pitch - Math.atan(slopeF), weight);
  }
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
