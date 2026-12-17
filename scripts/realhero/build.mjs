// Builds the realistic hero (a test, behind ?hero=real) from MakeHuman's CC0
// data: the base mesh shaped as a young man, posed into the game's rest pose
// (arms hanging straight, legs plumb, the stick hand closed in a fist), shrunk
// to the game's scale, and its skin weights moved from MakeHuman's 163 bones
// onto the player's own joints (playerMesh.js), so playerAnim.js drives it
// unchanged. Eyes, brows, lashes and hair are MakeHuman proxies fitted to the
// body; the clothes (a woad tunic and its skirt, hose, boots, a belt and a
// hood) are shells grown off the body itself (clothes.mjs).
//
//   node scripts/realhero/build.mjs [MH_DIR] [outfit=<id>|all]
//
// MH_DIR holds mh/ (base.obj, targets, rigs — makehuman/data in the
// makehuman repository on GitHub) and sys/ (the system assets pack: skins,
// eyes, hair …), both CC0. Where sys/ is not there (a cloud session cannot
// reach the asset server), the eyes, brows, lashes and hair are taken as they
// are from the last build in scripts/realhero/source/ (they do not depend on the clothes).
// outfit= names one of clothes.mjs OUTFITS (default: every outfit, `all`).
// Writes scripts/realhero/source/hero.bin + hero.json (the default outfit, 'hood') and
// hero-<id>.bin + .json for each other, and src/player/realHeroRig.js (the
// joint measures, read synchronously by playerMesh.js at load).
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { readObj, applyTarget, readJson, centroid, fitProxy } from './mh.mjs';
import { dressBody, OUTFITS, DEFAULT_OUTFIT } from './clothes.mjs';
import { shadeOf } from './shade.mjs';

const ARGS = process.argv.slice(2);
const MH = (ARGS.find((a) => !a.includes('=')) || 'C:/Users/agour/mhdata').replace(/\\/g, '/');
const WANT = (ARGS.find((a) => a.startsWith('outfit=')) || 'outfit=all').slice(7);
const D = MH + '/mh/';
const S = MH + '/sys/';
const OUT = 'scripts/realhero/source/';
fs.mkdirSync(OUT, { recursive: true });
const fileOf = (id) => (id === DEFAULT_OUTFIT ? 'hero' : 'hero-' + id);

// the last build's proxies (eyes, brows, lashes, hair), for a machine without the system assets: read once,
// before anything is written over them
const PREV = (() => {
  try {
    const header = JSON.parse(fs.readFileSync(OUT + 'hero.json', 'utf8'));
    const buf = fs.readFileSync(OUT + 'hero.bin');
    const bin = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
    const out = { frame: header.frame || null };
    for (const p of header.parts) {
      const arr = (a, T) => Array.from(new T(bin, a.offset, a.length));
      out[p.name] = {
        name: p.name, material: p.material,
        position: arr(p.position, Float32Array), normal: arr(p.normal, Float32Array), uv: arr(p.uv, Float32Array),
        skinIndex: arr(p.skinIndex, Uint16Array), skinWeight: arr(p.skinWeight, Float32Array),
        index: arr(p.index, p.big ? Uint32Array : Uint16Array),
      };
    }
    return out;
  } catch {
    return null;
  }
})();

// ---------- 1. the body, shaped ----------
const base = readObj(D + '3dobjs/base.obj');
const pos = base.v.slice();
const T = (n) => D + 'targets/macrodetails/' + n + '.target';
// a young man (gender 1, age 25), a labourer's build: a little more muscle
// than the average, a little leaner
applyTarget(pos, T('caucasian-male-young'), 1);
applyTarget(pos, T('universal-male-young-averagemuscle-averageweight'), 0.5);
applyTarget(pos, T('universal-male-young-maxmuscle-averageweight'), 0.35);
applyTarget(pos, T('universal-male-young-averagemuscle-minweight'), 0.15);

const skel = readJson(D + 'rigs/default.mhskel');
const mhw = readJson(D + 'rigs/default_weights.mhw').weights;
const restJoint = {};
for (const [name, list] of Object.entries(skel.joints)) restJoint[name] = new THREE.Vector3(...centroid(pos, list));
const BONES = Object.keys(skel.bones);
const bone = {};
for (const name of BONES) {
  const b = skel.bones[name];
  bone[name] = { name, parent: b.parent, head: restJoint[b.head].clone(), tail: restJoint[b.tail].clone(), R: new THREE.Quaternion(), M: new THREE.Matrix4() };
}

// per vertex: [[boneName, w], ...]
const NV = pos.length / 3;
const vw = Array.from({ length: NV }, () => []);
for (const [b, list] of Object.entries(mhw)) for (const [i, w] of list) if (i < NV) vw[i].push([b, w]);

