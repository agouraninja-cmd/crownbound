import * as THREE from 'three';
import { daylight } from '../daylight.js';
import { LAMP_UNIFORMS } from './lamplight.js';

// All stonework, paving, timber and slate remain in the city's existing batches. Map-space
// projection keeps courses continuous across corners, district boundaries and LOD swaps.
export function dressSurface(material, kind = 'building') {
  if (material.userData.martiaSurface) return material;
  for (const name of styles[kind].maps) scan(name);
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.userData.martiaSurface = kind;
  material.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer);
    applySurface(shader, kind, material.userData.floor);
  };
  material.customProgramCacheKey = () => key + '|martia-' + kind;
  material.needsUpdate = true;
  return material;
}

// Tileable scans in public/highstrand (sources in its CREDITS.txt). Keep the scans in
// their original encoding to measure differences from each material's average pigment.
// The stock vertex colors supply the tint and fall back unchanged during a slow load.
const scans = {
  Ashlar: 'castle_brick_01', Mortar: 'castle_brick_01_disp', AshlarN: 'castle_brick_01_nor_gl',
  Slate: 'roof_slates_02', SlateN: 'roof_slates_02_nor_gl',
  Oak: 'brown_planks_03', OakN: 'brown_planks_03_nor_gl',
  Cobble: 'cobblestone_pavement', Joint: 'cobblestone_pavement_disp', CobbleN: 'cobblestone_pavement_nor_gl',
  Grass: 'grass_ground', GrassN: 'grass_ground_nor_gl',
  Dirt: 'brown_mud_dry_diff_1k', DirtN: 'brown_mud_dry_nor_gl_1k',
};
const loader = new THREE.TextureLoader();
const uniforms = {
  uTownFrame: LAMP_UNIFORMS.uLampToMap,
  uTownRect: LAMP_UNIFORMS.uLampBox,
  uTownSky: { value: daylight.veil },
  uTownHeights: { value: null },
};
function scan(key) {
  if (!uniforms[key]) {
    let value = null;
    if (globalThis.document?.baseURI) {
      value = loader.load('./highstrand/' + scans[key] + '.jpg');
      value.wrapS = value.wrapT = THREE.RepeatWrapping;
      value.anisotropy = 4;
    }
    uniforms[key] = { value };
  }
  return uniforms[key];
}

// A half-meter height field. Its coarse mip levels measure the shelter at the foot
// of buildings. Glass samples the same field along a reflected ray to find the row
// opposite. No extra cameras, real-time reflections, scene lights or shadow passes.
export function townHeights({ map, solids, interior, gates }, lots) {
  const { box, cell, w, h } = map;
  const pixels = new Uint8Array(w * h);
  function fill(r, height) {
    const x = v => THREE.MathUtils.clamp(Math.round((v - box.x0) / cell), 0, w);
    const z = v => THREE.MathUtils.clamp(Math.round((v - box.z0) / cell), 0, h);
    const x0 = x(r.x0), x1 = x(r.x1), z1 = z(r.z1);
    for (let j = z(r.z0); j < z1; j++) pixels.fill(Math.round(height * 16), j * w + x0, j * w + x1);
  }
  const { x0, x1, z0, z1 } = interior;
  fill({ x0: x0 - 2.4, x1: x1 + 2.4, z0: z0 - 2.4, z1: z1 + 2.4 }, 7);
  fill(interior, 0);
  for (const g of gates) fill(g, 0);
  for (const r of solids) fill(r, 7);
  for (const lot of lots) fill(lot, 3 * lot.storeys + 1.6);
  const texture = new THREE.DataTexture(pixels, w, h, THREE.RedFormat);
  texture.name = 'martia-rooflines';
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  uniforms.uTownHeights.value?.dispose();
  uniforms.uTownHeights.value = texture;
}

