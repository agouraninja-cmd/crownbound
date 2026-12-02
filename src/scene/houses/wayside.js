import { span, lump } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, cyl, WOOD_PALE, WOOD_DARK } from '../kit.js';

// The wayside house: the home of the Exchequer's clerk, by the road out of
// the green. He keeps his trade at the booth by the path, not here — the house
// is a plain one, and shows it. Daub on a frame of grey oak under a straw roof
// a few winters old, a garth of beans and peas fenced from the hens, the
// winter's wood stacked under the back eave, hay for the beast, and the one
// thing done for its own sake: a dog-rose trained up the wall by the door,
// over a bench to sit on. Its front door is live (village.js lifts the leaf
// out): the clerk goes in at it at dusk and out of it in the morning
// (src/scene/clerk.js), and his wife Agnes in and out of it to her bench,
// where she sits shelling peas (src/folk/clerkwife.js). It keeps `open: 0.35`
// — the count of the old flat door's boards, so the house weathers as it did.
// (The plot was the smithy's until the smith was given a town of his own.
// Its front yard stays low toward +u: the `sky` scenario's night camera
// looks across it.)

const ROSE_LEAF = [0x4c6a33, 0x587a3a]; // dark, small-leaved
const ROSE = [0xeab0bb, 0xf3d6da]; // the dog-rose: pale pink, some near white
const BRIAR = 0x5a4632; // its old stems, woody

// The dog-rose by the door: two old stems from the foot of the wall up to the
// eave, leafy all the way and thickest at the top, where it leans out along
// the wall plate toward the door; flowers strewn over it. Built on the wall
// at `at` (its group's +x along the wall, +z out of it).
// How high her bench stands above the ground her feet are on: the seat that
// suits the folk of this village (FIGURE.seat, src/folk/figure.js), as at the
// flax garth.
const SEAT_HIGH = 0.243;
const FEET_OUT = 0.24; // …and that ground is this far out before the plank's middle

// Agnes's bench: a low form on four splayed stakes, free of the wall, beside
// the rose. She sits at its end away from the door; at her right hand on the
// plank, a basket heaped with pea pods from the garth, and the empty pods in a
// heap at the bench's foot. Her rushlight's cleft stick is in the wall at her
// left. Nothing here draws from the house's stream of chance, and nothing
// stops a man: she herself does, while she sits (src/folk/housewife.js).
function peaBench(c, at) {
  const g = c.onWall('front', at);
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
  // the basket of pods, at her right hand (toward the door)
  const bx = sitsAt - 0.36;
  g.add(mesh(cyl(0.12, 0.09, 0.13, 7), 0xa98a55, { x: bx, y: top + 0.065, z: out + 0.04 }));
  g.add(mesh(cyl(0.125, 0.125, 0.02, 7), 0x8f7342, { x: bx, y: top + 0.13, z: out + 0.04 }));
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    g.add(mesh(box(0.075, 0.018, 0.026), i % 2 ? 0x6f9a44 : 0x7fa652, { x: bx + Math.cos(a) * 0.055, y: top + 0.145 + (i % 3) * 0.012, z: out + 0.04 + Math.sin(a) * 0.05, ry: a + 0.6, shadow: false }));
  }
  // the empty pods, thrown down by the bench's foot for the pig
  for (let i = 0; i < 5; i++) g.add(mesh(box(0.07, 0.014, 0.024), 0x8a9a52, { x: bx - 0.22 + i * 0.03, y: earth(bx - 0.2, out + 0.25) + 0.012, z: out + 0.22 + (i % 2) * 0.04, ry: i * 1.3, shadow: false }));
  // her light: a cleft stick in the wall at her left, a peeled rush nipped in it
  const lx = sitsAt + 0.32;
  g.add(mesh(box(0.024, 0.024, 0.36), WOOD_DARK, { x: lx, y: 0.7, z: 0.15, rx: -0.42 }));
  g.add(mesh(box(0.01, 0.2, 0.01), 0xd8cfa0, { x: lx, y: 0.79, z: 0.3, rx: 0.5 }));
  // where she sits; and where that light burns
  c.mark('seat', at + sitsAt, c.hz + out, { y: top });
  c.mark('light', at + lx, c.hz + 0.345, { y: 0.9 });
}

