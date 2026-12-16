import * as THREE from 'three';
import { mesh, hull, tone, makeRng, bakeDeep } from '../meshUtils.js';
import { wall, lantern } from '../campus/stone.js';
import { createBoard } from '../../school/board.js';
import { signpost, createSign } from '../campus/signs.js';

// The generic teaching hall of a peak: a row of classrooms entered from an
// arcade along its front, and — when the catalogue gives it an upstairs — a
// gallery over the arcade reached by an outside stair at one end. Every hall
// on the nine new peaks is raised from this one function, from data:
//
//   raiseHall(P, hall, { x, z, face, y }, style) → H
//     hall    { id, name, subject, rooms: [{ id, name, floor, lab, labNote, stations, teacher, large }] }
//             (kit.js reads it from the catalogue; a bench may pass a fixture)
//     x, z    the middle of the hall's FRONT edge, where its steps meet the pad
//     face    'n' | 's' | 'e' | 'w': the way its front looks (its rooms lie behind)
//     style   { roof, arcade, windows, stair, large, shell, sign, palette }   — see STYLES below
//   H = { id, name, rooms: { [roomId]: R }, classrooms, door, bounds, sign, group, furnishing, plan, update, bake }
//
// It is BUILT IN A FRAME OF ITS OWN and turned onto the pad by quarter turns:
// in that frame the front looks along +z, x runs along the row of rooms, the
// origin is the middle of the front edge at the pad's height. Whatever is
// drawn is hung on a Group turned that way; whatever is walked on or into
// (floors.js slabs and ramps, colliders, the camera's rooms) is square to x
// and z whichever way it faces, so it is carried into the world by `frame`.
//
// A CLASSROOM, in its own frame — the ROOM FRAME every lab is furnished in:
//   u   along the room from the BOARD wall (0) to the far wall (W: 9, or 13 for a large room)
//   v   from the FRONT wall (0), the arcade's side, to the back wall with the windows (D: 10)
//   both measured between the walls' centre lines: a wall's face is 0.25 inside them.
//   The board hangs on the u = 0 wall; six desks in three rows face it (u 2.6–6.3);
//   the professor stands beside it toward the back; the door is in the front wall near
//   the far end; the far third (u from 6.6) is left open: THE LAB.
//
//   R.at(u, v) → { x, z }         a place in the room, in the world
//   R.y                           its floor
//   R.facing(dir)                 a world facing: 'board' | 'far' | 'back' | 'front', or toward { u, v }
//   R.add(obj, u, v, y, turn)     stand a mesh or Group in the room (it joins the hall's furnishing)
//   R.put(prop, u, v, opts)       the same for a props.js prop, with its collider
//   R.solid(u, v, r | { hu, hv }, h)   something he cannot walk through there
//   R.station(i)                  { u, v, x, z, y, facing, label, table, clear() }: where a lesson sends him
//   R.person(role, u, v, facingTo, opts)   an assistant, a student … (kit.js P.person)
//   R.box                         the room's inside, in the world: { minX, maxX, minZ, maxZ, minY, maxY }

export const HALL = {
  roomW: 9, // a classroom, wall centre to wall centre
  roomWLarge: 13,
  roomD: 10,
  t: 0.5, // every wall's thickness
  floor: 0.3, // the ground floor above the pad
  ceil: 4.0, // a storey's ceiling above its pad (the floor above is 0.3 over it)
  upper: 4.3, // the upper floor above the pad
  steps: 0.6, // the two steps along the front
  arcade: 4.0, // the front zone's depth with an arcade: steps, piers and the walk behind them
  balcony: 2.4, // …and of a two-storey hall with none: the steps and the gallery's overhang
  stairRun: 8.6, // the outside stair's length (it rises 4.3)
  landing: 1.6, // clear ground kept at the stair's foot
  furnishSeen: 30, // the furnishing is drawn within this many paces of the hall
};

// what a hall may wear: its roof, the front it shows, its windows
export const STYLES = {
  roof: ['flat', 'gable', 'hip', 'dome', 'pagoda', 'onion', 'sawtooth', 'glass', 'thatch'],
  arcade: ['arch', 'column', 'post', 'none'],
  windows: ['arch', 'square', 'round'],
  stair: ['right', 'left'], // which end the outside stair climbs from, seen from the front (its +x or −x)
};

const T = HALL.t;
const BOARD_SEEN = 9; // a room's board is drawn within this of the room
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// ---------- the frame: a quarter turn and a place ----------

const TURNS = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 };

export function makeFrame(X, Z, face = 's') {
  if (!(face in TURNS)) throw new Error(`peak hall: face must be 'n', 's', 'e' or 'w' (got ${face})`);
  const turn = TURNS[face];
  const c = Math.round(Math.cos(turn));
  const s = Math.round(Math.sin(turn));
  const pt = (lx, lz) => ({ x: X + lx * c + lz * s, z: Z - lx * s + lz * c });
  const rect = (x0, x1, z0, z1) => {
    const a = pt(x0, z0);
    const b = pt(x1, z1);
    return { minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x), minZ: Math.min(a.z, b.z), maxZ: Math.max(a.z, b.z) };
  };
  // a slope along one of the frame's own axes: yA at its low-coordinate end there, yB at the high
  const ramp = (x0, x1, z0, z1, axis, yA, yB) => {
    const alongX = (axis === 'x') === (s === 0);
    const sign = axis === 'x' ? (s === 0 ? c : -s) : s === 0 ? c : s; // does the frame's axis run forwards in the world?
    return { ...rect(x0, x1, z0, z1), axis: alongX ? 'x' : 'z', y0: sign > 0 ? yA : yB, y1: sign > 0 ? yB : yA };
  };
  return { turn, pt, rect, ramp, facing: (f) => f + turn };
}

// ---------- the plan: every measure of a hall, in its own frame ----------

export function planHall(hall, style = {}) {
  if (!hall?.rooms?.length) throw new Error(`peak hall "${hall?.id}": a hall needs at least one room`);
  const large = (r) => r.large === true || style.large === true || (Array.isArray(style.large) && style.large.includes(r.id));
  const widthOf = (r) => (large(r) ? HALL.roomWLarge : HALL.roomW);
  const byFloor = [0, 1].map((f) => hall.rooms.filter((r) => (r.floor ?? 0) === f));
  if (hall.rooms.some((r) => (r.floor ?? 0) > 1)) throw new Error(`peak hall "${hall.id}": a hall has a ground floor and one upstairs, no more`);
  if (byFloor.some((list) => list.length > 4)) throw new Error(`peak hall "${hall.id}": at most four rooms on a floor`);
  const len = byFloor.map((list) => list.reduce((sum, r) => sum + widthOf(r), 0));
  const L = Math.max(len[0], len[1], HALL.roomW);
  const storeys = byFloor[1].length ? 2 : 1;
  const arcade = style.arcade ?? 'arch';
  const G = arcade !== 'none' ? HALL.arcade : storeys === 2 ? HALL.balcony : HALL.steps;
  const sx = style.stair === 'left' ? -1 : 1;
  const zFront = -G - T / 2; // the front wall's centre line
  const zBack = zFront - HALL.roomD;
  // each floor's rooms are laid from the stair's end, in the catalogue's order from left to right
  const rooms = [];
  byFloor.forEach((list, f) => {
    let a = sx > 0 ? L / 2 - len[f] : -L / 2;
    for (const def of list) {
      rooms.push({ def, floor: f, a0: a, a1: a + widthOf(def), w: widthOf(def) });
      a += widthOf(def);
    }
  });
  const upper = storeys === 2 ? (sx > 0 ? [L / 2 - len[1], L / 2] : [-L / 2, -L / 2 + len[1]]) : null;
  const gz1 = arcade !== 'none' ? -HALL.steps : storeys === 2 ? 0 : -HALL.steps; // the gallery's (or the arcade roof's) front edge
  const stair = storeys === 2
    ? { sx, top: sx * (L / 2 + T / 2), foot: sx * (L / 2 + T / 2 + HALL.stairRun), z0: -G + 0.4, z1: gz1 - 0.5 }
    : null;
  const x0 = -L / 2 - T / 2 - (stair && sx < 0 ? HALL.stairRun + HALL.landing : 0);
  const x1 = L / 2 + T / 2 + (stair && sx > 0 ? HALL.stairRun + HALL.landing : 0);
  const top = storeys === 2 ? HALL.upper + HALL.ceil - HALL.floor : HALL.ceil; // the eaves, above the pad
  const crown = upper ?? [-L / 2, L / 2]; // what the main roof covers
  return {
    L, storeys, arcade, G, sx, zFront, zBack, gz1, rooms, upper, stair, x0, x1, z0: zBack - T / 2, z1: 0, top,
    roofRect: { x0: crown[0] - T / 2 - 0.45, x1: crown[1] + T / 2 + 0.45, z0: zBack - T / 2 - 0.45, z1: gz1 + 0.45, y: top },
  };
}

// a hall's size before it is built: how wide (along its front) and deep, so a peak can plan its plots
export function hallSize(hall, style = {}) {
  const p = planHall(hall, style);
  return { w: p.x1 - p.x0, d: p.z1 - p.z0, left: -p.x0, right: p.x1, storeys: p.storeys, height: p.top };
}

// ---------- roofs: each sits on the walls' tops over `r` and says how high it stands ----------

