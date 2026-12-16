// The armor bench (a dev tool, not part of the game): the player's real figure
// and animator (src/player/) dressed by src/player/armor.js, stood on bare
// ground under the game's own sky, put in one pose and photographed from
// several sides.
//   armor.html?path=sword&tier=1     the outfit (sword · wizard · artificer · dragic · meric; none: the plain peasant) and
//                                    its tier (0 Squire · 1 Knight · 2 Lord)
//   &crowned=1                       the crown on (the outfit's own headgear off)
//   &hand=staff                      what is in his hands: wand · staff · book · crossbow
//   &pose=rest                       rest · stride · sprint · crouch · crouchwalk — the real animator under the keys;
//                                    aim (the weapon arm stretched out level ahead, the wrist straight) and
//                                    read (the off forearm raised level before him) — set by hand;
//                                    art (&art=cast&at=0.6: that moment of one of artPoses.js's tracks);
//                                    GEAR · LOOKS: swing (F, caught &at=0.35 of the way), sit (by a fire), ride
//                                    (astride main.js's mare, in &barding= if given, at a stand or at &speed=)
//   &weapon=3                        the weapon's tier (0 stick … 3 sword · 4 mace) · &peace=1: slung on his back
//   &views=bearing,elev,dist,lookY;… the views, side by side: degrees round from his front toward his left, degrees
//                                    up, distance, and the look's height above his waist
//   &ahead=0.4                       the look moved that far out before him (a thing held out at arm's length)
//   &armor=bronze                    the worn armor layer of that material over the outfit (GEAR · LOOKS; chain: mail)
//   &metal=bronze                    the sword's and the mace's steel in that material (with &weapon=3 or 4 to hold one)
// window.__bench is the report: the outfit's triangles and meshes, the body's meshes it hides, the net draw calls,
// what is in the hand and its triangles, whether taking the outfit off restores the peasant exactly, whether a
// second rig can be dressed without touching the first, and any NaN; with &armor, the layer (armor.layer()).
//
// Two more benches on the same page (GEAR · LOOKS), instead of the man:
//   armor.html?blades=1              every material's sword (above) and mace (below), left to right: today's steel,
//                                    then gear.js MATERIALS in order
//   armor.html?horse=1&barding=bronze&gait=gallop
//                                    a saddled bay mare (main.js's MARE) in that barding (none left out), standing
//                                    (stand), going (walk · trot · canter · gallop; &at=0.4: that far into a stride,
//                                    in seconds) or at grass (graze); &saddled=0 without her saddle; &coat=b8b2a6
//                                    another coat (hex); &model=1 the barding ALONE as the smith's horse-form shows
//                                    it (bardingModel)
//   both take &views=bearing,elev,dist,lookY;… as above, about the row's middle or her saddle
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { createPlayer } from '../../src/player/player.js';
import { buildPlayerMesh, weaponModel, setWeaponMetal } from '../../src/player/playerMesh.js';
import { buildArmor, OUTFITS } from '../../src/player/armor.js';
import { buildHorse, bardingModel, HORSE } from '../../src/scene/horse.js';
import { MATERIALS } from '../../src/state/gear.js';

