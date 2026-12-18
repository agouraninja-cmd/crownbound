import { B as Geometry, F as Attribute, a2 as TextureLoader, a5 as RepeatWrapping } from "./three-CJIW60EQ.js";

const tau = Math.PI * 2;
const clamp = (x) => Math.max(0, Math.min(1, x));

// Leaf, twig and bark meshes share the existing wind batch. Keep bark UVs
// over the white top edge of the atlas for the renderer's shadow pass.
let textures;
export function lightVegetation(material) {
  if (!textures) {
    const load = (name) => {
      const map = new TextureLoader().load("./highstrand/" + name + ".jpg");
      map.wrapS = map.wrapT = RepeatWrapping;
      map.anisotropy = 8;
      return { value: map };
    };
    textures = { trunkColor: load("palm_bark"), trunkNormal: load("palm_bark_nor_gl") };
  }
  const wind = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-botany";
  material.onBeforeCompile = (shader) => {
    wind(shader);
    Object.assign(shader.uniforms, textures);
    shader.fragmentShader =
      "uniform sampler2D trunkColor, trunkNormal;\n" +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
        bool woody = vMapUv.y > 1.05;
        bool blade = !woody && (vMapUv.x > .33333 || vMapUv.y < .66667);
        vec2 barkUV = vec2((vMapUv.x-.03)/.26, vMapUv.y);
        vec2 fibreSlope = vec2(0.);
        if (woody) {
          if (barkUV.y > 12.) barkUV=barkUV.yx;
          vec3 grain = texture2D(trunkColor,barkUV).rgb;
          vec3 ridge = texture2D(trunkNormal,barkUV).rgb * 2. - 1.;
          fibreSlope = ridge.xy;
          // Reflect warm bounced light into the scars independently of the sun.
          vec3 pigment = clamp(vec3(.51,.447,.37)+2.18*(grain-vec3(.37,.32,.278)),.11,.88);
          diffuseColor.rgb *= pigment*pigment*(.97+.26*ridge.y-.12*ridge.x);
        } else {
          #include <map_fragment>
        }`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
        #include <normal_fragment_maps>
        if (woody) {
          vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition);
          vec2 s=dFdx(barkUV),t=dFdy(barkUV);
          vec3 tangent=a*t.y-b*s.y, bitangent=b*s.x-a*t.x;
          float flipSign=sign(s.x*t.y-s.y*t.x);
          tangent *= inversesqrt(max(1.e-19,dot(tangent,tangent)));
          bitangent *= inversesqrt(max(1.e-19,dot(bitangent,bitangent)));
          normal=normalize(normal + flipSign*1.36*(fibreSlope.x*tangent+fibreSlope.y*bitangent));
        }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
        if (woody) {
          outgoingLight+=reflectedLight.indirectDiffuse*(.49+.23*fibreSlope.y);
        } else if (blade) {
          // Thinner foliage transmits light through the back of the blade.
          float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
          outgoingLight+=reflectedLight.indirectDiffuse*(vec3(.67,.49,.54)+.34*rim);
          #if NUM_DIR_LIGHTS > 0
            float transmit=max(.0,-dot(normal,directionalLights[0].direction));
            outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.094,.067,.028)*transmit;
          #endif
          outgoingLight+=reflectedLight.directDiffuse*vec3(.15,.20,.31)*rim;
        }
        #include <opaque_fragment>`,
        );
  };
}

// Emit one geometry per plant or strand. Per-vertex shading leaves the
// blade tips translucent and keeps the leaf axils, branch crotches and roots dark.
function surface() {
  const pos = [],
    uv = [],
    rgb = [];
  const vert = (p) => {
    pos.push(p[0], p[1], p[2]);
    uv.push(p[3], p[4]);
    rgb.push(p[5], p[6], p[7]);
  };
  const tri = (a, b, c) => {
    vert(a);
    vert(b);
    vert(c);
  };
  const quad = (a, b, c, d) => {
    tri(a, b, c);
    tri(c, d, a);
  };
  const finish = () => {
    const geo = new Geometry();
    geo.setAttribute("position", new Attribute(pos, 3));
    geo.setAttribute("color", new Attribute(rgb, 3));
    geo.setAttribute("uv", new Attribute(uv, 2));
    return geo;
  };
  return { tri, quad, finish };
}

