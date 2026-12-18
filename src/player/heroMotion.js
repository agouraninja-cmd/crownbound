// Realistic character. Distances are in rig space, before height and age scaling.
// Both builds use their own Three.js constructors. Derive the attribute type from the mesh.

export const gait = {
  rate: (speed) => Math.min(4.45, 1.81 + 0.335 * speed),
  runFrom: 1.85,
  runAt: 2.8,
  duty: [0.60, 0.303],
  sprintDuty: 0.066,
  minDuty: 0.16,
  lead: [0.365, 0.294],
  sink: [0.009, 0.024],
  sprintSink: 0.014,
  bob: [0.022, -0.022],
  lift: [0.051, 0.17],
  sprintLift: 0.085,
  toeOff: [0.48, 0.69],
  heelStrike: [0.24, 0.07],
  width: [0.091, 0.061],
  lean: 0.075,
  sprintLean: 0.072,
  chest: 0.042,
  hipYaw: [0.075, 0.115],
  chestYaw: 1.72,
  arm: [0.265, 0.525],
  sprintArm: 0.12,
  bend: [0.18, 1.08],
  sprintBend: 0.21,
  landingPace: 0.62,
};
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(x, a, b) {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
}

export function travelPose(p, state, move, jog, sprint, phase, swing, bend, breath, time) {
  const free = (state.peaceful || state.unarmed) && !state.implement;
  const crouch = state.crouch01 || 0,
    quiet = 1 - move;
  const mid = 0.066 + 0.22 * jog + 0.044 * sprint - 0.16 * crouch;
  const wave = swing * phase + breath * 0.013 * quiet;
  const elbow = 0.17 * move * phase;
  // A bent elbow brings the cuff closer to the ribs and keeps the hand
  // alongside the tunic for more of the swing.
  const tucked = Math.max(jog, crouch);
  const width = 0.23 + 0.17 * tucked;
  const clear = (upper, fore) =>
    0.128 + 0.052 * tucked + 0.078 * Math.exp(-(((upper + 0.56 * fore + 0.02) / width) ** 2));
  p.swing0 = mid + wave;
  p.elbow0 = -Math.max(0.1, bend - elbow);
  p.spread0 = -clear(p.swing0, p.elbow0);
  if (free) {
    p.swing1 = mid - wave + 0.018 * quiet;
    p.elbow1 = -Math.max(0.1, bend + elbow + 0.025 * quiet);
    p.spread1 = clear(p.swing1, p.elbow1);
    p.grip = 0;
  } else if (!state.implement) {
    // Keep a stable weapon angle while the elbow follows the shoulder.
    const original = p.swing1 + p.elbow1 + p.grip;
    p.swing1 = 0.075 + 0.165 * jog - 0.51 * wave - 0.16 * crouch;
    p.elbow1 = -0.36 - 0.48 * jog - 0.115 * move * phase - 0.4 * crouch;
    p.spread1 = 0.205 + 0.014 * jog;
    p.grip = Math.min(0.6, Math.max(-0.35, original - p.swing1 - p.elbow1));
  }
  p.headYaw *= 1 - 0.44 * quiet;
  p.headPitch += 0.009 * quiet * Math.sin(time * 0.63 + 0.55);
  p.chestPitch += 0.017 * quiet;
  p.hipRoll *= 1 - 0.32 * quiet;
  p.chestRoll *= 1 - 0.32 * quiet;
}

