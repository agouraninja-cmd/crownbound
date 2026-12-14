// What a garment's colour does across it, baked into its vertices (no texture, no pass): the creases and
// folds darker (where the surface is hollow), a turned hem along every edge, the wear and the dirt toward
// the ground, and the small unevenness of hand-spun, hand-dyed wool. Returns a multiplier per vertex.
//
//   part: { position: [], index: [] } (a part as build.mjs makes it)
//   opts: { hem: width of the hem band, hemShade, crease: how much a hollow darkens, dirt: true for what
//           drags near the ground, sole: a shoe's sole edge darker, seed }
export function shadeOf(part, { hem = 0.011, hemShade = 0.8, crease = 1, dirt = false, sole = false, seed = 1, mottle = 0.06, seeds = null } = {}) {
  const P = part.position;
  const n = P.length / 3;
  // weld by position: a vertex split along a UV seam or a loft's seam is one point of the surface
  const key = new Map();
  const weld = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const k = Math.round(P[i * 3] * 2e4) + ',' + Math.round(P[i * 3 + 1] * 2e4) + ',' + Math.round(P[i * 3 + 2] * 2e4);
    if (!key.has(k)) key.set(k, i);
    weld[i] = key.get(k);
  }
  const I = part.index;
  const nbr = new Map();
  const edges = new Map();
  const link = (a, b) => {
    if (a === b) return;
    if (!nbr.has(a)) nbr.set(a, new Set());
    if (!nbr.has(b)) nbr.set(b, new Set());
    nbr.get(a).add(b); nbr.get(b).add(a);
    const e = a < b ? a + ':' + b : b + ':' + a;
    edges.set(e, (edges.get(e) || 0) + 1);
  };
  const N = new Float64Array(n * 3); // welded normals, from the faces
  for (let t = 0; t < I.length; t += 3) {
    const a = weld[I[t]], b = weld[I[t + 1]], c = weld[I[t + 2]];
    link(a, b); link(b, c); link(c, a);
    const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2];
    const vx = P[c * 3] - P[a * 3], vy = P[c * 3 + 1] - P[a * 3 + 1], vz = P[c * 3 + 2] - P[a * 3 + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const v of [a, b, c]) { N[v * 3] += nx; N[v * 3 + 1] += ny; N[v * 3 + 2] += nz; }
  }
  // the hem: how far each point is from the garment's edge, along the surface (Dijkstra, cut off past the band)
  const dist = new Float64Array(n).fill(Infinity);
  const queue = [];
  // (a part whose edges were given a thickness names its true edge itself: the hem is measured from there)
  if (seeds) for (const k of seeds) { const v = weld[k]; if (dist[v] > 0) { dist[v] = 0; queue.push(v); } }
  else for (const [e, count] of edges) if (count === 1) for (const v of e.split(':').map(Number)) if (dist[v] > 0) { dist[v] = 0; queue.push(v); }
  const len = (a, b) => Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]);
  while (queue.length) {
    // a small graph and a short reach: a plain list kept roughly in order is enough
    let bi = 0;
    for (let q = 1; q < queue.length; q++) if (dist[queue[q]] < dist[queue[bi]]) bi = q;
    const v = queue[bi];
    queue[bi] = queue[queue.length - 1]; queue.pop();
    if (dist[v] > hem * 2.5) continue;
    for (const u of nbr.get(v) || []) {
      const d = dist[v] + len(v, u);
      if (d < dist[u]) { dist[u] = d; queue.push(u); }
    }
  }
  // hollowness: how far a point lies below the mean of its neighbours, along its normal — smoothed over a few rings
  let hollow = new Float64Array(n);
  for (const [v, set] of nbr) {
    let x = 0, y = 0, z = 0;
    for (const u of set) { x += P[u * 3]; y += P[u * 3 + 1]; z += P[u * 3 + 2]; }
    const k = set.size;
    const l = Math.hypot(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]) || 1;
    hollow[v] = ((x / k - P[v * 3]) * N[v * 3] + (y / k - P[v * 3 + 1]) * N[v * 3 + 1] + (z / k - P[v * 3 + 2]) * N[v * 3 + 2]) / l;
  }
  for (let pass = 0; pass < 3; pass++) {
    const h2 = hollow.slice();
    for (const [v, set] of nbr) { let s = hollow[v]; for (const u of set) s += hollow[u]; h2[v] = s / (set.size + 1); }
    hollow = h2;
  }
  // a little smooth noise in the dye, by position (hand-spun, hand-dyed)
  const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.3) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y, z) => {
    const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);
    const tx = x - fx, ty = y - fy, tz = z - fz;
    const sm = (t) => t * t * (3 - 2 * t);
    let out = 0;
    for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) for (let dz = 0; dz < 2; dz++) {
      const w = (dx ? sm(tx) : 1 - sm(tx)) * (dy ? sm(ty) : 1 - sm(ty)) * (dz ? sm(tz) : 1 - sm(tz));
      out += w * hash(fx + dx, fy + dy, fz + dz);
    }
    return out;
  };
  const shade = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const v = weld[i];
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
    let s = 1;
    // creases: a hollow of a few millimetres reads as a fold's shadow
    s *= 1 - Math.max(0, Math.min(0.38, hollow[v] * 260 * crease));
    s *= 1 + Math.max(-0.06, Math.min(0.05, -hollow[v] * 120 * crease)); // and a crest catches a little light
    // the hem: a turned edge, a band a shade darker, its fold line darkest
    const d = dist[v];
    if (d < hem) s *= hemShade + (1 - hemShade) * Math.pow(d / hem, 3) * 0.6;
    else if (d < hem * 1.25) s *= 0.93;
    // the dye's unevenness
    s *= 1 - mottle + 2 * mottle * (0.6 * noise(x * 18, y * 18, z * 18) + 0.4 * noise(x * 55, y * 55, z * 55));
    // wear and dirt toward the ground
    if (dirt) s *= 0.8 + 0.2 * Math.min(1, y / 0.55);
    if (sole && y < 0.014) s *= 0.55;
    shade[i] = Math.max(0.3, Math.min(1.15, s));
  }
  return shade;
}
