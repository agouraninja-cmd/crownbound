import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bakeDeep, makeRng, tone, paint, hull } from '../meshUtils.js';
import {
  wall, course, doorLeaf, desk, lantern, flowerPot, banner, battlements, stoneTone,
  SAND, SAND_LIGHT, SAND_DARK, PAVING, PAVING_DARK, TERRACOTTA, TERRACOTTA_DARK, COPPER, OPENING, OAK, OAK_DARK, BRASS, CLOTH_TEAL, CLOTH_GOLD,
} from './stone.js';
import { createBoard } from '../../school/board.js';
import { createSign } from './signs.js';
import { createPerson, lookFor, personSeed } from '../peaks/people.js';
import { easel, stool as propStool, table as propTable, cabinet, shelf, rug, rack, bench as propBench } from '../peaks/props.js';
import { buildMan, createManAnimator, MAN } from '../../folk/man.js';
import { buildWoman, createWomanAnimator, FIGURE } from '../../folk/figure.js';
import { createChores } from '../../folk/chores.js';
import { skinFigure } from '../../folk/skin.js';
import { ROOMS } from '../../school/catalogue.js';
import { CONFIG } from '../../state/config.js';
import { sfx } from '../../ui/audio.js';
import { daylight } from '../daylight.js';

// THE GREAT THEATER of Highstrand Commons — the Hall of the Arts (the catalogue's hall `theater`).
// The owner: "Create a big theater that occasionally will host live performances or plays or talent shows."
//
// buildTheater({ floors, origin: { x, z, y }, clock, light }) → the hall shape of cshall.js —
//   { group, colliders, boxes, rooms, classrooms, spots, lights, update(dt, playerPos, opts), places }
// and more: { teachers, people, shows, signs, lampFor(playerPos), stats, dispose() }.
//
// Its LOCAL frame (THEATER below) is x 0..30 east, z 0..20 south, the pad's top at y 0; world = origin + local,
// with no turn. The FRONT faces +x: a portico of six columns (x 28.25..30) before the doors in the facade
// (x = 28). Inside, from the front: the FOYER (ground floor, 0.3) with a grand stair up the middle to the
// LANDING (4.5), from which doors lead north into the ART STUDIO, south into the MUSIC ROOM and west onto the
// BALCONY; through two doors at the foyer's far corners, the HOUSE — six raked rows of seats (and two more on the
// balcony over the back ones) facing west to the STAGE: a proscenium arch, a curtain that opens and shuts, an
// apron before it, wings either side, a fly tower over it with its backdrops, and a lighting gallery up a stair
// in the south wing. "The Stage" room (the catalogue's ibarguen) IS the stage: its desks are six front-row seats,
// its board hangs on the arch's north pier, its stations are on the stage itself.
//
// THE SHOWS (CONFIG.theater): by the player's own clock, evenings every day and matinees at the weekend; between
// them the stage is dark under its ghost light, and now and then two of the play's cast rehearse. `shows`:
//   now()      → the sitting on now: { show, id, title, kind, what, at: Date, until: Date, manual } | null
//   next()     → the next sitting to come: { show, id, title, kind, what, at: Date, when: 'Tonight at 7' } | null
//   start(id)  → start a show now (its id, or its kind): the test world's `show <id>` · stop() → end it
//   caption()  → what is being said on the stage: { who, name, text, sing, rehearsal } | null
//   playbill() → { title, lines } for the playbill's card (the spot `playbill` carries it as spot.playbill())
//   mode()     → 'show' | 'rehearsal' | 'dark'
// Watching pays nothing; nothing about a show is saved.

const HALF = Math.PI / 2;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- the plan, in the theater's own frame ----------
export const THEATER = {
  w: 30,
  d: 20,
  F0: 0.3, // the ground floor: the foyer, the house's aisles
  STAGE: 1.3, // the stage and the apron
  F1: 4.5, // the upper floor: the studio, the music room, the landing, the balcony's back walk
  west: 0.5, // inner faces of the outer walls
  north: 0.5,
  south: 19.5,
  prosc: { x0: 8.75, x1: 9.25, z0: 4, z1: 16, top: 7.4 }, // the arch's wall and its opening
  apron: { x0: 9.25, x1: 10.5, z0: 3.2, z1: 16.8 },
  rows: { n: 6, x0: 12, depth: 1.1, rise: 0.2, z0: 2.0, z1: 18.0, aisle: [9.3, 10.7] },
  balcony: [
    { x0: 14.8, x1: 16.1, y: 3.9 },
    { x0: 16.1, x1: 17.4, y: 4.2 },
    { x0: 17.4, x1: 18.6, y: 4.5 }, // the walk behind the seats, level with the landing
  ],
  house: { x0: 18.6, x1: 19.1 }, // the wall between the house and the foyer
  front: { x0: 27.75, x1: 28.25 }, // the facade
  stair: { x0: 20.6, x1: 27.0, z0: 8.6, z1: 11.4 }, // the grand stair: 4.5 at x0, 0.3 at x1
  landing: { x0: 19.1, x1: 20.6, z0: 8.55, z1: 11.45 },
  studio: { x0: 19.1, x1: 27.75, z0: 0.5, z1: 8.25 },
  music: { x0: 19.1, x1: 27.75, z0: 11.75, z1: 19.5 },
  gallery: { x0: 0.5, x1: 3.0, z0: 16.6, z1: 19.5, y: 4.3, stair: { x0: 3.0, x1: 7.4, z0: 18.4, z1: 19.5 } },
  heights: { tower: 16, house: 11.2, front: 8.9, ceilingHouse: 10.6, ceilingFront: 8.3 },
};
const T = THEATER;

// the marks on the stage (local x, z), named as the audience sees them: left is +z, right is −z
export const MARKS = {
  center: [5.8, 10],
  left: [5.8, 13.0],
  right: [5.8, 7.0],
  'center-left': [5.8, 11.5],
  'center-right': [5.8, 8.5],
  'far-left': [5.8, 15.0],
  'far-right': [5.8, 5.0],
  upcenter: [4.4, 10],
  back: [3.6, 10],
  'back-left': [3.6, 13.2],
  'back-right': [3.6, 6.8],
  front: [9.85, 10],
  'front-left': [9.85, 12.0],
  'front-right': [9.85, 8.0],
  'front-far-left': [9.85, 14.4],
  'front-far-right': [9.85, 5.6],
  'ring-1': [4.4, 10],
  'ring-2': [5.8, 11.5],
  'ring-3': [7.2, 10],
  'ring-4': [5.8, 8.5],
  'wing-left': [5.2, 17.9],
  'wing-right': [5.2, 2.1],
};
// where the stage is (the bench's "nobody leaves the stage")
export const STAGE_BOUNDS = { x0: T.west, x1: T.apron.x1, z0: T.north, z1: T.south };
const STAGE_FACE = { audience: HALF, back: -HALF, left: 0, right: Math.PI };

// the theater's cloth: the Commons' teal and gold
const COLORS = { primary: CLOTH_TEAL, accent: CLOTH_GOLD };
const VELVET = 0x8c2430;
const VELVET_DARK = 0x6a1a24;
const GILT = 0xd2a64a;
const PLANK = 0x6e4c31;

// ====================================================================
// THE SHOWS: a pure timetable and timeline (the bench drives these in plain node)
// ====================================================================

// A show's acts laid end to end: who does what when, the curtain's cues, the captions and the music.
export function compileShow(show) {
  const castIds = Object.keys(show.cast ?? {});
  const acts = [];
  const all = [];
  let t0 = 0;
  for (const act of show.acts ?? []) {
    const len = act.len ?? Math.max(4, ...act.beats.map((b) => b.t + 3));
    acts.push({ name: act.name, backdrop: act.backdrop ?? null, props: act.props ?? {}, t0, len });
    act.beats.forEach((b, k) => all.push({ ...b, t: t0 + b.t, act: acts.length - 1, k }));
    t0 += len;
  }
  all.sort((a, b) => a.t - b.t || a.act - b.act || a.k - b.k);
  const per = Object.fromEntries(castIds.map((id) => [id, []]));
  const captions = [];
  const curtain = [];
  const sounds = [];
  for (const b of all) {
    const whos = b.who === 'all' ? castIds : Array.isArray(b.who) ? b.who : b.who ? [b.who] : [];
    if (b.say) captions.push({ t: b.t, who: typeof b.who === 'string' && b.who !== 'all' ? b.who : null, text: b.say, sing: !!b.sing, act: b.act });
    if (b.curtain) curtain.push({ t: b.t, open: b.curtain === 'open' });
    if (b.tune) sounds.push({ t: b.t, tune: b.tune });
    if (b.applause) sounds.push({ t: b.t, applause: true });
    whos.forEach((w, i) => {
      const pick = (v) => (Array.isArray(v) ? v[i] : v);
      const step = { t: b.t };
      for (const key of ['at', 'enter', 'to', 'exit', 'face']) if (key in b) step[key] = pick(b[key]);
      if ('do' in b) step.do = pick(b.do);
      if (b.hide) step.hide = true;
      if (b.bow) step.bow = true;
      if (Object.keys(step).length > 1 && per[w]) per[w].push(step);
    });
  }
  // a caption holds until the next is said, its own reading time, or the end of its act
  captions.forEach((c, i) => {
    const next = captions[i + 1]?.t ?? Infinity;
    const actEnd = acts[c.act].t0 + acts[c.act].len;
    c.until = Math.min(next, actEnd, c.t + Math.max(2.6, 1.3 + c.text.length * 0.062));
  });
  const cycle = t0;
  const minutes = show.minutes ?? CONFIG.theater?.sitting ?? 8;
  const cycles = Math.max(1, Math.round((minutes * 60) / Math.max(1, cycle)));
  return { show, acts, per, captions, curtain, sounds, castIds, cycle, cycles, length: cycle * cycles };
}

// one performer's place at time tau (seconds into the cycle): replayed from the cycle's start, so a game opened
// mid-show finds everyone where they should be
export function performerAt(steps, tau, pace = CONFIG.theater?.pace ?? 1.25, marks = MARKS) {
  const mark = (m) => (Array.isArray(m) ? m : marks[m] ?? null);
  let shown = false;
  let pos = null;
  let move = null;
  let face = 'audience';
  let chore = null;
  let bowAt = -1e9;
  const posAt = (t) => {
    if (!move) return pos;
    const u = clamp(((t - move.t0) * pace) / move.dist, 0, 1);
    return [move.from[0] + (move.to[0] - move.from[0]) * u, move.from[1] + (move.to[1] - move.from[1]) * u];
  };
  for (const s of steps) {
    if (s.t > tau) break;
    if (move && ((s.t - move.t0) * pace) / move.dist >= 1 && move.exit) {
      shown = false;
      move = null;
    }
    if (s.at || s.enter) {
      pos = mark(s.at ?? s.enter) ?? pos;
      move = null;
      shown = true;
    }
    if (s.to || s.exit) {
      const to = mark(s.to ?? s.exit);
      if (to) {
        const from = posAt(s.t) ?? to;
        pos = from;
        move = { from, to, t0: s.t, dist: Math.max(1e-3, Math.hypot(to[0] - from[0], to[1] - from[1])), exit: !!s.exit };
        shown = true;
      }
    }
    if (s.hide) {
      shown = false;
      move = null;
    }
    if ('face' in s) face = s.face;
    if ('do' in s) chore = s.do;
    if (s.bow) bowAt = s.t;
  }
  let walking = false;
  let dir = null;
  if (move) {
    const u = ((tau - move.t0) * pace) / move.dist;
    if (u >= 1) {
      pos = move.to;
      if (move.exit) shown = false;
    } else {
      walking = true;
      pos = posAt(tau);
      dir = [move.to[0] - move.from[0], move.to[1] - move.from[1]];
    }
  }
  const since = tau - bowAt;
  const bow = since >= 0 && since < 2.2 ? Math.sin((Math.PI * since) / 2.2) * 0.75 : 0;
  return { shown: shown && !!pos, x: pos?.[0] ?? 0, z: pos?.[1] ?? 0, walking, dir, face, chore, bow };
}

// how far open the curtain is at tau (0 shut … 1 open): it travels a full width in about 2.4 s
export function curtainAt(cues, tau, speed = 1 / 2.4) {
  const step = (v, target, d) => (v < target ? Math.min(target, v + d) : Math.max(target, v - d));
  let v = 0;
  let target = 0;
  let t = 0;
  for (const c of cues) {
    if (c.t > tau) break;
    v = step(v, target, (c.t - t) * speed);
    t = c.t;
    target = c.open ? 1 : 0;
  }
  return step(v, target, (tau - t) * speed);
}

export function captionAt(compiled, tau) {
  for (let i = compiled.captions.length - 1; i >= 0; i--) {
    const c = compiled.captions[i];
    if (c.t <= tau) return tau < c.until ? c : null;
  }
  return null;
}
export const actAt = (compiled, tau) => compiled.acts.findIndex((a) => tau >= a.t0 && tau < a.t0 + a.len);

// every sitting of the programme on the local day of `date`: { show, at, until }
export function sittingsOn(date, shows = CONFIG.theater.shows, compiled = null) {
  const out = [];
  const day = date.getDay();
  for (const show of shows) {
    const len = (compiled?.[show.id] ?? compileShow(show)).length;
    for (const slot of [{ days: show.days, hour: show.hour }, ...(show.also ?? [])]) {
      if (!(slot.days ?? []).includes(day)) continue;
      for (const h of [].concat(slot.hour ?? [])) {
        const at = new Date(date.getFullYear(), date.getMonth(), date.getDate(), Math.floor(h), Math.round((h % 1) * 60), 0, 0);
        out.push({ show, at, until: new Date(at.getTime() + len * 1000) });
      }
    }
  }
  return out.sort((a, b) => a.at - b.at);
}
export function sittingAt(date, shows = CONFIG.theater.shows, compiled = null) {
  const yesterday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1, 12);
  const list = [...sittingsOn(yesterday, shows, compiled), ...sittingsOn(date, shows, compiled)];
  return list.find((s) => s.at <= date && date < s.until) ?? null;
}
export function nextSitting(date, shows = CONFIG.theater.shows, compiled = null) {
  for (let d = 0; d < 8; d++) {
    const day = new Date(date.getFullYear(), date.getMonth(), date.getDate() + d, 12);
    const s = sittingsOn(day, shows, compiled).find((x) => x.at > date);
    if (s) return s;
  }
  return null;
}

