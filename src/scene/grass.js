import * as THREE from 'three';
import { smoothstep, fbm2 } from './meshUtils.js';

// The colour of the grass at a spot, shared by every ground in the realm
// (Brackenley's, the road's, the Foregate's) and by the flora that grows on
// them: meadow-scale patches of lush and sunny green, with finer clumps gone
// dry or mossy. (It lived in terrain.js until the east road to the town was
// made walkable, 2026-12-03; terrain.js still hands it on.)

const LUSH = new THREE.Color(0x5b8c3e);
const MEADOW = new THREE.Color(0x80a54c);
const DRY = new THREE.Color(0xb0a95e);
const MOSS = new THREE.Color(0x4b7538);

export function grassTint(x, z, out) {
  const broad = fbm2(x * 0.045 + 3.7, z * 0.045 - 1.9, 3);
  const clump = fbm2(x * 0.21 + 31.4, z * 0.21 + 7.7, 2);
  out.copy(LUSH).lerp(MEADOW, smoothstep(broad, 0.32, 0.68));
  out.lerp(DRY, smoothstep(clump, 0.56, 0.86) * 0.55);
  out.lerp(MOSS, smoothstep(clump, 0.44, 0.16) * 0.5);
  return out;
}
