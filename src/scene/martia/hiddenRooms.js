import * as THREE from 'three';
import { makeRng } from '../meshUtils.js';
import { dressSurface } from './surfaces.js';
import { gardenPlants } from './garden.js';
import { batch, makeSpot } from './meetingKit.js';
import { walker } from './townfolk.js';

const PI = Math.PI, TAU = PI * 2;
const mark = (x, z, facing = PI) => ({ x, z, facing });
const wall = (x0, x1, z0, z1, height) => ({ x0, x1, z0, z1, height });

function workshop(name) {
  const group = new THREE.Group();
  group.name = name;
  const bright = new THREE.MeshBasicMaterial({ vertexColors: true });
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.54, roughness: 0.34 });
  const stone = dressSurface(new THREE.MeshLambertMaterial({ vertexColors: true }), 'stone');
  const spot = makeSpot();
  const glints = [];
  function stars(list, size, color) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(list, 3));
    const system = new THREE.Points(geo, new THREE.PointsMaterial({
      map: spot, color, size, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    group.add(system);
    return system;
  }
  function light(x, y, z, color, power) {
    const lamp = new THREE.PointLight(color, power, 12);
    lamp.position.set(x, y, z);
    group.add(lamp);
    return lamp;
  }
  function dispose() {
    const mats = new Set([bright, metal, stone]);
    group.traverse(o => {
      o.geometry?.dispose();
      if (o.material) mats.add(o.material);
    });
    for (const mat of mats) mat.dispose();
    spot.dispose();
  }
  return { group, bright, metal, stone, stars, light, glints, dispose };
}

// A delayed reflection walks along the path taken by the player. Use a
// separate rig so a turn, step or stop isn't tied to his current pose.
function mirrorDouble(parent) {
  const shade = walker('diner', { parent, at: mark(0, -5.6, 0), seed: 5471, pace: 3, look: { head: 'hood', cape: true } });
  const glass = new THREE.MeshBasicMaterial({ color: 0xb776ff, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending });
  const original = new Map();
  shade.group.traverse(o => {
    if (o.isMesh) {
      original.set(o, o.material);
      o.material = glass;
    }
  });
  shade.show(false);
  let active = false, elapsed = 0;
  const track = [];
  return {
    show(on) {
      active = on;
      track.length = elapsed = 0;
      shade.show(on);
      shade.place(mark(0, -5.6, 0));
    },
    update(dt, p) {
      if (!active) return;
      elapsed += dt;
      if (elapsed >= 0.14) {
        elapsed = 0;
        track.push(mark(p.x, p.z, p.facing));
        if (track.length > 9) {
          const m = track.shift();
          const d = Math.hypot(shade.x - m.x, shade.z - m.z);
          if (d > 0.03) shade.goTo(m, { pace: Math.min(6, d / 0.15) });
          else shade.face(m.x + Math.sin(m.facing), m.z + Math.cos(m.facing));
        }
      }
      shade.update(dt, p);
    },
    dispose() {
      for (const [o, mat] of original) o.material = mat;
      shade.dispose();
      glass.dispose();
    },
  };
}

export function dragicRoom(ctx) {
  const kit = workshop('black-glass');
  const { group, stone, bright, metal, stars, light, glints } = kit;
  const points = { exit: mark(0, 7.45), mirror: mark(0, -6.32), dragic1: mark(-3.45, -2.85, 0.77), dragic2: mark(3.1, -1.4, -0.9) };
  const walls = [wall(-8, -7.5, -9, 9), wall(7.5, 8, -9, 9), wall(-8, 8, -9, -8.5), wall(-8, 8, 8.5, 9), wall(-2.7, 2.7, -8.5, -6.7)];
  const b = batch(group, 'vault');
  const rand = makeRng(5974);
  const onyx = 0x252134, silver = 0xa799c9, violet = 0xa870ff, plum = 0x472361;
  const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const floor = dressSurface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34 }), 'slate');
  b.box(floor, 0x463e58, 0, -.15, 0, 16, .3, 18);
  b.box(stone, onyx, 0, 8.8, 0, 16, .6, 18);
  for (const s of [-1, 1]) {
    b.box(stone, 0x372b4d, s * 7.75, 4.25, 0, .5, 8.5, 17);
    b.box(stone, 0x31253d, 0, 4.25, s * 8.75, 16, 8.5, .5);
    for (const y of [.18, .42, 5.8, 8.2]) {
      b.box(metal, 0x645573, s * 7.48, y, 0, .28, .14, 17);
      b.box(metal, 0x645573, 0, y, s * 8.45, 15, .14, .28);
    }
    // Embroidered standards, a scalloped bottom and repeated vertical folds.
    for (let i = 0; i < 20; i++) {
      const y = 1.45 + Math.abs(i - 9.5) * .11;
      b.box(cloth, i % 4 < 2 ? plum : 0x592d80, s * 4.95 + (i - 9.5) * .14, (y + 7) / 2, -8.18 + .055 * Math.cos(i * 1.55), .145, 7 - y, .1);
    }
    b.hoop(metal, silver, s * 4.95, 4.8, -8.03, .93, .027);
    b.hoop(metal, silver, s * 4.95, 4.8, -8, .52, .068);
    b.ball(bright, violet, s * 4.95, 4.8, -7.99, .17);
    for (let z = -6; z <= 6; z += 4) {
      const x = s * 5.8;
      b.post(stone, onyx, x, 3, z, .33, 5.9, .49);
      for (const h of [.25, .49, .72, 4.82, 5, 5.18]) b.post(metal, h === .49 || h === 5 ? silver : plum, x, h, z, .54, .14, .57);
      for (let i = 0; i < 10; i++) {
        const a = TAU * i / 10;
        b.post(metal, 0x594967, x + Math.sin(a) * .38, 2.8, z + Math.cos(a) * .38, .035, 4.1, .072);
      }
      // Leaf-shaped faceted crystals sitting in black iron baskets.
      const u = x - s * .64;
      b.post(metal, 0x6d568e, u, 1.48, z, .32, .41, .08);
      for (let j = 0; j < 5; j++) {
        const a = j * TAU / 5;
        const crystal = new THREE.CylinderGeometry(.018, .13, .45 + rand() * .48, 5);
        b.piece(bright, j % 2 ? violet : 0xe2acff, crystal, u + .16 * Math.sin(a), 1.92, z + .16 * Math.cos(a), .43 * Math.cos(a), 0, -.43 * Math.sin(a));
      }
      glints.push(u, 2.03, z);
      walls.push(wall(x - .73, x + .73, z - .52, z + .52));
    }
    light(s * 4.55, 2.54, -.4, 0xc052ff, 38);
  }
  for (let z = -6; z <= 6; z += 4) {
    for (const [r, thick, material, color] of [[5.78, .34, stone, onyx], [5.42, .055, metal, silver], [5.31, .014, bright, violet]]) {
      const arc = new THREE.TorusGeometry(r, thick, 8, 56, PI);
      arc.scale(1, .62, 1);
      b.piece(material, color, arc, 0, 4.78, z);
    }
  }
  // The inlaid compass repeats on the mirror and on the return door.
  for (const r of [1.3, 2.8, 3, 3.36]) b.hoop(r === 3 ? bright : metal, r === 3 ? violet : silver, 0, .014, 0, r, .028, PI / 2);
  for (let i = 0; i < 24; i++) {
    const a = i * TAU / 24;
    b.box(metal, silver, 1.98 * Math.sin(a), .014, 1.98 * Math.cos(a), .038, .035, i % 3 ? .38 : 1.65, 0, a);
    b.ball(bright, violet, 3.18 * Math.sin(a), .045, 3.18 * Math.cos(a), .049);
  }
  for (const s of [-1, 1]) b.box(metal, silver, s * 1.2, 1.64, 8.34, .24, 3.28, .28);
  b.box(metal, onyx, 0, 1.66, 8.36, 2.4, 3.3, .12);
  b.hoop(bright, violet, 0, 1.68, 8.26, .58, .032);
  b.hoop(metal, silver, 0, 3.26, 8.34, 1.2, .115, 0, 0, PI);
  b.box(stone, 0x54455e, 0, .22, -7.62, 5.4, .44, 1.85);
  b.piece(metal, 0x13091d, new THREE.SphereGeometry(2.5, 56, 30).scale(1, 1, .12), 0, 3, -7.85);
  for (const r of [2.5, 2.72, 3.05]) b.hoop(metal, silver, 0, 3, -7.6, r, r === 2.5 ? .12 : .045);
  const dial = batch(group, 'mirror-dial', 0, 3, -7.33);
  for (let i = 0; i < 32; i++) {
    const a = i * TAU / 32;
    dial.box(i % 4 ? metal : bright, i % 4 ? silver : violet, Math.cos(a) * 2.89, Math.sin(a) * 2.89, 0, .26, .12, .1, a);
  }
  for (const s of [-1, 1]) dial.hoop(bright, violet, s * .62, 0, -.12, 1.56, .019);
  dial.hoop(bright, 0xffb6ed, 0, 0, 0, .65, .04);
  dial.finish();
  const lamp = light(0, 2.64, -6.25, 0x9b46ff, 46);
  b.finish();
  stars(glints, 2.95, 0xd894ff);
  const dust = [];
  for (let i = 0; i < 560; i++) dust.push(rand() * 14 - 7, rand() * 7, rand() * 16 - 8);
  const mist = stars(dust, .125, 0xd9a1fd);
  const double = mirrorDouble(group);
  let time = 0;
  return {
    points, walls, group, spawn: mark(0, 5.42),
    play(id, n) { double.show(n === 0); },
    update(dt) {
      const { pos, facing } = ctx.player;
      time += dt;
      double.update(dt, { x: pos.x - group.position.x, z: pos.z - group.position.z, facing });
      dial.group.rotation.z = time * .092;
      mist.position.y = .45 * Math.sin(time * .4);
      lamp.intensity = 46 + Math.sin(time * 1.5) * 9;
    },
    dispose() { double.dispose(); kit.dispose(); },
  };
}

