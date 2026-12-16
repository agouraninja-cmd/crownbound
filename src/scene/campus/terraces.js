import * as THREE from 'three';
import { mesh, makeRng, tone, fbm2, tintFaces } from '../meshUtils.js';
import { hallSize, raiseHall } from '../peaks/hallkit.js';
import { paletteFor } from '../peaks/palettes.js';
import { hallLines, signpost } from './signs.js';
import { lantern } from './stone.js';
import { COURTS, LANDMARKS, SWING_HALLS } from './plan.js';
import { CAMPUSES, HALLS, ROOMS as LESSON_ROOMS } from '../../school/catalogue.js';
import { furnishRoom as languages } from '../peaks/languages-parts.js';
import { mootCourt, chambers, readingRoom, deedRoom } from '../peaks/law-parts.js';
import { LABS as business, TOUCHES } from '../peaks/business-parts.js';
import { LABS as engineering } from '../peaks/engineering-parts.js';
import { LABS as construction } from '../peaks/construction-parts.js';
import { furnishComputing as tech } from '../peaks/tech.js';
import { furnishRoom as health } from '../peaks/health-parts.js';
import { LABS as sports, ROOMS } from '../peaks/sports-parts.js';
import { furnishAgriculture as farming } from '../peaks/farming.js';

// Keep the old working labs and their actors, demo stations and exhibits.
// The only changes in the room frame are materials and finish carpentry.
const law = { zamudio: mootCourt, benally: chambers, szeto: readingRoom, vanterpool: deedRoom };
const furnish = {
  languages, tech, health, farming,
  law: (r, rng) => law[r.id](r, rng),
  business: (r, rng, p) => (business[r.lab] ?? TOUCHES[r.id])(r, rng, p),
  engineering: (r, rng, p) => engineering[r.lab](r, rng, p),
  construction: (r, rng, p) => construction[r.lab](r, rng, p.palette),
  sports: (r, rng, p) => (sports[r.lab] ?? ROOMS[r.id])(r, rng, p.palette),
};
// Some labs have a full-size ward, shop or courtroom instead of a
// demonstration table. Their actors are placed by the lab itself.
const largeRooms = {
  exchange: ['asamoah'], countinghouse: true, guildhall: ['mwangangi'], launchyard: ['zubiaurre'],
  landoffice: true, builders: true, sawtooth: ['hoekstra'], courthouse: true, chancery: true,
  infirmary: ['tiwari', 'kowalczuk', 'ostrander', 'nakagawa'],
  fieldhouse: ['tuilagi', 'landreneau'], trainers: true, clubhouse: true,
  barn: true, glass: true, mill: ['eidsvaag'],
};
const hallStyle = id => ({
  large: largeRooms[id], people: !['law','health','languages','sports','construction'].includes(HALLS[id].campus),
  stair: ['chancery','guildhall','barn'].includes(id) ? 'left' : 'right',
});
const roofs = {
  languages: ['hip','gable','pagoda','dome'], tech: ['dome','gable','hip'],
  construction: ['gable','hip','sawtooth'], engineering: ['gable','sawtooth'],
  law: ['dome','hip'], health: ['hip','glass'], farming: ['thatch','glass'],
  business: ['gable','dome'], sports: ['hip','gable'],
};
const cedar = 0x945337, dark = 0x563124, honey = 0xc8854e, gilt = 0xf2bf61;
const box = (g, x, y, z, w, h, d, hex, opts) =>
  g.add(mesh(new THREE.BoxGeometry(w, h, d), hex, { x, y, z, ...opts }));

