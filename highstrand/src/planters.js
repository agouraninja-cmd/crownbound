import { B as Geometry, F as Attribute, o as Cylinder, Y as Torus } from './three-CJIW60EQ.js';

// Clumps of lilies on the terraces. Use the same six sets of random draws
// as the old planter, since the campus layout shares the placement stream.
// Each colour joins the enclosing building's static batch.
export function plantPot(group, {x, y, z, r, bloom, rng}, mesh, tone) {
  const add = (geometry, color, height) => {
    const part = mesh(geometry, color, { x, y: y + r * height, z });
    part.scale.setScalar(r);
    group.add(part);
  };
  const clay = tone(0xad6046, .95 + .1*rng());
  add(new Cylinder(.97, .66, 1.15, 18), clay, .575);
  add(new Cylinder(1.03, 1.02, .16, 18), tone(clay, 1.08), 1.11);
  add(new Torus(.985, .053, 5, 18).rotateX(Math.PI/2), tone(clay, 1.15), 1.19);
  add(new Cylinder(.73, .74, .082, 18), tone(clay, .78), .046);
  add(new Cylinder(.94, .94, .035, 18), 0x392a1d, 1.195);

  // Fold each blade along its midrib and turn the tip down as it grows
  // outward. The batch is single-sided so give the lower face its own normal.
  const faces = new Map();
  function leaf(color, angle, length, width, rise, drop, bx, by, bz) {
    if (!faces.has(color)) faces.set(color, []);
    const data = faces.get(color);
    const dx = Math.sin(angle), dz = Math.cos(angle);
    const point = (t, side) => {
      const span = width * (1 - Math.abs(2*t-1)**1.45);
      const dist = length*t;
      return [bx+dx*dist+dz*side*span, by+rise*t-drop*t*t+Math.abs(side)*span*.41, bz+dz*dist-dx*side*span];
    };
    let base = point(0,0);
    for (const side of [-1,1]) {
      let prevEdge = base, prevMid = base;
      for (let k = 1; k <= 3; k++) {
        const mid = point(k/3,0), edge = point(k/3,side);
        if (k > 1) data.push(...prevMid,...prevEdge,...mid, ...mid,...prevEdge,...prevMid);
        if (k < 3) data.push(...prevEdge,...edge,...mid, ...mid,...edge,...prevEdge);
        prevEdge = edge;
        prevMid = mid;
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    const angle = rng()*Math.PI*2, spread = rng()*.55;
    const bx = Math.sin(angle)*spread, bz = Math.cos(angle)*spread;
    const size = .8 + .34*rng();
    const green = i < 4 ? tone(0x516934,.87+.28*rng()) : 0x71803a;
    const height = .51 + .68*rng();
    for (let j = 0; j < 4; j++) {
      leaf(green, angle+j*2.4, (.95-.16*j)*size, .099*size, 1.45, 1.52-.25*j, bx, 0, bz);
    }
    const stem = new Cylinder(.018,.027,height,5).translate(bx,height*.5,bz);
    add(stem, green, 1.2);
    for (let j = 0; j < 6; j++) {
      const open = j%2 === 0;
      leaf(open ? bloom : tone(bloom,.83), angle+j*Math.PI/3, .22*size, .08*size, open ? .37 : .45, .29, bx,height,bz);
    }
    add(new Cylinder(.042,.033,.11,6).translate(bx,height+.07,bz),0xeaba44,1.2);
  }
  for (const [color, data] of faces) {
    const geometry = new Geometry();
    geometry.setAttribute('position', new Attribute(data,3));
    geometry.computeVertexNormals();
    add(geometry, color, 1.2);
  }
}
