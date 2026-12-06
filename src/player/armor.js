import * as THREE from 'three';
import { mesh, bake, hull, tone } from '../scene/meshUtils.js';
import { box, cyl, LEATHER, WOOD, WOOD_DARK, WOOD_PALE, PAGE, INK, ROPE } from '../scene/kit.js';
import { RIG } from './playerMesh.js';

// What he wears once he has chosen a path: the outfits of the four paths at
// Squire, Knight and Lord, the crown, and the things of a path that are held
// in the hand (a wand, a staff, a book, a crossbow).
//
// Everything here is hung on the joints of the player's own rig
// (playerMesh.js) — the chest, the hips, the head, each thigh, shin and foot,
// each upper arm and forearm — so it moves with him and the animator
// (playerAnim.js), which only turns those joints, never hears of it.
//
// How it is kept cheap: every piece is ONE baked Group on one joint, built
// once and hidden; set() only shows and hides. Where an outfit replaces a part
// of the body (the trunk, the hips, an upper arm, a thigh under a robe) the
// body's own mesh on that joint is hidden with it, and shown again when the
// outfit comes off — so a joint is still one draw call. The head and the
// forearms are never hidden (the face and the hands are in them): what is worn
// there is a shell over them.
//
// Nothing here is shared between figures: buildArmor(rig) may be called for as
// many rigs as there are (the game's own, a preview's).
//
// Frames, for whoever adds a piece (the figure faces +z; side 0 is his off
// hand at −x, side 1 his weapon hand at +x):
//   chest  origin at the belt, y up: the trunk runs y −0.02…0.44, the shoulders are at (±0.33, 0.38), the neck at 0.5.
//          Whatever lies on his back keeps to z ≥ −0.25 there: the slung weapon lies just behind that (RIG.back).
//   hips   origin between the hip joints (the belt is at y 0.12); the thighs hang from (±0.12, 0).
//   head   origin at the neck: the skull's middle is at y 0.17 (r 0.17), the brows at 0.23, the hair's top at 0.36.
//   thigh / shin / upper / fore   origin at the joint, the limb running down −y (0.265, 0.255, 0.22, 0.27 long).

export const OUTFITS = ['sword', 'wizard', 'artificer', 'sorcerer'];

// ---------- the palette ----------
const SKIN = 0xd9a877; // the body's own (playerMesh.js)
const TUNIC = 0x9a8164;
const BUFF = 0xc9ae7e; // quilted linen
const BUFF_DARK = 0xa58a5c;
const MAIL = 0x8e949a;
const MAIL_DARK = 0x747a81;
const STEEL = 0xa9b0b8;
const MADDER = 0xa63a2a; // Athleticism's red
const GOLD = 0xd8ac3c;
const GREYBLUE = 0x6d7d94; // a scholar's undyed blue
const BLUE = 0x34508c;
const MIDNIGHT = 0x212b58;
const YELLOW = 0xe3b93f; // Wisdom's yellow
const WOAD = 0x3f6292; // Intelligence's blue
const HIDE = 0x7f5030; // an artificer's leather
const HIDE_DARK = 0x56351f;
const BRASS = 0xb8913c;
const PURPLE = 0x602e8e; // Influence's purple
const DUSK = 0x352c3c; // a sorcerer's dark cloth
const WRAP = 0xcbbda3; // linen bindings
const BONE = 0xefe6c8;
const STONE_PALE = 0xdcebf0; // the staff's stone
const RUBY = 0xb5262b;
const SAPPHIRE = 0x2f4fae;

const TAU = Math.PI * 2;
const SIDES = [-1, 1]; // side 0 is at −x, side 1 at +x
const UP = new THREE.Vector3(0, 1, 0);
const FACE = Math.cos(Math.PI / 8); // a flat of an eight-sided tube lies this share of its radius out

// ---------- the pieces everything is made of ----------

// add one piece to a Group: mesh() with a scale besides
function put(g, geo, color, { sx = 1, sy = 1, sz = 1, ...at } = {}) {
  const m = mesh(geo, color, at);
  m.scale.set(sx, sy, sz);
  g.add(m);
  return m;
}

// an eight-sided tube standing on y with a FLAT to the front (kit's cyl has a corner there)
function tube(rt, rb, h, seg = 8) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, seg);
  geo.rotateY(Math.PI / seg);
  return geo;
}

// a straight bar from a to b, w across (and d deep)
function rod(g, a, b, w, color, d = w) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const m = mesh(box(w, from.distanceTo(to), d), color);
  m.position.copy(from).add(to).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, to.sub(from).normalize());
  g.add(m);
  return m;
}

// a solid between two rings, each [y, half-width, half-depth], a flat to the front
function drum(top, bottom, n = 8) {
  const pts = [];
  for (const [y, rx, rz] of [top, bottom]) {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * TAU) / n;
      pts.push([Math.sin(a) * rx, y, Math.cos(a) * rz]);
    }
  }
  return hull(pts);
}

// rings of two tones down a limb (mail, bindings): from yTop to yBottom in n bands
function bands(g, rt, rb, yTop, yBottom, n, colors, seg = 8) {
  const h = (yTop - yBottom) / n;
  for (let i = 0; i < n; i++) {
    const r0 = rt + ((rb - rt) * i) / n;
    const r1 = rt + ((rb - rt) * (i + 1)) / n;
    put(g, cyl(r0, r1, h, seg), colors[i % colors.length], { y: yTop - (i + 0.5) * h });
  }
}

// One leg's half of a skirt: a D-shaped length of cloth hung from the hip (on
// a thigh) or the knee (on a shin), its flat side on the body's midline, so
// the two halves part with the stride. s is the leg's side; top and bottom are
// rings [y, half-width out from the midline, half-depth]. `front` / `back`
// cut it short that way: a coat open before him, an apron that is only a front.
const MID = RIG.hipX + 0.004; // a hair past the midline, so the halves meet
function halfSkirt(s, top, bottom, { front = Infinity, back = -Infinity } = {}) {
  const pts = [];
  const cut = (z) => Math.min(front, Math.max(back, z));
  for (const [y, w, d] of [top, bottom]) {
    for (let i = 0; i <= 4; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 4;
      pts.push([s * (w * Math.cos(a) - MID), y, cut(d * Math.sin(a))]);
    }
    pts.push([-s * MID, y, cut(d)], [-s * MID, y, cut(-d)]);
  }
  return hull(pts);
}

