// THE FACES BENCH page (a dev tool, not the game). Owner: CITY · FACES (2026-12-07).
// A piece of Martia laid out by hand — the South Gate in its wall with two towers, the Gate Square and its corner
// terraces, a street of about thirty lots running north from it with an arcaded stretch, a lane, yards behind —
// every face of it written by src/scene/martia/faces.js, under ONE root turned by the city's TURN (as citykit's
// makeRoots does), lit by the game's own sky at the asked hour, the panes repainted for the night by each
// lot's own `lit` (faces.js paintPanes), and ONE view of it rendered:
//   faces.html?view=street&hour=13     views: street · arcade · square · gate-out · gate-in · roofs · side · house ·
//                                      shops · back · top
//   &hour=…                            the hour the sky keeps (default 13)
// The layout here is the bench's own (plan.js's is PLAN's): it only has to hold every kind of thing the writers
// write, side by side, as a city would. window.__bench is the report (triangles by part, draw calls, night, errors).
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { makeRng } from '../../src/scene/meshUtils.js';
import {
  createSoup, joinSoups, writeLot, writeArcade, writeWallRun, writeTower, writeGate, writePaving, writeLamp,
  writeSignBoard, writeYardWall, writeTerraceEnds, paintPanes,
} from '../../src/scene/martia/faces.js';

