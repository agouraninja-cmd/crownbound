// The horse's gaits measured in plain node (a dev tool, not the game): one saddled horse driven along at each
// speed, its group moved and turned by the same speed and turn it is told, stepped at a fixed 1/60 s — and for
// every time a hoof is down, how far its toe slid on the ground and how far off the ground it stood.
//   node scripts/bench/gait-node.mjs            every speed, a turn, a stop from the canter, backing
//   node scripts/bench/gait-node.mjs 5 8         just these speeds
// Prints a line a run: the gait, strides a second, the slide (worst, and as a share of the ground he covered
// while that hoof was down), the toe's height while down (worst), the lowest any sole went (under 0 = through
// the ground), the saddle's travel, and any NaN.
import * as THREE from 'three';
import { buildHorse, GAITS } from '../../src/scene/horse.js';

const DT = 1 / 60;

// one run: `plan(t)` → { speed, turn } at time t; `seconds` long; measured after `settle` seconds
export function run(plan, seconds, { settle = 1.5, seed = 5 } = {}) {
  const steps = [];
  const h = buildHorse({ saddled: true, seed, onStep: (w, fore) => steps.push({ w, fore }) });
  const g = h.group;
  const legs = h.parts.legs;
  // the low joint's rest place in the rig: a point of the hoof as he stands, carried into its frame
  const lowRest = legs.map((l) => l.top.position.clone().add(l.mid.position).add(l.low.position));
  const toeLocal = legs.map((l, i) => l.toe.clone().sub(lowRest[i]));
  const heelLocal = legs.map((l, i) => l.heel.clone().sub(lowRest[i]));
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();
  const worldOf = (i, local, out) => out.copy(local).applyMatrix4(legs[i].low.matrixWorld);

  const down = [null, null, null, null]; // per leg, while down: where its toe was put, and the body there
  // the quickest any joint turned in one step (a pop shows here) and where
  const joints = [];
  for (const l of legs) joints.push(l.top, l.mid, l.low);
  joints.push(h.parts.body, h.parts.neck, h.parts.crest, h.parts.head);
  const was = joints.map((j) => j.quaternion.clone());
  const stats = { jerk: 0, jerkAt: 0, slide: 0, slideShare: 0, slides: [], toeY: 0, lowest: Infinity, nan: false, lift: [Infinity, -Infinity], pitch: [Infinity, -Infinity], roll: [Infinity, -Infinity], stances: 0 };
  const n = Math.round(seconds / DT);
  let travelled = 0;
  for (let s = 0; s < n; s++) {
    const t = s * DT;
    const { speed = 0, turn = 0 } = plan(t);
    // the caller's part: move and turn the group by what he is told
    g.rotation.y += turn * DT;
    g.position.x += Math.sin(g.rotation.y) * speed * DT;
    g.position.z += Math.cos(g.rotation.y) * speed * DT;
    travelled += Math.abs(speed) * DT;
    h.update(DT, { speed, turn });
    g.updateMatrixWorld(true);
    joints.forEach((j, k) => {
      const turned = was[k].angleTo(j.quaternion);
      if (t >= settle && turned > stats.jerk) {
        stats.jerk = turned;
        stats.jerkAt = t;
      }
      was[k].copy(j.quaternion);
    });
    const stance = h.stance;
    for (let i = 0; i < 4; i++) {
      const toe = worldOf(i, toeLocal[i], p);
      const heel = worldOf(i, heelLocal[i], q);
      if (![toe.x, toe.y, toe.z, heel.y].every(Number.isFinite)) stats.nan = true;
      if (t < settle) continue;
      stats.lowest = Math.min(stats.lowest, toe.y, heel.y);
      if (stance[i]) {
        if (!down[i]) down[i] = { x: toe.x, z: toe.z, travelled, slide: 0 };
        const d = down[i];
        d.slide = Math.max(d.slide, Math.hypot(toe.x - d.x, toe.z - d.z));
        stats.toeY = Math.max(stats.toeY, Math.abs(toe.y));
      } else if (down[i]) {
        const d = down[i];
        const covered = travelled - d.travelled;
        stats.slide = Math.max(stats.slide, d.slide);
        if (covered > 0.05) stats.slides.push(d.slide / covered);
        stats.stances++;
        down[i] = null;
      }
    }
    if (t >= settle) {
      const sd = h.saddle;
      stats.lift[0] = Math.min(stats.lift[0], sd.lift);
      stats.lift[1] = Math.max(stats.lift[1], sd.lift);
      stats.pitch[0] = Math.min(stats.pitch[0], sd.pitch);
      stats.pitch[1] = Math.max(stats.pitch[1], sd.pitch);
      stats.roll[0] = Math.min(stats.roll[0], sd.roll);
      stats.roll[1] = Math.max(stats.roll[1], sd.roll);
    }
  }
  stats.slides.sort((a, b) => a - b);
  stats.slideShare = stats.slides.length ? stats.slides[stats.slides.length - 1] : 0;
  stats.slideMedian = stats.slides.length ? stats.slides[Math.floor(stats.slides.length / 2)] : 0;
  stats.steps = steps.length;
  return { h, stats };
}

