// The arts bench (a dev tool, not part of the game): the player's real figure, body
// and animator in his title's outfit, the arts engine (src/combat/arts.js) and its
// effects, on a flat yard with posts to hit — each art cast and photographed at
// several moments of its doing, a row to each art.
//   arts.html?path=sword            sword · wizard · artificer · sorcerer: every art of the path, learned of its
//                                   master (the one whose own path it is: CONFIG.masters) and put on keys 1–6
//                                   in their order; he is titled, and dressed, by the path
//   &mentor=basilia                 his mentor another of the four (each of them teaches every path)
//   &arts=lunge,whirl               only these (ids from src/state/paths.js)
//   &rank=Lord &level=20            his rank, and the level of the path's virtue
//   &focus=staff                    a wizard's spellcaster: wand · book · staff · none (bare hands)
//   &tier=3                         the weapon in his hand: 0 stick · 1 cudgel · 2 quarterstaff · 3 sword · 4 mace
//   &cols=6                         the moments photographed of each art (the last a little after it is done)
//   &view=55,12,5.4,0.95            the camera: degrees round from his front toward his left, degrees up,
//                                   distance, and the height it looks at
//   &w=400 &h=300                   the size of one picture
//   &bare=1                         without his outfit (armor.js left out)
// window.__bench is the report: each art's cast (accepted or why not), what it struck and for how much, the mode
// he was left in, any NaN in a joint, any error.
import * as THREE from 'three';
import { createPlayer } from '../../src/player/player.js';
import { createArtFx } from '../../src/combat/artFx.js';
import { createArts } from '../../src/combat/arts.js';
import { loadState, getState, armorShare, focusInHand } from '../../src/state/state.js';
import { PATHS, ARTS, artsOf, armorTier } from '../../src/state/paths.js';
import { CONFIG, MASTER_ORDER, masterWho } from '../../src/state/config.js';

const q = new URLSearchParams(location.search);
const path = q.get('path') || 'sword';
const mentor = MASTER_ORDER.includes(q.get('mentor')) ? q.get('mentor') : MASTER_ORDER.find((id) => CONFIG.masters[id].path === path);
const rank = q.get('rank') || 'Lord';
const level = parseInt(q.get('level') ?? '20', 10);
const focus = q.get('focus') || 'staff';
const tier = parseInt(q.get('tier') ?? (path === 'sword' ? '3' : '0'), 10);
const COLS = parseInt(q.get('cols') ?? '6', 10);
const TW = parseInt(q.get('w') ?? '400', 10);
const TH = parseInt(q.get('h') ?? '300', 10);
const [BEAR, ELEV, DIST, LOOKY] = (q.get('view') ?? '55,12,5.4,0.95').split(',').map(Number);
const DT = 1 / 60;

const report = { path, mentor, rank, level, focus: path === 'wizard' ? focus : undefined, tier, arts: [], errors: [], nan: false };
const tag = (text) => (document.getElementById('tag').textContent = text);

