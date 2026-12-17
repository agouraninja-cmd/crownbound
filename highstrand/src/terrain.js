import {
  a2 as TextureLoader,
  a5 as RepeatWrapping,
  B as Geometry,
  F as Attribute,
  M as Lambert,
  d as Mesh,
  C as Color,
} from "./three-CJIW60EQ.js";

// Preserve the authored openings and exact junctions of each retaining wall.
// Split only exposed faces into smaller ledges, following the same strata
// across individual cells. Border vertices stay anchored to the old surface.
export function outcrop(point, range, cols, rows, wall, noise) {
  const span = Math.max(...range.map((p) => p.hi - p.lo));
  const cuts = span < 19 && span > 1.25 && Math.abs(wall.at) < 109 ? 3 : span < 36 && span > 1.25 ? 2 : 1;
  const cellStride = cols * cuts + 1;
  const cache = new Array(cellStride * (rows * cuts + 1));
  const across = wall.axis === "z" ? 2 : 0,
    outward = 2 - across;
  function sample(i, j) {
    const id = j * cellStride + i;
    if (cache[id]) return cache[id];
    const col = Math.min(Math.floor(i / cuts), cols - 1),
      row = Math.min(Math.floor(j / cuts), rows - 1);
    const u = i / cuts - col,
      v = j / cuts - row;
    const p00 = point(col, row),
      p10 = point(col + 1, row),
      p01 = point(col, row + 1),
      p11 = point(col + 1, row + 1);
    const pos = [0, 0, 0];
    for (let k = 0; k < 3; k++)
      pos[k] = (1 - v) * ((1 - u) * p00[k] + u * p10[k]) + v * ((1 - u) * p01[k] + u * p11[k]);
    const t = pos[across],
      y = pos[1];
    const rim = Math.min(i, cellStride - 1 - i, j, rows * cuts - j, 2) / 2;
    if (rim > 0) {
      // Slow mineral folds broken by steeper, weathered joints.
      const drift = noise(t * 0.48 + wall.at, y * 0.48);
      const band = y * 1.65 + 0.15 * t + drift * 0.62;
      const seam = Math.pow(Math.abs(Math.cos(band * Math.PI)), 7);
      const ridge = noise(t * 1.74 + wall.at, y * 3.1 + 0.31 * t) - 0.5;
      const split = 0.078 * seam + 0.042 * Math.pow(Math.abs(Math.cos(t * 3.2 + drift * 5.7)), 8);
      const age = 0.12 * ridge + 0.16 * (drift - 0.5) - split;
      const depth = Math.max(0.015, Math.min(0.46, (pos[outward] - wall.at) * wall.side + age * rim));
      pos[outward] = wall.at + depth * wall.side;
      pos[1] += rim * ridge * 0.085;
    }
    return (cache[id] = pos);
  }
  return (points, col, row) => {
    const reverse = wall.side > 0 === (wall.axis === "z");
    for (let x = col * cuts; x < (col + 1) * cuts; x++) {
      for (let y = row * cuts; y < (row + 1) * cuts; y++) {
        const a = sample(x, y),
          b = sample(x + 1, y),
          c = sample(x, y + 1),
          d = sample(x + 1, y + 1);
        if (reverse) points.push(...a, ...c, ...b, ...b, ...c, ...d);
        else points.push(...a, ...b, ...c, ...b, ...d, ...c);
      }
    }
  };
}

