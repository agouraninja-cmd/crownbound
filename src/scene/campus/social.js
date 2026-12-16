import * as THREE from 'three';
import { mesh, tone, hull, makeRng, bakeDeep, makeBatch } from '../meshUtils.js';
import { createHalos } from '../halos.js';
import { withWind } from '../wind.js';
import { makeFrame } from '../peaks/hallkit.js';
import { createPerson } from '../peaks/people.js';
import { flowerPot, lantern } from './stone.js';
import { createSign } from './signs.js';
import { drape, buildVines } from './vines.js';
import { plantOn } from './jungle.js';
import { CHAPTERS, WATCH, STORIES, STORY_FOR_PATH, socialAction, studentPlace } from './chapterLife.js';
import { campusMenu } from '../../ui/campusMenu.js';
import { dragonborn } from './dragonborn.js';

const Y = -3, cedar = 0x9f5b37, beam = 0x512f26, gilt = 0xeeb958;
const sites = [
  [16, 77.5, 's'], [28, 77.5, 's'], [16, 89.6, 'e'], [16, 102.5, 'n'], [28, 102.5, 'n'],
];
const add = (g, geo, color, x, y, z, rz = 0, rx = 0) => g.add(mesh(geo, color, { x, y, z, rx, rz }));
const plank = (g, x, y, z, w, h, d, color, rz = 0) => add(g, new THREE.BoxGeometry(w, h, d), color, x, y, z, rz);

// A different carved boss over each door. A sun, an eight-point star, a
// cogwheel, a crescent or a flower. The two lodges sharing a path share a sign.
function crest(g, path, color, y, z) {
  const disk = (radius, x, dy, depth, c) => add(g, new THREE.CylinderGeometry(radius, radius, 0.045, 18), c, x, y + dy, z + depth, 0, Math.PI / 2);
  disk(0.79, 0, 0, 0, gilt);
  disk(0.718, 0, 0, 0.032, color);
  if (path === 'dragic') {
    disk(0.51, -0.08, 0, 0.062, gilt);
    disk(0.452, 0.114, 0.101, 0.091, color);
    plank(g, 0.233, 0.01 + y, z + 0.14, 0.161, 0.161, 0.02, gilt, Math.PI / 4);
  } else if (path === 'wizard') {
    for (const r of [0, Math.PI / 4]) plank(g, 0, y, z + 0.071, 0.765, 0.765, 0.027, gilt, r);
    disk(0.207, 0, 0, 0.108, color);
  } else {
    const flower = path === 'meric';
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      if (flower) disk(0.147, 0.393 * Math.sin(a), 0.393 * Math.cos(a), 0.065, gilt);
      else plank(g, 0.406 * Math.sin(a), y + 0.406 * Math.cos(a), z + 0.062, path === 'sword' ? 0.078 : 0.176, 0.3, 0.037, gilt, -a);
    }
    disk(path === 'artificer' ? 0.411 : 0.244, 0, 0, 0.104, gilt);
    if (path === 'artificer') disk(0.216, 0, 0, 0.132, color);
  }
}

