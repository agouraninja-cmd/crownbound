import * as THREE from 'three';
import { raiseRoom } from '../roomkit.js';
import { createSoup, joinSoups, writeYardWall, writePaving } from '../faces.js';
import { mesh, bakeDeep } from '../../meshUtils.js';
import { anvil, trough, barrel, crate, workbench, timberStack, wheel } from '../../peaks/props.js';
import { DATA } from '../../../martia/data/smith.js';
import { sealFrame } from '../smithSeal.js';

// A SITE OF MARTIA — sites/smithy.js: THE SMITHY, on the Strip's east side. Owner: SMITHY (with src/martia/smith.js,
// src/martia/data/smith.js and src/ui/smith.js). LAZY: reached only through the Martia chunk (city.js SITE_TABLE,
// id 'smithy', ground plan.SITES.smithy).
//
// The contract (DISTRICT-COMMON, RULINGS R19, R20):
//   buildSmithy(kit, plan) → { furnish(), update(dt, playerPos), setNight(k), nameBoards }
//   · `kit` is this site's own kit (citykit.js createKit): every write is made HERE, before buildSmithy returns (the
//     city copies the kit's stores once, as its handle is made). Every number is a MAP number (x east, z south),
//     laid out from plan.SITES.smithy (its rect and its street door), never typed from a document.
//   · furnish() makes meshes only (the forge's finish() and the yard's dressing); update() shows the forge's
//     furnishing and the yard's dressing while he is near (room.near: an open-sided room, within 40, hidden beyond
//     46); setNight(k) sets its glow. NO people and nothing that moves: the smith, the apprentice, the grindstone's turning stone, the
//     sparks, the rocking test post and the barding on the horse-form are the district's (RULINGS R21), at the
//     places below.
//
// WHAT STANDS HERE
//   THE FORGE ('smithy-forge'): the lot's street end, FORGE_D deep and the lot's whole length, its west side left
//     whole open to the Strip under a beam (the room kit's `open`), a sign board with an anvil over it. Against the
//     back (east) wall the forge's hearth with its bellows (the room kit's 'forge': coals and halos, no light) and
//     its chimney; the anvil before it (the smith works between the two, facing the street); the quench trough
//     beside the anvil; racks of blades and of plate on the north wall, tools and a workbench on the south; the
//     grindstone's trestle and its water trough at the north-west corner (its stone is the district's); a wooden
//     horse-form at the south (the barding on it is the district's); lanterns; a door in the back wall to the yard.
//   THE YARD ('smithy-yard'): the rest of the lot, behind the forge, walled on its three other sides and paved in
//     rough flags; a woodpile, barrels, crates and a spare wheel along its walls; the TEST POST in its middle (its
//     collider here, its body the district's). The yard alone is a ZONE with peace: false (kit.room, no ceilY): he
//     may swing at the post there and nowhere else in the smithy.
//
// WHAT THE DISTRICT READS (city.sites.smithy, WORLD):
//   marks   forge (before the anvil, facing it: where `smith go` stands him), street (on the Strip before the
//           forge, facing in), yard (in the yard, facing the post), grindstone (at the stone, facing it)
//   places  smith (at the anvil, facing it), apprentice (at the bellows, facing them), mind (where the apprentice
//           stands minding the forge at night, facing the street), anvil ({ x, z, y: its face }), post ({ x, z, r,
//           top }), form (the barding's origin on the horse-form, facing along it), stone ({ x, z, facing, y: the
//           axle's height, r: the stone's radius, w: its width }: facing points from the stone to the man at it),
//           yard (the zone's rect)
//   spots   (district 'smith') forge (kind 'panel': "Talk to the smith"), grindstone (kind 'buy': "Sharpen your
//           blade"), smith-seal (the fingerprint plate beside the shields)
//   rooms   'smithy-forge' (peace), 'smithy-yard' (a zone: peace false)
//
// raiseSmithy(kit, plan) → { built, room, layout } is the same build with its insides handed back, for the
// smithy's bench (the room's audit(), the layout's numbers).
// raiseSmithySteps / buildSmithySteps are the same two as generators that yield (a word: what was just made)
// between the pieces of the build, so the city can draw a frame between them (city.js SITE_TABLE `steps`, RULINGS
// R48: no slice of the city's build over 8 ms). Every write is the same, in the same order: only the pauses
// differ. The city calls buildSmithySteps; the synchronous two run the generator to its end.