const q = new URLSearchParams(location.search);
const path = OUTFITS.includes(q.get('path')) ? q.get('path') : null;
const tier = parseInt(q.get('tier') ?? '0', 10);
const crowned = q.get('crowned') === '1';
const hand = q.get('hand') || null;
const pose = q.get('pose') || 'rest';
const W = 1600;
const H = 1000;
const DT = 1 / 60;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const report = { path, tier, crowned, hand, pose, errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

// ---------- GEAR · LOOKS: every material's blade, or a horse in barding ----------
function looksBench(scene, sky) {
  const tris = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3;
  let nan = false;
  const finite = (root) => {
    root.traverse((o) => {
      if (o.isMesh && ![...o.geometry.attributes.position.array, ...(o.geometry.attributes.color?.array ?? [])].every(Number.isFinite)) nan = true;
    });
  };
  let focus;
  let views;
  let text;
  if (q.has('blades')) {
    // a row of swords over a row of maces, points up, the flat of each blade toward the camera
    const mats = [null, ...MATERIALS.map((r) => r.id)];
    mats.forEach((mat, i) => {
      for (const [tier, y] of [[3, 1.02], [4, 0.12]]) {
        const w = weaponModel(tier, mat);
        w.group.rotation.set(0, Math.PI / 2, Math.PI);
        w.group.position.set((i - (mats.length - 1) / 2) * 0.27, y, 0);
        finite(w.group);
        scene.add(w.group);
      }
    });
    report.blades = mats.map((mat) => mat ?? 'today');
    focus = new THREE.Vector3(0, 0.82, 0);
    views = '0,3,4.3,0';
    text = `left to right: ${report.blades.join(' · ')}`;
  } else {
    const mat = q.get('barding');
    const gait = q.get('gait') || 'stand';
    if (q.get('model') === '1') {
      const form = bardingModel(mat);
      if (!form) throw new Error(`no barding for "${mat}"`);
      finite(form);
      scene.add(form);
      report.model = { triangles: tris(form.children[0].geometry), meshes: form.children.length };
      text = `the barding alone (bardingModel('${mat}')): ${report.model.triangles} triangles in ${report.model.meshes} mesh`;
    } else {
      const coat = q.has('coat') ? parseInt(q.get('coat'), 16) : 0x7a4a2a;
      const horse = buildHorse({ coat, mane: 0x2a1a10, saddled: q.get('saddled') !== '0', seed: 3, barding: mat });
      scene.add(horse.group);
      const SPEED = { walk: 1.8, trot: 4.5, canter: 9, gallop: 13 };
      if (gait === 'graze') horse.hold({ graze: 1 });
      else if (SPEED[gait]) {
        const n = Math.round((1.5 + parseFloat(q.get('at') ?? '0')) * 60);
        for (let i = 0; i < n; i++) horse.update(1 / 60, { speed: SPEED[gait], turn: 0 });
      } else if (gait !== 'stand') throw new Error(`no gait "${gait}" — try stand, walk, trot, canter, gallop, graze`);
      horse.group.updateMatrixWorld(true);
      finite(horse.group);
      report.horse = { barding: horse.barding, gait, triangles: tris(horse.parts.skin.geometry), stance: horse.stance };
      text = `barding: ${horse.barding ?? 'none'}  ${gait}   ${report.horse.triangles} triangles in her one skin`;
    }
    focus = new THREE.Vector3(0, HORSE.back * 0.8, 0.15);
    views = '90,6,5.6,0;-35,16,5.6,0';
  }
  report.nan = nan;
  const VIEWS = (q.get('views') || views).split(';').map((v) => v.split(',').map(Number));
  const tile = W / VIEWS.length;
  const camera = new THREE.PerspectiveCamera(42, tile / H, 0.05, 1000);
  renderer.setScissorTest(true);
  VIEWS.forEach(([bearing, elev, dist, lookY], i) => {
    const a = (bearing * Math.PI) / 180;
    const e = (elev * Math.PI) / 180;
    const look = focus.clone().setY(focus.y + lookY);
    camera.position.set(look.x + Math.sin(a) * Math.cos(e) * dist, look.y + Math.sin(e) * dist, look.z + Math.cos(a) * Math.cos(e) * dist);
    camera.lookAt(look);
    sky.update(0.016, focus, camera);
    renderer.setViewport(i * tile, 0, tile, H);
    renderer.setScissor(i * tile, 0, tile, H);
    renderer.render(scene, camera);
  });
  tag(text + (nan ? '  NaN!' : ''));
}

try {
  const clock = () => {
    const d = new Date(2026, 5, 1);
    d.setHours(q.has('hour') ? parseFloat(q.get('hour')) : 13, 0, 0, 0);
    return d;
  };
  const scene = new THREE.Scene();
  const sky = createSky(scene, clock);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshLambertMaterial({ color: 0x9aa074 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  if (q.has('blades') || q.get('horse') === '1') looksBench(scene, sky);
  else {
    // ---------- the man ----------
    const p = createPlayer(scene, { x: 0, z: 0 });
    p.groundAt = () => 0;
    p.bound = { x: 0, z: 0, r: 30 };
    p.trySpend = () => true;
    const m = p.mesh;
    if (q.has('height') || q.has('age')) p.setLooks({ height: parseFloat(q.get('height') ?? '67'), age: parseFloat(q.get('age') ?? '25') }); // (his height and age: height=84 age=80)
    if (q.has('weapon')) p.setWeaponTier(parseInt(q.get('weapon'), 10));
    if (q.get('peace') === '1') p.peaceful = true;

    const meshesOf = (root) => {
      const all = [];
      root.traverse((o) => o.isMesh && all.push(o));
      return all;
    };
    const tris = (o) => (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    const seen = (o) => {
      for (let n = o; n && n !== m.group.parent; n = n.parent) if (!n.visible) return false;
      return true;
    };

    const body = meshesOf(m.group); // the peasant's own, before anything is put on him
    const bodyWas = body.map((o) => o.visible);
    const armor = buildArmor(m);
    const inHand = new Set(Object.values(armor.items).flatMap(meshesOf));
    const outfit = meshesOf(m.group).filter((o) => !body.includes(o) && !inHand.has(o));

    // every outfit, counted: its triangles and meshes, the body's meshes it hides
    if (q.get('count') === '1') {
      report.counts = {};
      for (const name of OUTFITS) {
        for (let t = 0; t < 3; t++) {
          armor.set({ path: name, tier: t });
          const on = outfit.filter(seen);
          const hidden = body.filter((o, i) => bodyWas[i] && !o.visible).length;
          report.counts[`${name}${t}`] = { tris: on.reduce((n, o) => n + tris(o), 0), meshes: on.length, hides: hidden, net: on.length - hidden };
        }
      }
      armor.set({ crowned: true });
      report.counts.crown = { tris: outfit.filter(seen).reduce((n, o) => n + tris(o), 0), meshes: outfit.filter(seen).length };
      for (const name in armor.items) report.counts[name] = { tris: meshesOf(armor.items[name]).reduce((n, o) => n + tris(o), 0), meshes: meshesOf(armor.items[name]).length };
    }

    // put on and taken off again, he is the peasant he was
    armor.set({ path, tier, crowned });
    armor.set({});
    report.restores = body.every((o, i) => o.visible === bodyWas[i]) && !outfit.some(seen);
    // a second figure dressed otherwise leaves this one alone
    armor.set({ path, tier, crowned });
    const before = outfit.filter(seen).length;
    const other = buildPlayerMesh();
    const otherArmor = buildArmor(other);
    otherArmor.set({ path: OUTFITS[(OUTFITS.indexOf(path) + 1) % OUTFITS.length], tier: (tier + 1) % 3, crowned: !crowned });
    otherArmor.setHand('staff');
    report.twoRigs = outfit.filter(seen).length === before && armor.hand() === null && otherArmor.hand() === 'staff';

    // the worn layer, and the weapons' steel, in a material (GEAR · LOOKS)
    if (q.has('armor')) {
      report.layerFirst = armor.setMetal(q.get('armor'));
      report.layerAgain = armor.setMetal(q.get('armor')); // false: nothing made or changed
      report.layer = armor.layer();
    }
    if (q.has('metal')) report.metal = [setWeaponMetal(m, 'sword', q.get('metal')), setWeaponMetal(m, 'mace', q.get('metal')), setWeaponMetal(m, 'sword', q.get('metal'))];

    armor.setHand(hand);
    p.implement = armor.hand(); // the game's own word for it: the weapon rides on his back meanwhile
    const worn = outfit.filter(seen);
    Object.assign(report, {
      tris: worn.reduce((n, o) => n + tris(o), 0),
      meshes: worn.length,
      hides: body.filter((o, i) => bodyWas[i] && !o.visible).length,
      hand: armor.hand(),
      handTris: armor.hand() ? meshesOf(armor.items[armor.hand()]).reduce((n, o) => n + tris(o), 0) : 0,
    });
    report.net = report.meshes - report.hides;

    // ---------- the pose ----------
    const press = (code) => window.dispatchEvent(new KeyboardEvent('keydown', { code }));
    let nan = false;
    function run(seconds, yaw = 0, stop = null) {
      const n = Math.round(seconds / DT);
      for (let i = 0; i < n; i++) {
        p.update(DT, yaw, []);
        if (![p.pos.x, p.pos.y, p.pos.z, m.roller.rotation.x, m.legs[0].shin.rotation.x, m.arms[0].upper.quaternion.w, m.grip.quaternion.w].every(Number.isFinite)) nan = true;
        if (stop?.()) return true;
      }
      return false;
    }
    const NORTH = Math.PI; // a camera yaw that has W push him toward +z
    const apart = () => Math.abs(m.legs[0].thigh.rotation.x - m.legs[1].thigh.rotation.x);
    p.respawn(0, 0);
    p.faceToward(0, 5);
    const poses = {
      rest() {
        run(1.2);
      },
      stride() {
        press('KeyW');
        run(1.0, NORTH);
        run(1.2, NORTH, () => apart() > parseFloat(q.get('apart') ?? '0.85'));
      },
      sprint() {
        press('ShiftLeft');
        press('KeyW');
        run(1.6, NORTH);
        run(1.2, NORTH, () => apart() > parseFloat(q.get('apart') ?? '1.3'));
      },
      crouch() {
        press('KeyC');
        run(1.2);
      },
      crouchwalk() {
        press('KeyC');
        press('KeyW');
        run(1.0, NORTH);
        run(1.2, NORTH, () => apart() > parseFloat(q.get('apart') ?? '0.6'));
      },
      // GEAR · LOOKS: a swing of the weapon in hand (F), caught at &at= of the way through (0.35 by default)
      swing() {
        run(0.4);
        press('KeyF');
        run(0.6 * parseFloat(q.get('at') ?? '0.35'));
      },
      // sat on the ground by a fire (as player.js sits him once he stands still near one)
      sit() {
        p.hearth = { x: 0, z: 1.3 };
        run(4.5);
      },
      // astride the bay mare from the end stall (main.js MARE), in &barding= if given, at a stand or &speed=
      ride() {
        const s = { x: 0, y: 0, z: 0, facing: 0, pitch: 0, speed: 0, turn: 0, rider: null };
        s.body = buildHorse({ coat: 0x7a4a2a, mane: 0x2a1a10, saddled: true, seed: 3, barding: q.get('barding') || null });
        scene.add(s.body.group);
        // (player.js steps her each step he is up: main.js makeSteed's s.step)
        s.step = (dt) => {
          s.body.update(dt, s.rider || Math.abs(s.speed) > 0.01 ? { speed: s.speed, turn: s.turn } : undefined);
          s.body.group.position.set(s.x, s.y, s.z);
          s.body.group.rotation.set(s.pitch, s.facing, 0, 'YXZ');
        };
        s.step(0.001);
        run(0.2);
        if (!p.mount(s)) throw new Error('he would not mount');
        run(1.5); // (up into the saddle: player.js MOUNT_TIME, 0.5 s)
        if (q.has('speed')) {
          const v = parseFloat(q.get('speed'));
          for (let i = 0; i < Math.round(1.2 / DT); i++) {
            s.speed = v;
            run(DT);
          }
        }
        report.riding = !!p.riding;
      },
      // the weapon arm stretched straight out ahead at shoulder height, the wrist straight
      aim() {
        run(0.6);
        m.arms[1].upper.rotation.set(-Math.PI / 2, 0, 0);
        m.arms[1].fore.rotation.x = 0;
        m.grip.rotation.set(0, 0, 0);
      },
      // the off forearm raised level before him, the upper arm hanging
      read() {
        run(0.6);
        m.arms[0].upper.rotation.set(0, 0, 0);
        m.arms[0].fore.rotation.x = -Math.PI / 2;
      },
      // a moment of an art's own track (src/player/artPoses.js)
      art() {
        run(0.5);
        const time = 1.2;
        if (!p.startArt({ anim: q.get('art') || 'cast', time })) throw new Error('the art would not start');
        run(time * parseFloat(q.get('at') ?? '0.6'));
      },
    };
    if (!poses[pose]) throw new Error(`no pose "${pose}" — try ${Object.keys(poses).join(', ')}`);
    poses[pose]();
    m.group.updateMatrixWorld(true);

    // the shown thing's business end, marked
    const tip = armor.tip(new THREE.Vector3());
    if (tip) {
      report.tip = tip.toArray().map((v) => +v.toFixed(3));
      if (!tip.toArray().every(Number.isFinite)) nan = true;
      if (q.get('mark') !== '0') {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2bd6 }));
        dot.position.copy(tip);
        scene.add(dot);
      }
    }
    const head = new THREE.Vector3();
    m.head.getWorldPosition(head);
    report.headTop = +(head.y + 0.36).toFixed(3);
    report.weaponOn = m.weapon.parent === m.back ? 'back' : m.weapon.parent === m.slot ? 'hand' : 'elsewhere';
    const box = new THREE.Box3().setFromObject(m.group);
    report.lowest = +box.min.y.toFixed(3);
    for (const o of meshesOf(m.group)) if (!o.matrixWorld.elements.every(Number.isFinite)) nan = true;
    report.nan = nan;

    // ---------- the views, side by side ----------
    const focus = new THREE.Vector3();
    m.roller.getWorldPosition(focus);
    const VIEWS = (q.get('views') || '25,6,3.1,0.32;-70,6,3.1,0.32;180,14,3.1,0.32;115,6,3.1,0.32').split(';').map((s) => s.split(',').map(Number));
    const ahead = parseFloat(q.get('ahead') ?? '0');
    const tile = W / VIEWS.length;
    const camera = new THREE.PerspectiveCamera(42, tile / H, 0.05, 1000);
    renderer.setScissorTest(true);
    VIEWS.forEach(([bearing, elev, dist, lookY], i) => {
      const a = p.facing + (bearing * Math.PI) / 180;
      const e = (elev * Math.PI) / 180;
      const look = focus.clone().setY(focus.y + lookY);
      look.x += Math.sin(p.facing) * ahead;
      look.z += Math.cos(p.facing) * ahead;
      camera.position.set(look.x + Math.sin(a) * Math.cos(e) * dist, look.y + Math.sin(e) * dist, look.z + Math.cos(a) * Math.cos(e) * dist);
      camera.lookAt(look);
      sky.update(0.016, focus, camera);
      renderer.setViewport(i * tile, 0, tile, H);
      renderer.setScissor(i * tile, 0, tile, H);
      renderer.render(scene, camera);
    });
    tag(
      `${path ?? 'peasant'}${path ? ' ' + tier : ''}${crowned ? ' crowned' : ''}  ${pose}${hand ? '  in hand: ' + report.hand : ''}   ` +
        `${report.tris} triangles in ${report.meshes} meshes, hides ${report.hides} of the body's (net ${report.net >= 0 ? '+' : ''}${report.net})` +
        `${report.handTris ? `  · the ${report.hand}: ${report.handTris}` : ''}  weapon: ${report.weaponOn}` +
        `${report.restores ? '' : '  NOT RESTORED'}${report.twoRigs ? '' : '  TWO RIGS CLASH'}${nan ? '  NaN!' : ''}` +
        `${report.layer ? `\narmor: ${report.layer.metal} ${report.layer.form} (${report.layer.fit} fit), ${report.layer.triangles} triangles in ${report.layer.meshes} meshes on ${report.layer.joints} joints` : ''}` +
        `${report.metal ? `\nsteel: ${q.get('metal')}` : ''}`
    );
  }
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;