const projection = `
  uniform mat4 uTownFrame;
  varying vec3 vTownPos, vTownAxis;
`;
const horizon = `
  uniform vec4 uTownRect;
  uniform sampler2D uTownHeights;
  float townHeight(vec2 p, float lod) {
    return textureLod(uTownHeights, (p - uTownRect.xy) * uTownRect.zw, lod).r * 15.9375;
  }
`;
const glass = `
  vec3 n = normalize(vTownAxis);
  vec3 eye = normalize((uTownFrame * vec4(cameraPosition, 1.)).xyz - vTownPos);
  vec3 ray = reflect(-eye, n);
  float fresnel = pow(1. - clamp(dot(eye, n), 0., 1.), 4.);
  // Uneven panes bend the roofline slightly. Amber panes keep their own light.
  ray.y += .006 * sin(13. * vTownPos.y + 5. * dot(vTownPos.xz, vec2(1.)));
  vec3 skyline = mix(vec3(.52,.64,.76), vec3(.15,.35,.67), smoothstep(.04, .88, ray.y));
  if (ray.y < 0.) skyline = vec3(.12,.105,.095);
  for (int i = 0; i < 8; i++) {
    vec3 p = vTownPos + ray * (2.5 + 4. * float(i));
    float roof = townHeight(p.xz, 0.);
    if (p.y < 0.) break;
    if (roof > p.y) {
      float sash = smoothstep(.37,.41, abs(fract(p.y / 3.) - .48));
      float light = mix(.42,1.,max(sash, step(.39,fract((p.x + p.z) * .41))));
      skyline = mix(vec3(.25,.242,.217) * light, vec3(.054,.071,.093), smoothstep(roof-2.,roof-1.5,p.y));
      break;
    }
  }
  float silver = (1. - smoothstep(.064,.16,diffuseColor.r)) * (.19 + .54 * fresnel);
  diffuseColor.rgb = mix(diffuseColor.rgb, skyline * uTownSky, silver);
`;