const PI = Math.PI;
const EAST = PI / 2; // a facing on the map: forward is (sin f, cos f)
const WEST = -PI / 2;
const NORTH = PI;
const SOUTH = 0;
export const FORGE_D = 9; // the forge's depth from the street
export const YARD_H = 2.6; // the yard walls' height
const WALL = 0.5; // the yard walls' thickness (the room kit's WALL_T)
export const POST = { r: 0.22, top: 1.62 }; // the test post (the district draws it; its spring is the district's)
export const STONE = { r: 0.42, w: 0.15, axle: 0.66 }; // the grindstone's stone (the district's) and its axle
const ANVIL_S = 0.7; // the anvil's scale (the props' own is 0.82 high at its face)

export function buildSmithy(kit, plan) {
  return raiseSmithy(kit, plan).built;
}
export function* buildSmithySteps(kit, plan) {
  return (yield* raiseSmithySteps(kit, plan)).built;
}
export function raiseSmithy(kit, plan) {
  return drain(raiseSmithySteps(kit, plan));
}
// a generator run to its end at once: what it returns
function drain(steps) {
  for (;;) {
    const { value, done } = steps.next();
    if (done) return value;
  }
}

export function* raiseSmithySteps(kit, plan) {
  const site = plan.SITES.smithy;
  const { x0, x1, z0, z1 } = site;
  const fx1 = x0 + FORGE_D; // the forge's back wall (outer)
  const midZ = (z0 + z1) / 2;
  const doorZ = site.door?.mz ?? midZ; // the street door: the middle of the open front

  // ======================================================================================== THE FORGE
  const forge = raiseRoom(kit, {
    id: 'smithy-forge',
    x0,
    x1: fx1,
    z0,
    z1,
    open: 'w', // whole open to the Strip
    height: 3.8,
    storeysAbove: 0,
    style: { floorA: 0x72675f, floorB: 0x615a55, plaster: 0xad9781, wainscot: 0x4c382b, ceiling: 0x716056 },
    emissive: [0.42, 0.24, 0.1], // the fire's glow on the walls at night: warmer than a room's lamps
    doors: [{ side: 'e', at: z1 - 3, width: 1.6 }], // to the yard
    windows: [
      { side: 's', at: x0 + 1.6 },
      { side: 's', at: x0 + 5.1 },
    ],
  });
  yield 'forge';
  // solid things first (each stand point is chosen clear of what stands already)
  const hearthZ = z0 + 5;
  const hearth = forge.hearth({ side: 'e', at: hearthZ, kind: 'forge' }); // the bellows on its south side (+x of its frame)
  yield 'hearth';
  // the hearth's own frame (as the room kit's: forward into the room, local x to the bellows' side)
  const hf = hearth.front.facingMap - PI;
  const hearthAt = (lx, lz) => ({ mx: hearth.fire.mx + lx * Math.cos(hf) + lz * Math.sin(hf), mz: hearth.fire.mz - lx * Math.sin(hf) + lz * Math.cos(hf) });
  forge.put(firebrick(), { ...hearthAt(0, 0), facingMap: hf });
  // the anvil before the hearth, its face toward the hearth (where the smith stands, facing the street)
  // (at 0.7 of the props' anvil its face stands 0.57 high: where the townsfolk smith's hammer lands, 0.6 before his feet)
  const anvilAt = { mx: x0 + 6.1, mz: hearthZ };
  const theAnvil = anvil({ seed: 0x5a1, s: ANVIL_S });
  forge.put(theAnvil, { mx: anvilAt.mx, mz: anvilAt.mz, facingMap: EAST, solid: true });
  yield 'anvil';
  forge.put(trough({ len: 1.4, w: 0.55, h: 0.55, seed: 0x5a2 }), { mx: x0 + 6.0, mz: z0 + 2.8, facingMap: SOUTH, solid: true });
  yield 'trough';
  forge.rack({ side: 'n', at: x0 + 3.4, with: 'blades', w: 1.6 });
  yield 'rack';
  forge.rack({ side: 'n', at: x0 + 5.4, with: 'plate', w: 1.4 });
  yield 'rack';
  // The wall stays solid. The smith's two shield displays open onto the
  // passage, entered with E just like the steps down to the knights' club.
  const seal = forge.against('n', x0 + 7);
  forge.put(sealFrame(), seal);
  kit.rect(seal.mx, seal.mz + 0.15, 0.82, 0.15);
  kit.place('seal', seal);
  kit.place('touch', { mx: seal.mx + 1.02, mz: seal.mz + 0.263, y: 1.13 });
  kit.place('sealWalk', [
    { mx: seal.mx + 0.04, mz: hearthZ - 1.15 },
    { mx: seal.mx + 0.73, mz: z0 + 2.1 },
    { mx: seal.mx + 0.73, mz: seal.mz + 0.79, facingMap: NORTH },
  ]);
  yield 'seal';
  forge.rack({ side: 's', at: x0 + 3.2, with: 'tools', w: 1.4 });
  yield 'rack';
  const bench = forge.against('s', x0 + 6.6, 0.38);
  forge.put(workbench({ seed: 0x5a3 }), { ...bench, solid: true });
  yield 'workbench';
  forge.put(barrel({ r: 0.3, h: 0.8, seed: 0x5a4 }), { mx: fx1 - 1.0, mz: hearthZ + 2.6, solid: true }); // coal, by the bellows
  yield 'barrel';
  // the grindstone: a trestle and a water trough under the stone (the stone itself turns: the district's)
  const stoneAt = { mx: x0 + 1.7, mz: z0 + 2.6, facingMap: SOUTH }; // the man at it stands to the south, facing north
  forge.put(grindstoneFrame(), { ...stoneAt, solid: { hx: 0.5, hz: 0.36 } });
  yield 'grindstone';
  // the wooden horse-form, head to the street (the barding on it is the district's)
  const formAt = { mx: x0 + 4.2, mz: z1 - 6.4, facingMap: WEST };
  forge.put(horseForm(), { ...formAt, solid: { hx: 0.34, hz: 1.02 } });
  yield 'horse form';
  forge.lantern({ mx: x0 + 5.0, mz: hearthZ + 0.8, y: 2.7, hung: true });
  forge.lantern({ mx: formAt.mx, mz: formAt.mz, y: 2.7, hung: true });
  forge.lantern({ side: 'n', at: x0 + 1.4 });
  forge.lantern({ side: 's', at: x0 + 8.0 });
  yield 'lanterns';
  forge.sign({ side: 'w', at: doorZ, pictogram: 'anvil' });
  yield 'sign';
  // Center the painted shop name above the anvil. It shares the city's sign atlas.
  const field = 0x692112;
  const board = forge.nameBoard({ side: 'w', at: hearthZ, width: 3.8, field, frame: 0x362d29 });
  const corner = (dz, y) => [x0 - 0.09, y, hearthZ + dz];
  const nameBoards = [{
    text: DATA.labels.name, color: field, caps: true,
    corners: [corner(-1.83, board.y0 + 0.07), corner(1.83, board.y0 + 0.07),
      corner(1.83, board.y1 - 0.07), corner(-1.83, board.y1 - 0.07)],
  }];
  yield 'name board';

  // ======================================================================================== THE YARD
  const yard = { x0: fx1, x1, z0, z1 };
  const walls = [
    { x0: fx1, x1, z0, z1: z0 + WALL }, // north
    { x0: x1 - WALL, x1, z0: z0 + WALL, z1: z1 - WALL }, // east, on eastStreet's side
    { x0: fx1, x1, z0: z1 - WALL, z1 }, // south, on the smith's lane
  ];
  const shell = { head: createSoup(), tail: createSoup() };
  walls.forEach((w, i) => {
    kit.rect((w.x0 + w.x1) / 2, (w.z0 + w.z1) / 2, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2);
    kit.sightBox({ ...w, top: YARD_H });
    writeYardWall(shell, w, { height: YARD_H, seed: 0x5a70 + i });
  });
  const wallMesh = new THREE.Mesh(joinSoups([shell.head, shell.tail]), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  wallMesh.name = 'smithy-yard-walls';
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  kit.add(wallMesh);
  yield 'yard walls';
  // its rough flags, 0.05 above the land (the city leaves a site's ground unpaved)
  const inner = { x0: fx1, x1: x1 - WALL, z0: z0 + WALL, z1: z1 - WALL };
  const flags = createSoup();
  writePaving(flags, inner, 'yard', 0x5a7d);
  const floor = new THREE.Mesh(
    joinSoups([flags], { oy: -0.02 }),
    new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  );
  floor.name = 'smithy-yard-floor';
  floor.receiveShadow = true;
  kit.add(floor);
  yield 'yard floor';
  // the zone: the one ground of the smithy where the peace does not hold
  kit.room({ id: 'smithy-yard', ...yard, peace: false });
  // the test post, in the middle of the yard (its body and its rocking are the district's)
  const post = { mx: (fx1 + x1 - WALL) / 2, mz: midZ };
  kit.circle(post.mx, post.mz, POST.r);
  // the yard's dressing along its walls: its colliders now, its meshes in furnish()
  const dressing = [
    { make: () => timberStack({ len: 2.2, n: 3, rows: 2, round: true, seed: 0x5a81 }), mx: fx1 + 3.2, mz: z0 + WALL + 0.55, f: SOUTH },
    { make: () => barrel({ r: 0.32, h: 0.9, seed: 0x5a82 }), mx: x1 - WALL - 0.55, mz: z0 + WALL + 0.55, f: SOUTH },
    { make: () => barrel({ r: 0.3, h: 0.8, seed: 0x5a83 }), mx: x1 - WALL - 0.55, mz: z0 + WALL + 1.3, f: SOUTH },
    { make: () => crate({ w: 0.7, h: 0.6, d: 0.7, seed: 0x5a84 }), mx: x1 - WALL - 0.6, mz: z1 - WALL - 0.6, f: WEST },
    { make: () => crate({ w: 0.6, h: 0.5, d: 0.6, open: true, seed: 0x5a85 }), mx: x1 - WALL - 1.45, mz: z1 - WALL - 0.5, f: WEST },
    { make: () => wheel({ r: 0.55, lean: 0.2, seed: 0x5a86 }), mx: fx1 + 3.0, mz: z1 - WALL - 0.25, f: NORTH },
  ];
  for (const d of dressing) {
    d.prop = d.make();
    const sd = d.prop.userData.solid;
    if (Number.isFinite(sd?.r)) kit.circle(d.mx, d.mz, sd.r);
    else kit.rect(d.mx, d.mz, sd.hx, sd.hz, d.f);
    yield 'yard dressing';
  }

  // ======================================================================================== MARKS
  const yardDoor = forge.doors.find((d) => d.side === 'e');
  const stand = { mx: stoneAt.mx, mz: stoneAt.mz + 0.95 }; // where he stands at the grindstone
  kit.mark('forge', anvilAt.mx - 1.2, anvilAt.mz, { facingMap: EAST });
  kit.mark('street', x0 - 1.6, doorZ, { facingMap: EAST });
  kit.mark('yard', yardDoor.outside.mx + 1.2, post.mz, { facingMap: EAST });
  kit.mark('grindstone', stand.mx, stand.mz, { facingMap: NORTH });

  // ======================================================================================== PLACES
  kit.place('smith', { mx: anvilAt.mx + 0.6, mz: anvilAt.mz, facingMap: WEST }); // the anvil's face 0.6 before his feet
  kit.place('apprentice', { ...hearthAt(1.1, 0.8), facingMap: hearth.front.facingMap }); // at the bellows' lever
  kit.place('mind', { mx: anvilAt.mx - 0.5, mz: anvilAt.mz + 1.4, facingMap: WEST });
  kit.place('anvil', { mx: anvilAt.mx, mz: anvilAt.mz, y: theAnvil.userData.h }); // y: its face
  kit.place('post', { mx: post.mx, mz: post.mz, r: POST.r, top: POST.top });
  // the barding's origin on the form: the form's middle less a quarter along its facing (the barding is longer at the head)
  kit.place('form', { mx: formAt.mx - 0.245 * Math.sin(formAt.facingMap), mz: formAt.mz - 0.245 * Math.cos(formAt.facingMap), facingMap: formAt.facingMap });
  kit.place('stone', { mx: stoneAt.mx, mz: stoneAt.mz, facingMap: stoneAt.facingMap, y: STONE.axle, r: STONE.r, w: STONE.w });
  kit.place('yard', yard);

  // ======================================================================================== SPOTS (district 'smith')
  kit.spot({ id: 'forge', kind: 'panel', district: 'smith', mx: anvilAt.mx - 1.2, mz: anvilAt.mz + 0.3, radius: 1.8, label: DATA.labels.forge });
  kit.spot({ id: 'grindstone', kind: 'buy', district: 'smith', mx: stand.mx, mz: stand.mz, radius: 1.1, label: DATA.labels.grindstone });
  kit.spot({ id: 'smith-seal', kind: 'door', district: 'smith', mx: seal.mx, mz: seal.mz + 1.05, radius: 1.34, label: DATA.labels.seal });

  let yardDressing = null; // (made in furnish(); shown and hidden with the forge's furnishing: two draws saved far off)
  const built = {
    nameBoards,
    furnish() {
      forge.finish();
      if (yardDressing) return;
      const g = new THREE.Group();
      g.name = 'smithy-yard-dressing';
      for (const d of dressing) {
        d.prop.position.set(d.mx, 0, d.mz);
        d.prop.rotation.set(0, d.f, 0);
        g.add(d.prop);
      }
      yardDressing = kit.add(bakeDeep(g, { smallBelow: 0.3 }));
    },
    update(dt, playerPos) {
      const near = forge.near(playerPos);
      if (yardDressing) yardDressing.visible = near;
    },
    setNight(k) {
      forge.setGlow(k);
    },
  };
  const layout = { forge: { x0, x1: fx1, z0, z1 }, yard, walls, hearth, anvil: anvilAt, stone: stoneAt, stand, form: formAt, post, dressing };
  return { built, room: forge, layout };
}

// Individually set, staggered firebricks over the hearth's mortar, and a
// riveted iron hood. Folded into the forge's furniture in one draw.
function firebrick() {
  const g = new THREE.Group();
  const clay = [0x883c27, 0x773a29, 0x964d33, 0x632e22, 0xa05332];
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 5 + j % 2; i++) {
      const left = Math.max(0, i - (j % 2) / 2), right = Math.min(5, i + 1 - (j % 2) / 2);
      const color = j === 5 ? 0x3c302c : clay[(3 * i + j) % clay.length];
      g.add(mesh(new THREE.BoxGeometry((right - left) * 0.3 - 0.012, 0.125, 0.044), color,
        { x: (left + right - 5) * 0.15, y: 0.07 + 0.14 * j, z: 0.518 }));
    }
  }
  for (const y of [0.835, 1.855]) {
    g.add(mesh(new THREE.BoxGeometry(1.65, 0.11, 0.09), 0x302724, { y, z: 0.56 }));
    for (let i = -3; i <= 3; i++) {
      g.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.024, 6), 0xa68a69,
        { x: 0.25 * i, y, z: 0.611, rx: PI / 2 }));
    }
  }
  return g;
}