const ROOFS = {
  // a flat roof behind battlements
  flat(g, r, pal, rng) {
    slabOn(g, r, pal.roofDark, 0.3);
    crenels(g, r, pal, rng);
    return 1.3;
  },
  // two slopes to a ridge along the row, the gables in the walls' own stone
  gable(g, r, pal, rng, pitch = 0.62) {
    const zm = (r.z0 + r.z1) / 2;
    const h = ((r.z1 - r.z0) / 2) * pitch;
    const xa = r.x0 + 0.5;
    const xb = r.x1 - 0.5;
    g.add(mesh(hull([[xa, r.y, r.z0], [xb, r.y, r.z0], [xa, r.y, r.z1], [xb, r.y, r.z1], [xa, r.y + h, zm], [xb, r.y + h, zm]]), pal.roof));
    for (const [x, d] of [[xa, -1], [xb, 1]]) {
      g.add(mesh(hull([[x, r.y, r.z0 + 0.5], [x, r.y, r.z1 - 0.5], [x, r.y + h - 0.3, zm], [x + d * 0.08, r.y, r.z0 + 0.5], [x + d * 0.08, r.y, r.z1 - 0.5], [x + d * 0.08, r.y + h - 0.3, zm]]), tone(pal.wall, 0.97 + rng() * 0.05)));
    }
    g.add(mesh(box(xb - xa + 0.3, 0.2, 0.34), pal.roofDark, { x: (xa + xb) / 2, y: r.y + h + 0.04, z: zm })); // the ridge
    for (const z of [r.z0, r.z1]) g.add(mesh(box(xb - xa + 0.1, 0.16, 0.2), pal.roofDark, { x: (xa + xb) / 2, y: r.y + 0.05, z })); // the eaves
    return h + 0.2;
  },
  // four slopes
  hip(g, r, pal, rng, pitch = 0.6) {
    const zm = (r.z0 + r.z1) / 2;
    const half = (r.z1 - r.z0) / 2;
    const h = half * pitch;
    const inset = Math.min(half, (r.x1 - r.x0) / 2 - 0.2);
    g.add(mesh(hull([[r.x0, r.y, r.z0], [r.x1, r.y, r.z0], [r.x0, r.y, r.z1], [r.x1, r.y, r.z1], [r.x0 + inset, r.y + h, zm], [r.x1 - inset, r.y + h, zm]]), pal.roof));
    g.add(mesh(box(Math.max(0.3, r.x1 - r.x0 - 2 * inset + 0.3), 0.2, 0.34), pal.roofDark, { x: (r.x0 + r.x1) / 2, y: r.y + h + 0.04, z: zm }));
    eavesBand(g, r, pal.roofDark);
    return h + 0.2;
  },
  // a flat roof with a drum and a dome on it, and a lantern on that
  dome(g, r, pal) {
    slabOn(g, r, pal.wallDark, 0.3);
    parapet(g, r, pal);
    const cx = (r.x0 + r.x1) / 2;
    const cz = (r.z0 + r.z1) / 2;
    const R = Math.min(r.x1 - r.x0, r.z1 - r.z0) * 0.3;
    g.add(mesh(new THREE.CylinderGeometry(R, R * 1.04, 1.5, 14), pal.wallLight, { x: cx, y: r.y + 1.05, z: cz }));
    for (let i = 0; i < 14; i += 2) {
      const a = (i / 14) * Math.PI * 2;
      g.add(mesh(box(R * 0.2, 0.8, 0.1), pal.deep, { x: cx + Math.sin(a) * R * 1.01, y: r.y + 1.1, z: cz + Math.cos(a) * R * 1.01, ry: a, shadow: false }));
    }
    g.add(mesh(new THREE.SphereGeometry(R * 1.06, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), pal.roof, { x: cx, y: r.y + 1.8, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(R * 0.16, R * 0.2, 0.8, 8), pal.wallLight, { x: cx, y: r.y + 1.8 + R * 1.06 + 0.3, z: cz }));
    g.add(mesh(new THREE.ConeGeometry(R * 0.22, 0.9, 8), pal.roof, { x: cx, y: r.y + 1.8 + R * 1.06 + 1.15, z: cz }));
    g.add(mesh(new THREE.SphereGeometry(0.16, 6, 4), pal.metal, { x: cx, y: r.y + 1.8 + R * 1.06 + 1.7, z: cz }));
    return 2.0 + R * 1.06 + 1.8;
  },
  // two tiers of hipped roof with deep eaves and turned-up corners
  pagoda(g, r, pal) {
    const tier = (q, h, flare) => {
      const zm = (q.z0 + q.z1) / 2;
      const half = (q.z1 - q.z0) / 2;
      const inset = Math.min(half, (q.x1 - q.x0) / 2 - 0.2) * 0.86;
      g.add(mesh(hull([[q.x0, q.y, q.z0], [q.x1, q.y, q.z0], [q.x0, q.y, q.z1], [q.x1, q.y, q.z1], [q.x0 + inset, q.y + h, zm - half * 0.14], [q.x1 - inset, q.y + h, zm - half * 0.14], [q.x0 + inset, q.y + h, zm + half * 0.14], [q.x1 - inset, q.y + h, zm + half * 0.14]]), pal.roof));
      g.add(mesh(box(q.x1 - q.x0 + 0.1, 0.14, q.z1 - q.z0 + 0.1), pal.roofDark, { x: (q.x0 + q.x1) / 2, y: q.y - 0.02, z: zm }));
      // the corners, turned up
      for (const [x, dx] of [[q.x0, -1], [q.x1, 1]]) {
        for (const [z, dz] of [[q.z0, -1], [q.z1, 1]]) {
          g.add(mesh(hull([[x, q.y, z], [x - dx * 1.4, q.y, z], [x, q.y, z - dz * 1.4], [x + dx * flare, q.y + flare * 0.9, z + dz * flare], [x - dx * 1.4, q.y + 0.25, z - dz * 1.4]]), pal.roofDark));
        }
      }
    };
    const low = { x0: r.x0 - 0.8, x1: r.x1 + 0.8, z0: r.z0 - 0.8, z1: r.z1 + 0.8, y: r.y };
    const lowH = (r.z1 - r.z0) * 0.16;
    tier(low, lowH, 0.9);
    const inX = Math.min(3.4, (r.x1 - r.x0) * 0.2);
    const inZ = Math.min(3.4, (r.z1 - r.z0) * 0.22);
    const attic = { x0: r.x0 + inX, x1: r.x1 - inX, z0: r.z0 + inZ, z1: r.z1 - inZ };
    g.add(mesh(box(attic.x1 - attic.x0, 1.6, attic.z1 - attic.z0), pal.wall, { x: (attic.x0 + attic.x1) / 2, y: r.y + lowH + 0.5, z: (attic.z0 + attic.z1) / 2 }));
    const up = { x0: attic.x0 - 1.1, x1: attic.x1 + 1.1, z0: attic.z0 - 1.1, z1: attic.z1 + 1.1, y: r.y + lowH + 1.3 };
    const upH = (up.z1 - up.z0) * 0.24;
    tier(up, upH, 0.7);
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.4, 6), pal.metal, { x: (r.x0 + r.x1) / 2, y: up.y + upH + 0.7, z: (r.z0 + r.z1) / 2 }));
    return lowH + 1.3 + upH + 1.4;
  },
  // a flat roof with onion domes: a great one in the middle, a small one toward each end
  onion(g, r, pal) {
    slabOn(g, r, pal.wallDark, 0.3);
    parapet(g, r, pal);
    const PROFILE = [[0.02, 0], [0.62, 0.04], [0.98, 0.42], [1.0, 0.82], [0.82, 1.28], [0.48, 1.7], [0.2, 2.06], [0.06, 2.45], [0.0, 2.8]];
    const onionAt = (x, z, R) => {
      g.add(mesh(new THREE.CylinderGeometry(R * 0.66, R * 0.7, R * 0.9, 10), pal.wallLight, { x, y: r.y + 0.3 + R * 0.45, z }));
      const lathe = new THREE.LatheGeometry(PROFILE.map(([a, b]) => new THREE.Vector2(a * R, b * R)), 10);
      g.add(mesh(lathe, pal.roof, { x, y: r.y + 0.3 + R * 0.9, z }));
      g.add(mesh(new THREE.CylinderGeometry(0.03, 0.05, R * 0.8, 5), pal.metal, { x, y: r.y + 0.3 + R * 3.7 + R * 0.4, z }));
      g.add(mesh(new THREE.SphereGeometry(R * 0.12, 6, 4), pal.metal, { x, y: r.y + 0.3 + R * 3.7 + R * 0.1, z }));
    };
    const cz = (r.z0 + r.z1) / 2;
    const span = r.x1 - r.x0;
    const R = Math.min(span, r.z1 - r.z0) * 0.2;
    onionAt((r.x0 + r.x1) / 2, cz, R);
    if (span > 16) for (const k of [0.16, 0.84]) onionAt(r.x0 + span * k, cz, R * 0.55);
    return 0.3 + R * 4.6;
  },
  // a workshop's saw-teeth: each a slope of sheet metal behind an upright face of glass
  sawtooth(g, r, pal) {
    slabOn(g, r, pal.roofDark, 0.2);
    const n = Math.max(2, Math.round((r.x1 - r.x0) / 4.6));
    const w = (r.x1 - r.x0) / n;
    const h = 2.3;
    const y = r.y + 0.2;
    for (let i = 0; i < n; i++) {
      const a = r.x0 + w * i;
      const b = a + w;
      g.add(mesh(hull([[a, y, r.z0], [a, y + h, r.z0], [b, y, r.z0], [a, y, r.z1], [a, y + h, r.z1], [b, y, r.z1]]), i % 2 ? pal.roof : tone(pal.roof, 0.93)));
      g.add(mesh(box(0.06, h - 0.55, r.z1 - r.z0 - 1.0), pal.glass, { x: a - 0.02, y: y + h / 2 + 0.05, z: (r.z0 + r.z1) / 2, shadow: false }));
      const bars = Math.max(2, Math.round((r.z1 - r.z0) / 2.4));
      for (let k = 0; k <= bars; k++) g.add(mesh(box(0.1, h - 0.4, 0.1), tone(pal.metal, 0.6), { x: a - 0.03, y: y + h / 2, z: r.z0 + 0.5 + ((r.z1 - r.z0 - 1.0) * k) / bars, shadow: false }));
    }
    return h + 0.3;
  },
  // a glasshouse roof: panes between ribs of metal
  glass(g, r, pal) {
    const zm = (r.z0 + r.z1) / 2;
    const half = (r.z1 - r.z0) / 2;
    const h = half * 0.55;
    const xa = r.x0 + 0.4;
    const xb = r.x1 - 0.4;
    g.add(mesh(hull([[xa, r.y, r.z0], [xb, r.y, r.z0], [xa, r.y, r.z1], [xb, r.y, r.z1], [xa, r.y + h, zm], [xb, r.y + h, zm]]), pal.glass));
    const rib = tone(pal.metal, 0.7);
    const slope = Math.hypot(half, h);
    const tilt = Math.atan2(h, half);
    const n = Math.max(2, Math.round((xb - xa) / 1.8));
    for (let i = 0; i <= n; i++) {
      const x = xa + ((xb - xa) * i) / n;
      g.add(mesh(box(0.12, 0.12, slope), rib, { x, y: r.y + h / 2 + 0.04, z: zm - half / 2, rx: -tilt, shadow: false }));
      g.add(mesh(box(0.12, 0.12, slope), rib, { x, y: r.y + h / 2 + 0.04, z: zm + half / 2, rx: tilt, shadow: false }));
    }
    g.add(mesh(box(xb - xa + 0.2, 0.18, 0.18), rib, { x: (xa + xb) / 2, y: r.y + h + 0.06, z: zm }));
    for (const z of [r.z0, r.z1]) g.add(mesh(box(xb - xa + 0.2, 0.2, 0.2), rib, { x: (xa + xb) / 2, y: r.y + 0.08, z }));
    return h + 0.2;
  },
  // steep straw, hipped, its eaves ragged and its ridge bound in a roll
  thatch(g, r, pal, rng) {
    const zm = (r.z0 + r.z1) / 2;
    const half = (r.z1 - r.z0) / 2;
    const h = Math.min(6.2, half * 0.9);
    const inset = Math.min(half * 0.8, (r.x1 - r.x0) / 2 - 0.3);
    const q = { x0: r.x0 - 0.25, x1: r.x1 + 0.25, z0: r.z0 - 0.25, z1: r.z1 + 0.25 };
    g.add(mesh(hull([[q.x0, r.y - 0.15, q.z0], [q.x1, r.y - 0.15, q.z0], [q.x0, r.y - 0.15, q.z1], [q.x1, r.y - 0.15, q.z1], [q.x0 + inset, r.y + h, zm], [q.x1 - inset, r.y + h, zm]]), pal.roof));
    const ridge = Math.max(0.6, q.x1 - q.x0 - 2 * inset);
    g.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, ridge + 0.5, 6), pal.roofDark, { x: (q.x0 + q.x1) / 2, y: r.y + h, z: zm, rz: Math.PI / 2 }));
    // the eaves: tufts of unequal length
    for (const [z, d] of [[q.z0, -1], [q.z1, 1]]) {
      for (let x = q.x0; x < q.x1; x += 1.1) g.add(mesh(box(1.12, 0.22 + rng() * 0.2, 0.3), tone(pal.roof, 0.82 + rng() * 0.2), { x: x + 0.55, y: r.y - 0.2, z: z + d * 0.05, shadow: false }));
    }
    for (const x of [q.x0, q.x1]) {
      for (let z = q.z0; z < q.z1; z += 1.1) g.add(mesh(box(0.3, 0.22 + rng() * 0.2, 1.12), tone(pal.roof, 0.82 + rng() * 0.2), { x, y: r.y - 0.2, z: z + 0.55, shadow: false }));
    }
    return h + 0.4;
  },
};

