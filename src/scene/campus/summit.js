import * as THREE from 'three';
import { bakeDeep, fbm2, makeRng, mesh, smoothstep, tintFaces } from '../meshUtils.js';
import { SUMMIT_STAIR as STAIR } from './terrain.js';
import { createSign } from './signs.js';
import { viewFinder } from './walls.js';
import { growCloudForest } from './cloudForest.js';

// The Crown Trail. The first flight is cut into the cliff over the reading
// rooms. Beyond the trestle the path and the mountain are one mesh. Laying
// successive turns across one another's contour keeps the banks, the ground
// under the player's feet and the railing on exactly the same winding line.
const X = -12, Z = -220, TOP = 172, RIM = 23;
const REV = 224, LAST = REV * 2.25, RAD = Math.PI * 2 / REV;
const RAIL = 2.1, SHOULDER = 2.65;
const OAK = 0x78452c, HONEY = 0xc48649, GOLD = 0xf6bd57, INK = 0x3b2b2a;
const mix = (a, b, t) => a + (b - a) * t;
const point = (a, r, y) => ({ x: X + r * Math.sin(a), y, z: Z + r * Math.cos(a) });
const beside = (p, dr, dy = 0) => point(p.a, p.r + dr, p.y + dy);

function trailLine() {
  const line = [];
  let s = 0;
  for (let i = 0; i <= LAST; i++) {
    const a = i * RAD, t = i / LAST;
    const bend = 7 * Math.sin(2 * a) + 3 * Math.sin(6 * a) + 1.5 * Math.sin(12 * a);
    const r = mix(104, 35, t) + bend * (1 - 0.6 * t) * smoothstep(i, 0, 8) * smoothstep(LAST - i, 0, 12);
    const p = point(a, r, 0);
    const prev = line.at(-1);
    if (prev) s += Math.hypot(p.x - prev.x, p.z - prev.z);
    line.push({ ...p, a, r, s });
  }
  // A little over a thousand paces. At the regular walking speed, with the
  // player's uphill drag, each fifth of the walk takes about a minute.
  for (const p of line) {
    const t = THREE.MathUtils.clamp((p.s - 6) / (s - 12), 0, 1);
    p.y = mix(45, TOP, t) + 0.85 * Math.sin(12 * Math.PI * t) - 0.4 * Math.sin(26 * Math.PI * t);
  }
  return line;
}

