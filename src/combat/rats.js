import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { LAYOUT } from '../scene/layout.js';
import { terrainHeight } from '../scene/terrain.js';
import { mesh, flash, bake } from '../scene/meshUtils.js';
import { getState, recordRatKill } from '../state/state.js';
import { toast } from '../ui/toasts.js';
import { sfx } from '../ui/audio.js';

const R = CONFIG.rats;
const FUR = 0x6e655c;
const FUR_DARK = 0x57504a;

const PINK = 0xb98a78;

// a hunched, low-slung rat, nose toward +z: one draw call once baked
function buildRatMesh() {
  const g = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(0.15, 7, 5), FUR, { y: 0.14 });
  body.scale.set(1, 0.82, 1.65);
  const haunch = mesh(new THREE.SphereGeometry(0.13, 6, 5), FUR_DARK, { y: 0.15, z: -0.12 });
  haunch.scale.set(1.08, 0.9, 1);
  const head = mesh(new THREE.SphereGeometry(0.1, 6, 5), FUR, { y: 0.15, z: 0.28 });
  head.scale.set(1, 0.9, 1.2);
  g.add(body, haunch, head);
  g.add(mesh(new THREE.ConeGeometry(0.065, 0.17, 5), PINK, { y: 0.135, z: 0.43, rx: Math.PI / 2 })); // snout
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.015, 6), PINK, { x: s * 0.075, y: 0.25, z: 0.25, rx: Math.PI / 2, rz: s * 0.4 })); // ear
    g.add(mesh(new THREE.BoxGeometry(0.02, 0.025, 0.02), 0x120c08, { x: s * 0.06, y: 0.185, z: 0.36, shadow: false })); // eye
    g.add(mesh(new THREE.BoxGeometry(0.04, 0.03, 0.07), PINK, { x: s * 0.1, y: 0.015, z: 0.17 })); // forepaw
    g.add(mesh(new THREE.BoxGeometry(0.045, 0.03, 0.09), PINK, { x: s * 0.11, y: 0.015, z: -0.14 })); // hind paw
  }
  const tail = mesh(new THREE.CylinderGeometry(0.012, 0.028, 0.46, 5), PINK, { y: 0.1, z: -0.48 });
  tail.rotation.x = Math.PI / 2 - 0.22; // trailing, tip lifted off the ground
  g.add(tail);
  return bake(g);
}