function slabOn(g, r, color, h) {
  g.add(mesh(box(r.x1 - r.x0, h, r.z1 - r.z0), color, { x: (r.x0 + r.x1) / 2, y: r.y + h / 2, z: (r.z0 + r.z1) / 2 }));
}
function eavesBand(g, r, color) {
  for (const z of [r.z0, r.z1]) g.add(mesh(box(r.x1 - r.x0 + 0.1, 0.16, 0.2), color, { x: (r.x0 + r.x1) / 2, y: r.y + 0.05, z }));
  for (const x of [r.x0, r.x1]) g.add(mesh(box(0.2, 0.16, r.z1 - r.z0 + 0.1), color, { x, y: r.y + 0.05, z: (r.z0 + r.z1) / 2 }));
}
// a plain low wall round a flat roof
function parapet(g, r, pal) {
  for (const z of [r.z0 + 0.2, r.z1 - 0.2]) g.add(mesh(box(r.x1 - r.x0, 0.7, 0.4), pal.wall, { x: (r.x0 + r.x1) / 2, y: r.y + 0.65, z }));
  for (const x of [r.x0 + 0.2, r.x1 - 0.2]) g.add(mesh(box(0.4, 0.7, r.z1 - r.z0 - 0.8), pal.wall, { x, y: r.y + 0.65, z: (r.z0 + r.z1) / 2 }));
  for (const z of [r.z0 + 0.2, r.z1 - 0.2]) g.add(mesh(box(r.x1 - r.x0 + 0.1, 0.12, 0.52), pal.wallLight, { x: (r.x0 + r.x1) / 2, y: r.y + 1.06, z }));
  for (const x of [r.x0 + 0.2, r.x1 - 0.2]) g.add(mesh(box(0.52, 0.12, r.z1 - r.z0 - 0.7), pal.wallLight, { x, y: r.y + 1.06, z: (r.z0 + r.z1) / 2 }));
}
// battlements round a flat roof: a low wall, a coping, merlons
function crenels(g, r, pal, rng) {
  parapet(g, r, pal);
  const along = (from, to, put) => {
    const n = Math.max(1, Math.round((to - from) / 1.7));
    for (let i = 0; i < n; i++) put(from + ((to - from) * (i + 0.5)) / n);
  };
  for (const z of [r.z0 + 0.2, r.z1 - 0.2]) along(r.x0, r.x1, (x) => g.add(mesh(box(0.85, 0.42, 0.4), tone(pal.wall, 0.95 + rng() * 0.08), { x, y: r.y + 1.33, z })));
  for (const x of [r.x0 + 0.2, r.x1 - 0.2]) along(r.z0 + 0.6, r.z1 - 0.6, (z) => g.add(mesh(box(0.4, 0.42, 0.85), tone(pal.wall, 0.95 + rng() * 0.08), { x, y: r.y + 1.33, z })));
}

// A desk with its chair and its slate, facing +x in the hall's frame (toward the
// board). Lighter than stone.js's (a peak may hold two hundred of them), and
// the same to sit at: it returns the seat as that one does.
function deskAt(g, x, z, y, pal, rng) {
  const top = y + 0.55;
  const wood = tone(pal.wood, 0.94 + rng() * 0.12);
  g.add(mesh(box(0.62, 0.07, 1.15), wood, { x, y: top, z }));
  for (const dz of [-0.5, 0.5]) g.add(mesh(box(0.5, 0.52, 0.06), tone(wood, 0.85), { x, y: y + 0.27, z: z + dz, shadow: false }));
  g.add(mesh(box(0.4, 0.04, 0.58), 0x2c3833, { x: x - 0.02, y: top + 0.06, z, rz: 0.18, shadow: false })); // the slate
  const cx = x - 0.62;
  g.add(mesh(box(0.42, 0.06, 0.46), tone(wood, 0.92), { x: cx, y: y + 0.26, z }));
  g.add(mesh(box(0.38, 0.23, 0.05), tone(wood, 0.8), { x: cx, y: y + 0.115, z: z - 0.19, shadow: false }));
  g.add(mesh(box(0.38, 0.23, 0.05), tone(wood, 0.8), { x: cx, y: y + 0.115, z: z + 0.19, shadow: false }));
  g.add(mesh(box(0.05, 0.5, 0.42), tone(wood, 0.92), { x: cx - 0.2, y: y + 0.52, z }));
  return { lx: cx + 0.02, lz: z };
}

// ---------- the exhibits: what a room shows along its back wall ----------

// where a room's exhibits stand: between the back wall's windows first (tall pieces), then under them (low)
export function exhibitSlots(W) {
  const n = W > 10 ? 5 : 3; // the back wall's windows (storeyWalls)
  const ok = (u) => u >= 2.2 && u <= W - 1.4; // clear of the professor's corner and the far station's table
  const gaps = [];
  for (let k = 1; k < n; k++) if (ok((W * k) / n)) gaps.push((W * k) / n);
  const under = [];
  for (let k = 0; k < n; k++) if (ok((W * (k + 0.5)) / n)) under.push((W * (k + 0.5)) / n);
  return [...gaps.map((u, i) => ({ u, kind: i % 2 ? 'board' : 'case' })), ...under.map((u) => ({ u, kind: 'plinth' }))];
}

