// MARTIA'S SMOKE SCENARIOS `city-*` — the first walk through the whole city, in the running game (the
// integration's file, 2026-12-14; the lead's from here). The runner, scripts/smoke-martia.mjs, loads every *.mjs of
// this folder; its head comment is the HOW-TO. This file imports nothing from it.
//
//   city-walk    from the Foregate's spawn on foot through the South Gate, up the Strip, round Clock Square's keep,
//                up North Avenue, out of the North Gate to the signpost — stepped by hand: never stopped but by a
//                wall, never inside a collider, the wall's line crossed only in a gate; the city loaded (its wall
//                time against the walk from the load line); the village, Sir Warin's yard and a foe hidden inside
//                and drawn again outside; E at the signpost offers the road north
//   city-ride    the same mounted (spurred all the way): she gallops on the road, is held to a trot inside, a
//                gate does not stop her, an arcade's lintel does (a man on foot walks under it)
//   city-night   ?hour=22: the panes and lamps lit, the stone not black — the city's own lamps light its streets
//                (lamplight.js, review finding merge-1, RULINGS R43: main's night is dark, its fill 0.08)
//   city-weight  ASSEMBLE's fourteen views (scripts/bench/martia.js CITY_VIEWS, copied) in the game itself:
//                draw calls, triangles and the frame against DESIGN §8 (RULINGS R34 accepts two views over 250k
//                by the world's weight beyond the walls: there the city's own share is held instead), as a table
//   city-crowd   the ONE scenario of the folder that passes &martia=live (the runner's rule 5): the crowd off at
//                60 from the walls and on at 30 (RULINGS R29), walkers on the Strip and none inside a collider, the
//                frame with and without it, and the count by the hour (pages loaded at 8, 19 and 23)
// Each takes 1280×720 pictures at its stops: $CITY_SHOTS/<scenario>-<n>.png (default scripts/bench, under the
// folder the runner is started from). Every walk is stepped by hand inside ONE evaluate per leg (the runner's rule
// 2): `G.player.update(1/60, yaw, G.colliders)` and the glue's `G.martia.update(1/60)` — never a district's step.

const SHOTS = process.env.CITY_SHOTS || 'scripts/bench';
// THE LONGEST SLICE of the city's build (RULINGS R48): the build yields to the frame after each slice, and a slice
// is a frame the player waits on (see the head of city.js for what a slice is). DESIGN §8 asks ≤ 8 ms; it ran to
// 24–54 ms (a site's whole build was one step) until the sites were built a piece a step (city.js SITE_TABLE
// `steps`) and the city's own long steps were cut finer: 6.4–8.7 ms on this box after that, its longest step most
// often the smithy's forge room (one call into the room kit, 5–7 ms, on a slice of its own). The pin keeps headroom
// over that for a busy machine and a garbage collection landing inside a step (6–8 ms seen during the build), and
// still fails a site's whole build in one step.
// (R48's check, 2026-12-17: a garbage collection, or the like, lands inside SOME step of the build in about one load
// in seven on this box: 13–70 ms on a step that is otherwise under a millisecond — a lot, a dressing piece, the
// lamplight — and nothing of the city's can split it. So ONE step over the pin is let pass, said aloud, when the
// longest slice is that step's own; two are not (3f4714e had two or more every load: the smithy's and the
// restaurants' whole builds). And each site built a piece a step must still have about as many pieces as it has
// now (city.js stats().siteSteps: smithy 21, restaurants 64, bar 25, racecourse 81 at R48): half that is the floor,
// so a site gone back to one step fails here every time, whatever a collection does.)
const SLICE_PIN = 12;
const SITE_PIECES = { smithy: 10, restaurants: 32, bar: 12, racecourse: 40 };

