// Buildings with insides in the village's one world, proved in plain node (a dev tool, not the game):
//   node scripts/bench/insides.node.mjs
// THE FOUR MASTERS build their places into the village's own world: a stone house of two storeys, a
// hall on a plinth, a workshop under the ground. What they build ON is tried here, on a PROTOTYPE
// made with those modules alone (nothing drawn): a dark stone house of two storeys (interiors.md
// Recipe 1, every number) with a heavy door, stood on clear ground of the real village world
// (buildWorld), walked by the real createPlayer and seen by the real createOrbitCamera — wired as
// main.js wires the village, with main.js's own pieces lifted out of its text and run here (main.js
// itself cannot be loaded in node: it opens the renderer at its top).
//   · insides.js — off every slab and ramp the ground is the land, bit for bit, from whatever height
//     it is asked; on them, the floor his feet are on; the room by the height of his FEET; peaceAt;
//   · the house walked: stopped at the shut door, in at the open one, up the stair onto the upper floor
//     (no rise in one step bigger than a walk's), held upstairs at the wall over the door and at the
//     stairwell; a Rising Cut at the well held by a rail run to the ceiling (and carried over one 1.1
//     high, as the survey found: the check can fail); a Rising Cut under the upper floor lands below;
//   · swing.js — the door: its box PARKED when open (its place in the world's list kept), back only
//     when it is home; a close refused while he stands where the leaf sweeps, allowed once he is
//     clear; a closing door gives way to a man who steps into it; the eye's box in the guard only while
//     shut; the rider's bar; its sounds at the frame, once each, softer far off, none past hearing;
//   · E — main.js's own chooser: a spot upstairs offered only upstairs, one below only below, one with
//     a room only in that room; a leap takes no spot from him;
//   · the camera — in each storey the eye keeps to its room, under its ceiling, never in a wall;
//     outside, his back to the SHUT door, it stops at the leaf (crowded); the door open, it goes in;
//   · bump.js — with no floor given, the same answer as bump.js before the masters (its own text, from
//     git) on every collider of the built village world and the house, over thousands of random calls;
//     with a floor, heights honoured (a ground-floor bolt goes out under the wall over the door, an
//     upstairs one is stopped by it; a ground-floor post lets an upstairs bolt by);
//   · interior.js — three's own renderer (scripts/bench/gl-book.mjs) compiles NO program again as the
//     one room light is moved and eased in and out of the rooms: the count of lights never changes (a
//     light added on the way in would: the check can fail); the fill's patch finds its places in three's
//     Lambert shader, one program for every fill;
//   · camera.js — glideTo with a distance carries the zoom on the glide's own curve (the eye never flies
//     out first, as a zoomTo beside a glide does); a wheel or zoomTo after it takes the zoom back;
//   · THE VILLAGE AS IT WAS: main.js's wiring before the masters and now — the ground, E's chooser, the
//     eye (camera.js before and now, over the same walk, glides and zooms) — not one number differs off
//     the house, and the room light never lights.
// Exits 1 on any fault. Run it after touching insides.js, swing.js, interior.js, floors.js, bump.js,
// camera.js or main.js's village wiring (its ground, the eye's rooms and guard, E's chooser).
import './ascent-dom.mjs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, VILLAGE_R, walkGap } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createSwing, leafSweep, rectSweep } = await import('../../src/scene/swing.js');
const { insideMaterial, caveMaterial, dress, createRoomLight, CAVE_FILL } = await import('../../src/scene/interior.js');
const { reaches } = await import('../../src/scene/floors.js');
const { makeRng, mesh, bakeDeep } = await import('../../src/scene/meshUtils.js');
const bump = await import('../../src/combat/bump.js');
const { bookGL } = await import('./gl-book.mjs');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const say = (...a) => console.log(...a);
const f3 = (v) => (Math.round(v * 1000) / 1000).toFixed(3);
const DT = 1 / 60;

