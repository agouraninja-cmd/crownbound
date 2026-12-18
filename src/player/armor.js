import { REAL_HERO } from './heroLook.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, bake, hull, tone } from '../scene/meshUtils.js';
import { box, cyl, LEATHER, WOOD, WOOD_DARK, WOOD_PALE, PAGE, INK, ROPE } from '../scene/kit.js';
import { RIG, metalLook, metalColor } from './playerMesh.js';

// What he wears once he has a mentor: the outfits of the five paths (his TITLE's) at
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
// The things held hang from the weapon fist (rig.hold: the wand, the staff, the
// crossbow) and from the off forearm (the book). The wand and the book are
// fixed there. The staff and the crossbow keep a line of their own, worked out
// from how the weapon arm stands each time they are drawn — nothing has to be
// called every frame (see "things that keep a line of their own", below).
//
// Nothing here is shared between figures: buildArmor(rig) may be called for as
// many rigs as there are (the game's own, a preview's).
//
// GEAR · LOOKS (Martia, 2026-12-07; owner GEAR): the SMITH'S ARMOR, a worn layer over whichever outfit he
// has on (or the plain tunic) — `setMetal(mat)`, mat a material id of src/state/gear.js (null: none, and the
// figure is exactly as before: nothing of the layer exists until armor is first worn). Plate is a breastplate,
// pauldrons and greaves; chain mail is a mail mantle, sleeves and the hauberk's skirt in rows of small dull
// links; over the wizard's robes and the dragic's bare arms, bracers alone (the rules protect all the same). NEVER a
// helm: the head is left as it is. Built as the outfits are — ONE mesh a joint (≤ 220 triangles in all),
// made the first time a fit is worn and kept; shown and hidden by set() / setMetal(); a change of metal
// recolours its vertices in place (no geometry, no material made). Each layer mesh wears the material the
// body's own pieces on its joint wear (so a preview's stage keeps its own copies: ui/character.js). The fit
// follows the outfit (set()'s path): see LAYER_FITS. `layer()` reports what is shown, for the benches.
//
// Frames, for whoever adds a piece (the figure faces +z; side 0 is his off
// hand at −x, side 1 his weapon hand at +x):
//   chest  origin at the belt, y up: the trunk runs y −0.02…0.44, the shoulders are at (±0.33, 0.38), the neck at 0.5.
//          Whatever lies on his back keeps to z ≥ −0.25 there: the slung weapon lies just behind that (RIG.back).
//   hips   origin between the hip joints (the belt is at y 0.12); the thighs hang from (±0.12, 0).
//   head   origin at the neck: the skull's middle is at y 0.17 (r 0.17), the brows at 0.23, the hair's top at 0.36.
//   thigh / shin / upper / fore   origin at the joint, the limb running down −y (0.265, 0.255, 0.22, 0.27 long).

export const OUTFITS = ['sword', 'wizard', 'artificer', 'dragic', 'meric'];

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
const GREYBLUE = 0x808b99; // a scholar's plain grey-blue
const BLUE = 0x34508c;
const MIDNIGHT = 0x212b58;
const YELLOW = 0xe3b93f; // Wisdom's yellow
const WOAD = 0x3f6292; // Intelligence's blue
const HIDE = 0x7f5030; // an artificer's leather
const HIDE_DARK = 0x56351f;
const BRASS = 0xb8913c;
const PURPLE = 0x602e8e; // Influence's purple
const DUSK = 0x352c3c; // a dragic's dark cloth
const MOSS = 0x4a7a40; // Mindfulness's green
const MOSS_DARK = 0x35592f;
const BARK = 0x6a5238; // a meric's armor is bark, grown to him
const BARK_DARK = 0x4a3826;
const LEAF = 0x7aa648;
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
function standingCollar(g, color, { y0 = 0.45, y1 = 0.59, r0 = 0.15, r1 = 0.195 } = {}) {
  const pts = [];
  for (const [y, r] of [[y0, r0], [y1, r1]]) {
    for (let i = 0; i <= 6; i++) {
      const a = 1.3 + (i * (TAU - 2.6)) / 6; // from under one ear, round the back, to the other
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
// a ball at a joint: eight-sided like the limbs (kit's cyl), so the two meet in a clean ring
function ball(g, r, color, at) {
  return put(g, new THREE.SphereGeometry(r, 8, 4), color, at);
}
// a whole sleeve on the upper arm — shoulder, arm, elbow (the body's own is hidden under it)
function sleeve(g, color, { top = 0.089, bottom = 0.081, shoulder = top * 1.08 } = {}) {
  ball(g, shoulder, color);
  put(g, cyl(top, bottom, RIG.upperArm, 8), color, { y: -RIG.upperArm / 2 });
  ball(g, bottom, color, { y: -RIG.upperArm });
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
  g.add(mesh(box(0.036, 0.15, 0.02), nasal, { y: 0.186, z: 0.217, rx: 0.17 }));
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
      // a fleuron: a stem and a lozenge on it, a stone under it
      g.add(mesh(box(0.028, 0.052, 0.014), GOLD, at(0.146, 0.386)));
      g.add(mesh(box(0.044, 0.044, 0.014), GOLD, { ...at(0.145, 0.426), rz: Math.PI / 4 }));
      g.add(mesh(box(0.026, 0.028, 0.012), i % 4 ? SAPPHIRE : RUBY, at(0.153, 0.336)));
    } else {
      g.add(mesh(box(0.024, 0.036, 0.012), GOLD, at(0.147, 0.378))); // a low point between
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
        // two gold bars across his breast, and a short cloak down his back
        plate(g, 0.13, 0.03, GOLD, 0.245, { k: 1.02 });
        plate(g, 0.13, 0.03, GOLD, 0.195, { k: 1.02 });
        const dark = tone(MADDER, 0.66);
        cloakDown(g, [[0.47, 0.17, -0.08, -0.19], [0.32, 0.3, -0.1, -0.248], [-0.12, 0.275, -0.05, -0.25]], dark);
        g.add(mesh(cloak([-0.12, 0.278, -0.05, -0.253], [-0.15, 0.28, -0.05, -0.255]), GOLD));
        // its clasps on his breast, and the chain between them
        const z = front(0.37, 1.02) + 0.005;
        for (const s of SIDES) g.add(mesh(box(0.046, 0.046, 0.014), GOLD, { x: s * 0.085, y: 0.37, z, rx: TRUNK_LEAN, rz: Math.PI / 4 }));
        rod(g, [-0.085, 0.37, z + 0.002], [0.085, 0.37, z + 0.002], 0.012, GOLD);
      }
    }, { hides: true });
    wear('sword', [t], hips, (g) => {
      waist(g, MADDER);
      belt(g, LEATHER, lord ? GOLD : STEEL);
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('sword', [t], arm.upper, (g) => {
        ball(g, 0.096, MAIL);
        bands(g, 0.089, 0.081, 0, -RIG.upperArm, 3, [MAIL, MAIL_DARK]);
        ball(g, lord ? 0.093 : 0.081, lord ? STEEL : MAIL_DARK, { y: -RIG.upperArm }); // the elbow (a Lord's has its cop)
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
          ball(g, 0.106, STEEL, { y: -RIG.thigh - 0.012, z: 0.024 }); // a knee cop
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
        cloakDown(g, [[0.47, 0.18, -0.09, -0.2], [0.3, 0.33, -0.1, -0.248], [-0.07, 0.285, -0.05, -0.25], [-0.46, 0.36, -0.08, -0.35]], dark);
        g.add(mesh(cloak([-0.43, 0.362, -0.08, -0.351], [-0.468, 0.368, -0.08, -0.357]), trim));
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
      wear('wizard', [t], arm.upper, (g) => sleeve(g, robe, { top: 0.09, bottom: 0.095 }), { hides: true });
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
    for (const [u, lift] of [[-0.016, 0.05], [0.018, 0.066]]) {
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
        studs(g, [1, 7], [0.06, 0.18], BRASS, 1.03);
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
          g.add(mesh(box(0.149, 0.059, 0.089), tone(BRASS, 0.9), { y: 0.02, z: 0.15, rx: 0.3 })); // a brass toe cap, over the boot's own
        });
      }
    });
  }
  wear('artificer', [1, 2], head, (g) => {
    hood(g, HIDE);
    put(g, cyl(0.208, 0.204, 0.04, 8), tone(BRASS, 0.8), { y: 0.272, z: 0.012 });
  }, { headgear: true });
}

