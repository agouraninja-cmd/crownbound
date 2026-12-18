// GEAR · LOOKS proved in plain node (a dev tool, not the game): the smith's metals on the blade and the mace head
// (src/player/playerMesh.js setWeaponMetal / weaponModel), the worn armor layer (src/player/armor.js setMetal) and
// the horse's barding (src/scene/horse.js buildHorse({ barding }) / setBarding / bardingModel).
//   node scripts/bench/looks.node.mjs                  every check; the no-gear figure, weapons and horses against
//                                                      the fingerprints pinned below (taken at main 6bb20f8)
//   node scripts/bench/looks.node.mjs --base <dir>     …against another checkout's, worked out live instead
//   node scripts/bench/looks.node.mjs --print [<dir>]  print this tree's (or <dir>'s) no-gear fingerprints
// Checks:
//   1. no gear is today's: the figure (every outfit, tier and the crown), the five weapons and four horses hash the
//      same as the BASE's — positions, normals, colors, indices, materials' colors, transforms, what is shown, and
//      for a horse her skin and her joints after a run at each gait. So does a figure, weapon or horse dressed in a
//      metal and then undressed again (null).
//   2. budgets: the layer ≤ 220 triangles in every fit and form, and no more meshes than the joints it sits on (one
//      a joint at most, none on the head: never a helm; bracers only on the wizard's robes and the dragic's bare arms, and
//      nothing else there); the barding ≤ 260 triangles, plate and mail, on the horse and alone (bardingModel).
//   3. the horse in barding is still ONE skinned mesh and no other mesh more; her own vertices come first, byte for
//      byte as they were; the barding's ride only her body, neck, crest and head, rigidly.
//   4. no NaN anywhere: the layer, the tinted weapons, the barding, the horse after a gallop and a turn in it.
//   5. every material its own color (metalColor), on the blade too, none of them today's steel; and an id that is a
//      key of every object ('constructor', 'toString' …) is no material: today's look, never Object's function.
//   6. the same material again makes nothing: no geometry, no material, no dispose, no attribute touched — for
//      setWeaponMetal, armor.setMetal and setBarding (and null on a fresh figure or horse is as quick).
//   7. none of the three files imports src/state/state.js or names wornGear or materialById.
//   8. a preview's figure (ui/character.js: its materials swapped for copies of its own after buildArmor) wears
//      the layer in those copies, never in a material the whole game shares.
// Exits non-zero on any failure.
import * as THREE from 'three';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const argv = process.argv.slice(2);
const opt = (name) => {
  const i = argv.indexOf(name);
  return i < 0 ? undefined : argv[i + 1] && !argv[i + 1].startsWith('--') ? resolve(argv[i + 1]) : true;
};
const load = (root, file) => import(pathToFileURL(resolve(root, file)).href);