export function palmTrunk(height, bend, seed) {
  const mesh = surface(),
    phase = seed * 0.71;
  const sides = 12,
    bands = Math.min(22, Math.max(12, Math.round(height / 0.31)));
  const rings = [
    [-0.14, 0.043, 0.45],
    [0, 0.047, 0.49],
    [0.08, 0.045, 0.77],
  ];
  for (let j = 1; j < bands; j++) {
    const h = ((j + 0.16 * Math.sin(1.91 * j + phase)) * height) / bands;
    // Swollen lips and the dark recess just above a shed leaf sheath.
    const swelling = 0.008 + 0.005 * Math.sin(j * 2.01 + phase);
    rings.push([h - 0.036, swelling, 1.08], [h, -0.002, 0.72]);
  }
  rings.push([height - 0.14, 0.052, 0.83], [height, 0.029, 0.64], [height + 0.06, -0.09, 0.43]);
  let prev,
    tx = 0,
    ty = 0,
    cx = 0,
    cy = 0;
  const shift = 0.43 + 0.34 * Math.sin(seed * 2.13);
  for (const [h, bulge, shade] of rings) {
    const t = clamp(h / height);
    // Analytic centreline fitted to the existing six-section leaning palm.
    const tilt = bend * Math.pow(t, 1.5);
    cx += Math.sin((tx + tilt) * 0.5) * (h - ty);
    cy += Math.cos((tx + tilt) * 0.5) * (h - ty);
    const row = [];
    for (let k = 0; k <= sides; k++) {
      const angle = (k / sides) * tau;
      const flare = Math.exp(-Math.max(0, h) * 5);
      const radius =
        0.174 -
        0.047 * t +
        bulge +
        0.004 * Math.sin(phase + angle * 5 + h) +
        flare * (0.064 + 0.029 * Math.cos(angle * 4 + phase));
      const u = radius * Math.sin(angle);
      const v = 0.019 * Math.sin(2 * angle + 0.7 * h + phase) + 0.006 * Math.cos(angle * 3 + h);
      const intensity = shade * (1 + 0.057 * Math.sin(shift + angle * 3 + 0.8 * h));
      row.push([
        cx + u * Math.cos(tilt),
        cy - u * Math.sin(tilt) + v,
        radius * Math.cos(angle),
        0.03 + (0.26 * k) / sides,
        1.15 + shift + h / 1.53,
        intensity * 1.04,
        intensity * 1.03,
        intensity,
      ]);
      if (prev && k) mesh.quad(prev[k - 1], prev[k], row[k], row[k - 1]);
    }
    prev = row;
    tx = tilt;
    ty = h;
  }
  return { geometry: mesh.finish(), x: cx - 0.06 * Math.sin(bend), y: cy - 0.06 * Math.cos(bend) };
}

