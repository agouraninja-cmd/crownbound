// A master's furniture for the benches (scripts/bench/chore.js and folk.js; a dev tool, not part of the game): what
// src/ascent/bodies.js's STATIONS asks of the place, stood as plain boards, boxes and drums — a stand-in for the
// places' own furniture, built where the numbers say, so that a picture shows whether the body meets it.
//   standStation(id) → { post, face }
//     post   what stands at his post, shown with his idle and his talk: her lectern, his table and the work on it,
//            her brazier
//     face   the stone he knocks on (Master Gervase's knock), shown with the knock
//   Both are in his own frame — origin at his feet, +z before him, +x his LEFT (a station's `aside` is to his right):
//   stand them where he stands, turned as he is.
import * as THREE from 'three';
import { STATIONS } from '../../src/ascent/bodies.js';

export function standStation(id) {
  const S = STATIONS[id];
  const post = new THREE.Group();
  const face = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: 0x6b4f33 });
  const stone = new THREE.MeshLambertMaterial({ color: 0x8d877c });
  let into = post;
  const put = (geo, m, x, y, z) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    into.add(o);
    return o;
  };
  if (S.lectern) {
    const L = S.lectern;
    const run = (L.far - L.near) / Math.cos(L.slope); // along the slope
    const desk = new THREE.Group(); // its frame: y 0 the book's top, +z up the slope from the near edge
    desk.position.set(0, L.nearUp, L.near);
    desk.rotation.x = -L.slope;
    const page = new THREE.MeshLambertMaterial({ color: 0xe9e0c8 });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(L.width / 2 - 0.03, 0.03, run - 0.04), page);
      p.position.set(s * (L.width / 4 - 0.005), -0.015, run / 2);
      desk.add(p);
    }
    const board = new THREE.Mesh(new THREE.BoxGeometry(L.width, 0.025, run), wood);
    board.position.set(0, -0.0425, run / 2);
    desk.add(board);
    desk.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
    post.add(desk);
    const mid = (L.near + L.far) / 2;
    put(new THREE.BoxGeometry(0.09, L.nearUp - 0.06, 0.09), wood, 0, (L.nearUp - 0.06) / 2, mid);
    put(new THREE.BoxGeometry(0.4, 0.06, L.far + 0.05 - L.clear), wood, 0, 0.03, (L.clear + L.far + 0.05) / 2);
  }
  if (S.table) {
    const T = S.table;
    put(new THREE.BoxGeometry(T.width, 0.05, T.depth), wood, 0, T.up - 0.025, T.near + T.depth / 2);
    for (const s of [-1, 1]) put(new THREE.BoxGeometry(0.06, T.up - 0.05, T.depth - 0.1), wood, s * (T.width / 2 - 0.15), (T.up - 0.05) / 2, T.near + T.depth / 2);
    const W = T.work;
    const wx = -(W.aside[0] + W.aside[1]) / 2;
    put(new THREE.BoxGeometry(W.aside[1] - W.aside[0], W.up, W.ahead[1] - W.ahead[0]), new THREE.MeshLambertMaterial({ color: 0x9b7b4e }), wx, T.up + W.up / 2, (W.ahead[0] + W.ahead[1]) / 2);
  }
  if (S.brazier) {
    const B = S.brazier;
    put(new THREE.CylinderGeometry(B.radius, B.radius * 0.7, B.depth, 12), new THREE.MeshLambertMaterial({ color: 0x3a3632 }), 0, B.rimUp - B.depth / 2, B.ahead);
    put(new THREE.CylinderGeometry(0.12, 0.15, B.rimUp - B.depth, 8), stone, 0, (B.rimUp - B.depth) / 2, B.ahead);
    const coals = put(new THREE.CylinderGeometry(B.radius - 0.04, B.radius - 0.04, 0.02, 12), new THREE.MeshBasicMaterial({ color: 0xff7a2a }), 0, B.rimUp - 0.05, B.ahead);
    coals.castShadow = false;
  }
  if (S.knock) {
    // the face he knocks on: a standing stone 1.2 wide, 1.7 tall, its face `ahead` before him
    into = face;
    put(new THREE.BoxGeometry(1.2, 1.7, 0.45), stone, -S.knock.aside, 0.85, S.knock.ahead + 0.225);
  }
  return { post, face };
}