// A cloak down his back: a solid of cloth rounded about him between two rings,
// each [y, half-width, the z of its front edge, the z of its back].
function cloak(top, bottom) {
  const pts = [];
  for (const [y, w, zf, zb] of [top, bottom]) {
    for (let i = 0; i <= 4; i++) {
      const a = (i * Math.PI) / 4; // from one side, round the back, to the other
      pts.push([w * Math.cos(a), y, zf + (zb - zf) * Math.sin(a)]);
    }
  }
  return hull(pts);
}
function cloakDown(g, rings, color) {
  for (let i = 0; i + 1 < rings.length; i++) g.add(mesh(cloak(rings[i], rings[i + 1]), color));
}

// ---------- the trunk (on the chest) ----------
const TRUNK = { top: 0.238, bottom: 0.26, y0: -0.025, y1: 0.445, sz: 0.76 };
const trunkR = (y) => TRUNK.bottom + ((TRUNK.top - TRUNK.bottom) * (y - TRUNK.y0)) / (TRUNK.y1 - TRUNK.y0);
const front = (y, k = 1) => trunkR(y) * k * FACE * TRUNK.sz; // the z of its front flat at that height
const TRUNK_LEAN = -Math.atan(((TRUNK.bottom - TRUNK.top) * FACE * TRUNK.sz) / (TRUNK.y1 - TRUNK.y0));

function trunk(g, color, k = 1) {
  put(g, tube(TRUNK.top * k, TRUNK.bottom * k, TRUNK.y1 - TRUNK.y0), color, { y: (TRUNK.y0 + TRUNK.y1) / 2, sz: TRUNK.sz });
}
// out over the shoulders, from the trunk's top to the neck
function yoke(g, color, { rx = 0.312, rz = 0.2, y0 = 0.3, y1 = 0.468 } = {}) {
  g.add(mesh(drum([y1, 0.15, 0.12], [y0, rx, rz]), color));
}
function collar(g, color, { rt = 0.115, rb = 0.175, y = 0.492, h = 0.07 } = {}) {
  put(g, tube(rt, rb, h), color, { y, sz: 0.88 });
}
// a spot on one of the trunk's eight flats (0 the front, 2 his left… round by 45°), u along it
function onTrunk(i, y, { u = 0, k = 1, lift = 0 } = {}) {
  const a = (i * Math.PI) / 4;
  const r = trunkR(y) * k * FACE + lift;
  return {
    x: Math.sin(a) * r + Math.cos(a) * u,
    y,
    z: (Math.cos(a) * r - Math.sin(a) * u) * TRUNK.sz,
    ry: Math.atan2(Math.sin(a), Math.cos(a) / TRUNK.sz),
  };
}
// a flat piece laid on the trunk's front
function plate(g, w, h, color, y, { x = 0, t = 0.016, lift = 0.004, k = 1 } = {}) {
  g.add(mesh(box(w, h, t), color, { x, y, z: front(y, k) + lift, rx: TRUNK_LEAN }));
}
// stitched lines down a quilted coat
function stitching(g, color, y0 = -0.02, y1 = 0.3) {
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8; // a flat's middle at even i, a corner at odd
    const at = (y) => {
      const r = trunkR(y) * (i % 2 ? 1 : FACE);
      return [Math.sin(a) * r, y, Math.cos(a) * r * TRUNK.sz];
    };
    rod(g, at(y0), at(y1), 0.012, color);
  }
}
// studs in rows on some of the trunk's flats
function studs(g, flats, ys, color, k = 1) {
  for (const i of flats) {
    for (const y of ys) {
      for (const u of [-0.045, 0.045]) g.add(mesh(box(0.02, 0.02, 0.014), color, onTrunk(i, y, { u, k, lift: 0.003 })));
    }
  }
}
// a small star (two squares crossed) lying on a surface
function star(g, at, size = 0.034) {
  for (const rz of [0, Math.PI / 4]) g.add(mesh(box(size, size, 0.008), GOLD, { ...at, rz }));
}
// a collar standing round the back of his neck, open before his face
function standingCollar(g, color, { y0 = 0.45, y1 = 0.63, r0 = 0.15, r1 = 0.2 } = {}) {
  const pts = [];
  for (const [y, r] of [[y0, r0], [y1, r1]]) {
    for (let i = 0; i <= 6; i++) {
      const a = 1.05 + (i * (TAU - 2.1)) / 6; // from beside one cheek, round the back, to the other
      pts.push([Math.sin(a) * r, y, Math.cos(a) * r * 0.92]);
    }
  }
  g.add(mesh(hull(pts), color));
}

// ---------- the waist (on the hips) ----------
const WAIST = { top: 0.262, bottom: 0.29, y0: -0.09, y1: 0.13, sz: 0.76 };
const BELT = { r: 0.272, y: 0.115, sz: 0.78 };
function waist(g, color) {
  put(g, tube(WAIST.top, WAIST.bottom, WAIST.y1 - WAIST.y0), color, { y: (WAIST.y0 + WAIST.y1) / 2, sz: WAIST.sz });
}
function belt(g, color, buckle = null, { r = BELT.r, h = 0.058 } = {}) {
  put(g, tube(r, r, h), color, { y: BELT.y, sz: BELT.sz });
  if (buckle != null) g.add(mesh(box(0.066, 0.072, 0.02), buckle, { y: BELT.y, z: r * FACE * BELT.sz + 0.006 }));
}
// a spot on the belt: flat i (0 the front, round by 45°), y below the belt's line, out by lift
function onBelt(i, y = 0, lift = 0) {
  const a = (i * Math.PI) / 4;
  const r = BELT.r * FACE + lift;
  return { x: Math.sin(a) * r, y: BELT.y + y, z: Math.cos(a) * r * BELT.sz, ry: Math.atan2(Math.sin(a), Math.cos(a) / BELT.sz) };
}
function pouch(g, i, color = HIDE) {
  g.add(mesh(box(0.09, 0.1, 0.05), color, onBelt(i, -0.06, 0.02)));
  g.add(mesh(box(0.096, 0.04, 0.056), tone(color, 0.72), onBelt(i, -0.025, 0.022)));
}

// ---------- the arms ----------
// a whole sleeve on the upper arm — shoulder, arm, elbow (the body's own is hidden under it)
function sleeve(g, color, { top = 0.089, bottom = 0.081, ball = 0.097, elbow = 0.083 } = {}) {
  put(g, new THREE.SphereGeometry(ball, 6, 4), color);
  put(g, cyl(top, bottom, RIG.upperArm, 8), color, { y: -RIG.upperArm / 2 });
  put(g, new THREE.SphereGeometry(elbow, 6, 4), color, { y: -RIG.upperArm });
}
// a shell over the forearm's own sleeve, from the elbow to the wrist (the hand is left out of it)
function cuff(g, color, { top = 0.079, bottom = 0.076, y0 = 0, y1 = -0.215 } = {}) {
  put(g, cyl(top, bottom, y0 - y1, 8), color, { y: (y0 + y1) / 2 });
}

