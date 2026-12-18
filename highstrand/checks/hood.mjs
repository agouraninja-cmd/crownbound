import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { BufferGeometry, Mesh, Uint16BufferAttribute } from 'three';
import { bindHeroControls, fitHood } from '../../dist/assets/heroControls.js';

const header = JSON.parse(await readFile('dist/hero/hero-peasant.json'));
const cloth = header.parts.find(p => p.name === 'clothes');
const { hoodStart, index, position } = cloth;
const bin = await readFile('dist/hero/hero-peasant.bin');
const indices = new Uint16Array(bin.buffer, bin.byteOffset + index.offset, index.length);
const vertices = new Float32Array(bin.buffer, bin.byteOffset + position.offset, position.length);
assert.ok(hoodStart > 0 && hoodStart < indices.length && hoodStart % 3 === 0);
// The removable section must reach the crown and exclude the torso and legs.
const height = i => vertices[i * 3 + 1];
assert.ok(indices.subarray(0, hoodStart).every(i => height(i) < 1.45));
assert.ok(indices.subarray(hoodStart).every(i => height(i) > 1.2));
assert.ok(indices.subarray(hoodStart).some(i => height(i) > 1.6));

globalThis.window = new EventTarget();
const group = new Mesh();
group.name = 'real-clothes';
const geometry = group.geometry;
geometry.setIndex(new Uint16BufferAttribute(indices, 1));
fitHood(geometry, hoodStart);
let paused = false;
const player = { mode: 'normal', isEnabled: () => true, mesh: { real: { group } } };
bindHeroControls(player, () => paused, () => {});
const press = (code, options) => window.dispatchEvent(Object.assign(new Event('keydown'), { code }, options));
assert.equal(geometry.drawRange.count, index.length);
press('KeyH');
assert.equal(geometry.drawRange.count, hoodStart);
press('KeyH', { repeat: true });
press('KeyH', { ctrlKey: true });
paused = true;
press('KeyH');
assert.equal(geometry.drawRange.count, hoodStart);
const portrait = new BufferGeometry().setIndex(geometry.index);
fitHood(portrait, hoodStart);
assert.equal(portrait.drawRange.count, hoodStart);
paused = false;
press('KeyH');
assert.equal(geometry.drawRange.count, index.length);
press('KeyR');
assert.equal(player.jogging, true);
console.log('PASS hood geometry, shortcut, character portrait and jogging');

// Build the Field Hand from the real release assets. Asset-free simulations
// retain the old rig, but browsers should use the same body on both maps.
globalThis.Image = class {};
globalThis.location = { search: '' };
globalThis.localStorage = { getItem: () => null };
const { REAL_HERO } = await import('../../src/player/heroLook.js');
assert(REAL_HERO);
globalThis.localStorage.getItem = () => 'classic';
assert.equal((await import('../../src/player/heroLook.js?preference')).REAL_HERO, false);
globalThis.location.search = '?hero=real';
assert.equal((await import('../../src/player/heroLook.js?override')).REAL_HERO, true);

const THREE = await import('three');
const { buildPlayerMesh, applyLooks } = await import('../../src/player/playerMesh.js');
const { wearRealBody } = await import('../../src/player/realHero.js');
const { buildArmor } = await import('../../src/player/armor.js');
globalThis.fetch = async path => new Response(await readFile('dist/' + path));
THREE.TextureLoader.prototype.load = (path, complete) => complete(new THREE.Texture());
const rig = buildPlayerMesh();
applyLooks(rig, { age: 26, height: 68 });
const old = rig.chest.children.find(o => o.isMesh);
const loading = wearRealBody(rig);
const armor = buildArmor(rig);
assert(old.visible);
const hero = await loading;
armor.set({ path: null, tier: 0 });
assert(!old.visible);
const part = name => hero.group.getObjectByName('real-' + name);
const hands = part('body').morphTargetInfluences;
const hem = part('clothes').morphTargetInfluences;
const eyes = part('eyes').morphTargetInfluences;
const vel = new THREE.Vector2(4, 0);
const moving = { mode: 'normal', vel, turnRate: 2 };
rig.slot.visible = false;
hero.update(.3, moving);
assert(hands[1] > .3 && hem[0] > .2 && hem[1] < 0 && eyes[1] > .04);
hero.update(.3, { ...moving, riding: true });
assert(hands[1] < .01 && hands[2] > .99);
hero.update(.7, { lie01: 1 });
assert.equal(eyes[0], 1);
assert.equal(hands[0], 1);
assert.equal(part('lashes').morphTargetInfluences[0], 1);
assert(hem.every(x => Math.abs(x) < .005));
hero.update(.5, { swimming: true });
assert(part('clothes').material.roughness < .8);
hero.update(100);
assert.equal(part('clothes').material.roughness, .92);
assert.equal(eyes[0], 0);
const coat = part('clothes').geometry;
const dry = new Float32Array(bin.buffer, bin.byteOffset + cloth.color.offset, cloth.color.length);
assert(coat.attributes.color.array.some((c, i) => c < dry[i] * .85));
for (const mesh of hero.meshes) {
  for (const target of mesh.geometry.morphAttributes.position ?? []) {
    assert(target.array.every(Number.isFinite));
    assert(target.array.some(value => Math.abs(value) > .001));
  }
}
const second = await wearRealBody(buildPlayerMesh());
const copy = second.group.getObjectByName('real-clothes').geometry;
assert.deepEqual(coat.attributes.color.array, copy.attributes.color.array);
assert.notEqual(coat.attributes.color.array, copy.attributes.color.array);
console.log('PASS realistic default, appearance overrides, body swap, eyes, grip, garment folds and motion');