// The generated triangles used to inherit one solid colour per face. Weld
// coincident vertices, sharing moss/earth coverage and lighting across the
// triangles. Keep perpendicular walls independent at projecting corners.
function weld(mesh) {
  const geo = mesh.geometry;
  if (geo.index) return;
  const { position, color, normal } = geo.attributes;
  const verts = new Map(),
    xyz = [],
    indices = [],
    rgb = [],
    hits = [];
  const bluff = mesh.name === "crag-rock",
    cell = 256,
    stride = 2 ** 18;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    let key = (Math.round(x * cell) * stride + Math.round(z * cell)) * stride + Math.round(y * cell);
    if (Math.abs(x) > 500 || Math.abs(y) > 500 || Math.abs(z) > 500) key = x + "," + y + "," + z;
    if (
      bluff &&
      Math.abs(normal.getY(i)) < 0.32 &&
      (Math.abs(normal.getZ(i)) > 0.992 || Math.abs(normal.getX(i)) > 0.992) &&
      Number.isInteger(x) &&
      Number.isInteger(z)
    ) {
      key += "|" + (Math.abs(normal.getZ(i)) > 0.992 ? "z" : "x");
    }
    let id = verts.get(key);
    if (id === undefined) {
      id = hits.length;
      verts.set(key, id);
      hits.push(0);
      xyz.push(x, y, z);
      rgb.push(0, 0, 0);
    }
    indices.push(id);
    hits[id]++;
    rgb[3 * id] += color.getX(i);
    rgb[3 * id + 1] += color.getY(i);
    rgb[3 * id + 2] += color.getZ(i);
  }
  for (let i = 0; i < hits.length; i++) {
    const n = hits[i];
    rgb[3 * i] /= n;
    rgb[3 * i + 1] /= n;
    rgb[3 * i + 2] /= n;
  }
  geo.setIndex(indices);
  geo.setAttribute("position", new Attribute(xyz, 3));
  geo.setAttribute("color", new Attribute(rgb, 3));
  geo.deleteAttribute("normal");
  geo.computeVertexNormals();
  if (bluff) {
    // Approximate the portion of sky blocked by neighbouring ledges. This
    // stays attached to the surface, including on the side away from the sun.
    const normals = geo.attributes.normal.array;
    const blocked = new Float32Array(hits.length);
    const exposure = new Float32Array(hits.length);
    for (let i = 0; i < indices.length; i++) {
      const a = indices[i],
        b = indices[i % 3 === 2 ? i - 2 : i + 1];
      const dx = xyz[3 * b] - xyz[3 * a],
        dy = xyz[3 * b + 1] - xyz[3 * a + 1],
        dz = xyz[3 * b + 2] - xyz[3 * a + 2];
      const projection = dx * normals[3 * a] + dy * normals[3 * a + 1] + dz * normals[3 * a + 2];
      const span = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (span < 0.00001 || span > 1.86) continue;
      blocked[a] += Math.max(0, projection / span - 0.025);
      blocked[b] += Math.max(
        0,
        -(dx * normals[3 * b] + dy * normals[3 * b + 1] + dz * normals[3 * b + 2]) / span - 0.025,
      );
    }
    for (let i = 0; i < exposure.length; i++) exposure[i] = 1 - Math.min(0.39, (blocked[i] / hits[i]) * 0.91);
    geo.setAttribute("exposure", new Attribute(exposure, 1));
  }
  geo.computeBoundingSphere();
}

const maps = {
  u_loam: "brown_mud_dry_diff_1k",
  u_loamNormal: "brown_mud_dry_nor_gl_1k",
  u_loamHeight: "brown_mud_dry_disp_1k",
  u_cragHeight: "rock_face_03_disp",
};
let extra;
function soilMaps() {
  if (extra) return extra;
  const loader = new TextureLoader();
  extra = {};
  for (const [key, name] of Object.entries(maps)) {
    const map = loader.load("./highstrand/" + name + ".jpg");
    map.wrapS = map.wrapT = RepeatWrapping;
    map.anisotropy = 4;
    extra[key] = { value: map };
  }
  return extra;
}