// ---------- on the head ----------
// (the head is never hidden: these sit over his hair. His fringe stands out to
// 0.205 from the head's middle at y 0.24…0.29 — a brow band wider than that hides it.)

// a mail hood, or a leather one: over the head and down the neck behind, the face left open
function hood(g, color) {
  put(g, new THREE.SphereGeometry(0.197, 8, 5, 0, TAU, 0, 1.85), color, { y: 0.176, rx: -0.6 });
}
function kettleHat(g) {
  put(g, new THREE.SphereGeometry(0.214, 8, 4, 0, TAU, 0, Math.PI / 2), STEEL, { y: 0.262, z: 0.006, sy: 0.86 });
  put(g, cyl(0.226, 0.226, 0.042, 8), tone(STEEL, 0.74), { y: 0.272, z: 0.006 });
  put(g, cyl(0.226, 0.33, 0.055, 10), tone(STEEL, 0.9), { y: 0.246, z: 0.006 });
}
function helm(g, { rim = tone(STEEL, 0.72), nasal = STEEL, knob = null } = {}) {
  put(g, new THREE.SphereGeometry(0.222, 8, 4, 0, TAU, 0, Math.PI / 2), STEEL, { y: 0.262, z: 0.006, sy: 1.1 });
  put(g, cyl(0.229, 0.229, 0.042, 8), rim, { y: 0.262, z: 0.006 });
  g.add(mesh(box(0.042, 0.15, 0.022), nasal, { y: 0.19, z: 0.226 }));
  if (knob != null) put(g, new THREE.SphereGeometry(0.028, 5, 3), knob, { y: 0.512, z: 0.006 });
}
// a soft pointed hat with a brim, its point fallen back; k makes it taller
function pointedHat(g, color, { k = 1, band = null } = {}) {
  put(g, cyl(0.31, 0.335, 0.022, 10), tone(color, 0.86), { y: 0.3, rx: -0.07 });
  // three lengths, each leaning further: placed end to end
  const lengths = [
    [0.2, 0.135, 0.16 * k, -0.08],
    [0.135, 0.075, 0.15 * k, -0.32],
    [0.075, 0, 0.18 * k, -0.8],
  ];
  let y = 0.305;
  let z = -0.004;
  for (const [rb, rt, h, lean] of lengths) {
    const cy = y + (Math.cos(lean) * h) / 2;
    const cz = z + (Math.sin(lean) * h) / 2;
    put(g, rt ? cyl(rt, rb, h, 8) : new THREE.ConeGeometry(rb, h, 8), color, { y: cy, z: cz, rx: lean });
    y += Math.cos(lean) * (h - 0.012);
    z += Math.sin(lean) * (h - 0.012);
  }
  if (band != null) put(g, cyl(0.196, 0.207, 0.04, 8), band, { y: 0.332, z: -0.004 });
}
function leatherCap(g) {
  put(g, new THREE.SphereGeometry(0.2, 8, 5, 0, TAU, 0, 1.45), HIDE, { y: 0.182, rx: -0.42 });
  put(g, cyl(0.208, 0.205, 0.03, 8), HIDE_DARK, { y: 0.262, z: 0.012, rx: -0.12 }); // its rolled edge
}
function crown(g) {
  put(g, tube(0.15, 0.163, 0.056), GOLD, { y: 0.336 });
  put(g, new THREE.SphereGeometry(0.146, 8, 3, 0, TAU, 0, Math.PI / 2), tone(MADDER, 0.82), { y: 0.36, sy: 0.36 }); // the cap within it
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const at = (r, y) => ({ x: Math.sin(a) * r, y, z: Math.cos(a) * r, ry: a });
    if (i % 2 === 0) {
      // a fleuron: a stem, a lozenge on it, a bud each side
      g.add(mesh(box(0.026, 0.05, 0.014), GOLD, at(0.146, 0.385)));
      g.add(mesh(box(0.042, 0.042, 0.014), GOLD, { ...at(0.145, 0.425), rz: Math.PI / 4 }));
      g.add(mesh(box(0.07, 0.02, 0.013), GOLD, at(0.146, 0.396)));
      g.add(mesh(box(0.024, 0.026, 0.012), i % 4 ? SAPPHIRE : RUBY, at(0.153, 0.336))); // a stone under it
    } else {
      g.add(mesh(box(0.022, 0.034, 0.012), GOLD, at(0.147, 0.378))); // a low point between
      g.add(mesh(box(0.02, 0.02, 0.012), i % 4 === 1 ? SAPPHIRE : RUBY, at(0.153, 0.336)));
    }
  }
}

