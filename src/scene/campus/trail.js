import * as THREE from 'three';
import { makeRng, makeBatch, soup, roughen, tintFaces, hash2 } from '../meshUtils.js';
import { TRAIL, TRAIL_HW, FORK, FALLS_TOP, PADS, trailNear } from './terrain.js';

// The Waterfall Trail (terrain.js lays its line and cuts it into the hillside):
// what stands on it and beside it. A dirt path through the jungle — roots across
// it, stones in it, steps of split logs pegged into it where it climbs the
// switchbacks' bends, and rough stone steps down the steep last stretch into
// the glade — walled along both sides by a string of colliders the jungle's
// growth hides (jungle.js plants its edges thick), so the only way along it is
// the way it goes.
//
//   buildTrail({ colliders, rng }) → { mesh, line, branch, length }
//     mesh     the logs, the stones and the roots: one mesh
//     line     the trail's middle line from the trailhead to the glade, [{ x, z }] — walking
//              straight from one point to the next stays on it (over the fork)
//     branch   the way on from the fork, up the stair cut in the crag, to the lip of the falls
//     length   how far it is from the trailhead to the glade, in paces

const EARTH = new THREE.Color(0x6b4f33);
const LOG = new THREE.Color(0x6a5238);
const LOG_END = new THREE.Color(0xb49064);
const STONE = new THREE.Color(0x8e8472);
const ROOT = new THREE.Color(0x5a4532);

const inPad = (x, z) => PADS.some((p) => x >= p.x0 - 0.05 && x <= p.x1 + 0.05 && z >= p.z0 - 0.05 && z <= p.z1 + 0.05);