// ---------- the tree before THE FOUR MASTERS, to compare against ----------
const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const BEFORE = 'b83597132ffe1d528e67a516699209984220489b'; // the base the masters were built on
function atBefore(rel) {
  try {
    return execFileSync('git', ['show', `${BEFORE}:${rel}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
  } catch {
    return null; // no git here, or a clone without that commit: the comparison is skipped, and said
  }
}
// a module as it was then: its own text, its imports pointed at today's tree (this work changed none of
// them), loaded from a file of its own
let scratch = null;
async function moduleBefore(rel) {
  let text = atBefore(rel);
  if (text === null) return null;
  const here = new URL(`../../${rel}`, import.meta.url);
  text = text
    .replace(/(from\s+)'(\.{1,2}\/[^']+)'/g, (_, f, p) => `${f}'${new URL(p, here).href}'`)
    .replace(/(from\s+)'three'/g, `$1'${import.meta.resolve('three')}'`);
  scratch ??= mkdtempSync(join(tmpdir(), 'crownbound-before-'));
  const file = join(scratch, rel.replace(/[\\/]/g, '_') + '.mjs');
  writeFileSync(file, text);
  return import(pathToFileURL(file).href);
}

// A piece of main.js, out of its own text: from the line that begins `from` to the end of that
// statement — the line itself, or, where the line opens a block, through the lone `}` / `};` that
// closes it. lifted() runs it in a scope of our own (what it reads of main.js's) → `name` after.
function piece(text, from) {
  const found = text.indexOf(from);
  if (found < 0) throw new Error(`main.js has no line beginning "${from}" — this bench must be taught its new shape`);
  const at = text.lastIndexOf('\n', found) + 1; // (the whole line: whatever else it holds is lifted with it)
  const eol = text.indexOf('\n', found);
  if (!/\{\s*$/.test(text.slice(at, eol))) return text.slice(at, eol);
  const close = /\n\};?\n/.exec(text.slice(eol));
  return text.slice(at, eol + close.index + close[0].length);
}
// the whole lines from the one holding `first` through the one holding `last`, both found after `anchor`
function lines(text, anchor, first, last) {
  const from = text.indexOf(first, text.indexOf(anchor));
  const to = text.indexOf(last, from);
  if (text.indexOf(anchor) < 0 || from < 0 || to < 0) throw new Error(`main.js has no "${first}" … "${last}" after "${anchor}" — this bench must be taught its new shape`);
  return text.slice(text.lastIndexOf('\n', from) + 1, text.indexOf('\n', to));
}
// a method of one of main.js's object literals: from its head to the `}` that closes it at its own indent
function method(text, head) {
  const at = text.indexOf(head);
  if (at < 0) throw new Error(`main.js has no method "${head}" — this bench must be taught its new shape`);
  const indent = text.slice(text.lastIndexOf('\n', at) + 1, at);
  const close = text.indexOf(`\n${indent}}`, at);
  return text.slice(at, close + indent.length + 2);
}
const lifted = (text, scope, name) => new Function(...Object.keys(scope), `'use strict';\n${text}\nreturn ${name ?? 'undefined'};`)(...Object.values(scope));
const MAIN = readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n'); // (a Windows checkout's line ends)
const MAIN_BEFORE = atBefore('src/main.js');

// ---------- the world, as main.js puts the village together ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const field = world.field;
const countPointLights = () => {
  let n = 0;
  scene.traverse((o) => o.isPointLight && n++);
  return n;
};
const lightsBefore = countPointLights();
const insides = createInsides(terrainHeight); // (main.js: made before the player's ground is set)
const roomLight = createRoomLight(scene); // (main.js: in the village scene at load, at nothing)
want(countPointLights() === lightsBefore + 1 && roomLight.light.intensity === 0, `the room light is one light more, made at nothing (${lightsBefore} → ${countPointLights()}, intensity ${roomLight.light.intensity})`);
// ...stepped by main.js's own two lines of step() (lifted), for the man `lightMan.pos` stands for
const lightMan = { pos: { x: 0, y: 0, z: 0 } };
const stepLight = lifted(
  `const stepLight = (dt) => {\n${piece(MAIN, 'roomLight.set(insides.roomAt(player.pos.x, player.pos.y, player.pos.z));')}\n${piece(MAIN, 'roomLight.update(dt);')}\n};`,
  { roomLight, insides, player: lightMan },
  'stepLight',
);
const villageColliders = world.colliders.length;

const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
lifted(piece(MAIN, 'player.groundAt = (x, z, fromY) =>'), { player, insides, field }); // the village ground, with insides
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
const homeSight = lifted(piece(MAIN, 'const homeSight = (x, y, z, dx, dy, dz, length) =>'), { world, insides }, 'homeSight');
// the eye's wiring at load (main.js's own lines, homeSight with them): its ground, its rooms, its guard
const wireNow = (orbitCam, ins = insides) =>
  lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides: ins, villageRooms, world });
const chooser = (w, p) => lifted(`${piece(MAIN, 'function insideHovel() {')}\n${piece(MAIN, 'function nearestInteractable() {')}`, { world: w, player: p, insides }, 'nearestInteractable');

// ---------- a site: clear ground inside the clearing, well away from the hovel ----------
// (found, not fixed: whatever comes to stand in the clearing, the prototype goes where nothing is)
const HX = 6;
const HZ = 6;
function clearSite() {
  const pad = 1.2; // clear of everything by this, steps and the walk-up before the door included
  for (let r = 36; r <= 70; r += 2) {
    for (let a = 0; a < Math.PI * 2; a += 0.07) {
      const x = Math.round(Math.cos(a) * r * 10) / 10;
      const z = Math.round(Math.sin(a) * r * 10) / 10;
      const box = { minX: x - HX - pad, maxX: x + HX + pad, minZ: z - HZ - pad, maxZ: z + HZ + 5 + pad };
      const corners = [[box.minX, box.minZ], [box.maxX, box.minZ], [box.minX, box.maxZ], [box.maxX, box.maxZ]];
      if (corners.some(([cx, cz]) => Math.hypot(cx, cz) > VILLAGE_R - 2)) continue; // (the clearing is round: the corners in, all in)
      if (world.colliders.some((c) => touches(c, box))) continue;
      if (world.interactables.some((s) => touches({ x: s.x, z: s.z, r: (s.radius ?? 2) + 1 }, box))) continue;
      let lo = Infinity;
      let hi = -Infinity;
      let strip = false;
      for (let px = box.minX; px <= box.maxX; px += 0.5) {
        for (let pz = box.minZ; pz <= box.maxZ; pz += 0.5) {
          const h = terrainHeight(px, pz);
          lo = Math.min(lo, h);
          hi = Math.max(hi, h);
          if (field.riseAt(px, pz) !== 0) strip = true;
        }
      }
      if (strip || hi - lo > 1.0) continue; // (off the strip, and level enough for a plinth and its steps)
      return { x, z };
    }
  }
  throw new Error('no clear site for the prototype in the clearing');
}
// does collider c (any shape) come within the upright box b?
function touches(c, b) {
  if (c.r !== undefined) {
    const nx = Math.min(Math.max(c.x, b.minX), b.maxX);
    const nz = Math.min(Math.max(c.z, b.minZ), b.maxZ);
    return Math.hypot(c.x - nx, c.z - nz) < c.r;
  }
  if (c.cos !== undefined) {
    const R = Math.hypot(c.halfX, c.halfZ); // (a turned rect, by the circle round it: the safe side)
    return touches({ x: c.x, z: c.z, r: R }, b);
  }
  return c.minX < b.maxX && c.maxX > b.minX && c.minZ < b.maxZ && c.maxZ > b.minZ;
}

// ---------- the prototype: a dark stone house of two storeys, made with insides.js and swing.js ----------
// Square to the map; its front (+z) the door's side. Nothing is drawn: floors, colliders, the eye's
// boxes, rooms, spots — what a place builder adds to insides and to the world's colliders.
function buildProtoHouse({ x: X, z: Z }) {
  const T = 0.8; // the walls (DESIGN §6: ~12 × 12 outside, walls ~0.8)
  // the floor a plinth above the highest land under it: floors.js can only RAISE the ground
  let top = -Infinity;
  for (let x = X - HX - 0.6; x <= X + HX + 0.6 + 1e-9; x += 0.25) for (let z = Z - HZ - 0.6; z <= Z + HZ + 0.6 + 1e-9; z += 0.25) top = Math.max(top, terrainHeight(x, z));
  const floor0 = Math.round((top + 0.3) * 100) / 100;
  const floor1 = floor0 + 3.6; // a storey: a Rising Cut lifts his feet ~1.8, and a floor is taken within 0.45 of them
  const ceil0 = floor1 - 0.25; // (the upper floor's slab)
  const ceil1 = floor1 + 3.35;
  const roof = ceil1 + 0.4;
  const inX0 = X - HX + T;
  const inX1 = X + HX - T;
  const inZ0 = Z - HZ + T;
  const inZ1 = Z + HZ - T;
  const door = { x0: X - 0.65, x1: X + 0.65, z0: inZ1, z1: Z + HZ, h: 2.2 }; // 1.3 × 2.2 in the front wall
  // the stair along the back wall: its foot at the west end, 1.4 of clear floor before it; rising east
  const st = { x0: inX0 + 1.4, x1: inX0 + 1.4 + 7.2, z0: inZ0, z1: inZ0 + 1.4 };

  // ---- the floors ----
  insides.slab({ minX: X - HX, maxX: X + HX, minZ: Z - HZ, maxZ: Z + HZ, y: floor0 }); // the ground floor, wall to wall
  insides.ramp({ minX: st.x0, maxX: st.x1, minZ: st.z0, maxZ: st.z1, axis: 'x', y0: floor0, y1: floor1 }); // the stair
  insides.slab({ minX: inX0, maxX: inX1, minZ: st.z1, maxZ: inZ1, y: floor1 }); // the upper floor: all but the well…
  insides.slab({ minX: st.x1, maxX: inX1, minZ: inZ0, maxZ: st.z1, y: floor1 }); // …the landing at the stair's head…
  insides.slab({ minX: inX0, maxX: st.x0, minZ: inZ0, maxZ: st.z1, y: floor1 }); // …and behind its foot
  const foot = terrainHeight(X, Z + HZ + 1.8);
  const steps = { minX: door.x0 - 0.3, maxX: door.x1 + 0.3, minZ: Z + HZ, maxZ: Z + HZ + 1.8 };
  insides.ramp({ ...steps, axis: 'z', y0: floor0, y1: Math.min(foot, floor0) - 0.05 }); // up to the door (the land takes over at its foot)

  // ---- the colliders: the walls plain (ground to sky), everything inside of its own storey ----
  const own = [];
  const rect = (minX, maxX, minZ, maxZ, y0, y1) => {
    const c = { minX, maxX, minZ, maxZ };
    if (y0 !== undefined) Object.assign(c, { y0, y1 });
    own.push(c);
    return c;
  };
  const walls = [
    rect(X - HX, X + HX, Z - HZ, inZ0), // back
    rect(X - HX, inX0, Z - HZ, Z + HZ), // west
    rect(inX1, X + HX, Z - HZ, Z + HZ), // east
    rect(X - HX, door.x0, inZ1, Z + HZ), // front, west of the door
    rect(door.x1, X + HX, inZ1, Z + HZ), // front, east of the door
  ];
  const overDoor = rect(door.x0, door.x1, inZ1, Z + HZ, floor1 - 0.6, Infinity); // upstairs: holds a man in over the doorway
  const stringer = rect(st.x0, st.x1, st.z1, st.z1 + 0.2, floor0 - 1, ceil1); // the stair's open side, to the CEILING
  const stairEnd = rect(st.x1 - 0.4, st.x1, st.z0, st.z1, floor0 - 1, ceil0 - 0.1); // solid under the stair's head
  const wellRail = rect(st.x0 - 0.15, st.x0, st.z0, st.z1, floor1 - 0.1, ceil1); // the well's foot end, upstairs
  const table = rect(X + 2, X + 3.5, Z + 1, Z + 2, floor0 - 1, floor0 + 0.9); // a table below…
  const desk = rect(X + 2, X + 3.5, Z + 1, Z + 2, floor1 - 0.1, floor1 + 0.8); // …and a desk over it, upstairs
  const post = { x: X - 2.5, z: Z + 2.5, r: 0.35, y0: floor0 - 1, y1: ceil0 - 0.1 }; // a post to strike, below only
  own.push(post);
  world.colliders.push(...own); // (after the world's own: the walls have the last word)

  // ---- the door: hung on the west jamb at the wall's inner face, swinging in ----
  const doorway = { minX: door.x0, maxX: door.x1, minZ: door.z0, maxZ: door.z1 };
  let leaf = 0; // the leaf's turn now (nothing is drawn: move() keeps it, as a builder's would turn its pivot)
  const heard = [];
  const swing = createSwing({
    move: (at) => (leaf = at * 1.55),
    seconds: 1.3,
    shutBox: { ...doorway, y0: floor0 - 1, y1: floor1 - 0.6 }, // the ground floor's (upstairs, the wall over it holds)
    passAt: 0.5,
    sweep: leafSweep({ doorway, hinge: { x: door.x0, z: door.z0 }, width: 1.3, from: Math.PI / 2, to: Math.PI / 2 + 1.55 }),
    floorY: floor0,
    sightBox: { ...doorway, minY: floor0 - 1, maxY: floor0 + door.h },
    colliders: world.colliders,
    boxes: insides.boxes,
    sounds: { start: (dir, vol) => heard.push(`start ${dir} ${vol.toFixed(2)}`), end: (dir, vol) => heard.push(`end ${dir} ${vol.toFixed(2)}`) },
    riderBar: true,
  });

  // ---- what the eye may not pass ----
  insides.addBoxes([
    ...walls.map((c) => ({ ...c, minY: floor0 - 1, maxY: roof })),
    { ...doorway, minY: floor0 + door.h, maxY: roof }, // the wall over the doorway
    { minX: inX0, maxX: inX1, minZ: st.z1, maxZ: inZ1, minY: ceil0, maxY: floor1 }, // the upper floor, but over the well
    { minX: st.x1, maxX: inX1, minZ: inZ0, maxZ: st.z1, minY: ceil0, maxY: floor1 },
    { minX: inX0, maxX: st.x0, minZ: inZ0, maxZ: st.z1, minY: ceil0, maxY: floor1 },
    { minX: X - HX, maxX: X + HX, minZ: Z - HZ, maxZ: Z + HZ, minY: ceil1, maxY: roof }, // the roof
    { minX: st.x0, maxX: st.x1, minZ: st.z1, maxZ: st.z1 + 0.2, minY: floor0, maxY: floor1 + 1.0 }, // the stringer, as far as it is drawn
  ]);

  // ---- the rooms, by the height of his feet ----
  const ground = insides.addRoom({ id: 'proto-ground', minX: inX0, maxX: inX1, minZ: inZ0, maxZ: inZ1, minY: floor0 - 1, maxY: floor1 - 1.8, ceilY: ceil0 - 0.25, dist: 3.0, light: { x: X, y: ceil0 - 0.8, z: Z + 1, intensity: 14 } });
  const upper = insides.addRoom({ id: 'proto-upper', minX: inX0, maxX: inX1, minZ: inZ0, maxZ: inZ1, minY: floor1 - 1.8, maxY: ceil1, ceilY: ceil1 - 0.25, dist: 3.2, peace: 'Not among the books.', light: { x: X, y: ceil1 - 0.8, z: Z + 1, intensity: 12 } });

  // ---- spots: the door's (both sides), one below and one over it upstairs, one by a wall inside ----
  const spots = {
    door: { id: 'proto-door', label: 'open the door', x: X, z: (door.z0 + door.z1) / 2, radius: 1.6, raise: 2.4 },
    table: { id: 'proto-table', label: 'look at the table', x: X + 2.75, z: Z + 2.6, y: floor0, room: 'proto-ground', radius: 1.4 },
    desk: { id: 'proto-desk', label: 'look at the desk', x: X + 2.75, z: Z + 2.6, y: floor1, room: 'proto-upper', radius: 1.4 },
    shelf: { id: 'proto-shelf', label: 'look at the shelf', x: inX0 + 0.3, z: Z, y: floor0, room: ground, radius: 1.6 }, // (a room named by the object itself)
  };
  return { X, Z, T, floor0, floor1, ceil0, ceil1, roof, inX0, inX1, inZ0, inZ1, door, doorway, st, steps, own, walls, overDoor, stringer, stairEnd, wellRail, table, desk, post, swing, heard, leaf: () => leaf, ground, upper, spots };
}

const site = clearSite();
const H = buildProtoHouse(site);
say(`the prototype house at (${site.x}, ${site.z}): floor0 ${f3(H.floor0)} floor1 ${f3(H.floor1)} ceil0 ${f3(H.ceil0)} ceil1 ${f3(H.ceil1)}; ${H.own.length + 1} colliders (${world.colliders.length - villageColliders} added), ${insides.boxes.length} guard boxes, ${insides.rooms.length} rooms`);
const onHouse = (x, z) => insides.surfaces.some((s) => x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ);

// the world stepped: him, and the door as its place's update would step it
function stepWorld(seconds, each) {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    player.update(DT, 0, world.colliders);
    H.swing.update(DT, player);
    if (each && each(i) === false) break;
  }
}
// walked through points: where he ended, and the biggest rise and drop in one step
function walk(points, seconds = 20) {
  let arrived = false;
  player.walkRoute(points, () => (arrived = true));
  let up = 0;
  let down = 0;
  let prev = player.pos.y;
  stepWorld(seconds, () => {
    up = Math.max(up, player.pos.y - prev);
    down = Math.min(down, player.pos.y - prev);
    prev = player.pos.y;
    if (arrived) return false;
  });
  player.walkRoute([], () => {});
  return { arrived, x: player.pos.x, y: player.pos.y, z: player.pos.z, up, down };
}

// ==================== 1. insides.js: the ground ====================
{
  // off every slab and ramp: the land, bit for bit, from any height — and an empty insides is the land everywhere
  const empty = createInsides(terrainHeight);
  const rng = makeRng(71);
  const heights = [undefined, Infinity, -Infinity, 0, 0.3, 5.24, 100];
  let n = 0;
  let off = 0;
  let differ = 0;
  let emptyDiffer = 0;
  for (let i = 0; i < 60000; i++) {
    // over the whole walkable land (the clearing, the east road, the Foregate) and a margin round it
    const x = -82 + rng() * 252;
    const z = -82 + rng() * 412;
    if (walkGap(x, z) > 4) continue;
    const fromY = i % 9 < heights.length ? heights[i % 9] : -2 + rng() * 14;
    const land = terrainHeight(x, z);
    n++;
    if (empty.groundAt(x, z, fromY) !== land) emptyDiffer++;
    if (onHouse(x, z)) continue;
    off++;
    if (insides.groundAt(x, z, fromY) !== land) differ++;
  }
  // and close about the house: a fine grid round its footprint and its steps
  for (let x = H.X - HX - 3; x <= H.X + HX + 3; x += 0.137) {
    for (let z = H.Z - HZ - 3; z <= H.Z + HZ + 5; z += 0.141) {
      if (onHouse(x, z)) continue;
      off++;
      if (insides.groundAt(x, z, H.floor1 + 1) !== terrainHeight(x, z) || insides.groundAt(x, z) !== terrainHeight(x, z)) differ++;
    }
  }
  want(differ === 0, `insides.groundAt off the house's slabs and ramps differs from the land at ${differ} of ${off} points`);
  want(emptyDiffer === 0, `an empty insides differs from the land at ${emptyDiffer} of ${n} points`);
  say(`groundAt: off the house the land at ${off} of ${off} points, from any height; an empty insides the land at all ${n} (bit for bit)`);
  // on the house: the floor his feet are on
  const mid = { x: H.X + 1, z: H.Z + 2 };
  const stairMid = { x: (H.st.x0 + H.st.x1) / 2, z: (H.st.z0 + H.st.z1) / 2 };
  const cases = [
    ['the ground floor, from the ground floor', insides.groundAt(mid.x, mid.z, H.floor0), H.floor0],
    ['the ground floor, from upstairs', insides.groundAt(mid.x, mid.z, H.floor1), H.floor1],
    ['the ground floor, from the top (fromY left out)', insides.groundAt(mid.x, mid.z), H.floor1],
    ['under the stair half way, from the ground floor (the floor under it)', insides.groundAt(stairMid.x, stairMid.z, H.floor0), H.floor0],
    ['the stair half way, from a man on it', insides.groundAt(stairMid.x, stairMid.z, H.floor0 + 1.75), H.floor0 + 1.8],
    ['the stair half way, from the top', insides.groundAt(stairMid.x, stairMid.z), H.floor0 + 1.8],
    ['a Rising Cut under the upper floor (feet 1.8 up) finds the ground floor', insides.groundAt(mid.x, mid.z, H.floor0 + 1.8), H.floor0],
  ];
  for (const [what, got, expected] of cases) want(Math.abs(got - expected) < 1e-9, `groundAt: ${what} → ${f3(got)}, not ${f3(expected)}`);
}