// ---------- fingerprints of the no-gear figure, weapons and horses (only what the BASE has) ----------
// FNV-1a over the bytes of everything drawn
function hasher() {
  let h = 0x811c9dc5;
  const bytes = (u8) => {
    for (let i = 0; i < u8.length; i++) {
      h ^= u8[i];
      h = Math.imul(h, 0x01000193);
    }
  };
  return {
    arr(a) {
      bytes(new Uint8Array(a.buffer, a.byteOffset, a.byteLength));
    },
    nums(...v) {
      this.arr(Float64Array.from(v));
    },
    get hex() {
      return (h >>> 0).toString(16).padStart(8, '0');
    },
  };
}
const shownIn = (o, root) => {
  for (let p = o; p && p !== root.parent; p = p.parent) if (!p.visible) return false;
  return true;
};
// every mesh under root (only those shown, with onlyShown), its geometry, material and place
function hashTree(root, { onlyShown = false } = {}) {
  root.updateMatrixWorld(true);
  const H = hasher();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const shown = shownIn(o, root);
    if (onlyShown && !shown) return;
    H.nums(shown ? 1 : 0, o.isSkinnedMesh ? 1 : 0, o.castShadow ? 1 : 0, o.receiveShadow ? 1 : 0);
    for (const name of ['position', 'normal', 'color', 'skinIndex', 'skinWeight']) {
      const a = o.geometry.attributes[name];
      if (a) H.arr(a.array);
      else H.nums(-1);
    }
    if (o.geometry.index) H.arr(o.geometry.index.array);
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) H.nums(m.color ? m.color.getHex() : -1, m.vertexColors ? 1 : 0, m.flatShading ? 1 : 0);
    H.arr(Float64Array.from(o.matrixWorld.elements));
  });
  return H.hex;
}
const OUTFIT_SETS = [
  {},
  { crowned: true },
  ...['sword', 'wizard', 'artificer', 'dragic', 'meric'].flatMap((path) => [0, 1, 2].map((tier) => ({ path, tier }))),
  { path: 'sword', tier: 2, crowned: true },
];
const HORSES = [
  {},
  { saddled: true, seed: 3, coat: 0x7a4a2a, mane: 0x2a1a10 },
  { halter: true, seed: 7, coat: 0xb8b2a6, mane: 0x5a5650 },
  { graze: true, dips: false, seed: 11, coat: 0x9a5428, mane: 0x6a3a1a },
];
// a horse's skin and every joint after a run: stood, then each gait, a turn, and back to a stand
function hashHorse(h) {
  const H = hasher();
  H.arr(new TextEncoder().encode(hashTree(h.group)));
  const joints = [];
  h.group.traverse((o) => o.isGroup && joints.push(o));
  for (const speed of [0, 1.8, 4.5, 9, 13, 0]) {
    for (let i = 0; i < 40; i++) h.update(1 / 60, { speed, turn: speed > 8 ? 0.6 : 0 });
    for (const j of joints) H.nums(...j.position.toArray(), ...j.quaternion.toArray());
  }
  return H.hex;
}
export async function fingerprints(root, extra = {}) {
  const { buildPlayerMesh, weaponModel } = await load(root, 'src/player/playerMesh.js');
  const { buildArmor } = await load(root, 'src/player/armor.js');
  const { buildHorse } = await load(root, 'src/scene/horse.js');
  const out = {};
  out.figure = hashTree(buildPlayerMesh().group);
  {
    const m = buildPlayerMesh();
    const armor = buildArmor(m);
    out.dressedAll = hashTree(m.group); // every outfit's piece, shown or not
    out.outfits = OUTFIT_SETS.map((s) => {
      armor.set(s);
      extra.afterSet?.(armor, m);
      return hashTree(m.group, { onlyShown: true });
    });
  }
  out.weapons = [0, 1, 2, 3, 4].map((t) => hashTree(weaponModel(t).group));
  out.horses = HORSES.map((o) => hashHorse(extra.horse ? extra.horse(buildHorse, o) : buildHorse(o)));
  return out;
}

