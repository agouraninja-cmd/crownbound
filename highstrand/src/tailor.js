// Realistic character. Distances are in rig space, before height and age scaling.
import { a as BufferAttribute, C as Color } from "./three-CJIW60EQ.js";

export const gait = {
  rate: (speed) => Math.min(4.45, 1.81 + 0.335 * speed),
  runFrom: 1.85,
  runAt: 2.8,
  duty: [0.60, 0.303],
  sprintDuty: 0.066,
  minDuty: 0.16,
  lead: [0.365, 0.294],
  sink: [0.009, 0.024],
  sprintSink: 0.014,
  bob: [0.022, -0.022],
  lift: [0.051, 0.17],
  sprintLift: 0.085,
  toeOff: [0.48, 0.69],
  heelStrike: [0.24, 0.07],
  width: [0.091, 0.061],
  lean: 0.075,
  sprintLean: 0.072,
  chest: 0.042,
  hipYaw: [0.075, 0.115],
  chestYaw: 1.72,
  arm: [0.265, 0.525],
  sprintArm: 0.12,
  bend: [0.18, 1.08],
  sprintBend: 0.21,
  landingPace: 0.62,
};
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(x, a, b) {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
}

export function travelPose(p, state, move, jog, sprint, phase, swing, bend, breath, time) {
  const free = (state.peaceful || state.unarmed) && !state.implement;
  const crouch = state.crouch01 || 0,
    quiet = 1 - move;
  const mid = 0.066 + 0.22 * jog + 0.044 * sprint - 0.16 * crouch;
  const wave = swing * phase + breath * 0.013 * quiet;
  const elbow = 0.17 * move * phase;
  // A bent elbow brings the cuff closer to the ribs and keeps the hand
  // alongside the tunic for more of the swing.
  const tucked = Math.max(jog, crouch);
  const width = 0.23 + 0.17 * tucked;
  const clear = (upper, fore) =>
    0.128 + 0.052 * tucked + 0.078 * Math.exp(-(((upper + 0.56 * fore + 0.02) / width) ** 2));
  p.swing0 = mid + wave;
  p.elbow0 = -Math.max(0.1, bend - elbow);
  p.spread0 = -clear(p.swing0, p.elbow0);
  if (free) {
    p.swing1 = mid - wave + 0.018 * quiet;
    p.elbow1 = -Math.max(0.1, bend + elbow + 0.025 * quiet);
    p.spread1 = clear(p.swing1, p.elbow1);
    p.grip = 0;
  } else if (!state.implement) {
    // Keep a stable weapon angle while the elbow follows the shoulder.
    const original = p.swing1 + p.elbow1 + p.grip;
    p.swing1 = 0.075 + 0.165 * jog - 0.51 * wave - 0.16 * crouch;
    p.elbow1 = -0.36 - 0.48 * jog - 0.115 * move * phase - 0.4 * crouch;
    p.spread1 = 0.205 + 0.014 * jog;
    p.grip = Math.min(0.6, Math.max(-0.35, original - p.swing1 - p.elbow1));
  }
  p.headYaw *= 1 - 0.44 * quiet;
  p.headPitch += 0.009 * quiet * Math.sin(time * 0.63 + 0.55);
  p.chestPitch += 0.017 * quiet;
  p.hipRoll *= 1 - 0.32 * quiet;
  p.chestRoll *= 1 - 0.32 * quiet;
}

