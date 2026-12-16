// Readers for MakeHuman's CC0 data files (base mesh, targets, skeleton, weights, proxies).
import fs from 'node:fs';
import path from 'node:path';

export function readObj(file) {
  const v = [], vt = [], faces = [];
  let group = '';
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (line.startsWith('v ')) { const p = line.split(/\s+/); v.push(+p[1], +p[2], +p[3]); }
    else if (line.startsWith('vt ')) { const p = line.split(/\s+/); vt.push(+p[1], +p[2]); }
    else if (line.startsWith('g ')) group = line.slice(2).trim();
    else if (line.startsWith('f ')) {
      const p = line.trim().split(/\s+/).slice(1);
      faces.push({ group, v: p.map((s) => +s.split('/')[0] - 1), t: p.map((s) => (s.split('/')[1] ? +s.split('/')[1] - 1 : -1)) });
    }
  }
  return { v: new Float64Array(v), vt: new Float64Array(vt), faces };
}

export function applyTarget(pos, file, w) {
  if (!w) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line || line[0] === '#') continue;
    const p = line.trim().split(/\s+/);
    if (p.length < 4) continue;
    const i = +p[0];
    pos[i * 3] += w * +p[1]; pos[i * 3 + 1] += w * +p[2]; pos[i * 3 + 2] += w * +p[3];
  }
}

export const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

export function centroid(pos, list) {
  let x = 0, y = 0, z = 0;
  for (const i of list) { x += pos[i * 3]; y += pos[i * 3 + 1]; z += pos[i * 3 + 2]; }
  return [x / list.length, y / list.length, z / list.length];
}

// An .mhclo proxy fitted onto the (morphed) base mesh: each of its vertices
// rides a triangle of the base (barycentric weights + an offset scaled by the
// body's own measures). Returns { pos, refs: [[i, w]...] per vertex, obj }.
export function fitProxy(mhcloFile, basePos) {
  const dir = path.dirname(mhcloFile);
  const lines = fs.readFileSync(mhcloFile, 'utf8').split(/\r?\n/);
  let objFile = null, scale = [1, 1, 1], inVerts = false, zDepth = 0;
  const scaleRef = {};
  const fits = [];
  let deleted = [];
  let inDelete = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line[0] === '#') continue;
    const p = line.split(/\s+/);
    if (inVerts) {
      if (/^[a-z_]/.test(p[0]) && isNaN(+p[0])) { inVerts = false; }
      else {
        if (p.length === 1) fits.push({ i: [+p[0]], w: [1], d: [0, 0, 0] });
        else fits.push({ i: [+p[0], +p[1], +p[2]], w: [+p[3], +p[4], +p[5]], d: [+p[6], +p[7], +p[8]] });
        continue;
      }
    }
    if (p[0] === 'obj_file') objFile = p[1];
    else if (p[0] === 'x_scale' || p[0] === 'y_scale' || p[0] === 'z_scale') scaleRef[p[0]] = [+p[1], +p[2], +p[3]];
    else if (p[0] === 'z_depth') zDepth = +p[1];
    else if (p[0] === 'verts') inVerts = true;
  }
  const axis = { x_scale: 0, y_scale: 1, z_scale: 2 };
  for (const [k, [a, b, s]] of Object.entries(scaleRef)) {
    const ax = axis[k];
    scale[ax] = Math.abs(basePos[a * 3 + ax] - basePos[b * 3 + ax]) / s;
  }
  const obj = readObj(path.join(dir, objFile));
  const n = fits.length;
  const pos = new Float64Array(n * 3);
  const refs = [];
  for (let k = 0; k < n; k++) {
    const f = fits[k];
    let x = 0, y = 0, z = 0;
    for (let j = 0; j < f.i.length; j++) {
      x += f.w[j] * basePos[f.i[j] * 3]; y += f.w[j] * basePos[f.i[j] * 3 + 1]; z += f.w[j] * basePos[f.i[j] * 3 + 2];
    }
    pos[k * 3] = x + f.d[0] * scale[0]; pos[k * 3 + 1] = y + f.d[1] * scale[1]; pos[k * 3 + 2] = z + f.d[2] * scale[2];
    refs.push(f.i.map((i, j) => [i, f.w[j]]));
  }
  return { pos, refs, obj, zDepth };
}
