import * as THREE from 'three';
import { mesh, makeRng, tone, hull, bake } from '../meshUtils.js';
import { lampPost, wallLamp, lantern, bench, flagPole, beam, slung, archway } from './props.js';

// The skyways of Highstrand: how a student comes and goes between its ten peaks. The BLIMP is the university's
// bus (ten coins a ride, any peak); it lies moored nose-to-mast at a DOCK on each summit's south side. The
// BRIDGES are free: each summit has two bridge heads, west to the ring's previous peak and east to the next,
// walked out to a SKY GATE at mid-span (reaching it is the crossing — main.js does the rest).
//
// Everything here is built in its LOCAL frame; kit.js turns it by quarter turns and sets it in the world.
// Nothing here makes a light: a lamp is an unlit flame and a halo (props.js), which the kit folds into two
// draw calls for the whole peak.
//
//   buildBlimp({ colors, id, name })  → { group, length, update(dt, t), door, nose }
//      The ship lies along x, its nose toward +x. The ORIGIN is on the landing stage at the foot of the
//      gangway; the gondola's door sill is 1.2 above it (BLIMP.door), the gangway running up to it along -z.
//      Baked: the ship's body is one mesh (two: what throws a shadow and what does not), each propeller and
//      the gangway a Group of its own; the mooring lines another. update() breathes it on its ropes: a slow
//      bob and a swing about the nose, the propellers idling, the gangway kept to the door.
//   buildDock({ colors, rng, name })  → { group, stage: { w, d }, rails, board, mapBoard, blimpAt, mast, fare, lamps }
//      The origin is the middle of the stage's landward edge, its top at y = 0; it juts out along +z. Not
//      baked: the kit adds it to its peak's baked scenery.
//        rails     [{ x0, z0, x1, z1, y0?, y1? }] segments the kit makes thin colliders of: the rails round
//                  three sides (the landward edge and the gangway's gap left open), and — as segments of no
//                  length — the posts of the shelter, the bench, the lamps and the map board's legs.
//        board     { x, z, facing } where he stands to board (the spot `blimp`), at the gangway's foot.
//        mapBoard  { x, z, facing, stand: { x, z }, y, w, h } the blank map board: its face's middle (x, y, z),
//                  looking along `facing`, w × h; `stand` where a reader stands (the spot `peak-map`).
//        blimpAt   { x, y, z, ry } where buildBlimp's origin goes, and its turn (so the nose meets the mast).
//        mast      { x, z, r } the mooring mast, for its collider.
//        fare      { x, z, facing, width } where the kit's fare sign stands (B draws no board of its own there).
//        lamps     [{ x, y, z }] where the flames are.
//   buildBridge({ colors, style, length = 56, width = 3.4, rng }) → { group, deck, rails, gate, lamps, style, run }
//      The walked deck runs from the origin (the middle of its landward end, its top at y = 0, FLAT) `length`
//      out along +z to the sky gate; beyond the gate the bridge runs on, seen and not walked, another RUN_ON
//      (140) on piers that thin as they go, down into the cloud. Not baked (the kit bakes it with the peak).
//        deck { w, len } · rails [{ x0, z0, x1, z1 }] (both sides, to two paces past the gate)
//        gate { z } · lamps [{ x, y, z }] · style (the one built) · run (how far it is drawn in all)
//      style: 'stone' (arches on tall piers) · 'iron' (a riveted deck truss on lattice towers) · 'timber'
//      (a trestle) · 'rope' (a plank bridge slung from timber towers) · 'marble' (white and classical, a
//      balustrade and gilding). Each ≤ 5,000 triangles.
//
//   BLIMP — the ship's measurements (the dock is built to them).

export const BRIDGE_STYLES = ['stone', 'iron', 'timber', 'rope', 'marble'];
const RUN_ON = 140; // how far a bridge is seen running on past its gate
const DEEP = -44; // how far its piers go down: well into the sea of cloud (land.js lays it ~34 below the lowest pad)
const COMMONS = { primary: 0x2f7f7a, accent: 0xd7a83f };
const TAU = Math.PI * 2;
const HALF = Math.PI / 2;

const C = {
  oak: 0x7a5534, oakDark: 0x5a3d26, oakPale: 0x94734a, deal: 0xb8935a, timber: 0x6e5236, weathered: 0x8a7a66,
  stone: 0xc9b896, stoneDark: 0xa8977a, granite: 0x9a958c, marble: 0xeeeae0, marbleShade: 0xd9d3c4,
  iron: 0x3c3e44, ironLight: 0x5a5d64, brass: 0xc9a14a, gold: 0xd9b24a, copper: 0xb8693a,
  rope: 0xb8a57a, wicker: 0xc9a25e, wickerDark: 0x9c7a40, glass: 0x9fc8cc, dark: 0x1e1a18, canvas: 0xe8dfc8,
  rock: 0x7d776e,
};

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
const put = (g, geo, color, opts) => {
  const m = mesh(geo, color, opts);
  g.add(m);
  return m;
};
const cloth = (colors) => ({ ...COMMONS, ...(colors ?? {}) });
// a quick seed from words, for a dock or blimp named but handed no rng
function seedOf(words) {
  let h = 7;
  for (const ch of String(words)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0;
  return h;
}
// a prop's flames, carried into the frame of the group it was set in (for the `lamps` lists)
function flamesOf(prop, into) {
  prop.updateMatrix();
  const out = [];
  for (const f of prop.userData.glows ?? []) {
    const v = new THREE.Vector3(f.x, f.y, f.z).applyMatrix4(prop.matrix);
    out.push({ x: +v.x.toFixed(3), y: +v.y.toFixed(3), z: +v.z.toFixed(3) });
  }
  into?.push(...out);
  return out;
}
// set a prop in g at (x, y, z), turned ry
function stand(g, prop, x, y, z, ry = 0) {
  prop.position.set(x, y, z);
  prop.rotation.y = ry;
  g.add(prop);
  return prop;
}

// ======================================================================================================
// THE BLIMP
// ======================================================================================================

// The ship, measured from its own origin (the foot of the gangway on the stage).
export const BLIMP = {
  length: 26, // the envelope, nose to tail
  radius: 3.25, // …and its girth at the widest
  axisY: 7.1, // the envelope's axis above the stage
  axisZ: -3.0, // …and out from the gangway's foot (the car hangs under it)
  noseX: 9.0, // the nose, ahead of the door (the car hangs forward, under the bow, as a control car does)
  door: { x: 0, y: 1.2, z: -2.0 }, // the door's sill, on the car's side toward the stage
  car: { x0: -3.4, x1: 3.0, half: 1.0, floor: 1.2, roof: 3.05 },
};
const ENV_C = BLIMP.noseX - BLIMP.length / 2; // the envelope's middle along x

// the envelope's girth at x (relative to its middle): a full round nose, a longer tail drawn to a point
function girth(x) {
  const half = BLIMP.length / 2;
  const k = Math.min(1, Math.abs(x) / half);
  if (x >= 0) return BLIMP.radius * Math.sqrt(Math.max(0, 1 - Math.pow(k, 2.3)));
  return BLIMP.radius * Math.pow(Math.max(0, 1 - Math.pow(k, 1.7)), 0.62);
}
const STATIONS = [-13, -12.3, -11, -9.2, -6.8, -4, -1, 2, 5, 7.6, 9.8, 11.4, 12.4, 12.85, 13];
const GORES = 18;

// The envelope, gore by gore: one geometry per colour, in the ship's frame (its middle at x = ENV_C on the axis).
// colourOf(gore, station) names each panel's colour.
function envelope(colourOf) {
  const byColour = new Map();
  const at = (j, i) => {
    const x = STATIONS[j];
    const r = girth(x);
    const a = (i / GORES) * TAU;
    return [ENV_C + x, BLIMP.axisY + Math.cos(a) * r, BLIMP.axisZ + Math.sin(a) * r];
  };
  const tri = (list, a, b, c) => {
    // outward from the axis: flip any triangle that faces in
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const nx = uy * vz - uz * vy;
    const cx = (a[0] + b[0] + c[0]) / 3;
    const out = (a[1] + b[1] + c[1]) / 3 - BLIMP.axisY;
    const side = (a[2] + b[2] + c[2]) / 3 - BLIMP.axisZ;
    const along = cx - ENV_C;
    const dot = ny * out + nz * side + nx * along * 0.05;
    if (dot >= 0) list.push(...a, ...b, ...c);
    else list.push(...a, ...c, ...b);
  };
  for (let j = 0; j < STATIONS.length - 1; j++) {
    for (let i = 0; i < GORES; i++) {
      const colour = colourOf(i, j);
      if (!byColour.has(colour)) byColour.set(colour, []);
      const list = byColour.get(colour);
      const a = at(j, i);
      const b = at(j + 1, i);
      const c = at(j + 1, i + 1);
      const d = at(j, i + 1);
      if (girth(STATIONS[j]) > 1e-4) tri(list, a, c, d);
      if (girth(STATIONS[j + 1]) > 1e-4) tri(list, a, b, c);
    }
  }
  const out = [];
  for (const [colour, pos] of byColour) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    out.push([geo, colour]);
  }
  return out;
}

