// The five masters' bodies, checked in plain node (a dev tool, not the game):
//   node scripts/bench/bodies.node.mjs
// src/ascent/bodies.js builds Sir Warin, Dame Idonea, Master Gervase, Lady Basilia and (The Five Virtues) Elder
// Oswin. Each is built, and:
//   · stepped through his idle and his talk a minute each at sixty steps a second — turned about, talked at, looked
//     at and not, by day and after dark — and no joint, piece or tool of him goes NaN;
//   · counted as three's own renderer counts him (over scripts/bench/gl-book.mjs): ONE skinned draw call standing
//     and one in the sun's shadow pass, within 2,300 triangles; each thing shown and hidden (the lantern staff and
//     its glow, the palm flame and its glow, the mallet, Elder Oswin's staff) costs its calls only while it is shown;
//     no light in him;
//   · his skin's fixed bounding sphere (skin.js) holds every posed point of him, his staff and his raised flame;
//   · stood before the furniture his station publishes (bodies.js STATIONS), built here as solids the way a place
//     would build it: nothing of him goes into it, and what rests on it rests there — her palms on the book, his
//     glove on the table, the mallet's head coming down on the work (and never near his face), her hands over the
//     coals; her lantern staff stands within the room it is given, on the floor, in her hand, outside her gown; the
//     flame stands upright on her palm; at his table, all of it again with a man watched 3 off to either side of him
//     (his head turns to him, not his shoulders: man.js `steady`);
//   · the knock: from a man standing at his ease, three raps of his fist on a face 0.42 before him, at the stone's
//     height, 0.2 s apart, the knock's one sound just before the first, nothing else of him through the face;
//   · Elder Oswin's lean (he has no furniture: he leans on his staff, idle and talking alike, and is turned to whoever
//     he talks with): the staff's foot on the ground before him, nearly upright, its head in his right hand and his
//     left laid on it, never through his gown; his legs never through his gown's skirt as he steps round; the gown's
//     hem between his knees and his ankles;
//   · given no gaze, his eyes are on his work; and blow() gives each sound once.
// Exits 1 on any fault. Run it after touching src/ascent/bodies.js, the masters' rows, the staff, the lean or the
// lantern staff in src/folk/chores.js, figure.js's barbette or palm flame, man.js's gaze or its legs, or
// trainingYard.js's buildKnight.
import './ascent-dom.mjs';
const THREE = await import('three');
const { bookGL } = await import('./gl-book.mjs');
const { buildMasterBody, MASTER_BODIES, STATIONS } = await import('../../src/ascent/bodies.js');
const { choreIs } = await import('../../src/folk/chores.js');
const { daylight } = await import('../../src/scene/daylight.js');
const { MAN } = await import('../../src/folk/man.js');
const { FIGURE } = await import('../../src/folk/figure.js');

const DT = 1 / 60;
const TRIS = 2300;
const bad = [];
const f3 = (x) => x.toFixed(3);
const v = new THREE.Vector3();
const w = new THREE.Vector3();
const WOMEN = new Set(['idonea', 'basilia']);
// what each master's own intents must be (DESIGN §9; bodies.js D2, D9)
const INTENTS = {
  warin: { idle: {}, talk: {} },
  idonea: { idle: { chore: 'read' }, talk: { chore: 'staffLean' } },
  gervase: { idle: { chore: 'peg' }, talk: {} },
  basilia: { idle: { chore: 'tend' }, talk: { light: true } },
  oswin: { idle: { chore: 'lean' }, talk: { chore: 'lean' } },
};
// the draw calls each is drawn in (main pass, shadow pass): standing, and with what his intents show — by day, and
// after dark, when the lantern's and the flame's glows are shown too (a sprite each; they throw no shadow)
const CALLS = {
  warin: { standing: [1, 1], idle: [1, 1], talk: [1, 1], idleNight: [1, 1], talkNight: [1, 1] },
  idonea: { standing: [1, 1], idle: [1, 1], talk: [3, 2], idleNight: [1, 1], talkNight: [4, 2] }, // the staff, its panes; the glow
  gervase: { standing: [1, 1], idle: [2, 2], talk: [1, 1], idleNight: [2, 2], talkNight: [1, 1] }, // the mallet
  basilia: { standing: [1, 1], idle: [1, 1], talk: [2, 1], idleNight: [1, 1], talkNight: [3, 1] }, // the flame; its glow
  oswin: { standing: [1, 1], idle: [2, 2], talk: [2, 2], idleNight: [2, 2], talkNight: [2, 2] }, // his staff
};

// ---------- three's renderer, over a GL that only keeps books ----------
const { canvas, gl, books } = bookGL();
const renderer = new THREE.WebGLRenderer({ canvas, context: gl });
renderer.debug.checkShaderErrors = false;
renderer.shadowMap.enabled = true;
renderer.setSize(1280, 800, false);
const scene = new THREE.Scene();
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(3, 6, 4);
scene.add(sun, sun.target, new THREE.HemisphereLight(0xffffff, 0x444444, 1));
const camera = new THREE.PerspectiveCamera(50, 1.6, 0.05, 100);
camera.position.set(0.5, 1.2, 4.5);
camera.lookAt(0, 0.8, 0);
camera.updateMatrixWorld();
// what drawing him costs: the calls of the whole frame, then of the frame with no shadow cast — the rest is the shadow's
function calls(body) {
  scene.add(body.group);
  body.group.updateMatrixWorld(true);
  sun.castShadow = true;
  let was = books.draws;
  renderer.render(scene, camera);
  const all = books.draws - was;
  sun.castShadow = false;
  was = books.draws;
  renderer.render(scene, camera);
  const main = books.draws - was;
  scene.remove(body.group);
  return [main, all - main];
}
function triangles(group) {
  let n = 0;
  group.traverseVisible((o) => {
    if (o.isMesh) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  });
  return n;
}