// ==================== 2. rooms, peace, and what addRoom refuses ====================
{
  const at = (x, y, z) => insides.roomAt(x, y, z)?.id ?? null;
  const x = H.X + 1;
  const z = H.Z + 2;
  const cases = [
    ['on the ground floor', at(x, H.floor0, z), 'proto-ground'],
    ['upstairs', at(x, H.floor1, z), 'proto-upper'],
    ['a third up the stair', at(H.st.x0 + 2.4, H.floor0 + 1.2, H.st.z0 + 0.7), 'proto-ground'],
    ['two thirds up the stair', at(H.st.x0 + 4.8, H.floor0 + 2.4, H.st.z0 + 0.7), 'proto-upper'],
    ['mid-leap on the ground floor (feet 1.6 up)', at(x, H.floor0 + 1.6, z), 'proto-ground'],
    ['outside before the door', at(H.X, terrainHeight(H.X, H.Z + HZ + 3), H.Z + HZ + 3), null],
    ['in the doorway', at(H.X, H.floor0, (H.door.z0 + H.door.z1) / 2), null],
    ['in the hovel (the camera has the hovel; insides do not)', at(-9, terrainHeight(-9, 2), 2), null],
  ];
  for (const [what, got, expected] of cases) want(got === expected, `roomAt ${what}: ${got}, not ${expected}`);
  want(insides.peaceAt(x, H.floor1, z) === 'Not among the books.' && insides.peaceAt(x, H.floor0, z) === null && insides.peaceAt(H.X, 0, H.Z + 20) === null, 'peaceAt: the upper room has its peace, the ground floor and the land none');
  const refused = (room) => {
    try {
      insides.addRoom(room);
      return false;
    } catch {
      return true;
    }
  };
  want(refused({ id: 'bad', minX: 0, maxX: 1, minZ: 0, maxZ: NaN, ceilY: 2 }), 'addRoom took a room with NaN in it');
  want(refused({ id: 'proto-ground', minX: 0, maxX: 1, minZ: 0, maxZ: 1, ceilY: 2 }), 'addRoom took a second room of the same id');
  want(refused({ id: 'flat', minX: 1, maxX: 1, minZ: 0, maxZ: 1, ceilY: 2 }), 'addRoom took a room with no inside');
  want(refused({ id: 'dark', minX: 0, maxX: 1, minZ: 0, maxZ: 1, ceilY: 2, light: { x: 0, y: 1, z: 0 } }), 'addRoom took a light with no intensity');
  // (the rest on an insides of their own: one wrongly taken must not put a room into the village's)
  const spare = createInsides(terrainHeight);
  const refusedBy = (ins, fn) => {
    try {
      fn(ins);
      return false;
    } catch {
      return true;
    }
  };
  want(refusedBy(spare, (i) => i.addRoom({ id: 'roofless', minX: 0, maxX: 1, minZ: 0, maxZ: 1 })), 'addRoom took a room with no ceiling for the eye');
  want(refusedBy(spare, (i) => i.addRoom({ id: 'far', minX: 0, maxX: 1, minZ: 0, maxZ: 1, ceilY: 2, dist: 'far' })), 'addRoom took a room whose dist is not a number');
  want(refusedBy(spare, (i) => i.addRoom({ id: 'nan', minX: 0, maxX: 1, minZ: 0, maxZ: 1, ceilY: 2, minY: NaN })), 'addRoom took a room whose minY is NaN');
  want(refusedBy(spare, (i) => i.addBoxes([{ minX: 0, maxX: 1, minY: 0, maxY: 'up', minZ: 0, maxZ: 1 }])) && spare.boxes.length === 0, 'addBoxes took a box with a hole in its numbers');
  want(spare.rooms.length === 0, `(${spare.rooms.length} refused rooms were kept)`);
  // the rooms of a storey each hold only their own feet's heights, whatever order they were added in
  const two = createInsides(terrainHeight);
  two.addRoom({ id: 'up', minX: 0, maxX: 4, minZ: 0, maxZ: 4, minY: 3, ceilY: 6 });
  two.addRoom({ id: 'down', minX: 0, maxX: 4, minZ: 0, maxZ: 4, minY: 0, maxY: 3, ceilY: 2.8 });
  const of = (y) => two.roomAt(2, y, 2)?.id ?? null;
  want(of(1) === 'down' && of(4) === 'up' && of(-1) === null, `roomAt: a room holds only its own heights, whatever the order (feet at 1: ${of(1)}, at 4: ${of(4)}, below both: ${of(-1)})`);
  say('rooms: chosen by the height of his feet (each storey its own; the stair split where the eye is better kept); peace upstairs only');
}

// ==================== 3. the house walked, the door shut and open ====================
{
  const before = { x: H.X, z: H.Z + HZ + 4 };
  player.respawn(before.x, before.z);
  want(Math.abs(player.pos.y - terrainHeight(before.x, before.z)) < 1e-9, `he stands on the land before the house (${f3(player.pos.y)})`);
  // the door shut: he is stopped at its face
  const shutIndex = world.colliders.indexOf(H.swing.shutBox);
  let r = walk([{ x: H.X, z: H.inZ1 - 1.5 }], 3);
  want(!r.arrived && Math.abs(r.z - (H.Z + HZ + 0.35)) < 0.02 && r.y > terrainHeight(r.x, r.z) && Math.abs(r.y - insides.groundAt(r.x, r.z, r.y)) < 1e-9, `the shut door stops him at its face: z ${f3(r.z - (H.Z + HZ))} off the wall's face (his girth 0.35), on the steps at ${f3(r.y)}`);
  say(`the shut door: he stopped ${f3(r.z - (H.Z + HZ))} out from the wall's face, on the steps up to it (y ${f3(r.y)}; the floor within ${f3(H.floor0)})`);
  // E: open — the box parked at its own place in the list, the eye's box out of the guard
  want(H.swing.toggle(player) === true && H.swing.state === 'opening' && H.swing.solid(), 'E: the door is opening, and still holds the way until it is half open');
  let parkedAt = null;
  stepWorld(2, () => {
    if (parkedAt === null && H.swing.shutBox.minX > 1e5) parkedAt = H.swing.at;
  });
  want(H.swing.state === 'open' && H.swing.isOpen(), `the door opened (${H.swing.state})`);
  want(parkedAt !== null && parkedAt >= 0.5 && parkedAt < 0.6, `its box was parked as the leaf passed half open (at ${parkedAt})`);
  want(world.colliders.indexOf(H.swing.shutBox) === shutIndex, 'the parked box keeps its place in the world’s list');
  want(!insides.boxes.includes(H.swing.sightBox), 'open, the door’s box is out of the eye’s guard');
  want(Math.abs(H.leaf() - 1.55) < 1e-9, `the leaf stands open at 1.55 (${f3(H.leaf())})`);
  // in, and up the stair
  r = walk([{ x: H.X, z: H.inZ1 - 1.2 }]);
  want(r.arrived && Math.abs(r.y - H.floor0) < 1e-9 && r.up < 0.1, `in at the door onto the ground floor (y ${f3(r.y)}, the biggest rise in a step ${f3(r.up)})`);
  const midZ = (H.st.z0 + H.st.z1) / 2;
  r = walk([{ x: H.st.x0 - 0.7, z: H.st.z1 + 0.8 }, { x: H.st.x0 - 0.7, z: midZ }, { x: H.st.x0 + 0.3, z: midZ }]);
  want(r.arrived, 'round to the stair’s foot');
  r = walk([{ x: H.st.x1 + 0.8, z: midZ }]);
  want(r.arrived && Math.abs(r.y - H.floor1) < 1e-9 && r.up < 0.1, `up the stair onto the landing (y ${f3(r.y)}, the floor ${f3(H.floor1)}; the biggest rise in a step ${f3(r.up)})`);
  say(`walked: in at the door, round to the stair and up it onto the landing at ${f3(r.y)} (the biggest rise in one step ${f3(r.up)})`);
  r = walk([{ x: H.st.x1 + 1.0, z: H.Z + 3 }, { x: H.X - 3, z: H.Z + 3 }]);
  want(r.arrived && Math.abs(r.y - H.floor1) < 1e-9, `along the upper floor (y ${f3(r.y)})`);
  // held upstairs: over the doorway (the wall over the door) and at the well (the stringer)
  r = walk([{ x: H.X, z: H.inZ1 - 1 }, { x: H.X, z: H.Z + HZ + 3 }], 4);
  want(!r.arrived && r.z < H.inZ1 && Math.abs(r.y - H.floor1) < 1e-9, `upstairs, walked at the wall over the open door: held in at z ${f3(r.z - H.inZ1)} from its inner face, still at ${f3(r.y)}`);
  r = walk([{ x: (H.st.x0 + H.st.x1) / 2, z: H.Z + 1 }, { x: (H.st.x0 + H.st.x1) / 2, z: H.st.z0 + 0.5 }], 6);
  want(!r.arrived && r.z > H.st.z1 && Math.abs(r.y - H.floor1) < 1e-9, `upstairs, walked at the stairwell: held by its stringer (z ${f3(r.z - H.st.z1)} off it, at ${f3(r.y)})`);
  // a Rising Cut at the well (paths.js lift 9.4, the art's hang while he is at it), carried at the rail all the while
  const risingCut = (x, z, floor, vz) => {
    player.respawn(x, z, floor + 0.05);
    player.startArt({ anim: 'rise', time: 1.4 });
    player.carry(0, vz, 1.4);
    player.launch(9.4);
    let apex = player.pos.y;
    stepWorld(2.2, () => {
      apex = Math.max(apex, player.pos.y);
    });
    return { apex: apex - floor, z: player.pos.z, y: player.pos.y };
  };
  const railX = (H.st.x0 + H.st.x1) / 2;
  r = risingCut(railX, H.st.z1 + 0.6, H.floor1, -3.5);
  want(r.z > H.st.z1 && Math.abs(r.y - H.floor1) < 1e-9, `a Rising Cut at the well's rail (to the ceiling): ended at z ${f3(r.z - H.st.z1)} off it, at ${f3(r.y)}`);
  want(r.apex > 1.4, `the Rising Cut lifted his feet ${f3(r.apex)} (it should clear a 1.1 rail)`);
  say(`a Rising Cut at the well: his feet ${f3(r.apex)} up, held by the rail run to the ceiling`);
  const ceilingY1 = H.stringer.y1;
  H.stringer.y1 = H.floor1 + 1.1; // a rail as a hall's balustrade would be (cshall.js): what the survey saw fail
  r = risingCut(railX, H.st.z1 + 0.6, H.floor1, -3.5);
  H.stringer.y1 = ceilingY1;
  want(r.z < H.st.z1 && r.y < H.floor1 - 0.5, `(the check can fail: a rail 1.1 high should let a Rising Cut over it — he ended at z ${f3(r.z - H.st.z1)}, y ${f3(r.y)})`);
  say(`…and with a rail 1.1 high he went over it into the well, onto the stair at ${f3(r.y)} (as the survey found)`);
  // a Rising Cut on the ground floor, under the upper floor: he comes down where he went up
  r = risingCut(H.X + 1, H.Z + 2, H.floor0, 0);
  want(Math.abs(r.y - H.floor0) < 1e-9 && r.apex + 1.45 < H.ceil0 - H.floor0, `a Rising Cut under the upper floor lands on the ground floor (y ${f3(r.y)}, his head at most ${f3(r.apex + 1.45)} up of ${f3(H.ceil0 - H.floor0)})`);
  // down and out
  player.respawn(H.st.x1 + 0.8, midZ, H.floor1 + 0.05);
  r = walk([{ x: H.st.x0 + 0.3, z: midZ }, { x: H.st.x0 - 0.7, z: midZ }, { x: H.st.x0 - 0.7, z: H.st.z1 + 0.8 }, { x: H.X, z: H.inZ1 - 1 }, { x: H.X, z: H.Z + HZ + 3 }]);
  want(r.arrived && Math.abs(r.y - terrainHeight(r.x, r.z)) < 1e-9 && r.down > -0.1, `down the stair and out at the door, onto the land (y ${f3(r.y)}, the biggest drop in a step ${f3(-r.down)})`);
}