// Split the load by hall. The main classroom and indoor light continue to
// run on the same room, floor and teacher lists as the original Commons.
export function buildTerraces({ P, scene, built, halls, classrooms, teachers, places, rects, plant, hallDef, ivy }) {
  const { g, floors, colliders, spots, signs, person } = P;
  const rng = makeRng(91741);
  const lots = [{ id: 'commons', x: 0, y: -3, z: 80, face: 'n' }];
  const stations = LANDMARKS.map(s => ({ ...s }));
  const swings = {};
  const lamps = [];
  const sign = opts => signpost(g, signs, colliders, opts);
  const wall = (axis, at, a, b, y, height = 1.05) => {
    if (a >= b) return;
    const along = axis === 'x';
    const p = (u, h, w, thick, color) =>
      box(g, along ? u : at, y + h, along ? at : u, along ? w : .14, thick, along ? .14 : w, color);
    const n = Math.ceil((b - a) / 3);
    for (let i = 0; i <= n; i++) p(a + (b - a) * i / n, height * .48, .17, height * 1.15, cedar);
    for (const k of [.34, 1]) p((a + b) / 2, height * k, b - a, .1, k === 1 ? honey : dark);
    colliders.push({
      minX: along ? a : at - .1, maxX: along ? b : at + .1,
      minZ: along ? at - .1 : a, maxZ: along ? at + .1 : b, y0: y - 1, y1: y + 2.5,
    });
  };
  function pad(x0, x1, z0, z1, y, bridge = false) {
    const r = { minX: x0, maxX: x1, minZ: z0, maxZ: z1 };
    rects.push(r);
    floors.slab({ ...r, y });
    const w = x1 - x0, d = z1 - z0, x = (x0 + x1) / 2, z = (z0 + z1) / 2;
    if (bridge) {
      const along = bridge === 'x';
      const n = Math.ceil(Math.max(w, d) * 2.2);
      for (let i = 0; i < n; i++) {
        const u = (i + .5) / n;
        box(g, along ? x0 + w * u : x, y - .11, along ? z : z0 + d * u,
          along ? w / n - .01 : w, .22, along ? d : d / n - .01, tone(honey, .7 + rng() * .35));
      }
      for (const k of [-1, 1]) {
        box(g, x + (along ? 0 : k * w * .41), y - .46, z + (along ? k * d * .41 : 0),
          along ? w : .4, .55, along ? .4 : d, dark);
        if (along) wall('x', z + k * d / 2, x0 + .45, x1 - .25, y);
        else wall('z', x + k * w / 2, z0 + .25, z1 - .25, y);
      }
      return;
    }
    // A skirt of broken basalt connects the garden to the mountain below.
    mountainSlope(scene, r, y, plant);
    box(g, x, y - .25, z, w, .49, d, 0x647f45);
    const rim = (a, b, at, along) => {
      for (let u = a + 2; u < b; u += 4 + rng() * 4) {
        if (!along && ((at === -82 && Math.abs(u-9) < 4) || (at === 74 && Math.abs(u+1) < 4))) continue;
        if (along && ((at === 68 && u > 32 && u < 48) || (at === 33 && (Math.abs(u+117) < 5 || Math.abs(u+194) < 5)))) continue;
        const X = along ? u : at, Z = along ? at : u, h = 8 + rng() * 18;
        g.add(mesh(new THREE.DodecahedronGeometry(1), tone(0x77705d, .7 + rng() * .6),
          { x: X, y: y - h - 1, z: Z, ry: rng() * 6, shadow: false }));
        g.children.at(-1).scale.set(3 + rng() * 3, h, 3 + rng() * 3);
        plant('palm', X, y - 4, Z, { rng, tall: .9 + rng() * .65 });
        plant('banana', X, y - 1.2, Z, { rng, s: 1.5 });
      }
    };
    rim(x0, x1, z0, true); rim(x0, x1, z1, true);
    rim(z0, z1, x0, false); rim(z0, z1, x1, false);
  }

  // Short, continuously walkable links through the three old parapet openings.
  pad(59.8, 74.1, -2.7, .7, 0, 'x');
  pad(-82.1, -59.8, 7.15, 10.85, 3, 'x');
  pad(34, 46, 59.8, 68.1, -3, 'z');
  for (const [x0, x1, z0, z1, y, z] of [[74,238,-73,71,0,-1], [-236,-82,-63,33,3,9]]) {
    pad(x0, x1, z0, z1, y);
    const inner = y ? x1 : x0;
    wall('x', z0, x0, x1, y);
    wall('x', z1, x0, x1, y);
    wall('z', y ? x0 : x1, z0, z1, y);
    wall('z', inner, z0, z - 1.8, y);
    wall('z', inner, z + 1.8, z1, y);
    // Rain trees shade the lanes behind the classrooms. Leave both garden
    // walks open, including sightlines to the hanging classrooms.
    const trees = makeRng(y ? 531 : 382);
    for (let z = z0 + 1.6; z < z1; z += 48) {
      for (let x = x0 + 7; x < x1 - 4; x += 6 + 6 * trees()) {
        if (Math.abs(x - (y ? -176 : 156)) < 4) continue;
        const Z = z + trees() - .5;
        const s = 1.4 + trees() * .75;
        plant('canopy', x, y, Z, { rng: trees, s, flowering: trees() < .21 });
        colliders.push({ x, z: Z, r: s * .5, y0: y - .5, y1: y + s * 7 });
        plant('fern', x - .65, y, Z + .54, { rng: trees, s: 1.3 });
        plant('ear', x + .76, y, Z, { rng: trees, s: 1.2 });
      }
    }
    for (let z = z0 + 4; z < z1 - 2; z += 5 + trees() * 3) {
      if (Math.abs(z - (y ? 9 : -1)) < 6) continue;
      const x = inner + (y ? 1 : -1) * (4 + trees() * 2);
      plant('canopy', x, y - 5, z, { rng: trees, s: 1.3 + trees() * .68, simple: true });
    }
    // A clear north-south walk along the inner edge and between both courts.
    for (const x of [inner + (y ? -2 : 2), y ? -176 : 156]) {
      box(g, x, y - .01, (z0 + z1) / 2, 3.6, .024, z1 - z0, 0xb99667);
    }
  }
  pad(-9, 70, 68, 109, -3);
  wall('x', 68, -9, 34, -3); wall('x', 68, 46, 70, -3);
  wall('x', 109, -9, 70, -3);
  for (const x of [-9, 70]) wall('z', x, 68, 109, -3);
  sign({ x: 33, z: 58.3, y: -3, ry: Math.PI, title: 'House Row', lines: ['South Lodge · Residences', 'Ten houses across the walk'], width: 2.7 });
  for (const [x, z, y, ry, title, lines] of [
    [56, 2.6, 0, -Math.PI / 2, 'East gardens', ['Languages • Tech • Engineering', 'Business • Construction']],
    [-58, 5.7, 3, Math.PI / 2, 'West gardens', ['Health • Law • Sports • Farming', 'Rope swings on the south rim']],
  ]) sign({ x, y, z, ry, title, lines, width: 2.9 });

  function raise(c, id, x, z, face, i) {
    const options = roofs[c.id];
    const palette = paletteFor(c.id, { wall: 0xb8794f, wallLight: 0xedbc83, wallDark: dark,
      wood: cedar, woodDark: dark, pavingDark: 0x895534 });
    const kit = { ...P, palette, person: opts => person({ ...opts, colors: palette.cloth }) };
    const H = raiseHall(kit, hallDef(id), { x, z, face, y: c.y }, {
      ...hallStyle(id), timber: true, arcade: 'post', roof: options[i % options.length],
      windows: i % 2 ? 'square' : 'arch', signLines: hallLines(id),
    });
    scene.add(H.root, H.live);
    built[id] = H;
    halls[id] = { name: H.name, door: H.door };
    places['hall:' + id] = { ...H.door, facing: H.frame.facing(Math.PI) };
    for (const r of Object.values(H.rooms)) {
      const room = H.classrooms[r.id];
      classrooms[r.id] = room;
      const t = room.teacher;
      teachers[r.id] = kit.person({ id: r.id, role: 'professor', woman: LESSON_ROOMS[r.id].teacher?.woman,
        x: t.x, z: t.z, y: room.y, facing: t.facing, hall: id, room: r.id, notice: 11, staff: true });
      furnish[c.id](r, rng, kit);
    }
    ivy(H);
    H.bake(); // Release this hall’s individual geometries before starting the next.
  }

  for (const c of COURTS) {
    const { id, x, y, z, width } = c;
    const college = CAMPUSES[id];
    let n = 0;
    for (const [row, list] of c.rows.entries()) {
      const widths = list.map(h => h === '-' ? 14 : hallSize(hallDef(h), hallStyle(h)).w);
      const gap = (width - 8 - widths.reduce((a,b) => a + b, 0)) / (widths.length + 1);
      if (gap < .4) throw new Error('No space in the ' + id + ' garden');
      let left = x - width / 2 + 4 + gap;
      list.forEach((hall, i) => {
        const face = row ? 'n' : 's';
        const mid = left + widths[i] / 2;
        if (hall === '-') lots.push({ id, x: mid + (list.length === 1 ? 13 : 0), z: z + (row ? 14 : -14), face, y });
        else {
          const size = hallSize(hallDef(hall), hallStyle(hall));
          raise(c, hall, left + (row ? size.right : size.left), z + (row ? 6 : -6), face, n++);
        }
        left += widths[i] + gap;
      });
    }
    // Warm tones along the promenades, brass inlay and planted islands.
    const tint = paletteFor(id).cloth;
    for (let dx = 1; dx < width; dx += 2) {
      box(g, x - width / 2 + dx, y - .015, z, 2, .046, 4.8, tone(0xdcb582, .88 + rng() * .13));
    }
    for (const s of [-1, 1]) {
      box(g, x, y + .009, z + 2.15 * s, width, .008, .08, tint.primary);
      for (let dx = -width / 2 + 8; dx < width / 2 - 5; dx += 12) {
        if (Math.abs(dx) < 7) continue;
        const X = x + dx, Z = z + 3.1 * s;
        box(g, X, y + .23, Z, 2.5, .46, 1, dark);
        box(g, X, y + .48, Z, 2.6, .09, 1.08, honey);
        colliders.push({ minX: X - 1.3, maxX: X + 1.3, minZ: Z - .55, maxZ: Z + .55, y0: y - .5, y1: y + 1.5 });
        plant(rng() < .5 ? 'treefern' : 'palm', X, y + .51, Z, { rng, tall: .93 });
        // A lamp at each planter glows through amber glass after dusk.
        const lampX = X + 1.11;
        box(g, lampX, y + 1.22, Z, .11, 1.46, .11, dark);
        lantern(g, { x: lampX, y: y + 2.14, z: Z, chain: 0 });
        lamps.push(new THREE.Matrix4().makeTranslation(lampX, y + 2.14, Z));
        for (const side of [-1, 1]) plant('shrub', X + side * .77, y + .51, Z, { rng, size: .58, bloom: side < 0 ? 0xfc7082 : 0xffce5b });
      }
    }
    const advisor = person({ role: 'advisor', id: 'advisor:' + id, woman: college.advisor.woman,
      colors: tint, x: x + 4, y, z: z - 2.5, facing: -.5, staff: true });
    spots.push({ kind: 'advisor', id: 'advisor:' + id, district: id, person: advisor,
      x: advisor.x, y, z: advisor.z, radius: 1.9, label: 'talk with ' + college.advisor.name });
    sign({ x: x - 3.8, z: z - 3.2, y, ry: 0, width: 3.2, title: college.name, lines: [college.college, 'Residence · Counselor · Console'] });
    stations.push({ id, x, y, z: z - 1.5, name: college.name, hint: college.plain.replace(/^the | Campus$/g, '') });
  }

  // Two hanging classrooms on the south rim. A solid balustrade at each
  // launch keeps a missed interaction or a running jump out of the ravine.
  for (const [hall, id] of Object.entries(SWING_HALLS)) {
    const c = COURTS.find(d => d.id === id), { x, y } = c;
    const size = hallSize(hallDef(hall), hallStyle(hall));
    const w = size.w / 2 + 3;
    const r = { minX: x - w, maxX: x + w, minZ: 44, maxZ: 66 };
    rects.push(r);
    floors.slab({ ...r, y });
    box(g, x, y - .38, 55, w * 2, .76, 22, cedar);
    for (const s of [-1,1]) {
      wall('z', x + s * w, 44, 66, y);
      for (const Z of [45,64]) {
        const X = x + s * (w - .5);
        box(g, X, y - 34, Z, .8, 68, .8, dark);
        plant('palm', X, y - 1, Z, { rng, tall: 1.55 });
      }
    }
    wall('x', 66, x - w, x + w, y);
    wall('x', 44, x - w, x + w, y, .62);
    raise(c, hall, x + (size.right - size.left) / 2, 48, 'n', 1);
    swings[hall] = crossing({ g, scene, spots, x, y, hall, sign });
  }
  const glass = new THREE.InstancedMesh(new THREE.CylinderGeometry(.134, .134, .282, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd384 }), lamps.length);
  lamps.forEach((m,i) => glass.setMatrixAt(i,m));
  scene.add(glass);
  return { lots, stations, swings };
}

