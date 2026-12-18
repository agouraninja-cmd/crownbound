import {
  B as BufferGeometry,
  C as Color,
  F as Float32BufferAttribute,
  M as Lambert,
  d as Mesh,
  p as DoubleSide,
} from "./three-CJIW60EQ.js";

// A single centreline drives the surface, its retaining walls, collision,
// travel trigger and the visible continuation to the valley.
const start = 122,
  end = 222,
  lane = 2.36,
  margin = 1.89;
const mix = (a, b, t) => a + (b - a) * t;
const limit = (x, a, b) => Math.max(a, Math.min(b, x));
export function roadPoint(z) {
  const d = limit(z - start, 0, end - start);
  const x = -7 - d * 0.245 + Math.sin(d * 0.123) * 1.98;
  // Ease onto the grade over the first eight metres.
  const y = -6 - 0.34 * (d < 8 ? (d * d) / 16 : d - 4);
  if (z <= end) return { x, y, z };
  const t = limit((z - end) / (472 - end), 0, 1);
  return {
    x: mix(x, 30, t) + 11 * Math.sin(t * 6 * Math.PI) * (1 - t),
    y: mix(y, -205.4, t * (1.42 - 0.42 * t)),
    z,
  };
}
export const roadStation = roadPoint(end - 1);

// The campus also has a walkable terrace above this road. Only constrain
// pedestrians to the curved lane when it is closer than any campus surface.
export function roadClamp(point, fallback, nearest) {
  if (point.z < start) return fallback;
  const z = Math.min(point.z, end),
    cx = roadPoint(z).x;
  const x = limit(point.x, cx - margin, cx + margin);
  if (x === point.x && z === point.z) return null;
  const dist = Math.hypot(point.x - x, point.z - z);
  if (dist >= nearest) return fallback;
  if (point.z > end) return { x, z, nx: 0, nz: 1 };
  const slope = (roadPoint(z + 0.05).x - roadPoint(z - 0.05).x) * 10;
  const nx = Math.sign(point.x - x) / Math.hypot(1, slope);
  return { x, z, nx, nz: -nx * slope };
}

// Untextured trim and coping stones use solid chamfered profiles, with a
// separate mesh for the cliff so rock normals never appear on the road.
function batch() {
  const points = [],
    colors = [],
    tint = new Color();
  function quad(a, b, c, d, color, light = 1) {
    points.push(...a, ...b, ...c, ...a, ...c, ...d);
    tint.setHex(color).multiplyScalar(light);
    for (let i = 0; i < 6; i++) colors.push(tint.r, tint.g, tint.b);
  }
  function block(x, y, z, w, h, l, color, value = 1, bevel = 0) {
    const rect = (r, dy) => [
      [x - w / 2 + r, y + dy, z - l / 2 + r],
      [x - w / 2 + r, y + dy, z + l / 2 - r],
      [x + w / 2 - r, y + dy, z + l / 2 - r],
      [x + w / 2 - r, y + dy, z - l / 2 + r],
    ];
    const base = rect(0, 0),
      cap = rect(bevel, h),
      rim = bevel ? rect(0, h - bevel) : cap;
    quad(...cap, color, value);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(base[i], base[j], rim[j], rim[i], color, value * 0.87);
      if (bevel) quad(rim[i], rim[j], cap[j], cap[i], color, value * 0.97);
    }
  }
  function build(scene, name, casting = true) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const mesh = new Mesh(geometry, new Lambert({ vertexColors: true, side: DoubleSide }));
    mesh.name = name;
    mesh.castShadow = casting;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  return { quad, block, build };
}

