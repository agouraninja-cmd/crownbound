// Both worlds use walkSpeed as the original travel pace (a jog on the realistic
// rig). Keep that reference for sprinting, routes, and stamina per distance.
export const WALK_MULT = 1 / 3;

export function groundPace(player, config, realistic, sprinting) {
  const p = config.player;
  if (player.route) return config.stamina.homewardPace;
  if (player.crouching) return realistic ? WALK_MULT * 0.75 : p.crouchMult;
  if (sprinting) return p.sprintMult;
  if (!realistic || player.jogging || player.aloft || player.shaped) return 1;
  return WALK_MULT;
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
  // At shorter heights the same ground speed needs quicker steps. Limit
  // walking steps to 70 cm in rig space so the trailing foot can stay down.
  const walkRate = Math.max(1.3 + 0.5 * speed, speed / 0.7);
  return 2 / (walkRate + (runRate - walkRate) * run);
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
