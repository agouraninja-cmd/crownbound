// The crowd's browser bench page (a dev tool, not the game). Owner: PEOPLE (the crowd builder).
// src/scene/martia/crowd.js on a flat street of the Strip's shape — plan.js's LANES when the plan has them, else the
// hand-made graph (scripts/bench/crowd.node.mjs crowdScene(), handed in by the driver scripts/bench/crowd.mjs as
// window.__crowdScene, in MAP numbers: { source, lanes, blocks, strip, lineX, stands }) — under the game's own
// sky, the terraces as plain grey boxes. The crowd walks a minute of its own time before the picture.
//   crowd.html?view=eye      at a man's eye in the Strip's middle, looking up it (noon); ALSO the timing
//                   above    from above and behind him (noon)
//                   close    six walkers near him, each from the side, mid-stride (noon)
//                   night    from above at 1 o'clock (the night's count)
//                   cpu      the fallback (mode 'cpu', at most 60), at a man's eye; ALSO its timing
//   &seed=7                  the crowd's seed
// Sets window.__bench = { view, source, stats, updateMs, timing?, calls, errors } once the picture is drawn.
// Timing (SwiftShader, so every figure is the CPU's: an upper bound on a GPU's; and the machine's CPUs are shared,
// so a few ms either way is noise): each setting a few frames at a time, each frame waited for by reading a pixel
// back, in turn for five rounds, the median kept — the view with and without the crowd; and the skinning's own
// cost: the crowd alone in a bare scene, camera turned away (no pixels), skinned against the same triangles
// unskinned, nine rounds of twenty frames.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { createCrowd, CROWD } from '../../src/scene/martia/crowd.js';

const q = new URLSearchParams(location.search);
const view = q.get('view') || 'eye';
const seed = Number(q.get('seed') ?? 7);
const W = 1600;
const H = 1000;
const DT = 1 / 30;
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message)));
const data = window.__crowdScene;
if (!data) errors.push('no __crowdScene: run the page from scripts/bench/crowd.mjs');

const hour = view === 'night' ? 1 : 13;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const sky = createSky(scene, () => {
  const d = new Date(2026, 5, 1);
  d.setHours(0, 0, hour * 3600, 0);
  return d;
});
const camera = new THREE.PerspectiveCamera(55, W / H, 0.05, 1500);

// the ground and the terraces (MAP numbers: the crowd walks the plan's own frame here)
{
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshLambertMaterial({ color: 0x8e8a80 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const stone = new THREE.MeshLambertMaterial({ color: 0xa49e92, flatShading: true });
  const boxes = [];
  for (const b of data?.blocks ?? []) {
    const g = new THREE.BoxGeometry(b.x1 - b.x0, b.h, b.z1 - b.z0);
    g.translate((b.x0 + b.x1) / 2, b.h / 2, (b.z0 + b.z1) / 2);
    boxes.push(g);
  }
  if (boxes.length) {
    // one mesh for them all (a bench, but merged as the city's are)
    const merged = new THREE.BufferGeometry();
    const pos = [];
    const nor = [];
    for (const g of boxes) {
      const ng = g.toNonIndexed();
      pos.push(...ng.attributes.position.array);
      nor.push(...ng.attributes.normal.array);
    }
    merged.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    merged.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    const m = new THREE.Mesh(merged, stone);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  // the lanes' bands, faintly on the ground, so a picture shows where the crowd may walk
  const bandMat = new THREE.MeshLambertMaterial({ color: 0x6f6a60, transparent: true, opacity: 0.35, depthWrite: false });
  const bandPos = [];
  for (const l of data?.lanes ?? []) {
    const dx = l.bx - l.ax, dz = l.bz - l.az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-3) continue;
    const nx = (-dz / len) * l.half, nz = (dx / len) * l.half;
    const y = 0.01;
    const a = [l.ax + nx, y, l.az + nz], b = [l.bx + nx, y, l.bz + nz], c = [l.bx - nx, y, l.bz - nz], d = [l.ax - nx, y, l.az - nz];
    bandPos.push(...a, ...b, ...c, ...a, ...c, ...d);
  }
  const bands = new THREE.BufferGeometry();
  bands.setAttribute('position', new THREE.Float32BufferAttribute(bandPos, 3));
  const bandMesh = new THREE.Mesh(bands, bandMat);
  bandMesh.material.side = THREE.DoubleSide;
  scene.add(bandMesh);
}

// him: where he stands (the Strip's middle), and a red stand-in for the pictures from outside his eyes
const strip = data?.strip ?? { x0: -11, x1: 11, z0: -152, z1: -48 };
const midX = (strip.x0 + strip.x1) / 2;
const midZ = (strip.z0 + strip.z1) / 2;
const him = { x: midX, z: midZ, speed: 0 };
const himMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.2, 4, 8), new THREE.MeshLambertMaterial({ color: 0xc0302a }));
himMesh.position.set(him.x, 0.88, him.z);
himMesh.castShadow = true;
scene.add(himMesh);

