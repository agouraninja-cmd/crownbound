import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const three = pathToFileURL("dist/assets/three-CJIW60EQ.js").href;
const { G: Group, C: Color } = await import(three);
const lib = await readFile("highstrand/src/hallJoinery.js", "utf8");
const { hallJoinery } = await import(
  "data:text/javascript;base64," + Buffer.from(lib.replace("./three-CJIW60EQ.js", three)).toString("base64")
);
const campus = await readFile("highstrand/src/campus-CCjg2S4k.js", "utf8");
const index = await readFile("highstrand/src/index-DcG1RE13.js", "utf8");
const frame = Function(
  campus.slice(campus.indexOf("const $3 = { s: 0,"), campus.indexOf("function Wh(t, o = {})")) + "return nf",
)();
const floors = Function(
  "const q6=.45;" +
    index.slice(index.indexOf("function dte(e) {"), index.indexOf("const hte = 1.45;")) +
    "return dte",
)();
const maxHeight = (geo, x, z) => {
  const p = geo.attributes.position;
  let high = -Infinity;
  for (let i = 0; i < p.count; i += 3) {
    const a = p.getX(i + 1) - p.getX(i),
      b = p.getZ(i + 1) - p.getZ(i);
    const c = p.getX(i + 2) - p.getX(i),
      d = p.getZ(i + 2) - p.getZ(i);
    const det = a * d - b * c;
    if (Math.abs(det) < 1e-8) continue;
    const s = ((x - p.getX(i)) * d - (z - p.getZ(i)) * c) / det;
    const t = ((z - p.getZ(i)) * a - (x - p.getX(i)) * b) / det;
    if (s < -0.00001 || t < -0.00001 || s + t > 1.00001) continue;
    high = Math.max(high, (1 - s - t) * p.getY(i) + s * p.getY(i + 1) + t * p.getY(i + 2));
  }
  return high;
};
let trials = 0;
for (const face of ["s", "e", "n", "w"])
  for (const dir of [1, -1])
    for (const narrow of [false, true]) {
      const g = new Group(),
        j = hallJoinery(g, 31, new Color());
      const z0 = narrow ? -2 : -3.6,
        z1 = narrow ? -0.5 : -1.1;
      const foot = 17.85 * dir,
        top = dir * 9.25,
        level = 4.3;
      let rngCount = 0;
      j.stair({ z0, z1, top, foot }, level, 20, () => ++rngCount / 20);
      j.finish();
      assert.equal(rngCount, 20);
      const { geometry: geo } = g.children[0];
      const n = geo.attributes.normal;
      for (let i = 0; i < n.count; i++)
        assert(Math.abs(Math.hypot(n.getX(i), n.getY(i), n.getZ(i)) - 1) < 0.001);
      assert.equal(geo.attributes.craft.count, n.count);
      const f = frame(3, 4, face),
        t = floors(() => -3);
      const ramp = t.ramp({
        ...f.ramp(
          Math.min(foot, top),
          Math.max(foot, top),
          z0,
          z1,
          "x",
          dir > 0 ? level : 0,
          dir > 0 ? 0 : level,
        ),
        steps: 20,
      });
      for (let i = 0; i < 20; i++)
        for (const frac of [0.012, 0.4, 0.9])
          for (const z of [z0 + 0.25, (z1 + z0) / 2, z1 - 0.25]) {
            const x = foot + ((top - foot) * (i + frac)) / 20;
            const loc = f.pt(x, z);
            const actual = maxHeight(geo, x, z),
              expected = ramp.tread(loc.x, loc.z);
            assert(Math.abs(actual - expected) < 1e-4, JSON.stringify({ face, i, x, z, actual, expected }));
            trials++;
          }
    }
console.log("Stair height/clearance samples passed:", trials);
for (const axis of ["x", "z"])
  for (const side of [-1, 1]) {
    const g = new Group(),
      j = hallJoinery(g, 31, new Color());
    j.wall(axis, 1, side, -9.25, 9.25, 0.0, 4, [
      { a0: 1, a1: 2.3, b0: 1.3, b1: 3.35, pane: true, arch: true },
    ]);
    j.pillar(-5, 0.3, -0.9, 3.7, 0.26);
    j.finish();
    const norm = g.children[1].geometry.attributes.normal;
    for (let i = 0; i < norm.count; i++) assert.equal(axis === "x" ? norm.getZ(i) : norm.getX(i), side);
  }
console.log("Front, back, and side panes face outside.");

const masonry = await readFile("highstrand/src/masonry.js", "utf8");
const { archOpening, archStones } = await import(
  "data:text/javascript;base64," + Buffer.from(masonry.replace("./three-CJIW60EQ.js", three)).toString("base64")
);
for (const radius of [.35, .675, 1.3, 1.55]) {
  const opening = archOpening(radius, .6);
  const { position, normal } = opening.attributes;
  for (let v = 0; v < position.count; v++) {
    const x = position.getX(v), y = position.getY(v);
    assert(Math.hypot(x, y) > radius - 1e-6);
    if (Math.abs(normal.getZ(v)) > .99)
      assert(position.getZ(v) * normal.getZ(v) > 0, "arch face turned inward");
    else
      assert(x * normal.getX(v) + y * normal.getY(v) < -.99 * radius, "soffit points away from opening");
  }
  const trim = archStones(radius, 1.5);
  assert(trim.attributes.position.array.every(Number.isFinite));
  trim.computeBoundingBox();
  assert(Math.abs(trim.boundingBox.min.y + 1.495) < .001);
}
for (const axis of ["x", "z"]) {
  const g = new Group(), j = hallJoinery(g, 2026, new Color()), colliders = [];
  const openings = [
    { a0: -1, a1: 1, b0: 0, b1: 3.4, arch: true },
    { a0: 2, a1: 3.3, b0: 1, b1: 3.2, arch: true, pane: true },
  ];
  j.stoneWindows({ axis, at: 4, outside: -1, openings }, colliders);
  j.finish();
  assert.equal(colliders.length, 1);
  assert.equal(axis === "x" ? colliders[0].minX : colliders[0].minZ, 2);
  const pane = g.getObjectByName("Leaded glass").geometry.attributes.position;
  for (let v = 0; v < pane.count; v++) {
    assert.equal(axis === "x" ? pane.getZ(v) : pane.getX(v), 4);
    assert((axis === "x" ? pane.getX(v) : pane.getZ(v)) >= 2, "glass across doorway");
  }
}
console.log("Curved openings, jambs and glazing clear the doorways.");
