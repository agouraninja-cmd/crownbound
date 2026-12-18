import {
  B as BufferGeometry,
  F as Attribute,
  a as ByteAttribute,
  M as Lambert,
  ar as Phong,
  d as Mesh,
  C as Color,
  p as DoubleSide,
} from "./three-CJIW60EQ.js";

// Hall-local axes for the grain shader. Timbers follow their own long axis even
// when the hall faces east or west. Codes 4–6 mark continuous paneling.
const X = 1,
  Y = 2,
  Z = 3;
const oak = 0xae7043,
  walnut = 0x79482e,
  heartwood = 0x8e5836,
  edge = 0xc89057;
const bronze = 0x735134,
  brass = 0xc59857,
  dark = 0x523323;
const timberMaterial = new Lambert({ vertexColors: true, flatShading: true });
const panesBySky = new WeakMap();

export function windowMaterial(daylight) {
  if (panesBySky.has(daylight)) return panesBySky.get(daylight);
  const mat = new Phong({
    color: 0x7d9b99,
    specular: 0xd8d9ca,
    shininess: 132,
    transparent: true,
    opacity: 0.22,
    side: DoubleSide,
    depthWrite: false,
  });
  mat.forceSinglePass = true;
  mat.userData.own = true;
  mat.customProgramCacheKey = () => "highstrand-hall-glass-v2";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.daylight = { value: daylight };
    const vary = "varying vec2 vGlass;\n";
    shader.vertexShader = vary + shader.vertexShader.replace(
      "#include <project_vertex>",
      `vGlass=vec2(abs(normal.x)>.7 ? position.z : position.x,position.y);
       #include <project_vertex>`,
    );
    shader.fragmentShader =
      vary +
      "uniform vec3 daylight;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      // Lead strips join hand-blown diamonds. Filter the strips at the
      // screen footprint so a far facade never turns into a moire pattern.
      vec2 q = vGlass*vec2(4.8,3.2);
      vec2 grid = vec2(q.x+q.y,q.x-q.y);
      vec2 width = max(vec2(.001), fwidth(grid));
      vec2 edge = .5-abs(fract(grid)-.5);
      vec2 strips = 1.-smoothstep(.029-width*.5,.029+width*.5,edge);
      strips *= min(vec2(1.),.065/width);
      float closeView = 1.-smoothstep(.22,.78,max(width.x,width.y));
      float came = max(strips.x,strips.y)*closeView;
      // Local imperfections bend the reflection, never the view through it.
      vec2 cell=floor(grid);
      float seed=fract(sin(dot(cell,vec2(5.14,23.7)))*689.33);
      vec3 eye = normalize(vViewPosition);
      vec3 ray = inverseTransformDirection(reflect(-eye,normal), viewMatrix);
      ray.y+=closeView*((seed-.5)*.092+.014*sin(19.*q.y+sin(q.x*7.)));
      float fresnel = pow(1. - clamp(dot(normal, eye), 0., 1.), 4.);
      float horizon = smoothstep(-.09,.27,ray.y);
      vec3 reflected = mix(vec3(.056,.089,.067), vec3(.64,.78,.81), horizon);
      reflected = mix(reflected, vec3(.16,.36,.64), smoothstep(.13,.73,ray.y));
      reflected *= 1.+closeView*(seed-.5)*vec3(.39,.18,-.12);
      float exterior = gl_FrontFacing ? 1. : .26;
      outgoingLight = mix(outgoingLight, daylight*reflected, exterior*(.58 + .35*fresnel));
      vec3 lead=daylight*mix(vec3(.019,.025,.031),vec3(.092,.088,.079),fresnel);
      outgoingLight = mix(outgoingLight,lead,came);
      diffuseColor.a = mix(mix(.13,.25+.52*fresnel,exterior),.98,came);
      #include <opaque_fragment>`,
      );
  };
  panesBySky.set(daylight, mat);
  return mat;
}

