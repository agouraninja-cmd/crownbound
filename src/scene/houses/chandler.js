import * as THREE from 'three';
import { WASH, TIMBER } from '../cottage.js';
import { lump, cone, span } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_PALE, WOOD_DARK, STONE, STONE_DARK, IRON } from '../kit.js';

// The chandler's house, past the shepherd's at the end of its own lane: a
// widow and her grown daughter make the village's lights here — rushlights
// for every night, and tallow dips for a house that can spare the fat. An
// unwashed earth house on earthfast posts of old dark oak under a hipped roof
// of reed, the smoke let out at a gablet; the garth and the wood behind and at the end,
// as at any door. What sets it apart is the work, and the whole yard shows it:
//   - green rushes cut from the wet ground, heaped at the end of the bench
//     where the daughter sits to peel them;
//   - the peeled piths in bundles, leaned on a rack at the far end to dry;
//   - a little fire-pit out in the yard, well off the thatch, a crock of fat
//     on an iron trivet over it, and a board beside it where the dipped
//     rushes are laid to set, an iron rush-holder at its end;
//   - and under the front eave, where the lane sees them, the tallow dips
//     hung in pairs by their wicks from a rod.
//
// Someone is at home here (src/folk/): so the front door is live, and the
// house marks c.mark('seat') where the daughter sits to peel rushes and
// c.mark('light') where her rushlight burns.
//
// Kept clear for the folk and their callers: the ground before the front wall
// from her seat to the door, a long step straight out before her seat and
// before the door, and the way from the door out to the yard's front edge
// (the lane leaves the door and bends away toward -u). The fire is kept well
// away from the door, her bench and the thatch.

const TAU = Math.PI * 2;

const TALLOW = 0xe9dfc0; // a dip: mutton fat, creamy
const DIPPED = 0xcdb57c; // a rush dipped in the fat: yellowed, and greasy dark at the ends
const RUSH = 0x5d7a3a; // green rushes, fresh from the wet ground
const RUSH_DARK = 0x4a6630;
const PITH = 0xddd7b0; // the peeled pith, pale as tow
const WICKER = 0xa98a55;
const WITHY = 0x8a6d43;
const FIRE = 0xe8782c; // embers
const FLAME = 0xf7b24a;
const ASH = 0xbdb8ab;
const SCORCH = 0x3a3029; // the burnt earth about the pit
const CHAR = 0x2a211a;
const CROCK = 0x4d3e32; // a clay crock, smoked nearly black

const UP = new THREE.Vector3(0, 1, 0);
// a round length from a to b ([x, y, z] each) in group g, r0 at a and r1 at b
function rod(g, a, b, r0, r1, colour, { seg = 5, shadow = true } = {}) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const m = mesh(cyl(r1, r0, va.distanceTo(vb), seg), colour, { shadow });
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, vb.clone().sub(va).normalize());
  g.add(m);
  return m;
}

// a circle collider for a piece standing turned ry at (u, v), its own (x, z) carried into the house's frame
function solidTurned(c, u, v, ry, x, z, r) {
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  c.solid(u + x * cos + z * sin, v - x * sin + z * cos, r);
}

const SEAT_HIGH = 0.243; // the seat that suits the folk of this village (FIGURE.seat, src/folk/figure.js)
const FEET_OUT = 0.24; // …and the ground her feet are on is this far out before the plank's middle