export function createRats(scene) {
  const home = { x: LAYOUT.granary.x, z: LAYOUT.granary.z };
  const rats = [];

  // dead rats stay dead for the day; the pack returns at dawn
  const alreadyKilled = getState().counters.ratsKilled;
  const count = Math.max(0, R.count - alreadyKilled);

  for (let i = 0; i < count; i++) {
    const a = (i / R.count) * Math.PI * 2 + 0.7;
    const rat = {
      group: buildRatMesh(),
      x: home.x + Math.cos(a) * 2.2,
      z: home.z + Math.sin(a) * 2.2,
      hp: R.hp,
      alive: true,
      dying: 0,
      state: 'wander', // wander | chase | return
      targetX: home.x,
      targetZ: home.z,
      wanderTimer: Math.random() * 2,
      biteTimer: 0,
      stun: 0,
      kbX: 0,
      kbZ: 0,
      facing: a,
      hopPhase: Math.random() * 6,
      hopAmp: 0,
      radius: 0.32,
    };
    rat.group.position.set(rat.x, terrainHeight(rat.x, rat.z), rat.z);
    scene.add(rat.group);
    rats.push(rat);
  }

  function killRat(rat) {
    rat.alive = false;
    rat.dying = 0.001;
    const coins = recordRatKill();
    toast(`The miller pays a bounty per tail. (+${coins}c)`, 'gold');
    sfx.ratDie();
    sfx.coin();
  }

  // A blow lands on one rat, struck from (fromX, fromZ): it staggers, is thrown
  // back, and dies at nought. fx (an art's): knock, how hard it is thrown; stun,
  // root or fear, how long it is out of the fight (a rat only staggers longer).
  function strike(rat, fromX, fromZ, damage, fx = {}) {
    if (!rat.alive) return false;
    const dx = rat.x - fromX;
    const dz = rat.z - fromZ;
    const d = Math.hypot(dx, dz);
    rat.hp -= damage;
    rat.stun = Math.max(0.3, fx.stun ?? 0, fx.root ?? 0, (fx.fear ?? 0) * 0.5);
    const kb = fx.knock ?? 5.5;
    rat.kbX = (dx / (d || 1)) * kb;
    rat.kbZ = (dz / (d || 1)) * kb;
    flash(rat.group);
    sfx.squeak();
    if (rat.hp <= 0) killRat(rat);
    return true;
  }

  return {
    list: rats,

    update(dt, player, onPlayerHit) {
      for (const rat of rats) {
        if (!rat.alive) {
          if (rat.dying > 0) {
            rat.dying += dt;
            const t = Math.min(rat.dying / 0.35, 1);
            rat.group.scale.set(1 + t * 0.6, Math.max(1 - t * 1.1, 0.02), 1 + t * 0.6);
            if (t >= 1) {
              scene.remove(rat.group);
              rat.dying = 0;
            }
          }
          continue;
        }

        rat.biteTimer = Math.max(0, rat.biteTimer - dt);
        rat.stun = Math.max(0, rat.stun - dt);

        const pdx = player.pos.x - rat.x;
        const pdz = player.pos.z - rat.z;
        const playerDist = Math.hypot(pdx, pdz);
        const homeDist = Math.hypot(rat.x - home.x, rat.z - home.z);

        // state choices
        // 'return' is sticky: once a rat gives up at the leash edge it runs all the way
        // home before it may notice the player again. Without this it flipped between
        // chase and return every frame at the boundary and spun on the spot (the shake).
        if (rat.state === 'return') {
          if (homeDist < 2.5) rat.state = 'wander';
        } else if (homeDist > R.leashRange) rat.state = 'return';
        else if (playerDist < R.aggroRange && player.hp > 0) rat.state = 'chase';
        else if (rat.state === 'chase') rat.state = 'wander';

        let speed = 0;
        let dirX = 0;
        let dirZ = 0;

        if (rat.stun > 0) {
          // staggering — knockback only
        } else if (rat.state === 'chase') {
          if (playerDist > R.biteRange * 0.8) {
            dirX = pdx / playerDist;
            dirZ = pdz / playerDist;
            speed = R.speed;
          }
          if (playerDist < R.biteRange && rat.biteTimer === 0) {
            rat.biteTimer = R.biteCooldown;
            rat.hopPhase = 0;
            onPlayerHit(R.biteDamage, rat.x, rat.z);
          }
        } else {
          // wander / return
          if (rat.state === 'return') {
            rat.targetX = home.x;
            rat.targetZ = home.z;
          } else {
            rat.wanderTimer -= dt;
            if (rat.wanderTimer <= 0) {
              rat.wanderTimer = 1.5 + Math.random() * 2.5;
              const wa = Math.random() * Math.PI * 2;
              rat.targetX = home.x + Math.cos(wa) * R.wanderRadius;
              rat.targetZ = home.z + Math.sin(wa) * R.wanderRadius;
            }
          }
          const tdx = rat.targetX - rat.x;
          const tdz = rat.targetZ - rat.z;
          const td = Math.hypot(tdx, tdz);
          if (td > 0.4) {
            dirX = tdx / td;
            dirZ = tdz / td;
            speed = R.speed * 0.45;
          }
        }

        rat.x += (dirX * speed + rat.kbX) * dt;
        rat.z += (dirZ * speed + rat.kbZ) * dt;
        rat.kbX *= Math.max(0, 1 - dt * 8);
        rat.kbZ *= Math.max(0, 1 - dt * 8);

        if (speed > 0) {
          // turn toward the heading at a capped rate instead of snapping
          const want = Math.atan2(dirX, dirZ);
          let d = want - rat.facing;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          const maxTurn = 12 * dt;
          rat.facing += Math.max(-maxTurn, Math.min(maxTurn, d));
          rat.hopPhase += dt * 13;
        }

        // ease the hop in and out so stopping at bite range doesn't pop the rat up and down
        rat.hopAmp += ((speed > 0 ? 1 : 0) - rat.hopAmp) * Math.min(1, dt * 10);
        const hop = Math.abs(Math.sin(rat.hopPhase)) * 0.07 * rat.hopAmp;
        rat.group.position.set(rat.x, terrainHeight(rat.x, rat.z) + hop, rat.z);
        rat.group.rotation.y = rat.facing;
      }
    },

    // returns true if something was struck
    tryHit(fromX, fromZ, dirAngle, range, arcRad, damage) {
      let struck = false;
      for (const rat of rats) {
        if (!rat.alive) continue;
        const dx = rat.x - fromX;
        const dz = rat.z - fromZ;
        const d = Math.hypot(dx, dz);
        if (d > range + rat.radius) continue;
        const ang = Math.atan2(dx, dz);
        let diff = Math.abs(ang - dirAngle) % (Math.PI * 2);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        if (diff > arcRad) continue;
        strike(rat, fromX, fromZ, damage);
        struck = true;
      }
      return struck;
    },

    // each rat as a thing an art can strike (src/combat/arts.js: x, z, r, top, alive, hostile, hit)
    targets: rats.map((rat) => ({
      get x() {
        return rat.x;
      },
      get z() {
        return rat.z;
      },
      r: rat.radius,
      top: 0.3,
      hostile: true,
      get alive() {
        return rat.alive;
      },
      hit: (damage, fromX, fromZ, fx) => strike(rat, fromX, fromZ, damage, fx),
    })),
  };
}