const shared = `
  varying vec3 vStonePos;
  varying vec3 vStoneAxis;
  varying float vTrim;
  varying float vSkyAccess;
`;
const uniforms = `
  const bool ground=true;
  uniform sampler2D u_paving, u_pavingNormal, u_pavingHeight;
  uniform sampler2D u_grass, u_grassNormal, u_sand;
  uniform sampler2D u_loam, u_loamNormal, u_loamHeight;
  uniform sampler2D u_crag, u_cragNormal, u_cragHeight;

  // A pair of low frequency fields breaks up the repetition of scanned maps.
  float fieldHash(vec2 point) {
    vec3 seed = fract(vec3(point.xyx) * vec3(.1031,.11369,.13787));
    seed += dot(seed, seed.yzx + 19.19);
    return fract((seed.x + seed.y) * seed.z);
  }
  float fieldNoise(vec2 uv){
    vec2 square=floor(uv), f=fract(uv);
    vec2 s=f*f*(3.-2.*f);
    return mix(mix(fieldHash(square),fieldHash(square+vec2(1.,0.)),s.x),
               mix(fieldHash(square+vec2(0.,1.)),fieldHash(square+vec2(1.,1.)),s.x),s.y);
  }
  float strata(vec3 p) {
    return fieldNoise(vec2(p.x+.79*p.z,p.y+.34*p.x-.53*p.z));
  }
  vec3 mineral(vec3 sampleColor,vec3 mean) {
    if(dot(sampleColor,vec3(1.))<.001) return vec3(1.);
    return sampleColor / mean;
  }
`;
const begin = `
  vec3 axis = abs(normalize(vStoneAxis));
  bool top = axis.y > .72;
  vec2 p = top ? vStonePos.xz : vec2(axis.x > axis.z ? vStonePos.z : vStonePos.x, vStonePos.y);
  float detail = 1.0 - smoothstep(12.,53.,length(vViewPosition));
  vec3 look = normalize(cameraPosition - vStonePos);
  vec2 slide = (top ? look.xz : (axis.x > axis.z ? look.zy : look.xy)) /
               max(.38,abs(dot(look,normalize(vStoneAxis))));
  vec3 scanSlope = vec3(0.);
  float mineralShade = 1.;
  vec3 base = diffuseColor.rgb;
  vec3 texel;
  float strength = .68;
  float relief = .14;
  bool beach = ground && top && vStonePos.z < -17. && vStonePos.z > -43. &&
              vStonePos.x < -6. && vStonePos.x > -30. && abs(vStonePos.y) < 1.5;
  bool paving = !rock && top && !beach && base.r > .395 && base.g < base.r * 1.016;
  if(paving){
`;
const defaultPaving = `
    vec3 tile = vec3(p*.315,1.);
    if (detail > .001) {
      tile = stoneOffset(u_pavingHeight,tile.xy,slide,detail*.012);
      vec2 cut = slopeOf(u_pavingNormal,tile.xy);
      scanSlope = vec3(cut.x,0.,cut.y)*.87;
      mineralShade = tile.z;
    }
    texel = texture2D(u_paving,tile.xy).rgb / vec3(.421,.387,.344);
    strength = ground ? .85 : .63;
    relief = .045;
`;
const natural = `
  } else if (beach) {
    vec3 sand = mineral(texture2D(u_sand,p*.41).rgb, vec3(.425,.378,.302));
    vec3 grass = mineral(texture2D(u_grass,p*.42).rgb, vec3(.43,.378,.243));
    float t = smoothstep(-.13,.1,base.g - base.r + (grass.g-1.)*.13);
    texel = mix(sand,grass,t);
    strength = .83;
    relief = .18;
  } else if (rock || axis.y < .63 || (base.r > .25 && base.g < base.r*.93 && base.b > base.g*.42)) {
    // All projections use the same world-space height displacement. Move
    // the apparent surface along the view tangent, including on overhangs.
    vec3 weight = axis*axis;
    weight *= weight;
    weight /= max(.0001,dot(weight,vec3(1.)));
    vec3 q=vStonePos*(boulder ? 1.46 : .307);
    float mass=strata(vStonePos*(boulder ? 1.67 : .19));
    float flake=strata(vStonePos*(boulder ? 8.9 : 1.09));
    q+=vec3(.12,.085,-.11)*(mass-.5);
    float cavity=.57;
    if(detail>.001){
      if (!boulder) cavity=texture2D(u_cragHeight,q.zy).r*weight.x+
             texture2D(u_cragHeight,q.xz).r*weight.y+
             texture2D(u_cragHeight,q.xy).r*weight.z;
      if(cavity>.001){
        vec3 nRock=normalize(vStoneAxis);
        vec3 tangentLook=look-nRock*dot(look,nRock);
        q+=tangentLook*detail*.022*(cavity-.57)/max(.45,abs(dot(look,nRock)));
        mineralShade=mix(.55,1.025,smoothstep(.22,.60,cavity));
      }
      vec2 cx=slopeOf(u_cragNormal,q.zy), cy=slopeOf(u_cragNormal,q.xz), cz=slopeOf(u_cragNormal,q.xy);
      scanSlope=(vec3(0.,cx.yx)*weight.x+vec3(cy.x,0.,cy.y)*weight.y+vec3(cz,0.)*weight.z)*1.13;
    }
    vec3 cliff = mineral(texture2D(u_crag,q.zy).rgb*weight.x+
                         texture2D(u_crag,q.xz).rgb*weight.y+
                         texture2D(u_crag,q.xy).rgb*weight.z,boulder ? vec3(.606,.529,.433) : vec3(.515,.412,.317));
    // Eroded sediment lines follow the slope and fracture along the strata.
    float bed=fract(vStonePos.y*1.30+.067*vStonePos.x+.091*vStonePos.z+.58*mass+.105*flake);
    float joint=smoothstep(.012,.095,min(bed,1.-bed)+.079*(flake-.46));
    mineralShade*=mix(.72+.28*joint,1.,smoothstep(16.,51.,length(vViewPosition)));
    vec3 ledgeUV=vStonePos*.68;
    vec3 grit=mineral(texture2D(u_loam, ledgeUV.xz+vec2(.31,.6)*ledgeUV.y).rgb,vec3(.45,.356,.24));
    float flecks=clamp(grit.g-.95,-.6,.52);
    float growth=smoothstep(.47,.80,.52*vStoneAxis.y+.35*flake+.27*mass+.26*(.58-cavity)+
                              .15*flecks+.18*smoothstep(-.08,.035,base.g-base.r));
    growth*=smoothstep(-.11,.42,vStoneAxis.y);
    vec3 palette=mix(vec3(.29,.205,.135),vec3(.455,.362,.253),mass);
    vec3 lichen=mix(vec3(.085,.113,.043),vec3(.17,.208,.073),flake);
    // The former triangle color is a low-frequency humidity mask only.
    diffuseColor.rgb=mix(palette,lichen,growth)*vSkyAccess;
    diffuseColor.rgb*=mix(vec3(.80,.81,.83),vec3(1.),smoothstep(-.50,.2,vStoneAxis.y));
    diffuseColor.rgb*=clamp(.65+base.r*.6+base.g*.33,.73,1.15);
    float crust=1.-smoothstep(.145,.36,base.r);
    texel=mix(cliff,grit,.34*crust+.09);
    texel*=1.+.20*flecks*detail;
    if (boulder) {
      // On rounded boulders the moss follows damp crevices across the
      // flank, fading to scattered flecks above the soil line.
      float moss=smoothstep(.65,.93,.34*max(vStoneAxis.y,0.)+.69*flake+.17*mass+
                       .14*flecks-.36*(cliff.g-1.));
      vec3 rockTint=base*vec3(1.14,1.15,1.14);
      vec3 felt=mix(vec3(.067,.084,.028),vec3(.191,.218,.061),flake);
      diffuseColor.rgb=mix(rockTint,felt*clamp(base.g*4.6,.36,1.),moss*.81);
      mineralShade=mix(.64,1.,smoothstep(.034,.155,base.g));
      texel=cliff*mix(vec3(1.),grit,.22);
    }
    strength=.95;
    relief=.078;
  } else {
    // At walking height, grains, pebbles and fibers have different scales.
    // A coverage field follows the chosen dirt paths without green triangles.
    float patchiness=fieldNoise(vStonePos.xz*.31+3.1);
    float patchEdge=fieldNoise(vStonePos.xz*1.16);
    vec2 trailUV=vStonePos.xz*.63+vec2(.16,-.10)*patchiness;
    vec2 sodUV=mat2(.87,.49,-.49,.87)*vStonePos.xz*.49 + vec2(.083,.05)*patchiness;
    vec3 turf=mineral(texture2D(u_grass,sodUV).rgb,vec3(.43,.378,.243));
    float soilDepth=texture2D(u_loamHeight,trailUV).r;
    if(soilDepth<.001) soilDepth=.51;
    float green=(base.g-base.r)/max(.1,base.r+base.g);
    float coverage=smoothstep(-.06,.17,green+.19*(patchiness-.5)+.11*(patchEdge-.5)+.23*(turf.g-1.)-.32*(soilDepth-.51));
    coverage*=smoothstep(.50,.88,axis.y);
    if(detail>.001) {
      trailUV+=slide*(soilDepth-.51)*detail*.016;
      vec2 mudNormal=slopeOf(u_loamNormal,trailUV);
      vec2 turfNormal=mat2(.87,-.49,.49,.87)*slopeOf(u_grassNormal,sodUV);
      vec2 surface=mix(mudNormal*1.04,turfNormal*.78,coverage);
      scanSlope=vec3(surface.x,0.,surface.y);
      mineralShade=mix(.67,1.,smoothstep(.15,.54,soilDepth))*(1.-.17*coverage*(1.-patchEdge));
    }
    vec3 loam=mineral(texture2D(u_loam,trailUV).rgb,vec3(.452,.356,.242));
    vec3 grassColor=mix(vec3(.128,.199,.053),vec3(.269,.326,.092),patchiness);
    vec3 soilColor=mix(vec3(.155,.087,.045),vec3(.313,.192,.105),patchiness);
    vec3 layer=mix(soilColor,grassColor,coverage);
    diffuseColor.rgb=mix(layer,base,.28)*(.92+.16*patchEdge);
    texel=mix(loam,turf*(1.+.24*(loam.g-1.)),coverage);
    strength=.95;
    relief=.085;
  }
  if (dot(texel,vec3(1.0)) < .001) texel = vec3(1.0);
  float height = dot(texel,vec3(.27,.58,.15));
  diffuseColor.rgb *= mix(vec3(1.),clamp(texel*mix(vec3(1.),texel,.51),vec3(.26),vec3(1.72)),strength*(.52+.48*detail));
  diffuseColor.rgb *= mix(1.,mineralShade,strength*detail);
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.25,.65,.1))),.105);
`;