// A sky below as well as above. Water travels in either direction between
// the islands. Gravity changes with it, without changing the world's clock.
export function mericRoom(ctx) {
  const kit = workshop('stillwater');
  const { group, bright, metal, stars, light } = kit;
  const rand = makeRng(0x5eed);
  const b = batch(group, 'floating-gardens');
  const walls = [wall(-13, -11, -13, 13), wall(11, 13, -13, 13), wall(-13, 13, -13, -11), wall(-13, 13, 11, 13)];
  const points = { exit: mark(0, 9.4), spring: mark(0, -2.5),
    meric1: mark(-3.75, -.9, .96), meric2: mark(3.56, -2.9, -.7), meric3: mark(2.85, 4.3, -1.9) };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(118, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 v;
      void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;
      void main(){
        vec3 d=normalize(v);
        float h=abs(d.y-.07);
        vec3 c=mix(vec3(.39,.78,.77),vec3(.014,.097,.2),smoothstep(0.,.55,h));
        c=mix(c,vec3(.015,.024,.088),smoothstep(.43,1.,h));
        float ribbon=d.y+.09*sin(d.x*8.+d.z*3.)+.05*sin(d.z*10.+d.x);
        c+=vec3(.035,.39,.28)*exp(-7.*abs(ribbon-.43))*(.74+.13*sin(d.x*154.)+.12*sin(d.z*72.));
        c+=vec3(.36,.19,.18)*exp(-4.5*length(d-vec3(.18,.27,-.946)));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  group.add(sky);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(5.1, 48, 36), new THREE.MeshBasicMaterial({ color: 0xfff5ce, fog: false }));
  moon.position.set(10, 15, -55);
  group.add(moon);
  const skyDust = [];
  for (let i = 0; i < 2800; i++) {
    const a = rand() * TAU, r = 20 + rand() * 65;
    skyDust.push(Math.sin(a) * r, (rand() - .5) * 105, Math.cos(a) * r);
  }
  const distant = stars(skyDust, .29, 0xe9ffff);
  distant.material.fog = false;
  const moss = new THREE.MeshLambertMaterial({ vertexColors: true });
  const crag = new THREE.MeshLambertMaterial({ vertexColors: true });
  const paths = new THREE.MeshLambertMaterial({ vertexColors: true });
  const maps = [];
  if (globalThis.document?.baseURI) {
    const loader = new THREE.TextureLoader();
    function paint(mat, name, scale) {
      const map = loader.load('./highstrand/' + name + '.jpg');
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(scale, scale);
      map.anisotropy = 8;
      map.colorSpace = THREE.SRGBColorSpace;
      mat.map = map;
      maps.push(map);
    }
    paint(moss, 'grass_ground', 6);
    paint(crag, 'rock_face_03', 1);
    paint(paths, 'cobblestone_pavement', 2);
  }
  const trees = [];
  const risers = [];
  function island(x, y, z, r, kind) {
    const rock = new THREE.CylinderGeometry(r, .12 * r, r * 1.37, 20, 5);
    const p = rock.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + .11 * Math.sin(p.getX(i) * 5 + p.getY(i)) * Math.sin(4 * p.getZ(i));
      p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
    }
    rock.computeVertexNormals();
    b.piece(crag, 0xaec0c8, rock, x, y - r * .685 - .1, z);
    b.post(moss, 0xacefb4, x, y - .19, z, r, .38, r * 1.03);
    for (let i = 0; i < 13; i++) {
      const a = TAU * rand();
      const h = (.12 + .43 * rand()) * r;
      b.piece(metal, 0x599c83, new THREE.CylinderGeometry(.04 * r, .01, h, 5),
        x + .94 * r * Math.cos(a), y - h * .46, z + .94 * r * Math.sin(a));
    }
    if (kind) trees.push({ x, y, z, s: Math.min(1.2, r * .33), kind });
  }
  island(0, -.025, 0, 16.35);
  // Low stone causeway and terraces of grass along its edge.
  b.post(paths, 0xbfe3cf, 0, -.076, -.35, 5.95, .17);
  b.box(paths, 0xc1e1cd, 0, -.084, 7.14, 3.25, .205, 6.49);
  for (let i = 0; i < 16; i++) {
    const a = TAU * (i + .5) / 16, r = 8 + rand() * 2.8;
    if (Math.abs(Math.sin(a)) < .24) continue;
    const x = Math.sin(a) * r, z = Math.cos(a) * r;
    trees.push({ x, y: 0, z, s: .73 + rand() * .45, kind: i % 3 ? 'birch' : 'oak' });
    walls.push(wall(x - .27, x + .27, z - .27, z + .27));
  }
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4 + .34, r = 21 + i * 1.7, y = 2.55 + rand() * 13, s = 2 + rand() * 4;
    const x = Math.sin(a) * r, z = -Math.cos(a) * r;
    island(x, y, z, s, i % 3 ? 'oak' : 'birch');
    if (i < 12) risers.push([x * (1 - s / r), y, z * (1 - s / r)]);
  }
  // The spring spills into the sky between a pair of nested, turning hoops.
  const water = new THREE.MeshStandardMaterial({ color: 0x6be6dc, emissive: 0x197480, roughness: .15, metalness: .28 });
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1, .1, 60), water);
  pool.position.set(0, .49, -2.5);
  group.add(pool);
  b.post(crag, 0x729697, 0, .23, -2.5, 1.14, .49, 1.3);
  b.hoop(metal, 0xd1ac64, 0, .54, -2.5, 1.07, .079, PI / 2);
  walls.push(wall(-1.12, 1.12, -3.62, -1.38));
  const brass = batch(group, 'tide-rings', 0, 2.24, -2.5);
  for (const s of [-1, 1]) {
    brass.hoop(metal, 0xe8c585, 0, 0, 0, 1.34, .031, .75 * s);
    brass.ball(bright, 0xccffff, 1.34 * s, 0, 0, .092);
    b.post(crag, 0xa9cfbf, 1.7 * s, 1.49, 10.25, .15, 3, .27);
  }
  brass.finish();
  b.hoop(metal, 0xe5ce96, 0, 2, 10.2, 1.73, .095);
  b.hoop(bright, 0xa1ffdd, 0, 2, 10.2, 1.57, .029);
  b.finish();
  const grove = gardenPlants(ctx.scene, trees, 6432);
  if (grove) group.add(grove);
  light(0, 2, -2.5, 0x17ffd7, 17);
  const data = [], drops = [];
  for (const [x, y, z] of [[0, 5.9, -2.5], ...risers]) {
    for (let i = 0; i < (x === 0 ? 225 : 480); i++) {
      const a = TAU * rand(), r = (x === 0 ? .53 : .9) * Math.sqrt(rand());
      data.push({ x, y, z, a, r, phase: rand(), speed: .7 + .6 * rand() });
      drops.push(x, y, z);
    }
  }
  const stream = stars(drops, .235, 0x96fffe);
  stream.frustumCulled = false;
  const motes = [];
  for (let i = 0; i < 1240; i++) motes.push(rand() * 26 - 13, rand() ** 2 * 5 + .4, rand() * 26 - 13);
  const pollen = stars(motes, .103, 0xffec9a);
  let time = 0, flow = 0, direction = 1;
  return {
    group, walls, points, spawn: mark(0, 6.4), fog: new THREE.FogExp2(0x95dee3, .024),
    play(id, n) { direction = [1, -1, 0][n]; },
    update(dt) {
      flow += dt * direction;
      time += dt;
      brass.group.rotation.y = time * .37;
      distant.rotation.y = time * .004;
      pollen.position.set(Math.sin(time * .27), Math.cos(time * .59) * .27, Math.cos(time * .39));
      const attr = stream.geometry.attributes.position;
      for (let i = 0; i < data.length; i++) {
        const d = data[i];
        const k = THREE.MathUtils.euclideanModulo(d.phase + flow * d.speed * .21, 1);
        const near = d.x === 0, angle = d.a + (near ? k * 5 : k);
        const radius = near ? d.r * (1 + Math.sin(k * 7.2) * .7) : d.r;
        attr.setXYZ(i, d.x + radius * Math.cos(angle), near ? .6 + k * (d.y - .6) : -18 + (d.y + 18) * k, d.z + radius * Math.sin(angle));
      }
      attr.needsUpdate = true;
    },
    dispose() {
      if (grove) {
        group.remove(grove);
        for (const o of grove.children) o.dispose();
      }
      for (const map of maps) map.dispose();
      kit.dispose();
    },
  };
}