// ==================== 4. the door: refused shut on a man; gives way; the bar; the sounds ====================
{
  const sw = H.swing;
  const mid = (H.door.z0 + H.door.z1) / 2;
  const standAt = (x, z, y) => {
    player.respawn(x, z, y);
    sw.update(0, player);
  };
  standAt(H.X, mid, H.floor0 + 0.05);
  want(sw.close(player) === 'in-the-way' && sw.state === 'open', 'a close is refused while he stands in the doorway');
  standAt(H.X, H.door.z1 - 0.05, H.floor0 + 0.05);
  want(sw.close(player) === 'in-the-way', 'a close is refused while he stands at the doorway’s outer edge (where the leaf never reaches, but the box would come down on him)');
  standAt(H.X, H.door.z1 + 0.3);
  want(sw.close(player) === 'in-the-way', 'a close is refused while he stands just outside, his girth over the doorway');
  standAt(H.door.x0 + 0.5, H.door.z0 - 0.9, H.floor0 + 0.05);
  want(sw.close(player) === 'in-the-way', 'a close is refused while he stands inside where the leaf sweeps');
  standAt(H.door.x1 + 1.3, H.door.z0 - 0.6, H.floor0 + 0.05);
  want(sw.inTheWay(player) === false, 'beside the leaf’s sweep inside, he is not in its way');
  // just past the leaf's tip as it turns (1.3 from the hinge): his girth over its path, in the way; a stride on, not
  const tip = (out) => ({ pos: { x: H.door.x0 + Math.sin(2.4) * (1.3 + out), y: H.floor0, z: H.door.z0 + Math.cos(2.4) * (1.3 + out) } });
  want(sw.inTheWay(tip(0.3)) === true && sw.inTheWay(tip(0.6)) === false, 'a man 0.3 past the leaf’s tip is in its way (his girth over its path); 0.6 past, not');
  standAt(H.X, mid, H.floor1 + 0.05); // (no floor here upstairs: it is the doorway's own x and z, a storey up)
  want(sw.inTheWay({ pos: { x: H.X, y: H.floor1, z: mid } }) === false, 'a man a storey above the doorway is not in its way');
  standAt(H.X, H.Z + HZ + 1.2);
  const heardBefore = H.heard.length;
  want(sw.close(player) === true, 'a close is allowed with him 1.2 outside');
  stepWorld(0.4);
  want(sw.state === 'closing' && sw.shutBox.minX > 1e5, 'closing, the box stays parked while the leaf is still well open');
  // he steps into it: it gives way
  standAt(H.X, mid, H.floor0 + 0.05);
  stepWorld(DT);
  want(sw.state === 'opening', `a closing door gives way to a man who steps into it (${sw.state})`);
  stepWorld(1.5);
  standAt(H.X, H.Z + HZ + 1.2);
  want(sw.close(player) === true, 'asked again with him clear');
  let early = 0;
  stepWorld(1.5, () => {
    if (sw.state === 'closing' && sw.shutBox.minX < 1e5 && sw.at >= 0.5) early++;
  });
  // (never back while the leaf still stands half open or more on its way home, where a man might yet pass; home once shut)
  want(early === 0, `closing, the box stays parked on every frame while the leaf still stands half open or more (back too soon on ${early})`);
  const home = sw.shutBox;
  want(sw.state === 'shut' && home.minX === H.door.x0 && home.maxX === H.door.x1 && home.minZ === H.door.z0 && home.maxZ === H.door.z1 && home.y0 === H.floor0 - 1, 'shut, the box is back on its own place with its heights');
  want(insides.boxes.includes(sw.sightBox) && insides.boxes.filter((b) => b === sw.sightBox).length === 1, 'shut, the door’s box is in the eye’s guard (once)');
  const told = H.heard.slice(heardBefore);
  want(told.join(' | ') === 'start close 1.00 | start open 1.00 | end open 1.00 | start close 1.00 | end close 1.00', `the door's sounds, at the frame: ${told.join(' | ')}`);
  say(`the door's sounds from a close given way and asked again: ${told.join(' | ')}`);
  // heard from afar: softer; past hearing, nothing
  const nearBy = H.heard.length;
  player.respawn(H.X, H.Z + HZ + 9);
  sw.update(0, player);
  sw.open();
  stepWorld(1.6);
  const offNine = H.heard.slice(nearBy);
  player.respawn(H.X + 30, H.Z + HZ + 30);
  sw.update(0, player);
  sw.close();
  stepWorld(1.6);
  const offFar = H.heard.slice(nearBy + offNine.length);
  const soft = offNine.map((h) => Number(h.split(' ')[2]));
  want(offNine.length === 2 && offNine[0].startsWith('start open') && offNine[1].startsWith('end open') && soft.every((v) => v > 0.2 && v < 0.6), `heard 9 off the door, softer (${offNine.join(' | ')})`);
  want(offFar.length === 0, `42 off, a door is not heard at all (${offFar.join(' | ')})`);
  want(sw.state === 'shut', 'shut again (from afar)');
  // the rider's bar: on horseback (or hauling the plough) the doorway is held shut, as a plain box
  sw.open();
  player.respawn(H.X, H.Z + HZ + 2);
  stepWorld(1.6);
  want(sw.state === 'open' && sw.shutBox.minX > 1e5, 'open again');
  player.riding = true;
  sw.update(DT, player);
  const barred = sw.shutBox;
  want(sw.barred() && barred.minX === H.door.x0 && barred.y0 === undefined && reaches(barred, undefined), 'on horseback the open doorway is barred by a plain box (a rider’s probe has no height)');
  player.riding = false;
  player.haul = { fake: true };
  sw.update(DT, player);
  want(sw.barred() && sw.shutBox.minX === H.door.x0, 'with the plough in his hands, barred too');
  player.haul = null;
  sw.update(DT, player);
  want(!sw.barred() && sw.shutBox.minX > 1e5 && sw.shutBox.y0 === H.floor0 - 1, 'on foot again: the way open, the box’s heights back');
  sw.close();
  stepWorld(1.6);
  want(sw.state === 'shut', 'shut for what follows');
}

// ==================== 5. the shapes swing.js parks, and the sweeps ====================
{
  const list = [{ minX: 0, maxX: 1, minZ: 0, maxZ: 1 }];
  const turned = { x: 5, z: 5, halfX: 0.6, halfZ: 0.2, cos: Math.cos(0.4), sin: Math.sin(0.4) };
  const round = { x: 9, z: 9, r: 0.5 };
  const a = createSwing({ move() {}, shutBox: turned, colliders: list, seconds: 0.5 });
  const b = createSwing({ move() {}, shutBox: round, colliders: list, seconds: 0.5 });
  want(list.length === 3 && list[1] === turned && list[2] === round, 'a swing pushes its box onto the list (pushed, not put first)');
  a.open();
  b.open();
  for (let i = 0; i < 40; i++) {
    a.update(DT);
    b.update(DT);
  }
  want(turned.x > 1e5 && turned.z > 1e5 && round.x > 1e5, 'a turned box and a round one are parked when open');
  want(!bump.solidAt(list, 5, 5, 0.3) && !bump.solidAt(list, 9, 9, 0.3), 'nothing solid where they stood');
  a.close();
  b.close();
  for (let i = 0; i < 40; i++) {
    a.update(DT);
    b.update(DT);
  }
  want(turned.x === 5 && turned.z === 5 && round.x === 9 && round.z === 9, 'shut, both are back');
  // a box the builder put in the lists first is not put in twice — and goes and comes back once
  const cols2 = [];
  const box2 = { minX: 20, maxX: 21, minZ: 20, maxZ: 20.3 };
  const sight2 = { minX: 20, maxX: 21, minY: 0, maxY: 2, minZ: 20, maxZ: 20.3 };
  cols2.push(box2);
  const guard2 = [sight2];
  const c = createSwing({ move() {}, shutBox: box2, sightBox: sight2, colliders: cols2, boxes: guard2, seconds: 0.5 });
  const count = (list, x) => list.filter((y) => y === x).length;
  const atBuild = count(cols2, box2) === 1 && count(guard2, sight2) === 1;
  c.open();
  for (let i = 0; i < 40; i++) c.update(DT);
  const whileOpen = count(guard2, sight2);
  c.close();
  for (let i = 0; i < 40; i++) c.update(DT);
  want(atBuild && whileOpen === 0 && count(guard2, sight2) === 1 && count(cols2, box2) === 1, `boxes already in the lists: once at build (${atBuild}), out of the eye's guard while open (${whileOpen} left), once again shut`);
  const sweep = leafSweep({ doorway: { minX: -0.5, maxX: 0.5, minZ: 0, maxZ: 0.6 }, hinge: { x: -0.5, z: 0 }, width: 1.0, from: Math.PI / 2, to: Math.PI });
  want(sweep(0, 0.3, 0.35) && sweep(-0.2, -0.6, 0.35) && !sweep(0, 1.4, 0.35) && !sweep(1.6, -0.9, 0.35) && !sweep(-0.5, -1.9, 0.35), 'leafSweep: the doorway and the leaf’s quarter, and nothing beyond');
  const track = rectSweep({ minX: 0, maxX: 2, minZ: 0, maxZ: 0.5 });
  want(track(1, 0.6, 0.35) && !track(1, 1.2, 0.35), 'rectSweep: a slab’s track, grown by his girth');
  let threw = false;
  try {
    createSwing({ shutBox: {}, colliders: [] });
  } catch {
    threw = true;
  }
  want(threw, 'a swing with nothing to move() is refused at build');
}

// ==================== 6. E: main.js's own chooser ====================
{
  const S0 = H.spots;
  const chest = { id: 'proto-chest', label: 'open the chest', x: H.X - 2.5, z: H.Z + 3, y: H.floor1, radius: 1.4 }; // (a floor of its own, no room)
  const w = { interactables: [S0.door, S0.table, S0.desk, S0.shelf, chest, ...world.interactables], hovelInterior: world.hovelInterior };
  const man = { pos: { x: 0, y: 0, z: 0 } };
  const nearest = chooser(w, man);
  const at = (x, z, y) => {
    man.pos = { x, y: y ?? player.groundAt(x, z, Infinity), z };
    return nearest()?.id ?? null;
  };
  const tx = S0.table.x;
  const tz = S0.table.z + 0.6;
  const cases = [
    ['by the table on the ground floor', at(tx, tz, H.floor0), 'proto-table'],
    ['by the desk upstairs, over the table', at(tx, tz, H.floor1), 'proto-desk'],
    ['mid-leap by the table (feet 1.6 up: the floor under him decides)', at(tx, tz, H.floor0 + 1.6), 'proto-table'],
    ['by the shelf inside (its room given as the room itself)', at(H.inX0 + 1.0, H.Z, H.floor0), 'proto-shelf'],
    ['outside the wall behind the shelf, within its reach', at(H.X - HX - 0.36, H.Z), null],
    ['before the door outside', at(H.X, H.Z + HZ + 0.9), 'proto-door'],
    ['before the door inside', at(H.X, H.inZ1 - 0.9, H.floor0), 'proto-door'],
    ['under the chest upstairs (a spot with a floor and no room)', at(H.X - 2.5, H.Z + 3.6, H.floor0), null],
    ['by the chest upstairs', at(H.X - 2.5, H.Z + 3.6, H.floor1), 'proto-chest'],
  ];
  for (const [what, got, expected] of cases) want(got === expected, `E ${what}: ${got}, not ${expected}`);
  const d = Math.hypot(H.X - HX - 0.36 - S0.shelf.x, 0);
  say(`E: upstairs and down told apart at one x and z; a room's spot not offered through its wall (${f3(d)} off, within its ${S0.shelf.radius})`);
}

