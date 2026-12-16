// Motion for public/hero's MakeHuman rig. Every outfit uses the
// same rest coordinates, measured here in model space before skinning.
// The GPU blends these offsets before transforming the joints.
import * as THREE from 'three';

const { clamp, smoothstep } = THREE.MathUtils;

// The tunic hangs from the belt. Its original skin weights let a lifted
// knee pass through the front on a long stride or when seated. Transfer
// more of the cloth to each thigh close to the hip, keeping the seat loose.
// Only skirt rings carry hips first, then one or both thighs (clothes.mjs).
export function fitTunic(geo, joints) {
  const { position, skinIndex, skinWeight } = geo.attributes;
  const w = skinWeight.clone(); // the portrait reads the same source buffer
  const thigh = (n) => joints[n] === 'thigh0' || joints[n] === 'thigh1';
  for (let i = 0; i < w.count; i++) {
    if (joints[skinIndex.getX(i)] !== 'hips' || !thigh(skinIndex.getY(i))) continue;
    if (w.getZ(i) && !thigh(skinIndex.getZ(i))) continue;
    const follow = smoothstep(position.getZ(i), -0.09, 0.1);
    const belowBelt = 1 - smoothstep(position.getY(i), 0.62 + 0.16 * follow, 0.958);
    const load = belowBelt * (0.78 + 0.17 * follow);
    const ratio = load / (w.getY(i) + w.getZ(i));
    w.setXYZ(i, 1 - load, ratio * w.getY(i), ratio * w.getZ(i));
  }
  geo.setAttribute('skinWeight', w);
}

// The figure was exported with one relaxed hand and one clenched hand.
// Their UV islands mirror one another exactly (including the nail beds).
// Use each as a pose for its partner so the fingers can open when the
// weapon is stowed and both hands can close around a rope. Match by UV
// rather than vertex number, which varies with the sleeves in each outfit.
function handTargets(geo, joints, target) {
  const { uv, skinIndex } = geo.attributes;
  const pos = geo.attributes.position.clone();
  const normal = geo.attributes.normal.clone();
  const rows = new Map();
  for (let i = 0; i < pos.count; i++) {
    if (joints[skinIndex.getX(i)] !== 'fore0' || uv.getY(i) > 0.3) continue;
    const row = Math.floor(uv.getY(i) * 1000);
    if (!rows.has(row)) rows.set(row, []);
    rows.get(row).push(i);
  }
  const open = target(), close = target(), openN = target(), closeN = target();
  for (let i = 0; i < pos.count; i++) {
    if (joints[skinIndex.getX(i)] !== 'grip' || uv.getY(i) > 0.3) continue;
    const u = 1.12441 - uv.getX(i), v = 0.000485 + uv.getY(i);
    const row = Math.floor(v * 1000);
    let j;
    for (let k = row - 1; k <= row + 1 && j === undefined; k++) {
      j = rows.get(k)?.find(n => Math.abs(uv.getX(n) - u) < 0.00001 && Math.abs(uv.getY(n) - v) < 0.00001);
    }
    if (j === undefined) continue;
    // Fold the thumb over the first knuckle as the grip closes.
    const x = pos.getX(i), y = pos.getY(i);
    const bend = 1.12 * (1 - smoothstep(x, 0.106, 0.135)) *
      smoothstep(y, 0.73, 0.74) * smoothstep(pos.getZ(i), 0.04, 0.048);
    const c = Math.cos(bend), s = Math.sin(bend);
    pos.setXY(i, 0.13 + c * (x - 0.13) - s * (y - 0.75), 0.75 + s * (x - 0.13) + c * (y - 0.75));
    const nx = normal.getX(i), ny = normal.getY(i);
    normal.setXY(i, c * nx - s * ny, s * nx + c * ny);

    const w = 1 - smoothstep(y, 0.776, 0.796);
    const mirror = (a, b, src, dst) => dst.setXYZ(a,
      w * (-src.getX(b) - src.getX(a)), w * (src.getY(b) - src.getY(a)), w * (src.getZ(b) - src.getZ(a)));
    mirror(i, j, pos, open);
    mirror(j, i, pos, close);
    mirror(i, j, normal, openN);
    mirror(j, i, normal, closeN);
  }
  geo.setAttribute('position', pos);
  geo.setAttribute('normal', normal);
  geo.morphAttributes.position.push(open, close);
  geo.morphAttributes.normal = [target(), openN, closeN];
}

