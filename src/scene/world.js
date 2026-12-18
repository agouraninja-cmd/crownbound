import * as THREE from 'three';
import { LAYOUT } from './layout.js';
import { buildTerrain, terrainHeight, landHeight, surfaceHeight, roadSurface } from './terrain.js';
import { createSky } from './sky.js';
import { daylight } from './daylight.js';
import { buildScatter } from './scatter.js';
import { buildFlora } from './flora.js';
import { dressBrackenley } from './bracken.js';
import { withWind, windTime } from './wind.js';
import { buildAmbient } from './ambient.js';
import { buildHovel, buildGranary, buildDummy, buildExchequer, buildMiller, buildMillerShed, SHED_DOOR, HOVEL } from './structures.js';
import { buildField } from './field.js';
import { buildVillage } from './village.js';
import { makeAlive, makeStroll } from './alive.js';
import { createCampfire } from './campfire.js';
import { createClerk } from './clerk.js';
import { createFlaxwife } from '../folk/flaxwife.js';
import { createFarmer } from '../folk/farmer.js';
import { createClerkwife } from '../folk/clerkwife.js';
import { createWeaverMaid, createChandlerMaid } from '../folk/maiden.js';
import { createWife, createChild } from '../folk/wife.js';
import { createHouseholder } from '../folk/householder.js';
import { HOUSEHOLDS } from '../folk/households.js';
import { createMillerNight } from './millerday.js';
import { turnedRect } from './cottage.js';
import { buildForegate } from './foregate.js';
import { buildRoadside } from './roadside.js';
import { buildMasterwoods } from './masterwoods.js';
import { MARTIA } from './realm.js';
import { buildGate } from './martia/gate.js';
import { shadeContact, shadeGround } from './occlusion.js';
import { classicLighting } from '../state/prefs.js';
import { createHalos } from './halos.js';

export { terrainHeight };

// One thing of HOME for `world.home` — the list the city's hide rule hides while Martia holds him (the glue's
// hideRule, src/martia/martia.js; nothing calls show() yet). show(false) takes the object and all under it
// out of the picture and out of the shadow pass WITHOUT touching anyone's `visible` flag (the villagers set
// their own as they go in and out of doors) and without taking a light out of the count (lights are passed
// over: a changed count would recompile every lit material): it moves them to a layer no camera looks at.
// What it hides is stepped exactly as before. Something added under `object` while it is hidden is not hidden
// until show(false) is said again.
const UNSEEN_LAYER = 31;
export function homeHandle(id, object) {
  let on = true;
  return {
    id,
    object,
    shown: () => on,
    show(want) {
      on = !!want;
      object.traverse((o) => {
        if (!o.isLight) o.layers.set(on ? 0 : UNSEEN_LAYER);
      });
    },
  };
}

// the hovel's window from outside: a hint of firelight by day, a lit pane after dark
const WINDOW_BY_DAY = new THREE.Color(0x4a2c16);
const WINDOW_BY_NIGHT = new THREE.Color(0xd9822e);