// ---------- 2. posed: forward kinematics on MakeHuman's own skeleton ----------
const order = [];
const seen = new Set();
const visit = (n) => { if (seen.has(n)) return; const p = bone[n].parent; if (p) visit(p); seen.add(n); order.push(n); };
BONES.forEach(visit);
function solve() {
  const t1 = new THREE.Matrix4(), r = new THREE.Matrix4(), t2 = new THREE.Matrix4();
  for (const n of order) {
    const b = bone[n];
    const local = new THREE.Matrix4().multiplyMatrices(t1.makeTranslation(b.head.x, b.head.y, b.head.z), r.makeRotationFromQuaternion(b.R)).multiply(t2.makeTranslation(-b.head.x, -b.head.y, -b.head.z));
    b.M = b.parent ? new THREE.Matrix4().multiplyMatrices(bone[b.parent].M, local) : local;
  }
}
const posedHead = (n) => bone[n].head.clone().applyMatrix4(bone[n].parent ? bone[bone[n].parent].M : new THREE.Matrix4());
const posedTail = (n) => bone[n].tail.clone().applyMatrix4(bone[n].M);
// the rotation in the rest frame that brings bone n's rest direction to `want` once posed
function aim(n, want, extra) {
  solve();
  const b = bone[n];
  const parentRot = new THREE.Quaternion();
  if (b.parent) bone[b.parent].M.decompose(new THREE.Vector3(), parentRot, new THREE.Vector3());
  const d = b.tail.clone().sub(b.head).normalize();
  const local = want.clone().normalize().applyQuaternion(parentRot.clone().invert());
  b.R.setFromUnitVectors(d, local);
  if (extra) b.R.multiply(extra);
  solve();
}
const DOWN = new THREE.Vector3(0, -1, 0);
const sides = [['R', 0], ['L', 1]]; // MakeHuman .R is the figure's -x: the rig's side 0; .L is +x, side 1 (the stick hand)

for (const [s, side] of sides) {
  // the arm hangs straight down from the shoulder, the elbow straight
  aim(`upperarm01.${s}`, DOWN);
  aim(`upperarm02.${s}`, DOWN); // (the arm's second bone too: left as MakeHuman holds it, the elbow stood off the rig's)
  aim(`lowerarm01.${s}`, DOWN);
  // the hand straight on down from the wrist
  aim(`wrist.${s}`, DOWN);
}
// turn each forearm about its own length so the palm faces the thigh, thumb forward:
// the turn is found by trying it (half in each of the forearm's two bones)
for (const [s] of sides) {
  const l1 = bone[`lowerarm01.${s}`], l2 = bone[`lowerarm02.${s}`];
  const align = l1.R.clone();
  const axisRest = l1.tail.clone().sub(l1.head).normalize();
  const err = (th) => {
    l1.R.copy(align).multiply(new THREE.Quaternion().setFromAxisAngle(axisRest, th / 2));
    l2.R.setFromAxisAngle(axisRest, th / 2);
    solve();
    const across = posedHead(`finger2-1.${s}`).sub(posedHead(`finger5-1.${s}`));
    across.y = 0; across.normalize();
    return -across.z; // best when the index stands straight ahead of the little finger
  };
  let best = 0, bestE = Infinity;
  for (let th = -Math.PI; th <= Math.PI; th += 0.02) { const e = err(th); if (e < bestE) { bestE = e; best = th; } }
  err(best);
  console.log('forearm twist', s, (best * 180 / Math.PI).toFixed(0), 'deg');
}
// the legs plumb from the hips. EVERY bone of the leg: the thigh is two (upperleg01, a short twist bone, and
// upperleg02, the thigh proper) and the shin two. The first builds aimed only the first of each, which left the
// thigh splayed as MakeHuman holds it — the knee 8 cm outside the hip and 7 cm behind it — while the rig bends
// the knee about a point plumb under the hip: every stride swung the shin about the wrong place.
const legs = (all) => {
  for (const [s] of sides) {
    aim(`upperleg01.${s}`, DOWN);
    if (all) aim(`upperleg02.${s}`, DOWN);
    aim(`lowerleg01.${s}`, DOWN);
    if (all) aim(`lowerleg02.${s}`, DOWN);
  }
  solve();
};
// The first builds' frame (their soles, their scale), kept for the parts taken from such a build (the eyes, brows,
// lashes and hair, where the system assets are not on this machine): the legs as they posed them, the body's
// lowest point, then the legs made plumb.
legs(false);
const legacyMinY = (() => {
  let lo = Infinity;
  const used = new Set(); base.faces.forEach((f) => f.group === 'body' && f.v.forEach((i) => used.add(i)));
  const q = new THREE.Vector3(), a = new THREE.Vector3();
  for (const i of used) {
    let sum = 0; a.set(0, 0, 0);
    for (const [b, w] of vw[i]) { a.addScaledVector(q.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).applyMatrix4(bone[b].M), w); sum += w; }
    if (sum) lo = Math.min(lo, a.y / sum);
  }
  return lo;
})();
legs(true);

// fingers: the stick hand (side 1) closed round a handle; the off hand easy
function curlHand(s, amount, thumb) {
  solve();
  const wrist = posedHead(`wrist.${s}`);
  const idx = posedHead(`finger2-1.${s}`), pinky = posedHead(`finger5-1.${s}`);
  const across = idx.clone().sub(pinky).normalize();
  const mid = posedHead(`finger3-1.${s}`);
  const along = mid.clone().sub(wrist).normalize();
  // the palm faces the body's midline: toward -x for the left (+x) hand
  const palmSide = new THREE.Vector3(Math.sign(-wrist.x), 0, 0);
  for (let f = 2; f <= 5; f++) {
    for (let k = 1; k <= 3; k++) {
      const n = `finger${f}-${k}.${s}`;
      const b = bone[n];
      const parentRot = new THREE.Quaternion();
      bone[b.parent].M.decompose(new THREE.Vector3(), parentRot, new THREE.Vector3());
      // axis in posed space: across the palm; signed so the tip comes toward the palm side
      const ax = across.clone();
      const test = along.clone().applyAxisAngle(ax, 0.3);
      if (test.dot(palmSide) < along.dot(palmSide)) ax.negate();
      const a = amount[k - 1];
      b.R.multiply(new THREE.Quaternion().setFromAxisAngle(ax.applyQuaternion(parentRot.clone().invert()), a));
      solve();
    }
  }
  if (thumb) {
    // the thumb comes across the front of the fingers
    for (let k = 1; k <= 3; k++) {
      const n = `finger1-${k}.${s}`;
      const b = bone[n];
      const parentRot = new THREE.Quaternion();
      bone[b.parent].M.decompose(new THREE.Vector3(), parentRot, new THREE.Vector3());
      const dir = posedTail(n).sub(posedHead(n)).normalize();
      // bend the thumb toward the palm side, about an axis square to it and the palm's normal
      const ax = new THREE.Vector3().crossVectors(dir, palmSide).normalize();
      const test = dir.clone().applyAxisAngle(ax, 0.3);
      if (test.dot(palmSide) < dir.dot(palmSide)) ax.negate();
      b.R.multiply(new THREE.Quaternion().setFromAxisAngle(ax.applyQuaternion(parentRot.clone().invert()), thumb[k - 1]));
      solve();
    }
  }
}
curlHand('L', [1.45, 1.55, 0.9], [0.35, 0.55, 0.6]); // the stick hand: a fist
curlHand('R', [0.45, 0.55, 0.35], [0.1, 0.2, 0.2]); // the off hand: loosely curled
solve();