// ---------------------------------------------------------------- helpers put IN THE PAGE (window.__cw)
// (one function, handed whole to the page: it may use nothing from this file)
function pageHelpers() {
  const STEP = 1 / 60;
  const G = window.__game;
  const R = G.realm;
  // the map frame, both ways (realm.js toWorld turns about the anchor; its inverse by the two unit axes)
  const O = R.toWorld(0, 0);
  const EX = R.toWorld(1, 0);
  const EZ = R.toWorld(0, 1);
  const ax = { x: EX.x - O.x, z: EX.z - O.z };
  const az = { x: EZ.x - O.x, z: EZ.z - O.z };
  const toMap = (x, z) => ({ mx: (x - O.x) * ax.x + (z - O.z) * ax.z, mz: (x - O.x) * az.x + (z - O.z) * az.z });
  const W = (mx, mz) => R.toWorld(mx, mz);
  // martiaLand.js CITY (frozen by the wiring commit): the wall's line, for a crossing's sign
  const CITY = { x0: -140, x1: 140, z0: -310, z1: -24 };
  const rectGap = (x, z) => {
    const { mx, mz } = toMap(x, z);
    const dx = Math.max(CITY.x0 - mx, 0, mx - CITY.x1);
    const dz = Math.max(CITY.z0 - mz, 0, mz - CITY.z1);
    if (dx || dz) return Math.hypot(dx, dz);
    return -Math.min(mx - CITY.x0, CITY.x1 - mx, mz - CITY.z0, CITY.z1 - mz);
  };
  // a collider holds a point (pad: grown by it; negative: only well inside)
  const holds = (c, x, z, pad = 0) => {
    if (c.r !== undefined) return Math.hypot(x - c.x, z - c.z) < c.r + pad;
    if (c.cos !== undefined) {
      const dx = x - c.x;
      const dz = z - c.z;
      return Math.abs(dx * c.cos - dz * c.sin) < c.halfX + pad && Math.abs(dx * c.sin + dz * c.cos) < c.halfZ + pad;
    }
    return x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad;
  };
  // is it a wall to a body this tall standing on the ground? (floors.js reaches: a lintel from 2.2 up is none to
  // a man, and one to a horse with him up, 2.6)
  const walls = (c, body) => !(Number.isFinite(c.y0) && c.y0 >= body);
  const solidAt = (x, z, body, pad = 0) => G.colliders.find((c) => walls(c, body) && holds(c, x, z, pad)) ?? null;
  const tell = (c) => {
    const at = toMap(c.x ?? (c.minX + c.maxX) / 2, c.z ?? (c.minZ + c.maxZ) / 2);
    const i = G.colliders.indexOf(c);
    return { i, mx: +at.mx.toFixed(2), mz: +at.mz.toFixed(2), r: c.r, halfX: c.halfX, halfZ: c.halfZ, y0: c.y0 };
  };
  const near = (x, z, d) => G.colliders.filter((c) => holds(c, x, z, d)).slice(0, 5).map(tell);
  const glue = () => (G.martia && G.martia.city ? G.martia : null);
  const here = () => {
    const p = G.player.pos;
    const m = toMap(p.x, p.z);
    return { mx: +m.mx.toFixed(2), mz: +m.mz.toFixed(2), gap: +rectGap(p.x, p.z).toFixed(2) };
  };
  // drawn at all / wholly: every mesh under it on layer 0 (world.js homeHandle hides by layers)
  const drawn = (obj) => {
    let all = true;
    let any = false;
    obj.traverse((o) => {
      if (o.isLight || !o.isMesh) return;
      if (o.layers.mask & 1) any = true;
      else all = false;
    });
    return { all, any };
  };
  // what of home is drawn: world.home, the ascent's home objects, and the foe the scenario spawned
  const homeDrawn = () => {
    const g = glue();
    const list = [...(g?.ctx.world.home ?? []).map((h) => ({ id: h.id, object: h.object })), ...(G.ascent.homeObjects?.() ?? [])];
    if (window.__cwFoe) list.push({ id: 'the wolf', object: window.__cwFoe.body.group });
    return list.map((h) => ({ id: h.id, ...drawn(h.object) }));
  };
  // the eye behind him, looking at a map point
  const yawTo = (mx, mz) => {
    const p = G.player.pos;
    const w = W(mx, mz);
    return Math.atan2(w.x - p.x, w.z - p.z) + Math.PI;
  };

  // WALK — on foot along map points, stepped by hand. Stopped = no 0.3 of headway in 2 s.
  function walk(points, { max = 60 * 150 } = {}) {
    const p = G.player;
    let arrived = false;
    p.walkRoute(points.map(([mx, mz]) => W(mx, mz)), () => (arrived = true));
    const out = { arrived: false, steps: 0, stuck: null, pierced: [], crossed: [] };
    let mark = { x: p.pos.x, z: p.pos.z, i: 0 };
    let g0 = rectGap(p.pos.x, p.pos.z);
    for (let i = 0; i < max && !arrived; i++) {
      p.update(STEP, 0, G.colliders);
      glue()?.update(STEP);
      out.steps++;
      const { x, z } = p.pos;
      if (Math.hypot(x - mark.x, z - mark.z) > 0.3) mark = { x, z, i };
      else if (i - mark.i > 120) {
        out.stuck = { ...here(), by: near(x, z, 0.8) };
        break;
      }
      const c = solidAt(x, z, 1.8, -0.05);
      if (c && out.pierced.length < 3) out.pierced.push({ ...here(), c: tell(c) });
      const g1 = rectGap(x, z);
      if ((g0 < 0) !== (g1 < 0)) out.crossed.push({ ...here(), inGate: Math.abs(toMap(x, z).mx) < 3.5 });
      g0 = g1;
    }
    p.route = null;
    out.arrived = arrived;
    out.at = here();
    return out;
  }

  // RIDE — mounted along map points, the keys pressed as a rider presses them (W, and Shift to spur), the eye
  // turned to steer her (player.js: W rides where he looks), stepped by hand. Speeds read from her.
  function ride(points, { spur = true, max = 60 * 120, near: within = 1.6 } = {}) {
    const p = G.player;
    const s = p.riding;
    const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
    key('keydown', 'KeyW');
    if (spur) key('keydown', 'ShiftLeft');
    const out = { arrived: false, steps: 0, stuck: null, pierced: [], crossed: [], topOutside: 0, topInside: 0, inside: 0, settledTop: 0 };
    let k = 0;
    let mark = { x: s.x, z: s.z, i: 0 };
    let g0 = rectGap(s.x, s.z);
    let inFor = 0;
    for (let i = 0; i < max; i++) {
      const w = W(points[k][0], points[k][1]);
      if (Math.hypot(w.x - s.x, w.z - s.z) < within) {
        k++;
        if (k >= points.length) {
          out.arrived = true;
          break;
        }
        continue;
      }
      const yaw = Math.atan2(w.x - s.x, w.z - s.z) + Math.PI;
      p.update(STEP, yaw, G.colliders);
      glue()?.update(STEP);
      out.steps++;
      const g1 = rectGap(s.x, s.z);
      if (g1 < 0) {
        inFor += STEP;
        out.topInside = Math.max(out.topInside, s.speed);
        if (inFor > 1.5) out.settledTop = Math.max(out.settledTop, s.speed);
      } else {
        inFor = 0;
        out.topOutside = Math.max(out.topOutside, s.speed);
      }
      if (Math.hypot(s.x - mark.x, s.z - mark.z) > 0.3) mark = { x: s.x, z: s.z, i };
      else if (i - mark.i > 120) {
        out.stuck = { ...here(), speed: +s.speed.toFixed(2), by: near(s.x, s.z, 1.6) };
        break;
      }
      const c = solidAt(s.x, s.z, 2.6, -0.05);
      if (c && out.pierced.length < 3) out.pierced.push({ ...here(), c: tell(c) });
      if ((g0 < 0) !== (g1 < 0)) out.crossed.push({ ...here(), inGate: Math.abs(toMap(s.x, s.z).mx) < 3.5 });
      g0 = g1;
    }
    key('keyup', 'KeyW');
    key('keyup', 'ShiftLeft');
    out.at = here();
    out.speed = +s.speed.toFixed(2);
    out.cap = p.paceCap ?? null;
    return out;
  }

  // the frame: five renders each waited out (readPixels), the middle one's ms; calls and triangles of the last
  // (RULINGS R38: the median of 5, not of 3 — one stray slow frame of a shared machine no longer decides a view;
  // the line itself stays 400 ms)
  function frame(camera) {
    const r = G.renderer;
    const gl = r.getContext();
    const px = new Uint8Array(4);
    r.render(G.scene, camera); // (warm)
    const times = [];
    for (let i = 0; i < 5; i++) {
      const a = performance.now();
      r.render(G.scene, camera);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      times.push(performance.now() - a);
    }
    return { calls: r.info.render.calls, tris: r.info.render.triangles, ms: Math.round(times.sort((a, b) => a - b)[2]) };
  }

  window.__cw = { toMap, W, rectGap, holds, solidAt, near, tell, glue, here, drawn, homeDrawn, yawTo, walk, ride, frame, CITY };
  return true;
}

