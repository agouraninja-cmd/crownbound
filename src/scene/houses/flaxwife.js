import { WASH, TIMBER, THATCHES, hull } from '../cottage.js';
import { lump, cone } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, cyl, WOOD_PALE, WOOD_DARK, STONE, IRON } from '../kit.js';

// The flax garth: the spinner's house, and the one the hovel wakes up looking
// at. Her whole toft is given to fibre, and the work goes round the house:
// hemp taller than a man and flax in blue flower at the gable toward the
// green; the pulled bundles stooked along the lane fence; behind, the retting
// pit and the retted straw spread on the grass; and under the front eave,
// where all the green can see it, the yarn — undyed and in the three colours
// the dyer has. No wheel: she spins from a distaff, which stands by the bench
// at her door — and on that bench she sits to sew.
// The green runs right up to her front wall, so nothing there stops a man.
//
// She is the one neighbour who is at home (src/folk/flaxwife.js): so this is
// the one house whose door works (c.door's `live`), and it marks the places
// she uses — c.mark('seat') where she sits to her needle, c.mark('light')
// where her rushlight burns after dark.

const TAU = Math.PI * 2;

// yarn as it comes back from the dye-pot
const CREAM = 0xefe6cb; // undyed
const WOAD = 0x3f66a8;
const MADDER = 0xc2452f;
const WELD = 0xe3c23a;

const FLAX_GREEN = 0x789a5c; // flax standing
const FLAX_BLUE = 0x6f8fd0; // its flower
const FLAX_STRAW = 0xc9b46a; // pulled and dried gold
const RETTED = 0xb5a67c; // after the pit: grey, the gold rotted out of it
const HEMP_STALK = 0x9a9a5c; // hemp dries greyer
const TOW = 0xddd2a8; // dressed flax, ready to spin
const NETTLE = 0x4d6b35;
const MOSS = 0x66773f;

// A hank of yarn looped over the pole (y = 0 there) and hanging doubled: a fat
// rope of it, as wide where it goes over as below. Each ring is turned against
// the next, so the facets wind round it as the twist in a hank does.
const ring = (r, y, turn) => Array.from({ length: 5 }, (_, i) => [Math.cos(turn + (i * TAU) / 5) * r, y, Math.sin(turn + (i * TAU) / 5) * r * 0.85]);
const SKEIN = hull([...ring(0.07, 0.045, 0), ...ring(0.1, -0.42, TAU / 10), ...ring(0.062, -0.57, 0)]);

// The yarn, hung to dry under the front eave: a pole laid on pegs driven into
// the wall's own posts, and the week's spinning on it by batches.
function yarnPole(c) {
  const g = c.onWall('front', -1.6); // its middle peg is in the post there
  const out = 0.16; // the pole stands this far off the wall
  const poleY = 1.435;
  for (const x of [-1.53, 0, 1.6]) g.add(mesh(box(0.05, 0.05, 0.26), tone(TIMBER.grey, 0.9 + c.rng() * 0.2), { x, y: poleY - 0.055, z: 0.11 }));
  g.add(mesh(cyl(0.028, 0.032, 3.32, 5), WOOD_PALE, { x: 0.06, y: poleY, z: out, rz: Math.PI / 2 }));
  // six hanks to each stretch between the pegs
  const batches = [MADDER, MADDER, MADDER, WELD, WELD, WELD, WOAD, WOAD, WOAD, WOAD, CREAM, CREAM];
  batches.forEach((colour, i) => {
    const x = (i < 6 ? -1.32 : 0.2) + (i % 6) * 0.225 + (c.rng() - 0.5) * 0.03;
    const hank = mesh(SKEIN, tone(colour, 0.94 + c.rng() * 0.12), { x, y: poleY, z: out, ry: (c.rng() - 0.5) * 0.6 });
    hank.scale.y = 0.86 + c.rng() * 0.28; // no two wound alike
    g.add(hank);
  });
}

// How high her bench stands above the ground her feet are on: low, as a seat
// of the time was, and as the folk of this village are built (her knee is not
// a foot high). It is the seat that suits her — FIGURE.seat, src/folk/figure.js:
// her thighs a little below level, her shins plumb, her soles flat.
const SEAT_HIGH = 0.243;
const FEET_OUT = 0.24; // …and that ground is this far out before the plank's middle