// pose every vertex of the base mesh (linear blend)
const posed = new Float64Array(pos.length);
const tmp = new THREE.Vector3();
for (let i = 0; i < NV; i++) {
  const ws = vw[i];
  const p = new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  if (!ws.length) { posed.set([p.x, p.y, p.z], i * 3); continue; }
  let sum = 0; const acc = new THREE.Vector3();
  for (const [b, w] of ws) { acc.addScaledVector(tmp.copy(p).applyMatrix4(bone[b].M), w); sum += w; }
  acc.divideScalar(sum);
  posed[i * 3] = acc.x; posed[i * 3 + 1] = acc.y; posed[i * 3 + 2] = acc.z;
}
const J = {}; // posed joints
for (const n of BONES) J[n] = { head: posedHead(n), tail: posedTail(n) };

// ---------- 3. to the game's frame and scale ----------
const bodyFaces = base.faces.filter((f) => f.group === 'body');
const bodyVerts = new Set(); bodyFaces.forEach((f) => f.v.forEach((i) => bodyVerts.add(i)));
let minY = Infinity, maxY = -Infinity;
for (const i of bodyVerts) { minY = Math.min(minY, posed[i * 3 + 1]); maxY = Math.max(maxY, posed[i * 3 + 1]); }
const HEIGHT = 1.58; // the crown of his head, bare, on the game's scale (the old figure stood 1.53 with its hair)
const K = HEIGHT / (maxY - minY);
// this build's frame, written into hero.json: a part taken from an earlier build is carried from its frame to this
// one (FRAME.k the scale, FRAME.h the hips' height above the soles before scaling)
const hipMid = J['upperleg01.L'].head.clone().add(J['upperleg01.R'].head).multiplyScalar(0.5);
const shoulderMid = J['upperarm01.L'].head.clone().add(J['upperarm01.R'].head).multiplyScalar(0.5);
// the rig stands the hips, the chest and the shoulders on one upright line (z 0): split the difference,
// leaning him a touch so hip and shoulder joints share it
const lean = Math.atan2(shoulderMid.z - hipMid.z, shoulderMid.y - hipMid.y);
const toGame = (v) => {
  // about the hips: lean upright, then scale, the soles to y 0, the hips over the origin
  const y = v.y - hipMid.y, z = v.z - hipMid.z;
  const c = Math.cos(lean), s = Math.sin(lean);
  const ry = y * c + z * s, rz = -y * s + z * c;
  return new THREE.Vector3((v.x - hipMid.x) * K, (ry + hipMid.y - minY) * K, rz * K);
};
const FRAME = { k: K, h: hipMid.y - minY };
const LEGACY_FRAME = { k: HEIGHT / (maxY - legacyMinY), h: hipMid.y - legacyMinY };
// a point of another build's game frame, in this one's: out = k (q + (0, h, 0)), q the same in both
const reframe = (P, from) => {
  const out = P.slice();
  for (let i = 0; i < P.length; i += 3) {
    out[i] = (P[i] / from.k) * K;
    out[i + 1] = (P[i + 1] / from.k - from.h + FRAME.h) * K;
    out[i + 2] = (P[i + 2] / from.k) * K;
  }
  return out;
};
console.log('soles', ((legacyMinY - minY) * K).toFixed(4), 'lower than the first builds\' (legs now plumb)');
// the lean is applied to the whole body: fine for a few degrees, and told
console.log('lean upright', (lean * 180 / Math.PI).toFixed(1), 'deg; scale', K.toFixed(4));

const G = new Float64Array(pos.length);
for (let i = 0; i < NV; i++) { const g = toGame(new THREE.Vector3(posed[i * 3], posed[i * 3 + 1], posed[i * 3 + 2])); G[i * 3] = g.x; G[i * 3 + 1] = g.y; G[i * 3 + 2] = g.z; }
const GJ = {};
for (const n of BONES) GJ[n] = { head: toGame(J[n].head), tail: toGame(J[n].tail) };

