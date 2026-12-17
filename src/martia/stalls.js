import * as THREE from 'three';
import { person } from '../scene/martia/townfolk.js';
import { makeRng } from '../scene/meshUtils.js';
import { PALETTE } from '../scene/martia/faces.js';
import { DATA } from './data/stalls.js';
import { fitsHour, lineFor, callFor } from './data/hours.js';

// THE STALLS — what happens on the Strip, at Gate Square, at Clock Square and at both gates' guard posts: the
// district `stalls` of the site `strip`. Owner: STRIP (the strip builder). LAZY: reached only through the Martia
// chunk (martia.js DISTRICT_TABLE row { id: 'stalls', site: 'strip', create: createStalls, commands: COMMANDS }).
//
//   createStalls(ctx) → { id: 'stalls', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                         vet(section), busy(), dispose(), travel(where) → { x, z, facing, name } | null }
//   COMMANDS          the test world's ONE row: `strip` (also `stalls`) — strip go [gate | clock | north | <stall>],
//                     strip list
//
// It reads its site ONLY through ctx.city.sites.strip (WORLD): places.stalls, places.holders, places.guards,
// places.clock, its spots (switching a stall's on and off with spot.off) and rects (its ground). Without that site
// (a bench's fixture city) it is a district that does nothing and answers no spot.
//
// WHAT HE DOES HERE
//   FOOD STALLS   E: the holder greets him; a bite (3–8 coins, ctx.state.spendCoins(price).ok) is eaten at once:
//                 +DATA.heal HP, never past full (hale, he eats for pleasure: a line). The BAKER (DATA.baker) also
//                 sells the LOAF for the larder — RULINGS R19, on the live save s = ctx.state.getState(): refused
//                 with a line while s.chest.loaves ≥ CONFIG.chest.larderCap; spendCoins(price).ok; s.chest.loaves
//                 += 1; ctx.state.commit('martia'). Price and cap are the config's (data/stalls.js reads them).
//                 Every talk has a free reply ("Not now.": RULINGS R31). Nothing else of the save is touched.
//   GOODS STALLS  E: a look and a price the holder names, "Not today." — nothing is sold.
//   GUARDS        two at the South Gate, two at the North Gate: a line by day, another by night (ctx.clock()); the
//                 first South Gate guard tells a newcomer the city's one rule (then ctx.state.meet('martia:stalls-guard')).
//   BOARDS        city-map / city-map-clock: a short plain list of where things are (the Map panel's Martia view
//                 also shows the city's plan, drawn by the Map itself); city-board: ctx.openPanel('board') — a deed board: the journal, on its Deeds page.
//   BENCHES       E: ctx.sitDown(spot.seat) — the spot's own seat.
// WHAT MOVES (RULINGS R21), built here in ctx.city.live (WORLD) at the site's places and taken out in dispose():
//   the let-down part of each stall's awning (one mesh: raised by day, let down over a shut stall), its lantern
//   (one mesh, lit only on a shut stall, drawn only while one is), and the clock's hands, five turning gears and
//   the brass jack that strikes the gong once on the hour (one mesh).
// BY THE CLOCK (ctx.clock(): the city's clock, the one `martia hour` / setClock pins — in play it is the sky's own
//   hour, main.js worldClock): every stall stands from DATA.hours.open to .close; at any other hour one in three — the
//   baker, five other food stalls and two goods stalls, drawn once a NIGHT from a stream of the evening's date (the
//   same stalls stand open from close to open, across midnight: one he found open at 23:00 is open at 2:00) —
//   and the rest are shut (awning down, lantern lit, spot.off, holder away). The guards' night line from
//   .nightFrom to .nightTo. The hands always show the clock's time; the jack strikes on the change of the hour,
//   never at the first look, never under ctx.quiet. (The master design asks the hands to read ctx.hour(): they
//   read ctx.clock() — the same hour in play, and the only one a test can pin.)
// PEOPLE (RULINGS R22): a stallholder for each of the 24 stalls and the four guards, made lazily (at most one a
//   frame, nearest first) with townfolk.person under ctx.city.live; never more than DATA.figures.max (6: R37 (e)) of them
//   shown at once: the nearer gate's two guards when he is within .guardNear of their post, then the holders of
//   open stalls nearest him, within .within of the ground. A hidden holder's stall still sells: E shows him at once
//   (the farthest shown one is hidden for him).
// CALL-OUTS: a shown holder of an open stall within DATA.hail.within calls one of his stall's calls through
//   ctx.hail (a tag over his head, never the speech box) — asked at most once in DATA.hail.every seconds, only while
//   he is on the Strip, never under ctx.quiet. The glue's own limiter (6 s city-wide, none in a talk) stands over it.
// STATE: the section is always {} (nothing of the stalls is kept); vet accepts only an empty plain object.
// Time: dt only (no setTimeout, no Date.now, no Math.random); chance: makeRng on a seed of the date and a name.

const SITE = 'strip';
const TAU = Math.PI * 2;
const SCRATCH = new THREE.Color();
const rgb = (hex) => (SCRATCH.setHex(hex), [SCRATCH.r, SCRATCH.g, SCRATCH.b]);

