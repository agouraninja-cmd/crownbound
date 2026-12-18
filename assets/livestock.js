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
// each joint. The same grain follows a horse from the stable to the pass.
function coat(material, dairy = false) {
  if (dairy) material.defines = { ...material.defines, RED_COW: 1 };
  material.onBeforeCompile = shader => {
    shader.vertexShader = `
      varying vec3 vHide;
      #ifdef HORSE_COAT
        attribute float horseFinish;
        varying float vFinish;
      #endif
    ` + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vHide = position;
      #ifdef HORSE_COAT
        vFinish = horseFinish;
      #endif
    `);
    shader.fragmentShader = `
      varying vec3 vHide;
      #ifdef HORSE_COAT
        varying float vFinish;
      #endif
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
      // The fine grain disappears below pixel size. At the dock and below
      // the hocks the hair runs down instead of along the flank.
      #ifdef HORSE_COAT
        float finish = floor(vFinish + .5);
        if (finish == 2. || vHide.y < .64) p = vec2(vHide.y, vHide.x + .43 * vHide.z);
      #endif
      vec2 strands = p * vec2(63., 281.);
      float hair = grain(strands) * (1. - smoothstep(.3, 1.2, fwidth(strands.y)));
      #ifdef RED_COW
        // A broken cream blaze and pale underline on Rose.
        float blaze = abs(vHide.z) - .028 - .042 * smoothstep(1.02,1.16,vHide.y);
        float face = max(max(blaze, .965 - vHide.x), .94 - vHide.y);
        float belly = max(abs(vHide.x - .04) - .24, vHide.y - .54);
        float white = 1. - smoothstep(-.004, .004, min(face, belly) + .037 * mottling + .012 * hair);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74,.58,.39), white);
      #endif
      float variation = .29 * mottling + .44 * hair;
      #ifdef HORSE_COAT
        // Work along and across the bridge in the unposed head. The mark
        // lies flush under the tack and tapers towards the muzzle.
        if (finish >= 4.) {
          vec2 bridge = vHide.yz - vec2(1.8, 1.344);
          float forehead = dot(bridge, vec2(.6, .8));
          float along = dot(bridge, vec2(-.8, .6));
          float across = abs(vHide.x + .008 * mottling);
          float width = (finish == 5. ? .039 : .019) - .023 * along;
          float endAt = finish == 5. ? .312 : .21;
          float mark = max(across - width, max(-.091 - along, along - endAt));
          if (finish == 4.) mark = length(vec2(across, .86 * (along + .034))) - .032;
          float shape = max(mark + .011 * mottling + .003 * hair, -.022 - forehead);
          diffuseColor.rgb = mix(vec3(.8, .75, .63), diffuseColor.rgb, smoothstep(-.003, .003, shape));
        }
        if (finish > 0. && finish != 3.) {
          float countershade = mix(.83, 1.13, smoothstep(.74, 1.48, vHide.y));
          diffuseColor.rgb *= countershade * (1. + variation);
        }
      #else
        diffuseColor.rgb *= 1. + variation;
      #endif
    `).replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      #ifdef HORSE_COAT
        roughnessFactor = finish == 3. ? .19 : finish == 0. ? .59 : .53 + variation * .2;
      #endif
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
  coat(skinFigure(root, material).material, !!tether);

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

// Horizontal sections of the scapula and thigh, from inside the ribcage to
// the leg. The lower sections taper around the moving elbows and stifles.
export function horseMuscles(body, put, colour) {
  const shoulder = [
    [1.476, .094, .541, .038, .072], [1.364, .132, .607, .073, .167],
    [1.212, .141, .651, .086, .219], [1.084, .137, .684, .084, .211],
    [.961, .131, .669, .08, .17], [.858, .13, .646, .076, .128],
    [.793, .13, .632, .065, .094],
  ];
  const thigh = [
    [1.477, .119, -.618, .064, .089], [1.405, .133, -.648, .099, .175],
    [1.302, .14, -.682, .117, .237], [1.184, .142, -.719, .122, .25],
    [1.059, .143, -.732, .113, .246], [.948, .147, -.748, .097, .217],
    [.867, .15, -.766, .083, .162], [.799, .145, -.789, .065, .105],
  ];
  for (const side of [-1, 1]) for (const sections of [shoulder, thigh]) {
    const vertices = [], faces = [], sides = 14;
    for (const [y, x, z, w, d] of sections) {
      const start = vertices.length / 3;
      for (let i = 0; i < sides; i++) {
        const t = i * 2 * PI / sides;
        vertices.push(x * side + w * cos(t), y, z + d * sin(t));
        if (start) {
          const a = start - sides + i, b = start - sides + (i + 1) % sides;
          faces.push(a, b, a + sides, b, b + sides, a + sides);
        }
      }
    }
    const last = vertices.length / 3 - sides;
    for (let i = 1; i < sides - 1; i++) faces.push(0, i + 1, i, last, last + i, last + i + 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(faces);
    geo.computeVertexNormals();
    put(body, geo, colour);
  }
}

// The eyes and the soft parts of the nose move independently of the skull.
// put() takes coordinates in the horse drawing, before reach and scale.
export function horseFace(head, bone, put, coat, muzzle, mark, drawEye) {
  head.userData.blaze = { star: 4, blaze: 5, strip: 6 }[mark];
  const eyes = [], nostrils = [];
  function oval(parent, colour, x, y, z, width, height, length, yaw = 0, tilt = 0) {
    put(parent, new THREE.SphereGeometry(1, 8, 5).scale(width, height, length)
      .rotateX(tilt).rotateY(yaw).translate(x, y, z), colour);
  }
  for (const s of [-1, 1]) {
    const x = s * .095;
    oval(head, coat, s * .04, 1.605, 1.117, .064, .096, .075, -.06 * s, .38);
    oval(head, coat, x * .78, 1.728, 1.129, .032, .028, .055, -.14 * s, .41);
    if (drawEye) drawEye(head, s, bone, put);
    else {
      const eye = bone(head, [x, 1.708, 1.141]);
      eye.name = 'horse-eye';
      eyes.push(eye);
      oval(eye, 0x281913, x, 1.708, 1.141, .017, .022, .035, -.32 * s, .17);
      oval(eye, 0x100d0c, x * 1.1, 1.708, 1.146, .011, .013, .024, -.32 * s);
      oval(eye, 0xf9e8d3, x * 1.19, 1.715, 1.152, .003, .004, .004);
    }
    const nose = bone(head, [s * .044, 1.378, 1.391]);
    nose.name = 'horse-nostril';
    nostrils.push(nose);
    oval(nose, muzzle, s * .044, 1.378, 1.391, .021, .042, .027, .53 * s, .4);
    oval(nose, 0x1d1310, s * .054, 1.381, 1.409, .014, .027, .013, .53 * s, .4);
  }
  oval(head, muzzle, 0, 1.328, 1.364, .066, .036, .06, 0, .19);
  return (t, breath, effort) => {
    const opening = blink(t);
    for (const eye of eyes) eye.scale.y = opening;
    const width = 1 + .2 * effort + (.05 + .13 * effort) * breath;
    for (const nose of nostrils) nose.scale.set(width, 1 + (width - 1) * .4, width);
  };
}

// One byte per vertex distinguishes the short coat (1), long hair (2), wet
// eyes (3), face markings (4–6) and tack (0). Barding uses the tack finish.
// The horse is a triangle soup after batching. Average normals across shared
// ring positions on each joint, without rounding off hoof soles or hardware.
export function finishHorse(skin, tackColours, tailBones, head) {
  const { position, normal, color, skinIndex, skinWeight } = skin.geometry.attributes;
  const bones = skin.skeleton.bones;
  const rein = [head.parent.parent, head.parent, head].map(joint => bones.indexOf(joint));
  const kind = new Uint8Array(position.count);
  const tack = new Set(tackColours);
  const joints = skin.skeleton.bones.map(bone =>
    bone.name === 'horse-eye' ? 3 : tailBones.includes(bone) ? 2 : bone.userData.blaze ?? 1);
  const rgb = new THREE.Color(), corners = new Map();
  const p = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < kind.length; i += 3) {
    const joint = skinIndex.getX(i);
    const colour = rgb.fromBufferAttribute(color, i).getHex();
    if (tack.has(colour)) {
      // Only the reins use saddle leather on the neck. A smooth handover
      // along the length prevents gaps at the poll when the head turns.
      if (joint === rein[0] && colour === tackColours[0]) {
        for (let j = i; j < i + 3; j++) {
          const z = position.getZ(j);
          const part = z > 1.2 ? 1 : 0;
          const blend = part ? clamp((z - 1.2) / .29) : clamp((z - .82) / .38);
          skinIndex.setXY(j, rein[part], rein[part + 1]);
          skinWeight.setXY(j, 1 - blend, blend);
        }
      }
      continue;
    }
    kind.fill(joints[joint], i, i + 3);
    if (kind[i] === 3) continue;
    for (let j = 0; j < 3; j++) {
      p.fromBufferAttribute(position, i + j);
      a.fromBufferAttribute(position, i + (j + 1) % 3).sub(p);
      b.fromBufferAttribute(position, i + (j + 2) % 3).sub(p);
      // Weight by corner angle so a long diagonal doesn't skew the shading.
      const key = joint + ':' + Math.round(p.x * 1e4) + ':' + Math.round(p.y * 1e4) + ':' + Math.round(p.z * 1e4);
      if (!corners.has(key)) corners.set(key, []);
      corners.get(key).push({ i: i + j, n: new THREE.Vector3().crossVectors(a, b).normalize(), angle: a.angleTo(b) });
    }
  }
  for (const faces of corners.values()) {
    for (const face of faces) {
      p.set(0, 0, 0);
      for (const other of faces) {
        if (face.n.dot(other.n) > .19) p.addScaledVector(other.n, other.angle);
      }
      if (p.lengthSq() > 0) {
        p.normalize();
        normal.setXYZ(face.i, p.x, p.y, p.z);
      }
    }
  }
  skin.geometry.setAttribute('horseFinish', new THREE.BufferAttribute(kind, 1));
}

export function horseMaterial() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  material.defines.HORSE_COAT = 1;
  coat(material);
  return material;
}

function pony(root, { colour }, buildHorse, seed) {
  const horse = buildHorse({ coat: colour ?? 0x96532f, halter: 'tied', seed });
  horse.group.rotation.y = PI / 2;
  horse.group.scale.set(0.94, 0.86, 0.838);
  root.add(horse.group);
  return {
    head: horse.parts.head,
    // The chin end of the existing rope halter, relative to the poll.
    knot: new THREE.Vector3(0, -0.42, 0.22),
    pose(dt, t, look, dip) {
      horse.update(dt, { look, dip });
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
