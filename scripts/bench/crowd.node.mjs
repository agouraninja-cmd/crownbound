// THE CROWD, proved in plain node (a dev tool, not the game). Owner: PEOPLE (the crowd builder).
//   node scripts/bench/crowd.node.mjs            on plan.js's LANES if PLAN has filled them, else the hand-made Strip
//   node scripts/bench/crowd.node.mjs --hand     on the hand-made Strip-shaped graph whatever the plan holds
//   node scripts/bench/crowd.node.mjs --seed 9   another seed for the crowd (default 7)
// It steps src/scene/martia/crowd.js as the city does (WORLD lanes — the plan's MAP lanes turned by realm.js
// toWorld, as the city turns them — him = { x, z, speed }, the hour, on) and checks what the brief asks:
//   · TEN MINUTES of game time at dt 1/30, him walking the Strip end to end (down its middle and along its
//     walkers' own lines, at a walk and at a trot) and then standing on it: every walker always inside some
//     lane's band; none within 0.7 of him for more than a moment; ≥ 60% of the walkers on busy-4 lanes while
//     he stands on the Strip; no walker posed beyond 140; no re-deal ever nearer him than 70; no two walkers
//     on top of each other for long; the feet planted while they bear weight (no sliding);
//   · the count by the hour: 150 from 11 to 23, ≥ 40 from 23 to 7, never falling from 7 to 11, no jump at 7 or 11;
//   · the same seed and inputs give the same positions to the bit (and another seed does not);
//   · `update` under 0.6 ms a step for 150 on this machine (the mean of a second, unchecked run);
//   · ONE mesh (skinned, frustumCulled false, castShadow false), ≤ 25,000 triangles, the bones within the
//     texture's limit; the fallback ('cpu') as one plain mesh of at most 60; off hides and stills it (and so does
//     a him that is not finite); set down far away it deals again; no lanes → no object; the module draws no
//     chance but its own and reads no clock.
// Prints a short table and one `all good: …` line; exits 1 on any fault.
// Also exports crowdScene() — the lanes, his walk and the street's blocks in WORLD numbers — for the browser
// bench's driver (scripts/bench/crowd.mjs); importing this file runs nothing.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';

// ---------- the scene: the lanes, his walk, the blocks ----------

// The hand-made graph of the Strip's shape (MAP numbers, as the plan's): the Strip 104 long and 22 wide from
// Gate Square (south, z −48) to Clock Square (north, z −152), four lanes down it (the two arcaded walks and two
// down the carriageway's sides), two cross streets, the two squares' lanes round their edges, Gear Street and
// North Avenue. Lanes are cut where they cross, so every junction is a shared end.
function handLanesMap() {
  const segs = [];
  const add = (id, ax, az, bx, bz, half, busy) => segs.push({ id, ax, az, bx, bz, half, busy });
  const stripX = [[-8.5, 2.0], [-3, 1.2], [3, 1.2], [8.5, 2.0]];
  const zCuts = [-46, -77, -83, -117, -123, -155];
  for (const [x, half] of stripX) for (let i = 0; i + 1 < zCuts.length; i++) add(`strip${x}:${i}`, x, zCuts[i], x, zCuts[i + 1], half, 4);
  const xCuts = [-60, -8.5, -3, 3, 8.5, 60];
  for (const z of [-77, -83, -117, -123]) for (let i = 0; i + 1 < xCuts.length; i++) add(`cross${z}:${i}`, xCuts[i], z, xCuts[i + 1], z, 1.2, 1);
  // Gate Square: round its edge (x ±13, z −46 … −31)
  const gx = [-13, -8.5, -3, 3, 8.5, 13];
  for (let i = 0; i + 1 < gx.length; i++) add(`gateN:${i}`, gx[i], -46, gx[i + 1], -46, 1.5, 2);
  add('gateS', -13, -31, 13, -31, 1.5, 2);
  add('gateW', -13, -46, -13, -31, 1.5, 2);
  add('gateE', 13, -46, 13, -31, 1.5, 2);
  // Clock Square: round its edge (x ±23, z −203 … −155)
  const cx = [-23, -8.5, -3, 3, 8.5, 23];
  for (let i = 0; i + 1 < cx.length; i++) add(`clockS:${i}`, cx[i], -155, cx[i + 1], -155, 1.5, 2);
  for (const [i, a, b] of [[0, -23, -2.5], [1, -2.5, 2.5], [2, 2.5, 23]]) add(`clockN:${i}`, a, -203, b, -203, 1.5, 2);
  add('clockW:0', -23, -203, -23, -179, 1.5, 2);
  add('clockW:1', -23, -179, -23, -155, 1.5, 2);
  add('clockE', 23, -203, 23, -155, 1.5, 2);
  add('gear', -23, -179, -60, -179, 1.2, 1); // Gear Street, toward the Artificers' Square (a dead end here)
  add('avenueW', -2.5, -203, -2.5, -250, 1.2, 2); // North Avenue (dead ends here)
  add('avenueE', 2.5, -203, 2.5, -250, 1.2, 2);
  // links: every other lane with an end on this end
  for (const l of segs) {
    l.links = { a: [], b: [] };
    for (const [end, x, z] of [['a', l.ax, l.az], ['b', l.bx, l.bz]]) {
      for (const m of segs) {
        if (m === l) continue;
        if (Math.hypot(m.ax - x, m.az - z) < 0.01 || Math.hypot(m.bx - x, m.bz - z) < 0.01) l.links[end].push(m.id);
      }
    }
  }
  return segs;
}