// ---------- the swordsman: the heaviest, and the best armed ----------
function dressSword(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  const stitch = tone(BUFF, 0.7);

  // Squire — a quilted gambeson, leather at the belt and wrists, a kettle hat
  wear('sword', [0], chest, (g) => {
    trunk(g, BUFF);
    yoke(g, BUFF);
    collar(g, BUFF_DARK, { rt: 0.12, rb: 0.15, y: 0.5, h: 0.09 });
    stitching(g, stitch);
  }, { hides: true });
  wear('sword', [0], hips, (g) => {
    waist(g, BUFF);
    belt(g, LEATHER, STEEL);
  }, { hides: true });
  arms.forEach((arm, i) => {
    wear('sword', [0], arm.upper, (g) => {
      sleeve(g, BUFF);
      for (const y of [-0.07, -0.15]) put(g, cyl(0.091, 0.089, 0.012, 8), stitch, { y });
    }, { hides: true });
    wear('sword', [0], arm.fore, (g) => {
      cuff(g, BUFF, { y1: -0.1 });
      cuff(g, LEATHER, { top: 0.084, bottom: 0.079, y0: -0.085, y1: -0.215 });
      for (const y of [-0.105, -0.195]) put(g, cyl(0.087, 0.086, 0.016, 8), tone(LEATHER, 0.7), { y });
    });
    wear('sword', [0], legs[i].thigh, (g) => {
      const s = SIDES[i];
      g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [-0.165, 0.286, 0.192]), BUFF));
      g.add(mesh(halfSkirt(s, [-0.15, 0.2875, 0.1935], [-0.172, 0.291, 0.197]), BUFF_DARK));
    });
  });
  wear('sword', [0], head, kettleHat, { headgear: true });

  // Knight and Lord — a mail hauberk and coif under a red surcoat, a nasal helm; the Lord's the grander
  for (const t of [1, 2]) {
    const lord = t === 2;
    wear('sword', [t], chest, (g) => {
      trunk(g, MADDER, 1.02); // the surcoat, over the mail
      yoke(g, MADDER, { rx: 0.3 });
      put(g, tube(0.125, 0.245, 0.105), MAIL, { y: 0.455, sz: 0.8 }); // the coif's mantle on his shoulders
      put(g, tube(0.106, 0.128, 0.07), MAIL_DARK, { y: 0.522, sz: 0.9 });
      if (lord) {
        // a gold cross on his breast, and a short cloak down his back
        plate(g, 0.034, 0.17, GOLD, 0.2, { k: 1.02 });
        plate(g, 0.12, 0.034, GOLD, 0.235, { k: 1.02 });
        const dark = tone(MADDER, 0.66);
        cloakDown(g, [[0.47, 0.17, -0.08, -0.19], [0.32, 0.3, -0.1, -0.248], [-0.12, 0.315, -0.1, -0.25]], dark);
        g.add(mesh(cloak([-0.12, 0.318, -0.1, -0.253], [-0.15, 0.32, -0.1, -0.255]), GOLD));
        for (const s of SIDES) put(g, cyl(0.03, 0.03, 0.014, 6), GOLD, { x: s * 0.13, y: 0.43, z: 0.125, rx: Math.PI / 2 - 0.5 }); // its clasps
        rod(g, [-0.13, 0.428, 0.13], [0.13, 0.428, 0.13], 0.012, GOLD);
      }
    }, { hides: true });
    wear('sword', [t], hips, (g) => {
      waist(g, MADDER);
      belt(g, LEATHER, lord ? GOLD : STEEL);
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('sword', [t], arm.upper, (g) => {
        put(g, new THREE.SphereGeometry(0.097, 6, 4), MAIL);
        bands(g, 0.089, 0.081, 0, -RIG.upperArm, 3, [MAIL, MAIL_DARK]);
        put(g, new THREE.SphereGeometry(lord ? 0.095 : 0.083, 6, 4), lord ? STEEL : MAIL_DARK, { y: -RIG.upperArm }); // the elbow (a Lord's has its cop)
        // an ailette: a small square of his colour standing on the shoulder
        g.add(mesh(box(0.014, 0.105, 0.105), MADDER, { x: s * 0.1, y: 0.03 }));
        if (lord) g.add(mesh(box(0.016, 0.044, 0.044), GOLD, { x: s * 0.102, y: 0.03, rx: Math.PI / 4 }));
      }, { hides: true });
      wear('sword', [t], arm.fore, (g) => {
        bands(g, 0.079, 0.076, 0, -0.215, 3, [MAIL_DARK, MAIL]);
      });
      wear('sword', [t], legs[i].thigh, (g) => {
        const hem = lord ? -0.25 : -0.165;
        g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [hem, 0.292, 0.198]), MADDER));
        if (lord) {
          g.add(mesh(halfSkirt(s, [hem + 0.03, 0.2925, 0.1985], [hem - 0.004, 0.296, 0.202]), GOLD));
          put(g, new THREE.SphereGeometry(0.106, 6, 4), STEEL, { y: -RIG.thigh - 0.012, z: 0.024 }); // a knee cop
        } else {
          g.add(mesh(halfSkirt(s, [-0.12, 0.268, 0.176], [-0.215, 0.283, 0.188]), MAIL)); // the hauberk's skirt under it
          g.add(mesh(halfSkirt(s, [-0.2, 0.2835, 0.1885], [-0.219, 0.285, 0.19]), MAIL_DARK));
        }
      });
      wear('sword', [t], legs[i].shin, (g) => {
        bands(g, 0.098, 0.095, 0.012, -0.105, 2, [MAIL, MAIL_DARK]);
      });
    });
    wear('sword', [t], head, (g) => {
      hood(g, MAIL);
      helm(g, lord ? { rim: GOLD, nasal: GOLD, knob: GOLD } : {});
    }, { headgear: true });
  }
}

// ---------- the wizard: robes to the ankle, and a hat ----------
function dressWizard(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  const LOOKS = [
    { robe: GREYBLUE, trim: null },
    { robe: BLUE, trim: YELLOW },
    { robe: MIDNIGHT, trim: GOLD },
  ];
  LOOKS.forEach(({ robe, trim }, t) => {
    const dark = tone(robe, 0.8);
    wear('wizard', [t], chest, (g) => {
      trunk(g, robe);
      yoke(g, robe);
      if (t === 0) {
        // a scholar's hood, thrown back on his shoulders
        put(g, tube(0.13, 0.215, 0.085), dark, { y: 0.475, sz: 0.86 });
        put(g, new THREE.SphereGeometry(0.15, 7, 4), dark, { y: 0.39, z: -0.165, sy: 0.95, sz: 0.5 });
      } else collar(g, dark);
      if (t === 1) {
        // a short cape over the shoulders, banded in yellow
        g.add(mesh(drum([0.475, 0.13, 0.115], [0.275, 0.43, 0.262]), dark));
        g.add(mesh(drum([0.297, 0.401, 0.2495], [0.271, 0.436, 0.266]), trim));
      }
      if (t === 2) {
        // a few gold stars, and a long mantle with a standing collar
        star(g, onTrunk(0, 0.33, { u: -0.045, lift: 0.004 }));
        star(g, onTrunk(0, 0.14, { u: 0.04, lift: 0.004 }), 0.028);
        star(g, onTrunk(1, 0.24, { lift: 0.004 }), 0.03);
        star(g, onTrunk(7, 0.08, { lift: 0.004 }), 0.026);
        cloakDown(g, [[0.47, 0.18, -0.09, -0.2], [0.3, 0.33, -0.1, -0.248], [-0.07, 0.3, -0.11, -0.25], [-0.46, 0.37, -0.13, -0.35]], dark);
        g.add(mesh(cloak([-0.43, 0.372, -0.13, -0.351], [-0.468, 0.378, -0.13, -0.357]), trim));
        standingCollar(g, dark);
      }
    }, { hides: true });
    wear('wizard', [t], hips, (g) => {
      waist(g, robe);
      belt(g, t === 0 ? ROPE : LEATHER, [null, BRASS, GOLD][t]);
      // a scroll case hung at his left hip
      const at = onBelt(7, -0.11, 0.03);
      put(g, cyl(0.034, 0.034, 0.2, 6), LEATHER, { ...at, ry: 0, rz: 0.45, rx: 0.1 });
      for (const e of [-1, 1]) put(g, cyl(0.038, 0.038, 0.03, 6), BONE, { x: at.x - e * 0.041, y: at.y + e * 0.085, z: at.z + e * 0.008, rz: 0.45, rx: 0.1 });
      rod(g, [at.x - 0.02, at.y + 0.05, at.z - 0.01], [at.x + 0.03, BELT.y, at.z - 0.03], 0.014, LEATHER);
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('wizard', [t], arm.upper, (g) => sleeve(g, robe, { top: 0.09, bottom: 0.095, ball: 0.098, elbow: 0.093 }), { hides: true });
      wear('wizard', [t], arm.fore, (g) => {
        put(g, cyl(0.088, 0.113, 0.2, 8), robe, { y: -0.1 }); // the sleeve's bell
        if (trim != null) put(g, cyl(0.1125, 0.117, 0.032, 8), trim, { y: -0.186 });
      });
      // the robe: each half hung from a thigh, and from the knee down from a shin
      wear('wizard', [t], legs[i].thigh, (g) => {
        g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [-0.3, 0.28, 0.186]), robe));
      }, { hides: true });
      wear('wizard', [t], legs[i].shin, (g) => {
        g.add(mesh(halfSkirt(s, [0.03, 0.286, 0.192], [-0.21, 0.31, 0.215]), robe));
        if (trim != null) g.add(mesh(halfSkirt(s, [-0.175, 0.3105, 0.2155], [-0.213, 0.314, 0.219]), trim));
      });
    });
    if (t === 1) wear('wizard', [1], head, (g) => pointedHat(g, robe), { headgear: true });
    if (t === 2) {
      wear('wizard', [2], head, (g) => {
        pointedHat(g, robe, { k: 1.28, band: GOLD });
        star(g, { x: 0, y: 0.43, z: 0.158, rx: -0.42 }, 0.03);
      }, { headgear: true });
    }
  });
}