// ---------- the dragic (the dark magic user; v5's sorcerer wore this): light, bare-armed, in dusk, purple and gold ----------
function dressDragic(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  const mantle = tone(PURPLE, 0.8);

  for (const t of [0, 1, 2]) {
    wear('dragic', [t], chest, (g) => {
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
          ? [[0.47, 0.18, -0.09, -0.2], [0.3, 0.33, -0.1, -0.248], [-0.07, 0.285, -0.05, -0.25], [-0.3, 0.31, -0.06, -0.3]]
          : [[0.47, 0.19, -0.08, -0.2], [0.3, 0.35, -0.08, -0.248], [-0.07, 0.3, -0.04, -0.25], [-0.5, 0.4, -0.07, -0.37]];
        cloakDown(g, rings, mantle);
        if (t === 2) g.add(mesh(cloak([-0.47, 0.402, -0.07, -0.371], [-0.508, 0.408, -0.07, -0.377]), GOLD));
        standingCollar(g, mantle);
        // it falls over the off shoulder...
        g.add(mesh(hull([
          [-0.09, 0.482, -0.09], [-0.09, 0.482, 0.07], [-0.35, 0.487, -0.1], [-0.35, 0.487, 0.09],
          [-0.44, 0.4, -0.1], [-0.44, 0.4, 0.1], [-0.44, 0.24, -0.1], [-0.44, 0.24, 0.1],
          [-0.16, 0.25, 0.176], [-0.16, 0.25, -0.1],
        ]), mantle));
        // ...and is clasped in gold at the weapon shoulder
        rod(g, [0.17, 0.425, 0.132], [0.25, 0.478, -0.06], 0.07, mantle, 0.022);
        put(g, cyl(0.04, 0.04, 0.016, 6), GOLD, { x: 0.165, y: 0.42, z: 0.142, rx: Math.PI / 2 - 0.42 });
      }
    }, { hides: true });
    wear('dragic', [t], hips, (g) => {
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
      wear('dragic', [t], arm.upper, (g) => {
        // the arm bare from the shoulder
        ball(g, 0.084, SKIN);
        put(g, cyl(0.076, 0.068, RIG.upperArm, 8), SKIN, { y: -RIG.upperArm / 2 });
        ball(g, 0.068, SKIN, { y: -RIG.upperArm });
        if (t >= 1) put(g, cyl(0.079, 0.077, 0.036, 8), GOLD, { y: -0.09 });
      }, { hides: true });
      wear('dragic', [t], arm.fore, (g) => {
        bands(g, 0.078, 0.0745, -0.02, -0.212, 4, [WRAP, tone(WRAP, 0.84)]); // cloth wraps; the hand left bare
        if (t === 2) put(g, cyl(0.081, 0.08, 0.022, 8), GOLD, { y: -0.2 });
      });
      wear('dragic', [t], legs[i].thigh, (g) => {
        if (t === 2) {
          g.add(mesh(halfSkirt(s, [-0.01, 0.262, 0.172], [-0.3, 0.3, 0.2], { front: 0.03 }), PURPLE)); // the coat's tails
          g.add(mesh(halfSkirt(s, [-0.01, 0.25, 0.166], [-0.16, 0.264, 0.18]), DUSK));
        } else {
          g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [-0.16, 0.288, 0.195]), DUSK));
          g.add(mesh(halfSkirt(s, [-0.14, 0.2865, 0.1935], [-0.166, 0.2925, 0.199]), PURPLE));
        }
      });
      if (t === 2) {
        wear('dragic', [2], legs[i].shin, (g) => {
          g.add(mesh(halfSkirt(s, [0.03, 0.306, 0.206], [-0.11, 0.32, 0.216], { front: 0.03 }), PURPLE));
          g.add(mesh(halfSkirt(s, [-0.08, 0.3195, 0.2155], [-0.114, 0.324, 0.22], { front: 0.034 }), GOLD));
        });
      }
    });
  }
  // a Lord's gold circlet on his brow
  wear('dragic', [2], head, (g) => {
    put(g, cyl(0.188, 0.186, 0.028, 10), GOLD, { y: 0.262, sx: 0.96, sz: 1.01 });
    g.add(mesh(box(0.034, 0.04, 0.02), PURPLE, { y: 0.266, z: 0.19, rz: Math.PI / 4 }));
  }, { headgear: true });
}