// Vertex ranges describe the garment panels in the four shipped hero buffers.
// Each variant keeps its own baked shading, belt, headdress and footwear.
const outfits = {
  hood: {
    count: 9358,
    pants: 2836,
    skirt: 4293,
    end: 6136,
    mantle: 7982,
    hood: 8952,
    wool: 0x8c5c48,
    hose: 0x444858,
    cape: 0x295578,
    seam: 0x193550,
    trim: 0xdcb67e,
  },
  shepherd: {
    count: 9150,
    pants: 2836,
    skirt: 4293,
    end: 6136,
    mantle: 7881,
    hood: 8851,
    wool: 0x496452,
    hose: 0x423735,
    cape: 0xd2bc91,
    seam: 0x354c40,
    trim: 0xe7c997,
  },
  ploughman: {
    count: 9407,
    pants: 3819,
    skirt: 5430,
    end: 6885,
    wool: 0x426981,
    hose: 0x534237,
    seam: 0x253747,
    trim: 0xdcb581,
  },
  harvester: {
    count: 15141,
    pants: 2580,
    skirt: 4191,
    end: 5646,
    wool: 0x944537,
    hose: 0x716350,
    seam: 0x4c302b,
    trim: 0xefbe7c,
  },
};
function own(geo, names) {
  for (const name of names) geo.setAttribute(name, geo.attributes[name].clone());
}
const palette = new Map();
function dye(attr, i, hex, shade) {
  if (!palette.has(hex)) palette.set(hex, new Color(hex));
  const c = palette.get(hex);
  attr.setXYZ(i, c.r * shade, c.g * shade, c.b * shade);
}
function tintSkin(geo) {
  const { position: p, color: c } = geo.attributes;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      z = p.getZ(i);
    if (y < 1.365 || y > 1.449) continue;
    const jaw = (1 - smooth(y, 1.414, 1.449)) * smooth(y, 1.365, 1.393) * smooth(z, 0.052, 0.09);
    c.setXYZ(i, c.getX(i) * (1 - 0.2 * jaw), c.getY(i) * (1 - 0.15 * jaw), c.getZ(i) * (1 - 0.09 * jaw));
  }
}
// Turn the relaxed palms slightly inward. Preserve the original closed grip,
// including its position relative to the shaft of the held tool.
function relaxHands(geo) {
  const { position: p, normal: n } = geo.attributes;
  const { position: offset, normal: tilt } = geo.morphAttributes;
  if (!tilt || !offset[2]) return;
  for (let i = 0; i < p.count; i++) {
    const sign = Math.sign(p.getX(i)),
      right = sign > 0;
    if (p.getY(i) > 0.82 || Math.abs(p.getX(i)) < 0.067) continue;
    const x = p.getX(i) + (right ? offset[1].getX(i) : 0) - sign * 0.166;
    const z = p.getZ(i) + (right ? offset[1].getZ(i) : 0) - 0.021;
    const u = n.getX(i) + (right ? tilt[1].getX(i) : 0);
    const v = n.getZ(i) + (right ? tilt[1].getZ(i) : 0);
    const angle = sign * 0.56 * (1 - smooth(p.getY(i), 0.748, 0.815));
    const c = Math.cos(angle) - 1,
      s = Math.sin(angle);
    const dx = c * x + s * z,
      dz = c * z - s * x,
      du = c * u + s * v,
      dv = c * v - s * u;
    function add(target, a, b) {
      target.setX(i, target.getX(i) + a);
      target.setZ(i, target.getZ(i) + b);
    }
    if (right) {
      add(offset[1], dx, dz);
      add(tilt[1], du, dv);
    } else {
      add(p, dx, dz);
      add(n, du, dv);
      add(offset[2], -dx, -dz);
      add(tilt[2], -du, -dv);
    }
  }
}
function finishLeather(geo, outfit) {
  own(geo, ["color", "position"]);
  const { position: p, color: c } = geo.attributes;
  const buckle = outfit.mantle ? 832 : 388;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      red = c.getX(i);
    if (y > 0.75) {
      // Provide clearance at the waist when the chest pitches forward.
      p.setX(i, p.getX(i) * 1.028);
      p.setZ(i, (p.getZ(i) - 0.03) * 1.058 + 0.03);
      if (i >= buckle && i < buckle + 32) dye(c, i, 0xbd904d, 0.42 + red * 5.5);
      else {
        const edge = y > 0.946 && (y < 0.951 || y > 0.979);
        dye(c, i, edge ? 0x3a231d : 0x663b28, Math.min(1.55, red * 10.8));
      }
    } else if (y < 0.016) dye(c, i, 0x271e1a, 0.55 + red * 8);
    else {
      const worn = smooth(y, 0.04, 0.102) * (1 - smooth(y, 0.135, 0.18));
      const shade = (0.78 + 0.29 * worn + 0.14 * smooth(y, 0.19, 0.216)) * Math.min(1.32, red * 6.7);
      const welt = y > 0.18 && (y < 0.188 || y > 0.216);
      dye(c, i, welt ? 0x3e241b : y > 0.178 ? 0x724434 : 0x58342a, shade);
    }
  }
}
function cutCloth(geo, outfit, id) {
  own(geo, ["position", "color", "skinWeight", "skinIndex"]);
  const { position: p, uv, color, skinIndex: j, skinWeight: w } = geo.attributes;
  const trim = new BufferAttribute(new Float32Array(p.count * 4), 4);
  const trail = new BufferAttribute(new Float32Array(p.count * 3), 3);
  const sway = new BufferAttribute(new Float32Array(p.count * 3), 3);
  const long = !!outfit.mantle,
    farm = id === "harvester";
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const ax = Math.abs(x),
      red = color.getX(i),
      u = uv.getX(i),
      v = uv.getY(i);
    let zone = 0,
      edge = 0.2,
      along = x,
      tone = outfit.wool,
      light = 1;
    if (i >= outfit.skirt && i < outfit.end) {
      // Free the knees and spread the hem across both thighs in the middle.
      const drop = clamp((0.94 - y) / (long ? 0.47 : 0.37));
      y += (long ? 0.143 : 0.061) * drop;
      x *= 1 - 0.15 * drop;
      z = 0.03 + (z - 0.03) * (1 - 0.06 * drop);
      const hem = drop * drop,
        rear = 1 - smooth(z, -0.085, 0.084);
      trail.setXYZ(i, x * 0.053 * hem, hem * (0.003 + 0.018 * rear), -0.036 * rear * hem);
      sway.setXYZ(i, 0.014 * hem, 0.022 * x * hem, -0.039 * x * hem);
      const front = smooth(z, -0.09, 0.1);
      const follow = (1 - smooth(y, 0.62 + 0.14 * front, 0.95)) * (0.78 + 0.17 * front);
      const side = smooth(x, -0.135, 0.135);
      j.setXYZW(i, 0, 3, 6, 0);
      w.setXYZW(i, 1 - follow, follow * (1 - side), follow * side, 0);
      zone = 1;
      edge = (v - (long ? 1.9468 : 2.3468)) * (long ? 0.177 : 0.207);
      along = u * 0.42;
      light = red / (farm ? 0.264 : id === "ploughman" ? 0.109 : id === "shepherd" ? 0.143 : 0.272);
      light *= 0.79 + 0.26 * (1 - smooth(y, 0.88, 0.954));
    } else if (i >= outfit.pants && i < outfit.skirt) {
      const inset = 0.16 * smooth(y, 0.68, 0.9);
      x *= 1 - inset;
      z = 0.02 + (z - 0.02) * (1 - inset);
      tone = outfit.hose;
      light = red / (farm ? 0.49 : id === "ploughman" ? 0.159 : id === "shepherd" ? 0.131 : 0.09);
      light *= 1 - 0.35 * smooth(y, 0.5, 0.675);
    } else if (long && i >= outfit.end) {
      tone = outfit.cape;
      light = red / (id === "hood" ? 0.055 : 0.54);
      if (i < outfit.mantle) {
        zone = 2;
        const shoulder = smooth(ax, 0.155, 0.186);
        const base = id === "hood" ? 1.094 : 1.139;
        edge = y - base - (1.15 - base) * shoulder + 0.012 * (1 - shoulder) * smooth(-z, 0.036, 0.11);
        along = x + 0.38 * z * clamp((ax - 0.07) / 0.07) * Math.sign(x);
        // Slight point at center front and a neater, closer fitting shoulder.
        y -= 0.024 * (1 - smooth(ax, 0, 0.16)) * smooth(z, 0.062, 0.125) * (1 - smooth(y, 1.12, 1.25));
        z += 0.005 * smooth(z, 0.115, 0.174) * (1 - smooth(y, 1.15, 1.34));
      } else if (i < outfit.hood) {
        zone = 3;
        edge = (v - 5.2856) * 0.26;
        along = u * 0.26;
      } else {
        zone = 4;
        light *= 0.87;
        const fold = 1 - smooth(y, 1.14, 1.336);
        trail.setXYZ(i, 0, 0.005 * fold, -0.013 * fold);
        sway.setXYZ(i, 0.011 * fold, 0, 0);
      }
    } else if (i < outfit.pants || (farm && i >= 5646 && i < 7004)) {
      const arm = x < 0 ? 9 : 11;
      let strength = 0;
      for (let k = 0; k < 4; k++) {
        const bone = j.array[i * 4 + k];
        if (bone === arm || bone === arm + 1) strength += w.array[i * 4 + k];
      }
      if (y > 0.98 && y < 1.12 && strength > 0.98) {
        const upper = smooth(y, 0.9893, 1.0893);
        j.setXYZW(i, arm, arm + 1, 0, 0);
        w.setXYZW(i, upper, 1 - upper, 0, 0);
      }
      if (!farm && y < 1.04 && ax > 0.118 && strength > 0.65) {
        zone = 5;
        edge = y - 0.838;
        along = z;
      }
      // Preserve the matching linen opening on the Ploughman.
      if (id === "ploughman" && i >= 2912) {
        tone = 0xe3d3ae;
        light = red / 0.695;
      } else light = red / (farm ? 0.25 : id === "ploughman" ? 0.107 : id === "shepherd" ? 0.133 : 0.248);
      if (long) {
        light *= 1 - 0.28 * smooth(y, 1.027, 1.116);
        const covered = smooth(y, 1.02, 1.093) * (1 - smooth(y, 1.28, 1.35));
        // Set the hidden lining in from the mantle, especially at the armholes.
        z -= 0.021 * covered * smooth(z, 0.065, 0.128);
        const sleeve = smooth(y, 1.085, 1.14) * strength;
        x -= (x - Math.sign(x) * 0.169) * sleeve * 0.29;
        z -= (z - 0.016) * sleeve * 0.23;
      }
      if (y > 0.98 && y < 1.16 && z < -0.078)
        z += 0.027 * smooth(-z, 0.078, 0.12) * smooth(y, 0.98, 1.02) * (1 - smooth(y, 1.06, 1.16));
    } else if (farm) {
      if (i < 8136) {
        tone = 0xc9985d;
        light = red / 0.29;
        x *= 1.02;
        z = (z - 0.03) * 1.055 + 0.03;
      } else if (i < 10097) {
        tone = 0xb2a383;
        light = red / 0.72;
      } else {
        tone = 0x513d32;
        light = red / 0.135;
      }
    } else {
      const band = i >= 7952 && i < 8340;
      tone = band ? 0x533423 : 0xc59f63;
      light = red / (band ? 0.115 : 0.53);
    }
    p.setXYZ(i, x, y, z);
    light = Math.min(1.32, Math.max(0.14, light));
    dye(color, i, tone, light);
    trim.setXYZW(i, zone, edge, along, light);
  }
  geo.setAttribute("braid", trim);
  geo.morphTargetsRelative = true;
  geo.morphAttributes.position = [trail, sway];
}