// Build curling palm pinnae on the outer thirds of each frond. The centre
// uses the existing perforated frond atlas to keep remote crowns inexpensive.
export function palmFrond(length, rise, drop, tone, seed, atlas) {
  const mesh = surface(),
    sections = 8;
  const twist = 0.21 * Math.sin(seed * 9.4);
  const mid = (u) => [length * u, length * u * (rise - drop * u), twist * u * u];
  const top = clamp((rise - 0.35) * 1.4);
  function point(u, side) {
    const [x, y, z] = mid(u),
      f = Math.sin(u * Math.PI);
    const width = 0.45 + 0.24 * f;
    const bend = side * Math.sin(seed + 3.9 * u) * 0.17;
    const strength = (0.66 + 0.56 * u + 0.11 * f) * (side === 0 ? 1.14 : side > 0 ? 1.02 : 0.86);
    return [
      x,
      y + width * (bend - Math.abs(side) * (0.41 + 0.35 * u)),
      z + width * side,
      ...atlas(1, u, 0.5 + 0.5 * side),
      tone.r * strength * (1.17 + 0.29 * (1 - top)),
      tone.g * strength * (0.92 + 0.18 * top),
      tone.b * strength,
    ];
  }
  for (let j = 0; j < sections; j++) {
    const u = j / sections,
      v = (j + 1) / sections;
    for (const side of [-1, 1]) mesh.quad(point(u, 0), point(v, 0), point(v, side), point(u, side));
  }
  // Narrow hanging leaflets break the smooth silhouette and catch side light.
  for (let j = 0; j < 14; j++) {
    const s = j % 2 ? 1 : -1,
      u = 0.12 + j * 0.055;
    const [x, y, z] = mid(u);
    const w = (0.25 + 0.33 * Math.sin(u * Math.PI)) * (1 + 0.16 * Math.cos(j * 7 + seed));
    const d = 0.075 + 0.23 * Math.sin(Math.PI * u);
    const red = j % 5 === 0 && top < 0.35 ? 1.89 : 1.22;
    const blade = (a, b, c, f) => [a, b, c, 0.03, 0.97, tone.r * f * red, tone.g * f * 0.93, tone.b * f];
    const left = blade(x - 0.016, y, z, 0.68),
      right = blade(x + 0.017, y, z, 0.68);
    const p = blade(x + d * 0.64 - 0.019, y - w * 0.25, z + s * w * 0.64, 0.97);
    const q = blade(x + d * 0.64 + 0.019, y - w * 0.25, z + s * w * 0.64, 1.1);
    const tip = blade(x + d, y - w * (0.54 + 0.37 * u + 0.18 * Math.sin(seed + j)), z + s * w, 1.34);
    mesh.quad(left, right, q, p);
    mesh.tri(p, q, tip);
  }
  return mesh.finish();
}
// Each leaf is 10 longitudinal sections, with two folds on either side
// of the rib. Offset the rows to follow the veins instead of making bands.
const bladeSteps = 10;
export function broadBlade(ear, length, width, rise, color, seed, atlas) {
  const surfaceMesh = surface(), phase = seed * .713;
  const age = .5 + .5 * Math.cos(phase);
  let prev;
  for (let i=0; i<=bladeSteps; i++) {
    const f=i/bladeSteps;
    const row=[];
    for (let k=-2;k<=2;k++) {
      const side=k*.5, edge=Math.abs(side);
      const u=f+.042*edge*Math.sin(f*Math.PI);
      const z = width*side*(.91+.07*Math.sin(phase+u*11)+.035*Math.cos(phase+u*28+side*6));
      const down=ear?.55:.95+.09*age;
      const curl=width*(.15*side*Math.sin(phase+u*5)-.26*edge*edge+.093*edge*Math.cos(phase+u*16+side*3));
      const y = length*u*(rise-down*u)+curl+(k===0?.013:0);
      const light=(.67+.38*u+.10*Math.sin(u*5+phase)+.05*side)*(k===0?1.34:1);
      row.push([u*length,y,z+.058*Math.sin(phase+u*6)*u,
        ...atlas(ear?4:3,u, .5+side*.5),
        color.r*light*(1+.49*age+.44*edge*u),
        color.g*light*(1-.24*age),color.b*light*(1.18-.28*age)]);
    }
    if(prev)for(let j=0;j<4;j++)surfaceMesh.quad(prev[j],row[j],row[j+1],prev[j+1]);
    prev=row;
  }
  return surfaceMesh.finish();
}