// ---------- the meric: green wool under bark grown to him — the best armor of all ----------
// (The Five Virtues: "the highest defence and health out of any fighting style." A Squire's is a green tunic
// with bark at the wrists; a Knight's a cuirass and greaves of bark; a Lord's the heavier, under a mantle of
// leaves and a wreath.)
function dressMeric(wear, rig) {
  const { chest, hips, head, arms, legs } = rig;
  for (const t of [0, 1, 2]) {
    const plate = t === 2 ? BARK_DARK : BARK;
    wear('meric', [t], chest, (g) => {
      trunk(g, MOSS);
      yoke(g, MOSS);
      collar(g, MOSS_DARK, { rt: 0.12, rb: 0.16, y: 0.49, h: 0.07 });
      if (t === 0) {
        rod(g, [-0.19, 0.43, 0.125], [0.2, 0.05, 0.2], 0.03, BARK, 0.018); // a vine for a baldric
      } else {
        // a cuirass of bark, grown in plates, and bark over the shoulders
        put(g, tube(0.25, 0.268, 0.38), plate, { y: 0.16, sz: 0.78 });
        for (const y of [0.05, 0.17, 0.29]) put(g, tube(0.2545, 0.2625, 0.018), tone(plate, 0.72), { y, sz: 0.78 });
        for (const s of SIDES) {
          g.add(mesh(hull([
            [s * 0.15, 0.475, -0.1], [s * 0.15, 0.475, 0.1], [s * 0.37, 0.465, -0.115], [s * 0.37, 0.465, 0.115],
            [s * 0.41, 0.36, -0.1], [s * 0.41, 0.36, 0.1], [s * 0.2, 0.385, 0.125], [s * 0.2, 0.385, -0.125],
          ]), plate));
        }
      }
      if (t === 2) {
        // a Lord's: a mantle of leaves down his back, and a flowering vine across the bark
        cloakDown(g, [[0.47, 0.2, -0.08, -0.2], [0.3, 0.34, -0.09, -0.25], [-0.1, 0.3, -0.05, -0.26], [-0.42, 0.37, -0.07, -0.34]], LEAF);
        g.add(mesh(cloak([-0.4, 0.372, -0.07, -0.341], [-0.44, 0.378, -0.07, -0.347]), MOSS_DARK));
        rod(g, [-0.2, 0.43, 0.15], [0.2, 0.05, 0.215], 0.028, MOSS_DARK, 0.018);
        for (const [x, y] of [[-0.12, 0.355], [0.0, 0.24], [0.12, 0.125]]) g.add(mesh(box(0.05, 0.03, 0.018), LEAF, { x, y, z: front(y, 1.06) + 0.034, rz: 0.6 }));
      }
    }, { hides: true });
    wear('meric', [t], hips, (g) => {
      waist(g, MOSS);
      belt(g, t === 0 ? ROPE : BARK_DARK);
      pouch(g, 2, MOSS_DARK); // his seeds
      if (t >= 1) put(g, tube(0.286, 0.3, 0.085), plate, { y: 0.03, sz: 0.78 });
    }, { hides: true });
    arms.forEach((arm, i) => {
      const s = SIDES[i];
      wear('meric', [t], arm.upper, (g) => {
        sleeve(g, MOSS);
        if (t >= 1) put(g, cyl(0.094, 0.091, 0.07, 8), plate, { y: -0.1 });
      }, { hides: true });
      wear('meric', [t], arm.fore, (g) => {
        cuff(g, MOSS, { y1: -0.08 });
        cuff(g, plate, { top: 0.085, bottom: 0.08, y0: -0.06, y1: -0.215 }); // bark at the wrists
        for (const y of [-0.1, -0.19]) put(g, cyl(0.088, 0.087, 0.014, 8), tone(plate, 0.7), { y });
      });
      wear('meric', [t], legs[i].thigh, (g) => {
        const hem = t === 2 ? -0.24 : -0.165;
        g.add(mesh(halfSkirt(s, [-0.01, 0.258, 0.168], [hem, 0.29, 0.196]), MOSS));
        g.add(mesh(halfSkirt(s, [hem + 0.016, 0.2905, 0.1965], [hem - 0.006, 0.294, 0.2]), t === 2 ? LEAF : MOSS_DARK));
        if (t >= 1) g.add(mesh(halfSkirt(s, [-0.005, 0.27, 0.178], [-0.11, 0.282, 0.19], { back: -0.02 }), plate)); // a tasset of bark before each thigh
      });
      if (t >= 1) {
        wear('meric', [t], legs[i].shin, (g) => {
          bands(g, 0.099, 0.094, 0.012, -0.125, 2, [plate, tone(plate, 0.76)]); // greaves
        });
      }
    });
  }
  wear('meric', [1], head, (g) => hood(g, MOSS_DARK), { headgear: true });
  // a Lord's wreath of leaves on his brow
  wear('meric', [2], head, (g) => {
    put(g, cyl(0.19, 0.188, 0.026, 10), MOSS_DARK, { y: 0.262, sx: 0.96, sz: 1.01 });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU;
      g.add(mesh(box(0.05, 0.05, 0.014), i % 2 ? LEAF : tone(LEAF, 0.8), { x: Math.sin(a) * 0.185, y: 0.278, z: Math.cos(a) * 0.195, ry: a, rz: Math.PI / 4 }));
    }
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

// a staff: tall and gnarled, gripped below its middle, a knot of roots at its
// head holding a pale stone. +y is up the shaft; the fist is at its origin.
// It is NOT carried rigid in the fist as the stick is — see staffLine().
const STAFF = {
  foot: 0.56, // the shaft below the fist: its foot swings a hand's breadth clear of the ground as he stands
  head: 1.04, // the stone above the fist: a little over his own head
  fwd: 0.08, // at his side it leans this far forward (rad)...
  out: 0.05, // ...and this far out, clear of a hat's brim
  lead: 1.0, // with the arm stretched right out, its head leads by this much more (rad)
  slide: 0.5, // the most the fist will slide down the shaft to keep its foot out of the ground
};
function buildStaff() {
  const g = new THREE.Group();
  // the shaft, in crooked lengths from the foot to the head
  const bends = [[0, -STAFF.foot, 0], [0.006, -0.14, -0.004], [-0.008, 0.3, 0.008], [0.012, 0.66, -0.006], [0, 0.96, 0.004]];
  for (let i = 0; i + 1 < bends.length; i++) rod(g, bends[i], bends[i + 1], 0.044 - i * 0.003, i % 2 ? WOOD_DARK : tone(WOOD_DARK, 1.12));
  put(g, cyl(0.028, 0.028, 0.11, 6), LEATHER, { y: 0 });
  put(g, cyl(0.025, 0.021, 0.04, 6), BRASS, { y: -STAFF.foot + 0.012 });
  // the head: roots curled up about the stone
  const top = STAFF.head;
  put(g, new THREE.IcosahedronGeometry(0.06, 0), STONE_PALE, { y: top });
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4 + 0.4;
    const out = [Math.sin(a), Math.cos(a)];
    rod(g, [out[0] * 0.012, 0.93, out[1] * 0.012], [out[0] * 0.078, top - 0.03, out[1] * 0.078], 0.027, WOOD_DARK);
    rod(g, [out[0] * 0.078, top - 0.04, out[1] * 0.078], [out[0] * 0.052, top + 0.075, out[1] * 0.052], 0.021, tone(WOOD_DARK, 1.15));
  }
  return { group: bake(g), tip: new THREE.Vector3(0, top, 0) };
}

// a crossbow: in its frame −y is forward (down the bolt), +z is up, x is
// across (the bow's span); the fist is at its origin, at the tiller's butt.
// How it lies in the fist is crossbowLine()'s.
function buildCrossbow() {
  const g = new THREE.Group();
  const dark = tone(WOOD, 0.8);
  g.add(mesh(box(0.046, 0.62, 0.05), WOOD, { y: -0.25, z: 0.03 })); // the tiller, from behind the fist to the nose
  g.add(mesh(box(0.052, 0.1, 0.058), dark, { y: 0.025, z: 0.03 })); // its butt
  // the bow across the nose, its limbs swept back, and the string drawn to the nut
  g.add(mesh(box(0.2, 0.038, 0.03), WOOD_DARK, { y: -0.5, z: 0.036 }));
  for (const s of SIDES) {
    rod(g, [s * 0.09, -0.5, 0.036], [s * 0.3, -0.425, 0.036], 0.03, WOOD_DARK, 0.024);
    rod(g, [s * 0.3, -0.425, 0.04], [0, -0.16, 0.064], 0.008, BONE);
  }
  g.add(mesh(box(0.058, 0.046, 0.06), tone(WOOD_DARK, 0.8), { y: -0.5, z: 0.034 })); // the binding at the nose
  // the stirrup under the nose, for the foot that spans it
  for (const s of SIDES) rod(g, [s * 0.032, -0.55, 0.03], [s * 0.032, -0.625, 0.03], 0.012, STEEL);
  rod(g, [-0.038, -0.625, 0.03], [0.038, -0.625, 0.03], 0.012, STEEL);
  g.add(mesh(box(0.03, 0.036, 0.03), BRASS, { y: -0.16, z: 0.066 })); // the nut
  rod(g, [0, -0.13, 0.004], [0, 0.03, -0.036], 0.013, STEEL); // the long trigger under it
  rod(g, [0, -0.18, 0.064], [0, -0.53, 0.064], 0.013, WOOD_PALE); // a bolt in the groove
  g.add(mesh(box(0.02, 0.05, 0.02), STEEL, { y: -0.552, z: 0.064 }));
  g.add(mesh(box(0.005, 0.06, 0.036), WOAD, { y: -0.215, z: 0.074 })); // its fletching
  return { group: bake(g), tip: new THREE.Vector3(0, -0.58, 0.064) };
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

// ---------- things that keep a line of their own ----------
// The stick is carried rigid in the fist: where the wrist turns, it points. A
// staff taller than its bearer and a crossbow cannot be: the animator's wrist
// knows nothing of them (it keeps a STICK's line), so a staff fixed in the fist
// would swing through forty degrees with every stride and point its head at
// his own face when the arm is thrust out to cast. So each is given its line
// in the CHEST's frame from how the weapon arm stands — read off the joints'
// own turns, no world matrices, so it is right the moment the animator has
// posed him — and then turned back into the fist's frame, where it hangs.
const ARM = RIG.upperArm + RIG.forearm;
const smooth = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
const _q = new THREE.Quaternion();
const _line = new THREE.Quaternion();
const _v = new THREE.Vector3();

// The weapon arm in the chest's frame. chain: the joints from the chest's own
// child down to the fist (rig.hold). Fills
//   reach  shoulder to wrist
//   fore   the forearm's line, elbow to wrist (a unit)
//   hold   the fist's frame
function readArm(chain, upper, fore, arm) {
  _q.identity();
  for (const joint of chain) {
    _q.multiply(joint.quaternion);
    if (joint === upper) arm.reach.set(0, -RIG.upperArm, 0).applyQuaternion(_q);
    if (joint === fore) {
      arm.fore.set(0, -1, 0).applyQuaternion(_q);
      arm.reach.addScaledVector(arm.fore, RIG.forearm);
    }
  }
  arm.hold.copy(_q);
}

// The staff's line (its +y) in the chest's frame: upright at his side, a
// little forward and out; the further the fist is reached out from the
// shoulder, the further its head leads that way — so a hanging arm that only
// swings barely rocks it, and an arm thrust out to cast levels it at the foe.
// Straight up overhead it stands upright again.
function staffLine(arm, out) {
  const far = Math.hypot(arm.reach.x, arm.reach.z);
  const lead = far > 1e-5 ? (STAFF.lead * Math.min(1, far / ARM) ** 3) / far : 0;
  const x = STAFF.out + arm.reach.x * lead;
  const z = STAFF.fwd + arm.reach.z * lead;
  const lean = Math.hypot(x, z);
  const k = lean > 1e-6 ? Math.sin(lean) / lean : 0;
  _v.set(x * k, Math.cos(lean), z * k);
  return out.setFromUnitVectors(UP, _v);
}

// The crossbow lies along the forearm (the hold's own turn undone) while that
// arm is raised: stretched out level before him it points ahead, its bow level,
// and the wrist still steers it. With the arm hanging it would point at the
// ground and put its bow through his shins: there it is carried low and ready
// instead — nose down ahead of him, the bow turned upright along his side.
const CROSSBOW_RAISED = new THREE.Quaternion().setFromEuler(new THREE.Euler(RIG.hold, 0, 0));
const CROSSBOW_LOW = (() => {
  const back = new THREE.Vector3(-0.1, 0.62, -0.78).normalize(); // its +y: from the nose back to the butt
  const top = new THREE.Vector3(1, 0.25, 0.15); // its +z, the bolt's side: outward
  top.addScaledVector(back, -top.dot(back)).normalize();
  const across = new THREE.Vector3().crossVectors(back, top);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(across, back, top));
})();
function crossbowLine(arm, out) {
  const hangs = smooth((-arm.fore.y - 0.25) / 0.6); // 1 with the forearm down at his side, 0 from a little under level
  out.copy(CROSSBOW_RAISED);
  if (hangs > 0) out.slerp(_line.copy(arm.hold).invert().multiply(CROSSBOW_LOW), hangs);
  return out;
}

// ---------- the smith's armor: a worn layer (GEAR · LOOKS) ----------
// Each fit is sized to clear what that path's outfits (every tier) wear on each joint, and no more: measured, not
// guessed. Rings are [y, half-width (x), half-depth (z)] in the joint's frame; a drum's eight points stand at
// 22.5° + k·45°, so its flats face front, back and sides. Plate: `cuirass` (chest), `pauldron` (each upper arm:
// a dome of radius r, its middle `out` toward his outside and `lift` up, tipped `tilt` out over the shoulder),
// `greave` (each shin: radius at the knee and at the ankle). Mail: `mantle` (chest), `sleeve` (each upper arm:
// radius at the shoulder and the elbow), `skirt` (the hauberk's: a half on each thigh, as the outfits' skirts
// are — or, over the plain tunic that hangs from the hips, one ring on the hips). Robes, and the dragic's light
// dress (v5's sorcerer's, which these bracers were measured on: the merge with main kept its every piece): `bracer`
// (each forearm, plate or mail alike), and nothing else. The meric's (the merge, 2026-12-16) clears his bark: the
// cuirass a little deeper than the sword's for the vine across his chest, and the pauldrons over the bark grown on
// his shoulders (measured with the merge's own probes: on the plate, nothing of his pokes through further than of
// the sword's or the artificer's own outfit — the yoke at the arm, a Lord's leaves down his back over it, as their
// cloaks; the vine's two ends show over the plate as a baldric would. Over the mail his bark shoulders stand out
// as spaulders: a mantle wide enough to hide them would be crossed by his arm whenever it is raised).
const LAYER_FITS = {
  plain: {
    cuirass: [[-0.02, 0.29, 0.222], [0.17, 0.284, 0.226], [0.3, 0.265, 0.21], [0.4, 0.2, 0.16]],
    pauldron: { r: 0.118, out: 0.012, lift: 0.01, tilt: 0.5 },
    greave: [0.11, 0.104],
    mantle: { y: [0.55, 0.465, 0.38], r: [0.172, 0.236, 0.296], sz: 0.92 },
    sleeve: [0.092, 0.084],
    skirt: { hips: true, y: [0.06, -0.04, -0.15], r: [0.292, 0.318, 0.33], sz: 0.8 },
  },
  sword: {
    cuirass: [[-0.02, 0.283, 0.236], [0.17, 0.28, 0.246], [0.33, 0.266, 0.236], [0.44, 0.205, 0.19]],
    pauldron: { r: 0.132, out: 0.014, lift: 0.012, tilt: 0.5 },
    greave: [0.112, 0.1],
    mantle: { y: [0.535, 0.465, 0.39], r: [0.146, 0.206, 0.266], sz: 0.92 },
    sleeve: [0.112, 0.1],
    skirt: { y: [-0.005, -0.08, -0.16, -0.235], top: [0.275, 0.222], bottom: [0.314, 0.228] },
  },
  artificer: {
    cuirass: [[-0.02, 0.283, 0.242], [0.17, 0.28, 0.25], [0.33, 0.266, 0.24], [0.44, 0.205, 0.2]],
    pauldron: { r: 0.136, out: 0.014, lift: 0.012, tilt: 0.5 },
    greave: [0.106, 0.098],
    mantle: { y: [0.54, 0.465, 0.39], r: [0.148, 0.208, 0.266], sz: 0.95 },
    sleeve: [0.112, 0.1],
    skirt: { y: [-0.005, -0.08, -0.16, -0.235], top: [0.277, 0.226], bottom: [0.314, 0.23] },
  },
  wizard: { bracer: [[-0.05, 0.107], [-0.11, 0.116], [-0.17, 0.124]] },
  dragic: { bracer: [[-0.055, 0.088], [-0.12, 0.09], [-0.185, 0.091]] },
  meric: {
    cuirass: [[-0.02, 0.29, 0.265], [0.17, 0.286, 0.262], [0.33, 0.272, 0.25], [0.46, 0.21, 0.2]],
    pauldron: { r: 0.14, out: 0.014, lift: 0.016, tilt: 0.5 },
    greave: [0.112, 0.1],
    mantle: { y: [0.55, 0.47, 0.39], r: [0.16, 0.222, 0.28], sz: 0.95 },
    sleeve: [0.112, 0.1],
    skirt: { y: [-0.005, -0.08, -0.16, -0.235], top: [0.275, 0.222], bottom: [0.314, 0.228] },
  },
};
const fitOf = (path) => (LAYER_FITS[path] ? path : 'plain');
const PLATE_RIM = 0.78; // the shade of a plate's rolled rim and its lames
const LINKS = [1, 0.78]; // mail: a row of links, the next a shade darker…
const LINK_TWIST = 0.9; // …and each link's two halves catch the light a little apart

// a solid round some points, one shade, glinting by the light it faces (plate)
function plateGeo(pts, k = 1, g = 1) {
  const geo = hull(pts);
  const n = geo.attributes.position.count;
  return { geo, k: new Float32Array(n).fill(k), g: new Float32Array(n).fill(g) };
}

// eight points of a ring about the y axis (a drum's), its flats front, back and sides
function ring8(y, rx, rz, cx = 0, cz = 0) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * TAU) / 8;
    pts.push([cx + Math.sin(a) * rx, y, cz + Math.cos(a) * rz]);
  }
  return pts;
}

