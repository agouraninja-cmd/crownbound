// The peaks bench (a dev tool, not part of the game): one peak of Highstrand University on its own, under
// the game's own sky, photographed from a named view. Any peak works, and the views are made from what the
// place says of itself, so a builder needs no views of his own.
//   peaks.html?peak=tech&view=air          peak: a peak id (src/scene/peaks/index.js) or 'fixture'
//   views   air · airtop · airnorth · airwest · aireast · dock (where the blimp sets him down, looking in)
//           place:<name>    behind a man standing at that place, looking the way it faces
//           hall:<id>       a hall's front, from out on its pad
//           room:<id>       inside a classroom, from the back of the room toward the board
//           lab:<id>        inside a classroom, from beside the board toward the lab end
//           view:<id>       a look-out, as the game turns him to it
//           gate:west / gate:east   on a bridge, looking back at the summit
//           at:x,y,z,lx,ly,lz       any eye and any point to look at
//   &hour=13  the hour the sky keeps · &t=3  seconds of the world running before the picture · &man=0  no man
// window.__bench: draw calls, triangles, and the views this peak offers.
import * as THREE from 'three';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';

const q = new URLSearchParams(location.search);
const peakId = q.get('peak') || 'tech';
const view = q.get('view') || 'air';
const hour = parseFloat(q.get('hour') ?? '15');
const run = parseFloat(q.get('t') ?? '3');
const W = 1600;
const H = 1000;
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

let place;
try {
  if (peakId === 'fixture') place = (await import('./peaks-fixture.js')).buildFixture({ clock }).place;
  else place = await (await import('../../src/scene/peaks/index.js')).buildPeakById(peakId, { clock });
} catch (err) {
  window.__bench = { peak: peakId, view, error: String(err.stack ?? err) };
  throw err;
}
const scene = place.scene;
const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 1600);

// the summit's middle and size, from where the walkable things are
const pts = [...Object.values(place.places), ...place.spots];
const xs = pts.map((p) => p.x);
const zs = pts.map((p) => p.z);
const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
const cz = (Math.min(...zs) + Math.max(...zs)) / 2;
const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
const cy = place.groundAt(cx, cz);

// a view: [eye x, y, z, look x, y, z, where the man stands {x, y, z, facing} or null]
function viewOf(name) {
  const R = span * 0.55;
  if (name === 'air') return [cx + R * 0.7, cy + R * 0.75, cz + R * 1.05, cx, cy, cz - 6, null];
  if (name === 'airtop') return [cx, cy + R * 1.9, cz + 12, cx, cy, cz, null];
  if (name === 'airnorth') return [cx - R * 0.3, cy + R * 0.6, cz - R * 1.25, cx, cy, cz, null];
  if (name === 'airwest') return [cx - R * 1.25, cy + R * 0.55, cz + R * 0.2, cx, cy, cz, null];
  if (name === 'aireast') return [cx + R * 1.25, cy + R * 0.55, cz - R * 0.1, cx, cy, cz, null];
  if (name === 'dock' || name.startsWith('place:') || name.startsWith('gate:')) {
    const p = name === 'dock' ? place.arrivals.dock : name.startsWith('gate:') ? place.places[name] : place.places[name.slice(6)];
    if (!p) return null;
    const f = p.facing ?? 0;
    return [p.x - Math.sin(f) * 6, p.y + 3.2, p.z - Math.cos(f) * 6, p.x + Math.sin(f) * 10, p.y + 1.2, p.z + Math.cos(f) * 10, p];
  }
  if (name.startsWith('hall:')) {
    const h = place.halls[name.slice(5)];
    const p = place.places[name];
    if (!h || !p) return null;
    const f = p.facing; // the place faces into the hall: stand back out of its door
    return [h.door.x - Math.sin(f) * 22, h.door.y + 6, h.door.z - Math.cos(f) * 22, h.door.x, h.door.y + 3.5, h.door.z, null];
  }
  if (name.startsWith('room:') || name.startsWith('lab:')) {
    const c = place.classrooms[name.slice(name.indexOf(':') + 1)];
    if (!c) return null;
    const t = c.teacher;
    // the professor faces the class: the board is behind and beside him, the lab beyond the desks
    const fx = Math.sin(t.facing);
    const fz = Math.cos(t.facing);
    const mx = (c.box.minX + c.box.maxX) / 2;
    const mz = (c.box.minZ + c.box.maxZ) / 2;
    if (name.startsWith('room:')) return [mx + (mx - t.x) * 0.85, c.y + 2.5, mz + (mz - t.z) * 0.85, t.x, c.y + 1.4, t.z, c.seats[2] ? { ...c.seats[2], facing: c.seats[2].facing } : null];
    const s = c.stations[c.stations.length - 1];
    return [t.x + fx * 0.2, c.y + 2.6, t.z + fz * 0.2, s.x, c.y + 0.9, s.z, s];
  }
  if (name.startsWith('view:')) {
    const s = place.spots.find((p) => p.id === name);
    if (!s) return null;
    const d = Math.hypot(s.view.at[0] - s.x, s.view.at[2] - s.z);
    const dx = (s.view.at[0] - s.x) / d;
    const dz = (s.view.at[2] - s.z) / d;
    const pitch = s.view.pitch ?? 0.1;
    const ex = s.x + dx * 0.9;
    const ez = s.z + dz * 0.9;
    const ey = s.y + 2.1;
    return [ex, ey, ez, ex + dx * 100, ey + Math.tan(pitch) * 100, ez + dz * 100, null];
  }
  if (name.startsWith('at:')) {
    const n = name.slice(3).split(',').map(Number);
    return [...n.slice(0, 6), null];
  }
  return null;
}
const offered = ['air', 'airtop', 'airnorth', 'airwest', 'aireast', 'dock', 'gate:west', 'gate:east', ...Object.keys(place.places).filter((k) => !k.startsWith('gate:')).map((k) => (k.startsWith('hall:') ? k : `place:${k}`)), ...Object.keys(place.classrooms).flatMap((r) => [`room:${r}`, `lab:${r}`]), ...place.spots.filter((s) => s.kind === 'view').map((s) => s.id)];
const v = viewOf(view) ?? viewOf('air');
camera.position.set(v[0], v[1], v[2]);
camera.lookAt(v[3], v[4], v[5]);
if (v[6] && q.get('man') !== '0') {
  const man = buildPlayerMesh();
  const s = v[6];
  man.group.position.set(s.x, s.y ?? place.groundAt(s.x, s.z), s.z);
  man.group.rotation.y = s.facing ?? 0;
  scene.add(man.group);
}
// one board written, to see the chalk
const first = Object.values(place.classrooms)[0];
const playerPos = new THREE.Vector3(v[6]?.x ?? v[0], v[6]?.y ?? place.groundAt(v[0], v[2], v[1]), v[6]?.z ?? v[2]);
for (let i = 0, n = Math.round(run / 0.05); i < n; i++) place.update(0.05, playerPos, camera);
first?.board?.write({ title: 'Welcome', lines: [place.name ?? peakId, 'The first lesson begins at the desks'] }, { atOnce: true });
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
window.__views = offered;
window.__bench = { peak: peakId, view, calls: info.calls, triangles: info.triangles, colliders: place.colliders.length, spots: place.spots.length, views: offered };
document.getElementById('tag').textContent = `${peakId} · ${view}  calls ${info.calls}  tris ${info.triangles}`;
