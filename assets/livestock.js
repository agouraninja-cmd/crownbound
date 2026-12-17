import * as THREE from './shared-three.js';

// Yard coordinates are in metres, +x towards the muzzle. Keep the colliders,
// hay, stakes and rings in the static yard, and put only the rig here.
const up = new THREE.Vector3(0, 1, 0);
const hemp = 0xb8a57a;
const { sin, cos, PI } = Math;
const clamp = x => Math.min(1, Math.max(0, x));

function joint(parent, x, y, z = 0) {
  const part = new THREE.Group();
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}

// Sample the unposed hide so the hair grain and the lighter patches follow
// each joint. Only these six skins use the coat shader.
function coat(skin, dairy = false) {
  const material = skin.material;
  if (dairy) material.defines = { ...material.defines, RED_COW: 1 };
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vHide;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n vHide = position;');
    shader.fragmentShader = `
      varying vec3 vHide;
      float fleck(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float grain(vec2 p) {
        vec2 i = floor(p), f = smoothstep(0., 1., fract(p));
        return mix(mix(fleck(i), fleck(i + vec2(1,0)), f.x),
                   mix(fleck(i + vec2(0,1)), fleck(i + 1.), f.x), f.y) - .5;
      }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      vec2 p = vec2(vHide.x + vHide.z, vHide.y + .23 * vHide.x);
      float mottling = grain(8. * p) + .45 * grain(31. * p);
      float hair = grain(p * vec2(155., 510.));
      #ifdef RED_COW
        // A broken cream blaze and pale underline on Rose.
        float blaze = abs(vHide.z) - .028 - .042 * smoothstep(1.02,1.16,vHide.y);
        float face = max(max(blaze, .965 - vHide.x), .94 - vHide.y);
        float belly = max(abs(vHide.x - .04) - .24, vHide.y - .54);
        float white = 1. - smoothstep(-.004, .004, min(face, belly) + .037 * mottling + .012 * hair);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74,.58,.39), white);
      #endif
      diffuseColor.rgb *= 1. + .29 * mottling + .44 * hair;
    `);
  };
}

const blink = t => 1 - 0.96 * Math.max(0, cos(t * 1.37 + sin(t * 0.53))) ** 130;