// a fin: a flat slab from its root along the envelope out to its tip, at angle a about the axis (0: straight up)
function fin(g, a, colour, edge) {
  const out = (x, r, t) => [ENV_C + x, BLIMP.axisY + Math.cos(a) * r + Math.sin(a) * t, BLIMP.axisZ + Math.sin(a) * r - Math.cos(a) * t];
  const root0 = -12.0;
  const root1 = -7.4;
  const tip0 = -12.7;
  const tip1 = -10.2;
  const span = 2.3;
  const pts = [];
  for (const t of [-0.07, 0.07]) {
    pts.push(out(root0, girth(root0) * 0.85, t), out(root1, girth(root1) * 0.85, t));
    pts.push(out(tip0, girth(root0) + span, t * 0.6), out(tip1, girth(root0) + span * 0.95, t * 0.6));
  }
  put(g, hull(pts), colour);
  // the rudder (or elevator): the fin's trailing part, in the other colour
  const r = [];
  for (const t of [-0.05, 0.05]) {
    r.push(out(-12.95, girth(-12.6) * 0.9, t), out(-12.15, girth(-12.0) * 0.9, t));
    r.push(out(-13.2, girth(root0) + span * 0.95, t), out(-12.5, girth(root0) + span, t));
  }
  put(g, hull(r), edge);
}

// the car: a wicker-and-brass gondola, its door on the +z side at x = 0
function gondola(g, col) {
  const { x0, x1, half, floor, roof } = BLIMP.car;
  const z = BLIMP.axisZ;
  // the tub below the floor: wicker, rounded at the bow, narrowing to the keel
  const tub = [];
  for (const [x, w, y] of [[x0, 0.55, floor], [x0 + 0.25, half, floor], [x1 - 0.5, half, floor], [x1, 0.45, floor], [x1 + 0.15, 0.1, floor - 0.1], [x0 + 0.4, 0.5, floor - 0.55], [x1 - 0.6, 0.55, floor - 0.6], [x1 - 0.2, 0.15, floor - 0.45]]) {
    tub.push([x, y, z - w], [x, y, z + w]);
  }
  put(g, hull(tub), C.wicker);
  // the woven bands round it, darker
  for (const y of [floor - 0.2, floor - 0.42]) put(g, box(x1 - x0 - 0.5, 0.05, half * 2 - (floor - y) * 0.6), C.wickerDark, { x: (x0 + x1) / 2 - 0.1, y, z, shadow: false });
  // the cabin: a sill of wicker, a band of windows, the roof
  const mid = (x0 + x1) / 2;
  const len = x1 - x0;
  put(g, box(len - 0.3, 0.6, half * 2 - 0.04), C.wicker, { x: mid - 0.1, y: floor + 0.3, z });
  put(g, box(len - 0.5, 0.95, half * 2 - 0.16), tone(C.glass, 0.72), { x: mid - 0.15, y: floor + 1.07, z, shadow: false }); // the glass, seen through the frames
  // the bow's glass, rounded
  put(g, cyl(half - 0.08, half - 0.08, 0.95, 8, false), tone(C.glass, 0.72), { x: x1 - 0.55, y: floor + 1.07, z, shadow: false }).scale.x = 0.55;
  put(g, cyl(half, half, 0.6, 8, false), C.wicker, { x: x1 - 0.55, y: floor + 0.3, z }).scale.x = 0.55;
  // brass window posts
  for (let x = x0 + 0.35; x < x1 - 0.4; x += 0.75) {
    for (const s of [-1, 1]) {
      if (s > 0 && Math.abs(x - BLIMP.door.x) < 0.55) continue; // the door
      put(g, box(0.06, 0.95, 0.05), C.brass, { x, y: floor + 1.07, z: z + s * (half - 0.06), shadow: false });
    }
  }
  put(g, box(len - 0.3, 0.07, half * 2 + 0.02), C.brass, { x: mid - 0.1, y: floor + 0.62, z, shadow: false }); // the sill's brass
  // the roof: the college's colour, a little curved, a brass rail round it with trunks lashed on top — the bus's roof rack
  const roofPts = [];
  for (const [x, w] of [[x0 - 0.1, half * 0.7], [x0 + 0.3, half + 0.08], [x1 - 0.5, half + 0.08], [x1 + 0.05, half * 0.6]]) {
    roofPts.push([x, roof - 0.5, z - w], [x, roof - 0.5, z + w], [x, roof - 0.18, z - w * 0.8], [x, roof - 0.18, z + w * 0.8], [x, roof, z - w * 0.3], [x, roof, z + w * 0.3]);
  }
  put(g, hull(roofPts), col.primary);
  for (const s of [-1, 1]) beam(g, [x0 + 0.5, roof + 0.18, z + s * (half - 0.05)], [x1 - 0.7, roof + 0.18, z + s * (half - 0.05)], 0.04, C.brass, { seg: 4, shadow: false });
  for (let x = x0 + 0.5; x <= x1 - 0.6; x += 1.4) for (const s of [-1, 1]) put(g, box(0.035, 0.22, 0.035), C.brass, { x, y: roof + 0.06, z: z + s * (half - 0.05), shadow: false });
  const trunks = [[-1.9, 0.75, 0x6b3a26], [-0.9, 0.62, 0x2f4a5a], [0.15, 0.7, 0x7a5534], [1.15, 0.5, 0x5a2f3a]];
  for (const [x, w, c] of trunks) {
    put(g, box(w, 0.36, 0.62), c, { x, y: roof + 0.12, z: z + (x > 0 ? 0.12 : -0.08) });
    put(g, box(w + 0.02, 0.04, 0.64), C.brass, { x, y: roof + 0.24, z: z + (x > 0 ? 0.12 : -0.08), shadow: false });
  }
  // the door: dark within, a brass frame, and over it a board for the route (the college's second colour)
  const dz = z + half + 0.01;
  put(g, box(0.82, 1.58, 0.04), C.dark, { x: BLIMP.door.x, y: floor + 0.79, z: dz, shadow: false });
  for (const s of [-1, 1]) put(g, box(0.06, 1.62, 0.06), C.brass, { x: BLIMP.door.x + s * 0.44, y: floor + 0.81, z: dz + 0.02, shadow: false });
  put(g, box(0.94, 0.06, 0.06), C.brass, { x: BLIMP.door.x, y: floor + 1.62, z: dz + 0.02, shadow: false });
  put(g, box(1.3, 0.26, 0.04), col.accent, { x: BLIMP.door.x, y: roof - 0.32, z: dz + 0.03, shadow: false });
  put(g, box(1.36, 0.04, 0.05), C.brass, { x: BLIMP.door.x, y: roof - 0.18, z: dz + 0.03, shadow: false });
  // a brass bell by the door, to ring her off
  put(g, cyl(0.06, 0.11, 0.14, 6), C.brass, { x: BLIMP.door.x + 0.75, y: floor + 1.5, z: dz + 0.1 });
  put(g, box(0.18, 0.03, 0.16), C.brass, { x: BLIMP.door.x + 0.75, y: floor + 1.59, z: dz + 0.04, shadow: false });
}

