import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';

// SKELETON (being built)

const HALF = Math.PI / 2;

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'languages', clock, bridge: 'stone' });

  P.pad('plaza', [-38, 38, -30, 22], 0, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('north', [-38, 38, -72, -42], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-lip-w', [-38, -7, -42, -30], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-lip-e', [7, 38, -42, -30], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('north-steps', [-7, 7, -42, -30], 'z', 4.5, 0);
  P.pad('west', [-84, -42, -52, 38], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-n', [-42, -38, -52, -6], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-s', [-42, -38, 6, 22], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.stair('west-steps', [-42, -38, -6, 6], 'x', 1.5, 0);
  P.pad('east', [42, 84, -52, 38], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-n', [38, 42, -52, -6], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-s', [38, 42, 6, 22], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('east-steps', [38, 42, -6, 6], 'x', 0, 1.5);
  P.pad('dock-pad', [-20, 20, 30, 44], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-20, -5, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 20, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 22, 30], 'z', 0, -3);

  const PLACING = {
    french: { x: -54, z: -32, face: 'e' },
    spanish: { x: -54, z: -6, face: 'e' },
    portuguese: { x: -54, z: 22, face: 'e' },
    german: { x: -26, z: -47, face: 's' },
    russian: { x: 0, z: -47, face: 's' },
    chinese: { x: 26, z: -47, face: 's' },
    korean: { x: 54, z: -32, face: 'w' },
    japanese: { x: 54, z: -6, face: 'w' },
    hindi: { x: 54, z: 22, face: 'w' },
    italian: { x: -13, z: 10, face: 'e' },
    arabic: { x: 13, z: 10, face: 'w' },
  };
  const H = {};
  for (const id of hallsOf('languages')) {
    if (!PLACING[id]) throw new Error(`Manytongues: no plot for hall "${id}"`);
    H[id] = P.hall(id, PLACING[id], {});
  }

  P.dock({ x: 0, z: 44, face: 's' });
  P.bridge('west', { z: 8 });
  P.bridge('east', { z: 8 });
  P.advisor({ x: 9.5, z: 36, facing: -Math.PI * 0.8 });
  P.view({ id: 'north', label: 'look out north', x: 0, z: -69.6, y: 4.5, at: [0, -30, -400], line: 'x' });
  P.view({ id: 'east', label: 'look out east', x: 81.6, z: -20, y: 1.5, at: [400, -40, -60], line: 'x' });
  P.view({ id: 'south', label: 'look out south', x: -17.6, z: 42, y: -3, at: [-60, -40, 400], line: 'x' });
  return P.finish();
}