// pinned at main 6bb20f8 for the merge (node scripts/bench/looks.node.mjs --print <a checkout of 6bb20f8>), but for
// the swordsman's Lord's outfit (outfits[4] and the crowned one, [17]; and so dressedAll): his gold cross is two gold
// bars across his breast in this branch (no religion anywhere: the owner, 2026-12-07). A checkout of 6bb20f8 with
// those lines of armor.js changed prints these exactly. When the figure, a weapon or the horse is rightly
// changed, take them again
const PINNED_FINGERPRINTS = {
  figure: '1c41de69',
  dressedAll: 'cee0b1c6',
  outfits: ['6c83ed6b',  '568f1a07',  '18fcc1e1',  '629182d3',  'f93eee5e',  '4e2cb661',  '904f0f54',  '5fa7f35b',  'f1f24374',  '9709d100',  '01092eb8',  '0e463daa',  '09836d36',  '174a06ce',  '461135dd',  '7ba070b6',  '7349a6a5',  '3c0d4a48'],
  weapons: ['2a1c7f36',  '13ec2547',  '97ae7d17',  'c4a418b9',  '39161075'],
  // Rounded muscles, moving eyes and nostrils, and joint-blended reins.
  horses: ['43f95835',  'ad2e76b1',  '1ec837f1',  'd0d6f7cf'],
};
// ---------- the checks ----------
let failures = 0;
const check = (ok, what, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${detail ? '  ' + detail : ''}`);
  if (!ok) failures++;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

if (opt('--print')) {
  const root = opt('--print') === true ? HERE : opt('--print');
  console.log(JSON.stringify(await fingerprints(root), null, 1));
  process.exit(0);
}

const { buildPlayerMesh, weaponModel, setWeaponMetal, metalLook, metalColor } = await load(HERE, 'src/player/playerMesh.js');
const { buildArmor } = await load(HERE, 'src/player/armor.js');
const { buildHorse, bardingModel } = await load(HERE, 'src/scene/horse.js');
const { MATERIALS } = await load(HERE, 'src/state/gear.js');
const IDS = MATERIALS.map((r) => r.id);

// 1. no gear is today's
{
  const baseDir = opt('--base');
  const want = baseDir ? await fingerprints(baseDir) : PINNED_FINGERPRINTS;
  const now = await fingerprints(HERE);
  for (const k of Object.keys(want)) check(same(now[k], want[k]), `no gear: ${k} as at the base`, same(now[k], want[k]) ? '' : JSON.stringify({ now: now[k], base: want[k] }));
  // dressed, then undressed: the same again
  const undressed = await fingerprints(HERE, {
    afterSet(armor, m) {
      armor.setMetal('bronze');
      setWeaponMetal(m, 'sword', 'orichalcum');
      setWeaponMetal(m, 'mace', 'chain');
      armor.setMetal('chain');
      armor.setMetal(null);
      setWeaponMetal(m, 'sword', null);
      setWeaponMetal(m, 'mace', null);
    },
    horse(build, o) {
      const h = build({ ...o, barding: 'bronze' });
      h.setBarding('chain');
      h.setBarding(null);
      return h;
    },
  });
  check(same(undressed.outfits, want.outfits), 'armor and steel put on and taken off: every outfit as at the base');
  check(same(undressed.horses, want.horses), 'barding put on and taken off: every horse as at the base');
  check(same(now.horses, (await fingerprints(HERE, { horse: (build, o) => build({ ...o, barding: null }) })).horses), 'barding: null is no barding');
  const w = weaponModel(3, null);
  check(hashTree(w.group) === want.weapons[3], 'weaponModel(3, null) is today\'s sword');
}

// 2, 4. the layer's budgets, joints and numbers
{
  const m = buildPlayerMesh();
  const armor = buildArmor(m);
  const forearms = new Set(m.arms.map((a) => a.fore));
  for (const [path, tiers] of [[null, [0]], ['sword', [0, 1, 2]], ['artificer', [0, 1, 2]], ['meric', [0, 1, 2]], ['wizard', [0, 1, 2]], ['dragic', [0, 1, 2]]]) {
    for (const mat of ['bronze', 'chain', 'adamant']) {
      for (const tier of tiers) {
        armor.set({ path, tier });
        armor.setMetal(mat);
        const L = armor.layer();
        const meshes = [];
        m.group.traverse((o) => o.name === 'armor-layer' && shownIn(o, m.group) && meshes.push(o));
        const perJoint = new Map();
        for (const o of meshes) perJoint.set(o.parent, (perJoint.get(o.parent) ?? 0) + 1);
        const robe = path === 'wizard' || path === 'dragic'; // (bracers alone: armor.js LAYER_FITS)
        const onlyForearms = [...perJoint.keys()].every((j) => forearms.has(j));
        const anyForearm = [...perJoint.keys()].some((j) => forearms.has(j));
        let nan = false;
        for (const o of meshes) if (![...o.geometry.attributes.position.array, ...o.geometry.attributes.color.array].every(Number.isFinite)) nan = true;
        const ok = L.triangles <= 220 && L.meshes === meshes.length && L.meshes <= L.joints && [...perJoint.values()].every((n) => n === 1) && !perJoint.has(m.head) && (robe ? onlyForearms && perJoint.size === 2 : !anyForearm && L.meshes >= 4) && !nan;
        if (!ok || tier === tiers[0]) check(ok, `layer ${path ?? 'plain'}${tier} ${mat}: ${L.form}, ${L.triangles} triangles, ${L.meshes} meshes on ${L.joints} joints${robe ? ' (bracers)' : ''}`, nan ? 'NaN' : '');
      }
    }
  }
  // through every pose the animator has, no NaN in the layer's world
  armor.set({ path: 'sword', tier: 2 });
  armor.setMetal('orichalcum');
  m.legs[0].thigh.rotation.x = -1.2;
  m.legs[1].shin.rotation.x = 1.4;
  m.arms[1].upper.rotation.set(-2.2, 0.3, 0.4);
  m.group.updateMatrixWorld(true);
  let finite = true;
  m.group.traverse((o) => o.name === 'armor-layer' && !o.matrixWorld.elements.every(Number.isFinite) && (finite = false));
  check(finite, 'layer posed (thigh, shin, arm turned far): its world is finite');
}

// 8. a preview's figure (ui/character.js buildStage: buildArmor, THEN every material swapped for a copy of its own)
// wears the layer in ITS copies, never in the material the whole game shares
{
  const m = buildPlayerMesh();
  const armor = buildArmor(m);
  const shared = new Set();
  const own = new Map();
  const copy = (x) => own.get(x) ?? own.set(x, x.clone()).get(x);
  m.group.traverse((o) => {
    if (!o.material) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((x) => shared.add(x));
    o.material = Array.isArray(o.material) ? o.material.map(copy) : copy(o.material);
  });
  const copies = new Set(own.values());
  const worn = new Set();
  let strays = 0;
  for (const path of [null, 'sword', 'wizard', 'artificer', 'dragic', 'meric']) {
    for (const mat of ['bronze', 'chain']) {
      armor.set({ path, tier: 1 });
      armor.setMetal(mat);
      m.group.traverse((o) => {
        if (o.name !== 'armor-layer' || worn.has(o)) return;
        worn.add(o);
        if (!copies.has(o.material) || shared.has(o.material)) strays++;
      });
    }
  }
  check(worn.size > 0 && strays === 0, `a preview's figure: its layer (${worn.size} meshes over 6 fits × 2 forms) wears the stage's own copies, none of the game's shared materials`, strays ? `${strays} stray` : '');
}

