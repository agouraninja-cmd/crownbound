// Builds the realistic hero (a test, behind ?hero=real) from MakeHuman's CC0
// data: the base mesh shaped as a young man, posed into the game's rest pose
// (arms hanging straight, legs plumb, the stick hand closed in a fist), shrunk
// to the game's scale, and its skin weights moved from MakeHuman's 163 bones
// onto the player's own joints (playerMesh.js), so playerAnim.js drives it
// unchanged. Eyes, brows, lashes and hair are MakeHuman proxies fitted to the
// body; the clothes (a woad tunic and its skirt, hose, boots, a belt and a
// hood) are shells grown off the body itself (clothes.mjs).
//
//   node scripts/realhero/build.mjs [MH_DIR]
//
// MH_DIR holds mh/ (base.obj, targets, rigs — from the makehuman repository)
// and sys/ (the system assets pack: skins, eyes, hair …), both CC0. Writes
// public/hero/hero.bin + hero.json and src/player/realHeroRig.js (the joint
// measures, read synchronously by playerMesh.js at load).
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { readObj, applyTarget, readJson, centroid, fitProxy } from './mh.mjs';
import { dressBody } from './clothes.mjs';
import { shadeOf } from './shade.mjs';

const MH = (process.argv[2] || 'C:/Users/agour/mhdata').replace(/\\/g, '/');
const D = MH + '/mh/';
const S = MH + '/sys/';
const OUT = 'public/hero/';
fs.mkdirSync(OUT, { recursive: true });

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
// the legs plumb from the hips
for (const [s] of sides) {
  aim(`upperleg01.${s}`, DOWN);
  aim(`lowerleg01.${s}`, DOWN);
}
solve();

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

// ---------- 6. the parts ----------
const parts = [];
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

// the clothes first: they decide which of the body's faces are hidden under them
const dress = dressBody({ G, faces: bodyFaces, NV, VJ, jointIndex, GJ, rig, H, normalsOf, makePart, UV: base.vt });
const bodyShown = bodyFaces.filter((f, k) => !dress.hidden.has(k));
const bodyN = normalsOf(G, bodyFaces, NV);
makePart('body', 'skin', G, base.vt, bodyShown, (vi) => VJ[vi], bodyN);

// proxies fitted to the body (fitted on the REST shape, then posed with the body's weights)
function proxyPart(name, material, file, { push = 0 } = {}) {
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
proxyPart('hair', 'hair', S + 'hair/short02/short02.mhclo', { push: 0.001 });

// ---------- 6b. the skin's own shading, in its vertices (multiplied over its texture) ----------
// the creases a little darker — the eyes' sockets, behind the ears, between the fingers, the nostrils — and the
// scalp under the hair taken toward the hair's colour, so the hairline is hair thinning into skin, not a card's
// edge on a bare forehead
{
  const body = parts.find((p) => p.name === 'body');
  const hair = parts.find((p) => p.name === 'hair');
  const ao = shadeOf(body, { hem: 0, mottle: 0, crease: 0.55, seed: 21 });
  const HP = hair.position;
  // the hair's points in a coarse grid, for the nearest one to each scalp point
  const cell = 0.01, grid = new Map();
  const keyOf = (x, y, z) => Math.floor(x / cell) + ',' + Math.floor(y / cell) + ',' + Math.floor(z / cell);
  for (let i = 0; i < HP.length; i += 3) { const k = keyOf(HP[i], HP[i + 1], HP[i + 2]); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
  const nearHair = (x, y, z) => {
    let best = Infinity;
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) for (let dz = -3; dz <= 3; dz++) {
      const list = grid.get((cx + dx) + ',' + (cy + dy) + ',' + (cz + dz));
      if (list) for (const i of list) best = Math.min(best, Math.hypot(HP[i] - x, HP[i + 1] - y, HP[i + 2] - z));
    }
    return best;
  };
  const tint = [0.36, 0.29, 0.25]; // the skin's texture times this reads as the dark brown of the hair
  const BP = body.position;
  body.color = [];
  for (let k = 0; k < BP.length / 3; k++) {
    const d = BP[k * 3 + 1] > rig.waist + rig.spine + rig.neck ? nearHair(BP[k * 3], BP[k * 3 + 1], BP[k * 3 + 2]) : Infinity;
    const h = d < 0.006 ? 1 : d < 0.02 ? 1 - (d - 0.006) / 0.014 : 0; // under the hair, fading out over a finger's width
    const a = 0.82 + 0.18 * ao[k]; // the creases only half as deep as cloth's: skin scatters light
    body.color.push(a * (1 + (tint[0] - 1) * h), a * (1 + (tint[1] - 1) * h), a * (1 + (tint[2] - 1) * h));
  }
}

// ---------- 7. the clothes folded into one mesh (one draw call): each garment's colour in its vertices ----------
{
  const cloth = parts.filter((p) => p.material === 'cloth');
  const merged = { name: 'clothes', material: 'cloth', position: [], normal: [], uv: [], skinIndex: [], skinWeight: [], index: [], color: [] };
  for (const p of cloth) {
    const base = merged.position.length / 3;
    const c = new THREE.Color(p.color); // to the linear working colour space, as three reads vertex colours
    const shade = shadeOf(p, p.shading || {});
    merged.position.push(...p.position); merged.normal.push(...p.normal); merged.uv.push(...p.uv);
    merged.skinIndex.push(...p.skinIndex); merged.skinWeight.push(...p.skinWeight);
    for (const i of p.index) merged.index.push(base + i);
    for (let k = 0; k < p.position.length / 3; k++) merged.color.push(c.r * shade[k], c.g * shade[k], c.b * shade[k]);
  }
  for (const p of cloth) parts.splice(parts.indexOf(p), 1);
  parts.unshift(merged);
}

// ---------- 8. written out ----------
let bin = [];
let offset = 0;
const header = { joints: JOINTS, rig, at, parts: [] };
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
fs.writeFileSync(OUT + 'hero.bin', Buffer.concat(bin));
fs.writeFileSync(OUT + 'hero.json', JSON.stringify(header));
fs.writeFileSync('src/player/realHeroRig.js',
  `// GENERATED by scripts/realhero/build.mjs — the realistic hero's joint measures (MakeHuman's body, posed and\n` +
  `// shrunk to the game's scale). playerMesh.js lays them over RIG when the realistic hero is chosen. Do not edit.\n` +
  `export const REAL_RIG = ${JSON.stringify(rig, null, 2)};\n`);
console.log('total tris', tris, 'bin', (offset / 1024).toFixed(0), 'KB');
