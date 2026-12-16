import * as THREE from 'three';
import { softDotTexture } from './sprites.js';
import { classicLighting } from '../state/prefs.js';

// Firelight seen through a window after dark: a soft glow hung a hand before
// each lit opening, so a lit house reads from across the green and not only as
// a small orange pane. All of them are ONE draw — additive points on the soft
// dot the sparks use — and they light nothing (the perf rule: no lamp is
// added). They are drawn only while there is a glow to show.
//
// spots: [{ x, y, z }] in the world; size: how wide a glow is, in the world's units.
// Returns { points, paint(fn) }: fn(i, out) puts spot i's colour into `out` (a THREE.Color, black = none).
export function createHalos(spots, { size = 1.6 } = {}) {
  const positions = new Float32Array(spots.length * 3);
  spots.forEach((s, i) => positions.set([s.x, s.y, s.z], i * 3));
  const colours = new Float32Array(spots.length * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  geo.computeBoundingSphere();
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size,
      sizeAttenuation: true,
      map: softDotTexture(),
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      fog: false,
    })
  );
  points.name = 'halos';
  points.visible = false;
  const c = new THREE.Color();
  function paint(fn) {
    let any = false;
    for (let i = 0; i < spots.length; i++) {
      c.setRGB(0, 0, 0);
      fn(i, c);
      colours[i * 3] = c.r;
      colours[i * 3 + 1] = c.g;
      colours[i * 3 + 2] = c.b;
      any ||= c.r + c.g + c.b > 0.002;
    }
    geo.attributes.color.needsUpdate = true;
    points.visible = any && !classicLighting(); // (the classic lighting, Settings: no glows)
  }
  return { points, paint };
}

// Where a glow hangs for a lit opening: the middle of its geometry (in the world), drawn `out` toward the open
// air from the middle of the house it is cut in (home: { x, z }).
export function haloSpot(geo, home, out = 0.3) {
  geo.computeBoundingBox();
  const m = geo.boundingBox.getCenter(new THREE.Vector3());
  const dx = m.x - home.x;
  const dz = m.z - home.z;
  const d = Math.hypot(dx, dz) || 1;
  return { x: m.x + (dx / d) * out, y: m.y, z: m.z + (dz / d) * out };
}