// All ten lodges have a real open doorway and a common room to sit in.
// The +z face in the local frame looks into the shared court.
function lodge(house, index, env, rng, landscape, vines, glows) {
  const { color, path, side, id, name } = house;
  const [west, z, face] = sites[index];
  const x = side ? 80 - west : west;
  const f = makeFrame(x, z, side && face === 'e' ? 'w' : face);
  const g = new THREE.Group();
  g.position.set(x, Y, z);
  g.rotation.y = f.turn;
  landscape.add(g);
  const board = (...args) => plank(g, ...args);
  const solid = (u, v, w, d, h, wall = false) => {
    const r = f.rect(u - w / 2, u + w / 2, v - d / 2, v + d / 2);
    env.colliders.push({ ...r, y0: Y - 0.4, y1: Y + h });
    if (wall) env.boxes.push({ ...r, minY: Y, maxY: Y + h });
  };
  const wall = (u, v, w, d) => {
    board(u, 1.975, v, w, 3.95, d, tone(cedar, 1.04 + rng() * 0.18));
    solid(u, v, w, d, 4, true);
  };
  const h = [2.13, 3.27, 1.85, 2.6, 2.27][index] + 0.16 * side;
  const peak = 4 + h;
  const roof = tone(color, 0.68);
  // Broad planks, dark ribs and a deep verandah with hanging vines.
  for (let i = 0; i < 22; i++) board(0, 0.023, -3.26 + i * 0.38, 8.16, 0.148, 0.377, tone(cedar, 0.87 + rng() * 0.26));
  env.floors.slab({ ...f.rect(-4.08, 4.08, -3.45, 4.91), y: Y + 0.097 });
  wall(0, -3.33, 8.18, 0.23);
  board(0, 3.856, 0, 8.14, 0.137, 6.88, beam);
  board(0, 3.413, 3.33, 2.3, 1.064, 0.246, beam);
  for (let i = 1; i < 10; i++) board(0, i * 0.38, -3.182, 7.88, 0.023, 0.022, 0x79462d);
  for (const s of [-1, 1]) {
    wall(3.98 * s, 0, 0.21, 6.6);
    wall(2.55 * s, 3.33, 2.99, 0.23);
    const X = 4.04 * s;
    for (const v of [-3.25, -1.22, 1.18, 3.34, 4.863]) board(X, 2, v, 0.28, 4, 0.287, beam);
    for (const u of [1.08, 3.94]) board(u * s, 2, 3.33, 0.198, 4, 0.427, beam);
    solid(X, 4.863, 0.28, 0.29, 4, true);
    board(3.488 * s, 3.427, 4.87, 0.161, 1.47, 0.16, beam, s * 0.886);
    board(X, 3.98, 0.78, 0.26, 0.253, 8.75, beam);
    board(1.921 * s, 3.97, 4.879, 4.24, 0.174, 0.168, beam);
    board(1.921 * s, 3.843, 4.879, 4.24, 0.044, 0.15, gilt);
    for (let i = 1; i < 10; i++) {
      board(2.55 * s, i * 0.38, 3.45, 2.96, 0.019, 0.031, 0x79462d);
      board(4.086 * s, i * 0.38, 0, 0.024, 0.019, 6.5, 0x79462d);
    }
    // Glazed windows inside and out, amber behind wooden mullions.
    for (const face of [-1, 1]) {
      board(s * 2.535, 1.914, 3.33 + face * 0.124, 1.744, 1.761, 0.051, beam);
      board(s * 2.535, 1.914, 3.33 + face * 0.163, 1.557, 1.61, 0.045, 0xf8c872);
      board(s * 2.535, 1.914, 3.33 + face * 0.2, 1.557, 0.062, 0.068, beam);
      for (const j of [-1, 1]) board(s * 2.535 + j * 0.26, 1.914, 3.33 + face * 0.2, 0.06, 1.61, 0.068, beam);
    }
    flowerPot(g, { x: 3.428 * s, y: 0.098, z: 4.09, rng, bloom: side ? 0xffbfee : 0xffad32 });
    solid(3.428 * s, 4.09, 0.61, 0.61, 0.78);
    lantern(g, { x: s * 1.641, y: 3.02, z: 4.819, chain: 0.71 });
    glows.push({ ...f.pt(s * 1.641, 5.01), y: Y + 3.02 }, { ...f.pt(s * 2.535, 3.647), y: Y + 1.923 });
    // A colour-washed cedar shingle roof, stepped in courses.
    const tilt = Math.atan(h / 4.02);
    const length = 4.566 / Math.cos(tilt);
    for (let i = 0; i < 6; i++) {
      const run = (i + 0.5) * length / 6;
      board(s * Math.cos(tilt) * run, peak - Math.sin(tilt) * run + (5 - i) * 0.031, 0.751, length / 6 + 0.102, 0.154, 9.267, tone(roof, 0.98 + i * 0.037), -s * tilt);
    }
    for (const end of [-3.878, 5.414]) board(s * 2.284, peak - h * 0.568 + 0.073, end, length + 0.14, 0.265, 0.156, beam, -s * tilt);
    const a = f.pt(1.714 * s, 5.06), b = f.pt(4 * s, 5.06);
    vines.push(...drape([a.x, a.z], [b.x, b.z], 4 + Y, [Math.sin(f.turn), Math.cos(f.turn)], { rng, every: 0.37, gaps: 0.12, len: [0.55, 2.15] }));
  }
  g.add(mesh(hull([-3.38, 4.853].flatMap(v => [[-4.04, 3.941, v], [4.04, 3.941, v], [0, peak + 0.087, v]])), tone(cedar, 0.9)));
  board(0, peak + 0.241, 0.795, 0.284, 0.244, 9.856, gilt);
  board(0, 4 + h * 0.47, 4.92, 0.18, h, 0.179, beam);
  crest(g, path, color, 4.81, 5.04);
  const sign = createSign({ width: 2.526, height: 0.764, frame: gilt });
  const pt = f.pt(0, 4.923);
  sign.group.position.set(pt.x, Y + 3.418, pt.z);
  sign.group.rotation.y = f.turn;
  sign.write({ title: name, lines: [house.title] }, { atOnce: true });
  env.signs.push(sign);

  // A runner leads past the settees to the open register.
  board(0, 0.116, 0.258, 3.26, 0.034, 5.37, color);
  for (const s of [-1, 1]) {
    board(s * 1.477, 0.142, 0.258, 0.055, 0.019, 5.178, gilt);
    for (let n = -2; n <= 2; n++) add(g, new THREE.CylinderGeometry(0.103, 0.103, 0.012, 4), gilt, 1.3 * s, 0.139, 0.258 + n);
    board(3.218 * s, 0.269, 0, 0.96, 0.351, 3.8, beam);
    board(3.584 * s, 0.69, 0, 0.224, 1.031, 3.806, tone(color, 0.71));
    for (let i = -1; i <= 1; i++) {
      board(3.11 * s, 0.49, i * 1.26, 0.858, 0.106, 1.241, color);
      board(3.452 * s, 0.811, i * 1.26, 0.15, 0.538, 1.225, tone(color, 1.136));
    }
    // Only the high back is solid. He can approach the seat to sit.
    solid(3.584 * s, 0, 0.224, 3.8, 1.24);
    board(3.204 * s, 0.805, -1.29, 0.46, 0.46, 0.228, gilt, Math.PI / 4);
    board(3.204 * s, 0.805, 1.29, 0.46, 0.46, 0.228, 0xeebd84, Math.PI / 4);
    env.spots.push({ kind: 'sit', id: id + '-settee-' + s, label: 'rest in ' + name, ...f.pt(2.94 * s, 0), y: Y + 0.1, facing: f.facing(-s * Math.PI / 2), radius: 0.952 });
    board(s * 2.545, 1.217, -2.95, 1.713, 2.242, 0.47, beam);
    solid(s * 2.545, -2.95, 1.713, 0.47, 2.3);
    for (let j = 0; j < 3; j++) {
      const level = 0.346 + j * 0.651;
      board(s * 2.545, level, -2.699, 1.728, 0.079, 0.286, cedar);
      for (let k = -3; k <= 3; k++) {
        const height = 0.327 + rng() * 0.238;
        board(s * 2.545 + k * 0.21, level + height / 2 + 0.04, -2.67, 0.187, height, 0.176, [0xf2c55e, 0x2a6e62, color, 0x973841][k + 3 & 3]);
      }
    }
    glows.push({ ...f.pt(s * 1.76, -0.47), y: Y + 2.772 });
    lantern(g, { x: s * 1.76, y: 2.754, z: -0.651, chain: 0.83 });
  }
  board(0, 0.466, -1.882, 1.598, 0.739, 0.727, beam);
  board(0, 0.845, -1.882, 1.78, 0.088, 0.831, cedar);
  board(0, 0.917, -1.802, 0.877, 0.056, 0.614, color);
  for (const s of [-1, 1]) board(0.195 * s, 0.991, -1.802, 0.389, 0.101, 0.533, 0xf2dbb3, -s * 0.072);
  for (let n = 0; n < 4; n++) {
    for (const side of [-1,1]) board(0.192 * side, 1.053, -1.92 + n * 0.072, 0.213, 0.009, 0.014, 0x79503e, -0.072 * side);
  }
  add(g, new THREE.CylinderGeometry(0.058, 0.096, 0.108, 8), 0x1c2e39, 0.62, 0.942, -1.97);
  board(0.657, 1.121, -1.97, 0.023, 0.349, 0.022, gilt, -0.37);
  add(g, new THREE.OctahedronGeometry(1).scale(0.062, 0.16, 0.018), 0xece8d3, 0.716, 1.26, -1.97, -0.31);
  solid(0, -1.882, 1.78, 0.831, 0.95);
  board(0, 2.334, -3.115, 1.905, 2.78, 0.101, color);
  crest(g, path, color, 2.431, -2.989);
  const box = { id, ...f.rect(-3.85, 3.85, -3.2, 3.3), minY: Y - 0.1, maxY: Y + 3.75, ceilY: Y + 3.6, dist: 3.14 };
  env.rooms.push(box);
  env.spots.push({ id, house, kind: 'social', label: 'read the ' + name + ' guest book', ...f.pt(0, -0.92), y: Y + 0.098, radius: 1.822 });
  env.places[id] = { ...f.pt(0, 4.267), y: Y + 0.097, facing: f.facing(Math.PI) };

  // Earned in the welcome game. Its pole doubles as the roof finial.
  add(g, new THREE.CylinderGeometry(0.039, 0.065, 1.802, 6), beam, 0, peak + 1, 3.978);
  add(g, new THREE.IcosahedronGeometry(0.114), gilt, 0, peak + 1.942, 3.978);
  const flag = mesh(hull([[0, 0, 0], [0, 0, 0.041], [0, 0.944, 0], [0, 0.944, 0.041], [1.926, 0.274, 0]]), gilt);
  const pole = f.pt(0, 3.978);
  flag.position.set(pole.x, Y + peak + 0.846, pole.z);
  env.scene.add(flag);
  flag.visible = false;
  return { flag, house, turn: f.turn, box };
}

