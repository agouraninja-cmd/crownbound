import * as THREE from 'three';
import { batch, makeSpot } from './meetingKit.js';
import { makeRng } from '../meshUtils.js';
import { dressSurface } from './surfaces.js';

// The basement and the room beyond the clock share one floor. All coordinates are
// local to the clock, +z toward the stairs. Only the inset panel loses collision.
const PI = Math.PI, TAU = 2 * PI;
const brass = 0xeeb445, gold = 0xffd66c, bronze = 0x95532d, oak = 0x693c25;
const iron = 0x3c3541, ruby = 0xb31929, wine = 0x650e1d;
const notes = [0xff4534, 0xffce47, 0x74caff];
const potions = [
  [0xff4930, 0xff8d34, 0xb162ff],
  [0xff8d34, 0xffdf45, 0x41ffd0],
  [0xb162ff, 0x41ffd0, 0x78c8ff],
];
const rect = (x0, x1, z0, z1, height) => ({ x0, x1, z0, z1, height });
const mark = (x, z, facing = 0) => ({ x, z, facing });

// The crimson runner's small diamond repeat stays legible close up. Filtering
// reduces it to the base velvet shade at the far end of the room.
function brocade() {
  const size = 128, pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = 4 * (y * size + x);
    const u = Math.abs(x % 64 - 32), v = Math.abs(y % 64 - 32);
    const edge = Math.abs(u + v - 32);
    const woven = edge < 1.5 || Math.abs(edge - 6) < .5 || u + v < 7 || Math.min(u, v) < 2 && u + v < 16;
    const value = (woven ? 238 : 162) + (x + y) % 3 * 8;
    pixels.set([value, value, value, 255], i);
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 14);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