// ---------------------------------------------------------------- helpers on this side
// the page at 1280×720, a save seeded, the game loaded, the helpers in, him at the Foregate's spawn and the city
// built (the respawn within 260 of the walls is what starts its load: gate.js LOAD_WITHIN)
async function begin(t, { query = '', save = {} } = {}) {
  await t.page.setViewport({ width: 1280, height: 720 });
  await t.seed(t.save({ rank: 'Knight', coins: 200, ...save }));
  await t.load(query);
  if (!t.want(await t.until(() => !!window.__game?.martia && !!window.__game?.realm), 'the game never published __game')) return false;
  await t.g(pageHelpers);
  const from = await t.g(() => {
    const G = window.__game;
    const sp = G.realm.FOREGATE.spawn;
    window.__cwLoadAt = performance.now();
    window.__cwBuiltBefore = !!G.scene.getObjectByName('martia-map');
    // the frames drawn while the city loads: the build yields to the frame after each ~3 ms slice, so in this
    // software renderer (a frame of the world ~0.3 s) its wall time is the renderer's, not the build's; a frame count
    // is what the load costs at the game's own 60 frames a second (one slice a frame at the least)
    window.__cwFrames = 0;
    window.__cwLoading = true;
    const count = () => {
      if (!window.__cwLoading) return;
      window.__cwFrames++;
      requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
    G.player.respawn(sp.x, sp.z);
    G.player.faceToward?.(sp.x + Math.sin(sp.facing), sp.z + Math.cos(sp.facing));
    G.player.setEnabled(true);
    return window.__cw.here();
  });
  const ready = await t.g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 90000))]));
  if (!t.want(ready, 'the city was never built (__game.martia.ready did not settle in 90 s)')) return false;
  const built = await t.g(() => ({ wallMs: Math.round(performance.now() - window.__cwLoadAt), frames: ((window.__cwLoading = false), window.__cwFrames), before: window.__cwBuiltBefore, stats: (({ buildMs, buildWallMs, longestSliceMs, sliced, longestStep, slowSteps, siteSteps }) => ({ buildMs, buildWallMs, longestSliceMs, sliced, longestStep, slowSteps, siteSteps }))(window.__game.martia.city.stats()) }));
  return { from, built };
}

async function shoot(t, name, look, { pitch = 0.26, dist = 7, wait = 2200 } = {}) {
  await t.g(([mx, mz, pitch, dist]) => window.__game.orbitCam.setView(window.__cw.yawTo(mx, mz), pitch, dist), [look[0], look[1], pitch, dist]);
  await t.wait(wait);
  await t.page.screenshot({ path: `${SHOTS}/${name}.png` });
}

const say = (s) => JSON.stringify(s);
const legOk = (t, name, leg) => {
  t.want(leg.arrived && !leg.stuck, `${name}: he did not get through (stopped): ${say({ stuck: leg.stuck, at: leg.at })}`);
  t.want(leg.pierced.length === 0, `${name}: he stood inside a collider: ${say(leg.pierced)}`);
  t.want(leg.crossed.every((c) => c.inGate), `${name}: the wall's line crossed outside a gate: ${say(leg.crossed)}`);
};

