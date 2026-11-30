import { span, lump } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, WOOD_DARK } from '../kit.js';

// The wayside house: the home of the Exchequer's clerk, by the road out of
// the green. He keeps his trade at the booth by the path, not here — the house
// is a plain one, and shows it. Daub on a frame of grey oak under a straw roof
// a few winters old, a garth of beans and peas fenced from the hens, the
// winter's wood stacked under the back eave, hay for the beast, and the one
// thing done for its own sake: a dog-rose trained up the wall by the door,
// over a bench to sit on of an evening. Its front door is live (village.js
// lifts the leaf out): the clerk goes in at it at dusk and out of it in the
// morning (src/scene/clerk.js). It keeps `open: 0.35` — the count of the old
// flat door's boards, so the house weathers as it did.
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
  note: 'The clerk’s house — he keeps the Exchequer by day and comes home at dusk: beans in the garth, a rose climbing by the door.',
  build(c) {
    const [, doorAt] = c.plot.door;
    c.shell({ eave: 1.6, pitch: 50, walls: 'daub', frame: 'box', roof: 'gable', thatch: 'straw', moss: 1 }); // the common wash and the common grey oak
    c.door(...c.plot.door, { live: true, open: 0.35 }); // the clerk's own (clerk.js)
    c.door('back', doorAt); // the passage runs straight through, as in most houses
    c.window('front', -1.4, { shutter: 'side', hinge: -1 });
    c.window('right', -1.0);
    c.smoke('hole', -0.6);

    // the rose by the door, and the bench under it
    rose(c, 'front', doorAt + 0.72);
    c.bench(doorAt + 1.45, 2.06, { len: 1.05 });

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
