// The Field Hand (chosen in the settings or by ?hero=real): a body
// made from MakeHuman's CC0 human (scripts/realhero/build.mjs) — skin, eyes,
// brows, lashes, hair and clothes — worn on the player's OWN rig. It is one
// skinned mesh a material whose bones are the rig's joints (the Groups
// playerMesh.js builds), so playerAnim.js turns it exactly as it turns the
// figure built in code; only the rig's measures differ (realHeroRig.js, laid
// over RIG at load), because a real man's legs are half his height.
//
// Keep the old figure visible while downloading. Remember its exact meshes
// so later equipment attached to the joints stays put when the body changes.
import * as THREE from 'three';
import { heroMotion, fitHeroPart } from './heroMotion.js';
import { fitHood } from './heroControls.js';
import { buildPlayerMesh } from './playerMesh.js';

const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
const url = (f) => `${BASE}hero/${f}`;

// the rig's joints, in the order the build wrote them (hero-peasant.json `joints`)
function jointsOf(m) {
  return {
    hips: m.hips, chest: m.chest, head: m.head,
    thigh0: m.legs[0].thigh, shin0: m.legs[0].shin, foot0: m.legs[0].foot,
    thigh1: m.legs[1].thigh, shin1: m.legs[1].shin, foot1: m.legs[1].foot,
    upper0: m.arms[0].upper, fore0: m.arms[0].fore, upper1: m.arms[1].upper, fore1: m.arms[1].fore,
    grip: m.grip,
  };
}

function bodyMeshes(m) {
  return [m.roller, ...Object.values(jointsOf(m))].flatMap(group => group.children.filter(c => c.isMesh));
}

export function hideClassic(m, meshes = bodyMeshes(m)) {
  for (const mesh of meshes) mesh.visible = false;
  m.hairdo.visible = false;
}

let loaded = null; // { header, bin, textures } — fetched once, shared by every body made from it
function load() {
  if (loaded) return loaded;
  const tex = new THREE.TextureLoader();
  const t = (f, srgb = true) =>
    new Promise((res, reject) =>
      tex.load(url(f), (x) => {
        if (srgb) x.colorSpace = THREE.SRGBColorSpace;
        x.anisotropy = 4;
        res(x);
      }, undefined, () => reject(new Error("Missing hero texture " + f)))
    );
  loaded = Promise.all([
    fetch(tex.manager.resolveURL(url('hero-peasant.json'))).then((r) => r.json()),
    fetch(tex.manager.resolveURL(url('hero-peasant.bin'))).then((r) => r.arrayBuffer()),
    Promise.all([t('skin.jpg'), t('eye.png'), t('brow.png'), t('lash.png'), t('hair.png'), t('hairn.jpg', false)]),
  ]).then(([header, bin, [skin, eye, brow, lash, hair, hairn]]) => ({ header, bin, textures: { skin, eye, brow, lash, hair, hairn, ...woolTextures(), ...leatherTextures() } }))
    .catch(error => { loaded = null; throw error; });
  return loaded;
}