// Follow the animated skeleton with delayed motion at the free fabric edges.
// Blend back to the rest shape when seated, at rest, or in water.
export function drape(rig, cloth, dt, state) {
  const weights = cloth.morphTargetInfluences;
  if (!weights || weights.length !== 2) return;
  const speed = state.mode === "normal" && state.vel ? Math.min(1, state.vel.length() / 6.2) : 0;
  const swing = rig.legs[0].thigh.rotation.x - rig.legs[1].thigh.rotation.x;
  const turn = Math.max(-1, Math.min(1, (state.turnRate || 0) * 0.14));
  weights[0] += (speed * (0.79 + 0.21 * Math.min(1, Math.abs(swing))) - weights[0]) * (1 - Math.exp(-9 * dt));
  weights[1] += (speed * Math.tanh(0.92 * swing - turn) - weights[1]) * (1 - Math.exp(-13 * dt));
}
export function tailor(geo, material, name, id) {
  const outfit = outfits[id];
  // The Field Hand comes fully dyed and fitted from Blender.
  if (id === "peasant") {
    if (name === "body") relaxHands(geo);
    if (name === "clothes") {
      const { position, skinIndex } = geo.attributes;
      const trail = new BufferAttribute(new Float32Array(position.count * 3), 3);
      const sway = new BufferAttribute(new Float32Array(position.count * 3), 3);
      for (let i = 0; i < position.count; i++) {
        // Only the loose panels are weighted to both the hips and thighs.
        if (skinIndex.getX(i) !== 0 || ![3, 6].includes(skinIndex.getY(i))) continue;
        const hem = 1 - smooth(position.getY(i), .62, .94);
        trail.setXYZ(i, position.getX(i) * .04 * hem, .01 * hem, -.035 * hem);
        sway.setXYZ(i, .019 * hem, 0, -.05 * position.getX(i) * hem);
      }
      geo.morphTargetsRelative = true;
      geo.morphAttributes.position = [trail, sway];
    }
    return;
  }
  if (!outfit) return;
  if (name === "body") {
    tintSkin(geo);
    relaxHands(geo);
  }
  if (name === "leather") finishLeather(geo, outfit);
  if (name === "clothes" && geo.attributes.position.count === outfit.count) {
    cutCloth(geo, outfit, id);
    embroider(material, outfit);
  }
}