function cattle(root, { colour, kind, tether }, skinFigure) {
  const ox = kind === 'ox';
  const hide = new THREE.Color(colour ?? 0x904b30);
  const dark = hide.clone().multiplyScalar(0.55);
  const light = hide.clone().multiplyScalar(1.26);
  const material = new THREE.MeshLambertMaterial({ vertexColors: true });
  const body = joint(root, 0, 0.8);
  const neck = joint(body, 0.44, 0.08);
  const head = joint(neck, 0.409, 0.118);
  const jaw = joint(head, 0, -0.046);
  const dock = joint(body, -0.644, 0.234);
  const tail = joint(dock, -0.091, -0.37);
  const ears = [], eyes = [];

  function piece(parent, geo, colour, x = 0, y = 0, z = 0) {
    const rgb = new THREE.Color(colour);
    const positions = geo.attributes.position;
    const colors = new THREE.Float32BufferAttribute(new Float32Array(positions.count * 3), 3);
    for (let i = 0; i < positions.count; i++) {
      const shade = 0.95 + 0.14 * geo.attributes.normal.getY(i);
      colors.setXYZ(i, rgb.r * shade, rgb.g * shade, rgb.b * shade);
    }
    geo.setAttribute('color', colors);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function oval(parent, colour, x, y, z, length, height, width, tilt = 0) {
    const mesh = piece(parent, new THREE.SphereGeometry(1, 12, 8), colour, x, y, z);
    mesh.scale.set(length, height, width);
    mesh.rotation.z = tilt;
    return mesh;
  }

  function taper(parent, colour, from, to, r, end) {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
    const mesh = piece(parent, new THREE.CylinderGeometry(end, r, a.distanceTo(b), 9), colour);
    mesh.position.lerpVectors(a, b, 0.5);
    mesh.quaternion.setFromUnitVectors(up, b.sub(a).normalize());
  }

  // Elliptical cross sections, described from rump to nose by x, underside,
  // topline and half-width. The brisket, dewlap and bridge have distinct profiles.
  function loft(parent, colour, rings) {
    const vertices = [], faces = [];
    const sides = 20;
    rings.forEach(([x, bottom, top, width], i) => {
      for (let j = 0; j < sides; j++) {
        const angle = 2 * PI * j / sides;
        vertices.push(x, (bottom + top + cos(angle) * (top - bottom)) / 2, sin(angle) * width);
        if (!i) continue;
        const a = (i - 1) * sides + j, b = (i - 1) * sides + (j + 1) % sides;
        faces.push(a, b, a + sides, b, b + sides, a + sides);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(faces);
    geo.computeVertexNormals();
    piece(parent, geo, colour);
  }

  loft(body, hide, [
    [-0.69, 0.1, 0.1, 0], [-0.65, -0.1, 0.26, 0.164], [-0.54, -0.21, 0.32, 0.25],
    [-0.38, -0.255, 0.319, 0.26], [-0.2, -0.32, 0.294, 0.29], [0.04, -0.347, 0.302, 0.318],
    [0.24, -0.33, 0.316, 0.29], [0.43, -0.31, 0.345, 0.266], [0.557, -0.28, 0.29, 0.201],
    [0.65, -0.18, 0.16, 0.134], [0.68, 0, 0, 0],
  ]);
  loft(neck, hide, [
    [-0.16, 0, 0, 0], [-0.04, -0.32, 0.254, 0.211], [0.11, -0.36, 0.243, 0.196],
    [0.2, -0.275, 0.22, 0.154], [0.312, -0.137, 0.234, 0.124],
    [0.414, -0.036, 0.224, 0.103], [0.475, 0.083, 0.083, 0],
  ]);
  loft(head, hide, [
    [-0.133, 0.04, 0.04, 0], [-0.092, -0.055, 0.151, 0.105], [0, -0.116, 0.19, 0.141],
    [0.088, -0.151, 0.165, 0.139], [0.158, -0.174, 0.087, 0.114],
    [0.243, -0.212, -0.032, 0.091], [0.306, -0.213, -0.113, 0.08], [0.35, -0.17, -0.17, 0],
  ]);
  oval(head, 0xc79978, 0.275, -0.144, 0, 0.105, 0.093, 0.105, -0.62);
  oval(head, 0x54372f, 0.324, -0.156, 0, 0.065, 0.061, 0.098, -0.62);
  oval(jaw, dark, 0.122, -0.101, 0, 0.194, 0.055, 0.089, -0.49);
  oval(jaw, 0x916652, 0.269, -0.182, 0, 0.068, 0.028, 0.078, -0.21);
  if (!ox) oval(body, 0xc68b70, -0.335, -0.293, 0, 0.174, 0.116, 0.141);
  for (const side of [-1, 1]) {
    const z = side * 0.163;
    // Muscular hip to hock, and shoulder to knee. The feet stay on the ground
    // while the ribcage expands and the weight shifts between the shoulders.
    for (const rear of [true, false]) {
      const x = (rear ? -0.491 : 0.454) + side * (rear ? 0.04 : 0.025);
      const knee = rear ? x - 0.052 : x;
      const foot = rear ? x + 0.013 : x - 0.022;
      oval(body, hide, x, rear ? -0.035 : -0.078, z * 0.89, rear ? 0.169 : 0.135, 0.308, 0.122, rear ? 0.27 : -0.17);
      taper(root, hide, [x + (rear ? 0.07 : -0.03), 0.6, z], [knee, 0.344, z], 0.097, 0.048);
      oval(root, hide, knee, 0.348, z, 0.057, 0.067, 0.052);
      taper(root, dark, [knee, 0.348, z], [foot, 0.104, z], 0.042, 0.032);
      oval(root, dark, foot, 0.115, z, 0.043, 0.047, 0.042);
      taper(root, dark, [foot, 0.12, z], [foot + 0.026, 0.053, z], 0.036, 0.046);
      for (const toe of [-1, 1]) {
        const hoof = piece(root, new THREE.CylinderGeometry(0.039, 0.054, 0.07, 9), 0x352d27, foot + 0.045, 0.035, z + toe * 0.024);
        hoof.scale.set(1.23, 1, 0.45);
      }
    }
    if (!ox) for (const x of [-0.39, -0.262]) taper(body, 0xae705c, [x, -0.37, side * 0.058], [x, -0.45, side * 0.063], 0.021, 0.012);
    oval(head, 0x241912, 0.365, -0.152, side * 0.06, 0.014, 0.021, 0.02, 0.4);
    oval(head, light, 0.109, 0.091, side * 0.109, 0.069, 0.032, 0.031, -0.35);
    const eye = joint(head, 0.111, 0.058, side * 0.126);
    eyes.push(eye);
    oval(eye, 0x211613, 0, 0, 0, 0.038, 0.026, 0.019);
    oval(eye, 0x0c0a08, 0.008, 0, side * 0.008, 0.024, 0.02, 0.015);
    oval(eye, 0xf5e6ca, 0.02, 0.009, side * 0.02, 0.005, 0.005, 0.004);
    const ear = joint(head, -0.036, 0.081, side * 0.11);
    ears.push(ear);
    oval(ear, dark, 0, 0, side * 0.091, 0.042, 0.054, 0.117);
    oval(ear, 0xad6856, 0.021, 0, side * 0.104, 0.027, 0.036, 0.084);
    const base = [-0.018, 0.133, side * 0.084], bend = [-0.03, 0.185, side * 0.214];
    const tip = [0.004, 0.249, side * (ox ? 0.305 : 0.261)];
    taper(head, 0xcab18b, base, bend, 0.043, 0.031);
    oval(head, 0xcab18b, ...bend, 0.031, 0.031, 0.031);
    taper(head, 0xe6d8b8, bend, tip, 0.032, 0.018);
    oval(head, 0x645241, ...tip, 0.018, 0.018, 0.018);
    taper(head, 0x645241, tip, [0.058, 0.322, tip[2]], 0.019, 0.001);
    if (tether) taper(head, hemp, base, [0.055, 0.135, 0.134], 0.012, 0.012);
  }
  taper(dock, hide, [0, 0, 0], [-0.072, -0.144, 0], 0.039, 0.022);
  taper(dock, hide, [-0.072, -0.144, 0], [-0.091, -0.38, 0], 0.023, 0.015);
  taper(tail, dark, [0, 0, 0], [-0.02, -0.29, 0], 0.016, 0.012);
  oval(tail, 0x35251d, -0.031, -0.327, 0, 0.041, 0.13, 0.036, -0.14);
  coat(skinFigure(root, material), !!tether);

  return {
    head, knot: new THREE.Vector3(0.055, 0.135, 0.134),
    pose(dt, t, look, dip) {
      const breath = sin(1.85 * t), chew = 6.1 * t + 0.34 * sin(2 * t);
      body.scale.set(1, 1 + breath * 0.009, 1 + breath * 0.021);
      body.rotation.x = 0.022 * sin(t * 0.74);
      neck.rotation.set(0, look * 0.46, -dip * 0.87 + 0.038 * sin(t * 1.58), 'YXZ');
      head.rotation.set(0.07 * sin(t * 0.87), look * 0.44, -0.042 + 0.06 * sin(t * 1.35) - 0.18 * dip, 'YXZ');
      jaw.rotation.z = -0.041 * (1 + cos(chew));
      jaw.position.z = 0.016 * sin(chew);
      for (let i = 0; i < 2; i++) {
        const flick = Math.max(0, sin(t * (1.43 + i * 0.43) + i * 3)) ** 30;
        ears[i].rotation.x = (i ? 1 : -1) * (0.18 + 0.65 * flick + 0.11 * sin(t * 2 + i));
        ears[i].rotation.y = (i ? -1 : 1) * (0.3 + 0.42 * flick) + look * 0.24;
        eyes[i].scale.y = blink(t);
      }
      const swish = Math.max(0, sin(t * 1.17 + sin(t * 0.32))) ** 4;
      dock.rotation.x = 0.06 * sin(t) + 0.76 * swish * sin(6.2 * t);
      tail.rotation.x = 0.09 * sin(t - 0.6) + 0.61 * swish * sin(6.2 * t - 1.2);
      dock.rotation.z = -0.23 * swish;
    },
  };
}

function pony(root, { colour }, buildHorse, seed) {
  const eyes = [];
  function drawEye(head, side, bone, put) {
    const eye = bone(head, [side * 0.1, 1.719, 1.148]);
    eyes.push(eye);
    put(eye, new THREE.SphereGeometry(1, 10, 6).scale(0.017, 0.021, 0.03)
      .translate(side * 0.1, 1.719, 1.148), 0x120d09);
    put(eye, new THREE.SphereGeometry(0.005, 6, 4)
      .translate(side * 0.115, 1.725, 1.158), 0xffebcb);
  }
  const horse = buildHorse({ coat: colour ?? 0x96532f, halter: 'tied', seed, drawEye });
  const skin = horse.parts.skin;
  skin.material = skin.material.clone();
  coat(skin);
  horse.group.rotation.y = PI / 2;
  horse.group.scale.set(0.94, 0.86, 0.838);
  root.add(horse.group);
  return {
    head: horse.parts.head,
    // The chin end of the existing rope halter, relative to the poll.
    knot: new THREE.Vector3(0, -0.42, 0.22),
    pose(dt, t, look, dip) {
      horse.update(dt, { look, dip });
      for (const eye of eyes) eye.scale.y = blink(t);
    },
  };
}

// A flexible lead in the yard frame. Only the end on the halter moves.
function lead(root, { head, knot }, tether) {
  const anchor = new THREE.Vector3(...tether);
  const start = new THREE.Vector3();
  const geometry = new THREE.CylinderGeometry(0.011, 0.011, 1, 6, 12, true);
  const vertices = geometry.attributes.position;
  const rope = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color: hemp }));
  rope.frustumCulled = false;
  root.add(rope);
  const cross = new THREE.Vector3(), tangent = new THREE.Vector3(), normal = new THREE.Vector3();
  return () => {
    root.worldToLocal(head.localToWorld(start.copy(knot)));
    const sag = 0.08 + 0.22 * clamp(1.15 - start.distanceTo(anchor));
    tangent.subVectors(anchor, start);
    cross.crossVectors(tangent, up).normalize();
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      tangent.subVectors(anchor, start);
      tangent.y -= 4 * sag * (1 - 2 * u);
      normal.crossVectors(cross, tangent).normalize();
      for (let j = 0; j <= 6; j++) {
        const a = j * PI / 3, x = 0.011 * cos(a), y = 0.011 * sin(a);
        vertices.setXYZ(i * 7 + j,
          start.x + u * tangent.x + cross.x * x + normal.x * y,
          start.y + u * (anchor.y - start.y) - 4 * sag * u * (1 - u) + normal.y * y,
          start.z + u * tangent.z + cross.z * x + normal.z * y);
      }
    }
    vertices.needsUpdate = true;
    geometry.computeVertexNormals();
  };
}

