// Shared by Highstrand and the Vite game. The indexed pieces and their
// joint/dye directory come from scripts/folk/build.py in Blender.
import * as THREE from './shared-three.js';

let library;
const dressed = new WeakMap();

export async function loadWardrobe() {
  try {
    const loader = new THREE.TextureLoader();
    const [response, map] = await Promise.all([
      fetch(loader.manager.resolveURL('./folk/wardrobe.bin')),
      loader.loadAsync('./folk/atlas.jpg'),
    ]);
    if (!response.ok) throw Error(response.status);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const data = await response.arrayBuffer();
    const length = new Uint32Array(data, 0, 1)[0];
    const { pieces, slots, joints } = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, length)));
    let offset = length + 4;
    for (const [key, [count, indices]] of Object.entries(pieces)) {
      const verts = new DataView(data, offset, count * 28);
      offset += verts.byteLength;
      const index = new Uint16Array(data, offset, indices);
      offset = (offset + index.byteLength + 3) & ~3;
      pieces[key] = { verts, index, count };
    }
    if (offset !== data.byteLength) throw Error('Incomplete NPC wardrobe');
    library = { pieces, slots, joints, map };
  } catch (error) {
    // Keep the village playable with its built-in figures on a failed asset request.
    console.warn('Could not load Blender characters', error);
  }
}

export const wardrobeReady = () => !!library;

function identity(look) {
  let seed = look.seed ?? 0;
  for (const n of [look.skin, look.hair, look.tunic, look.gown, look.hood, look.linen, look.belt])
    seed = Math.imul(31, seed) + (n ?? 0) >>> 0;
  return Math.imul(seed ^ (seed >>> 16), 0x45d9f3b) >>> 0;
}

function dyes(look, seed) {
  const tone = new THREE.Color(look.skin ?? 0xdcae82);
  // The skin map already has its own warm base tone.
  const base = new THREE.Color(0xd9ac8a);
  const tint = new THREE.Color(tone.r/base.r, tone.g/base.g, tone.b/base.b);
  const palette = {
    skin: tint, hand: tone, hair: look.hair, beard: look.beard, brow: look.brow ?? look.hair,
    cloth: look.gown ?? look.tunic, linen: look.linen ?? look.coif, hood: look.hood,
    shoe: look.shoe, hose: look.hose, apron: look.gown ? look.linen : look.apron,
    belt: look.belt, bronze: 0xe6b867, straw: look.straw, trim: look.fillet ?? look.tie ?? 0xbd8c48,
    eye: [0x4c3525, 0x647466, 0x6a5234, 0x456373][seed % 4],
    dark: 0x120c08, white: 0xefe5dc, green: 0x456739,
  };
  return library.slots.map(name => new THREE.Color(palette[name] ?? 0xffffff));
}

function wardrobe(look, sex, seed, portrait) {
  const female = sex === 'F';
  const style = female ? look.headdress : look.head;
  const hair = new THREE.Color(look.hair);
  const grey = hair.r > .21 && hair.b > hair.r * .52;
  const old = look.age === 'old' || (!look.age && (grey || look.chin === 'long'));
  const profile = look.child ? 4 : old ? 3 : [0, 1, 2, 0, 2, 0, 1][(seed >>> 4) % 7];
  const parts = [portrait === 'baby' ? 'baby' : sex + profile];
  if (portrait === 'baby') return [...parts, 'coif'];
  parts.push('hair');
  if (portrait) return parts;
  if (library.pieces[style]) parts.push(style);
  if (style === 'barbette') parts.push('net', 'fillet');
  if (look.chaplet) parts.push('chaplet');
  else if (look.fillet != null) parts.push('fillet');
  if (female && look.plait && !['veil', 'hood'].includes(style)) parts.push(look.plait === 'two' ? 'braids' : 'plait');
  if (!female && look.chin !== 'none' && !look.child) parts.push(look.chin === 'long' ? 'long' : 'short');
  parts.push(sex + 'coat', sex + 'hands', sex + (look.sleeves === 'rolled' ? 'rolled' : 'long'));
  if (look.cape || style === 'hood') parts.push(sex + 'cape');
  if (look.apron) parts.push(sex + 'apron');
  if (!look.child && !look.overcoat && (female ? look.purse : !look.apron && !look.unarmed)) parts.push(sex + 'pouch');
  return parts;
}

// Roughness, metalness and fuzz at a grazing angle, stored in three bytes per
// vertex. The wardrobe duplicates vertices at dye seams, including the tiny
// boundaries between lashes, corneas and pupils.
const wool = [226, 0, 40], hair = [128, 0, 25];
export const hideFinish = [145, 0, 4], metalFinish = [85, 158, 0];
const eye = [48, 0, 0], flesh = [148, 0, 3];
const finishes = {
  skin: flesh, hand: flesh, eye, white: eye, dark: eye, hair, brow: hair, beard: hair,
  belt: hideFinish, shoe: hideFinish, linen: [207, 0, 25], bronze: metalFinish, trim: metalFinish,
};

