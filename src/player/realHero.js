// The realistic hero (a test, chosen in the settings or by ?hero=real): a body
// made from MakeHuman's CC0 human (scripts/realhero/build.mjs) — skin, eyes,
// brows, lashes, hair and clothes — worn on the player's OWN rig. It is one
// skinned mesh a material whose bones are the rig's joints (the Groups
// playerMesh.js builds), so playerAnim.js turns it exactly as it turns the
// figure built in code; only the rig's measures differ (realHeroRig.js, laid
// over RIG at load), because a real man's legs are half his height.
//
// hideClassic(m) hides the figure built in code (at once, before anything
// else captures its meshes — armor.js keeps the body meshes it finds visible);
// wearRealBody(m) loads public/hero/ and puts the body on (a moment later).
import * as THREE from 'three';
import { buildPlayerMesh } from './playerMesh.js';

const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
const url = (f) => `${BASE}hero/${f}`;

// the rig's joints, in the order the build wrote them (hero.json `joints`)
function jointsOf(m) {
  return {
    hips: m.hips, chest: m.chest, head: m.head,
    thigh0: m.legs[0].thigh, shin0: m.legs[0].shin, foot0: m.legs[0].foot,
    thigh1: m.legs[1].thigh, shin1: m.legs[1].shin, foot1: m.legs[1].foot,
    upper0: m.arms[0].upper, fore0: m.arms[0].fore, upper1: m.arms[1].upper, fore1: m.arms[1].fore,
    grip: m.grip,
  };
}

export function hideClassic(m) {
  const j = jointsOf(m);
  for (const g of [m.roller, ...Object.values(j)]) for (const c of g.children) if (c.isMesh) c.visible = false;
  m.hairdo.visible = false;
}

let loaded = null; // { header, bin, textures } — fetched once, shared by every body made from it
function load() {
  if (loaded) return loaded;
  const tex = new THREE.TextureLoader();
  const t = (f, srgb = true) =>
    new Promise((res) =>
      tex.load(url(f), (x) => {
        if (srgb) x.colorSpace = THREE.SRGBColorSpace;
        x.anisotropy = 4;
        res(x);
      }, undefined, () => res(null))
    );
  loaded = Promise.all([
    fetch(url('hero.json')).then((r) => r.json()),
    fetch(url('hero.bin')).then((r) => r.arrayBuffer()),
    Promise.all([t('skin.jpg'), t('eye.png'), t('brow.png'), t('lash.png'), t('hair.png'), t('hairn.jpg', false)]),
  ]).then(([header, bin, [skin, eye, brow, lash, hair, hairn]]) => ({ header, bin, textures: { skin, eye, brow, lash, hair, hairn, wool: woolTexture() } }));
  return loaded;
}

function materials(tx) {
  const std = (o) => new THREE.MeshStandardMaterial({ metalness: 0, ...o });
  return {
    skin: std({ map: tx.skin, roughness: 0.58 }),
    eye: std({ map: tx.eye, roughness: 0.12, alphaTest: 0.5 }), // the cornea's shell is clear (its texture's corner)
    brow: std({ map: tx.brow, transparent: true, alphaTest: 0.35, depthWrite: false, roughness: 0.9 }),
    lash: std({ map: tx.lash, transparent: true, alphaTest: 0.3, depthWrite: false, side: THREE.DoubleSide, roughness: 0.9 }),
    hair: std({ map: tx.hair, normalMap: tx.hairn, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.55 }),
    // the clothes: wool and leather in the old figure's colours (in the vertices), a weave laid over them
    cloth: std({ vertexColors: true, roughness: 0.9, map: tx.wool, side: THREE.DoubleSide }),
  };
}

// a weave for the wool and the leather, drawn on a canvas at load (no image file): a fine twill of
// light and dark threads, with a little unevenness, tiled many times over the body's UVs
function woolTexture() {
  if (typeof document === 'undefined') return null;
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const img = g.createImageData(S, S);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const lumpy = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) lumpy[i] = rnd();
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const twill = ((x + y) >> 1) % 4 < 2 ? 1 : 0; // a 2/2 twill's diagonal ribs
    const thread = 0.5 + 0.5 * Math.sin((x * Math.PI) / 2) * Math.sin((y * Math.PI) / 2);
    const slub = (lumpy[y * S + x] + lumpy[y * S + ((x + 1) % S)] + lumpy[((y + 1) % S) * S + x]) / 3;
    const v = 200 + twill * 22 + thread * 14 + (slub - 0.5) * 40;
    const k = (y * S + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v));
    img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(14, 14);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const DEPTH = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });

export async function wearRealBody(m) {
  const { header, bin, textures } = await load();
  const mats = materials(textures);
  const J = jointsOf(m);
  const bones = header.joints.map((n) => J[n]);
  // the rest pose, from a figure built afresh (the live one may already be mid-stride)
  const rest = buildPlayerMesh();
  const RJ = jointsOf(rest);
  rest.group.updateMatrixWorld(true);
  const restRel = header.joints.map((n) => RJ[n].matrixWorld.clone());

  const group = new THREE.Group();
  group.name = 'real-hero';
  m.group.add(group);
  m.group.updateMatrixWorld(true);
  const bindMatrix = m.group.matrixWorld.clone();
  const inverses = restRel.map((r) => new THREE.Matrix4().multiplyMatrices(bindMatrix, r).invert());
  const skeleton = new THREE.Skeleton(bones, inverses);

  const f32 = (a) => new Float32Array(bin, a.offset, a.length);
  const u16 = (a) => new Uint16Array(bin, a.offset, a.length);
  const u32 = (a) => new Uint32Array(bin, a.offset, a.length);
  const meshes = [];
  for (const p of header.parts) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(f32(p.position), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(f32(p.normal), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(f32(p.uv), 2));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(u16(p.skinIndex), 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(f32(p.skinWeight), 4));
    geo.setIndex(new THREE.BufferAttribute(p.big ? u32(p.index) : u16(p.index), 1));
    if (p.color) geo.setAttribute('color', new THREE.BufferAttribute(f32(p.color), 3));
    const mat = mats[p.material];
    const mesh = new THREE.SkinnedMesh(geo, mat);
    mesh.name = 'real-' + p.name;
    const shadowy = !['brows', 'lashes', 'eyes'].includes(p.name);
    mesh.castShadow = shadowy;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = DEPTH;
    mesh.frustumCulled = false;
    group.add(mesh);
    mesh.bind(skeleton, bindMatrix);
    meshes.push(mesh);
  }
  m.real = { group, meshes, skeleton };
  return m.real;
}
