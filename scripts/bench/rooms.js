// THE ROOM KIT'S PHOTO BENCH — the page (scripts/bench/rooms.html); scripts/bench/rooms.mjs drives it.
// Owner: PEOPLE (rooms). Three rooms raised with src/scene/martia/roomkit.js through a REAL city kit
// (citykit.js: makeRoots, createKit) on a flat paved ground, the sky at a pinned hour, a man for scale:
//   dining   a dining room of ten tables, a counter, a hearth, a kitchen hatch, lanterns, a sign
//   forge    a forge open to the street: the forge hearth and bellows, an anvil, a quench trough, racks
//   vault    a windowless barrel vault: casks in tiers, wine racks, lanterns, three tables and benches, a stair
// Query: ?room=dining|forge|vault &shot=outside|door|inside|back &hour=13 (22 for night) &cam=mx,y,mz,lmx,ly,lmz
// Each room's furn is shown or hidden by its own near(camera) as the city does; at night setGlow(daylight.night).
// window.__bench = { room, shot, hour, calls, triangles, shellTris, furnTris, shown, night, errors }.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { daylight } from '../../src/scene/daylight.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { makeRoots, createKit } from '../../src/scene/martia/citykit.js';
import { toWorld, mapToWorldFacing } from '../../src/scene/realm.js';
import { raiseRoom } from '../../src/scene/martia/roomkit.js';
import { anvil, trough } from '../../src/scene/peaks/props.js';

const q = new URLSearchParams(location.search);
const which = q.get('room') || 'dining';
const shot = q.get('shot') || 'outside';
const hour = parseFloat(q.get('hour') ?? '13');
const W = 1280;
const H = 800;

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
const report = { room: which, shot, hour, errors: [] };
const tag = (text) => (document.getElementById('tag').textContent = text);

// the three rooms, in MAP numbers (the same as the node bench's showcase)
function raise(kit) {
  const out = {};
  {
    const room = raiseRoom(kit, { id: 'dining', x0: 60, x1: 78, z0: 460, z1: 472, style: 'dining', doors: [{ side: 's', at: 69 }], windows: [{ side: 's', at: 64 }, { side: 's', at: 74 }, { side: 'n', at: 65 }, { side: 'n', at: 73 }] });
    room.counter({ side: 'e', at: 465.5, len: 2.6 });
    room.hearth({ side: 'w', at: 466 });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) if (!(i === 2 && j === 1)) room.table({ mx: 62.8 + i * 2.85, mz: 463.6 + j * 3.4, seats: 4, cloth: true });
    room.table({ mx: 68.5, mz: 469.6, seats: 2, facingMap: Math.PI / 2, round: true });
    room.hatch({ side: 'n', at: 69 });
    for (const [mx, mz] of [[64, 465.3], [70, 465.3], [75, 465.3]]) room.lantern({ mx, mz });
    room.lantern({ side: 'e', at: 469 });
    room.sign({ side: 's', at: 66.5, pictogram: 'plate' });
    out.dining = { room, eye: { mx: 76.2, mz: 470.6, look: [63, 1.0, 462.5] }, back: { mx: 61.8, mz: 461.8, look: [72, 0.9, 470] }, man: { mx: 69.6, mz: 467.4, f: 2.6 } };
  }
  {
    const room = raiseRoom(kit, { id: 'forge', x0: 100, x1: 112, z0: 460, z1: 470, open: 'w', storeysAbove: 1 });
    room.hearth({ side: 'e', at: 465, kind: 'forge' });
    room.put(anvil({ seed: 7 }), { mx: 106.6, mz: 465, facingMap: Math.PI / 2, solid: true });
    room.put(trough({ seed: 3 }), { mx: 108.4, mz: 462.2, solid: true });
    room.rack({ side: 'n', at: 104, with: 'blades', w: 1.6 });
    room.rack({ side: 's', at: 104.5, with: 'plate', w: 1.4 });
    room.rack({ side: 's', at: 108.5, with: 'tools', w: 1.4 });
    room.bench({ mx: 103.2, mz: 467.5, len: 1.6, facingMap: Math.PI / 2 });
    room.lantern({ side: 'n', at: 107 });
    room.sign({ side: 'n', at: 101.5, pictogram: 'anvil' });
    out.forge = { room, eye: { mx: 101.2, mz: 468.8, look: [110, 1.0, 463.5] }, back: { mx: 110.8, mz: 461.5, look: [101, 1.0, 467.5] }, man: { mx: 105.6, mz: 465, f: Math.PI / 2 } };
  }
  {
    const room = raiseRoom(kit, { id: 'vault', x0: 140, x1: 162, z0: 458, z1: 470, vault: true, doors: [{ side: 'w', width: 1.4 }], storeysAbove: 0, roof: 'flat' });
    room.cask({ side: 'n', at: 148, n: 5, lying: true, tiers: 2 });
    room.cask({ side: 'n', at: 155, n: 4, lying: true });
    room.cask({ mx: 158.6, mz: 467.4, n: 2 });
    room.rack({ side: 's', at: 146, with: 'wine', w: 1.8 });
    room.rack({ side: 's', at: 150, with: 'wine', w: 1.8 });
    room.stair({ side: 'e', at: 461.2, width: 1.1 });
    for (const mx of [145.5, 151, 156.5]) room.table({ mx, mz: 464.1, seats: 6, benches: true });
    for (const mx of [146, 151, 156]) room.lantern({ mx, mz: 464 });
    out.vault = { room, eye: { mx: 141.6, mz: 467.5, look: [158, 1.3, 461] }, back: { mx: 160.2, mz: 468.4, look: [142, 1.0, 461] }, man: { mx: 150, mz: 466.8, f: 0.4 } };
  }
  return out;
}