// ==================== 7. the camera, wired as the village wires it ====================
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
{
  const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
  const orbit = createOrbitCamera(cam, canvas, () => false);
  wireNow(orbit); // (main.js's lines)
  const settle = (target, yaw, pitch, dist, seconds = 2) => {
    orbit.setView(yaw, pitch, dist);
    orbit.snap();
    for (let i = 0; i < Math.round(seconds * 60); i++) orbit.update(DT, target);
    return cam.position.clone();
  };
  const inWall = (e) => H.walls.some((c) => e.x > c.minX && e.x < c.maxX && e.z > c.minZ && e.z < c.maxZ && e.y < H.roof);
  const T = (x, z, y) => new THREE.Vector3(x, y, z);
  const rooms = [
    ['the ground floor, in the middle', T(H.X + 1, H.Z + 2, H.floor0), H.ground],
    ['the ground floor, his back to the back wall', T(H.X + 3, H.inZ0 + 1.2, H.floor0), H.ground],
    ['upstairs, in the middle', T(H.X + 1, H.Z + 2, H.floor1), H.upper],
    ['upstairs, by the front wall', T(H.X - 2, H.inZ1 - 0.5, H.floor1), H.upper],
    ['a third up the stair', T(H.st.x0 + 2.4, (H.st.z0 + H.st.z1) / 2, H.floor0 + 1.2), H.ground],
    ['two thirds up the stair', T(H.st.x0 + 4.8, (H.st.z0 + H.st.z1) / 2, H.floor0 + 2.4), H.upper],
  ];
  let lowest = Infinity;
  let highest = -Infinity;
  for (const [what, target, room] of rooms) {
    for (const [yaw, pitch, dist] of [[0, 0.38, 6], [Math.PI, 0.38, 6], [Math.PI / 2, 1.1, 8], [-0.8, -0.05, 9]]) {
      const e = settle(target, yaw, pitch, dist);
      const boxed = e.x >= room.minX && e.x <= room.maxX && e.z >= room.minZ && e.z <= room.maxZ;
      const storey = room === H.ground ? e.y < H.ceil0 && e.y > H.floor0 : e.y > H.floor1 && e.y < H.ceil1;
      want(boxed && e.y <= room.ceilY + 1e-9 && storey && !inWall(e) && orbit.indoors() > 0.99, `the eye ${what} (yaw ${f3(yaw)}): at (${f3(e.x)}, ${f3(e.y)}, ${f3(e.z)}) — in its room ${boxed}, under its ceiling ${e.y <= room.ceilY + 1e-9}, in its storey ${storey}, in a wall ${inWall(e)}, indoors ${f3(orbit.indoors())}`);
      if (room === H.ground) highest = Math.max(highest, e.y);
      else lowest = Math.min(lowest, e.y);
    }
  }
  say(`the eye indoors: the ground floor's at most ${f3(highest)} (its ceiling ${f3(H.ground.ceilY)}), upstairs at least ${f3(lowest)} (the floor ${f3(H.floor1)})`);
  // the eye's ground (main.js hands it insides.groundAt): kept 0.35 over a floor it comes over, as over the land —
  // a plinth's top beside him on the green, the eye low behind him over it (an insides of its own: off the house)
  {
    const yard = createInsides(terrainHeight);
    const P = { x: 6, z: -3 };
    const feet = terrainHeight(P.x, P.z);
    yard.slab({ minX: P.x - 3, maxX: P.x + 3, minZ: P.z + 1.2, maxZ: P.z + 7, y: feet + 0.9 });
    const cam2 = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
    const o2 = createOrbitCamera(cam2, canvas, () => false);
    wireNow(o2, yard);
    o2.setView(0, -0.08, 4);
    o2.snap();
    for (let i = 0; i < 120; i++) o2.update(DT, new THREE.Vector3(P.x, feet, P.z));
    const e2 = cam2.position;
    const overIt = e2.z > P.z + 1.2 && e2.z < P.z + 7;
    want(overIt && e2.y >= feet + 0.9 + 0.35 - 1e-9, `the eye low over a plinth beside him keeps 0.35 over its top (at ${f3(e2.y - feet)} over his feet; the top ${f3(0.9)}; over it ${overIt})`);
  }
  // outside, his back to the shut door, the eye asked to go behind him through it
  const out = T(H.X, H.Z + HZ + 0.55, player.groundAt(H.X, H.Z + HZ + 0.55, Infinity)); // (stood at it, as a man come out)
  let e = settle(out, Math.PI, 0.25, 6);
  want(H.swing.state === 'shut' && e.z > H.Z + HZ && e.z - (H.Z + HZ) < 0.15 && orbit.crowded(), `his back to the shut door, the eye stops at the leaf: ${f3(e.z - (H.Z + HZ))} out from the wall's face, crowded ${orbit.crowded()}`);
  say(`his back to the shut door: the eye ${f3(e.z - (H.Z + HZ))} off the door's face, crowded (he is not drawn)`);
  H.swing.open();
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: out });
  e = settle(out, Math.PI, 0.25, 6);
  want(e.z < H.inZ1 && !orbit.crowded(), `the door open, the eye goes in through it (z ${f3(e.z - (H.Z + HZ))} from the face), not crowded`);
  H.swing.close({ pos: { x: H.X, z: H.Z + 20 } });
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: { x: H.X, z: H.Z + 20 } });
  // outside at the corners, the eye swung round at the house: never inside its walls
  for (const [dx, dz] of [[HX + 2.5, 0], [-HX - 2.5, 0], [0, -HZ - 2.5], [HX + 1.5, HZ + 1.5]]) {
    const t = T(H.X + dx, H.Z + dz, terrainHeight(H.X + dx, H.Z + dz));
    for (const yaw of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
      e = settle(t, yaw, 0.3, 9);
      const inside = e.x > H.X - HX && e.x < H.X + HX && e.z > H.Z - HZ && e.z < H.Z + HZ && e.y < H.roof;
      want(!inside, `outside at (${dx}, ${dz}), the eye at yaw ${f3(yaw)} went inside the house (${f3(e.x)}, ${f3(e.y)}, ${f3(e.z)})`);
    }
  }
  // walked out of the door: the room lets the eye go
  H.swing.open();
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: out });
  settle(T(H.X, H.inZ1 - 1.5, H.floor0), Math.PI, 0.38, 6);
  let outAt = null;
  for (let i = 0; i < 120; i++) {
    const z = H.inZ1 - 1.5 + (i / 120) * 5;
    orbit.update(DT, T(H.X, z, player.groundAt(H.X, z, H.floor0 + 0.5)));
    if (outAt === null && z > H.Z + HZ + 0.5 && orbit.indoors() < 0.5) outAt = z - (H.Z + HZ);
  }
  want(outAt !== null && outAt < 1.5, `walking out, the room lets the eye go within a pace or so of the threshold (${outAt === null ? 'never' : f3(outAt)})`);
  H.swing.close({ pos: { x: H.X, z: H.Z + 20 } });
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: { x: H.X, z: H.Z + 20 } });
}

// ==================== 8. bump.js: with no floor the same as before; with one, heights honoured ====================
{
  const before = await moduleBefore('src/combat/bump.js');
  const cols = world.colliders; // the village's 974-odd, the house's with their heights, the door's box
  if (!before) say('bump.js before the masters: no git here — its comparison is skipped');
  else {
    const rng = makeRng(5);
    const near = () => {
      const c = cols[Math.floor(rng() * cols.length)];
      const cx = c.r !== undefined || c.cos !== undefined ? c.x : (c.minX + c.maxX) / 2;
      const cz = c.r !== undefined || c.cos !== undefined ? c.z : (c.minZ + c.maxZ) / 2;
      return { x: cx + (rng() - 0.5) * 6, z: cz + (rng() - 0.5) * 6 };
    };
    let calls = 0;
    let differ = 0;
    const same = (a, b) => {
      calls++;
      if (a !== b) differ++;
    };
    for (let i = 0; i < 6000; i++) {
      const p = near();
      const pad = [0, 0.2, 0.42][i % 3];
      same(bump.solidAt(cols, p.x, p.z, pad), before.solidAt(cols, p.x, p.z, pad));
      const q = near();
      const b = i % 2 ? q : { x: p.x + (rng() - 0.5) * 12, z: p.z + (rng() - 0.5) * 12 };
      same(bump.rectOnLine(cols, p.x, p.z, b.x, b.z), before.rectOnLine(cols, p.x, p.z, b.x, b.z));
      const f1 = bump.firstRect(cols, p.x, p.z, b.x, b.z);
      const f0 = before.firstRect(cols, p.x, p.z, b.x, b.z);
      same(f1?.c ?? null, f0?.c ?? null);
      same(f1?.at ?? -1, f0?.at ?? -1);
      const m1 = { ...p, y: 7 }; // (it carries a height, as a foe's does: pushOut must not read it)
      const m0 = { ...p, y: 7 };
      same(bump.pushOut(cols, m1, 0.35), before.pushOut(cols, m0, 0.35));
      same(m1.x, m0.x);
      same(m1.z, m0.z);
    }
    // and through the house itself, where the colliders have heights
    for (let i = 0; i < 4000; i++) {
      const p = { x: H.X + (rng() - 0.5) * 16, z: H.Z + (rng() - 0.5) * 16 };
      const b = { x: H.X + (rng() - 0.5) * 16, z: H.Z + (rng() - 0.5) * 16 };
      same(bump.solidAt(cols, p.x, p.z, 0.42), before.solidAt(cols, p.x, p.z, 0.42));
      same(bump.rectOnLine(cols, p.x, p.z, b.x, b.z), before.rectOnLine(cols, p.x, p.z, b.x, b.z));
      const m1 = { ...p };
      const m0 = { ...p };
      same(bump.pushOut(cols, m1, 0.35), before.pushOut(cols, m0, 0.35));
      same(m1.x, m0.x);
      same(m1.z, m0.z);
    }
    want(differ === 0, `bump.js with no floor differs from bump.js before the masters in ${differ} of ${calls} answers`);
    say(`bump.js with no floor: ${calls} answers over ${cols.length} colliders (the village's and the house's, heights and all), every one as before`);
  }
  // with a floor: heights honoured. The door open, a bolt from the ground floor out through the doorway…
  H.swing.open();
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: { x: H.X, z: H.Z + 20 } });
  const a = { x: H.X, z: H.inZ1 - 2 };
  const b = { x: H.X, z: H.Z + HZ + 3 };
  const low = bump.rectOnLine(cols, a.x, a.z, b.x, b.z, H.floor0);
  const high = bump.firstRect(cols, a.x, a.z, b.x, b.z, H.floor1);
  const flat = bump.rectOnLine(cols, a.x, a.z, b.x, b.z);
  want(low === -1, `a bolt on the ground floor goes out under the wall over the door (${low})`);
  want(high?.c === H.overDoor, 'the same bolt upstairs is stopped by the wall over the door');
  want(flat > 0 && flat < 1, `with no floor (2-D, as before) the wall over the door stops it (${f3(flat)})`);
  // …a post on the ground floor, nothing over it upstairs
  want(bump.solidAt(cols, H.post.x, H.post.z, 0.2, H.floor0) && !bump.solidAt(cols, H.post.x, H.post.z, 0.2, H.floor1) && bump.solidAt(cols, H.post.x, H.post.z, 0.2), 'the post below: solid on the ground floor and with no floor, not upstairs');
  const pin = { x: H.post.x + 0.1, z: H.post.z };
  const p1 = { ...pin };
  const p0 = { ...pin };
  want(!bump.pushOut(cols, p1, 0.3, H.floor1) && bump.pushOut(cols, p0, 0.3, H.floor0), 'pushOut with a floor: the post puts out a thing below, not one upstairs');
  // …the table below and the desk over it: each on its own storey
  const t = bump.firstRect(cols, H.X + 2.75, H.Z - 1, H.X + 2.75, H.Z + 4, H.floor0);
  const d = bump.firstRect(cols, H.X + 2.75, H.Z - 1, H.X + 2.75, H.Z + 4, H.floor1);
  want(t?.c === H.table && d?.c === H.desk, 'below the table is met, upstairs the desk');
  // …the stair's solid head is the ground floor's: an upstairs bolt passes over it
  const s = bump.firstRect(cols, H.st.x1 - 0.2, H.st.z0 - 0.5 + 0.6, H.st.x1 - 0.2, H.st.z1 - 0.1, H.floor1);
  want(s?.c !== H.stairEnd, 'an upstairs bolt passes over the stair’s solid head');
  want(reaches(H.wellRail, H.floor1) && !reaches(H.wellRail, H.floor0), 'the well’s rail is upstairs only');
  H.swing.close({ pos: { x: H.X, z: H.Z + 20 } });
  for (let i = 0; i < 100; i++) H.swing.update(DT, { pos: { x: H.X, z: H.Z + 20 } });
  say('bump.js with a floor: a ground-floor bolt goes out under the wall over the door, an upstairs one is stopped by it; each storey meets its own');
}