// ---------- the artificer: leather, brass, and blue ----------
function dressArtificer(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  const scarf = (g) => {
    put(g, tube(0.125, 0.168, 0.07), WOAD, { y: 0.487, sz: 0.9 });
    g.add(mesh(box(0.06, 0.05, 0.04), WOAD, { x: 0.02, y: 0.452, z: 0.15 }));
    g.add(mesh(box(0.045, 0.09, 0.02), tone(WOAD, 0.86), { x: 0.032, y: 0.395, z: 0.17, rz: -0.2 }));
  };
  // a case of quarrels at his right hip, behind
  const quarrels = (g) => {
    const at = onBelt(3, -0.12, 0.03);
    g.add(mesh(box(0.075, 0.2, 0.05), HIDE_DARK, { ...at, rz: 0.12 }));
    g.add(mesh(box(0.08, 0.03, 0.055), BRASS, { ...at, y: at.y + 0.085, x: at.x - 0.01, rz: 0.12 }));
    for (const [u, lift] of [[-0.02, 0.05], [0.004, 0.065], [0.026, 0.045]]) {
      const x = at.x - 0.014 + u * Math.cos(at.ry);
      const z = at.z - u * Math.sin(at.ry);
      rod(g, [x, at.y + 0.09, z], [x - 0.008, at.y + 0.1 + lift, z], 0.011, WOOD_PALE);
      g.add(mesh(box(0.008, 0.035, 0.026), WOAD, { x: x - 0.007, y: at.y + 0.085 + lift, z, ry: at.ry }));
    }
  };

  // Squire — a leather apron over his tunic, sleeves rolled, a tool belt, a cap
  wear('artificer', [0], chest, (g) => {
    trunk(g, TUNIC);
    yoke(g, TUNIC);
    plate(g, 0.2, 0.33, HIDE, 0.16, { t: 0.02, lift: 0.008 }); // the apron's bib
    for (const s of SIDES) rod(g, [s * 0.08, 0.31, front(0.31) + 0.012], [s * 0.1, 0.468, 0.085], 0.026, HIDE_DARK, 0.012); // and its strap
    scarf(g);
  }, { hides: true });
  wear('artificer', [0], hips, (g) => {
    waist(g, TUNIC);
    g.add(mesh(box(0.25, 0.2, 0.012), HIDE, { y: 0.03, z: 0.196 })); // the apron, at his middle
    belt(g, HIDE_DARK, BRASS, { r: 0.285 });
    pouch(g, 1);
    pouch(g, 3, HIDE_DARK);
    // a small hammer through the belt behind
    const at = onBelt(5, 0, 0.03);
    rod(g, [at.x, at.y + 0.03, at.z], [at.x - 0.015, at.y - 0.17, at.z - 0.01], 0.022, WOOD);
    g.add(mesh(box(0.1, 0.045, 0.042), 0x6f757c, { ...at, y: at.y + 0.05 }));
  }, { hides: true });
  arms.forEach((arm, i) => {
    const s = SIDES[i];
    wear('artificer', [0], arm.fore, (g) => {
      cuff(g, SKIN, { top: 0.074, bottom: 0.0735 }); // the forearm bare
      put(g, cyl(0.088, 0.086, 0.05, 8), tone(TUNIC, 0.86), { y: -0.012 }); // the sleeve rolled to the elbow
    });
    wear('artificer', [0], legs[i].thigh, (g) => {
      g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [-0.135, 0.292, 0.182]), TUNIC));
      // the apron's half: a stiff front, to the knee
      const x0 = -s * MID;
      const x1 = s * (0.19 - MID);
      g.add(mesh(hull([
        [x0, -0.005, 0.1], [x1, -0.005, 0.1], [x0, -0.005, 0.212], [x1, -0.005, 0.212],
        [x0, -0.275, 0.085], [x1, -0.275, 0.085], [x0, -0.275, 0.155], [x1, -0.275, 0.155],
      ]), HIDE));
    });
  });
  wear('artificer', [0], head, leatherCap, { headgear: true });

  // Knight — a studded jack, blue sleeves, a bracer with its works on the off arm, quarrels at the hip, a hood
  // Lord — a master's long studded coat, a brass pauldron, a folded bow-frame on his back, brass-capped boots
  for (const t of [1, 2]) {
    const lord = t === 2;
    const coat = lord ? HIDE_DARK : HIDE;
    wear('artificer', [t], chest, (g) => {
      trunk(g, coat, 1.03);
      yoke(g, lord ? coat : HIDE_DARK);
      scarf(g);
      if (lord) {
        // the coat open down the front on a blue lining
        plate(g, 0.07, 0.36, tone(TUNIC, 0.9), 0.16, { k: 1.03, t: 0.012, lift: 0.002 });
        for (const s of SIDES) plate(g, 0.032, 0.36, WOAD, 0.16, { x: s * 0.05, k: 1.03, lift: 0.004 });
        studs(g, [1, 7, 4], [0.06, 0.18], BRASS, 1.03);
        // the harness, and the folded bow-frame it carries behind his off shoulder
        rod(g, [-0.13, 0.4, 0.2], [0.17, 0.0, 0.2], 0.03, LEATHER, 0.012);
        rod(g, [-0.13, 0.42, -0.2], [0.17, 0.0, -0.205], 0.03, LEATHER, 0.012);
        rod(g, [-0.175, 0.14, -0.232], [-0.1, 0.66, -0.214], 0.036, WOOD, 0.03);
        rod(g, [-0.215, 0.2, -0.236], [-0.145, 0.63, -0.22], 0.02, WOOD_PALE);
        rod(g, [-0.13, 0.17, -0.236], [-0.062, 0.6, -0.22], 0.02, WOOD_PALE);
        g.add(mesh(box(0.1, 0.04, 0.04), BRASS, { x: -0.104, y: 0.632, z: -0.217, rz: -0.14 }));
        g.add(mesh(box(0.05, 0.04, 0.04), BRASS, { x: -0.172, y: 0.16, z: -0.232, rz: -0.14 }));
      } else {
        studs(g, [0, 1, 7, 4], [0.07, 0.2], BRASS, 1.03);
      }
    }, { hides: true });
    wear('artificer', [t], hips, (g) => {
      waist(g, coat);
      belt(g, HIDE_DARK, BRASS, { r: 0.278 });
      pouch(g, 1, lord ? HIDE : HIDE_DARK);
      quarrels(g);
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('artificer', [t], arm.upper, (g) => {
        sleeve(g, lord ? coat : WOAD);
        if (lord && i === 0) {
          // a brass pauldron on the off shoulder
          put(g, new THREE.SphereGeometry(0.12, 6, 3, 0, TAU, 0, 1.4), BRASS, { x: s * 0.012, y: 0.012, rz: -s * 0.55 });
          put(g, cyl(0.1, 0.106, 0.04, 8), tone(BRASS, 0.82), { y: -0.075 });
        }
      }, { hides: true });
      wear('artificer', [t], arm.fore, (g) => {
        cuff(g, lord ? coat : WOAD, { y1: -0.1 });
        cuff(g, HIDE_DARK, { top: 0.084, bottom: 0.079, y0: -0.075, y1: -0.215 });
        if (lord) put(g, cyl(0.089, 0.088, 0.04, 8), WOAD, { y: -0.07 });
        if (i === 0) {
          // the off arm's bracer: brass-bound, a small latch and its spring on the back of it
          for (const y of [-0.09, -0.2]) put(g, cyl(0.088, 0.087, 0.018, 8), BRASS, { y });
          g.add(mesh(box(0.03, 0.08, 0.046), BRASS, { x: s * 0.092, y: -0.145 }));
          g.add(mesh(box(0.012, 0.012, 0.1), STEEL, { x: s * 0.112, y: -0.118 }));
          rod(g, [s * 0.112, -0.118, 0.0], [s * 0.118, -0.19, 0.012], 0.01, STEEL);
        }
      });
      wear('artificer', [t], legs[i].thigh, (g) => {
        if (lord) {
          g.add(mesh(halfSkirt(s, [-0.01, 0.262, 0.172], [-0.3, 0.3, 0.2], { front: 0.04 }), coat)); // the coat's tails
          g.add(mesh(halfSkirt(s, [-0.27, 0.2985, 0.199], [-0.304, 0.304, 0.203], { front: 0.044 }), HIDE));
          g.add(mesh(halfSkirt(s, [-0.01, 0.25, 0.166], [-0.14, 0.262, 0.178]), WOAD)); // the blue tunic under it
        } else {
          g.add(mesh(halfSkirt(s, [-0.01, 0.26, 0.17], [-0.14, 0.29, 0.196]), coat));
          g.add(mesh(halfSkirt(s, [-0.122, 0.288, 0.195], [-0.146, 0.2945, 0.2]), HIDE_DARK));
        }
      });
      if (lord) {
        wear('artificer', [2], legs[i].foot, (g) => {
          g.add(mesh(box(0.172, 0.1, 0.085), BRASS, { y: -0.006, z: 0.128 })); // a brass toe cap
        });
      }
    });
  }
  wear('artificer', [1, 2], head, (g) => {
    hood(g, HIDE);
    put(g, cyl(0.208, 0.204, 0.055, 8), BRASS, { y: 0.27, z: 0.012 });
  }, { headgear: true });
}