// the lines the car hangs by, from its roof up to the envelope's belly
function suspension(g) {
  const { x0, x1, half, roof } = BLIMP.car;
  for (const x of [x0 + 0.3, (x0 + x1) / 2 - 0.6, (x0 + x1) / 2 + 0.6, x1 - 0.5]) {
    for (const s of [-1, 1]) {
      const r = girth(x - ENV_C);
      const top = [x, BLIMP.axisY - Math.cos(0.5) * r, BLIMP.axisZ + s * Math.sin(0.5) * r];
      beam(g, [x, roof - 0.25, BLIMP.axisZ + s * (half - 0.1)], top, 0.025, C.rope, { shadow: false });
    }
  }
  // the catenary band the lines are sewn to
  const along = [];
  for (let x = x0 - 1.2; x <= x1 + 1.2; x += 1.2) along.push(x);
  for (const s of [-1, 1]) {
    for (let i = 0; i < along.length - 1; i++) {
      const p = (x) => {
        const r = girth(x - ENV_C) + 0.02;
        return [x, BLIMP.axisY - Math.cos(0.5) * r, BLIMP.axisZ + s * Math.sin(0.5) * r];
      };
      beam(g, p(along[i]), p(along[i + 1]), 0.12, tone(C.canvas, 0.9), { d: 0.02, shadow: false });
    }
  }
}

// an engine on an outrigger from the car's after end, and its propeller (returned: a Group of its own to spin)
function engine(g, side) {
  const x = BLIMP.car.x0 + 0.5;
  const y = BLIMP.car.floor + 0.95;
  const zIn = BLIMP.axisZ + side * BLIMP.car.half;
  const zOut = BLIMP.axisZ + side * (BLIMP.car.half + 1.25);
  beam(g, [x + 0.2, y, zIn], [x, y + 0.05, zOut], 0.07, C.brass, { seg: 5 });
  beam(g, [x + 0.25, BLIMP.car.floor + 0.2, zIn], [x, y - 0.05, zOut], 0.05, C.brass, { seg: 4, shadow: false });
  put(g, cyl(0.2, 0.28, 1.1, 8), C.copper, { x: x - 0.1, y: y + 0.05, z: zOut, rz: HALF });
  put(g, cyl(0.26, 0.26, 0.06, 8), C.brass, { x: x + 0.3, y: y + 0.05, z: zOut, rz: HALF, shadow: false });
  for (let i = 0; i < 3; i++) put(g, box(0.5, 0.025, 0.06), tone(C.copper, 0.8), { x: x - 0.1, y: y + 0.05 + Math.cos(i * 2.1) * 0.27, z: zOut + Math.sin(i * 2.1) * 0.27, rx: i * 2.1, shadow: false }); // cooling fins
  const prop = new THREE.Group();
  prop.name = 'blimp-propeller';
  prop.position.set(x - 0.75, y + 0.05, zOut);
  put(prop, new THREE.OctahedronGeometry(0.11, 0), C.brass, { rz: HALF });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    put(prop, box(0.05, 0.62, 0.12), C.oak, { y: Math.cos(a) * 0.36, z: Math.sin(a) * 0.36, rx: -a, ry: 0.35 });
  }
  g.add(prop);
  return prop;
}

// The gangway: planks with cleats and a rope handrail each side, built from its foot (the origin) toward -z, `len`
// long, lying level; buildBlimp tilts and stretches it to the door.
function gangway(len) {
  const g = new THREE.Group();
  g.name = 'blimp-gangway';
  const w = 0.9;
  put(g, box(w, 0.06, len), C.oakPale, { y: 0.03, z: -len / 2 });
  for (const s of [-1, 1]) put(g, box(0.08, 0.14, len), C.oakDark, { x: s * (w / 2 - 0.04), y: 0.02, z: -len / 2 });
  for (let k = 0.3; k < len - 0.1; k += 0.4) put(g, box(w - 0.16, 0.03, 0.05), tone(C.oak, 0.9), { y: 0.075, z: -k, shadow: false }); // the cleats
  for (const s of [-1, 1]) {
    for (const k of [0.15, len / 2, len - 0.15]) put(g, box(0.04, 0.95, 0.04), C.brass, { x: s * (w / 2 - 0.02), y: 0.5, z: -k, shadow: false });
    beam(g, [s * (w / 2 - 0.02), 0.95, -0.15], [s * (w / 2 - 0.02), 0.95, -(len - 0.15)], 0.035, C.rope, { seg: 4, shadow: false });
  }
  bake(g);
  return g;
}