// A sheet lofted through rings of points (each ring the same count, `closed` round or an open arc), every face
// turned away from the axis at (ax, az) — mail, made of rows: row r of the sheet shaded LINKS[r % 2], each
// quad's two halves LINK_TWIST apart. One-sided: what it hangs over fills it.
function mailGeo(rings, { closed = true, ax = 0, az = 0, g = 0.4 } = {}) {
  const pos = [];
  const ks = [];
  const A = new THREE.Vector3();
  const B = new THREE.Vector3();
  const C = new THREE.Vector3();
  const N = new THREE.Vector3();
  const tri = (a, b, c, k) => {
    A.set(...a);
    B.set(...b);
    C.set(...c);
    N.subVectors(B, A).cross(C.clone().sub(A));
    const mx = (a[0] + b[0] + c[0]) / 3 - ax;
    const mz = (a[2] + b[2] + c[2]) / 3 - az;
    if (N.x * mx + N.z * mz < 0) [b, c] = [c, b]; // wound to face out
    pos.push(...a, ...b, ...c);
    ks.push(k, k, k);
  };
  for (let r = 0; r + 1 < rings.length; r++) {
    const P = rings[r];
    const Q = rings[r + 1];
    const n = closed ? Q.length : Q.length - 1;
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % Q.length;
      const k = LINKS[r % 2];
      if (P.length === 1) {
        tri(P[0], Q[j], Q[j1], k * (j % 2 ? LINK_TWIST : 1)); // a cap: a fan from one point
        continue;
      }
      tri(P[j], P[j1], Q[j1], k);
      tri(P[j], Q[j1], Q[j], k * LINK_TWIST);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals(); // (unshared corners: each face's own)
  return { geo, k: Float32Array.from(ks), g: new Float32Array(ks.length).fill(g) };
}

// a ring of n points, radius rx × rz about (0, y, 0), the first at angle a0 round from the front
function ringN(y, rx, rz, n, a0 = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + (i * TAU) / n;
    pts.push([Math.sin(a) * rx, y, Math.cos(a) * rz]);
  }
  return pts;
}

