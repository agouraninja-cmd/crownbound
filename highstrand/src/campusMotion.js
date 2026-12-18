import {
  G as Group,
  d as Mesh,
  s as Box,
  o as Cylinder,
  Y as Torus,
  a4 as Surface,
  V as Vec3,
} from "./three-CJIW60EQ.js";
import { getCampusDrink, getLibraryBook } from "./libraryItems.js";

const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const blend = (x, y, t) => x + (y - x) * t;
const painted = (color, gloss = 0.45) => new Surface({ color, roughness: gloss });
function piece(parent, geometry, material, x = 0, y = 0, z = 0) {
  const part = new Mesh(geometry, material);
  part.position.set(x, y, z);
  part.castShadow = part.receiveShadow = true;
  parent.add(part);
  return part;
}
function makeCup() {
  const root = new Group(),
    glaze = painted(0x234844, 0.25),
    gold = painted(0xe1ae5d, 0.32);
  root.name = "Library café • stoneware cup";
  gold.metalness = 0.62;
  const cup = new Group();
  root.add(cup);
  cup.position.x = -0.078;
  // Tapered stoneware, rolled lip, interior glaze and a separate coffee surface.
  piece(cup, new Cylinder(0.056, 0.043, 0.118, 28, 1, true), glaze);
  const inside = painted(0xffedcc);
  inside.side = 1;
  piece(cup, new Cylinder(0.052, 0.04, 0.117, 28, 1, true), inside);
  piece(cup, new Cylinder(0.044, 0.04, 0.01, 28), glaze, 0, -0.056);
  piece(cup, new Torus(0.054, 0.0035, 8, 32), gold, 0, 0.059).rotation.x = Math.PI / 2;
  piece(cup, new Torus(0.046, 0.002, 6, 28), gold, 0, -0.032).rotation.x = Math.PI / 2;
  piece(cup, new Torus(0.033, 0.007, 8, 20), glaze, 0.065, 0.003).scale.y = 1.19;
  const surface = piece(cup, new Cylinder(0.052, 0.052, 0.004, 32), painted(0x3b1a0e, 0.21), 0, 0.047);
  const crema = piece(surface, new Torus(0.047, 0.0019, 5, 26), painted(0xd5a265), 0, 0.002);
  crema.rotation.x = Math.PI / 2;
  return { root, surface };
}
function makeBook() {
  const root = new Group(),
    cloth = painted(0x873528, 0.71),
    foil = painted(0xdeae55);
  root.name = "Clothbound library copy";
  const book = new Group();
  root.add(book);
  book.position.set(0, 0.029, 0.035);
  foil.metalness = 0.52;
  piece(book, new Box(0.174, 0.043, 0.237), painted(0xe7d3a5));
  for (const sign of [-1, 1]) piece(book, new Box(0.185, 0.006, 0.249), cloth, 0, 0.024 * sign);
  piece(book, new Box(0.014, 0.053, 0.25), cloth, -0.087);
  for (const z of [-0.105, -0.092, 0.092, 0.105]) piece(book, new Box(0.016, 0.054, 0.004), foil, -0.087, 0, z);
  for (const x of [-0.066, 0.066]) piece(book, new Box(0.002, 0.001, 0.194), foil, x, 0.0275);
  for (const z of [-0.097, 0.097]) piece(book, new Box(0.134, 0.001, 0.002), foil, 0, 0.0275, z);
  piece(book, new Box(0.036, 0.001, 0.036), foil, 0, 0.028).rotation.y = Math.PI / 4;
  return { root, cloth };
}