// ---------------------------------------------------------------- city-walk
async function cityWalk(t) {
  const { g, want } = t;
  const b = await begin(t);
  if (!b) return;
  // the load: from the respawn at the Foregate (gap ~47.6) to the glue alive. The build's own work is its buildMs
  // (DESIGN §8: ≤ 1.2 s, in slices ≤ 8 ms); it yields to the frame after each slice, so it takes at most one frame a
  // slice — counted here, and how far a man walks (4.2 a second) in that many frames at 60 a second, against the
  // gap he stood at and the 260 from the load line to the walls. This browser's wall time is printed too: it is
  // its software renderer's frame (~0.3 s), not the build's, so it is not the measure.
  const walked = (b.built.frames / 60) * 4.2;
  console.log(`city-walk: the city built ${b.built.frames} frames (${b.built.wallMs} ms of this software renderer's wall time) after he stood at the Foregate (gap ${b.from.gap}): ${say(b.built.stats)}; at 60 frames a second a walker covers ${walked.toFixed(1)} in that time`);
  want(!b.built.before, 'the city stood before he came within 260 of it');
  want(b.built.stats.buildMs <= 1200, `the city's build took ${b.built.stats.buildMs} ms of work (DESIGN §8: ≤ 1.2 s)`);
  const st = b.built.stats;
  const over = (st.slowSteps ?? []).map((s) => ({ s, ms: parseFloat(s.slice(s.lastIndexOf(' ') + 1)) })).filter((x) => x.ms > SLICE_PIN);
  const stray = over.length === 1 && st.longestSliceMs <= over[0].ms + 3.5; // (a slice is its long step and ≤ 3 ms more)
  want(st.sliced && over.length <= 1 && (st.longestSliceMs <= SLICE_PIN || stray), `the city's longest slice was ${st.longestSliceMs} ms (≤ ${SLICE_PIN}, or one stray step alone over it: RULINGS R48; its longest step ${say(st.longestStep)}, every step over 6 ms: ${say(st.slowSteps)})`);
  if (over.length === 1) console.log(`city-walk: one step over ${SLICE_PIN} ms let pass (${over[0].s}): a pause that is not the city's own work, as a collection is`);
  const fewer = Object.entries(SITE_PIECES).filter(([id, n]) => !((st.siteSteps?.[id] ?? 0) >= n));
  want(fewer.length === 0, `a site was built in fewer pieces than its floor (a site's whole build in one step again?): ${say(fewer)}; its pieces ${say(st.siteSteps)}`);
  want(260 - walked > 200 && walked < b.from.gap, `the city is built too slowly to stand before he reaches the gate: ${b.built.frames} frames from gap ${b.from.gap}`);

  // a foe of the Ascension's, out in the village, for the hide rule
  await g(() => {
    const G = window.__game;
    window.__cwFoe = G.ascent.foes.spawn('wolf', -28, 22, { home: { x: -28, z: 22, r: 2 }, band: 'city-smoke', seed: 7 });
    return true;
  });
  await shoot(t, 'city-walk-1', [0, -40], { pitch: 0.2, dist: 6 }); // at the Foregate's spawn, the South Gate ahead
  const outside0 = await g(() => window.__cw.homeDrawn());
  want(outside0.every((h) => h.all), `at the Foregate something of home is not drawn: ${say(outside0.filter((h) => !h.all))}`);

  // 1. through the South Gate into Gate Square
  const leg1 = await g(() => window.__cw.walk([[0.5, 8], [0, -18], [0, -30], [0, -38]]));
  legOk(t, 'the South Gate', leg1);
  want(leg1.crossed.length === 1, `crossing into the city at the South Gate: ${say(leg1.crossed)}`);
  const inside = await g(() => ({ home: window.__cw.homeDrawn(), state: window.__game.martia.state(), peaceful: window.__game.player.peaceful }));
  want(inside.state.inside && inside.peaceful, `inside the gate the city does not hold him: ${say(inside.state)}`);
  want(inside.home.every((h) => !h.any), `inside the walls still drawn: ${say(inside.home.filter((h) => h.any))}`);
  await shoot(t, 'city-walk-2', [0, -100], { pitch: 0.22, dist: 7 }); // Gate Square, looking up the Strip

  // 2. up the Strip (its carriageway, clear of the stalls at its kerbs)
  const leg2 = await g(() => window.__cw.walk([[0, -60], [0, -100]]));
  legOk(t, 'the Strip, south half', leg2);
  await shoot(t, 'city-walk-3', [0, -150], { pitch: 0.24, dist: 7 });
  await shoot(t, 'city-walk-4', [-30, -100], { pitch: 0.3, dist: 9 }); // across the west arcade's front
  const leg3 = await g(() => window.__cw.walk([[0, -146]]));
  legOk(t, 'the Strip, north half', leg3);
  await shoot(t, 'city-walk-5', [0, -60], { pitch: 0.24, dist: 7 }); // back down the Strip

  // 3. Clock Square, round its keep (the clock tower and the fountain will stand in it: x −17…17, z −196…−162)
  // (into the square first, then east along its south side: the Strip's arcades end at z −151.8, a line straight
  // from the Strip to x 21 cuts the east one's corner; and back along its north side to the avenue's middle before
  // turning into it: the avenue is 16 wide, its corner terraces at x ±8 from z −206, a lamp at (9, −205.3))
  const leg4 = await g(() => window.__cw.walk([[0, -157], [21, -158], [22, -201], [0, -201], [0, -210]]));
  legOk(t, 'Clock Square', leg4);
  await shoot(t, 'city-walk-6', [0, -175], { pitch: 0.32, dist: 10 }); // back over the square
  const foeIn = await g(() => {
    const G = window.__game;
    // a foe spawned while he is inside is hidden too (RULINGS R26)
    const at = G.realm.toWorld(-2, 30);
    window.__cwFoe2 = G.ascent.foes.spawn('wolf', at.x, at.z, { home: { x: at.x, z: at.z, r: 2 }, band: 'city-smoke', seed: 8 });
    for (let i = 0; i < 40; i++) window.__game.martia.update(1 / 60);
    return window.__cw.drawn(window.__cwFoe2.body.group);
  });
  want(!foeIn.any, `a foe spawned while he is inside the walls is drawn: ${say(foeIn)}`);

  // 4. North Avenue to the North Gate
  await shoot(t, 'city-walk-7', [0, -300], { pitch: 0.2, dist: 7 });
  const leg5 = await g(() => window.__cw.walk([[0, -260], [0, -302]]));
  legOk(t, 'North Avenue', leg5);
  await shoot(t, 'city-walk-8', [0, -330], { pitch: 0.2, dist: 7 }); // the North Gate ahead

  // 5. out of the North Gate to the signpost
  const leg6 = await g(() => window.__cw.walk([[0, -309], [0.6, -313], [1.2, -315]]));
  legOk(t, 'the North Gate', leg6);
  want(leg6.crossed.length === 1, `crossing out of the city at the North Gate: ${say(leg6.crossed)}`);
  const out = await g(() => {
    for (let i = 0; i < 40; i++) window.__game.martia.update(1 / 60);
    return { home: window.__cw.homeDrawn(), state: window.__game.martia.state(), peaceful: window.__game.player.peaceful, foe2: window.__cw.drawn(window.__cwFoe2.body.group) };
  });
  want(!out.state.inside, `beyond the North Gate the city still holds him: ${say(out.state)}`);
  want(out.home.every((h) => h.all) && out.foe2.all, `beyond the North Gate home is not drawn again: ${say(out.home.filter((h) => !h.all))} ${say(out.foe2)}`);
  await shoot(t, 'city-walk-9', [0, -290], { pitch: 0.22, dist: 7 }); // the North Gate from the road
  const offer = await t.prompt();
  want(/road north to Highstrand/.test(offer), `at the signpost the prompt says “${offer}”`);
  await t.page.keyboard.press('KeyE');
  const asked = await t.until(() => document.body.classList.contains('talking'), null, 8000);
  const words = await g(() => document.getElementById('talk')?.textContent ?? document.body.innerText.slice(0, 400));
  want(asked && /Highstrand/.test(words), `E at the signpost did not offer the road north: ${words.slice(0, 200)}`);
  await g(() => window.__game.folk.leaveTalk());
  console.log(`city-walk: ${[leg1, leg2, leg3, leg4, leg5, leg6].map((l) => l.steps).join('+')} steps; in at ${say(leg1.crossed)}; out at ${say(leg6.crossed)}`);
}

