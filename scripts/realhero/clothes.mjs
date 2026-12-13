// The hero's clothes, grown off his own body (the body as posed and shrunk to
// the game's scale by build.mjs). A peasant of the time, in the old figure's
// colours (playerMesh.js): a wool tunic, its skirt to the knee, belted at the
// waist; hose (and the braies under them) to the boot tops; turned-down
// boots; a woad hood worn down about the shoulders.
//
// Most of it is the body's own surface pushed out along its normals, so it is
// skinned with the body's own weights and moves exactly as he does. The
// skirt, the belt and the hood's rolled cowl are lofted rings round him. The
// body's faces under the clothes are hidden (returned as `hidden`), so no
// skin pokes through and the triangles are not drawn twice.
import * as THREE from 'three';

const TUNIC = 0x8f7659; // humble, patched wool (a shade under the old figure's, for the light of the standard shader)
const HOSE = 0x584a3a;
const BOOT = 0x3a2d23;
const LEATHER = 0x5e3322;
const COWL = 0x45596a; // woad-blue

export function dressBody({ G, faces, NV, VJ, jointIndex, GJ, rig, H, normalsOf, makePart, UV }) {
  const P = (i) => [G[i * 3], G[i * 3 + 1], G[i * 3 + 2]];
  const onBody = new Uint8Array(NV);
  for (const f of faces) for (const i of f.v) onBody[i] = 1;
  const N = normalsOf(G, faces, NV);
  const J = jointIndex;
  const top = (i) => VJ[i][0][0]; // the joint a vertex rides most
  const share = (i, joints) => VJ[i].reduce((t, [j, w]) => t + (joints.includes(j) ? w : 0), 0);
  const ARM = [J.upper0, J.fore0, J.upper1, J.fore1, J.grip];
  const LEG = [J.thigh0, J.shin0, J.foot0, J.thigh1, J.shin1, J.foot1];
  const isArm = (i) => share(i, ARM) > 0.5;

  // landmarks
  const neckY = H + rig.spine + rig.neck; // the base of the neck
  const shoulderY = H + rig.spine + rig.shoulderY;
  const beltY = H + rig.spine + 0.035; // the belt sits a little above the spine's pivot
  const kneeY = H - rig.thigh;
  const hemY = kneeY + 0.03; // the skirt to just above the knee
  const bootTop = rig.ankle + 0.15;
  const wristY = GJ['wrist.L'].head.y;
  const sleeveEnd = wristY + 0.025;

  const cz = (() => { let s = 0, n = 0; for (let i = 0; i < NV; i++) { const [x, y, z] = P(i); if (onBody[i] && !isArm(i) && Math.abs(y - beltY) < 0.03) { s += z; n++; } } return s / n; })();
  // ---- each garment as a value on the body's vertices: positive inside, the edge where it is 0 ----
  // (the faces across an edge are cut along it, so every hem is a clean line, not the mesh's stair)
  const NO = -1;
  const fTunic = (i) => {
    const [, y, z] = P(i);
    const scoop = 0.028 + 0.027 * Math.max(0, Math.min(1, (z - cz) / 0.06)); // round at the back, scooped a little at the front
    const neck = neckY - scoop - y;
    if (isArm(i)) return Math.min(neck, y - sleeveEnd);
    return Math.min(neck, y - (beltY - 0.012)); // its hem tucked out of sight under the belt
  };
  const fHose = (i) => (isArm(i) ? NO : Math.min(beltY + 0.01 - P(i)[1], P(i)[1] - (bootTop - 0.012)));
  const shoeTop = rig.ankle + 0.03; // the shoe proper (a loft, below) to a little over the ankle; the boot's shaft is a shell above
  const fBoot = (i) => (isArm(i) || share(i, LEG) < 0.5 ? NO : Math.min(bootTop + 0.004 - P(i)[1], P(i)[1] - (shoeTop - 0.035)));
  const fFoot = (i) => (isArm(i) || share(i, LEG) < 0.5 ? NO : shoeTop - P(i)[1]);
  const inTunic = (i, m = 0) => fTunic(i) > m;
  const inHose = (i, m = 0) => fHose(i) > m;
  const inBoot = (i, m = 0) => fBoot(i) > m || fFoot(i) > m;

  // a shell: the body's surface where f > 0, pushed out by off(i); faces across the edge are clipped at f = 0
  // the body's neighbours, for smoothing a garment's surface (cloth does not follow every muscle and toe)
  const nbr = Array.from({ length: NV }, () => new Set());
  for (const face of faces) for (let k = 0; k < face.v.length; k++) { const a = face.v[k], b = face.v[(k + 1) % face.v.length]; nbr[a].add(b); nbr[b].add(a); }
  const shell = (name, color, rough, f, off, { smooth = 0, sole = false, taubin = 0, extra = null, after = null, shading = {} } = {}) => {
    const S = [], NN = [], UVs = [], W = [];
    const vmap = new Map(); // body vertex → shell vertex
    const F = new Float64Array(NV);
    for (let i = 0; i < NV; i++) F[i] = f(i);
    // where the garment's surface stands: the body pushed out, then smoothed over the garment (and a little past its edge)
    const B = new Float64Array(NV * 3);
    for (let i = 0; i < NV; i++) { const o = off(i); for (let c = 0; c < 3; c++) B[i * 3 + c] = G[i * 3 + c] + N[i * 3 + c] * o; }
    const near = (i) => F[i] > -0.03;
    for (let it = 0; it < smooth; it++) {
      const B2 = B.slice();
      for (let i = 0; i < NV; i++) {
        if (!near(i) || !nbr[i].size) continue;
        let x = 0, y = 0, z = 0;
        for (const j of nbr[i]) { x += B[j * 3]; y += B[j * 3 + 1]; z += B[j * 3 + 2]; }
        const n = nbr[i].size;
        B2[i * 3] = B[i * 3] * 0.4 + (x / n) * 0.6; B2[i * 3 + 1] = B[i * 3 + 1] * 0.4 + (y / n) * 0.6; B2[i * 3 + 2] = B[i * 3 + 2] * 0.4 + (z / n) * 0.6;
      }
      B.set(B2);
    }
    // more smoothing where it is asked for (where: a test of the body vertex; iters)
    if (extra) for (let it = 0; it < extra.iters; it++) {
      const B2 = B.slice();
      for (let i = 0; i < NV; i++) {
        if (!near(i) || !nbr[i].size || !extra.where(i)) continue;
        let x = 0, y = 0, z = 0;
        for (const j of nbr[i]) { x += B[j * 3]; y += B[j * 3 + 1]; z += B[j * 3 + 2]; }
        const n = nbr[i].size;
        B2[i * 3] = B[i * 3] * 0.4 + (x / n) * 0.6; B2[i * 3 + 1] = B[i * 3 + 1] * 0.4 + (y / n) * 0.6; B2[i * 3 + 2] = B[i * 3 + 2] * 0.4 + (z / n) * 0.6;
      }
      B.set(B2);
    }
    // Taubin's smoothing (a step in, a step out): takes away the small shapes — the toes — and keeps the volume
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
    // a boot's sole stays flat on the ground, under the foot
    if (sole) for (let i = 0; i < NV; i++) if (near(i) && G[i * 3 + 1] < 0.03) B[i * 3 + 1] = Math.min(B[i * 3 + 1], G[i * 3 + 1] - 0.004, 0.006 + G[i * 3 + 1] * 0.5);
    // the garment shaded by its own (smoothed) surface, not the body's
    let SN = smooth || taubin || extra ? normalsOf(B, faces, NV) : N;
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
    const part = makePart(name, 'cloth', new Float64Array(S), new Float64Array(UVs), out, (k) => W[k], new Float64Array(NN));
    part.color = color; part.rough = rough; part.shading = shading;
    return part;
  };
  // the tunic hangs loose on the trunk, closer on the arms
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const elbowY = shoulderY - rig.upperArm;
  const trunkOff = (y) => {
    let o = 0.015 + 0.006 * clamp01((shoulderY - y) / 0.3);
    const u = (y - (beltY + 0.02)) / 0.075; // the cloth gathered by the belt hangs out over it, from the belt's top up
    if (u > 0 && u < 1) o += 0.012 * Math.sin(Math.PI * Math.pow(u, 0.6));
    return o;
  };
  const sleeveOff = (y) => 0.006 + 0.009 * clamp01((y - wristY) / (shoulderY - wristY));
  const sleeveCreases = (y) => {
    const e = Math.exp(-(((y - elbowY) / 0.05) ** 2));
    const c = Math.exp(-(((y - (sleeveEnd + 0.035)) / 0.03) ** 2));
    return e * 0.0032 * Math.sin(((y - elbowY) * 2 * Math.PI) / 0.03) + c * 0.0024 * Math.sin(((y - sleeveEnd) * 2 * Math.PI) / 0.02);
  };
  // the gathers of the blouse above the belt: shallow upright folds round him
  const gathers = (i) => {
    const [x, y, z] = P(i);
    const u = (y - (beltY + 0.02)) / 0.085;
    if (u <= 0 || u >= 1) return 0;
    const a = Math.atan2(x, z - cz);
    return 0.0028 * Math.sin(Math.PI * u) * (Math.sin(a * 14 + 0.6) + 0.5 * Math.sin(a * 23 + 2.1));
  };
  shell('tunic', TUNIC, 0.95, fTunic, (i) => (isArm(i) ? sleeveOff(P(i)[1]) : trunkOff(P(i)[1])), {
    smooth: 5, extra: { where: isArm, iters: 10 },
    after: (i) => (isArm(i) ? sleeveCreases(P(i)[1]) : gathers(i)),
    shading: { hem: 0.012, seed: 2 },
  });
  shell('hose', HOSE, 0.92, fHose, () => 0.0035, { smooth: 2, shading: { hem: 0.006, dirt: true, mottle: 0.04, seed: 3 } });
  // boots: the sole a little thicker than the upper
  shell('boots', BOOT, 0.7, fBoot, () => 0.012, { smooth: 4, shading: { hem: 0.004, hemShade: 0.75, dirt: true, seed: 4, mottle: 0.08 } });
  // the shoe itself, lofted heel to toe round the foot (a foot's toes are not a shoe's): each slice across the
  // foot the girth of the foot there, filled out between the toes, the sole flat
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
    for (let k = 0; k < K; k++) {
      const sk = smin + 0.004 + (smax - smin - 0.008) * (k / (K - 1));
      const band = vs.filter((i) => Math.abs(S(i) - sk) < (smax - smin) / (K - 1) * 0.9 + 0.004);
      let u0 = Infinity, u1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const i of band) { u0 = Math.min(u0, U(i)); u1 = Math.max(u1, U(i)); y0 = Math.min(y0, G[i * 3 + 1]); y1 = Math.max(y1, G[i * 3 + 1]); }
      const uc = (u0 + u1) / 2, yc = Math.max(0.025, (y0 + Math.min(y1, shoeTop)) / 2);
      // the slice's outline: the convex hull of the foot's points there (it closes over the gaps between the toes),
      // read along each angle from the slice's middle
      const pts = band.map((i) => [U(i) - uc, G[i * 3 + 1] - yc]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const crossZ = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
      const lo = [], hi = [];
      for (const p of pts) { while (lo.length >= 2 && crossZ(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (let k2 = pts.length - 1; k2 >= 0; k2--) { const p = pts[k2]; while (hi.length >= 2 && crossZ(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
      const hull = lo.slice(0, -1).concat(hi.slice(0, -1));
      const rr = [];
      for (let bb = 0; bb < A; bb++) {
        const ang = (bb / A) * Math.PI * 2, dx = Math.cos(ang), dy = Math.sin(ang);
        let best = 0;
        for (let e = 0; e < hull.length; e++) {
          const p = hull[e], q = hull[(e + 1) % hull.length];
          const ex = q[0] - p[0], ey = q[1] - p[1];
          const den = dx * ey - dy * ex;
          if (Math.abs(den) < 1e-12) continue;
          const t = (p[0] * ey - p[1] * ex) / den; // along the ray
          const u = (p[0] * dy - p[1] * dx) / den; // along the edge
          if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.max(best, t);
        }
        rr.push(best + 0.005);
      }
      // a slice with too few points (the very heel, the very toe) has no honest outline: it borrows its neighbour's
      const med = [...rr].sort((p, q) => p - q)[A >> 1];
      for (let bb = 0; bb < A; bb++) rr[bb] = Math.min(rr[bb], med * 1.35);
      rings.push({ sk, uc, yc, rr, few: band.length < 24 });
    }
    for (let k = 0; k < K; k++) if (rings[k].few) {
      const near = rings.slice(k < K / 2 ? k + 1 : 0, k < K / 2 ? K : k).filter((r) => !r.few);
      const donor = k < K / 2 ? near[0] : near[near.length - 1];
      if (donor) Object.assign(rings[k], { uc: donor.uc, yc: donor.yc, rr: donor.rr.map((r) => r * 0.92) });
    }
    const Pv = [], UVv = [], W = [], fs2 = [];
    const ringPts = (ring, scale = 1, ds = 0) => {
      const base = Pv.length / 3;
      for (let b = 0; b <= A; b++) {
        const a = (b / A) * Math.PI * 2;
        const rr = ring.rr[b % A] * scale;
        const u = ring.uc + Math.cos(a) * rr;
        let y = ring.yc + Math.sin(a) * rr;
        y = Math.max(y, -0.003); // the sole, flat
        const sk = ring.sk + ds;
        Pv.push(heel[0] + fx * sk + lx * u, y, heel[1] + fz * sk + lz * u);
        UVv.push(b / A, sk * 6);
        const wShin = Math.max(0, Math.min(1, (y - (rig.ankle - 0.005)) / 0.04)) * 0.55 * Math.max(0, 1 - (sk - smin) / ((smax - smin) * 0.5));
        W.push([[footJ, 1 - wShin], [shinJ, wShin]].filter(([, w]) => w > 1e-4));
      }
      return base;
    };
    const starts = [];
    // a rounded heel and toe: a smaller ring a little beyond each end, then a point
    starts.push(ringPts(rings[0], 0.7, -0.006));
    for (const ring of rings) starts.push(ringPts(ring));
    starts.push(ringPts(rings[K - 1], 0.65, 0.01));
    for (let k = 0; k + 1 < starts.length; k++) for (let b = 0; b < A; b++) {
      const a0 = starts[k] + b, a1 = a0 + 1, c0 = starts[k + 1] + b, c1 = c0 + 1;
      fs2.push({ v: [a0, a1, c1, c0], t: [a0, a1, c1, c0] });
    }
    // the caps
    for (const [k, ds] of [[0, -0.01], [starts.length - 1, 0.016]]) {
      const ring = k === 0 ? rings[0] : rings[K - 1];
      const c = Pv.length / 3;
      const sk = ring.sk + ds;
      Pv.push(heel[0] + fx * sk + lx * ring.uc, Math.max(0.01, ring.yc - 0.005), heel[1] + fz * sk + lz * ring.uc);
      UVv.push(0.5, sk * 6);
      W.push([[footJ, 1]]);
      for (let b = 0; b < A; b++) {
        const a0 = starts[k] + b, a1 = a0 + 1;
        fs2.push(k === 0 ? { v: [a1, a0, c], t: [a1, a0, c] } : { v: [a0, a1, c], t: [a0, a1, c] });
      }
    }
    const part = makePart(side ? 'shoe1' : 'shoe0', 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs2, (i) => W[i]);
    part.color = BOOT; part.rough = 0.7; part.double = true;
    part.shading = { hem: 0.003, dirt: true, sole: true, crease: 0.6, seed: 5 + side, mottle: 0.08 };
  };
  shoe(0);
  shoe(1);

  // ---- lofted rings: the skirt, the belt and its gear, the hood, the boots' cuffs ----
  // the body's girth at a height, in angle bins about a middle (the trunk's, or a leg's), arms left out
  const BINS = 96;
  const girth = (y0, y1, { cx = 0, cz: cz0 = cz, only = null } = {}) => {
    const r = new Float64Array(BINS);
    for (let i = 0; i < NV; i++) {
      if (!onBody[i]) continue;
      if (isArm(i)) continue;
      if (only && !only(i)) continue;
      const [x, y, z] = P(i);
      if (y < y0 || y > y1) continue;
      const a = Math.atan2(x - cx, z - cz0);
      const b = ((Math.round((a / (Math.PI * 2)) * BINS) % BINS) + BINS) % BINS;
      r[b] = Math.max(r[b], Math.hypot(x - cx, z - cz0));
    }
    // fill empty bins from their neighbours, then smooth round the ring
    for (let pass = 0; pass < 6; pass++) for (let b = 0; b < BINS; b++) if (!r[b]) r[b] = Math.max(r[(b + 1) % BINS], r[(b + BINS - 1) % BINS]);
    const out = new Float64Array(BINS);
    for (let b = 0; b < BINS; b++) { let s = 0; for (let k = -4; k <= 4; k++) s += r[(b + k + BINS) % BINS]; out[b] = s / 9; }
    return out;
  };
  const angleOf = (b) => (b / BINS) * Math.PI * 2; // a = 0 faces +z (his front), +x at a = π/2
  // a loft: rings ({ y, r: [BINS], cx?, cz?, dy?: (a) => lift }) joined into a tube; weights by ring and angle
  const loft = (name, color, rough, rings, weightOf, shading = {}) => {
    const Pv = [], UVv = [], fs = [];
    const W = [];
    rings.forEach((ring, k) => {
      const cx = ring.cx ?? 0, cz0 = ring.cz ?? cz;
      for (let b = 0; b <= BINS; b++) {
        const a = angleOf(b);
        const rr = ring.r[b % BINS];
        const x = cx + Math.sin(a) * rr, z = cz0 + Math.cos(a) * rr;
        Pv.push(x, ring.y + (ring.dy ? ring.dy(a) : 0), z);
        UVv.push((b / BINS) * 3, ring.y * 4);
        W.push(weightOf(k / (rings.length - 1), Math.sin(a), Math.cos(a), ring));
      }
    });
    for (let k = 0; k + 1 < rings.length; k++) for (let b = 0; b < BINS; b++) {
      const a0 = k * (BINS + 1) + b, a1 = a0 + 1, c0 = a0 + BINS + 1, c1 = c0 + 1;
      fs.push({ v: [a0, c0, c1, a1], t: [a0, c0, c1, a1] });
    }
    const part = makePart(name, 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs, (i) => W[i]);
    part.color = color; part.rough = rough; part.double = true; part.shading = shading;
    return part;
  };
  // a small solid (a buckle's bar, the strap's end, the pouch): an ellipsoid or a box, at a place, turned about y
  const solid = (name, color, { kind = 'box', at, size, turn = 0, tilt = 0, weights, shading = {} }) => {
    const Pv = [], UVv = [], fs = [];
    const put = (lx, ly, lz) => {
      // tilt about x (forward), then turn about y
      const ty = ly * Math.cos(tilt) - lz * Math.sin(tilt), tz = ly * Math.sin(tilt) + lz * Math.cos(tilt);
      Pv.push(at[0] + lx * Math.cos(turn) + tz * Math.sin(turn), at[1] + ty, at[2] - lx * Math.sin(turn) + tz * Math.cos(turn));
    };
    if (kind === 'ellipsoid') {
      const U = 14, V = 10;
      for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) {
        const th = (v / V) * Math.PI, ph = (u / U) * Math.PI * 2;
        // a pouch is flatter on top (the drawstring's gathers) and fuller at the bottom
        const sq = v < V / 2 ? 0.8 : 1;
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
    part.color = color; part.rough = 0.6; part.shading = { hem: 0, crease: 0.4, mottle: 0.05, ...shading };
    return part;
  };

  // the skirt: from under the belt to just above the knee — close over the hips, then hanging in folds that
  // deepen toward the hem, the hem itself a little uneven, as wool hangs
  const RINGS = 16;
  const skirtTop = beltY + 0.005;
  let widest = girth(skirtTop - 0.03, skirtTop + 0.01);
  const skirtRings = [];
  const folds = (a) => 0.55 * Math.sin(a * 11 + 1.3) + 0.3 * Math.sin(a * 7 + 0.4) + 0.25 * Math.sin(a * 17 + 2.1) + 0.2 * Math.sin(a * 4 + 0.9);
  for (let k = 0; k < RINGS; k++) {
    const t = k / (RINGS - 1);
    const y = skirtTop + (hemY - skirtTop) * t;
    const here = girth(y - 0.03, y + 0.03);
    widest = widest.map((w, b) => Math.max(w, here[b]));
    const flare = 0.024 + 0.048 * Math.pow(t, 1.5); // (its top just outside the tunic's hem, under the belt)
    const amp = 0.0012 + 0.016 * Math.pow(t, 1.25);
    skirtRings.push({ y, r: Array.from(widest, (w, b) => w + flare + amp * folds(angleOf(b))) });
  }
  skirtRings[RINGS - 1].dy = (a) => 0.009 * Math.sin(a * 3 + 0.7) + 0.006 * Math.sin(a * 7) + 0.004 * folds(a);
  loft('skirt', TUNIC, 0.95, skirtRings, (t, sx) => {
    // the top rides the hips; lower down each side follows its own thigh, so the skirt swings with the stride
    const leg = 0.95 * Math.pow(t, 1.3);
    const wl = leg * (0.5 + 0.5 * Math.max(-1, Math.min(1, sx * 2.2)));
    const wr = leg - wl;
    return [[J.hips, 1 - leg], [J.thigh1, wl], [J.thigh0, wr]].filter(([, w]) => w > 1e-4); // side 1 (+x) is the left thigh
  }, { hem: 0.016, dirt: true, seed: 6 });

  // the belt: a band of leather round the waist, over the bloused tunic and the skirt's top; an iron buckle at the
  // front with the strap's end hanging from it, and a leather purse on the left hip
  const beltG = girth(beltY - 0.03, beltY + 0.03);
  const beltR = Array.from(beltG, (w) => w + 0.03); // over the tunic and the skirt's top, cinching them
  loft('belt', LEATHER, 0.6, [{ y: beltY + 0.019, r: beltR.map((w) => w - 0.004) }, { y: beltY + 0.017, r: beltR }, { y: beltY - 0.017, r: beltR }, { y: beltY - 0.019, r: beltR.map((w) => w - 0.004) }],
    () => [[J.hips, 0.55], [J.chest, 0.45]], { hem: 0.004, hemShade: 0.7, mottle: 0.1, seed: 7 });
  const front = cz + beltR[0] + 0.003;
  const BELTW = [[J.hips, 0.55], [J.chest, 0.45]];
  for (const [x, y, w, h] of [[-0.017, 0, 0.006, 0.042], [0.017, 0, 0.006, 0.042], [0, 0.018, 0.04, 0.006], [0, -0.018, 0.04, 0.006], [0.004, 0, 0.026, 0.004]]) {
    solid('buckle', 0x5a5550, { at: [x, beltY + y, front + 0.002], size: [w, h, 0.005], weights: BELTW, shading: { mottle: 0.12 } });
  }
  solid('strap', LEATHER, { at: [0.03, beltY - 0.045, front - 0.001], size: [0.024, 0.085, 0.004], tilt: 0.12, weights: [[J.hips, 1]], shading: { mottle: 0.1 } });
  {
    const a = 1.05, bb = Math.round((a / (Math.PI * 2)) * BINS);
    const r = beltR[bb] + 0.024;
    solid('pouch', 0x6e4129, { kind: 'ellipsoid', at: [Math.sin(a) * r, beltY - 0.07, cz + Math.cos(a) * r], size: [0.042, 0.052, 0.022], turn: a, weights: [[J.hips, 1]], shading: { mottle: 0.12, crease: 0.8 } });
    solid('pouch-loop', LEATHER, { at: [Math.sin(a) * (r - 0.012), beltY - 0.012, cz + Math.cos(a) * (r - 0.012)], size: [0.014, 0.04, 0.006], turn: a, weights: [[J.hips, 1]] });
  }

  // ---- the hood, worn down: a capelet over the shoulders, its round hem hanging in soft folds, and the hood
  // itself lying gathered about the neck, heavier at the back, its short point hanging down between the shoulders ----
  const capeTop = neckY - 0.012;
  const fCape = (i) => {
    const [x, y, z] = P(i);
    const ang = Math.atan2(x, z - cz);
    const drop = 0.165 + 0.012 * Math.sin(ang * 5 + 0.5) + 0.007 * Math.sin(ang * 9 + 2);
    const lower = isArm(i) ? y - (shoulderY - 0.11) : y - (shoulderY - drop);
    return Math.min(capeTop - y, lower);
  };
  shell('cape', COWL, 0.95, fCape, (i) => (isArm(i) ? sleeveOff(P(i)[1]) : trunkOff(P(i)[1])) + 0.016, {
    smooth: 8, extra: { where: isArm, iters: 10 },
    after: (i) => {
      const [x, y, z] = P(i);
      const ang = Math.atan2(x, z - cz);
      const down = clamp01((capeTop - y) / 0.15); // the folds open out toward the hem
      return down * (0.004 * Math.sin(ang * 12 + 0.3) + 0.002 * Math.sin(ang * 19 + 1.1)) + down * down * 0.004;
    },
    shading: { hem: 0.012, seed: 8 },
  });
  // the hood gathered at the neck: rings round the neck, lifted and full at the back, a crumpled roll at the front
  const neckG = girth(capeTop - 0.02, capeTop + 0.02);
  const hoodRings = [];
  const ROLL = 10;
  for (let k = 0; k < ROLL; k++) {
    const t = k / (ROLL - 1);
    const s = Math.pow(Math.sin(t * Math.PI), 0.8);
    hoodRings.push({
      y: capeTop - 0.03 + 0.085 * t,
      r: Array.from(neckG, (w, b) => {
        const a = angleOf(b);
        const back = Math.max(0, -Math.cos(a)); // the back of the neck (z < 0)
        const crumple = 0.005 * (Math.sin(a * 6 + t * 4) + 0.6 * Math.sin(a * 11 - t * 7)) * (0.4 + back);
        return w + 0.026 + s * (0.014 + 0.055 * Math.pow(back, 1.5)) + crumple * s;
      }),
      // the back lies lower on the shoulders than the roll at the throat stands
      dy: (a) => -0.03 * Math.pow(Math.max(0, -Math.cos(a)), 2) * (1 - 0.5 * t),
    });
  }
  loft('hood', COWL, 0.95, hoodRings, (t) => [[J.chest, 0.8 - 0.35 * t], [J.head, 0.2 + 0.35 * t]], { hem: 0.01, seed: 9, crease: 0.5 });
  // the hood's point: a short tail from the back of the gathered hood down between the shoulders
  {
    const backR = neckG[BINS / 2] + 0.026 + 0.069;
    const C = 9, A = 12;
    const Pv = [], UVv = [], fs = [], W = [];
    for (let k = 0; k <= C; k++) {
      const t = k / C;
      const y = capeTop + 0.01 - 0.17 * t;
      const zc = cz - backR + 0.03 - 0.035 * Math.sin(t * Math.PI * 0.6) - 0.01 * t;
      const rad = 0.032 * (1 - t) + 0.004;
      for (let q = 0; q <= A; q++) {
        const ph = (q / A) * Math.PI * 2;
        Pv.push(Math.cos(ph) * rad * 1.3, y, zc + Math.sin(ph) * rad * 0.7);
        UVv.push(q / A, t);
        W.push([[J.chest, 1]]);
      }
    }
    for (let k = 0; k < C; k++) for (let q = 0; q < A; q++) {
      const a0 = k * (A + 1) + q, a1 = a0 + 1, c0 = a0 + A + 1, c1 = c0 + 1;
      fs.push({ v: [a0, c0, c1, a1], t: [a0, c0, c1, a1] });
    }
    const part = makePart('hood-point', 'cloth', new Float64Array(Pv), new Float64Array(UVv), fs, (i) => W[i]);
    part.color = COWL; part.rough = 0.95; part.double = true; part.shading = { hem: 0.006, seed: 10 };
  }

  // ---- the boots' turned-down cuffs: a soft roll of leather round each leg at the boot's top ----
  for (const side of [0, 1]) {
    const sign = side ? 1 : -1;
    const isThisLeg = (i) => share(i, LEG) > 0.5 && Math.sign(G[i * 3]) === sign;
    let mx = 0, mz = 0, nn = 0;
    for (let i = 0; i < NV; i++) if (onBody[i] && isThisLeg(i) && Math.abs(G[i * 3 + 1] - bootTop) < 0.02) { mx += G[i * 3]; mz += G[i * 3 + 2]; nn++; }
    mx /= nn; mz /= nn;
    const legR = girth(bootTop - 0.04, bootTop + 0.01, { cx: mx, cz: mz, only: isThisLeg });
    const cuff = [];
    const CR = 6;
    for (let k = 0; k < CR; k++) {
      const t = k / (CR - 1);
      cuff.push({ y: bootTop + 0.008 - 0.045 * t, cx: mx, cz: mz, r: Array.from(legR, (w, b) => w + 0.013 + 0.007 * Math.sin(t * Math.PI * 0.9) + 0.004 * t + 0.0015 * Math.sin(angleOf(b) * 5 + side)) });
    }
    loft(side ? 'cuff1' : 'cuff0', BOOT, 0.7, cuff, () => [[side ? J.shin1 : J.shin0, 1]], { hem: 0.005, hemShade: 0.7, dirt: true, seed: 11 + side, mottle: 0.08 });
  }

  // ---- the body's faces hidden under it all (pulled in a little from each garment's edge) ----
  const hidden = new Set();
  faces.forEach((f, k) => {
    if (f.v.every((i) => inTunic(i, 0.012) || inHose(i, 0.008) || inBoot(i, 0.006))) hidden.add(k);
  });
  return { hidden };
}
