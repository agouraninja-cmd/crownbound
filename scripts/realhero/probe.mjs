import { readObj, applyTarget, readJson, centroid } from './mh.mjs';
const D = 'C:/Users/agour/mhdata/mh/';
const o = readObj(D + '3dobjs/base.obj');
const pos = o.v.slice();
applyTarget(pos, D + 'targets/macrodetails/caucasian-male-young.target', 1);
applyTarget(pos, D + 'targets/macrodetails/universal-male-young-averagemuscle-averageweight.target', 1);
const body = o.faces.filter((f) => f.group === 'body');
const used = new Set(); body.forEach((f) => f.v.forEach((i) => used.add(i)));
let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
for (const i of used) for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], pos[i * 3 + a]); mx[a] = Math.max(mx[a], pos[i * 3 + a]); }
console.log('body faces', body.length, 'verts', used.size, 'max idx', Math.max(...used), 'bbox', mn.map(n=>n.toFixed(2)), mx.map(n=>n.toFixed(2)));
const groups = {}; o.faces.forEach((f) => (groups[f.group] = (groups[f.group] || 0) + 1));
console.log(Object.entries(groups).filter(([g]) => !g.startsWith('joint')).map(([g, n]) => g + ':' + n).join(' '));
const sk = readJson(D + 'rigs/default.mhskel');
const J = (n) => centroid(pos, sk.joints[n]);
for (const b of ['root', 'spine05', 'spine04', 'spine03', 'spine01', 'neck01', 'head', 'upperarm01.L', 'lowerarm01.L', 'wrist.L', 'upperleg01.L', 'lowerleg01.L', 'foot.L', 'toe3-1.L', 'clavicle.L', 'shoulder01.L', 'finger3-1.L']) {
  console.log(b.padEnd(14), 'head', J(sk.bones[b].head).map((n) => n.toFixed(3)).join(' '), ' tail', J(sk.bones[b].tail).map((n) => n.toFixed(3)).join(' '), ' parent', sk.bones[b].parent);
}
// nose tip: the vertex of greatest |z| near the head's height
let best = -1, bz = -1e9;
for (const i of used) if (pos[i*3+1] > mx[1] - 2.5 && Math.abs(pos[i*3]) < 0.1 && pos[i*3+2] > bz) { bz = pos[i*3+2]; best = i; }
console.log('frontmost face vert z', bz.toFixed(3));
