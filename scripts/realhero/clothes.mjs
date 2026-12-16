// The hero's clothes, grown off his own body (the body as posed and shrunk to the game's scale by build.mjs),
// one OUTFIT at a time. Every outfit is a peasant's of the time (England, about 1250 — the setting, never named
// in the game), in wool and linen and leather, dyed as a village could dye them: madder's russet, weld's
// yellow-green, woad's blue, or the wool's own cream and brown. They are mock-ups to choose between (the owner's
// "a couple of more mocks of the peasant outfit"): the first is the outfit the test began with, made clean.
//
//   hood      — the woad hood: a brown tunic to the knee, a woad-blue hood and capelet worn down, boots
//   ploughman — a straw hat, a faded-blue tunic to mid-thigh over a linen shirt (it shows at the neck and in the
//               slit at the throat), a knife at the belt, brown hose, ankle shoes with a toggle strap
//   harvester — a linen coif tied under the chin, a russet tunic to mid-thigh with its sleeves rolled to the
//               elbow, a hemp cord for a belt, cream hose bound with brown leg wraps, ankle shoes
//   shepherd  — a weld-green tunic to the knee, an undyed cream hood with a short capelet, boots
//
// Most of each garment is the body's own surface pushed out along its normals, so it is skinned with the body's
// own weights and moves exactly as he does — then HUNG as wool hangs (straight down from the chest and the shoulder
// blades, a capelet taut from the collar: hangShape), laid in uneven folds (foldSet) and given a thickness at every
// free edge (addLip). The skirt, the belt, the hood's gathered roll, the hat, the leg
// wraps, the rolled cuffs and the shoes are lofted rings round him. The body's faces under the clothes are
// hidden (returned as `hidden`), so no skin pokes through and the triangles are not drawn twice.
//
// Clean: no dirt is laid on any of it (the owner: being a peasant does not mean being dirty) — only the folds'
// shadows, the hems' turned edges and a little unevenness in the dye.
import * as THREE from 'three';

export const DEFAULT_OUTFIT = 'hood';
const LINEN = 0xe2dccd;
const SOLE = 0x2c2119;
export const OUTFITS = {
  hood: {
    name: 'The Woad Hood',
    tunic: { color: 0x8f7659, hem: 'knee', sleeves: 'full', neck: 'scoop' },
    hood: { color: 0x45596a },
    belt: { kind: 'leather', color: 0x5e3322, buckle: true, pouch: true },
    hose: { color: 0x4d4843 },
    shoes: { kind: 'boot', color: 0x6e4a2c, sole: SOLE },
  },
  ploughman: {
    name: 'The Ploughman',
    hat: { kind: 'straw', color: 0xcdb06c, band: 0x6a4a30 },
    shirt: { color: LINEN },
    tunic: { color: 0x60778a, hem: 'thigh', sleeves: 'full', neck: 'keyhole' },
    belt: { kind: 'leather', color: 0x4f2d1d, buckle: true, pouch: true, knife: true },
    hose: { color: 0x6a5340 },
    shoes: { kind: 'ankle', color: 0x8c5a33, sole: SOLE, strap: true },
  },
  harvester: {
    name: 'The Harvester',
    coif: { color: 0xe6dbc2 },
    tunic: { color: 0x8e4a30, hem: 'thigh', sleeves: 'rolled', neck: 'scoop' },
    belt: { kind: 'cord', color: 0xb69c6c },
    hose: { color: 0xbdb093 },
    wraps: { color: 0x6c5741 },
    shoes: { kind: 'ankle', color: 0x7b4e2d, sole: SOLE, strap: true },
  },
  shepherd: {
    name: 'The Shepherd',
    tunic: { color: 0x6a7240, hem: 'knee', sleeves: 'full', neck: 'scoop' },
    hood: { color: 0xd3c8ad, small: true },
    belt: { kind: 'leather', color: 0x5a3523, buckle: true, pouch: true },
    hose: { color: 0x5d4636 },
    shoes: { kind: 'boot', color: 0x5f3e26, sole: SOLE },
  },
};

