import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LAYOUT, houseToWorld } from './layout.js';
import { bake, bakeDeep } from './meshUtils.js';
import { createLivestock } from './livestock.js';
import { buildHorse } from './horse.js';
import { skinFigure } from '../folk/skin.js';
import { raiseHouse, houseColliders, turnedRect } from './cottage.js';
import { HOUSES } from './houses/index.js';
import { createHalos, haloSpot } from './halos.js';

// The neighbours' houses, assembled: each of the 24 plots in LAYOUT.houses is
// built by its own file (src/scene/houses/<id>.js) out of the cottage and toft
// kits, stood on its plot, and baked into the row it belongs to — a couple of
// draw calls a row, however much stands in the yards. Returns
//   group      everything that never moves, to add to the scene
//   live       the few parts that do (every house's door leaf), in a group of their own — drawn as ONE mesh:
//              the leaves are folded into a single skin whose bones are their hinges (src/folk/skin.js)
//   colliders  one turned rect a house, and whatever in its yard stops a man
//   smokes     [{ x, y, z }] where a lit hearth's smoke leaves a roof
//   setNight   (0 day … 1 night) lights the doorways and windows from within
//   setGlow    (house id, 0…1) how much of its hearth one house shows after dark (1 as built; the clerk’s
//              goes dark when he is abed)
//   sight      (x, y, z, dx, dy, dz, length) how far a line is clear of the houses — the camera's guard
//   houses     [{ id, x, z, floor }] as stood (the smoke suite reads it)
//   places     { [house id]: { [name]: { x, y, z, facing } } } the places a house marks for its people (c.mark)
//   doors      { [house id]: { pivot, swing, x, z, y, facing, w, h, depth, flat, hold } } its live door: hold(who, angle)
//              stands it that far open; (x, z) the middle of its threshold, y its floor, facing the way out;
//              flat: no doorway is cut behind it (cottage.js `live: 'flat'`) — whoever goes in is lost at the wall

const SMALL = 0.36; // nothing shorter than this on every side throws a shadow worth drawing
const EAVE = 0.3; // how far the thatch overhangs the walls, near enough
const STEEP = 1.15; // a line climbing faster than this (the thatch's own slope) clears a roof it meets above the eaves

// a doorway by day, and with the hearth showing through it after dark
const DARK_WITHIN = new THREE.Color(0x2a1c12);
const FIRE_WITHIN = new THREE.Color(0xe08a34);
const HALO = 0.7; // how strongly a lit opening's glow shows after dark (halos.js), of its firelight

// What a doorway or window shows (written into `into`): the dark within by
// day; after dark the hearth's light, by how well `lit` the house is (0–1).
// A cold house's openings sink with the night — they are unlit pieces, and a
// brown that is dark at noon would glow against a wall at midnight.
// A door that more than one of the folk go in and out of (the clerk's house: he
// and his wife). Each who uses it moves a leaf of their own and calls
// hold(who, angle) every step; the door stands as open as the most open of
// them asks. It answers 'creak' as it leaves its frame and 'shut' as it meets
// it, so whoever moved it can make the sound.
function shareDoor(pivot, swing) {
  const holds = {};
  let stands = 0;
  return (who, angle) => {
    holds[who] = angle;
    const was = stands;
    stands = Math.max(...Object.values(holds));
    pivot.rotation.y = swing * stands;
    return was < 0.02 && stands >= 0.02 ? 'creak' : was > 0 && stands === 0 ? 'shut' : null;
  };
}

export function openingColour(lit, night, into) {
  return into.copy(DARK_WITHIN).multiplyScalar(1 - 0.8 * night).lerp(FIRE_WITHIN, night * lit);
}

// Lift the unlit pieces (doorways, windows; embers) out of a built house as
// geometry in the world, each carrying what `tint` says of its mesh.
function gather(list, into, tint, id) {
  for (const m of list) {
    m.updateWorldMatrix(true, false);
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    geo.applyMatrix4(m.matrixWorld);
    for (const name of Object.keys(geo.attributes)) if (name !== 'position') geo.deleteAttribute(name);
    into.push({ geo, value: tint(m), id });
    m.parent.remove(m);
  }
}

