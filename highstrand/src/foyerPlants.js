import { BufferGeometry, Float32BufferAttribute, Group, LatheGeometry, Vector2,
  CylinderGeometry, SphereGeometry } from "./shared-three.js";

// Fold both sides of a blade around its midrib. Include the underside so
// the foliage can use the foyer's normal single-sided static mesh batch.
function blade(length, width, rise, arch, fold, segments = 6) {
  const points = [], indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const span = Math.sin(Math.PI * t) ** 0.78;
    const y = rise * t + arch * 4 * t * (1 - t);
    for (const side of [-1, 0, 1]) {
      points.push(length * t, y + Math.abs(side) * fold * span, side * width * span);
    }
    if (i === 0) continue;
    for (const a of [3 * i - 3, 3 * i - 2]) {
      if (i > 1) indices.push(a, a + 1, a + 3, a, a + 3, a + 1);
      if (i < segments) indices.push(a + 1, a + 4, a + 3, a + 1, a + 3, a + 4);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
  geometry.setIndex(indices);
  return geometry.toNonIndexed();
}

export function foyerLilies(mesh, random) {
  const plant = new Group();
  const add = (geometry, color, pose) => plant.add(mesh(geometry, color, pose));
  const profile = [[.21, 0], [.225, .015], [.225, .045], [.295, .33], [.32, .34],
    [.325, .4], [.317, .414], [.285, .414], [.28, .36]];
  add(new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 24), 0xb45d3e);
  add(new CylinderGeometry(.282, .28, .03, 24), 0x43291d, { y: .36 });
  add(new CylinderGeometry(.29, .286, .016, 24), 0xe39c65, { y: .282 });

  const phase = random() * 2 * Math.PI;
  for (let i = 0; i < 20; i++) {
    const inner = i / 20;
    const angle = phase + i * 2.4;
    const length = .39 - inner * .23 + random() * .08;
    const leaf = blade(length, .043 + random() * .036, inner * .47 - .07, .19 + random() * .09, .026);
    add(leaf, [0x36632f, 0x649338, 0x487f39, 0x76a542][i % 4],
      { x: .035 * Math.cos(angle), y: .37, z: -.035 * Math.sin(angle), ry: angle });
  }

  const petal = blade(.113, .038, .055, .024, .012, 4);
  for (let i = 0; i < 5; i++) {
    const angle = phase + i * 2.4;
    const height = i ? .46 + random() * .16 : .69;
    const spread = i ? .15 + random() * .09 : .04;
    const stem = new Group();
    stem.position.y = .37;
    stem.rotation.y = angle;
    stem.add(mesh(new CylinderGeometry(.007, .012, Math.hypot(height, spread), 6), 0x609039,
      { x: spread / 2, y: height / 2, rz: -Math.atan2(spread, height) }));
    const flower = new Group();
    flower.position.set(spread, height, 0);
    flower.rotation.z = -.45 - random() * .75;
    for (let j = 0; j < 6; j++) {
      flower.add(mesh(petal, j % 2 ? 0xf490aa : 0xd25078, { ry: j * Math.PI / 3, y: j % 2 * .008 }));
    }
    flower.add(mesh(new SphereGeometry(.027, 8, 5), 0xffc44d, { y: .023 }));
    stem.add(flower);
    plant.add(stem);
  }
  return plant;
}