export function dressBody({ G, faces, NV, VJ, jointIndex, GJ, rig, H, normalsOf, makePart, UV, outfit = OUTFITS[DEFAULT_OUTFIT] }) {
  const O = outfit;
  const P = (i) => [G[i * 3], G[i * 3 + 1], G[i * 3 + 2]];
  const onBody = new Uint8Array(NV);
  for (const f of faces) for (const i of f.v) onBody[i] = 1;
  const N = normalsOf(G, faces, NV);
  const J = jointIndex;
  const share = (i, joints) => VJ[i].reduce((t, [j, w]) => t + (joints.includes(j) ? w : 0), 0);
  const ARM = [J.upper0, J.fore0, J.upper1, J.fore1, J.grip];
  const LEG = [J.thigh0, J.shin0, J.foot0, J.thigh1, J.shin1, J.foot1];
  const isArm = (i) => share(i, ARM) > 0.5;
  const isHead = (i) => share(i, [J.head]) > 0.5;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smooth01 = (v) => { const t = clamp01(v); return t * t * (3 - 2 * t); };

  // landmarks
  const neckY = H + rig.spine + rig.neck; // the base of the neck
  const shoulderY = H + rig.spine + rig.shoulderY;
  const beltY = H + rig.spine + 0.035; // the belt sits a little above the spine's pivot
  const kneeY = H - rig.thigh;
  const hemY = O.tunic.hem === 'thigh' ? kneeY + 0.13 : kneeY + 0.03; // the skirt to mid-thigh, or to just above the knee
  const wristY = GJ['wrist.L'].head.y;
  const elbowY = shoulderY - rig.upperArm;
  const sleeveEnd = O.tunic.sleeves === 'rolled' ? elbowY - 0.045 : wristY + 0.025;
  const boots = O.shoes.kind === 'boot';
  const shoeTop = rig.ankle + (boots ? 0.03 : 0.05); // the shoe proper (a loft, below): a boot's shaft is a shell above it
  const bootTop = rig.ankle + 0.15;
  const hoseLow = boots ? bootTop - 0.012 : shoeTop - 0.02; // the hose run down into the boot, or the shoe
  // the head
  const eyeY = GJ['eye.L'].head.y;
  let headTop = -Infinity;
  let hz0 = Infinity, hz1 = -Infinity;
  for (let i = 0; i < NV; i++) if (onBody[i] && isHead(i)) {
    headTop = Math.max(headTop, G[i * 3 + 1]);
    if (Math.abs(G[i * 3 + 1] - (eyeY + 0.04)) < 0.02) { hz0 = Math.min(hz0, G[i * 3 + 2]); hz1 = Math.max(hz1, G[i * 3 + 2]); }
  }
  const hcz = (hz0 + hz1) / 2; // the head's middle, front to back, over the brow
  const jawY = GJ.jaw.head.y; // the jaw's hinge, by the ear
  const chin = GJ.jaw.tail; // the point of the chin

  const cz = (() => { let s = 0, n = 0; for (let i = 0; i < NV; i++) { const [, y, z] = P(i); if (onBody[i] && !isArm(i) && Math.abs(y - beltY) < 0.03) { s += z; n++; } } return s / n; })();

  // ---- each garment as a value on the body's vertices: positive inside, the edge where it is 0 ----
  // (the faces across an edge are cut along it, so every hem is a clean line, not the mesh's stair)
  const NO = -1;
  // the neck's middle, front to back (the neckline is cut about it)
  const neckZ = (() => { let s = 0, n = 0; for (let i = 0; i < NV; i++) { const [, y, z] = P(i); if (onBody[i] && !isArm(i) && Math.abs(y - neckY) < 0.015) { s += z; n++; } } return s / n; })();
  const fTunic = (i) => {
    const [x, y, z] = P(i);
    const scoop = 0.028 + 0.027 * clamp01((z - cz) / 0.06); // round at the back, scooped a little at the front
    // (rising away from the neck, so the line runs round the neck and never clips the top of the shoulder)
    let neck = neckY - scoop - y + 0.7 * Math.max(0, Math.hypot(x, z - neckZ) - 0.075);
    if (O.tunic.neck === 'keyhole' && !isArm(i)) {
      // a slit down the front of the throat, laced loose: it narrows to its foot
      const depth = 0.12, foot = neckY - scoop - depth;
      const w = 0.004 + 0.014 * clamp01((y - foot) / depth);
      const slit = Math.max(Math.abs(x) - w, foot - y, cz + 0.02 - z);
      neck = Math.min(neck, slit);
    }
    if (isArm(i)) return Math.min(neck, y - sleeveEnd);
    return Math.min(neck, y - (beltY - 0.012)); // its hem tucked out of sight under the belt
  };
  const fShirt = (i) => (isArm(i) || !O.shirt ? NO : Math.min(neckY - 0.014 - P(i)[1], P(i)[1] - (neckY - 0.2)));
  const fHose = (i) => (isArm(i) ? NO : Math.min(beltY + 0.01 - P(i)[1], P(i)[1] - hoseLow));
  const fBoot = (i) => (!boots || isArm(i) || share(i, LEG) < 0.5 ? NO : Math.min(bootTop + 0.004 - P(i)[1], P(i)[1] - (shoeTop - 0.035)));
  const fFoot = (i) => (isArm(i) || share(i, LEG) < 0.5 ? NO : shoeTop - P(i)[1]);
  // the coif's edge about the head, by the angle round it (0 the face): along the hairline over the brow, down in
  // front of the ears to below the jaw's hinge, round the back of the head to the nape
  const coifEdge = (a) => {
    const s = Math.abs(a);
    const brow = eyeY + 0.05, ear = jawY - 0.03, nape = neckY + 0.045;
    const down = smooth01((s - 0.62) / 0.3); // from the temple down in front of the ear
    const back = smooth01((s - 2.0) / 0.9); // and up a little round the back
    return brow + (ear - brow) * down + (nape - ear) * back;
  };
  const fCoif = (i) => {
    if (!O.coif || !isHead(i)) return NO;
    const [x, y, z] = P(i);
    return y - coifEdge(Math.atan2(x, z - hcz));
  };
  const inTunic = (i, m = 0) => fTunic(i) > m;
  const inHose = (i, m = 0) => fHose(i) > m;
  const inBoot = (i, m = 0) => fBoot(i) > m || fFoot(i) > m;

  // A cloth's free edges given their thickness: at every edge the surface turns over a rounded rim and runs back
  // in under itself as a narrow turned hem, so a hem, a cuff or a capelet's edge reads as wool with a body to it,
  // not a sheet of paper. Adds vertices and faces to the arrays in place; returns the vertices of the edge and the
  // lip (for the hem's shade).
  const addLip = (S, NN, UVs, W, faces, t) => {
    const n0 = S.length / 3;
    const weld = new Int32Array(n0), byPos = new Map();
    for (let k = 0; k < n0; k++) {
      const key = Math.round(S[k * 3] * 2e4) + ',' + Math.round(S[k * 3 + 1] * 2e4) + ',' + Math.round(S[k * 3 + 2] * 2e4);
      if (!byPos.has(key)) byPos.set(key, k);
      weld[k] = byPos.get(key);
    }
    const ek = (a, b) => (weld[a] < weld[b] ? weld[a] + ':' + weld[b] : weld[b] + ':' + weld[a]);
    const count = new Map();
    for (const f of faces) for (let k = 0; k < f.v.length; k++) { const e = ek(f.v[k], f.v[(k + 1) % f.v.length]); count.set(e, (count.get(e) || 0) + 1); }
    const free = [];
    const outDir = new Map(); // welded vertex → the outward direction along the surface, summed over its free edges
    const V3 = (k) => [S[k * 3], S[k * 3 + 1], S[k * 3 + 2]];
    for (const f of faces) {
      const c = [0, 0, 0];
      for (const v of f.v) { const p = V3(v); c[0] += p[0] / f.v.length; c[1] += p[1] / f.v.length; c[2] += p[2] / f.v.length; }
      for (let k = 0; k < f.v.length; k++) {
        const a = f.v[k], b = f.v[(k + 1) % f.v.length];
        if (count.get(ek(a, b)) !== 1) continue;
        free.push([a, b]);
        const pa = V3(a), pb = V3(b);
        const e = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]];
        const nx = NN[a * 3] + NN[b * 3], ny = NN[a * 3 + 1] + NN[b * 3 + 1], nz = NN[a * 3 + 2] + NN[b * 3 + 2];
        let o = [e[1] * nz - e[2] * ny, e[2] * nx - e[0] * nz, e[0] * ny - e[1] * nx];
        const m = [(pa[0] + pb[0]) / 2 - c[0], (pa[1] + pb[1]) / 2 - c[1], (pa[2] + pb[2]) / 2 - c[2]];
        if (o[0] * m[0] + o[1] * m[1] + o[2] * m[2] < 0) o = o.map((q) => -q);
        const l = Math.hypot(...o) || 1;
        for (const v of [a, b]) { const w = weld[v]; const acc = outDir.get(w) || [0, 0, 0]; outDir.set(w, [acc[0] + o[0] / l, acc[1] + o[1] / l, acc[2] + o[2] / l]); }
      }
    }
    // three rings of new vertices for every vertex on a free edge: the rim, the cloth's underside, the turned hem
    const ring = new Map();
    const add = (p, nrm, k) => {
      S.push(...p); NN.push(...nrm); UVs.push(UVs[k * 2], UVs[k * 2 + 1]); W.push(W[k]);
      return S.length / 3 - 1;
    };
    const lipOf = (k) => {
      if (ring.has(k)) return ring.get(k);
      const p = V3(k), n = [NN[k * 3], NN[k * 3 + 1], NN[k * 3 + 2]];
      let o = outDir.get(weld[k]);
      const d = o[0] * n[0] + o[1] * n[1] + o[2] * n[2]; // kept in the surface's plane
      o = [o[0] - d * n[0], o[1] - d * n[1], o[2] - d * n[2]];
      const l = Math.hypot(...o) || 1; o = o.map((q) => q / l);
      const at = (dn, dout) => [p[0] + n[0] * dn + o[0] * dout, p[1] + n[1] * dn + o[1] * dout, p[2] + n[2] * dn + o[2] * dout];
      const r = [
        add(at(-t * 0.5, t * 0.45), o, k), // the rounded rim
        add(at(-t, 0), n.map((q) => -q), k), // the underside at the edge
        add(at(-t, -t * 2.6), n.map((q) => -q), k), // the turned hem's inner fold, a little in from the edge
      ];
      ring.set(k, r);
      return r;
    };
    const quad = (q, want) => {
      // wound so that its face looks the way its normals do
      const [a, b, c] = q.map(V3);
      const g = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
      const w = [NN[want * 3], NN[want * 3 + 1], NN[want * 3 + 2]];
      faces.push({ v: g[0] * w[0] + g[1] * w[1] + g[2] * w[2] < 0 ? q.slice().reverse() : q, t: null });
      const f = faces[faces.length - 1]; f.t = f.v;
    };
    for (const [a, b] of free) {
      const A = lipOf(a), B = lipOf(b);
      quad([a, b, B[0], A[0]], A[0]);
      quad([A[0], B[0], B[1], A[1]], A[1]);
      quad([A[1], B[1], B[2], A[2]], A[2]);
    }
    const seeds = [];
    for (const [k, r] of ring) seeds.push(k, ...r);
    return seeds;
  };
  // the body's neighbours, for smoothing a garment's surface (cloth does not follow every muscle and toe)
  const nbr = Array.from({ length: NV }, () => new Set());
  for (const face of faces) for (let k = 0; k < face.v.length; k++) { const a = face.v[k], b = face.v[(k + 1) % face.v.length]; nbr[a].add(b); nbr[b].add(a); }
  // a shell: the body's surface where f > 0, pushed out by off(i); faces across the edge are clipped at f = 0
  const shell = (name, color, rough, f, off, { smooth = 0, taubin = 0, extra = null, after = null, shape = null, shading = {}, toneAt = null, lip = 0 } = {}) => {
    const S = [], NN = [], UVs = [], W = [];
    const vmap = new Map(); // body vertex → shell vertex
    const F = new Float64Array(NV);
    for (let i = 0; i < NV; i++) F[i] = f(i);
    // where the garment's surface stands: the body pushed out, then smoothed over the garment (and a little past its edge)
    const B = new Float64Array(NV * 3);
    for (let i = 0; i < NV; i++) { const o = off(i); for (let c = 0; c < 3; c++) B[i * 3 + c] = G[i * 3 + c] + N[i * 3 + c] * o; }
    const near = (i) => F[i] > -0.03;
    const relax = (where) => {
      const B2 = B.slice();
      for (let i = 0; i < NV; i++) {
        if (!near(i) || !nbr[i].size || (where && !where(i))) continue;
        let x = 0, y = 0, z = 0;
        for (const j of nbr[i]) { x += B[j * 3]; y += B[j * 3 + 1]; z += B[j * 3 + 2]; }
        const n = nbr[i].size;
        B2[i * 3] = B[i * 3] * 0.4 + (x / n) * 0.6; B2[i * 3 + 1] = B[i * 3 + 1] * 0.4 + (y / n) * 0.6; B2[i * 3 + 2] = B[i * 3 + 2] * 0.4 + (z / n) * 0.6;
      }
      B.set(B2);
    };
    for (let it = 0; it < smooth; it++) relax(null);
    if (extra) for (let it = 0; it < extra.iters; it++) relax(extra.where); // more smoothing where it is asked for
    // Taubin's smoothing (a step in, a step out): takes away the small shapes — an ear, the toes — and keeps the volume
    for (let it = 0; it < taubin * 2; it++) {
      const lam = it % 2 ? -0.53 : 0.5;
      const B2 = B.slice();
      for (let i = 0; i < NV; i++) {
        if (!near(i) || !nbr[i].size) continue;
        let x = 0, y = 0, z = 0;
        for (const j of nbr[i]) { x += B[j * 3]; y += B[j * 3 + 1]; z += B[j * 3 + 2]; }
        const n = nbr[i].size;
        B2[i * 3] += lam * (x / n - B[i * 3]); B2[i * 3 + 1] += lam * (y / n - B[i * 3 + 1]); B2[i * 3 + 2] += lam * (z / n - B[i * 3 + 2]);
      }
      B.set(B2);
    }
    // a shape laid over it (a coif's smooth form over the ears): each point moved where shape(i, x, y, z) says
    if (shape) for (let i = 0; i < NV; i++) {
      if (!near(i)) continue;
      const q = shape(i, B[i * 3], B[i * 3 + 1], B[i * 3 + 2]);
      if (q) { B[i * 3] = q[0]; B[i * 3 + 1] = q[1]; B[i * 3 + 2] = q[2]; }
    }
    // the garment shaded by its own (smoothed) surface, not the body's
    let SN = smooth || taubin || extra || shape ? normalsOf(B, faces, NV) : N;
    // creases and folds, laid on the smoothed cloth along its own normals (and then shaded by them)
    if (after) {
      for (let i = 0; i < NV; i++) { if (!near(i)) continue; const o = after(i); if (o) for (let c = 0; c < 3; c++) B[i * 3 + c] += SN[i * 3 + c] * o; }
      SN = normalsOf(B, faces, NV);
    }
    const vert = (i, ti) => {
      const key = i + ':' + ti;
      if (vmap.has(key)) return vmap.get(key);
      const k = S.length / 3;
      S.push(B[i * 3], B[i * 3 + 1], B[i * 3 + 2]);
      NN.push(SN[i * 3], SN[i * 3 + 1], SN[i * 3 + 2]);
      UVs.push(UV[ti * 2], UV[ti * 2 + 1]);
      W.push(VJ[i]);
      vmap.set(key, k);
      return k;
    };
    const cut = new Map(); // an edge's crossing, made once and shared by the two faces on it
    const cross = (i, ti, j, tj) => {
      const key = i < j ? i + ':' + j + ':' + ti + ':' + tj : j + ':' + i + ':' + tj + ':' + ti;
      if (cut.has(key)) return cut.get(key);
      const t = F[i] / (F[i] - F[j]);
      const a = vert(i, ti), b = vert(j, tj);
      const k = S.length / 3;
      for (let c = 0; c < 3; c++) S.push(S[a * 3 + c] + (S[b * 3 + c] - S[a * 3 + c]) * t);
      const nx = NN[a * 3] + (NN[b * 3] - NN[a * 3]) * t, ny = NN[a * 3 + 1] + (NN[b * 3 + 1] - NN[a * 3 + 1]) * t, nz = NN[a * 3 + 2] + (NN[b * 3 + 2] - NN[a * 3 + 2]) * t;
      const l = Math.hypot(nx, ny, nz) || 1;
      NN.push(nx / l, ny / l, nz / l);
      UVs.push(UVs[a * 2] + (UVs[b * 2] - UVs[a * 2]) * t, UVs[a * 2 + 1] + (UVs[b * 2 + 1] - UVs[a * 2 + 1]) * t);
      const mix = new Map();
      for (const [jt, w] of W[a]) mix.set(jt, (mix.get(jt) || 0) + w * (1 - t));
      for (const [jt, w] of W[b]) mix.set(jt, (mix.get(jt) || 0) + w * t);
      const top4 = [...mix.entries()].sort((p, q) => q[1] - p[1]).slice(0, 4);
      const sum = top4.reduce((u, [, w]) => u + w, 0) || 1;
      W.push(top4.map(([jt, w]) => [jt, w / sum]));
      cut.set(key, k);
      return k;
    };
    const out = [];
    for (const face of faces) {
      const n = face.v.length;
      const ins = face.v.map((i) => F[i] > 0);
      if (!ins.some(Boolean)) continue;
      if (ins.every(Boolean)) { const ids = face.v.map((i, k) => vert(i, face.t[k])); out.push({ v: ids, t: ids }); continue; }
      const poly = [];
      for (let k = 0; k < n; k++) {
        const i = face.v[k], j = face.v[(k + 1) % n], ti = face.t[k], tj = face.t[(k + 1) % n];
        if (F[i] > 0) poly.push(vert(i, ti));
        if ((F[i] > 0) !== (F[j] > 0)) poly.push(cross(i, ti, j, tj));
      }
      if (poly.length >= 3) out.push({ v: poly, t: poly });
    }
    const seeds = lip ? addLip(S, NN, UVs, W, out, lip) : null;
    const part = makePart(name, 'cloth', new Float64Array(S), new Float64Array(UVs), out, (k) => W[k], new Float64Array(NN));
    part.color = color; part.rough = rough; part.shading = shading; part.toneAt = toneAt;
    if (seeds) part.hemSeeds = seeds; // the hem's shade measured from the cloth's true edge, not the lip's inner fold
    return part;
  };

  const BINS = 96;
  // the body's girth at a height, in angle bins about a middle (the trunk's, a leg's, an arm's, the head's)
  const girth = (y0, y1, { cx = 0, cz: cz0 = cz, only = null, arms = false } = {}) => {
    const r = new Float64Array(BINS);
    for (let i = 0; i < NV; i++) {
      if (!onBody[i]) continue;
      if (!arms && isArm(i)) continue;
      if (only && !only(i)) continue;
      const [x, y, z] = P(i);
      if (y < y0 || y > y1) continue;
      const a = Math.atan2(x - cx, z - cz0);
      const b = ((Math.round((a / (Math.PI * 2)) * BINS) % BINS) + BINS) % BINS;
      r[b] = Math.max(r[b], Math.hypot(x - cx, z - cz0));
    }
    // fill empty bins from their neighbours, then smooth round the ring
    for (let pass = 0; pass < 8; pass++) for (let b = 0; b < BINS; b++) if (!r[b]) r[b] = Math.max(r[(b + 1) % BINS], r[(b + BINS - 1) % BINS]);
    const out = new Float64Array(BINS);
    for (let b = 0; b < BINS; b++) { let s = 0; for (let k = -4; k <= 4; k++) s += r[(b + k + BINS) % BINS]; out[b] = s / 9; }
    return out;
  };

  // ---- folds: tubes of cloth side by side round a ring, each rounded on top with a narrow valley between it and
  // the next, laid unevenly by a seeded hand and drifting a little along their length — as wool hangs, never a sine.
  // foldSet(seed, count)(angle, t) is about −0.6 in a valley and +0.3 on a crest (t: how far along the fall) ----
  const rand = (seed) => { let s = (seed * 7919) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const foldSet = (seed, count, { drift = 0.25, depthVar = 0.6 } = {}) => {
    const r = rand(seed);
    const widths = Array.from({ length: count }, () => 0.6 + 0.8 * r());
    const total = widths.reduce((a, b) => a + b, 0);
    let a = r() * Math.PI * 2;
    const folds = widths.map((w) => {
      const hw = (w / total) * Math.PI;
      const f = { at: a + hw, hw: hw * 1.04, depth: 1 - depthVar / 2 + depthVar * r(), drift: (r() - 0.5) * 2 * drift };
      a += hw * 2;
      return f;
    });
    return (ang, t = 0) => {
      let v = 0;
      for (const f of folds) {
        let d = ang - (f.at + f.drift * t);
        d = (((d + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
        const u = d / f.hw;
        if (u > -1 && u < 1) v = Math.max(v, f.depth * Math.pow(1 - u * u, 0.62));
      }
      return v - 0.7;
    };
  };

  // ---- how wool hangs on the trunk: from the chest and the shoulder blades straight down to the belt, over the
  // hollows below them (the waist, the small of the back) — never painted onto the body. The body's girth taken in
  // rows a centimetre apart; each row as full as any row above it within the cloth's fall ----
  const HANG_TOP = shoulderY - 0.035;
  const hangRows = [];
  for (let y = beltY - 0.03; y <= neckY + 0.005; y += 0.01) hangRows.push({ y, r: girth(y - 0.008, y + 0.008) });
  const hangR = hangRows.map((row, k) => {
    const r = Float64Array.from(row.r);
    for (let j = k + 1; j < hangRows.length && hangRows[j].y - row.y < 0.3 && hangRows[j].y <= HANG_TOP; j++) for (let b = 0; b < BINS; b++) r[b] = Math.max(r[b], hangRows[j].r[b]);
    return r;
  });
  // and over the hollows between what holds it up (below the collarbone, along the spine) the cloth is taut, a
  // straight line from one to the next: each angle's profile wrapped in its upper hull, from the neck down to a
  // hand above the belt (the belt draws the cloth in, so not below)
  const hullR = hangR.map((r) => Float64Array.from(r));
  {
    const lo = hangRows.findIndex((row) => row.y > beltY + 0.06);
    for (let b = 0; b < BINS; b++) {
      const pts = [];
      for (let k = hangRows.length - 1; k >= lo; k--) {
        const p = [hangRows[k].y, hangR[k][b]];
        // the upper hull, walking down: drop a point that would leave a hollow
        while (pts.length >= 2) {
          const [a, c] = [pts[pts.length - 2], pts[pts.length - 1]];
          if ((c[1] - a[1]) * (p[0] - a[0]) - (p[1] - a[1]) * (c[0] - a[0]) >= 0) pts.pop(); else break;
        }
        pts.push(p);
      }
      for (let k = lo; k < hangRows.length; k++) {
        const y = hangRows[k].y;
        for (let q = 0; q + 1 < pts.length; q++) {
          const [y0, r0] = pts[q], [y1, r1] = pts[q + 1];
          if (y <= y0 && y >= y1) { hullR[k][b] = Math.max(hangR[k][b], r0 + ((r1 - r0) * (y - y0)) / (y1 - y0 || 1)); break; }
        }
      }
    }
  }
  const binAt = (arr, a) => {
    const f = (((a / (Math.PI * 2)) * BINS) % BINS + BINS) % BINS;
    const b0 = Math.floor(f), t = f - b0;
    return arr[b0 % BINS] * (1 - t) + arr[(b0 + 1) % BINS] * t;
  };
  const hangAt = (y, a, taut = false) => {
    const f = Math.max(0, Math.min(hangRows.length - 1.0001, (y - hangRows[0].y) / 0.01));
    const k = Math.floor(f), t = f - k;
    const R = taut ? hullR : hangR;
    return binAt(R[k], a) * (1 - t) + binAt(R[k + 1], a) * t;
  };
  const beltG0 = girth(beltY - 0.03, beltY + 0.03);
  const HANG_EASE = 0.017; // the cloth's ease outside the body's fullest
  // a shape for shell(): the trunk's cloth moved out to where it hangs (extra: how far outside the tunic it lies)
  // (taut: the whole of it wrapped over the hollows from the neck down — a capelet's way; else only from the chest
  // down, as the tunic under the capelet)
  const hangShape = (extra, taut = false) => (i, x, y, z) => {
    const top = taut ? neckY + 0.02 : HANG_TOP - 0.012;
    const w = smooth01((top - y) / 0.06) * (1 - smooth01((share(i, ARM) - 0.12) / 0.3));
    if (w <= 0) return null;
    const ex = typeof extra === 'function' ? extra(i) : extra;
    const a = Math.atan2(x, z - cz), r = Math.hypot(x, z - cz);
    const side = Math.abs(Math.sin(a));
    const fall = hangAt(y, a, taut) + HANG_EASE + ex;
    let target = Math.max(r, r + (fall - r) * (1 - 0.6 * side ** 4)); // less at the sides, where the arms hang
    // at the belt: drawn in under it, and the fullness bloused out over it just above
    const tuck = binAt(beltG0, a) + 0.023 + ex;
    const s = smooth01((y - (beltY + 0.012)) / 0.05);
    const u = clamp01((y - (beltY + 0.016)) / 0.07);
    const pouch = 0.75 + 0.35 * Math.sin(a * 2 + 0.8) + 0.2 * Math.sin(a * 5 + 2.2); // it pouches more in some places
    const blouse = 0.012 * pouch * Math.pow(Math.sin(Math.PI * u), 0.8) * clamp01((target - tuck) / 0.015 + 0.4);
    target = tuck + (target - tuck) * s + blouse;
    target = Math.max(target, Math.hypot(G[i * 3], G[i * 3 + 2] - cz) + 0.007 + ex);
    const nr = r + (target - r) * w;
    return [Math.sin(a) * nr, y, cz + Math.cos(a) * nr];
  };

  // ---- the tunic: hanging loose on the trunk, easy on the arms; bloused over the belt ----
  const trunkOff = (y) => 0.015 + 0.006 * clamp01((shoulderY - y) / 0.3);
  const sleeveOff = (y) => 0.008 + 0.013 * clamp01((y - wristY) / (shoulderY - wristY));
  // the sleeve's folds: soft diagonal ones in the crook of the elbow, and the cloth bunched above the cuff — their
  // phase turning round the arm (by the body's normal), so they run aslant, not in rings
  const sleeveCreases = (i) => {
    const y = P(i)[1];
    const la = Math.atan2(N[i * 3], N[i * 3 + 2]);
    const crook = 0.45 + 0.55 * clamp01(N[i * 3 + 2] + 0.3);
    const e = Math.exp(-(((y - elbowY) / 0.055) ** 2)) * crook;
    const c = Math.exp(-(((y - (sleeveEnd + 0.04)) / 0.035) ** 2));
    return e * 0.0038 * Math.sin(((y - elbowY) * 2 * Math.PI) / 0.034 + 1.7 * Math.sin(la * 2 + 0.5))
      + c * 0.0029 * Math.sin(((y - sleeveEnd) * 2 * Math.PI) / 0.022 + 1.3 * Math.sin(la * 3 + 1));
  };
  const gatherFolds = foldSet(31, 21, { drift: 0.05 }), drapeFolds = foldSet(37, 8, { drift: 0.2 });
  const gathers = (i) => {
    const [x, y, z] = P(i);
    const a = Math.atan2(x, z - cz);
    // gathered by the belt: many small folds just above it
    const g = y > beltY + 0.012 ? 0.0065 * Math.exp(-(((y - (beltY + 0.034)) / 0.032) ** 2)) * gatherFolds(a) : 0;
    // and the fall from the chest: a few long soft folds, deepening toward the belt where the cloth stands free
    const t = clamp01((HANG_TOP - 0.03 - y) / 0.2);
    const free = 0.35 + 0.65 * Math.abs(Math.cos(a));
    const d = 0.0048 * smooth01(t) * free * drapeFolds(a, t) * (1 - 0.6 * smooth01((beltY + 0.05 - y) / 0.04));
    return g + d;
  };
  shell('tunic', O.tunic.color, 0.95, fTunic, (i) => (isArm(i) ? sleeveOff(P(i)[1]) : trunkOff(P(i)[1])), {
    smooth: 5, extra: { where: isArm, iters: 10 },
    shape: hangShape(0),
    after: (i) => (isArm(i) ? sleeveCreases(i) : gathers(i)),
    lip: 0.0038,
    shading: { hem: 0.012, seed: 2, mottle: 0.035 },
  });
  // the linen shirt under it: at the neck above the tunic's, and in the slit at the throat
  if (O.shirt) shell('shirt', O.shirt.color, 0.9, fShirt, (i) => trunkOff(P(i)[1]) - 0.007, { smooth: 5, shading: { hem: 0.006, hemShade: 0.88, seed: 12, mottle: 0.02 } });
  // the hose: wool, not paint — bagged a little at the front of the knee, creased behind it, and wrinkled where it
  // gathers over the top of the boot or shoe (by the body's normal: +z is his front)
  const hoseCreases = (i) => {
    const y = P(i)[1], nz = N[i * 3 + 2], nx = N[i * 3];
    const behind = clamp01(-nz), front = clamp01(nz);
    const knee = Math.exp(-(((y - kneeY) / 0.035) ** 2));
    const top = boots ? bootTop : shoeTop;
    const gather = Math.exp(-(((y - (top + 0.03)) / 0.024) ** 2));
    return knee * (0.0016 * behind * Math.sin(((y - kneeY) * 2 * Math.PI) / 0.017 + nx * 3) + 0.0022 * front * Math.exp(-(((y - kneeY - 0.01) / 0.03) ** 2)))
      + gather * 0.0014 * Math.sin(((y - top) * 2 * Math.PI) / 0.014 + 2.5 * Math.sin(Math.atan2(nx, nz) * 2));
  };
  shell('hose', O.hose.color, 0.92, fHose, () => 0.0035, { smooth: 2, after: hoseCreases, shading: { hem: 0.006, mottle: 0.03, seed: 3, crease: 0.8 } });
  // the boots' shafts: the leather creased across the front of the ankle, where it bends with every step
  const bootCreases = (i) => {
    const y = P(i)[1], nz = N[i * 3 + 2], nx = N[i * 3];
    const e = Math.exp(-(((y - (rig.ankle + 0.045)) / 0.028) ** 2)) * clamp01(nz + 0.2);
    return e * 0.0016 * Math.sin(((y - rig.ankle) * 2 * Math.PI) / 0.012 + nx * 4) ** 3;
  };
  if (boots) shell('boots', O.shoes.color, 0.7, fBoot, () => 0.012, { smooth: 4, after: bootCreases, shading: { hem: 0.004, hemShade: 0.78, seed: 4, mottle: 0.06, crease: 0.7 } });

  // ---- lofted rings: the skirt, the belt and its gear, the hood, the cuffs, the wraps, the hat ----
  // the middle of a limb's slice at a height
  // (the band widened until it holds the limb: the body's rings of vertices stand a few centimetres apart)
  const middleOf = (y, only, band = 0.015) => {
    for (let tries = 0; tries < 6; tries++, band *= 1.6) {
      let x = 0, z = 0, n = 0;
      for (let i = 0; i < NV; i++) if (onBody[i] && only(i) && Math.abs(G[i * 3 + 1] - y) < band) { x += G[i * 3]; z += G[i * 3 + 2]; n++; }
      if (n >= 6) return [x / n, z / n];
    }
    return [0, cz];
  };
  // a limb's girth about its middle at a height, the band widened until it holds the limb
  const limbGirth = (y, only, mx, mz, band = 0.015, arms = false) => {
    for (let tries = 0; tries < 6; tries++, band *= 1.6) {
      let n = 0;
      for (let i = 0; i < NV; i++) if (onBody[i] && only(i) && Math.abs(G[i * 3 + 1] - y) < band) n++;
      if (n >= 12) return girth(y - band, y + band, { cx: mx, cz: mz, only, arms });
    }
    return girth(y - band, y + band, { cx: mx, cz: mz, only, arms });
  };
  const angleOf = (b) => (b / BINS) * Math.PI * 2; // a = 0 faces +z (his front), +x at a = π/2
  // a loft: rings ({ y, r: [BINS], cx?, cz?, dy?: (a) => lift }) joined into a tube; weights by ring and angle
  const loft = (name, color, rough, rings, weightOf, shading = {}, toneAt = null) => {
    const Pv = [], UVv = [], fs = [];
    const W = [];
    rings.forEach((ring, k) => {
      const cx = ring.cx ?? 0, cz0 = ring.cz ?? cz;
      for (let b = 0; b <= BINS; b++) {
        const a = angleOf(b);
        const rr = ring.r[b % BINS];
        Pv.push(cx + Math.sin(a) * rr, ring.y + (ring.dy ? ring.dy(a) : 0), cz0 + Math.cos(a) * rr);
        UVv.push((b / BINS) * 3, ring.y * 4);
        W.push(weightOf(k / (rings.length - 1), Math.sin(a), Math.cos(a), ring));
      }
    });
    for (let k = 0; k + 1 < rings.length; k++) for (let b = 0; b < BINS; b++) {
      const a0 = k * (BINS + 1) + b, a1 = a0 + 1, c0 = a0 + BINS + 1, c1 = c0 + 1;
      fs.push({ v: [a0, c0, c1, a1], t: [a0, c0, c1, a1] });
    }
    const part = makePart(name, 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs, (i) => W[i]);
    part.color = color; part.rough = rough; part.double = true; part.shading = shading; part.toneAt = toneAt;
    return part;
  };
  // a small solid (a buckle's bar, the strap's end, the pouch, a toggle): an ellipsoid or a box, at a place,
  // tilted about x, then turned about y
  const solid = (name, color, { kind = 'box', at, size, turn = 0, tilt = 0, weights, shading = {}, purse = false }) => {
    const Pv = [], UVv = [], fs = [];
    const put = (lx, ly, lz) => {
      const ty = ly * Math.cos(tilt) - lz * Math.sin(tilt), tz = ly * Math.sin(tilt) + lz * Math.cos(tilt);
      Pv.push(at[0] + lx * Math.cos(turn) + tz * Math.sin(turn), at[1] + ty, at[2] - lx * Math.sin(turn) + tz * Math.cos(turn));
    };
    if (kind === 'ellipsoid') {
      const U = 14, V = 10;
      for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) {
        const th = (v / V) * Math.PI, ph = (u / U) * Math.PI * 2;
        let sq = v < V / 2 ? 0.8 : 1; // a pouch is flatter on top (the drawstring's gathers) and fuller at the bottom
        if (purse) {
          // a purse drawn shut: its mouth pinched in under the string, the leather gathered in small folds above it,
          // and slack below, sagging fuller toward the bottom
          const top = Math.max(0, 1 - th / 1.1);
          sq = (1 - 0.72 * top * top) * (1 + 0.1 * Math.sin(th)) * (1 + (0.12 * top + 0.04) * Math.sin(ph * 7 + v));
        }
        put(Math.sin(th) * Math.cos(ph) * size[0] * sq, Math.cos(th) * size[1], Math.sin(th) * Math.sin(ph) * size[2] * sq);
        UVv.push(u / U, v / V);
      }
      for (let v = 0; v < V; v++) for (let u = 0; u < U; u++) {
        const a0 = v * (U + 1) + u, a1 = a0 + 1, c0 = a0 + U + 1, c1 = c0 + 1;
        fs.push({ v: [a0, a1, c1, c0], t: [a0, a1, c1, c0] });
      }
    } else {
      const [sx, sy, sz] = size.map((v) => v / 2);
      const C = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
      for (const [x, y, z] of C) { put(x * sx, y * sy, z * sz); UVv.push((x + 1) / 2, (y + 1) / 2); }
      for (const q of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 4, 7, 3]]) fs.push({ v: q, t: q });
    }
    const part = makePart(name, 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs, () => weights);
    part.color = color; part.rough = 0.6; part.shading = { hem: 0, crease: 0.4, mottle: 0.04, ...shading };
    return part;
  };
  // a tube along a path of points (a coif's tie, a knife's hilt, a rope's end)
  const tube = (name, color, pts, radius, weights, shading = {}) => {
    const A = 8;
    const Pv = [], UVv = [], fs = [];
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const C = Math.max(6, pts.length * 5);
    const frames = curve.computeFrenetFrames(C, false);
    for (let k = 0; k <= C; k++) {
      const c = curve.getPointAt(k / C), nn = frames.normals[k], bb = frames.binormals[k];
      const r = radius * (k === 0 || k === C ? 0.6 : 1);
      for (let q = 0; q <= A; q++) {
        const ph = (q / A) * Math.PI * 2;
        Pv.push(c.x + (nn.x * Math.cos(ph) + bb.x * Math.sin(ph)) * r, c.y + (nn.y * Math.cos(ph) + bb.y * Math.sin(ph)) * r, c.z + (nn.z * Math.cos(ph) + bb.z * Math.sin(ph)) * r);
        UVv.push(q / A, k / C);
      }
    }
    for (let k = 0; k < C; k++) for (let q = 0; q < A; q++) {
      const a0 = k * (A + 1) + q, a1 = a0 + 1, c0 = a0 + A + 1, c1 = c0 + 1;
      fs.push({ v: [a0, c0, c1, a1], t: [a0, c0, c1, a1] });
    }
    const part = makePart(name, 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs, () => weights);
    part.color = color; part.rough = 0.9; part.shading = { hem: 0, crease: 0.3, mottle: 0.03, ...shading };
    return part;
  };

  // ---- the skirt: from under the belt — close over the hips, then hanging in folds that deepen toward the hem,
  // the hem itself a little uneven, as wool hangs ----
  const RINGS = O.tunic.hem === 'thigh' ? 12 : 16;
  const skirtTop = beltY + 0.005;
  let widest = girth(skirtTop - 0.03, skirtTop + 0.01);
  const skirtRings = [];
  // gathered small under the belt, the gathers running together into a few deep folds by the hem
  const fineFolds = foldSet(53, 17, { drift: 0.15 }), deepFolds = foldSet(51, 10, { drift: 0.4, depthVar: 0.7 });
  const folds = (a, t) => { const f = smooth01((t - 0.08) / 0.55); return (1 - f) * 0.55 * fineFolds(a, t) + f * deepFolds(a, t); };
  const flareTo = O.tunic.hem === 'thigh' ? 0.04 : 0.048;
  for (let k = 0; k < RINGS; k++) {
    const t = k / (RINGS - 1);
    const y = skirtTop + (hemY - skirtTop) * t;
    const here = girth(y - 0.03, y + 0.03);
    widest = widest.map((w, b) => Math.max(w, here[b]));
    const flare = 0.024 + flareTo * Math.pow(t, 1.5); // (its top just outside the tunic's hem, under the belt)
    const amp = 0.004 + 0.024 * Math.pow(t, 1.15);
    skirtRings.push({ y, r: Array.from(widest, (w, b) => w + flare + amp * folds(angleOf(b), t)) });
  }
  // the hem: a little uneven, a crest hanging lower than the valley beside it — and turned up inside, so the
  // cloth's own thickness shows at its edge
  const hemDy = (a) => 0.008 * Math.sin(a * 3 + 0.7) + 0.004 * Math.sin(a * 7) - 0.008 * (folds(a, 1) + 0.2);
  const last = skirtRings[RINGS - 1];
  last.dy = hemDy;
  skirtRings.push({ y: last.y - 0.0025, r: last.r.map((w) => w - 0.0022), dy: hemDy }); // the rounded edge
  skirtRings.push({ y: last.y + 0.0005, r: last.r.map((w) => w - 0.0048), dy: hemDy }); // its inside
  skirtRings.push({ y: last.y + 0.018, r: last.r.map((w) => w - 0.0055), dy: hemDy }); // the turned-up hem, inside
  loft('skirt', O.tunic.color, 0.95, skirtRings, (t, sx) => {
    // the top rides the hips; lower down each side follows its own thigh, so the skirt swings with the stride
    const leg = 0.95 * Math.pow(t, 1.3);
    const wl = leg * (0.5 + 0.5 * Math.max(-1, Math.min(1, sx * 2.2)));
    const wr = leg - wl;
    return [[J.hips, 1 - leg], [J.thigh1, wl], [J.thigh0, wr]].filter(([, w]) => w > 1e-4); // side 1 (+x) is the left thigh
  }, { hem: 0.016, seed: 6, mottle: 0.035 }).hemSeeds = Array.from({ length: (BINS + 1) * 4 }, (_, q) => (RINGS - 1) * (BINS + 1) + q);

  // ---- the rolled sleeves: a soft roll of the sleeve's own cloth round each forearm, just below the elbow ----
  if (O.tunic.sleeves === 'rolled') for (const side of [0, 1]) {
    const sign = side ? 1 : -1;
    const thisArm = (i) => isArm(i) && Math.sign(G[i * 3]) === sign;
    const [mx, mz] = middleOf(sleeveEnd, thisArm, 0.02);
    const armR = girth(sleeveEnd - 0.02, sleeveEnd + 0.03, { cx: mx, cz: mz, only: thisArm, arms: true });
    const roll = [];
    const CR = 7;
    for (let k = 0; k < CR; k++) {
      const t = k / (CR - 1);
      roll.push({ y: sleeveEnd + 0.03 - 0.042 * t, cx: mx, cz: mz, r: Array.from(armR, (w, b) => w + 0.008 + 0.009 * Math.sin(t * Math.PI) + 0.0015 * Math.sin(angleOf(b) * 4 + side)) });
    }
    loft(side ? 'roll1' : 'roll0', O.tunic.color, 0.95, roll, (t) => [[side ? J.upper1 : J.upper0, 0.35 * (1 - t)], [side ? J.fore1 : J.fore0, 0.65 + 0.35 * t]], { hem: 0.006, seed: 13 + side, crease: 0.6 });
  }

  // ---- the belt ----
  const beltG = girth(beltY - 0.03, beltY + 0.03);
  const beltR = Array.from(beltG, (w) => w + 0.03); // over the tunic and the skirt's top, cinching them
  const BELTW = [[J.hips, 0.55], [J.chest, 0.45]];
  const front = cz + beltR[0] + 0.003;
  if (O.belt.kind === 'leather') {
    loft('belt', O.belt.color, 0.6, [{ y: beltY + 0.019, r: beltR.map((w) => w - 0.004) }, { y: beltY + 0.017, r: beltR }, { y: beltY - 0.017, r: beltR }, { y: beltY - 0.019, r: beltR.map((w) => w - 0.004) }],
      () => BELTW, { hem: 0.004, hemShade: 0.75, mottle: 0.07, seed: 7 });
    if (O.belt.buckle) {
      for (const [x, y, w, h] of [[-0.017, 0, 0.006, 0.042], [0.017, 0, 0.006, 0.042], [0, 0.018, 0.04, 0.006], [0, -0.018, 0.04, 0.006], [0.004, 0, 0.026, 0.004]]) {
        solid('buckle', 0x6a655e, { at: [x, beltY + y, front + 0.002], size: [w, h, 0.005], weights: BELTW, shading: { mottle: 0.08 } });
      }
      solid('strap', O.belt.color, { at: [0.03, beltY - 0.045, front - 0.001], size: [0.024, 0.085, 0.004], tilt: 0.12, weights: [[J.hips, 1]], shading: { mottle: 0.07 } });
    }
  } else {
    // a hemp cord, twice round, knotted at the left front with its two ends hanging
    const R = 0.0055;
    const rope = [];
    for (let k = 0; k <= 6; k++) {
      const th = -Math.PI / 2 + (k / 6) * Math.PI;
      rope.push({ y: beltY + R * Math.sin(th), r: beltR.map((w) => w - 0.008 + R * Math.cos(th)) });
    }
    loft('cord', O.belt.color, 0.9, rope, () => BELTW, { hem: 0, crease: 0.5, mottle: 0.04, seed: 7 },
      (x, y, z) => 0.82 + 0.18 * (0.5 + 0.5 * Math.cos(2 * Math.PI * (Math.atan2(x, z - cz) * 9 + y / 0.004))));
    const ka = 0.55, kb = Math.round((ka / (Math.PI * 2)) * BINS);
    const kr = beltR[kb] - 0.002;
    const kx = Math.sin(ka) * kr, kz = cz + Math.cos(ka) * kr;
    solid('knot', O.belt.color, { kind: 'ellipsoid', at: [kx, beltY, kz + 0.004], size: [0.011, 0.01, 0.008], turn: ka, weights: [[J.hips, 1]], shading: { crease: 0.7 } });
    tube('cord-end0', O.belt.color, [[kx - 0.004, beltY - 0.006, kz + 0.008], [kx - 0.008, beltY - 0.06, kz + 0.012], [kx - 0.006, beltY - 0.12, kz + 0.01]], 0.0045, [[J.hips, 1]]);
    tube('cord-end1', O.belt.color, [[kx + 0.004, beltY - 0.006, kz + 0.008], [kx + 0.01, beltY - 0.05, kz + 0.011], [kx + 0.012, beltY - 0.095, kz + 0.008]], 0.0045, [[J.hips, 1]]);
  }
  if (O.belt.pouch) {
    const a = 1.05, bb = Math.round((a / (Math.PI * 2)) * BINS);
    const r = beltR[bb] + 0.024;
    const pAt = [Math.sin(a) * r, beltY - 0.07, cz + Math.cos(a) * r];
    solid('pouch', 0x6e4129, { kind: 'ellipsoid', at: pAt, size: [0.042, 0.056, 0.022], turn: a, weights: [[J.hips, 1]], purse: true, shading: { mottle: 0.08, crease: 1.4 } });
    // its drawstring, wound round the pinched mouth and knotted, the two ends hanging
    const sy = pAt[1] + 0.056 * Math.cos(0.62);
    const ring = Array.from({ length: 9 }, (_, q) => { const ph = (q / 8) * Math.PI * 2; const rx = 0.042 * 0.62, rz = 0.022 * 0.62; return [pAt[0] + (Math.cos(ph) * rx) * Math.cos(a) + Math.sin(ph) * rz * Math.sin(a), sy, pAt[2] - (Math.cos(ph) * rx) * Math.sin(a) + Math.sin(ph) * rz * Math.cos(a)]; });
    tube('pouch-string', 0x3a2416, ring, 0.0022, [[J.hips, 1]]);
    const out = [Math.sin(a), 0, Math.cos(a)];
    tube('pouch-string-end', 0x3a2416, [[pAt[0] + out[0] * 0.012, sy, pAt[2] + out[2] * 0.012], [pAt[0] + out[0] * 0.016 + 0.004, sy - 0.03, pAt[2] + out[2] * 0.017], [pAt[0] + out[0] * 0.014 + 0.007, sy - 0.05, pAt[2] + out[2] * 0.015]], 0.0018, [[J.hips, 1]]);
    solid('pouch-loop', O.belt.color, { at: [Math.sin(a) * (r - 0.012), beltY - 0.012, cz + Math.cos(a) * (r - 0.012)], size: [0.014, 0.04, 0.006], turn: a, weights: [[J.hips, 1]] });
  }
  if (O.belt.knife) {
    // a knife in a leather sheath on his right hip (side 0, −x), its wooden hilt up
    const a = -1.15, bb = (Math.round((a / (Math.PI * 2)) * BINS) % BINS + BINS) % BINS;
    const r = beltR[bb] + 0.012;
    const at = (dy, out = 0) => [Math.sin(a) * (r + out), beltY + dy, cz + Math.cos(a) * (r + out)];
    solid('sheath', 0x3e2418, { at: at(-0.095), size: [0.032, 0.15, 0.014], turn: a, tilt: 0.1, weights: [[J.hips, 1]], shading: { mottle: 0.06 } });
    solid('hilt', 0x7a5634, { kind: 'ellipsoid', at: at(0.012, 0.003), size: [0.011, 0.04, 0.009], turn: a, weights: [[J.hips, 1]], shading: { mottle: 0.05 } });
  }

  // ---- the hood, worn down: a capelet over the shoulders, its round hem hanging in soft folds, and the hood
  // itself lying gathered about the neck, heavier at the back, its short point hanging between the shoulders ----
  if (O.hood) {
    const small = O.hood.small ? 0.72 : 1;
    const capeTop = neckY - 0.012;
    // the capelet's hem cut as a smooth curve (lower at the back than the front); its waves come from the folds
    // it hangs in, not from a ragged cut
    const capeFold = foldSet(41, 10, { drift: 0.35 });
    const capeDrop = (ang) => (0.165 + 0.012 * Math.cos(ang - Math.PI) * 0.5 + 0.006 * Math.sin(ang * 2 + 0.4)) * small;
    const fCape = (i) => {
      const [x, y, z] = P(i);
      const ang = Math.atan2(x, z - cz);
      const crest = 0.007 * small * (capeFold(ang, 1) + 0.2); // a crest hangs a little lower than a valley
      const lower = isArm(i) ? y - (shoulderY - 0.11 * small - crest * 0.6) : y - (shoulderY - capeDrop(ang) - crest);
      return Math.min(capeTop - y, lower);
    };
    const CAPE = 0.016; // how far the capelet lies outside the tunic
    shell('cape', O.hood.color, 0.95, fCape, (i) => (isArm(i) ? sleeveOff(P(i)[1]) : trunkOff(P(i)[1])) + CAPE, {
      smooth: 8, extra: { where: isArm, iters: 10 },
      shape: hangShape(CAPE, true),
      after: (i) => {
        const [x, y, z] = P(i);
        const ang = Math.atan2(x, z - cz);
        const down = clamp01((capeTop - 0.03 - y) / 0.13); // the folds open out toward the hem
        return Math.pow(down, 1.1) * 0.019 * small * capeFold(ang, down) + down * down * 0.004;
      },
      lip: 0.0042,
      shading: { hem: 0.012, seed: 8, mottle: 0.035 },
    });
    // the hood's face opening, lying about the neck as a soft fallen collar: low and thin at the throat, fuller
    // round the sides and the back where the hood's bag falls away behind; crumpled in a few loose folds
    const neckG = girth(capeTop - 0.02, capeTop + 0.02);
    const rollFold = foldSet(43, 7, { drift: 0.9, depthVar: 0.8 });
    const hoodRings = [];
    const ROLL = 10;
    for (let k = 0; k < ROLL; k++) {
      const t = k / (ROLL - 1);
      const s = Math.pow(Math.sin(t * Math.PI), 0.75);
      hoodRings.push({
        y: capeTop - 0.028 + 0.066 * t * (0.8 + 0.2 * small),
        r: Array.from(neckG, (w, b) => {
          const a = angleOf(b);
          const back = Math.max(0, -Math.cos(a)), front = Math.max(0, Math.cos(a));
          const bulk = 0.006 + 0.03 * small * Math.pow(back, 1.3) + 0.012 * (1 - front) * (1 - back);
          return w + 0.022 + 0.014 * Math.pow(front, 1.6) + s * (bulk + 0.0075 * (rollFold(a, t) + 0.25) * (0.5 + back));
        }),
        // (in front it falls lower, open at the throat, lying out on the chest; behind, it sags under the bag's weight)
        dy: (a) => -0.026 * Math.pow(Math.max(0, -Math.cos(a)), 2) * (1 - 0.5 * t) - (0.022 + 0.01 * t) * Math.pow(Math.max(0, Math.cos(a)), 1.6),
      });
    }
    loft('hood', O.hood.color, 0.95, hoodRings, (t) => [[J.chest, 0.8 - 0.35 * t], [J.head, 0.2 + 0.35 * t]], { hem: 0.01, seed: 9, crease: 0.7, mottle: 0.035 });
    // the hood's bag, fallen down the back: a soft flattened pouch of cloth lying on the capelet, wide under the
    // collar and narrowing to the hood's point between the shoulder blades, its folds running down toward the point
    const bagTop = capeTop - 0.004, bagTip = capeTop - 0.235 * small, bagW = 0.112 * small;
    const fBag = (i) => {
      if (isArm(i)) return NO;
      const [x, y, z] = P(i);
      if (z > cz - 0.015 || N[i * 3 + 2] > -0.3) return NO; // the back only (never over the top of the shoulders)
      const t = clamp01((bagTop - y) / (bagTop - bagTip));
      const hw = bagW * Math.pow(1 - t, 0.55) * (1 + 0.12 * Math.sin(t * Math.PI));
      return Math.min(hw - Math.abs(x - 0.008 * t), bagTop - y, y - bagTip);
    };
    const bagFold = foldSet(47, 6, { drift: 0.4, depthVar: 0.7 });
    const dome = (i) => {
      const f = fBag(i);
      const y = P(i)[1];
      const t = clamp01((bagTop - y) / (bagTop - bagTip));
      return 0.03 * small * Math.sqrt(clamp01(f / 0.05)) * (1 - 0.5 * t);
    };
    const BAG = CAPE + 0.006;
    shell('hood-bag', O.hood.color, 0.95, fBag, (i) => trunkOff(P(i)[1]) + BAG + dome(i), {
      smooth: 6,
      shape: hangShape((i) => BAG + dome(i), true),
      after: (i) => {
        const [x, y] = P(i);
        const t = clamp01((bagTop - y) / (bagTop - bagTip));
        const phi = Math.atan2(x, y - bagTip + 0.02); // the folds fan out from the point
        return 0.0055 * small * Math.sin(Math.PI * Math.min(1, t * 1.6)) * bagFold(phi * 5, t);
      },
      lip: 0.004,
      shading: { hem: 0.01, seed: 10, mottle: 0.035, crease: 0.8 },
    });
  }
  // ---- a straw hat: a rounded crown and a broad, slightly drooping brim, plaited in rows ----
  if (O.hat?.kind === 'straw') {
    const headOnly = (i) => isHead(i);
    const y0 = eyeY + 0.07; // where the brim sits: across the forehead, above the brows
    const headR = girth(y0 - 0.012, y0 + 0.012, { cz: hcz, only: headOnly });
    const base = Array.from(headR, (w) => w + 0.024); // over the hair
    const top = headTop + 0.045;
    const crown = [];
    const CK = 11;
    for (let k = 0; k < CK; k++) {
      const t = k / (CK - 1);
      const th = t * (Math.PI / 2);
      crown.push({ y: y0 + (top - y0) * Math.pow(Math.sin(th), 0.7), cz: hcz, r: base.map((w) => Math.max(0.0005, w * Math.pow(Math.cos(th), 0.45) * (1 - 0.06 * t))) });
    }
    const plaitY = (x, y, z) => 0.84 + 0.16 * (0.5 + 0.5 * Math.cos((2 * Math.PI * y) / 0.0075)) * (0.9 + 0.1 * Math.sin(Math.atan2(x, z - hcz) * 40));
    loft('hat-crown', O.hat.color, 0.85, crown, () => [[J.head, 1]], { hem: 0, crease: 0.3, mottle: 0.05, seed: 14 }, plaitY);
    // the band round the crown's foot
    loft('hat-band', O.hat.band, 0.8, [0, 1, 2, 3].map((k) => ({ y: y0 + 0.004 + 0.008 * k, cz: hcz, r: base.map((w) => w + 0.0025 - (k === 0 || k === 3 ? 0.0012 : 0)) })), () => [[J.head, 1]], { hem: 0, mottle: 0.04, seed: 15 });
    // the brim: from the crown's foot out, drooping a little to its edge, the edge rolled
    const brim = [];
    const BK = 9, wide = 0.105;
    for (let k = 0; k < BK; k++) {
      const t = k / (BK - 1);
      brim.push({ y: y0 - 0.002 - 0.018 * Math.pow(t, 1.6), cz: hcz, r: base.map((w, b) => w - 0.002 + wide * t * (1 + 0.04 * Math.sin(angleOf(b) * 3 + 1))) });
    }
    const edge = brim[BK - 1];
    brim.push({ y: edge.y - 0.005, cz: hcz, r: edge.r.map((w) => w + 0.002) });
    brim.push({ y: edge.y - 0.008, cz: hcz, r: edge.r.map((w) => w - 0.004) });
    const plaitR = (x, y, z) => 0.84 + 0.16 * (0.5 + 0.5 * Math.cos((2 * Math.PI * Math.hypot(x, z - hcz)) / 0.0085));
    loft('hat-brim', O.hat.color, 0.85, brim, () => [[J.head, 1]], { hem: 0, crease: 0.3, mottle: 0.05, seed: 16 }, plaitR);
  }

  // ---- a linen coif: a close cap over the hair and the ears, tied under the chin ----
  let noHair = false;
  // the egg a coif stands out to at the sides: wide enough to hold the ears, centred on the head over them
  let earX = 0;
  for (let i = 0; i < NV; i++) if (onBody[i] && isHead(i) && Math.abs(G[i * 3 + 1] - (jawY + 0.03)) < 0.03) earX = Math.max(earX, Math.abs(G[i * 3]));
  const coifEgg = { rx: earX + 0.008, cy: jawY + 0.03, ry: headTop + 0.02 - (jawY + 0.03), cz: hcz - 0.01, rz: (hz1 - hz0) / 2 + 0.012 };
  if (O.coif) {
    noHair = true; // the hair is under it
    shell('coif', O.coif.color, 0.9, fCoif, (i) => {
      const y = P(i)[1];
      return 0.009 + 0.009 * clamp01((y - eyeY) / 0.07); // full over the crown (the hair under it), easy over the ears
    }, {
      smooth: 10, taubin: 8,
      // linen does not follow an ear: at the sides of the head it stands out to a smooth egg round the head that
      // holds the ears (blended in from the temples), as a coif bells out over them
      shape: (i, x, y, z) => {
        const w = smooth01((Math.abs(x) - 0.035) / 0.03) * smooth01((headTop - 0.02 - y) / 0.04 + 1) ;
        if (w <= 0) return null;
        const dx = x / coifEgg.rx, dy = (y - coifEgg.cy) / coifEgg.ry, dz = (z - coifEgg.cz) / coifEgg.rz;
        const k = Math.hypot(dx, dy, dz);
        if (k >= 1) return null;
        const t = w * (1 / k - 1); // out to the egg's surface, by w
        return [x * (1 + t), coifEgg.cy + (y - coifEgg.cy) * (1 + t), coifEgg.cz + (z - coifEgg.cz) * (1 + t)];
      },
      // a seam along the crown, front to back, and a row of stitching along the face
      toneAt: (x, y) => (Math.abs(x) < 0.0022 && y > eyeY + 0.06 ? 0.8 : 1),
      shading: { hem: 0.01, hemShade: 0.82, seed: 17, mottle: 0.02, crease: 0.6 },
    });
    // its ties: from the coif's foot below each ear, down under the jaw, knotted under the chin to one side
    let hw = 0;
    const tieY = jawY - 0.035;
    for (let i = 0; i < NV; i++) if (onBody[i] && isHead(i) && Math.abs(G[i * 3 + 1] - tieY) < 0.01 && Math.abs(G[i * 3 + 2] - (hcz - 0.005)) < 0.02) hw = Math.max(hw, Math.abs(G[i * 3]));
    const knot = [0.012, chin.y - 0.03, chin.z - 0.03];
    for (const side of [-1, 1]) {
      tube(side < 0 ? 'tie0' : 'tie1', O.coif.color, [[side * (hw + 0.004), tieY + 0.004, hcz - 0.004], [side * (hw - 0.006), tieY - 0.03, hcz + 0.012], [side * 0.025 + 0.006, chin.y - 0.028, chin.z - 0.045], knot], 0.0032, [[J.head, 1]]);
    }
    tube('tie-end', O.coif.color, [knot, [knot[0] + 0.006, knot[1] - 0.025, knot[2] + 0.002], [knot[0] + 0.004, knot[1] - 0.045, knot[2] - 0.002]], 0.003, [[J.head, 0.6], [J.chest, 0.4]]);
  }

  // ---- the shoes: each lofted heel to toe round the foot (a foot's toes are not a shoe's), with a sole of its
  // own under it — darker, standing out a few millimetres all round, so the foot reads as shod ----
  const shoe = (side) => {
    const footJ = side ? J.foot1 : J.foot0, shinJ = side ? J.shin1 : J.shin0;
    const sign = side ? 1 : -1;
    const vs = [];
    for (let i = 0; i < NV; i++) if (onBody[i] && !isArm(i) && share(i, LEG) > 0.5 && Math.sign(G[i * 3]) === sign && G[i * 3 + 1] < shoeTop + 0.01) vs.push(i);
    const byZ = [...vs].sort((a, b) => G[a * 3 + 2] - G[b * 3 + 2]);
    const mean = (list) => list.reduce((m, i) => [m[0] + G[i * 3] / list.length, m[1] + G[i * 3 + 2] / list.length], [0, 0]);
    const n10 = Math.max(5, Math.floor(byZ.length * 0.08));
    const heel = mean(byZ.slice(0, n10)), toe = mean(byZ.slice(-n10));
    let fx = toe[0] - heel[0], fz = toe[1] - heel[1];
    const fl = Math.hypot(fx, fz); fx /= fl; fz /= fl;
    const lx = fz, lz = -fx; // across the foot
    const S = (i) => (G[i * 3] - heel[0]) * fx + (G[i * 3 + 2] - heel[1]) * fz;
    const U = (i) => (G[i * 3] - heel[0]) * lx + (G[i * 3 + 2] - heel[1]) * lz;
    let smin = Infinity, smax = -Infinity;
    for (const i of vs) { smin = Math.min(smin, S(i)); smax = Math.max(smax, S(i)); }
    const K = 18, A = 32;
    const rings = [];
    const hullOf = (pts) => {
      pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const crossZ = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
      const lo = [], hi = [];
      for (const p of pts) { while (lo.length >= 2 && crossZ(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (let k2 = pts.length - 1; k2 >= 0; k2--) { const p = pts[k2]; while (hi.length >= 2 && crossZ(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
      return lo.slice(0, -1).concat(hi.slice(0, -1));
    };
    const rayHull = (hull, dx, dy) => {
      let best = 0;
      for (let e = 0; e < hull.length; e++) {
        const p = hull[e], q = hull[(e + 1) % hull.length];
        const ex = q[0] - p[0], ey = q[1] - p[1];
        const den = dx * ey - dy * ex;
        if (Math.abs(den) < 1e-12) continue;
        const t = (p[0] * ey - p[1] * ex) / den, u = (p[0] * dy - p[1] * dx) / den;
        if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.max(best, t);
      }
      return best;
    };
    for (let k = 0; k < K; k++) {
      const sk = smin + 0.004 + (smax - smin - 0.008) * (k / (K - 1));
      const band = vs.filter((i) => Math.abs(S(i) - sk) < (smax - smin) / (K - 1) * 0.9 + 0.004);
      let u0 = Infinity, u1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const i of band) { u0 = Math.min(u0, U(i)); u1 = Math.max(u1, U(i)); y0 = Math.min(y0, G[i * 3 + 1]); y1 = Math.max(y1, G[i * 3 + 1]); }
      const uc = (u0 + u1) / 2, yc = Math.max(0.025, (y0 + Math.min(y1, shoeTop)) / 2);
      // the slice's outline: the convex hull of the foot's points there (it closes over the gaps between the toes)
      const hull = hullOf(band.map((i) => [U(i) - uc, Math.min(G[i * 3 + 1], shoeTop) - yc]));
      const rr = [];
      for (let bb = 0; bb < A; bb++) { const ang = (bb / A) * Math.PI * 2; rr.push(rayHull(hull, Math.cos(ang), Math.sin(ang)) + 0.006); }
      const med = [...rr].sort((p, q) => p - q)[A >> 1];
      for (let bb = 0; bb < A; bb++) rr[bb] = Math.min(rr[bb], med * 1.35);
      rings.push({ sk, uc, yc, rr, few: band.length < 24 });
    }
    for (let k = 0; k < K; k++) if (rings[k].few) {
      const near = rings.slice(k < K / 2 ? k + 1 : 0, k < K / 2 ? K : k).filter((r) => !r.few);
      const donor = k < K / 2 ? near[0] : near[near.length - 1];
      if (donor) Object.assign(rings[k], { uc: donor.uc, yc: donor.yc, rr: donor.rr.map((r) => r * 0.92) });
    }
    // leather is smooth: each outline smoothed round itself and along the foot, and the toe made a rounded box
    // (no toes show through a shoe)
    for (let pass = 0; pass < 3; pass++) for (const ring of rings) ring.rr = ring.rr.map((r, b) => (ring.rr[(b + A - 1) % A] + 2 * r + ring.rr[(b + 1) % A]) / 4);
    for (let pass = 0; pass < 2; pass++) {
      const was = rings.map((r) => ({ rr: r.rr.slice(), uc: r.uc, yc: r.yc }));
      for (let k = 1; k + 1 < K; k++) {
        rings[k].rr = rings[k].rr.map((r, b) => (was[k - 1].rr[b] + 2 * r + was[k + 1].rr[b]) / 4);
        rings[k].uc = (was[k - 1].uc + 2 * was[k].uc + was[k + 1].uc) / 4;
      }
    }
    const Pv = [], UVv = [], W = [], fs2 = [];
    const ringPts = (ring, scale = 1, ds = 0) => {
      const base = Pv.length / 3;
      for (let b = 0; b <= A; b++) {
        const a = (b / A) * Math.PI * 2;
        const rr = ring.rr[b % A] * scale;
        const u = ring.uc + Math.cos(a) * rr;
        let y = ring.yc + Math.sin(a) * rr;
        y = Math.max(y, 0.004); // the upper stops on the sole
        const sk = ring.sk + ds;
        Pv.push(heel[0] + fx * sk + lx * u, y, heel[1] + fz * sk + lz * u);
        UVv.push(b / A, sk * 6);
        const wShin = Math.max(0, Math.min(1, (y - (rig.ankle - 0.005)) / 0.04)) * 0.55 * Math.max(0, 1 - (sk - smin) / ((smax - smin) * 0.5));
        W.push([[footJ, 1 - wShin], [shinJ, wShin]].filter(([, w]) => w > 1e-4));
      }
      return base;
    };
    const starts = [];
    starts.push(ringPts(rings[0], 0.7, -0.006)); // a rounded heel and toe: a smaller ring a little beyond each end
    for (const ring of rings) starts.push(ringPts(ring));
    starts.push(ringPts(rings[K - 1], 0.72, 0.012));
    for (let k = 0; k + 1 < starts.length; k++) for (let b = 0; b < A; b++) {
      const a0 = starts[k] + b, a1 = a0 + 1, c0 = starts[k + 1] + b, c1 = c0 + 1;
      fs2.push({ v: [a0, a1, c1, c0], t: [a0, a1, c1, c0] });
    }
    for (const [k, ds] of [[0, -0.01], [starts.length - 1, 0.019]]) {
      const ring = k === 0 ? rings[0] : rings[K - 1];
      const c = Pv.length / 3;
      const sk = ring.sk + ds;
      Pv.push(heel[0] + fx * sk + lx * ring.uc, Math.max(0.012, ring.yc - 0.004), heel[1] + fz * sk + lz * ring.uc);
      UVv.push(0.5, sk * 6);
      W.push([[footJ, 1]]);
      for (let b = 0; b < A; b++) {
        const a0 = starts[k] + b, a1 = a0 + 1;
        fs2.push(k === 0 ? { v: [a1, a0, c] , t: [a1, a0, c] } : { v: [a0, a1, c], t: [a0, a1, c] });
      }
    }
    const part = makePart(side ? 'shoe1' : 'shoe0', 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs2, (i) => W[i]);
    part.color = O.shoes.color; part.rough = 0.65; part.double = true;
    part.shading = { hem: 0.004, hemShade: 0.8, crease: 0.6, seed: 5 + side, mottle: 0.05 };
    // a seam over the toe and round the vamp, a shade darker (a turnshoe's stitching)
    const toeS = smin + (smax - smin) * 0.55;
    part.toneAt = (x, y, z) => {
      const s = (x - heel[0]) * fx + (z - heel[1]) * fz, u = (x - heel[0]) * lx + (z - heel[1]) * lz;
      const vamp = Math.abs(s - toeS) < 0.004 && y > 0.03 ? 0.78 : 1;
      const crest = 1 + 0.06 * clamp01((y - 0.03) / 0.04) * clamp01((s - toeS) / 0.05); // the toe cap catches a little light
      return vamp * crest * (Math.abs(u - (rings[K >> 1].uc)) < 0.003 && s > toeS && y > 0.04 ? 0.85 : 1);
    };

    // the sole: the footprint (the convex hull of the foot's underside), let out a few millimetres and stood
    // under the upper, its edge rounded
    const under = vs.filter((i) => G[i * 3 + 1] < 0.035).map((i) => [S(i), U(i)]);
    const fp = hullOf(under);
    // resampled evenly round its edge
    const per = [];
    let L = 0;
    for (let e = 0; e < fp.length; e++) { const p = fp[e], q = fp[(e + 1) % fp.length]; per.push(L); L += Math.hypot(q[0] - p[0], q[1] - p[1]); }
    const M = 48, out = [];
    for (let m = 0; m < M; m++) {
      const d = (m / M) * L;
      let e = 0; while (e + 1 < fp.length && per[e + 1] <= d) e++;
      const p = fp[e], q = fp[(e + 1) % fp.length];
      const seg = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, t = (d - per[e]) / seg;
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
    let cs = 0, cu = 0; for (const [s, u] of out) { cs += s / M; cu += u / M; }
    // smoothed round (the hull's corners are a toe's knuckles, not a sole's)
    for (let pass = 0; pass < 4; pass++) {
      const was = out.map((p) => p.slice());
      for (let m = 0; m < M; m++) for (let c = 0; c < 2; c++) out[m][c] = (was[(m + M - 1) % M][c] + 2 * was[m][c] + was[(m + 1) % M][c]) / 4;
    }
    const at = (s, u, y, grow) => {
      const ds = s - cs, du = u - cu, l = Math.hypot(ds, du) || 1;
      const S2 = s + (ds / l) * grow, U2 = u + (du / l) * grow;
      return [heel[0] + fx * S2 + lx * U2, y, heel[1] + fz * S2 + lz * U2];
    };
    const layers = [[-0.003, 0.006], [0.0, 0.009], [0.012, 0.009], [0.016, 0.004]]; // [y, how far it stands out]
    const sv = [], suv = [], sfs = [], sw = [];
    layers.forEach(([y, grow], k) => { for (let m = 0; m <= M; m++) { sv.push(...at(...out[m % M], y, grow)); suv.push(m / M, k / 3); sw.push([[footJ, 1]]); } });
    for (let k = 0; k + 1 < layers.length; k++) for (let m = 0; m < M; m++) {
      const a0 = k * (M + 1) + m, a1 = a0 + 1, c0 = a0 + M + 1, c1 = c0 + 1;
      sfs.push({ v: [a0, c0, c1, a1], t: [a0, c0, c1, a1] });
    }
    const c = sv.length / 3;
    sv.push(heel[0] + fx * cs + lx * cu, -0.003, heel[1] + fz * cs + lz * cu); suv.push(0.5, 0.5); sw.push([[footJ, 1]]);
    for (let m = 0; m < M; m++) sfs.push({ v: [m + 1, m, c], t: [m + 1, m, c] });
    const sole = makePart(side ? 'sole1' : 'sole0', 'cloth', new Float64Array(sv), new Float64Array(suv), sfs, (i) => sw[i]);
    sole.color = O.shoes.sole; sole.rough = 0.8; sole.double = true;
    sole.shading = { hem: 0, crease: 0.2, seed: 18 + side, mottle: 0.03 };
    sole.toneAt = (x, y) => (y > 0.0135 ? 1.08 : 1); // the welt's top edge a shade lighter: a line between sole and upper
  };
  shoe(0);
  shoe(1);

  // ---- about each leg: the boots' turned-down cuffs, the shoes' toggle straps, the leg wraps ----
  for (const side of [0, 1]) {
    const sign = side ? 1 : -1;
    const shinJ = side ? J.shin1 : J.shin0, footJ = side ? J.foot1 : J.foot0;
    const isThisLeg = (i) => share(i, LEG) > 0.5 && Math.sign(G[i * 3]) === sign;
    if (boots) {
      const [mx, mz] = middleOf(bootTop, isThisLeg, 0.02);
      const legR = girth(bootTop - 0.04, bootTop + 0.01, { cx: mx, cz: mz, only: isThisLeg });
      const cuff = [];
      for (let k = 0; k < 6; k++) {
        const t = k / 5;
        cuff.push({ y: bootTop + 0.008 - 0.045 * t, cx: mx, cz: mz, r: Array.from(legR, (w, b) => w + 0.013 + 0.007 * Math.sin(t * Math.PI * 0.9) + 0.004 * t + 0.0015 * Math.sin(angleOf(b) * 5 + side)) });
      }
      loft(side ? 'cuff1' : 'cuff0', O.shoes.color, 0.7, cuff, () => [[shinJ, 1]], { hem: 0.005, hemShade: 0.75, seed: 11 + side, mottle: 0.05 });
    }
    if (O.shoes.strap) {
      // a leather strap round the ankle, closed with a wooden toggle on the outside
      const y = rig.ankle + 0.028;
      const [mx, mz] = middleOf(y, isThisLeg, 0.012);
      const ring = limbGirth(y, isThisLeg, mx, mz, 0.012);
      const rr = (d) => Array.from(ring, (w) => w + 0.0105 + d);
      loft(side ? 'strap1' : 'strap0', O.shoes.color, 0.6, [{ y: y + 0.008, cx: mx, cz: mz, r: rr(-0.002) }, { y: y + 0.007, cx: mx, cz: mz, r: rr(0) }, { y: y - 0.007, cx: mx, cz: mz, r: rr(0) }, { y: y - 0.008, cx: mx, cz: mz, r: rr(-0.002) }],
        () => [[footJ, 0.6], [shinJ, 0.4]], { hem: 0.003, hemShade: 0.7, seed: 21 + side, mottle: 0.05 }, () => 0.82);
      const a = side ? Math.PI / 2 : -Math.PI / 2, bb = (Math.round((a / (Math.PI * 2)) * BINS) % BINS + BINS) % BINS;
      const r = ring[bb] + 0.0145;
      solid(side ? 'toggle1' : 'toggle0', 0x8a6a42, { kind: 'ellipsoid', at: [mx + Math.sin(a) * r, y, mz + Math.cos(a) * r], size: [0.004, 0.012, 0.004], turn: a, weights: [[footJ, 0.6], [shinJ, 0.4]], shading: { mottle: 0.04 } });
    }
    if (O.wraps) {
      // wool bands wound spirally from the shoe to below the knee, over the hose
      const y0 = shoeTop - 0.004, y1 = kneeY - 0.045;
      const WK = 26, pitch = 0.034;
      const wraps = [];
      for (let k = 0; k < WK; k++) {
        const t = k / (WK - 1);
        const y = y0 + (y1 - y0) * t;
        const [mx, mz] = middleOf(y, isThisLeg, 0.015);
        const legR = limbGirth(y, isThisLeg, mx, mz);
        const taper = k === 0 || k === WK - 1 ? -0.003 : 0;
        wraps.push({ y, cx: mx, cz: mz, r: Array.from(legR, (w, b) => {
          const turn = ((y - y0) / pitch + (sign * angleOf(b)) / (Math.PI * 2)) % 1;
          return w + 0.0072 + taper + 0.0018 * Math.sin(Math.PI * turn); // each turn of the band a soft ridge
        }) });
      }
      const mids = new Map(); // the leg's middle by height, worked out once a couple of millimetres
      const groove = (x, y, z) => {
        const key = Math.round(y * 500);
        if (!mids.has(key)) mids.set(key, middleOf(key / 500, isThisLeg, 0.03));
        const [mx, mz] = mids.get(key);
        const a = Math.atan2(x - mx, z - mz);
        const turn = (((y - y0) / pitch + (sign * a) / (Math.PI * 2)) % 1 + 1) % 1;
        return 0.74 + 0.26 * Math.sin(Math.PI * turn); // darker where one turn laps over the next
      };
      loft(side ? 'wrap1' : 'wrap0', O.wraps.color, 0.95, wraps, () => [[shinJ, 1]], { hem: 0.006, seed: 23 + side, mottle: 0.04, crease: 0.4 }, groove);
    }
  }

  // ---- the body's faces hidden under it all (pulled in a little from each garment's edge) ----
  const inShirt = (i, m = 0) => fShirt(i) > m;
  const inCoif = (i, m = 0) => fCoif(i) > m;
  const hidden = new Set();
  faces.forEach((f, k) => {
    if (f.v.every((i) => inTunic(i, 0.012) || inShirt(i, 0.01) || inHose(i, 0.008) || inBoot(i, 0.006) || inCoif(i, 0.012))) hidden.add(k);
  });
  return { hidden, noHair };
}