export function buildVillage(terrainHeight, today = {}) {
  const group = new THREE.Group();
  group.name = 'village';
  const livestock = createLivestock(buildHorse, skinFigure);
  const rows = new Map();
  const colliders = [];
  const smokes = [];
  const houses = [];
  const blocks = []; // each house as the camera's guard knows it: its footprint out to the eaves, and how high it stands
  const windows = []; // { geo, value: how brightly it is lit after dark }
  const embers = []; // { geo, value: its colour }
  const live = new THREE.Group();
  live.name = 'village-live';
  const places = {};
  const doors = {};

  for (const plot of LAYOUT.houses) {
    const { c, floor } = raiseHouse(plot, HOUSES[plot.id], terrainHeight, today[plot.id]);
    if (!rows.has(plot.row)) {
      const row = new THREE.Group();
      row.name = `row-${plot.row}`;
      rows.set(plot.row, row);
      group.add(row);
    }
    // Leave fruit-tree foliage replaceable without separating the yard's other props.
    c.g.traverse(o => { if (o.userData.orchard) o.userData.keep = true; });
    rows.get(plot.row).add(c.g);
    c.g.updateMatrixWorld(true);
    livestock.addYard(c.g, plot.id);
    gather(c.openings, windows, (m) => m.userData.lit ?? 0, plot.id);
    gather(c.embers, embers, (m) => m.material.color.clone());
    // a live door's leaf leaves the house before the row is baked: it is hung
    // on a mount that stands where its hinge stood, turned as its wall is
    for (const d of c.doors) {
      const mount = new THREE.Group();
      d.pivot.matrixWorld.decompose(mount.position, mount.quaternion, mount.scale);
      d.pivot.removeFromParent();
      d.pivot.position.set(0, 0, 0);
      bake(d.pivot);
      mount.add(d.pivot);
      live.add(mount);
      const out = d.wall === 'back' ? -1 : 1; // (doorway() cuts front and back walls only)
      const sill = houseToWorld(plot, d.at, (out * plot.width) / 2);
      doors[plot.id] = { pivot: d.pivot, swing: d.swing, x: sill.x, z: sill.z, y: floor, facing: plot.rotY + (out < 0 ? Math.PI : 0), w: d.w, h: d.h, depth: d.depth, flat: !!d.flat, hold: shareDoor(d.pivot, d.swing) };
    }
    for (const [name, m] of Object.entries(c.marks)) {
      const p = houseToWorld(plot, m.u, m.v);
      (places[plot.id] ??= {})[name] = { ...m.data, x: p.x, y: floor + m.y, z: p.z, facing: plot.rotY + m.face };
    }
    colliders.push(...houseColliders(plot, c));
    // what the eye may not pass: the house itself (its yard is low enough to see over)
    blocks.push({ ...turnedRect(plot.x, plot.z, plot.length / 2 + EAVE, plot.width / 2 + EAVE, plot.rotY), wallX: plot.length / 2, wallZ: plot.width / 2, eave: floor + c.eave + 0.5, top: floor + c.peak + 0.45 });
    for (const s of c.smokes) {
      const p = houseToWorld(plot, s.u, s.v);
      smokes.push({ x: p.x, y: floor + s.y, z: p.z });
    }
    houses.push({ id: plot.id, x: plot.x, z: plot.z, floor });
  }
  // each row one batch; its small pieces are shaded but throw no shadow (the sun draws far less)
  for (const row of rows.values()) bakeDeep(row, { smallBelow: SMALL });

  // Every house's door leaf turns on a hinge of its own — two dozen leaves, and as many meshes twice over if each
  // were drawn alone. They are folded into ONE skin whose bones are the hinges (the pivots go on being turned by
  // whoever lives there, exactly as before). It throws no shadow — a leaf's own is next to nothing, and the sun
  // would draw every one of them again — and is never culled: the village is all about the eye.
  let cloth = null;
  live.traverse((o) => {
    if (o.isMesh && !cloth) cloth = o.material;
  });
  if (cloth) {
    const leaves = skinFigure(live, cloth, { wear: cloth.clone(), shadow: false });
    leaves.name = 'village-leaves';
    leaves.frustumCulled = false;
  }

  // every doorway and window in the village is one unlit mesh; night relights it
  let lit = null;
  let night = 0;
  const glows = {}; // { [house id]: 0…1 } — a house's hearth turned down; absent = as built
  if (windows.length) {
    const merged = mergeGeometries(windows.map((w) => w.geo), false);
    const colours = new Float32Array(merged.attributes.position.count * 3);
    merged.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    const glow = new THREE.Mesh(merged, new THREE.MeshBasicMaterial({ vertexColors: true }));
    glow.name = 'village-windows';
    group.add(glow);
    const c = new THREE.Color();
    // a glow before each lit opening after dark (halos.js): the pieces of one doorway or window (a doorway's
    // lining is five planes) gathered into one glow, as bright as the brightest of them
    const glowsAt = [];
    for (const w of windows) {
      if (!(w.value > 0)) continue;
      const plot = LAYOUT.houses.find((p) => p.id === w.id);
      const at = haloSpot(w.geo, plot);
      const same = glowsAt.find((g) => g.id === w.id && Math.hypot(g.x - at.x, g.y - at.y, g.z - at.z) < 0.9);
      if (same) same.value = Math.max(same.value, w.value);
      else glowsAt.push({ ...at, id: w.id, value: w.value });
    }
    const halos = createHalos(glowsAt, { size: 2 });
    group.add(halos.points);
    lit = () => {
      let o = 0;
      for (const w of windows) {
        openingColour(w.value * (glows[w.id] ?? 1), night, c);
        for (let i = 0; i < w.geo.attributes.position.count; i++, o += 3) {
          colours[o] = c.r;
          colours[o + 1] = c.g;
          colours[o + 2] = c.b;
        }
      }
      merged.attributes.color.needsUpdate = true;
      halos.paint((i, out) => {
        const g = glowsAt[i];
        out.copy(FIRE_WITHIN).multiplyScalar(HALO * g.value * (glows[g.id] ?? 1) * night * night);
      });
    };
    lit();
  }
  if (embers.length) {
    for (const e of embers) {
      const colours = new Float32Array(e.geo.attributes.position.count * 3);
      for (let i = 0; i < colours.length; i += 3) colours.set([e.value.r, e.value.g, e.value.b], i);
      e.geo.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    }
    const fire = new THREE.Mesh(mergeGeometries(embers.map((e) => e.geo), false), new THREE.MeshBasicMaterial({ vertexColors: true }));
    fire.name = 'village-embers';
    group.add(fire);
  }

  // How much of the line from (x, y, z) along the unit way (dx, dy, dz), `length`
  // long, runs clear before it meets a house. A line that reaches a house above
  // its ridge, or above its eaves and climbing more steeply than its thatch,
  // passes over it.
  function sight(x, y, z, dx, dy, dz, length) {
    let clear = length;
    const climb = dy / (Math.hypot(dx, dz) || 1e-6);
    for (const b of blocks) {
      const ox = x - b.x;
      const oz = z - b.z;
      if (ox * ox + oz * oz > (length + 8) * (length + 8)) continue;
      // the line in the house's own frame, where its footprint is an upright rect
      const pu = ox * b.cos - oz * b.sin;
      const pw = ox * b.sin + oz * b.cos;
      const du = dx * b.cos - dz * b.sin;
      const dw = dx * b.sin + dz * b.cos;
      // where the line enters an upright rect of these half-sizes about the house's middle
      // (Infinity: it misses; 0: it starts inside)
      const meets = (halfX, halfZ) => {
        let enter = 0;
        let leave = clear;
        for (const [p, d, half] of [[pu, du, halfX], [pw, dw, halfZ]]) {
          if (Math.abs(d) < 1e-6) {
            if (Math.abs(p) > half) return Infinity;
            continue;
          }
          const t0 = (-half - p) / d;
          const t1 = (half - p) / d;
          enter = Math.max(enter, Math.min(t0, t1));
          leave = Math.min(leave, Math.max(t0, t1));
        }
        return enter >= leave ? Infinity : enter;
      };
      let enter = meets(b.halfX, b.halfZ); // the house out to its eaves
      // a head already under the eaves (he is hard by the wall, or the pivot has cut a corner):
      // only the wall itself is in the way then, and only of a line that runs on into it
      if (enter === 0) enter = meets(b.wallX, b.wallZ);
      if (enter === Infinity) continue; // it misses this house
      const at = y + dy * enter; // how high the line is where it meets the eaves' line
      if (at > b.top || (at > b.eave && climb > STEEP)) continue;
      clear = enter;
    }
    return clear;
  }

  const setNight = (k) => {
    night = k;
    lit?.();
  };
  const setGlow = (id, k) => {
    if ((glows[id] ?? 1) === k) return;
    glows[id] = k;
    lit?.();
  };
  return { group, live, livestock, colliders, smokes, houses, places, doors, sight, setNight, setGlow, glowOf: (id) => glows[id] ?? 1 };
}