// Where she sits to sew: a form — a plank on four splayed stakes — standing
// free before the wall, clear of the footing stones, level by the end she
// sits at (the end away from the window's propped shutter, which she would
// knock with her head). At its other end her work basket, linen folded in it
// and the spindle stuck upright; the distaff stands in the earth beside, a
// cloud of dressed flax bound to its head. Nothing here draws from the
// house's stream of chance, and nothing stops a man: she herself does, while
// she sits (src/folk/flaxwife.js).
function sewingBench(c, at) {
  const g = c.onWall('front', at);
  const earth = (x, z) => c.ground(at + x, c.hz + z); // the ground out here lies below the floor line
  const out = 0.36; // the plank's middle, out from the wall
  const sitsAt = 0.3; // where along it she sits
  const top = earth(sitsAt, out + FEET_OUT) + SEAT_HIGH;
  g.add(mesh(box(1.26, 0.055, 0.3), WOOD_PALE, { y: top - 0.0275, z: out }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * 0.5;
      const z = out + sz * 0.09;
      const foot = earth(x, z) - 0.09;
      g.add(mesh(cyl(0.027, 0.034, top - 0.03 - foot, 5), WOOD_DARK, { x: x + sx * 0.025, y: (top - 0.03 + foot) / 2, z: z + sz * 0.025, rz: sx * 0.13, rx: -sz * 0.13 }));
    }
  }
  // the work basket: a length of linen folded in it, a ball of thread, and the
  // spindle stood in among them with its cop of spun yarn
  const bx = -0.37;
  g.add(mesh(cyl(0.15, 0.11, 0.14, 7), 0xa98a55, { x: bx, y: top + 0.07, z: out }));
  g.add(mesh(cyl(0.155, 0.155, 0.025, 7), 0x8f7342, { x: bx, y: top + 0.14, z: out }));
  g.add(mesh(box(0.2, 0.05, 0.14), CREAM, { x: bx - 0.01, y: top + 0.155, z: out + 0.01, ry: 0.5 }));
  g.add(mesh(lump(0.045), 0xe8e1cf, { x: bx + 0.07, y: top + 0.2, z: out - 0.05, ry: 0.7 }));
  g.add(mesh(box(0.016, 0.3, 0.016), WOOD_DARK, { x: bx - 0.07, y: top + 0.27, z: out - 0.03, rz: 0.22 }));
  g.add(mesh(cyl(0.03, 0.022, 0.1, 5), CREAM, { x: bx - 0.085, y: top + 0.32, z: out - 0.03, rz: 0.22 }));
  g.add(mesh(box(0.07, 0.02, 0.07), STONE, { x: bx - 0.045, y: top + 0.2, z: out - 0.03, rz: 0.22 })); // its whorl
  // the distaff
  const foot = earth(-0.8, out - 0.1) - 0.08;
  g.add(mesh(box(0.03, 1.42 - foot, 0.03), WOOD_PALE, { x: -0.8, y: (1.42 + foot) / 2, z: out - 0.1, rz: 0.03 }));
  const tow = mesh(lump(0.13), TOW, { x: -0.805, y: 1.13, z: out - 0.1, ry: 0.4 });
  tow.scale.y = 1.6;
  g.add(tow);
  g.add(mesh(cyl(0.125, 0.13, 0.035, 6), MADDER, { x: -0.805, y: 1.05, z: out - 0.1 })); // the ribbon that binds it
  // Her light: a cleft stick wedged into the wall beside her, low and well out from under her
  // own straw eave, a peeled rush nipped in the cleft at a slant. After dark, while she sits out,
  // the game lights it (src/folk/flaxwife.js: the flame is hers, not the house's) — at her left
  // hand, so the needle hand throws no shadow on the work.
  const lx = sitsAt + 0.44;
  g.add(mesh(box(0.024, 0.024, 0.36), WOOD_DARK, { x: lx, y: 0.7, z: 0.15, rx: -0.42 }));
  g.add(mesh(box(0.01, 0.2, 0.01), 0xd8cfa0, { x: lx, y: 0.79, z: 0.3, rx: 0.5 }));
  // spring shears on the plank by her basket: a bow of iron and two blades (never a pair that crosses)
  g.add(mesh(box(0.014, 0.008, 0.078), IRON, { x: bx + 0.21, y: top + 0.006, z: out + 0.06, ry: 0.5 }));
  g.add(mesh(box(0.014, 0.008, 0.078), IRON, { x: bx + 0.235, y: top + 0.006, z: out + 0.05, ry: 0.74 }));
  g.add(mesh(box(0.03, 0.008, 0.02), IRON, { x: bx + 0.265, y: top + 0.006, z: out + 0.086, ry: 0.62 }));
  // where she sits; and where that light burns
  c.mark('seat', at + sitsAt, c.hz + out, { y: top });
  c.mark('light', at + lx, c.hz + 0.345, { y: 0.9 });
}