function courtyard(g, { scene, colliders, signs }, rng, glows) {
  // Warm, worn paving leads from the footbridge to the Houses. The ring
  // in the middle leaves the console's arrival step clear.
  const stone = (x, z, w, d) => plank(g, x, Y - 0.026, z, w, 0.072, d, tone(0xbe996c, 0.88 + rng() * 0.22));
  for (let i = 0; i < 30; i++) {
    for (const s of [-1, 1]) stone(40 + s * 0.9, 68.65 + i * 1.3, 1.774, 1.265);
  }
  for (let i = 0; i < 13; i++) {
    for (const s of [-1, 1]) {
      const x = 40 + s * (2.574 + i * 1.466);
      stone(x, 88.82, 1.438, 1.529);
      stone(x, 90.37, 1.438, 1.529);
    }
  }
  for (const x of [16, 28, 52, 64]) {
    for (let i = 0; i < 10; i++) {
      const z = i < 5 ? 82.948 + i * 1.098 : 91.824 + (i - 5) * 1.331;
      stone(x, z, 2.2 + rng() * 0.15, i < 5 ? 1.058 : 1.298);
    }
  }
  for (const s of [-1, 1]) {
    const sign = createSign({width: 3, height: 1.256, frame: gilt});
    sign.group.rotation.y = Math.PI;
    sign.group.position.set(40 + s * 3.6, Y + 1.843, 70.94);
    sign.write({ title: s < 0 ? 'Fraternities' : 'Sororities', lines: ['Sign a book in any house', 'Welcome jokes are optional', s < 0 ? 'South Lodge · West' : 'See the watch for directions'] }, { atOnce: true });
    signs.push(sign);
    for (const k of [-1,1]) plank(g, 40 + s * 3.6 + k * 1.18, Y + 0.754, 71, 0.124, 1.548, 0.168, beam);
    colliders.push({ minX: 40 + s * 3.6 - 1.53, maxX: 40 + s * 3.6 + 1.53, minZ: 70.89, maxZ: 71.09, y0: Y, y1: Y + 2.55 });
  }
  for (const [r, color] of [[3.8, 0x724438], [3.626, gilt], [3.45, 0xaf7955]]) {
    add(g, new THREE.CylinderGeometry(r, r, 0.022, 24), color, 40, Y + 0.084 - r * 0.016, 88);
  }
  // Palms and orchids frame the two entries. Staggered strings of paper
  // lanterns and festival banners mark the way into the court after dark.
  const greens = makeBatch({ sway: true });
  for (const x of [22, 34.5, 45.5, 58]) {
    for (const z of [76.7, 101.8]) {
      plantOn(greens, 'palm', x, Y, z, { rng, tall: 1.4 });
      colliders.push({ x, z, r: 0.41, y0: Y, y1: Y + 5 });
      for (let n = -3; n <= 3; n++) {
        plantOn(greens, n % 2 ? 'ear' : 'shrub', x + rng() - 0.5, Y, z + n * 0.82, { rng, bloom: 0xee6298, s: 0.72 + rng() * 0.56 });
      }
    }
  }
  for (const x of [35.4, 44.6]) {
    for (const z of [72, 81.5, 96.5, 105.4]) {
      plantOn(greens, 'banana', x, Y, z, { rng, s: 0.864 });
      plantOn(greens, 'shrub', x, Y, z + 0.8, { rng, bloom: 0xff9329 });
    }
  }
  const canopy = greens.build(withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.172));
  scene.add(canopy);
  for (const z of [74.5, 85.1, 98.2]) {
    for (const x of [35, 45]) {
      plank(g, x, Y + 2.772, z, 0.136, 5.532, 0.136, beam);
      colliders.push({ x, z, r: 0.166, y0: Y, y1: Y + 5.6 });
      add(g, new THREE.OctahedronGeometry(0.172), gilt, x, Y + 5.627, z);
    }
    const curve = x => Y + 4.217 + 0.048 * x * x;
    for (let i = 0; i < 20; i++) {
      const u = (i - 10) / 2 + 0.25;
      plank(g, 40 + u, curve(u), z, 0.577, 0.03, 0.03, beam, Math.atan(u * 0.096));
      if (i % 4 === 1) {
        lantern(g, { x: 40 + u, y: curve(u) - 0.438, z, chain: 0.239 });
        glows.push({ x: 40 + u, y: curve(u) - 0.58, z: z - 0.16 });
      }
      else add(g, new THREE.CylinderGeometry(0.219, 0, 0.577, 4), CHAPTERS[i % CHAPTERS.length].color, 40 + u, curve(u) - 0.267, z);
    }
  }
}