// ---------- his skin, posed ----------
// every vertex of the one skin where it stands now (world), and the joint that carries it
function posed(body) {
  const skin = body.rig.skin;
  const n = skin.geometry.attributes.position.count;
  const si = skin.geometry.attributes.skinIndex;
  body.group.updateMatrixWorld(true);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    skin.getVertexPosition(i, v).applyMatrix4(skin.matrixWorld);
    out[i * 3] = v.x;
    out[i * 3 + 1] = v.y;
    out[i * 3 + 2] = v.z;
  }
  return { out, n, bone: (i) => skin.skeleton.bones[si.getX(i)] };
}
// the skin's vertices that are a hand's (its forearm's, past the wrist), found once in the pose he was built in
function handVerts(body, i) {
  const fore = body.rig.arms[i].fore;
  const len = WOMEN.has(body.id) ? FIGURE.forearm : MAN.forearm;
  const { out, n, bone } = posed(body);
  const list = [];
  for (let k = 0; k < n; k++) {
    if (bone(k) !== fore) continue;
    fore.worldToLocal(v.set(out[k * 3], out[k * 3 + 1], out[k * 3 + 2]));
    if (v.y < -len + 0.03) list.push(k);
  }
  return list;
}
const handMiddle = (body, i) => body.rig.arms[i].fore.localToWorld(v.set(0, -(WOMEN.has(body.id) ? FIGURE.forearm : MAN.forearm), 0)).clone();
// every vertex of a thing he holds (a tool), world
function pointsOf(group, each) {
  group.updateMatrixWorld(true);
  group.traverseVisible((m) => {
    if (!m.isMesh) return;
    const pos = m.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) each(w.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld), m, pos, i);
  });
}
const finite = (o) => o.matrixWorld.elements.every(Number.isFinite);
// the box of what is drawn of a thing: its shown meshes (Box3.setFromObject would take in a hidden glow's whole quad)
function boxOf(group) {
  const b = new THREE.Box3();
  pointsOf(group, (q) => b.expandByPoint(q));
  return b;
}

// ---------- the owner, as src/ascent's glue will be: his intent, with a gaze, speech, a turn, a nod ----------
// A minute at sixty steps a second. Talking: the one he talks with walks about him and he turns to her; he speaks in
// spells; he nods now and then. Idle: nobody for twenty seconds, then someone within his watch, then nobody.
// Half the minute by day, half after dark.
function minute(body, which, onStep) {
  const base = body[which];
  body.anim.reset({ ...base });
  const eye = new THREE.Vector3();
  for (let n = 0; n < 3600; n++) {
    const t = n * DT;
    daylight.night = t < 30 ? 0 : 1;
    const talking = which === 'talk';
    const near = talking || (t >= 20 && t < 40);
    eye.set(Math.sin(t * 0.4) * 1.6, 1.45, 1.2 + Math.cos(t * 0.4) * 0.6);
    body.group.rotation.y = talking ? Math.sin(t * 0.3) * 0.6 : 0;
    if (talking && n % 420 === 0) body.anim.nod?.();
    body.anim.update(DT, { ...base, gaze: near ? eye : undefined, speak: talking && t % 4 < 2.5 });
    const sound = body.blow();
    body.group.updateMatrixWorld(true);
    onStep?.(t, sound);
  }
  body.group.rotation.y = 0;
  daylight.night = 0;
}