export function buildTrail({ colliders, rng = makeRng(321) }) {
  const batch = makeBatch();
  const legs = [TRAIL.up, TRAIL.down];

  // ---------- the walls nobody sees: a string of posts along each side ----------
  const R = 0.3;
  const OFF = TRAIL_HW + R + 0.02;
  for (const leg of legs) {
    for (const side of [-1, 1]) {
      // the side's own line, then posts laid along it at an even spacing
      const line = leg.map((p) => ({ x: p.x - p.dz * OFF * side, z: p.z + p.dx * OFF * side }));
      let carry = 0;
      for (let i = 0; i < line.length - 1; i++) {
        const a = line[i];
        const b = line[i + 1];
        const L = Math.hypot(b.x - a.x, b.z - a.z);
        let at = carry;
        while (at <= L) {
          const x = a.x + ((b.x - a.x) * at) / L;
          const z = a.z + ((b.z - a.z) * at) / L;
          const t = trailNear(x, z);
          if (!(t && t.d < TRAIL_HW + R - 0.08) && !inPad(x, z)) colliders.push({ x, z, r: R, y0: (t?.y ?? 0) - 4, y1: (t?.y ?? 0) + 4 });
          at += 0.36;
        }
        carry = at - L;
      }
    }
  }

  // ---------- on the trail ----------
  const place = (geo, x, y, z, ry = 0, rz = 0) => batch.add(geo, { x, y, z, ry, rz });
  for (const [li, leg] of legs.entries()) {
    let nextStep = 0;
    let nextStone = 0.6;
    let nextRoot = 3 + rng() * 4;
    for (let i = 1; i < leg.length - 1; i++) {
      const p = leg[i];
      const grade = Math.abs(leg[i + 1].y - leg[i - 1].y) / Math.max(0.05, leg[i + 1].s - leg[i - 1].s);
      const ry = Math.atan2(p.dx, p.dz); // the trail's way, as a rotation about y
      // where it climbs: a step pegged across it every 0.7 — split logs on the switchbacks, stones on the way down
      if (grade > 0.11 && p.s >= nextStep && p.s > 0.8 && p.s < leg.at(-1).s - 0.6) {
        nextStep = p.s + (grade > 0.25 ? 0.55 : 0.75);
        if (li === 1 && grade > 0.2) {
          for (const k of [-0.55, 0, 0.55]) {
            const g = soup(new THREE.BoxGeometry(0.62, 0.16, 0.42));
            roughen(g, 0.04, Math.round(p.s * 17 + k * 10));
            tintFaces(g, (x, y, z, ny, c) => c.copy(STONE).multiplyScalar(0.85 + ny * 0.15 + hash2(Math.round(p.s * 9), Math.round(k * 9)) * 0.12));
            place(g, p.x - p.dz * k, p.y + 0.02, p.z + p.dx * k, ry + (rng() - 0.5) * 0.2);
          }
        } else {
          const log = soup(new THREE.CylinderGeometry(0.12, 0.13, TRAIL_HW * 2 - 0.1, 6, 1));
          tintFaces(log, (x, y, z, ny, c) => c.copy(Math.abs(y) > TRAIL_HW - 0.12 ? LOG_END : LOG).multiplyScalar(0.85 + hash2(Math.round(x * 30), Math.round(z * 30)) * 0.2));
          log.rotateZ(Math.PI / 2);
          place(log, p.x, p.y + 0.02, p.z, ry + Math.PI / 2 + (rng() - 0.5) * 0.1);
          // its pegs
          for (const k of [-1, 1]) {
            const peg = soup(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 4, 1));
            tintFaces(peg, (x, y, z, ny, c) => c.copy(LOG).multiplyScalar(0.8));
            place(peg, p.x - p.dz * k * (TRAIL_HW - 0.25) + p.dx * 0.16, p.y + 0.05, p.z + p.dx * k * (TRAIL_HW - 0.25) + p.dz * 0.16);
          }
        }
      }
      // stones, mostly by its edges
      if (p.s >= nextStone) {
        nextStone = p.s + 0.8 + rng() * 1.4;
        const side = rng() < 0.5 ? -1 : 1;
        const off = (TRAIL_HW - 0.15 - rng() * 0.5) * side;
        const s = 0.1 + rng() * 0.16;
        const g = soup(new THREE.IcosahedronGeometry(s, 0));
        roughen(g, s * 0.25, Math.round(p.s * 31));
        g.scale(1, 0.55, 1);
        tintFaces(g, (x, y, z, ny, c) => c.copy(STONE).multiplyScalar(0.8 + ny * 0.2));
        place(g, p.x - p.dz * off, p.y + 0.01, p.z + p.dx * off, rng() * 3);
      }
      // a root across it, from one side's tree to the other
      if (p.s >= nextRoot && grade < 0.2) {
        nextRoot = p.s + 5 + rng() * 6;
        const pts = [];
        const n = 6;
        const bend = (rng() - 0.5) * 0.8;
        for (let k = 0; k <= n; k++) {
          const u = -1.25 + (2.5 * k) / n; // across, in half-widths
          pts.push(new THREE.Vector3(-p.dz * u * TRAIL_HW + p.dx * bend * (1 - u * u) * 0.5, 0.03 + 0.05 * Math.sin(k * 1.7), p.dx * u * TRAIL_HW + p.dz * bend * (1 - u * u) * 0.5));
        }
        const g = soup(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.05 + rng() * 0.03, 4, false));
        tintFaces(g, (x, y, z, ny, c) => c.copy(ROOT).multiplyScalar(0.85 + ny * 0.2));
        place(g, p.x, p.y, p.z);
      }
    }
  }
  void EARTH;
  const mesh = batch.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: false, receive: true });
  mesh.name = 'trail';

  // ---------- the line, for the game (a waymark, a test walking it) ----------
  const thin = (leg, every) => leg.filter((p, i) => i === 0 || i === leg.length - 1 || Math.round(p.s / every) !== Math.round(leg[i - 1].s / every)).map((p) => ({ x: +p.x.toFixed(2), z: +p.z.toFixed(2) }));
  const up = thin(TRAIL.up, 1.0);
  const down = thin(TRAIL.down, 1.0);
  const forkMid = { x: (FORK.x0 + FORK.x1) / 2 + 0.4, z: (FORK.z0 + FORK.z1) / 2 + 0.6 };
  const line = [...up, forkMid, ...down];
  const branch = [forkMid, { x: FORK.x0 + 0.2, z: -46 }, { x: FALLS_TOP.x1 - 0.2, z: -46 }, { x: -12, z: -45.4 }, { x: -19.5, z: -44.6 }];
  return { mesh, line, branch, length: TRAIL.length };
}