// The daughter's bench: a low form on four splayed stakes, free of the wall,
// on the door's -u side. She sits at its door end. At her right hand on the
// plank, a basket with the green rushes stood up in it; at the bench's far
// foot, the peeled ones laid in a heap. Her rushlight's cleft stick is in the
// wall at her left. Nothing here stops a man: she herself does, while she sits.
function rushBench(c, at) {
  const g = c.onWall('front', at);
  const { rng } = c;
  const earth = (x, z) => c.ground(at + x, c.hz + z);
  const out = 0.36; // the plank's middle, out from the wall
  const sitsAt = 0.15; // where along it she sits
  const top = earth(sitsAt, out + FEET_OUT) + SEAT_HIGH;
  g.add(mesh(box(1.0, 0.055, 0.3), WOOD_PALE, { y: top - 0.0275, z: out }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * 0.38;
      const z = out + sz * 0.09;
      const foot = earth(x, z) - 0.09;
      g.add(mesh(cyl(0.027, 0.034, top - 0.03 - foot, 5), WOOD_DARK, { x: x + sx * 0.025, y: (top - 0.03 + foot) / 2, z: z + sz * 0.025, rz: sx * 0.13, rx: -sz * 0.13 }));
    }
  }
  // the long basket at her right hand (away from the door), the green rushes laid along it, their tips over its end
  const bx = sitsAt - 0.47;
  const basket = mesh(cyl(0.12, 0.1, 0.08, 7), WICKER, { x: bx, y: top + 0.04, z: out });
  basket.scale.x = 1.55;
  g.add(basket);
  const rim = mesh(cyl(0.125, 0.125, 0.018, 7), tone(WICKER, 0.82), { x: bx, y: top + 0.08, z: out });
  rim.scale.x = 1.55;
  g.add(rim);
  for (let i = 0; i < 9; i++) {
    const len = 0.62 + rng() * 0.2;
    g.add(mesh(cone(0.014, len, 3), tone(i % 3 ? RUSH : RUSH_DARK, 0.88 + rng() * 0.24), {
      x: bx - len / 2 + 0.22, y: top + 0.085 + (i % 3) * 0.012, z: out - 0.08 + (i % 5) * 0.04 + (rng() - 0.5) * 0.02, rz: Math.PI / 2 + (rng() - 0.5) * 0.08, ry: (rng() - 0.5) * 0.12, shadow: false,
    }));
  }
  // the peeled ones, laid in a heap at the far foot as she finishes each
  for (let i = 0; i < 7; i++) {
    const len = 0.48 + rng() * 0.12;
    g.add(mesh(box(len, 0.013, 0.013), tone(PITH, 0.92 + rng() * 0.12), {
      x: -0.62 + (rng() - 0.5) * 0.06, y: earth(-0.62, out) + 0.008 + (i % 3) * 0.012, z: out - 0.04 + (i % 5) * 0.026, ry: (rng() - 0.5) * 0.14, shadow: false,
    }));
  }
  // her light: a cleft stick in the wall at her left, a peeled rush nipped in it
  const lx = sitsAt + 0.32;
  g.add(mesh(box(0.024, 0.024, 0.36), WOOD_DARK, { x: lx, y: 0.7, z: 0.15, rx: -0.42 }));
  g.add(mesh(box(0.01, 0.2, 0.01), 0xd8cfa0, { x: lx, y: 0.79, z: 0.3, rx: 0.5 }));
  // where she sits; and where that light burns
  c.mark('seat', at + sitsAt, c.hz + out, { y: top });
  c.mark('light', at + lx, c.hz + 0.345, { y: 0.9 });
}

// The dips, hung to harden under the front eave: a rod on pegs driven into the
// wall, and on it the last dipping's dips in pairs, one wick looped over the
// rod with a dip at either end (the fat runs to the foot, so each is thicker
// there). `from` and `to`: where along the front wall the rod runs.
function dipRod(c, from, to) {
  const { rng } = c;
  const g = c.onWall('front', 0);
  const y = 1.37; // the rod, under the eave's straw
  const out = 0.17;
  const pegs = [from + 0.08, (from + to) / 2, to - 0.08];
  for (const x of pegs) g.add(mesh(box(0.045, 0.045, 0.22), tone(TIMBER.old, 0.9 + rng() * 0.2), { x, y: y - 0.04, z: 0.1 }));
  g.add(mesh(cyl(0.019, 0.021, to - from + 0.12, 5), WOOD_PALE, { x: (from + to) / 2, y, z: out, rz: Math.PI / 2 }));
  const n = 14;
  for (let i = 0; i < n; i++) {
    const x = from + 0.16 + (i * (to - from - 0.32)) / (n - 1);
    if (pegs.some((p) => Math.abs(p - x) < 0.05)) continue; // the peg is there
    const len = 0.17 + rng() * 0.06;
    // (open at the ends: a dip's ends are too small to be seen, and the row is long)
    for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.011, 0.018, len, 4, 1, true), tone(TALLOW, 0.9 + rng() * 0.12), { x, y: y - 0.024 - len / 2, z: out + s * 0.026, ry: rng() }));
  }
}