function materials(tx) {
  const std = (o) => new THREE.MeshStandardMaterial({ metalness: 0, ...o });
  return {
    // skin: a soft sheen at the edges, as light scatters in it, and a warmth in the shade
    skin: new THREE.MeshPhysicalMaterial({ map: tx.skin, vertexColors: true, roughness: 0.63, metalness: 0, sheen: 0.17, sheenRoughness: 0.62, sheenColor: new THREE.Color(0xffc4a0), emissive: new THREE.Color(0x2a0c04), emissiveIntensity: 0.065 }),
    eye: new THREE.MeshPhysicalMaterial({ map: tx.eye, roughness: 0.23, alphaTest: 0.5, clearcoat: .92, clearcoatRoughness: .088, ior: 1.376 }), // the cornea's shell is clear (its texture's corner)
    brow: std({ map: tx.brow, transparent: true, alphaTest: 0.35, depthWrite: false, roughness: 0.9 }),
    lash: std({ map: tx.lash, transparent: true, alphaTest: 0.3, depthWrite: false, side: THREE.DoubleSide, roughness: 0.9 }),
    // (alpha to coverage: the cards' edges soft under the renderer's multisampling, not cut out)
    hair: new THREE.MeshPhysicalMaterial({ map: tx.hair, normalMap: tx.hairn, normalScale: new THREE.Vector2(.7, .7), alphaTest: .28, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .71, sheen: .24, sheenColor: new THREE.Color(0xa27657), sheenRoughness: .51 }),
    // the clothes: wool and leather in the old figure's colours, their folds, hems and wear (in the vertices), a woven
    // surface laid over them (its weave in the light and the dark, and in the normals), and wool's soft sheen
    cloth: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, map: tx.wool, normalMap: tx.woolN, normalScale: new THREE.Vector2(0.31, 0.31), sheen: 0.32, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xc2b6ae), side: THREE.DoubleSide }),
    // the leather (boots, belt, pouch): no weave — a fine pebbled grain, smoother, catching a soft highlight
    leather: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.68, metalness: 0, map: tx.grain, normalMap: tx.grainN, normalScale: new THREE.Vector2(0.18, 0.18), clearcoat: 0.06, clearcoatRoughness: 0.6, side: THREE.DoubleSide }),
  };
}

// The weave of the wool, drawn on a canvas at load (no image file): one height field of a 2/2 twill — the
// threads' rounded crowns, the diagonal ribs, a few thick slubs of hand-spun yarn — read twice: as light and
// dark (the colour map), and as a normal map (its slopes), so the cloth catches the light thread by thread.
function woolTextures() {
  if (typeof document === 'undefined') return { wool: null, woolN: null };
  const S = 256, TH = 8; // the tile, and a thread's width in it
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const slub = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) slub[i] = rnd();
  // smooth the slubs a little (tileable)
  const sm = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let s = 0;
    for (let d = -2; d <= 2; d++) s += slub[y * S + ((x + d + S) % S)] + slub[((y + d + S) % S) * S + x];
    sm[y * S + x] = s / 10;
  }
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const cx = Math.floor(x / TH), cy = Math.floor(y / TH);
    const fx = (x % TH) / TH, fy = (y % TH) / TH;
    const warpUp = (cx + cy) % 4 < 2; // a 2/2 twill: the warp over two wefts, under two, stepping one each pick
    const crown = warpUp ? Math.sin(Math.PI * fx) * (0.6 + 0.4 * Math.sin(Math.PI * fy)) : Math.sin(Math.PI * fy) * (0.6 + 0.4 * Math.sin(Math.PI * fx));
    h[y * S + x] = crown * (0.75 + 0.5 * sm[y * S + x]) + (warpUp ? 0.12 : 0);
  }
  const col = document.createElement('canvas');
  const nor = document.createElement('canvas');
  col.width = col.height = nor.width = nor.height = S;
  const gc = col.getContext('2d'), gn = nor.getContext('2d');
  const ic = gc.createImageData(S, S), inn = gn.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = (y * S + x) * 4;
    const v = 222 + h[y * S + x] * 12 + (sm[y * S + x] - 0.5) * 16; // (soft: wool is fuzzy, its weave barely shows)
    ic.data[k] = ic.data[k + 1] = ic.data[k + 2] = Math.max(0, Math.min(255, v));
    ic.data[k + 3] = 255;
    const dx = h[y * S + ((x + 1) % S)] - h[y * S + ((x + S - 1) % S)];
    const dy = h[((y + 1) % S) * S + x] - h[((y + S - 1) % S) * S + x];
    const nx = -dx * 1.6, ny = -dy * 1.6, nz = 1;
    const l = Math.hypot(nx, ny, nz);
    inn.data[k] = ((nx / l) * 0.5 + 0.5) * 255;
    inn.data[k + 1] = ((ny / l) * 0.5 + 0.5) * 255;
    inn.data[k + 2] = ((nz / l) * 0.5 + 0.5) * 255;
    inn.data[k + 3] = 255;
  }
  gc.putImageData(ic, 0, 0);
  gn.putImageData(inn, 0, 0);
  const tex = (c, srgb) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(26, 26);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  return { wool: tex(col, true), woolN: tex(nor, false) };
}