const q = new URLSearchParams(location.search);
const view = q.get('view') || 'street';
const hour = parseFloat(q.get('hour') ?? '13');
const W = 1600;
const H = 1000;
const report = { view, hour, errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

try {
  await bench();
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;

async function bench() {
  const { MARTIA } = await import('../../src/scene/realm.js');
  const turn = MARTIA.turn;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  document.body.appendChild(renderer.domElement);
  const clock = () => {
    const d = new Date(2026, 5, 1);
    d.setHours(0, 0, hour * 3600, 0);
    return d;
  };
  const scene = new THREE.Scene();
  const sky = createSky(scene, clock);
  const root = new THREE.Group();
  root.rotation.y = turn;
  scene.add(root);

  // ---------------------------------------------------------------- the layout (MAP coordinates)
  const WALL = { thick: 2.4, height: 7, runs: [], towers: [] };
  WALL.runs.push({ x0: -58, x1: -13.1, z0: -25.2, z1: -22.8 }, { x0: 13.1, x1: 58, z0: -25.2, z1: -22.8 });
  WALL.towers.push({ mx: -10, mz: -24, r: 3.2 }, { mx: 10, mz: -24, r: 3.2 }, { mx: -61, mz: -24, r: 3.2 }, { mx: 61, mz: -24, r: 3.2 });
  const gate = { x: 0, z: -24, width: 7, mx: 0, mz: -24, face: 's' };
  const lotRng = makeRng(0xface5);
  const SIGNS = ['loaf', 'tankard', 'boot', 'anvil', 'cog', 'needle', 'fish', 'pot', 'key', 'book'];
  const terraces = [];
  // a terrace along a front: face, the span along it [a0, a1], the front line, the depth; lots 6–9 wide, left to
  // right as the man in the street sees them; bare as PLAN flags them (the ends, every step down)
  function terrace(face, a0, a1, line, depth, { arcade = false, shop = 0.15, workshop = 0.05 } = {}) {
    const widths = [];
    let left = a1 - a0;
    while (left > 0) {
      let w = 6 + lotRng() * 3;
      if (left - w < 6) w = left <= 9 ? left : left / 2;
      widths.push(w);
      left -= w;
    }
    const lots = [];
    let at = 0;
    for (const w of widths) {
      let rect;
      if (face === 's') rect = { x0: a0 + at, x1: a0 + at + w, z0: line - depth, z1: line };
      else if (face === 'n') rect = { x0: a1 - at - w, x1: a1 - at, z0: line, z1: line + depth };
      else if (face === 'e') rect = { x0: line - depth, x1: line, z0: a1 - at - w, z1: a1 - at };
      else rect = { x0: line, x1: line + depth, z0: a0 + at, z1: a0 + at + w };
      const k = lotRng();
      const kind = k < shop ? 'shop' : k < shop + workshop ? 'workshop' : 'house';
      lots.push({ id: `L${terraces.length}-${lots.length}`, ...rect, face, w, d: depth, storeys: lotRng() < 0.55 ? 2 : 3, kind, seed: Math.floor(lotRng() * 4294967296), sign: SIGNS[Math.floor(lotRng() * SIGNS.length)] });
      at += w;
    }
    lots.forEach((l, i) => {
      l.bareLeft = i === 0 || lots[i - 1].storeys < l.storeys;
      l.bareRight = i === lots.length - 1 || lots[i + 1].storeys < l.storeys;
    });
    const x0 = Math.min(...lots.map((l) => l.x0));
    const x1 = Math.max(...lots.map((l) => l.x1));
    const z0 = Math.min(...lots.map((l) => l.z0));
    const z1 = Math.max(...lots.map((l) => l.z1));
    const t = { face, x0, x1, z0, z1, lots, arcade };
    terraces.push(t);
    return t;
  }
  // the Gate Square's corner: its north side (shops), its west and east sides
  terrace('s', -30, -6, -58, 10, { shop: 0.7, workshop: 0.05 });
  terrace('s', 6, 30, -58, 10, { shop: 0.7, workshop: 0.05 });
  terrace('e', -56, -28, -30, 10, { shop: 0.4 });
  terrace('w', -56, -28, 30, 10, { shop: 0.4 });
  // the street north from the square: its west side, a lane, its west side again; its east side, then arcaded
  terrace('e', -120, -68, -6, 10, { shop: 0.2 });
  terrace('e', -178, -128, -6, 10, { shop: 0.2 });
  terrace('w', -118, -68, 6, 10, { shop: 0.25, workshop: 0.15 });
  const arc = terrace('w', -178, -128, 11, 10, { arcade: true, shop: 0.8, workshop: 0.05 });
  // a terrace on the lane's far side, backs to the west street's yard
  terrace('s', -40, -16, -128, 9, {});
  terrace('n', -40, -16, -120, 9, {});

  // ---------------------------------------------------------------- writing it
  const out = { head: createSoup(), tail: createSoup(), panes: createSoup() };
  const windows = [];
  const t0 = performance.now();
  let lotsN = 0;
  for (const t of terraces) {
    for (const lot of t.lots) {
      windows.push(...writeLot(out, lot, { arcade: t.arcade }).windows);
      lotsN++;
    }
    writeTerraceEnds(out, t, t.lots);
  }
  const lotTris = out.head.count() + out.tail.count();
  windows.push(...writeArcade(out, 6, 11, -178, -128, 'w', 12, { seed: 3 }).windows);
  for (const run of WALL.runs) writeWallRun(out, run, WALL);
  for (const tw of WALL.towers) writeTower(out, tw, WALL);
  writeGate(out, gate, WALL);
  for (let z = -66; z > -178; z -= 16) {
    windows.push(...writeLamp(out, -5.2, z).windows);
    if (z > -124) windows.push(...writeLamp(out, 5.2, z - 8).windows);
  }
  for (const [x, z] of [[-24, -34], [24, -34], [-14, -52], [14, -52]]) windows.push(...writeLamp(out, x, z).windows);
  writeSignBoard(out, -12, -44, 's', 'key');
  writeYardWall(out, { x0: -40, x1: -30, z0: -66.3, z1: -65.7 }, { seed: 1 });
  const writeMs = performance.now() - t0;

  const paving = createSoup();
  writePaving(paving, { x0: -30, x1: 30, z0: -58, z1: -25.2 }, 'square', 1);
  writePaving(paving, { x0: -6, x1: 6, z0: -178, z1: -58 }, 'street', 2);
  writePaving(paving, { x0: 6, x1: 11, z0: -178, z1: -128 }, 'walk', 3);
  writePaving(paving, { x0: 6, x1: 11, z0: -128, z1: -118 }, 'street', 4);
  writePaving(paving, { x0: -40, x1: -6, z0: -128, z1: -120 }, 'street', 5);
  writePaving(paving, { x0: -40, x1: -16, z0: -111, z1: -68 }, 'yard', 6);
  writePaving(paving, { x0: -40, x1: -16, z0: -178, z1: -137 }, 'yard', 7);
  writePaving(paving, { x0: -3.5, x1: 3.5, z0: -25.2, z1: -22.8 }, 'street', 8);
  writePaving(paving, { x0: -3.5, x1: 3.5, z0: -22.8, z1: 40 }, 'street', 9);

  // ---------------------------------------------------------------- meshes
  const fabricMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, shadowSide: THREE.DoubleSide });
  const fabric = new THREE.Mesh(joinSoups([out.head, out.tail]), fabricMat);
  fabric.castShadow = true;
  fabric.receiveShadow = true;
  const paveMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const pave = new THREE.Mesh(paving.toGeometry(), paveMat);
  pave.receiveShadow = true;
  const paneGeo = out.panes.toGeometry();
  const panes = new THREE.Mesh(paneGeo, new THREE.MeshBasicMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  // a grass ground under everything, in faceted greens
  const grass = createSoup();
  const gr = makeRng(11);
  for (let x = -200; x < 200; x += 8) {
    for (let z = -260; z < 80; z += 8) {
      const g = [0x5d7f3b, 0x648544, 0x58783a, 0x6a8a48][Math.floor(gr() * 4)];
      grass.quad([x, 0, z + 8], [x + 8, 0, z + 8], [x + 8, 0, z], [x, 0, z], g, 0.95 + gr() * 0.1);
    }
  }
  const ground = new THREE.Mesh(grass.toGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  ground.receiveShadow = true;
  root.add(ground, pave, fabric, panes);

  // a man for scale, in the street
  try {
    const { buildPlayerMesh } = await import('../../src/player/playerMesh.js');
    const man = buildPlayerMesh();
    man.group.position.set(-1.5, 0, -74);
    man.group.rotation.y = Math.PI;
    root.add(man.group);
  } catch (e) {
    report.manError = String(e.message || e);
  }

  // ---------------------------------------------------------------- the view
  const VIEWS = {
    street: [[-2.5, 1.7, -62], [1.5, 4.5, -112]],
    arcade: [[8.4, 1.7, -131], [8.6, 2.4, -172]],
    square: [[-26, 1.7, -29], [10, 5, -64]],
    'gate-out': [[7, 1.7, 26], [0, 6.5, -24]],
    'gate-in': [[-5, 1.7, -54], [0, 5, -24]],
    roofs: [[-48, 30, 34], [0, 4, -105]],
    side: [[3.5, 1.7, -76], [-10, 7.5, -96]],
    house: [[4.6, 1.7, -86], [-6, 4.6, -92]],
    shops: [[-3, 1.7, -40], [-14, 3.5, -58]],
    back: [[-38, 16, -160], [-10, 5, -105]],
    top: [[0, 175, -101], [0, 0, -100]],
  };
  const [eye, at] = VIEWS[view] ?? VIEWS.street;
  const camera = new THREE.PerspectiveCamera(view === 'top' ? 45 : 55, W / H, 0.1, 1200);
  root.updateMatrixWorld(true);
  const toWorld = ([x, y, z]) => root.localToWorld(new THREE.Vector3(x, y, z));
  camera.position.copy(toWorld(eye));
  if (view === 'top') camera.up.copy(toWorld([0, 0, -1]).sub(toWorld([0, 0, 0])));
  camera.lookAt(toWorld(at));
  const focus = toWorld([at[0], 0, at[2]]);
  for (let i = 0; i < 40; i++) sky.update(0.05, view === 'top' || view === 'roofs' ? focus : toWorld([eye[0] + (at[0] - eye[0]) * 0.25, 0, eye[2] + (at[2] - eye[2]) * 0.25]), camera);
  const night = sky.state.night ?? 0;
  paintPanes(paneGeo.attributes.color.array, windows, night);
  paneGeo.attributes.color.needsUpdate = true;
  renderer.render(scene, camera);

  report.lots = lotsN;
  report.writeMs = Math.round(writeMs);
  report.triangles = { lots: lotTris, fabric: out.head.count() + out.tail.count(), head: out.head.count(), panes: out.panes.count(), paving: paving.count() };
  report.calls = renderer.info.render.calls;
  report.night = +night.toFixed(2);
  tag(`${view}  ${hour}h  night ${night.toFixed(2)}  ${lotsN} lots (${Math.round(lotTris / lotsN)} fabric tris a lot)  fabric ${report.triangles.fabric}  panes ${report.triangles.panes}  paving ${report.triangles.paving}`);
}