// Fill the spaces between the turns of the path, continuing one turn below
// the valley floor and one across the flat crown to close both ends.
function mountain(line, canopies) {
  const pos = [];
  const at = i => {
    if (i < 0) return { a: i * RAD, r: 104 - i * 0.28, y: 45 - 273 * smoothstep(-i, 0, REV) };
    if (i > LAST) {
      const t = (i - LAST) / REV;
      return { a: i * RAD, r: t < 1 ? mix(35, 24, t) : 24 * (2 - t), y: TOP };
    }
    return line[i];
  };
  const section = i => {
    const outer = at(i), inner = at(i + REV);
    const a = outer.a;
    const span = outer.r - inner.r;
    const dr = Math.min(SHOULDER, span * 0.22);
    const peak = outer.y === TOP;
    const row = [];
    const add = (r, y) => {
      const p = point(a, Math.max(0, r), y);
      row.push([p.x, y, p.z]);
    };
    add(outer.r, outer.y);
    add(outer.r - dr * 0.67, outer.y);
    add(outer.r - dr, outer.y);
    for (const k of [0.08, 0.22, 0.42, 0.62, 0.82, 0.94]) {
      const r = mix(outer.r - dr, inner.r + dr, k);
      const { x, z } = point(a, r);
      const noise = fbm2(x * 0.08, z * 0.08) - 0.5;
      // Small mossy banks give way to crags. Subdue them at the trail
      // shoulders and leave the picnic lawn perfectly level.
      const f = smoothstep(k, 0.04, 0.96) + noise * Math.sin(k * Math.PI) ** 2 * 0.4;
      add(r, peak ? TOP : mix(outer.y, inner.y, f));
    }
    add(inner.r + dr, inner.y);
    add(inner.r + dr * 0.67, inner.y);
    add(inner.r, inner.y);
    return row;
  };
  const paths = new Set();
  let prev = section(-2 * REV);
  for (let i = -2 * REV; i < LAST + REV; i++) {
    const next = section(i + 1);
    // Anchors for clumps of foliage on the steep walls between paths.
    for (const j of [4, 5, 6, 7]) {
      const [x, y, z] = next[j];
      if (y > -52 && y < 137 && fbm2(x * 0.06, z * 0.06) + Math.sin(i * 13 + j) * 0.22 > 0.55) {
        canopies.push({ x, y, z });
      }
    }
    for (let j = 0; j < prev.length - 1; j++) {
      // A band of beaten earth in the middle of each shoulder.
      if ((j === 0 && i >= 0 && i < LAST) || (j === prev.length - 2 && i + REV >= 0 && i + REV < LAST)) {
        paths.add(pos.length / 18);
      }
      pos.push(...prev[j], ...next[j], ...prev[j + 1], ...prev[j + 1], ...next[j], ...next[j + 1]);
    }
    if (i >= LAST) pos.push(...prev.at(-1), ...next.at(-1), X, TOP, Z);
    prev = next;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  let face = 0;
  tintFaces(geo, (x, y, z, ny, c) => {
    const n = fbm2(x * 0.33, z * 0.33);
    if (paths.has(Math.floor(face++ / 2))) c.setHex(n < 0.31 ? 0x997956 : 0xb18a60);
    else if (ny < 0.64) c.setHex(n < 0.46 ? 0x48534a : 0x737163);
    else if (ny < 0.85) c.setHex(n < 0.45 ? 0x455536 : 0x69794b);
    else if (y > TOP - 0.1) {
      c.setHex(0x8fb851);
      c.multiplyScalar(0.93 + n * 0.07);
      return;
    }
    else c.setHex(n < 0.36 ? 0x536331 : 0x658740);
    c.multiplyScalar(0.7 + n * 0.54);
  });
  geo.computeVertexNormals();
  const land = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  land.name = 'crown-trail';
  land.receiveShadow = true;
  return land;
}

function floorOnTrail(line, x, z) {
  if (z > line[0].z + RAIL && x >= STAIR.x0 && x <= STAIR.x1) return -Infinity;
  const dx = x - X, dz = z - Z, r = Math.hypot(dx, dz);
  if (r < 24) return TOP;
  // The circles are far enough apart that only one can match. Probe a little
  // beyond the guards too, so that a foot feeling for the slope cannot sample
  // the valley hundreds of metres below.
  for (let i = (Math.atan2(dx, dz) / RAD + REV) % REV; i <= LAST; i += REV) {
    const j = Math.min(LAST - 1, Math.floor(i));
    const a = line[j], b = line[j + 1];
    if (Math.abs(mix(a.r, b.r, i - j) - r) < 3.5) return mix(a.y, b.y, i - j);
  }
  return -Infinity;
}

// Low timber rails with a continuous collision strip, including through a
// jump. Use turned rectangles so the player's momentum slides round a bend.
function barrier(colliders, a, b) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const d = Math.hypot(dx, dz);
  colliders.push({
    x: (a.x + b.x) / 2, z: (a.z + b.z) / 2,
    y0: Math.min(a.y, b.y) - 1.3, y1: Math.max(a.y, b.y) + 4,
    halfX: d / 2 + 0.03, halfZ: 0.08, cos: dx / d, sin: -dz / d,
  });
}

function beam(g, a, b, lift, size, color) {
  const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const m = mesh(new THREE.BoxGeometry(size, size, d + 0.035), color, {
    x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + lift, z: (a.z + b.z) / 2,
  });
  m.lookAt(b.x, b.y + lift, b.z);
  g.add(m);
}