// The grindstone's trestle (front +z: where the man stands): two oak uprights either side of the stone carrying its
// iron axle, a crank on the axle's west end, a little trough of water under the stone, braced feet. The stone itself
// is the district's (it turns). Plain meshes: the room kit folds them into the forge's furnishing.
function grindstoneFrame() {
  const g = new THREE.Group();
  const oak = 0x6a4a30;
  const dark = 0x4a3424;
  const { r, w, axle } = STONE;
  const gap = w / 2 + 0.07;
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.BoxGeometry(0.08, axle + 0.06, 0.1), oak, { x: s * gap, y: (axle + 0.06) / 2 }));
    g.add(mesh(new THREE.BoxGeometry(0.1, 0.07, 0.64), dark, { x: s * gap, y: 0.035 }));
  }
  g.add(mesh(new THREE.BoxGeometry(2 * gap + 0.14, 0.06, 0.06), dark, { y: 0.16, z: -0.22 }));
  g.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 2 * gap + 0.3, 6), 0x2f3135, { y: axle, rz: PI / 2 }));
  // the crank on the west end
  g.add(mesh(new THREE.BoxGeometry(0.03, 0.2, 0.03), 0x2f3135, { x: -gap - 0.15, y: axle - 0.09 }));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 5), dark, { x: -gap - 0.21, y: axle - 0.18, rz: PI / 2 }));
  // the water trough under the stone
  const tw = w + 0.12;
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.03, 0.16, 2 * r + 0.1), oak, { x: s * (tw / 2), y: 0.2 }));
  g.add(mesh(new THREE.BoxGeometry(tw, 0.03, 2 * r + 0.1), oak, { y: 0.12 }));
  g.add(mesh(new THREE.BoxGeometry(tw - 0.04, 0.02, 2 * r + 0.06), 0x5fb6c4, { y: 0.24, shadow: false }));
  return g;
}