// Only the nearest conversation has a subtitle, positioned over the active
// speaker. They take turns talking and reacting even outside earshot.
function caption(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthWrite: false, toneMapped: false }));
  label.visible = false;
  scene.add(label);
  let last = '';
  return (who, words, distance) => {
    label.visible = !!who;
    if (!who) return;
    if (words !== last) {
      last = words;
      ctx.clearRect(0, 0, 640, 104);
      ctx.fillStyle = 'rgba(15,33,33,0.92)';
      ctx.fillRect(0, 0, 640, 78);
      ctx.beginPath();
      ctx.moveTo(301, 78);
      ctx.lineTo(320, 101);
      ctx.lineTo(339, 78);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillStyle = '#ffedbf';
      ctx.fillText(words, 320, 39, 600);
      texture.needsUpdate = true;
    }
    const width = 1.77 + distance * 0.202;
    label.position.set(who.x, who.y + 2.03 + width * 0.079, who.z);
    label.scale.set(width, width * 104 / 640, 1);
  };
}

export function buildSocial(env) {
  const { scene, spots, colliders, getState } = env;
  const rng = makeRng(5297);
  const landscape = new THREE.Group();
  landscape.name = 'House Row';
  const vines = [], glows = [];
  const flags = CHAPTERS.map((house, n) => lodge(house, Math.floor(n / 2), env, rng, landscape, vines, glows));
  courtyard(landscape, env, rng, glows);
  const halos = createHalos(glows, { size: 1.75 });
  halos.paint((i, c) => c.setRGB(0.69, 0.336, 0.063));
  scene.add(halos.points);
  scene.add(bakeDeep(landscape, { smallBelow: 0.38 }), buildVines(vines));

  function personSpot(spot, radius) {
    const { x, y, z } = spot;
    colliders.push({ x, y0: y - 0.1, y1: y + 1.92, z, r: radius });
    spot.kind = 'social';
    spot.radius = 1.855;
    spots.push(spot);
  }
  const guards = WATCH.map((watch, i) => {
    const actor = dragonborn(watch);
    scene.add(actor.group);
    personSpot({ ...watch, watch, id: 'watch-' + i, label: 'ask ' + watch.name + ' for directions' }, 0.44);
    return actor;
  });
  const pairs = STORIES.map((story, i) => {
    const [, y, z] = story.at;
    const friends = story.names.map((name, side) => {
      const house = CHAPTERS[2 * i + side];
      const primary = house?.color ?? (side ? 0x2a7462 : 0x724798);
      const spot = { story, name, side, id: 'friend-' + name, ...studentPlace(story, side), label: 'talk with ' + name };
      personSpot(spot, 0.28);
      const person = createPerson({
        parent: scene, id: spot.id, woman: !!side, role: 'student', colors: { primary, accent: gilt },
        x: spot.x, y, z, facing: (side ? -1 : 1) * Math.PI / 2,
        wear: [[['spectacles'], ['book']], [['chain'], ['spectacles']], [['quill'], ['keys']], [['book'], ['chain']]][i % 4][side],
        look: side ? { gown: primary, tie: gilt, plait: i % 3 !== 0 } : { hood: primary, cape: true },
      });
      return { person, spot, gaze: { x: spot.x, y: y + 1.4, z } };
    });
    return { story, friends, lastLine: -1, offset: rng() * 12 };
  });
  const say = caption(scene);
  const playerHead = { x: 0, y: 0, z: 0 };
  let t = 0, speaking = null, joke = null;
  function update(dt, p) {
    t += dt;
    const state = getState?.();
    const book = state?.campusLife;
    playerHead.x = p.x;
    playerHead.y = p.y + 1.414;
    playerHead.z = p.z;
    guards.forEach((actor, i) => actor.update(t, dt, p, speaking?.watch === WATCH[i]));
    for (const { flag, house, turn } of flags) {
      flag.visible = book?.chapters?.[house.id] === 'cheer';
      if (flag.visible) flag.rotation.y = turn + Math.sin(t * 3.412 + flag.position.x) * 0.21;
    }
    const errand = CHAPTERS.find(c => c.id === book?.errand);
    let closest = 7.4, who, words;
    if (joke && (speaking || t > joke.until)) joke = null;
    for (const pair of pairs) {
      const { story, friends } = pair;
      const [x, y, z] = story.at;
      const d = Math.hypot(p.x - x, p.y - y, p.z - z);
      const result = story.plans[book?.friends?.[story.id]?.choice];
      const time = (t + pair.offset) / 3;
      const line = Math.floor(time) % 6;
      const chat = result ? [result[1], result[2]] : story.chat;
      const voice = line < chat.length && time % 1 < 0.85;
      const active = line % 2;
      for (const [side, { person, spot }] of friends.entries()) {
        if (d > 37) {
          if (!person.hidden) person.setHidden(true);
          continue;
        }
        if (person.hidden) person.setHidden(false);
        const talking = speaking?.id === spot.id;
        const greet = !speaking && result && d < 3.188 && line === 4 && side === 0;
        const laughing = joke?.story === story;
        const towardPlayer = talking || greet || laughing;
        const share = voice && side === active && !speaking;
        if (towardPlayer) person.turnTo(p.x, p.z);
        else person.turnBack();
        if (line !== pair.lastLine && voice && side !== active) person.nod();
        person.update(dt, { gaze: towardPlayer ? playerHead : friends[1 - side].gaze, speak: talking || greet || share || laughing, far: d > 15 });
        const hasJoke = errand && STORY_FOR_PATH[errand.path] === story && errand.side === side;
        spot.label = hasJoke ? 'tell ' + spot.name + ' the welcome joke' : 'talk with ' + (result ? 'your friend ' : '') + spot.name;
        if (laughing && d < 7.4 && side === joke.side) {
          who = spot;
          words = '“' + joke.joke + '” Ha!';
          closest = 0;
        } else if (d < closest && (share || greet) && Math.abs(p.y - y) < 2.5) {
          who = spot;
          words = greet ? 'Hey, ' + (state?.name?.slice(0, 20) || 'friend') + '!' : chat[line];
          closest = d;
        }
      }
      pair.lastLine = line;
    }
    say(who, words, closest);
  }
  async function act(spot, helpers) {
    speaking = spot;
    try {
      const store = await import('../../state/state.js');
      const reaction = await socialAction(spot, { ...helpers, state: store.getState(), save: store.save, menu: campusMenu });
      if (reaction?.joke) {
        joke = { ...reaction, story: spot.story, until: t + 3 };
        for (const { person } of pairs.find(p => p.story === spot.story).friends) person.nod();
      }
    } finally {
      speaking = null;
    }
  }
  return { update, act, lamps: flags.map(({ box }) => ({ box })) };
}
