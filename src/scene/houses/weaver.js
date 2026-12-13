import * as THREE from 'three';
import { WASH, TIMBER, hull } from '../cottage.js';
import { span } from '../toft.js';
import { mesh, tone } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE } from '../kit.js';

// The weaver's house, on the rise east of the reeve's. An old man of the
// village weaves its cloth here on top of his strips — his loom stands within,
// by the light of the front window, and is heard rather than seen — and his
// grown daughter spins for him at the door. Grey clay wash on an old oak frame
// under a half-hipped roof of reed, the smoke let out by a gablet at the end.
// What sets it apart is the cloth: two new lengths of linen pegged out flat on
// the grass before the house to whiten in the sun (one bleached near white,
// one still the grey of the loom), a pail to wet them, the beetle they are
// beaten with; the household's yarn, all undyed, hanging in skeins under the
// front eave; a basket of spun cops by the door; and behind, a length of
// woollen cloth hung over the garth fence to dry. The rest is any toft: worts and
// leeks, brushwood under the back eave, the midden, a rain butt, two hens.
//
// Someone is at home here (src/folk/maiden.js): so the front door is live, and
// the house marks c.mark('seat') — where she stands at her door to spin, the
// ground under her feet — and c.mark('light'), where her rushlight burns.
// The ground before the front wall from the door to her place, and straight
// out from both to the yard's edge, is kept bare: a visitor stands there, and
// the lane leaves the door straight out.

// cloth and yarn as they come off the loom and the spindle: nothing here is dyed
const BLEACHED = 0xf1ede0; // linen that has lain out some weeks
const LOOM_GREY = 0xcbc2a8; // linen new off the loom
const LINE = 0xd8cfb4; // linen yarn
const CREAM = 0xece3c8; // white wool
const MOORIT = 0x8c7356; // brown wool, as it grew
const WOOL_CLOTH = 0xd6c9aa; // a length of white wool, woven and washed
const TAU = Math.PI * 2;

// Where she stands to spin, and her light: a cleft stick in the wall at her
// left (+u: she faces out of the wall), a peeled rush nipped in it.
function spinningPlace(c, at) {
  const g = c.onWall('front', at);
  const out = 0.62; // where she stands, out from the wall
  const lx = 0.42;
  g.add(mesh(box(0.024, 0.024, 0.36), WOOD_DARK, { x: lx, y: 0.85, z: 0.15, rx: -0.42 }));
  g.add(mesh(box(0.01, 0.2, 0.01), 0xd8cfa0, { x: lx, y: 0.94, z: 0.3, rx: 0.5 }));
  c.mark('seat', at, c.hz + out, { stands: true });
  c.mark('light', at + lx, c.hz + 0.345, { y: 1.05 });
}

// A hank of yarn looped over the pole (y = 0 there) and hanging doubled, each
// ring turned against the next as the twist in a hank is.
const ring = (r, y, turn) => Array.from({ length: 5 }, (_, i) => [Math.cos(turn + (i * TAU) / 5) * r, y, Math.sin(turn + (i * TAU) / 5) * r * 0.85]);
const SKEIN = hull([...ring(0.065, 0.04, 0), ...ring(0.09, -0.38, TAU / 10), ...ring(0.058, -0.52, 0)]);

// The yarn for the loom, hung under the front eave on a pole laid on three
// pegs driven into the wall's timbers: linen and wool, all as it was spun.
function yarnPole(c, at) {
  const g = c.onWall('front', at);
  const out = 0.16; // the pole stands this far off the wall
  const poleY = 1.43;
  for (const x of [-0.68, 0.02, 0.65]) g.add(mesh(box(0.05, 0.05, 0.24), tone(TIMBER.old, 0.95 + c.rng() * 0.15), { x, y: poleY - 0.055, z: 0.1 }));
  g.add(mesh(cyl(0.026, 0.03, 1.5, 5), WOOD_PALE, { y: poleY, z: out, rz: Math.PI / 2 }));
  const hanks = [LINE, LINE, CREAM, LINE, MOORIT, CREAM];
  hanks.forEach((colour, i) => {
    const hank = mesh(SKEIN, tone(colour, 0.94 + c.rng() * 0.12), { x: -0.58 + i * 0.235 + (c.rng() - 0.5) * 0.03, y: poleY, z: out, ry: (c.rng() - 0.5) * 0.6 });
    hank.scale.y = 0.85 + c.rng() * 0.3; // no two wound alike
    g.add(hank);
  });
}