// Leather's grain, drawn the same way: a field of small soft pebbles (a cell noise), worn smooth in places
function leatherTextures() {
  if (typeof document === 'undefined') return { grain: null, grainN: null };
  const S = 256, CELLS = 22;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pts = Array.from({ length: CELLS * CELLS }, (_, k) => [((k % CELLS) + rnd()) / CELLS, (Math.floor(k / CELLS) + rnd()) / CELLS]);
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    let d1 = 9, d2 = 9;
    const cx = Math.floor(u * CELLS), cy = Math.floor(v * CELLS);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const gx = (cx + dx + CELLS) % CELLS, gy = (cy + dy + CELLS) % CELLS;
      const p = pts[gy * CELLS + gx];
      const px = p[0] + (cx + dx - gx) / CELLS, py = p[1] + (cy + dy - gy) / CELLS;
      const d = Math.hypot(px - u, py - v);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    h[y * S + x] = Math.min(1, (d2 - d1) * CELLS * 1.6); // high in each pebble, a crease between
  }
  const col = document.createElement('canvas'), nor = document.createElement('canvas');
  col.width = col.height = nor.width = nor.height = S;
  const gc = col.getContext('2d'), gn = nor.getContext('2d');
  const ic = gc.createImageData(S, S), inn = gn.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = (y * S + x) * 4;
    const v = 226 + h[y * S + x] * 22;
    ic.data[k] = ic.data[k + 1] = ic.data[k + 2] = Math.min(255, v);
    ic.data[k + 3] = 255;
    const dx = h[y * S + ((x + 1) % S)] - h[y * S + ((x + S - 1) % S)];
    const dy = h[((y + 1) % S) * S + x] - h[((y + S - 1) % S) * S + x];
    const nx = -dx * 1.2, ny = -dy * 1.2, nz = 1, l = Math.hypot(nx, ny, nz);
    inn.data[k] = ((nx / l) * 0.5 + 0.5) * 255; inn.data[k + 1] = ((ny / l) * 0.5 + 0.5) * 255; inn.data[k + 2] = ((nz / l) * 0.5 + 0.5) * 255;
    inn.data[k + 3] = 255;
  }
  gc.putImageData(ic, 0, 0);
  gn.putImageData(inn, 0, 0);
  const tex = (c, srgb) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(22, 22);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  return { grain: tex(col, true), grainN: tex(nor, false) };
}

const DEPTH = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });

export async function wearRealBody(m) {
  const original = bodyMeshes(m);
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
    fitHeroPart(geo, p.name, header.joints);
    if (p.hoodStart != null) fitHood(geo, p.hoodStart);
    const mat = mats[p.material];
    const mesh = new THREE.SkinnedMesh(geo, mat);
    mesh.name = 'real-' + p.name;
    // (the hair throws none: at the sun's shadow-map texel, a few centimetres, its shadow on the brow is a smudge)
    const shadowy = !['brows', 'lashes', 'eyes', 'hair'].includes(p.name);
    mesh.castShadow = shadowy;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = DEPTH;
    mesh.frustumCulled = false;
    group.add(mesh);
    mesh.bind(skeleton, bindMatrix);
    meshes.push(mesh);
  }
  m.real = { group, meshes, skeleton, ...heroMotion(meshes, m) };
  hideClassic(m, original);
  m.group.add(group);
  if (m.look) m.real.setLook(m.look);
  return m.real;
}