// Turn the relaxed palms slightly inward. Preserve the original closed grip,
// including its position relative to the shaft of the held tool.
function relaxHands(geo) {
  const { position: p, normal: n } = geo.attributes;
  const { position: offset, normal: tilt } = geo.morphAttributes;
  if (!tilt || !offset[2]) return;
  for (let i = 0; i < p.count; i++) {
    const sign = Math.sign(p.getX(i)),
      right = sign > 0;
    if (p.getY(i) > 0.82 || Math.abs(p.getX(i)) < 0.067) continue;
    const x = p.getX(i) + (right ? offset[1].getX(i) : 0) - sign * 0.166;
    const z = p.getZ(i) + (right ? offset[1].getZ(i) : 0) - 0.021;
    const u = n.getX(i) + (right ? tilt[1].getX(i) : 0);
    const v = n.getZ(i) + (right ? tilt[1].getZ(i) : 0);
    const angle = sign * 0.56 * (1 - smooth(p.getY(i), 0.748, 0.815));
    const c = Math.cos(angle) - 1,
      s = Math.sin(angle);
    const dx = c * x + s * z,
      dz = c * z - s * x,
      du = c * u + s * v,
      dv = c * v - s * u;
    function add(target, a, b) {
      target.setX(i, target.getX(i) + a);
      target.setZ(i, target.getZ(i) + b);
    }
    if (right) {
      add(offset[1], dx, dz);
      add(tilt[1], du, dv);
    } else {
      add(p, dx, dz);
      add(n, du, dv);
      add(offset[2], -dx, -dz);
      add(tilt[2], -du, -dv);
    }
  }
}

// Shape the diffuse response in bind space. Avoid mutating the cached mesh used by the portrait.
function complexion(geometry) {
  const p = geometry.attributes.position,
    colors = geometry.attributes.color?.clone();
  if (!colors) return;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i)),
      y = p.getY(i),
      z = p.getZ(i);
    if (y < 1.298 || z < -0.03) continue;
    const zone = (cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
    const warm = zone(0.044, 1.456, 0.024, 0.018) + 0.38 * zone(0, 1.46, 0.016, 0.01);
    const shade =
      1 -
      0.115 * zone(0.029, 1.498, 0.026, 0.011) -
      0.19 * zone(0, 1.35, 0.083, 0.042) -
      0.12 * zone(0.062, 1.531, 0.041, 0.047);
    colors.setXYZ(
      i,
      colors.getX(i) * shade * (1 + 0.068 * warm),
      colors.getY(i) * shade * (1 - 0.052 * warm),
      colors.getZ(i) * shade * (1 - 0.049 * warm),
    );
  }
  geometry.setAttribute("color", colors);
}

// The Field Hand mesh has one open palm and one fist. Match the mirrored UV
// islands so both hands can grip, leaving the wrist seams fixed to the sleeves.
function fitHands(geo, joints, target) {
  const { uv, skinIndex } = geo.attributes;
  const p = geo.attributes.position.clone(), n = geo.attributes.normal.clone();
  const rows = new Map();
  for (let i = 0; i < p.count; i++) {
    if (joints[skinIndex.getX(i)] !== 'fore0' || uv.getY(i) > .3) continue;
    const key = Math.floor(uv.getY(i) * 1000);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(i);
  }
  const open = target(), grip = target(), openN = target(), gripN = target();
  for (let i = 0; i < p.count; i++) {
    if (joints[skinIndex.getX(i)] !== 'grip' || uv.getY(i) > .3) continue;
    const u = 1.12441 - uv.getX(i), v = .000485 + uv.getY(i), row = Math.floor(v * 1000);
    let other;
    for (let k = row - 1; k <= row + 1 && other === undefined; k++) {
      other = rows.get(k)?.find(j => Math.abs(uv.getX(j) - u) < 1e-5 && Math.abs(uv.getY(j) - v) < 1e-5);
    }
    if (other === undefined) continue;
    const x = p.getX(i), y = p.getY(i);
    const thumb = 1.12 * (1 - smooth(x, .106, .135)) * smooth(y, .73, .74) * smooth(p.getZ(i), .04, .048);
    const c = Math.cos(thumb), s = Math.sin(thumb);
    p.setXY(i, .13 + c*(x-.13) - s*(y-.75), .75 + s*(x-.13) + c*(y-.75));
    const nx = n.getX(i), ny = n.getY(i);
    n.setXY(i, c*nx - s*ny, s*nx + c*ny);
    const k = 1 - smooth(y, .776, .796);
    function mirror(a, b, from, to) {
      to.setXYZ(a, k*(-from.getX(b)-from.getX(a)), k*(from.getY(b)-from.getY(a)), k*(from.getZ(b)-from.getZ(a)));
    }
    mirror(i, other, p, open);
    mirror(other, i, p, grip);
    mirror(i, other, n, openN);
    mirror(other, i, n, gripN);
  }
  geo.setAttribute('position', p);
  geo.setAttribute('normal', n);
  geo.morphAttributes.position.push(open, grip);
  geo.morphAttributes.normal = [target(), openN, gripN];
  relaxHands(geo);
}