// ==================== 9. the room light, under three's own renderer ====================
{
  const { gl, canvas: glCanvas } = bookGL();
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, context: gl, antialias: true });
  renderer.debug.checkShaderErrors = false;
  renderer.shadowMap.enabled = true;
  renderer.setSize(1280, 800, false);
  const camera = new THREE.PerspectiveCamera(60, 1280 / 800, 0.1, 1000);
  // three pieces of the house drawn in the masters' materials (as a place dresses what is seen from within)
  const pieces = new THREE.Group();
  const kinds = [insideMaterial(0.35), insideMaterial(0.5), caveMaterial()];
  kinds.forEach((m, i) => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.BoxGeometry(1, 1, 1), 0x3b3a3c, { x: H.X - 2 + i * 2, y: H.floor0 + 0.5, z: H.Z }));
    g.add(mesh(new THREE.BoxGeometry(0.5, 2, 0.5), 0x2e2c2a, { x: H.X - 2 + i * 2, y: H.floor0 + 1, z: H.Z + 1, shadow: false }));
    bakeDeep(g);
    want(dress(g, m) === 2, `dress() put both of a baked piece's meshes into the material (${i})`);
    pieces.add(g);
  });
  scene.add(pieces);
  // made once and shared: one material for each fill, one for each cave colour
  want(insideMaterial(0.35) === insideMaterial(0.35) && insideMaterial() === insideMaterial(0.35) && insideMaterial(0.5) !== insideMaterial(0.35) && caveMaterial() === caveMaterial(CAVE_FILL) && caveMaterial(new THREE.Color(CAVE_FILL)) === caveMaterial(), 'one material for each fill and each cave colour, made once');
  // what dress() leaves alone: only the baked meshes are put into the material
  {
    const solid = new THREE.Group();
    solid.add(mesh(new THREE.BoxGeometry(1, 1, 1), 0x555555, { x: 0, y: 0, z: 0 }));
    bakeDeep(solid);
    const bakedOnes = [];
    solid.traverse((o) => o.isMesh && bakedOnes.push(o));
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const lambert = (extra = {}) => Object.assign(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), extra);
    const ownShader = lambert();
    ownShader.onBeforeCompile = () => {};
    const others = [
      ['a glow', new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffaa55 }))],
      ['a see-through pane', new THREE.Mesh(geo, lambert({ transparent: true, opacity: 0.5 }))],
      ['a skinned body', new THREE.SkinnedMesh(geo, lambert())],
      ['an instanced crowd', new THREE.InstancedMesh(geo, bakedOnes[0].material, 2)],
      ['a piece already inside', new THREE.Mesh(geo, insideMaterial(0.5))],
      ['a shader of its own', new THREE.Mesh(geo, ownShader)],
    ];
    const mixed = new THREE.Group();
    mixed.add(solid);
    for (const [, o] of others) mixed.add(o);
    const had = others.map(([, o]) => o.material);
    const n = dress(mixed, insideMaterial(0.35));
    const taken = others.filter(([, o], i) => o.material !== had[i]).map(([what]) => what);
    want(bakedOnes.length > 0 && n === bakedOnes.length && bakedOnes.every((o) => o.material === insideMaterial(0.35)) && taken.length === 0, `dress(): the baked meshes only (${n} of ${bakedOnes.length}); also taken: ${taken.join(', ') || 'nothing'}`);
  }
  const look = (x, y, z) => {
    camera.position.set(x, y, z);
    camera.lookAt(H.X, H.floor0 + 1.2, H.Z);
    camera.updateMatrixWorld();
  };
  look(H.X + 8, H.floor0 + 4, H.Z + 14);
  world.update(DT, player.pos, camera);
  renderer.render(scene, camera);
  const ids = () => new Set(renderer.info.programs.map((p) => p.id));
  const first = ids();
  const keys = renderer.info.programs.map((p) => p.cacheKey);
  const fills = keys.filter((k) => k.endsWith('crownbound-inside-fill')).length;
  const caves = keys.filter((k) => k.endsWith('crownbound-inside-cave')).length;
  want(fills === 1 && caves === 1, `one program for both fills and one for the cave (${fills}, ${caves})`);
  // walked in and out: the light carried to his room and eased; three compiles nothing again
  const stages = [
    ['outside', { x: H.X, z: H.Z + HZ + 4, y: Infinity }, null, null],
    ['the ground floor', { x: H.X + 1, z: H.Z + 2, y: H.floor0 + 0.05 }, H.ground, 'at once'],
    ['upstairs', { x: H.X + 1, z: H.Z + 2, y: H.floor1 + 0.05 }, H.upper, 'carried'],
    ['the ground floor again', { x: H.X - 1, z: H.Z, y: H.floor0 + 0.05 }, H.ground, 'carried'],
    ['outside again', { x: H.X, z: H.Z + HZ + 4, y: Infinity }, null, null],
  ];
  const lamp = (room) => new THREE.Vector3(room.light.x, room.light.y, room.light.z);
  let added = 0;
  let cameFrom = null;
  for (const [what, at, room, how] of stages) {
    player.respawn(at.x, at.z, at.y);
    for (let i = 0; i < 150; i++) {
      lightMan.pos = player.pos;
      stepLight(DT); // (main.js's step())
      if (i === 0 && how === 'at once') {
        // out, it is stood at the new room's lamp before it comes up: it never swings across the room
        want(roomLight.light.position.distanceTo(lamp(room)) === 0, `the room light, coming up in ${what}: at its lamp at once (${f3(roomLight.light.position.distanceTo(lamp(room)))} off)`);
      }
      if (i === 0 && how === 'carried') {
        // lit, it is carried over to the next room's lamp (the stair), not jumped
        const span = lamp(cameFrom).distanceTo(lamp(room));
        const left = roomLight.light.position.distanceTo(lamp(room));
        want(left > 0.05 * span && left < span - 1e-6, `the room light, lit, carried to ${what}'s lamp (${f3(left)} of ${f3(span)} still to go after a frame)`);
      }
      if (i % 30 === 0) {
        world.update(DT, player.pos, camera);
        renderer.render(scene, camera);
        for (const id of ids()) if (!first.has(id)) added++;
      }
    }
    const L = roomLight.light;
    const lit = room ? Math.abs(L.intensity - room.light.intensity) < 0.01 && L.position.distanceTo(new THREE.Vector3(room.light.x, room.light.y, room.light.z)) < 0.01 : L.intensity === 0;
    want(lit && roomLight.room() === room, `the room light ${what}: intensity ${f3(L.intensity)} at (${f3(L.position.x)}, ${f3(L.position.y)}, ${f3(L.position.z)})`);
    want(L.visible && !L.castShadow && countPointLights() === lightsBefore + 1, `the room light ${what}: still one light, shown, casting nothing`);
    if (room) cameFrom = room;
  }
  want(added === 0, `three compiled ${added} program(s) again as the room light moved and eased`);
  say(`the room light: up to ${H.ground.light.intensity} below and ${H.upper.light.intensity} upstairs, out of doors 0 — no program compiled again (${first.size} in use)`);
  // the check can fail: a light added on the way in (the count changes) has three compile again
  const extra = new THREE.PointLight(0xffffff, 0, 5);
  scene.add(extra);
  renderer.render(scene, camera);
  const again = [...ids()].filter((id) => !first.has(id)).length;
  scene.remove(extra);
  want(again > 0, `(the check can fail: a light added later should have three compile again — ${again} new)`);
  say(`…and a light added later has three compile ${again} programs again (the count of lights is in every lit program)`);
  // the patch's places in three's Lambert shader (r169): after the sky's fill is summed, before it is used
  const expand = (src) => src.replace(/#include <(\w+)>/g, (_, name) => expand(THREE.ShaderChunk[name]));
  for (const [m, line] of [[insideMaterial(0.35), 'irradiance *= uFill;'], [caveMaterial(), 'irradiance = uCave;']]) {
    const shader = { uniforms: {}, vertexShader: THREE.ShaderLib.lambert.vertexShader, fragmentShader: THREE.ShaderLib.lambert.fragmentShader };
    m.onBeforeCompile(shader);
    const full = expand(shader.fragmentShader);
    const sum = full.indexOf('irradiance += getHemisphereLightIrradiance');
    const lightMap = full.indexOf('irradiance += lightMapIrradiance');
    const patch = full.indexOf(line);
    const use = full.indexOf('RE_IndirectDiffuse( irradiance');
    want(patch > sum && patch > lightMap && patch < use && full.indexOf(line, patch + 1) < 0, `${line} stands once, after the fill is summed and before it is used (${sum} < ${patch} < ${use})`);
    want(/uniform (float uFill|vec3 uCave);/.test(full) && shader.uniforms[line.includes('uFill') ? 'uFill' : 'uCave'] === m.userData.uniform, `${line}: its uniform declared and handed in`);
  }
  scene.remove(pieces);
  renderer.dispose();
}

