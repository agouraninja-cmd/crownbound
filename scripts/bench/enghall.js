// The Scriptorium bench (a dev tool, not part of the game): the Hall of English
// on its own, on a stand-in pad of lawn at the height of its terrace (3.0),
// under the game's own sky (turned as the campus turns it), its four
// professors at their boards and a man for scale — photographed from named views.
//   enghall.html?view=front      (see VIEWS below)
//   enghall.html?view=lib-east   a view named lib-…: the Library under the Falls instead (library.js), for
//                                its English bay — built alone, with the rock of a crag over it
//   &hour=13                     the hour the sky keeps
// window.__bench: draw calls, triangles, colliders, spots — and errors, if any.
import * as THREE from 'three';
import { createSky } from '../../src/scene/sky.js';
import { createFloors } from '../../src/scene/floors.js';
import { mesh, bakeDeep } from '../../src/scene/meshUtils.js';
import { NORTH } from '../../src/scene/layout.js';
import { buildEnglishHall, SCRIPTORIUM as S } from '../../src/scene/campus/enghall.js';
import { buildLibrary, LIBRARY } from '../../src/scene/campus/library.js';
import { buildVines } from '../../src/scene/campus/vines.js';
import { createScholar } from '../../src/scene/campus/scholars.js';
import { buildPlayerMesh } from '../../src/player/playerMesh.js';
import { windTime } from '../../src/scene/wind.js';

const q = new URLSearchParams(location.search);
const hour = parseFloat(q.get('hour') ?? '13');
const view = q.get('view') || 'front';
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
const scene = new THREE.Scene();
const sky = createSky(scene, clock, { turn: NORTH + Math.PI / 2 });
const inLibrary = view.startsWith('lib-');
const floors = createFloors(() => (inLibrary ? 0.05 : S.ground));
const hall = buildEnglishHall({ floors: inLibrary ? createFloors(() => S.ground) : floors });
const library = inLibrary ? buildLibrary({ floors, scene }) : null;
if (library) {
  scene.add(library.group);
  scene.add(buildVines(library.vines, { seed: 11 }));
  const L = LIBRARY;
  const roof = new THREE.Group(); // the crag over and round it, so no sky shows through
  roof.add(mesh(new THREE.BoxGeometry(L.x1 - L.x0 + 8, 6, L.z1 - L.z0 + 8), 0x7d715f, { x: (L.x0 + L.x1) / 2, y: 13.6, z: (L.z0 + L.z1) / 2 }));
  scene.add(roof);
} else {
  scene.add(hall.group);
  scene.add(buildVines(hall.vines, { seed: 11 }));
}

// the stand-in for the campus round it: a lawn at the terrace's height, a path to the door
const out = new THREE.Group();
out.visible = !inLibrary;
out.add(mesh(new THREE.BoxGeometry(140, 2, 120), 0x7ba24e, { x: -30, y: S.ground - 1, z: 0 }));
out.add(mesh(new THREE.BoxGeometry(14, 0.04, 3.2), 0xd9c7a2, { x: -19, y: S.ground + 0.02, z: -1 }));
bakeDeep(out);
scene.add(out);

// the professors at their boards, the boards written
const WRITTEN = {
  marsh: { title: 'Say one thing', lines: ['One sentence, one idea', 'Cut every word that does no work', 'Read it aloud: does it sound like you?'] },
  abara: { title: 'The essay', lines: ['A claim worth arguing', 'Reasons, each with evidence', 'An answer to the other side'] },
  vale: { title: 'Find good sources', lines: ['Who wrote it, and why?', 'Quote exactly; cite where it came from', 'Your argument, their evidence'] },
  thorne: { title: 'Ethos · Pathos · Logos', lines: ['Why trust the speaker?', 'What does the audience feel?', 'Does the reasoning hold?'] },
};
const teachers = {};
Object.values(hall.classrooms).forEach((c, i) => {
  const t = c.teacher;
  teachers[c.id] = createScholar({ scene, kind: c.id, x: t.x, y: t.y, z: t.z, facing: t.facing, seed: 20 + i });
  c.board.write(WRITTEN[c.id], { atOnce: true });
});