export function buildMountainRoad({ scene, floors, colliders, sign, lamp, houseHeight, plant = () => {} }) {
  const stone = batch(),
    rock = batch(),
    trim = batch();
  let seed = 18341;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const limestone = 0xc8b492,
    granite = 0x8d8273,
    curb = 0xd1bc94;
  const fence = (minX, maxX, minZ, maxZ, y0, y1) => colliders.push({ minX, maxX, minZ, maxZ, y0, y1 });
  // The old gap was three metres deep. Build the rise into the forecourt
  // and leave a full landing on each end, clear of both gate towers.
  const stairFoot = 65.8,
    tread = (70 - stairFoot) / 15;
  floors.ramp({ minX: 2, maxX: 6, minZ: stairFoot, maxZ: 70, axis: "z", y0: -6, y1: -3, steps: 15 });
  for (let i = 0; i < 15; i++) {
    const z = stairFoot + tread * (i + 0.5),
      y = -6 + (i + 1) * 0.2;
    stone.block(4, -6.12, z, 4, y + 6.12, tread, limestone, 0.86 + 0.14 * rnd(), 0.015);
    trim.block(4, y - 0.04, z - tread * 0.5, 4, 0.045, 0.05, curb, 1, 0.007);
    for (const x of [2, 6]) {
      stone.block(x, -6.16, z, 0.27, y + 6.85, tread, granite);
      trim.block(x, y + 0.69, z, 0.33, 0.074, tread, curb, 1, 0.017);
    }
  }
  for (const x of [2, 6]) {
    fence(x - 0.135, x + 0.135, stairFoot, 70, -7, -1.5);
    for (const [y, z] of [
      [-6, stairFoot],
      [-3, 70],
    ]) {
      stone.block(x, y, z, 0.43, 1, 0.43, granite);
      trim.block(x, y + 1, z, 0.52, 0.11, 0.52, limestone, 1, 0.024);
      lamp(x, y + 1.42, z);
    }
  }
  for (const [lo, hi] of [
    [-4, 2],
    [6, 15],
  ]) {
    stone.block((lo + hi) / 2, -6.25, 70.07, hi - lo, 3.22, 0.5, granite);
    trim.block((lo + hi) / 2, -3.05, 70.03, hi - lo, 0.06, 0.51, limestone, 1, 0.014);
    fence(lo, hi, 69.82, 70, -7, -2.6);
  }
  // Western wall of South Lodge and the houses. The large masonry joints
  // and ledges cast their own shadows along the lane.
  for (let z = 70; z < 122; z += 4) {
    stone.block(-3.98, -6.28, z + 2, 0.51, 3.26, 4, granite, 0.91 + 0.08 * rnd());
    stone.block(-4.13, -3.15, z + 2, 0.47, 0.15, 4, limestone);
    stone.block(-4.22, -6.24, z + 0.24, 0.57, 3.24, 0.5, limestone, 0.91);
    if ((z - 70) % 12 === 0) lamp(-4.75, -3.65, z + 0.24);
  }
  fence(-4.56, -4, 70, 122, -7, -2.75);
  // Cobbled junction and contrasting granite margins.
  for (let z = 70; z < 75; z += 0.5) {
    stone.block(4, -3.1, z + 0.25, 3.55, 0.122, 0.495, limestone, 0.91 + 0.12 * rnd(), 0.015);
  }
  // Surface is flush with the existing courtyard wherever players cross it.
  for (const [x0, x1, z0, z1] of [
    [-1.65, 1.65, 58, 64],
    [-9.36, 1.65, 64, 68.13],
    [-9.36, -4.64, 68.13, 122],
  ]) {
    stone.block((x0 + x1) / 2, -6.105, (z0 + z1) / 2, x1 - x0, 0.13, z1 - z0, 0xb3a085);
  }
  for (const x of [-9.3, -4.7]) {
    for (let z = 68; z < 122; z += 1.5)
      trim.block(x, -6, z + 0.75, 0.19, 0.059, 1.49, curb, 0.79 + 0.22 * rnd(), 0.018);
  }
  for (const x of [-1.55, 1.55]) trim.block(x, -6, 61, 0.14, 0.049, 6, curb);
  for (const z of [64.1, 68.05]) trim.block(-4.6, -6, z, 8.9, 0.058, 0.14, curb);
  // Wayfinding faces people leaving campus.
  sign({
    x: -0.24,
    y: -6,
    z: 69.29,
    width: 2.74,
    ry: Math.PI,
    title: "Hollin Cross",
    lines: ["West along the stone lane", "South Lodge up the steps"],
  });
  sign({
    x: -9.35,
    y: -6,
    z: 72.7,
    width: 2.8,
    ry: Math.PI / 2,
    title: "Mountain road",
    lines: ["South to the pass"],
  });
  sign({
    x: -4.77,
    y: -6,
    z: 115.6,
    width: 2.7,
    ry: -Math.PI / 2,
    title: "South Pass",
    lines: ["Hollin Cross and the lake"],
  });

  floors.surfaces.push({
    minX: -37,
    maxX: -4,
    minZ: start,
    maxZ: end,
    kind: "mountain-road",
    at(x, z) {
      const pt = roadPoint(z);
      return Math.abs(x - pt.x) <= lane ? pt.y : -Infinity;
    },
  });
  // Keep the road bed one shared strip across bends, never a set of flat
  // stickers. The outside drops into the valley, the inside meets the ridge.
  const rim = (p, x, y = 0) => [p.x + x, p.y + y, p.z];
  const shelf = (p) => {
    const a = p.z,
      b = limit((a - 247) / 36, 0, 1),
      top = houseHeight(Math.min(a, 258));
    const lip = Math.max(p.x + lane + 0.55, -4.02);
    const width = lip - p.x - lane,
      height = Math.max(1, top - p.y);
    const line = [rim(p, lane, -0.15)];
    for (let i = 1; i <= 9; i++) {
      const f = i / 9,
        noise = 0.42 * Math.sin(a * 0.63 + i * 0.9) + rnd() * 0.47,
        fraction = f + Math.sin(Math.PI * f) * noise * 0.112;
      const x = p.x + lane + width * fraction;
      const y = p.y + height * (f ** 1.09 + 0.031 * Math.sin(Math.PI * f) * Math.sin(a * 0.75 + f * 8));
      line.push([x, mix(y, p.y - 0.45, b) - 0.12, a]);
    }
    return line;
  };
  let last = shelf(roadPoint(start));
  for (let z = start; z < 472;) {
    const next = Math.min(472, z + (z < end + 35 ? 1 : 3)),
      a = roadPoint(z),
      b = roadPoint(next);
    const row = shelf(b);
    for (let i = 1; i < row.length; i++) {
      const color = i === 9 || (i === 4 && rnd() < 0.37) ? 0x69734d : 0x867a6e;
      rock.quad(last[i - 1], row[i - 1], row[i], last[i], color, 0.78 + rnd() * 0.26);
    }
    const edge = (x, s) => [s.x + x - 2.2 * Math.sin(s.z * 0.25), -215, s.z];
    if (z >= 247) rock.quad(last.at(-1), row.at(-1), edge(52, b), edge(52, a), 0x756957, 0.9);
    if (z > 130 && z < 233 && z % 3 === 0) {
      // Nest plants into the cut face with their roots below the rock.
      const [x, y, sideZ] = row[2 + Math.floor(rnd() * 4)];
      plant(z % 12 === 0 ? "shrub" : "fern", x - 0.25, y - 0.22, sideZ, { s: 0.73 + rnd() * 0.59 });
    }
    last = row;
    rock.quad(rim(a, -lane), edge(-55, a), edge(-55, b), rim(b, -lane), 0x78705d, 0.95);
    stone.quad(rim(a, -lane), rim(b, -lane), rim(b, lane), rim(a, lane), 0xb8a380, 0.96 + rnd() * 0.07);
    for (const side of [-1, 1]) {
      const x = side * lane,
        inner = x - side * 0.23;
      trim.quad(
        rim(a, inner, 0.085),
        rim(b, inner, 0.085),
        rim(b, x, 0.085),
        rim(a, x, 0.085),
        curb,
        0.86 + 0.17 * rnd(),
      );
      trim.quad(rim(a, inner, -0.03), rim(b, inner, -0.03), rim(b, inner, 0.085), rim(a, inner, 0.085), granite);
    }
    if (z < end + 35) {
      // Gaps between the merlons keep the view onto the lake open.
      const x = -lane + 0.06;
      stone.quad(rim(a, x, -0.15), rim(b, x, -0.15), rim(b, x, 0.49), rim(a, x, 0.49), granite);
      trim.quad(
        rim(a, x - 0.15, 0.49),
        rim(b, x - 0.15, 0.49),
        rim(b, x + 0.11, 0.49),
        rim(a, x + 0.11, 0.49),
        curb,
      );
      if ((z - start) % 3 === 0) {
        trim.block(a.x + x, a.y - 0.14, z, 0.43, 1.0, 0.47, granite, 0.98, 0.038);
        trim.block(a.x + x, a.y + 0.86, z, 0.52, 0.09, 0.57, curb, 1, 0.02);
        if ((z - start) % 15 === 0) lamp(a.x + x, a.y + 1.27, z);
      }
    }
    z = next;
  }
  sign({
    x: roadStation.x + 2.05,
    y: roadStation.y,
    z: roadStation.z,
    width: 2.76,
    ry: -Math.PI / 2,
    title: "Hollin Cross",
    lines: ["On foot or horseback"],
  });
  stone.build(scene, "highstrand-road");
  rock.build(scene, "crag-rock", false);
  trim.build(scene, "mountain-coping");
}
