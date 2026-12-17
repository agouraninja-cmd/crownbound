import fs from "node:fs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const file = (path) => fs.readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const campus = file("highstrand/src/campus-CCjg2S4k.js"),
  main = file("highstrand/src/index-DcG1RE13.js"),
  books = file("highstrand/src/classics-Cz-Ak_3a.js");
const slice = (source, start, end) => {
  const a = source.indexOf(start),
    b = source.indexOf(end, a + start.length);
  assert(a >= 0 && b > a, start + " or " + end + " not found");
  return source.slice(a, b);
};
const moduleAt = async (path) => import(pathToFileURL(path));
const three = await moduleAt("dist/assets/three-CJIW60EQ.js"),
  { C: Br } = await moduleAt("dist/assets/catalogue-DxaSIrMR.js"),
  { A: N8, C: B8 } = await moduleAt("dist/assets/boardmodel-CgTGsn14.js");
const globals = {
  ...Object.fromEntries(
    [...slice(campus, "import {\n", '} from "./three-CJIW60EQ.js";').matchAll(/(\w+) as (\w+)/g)].map(
      ([, k, v]) => [v, three[k]],
    ),
  ),
  Br,
  N8,
  B8,
};
const libraryCode = [
  slice(main, "function Jo(e) {", "function co(e, t, o) {").replace("Jo(e)", "po(e)"),
  slice(main, "function z(e, t) {", "const iR = ").replace("z(e, t)", "B(e, t)"),
  "const " + slice(campus, "  Ba = {", "  jt = {").trim().slice(0, -1) + ";",
  slice(campus, "const To = 14468254", "function k2("),
  "const " + slice(campus, "  C4 = new Jt(),", "function Q1("),
  slice(campus, "const Ln = [", "function rx("),
  slice(campus, "const O2 = [", "const $4 = ["),
  "function p(geometry,color,point={}) {const m=new qt(geometry,new ia({color}));m.position.set(point.x||0,point.y||0,point.z||0);return m;}",
  "function Si(opt){return {group:new P(),turnTo(){},turnBack(){},update(){}};} function Jn(){} function da(){}",
  "return cm",
].join("\n");
const build = Function(...Object.keys(globals), libraryCode)(...Object.values(globals));
const group = new three.G(),
  slabs = [],
  ramps = [],
  spots = [],
  places = {},
  colliders = [],
  boxes = [],
  carrels = [];
const result = build({
  group,
  spots,
  places,
  colliders,
  boxes,
  carrels,
  floors: { slab: (s) => slabs.push(s), ramp: (s) => ramps.push(s) },
  readers: { sit() {} },
  chair() {},
  armchair() {},
  openBook() {},
  sign() {},
});
const bindings = [],
  trim = [];
group.traverse((m) => {
  if (m.name === "Lantern • cloth bindings") bindings.push(m);
  if (m.name === "Lantern • page edges & gilt") trim.push(m);
});
assert.equal(bindings.length, 87);
assert.equal(trim.length, 87);
for (let i = 0; i < 87; i++) {
  const row = bindings[i];
  assert(row.count > 300 && row.count < 800);
  assert(row.instanceMatrix.array.every(Number.isFinite));
  assert(row.instanceColor.array.every(Number.isFinite));
  assert.equal(trim[i].instanceMatrix, row.instanceMatrix);
  assert(row.geometry.attributes.position.count >= 45);
}
assert.equal(spots.find((s) => s.id === "archive-librarian").y, 0.6);
assert.equal(places.coffee.y, 5.2);
assert.equal(places.archive.y, 0.6);
assert.equal(spots.filter((s) => s.shelf?.startsWith("classics:")).length, 79);
assert.equal(new Set(spots.map((s) => s.id)).size, spots.length);
for (const point of [
  ...Object.values(places),
  ...spots.filter((s) => s.kind === "coffee" || s.id === "archive-librarian"),
]) {
  assert(
    slabs.some(
      (s) =>
        s.minX <= point.x && s.maxX >= point.x && s.minZ <= point.z && s.maxZ >= point.z && s.y === point.y,
    ),
  );
  assert(
    !colliders.some(
      (c) =>
        c.y0 < point.y + 1.6 &&
        c.y1 > point.y + 0.1 &&
        (c.r
          ? Math.hypot(c.x - point.x, c.z - point.z) < c.r + 0.32
          : c.minX < point.x + 0.32 &&
            c.maxX > point.x - 0.32 &&
            c.minZ < point.z + 0.32 &&
            c.maxZ > point.z - 0.32),
    ),
    JSON.stringify(point),
  );
  result.update(0.05, point);
}
console.log(
  "Archive OK.",
  spots.length,
  "spots,",
  bindings.reduce((n, r) => n + r.count, 0),
  "3D books,",
  bindings.filter((r) => r.visible).length,
  "visible rows by bar.",
);
const { parse, catalogue, filter, body, style } = Function(
  "N",
  "l",
  slice(books, "const $ = [", "import { borrowBook") +
    slice(books, "function edition(book)", "function openClassics(mode)") +
    ";return {parse:O,catalogue:$,filter:R,body:B,style:edition}",
)(B8, (s) => s);
assert.equal(catalogue.length, 23);
let sectionCount = 0;
for (const book of catalogue) {
  assert(filter(book.genre, book.title).includes(book));
  const parts = parse(file("dist/lantern/" + book.id + ".txt"));
  assert(parts.length > 0);
  for (const part of parts) {
    assert(part.title);
    assert(body(part.body).length > 3);
    sectionCount++;
  }
  assert(["garamond", "caslon", "standard"].includes(style(book)));
}
console.log("Parsed all", sectionCount, "sections for", catalogue.length, "classics.");
const bag = await moduleAt("highstrand/src/libraryItems.js");
const listeners = {};
const el = () => ({ append() {}, replaceChildren() {}, addEventListener() {}, setAttribute() {} });
global.window = {
  addEventListener(k, f) {
    listeners[k] = f;
  },
};
global.document = { createElement: el, getElementById: el };
let enabled = true,
  opened,
  saves = 0,
  now = 100;
