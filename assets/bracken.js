// Shared by the Vite world and Highstrand. Geometry and atlases are exported
// together by scripts/bracken/build.py. Placement belongs to the game.
import * as THREE from './shared-three.js';

const species = ['oak', 'birch', 'pine'];
const attr = (data, size) => new THREE.Float32BufferAttribute(data, size);
const noise = (x, z) => {
  const n = Math.sin(x * 37.15 + z * 92.51) * 4521.22;
  return n - Math.floor(n);
};

async function plantLibrary() {
  const res = await fetch(loader.manager.resolveURL('./bracken/plants.bin'));
  if (!res.ok) throw Error('Cannot load Brackenwood meshes: ' + res.status);
  const data = await res.arrayBuffer();
  const decoder = new TextDecoder();
  const models = {};
  for (let offset = 0; offset < data.byteLength;) {
    const name = decoder.decode(new Uint8Array(data, offset, 16)).replace(/\0+$/, '');
    const [count, faces] = new Uint32Array(data, offset + 16, 2);
    offset += 24;
    const geo = new THREE.BufferGeometry();
    const vertices = new Float32Array(data, offset, count * 11);
    offset += vertices.byteLength;
    for (const [key, start, size] of [['position', 0, 3], ['normal', 3, 3], ['uv', 6, 2], ['color', 8, 3]]) {
      const values = new Float32Array(count * size);
      for (let i = 0; i < count; ++i) {
        for (let j = 0; j < size; ++j) values[i * size + j] = vertices[i * 11 + start + j];
      }
      geo.setAttribute(key, new THREE.BufferAttribute(values, size));
    }
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(data, offset, faces * 3), 1));
    offset += faces * 6 + (faces % 2) * 2;
    const { position, normal } = geo.attributes;
    const sway = [];
    const tree = name.includes('-');
    for (let i = 0; i < count; i++) {
      const y = Math.max(0, position.getY(i));
      sway.push(tree ? (y / 7) ** 1.75 : Math.min(1, y * 2));
      // Light the volume of the crown, not each planar spray.
      if (name.endsWith('-leaves')) normal.setXYZ(i, position.getX(i), 1.25 + (y - 4) * .42, position.getZ(i));
    }
    geo.normalizeNormals();
    geo.setAttribute('sway', attr(sway, 1));
    models[name] = geo;
  }
  return models;
}

const loader = new THREE.TextureLoader();
async function texture(file, color = false) {
  const map = await loader.loadAsync('./' + file);
  if (color) map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

function patch(mat, key, apply) {
  const compile = mat.onBeforeCompile;
  const base = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => base + ':' + key;
  mat.onBeforeCompile = (shader) => {
    compile(shader);
    apply(shader);
  };
  return mat;
}

// Alpha test keeps overlapping branches in the depth buffer. Back faces
// receive skylight as well, without adding another light to the scene.
function foliage(map, withWind, low, alphaTest) {
  const mat = new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide, alphaTest });
  withWind(mat, low ? .067 : .12, { upNormals: low });
  return patch(mat, 'foliage', (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);')
      .replace('#include <opaque_fragment>', `
        outgoingLight += reflectedLight.indirectDiffuse * vec3(.59,.54,.44);
        #if NUM_DIR_LIGHTS > 0
          float through = max(0., -dot(normal, directionalLights[0].direction));
          outgoingLight += diffuseColor.rgb * directionalLights[0].color * vec3(.096,.078,.032) * through;
        #endif
        #include <opaque_fragment>`);
  });
}

function instances(group, name, geo, mat, count, cast = false) {
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.name = name;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

// The distant stand is two intersecting views of the same Blender trees.
// Crop each tile around the silhouette to limit transparent overdraw.
function distantTree(index) {
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], triangles = [];
  const w = [3.6, 2.35, 2.35][index];
  for (let j = 0; j < 2; j++) {
    const i = j * 4;
    for (const y of [-.25, 8.75]) {
      for (const x of [-w, w]) {
        pos.push(j ? x : 0, y, j ? 0 : x);
        uv.push((index + .5 + x / 9) / 3, (y + .25) / 9 * .965 + .012);
      }
    }
    triangles.push(i, i+1, i+2, i+1, i+3, i+2);
  }
  geo.setIndex(triangles);
  geo.setAttribute('position', attr(pos, 3));
  geo.setAttribute('uv', attr(uv, 2));
  geo.setAttribute('normal', attr(Array(8).fill([0, 1, 0]).flat(), 3));
  return geo;
}