// ==================== 10. glideTo: the zoom carried on the glide ====================
{
  const at = { x: H.X, z: H.Z + HZ + 12 };
  const target = new THREE.Vector3(at.x, terrainHeight(at.x, at.z), at.z);
  const run = (begin) => {
    const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
    const orbit = createOrbitCamera(cam, canvas, () => false);
    orbit.setView(0.3, 0.3, 9);
    orbit.snap();
    for (let i = 0; i < 60; i++) orbit.update(DT, target);
    const rows = [];
    const dist = () => cam.position.distanceTo(new THREE.Vector3(target.x, target.y + 1.4, target.z));
    begin(orbit, rows, (seconds, each) => {
      for (let i = 0; i < Math.round(seconds * 60); i++) {
        orbit.update(DT, target);
        rows.push({ yaw: orbit.getYaw(), d: dist() });
        each?.(i);
      }
    });
    return rows;
  };
  // with a distance: the turn and the zoom on one curve, arriving together
  let rows = run((o, list, go) => {
    o.glideTo(0.3 + 1.4, 0.2, 1.5, 4.8);
    go(2.5);
  });
  let worst = 0;
  let ahead = 0;
  for (const r of rows) {
    const turned = (r.yaw - 0.3) / 1.4;
    const zoomed = (9 - r.d) / (9 - 4.8);
    worst = Math.max(worst, Math.abs(turned - zoomed));
    ahead = Math.max(ahead, r.d - 9);
  }
  want(worst < 1e-6 && ahead < 1e-9, `glideTo with a distance: the zoom and the turn on one curve (worst apart ${worst.toExponential(2)}; out past the start ${f3(ahead)})`);
  want(Math.abs(rows[rows.length - 1].d - 4.8) < 1e-9, `…arriving at 4.8 and kept there (${f3(rows[rows.length - 1].d)})`);
  // the old way (a zoomTo beside a glide): the zoom is done before the turn is (the check can fail)
  rows = run((o, list, go) => {
    o.glideTo(0.3 + 1.4, 0.2, 1.5);
    o.zoomTo(4.8);
    go(2.5);
  });
  let apart = 0;
  for (const r of rows) apart = Math.max(apart, Math.abs((r.yaw - 0.3) / 1.4 - (9 - r.d) / (9 - 4.8)));
  want(apart > 0.3, `(the check can fail: a zoomTo beside a glide runs ahead of the turn — by ${f3(apart)})`);
  say(`glideTo with a distance: zoom and turn together (apart at worst ${worst.toExponential(1)}); a zoomTo beside a glide runs ${f3(apart)} ahead`);
  // the wheel (or a zoomTo) during the glide takes the zoom back, eased as ever
  let zoomedAt = 0;
  rows = run((o, list, go) => {
    o.glideTo(0.3 + 1.4, 0.2, 1.5, 4.8);
    go(0.4);
    zoomedAt = list.length;
    o.zoomTo(7);
    go(2);
  });
  const under = Math.min(...rows.slice(zoomedAt).map((r) => r.d));
  want(Math.abs(rows[rows.length - 1].d - 7) < 0.01 && under > 7 - 1e-6 && Math.abs(rows[rows.length - 1].yaw - 1.7) < 1e-9, `a zoomTo during the glide takes the zoom back at once (never nearer than ${f3(under)}; ended at ${f3(rows[rows.length - 1].d)}), the turn goes on`);
  rows = run((o, list, go) => {
    o.glideTo(1.0, 0.3, 1.0, 50);
    go(1.5);
  });
  const farthest = rows[rows.length - 1].d;
  rows = run((o, list, go) => {
    o.glideTo(1.0, 0.3, 1.0, 0.5);
    go(1.5);
  });
  const nearest = rows[rows.length - 1].d;
  want(Math.abs(farthest - 10) < 1e-9 && Math.abs(nearest - 3) < 1e-9, `glideTo's distance is held to the wheel's own 3…10 (asked 50: ${f3(farthest)}; asked 0.5: ${f3(nearest)})`);
  // a glide begun while the wheel is still easing: from where the eye IS (not where the wheel was going), no jump
  let begun = 0;
  rows = run((o, list, go) => {
    o.zoomTo(3.5);
    go(0.08);
    begun = list.length;
    o.glideTo(-0.5, 0.25, 1.0, 6);
    go(1.5);
  });
  let jump = 0;
  for (let i = begun; i < rows.length; i++) jump = Math.max(jump, Math.abs(rows[i].d - rows[i - 1].d));
  want(jump < 0.02 && Math.abs(rows[rows.length - 1].d - 6) < 1e-9, `a glide begun mid-zoom starts where the eye is (from ${f3(rows[begun - 1].d)}, largest step since ${f3(jump)}; ended ${f3(rows[rows.length - 1].d)})`);
}

// ==================== 11. THE VILLAGE AS IT WAS ====================
if (!MAIN_BEFORE) say('the village as it was: no git here — the comparison with main.js before the masters is skipped');
else {
  // the ground he walks on, before and now (an empty insides: as the village is until a place is built; and this one)
  const oldMan = {};
  lifted(piece(MAIN_BEFORE, 'player.groundAt = (x, z) =>'), { player: oldMan, terrainHeight, field });
  const empty = createInsides(terrainHeight);
  const emptyMan = {};
  lifted(piece(MAIN, 'player.groundAt = (x, z, fromY) =>'), { player: emptyMan, insides: empty, field });
  const hereMan = { pos: { y: 0 } };
  const groundHereNow = lifted(piece(MAIN, 'function groundHere(x, z) {'), { away: null, insides, player: hereMan, terrainHeight }, 'groundHere');
  const groundHereThen = lifted(piece(MAIN_BEFORE, 'function groundHere(x, z) {'), { away: null, insides: null, player: { pos: { y: 0 } }, terrainHeight }, 'groundHere');
  const rng = makeRng(17);
  let n = 0;
  let differ = 0;
  for (let i = 0; i < 40000; i++) {
    const x = -80 + rng() * 250;
    const z = -80 + rng() * 410;
    if (walkGap(x, z) > 1 || onHouse(x, z)) continue;
    const fromY = i % 3 ? -1 + rng() * 9 : undefined;
    n++;
    const then = oldMan.groundAt(x, z, fromY);
    if (emptyMan.groundAt(x, z, fromY) !== then || player.groundAt(x, z, fromY) !== then || groundHereNow(x, z) !== groundHereThen(x, z)) differ++;
  }
  // the field strip itself, where he walks on ridges
  for (let x = -60; x <= 60; x += 0.3) {
    for (let z = -60; z <= 60; z += 0.3) {
      if (field.riseAt(x, z) === 0) continue;
      n++;
      if (player.groundAt(x, z, 0.4) !== oldMan.groundAt(x, z)) differ++;
    }
  }
  want(differ === 0, `the village ground before and now differs at ${differ} of ${n} points`);
  say(`the ground before and now: the same at all ${n} points of the walkable land and the strip (main.js's own lines)`);
  // ...and on the house, groundHere (where an art lands, where a thing is set down) is the floor of HIS storey
  hereMan.pos.y = H.floor0 + 0.02;
  const hereBelow = groundHereNow(H.X + 1, H.Z + 2);
  hereMan.pos.y = H.floor1 + 0.02;
  const hereAbove = groundHereNow(H.X + 1, H.Z + 2);
  hereMan.pos.y = 0;
  want(hereBelow === H.floor0 && hereAbove === H.floor1, `groundHere on the house: his own storey's floor (below ${f3(hereBelow)}, upstairs ${f3(hereAbove)})`);

  // focusOn (the eye's spot for a staged talk): y given, that; left out, the floor there at his height — the land
  // off every floor, bit for bit as before
  const focusMan = { pos: { x: 0, y: 0, z: 0 } };
  const focusNow = lifted(`let talkFocus = { x: 0, y: 0, z: 0 };\nconst o = {\n${method(MAIN, 'focusOn(x, z, y) {')}\n};\nconst api = { focusOn: (...a) => o.focusOn(...a), at: () => talkFocus };`, { insides, player: focusMan, terrainHeight }, 'api');
  const focusThen = lifted(`let talkFocus = { x: 0, y: 0, z: 0 };\nconst o = {\n${method(MAIN_BEFORE, 'focusOn(x, z) {')}\n};\nconst api = { focusOn: (...a) => o.focusOn(...a), at: () => talkFocus };`, { terrainHeight }, 'api');
  let focusUnlike = 0;
  for (let i = 0; i < 3000; i++) {
    const x = -78 + rng() * 156;
    const z = -78 + rng() * 156;
    if (walkGap(x, z) > 0 || onHouse(x, z)) continue;
    focusMan.pos = { x, y: player.groundAt(x, z, Infinity) + (i % 5 === 0 ? 1.6 : 0), z };
    focusNow.focusOn(x, z);
    focusThen.focusOn(x, z);
    const a = focusNow.at();
    const b = focusThen.at();
    if (a.x !== b.x || a.y !== b.y || a.z !== b.z) focusUnlike++;
  }
  focusMan.pos = { x: H.X + 1, y: H.floor0, z: H.Z + 2 };
  focusNow.focusOn(H.X + 1, H.Z + 2);
  const focusBelow = focusNow.at().y;
  focusMan.pos = { x: H.X + 1, y: H.floor1, z: H.Z + 2 };
  focusNow.focusOn(H.X + 1, H.Z + 2);
  const focusAbove = focusNow.at().y;
  focusNow.focusOn(H.X + 1, H.Z + 2, 2.25);
  want(focusUnlike === 0 && focusBelow === H.floor0 && focusAbove === H.floor1 && focusNow.at().y === 2.25, `focusOn: off the house as before (${focusUnlike} unlike); on it, his storey's floor (${f3(focusBelow)}, ${f3(focusAbove)}); a y given is kept (${focusNow.at().y})`);

  // E: the chooser before and now, over the village's spots and the Ascension's (the fires and the pit carry their
  // own ground as y, arc.js) strewn over the whole walkable land, a man standing — or in the air
  const chooserThen = (w, p) => lifted(`${piece(MAIN_BEFORE, 'function insideHovel() {')}\n${piece(MAIN_BEFORE, 'function nearestInteractable() {')}`, { world: w, player: p }, 'nearestInteractable');
  const fires = [];
  while (fires.length < 400) {
    // (the arc's fires, pit and post stand on the east road and at the Foregate: never in the clearing)
    const x = -80 + rng() * 250;
    const z = -80 + rng() * 410;
    if (walkGap(x, z) > -1 || Math.hypot(x, z) < VILLAGE_R + 2) continue;
    fires.push({ id: `fire${fires.length}`, x, z, y: terrainHeight(x, z), radius: [2.1, 2.3, 2.2][fires.length % 3], raise: 1.3 });
  }
  const w = { interactables: [...world.interactables, ...fires], hovelInterior: world.hovelInterior };
  const man = { pos: { x: 0, y: 0, z: 0 } };
  const now = chooser(w, man);
  const then = chooserThen(w, man);
  let asked = 0;
  let unlike = 0;
  let steepest = 0;
  for (const f of fires) {
    for (let k = 0; k < 12; k++) {
      const a = rng() * Math.PI * 2;
      const r = rng() * (f.radius + 0.6);
      const x = f.x + Math.cos(a) * r;
      const z = f.z + Math.sin(a) * r;
      if (walkGap(x, z) > 0) continue;
      man.pos = { x, y: player.groundAt(x, z, Infinity) + (k % 4 === 0 ? 1.6 : 0), z };
      asked++;
      if (now() !== then()) unlike++;
      if (r < f.radius) steepest = Math.max(steepest, Math.abs(terrainHeight(x, z) - f.y));
    }
  }
  for (let i = 0; i < 6000; i++) {
    const x = -78 + rng() * 156;
    const z = -78 + rng() * 156;
    if (walkGap(x, z) > 0) continue;
    man.pos = { x, y: player.groundAt(x, z, Infinity), z };
    asked++;
    if (now() !== then()) unlike++;
  }
  want(unlike === 0, `E's chooser before and now gives another spot at ${unlike} of ${asked} places`);
  say(`E before and now: the same spot at all ${asked} places (the land under a fire's reach rises at most ${f3(steepest)} from it, of the 1.3 the floor test allows)`);

  // the eye: camera.js before the masters, wired as main.js wired it, and now — over one walk, glides and zooms
  const cameraThen = await moduleBefore('src/player/camera.js');
  // the walk: from where he wakes, in at the hovel's door and out, round the green and back
  world.door.toggle();
  for (let i = 0; i < 60; i++) world.door.update(DT);
  player.respawn(LAYOUT.playerSpawn.x, LAYOUT.playerSpawn.z);
  const d = world.door;
  const route = [{ x: d.x + 1.2, z: d.z }, { x: d.x - 1.6, z: d.z }, { x: -9.6, z: 2.2 }, { x: d.x - 1.0, z: d.z }, { x: d.x + 2.5, z: d.z }, { x: 2, z: 6 }, { x: 6, z: -3 }, { x: -2, z: -6 }, { x: d.x + 1.5, z: d.z }, { x: -9, z: 1.6 }];
  const path = [];
  let home = false;
  player.walkRoute(route, () => (home = true));
  for (let i = 0; i < 60 * 60 && !home; i++) {
    player.update(DT, 0, world.colliders);
    path.push(player.pos.clone());
  }
  want(home, 'the walk round the hovel and the green came to its end');
  const make = (create, wire) => {
    const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
    const orbit = create(cam, canvas, () => false);
    wire(orbit);
    return { cam, orbit };
  };
  // (each wired by its own main.js's lines; the old lines read the town as world.hollin, which the world has called
  // world.foregate since the town became the city of Martia: they are given that name for it, and nothing else)
  const worldThen = Object.create(world, { hollin: { value: world.foregate } });
  const A = make(cameraThen.createOrbitCamera, (orbitCam) =>
    lifted(lines(MAIN_BEFORE, 'orbitCam.setInterior(world.hovelInterior);', 'orbitCam.setInterior(world.hovelInterior);', 'orbitCam.setGuard(homeSight);'), { orbitCam, world: worldThen }),
  );
  const B = make(createOrbitCamera, wireNow);
  let frames = 0;
  let apart = 0;
  let lit = 0;
  for (const [i, p] of path.entries()) {
    for (const { orbit } of [A, B]) {
      if (i === 0) orbit.setView(2.4, 0.35, 7);
      if (i === 90) orbit.glideTo(0.6, 0.5, 1.2);
      if (i === 300) orbit.zoomTo(3.4);
      if (i === 420) orbit.glideTo(-2.2, 0.05, 2.0);
      if (i === 700) orbit.zoomTo(9.5);
      if (i === 900) orbit.glideTo(1.3, 0.8, 0.6);
      orbit.update(DT, p);
    }
    lightMan.pos = p;
    stepLight(DT); // (main.js's step(): never a room off the masters' places)
    if (roomLight.light.intensity !== 0) lit++;
    frames++;
    const e = A.cam.position.distanceTo(B.cam.position);
    if (e !== 0 || A.orbit.crowded() !== B.orbit.crowded() || A.orbit.indoors() !== B.orbit.indoors() || !A.cam.quaternion.equals(B.cam.quaternion)) apart = Math.max(apart, e || 1e-12);
  }
  want(apart === 0, `the eye before and now parted by ${apart} over the walk`);
  want(lit === 0, `the room light lit on ${lit} frames of the village walk`);
  const inHovel = path.filter((p) => p.x > world.hovelInterior.minX && p.x < world.hovelInterior.maxX && p.z > world.hovelInterior.minZ && p.z < world.hovelInterior.maxZ).length;
  say(`the eye before and now: the same at every one of ${frames} frames (${inHovel} of them in the hovel; three glides and two zooms); the room light never lit`);
  world.door.toggle();
  for (let i = 0; i < 60; i++) world.door.update(DT);

  // home from a journey (enterPlace's village branch, its own lines): the eye given back the village's ground,
  // rooms and guard, and the room light put out at once (lit in a room when he set off)
  const homeAgain = lines(MAIN, 'function enterPlace(', 'player.hearth = LAYOUT.campfire;', 'roomLight.reset();'); // (the village branch)
  const away = make(createOrbitCamera, (o) => {
    o.setGround(() => -50); // (as a journey leaves it: another place's ground, no rooms, no guard)
    o.setInterior(null);
    o.setGuard(null);
  });
  player.respawn(H.X + 1, H.Z + 2, H.floor1 + 0.05);
  for (let i = 0; i < 120; i++) {
    lightMan.pos = player.pos;
    stepLight(DT);
  }
  const litBefore = roomLight.light.intensity;
  lifted(homeAgain, { orbitCam: away.orbit, insides, villageRooms, homeSight, roomLight, player: {}, LAYOUT, world });
  const outAtOnce = roomLight.light.intensity === 0 && roomLight.room() === null;
  away.orbit.setView(0.4, 0.1, 6);
  away.orbit.snap();
  let lowest = Infinity;
  let indoorsAll = true;
  for (let i = 0; i < 120; i++) {
    away.orbit.update(DT, player.pos);
    lowest = Math.min(lowest, away.cam.position.y);
    if (i > 60 && !away.orbit.indoors()) indoorsAll = false;
  }
  want(litBefore > 11 && outAtOnce && indoorsAll && lowest > H.floor1, `home from a journey: the light put out at once (${f3(litBefore)} → 0: ${outAtOnce}); the eye kept to his room upstairs (indoors ${indoorsAll}, lowest ${f3(lowest)} over the floor ${f3(H.floor1)})`);
  player.respawn(H.X, H.Z + HZ + 4);
}

