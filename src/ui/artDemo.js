import * as THREE from 'three';
import { createArts } from '../combat/arts.js';
import { createArtFx } from '../combat/artFx.js';
import { buildFoe } from '../combat/foeMesh.js';
import { createPlayerAnimator } from '../player/playerAnim.js';
import { CONFIG } from '../state/config.js';
import { artById } from '../state/paths.js';
import { wieldedWeapon } from '../state/state.js';
import { softDotTexture } from '../scene/sprites.js';
import { smoothstep } from '../scene/meshUtils.js';

const noop = () => {};
const yes = () => true;

// A cast in a private yard. The live player listens to the keyboard and pays
// stamina. All the animator and arts engine need here is a body on level ground.
function demonstrator(mesh, art) {
  const anim = createPlayerAnimator(mesh);
  const weapon = wieldedWeapon();
  const p = {
    mesh, pos: mesh.group.position, facing: 0, vel: new THREE.Vector2(), slope: { x: 0, z: 0 },
    mode: 'normal', modeT: 0, turnRate: 0, paceScale: 1, vy: 0, airborne: false,
    lie01: 0, crouch01: 0, sit01: 0, restY: 0, hp: 5, maxHp: CONFIG.player.maxHp,
    attackReach: CONFIG.player.attackRange + (weapon.reach ?? 0),
    attackDamage: weapon.damage ?? CONFIG.player.attackDamage,
    isEnabled: yes, trySpend: yes, onHpChange: noop, onFootstep: noop,
    faceYaw(yaw) { p.facing = yaw; },
    teleport(x, z) { p.pos.set(x, 0, z); },
    launch(vy) { p.vy = vy; p.airborne = true; },
    carry(x, z, seconds) { p.vel.set(x, z); p.rush = seconds; },
    startArt(cast) {
      p.modeT = 0;
      p.mode = 'art';
      p.art = cast;
      if (art.slot === 'basic') cast.anim = art.cast.anim; // Spark always has a spellcaster
    },
    update(dt) {
      p.modeT += dt;
      if (p.mode === 'art' && p.modeT >= p.art.time) p.mode = 'normal';
      if (p.rush > 0) {
        const step = Math.min(p.rush, dt);
        p.pos.x += p.vel.x * step;
        p.pos.z += p.vel.y * step;
        p.rush -= step;
        if (!p.rush) p.vel.set(0, 0);
      }
      if (p.aloft) {
        p.pos.y += (p.aloft.height - p.pos.y) * (1 - Math.exp(-dt * 2.6));
      } else if (p.airborne) {
        const hang = p.mode === 'art' && !p.dropping && p.vy < 3 ? CONFIG.paths.hang : 1;
        p.vy -= CONFIG.player.gravity * hang * dt;
        p.pos.y += p.vy * dt;
        if (p.pos.y <= 0) {
          if (!p.dropping) anim.land(-p.vy); // the plunge pose already bends his knees
          p.pos.y = p.vy = 0;
          p.airborne = false;
        }
      }
      mesh.group.rotation.y = p.facing;
      anim.update(dt, p);
    },
  };
  return p;
}

// A pack for the wider arts, a line for piercing shots, and a wolf
// running into the trap. Distances are in the world's own paces.
function marks({ id, does }) {
  switch (id) {
    case 'mend': case 'doubles': case 'shapeshift': return [];
    case 'whirl': return [[0, 1.6], [-1.5, -0.25]];
    case 'stormstep': return [[0, 1.8], [0, 5.7]];
    case 'flash': return [[0, 1.8], [0, 4.3]];
    case 'lunge': return [[0, 1.7]];
    case 'snare': case 'ward': case 'caltrops': return [[0, 4, 2.4]];
    case 'bodyswitch': return [[0, 3.4]];
    case 'mindspeech': case 'readmind': case 'hush': return [[0, 2.5]];
    case 'arbalest': case 'edge': case 'frost': return [[0, 3.1], [0, 5.4]];
    case 'chain': case 'aura': case 'wrath': case 'tempest': case 'starfall':
      return [[0, 3], [-1.9, 2.1], [0.75, 4.8]];
    case 'dominate': case 'shout': return [[0, 2.1], [0, 4.1]];
    case 'push': case 'flames': case 'absorb': case 'grove': return [[0, 2.9]];
    default: return [[0, does[0].kind === 'strike' || id === 'falling' ? 1.65 : 4.6]];
  }
}

