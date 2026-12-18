import {
  as as Object3D,
  B as Geometry,
  F as FloatAttribute,
  aq as Instances,
  C as Color,
  a4 as Standard,
  V as Vector3,
} from "./three-CJIW60EQ.js";

// Keep each course attached to its parent until all halls are in world space.
// The invisible markers survive the static mesh merger but never draw.
const marks = new WeakMap();
export function markCourse(group, axis, at, left, right, base, top, width, colour, type = "wall") {
  if (right - left < 0.075 || top - base < 0.072 || width < 0.084) return;
  let marker = marks.get(group);
  if (!marker) {
    marker = new Object3D();
    marker.stones = [];
    marks.set(group, marker);
    group.add(marker);
  }
  marker.stones.push({ axis, at, left, right, base, top, width, colour, type });
}

// A clipped corner, a narrow bevel and a recessed lower edge. Each stone uses
// this same small geometry. A per-instance matrix gives it independent size.
function cutBlock() {
  const xyz = [],
    rgb = [];
  function corner(r, y, bevel) {
    const a = 0.5 - r,
      b = a - bevel;
    return [
      [-b, y, -a],
      [b, y, -a],
      [a, y, -b],
      [a, y, b],
      [b, y, a],
      [-b, y, a],
      [-a, y, b],
      [-a, y, -b],
    ];
  }
  const rings = [
    corner(0.027, -0.5, 0.031),
    corner(0, -0.457, 0.028),
    corner(0, 0.452, 0.027),
    corner(0.026, 0.5, 0.029),
  ];
  const v = (p, c) => {
    xyz.push(...p);
    rgb.push(c, c, c);
  };
  const shades = [0.56, 0.81, 1, 1.04];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    for (let h = 0; h < 3; h++) {
      const lo = rings[h],
        hi = rings[h + 1],
        a = shades[h],
        b = shades[h + 1];
      v(lo[i], a);
      v(hi[i], b);
      v(hi[j], b);
      v(hi[j], b);
      v(lo[j], a);
      v(lo[i], a);
    }
    if (i > 0 && i < 7) {
      v(rings[0][0], 0.64);
      v(rings[0][i], 0.64);
      v(rings[0][j], 0.64);
      v(rings[3][0], 1.0);
      v(rings[3][j], 1.0);
      v(rings[3][i], 1.0);
    }
  }
  const g = new Geometry();
  g.setAttribute("position", new FloatAttribute(xyz, 3));
  g.setAttribute("color", new FloatAttribute(rgb, 3));
  g.computeVertexNormals();
  return g;
}