// ---------- 4. the rig's measures ----------
const avg = (a, b) => a.clone().add(b).multiplyScalar(0.5);
const hipJ = avg(GJ['upperleg01.L'].head, GJ['upperleg01.R'].head);
const kneeL = GJ['lowerleg01.L'].head, ankleL = GJ['foot.L'].head;
const thigh = GJ['upperleg01.L'].head.distanceTo(kneeL);
const shin = kneeL.distanceTo(ankleL);
const ankle = ankleL.y;
const ballZ = GJ['toe3-1.L'].head.z - ankleL.z;
const spineY = GJ['spine04'].head.y;
const shL = GJ['upperarm01.L'].head;
const elbowL = GJ['lowerarm01.L'].head, wristL = GJ['wrist.L'].head;
const fistL = avg(GJ['finger3-1.L'].head, GJ['wrist.L'].head); // the grip: the middle of the closed hand
const neckY = GJ['neck01'].head.y;
const rig = {
  waist: +(ankle + thigh + shin + 0.05).toFixed(4),
  pelvis: -0.05,
  hipX: +((GJ['upperleg01.L'].head.x - GJ['upperleg01.R'].head.x) / 2).toFixed(4),
  thigh: +thigh.toFixed(4),
  shin: +shin.toFixed(4),
  ankle: +ankle.toFixed(4),
  ball: +ballZ.toFixed(4),
  spine: +(spineY - (ankle + thigh + shin)).toFixed(4),
  shoulderX: +((shL.x - GJ['upperarm01.R'].head.x) / 2).toFixed(4),
  shoulderY: +(shL.y - spineY).toFixed(4),
  upperArm: +shL.distanceTo(elbowL).toFixed(4),
  forearm: +elbowL.distanceTo(fistL).toFixed(4),
  neck: +(neckY - spineY).toFixed(4),
};
console.log('rig', rig);
console.log('hip line', hipJ.y.toFixed(3), 'vs legs', (ankle + thigh + shin).toFixed(3), 'shoulder z', shL.z.toFixed(3), 'hip z', hipJ.z.toFixed(3));

// Where each rig joint stands at rest (figure frame), for the bind: the
// runtime builds the rig from `rig` and checks these match.
const H = ankle + thigh + shin; // the hip joints' height with the legs straight
const at = {
  hips: [0, H, 0],
  chest: [0, H + rig.spine, 0],
  head: [0, H + rig.neck + rig.spine, 0],
};

// ---------- 5. MakeHuman's bones onto the rig's joints ----------
// each MH bone → [[joint, share], ...]; the joints are named as the runtime names them
const SIDE = { R: 0, L: 1 };
function mapBone(n) {
  const m = n.match(/\.(L|R)$/);
  const sd = m ? SIDE[m[1]] : null;
  const b = n.replace(/\.(L|R)$/, '');
  if (b === 'root' || b === 'pelvis') return [['hips', 1]];
  if (b === 'spine05') return [['hips', 0.65], ['chest', 0.35]];
  if (b === 'spine04') return [['hips', 0.2], ['chest', 0.8]];
  if (/^spine0[123]$/.test(b) || b === 'breast') return [['chest', 1]];
  if (b === 'clavicle') return [['chest', 1]];
  if (b === 'shoulder01') return [['chest', 0.55], [`upper${sd}`, 0.45]];
  if (/^upperarm0[12]$/.test(b)) return [[`upper${sd}`, 1]];
  if (b === 'lowerarm01') return [[`fore${sd}`, 1]];
  if (b === 'lowerarm02') return sd === 1 ? [[`fore${sd}`, 0.85], ['grip', 0.15]] : [[`fore${sd}`, 1]];
  if (/^(wrist|metacarpal|finger)/.test(b)) return sd === 1 ? [['grip', 1]] : [[`fore${sd}`, 1]];
  if (b === 'upperleg01' || b === 'upperleg02') return [[`thigh${sd}`, 1]];
  if (/^lowerleg0[12]$/.test(b)) return [[`shin${sd}`, 1]];
  if (b === 'foot' || /^toe/.test(b)) return [[`foot${sd}`, 1]];
  if (b === 'neck01') return [['chest', 0.35], ['head', 0.65]];
  return [['head', 1]]; // neck02/03, head, jaw, the face's own bones, eyes, tongue
}
const JOINTS = ['hips', 'chest', 'head', 'thigh0', 'shin0', 'foot0', 'thigh1', 'shin1', 'foot1', 'upper0', 'fore0', 'upper1', 'fore1', 'grip'];
const jointIndex = Object.fromEntries(JOINTS.map((j, i) => [j, i]));
function jointWeights(list) {
  const acc = new Map();
  for (const [b, w] of list) for (const [j, s] of mapBone(b)) acc.set(j, (acc.get(j) || 0) + w * s);
  const top = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const sum = top.reduce((t, [, w]) => t + w, 0) || 1;
  return top.map(([j, w]) => [jointIndex[j], w / sum]);
}
const VJ = vw.map((ws) => (ws.length ? jointWeights(ws) : [[jointIndex.hips, 1]]));