function woodland(group, world, models, sprays, horizon, wood, normalMap) {
  const { scene, scatter, masterwoods, roadside, surfaceHeight, withWind } = world;
  const leaves = foliage(sprays, withWind, false, .37);
  const bark = withWind(new THREE.MeshLambertMaterial({ vertexColors: true, map: wood, normalMap }), .12);
  bark.normalScale.set(.69, .69);
  const depth = withWind(new THREE.MeshDepthMaterial({
    map: sprays, alphaTest: leaves.alphaTest, depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide,
  }), .12);
  const distant = new THREE.MeshLambertMaterial({ map: horizon, side: THREE.DoubleSide, alphaTest: .28 });
  const all = [...scatter.trees, ...scatter.backdrop, ...masterwoods.trees, ...roadside.trees, ...(world.foregate?.planting.trees ?? [])];
  const orchard = new Set();
  world.buildings[0].traverse(o => {
    if (!o.userData.orchard) return;
    if (!orchard.has(o.parent)) {
      orchard.add(o.parent);
      const pos = o.parent.getWorldPosition(new THREE.Vector3());
      all.push({ kind: 'oak', ...pos, s: o.userData.orchard / 6.63, ry: 0 });
    }
    o.visible = false;
  });
  const stands = species.map((kind, i) => {
    const trees = all.filter(t => t.kind === kind).map(({ x, z, ry, s, y }) => {
      const tint = noise(x, z);
      const width = s * (.86 + .26 * noise(z, x));
      const matrix = new THREE.Matrix4().makeRotationY(ry)
        .scale(new THREE.Vector3(width, s * (.9 + .19 * noise(-z, x)), width))
        .setPosition(x, y ?? surfaceHeight(x, z) - .045, z);
      const color = new THREE.Color().setRGB(.71 + tint * .54, .76 + tint * .29, .75 + noise(z, x) * .6);
      if (kind !== 'pine' && tint > .92) color.setRGB(1.64, .79, .56);
      return { x, z, matrix, color };
    });
    const trunk = instances(group, kind + '-bark', models[kind + '-bark'], bark, trees.length, true);
    const crown = instances(group, kind + '-leaves', models[kind + '-leaves'], leaves, trees.length, true);
    const far = instances(group, kind + '-distant', distantTree(i), distant, trees.length);
    crown.customDepthMaterial = depth;
    return { trees, trunk, crown, far };
  });

  const lowPlants = group.children.filter(o => o.userData.patch);
  const updateEaves = dressEaves(group, world.buildings, models.thatch);
  // Refill the instance buffers only when the view has travelled.
  // Use the render camera so preview and overhead views also pick the right detail.
  let lastX = Infinity, lastZ = Infinity;
  const before = scene.onBeforeRender;
  scene.onBeforeRender = function(renderer, view, camera, ...rest) {
    before.call(this, renderer, view, camera, ...rest);
    const { x, z } = camera.position;
    if ((x-lastX)**2 + (z-lastZ)**2 < 4) return;
    lastX = x;
    lastZ = z;
    updateEaves(x, z);
    for (const plant of lowPlants) {
      const { center, radius } = plant.boundingSphere;
      plant.visible = (center.x-x)**2 + (center.z-z)**2 < (radius + 49)**2;
    }
    for (const { trees, trunk, crown, far } of stands) {
      let nearCount = 0, farCount = 0;
      for (const t of trees) {
        const d2 = (t.x-x)**2 + (t.z-z)**2;
        if (d2 < 46**2) {
          trunk.setMatrixAt(nearCount, t.matrix);
          crown.setMatrixAt(nearCount, t.matrix);
          crown.setColorAt(nearCount++, t.color);
        } else if (d2 < 310**2) {
          far.setMatrixAt(farCount, t.matrix);
          far.setColorAt(farCount++, t.color);
        }
      }
      trunk.count = crown.count = nearCount;
      far.count = farCount;
      for (const mesh of [trunk, crown, far]) {
        mesh.visible = mesh.count > 0;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.boundingSphere = null;
      }
    }
  };
}