Object.defineProperty(globalThis, "performance", { value: { now: () => now } });
const state = { library: { drafts: ["existing"] }, stats: { health: 4 }, coins: 100 };
const opts = { state: () => state, save: () => saves++, canUse: () => enabled, read: (id) => (opened = id) };
bag.setCampusBag(opts);
const press = (code) => listeners.keydown({ target: {}, code });
bag.borrowBook(catalogue[0], "#123456");
bag.carryDrink({ id: "coffee", name: "House coffee" });
press("KeyB");
assert.equal(opened, catalogue[0].id);
press("KeyG");
press("KeyG");
assert.equal(bag.getCampusDrink().sips, 2);
bag.setCampusBag(null);
assert(!bag.getCampusDrink() && !bag.getLibraryBook());
bag.setCampusBag(opts);
assert.equal(bag.getCampusDrink().sips, 2);
assert.equal(bag.getLibraryBook().id, catalogue[0].id);
enabled = false;
now += 2000;
press("KeyG");
assert.equal(bag.getCampusDrink().sips, 2);
enabled = true;
press("KeyG");
now += 2000;
press("KeyG");
assert.equal(bag.getCampusDrink().sips, 0);
assert(!state.library.satchel.drink);
bag.borrowBook(null);
assert(!bag.getLibraryBook());
assert.deepEqual(state.library.drafts, ["existing"]);
assert.equal(state.stats.health, 4);
assert.equal(state.coins, 100);
console.log("Inventory OK.", saves, "saves.");
await new Promise((r) => setTimeout(r, 1900));
assert.equal(bag.getCampusDrink(), null);

// Character-radius path from the passage through circulation and up the first stair.
const obstruction = (x, y, z) =>
  colliders.some(
    (c) =>
      c.y0 < y + 1.55 &&
      c.y1 > y + 0.13 &&
      (c.r
        ? Math.hypot(c.x - x, c.z - z) < c.r + 0.33
        : x > c.minX - 0.33 && x < c.maxX + 0.33 && z > c.minZ - 0.33 && z < c.maxZ + 0.33),
  );
function path(from, to) {
  const key = (x, z) => x + ":" + z;
  const closed = new Set(),
    queue = [[Math.round(from.x * 4), Math.round(from.z * 4), 0]];
  for (let i = 0; i < queue.length; i++) {
    const [x, z, dist] = queue[i],
      p = x / 4,
      q = z / 4;
    if (closed.has(key(x, z))) continue;
    closed.add(key(x, z));
    if (obstruction(p, from.y, q)) continue;
    if (Math.hypot(p - to.x, q - to.z) < 0.28) return dist / 4;
    if (!slabs.some((s) => s.y === from.y && s.minX <= p && s.maxX >= p && s.minZ <= q && s.maxZ >= q))
      continue;
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      queue.push([x + dx, z + dz, dist + 1]);
  }
  throw Error("No footpath: " + JSON.stringify({ from, to }));
}
const stair = ramps[0],
  x = (stair.minX + stair.maxX) / 2;
const up = { x, z: stair.minZ - 0.4, y: stair.y0 },
  down = { x, z: stair.maxZ + 0.4, y: stair.y1 };
for (let i = 0; i < 24; i++) {
  const z = stair.maxZ - ((i + 0.5) / 24) * (stair.maxZ - stair.minZ),
    y = stair.y1 + ((i + 1) / 24) * (stair.y0 - stair.y1);
  assert(!obstruction(x, y, z), "Blocked stair " + i);
}
console.log(
  "Walkable route lengths (m)",
  path({ x: -31.7, y: 0.6, z: -65.6 }, places.circulation),
  path(places.circulation, down),
  path(up, places.coffee),
);