function wolf(group, [x, z, pace = 0], seed) {
  const body = buildFoe('wolf', { seed });
  group.add(body.group);
  const skin = body.group.getObjectByName('skin').material;
  let kbX = 0, kbZ = 0, hurt = 0, down = 0, fleeing = false;
  const w = {
    x, z, y: 0, facing: Math.atan2(-x, -z), kind: 'wolf', C: CONFIG.foes.wolf,
    top: body.height, r: body.radius, alive: true, hostile: true, hp: CONFIG.foes.wolf.hp,
    xp: -1, // always a weaker mind in the demonstration, even for a new save at zero XP
    hit(damage, fromX, fromZ, effect) {
      const dx = w.x - fromX, dz = w.z - fromZ;
      const knock = (effect.knock ?? 3) / (Math.hypot(dx, dz) || 1);
      kbX += dx * knock;
      kbZ += dz * knock;
      if (damage) hurt = 1;
      if (effect.root || effect.sleep) w.held = true;
      if (effect.sleep || effect.kill) down = 0.01;
      if (effect.slow) pace = effect.slow.k;
      if (effect.fear || effect.charm) {
        fleeing = true;
        pace = effect.fear ? 3.5 : 1.2;
      }
      return true;
    },
    update(dt) {
      if (w.held || (!fleeing && w.z < 1.45)) pace = 0;
      if (fleeing) w.facing *= Math.exp(-dt * 9);
      w.x += (kbX + pace * Math.sin(w.facing)) * dt;
      w.z += (kbZ + pace * Math.cos(w.facing)) * dt;
      kbX *= 1 - dt * 7;
      kbZ *= 1 - dt * 7;
      hurt = Math.max(0, hurt - 3.2 * dt);
      if (down) down = Math.min(1, down + dt * 2);
      skin.emissive.setHex(hurt > 0.75 ? 0xe22e13 : 0);
      body.group.position.set(w.x, 0, w.z);
      body.group.rotation.y = w.facing;
      body.update(dt, { speed: w.pace ?? pace, alert: true, hurt, dead: down });
    },
  };
  w.foe = w;
  return w;
}

// Some effects borrow the world's material, geometry or particle texture.
// Keep those out of this renderer, and track objects even after they drop
// out of the scene (the thrown pot, the bolt, a copy of the hero).
function effects(scene, rig, depth) {
  const group = new THREE.Group();
  scene.add(group);
  const fx = createArtFx(group);
  const dot = softDotTexture().clone();
  const own = new Set([dot]);
  const borrowed = new Set();
  rig.group.traverse((o) => { if (o.geometry) borrowed.add(o.geometry); });
  function track(o) {
    if (o.skeleton) own.add(o.skeleton);
    if (o.isMesh && o.castShadow && depth) o.customDepthMaterial = depth;
    if (!o.geometry || borrowed.has(o.geometry)) return;
    if (o.material.isMeshLambertMaterial) {
      o.material = o.material.clone();
      if (!o.isSkinnedMesh) o.geometry = o.geometry.clone();
    }
    if (o.isSprite) {
      o.geometry = o.geometry.clone();
      o.material.map = dot;
    }
    if (o.isPoints) o.material.uniforms.uMap.value = dot;
    own.add(o.material);
    own.add(o.geometry);
  }
  group.traverse(track);
  for (const parent of [group, fx.root]) parent.addEventListener('childadded', ({ child }) => child.traverse(track));
  function dispose() {
    group.removeFromParent();
    for (const resource of own) resource.dispose();
    own.clear();
  }
  return { group, fx, dispose };
}