export function surfaceShader(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec3 finish;\nvarying vec3 vFinish;')
    .replace('#include <color_vertex>', '#include <color_vertex>\nvFinish = finish;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vFinish;')
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.r;')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.g;')
    // Relief from the wool, leather grain and combed locks in the sampled
    // atlas. It naturally recedes with the texture's mip levels.
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    float grain = dot(sampledDiffuseColor.rgb, vec3(0.27, 0.59, 0.14));
    vec2 relief = vec2(dFdx(grain), dFdy(grain));
    normal = normalize(normal - vec3(relief, 0.0) * vFinish.b * 1.9);`)
    .replace('#include <opaque_fragment>', `
    float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    outgoingLight += totalDiffuse * vFinish.b * (edge * edge * 3.0);
    #include <opaque_fragment>`);
}

function characterMaterial() {
  const material = new THREE.MeshStandardMaterial({
    map: library.map, vertexColors: true, side: THREE.DoubleSide,
  });
  material.onBeforeCompile = surfaceShader;
  material.customProgramCacheKey = () => 'folk-fabric';
  return material;
}

// Pack the selected outfit into one draw. Joint indices/weights and colours
// stay byte-sized in GPU memory, including on the much busier campus.
function assemble(look, sex, portrait = '') {
  const seed = identity(look);
  const palette = dyes(look, seed);
  const parts = wardrobe(look, sex, seed, portrait);
  const count = parts.reduce((n, p) => n + library.pieces[p].count, 0);
  const size = parts.reduce((n, p) => n + library.pieces[p].index.length, 0);
  const geometry = new THREE.BufferGeometry();
  function buffer(name, Type, stride, normalized = false) {
    const array = new Type(stride * count);
    geometry.setAttribute(name, new THREE.BufferAttribute(array, stride, normalized));
    return array;
  }
  // A tailor can use the original dye boundaries to finish a garment or
  // change a material without splitting the skinned mesh into more draws.
  const slotIds = look.tailor && new Uint8Array(count);
  const pos = buffer('position', Float32Array, 3);
  const normal = buffer('normal', Int16Array, 3, true);
  const uv = buffer('uv', Uint16Array, 2, true);
  const color = buffer('color', Uint8Array, 3, true);
  const surface = buffer('finish', Uint8Array, 3, true);
  const fabrics = library.slots.map(name => finishes[name] ?? wool);
  const coat = library.slots.indexOf('cloth'), apron = library.slots.indexOf('apron');
  const boot = library.slots.indexOf('shoe'), hose = library.slots.indexOf('hose');
  const bones = buffer('skinIndex', Uint8Array, 4);
  const weight = buffer('skinWeight', Uint8Array, 4, true);
  const index = new Uint16Array(size);
  let start = 0, next = 0;
  const covered = parts.some(p => ['coif', 'veil', 'kerchief', 'hood', 'net', 'cap'].includes(p));
  const width = .945 + .11 * ((seed >>> 10) % 101) / 100;
  const girth = look.slim ? .90 : .96 + .09 * ((seed >>> 18) % 101) / 100;
  for (const part of parts) {
    const { verts: v, count: n, index: faces } = library.pieces[part];
    const head = !/^[MF][a-z]/.test(part);
    const layered = look.overcoat && part === 'Mcoat';
    for (let i = 0; i < n; i++) {
      const j = start + i, at = i * 28;
      let x = v.getFloat32(at, true), y = v.getFloat32(at + 4, true), z = v.getFloat32(at + 8, true);
      const slot = v.getUint8(at+22);
      if (slotIds) slotIds[j] = slot;
      const under = layered && y > .39 && y < 1.117 && library.slots[slot] !== 'hose';
      if (head) {
        // A shared neckline in the Blender library. Children have a shorter
        // jaw and a larger cranium relative to their shoulders.
        if (part === 'hair' && covered) {
          // Flatten the swept locks under linen so they do not poke through
          // the crown or temples. Leave the short curls below the coif free.
          const tuck = Math.max(0, Math.min(1, (y - 1.29) * 20));
          x *= 1 - .10 * tuck;
          z *= 1 - .10 * tuck;
          y -= .006 * tuck;
        }
        const scale = look.child ? 1.23 : 1;
        x *= scale * width;
        y = (y - 1.16) * scale + (sex === 'F' ? 1.07 : 1.16);
        z *= scale;
      } else if (part.endsWith('coat') || part.endsWith('apron') || part.endsWith('pouch')) {
        const k = 1 + (girth - 1) * Math.max(0, 1 - Math.abs(y - .69) / .34);
        // A few characters wear a second, fitted layer (surcoat, jerkin
        // or armour). Keep the shirt under it and leave the legs alone.
        const fit = under ? .78 : k;
        x *= fit;
        z *= fit;
      }
      pos[3*j] = x;
      pos[3*j+1] = y;
      pos[3*j+2] = z;
      for (let c = 0; c < 3; c++) normal[j*3+c] = v.getInt16(at+12+c*2, true);
      uv[j*2] = v.getUint16(at+18, true);
      uv[j*2+1] = v.getUint16(at+20, true);
      const dye = palette[slot];
      const finish = fabrics[slot];
      surface[3*j] = finish[0];
      surface[3*j+1] = finish[1];
      surface[3*j+2] = finish[2];
      // Ground-in earth at the hem and boot sole. Dye fades across exposed
      // shoulders but keeps its depth where cloth gathers below the belt.
      let light = v.getUint8(at+26)*1.5;
      if (part.endsWith('coat') && library.slots[slot] === 'hand') {
        // Neck under the jaw, with some bounced light along the collar.
        light *= .88 - .31 * Math.min(1, Math.max(0, (y - (sex === 'F' ? 1.02 : 1.12)) / .08));
      } else if (slot === coat || slot === apron || slot === hose || slot === boot) {
        const fleck = Math.sin(x*83 + z*57 + (seed & 31)) * Math.sin(z*129 - y*65);
        const ground = slot === boot || slot === hose ? 0 : sex === 'F' ? .05 : .4;
        const dirt = Math.max(0, Math.min(1, 1 - (y - ground)*7 + .23*fleck));
        const waist = sex === 'F' ? .63 : .71;
        const gather = Math.max(0, 1 - 16*Math.abs(y - waist));
        const sun = Math.max(0, Math.min(1, (y - waist - .17)*4));
        light *= 1 + .055*fleck + .12*sun - .24*gather - .32*dirt;
      }
      color[3*j] = Math.min(255, Math.round(dye.r * light));
      color[3*j+1] = Math.min(255, Math.round(dye.g * light));
      color[3*j+2] = Math.min(255, Math.round(dye.b * light));
      // The outer skirt rides on the belt. Bind the hidden hem to that
      // same pivot so a bent knee cannot push it through the outer layer.
      const pinned = under && y < .67;
      bones[4*j] = pinned ? 0 : v.getUint8(at+23);
      bones[4*j+1] = v.getUint8(at+24);
      weight[4*j+1] = pinned ? 0 : v.getUint8(at+25);
      weight[4*j] = 255 - weight[4*j+1];
    }
    for (const id of faces) index[next++] = start + id;
    start += n;
  }
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  if (slotIds) look.tailor(geometry, slotIds, library.slots, library.joints, look);
  return geometry;
}