// 2, 3, 4. the barding's budget, her one skin, her own vertices first
{
  for (const o of HORSES) {
    const bare = buildHorse(o);
    const g0 = bare.parts.skin.geometry;
    const n0 = g0.attributes.position.count;
    let bareMeshes = 0;
    bare.group.traverse((x) => x.isMesh && bareMeshes++);
    for (const mat of ['bronze', 'chain', 'orichalcum']) {
      const h = buildHorse({ ...o, barding: mat });
      const skin = h.parts.skin;
      const g = skin.geometry;
      let meshes = 0;
      let skins = 0;
      h.group.traverse((x) => {
        if (x.isMesh) meshes++;
        if (x.isSkinnedMesh) skins++;
      });
      const added = (g.attributes.position.count - n0) / 3;
      let first = true;
      for (const name of ['position', 'normal', 'color', 'skinIndex', 'skinWeight']) {
        const a = g.attributes[name].array;
        const b = g0.attributes[name].array;
        if (a.constructor !== b.constructor) first = false;
        for (let i = 0; i < b.length && first; i++) if (!Object.is(a[i], b[i])) first = false;
      }
      const bones = skin.skeleton.bones;
      const allowed = new Set([h.parts.body, h.parts.neck, h.parts.crest, h.parts.head].map((b) => bones.indexOf(b)));
      let rigid = true;
      for (let i = n0; i < g.attributes.position.count; i++) {
        if (!allowed.has(g.attributes.skinIndex.getX(i)) || g.attributes.skinWeight.getX(i) !== 1 || g.attributes.skinWeight.getY(i) !== 0) rigid = false;
      }
      // a gallop and a turn in it: every vertex where the skin puts it is finite
      for (let i = 0; i < 90; i++) h.update(1 / 60, { speed: 13, turn: 0.8 });
      h.group.updateMatrixWorld(true);
      skin.skeleton.update();
      const v = new THREE.Vector3();
      let nan = ![...g.attributes.position.array, ...g.attributes.color.array, ...g.attributes.normal.array].every(Number.isFinite);
      for (let i = n0; i < g.attributes.position.count && !nan; i++) if (!skin.getVertexPosition(i, v).toArray().every(Number.isFinite)) nan = true;
      const ok = added > 0 && added <= 260 && skins === 1 && meshes === bareMeshes && first && rigid && !nan && h.barding === mat;
      if (!ok || o === HORSES[1]) check(ok, `horse ${JSON.stringify(o)} in ${mat}: +${added} triangles, ${skins} skin, ${meshes} meshes (bare ${bareMeshes}), her own first: ${first}, rigid on body/neck/crest/head: ${rigid}`, nan ? 'NaN' : '');
    }
  }
  for (const mat of ['bronze', 'chain']) {
    const form = bardingModel(mat, { cloth: 0x3f5a78 });
    let meshes = 0;
    let tris = 0;
    let nan = false;
    form.traverse((x) => {
      if (!x.isMesh) return;
      meshes++;
      tris += x.geometry.attributes.position.count / 3;
      if (![...x.geometry.attributes.position.array, ...x.geometry.attributes.color.array].every(Number.isFinite)) nan = true;
      if (x.isSkinnedMesh || !x.material.vertexColors) nan = true;
    });
    check(meshes === 1 && tris <= 260 && !nan, `bardingModel('${mat}'): ${meshes} static mesh, ${tris} triangles, scale ${form.scale.x.toFixed(3)}`);
  }
  check(bardingModel(null) === null && bardingModel('no-such') === null, 'bardingModel(null) and an unknown id: null');
}