// ---------- the sorcerer: light, bare-armed, in purple and gold ----------
function dressSorcerer(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  const mantle = tone(PURPLE, 0.8);

  for (const t of [0, 1, 2]) {
    wear('sorcerer', [t], chest, (g) => {
      if (t < 2) {
        trunk(g, DUSK);
        yoke(g, DUSK, { rx: 0.29 });
        collar(g, PURPLE, { rt: 0.118, rb: 0.168, y: 0.482, h: 0.05 });
      }
      if (t === 1) {
        // a light leather cuirass
        put(g, tube(0.246, 0.262, 0.36), LEATHER, { y: 0.165, sz: 0.775 });
        put(g, tube(0.249, 0.249, 0.02), GOLD, { y: 0.34, sz: 0.775 });
        for (const s of SIDES) rod(g, [s * 0.11, 0.33, 0.175], [s * 0.13, 0.465, 0.07], 0.035, LEATHER, 0.014);
      }
      if (t === 2) {
        // a long coat, open on the dark tunic, trimmed in gold
        trunk(g, PURPLE, 1.03);
        yoke(g, PURPLE, { rx: 0.29 });
        plate(g, 0.08, 0.44, DUSK, 0.2, { k: 1.03, t: 0.012, lift: 0.002 });
        for (const s of SIDES) plate(g, 0.016, 0.44, GOLD, 0.2, { x: s * 0.048, k: 1.03, lift: 0.004 });
      }
      if (t >= 1) {
        // a mantle clasped at the weapon shoulder, its collar raised (a Lord's falls fuller and longer)
        const rings = t === 1
          ? [[0.47, 0.18, -0.09, -0.2], [0.3, 0.33, -0.1, -0.248], [-0.07, 0.3, -0.11, -0.25], [-0.3, 0.33, -0.12, -0.3]]
          : [[0.47, 0.19, -0.08, -0.2], [0.3, 0.35, -0.08, -0.248], [-0.07, 0.33, -0.1, -0.25], [-0.5, 0.42, -0.12, -0.37]];
        cloakDown(g, rings, mantle);
        if (t === 2) g.add(mesh(cloak([-0.47, 0.422, -0.12, -0.371], [-0.508, 0.428, -0.12, -0.377]), GOLD));
        standingCollar(g, mantle);
        rod(g, [-0.27, 0.31, 0.13], [0.19, 0.445, 0.13], 0.1, mantle, 0.03); // drawn across his breast to the clasp
        put(g, cyl(0.04, 0.04, 0.016, 6), GOLD, { x: 0.19, y: 0.44, z: 0.15, rx: Math.PI / 2 });
      }
    }, { hides: true });
    wear('sorcerer', [t], hips, (g) => {
      waist(g, t === 2 ? PURPLE : DUSK);
      // a purple sash, knotted at the off hip, its ends hanging
      put(g, tube(0.278, 0.281, 0.1), PURPLE, { y: 0.1, sz: BELT.sz });
      const at = onBelt(7, -0.015, 0.03);
      g.add(mesh(box(0.07, 0.07, 0.05), tone(PURPLE, 0.85), at));
      rod(g, [at.x - 0.02, at.y, at.z], [at.x - 0.05, at.y - 0.26, at.z + 0.01], 0.06, PURPLE, 0.02);
      rod(g, [at.x + 0.02, at.y, at.z + 0.005], [at.x + 0.04, at.y - 0.2, at.z + 0.03], 0.055, tone(PURPLE, 0.88), 0.02);
      if (t === 2) g.add(mesh(box(0.05, 0.05, 0.02), GOLD, { y: 0.1, z: 0.281 * FACE * BELT.sz + 0.008, rz: Math.PI / 4 }));
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('sorcerer', [t], arm.upper, (g) => {
        // the arm bare from the shoulder
        put(g, new THREE.SphereGeometry(0.086, 6, 4), SKIN);
        put(g, cyl(0.075, 0.067, RIG.upperArm, 8), SKIN, { y: -RIG.upperArm / 2 });
        put(g, new THREE.SphereGeometry(0.069, 6, 4), SKIN, { y: -RIG.upperArm });
        if (t >= 1) put(g, cyl(0.079, 0.077, 0.036, 8), GOLD, { y: -0.09 });
      }, { hides: true });
      wear('sorcerer', [t], arm.fore, (g) => {
        bands(g, 0.078, 0.0745, -0.02, -0.212, 4, [WRAP, tone(WRAP, 0.84)]); // cloth wraps; the hand left bare
        if (t === 2) put(g, cyl(0.081, 0.08, 0.022, 8), GOLD, { y: -0.2 });
      });
      wear('sorcerer', [t], legs[i].thigh, (g) => {
        if (t === 2) {
          g.add(mesh(halfSkirt(s, [-0.01, 0.262, 0.172], [-0.3, 0.3, 0.2], { front: 0.03 }), PURPLE)); // the coat's tails
          g.add(mesh(halfSkirt(s, [-0.01, 0.25, 0.166], [-0.16, 0.264, 0.18]), DUSK));
        } else {
          g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [-0.16, 0.288, 0.195]), DUSK));
          g.add(mesh(halfSkirt(s, [-0.14, 0.2865, 0.1935], [-0.166, 0.2925, 0.199]), PURPLE));
        }
      });
      if (t === 2) {
        wear('sorcerer', [2], legs[i].shin, (g) => {
          g.add(mesh(halfSkirt(s, [0.03, 0.306, 0.206], [-0.11, 0.32, 0.216], { front: 0.03 }), PURPLE));
          g.add(mesh(halfSkirt(s, [-0.08, 0.3195, 0.2155], [-0.114, 0.324, 0.22], { front: 0.034 }), GOLD));
        });
      }
    });
  }
  // a Lord's gold circlet on his brow
  wear('sorcerer', [2], head, (g) => {
    put(g, cyl(0.188, 0.186, 0.028, 10), GOLD, { y: 0.262, sx: 0.96, sz: 1.01 });
    g.add(mesh(box(0.034, 0.04, 0.02), PURPLE, { y: 0.266, z: 0.19, rz: Math.PI / 4 }));
  }, { headgear: true });
}