// The green rushes, as they were carried home from the wet ground: a heap of
// them laid lengthways, one bundle still tied on the top and loose ones thrown
// over it. At (u, v), turned ry.
function rushHeap(c, u, v, ry) {
  const { rng } = c;
  const g = c.at(u, v, ry);
  const heap = mesh(lump(0.3), RUSH_DARK, { y: 0.04, ry: 0.3 });
  heap.scale.set(0.95, 0.42, 1.9);
  g.add(heap);
  g.add(mesh(cyl(0.075, 0.065, 1.05, 6), tone(RUSH, 1.05), { x: 0.06, y: 0.17, z: 0.02, rx: Math.PI / 2 + 0.1, rz: 0.12 }));
  g.add(mesh(cyl(0.08, 0.08, 0.04, 6), WITHY, { x: 0.065, y: 0.172, z: 0.06, rx: Math.PI / 2 + 0.1, rz: 0.12, shadow: false }));
  for (let i = 0; i < 9; i++) {
    const len = 0.85 + rng() * 0.35;
    g.add(mesh(cone(0.017, len, 3), tone(rng() < 0.5 ? RUSH : RUSH_DARK, 0.86 + rng() * 0.32), {
      x: (rng() - 0.5) * 0.42, y: 0.1 + rng() * 0.08, z: (rng() - 0.5) * 0.3, rx: Math.PI / 2 + (rng() - 0.5) * 0.2, rz: (rng() - 0.5) * 0.7, shadow: false,
    }));
  }
  c.solid(u, v - 0.25, 0.32);
  c.solid(u, v + 0.25, 0.32);
}

// The drying rack: two forked stakes and a rail at the waist, running along v
// at `u`, and the peeled piths in sheaves leaned on it from either side, their
// heads crossing over the rail — each sheaf tied at the waist, so it is narrow
// there and spreads above and below.
function rushRack(c, u, v0, v1) {
  const { rng, g } = c;
  const rail = 0.8;
  const railAt = (v) => c.ground(u, v) + rail + 0.03; // the rail's top along its length
  const stake = () => tone(WOOD_DARK, 0.9 + rng() * 0.25);
  for (const v of [v0, v1]) {
    const y0 = c.ground(u, v);
    span(g, [u, y0 - 0.2, v], [u, y0 + rail + 0.02, v], 0.05, 0.05, stake());
    for (const s of [-1, 1]) span(g, [u, y0 + rail - 0.06, v], [u + s * 0.07, y0 + rail + 0.12, v], 0.03, 0.03, stake()); // the fork
  }
  const ya = railAt(v0);
  const yb = railAt(v1);
  const over = 0.14;
  const k = over / (v1 - v0);
  span(g, [u, ya - (yb - ya) * k, v0 - over], [u, yb + (yb - ya) * k, v1 + over], 0.045, 0.045, WOOD_PALE);
  // the sheaves, leaned from both sides, a few to each side, no two alike: each a
  // handful of piths bound at the waist, so they cross there and fan out at both ends
  const slots = 5;
  for (let i = 0; i < slots; i++) {
    for (const s of [-1, 1]) {
      const v = v0 + 0.2 + ((i + (s > 0 ? 0.2 : 0.7)) * (v1 - v0 - 0.4)) / slots + (rng() - 0.5) * 0.08;
      const lean = 0.34 + rng() * 0.1;
      const foot = new THREE.Vector3(u + s * lean, c.ground(u + s * lean, v) - 0.02, v + (rng() - 0.5) * 0.08);
      const head = new THREE.Vector3(u - s * (0.06 + rng() * 0.05), railAt(v) + 0.16 + rng() * 0.12, v + (rng() - 0.5) * 0.14);
      const waist = foot.clone().lerp(head, 0.55);
      const along = head.clone().sub(foot).normalize();
      const half = foot.distanceTo(head) / 2;
      const colour = tone(PITH, 0.86 + rng() * 0.18);
      for (let k = 0; k < 5; k++) {
        const d = along.clone().add(new THREE.Vector3((rng() - 0.5) * 0.24, 0, (rng() - 0.5) * 0.24)).normalize();
        const strand = mesh(new THREE.CylinderGeometry(0.011, 0.011, half * 2 * (0.94 + rng() * 0.1), 3, 1, true), tone(colour, 0.94 + rng() * 0.12), { shadow: k < 3 });
        strand.position.copy(waist).addScaledVector(d, (rng() - 0.5) * 0.06);
        strand.quaternion.setFromUnitVectors(UP, d);
        g.add(strand);
      }
      const tie = mesh(cyl(0.028, 0.028, 0.035, 4), WITHY, { shadow: false });
      tie.position.copy(waist);
      tie.quaternion.setFromUnitVectors(UP, along);
      g.add(tie);
    }
  }
  for (let v = v0; v <= v1 + 1e-6; v += (v1 - v0) / Math.ceil((v1 - v0) / 0.4)) c.solid(u, v, 0.3);
}