export function buildBlimp({ colors = null, id = 'blimp', name = '' } = {}) {
  const col = cloth(colors);
  const root = new THREE.Group();
  root.name = `blimp:${id}`;
  // the ship swings on its nose: everything that rides is hung on `body`, whose pivot is the nose
  const nose = new THREE.Vector3(ENV_C + BLIMP.length / 2, BLIMP.axisY, BLIMP.axisZ);
  const body = new THREE.Group();
  body.name = 'blimp-body';
  body.position.copy(nose);
  const ship = new THREE.Group();
  ship.position.copy(nose).negate();
  body.add(ship);
  root.add(body);

  // the envelope: gores in two shades of the college's first colour, a band of its second about the belly, the
  // nose cap and the tail cone in the second too
  const dark = tone(col.primary, 0.84);
  const band = [5, 6];
  for (const [geo, colour] of envelope((i, j) => (j >= STATIONS.length - 3 || band.includes(j) ? col.accent : j === 0 ? tone(col.primary, 0.7) : i % 2 ? dark : col.primary))) put(ship, geo, colour);
  // the college's roundel on each flank, and a pennant line along the ridge
  for (const s of [-1, 1]) {
    const x = ENV_C + 2.2;
    const r = girth(2.2);
    put(ship, cyl(1.05, 1.05, 0.06, 14), col.accent, { x, y: BLIMP.axisY, z: BLIMP.axisZ + s * (r + 0.005), rx: HALF, shadow: false });
    put(ship, cyl(0.72, 0.72, 0.07, 14), col.primary, { x, y: BLIMP.axisY, z: BLIMP.axisZ + s * (r + 0.02), rx: HALF, shadow: false });
    put(ship, cyl(0.3, 0.3, 0.08, 10), col.accent, { x, y: BLIMP.axisY, z: BLIMP.axisZ + s * (r + 0.035), rx: HALF, shadow: false });
  }
  // the mooring cone at the nose
  put(ship, cyl(0.05, 0.28, 0.5, 8), C.brass, { x: nose.x - 0.12, y: nose.y, z: nose.z, rz: -HALF });
  // the tail: four fins in an X, the rudders in the first colour
  for (const a of [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4]) fin(ship, a, col.accent, col.primary);
  // a streamer off the tail
  const tail = new THREE.Vector3(ENV_C - BLIMP.length / 2, BLIMP.axisY, BLIMP.axisZ);
  for (let i = 0; i < 4; i++) put(ship, box(0.7, 0.16 - i * 0.03, 0.02), i % 2 ? col.primary : col.accent, { x: tail.x - 0.35 - i * 0.68, y: tail.y - 0.1 - i * i * 0.04, z: tail.z + Math.sin(i * 1.3) * 0.08, rz: 0.1 + i * 0.05, shadow: false });
  gondola(ship, col);
  suspension(ship);
  const props = [engine(ship, -1), engine(ship, 1)];
  bake(ship); // the ship is one mesh (two, what throws a shadow and what does not); each propeller a mesh of its own

  // the gangway, from its foot here on the stage up to the door
  const door = new THREE.Vector3(BLIMP.door.x, BLIMP.door.y, BLIMP.door.z + 0.02);
  const rest = Math.hypot(door.y, door.z);
  const way = gangway(rest);
  root.add(way);

  // the handling lines: from the car's two ends down to cleats at the stage's edge (they are made fast: they do not ride)
  const lines = new THREE.Group();
  lines.name = 'blimp-lines';
  for (const x of [BLIMP.car.x0 + 0.3, BLIMP.car.x1 - 0.4]) {
    slung(lines, [x, BLIMP.car.floor - 0.3, BLIMP.axisZ + 0.7], [x + (x > 0 ? 0.8 : -0.8), 0.25, -0.15], 0.25, 5, 0.025, C.rope, { seg: 3 });
    put(lines, box(0.22, 0.1, 0.12), C.iron, { x: x + (x > 0 ? 0.8 : -0.8), y: 0.05, z: -0.15 }); // the cleat
  }
  bake(lines);
  root.add(lines);

  const v = new THREE.Vector3();
  function update(dt, t) {
    // she breathes on her ropes: a slow rise and fall, a swing about the nose, a nod
    body.position.y = nose.y + Math.sin(t * 0.37) * 0.05 + Math.sin(t * 0.83 + 1.1) * 0.015;
    body.rotation.y = Math.sin(t * 0.21) * 0.008 + Math.sin(t * 0.53 + 1) * 0.004;
    body.rotation.z = Math.sin(t * 0.29 + 0.4) * 0.004;
    for (const p of props) p.rotation.x += dt * 1.4; // idling
    // the gangway kept to the door
    body.updateMatrix();
    ship.updateMatrix();
    v.copy(door).applyMatrix4(ship.matrix).applyMatrix4(body.matrix);
    // (built lying along -z: tipped up to the door's height, then swung to its side — Euler order YXZ)
    way.rotation.set(Math.atan2(v.y, Math.hypot(v.x, v.z)), Math.atan2(-v.x, -v.z), 0, 'YXZ');
    way.scale.z = Math.hypot(v.x, v.y, v.z) / rest;
  }
  update(0, 0);
  return { group: root, length: BLIMP.length, update, door: { ...BLIMP.door }, nose: { x: nose.x, y: nose.y, z: nose.z }, name };
}

// ======================================================================================================
// THE DOCK
// ======================================================================================================

const STAGE = { w: 12, d: 9 };
const GANGWAY_X = 3.8; // where along the stage the gangway comes down
const MAST_Z = STAGE.d - 0.7;