// the crowd, walked for a minute of its own time (him walking up the Strip's middle to his place, then standing)
const mode = view === 'cpu' ? 'cpu' : 'skin';
const crowd = createCrowd({ parent: scene, lanes: data?.lanes ?? [], seed, max: CROWD.MAX, mode });
const steps = [];
const startZ = midZ + 30;
for (let i = 0; i < 60 / DT; i++) {
  const t = i * DT;
  const z = Math.max(midZ, startZ - 1.6 * t); // he walks 30 up the Strip at 1.6, then stands
  const p = { x: midX, z, speed: z > midZ ? 1.6 : 0 };
  const t0 = performance.now();
  crowd.update(DT, p, hour, true);
  if (i > 60) steps.push(performance.now() - t0);
}
const updateMs = steps.reduce((a, b) => a + b, 0) / Math.max(1, steps.length);

// ---- the cameras ----
const look = (px, py, pz, tx, ty, tz) => {
  camera.position.set(px, py, pz);
  camera.lookAt(tx, ty, tz);
  camera.updateProjectionMatrix();
  sky.update(0.016, new THREE.Vector3(him.x, 0, him.z), camera);
};
const eye = () => {
  himMesh.visible = false;
  look(him.x, 1.62, him.z + 0.3, him.x, 1.35, him.z - 30); // north, up the Strip
};
const above = () => {
  himMesh.visible = true;
  look(him.x + 20, 30, him.z + 34, him.x, 0, him.z - 10);
};

// a frame's time: drawn, then one pixel read back (which waits for the drawing to be done: gl.finish() does not,
// in Chrome's GPU process)
const gl = renderer.getContext();
const pixel = new Uint8Array(4);
let eachFrame = null; // what a setting does before each of its frames (the skin: its bones sent again, as a game frame does)
function frameMs(n = 4) {
  const draw = () => {
    eachFrame?.();
    renderer.render(scene, camera);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  };
  draw();
  const t0 = performance.now();
  for (let i = 0; i < n; i++) draw();
  return (performance.now() - t0) / n;
}
// several settings timed in turn, a few rounds of each, and the median of each kept (SwiftShader shares the CPU)
function timeAll(settings, rounds = 5) {
  const got = Object.fromEntries(Object.keys(settings).map((k) => [k, []]));
  for (let r = 0; r < rounds; r++) {
    for (const [k, set] of Object.entries(settings)) {
      set();
      got[k].push(frameMs());
    }
  }
  return Object.fromEntries(Object.entries(got).map(([k, v]) => [k, v.sort((a, b) => a - b)[v.length >> 1]]));
}
const round = (v) => Math.round(v * 100) / 100;