// A pauldron's dome over side s's shoulder (the upper arm's frame): points of a sphere of radius r at three
// polar angles, tipped out over the shoulder; `polars` past the dome's edge make the lame hung below it.
function domePts(s, { r, out, lift, tilt }, polars, n = 6, grow = 1) {
  const pts = [];
  const c = Math.cos(-s * tilt);
  const sn = Math.sin(-s * tilt);
  for (const p of polars) {
    const count = p === 0 ? 1 : n;
    for (let i = 0; i < count; i++) {
      const a = (i * TAU) / n + Math.PI / n;
      const x = Math.sin(p) * Math.sin(a) * r * grow;
      const y = Math.cos(p) * r * grow;
      const z = Math.sin(p) * Math.cos(a) * r * grow;
      pts.push([s * out + x * c - y * sn, lift + x * sn + y * c, z]); // turned about z: tipped out toward his outside
    }
  }
  return pts;
}

// What a fit and a form ('plate' | 'mail') hang on the rig: [{ joint, geo, k, g }], each in its joint's frame.
function layerPieces(rig, fitName, form) {
  const F = LAYER_FITS[fitName];
  const out = [];
  const add = (joint, piece) => out.push({ joint, ...piece });
  if (F.bracer) {
    // over a robe's sleeve: a bracer on each forearm, plate or mail
    rig.arms.forEach((arm) => {
      const rings = F.bracer.map(([y, r]) => ring8(y, r, r));
      if (form === 'mail') add(arm.fore, mailGeo(rings));
      else {
        add(arm.fore, plateGeo([...rings[0], ...rings[1], ...rings[2]]));
      }
    });
    return out;
  }
  if (form === 'mail') {
    // the mantle over his shoulders
    const M = F.mantle;
    add(rig.chest, mailGeo(M.y.map((y, i) => ringN(y, M.r[i], M.r[i] * M.sz, 8, Math.PI / 8))));
    // the sleeves, from a cap over the shoulder to the elbow
    rig.arms.forEach((arm) => {
      const [r0, r1] = F.sleeve;
      const ys = [0.035, -0.045, -0.125, -0.205];
      const rings = ys.map((y, i) => ringN(y, r0 + ((r1 - r0) * i) / 3, r0 + ((r1 - r0) * i) / 3, 6));
      add(arm.upper, mailGeo([[[0, r0 + 0.006, 0]], ...rings]));
    });
    // the hauberk's skirt
    const K = F.skirt;
    if (K.hips) {
      add(rig.hips, mailGeo(K.y.map((y, i) => ringN(y, K.r[i], K.r[i] * K.sz, 8, Math.PI / 8))));
    } else {
      rig.legs.forEach((leg, i) => {
        const s = SIDES[i];
        const MIDX = RIG.hipX + 0.004;
        // an arc round the thigh's outside, from behind to before him, its ends on his midline
        const rings = K.y.map((y, r) => {
          const t = r / (K.y.length - 1);
          const w = K.top[0] + (K.bottom[0] - K.top[0]) * t;
          const d = K.top[1] + (K.bottom[1] - K.top[1]) * t;
          const pts = [];
          for (let q = 0; q <= 4; q++) {
            const a = -Math.PI / 2 + (q * Math.PI) / 4;
            pts.push([s * (w * Math.cos(a) - MIDX), y, d * Math.sin(a)]);
          }
          return pts;
        });
        add(leg.thigh, mailGeo(rings, { closed: false, ax: -s * MIDX }));
      });
    }
    return out;
  }
  // plate: the breastplate, a ridge down its front, closed at the back; a rim at its foot
  const C = F.cuirass;
  const pts = C.flatMap(([y, rx, rz]) => [...ring8(y, rx, rz), [0, y, rz * 0.985]]);
  add(rig.chest, plateGeo(pts));
  // the pauldrons, each a dome and a lame under it
  rig.arms.forEach((arm, i) => {
    const s = SIDES[i];
    const P = F.pauldron;
    const dome = plateGeo(domePts(s, P, [0, 0.8, 1.42]));
    const lame = plateGeo(domePts(s, P, [1.38, 1.78], 6, 1.04), PLATE_RIM);
    add(arm.upper, dome);
    add(arm.upper, lame);
  });
  // the greaves, shin and calf, a knee plate standing up before the knee
  rig.legs.forEach((leg) => {
    const [r0, r1] = F.greave;
    add(leg.shin, plateGeo([...ring8(0.02, r0, r0), ...ring8(-0.215, r1, r1), [0, 0.075, r0 * 0.78], [r0 * 0.5, 0.055, r0 * 0.82], [-r0 * 0.5, 0.055, r0 * 0.82]]));
  });
  return out;
}