// Bind trim to rest-space coordinates so the stitching deforms with each panel.
// fwidth fades details that would shimmer at gameplay distance.
function embroider(material, outfit) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.bindingColor = { value: new Color(outfit.seam) };
    shader.uniforms.threadColor = { value: new Color(outfit.trim) };
    shader.vertexShader =
      "attribute vec4 braid; varying vec4 vBraid; varying vec3 vCut;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvBraid = braid; vCut = position;",
      );
    shader.fragmentShader =
      `
      uniform vec3 bindingColor, threadColor;
      varying vec4 vBraid;
      varying vec3 vCut;
      float stitch(float d,float size,float aa) {
        return 1.0-smoothstep(size-aa,size+aa,abs(d));
      }
      float disc(float d,float size,float aa) {
        return 1.0-smoothstep(size-aa,size+aa,d);
      }
    ` +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec3 cut = vCut;
      float part = vBraid.x;
      float distanceToEdge = vBraid.y;
      float along = vBraid.z;
      float shading = vBraid.w;
      float pixel = max(.0004, .65*max(length(dFdx(cut)),length(dFdy(cut))));
      float fine = 1.-smoothstep(.002,.008,pixel);
      vec3 gold = threadColor*shading;
      vec3 binding = bindingColor*shading;
      // Woven edge, with two rows of thread and an interlocking diamond repeat.
      if(part>.5 && (part<2.5 || part>4.5)){
        float scale = part<1.5 ? 1. : (part>4.5 ? 1.15 : .72);
        float d = distanceToEdge/scale;
        float band = 1.-smoothstep(.028-pixel,.028+pixel,d);
        float piping = stitch(d-.026,.00155,pixel)+stitch(d-.005,.00145,pixel);
        float repeatX = abs(fract(along/.045)-.5)*.045;
        float chevron=stitch(abs(d-.0155)+.42*repeatX-.008,.00125,pixel);
        float thread = max(piping*.82,chevron*fine*.85);
        vec3 yarn = mix(binding,gold,clamp(thread,0.,1.));
        diffuseColor.rgb=mix(diffuseColor.rgb,yarn,.94*band);
      }
      if(abs(part-2.)<.01 && cut.z>.055) {
        // Overlapping front edge and a cast brass clasp just below the collar.
        float x=abs(cut.x);
        float centre=stitch(x,.008,pixel);
        diffuseColor.rgb=mix(diffuseColor.rgb,binding,.86*centre);
        diffuseColor.rgb=mix(diffuseColor.rgb,gold,.62*stitch(x-.005,.0009,pixel)*fine);
        vec2 pt=vec2(cut.x,(cut.y-1.266)*1.12);
        float r=length(pt);
        vec3 brass=mix(gold*.43,gold*1.22,smoothstep(-.018,.021,pt.y-pt.x*.4));
        vec3 metal=mix(brass,binding*.38,disc(r,.019,pixel));
        metal=mix(metal,brass*1.22,stitch(r-.014,.0014,pixel));
        metal=mix(metal,brass,disc(abs(pt.x)+abs(pt.y)*.78,.008,pixel));
        diffuseColor.rgb=mix(diffuseColor.rgb,binding*.28,disc(length(pt+vec2(0.,.003)),.025,pixel));
        diffuseColor.rgb=mix(diffuseColor.rgb,metal,disc(r,.023,pixel));
      }
      if(abs(part-4.)<.01) {
        // Matching stitched wheat sprig on the back of the folded hood.
        float top=cut.y-1.238;
        float x=abs(cut.x);
        float seed=abs(fract((top-.95*x)/.016)-.5)*.016;
        float tips = disc(length(vec2((x-.013)*.38,seed)),.0046,pixel);
        float stem = stitch(x,.00175,pixel);
        float wheat = max(stem,tips)*disc(abs(top-.8*x),.036,pixel);
        float frame = stitch(x+abs(top-.01)*.62-.038,.00165,pixel);
        diffuseColor.rgb=mix(diffuseColor.rgb,gold,.74*max(wheat,frame)*(.54+.46*fine));
      }
    `,
      );
  };
  material.customProgramCacheKey = () => "highstrand-woven-v1";
}