// ---------- 6. the parts (once an outfit) ----------
let parts = [];
// smooth normals over the base's own vertex indices (seams don't show)
function normalsOf(P, faces, n) {
  const N = new Float64Array(n * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  for (const f of faces) {
    for (let k = 1; k + 1 < f.v.length; k++) {
      const [i0, i1, i2] = [f.v[0], f.v[k], f.v[k + 1]];
      a.set(P[i0 * 3], P[i0 * 3 + 1], P[i0 * 3 + 2]); b.set(P[i1 * 3], P[i1 * 3 + 1], P[i1 * 3 + 2]); c.set(P[i2 * 3], P[i2 * 3 + 1], P[i2 * 3 + 2]);
      e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);
      for (const i of [i0, i1, i2]) { N[i * 3] += e1.x; N[i * 3 + 1] += e1.y; N[i * 3 + 2] += e1.z; }
    }
  }
  for (let i = 0; i < n; i++) { const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1; N[i * 3] /= l; N[i * 3 + 1] /= l; N[i * 3 + 2] /= l; }
  return N;
}
// a part from faces over a vertex array; (v, vt) pairs split into the part's own vertices
function makePart(name, material, P, UV, faces, weightsOf, N) {
  N = N || normalsOf(P, faces, P.length / 3);
  const key = new Map();
  const position = [], normal = [], uv = [], skinIndex = [], skinWeight = [], index = [];
  const vert = (vi, ti) => {
    const k = vi * 100000 + (ti < 0 ? 99999 : ti);
    let o = key.get(k);
    if (o !== undefined) return o;
    o = position.length / 3;
    key.set(k, o);
    position.push(P[vi * 3], P[vi * 3 + 1], P[vi * 3 + 2]);
    normal.push(N[vi * 3], N[vi * 3 + 1], N[vi * 3 + 2]);
    uv.push(ti < 0 ? 0 : UV[ti * 2], ti < 0 ? 0 : UV[ti * 2 + 1]);
    const ws = weightsOf(vi);
    for (let q = 0; q < 4; q++) { skinIndex.push(ws[q] ? ws[q][0] : 0); skinWeight.push(ws[q] ? ws[q][1] : 0); }
    return o;
  };
  for (const f of faces) {
    const ids = f.v.map((vi, k) => vert(vi, f.t[k]));
    for (let k = 1; k + 1 < ids.length; k++) index.push(ids[0], ids[k], ids[k + 1]);
  }
  parts.push({ name, material, position, normal, uv, skinIndex, skinWeight, index });
  return parts[parts.length - 1];
}

const bodyN = normalsOf(G, bodyFaces, NV);
const ids = WANT === 'all' ? Object.keys(OUTFITS) : WANT.split(',');
for (const id of ids) if (!OUTFITS[id]) throw new Error('no outfit ' + id + ' (clothes.mjs OUTFITS: ' + Object.keys(OUTFITS).join(', ') + ')');
for (const id of ids) buildOutfit(id);