function rail(g, colliders, a, b, wide = false) {
  barrier(colliders, a, b);
  g.add(mesh(new THREE.BoxGeometry(0.15, 1.34, 0.15), OAK, { x: a.x, y: a.y + 0.39, z: a.z }));
  g.add(mesh(new THREE.BoxGeometry(0.17, 0.065, 0.17), GOLD, { x: a.x, y: a.y + 0.98, z: a.z }));
  beam(g, a, b, 0.87, 0.095, HONEY);
  if (wide) beam(g, a, b, 0.43, 0.07, OAK);
}

function drawStair({ floors, boxes, colliders }, g, rng, start) {
  const s = STAIR;
  const steps = 80, rise = (s.top - s.y) / steps, run = (s.z1 - s.z0) / steps;
  const width = s.x1 - s.x0;
  floors.ramp({ minX: s.x0, maxX: s.x1, minZ: s.z0, maxZ: s.z1, axis: 'z', y0: s.top, y1: s.y, steps });
  for (let i = 0; i < steps; i++) {
    const z = s.z1 - (i + 0.5) * run, y = s.y + rise * (i + 1);
    g.add(mesh(new THREE.BoxGeometry(width, 0.52, run + 0.01), rng() > 0.45 ? 0xb29979 : 0xc4ad8b, { x: X, y: y - 0.26, z }));
  }
  // The trestle and small landing over the saddle.
  const end = start.z + RAIL;
  const planks = 90, dz = (s.z0 - end) / planks, dy = (start.y - s.top) / planks;
  floors.ramp({ minX: s.x0, maxX: s.x1, minZ: end, maxZ: s.z0, axis: 'z', y0: start.y, y1: s.top });
  for (let i = 0; i < planks; i++) {
    const z = s.z0 - (i + 0.5) * dz, y = s.top + (i + 0.5) * dy;
    g.add(mesh(new THREE.BoxGeometry(width, 0.19, dz - 0.01), rng() > 0.5 ? 0x955d39 : 0xaf7848, { x: X, y: y - 0.09, z, rx: Math.atan2(dy, dz) }));
    if (i % 12 === 0) for (const x of [s.x0 + 0.4, s.x1 - 0.4]) {
      g.add(mesh(new THREE.BoxGeometry(0.41, 18, 0.41), OAK, { x, y: y - 9.15, z }));
    }
  }
  for (const x of [s.x0, s.x1]) {
    const along = (i) => i < 10 ? { x, y: s.y + i * rise * 8, z: s.z1 - i * run * 8 }
      : { x, y: s.top + (i - 10) * dy * 10, z: s.z0 - (i - 10) * dz * 10 };
    for (let i = 0; i < 19; i++) rail(g, colliders, along(i), along(i + 1), true);
    boxes.push({ minX: x - 0.04, maxX: x + 0.04, minZ: s.z0, maxZ: s.z1, minY: s.y - 0.4, maxY: s.top + 0.4 });
  }
  g.add(mesh(new THREE.BoxGeometry(4, 0.38, 2 * RAIL), OAK, { x: X, y: start.y - 0.19, z: start.z }));
  floors.slab({ minX: s.x0, maxX: s.x1, minZ: start.z - RAIL, maxZ: end, y: start.y });
  const corner = (x, z) => ({ x, y: start.y, z });
  rail(g, colliders, corner(s.x0, end), corner(s.x0, start.z - RAIL), true);
  rail(g, colliders, corner(s.x0, start.z - RAIL), corner(X, start.z - RAIL), true);
}