// a seed from a string (FNV-1a): chance of the stalls' own, never drawn from another stream
function seedOf(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const hourKey = (d) => `${dayKey(d)}:${d.getHours()}`;
const fill = (text, map) => String(text).replace(/\{([a-z0-9]+)\}/gi, (m, k) => (k in map ? String(map[k]) : m));

// which stalls stand open at this Date: all from open to close; otherwise the baker, nightFood other food stalls
// and nightGoods goods stalls, drawn once a night from the date of its evening — a night runs over midnight, so an
// hour before `open` belongs to the evening before (pure: the bench calls it over a week)
export function openStalls(date, stalls) {
  const h = date.getHours();
  const ids = stalls.map((s) => s.id);
  if (h >= DATA.hours.open && h < DATA.hours.close) return new Set(ids);
  const eve = h < DATA.hours.open ? new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1) : date;
  const rng = makeRng(seedOf(`stalls-night:${dayKey(eve)}`));
  const pick = (list, n) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, n);
  };
  const food = stalls.filter((s) => s.kind === 'food' && s.id !== DATA.baker).map((s) => s.id);
  const goods = stalls.filter((s) => s.kind === 'goods').map((s) => s.id);
  const open = new Set(pick(food, DATA.hours.nightFood).concat(pick(goods, DATA.hours.nightGoods)));
  if (ids.includes(DATA.baker)) open.add(DATA.baker);
  return open;
}

// a growable list of triangles in the WORLD, rewritten in place: colors set once, positions every time it is written
function makeWriter(maxVerts, name, material) {
  const pos = new Float32Array(maxVerts * 3);
  const col = new Float32Array(maxVerts * 3);
  const nor = new Float32Array(maxVerts * 3);
  for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setDrawRange(0, 0);
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;
  let n = 0;
  const w = {
    mesh,
    get count() {
      return n;
    },
    begin(at = 0) {
      n = at;
    },
    v(p, c) {
      if (n >= maxVerts) throw new Error(`stalls: the mesh ${name} has no room for more`);
      pos[n * 3] = p[0];
      pos[n * 3 + 1] = p[1];
      pos[n * 3 + 2] = p[2];
      if (c) {
        col[n * 3] = c[0];
        col[n * 3 + 1] = c[1];
        col[n * 3 + 2] = c[2];
      }
      n++;
    },
    tri(a, b, c, color) {
      w.v(a, color);
      w.v(b, color);
      w.v(c, color);
    },
    quad(a, b, c, d, color) {
      w.tri(a, b, c, color);
      w.tri(a, c, d, color);
    },
    // a box of a frame: top and four sides
    box(P, u0, u1, y0, y1, v0, v1, color) {
      w.quad(P(u0, y1, v0), P(u1, y1, v0), P(u1, y1, v1), P(u0, y1, v1), color);
      w.quad(P(u0, y0, v0), P(u0, y0, v1), P(u0, y1, v1), P(u0, y1, v0), color);
      w.quad(P(u1, y0, v0), P(u1, y1, v0), P(u1, y1, v1), P(u1, y0, v1), color);
      w.quad(P(u0, y0, v0), P(u0, y1, v0), P(u1, y1, v0), P(u1, y0, v0), color);
      w.quad(P(u0, y0, v1), P(u1, y0, v1), P(u1, y1, v1), P(u0, y1, v1), color);
    },
    done(colorsToo = false) {
      geo.setDrawRange(0, n);
      geo.attributes.position.needsUpdate = true;
      if (colorsToo) geo.attributes.color.needsUpdate = true;
    },
    bound(margin = 0) {
      geo.computeBoundingSphere();
      if (geo.boundingSphere) geo.boundingSphere.radius += margin;
    },
  };
  return w;
}

// a WORLD frame at a place: (u along its facing, y, v along (cos f, −sin f)) → [x, y, z] (the site's own frame)
function frameAt(x, z, f) {
  const sf = Math.sin(f);
  const cf = Math.cos(f);
  return (u, y, v) => [x + sf * u + cf * v, y, z + cf * u - sf * v];
}

// the distance from a WORLD point to a turned rect of the world (0 inside)
function gapTo(r, x, z) {
  const dx = x - r.x;
  const dz = z - r.z;
  const a = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
  const b = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
  return Math.hypot(Math.max(0, a), Math.max(0, b));
}

