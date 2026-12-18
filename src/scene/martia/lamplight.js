import * as THREE from 'three';
import { createHalos } from '../halos.js';

// THE CITY'S LAMPLIGHT — LAZY: part of the one Martia chunk (src/martia/entry.js), never in the first load.
// Owner: group NIGHT of the review's mend (review finding merge-1, RULINGS R43), 2026-12-16.
//
// Why: main's Lighting Pass darkened full night on purpose (sky.js's night row: the fill 0.78 → 0.08 and a dimmer
// moon). The village is open to the moon; Martia's streets lie in their houses' shadow and were lit by that fill,
// so at 22:00 they went black while their lamps and windows still shone. The night of the world is left as main
// made it. The city's own lamps light the city — as PAINTED light: no light is added, no pass, no shadow.
//
// TWO THINGS, both shown only after dark:
//   · THE POOLS: a light map of the whole city (one DataTexture of single bytes, CELL a texel, in MAP numbers),
//     painted once as the city is built: a soft pool about every street lamp and arcade lantern (LAMP), a smaller
//     one before every lit shop window and lit ground-floor window (SPILL), and the faint glow a lit town gives
//     every open cell (FLOOR); nothing inside a house, a site's room or beyond the wall (SOLID cells), and no pool
//     carried through a wall (a pool's cells are those its lantern can see across the map, cell by cell).
//     The city's own materials read it (lampLit): FABRIC (the houses, the arcades, the wall, the far mesh), PAVING
//     and every other Lambert material of the city's (city.js lampCity: the sites', the districts', the dressing's
//     on a lamp-lit copy of the world's shared one — never a material the world outside the city draws). Each
//     fragment looks up the map a little out from its own face (OUT along its normal: a
//     front reads the street before it, the inside of a wall the house behind it, which is dark) and gives off its
//     OWN color × the lamps' warm (TINT) × what it read, full up to a lantern's height (HEIGHT) and fading above it
//     (FALL). Added to what it gives off (three's totalEmissiveRadiance), so the stone keeps its own color and the
//     moon and the shadows play over it as before. By day the code is not in the city's programs at all (a define,
//     switched as the night begins and ends: lampNight), so a day frame costs what it did before. The numbers
//     were set from pictures at 22:00 and 03:00 (Rich and Classic): with the lamps alone every street and square of
//     the paving shows above city-night's black (martia-look.node.mjs pins it), the pools stay pools.
//   · THE GLOWS: main's window glows (src/scene/halos.js, as village.js registers the village's: ONE Points draw,
//     additive, lighting nothing; RICH lighting only — halos.js itself hides them under Classic): a soft glow before
//     every lantern and every lit pane of the city's (the panes city.js already repaints by the night).
//
// THE CONTRACT
//   createLamplight({ root, sources, glows, solids, interior, gates, box }) → handle
//     root      the city's turned root (citykit makeRoots): the map frame. The glows are added to it.
//     sources   [{ mx, mz, kind, lit }] — where light falls from (MAP): kind 'lamp' (a street lamp or an arcade
//               lantern: LAMP), 'shop' or 'home' (a lit window: SPILL), lit its pane's 0…1 (a lamp's is 1)
//     glows     [{ mx, my, mz, kind, lit }] — where a glow hangs (MAP): kind 'lamp' or 'pane' (GLOW), lit 0…1
//     solids    [{ x0, x1, z0, z1 }] — rects where no light is (houses, rooms); MAP
//     interior  { x0, x1, z0, z1 } — the open city inside the wall (outside it, nothing but the gates' passages)
//     gates     [{ x0, x1, z0, z1 }] — the passages through the wall (open)
//     box       { x0, x1, z0, z1 } — what the map covers (all zero at its edges)
//   handle: { map: { w, h, box, cell, light (Float32Array, the light of each cell, 0…TOP), data (Uint8Array, as
//     drawn), solid (Uint8Array) }, at(mx, mz) → the drawn light at a map point (0…GAIN_MAX, as the shader reads
//     it),
//     texture, uniforms, halos (createHalos's, or null), config (LAMPLIGHT itself), painted, setNight(k), night(),
//     repaint() (paint again from LAMPLIGHT as it stands now: a bench's or the test world's), stats() }
//   lampLit(material) — patches one MeshLambertMaterial to read the map (LAMP_UNIFORMS; its own program cache key;
//     a second call does nothing). The lamp code stands under the define LAMP_DEFINE: lampNight(on) puts it on every
//     lamp-lit material as the night begins and takes it off as it ends (setNight does it: on while k > 0), so by
//     day the city's programs run the code they ran before the lamplight (as programs of their own: the cache key
//     sets them apart from the world's, a few more programs at a load). lampCompiled(material) tells which.
//   paintLamplight(handle, onSlice?) — the painting (the solid cells, the pools, the bytes), sliced: an async
//     function; `onSlice` is awaited every 4 rows of a pool and every 8 rows of the bytes (city.js hands its own
//     pause: no step of its build passes 8 ms). Every number is read from LAMPLIGHT as it paints (and setNight as
//     it is told).
// Pure enough for plain node: a DataTexture and arrays (no canvas, no DOM); halos.js's soft dot is the game's own.