// ---------- the things held in the hand ----------
// wand, staff and crossbow hang on rig.hold, as the stick does: the origin is
// the fist. Each returns its Group and `tip`, its business end in the Group's
// own frame.

// a wand: carried as the stick is, but short and slender, a pale tip to it
function buildWand() {
  const g = new THREE.Group();
  put(g, cyl(0.019, 0.011, 0.33, 6), WOOD_DARK, { y: -0.105 }); // from 0.06 above the fist to 0.27 below
  put(g, cyl(0.022, 0.022, 0.1, 6), LEATHER, { y: 0 });
  put(g, new THREE.SphereGeometry(0.024, 5, 3), BRASS, { y: 0.066 });
  put(g, cyl(0.014, 0.014, 0.016, 6), BRASS, { y: -0.262 });
  put(g, cyl(0.011, 0.004, 0.06, 6), BONE, { y: -0.3 });
  return { group: bake(g), tip: new THREE.Vector3(0, -0.33, 0) };
}

// a staff: tall and gnarled, gripped below its middle, a knot of roots at its head holding a pale stone.
// It is turned in the fist so that it stands upright while the arm hangs.
const STAFF_STAND = 0.9;
function buildStaff() {
  const g = new THREE.Group();
  g.rotation.x = STAFF_STAND;
  // the shaft, in crooked lengths from the foot to the head
  const bends = [[0, -0.46, 0], [0.006, -0.1, -0.004], [-0.008, 0.3, 0.008], [0.012, 0.66, -0.006], [0, 0.96, 0.004]];
  for (let i = 0; i + 1 < bends.length; i++) rod(g, bends[i], bends[i + 1], 0.042 - i * 0.003, i % 2 ? WOOD_DARK : tone(WOOD_DARK, 1.12));
  put(g, cyl(0.027, 0.027, 0.11, 6), LEATHER, { y: 0 });
  put(g, cyl(0.024, 0.02, 0.04, 6), BRASS, { y: -0.45 });
  // the head: roots curled up about the stone
  const top = 1.04;
  put(g, new THREE.IcosahedronGeometry(0.058, 0), STONE_PALE, { y: top });
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4 + 0.4;
    const out = [Math.sin(a), Math.cos(a)];
    rod(g, [out[0] * 0.012, 0.93, out[1] * 0.012], [out[0] * 0.075, top - 0.03, out[1] * 0.075], 0.026, WOOD_DARK);
    rod(g, [out[0] * 0.075, top - 0.04, out[1] * 0.075], [out[0] * 0.05, top + 0.07, out[1] * 0.05], 0.02, tone(WOOD_DARK, 1.15));
  }
  return { group: bake(g), tip: new THREE.Vector3(0, top, 0) };
}