// Work in a face-aligned tangent frame. Course height is measured along a roof's
// incline, so steep and shallow roofs have equally sized slates.
const frame = `
  mat3 toEye = mat3(viewMatrix) * transpose(mat3(uTownFrame));
  vec3 n = normalize(vTownAxis);
  bool levelFace = abs(n.y) > .985;
  vec3 tangent = levelFace ? vec3(1.,0.,0.) : normalize(vec3(n.z,0.,-n.x));
  vec3 up = cross(n, tangent);
  vec2 plane = vec2(dot(vTownPos,tangent),dot(vTownPos,up));
  vec2 dx = dFdx(plane), dy = dFdy(plane);
  vec3 eye = normalize(vViewPosition) * toEye;
  vec2 parallax = vec2(dot(eye,tangent),dot(eye,up)) / max(.39,dot(eye,n));
  float fade = 1. - smoothstep(9.,36.,length(vViewPosition));
  vec3 base = diffuseColor.rgb;
  vec3 grain = vec3(1.);
  vec3 bump = vec3(.5,.5,1.);
  float relief = 1.;
  float shade = 1.;
  float finish = .05;
`;
const blend = `
  if (grain.r > .001) {
    // Pigment, grain and minerals. Clamp deep cracks to retain detail in shadow.
    grain = clamp(grain,vec3(.28),vec3(1.64));
    diffuseColor.rgb *= mix(vec3(1.), grain * mix(vec3(1.),grain,.54), .56 + .38 * fade);
  }
  diffuseColor.rgb *= shade;
  if (bump.b > .1) {
    vec2 slope = (bump.xy * 2. - 1.) * relief * (.38 + .62 * fade);
    normal = normalize(normal + toEye * (tangent * slope.x + up * slope.y));
  }
`;
const stone = `
  vec2 uv = plane * .292;
  float h = textureGrad(Mortar,uv,dx*.292,dy*.292).r;
  if (h > .001) {
    uv += (h-.74) * parallax * (.034 * fade);
    shade *= mix(.63,1.02,smoothstep(.40,.70,h));
  }
  vec3 sampleStone = textureGrad(Ashlar,uv,dx*.292,dy*.292).rgb;
  grain = sampleStone / vec3(.530,.471,.367);
  grain = mix(vec3(dot(grain,vec3(.29,.59,.12))), grain, .54);
  bump = textureGrad(AshlarN,uv,dx*.292,dy*.292).rgb;
  relief = .68;
  // Water darkens the lowest course. Large-scale mineral variation breaks the tiling.
  float damp = max(abs(n.y),smoothstep(0.,.92,vTownPos.y + .41*(grain.g-1.)));
  shade *= mix(.61,1.,damp);
  float age = textureGrad(Ashlar,plane.yx*.035,dx.yx*.035,dy.yx*.035).g;
  if (age > .001) shade *= clamp(1. + (age-.47)*.74,.78,1.15);
`;
const slate = `
  vec2 uv = plane * .32;
  grain = textureGrad(Slate,uv,dx*.32,dy*.32).rgb / vec3(.565,.525,.46);
  bump = textureGrad(SlateN,uv,dx*.32,dy*.32).rgb;
  relief = .85;
  finish = .23;
`;
const oak = `
  vec2 scale = vec2(.61,.42);
  vec2 uv = plane * scale;
  vec3 wood = textureGrad(Oak,uv,dx*scale,dy*scale).rgb / vec3(.42,.391,.351);
  grain = mix(vec3(wood.g),wood,.62);
  bump = textureGrad(OakN,uv,dx*scale,dy*scale).rgb;
  finish = .13;
`;
const paving = `
    vec2 uv = plane*.305;
    float h = textureGrad(Joint,uv,dx*.305,dy*.305).r;
    if (h > .001) {
      uv += (h-.66) * parallax * (.028 * fade);
      shade *= mix(.49,1.04,smoothstep(.46,.635,h));
    }
    grain = textureGrad(Cobble,uv,dx*.305,dy*.305).rgb / vec3(.421,.387,.344);
    bump = textureGrad(CobbleN,uv,dx*.305,dy*.305).rgb;
    float age = textureGrad(Cobble,plane.yx*.047,dx.yx*.047,dy.yx*.047).g;
    if (age > .001) shade *= mix(.75,1.10,smoothstep(.294,.449,age));
    relief = 1.45;
    finish = .11;
`;
const street = `
  vec2 p = plane;
  vec2 ddx = dFdx(p), ddy = dFdy(p);
  if (base.g > base.r * 1.12) {
    vec2 uv = p*.31;
    grain = textureGrad(Grass,uv,ddx*.31,ddy*.31).rgb / vec3(.431,.378,.243);
    bump = textureGrad(GrassN,uv,ddx*.31,ddy*.31).rgb;
    shade *= .82;
  } else if (base.r > base.b * 1.5) {
    vec2 uv = p*.46;
    grain = textureGrad(Dirt,uv,ddx*.46,ddy*.46).rgb / vec3(.452,.355,.242);
    bump = textureGrad(DirtN,uv,ddx*.46,ddy*.46).rgb;
    relief = .74;
  } else {
    ${paving}
    // Remove the large square facets of the old paving, retaining the contrast
    // of the darker carriageway with the walks, gutters and curbs.
    diffuseColor.rgb = mix(base,vec3(.324,.32,.305),.49);
  }
  float shelter = townHeight(vTownPos.xz, 1.25) * .085 + townHeight(vTownPos.xz, 3.75) * .027;
  shade *= 1. - min(.53,shelter);
`;

