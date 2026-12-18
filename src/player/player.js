import { REAL_HERO } from './heroLook.js';
import { groundPace, groundDrain, stepAcceleration } from './walking.js';
import { hideClassic, wearRealBody } from './realHero.js';
import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { terrainHeight } from '../scene/terrain.js';
import { buildPlayerMesh, RIG, WEAPON_LOOKS, applyLooks } from './playerMesh.js';
import { createPlayerAnimator } from './playerAnim.js';
import { flash } from '../scene/meshUtils.js';
import { reaches } from '../scene/floors.js';
import { HORSE } from '../scene/horse.js';

const P = CONFIG.player;
const S = CONFIG.swim;
const RADIUS = 0.35; // the player's own girth
const STAND_TOP = 1.48; // the top of his head over his feet, standing, as the figure was built (5′7″)
const DUCK_DROP = 0.26; // how far his head comes down crouched (crouch01 = 1), at that size
const HEAD_R = 0.18; // his head's girth, against what hangs over it
const WORLD_RADIUS = 78;
const SLOPE_PROBE = 0.25; // how far each way the ground is felt for its tilt
const TAU = Math.PI * 2;
const NO_WATER = () => null; // the village: dry land everywhere

// The body laid in the water, measured along it from the waist pivot (his
// attitude there is player.tilt about the waist, player.lift above it):
const HEAD_END = 0.99; // the fingertips with the arms up over his head (a dive's leading edge)
const FEET_END = 0.72; // the toes, legs straight and pointed
const GIRTH = 0.5; // how far below its line the body reaches lying flat: the chest, and the arms and knees sweeping under it
const HEAD_UP = 0.74; // the middle of his head, upright

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (x, a, b) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const toward = (now, target, rate, dt) => now + (target - now) * (1 - Math.exp(-rate * dt));

