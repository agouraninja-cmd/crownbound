import { WASH, TIMBER, THATCHES } from '../cottage.js';
import { span } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, ROPE } from '../kit.js';

// The farmhouse: Roger the farmer's, six paces from the wheat field's fence
// with its door looking at the gate (the plough is laid by between them). A
// plain, well-kept house — sound thatch, whole daub — and everything about it
// is the field's: a small barn behind where the seed corn is kept dry, sacks
// by the door, a flail and a winnowing basket, the dung heap that feeds the
// ground, a rick of last year's straw, and the bench he watches his wheat from
// of an evening.
//
// It stood here as the thatcher's cottage until The Farmer's Hand (2026-12-12),
// its front slope half new-laid; the roof is whole now, and the man is a
// farmer. He lives in src/folk/farmer.js, and the spots his day takes him to
// (FARMER.stations there) are set beside what this file builds: move a thing
// here and move his station with it.

const SACKING = 0xb9a67c;
const GRAIN = 0xd8b866;
const BARN_THATCH = THATCHES.straw;

// a sack of corn stood on the ground: tied at the neck, or open with the grain showing
function cornSack(c, u, v, { r = 0.22, h = 0.5, lean = 0, ry = 0, open = false, colour = SACKING } = {}) {
  const g = c.at(u, v, ry);
  const body = mesh(cyl(r * 0.82, r, h, 7), colour, { y: h / 2, rz: lean });
  g.add(body);
  if (open) {
    g.add(mesh(cyl(r * 0.86, r * 0.86, 0.05, 7), tone(colour, 0.86), { y: h + 0.01, rz: lean }));
    g.add(mesh(cyl(r * 0.74, r * 0.74, 0.04, 7), GRAIN, { y: h + 0.02, rz: lean, shadow: false }));
  } else {
    g.add(mesh(cyl(r * 0.3, r * 0.8, 0.14, 6), tone(colour, 0.94), { y: h + 0.06, rz: lean }));
    g.add(mesh(cyl(r * 0.34, r * 0.34, 0.035, 6), ROPE, { y: h + 0.1, rz: lean, shadow: false }));
  }
}

// The flail he threshes with: a long handstaff and a short swingle joined by a
// leather thong, leaned up against a wall (its foot at the sub's origin).
function flail(g) {
  g.add(mesh(box(0.035, 1.35, 0.035), WOOD_PALE, { y: 0.66, rx: -0.16 }));
  g.add(mesh(box(0.05, 0.62, 0.05), tone(WOOD_DARK, 1.1), { x: 0.09, y: 1.02, z: -0.2, rx: -0.16, rz: 0.28 }));
  g.add(mesh(box(0.03, 0.09, 0.03), 0x5a3a24, { x: 0.02, y: 1.34, z: -0.22, shadow: false }));
}

// A winnowing basket: broad and shallow, open at the front, for tossing the
// threshed grain so the wind takes the chaff. Leaned against the wall.
function winnowBasket(g) {
  const WICKER = 0xa98d5c;
  const m = mesh(cyl(0.34, 0.3, 0.07, 9), WICKER, { y: 0.34, rx: Math.PI / 2 - 0.3 });
  g.add(m);
  g.add(mesh(cyl(0.355, 0.355, 0.03, 9), tone(WICKER, 0.78), { y: 0.345, z: 0.035, rx: Math.PI / 2 - 0.3 }));
}

// A sheaf of wheat stood on its butt (kept back for seed: the best of the field).
function sheaf(g, rng, { lean = 0.12 } = {}) {
  const straw = tone(0xd3b45e, 0.92 + rng() * 0.14);
  g.add(mesh(cyl(0.07, 0.15, 0.62, 6), straw, { y: 0.3, rx: -lean }));
  g.add(mesh(cyl(0.15, 0.08, 0.3, 6), tone(0xc9a04a, 0.95 + rng() * 0.1), { y: 0.72, z: -lean * 0.75, rx: -lean }));
  g.add(mesh(cyl(0.085, 0.085, 0.05, 6), 0x8f7236, { y: 0.56, z: -lean * 0.5, rx: -lean, shadow: false }));
}