const fmt = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : String(x));
function report(name, { stats }, seconds) {
  console.log(
    `${name.padEnd(22)} slide ${fmt(stats.slide)} (worst ${fmt(stats.slideShare * 100, 1)}% · median ${fmt(stats.slideMedian * 100, 1)}%)` +
      `  toe up ${fmt(stats.toeY)}  lowest ${fmt(stats.lowest)}  lift ${fmt(stats.lift[0])}…${fmt(stats.lift[1])}` +
      `  pitch ${fmt(stats.pitch[0])}…${fmt(stats.pitch[1])}  roll ${fmt(stats.roll[0])}…${fmt(stats.roll[1])}` +
      `  steps ${(stats.steps / seconds).toFixed(1)}/s  quickest turn ${fmt(stats.jerk, 2)} rad/step at ${fmt(stats.jerkAt, 2)}s${stats.nan ? '  NaN!' : ''}`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2).map(Number).filter(Number.isFinite);
  const speeds = args.length ? args : [0.6, 1.5, 2.6, 3.5, 5, 6, 8, 11, 12.5, 14];
  console.log('gaits:', GAITS.map((g) => `${g.name} to ${g.to}`).join(' · '));
  for (const v of speeds) {
    // brought up to speed over a second, then held
    report(`speed ${v}`, run((t) => ({ speed: v * Math.min(1, t) }), 7), 7);
  }
  if (!args.length) {
    report('turn: canter 8, 1 rad/s', run((t) => ({ speed: 8 * Math.min(1, t), turn: t > 1.5 ? 1 : 0 }), 7), 7);
    report('turn: walk 1.5, 1 rad/s', run((t) => ({ speed: 1.5 * Math.min(1, t), turn: t > 1.5 ? 1 : 0 }), 7), 7);
    report('turn on the spot 1.2', run((t) => ({ speed: 0, turn: t > 0.5 ? 1.2 : 0 }), 6, { settle: 0.5 }), 6);
    report('backing 1', run((t) => ({ speed: -1 * Math.min(1, t) }), 6), 6);
    // every gait in turn and back: up to 14 over ten seconds, down to a stand over six
    report('sweep 0→14→0', run((t) => ({ speed: t < 10 ? 1.4 * t : Math.max(0, 14 - (t - 10) * 2.4) }), 18, { settle: 0.5 }), 18);
    report('set off at once to 6', run((t) => ({ speed: t < 1 ? 0 : 6 }), 4, { settle: 0.9 }), 4);
    report('stop dead from 10', run((t) => ({ speed: t < 3 ? 10 * Math.min(1, t) : 0 }), 6, { settle: 2.9 }), 6);
    report('stop from canter', run((t) => ({ speed: t < 3 ? 8 : Math.max(0, 8 - (t - 3) * 8) }), 7, { settle: 2.5 }), 7);
  }
}