// 5. every material its own color, on the blade too
{
  const key = (c) => [c.r, c.g, c.b].map((x) => x.toFixed(3)).join(',');
  const colors = IDS.map((id) => key(metalColor(metalLook(id))));
  check(IDS.every((id) => metalLook(id)) && new Set(colors).size === IDS.length, `${IDS.length} materials, ${new Set(colors).size} colors`);
  // (the checker's: a key every object has is no material — never Object's own function painted black)
  {
    const odd = ['constructor', 'toString', '__proto__', 'valueOf', 'hasOwnProperty'];
    const r = buildPlayerMesh();
    const a = buildArmor(r);
    const none = odd.every((id) => metalLook(id) === null && bardingModel(id) === null && buildHorse({ barding: id }).barding === null);
    check(none && setWeaponMetal(r, 'sword', 'constructor') === false && a.setMetal('toString') === false, `a key every object has (${odd.join(', ')}) is no material: today's look`);
  }
  // the blade's color: the first vertex of the baked sword's blade (below the cross: the part tinted)
  const blade = (g) => {
    let first = null;
    g.traverse((o) => {
      if (!o.isMesh || first) return;
      const c = o.geometry.attributes.color;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count && !first; i++) if (p.getY(i) < -0.3) first = key(new THREE.Color().fromBufferAttribute(c, i));
    });
    return first;
  };
  // on a figure (the game's own sword, baked with him), tinted in turn; and the smith's fresh models
  const rig = buildPlayerMesh();
  const sword = rig.weaponTiers[3].group;
  const was = blade(sword);
  const onRig = IDS.map((id) => (setWeaponMetal(rig, 'sword', id), blade(sword)));
  setWeaponMetal(rig, 'sword', null);
  check(blade(sword) === was, `the figure's sword back to today's steel (${was}) with null`);
  check(new Set(onRig).size === IDS.length && !onRig.includes(was), `the figure's sword: ${new Set(onRig).size} colors, none today's`);
  const blades = IDS.map((id) => blade(weaponModel(3, id).group));
  check(same(blades, onRig), 'weaponModel(3, id): the same blade as the figure\'s');
  const heads = IDS.map((id) => {
    let c = null;
    weaponModel(4, id).group.traverse((o) => {
      if (o.isMesh && !c) {
        const p = o.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.5) c = c ?? key(new THREE.Color().fromBufferAttribute(o.geometry.attributes.color, i));
      }
    });
    return c;
  });
  check(new Set(heads).size === IDS.length, `mace heads: ${new Set(heads).size} colors`);
}

