import fs from "node:fs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import * as lib from "../../dist/assets/three-CJIW60EQ.js";
const read = (path) => fs.readFileSync("highstrand/src/" + path, "utf8").replaceAll("\r\n", "\n");
const use = (script, begin, end) => {
  const i = script.indexOf(begin),
    j = script.indexOf(end, i + begin.length);
  if (i < 0 || j < i) throw Error("missing " + begin + " - " + end);
  return script.slice(i, j);
};
const i = read("index-DcG1RE13.js"),
  c = read("campus-CCjg2S4k.js");
const tt = pathToFileURL(process.cwd() + "/dist/assets/three-CJIW60EQ.js").href;
const terrain = read("terrain.js")
  .replace("./three-CJIW60EQ.js", tt)
  .replace("new TextureLoader()", "({load(){return {}}})");
const { prepareTerrain, outcrop, trailEdges } = await import(
  "data:text/javascript;base64," + Buffer.from(terrain).toString("base64")
);
const header = use(c, "import {\n", '} from "./three-CJIW60EQ.js"');
const libs = {
  ...Object.fromEntries([...header.matchAll(/(\w+) as (\w+)/g)].map(([, name, alias]) => [alias, lib[name]])),
  outcrop,
};
const build = Function(
  ...Object.keys(libs),
  [
    use(i, "function co(e, t, o)", "const Ck ="),
    "const wo=ga,oe=co,U2=Qn;",
    use(i, "const Fh = new uo();", "function x4(")
      .replace("const Fh = new uo();", "const gCol=new Xo()")
      .replaceAll("Fh", "gCol")
      .replaceAll("new mn", "new _o"),
    "const Do=ks;",
    use(c, "const on = -0.4;", "const Vh ="),
    use(c, "const Vm = [", "function E6("),
    use(c, "function er(t, o, a, e)", "function Ns("),
    use(c, "function Wr(t, o, a", "function r7("),
    "const Hedges=[];function j4(){}function D6(){}",
    use(c, "function wb(t)", "const reliefFunctions = "),
    "return {Qy,G4,s7,wb,Rc,wo};",
  ].join("\n"),
)(...Object.values(libs));
console.time("generate");
const terrainMeshes = build.Qy();
const scene = new lib.G();
scene.add(terrainMeshes.near, terrainMeshes.far);
const walls = [];
build.s7(build.G4(true), { rock: { add: (geo) => walls.push(geo) } });
const merge = new lib.B();
for (const key of ["color", "position"]) {
  let out = [];
  for (const w of walls) out.push(...w.attributes[key].array);
  merge.setAttribute(key, new lib.F(out, 3));
}
merge.computeVertexNormals();
const rocks = new lib.d(merge, new lib.M({ vertexColors: true, flatShading: true }));
rocks.name = "crag-rock";
scene.add(rocks);
console.timeEnd("generate");
console.time("prepare");
prepareTerrain(scene, build.wb, {}, "", "");
console.timeEnd("prepare");
let tuftCount = 0;
console.time("edges");
const edges = trailEdges(scene, () => tuftCount++, build.Rc, build.wo);
console.timeEnd("edges");
console.log(
  edges.length,
  "chunks",
  edges.reduce((n, x) => n + x.geometry.index.count / 45, 0),
  "pebbles",
  tuftCount,
  "tufts",
);
for (const mesh of scene.children) {
  const g = mesh.geometry;
  const idx = g.index;
  console.log(mesh.name, g.attributes.position.count, idx ? idx.count / 3 : g.attributes.position.count / 3);
  for (const attr of Object.values(g.attributes)) assert(attr.array.every(Number.isFinite));
  if (idx) assert(idx.array.every((n) => n < g.attributes.position.count));
  const shader = {
    uniforms: {},
    vertexShader: "#include <project_vertex>",
    fragmentShader: "#include <color_fragment>\n#include <normal_fragment_maps>",
  };
  mesh.material.onBeforeCompile(shader);
  if (mesh.name !== "Trail gravel") assert(shader.fragmentShader.includes("vStoneAxis"));
}