function understory(group, world, models, sprays) {
  const { flora, masterwoods, scatter, surfaceHeight, withWind } = world;
  const mats = { grass: foliage(sprays, withWind, true, .41), fern: foliage(sprays, withWind, true, .42) };
  const patches = new Map();
  function plant(name, spot) {
    const key = name + ':' + Math.floor(spot.x / 32) + ':' + Math.floor(spot.z / 32);
    if (!patches.has(key)) patches.set(key, { name, spots: [] });
    patches.get(key).spots.push(spot);
  }
  function gather(obj) {
    const { meadow, sward, ferns } = obj.userData;
    if (meadow) for (const spot of meadow) plant('meadow', spot);
    if (sward) for (const spot of sward) {
      plant('sward', spot);
      // Fan short, uneven runners out from established tufts. Keep the
      // authored paths open and reuse the same wind and instance batches.
      const runners = Math.hypot(spot.x, spot.z) < 36 ? 4 : 1;
      for (let i = 0; i < runners; i++) {
        const a = spot.ry + 2.4 * (i + 1);
        const span = .16 + noise(spot.x + i, spot.z) * .41;
        plant('sward', { ...spot, x: spot.x + span * Math.sin(a), z: spot.z + span * Math.cos(a),
          size: spot.size * (.51 + .36 * noise(spot.z, spot.x + i)),
          tall: .53 + .67 * noise(spot.z + i, spot.x), ry: a });
      }
    }
    if (ferns) for (const spot of ferns) plant('fern', spot);
  }
  flora.traverse(gather);
  masterwoods.group.traverse(gather);
  world.roadside.group.traverse(gather);
  if (world.foregate) {
    // No extra runners in the fenced yards or against the city walls.
    const { sward, meadow } = world.foregate.planting;
    for (const spot of sward) plant('sward', spot);
    for (const spot of meadow) plant('meadow', spot);
  }
  // Low banks of bracken and rushes at the roots, away from the plots.
  for (const {x, z, s} of [...scatter.trees, ...masterwoods.trees, ...scatter.backdrop]) {
    const distance = Math.hypot(x, z);
    if (distance < 45 || distance > 123) continue;
    for (let i = 0; i < 9; ++i) {
      const a = 6.28 * noise(x, z+i);
      const radius = s * (.38 + noise(z+i, x) * 1.09);
      plant(i % 4 ? 'sward' : 'fern', { x: x + Math.cos(a)*radius, z: z + Math.sin(a)*radius,
        size: .45 + noise(z, x+i)*.36, ry: a });
    }
  }
  const matrix = new THREE.Matrix4(), scale = new THREE.Vector3(), color = new THREE.Color();
  for (const [key, { name, spots }] of patches) {
    const fern = name === 'fern';
    const mesh = instances(group, key, models[name], fern ? mats.fern : mats.grass, spots.length);
    mesh.userData.patch = true;
    spots.forEach(({ x, z, size, ry = x + z, dry = .07, tall = 1, tone = 1 }, i) => {
      const n = noise(x, z);
      const w = size * (fern ? 1.57 : 1.04);
      const h = size * tall * (fern ? 1.44 : .68 + .55*n);
      matrix.makeRotationY(ry).scale(scale.set(w,h,w)).setPosition(x,surfaceHeight(x, z),z);
      color.setRGB(.76+dry*.49, .78-dry*.17, 1.51-dry*.34).multiplyScalar((.82+n*.34)*tone);
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.computeBoundingSphere();
  }
}

async function plantWorld(world) {
  const [models, sprays, horizon, bark, normal] = await Promise.all([
    plantLibrary(), texture('bracken/sprays.webp', true), texture('bracken/treeline.webp', true),
    texture('bracken/jolcham_oak_bark_01_Diffuse.jpg', true), texture('bracken/jolcham_oak_bark_01_nor_gl.jpg'),
  ]);
  const { scene, scatter, flora, roadside, masterwoods, hovel } = world;
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .36, roughness: .52 });
  const pull = new THREE.Mesh(models.ironwork, metal);
  pull.name = 'Forged door pull';
  pull.receiveShadow = true;
  hovel.doorPivot.add(pull);
  const group = new THREE.Group();
  group.name = 'Brackenwood';
  understory(group, world, models, sprays);
  woodland(group, world, models, sprays, horizon, bark, normal);
  // Keep the old batches until all replacements are available. Preserve the
  // stones between the two tree runs and the markers at the five entrances.
  scatter.meshes[0].geometry.setDrawRange(scatter.stoneStart, scatter.stoneCount);
  scatter.meshes[1].visible = false;
  roadside.group.traverse(o => {
    if (/^roadside-(trees|wood|approach-trees)/.test(o.name) || o.userData.sward || o.userData.meadow) o.visible = false;
  });
  world.foregate?.planting.replace();
  masterwoods.group.traverse(o => {
    if (o.userData.markerCount !== undefined) o.geometry.setDrawRange(0, o.userData.markerCount);
    if (o.userData.meadow) o.visible = false;
  });
  flora.traverse(o => {
    if (o.userData.meadow || o.userData.sward || o.name === 'undergrowth') o.visible = false;
  });
  scene.add(group);
}

