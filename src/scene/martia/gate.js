import * as THREE from 'three';
import { MARTIA, toWorld, mapToWorldFacing } from '../realm.js';
import { GATES, NORTH_ROAD, WALL, cityGapMap, wallRectsMap } from '../martiaLand.js';
import { daylight } from '../daylight.js';
import { terrainHeight } from '../terrain.js';
import { mesh, bake } from '../meshUtils.js';
// (NOT plan.js: the city's plan comes with the lazy chunk, src/martia/entry.js — RULINGS R43, group LOAD)

// MARTIA'S GATE — the city's static front: the little of Martia that is in the first load. world.js builds it
// and publishes what it returns as `world.martia`. Owner: CITY. Laid by the wiring commit (2026-12-07).
//
// The city itself (src/scene/martia/city.js and all it draws) is ONE lazy chunk, hung from
// src/martia/entry.js, fetched and built by load(). Until then nothing of it exists: no mesh, no collider,
// no spot — and every Martia rule in the game sleeps while `handle` is null.
//
//   CITY_BUILT   THE ONE SWITCH, ON since CITY-assemble (2026-12-07): the wall's ring of colliders stands from
//                world build, both gates are SHUT (a bar collider each, and two leaves drawn here) until the city
//                is built, the city is fetched and built as he comes within LOAD_WITHIN of the walls (at boot, if
//                the save begins him there: the first step asks), and then the leaves swing open and the bars go.
//                Off, nothing of this happens (a bench may hand buildGate `built` to try either path).
//
//   buildGate({ scene, colliders, interactables?, clock?, built = CITY_BUILT }) → world.martia = {
//       interactables  OPTIONAL: the world's list. When built, ONE spot is pushed into it (RULINGS R6):
//                      { id: 'north-road', label: 'the road north to Highstrand', x, z, radius: 2.6 } at NORTH_ROAD
//                      (WORLD numbers) — main.js answers the id. Nothing is pushed for the shut gate (CITY_BUILT on
//                      with handle === null already says "barred"; the words are CORE's).
//       clock          OPTIONAL: () => Date, the sky's (world.js's skyClock), handed on to buildMartia for the
//                      crowd's hour (RULINGS R8). Without it the city keeps noon.
//     What is DRAWN here (first load: plain boxes of three and meshUtils, nothing of faces.js, citykit.js or
//     city.js): the two leaves of each gate, in the wall's grey, hinged at the jambs on the city side — shut
//     until the city stands, then swung back toward the gatehouse's inner face over LEAF_SWING seconds — and the
//     signpost beyond the North Gate at map (3.5, −314), 1.5 east of marks.northRoad, with NO collider (R6, R19).
//     They hang from one group 'martia-gates' at the map's anchor, turned by MARTIA.turn, drawn only while his
//     gap to the walls is under SHOW_WITHIN (citykit.js's 190, copied: gate.js may not import it).
//     plan       null until the city's chunk has come, then PLAN (plan.js), the very object the city is built
//                from. The plan is the lazy chunk's since RULINGS R43 (group LOAD): its ~10 KB gzipped and its
//                ~20 ms of working out left the first load; nothing before the city reads it (the Map's realm note
//                and How to Play keep the few site names they print as copies, held to the plan by their benches)
//     ready      a Promise of the handle — settled only once a load has built the city (never rejected)
//     handle     null, or THE HANDLE (citykit.js makeHandle) once built
//     load(opts) → ready. ONE dynamic import, of src/martia/entry.js; builds the city through it (or, with
//                { fixture: true }, the bench's FIXTURE), appends handle.colliders to the world's list — after
//                the Foregate's, after world.js took `statics` — sets `handle`, settles `ready`. The first call
//                decides what is built; later calls only return `ready`.
//     holds(x, z)   is this spot of the WORLD inside the walls (the CITY rect)? Plain geometry: true before any city is built
//     gap(x, z)     how far outside them, signed as martiaLand.js's cityGapMap (negative inside)
//     marks      { southGate, northGate, northRoad } — WORLD { x, z, facing }:
//                  southGate  the gate's sill, looking north, into the city
//                  northGate  the far gate's sill, looking north, out of it
//                  northRoad  just beyond the North Gate, looking south at it: where the road to Highstrand is
//                             taken and where a journey down from it sets him (the only northRoad there will be)
//     update(dt, playerPos, camera, opts)   world.js calls it every step: starts the load at gap < LOAD_WITHIN
//                (only when built), and steps the city once there is one (handle.update, and the night told to its
//                panes); opts = { riding } from main.js, handed on to the handle as it is (RULINGS R34)
//   }
//
// The address flag ?martia=fixture builds the fixture at boot (scripts/smoke-martia.mjs). In plain node there
// is no address: the flag reads as absent.