// the way round from angle a to angle b, the short way: -π..π
function turnBetween(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function lerpAngle(a, b, t) {
  return a + turnBetween(a, b) * t;
}

export function createPlayer(scene, spawn) {
  const m = buildPlayerMesh();
  // the realistic hero (a test): the figure built in code hidden at once, the real body put on once it has loaded
  if (REAL_HERO) {
    hideClassic(m);
    wearRealBody(m).catch((e) => console.error('the realistic hero did not load', e));
  }
  const anim = createPlayerAnimator(m); // every joint is his to turn
  m.group.position.set(spawn.x, terrainHeight(spawn.x, spawn.z), spawn.z);
  m.group.rotation.y = Math.PI / 3;
  scene.add(m.group);

  // Where the weapon is: in his fist ('hand'); laid on the ground beside him
  // while he sits by the fire ('laid'); or slung across his back ('back') —
  // in a place where no one fights (player.peaceful) and in the water. The
  // weapon mesh itself moves between the three, so a cudgel or a quarterstaff
  // goes as it is. (Empty-handed — the weapon on the rack at home — the hand
  // and the back both stay empty.)
  const laid = new THREE.Group();
  laid.visible = false;
  scene.add(laid);
  let stowed = 'hand';
  let weaponTier = 0; // which weapon is in the fist (player.setWeaponTier)
  function stowWeapon(where) {
    if (where === stowed) return;
    stowed = where;
    const w = m.weapon;
    const model = m.weaponTiers[weaponTier] ?? m.weaponTiers[0];
    laid.visible = where === 'laid';
    if (where === 'laid') {
      // to his stick-hand side, as he will sit facing the flames
      const h = player.hearth;
      const f = h ? Math.atan2(h.x - player.pos.x, h.z - player.pos.z) : player.facing;
      const sc = player.bodyScale; // his weapon is the size it is in his hand
      const x = player.pos.x + (Math.cos(f) * 0.42 + Math.sin(f) * 0.08) * sc;
      const z = player.pos.z + (-Math.sin(f) * 0.42 + Math.cos(f) * 0.08) * sc;
      laid.position.set(x, player.groundAt(x, z, player.pos.y), z);
      laid.rotation.set(0, f + 0.25, 0); // along his side, angled a touch out
      laid.scale.setScalar(sc);
      laid.add(w);
      w.position.set(0, model.rest, 0); // resting on the ground, not in it
      w.rotation.set(...model.lie); // lying flat (a sword on its flat, not its edge)
    } else if (where === 'back') {
      m.back.add(w);
      // its middle on his back (the weapon's origin is the fist), standing
      // off it by its own girth; a sword lies flat to him, not edge-on
      w.position.set(0, -model.mid, -model.rest);
      w.rotation.set(...model.sling);
    } else {
      m.slot.add(w);
      w.position.set(0, 0, 0);
      w.rotation.set(0, 0, 0);
    }
  }

  const keys = new Set();
  let enabled = true;
  const angleTo = (facing) => turnBetween(player.facing, facing); // how far round he must turn to face it

  // double-tapping a movement key dodge-rolls that way; axes are (right, forward)
  const TAP_AXES = { KeyW: [0, 1], KeyS: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] };
  const lastTapAt = {};
  let pendingRollKey = null;

  window.addEventListener('keydown', (e) => {
    if (!enabled) return;
    if (!e.repeat && TAP_AXES[e.code]) {
      const now = performance.now();
      if (now - (lastTapAt[e.code] || -1e9) < P.dodgeTapWindow * 1000) pendingRollKey = e.code;
      lastTapAt[e.code] = now;
    }
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());

  const player = {
    mesh: m,
    pos: m.group.position,
    vel: new THREE.Vector2(0, 0), // xz
    facing: m.group.rotation.y,
    mode: 'normal', // normal | roll | attack | sleep | work | sit | desk | swim | ride
    work: null, // while a ridge is being worked: { kind, ax, az, dx, dz, len, facing, strokes, plough, backing }
    haul: null, // the plough, while his hands are on its handles (field.js plough): it goes where he goes
    modeT: 0,
    invulnerable: false,
    vy: 0,
    airborne: false,
    jumpIn: 0, // seconds until a called-for leap leaves the ground (the knees load first)
    slope: { x: 0, z: 0 }, // the ground's rise per unit along world x and z, under the feet
    turnRate: 0, // radians per second the body is turning
    crouching: false,
    crouch01: 0, // eased crouch amount, 0 standing → 1 fully crouched (C held, or ducking under a low head: `overheads`)
    // What hangs low over a man walking under it — a doorway's head, a low passage (the masters' places give theirs:
    // { minX, maxX, minZ, maxZ, top }, `top` the underside's height). Coming under one lower than he stands, he
    // stoops to it (crouch01, looks only: his pace and footprint are as ever), and a hat too tall to stoop under comes
    // off (`hatOff`: the glue takes it off his head) until he is clear. headTop / bareTop: how tall he stands with
    // his headgear and without it (the glue sets them from his looks and his outfit).
    overheads: [],
    headTop: STAND_TOP,
    bareTop: STAND_TOP,
    hatOff: false,
    lie01: 0, // eased lying-down amount on the cot, 0 upright → 1 flat
    rising: null, // getting up off the cot in plain sight (the opening): { spot, facing, onUp, t, from }
    restY: 0, // where the waist settles on the mattress, above the ground (in his own frame: his size divides it)
    bodyScale: 1, // his size against the figure as built (his height: setLooks) — looks only, his footprint and pace are a man's
    // The proving ground's pace (`speed` in commands.js). 1 is the walk and
    // sprint in CONFIG.player. It is not saved and never written back into
    // CONFIG, so the true world stays as it is. Crouch, the weary walk home
    // and the plough's walk are shares of the same walk, so they follow; a
    // sprint stays sprintMult times the walk. A reload builds him anew at 1.
    paceScale: 1,
    hearth: null, // { x, z } of the campfire he sits down by (main.js sets it)
    attend: null, // { x, z } someone he is talking with: stood still, he turns to face them (main.js)
    knocking: -1, // seconds into a knock at a door (-1: not knocking) — looks only, playerAnim.js raps the fist
    stillFor: 0, // seconds stood still near the hearth
    sitK: 0, // how far down onto the ground, 0..1, linear in time
    sit01: 0, // ...eased: 0 standing → 1 sat by the fire
    time: 0,
    hp: P.maxHp,
    maxHp: P.maxHp,
    lastHurtAt: -99,
    swing: 0, // which swing the last attack was: 0 chop, 1 backhand, 2 sweep
    lastSwingAt: -99,
    // the arts of his path (v5; src/combat/arts.js drives them through startArt and its kin)
    art: null, // the art in hand while mode is 'art': { anim, time, turn, move }
    armor: 0, // the share of every blow his outfit turns aside, 0..1 (main.js: his path and rank)
    guard: 0, // ...and a wizard's ward, while it stands
    ghost: false, // nothing touches him (a flash step in hand)
    dropping: false, // a Falling Cut on its way down
    // The Five Virtues (2026-12-14): what the dragic's and the meric's arts lay on him (src/combat/arts.js)
    swift: 1, // his pace against his own (a wolf's shape, lightning taken into his body)
    aloft: null, // { height } while he flies: held that far over the ground, steered as on it, out of every reach
    unseen: false, // he wears another's body (the Body Switch): nothing takes him for a man to hunt, and nothing bites him
    kin: null, // the kind whose shape he wears (Shape Shift): its own take him for one of theirs (src/combat/foes.js)
    hushed: 0, // the share of its notice a foe keeps of him while he is unheard (0: he is heard as ever)
    silent: false, // …and his footfalls make no sound (main.js)
    shaped: false, // another body is drawn in his place (main.js leaves his own undrawn; the glue draws the other)
    implement: null, // a thing of his path in his hands (a wand, a staff, a book, a crossbow): the weapon rides on his back
    onAttack: null, // () → true if an art took the press of F (else the plain swing is thrown)
    onHpChange: () => {},
    onDeath: () => {},
    onHurt: () => {},
    onFootstep: () => {}, // (weight 0..1) each time a foot comes down in a stride
    onLand: () => {}, // (downward speed) at a touchdown
    onWorkStroke: () => {}, // (kind) each time the hoe bites, the seed flies, the sickle cuts
    onWorkDone: () => {}, // (kind) when the ridge is finished
    onWorkStopped: () => {}, // (kind) when a movement key calls him off a ridge before its end
    // the ground underfoot: the land, unless main.js lays something over it
    // (the miller's strip stands its ridges up off the ground). (x, z, fromY):
    // where there are floors one above another (floors.js — the university's
    // halls and bridges), fromY is the height he is felt for from — his feet
    groundAt: terrainHeight,
    // the drawn steps of a stair (floors.js stepAt: how far the tread at x, z stands above the slope he walks; null
    // off a stair): the animator sets each foot on its tread. The village has none (null)
    stepAt: null,
    // the walkable land: a circle he is kept inside (the village's, unless
    // main.js has taken him somewhere else)
    bound: { x: 0, z: 0, r: WORLD_RADIUS },
    // ledges: true where the ground can fall away from under him (a stair's
    // side, a landing's edge) — he drops off it instead of being set straight
    // down onto whatever is below. The village has none.
    ledges: false,
    // atEdge: true for a step in which he walked into the edge of the place (`bound`)
    atEdge: false,
    // sat at a desk (the university's classrooms): { x, z, y, facing } — the
    // chair's place, the floor's height and the way the desk faces (sitAtDesk)
    desk: null,
    desk01: 0, // eased: 0 standing → 1 sat on the chair
    // ---- water (CONFIG.swim): the university's pond under its falls, and its stream ----
    // (x, z) → the height of the water's surface there, or null where there is
    // none. main.js sets it from the place he is in; the village has none.
    waterAt: NO_WATER,
    waterY: null, // the surface where he is now (null: no water here)
    depth: 0, // how deep that water is about his feet: the surface less the ground under it (0: none)
    wading: false, // on his feet in water past his ankles: slowed, splashing, no roll
    swimming: false, // afloat (mode 'swim')
    under: false, // his head is under the surface: ducked (hold C), or gone in from a fall
    diving: false, // head first: in the air coming down into deep water, and the plunge after it
    // a place where no one fights (the university): no swing — the weapon rides
    // slung across his back instead (main.js sets it with the place)
    peaceful: false,
    // His body in the water, for playerAnim.js (as lie01 and restY are on the
    // cot): float01 how far the water (or a dive) holds him, 0 on his feet … 1;
    // tilt the body's pitch about the waist (rad: 0 upright, π/2 flat, π head
    // down); lift how far the waist rides above where it stands upright.
    float01: 0,
    tilt: 0,
    lift: 0,
    stroke01: 0, // swimming: 0 treading water … 1 stroking along
    crawl01: 0, // ...the crawl (Shift), rather than the breaststroke
    strokePhase: 0, // 0..1 through the stroke he is in (or the sweep of treading water)
    hoist: null, // climbing out onto a ledge (Space, swimming): { t 0..1, x0, y0, z0, x1, y1, z1, hands: [{x, y, z} ×2] }
    onSplash: () => {}, // (x, y, z, size 0..1) he went in, came down in water, broke the surface, waded a step
    onSwimStroke: () => {}, // (x, y, z, strength 0..1) each stroke stirring the surface: where, and how hard
    // wired up by later systems (stamina M5, combat M6)
    trySpend: () => true,
    tire: () => {}, // (whole points) the legs' toll on the stamina pool
    fatigue: 0, // the toll gathered so far, paid in whole points
    // a walk he takes on his own (spent for the day, the way home):
    // { points: [{x, z}...], i, onArrive } — the keys have no say meanwhile
    route: null,
    onAttackSwing: null, // called once at the active frame of a swing
    onActionBlocked: () => {},
    // gear he owns (main.js applies ownership on load and when it changes)
    attackDamage: CONFIG.player.attackDamage,
    attackReach: CONFIG.player.attackRange,
    setWeaponTier(t) {
      weaponTier = WEAPON_LOOKS[t] ? t : 0;
      m.weaponTiers.forEach((w, i) => (w.group.visible = i === weaponTier));
    },
    // the weapon hung on the rack at home: empty hands, and no swing
    unarmed: false,
    onUnarmed: () => {},
    setUnarmed(v) {
      player.unarmed = v;
      m.slot.visible = !v;
      m.back.visible = !v;
    },
    setEnabled(v) {
      enabled = v;
      if (!v) {
        keys.clear();
        pendingRollKey = null;
      }
    },
    isEnabled: () => enabled,
  };

  window.addEventListener('mousedown', (e) => {
    if (!enabled || e.button !== 0) return;
    if (document.pointerLockElement === null) return; // only when controlling the game
    startAttack();
  });

  // F swings too — for a laptop with no mouse, where a touchpad's click is
  // hard to reach mid-stride (and is often switched off while keys are down)
  window.addEventListener('keydown', (e) => {
    if (!enabled || e.code !== 'KeyF' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    startAttack();
  });

  function startAttack() {
    if (player.mode === 'sit') {
      standUp(); // a click by the fire only gets him to his feet
      return;
    }
    if (player.mode !== 'normal' || player.sit01 > 0) return; // not while still getting up (nor swimming)
    if (player.haul) return; // both hands are on the plough
    if (player.peaceful) {
      player.onActionBlocked('peace'); // no one fights here: the weapon stays on his back
      return;
    }
    // on a path, F may be more than a swing: a wizard's spark from the spellcaster
    // in his hand, a swordsman's cut made in the air (main.js: src/combat/arts.js)
    if (player.onAttack && player.onAttack()) return;
    if (player.unarmed) {
      player.onUnarmed();
      return;
    }
    if (!player.trySpend(CONFIG.stamina.attackCost)) {
      player.onActionBlocked('stamina');
      return;
    }
    // swings thrown in quick succession chain: chop, backhand, sweep, and
    // round again; a pause starts over with the chop. Looks only — every
    // swing costs, reaches and hits the same.
    player.swing = player.time - player.lastSwingAt < P.comboWindow ? (player.swing + 1) % 3 : 0;
    player.lastSwingAt = player.time;
    player.mode = 'attack';
    player.modeT = 0;
    player.swungThisAttack = false;
  }

  function startJump() {
    if (player.mode !== 'normal' || player.airborne || player.jumpIn > 0 || player.sit01 > 0 || player.haul) return;
    player.jumpIn = Math.max(P.jumpWindup, 1e-4); // update() springs the leap once the knees have loaded
  }

  // E on the cot: glide to the bed, lie back on the pillow, breathe.
  // main.js times the fade-out and ends the nap with respawn().
  function startSleep(bed) {
    if (player.mode === 'sleep') return;
    dropHaul();
    clearWater();
    player.route = null;
    player.sleepTarget = bed; // { x, z, y: mattress top (world), facing }
    player.mode = 'sleep';
    player.modeT = 0;
    player.vel.set(0, 0);
    player.vy = 0;
    player.airborne = false;
    player.jumpIn = 0;
    player.invulnerable = true; // nothing interrupts a tired peasant
  }

  function updateSleep(dt) {
    if (player.rising) {
      updateRise(dt);
      return;
    }
    const b = player.sleepTarget;

    // glide onto the cot; the animator is told a walking pace so the last
    // steps shuffle rather than sprint
    const k = 1 - Math.exp(-dt * 6);
    const dx = (b.x - player.pos.x) * k;
    const dz = (b.z - player.pos.z) * k;
    player.pos.x += dx;
    player.pos.z += dz;
    player.pos.y = terrainHeight(player.pos.x, player.pos.z);
    if (dt > 1e-4) player.vel.set(dx / dt, dz / dt).clampLength(0, 1.8);
    player.facing = lerpAngle(player.facing, b.facing, k);
    player.turnRate = 0;
    m.group.rotation.y = player.facing;

    // then lie back, eased, and settle the waist onto the mattress
    const lt = clamp((player.modeT - 0.4) / 0.6, 0, 1);
    player.lie01 = lt * lt * (3 - 2 * lt);
    player.restY = (b.y + 0.16 - player.pos.y) / player.bodyScale;
    m.weapon.visible = player.lie01 < 0.5; // the stick rests for the night too
  }

  // Up off the cot where it can be seen (the opening's waking — every other
  // rising happens behind a fade): the lying-back played the other way, as
  // he comes off the cot to stand at `spot` turned to `facing`. onUp is
  // called once he is on his feet.
  const RISE_TIME = 1.4;
  function startRise(spot, facing, onUp) {
    if (player.mode !== 'sleep' || player.rising) return;
    player.rising = { spot, facing, onUp, t: 0, from: { x: player.pos.x, z: player.pos.z, facing: player.facing } };
  }

  function updateRise(dt) {
    const r = player.rising;
    r.t += dt;
    const ease = (k) => k * k * (3 - 2 * k);
    const up = ease(clamp(r.t / (RISE_TIME * 0.7), 0, 1)); // sitting up...
    const off = ease(clamp((r.t - RISE_TIME * 0.3) / (RISE_TIME * 0.7), 0, 1)); // ...then off the cot
    player.lie01 = 1 - up;
    player.pos.x = r.from.x + (r.spot.x - r.from.x) * off;
    player.pos.z = r.from.z + (r.spot.z - r.from.z) * off;
    player.pos.y = terrainHeight(player.pos.x, player.pos.z);
    player.vel.set(0, 0);
    player.facing = lerpAngle(r.from.facing, r.facing, off);
    player.turnRate = 0;
    m.group.rotation.y = player.facing;
    m.weapon.visible = player.lie01 < 0.5; // the stick is taken up again
    if (r.t < RISE_TIME) return;
    player.rising = null;
    player.mode = 'normal';
    player.modeT = 0;
    player.invulnerable = false;
    player.lie01 = 0;
    r.onUp?.();
  }

  // Warming by the fire: stood still near it for CONFIG.player.sitDelay, he
  // sits down on the ground facing the flames (playerAnim.js draws the pose).
  // Any movement key, Space, C, a roll or a click stands him up again.
  function hearthDist() {
    const h = player.hearth;
    return h ? Math.hypot(player.pos.x - h.x, player.pos.z - h.z) : Infinity;
  }

  function startSit() {
    player.mode = 'sit';
    player.modeT = 0;
    player.vel.set(0, 0);
    player.jumpIn = 0;
    player.stillFor = 0;
  }

  function standUp() {
    if (player.mode === 'sit') player.mode = 'normal';
    player.stillFor = 0;
  }

  // sat down: settle a comfortable way back from the flames
  function updateSit(dt) {
    player.vel.set(0, 0);
    const h = player.hearth;
    const dx = player.pos.x - h.x;
    const dz = player.pos.z - h.z;
    const d = Math.hypot(dx, dz);
    if (d < P.sitSeat && d > 1e-3) {
      const to = d + (P.sitSeat - d) * (1 - Math.exp(-dt * 4)); // a shuffle back, not a slide
      player.pos.x = h.x + (dx / d) * to;
      player.pos.z = h.z + (dz / d) * to;
    }
  }

  // Field work (the miller's strip): he works his way along a ridge, a blow
  // of the hoe (tilling, weeding), a cast of the sowing hand or a cut of the
  // sickle (reaping), then a step on, and again, to the ridge's end. The tool
  // for the job takes the stick's place in the fist until it is done.
  const TOOL_FOR = { till: 'hoe', tend: 'hoe', reap: 'sickle', sow: 'seedlip' }; // seed is cast by hand, from the basket at his hip
  function takeUp(kind) {
    m.weapon.visible = kind === null; // null: the stick again
    for (const [name, tool] of Object.entries(m.tools)) tool.visible = TOOL_FOR[kind] === name;
  }

  // The plough (field.js): his hands take its handles and it goes before him
  // wherever he walks — slowly, turning like the cart it nearly is — until he
  // lets go. The stick is put away meanwhile; he cannot swing, leap or roll.
  function takeHaul(plough) {
    if (player.mode !== 'normal' || player.airborne || player.haul) return false;
    player.haul = plough;
    plough.take();
    player.vel.set(0, 0);
    takeUp('plough'); // no tool of his own: both hands are on it
    return true;
  }
  function dropHaul() {
    if (!player.haul) return;
    const plough = player.haul;
    player.haul = null;
    plough.rest();
    if (player.mode !== 'work') takeUp(null);
  }

  // Begin working along a line: from (from.x, from.z) to (to.x, to.z), turned
  // to `facing` all the while (toward the crown of the ridge he walks beside).
  // False if he is busy or in the air.
  // With the plough in hand the line is ploughed instead (`plough: true`):
  // no blows — he walks it at CONFIG.farm.ploughPace with the share in the
  // earth, first drawing the plough back to the line's start if he stands
  // further along it.
  function startWork(kind, from, to, facing, { plough = false } = {}) {
    if (player.mode !== 'normal' || player.airborne) return false;
    if (plough && !player.haul) return false;
    const len = Math.hypot(to.x - from.x, to.z - from.z);
    player.route = null;
    player.mode = 'work';
    player.modeT = 0;
    player.jumpIn = 0;
    player.work = { kind, ax: from.x, az: from.z, dx: (to.x - from.x) / (len || 1), dz: (to.z - from.z) / (len || 1), len, facing, strokes: 0, plough, backing: plough };
    takeUp(plough ? 'plough' : kind);
    return true;
  }

  // down tools, finished or not (the plough stays in his hands)
  function stopWork() {
    if (player.mode === 'work') player.mode = 'normal';
    player.work = null;
    if (player.haul) player.haul.working = false;
    takeUp(player.haul ? 'plough' : null);
  }

  // His height and age (the save's `looks`: state.js heroLooks), worn by the
  // figure (playerMesh.js applyLooks). Looks only: his footprint, pace,
  // reach and stamina are what they always were.
  player.setLooks = function setLooks(looks) {
    const look = applyLooks(m, looks);
    player.bodyScale = look.scale;
    return look;
  };
  player.look = () => m.look;

  // A chair at a desk (the university's classrooms): he steps round to it and
  // sits — upright, forearms on the desk, eyes to the front. `seat` is
  // { x, z, y: the floor's height, facing }. Nothing moves him from it but a
  // movement key or leaveDesk(); main.js withholds the keys through a lesson.
  const DESK_DOWN = 0.55; // seconds onto the chair
  const DESK_UP = 0.35; // ...and up off it
  const DESK_HIPS = 0.26; // his hips above the floor, sat at a desk (playerAnim.js DESK), at the height the figure is built
  // (`seat.hips`, optional — Martia's chairs and benches, 2026-12-07: his hips that high above seat.y, whatever his
  // height, instead of the university chair's own rule below. The university never gives it.)
  player.sitAtDesk = function sitAtDesk(seat) {
    if (player.mode !== 'normal' || player.airborne || player.haul) return false;
    player.route = null;
    player.desk = seat;
    player.mode = 'desk';
    player.modeT = 0;
    player.vel.set(0, 0);
    player.jumpIn = 0;
    player.crouching = false;
    return true;
  };
  player.leaveDesk = function leaveDesk() {
    if (player.mode !== 'desk') return;
    player.mode = 'normal';
    player.modeT = 0;
    player.desk = null;
    m.weapon.visible = true;
  };
  function updateDesk(dt) {
    const d = player.desk;
    const k = 1 - Math.exp(-dt * 7);
    const dx = (d.x - player.pos.x) * k;
    const dz = (d.z - player.pos.z) * k;
    player.pos.x += dx;
    player.pos.z += dz;
    // the chair's seat is a man's height: a small man is lifted onto it (his
    // feet hang), a tall one sits lower and his feet find the floor
    if (d.hips === undefined) player.pos.y = d.y + DESK_HIPS * (1 - player.bodyScale) * player.desk01;
    else player.pos.y = d.y + (d.hips - DESK_HIPS * player.bodyScale) * player.desk01;
    player.vy = 0;
    player.airborne = false;
    if (dt > 1e-4) player.vel.set(dx / dt, dz / dt).clampLength(0, 1.4); // the last steps shuffle
    if (player.modeT > 0.3) player.vel.set(0, 0);
    player.facing = lerpAngle(player.facing, d.facing, k);
    player.turnRate = 0;
    m.group.rotation.y = player.facing;
    player.desk01 = Math.min(1, player.desk01 + dt / DESK_DOWN);
    m.weapon.visible = player.desk01 < 0.5; // the stick is set down by the chair
  }

  function startRoll(dirX, dirZ) {
    if (player.mode !== 'normal' || player.airborne || player.sit01 > 0 || player.haul) return;
    if (player.wading) return; // no tumbling through water
    if (!player.trySpend(CONFIG.stamina.dodgeCost)) {
      player.onActionBlocked('stamina');
      return;
    }
    player.mode = 'roll';
    player.modeT = 0;
    player.invulnerable = true;
    player.rollDir = { x: dirX, z: dirZ };
  }

  // Still inside something solid, by more than a hair, after the push-out? (Pushed out
  // of one thing and into another: a place between two things too narrow for him.)
  function jammed(colliders, p = player.pos) {
    const r = RADIUS - 0.05;
    for (const c of colliders) {
      if (!reaches(c, p.y, p.h)) continue;
      if (c.r !== undefined) {
        if (Math.hypot(p.x - c.x, p.z - c.z) < c.r + r) return true;
      } else if (c.cos !== undefined) {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        if (Math.abs(dx * c.cos - dz * c.sin) < c.halfX + r && Math.abs(dx * c.sin + dz * c.cos) < c.halfZ + r) return true;
      } else if (p.x > c.minX - r && p.x < c.maxX + r && p.z > c.minZ - r && p.z < c.maxZ + r) return true;
    }
    return false;
  }

  // How much room there is over his head where he stands and a step ahead of him (Infinity: nothing low hangs
  // over him), from `overheads` — and so how far he must stoop (0..1 of a crouch), the hat taken off when stooping
  // will not bring it under.
  function roomOver(x, z, feet) {
    let room = Infinity;
    for (const b of player.overheads) {
      if (feet > b.top - 0.3) continue; // (on it, or above it: not over him)
      if (x < b.minX - HEAD_R || x > b.maxX + HEAD_R || z < b.minZ - HEAD_R || z > b.maxZ + HEAD_R) continue;
      room = Math.min(room, b.top - feet);
    }
    return room;
  }
  function duckUnder() {
    if (!player.overheads.length || player.mode === 'sleep' || player.mode === 'desk' || player.mode === 'ride' || player.swimming) {
      player.hatOff = false;
      return 0;
    }
    const p = player.pos;
    const ax = p.x + player.vel.x * 0.3; // (a step ahead, on the ground there: a stair down brings him lower)
    const az = p.z + player.vel.y * 0.3;
    const room = Math.min(roomOver(p.x, p.z, p.y), roomOver(ax, az, player.groundAt(ax, az, p.y)));
    if (room === Infinity) {
      player.hatOff = false;
      return 0;
    }
    const drop = DUCK_DROP * (player.bodyScale || 1);
    const hatted = player.headTop > player.bareTop + 0.01;
    // off it comes when stooping will not bring it under, and it stays off until there is room for it again
    player.hatOff = hatted && (player.headTop + 0.02 - room > drop || (player.hatOff && player.headTop + 0.1 > room));
    const top = player.hatOff ? player.bareTop : player.headTop;
    return clamp((top + 0.02 - room) / drop, 0, 1);
  }

  // colliders are circles {x, z, r} (trees, rocks), axis-aligned rects
  // {minX, maxX, minZ, maxZ} (hovel walls, furniture) or rects turned on the
  // map {x, z, halfX, halfZ, cos, sin} (the neighbours' houses — cottage.js
  // turnedRect). Being pushed out of one also takes away the speed that was
  // carrying him into it, so he slides along a wall and stops against it
  // instead of running on the spot. (p, radius: another circle put out of
  // them instead of his own — the plough's, resolveHaul.)
  function resolveCollisions(colliders, p = player.pos, radius = RADIUS) {
    const v = player.vel; // Vector2: y holds z
    for (const c of colliders) {
      // a wall below his floor or above his head (floors.js). p.h: how tall what is put out is, from p.y up —
      // a man (none given: floors.js BODY_HEIGHT), or a horse with him up (the ride's probes: a lintel stops her)
      if (!reaches(c, p.y, p.h)) continue;
      if (c.r !== undefined) {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const minDist = c.r + radius;
        const d2 = dx * dx + dz * dz;
        if (d2 < minDist * minDist && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const nz = dz / d;
          p.x = c.x + nx * minDist;
          p.z = c.z + nz * minDist;
          const into = v.x * nx + v.y * nz;
          if (into < 0) {
            v.x -= nx * into;
            v.y -= nz * into;
          }
        }
      } else if (c.cos !== undefined) {
        // a turned rect: seen in its own frame it is an upright one about the origin
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const u = dx * c.cos - dz * c.sin;
        const w = dx * c.sin + dz * c.cos;
        const hu = c.halfX + radius;
        const hw = c.halfZ + radius;
        if (u > -hu && u < hu && w > -hw && w < hw) {
          // out through the nearest face; (nu, nw) is that face's outward normal
          let nu = 0;
          let nw = 0;
          if (hu - Math.abs(u) < hw - Math.abs(w)) nu = u < 0 ? -1 : 1;
          else nw = w < 0 ? -1 : 1;
          const pu = nu ? nu * hu : u;
          const pw = nw ? nw * hw : w;
          p.x = c.x + pu * c.cos + pw * c.sin;
          p.z = c.z - pu * c.sin + pw * c.cos;
          const nx = nu * c.cos + nw * c.sin;
          const nz = -nu * c.sin + nw * c.cos;
          const into = v.x * nx + v.y * nz;
          if (into < 0) {
            v.x -= nx * into;
            v.y -= nz * into;
          }
        }
      } else {
        const minX = c.minX - radius;
        const maxX = c.maxX + radius;
        const minZ = c.minZ - radius;
        const maxZ = c.maxZ + radius;
        if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
          // push out along the axis of least penetration
          const toMinX = p.x - minX;
          const toMaxX = maxX - p.x;
          const toMinZ = p.z - minZ;
          const toMaxZ = maxZ - p.z;
          const least = Math.min(toMinX, toMaxX, toMinZ, toMaxZ);
          if (least === toMinX) {
            p.x = minX;
            v.x = Math.min(v.x, 0);
          } else if (least === toMaxX) {
            p.x = maxX;
            v.x = Math.max(v.x, 0);
          } else if (least === toMinZ) {
            p.z = minZ;
            v.y = Math.min(v.y, 0);
          } else {
            p.z = maxZ;
            v.y = Math.max(v.y, 0);
          }
        }
      }
    }
    const B = player.bound;
    if (B.clamp) {
      // a land of more than one round (the village, the road and Martia's Foregate: realm.js): it says where its edge is
      const e = B.clamp(p);
      if (e) {
        p.x = e.x;
        p.z = e.z;
        const out = v.x * e.nx + v.y * e.nz;
        if (out > 0) {
          if (p === player.pos) player.atEdge = true;
          v.x -= e.nx * out;
          v.y -= e.nz * out;
        }
      }
      return;
    }
    const bx = p.x - B.x;
    const bz = p.z - B.z;
    const r = Math.hypot(bx, bz);
    if (r > B.r) {
      p.x = B.x + (bx * B.r) / r;
      p.z = B.z + (bz * B.r) / r;
      const out = (v.x * bx + v.y * bz) / r;
      if (out > 0) {
        if (p === player.pos) player.atEdge = true; // walking into the edge of the world: main.js takes him on down the road
        v.x -= (bx / r) * out;
        v.y -= (bz / r) * out;
      }
    }
  }

  // The plough in his hands bumps what it meets: each of its probes (a circle
  // ahead of him, along his facing) is put out of whatever it has entered, and
  // he is moved by as much — so a fence stops the plough, and turning it into
  // a wall shoves him off instead.
  // (one probe, shared by the plough and the ride: each sets its y — the height it is felt at — and h, how tall
  // it stands: the plough's is a man's, so floors.js's own; a horse's with him up is RIDE_BODY)
  const probe = { x: 0, z: 0, y: 0, h: undefined };
  function resolveHaul(colliders) {
    const sin = Math.sin(player.facing);
    const cos = Math.cos(player.facing);
    probe.y = player.pos.y;
    probe.h = undefined;
    for (const { d, r } of player.haul.probes) {
      probe.x = player.pos.x + sin * d;
      probe.z = player.pos.z + cos * d;
      const x0 = probe.x;
      const z0 = probe.z;
      resolveCollisions(colliders, probe, r);
      player.pos.x += probe.x - x0;
      player.pos.z += probe.z - z0;
    }
  }

  // Finite push, finite grip: velocity moves toward what is wanted at `rate`
  // units/s² and no faster. A sprint takes a moment to wind up, a stop slides
  // a step, and a hard turn is carved rather than snapped.
  function steer(wantX, wantZ, rate, dt) {
    const dx = wantX - player.vel.x;
    const dz = wantZ - player.vel.y; // Vector2.y holds z
    const gap = Math.hypot(dx, dz);
    const reach = rate * dt;
    if (gap <= reach) {
      player.vel.set(wantX, wantZ);
    } else {
      player.vel.x += (dx / gap) * reach;
      player.vel.y += (dz / gap) * reach;
    }
  }

  // ---------- water (CONFIG.swim) ----------
  // player.waterAt names the surface wherever there is water (the university's
  // pond and its stream; the village has none, and none of this runs there).
  // On his feet in it past his ankles he wades — slower the deeper, splashing,
  // no roll. Out of his depth he swims (mode 'swim'): afloat, head and
  // shoulders out, steering as on land but turning slowly and gliding on;
  // the breaststroke, or the crawl with Shift; treading water when still.
  // Hold C and he ducks under, for as long as his breath lasts. Space climbs
  // out onto a ledge just ahead of him. Coming down into deep water is no
  // landing: he goes in with a splash, plunges under (the further he fell, the
  // deeper), and bobs up. From high enough, or leaping off a ledge toward it,
  // he goes in head first. No stamina is spent in the water and nothing is
  // swung there.
  let plunging = false; // gone in from a fall and still going down: the water slowing him
  let plungeK = 0; // ...how fast it slows him (per second): his speed going in over how deep he will go
  let duck01 = 0; // eased: 0 afloat … 1 ducked under
  let underT = 0; // seconds his head has been under this time
  let mustBreathe = false; // under too long: up he comes, and C must be let go before he can duck again
  const headProbe = { x: 0, y: 0, z: 0 }; // where his head end reaches, lying along the water (updateSwim)
  let airFrom = 0; // the height his feet left the ground from (a leap or a step off an edge)
  let leapt = false; // ...and whether it was a leap (Space) rather than a step

  // forget the water: on his feet, dry (respawn, the cot)
  function clearWater() {
    player.swimming = player.wading = player.under = player.diving = false;
    player.float01 = player.tilt = player.lift = player.stroke01 = player.crawl01 = 0;
    player.hoist = null;
    player.waterY = null;
    player.depth = 0;
    plunging = mustBreathe = leapt = false;
    duck01 = underT = 0;
  }

  // How far above his frame (pos.y) the lowest of him reaches as he lies in
  // the water now (negative: below it) — the soles upright, the fingertips
  // head first, the body's own depth lying flat. Nothing of him goes through
  // the bottom, and a dive goes in when this touches the surface.
  function lowestAbove() {
    const c = Math.cos(player.tilt);
    return RIG.waist + player.lift + Math.min(HEAD_END * c, -FEET_END * c) - GIRTH * Math.abs(Math.sin(player.tilt));
  }

  // Where his fall will bring him down, followed along its arc: into water
  // (how deep there), or onto the ground.
  function comingDownIn() {
    let x = player.pos.x;
    let y = player.pos.y;
    let z = player.pos.z;
    let vy = player.vy;
    const STEP = 0.04;
    for (let i = 0; i < 75; i++) {
      vy -= P.gravity * STEP;
      x += player.vel.x * STEP;
      y += vy * STEP;
      z += player.vel.y * STEP;
      const ground = player.groundAt(x, z, y);
      const s = player.waterAt(x, z);
      if (s !== null && s !== undefined && s > ground && y <= s) return { water: true, surf: s, depth: s - ground };
      if (y <= ground) return { water: false };
    }
    return { water: false };
  }

  // In the air with water about: head first if it is deep where he will come
  // down and he fell from high enough (or leapt off a ledge toward it) — his
  // body turned along the way he is falling — else feet first, upright.
  function airOverWater(dt) {
    const land = comingDownIn();
    const drop = land.water ? airFrom - land.surf : 0;
    player.diving = land.water && land.depth >= S.diveDepth && (drop >= S.diveHeight || (leapt && drop >= S.diveFromLedge));
    if (player.diving) {
      const ahead = Math.max(0, player.vel.x * Math.sin(player.facing) + player.vel.y * Math.cos(player.facing));
      const along = Math.atan2(ahead, player.vy); // 0 rising straight up … π falling straight down
      player.tilt = toward(player.tilt, clamp(along, 0.35, 2.95), 5.5, dt);
      player.float01 = toward(player.float01, 1, 10, dt);
    } else {
      player.tilt = toward(player.tilt, 0, 6, dt);
      player.float01 = toward(player.float01, 0, 6, dt);
    }
    player.lift = toward(player.lift, 0, 6, dt);
  }

  // Down into deep water from a fall: a splash as big as he came in fast, and
  // a plunge under that the water slows to nothing (never through the bottom).
  function goIn(surf) {
    const speed = Math.hypot(player.vy, player.vel.x, player.vel.y);
    player.onSplash(player.pos.x, surf, player.pos.z, clamp(speed / 20, 0.12, 1));
    player.mode = 'swim';
    player.modeT = 0;
    player.swimming = true;
    player.wading = false;
    player.airborne = false;
    player.jumpIn = 0;
    player.crouching = false;
    leapt = false;
    const reach = Math.min(S.plunge.base + S.plunge.perSpeed * -player.vy, S.plunge.max);
    plunging = player.vy < -0.8;
    plungeK = -player.vy / Math.max(reach, 0.2);
    if (!plunging) player.diving = false;
    player.vel.multiplyScalar(0.5); // the water takes most of his way
    underT = 0;
    mustBreathe = false;
  }

  // Out of his depth on foot (walked in, or stepped off an edge under the water): afloat
  function startSwim() {
    player.mode = 'swim';
    player.modeT = 0;
    player.swimming = true;
    player.wading = false;
    player.crouching = false;
    player.jumpIn = 0;
    player.vy = 0;
    plunging = false;
    underT = 0;
  }

  // On his feet again where the bottom has come up under him (or climbed out
  // onto a ledge): his frame set on the ground, and the body eased up onto it
  function standFromWater(groundY) {
    player.mode = 'normal';
    player.modeT = 0;
    player.swimming = player.under = player.diving = false;
    plunging = false;
    player.hoist = null;
    if (groundY > player.pos.y) anim.settle(groundY - player.pos.y);
    player.pos.y = groundY;
    player.vy = 0;
    player.airborne = false;
  }

  // Swum beyond the water's edge (the water has no surface here): on his feet,
  // or falling to whatever is under him
  function leaveWater() {
    player.mode = 'normal';
    player.modeT = 0;
    player.swimming = player.under = player.diving = false;
    plunging = false;
    player.hoist = null;
    player.waterY = null;
    player.depth = 0;
    player.vy = Math.min(player.vy, 0);
  }

  // is a man standing at (x, z) on footing y stood inside a wall?
  function blockedAt(x, z, y, colliders) {
    const r = RADIUS * 0.8;
    for (const c of colliders) {
      if (!reaches(c, y)) continue;
      if (c.r !== undefined) {
        if (Math.hypot(x - c.x, z - c.z) < c.r + r) return true;
      } else if (c.cos !== undefined) {
        const dx = x - c.x;
        const dz = z - c.z;
        if (Math.abs(dx * c.cos - dz * c.sin) < c.halfX + r && Math.abs(dx * c.sin + dz * c.cos) < c.halfZ + r) return true;
      } else if (x > c.minX - r && x < c.maxX + r && z > c.minZ - r && z < c.maxZ + r) {
        return true;
      }
    }
    return false;
  }

  // Space, swimming: out onto a ledge or a step just ahead whose top is near
  // the surface (no higher than CONFIG.swim.hoistReach above it) — his hands
  // on its edge, a press, a knee up — or, with none there, a kick up.
  function swimSpace(colliders) {
    if (player.hoist || plunging) return;
    const surf = player.waterY;
    if (surf === null) return;
    if (!player.under) {
      const sin = Math.sin(player.facing);
      const cos = Math.cos(player.facing);
      for (const d of [0.45, 0.7, 0.95, 1.2]) { // (stroking up to a wall, his head keeps him a body's reach off it)
        const ex = player.pos.x + sin * d;
        const ez = player.pos.z + cos * d;
        const top = player.groundAt(ex, ez, surf + S.hoistReach - 0.45);
        if (top < surf - 0.3 || top > surf + S.hoistReach) continue;
        const wet = player.waterAt(ex, ez);
        if (wet !== null && wet !== undefined && wet - top > S.wadeDepth) continue; // still water there, not a ledge
        // where he will stand: a little further on, on the same footing
        let tx = ex + sin * 0.4;
        let tz = ez + cos * 0.4;
        let ty = player.groundAt(tx, tz, top);
        if (Math.abs(ty - top) > 0.3) {
          tx = ex;
          tz = ez;
          ty = top;
        }
        if (blockedAt(tx, tz, ty, colliders)) continue;
        // his hands on the edge, a shoulder's width apart (side 0 is his -x, to his left)
        const hx = player.pos.x + sin * (d - 0.05);
        const hz = player.pos.z + cos * (d - 0.05);
        const hands = [
          { x: hx - cos * 0.24, y: top + 0.04, z: hz + sin * 0.24 },
          { x: hx + cos * 0.24, y: top + 0.04, z: hz - sin * 0.24 },
        ];
        player.hoist = { t: 0, x0: player.pos.x, y0: player.pos.y, z0: player.pos.z, x1: tx, y1: ty, z1: tz, hands };
        player.vel.set(0, 0);
        player.vy = 0;
        player.onSplash(player.pos.x, surf, player.pos.z, 0.25);
        return;
      }
    }
    player.vy += 1.6; // nothing to climb onto: a kick up, and down he settles again
  }

  // Climbing out: up on his hands first, then a knee over onto the ledge
  function updateHoist(dt) {
    const h = player.hoist;
    h.t = Math.min(1, h.t + dt / S.hoistTime);
    const up = smooth(h.t, 0, 0.7);
    const over = smooth(h.t, 0.4, 1);
    player.pos.x = h.x0 + (h.x1 - h.x0) * over;
    player.pos.z = h.z0 + (h.z1 - h.z0) * over;
    player.pos.y = h.y0 + (h.y1 - h.y0) * up + 0.12 * Math.sin(Math.PI * over); // over the edge, not through it
    player.vel.set(0, 0);
    player.vy = 0;
    player.tilt = toward(player.tilt, h.t < 0.6 ? 0.45 : 0, 8, dt);
    player.lift = toward(player.lift, 0, 8, dt);
    player.stroke01 = toward(player.stroke01, 0, 8, dt);
    player.crawl01 = toward(player.crawl01, 0, 8, dt);
    player.under = false;
    player.turnRate = 0;
    m.group.rotation.y = player.facing;
    if (h.t >= 1) {
      standFromWater(h.y1);
      player.waterY = null;
      player.depth = 0;
    }
  }

  // Afloat: steered as on land but slowly round, gliding on; the stroke's
  // rhythm; held up at the surface, or under it while C is held; finding his
  // feet where it shallows.
  function updateSwim(dt, dirX, dirZ, len, fast, ducking, colliders) {
    stowWeapon('back');
    player.swimming = true;
    player.wading = false;
    player.slope.x = player.slope.z = 0;
    if (player.hoist) {
      updateHoist(dt);
      return;
    }
    // a walk he was set on ends here: no turning on the spot to face a way in the water
    if (player.route?.turning) {
      const r = player.route;
      player.route = null;
      r.onArrive();
    }
    const facingWas = player.facing;

    // turning: toward where he is steered, no faster than the water lets him
    const off = len > 0 ? angleTo(Math.atan2(dirX, dirZ)) : 0;
    player.facing += clamp(off * (1 - Math.exp(-dt * 5)), -S.turn * dt, S.turn * dt);
    const stroking = len > 0 && !plunging;
    player.stroke01 = toward(player.stroke01, stroking ? 1 : 0, stroking ? 4 : 2, dt);
    player.crawl01 = toward(player.crawl01, stroking && fast && duck01 < 0.5 ? 1 : 0, 4, dt); // under the water it is the breaststroke
    const crawling = player.crawl01 > 0.5;

    // the stroke's rhythm: each breaststroke, each arm of the crawl, each sweep treading water
    const period = stroking ? (crawling ? S.crawlTime : S.strokeTime) : S.treadTime;
    const beats = stroking && crawling ? 2 : 1;
    const ph = player.strokePhase + dt / period;
    const stroked = Math.floor(ph * beats) !== Math.floor(player.strokePhase * beats);
    player.strokePhase = ph % 1;

    // he swims the way he faces: turned far from where he is steered, he mostly turns
    const fx = Math.sin(player.facing);
    const fz = Math.cos(player.facing);
    if (plunging) {
      player.vel.multiplyScalar(Math.exp(-3 * dt));
    } else {
      const ahead = clamp((Math.cos(off) + 0.35) / 1.35, 0, 1);
      // a breaststroke pushes him on at its kick and lets him slow at its recovery; the crawl is steady
      const surge = crawling ? 1 : 1 + S.surge * Math.cos(TAU * (player.strokePhase - 0.7));
      const pace = stroking ? (crawling ? S.fastSpeed : S.speed) * ahead * surge : 0;
      const along = player.vel.x * fx + player.vel.y * fz;
      steer(fx * pace, fz * pace, pace > along ? S.accel : S.brake, dt);
    }
    player.pos.x += player.vel.x * dt;
    player.pos.z += player.vel.y * dt;
    resolveCollisions(colliders);
    // lying along the water his head reaches out ahead of where he floats: it
    // is stopped by a wall too, and he with it (as the plough is, resolveHaul)
    const reach = HEAD_END * 0.85 * Math.sin(player.tilt);
    if (reach > 0.2) {
      headProbe.x = player.pos.x + fx * reach;
      headProbe.z = player.pos.z + fz * reach;
      headProbe.y = player.pos.y;
      const x0 = headProbe.x;
      const z0 = headProbe.z;
      resolveCollisions(colliders, headProbe, 0.25);
      player.pos.x += headProbe.x - x0;
      player.pos.z += headProbe.z - z0;
    }
    const px = player.pos.x;
    const pz = player.pos.z;
    const surf = player.waterAt(px, pz);
    if (surf === null || surf === undefined) {
      leaveWater();
      return;
    }
    // the bottom under him (a step just under the surface counts: he can stand on it)
    const ground = player.groundAt(px, pz, surf - 0.5);
    player.waterY = surf;
    player.depth = Math.max(0, surf - ground);

    // ducked under while C is held, until his breath runs out (counted from when his head went under)
    if (!ducking) mustBreathe = false;
    if (player.under) {
      underT += dt;
      if (underT >= S.underMax - 0.9) mustBreathe = true; // (rising takes a moment: his head is up by underMax)
    } else {
      underT = 0;
    }
    const goUnder = ducking && !mustBreathe && !plunging;
    duck01 = toward(duck01, goUnder ? 1 : 0, goUnder ? 3 : 2.5, dt);

    // how he lies in the water: upright treading, the breaststroke's long
    // slant, the crawl nearly flat, and flat under the surface ducked
    let tiltTo = 0.12 + (1.2 + 0.22 * player.crawl01 - 0.12) * player.stroke01;
    let liftTo = (0.35 + 0.08 * player.crawl01) * player.stroke01;
    tiltTo += (1.35 - tiltTo) * duck01;
    liftTo += (0.3 - liftTo) * duck01;
    player.tilt = toward(player.tilt, tiltTo, plunging ? 1.2 : 3, dt); // the plunge keeps the way he went in
    player.lift = toward(player.lift, liftTo, 3, dt);
    player.float01 = toward(player.float01, 1, 8, dt);

    // up and down: the plunge slowed by the water, then borne up to float (and
    // a bob as he treads); under, held down there
    if (plunging) {
      player.vy *= Math.exp(-plungeK * dt);
      if (player.vy > -0.8) {
        plunging = false;
        player.diving = false;
      }
    } else {
      const bob = 0.03 * Math.sin(TAU * player.strokePhase) * (1 - player.stroke01);
      const floatY = surf - S.float - S.underDepth * duck01 + bob;
      const W = 3.2;
      player.vy += (W * W * (floatY - player.pos.y) - 2 * 0.62 * W * player.vy) * dt;
      player.vy = clamp(player.vy, -3, 3.5);
    }
    player.pos.y += player.vy * dt;
    // the bottom under all of him: where he lies along the water his head end
    // and his feet are a body's length apart, and a shelving bank rises under
    // one before the other
    const c = Math.cos(player.tilt);
    const s = Math.sin(player.tilt);
    const waist = RIG.waist + player.lift;
    const headAt = (HEAD_END + 0.15) * s; // (a stroke reaches a little past where the fingertips lie in a dive)
    const feetAt = FEET_END * s;
    const handsAt = 0.75 * s; // ...and his hands sweep out wide either side, ahead of his shoulders
    const handsUp = waist + 0.75 * c - GIRTH * Math.abs(s);
    const bottom = (x, z) => player.groundAt(x, z, surf - 0.5);
    const floor = Math.max(
      ground + 0.1 - lowestAbove(),
      bottom(px + fx * headAt, pz + fz * headAt) + 0.25 - (waist + HEAD_END * c),
      bottom(px - fx * feetAt, pz - fz * feetAt) + 0.25 - (waist - FEET_END * c),
      bottom(px + fx * handsAt + fz * 0.6, pz + fz * handsAt - fx * 0.6) + 0.2 - handsUp,
      bottom(px + fx * handsAt - fz * 0.6, pz + fz * handsAt + fx * 0.6) + 0.2 - handsUp
    );
    if (player.pos.y < floor) {
      player.pos.y = floor; // the bottom: nothing of him goes through it
      if (player.vy < 0) player.vy = 0;
      if (plunging) {
        plunging = false;
        player.diving = false;
      }
    }

    // his head under the water, or back up out of it (a little splash as it breaks the surface)
    const headY = player.pos.y + RIG.waist + player.lift + HEAD_UP * Math.cos(player.tilt);
    const under = headY < surf - 0.12;
    if (under !== player.under && !plunging) player.onSplash(px + fx * 0.4, surf, pz + fz * 0.4, 0.18);
    player.under = under;
    if (stroked && !under) {
      const speed = Math.hypot(player.vel.x, player.vel.y);
      const strength = stroking ? clamp(0.45 + 0.4 * speed / S.speed, 0.3, 1) : 0.25;
      player.onSwimStroke(px + fx * 0.55, surf, pz + fz * 0.55, strength);
    }

    // where it shallows under him he finds his feet
    if (!plunging && duck01 < 0.3 && surf - ground < S.standDepth && player.vy > -1) standFromWater(ground);

    player.turnRate = dt > 1e-4 ? (player.facing - facingWas) / dt : 0;
    m.group.rotation.y = player.facing;
  }

  player.takeDamage = function takeDamage(amount, srcX, srcZ) {
    if (player.invulnerable || player.ghost || player.hp <= 0 || player.riding) return; // (a rat nips at the hooves of a mounted man, and gets nowhere)
    if (player.aloft || player.unseen) return; // (in the air, out of every reach — or in a body that is not his)
    // his path's outfit turns part of every blow aside, and a wizard's ward more of it
    amount *= (1 - player.armor) * (1 - player.guard);
    player.hp = Math.max(0, player.hp - amount);
    if (player.hp < 0.05) player.hp = 0; // (a sliver of a point is no life at all)
    player.lastHurtAt = player.time;
    const dx = player.pos.x - srcX;
    const dz = player.pos.z - srcZ;
    const d = Math.hypot(dx, dz) || 1;
    player.vel.x += (dx / d) * 5;
    player.vel.y += (dz / d) * 5;
    anim.reel(dx / d, dz / d, player.facing, player.vel);
    flash(m.group);
    player.onHurt();
    player.onHpChange(player.hp, player.maxHp);
    standUp(); // a bite gets him off the ground
    if (player.hp === 0) {
      stopWork(); // a dead man finishes no ridge
      dropHaul();
      player.onDeath();
    }
  };

  // ---------- on horseback (2026-12-03) ----------
  // He sits his horse astride (`steed`: main.js's horse in the world — its
  // horse.js body, where it stands and which way it faces, its pace, and
  // step(dt), which carries the body to where this leaves it). Riding, the keys
  // steer the horse, not him: it turns toward where they point no faster than
  // it can (CONFIG.travel.ride.turn, the slower the faster it goes), gathers
  // pace to a canter (a movement key), a gallop (Shift) or a walk (C held),
  // eases off when they are let go, and reins back when the way asked lies
  // well behind it. It bumps what it meets by three circles along its length
  // (HORSE.collide), and the land's edge stops it as it stops a man (atEdge is
  // set as for a man). His own place is the saddle's: his hips on its seat,
  // carried with its rise, sway and roll (horse.js `saddle`). Every pace ridden
  // costs the stamina a pace walked does — the horse buys time, never stamina.
  // No swing, leap or roll from the saddle, and nothing bites a mounted man.
  const RD = CONFIG.travel.ride;
  const HIP_UP = RIG.waist + RIG.pelvis; // his hip joints above his soles, stood tall
  const MOUNT_TIME = 0.5; // seconds up into the saddle, or down out of it
  const RIDE_TOLL = CONFIG.stamina.walkDrain / P.walkSpeed; // stamina a pace, ridden or walked
  // (Martia, CORE-body 2026-12-07) how tall a horse with him up stands, for floors.js `reaches`: a lintel a man
  // walks under (y0 2.2) stops her. And no hop of hers is longer than HOP, so a gallop at a long frame cannot pass
  // through a wall thinner than her (a room's 0.3): ceil(|speed|·dt / HOP) hops a step, each put out of what it met.
  const RIDE_BODY = 2.6;
  const HOP = 0.28;
  const PACE_REIN = RD.brake * 4; // how fast she is reined in to a pace cap she is over (a gallop through a gate: ~0.2 s)
  player.riding = null; // the steed he sits, while he rides
  // the most pace she may have (null: none) — Martia's streets hold her to a trot (the glue sets it while the city
  // holds him, and lifts it on the racecourse). Read once a ride step.
  player.paceCap = null;
  player.spurring = false; // this step: he asked her for a gallop (Shift, a way given, in the saddle) — the city's guard hears it
  player.ride01 = 0; // 0 on his feet … 1 sat in the saddle (playerAnim.js)
  let mountFrom = null; // { x, y, z } where he stood as he went up (the climb is eased from it)
  let dismountTo = null; // { x, z } where he will stand once down, while he gets down
  let rideClock = 0; // seconds since he went up, or since he began to get down
  let rideColliders = [];
  const seatAt = { x: 0, y: 0, z: 0 };

  // where his hips go on the saddle now, in the world (into seatAt)
  const LEVEL_SADDLE = { lift: 0, sway: 0, surge: 0, pitch: 0, roll: 0 }; // (a horse that tells no saddle: as he stands)
  function saddleAt(s) {
    const sd = s.body.saddle ?? LEVEL_SADDLE;
    const sin = Math.sin(s.facing);
    const cos = Math.cos(s.facing);
    const p = s.pitch ?? 0;
    const lz = HORSE.seat.y * Math.sin(p) + (HORSE.seat.z + sd.surge) * Math.cos(p);
    const ly = HORSE.seat.y * Math.cos(p) - (HORSE.seat.z + sd.surge) * Math.sin(p) + sd.lift;
    seatAt.x = s.x + sd.sway * cos + lz * sin;
    seatAt.z = s.z - sd.sway * sin + lz * cos;
    seatAt.y = s.y + ly - HIP_UP * player.bodyScale; // his frame's foot, under hips on the seat
    return seatAt;
  }

  // up into the saddle, from where he stands beside it
  player.mount = function mount(steed) {
    if (player.mode !== 'normal' || player.airborne || player.haul || player.swimming || player.riding) return false;
    player.route = null;
    player.riding = steed;
    steed.rider = player;
    steed.speed = 0;
    steed.turn = 0;
    player.mode = 'ride';
    player.modeT = 0;
    player.vel.set(0, 0);
    player.jumpIn = 0;
    player.crouching = false;
    pendingRollKey = null;
    mountFrom = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
    dismountTo = null;
    rideClock = 0;
    stowWeapon('back');
    return true;
  };

  // down out of the saddle (main.js: E, a journey, the walk home spent): he
  // reins in first, then gets down on the near side — or the off side, if a
  // wall stands on the near. atOnce: down where he is, no reining in, no climb
  // (a fade covers it).
  player.dismount = function dismount({ atOnce = false } = {}) {
    const s = player.riding;
    if (!s) return;
    const spot = sideOf(s);
    if (atOnce) {
      leaveSaddle(spot);
      return;
    }
    if (!dismountTo) {
      dismountTo = spot;
      rideClock = -1; // (counted from when he has reined in)
    }
  };
  player.gettingDown = () => !!dismountTo;

  // horse and rider stood at a WORLD mark { x, z, facing }, facing along it, at a stand (Martia: the racecourse's
  // start — martia.js ctx.ride.placeAt). Only while he sits her: false when he does not (or is getting down).
  player.placeRide = function placeRide(mark) {
    const s = player.riding;
    if (!s || dismountTo || !mark || !Number.isFinite(mark.x) || !Number.isFinite(mark.z)) return false;
    s.x = mark.x;
    s.z = mark.z;
    if (Number.isFinite(mark.facing)) s.facing = mark.facing;
    s.speed = 0;
    s.turn = 0;
    const sin = Math.sin(s.facing);
    const cos = Math.cos(s.facing);
    s.y = player.groundAt(s.x, s.z);
    const fore = player.groundAt(s.x + sin * HORSE.hooves.front, s.z + cos * HORSE.hooves.front);
    const hind = player.groundAt(s.x + sin * HORSE.hooves.hind, s.z + cos * HORSE.hooves.hind);
    s.pitch = Math.atan2(hind - fore, HORSE.hooves.front - HORSE.hooves.hind);
    if (rideClock < MOUNT_TIME) rideClock = MOUNT_TIME; // (sat, not still climbing up from where he stood)
    mountFrom = null;
    const seat = saddleAt(s);
    player.pos.set(seat.x, seat.y, seat.z);
    player.facing = s.facing;
    player.ride01 = 1;
    m.group.rotation.y = player.facing;
    return true;
  };

  // a spot beside the saddle where a man can stand: the near side (the horse's
  // left, its +x) unless something is in the way there
  function sideOf(s) {
    const sin = Math.sin(s.facing);
    const cos = Math.cos(s.facing);
    const tryAt = { x: 0, y: s.y, z: 0 };
    for (const side of [0.85, -0.85]) {
      tryAt.x = s.x + side * cos + HORSE.seat.z * sin;
      tryAt.z = s.z - side * sin + HORSE.seat.z * cos;
      const x0 = tryAt.x;
      const z0 = tryAt.z;
      resolveCollisions(rideColliders, tryAt, RADIUS);
      if (Math.hypot(tryAt.x - x0, tryAt.z - z0) < 0.05) return { x: x0, z: z0 };
    }
    return { x: tryAt.x, z: tryAt.z }; // hemmed in: as near as there is
  }

  function leaveSaddle(spot) {
    const s = player.riding;
    if (s) {
      s.rider = null;
      s.speed = 0;
      s.turn = 0;
    }
    player.riding = null;
    player.mode = 'normal';
    player.modeT = 0;
    player.ride01 = 0;
    dismountTo = null;
    mountFrom = null;
    player.pos.set(spot.x, player.groundAt(spot.x, spot.z, player.pos.y), spot.z);
    player.vel.set(0, 0);
    player.vy = 0;
    player.airborne = false;
    anim.reset();
  }

  function updateRide(dt, camYaw, colliders) {
    const s = player.riding;
    rideColliders = colliders;
    pendingRollKey = null; // a double tap in the saddle is no roll
    player.vel.set(0, 0); // (his own legs carry him nowhere: the horse does)
    player.slope.x = player.slope.z = 0;
    player.crouching = false;
    rideClock += dt;

    // the keys, camera-relative as on foot
    let ix = 0;
    let iz = 0;
    if (enabled && !dismountTo && rideClock > MOUNT_TIME) {
      if (keys.has('KeyW')) iz += 1;
      if (keys.has('KeyS')) iz -= 1;
      if (keys.has('KeyA')) ix -= 1;
      if (keys.has('KeyD')) ix += 1;
    }
    const fwdX = -Math.sin(camYaw);
    const fwdZ = -Math.cos(camYaw);
    const dirX = fwdX * iz - fwdZ * ix;
    const dirZ = fwdZ * iz + fwdX * ix;
    const len = Math.hypot(dirX, dirZ);
    let want = 0;
    let aim = null;
    const cap = player.paceCap; // (read once a step)
    if (len > 0) {
      const heading = Math.atan2(dirX, dirZ);
      const off = turnBetween(s.facing, heading);
      if (Math.abs(off) > 2.2 && s.speed < 1.5) {
        want = -RD.back; // asked to go well behind him: he reins back, straight
      } else {
        aim = heading;
        const spur = keys.has('ShiftLeft') || keys.has('ShiftRight');
        const gait = keys.has('KeyC') ? RD.walk : spur ? RD.gallop : RD.canter;
        want = gait * clamp(Math.cos(off) * 1.3, 0.25, 1); // he gathers pace only as he comes round to it
        player.spurring = spur && !keys.has('KeyC');
      }
    }
    if (cap != null) want = clamp(want, -cap, cap);
    // turning, no faster than he can at this pace
    const facingWas = s.facing;
    if (aim !== null) {
      const rate = RD.turn[0] + (RD.turn[1] - RD.turn[0]) * clamp(Math.abs(s.speed) / RD.gallop, 0, 1);
      s.facing += clamp(turnBetween(s.facing, aim), -rate * dt, rate * dt);
    }
    // his pace, gathered and shed
    const gathering = Math.abs(want) > Math.abs(s.speed) && want * s.speed >= 0;
    const rate = (gathering ? RD.accel : RD.brake) * dt;
    s.speed += clamp(want - s.speed, -rate, rate);
    // over the cap (a gallop carried in through a gate): reined in hard to it
    if (cap != null && Math.abs(s.speed) > cap) s.speed = Math.sign(s.speed) * Math.max(cap, Math.abs(s.speed) - PACE_REIN * dt);

    // on, and out of whatever he has run into (by the circles along him), a hop at a time
    const sin = Math.sin(s.facing);
    const cos = Math.cos(s.facing);
    const x0 = s.x;
    const z0 = s.z;
    const hops = Math.max(1, Math.ceil((Math.abs(s.speed) * dt) / HOP));
    const B = player.bound;
    probe.y = s.y; // her hooves' height (the ground under her last step), and her height with him up
    probe.h = RIDE_BODY;
    for (let hop = 0; hop < hops; hop++) {
      s.x += (sin * s.speed * dt) / hops;
      s.z += (cos * s.speed * dt) / hops;
      for (const c of HORSE.collide) {
        probe.x = s.x + sin * c.z;
        probe.z = s.z + cos * c.z;
        // the land's edge met by his leading end: as a man walking into it (main.js takes it from there)
        const leading = s.speed > 0.3 ? c.z > 0 : s.speed < -0.3 ? c.z < 0 : false;
        if (leading && (B.clamp ? B.clamp(probe) : Math.hypot(probe.x - B.x, probe.z - B.z) > B.r)) player.atEdge = true;
        const px = probe.x;
        const pz = probe.z;
        resolveCollisions(colliders, probe, c.r);
        s.x += probe.x - px;
        s.z += probe.z - pz;
      }
    }
    // a wall takes the pace that ran into it
    const made = dt > 0 ? ((s.x - x0) * sin + (s.z - z0) * cos) / dt : 0;
    if (s.speed > 0 && made < s.speed) s.speed = Math.max(0, made);
    if (s.speed < 0 && made > s.speed) s.speed = Math.min(0, made);
    s.turn = dt > 0 ? turnBetween(facingWas, s.facing) / dt : 0;

    // the ground under him, and the fall of it nose to tail
    s.y = player.groundAt(s.x, s.z);
    const fore = player.groundAt(s.x + sin * HORSE.hooves.front, s.z + cos * HORSE.hooves.front);
    const hind = player.groundAt(s.x + sin * HORSE.hooves.hind, s.z + cos * HORSE.hooves.hind);
    s.pitch = Math.atan2(hind - fore, HORSE.hooves.front - HORSE.hooves.hind);

    // the ground he covers: a walker's toll for every pace of it
    const covered = Math.hypot(s.x - x0, s.z - z0);
    if (covered > 0) {
      player.fatigue += covered * RIDE_TOLL;
      if (player.fatigue >= 1) {
        const whole = Math.floor(player.fatigue);
        player.fatigue -= whole;
        player.tire(whole);
      }
    }

    s.step(dt); // the horse's body: its gait, its place

    // getting down: reined in first, then down beside him
    if (dismountTo) {
      if (rideClock < 0) {
        if (Math.abs(s.speed) > 0.25) rideClock = -1;
        else rideClock = 0;
      }
    }
    // where he is: in the saddle, or between it and the ground going up or down
    const seat = saddleAt(s);
    player.facing = s.facing;
    let k = 1;
    let from = null;
    if (rideClock < MOUNT_TIME && mountFrom && !dismountTo) {
      k = clamp(rideClock / MOUNT_TIME, 0, 1);
      from = mountFrom;
    } else if (dismountTo && rideClock >= 0) {
      k = 1 - clamp(rideClock / MOUNT_TIME, 0, 1);
      from = { x: dismountTo.x, y: player.groundAt(dismountTo.x, dismountTo.z), z: dismountTo.z };
      if (rideClock >= MOUNT_TIME) {
        leaveSaddle(dismountTo);
        m.group.rotation.y = player.facing;
        return;
      }
    }
    const e = k * k * (3 - 2 * k);
    if (from) {
      // the climb: up and over in an arc, sat as he arrives
      player.pos.set(from.x + (seat.x - from.x) * e, from.y + (seat.y - from.y) * e + Math.sin(Math.PI * e) * 0.25, from.z + (seat.z - from.z) * e);
    } else {
      player.pos.set(seat.x, seat.y, seat.z);
    }
    player.ride01 = e;
    m.group.rotation.y = player.facing;
    player.turnRate = s.turn;
    stowWeapon('back');
  }

  // (y: the height to be felt for from, where floors stand one over another —
  // omitted, the topmost there is)
  player.respawn = function respawn(x, z, y = Infinity) {
    if (player.riding) {
      // off the horse (a nap, a death, a journey): it stays where it stood
      player.riding.rider = null;
      player.riding.speed = 0;
      player.riding = null;
    }
    player.ride01 = 0;
    dismountTo = mountFrom = null;
    player.pos.set(x, player.groundAt(x, z, y), z);
    player.desk = null;
    player.desk01 = 0;
    player.vel.set(0, 0);
    player.vy = 0;
    player.airborne = false;
    player.jumpIn = 0;
    player.hp = player.maxHp;
    player.mode = 'normal';
    player.invulnerable = false;
    player.ghost = player.dropping = false; // no art left half done
    player.aloft = null;
    player.guard = 0;
    player.lie01 = 0;
    player.rising = null;
    player.sitK = player.sit01 = player.stillFor = 0;
    player.knocking = -1;
    player.route = null;
    clearWater(); // out of any water, dry, on his feet
    dropHaul();
    stopWork(); // the stick back in hand — after a nap, or a death in the field
    anim.reset(); // on his feet, no leftover lean or half-finished pose
    player.onHpChange(player.hp, player.maxHp);
  };

  player.update = function update(dt, camYaw, colliders) {
    player.lastColliders = colliders;
    player.atEdge = false;
    player.spurring = false; // (updateRide says so again while he asks it)
    player.modeT += dt;
    player.time += dt;
    if (player.knocking >= 0 && (player.knocking += dt) > 0.8) player.knocking = -1;

    if (player.mode === 'sleep') {
      updateSleep(dt);
      anim.update(dt, player);
      return;
    }

    // in the saddle: the keys are the horse's
    if (player.mode === 'ride') {
      if (player.riding) {
        updateRide(dt, camYaw, colliders);
        anim.update(dt, player);
        return;
      }
      player.mode = 'normal';
    }

    // sat at a desk: he keeps his chair until a movement key (or main.js) gets him up
    if (player.mode === 'desk') {
      const moving = ['KeyW', 'KeyA', 'KeyS', 'KeyD'].some((k) => keys.has(k));
      if (!(enabled && moving)) {
        updateDesk(dt);
        anim.update(dt, player);
        return;
      }
      player.leaveDesk();
    }

    // a peasant mends: slow regen once out of danger
    if (player.hp > 0 && player.hp < player.maxHp && player.time - player.lastHurtAt > P.regenDelay) {
      player.hp = Math.min(player.maxHp, player.hp + P.regenPerSecond * dt);
      player.onHpChange(player.hp, player.maxHp);
    }

    // resolve input direction (camera-relative)
    let ix = 0;
    let iz = 0;
    if (keys.has('KeyW')) iz += 1;
    if (keys.has('KeyS')) iz -= 1;
    if (keys.has('KeyA')) ix -= 1;
    if (keys.has('KeyD')) ix += 1;
    const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight');

    player.crouching = keys.has('KeyC') && player.mode === 'normal' && !player.airborne && !player.haul;
    const duck = duckUnder();
    player.crouch01 += (Math.max(player.crouching ? 1 : 0, duck) - player.crouch01) * (1 - Math.exp(-dt * 12));

    const fwdX = -Math.sin(camYaw);
    const fwdZ = -Math.cos(camYaw);
    const rightX = -fwdZ;
    const rightZ = fwdX;

    let dirX = fwdX * iz + rightX * ix;
    let dirZ = fwdZ * iz + rightZ * ix;
    // a walk he was only asked to take (to the head of a ridge) gives way to the keys
    if (player.route?.yields && Math.hypot(dirX, dirZ) > 0) player.route = null;
    // walking himself somewhere: the route steers in place of the keys (swimming too)
    if (player.route && (player.mode === 'normal' || player.mode === 'swim')) {
      const r = player.route;
      let t = r.points[r.i];
      const last = r.i === r.points.length - 1;
      // a waypoint counts as passed a stride early; the last must be reached
      if (Math.hypot(t.x - player.pos.x, t.z - player.pos.z) < (last ? 0.25 : 0.6)) {
        if (last && r.facing !== undefined && Math.abs(angleTo(r.facing)) > 0.04) {
          r.turning = true; // there: now round to the way he was asked to face
        } else if (last) {
          player.route = null;
          r.onArrive();
        } else {
          r.i += 1;
          t = r.points[r.i];
        }
      }
      // a walk he was only asked to take is given up if something stops him
      // dead for a couple of seconds (the walk home has its own watch, main.js)
      if (player.route?.yields && !player.route.turning) {
        r.stalled = player.vel.lengthSq() < 0.04 ? (r.stalled ?? 0) + dt : 0;
        if (r.stalled > 2) player.route = null;
      }
      if (player.route?.turning) {
        dirX = 0;
        dirZ = 0;
      } else if (player.route) {
        dirX = t.x - player.pos.x;
        dirZ = t.z - player.pos.z;
      } else {
        dirX = 0;
        dirZ = 0;
      }
    }
    const len = Math.hypot(dirX, dirZ);
    if (len > 0) {
      dirX /= len;
      dirZ /= len;
    }

    // sat by the fire: a key to move, leap, crouch or roll only gets him up
    if (player.mode === 'sit' && (len > 0 || keys.has('Space') || keys.has('KeyC') || pendingRollKey)) {
      keys.delete('Space');
      pendingRollKey = null;
      standUp();
    }

    if (keys.has('Space') && enabled) {
      keys.delete('Space');
      if (player.mode === 'swim') swimSpace(colliders);
      else startJump();
    }

    if (pendingRollKey) {
      const [tx, tz] = TAP_AXES[pendingRollKey];
      pendingRollKey = null;
      startRoll(fwdX * tz + rightX * tx, fwdZ * tz + rightZ * tx);
    }

    // afloat: the water has him (no stamina is spent here, nothing is swung)
    if (player.mode === 'swim') {
      updateSwim(dt, dirX, dirZ, len, sprinting, keys.has('KeyC') && enabled, colliders);
      anim.update(dt, player);
      return;
    }

    // the leap leaves the ground once the knees have loaded; a roll or a
    // swing begun in that moment forgets it
    if (player.jumpIn > 0) {
      if (player.mode !== 'normal' || player.airborne) {
        player.jumpIn = 0;
      } else if ((player.jumpIn -= dt) <= 0) {
        player.jumpIn = 0;
        player.vy = P.jumpSpeed;
        player.airborne = true;
        airFrom = player.pos.y;
        leapt = true;
      }
    }

    if (player.mode === 'roll') {
      const t = player.modeT / P.dodgeDuration;
      if (t >= 1) {
        player.mode = 'normal';
        player.invulnerable = false;
      } else {
        // dive in fast, bleed speed through the tumble; dodgeSpeed is the average
        const pace = P.dodgeSpeed * (1.35 - 0.7 * t);
        player.vel.set(player.rollDir.x * pace, player.rollDir.z * pace);
      }
    }

    if (player.mode === 'attack') {
      if (!player.swungThisAttack && player.modeT >= P.attackDuration * 0.55) {
        player.swungThisAttack = true;
        if (player.onAttackSwing) player.onAttackSwing();
      }
      if (player.modeT >= P.attackDuration) player.mode = 'normal';
      // attacks root the feet — deliberate, weighty
      player.vel.multiplyScalar(Math.max(0, 1 - dt * 14));
    }

    // an art of his path: the body is the art's until it is done. His feet are
    // planted, unless the art carries him (a lunge, a flash step) — then the
    // keys steer nothing and he goes where it takes him.
    if (player.mode === 'art') {
      const a = player.art;
      if (a.move && player.modeT < a.move.until) {
        player.vel.set(a.move.vx, a.move.vz);
      } else {
        if (a.move) {
          player.vel.multiplyScalar(0.22); // the rush is spent
          a.move = null;
        }
        if (!player.airborne) player.vel.multiplyScalar(Math.max(0, 1 - dt * 14));
      }
      if (player.modeT >= a.time) player.mode = 'normal';
    }

    // at a ridge: a key to move, leap, crouch or roll calls him off it
    if (player.mode === 'work' && (len > 0 || keys.has('Space') || keys.has('KeyC') || pendingRollKey)) {
      const kind = player.work.kind;
      keys.delete('Space');
      pendingRollKey = null;
      stopWork();
      player.onWorkStopped(kind);
    }

    if (player.mode === 'work') {
      const W = CONFIG.farm;
      const job = player.work;
      // how far along the line he stands, and how far off it
      const ox = player.pos.x - job.ax;
      const oz = player.pos.z - job.az;
      const along = ox * job.dx + oz * job.dz;
      const offX = ox - along * job.dx;
      const offZ = oz - along * job.dz;
      if (job.backing) {
        // the plough drawn back to where the furrow is to begin, his face to the work
        if (along <= 0.03) {
          job.backing = false;
          player.modeT = 0;
          player.vel.set(0, 0);
        } else if (player.modeT > 12) {
          stopWork();
          player.onWorkStopped(job.kind);
        } else {
          const step = Math.min(W.haulBack, along / Math.max(dt, 1e-4));
          // ...and eased onto its line as he goes, no faster than a plough will be dragged aside
          const aside = Math.hypot(offX, offZ);
          const ease = aside > 1e-4 ? Math.min(aside * 3, 1.5) / aside : 0;
          player.vel.set(-job.dx * step - offX * ease, -job.dz * step - offZ * ease);
        }
      } else if (along >= job.len - 0.02) {
        // the ridge's end: the last blow has landed
        player.vel.set(0, 0);
        stopWork();
        player.onWorkDone(job.kind);
      } else if (job.plough) {
        // the share in the earth, and a steady walk behind it: the earth is
        // counted turned every `ploughBeat` of the way
        player.haul.working = true;
        const beats = Math.floor(player.modeT / W.ploughBeat);
        while (job.strokes < beats) {
          job.strokes += 1;
          player.onWorkStroke(job.kind);
        }
        const pace = W.ploughPace * Math.min(1, 0.25 + player.modeT * 2.5); // leaning into it as the share bites
        const step = Math.min(pace, (job.len - along) / Math.max(dt, 1e-4));
        player.vel.set(job.dx * step - offX * 6, job.dz * step - offZ * 6);
        if (player.modeT > job.len / W.ploughPace * 1.6 + 4) {
          stopWork();
          player.onWorkStopped(job.kind);
        }
      } else if (player.modeT > job.len / W.workPace * 1.6 + 4) {
        // held up somewhere along the line (it should never happen): give it up, keeping what is done
        stopWork();
        player.onWorkStopped(job.kind);
      } else {
        // each blow lands 60% of the way through its beat...
        const landed = Math.floor(player.modeT / W.strokeTime + 0.4);
        while (job.strokes < landed) {
          job.strokes += 1;
          player.onWorkStroke(job.kind);
        }
        // ...and between blows he steps on: still while the blow lands, his
        // feet moving most as the tool is drawn back for the next
        const beat = (player.modeT / W.strokeTime) % 1;
        const pace = W.workPace * (1 + Math.cos(Math.PI * 2 * (beat - 0.05)));
        const left = (job.len - along) / Math.max(dt, 1e-4);
        const step = Math.min(pace, left);
        player.vel.set(job.dx * step - offX * 6, job.dz * step - offZ * 6); // and kept to his line
      }
    }

    if (player.mode === 'sit') updateSit(dt);
    // up off a chair: the sitting eases out as he stands (sitAtDesk eases it in)
    if (player.desk01 > 0) player.desk01 = Math.max(0, player.desk01 - dt / DESK_UP);

    // down onto the ground and back up again, at their own paces
    player.sitK = player.mode === 'sit'
      ? Math.min(1, player.sitK + dt / P.sitDown)
      : Math.max(0, player.sitK - dt / P.sitUp);
    player.sit01 = player.sitK * player.sitK * (3 - 2 * player.sitK);

    let haulTurn = 0; // how far the plough lets him turn this step
    const paceScale = player.paceScale; // 1 unless the proving ground has said otherwise
    if (player.mode === 'normal' && player.haul) {
      // The plough goes only the way it points: he turns it toward where he
      // is steered (no faster than it will come round) and walks on as it
      // lines up. Steered back the way he came, he draws it backward instead.
      const W = CONFIG.farm;
      const sin = Math.sin(player.facing);
      const cos = Math.cos(player.facing);
      let want = 0;
      const turning = player.route?.turning;
      if (len > 0 || turning) {
        let off = turning ? angleTo(player.route.facing) : angleTo(Math.atan2(dirX, dirZ));
        const back = !player.route && Math.abs(off) > 2.2;
        if (back) off -= Math.sign(off) * Math.PI; // his back to where he is going
        haulTurn = clamp(off, -W.haulTurn * dt, W.haulTurn * dt);
        if (turning && Math.abs(off) <= 0.04) {
          const r = player.route;
          player.route = null;
          haulTurn = off;
          r.onArrive();
        } else if (!turning) {
          const lined = clamp((Math.cos(off) - 0.6) / 0.35, 0, 1); // far off the line he only turns
          const gait = player.route ? CONFIG.stamina.homewardPace : 1;
          want = P.walkSpeed * paceScale * W.haulPace * gait * lined * (back ? -0.6 : 1);
          if (!player.route) {
            player.fatigue += CONFIG.stamina.walkDrain * dt;
            if (player.fatigue >= 1) {
              const whole = Math.floor(player.fatigue);
              player.fatigue -= whole;
              player.tire(whole);
            }
          }
        }
      }
      let pace = player.vel.x * sin + player.vel.y * cos; // what he has along its line; the rest is shed
      const gap = want - pace;
      pace += Math.sign(gap) * Math.min(Math.abs(gap), (len > 0 ? P.accel : P.brake) * paceScale * 0.6 * dt);
      player.vel.set(sin * pace, cos * pace);
    } else if (player.mode === 'normal' && player.route?.turning) {
      // at the end of a walk he was asked to take: round to the way he was asked to face
      steer(0, 0, P.brake, dt);
      const off = angleTo(player.route.facing);
      if (Math.abs(off) <= 0.04) {
        const r = player.route;
        player.route = null;
        player.facing += off;
        r.onArrive();
      } else {
        haulTurn = clamp(off, -8 * dt, 8 * dt);
      }
    } else if (player.mode === 'normal') {
      // getting up from the fire, he finds his feet before he finds his pace;
      // the walk home (spent for the day) is a weary walk, never a run
      const gait = groundPace(player, CONFIG, REAL_HERO, sprinting);
      // wading: the deeper, the slower (shin-deep costs little, chest-deep half his pace)
      const wade = player.wading ? 1 - (1 - S.wadeMult) * smooth(player.depth, S.wadeDepth * 0.5, S.swimDepth) : 1;
      const pace = P.walkSpeed * paceScale * gait * (1 - player.sit01) * wade * player.swift;
      if (player.airborne && player.aloft) {
        // flying: he goes where he is steered, as on the ground (and stops when he is not)
        steer(dirX * pace * player.aloft.swift, dirZ * pace * player.aloft.swift, len > 0 ? P.accel : P.brake, dt);
      } else if (player.airborne) {
        // nothing to push against: momentum carries the leap, the keys only nudge it
        if (len > 0) steer(dirX * pace, dirZ * pace, P.airAccel, dt);
      } else {
        // a climb costs speed, a descent lends a little
        const grade = len > 0 ? clamp(player.slope.x * dirX + player.slope.z * dirZ, -0.6, 0.6) : 0;
        const want = len > 0 ? pace * (1 - grade * (grade > 0 ? P.climbDrag : P.descentGain)) : 0;
        // pushing off toward the wanted pace, or braking: easing off, or turning back on himself
        const turnedBack = player.vel.x * dirX + player.vel.y * dirZ < 0;
        steer(dirX * want, dirZ * want, stepAcceleration(P, gait, player.vel.length() / paceScale, len > 0 && !turnedBack) * paceScale, dt);
        // walking and running wear on the stamina pool (the walk home is free)
        if (len > 0 && !player.route) {
          const ST = CONFIG.stamina;
          player.fatigue += groundDrain(ST, gait, sprinting && !player.crouching) * dt;
          if (player.fatigue >= 1) {
            const whole = Math.floor(player.fatigue);
            player.fatigue -= whole;
            player.tire(whole);
          }
        }
      }
    }

    // No hop is longer than his own girth: each is pushed out of what is solid before
    // the next. (A walk or a run is one hop a step, as ever. A Flash Step covers a pace
    // a frame — in one hop it would land him beyond a wall and be pushed out its far side.)
    // And an art's rush is spent against what it cannot pass: a hop that would leave him
    // jammed between two solid things is not taken, and the carry ends where he stands.
    const rushing = player.mode === 'art' && !!player.art.move;
    const hops = Math.max(1, Math.ceil((Math.hypot(player.vel.x, player.vel.y) * dt) / RADIUS));
    for (let i = 0; i < hops; i++) {
      const fromX = player.pos.x;
      const fromZ = player.pos.z;
      player.pos.x += (player.vel.x * dt) / hops;
      player.pos.z += (player.vel.y * dt) / hops;
      resolveCollisions(colliders);
      if (rushing && jammed(colliders)) {
        player.pos.x = fromX;
        player.pos.z = fromZ;
        player.vel.set(0, 0);
        player.art.move = null;
        break;
      }
      // A move of many hops climbs with the ground as it goes. The ground is asked from his feet, and finds
      // nothing more than a step above them: a rush up a stair at a pace a frame (Dame Idonea's has no
      // risers) would leave the treads out of that reach by the frame's end and set him down on the floor
      // under them. (A walk is one hop a step: it climbs below, as ever.)
      if (hops > 1 && !player.airborne) {
        const ground = player.groundAt(player.pos.x, player.pos.z, player.pos.y);
        if (ground > player.pos.y) player.pos.y = ground;
      }
    }
    if (player.haul && player.mode === 'normal') resolveHaul(colliders); // at work its line is clear by the laying-out
    const px = player.pos.x;
    const pz = player.pos.z;
    const groundY = player.groundAt(px, pz, player.pos.y);
    // water here, over the ground? (never in the village)
    let surf = null;
    if (player.waterAt !== NO_WATER) {
      const s = player.waterAt(px, pz);
      if (s !== null && s !== undefined && s > groundY) surf = s;
    }
    const depth = surf === null ? 0 : surf - groundY;
    player.waterY = surf;
    player.depth = depth;
    // walked out of his depth (or stepped off an edge under the water): he swims
    if (player.mode === 'normal' && !player.airborne && depth > S.swimDepth && player.pos.y < surf - 0.3) startSwim();
    // off a ledge: the ground has gone further than a step down — he falls to it
    if (player.ledges && !player.airborne && groundY < player.pos.y - 0.45 && player.mode === 'normal') {
      player.airborne = true;
      player.vy = 0;
      airFrom = player.pos.y;
      leapt = false;
    }
    if (player.mode === 'swim') {
      // just gone in off his feet: the water has him from the next step
    } else if (player.airborne && player.aloft && !player.dropping) {
      // flying (the dragic's Flight): held a set height over the ground under him, eased up to it and along the land
      player.vy = 0;
      player.pos.y += (groundY + player.aloft.height - player.pos.y) * (1 - Math.exp(-dt * 2.6));
    } else if (player.airborne) {
      // an art done in the air: he hangs there a little while he is at it (a plunge does not)
      const hang = player.mode === 'art' && !player.dropping && player.vy < 3 ? CONFIG.paths.hang : 1;
      player.vy -= P.gravity * (player.gravityScale ?? 1) * hang * dt;
      player.pos.y += player.vy * dt;
      if (player.waterAt !== NO_WATER) airOverWater(dt);
      if (surf !== null && depth >= S.entryDepth && player.vy < 0 && player.pos.y + lowestAbove() <= surf) {
        goIn(surf); // deep water: no landing — in he goes
      } else if (player.pos.y < groundY || (player.vy <= 0 && player.pos.y <= groundY)) {
        // down onto the ground — or the ground, on a climb, up into the feet
        const fall = Math.max(-player.vy, 0);
        anim.land(fall); // the knees take the fall...
        if (depth > 0.05) player.onSplash(px, surf, pz, clamp(fall / 14, 0.15, 0.8)); // ...in shallow water, with a splash
        if (depth < S.wadeDepth) player.onLand(fall);
        player.vel.multiplyScalar(P.landKeep); // ...and some of the pace goes with it
        player.pos.y = groundY;
        player.vy = 0;
        player.airborne = false;
        player.diving = false;
        leapt = false;
      }
    } else {
      if (player.float01 > 0 && groundY > player.pos.y) anim.settle(groundY - player.pos.y); // just up out of the water: eased onto his feet
      player.pos.y = groundY;
    }
    // on his feet in water past his ankles
    player.wading = player.mode === 'normal' && !player.airborne && depth > S.wadeDepth;
    player.swimming = player.mode === 'swim';
    // out of the water and on his feet: the body comes upright again
    if (player.float01 > 0 && !player.airborne && player.mode !== 'swim') {
      player.float01 = toward(player.float01, 0, 6, dt);
      player.tilt = toward(player.tilt, 0, 6, dt);
      player.lift = toward(player.lift, 0, 6, dt);
      player.stroke01 = toward(player.stroke01, 0, 6, dt);
      player.crawl01 = toward(player.crawl01, 0, 6, dt);
      if (player.float01 < 1e-3) player.float01 = player.tilt = player.lift = player.stroke01 = player.crawl01 = 0;
    }

    // stood still by the fire long enough, he sits down to warm himself
    const still = enabled && player.mode === 'normal' && !player.airborne && player.jumpIn === 0 &&
      len === 0 && !player.crouching && !player.haul && !player.route && player.hp > 0 && player.vel.lengthSq() < 0.01;
    player.stillFor = still && hearthDist() < P.sitNear ? player.stillFor + dt : 0;
    if (player.stillFor >= P.sitDelay) startSit();
    // the stick is laid on the ground beside him while he sits, and taken up
    // again as he rises; where no one fights, and in the water, it rides on his
    // back (the field's tools manage their own)
    if (player.mode !== 'work' && !player.haul) {
      const wet = player.mode === 'swim' || player.diving;
      stowWeapon(player.sit01 >= 0.5 && !player.unarmed ? 'laid' : player.peaceful || wet || player.implement ? 'back' : 'hand');
    }

    // feel the ground's tilt: it slows a climb and lays the soles to the slope
    const feet = player.pos.y;
    player.slope.x = (player.groundAt(px + SLOPE_PROBE, pz, feet) - player.groundAt(px - SLOPE_PROBE, pz, feet)) / (SLOPE_PROBE * 2);
    player.slope.z = (player.groundAt(px, pz + SLOPE_PROBE, feet) - player.groundAt(px, pz - SLOPE_PROBE, feet)) / (SLOPE_PROBE * 2);
    // a step off a ledge's edge reads as a cliff to the probe: no slope is felt there
    if (Math.abs(player.slope.x) > 1.2) player.slope.x = 0;
    if (Math.abs(player.slope.z) > 1.2) player.slope.z = 0;

    // the body turns toward where it is being steered. A shove steers
    // nothing, so a bitten peasant staggers back still facing his rat.
    const facingWas = player.facing;
    if (player.mode === 'roll') {
      player.facing = lerpAngle(player.facing, Math.atan2(player.rollDir.x, player.rollDir.z), 1 - Math.exp(-dt * P.turnLerp));
    } else if (player.mode === 'normal' && (player.haul || haulTurn !== 0)) {
      player.facing += haulTurn; // the plough's turn, or the turn at a walk's end, worked out above
    } else if (player.mode === 'normal' && len > 0) {
      player.facing = lerpAngle(player.facing, Math.atan2(dirX, dirZ), 1 - Math.exp(-dt * P.turnLerp));
    } else if (player.mode === 'normal' && player.attend) {
      // stood talking with someone: he turns to face them
      player.facing = lerpAngle(player.facing, Math.atan2(player.attend.x - px, player.attend.z - pz), 1 - Math.exp(-dt * 6));
    } else if (player.mode === 'sit') {
      // turned to face the flames
      const h = player.hearth;
      player.facing = lerpAngle(player.facing, Math.atan2(h.x - px, h.z - pz), 1 - Math.exp(-dt * 5));
    } else if (player.mode === 'work') {
      // turned to the ridge he works beside, half toward its crown
      player.facing = lerpAngle(player.facing, player.work.facing, 1 - Math.exp(-dt * P.turnLerp));
    } else if (player.mode === 'art' && player.art.turn) {
      // an art he holds (a fan of flame): it sweeps with where he looks
      player.facing = lerpAngle(player.facing, camYaw + Math.PI, 1 - Math.exp(-dt * 7));
    }
    player.turnRate = dt > 1e-4 ? (player.facing - facingWas) / dt : 0;
    m.group.rotation.y = player.facing;
    // the plough goes before him, wherever that has left him
    if (player.haul) player.haul.place(player.pos.x, player.pos.z, player.facing, dt);

    anim.update(dt, player);
  };

  player.attack = startAttack;

  // ---------- the arts of his path (src/combat/arts.js drives these) ----------
  // For `time` seconds the body is the art's: `anim` names its poses
  // (src/player/artPoses.js); turn: it sweeps with the camera while held.
  player.startArt = function startArt({ anim: name, time, turn = false }) {
    if (player.mode !== 'normal') return false;
    player.mode = 'art';
    player.modeT = 0;
    player.art = { anim: name, time, turn, move: null };
    return true;
  };
  // carried along (vx, vz) for `seconds` of the art in hand, whatever the keys say
  player.carry = function carry(vx, vz, seconds) {
    if (player.mode === 'art') player.art.move = { vx, vz, until: player.modeT + seconds };
  };
  // thrown up off the ground (a rising cut)
  player.launch = function launch(vy) {
    player.vy = vy;
    player.airborne = true;
    airFrom = player.pos.y;
    leapt = true;
  };
  // set down somewhere else at once (a blink): out of anything solid, on the ground there. fromY, if given, is
  // the floor he was carried along to (a blink up a stair rises with its treads): the ground there is found
  // from it — from his old feet, a stair's treads are out of reach and he would stand on the floor under them.
  player.teleport = function teleport(x, z, fromY) {
    player.pos.x = x;
    player.pos.z = z;
    if (fromY !== undefined && !player.airborne) player.pos.y = player.groundAt(x, z, fromY);
    if (player.lastColliders) resolveCollisions(player.lastColliders);
    if (!player.airborne) player.pos.y = player.groundAt(player.pos.x, player.pos.z, player.pos.y);
  };
  player.faceYaw = function faceYaw(yaw) {
    player.facing = yaw;
    m.group.rotation.y = yaw;
  };
  // three raps of the free fist on a door before him (a neighbour's: main.js sounds them and brings her)
  player.knock = () => {
    player.knocking = 0;
  };
  player.startSleep = startSleep;
  player.rise = startRise;
  player.startWork = startWork;
  player.takeHaul = takeHaul;
  player.dropHaul = dropHaul;

  // walk himself through `points` ({x, z} each) in turn; onArrive at the last
  // (yields: true lets a movement key call the walk off — a walk he was asked
  // to take, not one he must)
  player.walkRoute = function walkRoute(points, onArrive, { yields = false, facing } = {}) {
    player.route = points.length ? { points, i: 0, onArrive, yields, facing, turning: false } : null;
    if (!points.length) onArrive();
  };

  // already lying on the cot, with no tuck-in to watch (a load while spent)
  player.lieDownAt = function lieDownAt(bed) {
    player.respawn(bed.x, bed.z);
    player.facing = bed.facing;
    m.group.rotation.y = bed.facing;
    startSleep(bed);
    player.modeT = 5; // past the glide and the lying back
  };

  player.faceToward = function faceToward(x, z) {
    player.facing = Math.atan2(x - player.pos.x, z - player.pos.z);
    m.group.rotation.y = player.facing;
  };

  return player;
}