// The winter's wood for the hearth, split and stacked against the wall in a
// short stack: at (u, v), turned ry (its length along the group's x, the
// split ends out toward +z).
function billets(c, u, v, ry) {
  const { rng } = c;
  const g = c.at(u, v, ry);
  // each a quarter of a log: a wedge, pale where it was split, laid every way up
  const rows = [6, 5, 3];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.19 + (rng() - 0.5) * 0.03;
      g.add(mesh(cyl(0.085, 0.085, 0.46 + rng() * 0.06, 3), tone(rng() < 0.7 ? WOOD_PALE : WOOD, 0.8 + rng() * 0.3), { x, y: 0.06 + row * 0.12, z: (rng() - 0.5) * 0.05, rx: Math.PI / 2, ry: rng() * TAU }));
    }
  });
  for (const x of [-0.32, 0.32]) solidTurned(c, u, v, ry, x, 0, 0.3);
}

// The fire-pit, out in the yard and well off the thatch: a ring of field
// stones on scorched earth, ash in it and embers glowing under the trivet;
// on the trivet's iron ring a crock of fat melting, a stick to stir it.
function firePit(c, u, v) {
  const { rng } = c;
  const g = c.at(u, v);
  g.add(mesh(cyl(0.44, 0.48, 0.04, 8), SCORCH, { y: 0, shadow: false }));
  g.add(mesh(cyl(0.25, 0.27, 0.03, 8), ASH, { y: 0.03, ry: 0.3, shadow: false }));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + rng() * 0.3;
    const r = 0.075 + rng() * 0.03;
    const stone = mesh(lump(r), tone(rng() < 0.5 ? STONE : STONE_DARK, 0.85 + rng() * 0.25), { x: Math.cos(a) * 0.32, y: r * 0.45, z: Math.sin(a) * 0.32, ry: rng() * TAU });
    stone.scale.y = 0.75;
    g.add(stone);
  }
  // the ends of the sticks that feed it, burnt black where they meet
  for (const a of [0.5, 2.6, 4.5]) g.add(mesh(box(0.3, 0.04, 0.045), CHAR, { x: Math.cos(a) * 0.15, y: 0.06, z: Math.sin(a) * 0.15, ry: -a, rz: 0.12 }));
  // …and more laid ready on the ground beside it
  for (let i = 0; i < 4; i++) g.add(mesh(box(0.55 + rng() * 0.15, 0.04, 0.04), tone(WOOD, 0.75 + rng() * 0.3), { x: 0.2 + (rng() - 0.5) * 0.1, y: 0.025 + (i > 2 ? 0.04 : 0), z: -0.58 - i * 0.05, ry: (rng() - 0.5) * 0.25 }));
  c.ember(box(0.12, 0.03, 0.09), FIRE, { x: 0.02, y: 0.055, z: -0.02, ry: 0.4, in: g });
  c.ember(box(0.08, 0.035, 0.06), FIRE, { x: -0.07, y: 0.055, z: 0.06, ry: 1.2, in: g });
  c.ember(box(0.045, 0.07, 0.045), FLAME, { x: 0.01, y: 0.09, z: 0.02, ry: 0.7, in: g });
  // the trivet: an iron ring on three splayed legs
  const ringY = 0.3;
  const ring = mesh(new THREE.TorusGeometry(0.13, 0.012, 3, 8), IRON, { y: ringY, rx: Math.PI / 2 });
  g.add(ring);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.3;
    rod(g, [Math.cos(a) * 0.2, 0.02, Math.sin(a) * 0.2], [Math.cos(a) * 0.13, ringY, Math.sin(a) * 0.13], 0.011, 0.011, IRON, { seg: 4 });
  }
  // the crock of fat, sat in the ring
  const y0 = ringY - 0.04;
  g.add(mesh(cyl(0.12, 0.1, 0.08, 8), tone(CROCK, 0.8), { y: y0 + 0.04 }));
  g.add(mesh(cyl(0.14, 0.12, 0.1, 8), CROCK, { y: y0 + 0.13 }));
  g.add(mesh(cyl(0.125, 0.14, 0.04, 8), tone(CROCK, 1.1), { y: y0 + 0.2 }));
  g.add(mesh(cyl(0.115, 0.115, 0.01, 8), TALLOW, { y: y0 + 0.215, shadow: false })); // the fat, melted clear at the top
  for (const s of [-1, 1]) g.add(mesh(box(0.05, 0.03, 0.04), tone(CROCK, 1.05), { x: s * 0.15, y: y0 + 0.17 })); // its lugs
  rod(g, [-0.04, y0 + 0.12, 0.02], [0.2, y0 + 0.5, -0.07], 0.012, 0.012, WOOD_PALE, { seg: 4 }); // the stirring stick
  c.smokeAt(u, c.ground(u, v) + 0.6, v);
  c.solid(u, v, 0.44);
}