// Deep folds catch less light. Measure the angle of the adjacent cloth
// against each normal in the rest pose, so the shading follows the garment
// through a stride. Raised leather edges polish as they rub against the belt.
function foldShading(geo, leather) {
  const { position: p, normal, color } = geo.attributes;
  const indices = geo.index.array;
  const bend = new Float32Array(p.count), count = new Uint16Array(p.count);
  for (let j = 0; j < indices.length; j++) {
    const a = indices[j], b = indices[j % 3 === 2 ? j-2 : j+1];
    const x = p.getX(b)-p.getX(a), y = p.getY(b)-p.getY(a), z = p.getZ(b)-p.getZ(a);
    const length = Math.sqrt(x*x+y*y+z*z);
    if (length < .0001) continue;
    const angle = (x*(normal.getX(b)-normal.getX(a)) + y*(normal.getY(b)-normal.getY(a)) +
                   z*(normal.getZ(b)-normal.getZ(a))) / length;
    bend[a] += angle;
    bend[b] += angle;
    count[a]++;
    count[b]++;
  }
  const shaded = color.clone();
  for (let i = 0; i < p.count; i++) {
    const k = bend[i] / (count[i] || 1);
    const light = 1 - .38*smooth(-k, .015, .52) + (leather ? .21 : .09)*smooth(k, .11, .68);
    shaded.setXYZ(i, light*color.getX(i), light*color.getY(i), light*color.getZ(i));
  }
  geo.setAttribute('color', shaded);
}

export function fitHeroPart(geo, name, joints) {
  if (name === 'clothes' || name === 'leather') foldShading(geo, name === 'leather');
  if (!['body', 'lashes', 'eyes', 'clothes'].includes(name)) return;
  const { position: p, skinIndex } = geo.attributes;
  const target = () => new p.constructor(new Float32Array(p.count * 3), 3);
  geo.morphTargetsRelative = true;
  if (name === 'clothes') {
    const trail = target(), sway = target();
    for (let i = 0; i < p.count; i++) {
      // The loose tunic panels are weighted to both the hips and thighs.
      if (skinIndex.getX(i) !== 0 || ![3, 6].includes(skinIndex.getY(i))) continue;
      const hem = 1 - smooth(p.getY(i), .62, .94);
      trail.setXYZ(i, p.getX(i) * .04 * hem, .01 * hem, -.035 * hem);
      sway.setXYZ(i, .019 * hem, 0, -.05 * p.getX(i) * hem);
    }
    geo.morphAttributes.position = [trail, sway];
    return;
  }
  const blink = target();
  geo.morphAttributes.position = [blink];
  if (name === 'eyes') {
    const yaw = target(), pitch = target();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) - 1.488, z = p.getZ(i) - .088;
      yaw.setXYZ(i, z, 0, Math.sign(x) * .0265 - x);
      pitch.setXYZ(i, 0, -z, y);
      blink.setZ(i, -.004);
    }
    geo.morphAttributes.position.push(yaw, pitch);
    return;
  }
  if (name === 'body') {
    fitHands(geo, joints, target);
    complexion(geo);
  }
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i)), y = p.getY(i), z = p.getZ(i);
    if (x < .01 || x > .047 || y < 1.475 || y > 1.498 || z < .088) continue;
    const d = (x - .028) / .016;
    const lid = name === 'lashes' ? 1 :
      (1 - smooth(Math.abs(d), .65, 1.12)) * smooth(y, 1.475, 1.482) *
      (1 - smooth(y, 1.491, 1.498)) * smooth(z, .088, .096);
    blink.setXYZ(i, 0, (1.4845 + .002*d*d - y) * lid, .0012 * lid);
  }
}

const follow = (x, goal, rate, dt) => x + (goal - x) * (1 - Math.exp(-rate * dt));