// skyClock: () => Date — the moment the sky shows (main.js: the real clock, or ?hour=)
// worldClock: () => Date — the moment the clerk's day is read from (it runs on under ?hour=)
// folk: { flaxwife, clerkwife: 'in' | 'out' | null — the neighbour kept indoors or out whatever the hour
//         (?flaxwife= / ?clerkwife=); stranger: (id) => has he yet to meet her;
//         farmer: 'in' | 'out' | null — the farmer kept indoors or out at his work whatever the hour (?farmer=);
//         miller: 'in' | 'out' | null — the miller kept abed in his shed or out on his rounds (?miller=);
//         village: 'in' | 'out' | null — the householders of the other houses all kept indoors, or out (?village=);
//         weaver, chandler: 'in' | 'out' | null — the two young women kept indoors or out (?weaver= / ?chandler=);
//         today: { [house id]: … } how a house that changes from day to day stands today (none does since the thatcher's roof) }
export function buildWorld(scene, skyClock, worldClock = () => new Date(), folk = {}) {
  const sky = createSky(scene, skyClock);
  const terrain = buildTerrain();
  scene.add(terrain);

  const scatter = buildScatter();
  scene.add(...scatter.meshes);
  const flora = buildFlora(scatter);
  scene.add(flora);

  const colliders = [...scatter.colliders];

  const standing = []; // what is set down on the land and stays there: its foot darkened as it meets the ground (occlusion.js, below)
  function placeAt(group, { x, z, rotY = 0 }, colliderR) {
    group.position.set(x, terrainHeight(x, z), z);
    group.rotation.y = rotY;
    scene.add(group);
    standing.push(group);
    if (colliderR) colliders.push({ x, z, r: colliderR });
    return group;
  }

  const hovel = buildHovel();
  placeAt(hovel.group, LAYOUT.hovel); // walls collide per-rect below, not as one circle

  // the neighbours' houses: 24 of them, round the green and down the lanes
  // (village.js). Scenery, and solid — nobody is at home to the E key but at
  // the flax garth and the farmhouse, whose doors work (village.live holds their leaves).
  const village = buildVillage(terrainHeight, folk.today);
  scene.add(village.group, village.live, village.livestock.group);
  colliders.push(...village.colliders);

  // the window keeps the hour: from within it shows the sky's own colour, from
  // without the hearth shows through it once the light goes — in the hovel and
  // in every neighbour's doorway and window
  // …and after dark the hovel's own hearth glows through it, as the neighbours' do (halos.js)
  const H0 = LAYOUT.hovel;
  const hovelHalo = createHalos([{ x: H0.x + 1.71 + 0.3, y: terrainHeight(H0.x, H0.z) + 1.35, z: H0.z + 0.74 }], { size: 1.3 });
  scene.add(hovelHalo.points);
  sky.onLook = (look) => {
    hovel.windowLight.material.color.copy(look.horizon);
    hovel.windowGlow.material.color.lerpColors(WINDOW_BY_DAY, WINDOW_BY_NIGHT, daylight.night);
    hovelHalo.paint((i, out) => out.copy(WINDOW_BY_NIGHT).multiplyScalar(0.45 * daylight.night * daylight.night));
    village.setNight(daylight.night);
  };
  sky.refresh();

  // home upgrades he owns: meshes pre-built, shown when owned
  const homeUpgrades = hovel.upgrades;
  function applyHomeUpgrades(ownedIds) {
    for (const [id, obj] of Object.entries(homeUpgrades)) {
      obj.visible = ownedIds.includes(id);
    }
  }

  const granary = placeAt(buildGranary(), LAYOUT.granary, 2.5);

  const dummy = buildDummy();
  placeAt(dummy.group, LAYOUT.dummy, 0.5);

  const campfire = createCampfire();
  placeAt(campfire.group, LAYOUT.campfire, 0.7);

  // the Exchequer booth (its clerk is set going further down, once every
  // fixed collider is in the list: he walks home at dusk round all of them)
  const exch = buildExchequer();
  placeAt(exch.group, LAYOUT.exchequer, 1.35);
  scene.add(exch.clerk.group);

  // the miller minds his granary — the rat bounty finally has a face, and
  // rounds to walk: post → west corner → south corner, pausing to work at
  // each. His collider and his E-prompt follow him (see millerSpot below);
  // the sack and fork stay planted at his post.
  const mill = buildMiller();
  placeAt(mill.group, LAYOUT.miller); // the stroll drives position from here on
  standing.pop(); // (he walks his rounds: not a thing standing on the land)
  placeAt(mill.props, LAYOUT.miller);
  const millerCollider = { x: LAYOUT.miller.x, z: LAYOUT.miller.z, r: 0.4 };
  colliders.push(millerCollider);
  const millerSpot = { id: 'miller', label: 'the miller', x: LAYOUT.miller.x, z: LAYOUT.miller.z, radius: 2.0 };
  // ...and his shed behind it, where he sleeps (millerday.js walks him there
  // at night). Solid: nobody goes in but him.
  const SH = LAYOUT.millerShed;
  const shed = buildMillerShed(SH);
  placeAt(shed.group, SH);
  colliders.push(turnedRect(SH.x, SH.z, SH.halfX + 0.1, SH.halfZ + 0.1, SH.rotY));
  const rounds = makeStroll({
    group: mill.group,
    forward: Math.PI / 2, // he faces local +x
    terrainY: terrainHeight,
    // all three points sit in the yard's dirt, clear of the granary's circle
    waypoints: [
      { x: LAYOUT.miller.x, z: LAYOUT.miller.z, face: LAYOUT.miller.rotY + Math.PI / 2 }, // his post, eyeing the village
      { x: 8.0, z: 11.0, face: Math.PI / 2 }, // west corner, facing his grain
      { x: 10.2, z: 8.4, face: 0.3 }, // south corner, likewise
    ],
    onMove: (x, z) => {
      millerCollider.x = x;
      millerCollider.z = z;
      millerSpot.x = x;
      millerSpot.z = z;
    },
  });
  const miller = makeAlive({
    x: LAYOUT.miller.x,
    z: LAYOUT.miller.z,
    yaw: LAYOUT.miller.rotY,
    forward: Math.PI / 2,
    stroll: rounds,
    sway: mill.sway,
    head: mill.head,
    gestures: [
      // wiping the flour from his brow
      { dur: 1.6, apply: (k) => { mill.armR.rotation.z = -0.35 - Math.sin(k * Math.PI) * 0.85; } },
      // unfolding an arm to rest on his hip
      { dur: 1.9, apply: (k) => { mill.armL.rotation.x = -1.25 + Math.sin(k * Math.PI) * 0.75; } },
    ],
  });
  // his night: abed in the shed from his bedtime till he is up (millerday.js).
  // He goes by the yard's south corner, the side of the granary toward his
  // shed, both ways; his prompt follows him in and speaks of the shed.
  const night = createMillerNight({
    rounds,
    doorPivot: shed.doorPivot,
    shed: SH,
    open: SHED_DOOR.open,
    via: rounds.waypoints[2],
    viaIndex: 2,
    clock: skyClock ?? (() => new Date()),
    pinned: folk.miller ?? null,
  });
  miller.night = night;
  miller.attend = (p) => rounds.attend(p); // in talk with him: turned to him, his rounds waiting (main.js meetMiller)
  miller.abed = () => night.abed();
  const millerUpdate = miller.update;
  miller.update = (dt, p) => {
    night.update(dt);
    millerUpdate(dt, p);
    millerSpot.label = night.abed() ? 'the miller’s shed' : 'the miller';
  };

  // the miller's strip: built in world coordinates, so it is added as it
  // stands. main.js draws its ridges from the save and aims its prompt.
  const field = buildField();
  scene.add(field.group);
  colliders.push(...field.colliders);

  // hovel collision: axis-aligned wall/furniture rects (the hovel is unrotated)
  const H = HOVEL;
  const hx = LAYOUT.hovel.x;
  const hz = LAYOUT.hovel.z;
  const inX = H.halfX - H.wallT; // inner faces
  const inZ = H.halfZ - H.wallT;
  const rect = (x0, x1, z0, z1) => ({ minX: hx + x0, maxX: hx + x1, minZ: hz + z0, maxZ: hz + z1 });
  colliders.push(
    rect(-H.halfX, -inX, -H.halfZ, H.halfZ), // -x wall
    rect(-H.halfX, H.halfX, inZ, H.halfZ), // +z wall
    rect(-H.halfX, H.halfX, -H.halfZ, -inZ), // -z wall
    rect(inX, H.halfX, -H.halfZ, H.door.z0), // +x wall, south of the door
    rect(inX, H.halfX, H.door.z1, H.halfZ), // +x wall, north of the door
    rect(H.bed.x - 0.45, H.bed.x + 0.45, H.bed.z - 0.75, H.bed.z + 0.75), // cot
    rect(H.chest.x0, H.chest.x1, H.chest.z0, H.chest.z1), // chest
    { x: hx + H.hearth.x, z: hz + H.hearth.z, r: H.hearth.r }, // hearth
    { x: hx + H.table.x, z: hz + H.table.z, r: H.table.r }, // table
    { x: hx + H.barrel.x, z: hz + H.barrel.z, r: H.barrel.r }, // the water butt outside
    rect(H.woodpile.x0, H.woodpile.x1, H.woodpile.z0, H.woodpile.z1) // the woodpile outside
  );

  // the door leaf: closed bars the gap, open swings clear of it
  const doorCollider = rect(inX, H.halfX, H.door.z0, H.door.z1);
  colliders.push(doorCollider);
  let doorOpen = false;
  let doorAnim = 0; // eased 0 closed → 1 open
  const door = {
    x: hx + H.halfX - H.wallT / 2,
    z: hz + (H.door.z0 + H.door.z1) / 2,
    radius: 2.2,
    get isOpen() {
      return doorOpen;
    },
    toggle() {
      doorOpen = !doorOpen;
      if (doorOpen) colliders.splice(colliders.indexOf(doorCollider), 1);
      else colliders.push(doorCollider);
      return doorOpen;
    },
    update(dt) {
      const target = doorOpen ? 1 : 0;
      doorAnim += (target - doorAnim) * (1 - Math.exp(-dt * 7));
      hovel.doorPivot.rotation.y = doorAnim * H.door.openAngle;
    },
  };

  // the chest by the cot: E lifts the lid and opens the Chest panel; closing
  // the panel lowers it (main.js). The lid's angle is never saved.
  let chestOpen = false;
  let chestAnim = 0; // eased 0 shut → 1 open
  const chest = {
    get isOpen() {
      return chestOpen;
    },
    setOpen(v) {
      chestOpen = v;
    },
    update(dt) {
      const target = chestOpen ? 1 : 0;
      chestAnim += (target - chestAnim) * (1 - Math.exp(-dt * 6));
      hovel.chestLid.rotation.x = chestAnim * H.chest.openAngle;
    },
  };

  // the peg rack by the door: looks[tier] is the look of the weapon hanging
  // on that tier's pegs, or null for empty pegs. main.js keeps it in step.
  function setRackWeapons(looks) {
    hovel.rack.forEach((slot, tier) => (slot.group.visible = !!looks[tier]));
  }

  // The vow candle on the shelf (src/ui/vow.js): `left` is how much of it is
  // left (0..1) while it burns, or null — unlit, and whole again. main.js keeps
  // it in step with the save; update() makes the flame breathe.
  const cdl = hovel.candle;
  let candleLit = false;
  function setCandle(left) {
    candleLit = left !== null && left !== undefined;
    const h = cdl.height * (candleLit ? 0.3 + 0.7 * Math.max(0, Math.min(1, left)) : 1);
    cdl.stick.scale.y = h;
    cdl.stick.position.y = h / 2;
    cdl.wick.position.y = h + 0.008;
    cdl.flame.position.y = h + 0.012;
    cdl.flame.visible = candleLit;
  }
  setCandle(null);

  // the indoor camera zone + where you stand up from the cot
  const hovelInterior = {
    minX: hx - inX,
    maxX: hx + inX,
    minZ: hz - inZ,
    maxZ: hz + inZ,
    ceilY: terrainHeight(hx, hz) + H.ceilY,
  };
  const wakeSpot = { x: hx + H.wake.x, z: hz + H.wake.z };
  // where the sleep animation lays the player: cot centre, mattress top,
  // facing +z so the head falls back onto the pillow at the cot's -z end
  const bedRest = {
    x: hx + H.bed.x,
    z: hz + H.bed.z,
    y: terrainHeight(hx, hz) + H.bed.topY,
    facing: 0,
  };

  // what never moves, of all that stops a man: the householders' ways about their yards are found round these
  // (taken now, before anyone who walks has joined the list — the miller and the plough left out)
  const moving = [millerCollider, ...field.plough.colliders];
  const statics = colliders.filter((c) => !moving.includes(c));

  // The clerk: behind his counter by day, home in the wayside house by night
  // (clerk.js) — he walks between the two by the clock, and is abed soon
  // after he is home (his windows go dark). He breathes, watches, nods and
  // fidgets at the counter as before (alive.js drives that); clerk.js carries
  // him about. His day is read from the world's clock: it runs on under ?hour=.
  const ex = exch.clerk;
  let clerkGlow = 1; // what the clerk's own hours say of the wayside house's windows (dark once he is abed)
  const clerk = createClerk({
    figure: ex,
    booth: LAYOUT.exchequer,
    door: village.doors.wayside,
    colliders,
    avoid: [millerCollider], // he moves: his road is planned round what does not
    terrainHeight,
    clock: worldClock,
    glow: (k) => { clerkGlow = k; }, // the house goes dark only once his wife is asleep too (update(), below)
  });
  const exchequer = makeAlive({
    x: LAYOUT.exchequer.x,
    z: LAYOUT.exchequer.z,
    yaw: LAYOUT.exchequer.rotY,
    forward: Math.PI / 2, // he faces the counter on local +x
    stroll: clerk,
    sway: ex.sway,
    head: ex.head,
    gestures: [
      // counting the cloth: the right hand pats out coins in little rows
      { dur: 1.8, apply: (k) => { ex.armR.rotation.z = -1.15 + Math.sin(k * Math.PI * 4) * 0.12 * Math.sin(k * Math.PI); } },
      // reaching across to square the ledger
      { dur: 1.5, apply: (k) => { ex.armL.rotation.z = -1.15 + Math.sin(k * Math.PI) * 0.4; } },
    ],
  });
  exchequer.clerk = clerk;

  const interactables = [
    millerSpot, // follows him on his rounds (moved live by the stroll's onMove)
    // insideOnly: don't offer these through the walls
    { id: 'bed', label: 'your straw cot', x: hx + H.bedReach.x, z: hz + H.bedReach.z, radius: H.bedReach.radius, insideOnly: true },
    { id: 'ledger', label: 'the sleep ledger', x: hx + H.ledger.x, z: hz + H.ledger.z, radius: 1.5, insideOnly: true },
    { id: 'rack', label: 'the weapon rack', x: hx + 1.25, z: hz + H.rack.z, radius: 0.85, insideOnly: true },
    { id: 'vow', label: 'the vow candle', x: hx + H.candle.reach.x, z: hz + H.candle.reach.z, radius: H.candle.reach.radius, insideOnly: true },
    {
      id: 'chest',
      label: 'open the chest',
      x: hx + (H.chest.x0 + H.chest.x1) / 2,
      z: hz + (H.chest.z0 + H.chest.z1) / 2,
      // the cot crowds the chest's front, so you stand at its corner against
      // the -z wall (nearer the cot's corner, the cot is offered instead)
      radius: 1.1,
      insideOnly: true,
    },
    {
      id: 'treasury',
      label: 'the Exchequer’s table',
      // the counter front in world coords — the booth is rotated toward the path
      x: LAYOUT.exchequer.x + 0.9 * Math.cos(LAYOUT.exchequer.rotY),
      z: LAYOUT.exchequer.z - 0.9 * Math.sin(LAYOUT.exchequer.rotY),
      radius: 2.2,
    },
  ];

  // The strip's prompt hangs on whichever ridge the player is nearest: main.js
  // moves this spot and words its label every step (aimFieldSpot). The radius
  // is how far off that ridge's crest he may stand.
  field.spot = { id: 'field', label: 'the wheat field', x: LAYOUT.field.x, z: LAYOUT.field.z, radius: 1.25, row: 0 };
  interactables.push(field.spot);
  interactables.push(field.plough.spot); // the plough's handles: it moves the spot as it is wheeled about

  // The woman of the flax garth, the one neighbour who is at home: on her
  // bench, within, or at her door (src/folk/flaxwife.js). Her prompt hangs on
  // her, or on her door when she is within; main.js stages what E begins.
  const flaxwife = createFlaxwife({ scene, village, terrainHeight, colliders, clock: skyClock ?? (() => new Date()), pinned: folk.flaxwife ?? null, stranger: () => !!folk.stranger?.('flaxwife') });
  interactables.push(flaxwife.spot);
  // …and the clerk's wife, Agnes, at the wayside house (src/folk/clerkwife.js): the same, at her own bench and door
  const clerkwife = createClerkwife({ scene, village, terrainHeight, colliders, clock: skyClock ?? (() => new Date()), pinned: folk.clerkwife ?? null, stranger: () => !!folk.stranger?.('clerkwife') });
  interactables.push(clerkwife.spot);
  // Roger the farmer, about his yard and at the wheat field's fence by day, on the bench by his door of an
  // evening, within at night — where a knock brings him to the door (src/folk/farmer.js: a householder's body).
  const farmer = createFarmer({ scene, village, terrainHeight, colliders, statics, clock: skyClock ?? (() => new Date()), pinned: folk.farmer ?? null });
  interactables.push(farmer.spot);
  // …and the two young women (src/folk/maiden.js): the weaver's daughter at her door, spinning; the chandler's
  // daughter on her bench, peeling rushes. Once one of them is his wife (Bonds & Bloodline) she lives at the hovel
  // instead (src/folk/wife.js), and main.js keeps the body at her father's door within for good.
  const weaver = createWeaverMaid({ scene, village, terrainHeight, colliders, clock: skyClock ?? (() => new Date()), pinned: folk.weaver ?? null, stranger: () => !!folk.stranger?.('weaver') });
  const chandler = createChandlerMaid({ scene, village, terrainHeight, colliders, clock: skyClock ?? (() => new Date()), pinned: folk.chandler ?? null, stranger: () => !!folk.stranger?.('chandler') });
  interactables.push(weaver.spot, chandler.spot);
  const wife = createWife({ scene, terrainHeight, colliders, clock: skyClock ?? (() => new Date()) });
  const child = createChild({ scene, terrainHeight, colliders, clock: skyClock ?? (() => new Date()), wife });
  interactables.push(wife.spot, child.spot);

  // …and the householders: one to each of the other houses, at their work about the yard by day, at their ease
  // by the door of an evening, within at night (src/folk/householder.js; who they are: households.js)
  const householders = HOUSEHOLDS.map((spec) => createHouseholder({ spec, scene, village, terrainHeight, colliders, statics, clock: skyClock ?? (() => new Date()), pinned: folk.village ?? null }));
  for (const h of householders) interactables.push(h.spot);

  // The masters' woods (2026-12-07): the near wood about each master's place in the
  // Brackenwood and along its path, and the marker at each path's mouth
  // (masterwoods.js) — from streams of their own; their colliders join after
  // `statics` too. (Built before the east road since the merge of 2026-12-16, so
  // that the city's front — gate.js's ring and bars — and then the city stay the
  // tail of the list, as martia-contract.node.mjs holds: the bars come away last.)
  const masterwoods = buildMasterwoods({ scene, wood: scatter.wood, trees: scatter.trees });
  colliders.push(...masterwoods.colliders);

  // The east road, walkable all the way to Martia (since 2026-12-03): the
  // roadside (its woods, fences, a signpost and a waystone — roadside.js)
  // and the Foregate — the horse dealer's yard and the old houses before the
  // city's south gate (foregate.js) — in this same scene and on the same land
  // (terrain.js). Their colliders join the list
  // only now, after `statics` was taken: they stand far from every yard and road
  // the villagers plan round, and the village's own walkers never go there.
  const roadside = buildRoadside({ scene });
  colliders.push(...roadside.colliders);
  const foregate = buildForegate({ scene });
  colliders.push(...foregate.colliders);
  interactables.push(...foregate.spots);

  // Martia itself, beyond the Foregate: only its static front is here (src/scene/martia/gate.js). The city is
  // one lazy chunk, built by martia.load() — and its colliders join this same list then, after the Foregate's.
  // With gate.js's CITY_BUILT on, this adds the wall's ring of colliders and the gates' two bars, draws the shut
  // leaves and the signpost beyond the North Gate, and pushes the one 'north-road' spot into `interactables`
  // (RULINGS R6, after the Foregate's spots); the sky's clock goes on to the city, for its crowd's hour (R8).
  const martia = buildGate({ scene, colliders, interactables, clock: skyClock });

  // The dark that gathers where things meet the ground (occlusion.js), painted once into the colours of what
  // stands on the land — houses, the hovel and its furniture, the booths, trunks, stones, fences — and of the land
  // by them: a wall's foot, the ground under a tree's crown. Only colours change. What moves about the world
  // (the miller, the folk) is left alone, and so is the field's crop (drawn afresh as it grows).
  if (!classicLighting()) shadeContact([village.group, ...standing, scatter.meshes[0], roadside.group, foregate.root, masterwoods.group], landHeight); // (the land as drawn: past the walkable land the far trees stand on its hills)
  const crown = { oak: 2.1, pine: 1.45, birch: 1.2 }; // a tree's leaves reach this far out (× its size)
  const crowns = [...scatter.trees.filter((t) => Math.hypot(t.x, t.z) < 90), ...roadside.trees, ...masterwoods.trees] // (the backdrop's far trees stand on no land that is shaded)
    .map((t) => ({ x: t.x, z: t.z, r: (crown[t.kind] ?? 1.6) * t.s, crown: true }));
  if (!classicLighting()) shadeGround(terrain, [...statics, ...roadside.colliders, ...foregate.colliders, ...masterwoods.colliders, ...crowns]);

  dressBrackenley({ scene, terrain, scatter, flora, roadside, masterwoods, surfaceHeight, withWind,
    roadSurface, hovel, field, foregate, buildings: [village.group, village.live, ...standing, foregate.built] });

  // ambient life: smoke from the hovel's roof and the neighbours', motes, birds, butterflies
  const ambient = buildAmbient({
    smokeAt: { x: hx + H.smoke.x, y: terrainHeight(hx, hz) + H.smoke.y, z: hz + H.smoke.z },
    hearths: village.smokes,
    flowerSpots: flora.userData.patches,
  });
  scene.add(ambient.group);

  // HOME: all that is hidden while the city holds him (master design §4 "Hide": the village's groups, flora,
  // scatter's near mesh, the structures, the field, the campfire, ambient, every villager; the land, the
  // backdrop forest, the roadside and the Foregate stay; everything here is stepped as ever) — and, since main's
  // village came in (2026-12-16), the farmer, the two young women, the masters' woods and the hovel's window
  // halo. Published as world.home; the hide rule that applies it is CORE's (main.js). Checked against §4 by
  // CITY-assemble (2026-12-07): every group of that list that world.js holds is here. (Not here, for main.js
  // homeExtras: the four housewives' lamps and wall flames (flaxwife, clerkwife, weaver, chandler); the wife's
  // and the child's figures, built lazily —
  // asked each time through their groups(); the rats, his horse, the masters' places (ascent/mentors.js), the foes.)
  const home = [
    homeHandle('village', village.group),
    homeHandle('village-live', village.live),
    homeHandle('flora', flora),
    homeHandle('scatter-near', scatter.meshes[0]),
    homeHandle('hovel', hovel.group),
    homeHandle('granary', granary),
    homeHandle('dummy', dummy.group),
    homeHandle('campfire', campfire.group),
    homeHandle('exchequer', exch.group),
    homeHandle('clerk', exch.clerk.group),
    homeHandle('miller', mill.group),
    homeHandle('miller-props', mill.props),
    homeHandle('miller-shed', shed.group),
    homeHandle('field', field.group),
    homeHandle('ambient', ambient.group),
    homeHandle('flaxwife', flaxwife.rig.group),
    homeHandle('clerkwife', clerkwife.rig.group),
    homeHandle('farmer', farmer.rig.group),
    homeHandle('weaver', weaver.rig.group),
    homeHandle('chandler', chandler.rig.group),
    ...householders.map((h) => homeHandle(h.spec.id, h.rig.group)),
    homeHandle('masterwoods', masterwoods.group),
    homeHandle('hovel-halo', hovelHalo.points), // (Points, not a light: hidden as any mesh is)
  ];

  // Scenery that keeps moving whether or not a panel is open (main.js calls
  // this every slice of the loop): the hearth, the wind, and the sky — its
  // slow turning, its clouds, the shadow box centred on the player.
  let hearthT = 0;
  // the hens (a home upgrade): each pecks at the ground now and then, a few
  // quick dips of the head, and turns slowly about as she scratches
  let henClock = 0;
  const henTurns = hovel.henBirds.map((b) => b.hen.rotation.y);
  function stepHens(dt) {
    if (!homeUpgrades.hens.visible) return;
    henClock += dt;
    hovel.henBirds.forEach((b, i) => {
      const t = henClock + b.seed * 3;
      const cycle = t % (4.5 + b.seed);
      const peck = cycle < 1.2 ? Math.max(0, Math.sin(cycle * Math.PI * 2.5)) : 0;
      b.head.rotation.x = 1.1 * peck;
      b.hen.rotation.y = henTurns[i] + 0.7 * Math.sin(t * 0.23) + 0.3 * Math.sin(t * 0.61);
    });
  }

  // opts: { riding } — whether he is mounted, handed on to the city (its crowd gives a horse more room: R33, R34)
  function update(dt, playerPos, camera, opts) {
    stepHens(dt);
    village.livestock.update(dt, playerPos);
    // the wayside house's windows: lit while either of them is up, dark once he is abed and she asleep
    village.setGlow('wayside', clerkwife.asleep() ? clerkGlow : 1);
    // the hearth indoors: a small unsteady flame and the glow it throws
    hearthT += dt;
    const flick = 1 + Math.sin(hearthT * 11.3) * 0.08 + Math.sin(hearthT * 27.1) * 0.05;
    const fire = hovel.hearth;
    fire.flames.scale.set(flick, 1 + (flick - 1) * 2.5, flick);
    fire.flames.rotation.y += dt * 1.1;
    fire.glow.intensity = 2.2 * (1 + (flick - 1) * 1.4);
    fire.halo.material.opacity = 0.4 * flick;
    // the vow candle, lit: its flame swells and settles at a slow breath's pace —
    // in for four, out for six (the panel's own breathing keeps the same)
    if (candleLit) {
      const t = (hearthT % 10) / 10;
      const breath = t < 0.4 ? Math.sin((t / 0.4) * Math.PI / 2) : Math.cos(((t - 0.4) / 0.6) * Math.PI / 2);
      const s = 0.8 + breath * 0.45 + Math.sin(hearthT * 17.3) * 0.04;
      cdl.flame.scale.set(1, s, 1);
      cdl.glow.material.opacity = 0.35 + breath * 0.35;
    }

    windTime.value += dt;
    sky.update(dt, playerPos, camera);
    ambient.update(dt, camera);
    field.update(dt); // what flies up from the work
    // the Foregate: only drawn while it could be in sight (the land hides it
    // past a bend or two of the road), and its horses only stirred near by
    const toForegate = Math.hypot(playerPos.x - MARTIA.x, playerPos.z - MARTIA.z);
    foregate.root.visible = toForegate < 260;
    foregate.update(dt, playerPos);
    martia.update(dt, playerPos, camera, opts); // the gates' leaves, the city's load within 260, then the city (gate.js)
  }

  // the village plan on the map draws the real trees and boulders
  const mapMarks = { trees: scatter.trees, rocks: scatter.rocks, forest: scatter.forest }; // (forest: the wood beyond, for the baseline dump alone)

  return { colliders, interactables, sky, campfire, dummy, door, chest, setRackWeapons, setCandle, candle: cdl, exchequer, miller, flaxwife, clerkwife, weaver, chandler, wife, child, farmer, householders, field, village, foregate, roadside, masterwoods, homeUpgrades, applyHomeUpgrades, hovelInterior, wakeSpot, bedRest, mapMarks, update, martia, home };
}