export function dressBrackenley(world) {
  if (!globalThis.document?.baseURI) return;
  return Promise.all([
    earth(world).catch(error => console.warn('Using original terrain', error)),
    cottages(world).catch(error => console.warn('Using original buildings', error)),
    plantWorld(world).catch(error => console.warn('Using original woodland', error)),
  ]);
}

// Project tileable scans onto the existing geometry. The game's vertex
// colours still carry the individual washes, age of each roof and contact AO.
// Use Three's tangent basis for normal mapping in the same UV space.
async function surfaceMaterial(name, files, paint, type = 'float') {
  const maps = await Promise.all(files.map(file => texture(file + '.jpg')));
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, normalMap: maps[1] });
  return patch(mat, name, shader => {
    shader.vertexShader = `attribute ${type} surface; varying ${type} vSurface;\n` +
      shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vSurface = surface;');
    let uniforms = `varying ${type} vSurface;\n`;
    maps.forEach((map, i) => {
      if (i === 1) return;
      shader.uniforms['scan' + i] = { value: map };
      uniforms += 'uniform sampler2D scan' + i + ';\n';
    });
    shader.fragmentShader = uniforms + shader.fragmentShader
      .replace('#include <normal_fragment_maps>', `
        vec2 st = vNormalMapUv;
        vec3 detail;
        ${paint}
        normal = normalize(tbn * detail);`)
      .replace('#include <opaque_fragment>', `
        outgoingLight += reflectedLight.indirectDiffuse * vec3(.69,.76,.93);
        #include <opaque_fragment>`);
  });
}

const pair = name => ['bracken/' + name + '_Diffuse', 'bracken/' + name + '_nor_gl'];
const stone = ['highstrand/rock_08_diff_1k', 'highstrand/rock_08_nor_gl_1k'];