export function prepareTerrain(scene, blendCommons, maps, helpers, normalCode, paving = defaultPaving) {
  const extraMaps = soilMaps();
  scene.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const boulder = mesh.name === "trail-rock";
    const rock = boulder || ["crag-rock", "garden-slopes", "library-rock", "campus-fells"].includes(mesh.name);
    if (!rock && !["campus-ground", "garden-ground", "campus-fells"].includes(mesh.name)) return;
    if (mesh.name === "campus-ground") blendCommons(mesh.geometry);
    if (mesh.name !== "library-rock") weld(mesh);
    const material = mesh.material.clone();
    const exposure = Boolean(mesh.geometry.attributes.exposure);
    material.flatShading = false;
    material.customProgramCacheKey = () => "highstrand-terrain-" + rock + exposure + boulder;
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, maps, extraMaps);
      if (boulder) {
        shader.uniforms.u_crag = maps.u_quarry;
        shader.uniforms.u_cragNormal = maps.u_quarryNormal;
      }
      shader.vertexShader =
        shared +
        (exposure ? "attribute float exposure;\n" : "") +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
        vTrim=1.;
        vSkyAccess=${exposure ? "exposure" : "1."};
        vStonePos=(modelMatrix*vec4(transformed,1.)).xyz;
        vStoneAxis=mat3(modelMatrix)*objectNormal;
        #include <project_vertex>`,
        );
      shader.fragmentShader =
        shared +
        uniforms +
        "\nconst bool rock=" +
        rock +
        ";\nconst bool boulder=" + boulder + ";\n" +
        helpers +
        shader.fragmentShader
          .replace("#include <color_fragment>", "#include <color_fragment>\n" + begin + paving + natural)
          .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + normalCode);
    };
    mesh.material = material;
  });
}