// one tied bundle of pulled stalks, in group g: its butt on the ground `x` out
// along g's own x, leaned back over toward -x
function bundle(g, tall, lean, colour, x = 0) {
  g.add(mesh(cyl(0.04, 0.085, tall, 4), colour, { x: x - (Math.sin(lean) * tall) / 2, y: (Math.cos(lean) * tall) / 2 - 0.03, rz: lean }));
}

// Pulled flax, stood to dry with the bundles' heads leaned together.
function stook(c, u, v, tall = 0.95) {
  const turn = c.rng() * TAU;
  const spread = tall * 0.18; // slim: the strip between her gable and the fence is narrow
  const lean = Math.asin(spread / (tall * 0.84)); // the bundles cross just under their heads
  for (let i = 0; i < 4; i++) bundle(c.at(u, v, turn + (i / 4) * TAU), tall, lean, tone(FLAX_STRAW, 0.88 + c.rng() * 0.22), spread);
  // the seed heads, splayed above the tie
  c.at(u, v, turn).add(mesh(cone(tall * 0.11, tall * 0.2, 5), tone(FLAX_STRAW, 0.78), { y: tall * 0.9, rx: Math.PI }));
  c.solid(u, v, spread + 0.08);
}

// The retting pit: bundles sunk in standing water under stones for a
// fortnight, till the stalk rots off the fibre. It is smelt before it is
// seen. Dug where the toft lies lowest, under the drip of her own eave.
function rettingPit(c, u, v) {
  const g = c.at(u, v);
  const rim = (hx, hz, y) => [[-hx, y, -hz], [hx, y, -hz], [-hx, y, hz], [hx, y, hz]];
  g.add(mesh(hull([...rim(0.6, 0.44, -0.14), ...rim(0.53, 0.37, 0.07)]), 0x56442f)); // the upcast, trodden to a rim
  g.add(mesh(box(0.92, 0.03, 0.6), 0x3b4d4a, { y: 0.07, shadow: false })); // the water, brown-green and still
  for (let i = 0; i < 3; i++) {
    g.add(mesh(cyl(0.06, 0.06, 0.7, 5), tone(0x8f8f4c, 0.88 + c.rng() * 0.2), { x: (c.rng() - 0.5) * 0.08, y: 0.09, z: -0.17 + i * 0.17, rz: Math.PI / 2 }));
  }
  for (const [x, z, r] of [[-0.17, -0.1, 0.11], [0.06, 0.12, 0.09], [0.22, -0.05, 0.08]]) {
    const stone = mesh(lump(r), tone(STONE, 0.9 + c.rng() * 0.2), { x, y: 0.16, z, ry: c.rng() * TAU });
    stone.scale.y = 0.7;
    g.add(stone);
  }
  c.block(u - 0.6, v - 0.44, u + 0.6, v + 0.44);
}

// a pad of moss to lie on the thatch, ragged at its edge as the kit's own are
function mossPad(c, long, deep) {
  const edge = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU;
    const r = 0.72 + 0.28 * c.rng();
    for (const y of [-0.015, 0.015]) edge.push([(Math.cos(a) * r * long) / 2, y, (Math.sin(a) * r * deep) / 2]);
  }
  return hull(edge);
}

// a clump of nettles, where nobody digs
function nettles(c, u, v) {
  const g = c.at(u, v);
  for (let i = 0; i < 5; i++) {
    const tall = 0.45 + c.rng() * 0.3;
    g.add(mesh(cone(0.06, tall, 4), tone(NETTLE, 0.85 + c.rng() * 0.3), { x: (c.rng() - 0.5) * 0.5, y: tall / 2 - 0.04, z: (c.rng() - 0.5) * 0.4 }));
  }
}

