import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bake, tone, makeRng, roughen } from './meshUtils.js';
import { campfireTier } from '../state/config.js';
import { softDotTexture, glowSprite } from './sprites.js';
import { createPuffs } from './particles.js';
import { windTime } from './wind.js';

// flameScale, light intensity, light distance, ember spawn rate /s
const TIER_PARAMS = {
  embers: { flame: 0, light: 0.9, dist: 4.5, rate: 3 },
  small: { flame: 0.55, light: 4, dist: 8, rate: 8 },
  healthy: { flame: 1.0, light: 8, dist: 11, rate: 14 },
  roaring: { flame: 1.45, light: 14, dist: 15, rate: 24 },
};

// an untended fire (today's daily not yet done) burns at this fraction of its tier
const GUTTER = 0.45;

const MAX_PARTICLES = 60;

// Buoyant tongues bend as the rising hot gas entrains cooler air. Their
// base stays on the fuel even as the top whips and fades into the smoke.
const flameMat = new THREE.MeshBasicMaterial({
  vertexColors: true, fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
flameMat.onBeforeCompile = shader => {
  shader.uniforms.fireClock = windTime;
  shader.vertexShader = 'uniform float fireClock;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    float h = uv.y;
    float wave = h * 8. - fireClock * 8.5 + dot(modelMatrix[3].xz,vec2(7.,5.));
    transformed.xz *= .88 + .17*sin(wave*1.55);
    transformed.xz += position.y * vec2(.128*sin(wave),.098*cos(wave*1.3));
  `);
};
export function fireTongue(radius, height, heart = false) {
  // r169 omits half the triangles in every row when the top radius is zero.
  const geo = new THREE.CylinderGeometry(.01*radius, radius, height, 9, 10, true);
  geo.translate(0, height / 2, 0);
  const p = geo.attributes.position;
  const color = new THREE.BufferAttribute(new Float32Array(p.count*4),4);
  for (let i=0; i<p.count; i++) {
    const h = geo.attributes.uv.getY(i);
    const heat = (1-h)*(heart ? 1 : .62);
    color.setXYZW(i,1,.11+.82*heat,.012+.31*heat*heat,
      (.23+.74*heat)*(1-h*h)*Math.min(1,.3+h*8));
  }
  geo.setAttribute('color',color);
  return new THREE.Mesh(geo,flameMat);
}

// The split faces and rings at a cut end need the log's own coordinates.
// Keep them through the merge so the five billets and the whole coal bed
// share a draw call. The fourth channel distinguishes bark, ends and coals.
function buildFuel() {
  const pieces = [], rng = makeRng(812);
  const up = new THREE.Vector3(0, 1, 0);
  function billet(start, end, radius) {
    const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
    const geo = new THREE.CylinderGeometry(radius * .88, radius, a.distanceTo(b), 14, 6).toNonIndexed();
    const { position: pos, normal } = geo.attributes;
    const grain = new THREE.BufferAttribute(new Float32Array(pos.count * 4), 4);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const cut = Math.abs(normal.getY(i)) > .99;
      const split = Math.max(-.012, x);
      const warp = .003 * Math.sin(y * 17 + x * 41 + z * 23);
      pos.setXYZ(i, split + warp, y + .006 * Math.sin(z * 116), z + warp);
      grain.setXYZW(i, split, y, z, cut ? 1 : 0);
    }
    geo.setAttribute('fuel', grain);
    // Rest each rounded side on the ash or on the split faces below it.
    const along = b.clone().sub(a).normalize();
    const across = up.clone().cross(along).normalize();
    const down = across.clone().cross(along);
    geo.rotateY((rng() - .5) * .58);
    geo.applyMatrix4(new THREE.Matrix4().makeBasis(down, along, across));
    geo.translate(...a.lerp(b, .5).toArray());
    pieces.push(geo);
  }
  billet([-.425, .109, -.184], [.404, .117, -.103], .078);
  billet([-.385, .111, .194], [.406, .119, .117], .081);
  billet([-.223, .192, -.394], [-.069, .198, .406], .073);
  billet([.127, .205, -.42], [.194, .201, .367], .077);
  billet([-.321, .269, .188], [.315, .282, -.216], .067);
  for (let i = 0; i < 64; i++) {
    const angle = i * 2.4, r = .049 * Math.sqrt(i);
    const size = .032 + rng() * .034;
    const coal = roughen(new THREE.IcosahedronGeometry(size), size * .19, i);
    coal.scale(1.16, .74, .97);
    coal.translate(r * Math.cos(angle), .065 + .024 * rng(), r * Math.sin(angle));
    const pos = coal.attributes.position;
    const heat = 2 + rng();
    const grain = new THREE.BufferAttribute(new Float32Array(pos.count * 4), 4);
    for (let j = 0; j < pos.count; j++) grain.setXYZW(j, pos.getX(j), pos.getY(j), pos.getZ(j), heat);
    coal.setAttribute('fuel', grain);
    pieces.push(coal);
  }
  const geometry = mergeGeometries(pieces);
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ roughness: .94, emissive: 0xff7622 });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute vec4 fuel; varying vec4 vFuel; varying float vRadius;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vFuel = fuel;
        vRadius = length(position.xz);`);
    shader.fragmentShader = 'varying vec4 vFuel; varying float vRadius;\n' +
      shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        vec3 p = vFuel.xyz;
        float grain = sin(p.x * 91. + p.z * 63. + sin(33. * p.y));
        float coarse = sin(p.z * 174. + grain) * cos(93. * p.x + p.y * 24.);
        float growth = length(p.xz) * 780. + grain;
        float fibre = p.z * 611. + p.x * 376. + p.y * 8. + grain;
        float stripe = vFuel.w > .5 ? growth : fibre;
        float detail = 1. - smoothstep(1., 4., fwidth(stripe));
        vec3 wood = vFuel.w > .5 ? vec3(.37,.205,.096) : vec3(.145,.071,.034);
        wood *= 1. + .21 * grain + .19 * coarse + .27 * sin(stripe) * detail;
        float charred = 1. - smoothstep(.18,.43,vRadius + .052 * coarse);
        // Short cross cracks connect deeper splits along the grain. Filter
        // both as they recede so the coal bed doesn't sparkle at a distance.
        vec2 cracks = vec2(p.x * 24. + p.z * 32. + grain * .09, p.y * 12. + coarse * .13);
        vec2 width = fwidth(cracks);
        vec2 seam = abs(fract(cracks) - .5);
        vec2 edge = 1. - smoothstep(vec2(.01), .048 + width * .4, seam);
        edge *= 1. - smoothstep(vec2(.08), vec2(.4), width);
        float fissure = max(edge.x, edge.y * .69) * smoothstep(-.34, .47, grain + coarse);
        vec3 ash = vec3(.026,.023,.02) * (1. + .51 * grain + .42 * coarse);
        float fire = charred * charred * fissure;
        diffuseColor.rgb = mix(wood, ash, charred);
        if (vFuel.w > 1.5) {
          // The hottest seams lie between and underneath the black crusts.
          float crust = smoothstep(.04,.105,p.y + .024 * coarse);
          diffuseColor.rgb = ash * (.65 + 2.4 * crust);
          fire = (1. - crust + fissure * .7) * (.12 + .97 * fract(vFuel.w));
        }
        totalEmissiveRadiance *= fire * vec3(1., .39 + .61 * fire, .3);
      `);
  };
  const fuel = new THREE.Mesh(geometry, material);
  fuel.castShadow = fuel.receiveShadow = true;
  return fuel;
}

export function createCampfire() {
  const group = new THREE.Group();
  const rng = makeRng(606);

  // The long axis follows the rim. The stone nearest the coals carries
  // most of the soot while the outer face keeps its mineral colour.
  const surround = new THREE.Group();
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + rng() * .074;
    const s = .14 + rng() * .049;
    const stone = roughen(new THREE.IcosahedronGeometry(s, 1), s * .135, i);
    stone.scale(.82, .63 + rng() * .19, 1.085);
    surround.add(mesh(stone, tone(i % 2 ? 0x7c7a72 : 0x8d8a82, .89 + rng() * .21), {
      x: Math.cos(a) * .62, y: s * .45, z: Math.sin(a) * .62, ry: -a, rx: (rng() - .5) * .42,
    }));
  }
  surround.add(mesh(new THREE.CylinderGeometry(.54, .58, .052, 21), 0x45413c, { y: .014, shadow: false }));
  bake(surround);
  for (const part of surround.children) {
    const { position, color } = part.geometry.attributes;
    for (let i = 0; i < position.count; i++) {
      const r = Math.hypot(position.getX(i), position.getZ(i));
      const soot = .28 + .72 * THREE.MathUtils.smoothstep(r, .46, .64);
      color.setXYZ(i, color.getX(i) * soot, color.getY(i) * soot, color.getZ(i) * soot);
    }
  }
  const fuel = buildFuel();
  group.add(surround, fuel);

  // the flame: a hot pale heart with a ring of redder tongues about it, each
  // dancing to its own time (unlit — they ARE the light source visually)
  const tongues = [];
  const addTongue = (radius, height, x, z, heart = false) => {
    const m = fireTongue(radius, height, heart);
    m.position.set(x, 0.1, z);
    group.add(m);
    tongues.push({ mesh: m, phase: rng() * 6.28, speed: 7 + rng() * 6 });
  };
  addTongue(0.2, 1.0, 0, 0, true);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.5;
    addTongue(0.15 + rng() * 0.05, 0.55 + rng() * 0.3, Math.cos(a) * 0.17, Math.sin(a) * 0.17);
  }

  // a soft halo of firelight around it
  const halo = glowSprite(0xff9a3d, 3, 0.4);
  halo.position.y = 0.6;
  group.add(halo);

  const light = new THREE.PointLight(0xff9a3d, 4, 8, 2);
  light.position.set(0, 0.9, 0);
  group.add(light);

  // sparks
  const positions = new Float32Array(MAX_PARTICLES * 3);
  const colors = new Float32Array(MAX_PARTICLES * 3);
  const particles = [];
  for (let i = 0; i < MAX_PARTICLES; i++) {
    particles.push({ alive: false, life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, x: 0, y: -99, z: 0 });
    positions[i * 3 + 1] = -99;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.13, map: softDotTexture(), vertexColors: true, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  group.add(points);

  // woodsmoke, thin and pale, climbing off the fire
  const smoke = createPuffs({ max: 26 });
  group.add(smoke.points);
  const SMOKE_NEW = new THREE.Color(0x5a534c);
  const SMOKE_OLD = new THREE.Color(0xa39d95);

  const EMBER = new THREE.Color(0xffb13d);
  const EMBER_DIM = new THREE.Color(0x99311c);
  const BLACK = new THREE.Color(0x000000);

  let params = TIER_PARAMS.embers;
  let spawnAcc = 0;
  let smokeAcc = 0;
  let t = 0;
  let gutter = 1; // eases toward gutterTarget so the fire swells, not pops
  let gutterTarget = 1;

  function setStreak(streak, tendedToday = true) {
    params = TIER_PARAMS[campfireTier(streak)];
    gutterTarget = tendedToday ? 1 : GUTTER;
  }

  function spawn() {
    const p = particles.find((q) => !q.alive);
    if (!p) return;
    p.alive = true;
    p.life = 0;
    p.maxLife = 0.9 + Math.random() * 1.3;
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 0.25;
    p.x = Math.cos(a) * r;
    p.z = Math.sin(a) * r;
    p.y = 0.25 + Math.random() * 0.3;
    p.vx = (Math.random() - 0.5) * 0.25;
    p.vz = (Math.random() - 0.5) * 0.25;
    p.vy = 0.8 + Math.random() * 0.8 + params.flame * 0.5;
  }

  const tmpC = new THREE.Color();

  function update(dt) {
    t += dt;
    gutter += (gutterTarget - gutter) * (1 - Math.exp(-dt * 2.5));

    // a guttering fire flickers harder — unsteady, starved of its deed
    const unsteady = 1 + (1 - gutter) * 1.5;
    const flicker = 1 + (Math.sin(t * 12.7) * 0.07 + Math.sin(t * 31.1) * 0.05) * unsteady;
    const fs = Math.max(params.flame * gutter * flicker, 0.001);
    for (const tg of tongues) {
      tg.mesh.visible = params.flame > 0;
      const w = Math.sin(t * tg.speed + tg.phase);
      const lick = 1 + w * 0.2 + Math.sin(t * tg.speed * 2.3 + tg.phase) * 0.08 * unsteady;
      tg.mesh.scale.set(fs * (1 - w * 0.1), fs * lick, fs * (1 + w * 0.1));
      tg.mesh.rotation.z = Math.sin(t * tg.speed * 0.6 + tg.phase) * 0.14;
      tg.mesh.rotation.x = Math.cos(t * tg.speed * 0.45 + tg.phase) * 0.12;
    }

    const glow = (1 + (Math.sin(t * 9.3) * 0.12 + Math.sin(t * 23.7) * 0.08) * unsteady) * gutter;
    light.intensity = params.light * glow;
    light.distance = params.dist * (0.7 + 0.3 * gutter);
    const haloSize = 1.4 + params.flame * 2.2 * gutter;
    halo.scale.set(haloSize * (0.94 + glow * 0.06), haloSize * (0.94 + glow * 0.06), 1);
    halo.material.opacity = 0.22 + 0.2 * Math.min(1, glow);
    fuel.material.emissiveIntensity = .27 + glow * (.64 + .67 * params.flame);

    spawnAcc += dt * params.rate * gutter;
    while (spawnAcc >= 1) {
      spawnAcc -= 1;
      spawn();
    }

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = particles[i];
      if (p.alive) {
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.alive = false;
          p.y = -99;
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          p.vx += (Math.random() - 0.5) * dt * 1.5;
          p.vz += (Math.random() - 0.5) * dt * 1.5;
        }
      }
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
      // sparks glow gold, redden, and wink out (they add light, so black = gone)
      const k = p.alive ? p.life / p.maxLife : 1;
      tmpC.copy(EMBER).lerp(EMBER_DIM, Math.min(1, k * 1.4));
      if (k > 0.6) tmpC.lerp(BLACK, (k - 0.6) / 0.4);
      colors[i * 3] = tmpC.r;
      colors[i * 3 + 1] = tmpC.g;
      colors[i * 3 + 2] = tmpC.b;
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;

    // smoke: a wisp off the coals, a steady column off a real fire
    smokeAcc += dt * (1.2 + params.flame * 3.2) * (0.5 + 0.5 * gutter);
    while (smokeAcc >= 1) {
      smokeAcc -= 1;
      smoke.spawn({
        x: (Math.random() - 0.5) * 0.25,
        y: 0.5 + params.flame * gutter * 0.6,
        z: (Math.random() - 0.5) * 0.25,
        vx: 0.12 + Math.random() * 0.16, // the wind carries it off
        vy: 0.55 + Math.random() * 0.3,
        vz: 0.05 + Math.random() * 0.1,
        life: 3.2 + Math.random() * 1.6,
        size0: 0.3,
        size1: 1.3 + params.flame * 0.5,
        alpha: 0.2,
        from: SMOKE_NEW,
        to: SMOKE_OLD,
      });
    }
    smoke.update(dt);
  }

  setStreak(0);
  return { group, setStreak, update, getGutter: () => gutterTarget };
}