export function buildDock({ colors = null, rng = null, name = 'dock' } = {}) {
  const col = cloth(colors);
  const r = rng ?? makeRng(seedOf(name));
  const { w, d } = STAGE;
  const g = new THREE.Group();
  g.name = 'dock';
  const rails = [];
  const lamps = [];
  const post = (x, z, y1 = 1.4) => rails.push({ x0: x, z0: z, x1: x, z1: z, y1 });

  // the blimp's place: its origin at the gangway's foot, turned so its nose (+x in its frame) points along -x here
  const blimpAt = { x: GANGWAY_X, y: 0, z: d - 0.4, ry: Math.PI };
  const mast = { x: GANGWAY_X - BLIMP.noseX, z: MAST_Z, r: 0.62 };
  const noseZ = blimpAt.z - BLIMP.axisZ; // where the nose lies, out over the drop

  // ---- the stage: a stone abutment against the summit, then a deck of boards on beams and piers ----
  put(g, box(w + 0.4, 2.2, 1.4), C.stone, { y: -1.1, z: 0.7 });
  put(g, box(w + 0.6, 0.16, 1.5), tone(C.stone, 1.06), { y: -0.08, z: 0.75 });
  const boards = Math.round((d - 1.5) / 0.46);
  for (let i = 0; i < boards; i++) {
    const z = 1.5 + ((i + 0.5) * (d - 1.5)) / boards;
    put(g, box(w, 0.1, (d - 1.5) / boards - 0.025), tone(C.deal, 0.9 + r() * 0.2), { y: -0.05, z });
  }
  for (const s of [-1, 1]) put(g, box(0.22, 0.4, d - 1.4), C.oakDark, { x: s * (w / 2 - 0.11), y: -0.25, z: 1.4 + (d - 1.4) / 2 }); // fascia
  put(g, box(w, 0.4, 0.22), C.oakDark, { y: -0.25, z: d - 0.11 });
  for (const x of [-4.2, 0, 4.2]) put(g, box(0.36, 0.5, d - 1.4), C.oakDark, { x, y: -0.35, z: 1.4 + (d - 1.4) / 2 }); // the beams beneath
  // the piers, down into the cloud, and the struts out to the corners
  for (const [x, z] of [[-4.2, 3.6], [4.2, 3.6], [-4.2, 7.8], [4.2, 7.8]]) {
    put(g, cyl(0.42, 0.75, -DEEP - 0.6, 6), tone(C.stone, 0.94), { x, y: DEEP / 2 - 0.6, z });
    put(g, cyl(0.5, 0.5, 0.3, 6), tone(C.stone, 1.05), { x, y: -0.72, z });
    for (const [dx, dz] of [[Math.sign(x) * 1.7, 0], [0, z > 5 ? 1.05 : -1.9]]) beam(g, [x, -4.6, z], [x + dx, -0.6, z + dz], 0.2, C.oakDark);
  }
  // ---- the rails: three sides, open at the landward edge and where the gangway comes down ----
  const gap = [GANGWAY_X - 0.75, GANGWAY_X + 0.75];
  const railRun = (a, b) => {
    rails.push({ x0: a[0], z0: a[1], x1: b[0], z1: b[1] });
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(len / 1.5));
    for (let i = 0; i <= n; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / n;
      const z = a[1] + ((b[1] - a[1]) * i) / n;
      put(g, box(0.1, 1.05, 0.1), C.oak, { x, y: 0.52, z });
      put(g, box(0.15, 0.05, 0.15), C.brass, { x, y: 1.1, z, shadow: false });
    }
    beam(g, [a[0], 1.02, a[1]], [b[0], 1.02, b[1]], 0.09, col.primary, { d: 0.07 });
    beam(g, [a[0], 0.55, a[1]], [b[0], 0.55, b[1]], 0.05, C.oak, { shadow: false });
  };
  const e = w / 2 - 0.08;
  railRun([-e, 0.3], [-e, d - 0.08]);
  railRun([e, 0.3], [e, d - 0.08]);
  railRun([-e, d - 0.08], [gap[0], d - 0.08]);
  railRun([gap[1], d - 0.08], [e, d - 0.08]);
  // the gap's two posts carry brass knobs and a chain across when no ship is in (here she always is: the chain hangs down)
  for (const x of gap) put(g, cyl(0.07, 0.07, 0.12, 6), C.brass, { x, y: 1.16, z: d - 0.08, shadow: false });

  // ---- the mooring mast: an iron lattice tower at the stage's outer corner, its arm out to the nose ----
  const top = BLIMP.axisY - 0.5;
  put(g, box(1.4, 0.3, 1.4), C.stone, { x: mast.x, y: 0.15, z: mast.z });
  const leg = (sx, sz, y) => {
    const k = y / top;
    const half = 0.5 - 0.24 * k;
    return [mast.x + sx * half, 0.3 + y, mast.z + sz * half];
  };
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const [sx, sz] of corners) beam(g, leg(sx, sz, 0), leg(sx, sz, top - 0.3), 0.09, C.iron);
  const tiers = 4;
  for (let t = 0; t < tiers; t++) {
    const y0 = ((top - 0.3) * t) / tiers;
    const y1 = ((top - 0.3) * (t + 1)) / tiers;
    for (let c = 0; c < 4; c++) {
      const [ax, az] = corners[c];
      const [bx, bz] = corners[(c + 1) % 4];
      beam(g, leg(ax, az, y0), leg(bx, bz, y1), 0.045, C.ironLight, { shadow: false });
      beam(g, leg(ax, az, y1), leg(bx, bz, y1), 0.05, C.iron, { shadow: false });
    }
  }
  put(g, box(1.0, 0.1, 1.0), C.iron, { x: mast.x, y: top + 0.05, z: mast.z });
  put(g, cyl(0.16, 0.2, 0.55, 6), C.ironLight, { x: mast.x, y: top + 0.35, z: mast.z });
  // the arm out over the edge to the nose, and the cup the nose rides in
  beam(g, [mast.x, top + 0.45, mast.z], [mast.x, BLIMP.axisY, noseZ - 0.1], 0.16, C.iron);
  beam(g, [mast.x, 0.3 + top * 0.6, mast.z + 0.25], [mast.x, BLIMP.axisY - 0.1, noseZ - 0.6], 0.08, C.ironLight, { shadow: false });
  put(g, cyl(0.38, 0.12, 0.42, 8, true), C.brass, { x: mast.x - 0.15, y: BLIMP.axisY, z: noseZ, rz: HALF });
  // a pennant and a beacon at the head
  const pennant = flagPole({ h: 1.6, w: 1.3, pattern: 'pennant', colors: col, color: C.iron, stone: C.iron, rng: r });
  stand(g, pennant, mast.x, top + 0.5, mast.z);
  pennant.scale.setScalar(0.85);
  const beacon = lantern({ h: top + 0.15, size: 1.15, color: C.iron, light: 0xffc46a });
  stand(g, beacon, mast.x + 0.42, 0, mast.z + 0.42);
  flamesOf(beacon, lamps);

  // ---- the shelter: a little roof over the waiting bench, at the east rail ----
  const sx0 = e - 1.4;
  const sz0 = 2.2;
  const sz1 = 5.2;
  for (const [x, z] of [[e, sz0], [e, sz1], [sx0, sz0], [sx0, sz1]]) {
    put(g, box(0.12, 2.35, 0.12), C.oak, { x, y: 1.17, z });
    if (x !== e) post(x, z, 2.3);
  }
  for (const s of [-1, 1]) put(g, box(1.7, 0.06, 1.85), s > 0 ? col.primary : tone(col.primary, 0.85), { x: e - 0.7 + s * 0.42 * 0, y: 2.55 + 0.18, z: (sz0 + sz1) / 2 + s * 0.78, rx: s * 0.36 }); // its two slopes
  put(g, box(1.75, 0.09, 0.12), C.oakDark, { x: e - 0.7, y: 2.98, z: (sz0 + sz1) / 2 });
  put(g, box(0.06, 0.18, sz1 - sz0 + 0.2), col.accent, { x: sx0 - 0.04, y: 2.32, z: (sz0 + sz1) / 2, shadow: false }); // its valance
  put(g, box(0.05, 1.1, sz1 - sz0), tone(C.oak, 1.1), { x: e + 0.03, y: 1.0, z: (sz0 + sz1) / 2 }); // a back board, against the wind
  const seat = bench({ len: 2.6, back: true, rng: r });
  stand(g, seat, e - 0.4, 0, (sz0 + sz1) / 2, -HALF);
  rails.push({ x0: e - 0.4, z0: (sz0 + sz1) / 2 - 1.3, x1: e - 0.4, z1: (sz0 + sz1) / 2 + 1.3, y1: 0.5 });

  // ---- the map board: blank (the kit paints it), on two posts by the west rail, looking across the stage ----
  const mapBoard = { x: -e + 0.32, y: 1.45, z: 4.4, facing: HALF, w: 1.7, h: 1.15, stand: { x: -e + 1.5, z: 4.4 } };
  for (const s of [-1, 1]) {
    put(g, box(0.1, 2.15, 0.1), C.oakDark, { x: mapBoard.x - 0.08, y: 1.07, z: mapBoard.z + s * (mapBoard.w / 2 + 0.05) });
    post(mapBoard.x - 0.08, mapBoard.z + s * (mapBoard.w / 2 + 0.05), 2.2);
  }
  put(g, box(0.06, mapBoard.h + 0.12, mapBoard.w + 0.12), C.oakDark, { x: mapBoard.x - 0.04, y: mapBoard.y, z: mapBoard.z });
  put(g, box(0.02, mapBoard.h, mapBoard.w), 0xe9dfc4, { x: mapBoard.x, y: mapBoard.y, z: mapBoard.z, shadow: false }); // the parchment, blank
  put(g, box(0.16, 0.12, mapBoard.w + 0.3), col.primary, { x: mapBoard.x - 0.04, y: mapBoard.y + mapBoard.h / 2 + 0.14, z: mapBoard.z }); // its little roof
  mapBoard.x = +(mapBoard.x + 0.012).toFixed(3);

  // ---- lamps at the landward corners and by the gangway ----
  for (const [x, z, ry] of [[-e, 0.45, Math.PI * 0.75], [e, 0.45, -Math.PI * 0.75], [gap[1] + 1.1, d - 0.08, Math.PI]]) {
    const lamp = lampPost({ h: 3.1, color: C.iron });
    stand(g, lamp, x, 0, z, ry);
    flamesOf(lamp, lamps);
    post(x, z, 3);
  }

  const board = { x: GANGWAY_X, z: d - 1.3, facing: 0 };
  const fare = { x: GANGWAY_X - 2.4, z: d - 0.9, facing: Math.PI, width: 2.0 };
  return { group: g, stage: { w, d }, rails, board, mapBoard, blimpAt, mast, fare, lamps };
}

// ======================================================================================================
// THE BRIDGES
// ======================================================================================================

// A pier's width at z: full at the summit, thinning to a little over half by the far end of what is seen.
const thin = (cx, z) => 1 - 0.45 * Math.min(1, Math.max(0, (z - cx.len) / RUN_ON));

