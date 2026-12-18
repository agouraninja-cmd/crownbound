import * as THREE from 'three';
import { windTime } from '../wind.js';

// Bake the light when the room is first furnished. Three slices of the same
// field fit in RGB, so a candle can light its table without lighting the
// ceiling like a suspended lantern. Alpha is the shadow of things on the floor.
// Positions and dimensions are in the room's own map coordinates.
export function bakeRoomLight({ x0, x1, z0, z1 }, halos, solids, seats) {
  const w = Math.min(192, Math.ceil((x1 - x0) * 8));
  const h = Math.min(192, Math.ceil((z1 - z0) * 8));
  const dx = (x1 - x0) / w, dz = (z1 - z0) / h;
  const data = new Uint8Array(w * h * 4);
  const left = x => Math.max(0, Math.floor((x - x0) / dx));
  const right = x => Math.min(w, Math.ceil((x - x0) / dx));
  const top = z => Math.max(0, Math.floor((z - z0) / dz));
  const bottom = z => Math.min(h, Math.ceil((z - z0) / dz));

  // Inverse square falloff with a finite core and a soft outer cutoff.
  for (const { x, y, z, size } of halos) {
    const radius = 1.35 + 1.7 * size;
    const range2 = radius * radius;
    const core = .08 + .16 * size * size;
    const power = 58 * size * size;
    const low = core + (y - .08) ** 2;
    const mid = core + (y - .89) ** 2;
    const high = core + (y - 2.35) ** 2;
    const i0 = left(x - radius), i1 = right(x + radius), j1 = bottom(z + radius);
    for (let j = top(z - radius); j < j1; j++) {
      const z2 = (z0 + (j + .5) * dz - z) ** 2;
      for (let i = i0; i < i1; i++) {
        const d2 = (x0 + (i + .5) * dx - x) ** 2 + z2;
        if (d2 >= range2) continue;
        const gain = power * (1 - d2 / range2) ** 2;
        const k = (j * w + i) * 4;
        data[k] = Math.min(255, data[k] + gain / (low + d2));
        data[k + 1] = Math.min(255, data[k + 1] + gain / (mid + d2));
        data[k + 2] = Math.min(255, data[k + 2] + gain / (high + d2));
      }
    }
  }

  // The same rotated footprints that stop the player, plus the chairs he can
  // walk through. Expand each footprint only far enough for its contact shadow.
  function shadow({ mx, mz, r, hx = r, hz = r, f = 0 }, width, strength) {
    const c = Math.cos(f), s = Math.sin(f);
    const ex = Math.abs(c) * hx + Math.abs(s) * hz + width;
    const ez = Math.abs(s) * hx + Math.abs(c) * hz + width;
    const i0 = left(mx - ex), i1 = right(mx + ex), j1 = bottom(mz + ez);
    for (let j = top(mz - ez); j < j1; j++) {
      const z = z0 + (j + .5) * dz - mz;
      for (let i = i0; i < i1; i++) {
        const x = x0 + (i + .5) * dx - mx;
        const distance = r !== undefined ? Math.sqrt(x * x + z * z) - r
          : Math.max(Math.abs(x * c - z * s) - hx, Math.abs(x * s + z * c) - hz);
        const t = Math.max(0, Math.min(1, .75 - distance / width));
        const k = (j * w + i) * 4 + 3;
        data[k] = Math.max(data[k], strength * t * t * (3 - 2 * t));
      }
    }
  }
  for (const solid of solids) shadow(solid, .57, 151);
  for (const { mx, mz } of seats) shadow({ mx, mz, r: .22 }, .37, 129);

  const map = new THREE.DataTexture(data, w, h);
  map.name = 'martia-room-light';
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Attach once to the room's own material. A shared copy of the clock drives
// the flicker without a callback or additional scene lights per room.
export function lightRoom(material, bounds, halos, solids, seats) {
  const map = bakeRoomLight(bounds, halos, solids, seats);
  const { x0, x1, z0, z1 } = bounds;
  const rect = new THREE.Vector4(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0));
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer);
    shader.uniforms.uRoomLight = { value: map };
    shader.uniforms.uRoomRect = { value: rect };
    shader.uniforms.uFireTime = windTime;
    shader.vertexShader = 'varying vec3 vRoomPos;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n vRoomPos = position;');
    shader.fragmentShader = `
      varying vec3 vRoomPos;
      uniform sampler2D uRoomLight;
      uniform vec4 uRoomRect;
      uniform float uFireTime;
    ` + shader.fragmentShader.replace('#include <aomap_fragment>', `
      #include <aomap_fragment>
      {
        vec2 uv = (vRoomPos.xz - uRoomRect.xy) * uRoomRect.zw;
        vec4 room = texture2D(uRoomLight, uv);
        float height = vRoomPos.y;
        float heat = mix(room.r, room.g, smoothstep(.08, .89, height));
        heat = mix(heat, room.b, smoothstep(.89, 2.35, height));
        heat *= 1. - .75 * smoothstep(2.35, 3.95, height);
        float phase = dot(vRoomPos.xz, vec2(.75, 1.13));
        float flicker = 1. + .043 * sin(9.1 * uFireTime + phase) + .029 * sin(16.7 * uFireTime - phase);
        float contact = 1. - room.a * (1. - smoothstep(.05, .39, height));
        // Keep some bounced light in corners. Concentrate the rest around
        // actual sources, carrying the albedo of the textured stone and oak.
        reflectedLight.indirectDiffuse *= contact;
        totalEmissiveRadiance *= .41;
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .55, .24) * heat * flicker;
        totalEmissiveRadiance *= contact;
        // FLAME_BOOST marks the luminous faces of candle wicks, lamps and coals.
        if (vColor.r > 1.5) totalEmissiveRadiance += vColor.rgb * (1.45 * flicker);
      }
    `);
  };
  material.customProgramCacheKey = () => key + '|room-light';
  material.addEventListener('dispose', () => map.dispose());
  material.needsUpdate = true;
}