// A length of linen pegged out flat on the grass to bleach: a ribbon that lies
// on the ground's own shape, puckered a little where it lies, a hair higher
// down its middle than at its edges, its cut end turned back on itself.
// `yd` is a group at the house's floor line; (u, v) its middle, `turn` its
// angle off the ridge's line.
function laidCloth(c, yd, { u, v, len, wide, turn = 0, colour, lift = 0.03 }) {
  const du = Math.cos(turn);
  const dv = Math.sin(turn);
  const at = (s, t) => [u + s * du - t * dv, v + s * dv + t * du]; // s along it, t across
  const ribbon = (s0, s1, up, shade) => {
    const n = Math.max(1, Math.round((s1 - s0) / 0.2));
    const rows = [];
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n;
      const pucker = (c.rng() - 0.5) * 0.018;
      rows.push([-1, 0, 1].map((k) => {
        const [pu, pv] = at(s, (k * wide) / 2);
        return [pu, c.ground(pu, pv) + lift + up + pucker + (k === 0 ? 0.008 : 0), pv];
      }));
    }
    const pos = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 2; j++) {
        // wound to face up
        pos.push(...rows[i][j], ...rows[i][j + 1], ...rows[i + 1][j]);
        pos.push(...rows[i][j + 1], ...rows[i + 1][j + 1], ...rows[i + 1][j]);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    yd.add(mesh(geo, tone(colour, shade), { shadow: false }));
  };
  ribbon(-len / 2, len / 2, 0, 1);
  ribbon(len / 2 - 0.2, len / 2, 0.012, 0.92); // the end turned under and back over
  // pegs through both selvedges, driven slantwise into the turf
  const pegs = Math.max(2, Math.round(len / 0.62));
  for (let i = 0; i <= pegs; i++) {
    const s = -len / 2 + 0.06 + ((len - 0.12) * i) / pegs;
    for (const k of [-1, 1]) {
      const [pu, pv] = at(s, k * (wide / 2 + 0.015));
      yd.add(mesh(box(0.022, 0.1, 0.022), tone(WOOD, 0.85 + c.rng() * 0.25), {
        x: pu, y: c.ground(pu, pv) + 0.03, z: pv, rx: k * du * (0.25 + c.rng() * 0.2), rz: k * dv * 0.35, shadow: false,
      }));
    }
  }
}

// the beetle linen is beaten with between wettings, left lying on the grass
function beetle(c, u, v, ry) {
  const g = c.at(u, v, ry);
  g.add(mesh(box(0.36, 0.035, 0.035), WOOD_PALE, { x: 0.1, y: 0.04, rz: 0.06 }));
  g.add(mesh(cyl(0.055, 0.06, 0.22, 6), tone(WOOD, 0.9), { x: -0.15, y: 0.06, rx: Math.PI / 2 }));
}

// The spun yarn waiting for the loom: a basket of cops, each as it was slid
// off the spindle, heaped in a nest of tow.
function copBasket(c, u, v) {
  const g = c.at(u, v, c.rng() * TAU);
  g.add(mesh(cyl(0.17, 0.13, 0.17, 8), 0xa98a55, { y: 0.085 }));
  g.add(mesh(cyl(0.178, 0.178, 0.03, 8), 0x8f7342, { y: 0.17 }));
  const heap = mesh(new THREE.SphereGeometry(0.15, 6, 4), tone(LINE, 0.96), { y: 0.16 });
  heap.scale.y = 0.4;
  g.add(heap);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + c.rng() * 0.5;
    const d = i ? 0.07 : 0;
    g.add(mesh(cyl(0.026, 0.04, 0.11, 5), tone(i % 2 ? CREAM : LINE, 0.95 + c.rng() * 0.1), {
      x: Math.cos(a) * d, y: 0.215, z: Math.sin(a) * d, rx: (c.rng() - 0.5) * 1.6, rz: (c.rng() - 0.5) * 1.6, shadow: false,
    }));
  }
}