// The arrival bend and the last elbow each leave a gap on one side. The
// viewing deck on the south projects over the last turn of the path.
function edgeRails({ floors, colliders }, g, line) {
  let last = 0;
  for (let i = 1; i <= LAST; i++) {
    if (line[i].s - line[last].s < 2.5 && i !== LAST && i !== LAST - 3) continue;
    const a = line[last], b = line[i];
    rail(g, colliders, last ? beside(a, RAIL) : { x: X + 2, y: a.y, z: a.z + RAIL }, beside(b, RAIL));
    if (i <= LAST - 3) barrier(colliders, beside(a, -RAIL), beside(b, -RAIL));
    last = i;
  }
  const finish = line[LAST];
  const top = (x, z) => ({ x, y: TOP, z });
  const north = top(finish.x + RAIL, Z - RAIL);
  rail(g, colliders, beside(finish, RAIL), north, true);
  rail(g, colliders, north, top(X + RIM, Z - RAIL), true);
  rail(g, colliders, beside(line[LAST - 3], -RAIL), top(X + RIM, Z + RAIL), true);
  floors.slab({ minX: X + RIM - 1, maxX: finish.x + RAIL, minZ: Z - 3.5, maxZ: Z + RAIL, y: TOP });
  for (let i = 0; i < 48; i++) {
    const a = i * Math.PI / 24, b = (i + 1) * Math.PI / 24;
    if ([0, 1, 11, 12, 46, 47].includes(i)) continue;
    rail(g, colliders, point(a, RIM, TOP), point(b, RIM, TOP), true);
  }
  // Short returns from the rim to the two gaps.
  for (const d of [-1, 1]) {
    rail(g, colliders, point(Math.PI / 2 - d * Math.PI / 24, RIM, TOP), top(X + RIM, Z + d * RAIL), true);
    const rim = point(d * Math.PI / 12, RIM, TOP);
    const at = i => top(rim.x, mix(rim.z, -183, i / 5));
    for (let i = 0; i < 5; i++) rail(g, colliders, at(i), at(i + 1), true);
    beam(g, at(0), at(5), -0.42, 0.45, OAK);
  }
  const width = RIM * Math.sin(Math.PI / 12) * 2;
  floors.slab({ minX: X - width / 2, maxX: X + width / 2, minZ: -198, maxZ: -183, y: TOP });
  for (let i = 0; i < 40; i++) {
    g.add(mesh(new THREE.BoxGeometry(width + 0.35, 0.23, 0.37), i % 3 ? 0x9d603a : 0xab7144, { x: X, y: TOP - 0.09, z: -198 + (i + 0.5) * 0.375 }));
  }
  for (let i = -2; i < 2; i++) rail(g, colliders, top(X + i * width / 4, -183), top(X + (i + 1) * width / 4, -183), true);
  for (let i = -1; i <= 1; i++) beam(g, top(X + i * 5, -183), { x: X + i * 5, z: -196, y: TOP - 13 }, -0.46, 0.46, OAK);
}