// a crossbow: it lies along the forearm (the hold's own turn undone), so with
// the arm stretched out level before him it points ahead, its bow level.
// In its frame −y is forward (down the bolt), +z is up, x is across.
function buildCrossbow() {
  const g = new THREE.Group();
  g.rotation.x = RIG.hold;
  const dark = tone(WOOD, 0.8);
  g.add(mesh(box(0.042, 0.47, 0.046), WOOD, { y: -0.185, z: 0.026 })); // the tiller: the fist at its butt
  g.add(mesh(box(0.046, 0.07, 0.05), dark, { y: 0.03, z: 0.026 }));
  // the bow, its limbs swept back, and the string drawn to the nut
  g.add(mesh(box(0.15, 0.03, 0.026), WOOD_DARK, { y: -0.385, z: 0.03 }));
  for (const s of SIDES) {
    rod(g, [s * 0.07, -0.386, 0.03], [s * 0.225, -0.33, 0.03], 0.024, WOOD_DARK, 0.022);
    rod(g, [s * 0.225, -0.33, 0.034], [0, -0.12, 0.054], 0.007, BONE);
  }
  g.add(mesh(box(0.05, 0.036, 0.05), tone(WOOD_DARK, 0.8), { y: -0.385, z: 0.03 })); // the binding at the nose
  g.add(mesh(box(0.026, 0.03, 0.024), BRASS, { y: -0.12, z: 0.058 })); // the nut
  rod(g, [0, -0.1, 0.0], [0, 0.02, -0.03], 0.012, STEEL); // the long trigger under it
  rod(g, [0, -0.14, 0.057], [0, -0.4, 0.057], 0.012, WOOD_PALE); // a bolt in the groove
  g.add(mesh(box(0.018, 0.04, 0.018), STEEL, { y: -0.415, z: 0.057 }));
  g.add(mesh(box(0.004, 0.05, 0.03), WOAD, { y: -0.17, z: 0.066 })); // its fletching
  return { group: bake(g), tip: new THREE.Vector3(0, -0.44, 0.057) };
}

// a book, open on the off hand: it lies on the hand's fore side, so with that
// forearm raised level before him its pages are up. Hangs on the off forearm.
function buildBook() {
  const g = new THREE.Group();
  g.position.set(0, -0.285, 0.056);
  const cover = 0x5a2f3a;
  for (const s of SIDES) {
    g.add(mesh(box(0.118, 0.19, 0.012), cover, { x: s * 0.058, z: 0.004, ry: s * 0.16 }));
    g.add(mesh(box(0.105, 0.172, 0.018), PAGE, { x: s * 0.056, z: 0.018, ry: s * 0.16 }));
    for (let i = 0; i < 4; i++) {
      g.add(mesh(box(i === 3 ? 0.045 : 0.075, 0.007, 0.003), INK, { x: s * (i === 3 ? 0.043 : 0.057), y: 0.05 - i * 0.03, z: 0.0285 + 0.001, ry: s * 0.16 }));
    }
  }
  g.add(mesh(box(0.022, 0.19, 0.014), tone(cover, 0.8), { z: -0.002 })); // the spine
  g.add(mesh(box(0.012, 0.11, 0.004), MADDER, { x: 0.004, y: -0.05, z: 0.03 })); // a ribbon to mark the place
  return { group: bake(g), tip: new THREE.Vector3(0, 0, 0.05) };
}

// ---------- dressing a rig ----------
// rig: what buildPlayerMesh() returns.
export function buildArmor(rig) {
  const pieces = []; // { g, path, tiers, joint, hides, headgear }
  const bodies = new Map(); // joint → the body's own meshes on it

  // one piece of an outfit, on the joint it covers. hides: it stands in for the
  // body's own mesh there. headgear: put off while he is crowned.
  function wear(path, tiers, joint, build, { hides = false, headgear = false } = {}) {
    if (!bodies.has(joint)) bodies.set(joint, joint.children.filter((c) => c.isMesh));
    const g = new THREE.Group();
    build(g);
    bake(g);
    g.visible = false;
    joint.add(g);
    pieces.push({ g, path, tiers, joint, hides, headgear });
  }
  dressSword(wear, rig);
  dressWizard(wear, rig);
  dressArtificer(wear, rig);
  dressSorcerer(wear, rig);

  const crownOn = new THREE.Group();
  crown(crownOn);
  bake(crownOn);
  crownOn.visible = false;
  rig.head.add(crownOn);

  // path: one of OUTFITS, or null — nothing worn, the plain peasant as he was built.
  // tier: 0 Squire, 1 Knight, 2 Lord. crowned: the crown on his bare head.
  function set({ path = null, tier = 0, crowned = false } = {}) {
    const rank = Math.max(0, Math.min(2, Math.round(tier) || 0));
    const covered = new Set();
    for (const p of pieces) {
      p.g.visible = p.path === path && p.tiers.includes(rank) && !(p.headgear && crowned);
      if (p.g.visible && p.hides) covered.add(p.joint);
    }
    for (const [joint, meshes] of bodies) {
      for (const m of meshes) m.visible = !covered.has(joint);
    }
    crownOn.visible = !!crowned;
  }

  // ----- in his hands -----
  const made = { wand: buildWand(), staff: buildStaff(), book: buildBook(), crossbow: buildCrossbow() };
  const items = {};
  for (const name in made) {
    items[name] = made[name].group;
    items[name].visible = false;
    (name === 'book' ? rig.arms[0].fore : rig.hold).add(items[name]);
  }
  let shown = null;
  function setHand(item) {
    shown = item in made ? item : null;
    for (const name in items) items[name].visible = name === shown;
  }
  // the world position of the shown thing's business end, into `out`; null with empty hands
  function tip(out) {
    if (!shown) return null;
    items[shown].updateWorldMatrix(true, false);
    return out.copy(made[shown].tip).applyMatrix4(items[shown].matrixWorld);
  }

  return { set, setHand, hand: () => shown, tip, items };
}