// ---------- the views ----------
// [eye x, y, z, look x, y, z, where the man stands {x, z, y?, facing} or null]
const C = hall.classrooms;
const F0 = S.floor0;
const F1 = S.floor1;
const prof = (id, dz = 0) => {
  const t = C[id].teacher;
  const s = Math.sign(C[id].mid - t.z);
  return [t.x - 2.4, t.y + 1.45, t.z + s * 1.1 + dz, t.x, t.y + 1.05, t.z, null];
};
const seat = C.marsh.seats[3];
const VIEWS = {
  front: [-6, 6.5, -1, -37, 9, -1, { x: -23.6, z: -1, y: S.ground, facing: -Math.PI / 2 }],
  frontwide: [4, 9, -22, -38, 9, 0, { x: -23.6, z: -1, y: S.ground, facing: -Math.PI / 2 }],
  door: [-21.2, 4.9, -3.4, -27, 6.4, -1, { x: -24.4, z: -1.2, y: S.ground, facing: -Math.PI / 2 }],
  air: [2, 38, 28, -37, 6, -1, null],
  airback: [-78, 34, -36, -37, 6, 0, null],
  south: [-22, 6.5, -36, -38, 9, -10, null],
  north: [-22, 8, 36, -38, 10, 6, null],
  hall: [-27.5, 5.4, -1.9, -40, 5.4, 1.2, { x: -32.0, z: -2.6, facing: -Math.PI / 2 }],
  hallup: [-28.0, 9.6, -4.3, -39, 7.2, 1.0, null],
  garden: [-39.0, 4.6, -4.5, -44.5, 9.5, 0.8, { x: -40.0, z: -1.0, facing: -Math.PI / 2 }],
  tree: [-46.6, 3.9, 2.5, -41.5, 10.5, -2.4, null],
  canopy: [-30, 22, -16, -43, 10, -1, null],
  stair: [-31.8, 5.5, -4.0, -37.0, 5.2, 2.6, { x: -37.6, z: 1.9, facing: Math.PI / 2 }],
  vestibule: [-26.9, 4.9, 2.4, -31, 4.4, -0.5, { x: -28.4, z: -0.6, facing: -Math.PI / 2 }],
  landing: [-29.2, 8.8, -4.3, -26.6, 9.2, -0.4, { x: -28.4, z: 1.6, y: F1, facing: Math.PI / 2 }],
  quill: [-41, 5.6, -9.4, -26.6, 4.9, -9.4, null],
  quillback: [-29.4, 5.7, -6.2, -46, 4.2, -11.8, null],
  hearth: [-39.4, 5.3, 4.2, -47.4, 4.3, 7.2, null],
  hearthfront: [-41, 5.6, 7.4, -26.6, 4.9, 7.4, null],
  tower: [-41.2, 5.0, 6.6, -46.2, 4.4, 10.2, null],
  rose: [-41, 9.6, -9.4, -26.6, 8.9, -9.4, null],
  roseback: [-29.4, 9.8, -6.2, -46, 8.4, -11.6, null],
  bell: [-41, 9.6, 7.4, -26.6, 8.9, 7.4, null],
  bellback: [-36, 10.0, 5.0, -46, 8.4, 9.8, null],
  seat: [seat.x - 0.05, F0 + 1.22, seat.z, -26.6, F0 + 1.9, seat.z - 0.4, null],
  'prof-marsh': prof('marsh'),
  'prof-abara': prof('abara'),
  'prof-vale': prof('vale'),
  'prof-thorne': prof('thorne'),
  belfry: [-36, 19, 18, -46, 17.2, 10, null],
  // the Library under the Falls: its English bay on the gallery
  'lib-english': [-21.4, 6.5, -63.2, -9, 5.6, -64.4, { x: -15.6, z: -63.85, y: 4.6, facing: Math.PI }],
  'lib-east': [-8.4, 6.6, -50.2, -7.0, 5.4, -62.5, { x: -8.15, z: -58.1, y: 4.6, facing: Math.PI / 2 }],
  'lib-corner': [-14.2, 6.4, -58.2, -7.2, 5.8, -64.6, null],
  'lib-sign': [-14.6, 1.9, -51.5, -14.6, 7.0, -62.4, null],
};
const v = VIEWS[view] ?? VIEWS.front;
const camera = new THREE.PerspectiveCamera(view.startsWith('prof') ? 40 : 58, W / H, 0.05, 1200);
camera.position.set(v[0], v[1], v[2]);
camera.lookAt(v[3], v[4], v[5]);
const man = buildPlayerMesh();
if (v[6]) {
  const s = v[6];
  man.group.position.set(s.x, s.y ?? floors.groundAt(s.x, s.z, F0), s.z);
  man.group.rotation.y = s.facing;
  scene.add(man.group);
}
// the professors look up at the eye, breathing
const eye = new THREE.Vector3(v[0], v[1], v[2]);
for (let i = 0; i < 40; i++) for (const t of Object.values(teachers)) t.update(0.05, { gaze: eye });
for (let i = 0; i < 20; i++) hall.update(0.05);
if (library) for (let i = 0; i < 20; i++) library.update(0.05, eye);
windTime.value = 3;
sky.update(0.016, new THREE.Vector3(v[0], v[1], v[2]), camera);
renderer.render(scene, camera);
renderer.render(scene, camera);
const info = renderer.info.render;
window.__bench = { view, calls: info.calls, triangles: info.triangles, colliders: (library ?? hall).colliders.length, spots: (library ?? hall).spots.length };
document.getElementById('tag').textContent = `${view}  ${hour}h  calls ${info.calls}  tris ${info.triangles}`;