async function earth({ terrain, roadSurface }) {
  const ground = await surfaceMaterial('bracken-earth', [
    ...pair('leafy_grass'), 'highstrand/brown_mud_dry_diff_1k', 'highstrand/brown_mud_dry_nor_gl_1k',
    ...pair('forest_floor'),
  ], `
    vec2 metres = st * 3.25;
    vec2 large = mat2(.8,.6,-.6,.8)*st*.32;
    vec3 leaves = texture2D(scan0, st).rgb;
    vec3 soil = texture2D(scan2, st*1.48).rgb;
    vec3 litter = texture2D(scan4, st*.71).rgb;
    float patches = texture2D(scan2, large).g-.35;
    // The paint on the terrain encodes worn lanes, thresholds and the five paths.
    float turf = smoothstep(-.065,.22,vSurface.x + (soil.g-.35)*.91 + (leaves.g-.52)*.53);
    float woods = smoothstep(47.,92.,length(metres) + 53.*patches)
      * (1.-smoothstep(165.,224.,metres.y + 27.*patches));
    float floorMix = woods * smoothstep(.21,.58,leaves.g + patches)*.91;
    vec3 cover = mix(leaves/vec3(.59,.515,.35), litter/vec3(.63,.5,.34), floorMix);
    vec3 earth = soil/vec3(.45,.355,.24);
    // The distance to the real winding lane, right up to the South Gate.
    // Let the cart wander a little and soften the cut as it falls below
    // pixel size. The two dark grooves have distinct raised, dry margins.
    float offset = vSurface.y;
    float lane = offset + .16*patches + .068*sin(dot(metres,vec2(.43,.53)));
    float groove = abs(lane) - .78;
    float width = min(.26, fwidth(offset));
    float worn = (1.-smoothstep(.04,.25,width)) * (1.-smoothstep(92.,123.,-metres.y))
      * smoothstep(.09,.48,soil.r + patches) * (1.-turf);
    float rut = worn * (1.-smoothstep(.024,.14+width,abs(groove)));
    float ridge = worn * (1.-smoothstep(0.,.09+width,abs(abs(groove)-.16)));
    vec3 dirt = vec3(.226,.170,.119)*(.99-.32*rut+.105*ridge);
    vec3 green = mix(vec3(.147,.198,.094),vec3(.14,.132,.083),floorMix);
    vec3 tint = mix(dirt,green,turf);
    float shade = clamp(dot(diffuseColor.rgb,vec3(.4,.55,.05)) / mix(.185,.272,turf),.46,1.32);
    // Vary the scale of the scan over long stretches of the lane.
    vec3 silt = texture2D(scan2, large*2.2).rgb/vec3(.45,.355,.24);
    vec3 grain = mix(mix(earth,silt,.21),cover,turf);
    vec3 pigment = tint * mix(vec3(1.),grain*grain,.61) * (1.+patches*1.36) * shade;
    float strength = vSurface.w * max(1.-smoothstep(158.,202.,length(metres)),
      smoothstep(65.,88.,metres.y)*(1.-smoothstep(23.,39.,abs(offset))));
    diffuseColor.rgb = mix(diffuseColor.rgb,pigment,strength);
    vec3 blades = texture2D(normalMap,st).xyz;
    vec3 loam = texture2D(scan3,st*1.48).xyz;
    vec3 mat = texture2D(scan5,st*.71).xyz;
    detail = mix(loam,mix(blades,mat,floorMix),turf)*2.-1.;
    // Tangent-space X and Y are world X and Z for this projection.
    float bank = -groove * sign(lane) * rut * 4.2;
    detail.xy = (detail.xy*.84 + vec2(cos(vSurface.z),-sin(vSurface.z))*bank)*strength;
  `, 'vec4');
  // Triangles used to be flat-shaded, including the edges of the path.
  // Average only coincident corners. The actual walking surface never moves.
  const vertices = new Map();
  const meshes = terrain.children.filter(o => o.isMesh && o.name !== 'terrain-far' && o.name !== 'terrain-city');
  const key = (p,i) => Math.round(p.getX(i)*1000)*1000000 + Math.round(p.getZ(i)*1000);
  for (const mesh of meshes) {
    const { position: p, normal: n, color: c } = mesh.geometry.attributes;
    for (let i=0; i<p.count; ++i) {
      const id = key(p,i);
      let v = vertices.get(id);
      if (!v) {
        const x = p.getX(i), z = p.getZ(i);
        // The older mountain runtime only supplies the village path.
        const road = roadSurface ? roadSurface(x, z) : [x - Math.sin(z*.045)*5, 0, 1];
        vertices.set(id, v = [0,0,0,0,0,0,0, ...road]);
      }
      v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i);
      v[3] += c.getX(i); v[4] += c.getY(i); v[5] += c.getZ(i);
      v[6]++;
    }
  }
  for (const mesh of meshes) {
    const geo = mesh.geometry;
    const { position: p, normal: n, color: c } = geo.attributes;
    const uv = new Float32Array(p.count*2), surface = new Float32Array(p.count*4);
    for (let i=0; i<p.count; i++) {
      const [nx,ny,nz,r,g,b,count,offset,heading,fade] = vertices.get(key(p,i));
      n.setXYZ(i,nx,ny,nz);
      c.setXYZ(i,r/count,g/count,b/count);
      surface[i*4] = (g-r)/(g+r+.0001);
      surface[i*4+1] = offset;
      surface[i*4+2] = heading;
      surface[i*4+3] = fade;
      uv[i*2] = p.getX(i)/3.25;
      uv[i*2+1] = p.getZ(i)/3.25;
    }
    geo.normalizeNormals();
    n.needsUpdate = c.needsUpdate = true;
    geo.setAttribute('uv', new THREE.BufferAttribute(uv,2));
    geo.setAttribute('surface', new THREE.BufferAttribute(surface,4));
    mesh.material = ground;
  }
}