// the plain pieces an exhibit is shown on, built about the origin with their front toward +z (into the room)
function buildExhibit(g, kind, pal, rng, lab) {
  const wood = tone(pal.wood, 0.95 + rng() * 0.1);
  const bright = [pal.cloth.primary, pal.cloth.accent, pal.metal, tone(pal.glass, 0.8)];
  if (kind === 'case') {
    // a glass case on a cabinet: three things inside on little stands
    g.add(mesh(box(1.0, 0.82, 0.66), wood, { y: 0.41 }));
    g.add(mesh(box(1.04, 0.06, 0.7), pal.woodDark, { y: 0.85 }));
    g.add(mesh(box(0.96, 0.66, 0.6), tone(pal.glass, 1.12), { y: 1.21, shadow: false }));
    g.add(mesh(box(1.04, 0.06, 0.7), pal.metal, { y: 1.57, shadow: false }));
    for (const [x, c] of [[-0.3, 0], [0, 1], [0.3, 2]]) {
      g.add(mesh(box(0.16, 0.12, 0.16), pal.woodDark, { x, y: 0.94, z: 0.02, shadow: false }));
      g.add(mesh(new THREE.IcosahedronGeometry(0.09, 0), bright[(c + Math.floor(rng() * 4)) % 4], { x, y: 1.09, z: 0.02, shadow: false }));
    }
  } else if (kind === 'board') {
    // a framed board on two feet: a picture and lines of writing
    for (const x of [-0.5, 0.5]) {
      g.add(mesh(box(0.08, 1.85, 0.08), pal.woodDark, { x, y: 0.92 }));
      g.add(mesh(box(0.1, 0.06, 0.5), pal.woodDark, { x, y: 0.03 }));
    }
    g.add(mesh(box(1.06, 1.06, 0.06), pal.woodDark, { y: 1.3 }));
    g.add(mesh(box(0.94, 0.94, 0.02), 0xeadfc2, { y: 1.3, z: 0.035, shadow: false }));
    g.add(mesh(box(0.5, 0.36, 0.01), tone(pal.cloth.primary, 1.05), { x: -0.16, y: 1.52, z: 0.05, shadow: false }));
    g.add(mesh(box(0.22, 0.22, 0.01), pal.cloth.accent, { x: 0.28, y: 1.56, z: 0.05, shadow: false }));
    for (let k = 0; k < 4; k++) g.add(mesh(box(0.72 - (k % 2) * 0.18, 0.03, 0.01), 0x5a4a3a, { x: -0.04 - (k % 2) * 0.09, y: 1.22 - k * 0.1, z: 0.05, shadow: false }));
  } else {
    // a low plinth of the hall's stone with a model on it
    g.add(mesh(box(0.66, 0.08, 0.6), pal.wallDark, { y: 0.04 }));
    g.add(mesh(box(0.54, 0.84, 0.5), pal.wallLight, { y: 0.48 }));
    g.add(mesh(box(0.64, 0.07, 0.58), pal.wallDark, { y: 0.93 }));
    const model = /chem|bio|lab|crystal|cleanroom|ai/.test(lab ?? '') ? new THREE.OctahedronGeometry(0.2, 0) : new THREE.DodecahedronGeometry(0.18, 0);
    g.add(mesh(model, rng() < 0.5 ? pal.metal : tone(pal.glass, 0.85), { y: 1.16, ry: rng() * 3, shadow: false }));
  }
}

// what an assistant's hands are at, by the kind of room (folk/chores.js names)
const CHORES = {
  chem: 'stir', kitchen: 'stir', food: 'stir', pharmacy: 'pour', apothecary: 'pour', bio: 'tend', anatomy: 'tend',
  workshop: 'tinker', circuits: 'tinker', logic: 'tinker', servers: 'tinker', network: 'tinker', robotics: 'tinker', engine: 'tinker',
  data: 'tally', counting: 'tally', ledger: 'tally', office: 'tally', registry: 'tally',
  court: null, theater: null, stage: null, studio: 'tend', drafting: 'tend', site: 'hammer', farm: 'sweep', barn: 'sweep',
};
export function choreFor(lab, stationIndex) {
  if (lab && lab in CHORES) return CHORES[lab];
  return stationIndex === 0 ? 'setdown' : 'tend';
}

// ====================================================================