function crossing({ g, scene, spots, x, y, hall, sign }) {
  const anchor = new THREE.Vector3(x, y + 10.5, 38.5);
  for (const z of [32, 45]) {
    for (const s of [-1,1]) {
      box(g, x + s * 2, y + 5.25, z, .32, 10.5, .32, dark);
      lantern(g, { x: x + s * 2, y: y + 2.6, z: z - .3, chain: .15 });
    }
    box(g, x, anchor.y, z, 4.8, .36, .45, cedar);
    spots.push({ id: 'swing:' + hall + ':' + z, kind: 'swing', label: z === 32 ? 'swing to ' + HALLS[hall].name : 'swing back to the garden',
      hall, x, y, z, radius: 2 });
  }
  box(g, x, anchor.y, 38.5, .4, .4, 13.5, dark);
  sign({ x: x - 3.5, y, z: 30, ry: Math.PI, width: 2.8, title: HALLS[hall].name, lines: ['E • Catch the rope', 'Round trip over the ravine'] });
  const rope = new THREE.Group();
  rope.position.copy(anchor);
  scene.add(rope);
  const strand = mesh(new THREE.CylinderGeometry(.048, .05, 1, 7), 0xe3ad68);
  const knot = mesh(new THREE.IcosahedronGeometry(.13,1), gilt);
  rope.add(strand, knot);
  const pull = (dy, dz) => {
    const length = Math.hypot(dy, dz);
    rope.rotation.x = Math.atan2(-dz, dy);
    strand.scale.y = length;
    strand.position.y = -length / 2;
    knot.position.y = -length;
  };
  pull(9, -6.5);
  return {
    launch: { x, y, z: 32 },
    idle(pos) { pull(9, pos.z < 38.5 ? -6.5 : 6.5); },
    ride(player, start, progress) {
      const dir = start === 32 ? 1 : -1;
      const scale = player.bodyScale;
      const drop = 10.5 - scale * 1.54;
      const reach = 6.5;
      const radius = Math.hypot(drop, reach);
      const theta = -dir * Math.atan2(reach, drop) * Math.cos(Math.PI * progress);
      const dz = radius * Math.sin(theta), dy = radius * Math.cos(theta);
      player.faceYaw(dir > 0 ? 0 : Math.PI);
      player.pos.set(x, anchor.y - dy - scale * 1.54, anchor.z + dz);
      pull(dy, dz + dir * .19 * scale);
    },
  };
}