// ------------------------------------------------------------------------------------------------- the numbers
export const LAMPLIGHT = {
  CELL: 0.5, // the map's texel, m
  LAMP: { gain: 1, sigma: 4.5 }, // a street lamp's or an arcade lantern's pool (its peak at its foot)
  SPILL: { shop: 0.32, home: 0.14, sigma: 1.5, out: 0.9 }, // a lit window's pool (× its lit), `out` before its glass
  FLOOR: 0.25, // the glow of a lit town, every open cell (of a lantern's peak)
  REACH: 3, // a pool is painted out to this many sigmas
  TOP: 1.6, // the map holds up to this much light in a cell (more is cut)
  OUT: 0.75, // a fragment reads the map this far out from its face, along its normal
  HEIGHT: 3.3, // full light up to a lantern's height…
  FALL: 2.4, // …and above it fading by exp(−(y − HEIGHT)² / (2 FALL²))
  GAIN: 0.2, // what a lantern's peak gives off, of the stone's own color, at full night
  TINT: [1.0, 0.76, 0.5], // the lamps' warm (linear) — the stand's STAND_GLOW's family
  GLOW: { lamp: 0.55, pane: 0.42, size: 1.5 }, // the glows: a lantern's and a lit pane's (× its lit), their size
};
export const GAIN_MAX = LAMPLIGHT.TOP * LAMPLIGHT.GAIN; // (as the numbers were written: a bench's yardstick)
// a source's pool, as LAMPLIGHT stands: its peak and its spread (m)
const poolOf = (src) =>
  src.kind === 'lamp' ? LAMPLIGHT.LAMP : { gain: (LAMPLIGHT.SPILL[src.kind] ?? 0) * (src.lit ?? 1), sigma: LAMPLIGHT.SPILL.sigma };
const glowOf = (g) => (LAMPLIGHT.GLOW[g.kind] ?? 0) * (g.lit ?? 1);
const GLOW_COLOR = new THREE.Color(0xffb45e); // faces.js PALETTE.glow: the panes' own warm at night
// the uniforms every lamp-lit material reads (one city stands at a time; createLamplight points them at its map)
export const LAMP_UNIFORMS = {
  uLampMap: { value: null },
  uLampToMap: { value: new THREE.Matrix4() },
  uLampBox: { value: new THREE.Vector4(0, 0, 1, 1) },
  uLampTint: { value: new THREE.Color(0, 0, 0) },
};