export default {
  id: 'flaxwife',
  name: 'The flax garth',
  note: 'The flax garth — hemp taller than a man, flax in blue flower, dyed yarn drying under the eaves; the retting pit behind is smelt before it is seen.',
  build(c) {
    c.shell({ eave: 1.7, pitch: 51, walls: 'daub', wash: WASH.daub, frame: 'box', timber: TIMBER.grey, roof: 'gable', thatch: 'straw' });
    // her door works: she goes in and out by it, and comes to it when it is knocked at. (`open` is how the
    // flat door drawn here before it stood: the house's stream of chance is kept in step with that one.)
    c.door(...c.plot.door, { live: true, open: 0.55 });
    // three small windows, each set a hand low so the wall plate runs whole above it
    c.window('front', 2.1, { shutter: 'propped', y: 1.27 });
    c.window('left', 0.6, { y: 1.27 });
    c.window('back', -0.8, { y: 1.27 });
    c.smoke('hole', -1.3);

    // kept up, not kept new: a strip of the eave laid afresh last autumn, moss
    // gathering further along, a panel of the gable newly daubed
    c.add(box(1.05, 0.03, 1.0), THATCHES.new[1], c.onRoof(1, -1.2, 2.62, 0.02));
    c.add(mossPad(c, 1.25, 0.62), MOSS, c.onRoof(1, 2.0, 2.68, 0.012));
    c.onWall('left', -0.45).add(mesh(box(0.6, 0.5, 0.02), tone(WASH.daub, 1.13), { y: 2.25, z: 0.011 }));

    // under the front eave: the yarn, and where she sits to sew
    yarnPole(c);
    sewingBench(c, 2.35);

    // the garth, at the gable toward the green: the hemp behind, the flax before it
    c.bed(-4.35, -2.95, -3.58, -0.3, { crop: 'hemp', rows: 3 }).scale.y = 1.15; // well dunged: it stands a head over any man
    c.block(-4.35, -2.95, -3.58, -0.3); // too thick a stand to push through
    // flax is sown thick: each of the bed's rows stands in a close green drift of it, flowering blue
    const flax = c.bed(-4.35, -0.12, -3.45, 1.85, { crop: 'flax', rows: 2 });
    const crop = 0.46; // how high the drift stands
    for (const x of [-0.225, 0.225]) {
      const end = 0.9 + c.rng() * 0.05;
      flax.add(mesh(hull([
        [x - 0.2, 0.08, -end], [x + 0.2, 0.08, -end], [x - 0.2, 0.08, end], [x + 0.2, 0.08, end],
        [x - 0.09, crop, -end + 0.07], [x + 0.09, crop, -end + 0.07], [x - 0.09, crop, end - 0.07], [x + 0.09, crop, end - 0.07],
      ]), tone(FLAX_GREEN, 0.95 + c.rng() * 0.1)));
    }
    for (let i = 0; i < 9; i++) {
      const wide = 0.055 + c.rng() * 0.03;
      flax.add(mesh(box(wide, 0.03, wide), FLAX_BLUE, { x: (i % 2 ? 0.225 : -0.225) + (c.rng() - 0.5) * 0.08, y: crop + 0.015, z: -0.7 + i * 0.17 + (c.rng() - 0.5) * 0.08, ry: c.rng() }));
    }

    // on the lane side: the pulled flax stooked along the fence, and the long
    // hemp, too tall to stook, leaned on the gable
    c.fence([[3.95, 1.4], [3.95, -0.9]], { h: 0.85 });
    stook(c, 3.64, 0.95);
    stook(c, 3.64, 0.3, 1.0);
    stook(c, 3.64, -0.35);
    for (const v of [-1.0, -1.22, -1.43]) bundle(c.at(3.86, v, (c.rng() - 0.5) * 0.3), 1.55, 0.37 + (c.rng() - 0.5) * 0.06, tone(HEMP_STALK, 0.9 + c.rng() * 0.2));
    c.solid(3.6, -1.2, 0.3);

    // behind: the pit, and what has come out of it spread on the grass to dry
    rettingPit(c, -2.7, -2.52);
    for (let i = 0; i < 10; i++) {
      // laid out thin, a handful at a time, so the dew and the sun reach every stalk
      c.at(-1.5 + i * 0.18, -2.5 + (c.rng() - 0.5) * 0.14, (c.rng() - 0.5) * 0.5).add(mesh(box(0.07, 0.035, 0.52 + c.rng() * 0.2), tone(RETTED, 0.88 + c.rng() * 0.24), { y: 0.01 + (i % 3) * 0.004 }));
    }
    nettles(c, 3.7, -2.55);
  },
};