function markers({ signs, spots, colliders }, g, line, rng) {
  const board = (x, y, z, ry, title, words, width) => {
    const sign = createSign({ width, height: 0.76, twoSided: true });
    sign.group.position.set(x, y + 3.25, z);
    sign.group.rotation.y = ry;
    sign.write({ title, lines: [words] }, { atOnce: true });
    signs.push(sign);
    for (const side of [-1, 1]) {
      const dx = Math.cos(ry) * 1.85 * side, dz = -Math.sin(ry) * 1.85 * side;
      g.add(mesh(new THREE.BoxGeometry(0.17, 3.95, 0.17), INK, { x: x + dx, y: y + 1.85, z: z + dz }));
      g.add(mesh(new THREE.ConeGeometry(0.19, 0.36, 5), GOLD, { x: x + dx, y: y + 3.95, z: z + dz }));
    }
    g.add(mesh(new THREE.BoxGeometry(4.15, 0.17, 0.21), OAK, { x, y: y + 3.8, z, ry }));
  };
  board(X, STAIR.y, STAIR.z1, 0, 'The Crown Trail', 'A five-minute climb to the summit', 3.16);
  for (const [i, name, left] of [[65, 'Orchid Bend', 4], [138, 'The Hanging Garden', 3], [224, 'Sunbird Pass', 2], [343, 'The Last Lanterns', 1]]) {
    const p = line[i];
    board(p.x, p.y, p.z, p.a - Math.PI / 2, name, left === 1 ? 'A minute to the summit' : 'About ' + left + ' minutes to the summit', 3.16);
  }
  board(X + RIM, TOP, Z, Math.PI / 2, 'The Crown', 'Look south for the telescope', 3.16);
  let watch = null;
  for (const [id, label, x, z, at, pitch, text, offset] of [
    ['summit', 'see all Highstrand from the Crown', X, -183.6, [7, 0, 15], 0.65, 'The falls, the ten colleges, the silver road to Hollin Cross. All Highstrand lies at your feet.', [0, 13, 20]],
    ['kingdom', 'look across Lake Laney', X + 4.45, -183.6, [352, -205, 300], 0.42, 'Across the glittering water, Kingsholt keeps watch over the eastern road.', [12, 22, 28]],
    ['fells', 'look west over the Grimfells', X - 21.5, Z, [-680, -70, -10], 0.24, 'On clear evenings, the last rays of the sun brush the ridges west of the university.', [-15, 9, 0]],
  ]) {
    viewFinder(g, { x: x + 0.6, y: TOP, z, tx: at[0], tz: at[2], rng });
    colliders.push({ x: x + 0.6, z, r: 0.32, y0: TOP - 0.5, y1: TOP + 1.5 });
    const onLook = pos => {
      if (watch?.id === id) watch.returning = true;
      else watch = { id, pos: new THREE.Vector3().copy(pos), offset: new THREE.Vector3(...offset), t: 0 };
    };
    spots.push({
      id: 'view:' + id, kind: 'view', x, z, y: TOP, radius: 1.65,
      get label() { return watch?.id === id ? 'leave the telescope' : label; },
      view: { at, pitch, line: text, onLook },
    });
  }
  // The orbit controller still owns the turn and pitch. Glide the eye past
  // the rail for the panorama and ease back on E or the first step away.
  return (dt, pos, camera) => {
    if (!watch || !camera) return;
    const d = watch.pos.distanceToSquared(pos);
    if (d > 64) {
      watch = null;
      return;
    }
    if (d > 0.12) watch.returning = true;
    watch.t = Math.min(1, watch.t + dt * (watch.returning ? -2.2 : 0.7));
    if (watch.t <= 0) watch = null;
    else camera.position.addScaledVector(watch.offset, smoothstep(watch.t, 0, 1));
  };
}

export function buildSummit(ctx) {
  const { scene, floors } = ctx;
  const rng = makeRng(1732);
  const line = trailLine();
  const g = new THREE.Group();
  const hill = { minX: X - 115, maxX: X + 115, minZ: Z - 115, maxZ: Z + 115 };
  floors.surfaces.push({ ...hill, kind: 'trail', at: (x, z) => floorOnTrail(line, x, z) });
  drawStair(ctx, g, rng, line[0]);
  edgeRails(ctx, g, line);
  const lookout = markers(ctx, g, line, rng);
  const canopies = [];
  scene.add(mountain(line, canopies), bakeDeep(g, { smallBelow: 0.4 }));
  const crown = { x: X, y: TOP, z: Z, facing: 0 };
  const forest = growCloudForest(ctx, line, crown, beside, canopies);
  const route = [{ x: X, z: STAIR.z1, y: STAIR.y }, { x: X, z: STAIR.z0, y: STAIR.top },
    { x: X, z: line[0].z + RAIL, y: line[0].y }, ...line, { x: X + RIM, y: TOP, z: Z }];
  return {
    line: route,
    update(dt, pos, camera) {
      lookout(dt, pos, camera);
      forest(dt, pos);
    },
    rects: [hill, { minX: STAIR.x0, maxX: STAIR.x1, minZ: line[0].z, maxZ: STAIR.z1 }],
    places: {
      summit: crown,
      'crown-trail': { ...route[0], facing: Math.PI },
      'crown-view': { x: X, y: TOP, z: -185, facing: 0 },
    },
  };
}