// A length of wool hung over the garth fence to dry, between two of its
// stakes: over the top band and down both faces, flaring a little as it
// falls, longer on the far side, its hem not quite straight.
function hungCloth(c, yd, u0, u1, v, h) {
  const top = (u) => c.ground(u, v) + h + 0.02;
  const colour = tone(WOOL_CLOTH, 0.95 + c.rng() * 0.1);
  span(yd, [u0, top(u0), v], [u1, top(u1), v], 0.025, 0.11, colour);
  const um = (u0 + u1) / 2;
  for (const [side, drop] of [[-1, 0.66], [1, 0.5]]) {
    // each face in two widths, hanging from the top band's edge out to its own fold
    for (const [a, b] of [[u0, um + 0.02], [um - 0.02, u1]]) {
      const fall = drop * (0.92 + c.rng() * 0.16);
      const ya = top(a);
      const yb = top(b);
      yd.add(mesh(hull([
        [a, ya, v + side * 0.055], [b, yb, v + side * 0.055], [a, ya, v + side * 0.075], [b, yb, v + side * 0.075],
        [a, ya - fall, v + side * 0.1], [b, yb - fall, v + side * 0.1], [a, ya - fall, v + side * 0.12], [b, yb - fall, v + side * 0.12],
      ]), tone(colour, side > 0 ? 1.03 : 0.95)));
    }
  }
}

// A garden bed laid with the ground's fall under it, end to end and side to
// side, so it lies in the turf and not proud of it.
function levelBed(c, u0, v0, u1, v1, opts) {
  const bed = c.bed(u0, v0, u1, v1, opts);
  const cu = (u0 + u1) / 2;
  const cv = (v0 + v1) / 2;
  bed.rotation.z = Math.atan((c.ground(u1, cv) - c.ground(u0, cv)) / (u1 - u0));
  bed.rotation.x = -Math.atan((c.ground(cu, v1) - c.ground(cu, v0)) / (v1 - v0));
  bed.position.y -= 0.05; // dug in, not built up
  return bed;
}

export default {
  id: 'weaver',
  name: 'The weaver’s house',
  note: 'The weaver’s house — new linen pegged out to whiten on the grass, skeins drying under the eave, and a loom heard through the door.',
  build(c) {
    const [, doorAt] = c.plot.door;
    c.shell({ eave: 1.65, pitch: 50, walls: 'daub', wash: WASH.clay, frame: 'box', timber: TIMBER.old, roof: 'halfhip', thatch: 'reed', moss: 2 });
    c.door(...c.plot.door, { live: true, open: 0.4 });
    c.door('back', doorAt);
    // the loom's light: a window to the front, its shutter propped up and out, and one in the end
    c.window('front', -2.0, { shutter: 'propped', bars: 3 });
    c.window('left', 0.45, { shutter: 'side' });
    c.smoke('gablet', -1);

    // under the front eave: the yarn, and where she stands to spin
    yarnPole(c, -0.87);
    spinningPlace(c, doorAt + 1.25);
    copBasket(c, doorAt + 2.0, c.hz + 0.38); // at her left hand, clear of the way along the wall

    // --- the bleaching ground, the front of the toft beside the lane ---
    const yd = c.at(0, 0, 0, -c.ground(0, 0)); // a frame at the floor line, for things laid along the ground
    laidCloth(c, yd, { u: -1.95, v: 2.52, len: 2.9, wide: 0.52, turn: 0.03, colour: BLEACHED });
    laidCloth(c, yd, { u: -2.07, v: 3.27, len: 2.7, wide: 0.5, turn: -0.04, colour: LOOM_GREY });
    c.bucket(-3.6, 2.92, { water: true }); // to wet them again as they dry
    beetle(c, -0.42, 2.95, 0.9);

    // two hens about the front corner, where nobody is wanted to stand
    c.beast(3.15, 3.3, { kind: 'hen', ry: 2.4 });
    c.beast(3.6, 2.55, { kind: 'hen', ry: -1.0 });

    // --- the garth behind and at the end: worts by the back door, leeks
    //     along the end wall, a wattle fence along the toft's back bound ---
    // (it stops short of the back door's line, so the way out behind is open too;
    //  its middle bay is one long one, for the cloth to hang between two stakes)
    c.fence([[1.2, -2.98], [1.75, -2.98], [2.8, -2.98], [3.6, -2.98]], { h: 0.92 });
    hungCloth(c, yd, 1.81, 2.74, -2.98, 0.92);
    levelBed(c, 1.05, -2.78, 2.55, -2.22, { crop: 'worts' });
    levelBed(c, 2.98, -1.4, 3.55, 0.95, { crop: 'leeks' });
    c.tool(2.92, 1.25, { kind: 'spade', ry: Math.PI / 2 });

    // --- out the back: brushwood under the eave, the rain butt at the
    //     corner, the midden in the far corner ---
    c.faggots(-1.55, -2.3, { n: 5 });
    c.barrel(2.95, -2.05, { lid: false, r: 0.24, h: 0.7 });
    c.midden(-3.15, -2.6, { r: 0.4 });
  },
};