let timing = null;
const tag = document.getElementById('tag');
const stats0 = crowd.stats();
if (view === 'eye' || view === 'cpu') {
  // the timing: with and without the crowd, at his eye and from above; the skinning alone (camera turned away)
  const vis = (on) => {
    if (crowd.object) crowd.object.visible = on;
  };
  const skinned = crowd.object?.children[0];
  const resend = () => {
    // what a game frame sends again: the skin's bone texture, or the fallback's posed positions
    if (skinned?.isSkinnedMesh) {
      if (skinned.skeleton.boneTexture) skinned.skeleton.boneTexture.needsUpdate = true;
    } else if (skinned) skinned.geometry.attributes.position.needsUpdate = true;
  };
  const only = (crowdOn) => {
    vis(crowdOn);
    eachFrame = crowdOn ? resend : null;
  };
  timing = timeAll({
    eyeNone: () => (eye(), only(false)),
    eyeCrowd: () => (eye(), only(true)),
    aboveNone: () => (above(), only(false)),
    aboveCrowd: () => (above(), only(true)),
  });
  only(true);
  if (skinned?.isSkinnedMesh) {
    // the skinning's own cost: the crowd alone in a bare scene (no light, no shadow, nothing else), drawn into a
    // small target with the camera turned away (so no pixel is drawn), against the same triangles unskinned
    // (each walker at his bones' origin) — many frames, in turn, the median kept: what is left is the vertex work
    const bare = new THREE.Scene();
    const target = new THREE.WebGLRenderTarget(64, 64);
    const plain = new THREE.Mesh(skinned.geometry, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    plain.frustumCulled = false;
    const home = crowd.object.parent;
    bare.add(crowd.object, plain);
    const awayCam = new THREE.PerspectiveCamera(55, 1, 0.05, 1500);
    awayCam.position.set(him.x, 1.6, him.z);
    awayCam.lookAt(him.x, 400, him.z - 1);
    const px = new Uint8Array(4);
    const bareMs = (n = 20) => {
      const draw = () => {
        eachFrame?.();
        renderer.setRenderTarget(target);
        renderer.render(bare, awayCam);
        renderer.readRenderTargetPixels(target, 0, 0, 1, 1, px);
        renderer.setRenderTarget(null);
      };
      draw();
      const t0 = performance.now();
      for (let i = 0; i < n; i++) draw();
      return (performance.now() - t0) / n;
    };
    const got = { bareNone: [], bareSkinned: [], barePlain: [] };
    for (let r = 0; r < 9; r++) {
      only(false);
      plain.visible = false;
      got.bareNone.push(bareMs());
      only(true);
      got.bareSkinned.push(bareMs());
      only(false);
      plain.visible = true;
      got.barePlain.push(bareMs());
    }
    const med = (v) => v.sort((a, b) => a - b)[v.length >> 1];
    for (const k of Object.keys(got)) timing[k] = med(got[k]);
    timing.skinCost = timing.bareSkinned - timing.barePlain;
    bare.remove(plain);
    plain.material.dispose();
    target.dispose();
    home.add(crowd.object);
    only(true);
  }
  timing.crowdAtEye = timing.eyeCrowd - timing.eyeNone;
  timing.crowdAbove = timing.aboveCrowd - timing.aboveNone;
  for (const k of Object.keys(timing)) timing[k] = round(timing[k]);
}

// ---- the picture ----
let calls = 0;
if (view === 'eye' || view === 'cpu') eye();
else if (view === 'above') above();
else if (view === 'night') {
  himMesh.visible = true;
  look(him.x + 14, 22, him.z + 26, him.x, 0, him.z - 12);
} else if (view === 'close') {
  // six walkers near him, as varied as there are, each from his left side, in a grid of six
  const ws = crowd.walkers().filter((w) => w.shown && Math.hypot(w.x - him.x, w.z - him.z) > 2.5);
  ws.sort((a, b) => Math.hypot(a.x - him.x, a.z - him.z) - Math.hypot(b.x - him.x, b.z - him.z));
  const chosen = [];
  for (const kind of ['woman', 'man', 'knight', 'artificer', 'child']) {
    const w = ws.find((o) => o.kind === kind && !chosen.includes(o));
    if (w) chosen.push(w);
  }
  for (const w of ws) if (chosen.length < 6 && !chosen.includes(w)) chosen.push(w);
  himMesh.visible = true;
  renderer.setScissorTest(true);
  const cols = 3;
  const vw = W / cols, vh = H / 2;
  camera.aspect = vw / vh;
  const labels = [];
  chosen.forEach((w, i) => {
    // from his left (the walker's +x), a little ahead, at chest height
    const lx = Math.cos(w.yaw), lz = -Math.sin(w.yaw);
    const fx = Math.sin(w.yaw), fz = Math.cos(w.yaw);
    look(w.x + lx * 2.6 + fx * 0.8, 1.05, w.z + lz * 2.6 + fz * 0.8, w.x, 0.8, w.z);
    const vx = (i % cols) * vw, vy = H - (Math.floor(i / cols) + 1) * vh;
    renderer.setViewport(vx, vy, vw, vh);
    renderer.setScissor(vx, vy, vw, vh);
    renderer.render(scene, camera);
    calls += renderer.info.render.calls;
    labels.push(`${w.kind}${w.carry ? ` (${w.carry})` : ''} on ${w.lane}`);
  });
  renderer.setScissorTest(false);
  tag.textContent = labels.map((l, i) => `${i + 1}: ${l}`).join('   ');
} else errors.push(`no view "${view}"`);
if (view !== 'close') {
  renderer.render(scene, camera);
  calls = renderer.info.render.calls;
}
const st = crowd.stats();
if (view !== 'close') tag.textContent = `${view}: ${data?.source ?? '?'} lanes, ${st.shown} shown of ${st.walkers} (${st.mode}), ${st.triangles} triangles; update ${round(updateMs)} ms${timing ? `; crowd +${timing.crowdAtEye} ms at the eye, +${timing.crowdAbove} ms above${timing.skinCost !== undefined ? `, skinning ${timing.skinCost} ms` : ''}` : ''}`;
const skinned = crowd.object?.children[0];
window.__bench = {
  view,
  source: data?.source ?? null,
  stats: st,
  statsBefore: stats0,
  boneTexture: !!skinned?.skeleton?.boneTexture,
  rigid: (renderer.info.programs ?? []).some((p) => String(p.cacheKey).includes('martia-crowd-rigid')),
  updateMs: round(updateMs),
  timing,
  calls,
  errors,
};
