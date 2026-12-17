import { B as BufferGeometry, F as Float32BufferAttribute } from "./three-CJIW60EQ.js";

// A course is combined before it goes through the existing static batcher.
// Give the stones real depth, a narrow mortar gap and a lighter beveled arris.
function masonry() {
  const vertices = [];
  function quad(a, b, c, d) {
    vertices.push(...a, ...b, ...c, ...a, ...c, ...d);
  }
  function cut(profile, depth, bevel) {
    const back = profile(-0.13, 0),
      rim = profile(depth - bevel, 0),
      face = profile(depth, bevel);
    quad(...face);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(back[i], back[j], rim[j], rim[i]);
      quad(rim[i], rim[j], face[j], face[i]);
    }
  }
  function finish() {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    geometry.computeVertexNormals();
    return geometry;
  }
  return { cut, finish };
}

const arches = new Map();
export function archStones(radius) {
  if (arches.has(radius)) return arches.get(radius);
  const blocks = masonry();
  const count = radius > 1.38 ? 13 : 9;
  for (let i = 0; i < count; i++) {
    const keystone = i === (count - 1) / 2;
    const width = Math.min(0.32, 0.12 + radius * 0.095) * (keystone ? 1.32 : 1);
    blocks.cut(
      (z, inset) => {
        const gap = (0.006 + inset) / Math.max(0.28, radius);
        const a = (Math.PI * i) / count + gap,
          b = (Math.PI * (i + 1)) / count - gap;
        const p = (t, r) => [Math.cos(t) * r, Math.sin(t) * r, z];
        const inner = radius - 0.017 + inset,
          outer = radius + width - inset;
        return [p(a, inner), p(a, outer), p(b, outer), p(b, inner)];
      },
      keystone ? 0.106 : 0.072,
      Math.min(0.016, radius * 0.025),
    );
  }
  const geometry = blocks.finish();
  arches.set(radius, geometry);
  return geometry;
}

export function towerCourses(radius, height, buried = 0) {
  const blocks = masonry(),
    count = Math.ceil((2 * Math.PI * radius) / 1.05);
  const course = 0.435;
  for (let j = Math.floor(buried / course); j < Math.floor(height / course); j++) {
    const y0 = j * course + 0.01,
      y1 = (j + 1) * course - 0.01;
    for (let i = 0; i < count; i++) {
      const at = ((i + (j % 2) * 0.5) * 2 * Math.PI) / count;
      const relief = 0.045 + 0.017 * Math.sin(j * 2.8 + i * 9.5);
      blocks.cut(
        (delta, inset) => {
          const gap = (0.01 + inset) / radius;
          const a = at + gap,
            b = at + (2 * Math.PI) / count - gap;
          const p = (t, y) => {
            const r = radius * (1 + 0.06 * (1 - y / height)) + delta;
            return [Math.sin(t) * r, y, Math.cos(t) * r];
          };
          return [p(a, y0 + inset), p(b, y0 + inset), p(b, y1 - inset), p(a, y1 - inset)];
        },
        relief,
        0.018,
      );
    }
  }
  return blocks.finish();
}