// ------------------------------------------------------------------------------------------------- the map
export function createLamplight({ root, sources, glows = [], solids = [], interior, gates = [], box }) {
  const { CELL } = LAMPLIGHT;
  const w = Math.ceil((box.x1 - box.x0) / CELL);
  const h = Math.ceil((box.z1 - box.z0) / CELL);
  const light = new Float32Array(w * h);
  const data = new Uint8Array(w * h);
  const solid = new Uint8Array(w * h); // the solid cells (painted by paintLamplight: beyond the interior, every solid rect)
  const texture = new THREE.DataTexture(data, w, h, THREE.RedFormat, THREE.UnsignedByteType);
  texture.name = 'martia-lamplight';
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.flipY = false;
  texture.needsUpdate = true;

  // map ← world: the root's frame (its matrixWorld's inverse); a fragment's map point is that × its world point.
  // (The uniforms are the module's own, ONE city at a time: a city built again — gate.js's retry — re-points them.)
  root.updateMatrixWorld(true);
  const uniforms = LAMP_UNIFORMS;
  uniforms.uLampMap.value = texture;
  uniforms.uLampToMap.value.copy(root.matrixWorld).invert();
  uniforms.uLampBox.value.set(box.x0, box.z0, 1 / (w * CELL), 1 / (h * CELL));
  uniforms.uLampTint.value.setRGB(0, 0, 0);

  // the glows: main's halos, in MAP numbers under the root (hidden with the city); painted by the night
  let halos = null;
  if (glows.length) {
    halos = createHalos(glows.map((g) => ({ x: g.mx, y: g.my, z: g.mz })), { size: LAMPLIGHT.GLOW.size });
    halos.points.name = 'martia-halos';
    halos.points.renderOrder = 2; // (after the city's glass: an additive glow over what stands behind it)
    root.add(halos.points);
  }

  // the light a map point draws (as the shader reads it: the byte, squared, × TOP × GAIN), bilinear like the GPU
  const at = (mx, mz) => {
    const u = (mx - box.x0) / CELL - 0.5;
    const v = (mz - box.z0) / CELL - 0.5;
    const i = Math.floor(u);
    const j = Math.floor(v);
    const fu = u - i;
    const fv = v - j;
    const px = (ii, jj) => {
      const ci = Math.min(w - 1, Math.max(0, ii));
      const cj = Math.min(h - 1, Math.max(0, jj));
      return data[cj * w + ci] / 255;
    };
    const t = (px(i, j) * (1 - fu) + px(i + 1, j) * fu) * (1 - fv) + (px(i, j + 1) * (1 - fu) + px(i + 1, j + 1) * fu) * fv;
    return t * t * LAMPLIGHT.TOP * LAMPLIGHT.GAIN;
  };

  let night = 0;
  const handle = {
    map: { w, h, box, cell: CELL, light, data, solid },
    interior,
    gates,
    solids,
    sources,
    glows,
    at,
    texture,
    uniforms,
    halos,
    config: LAMPLIGHT, // (the numbers themselves: a bench or the test world may change them, then repaint())
    painted: false,
    // the night, 0 day … 1 full night: the pools and the glows come in as its square (as the village's glows do)
    setNight(k) {
      night = k;
      lampNight(k > 0); // (the lamp code into the city's programs as the night begins, out as it ends)
      const n = k * k * LAMPLIGHT.GAIN * LAMPLIGHT.TOP;
      uniforms.uLampTint.value.setRGB(LAMPLIGHT.TINT[0] * n, LAMPLIGHT.TINT[1] * n, LAMPLIGHT.TINT[2] * n);
      halos?.paint((i, out) => out.copy(GLOW_COLOR).multiplyScalar(glowOf(glows[i]) * k * k));
    },
    night: () => night,
    repaint: () => paintLamplight(handle).then(() => handle.setNight(night)),
    stats: () => ({ cells: w * h, solid: solid.reduce((a, b) => a + b, 0), sources: sources.length, glows: glows.length }),
  };
  return handle;
}

// The painting: every source's pool, cell by cell where its lantern sees the cell across the map (a line of cells
// from the source to the cell with no solid cell on it), the floor in every open cell, and the bytes the GPU reads
// (the square root of the light over TOP, so its dim tail keeps its steps fine).
export async function paintLamplight(handle, onSlice = null) {
  const { w, h, box, cell, light, data, solid } = handle.map;
  const { REACH, FLOOR, TOP } = LAMPLIGHT;
  const step = onSlice ?? (() => null);
  // the solid cells: all of the box, then the interior and the gates' passages opened, then the solid rects closed
  // (a cell is in a rect when its middle is)
  const fill = (r, v) => {
    const i0 = Math.max(0, Math.ceil((r.x0 - box.x0) / cell - 0.5));
    const i1 = Math.min(w - 1, Math.floor((r.x1 - box.x0) / cell - 0.5));
    const j0 = Math.max(0, Math.ceil((r.z0 - box.z0) / cell - 0.5));
    const j1 = Math.min(h - 1, Math.floor((r.z1 - box.z0) / cell - 0.5));
    for (let j = j0; j <= j1; j++) solid.fill(v, j * w + i0, j * w + i1 + 1);
  };
  solid.fill(1);
  await step();
  fill(handle.interior, 0);
  for (const g of handle.gates) fill(g, 0);
  await step();
  for (const r of handle.solids) fill(r, 1);
  await step();
  const sees = (si, sj, ti, tj) => {
    const n = Math.max(Math.abs(ti - si), Math.abs(tj - sj));
    for (let s = 1; s < n; s++) {
      const i = Math.round(si + ((ti - si) * s) / n);
      const j = Math.round(sj + ((tj - sj) * s) / n);
      if (solid[j * w + i]) return false;
    }
    return true;
  };
  light.fill(0);
  for (const src of handle.sources) {
    const pool = poolOf(src);
    const si = Math.floor((src.mx - box.x0) / cell);
    const sj = Math.floor((src.mz - box.z0) / cell);
    if (si < 0 || sj < 0 || si >= w || sj >= h) continue;
    const r = Math.ceil((REACH * pool.sigma) / cell);
    const k = 1 / (2 * pool.sigma * pool.sigma);
    const far = REACH * REACH * pool.sigma * pool.sigma;
    for (let j = Math.max(0, sj - r), rows = 0; j <= Math.min(h - 1, sj + r); j++, rows++) {
      if (rows % 4 === 3) await step(); // (a big pool, cold, is ~10 ms whole: 4 rows a step; 8 ran to 4 ms, R48)
      const dz = box.z0 + (j + 0.5) * cell - src.mz;
      for (let i = Math.max(0, si - r); i <= Math.min(w - 1, si + r); i++) {
        const c = j * w + i;
        if (solid[c]) continue;
        const dx = box.x0 + (i + 0.5) * cell - src.mx;
        const d2 = dx * dx + dz * dz;
        if (d2 > far || !sees(si, sj, i, j)) continue;
        light[c] += pool.gain * Math.exp(-d2 * k);
      }
    }
    await step();
  }
  const ROWS = 8; // (16 rows a step ran to 3 ms, R48)
  for (let j0 = 0; j0 < h; j0 += ROWS) {
    for (let c = j0 * w; c < Math.min(h, j0 + ROWS) * w; c++) {
      const m = solid[c] ? 0 : Math.min(TOP, light[c] + FLOOR);
      light[c] = m;
      data[c] = Math.round(Math.sqrt(m / TOP) * 255);
    }
    await step();
  }
  handle.texture.needsUpdate = true;
  handle.painted = true;
  return handle;
}