// One controller per body, including the portrait. The renderer can replace
// materials in the character sheet, so always look them up on the mesh.
export function heroMotion(meshes, rig) {
  const parts = Object.fromEntries(meshes.map(mesh => [mesh.name.slice(5), mesh]));
  const eyes = parts.eyes.morphTargetInfluences, body = parts.body.morphTargetInfluences;
  const lashes = parts.lashes.morphTargetInfluences, hem = parts.clothes.morphTargetInfluences;
  let time = 0, nextBlink = 2.9, nextLook = 1.3, yaw = 0, pitch = 0;
  let wet = 0, grey = 0;
  function finish() {
    const cloth = parts.clothes.material, leather = parts.leather.material;
    if (!cloth.isMeshPhysicalMaterial) return;
    cloth.color.setScalar(1 - .44 * wet);
    cloth.roughness = .92 - .32 * wet;
    leather.color.setScalar(1 - .35 * wet);
    leather.roughness = .68 - .34 * wet;
    parts.body.material.roughness = .63 - .25 * wet;
    const hair = parts.hair?.material;
    if (hair) {
      hair.roughness = .71 - .37 * wet;
      hair.color.setRGB(.8 + 2.4*grey, .69 + 5*grey, .63 + 8*grey).multiplyScalar(1 - .33*wet);
    }
    parts.brows.material.color.setRGB(1 + grey, 1 + 1.6*grey, 1 + 2.2*grey);
  }
  return {
    setLook(look) {
      grey = smooth(look.age, 38, 76);
      finish();
    },
    update(dt, state = {}) {
      time += dt;
      if (time > nextBlink + .22) nextBlink = time + 3.6 + 1.35*Math.sin(time*1.37);
      if (time > nextLook) {
        nextLook = time + 1.8 + Math.sin(time*1.8)*.84;
        yaw = Math.sin(time*2.6)*.061;
        pitch = Math.cos(time*2.3)*.032;
      }
      const t = time - nextBlink;
      const closed = Math.max(state.lie01 ?? 0, smooth(t, 0, .075) * (1 - smooth(t, .09, .215)));
      body[0] = lashes[0] = eyes[0] = closed;
      const turn = state.turnRate ?? 0;
      const look = Math.max(-.18, Math.min(.18, turn*.058 + (state.attend ? 0 : yaw) + .011*Math.sin(time*13.8)));
      eyes[1] = follow(eyes[1], (1 - closed)*look, 28, dt);
      eyes[2] = follow(eyes[2], (1 - closed)*(pitch + .09*(state.desk01 ?? 0)), 28, dt);

      const speed = state.mode === 'normal' && state.vel ? state.vel.length() : 0;
      const both = state.ropeSwing || state.climbPose || state.riding || state.haul || rig.tools.hoe.visible;
      const held = both || state.implement || rig.tools.sickle.visible ||
        (rig.slot.visible && rig.weapon.visible && rig.weapon.parent === rig.slot);
      const curl = .24 + .45 * smooth(speed*speed, 1, 25);
      body[1] = follow(body[1], held ? 0 : 1 - curl, 28, dt);
      body[2] = follow(body[2], both ? 1 : curl, 28, dt);

      // Wet wool hangs more heavily. A pivot at rest still swings the hem,
      // and a stop lets it settle while the legs are already planted.
      const stride = rig.legs[0].thigh.rotation.x - rig.legs[1].thigh.rotation.x;
      const move = clamp(speed / 6.2), loose = 1 - .46*wet;
      const twist = state.mode === 'normal' ? Math.max(-1, Math.min(1, turn*.14)) : 0;
      hem[0] = follow(hem[0], loose*move*(.79 + .21*clamp(Math.abs(stride))), 9, dt);
      hem[1] = follow(hem[1], loose*Math.tanh(move*.92*stride - .75*twist), 13, dt);

      const immersed = state.swimming && !state.hoist;
      if (wet || immersed) {
        wet = follow(wet, immersed ? 1 : 0, immersed ? 1.9 : .08, dt);
        if (wet < .001) wet = 0;
        finish();
      }
    },
  };
}