// The wind batcher regenerates face normals after merging. Average just
// the coincident vertices on each broad leaf before the spatial split.
export function smoothBlades(mesh) {
  const {geometry, material}=mesh;
  const {uv, normal}=geometry.attributes;
  if(!normal || geometry.index || mesh.name==="vines") return;
  const count=bladeSteps*24, idx=new Uint16Array(count);
  const sums=new Float32Array((bladeSteps+1)*5*3);
  for(let i=0;i+count<=uv.count;i+=3){
    const x=uv.getX(i),y=uv.getY(i);
    if(x>.667 || y<.334 || y>.666)continue;
    const offset=x<.333?0:1;
    sums.fill(0);
    for(let j=0;j<count;j++) {
      const u=Math.round((uv.getX(i+j)*3-offset-.01)/.98*bladeSteps);
      const v=Math.round(((1-uv.getY(i+j))*3-1.01)/.98*4);
      const key=idx[j]=3*(u*5+v);
      sums[key]+=normal.getX(i+j);
      sums[key+1]+=normal.getY(i+j);
      sums[key+2]+=normal.getZ(i+j);
    }
    for(let j=0;j<count;j++){
      const k=idx[j],x=sums[k],y=sums[k+1],z=sums[k+2];
      const mag=Math.hypot(x,y,z)||1;
      normal.setXYZ(i+j,x/mag,y/mag,z/mag);
    }
    material.flatShading=false;
    i+=count-3;
  }
}