export default {
  id: 'farmer',
  name: 'The farmhouse',
  note: 'The farmhouse — by the wheat field’s gate: seed corn in the little barn behind, sacks at the door, and a bench that looks out over the ridges.',
  build(c) {
    c.shell({ eave: 1.6, pitch: 52, walls: 'daub', wash: WASH.daub, frame: 'box', timber: TIMBER.grey, roof: 'gable', thatch: 'straw' });
    c.door(...c.plot.door, { open: 0.5, live: true }); // his own (src/folk/farmer.js)
    c.window('front', 1.3, { shutter: 'propped' }); // it looks on the field
    c.window('right', 0.45); // the gable looks on the cart track
    c.smoke('hole', 0.4, { lit: true, side: -1 });
    // a roof looked after: two patches of this harvest's straw let into the front slope
    c.add(box(0.7, 0.02, 0.5), tone(THATCHES.new[0], 0.98), { ...c.onRoof(1, -0.9, 1.5, 0.012), shadow: false });
    c.add(box(0.45, 0.02, 0.36), tone(THATCHES.new[1], 0.96), { ...c.onRoof(1, 1.2, 0.9, 0.02), shadow: false });

    // ----- before the door, looking at the field -----
    // the bench under the window, where he sits of an evening (FARMER.rest)
    c.bench(1.25, c.hz + 0.36, { len: 1.1 });
    // seed corn fetched out for the sowing: two sacks tied, one open, and the seed basket it is carried in
    cornSack(c, -1.55, c.hz + 0.34, { lean: 0.05 });
    cornSack(c, -1.98, c.hz + 0.36, { r: 0.2, h: 0.46, lean: -0.14, ry: 0.7, colour: tone(SACKING, 0.92) });
    cornSack(c, -1.72, c.hz + 0.74, { r: 0.21, h: 0.44, open: true, ry: 0.3, colour: tone(SACKING, 1.06) });
    c.solid(-1.76, c.hz + 0.5, 0.42); // a knee-high heap: he walks round it
    c.basket(-1.12, c.hz + 0.62, { r: 0.19, h: 0.16, fill: GRAIN });
    // his flail and the winnowing basket, leaned by the door's other side
    flail(c.at(0.36, c.hz + 0.13));
    winnowBasket(c.at(2.22, c.hz + 0.16, -0.2));
    // the sheaves kept back for next year's seed, stood in the dry under the gable's eave
    for (const [u, v, lean] of [[c.hx + 0.3, 0.55, 0.14], [c.hx + 0.34, 0.2, 0.1], [c.hx + 0.3, -0.14, 0.16]]) sheaf(c.at(u, v, Math.PI / 2), c.rng, { lean });
    c.solid(c.hx + 0.32, 0.2, 0.34);

    // ----- behind: the barn, the rick and the dung heap -----
    // (all of it stands a good pace back from the house's own wall: he walks between, and so may anyone)
    // The barn: small, dark-framed, its doorway in the gable that looks on the cart track — where the seed corn is
    // kept dry and the grain is threshed on a wet day. Its back verge stands at the toft's bound.
    c.outbuilding(0.95, -3.95, 0, { length: 2.6, width: 1.5 }, (b) => {
      b.shell({ eave: 1.5, pitch: 50, walls: 'daub', wash: WASH.daub, frame: 'box', timber: TIMBER.old, roof: 'gable', thatch: BARN_THATCH, over: 0.2 });
      // the doorway stops under the tie beam, so the gable keeps its truss whole above it
      b.door('right', 0, { w: 1.0, h: 1.25, open: 1, lit: 0 });
    });
    // a sack seen by the barn's mouth, a hay fork leaned on its wall, a bucket
    cornSack(c, 2.55, -4.3, { r: 0.2, h: 0.46, lean: 0.1, ry: 1.2 });
    c.tool(1.6, -3.1, { kind: 'pitchfork', lean: 0.2, ry: Math.PI });
    c.bucket(2.7, -3.3);
    // last year's straw, ricked: bedding, thatch and winter feed
    c.rick(-1.3, -4.0, { r: 0.6, h: 1.5 });
    // the dung heap that feeds the field, and the fork stood in it (FARMER.stations: he forks it over)
    c.midden(-2.75, -3.35, { r: 0.62 });
    span(c.g, [-2.55, c.ground(-2.55, -3.1) + 0.1, -3.1], [-2.38, c.ground(-2.55, -3.1) + 1.25, -2.94], 0.035, 0.035, WOOD_PALE);
    // his own leeks and onions along the end wall (he hoes them between whiles)
    c.bed(-3.05, -1.45, -2.5, -0.25, { crop: 'leeks' });
    c.bed(-3.05, -0.05, -2.5, 1.0, { crop: 'onions' });
    // a hen or two after the spilled grain
    c.beast(-0.9, c.hz + 1.05, { kind: 'hen', ry: 2.2 });
    c.beast(-2.3, c.hz + 0.95, { kind: 'hen', ry: 0.6, colour: 0x8a5a3a });
    // a little chaff and spilled grain before the door, not yet swept
    for (const [u, v, ry] of [[-1.3, 2.25, 2.6], [-0.9, 2.42, 0.2], [-1.95, 2.3, 1.4], [0.5, 2.2, 0.5]]) {
      c.at(u, v, ry).add(mesh(box(0.16 + c.rng() * 0.12, 0.016, 0.03), tone(GRAIN, 0.9 + c.rng() * 0.14), { y: 0.01, shadow: false }));
    }
  },
};