// the pieces gathered into ONE mesh a joint, each carrying how its vertices are shaded (geometry.userData.layer)
function layerMeshes(pieces, materialOf) {
  const byJoint = new Map();
  for (const p of pieces) {
    if (!byJoint.has(p.joint)) byJoint.set(p.joint, []);
    byJoint.get(p.joint).push(p);
  }
  const meshes = [];
  for (const [joint, list] of byJoint) {
    const geos = list.map((p) => {
      const geo = p.geo.index ? p.geo.toNonIndexed() : p.geo;
      for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'normal') geo.deleteAttribute(name);
      return geo;
    });
    const geo = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3));
    const k = new Float32Array(list.reduce((n, p) => n + p.k.length, 0));
    const g = new Float32Array(k.length);
    let at = 0;
    for (const p of list) {
      k.set(p.k, at);
      g.set(p.g, at);
      at += p.k.length;
    }
    geo.userData.layer = { k, g };
    const m = new THREE.Mesh(geo, materialOf(joint));
    m.name = 'armor-layer';
    m.castShadow = true;
    m.receiveShadow = true;
    m.visible = false;
    joint.add(m);
    meshes.push(m);
  }
  return meshes;
}

// a layer's vertices painted in a metal's look (in place: no geometry, no material made)
const _lc = new THREE.Color();
function paintLayer(meshes, look) {
  for (const m of meshes) {
    const { k, g } = m.geometry.userData.layer;
    const col = m.geometry.attributes.color;
    const nrm = m.geometry.attributes.normal;
    for (let i = 0; i < k.length; i++) {
      metalColor(look, k[i], g[i] * Math.max(0, nrm.getY(i) * 0.6 + 0.4 * Math.abs(nrm.getZ(i))), _lc);
      col.setXYZ(i, _lc.r, _lc.g, _lc.b);
    }
    col.needsUpdate = true;
  }
}