// Each batch has the palette of its original builder. Preserve dyed canvas, glass,
// metalwork and merchandise, including all of the shops' individual colors.
const building = `
  bool cool = base.b > .94 * base.r && base.b < 1.66 * base.g;
  bool brown = base.r > 1.64 * base.g && base.r < 3.05 * base.g && base.g > 1.35 * base.b;
  if (cool && n.y > .19 && !levelFace && vTownPos.y > 2.6) {
    ${slate}
  } else if (cool && base.g > .18 && base.r > .70 * base.g) {
    ${stone}
    // Cool shade under the edge of each roof. Sample just inside the wall,
    // clear of the projecting sill and the parapet.
    float roof = townHeight(vTownPos.xz - n.xz*.86, 0.);
    float eave = roof - 1.47;
    float edge = 1. - smoothstep(.05,.97,abs(vTownPos.y-eave));
    shade *= 1. - .28 * edge * (1. - abs(n.y));
  } else if (brown && base.r < .52) {
    ${oak}
  } else {
    finish = cool ? .32 : .06;
  }
`;
const inside = `
  bool timber = base.r > base.g * 1.55 && base.g > base.b * 1.38 && base.r < .55 && base.r < base.g * 3.1;
  bool steel = base.b > base.g * 1.04 && base.b < base.g * 1.34 && base.g > base.r && base.r > .065;
  if (uFlagstones && n.y > .99 && abs(vTownPos.y - .05) < .003) {
    // The builder varies the pigment of adjacent flags. Using that pigment
    // to choose between plaster and brick produced a checkerboard floor.
    ${paving}
    diffuseColor.rgb = mix(base, vec3(.32, .28, .22), .46);
    relief = .81;
  } else if (steel) {
    // Burnished blades and armor pick up the light overhead, with a narrow
    // highlight along the rim. Keep the masonry scan off them altogether.
    vec3 ray = reflect(-eye, n);
    float rim = pow(1. - clamp(dot(eye, n), 0., 1.), 3.);
    shade = .63 + .47 * smoothstep(-.25, .28, ray.y) + .62 * rim;
    shade += .54 * (1. - smoothstep(0., .18, abs(ray.y - .24)));
    finish = .63;
  } else if (timber) {
    ${oak}
  } else if (base.g > .064 && base.r > .75 * base.g && base.r < 2.3 * base.g && base.b < base.g * 1.46) {
    ${stone}
    // Sanded plaster over the interior stone keeps the face smooth.
    if (base.r > .46) {
      grain = mix(vec3(1.),grain,.33);
      relief = .21;
      shade = mix(.90,1.,shade);
    }
  }
`;
const masonry = ['Ashlar', 'AshlarN', 'Mortar'];
const lumber = ['Oak', 'OakN'];
const tile = ['Slate', 'SlateN'];
const setts = ['Cobble', 'CobbleN', 'Joint'];
const styles = {
  building: { paint: building, maps: [...masonry, ...lumber, ...tile], city: true },
  inside: { paint: inside, maps: [...masonry, ...lumber, ...setts] },
  street: { paint: street, maps: [...setts, 'Grass', 'GrassN', 'Dirt', 'DirtN'], city: true },
  glass: { paint: glass, maps: [], city: true },
  oak: { paint: oak, maps: lumber },
  slate: { paint: slate, maps: tile },
  stone: { paint: stone, maps: masonry },
  paving: { paint: paving, maps: setts },
};

function applySurface(shader, kind, floor) {
  const { paint, maps, city } = styles[kind];
  shader.uniforms.uTownFrame = uniforms.uTownFrame;
  if (city) {
    shader.uniforms.uTownRect = uniforms.uTownRect;
    shader.uniforms.uTownHeights = uniforms.uTownHeights;
  }
  let samplers = '';
  for (const name of maps) {
    shader.uniforms[name] = scan(name);
    samplers += 'uniform sampler2D ' + name + ';\n';
  }
  shader.vertexShader = projection + shader.vertexShader.replace('#include <project_vertex>', `
    #include <project_vertex>
    vTownPos = (uTownFrame * modelMatrix * vec4(transformed,1.)).xyz;
    vTownAxis = mat3(uTownFrame * modelMatrix) * normal;
  `);
  const plan = city ? horizon : '';
  shader.fragmentShader = projection + plan + samplers + shader.fragmentShader;
  if (kind === 'inside') {
    shader.uniforms.uFlagstones = { value: floor === 'flags' };
    shader.fragmentShader = 'uniform bool uFlagstones;\n' + shader.fragmentShader;
  }
  if (kind === 'glass') {
    shader.uniforms.uTownSky = uniforms.uTownSky;
    shader.fragmentShader = 'uniform vec3 uTownSky;\n' + shader.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + glass);
    return;
  }
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + frame + paint + blend)
    .replace('#include <opaque_fragment>', `
      // The broad sheen follows the lit sky as the observer moves. It stays
      // in shadow on the unlit side of a building.
      float glint = 1. - abs(dot(normal,normalize(vViewPosition)));
      outgoingLight += reflectedLight.directDiffuse * (glint * glint * finish);
      #include <opaque_fragment>
    `);
}