export function addPoseTargets(geo, part, joints) {
  if (!['body', 'lashes', 'eyes'].includes(part)) return;
  const src = geo.attributes.position;
  const target = () => new THREE.BufferAttribute(new Float32Array(src.count * 3), 3);
  const blink = target();
  geo.morphTargetsRelative = true;
  geo.morphAttributes.position = [blink];
  if (part === 'body') handTargets(geo, joints, target);
  if (part === 'eyes') {
    const glance = target();
    const lookDown = target();
    for (let i = 0; i < src.count; i++) {
      const x = src.getX(i);
      const y = src.getY(i) - 1.488;
      const z = src.getZ(i) - 0.088;
      // Small angle rotations about each eye's own centre. Set the cornea
      // back under the lid when closed so its highlight disappears.
      glance.setXYZ(i, z, 0, Math.sign(x) * 0.0265 - x);
      lookDown.setXYZ(i, 0, -z, y);
      blink.setZ(i, -0.004);
    }
    geo.morphAttributes.position.push(glance, lookDown);
    return;
  }

  for (let i = 0; i < src.count; i++) {
    const x = Math.abs(src.getX(i));
    const y = src.getY(i);
    const z = src.getZ(i);
    if (x < 0.01 || x > 0.047 || y < 1.475 || y > 1.498 || z < 0.088) continue;
    // The upper lid does most of the closing. Both rims and lashes meet
    // along a shallow arc, with a soft falloff into brow and cheek.
    const edge = (x - 0.028) / 0.016;
    const seam = 1.4845 + 0.002 * edge * edge;
    const mask = part === 'lashes' ? 1 :
      (1 - smoothstep(Math.abs(edge), 0.65, 1.12)) *
      smoothstep(y, 1.475, 1.482) * (1 - smoothstep(y, 1.491, 1.498)) *
      smoothstep(z, 0.088, 0.096);
    blink.setXYZ(i, 0, (seam - y) * mask, 0.0012 * mask);
  }
}

// Materials and morph weights belong to one instance. The character sheet
// and the player share texture files, never a blink, dye change or wet coat.
export function heroDetails(meshes, rig) {
  const parts = Object.fromEntries(meshes.map((m) => [m.name.slice(5), m]));
  const lids = [parts.body, parts.lashes, parts.eyes];
  const gaze = parts.eyes.morphTargetInfluences;
  const hands = parts.body.morphTargetInfluences;
  let time = 0;
  let blinkAt = 2.9;
  let glanceAt = 1.3;
  let glance = 0;
  let down = 0;
  let wet = 0;
  let grey = 0;
  function colour() {
    const wool = parts.clothes.material;
    // During a hit every mesh temporarily borrows a shared flash material.
    if (!wool.isMeshPhysicalMaterial) return;
    const hair = parts.hair?.material; // the Harvester wears a cap
    const hide = parts.leather.material;
    const skin = parts.body.material;
    // Wet wool darkens, while a film of water catches the light on hide
    // and skin. Leave the original weave and leather grain intact.
    wool.color.setScalar(1 - 0.44 * wet);
    wool.roughness = 0.92 - 0.32 * wet;
    hide.color.setScalar(1 - 0.35 * wet);
    hide.roughness = 0.68 - 0.34 * wet;
    skin.roughness = 0.55 - 0.21 * wet;
    if (hair) {
      hair.roughness = 0.55 - 0.30 * wet;
      hair.color.setRGB(1 + 2.4 * grey, 1 + 5 * grey, 1 + 8 * grey).multiplyScalar(1 - 0.33 * wet);
    }
    parts.brows.material.color.setRGB(1 + grey, 1 + 1.6 * grey, 1 + 2.2 * grey);
  }
  return {
    setLook(look) {
      grey = smoothstep(look.age, 38, 76);
      colour();
    },
    update(dt, pl = {}) {
      time += dt;
      if (time > blinkAt + 0.22) blinkAt = time + 3.6 + 1.35 * Math.sin(time * 1.37);
      if (time > glanceAt) {
        glanceAt = time + 1.8 + Math.sin(time * 1.8) * 0.84;
        glance = Math.sin(time * 2.6) * 0.082;
        down = Math.cos(time * 2.3) * 0.046;
      }
      const t = time - blinkAt;
      const shut = Math.max(pl.lie01 ?? 0, smoothstep(t, 0, 0.075) * (1 - smoothstep(t, 0.09, 0.215)));
      for (const mesh of lids) mesh.morphTargetInfluences[0] = shut;
      const follow = 1 - Math.exp(-28 * dt);
      // Look into a turn before the shoulders follow. At a desk the eyes
      // settle lower. During a conversation keep them on the other speaker.
      const yaw = clamp((pl.turnRate ?? 0) * 0.05 + (pl.attend ? 0 : glance), -0.16, 0.16);
      gaze[1] += ((1 - shut) * yaw - gaze[1]) * follow;
      gaze[2] += ((1 - shut) * (down + 0.09 * (pl.desk01 ?? 0)) - gaze[2]) * follow;

      const both = pl.ropeSwing || pl.riding || pl.haul || rig.tools.hoe.visible;
      const holding = both || pl.implement || rig.tools.sickle.visible ||
        (rig.slot.visible && rig.weapon.visible && rig.weapon.parent === rig.slot);
      const curl = pl.mode === 'normal' ? 0.44 * smoothstep(pl.vel.lengthSq(), 1, 24) : 0;
      hands[1] += ((holding ? 0 : 1 - curl) - hands[1]) * follow;
      hands[2] += ((both ? 1 : curl) - hands[2]) * follow;

      const soak = pl.swimming && !pl.hoist ? 1 : 0;
      if (wet || soak) {
        wet += (soak - wet) * (1 - Math.exp(-(soak ? 1.9 : 0.08) * dt));
        if (wet < 0.001) wet = 0;
        colour();
      }
    },
  };
}