// the street's built ground for the browser bench's picture (MAP rects, with a height): the terraces along the
// hand-made graph (the real plan's TERRACES when there are any)
function handBlocksMap() {
  const out = [];
  const bands = [[-75, -48], [-115, -85], [-152, -125]];
  for (const [z0, z1] of bands) {
    out.push({ x0: -60, x1: -11.5, z0, z1, h: 8 });
    out.push({ x0: 11.5, x1: 60, z0, z1, h: 9 });
  }
  out.push({ x0: -60, x1: -16.5, z0: -48, z1: -26, h: 7 }, { x0: 16.5, x1: 60, z0: -48, z1: -26, h: 7 });
  out.push({ x0: -60, x1: -26.5, z0: -174, z1: -152, h: 9 }, { x0: 26.5, x1: 60, z0: -210, z1: -152, h: 9 });
  out.push({ x0: -60, x1: -26.5, z0: -230, z1: -184, h: 9 }, { x0: -26.5, x1: -5.5, z0: -260, z1: -206.5, h: 8 }, { x0: 5.5, x1: 40, z0: -260, z1: -206.5, h: 8 });
  return out;
}

export async function crowdScene({ hand = false } = {}) {
  const { toWorld, mapToWorldFacing } = await import('../../src/scene/realm.js');
  const P = await import('../../src/scene/martia/plan.js');
  const usePlan = !hand && Array.isArray(P.LANES) && P.LANES.length > 0;
  const lanesMap = usePlan ? P.LANES : handLanesMap();
  const strip = usePlan ? P.SITES.strip : { x0: -11, x1: 11, z0: -152, z1: -48 };
  const lanes = lanesMap.map((l) => {
    const a = toWorld(l.ax, l.az), b = toWorld(l.bx, l.bz);
    return { id: l.id, ax: a.x, az: a.z, bx: b.x, bz: b.z, half: l.half, busy: l.busy, links: { a: [...(l.links?.a ?? [])], b: [...(l.links?.b ?? [])] } };
  });
  // the walkers' own lines down the Strip (busy-4 lanes running north–south inside it), by x
  const lineX = [...new Set(lanesMap.filter((l) => l.busy === 4 && Math.abs(l.ax - l.bx) < 0.5 && l.ax > strip.x0 && l.ax < strip.x1).map((l) => Math.round(l.ax * 100) / 100))].sort((a, b) => a - b);
  const midX = (strip.x0 + strip.x1) / 2;
  const south = strip.z1 + 6, north = strip.z0 - 6; // just into the squares at either end
  const midZ = (strip.z0 + strip.z1) / 2;
  const lineA = lineX[0] ?? midX - 8.5; // the westmost of the walkers' lines (an arcaded walk)
  const lineB = lineX.length > 1 ? lineX[1] : midX - 3;
  // his walk, in MAP numbers: legs { mx, mz, speed } (to that point at that speed) and waits { wait }
  const walk = [{ mx: midX, mz: south, speed: 0 }];
  const passes = [
    [midX, 4.2], [lineA, 4.2], [lineB, 4.2], [midX, 6], [lineA, 6], [lineB, 2.5],
    [midX, 4.2], [lineA, 4.2], [lineB, 4.2], [midX, 4.2], [lineA, 2.5], [lineB, 6],
  ];
  let atSouth = true;
  for (const [x, speed] of passes) {
    walk.push({ mx: x, mz: atSouth ? south : north, speed: 3 }); // over to the line
    walk.push({ mx: x, mz: atSouth ? north : south, speed }); // end to end
    walk.push({ wait: 2 });
    atSouth = !atSouth;
  }
  const stands = [{ mx: lineA, mz: midZ, label: 'on a walkers’ line' }, { mx: midX, mz: midZ, label: 'in the middle' }];
  const blocks = usePlan ? (P.TERRACES ?? []).map((t) => ({ x0: t.x0, x1: t.x1, z0: t.z0, z1: t.z1, h: t.eave ?? 8 })) : handBlocksMap();
  return { source: usePlan ? 'plan' : 'hand', lanesMap, lanes, strip, lineX, walk, stands, blocks, toWorld, mapToWorldFacing, turn: mapToWorldFacing(0) };
}