function buildOutfit(id) {
parts = [];
const outfit = OUTFITS[id];
console.log('— outfit', id, '(' + outfit.name + ')');
// the clothes first: they decide which of the body's faces are hidden under them
const dress = dressBody({ G, faces: bodyFaces, NV, VJ, jointIndex, GJ, rig, H, normalsOf, makePart, UV: base.vt, outfit });
const bodyShown = bodyFaces.filter((f, k) => !dress.hidden.has(k));
makePart('body', 'skin', G, base.vt, bodyShown, (vi) => VJ[vi], bodyN);

// proxies fitted to the body (fitted on the REST shape, then posed with the body's weights)
function proxyPart(name, material, file, { push = 0 } = {}) {
  if (!fs.existsSync(file)) {
    // no system assets on this machine: the last build's part, as it was (it rides the same body and joints)
    const was = name === 'hairUnder' ? 'hair' : name;
    if (!PREV?.[was]) throw new Error(`${file} is missing and there is no earlier build of the ${was} to reuse`);
    const from = PREV.frame || LEGACY_FRAME; // a build before frames were written: the legs splayed
    parts.push({ ...PREV[was], name, material, position: reframe(PREV[was].position, from) });
    return parts[parts.length - 1];
  }
  const fit = fitProxy(file, pos); // on the rest-shaped (unposed) mesh
  const n = fit.pos.length / 3;
  // each proxy vertex posed as its reference vertices are: the posed offset of each ref, blended
  const P = new Float64Array(n * 3);
  const W = [];
  for (let k = 0; k < n; k++) {
    const refs = fit.refs[k];
    // pose: carry the rest-space point by the blend of the ref vertices' bone transforms
    const p = new THREE.Vector3(fit.pos[k * 3], fit.pos[k * 3 + 1], fit.pos[k * 3 + 2]);
    const acc = new THREE.Vector3(); let tot = 0;
    const mhAcc = new Map();
    for (const [i, w] of refs) for (const [b, bw] of vw[i]) mhAcc.set(b, (mhAcc.get(b) || 0) + w * bw);
    for (const [b, w] of mhAcc) { acc.addScaledVector(tmp.copy(p).applyMatrix4(bone[b].M), w); tot += w; }
    if (tot > 0) acc.divideScalar(tot); else acc.copy(p);
    const g = toGame(acc);
    P[k * 3] = g.x; P[k * 3 + 1] = g.y; P[k * 3 + 2] = g.z;
    W.push(jointWeights([...mhAcc.entries()]));
  }
  const faces = fit.obj.faces;
  const N = normalsOf(P, faces, n);
  if (push) for (let k = 0; k < n; k++) { P[k * 3] += N[k * 3] * push; P[k * 3 + 1] += N[k * 3 + 1] * push; P[k * 3 + 2] += N[k * 3 + 2] * push; }
  return makePart(name, material, P, fit.obj.vt, faces, (vi) => W[vi], N);
}
proxyPart('eyes', 'eye', S + 'eyes/high-poly/high-poly.mhclo');
proxyPart('brows', 'brow', S + 'eyebrows/eyebrow001/eyebrow001.mhclo', { push: 0.0006 });
proxyPart('lashes', 'lash', S + 'eyelashes/eyelashes01/eyelashes01.mhclo');
if (!dress.noHair) proxyPart('hair', 'hair', S + 'hair/short02/short02.mhclo', { push: 0.001 });
else proxyPart('hairUnder', 'hair', S + 'hair/short02/short02.mhclo', { push: 0.001 }); // read for the scalp below, not kept

// ---------- 6b. the skin's own shading, in its vertices (multiplied over its texture) ----------
// Clean skin. The creases a touch darker only below the head — between the fingers, at the knuckles — never on
// the face, where a crease's shadow in the eye sockets and about the nose read as dirt. The scalp is taken toward
// the hair's colour only where the hair truly covers it (the distance to the hair's own SURFACE, its cards'
// triangles, not to their few corners), so the forehead under the fringe is skin, not a brown smudge.
{
  const body = parts.find((p) => p.name === 'body');
  const hair = parts.find((p) => p.name === 'hair' || p.name === 'hairUnder');
  const ao = shadeOf(body, { hem: 0, mottle: 0, crease: 0.45, seed: 21 });
  const HP = hair.position, HI = hair.index;
  // the hair's triangles in a coarse grid by their bounding boxes
  const cell = 0.02, grid = new Map();
  const keyOf = (x, y, z) => Math.floor(x / cell) + ',' + Math.floor(y / cell) + ',' + Math.floor(z / cell);
  for (let t = 0; t < HI.length; t += 3) {
    const a = HI[t] * 3, b = HI[t + 1] * 3, c = HI[t + 2] * 3;
    const lo = [0, 1, 2].map((q) => Math.floor(Math.min(HP[a + q], HP[b + q], HP[c + q]) / cell));
    const hi = [0, 1, 2].map((q) => Math.floor(Math.max(HP[a + q], HP[b + q], HP[c + q]) / cell));
    for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) {
      const k = x + ',' + y + ',' + z;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(t);
    }
  }
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), Q = new THREE.Vector3(), O = new THREE.Vector3();
  const tri = new THREE.Triangle();
  const nearHair = (x, y, z) => {
    let best = Infinity;
    Q.set(x, y, z);
    const seen = new Set();
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) {
      const list = grid.get((cx + dx) + ',' + (cy + dy) + ',' + (cz + dz));
      if (list) for (const t of list) {
        if (seen.has(t)) continue;
        seen.add(t);
        A.fromArray(HP, HI[t] * 3); B.fromArray(HP, HI[t + 1] * 3); C.fromArray(HP, HI[t + 2] * 3);
        tri.set(A, B, C).closestPointToPoint(Q, O);
        best = Math.min(best, O.distanceTo(Q));
      }
    }
    return best;
  };
  const tint = [0.55, 0.47, 0.42]; // the skin's texture times this: the scalp under the hair, a shade toward its brown
  const headY = rig.waist + rig.spine + rig.neck;
  const BP = body.position;
  body.color = [];
  for (let k = 0; k < BP.length / 3; k++) {
    const y = BP[k * 3 + 1];
    const d = y > headY ? nearHair(BP[k * 3], y, BP[k * 3 + 2]) : Infinity;
    // only where the hair lies over it (and no hair at all under a coif: its fringe would only darken the brow)
    // and never on the forehead: the fringe lies close over it, and a tint there showed as a brown band below it
    const front = body.normal[k * 3 + 2];
    const brow = front > 0.15 ? 0 : front > -0.1 ? (0.15 - front) / 0.25 : 1;
    const h = hair.name === 'hairUnder' ? 0 : brow * (d < 0.004 ? 1 : d < 0.007 ? 1 - (d - 0.004) / 0.003 : 0);
    const onHead = y > headY - 0.06 ? 1 : 0;
    const a = onHead ? 1 : 0.9 + 0.1 * Math.min(1, ao[k]); // no creases on the face and neck
    body.color.push(a * (1 + (tint[0] - 1) * h), a * (1 + (tint[1] - 1) * h), a * (1 + (tint[2] - 1) * h));
  }
  const under = parts.findIndex((p) => p.name === 'hairUnder');
  if (under >= 0) parts.splice(under, 1); // a coif hides the hair: it was read for the scalp only
}

// ---------- 7. the clothes folded into two meshes (two draw calls): the wool and linen in one, and the leather
// (and the buckle's iron, the knife's hilt) in the other — leather has no weave and takes the light more smoothly.
// Each garment's colour in its vertices ----------
const LEATHER = /^(belt|buckle|strap|pouch|pouch-loop|pouch-string|pouch-string-end|sheath|hilt|boots|cuff\d|shoe\d|sole\d|strap\d|toggle\d)$/;
for (const [name, material, pick] of [['clothes', 'cloth', (p) => !LEATHER.test(p.name)], ['leather', 'leather', (p) => LEATHER.test(p.name)]]) {
  const these = parts.filter((p) => p.material === 'cloth' && pick(p));
  if (!these.length) continue;
  const merged = { name, material, position: [], normal: [], uv: [], skinIndex: [], skinWeight: [], index: [], color: [], from: [], double: [] };
  for (const p of these) {
    const base = merged.position.length / 3;
    const c = new THREE.Color(p.color); // to the linear working colour space, as three reads vertex colours
    const shade = shadeOf(p, { ...(p.shading || {}), seeds: p.hemSeeds });
    merged.position.push(...p.position); merged.normal.push(...p.normal); merged.uv.push(...p.uv);
    merged.skinIndex.push(...p.skinIndex); merged.skinWeight.push(...p.skinWeight);
    for (const i of p.index) merged.index.push(base + i);
    const P = p.position;
    for (let k = 0; k < P.length / 3; k++) {
      // a part may vary along it (straw's plait, a binding's turns, a sole against its upper): toneAt, by place
      const t = p.toneAt ? p.toneAt(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]) : 1;
      const tc = Array.isArray(t) ? t : [t, t, t];
      merged.color.push(c.r * shade[k] * tc[0], c.g * shade[k] * tc[1], c.b * shade[k] * tc[2]);
      merged.from.push(p.name);
      merged.double.push(!!p.double);
    }
  }
  for (const p of these) parts.splice(parts.indexOf(p), 1);
  parts.unshift(merged);
}