export const CITY_BUILT = true;
export const LOAD_WITHIN = 260; // the city is fetched and built as he comes this near its walls
const RETRY_AFTER = 10; // seconds before a load that failed (the file could not be had) is tried again
const SHOW_WITHIN = 190; // the leaves and the signpost are drawn while his gap is under this (citykit.js SHOW_WITHIN's twin)
const LEAF_SWING = 2.5; // seconds the leaves take to swing open once the city stands
const LEAF_OPEN = (140 * Math.PI) / 180; // how far a leaf turns into the city: 40° off the gatehouse's inner face, short of the gate tower's circle (0.15 clear of it; at 170° it stood 0.7 inside the tower: RULINGS R34)
// the wall's grey and the iron, as faces.js PALETTE has them (rampartDark, iron): gate.js may not import faces.js
const LEAF_GREY = 0x989c9f;
const LEAF_IRON = 0x2f3135;
const POST_WOOD = 0x6a4f37; // faces.js PALETTE.timber
const POST_BOARD = 0xe4dcc6; // the boards of faces.js writeSignBoard

const addressFlag = () => {
  try {
    return typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('martia');
  } catch {
    return null;
  }
};

// THE LEAVES of one gate: two pivots at the jambs on the city side (map numbers, inside the 'martia-gates' group).
// A leaf is 3.5 wide (the half-opening), its top stepped to sit inside the arch (faces.js writeGate: the arch
// springs at 4.8 with a radius of half the opening), 0.2 thick toward the passage while shut; it turns about its
// hinge by up to LEAF_OPEN into the city, back toward the gatehouse's inner face, short of the tower (faces.js: the
// gatehouse's faces stand WALL.thick / 2 + 0.18 from the wall's line).
function gateLeaves(g, inward) {
  const half = g.width / 2;
  const spring = 4.8;
  const archY = (d) => spring + Math.sqrt(Math.max(0, half * half - d * d)); // the arch's height d from the middle
  const face = WALL.thick / 2 + 0.18 + 0.02; // the hinge line, just inside the city from the inner face
  const t = 0.2;
  const leaves = [];
  for (const side of [1, -1]) {
    const pivot = new THREE.Group();
    pivot.position.set(g.x + side * half, 0, g.z + inward * face);
    const dirA = -side; // local x from the hinge to the meeting edge
    const dirT = -inward; // local z: the thickness, toward the passage while shut
    // a box spanning a ∈ [a0, a1] along the leaf (from the hinge), y ∈ [y0, y1], over the thickness ±pad
    const slab = (a0, a1, y0, y1, hex, pad = 0) => {
      const g2 = new THREE.BoxGeometry(a1 - a0, y1 - y0, t + 2 * pad);
      return mesh(g2, hex, { x: dirA * (a0 + a1) / 2, y: (y0 + y1) / 2, z: dirT * (t / 2) });
    };
    // the body to the springing, then three steps up under the arch (each step's outer corner on its curve)
    pivot.add(slab(0, half, 0, spring, LEAF_GREY));
    let below = spring;
    for (const d of [half - 0.6, half - 1.7, half - 2.6]) {
      // a step reaches d from the gate's middle: from the meeting edge (a = half) back to a = half − d
      pivot.add(slab(half - d, half, below, archY(d), LEAF_GREY));
      below = archY(d);
    }
    // iron straps across it, both faces (a little proud of the leaf)
    for (const y of [0.9, 2.6, 4.3]) pivot.add(slab(0.05, half - 0.05, y, y + 0.16, LEAF_IRON, 0.03));
    bake(pivot);
    leaves.push({ pivot, open: side * inward * LEAF_OPEN }); // (into the city, then back toward the inner face)
  }
  return leaves;
}

// THE SIGNPOST beyond the North Gate (R6): a post and two arms, the long one pointing north up the road to
// Highstrand. No words (the spot's label tells them) and no collider. Map numbers, inside 'martia-gates'.
function signpost(mx, mz, y) {
  const post = new THREE.Group();
  post.position.set(mx, y, mz);
  post.add(mesh(new THREE.BoxGeometry(0.16, 2.7, 0.16), POST_WOOD, { y: 1.35 }));
  post.add(mesh(new THREE.BoxGeometry(0.12, 0.38, 1.5), POST_BOARD, { y: 2.25, z: -0.62 })); // north, up the road
  post.add(mesh(new THREE.BoxGeometry(0.1, 0.3, 1.0), POST_BOARD, { y: 1.8, z: 0.45 })); // south, back to the gate
  post.add(mesh(new THREE.ConeGeometry(0.16, 0.22, 4), POST_WOOD, { y: 2.81, ry: Math.PI / 4 }));
  bake(post);
  return post;
}