// The existing two-link arm solver uses targets relative to a shoulder in chest space.
// Attach the handles at the solved palms, cancelling forearm rotation to steady the liquid.
export function campusMotion(rig, body, real, arm, leg) {
  let cup,
    book,
    holdCup = 0,
    holdBook = 0;
  const tmp = new Vec3(),
    hand = new Vec3();
  function attach(item, index, tilt, roll) {
    const limb = rig.arms[index];
    hand.set(0, -body.forearm, 0).applyQuaternion(limb.fore.quaternion);
    hand.y -= body.upperArm;
    hand.applyQuaternion(limb.upper.quaternion);
    hand.add(limb.upper.position);
    item.root.position.copy(hand);
    item.root.rotation.set(tilt, 0, roll);
  }
  return function animate(player, dt, time, phase, motion) {
    const ladder = player.climbPose;
    const free =
      player.mode === "normal" && !player.haul && !player.ropeSwing && player.knocking < 0 && !ladder;
    const drink = free && getCampusDrink(),
      copy = free && getLibraryBook();
    const ease = 1 - Math.exp(-dt * 14);
    holdCup = blend(holdCup, drink ? 1 : 0, ease);
    holdBook = blend(holdBook, copy ? 1 : 0, ease);
    if (cup) cup.root.visible = !!drink;
    if (book) book.root.visible = !!copy;
    if (ladder) {
      const weight = ladder.weight,
        cycle = ladder.cycles * 2 * Math.PI;
      rig.head.rotation.x = blend(rig.head.rotation.x, -0.29, weight);
      rig.chest.rotation.y = blend(rig.chest.rotation.y, 0.081 * Math.sin(cycle), weight);
      for (let i = 0; i < 2; i++) {
        const side = i ? 1 : -1,
          reach = Math.sin(cycle) * side,
          step = Math.cos(cycle) * side;
        arm(
          i,
          0.26 * side - body.shoulderX * side,
          0.118 + reach * 0.223,
          0.315 - 0.047 * Math.max(0, step),
          weight,
        );
        const limb = rig.legs[i];
        const saved = [limb.thigh.rotation.x, limb.shin.rotation.x, limb.foot.rotation.x];
        const height = body.thigh + body.shin;
        leg(limb, side * 0.066, height * (-0.729 - 0.19 * reach), 0.191 - 0.12 * Math.max(0, step), 0.08);
        [limb.thigh, limb.shin, limb.foot].forEach(
          (bone, j) => (bone.rotation.x = blend(saved[j], bone.rotation.x, weight)),
        );
      }
      return;
    }
    if (drink) {
      if (!cup) {
        cup = makeCup();
        rig.chest.add(cup.root);
      }
      const elapsed = drink.sipStart < 0 ? 3 : (performance.now() - drink.sipStart) / 1000;
      const sip = smooth(elapsed / 0.62) * smooth((1.64 - elapsed) / 0.56);
      const tilt = smooth((elapsed - 0.51) / 0.4) * smooth((1.46 - elapsed) / 0.41);
      rig.head.rotation.x = blend(rig.head.rotation.x, 0.09 - 0.205 * tilt, sip);
      rig.head.rotation.y = blend(rig.head.rotation.y, 0.04, sip);
      const lip = body.neck + (real ? 0.071 : 0.033);
      tmp.set(0.082, lip - body.shoulderY, (real ? 0.168 : 0.24) - 0.028 * tilt);
      arm(
        1,
        blend(0.21, tmp.x, sip) - body.shoulderX,
        blend(-0.166 + 0.012 * Math.sin(time * 3), tmp.y, sip),
        blend(0.286 + 0.014 * motion * Math.cos(phase * 6.28), tmp.z, sip),
        holdCup,
      );
      attach(cup, 1, -tilt * 0.72 - rig.chest.rotation.x - rig.roller.rotation.x, 0);
      const level = clamp((drink.sips + (1 - smooth((elapsed - 0.77) / 0.46))) / 3);
      cup.surface.visible = level > 0;
      cup.surface.position.y = -0.04 + 0.086 * level - 0.029 * tilt;
      cup.surface.scale.setScalar(0.81 + 0.18 * level);
      cup.surface.rotation.x = 0.42 * tilt;
      cup.surface.material.color.set(
        drink.id === "honey" ? 0xb88039 : drink.id === "cacao" ? 0x63331c : 0x412013,
      );
    }
    if (copy) {
      if (!book) {
        book = makeBook();
        rig.chest.add(book.root);
      }
      book.cloth.color.set(copy.cloth || "#7e2834");
      arm(0, body.shoulderX - 0.192, -0.192 + 0.008 * Math.sin(time * 2), 0.242, holdBook);
      attach(book, 0, -0.095, 0.18);
    }
  };
}

// Shape the diffuse response in bind space. Avoid mutating the cached mesh used by the portrait.
export function complexion(geometry) {
  const p = geometry.attributes.position,
    colors = geometry.attributes.color?.clone();
  if (!colors) return;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i)),
      y = p.getY(i),
      z = p.getZ(i);
    if (y < 1.298 || z < -0.03) continue;
    const zone = (cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
    const warm = zone(0.044, 1.456, 0.024, 0.018) + 0.38 * zone(0, 1.46, 0.016, 0.01);
    const shade =
      1 -
      0.115 * zone(0.029, 1.498, 0.026, 0.011) -
      0.19 * zone(0, 1.35, 0.083, 0.042) -
      0.12 * zone(0.062, 1.531, 0.041, 0.047);
    colors.setXYZ(
      i,
      colors.getX(i) * shade * (1 + 0.068 * warm),
      colors.getY(i) * shade * (1 - 0.052 * warm),
      colors.getZ(i) * shade * (1 - 0.049 * warm),
    );
  }
  geometry.setAttribute("color", colors);
}