// ---------- 7b. ambient occlusion, baked into the colours: how much of the sky each point of the clothes sees, by
// rays cast out over its hemisphere against everything he wears and his skin — so a fold's hollow, the cloth under
// the belt and under the capelet's edge, the inside of a sleeve, a boot's top under its cuff all lie in a soft
// shadow of their own (no pass, no light: in the vertices, as the folds' shade is). Only what keeps its place
// against the point darkens it: his arms and legs move, so an arm never shadows his side, nor one leg the other
// (but for what touches, within a couple of centimetres). The skin takes it too where clothes meet it (the neck,
// the wrists) — never the face ----------
if (!process.env.NO_AO) {
  const t0 = Date.now();
  const occluders = parts.filter((p) => ['clothes', 'leather', 'body'].includes(p.name));
  // a vertex's limb: 0 the trunk and head, 1 and 2 the legs, 3 and 4 the arms (by its skin weights)
  const GROUP = [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4];
  const groupOf = (p, k) => {
    const acc = [0, 0, 0, 0, 0];
    for (let q = 0; q < 4; q++) acc[GROUP[p.skinIndex[k * 4 + q]]] += p.skinWeight[k * 4 + q];
    return acc.indexOf(Math.max(...acc));
  };
  // every occluding triangle, flat: its corners, its limb, whether it is cloth
  const T = [];
  for (const p of occluders) {
    const P = p.position;
    for (let t = 0; t < p.index.length; t += 3) {
      const a = p.index[t], b = p.index[t + 1], c = p.index[t + 2];
      const g = [groupOf(p, a), groupOf(p, b), groupOf(p, c)];
      T.push({ v: [a, b, c].map((i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]), g: g[0] === g[1] || g[0] === g[2] ? g[0] : g[1], cloth: p.name !== 'body' });
    }
  }
  const CELL = 0.02;
  let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const t of T) for (const v of t.v) for (let q = 0; q < 3; q++) { lo[q] = Math.min(lo[q], v[q]); hi[q] = Math.max(hi[q], v[q]); }
  lo = lo.map((v) => v - CELL); hi = hi.map((v) => v + CELL);
  const dim = [0, 1, 2].map((q) => Math.ceil((hi[q] - lo[q]) / CELL));
  const cells = new Map();
  T.forEach((t, ti) => {
    const a = [0, 1, 2].map((q) => Math.floor((Math.min(t.v[0][q], t.v[1][q], t.v[2][q]) - lo[q]) / CELL));
    const b = [0, 1, 2].map((q) => Math.floor((Math.max(t.v[0][q], t.v[1][q], t.v[2][q]) - lo[q]) / CELL));
    for (let x = a[0]; x <= b[0]; x++) for (let y = a[1]; y <= b[1]; y++) for (let z = a[2]; z <= b[2]; z++) {
      const k = (x * dim[1] + y) * dim[2] + z;
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(ti);
    }
  });
  // a ray against one triangle (Möller–Trumbore): the distance, or Infinity
  const hit = (o, d, t) => {
    const [A, B, C] = t.v;
    const e1x = B[0] - A[0], e1y = B[1] - A[1], e1z = B[2] - A[2], e2x = C[0] - A[0], e2y = C[1] - A[1], e2z = C[2] - A[2];
    const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz;
    if (Math.abs(det) < 1e-12) return Infinity;
    const inv = 1 / det;
    const sx = o[0] - A[0], sy = o[1] - A[1], sz = o[2] - A[2];
    const u = (sx * px + sy * py + sz * pz) * inv;
    if (u < 0 || u > 1) return Infinity;
    const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
    const v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv;
    if (v < 0 || u + v > 1) return Infinity;
    const dist = (e2x * qx + e2y * qy + e2z * qz) * inv;
    return dist > 1e-5 ? dist : Infinity;
  };
  const stamp = new Int32Array(T.length);
  let ray = 0;
  const REACH = 0.085;
  // the nearest hit that may shadow this point, walking the grid cell by cell along the ray (Amanatides & Woo)
  const cast = (o, d, g, clothOnly) => {
    ray++;
    let c = [0, 1, 2].map((q) => Math.floor((o[q] - lo[q]) / CELL));
    const step = d.map((v) => (v > 0 ? 1 : -1));
    const tMax = [0, 1, 2].map((q) => (Math.abs(d[q]) < 1e-12 ? Infinity : ((lo[q] + (c[q] + (d[q] > 0 ? 1 : 0)) * CELL - o[q]) / d[q])));
    const tDelta = d.map((v) => (Math.abs(v) < 1e-12 ? Infinity : CELL / Math.abs(v)));
    let best = Infinity, tCell = 0;
    while (tCell < Math.min(best, REACH)) {
      if (c.some((v, q) => v < 0 || v >= dim[q])) break;
      const list = cells.get((c[0] * dim[1] + c[1]) * dim[2] + c[2]);
      if (list) for (const ti of list) {
        if (stamp[ti] === ray) continue;
        stamp[ti] = ray;
        const t = T[ti];
        if (clothOnly && !t.cloth) continue;
        const dist = hit(o, d, t);
        if (dist >= best) continue;
        if (t.g !== g && !((t.g === 0 || g === 0) && dist < 0.022)) continue; // a moving limb's shadow is not kept
        best = dist;
      }
      const q = tMax[0] < tMax[1] ? (tMax[0] < tMax[2] ? 0 : 2) : (tMax[1] < tMax[2] ? 1 : 2);
      tCell = tMax[q];
      tMax[q] += tDelta[q];
      c[q] += step[q];
    }
    return best;
  };
  // the rays: a fixed spread over the hemisphere (cosine-weighted), turned a little at every point
  const RAYS = 36;
  const dirs = [];
  for (let k = 0; k < RAYS; k++) {
    const r = Math.sqrt((k + 0.5) / RAYS), ph = k * 2.399963;
    dirs.push([r * Math.cos(ph), r * Math.sin(ph), Math.sqrt(1 - r * r)]);
  }
  const occlusion = (o, n, g, clothOnly, spin) => {
    // a frame about the normal
    const up = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    let tx = [up[1] * n[2] - up[2] * n[1], up[2] * n[0] - up[0] * n[2], up[0] * n[1] - up[1] * n[0]];
    const tl = Math.hypot(...tx); tx = tx.map((v) => v / tl);
    const ty = [n[1] * tx[2] - n[2] * tx[1], n[2] * tx[0] - n[0] * tx[2], n[0] * tx[1] - n[1] * tx[0]];
    const cs = Math.cos(spin), sn = Math.sin(spin);
    const from = [o[0] + n[0] * 0.0015, o[1] + n[1] * 0.0015, o[2] + n[2] * 0.0015];
    let occ = 0;
    for (const [a, b, z] of dirs) {
      const x = a * cs - b * sn, y = a * sn + b * cs;
      const d = [tx[0] * x + ty[0] * y + n[0] * z, tx[1] * x + ty[1] * y + n[1] * z, tx[2] * x + ty[2] * y + n[2] * z];
      const dist = cast(from, d, g, clothOnly);
      if (dist < REACH) occ += Math.pow(1 - dist / REACH, 1.3);
    }
    return occ / RAYS;
  };
  const neckY = rig.waist + rig.spine + rig.neck;
  let n = 0;
  for (const p of parts) {
    const isSkin = p.name === 'body';
    if (!isSkin && !['clothes', 'leather'].includes(p.name)) continue;
    const P = p.position, NN = p.normal;
    for (let k = 0; k < P.length / 3; k++) {
      const o = [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]];
      if (isSkin && o[1] > neckY + 0.015) continue; // never the face
      const nrm = [NN[k * 3], NN[k * 3 + 1], NN[k * 3 + 2]];
      const g = groupOf(p, k);
      const spin = (k * 0.618034) % 1 * Math.PI * 2;
      let occ = occlusion(o, nrm, g, isSkin, spin);
      // a loft's normals may face in, and either face of it is seen: it is asked from both sides, and the more open
      // one kept (a shell's normals face out; only a point that sees almost nothing is asked again)
      if (!isSkin && (p.double[k] || occ > 0.45)) occ = Math.min(occ, occlusion(o, nrm.map((v) => -v), g, false, spin));
      const m = isSkin ? 1 - 0.55 * occ : Math.max(0.38, 1 - 0.85 * Math.pow(occ, 0.9));
      for (let q = 0; q < 3; q++) p.color[k * 3 + q] *= m;
      n++;
    }
  }
  console.log('occlusion baked:', n, 'points,', ray, 'rays,', ((Date.now() - t0) / 1000).toFixed(1), 's');
}
for (const p of parts) { delete p.from; delete p.double; }