// an arched panel between two piers: a wall from the deck's underside down to the springing, the arch cut from it
// (an extruded shape), `thick` across x, in the y-z plane, from z0 to z1
function archPanel(g, z0, z1, yTop, ySpring, thick, colour, { segs = 6 } = {}) {
  const r = (z1 - z0) / 2;
  const s = new THREE.Shape();
  s.moveTo(z0, yTop);
  s.lineTo(z1, yTop);
  s.lineTo(z1, ySpring);
  s.absarc(z0 + r, ySpring, r, 0, Math.PI, false);
  s.lineTo(z0, yTop);
  const geo = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: segs });
  geo.rotateY(-HALF); // the shape's x onto z; its extrusion across x
  geo.translate(thick / 2, 0, 0);
  return put(g, geo, colour);
}
// a tapering pier: a hull from its head (w across x, d along z) down to DEEP, a little wider at the foot
function pier(g, z, yHead, w, d, colour, { flare = 1.35 } = {}) {
  const pts = [];
  for (const [y, k] of [[yHead, 1], [DEEP, flare]]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) pts.push([(sx * w * k) / 2, y, z + (sz * d * k) / 2]);
  return put(g, hull(pts), colour);
}
// lamp posts along both edges, every ~9 paces, alternating sides; and two more, plainer, beyond the gate
// (a square post and a bracket, its lantern hung over the deck: half a lamp post's triangles, and there are six)
function bridgeLamps(cx, { color = C.iron, post = C.iron, h = 3.0, onWall = 0 } = {}) {
  const { g, w, len } = cx;
  let side = -1;
  for (let z = 4.5; z < len - 3; z += 9) {
    const x = side * (w / 2 + 0.02);
    put(g, box(0.12, h, 0.12), post, { x, y: onWall + h / 2, z });
    put(g, box(0.16, 0.08, 0.16), color, { x, y: onWall + h + 0.04, z, shadow: false });
    beam(g, [x, onWall + h - 0.05, z], [x - side * 0.55, onWall + h - 0.05, z], 0.05, color, { shadow: false });
    beam(g, [x, onWall + h - 0.45, z], [x - side * 0.3, onWall + h - 0.07, z], 0.035, color, { shadow: false });
    const lamp = lantern({ h: onWall + h - 0.07, hung: true, color, size: 0.95 });
    stand(g, lamp, x - side * 0.5, 0, z);
    flamesOf(lamp, cx.lamps);
    side = -side;
  }
}

// The sky gate, at z = len: two piers or posts outside the rails, the opening over the deck, two lanterns on its
// landward face, a pennant of the college on each pier, and its banner hung from the crown.
function skyGate(cx, kind) {
  const { g, w, len, col } = cx;
  const open = w + 0.5; // the opening's width
  const gate = new THREE.Group();
  gate.position.z = len;
  let topY;
  let pierX;
  let pierTop;
  if (kind === 'stone' || kind === 'marble') {
    const colour = kind === 'marble' ? C.marble : C.stone;
    const arch = archway({ w: open, h: 5.2, d: 1.0, pier: 0.9, style: 'round', color: colour, rng: cx.rng });
    gate.add(arch);
    topY = arch.userData.h;
    pierX = open / 2 + 0.45;
    pierTop = topY;
    if (kind === 'marble') {
      // an entablature and a pediment over the arch, gilt at the peak
      put(gate, box(open + 2.4, 0.5, 1.2), C.marble, { y: topY + 0.25 });
      put(gate, box(open + 2.6, 0.12, 1.3), C.marbleShade, { y: topY + 0.56 });
      const ped = hull([[-(open / 2 + 1.25), topY + 0.62, -0.55], [open / 2 + 1.25, topY + 0.62, -0.55], [0, topY + 1.7, -0.55], [-(open / 2 + 1.25), topY + 0.62, 0.55], [open / 2 + 1.25, topY + 0.62, 0.55], [0, topY + 1.7, 0.55]]);
      put(gate, ped, C.marble);
      put(gate, new THREE.OctahedronGeometry(0.22, 0), C.gold, { y: topY + 1.9 });
      topY += 1.9;
      pierTop = topY - 1.3;
    }
  } else if (kind === 'iron') {
    // a riveted portal: two box columns and a pointed arch of plate, a crest at the top
    pierX = open / 2 + 0.3;
    for (const s of [-1, 1]) {
      put(gate, box(0.5, 5.4, 0.6), C.iron, { x: s * pierX, y: 2.7 });
      for (const y of [0.6, 2.2, 3.8, 5.2]) put(gate, box(0.56, 0.08, 0.66), C.ironLight, { x: s * pierX, y, shadow: false }); // the rivet bands
    }
    const crown = 5.4 + open * 0.55;
    for (const s of [-1, 1]) {
      beam(gate, [s * pierX, 5.3, 0], [0, crown, 0], 0.34, C.iron, { d: 0.5 });
      beam(gate, [s * (pierX - 0.25), 5.1, 0], [0, crown - 0.5, 0], 0.12, C.ironLight, { d: 0.4, shadow: false });
    }
    put(gate, box(open + 1.2, 0.3, 0.5), C.iron, { y: 5.35 });
    put(gate, new THREE.OctahedronGeometry(0.3, 0), C.brass, { y: crown + 0.3 });
    topY = crown + 0.5;
    pierTop = 5.4;
  } else {
    // timber and rope: a gatehouse frame — two great posts, two tie beams, a little gabled roof of shingles
    pierX = open / 2 + 0.25;
    const tall = kind === 'rope' ? 6.2 : 5.4;
    for (const s of [-1, 1]) {
      put(gate, box(0.42, tall, 0.42), C.timber, { x: s * pierX, y: tall / 2 });
      beam(gate, [s * pierX, tall - 1.5, 0], [s * (pierX - 1.0), tall - 0.45, 0], 0.16, C.oakDark, { shadow: false }); // the braces
      put(gate, box(0.6, 0.4, 0.6), C.stoneDark, { x: s * pierX, y: 0.2 });
    }
    put(gate, box(open + 1.4, 0.32, 0.4), C.oakDark, { y: tall - 0.25 });
    put(gate, box(open + 0.6, 0.22, 0.32), C.oakDark, { y: tall - 1.15 });
    put(gate, box(1.2, 0.5, 0.06), col.accent, { y: tall - 0.7, z: -0.22, shadow: false }); // a board between the beams
    for (const s of [-1, 1]) put(gate, box(open + 2.0, 0.08, 1.15), s > 0 ? col.primary : tone(col.primary, 0.82), { y: tall + 0.3, z: s * 0.45, rx: s * 0.6 });
    topY = tall + 0.7;
    pierTop = tall + 0.1;
  }
  // the college's pennant on each pier
  for (const s of [-1, 1]) {
    const flag = flagPole({ h: 2.4, w: 1.8, pattern: 'pennant', colors: col, color: C.iron, stone: kind === 'marble' ? C.marble : C.stoneDark, rng: cx.rng });
    flag.scale.setScalar(0.8);
    stand(gate, flag, s * pierX, pierTop, 0, s > 0 ? Math.PI : 0);
  }
  // its banner, hung from the crown on the landward face, high over his head
  const by = Math.min(topY - 1.2, 5.6);
  put(gate, box(0.9, 1.5, 0.04), col.primary, { y: by - 0.75, z: -0.58, shadow: false });
  put(gate, box(1.0, 0.1, 0.06), C.brass, { y: by, z: -0.58, shadow: false });
  put(gate, cyl(0.26, 0.26, 0.05, 10), col.accent, { y: by - 0.7, z: -0.62, rx: HALF, shadow: false });
  for (const s of [-1, 1]) put(gate, box(0.06, 1.5, 0.05), col.accent, { x: s * 0.42, y: by - 0.75, z: -0.6, shadow: false });
  // two lanterns on the piers' landward faces
  for (const s of [-1, 1]) {
    const lamp = wallLamp({ at: 3.0, color: kind === 'marble' ? C.gold : C.iron });
    lamp.position.set(s * (pierX - 0.05), 0, -0.52);
    lamp.rotation.y = Math.PI + s * 0.35;
    gate.add(lamp);
    lamp.updateMatrix();
    for (const f of lamp.userData.glows) {
      const v = new THREE.Vector3(f.x, f.y, f.z).applyMatrix4(lamp.matrix);
      cx.lamps.push({ x: +v.x.toFixed(3), y: +v.y.toFixed(3), z: +(v.z + len).toFixed(3) });
    }
  }
  g.add(gate);
}