// A tropical heart leaf. The atlas is used by both the larger
// elephant ears and the small folded leaves hanging from the parapets.
export function drawHeartLeaf(ctx, random) {
  ctx.save();
  ctx.translate(0, 300);
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(1, side);
    ctx.beginPath();
    ctx.moveTo(111, 0);
    ctx.bezierCurveTo(-124, 293, 151, 334, 285, 231);
    ctx.bezierCurveTo(411, 144, 477, 67, 593, 0);
    ctx.closePath();
    ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 80, 273);
    g.addColorStop(0, side < 0 ? "#a6b487" : "#879673");
    g.addColorStop(0.08, side < 0 ? "#c6cd99" : "#b3c190");
    g.addColorStop(0.48, side < 0 ? "#eff7d0" : "#dee9cb");
    g.addColorStop(0.92, "#bece91");
    g.addColorStop(1, "#e3dd9e");
    ctx.fillStyle = g;
    ctx.fillRect(0, -2, 600, 315);
    for (let j = 0; j < 900; j++) {
      ctx.fillStyle = random() < 0.56 ? "rgba(64,66,16,.048)" : "rgba(255,245,168,.07)";
      ctx.beginPath();
      ctx.ellipse(random() * 580, random() * 283, 1 + random() * 8, 1 + random() * 5, -0.67, 0, tau);
      ctx.fill();
    }
    for (let j = -2; j < 9; j++) {
      const start = j <= 0 ? 111 : 103 + j * 45;
      const dx = j === -2 ? -166 : j === -1 ? -42 : 117 + 35 * Math.sin(j);
      const dy = j < 0 ? 250 : Math.max(61, 282 - j * 22);
      const vx = dx * 0.57 - 22;
      for (let k = 0; k < 22; k++) {
        const u = 0.14 + 0.038 * k;
        const x = start + 2 * vx * u * (1 - u) + dx * u * u;
        const y = dy * (1.36 * u - 0.36 * u * u);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 16, y + 4, x + 38 + random() * 17, y + 17 + random() * 9);
        ctx.lineWidth = 0.95;
        ctx.strokeStyle = "rgba(255,254,203,.45)";
        ctx.stroke();
      }
      for (const [offset, color, width] of [
        [3, "#455a2d5c", 6],
        [0, "#ffffc7c9", 3.4],
      ]) {
        ctx.beginPath();
        ctx.moveTo(start + offset, 0);
        ctx.quadraticCurveTo(start + vx + offset, dy * 0.68, start + dx, dy);
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.moveTo(111, 0);
    ctx.lineTo(586, 0);
    ctx.lineWidth = 9;
    ctx.strokeStyle = "#fffdbb";
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// Build each vine as a continuous twisted runner with alternate leaf stalks.
// The blade folds away from its light central rib and rolls toward the tip.
export function vineGeometry(strand, random, atlas, tint, flowers) {
  const {
    len,
    x,
    y,
    z,
    out: [nx, nz],
    liana,
  } = strand;
  const mesh = surface(),
    n = Math.max(3, Math.round(len / (liana ? 0.22 : 0.16)));
  const phase = random() * tau;
  const stemScale = (strand.spread ?? 0.6) * 0.18;
  const at = (t) => {
    const side =
      stemScale * (0.62 * Math.sin(t * len * 3 + phase) + 0.31 * Math.sin(t * len * 5.4 + phase * 2));
    const depth = 0.093 + 0.049 * Math.sin(t * len * 2.15 + phase) + 0.065 * t;
    return [x + nx * depth - nz * side, y - t * len, z + nz * depth + nx * side];
  };
  function stalk(a, b, r, green) {
    const p = (v, scale) => [
      v[0] + r * scale * nz,
      v[1],
      v[2] - r * scale * nx,
      0.03,
      0.97,
      0.138,
      green,
      0.034,
    ];
    mesh.quad(p(a, 1), p(a, -1), p(b, -1), p(b, 1));
    const q = (v, scale) => [
      v[0] + r * scale * nx,
      v[1] + r * 0.4 * scale,
      v[2] + r * scale * nz,
      0.03,
      0.97,
      0.16,
      green * 1.26,
      0.043,
    ];
    mesh.quad(q(a, 1), q(a, -1), q(b, -1), q(b, 1));
  }
  let prev = at(0);
  for (let j = 0; j < n; j++) {
    const t = (j + 0.65) / n,
      node = at(t);
    stalk(prev, node, (0.0086 - 0.004 * t) * (liana ? 1.32 : 1), 0.145);
    prev = node;
    const sign = j % 2 ? 1 : -1;
    const reach = (0.035 + random() * 0.54 * (strand.spread ?? 0.45)) * (1 - 0.54 * t) * sign;
    const depth = 0.042 + random() * 0.077;
    const cx = node[0] - nz * reach + nx * depth,
      cy = node[1] - 0.027 - random() * 0.06,
      cz = node[2] + nx * reach + nz * depth;
    const flower = random() < 0.053 && t < 0.83;
    const size = (0.243 + random() * 0.17) * (1 - 0.37 * t) * (flower ? 0.69 : 1);
    const yaw = Math.atan2(nx, nz) + sign * (0.25 + random() * 0.79);
    const sx = Math.sin(yaw),
      sz = Math.cos(yaw);
    const pitch = 0.16 + 0.65 * random(),
      roll = sign * (0.21 + 0.68 * random());
    const r = Math.sin(roll),
      c = Math.cos(roll),
      a = Math.sin(pitch),
      b = Math.cos(pitch);
    const w = (0.36 + random() * 0.094) * size,
      curve = size * (0.12 + random() * 0.11);
    const color = flower ? flowers[Math.floor(random() * flowers.length)] : tint;
    const bright = 0.83 + 0.34 * random() + t * 0.14;
    const pt = (u, v) => {
      const side = v * 2 - 1,
        down = (u - (flower ? 0.5 : 0.19)) * size,
        across = side * w;
      const dr = down * c - across * r,
        ar = across * c + down * r;
      const fold = flower ? 0 : -Math.abs(side) * curve * 0.43 - down * down * 0.89;
      const d = dr * a + fold * b;
      const light = bright * (0.78 + u * 0.54 + 0.12 * side);
      return [
        cx + sx * d + sz * ar,
        cy - dr * b + fold * a,
        cz + sz * d - sx * ar,
        ...atlas(flower ? 8 : 4, u, v),
        color.r * light * (flower ? 1 : 1.23 - 0.13 * t),
        color.g * light,
        color.b * light,
      ];
    };
    stalk(node, [cx, cy, cz], 0.0038, 0.24);
    for (const v of [0, 1]) {
      mesh.quad(pt(0, 0.5), pt(0.46, 0.5), pt(0.46, v), pt(0, v));
      mesh.quad(pt(0.46, 0.5), pt(1, 0.5), pt(1, v), pt(0.46, v));
    }
  }
  return mesh.finish();
}