// The merged rows are unindexed triangles. Resolve the surface once per
// face, then align the grain with the ridge, upright or horizontal spar.
// Coordinates are local so a hinged door keeps its grain as it opens.
function project(geo, rocks, textile) {
  const { position: p, color: c } = geo.attributes;
  const uv = new Float32Array(p.count*2), surface = new Float32Array(p.count);
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), face = new THREE.Vector3();
  for (let i=0; i<p.count; i+=3) {
    // Lathed bowls and staves have smoothed vertex normals. Use the actual
    // plane for projection so both halves of a stave keep the same grain.
    face.fromBufferAttribute(p,i);
    ab.fromBufferAttribute(p,i+1).sub(face);
    ac.fromBufferAttribute(p,i+2).sub(face);
    face.crossVectors(ab,ac).normalize();
    const { x: nx, y: ny, z: nz } = face;
    const flat = Math.abs(ny) > .94;
    const horizontal = Math.hypot(nx,nz) || 1;
    const low = Math.min(p.getY(i),p.getY(i+1),p.getY(i+2));
    const high = Math.max(p.getY(i),p.getY(i+1),p.getY(i+2));
    const r = Math.max(c.getX(i),c.getX(i+1),c.getX(i+2));
    const g = Math.max(c.getY(i),c.getY(i+1),c.getY(i+2));
    const b = Math.max(c.getZ(i),c.getZ(i+1),c.getZ(i+2));
    const slope = Math.abs(ny) > .27 && Math.abs(ny) < .91;
    const kind = textile ? 4 : g > r*1.16 && g > b*1.7 ? 5 :
      rocks || (r < b*1.37 && g < r*1.08) ? 3 :
      slope && high-low > .20 && r > .095 && g > b*1.18 ? 1 :
      r > .285 && g > r*.52 && high-low > .26 ? 2 : 0;
    const pitch = [1.18, 1.23, 1.76, 1.4, 1, .9][kind];
    for (let j=i; j<i+3; j++) {
      const x = p.getX(j), y = p.getY(j), z = p.getZ(j);
      const along = flat || textile ? x : (nz*x - nx*z)/horizontal;
      const rise = textile ? z+.38*y : flat ? z : y/horizontal;
      const upright = kind === 0 && high-low > .16;
      uv[j*2] = (upright ? rise : along)/pitch;
      uv[j*2+1] = (upright ? along : rise)/pitch;
      surface[j] = kind;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv,2));
  geo.setAttribute('surface', new THREE.BufferAttribute(surface,1));
}

async function cottages({ buildings, scatter, roadside, field }) {
  const material = await surfaceMaterial('bracken-cottages', [
    'highstrand/fine_grained_wood_col_1k', 'highstrand/fine_grained_wood_nor_gl_1k',
    ...pair('thatch_roof_angled'), ...pair('clay_plaster'), ...stone,
  ], `
    vec3 stain;
    if (vSurface < .5) {
      vec3 wood = texture2D(scan0,st).rgb/vec3(.258,.189,.128);
      stain = mix(vec3(.95), wood*wood, .67)*vec3(1.,1.02,1.13);
      detail = texture2D(normalMap,st).xyz*2.-1.;
      detail.xy *= 1.27;
    } else if (vSurface < 1.5) {
      vec3 straw = texture2D(scan2,st).rgb/vec3(.33,.313,.286);
      // Uneven rain-darkened straw follows the roof rather than each
      // individual course. A second scale breaks up repeated bright streaks.
      float age = texture2D(scan2,st*vec2(.32,.21)).g;
      stain = mix(vec3(.91),straw*straw,.68)*vec3(.71,.69,.89)*(.65+.84*age);
      // Weathering leaves the oldest straw a muted grey-brown.
      float grey = dot(diffuseColor.rgb,vec3(.31,.59,.10));
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(grey),clamp(.43-age*.58,.11,.36));
      detail = texture2D(scan3,st).xyz*2.-1.;
      detail.xy *= .88;
    } else if (vSurface < 2.5) {
      vec3 lime = texture2D(scan4,st).rgb/vec3(.45,.35,.235);
      // Damp and lime leach in vertical streaks, crossing the finer plaster.
      vec3 pore = texture2D(scan6,st*vec2(1.18,.38)).rgb;
      float grit = pore.g;
      float damp = 1.-smoothstep(.31,.56,grit + .45*(lime.g-1.));
      diffuseColor.rgb *= mix(vec3(.98,1.,1.03),vec3(.76,.79,.81),damp);
      stain = lime*lime*(.75+.94*grit)*vec3(1.,1.05,1.15);
      detail = texture2D(scan5,st).xyz*2.-1.;
      detail.xy *= 1.5;
    } else if (vSurface < 3.5) {
      vec3 stone = texture2D(scan6,st).rgb/vec3(.557,.488,.396);
      stain = stone*stone;
      detail = texture2D(scan7,st).xyz*2.-1.;
    } else if (vSurface < 4.5) {
      // Homespun ticking. Attenuate the weave before individual threads
      // get smaller than a pixel, leaving the larger irregularities in view.
      vec2 thread = st * vec2(246.,219.);
      vec2 yarn = sin(6.283185*thread)*(1.-smoothstep(vec2(.18),vec2(.50),fwidth(thread)));
      float tuft = texture2D(scan4,st*3.2).g;
      stain = vec3(.78+.61*tuft+.078*(yarn.x+yarn.y));
      detail = normalize(vec3(.14*yarn,1.));
    } else {
      // Break up the solid green moss and sod on old roofs.
      vec3 pad = texture2D(scan6,st).rgb;
      stain = vec3(.87,.73,.65) * clamp(3.4*pad.g*pad.g,.26,1.57);
      detail = texture2D(scan7,st).xyz*2.-1.;
    }
    diffuseColor.rgb *= clamp(stain,vec3(.18),vec3(2.85));
  `);
  const fixtures = [roadside.built, roadside.group.getObjectByName('roadside-approach'), field?.yard, field?.plough.group];
  for (const root of [...buildings, ...fixtures.filter(Boolean), scatter.meshes[0]]) {
    root.traverse(mesh => {
      if (!mesh.isMesh || !mesh.material.isMeshLambertMaterial || !mesh.material.vertexColors) return;
      if (!mesh.geometry.attributes.color || mesh.geometry.index) return;
      project(mesh.geometry, root === scatter.meshes[0], mesh.parent.userData.textile);
      mesh.material = material;
    });
  }
}