export function wizardRoom() {
  const group = new THREE.Group();
  group.name = 'martia-clock-basement';
  // The landing, treads and walking surface all use the same stair dimensions.
  const foot = 8, count = 16, run = .36, rise = .18, halfWidth = 2;
  const top = foot + count * run, height = count * rise, door = top + 4;
  const floorAt = (z) => rise * THREE.MathUtils.clamp(Math.floor((z - foot) / run) + 1, 0, count);
  const points = {
    exit: mark(0, door - .48), seal: mark(0, .55),
    orrery: mark(0, -10), cauldron: mark(-5.65, -6.6, PI / 2), chimes: mark(5.65, -6.6, -PI / 2),
    wizard1: mark(-3.85, -11.6, .55), wizard2: mark(3.85, -11.6, -.55),
  };
  const walls = [
    rect(-4.5, -4, 0, 8), rect(4, 4.5, 0, 8), rect(-halfWidth, halfWidth, door, door + .4),
    rect(-8.5, -8, -16, 0), rect(8, 8.5, -16, 0), rect(-8, 8, -16.5, -16),
    rect(-8, -1.55, -.23, .23), rect(1.55, 8, -.23, .23),
    rect(-1.05, 1.05, -11.05, -8.95, 3.1), rect(-6.4, -4.9, -7.35, -5.85, 1.2), rect(5.25, 6.05, -7.83, -5.37, 4.1),
  ];
  const closed = rect(-1.55, 1.55, -.23, .23);
  const rand = makeRng(0x5a4e);
  const spot = makeSpot();
  const lambert = () => new THREE.MeshLambertMaterial({ vertexColors: true });
  const stone = dressSurface(lambert(), 'stone');
  const floor = dressSurface(lambert(), 'paving');
  const timber = dressSurface(lambert(), 'oak');
  const gate = dressSurface(lambert(), 'stone');
  const cloth = lambert();
  const carpet = new THREE.MeshLambertMaterial({ vertexColors: true, map: brocade() });
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .39, metalness: .36 });
  const bright = new THREE.MeshBasicMaterial({ vertexColors: true });
  const glass = new THREE.MeshPhongMaterial({ vertexColors: true, transparent: true, opacity: .8,
    specular: 0xffefed, shininess: 81, side: THREE.DoubleSide });
  const shade = new THREE.MeshBasicMaterial({ vertexColors: true, map: spot, transparent: true, depthWrite: false });
  const glow = new THREE.PointsMaterial({ map: spot, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, size: 1.35, depthWrite: false });
  function lamp(parent, x, y, z, color, power, reach) {
    const light = new THREE.PointLight(color, power, reach);
    light.position.set(x, y, z);
    parent.add(light);
    return light;
  }
  function contact(b, x, z, w, d) {
    b.piece(shade, 0x170c15, new THREE.PlaneGeometry(w, d), x, .038, z, -PI / 2);
  }
  function lights(parent, stars, material) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(stars.flatMap(([x, y, z]) => [x, y, z]), 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(stars.flatMap(s => new THREE.Color(s[3]).toArray()), 3));
    const mesh = new THREE.Points(geo, material);
    parent.add(mesh);
    return mesh;
  }
  function sun(b, x, y, z, r, material = metal) {
    b.hoop(material, gold, x, y, z, r * .55, .024);
    for (let i = 0; i < 16; i++) {
      const a = i * TAU / 16;
      const length = r * (i % 2 ? .63 : .95);
      b.box(material, i % 2 ? brass : gold, x - Math.sin(a) * length / 2, y + Math.cos(a) * length / 2, z, .045 * r, length, .035, a);
    }
    b.ball(material, 0xff9d2e, x, y, z, r * .19);
  }

  // Winding room. The three wheels over the seam turn tooth for tooth.
  const base = batch(group, 'clock-stairs');
  base.box(floor, 0x9d978e, 0, -.16, 4, 8, .32, 8);
  base.box(timber, 0x634638, 0, 6, 4, 8, .15, 8);
  // The little dial set into the floor sits within casting range.
  for (const r of [.77, .89]) base.hoop(metal, brass, 0, .012, 1.92, r, .019, PI / 2);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    base.box(metal, i % 3 ? bronze : brass, .48 * Math.sin(a), .014, 1.92 + .48 * Math.cos(a), .05, .014, i % 3 ? .23 : .5, 0, a);
  }
  base.post(metal, brass, 0, .011, 1.92, .162, .022);
  const width = 2 * halfWidth, depth = door - foot;
  for (let i = 0; i < count; i++) {
    const h = (i + 1) * rise, z = foot + (i + .5) * run;
    base.box(stone, 0xa89482, 0, h / 2, z, width, h, run);
    base.box(stone, 0xd1bda2, 0, h - .03, z - run / 2, width, .06, .05);
  }
  base.box(floor, 0x9d978e, 0, height - .16, (top + door) / 2, width, .32, door - top);
  base.box(timber, 0x634638, 0, 6, foot + depth / 2, width, .15, depth);
  base.box(stone, 0x8d7868, 0, 3, door + .2, width, 6, .4);
  for (const side of [-1, 1]) {
    const x = side * halfWidth;
    walls.push(side < 0 ? rect(-4, x, foot, door + .4) : rect(x, 4, foot, door + .4));
    base.box(stone, 0x8d7868, side * 3, 3, foot + .2, 2, 6, .4);
    base.box(stone, 0xa89c93, x + side * .2, 3, foot + depth / 2, .4, 6, depth);
    // Oak rails and wall lamps lead down to the winding room.
    base.piece(timber, oak, new THREE.BoxGeometry(.1, .11, Math.hypot(top - foot, height)),
      x - side * .12, 1 + height / 2, (foot + top) / 2, -Math.atan2(rise, run));
    for (const z of [foot + run, (foot + top) / 2, top - run]) {
      const railY = 1 + (z - foot) * rise / run;
      base.box(metal, bronze, x - side * .09, railY - .08, z, .2, .12, .1);
      base.box(metal, iron, x - side * .07, floorAt(z) + 1.94, z, .16, .52, .24);
      base.post(bright, 0xffca63, x - side * .17, floorAt(z) + 1.94, z, .095, .33);
    }
    base.box(timber, oak, side * .77, height + 1.18, door - .1, .18, 2.36, .2);
  }
  base.box(timber, oak, 0, height + 2.44, door - .1, 1.76, .16, .2);
  for (let i = 0; i < 8; i++) base.box(timber, 0x763e29, (i - 3.5) * .17, height + 1.18, door - .05, .163, 2.36, .1);
  for (const y of [.4, 2.04]) base.box(metal, iron, .425, height + y, door - .12, .51, .08, .04);
  base.ball(metal, brass, -.47, height + 1.02, door - .18, .066);
  lamp(group, 0, height + 1.8, top, 0xffbf79, 8, 7);
  base.box(stone, 0xb4a291, 0, 6.31, 0, 3.1, 5.38, .4);
  const basementLights = [];
  const pendulums = [];
  for (const s of [-1, 1]) {
    base.box(stone, 0xa89c93, s * 4.2, 3, 4, .4, 6, 8);
    base.box(stone, 0xb4a291, s * 4.775, 4.5, 0, 6.45, 9, .4);
    base.box(timber, oak, s * 3.75, 5.35, 4, .4, .46, 8);
    base.box(timber, oak, s * 3.71, .32, 4, .62, .63, 7.6);
    base.box(metal, bronze, s * 3.65, .69, 4, .75, .11, 7.6);
    base.box(metal, bronze, s * 3.66, 5, 2.6, .76, .23, .29);
    base.box(timber, oak, s * 3.62, 5.5, 5.6, .6, .32, 1.92);
    base.box(metal, bronze, s * 1.92, .037, 3.5, .08, .02, 6.55);
    base.box(metal, brass, s * 1.92, .039, 4.71, .33, .02, .33, 0, PI / 4);
    walls.push(rect(s * 3.7 - .34, s * 3.7 + .34, .2, 7.8));
    for (const z of [1.1, 4, 7.1]) {
      base.box(timber, oak, s * 3.74, 2.75, z, .38, 5.5, .38);
      base.box(metal, bronze, s * 3.74, 1, z, .41, .2, .41);
      base.box(metal, bronze, s * 3.49, 2.01, z, .41, .073, .1);
      base.post(metal, bronze, s * 3.35, 2.04, z, .16, .22);
      base.post(bright, 0xffca63, s * 3.35, 2.28, z, .116, .29);
      base.post(metal, bronze, s * 3.35, 2.51, z, .04, .17, .18);
      basementLights.push([s * 3.35, 2.28, z, 0xffb142]);
    }
    const bob = batch(group, 'pendulum', s * 3.4, 5, 2.6, s * PI / 2);
    bob.box(metal, bronze, 0, -1.76, 0, .09, 3.56, .09);
    bob.piece(metal, brass, new THREE.CylinderGeometry(.4, .4, .13, 32), 0, -3.52, 0, PI / 2);
    bob.hoop(metal, gold, 0, -3.52, -.07, .33, .035);
    pendulums.push(bob.finish());
    walls.push(rect(s * 3.4 - .19, s * 3.4 + .19, 1.48, 3.72));
    for (const z of [5, 5.62, 6.24]) {
      base.post(metal, bronze, s * 3.5, 3.55, z, .022, 4.2);
      base.post(metal, brass, s * 3.5, 1.39 + (z - 5) * .61, z, .21, .86);
    }
    walls.push(rect(s * 3.5 - .23, s * 3.5 + .23, 4.79, 6.45));
    for (const face of [-1, 1]) {
      base.box(stone, 0xb7a28b, s * 1.81, 1.76, face * .29, .51, 3.52, .26);
      for (const y of [.2, 3.36]) base.box(metal, bronze, s * 1.81, y, face * .29, .52, .25, .29);
    }
  }
  for (const z of [1.1, 4, 7.1]) base.box(timber, oak, 0, 5.71, z, 8, .37, .4);
  base.finish();
  lights(group, basementLights, glow);
  lamp(group, .25, 2.95, 2.8, 0xffbb76, 11, 8);

  function gear(x, y, z, n) {
    const b = batch(group, 'winding-wheel', x, y, z);
    const r = n * .032;
    b.hoop(metal, bronze, 0, 0, 0, r - .073, .09);
    b.hoop(metal, brass, 0, 0, .076, r - .067, .023);
    for (let i = 0; i < n; i++) {
      const a = i * TAU / n;
      b.box(metal, brass, -r * Math.sin(a), r * Math.cos(a), 0, .09, .16, .135, a);
    }
    for (let i = 0; i < 4; i++) b.box(metal, bronze, 0, 0, 0, .087, r * 1.88, .1, PI * i / 4);
    b.ball(metal, brass, 0, 0, .012, .125);
    return b.finish();
  }
  const wheels = [gear(0, 4.64, .37, 24), gear(-1.28, 4.64, .37, 16), gear(1.28, 4.64, .37, 16)];

  // Casting leaves the outline glimmering but clears the stones and the solid.
  const panel = batch(group, 'hour-seal');
  panel.box(gate, 0xb4a291, 0, 1.81, 0, 3.1, 3.62, .4);
  panel.finish();
  const sigil = batch(group, 'hour-seal-inlay');
  for (const r of [1.09, 1.19]) sigil.hoop(metal, brass, 0, 1.84, .231, r, .022);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    sigil.box(bright, gold, .98 * Math.sin(a), 1.84 + .98 * Math.cos(a), .235, .042, i % 3 ? .1 : .21, .03, -a);
  }
  sun(sigil, 0, 1.84, .257, .83, bright);
  sigil.finish();
  const shimmer = batch(group, 'unsealed-edges');
  for (const s of [-1, 1]) shimmer.box(bright, gold, s * 1.52, 1.8, 0, .032, 3.6, .47);
  shimmer.box(bright, gold, 0, 3.59, 0, 3.07, .03, .46);
  shimmer.finish().visible = false;

  // The hour room: ribbed vault, saffron silk and a carpet woven like a dial.
  const hall = new THREE.Group();
  hall.name = 'hour-room';
  hall.visible = false;
  group.add(hall);
  const h = batch(hall, 'hour-room-architecture');
  const halo = [];
  h.box(floor, 0xc8baad, 0, -.16, -8, 16, .32, 16);
  h.box(stone, 0xd49755, 0, 4.5, -16.18, 16, 9, .36);
  h.box(timber, wine, 0, 9, -8, 16, .2, 16);
  h.box(cloth, ruby, 0, .01, -7.75, 6, .018, 14.8);
  h.box(carpet, 0x990f23, 0, .02, -7.75, 5.12, .004, 14.45);
  for (const r of [2.18, 2.42]) h.hoop(metal, brass, 0, .025, -10, r, .018, PI / 2);
  for (let i = 0; i < 32; i++) {
    const a = i * TAU / 32;
    h.box(metal, i % 2 ? bronze : gold, 1.57 * Math.sin(a), .025, -10 + 1.57 * Math.cos(a), .11, .008, i % 2 ? .6 : 1.05, 0, a);
  }
  for (const s of [-1, 1]) {
    h.box(stone, 0xe2b660, 8.19 * s, 4.5, -8, .38, 9, 16);
    for (const x of [2.58, 2.92]) h.box(cloth, gold, s * x, .023, -7.75, .041, .008, 14.8);
    for (let i = 0; i < 40; i++) h.box(cloth, brass, s * 2.75, .023, -14.96 + .37 * i, .13, .009, .13, 0, PI / 4);
    for (const y of [.25, 3.63, 4.98]) {
      h.box(timber, oak, 7.87 * s, y, -8, .29, .26, 16);
      h.box(metal, brass, 7.71 * s, y, -8, .052, .044, 16);
    }
    for (const z of [-.57, -4.42, -8.72, -12.42, -15.5]) {
      h.post(stone, 0xc3824a, 7.42 * s, 2.63, z, .31, 5.26, .37);
      for (const y of [.2, .55, 4.68, 5.08]) h.post(metal, brass, 7.42 * s, y, z, .49, .17);
      walls.push(rect(7.42 * s - .49, 7.42 * s + .49, z - .49, z + .49));
      h.box(metal, bronze, s * 6.96, 3.18, z, .83, .08, .08);
      h.post(metal, brass, s * 6.65, 3.4, z, .29, .19, .095);
      h.ball(bright, gold, s * 6.65, 3.64, z, .18);
      halo.push([s * 6.65, 3.65, z, 0xff9b26]);
    }
    // A pair of fluted banners flank the great clock.
    for (let i = 0; i < 19; i++) {
      const u = (i - 9) / 9, edge = .58 * Math.abs(u);
      h.box(cloth, Math.abs(u) > .92 ? gold : (i % 3 ? ruby : 0x931225), s * 4.91 + u * 1.57, 4.13 + edge / 2, -15.56 + .06 * Math.cos(i * 2), .187, 6.3 - edge, .16);
    }
    sun(h, s * 4.91, 4.72, -15.29, 1.36);
    // Upholstered reading benches and the book presses in the side aisles.
    h.box(timber, oak, s * 4.86, .26, -14.64, 3.47, .5, 1.16);
    h.box(cloth, ruby, s * 4.86, .55, -14.64, 3.46, .15, 1.17);
    h.box(cloth, wine, s * 4.86, 1, -15.16, 3.46, .94, .15);
    for (const dx of [-1.3, 1.3]) h.box(cloth, 0xefad2c, s * 4.86 + dx, .92, -14.95, .6, .58, .27, dx * .08);
    contact(h, 4.86 * s, -14.64, 6.77, 3);
    walls.push(rect(4.86 * s - 1.74, 4.86 * s + 1.74, -15.44, -14.05, 1.52));
    for (const z of [-2.46, -10.55]) {
      h.box(timber, 0x391a19, s * 7.66, 1.71, z, .58, 3.3, 2.76);
      for (const dz of [-1.33, 1.33]) h.box(timber, oak, s * 7.49, 1.72, z + dz, .74, 3.44, .15);
      for (let j = 0; j < 6; j++) {
        const y = .28 + j * .62;
        h.box(timber, oak, s * 7.51, y, z, .81, .08, 2.79);
        h.box(metal, brass, s * 7.08, y, z, .052, .017, 2.73);
        if (j === 5) break;
        for (let v = -1.22; v < 1.04; ) {
          const w = .074 + rand() * .139, height = .23 + rand() * .3;
          const color = [wine, ruby, 0x254645, 0x884230, 0x304268, 0xa05e24][Math.floor(rand() * 6)];
          h.box(cloth, color, s * 7.28, y + .04 + height / 2, z + v + w / 2, .31, height, w);
          h.box(metal, brass, s * 7.12, y + .04 + height * .7, z + v + w / 2, .017, .024, w * .79);
          v += w + .013;
        }
      }
      walls.push(rect(s * 7.5 - .45, s * 7.5 + .45, z - 1.39, z + 1.39));
    }
  }
  for (const z of [-.57, -4.42, -8.72, -12.42, -15.5]) {
    const arch = new THREE.TorusGeometry(7.42, .21, 8, 48, PI);
    h.piece(metal, brass, arch.scale(1, .47, 1), 0, 5.08, z);
    const timberArch = new THREE.TorusGeometry(7.42, .34, 8, 48, PI);
    h.piece(timber, oak, timberArch.scale(1, .47, 1), 0, 5.33, z);
    for (const s of [-1, 1]) {
      h.box(cloth, ruby, 4.63 * s, 7.07, z, .22, .96, .33);
      h.ball(metal, gold, 4.63 * s, 6.48, z, .21);
    }
  }
  h.piece(cloth, wine, new THREE.CylinderGeometry(3.26, 3.26, .1, 64), 0, 4.36, -15.78, PI / 2);
  for (const r of [1.38, 2.47, 3.06, 3.21]) h.hoop(metal, gold, 0, 4.36, -15.62, r, .051);
  for (let i = 0; i < 60; i++) {
    const a = i * TAU / 60;
    h.box(metal, gold, -2.75 * Math.sin(a), 4.36 + 2.75 * Math.cos(a), -15.6, i % 5 ? .05 : .125, i % 5 ? .14 : .46, .09, a);
  }
  sun(h, 0, 4.36, -15.53, 2.37, bright);
  const hand = batch(hall, 'comet-hand', 0, 4.36, -15.01);
  hand.box(metal, brass, 0, .87, 0, .1, 3.1, .09);
  hand.box(bright, gold, 0, 2.34, .01, .31, .31, .12, PI / 4);
  hand.ball(metal, bronze, 0, 0, 0, .15);
  hand.finish();
  for (const [x, z] of [[-2.8, -4.9], [2.8, -4.9], [-2.8, -12.6], [2.8, -12.6]]) {
    h.post(metal, bronze, x, 7.67, z, .02, 2.64);
    h.hoop(metal, brass, x, 4.42, z, .87, .064, PI / 2);
    for (let j = 0; j < 8; j++) {
      const u = x + .87 * Math.cos(j * PI / 4), v = z + .87 * Math.sin(j * PI / 4);
      h.post(cloth, 0xffdfa5, u, 4.57, v, .064, .3);
      h.post(bright, 0xffe489, u, 4.8, v, .006, .169, .053);
      halo.push([u, 4.79, v, 0xffb130]);
      if (j % 2 === 0) h.box(metal, bronze, u, 5.42, v, .028, 2, .028);
    }
    h.hoop(metal, brass, x, 6.38, z, .87, .036, PI / 2);
    h.post(metal, bronze, x, 6.42, z, .09, .43, .9);
  }

  // A working orrery, a copper potion kettle and three suspended chimes.
  const zSun = points.orrery.z;
  const orbits = [];
  const sunMaterial = bright.clone();
  contact(h, 0, zSun, 5.15, 5.15);
  h.post(stone, 0xbf804f, 0, .18, zSun, .86, .34, 1.07);
  h.post(metal, bronze, 0, .65, zSun, .4, .7, .75);
  h.post(metal, brass, 0, 1, zSun, .88, .17, .42);
  h.post(metal, gold, 0, 1.4, zSun, .062, .91);
  h.ball(sunMaterial, 0xffeb9d, 0, 2.03, zSun, .355);
  for (const r of [.8, .92]) h.hoop(metal, gold, 0, .28, zSun, r, .031, PI / 2);
  for (let i = 0; i < 3; i++) {
    const orbit = batch(hall, 'orbit', 0, 2.03, zSun);
    const r = .65 + i * .29;
    orbit.hoop(metal, brass, 0, 0, 0, r, .023, PI / 2);
    orbit.ball(metal, notes[i], r, 0, 0, .13 + .018 * i);
    orbit.ball(bright, notes[i], -r, 0, 0, .057);
    orbit.hoop(metal, gold, r, 0, 0, .207, .015, 1.1, .2);
    orbit.group.rotation.x = -.58 + i * .54;
    orbits.push(orbit.finish());
  }
  halo.push([0, 2.06, zSun + .37, 0xffd754]);
  const sunLight = lamp(hall, 0, 2.24, zSun + .34, 0xffc348, 24, 11);

  const { x: cx, z: cz } = points.cauldron;
  const brew = bright.clone();
  const pot = [[.24, .29], [.49, .38], [.62, .59], [.64, .81], [.56, 1.05], [.6, 1.11], [.52, 1.11], [.5, .96]];
  contact(h, cx, cz, 3.7, 3.65);
  h.piece(metal, 0xba5c38, new THREE.LatheGeometry(pot.map(pair => new THREE.Vector2(...pair)), 32), cx, 0, cz);
  for (const y of [.64, .88, 1.1]) h.hoop(metal, brass, cx, y, cz, y > 1 ? .56 : .625, .035, PI / 2);
  for (let i = 0; i < 8; i++) {
    const x = cx + .47 * Math.sin(i * PI / 4), z = cz + .47 * Math.cos(i * PI / 4);
    h.post(metal, bronze, x, .25, z, .057, .485, .092);
    h.ball(bright, 0xff6528, x, .178, z, .118);
  }
  for (const s of [-1, 1]) h.hoop(metal, brass, cx, .97, cz + .625 * s, .13, .036, 0, PI / 2);
  h.post(brew, 0xffffff, cx, 1.04, cz, .55, .046);
  const kettleLight = lamp(hall, cx, 1.46, cz, 0xff7849, 5, 5);
  h.box(timber, oak, -7.54, .72, cz, .82, 1.4, 2.94);
  h.box(timber, 0x945a30, -7.53, 1.39, cz, .96, .093, 3.12);
  for (let i = -1; i <= 1; i++) {
    const z = cz + i * .94;
    for (const y of [.36, .7, 1.04]) {
      h.box(timber, 0x8b492e, -7.105, y, z, .053, .31, .89);
      h.box(metal, bronze, -7.061, y, z, .046, .1, .2);
      h.ball(metal, brass, -7.018, y, z, .059);
    }
    // A little engraved mixing diagram hangs above each drawer.
    h.box(timber, oak, -7.919, 2.52, z, .08, 1.02, .78);
    h.box(cloth, 0xffd99a, -7.864, 2.52, z, .035, .92, .689);
    h.hoop(metal, bronze, -7.823, 2.61, z, .21, .011, 0, PI / 2);
    for (let k = 0; k <= i + 3; k++) {
      const a = k * TAU / (i + 4);
      h.ball(metal, notes[i + 1], -7.808, 2.61 + .21 * Math.cos(a), z + .21 * Math.sin(a), .047);
    }
    for (let k = 0; k < 3; k++) h.box(cloth, bronze, -7.826, 2.28 - k * .052, z, .019, .013, .44 - .05 * k);
  }
  walls.push(rect(-8, -7.12, cz - 1.47, cz + 1.47));
  for (let i = 0; i < 8; i++) {
    const x = -7.45 + .135 * (i % 2), z = cz - 1.24 + .35 * i, r = .082 + .07 * rand();
    h.ball(metal, notes[i % 3], x, 1.43 + r, z, r);
    h.post(metal, gold, x, 1.48 + 2 * r, z, .049, .155);
    h.post(timber, oak, x, 1.58 + 2 * r, z, .043, .068);
  }
  const { x: bx, z: bz } = points.chimes;
  const chimes = [];
  contact(h, bx, bz, 2.72, 4.31);
  for (const s of [-1, 1]) {
    h.post(metal, bronze, bx, 1.48, bz + 1.15 * s, .056, 2.92, .114);
    h.post(metal, brass, bx, .24, bz + 1.15 * s, .09, .44, .32);
    h.ball(metal, gold, bx, 2.96, bz + 1.15 * s, .13);
  }
  h.box(timber, oak, bx, 2.85, bz, .19, .18, 2.36);
  h.hoop(metal, brass, bx, 2.95, bz, 1.15, .048, 0, PI / 2, PI);
  const crest = batch(hall, 'chime-crest', bx, 3.49, bz, -PI / 2);
  sun(crest, 0, 0, 0, .47);
  crest.finish();
  for (let i = 0; i < 3; i++) {
    const bell = batch(hall, 'chime', bx, 2.78, bz + (i - 1) * .68);
    const height = 1.54 - i * .21;
    bell.post(metal, bronze, 0, -.13, 0, .016, .26);
    bell.post(glass, notes[i], 0, -.26 - height / 2, 0, .135, height, .155);
    bell.post(metal, gold, 0, -.29 - height, 0, .153, .14, .244);
    bell.ball(bright, notes[i], 0, -.39 - height, 0, .129);
    chimes.push(bell.finish());
  }
  h.finish();
  lights(hall, halo, glow);

  const motes = lights(hall, Array.from({ length: 260 }, () => [14 * rand() - 7, rand() * 7, -15 * rand() - .5, gold]),
    new THREE.PointsMaterial({ map: spot, color: gold, size: .084, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  const sparks = lights(group, Array.from({ length: 96 }, () => [0, 0, 0, gold]),
    new THREE.PointsMaterial({ map: spot, size: .145, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  sparks.frustumCulled = false;
  const seeds = Array.from({ length: 96 }, () => ({ a: rand() * TAU, f: rand(), r: rand() }));
  let time = 0, clock = 0, stars = 0, speed = 1, opened = false, focus = 'seal', last = -10, note = 1;
  brew.color.setHex(notes[0]);
  function play(id, choice = 0, first) {
    focus = id;
    note = notes[choice] ? choice : 0;
    last = time;
    const color = potions[first]?.[note] ?? notes[note];
    if (id === 'cauldron') {
      brew.color.setHex(color);
      kettleLight.color.setHex(color);
    }
    if (id === 'orrery') {
      speed = [7, .48, -2][note];
      sunMaterial.color.setHex(color);
      sunLight.color.setHex(color);
    }
  }

  let bolt = null;
  function cast(x, z) {
    bolt = { x, z, start: time };
    play('seal', 1);
  }
  function open() {
    if (opened) return;
    bolt = null;
    opened = true;
    hall.visible = shimmer.group.visible = true;
    sigil.group.visible = false;
    gate.transparent = true;
    gate.depthWrite = false;
    gate.needsUpdate = true;
    play('seal', 1);
  }
  function update(dt) {
    time += dt;
    const age = time - last;
    const burst = Math.max(0, 1 - age / 3.2);
    if (!opened) clock += dt;
    else gate.opacity = .07 + .93 * Math.max(0, 1 - age / .69) * (focus === 'seal' ? 1 : 0);
    wheels[0].rotation.z = clock * .19;
    wheels[1].rotation.z = wheels[2].rotation.z = PI / 16 - clock * .285;
    for (const p of pendulums) p.rotation.z = Math.sin(clock * 2.3) * .19;
    if (opened) {
      const pulse = focus === 'orrery' ? burst : 0;
      stars += dt * speed;
      sunLight.intensity = 23 + 1.7 * Math.sin(time * 2.35) + 18 * pulse;
      kettleLight.intensity = 5 + Math.sin(5.5 * time) + (focus === 'cauldron' ? 6 * burst : 0);
      hand.group.rotation.z = -stars * .5;
      for (let i = 0; i < 3; i++) {
        orbits[i].rotation.y = stars * (.38 + i * .18) + 2 * i;
        orbits[i].rotation.z = speed === .48 ? .64 * Math.sin(time * 1.78 + i) : 0;
        chimes[i].rotation.z = .036 * Math.sin(time * 1.68 + i) +
          (focus === 'chimes' && note === i ? .73 * burst * burst * Math.sin(age * (9 + i * 2)) : 0);
      }
      motes.position.set(.46 * Math.sin(time * .22), .33 * Math.cos(time * .46), .22 * Math.cos(time * .34));
    }
    // A thread of rising light runs around the dormant seal. Each instrument
    // casts its own figure in the air before the sparks settle over the kettle.
    const at = opened && !burst ? 'cauldron' : focus;
    const pos = sparks.geometry.attributes.position;
    if (at === 'cauldron') sparks.material.color.copy(brew.color);
    else sparks.material.color.setHex(notes[note]);
    sparks.material.size = .115 + .14 * burst;
    for (let i = 0; i < seeds.length; i++) {
      const { a, f, r } = seeds[i];
      const phase = (time * (.37 + r * .31) + f) % 1;
      const theta = a + time * (1 + f);
      if (bolt) {
        const t = THREE.MathUtils.clamp((time - bolt.start - .1 - f * .12) / .29, 0, 1);
        const arc = Math.sin(PI * t);
        pos.setXYZ(i, bolt.x * (1 - t) + Math.cos(a) * r * .12,
          1.31 + .53 * t + .33 * arc + .12 * Math.sin(a), bolt.z * (1 - t) + .42 * t);
      } else if (at === 'seal') {
        const radius = 1.1 + .093 * r + (opened ? (1 - burst) * 2.5 : 0);
        pos.setXYZ(i, Math.cos(theta) * radius, 1.84 + Math.sin(theta) * radius, .29 + .15 * f + (opened ? 1 - burst : 0));
      } else if (at === 'orrery') {
        const radius = .46 + 1.22 * r;
        pos.setXYZ(i, Math.cos(theta * 2) * radius, 1.32 + phase * 2.6, zSun + Math.sin(theta * 2) * radius);
      } else if (at === 'chimes') {
        const radius = 1.4 * phase;
        pos.setXYZ(i, bx - phase * 1.9, 1.3 + Math.sin(a) * radius, bz + (note - 1) * .68 + Math.cos(a) * radius);
      } else {
        const radius = .41 * r * (1 + phase * burst);
        pos.setXYZ(i, cx + Math.cos(theta) * radius, 1.06 + phase * (1.13 + burst * 2.13), cz + Math.sin(theta) * radius);
      }
    }
    pos.needsUpdate = true;
  }
  function dispose() {
    const materials = new Set();
    group.traverse(o => {
      o.geometry?.dispose();
      if (o.material) materials.add(o.material);
    });
    for (const m of materials) m.dispose();
    carpet.map.dispose();
    spot.dispose();
  }
  update(0);
  return { group, update, dispose, open, cast, play, points, floorAt, spawn: mark(0, top + .65, PI),
    get walls() { return opened ? walls : [...walls, closed]; } };
}