function rose(c, wall, at) {
  const g = c.onWall(wall, at);
  const { rng } = c;
  const top = c.eave - 0.08;
  span(g, [0, -0.1, 0.06], [-0.12, top, 0.08], 0.035, 0.035, BRIAR, false);
  span(g, [0.06, -0.1, 0.06], [0.2, top - 0.25, 0.09], 0.03, 0.03, BRIAR, false);
  // leaves in a mass, thin at the foot and spreading as it climbs, then out
  // along under the eave over the door
  const clumps = [];
  for (let i = 0; i < 12; i++) {
    const k = i / 11;
    clumps.push([(rng() - 0.5) * (0.16 + k * 0.4), 0.35 + k * (top - 0.45), 0.1 + rng() * 0.04, 0.1 + k * 0.08]);
  }
  for (let i = 0; i < 5; i++) clumps.push([-0.22 - i * 0.13, top - 0.05 - rng() * 0.1, 0.1 + rng() * 0.03, 0.13 - i * 0.012]);
  for (const [x, y, z, r] of clumps) {
    const leaf = mesh(lump(r), tone(ROSE_LEAF[rng() < 0.5 ? 0 : 1], 0.8 + rng() * 0.26), { x, y, z, ry: rng() * 6 });
    leaf.scale.z = 0.5; // flat to the wall
    g.add(leaf);
    for (let n = 0; n < 3; n++) {
      g.add(mesh(box(0.05, 0.05, 0.02), ROSE[rng() < 0.7 ? 0 : 1], { x: x + (rng() - 0.5) * r * 1.6, y: y + (rng() - 0.5) * r * 1.4, z: z + r * 0.5, shadow: false }));
    }
  }
}

export default {
  id: 'wayside',
  name: 'The clerk’s house',
  note: 'The clerk’s house — he works at the Exchequer by day and comes home at dusk: beans in the garden, a rose climbing by the door.',
  build(c) {
    const [, doorAt] = c.plot.door;
    c.shell({ eave: 1.6, pitch: 50, walls: 'daub', frame: 'box', roof: 'gable', thatch: 'straw', moss: 1 }); // the common wash and the common grey oak
    c.door(...c.plot.door, { live: true, open: 0.35 }); // the clerk's own (clerk.js)
    c.door('back', doorAt); // the passage runs straight through, as in most houses
    c.window('front', -1.4, { shutter: 'side', hinge: -1 });
    c.window('right', -1.0);
    c.smoke('hole', -0.6);

    // the rose by the door, and Agnes's bench beside it
    rose(c, 'front', doorAt + 0.72);
    peaBench(c, doorAt + 1.4);

    // The garth, out front toward the road: beans and peas on their sticks,
    // fenced with wattle on the road side and the gable side. The way in is
    // by the house wall, from the door's side.
    c.fence([[-0.95, 3.0], [-0.95, 4.1], [-4.2, 4.1], [-4.2, 2.05], [-3.1, 2.05]]);
    c.bed(-3.9, 3.2, -1.35, 3.8, { crop: 'beans' });
    c.bed(-3.9, 2.4, -2.2, 2.9, { crop: 'peas' });
    // the hens have the other side of the door to themselves
    c.beast(1.7, 3.3, { kind: 'hen', ry: 2.2 });
    c.beast(2.5, 3.75, { kind: 'hen', ry: -0.9 });

    // out the back: the winter's wood under the eave, cut ends out; the
    // block it is split on; hay for the cow, brought home from the meadow
    c.woodpile(-0.5, -2.18, { len: 2.4, ry: Math.PI });
    c.chopBlock(-3.55, 0.55, { ry: 0.8 });
    c.faggots(-3.75, -0.45, { ry: 1.5 });
    c.haycock(-3.45, -1.75, { r: 0.6, h: 0.85 });
    c.barrel(2.92, -1.95, { lid: false, r: 0.26, h: 0.72 }); // the rain butt at the corner
    c.tool(1.4, -1.98, { kind: 'spade', ry: Math.PI });
    c.midden(2.15, -2.25, { r: 0.4 });
    // a stake for the cow, where she is tied when she is home
    c.at(-1.9, -2.35).add(mesh(box(0.06, 0.7, 0.06), WOOD_DARK, { y: 0.25, rz: 0.08 }));
  },
};
