import * as THREE from 'three';
import { mesh } from '../meshUtils.js';

// All targets come from the very same pedestals as the E prompts. Even a
// caller holding a stale menu cannot point the network at an arbitrary x,z.
export function buildConsoles({ scene, g, colliders, spots, places, stations }) {
  const crystals = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.27),
    new THREE.MeshBasicMaterial({ color: 0x88fff0 }), stations.length);
  const pose = new THREE.Object3D();
  const arrivals = {};
  for (const s of stations) {
    const { id, x, y, z } = s;
    for (const [dy, r, h, color] of [[.11,.69,.22,0x483129], [.25,.52,.09,0xf1b650],
      [.65,.32,.78,0x195048], [1,.43,.14,0xf1b650], [1.08,.36,.04,0x2f9c97]]) {
      g.add(mesh(new THREE.CylinderGeometry(r, r * 1.05, h, 8), color, { x, y: y + dy, z }));
    }
    for (const t of [0,Math.PI/2]) g.add(mesh(new THREE.TorusGeometry(.55,.036,5,24), 0xf6b54d,
      { x, y: y + 1.64, z, ry: t }));
    colliders.push({ x, z, r: .62, y0: y - .2, y1: y + 2.2 });
    const prompt = { id: 'console:' + id, kind: 'console', station: id, label: 'use the teleport map', x, y, z, radius: 2.35 };
    spots.push(prompt);
    arrivals[id] = places[prompt.id] = { x, y, z: z + 1.65, facing: Math.PI };
  }
  scene.add(crystals);
  let time = 0;
  const active = id => spots.some(s => s.kind === 'console' && s.station === id && !s.off);
  function update(dt) {
    time += dt;
    stations.forEach(({x,y,z}, i) => {
      pose.position.set(x, y + 1.65 + .07 * Math.sin(time * 2 + i), z);
      pose.rotation.y = time * 1.8;
      pose.scale.set(1,1.5,1);
      pose.updateMatrix();
      crystals.setMatrixAt(i, pose.matrix);
    });
    crystals.instanceMatrix.needsUpdate = true;
  }
  update(0);
  return {
    update, arrivals,
    destinations: () => stations.filter(s => active(s.id)),
    resolve(from, to, pos) {
      const src = stations.find(s => s.id === from);
      if (!src || from === to || !active(from) || !active(to) || !stations.some(s => s.id === to)) return null;
      if (Math.hypot(src.x - pos.x, src.z - pos.z) > 2.35 || Math.abs(src.y - pos.y) > 1.3) return null;
      return arrivals[to];
    },
  };
}