export function createStalls(ctx) {
  const site = ctx.city?.sites?.[SITE] ?? null;
  const places = site?.places ?? {};
  const stalls = Array.isArray(places.stalls) ? places.stalls.filter((s) => DATA.stalls[s.id]) : [];
  const holderAt = new Map((Array.isArray(places.holders) ? places.holders : []).map((h) => [h.id, h]));
  const guardsAt = Array.isArray(places.guards) ? places.guards.filter((g) => DATA.guards[g.id]) : [];
  const clockAt = places.clock ?? null;
  const spots = new Map((site?.spots ?? []).map((s) => [s.id, s]));
  const benches = [...spots.values()].filter((s) => s.kind === 'sit' && s.seat);
  const rects = site?.rects ?? [];
  const live = ctx.city?.live ?? null;
  const SN = ctx.city?.plan?.SITES ?? {};
  const names = { r1: SN.r1?.name, r2: SN.r2?.name, r3: SN.r3?.name, r4: SN.r4?.name, bar: SN.bar?.name, square: SN.artificersSquare?.name, racecourse: SN.racecourse?.name };
  // the rect of the ground that holds the most stalls: the Strip itself (for the call-outs)
  const stripRect = rects.slice().sort((a, b) => stalls.filter((s) => gapTo(b, s.x, s.z) === 0).length - stalls.filter((s) => gapTo(a, s.x, s.z) === 0).length)[0] ?? null;

  // ---------------------------------------------------------------- people (made lazily, shown within the budget)
  const people = new Map(); // id → { id, kind: 'holder' | 'guard', at, p, gate? }
  for (const s of stalls) {
    const at = holderAt.get(s.id);
    if (at) people.set(s.id, { id: s.id, kind: 'holder', at, p: null, stall: s });
  }
  for (const g of guardsAt) people.set(`guard-${g.id}`, { id: `guard-${g.id}`, kind: 'guard', at: g, p: null, gate: g.gate, guard: g.id });
  const posts = {};
  for (const gate of ['south', 'north']) {
    const gs = guardsAt.filter((g) => g.gate === gate);
    if (gs.length) posts[gate] = { x: gs.reduce((a, g) => a + g.x, 0) / gs.length, z: gs.reduce((a, g) => a + g.z, 0) / gs.length };
  }
  function make(entry) {
    if (entry.p || !live) return entry.p;
    if (entry.kind === 'holder') {
      const row = DATA.stalls[entry.id];
      entry.p = person('stallholder', { parent: live, at: { x: entry.at.x, z: entry.at.z, facing: entry.at.facing }, look: { woman: !!row.holder.woman }, chore: row.holder.chore, phase: (seedOf(entry.id) % 100) / 100, seed: seedOf(`stalls:${entry.id}`) });
    } else {
      entry.p = person('guard', { parent: live, at: { x: entry.at.x, z: entry.at.z, facing: entry.at.facing }, look: { arm: 'halberd' }, chore: 'guard', phase: (seedOf(entry.id) % 100) / 100, seed: seedOf(`stalls:${entry.id}`) });
    }
    entry.p.show(false);
    made++;
    return entry.p;
  }
  let made = 0;
  let pinned = null; // the one he is talking to: kept shown
  let chosen = new Set(); // ids that should be shown
  let rankClock = Infinity; // seconds since the last choice (Infinity: choose now)

  // ---------------------------------------------------------------- the clock's hour, the stalls' state
  let open = new Set(stalls.map((s) => s.id));
  let lastHour = null; // the hour key last seen (null: not yet looked)
  let strikes = 0;
  let strikeT = -1; // seconds into the jack's blow (−1: at rest)
  let struckSound = false;
  const angle = new Map(stalls.map((s) => [s.id, DATA.awning.open])); // each flap's angle now
  let lit = new Set(); // stalls whose lantern burns
  function readClock() {
    const d = ctx.clock?.();
    return d && typeof d.getTime === 'function' && Number.isFinite(d.getTime()) ? d : null; // (a Date of any realm)
  }
  const isNight = (d) => {
    const h = d ? d.getHours() : 12;
    return h >= DATA.hours.nightFrom || h < DATA.hours.nightTo;
  };
  const hourOf = (d) => (d ? d.getHours() : 12); // (the hour a line is gated by: data/hours.js, RULINGS R38)
  function setOpen(now, snap) {
    open = openStalls(now, stalls);
    lit = new Set(stalls.filter((s) => !open.has(s.id)).map((s) => s.id));
    for (const s of stalls) {
      const sp = spots.get(s.id);
      if (sp) sp.off = !open.has(s.id);
      if (snap) angle.set(s.id, open.has(s.id) ? DATA.awning.open : DATA.awning.shut);
    }
    rankClock = Infinity;
    if (meshes) {
      writeLanterns();
      if (snap) writeFlaps();
    }
  }

  // ---------------------------------------------------------------- the moving meshes (lazy: made at the first update)
  let meshes = null; // { flaps, lanterns, clock }
  const flapIndex = new Map(); // stall id → its first vertex in the flaps mesh
  const FLAP_STRIPES = 6;
  const FLAP_VERTS = FLAP_STRIPES * 6;
  const LANTERN_VERTS = 36 + 12;
  function buildMeshes() {
    if (meshes || !live || !stalls.length) return;
    const lambert = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
    const glow = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    meshes = {
      flaps: makeWriter(stalls.length * FLAP_VERTS, 'martia-stalls-awnings', lambert),
      lanterns: makeWriter(stalls.length * LANTERN_VERTS, 'martia-stalls-lanterns', glow),
      clock: clockAt ? makeWriter(4000, 'martia-stalls-clock', lambert) : null,
      materials: [lambert, glow],
    };
    stalls.forEach((s, i) => flapIndex.set(s.id, i * FLAP_VERTS));
    // the flaps' bounds: written both ways once, then as they stand
    for (const a of [DATA.awning.open, DATA.awning.shut]) {
      for (const s of stalls) angle.set(s.id, a);
      writeFlaps(true);
    }
    meshes.flaps.bound(1.5);
    // the lanterns' bounds: all lit once
    lit = new Set(stalls.map((s) => s.id));
    writeLanterns(true);
    meshes.lanterns.bound(0.5);
    for (const m of [meshes.flaps, meshes.lanterns, meshes.clock]) if (m) live.add(m.mesh);
    if (meshes.clock) {
      writeClock(new Date(2000, 0, 1, 10, 10), 0, true);
      meshes.clock.bound(1.5);
    }
    // …then as they stand now
    for (const s of stalls) angle.set(s.id, open.has(s.id) ? DATA.awning.open : DATA.awning.shut);
    lit = new Set(stalls.filter((s) => !open.has(s.id)).map((s) => s.id));
    writeFlaps();
    writeLanterns();
  }
  function writeFlaps(colorsToo = false) {
    const w = meshes.flaps;
    const { hinge, length } = DATA.awning;
    for (const s of stalls) {
      const P = frameAt(s.x, s.z, s.facing);
      const a = angle.get(s.id);
      const du = Math.cos(a) * length;
      const dy = Math.sin(a) * length;
      const [ca, cb] = (s.awning ?? [PALETTE.awnings[0], PALETTE.canvas]).map(rgb);
      w.begin(flapIndex.get(s.id));
      for (let j = 0; j < FLAP_STRIPES; j++) {
        const v0 = -1.5 + (j / FLAP_STRIPES) * 3;
        const v1 = -1.5 + ((j + 1) / FLAP_STRIPES) * 3;
        w.quad(P(1.2, hinge, v0), P(1.2, hinge, v1), P(1.2 + du, hinge + dy, v1), P(1.2 + du, hinge + dy, v0), colorsToo ? (j % 2 ? cb : ca) : null);
      }
    }
    w.begin(stalls.length * FLAP_VERTS);
    w.done(colorsToo);
  }
  function writeLanterns(colorsToo = false) {
    const w = meshes.lanterns;
    const body = rgb(PALETTE.glow);
    const iron = rgb(PALETTE.iron);
    stalls.forEach((s, i) => {
      w.begin(i * LANTERN_VERTS);
      const P = frameAt(s.x, s.z, s.facing);
      const on = lit.has(s.id);
      // (a lantern not lit is folded to a point at its own place: nothing drawn)
      const Q = on ? P : (u, y, v) => P(1.42, 2.0, -1.3);
      w.box(Q, 1.33, 1.51, 1.86, 2.12, -1.39, -1.21, colorsToo ? body : null);
      w.quad(Q(1.33, 1.86, -1.39), Q(1.51, 1.86, -1.39), Q(1.51, 1.86, -1.21), Q(1.33, 1.86, -1.21), colorsToo ? body : null);
      const tip = Q(1.42, 2.26, -1.3);
      const c = [Q(1.31, 2.12, -1.41), Q(1.53, 2.12, -1.41), Q(1.53, 2.12, -1.19), Q(1.31, 2.12, -1.19)];
      for (let k = 0; k < 4; k++) w.tri(c[k], c[(k + 1) % 4], tip, colorsToo ? iron : null);
    });
    w.begin(stalls.length * LANTERN_VERTS);
    w.done(colorsToo);
    w.mesh.visible = lit.size > 0;
  }

  // the clock: four pairs of hands, the gears, the jack and his hammer — all in the tower's own frame
  let gearTurn = 0;
  let handsAt = null; // the minute the hands were last written for (while he is far from the tower)
  function writeClock(now, armAngle, colorsToo = false) {
    const w = meshes.clock;
    if (!w) return;
    const T = clockAt;
    const C = (hex) => (colorsToo ? rgb(hex) : null);
    w.begin(0);
    // the hands
    if (T.dial) {
      const h = now.getHours() % 12;
      const m = now.getMinutes();
      const sec = now.getSeconds();
      const ha = ((h + m / 60 + sec / 3600) / 12) * TAU;
      const ma = ((m + sec / 60) / 60) * TAU;
      for (let side = 0; side < 4; side++) {
        const D = frameAt(T.x, T.z, T.facing + side * (Math.PI / 2));
        const { y, out, r } = T.dial;
        for (const [a, len, wide, lift] of [[ha, r * 0.58, 0.07, 0.04], [ma, r * 0.86, 0.045, 0.07]]) {
          const dv = Math.sin(a);
          const dy = Math.cos(a);
          const pv = Math.cos(a);
          const py = -Math.sin(a);
          const at = (k, sidew) => D(out + lift, y + dy * k + py * sidew, dv * k + pv * sidew);
          w.quad(at(-0.14, -wide), at(-0.14, wide), at(len, wide * 0.35), at(len, -wide * 0.35), C(PALETTE.iron));
        }
        w.box((u, yy, v) => D(out + u, yy, v), 0.03, 0.09, y - 0.06, y + 0.06, -0.06, 0.06, C(PALETTE.brass));
      }
    }
    // the gears
    const P = frameAt(T.x, T.z, T.facing);
    for (const g of T.gears ?? []) {
      const turn = gearTurn * g.speed;
      const pt = (rr, t) => (g.n === 'u' ? P(g.u, g.y + rr * Math.cos(t), g.v + rr * Math.sin(t)) : P(g.u + rr * Math.sin(t), g.y + rr * Math.cos(t), g.v));
      const center = pt(0, 0);
      const n = g.teeth;
      const root = g.r * 0.8;
      const hex = g.r > 0.7 ? PALETTE.brass : g.r > 0.5 ? PALETTE.copper : 0xa88a40;
      for (let i = 0; i < n; i++) {
        const a0 = turn + (i / n) * TAU;
        const a1 = turn + ((i + 1) / n) * TAU;
        const am = (a0 + a1) / 2;
        const half = (a1 - a0) * 0.22;
        w.tri(center, pt(root, a0), pt(root, a1), C(hex));
        w.quad(pt(root, am - half * 1.3), pt(g.r, am - half), pt(g.r, am + half), pt(root, am + half * 1.3), C(hex));
      }
      // spokes darker over the face (both sides are drawn by the material): six, never four (a four-spoked wheel
      // can read as a wheel cross: DESIGN §9)
      for (let k = 0; k < 6; k++) {
        const a = turn + (k / 6) * TAU;
        w.quad(pt(0.05, a - 0.6), pt(root * 0.9, a - 0.1), pt(root * 0.9, a + 0.1), pt(0.05, a + 0.6), C(PALETTE.iron));
      }
    }
    // the jack: a little brass man by the gong, facing it (along +v); his right arm swings the hammer
    const J = T.jack;
    if (J) {
      const H = J.height ?? 1.25;
      const k = H / 1.25;
      const brass = C(PALETTE.brass);
      const L = (u, y, v) => P(J.u + u, J.y + y * k, J.v + v);
      w.box(L, -0.07, 0.07, 0, 0.55, -0.1, 0.02, brass); // legs (one box, two-toned below)
      w.box(L, -0.09, 0.09, 0.55, 0.98, -0.12, 0.12, brass); // body
      w.box(L, -0.08, 0.08, 1.0, 1.18, -0.08, 0.08, C(0xd8b45a)); // head
      w.box(L, -0.1, 0.1, 1.18, 1.22, -0.1, 0.1, C(PALETTE.copper)); // cap
      w.box(L, -0.15, -0.09, 0.6, 0.95, -0.04, 0.04, brass); // his left arm, hanging
      // the right arm from the shoulder, at armAngle from straight up toward the gong
      const sy = 0.95;
      const sv = 0.04;
      const dv = Math.sin(armAngle);
      const dy = Math.cos(armAngle);
      const pv = Math.cos(armAngle);
      const py = -Math.sin(armAngle);
      const A = (u, along, across) => L(u, sy + dy * along + py * across, sv + dv * along + pv * across);
      w.quad(A(0.1, 0, -0.035), A(0.1, 0.42, -0.035), A(0.1, 0.42, 0.035), A(0.1, 0, 0.035), brass);
      w.quad(A(0.17, 0, -0.035), A(0.17, 0.42, -0.035), A(0.17, 0.42, 0.035), A(0.17, 0, 0.035), brass);
      w.quad(A(0.1, 0, 0.035), A(0.1, 0.42, 0.035), A(0.17, 0.42, 0.035), A(0.17, 0, 0.035), brass);
      // the hammer's handle and its head
      w.quad(A(0.135, 0.4, -0.015), A(0.135, 0.78, -0.015), A(0.135, 0.78, 0.015), A(0.135, 0.4, 0.015), C(PALETTE.timber));
      for (const uu of [0.07, 0.2]) w.quad(A(uu, 0.74, -0.07), A(uu, 0.86, -0.07), A(uu, 0.86, 0.07), A(uu, 0.74, 0.07), C(PALETTE.iron));
      w.quad(A(0.07, 0.86, -0.07), A(0.2, 0.86, -0.07), A(0.2, 0.86, 0.07), A(0.07, 0.86, 0.07), C(PALETTE.iron));
    }
    w.done(colorsToo);
  }
  // the jack's arm through one blow (p 0…1): drawn back, brought down on the gong at HIT, raised to rest
  const REST = 0.35;
  const HIT = 0.5;
  function armAt(p) {
    if (p < 0) return REST;
    if (p < 0.35) return REST + (-0.45 - REST) * (p / 0.35);
    if (p < HIT) return -0.45 + (1.5 + 0.45) * ((p - 0.35) / (HIT - 0.35));
    return 1.5 + (REST - 1.5) * Math.min(1, (p - HIT) / (1 - HIT));
  }

  // ---------------------------------------------------------------- where he is
  function him() {
    const p = ctx.player?.pos;
    return p && Number.isFinite(p.x) && Number.isFinite(p.z) ? p : null;
  }
  const groundGap = (x, z) => (rects.length ? Math.min(...rects.map((r) => gapTo(r, x, z))) : Infinity);

  // ---------------------------------------------------------------- who is shown
  function choose(p) {
    const want = new Set();
    if (!p || groundGap(p.x, p.z) > DATA.figures.within) return want;
    const max = DATA.figures.max;
    if (pinned) want.add(pinned);
    for (const [gate, post] of Object.entries(posts)) {
      if (Math.hypot(post.x - p.x, post.z - p.z) <= DATA.figures.guardNear) for (const e of people.values()) if (e.kind === 'guard' && e.gate === gate && want.size < max) want.add(e.id);
    }
    const rest = [];
    for (const e of people.values()) {
      if (want.has(e.id)) continue;
      if (e.kind === 'holder' && !open.has(e.id)) continue;
      const d = Math.hypot(e.at.x - p.x, e.at.z - p.z);
      if (d <= DATA.figures.within) rest.push([d, e.id]);
    }
    rest.sort((a, b) => a[0] - b[0]);
    for (const [, id] of rest) {
      if (want.size >= max) break;
      want.add(id);
    }
    return want;
  }
  function applyShown() {
    // hide first, then show: never more than the ceiling at any instant
    for (const e of people.values()) if (e.p && e.p.shown && !chosen.has(e.id)) e.p.show(false);
    for (const id of chosen) {
      const e = people.get(id);
      if (e?.p && !e.p.shown) e.p.show(true);
    }
  }
  function shownCount() {
    let n = 0;
    for (const e of people.values()) if (e.p?.shown) n++;
    return n;
  }
  // he pressed E by a holder who is hidden (or not yet made): shown at once, the farthest other one hidden for him
  function bring(id) {
    const e = people.get(id);
    if (!e) return null;
    make(e);
    pinned = id;
    if (!chosen.has(id)) {
      const p = him();
      const others = [...chosen].filter((x) => x !== id);
      if (others.length >= DATA.figures.max) {
        others.sort((a, b) => {
          const ea = people.get(a).at;
          const eb = people.get(b).at;
          return Math.hypot(eb.x - (p?.x ?? 0), eb.z - (p?.z ?? 0)) - Math.hypot(ea.x - (p?.x ?? 0), ea.z - (p?.z ?? 0));
        });
        chosen.delete(others[0]);
      }
      chosen.add(id);
      applyShown();
    }
    return e.p;
  }

  // ---------------------------------------------------------------- call-outs
  let hailClock = DATA.hail.every * 0.7; // (the first call comes a little after he arrives)
  let hailAsks = 0;
  let hailsLet = 0;
  const askTimes = [];
  let ran = 0;
  function maybeHail(dt, p) {
    hailClock += dt;
    if (ctx.quiet || !p || !stripRect || hailClock < DATA.hail.every) return;
    if (gapTo(stripRect, p.x, p.z) > DATA.hail.margin) return;
    const near = [];
    for (const e of people.values()) {
      if (e.kind !== 'holder' || !e.p?.shown || !open.has(e.id) || e.id === pinned) continue;
      if (Math.hypot(e.at.x - p.x, e.at.z - p.z) <= DATA.hail.within) near.push(e);
    }
    if (!near.length) return;
    const now = readClock();
    const rng = makeRng(seedOf(`stalls-hail:${now ? dayKey(now) : ''}:${hailAsks}`));
    const e = near[Math.floor(rng() * near.length) % near.length];
    const row = DATA.stalls[e.id];
    const text = callFor(row.calls, Math.floor(rng() * row.calls.length), hourOf(now)); // (the same two draws; a call that knows the hour only in it)
    hailAsks++;
    askTimes.push(ran);
    if (askTimes.length > 64) askTimes.shift();
    hailClock = 0; // (asked: the next is DATA.hail.every away, whether or not the glue let this one through)
    if (ctx.hail(row.holder.name, text, { x: e.at.x, z: e.at.z })) hailsLet++;
  }

  // ---------------------------------------------------------------- the clockwork (step: no timer of the glue's)
  function step(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt)) return;
    ran += dt;
    const now = readClock();
    if (now && stalls.length) {
      const key = hourKey(now);
      if (key !== lastHour) {
        const first = lastHour === null;
        lastHour = key;
        setOpen(now, first);
        if (!first && !ctx.quiet && clockAt) {
          strikes++;
          strikeT = 0;
          struckSound = false;
        }
      }
    }
    // the jack's blow
    if (strikeT >= 0) {
      strikeT += dt;
      const p = strikeT / DATA.clock.strikeSeconds;
      if (!struckSound && p >= HIT) {
        struckSound = true;
        const h = him();
        if (h && clockAt) {
          const d = Math.hypot(h.x - clockAt.x, h.z - clockAt.z);
          // (the clock's own struck-bronze tone, audio.js sfx.strike — never a sword's clash: RULINGS R37)
          if (d < DATA.clock.strikeHeard) ctx.sfx?.strike?.(Math.max(0.15, 1 - d / DATA.clock.strikeHeard));
        }
      }
      if (p >= 1) strikeT = -1;
    }
    gearTurn += dt;
    if (!meshes) return;
    // the flaps, toward where they belong
    let moved = false;
    for (const s of stalls) {
      const goal = open.has(s.id) ? DATA.awning.open : DATA.awning.shut;
      const a = angle.get(s.id);
      if (a !== goal) {
        const d = goal - a;
        const stepA = DATA.awning.speed * dt;
        angle.set(s.id, Math.abs(d) <= stepA ? goal : a + Math.sign(d) * stepA);
        moved = true;
      }
    }
    if (moved) writeFlaps();
    // the clock: every step while he is near enough to see the gears turn; farther off, once a minute (the hands
    // always show the time — the tower stands over the roofs and is seen from far down the Strip and the road)
    const h = him();
    if (meshes.clock && now) {
      const near = h && Math.hypot(h.x - clockAt.x, h.z - clockAt.z) < DATA.clock.gearsWithin;
      const minute = `${hourKey(now)}:${now.getMinutes()}`;
      if (near || minute !== handsAt) {
        handsAt = minute;
        writeClock(now, armAt(strikeT < 0 ? -1 : strikeT / DATA.clock.strikeSeconds));
      }
    }
  }

  // ---------------------------------------------------------------- update: the clockwork, the people, the calls
  function update(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt) || !site) return;
    if (!meshes) buildMeshes();
    step(dt);
    // a bench he sits on is not offered to E again while he sits on it (its prompt, "sit on the bench", would be
    // shown to a seated man and answered with a refusal); it is on again the moment he is up, by whatever road
    const seat = ctx.seated?.() ?? null;
    for (const b of benches) b.off = seat !== null && b.seat === seat;
    const p = him();
    rankClock += dt;
    if (rankClock >= DATA.figures.rerank) {
      rankClock = 0;
      chosen = choose(p);
      // the nearest of those chosen but not yet made: made now (one a frame)
      const missing = [...chosen].filter((id) => !people.get(id).p);
      if (missing.length) {
        missing.sort((a, b) => Math.hypot(people.get(a).at.x - p.x, people.get(a).at.z - p.z) - Math.hypot(people.get(b).at.x - p.x, people.get(b).at.z - p.z));
        make(people.get(missing[0]));
        rankClock = DATA.figures.rerank; // (and the next one on the next frame)
      }
      applyShown();
    }
    const at = p ? { x: p.x, z: p.z } : null;
    for (const e of people.values()) if (e.p?.shown) e.p.update(dt, at);
    maybeHail(dt, p);
  }

  // ---------------------------------------------------------------- the talks
  let talking = false;
  const voice = (name, fig) => (who, on) => {
    if (who === name) fig?.say?.(on);
  };
  async function talkWith(fig, name, script) {
    talking = true;
    try {
      const run = () => ctx.runTalk(script, { onVoice: voice(name, fig) });
      return ctx.talkTo ? await ctx.talkTo(fig, run) : await run();
    } finally {
      talking = false;
      if (pinned) {
        pinned = null;
        rankClock = Infinity;
      }
    }
  }
  // a bite: coins, then HP at once (never past full) → 'ate' | 'hale' | 'short'
  function eatBite(row) {
    const paid = ctx.state.spendCoins(row.bite.price);
    if (!paid?.ok) return 'short';
    const p = ctx.player;
    const hale = p.hp >= p.maxHp - 0.01;
    p.hp = Math.min(p.maxHp, p.hp + DATA.heal);
    p.onHpChange?.(p.hp, p.maxHp);
    ctx.state.commit('martia');
    return hale ? 'hale' : 'ate';
  }
  // the loaf (RULINGS R19): refused at the cap; paid; one loaf more in the larder; saved → { full } | { short } | { n }
  function layInLoaf() {
    const s = ctx.state.getState();
    if ((Number(s?.chest?.loaves) || 0) >= DATA.loaf.cap) return { full: true };
    if (!ctx.state.spendCoins(DATA.loaf.price).ok) return { short: true };
    s.chest.loaves = (Number(s.chest.loaves) || 0) + 1;
    ctx.state.commit('martia');
    return { n: s.chest.loaves };
  }
  function foodTalk(id) {
    const row = DATA.stalls[id];
    const fig = bring(id);
    const name = row.holder.name;
    const baker = id === DATA.baker;
    return talkWith(fig, name, async (t) => {
      const replies = [{ text: row.bite.text, price: row.bite.price }];
      if (baker) replies.push({ text: row.loafReply, price: DATA.loaf.price });
      replies.push(DATA.words.notNow);
      // (deliberate: no priced reply is lit by default, so a quick E buys nothing — RULINGS R43, review 4-2)
      const pick = await t.say(name, lineFor([row.greet, row.greetAlt], hourOf(readClock())), { replies, deliberate: true });
      if (pick === 0) {
        const how = eatBite(row);
        if (how === 'short') await t.say(name, DATA.words.short);
        else await t.say(name, how === 'hale' ? row.hale : row.eat, { narrate: true });
      } else if (baker && pick === 1) {
        const r = layInLoaf();
        if (r.full) await t.say(name, row.larderFull);
        else if (r.short) await t.say(name, DATA.words.short);
        else await t.say(name, fill(row.loafLaid, { n: r.n, cap: DATA.loaf.cap }));
      }
    });
  }
  function goodsTalk(id) {
    const row = DATA.stalls[id];
    const fig = bring(id);
    const name = row.holder.name;
    return talkWith(fig, name, async (t) => {
      await t.say(name, row.look, { replies: [DATA.words.notToday] });
      await t.say(name, row.bye);
    });
  }
  function guardTalk(gid) {
    const g = DATA.guards[gid];
    const fig = bring(`guard-${gid}`);
    return talkWith(fig, g.name, async (t) => {
      if (g.tellsRule && !ctx.state.hasMet?.('martia:stalls-guard')) {
        await t.say(g.name, DATA.words.rule, { replies: [DATA.words.understood] });
        ctx.state.meet?.('martia:stalls-guard');
        ctx.state.commit('martia');
        return;
      }
      const now = readClock();
      const night = isNight(now) && fitsHour(g.night, hourOf(now)); // (a night line said only in its own hours: hours.js)
      await t.say(g.name, night ? g.night : g.day, { replies: [night ? DATA.words.goodNight : DATA.words.thanks] });
    });
  }
  function boardTalk(spot) {
    const b = DATA.boards[spot.id];
    const lines = b.lines.map((l) => fill(l, names));
    return talkWith({ x: spot.x, z: spot.z }, null, async (t) => {
      for (let i = 0; i < lines.length; i++) {
        const last = i === lines.length - 1;
        const pick = await t.say(b.who, lines[i], { replies: last ? [DATA.words.done] : [DATA.words.readOn, DATA.words.done] });
        if (pick === 1) break;
      }
    });
  }

  function interact(spot) {
    if (!site || !spot || spot.district !== 'stalls' || spots.get(spot.id) !== spot) return false;
    if (spot.off) return false;
    if (talking) return true; // (one talk at a time: the press is his, nothing else begins)
    const id = spot.id;
    if (DATA.stalls[id]) {
      (spot.kind === 'buy' ? foodTalk(id) : goodsTalk(id)).catch((e) => console.error('Martia stalls: a talk failed.', e));
      return true;
    }
    if (id.startsWith('guard-') && DATA.guards[id.slice(6)]) {
      guardTalk(id.slice(6)).catch((e) => console.error('Martia stalls: a talk failed.', e));
      return true;
    }
    if (DATA.boards[id]) {
      boardTalk(spot).catch((e) => console.error('Martia stalls: a talk failed.', e));
      return true;
    }
    if (id === 'city-board') {
      ctx.openPanel('board');
      return true;
    }
    if (spot.kind === 'sit' && spot.seat) {
      if (!ctx.sitDown(spot.seat)) ctx.toast?.(DATA.words.benchTaken);
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- cut short; the save; the test world's verbs
  function abort(reason) {
    // nothing of his is held here (a purchase is whole the moment he picks it): no coins to give back, no timer
    const seat = ctx.seated?.();
    if (reason !== 'stood' && seat && [...spots.values()].some((s) => s.seat === seat)) ctx.standUp?.();
    strikeT = -1;
    for (const e of people.values()) e.p?.turnBack?.();
    rankClock = Infinity;
  }
  function vet(section) {
    return !!section && typeof section === 'object' && !Array.isArray(section) && Object.keys(section).length === 0;
  }
  function dispose() {
    for (const e of people.values()) {
      e.p?.dispose?.();
      e.p = null;
    }
    if (meshes) {
      for (const m of [meshes.flaps, meshes.lanterns, meshes.clock]) {
        if (!m) continue;
        m.mesh.parent?.remove(m.mesh);
        m.mesh.geometry.dispose();
      }
      for (const mat of meshes.materials) mat.dispose();
      meshes = null;
    }
  }
  // where `strip go <word>` sets him: gate | clock | north | a stall's id | a ware | a holder's name | "baker"
  function travel(word) {
    const w = String(word ?? '').toLowerCase();
    const marks = site?.marks ?? {};
    if (['gate', 'clock', 'north'].includes(w) && marks[w]) return { ...marks[w], name: w };
    const row = stalls.find((s) => s.id === w || DATA.stalls[s.id].ware === w || DATA.stalls[s.id].holder.name.toLowerCase() === w || (w === 'baker' && s.id === DATA.baker));
    const sp = row && spots.get(row.id);
    if (!sp) return null;
    return { x: sp.x, z: sp.z, facing: row.facing + Math.PI, name: DATA.stalls[row.id].label, look: { x: row.x, z: row.z } };
  }

  return {
    id: 'stalls',
    update,
    interact,
    step,
    state: () => ({
      open: [...open].sort(),
      shut: stalls.filter((s) => !open.has(s.id)).map((s) => s.id),
      shown: shownCount(),
      made,
      strikes,
      striking: strikeT >= 0,
      hailAsks,
      hailsLet,
      askTimes: [...askTimes],
      talking,
      lantern: lit.size,
      hour: lastHour,
    }),
    abort,
    vet,
    busy: () => false,
    dispose,
    travel,
    // (for the bench and the smoke: the people as they stand — id, kind, shown, made, where)
    figures: () => [...people.values()].map((e) => ({ id: e.id, kind: e.kind, gate: e.gate ?? null, made: !!e.p, shown: !!e.p?.shown, x: e.at.x, z: e.at.z })),
  };
}

// ---------------------------------------------------------------- the test world's one row (RULINGS R13)
export const COMMANDS = [
  {
    name: 'strip',
    also: ['stalls'],
    group: 'Martia',
    usage: DATA.command.usage,
    about: DATA.command.about,
    run([verb, word], game, { fail }) {
      const d = game.martia?.districts?.stalls;
      if (!d) fail('The city is not built yet: walk toward its walls, or “martia go gate”, first.');
      const v = String(verb ?? '').toLowerCase();
      if (v === 'list') {
        const st = d.state();
        return `Open now (${st.open.length}): ${st.open.join(', ')}. Shut: ${st.shut.join(', ') || 'none'}.`;
      }
      if (v !== 'go') fail(`Use: ${DATA.command.usage}`);
      const to = d.travel(word ?? 'gate');
      if (!to) fail('Where? gate, clock, north, stall0…stall23, a ware (pies, bread, cheese, rope…) or baker.');
      // off a bench first, if he sat on one: through the glue's own standUp (game.martia is the DOOR in the test
      // world, which has no ctx; its glue has). Left seated, the glue's next update would stand him up again at
      // the bench's stand point and undo the move.
      (game.martia?.glue ?? game.martia)?.ctx?.standUp?.();
      game.moveTo(to.x, to.z);
      if (to.look) game.face?.(to.look.x, to.look.z);
      else game.face?.(to.x + Math.sin(to.facing), to.z + Math.cos(to.facing));
      return `He stands at ${to.name}.`;
    },
  },
];

export { DATA };