// ---------- dressing a rig ----------
// rig: what buildPlayerMesh() returns.
export function buildArmor(rig) {
  const pieces = []; // { g, path, tiers, joint, hides, headgear }
  const bodies = new Map(); // joint → the body's own meshes on it (those that were showing when it was dressed)

  // one piece of an outfit, on the joint it covers. hides: it stands in for the
  // body's own mesh there. headgear: put off while he is crowned.
  function wear(path, tiers, joint, build, { hides = false, headgear = false } = {}) {
    if (!bodies.has(joint)) bodies.set(joint, joint.children.filter((c) => c.isMesh && c.visible));
    const g = new THREE.Group();
    build(g);
    bake(g);
    g.visible = false;
    joint.add(g);
    // a hat's or a helm's top over the head's pivot, in the head's own frame (how much taller it makes him:
    // headExtra — a man stoops under a low door to it, or takes it off)
    let top = -Infinity;
    if (headgear) {
      g.updateMatrix();
      g.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.computeBoundingBox();
        o.updateMatrix();
        const box = o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(g.matrix, o.matrix));
        top = Math.max(top, box.max.y);
      });
    }
    pieces.push({ g, path, tiers, joint, hides, headgear, top });
  }
  dressSword(wear, rig);
  dressWizard(wear, rig);
  dressArtificer(wear, rig);
  dressDragic(wear, rig);
  dressMeric(wear, rig);

  const crownOn = new THREE.Group();
  crown(crownOn);
  bake(crownOn);
  crownOn.visible = false;
  // on the realistic hero's real-sized head (a test): smaller, and lower on the head's pivot
  if (REAL_HERO) { crownOn.scale.setScalar(0.52); crownOn.position.set(0, 0.035, 0.012); }
  rig.head.add(crownOn);

  // path: one of OUTFITS, or null — nothing worn, the plain peasant as he was built.
  // tier: 0 Squire, 1 Knight, 2 Lord. crowned: the crown on his bare head.
  let worn = { path: null, tier: 0, crowned: false, pieces: 0, metal: null };
  let doffed = false; // his headgear taken off for a moment (under a low door: doff)
  function set({ path = null, tier = 0, crowned = false } = {}) {
    const rank = Math.max(0, Math.min(2, Math.round(tier) || 0));
    const covered = new Set();
    for (const p of pieces) {
      // (the realistic hero — a test — wears no outfit yet: these are cut for the figure built in code)
      p.on = !REAL_HERO && p.path === path && p.tiers.includes(rank) && !(p.headgear && crowned);
      p.g.visible = p.on && !(p.headgear && doffed);
      if (p.g.visible && p.hides) covered.add(p.joint);
    }
    for (const [joint, meshes] of bodies) {
      for (const m of meshes) m.visible = !rig.real && !covered.has(joint);
    }
    crownOn.visible = !!crowned;
    worn = { path, tier: rank, crowned: !!crowned, pieces: pieces.filter((p) => p.g.visible).length, metal: worn.metal };
    fit = fitOf(path);
    showLayer();
  }

  // ----- the smith's armor, worn over it (GEAR · LOOKS) -----
  // The material the body's own pieces on a joint wear (the game's shared baked one, or a preview's copy of it);
  // the chest's, as it was when he was dressed, for a joint whose own is not to be had (mid hit-flash).
  const ownMaterial = (joint) => joint.children.find((c) => c.isMesh && c.material?.vertexColors)?.material;
  const rigMaterial = ownMaterial(rig.chest);
  const materialOf = (joint) => ownMaterial(joint) ?? rigMaterial;
  let fit = 'plain'; // the fit of the outfit he has on (set())
  let metal = null; // the look of the armor he wears (setMetal()), or null
  const layers = new Map(); // `${fit}:${form}` → { meshes, drawn: the material id last painted on them }
  let shownLayer = null;
  function showLayer() {
    const key = metal ? `${fit}:${metal.mail ? 'mail' : 'plate'}` : null;
    let layer = key && layers.get(key);
    if (key && !layer) {
      layer = { meshes: layerMeshes(layerPieces(rig, fit, metal.mail ? 'mail' : 'plate'), materialOf), drawn: null };
      layers.set(key, layer);
    }
    if (layer !== shownLayer) {
      if (shownLayer) for (const m of shownLayer.meshes) m.visible = false;
      if (layer) for (const m of layer.meshes) m.visible = true;
      shownLayer = layer || null;
    }
    if (layer && layer.drawn !== metal.id) {
      paintLayer(layer.meshes, metal);
      layer.drawn = metal.id;
    }
  }
  // mat: a material id (src/state/gear.js), or null / absent — no armor. Returns whether anything changed:
  // false at once for the material it was handed last.
  function setMetal(mat = null) {
    const look = metalLook(mat);
    if ((look?.id ?? null) === (metal?.id ?? null)) return false;
    metal = look;
    worn = { ...worn, metal: look ? look.id : null };
    showLayer();
    return true;
  }
  // what of the layer is shown: { fit, form, metal, meshes, triangles } (a bench's question)
  function layer() {
    const meshes = shownLayer ? shownLayer.meshes : [];
    return {
      fit,
      form: metal ? (metal.mail ? 'mail' : 'plate') : null,
      metal: metal ? metal.id : null,
      meshes: meshes.length,
      joints: new Set(meshes.map((m) => m.parent)).size,
      triangles: meshes.reduce((n, m) => n + m.geometry.attributes.position.count / 3, 0),
    };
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
    shown = Object.hasOwn(made, item) ? item : null;
    for (const name in items) items[name].visible = name === shown;
  }

  // ----- the staff and the crossbow keep their own line (staffLine, crossbowLine) -----
  const chain = []; // the joints from the chest's child down to the fist
  for (let joint = rig.hold; joint && joint !== rig.chest; joint = joint.parent) chain.unshift(joint);
  const arm = { reach: new THREE.Vector3(), fore: new THREE.Vector3(), hold: new THREE.Quaternion() };
  const settle = {
    // (the world matrices above it must be fresh: they are inside a render, and tip() sees to it)
    staff() {
      const staff = items.staff;
      readArm(chain, rig.arms[1].upper, rig.arms[1].fore, arm);
      staffLine(arm, _line);
      staff.quaternion.copy(arm.hold).invert().multiply(_line);
      // where its foot would go into the ground under him, the fist slides down the shaft instead
      const chest = rig.chest.matrixWorld;
      const scale = _v.setFromMatrixColumn(chest, 0).length() || 1;
      const up = _v.set(0, 1, 0).applyQuaternion(_line).transformDirection(chest).y; // how upright it stands, in the world
      const foot = rig.hold.matrixWorld.elements[13] - STAFF.foot * scale * up;
      const ground = rig.group.matrixWorld.elements[13] + 0.012 * scale;
      const slide = up > 0.35 ? Math.min(STAFF.slide, Math.max(0, (ground - foot) / (up * scale))) : 0;
      staff.position.set(0, slide, 0).applyQuaternion(staff.quaternion);
      staff.updateMatrixWorld(true);
    },
    crossbow() {
      readArm(chain, rig.arms[1].upper, rig.arms[1].fore, arm);
      crossbowLine(arm, items.crossbow.quaternion);
      items.crossbow.updateMatrixWorld(true);
    },
  };
  // Settled as each is drawn, so nothing has to be called every frame: a mesh's
  // onBeforeRender / onBeforeShadow run before its matrices are read. (Culling
  // has already been done by then, on last frame's place: it is switched off.)
  for (const name in settle) {
    items[name].traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      o.onBeforeRender = settle[name];
      o.onBeforeShadow = (renderer, object, camera, shadowCamera) => {
        settle[name]();
        object.modelViewMatrix.multiplyMatrices(shadowCamera.matrixWorldInverse, object.matrixWorld); // worked out before the call: again
      };
    });
  }

  // the world position of the shown thing's business end, into `out`; null with empty hands
  function tip(out) {
    if (!shown) return null;
    const item = items[shown];
    item.parent.updateWorldMatrix(true, false);
    if (settle[shown]) settle[shown]();
    item.updateWorldMatrix(false, false);
    return out.copy(made[shown].tip).applyMatrix4(item.matrixWorld);
  }

  // worn(): what he has on now — { path, tier, crowned, pieces: how many pieces of the outfit are shown, metal:
  // the smith's armor's material id or null }
  // how much taller his headgear makes him than his bare hair (0.36 over the head's pivot), in the head's own frame:
  // hat (the outfit's, while it is on), crown (once he is crowned: it is never taken off)
  const HAIR_TOP = 0.36;
  crownOn.updateMatrix();
  let crownTop = -Infinity;
  crownOn.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry.computeBoundingBox();
    o.updateMatrix();
    crownTop = Math.max(crownTop, o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(crownOn.matrix, o.matrix)).max.y);
  });
  function headExtra() {
    let hat = 0;
    for (const p of pieces) if (p.on && p.headgear) hat = Math.max(hat, p.top - HAIR_TOP);
    return { hat, crown: worn.crowned ? Math.max(0, crownTop - HAIR_TOP) : 0 };
  }
  // his headgear off (under a low door) or back on
  function doff(off) {
    if (doffed === !!off) return;
    doffed = !!off;
    for (const p of pieces) if (p.headgear) p.g.visible = !!p.on && !doffed;
  }

  return { set, setMetal, layer, setHand, hand: () => shown, tip, items, worn: () => worn, headExtra, doff, doffed: () => doffed };
}