export function buildGate({ scene, colliders, interactables = null, clock = null, built = CITY_BUILT }) {
  const COS = Math.cos(MARTIA.turn);
  const SIN = Math.sin(MARTIA.turn);
  const mark = (mx, mz, facingMap) => ({ ...toWorld(mx, mz), facing: mapToWorldFacing(facingMap) });
  const gap = (x, z) => {
    const dx = x - MARTIA.x;
    const dz = z - MARTIA.z;
    return cityGapMap(dx * COS - dz * SIN, dx * SIN + dz * COS);
  };

  let settle;
  const ready = new Promise((resolve) => (settle = resolve));
  let started = false; // a load is under way, or done
  let cool = 0; // seconds until a failed load may be tried again
  let nightTold = -1;

  // ----- only once there is a city to load: the wall's ring, and the gates barred until it is built -----
  const bars = [];
  let drawn = null; // the group of the leaves and the signpost
  const leaves = [];
  let swing = 0; // 0 shut … 1 open
  let opening = false;
  if (built) {
    // a rect of the map, square to it, as a turned rect of the world (cottage.js turnedRect's shape)
    const solid = (r) => ({ ...toWorld(r.x, r.z), halfX: r.halfX, halfZ: r.halfZ, cos: COS, sin: SIN });
    colliders.push(...wallRectsMap().map(solid));
    // Until the city stands the openings are barred, so that no one walks in upon nothing: a bar collider in each
    // opening, and two leaves drawn shut in each (the South Gate's inward is −z on the map, the North Gate's +z)
    for (const g of [GATES.south, GATES.north]) bars.push(solid({ x: g.x, z: g.z, halfX: g.width / 2, halfZ: WALL.thick / 2 }));
    colliders.push(...bars);
    drawn = new THREE.Group();
    drawn.name = 'martia-gates';
    drawn.position.set(MARTIA.x, 0, MARTIA.z);
    drawn.rotation.y = MARTIA.turn;
    drawn.visible = false; // (the first step decides)
    leaves.push(...gateLeaves(GATES.south, -1), ...gateLeaves(GATES.north, 1));
    for (const l of leaves) drawn.add(l.pivot);
    const at = toWorld(NORTH_ROAD.x + 1.5, NORTH_ROAD.z);
    drawn.add(signpost(NORTH_ROAD.x + 1.5, NORTH_ROAD.z, terrainHeight(at.x, at.z)));
    scene.add(drawn);
    // RULINGS R6: the one way north, folded into the world's interactables as the Foregate's spots are
    if (interactables) {
      const road = toWorld(NORTH_ROAD.x, NORTH_ROAD.z);
      interactables.push({ id: 'north-road', label: 'the road north to Highstrand', x: road.x, z: road.z, radius: 2.6 });
    }
  }
  function openGates() {
    for (const b of bars) {
      const i = colliders.indexOf(b);
      if (i >= 0) colliders.splice(i, 1);
    }
    bars.length = 0;
    opening = leaves.length > 0;
  }
  // the leaves at `k` of their swing (eased at both ends)
  function swingTo(k) {
    const e = k * k * (3 - 2 * k);
    for (const l of leaves) l.pivot.rotation.y = l.open * e;
  }

  const martia = {
    plan: null,
    ready,
    handle: null,
    load({ fixture = false } = {}) {
      if (started) return ready;
      started = true;
      import('../../martia/entry.js')
        .then((m) => {
          martia.plan = m.PLAN;
          return fixture ? m.buildFixture({ scene, plan: m.PLAN }) : m.buildMartia({ scene, plan: m.PLAN, clock });
        })
        .then((handle) => {
          colliders.push(...handle.colliders);
          openGates();
          martia.handle = handle;
          settle(handle);
        })
        .catch((e) => {
          // the file could not be had, or the city would not build: said once, the gates stay barred, tried again later
          console.error('Martia could not be built.', e);
          started = false;
          cool = RETRY_AFTER;
        });
      return ready;
    },
    holds: (x, z) => gap(x, z) < 0,
    gap,
    marks: {
      southGate: mark(GATES.south.x, GATES.south.z, Math.PI),
      northGate: mark(GATES.north.x, GATES.north.z, Math.PI),
      northRoad: mark(NORTH_ROAD.x, NORTH_ROAD.z, 0),
    },
    update(dt, playerPos, camera, opts) {
      if (drawn) drawn.visible = gap(playerPos.x, playerPos.z) < SHOW_WITHIN;
      if (opening) {
        swing = Math.min(1, swing + dt / LEAF_SWING);
        swingTo(swing);
        if (swing >= 1) opening = false;
      }
      const city = martia.handle;
      if (city) {
        if (daylight.night !== nightTold) city.setNight((nightTold = daylight.night));
        city.update(dt, playerPos, camera, opts);
        return;
      }
      if (!built || started) return;
      if (cool > 0) {
        cool -= dt;
        return;
      }
      if (gap(playerPos.x, playerPos.z) < LOAD_WITHIN) martia.load();
    },
  };

  if (addressFlag() === 'fixture') martia.load({ fixture: true });
  return martia;
}