// 6. the same material again makes nothing
{
  const probe = () => ({ geo: new THREE.BufferGeometry().id, mat: new THREE.MeshBasicMaterial().id });
  let disposed = 0;
  const gd = THREE.BufferGeometry.prototype.dispose;
  const md = THREE.Material.prototype.dispose;
  THREE.BufferGeometry.prototype.dispose = function () {
    disposed++;
    return gd.call(this);
  };
  THREE.Material.prototype.dispose = function () {
    disposed++;
    return md.call(this);
  };
  const versions = (root) => {
    const v = [];
    root.traverse((o) => o.isMesh && v.push(...Object.values(o.geometry.attributes).map((a) => a.version), o.geometry.id, o.material.id));
    return v.join(',');
  };
  // made, changed or disposed between two probes (each probe makes one geometry and one material of its own)
  const quiet = (what, fn, root) => {
    const before = versions(root);
    const a = probe();
    const d0 = disposed;
    const r = fn();
    const b = probe();
    const made = b.geo - a.geo - 1 + (b.mat - a.mat - 1);
    const ok = r === false && made === 0 && disposed === d0 && versions(root) === before;
    check(ok, `${what}: returns ${r}, ${made} made, ${disposed - d0} disposed, attributes ${versions(root) === before ? 'untouched' : 'TOUCHED'}`);
  };
  const m = buildPlayerMesh();
  const armor = buildArmor(m);
  quiet('setWeaponMetal(sword, null) on a fresh figure', () => setWeaponMetal(m, 'sword', null), m.group);
  quiet('armor.setMetal(null) on a fresh figure', () => armor.setMetal(null), m.group);
  for (const mat of ['bronze', 'chain', null]) {
    setWeaponMetal(m, 'sword', mat);
    setWeaponMetal(m, 'mace', mat);
    armor.set({ path: 'artificer', tier: 1 });
    armor.setMetal(mat);
    quiet(`setWeaponMetal(sword, ${mat}) again`, () => setWeaponMetal(m, 'sword', mat), m.group);
    quiet(`setWeaponMetal(mace, ${mat}) again`, () => setWeaponMetal(m, 'mace', mat), m.group);
    quiet(`armor.setMetal(${mat}) again`, () => armor.setMetal(mat), m.group);
    quiet(`armor.set(same outfit) with ${mat} worn`, () => (armor.set({ path: 'artificer', tier: 1 }), false), m.group);
  }
  const fresh = buildHorse({ saddled: true, seed: 3 });
  quiet('setBarding(null) on a fresh horse', () => fresh.setBarding(null), fresh.group);
  for (const mat of ['bronze', 'tempered-steel', 'chain', null]) {
    fresh.setBarding(mat);
    quiet(`setBarding(${mat}) again`, () => fresh.setBarding(mat), fresh.group);
  }
  THREE.BufferGeometry.prototype.dispose = gd;
  THREE.Material.prototype.dispose = md;
}

// 7. none of the three reads the save
for (const f of ['src/player/playerMesh.js', 'src/player/armor.js', 'src/scene/horse.js']) {
  const src = readFileSync(resolve(HERE, f), 'utf8');
  const bad = [/from\s+['"][^'"]*state\/state\.js['"]/.test(src) && 'imports state.js', /import\([^)]*state\/state\.js/.test(src) && 'imports state.js', /\bwornGear\b/.test(src) && 'names wornGear', /\bmaterialById\b/.test(src) && 'names materialById'].filter(Boolean);
  check(!bad.length, `${f}: reads nothing of the save`, bad.join(', '));
}

console.log(failures ? `${failures} FAILED` : 'all well');
process.exitCode = failures ? 1 : 0;
