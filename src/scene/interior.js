// The light inside a building. The sun's light is shadow-mapped, so a roof and
// walls that cast already keep it out — it comes in only by a door or a window.
// But the sky's fill (the HemisphereLight) is never shadowed: under a roof a
// floor is still 37–61% as bright as sunlit ground by day — shade, not dark —
// and a room under the ground would brighten at noon. So what is seen from
// within is drawn in a material of its own:
//
//   insideMaterial(fill)   the baked material (vertex colour, flat-shaded — meshUtils' BAKED) with the
//                          sky's fill scaled by `fill` (0.35: a dark stone house, its windows still telling
//                          the hour; 0.5: a hall with a door and windows onto a court). The sun, the moon
//                          and the lamps are as they were.
//   caveMaterial(color)    the same with the fill REPLACED by a constant — the same at noon and midnight
//                          (a room under the ground). `color`: a dim warm hex (default CAVE_FILL), read as
//                          every colour in the game is (sRGB, so 0x5a5048 is a fill of about 0.1).
//   dress(group, material) every baked mesh under group (vertex-coloured Lambert, as bake()/bakeDeep()
//                          make them) put into that material; glows, skins and patched materials left
//                          alone. → how many were dressed. Dress only what is seen from WITHIN (inner wall
//                          faces, floors, ceilings, the furnishing): the outside faces of the same wall want
//                          the plain baked material, or the house is dark from the lane too.
//   createRoomLight(scene) the ONE light the masters' rooms share: a PointLight made at load at intensity 0
//                          (three counts a light at 0 all the same — NUM_POINT_LIGHTS never changes, so no
//                          program is ever compiled again for it), no shadow. → { light, set(room|null),
//                          update(dt), room(), reset() }: set() names the room he is in (its `light`, see
//                          insides.js — or none), update() eases toward it: up at that light's place, and to
//                          0 out of every room.
//
// Both materials are one program each, compiled once: their cache keys say so
// (customProgramCacheKey), and every fill or colour is a uniform of its own.
import * as THREE from 'three';

export const CAVE_FILL = 0x5a5048; // under the ground: a dim warm fill, about a tenth of the day's sky
const ROOM_LIGHT = { color: 0xffdcae, distance: 20, decay: 1 }; // the peaks' room light (decay 1: a whole room lit)
const EASE_UP = 5; // the light comes up over ~0.6 s as he goes in, and dies as quick going out
const DARK = 0.02; // below this the light is out: it may be moved to another room unseen

// the sky's fill, scaled — after the hemisphere and the ambient are summed into `irradiance`
// (three r169 lights_fragment_begin) and before it is handed to RE_IndirectDiffuse
// (lights_fragment_end). The sun's light and the lamps' (RE_Direct) are untouched.
const FILL_LINE = '#if defined( RE_IndirectDiffuse )\n\tirradiance *= uFill;\n#endif\n#include <lights_fragment_end>';
const CAVE_LINE = '#if defined( RE_IndirectDiffuse )\n\tirradiance = uCave;\n#endif\n#include <lights_fragment_end>';

function patched(key, uniform, value, line, type) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const u = { value };
  m.userData.inside = key; // (dress leaves an inside material alone: it is one of these already)
  m.userData.uniform = u;
  m.onBeforeCompile = (shader) => {
    shader.uniforms[uniform] = u;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform ${type} ${uniform};`)
      .replace('#include <lights_fragment_end>', line);
  };
  m.customProgramCacheKey = () => key; // one program for every fill (the fill is a uniform)
  return m;
}

const insides = new Map();
export function insideMaterial(fill = 0.35) {
  if (!insides.has(fill)) insides.set(fill, patched('crownbound-inside-fill', 'uFill', fill, FILL_LINE, 'float'));
  return insides.get(fill);
}

const caves = new Map();
export function caveMaterial(color = CAVE_FILL) {
  const c = color instanceof THREE.Color ? color : new THREE.Color(color);
  const key = c.getHexString();
  if (!caves.has(key)) caves.set(key, patched('crownbound-inside-cave', 'uCave', c.clone(), CAVE_LINE, 'vec3'));
  return caves.get(key);
}

// a mesh as bake() and bakeDeep() leave it: vertex-coloured Lambert, flat, with no shader of its own
const baked = (o) =>
  o.isMesh &&
  !o.isSkinnedMesh &&
  !o.isInstancedMesh &&
  o.material?.isMeshLambertMaterial &&
  o.material.vertexColors === true &&
  !o.material.transparent &&
  !o.material.userData.inside &&
  o.material.onBeforeCompile === THREE.Material.prototype.onBeforeCompile;

export function dress(group, material) {
  let n = 0;
  group.traverse((o) => {
    if (!baked(o)) return;
    o.material = material;
    n++;
  });
  return n;
}

export function createRoomLight(scene) {
  const light = new THREE.PointLight(ROOM_LIGHT.color, 0, ROOM_LIGHT.distance, ROOM_LIGHT.decay);
  light.name = 'room-light';
  light.castShadow = false; // (a shadow would be another program for every lit material)
  scene.add(light);
  const color = new THREE.Color(ROOM_LIGHT.color);
  let room = null; // the room he is in
  let want = null; // its light: { x, y, z, intensity, color?, distance? }

  function set(r) {
    room = r ?? null;
    want = room?.light ?? null;
  }

  function update(dt) {
    const k = 1 - Math.exp(-dt * EASE_UP);
    if (want && light.intensity < DARK) {
      // out (or as good as): stood at the new room's lamp before it comes up, so it never swings across
      light.position.set(want.x, want.y, want.z);
      light.color.set(want.color ?? ROOM_LIGHT.color);
      light.distance = want.distance ?? ROOM_LIGHT.distance;
    } else if (want) {
      // lit, from one room to the next (the stair): carried over quickly rather than jumped
      light.position.x += (want.x - light.position.x) * Math.min(1, dt * 10);
      light.position.y += (want.y - light.position.y) * Math.min(1, dt * 10);
      light.position.z += (want.z - light.position.z) * Math.min(1, dt * 10);
      light.color.lerp(color.set(want.color ?? ROOM_LIGHT.color), Math.min(1, dt * 10));
      light.distance = want.distance ?? ROOM_LIGHT.distance;
    }
    const target = want ? want.intensity : 0;
    light.intensity += (target - light.intensity) * k;
    if (!want && light.intensity < 1e-4) light.intensity = 0;
  }

  // put out at once (set down somewhere else: a journey's end)
  function reset() {
    room = null;
    want = null;
    light.intensity = 0;
  }

  return { light, set, update, reset, room: () => room };
}