// "7 PM", "7:30 PM", "2 PM"
export function clockWords(date) {
  const h = date.getHours();
  const m = date.getMinutes();
  const h12 = h % 12 || 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
}
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// "Tonight at 7" · "Today at 2" · "Tomorrow at 7" · "Saturday at 2"
export function whenWords(at, now) {
  const dayOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((dayOf(at) - dayOf(now)) / 86400000);
  const h12 = at.getHours() % 12 || 12;
  const m = at.getMinutes();
  const time = `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
  if (days === 0) return `${at.getHours() >= 17 ? 'Tonight' : 'Today'} at ${time}`;
  if (days === 1) return `Tomorrow at ${time}`;
  return `${DAYS[at.getDay()]} at ${time}`;
}
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// ====================================================================
// THE BUILDING
// ====================================================================

const GLOW_SEEN = { toneMapped: false };
// geometry gathered and folded into one unlit mesh, its brightness set as a whole (material.color)
function glowBatch(name) {
  const geos = [];
  return {
    add(geo, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0 } = {}) {
      const g = paint(geo.index ? geo.toNonIndexed() : geo.clone(), color);
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'color') g.deleteAttribute(k);
      geos.push(g);
    },
    build() {
      if (!geos.length) return null;
      const m = new THREE.Mesh(mergeGeometries(geos, false), new THREE.MeshBasicMaterial({ vertexColors: true, ...GLOW_SEEN }));
      m.name = `theater:${name}`;
      m.material.userData.own = true;
      return m;
    },
  };
}
// light poured on the stage: additive and soft (beams from above, pools on the boards)
function lightMat(color, opacity) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  m.userData.own = true;
  m.userData.opacity = opacity;
  return m;
}

// the parts the people's figures come with that nobody on a stage needs (people.js unburden)
function unburden(rig, woman) {
  const spare = woman ? [rig.lapCloth, rig.lapFall, rig.bundle, rig.pod, rig.rush, ...(rig.thread ?? [])] : [rig.leggett, rig.handful, rig.rod, rig.hook, rig.shouldered];
  for (const o of spare) o?.parent?.remove(o);
}
const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm };
const MAN_D = { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm };
// the players' skin: the people's, lit a little more by the stage's light (their own colours, glowing: stageGlow)
const stageGlow = { value: 0 };
const PERFORMER_SKIN = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
PERFORMER_SKIN.name = 'theater-performers';
PERFORMER_SKIN.onBeforeCompile = (shader) => {
  shader.uniforms.stageGlow = stageGlow;
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform float stageGlow;')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * stageGlow;');
};
PERFORMER_SKIN.customProgramCacheKey = () => 'theater-performers';

export function buildTheater({ floors = null, origin = { x: 0, z: 0, y: 0 }, clock = () => new Date(), light = false } = {}) {
  const O = { x: origin.x ?? 0, y: origin.y ?? 0, z: origin.z ?? 0 };
  const X = (x) => O.x + x;
  const Y = (y) => O.y + y;
  const Z = (z) => O.z + z;
  const rng = makeRng(7151); // the theater's own run of chance (never the campus's)

  const group = new THREE.Group();
  group.name = 'theater';
  const shell = new THREE.Group(); // walls, floors, roofs: baked
  shell.name = 'theater:shell';
  const furn = new THREE.Group(); // what is inside: baked, drawn only from near
  furn.name = 'theater:furnishing';
  const stage = new THREE.Group(); // what moves on the stage: the curtain, the backdrops, the set, the performers
  stage.name = 'theater:stage';
  for (const g of [shell, furn, stage]) {
    g.position.set(O.x, O.y, O.z);
    group.add(g);
  }
  const live = new THREE.Group(); // the boards, in the world's own frame (classroom.js reads a board where it stands)
  live.name = 'theater:boards';
  group.add(live);

  const colliders = [];
  const boxes = [];
  const rooms = [];
  const spots = [];
  const places = {};
  const lights = [];
  const signs = [];

  // ---------- helpers, local in, world out ----------
  const rect = (x0, x1, z0, z1) => ({ minX: X(Math.min(x0, x1)), maxX: X(Math.max(x0, x1)), minZ: Z(Math.min(z0, z1)), maxZ: Z(Math.max(z0, z1)) });
  const solid = (x0, x1, z0, z1, y0, y1) => {
    const c = { ...rect(x0, x1, z0, z1), y0: Y(y0), y1: Y(y1) };
    colliders.push(c);
    return c;
  };
  const post = (x, z, r, y0, y1) => {
    const c = { x: X(x), z: Z(z), r, y0: Y(y0), y1: Y(y1) };
    colliders.push(c);
    return c;
  };
  const sight = (b) => boxes.push({ minX: X(b.minX), maxX: X(b.maxX), minY: Y(b.minY), maxY: Y(b.maxY), minZ: Z(b.minZ), maxZ: Z(b.maxZ) });
  const walkable = []; // every slab and ramp, local (the bench's)
  const slab = (x0, x1, z0, z1, y) => {
    walkable.push({ kind: 'slab', x0, x1, z0, z1, y });
    floors?.slab({ ...rect(x0, x1, z0, z1), y: Y(y) });
  };
  // a ramp: yLow at the LOW-COORDINATE end of `axis` (floors.js), whichever is higher
  const ramp = (x0, x1, z0, z1, axis, y0, y1) => {
    walkable.push({ kind: 'ramp', x0, x1, z0, z1, axis, y0, y1 });
    floors?.ramp({ ...rect(x0, x1, z0, z1), axis, y0: Y(y0), y1: Y(y1) });
  };
  const walls = (opts, { collide = true } = {}) => {
    const laid = wall(shell, { rng, t: 0.5, color: 0xba8555, ...opts });
    for (const b of laid) {
      sight(b);
      if (collide) solid(b.minX, b.maxX, b.minZ, b.maxZ, b.minY, b.maxY);
    }
    return laid;
  };
  const room = (id, x0, x1, z0, z1, minY, maxY, ceilY, dist = 3.4) => rooms.push({ id: `theater:${id}`, ...rect(x0, x1, z0, z1), minY: Y(minY), maxY: Y(maxY), ceilY: Y(ceilY), dist });
  const W = (x, y, z) => ({ x: X(x), y: Y(y), z: Z(z) });
  // a stair's side, felt by whoever stands lower than its treads (never by one on it): stepped colliders along it
  //   axis: the stair's own; at0..at1: the strip across it; c0..c1 along; yAt(c) the tread there; base the floor under
  const cheek = (axis, at0, at1, c0, c1, yAt, base) => {
    const n = Math.max(1, Math.ceil(Math.abs(c1 - c0) / 0.4));
    for (let i = 0; i < n; i++) {
      const a = c0 + ((c1 - c0) * i) / n;
      const b = c0 + ((c1 - c0) * (i + 1)) / n;
      const low = Math.min(yAt(a), yAt(b));
      if (low - 0.05 <= base + 0.35) continue; // no higher than a step: walked up
      if (axis === 'x') solid(a, b, at0, at1, base - 0.3, low + 0.25);
      else solid(at0, at1, a, b, base - 0.3, low + 0.25);
    }
  };
  // treads from (lowC, yLow) to (highC, yHigh) along axis, a0..a1 across, solid down to `base`
  const treads = (g, { axis, lowC, highC, yLow, yHigh, a0, a1, n, base, color = SAND_LIGHT }) => {
    for (let i = 0; i < n; i++) {
      const c0 = lowC + ((highC - lowC) * i) / n;
      const c1 = lowC + ((highC - lowC) * (i + 1)) / n;
      const top = yLow + ((yHigh - yLow) * (i + 0.5)) / n;
      const len = Math.abs(c1 - c0) + 0.01;
      const mid = (c0 + c1) / 2;
      const col = stoneTone(rng, color, 0.03);
      if (axis === 'x') g.add(mesh(box(len, top - base, a1 - a0), col, { x: mid, y: (top + base) / 2, z: (a0 + a1) / 2 }));
      else g.add(mesh(box(a1 - a0, top - base, len), col, { x: (a0 + a1) / 2, y: (top + base) / 2, z: mid }));
    }
  };

  const H = T.heights;
  const F0 = T.F0;
  const S = T.STAGE;
  const F1 = T.F1;

  // ====================================================================
  // the shell: walls
  // ====================================================================
  // west wall (behind the stage) and the fly tower's sides, the house's, the front block's
  walls({ axis: 'z', at: 0.25, from: 0, to: 20, y0: 0, y1: H.tower, ring: false });
  for (const z of [0.25, 19.75]) {
    walls({ axis: 'x', at: z, from: 0.5, to: T.prosc.x1, y0: 0, y1: H.tower, ring: false });
    walls({ axis: 'x', at: z, from: T.prosc.x1, to: T.house.x1, y0: 0, y1: H.house, ring: false });
    walls({ axis: 'x', at: z, from: T.house.x1, to: T.front.x1, y0: 0, y1: H.front, ring: false });
  }
  // the proscenium: the arch's wall, its opening from the stage up
  walls({ axis: 'z', at: (T.prosc.x0 + T.prosc.x1) / 2, from: 0.5, to: 19.5, y0: 0, y1: H.tower, openings: [{ a0: T.prosc.z0, a1: T.prosc.z1, b0: S, b1: T.prosc.top }], ring: false });
  // the house wall: two doors at its foot (the side aisles), one up at the balcony
  walls({
    axis: 'z', at: (T.house.x0 + T.house.x1) / 2, from: 0.5, to: 19.5, y0: 0, y1: H.house,
    openings: [
      { a0: 0.6, a1: 1.9, b0: F0, b1: 3.0, arch: true },
      { a0: 18.1, a1: 19.4, b0: F0, b1: 3.0, arch: true },
      { a0: 9.3, a1: 10.7, b0: F1, b1: 6.9, arch: true },
    ],
  });
  // the facade: the great door and two smaller either side
  walls({
    axis: 'z', at: 28.0, from: 0, to: 20, y0: 0, y1: H.front,
    openings: [
      { a0: 8.8, a1: 11.2, b0: F0, b1: 3.8, arch: true },
      { a0: 3.9, a1: 5.5, b0: F0, b1: 3.0, arch: true },
      { a0: 14.5, a1: 16.1, b0: F0, b1: 3.0, arch: true },
    ],
  });
  // upstairs: the partitions between the landing's stairwell and the two rooms, each with its door
  for (const z of [8.4, 11.6]) {
    walls({ axis: 'x', at: z, from: T.house.x1, to: T.front.x0, y0: 4.2, y1: H.front, t: 0.3, openings: [{ a0: 19.4, a1: 20.5, b0: F1, b1: 6.9, arch: true }] });
    shell.add(mesh(box(T.front.x0 - T.stair.x0, 0.3, 0.42), SAND_DARK, { x: (T.front.x0 + T.stair.x0) / 2, y: 4.05, z })); // the beam it stands on
  }

  // ---------- floors ----------
  // the pad's step up to the portico and the foyer; the foyer; the stage; the apron; the aisles; the rows
  shell.add(mesh(box(1.75, F0, 20), PAVING, { x: 29.125, y: F0 / 2, z: 10 })); // the portico's floor
  shell.add(mesh(box(0.35, 0.15, 19), PAVING_DARK, { x: 30.15 - 0.35, y: 0.075, z: 10 })); // a step before it
  slab(T.front.x0 - 0.01, 30, 0, 20, F0);
  slab(T.house.x1 - 0.01, T.front.x0 + 0.01, 0.5, 19.5, F0); // the foyer
  shell.add(mesh(box(T.front.x0 - T.house.x1, F0, 19), PAVING, { x: (T.front.x0 + T.house.x1) / 2, y: F0 / 2, z: 10 }));
  slab(T.front.x0 - 0.01, T.front.x1 + 0.01, 8.8, 11.2, F0); // the thresholds
  slab(T.front.x0 - 0.01, T.front.x1 + 0.01, 3.9, 5.5, F0);
  slab(T.front.x0 - 0.01, T.front.x1 + 0.01, 14.5, 16.1, F0);
  slab(T.house.x0 - 0.01, T.house.x1 + 0.01, 0.6, 1.9, F0);
  slab(T.house.x0 - 0.01, T.house.x1 + 0.01, 18.1, 19.4, F0);
  // the stage, its boards, and the apron
  shell.add(mesh(box(T.prosc.x1 - 0.5, S, 19), OAK_DARK, { x: (T.prosc.x1 + 0.5) / 2, y: S / 2 - 0.02, z: 10 }));
  for (let i = 0; i < 16; i++) shell.add(mesh(box(T.prosc.x1 - 0.55, 0.02, 1.15), tone(PLANK, 0.94 + (i % 3) * 0.05), { x: (T.prosc.x1 + 0.5) / 2, y: S - 0.005, z: 0.5 + 0.6 + i * 1.19, shadow: false }));
  slab(0.5, T.prosc.x0, 0.5, 19.5, S);
  slab(T.prosc.x0 - 0.01, T.prosc.x1 + 0.01, T.prosc.z0, T.prosc.z1, S);
  shell.add(mesh(box(T.apron.x1 - T.apron.x0, S, T.apron.z1 - T.apron.z0), OAK_DARK, { x: (T.apron.x0 + T.apron.x1) / 2, y: S / 2 - 0.02, z: 10 }));
  shell.add(mesh(box(T.apron.x1 - T.apron.x0 - 0.05, 0.02, T.apron.z1 - T.apron.z0 - 0.05), PLANK, { x: (T.apron.x0 + T.apron.x1) / 2, y: S - 0.005, z: 10, shadow: false }));
  shell.add(mesh(box(0.08, 0.12, T.apron.z1 - T.apron.z0), GILT, { x: T.apron.x1 + 0.02, y: S - 0.08, z: 10 })); // its gilded lip
  slab(T.apron.x0 - 0.01, T.apron.x1, T.apron.z0, T.apron.z1, S);
  // the apron's front, felt from the floor
  solid(T.apron.x1 - 0.12, T.apron.x1 + 0.04, T.apron.z0, T.apron.z1, -0.2, S + 0.25);
  // the floor of the house: before the arch's piers, the cross aisle, the two side aisles
  shell.add(mesh(box(T.house.x0 - T.prosc.x1, F0, 19), PAVING_DARK, { x: (T.house.x0 + T.prosc.x1) / 2, y: F0 / 2, z: 10 }));
  slab(T.prosc.x1 - 0.01, T.apron.x1 + 0.01, 0.5, T.apron.z0, F0);
  slab(T.prosc.x1 - 0.01, T.apron.x1 + 0.01, T.apron.z1, 19.5, F0);
  slab(T.apron.x1, T.rows.x0 + 0.01, 0.5, 19.5, F0); // the cross aisle
  slab(T.rows.x0, T.house.x0 + 0.01, 0.5, T.rows.z0, F0); // the side aisles
  slab(T.rows.x0, T.house.x0 + 0.01, T.rows.z1, 19.5, F0);
  shell.add(mesh(box(T.house.x0 - T.apron.x1 - 0.05, 0.02, 18.9), 0x7a3a34, { x: (T.house.x0 + T.apron.x1) / 2, y: F0 + 0.01, z: 10, shadow: false })); // the house's carpet
  // the stairs up onto the apron, at its two ends (rising toward the middle)
  for (const [z0, z1, up] of [[1.9, T.apron.z0, 1], [T.apron.z1, 18.1, -1]]) {
    const lowC = up > 0 ? z0 : z1;
    const highC = up > 0 ? z1 : z0;
    treads(shell, { axis: 'z', lowC, highC, yLow: F0, yHigh: S, a0: 9.4, a1: 10.4, n: 4, base: 0, color: OAK });
    ramp(9.4, 10.4, z0, z1, 'z', up > 0 ? F0 : S, up > 0 ? S : F0);
    const yAt = (c) => F0 + ((S - F0) * (c - lowC)) / (highC - lowC);
    cheek('z', 10.4, 10.55, z0, z1, yAt, F0);
    shell.add(mesh(box(0.12, 0.9, Math.abs(z1 - z0)), BRASS, { x: 10.42, y: (F0 + S) / 2 + 0.5, z: (z0 + z1) / 2, shadow: false })); // a handrail
  }
  // the rows: six tiers, each a step up from the last, the full width between the side aisles
  const rowY = (r) => F0 + T.rows.rise * (r + 1);
  const rowX = (r) => [T.rows.x0 + T.rows.depth * r, T.rows.x0 + T.rows.depth * (r + 1)];
  for (let r = 0; r < T.rows.n; r++) {
    const [x0, x1] = rowX(r);
    const y = rowY(r);
    shell.add(mesh(box(x1 - x0, y, T.rows.z1 - T.rows.z0), stoneTone(rng, 0x8a4a3c, 0.03), { x: (x0 + x1) / 2, y: y / 2, z: (T.rows.z0 + T.rows.z1) / 2 }));
    shell.add(mesh(box(0.06, 0.05, T.rows.z1 - T.rows.z0), GILT, { x: x0 + 0.03, y: y - 0.02, z: 10, shadow: false })); // the nosing
    slab(x0 - 0.005, x1 + 0.005, T.rows.z0, T.rows.z1, y);
    // its sides, over the side aisles: a low wall the rows end in
    for (const z of [T.rows.z0 - 0.07, T.rows.z1 + 0.07]) {
      shell.add(mesh(box(x1 - x0 + 0.01, y + 0.45, 0.14), SAND_LIGHT, { x: (x0 + x1) / 2, y: (y + 0.45) / 2, z }));
      solid(x0, x1, z - 0.07, z + 0.07, -0.3, y + 0.45);
    }
  }
  // the balcony: three tiers over the back rows, its parapet of gilt, its underside
  for (const [i, b] of T.balcony.entries()) {
    shell.add(mesh(box(b.x1 - b.x0, b.y - 3.6, 19), stoneTone(rng, 0x8a4a3c, 0.03), { x: (b.x0 + b.x1) / 2, y: (b.y + 3.6) / 2, z: 10 }));
    if (i === 0) shell.add(mesh(box(b.x1 - b.x0 + 0.02, 0.1, 19.02), SAND_LIGHT, { x: (b.x0 + b.x1) / 2, y: 3.55, z: 10, shadow: false }));
    slab(b.x0 - 0.005, b.x1 + 0.005, 0.5, 19.5, b.y);
    sight({ minX: b.x0, maxX: b.x1, minY: 3.6, maxY: b.y, minZ: 0.5, maxZ: 19.5 });
  }
  slab(T.house.x0 - 0.01, T.house.x1 + 0.01, 9.3, 10.7, F1); // the balcony's door
  {
    const x = T.balcony[0].x0 - 0.12;
    shell.add(mesh(box(0.24, 0.95, 19), VELVET_DARK, { x, y: 3.9 + 0.475, z: 10 }));
    shell.add(mesh(box(0.34, 0.08, 19.02), GILT, { x, y: 3.9 + 0.98, z: 10 }));
    shell.add(mesh(box(0.3, 0.1, 19.02), GILT, { x, y: 3.6, z: 10 }));
    solid(x - 0.14, x + 0.14, 0.5, 19.5, 3.6, 3.9 + 1.0);
  }
  // the grand stair, from the foyer up to the landing
  {
    const s = T.stair;
    treads(shell, { axis: 'x', lowC: s.x1, highC: s.x0, yLow: F0, yHigh: F1, a0: s.z0, a1: s.z1, n: 18, base: 0, color: SAND_LIGHT });
    shell.add(mesh(box(s.x1 - s.x0 - 0.2, 0.02, 1.6), VELVET, { x: (s.x0 + s.x1) / 2, y: 0.01, z: 10, shadow: false })); // (under)
    ramp(s.x0, s.x1, s.z0, s.z1, 'x', F1, F0);
    const yAt = (c) => F1 + ((F0 - F1) * (c - s.x0)) / (s.x1 - s.x0);
    for (const [a0, a1] of [[s.z0 - 0.15, s.z0], [s.z1, s.z1 + 0.15]]) cheek('x', a0, a1, s.x0, s.x1, yAt, F0);
    solid(s.x0 - 0.15, s.x0, s.z0, s.z1, -0.3, F1 - 0.3); // its high end, felt from the foyer under the landing
    // its sides: sloped walls of stone a balustrade's height above the treads, gilt on their tops
    for (const z of [s.z0 - 0.08, s.z1 + 0.08]) {
      shell.add(mesh(hull([[s.x0, 0, z - 0.08], [s.x0, 0, z + 0.08], [s.x1, 0, z - 0.08], [s.x1, 0, z + 0.08], [s.x0, F1 + 0.9, z - 0.08], [s.x0, F1 + 0.9, z + 0.08], [s.x1, F0 + 0.9, z - 0.08], [s.x1, F0 + 0.9, z + 0.08]]), SAND_LIGHT));
      shell.add(mesh(hull([[s.x0, F1 + 0.9, z - 0.1], [s.x0, F1 + 0.9, z + 0.1], [s.x1, F0 + 0.9, z - 0.1], [s.x1, F0 + 0.9, z + 0.1], [s.x0, F1 + 0.98, z - 0.1], [s.x0, F1 + 0.98, z + 0.1], [s.x1, F0 + 0.98, z - 0.1], [s.x1, F0 + 0.98, z + 0.1]]), BRASS));
    }
    // a runner of red down the treads
    for (let i = 0; i < 18; i++) {
      const c0 = s.x1 + ((s.x0 - s.x1) * i) / 18;
      const top = F0 + ((F1 - F0) * (i + 0.5)) / 18;
      shell.add(mesh(box(Math.abs(s.x0 - s.x1) / 18 + 0.01, 0.02, 1.5), VELVET, { x: c0 + (s.x0 - s.x1) / 36, y: top + 0.01, z: 10, shadow: false }));
    }
  }
  // the upper floor: the landing, the two rooms, their doors' thresholds — and the foyer's ceiling under them
  slab(T.landing.x0 - 0.01, T.landing.x1 + 0.01, T.landing.z0, T.landing.z1, F1);
  slab(T.studio.x0 - 0.01, T.studio.x1, T.studio.z0, 8.56, F1);
  slab(T.music.x0 - 0.01, T.music.x1, 11.44, T.music.z1, F1);
  for (const [z0, z1] of [[0.5, 8.55], [11.45, 19.5]]) {
    shell.add(mesh(box(T.front.x0 - T.house.x1, 0.3, z1 - z0), SAND_DARK, { x: (T.front.x0 + T.house.x1) / 2, y: F1 - 0.15, z: (z0 + z1) / 2 }));
    shell.add(mesh(box(T.front.x0 - T.house.x1 - 0.02, 0.02, z1 - z0 - 0.02), 0x8c6a48, { x: (T.front.x0 + T.house.x1) / 2, y: F1 + 0.005, z: (z0 + z1) / 2, shadow: false })); // the rooms' boards
    sight({ minX: T.house.x1, maxX: T.front.x0, minY: F1 - 0.3, maxY: F1, minZ: z0, maxZ: z1 });
  }
  shell.add(mesh(box(T.landing.x1 - T.landing.x0, 0.3, T.landing.z1 - T.landing.z0), SAND_DARK, { x: (T.landing.x0 + T.landing.x1) / 2, y: F1 - 0.15, z: 10 }));
  // the ceilings: the rooms' and the house's
  shell.add(mesh(box(T.front.x0 - T.house.x1, 0.2, 19), SAND_LIGHT, { x: (T.front.x0 + T.house.x1) / 2, y: H.ceilingFront + 0.1, z: 10, shadow: false }));
  shell.add(mesh(box(T.house.x0 - T.prosc.x1, 0.25, 19), SAND_LIGHT, { x: (T.house.x0 + T.prosc.x1) / 2, y: H.ceilingHouse + 0.12, z: 10, shadow: false }));
  for (let i = 0; i < 4; i++) shell.add(mesh(box(0.25, 0.3, 19), GILT, { x: T.prosc.x1 + 1.6 + i * 2.4, y: H.ceilingHouse - 0.05, z: 10, shadow: false })); // its coffers' ribs
  // the fly tower's grid, high over the stage
  for (let i = 0; i < 7; i++) shell.add(mesh(box(0.08, 0.08, 19), 0x3a3a3f, { x: 1.4 + i * 1.1, y: 13.6, z: 10, shadow: false }));
  shell.add(mesh(box(8.3, 0.15, 19), 0x4a3a2e, { x: 4.7, y: 15.5, z: 10, shadow: false }));

  // ---------- the lighting gallery, up its stair in the south wing ----------
  {
    const G = T.gallery;
    shell.add(mesh(box(G.x1 - G.x0, 0.3, G.z1 - G.z0), OAK_DARK, { x: (G.x0 + G.x1) / 2, y: G.y - 0.15, z: (G.z0 + G.z1) / 2 }));
    slab(G.x0, G.x1 + 0.01, G.z0, G.z1, G.y);
    sight({ minX: G.x0, maxX: G.x1, minY: G.y - 0.3, maxY: G.y, minZ: G.z0, maxZ: G.z1 });
    for (const [x, z] of [[G.x1 - 0.1, G.z0 + 0.1], [G.x0 + 0.15, G.z0 + 0.1]]) {
      shell.add(mesh(box(0.16, G.y - S, 0.16), OAK_DARK, { x, y: (G.y + S) / 2, z }));
      post(x, z, 0.14, S - 0.3, G.y - 0.2);
    }
    // its rail along the open sides
    shell.add(mesh(box(0.08, 1.0, G.stair.z0 - G.z0), OAK, { x: G.x1 - 0.04, y: G.y + 0.5, z: (G.z0 + G.stair.z0) / 2 }));
    shell.add(mesh(box(G.x1 - G.x0, 1.0, 0.08), OAK, { x: (G.x0 + G.x1) / 2, y: G.y + 0.5, z: G.z0 + 0.04 }));
    solid(G.x1 - 0.12, G.x1 + 0.05, G.z0, G.stair.z0, G.y - 0.3, G.y + 1.1);
    solid(G.x0, G.x1, G.z0 - 0.05, G.z0 + 0.12, G.y - 0.3, G.y + 1.1);
    const st = G.stair;
    treads(shell, { axis: 'x', lowC: st.x1, highC: st.x0, yLow: S, yHigh: G.y, a0: st.z0, a1: st.z1, n: 12, base: S - 0.02, color: OAK });
    ramp(st.x0, st.x1, st.z0, st.z1, 'x', G.y, S);
    const yAt = (c) => G.y + ((S - G.y) * (c - st.x0)) / (st.x1 - st.x0);
    cheek('x', st.z0 - 0.14, st.z0, st.x0, st.x1, yAt, S);
    shell.add(mesh(hull([[st.x0, G.y + 0.9, st.z0 - 0.04], [st.x0, G.y + 0.98, st.z0 + 0.04], [st.x1, S + 0.9, st.z0 - 0.04], [st.x1, S + 0.98, st.z0 + 0.04], [st.x0, G.y + 0.98, st.z0 - 0.04], [st.x1, S + 0.98, st.z0 - 0.04]]), OAK));
    for (let i = 0; i < 4; i++) {
      const x = st.x0 + ((st.x1 - st.x0) * (i + 0.5)) / 4;
      const y = yAt(x);
      shell.add(mesh(box(0.06, 0.9, 0.06), OAK, { x, y: y + 0.45, z: st.z0 }));
    }
  }

  // ---------- the roofs ----------
  {
    // the fly tower: flat, behind battlements
    shell.add(mesh(box(T.prosc.x1 + 0.2, 0.3, 20.2), SAND_DARK, { x: T.prosc.x1 / 2, y: H.tower + 0.15, z: 10 }));
    for (const z of [0.25, 19.75]) battlements(shell, { axis: 'x', at: z, from: 0, to: T.prosc.x1, y: H.tower + 0.3, t: 0.55, rng });
    battlements(shell, { axis: 'z', at: 0.25, from: 0, to: 20, y: H.tower + 0.3, t: 0.55, rng });
    battlements(shell, { axis: 'z', at: T.prosc.x1 - 0.25, from: 0, to: 20, y: H.tower + 0.3, t: 0.55, rng });
    course(shell, { axis: 'z', at: 0.25, from: 0, to: 20, y: H.house, t: 0.7 });
    // the house: a gable of terracotta, its ridge along the hall
    const ridge = H.house + 3.0;
    const roofSlope = (z0, z1) => {
      const len = Math.hypot(ridge - H.house, z1 - z0);
      const ang = Math.atan2(ridge - H.house, Math.abs(z1 - z0));
      const s = Math.sign(z1 - z0);
      shell.add(mesh(box(T.house.x1 - T.prosc.x1 + 0.4, 0.25, len + 0.6), TERRACOTTA, { x: (T.prosc.x1 + T.house.x1) / 2, y: (H.house + ridge) / 2 + 0.1, z: (z0 + z1) / 2, rx: s * ang }));
    };
    roofSlope(0, 10);
    roofSlope(20, 10);
    shell.add(mesh(box(T.house.x1 - T.prosc.x1 + 0.5, 0.3, 0.4), TERRACOTTA_DARK, { x: (T.prosc.x1 + T.house.x1) / 2, y: ridge + 0.22, z: 10 }));
    // the house's gable over the front block
    shell.add(mesh(hull([[T.house.x0, H.house, 0], [T.house.x1, H.house, 0], [T.house.x0, H.house, 20], [T.house.x1, H.house, 20], [T.house.x0, ridge, 10], [T.house.x1, ridge, 10]]), SAND));
    // the front block: a lower gable, its end the pediment over the portico
    const fr = H.front + 2.1;
    const front = (z0, z1) => {
      const len = Math.hypot(fr - H.front, z1 - z0);
      const ang = Math.atan2(fr - H.front, Math.abs(z1 - z0));
      shell.add(mesh(box(30.2 - T.house.x1, 0.22, len + 0.5), TERRACOTTA, { x: (30.2 + T.house.x1) / 2, y: (H.front + fr) / 2 + 0.12, z: (z0 + z1) / 2, rx: Math.sign(z1 - z0) * ang }));
    };
    front(0, 10);
    front(20, 10);
    shell.add(mesh(box(30.4 - T.house.x1, 0.26, 0.36), TERRACOTTA_DARK, { x: (30.4 + T.house.x1) / 2, y: fr + 0.2, z: 10 }));
    shell.add(mesh(hull([[T.front.x0, H.front, 0], [30.05, H.front, 0], [T.front.x0, H.front, 20], [30.05, H.front, 20], [T.front.x0, fr, 10], [30.05, fr, 10]]), SAND_LIGHT)); // the pediment
    shell.add(mesh(hull([[30.06, H.front + 0.25, 1.6], [30.1, H.front + 0.25, 1.6], [30.06, H.front + 0.25, 18.4], [30.1, H.front + 0.25, 18.4], [30.06, fr - 0.35, 10], [30.1, fr - 0.35, 10]]), SAND_DARK)); // its tympanum
    // the gilt masks in the pediment: comedy and tragedy
    for (const [dz, smile] of [[-1.1, 1], [1.1, -1]]) {
      shell.add(mesh(new THREE.SphereGeometry(0.55, 8, 6).scale(1, 1.15, 0.3), GILT, { x: 30.12, y: H.front + 1.0, z: 10 + dz, ry: HALF }));
      for (const ex of [-0.2, 0.2]) shell.add(mesh(box(0.06, 0.12, 0.17), 0x5a3a20, { x: 30.28, y: H.front + 1.17, z: 10 + dz + ex, shadow: false }));
      for (const ex of [-1, 1]) shell.add(mesh(box(0.06, 0.07, 0.2), 0x5a3a20, { x: 30.28, y: H.front + 0.8, z: 10 + dz + ex * 0.13, rx: -ex * smile * 0.5, shadow: false }));
    }
    // the entablature over the columns
    shell.add(mesh(box(2.0, 1.0, 20.2), SAND_LIGHT, { x: 29.15, y: H.front - 0.5 + 0.05, z: 10 }));
    shell.add(mesh(box(2.1, 0.2, 20.3), SAND, { x: 29.15, y: H.front + 0.12, z: 10 }));
    course(shell, { axis: 'z', at: 28.0, from: 0, to: 20, y: F1 - 0.1, t: 0.66 });
    course(shell, { axis: 'z', at: 28.0, from: 0, to: 20, y: 0.4, h: 0.6, t: 0.7, color: SAND_DARK });
  }

  // ---------- the portico: six columns, their bases and capitals ----------
  const COLUMNS = [1.6, 4.9, 8.2, 11.8, 15.1, 18.4];
  for (const z of COLUMNS) {
    const x = 29.35;
    shell.add(mesh(box(0.95, 0.3, 0.95), SAND_LIGHT, { x, y: F0 + 0.15, z }));
    shell.add(mesh(cyl(0.34, 0.38, H.front - 1.25 - F0, 12), stoneTone(rng, OAK, 0.04), { x, y: F0 + 0.3 + (H.front - 1.25 - F0 - 0.3) / 2, z }));
    for (const y of [0.8, 0.94, H.front - 1.4]) shell.add(mesh(cyl(0.4, 0.4, 0.06, 12), GILT, { x, y, z }));
    shell.add(mesh(cyl(0.52, 0.36, 0.35, 12), SAND_LIGHT, { x, y: H.front - 1.15, z }));
    shell.add(mesh(box(1.0, 0.16, 1.0), SAND, { x, y: H.front - 0.94, z }));
    post(x, z, 0.46, -0.5, H.front);
  }
  // Paired oak braces below the eaves and a high timber frame along both sides.
  for (const z of COLUMNS) for (const dir of [-1, 1]) {
    shell.add(mesh(box(0.35, 2, 0.28), OAK_DARK, { x: 29.35, y: H.front - 1.7, z: z + dir * 0.72, rx: dir * Math.PI / 4 }));
  }
  for (const z of [0, 20]) {
    for (const x of [0.4, 3.75, 6.25, 9, 12.25, 14.75, 17.25, 19, 23, 25.4, 28]) {
      const height = x < 9.25 ? H.tower : x < 19 ? H.house : H.front;
      shell.add(mesh(box(0.22, height, 0.22), OAK_DARK, { x, y: height / 2, z }));
    }
    for (const y of [0.6, 3.8, 8.55]) shell.add(mesh(box(28.2, 0.2, 0.26), OAK_DARK, { x: 14.1, y, z }));
  }
  // banners on the facade, between the doors
  banner(shell, { x: 28.25, z: 2.3, y: 7.0, face: 'px', h: 3.0, w: 1.0 });
  banner(shell, { x: 28.25, z: 17.7, y: 7.0, face: 'px', h: 3.0, w: 1.0 });
  // the doors stand open
  doorLeaf(shell, { axis: 'z', at: 27.85, a0: 8.8, a1: 10.0, b0: F0, b1: 3.8, open: -1.35 });
  doorLeaf(shell, { axis: 'z', at: 27.85, a0: 10.0, a1: 11.2, b0: F0, b1: 3.8, open: 1.35 });

  // ---------- windows: painted panes (no openings: nothing to fall through, nothing for the camera to miss) ----------
  const panes = glowBatch('panes'); // the daylight in them, from inside
  const lamplit = glowBatch('lamplit'); // the lamps within, seen from outside after dark
  const pane = (axis, at, a0, a1, b0, b1, side, inside) => {
    const w = a1 - a0;
    const h = b1 - b0;
    const out = at + side * 0.27;
    const geo = axis === 'z' ? box(0.04, h, w) : box(w, h, 0.04);
    const pos = axis === 'z' ? { x: out, y: (b0 + b1) / 2, z: (a0 + a1) / 2 } : { x: (a0 + a1) / 2, y: (b0 + b1) / 2, z: out };
    shell.add(mesh(geo, OPENING, { ...pos, shadow: false }));
    if (inside) lamplit.add(axis === 'z' ? box(0.02, h - 0.1, w - 0.1) : box(w - 0.1, h - 0.1, 0.02), 0xffc47a, axis === 'z' ? { ...pos, x: out + side * 0.025 } : { ...pos, z: out + side * 0.025 });
    const archGeo = new THREE.CylinderGeometry(w / 2, w / 2, 0.05, 10, 1, false, 0, Math.PI);
    shell.add(mesh(archGeo, OPENING, axis === 'z' ? { x: out, y: b1, z: (a0 + a1) / 2, rz: HALF, rx: side > 0 ? 0 : Math.PI } : { x: (a0 + a1) / 2, y: b1, z: out, rx: HALF, ry: side > 0 ? 0 : 0 }));
    const sill = axis === 'z' ? box(0.22, 0.12, w + 0.3) : box(w + 0.3, 0.12, 0.22);
    shell.add(mesh(sill, SAND_LIGHT, axis === 'z' ? { x: at + side * 0.33, y: b0 - 0.06, z: (a0 + a1) / 2 } : { x: (a0 + a1) / 2, y: b0 - 0.06, z: at + side * 0.33 }));
    if (inside) {
      const pin = axis === 'z' ? { x: at - side * 0.265, y: (b0 + b1) / 2, z: (a0 + a1) / 2 } : { x: (a0 + a1) / 2, y: (b0 + b1) / 2, z: at - side * 0.265 };
      panes.add(axis === 'z' ? box(0.02, h, w) : box(w, h, 0.02), 0xcfe6ee, pin);
      for (const k of [0.33, 0.66]) panes.add(axis === 'z' ? box(0.03, h, 0.05) : box(0.05, h, 0.03), 0x6a5a48, axis === 'z' ? { ...pin, x: pin.x - side * 0.01, z: a0 + w * k } : { ...pin, z: pin.z - side * 0.01, x: a0 + w * k });
    }
  };
  for (const [a0, a1] of [[1.2, 2.4], [6.2, 7.4], [12.6, 13.8], [17.6, 18.8]]) pane('z', 28.0, a0, a1, 1.2, 3.0, 1, true);
  for (const [a0, a1] of [[1.4, 2.6], [3.8, 5.0], [6.2, 7.4], [12.6, 13.8], [15.0, 16.2], [17.4, 18.6]]) pane('z', 28.0, a0, a1, 5.3, 7.4, 1, true);
  for (const z of [0.25, 19.75]) {
    const side = z < 10 ? -1 : 1;
    for (const [a0, a1] of [[21.0, 22.2], [23.6, 24.8], [26.0, 27.0]]) {
      pane('x', z, a0, a1, 5.3, 7.4, side, true);
      pane('x', z, a0, a1, 1.2, 3.0, side, true);
    }
    // the house's tall blind arches, and the fly tower's high slits
    for (const a of [11.0, 13.5, 16.0]) pane('x', z, a - 0.55, a + 0.55, 4.0, 8.6, side, false);
    for (const a of [2.5, 5.0, 7.5]) pane('x', z, a - 0.3, a + 0.3, 11.5, 13.8, side, false);
  }
  // the skylight over the studio's model stand
  shell.add(mesh(box(2.4, 0.4, 2.4), COPPER, { x: 26.2, y: H.front + 0.6, z: 2.4 }));
  panes.add(box(2.0, 0.02, 2.0), 0xdff0f4, { x: 26.2, y: H.ceilingFront - 0.01, z: 2.4 });

  // ====================================================================
  // inside: the seats, the foyer, the rooms (furn — baked, drawn from near)
  // ====================================================================
  const lamps = glowBatch('lamps'); // the foyer's and the rooms' lamps: always lit
  const houseLamps = glowBatch('house'); // the house's chandelier and sconces: down while a show is on
  const stageLamps = glowBatch('stage'); // the footlights and the gallery's lanterns: up while a show is on
  const put = (prop, x, y, z, ry = 0) => {
    prop.position.set(x, y, z);
    prop.rotation.y = ry;
    furn.add(prop);
    return prop;
  };

  // ---------- the seats ----------
  // one seat: a frame, a cushion and a back of velvet; the seat's middle at (x, z), facing −x (the stage)
  const seatAt = (g, x, y, z) => {
    g.add(mesh(box(0.42, 0.08, 0.5), VELVET, { x, y: y + 0.3, z }));
    g.add(mesh(box(0.08, 0.62, 0.5), VELVET, { x: x + 0.24, y: y + 0.52, z, rz: -0.12 }));
    g.add(mesh(box(0.06, 0.24, 0.42), OAK_DARK, { x: x - 0.02, y: y + 0.13, z }));
  };
  const SEAT_Z = [];
  for (let k = 0; k < 12; k++) SEAT_Z.push(2.3 + 0.6 * k, 11.1 + 0.6 * k);
  SEAT_Z.sort((a, b) => a - b);
  const seats = []; // { id, tier, x, z, y, facing } local, all of them
  const DESK_SEATS = [7.7, 8.3, 8.9, 11.1, 11.7, 12.3]; // the front row's middle six: the stage room's desks
  for (let r = 0; r < T.rows.n; r++) {
    const [x0] = rowX(r);
    const y = rowY(r);
    for (const z of SEAT_Z) {
      seatAt(furn, x0 + 0.6, y, z);
      seats.push({ id: `sit:theater:r${r}:${seats.filter((s) => s.tier === `r${r}`).length}`, tier: `r${r}`, x: x0 + 0.6, z, y, facing: -HALF, desk: r === 0 && DESK_SEATS.some((d) => Math.abs(d - z) < 0.01) });
    }
    // the arms between seats, in gilt and oak
    for (const z0 of [T.rows.z0, T.rows.aisle[1]]) for (let k = 0; k <= 12; k++) furn.add(mesh(box(0.36, 0.5, 0.05), OAK_DARK, { x: x0 + 0.62, y: y + 0.25, z: z0 + 0.0 + 0.6 * k, shadow: false }));
  }
  for (const [i, b] of T.balcony.slice(0, 2).entries()) {
    for (const z of SEAT_Z) {
      seatAt(furn, b.x0 + 0.6, b.y, z);
      seats.push({ id: `sit:theater:b${i}:${seats.filter((s) => s.tier === `b${i}`).length}`, tier: `b${i}`, x: b.x0 + 0.6, z, y: b.y, facing: -HALF, desk: false });
    }
  }
  // each seat a spot (the stage room's six are its desks, below)
  const seatSpot = new Map();
  for (const s of seats) {
    if (s.desk) continue;
    const spot = { id: s.id, kind: 'sit', label: 'take a seat', x: X(s.x + 0.05), z: Z(s.z), y: Y(s.y), radius: 0.42, seat: { x: X(s.x + 0.02), z: Z(s.z), y: Y(s.y), facing: s.facing }, theater: true };
    spots.push(spot);
    seatSpot.set(s.id, spot);
  }

  // ---------- the arch, the valance, the house's lamps ----------
  {
    const xF = T.prosc.x1 + 0.03;
    for (const z of [T.prosc.z0 - 0.25, T.prosc.z1 + 0.25]) shell.add(mesh(box(0.14, T.prosc.top - S + 0.6, 0.5), GILT, { x: xF, y: (S + T.prosc.top + 0.6) / 2, z }));
    shell.add(mesh(box(0.16, 0.6, T.prosc.z1 - T.prosc.z0 + 1.0), GILT, { x: xF, y: T.prosc.top + 0.3, z: 10 }));
    shell.add(mesh(new THREE.SphereGeometry(0.45, 8, 6), GILT, { x: xF + 0.1, y: T.prosc.top + 0.75, z: 10 })); // the cartouche
    // the valance: velvet swagged across the top of the opening, hiding the curtain's track
    for (let i = 0; i < 6; i++) shell.add(mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.12, 10, 1, false, 0, Math.PI), VELVET, { x: T.prosc.x0 - 0.05, y: T.prosc.top - 0.15, z: T.prosc.z0 + 1.0 + i * 2.0, rz: HALF, rx: Math.PI, shadow: false }));
    shell.add(mesh(box(0.1, 0.5, T.prosc.z1 - T.prosc.z0), VELVET_DARK, { x: T.prosc.x0 - 0.05, y: T.prosc.top - 0.2, z: 10, shadow: false }));
    // the house's chandelier and the sconces down its walls
    const cx = 14.2;
    houseLamps.add(new THREE.IcosahedronGeometry(0.55, 0), 0xffe2a8, { x: cx, y: 8.9, z: 10 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      houseLamps.add(box(0.1, 0.18, 0.1), 0xffd48a, { x: cx + Math.sin(a) * 1.0, y: 8.75, z: 10 + Math.cos(a) * 1.0 });
    }
    shell.add(mesh(new THREE.TorusGeometry(1.0, 0.05, 4, 16), BRASS, { x: cx, y: 8.65, z: 10, rx: HALF, shadow: false }));
    shell.add(mesh(box(0.04, H.ceilingHouse - 9.2, 0.04), 0x4a4038, { x: cx, y: (H.ceilingHouse + 9.2) / 2, z: 10, shadow: false }));
    for (const z of [0.55, 19.45]) {
      for (const x of [11.0, 13.5, 16.0, 18.0]) {
        shell.add(mesh(box(0.2, 0.3, 0.08), BRASS, { x, y: x > 14.5 ? 2.7 : 3.2, z, shadow: false }));
        houseLamps.add(new THREE.IcosahedronGeometry(0.12, 0), 0xffd48a, { x, y: (x > 14.5 ? 2.7 : 3.2) + 0.22, z: z + (z < 10 ? 0.08 : -0.08) });
      }
    }
  }
  // ---------- the stage's own: footlights, the gallery's lanterns, the pin rail, the prompt desk ----------
  for (let i = 0; i < 12; i++) {
    const z = T.apron.z0 + 0.7 + i * ((T.apron.z1 - T.apron.z0 - 1.4) / 11);
    furn.add(mesh(box(0.2, 0.1, 0.32), 0x3a3a3f, { x: T.apron.x1 - 0.2, y: S + 0.05, z, shadow: false }));
    stageLamps.add(box(0.04, 0.07, 0.24), 0xffe8b0, { x: T.apron.x1 - 0.31, y: S + 0.07, z });
  }
  for (let i = 0; i < 4; i++) {
    const z = T.gallery.z0 + 0.4 + i * 0.5;
    furn.add(mesh(box(0.34, 0.3, 0.3), 0x2a2a30, { x: T.gallery.x1 - 0.1, y: T.gallery.y + 1.2, z, shadow: false }));
    stageLamps.add(new THREE.CircleGeometry(0.11, 8), 0xfff0c8, { x: T.gallery.x1 + 0.08, y: T.gallery.y + 1.2, z, ry: HALF });
  }
  // the pin rail of the fly system along the north wall, its ropes up into the tower
  furn.add(mesh(box(4.2, 0.14, 0.2), OAK_DARK, { x: 3.6, y: S + 1.0, z: 0.7 }));
  for (let i = 0; i < 12; i++) {
    const x = 1.7 + i * 0.34;
    furn.add(mesh(box(0.04, 0.32, 0.04), OAK, { x, y: S + 1.1, z: 0.62, shadow: false }));
    furn.add(mesh(box(0.025, 12.4 - S, 0.025), 0xb8a57a, { x, y: S + 0.6 + (12.4 - S) / 2, z: 0.78, shadow: false }));
  }
  solid(1.4, 5.8, 0.5, 0.9, S - 0.3, S + 1.4);
  // the prompt desk in the corner by the arch
  furn.add(mesh(box(0.7, 1.05, 0.6), OAK_DARK, { x: 8.1, y: S + 0.52, z: 1.25 }));
  furn.add(mesh(box(0.8, 0.06, 0.7), OAK, { x: 8.08, y: S + 1.08, z: 1.25, rz: 0.15, shadow: false }));
  furn.add(mesh(box(0.36, 0.05, 0.5), 0xe9dfc4, { x: 8.05, y: S + 1.12, z: 1.25, rz: 0.15, shadow: false })); // the prompt book, open
  lamps.add(new THREE.IcosahedronGeometry(0.07, 0), 0x8ac8ff, { x: 8.25, y: S + 1.45, z: 1.0 }); // its blue cue light
  solid(7.75, 8.45, 0.9, 1.6, S - 0.3, S + 1.2);
  // the props table in the south wing
  put(propTable({ w: 1.6, d: 0.6, seed: 5 }), 5.6, S, 17.3, 0);
  solid(4.75, 6.45, 16.95, 17.65, S - 0.3, S + 0.9);
  // backstage: a rack of costumes and crates in the north wing
  put(rack({ w: 1.6, with: 'coats', seed: 21 }), 2.0, S, 2.2, HALF);
  solid(1.8, 2.25, 1.35, 3.05, S - 0.3, S + 1.7);

  // ---------- the foyer ----------
  put(rug({ w: 6.4, d: 2.0, seed: 3 }), 24.0, F0, 10.0 - 2.6, HALF);
  put(rug({ w: 6.4, d: 2.0, seed: 4 }), 24.0, F0, 10.0 + 2.6, HALF);
  for (const [x, z] of [[22.0, 1.2], [26.0, 1.2], [22.0, 18.8], [26.0, 18.8]]) {
    put(propBench({ len: 1.8, back: true, seed: 9 }), x, F0, z, z < 10 ? 0 : Math.PI);
    solid(x - 0.95, x + 0.95, z - 0.3, z + 0.3, F0 - 0.3, F0 + 0.9);
  }
  for (const [x, z] of [[27.2, 1.0], [27.2, 19.0], [19.8, 7.6], [19.8, 12.4]]) {
    flowerPot(furn, { x, y: F0, z, r: 0.34, bloom: 0xe0679a, rng });
    post(x, z, 0.36, F0 - 0.3, F0 + 1.0);
  }
  // two chandeliers over the foyer, either side of the stair
  for (const z of [4.5, 15.5]) {
    lamps.add(new THREE.IcosahedronGeometry(0.4, 0), 0xffe2a8, { x: 23.6, y: 3.35, z });
    furn.add(mesh(new THREE.TorusGeometry(0.75, 0.04, 4, 14), BRASS, { x: 23.6, y: 3.3, z, rx: HALF, shadow: false }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      lamps.add(box(0.08, 0.14, 0.08), 0xffd48a, { x: 23.6 + Math.sin(a) * 0.75, y: 3.42, z: z + Math.cos(a) * 0.75 });
    }
    furn.add(mesh(box(0.04, 0.8, 0.04), 0x4a4038, { x: 23.6, y: 3.8, z, shadow: false }));
  }
  // the masks over the house doors, inside
  for (const z of [1.25, 18.75]) {
    furn.add(mesh(new THREE.SphereGeometry(0.3, 8, 6), GILT, { x: T.house.x1 + 0.05, y: 3.55, z, shadow: false }));
  }
  // lanterns on the landing and upstairs halls
  lantern(furn, { x: 19.85, y: 7.2, z: 10, chain: 0.5 });
  lamps.add(cyl(0.12, 0.12, 0.28, 6), 0xffd48a, { x: 19.85, y: 7.2, z: 10 });

  // ====================================================================
  // the classrooms
  // ====================================================================
  const classrooms = {};
  const boardsList = []; // { ensure, get, box, y }
  const teacherPeople = []; // { id, person, face, room, entry }
  const roomPeople = []; // { person, face, room, entry }
  const people = []; // faces (the rooms' own people), as a peak's place.people

  const faceOf = (p) => {
    const entry = { told: 0, gaze: null, speak: false };
    const face = Object.create(p);
    face.update = (dt, { gaze = null, speak = false } = {}) => {
      entry.gaze = gaze;
      entry.speak = speak;
      entry.told = 2;
    };
    return { face, entry };
  };
  const newBoard = (roomBox, bx, by, bz, ry, width, height) => {
    let board = null;
    const ensure = () => {
      if (board) return board;
      board = createBoard({ width, height });
      board.group.position.set(X(bx), Y(by), Z(bz));
      board.group.rotation.y = ry;
      live.add(board.group);
      return board;
    };
    const b = { ensure, get: () => board, box: roomBox };
    boardsList.push(b);
    return b;
  };
  // a desk, turned to face −x (stone.desk faces +x): its student sits east of it, looking at the board on the west wall
  const deskWest = (x, z, y) => {
    const dg = new THREE.Group();
    dg.position.set(x, y, z);
    dg.rotation.y = Math.PI;
    desk(dg, { x: 0, z: 0, y: 0, rng });
    furn.add(dg);
    solid(x - 0.3, x + 0.3, z - 0.57, z + 0.57, y - 0.2, y + 0.9);
    return { x: x + 0.6, z, y, facing: -HALF };
  };
  const exhibitSpot = (roomId, i, lx, ly, lz) => {
    const ex = ROOMS[roomId]?.exhibits?.[i];
    if (!ex) return null;
    const s = { id: `exhibit:${roomId}:${i}`, kind: 'exhibit', room: roomId, label: ex.name, title: ex.name, text: ex.text ?? '', x: X(lx), y: Y(ly), z: Z(lz), radius: 1.25 };
    spots.push(s);
    return s;
  };
  const professor = (roomId, x, y, z, facing) => {
    const def = ROOMS[roomId];
    const p = createPerson({ parent: furn, id: roomId, role: 'professor', woman: def?.teacher?.woman ?? null, x, y, z, facing, colors: COLORS });
    p.x = X(x);
    p.y = Y(y);
    p.z = Z(z);
    const { face, entry } = faceOf(p);
    teacherPeople.push({ id: roomId, person: p, face, entry, room: roomId });
    post(x, z, 0.32, y - 0.3, y + 1.7);
    return face;
  };
  const roomPerson = (roomId, n, x, y, z, facing, { chore = null, seat = null, ground = null } = {}) => {
    const who = ROOMS[roomId]?.people?.[n];
    if (!who) return null;
    const p = createPerson({ parent: furn, id: `${roomId}:${n}`, role: 'assistant', woman: who.woman ?? null, x, y, z, facing, chore, seat, colors: COLORS });
    p.x = X(x);
    p.y = Y(y);
    p.z = Z(z);
    const { face, entry } = faceOf(p);
    roomPeople.push({ person: p, face, entry, room: roomId });
    people.push(face);
    if (!seat) post(x, z, 0.3, y - 0.3, y + 1.7);
    const off = seat ? 0.75 : 0; // one seated is spoken to from before them
    spots.push({ id: `person:${roomId}:${n}`, kind: 'person', room: roomId, label: who.title ?? who.name, name: who.name, title: who.title, lines: [...(who.lines ?? [])], x: X(x + Math.sin(facing) * off), y: Y(ground ?? y), z: Z(z + Math.cos(facing) * off), radius: 1.4, person: face });
    return face;
  };
  const station = (index, label, sx, sz, sy, facing, tx, tz, tFacing) => ({ index, label, x: X(sx), z: Z(sz), y: Y(sy), radius: 1.3, facing, teacherAt: { x: X(tx), z: Z(tz), y: Y(sy), facing: tFacing } });
  const stationLabels = (id) => ROOMS[id]?.stations?.length ? ROOMS[id].stations : ['the demonstration table'];
  const demoTable = (x, z, y, alongX) => {
    const g = new THREE.Group();
    g.add(mesh(box(0.8, 0.07, 1.5), tone(OAK, 1.02), { y: 0.86 }));
    for (const dz of [-0.65, 0.65]) g.add(mesh(box(0.7, 0.84, 0.07), OAK_DARK, { y: 0.42, z: dz, shadow: false }));
    g.position.set(x, y, z);
    g.rotation.y = alongX ? HALF : 0;
    return g;
  };

  // ---------- the Stage (ibarguen): the stage itself ----------
  {
    const id = 'ibarguen';
    const labels = stationLabels(id);
    const deskSeats = seats.filter((s) => s.desk).map((s) => ({ x: X(s.x + 0.02), z: Z(s.z), y: Y(s.y), facing: s.facing }));
    deskSeats.forEach((s, i) => spots.push({ id: `desk:${id}:${i}`, kind: 'desk', room: id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y: s.y, radius: 0.5 }));
    const tp = { x: 11.2, z: 6.0 };
    const tFacing = Math.atan2(12.6 - tp.x, 10 - tp.z);
    const teacher = { x: X(tp.x), z: Z(tp.z), y: Y(F0), facing: tFacing };
    spots.push({ id: `teacher:${id}`, kind: 'teacher', room: id, label: 'the professor', x: X(tp.x + Math.sin(tFacing) * 0.6), z: Z(tp.z + Math.cos(tFacing) * 0.6), y: Y(F0), radius: 1.8 });
    // the demonstration table at center stage: put away while a show or a rehearsal is on
    const tableG = demoTable(5.0, 10, S, false);
    stage.add(tableG);
    bakeDeep(tableG);
    const tableCollider = solid(4.58, 5.42, 9.22, 10.78, S - 0.2, S + 1.0);
    const stations = [
      station(0, labels[0], 6.1, 10, S, -HALF, 3.9, 10, HALF),
      station(1, labels[1] ?? 'the wings', 5.2, 2.0, S, Math.PI, 6.4, 2.8, -HALF),
      station(2, labels[2] ?? 'the lighting gallery', 2.2, 17.2, T.gallery.y, HALF, 1.2, 17.9, HALF),
    ];
    const roomBox = { ...rect(0.5, 13.3, 0.5, 19.5), minY: Y(0.2), maxY: Y(6.0) };
    const board = newBoard(roomBox, T.prosc.x1 + 0.06, 2.95, 2.1, HALF, 2.6, 1.5);
    const c = { id, name: ROOMS[id]?.name ?? 'the Stage', floor: 0, y: Y(F0), seats: deskSeats, teacher, stations, box: roomBox, hall: 'theater', lamp: W(6, 6.5, 10) };
    Object.defineProperty(c, 'board', { get: board.ensure, enumerable: true });
    classrooms[id] = c;
    c.put = { table: tableG, tableCollider };
    exhibitSpot(id, 0, 7.3, S, 12.8); // the ghost light
    exhibitSpot(id, 1, 3.4, S, 1.6); // the fly system
    exhibitSpot(id, 2, 7.2, S, 1.95); // the prompt book
    professor(id, tp.x, F0, tp.z, tFacing);
    roomPerson(id, 0, 7.4, S, 2.3, 0, { chore: 'tally' }); // Marcus, the stage manager, at his prompt desk
    roomPerson(id, 1, 1.1, T.gallery.y, 18.9, HALF, { chore: 'tend' }); // Bea, on the lighting gallery
  }

  // ---------- the Art Studio (barzegar), upstairs north ----------
  {
    const id = 'barzegar';
    const labels = stationLabels(id);
    const R = T.studio;
    const y = F1;
    const seatsHere = [];
    for (const x of [22.35, 24.15]) for (const z of [2.6, 4.4, 6.2]) seatsHere.push(deskWest(x, z, y));
    const deskSeats = seatsHere.map((s) => ({ x: X(s.x), z: Z(s.z), y: Y(s.y), facing: s.facing }));
    deskSeats.forEach((s, i) => spots.push({ id: `desk:${id}:${i}`, kind: 'desk', room: id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y: s.y, radius: 0.9 }));
    const tp = { x: 20.1, z: 1.3 };
    const tFacing = Math.atan2(23 - tp.x, 4.4 - tp.z);
    spots.push({ id: `teacher:${id}`, kind: 'teacher', room: id, label: 'the professor', x: X(tp.x + Math.sin(tFacing) * 0.6), z: Z(tp.z + Math.cos(tFacing) * 0.6), y: Y(y), radius: 1.8 });
    // the demonstration table before the board; the model's stand under the skylight, the easels about it; the kiln
    furn.add(demoTable(20.35, 3.0, y, false));
    solid(19.93, 20.77, 2.22, 3.78, y - 0.2, y + 1.0);
    furn.add(mesh(cyl(0.85, 0.9, 0.2, 12), OAK_DARK, { x: 26.6, y: y + 0.1, z: 2.4 }));
    furn.add(mesh(cyl(0.86, 0.86, 0.02, 12), 0x7a2e3a, { x: 26.6, y: y + 0.21, z: 2.4, shadow: false }));
    put(propStool({ h: 0.4, r: 0.2, seed: 2 }), 26.75, y + 0.2, 2.4);
    furn.add(mesh(box(0.05, 0.9, 0.7), 0xd8cfae, { x: 27.05, y: y + 0.6, z: 2.4, rz: 0.1, shadow: false })); // the drape over its back
    post(26.6, 2.4, 0.9, y - 0.2, y + 0.4);
    for (const [ex, ez, picture] of [[25.0, 1.25, 0xd8b48a], [25.0, 3.55, 0x9ab8c8], [27.3, 3.75, 0xc8a89a]]) {
      put(easel({ h: 1.6, picture, seed: Math.round(ex * 10 + ez) }), ex, y, ez, Math.atan2(26.6 - ex, 2.4 - ez));
      post(ex, ez, 0.3, y - 0.2, y + 1.6);
    }
    furn.add(mesh(box(1.2, 1.6, 1.2), 0x9a6a4a, { x: 27.1, y: y + 0.8, z: 6.9 })); // the kiln
    furn.add(mesh(box(1.26, 0.12, 1.26), 0x5a4a40, { x: 27.1, y: y + 1.62, z: 6.9 }));
    furn.add(mesh(cyl(0.12, 0.12, 1.2, 6), 0x5a4a40, { x: 27.4, y: y + 2.2, z: 7.2 })); // its flue
    lamps.add(box(0.02, 0.36, 0.5), 0xff8a3a, { x: 26.49, y: y + 0.55, z: 6.9 }); // the glow at its peephole
    solid(26.5, 27.75, 6.3, 7.5, y - 0.2, y + 2.0);
    // the potter's wheel, the pigment cabinet, the still-life table, a shelf of pots
    furn.add(mesh(cyl(0.3, 0.34, 0.6, 10), OAK_DARK, { x: 27.25, y: y + 0.3, z: 5.2 }));
    furn.add(mesh(cyl(0.26, 0.26, 0.05, 12), 0x8a8a8a, { x: 27.25, y: y + 0.63, z: 5.2 }));
    furn.add(mesh(cyl(0.12, 0.15, 0.18, 8), 0xb07a52, { x: 27.25, y: y + 0.75, z: 5.2 }));
    post(27.25, 5.2, 0.38, y - 0.2, y + 0.8);
    put(cabinet({ w: 1.2, h: 1.7, seed: 7 }), 22.6, y, 0.78, 0);
    solid(21.95, 23.25, 0.5, 1.05, y - 0.2, y + 1.8);
    for (const [k, col] of [[0, 0x2f4fa0], [1, 0xc0392b], [2, 0xe0b23a], [3, 0x3a8a4a]]) furn.add(mesh(box(0.12, 0.14, 0.04), col, { x: 22.2 + k * 0.27, y: y + 1.25, z: 1.06, shadow: false }));
    put(propTable({ w: 0.9, d: 0.9, round: true, cloth: 0xe8dcc0, seed: 12 }), 26.0, y, 5.1);
    furn.add(mesh(cyl(0.16, 0.1, 0.14, 8), 0x7a5a8a, { x: 25.9, y: y + 0.82, z: 5.05 }));
    for (const [dx, dz, col] of [[0.18, 0.12, 0xd04a2a], [0.05, 0.24, 0xe0b23a], [0.22, -0.1, 0x6a9a3a]]) furn.add(mesh(new THREE.IcosahedronGeometry(0.07, 0), col, { x: 25.9 + dx, y: y + 0.82, z: 5.05 + dz }));
    post(26.0, 5.1, 0.5, y - 0.2, y + 0.9);
    put(shelf({ w: 1.6, h: 1.8, with: 'jars', seed: 13 }), 25.8, y, 0.72, 0);
    solid(24.95, 26.65, 0.5, 0.95, y - 0.2, y + 1.9);
    const stations = [
      station(0, labels[0], 21.55, 3.0, y, -HALF, 19.55, 3.0, HALF),
      station(1, labels[1], 25.55, 2.4, y, HALF, 25.7, 1.35, Math.atan2(0.9, 1.05)),
      station(2, labels[2], 25.9, 6.6, y, HALF, 25.95, 5.55, Math.atan2(1.15, 1.35)),
    ];
    const roomBox = { ...rect(R.x0, R.x1, R.z0, R.z1), minY: Y(y - 0.1), maxY: Y(H.ceilingFront) };
    const board = newBoard(roomBox, R.x0 + 0.06, y + 2.15, 4.4, HALF, 4.0, 1.9);
    const c = { id, name: ROOMS[id]?.name ?? 'the Art Studio', floor: 1, y: Y(y), seats: deskSeats, teacher: { x: X(tp.x), z: Z(tp.z), y: Y(y), facing: tFacing }, stations, box: roomBox, hall: 'theater', lamp: W(23.4, y + 2.9, 4.4) };
    Object.defineProperty(c, 'board', { get: board.ensure, enumerable: true });
    classrooms[id] = c;
    exhibitSpot(id, 0, 25.2, y, 5.9); // the still-life table
    exhibitSpot(id, 1, 26.95, y, 5.55); // the kiln
    exhibitSpot(id, 2, 22.6, y, 1.75); // the pigment cabinet
    professor(id, tp.x, y, tp.z, tFacing);
    roomPerson(id, 0, 26.75, y + 0.2, 2.4, -HALF, { seat: 0.4, ground: y }); // Cosmo, sitting for the class
    roomPerson(id, 1, 26.2, y, 7.75, HALF + 0.3, { chore: 'stoke' }); // Lena, at the kiln
    for (const x of [21.6, 24.6]) {
      lantern(furn, { x, y: y + 2.95, z: 4.4, chain: 0.45 });
      lamps.add(cyl(0.12, 0.12, 0.28, 6), 0xffd48a, { x, y: y + 2.95, z: 4.4 });
    }
    banner(furn, { x: R.x0, z: 1.2, y: y + 3.4, face: 'px', h: 1.6, w: 0.7 });
  }

  // ---------- the Music Room (fairbrother), upstairs south ----------
  {
    const id = 'fairbrother';
    const labels = stationLabels(id);
    const R = T.music;
    const y = F1;
    const seatsHere = [];
    for (const x of [22.35, 24.15]) for (const z of [14.4, 16.2, 18.0]) seatsHere.push(deskWest(x, z, y));
    const deskSeats = seatsHere.map((s) => ({ x: X(s.x), z: Z(s.z), y: Y(s.y), facing: s.facing }));
    deskSeats.forEach((s, i) => spots.push({ id: `desk:${id}:${i}`, kind: 'desk', room: id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y: s.y, radius: 0.9 }));
    const tp = { x: 20.1, z: 18.7 };
    const tFacing = Math.atan2(23 - tp.x, 16.2 - tp.z);
    spots.push({ id: `teacher:${id}`, kind: 'teacher', room: id, label: 'the professor', x: X(tp.x + Math.sin(tFacing) * 0.6), z: Z(tp.z + Math.cos(tFacing) * 0.6), y: Y(y), radius: 1.8 });
    furn.add(demoTable(20.35, 16.6, y, false));
    solid(19.93, 20.77, 15.82, 17.38, y - 0.2, y + 1.0);
    // the grand piano, its lid up and its strings shown; the accompanist's bench
    {
      const g = new THREE.Group();
      g.add(mesh(box(2.1, 0.3, 1.4), 0x1e1a1c, { x: 0, y: 0.78, z: 0 }));
      g.add(mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 10, 1, false, 0, Math.PI), 0x1e1a1c, { x: 1.05, y: 0.78, z: 0, ry: 0 }));
      g.add(mesh(box(1.9, 0.02, 1.2), 0xc9a14a, { x: 0.1, y: 0.94, z: 0, shadow: false })); // the strings' frame
      for (let i = 0; i < 10; i++) g.add(mesh(box(1.8, 0.01, 0.015), 0xe0e0e0, { x: 0.15, y: 0.955, z: -0.5 + i * 0.11, shadow: false }));
      g.add(mesh(box(2.0, 0.04, 1.3), 0x1e1a1c, { x: 0.1, y: 1.45, z: -0.6, rx: -0.95 })); // the lid, propped
      g.add(mesh(box(0.03, 0.8, 0.03), 0x1e1a1c, { x: 0.4, y: 1.25, z: -0.2, rx: -0.4, shadow: false }));
      g.add(mesh(box(0.24, 0.06, 1.3), 0xf4efe4, { x: -1.12, y: 0.74, z: 0, shadow: false })); // the keys
      for (let i = 0; i < 12; i++) g.add(mesh(box(0.14, 0.03, 0.04), 0x101010, { x: -1.08, y: 0.785, z: -0.58 + i * 0.105, shadow: false }));
      for (const [dx, dz] of [[-0.9, -0.55], [-0.9, 0.55], [0.9, 0]]) g.add(mesh(cyl(0.06, 0.05, 0.64, 6), 0x1e1a1c, { x: dx, y: 0.32, z: dz }));
      g.position.set(26.35, y, 13.4);
      furn.add(g);
      solid(25.2, 27.5, 12.7, 14.1, y - 0.2, y + 1.6);
      furn.add(mesh(box(0.4, 0.45, 1.0), 0x1e1a1c, { x: 24.75, y: y + 0.225, z: 13.4 }));
      solid(24.5, 25.2, 12.85, 13.95, y - 0.2, y + 0.9); // the bench and the accompanist on it
    }
    // the drum corner, the tuning fork on its stand, the rack of the students' instruments
    for (const [dx, dz, r, h] of [[0, 0, 0.32, 0.6], [0.6, 0.45, 0.26, 0.5], [-0.15, 0.72, 0.22, 0.75], [0.55, -0.3, 0.2, 0.42]]) {
      furn.add(mesh(cyl(r, r * 0.8, h, 10), 0x8a5a34, { x: 27.0 + dx, y: y + h / 2, z: 18.4 + dz }));
      furn.add(mesh(cyl(r * 1.02, r * 1.02, 0.03, 10), 0xe8dcc0, { x: 27.0 + dx, y: y + h, z: 18.4 + dz, shadow: false }));
    }
    solid(26.6, 27.75, 17.9, 19.5, y - 0.2, y + 0.8);
    furn.add(mesh(box(0.5, 1.0, 0.5), SAND_LIGHT, { x: 26.3, y: y + 0.5, z: 16.5 }));
    furn.add(mesh(box(0.06, 0.32, 0.04), 0xc0c0c8, { x: 26.25, y: y + 1.17, z: 16.5 }));
    furn.add(mesh(box(0.06, 0.32, 0.04), 0xc0c0c8, { x: 26.35, y: y + 1.17, z: 16.5 }));
    post(26.3, 16.5, 0.36, y - 0.2, y + 1.3);
    put(rack({ w: 1.4, with: 'staves', seed: 17 }), 27.45, y, 16.3, -HALF);
    solid(27.2, 27.75, 15.5, 17.1, y - 0.2, y + 1.7);
    // a lute and a fiddle hung on the wall
    furn.add(mesh(new THREE.SphereGeometry(0.22, 8, 6), 0xa8703a, { x: 27.62, y: y + 1.9, z: 14.9 }));
    furn.add(mesh(box(0.05, 0.6, 0.08), 0x5a3a20, { x: 27.62, y: y + 2.3, z: 14.9 }));
    const stations = [
      station(0, labels[0], 21.55, 16.6, y, -HALF, 19.55, 16.6, HALF),
      station(1, labels[1], 25.6, 14.85, y, Math.PI, 24.6, 14.7, Math.PI * 0.75),
      station(2, labels[2], 25.85, 18.35, y, HALF, 25.7, 17.3, Math.atan2(1.3, 1.1)),
    ];
    const roomBox = { ...rect(R.x0, R.x1, R.z0, R.z1), minY: Y(y - 0.1), maxY: Y(H.ceilingFront) };
    const board = newBoard(roomBox, R.x0 + 0.06, y + 2.15, 16.2, HALF, 4.0, 1.9);
    const c = { id, name: ROOMS[id]?.name ?? 'the Music Room', floor: 1, y: Y(y), seats: deskSeats, teacher: { x: X(tp.x), z: Z(tp.z), y: Y(y), facing: tFacing }, stations, box: roomBox, hall: 'theater', lamp: W(23.4, y + 2.9, 16.2) };
    Object.defineProperty(c, 'board', { get: board.ensure, enumerable: true });
    classrooms[id] = c;
    exhibitSpot(id, 0, 25.6, y, 17.2); // the tuning fork
    exhibitSpot(id, 1, 27.2, y, 15.0); // the open piano
    professor(id, tp.x, y, tp.z, tFacing);
    roomPerson(id, 0, 24.75, y, 13.4, HALF, { seat: 0.45, chore: 'plait' }); // Ravi, at the piano
    for (const x of [21.6, 24.6]) {
      lantern(furn, { x, y: y + 2.95, z: 16.2, chain: 0.45 });
      lamps.add(cyl(0.12, 0.12, 0.28, 6), 0xffd48a, { x, y: y + 2.95, z: 16.2 });
    }
    banner(furn, { x: R.x0, z: 18.8, y: y + 3.4, face: 'px', h: 1.6, w: 0.7 });
  }

  // ---------- the boards in the foyer and the playbill under the portico ----------
  const extraBoards = []; // { board, x, z, y, write }
  const foyerBoard = (bx, by, bz, width, height, content) => {
    let board = null;
    const ensure = () => {
      if (board) return board;
      board = createSign({ width, height, frame: 0x8a6a3a });
      board.group.position.set(X(bx), Y(by), Z(bz));
      board.group.rotation.y = HALF;
      board.write(content, { atOnce: true });
      live.add(board.group);
      return board;
    };
    extraBoards.push({ ensure, get: () => board, x: bx, z: bz, y: by });
  };
  foyerBoard(T.house.x1 + 0.06, 2.2, 5.0, 2.6, 1.3, { title: 'Course Catalogue', lines: ['Art, Theater & Music', 'Press E to read it'] });
  foyerBoard(T.house.x1 + 0.06, 2.7, 15.5, 3.0, 1.3, { title: 'Student Center', lines: ['Orientation  ·  Stage events  ·  Sparring', 'Sign up at the book below', 'The auditorium doors are at either end'] });
  // An open register with a velvet bookmark, gilt corners and a brass inkpot.
  put(propTable({ w: 2.1, d: 0.7, seed: 4 }), 19.65, F0, 15.5, HALF);
  solid(19.3, 20, 14.45, 16.55, F0 - 0.2, F0 + 0.95);
  const cover = F0 + 0.765;
  furn.add(mesh(box(0.55, 0.05, 0.77), VELVET_DARK, { x: 19.7, y: cover, z: 15.5 }));
  for (const side of [-1, 1]) {
    furn.add(mesh(box(0.51, 0.05, 0.35), 0xffedc2, { x: 19.7, y: cover + 0.05, z: 15.5 + side * 0.18, rx: -side * 0.1 }));
    for (const x of [19.45, 19.95]) furn.add(mesh(box(0.055, 0.055, 0.07), GILT, { x, y: cover, z: 15.5 + side * 0.353 }));
  }
  furn.add(mesh(box(0.66, 0.012, 0.031), VELVET, { x: 19.77, y: cover + 0.07, z: 15.5 }));
  furn.add(mesh(cyl(0.06, 0.11, 0.14), BRASS, { x: 19.58, y: cover + 0.07, z: 14.85 }));
  furn.add(mesh(box(0.016, 0.46, 0.07), 0xfaf4d9, { x: 19.58, y: cover + 0.31, z: 14.78, rx: -0.37 }));
  const registration = (id, x, z) => spots.push({ id, kind: 'center', label: 'Student Center · orientation & sparring', x: X(x), y: Y(F0), z: Z(z), radius: 1.65 });
  registration('center', 20.85, 15.5);
  registration('center-board', 29.8, 13.45);
  spots.push({ id: 'catalogue:theater', kind: 'catalogue', hall: 'theater', label: 'the course catalogue', x: X(20.3), z: Z(5.0), y: Y(F0), radius: 1.6 });
  // the name over the door, on the entablature
  const nameBoard = createSign({ width: 7.2, height: 0.78, frame: 0xb08a3a });
  nameBoard.group.position.set(X(30.17), Y(H.front - 0.48), Z(10));
  nameBoard.group.rotation.y = HALF;
  nameBoard.write({ title: 'Student Center   ·   The Great Theater', lines: [] }, { atOnce: true });
  live.add(nameBoard.group);
  signs.push(nameBoard);
  // the playbill: a framed board on oak posts under the portico, by the great door
  const PB = { x: 28.85, z: 6.55, y: F0 };
  for (const dz of [-0.9, 0.9]) shell.add(mesh(box(0.12, 2.5, 0.12), OAK_DARK, { x: PB.x, y: PB.y + 1.25, z: PB.z + dz }));
  shell.add(mesh(box(0.3, 0.08, 2.1), OAK_DARK, { x: PB.x, y: PB.y + 2.55, z: PB.z }));
  solid(PB.x - 0.15, PB.x + 0.15, PB.z - 0.95, PB.z + 0.95, PB.y - 0.3, PB.y + 2.6);
  let playbillBoard = null;
  let playbillText = '';
  const playbillSpot = { id: 'playbill', kind: 'playbill', label: 'read the playbill', title: 'The Playbill', x: X(29.75), z: Z(PB.z), y: Y(F0), radius: 1.4 };
  spots.push(playbillSpot);
  const events = createSign({ width: 1.85, height: 1.25, frame: 0xb08a3a });
  events.group.position.set(X(28.93), Y(F0 + 1.55), Z(13.45));
  events.group.rotation.y = HALF;
  events.write({ title: 'Student Center', lines: ['Orientation', 'Sparring sign-ups', 'Press E'] }, { atOnce: true });
  live.add(events.group);
  signs.push(events);
  for (const dz of [-0.9, 0.9]) shell.add(mesh(box(0.12, 2.5, 0.12), OAK_DARK, { x: 28.85, y: F0 + 1.25, z: 13.45 + dz }));
  solid(28.7, 29, 12.5, 14.4, F0 - 0.3, F0 + 2.6);

  // ====================================================================
  // THE STAGE: the curtain, the backdrops, the set
  // ====================================================================
  // the curtain: two halves of pleated velvet, each gathered to its own side (scale.z) to open
  const curtainHalves = [];
  for (const side of [-1, 1]) {
    const g = new THREE.Group();
    const pivot = side < 0 ? T.prosc.z0 : T.prosc.z1; // its outer edge, where it gathers
    g.position.set(T.prosc.x0 - 0.18, 0, pivot);
    const half = (T.prosc.z1 - T.prosc.z0) / 2 + 0.05;
    const n = 10;
    for (let i = 0; i < n; i++) {
      const w = half / n;
      const zz = -side * (w * (i + 0.5));
      g.add(mesh(box(0.1, T.prosc.top - S + 0.1, w + 0.02), i % 2 ? VELVET : VELVET_DARK, { x: (i % 2) * 0.07, y: (S + T.prosc.top) / 2, z: zz }));
    }
    g.add(mesh(box(0.14, 0.12, half), GILT, { x: 0.03, y: S + 0.1, z: -side * (half / 2), shadow: false })); // the fringe
    bakeDeep(g);
    stage.add(g);
    curtainHalves.push(g);
  }
  let curtainShown = 0; // 0 shut … 1 open, as drawn
  const drawCurtain = (v) => {
    curtainShown = v;
    const k = 1 - 0.86 * v;
    for (const g of curtainHalves) g.scale.z = k;
  };
  drawCurtain(0);

  // the backdrops, flown in one at a time at the back of the stage: painted cloths, lit by the stage's own light
  const dropMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  dropMat.userData.own = true;
  const drops = {};
  const drop = (name, fn) => {
    const g = new THREE.Group();
    g.name = `drop:${name}`;
    fn(g);
    bakeDeep(g);
    g.traverse((o) => {
      if (o.isMesh) {
        o.material = dropMat;
        o.castShadow = false;
      }
    });
    g.visible = false;
    stage.add(g);
    drops[name] = g;
  };
  const DX = 1.05; // where the drops hang (local x)
  const sheet = (g, color, z0, z1, y0, y1, dx = 0) => g.add(mesh(box(0.06, y1 - y0, z1 - z0), color, { x: DX + dx, y: (y0 + y1) / 2, z: (z0 + z1) / 2, shadow: false }));
  const SZ0 = 1.0;
  const SZ1 = 19.0;
  const SY1 = 9.0;
  drop('village', (g) => {
    sheet(g, 0x8fc0dc, SZ0, SZ1, S, SY1);
    sheet(g, 0xb8dceb, SZ0, SZ1, 5.0, 6.5, 0.01);
    for (const [z, r, c] of [[4, 3.4, 0x6f9a4a], [11, 4.2, 0x7aa852], [17, 3.0, 0x6a9446]]) g.add(mesh(new THREE.CylinderGeometry(r, r, 0.05, 14, 1, false, 0, Math.PI), c, { x: DX + 0.04, y: S + 1.0, z, rz: HALF, rx: 0, ry: HALF, shadow: false }));
    // the mill: its walls, its roof and its wheel
    sheet(g, 0xd8c7a0, 11.6, 15.0, S, S + 3.0, 0.06);
    g.add(mesh(hull([[DX + 0.08, S + 3.0, 11.3], [DX + 0.12, S + 3.0, 11.3], [DX + 0.08, S + 3.0, 15.3], [DX + 0.12, S + 3.0, 15.3], [DX + 0.08, S + 4.6, 13.3], [DX + 0.12, S + 4.6, 13.3]]), 0xb05a36));
    g.add(mesh(new THREE.TorusGeometry(1.0, 0.12, 4, 14), 0x5a3d26, { x: DX + 0.14, y: S + 1.1, z: 10.6, ry: HALF, shadow: false }));
    for (let i = 0; i < 4; i++) g.add(mesh(box(0.04, 2.0, 0.08), 0x5a3d26, { x: DX + 0.15, y: S + 1.1, z: 10.6, rx: (i * Math.PI) / 4, shadow: false }));
    sheet(g, 0x4f8ab0, SZ0, 11.0, S, S + 0.4, 0.05); // the millstream
    // houses down the lane
    for (const [z, w, h] of [[3.0, 2.0, 2.0], [6.0, 1.6, 1.6]]) {
      sheet(g, 0xe6d6ae, z - w / 2, z + w / 2, S + 0.4, S + 0.4 + h, 0.06);
      g.add(mesh(hull([[DX + 0.08, S + 0.4 + h, z - w / 2 - 0.2], [DX + 0.12, S + 0.4 + h, z - w / 2 - 0.2], [DX + 0.08, S + 0.4 + h, z + w / 2 + 0.2], [DX + 0.12, S + 0.4 + h, z + w / 2 + 0.2], [DX + 0.08, S + 1.4 + h, z], [DX + 0.12, S + 1.4 + h, z]]), 0xc8a35a));
    }
  });
  drop('kitchen', (g) => {
    sheet(g, 0xc89a6a, SZ0, SZ1, S, SY1);
    sheet(g, 0x8a5a3a, SZ0, SZ1, S, S + 1.0, 0.01);
    for (let i = 0; i < 3; i++) sheet(g, 0x6a4a30, 3.0, 9.0, S + 2.2 + i * 0.8, S + 2.3 + i * 0.8, 0.03); // shelves
    for (let i = 0; i < 9; i++) g.add(mesh(new THREE.SphereGeometry(0.2, 6, 4), 0xc8823a, { x: DX + 0.1, y: S + 2.45 + (i % 3) * 0.8, z: 3.5 + Math.floor(i / 3) * 2.0 + (i % 2) * 0.4, shadow: false })); // loaves
    sheet(g, 0x3a2a20, 13.0, 15.5, S + 1.2, S + 2.6, 0.04); // a window, dark with evening
    sheet(g, 0xa07048, 12.8, 15.7, S + 2.6, S + 2.75, 0.05);
  });
  drop('drape', (g) => {
    for (let i = 0; i < 18; i++) sheet(g, i % 2 ? 0x2f7f7a : 0x276a66, SZ0 + i, SZ0 + i + 1.02, S, SY1, (i % 2) * 0.06);
    for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.08, 10, 1, false, 0, Math.PI), CLOTH_GOLD, { x: DX + 0.12, y: SY1 - 0.4, z: SZ0 + 1.5 + i * 3.0, rz: HALF, rx: Math.PI, shadow: false }));
  });
  drop('night', (g) => {
    sheet(g, 0x1a2440, SZ0, SZ1, S, SY1);
    sheet(g, 0x243250, SZ0, SZ1, S, S + 2.0, 0.01);
    g.add(mesh(new THREE.CircleGeometry(0.7, 12), 0xf0e6c0, { x: DX + 0.05, y: S + 5.6, z: 14.5, ry: HALF, shadow: false })); // the moon
    const r = makeRng(5150 + 7);
    for (let i = 0; i < 40; i++) g.add(mesh(box(0.02, 0.07, 0.07), 0xf4f0d8, { x: DX + 0.04, y: S + 2.4 + r() * 5.2, z: SZ0 + 0.3 + r() * 17.4, shadow: false }));
  });
  drop('harvest', (g) => {
    sheet(g, 0xe8a05a, SZ0, SZ1, S, SY1);
    sheet(g, 0xf0c070, SZ0, SZ1, S + 3.0, S + 4.2, 0.01);
    sheet(g, 0xc8a038, SZ0, SZ1, S, S + 2.2, 0.02); // the fields
    for (let i = 0; i < 7; i++) sheet(g, 0xb08a30, SZ0, SZ1, S + 0.25 + i * 0.28, S + 0.3 + i * 0.28, 0.03);
    g.add(mesh(new THREE.CircleGeometry(1.1, 14), 0xf8d890, { x: DX + 0.05, y: S + 4.4, z: 6.0, ry: HALF, shadow: false })); // the sun, low
  });
  drop('hall', (g) => {
    sheet(g, 0xb8a080, SZ0, SZ1, S, SY1);
    for (const z of [3.0, 7.0, 13.0, 17.0]) {
      sheet(g, z < 10 ? 0x7a2e3a : 0x2f5a7a, z - 0.7, z + 0.7, S + 2.0, S + 6.0, 0.04);
      sheet(g, CLOTH_GOLD, z - 0.25, z + 0.25, S + 4.4, S + 4.9, 0.06);
    }
    sheet(g, 0x8a6a48, SZ0, SZ1, S, S + 1.2, 0.02);
  });

  // the set: small pieces stood at marks, one Group each (they move between acts)
  const setPieces = {};
  const piece = (name, fn) => {
    const g = new THREE.Group();
    g.name = `set:${name}`;
    fn(g);
    bakeDeep(g);
    g.visible = false;
    stage.add(g);
    setPieces[name] = g;
  };
  piece('goose', (g) => {
    g.add(mesh(new THREE.SphereGeometry(0.32, 8, 6), 0xf4f2ea, { y: 0.98, z: 0 }));
    g.children[0].scale.set(1, 0.8, 1.35);
    g.add(mesh(cyl(0.06, 0.08, 0.5, 6), 0xf4f2ea, { y: 1.3, z: 0.3, rx: -0.3 }));
    g.add(mesh(new THREE.SphereGeometry(0.1, 6, 4), 0xf4f2ea, { y: 1.58, z: 0.4 }));
    g.add(mesh(new THREE.ConeGeometry(0.045, 0.16, 5), 0xe08a2a, { y: 1.56, z: 0.55, rx: HALF }));
    g.add(mesh(box(0.02, 0.03, 0.03), 0x101010, { x: 0.08, y: 1.62, z: 0.44 }));
    g.add(mesh(box(0.02, 0.03, 0.03), 0x101010, { x: -0.08, y: 1.62, z: 0.44 }));
  });
  piece('sluice', (g) => {
    for (const dz of [-0.6, 0.6]) g.add(mesh(box(0.16, 1.4, 0.16), 0x5a3d26, { y: 0.7, z: dz }));
    g.add(mesh(box(0.1, 0.62, 1.2), 0x7a5534, { y: 0.35 }));
    g.add(mesh(box(0.24, 0.12, 1.5), 0x5a3d26, { y: 0.66 }));
    g.add(mesh(box(0.06, 0.04, 1.5), 0x4f8ab0, { x: 0.3, y: 0.02 }));
  });
  piece('table', (g) => {
    g.add(mesh(box(0.9, 0.08, 1.6), 0x8a6040, { y: 0.78 }));
    for (const [dx, dz] of [[-0.38, -0.72], [0.38, -0.72], [-0.38, 0.72], [0.38, 0.72]]) g.add(mesh(box(0.08, 0.76, 0.08), 0x6a4a30, { x: dx, y: 0.38, z: dz }));
    for (const dz of [-0.4, 0.1, 0.5]) g.add(mesh(new THREE.SphereGeometry(0.16, 6, 4), 0xc8823a, { x: 0.1, y: 0.9, z: dz }));
    g.add(mesh(box(0.5, 0.04, 0.4), 0xe8dcc0, { x: -0.1, y: 0.83, z: -0.05 }));
  });
  piece('oven', (g) => {
    g.add(mesh(box(1.0, 1.4, 1.6), 0xb0805a, { y: 0.7 }));
    g.add(mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.0, 10, 1, false, 0, Math.PI), 0xb0805a, { y: 1.4, rx: 0, rz: HALF, ry: 0 }));
    g.add(mesh(box(0.06, 0.6, 0.7), 0x2a1a14, { x: 0.5, y: 0.6 }));
  });
  piece('sign', (g) => {
    g.add(mesh(box(0.12, 1.8, 0.12), 0x5a3d26, { y: 0.9 }));
    g.add(mesh(box(0.08, 0.6, 1.3), 0xe6d6ae, { x: 0.08, y: 1.55 }));
    g.add(mesh(new THREE.SphereGeometry(0.16, 6, 4), 0xc8823a, { x: 0.14, y: 1.55, z: -0.3 }));
    g.add(mesh(box(0.02, 0.06, 0.6), 0x5a2a20, { x: 0.13, y: 1.5, z: 0.2 }));
  });
  piece('harp', (g) => {
    g.add(mesh(box(0.14, 1.5, 0.14), 0xa8703a, { y: 0.75, z: -0.3, rx: 0.12 }));
    g.add(mesh(box(0.12, 0.12, 0.8), 0xa8703a, { y: 1.45, z: 0.05, rx: -0.25 }));
    g.add(mesh(box(0.12, 1.2, 0.1), 0x8a5a2a, { y: 0.8, z: 0.4, rx: -0.35 }));
    for (let i = 0; i < 6; i++) g.add(mesh(box(0.01, 1.0 - i * 0.1, 0.01), 0xf0e6c8, { y: 0.85 + i * 0.04, z: -0.15 + i * 0.09, shadow: false }));
  });
  piece('drum', (g) => {
    g.add(mesh(cyl(0.38, 0.34, 0.6, 12), 0x8a3a2a, { y: 0.5 }));
    g.add(mesh(cyl(0.39, 0.39, 0.04, 12), 0xe8dcc0, { y: 0.82 }));
    for (const a of [0, 2.1, 4.2]) g.add(mesh(box(0.05, 0.5, 0.05), 0x5a3d26, { x: Math.sin(a) * 0.3, y: 0.25, z: Math.cos(a) * 0.3 }));
  });
  piece('lectern', (g) => {
    g.add(mesh(box(0.5, 1.1, 0.7), 0x7a2e3a, { y: 0.55 }));
    g.add(mesh(box(0.6, 0.06, 0.8), 0x5a3d26, { y: 1.12, rz: -0.2 }));
    g.add(mesh(box(0.05, 0.3, 0.5), CLOTH_GOLD, { x: 0.26, y: 0.7 }));
  });
  piece('lectern2', (g) => {
    g.add(mesh(box(0.5, 1.1, 0.7), 0x2f5a7a, { y: 0.55 }));
    g.add(mesh(box(0.6, 0.06, 0.8), 0x5a3d26, { y: 1.12, rz: -0.2 }));
    g.add(mesh(box(0.05, 0.3, 0.5), CLOTH_GOLD, { x: 0.26, y: 0.7 }));
  });
  piece('stool', (g) => {
    g.add(mesh(cyl(0.2, 0.2, 0.05, 8), 0x6a4a30, { y: 0.42 }));
    for (const a of [0, 2.1, 4.2]) g.add(mesh(box(0.04, 0.42, 0.04), 0x5a3d26, { x: Math.sin(a) * 0.14, y: 0.21, z: Math.cos(a) * 0.14 }));
  });
  piece('candle', (g) => {
    g.add(mesh(cyl(0.12, 0.16, 1.0, 6), 0x3a3a3f, { y: 0.5 }));
    g.add(mesh(cyl(0.05, 0.05, 0.25, 6), 0xf4ecd8, { y: 1.12 }));
  });
  for (const name of ['sheaf', 'sheaf2']) {
    piece(name, (g) => {
      g.add(mesh(cyl(0.22, 0.36, 0.9, 7), 0xd8b048, { y: 0.45 })); // the stalks, splayed at the foot
      g.add(mesh(cyl(0.42, 0.24, 0.55, 7), 0xe6c45e, { y: 1.17 })); // the ears, fanned out
      g.add(mesh(new THREE.ConeGeometry(0.42, 0.3, 7), 0xecd070, { y: 1.59 }));
      g.add(mesh(cyl(0.25, 0.25, 0.1, 7), 0x8a6a2a, { y: 0.82 })); // the band
    });
  }
  const candleFlame = glowBatch('candle');
  candleFlame.add(new THREE.ConeGeometry(0.05, 0.14, 5), 0xffd070, { y: 1.32 });
  const candleGlow = candleFlame.build();
  setPieces.candle.add(candleGlow);

  // the ghost light: a bare lamp on its stand at the stage's edge, burning while the stage is dark
  const ghost = new THREE.Group();
  ghost.name = 'ghost-light';
  ghost.add(mesh(cyl(0.18, 0.22, 0.12, 8), 0x2a2a2e, { y: 0.06 }));
  ghost.add(mesh(cyl(0.025, 0.025, 1.6, 6), 0x3a3a3f, { y: 0.86 }));
  ghost.add(mesh(new THREE.TorusGeometry(0.14, 0.012, 3, 10), 0x3a3a3f, { y: 1.78, rx: HALF }));
  bakeDeep(ghost);
  const ghostBulb = glowBatch('ghost');
  ghostBulb.add(new THREE.IcosahedronGeometry(0.1, 0), 0xfff4d8, { y: 1.78 });
  const ghostGlow = ghostBulb.build();
  ghost.add(ghostGlow);
  ghost.position.set(8.1, S, 13.4);
  stage.add(ghost);

  // the stage's light: beams down from the fly tower and pools on the boards (additive), shown while lit
  const beamMat = lightMat(0xffe6b0, 0.05);
  const poolMat = lightMat(0xffe0a0, 0.16);
  const beams = new THREE.Group();
  beams.name = 'stage-light';
  {
    const cones = [];
    const pools = [];
    const flat = (geo, x, z) => geo.toNonIndexed().applyMatrix4(new THREE.Matrix4().makeRotationX(-HALF)).translate(x, S + 0.02, z);
    for (const [z, zz] of [[6.5, 8.6], [13.5, 11.4], [10, 10]]) {
      const top = new THREE.Vector3(8.4, 9.5, z);
      const foot = new THREE.Vector3(5.6, S, zz);
      const len = top.distanceTo(foot);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), foot.clone().sub(top).normalize());
      const mid = top.clone().add(foot).multiplyScalar(0.5);
      cones.push(new THREE.ConeGeometry(1.5, len, 12, 1, true).toNonIndexed().applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1))));
      pools.push(flat(new THREE.CircleGeometry(1.6, 16), foot.x, foot.z));
    }
    pools.push(flat(new THREE.PlaneGeometry(1.2, 12), 9.9, 10));
    const strip = (geos) => geos.map((g) => {
      for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
      return g;
    });
    beams.add(new THREE.Mesh(mergeGeometries(strip(cones), false), beamMat));
    beams.add(new THREE.Mesh(mergeGeometries(strip(pools), false), poolMat));
  }
  beams.visible = false;
  stage.add(beams);
  const ghostPool = new THREE.Mesh(new THREE.CircleGeometry(1.2, 14), lightMat(0xfff0d0, 0.1));
  ghostPool.rotation.x = -HALF;
  ghostPool.position.set(8.1, S + 0.02, 13.4);
  stage.add(ghostPool);

  // the glows, folded and hung
  const glowMeshes = {};
  for (const [name, batch, parent] of [['panes', panes, shell], ['lamps', lamps, furn], ['house', houseLamps, shell], ['stage', stageLamps, furn], ['lamplit', lamplit, shell]]) {
    const m = batch.build();
    if (m) {
      parent.add(m);
      glowMeshes[name] = m;
    }
  }

  // the bench's own light (the Commons has its own lamps and no light to spare): one, kept where it serves
  let pointLight = null;
  if (light) {
    pointLight = new THREE.PointLight(0xffdcae, 0, 26, 1.0);
    pointLight.name = 'theater-light';
    group.add(pointLight);
    lights.push(pointLight);
  }

  // ====================================================================
  // the audience: a few dozen of the Commons' people, seated while a show is on
  // ====================================================================
  const audience = [];
  {
    const r = makeRng(9461);
    const free = seats.filter((s) => !s.desk);
    const want = free.filter((s) => s.tier.startsWith('r'));
    const pickN = (list, n) => {
      const out = [];
      const pool = list.slice();
      while (out.length < n && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
      return out;
    };
    const chosen = [...pickN(want.filter((s) => s.tier !== 'r0'), 11), ...pickN(want.filter((s) => s.tier === 'r0'), 2), ...pickN(free.filter((s) => s.tier.startsWith('b')), 3)];
    chosen.forEach((s, i) => {
      const p = createPerson({ parent: furn, id: `theater:audience:${i}`, role: r() < 0.6 ? 'student' : 'visitor', x: s.x, y: s.y, z: s.z, facing: s.facing, seat: 0.33, colors: COLORS });
      p.setHidden(true);
      audience.push({ person: p, seat: s, spot: seatSpot.get(s.id) });
    });
  }

  // ====================================================================
  // the performers, made the first time a show needs them
  // ====================================================================
  const compiled = Object.fromEntries((CONFIG.theater?.shows ?? []).map((s) => [s.id, compileShow(s)]));
  const rehearsal = CONFIG.theater?.rehearsalScript ? compileShow({ id: 'rehearsal', cast: { hob: {}, rose: {} }, acts: [{ name: 'Rehearsal', len: CONFIG.theater.rehearsalScript.len, beats: CONFIG.theater.rehearsalScript.beats }], minutes: 1 }) : null;
  const cast = new Map(); // `${show}:${castId}` → performer
  const jugglers = new Map();
  function performer(showId, castId) {
    const key = `${showId}:${castId}`;
    if (cast.has(key)) return cast.get(key);
    const spec = CONFIG.theater.shows.find((s) => s.id === showId)?.cast?.[castId] ?? {};
    const who = lookFor(`performer:${key}`, { woman: spec.woman ?? null, role: 'performer', colors: COLORS });
    const woman = who.woman;
    const rig = woman ? buildWoman(who.look) : buildMan(who.look);
    unburden(rig, woman);
    const chores = createChores(rig, woman ? WOMAN_D : MAN_D);
    rig.group.scale.setScalar(who.size);
    const seed = (personSeed(`performer:${key}`) % 9001) + 17;
    const anim = woman ? createWomanAnimator(rig, { seed, chores }) : createManAnimator(rig, { seed, chores });
    rig.group.updateMatrixWorld(true);
    skinFigure(rig.group, rig.cloth, { wear: PERFORMER_SKIN });
    anim.reset({ seat: 0, chore: null });
    rig.group.visible = false;
    rig.group.name = `performer:${key}`;
    stage.add(rig.group);
    // a seated player brings a stool, set where her seat should be
    let seatStool = null;
    if (spec.seat) {
      const h = (woman ? FIGURE.seat : 0.385) * who.size;
      seatStool = new THREE.Group();
      seatStool.add(mesh(cyl(0.2, 0.2, 0.05, 8), 0x6a4a30, { y: h - 0.025 }));
      for (const a of [0, 2.1, 4.2]) seatStool.add(mesh(box(0.04, h - 0.05, 0.04), 0x5a3d26, { x: Math.sin(a) * 0.14, y: (h - 0.05) / 2, z: Math.cos(a) * 0.14 }));
      bakeDeep(seatStool);
      seatStool.visible = false;
      stage.add(seatStool);
    }
    const p = {
      key, showId, castId, name: spec.name ?? castId, rig, anim, woman, size: who.size, seat: !!spec.seat, dancing: !!spec.dancing, seatStool,
      intent: { seat: spec.seat ? 1 : 0, chore: null, gaze: null, speak: false },
      shown: false, fresh: true, x: 0, z: 0, facing: HALF,
    };
    cast.set(key, p);
    return p;
  }
  function juggleBalls(key) {
    if (jugglers.has(key)) return jugglers.get(key);
    const g = new THREE.Group();
    for (const c of [0xd04a2a, 0xe0b23a, 0x3a7ad0]) g.add(mesh(new THREE.IcosahedronGeometry(0.065, 0), c, { shadow: false }));
    g.visible = false;
    stage.add(g);
    jugglers.set(key, g);
    return g;
  }

  // ====================================================================
  // the programme
  // ====================================================================
  let manual = null; // { show, at } — started by hand (the test world)
  let eventDrop = null; // a student event temporarily borrows the stage, never changing the clock
  let stopped = null; // the scheduled sitting stopped by hand: its start (ms)
  const showById = (idOrKind) => (CONFIG.theater?.shows ?? []).find((s) => s.id === idOrKind) ?? (CONFIG.theater?.shows ?? []).find((s) => s.kind === idOrKind) ?? null;
  const sittingWords = (s, date) => (s ? { show: s.show, id: s.show.id, title: s.show.title, kind: s.show.kind, what: s.show.what, at: s.at, until: s.until, manual: !!s.manual, when: whenWords(s.at, date) } : null);
  function sittingNow(date = clock()) {
    if (manual) {
      const until = new Date(manual.at.getTime() + compiled[manual.show.id].length * 1000);
      if (date < until && date >= manual.at) return { show: manual.show, at: manual.at, until, manual: true };
      manual = null;
    }
    const s = sittingAt(date, CONFIG.theater?.shows ?? [], compiled);
    if (s && stopped === s.at.getTime()) return null;
    return s;
  }
  function rehearsing(date) {
    const R = CONFIG.theater?.rehearsal;
    if (!R || !rehearsal) return false;
    const h = date.getHours();
    const m = date.getMinutes();
    return h >= R.from && h < R.to && m >= R.minutes[0] && m < R.minutes[1];
  }
  const shows = {
    reserveStage(backdrop) {
      eventDrop = backdrop;
      if (backdrop) drawCurtain(1);
    },
    now: () => sittingWords(sittingNow(), clock()),
    next: () => {
      const date = clock();
      return sittingWords(nextSitting(date, CONFIG.theater?.shows ?? [], compiled), date);
    },
    // start a show now (by its id or its kind): the test world's `show <id>` — false if there is none such
    start(idOrKind) {
      const show = showById(idOrKind);
      if (!show) return false;
      manual = { show, at: clock() };
      stopped = null;
      return true;
    },
    stop() {
      const s = sittingNow();
      if (!s) return false;
      if (s.manual) manual = null;
      else stopped = s.at.getTime();
      return true;
    },
    caption: () => (current.near ? current.caption : null), // what he can hear: only in the house, on the stage or the balcony
    mode: () => current.mode,
    playbill() {
      const date = clock();
      const lines = [];
      const now = sittingNow(date);
      if (now) lines.push(`On now: ${now.show.title} — ${now.show.what}. Until ${clockWords(now.until)}. Come in and take any seat.`);
      const nx = nextSitting(date, CONFIG.theater?.shows ?? [], compiled);
      if (nx) lines.push(`${whenWords(nx.at, date)}: ${nx.show.title} — ${nx.show.what}.`);
      lines.push(programmeLine());
      lines.push('Every show is free. Watching pays nothing; just enjoy it.');
      return { title: 'The Playbill', lines };
    },
    programme: () => programmeLines(),
    compiled,
  };
  playbillSpot.playbill = () => shows.playbill();
  playbillSpot.shows = shows;

  // the week's programme in a few lines
  function programmeLines() {
    return (CONFIG.theater?.shows ?? []).map((s) => {
      const slots = [{ days: s.days, hour: s.hour }, ...(s.also ?? [])].map((sl) => `${dayWords(sl.days)} at ${[].concat(sl.hour).map((h) => clockWords(new Date(2000, 0, 1, Math.floor(h), Math.round((h % 1) * 60)))).join(' and ')}`);
      return `${s.title} (${s.what}): ${slots.join('; ')}.`;
    });
  }
  function programmeLine() {
    const evening = (CONFIG.theater?.shows ?? []).flatMap((s) => [s, ...(s.also ?? [])].flatMap((sl) => [].concat(sl.hour))).filter((h) => h >= 18);
    const lo = Math.min(...evening);
    const hi = Math.max(...evening);
    return `A show every evening at ${clockWords(new Date(2000, 0, 1, lo))} and on the hour until ${clockWords(new Date(2000, 0, 1, hi))}, and matinees on the weekend.`;
  }

  // ====================================================================
  // update: the stage by the clock, the people by where he is
  // ====================================================================
  const current = { mode: 'dark', show: null, tau: 0, caption: null, act: -1, sittingAt: null, near: false };
  let lastTau = -1;
  let lastSitting = null;
  let furnSeen = false;
  let boardsMade = false;
  let pbCheck = 0;
  const audienceGaze = { x: X(6.5), y: Y(S + 1.4), z: Z(10) };
  const stageGaze = { x: X(15), y: Y(1.6), z: Z(10) };
  const headAt = { x: 0, y: 0, z: 0 };
  const markPos = (m) => (Array.isArray(m) ? m : MARKS[m] ?? null);
  const placePiece = (name, at) => {
    const g = setPieces[name];
    if (!g) return;
    const spec = typeof at === 'object' && !Array.isArray(at) ? at : { at };
    const p = markPos(spec.at);
    if (!p) return;
    g.position.set(p[0] + (spec.dx ?? 0), S, p[1] + (spec.dz ?? 0));
    g.rotation.y = spec.ry ?? HALF;
    g.visible = true;
  };

  function stepStage(dt, date, near, playerPos) {
    const sit = eventDrop ? null : sittingNow(date);
    let mode = 'dark';
    let comp = null;
    let tau = 0;
    let castOf = null;
    if (eventDrop) {
      mode = 'show';
    } else if (sit) {
      mode = 'show';
      comp = compiled[sit.show.id];
      tau = ((date - sit.at) / 1000) % comp.cycle;
      castOf = sit.show.id;
    } else if (rehearsing(date)) {
      mode = 'rehearsal';
      comp = rehearsal;
      const R = CONFIG.theater.rehearsal;
      const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), R.minutes[0]);
      tau = ((date - start) / 1000) % comp.cycle;
      castOf = 'miller';
    }
    const key = sit ? `${sit.show.id}@${sit.at.getTime()}` : mode;
    if (key !== lastSitting) {
      lastSitting = key;
      lastTau = -1;
    }
    current.mode = mode;
    current.near = near;
    current.show = sit?.show ?? null;
    current.tau = tau;
    current.sittingAt = sit?.at ?? null;

    // the curtain, the backdrop and the set
    const want = eventDrop ? 1 : comp ? curtainAt(comp.curtain, tau) : 0;
    const v = curtainShown + clamp(want - curtainShown, -dt / 2.4, dt / 2.4);
    if (Math.abs(v - curtainShown) > 1e-4) drawCurtain(v);
    const ai = comp ? actAt(comp, tau) : -1;
    if (ai !== current.act || !comp) {
      current.act = ai;
      for (const d of Object.values(drops)) d.visible = false;
      for (const p of Object.values(setPieces)) p.visible = false;
      if (eventDrop) drops[eventDrop].visible = true;
      const act = comp?.acts?.[ai];
      if (act && mode === 'show') {
        if (act.backdrop && drops[act.backdrop]) drops[act.backdrop].visible = true;
        for (const [name, at] of Object.entries(act.props ?? {})) placePiece(name, at);
      }
    }
    // the demonstration table, the ghost light and the lights
    const T0 = classrooms.ibarguen?.put;
    const clear = mode === 'dark';
    if (T0) {
      T0.table.visible = clear;
      T0.tableCollider.y0 = clear ? Y(S - 0.2) : Y(-100);
      T0.tableCollider.y1 = clear ? Y(S + 1.0) : Y(-99);
    }
    ghost.visible = clear;
    ghostPool.visible = clear;
    const lit = mode === 'show' ? clamp(curtainShown * 1.4, 0.35, 1) : mode === 'rehearsal' ? 0.5 : 0;
    beams.visible = lit > 0.01;
    beamMat.opacity = beamMat.userData.opacity * lit;
    poolMat.opacity = poolMat.userData.opacity * lit;
    if (glowMeshes.stage) glowMeshes.stage.material.color.setScalar(0.18 + 0.82 * (mode === 'show' ? 1 : mode === 'rehearsal' ? 0.4 : 0));
    if (glowMeshes.house) glowMeshes.house.material.color.setScalar(mode === 'show' ? 1 - 0.7 * curtainShown : 1);
    if (glowMeshes.panes) glowMeshes.panes.material.color.setScalar(0.25 + 0.75 * (1 - daylight.night));
    if (glowMeshes.lamplit) {
      glowMeshes.lamplit.visible = daylight.night > 0.05;
      glowMeshes.lamplit.material.color.setScalar(0.9 * daylight.night);
    }
    // the stage's light on the painted cloths and on the players
    const lightOn = mode === 'show' ? 0.35 + 0.65 * curtainShown : mode === 'rehearsal' ? 0.55 : 0;
    dropMat.color.setScalar(0.25 + 0.65 * lightOn);
    stageGlow.value = 0.5 * lightOn;

    // the caption
    let cap = comp ? captionAt(comp, tau) : null;
    if (cap) {
      const showDef = mode === 'show' ? sit.show : CONFIG.theater.shows.find((s) => s.id === 'miller');
      const name = cap.who ? showDef?.cast?.[cap.who]?.name ?? cap.who : null;
      cap = { who: cap.who, name, text: cap.text, sing: cap.sing, rehearsal: mode === 'rehearsal' };
    }
    current.caption = cap;

    // the music and the applause: as their moments pass, if he is near enough to hear
    const heard = CONFIG.theater?.heard ?? 30;
    const d = playerPos ? Math.hypot(playerPos.x - X(6), playerPos.z - Z(10)) : Infinity;
    const vol = near ? Math.pow(clamp(1 - d / heard, 0, 1), 1.3) : 0;
    if (comp && lastTau >= 0 && tau >= lastTau && vol > 0.01) {
      for (const s of comp.sounds) {
        if (s.t > lastTau && s.t <= tau) {
          if (s.tune) sfx.stageTune?.(s.tune, vol);
          if (s.applause) sfx.applause?.(vol);
        }
      }
      for (const c of comp.curtain) if (c.open && c.t > lastTau && c.t <= tau && c.t < 4) sfx.stageBell?.(vol * 0.7);
    }
    lastTau = tau;

    // the performers: those of this show (or the rehearsal's two), drawn while he is in the house
    const want2 = new Set();
    if (comp && near) {
      const ids = mode === 'rehearsal' ? Object.keys(comp.per) : comp.castIds;
      for (const id of ids) {
        const p = performer(castOf, id);
        want2.add(p.key);
        const st = performerAt(comp.per[id] ?? [], tau);
        stepPerformer(p, st, dt, comp, tau);
      }
    }
    for (const p of cast.values()) {
      if (!want2.has(p.key) && p.shown) hidePerformer(p);
    }
  }

  function hidePerformer(p) {
    p.shown = false;
    p.fresh = true;
    p.rig.group.visible = false;
    if (p.seatStool) p.seatStool.visible = false;
    const j = jugglers.get(p.key);
    if (j) j.visible = false;
  }

  function stepPerformer(p, st, dt, comp, tau) {
    if (!st.shown) {
      if (p.shown) hidePerformer(p);
      return;
    }
    const g = p.rig.group;
    const jumped = p.fresh || Math.hypot(st.x - p.x, st.z - p.z) > 0.6; // set down at a mark, not walked there
    p.x = st.x;
    p.z = st.z;
    // which way: along the way walked, else as told
    let want = HALF;
    if (st.walking && st.dir) want = Math.atan2(st.dir[0], st.dir[1]);
    else if (typeof st.face === 'string' && st.face in STAGE_FACE) want = STAGE_FACE[st.face];
    else if (st.face) {
      const other = cast.get(`${p.showId}:${st.face}`);
      const at = other?.shown ? [other.x, other.z] : markPos(st.face);
      if (at) want = Math.atan2(at[0] - p.x, at[1] - p.z);
    }
    if (jumped) p.facing = want;
    else {
      const dd = wrap(want - p.facing);
      p.facing += Math.sign(dd) * Math.min(Math.abs(dd), dt * 4.5);
    }
    const back = p.seat ? p.anim.seatBack * p.size : 0;
    if (p.seat && p.seatStool) {
      p.seatStool.position.set(p.x - Math.sin(p.facing) * back, S, p.z - Math.cos(p.facing) * back);
      p.seatStool.visible = true;
    }
    g.position.set(p.x, S, p.z);
    g.rotation.y = p.facing;
    if (jumped) {
      p.anim.reset({ seat: p.seat ? 1 : 0, chore: null });
      g.updateMatrixWorld(true);
    }
    g.visible = true;
    p.shown = true;
    p.fresh = false;
    const juggling = st.chore === 'juggle';
    p.intent.chore = juggling ? 'tend' : st.walking && !p.dancing ? null : st.chore ?? null;
    const cap = captionAt(comp, tau);
    p.intent.speak = !!cap && cap.who === p.castId;
    p.intent.gaze = null;
    p.anim.update(Math.min(dt, 0.1), p.intent);
    if (st.bow > 0) {
      p.rig.chest.rotation.x += st.bow;
      if (p.rig.head) p.rig.head.rotation.x += st.bow * 0.35;
    }
    // the juggler's three balls, thrown in a fountain over her hands
    const j = juggling ? juggleBalls(p.key) : jugglers.get(p.key);
    if (j) {
      j.visible = juggling;
      if (juggling) {
        const t = tau * 2.6;
        const fx = Math.sin(p.facing);
        const fz = Math.cos(p.facing);
        const sx = Math.cos(p.facing);
        const sz = -Math.sin(p.facing);
        j.children.forEach((b, i) => {
          const u = (t + i / 3) % 1;
          const side = (Math.floor(t + i / 3) % 2 ? 1 : -1) * (0.5 - u) * 0.36;
          const h = 1.05 * p.size + Math.sin(u * Math.PI) * 0.75;
          b.position.set(p.x + fx * 0.36 + sx * side, S + h, p.z + fz * 0.36 + sz * side);
        });
      }
    }
  }

  // the people of the rooms and the audience: shown and stepped from near
  function stepPeople(dt, playerPos, near) {
    headAt.x = playerPos.x;
    headAt.y = playerPos.y + 1.15;
    headAt.z = playerPos.z;
    const inRoom = (roomId, pad = 2.5) => {
      const c = classrooms[roomId];
      if (!c) return false;
      const b = c.box;
      if (roomId === 'ibarguen') return near;
      return playerPos.x > b.minX - pad && playerPos.x < b.maxX + pad && playerPos.z > b.minZ - pad && playerPos.z < b.maxZ + pad && Math.abs(playerPos.y - c.y) < 2.5;
    };
    for (const e of [...teacherPeople, ...roomPeople]) {
      const show = inRoom(e.room);
      if (show === e.person.hidden) e.person.setHidden(!show);
      if (!show) continue;
      const told = e.entry.told > 0;
      if (told) e.entry.told--;
      const d = Math.hypot(e.person.x - playerPos.x, e.person.z - playerPos.z);
      const attends = d < 6 && Math.abs(e.person.y - playerPos.y) < 2;
      e.person.update(dt, { gaze: told ? e.entry.gaze : attends ? headAt : null, speak: told ? e.entry.speak : false, far: d > 14 });
    }
    const seated = current.mode === 'show' && near;
    for (const a of audience) {
      if (seated === a.person.hidden) a.person.setHidden(!seated);
      if (a.spot) a.spot.off = current.mode === 'show';
      if (!seated) continue;
      const d = Math.hypot(a.person.x + O.x - playerPos.x, a.person.z + O.z - playerPos.z);
      a.person.update(dt, { gaze: audienceGaze, far: d > 9 });
    }
  }

  function update(dt, playerPos = null, opts = {}) {
    void opts;
    const date = clock();
    const pp = playerPos ?? { x: X(-1000), y: Y(0), z: Z(-1000) };
    const lx = pp.x - O.x;
    const lz = pp.z - O.z;
    const ly = pp.y - O.y;
    // in the house (or at its doors, or on the balcony, the landing or the stage): where the stage can be seen
    const near = lx > 0.3 && lx < 21 && lz > 0.3 && lz < 19.7 && ly > -1 && ly < 9;
    // the furnishing within: drawn only from near the building
    const ax = Math.max(-2 - lx, 0, lx - 32);
    const az = Math.max(-2 - lz, 0, lz - 22);
    const close = ax * ax + az * az < 30 * 30;
    furn.visible = close;
    stage.visible = close;
    live.visible = close;
    furnSeen = furnSeen || close;
    if (close && !boardsMade) {
      boardsMade = true;
      for (const b of boardsList) b.ensure();
      for (const b of extraBoards) b.ensure();
    }
    if (close) {
      for (const b of boardsList) {
        const board = b.get();
        if (!board) continue;
        const bx = Math.max(b.box.minX - pp.x, 0, pp.x - b.box.maxX);
        const bz = Math.max(b.box.minZ - pp.z, 0, pp.z - b.box.maxZ);
        const pad = b.box.minY > O.y + 2 ? 1.0 : 9; // the rooms upstairs: from within; the stage's: from the house
        board.group.visible = bx * bx + bz * bz < pad * pad && Math.abs(pp.y - b.box.minY) < 3.5;
        if (board.group.visible) board.update(dt);
      }
      for (const b of extraBoards) {
        const board = b.get();
        if (board) board.group.visible = lx > T.house.x1 - 0.2 && lx < T.front.x0 + 0.3 && Math.hypot(pp.x - X(b.x), pp.z - Z(b.z)) < 14 && Math.abs(ly - b.y) < 4; // from the foyer
      }
    }
    // the playbill, written afresh when what it says changes
    pbCheck -= dt;
    const pbNear = Math.hypot(lx - PB.x, lz - PB.z) < 26;
    if (pbNear && pbCheck <= 0) {
      pbCheck = 2;
      const card = shows.playbill();
      const text = card.lines.slice(0, 2).join('|');
      if (!playbillBoard) {
        playbillBoard = createSign({ width: 1.75, height: 1.25, frame: 0xb08a3a });
        playbillBoard.group.position.set(X(PB.x + 0.08), Y(PB.y + 1.55), Z(PB.z));
        playbillBoard.group.rotation.y = HALF;
        live.add(playbillBoard.group);
        signs.push(playbillBoard);
      }
      if (text !== playbillText) {
        playbillText = text;
        const now = sittingNow(date);
        const nx = nextSitting(date, CONFIG.theater?.shows ?? [], compiled);
        const lines = [];
        if (now) lines.push('On now:', now.show.title, cap(now.show.what));
        if (nx) lines.push(`${whenWords(nx.at, date)}:`, nx.show.title);
        playbillBoard.write({ title: 'The Playbill', lines: lines.length ? lines : ['Nothing tonight'] }, { atOnce: true });
      }
    }
    if (playbillBoard) playbillBoard.group.visible = pbNear && lx > T.front.x0;
    nameBoard.group.visible = lx > T.front.x0; // the name over the door, from outside
    events.group.visible = pbNear && lx > T.front.x0;

    stepStage(dt, date, near, pp);
    stepPeople(dt, pp, near);

    // the bench's light: over the stage while it is lit, else in the room he is in
    if (pointLight) {
      const at = lampFor(pp);
      if (at) pointLight.position.set(at.x, at.y, at.z);
      pointLight.intensity += ((at ? at.intensity : 0) - pointLight.intensity) * Math.min(1, dt * 4);
    }
  }

  // where a room light would serve him best: { x, y, z, intensity } in the world, or null
  function lampFor(playerPos) {
    const lx = playerPos.x - O.x;
    const lz = playerPos.z - O.z;
    const ly = playerPos.y - O.y;
    for (const c of Object.values(classrooms)) {
      if (c.id === 'ibarguen') continue;
      const b = c.box;
      if (playerPos.x > b.minX && playerPos.x < b.maxX && playerPos.z > b.minZ && playerPos.z < b.maxZ && playerPos.y > b.minY - 0.5 && playerPos.y < b.maxY) return { ...c.lamp, intensity: 14 };
    }
    if (lx > 0.5 && lx < 19 && lz > 0.5 && lz < 19.5 && ly < 9) return { ...W(7.5, current.mode === 'show' ? 6.5 : 7.5, 10), intensity: current.mode === 'show' ? 18 : current.mode === 'rehearsal' ? 12 : 8 };
    if (lx > 19 && lx < 28 && lz > 0.5 && lz < 19.5) return { ...W(23.6, 3.4, 10), intensity: 10 };
    return null;
  }

  // ====================================================================
  // camera rooms (the first that holds him wins), places, the bake
  // ====================================================================
  room('studio', T.studio.x0, T.studio.x1, T.studio.z0, T.studio.z1, F1 - 0.2, 7.5, H.ceilingFront - 0.3);
  room('music', T.music.x0, T.music.x1, T.music.z0, T.music.z1, F1 - 0.2, 7.5, H.ceilingFront - 0.3);
  room('landing', T.landing.x0 - 0.5, T.landing.x1, T.landing.z0, T.landing.z1, F1 - 0.2, 7.5, H.ceilingFront - 0.3);
  room('balcony', T.balcony[0].x0 - 0.25, T.house.x0, 0.5, 19.5, 3.7, 7.5, H.ceilingHouse - 0.3, 3.6);
  room('gallery', T.gallery.x0, T.gallery.x1 + 0.2, T.gallery.z0, T.gallery.z1, T.gallery.y - 0.2, 7.5, 15, 3.0);
  room('stair', T.stair.x0, T.front.x0, T.stair.z0 - 0.1, T.stair.z1 + 0.1, 0.0, F1 + 0.1, H.ceilingFront - 0.3, 3.2);
  room('stage', 0.5, T.apron.x1, 0.5, 19.5, 0.9, 4.2, 14.5, 4.2);
  room('under-balcony', T.balcony[0].x0, T.house.x0, 0.5, 19.5, -0.2, 3.0, 3.35, 2.6);
  room('house', T.prosc.x1, T.house.x0, 0.5, 19.5, -0.2, 3.0, H.ceilingHouse - 0.3, 4.2);
  room('foyer', T.house.x1, T.front.x0, 0.5, 19.5, -0.2, 3.0, F1 - 0.6, 3.4);

  const P = (x, y, z, facing) => ({ x: X(x), y: Y(y), z: Z(z), facing });
  Object.assign(places, {
    theater: P(31.6, 0, 10, -HALF),
    portico: P(29.6, F0, 10, -HALF),
    playbill: P(29.9, F0, PB.z, -HALF),
    center: P(29.8, F0, 13.45, -HALF),
    foyer: P(26.2, F0, 6.0, -HALF),
    house: P(11.3, F0, 10, HALF),
    'theater-seat': P(17.6, rowY(5), 10, -HALF),
    stage: P(6.6, S, 10, HALF),
    wings: P(5.2, S, 2.4, Math.PI),
    'lighting-gallery': P(2.2, T.gallery.y, 17.6, HALF),
    balcony: P(17.9, F1, 10, -HALF),
    landing: P(19.9, F1, 10, -HALF),
    studio: P(25.0, F1, 4.4, -HALF),
    'music-room': P(25.0, F1, 15.6, -HALF),
  });

  bakeDeep(shell, { smallBelow: 0.3 });
  bakeDeep(furn, { smallBelow: 0.6 });
  furn.traverse((o) => {
    if (o.isMesh && !o.isSkinnedMesh) o.castShadow = false;
  });

  // ---------- what it holds (the bench holds it to the budget) ----------
  const count = (root) => {
    let tris = 0;
    let meshes = 0;
    root.traverse((o) => {
      if (!(o.isMesh || o.isPoints) || !o.geometry) return;
      meshes++;
      if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    });
    return { triangles: Math.round(tris), meshes };
  };

  const teachers = Object.fromEntries(teacherPeople.map((e) => [e.id, e.face]));
  return {
    id: 'theater',
    group,
    colliders,
    boxes,
    rooms,
    classrooms,
    spots,
    lights,
    signs,
    places,
    teachers, // the three professors: faces (update only says where to look; the theater steps them)
    people, // the rooms' own people: faces, as a peak's place.people
    shows,
    update,
    lampFor,
    door: W(29.6, F0, 10),
    origin: { ...O },
    // for the benches
    walkable,
    seats: seats.map((s) => ({ ...s, x: X(s.x), z: Z(s.z), y: Y(s.y) })),
    audience: audience.map((a) => a.person),
    performers: () => [...cast.values()],
    current: () => ({ ...current, curtain: curtainShown }),
    stats: () => ({ shell: count(shell), furnishing: count(furn), stage: count(stage), boards: count(live), all: count(group), colliders: colliders.length, spots: spots.length, seats: seats.length, audience: audience.length, performers: cast.size }),
    dispose() {
      group.traverse((o) => {
        o.geometry?.dispose?.();
        if (o.material?.userData?.own) o.material.dispose();
        if (o.material?.map?.isCanvasTexture) {
          o.material.map.dispose();
          o.material.dispose();
        }
      });
    },
  };
}