export function createLivestock(buildHorse, skinFigure) {
  const group = new THREE.Group();
  group.name = 'village-livestock';
  const animals = [];
  function addYard(yard, id) {
    yard.traverse(marker => {
      const spec = marker.userData.livestock;
      if (!spec) return;
      const root = new THREE.Group();
      root.name = id + '-' + spec.kind;
      const seed = 13 + animals.length * 7;
      const isPony = spec.kind === 'pony';
      const rig = isPony ? pony(root, spec, buildHorse, seed) : cattle(root, spec, skinFigure);
      marker.matrixWorld.decompose(root.position, root.quaternion, root.scale);
      group.add(root);
      const tie = spec.tether && lead(root, rig, spec.tether);
      const local = new THREE.Vector3();
      let t = seed * 1.71, look = 0, dip = 0;
      function step(dt, player) {
        const dx = player.x - root.position.x, dz = player.z - root.position.z;
        const distance = Math.hypot(dx, dz);
        if (distance > 45) return;
        t += dt * (1 + 0.047 * sin(seed));
        root.worldToLocal(local.set(player.x, root.position.y, player.z));
        // Notice a passer-by, but don't crank the neck around behind the body.
        const notice = clamp((4.5 - distance) / 2.2) * clamp(local.x + 1.25);
        const turn = Math.atan2(-local.z, Math.max(0.35, local.x));
        const idle = sin(0.79 * t) * 0.38 + sin(0.31 * t) * 0.29;
        const glance = Math.max(-0.95, Math.min(0.95, turn * 1.3));
        look += (idle + (glance - idle) * notice - look) * (1 - Math.exp(-dt * 3.5));
        // Leave room above the gate rails and the byre wall.
        const reach = id === 'carter' ? 1 : id === 'dairy' ? 0.84 : 0.32;
        const lower = clamp((sin(t * 0.47 + 0.5 * sin(t * 0.21)) - 0.36) * 2.6);
        dip += (reach * lower * (1 - notice) - dip) * (1 - Math.exp(-dt * 2.4));
        rig.pose(dt, t, look * (1 - 0.75 * dip), dip);
        tie?.();
      }
      step(0, root.position);
      animals.push(step);
    });
  }
  return { group, addYard, update(dt, player) { for (const step of animals) step(dt, player); } };
}