const STYLES = {
  // grey-gold stone on arches, tall piers going down into the cloud
  stone(cx) {
    const { g, w, len, run, rng } = cx;
    const span = 14;
    const stone = () => tone(C.stone, 0.94 + rng() * 0.1);
    for (let z0 = 0; z0 < run; z0 += span) {
      const z1 = Math.min(run, z0 + span);
      const k = thin(cx, (z0 + z1) / 2);
      put(g, box(w + 0.7, 0.7, z1 - z0), stone(), { y: -0.35, z: (z0 + z1) / 2 }); // the deck's slab
      put(g, box(w + 0.9, 0.16, z1 - z0), tone(C.stone, 1.08), { y: -0.62, z: (z0 + z1) / 2, shadow: false }); // the string course
      for (const s of [-1, 1]) {
        put(g, box(0.32, 0.92, z1 - z0), stone(), { x: s * (w / 2 + 0.16), y: 0.46, z: (z0 + z1) / 2 }); // the parapets
        put(g, box(0.42, 0.1, z1 - z0), tone(C.stone, 1.1), { x: s * (w / 2 + 0.16), y: 0.97, z: (z0 + z1) / 2, shadow: false });
      }
      archPanel(g, z0 + 1.1 * k, z1 - 1.1 * k, -0.7, -0.7 - span * 0.38, (w + 0.5) * (0.8 + 0.2 * k), stone(), { segs: z0 > cx.len ? 4 : 6 });
      if (z1 < run) pier(g, z1, -0.7, (w + 0.6) * k, 2.2 * k, tone(C.stone, 0.92));
    }
    bridgeLamps(cx, { h: 2.6, onWall: 1.02 });
  },

  // an iron deck truss on lattice towers, the rails iron railings
  iron(cx) {
    const { g, w, len, run } = cx;
    const depth = 2.4;
    const bay = 3.5;
    put(g, box(w + 0.4, 0.22, run), tone(C.ironLight, 0.9), { y: -0.11, z: run / 2 }); // the deck plate
    for (const s of [-1, 1]) {
      const x = s * (w / 2 + 0.05);
      put(g, box(0.3, 0.3, run), C.iron, { x, y: -0.38, z: run / 2 }); // top chord
      put(g, box(0.3, 0.3, run), C.iron, { x, y: -depth, z: run / 2 }); // bottom chord
      let up = true;
      for (let z = 0; z < run - 0.1; z += z < len ? bay : bay * 2) {
        const step = z < len ? bay : bay * 2;
        beam(g, [x, up ? -depth : -0.4, z], [x, up ? -0.4 : -depth, z + step], 0.2, C.iron, { d: 0.14 });
        if (z < len) put(g, box(0.36, 0.36, 0.36), C.ironLight, { x, y: up ? -depth : -0.4, z, shadow: false }); // gusset plates
        up = !up;
      }
      // the railing: posts and two bars on the walked part; one bar beyond
      for (let z = 0; z <= len + 2; z += 2.2) put(g, box(0.06, 1.08, 0.06), C.iron, { x: s * (w / 2), y: 0.54, z });
      put(g, box(0.07, 0.07, len + 2), C.iron, { x: s * (w / 2), y: 1.08, z: (len + 2) / 2 });
      put(g, box(0.04, 0.04, len + 2), C.iron, { x: s * (w / 2), y: 0.55, z: (len + 2) / 2, shadow: false });
      put(g, box(0.07, 0.07, run - len - 2), C.iron, { x: s * (w / 2), y: 1.08, z: (run + len + 2) / 2 });
    }
    // lattice towers every 35, thinning
    for (let z = 35; z < run; z += 35) {
      const k = thin(cx, z);
      const half = ((w + 0.6) / 2) * k;
      const legAt = (sx, sz, y) => [sx * (half + (-y / -DEEP) * 2.4 * k), y, z + sz * (1.0 * k + (-y / -DEEP) * 1.6 * k)];
      const top = -depth;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) beam(g, legAt(sx, sz, top), legAt(sx, sz, DEEP), 0.32 * k, C.iron);
      for (let t = 0; t < 2; t++) {
        const y0 = top - t * 12;
        const y1 = top - (t + 1) * 12;
        for (const sz of [-1, 1]) {
          beam(g, legAt(-1, sz, y0), legAt(1, sz, y1), 0.12 * k, C.ironLight, { shadow: false });
          beam(g, legAt(1, sz, y0), legAt(-1, sz, y1), 0.12 * k, C.ironLight, { shadow: false });
        }
        beam(g, legAt(-1, -1, y1), legAt(1, -1, y1), 0.14 * k, C.iron, { shadow: false });
        beam(g, legAt(-1, 1, y1), legAt(1, 1, y1), 0.14 * k, C.iron, { shadow: false });
      }
    }
    bridgeLamps(cx, { h: 3.0, color: C.iron });
  },

  // a timber trestle: bents of raked legs and braces, a plank deck, post-and-rail sides
  timber(cx) {
    const { g, w, len, run, rng } = cx;
    for (let z0 = 0; z0 < run; z0 += 6) {
      const z1 = Math.min(run, z0 + 6);
      put(g, box(w + 0.3, 0.14, z1 - z0 - 0.04), tone(C.deal, 0.88 + rng() * 0.18), { y: -0.07, z: (z0 + z1) / 2 }); // plank deck, a run at a time
    }
    for (const s of [-1, 1]) put(g, box(0.3, 0.45, run), C.timber, { x: s * (w / 2 - 0.1), y: -0.36, z: run / 2 }); // stringers
    for (const s of [-1, 1]) {
      for (let z = 0; z <= len + 2; z += 1.8) put(g, box(0.13, 1.1, 0.13), C.timber, { x: s * (w / 2 + 0.05), y: 0.55, z });
      put(g, box(0.1, 0.12, len + 2), C.oak, { x: s * (w / 2 + 0.05), y: 1.06, z: (len + 2) / 2 });
      put(g, box(0.07, 0.09, len + 2), C.oak, { x: s * (w / 2 + 0.05), y: 0.56, z: (len + 2) / 2, shadow: false });
      put(g, box(0.1, 0.12, run - len - 2), C.oak, { x: s * (w / 2 + 0.05), y: 1.06, z: (run + len + 2) / 2 });
    }
    // the bents
    for (let z = 6; z < run; z += z < len ? 6 : 12) {
      const k = thin(cx, z);
      const head = -0.58;
      const at = (s, y) => [s * (w / 2 - 0.1 + (head - y) * 0.13 * k), y, z];
      put(g, box(w + 0.6, 0.3, 0.32), C.timber, { y: head - 0.1, z }); // the cap
      for (const s of [-1, 1]) beam(g, at(s, head), at(s, DEEP), 0.32 * k, C.timber);
      for (let t = 0; t < (z < len ? 2 : 1); t++) {
        const y0 = head - t * 6;
        const y1 = head - (t + 1) * 6;
        beam(g, at(-1, y0), at(1, y1), 0.16 * k, C.oakDark, { shadow: false });
        beam(g, at(1, y0), at(-1, y1), 0.16 * k, C.oakDark, { shadow: false });
        beam(g, at(-1, y1), at(1, y1), 0.18 * k, C.oakDark, { shadow: false });
      }
    }
    bridgeLamps(cx, { h: 2.9, color: C.iron, post: C.timber });
  },

  // a plank bridge slung from towers: the deck level on two stringer ropes, the main ropes sagging from tower to
  // tower down to the handrail's height at mid-span, hangers between
  rope(cx) {
    const { g, w, len, run, rng } = cx;
    for (const s of [-1, 1]) put(g, box(0.12, 0.12, run), C.rope, { x: s * (w / 2 - 0.15), y: -0.18, z: run / 2 }); // stringers
    for (let z = 0.25; z < run; z += z < len + 2 ? 0.7 : 2.6) {
      const step = z < len + 2 ? 0.6 : 2.5;
      put(g, box(w - 0.05 + rng() * 0.1, 0.1, step), tone(C.weathered, 0.86 + rng() * 0.22), { y: -0.05, z: z + step / 2 - 0.25 });
    }
    // towers: at the landward end, the gate is the next (skyGate draws it), then two more beyond on rock spires
    const towers = [0, len, len + 70, run];
    const tall = (z) => (z === len ? 6.0 : 4.6 * thin(cx, z));
    for (const z of [0, len + 70, run]) {
      const k = thin(cx, z);
      const h = tall(z);
      for (const s of [-1, 1]) {
        put(g, box(0.36 * k, h, 0.36 * k), C.timber, { x: s * (w / 2 + 0.25), y: h / 2, z });
        put(g, cyl(0.16, 0.16, 0.2, 5), C.iron, { x: s * (w / 2 + 0.25), y: h + 0.1, z });
      }
      put(g, box(w + 0.9, 0.26, 0.3), C.oakDark, { y: h - 0.2, z });
      if (z > 0) {
        // a spire of rock to stand on, out of the cloud
        const pts = [];
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * TAU + rng();
          for (const [y, r] of [[-0.3, 2.4 * k], [-6, 3.2 * k], [DEEP, 6.5 * k]]) pts.push([Math.cos(a) * r * (0.8 + rng() * 0.4), y, z + Math.sin(a) * r * (0.8 + rng() * 0.4)]);
        }
        put(g, hull(pts), tone(C.rock, 0.9 + rng() * 0.15));
      } else {
        for (const s of [-1, 1]) put(g, box(0.7, 0.5, 0.7), C.stoneDark, { x: s * (w / 2 + 0.25), y: 0.25, z });
      }
    }
    // the main ropes and their hangers; the walked spans' ropes are the handrails at their lowest
    for (let i = 0; i < towers.length - 1; i++) {
      const z0 = towers[i];
      const z1 = towers[i + 1];
      const y0 = tall(z0) - 0.15;
      const y1 = tall(z1) - 0.15;
      const low = 1.0;
      const n = z1 - z0 > 60 ? 12 : 10;
      for (const s of [-1, 1]) {
        const x = s * (w / 2 + 0.25);
        const pts = [];
        for (let j = 0; j <= n; j++) {
          const t = j / n;
          const straight = y0 + (y1 - y0) * t;
          const sagAt = Math.min(y0, y1) - low;
          pts.push([x, straight - sagAt * 4 * t * (1 - t) * (1 + 0.15 * (y1 - y0) * (t - 0.5) / Math.max(1, Math.abs(y1 - y0))), z0 + (z1 - z0) * t]);
        }
        for (let j = 0; j < n; j++) beam(g, pts[j], pts[j + 1], 0.07, C.rope, { seg: 4, shadow: false });
        for (let j = 1; j < n; j++) beam(g, pts[j], [s * (w / 2 - 0.1), -0.12, pts[j][2]], 0.03, C.rope, { shadow: false });
      }
    }
    bridgeLamps(cx, { h: 2.9, color: C.iron, post: C.timber });
  },

  // white marble, classical: arches between square piers, a balustrade, gilt lamps
  marble(cx) {
    const { g, w, len, run } = cx;
    const span = 11;
    for (let z0 = 0; z0 < run; z0 += span) {
      const z1 = Math.min(run, z0 + span);
      const k = thin(cx, (z0 + z1) / 2);
      put(g, box(w + 0.8, 0.8, z1 - z0), C.marble, { y: -0.4, z: (z0 + z1) / 2 });
      put(g, box(w + 1.0, 0.18, z1 - z0), C.gold, { y: -0.12, z: (z0 + z1) / 2, shadow: false }); // a gilt band under the cornice
      put(g, box(w + 1.1, 0.14, z1 - z0), C.marbleShade, { y: 0.0, z: (z0 + z1) / 2, shadow: false });
      archPanel(g, z0 + 0.9 * k, z1 - 0.9 * k, -0.8, -0.8 - span * 0.5, (w + 0.6) * (0.85 + 0.15 * k), C.marbleShade, { segs: z0 > cx.len ? 4 : 6 });
      if (z1 < run) {
        pier(g, z1, -0.8, (w + 0.8) * k, 1.8 * k, C.marble, { flare: 1.15 });
        put(g, box((w + 1.3) * k, 0.4, 2.2 * k), C.marbleShade, { y: -1.0, z: z1 }); // its capital
      }
    }
    // the balustrade: a plinth, balusters, a rail; a plain parapet beyond the gate
    for (const s of [-1, 1]) {
      const x = s * (w / 2 + 0.12);
      put(g, box(0.34, 0.18, len + 2), C.marbleShade, { x, y: 0.09, z: (len + 2) / 2 });
      put(g, box(0.36, 0.12, len + 2), C.marble, { x, y: 1.0, z: (len + 2) / 2 });
      for (let z = 0.35; z < len + 2; z += 0.7) {
        if (Math.abs(((z + 3.5) % 7) - 3.5) < 0.36) continue; // a pedestal stands there
        put(g, cyl(0.07, 0.1, 0.76, 4, true), C.marble, { x, y: 0.56, z, shadow: false });
      }
      for (let z = 0; z <= len + 2; z += 7) put(g, box(0.42, 1.12, 0.42), C.marble, { x, y: 0.56, z }); // pedestals
      put(g, box(0.36, 1.0, run - len - 2), C.marble, { x, y: 0.5, z: (run + len + 2) / 2 });
    }
    bridgeLamps(cx, { h: 3.0, color: C.gold, post: C.marble });
  },
};

export function buildBridge({ colors = null, style = 'stone', length = 56, width = 3.4, rng = null } = {}) {
  const kind = STYLES[style] ? style : 'stone';
  const g = new THREE.Group();
  g.name = `bridge:${kind}`;
  const cx = { g, w: width, len: length, run: length + RUN_ON, col: cloth(colors), rng: rng ?? makeRng(seedOf(kind) ^ 0x5eed), lamps: [] };
  STYLES[kind](cx);
  skyGate(cx, kind);
  const half = width / 2;
  const rails = [-half, half].map((x) => ({ x0: x, z0: 0, x1: x, z1: length + 2 }));
  return { group: g, deck: { w: width, len: length }, rails, gate: { z: length }, lamps: cx.lamps, style: kind, run: cx.run };
}