// ==================== 12. THE SOUNDS: audio.js's knock and grind ====================
// Nothing is heard in node. What is checked is what each would have the browser play: a stand-in
// AudioContext writes down every node, value and time — the knock before the masters and now, and the
// grind's shape (its pitch, its bursts and their gaps, how long it lasts, how loud).
{
  const made = [];
  class Param {
    constructor(log, name) {
      this.log = log;
      this.name = name;
      this.v = 0;
    }
    get value() {
      return this.v;
    }
    set value(v) {
      this.v = v;
      this.log.push(`${this.name}=${v}`);
    }
    setValueAtTime(v, t) {
      this.at = v;
      this.log.push(`${this.name}@${t}=${v}`);
    }
    exponentialRampToValueAtTime(v, t) {
      this.to = v;
      this.log.push(`${this.name}~${t}=${v}`);
    }
    setTargetAtTime(v, t, c) {
      this.log.push(`${this.name}>${t}=${v}:${c}`);
    }
  }
  class Node {
    constructor(ctx, kind) {
      this.ctx = ctx;
      this.kind = kind;
      ctx.log.push(`+${kind}`);
    }
    connect(to) {
      this.next = to;
      this.ctx.log.push(`${this.kind}->${to.kind}`);
      return to;
    }
    start(t) {
      this.ctx.log.push(`start ${this.kind} ${t}`);
      this.ctx.starts.push({ node: this, t });
    }
    stop(t) {
      this.ctx.log.push(`stop ${this.kind} ${t}`);
    }
  }
  class StandInAudio {
    constructor() {
      this.log = [];
      this.starts = [];
      this.currentTime = 0;
      this.sampleRate = 44100;
      this.state = 'running';
      this.destination = { kind: 'out' };
      made.push(this);
    }
    resume() {}
    createGain() {
      const n = new Node(this, 'gain');
      n.gain = new Param(this.log, 'gain');
      return n;
    }
    createOscillator() {
      const n = new Node(this, 'osc');
      n.frequency = new Param(this.log, 'freq');
      let type = 'sine';
      const log = this.log;
      Object.defineProperty(n, 'type', { get: () => type, set: (v) => log.push(`type=${(type = v)}`) });
      return n;
    }
    createBiquadFilter() {
      const n = new Node(this, 'filter');
      n.frequency = new Param(this.log, 'band');
      return n;
    }
    createBufferSource() {
      return new Node(this, 'noise');
    }
    createBuffer(channels, length) {
      this.log.push(`buffer ${length}`);
      return { getChannelData: () => new Float32Array(length) };
    }
  }
  const hadAudio = globalThis.AudioContext;
  globalThis.AudioContext = StandInAudio;
  const audioNow = await import('../../src/ui/audio.js');
  audioNow.wakeAudio();
  const ctxNow = made.at(-1);
  const played = (ctx, play) => {
    ctx.log.length = 0;
    ctx.starts.length = 0;
    play();
    return ctx.log.slice();
  };
  // every gain set scaled by k, and nothing else changed (the fade's floor, 0.001, is not a loudness)
  const scaledBy = (a, b, k) =>
    a.length === b.length &&
    a.every((line, i) => {
      const g = /^gain(@[^=]*)?=(.*)$/.exec(line);
      const h = /^gain(@[^=]*)?=(.*)$/.exec(b[i]);
      if (!g || !h) return line === b[i];
      return g[1] === h[1] && Number(g[2]) === Number(h[2]) * k;
    });
  const knock = played(ctxNow, () => audioNow.sfx.knock());
  const knockSoft = played(ctxNow, () => audioNow.sfx.knock(0.5));
  want(knock.filter((l) => l.startsWith('start')).length === 6 && scaledBy(knockSoft, knock, 0.5), `sfx.knock(0.5): the same three raps at half the loudness (${knockSoft.length} lines)`);
  const audioThen = MAIN_BEFORE ? await moduleBefore('src/ui/audio.js') : null;
  if (audioThen) {
    audioThen.wakeAudio();
    const knockThen = played(made.at(-1), () => audioThen.sfx.knock());
    want(knock.join('\n') === knockThen.join('\n'), `sfx.knock() as it was before the masters, line for line (${knock.length} lines / ${knockThen.length})`);
  }

  // the grind, with Math.random seeded (the same stone each run of the check)
  const realRandom = Math.random;
  const seeded = (seed, play) => {
    Math.random = makeRng(seed);
    try {
      return played(ctxNow, play);
    } finally {
      Math.random = realRandom;
    }
  };
  const grind = seeded(5, () => audioNow.sfx.grind(1, 2.6));
  const starts = ctxNow.starts.slice();
  const tones = starts.filter((s) => s.node.kind === 'osc');
  const bursts = starts.filter((s) => s.node.kind === 'noise');
  const gaps = (list) => list.slice(1).map((s, i) => s.t - list[i].t);
  const toneGaps = gaps(tones);
  const burstGaps = gaps(bursts);
  const last = Math.max(...starts.map((s) => s.t));
  const rumbleOk = tones.every((s) => s.node.type === 'sawtooth' && s.node.frequency.at >= 46 && s.node.frequency.at <= 60 && Math.abs(s.node.frequency.to - s.node.frequency.at * 0.8) < 1e-9);
  const burstsOk = bursts.every((s) => s.node.next.kind === 'filter' && s.node.next.frequency.value >= 180 && s.node.next.frequency.value <= 440);
  want(tones.length > 8 && rumbleOk && Math.min(...toneGaps) >= 0.16 && Math.max(...toneGaps) <= 0.24 + 1e-9, `sfx.grind: a low sawtooth rumble, 46–60 Hz, its pulses 0.16–0.24 apart (${tones.length} pulses, ${f3(Math.min(...toneGaps))}–${f3(Math.max(...toneGaps))})`);
  want(bursts.length > 8 && burstsOk && Math.min(...burstGaps) >= 0.07 && Math.max(...burstGaps) > 0.12 + 0.07, `sfx.grind: gritty bursts, 180–440 Hz, never even — some skipped (${bursts.length} bursts, gaps ${f3(Math.min(...burstGaps))}–${f3(Math.max(...burstGaps))})`);
  want(starts.every((s) => s.t >= 0 && s.t < 2.6) && last > 2.6 - 0.25, `sfx.grind(1, 2.6) lasts its 2.6 seconds (the last sound starts at ${f3(last)})`);
  const half = seeded(5, () => audioNow.sfx.grind(0.5, 2.6));
  want(scaledBy(half, grind, 0.5), 'sfx.grind(0.5): the same stone at half the loudness');
  seeded(6, () => audioNow.sfx.grind(1, 100));
  const longest = Math.max(...ctxNow.starts.map((s) => s.t));
  seeded(6, () => audioNow.sfx.grind(1, 0));
  const shortest = ctxNow.starts.length ? Math.max(...ctxNow.starts.map((s) => s.t)) : -1;
  want(longest < 8 && longest > 7.5 && shortest >= 0 && shortest < 0.2, `sfx.grind's length is held to 0.2…8 seconds (asked 100: ${f3(longest)}; asked 0: ${f3(shortest)})`);
  const unheard = seeded(7, () => audioNow.sfx.grind(0.01));
  const faint = seeded(7, () => audioNow.sfx.grind(0.02));
  want(unheard.length === 0 && faint.length > 0, `sfx.grind too far off to hear plays nothing (${unheard.length} lines at 0.01, ${faint.length} at 0.02)`);
  say(`the sounds: knock() as before, line for line, and at half as loud; grind() ${tones.length} pulses and ${bursts.length} bursts over 2.6 s, held to 0.2…8 s, nothing when too far off`);
  if (hadAudio === undefined) delete globalThis.AudioContext;
  else globalThis.AudioContext = hadAudio;
}

if (scratch) rmSync(scratch, { recursive: true, force: true });
if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: the masters’ insides stand in the village’s one world, and the village is as it was');
process.exit(0);