// Fit the Blender straw bundles to the *actual* lengths and pitches in the
// baked rows. The long level edge at the bottom of a sloping face is exposed.
function dressEaves(group, buildings, model) {
  const edges = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  const across = new THREE.Vector3(), down = new THREE.Vector3(), midpoint = new THREE.Vector3();
  for (const root of buildings) {
    root.updateWorldMatrix(true, true);
    root.traverse(o => {
      if (!o.isMesh || !o.castShadow || o.isSkinnedMesh || o.geometry.index || !o.material.vertexColors) return;
      const { position, normal, color } = o.geometry.attributes;
      if (!color || !normal) return;
      for (let i = 0; i < position.count; i += 3) {
        n.fromBufferAttribute(normal, i).transformDirection(o.matrixWorld);
        if (n.y < .48 || n.y > .89 || color.getY(i) < color.getZ(i)*1.28) continue;
        for (let j = 0; j < 3; ++j) {
          a.fromBufferAttribute(position, i+j);
          b.fromBufferAttribute(position, i+(j+1)%3);
          if (Math.abs(a.y-b.y) > .002 || position.getY(i+(j+2)%3) < a.y+.26) continue;
          a.applyMatrix4(o.matrixWorld);
          b.applyMatrix4(o.matrixWorld);
          const length = a.distanceTo(b);
          if (length < 1.45) continue;
          const count = Math.ceil(length / 1.45);
          across.set(n.z, 0, -n.x).normalize();
          down.crossVectors(across, n);
          const tint = new THREE.Color().fromBufferAttribute(color, i).multiply(new THREE.Color(.39,.42,.71));
          for (let k = 0; k < count; k++) {
            midpoint.lerpVectors(a, b, (k+.5)/count);
            const stretch = .38 + .34*noise(midpoint.x,midpoint.z);
            const matrix = new THREE.Matrix4().makeBasis(across, n, down)
              .scale(new THREE.Vector3(length/count, 1, stretch)).setPosition(midpoint);
            edges.push({ matrix, tint, x: midpoint.x, z: midpoint.z });
          }
        }
      }
    });
  }
  const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true });
  const eaves = instances(group, 'Reed thatch', model, mat, edges.length);
  // Beyond the green the mapped straw gives the roof its outline. Individual
  // reed tips are smaller than a pixel at that distance.
  return (x, z) => {
    let count = 0;
    for (const edge of edges) {
      if ((edge.x - x) ** 2 + (edge.z - z) ** 2 > 27 ** 2) continue;
      eaves.setMatrixAt(count, edge.matrix);
      eaves.setColorAt(count++, edge.tint);
    }
    eaves.count = count;
    eaves.visible = count > 0;
    eaves.instanceMatrix.needsUpdate = true;
    if (eaves.instanceColor) eaves.instanceColor.needsUpdate = true;
    eaves.boundingSphere = null;
  };
}