// ---------------------------------------------------------------- city-ride
async function cityRide(t) {
  const { g, want } = t;
  const today = new Date().toISOString().slice(0, 10);
  const b = await begin(t, { save: { horse: { bought: today, name: 'Bess' } } });
  if (!b) return;
  // Bess stood at the Foregate's spawn, him beside her, up
  await g(() => {
    const G = window.__game;
    const sp = G.realm.FOREGATE.spawn;
    G.horse.stand({ x: sp.x, z: sp.z, facing: sp.facing });
    const s = G.horse.steed();
    G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
    G.player.setEnabled(true);
    G.horse.mount();
    return true;
  });
  if (!want(await t.until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 20000), 'he never got up on Bess')) return;
  await shoot(t, 'city-ride-1', [0, -40], { pitch: 0.2, dist: 7 });

  // 1. spurred at the South Gate from the Foregate: a gallop outside, a trot inside, the gate no stop
  const leg1 = await g(() => window.__cw.ride([[0.5, 4], [0, -18], [0, -40], [0, -70]]));
  legOk(t, 'mounted, the South Gate', leg1);
  console.log(`city-ride: outside top ${leg1.topOutside.toFixed(2)}, inside top ${leg1.topInside.toFixed(2)}, settled ${leg1.settledTop.toFixed(2)}, cap ${leg1.cap}`);
  want(leg1.topOutside > 6.5, `spurred on the road she never went past a trot (${leg1.topOutside.toFixed(2)}): the cap is not tried`);
  want(leg1.settledTop <= 6 + 1e-6 && leg1.cap === 6, `inside the walls she was not held to a trot: ${say({ settled: leg1.settledTop, cap: leg1.cap })}`);
  await shoot(t, 'city-ride-2', [0, -120], { pitch: 0.22, dist: 7 });

  // 2. an arcade's lintel stops her (she is 2.6 high with him up); a man on foot walks under it
  const bay = await g(() => {
    const cw = window.__cw;
    // the Strip's long west arcade (map x −11…−6, z −136.05…−98.45): a bay a man can walk into, straight from the
    // carriageway, nothing in the way of her but the lintel
    for (let z = -101; z > -134; z -= 0.25) {
      let man = true;
      let horse = true;
      for (let x = -1; x >= -8.6; x -= 0.1) {
        const w = cw.W(x, z);
        if (cw.solidAt(w.x, w.z, 1.8, 0.45)) man = false;
        // (her way to it: nothing on the ground — the lintel itself, y0 2.2, left out — within her circles' reach)
        if (x > -6 && cw.solidAt(w.x, w.z, 2.2, 0.7)) horse = false;
      }
      if (man && horse) return z;
    }
    return null;
  });
  if (!want(bay !== null, 'no bay of the west arcade could be walked into')) return;
  const toBay = await g((z) => window.__cw.ride([[0, z]], { spur: false, near: 0.8 }), bay);
  const lintel = await g((z) => {
    const r = window.__cw.ride([[-8.5, z]], { spur: false, max: 60 * 6, near: 0.5 });
    const s = window.__game.player.riding;
    return { ...r, her: window.__cw.toMap(s.x, s.z) };
  }, bay);
  want(toBay.arrived, `she did not come to the bay at z ${bay}: ${say(toBay)}`);
  want(!lintel.arrived && lintel.her.mx > -6 && lintel.speed < 0.5, `the arcade's lintel did not stop her: ${say(lintel)}`);
  await shoot(t, 'city-ride-3', [-9, bay], { pitch: 0.18, dist: 6 });
  const manUnder = await g((z) => {
    const G = window.__game;
    const cw = window.__cw;
    // down off her at once, she led back out of his way (onto the carriageway, facing up the Strip), and he walks
    // from the carriageway's edge straight into the walk
    G.player.dismount({ atOnce: true });
    const w = cw.W(3, z);
    G.horse.stand({ x: w.x, z: w.z, facing: G.player.facing });
    const from = cw.W(-2, z);
    G.player.respawn(from.x, from.z);
    return cw.walk([[-8.5, z]]);
  }, bay);
  want(manUnder.arrived && !manUnder.pierced.length, `a man on foot did not walk under the arcade's lintel: ${say(manUnder)}`);
  await shoot(t, 'city-ride-4', [-9, bay - 8], { pitch: 0.18, dist: 5 });

  // 3. up again, and on up the Strip, round Clock Square, North Avenue, out of the North Gate
  await g(() => {
    const G = window.__game;
    const s = G.horse.steed();
    G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
    G.player.setEnabled(true);
    G.horse.mount();
    return true;
  });
  if (!want(await t.until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 20000), 'he never got up on Bess again')) return;
  const leg3 = await g(() => window.__cw.ride([[0, -120], [0, -146], [0, -157], [23, -157], [23, -201], [0, -201], [0, -212], [0, -300]]));
  legOk(t, 'mounted, the Strip to North Avenue', leg3);
  want(leg3.topInside <= 6 + 1e-6, `spurred in the streets she went faster than a trot: ${leg3.topInside.toFixed(2)}`);
  await shoot(t, 'city-ride-5', [0, -330], { pitch: 0.2, dist: 7 });
  const leg4 = await g(() => window.__cw.ride([[0, -309], [0, -314], [1, -322]]));
  legOk(t, 'mounted, the North Gate', leg4);
  const after = await g(() => {
    for (let i = 0; i < 30; i++) window.__game.martia.update(1 / 60);
    return { cap: window.__game.player.paceCap ?? null, inside: window.__game.martia.state().inside };
  });
  want(after.cap === null && !after.inside, `beyond the North Gate she is still held: ${say(after)}`);
  await shoot(t, 'city-ride-6', [0, -290], { pitch: 0.2, dist: 8 });
}