// ---------- 8. written out ----------
let bin = [];
let offset = 0;
const header = { joints: JOINTS, rig, at, frame: FRAME, parts: [] };
const put = (arr, Type) => {
  const t = new Type(arr);
  const pad = (4 - (offset % 4)) % 4;
  if (pad) { bin.push(Buffer.alloc(pad)); offset += pad; }
  const b = Buffer.from(t.buffer);
  const o = offset;
  bin.push(b); offset += b.length;
  return { offset: o, length: arr.length };
};
let tris = 0;
for (const p of parts) {
  header.parts.push({
    name: p.name, material: p.material,
    position: put(p.position, Float32Array), normal: put(p.normal, Float32Array), uv: put(p.uv, Float32Array),
    skinIndex: put(p.skinIndex, Uint16Array), skinWeight: put(p.skinWeight, Float32Array),
    index: put(p.index, p.position.length / 3 > 65535 ? Uint32Array : Uint16Array),
    big: p.position.length / 3 > 65535,
    color: Array.isArray(p.color) ? put(p.color, Float32Array) : undefined,
  });
  tris += p.index.length / 3;
  console.log(p.name.padEnd(8), 'verts', p.position.length / 3, 'tris', p.index.length / 3);
}
fs.writeFileSync(OUT + fileOf(id) + '.bin', Buffer.concat(bin));
fs.writeFileSync(OUT + fileOf(id) + '.json', JSON.stringify(header));
console.log('total tris', tris, 'bin', (offset / 1024).toFixed(0), 'KB', '→', OUT + fileOf(id) + '.bin');
} // buildOutfit

fs.writeFileSync('src/player/realHeroRig.js',
  `// GENERATED by scripts/realhero/build.mjs — the realistic hero's joint measures (MakeHuman's body, posed and\n` +
  `// shrunk to the game's scale). playerMesh.js lays them over RIG when the realistic hero is chosen. Do not edit.\n` +
  `export const REAL_RIG = ${JSON.stringify(rig, null, 2)};\n`);