// Bands of basalt and moss run out from the rail into the same valley as
// the Commons. The corners of consecutive strips share the same samples.
// This is scenery below the rail. The level walking surfaces stay in pad().
function mountainSlope(scene, { minX, maxX, minZ, maxZ }, height, plant) {
  const rng = makeRng(137 * minX + minZ);
  const corners = [[minX,minZ,-1,-1], [maxX,minZ,1,-1], [maxX,maxZ,1,1], [minX,maxZ,-1,1]];
  const bands = [[0,.35],[2,2],[6,3],[9,7],[17,13],[22,25],[44,40],[56,70],[92,94],[130,146],[188,265]];
  const pos = [];
  for (const [i, [x,z,dx,dz]] of corners.entries()) {
    const [X,Z,DX,DZ] = corners[(i+1) % 4];
    const steps = Math.ceil(Math.hypot(X-x,Z-z) / 4);
    let prev;
    for (let j = 0; j <= steps; j++) {
      const u = j / steps;
      const a = x + u * (X-x), b = z + u * (Z-z);
      const row = bands.map(([width, drop]) => {
        const f = fbm2(a / 25 + drop * .013, b / 25);
        const depth = width * (.5 + f);
        return [a + (dx + u*(DX-dx))*depth, height - drop * (1.23 - .46*f), b + (dz + u*(DZ-dz))*depth];
      });
      if (prev) {
        for (let k = 0; k < row.length - 1; k++) {
          pos.push(...prev[k], ...row[k], ...row[k+1], ...prev[k], ...row[k+1], ...prev[k+1]);
        }
        const [tx,ty,tz] = row[3];
        // Leave a clear line of sight along the bridges and across the swings.
        const crossing = (tx > -93 && tx < 86) || (maxZ === 33 && tz > 33 && (Math.abs(tx+194)<7 || Math.abs(tx+117)<7));
        if (!crossing && rng() < .43) {
          plant('canopy', tx, ty-1, tz, { rng, simple: true, s: .95 + rng()*.75, flowering: rng()<.14 });
        }
      }
      prev = row;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
  tintFaces(geo, (x,y,z,ny,c) => {
    const moss = ny + fbm2(x * .073, z * .073) * .42;
    c.setHex(moss > .87 ? 0x59833c : moss > .7 ? 0x385e37 : 0x6b6257);
    c.multiplyScalar(.53 + fbm2(x * .12, y * .12 + z * .14) * .81);
  });
  geo.computeVertexNormals();
  const slope = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  slope.name = 'garden-slopes';
  slope.receiveShadow = true;
  scene.add(slope);
}