function bind(root, cloth, geometry, joints) {
  const material = characterMaterial();
  // The existing animator fades the character in a doorway.
  material.color = cloth.color;
  const skin = new THREE.SkinnedMesh(geometry, material);
  skin.name = 'Blender NPC';
  skin.castShadow = skin.receiveShadow = true;
  root.add(skin);
  root.updateMatrixWorld(true);
  skin.bind(new THREE.Skeleton(library.joints.map(key => joints[key] ?? root)));
  skin.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .76, 0), 2.1);
  return skin;
}

export function dress(rig, look) {
  if (!library) return rig;
  const { group, body, chest, head, eyes, mouth, legs, arms, cloth } = rig;
  // Keep the rig, work props and their pivots. Only the always-visible
  // surfaces belong to the old body, before any role-specific kit is added.
  const replaced = [];
  group.traverseVisible(o => {
    if (o.isMesh && o.material === cloth) replaced.push(o);
  });
  for (const mesh of replaced) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  head.scale.setScalar(1);
  eyes.position.set(0, .134 * (look.child ? 1.23 : 1), .074);
  mouth.position.set(0, .07 * (look.child ? 1.23 : 1), .10);
  const joints = { body, chest, head, eyes, mouth };
  for (let i = 0; i < 2; i++) {
    joints['thigh'+i] = legs ? legs[i].thigh : rig.skirtUpper;
    joints['shin'+i] = legs ? legs[i].shin : rig.skirtLower;
    joints['foot'+i] = legs ? legs[i].foot : rig.feet[i];
    joints['upper'+i] = arms[i].upper;
    joints['fore'+i] = arms[i].fore;
  }
  const skin = bind(group, cloth, assemble(look, legs ? 'M' : 'F'), joints);
  dressed.set(group, { skin, head, eyes, mouth, material: skin.material });
  return rig;
}