// ---------------------------------------------------------------- city-night
async function cityNight(t) {
  const { g, want } = t;
  const b = await begin(t, { query: 'hour=22' });
  if (!b) return;
  const lead = await g(() => window.__cw.walk([[0.5, 8], [0, -18], [0, -40]]));
  legOk(t, 'the South Gate at night', lead);
  // what of the image is lit and what is black: lit (a pane's or a lamp's warm amber) over the whole frame — the
  // night sky is never that color, and the panes stand high in the view — and black over its lower 60% (the street
  // and the fronts, not the sky). (readPixels' row 0 is the image's BOTTOM row.) The bar, black < 5%, was set before
  // main darkened the night; measured with this same reading at 22:00 main's own village is 37% black on the green
  // (by its fire) and 46% in its lane, the road 39%, the Foregate's yard 75% (merge-1, 2026-12-16). It stands for
  // the city all the same, which has a lamp every 18 m or so and lit shops: its lamplight meets it (1–4%).
  const read = async (name, look, opts) => {
    await shoot(t, name, look, opts);
    return g(() => {
      const G = window.__game;
      const r = G.renderer;
      r.render(G.scene, G.camera);
      const gl = r.getContext();
      const w = gl.drawingBufferWidth;
      const h = gl.drawingBufferHeight;
      const px = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
      let black = 0;
      let warm = 0;
      let n = 0;
      let sum = 0;
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const i = (y * w + x) * 4;
          if (px[i] > 170 && px[i + 1] > 110 && px[i] - px[i + 2] > 60) warm++;
          if (y >= Math.floor(h * 0.6)) continue;
          const L = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
          n++;
          sum += L;
          if (L < 0.03) black++;
        }
      }
      return { black: +(black / n).toFixed(3), warm, mean: +(sum / n).toFixed(3) };
    });
  };
  const gateSq = await read('city-night-1', [0, -100], { pitch: 0.2, dist: 7 });
  await g(() => window.__cw.walk([[0, -95]]));
  const strip = await read('city-night-2', [0, -150], { pitch: 0.2, dist: 7 });
  const back = await read('city-night-3', [0, -40], { pitch: 0.3, dist: 9 });
  // the panes: how many of the Strip's pane vertices are lit (a lit pane is warm: its red well over its blue)
  const panes = await g(() => {
    // (the district's panes are its slice of the whole city's: its geometry's draw range over the shared buffer)
    const m = window.__game.scene.getObjectByName('martia-panes-strip');
    const c = m?.geometry.attributes.color;
    if (!c) return null;
    const from = m.geometry.drawRange.start;
    const to = Math.min(c.count, from + m.geometry.drawRange.count);
    let lit = 0;
    for (let v = from; v < to; v++) if (c.getX(v) > 0.5 && c.getX(v) - c.getZ(v) > 0.2) lit++;
    return { lit, of: to - from };
  });
  // the lamplight (lamplight.js): its night full, its tint warm, main's window glows shown (Rich), no light added
  const lamp = await g(() => {
    const G = window.__game;
    const L = G.martia.city.lamplight;
    let lights = 0;
    G.scene.traverse((o) => o.isLight && lights++);
    if (!L) return null;
    // its weight, in the last view (the Strip, looking back south): the frame with the lamplight and without it
    // (its setNight(0): the lamp code out of the city's programs, the glows hidden — the frame as it was before it);
    // main's glows are its one added draw
    const night = L.night();
    const tint = L.uniforms.uLampTint.value.toArray().map((c) => +c.toFixed(3));
    const glows = L.halos?.points.visible ?? null;
    const on = window.__cw.frame(G.camera);
    L.setNight(0);
    const off = window.__cw.frame(G.camera);
    L.setNight(night);
    window.__cw.frame(G.camera); // (the night's programs drawn again before the rest)
    return { night, tint, glows, lights, on, off };
  });
  console.log(`city-night: gate square ${say(gateSq)} · strip ${say(strip)} · back ${say(back)} · panes of the Strip ${say(panes)} · the lamplight ${say(lamp)}`);
  want(panes && panes.lit > 200, `at 22:00 the Strip's panes are not lit: ${say(panes)}`);
  want(lamp && lamp.night > 0.9 && lamp.tint[0] > lamp.tint[2] && lamp.tint[2] > 0 && lamp.glows === true, `at 22:00 the city's lamplight is not on (its night, a warm tint, the glows): ${say(lamp)}`);
  want(lamp && lamp.on.calls - lamp.off.calls <= 1, `at 22:00 the city's lamplight costs more than one draw: ${say(lamp)}`);
  for (const [name, r] of [['Gate Square', gateSq], ['the Strip', strip], ['the Strip, back', back]]) {
    want(r.warm > 300, `at 22:00, ${name}: no lit windows or lamps to be seen (${r.warm} warm pixels)`);
    want(r.black < 0.05, `at 22:00, ${name}: ${(r.black * 100).toFixed(1)}% of the street and its fronts is black`);
  }
}

// ---------------------------------------------------------------- city-weight
// scripts/bench/martia.js CITY_VIEWS (ASSEMBLE's weight table), copied: him (map), the point looked at (map, height)
// and, for the one raised view, the eye (map, height over the ground)
const VIEWS = {
  'city-south-gate': { him: [0, -19], look: [0, -70, 3] },
  'city-gate-square': { him: [4, -34], look: [-10, -44, 3] },
  'city-strip-south': { him: [0, -52], look: [0, -110, 3] },
  'city-strip-middle': { him: [-3, -100], look: [0, -150, 3] },
  'city-strip-north-n': { him: [0, -146], look: [0, -200, 4] },
  'city-strip-north-s': { him: [0, -150], look: [0, -90, 3] },
  'city-clock-square': { him: [-24, -157], look: [0, -179, 4] },
  'city-artificers': { him: [-60, -162], look: [-80, -185, 3] },
  'city-gear-street': { him: [-31, -179], look: [-70, -179, 3] },
  'city-north-avenue': { him: [0, -214], look: [0, -300, 4] },
  'city-bar-street': { him: [40, -200], look: [60, -205, 2] },
  'city-racecourse-gate': { him: [44, -123], look: [56, -123, 2.5] },
  'city-over-wall': { him: [60, 10], eye: [75, 20, 24], look: [0, -170, 0] },
  'city-road-180': { him: 'road-180', look: [0, -167, 6] },
};
// RULINGS R34: these two are over 250k by the world's weight beyond the walls; the city's own share is held there
// (R37: the city's fabric PLUS every district site, 85,000 — 60k the city's, 25k the districts'; was 60,000)
const WORLD_HEAVY = { 'city-strip-north-s': 1, 'city-road-180': 1 };
const BUDGET = { calls: 120, tris: 250000, ms: 400, cityTris: 85000 };

