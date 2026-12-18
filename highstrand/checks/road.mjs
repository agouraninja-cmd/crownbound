import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { G as Group } from "../../dist/assets/three-CJIW60EQ.js";
import { Raycaster, Vector3 } from "three";
const read = (f) => fs.readFile(f, "utf8").then((text) => text.replaceAll("\r\n", "\n"));
const game = await read("highstrand/src/index-DcG1RE13.js"),
  campus = await read("highstrand/src/campus-CCjg2S4k.js");
const script = (await read("highstrand/src/mountainRoad.js")).replace(
  "./three-CJIW60EQ.js",
  pathToFileURL(path.resolve("dist/assets/three-CJIW60EQ.js")).href,
);
const { buildMountainRoad, roadPoint, roadStation, roadClamp } = await import(
  "data:text/javascript;base64," + Buffer.from(script).toString("base64")
);
function extract(str, fn) {
  const start = str.indexOf("function " + fn + "(");
  assert(start >= 0);
  return str.substring(start, str.indexOf("\n}", start) + 2);
}
const houseHeight = Function("Jie", extract(game, "e2e") + ";return e2e")([119, 153, 187, 221]);
const ground = (x, z) =>
  (z <= 122 && x >= -10 && x <= -4) || (z <= 70 && z > 43 && x >= -10 && x <= 15) ? -6 : -225;
const floors = Function("q6", extract(game, "dte") + ";return dte")(0.45)(ground);
const boxes = [],
  scene = new Group(),
  signs = [];
buildMountainRoad({ scene, floors, colliders: boxes, sign: (s) => signs.push(s), lamp: () => {}, houseHeight });
for (const sig of signs)
  for (const p of [-0.5, 0, 0.5])
    boxes.push({
      x: sig.x + Math.cos(sig.ry) * p * sig.width * 0.9,
      z: sig.z - Math.sin(sig.ry) * p * sig.width * 0.9,
      r: 0.32,
    });
const house = { minX: -4, maxX: 89, minZ: 70, maxZ: 258 };
const lane = { minX: -10, maxX: -4, minZ: 70, maxZ: 122 };
for (const z of [70, 119, 123, 153, 157, 187, 191, 221, 225]) {
  const stop = [119, 123, 153, 157, 187, 191, 221, 225, 258].find((v) => v > z);
  floors.ramp({ ...house, minZ: z, maxZ: stop, axis: "z", y0: houseHeight(z), y1: houseHeight(stop) });
}
floors.indexStatic();
const bound = Function(
  "roadClamp",
  "Vh",
  extract(campus, "f9") + ";return f9",
)(roadClamp, { x: 0, z: 4, r: 77 })([lane, house]);
function checkPath(points, initial = -6) {
  let y = initial,
    maxStep = 0;
  for (const [x, z, goal] of points) {
    const next = floors.groundAt(x, z, y);
    assert(Math.abs(y - next) < 0.15, JSON.stringify({ x, z, y, next }));
    if (goal != null) assert(Math.abs(goal - next) < 0.001);
    assert(!bound.clamp({ x, z }), "clamped " + x + "," + z);
    for (const b of boxes) {
      const d =
        b.r != null
          ? Math.hypot(x - b.x, z - b.z) - b.r
          : Math.hypot(Math.max(b.minX - x, 0, x - b.maxX), Math.max(b.minZ - z, 0, z - b.maxZ));
      assert(d > 0.36, "blocked " + JSON.stringify([b, x, z]));
    }
    maxStep = Math.max(maxStep, Math.abs(y - next));
    y = next;
  }
  console.log(points.length, "steps to", y, "max height change", maxStep.toFixed(3));
}
const line = (x, z, a, b) =>
  Array.from({ length: Math.ceil(Math.hypot(x - a, z - b) * 10) }, (_, i, arr) => {
    const f = i / Math.ceil(Math.hypot(x - a, z - b) * 10);
    return [x + (a - x) * f, z + (b - z) * f];
  });
const common = line(0, 52.2, 0, 64.8);
const road = [
  ...common,
  ...line(0, 64.8, -7, 64.8),
  ...line(-7, 64.8, -7, 122),
  ...Array.from({ length: 1001 }, (_, i) => {
    const p = roadPoint(122 + i * 0.1);
    return [p.x, p.z, p.y];
  }),
];
checkPath(road);
checkPath(road.reverse(), roadPoint(222).y);
const lodge = [...common, ...line(0, 64.8, 4, 64.8), ...line(4, 64.8, 4, 75.2)];
checkPath(lodge);
checkPath(lodge.reverse(), -3);
assert.equal(floors.groundAt(8.5, 70.63, -3), -3);
const edge = bound.clamp({ x: roadStation.x, z: 222.3 });
assert.equal(edge.z, 222);
for (const mesh of scene.children) {
  console.log(mesh.name, mesh.geometry.attributes.position.count / 3, "triangles");
  for (const v of Object.values(mesh.geometry.attributes)) assert(v.array.every(Number.isFinite));
}

// The overlook must be on the upper terrace with a clear view over the
// west rail. Cast through the actual road geometry, including its walls.
const views = Function("roadPoint", "xi", "mn", "na", "Ja",
  extract(campus, "campusViews") + ";return campusViews()",
)(roadPoint, houseHeight, { y: 13.8 }, -12, 172);
const scope = views.find(({ id }) => id === "gate");
const { x, y, z, at } = scope;
assert(x >= house.minX && x < house.maxX && z >= house.minZ && z < house.maxZ);
assert.equal(floors.groundAt(x, z, y), y);
const bend = roadPoint(at[2]);
assert.deepEqual(at, [bend.x, bend.y, bend.z]);
const pivot = new Vector3(x, y + 1.52, z);
const target = new Vector3(...at);
const direction = target.clone().sub(pivot).normalize();
const ray = new Raycaster(pivot, direction);
const rail = ray.ray.at((house.minX - x) / direction.x, new Vector3());
assert(rail.y > houseHeight(rail.z) + 1.1, "road telescope points into the House Row rail");
scene.updateMatrixWorld();
const [hit] = ray.intersectObjects(scene.children);
assert.equal(hit?.object.name, "highstrand-road");
assert(hit.point.distanceTo(target) < 0.1, "road bend obscured by terrain or masonry");