// Some callers add hats, glasses or tools after building the body, then
// reassign all vertex-colour materials. Restore the atlas before folding
// only these extras into a rigid skin in skinFigure.
export function fitAccessories(root, shadow) {
  const actor = dressed.get(root);
  if (!actor) return null;
  const { skin, head, eyes, mouth, material } = actor;
  skin.material = material;
  skin.castShadow = shadow;
  for (const prop of head.children) {
    if (prop === eyes || prop === mouth) continue;
    prop.scale.multiply(new THREE.Vector3(.62, .86, .69));
    prop.position.multiply(new THREE.Vector3(.62, .86, .69));
  }
  return skin;
}

// Swaddled in the cradle or tucked under a blanket. The heads are local
// to the pillow with +Z towards the crown, +Y towards the ceiling.
export function restingFace(parent, look, baby = false) {
  if (!library) return;
  const geo = assemble(look, 'F', baby ? 'baby' : 'sleep');
  const p = geo.attributes.position, weights = geo.attributes.skinWeight, ids = geo.attributes.skinIndex;
  for (let i = 0; i < p.count; i++) {
    const blink = (ids.getX(i) === 13 ? weights.getX(i) : 0) + (ids.getY(i) === 13 ? weights.getY(i) : 0);
    p.setY(i, (p.getY(i) - 1.204) * (1 - .96 * blink));
  }
  geo.rotateX(-Math.PI/2);
  geo.rotateY(Math.PI);
  if (baby) geo.scale(.44,.44,.44);
  const mat = characterMaterial();
  if (baby) mat.color = parent.userData.cloth.color;
  const face = new THREE.Mesh(geo, mat);
  face.name = 'Blender sleeping face';
  face.castShadow = face.receiveShadow = true;
  if (baby) {
    const head = parent.userData.eyes.parent;
    head.clear();
    face.position.z = .04;
    head.add(face);
  } else {
    const old = parent.userData.head;
    face.position.copy(old.position);
    old.removeFromParent();
    old.geometry.dispose();
    old.material.dispose();
    parent.userData.head = face;
    parent.add(face);
  }
}

// The clerk and miller walk along local +X. Keep their old gesture inputs
// while their bodies use the same +Z bind pose as every other villager.
export function tradesman(buildMan, miller = false) {
  const rig = buildMan({
    tunic: miller ? 0xbfb5a2 : 0x4c5a36, skin: 0xcfa46f, hood: 0x6b5a44,
    pads: false, palm: false, cape: false, chin: miller ? 'short' : 'none',
    apron: miller ? 0xd8cfae : null, hair: miller ? 0x998978 : 0x5a4632,
    head: miller ? 'cap' : 'coif', sleeves: miller ? 'rolled' : 'long',
  });
  const group = new THREE.Group();
  group.name = miller ? 'miller' : 'clerk';
  rig.group.rotation.y = Math.PI/2;
  group.add(rig.group);
  const armR = new THREE.Group(), armL = new THREE.Group();
  armR.rotation.z = miller ? -.35 : -1.15;
  armL.rotation.z = -1.15;
  armL.rotation.x = miller ? -1.25 : 0;
  const { chest: sway, head, arms, legs } = rig;
  let px, pz, stride = 0, pace = 0;
  sway.userData.gesture = (dt, time, voice) => {
    const { x, z } = group.position;
    const distance = Math.hypot(x-(px ?? x), z-(pz ?? z));
    px = x; pz = z;
    stride += Math.min(distance, .1) * 9;
    pace += (Math.min(1, distance / Math.max(.001, dt*.45)) - pace) * Math.min(1, dt*10);
    head.rotation.x = -head.rotation.z;
    head.rotation.z = 0;
    rig.eyes.scale.y = 1 - .93 * Math.max(0, Math.cos(time*1.7)) ** 270;
    rig.mouth.scale.y = 1 + voice * Math.max(0, Math.sin(time*16)) * 1.8;
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      const swing = side * Math.sin(stride) * pace;
      const lift = Math.max(0, side * Math.cos(stride)) * pace;
      legs[i].thigh.rotation.x = -.34 * swing - .18 * lift;
      legs[i].shin.rotation.x = .48 * lift;
      legs[i].foot.rotation.x = .3 * swing;
      const arm = i ? armL : armR;
      const reach = miller ? (i ? arm.rotation.x + 1.25 : -arm.rotation.z - .35) : arm.rotation.z + 1.15;
      const work = 1 - pace;
      arms[i].upper.rotation.set(.32*swing - work*(miller ? .20+reach : .48-reach), 0, side*.065);
      arms[i].fore.rotation.set(-.13 - work*(miller ? 1.35 : .72), side*work*(miller ? -1.18 : -.17), 0, 'YXZ');
    }
  };
  sway.userData.gesture(0,0,0);
  return { group, sway, head, armR, armL };
}