// The board the dipped rushes are laid across to set: a plank on two stones,
// along its length a row of rushlights fresh from the crock, and at its end
// an iron rush-holder on a wooden foot, a rushlight nipped in its jaws.
function coolingBoard(c, u, v, ry) {
  const { rng } = c;
  const g = c.at(u, v, ry);
  for (const s of [-1, 1]) {
    const stone = mesh(lump(0.13), tone(STONE, 0.88 + rng() * 0.2), { x: s * 0.36, y: 0.08, ry: rng() * TAU });
    stone.scale.y = 0.85;
    g.add(stone);
  }
  g.add(mesh(box(1.0, 0.04, 0.26), tone(WOOD_PALE, 0.88 + rng() * 0.1), { y: 0.2 }));
  for (let i = 0; i < 7; i++) {
    const len = 0.46 + rng() * 0.1;
    g.add(mesh(box(0.012, 0.012, len), tone(DIPPED, 0.88 + rng() * 0.18), { x: -0.36 + i * 0.09, y: 0.226, z: (rng() - 0.5) * 0.05, ry: (rng() - 0.5) * 0.12, shadow: false }));
  }
  // the rush-holder: a block, an iron stem, and the nip at its head
  const hx = 0.43;
  g.add(mesh(box(0.1, 0.05, 0.1), WOOD, { x: hx, y: 0.245 }));
  g.add(mesh(box(0.012, 0.2, 0.012), IRON, { x: hx, y: 0.37 }));
  g.add(mesh(box(0.012, 0.06, 0.012), IRON, { x: hx + 0.015, y: 0.48, rz: -0.3, shadow: false }));
  g.add(mesh(box(0.012, 0.06, 0.012), IRON, { x: hx - 0.015, y: 0.48, rz: 0.3, shadow: false }));
  g.add(mesh(box(0.008, 0.26, 0.008), DIPPED, { x: hx + 0.04, y: 0.52, rz: -0.75, shadow: false }));
  for (const x of [-0.3, 0.3]) solidTurned(c, u, v, ry, x, 0, 0.24);
}

export default {
  id: 'chandler',
  name: 'The chandler’s house',
  note: 'The chandler’s house — green rushes heaped and peeled ones drying, tallow dips hung under the eaves, and fat melting over a fire in the yard.',
  build(c) {
    const [, doorAt] = c.plot.door;
    c.shell({ eave: 1.55, pitch: 52, walls: 'daub', wash: WASH.earth, frame: 'post', timber: TIMBER.old, roof: 'hip', thatch: 'reed', moss: 2 });
    c.door(...c.plot.door, { live: true, open: 0.45 });
    c.door('back', doorAt); // the passage runs through, out to the garth
    c.window('front', -1.85, { shutter: 'side', hinge: 1 }); // over the bench: the light she peels by
    c.window('back', 1.3);
    c.smoke('gablet', 1); // the hearth's smoke leaves at the ridge's +u end

    // before the house: the bench, the green rushes heaped past its end, and the dips under the eave
    rushBench(c, doorAt - 1.3);
    rushHeap(c, -3.2, 2.55, 0);
    dipRod(c, 0.25, 2.45);

    // at the -u end, the peeled piths drying on their rack
    rushRack(c, -3.3, -1.45, 1.05);

    // out in the front yard toward +u, clear of the door and the thatch: the fire, its stool, its board, a pail
    firePit(c, 2.3, 3.15);
    c.stool(1.55, 3.3);
    coolingBoard(c, 3.25, 2.45, Math.PI / 2);
    c.bucket(3.0, 3.55, { water: true });
    c.beast(0.95, 3.45, { kind: 'hen', ry: 2.4 });
    c.beast(1.4, 2.5, { kind: 'hen', ry: -0.6 });

    // the +u end, under the gablet: the wood for the hearth stacked against the wall, and the
    // cat asleep on it (no mouse gets at the tallow in this house)
    billets(c, 3.08, -0.55, Math.PI / 2);
    c.beast(3.08, -0.5, { kind: 'cat', lift: 0.33, ry: 1.2 });

    // behind: a garth of worts and leeks either side of the back door's way, the rain butt at the corner, the dung heap
    c.bed(-2.45, -3.05, -1.15, -2.4, { crop: 'worts' });
    c.bed(0.15, -3.05, 1.55, -2.4, { crop: 'leeks' });
    c.barrel(2.95, -1.97, { lid: false, r: 0.26, h: 0.72 });
    c.midden(2.45, -2.75, { r: 0.4 });
    c.tool(1.9, -2.0, { kind: 'spade', ry: Math.PI });
  },
};