// his walk as a function of time: [{ t0, t1, from, to }] in WORLD numbers
export function routeOf({ walk, stands, toWorld }, standEach) {
  const legs = [];
  let t = 0;
  let at = toWorld(walk[0].mx, walk[0].mz);
  for (const w of walk.slice(1)) {
    if (w.wait) {
      legs.push({ t0: t, t1: t + w.wait, from: at, to: at, speed: 0 });
      t += w.wait;
      continue;
    }
    const to = toWorld(w.mx, w.mz);
    const d = Math.hypot(to.x - at.x, to.z - at.z);
    const dur = d / w.speed;
    legs.push({ t0: t, t1: t + dur, from: at, to, speed: w.speed });
    t += dur;
    at = to;
  }
  const walkEnd = t;
  for (const s of stands) {
    const to = toWorld(s.mx, s.mz);
    const d = Math.hypot(to.x - at.x, to.z - at.z);
    legs.push({ t0: t, t1: t + d / 4.2, from: at, to, speed: 4.2 });
    t += d / 4.2;
    at = to;
    legs.push({ t0: t, t1: t + standEach, from: at, to: at, speed: 0, stand: s.label });
    t += standEach;
  }
  return { legs, walkEnd, end: t };
}
export function himAt(legs, t) {
  const leg = legs.find((l) => t < l.t1) ?? legs[legs.length - 1];
  const k = leg.t1 > leg.t0 ? Math.min(1, Math.max(0, (t - leg.t0) / (leg.t1 - leg.t0))) : 1;
  return { x: leg.from.x + (leg.to.x - leg.from.x) * k, z: leg.from.z + (leg.to.z - leg.from.z) * k, speed: leg.speed, stand: leg.stand ?? null };
}

// ---------- the proof ----------