export function raiseHall(P, hall, placement, style = {}) {
  const pal = { ...P.palette, ...(style.palette ?? {}) };
  const plan = planHall(hall, style);
  const { L, storeys, arcade, G, sx, zFront, zBack, gz1 } = plan;
  for (const key of ['roof', 'arcade', 'windows']) {
    if (style[key] !== undefined && style[key] !== null && !STYLES[key].includes(style[key])) throw new Error(`peak hall "${hall.id}": no ${key} style "${style[key]}" (there are: ${STYLES[key].join(', ')})`);
  }
  const roofStyle = style.shell ? null : style.roof ?? 'flat';
  const windows = style.windows ?? 'arch';
  const X = placement.x;
  const Z = placement.z;
  const face = placement.face ?? 's';
  const F = makeFrame(X, Z, face);
  const Y = placement.y ?? P.land.heightAt(F.pt(0, -1).x, F.pt(0, -1).z);
  const rng = makeRng(hashString(hall.id) ^ 0x9e3779b9);
  const F0 = HALL.floor;
  const C0 = HALL.ceil;
  const F1 = HALL.upper;
  const C1 = plan.top;
  const S = HALL.steps;
  const xl = -L / 2 - T / 2; // the block's outer faces
  const xr = L / 2 + T / 2;
  const zb = zBack - T / 2;

  const root = new THREE.Group();
  root.name = `hall:${hall.id}`;
  root.position.set(X, Y, Z);
  root.rotation.y = F.turn;
  const shell = new THREE.Group();
  const furn = new THREE.Group();
  furn.name = `hall:${hall.id}:furnishing`;
  root.add(shell, furn);
  const live = new THREE.Group(); // the boards: in the world's own frame (classroom.js reads a board's place as it stands)
  live.name = `hall:${hall.id}:boards`;

  // ---------- into the world: what is walked on and into ----------
  const solidBox = (x0, x1, z0, z1, y0, y1) => {
    const c = { ...F.rect(x0, x1, z0, z1), y0: Y + y0, y1: Y + y1 };
    P.colliders.push(c);
    return c;
  };
  const solidPost = (lx, lz, r, y0, y1) => {
    const c = { ...F.pt(lx, lz), r, y0: Y + y0, y1: Y + y1 };
    P.colliders.push(c);
    return c;
  };
  const sightBox = (x0, x1, z0, z1, y0, y1) => P.boxes.push({ ...F.rect(x0, x1, z0, z1), minY: Y + y0, maxY: Y + y1 });
  const raise = (opts) => {
    for (const b of wall(shell, { t: T, color: pal.wall, dress: pal.wallLight, rng, ...opts })) {
      solidBox(b.minX, b.maxX, b.minZ, b.maxZ, b.minY, b.maxY);
      sightBox(b.minX, b.maxX, b.minZ, b.maxZ, b.minY, b.maxY);
    }
    // a window is shut to a man (not to the eye): a leap's feet clear its sill, and upstairs that is a fall
    const t = opts.t ?? T;
    for (const o of opts.openings ?? []) {
      if (!o.pane) continue; // a doorway, an arcade's arch
      if (opts.axis === 'x') solidBox(o.a0, o.a1, opts.at - t / 2, opts.at + t / 2, opts.y0, opts.y1);
      else solidBox(opts.at - t / 2, opts.at + t / 2, o.a0, o.a1, opts.y0, opts.y1);
    }
  };
  const slab = (x0, x1, z0, z1, y) => P.floors.slab({ ...F.rect(x0, x1, z0, z1), y: Y + y });
  const band = (axis, at, from, to, y, h, t, color) => shell.add(axis === 'x' ? mesh(box(to - from, h, t), color, { x: (from + to) / 2, y, z: at }) : mesh(box(t, h, to - from), color, { x: at, y, z: (from + to) / 2 }));

  // ---------- the floors ----------
  slab(xl, xr, zb, -S, F0);
  P.floors.ramp({ ...F.ramp(xl, xr, -S, 0, 'z', Y + F0, Y), steps: 2 }); // the two steps along the front
  shell.add(mesh(box(xr - xl, F0, -S - zb), tone(pal.pavingDark, 0.96), { x: 0, y: F0 / 2, z: (zb - S) / 2 }));
  shell.add(mesh(box(xr - xl + 0.1, F0 / 2, S), pal.wallLight, { x: 0, y: F0 / 4, z: -S / 2, shadow: false }));
  shell.add(mesh(box(xr - xl + 0.06, F0 / 2, S / 2), tone(pal.wallLight, 0.95), { x: 0, y: F0 * 0.75, z: -S * 0.75, shadow: false }));
  const up = plan.upper;
  if (up) {
    const ux0 = up[0] - T / 2;
    const ux1 = up[1] + T / 2;
    slab(ux0, ux1, zb, gz1, F1);
    shell.add(mesh(box(ux1 - ux0, F1 - C0, gz1 - zb), tone(pal.wallDark, 0.92), { x: (ux0 + ux1) / 2, y: (C0 + F1) / 2, z: (zb + gz1) / 2 }));
    band('x', gz1, ux0, ux1, (C0 + F1) / 2, F1 - C0 + 0.08, 0.16, pal.wallLight); // the gallery's edge beam
    // the low wing, where the ground floor runs on past the upper: its own flat roof
    const wing = sx > 0 ? [xl, ux0] : [ux1, xr];
    if (wing[1] - wing[0] > 0.6 && !style.shell) {
      const r = { x0: wing[0] - 0.3, x1: wing[1], z0: zb - 0.3, z1: gz1 + 0.3, y: C0 };
      slabOn(shell, r, pal.roofDark, 0.3);
      parapet(shell, r, pal);
      sightBox(r.x0, r.x1, r.z0, r.z1, C0, C0 + 1.2);
    }
  }

  // ---------- the walls, a storey at a time ----------
  const winAt = (lx, fy) => (windows === 'square'
    ? { a0: lx - 0.65, a1: lx + 0.65, b0: fy + 1.0, b1: fy + 2.85, pane: true }
    : { a0: lx - 0.65, a1: lx + 0.65, b0: fy + 1.0, b1: fy + 3.05, arch: true, ring: false, pane: true });
  const doorAt = (lx, fy) => ({ a0: lx - 0.65, a1: lx + 0.65, b0: fy, b1: fy + 2.55, arch: windows !== 'square' });
  // a round window is not cut: a dark eye outside, a pale one within, ringed in dressed stone
  const roundEye = (axis, at, a, y, outward) => {
    for (const [side, color] of [[outward, pal.deep], [-outward, tone(pal.glass, 1.08)]]) {
      const disc = new THREE.CylinderGeometry(0.62, 0.62, 0.05, 12);
      const ring = new THREE.TorusGeometry(0.68, 0.08, 4, 12);
      const off = side * (T / 2 + 0.02);
      if (axis === 'x') {
        shell.add(mesh(disc, color, { x: a, y, z: at + off, rx: Math.PI / 2, shadow: false }));
        if (side === outward) shell.add(mesh(ring, pal.wallLight, { x: a, y, z: at + off, shadow: false }));
      } else {
        shell.add(mesh(disc, color, { x: at + off, y, z: a, rz: Math.PI / 2, shadow: false }));
        if (side === outward) shell.add(mesh(ring, pal.wallLight, { x: at + off, y, z: a, ry: Math.PI / 2, shadow: false }));
      }
    }
  };
  const sill = (axis, at, a, y, outward) => band(axis, at + outward * (T / 2 + 0.05), a - 0.8, a + 0.8, y - 0.06, 0.12, 0.2, pal.wallLight);

  const doors = []; // { lx, fy, room }
  function storeyWalls(f, [e0, e1], y0, y1) {
    const fy = f ? F1 : F0;
    const here = plan.rooms.filter((r) => r.floor === f);
    const back = [];
    const front = [];
    for (const r of here) {
      // the back wall's windows, and one in the front beside the door
      const n = r.w > 10 ? 5 : 3;
      for (let k = 0; k < n; k++) {
        const lx = r.a0 + (r.w * (k + 0.5)) / n;
        if (windows === 'round') roundEye('x', zBack, lx, fy + 2.15, -1);
        else {
          back.push(winAt(lx, fy));
          sill('x', zBack, lx, fy + 1.0, -1);
        }
      }
      const doorX = r.a0 + 1.9; // near the far end from the board (the board is on the room's +x wall)
      front.push(doorAt(doorX, fy));
      doors.push({ lx: doorX, fy, room: r });
      for (const lx of r.w > 10 ? [r.a0 + 4.6, r.a0 + 7.9] : [r.a0 + 4.6]) {
        if (windows === 'round') roundEye('x', zFront, lx, fy + 2.15, 1);
        else front.push(winAt(lx, fy));
      }
    }
    raise({ axis: 'x', at: zBack, from: e0 - T / 2, to: e1 + T / 2, y0, y1, openings: back });
    raise({ axis: 'x', at: zFront, from: e0 - T / 2, to: e1 + T / 2, y0, y1, openings: front });
    // the ends: the far end's has windows (the stair's end carries the last room's board, or the stair itself)
    for (const [at, outward] of [[e0, -1], [e1, 1]]) {
      const room = here.find((r) => Math.abs((outward < 0 ? r.a0 : r.a1) - at) < 1e-6);
      const lit = room && outward < 0 && windows !== 'round'; // a room's −x wall is its far wall: windows may go there
      const open = lit ? [zBack + 3.3, zBack + 6.7].map((lz) => winAt(lz, fy)) : [];
      if (lit) for (const o of open) sill('z', at, (o.a0 + o.a1) / 2, fy + 1.0, outward);
      // at the stair's end the ground storey's wall runs on to the front, shutting the arcade's end under the stair's head
      const toFront = f === 0 && plan.stair && Math.sign(at) === sx ? gz1 : zFront + T / 2;
      raise({ axis: 'z', at, from: zb, to: toFront, y0, y1, openings: open });
    }
    // the walls between the rooms (each carries the board of the room on its −x side)
    const cuts = new Set();
    for (const r of here) for (const a of [r.a0, r.a1]) if (a > e0 + 1e-6 && a < e1 - 1e-6) cuts.add(a.toFixed(4));
    for (const a of cuts) raise({ axis: 'z', at: Number(a), from: zBack + T / 2, to: zFront - T / 2, y0, y1 });
    // dressed courses: a plinth at the ground, a string course at each floor
    for (const [axis, at, from, to] of [['x', zb, e0 - T / 2, e1 + T / 2], ['z', e0 - T / 2, zb, zFront + T / 2], ['z', e1 + T / 2, zb, zFront + T / 2]]) {
      if (f === 0) band(axis, at, from - 0.06, to + 0.06, 0.2, 0.4, 0.14, pal.wallDark);
      band(axis, at, from - 0.04, to + 0.04, y1 - 0.11, 0.22, 0.12, pal.wallLight);
    }
  }
  storeyWalls(0, [-L / 2, L / 2], 0, C0);
  if (up) storeyWalls(1, up, F1, C1);

  // every door's leaf stands open, folded back inside the room
  for (const d of doors) {
    const lz = zFront - T / 2 - 0.62;
    const leaf = mesh(box(0.07, 2.0, 1.2), tone(pal.wood, 0.96), { x: d.lx - 0.68, y: d.fy + 1.0, z: lz });
    shell.add(leaf);
    shell.add(mesh(box(0.09, 0.1, 1.22), pal.woodDark, { x: d.lx - 0.68, y: d.fy + 0.5, z: lz, shadow: false }));
    shell.add(mesh(box(0.09, 0.1, 1.22), pal.woodDark, { x: d.lx - 0.68, y: d.fy + 1.5, z: lz, shadow: false }));
    solidBox(d.lx - 0.74, d.lx - 0.62, lz - 0.6, lz + 0.6, d.fy - 0.1, d.fy + 2.0);
  }

  // ---------- the front: the arcade below, the gallery above ----------
  // the bays: one to about every four and a half paces of the front
  const bays = (e0, e1, wide = 4.5) => {
    const n = Math.max(1, Math.round((e1 - e0) / wide));
    return Array.from({ length: n + 1 }, (_, k) => e0 + ((e1 - e0) * k) / n);
  };
  const frontLine = -S - 0.3; // where the piers stand
  if (arcade === 'arch') {
    const marks = bays(xl, xr);
    const openings = [];
    for (let k = 0; k < marks.length - 1; k++) openings.push({ a0: marks[k] + 0.42, a1: marks[k + 1] - 0.42, b0: 0, b1: C0 - 0.55, arch: true });
    raise({ axis: 'x', at: frontLine, from: xl, to: xr, y0: 0, y1: C0, t: 0.6, openings });
    band('x', frontLine + 0.33, xl - 0.05, xr + 0.05, C0 - 0.11, 0.22, 0.1, pal.wallLight);
    // the arcade's ends: an arch through each (but not at the stair's end: the wall there is shut under the stair's head)
    for (const side of [-1, 1]) {
      if (plan.stair && side === sx) continue;
      raise({ axis: 'z', at: side * (L / 2 + T / 2 - 0.3), from: -G, to: frontLine + 0.3, y0: 0, y1: C0, t: 0.6, openings: [{ a0: -G + 0.5, a1: frontLine - 0.3, b0: 0, b1: C0 - 0.75, arch: true }] });
    }
  } else if (arcade === 'column' || arcade === 'post') {
    const post = arcade === 'post';
    for (const lx of bays(xl + 0.4, xr - 0.4, post ? 3.6 : 4.5)) {
      if (post) {
        shell.add(mesh(box(0.26, C0 - 0.3, 0.26), tone(pal.woodDark, 0.95 + rng() * 0.1), { x: lx, y: (C0 - 0.3) / 2, z: frontLine }));
        for (const d of [-1, 1]) shell.add(mesh(box(0.12, 1.1, 0.12), pal.wood, { x: lx + d * 0.36, y: C0 - 0.75, z: frontLine, rz: d * 0.7, shadow: false }));
        solidPost(lx, frontLine, 0.2, -0.2, C0);
      } else {
        shell.add(mesh(new THREE.CylinderGeometry(0.27, 0.31, C0 - 0.95, 10), pal.wallLight, { x: lx, y: 0.3 + (C0 - 0.95) / 2, z: frontLine }));
        shell.add(mesh(box(0.8, 0.3, 0.8), pal.wallDark, { x: lx, y: 0.15, z: frontLine }));
        shell.add(mesh(box(0.76, 0.2, 0.76), pal.wallLight, { x: lx, y: C0 - 0.65, z: frontLine }));
        solidPost(lx, frontLine, 0.36, -0.2, C0);
      }
    }
    // the beam they carry
    shell.add(mesh(box(xr - xl, 0.55, post ? 0.3 : 0.62), post ? pal.woodDark : pal.wall, { x: 0, y: C0 - 0.275, z: frontLine }));
    if (!post) band('x', frontLine + 0.33, xl - 0.05, xr + 0.05, C0 - 0.08, 0.16, 0.1, pal.wallLight);
  }
  // the arcade's roof where no gallery covers it (a one-storey hall's is its main roof)
  if (up && arcade === 'none') {
    // the balcony's brackets
    for (const lx of bays(up[0], up[1], 3.2)) shell.add(mesh(box(0.2, 0.7, 1.6), pal.woodDark, { x: lx, y: C0 - 0.35, z: zFront + T / 2 + 0.8, rx: 0.3, shadow: false }));
  }

  // the gallery's rail, its posts and the beam under the eaves
  const railAt = (axis, at, from, to, y) => {
    if (to - from < 0.3) return;
    band(axis, at, from, to, y + 0.06, 0.12, 0.3, pal.wallDark);
    band(axis, at, from, to, y + 0.97, 0.14, 0.32, pal.wallLight);
    const n = Math.max(1, Math.round((to - from) / 0.6));
    for (let i = 0; i < n; i++) {
      const a = from + ((to - from) * (i + 0.5)) / n;
      shell.add(mesh(box(0.11, 0.8, 0.11), tone(pal.wallLight, 0.95 + rng() * 0.06), { x: axis === 'x' ? a : at, y: y + 0.5, z: axis === 'x' ? at : a, shadow: false }));
    }
    // (its collider stands well above the rail: a leap's feet rise 0.83, and a collider is passed over within 0.3 of its top)
    if (axis === 'x') solidBox(from, to, at - 0.15, at + 0.15, y - 0.3, y + 1.7);
    else solidBox(at - 0.15, at + 0.15, from, to, y - 0.3, y + 1.7);
  };
  if (up) {
    const ux0 = up[0] - T / 2;
    const ux1 = up[1] + T / 2;
    const edge = gz1 - 0.17;
    railAt('x', edge, ux0, ux1, F1);
    // its far end (the stair is at the other)
    const farX = sx > 0 ? ux0 + 0.15 : ux1 - 0.15;
    railAt('z', farX, -G, edge, F1);
    // beside the stair's head, the rest of that end
    const nearX = sx > 0 ? ux1 - 0.15 : ux0 + 0.15;
    railAt('z', nearX, -G, plan.stair.z0 - 0.02, F1);
    railAt('z', nearX, plan.stair.z1 + 0.02, edge, F1);
    // slim posts up to the eaves, and the beam they carry
    for (const lx of bays(ux0 + 0.3, ux1 - 0.3, arcade === 'post' ? 3.6 : 4.5)) {
      if (arcade === 'post' || arcade === 'none') shell.add(mesh(box(0.18, C1 - F1, 0.18), pal.woodDark, { x: lx, y: (F1 + C1) / 2, z: edge }));
      else shell.add(mesh(new THREE.CylinderGeometry(0.15, 0.18, C1 - F1 - 0.3, 8), pal.wallLight, { x: lx, y: (F1 + C1 - 0.3) / 2, z: edge }));
      solidPost(lx, edge, 0.22, F1 - 0.2, C1);
    }
    shell.add(mesh(box(ux1 - ux0, 0.3, 0.3), arcade === 'post' || arcade === 'none' ? pal.woodDark : pal.wall, { x: (ux0 + ux1) / 2, y: C1 - 0.15, z: edge }));
  }

  // ---------- the outside stair to the gallery ----------
  if (plan.stair) {
    const st = plan.stair;
    const a0 = Math.min(st.top, st.foot);
    const a1 = Math.max(st.top, st.foot);
    // up toward the hall: at the frame's low-x end it is high if the stair is on the right, low if on the left
    const n = 20;
    P.floors.ramp({ ...F.ramp(a0, a1, st.z0, st.z1, 'x', sx > 0 ? Y + F1 : Y, sx > 0 ? Y : Y + F1), steps: n });
    const run = HALL.stairRun / n;
    for (let i = 0; i < n; i++) {
      const topY = (F1 * (i + 1)) / n;
      const lx = st.foot - sx * run * (i + 0.5);
      shell.add(mesh(box(run + 0.01, topY, st.z1 - st.z0), tone(pal.wallLight, 0.94 + (i % 2) * 0.05), { x: lx, y: topY / 2, z: (st.z0 + st.z1) / 2 }));
      if (i % 2 === 0) {
        // its cheeks: stepped walls either side, a pace of them at a time
        const top2 = (F1 * (i + 2)) / n;
        for (const z of [st.z0 - 0.15, st.z1 + 0.15]) {
          shell.add(mesh(box(run * 2 + 0.02, top2 + 0.85, 0.3), tone(pal.wall, 0.95 + rng() * 0.07), { x: st.foot - sx * run * (i + 1), y: (top2 + 0.85) / 2, z }));
          shell.add(mesh(box(run * 2 + 0.06, 0.1, 0.4), pal.wallLight, { x: st.foot - sx * run * (i + 1), y: top2 + 0.9, z, shadow: false }));
        }
      }
    }
    solidBox(a0, a1, st.z0 - 0.3, st.z0, -0.3, F1 + 1.7);
    solidBox(a0, a1, st.z1, st.z1 + 0.3, -0.3, F1 + 1.7);
    sightBox(a0 + (sx > 0 ? 0 : 3), a1 - (sx > 0 ? 3 : 0), st.z0 - 0.3, st.z1 + 0.3, 0, 2.4);
    // newels at its foot
    for (const z of [st.z0 - 0.15, st.z1 + 0.15]) {
      shell.add(mesh(box(0.44, 1.25, 0.44), pal.wallLight, { x: st.foot + sx * 0.1, y: 0.62, z }));
      shell.add(mesh(new THREE.SphereGeometry(0.2, 6, 4), pal.metal, { x: st.foot + sx * 0.1, y: 1.42, z }));
      solidPost(st.foot + sx * 0.1, z, 0.26, -0.2, 1.5);
    }
  }

  // ---------- the roof ----------
  // From the ridge, keep the same roof silhouettes over simplified timber
  // elevations. Hide the deep window frames, stairs and individual shingles.
  const distant = style.timber && roofStyle ? new THREE.Group() : null;
  let roofHeight = 0;
  if (roofStyle) {
    const firstRoofPiece = shell.children.length;
    roofHeight = ROOFS[roofStyle](shell, plan.roofRect, pal, rng);
    if (distant) {
      for (const piece of shell.children.slice(firstRoofPiece)) distant.add(piece.clone());
      for (const { floor, a0, a1 } of plan.rooms) {
        const x = (a0 + a1) / 2, w = a1 - a0 + T;
        const base = floor ? F1 : 0, top = floor ? C1 : C0;
        distant.add(mesh(box(w, top - base, -G - zb), pal.wall, { x, y: (base + top) / 2, z: (zb - G) / 2 }));
        distant.add(mesh(box(w, .35, gz1 - zb), pal.woodDark, { x, y: top - .17, z: (zb + gz1) / 2 }));
        for (const dx of [-.36, 0, .36]) {
          distant.add(mesh(box(.36, top - base, .36), pal.woodDark, { x: x + dx * w, y: (base + top) / 2, z: gz1 }));
        }
        for (const dx of [-.24, .24]) {
          distant.add(mesh(box(w * .22, 1.5, .08), pal.wallLight, { x: x + dx * w, y: base + 1.9, z: -G }));
        }
      }
      distant.traverse(o => { o.castShadow = false; });
      bakeDeep(distant);
      distant.visible = false;
      root.add(distant);
    }
    const r = plan.roofRect;
    sightBox(r.x0, r.x1, r.z0, r.z1, r.y, r.y + roofHeight);
  }

  // ---------- the classrooms ----------
  const rooms = {};
  const classrooms = {};
  const boards = []; // { ensure, get }: made the first time the hall is seen from near
  const ROOM_DIRS = { board: Math.PI / 2, far: -Math.PI / 2, back: Math.PI, front: 0 }; // in the hall's frame
  for (const r of plan.rooms) {
    const def = r.def;
    const fy = r.floor ? F1 : F0;
    const W = r.w;
    const D = HALL.roomD;
    const lxOf = (u) => r.a1 - u;
    const lzOf = (v) => zFront - v;
    const at = (u, v) => F.pt(lxOf(u), lzOf(v));
    const y = Y + fy;
    const localFacing = (dir, from) => {
      if (typeof dir === 'number') return dir;
      if (typeof dir === 'string') {
        if (!(dir in ROOM_DIRS)) throw new Error(`peak hall: a room's directions are 'board', 'far', 'back' and 'front' (got ${dir})`);
        return ROOM_DIRS[dir];
      }
      // toward a place in the room
      return Math.atan2(lxOf(dir.u) - lxOf(from.u), lzOf(dir.v) - lzOf(from.v));
    };
    const solids = [];
    const R = {
      id: def.id, name: def.name ?? def.id, hall: hall.id, floor: r.floor, W, D, y,
      lab: def.lab ?? null, labNote: def.labNote ?? null,
      at,
      facing: (dir, from = { u: W / 2, v: D / 2 }) => F.facing(localFacing(dir, from)),
      // stand something in the room: it is drawn with the hall's furnishing (and not at all from far off)
      add(obj, u, v, dy = 0, turn = 'front') {
        obj.position.set(lxOf(u), fy + dy, lzOf(v));
        obj.rotation.y = localFacing(turn, { u, v });
        furn.add(obj);
        return obj;
      },
      // …a prop from props.js, with the collider its userData asks for
      put(prop, u, v, { y: dy = 0, turn = 'front', solid = true } = {}) {
        R.add(prop, u, v, dy, turn);
        const s = prop.userData?.solid;
        if (solid && s) {
          const quarter = Math.abs(Math.sin(localFacing(turn, { u, v }))) > 0.5; // turned a quarter: its depth lies along u
          const h = prop.userData.h ?? 1.2;
          if (s.r !== undefined) R.solid(u, v, s.r, h);
          else R.solid(u, v, quarter ? { hu: s.hz, hv: s.hx } : { hu: s.hx, hv: s.hz }, h);
        }
        return prop;
      },
      solid(u, v, size, h = 1.2) {
        const c = typeof size === 'number'
          ? solidPost(lxOf(u), lzOf(v), size, fy - 0.2, fy + h)
          : solidBox(lxOf(u) - size.hu, lxOf(u) + size.hu, lzOf(v) - size.hv, lzOf(v) + size.hv, fy - 0.2, fy + h);
        solids.push(c);
        return c;
      },
      // someone in the room: R.person('assistant', u, v, 'far' | { u, v }, { woman, chore, seat, name, title, lines, … }).
      // With `lines` they are someone to talk with: a spot { kind: 'person' } E offers. Standing, they are solid.
      person(role, u, v, facingTo = 'front', opts = {}) {
        const { name: who = null, title = null, lines = null, solid = true, ...rest } = opts;
        const p = at(u, v);
        const n = R.people.length;
        const id = rest.id ?? `${role}:${def.id}:${n}`;
        const face = P.person({ role, id, x: p.x, y, z: p.z, facing: R.facing(facingTo, { u, v }), room: def.id, hall: hall.id, ...rest });
        if (solid && !rest.seat && !rest.lie) solidPost(lxOf(u), lzOf(v), 0.3, fy - 0.2, fy + 1.7);
        let spot = null;
        if (lines?.length) {
          spot = { id: `person:${def.id}:${n}`, kind: 'person', room: def.id, label: title ?? who ?? role, name: who, title, lines: [...lines], x: p.x, y, z: p.z, radius: 1.6, person: face };
          P.spots.push(spot);
        }
        R.people.push({ person: face, spot, u, v });
        return face;
      },
      people: [],
      box: { ...F.rect(r.a0 + T / 2, r.a1 - T / 2, zBack + T / 2, zFront - T / 2), minY: y - 0.1, maxY: y + (r.floor ? C1 - F1 : C0 - F0) },
    };

    // the desks: three rows of two, facing the board
    const seats = [];
    for (const u of [2.6, 4.0, 5.4]) {
      for (const v of [3.6, 6.4]) {
        const s = deskAt(furn, lxOf(u), lzOf(v), fy, pal, rng);
        const w = F.pt(s.lx, s.lz);
        seats.push({ x: w.x, z: w.z, y, facing: F.facing(Math.PI / 2) });
        solidBox(lxOf(u) - 0.2, lxOf(u) + 0.2, lzOf(v) - 0.55, lzOf(v) + 0.55, fy - 0.2, fy + 0.9);
      }
    }
    seats.forEach((s, i) => P.spots.push({ id: `desk:${def.id}:${i}`, kind: 'desk', room: def.id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y, radius: 1.1 }));

    // the professor's place beside the board, turned to the class, and a lectern
    const tp = at(1.25, 7.9);
    const teacher = { x: tp.x, z: tp.z, y, facing: F.facing(-Math.PI / 2 + 0.25) };
    solidPost(lxOf(1.25), lzOf(7.9), 0.35, fy - 0.2, fy + 1.6);
    {
      const lx = lxOf(0.95);
      const lz = lzOf(8.95);
      furn.add(mesh(box(0.5, 1.0, 0.6), pal.wood, { x: lx, y: fy + 0.5, z: lz }));
      furn.add(mesh(box(0.62, 0.06, 0.72), pal.woodDark, { x: lx - 0.04, y: fy + 1.04, z: lz, rz: 0.22, shadow: false }));
      furn.add(mesh(box(0.42, 0.04, 0.55), 0xe9dfc4, { x: lx - 0.06, y: fy + 1.08, z: lz, rz: 0.22, shadow: false }));
      solidBox(lx - 0.3, lx + 0.3, lz - 0.35, lz + 0.35, fy - 0.2, fy + 1.2);
    }
    const ts = at(1.85, 7.9);
    P.spots.push({ id: `teacher:${def.id}`, kind: 'teacher', room: def.id, label: 'the professor', x: ts.x, z: ts.z, y, radius: 1.8 });

    // the stations: the demonstration table by the board, the rest along the far wall — the lab third.
    // Each has a place for the player (stand), one for whoever works there (keeper) and one the professor
    // may come to when a lab is held there (teacherAt).
    const names = def.stations?.length ? def.stations : ['the demonstration table'];
    const stations = names.map((label, i) => {
      const table = i === 0 ? { u: 1.45, v: 1.55 } : { u: W - 0.85, v: 4.6 + (i - 1) * 2.7 };
      const stand = i === 0 ? { u: 2.45, v: 1.55 } : { u: W - 1.95, v: table.v };
      const keeper = i === 0 ? { u: 1.45, v: 2.75 } : { u: W - 0.7, v: table.v - 1.2 };
      const keeper2 = i === 0 ? { u: 0.8, v: 2.6 } : { u: W - 2.0, v: table.v + 1.1 }; // a second at the same station
      const tAt = i === 0 ? { u: 3.2, v: 1.0 } : { u: W - 2.6, v: table.v - 1.05 };
      const g = new THREE.Group();
      g.add(mesh(box(0.8, 0.07, 1.5), tone(pal.wood, 1.02), { y: 0.86 }));
      for (const dz of [-0.65, 0.65]) g.add(mesh(box(0.7, 0.84, 0.07), pal.woodDark, { y: 0.42, z: dz, shadow: false }));
      g.position.set(lxOf(table.u), fy, lzOf(table.v));
      furn.add(g);
      const collider = solidBox(lxOf(table.u) - 0.42, lxOf(table.u) + 0.42, lzOf(table.v) - 0.77, lzOf(table.v) + 0.77, fy - 0.2, fy + 1.0);
      const w = at(stand.u, stand.v);
      const tw = at(tAt.u, tAt.v);
      const st = {
        index: i, label, u: stand.u, v: stand.v, x: w.x, z: w.z, y, radius: 1.3,
        facing: R.facing(i === 0 ? 'board' : 'far'),
        teacherAt: { x: tw.x, z: tw.z, y, facing: R.facing(table, tAt) },
        table: { ...table, top: 0.9 },
        keeper,
        keepers: [keeper, keeper2],
        // take the plain table away (a lab stands its own apparatus there, with R.add and R.solid)
        clear() {
          furn.remove(g);
          const k = P.colliders.indexOf(collider);
          if (k >= 0) P.colliders.splice(k, 1);
          return st;
        },
      };
      return st;
    });
    R.stations = stations;
    R.station = (i) => {
      if (!stations[i]) throw new Error(`peak hall: room "${def.id}" has ${stations.length} station(s); there is no station ${i}`);
      return stations[i];
    };

    // the exhibits: things shown in the room that he walks up to and reads (ROOMS[id].exhibits). Each has a
    // place along the back wall — between the windows a tall glass case or a framed board, under a window a
    // low plinth — and a spot before it. R.exhibit(i) hands its frame to a peak that would stand its own piece there.
    const exhibits = (def.exhibits ?? []).map((ex, i) => {
      const slot = exhibitSlots(W)[i] ?? { u: 2.6 + i * 1.6, kind: 'plinth' };
      const v = D - T / 2 - 0.42;
      const g = new THREE.Group();
      buildExhibit(g, slot.kind, pal, rng, def.lab);
      g.position.set(lxOf(slot.u), fy, lzOf(v));
      g.rotation.y = localFacing('front');
      furn.add(g);
      const collider = solidBox(lxOf(slot.u) - 0.5, lxOf(slot.u) + 0.5, lzOf(v) - 0.38, lzOf(v) + 0.38, fy - 0.2, fy + 1.9);
      const sp = at(slot.u, v - 1.25);
      const spot = { id: `exhibit:${def.id}:${i}`, kind: 'exhibit', room: def.id, label: ex.name, title: ex.name, text: ex.text ?? '', x: sp.x, y, z: sp.z, radius: 1.25 };
      P.spots.push(spot);
      const e = {
        index: i, kind: slot.kind, u: slot.u, v, x: at(slot.u, v).x, z: at(slot.u, v).z, y, facing: R.facing('front'), spot, group: g,
        // take the plain case away: the peak stands its own piece here (R.add at e.u, e.v) and keeps the spot
        clear() {
          furn.remove(g);
          const k = P.colliders.indexOf(collider);
          if (k >= 0) P.colliders.splice(k, 1);
          return e;
        },
      };
      return e;
    });
    R.exhibits = exhibits;
    R.exhibit = (i) => {
      if (!exhibits[i]) throw new Error(`peak hall: room "${def.id}" has ${exhibits.length} exhibit(s); there is no exhibit ${i}`);
      return exhibits[i];
    };

    // the room's own people (ROOMS[id].people): each at the station the catalogue names, working at it
    // until spoken to. style.people === false leaves them for the peak to stand itself (R.person).
    if (style.people !== false) {
      const taken = stations.map(() => 0);
      for (const who of def.people ?? []) {
        const st = stations[Math.min(who.at ?? 0, stations.length - 1)];
        const k = st.keepers[Math.min(taken[st.index]++, 1)];
        R.person(who.role ?? 'assistant', k.u, k.v, st.table, {
          woman: who.woman ?? null, chore: who.chore ?? choreFor(def.lab, st.index), name: who.name, title: who.title, lines: who.lines,
        });
      }
    }

    // a rug in the college's colours under the desks, two lanterns over them, a banner by the board
    furn.add(mesh(box(4.6, 0.02, 5.2), pal.cloth.accent, { x: lxOf(4.2), y: fy + 0.012, z: lzOf(5.0), shadow: false }));
    furn.add(mesh(box(4.2, 0.025, 4.8), pal.cloth.primary, { x: lxOf(4.2), y: fy + 0.018, z: lzOf(5.0), shadow: false }));
    for (const u of [3.2, 5.6]) lantern(furn, { x: lxOf(u), y: fy + 2.95, z: lzOf(5.0), chain: 0.45 });
    furn.add(mesh(box(0.04, 1.9, 0.8), pal.cloth.primary, { x: lxOf(T / 2 + 0.05), y: fy + 2.2, z: lzOf(1.5), shadow: false }));
    furn.add(mesh(box(0.05, 0.5, 0.5), pal.cloth.accent, { x: lxOf(T / 2 + 0.06), y: fy + 2.4, z: lzOf(1.5), shadow: false }));

    if (style.timber) {
      // Dado, pegged ceiling beams and tongue-and-groove floor. All the
      // millwork stays clear of windows, doorways and lab stations.
      const middle = lxOf(W / 2);
      for (let i = 0; i < 20; i++) {
        furn.add(mesh(box(W - .51, .01, .46), tone(pal.wood, .88 + rng() * .36),
          { x: middle, y: fy + .005, z: lzOf(.54 + i * .47) }));
      }
      for (const v of [1, 5, 9]) {
        furn.add(mesh(box(W - .48, .18, .24), pal.woodDark, { x: middle, y: fy + 3.55, z: lzOf(v) }));
        for (const u of [.36, W - .36]) {
          furn.add(mesh(box(.24, .52, .28), pal.woodDark, { x: lxOf(u), y: fy + 3.3, z: lzOf(v) }));
          furn.add(mesh(box(.26, .055, .31), 0xe8b150, { x: lxOf(u), y: fy + 3.13, z: lzOf(v) }));
        }
      }
      for (const y of [.12, .86]) furn.add(mesh(box(W - .48, .09, .095), pal.woodDark,
        { x: middle, y: fy + y, z: lzOf(D - .29) }));
      for (const u of [2.25, 6.15]) {
        furn.add(mesh(box(.055, .012, 4.64), 0xe7ba63, { x: lxOf(u), y: fy + .035, z: lzOf(5) }));
        for (const v of [2.9, 7.1]) furn.add(mesh(box(.21,.014,.21), 0xe7ba63,
          { x: lxOf(u), y: fy + .038, z: lzOf(v), ry: Math.PI / 4 }));
      }
      for (const u of [.2, W - .2]) shell.add(mesh(box(.24, 3.7, .25), pal.woodDark,
        { x: lxOf(u), y: fy + 1.85, z: zFront + .26 }));
      for (const v of [1, 4, 7, 9]) shell.add(mesh(box(.19, 3.7, .22), pal.woodDark,
        { x: lxOf(.13), y: fy + 1.85, z: lzOf(v) }));
      shell.add(mesh(box(W, .24, .24), pal.woodDark, { x: middle, y: fy + 3.56, z: zFront + .29 }));
    }

    // the board on the wall the desks face: made when the hall is first seen from near (a canvas apiece is not small)
    let board = null;
    const ensureBoard = () => {
      if (board) return board;
      board = createBoard({ width: 4.4, height: 2.1 });
      const bp = at(T / 2 + 0.06, 5.0);
      board.group.position.set(bp.x, y + 2.15, bp.z);
      board.group.rotation.y = F.facing(-Math.PI / 2);
      live.add(board.group);
      return board;
    };
    boards.push({ ensure: ensureBoard, get: () => board, box: R.box, release() {
      if (!board) return;
      live.remove(board.group);
      disposeBoard(board);
      board = null;
    } });

    const c = { id: def.id, name: R.name, floor: r.floor, y, seats, teacher, stations, box: R.box, hall: hall.id, lamp: { ...at(W / 2, D / 2), y: y + 2.9 } };
    Object.defineProperty(c, 'board', { get: ensureBoard, enumerable: true });
    classrooms[def.id] = c;
    rooms[def.id] = R;
    P.rooms.push({ id: def.id, ...R.box, ceilY: R.box.maxY - 0.25, dist: 3.4 });
  }
  // the arcade and the gallery are rooms to the camera too: it keeps under their ceilings
  if (G > 1.5) {
    P.rooms.push({ id: `${hall.id}:arcade`, ...F.rect(xl, xr, -G, frontLine), minY: Y + F0 - 0.1, maxY: Y + C0, ceilY: Y + C0 - 0.3, dist: 4.2 });
    if (up) P.rooms.push({ id: `${hall.id}:gallery`, ...F.rect(up[0] - T / 2, up[1] + T / 2, -G, gz1), minY: Y + F1 - 0.1, maxY: Y + C1, ceilY: Y + C1 - 0.3, dist: 4.2 });
  }

  // ---------- the course catalogue, on the front wall by the first ground room's board end ----------
  const firstRoom = plan.rooms.find((r) => r.floor === 0) ?? plan.rooms[0];
  const cat = { lx: firstRoom.a1 - 2.0, lz: zFront + T / 2 + 0.06, y: (firstRoom.floor ? F1 : F0) + 1.75 };
  let catalogueBoard = null;
  const ensureCatalogue = () => {
    if (catalogueBoard) return catalogueBoard;
    catalogueBoard = createSign({ width: 3.0, height: 1.8, frame: 0x8a6a3a });
    const p = F.pt(cat.lx, cat.lz);
    catalogueBoard.group.position.set(p.x, Y + cat.y, p.z);
    catalogueBoard.group.rotation.y = F.facing(0);
    catalogueBoard.write({ title: 'Course Catalogue', lines: [cap(hall.subject ?? hall.name ?? hall.id), storeys === 2 ? 'Basic classes — downstairs' : 'Every class on this floor', 'Press E to read it'] }, { atOnce: true });
    live.add(catalogueBoard.group);
    return catalogueBoard;
  };
  {
    const p = F.pt(cat.lx, cat.lz + 1.1);
    P.spots.push({ id: 'catalogue', hall: hall.id, label: 'the course catalogue', x: p.x, z: p.z, y: Y + (firstRoom.floor ? F1 : F0), radius: 2.0 });
  }

  // ---------- its name, hung under the middle of the front; a signpost of its rooms by the steps ----------
  let sign = null;
  {
    const title = cap(hall.name ?? hall.id);
    const mid = arcade === 'none' ? F0 + 3.3 : C0 - 0.95;
    const height = 0.7;
    const at = F.pt(0, arcade === 'none' ? zFront + T / 2 + 0.07 : frontLine + 0.36);
    signpost(shell, P.signs, [], { x: at.x, y: Y + mid - 1.05 - height / 2, z: at.z, ry: F.facing(0), title, lines: hall.subject ? [hall.subject] : [], width: 3.0, posts: false });
    if (style.sign !== false) {
      const lines = (style.signLines ?? hall.rooms.map((r) => `${r.floor ? 'Upstairs, ' : ''}${r.floor ? r.name ?? r.id : cap(r.name ?? r.id)}${r.codes ? `: ${r.codes}` : ''}`)).slice(0, 8);
      const p = F.pt(-sx * Math.max(0, L / 2 - 1.8), 1.0);
      sign = { x: p.x, z: p.z };
      // (its posts are drawn in the world's own frame, as the board is: they go to the peak's static group)
      signpost(P.g, P.signs, P.colliders, { x: p.x, y: Y, z: p.z, ry: F.facing(0), title, lines, width: 2.8 });
    }
  }

  // ---------- what the peak is told of it ----------
  const bounds = F.rect(plan.x0, plan.x1, plan.z0, plan.z1);
  const doorPt = F.pt(0, 0.9);
  let seen = false;
  let baked = false;
  const H = {
    id: hall.id, name: hall.name ?? hall.id, rooms, classrooms, bounds, sign, plan, frame: F, y: Y,
    door: { x: doorPt.x, y: Y, z: doorPt.z },
    group: shell, // the hall's own frame: what a peak adds here before finish() is baked with its walls
    furnishing: furn,
    root, live,
    storeys, roofHeight,
    // once, when everything has been stood in it: the walls to two meshes, the furnishing to two more
    bake() {
      if (baked) return;
      baked = true;
      bakeDeep(shell, { smallBelow: 0.3 });
      bakeDeep(furn, { smallBelow: 0.6 });
      furn.traverse((o) => {
        if (o.isMesh) o.castShadow = false; // indoors: it takes the room's shade and throws none of its own
      });
    },
    // the furnishing drawn only from near (never hidden while he is inside: the footprint is "near"), the chalk moving
    update(dt, playerPos) {
      const dx = Math.max(bounds.minX - playerPos.x, 0, playerPos.x - bounds.maxX);
      const dz = Math.max(bounds.minZ - playerPos.z, 0, playerPos.z - bounds.maxZ);
      const dy = Math.max(Y - (playerPos.y ?? Y), 0, (playerPos.y ?? Y) - Y - C1);
      const distSq = dx * dx + dz * dz + dy * dy;
      if (distant) {
        const cutoff = distant.visible ? 80 : 90;
        distant.visible = distSq > cutoff * cutoff;
        shell.visible = !distant.visible;
        if (distant.visible && seen) {
          // A full tour passes 120 large chalkboard canvases. Keep only
          // nearby boards, with a buffer to avoid churn at a doorway.
          for (const b of boards) b.release();
          live.remove(catalogueBoard.group);
          disposeBoard(catalogueBoard);
          catalogueBoard = null;
          seen = false;
        }
      }
      const nearNow = distSq < HALL.furnishSeen * HALL.furnishSeen;
      if (nearNow && !seen) {
        ensureCatalogue();
        seen = true;
      }
      furn.visible = nearNow;
      live.visible = nearNow;
      if (nearNow) {
        // a room's board is drawn only from about the room itself (in it, at its door or windows): a hall of
        // eight rooms would otherwise draw eight boards from the yard, where none can be read
        for (const b of boards) {
          const bx = Math.max(b.box.minX - playerPos.x, 0, playerPos.x - b.box.maxX);
          const bz = Math.max(b.box.minZ - playerPos.z, 0, playerPos.z - b.box.maxZ);
          const visible = bx * bx + bz * bz < BOARD_SEEN * BOARD_SEEN && Math.abs((playerPos.y ?? b.box.minY) - b.box.minY) < 3.5;
          const board = visible ? b.ensure() : b.get();
          if (board) board.group.visible = visible;
          if (visible) board.update(dt);
        }
      }
      return nearNow;
    },
    dispose() {
      for (const b of boards) disposeBoard(b.get());
      disposeBoard(catalogueBoard);
    },
  };
  return H;
}

function disposeBoard(board) {
  if (!board) return;
  board.group.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry.dispose();
    o.material.map?.dispose();
    if (o.material.map) o.material.dispose();
  });
}