try {
  const scene = new THREE.Scene();
  const sky = createSky(scene, clock);
  const { root, live } = makeRoots(scene);
  const kit = createKit({ root, live, siteId: 'bench' });
  const rooms = raise(kit);
  const R = rooms[which];
  if (!R) throw new Error(`no room '${which}'`);
  const { room } = R;
  const r = room.rect;
  const mid = { mx: (r.x0 + r.x1) / 2, mz: (r.z0 + r.z1) / 2 };
  const midW = toWorld(mid.mx, mid.mz);

  // the ground: paving, a little lighter in a band before the door
  {
    const pos = [];
    const col = [];
    const c = new THREE.Color();
    const S = 1.4;
    const N = 40;
    for (let i = -N; i < N; i++) {
      for (let j = -N; j < N; j++) {
        const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
        const k = 0.9 + (h - Math.floor(h)) * 0.14;
        c.setHex(0x9e978b).multiplyScalar(k);
        const x = mid.mx + i * S, z = mid.mz + j * S;
        for (const [a, b] of [[0, 0], [0, 1], [1, 0], [1, 0], [0, 1], [1, 1]]) {
          const w = toWorld(x + a * S, z + b * S);
          pos.push(w.x, 0, w.z);
          col.push(c.r, c.g, c.b);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    ground.receiveShadow = true;
    scene.add(ground);
  }
  // the others are far off: hide them (the photo is of one room)
  for (const [id, o] of Object.entries(rooms)) if (id !== which) o.room.shell.visible = false;
  for (const o of Object.values(rooms)) o.room.finish();
  // a man for scale, standing in the room
  const man = buildPlayerMesh();
  const mw = toWorld(R.man.mx, R.man.mz);
  man.group.position.set(mw.x, 0, mw.z);
  man.group.rotation.y = mapToWorldFacing(R.man.f);
  scene.add(man.group);

  // the camera
  const camera = new THREE.PerspectiveCamera(55, W / H, 0.05, 2000);
  let eye;
  let look;
  const door = room.doors[0];
  if (shot === 'outside') {
    // from the street, three-quarters on, off the door's side
    const f = door.outside.facingMap + Math.PI; // the way out
    const d = 15 + Math.max(r.x1 - r.x0, r.z1 - r.z0) * 0.35;
    const a = f + 0.6;
    eye = [door.mx + Math.sin(a) * d, 4.2, door.mz + Math.cos(a) * d];
    look = [mid.mx, 2.6, mid.mz];
  } else if (shot === 'door') {
    const f = door.outside.facingMap; // facing in
    eye = [door.mx - Math.sin(f) * 3.4, 1.65, door.mz - Math.cos(f) * 3.4];
    look = [door.mx + Math.sin(f) * 4, 1.05, door.mz + Math.cos(f) * 4];
  } else if (shot === 'back') {
    eye = [R.back.mx, 1.62, R.back.mz];
    look = R.back.look;
  } else {
    eye = [R.eye.mx, 1.62, R.eye.mz];
    look = R.eye.look;
  }
  if (q.get('cam')) {
    // a camera of one's own, in MAP numbers: &cam=mx,y,mz,lookMx,lookY,lookMz
    const v = q.get('cam').split(',').map(Number);
    eye = v.slice(0, 3);
    look = v.slice(3, 6);
  }
  const ew = toWorld(eye[0], eye[2]);
  const lw = toWorld(look[0], look[2]);
  camera.position.set(ew.x, eye[1], ew.z);
  camera.lookAt(lw.x, look[1], lw.z);
  scene.updateMatrixWorld(true);
  // the sky, then the night on the room (as a site's setNight would)
  for (let i = 0; i < 3; i++) sky.update(0.016, new THREE.Vector3(midW.x, 0, midW.z), camera);
  for (const o of Object.values(rooms)) o.room.setGlow(daylight.night);
  report.night = daylight.night;
  report.shown = room.near({ x: camera.position.x, z: camera.position.z });
  for (const [id, o] of Object.entries(rooms)) if (id !== which) o.room.furn.visible = false;
  renderer.info.autoReset = false;
  renderer.info.reset();
  renderer.render(scene, camera);
  report.calls = renderer.info.render.calls;
  report.triangles = renderer.info.render.triangles;
  const st = room.stats();
  report.shellTris = st.shellTris;
  report.furnTris = st.furnTris;
  report.colliders = st.colliders;
  report.audit = room.audit();
  tag(`${which} · ${shot} · ${hour}h  shell ${st.shellTris} · furn ${st.furnTris} tris · ${st.colliders} colliders · ${report.shown ? 'furn shown' : 'furn hidden'} · calls ${report.calls}`);
} catch (err) {
  report.errors.push(String(err.stack || err));
  tag(String(err.stack || err));
}
window.__bench = report;