try {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(TW, TH);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x93bcdc);
  scene.add(new THREE.HemisphereLight(0xcfe3f6, 0xa98c60, 1.55));
  const sun = new THREE.DirectionalLight(0xffe0aa, 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  scene.add(sun, sun.target);
  {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshLambertMaterial({ color: 0x8a7a4c }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    // a line every pace, to see how far a thing carries him
    for (let i = -20; i <= 20; i++) {
      const w = i % 5 ? 0.008 : 0.02;
      scene.add(new THREE.Mesh(new THREE.BoxGeometry(40, 0.002, w).translate(0, 0.002, i), new THREE.MeshBasicMaterial({ color: 0x77683e })));
      scene.add(new THREE.Mesh(new THREE.BoxGeometry(w, 0.002, 40).translate(i, 0.002, 0), new THREE.MeshBasicMaterial({ color: 0x77683e })));
    }
  }

  // ---------- his save, set by hand: a mentor, a rank, every art of the path learned and on its key ----------
  loadState();
  const st = getState();
  st.rank = rank;
  st.stats[PATHS[path].virtue] = { level, xp: 0 };
  const six = artsOf(path).map((a) => a.id); // (in their order: key n is the art of slot n, as v5 had them)
  const day = new Date().toISOString().slice(0, 10);
  st.training = {
    mentor,
    since: new Date().toISOString(),
    title: path, // (the outfit is his title's: here, the path's own)
    learned: Object.fromEntries(six.map((id) => [id, day])),
    keys: six,
    ...(path === 'wizard' && focus !== 'none' ? { focus } : {}),
  };

  // ---------- the man ----------
  const p = createPlayer(scene, { x: 0, z: 0 });
  p.groundAt = () => 0;
  p.bound = { x: 0, z: 0, r: 60 };
  p.trySpend = () => true;
  p.tire = () => {};
  p.setWeaponTier?.(tier);
  p.attackDamage = [1, 2, 3, 4, 5][tier] ?? 1;
  p.setEnabled(true);

  // his outfit (left out with &bare=1, or if the module is not there yet)
  let armor = null;
  if (q.get('bare') !== '1') {
    try {
      const mod = await import(/* @vite-ignore */ new URL('../../src/player/armor.js', import.meta.url).href);
      armor = mod.buildArmor(p.mesh);
      armor.set({ path, tier: armorTier(rank), crowned: rank === 'King' });
    } catch (e) {
      report.errors.push('no outfit: ' + (e.message || e));
    }
  }
  p.armor = armorShare();
  let shown = null;
  const hand = () => {
    const item = shown ?? focusInHand();
    armor?.setHand(item);
    p.implement = item;
  };
  hand();

  // ---------- posts to hit ----------
  const struck = [];
  const posts = [];
  function post(x, z) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.5, 8).translate(0, 0.75, 0), new THREE.MeshLambertMaterial({ color: 0x6b4a2a, flatShading: true }));
    m.castShadow = true;
    scene.add(m);
    const t = { x, z, r: 0.2, top: 1.5, alive: true, hostile: true, mesh: m, hit: (damage) => (struck.push(+damage.toFixed(2)), true) };
    m.position.set(x, 0, z);
    posts.push(t);
    return t;
  }
  const front = post(0, 2);
  const others = [post(-1.6, 3.2), post(1.7, 3.4), post(0.4, 6.5), post(-2.2, 9), post(2.4, 11)];
  const setFront = (d) => {
    front.z = d;
    front.mesh.position.z = d;
  };

  const fx = createArtFx(scene);
  let camYaw = Math.PI; // the camera behind him: he looks down +z
  const blocked = [];
  const arts = createArts({
    player: p,
    fx,
    targets: () => posts,
    colliders: () => [],
    groundAt: () => 0,
    camYaw: () => camYaw,
    hooks: {
      struck: () => {},
      used: () => {},
      blocked: (why, art, { key } = {}) => blocked.push(`${art?.id ?? `key ${key}`}: ${why}`), // (an empty key has no art)
      sound: () => {},
      shake: () => {},
      tip: (out) => armor?.tip?.(out) ?? null,
      show(item, seconds) {
        shown = item;
        showLeft = seconds;
        hand();
      },
    },
  });
  let showLeft = 0;

  const camera = new THREE.PerspectiveCamera(36, TW / TH, 0.1, 200);
  function step(seconds) {
    const n = Math.max(0, Math.round(seconds / DT));
    for (let i = 0; i < n; i++) {
      p.update(DT, camYaw, []);
      if (showLeft > 0 && (showLeft -= DT) <= 0) {
        shown = null;
        hand();
      }
      arts.update(DT);
      const m = p.mesh;
      if (![p.pos.x, p.pos.y, p.pos.z, m.roller.rotation.x, m.legs[0].shin.rotation.x, m.arms[0].upper.quaternion.w, m.arms[1].upper.quaternion.w].every(Number.isFinite)) report.nan = true;
    }
  }
  function begin(art, dist) {
    arts.reset();
    arts.readyAll();
    shown = null;
    showLeft = 0;
    // (what the last picture left in the air: let it burn out unseen)
    for (let i = 0; i < 240; i++) fx.update(DT, p);
    struck.length = 0;
    blocked.length = 0;
    setFront(dist);
    const hp = p.maxHp;
    p.respawn(0, 0);
    p.hp = hp;
    p.setEnabled(true);
    p.faceYaw(0);
    hand();
    step(0.4);
    if (art.slot === 'air') {
      p.launch(9.4);
      step(0.35);
      return arts.attack();
    }
    return art.slot === 'basic' ? arts.attack() : arts.use(st.training.keys.indexOf(art.id) + 1);
  }
  function shoot(ctx, col, row) {
    const b = (BEAR * Math.PI) / 180;
    const e = (ELEV * Math.PI) / 180;
    const at = new THREE.Vector3(p.pos.x, LOOKY + Math.max(0, p.pos.y) * 0.6, p.pos.z + 0.6);
    camera.position.set(at.x + Math.sin(b) * Math.cos(e) * DIST, at.y + Math.sin(e) * DIST, at.z + Math.cos(b) * Math.cos(e) * DIST);
    camera.lookAt(at);
    sun.position.set(at.x - 3.5, 9, at.z + 4.5);
    sun.target.position.copy(at);
    sun.target.updateMatrixWorld();
    scene.updateMatrixWorld(true);
    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, col * TW, row * TH);
  }

  const only = q.get('arts')?.split(',');
  const list = ARTS.filter((a) => a.path === path && (!only || only.includes(a.id)));
  const sheet = document.createElement('canvas');
  sheet.width = COLS * TW;
  sheet.height = list.length * TH;
  sheet.style.display = 'block';
  document.body.appendChild(sheet);
  const ctx = sheet.getContext('2d');
  ctx.font = '13px monospace';
  ctx.textBaseline = 'top';

  const CLOSE = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'tempest', 'shout', 'stormstep']);
  list.forEach((art, row) => {
    const dist = art.id === 'lunge' || art.id === 'flash' ? 3 : CLOSE.has(art.id) ? 1.7 : art.id === 'snare' || art.id === 'caltrops' ? 3 : art.id === 'falling' ? 1.2 : 5;
    const T = art.cast.time;
    const after = art.id === 'springald' ? 2.4 : art.id === 'starfall' ? 1.5 : art.id === 'falling' ? 0.5 : 0.35;
    const moments = Array.from({ length: COLS }, (_, i) => (i === COLS - 1 ? T + after : T * (0.1 + (0.86 * i) / Math.max(1, COLS - 2))));
    let ok = null;
    let total = 0;
    let hits = 0;
    let why = '';
    moments.forEach((t, col) => {
      ok = begin(art, dist);
      why = blocked.join('; ');
      step(t);
      shoot(ctx, col, row);
      const label = `${art.id} ${t.toFixed(2)}s${col === COLS - 1 ? ' (after)' : ''}`;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(col * TW, row * TH, ctx.measureText(label).width + 10, 18);
      ctx.fillStyle = '#fff';
      ctx.fillText(label, col * TW + 5, row * TH + 3);
      if (col === COLS - 1) {
        step(1.2);
        total = struck.reduce((n, d) => n + d, 0);
        hits = struck.length;
      }
    });
    step(2.5);
    report.arts.push({ id: art.id, slot: art.slot, cast: ok, why, hits, damage: +total.toFixed(1), mode: p.mode, y: +p.pos.y.toFixed(2) });
  });
  tag(`${path} · squire of ${masterWho(mentor)} · ${rank} · ${PATHS[path].virtue} ${level}${path === 'wizard' ? ' · ' + focus : ''} · weapon tier ${tier}${armor ? '' : ' · NO OUTFIT'}`);
  report.size = { w: sheet.width, h: sheet.height };
} catch (e) {
  report.errors.push(String(e.stack || e));
}
window.__bench = report;