// ------------------------------------------------------------------------------------------------- the materials
// A Lambert material that reads the lamp map: what it gives off gains its own color × the lamps' warm × the light
// read a little out from its face. By day the lamp code is not in its program at all: it stands under the define
// LAMP_DEFINE, put on every lamp-lit material when the night begins and taken off when it ends (lampNight; three's
// program cache keys on the defines, so each material keeps both programs once it has drawn by day and by night).
// A day frame of the city is then the frame it was before the lamplight (city-weight measured it ~8% slower with the
// code only skipped by a branch: SwiftShader still carried the varying and the read).
export const LAMP_DEFINE = 'MARTIA_LAMPLIGHT';
const LIT = new Set(); // every lamp-lit material (the city's; one city stands at a time)
let lampOn = false; // the night has begun: LAMP_DEFINE is on every lamp-lit material
const defineOn = (material, on) => {
  if (on) material.defines = { ...material.defines, [LAMP_DEFINE]: '' };
  else if (material.defines && LAMP_DEFINE in material.defines) {
    const { [LAMP_DEFINE]: _gone, ...rest } = material.defines;
    material.defines = rest;
  }
};
// the night begun (on) or ended: LAMP_DEFINE put on or taken off every lamp-lit material; how many were changed
export function lampNight(on) {
  if (on === lampOn) return 0;
  lampOn = on;
  for (const m of LIT) {
    defineOn(m, on);
    m.needsUpdate = true;
  }
  return LIT.size;
}
// is the lamp code in this material's program (its define on)?
export const lampCompiled = (material) => !!material?.defines && LAMP_DEFINE in material.defines;

export function lampLit(material) {
  if (material.userData.lampLit) return material;
  const before = material.customProgramCacheKey();
  const prev = material.onBeforeCompile;
  const C = LAMPLIGHT;
  const f = (n) => n.toFixed(4);
  const u = LAMP_UNIFORMS;
  material.userData.lampLit = true; // (a mark only: the uniforms are LAMP_UNIFORMS — userData is copied by clone())
  material.onBeforeCompile = (shader, renderer) => {
    prev.call(material, shader, renderer);
    shader.uniforms.uLampMap = u.uLampMap;
    shader.uniforms.uLampToMap = u.uLampToMap;
    shader.uniforms.uLampBox = u.uLampBox;
    shader.uniforms.uLampTint = u.uLampTint;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n#ifdef ${LAMP_DEFINE}\nuniform mat4 uLampToMap;\nvarying vec3 vLampAt;\n#endif`)
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>\n#ifdef ${LAMP_DEFINE}\nvLampAt = ( uLampToMap * modelMatrix * vec4( transformed, 1.0 ) ).xyz;\n#endif`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\n#ifdef ${LAMP_DEFINE}\nuniform sampler2D uLampMap;\nuniform mat4 uLampToMap;\nuniform vec4 uLampBox;\nuniform vec3 uLampTint;\nvarying vec3 vLampAt;\n#endif`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
#ifdef ${LAMP_DEFINE}
{
  vec3 lampNormal = ( uLampToMap * vec4( ( vec4( normal, 0.0 ) * viewMatrix ).xyz, 0.0 ) ).xyz;
  vec2 lampUv = ( vLampAt.xz + lampNormal.xz * ${f(C.OUT)} - uLampBox.xy ) * uLampBox.zw;
  float lampRead = texture2D( uLampMap, lampUv ).r;
  float lampOver = max( vLampAt.y - ${f(C.HEIGHT)}, 0.0 );
  totalEmissiveRadiance += diffuseColor.rgb * uLampTint * ( lampRead * lampRead * exp( - lampOver * lampOver * ${f(1 / (2 * C.FALL * C.FALL))} ) );
}
#endif`
      );
  };
  material.customProgramCacheKey = () => `${before}|martia-lamplight`;
  LIT.add(material);
  defineOn(material, lampOn);
  material.needsUpdate = true;
  return material;
}