async function main() {
  const args = process.argv.slice(2);
  const seed = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : 7;
  const THREE = await import('three');
  const { createCrowd, crowdCount, CROWD, CROWD_MODE } = await import('../../src/scene/martia/crowd.js');
  const scene = await crowdScene({ hand: args.includes('--hand') });
  const { lanes, toWorld } = scene;

  const faults = [];
  let checks = 0;
  const want = (ok, what) => {
    checks++;
    if (!ok) faults.push(what);
    return !!ok;
  };
  const DT = 1 / 30;
  const fmt = (v, d = 2) => (Number.isFinite(v) ? v.toFixed(d) : String(v));

  // lane bands, indexed on a grid for "inside SOME lane's band"
  const prepared = lanes.map((l) => {
    const dx = l.bx - l.ax, dz = l.bz - l.az;
    const len = Math.hypot(dx, dz);
    return { ...l, len, ux: dx / len, uz: dz / len };
  });
  const CELL = 4;
  const grid = new Map();
  const key = (i, j) => i * 100003 + j;
  for (const l of prepared) {
    const x0 = Math.min(l.ax, l.bx) - l.half, x1 = Math.max(l.ax, l.bx) + l.half;
    const z0 = Math.min(l.az, l.bz) - l.half, z1 = Math.max(l.az, l.bz) + l.half;
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) {
      for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
        const k = key(i, j);
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(l);
      }
    }
  }
  const E = 1e-6;
  const inRect = (l, x, z) => {
    const px = x - l.ax, pz = z - l.az;
    const s = px * l.ux + pz * l.uz, o = -px * l.uz + pz * l.ux;
    return s >= -E && s <= l.len + E && Math.abs(o) <= l.half + E;
  };
  const inCapsule = (l, x, z) => {
    const px = x - l.ax, pz = z - l.az;
    const s = Math.max(0, Math.min(l.len, px * l.ux + pz * l.uz));
    return Math.hypot(px - l.ux * s, pz - l.uz * s) <= l.half + E;
  };
  const bandOf = (x, z) => {
    const cand = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) ?? [];
    if (cand.some((l) => inRect(l, x, z))) return 'rect';
    if (cand.some((l) => inCapsule(l, x, z))) return 'joint';
    return null;
  };

  // the walk is cut to 300 s; then he stands on the Strip, two stands of 150 s: ten minutes in all
  const route = routeOf(scene, 150);
  const walkSeconds = 300;
  const shift = route.walkEnd - walkSeconds; // the walk's own length beyond 300 is skipped by starting late
  const TOTAL = walkSeconds + (route.end - route.walkEnd);
  const STEPS = Math.round(TOTAL / DT);

  // ---- the mesh ----
  const parent = new THREE.Group();
  const crowd = createCrowd({ parent, lanes, seed, max: 150 });
  const mesh = crowd.object?.children?.[0];
  want(crowd.object && crowd.object.parent === parent && crowd.object.name === 'martia-crowd', 'the crowd is one group named martia-crowd under the parent');
  want(crowd.object.children.length === 1, `one mesh in the crowd's group (${crowd.object.children.length})`);
  let meshCount = 0;
  crowd.object.traverse((o) => o.isMesh && meshCount++);
  want(meshCount === 1, `one mesh in all (${meshCount})`);
  want(mesh?.isSkinnedMesh === true, `the mode ${CROWD_MODE}: one SKINNED mesh`);
  want(mesh.frustumCulled === false && mesh.castShadow === false, 'frustumCulled false, castShadow false');
  const builtTris = mesh.geometry.attributes.position.count / 3;
  want(builtTris <= 25000, `≤ 25,000 triangles in all (${builtTris})`);
  const bones = mesh.skeleton.bones.length;
  const side = Math.max(4, Math.ceil(Math.sqrt(bones * 4) / 4) * 4);
  want(bones === 150 * CROWD.BONES, `150 × ${CROWD.BONES} bones (${bones})`);
  want(side <= 2048, `the bone texture ${side}² within WebGL2's least MAX_TEXTURE_SIZE (2048)`);
  const si = mesh.geometry.attributes.skinIndex.array;
  let maxBone = 0;
  for (let i = 0; i < si.length; i += 4) maxBone = Math.max(maxBone, si[i]);
  want(maxBone < bones, `every vertex rides a bone that exists (max ${maxBone} < ${bones})`);
  const first = crowd.walkers();
  const maxTris = Math.max(...first.map((w) => w.tris));
  want(maxTris <= CROWD.TRIS_PER_WALKER, `every walker within his ${CROWD.TRIS_PER_WALKER} triangles (max ${maxTris})`);
  const kinds = {};
  for (const w of first) kinds[w.kind] = (kinds[w.kind] ?? 0) + 1;
  const carriers = first.filter((w) => w.carry).length;
  const women = first.filter((w) => w.woman).length;
  want(['man', 'woman', 'child', 'artificer', 'knight'].every((k) => kinds[k] > 0), `men, women, children, artificers and knights all walk (${JSON.stringify(kinds)})`);
  want(carriers >= 8, `some carry a basket or a loaf (${carriers})`);

  // ---- ten minutes ----
  function run(c, { checking }) {
    const st = {
      outside: 0, joint: 0, nearMax: 0, nearWho: null, farPosed: 0, share: [], times: [], pileMax: 0,
      slide: 0, walked: 0, shown: [], nan: 0, nearSeconds: new Map(), pile: new Map(), foot: new Map(), last: new Map(),
    };
    const sk = c.object.children[0].skeleton;
    for (let i = 0; i < STEPS; i++) {
      const t = i * DT;
      const tw = t < walkSeconds ? t + shift : t - walkSeconds + route.walkEnd;
      const him = himAt(route.legs, tw);
      const t0 = checking ? 0 : performance.now();
      c.update(DT, { x: him.x, z: him.z, speed: him.speed }, 12, true);
      if (!checking) {
        if (i > 60) st.times.push(performance.now() - t0);
        continue;
      }
      const s = c.stats();
      st.shown.push(s.shown);
      if (s.farthestPosed > st.farPosed) st.farPosed = s.farthestPosed;
      const ws = c.walkers();
      let on4 = 0, n = 0;
      const seen = new Set();
      const cells = new Map();
      for (const w of ws) {
        if (!w.shown) continue;
        n++;
        if (!Number.isFinite(w.x) || !Number.isFinite(w.z)) st.nan++;
        const band = bandOf(w.x, w.z);
        if (!band) st.outside++;
        else if (band === 'joint') st.joint++;
        if (w.busy === 4) on4++;
        // near him
        const d = Math.hypot(w.x - him.x, w.z - him.z);
        seen.add(w.id);
        if (d < 0.7) {
          const v = (st.nearSeconds.get(w.id) ?? 0) + DT;
          st.nearSeconds.set(w.id, v);
          if (v > st.nearMax) (st.nearMax = v), (st.nearWho = { id: w.id, d, t });
        } else st.nearSeconds.delete(w.id);
        // piling: two walkers within 0.4 of each other, and for how long
        const ck = `${Math.floor(w.x)}:${Math.floor(w.z)}`;
        for (let a = -1; a <= 1; a++) {
          for (let b = -1; b <= 1; b++) {
            for (const o of cells.get(`${Math.floor(w.x) + a}:${Math.floor(w.z) + b}`) ?? []) {
              if (Math.hypot(o.x - w.x, o.z - w.z) < 0.4) {
                const pk = Math.min(o.id, w.id) * 1000 + Math.max(o.id, w.id);
                const v = (st.pile.get(pk) ?? 0) + DT;
                st.pile.set(pk, v);
                if (v > st.pileMax) (st.pileMax = v), (st.pileWho = { a: o, b: w, t });
                seen.add(`p${pk}`);
              }
            }
          }
        }
        if (!cells.has(ck)) cells.set(ck, []);
        cells.get(ck).push(w);
        // the right foot's sole: planted (y 0) while it bears weight, and not sliding there
        const o = (w.slot * CROWD.BONES + 4) * 16;
        const m = sk.boneMatrices;
        const L = w.legLength;
        const fx = m[o + 4] * -L + m[o + 12], fy = m[o + 5] * -L + m[o + 13], fz = m[o + 6] * -L + m[o + 14];
        if (![fx, fy, fz].every(Number.isFinite)) st.nan++;
        const was = st.foot.get(w.id);
        const lastAt = st.last.get(w.id);
        // (a step in which he was dealt again — set down elsewhere — is no step of his feet: left out)
        const stepped = lastAt ? Math.hypot(w.x - lastAt.x, w.z - lastAt.z) : Infinity;
        if (stepped < 1) {
          st.walked += stepped;
          if (was && was.y < 1e-4 && fy < 1e-4 && lastAt.slot === w.slot) st.slide += Math.hypot(fx - was.x, fz - was.z);
        }
        st.foot.set(w.id, { x: fx, y: fy, z: fz });
        st.last.set(w.id, { x: w.x, z: w.z, slot: w.slot });
      }
      for (const k of st.pile.keys()) if (!seen.has(`p${k}`)) st.pile.delete(k);
      if (him.stand) st.share.push({ stand: him.stand, share: on4 / Math.max(1, n) });
    }
    return st;
  }

  const A = run(crowd, { checking: true });
  const sA = crowd.stats();
  const finalA = crowd.walkers().map((w) => [w.x, w.z, w.yaw]);
  want(A.nan === 0, `no walker or foot at NaN (${A.nan})`);
  want(A.outside === 0, `every walker always inside some lane's band (${A.outside} walker-steps outside)`);
  want(A.joint === 0, `…inside a lane's own rectangle, not only a joint's round end (${A.joint})`);
  want(A.nearMax <= 0.5, `none within 0.7 of him for more than a moment (longest ${fmt(A.nearMax)} s${A.nearWho ? ` — walker ${A.nearWho.id} at ${fmt(A.nearWho.t, 1)} s` : ''})`);
  want(A.farPosed <= CROWD.POSE_R, `no walker posed beyond ${CROWD.POSE_R} (farthest ${fmt(A.farPosed, 1)})`);
  want(sA.redealNearest >= CROWD.SIGHT_R, `no re-deal nearer him than ${CROWD.SIGHT_R} (nearest ${fmt(sA.redealNearest, 1)}, ${sA.redeals} re-deals)`);
  want(A.shown.every((n) => n === 150), `150 walkers shown at noon all the way (min ${Math.min(...A.shown)})`);
  const pw = A.pileWho;
  want(A.pileMax <= 2, `no two walkers within 0.4 of each other for more than 2 s (longest ${fmt(A.pileMax)} s${pw ? ` — walkers ${pw.a.id} and ${pw.b.id} on ${pw.a.lane}/${pw.a.dir} and ${pw.b.lane}/${pw.b.dir}, to ${fmt(pw.t, 1)} s` : ''})`);
  const slideShare = A.slide / Math.max(1e-9, A.walked);
  want(slideShare < 0.02, `a foot bearing weight stays put: it slid ${fmt(A.slide, 1)} over ${fmt(A.walked, 0)} walked (${fmt(slideShare * 100, 2)}%)`);
  const shares = {};
  for (const { stand, share } of A.share) (shares[stand] ??= []).push(share);
  for (const [stand, list] of Object.entries(shares)) {
    const mean = list.reduce((a, b) => a + b, 0) / list.length;
    want(mean >= 0.6, `≥ 60% on busy-4 lanes while he stands on the Strip ${stand} (${fmt(mean * 100, 1)}%; least ${fmt(Math.min(...list) * 100, 1)}%)`);
  }

  // ---- the same seed and inputs: the same positions to the bit; and the timing (unchecked) ----
  const twin = createCrowd({ parent: new THREE.Group(), lanes, seed, max: 150 });
  const B = run(twin, { checking: false });
  const finalB = twin.walkers().map((w) => [w.x, w.z, w.yaw]);
  want(finalA.length === finalB.length && finalA.every((p, i) => p[0] === finalB[i][0] && p[1] === finalB[i][1] && p[2] === finalB[i][2]), 'the same seed and inputs give the same positions (to the bit)');
  const other = createCrowd({ parent: new THREE.Group(), lanes, seed: seed + 1, max: 150 });
  for (let i = 0; i < 300; i++) other.update(DT, himAt(route.legs, i * DT + shift), 12, true);
  const ref = createCrowd({ parent: new THREE.Group(), lanes, seed, max: 150 });
  for (let i = 0; i < 300; i++) ref.update(DT, himAt(route.legs, i * DT + shift), 12, true);
  want(other.walkers().some((w, i) => w.x !== ref.walkers()[i].x), 'another seed gives other positions');
  const times = B.times.slice().sort((a, b) => a - b);
  const mean = times.reduce((a, b) => a + b, 0) / times.length;
  const median = times[times.length >> 1];
  want(mean < 0.6, `update under 0.6 ms a step for 150 (mean ${fmt(mean, 3)} ms, median ${fmt(median, 3)}, 99th ${fmt(times[Math.floor(times.length * 0.99)], 3)})`);

  // ---- the count by the hour ----
  const pure = [];
  for (let h = 0; h < 24; h += 0.001) pure.push([h, crowdCount(h, 150)]);
  want(pure.every(([h, n]) => (h >= 11 && h < 23 ? n === 150 : true)), 'crowdCount: 150 from 11 to 23');
  want(pure.every(([h, n]) => n >= 40), 'crowdCount: never under 40');
  want(pure.every(([h, n], i) => !(h >= 7 && h < 11) || i === 0 || n >= pure[i - 1][1]), 'crowdCount: never falling from 7 to 11');
  want(Math.abs(crowdCount(6.9999, 150) - crowdCount(7, 150)) <= 1 && Math.abs(crowdCount(10.9999, 150) - crowdCount(11, 150)) <= 1, 'crowdCount: no jump at 7 or at 11');
  const clockCrowd = createCrowd({ parent: new THREE.Group(), lanes, seed, max: 150 });
  const standW = toWorld(scene.stands[1].mx, scene.stands[1].mz);
  const byHour = [];
  for (let i = 0, h = 0; h < 24; i++, h += 0.004) {
    clockCrowd.update(DT, { x: standW.x, z: standW.z, speed: 0 }, h, true);
    byHour.push([h, clockCrowd.stats().shown]);
  }
  const night = crowdCount(0, 150);
  const at = (h0) => byHour.find(([h]) => h >= h0)[1];
  const before = (h0) => [...byHour].reverse().find(([h]) => h < h0)[1];
  want(byHour.every(([h, n]) => !(h >= 11 && h < 23) || n === 150), `shown: 150 from 11 to 23 (least ${Math.min(...byHour.filter(([h]) => h >= 11 && h < 23).map(([, n]) => n))})`);
  want(byHour.every(([h, n]) => n >= 40), `shown: never under 40 (least ${Math.min(...byHour.map(([, n]) => n))})`);
  want(byHour.every(([h, n], i) => !(h >= 7 && h < 11) || i === 0 || byHour[i - 1][0] < 7 || n >= byHour[i - 1][1]), 'shown: never falling from 7 to 11');
  want(Math.abs(at(7) - before(7)) <= 2 && at(7) === night, `shown: no jump at 7 (${before(7)} → ${at(7)})`);
  want(Math.abs(at(11) - before(11)) <= 2, `shown: no jump at 11 (${before(11)} → ${at(11)})`);
  want(at(3) === night, `shown: the night's ${night} through the night (${at(3)} at 3:00)`);
  // the evening and the morning at the REAL clock's rate (the sky shows the real hour: one second a second)
  function clockWindow(h0, h1) {
    const c = createCrowd({ parent: new THREE.Group(), lanes, seed, max: 150 });
    const out = [];
    let goneNearest = Infinity; // the nearest him any walker was as he went
    let was = new Map(); // the walkers shown a step ago, by id
    for (let h = h0; h < h1; h += DT / 3600) {
      c.update(DT, { x: standW.x, z: standW.z, speed: 0 }, h, true);
      const n = c.stats().shown;
      const now = new Map();
      for (const w of c.walkers()) if (w.shown) now.set(w.id, w);
      for (const [id, w] of was) if (!now.has(id)) goneNearest = Math.min(goneNearest, Math.hypot(w.x - standW.x, w.z - standW.z));
      was = now;
      out.push([h, n]);
    }
    return { out, c, goneNearest };
  }
  const eve = clockWindow(22 + 59 / 60, 23 + 8 / 60);
  const eveAt = (h0) => eve.out.find(([h]) => h >= h0)[1];
  const thinBy = eve.out.find(([h, n]) => h >= 23 && n === night);
  want(eve.out.every(([h, n]) => h >= 23 || n === 150), 'the evening: 150 until 23:00');
  want(eve.out.every(([h, n], i) => i === 0 || n <= eve.out[i - 1][1]) && eve.out.every(([, n]) => n >= night), `the evening: thinning, never under the night's ${night}`);
  const thinMin = thinBy ? (thinBy[0] - 23) * 60 : Infinity;
  want(thinMin <= 6 && eveAt(23 + 7 / 60) === night, `the evening: down to the night's ${night} within 6 minutes of 23:00 (${thinBy ? fmt(thinMin, 2) + ' min' : 'never'})`);
  want(eve.goneNearest > CROWD.SIGHT_R, `the evening: none gone in his sight — each beyond ${CROWD.SIGHT_R} as he went (nearest ${fmt(eve.goneNearest, 1)})`);
  want(eve.c.stats().redealNearest >= CROWD.SIGHT_R, `the evening: none dealt nearer him than ${CROWD.SIGHT_R}`);
  const morn = clockWindow(6 + 58 / 60, 7 + 20 / 60);
  want(morn.out.every(([h, n], i) => i === 0 || n >= morn.out[i - 1][1]), 'the morning: never falling from 7');
  want(morn.out.every(([h, n]) => Math.abs(n - crowdCount(h, 150)) <= 1), `the morning: keeping with the clock (most off ${Math.max(...morn.out.map(([h, n]) => Math.abs(n - crowdCount(h, 150))))})`);
  const noon = clockWindow(10 + 58 / 60, 11 + 2 / 60);
  want(noon.out.every(([h, n]) => Math.abs(n - crowdCount(h, 150)) <= 1) && noon.out[noon.out.length - 1][1] === 150, 'the late morning: 150 from 11, no jump');
  want(clockCrowd.stats().redealNearest >= CROWD.SIGHT_R, `…every one who came on was dealt beyond ${CROWD.SIGHT_R} (nearest ${fmt(clockCrowd.stats().redealNearest, 1)})`);

  // ---- off, set down far away, nothing to walk on ----
  const before0 = crowd.walkers().map((w) => [w.x, w.z]);
  crowd.update(DT, { x: standW.x, z: standW.z, speed: 0 }, 12, false);
  want(crowd.object.visible === false, 'on false hides the crowd');
  want(crowd.walkers().every((w, i) => w.x === before0[i][0] && w.z === before0[i][1]), '…and nothing moves');
  const deals0 = crowd.stats().deals;
  const far = toWorld(scene.strip.x0 - 20, scene.strip.z0 - 60);
  crowd.update(DT, { x: far.x, z: far.z, speed: 0 }, 12, true);
  want(crowd.stats().deals === deals0 + 1 && crowd.walkers().filter((w) => w.shown).every((w) => Math.hypot(w.x - far.x, w.z - far.z) <= CROWD.DEAL_R + 2), 'set down far away: every walker dealt again within 90 of him');
  // him not finite (a NaN place): hidden, nothing moves, and no deal — neither then nor as he is back where he was
  const beforeNaN = crowd.walkers().map((w) => [w.x, w.z]);
  crowd.update(DT, { x: NaN, z: far.z, speed: 0 }, 12, true);
  const hiddenNaN = crowd.object.visible === false && crowd.walkers().every((w, i) => w.x === beforeNaN[i][0] && w.z === beforeNaN[i][1]);
  crowd.update(DT, { x: far.x, z: far.z, speed: 0 }, 12, true);
  want(hiddenNaN && crowd.object.visible === true && crowd.stats().deals === deals0 + 1, `him not finite: hidden and still, and no deal when he is back (deals ${crowd.stats().deals - deals0 - 1} more)`);
  want(createCrowd({ parent: new THREE.Group(), lanes: [], seed }).object === null, 'no lanes: no object (the city neither adds nor steps it)');

  // ---- the fallback ----
  const cpu = createCrowd({ parent: new THREE.Group(), lanes, seed, max: 150, mode: 'cpu' });
  const cm = cpu.object.children[0];
  want(cpu.object.children.length === 1 && cm.isMesh && !cm.isSkinnedMesh, 'the fallback: one plain mesh');
  for (let i = 0; i < 900; i++) cpu.update(DT, himAt(route.legs, i * DT + shift), 12, true);
  const cs = cpu.stats();
  want(cs.mode === 'cpu' && cs.shown === CROWD.CPU_MAX && cs.walkers === CROWD.CPU_MAX, `the fallback holds ${CROWD.CPU_MAX} (${cs.shown})`);
  const cp = cm.geometry.attributes.position.array;
  let finite = true, spread = 0;
  for (let i = 0; i < cs.shown * CROWD.TRIS_PER_WALKER * 9; i++) if (!Number.isFinite(cp[i])) finite = false;
  for (let i = 0; i < cs.shown * CROWD.TRIS_PER_WALKER * 9; i += 3) spread = Math.max(spread, Math.abs(cp[i + 1]));
  want(finite && spread > 1.2 && spread < 2.2, `the fallback's posed vertices finite and man-high (highest ${fmt(spread)})`);
  want(cm.geometry.drawRange.count === cs.shown * CROWD.TRIS_PER_WALKER * 3, 'the fallback draws exactly the walkers shown');
  // The clock jumped to the night at once (the real clock never does): the farthest go home and are gone only
  // beyond 70, so the count falls to the night's over some seconds, not in one step. Give it two minutes.
  const cpuNight = crowdCount(2, CROWD.CPU_MAX);
  let cpuSteps = 0;
  for (; cpuSteps < 3600 && cpu.stats().shown !== cpuNight; cpuSteps++) {
    cpu.update(DT, himAt(route.legs, (900 + cpuSteps) * DT + shift), 2, true);
  }
  want(cpu.stats().shown === cpuNight && cpuNight >= 40, `the fallback at night: ${cpu.stats().shown} (want ${cpuNight}) after ${fmt(cpuSteps * DT, 1)} s`);

  // ---- what the module itself may and may not do ----
  const src = readFileSync(fileURLToPath(new URL('../../src/scene/martia/crowd.js', import.meta.url)), 'utf8');
  const code = src.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  const imports = [...code.matchAll(/import\s[^'"]*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  want(imports.every((m) => m === 'three' || m === '../meshUtils.js'), `it imports only three and meshUtils (${imports.join(', ')})`);
  want(!/Math\.random|Date\.now|performance\.now|new Date|setTimeout|setInterval/.test(code), 'no Math.random, no clock, no timer in the module');
  want(!/collider|planPath|makeYard/i.test(code), 'no colliders, no path-finding: lanes only');

  // ---- the table ----
  const laneLen = (pred) => prepared.filter(pred).reduce((a, l) => a + l.len, 0);
  console.log(`crowd bench — ${scene.source === 'plan' ? "plan.js's LANES" : 'the hand-made Strip'} (${lanes.length} lanes: busy 4 ${fmt(laneLen((l) => l.busy === 4), 0)}, busy 2 ${fmt(laneLen((l) => l.busy === 2), 0)}, busy 1 ${fmt(laneLen((l) => l.busy === 1), 0)} long), seed ${seed}, ${STEPS} steps of 1/30 s`);
  console.log(`  mesh: ${meshCount} skinned, ${builtTris} triangles (≤ ${CROWD.TRIS_PER_WALKER} a walker, most ${maxTris}), ${bones} bones (texture ${side}²); kinds ${JSON.stringify(kinds)}, ${women} women, ${carriers} carrying`);
  console.log(`  walk: outside a band ${A.outside}, at a joint only ${A.joint}; longest within 0.7 of him ${fmt(A.nearMax)} s; longest pile ${fmt(A.pileMax)} s; feet slid ${fmt(slideShare * 100, 2)}% of the ground walked`);
  console.log(`  deals ${sA.deals}, re-deals ${sA.redeals} (nearest ${fmt(sA.redealNearest, 1)}), farthest posed ${fmt(A.farPosed, 1)}; busy-4 share standing: ${Object.entries(shares).map(([k, l]) => `${k} ${fmt((l.reduce((a, b) => a + b, 0) / l.length) * 100, 1)}%`).join(', ')}`);
  console.log(`  update: mean ${fmt(mean, 3)} ms, median ${fmt(median, 3)} ms a step (150 walkers); the night's count ${night}, reached ${fmt(thinMin, 2)} min after 23:00 (the nearest one gone ${fmt(eve.goneNearest, 1)} off); fallback ${cs.shown}`);
  if (faults.length) {
    for (const f of faults) console.log(`FAULT: ${f}`);
    console.log(`${faults.length} fault(s) in ${checks} checks`);
    process.exit(1);
  }
  console.log(`all good: ${checks} checks — one skinned mesh of ${builtTris} triangles, ten minutes on ${scene.source === 'plan' ? 'the plan' : 'the hand-made Strip'} kept to the bands, ${fmt(mean, 3)} ms a step`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