export function createArtDemo({ scene, camera, art, rig, armor, depth }) {
  const { id, does } = art;
  const player = demonstrator(rig, art);
  const { group, fx, dispose } = effects(scene, rig, depth);
  const targets = marks(art).map((mark, i) => wolf(group, mark, i + 1));
  const inHand = armor.hand() ?? (art.slot === 'basic' ? 'wand' : null);
  const showWeapon = rig.slot.visible || art.path === 'sword';
  function show(item) {
    const held = item === 'weapon' ? null : item ?? inHand;
    armor.setHand(held);
    rig.slot.visible = !held && showWeapon;
  }
  show(null);

  const arts = createArts({
    player, fx, targets: () => targets, colliders: () => [], groundAt: () => 0, camYaw: () => -Math.PI,
    foes: id === 'bodyswitch' ? { wear: yes, unwear: noop } : null,
    hooks: {
      show, tip: armor.tip, struck: noop, used: noop, sound: noop, shake: noop, blocked: noop,
      elements: () => [{ kind: 'fire', x: -1.5, z: 0.65 }],
    },
  });
  // Show Shadow Step at its first reach even before the hero qualifies.
  const cast = id === 'shadowstep' ? { ...art, does: [{ ...does[0], from: 1, more: 0 }] } : art;
  const span = Math.max(1, ...targets.map((w) => w.z), ...does.map((d) => d.dist ?? 0));
  const length = {
    starfall: 3.4, springald: 3.2, absorb: 2.6, flight: 2.2, snare: 1.8, doubles: 1.9,
    bodyswitch: 1.8, shapeshift: 1.6, grasp: 1.6, rising: 1.25, vines: 1.35, firepot: 1.55,
  }[id] ?? art.cast.time + 0.45;
  const duration = length > 3 ? 4 : 3;
  const intro = art.slot === 'air' ? 0.32 : 0.15;
  let elapsed = 0;
  let time = -intro;
  player.update(1 / 60);
  if (art.slot === 'air') player.launch(artById(art.with).does.find((d) => d.lift).lift);
  function step(dt) {
    const before = time;
    time += dt;
    if (before < 0 && time >= 0) arts.cast(cast);
    if (id === 'absorb') {
      if (time < does[0].t) fx.flame(-1.5, 0.08, 0.65, 0, 0, 0.3, 'fire');
      if (before < 1.5 && time >= 1.5) arts.cast(cast);
    }
    if (player.shaped && before < 0.65 && time >= 0.65) {
      player.carry(0, 1.6 * Math.cos(player.facing), 0.75);
    }
    player.update(dt);
    arts.update(dt);
    rig.group.visible = !player.shaped;
    for (const w of targets) w.update(dt);
    fx.update(dt, player);
  }
  // Ease around the shoulder to see the hand, the landing and the target.
  const jump = id === 'rising' || art.slot === 'air';
  const longStep = does.some((d) => ['port', 'blink', 'dash'].includes(d.kind));
  const scale = Math.max(0.85, rig.look?.scale ?? 1);
  camera.fov = 34;
  camera.updateProjectionMatrix();
  function frame() {
    const phase = elapsed / duration;
    const follow = longStep ? smoothstep(phase, 0.32, 1) : 0;
    const yaw = (id === 'doubles' ? 3.25 : span < 2 ? 1.98 : 2.32) - phase * 0.35;
    const lift = jump ? 1.7 : player.pos.y;
    const close = 4.1 * scale + 0.4 * span + (jump ? 0.65 : 0);
    const wide = (span + 2.2) / (0.61 * camera.aspect);
    const range = (Math.max(close, wide) + lift * 0.85) * (1 - follow * 0.28);
    const z = id === 'whirl' ? 0.32 : span * (0.43 + 0.27 * follow);
    const y = 0.77 * scale + lift * (jump ? 0.53 : 0.73);
    camera.position.set(Math.sin(yaw) * range, y + 0.245 * range, z + Math.cos(yaw) * range);
    camera.lookAt(0, y, z);
  }
  function update(dt) {
    dt = Math.min(dt, duration - elapsed);
    elapsed += dt;
    // Slow down short cuts. Substep so a low frame rate never skips a dash
    // across a target, or takes the animator's springs past their stable step.
    const seconds = dt * (length + intro) / duration;
    const count = Math.ceil(seconds * 60);
    for (let i = 0; i < count; ++i) step(seconds / count);
    frame();
  }
  for (const w of targets) w.update(0);
  frame();
  return { duration, update, dispose() { arts.reset(); dispose(); } };
}