async function cityWeight(t) {
  const { g, want } = t;
  const b = await begin(t);
  if (!b) return;
  const rows = [];
  let n = 0;
  for (const [name, v] of Object.entries(VIEWS)) {
    // him there, the world stepped by itself a moment (the LOD, the sky, the hide rule as the game runs them)
    await g((v) => {
      const G = window.__game;
      const cw = window.__cw;
      let him = v.him;
      if (him === 'road-180') {
        const R = G.realm;
        for (let d = R.ROAD.length; d > 0; d -= 0.5) {
          const p = R.ROAD.at(d);
          if (G.martia.city.gap(p.x, p.z) >= 180) {
            const m = cw.toMap(p.x, p.z);
            him = [m.mx, m.mz];
            break;
          }
        }
      }
      const w = cw.W(him[0], him[1]);
      G.player.respawn(w.x, w.z);
      G.player.faceToward?.(cw.W(v.look[0], v.look[1]).x, cw.W(v.look[0], v.look[1]).z);
      G.orbitCam.setView(cw.yawTo(v.look[0], v.look[1]), 0.38, 6);
      window.__cwHim = him;
      return true;
    }, v);
    await t.wait(1500);
    if (n++ < 14) await t.page.screenshot({ path: `${SHOTS}/city-weight-${n}.png` });
    const row = await g((v) => {
      const G = window.__game;
      const cw = window.__cw;
      const him = window.__cwHim;
      const hw = cw.W(him[0], him[1]);
      const ground = (x, z) => G.player.groundAt(x, z);
      const lw = cw.W(v.look[0], v.look[1]);
      const look = { x: lw.x, y: ground(lw.x, lw.z) + v.look[2], z: lw.z };
      const cam = G.camera.clone();
      const himY = ground(hw.x, hw.z);
      if (v.eye) {
        const ew = cw.W(v.eye[0], v.eye[1]);
        cam.position.set(ew.x, ground(ew.x, ew.z) + v.eye[2], ew.z);
      } else {
        const dx = look.x - hw.x;
        const dz = look.z - hw.z;
        const len = Math.hypot(dx, dz) || 1;
        const ex = hw.x - (dx / len) * 5.6;
        const ez = hw.z - (dz / len) * 5.6;
        cam.position.set(ex, Math.max(ground(ex, ez), himY) + 3.6, ez);
      }
      cam.lookAt(look.x, look.y, look.z);
      cam.updateMatrixWorld();
      // the city's LOD for this eye, and the glue's rules for where he stands (as one step of the game makes them)
      G.martia.city.update(0.3, G.player.pos, cam);
      G.martia.update(1 / 60);
      const all = cw.frame(cam);
      // the city's own share: everything else out of the draw but the lights
      const city = G.martia.city;
      const kept = [];
      for (const c of G.scene.children) {
        if (c === city.root || c === city.live || c.isLight || !c.visible) continue;
        kept.push(c);
        c.visible = false;
      }
      G.renderer.render(G.scene, cam);
      const own = { calls: G.renderer.info.render.calls, tris: G.renderer.info.render.triangles };
      // a view near or over the calls budget: what the world's share is made of (each top-level part drawn alone)
      let parts = null;
      if (all.calls > 110) {
        city.root.visible = false;
        if (city.live) city.live.visible = false;
        for (const c of kept) c.visible = false;
        parts = [];
        G.renderer.render(G.scene, cam);
        const base = G.renderer.info.render.calls;
        kept.forEach((c, i) => {
          c.visible = true;
          G.renderer.render(G.scene, cam);
          const calls = G.renderer.info.render.calls - base;
          if (calls > 0) {
            const named = [];
            c.traverse((o) => { if (o !== c && o.name && named.length < 3) named.push(o.name); });
            parts.push({ part: c.name || `${c.type}#${i}${named.length ? ` (${named.join(', ')})` : ''}`, calls, tris: G.renderer.info.render.triangles });
          }
          c.visible = false;
        });
        city.root.visible = true;
        if (city.live) city.live.visible = true;
        parts.sort((a, b) => b.calls - a.calls);
      }
      for (const c of kept) c.visible = true;
      const s = city.stats();
      return { ...all, parts, cityCalls: own.calls, cityTris: own.tris, gap: +city.gap(hw.x, hw.z).toFixed(1), blocks: `${s.blocks.full}/${s.blocks.dressed}`, inside: G.martia.state().inside };
    }, v);
    rows.push({ name, ...row });
  }
  const pad = (s, n) => String(s).padEnd(n);
  const lines = [`${pad('view', 22)} ${pad('calls', 6)} ${pad('tris', 8)} ${pad('ms', 5)} ${pad('city calls', 11)} ${pad('city tris', 10)} ${pad('gap', 7)} ${pad('full/dressed', 13)} home`];
  for (const r of rows) lines.push(`${pad(r.name, 22)} ${pad(r.calls, 6)} ${pad(r.tris, 8)} ${pad(r.ms, 5)} ${pad(r.cityCalls, 11)} ${pad(r.cityTris, 10)} ${pad(r.gap, 7)} ${pad(r.blocks, 13)} ${r.inside ? 'hidden' : 'shown'}`);
  console.log(`city-weight (the game itself at 1280×720, SwiftShader; budgets ≤ ${BUDGET.calls} calls, ≤ ${BUDGET.tris} triangles, ≤ ${BUDGET.ms} ms):\n${lines.join('\n')}`);
  for (const r of rows) {
    if (!r.parts) continue;
    console.log(`  ${r.name}, the world's parts drawn alone (calls, triangles, with the shadow pass; the shadow-casting light's own pass is in each):`);
    for (const p of r.parts.slice(0, 16)) console.log(`    ${pad(p.calls, 4)} ${pad(p.tris, 8)} ${p.part}`);
  }
  for (const r of rows) {
    want(r.calls <= BUDGET.calls, `${r.name}: ${r.calls} draw calls (≤ ${BUDGET.calls})`);
    want(r.ms <= BUDGET.ms, `${r.name}: a frame of ${r.ms} ms (≤ ${BUDGET.ms})`);
    if (WORLD_HEAVY[r.name]) want(r.cityTris <= BUDGET.cityTris, `${r.name}: the city's own share is ${r.cityTris} triangles (≤ ${BUDGET.cityTris}; RULINGS R34, R37)`);
    else want(r.tris <= BUDGET.tris, `${r.name}: ${r.tris} triangles (≤ ${BUDGET.tris})`);
  }
}