// One opaque batch per hall and one transparent batch for its glazing.
// Everything is built directly in local space before the hall's static bake.
export function hallJoinery(parent, seed, daylight) {
  const vertices = [],
    colors = [],
    craft = [],
    glass = [],
    tint = new Color();
  let offset = seed & 255,
    grain;
  function start(color, axis) {
    grain = axis;
    offset = (offset * 109 + 89) & 255;
    tint.setHex(color);
  }
  function vertex([x, y, z, shade = 1]) {
    vertices.push(x, y, z);
    colors.push(tint.r * shade, tint.g * shade, tint.b * shade);
    craft.push(grain, offset);
  }
  function tri(a, b, c) {
    vertex(a);
    vertex(b);
    vertex(c);
  }
  function quad(a, b, c, d) {
    tri(a, b, c);
    tri(a, c, d);
  }
  function ribbon(a, b) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      quad(a[i], a[j], b[j], b[i]);
    }
  }
  function solid(a, b) {
    ribbon(a, b);
    for (let j = 1; j < a.length - 1; j++) {
      tri(a[0], a[j + 1], a[j]);
      tri(b[0], b[j], b[j + 1]);
    }
  }
  // Extrude a chamfered cross-section. A shear cuts horizontal rail ends
  // plumb against a vertical post, with no gaps or protruding corners.
  function beam(x, y, z, w, h, d, color, axis, bevel = 0, shear = 0, baseShade = 0.86, buriedEnds = false) {
    // The shader follows the 1:2 pitch of the handrails. Code 11 marks bronze.
    start(color, shear > 0 ? 9 : shear < 0 ? 10 : color === bronze ? 11 : axis);
    const v = [x, y, z],
      sizes = [w / 2, h / 2, d / 2];
    const l = (axis + 2) % 3,
      a = (l + 1) % 3,
      b = (l + 2) % 3;
    const u = sizes[a],
      r = sizes[b],
      e = Math.min(bevel, u * 0.8, r * 0.8);
    const section = e
      ? [
          [-u + e, -r],
          [u - e, -r],
          [u, -r + e],
          [u, r - e],
          [u - e, r],
          [-u + e, r],
          [-u, r - e],
          [-u, -r + e],
        ]
      : [
          [-u, -r],
          [u, -r],
          [u, r],
          [-u, r],
        ];
    const ring = (s) =>
      section.map(([i, j]) => {
        const p = [...v];
        p[l] += s * sizes[l];
        p[a] += i;
        p[b] += j;
        p[3] = baseShade + (1 - baseShade) * ((p[1] - y) / h + 0.5);
        p[1] += shear * (p[0] - x);
        return p;
      });
    if (buriedEnds) ribbon(ring(-1), ring(1));
    else solid(ring(-1), ring(1));
  }
  // Turned bronze newel caps with a narrow neck and a domed crown.
  function finial(x, y, z) {
    let low;
    for (const [height, radius, tone] of [
      [0, 0.115, 0.55],
      [0.036, 0.123, 0.95],
      [0.073, 0.066, 0.66],
      [0.1, 0.074, 0.9],
      [0.14, 0.116, 0.7],
      [0.192, 0.135, 0.83],
      [0.25, 0.126, 1],
      [0.302, 0.084, 1.22],
      [0.328, 0.027, 1.07],
    ]) {
      const ring = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return [
          x + radius * Math.sin(a),
          y + height,
          z + radius * Math.cos(a),
          tone * (1 + 0.21 * Math.cos(2 * a + 0.8)),
        ];
      });
      if (low) ribbon(low, ring);
      low = ring;
    }
    for (let i = 1; i < 11; i++) tri(low[0], low[i], low[i + 1]);
  }
  function stair(stair, height, count, rng) {
    const { z0, z1, foot, top } = stair;
    const length = Math.abs(top - foot),
      sign = Math.sign(top - foot),
      slope = height / (top - foot);
    const xAt = (s) => foot + sign * s,
      step = length / count,
      rise = height / count,
      mid = (z0 + z1) / 2;
    const width = z1 - z0;
    for (let i = 0; i < count; i++) {
      const level = rise * (i + 1);
      // Keep the seeded layout of the original hall (two color samples per pair of steps).
      const tone = rng();
      const board = tone < 0.26 ? 0xbd8051 : tone < 0.67 ? 0xc28755 : 0xb87948;
      beam(
        xAt(i * step + 0.026),
        level - rise / 2 - 0.024,
        mid,
        0.052,
        rise - 0.042,
        width + 0.035,
        tone < 0.43 ? 0x995d39 : 0x9f643e,
        Z,
        0,
        0,
        1.17,
        true,
      );
      // The top face stays exactly on the existing walkable step.
      beam(
        xAt((i + 0.5) * step - 0.014),
        level - 0.024,
        mid,
        step + 0.028,
        0.048,
        width + 0.032,
        board,
        Z,
        0.009,
        0,
        0.71,
        true,
      );
      beam(xAt(i * step - 0.006), level - 0.056, mid, 0.023, 0.019, width + 0.032, dark, Z, 0, 0, 0.86, true);
    }
    for (const side of [-1, 1]) {
      const z = (side < 0 ? z0 : z1) + 0.15 * side;
      // Closed skirt below the staircase. An upper sloping beam covers the cut ends.
      start(walnut, 5);
      const skirtEnd = (s) => {
        const y = (s * height) / length + 0.22;
        return [
          [xAt(s), -0.03, z - 0.14, 0.54],
          [xAt(s), y, z - 0.14, 1],
          [xAt(s), y, z + 0.14, 1],
          [xAt(s), -0.03, z + 0.14, 0.54],
        ];
      };
      solid(skirtEnd(sign > 0 ? 0 : length), skirtEnd(sign > 0 ? length : 0));
      const half = length / 2;
      for (const [lift, width, hue, size, bevel] of [
        [0.113, 0.31, walnut, 0.232, 0.012],
        [0.238, 0.33, oak, 0.054, 0.01],
        [0.29, 0.162, dark, 0.063, 0.006],
        [1.013, 0.098, walnut, 0.072, 0.006],
        [1.074, 0.143, oak, 0.064, 0.017],
      ])
        beam(xAt(half), height / 2 + lift, z, length, size, width, hue, X, bevel, slope, 0.86, lift > 0.28);
      // Slender balusters between the structural posts. The lower ends
      // disappear into the sloping sill, including on the steeper flights.
      const bays = 4;
      for (let i = 0; i <= bays; i++) {
        const s = (length * i) / bays;
        const x = xAt(i === 0 ? -0.1 : i === bays ? length - 0.086 : s);
        const level = (s * height) / length;
        const width = i === 0 ? 0.329 : 0.176;
        const cap = level + (i === 0 ? 1.126 : 1.149);
        beam(x, cap / 2, z, width, cap + 0.012, width, heartwood, Y, 0.018, 0, 0.75, true);
        beam(x, cap - 0.09, z, width + 0.022, 0.04, width + 0.022, walnut, Y, 0.016);
        beam(x, cap + 0.015, z, width + 0.059, 0.068, width + 0.059, oak, Y, 0.015);
        beam(x, cap + 0.058, z, width + 0.018, 0.027, width + 0.018, edge, Y, 0.014);
        if (!i) {
          beam(x, 0.152, z, 0.403, 0.304, 0.403, walnut, Y, 0.02);
          beam(x, 0.293, z, 0.436, 0.057, 0.436, oak, Y, 0.022);
          beam(x, 0.895, z, 0.342, 0.039, 0.342, bronze, 0);
          start(brass, 11);
          finial(x, cap + 0.069, z);
        }
        if (i === bays) break;
        for (let j = 1; j < 8; j++) {
          const t = s + (j * length) / (bays * 8);
          const y = (t * height) / length;
          beam(xAt(t), y + 0.65, z, 0.058, 0.727, 0.067, heartwood, Y, 0, 0, 0.72, true);
        }
      }
    }
  }

  function pillar(x, base, z, height, width, limits) {
    // Housed foot and shouldered capital for the verandah uprights.
    beam(x, base + 0.19, z, width + 0.053, 0.38, width + 0.053, walnut, Y, 0.017);
    beam(x, base + 0.364, z, width + 0.087, 0.056, width + 0.087, oak, Y);
    beam(x, base + 0.081, z, width + 0.084, 0.058, width + 0.084, dark, Y);
    beam(x, base + height - 0.49, z, width + 0.036, 0.16, width + 0.036, heartwood, Y, 0.018, 0, 0.86, true);
    beam(x, base + height - 0.4, z, width + 0.123, 0.077, width + 0.123, oak, Y);
    beam(x, base + height - 0.603, z, width + 0.052, 0.041, width + 0.052, walnut, Y);
    // A housed knee brace runs from the post up into the horizontal beam.
    if (limits)
      for (const side of [-1, 1]) {
        if (x + 0.81 * side < limits[0] || x + 0.81 * side > limits[1]) continue;
        const top = base + height - 0.34;
        start(heartwood, X);
        const end = (p) =>
          [
            [0.118, -0.78],
            [0.82, 0],
            [0.558, 0],
            [0.118, -0.48],
          ].map(([u, v]) => [x + side * u, top + v, z + p * 0.093, 1 + v * 0.36]);
        solid(end(-side), end(side));
      }
  }
  function galleryRail(axis, at, lo, hi, base, returnsAtCorner) {
    const x = axis === "x";
    for (const [lift, w, h, color, bevel] of [
      [0.94, 0.21, 0.088, walnut, 0.008],
      [1.01, 0.26, 0.065, oak, 0.016],
    ]) {
      const end = returnsAtCorner ? hi - w * 0.5 : hi;
      const width = end - lo,
        middle = (lo + end) / 2;
      beam(
        x ? middle : at,
        base + lift,
        x ? at : middle,
        x ? width : w,
        h,
        x ? w : width,
        color,
        x ? X : Z,
        bevel,
      );
    }
  }

  function frame(axis, plane, outward) {
    const front = axis === "x",
      across = front ? X : Z;
    const point = (u, y, p) => (front ? [u, y, plane + p * outward] : [plane + p * outward, y, u]);
    const member = (u, y, p, w, h, d, color, grain, bevel = 0, buried = false) =>
      beam(...point(u, y, p), front ? w : d, h, front ? d : w, color, grain, bevel, 0, 0.86, buried);
    const project = (a, b, c) => {
      if ((front ? 1 : -1) === outward) glass.push(...a, ...b, ...c);
      else glass.push(...c, ...b, ...a);
    };
    return {point, member, project, across};
  }
  function wall(axis, plane, outward, lo, hi, base, top, openings) {
    const {member, across} = frame(axis, plane, outward);
    const boardHeight = top - base - 0.34;
    const center = (lo + hi) / 2;
    const ledge = top - 0.238;
    member(center, ledge, 0.048, hi - lo, 0.075, 0.122, walnut, across, 0.012);
    member(center, ledge - 0.062, 0.03, hi - lo, 0.049, 0.077, oak, across);
    // Uprights break long stretches of siding at structural bay boundaries.
    const bays = Math.max(1, Math.round((hi - lo) / 2.85));
    for (let i = 0; i <= bays; i++) {
      const u = lo + 0.113 + ((hi - lo - 0.226) * i) / bays;
      if (openings.some((w) => w.a0 - 0.205 < u && u < w.a1 + 0.205)) continue;
      const corner = i === 0 || i === bays;
      const width = corner ? 0.201 : 0.121;
      member(
        u,
        base + 0.12 + boardHeight / 2,
        0.036,
        width,
        boardHeight,
        0.118,
        corner ? walnut : heartwood,
        Y,
        0.012,
      );
      member(u, ledge - 0.165, 0.069, width + 0.038, 0.184, 0.091, walnut, Y);
      member(u, ledge - 0.078, 0.08, width + 0.082, 0.053, 0.123, oak, across);
    }
    windows(axis, plane, outward, openings);
  }
  function windows(axis, plane, outward, openings) {
    const {point, member, project, across} = frame(axis, plane, outward);
    for (const w of openings) {
      if (!w.pane) continue;
      const u = (w.a0 + w.a1) / 2,
        radius = (w.a1 - w.a0) / 2;
      const spring = w.b1 - (w.arch ? radius : 0);
      const height = spring - w.b0;
      const glassPoint = (a, b) => point(a, b, -0.15);
      const a = glassPoint(w.a0, w.b0),
        b = glassPoint(w.a1, w.b0);
      const c = glassPoint(w.a1, spring),
        d = glassPoint(w.a0, spring);
      project(a, b, c);
      project(a, c, d);
      for (const side of [-1, 1])
        member(
          u + side * (radius - 0.025),
          w.b0 + height / 2,
          -0.042,
          0.108,
          height + 0.028,
          0.177,
          walnut,
          Y,
          0.009,
          true,
        );
      member(u, w.b0 + height / 2, -0.122, 0.047, height, 0.064, oak, Y, 0, true);
      member(u, w.b0 + height * 0.51, -0.114, radius * 2 - 0.072, 0.042, 0.066, heartwood, across, 0, true);
      member(u, spring, -0.069, radius * 2 + 0.071, 0.076, 0.174, oak, across);
      member(u, w.b0 + 0.022, -0.037, radius * 2, 0.065, 0.2, heartwood, across);
      if (w.arch) {
        start(heartwood, across);
        const arc = (j, r, p) =>
          point(u + r * Math.cos((j * Math.PI) / 12), spring + r * Math.sin((j * Math.PI) / 12), p);
        for (let j = 0; j < 12; j++) {
          const a = j + 1;
          const r = radius - 0.084,
            R = radius + 0.057;
          const loop = (i) => [arc(i, r, -0.174), arc(i, R, -0.174), arc(i, R, 0.037), arc(i, r, 0.037)];
          if ((axis === "x" ? 1 : -1) === outward) ribbon(loop(a), loop(j));
          else ribbon(loop(j), loop(a));
          project(glassPoint(u, spring), arc(j, radius, -0.15), arc(a, radius, -0.15));
        }
        member(u, spring + radius * 0.5, -0.117, 0.04, radius, 0.063, oak, Y, 0, true);
      }
    }
  }
  function finish() {
    if (!vertices.length) return;
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Attribute(vertices, 3));
    geo.setAttribute(
      "color",
      new ByteAttribute(
        Uint8Array.from(colors, (v) => Math.round(v * 255)),
        3,
        true,
      ),
    );
    geo.setAttribute("craft", new ByteAttribute(Uint8Array.from(craft), 2, false));
    geo.computeVertexNormals();
    geo.setAttribute(
      "normal",
      new ByteAttribute(
        Int16Array.from(geo.attributes.normal.array, (v) => Math.round(v * 32767)),
        3,
        true,
      ),
    );
    const frame = new Mesh(geo, timberMaterial);
    frame.name = "Hall joinery";
    frame.castShadow = frame.receiveShadow = true;
    parent.add(frame);
    if (glass.length) {
      const panes = new BufferGeometry();
      panes.setAttribute("position", new Attribute(glass, 3));
      panes.computeVertexNormals();
      const sash = new Mesh(panes, windowMaterial(daylight));
      sash.name = "Leaded glass";
      parent.add(sash);
    }
    vertices.length = colors.length = craft.length = glass.length = 0;
  }
  // Set the frame into the stone reveal, with its pane at the wall's
  // centre. The thin collider only covers the glass, never a doorway.
  function stoneWindows({axis, at, outside, openings}, colliders) {
    if (!outside) return;
    windows(axis, at + .15 * outside, outside, openings);
    for (const w of openings) {
      if (!w.pane) continue;
      const x = axis === "x";
      colliders.push({
        minX: x ? w.a0 : at - .035, maxX: x ? w.a1 : at + .035,
        minZ: x ? at - .035 : w.a0, maxZ: x ? at + .035 : w.a1,
        y0: w.b0, y1: w.b1,
      });
    }
  }
  return { wall, stoneWindows, pillar, stair, galleryRail, finish };
}