// ---------- the furniture, as a place would build it from his station ----------
// Each piece a solid: inside(p) says whether a point (his frame: +z before him, +x his LEFT) is in it.
const box3 = (x0, x1, y0, y1, z0, z1) => (p) => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1 && p.z > z0 && p.z < z1;
function furniture(id) {
  const S = STATIONS[id];
  const solids = {};
  if (S.lectern) {
    const L = S.lectern;
    const top = (z) => L.nearUp + (z - L.near) * Math.tan(L.slope); // the open book's top, along the slope
    solids.desk = (p) => p.z > L.near && p.z < L.far && Math.abs(p.x) < L.width / 2 && p.y < top(p.z) && p.y > top(p.z) - 0.07;
    solids.stand = box3(-0.05, 0.05, 0.15, L.nearUp - 0.06, (L.near + L.far) / 2 - 0.05, (L.near + L.far) / 2 + 0.05);
    solids.foot = box3(-0.2, 0.2, 0, 0.15, L.clear, L.far + 0.05);
    solids.top = top;
  }
  if (S.table) {
    const T = S.table;
    solids.table = box3(-T.width / 2, T.width / 2, T.up - 0.05, T.up, T.near, T.near + T.depth);
    const W = T.work;
    solids.work = box3(-W.aside[1], -W.aside[0], T.up, T.up + W.up, W.ahead[0], W.ahead[1]);
  }
  if (S.brazier) {
    const B = S.brazier;
    const r2 = (p) => p.x * p.x + (p.z - B.ahead) * (p.z - B.ahead);
    solids.bowl = (p) => p.y > B.rimUp - B.depth && p.y < B.rimUp && r2(p) < B.radius * B.radius;
    solids.stand = (p) => p.y >= 0.15 && p.y < B.rimUp - B.depth && r2(p) < 0.15 * 0.15;
    solids.foot = (p) => p.y < 0.15 && p.z > B.clear && r2(p) < 0.3 * 0.3;
  }
  return solids;
}
// does anything of him go into the furniture? (his skin, sampled through whole rounds; a tool's vertices too)
function intoSolids(body, solids, names, tool, slack = 0.003) {
  const hits = {};
  const { out, n, bone } = posed(body);
  const shrink = (p, k) => {
    for (const [dx, dy, dz] of [[slack, 0, 0], [-slack, 0, 0], [0, slack, 0], [0, -slack, 0], [0, 0, slack], [0, 0, -slack]]) {
      if (!solids[k](w.set(p.x + dx, p.y + dy, p.z + dz))) return false;
    }
    return true;
  };
  const p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    p.set(out[i * 3], out[i * 3 + 1], out[i * 3 + 2]);
    for (const k of names) if (shrink(p, k)) hits[k] ??= `the skin of joint ${body.rig.skin.skeleton.bones.indexOf(bone(i))} at (${f3(p.x)}, ${f3(p.y)}, ${f3(p.z)})`;
  }
  if (tool) {
    pointsOf(tool, (q) => {
      p.copy(q);
      for (const k of names) if (shrink(p, k)) hits[k] ??= `the ${tool.name || 'tool'} at (${f3(p.x)}, ${f3(p.y)}, ${f3(p.z)})`;
    });
  }
  return hits;
}
// the lowest of a hand's vertices, and where (his frame)
function handLow(body, list) {
  const skin = body.rig.skin;
  let low = null;
  for (const k of list) {
    skin.getVertexPosition(k, v).applyMatrix4(skin.matrixWorld);
    if (!low || v.y < low.y) low = v.clone();
  }
  return low;
}
// a convex hull of points on the ground plane (x, z), and whether a point is inside it
function hull2(pts) {
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of s) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (const p of s.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  const h = lower.slice(0, -1).concat(upper.slice(0, -1));
  return (x, z) => h.length > 2 && h.every((a, i) => cross(a, h[(i + 1) % h.length], [x, z]) >= 0);
}
// how far outside a convex outline (points on the ground plane) a point lies: the worst of its edges' own distances
// (never more than the true distance; under 0 inside it) — Infinity for no outline at all
function outlineGap(pts) {
  if (pts.length < 3) return () => Infinity;
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of s) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (const p of s.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  const h = lower.slice(0, -1).concat(upper.slice(0, -1)); // counter-clockwise
  if (h.length < 3) return () => Infinity;
  return (x, z) => {
    let worst = -Infinity;
    for (let i = 0; i < h.length; i++) {
      const a = h[i];
      const b = h[(i + 1) % h.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      worst = Math.max(worst, -cross(a, b, [x, z]) / len);
    }
    return worst;
  };
}
// His skin's triangles, as he is posed, each with the joint that carries it (every piece of him hangs whole on one
// joint) — and the cut a level plane makes of those `keep` lets through: where each triangle crosses the height y,
// the two ends of the crossing, on the ground plane. So a body's outline at a height is the outline of what is
// drawn there, whether or not a ring of vertices happens to lie at that height (a long skirt has two: top and hem).
function skinTriangles(body) {
  const skin = body.rig.skin;
  const { out, bone } = posed(body);
  const index = skin.geometry.index;
  const count = index ? index.count : skin.geometry.attributes.position.count;
  const corner = (i) => (index ? index.getX(i) : i);
  return {
    cut(y, keep) {
      const pts = [];
      for (let i = 0; i + 2 < count; i += 3) {
        const a = corner(i);
        if (!keep(bone(a))) continue;
        const k = [a, corner(i + 1), corner(i + 2)];
        for (let e = 0; e < 3; e++) {
          const p = k[e] * 3;
          const q = k[(e + 1) % 3] * 3;
          const py = out[p + 1];
          const qy = out[q + 1];
          if (py > y === qy > y) continue;
          const t = (y - py) / (qy - py);
          pts.push([out[p] + (out[q] - out[p]) * t, out[p + 2] + (out[q + 2] - out[p + 2]) * t]);
        }
      }
      return pts;
    },
    out,
    bone,
  };
}

// ====================================================================================================
const numbers = [];
for (const id of MASTER_BODIES) {
  const body = buildMasterBody(id);
  const fault = (s) => bad.push(`${id}: ${s}`);
  const his = WOMEN.has(id) ? 'her' : 'his'; // (in what is said of each)
  const { rig, anim, group, extras } = body;
  const want = INTENTS[id];

  // ---------- what he is ----------
  for (const k of ['idle', 'talk']) {
    if (JSON.stringify(body[k]) !== JSON.stringify(want[k])) fault(`${his} ${k} is ${JSON.stringify(body[k])}, not ${JSON.stringify(want[k])}`);
    if (!Object.isFrozen(body[k])) fault(`${his} ${k} can be changed by whoever is handed it (not frozen)`);
  }
  if (!(body.height > 1.45 && body.height < 1.65)) fault(`stands ${f3(body.height)} to ${his} crown — not about level with the player (1.53)`);
  if (!rig.skin?.isSkinnedMesh) fault('is not one skin');
  let lights = 0;
  group.traverse((o) => o.isLight && lights++);
  if (lights) fault(`carries ${lights} light(s) — a master's glow is a sprite, never a light`);
  // what the village's rigs carry for their work and a master never wants, gone (not hidden: hidden, each was
  // still walked every frame with the rest of him)
  const gone = WOMEN.has(id) ? ['lapCloth', 'lapFall', 'bundle', 'pod', ...(id === 'idonea' ? ['rush'] : [])] : ['leggett', 'handful', 'rod', 'hook', 'shouldered'];
  for (const k of gone) if (rig[k]?.parent) fault(`still carries the village's ${k} (hidden, but walked each frame)`);
  if (WOMEN.has(id)) for (const t of rig.thread) if (t.parent) fault('still carries the seamstress’s thread');
  if (id === 'basilia' && !rig.rush?.parent) fault('has lost the hand her flame is held in');

  // ---------- a minute of each, no NaN ----------
  for (const which of ['idle', 'talk']) {
    let broken = null;
    const sounds = {};
    minute(body, which, (t, sound) => {
      if (sound) sounds[sound] = (sounds[sound] ?? 0) + 1;
      if (broken) return;
      group.traverse((o) => {
        if (!broken && !finite(o)) broken = `${o.name || o.type} at ${t.toFixed(2)} s`;
      });
      for (const h of [extras.lanternHalo, extras.flameHalo]) if (h && !broken && !Number.isFinite(h.material.opacity)) broken = `a glow's opacity at ${t.toFixed(2)} s`;
    });
    if (broken) fault(`a minute of ${his} ${which}: NaN in ${broken}`);
    // the sounds of his idle, once a round each, and none while he talks
    const def = choreIs(body[which].chore ?? '');
    if (def?.hit) {
      const rounds = 60 / def.period;
      if (!(sounds[def.hit.sound] >= Math.floor(rounds) - 1 && sounds[def.hit.sound] <= Math.ceil(rounds) + 1)) fault(`a minute of ${his} ${which} (${body[which].chore}, a round of ${def.period} s) gave ${sounds[def.hit.sound] ?? 0} '${def.hit.sound}', not ~${rounds.toFixed(0)}`);
    } else if (Object.keys(sounds).length) fault(`a minute of ${his} ${which} gave sounds: ${JSON.stringify(sounds)}`);
  }

  // ---------- draw calls and triangles ----------
  const counted = {};
  const at = (intent, night, steps = 150) => {
    daylight.night = night;
    anim.reset({ ...intent });
    for (let n = 0; n < steps; n++) anim.update(DT, { ...intent });
    return { calls: calls(body), tris: triangles(group) };
  };
  counted.standing = at({}, 0);
  counted.idle = at(body.idle, 0);
  counted.talk = at(body.talk, 0);
  counted.idleNight = at(body.idle, 1);
  counted.talkNight = at(body.talk, 1);
  const after = at({}, 0); // and back at his ease: whatever was shown, hidden again
  daylight.night = 0;
  for (const [k, c] of Object.entries(counted)) {
    if (c.calls.join() !== CALLS[id][k].join()) fault(`${k}: drawn in ${c.calls[0]} call(s) (+${c.calls[1]} shadow), not ${CALLS[id][k][0]} (+${CALLS[id][k][1]})`);
  }
  if (after.calls.join() !== '1,1') fault(`back at ${his} ease after ${his} talk, still drawn in ${after.calls[0]} (+${after.calls[1]}): something shown was not hidden`);
  if (counted.standing.tris > TRIS) fault(`${counted.standing.tris} triangles standing (no more than ${TRIS})`);
  if (id === 'idonea' && (() => {
    let meshes = 0;
    extras.lanternStaff.traverse((o) => o.isMesh && meshes++);
    return meshes !== 2;
  })()) fault('her lantern staff is not two meshes (the wood and iron in one, the panes): each piece more is a draw call more');

  // ---------- the bounding sphere skin.js gives his skin holds all of him, his staff and his raised flame ----------
  {
    const skin = rig.skin;
    let outside = null;
    for (const which of ['idle', 'talk']) {
      anim.reset({ ...body[which] });
      for (let n = 0; n < 600; n++) {
        anim.update(DT, { ...body[which] });
        if (n % 60) continue;
        group.updateMatrixWorld(true);
        const sphere = skin.boundingSphere.clone().applyMatrix4(skin.matrixWorld);
        const { out, n: count } = posed(body);
        for (let i = 0; i < count && !outside; i++) if (!sphere.containsPoint(v.set(out[i * 3], out[i * 3 + 1], out[i * 3 + 2]))) outside = `${his} skin at (${f3(v.x)}, ${f3(v.y)}, ${f3(v.z)})`;
        for (const e of Object.values(extras)) {
          if (!e?.visible || outside) continue;
          const b = e.isSprite ? new THREE.Box3().setFromCenterAndSize(e.getWorldPosition(new THREE.Vector3()), new THREE.Vector3().setScalar(e.scale.x)) : boxOf(e);
          if (!b.isEmpty() && !(sphere.containsPoint(b.min) && sphere.containsPoint(b.max))) outside = `${e.name || 'a thing he holds'}, its box ${f3(b.min.y)}..${f3(b.max.y)} up`;
        }
      }
    }
    if (outside) fault(`the skin's bounding sphere does not hold ${outside}: he would be culled while still in sight`);
  }

  // ---------- his idle at the furniture of his station ----------
  // Square to it; and at his table again with a man stood still 3 off to each side of him, watched (within his watch
  // mentors.js hands him the man's eyes as his gaze): his hands and his mallet keep to his station all the same.
  const S = STATIONS[id];
  const solids = furniture(id);
  const names = Object.keys(solids).filter((k) => k !== 'top');
  const watches = !names.length ? [] : S.table ? [null, -90, -45, 45, 90] : [null];
  for (const watched of watches) {
    const gaze = watched === null ? undefined : new THREE.Vector3(Math.sin((watched * Math.PI) / 180) * 3, 1.45, Math.cos((watched * Math.PI) / 180) * 3);
    const seen = watched === null ? '' : ` (a man watched ${watched}° round from him, 3 off)`;
    const said = (what) => fault(what + seen);
    const intent = body.idle;
    const def = choreIs(intent.chore);
    anim.reset({ ...intent });
    for (let n = 0; n < 120; n++) {
      anim.update(DT, { ...intent, gaze });
      body.blow(); // (asked each step, as the owner asks: a sound not asked for stays till it is)
    }
    const hands = [handVerts(body, 0), handVerts(body, 1)];
    const into = {};
    const rest = { R: [9, -9], L: [9, -9] };
    const over = { lowest: 9, outside: null };
    const tool = def.tool === 'mallet' ? extras.mallet : null; // (whatever round he is given at his table)
    let lowest = { y: 9, foot: null }; // the mallet's head at its lowest, and where
    const tapAt = []; // …and how high it was as each tap sounded
    let nearFace = 9;
    const loc = new THREE.Vector3();
    const headPts = [];
    if (tool) {
      // his head's own skin, to keep the mallet off it
      const si = rig.skin.geometry.attributes.skinIndex;
      const hb = rig.skin.skeleton.bones.indexOf(rig.head);
      for (let i = 0; i < si.count; i++) if (si.getX(i) === hb) headPts.push(i);
    }
    const steps = Math.round(def.period * 3 * 60);
    for (let n = 0; n < steps; n++) {
      anim.update(DT, { ...intent, gaze });
      const sound = body.blow();
      group.updateMatrixWorld(true);
      const phase = rig.chores.phase;
      if (n % 3 === 0) Object.assign(into, intoSolids(body, solids, names, tool), into);
      // the hands where they rest
      for (const [i, side] of [[0, 'R'], [1, 'L']]) {
        const low = handLow(body, hands[i]);
        if (S.lectern) {
          const turning = side === 'R' && phase >= 0.6 && phase < 0.9; // (her right hand turning the page over)
          if (!turning) {
            const gap = low.y - solids.top(low.z);
            rest[side] = [Math.min(rest[side][0], gap), Math.max(rest[side][1], gap)];
          }
        }
        if (S.table && side === 'L') {
          const gap = low.y - S.table.up;
          rest.L = [Math.min(rest.L[0], gap), Math.max(rest.L[1], gap)];
        }
        if (S.brazier) {
          const m = handMiddle(body, i);
          over.lowest = Math.min(over.lowest, low.y - S.brazier.rimUp);
          if (Math.hypot(m.x, m.z - S.brazier.ahead) > S.brazier.radius && !over.outside) over.outside = `${side} hand at (${f3(m.x)}, ${f3(m.z)})`;
        }
      }
      // the mallet: where its head comes down, and how near it comes to his face
      if (tool) {
        let low = 9;
        const foot = new THREE.Box3();
        pointsOf(tool, (q, m, pos, i) => {
          loc.fromBufferAttribute(pos, i).applyMatrix4(m.matrix); // (in the tool's own frame: its head is past 0.175 down the handle)
          if (loc.y < -0.175) {
            low = Math.min(low, q.y);
            foot.expandByPoint(q);
          }
        });
        if (low < lowest.y) lowest = { y: low, foot };
        if (sound) tapAt.push(low);
        if (n % 3 === 0) {
          const skin = rig.skin;
          const ps = headPts.map((k) => skin.getVertexPosition(k, new THREE.Vector3()).applyMatrix4(skin.matrixWorld));
          pointsOf(tool, (q) => {
            for (const p of ps) nearFace = Math.min(nearFace, q.distanceTo(p));
          });
        }
      }
    }
    for (const [k, where] of Object.entries(into)) said(`at ${his} idle (${intent.chore}), into the ${k}: ${where}`);
    if (S.lectern) {
      for (const side of ['R', 'L']) {
        const [lo, hi] = rest[side];
        if (lo < -0.01 || hi > 0.025) said(`reading, her ${side} palm lies ${f3(lo)}..${f3(hi)} over the book's top (it should rest on it: -0.01..0.025)`);
      }
    }
    if (S.table) {
      const [lo, hi] = rest.L;
      if (lo < -0.005 || hi > 0.035) said(`at his work, his glove lies ${f3(lo)}..${f3(hi)} over the table (it should rest on it: -0.005..0.035)`);
      const W = S.table.work;
      const top = S.table.up + W.up;
      // the head comes down ON the work: at its lowest within 1.5 cm over the work's top, never into it, and over it
      if (lowest.y < top - 0.001) said(`the mallet's head goes down to ${f3(lowest.y)}, into the work (its top ${f3(top)})`);
      if (lowest.y - top > 0.015) said(`the mallet's head comes down no lower than ${f3(lowest.y)}, ${f3(lowest.y - top)} over the work's top: it never meets it`);
      const f = lowest.foot;
      if (f && (-f.max.x < W.aside[0] - 0.005 || -f.min.x > W.aside[1] + 0.005 || f.min.z < W.ahead[0] - 0.005 || f.max.z > W.ahead[1] + 0.005)) said(`the mallet's head comes down at ${f3(-f.max.x)}..${f3(-f.min.x)} to his right, ${f3(f.min.z)}..${f3(f.max.z)} ahead — off the work (${JSON.stringify(W)})`);
      // the tap sounds as the head comes down, not as it is raised
      for (const y of tapAt) if (y - lowest.y > 0.03) said(`a tap sounds with the mallet's head ${f3(y - lowest.y)} over where it comes down`);
      if (!tapAt.length) said('three rounds at his work and not a tap');
      if (nearFace < 0.05) said(`the mallet comes within ${f3(nearFace)} of his head (through his face)`);
    }
    if (S.brazier) {
      if (over.lowest < 0.1) said(`tending, a hand comes down to ${f3(over.lowest)} over the brazier's rim (keep them 0.1 over the flames)`);
      if (over.outside) said(`tending, a hand is not over the coals: ${over.outside}`);
    }
    numbers.push(`${id} at ${his} idle${seen}: ${S.lectern ? `palms ${f3(rest.R[0])}..${f3(rest.R[1])} (R) ${f3(rest.L[0])}..${f3(rest.L[1])} (L) over the book` : ''}${S.table ? `glove ${f3(rest.L[0])}..${f3(rest.L[1])} over the table, the mallet's head down to ${f3(lowest.y)} (the work's top ${f3(S.table.up + S.table.work.up)}; the taps at ${tapAt.map(f3).join(' ')}), never nearer his head than ${f3(nearFace)}` : ''}${S.brazier ? `hands ${f3(over.lowest)} over the rim at their lowest` : ''}`);
  }

  // ---------- given no gaze, his eyes on his work ----------
  if (S.eyes) {
    anim.reset({ ...body.idle });
    let worst = 0;
    for (let n = 0; n < 600; n++) {
      anim.update(DT, { ...body.idle });
      if (n < 120 || n % 10) continue;
      group.updateMatrixWorld(true);
      const head = rig.head;
      const at = head.localToWorld(new THREE.Vector3(0, 0.12, 0));
      const ahead = head.localToWorld(new THREE.Vector3(0, 0.12, 1)).sub(at).normalize();
      const to = new THREE.Vector3(-S.eyes.aside, S.eyes.up, S.eyes.ahead).sub(at).normalize();
      worst = Math.max(worst, ahead.angleTo(to));
    }
    if (worst > 0.35) fault(`at ${his} idle with no one by, ${his} face turns up to ${worst.toFixed(2)} rad off ${his} work (its eyes: ${JSON.stringify(S.eyes)})`);
    numbers.push(`${id}'s face, at ${his} work: within ${worst.toFixed(2)} rad of it`);
  }

  // ---------- her talk: the lantern staff beside her ----------
  if (id === 'idonea') {
    anim.reset({ ...body.talk });
    const room = S.staff;
    const box = new THREE.Box3();
    let foot = [9, -9];
    let grip = 0;
    let through = null;
    for (let n = 0; n < 7 * 60 * 2; n++) {
      anim.update(DT, { ...body.talk });
      if (n < 120 || n % 6) continue;
      group.updateMatrixWorld(true);
      const staff = extras.lanternStaff;
      box.union(boxOf(staff));
      // the staff's line: from its foot up its own +z
      const base = staff.localToWorld(new THREE.Vector3(0, 0, 0));
      const up = staff.localToWorld(new THREE.Vector3(0, 0, 1)).sub(base).normalize();
      foot = [Math.min(foot[0], base.y), Math.max(foot[1], base.y)];
      const hand = handMiddle(body, 0);
      const along = hand.clone().sub(base).dot(up);
      grip = Math.max(grip, hand.clone().sub(base).sub(up.clone().multiplyScalar(along)).length());
      // the shaft outside her gown: at each height of it below her hips, outside the outline of her body there
      const { out, n: count, bone } = posed(body);
      const armBones = new Set(rig.arms.flatMap((a) => [a.upper, a.fore]));
      for (let y = 0.1; y < 0.9 && !through; y += 0.1) {
        const pts = [];
        for (let i = 0; i < count; i++) {
          const py = out[i * 3 + 1];
          if (py > y - 0.05 && py < y + 0.05 && !armBones.has(bone(i))) pts.push([out[i * 3], out[i * 3 + 2]]);
        }
        const k = (y - base.y) / up.y;
        const sx = base.x + up.x * k;
        const sz = base.z + up.z * k;
        if (pts.length > 2 && hull2(pts)(sx, sz)) through = `${f3(y)} up`;
      }
    }
    const inRoom = -box.max.x >= room.aside[0] - 0.03 && -box.min.x <= room.aside[1] && box.min.z >= room.ahead[0] - 0.03 && box.max.z <= room.ahead[1] + 0.03 && box.max.y <= room.top + 0.01;
    if (!inRoom) fault(`talking, her lantern staff takes ${f3(-box.max.x)}..${f3(-box.min.x)} to her right, ${f3(box.min.z)}..${f3(box.max.z)} ahead, up to ${f3(box.max.y)} — not within the room her station gives it (${JSON.stringify(room)})`);
    if (foot[0] < -0.01 || foot[1] > 0.01) fault(`her staff's foot stands ${f3(foot[0])}..${f3(foot[1])} off the floor`);
    if (grip > 0.045) fault(`her right hand comes ${f3(grip)} off her staff's shaft`);
    if (through) fault(`her staff goes through her gown at ${through}`);
    numbers.push(`idonea talking: the staff ${f3(-box.max.x)}..${f3(-box.min.x)} to her right, ${f3(box.min.z)}..${f3(box.max.z)} ahead, up to ${f3(box.max.y)}; its foot ${f3(foot[0])}..${f3(foot[1])}; her hand within ${f3(grip)} of the shaft`);
  }

  // ---------- her talk: the flame upright on her palm ----------
  if (id === 'basilia') {
    anim.reset({ ...body.talk });
    let tilt = 0;
    let rise = [9, -9];
    let off = 0;
    let shown = true;
    for (let n = 0; n < 600; n++) {
      body.group.rotation.y = Math.sin(n * 0.01) * 0.8; // (turned to whoever she talks with)
      anim.update(DT, { ...body.talk, speak: n % 200 < 120 });
      if (n < 120 || n % 6) continue;
      group.updateMatrixWorld(true);
      const flame = extras.flame;
      shown &&= flame.visible && flame.parent?.visible;
      const base = flame.localToWorld(new THREE.Vector3(0, -0.065, 0));
      const tip = flame.localToWorld(new THREE.Vector3(0, 0.065, 0));
      tilt = Math.max(tilt, tip.clone().sub(base).angleTo(new THREE.Vector3(0, 1, 0)));
      const hand = handMiddle(body, 0);
      rise = [Math.min(rise[0], base.y - hand.y), Math.max(rise[1], base.y - hand.y)];
      off = Math.max(off, Math.hypot(base.x - hand.x, base.z - hand.z));
    }
    body.group.rotation.y = 0;
    if (!shown) fault('talking, her flame is not shown');
    if (tilt > 0.05) fault(`her flame leans ${tilt.toFixed(2)} rad off upright`);
    if (rise[0] < 0 || rise[1] > 0.07 || off > 0.03) fault(`her flame's foot stands ${f3(rise[0])}..${f3(rise[1])} over the middle of her hand and ${f3(off)} off it — not on her palm`);
    numbers.push(`basilia talking: the flame within ${tilt.toFixed(3)} rad of upright, its foot ${f3(rise[0])}..${f3(rise[1])} over her hand's middle, ${f3(off)} off it`);
  }

  // ---------- his lean (Elder Oswin's: on his staff, idle and talking alike, turned to whoever he talks with) ----------
  if (id === 'oswin') {
    const staff = extras.staff;
    if (!staff?.isObject3D) fault('has no staff to lean on (extras.staff)');
    // the joint a piece of his skin turns with: what he wears hangs on a joint in a group of its own (bodies.js wear())
    const joints = new Set([rig.body, rig.chest, rig.head, ...rig.legs.flatMap((l) => [l.thigh, l.shin, l.foot]), ...rig.arms.flatMap((a) => [a.upper, a.fore])]);
    const jointOf = (bone) => {
      for (let b = bone; b; b = b.parent) if (joints.has(b)) return b;
      return null;
    };
    const legJoints = new Set(rig.legs.flatMap((l) => [l.thigh, l.shin]));
    const armJoints = new Set(rig.arms.flatMap((a) => [a.upper, a.fore]));
    const ofLeg = (b) => legJoints.has(jointOf(b));
    const ofArm = (b) => armJoints.has(jointOf(b));
    const ofHips = (b) => jointOf(b) === rig.body; // (his hips, and the skirt of his gown that hangs from them)
    const size = group.scale.y;
    const seen = { foot: [9, -9], tilt: 0, ahead: [9, -9], aside: 0, grip: 0, left: 0, leftDown: [9, -9], clear: 9, through: null, legOut: 0, legAt: null, shown: true, hem: [9, -9], cuts: 0 };
    const eye = new THREE.Vector3();
    const local = new THREE.Vector3();
    anim.reset({ ...body.idle });
    // Sixteen seconds as mentors.js has him: at his ease; then a man walks round him and is watched; then he talks
    // with him, turned to him wherever he goes (mentors.js TURN, 2.6 rad a second) and speaking; then left alone.
    let facing = 0;
    for (let n = 0; n < 16 * 60; n++) {
      const t = n * DT;
      const talking = t >= 6 && t < 12;
      const near = t >= 3 && t < 13;
      const round = t * 0.9;
      eye.set(Math.sin(round) * 1.7, 1.45, Math.cos(round) * 1.7);
      if (talking) {
        const to = Math.atan2(eye.x, eye.z);
        const d = Math.atan2(Math.sin(to - facing), Math.cos(to - facing));
        facing += Math.max(-2.6 * DT, Math.min(2.6 * DT, d));
      } else facing += Math.max(-2.6 * DT, Math.min(2.6 * DT, -Math.atan2(Math.sin(facing), Math.cos(facing)))); // back to his post's facing
      group.rotation.y = facing;
      if (talking && n % 240 === 0) anim.nod?.();
      anim.update(DT, { ...(talking ? body.talk : body.idle), gaze: near ? eye : undefined, speak: talking && t % 3 < 2 });
      body.blow();
      if (n < 30 || n % 4) continue;
      group.updateMatrixWorld(true);
      seen.shown &&= staff.visible && staff.parent?.visible !== false;
      // the staff's line: from its foot up its own +z to its head (chores.js `planted`)
      const base = staff.localToWorld(new THREE.Vector3(0, 0, 0));
      const top = staff.localToWorld(new THREE.Vector3(0, 0, 1));
      const up = top.clone().sub(base).normalize();
      seen.foot = [Math.min(seen.foot[0], base.y), Math.max(seen.foot[1], base.y)];
      seen.tilt = Math.max(seen.tilt, up.angleTo(new THREE.Vector3(0, 1, 0)));
      group.worldToLocal(local.copy(base)).multiplyScalar(size); // (his own frame, in metres: +z before him, +x his left)
      seen.ahead = [Math.min(seen.ahead[0], local.z), Math.max(seen.ahead[1], local.z)];
      seen.aside = Math.max(seen.aside, Math.abs(local.x));
      // his right hand on its head, his left laid on it just under
      const right = handMiddle(body, 0);
      seen.grip = Math.max(seen.grip, right.distanceTo(top));
      const left = handMiddle(body, 1);
      const along = left.clone().sub(base).dot(up);
      seen.left = Math.max(seen.left, left.clone().sub(base).sub(up.clone().multiplyScalar(along)).length());
      const down = top.clone().sub(base).length() - along;
      seen.leftDown = [Math.min(seen.leftDown[0], down), Math.max(seen.leftDown[1], down)];
      // the shaft clear of his gown and his legs: at every height of it under his hands, outside the outline of what
      // is drawn of him there (his arms aside: they come to it)
      const tris = skinTriangles(body);
      for (let y = 0.04; y < top.y - 0.12; y += 0.06) {
        const k = (y - base.y) / up.y;
        const gap = outlineGap(tris.cut(y, (b) => !ofArm(b)))(base.x + up.x * k, base.z + up.z * k);
        seen.clear = Math.min(seen.clear, gap);
        if (gap < 0.03 && !seen.through) seen.through = `${f3(y)} up (${f3(gap)} clear of him) at ${t.toFixed(2)} s`;
      }
      // his legs within his gown: every point of his thighs and shins that is above the gown's hem lies inside the
      // outline of what hangs from his hips at that height (the skirt), as he stands and as he steps round
      let hem = Infinity;
      const count = rig.skin.geometry.attributes.position.count;
      for (let i = 0; i < count; i++) if (ofHips(tris.bone(i))) hem = Math.min(hem, tris.out[i * 3 + 1]);
      seen.hem = [Math.min(seen.hem[0], hem), Math.max(seen.hem[1], hem)];
      const bands = new Map(); // (the skirt's outline, a band of heights at a time)
      for (let i = 0; i < count; i++) {
        if (!ofLeg(tris.bone(i))) continue;
        const y = tris.out[i * 3 + 1];
        if (y < hem + 0.015) continue; // (below the hem his shins show, as they should)
        const band = Math.round(y / 0.02);
        if (!bands.has(band)) bands.set(band, outlineGap(tris.cut(band * 0.02, ofHips)));
        const gap = bands.get(band)(tris.out[i * 3], tris.out[i * 3 + 2]);
        if (gap === Infinity) continue; // (nothing of his skirt at that height: above its top, at his hips)
        seen.cuts++;
        if (gap > seen.legOut) {
          seen.legOut = gap;
          seen.legAt = `(${f3(tris.out[i * 3])}, ${f3(y)}, ${f3(tris.out[i * 3 + 2])}) at ${t.toFixed(2)} s`;
        }
      }
    }
    group.rotation.y = 0;
    if (!seen.shown) fault('leaning, his staff is not shown');
    if (seen.foot[0] < -0.01 || seen.foot[1] > 0.01) fault(`his staff's foot stands ${f3(seen.foot[0])}..${f3(seen.foot[1])} off the ground`);
    if (seen.tilt > 0.2) fault(`his staff leans ${seen.tilt.toFixed(2)} rad off upright (a staff leaned on stands)`);
    if (seen.ahead[0] < 0.3 || seen.ahead[1] > 0.5 || seen.aside > 0.15) fault(`his staff's foot stands ${f3(seen.ahead[0])}..${f3(seen.ahead[1])} ahead of his feet and up to ${f3(seen.aside)} aside — not before him`);
    if (seen.grip > 0.045) fault(`his right hand comes ${f3(seen.grip)} off his staff's head`);
    if (seen.left > 0.09 || seen.leftDown[0] < -0.03 || seen.leftDown[1] > 0.12) fault(`his left hand lies ${f3(seen.left)} off the shaft, ${f3(seen.leftDown[0])}..${f3(seen.leftDown[1])} under its head — not on the staff`);
    if (seen.through) fault(`his staff goes through him (or within a shaft's width of him) at ${seen.through}`);
    if (seen.legOut > 0.004) fault(`his leg comes ${f3(seen.legOut)} out through his gown's skirt, at ${seen.legAt}`);
    if (seen.cuts < 2000) fault(`the legs-in-the-gown check saw only ${seen.cuts} points of his legs under his skirt: it is blind`);
    // the gown is a long one: its hem between his knees and his ankles (his knee stands 0.295 of his own lengths up, his ankle 0.05)
    if (seen.hem[0] < 0.09 * size || seen.hem[1] > 0.27 * size) fault(`his gown's hem hangs ${f3(seen.hem[0])}..${f3(seen.hem[1])} over the ground — not between his ankles (${f3(0.09 * size)}) and his knees (${f3(0.27 * size)})`);
    numbers.push(`oswin leaning: the staff's foot ${f3(seen.foot[0])}..${f3(seen.foot[1])} off the ground, ${f3(seen.ahead[0])}..${f3(seen.ahead[1])} ahead of him, within ${seen.tilt.toFixed(2)} rad of upright; his right hand within ${f3(seen.grip)} of its head, his left within ${f3(seen.left)} of the shaft ${f3(seen.leftDown[0])}..${f3(seen.leftDown[1])} under it; the shaft never nearer him than ${f3(seen.clear)}; his legs within his skirt (${seen.cuts} points looked at, the worst ${f3(seen.legOut)} out); its hem ${f3(seen.hem[0])}..${f3(seen.hem[1])} up`);
  }

  // ---------- the knock (Master Gervase's: the face before him at the knocking stone) ----------
  if (id === 'gervase') {
    const K = S.knock;
    const def = choreIs('knock');
    anim.reset({}); // a man standing at his ease, as he comes to the stone
    for (let n = 0; n < 60; n++) {
      anim.update(DT, {});
      body.blow();
    }
    const fist = handVerts(body, 0);
    const raps = [];
    let sounds = [];
    let front = { z: -9 };
    let rising = false;
    let through = null;
    const steps = Math.round(def.period * 60) + 30;
    for (let n = 0; n < steps; n++) {
      const knocking = n < Math.round(def.period * 60);
      anim.update(DT, knocking ? { chore: 'knock' } : {});
      const sound = body.blow();
      if (sound) sounds.push({ sound, n });
      group.updateMatrixWorld(true);
      const skin = rig.skin;
      let z = -9;
      let at = null;
      for (const k of fist) {
        skin.getVertexPosition(k, v).applyMatrix4(skin.matrixWorld);
        if (v.z > z) {
          z = v.z;
          at = v.clone();
        }
      }
      if (z < front.z && rising) raps.push({ ...front, n: n - 1 });
      rising = z > front.z;
      front = { z, at };
      // nothing else of him through the face
      if (n % 2 === 0 && !through) {
        const { out, n: count } = posed(body);
        for (let i = 0; i < count; i++) if (out[i * 3 + 2] > K.ahead + 0.02 && !fist.includes(i)) through = `(${f3(out[i * 3])}, ${f3(out[i * 3 + 1])}, ${f3(out[i * 3 + 2])})`;
      }
    }
    const landed = raps.filter((r) => r.z > K.ahead - 0.06);
    if (landed.length !== 3) fault(`the knock: ${landed.length} raps came near the face (${raps.map((r) => f3(r.z)).join(', ')} ahead), not three`);
    for (const r of landed) {
      if (r.z < K.ahead - 0.015 || r.z > K.ahead + 0.02) fault(`the knock: a rap's knuckles reach ${f3(r.z)} ahead — the face is at ${K.ahead}`);
      if (Math.abs(r.at.y - K.up) > 0.06 || r.at.y < 1.1 || r.at.y > 1.3) fault(`the knock: a rap lands ${f3(r.at.y)} up (at ${K.up}; the stone's knock lies 1.1 to 1.3)`);
      if (Math.abs(-r.at.x - K.aside) > 0.04) fault(`the knock: a rap lands ${f3(-r.at.x)} to his right (at ${K.aside})`);
    }
    for (let i = 1; i < landed.length; i++) {
      const gap = (landed[i].n - landed[i - 1].n) * DT;
      if (Math.abs(gap - 0.2) > 0.04) fault(`the knock: raps ${gap.toFixed(2)} s apart, not 0.2 (sfx.knock's three)`);
    }
    if (sounds.length !== 1 || sounds[0].sound !== 'knock') fault(`the knock: its sounds were ${JSON.stringify(sounds)} — one 'knock' a round`);
    else if (landed[0] && (sounds[0].n > landed[0].n || landed[0].n - sounds[0].n > 3)) fault(`the knock: its sound comes ${landed[0].n - sounds[0].n} steps before the first rap lands`);
    if (through) fault(`the knock: something of him other than his fist goes through the face, at ${through}`);
    numbers.push(`gervase's knock: raps at ${landed.map((r) => `${f3(r.z)} ahead ${f3(r.at.y)} up ${f3(-r.at.x)} right`).join(' / ')}; the sound ${landed[0] ? landed[0].n - sounds[0]?.n : '?'} step(s) before the first`);
  }

  // ---------- blow(): each sound once, then nothing; Sir Warin has none ----------
  {
    anim.reset({ ...body.idle });
    let heard = 0;
    for (let n = 0; n < 600; n++) {
      anim.update(DT, { ...body.idle });
      if (body.blow()) {
        heard++;
        if (body.blow() !== null) fault('blow() gave the same sound twice');
      }
    }
    if (id === 'warin' && heard) fault('Sir Warin gave a sound at his ease');
    if (id === 'gervase' && !heard) fault('ten seconds at his work and not a tap');
  }

  numbers.push(`${id}: ${counted.standing.tris} triangles standing, ${f3(body.height)} to ${his} crown; calls (+shadow) standing ${counted.standing.calls.join('+')}, idle ${counted.idle.calls.join('+')} (after dark ${counted.idleNight.calls.join('+')}), talking ${counted.talk.calls.join('+')} (after dark ${counted.talkNight.calls.join('+')}); with all ${his === 'her' ? 'she' : 'he'} shows ${Math.max(counted.idle.tris, counted.talk.tris)} triangles`);
}

for (const line of numbers) console.log(line);
if (bad.length) {
  console.error(`NOT GOOD:\n  ${bad.join('\n  ')}`);
  process.exit(1);
}
console.log('all good: the five masters stand, work, talk, lean and knock as their stations say');