// Barycentric placement on the final triangles keeps small details touching
// the trail at bends and inclines. Use the existing distance culler for them.
export function trailEdges(scene, tuft, nearestTrail, noise) {
  const land = scene.getObjectByName("campus-ground")?.geometry;
  if (!land?.index) return [];
  const { position: pos, color: tint } = land.attributes;
  const keys = land.index.array;
  let seed = 3005;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const stones = new Map();
  const colors = [0x9b866b, 0x766356, 0xa78e74, 0x817767, 0x6f5b47, 0x625543, 0xb7a491].map(
    (hex) => new Color(hex),
  );
  function pebble(x, y, z, size) {
    const key = Math.floor(x / 21) * 100 + Math.floor(z / 21);
    if (!stones.has(key)) stones.set(key, { verts: [], rgb: [], indices: [] });
    const { verts, rgb, indices } = stones.get(key);
    const offset = verts.length / 3;
    const tint = colors[Math.floor(rnd() * colors.length)],
      aspect = 0.48 + 0.48 * rnd();
    const spin = rnd() * Math.PI,
      angleCos = Math.cos(spin),
      angleSin = Math.sin(spin);
    const h = size * (0.28 + 0.37 * rnd());
    function put(dx, dy, dz, v) {
      const brightness = v * (0.87 + rnd() * 0.22);
      verts.push(x + dx * angleCos - dz * angleSin, y + dy, z + dx * angleSin + dz * angleCos);
      rgb.push(tint.r * brightness, tint.g * brightness, tint.b * brightness);
    }
    put(0.12 * size, h, 0.09 * size, 1.22);
    for (let a = 0; a < 5; a++) {
      const angle = (a * 2 * Math.PI) / 5 + rnd() * 0.25;
      const r = size * (0.81 + 0.32 * rnd());
      const tx = Math.sin(angle) * r,
        tz = Math.cos(angle) * aspect * r;
      put(tx * 0.73, h * (0.48 + rnd() * 0.32), tz * 0.73, 0.96);
      put(tx, -size * 0.33, tz, 0.33);
      const A = offset + a * 2 + 1,
        B = offset + ((a + 1) % 5) * 2 + 1;
      indices.push(offset, A, B, A, A + 1, B, B, A + 1, B + 1);
    }
  }
  for (let i = 0; i < keys.length; i += 3) {
    const a = keys[i],
      b = keys[i + 1],
      c = keys[i + 2];
    const x = pos.getX(a),
      y = pos.getY(a),
      z = pos.getZ(a);
    if (y < -3.2 || y > 12 || Math.abs(x) > 63 || z > 44 || z < -50) continue;
    const dx = pos.getX(b) - x,
      dz = pos.getZ(b) - z,
      dy = pos.getY(b) - y;
    const ex = pos.getX(c) - x,
      ez = pos.getZ(c) - z,
      ey = pos.getY(c) - y;
    const area = (dz * ex - dx * ez) * 0.5;
    if (area <= 0 || area > 0.55 || Math.abs(dy) + Math.abs(ey) > 0.39) continue;
    const mx = x + (dx + ex) / 3,
      mz = z + (dz + ez) / 3;
    const red = (tint.getX(a) + tint.getX(b) + tint.getX(c)) / 3;
    const green = (tint.getY(a) + tint.getY(b) + tint.getY(c)) / 3;
    if (red > 0.3 || (mx > -30 && mx < -6 && mz > -43 && mz < -17 && y <= 0.1)) continue;
    const trail = nearestTrail(mx, mz);
    const stream = mx < -33 && mx > -59 && mz > -22.3 && mz < -19.3;
    const dist = stream ? Math.abs(mz + 20.6) : (trail?.d ?? 99);
    const nearTrail = dist < 1.68;
    const wild = green > red * 1.13 && (Math.abs(mx) > 16.6 || mz < -16 || mz > 14) && y >= -0.3;
    if (!nearTrail && !wild) continue;
    const patch = noise(mx * 0.83, mz * 0.83);
    const count = area * (nearTrail ? 11.5 : 3.2) * (0.25 + patch * 1.48);
    for (let j = rnd(); j < count; j++) {
      let u = rnd(),
        v = rnd();
      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }
      const sx = x + u * dx + v * ex,
        sy = y + u * dy + v * ey,
        sz = z + u * dz + v * ez;
      if (nearTrail && dist < 1.2 && (dist > 0.57 || rnd() < 0.1)) {
        const radius = (0.012 + 0.067 * rnd() ** 2.1) * (dist < 0.6 ? 0.53 : 1);
        pebble(sx, sy, sz, radius);
      } else if (dist > 0.85 && (wild || nearTrail)) {
        tuft(sx, sy, sz, (0.31 + patch * 0.79) * Math.min(dist * 0.63, 1));
      }
    }
  }
  const material = new Lambert({ vertexColors: true });
  const chunks = [];
  for (const { verts, rgb, indices } of stones.values()) {
    const geo = new Geometry();
    geo.setAttribute("position", new Attribute(verts, 3));
    geo.setAttribute("color", new Attribute(rgb, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new Mesh(geo, material);
    mesh.name = "Trail gravel";
    mesh.receiveShadow = true;
    scene.add(mesh);
    chunks.push(mesh);
  }
  return chunks;
}