// The wooden horse-form the barding is shown on (front +z: its head): a barrel body of planks on four splayed legs,
// a neck post rising forward and a blocky head — sized to the barding as horse.js draws it alone (bardingModel: its
// skirt from about 0.84 up, its back at 1.26, its head piece at 1.24–1.59 from 1.0 to 1.2 forward of its origin).
// Its origin is the middle of its footprint; the barding's own origin stands 0.245 behind it (the place 'form').
function horseForm() {
  const g = new THREE.Group();
  const pine = 0xa47e52;
  const dark = 0x6d5236;
  const o = -0.245; // the barding's origin along z
  // the body: a long box with its corners pared (an octagon in section)
  const body = new THREE.CylinderGeometry(0.19, 0.19, 1.12, 8);
  g.add(mesh(body, pine, { y: 1.04, z: o - 0.06, rx: PI / 2 }));
  // four legs, splayed out and down to the ground
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const foot = new THREE.Vector3(sx * 0.26, 0, o + sz * 0.62);
    const hip = new THREE.Vector3(sx * 0.1, 0.98, o + sz * 0.42 - 0.06);
    const len = foot.distanceTo(hip);
    const leg = mesh(new THREE.BoxGeometry(0.07, len, 0.07), dark);
    leg.position.copy(foot).add(hip).multiplyScalar(0.5);
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), hip.clone().sub(foot).normalize());
    g.add(leg);
  }
  // a stretcher between each pair of legs
  for (const sz of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), dark, { y: 0.32, z: o + sz * 0.55 - 0.06 }));
  // the neck post and the head
  const neckFoot = new THREE.Vector3(0, 1.08, o + 0.46);
  const neckTop = new THREE.Vector3(0, 1.42, o + 0.92);
  const neck = mesh(new THREE.BoxGeometry(0.14, neckFoot.distanceTo(neckTop), 0.12), pine);
  neck.position.copy(neckFoot).add(neckTop).multiplyScalar(0.5);
  neck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), neckTop.clone().sub(neckFoot).normalize());
  g.add(neck);
  g.add(mesh(new THREE.BoxGeometry(0.14, 0.16, 0.36), pine, { y: 1.42, z: o + 1.06, rx: 0.35 }));
  return g;
}