// ---------------------------------------------------------------- city-crowd
async function cityCrowd(t) {
  const { g, want } = t;
  // the walkers (crowd.js writes each walker's hips as the first of its 7 bones: the hips' place is his place)
  const crowdNow = () =>
    g(() => {
      const G = window.__game;
      const cw = window.__cw;
      const obj = G.martia.city.live.getObjectByName('martia-crowd');
      const st = G.martia.city.stats().crowd;
      if (!obj || !st) return { none: true };
      const mesh = obj.children.find((c) => c.isSkinnedMesh || c.isMesh);
      const m = mesh?.skeleton?.boneMatrices;
      const walkers = [];
      for (let k = 0; m && k < st.shown; k++) walkers.push({ x: m[k * 7 * 16 + 12], z: m[k * 7 * 16 + 14] });
      const onStrip = walkers.filter((w) => {
        const p = cw.toMap(w.x, w.z);
        return p.mx > -11 && p.mx < 11 && p.mz > -152 && p.mz < -48;
      }).length;
      const inWall = walkers.filter((w) => cw.solidAt(w.x, w.z, 1.8, -0.1)).map((w) => ({ ...cw.toMap(w.x, w.z), by: cw.near(w.x, w.z, 0) }));
      return { visible: obj.visible, shown: st.shown, want: st.want, mode: st.mode, tris: st.triangles, onStrip, inWall: inWall.slice(0, 4), inWallN: inWall.length };
    });
  const stepAt = (mx, mz, seconds) =>
    g(([mx, mz, seconds]) => {
      const G = window.__game;
      const w = window.__cw.W(mx, mz);
      G.player.respawn(w.x, w.z);
      for (let i = 0; i < seconds * 60; i++) {
        G.martia.city.update(1 / 60, G.player.pos, G.camera, { riding: false });
        G.martia.update(1 / 60);
      }
      return window.__cw.here();
    }, [mx, mz, seconds]);

  const b = await begin(t, { query: 'martia=live' });
  if (!b) return;
  const live = await g(() => window.__game.martia.ctx.quiet === false && !!window.__game.martia.city.stats().crowd);
  if (!want(live, 'under &martia=live the city is quiet, or has no crowd')) return;
  // RULINGS R29: off at 60 from the walls, on at 30 (the streets seen through the open gate already alive)
  await stepAt(0, 36, 2);
  const at60 = await crowdNow();
  await stepAt(0, 6, 3);
  const at30 = await crowdNow();
  want(!at60.visible && at60.tris === 0, `at 60 from the walls the crowd is on: ${say(at60)}`);
  want(at30.visible && at30.shown > 0, `at 30 from the walls the crowd is off: ${say(at30)}`);
  await shoot(t, 'city-crowd-1', [0, -60], { pitch: 0.18, dist: 6 });
  // on the Strip, ten seconds of it
  await stepAt(0, -100, 10);
  const strip = await crowdNow();
  console.log(`city-crowd: at 60 ${say(at60)} · at 30 ${say(at30)} · the Strip ${say(strip)}`);
  want(strip.visible && strip.shown >= 60, `on the Strip at one in the afternoon only ${strip.shown} walkers are out: ${say(strip)}`);
  want(strip.onStrip >= 15, `on the Strip only ${strip.onStrip} walkers are on the Strip itself`);
  want(strip.inWallN === 0, `${strip.inWallN} walkers stand inside a collider: ${say(strip.inWall)}`);
  await shoot(t, 'city-crowd-2', [0, -150], { pitch: 0.2, dist: 7 });
  await shoot(t, 'city-crowd-3', [0, -60], { pitch: 0.3, dist: 9 });
  // the frame with the crowd and without it (DESIGN §8: the crowd drawn in SwiftShader, its frame reported)
  const cost = await g(() => {
    const G = window.__game;
    const obj = G.martia.city.live.getObjectByName('martia-crowd');
    const withIt = window.__cw.frame(G.camera);
    obj.visible = false;
    const without = window.__cw.frame(G.camera);
    obj.visible = true;
    return { withIt, without };
  });
  console.log(`city-crowd: the frame on the Strip with the crowd ${say(cost.withIt)}, without ${say(cost.without)}`);
  want(cost.withIt.ms <= 400, `the frame on the Strip with the crowd is ${cost.withIt.ms} ms`);
  // the count by the hour: the page loaded again at other hours of the sky (the crowd reads the sky's hour)
  const byHour = { 13: strip.want };
  for (const h of [8, 19, 23]) {
    const again = await begin(t, { query: `martia=live&hour=${h}` });
    if (!again) return;
    await stepAt(0, -100, 2);
    byHour[h] = (await crowdNow()).want;
  }
  console.log(`city-crowd: walkers wanted by the hour ${say(byHour)}`);
  want(byHour[13] > byHour[23] && byHour[19] > byHour[23], `the crowd does not thin by night: ${say(byHour)}`);
}

export const scenarios = {
  'city-walk': cityWalk,
  'city-ride': cityRide,
  'city-night': cityNight,
  'city-weight': cityWeight,
  'city-crowd': cityCrowd,
};