function quarried(maps, visitor) {
  const mat = new Standard({ vertexColors: true, roughness: 0.87 });
  mat.customProgramCacheKey = () => "highstrand-cut-rock";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.u_quarry = maps.u_quarry;
    shader.uniforms.u_quarryNormal = maps.u_quarryNormal;
    shader.uniforms.u_blocks = maps.u_blocks;
    shader.uniforms.u_visitor = { value: visitor };
    const vary = "varying vec3 vFace, vCut, vMineral;\n";
    shader.vertexShader =
      vary +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        `
      vec3 center=instanceMatrix[3].xyz;
      vFace=normalize(mat3(instanceMatrix)*objectNormal);
      vCut=(instanceMatrix*vec4(transformed,1.)).xyz;
      vMineral=vCut + 3.0*fract(center.zxy*.714 + center.yzx*.37);
      #include <project_vertex>
    `,
      );
    shader.fragmentShader =
      vary +
      `
      uniform sampler2D u_quarry, u_quarryNormal, u_blocks;
      uniform vec3 u_visitor;
    ` +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      vec3 sizeAxis=abs(vFace);
      bool xSide=sizeAxis.x>sizeAxis.z;
      bool cap=sizeAxis.y>max(sizeAxis.x,sizeAxis.z);
      vec2 cutUV=(cap?vMineral.xz:xSide?vMineral.zy:vMineral.xy)*.81;
      vec2 plainUV=(cap?vCut.xz:xSide?vCut.zy:vCut.xy)*.15;
      vec3 uncut=diffuseColor.rgb;
      vec3 raw=texture2D(u_quarry,cutUV).rgb;
      vec3 dry=texture2D(u_quarry,plainUV).rgb;
      if(raw.r>0.) {
        vec3 variation=raw/vec3(.605,.529,.433);
        float streak=clamp(.51+.89*dry.g,.77,1.17);
        diffuseColor.rgb *= clamp(mix(variation,variation*variation,.43),.43,1.7)*streak;
      }
      vec3 grain=texture2D(u_quarryNormal,cutUV).xyz*2.-1.;
      if(grain.z<0.) grain=vec3(0.,0.,1.);
      diffuseColor.rgb*=clamp(1.+.31*grain.y-.15*grain.x,.78,1.18);
      float fade=smoothstep(15.,20.,distance(u_visitor,vCut));
      if(!cap&&fade>.001) {
        vec3 backing=texture2D(u_blocks,plainUV*1.67).rgb/vec3(.53,.47,.367);
        diffuseColor.rgb=mix(diffuseColor.rgb,uncut*clamp(backing,.51,1.42),fade*.81);
      }
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      vec3 slope=cap?vec3(grain.x,0.,grain.y):xSide?vec3(0.,grain.yx):vec3(grain.xy,0.);
      vec3 dv=mat3(viewMatrix)*slope;
      normal=normalize(normal+(dv-dot(dv,normal)*normal)*.97);
    `,
        );
  };
  return mat;
}

export function buildCourses(scene, maps) {
  scene.updateMatrixWorld(true);
  const cells = new Map(),
    xyz = new Vector3(),
    rgb = new Color(),
    targets = [];
  let seed = 361;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function add(stone, matrix) {
    const { axis, at, left, right, base, top, width, colour, type } = stone;
    const span = right - left,
      wall = type === "wall",
      long = type === "coping",
      rail = type === "rail";
    const rows = rail ? 2 : wall ? Math.max(1, Math.round((top - base) / 0.395)) : 1;
    const height = (top - base) / rows;
    const zAlong = axis === "z";
    const aligned = Math.abs(matrix.elements[0]) > 0.7;
    const flip = zAlong === aligned;
    const gap = wall ? 0.013 : 0.009;
    const unit = long ? 1.32 : wall ? 0.88 : rail ? 0.8 : span;
    for (let row = 0; row < rows; row++) {
      const y = base + height * (row + 0.5);
      let a = left;
      for (let col = 0; a < right - 0.03; col++) {
        let dx = unit * (0.78 + 0.41 * rand()) * (col === 0 && row % 2 ? 0.57 : 1);
        if (dx + 0.24 >= right - a || (!wall && !long && !rail)) dx = right - a;
        const mid = a + dx / 2;
        xyz.set(zAlong ? at : mid, y, zAlong ? mid : at).applyMatrix4(matrix);
        const depth = width + (0.036 + rand() * 0.031) * (wall ? 1 : 0.72);
        const len = dx - gap;
        const h = height - gap + (wall || rail ? 0 : 0.021);
        rgb.setHex(colour);
        const warmth = rand() - 0.5;
        rgb.multiplyScalar(0.79 + rand() * 0.33);
        rgb.r *= 1 + warmth * 0.09;
        rgb.b *= 1 - warmth * 0.18;
        const key = Math.floor(xyz.x / 8) * 1000 + Math.floor(xyz.z / 8);
        if (!cells.has(key)) cells.set(key, []);
        cells
          .get(key)
          .push(xyz.x, xyz.y, xyz.z, flip ? depth : len, h, flip ? len : depth, rgb.r, rgb.g, rgb.b);
        a += dx;
      }
    }
  }
  scene.traverse((obj) => {
    if (obj.stones) targets.push(obj);
  });
  for (const obj of targets) {
    for (const s of obj.stones) add(s, obj.matrixWorld);
    obj.removeFromParent();
  }
  if (!cells.size) return () => {};
  const capacity = 12500;
  const visitor = new Vector3();
  const batch = new Instances(cutBlock(), quarried(maps, visitor), capacity);
  batch.name = "Dressed stone courses";
  batch.frustumCulled = false;
  batch.receiveShadow = true;
  batch.castShadow = false; // The continuous wall inside the course casts its shadow.
  batch.setColorAt(0, rgb);
  batch.count = 0;
  scene.add(batch);
  const last = new Vector3(0, -600, 0);
  const matrix = batch.instanceMatrix.array,
    colours = batch.instanceColor.array;
  return (p) => {
    visitor.copy(p);
    if (last.distanceToSquared(p) < 1.44) return;
    last.copy(p);
    const cx = Math.floor(p.x / 8),
      cz = Math.floor(p.z / 8);
    let used = 0;
    for (let step = 0; step <= 4; step++)
      for (let x = -step; x <= step; x++)
        for (let z = -step; z <= step; z++) {
          if (Math.max(Math.abs(x), Math.abs(z)) !== step) continue;
          const bucket = cells.get((cx + x) * 1000 + cz + z);
          if (!bucket) continue;
          for (let i = 0; i < bucket.length && used < capacity; i += 9) {
            const ax = bucket[i],
              ay = bucket[i + 1],
              az = bucket[i + 2];
            if ((ax - p.x) ** 2 + (az - p.z) ** 2 + (ay - p.y) ** 2 > 22 ** 2) continue;
            const j = 16 * used;
            matrix[j] = bucket[i + 3];
            matrix[j + 5] = bucket[i + 4];
            matrix[j + 10] = bucket[i + 5];
            matrix[j + 12] = ax;
            matrix[j + 13] = ay;
            matrix[j + 14] = az;
            colours[3 * used] = bucket[i + 6];
            colours[3 * used + 1] = bucket[i + 7];
            colours[3 * used + 2] = bucket[i + 8];
            used++;
          }
        }
    batch.count = used;
    batch.instanceMatrix.needsUpdate = batch.instanceColor.needsUpdate = true;
  };
}
