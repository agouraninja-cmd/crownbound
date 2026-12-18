// Dynamic fittings are added after the static residence meshes have been batched.
import {
  G as Group,
  d as Mesh,
  O as Plane,
  k as Sphere,
  Y as Torus,
  s as Box,
  o as Cylinder,
  b as Basic,
  a4 as Standard,
  r as Shader,
  w as PointLight,
  p as DoubleSide,
  a2 as TextureLoader,
  S as SRGB,
  A as AdditiveBlending,
} from "./three-CJIW60EQ.js";

const sides = [-1, 1];
const metal = (color, roughness = 0.43, metalness = 0.38) => new Standard({ color, roughness, metalness });
const lit = (color) => new Basic({ color, toneMapped: false });
function add(group, geometry, material, x, y, z) {
  const item = new Mesh(geometry, material);
  item.position.set(x, y, z);
  group.add(item);
  return item;
}
const block = (parent, mat, x, y, z, w, h, d) => add(parent, new Box(w, h, d), mat, x, y, z);

// The collision shape is authoritative even if the player skips the scan animation.
export function createEntry(scene, frame, ground, door, id, colliders, emitter) {
  const gate = new Group();
  gate.name = "entry:" + id;
  gate.position.set(door.x, ground, frame.pt(0, 0).z);
  gate.rotation.y = frame.turn;
  scene.add(gate);
  const [x, y, z] = emitter;
  const barrier = { ...frame.rect(-x, x, z - 0.11, z + 0.11), y0: ground - 0.4, y1: ground + 3.25 };
  colliders.push(barrier);
  const rim = lit(0x2bbaff),
    lens = lit(0xadeeff);
  const field = new Shader({
    side: DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: { phase: { value: 0 } },
    vertexShader: `varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `varying vec2 vUv;
    uniform float phase;
    void main(){
      vec2 q=abs(vUv-.5)*2.;
      float edge=pow(max(q.x,q.y),10.);
      float wave=pow(.5+.5*cos(vUv.y*18.-phase*6.),5.);
      float stripes=smoothstep(.89,.99,sin(250.*vUv.y-phase*2.));
      gl_FragColor=vec4(1.,.045+.07*wave,.06,.20+.57*edge+.085*stripes+.13*wave);
    }`,
  });
  const screen = add(gate, new Plane(2 * x - 0.08, 2.48), field, 0, 1.35, z + 0.04);
  screen.name = "denied";
  screen.visible = false;
  for (const sign of sides) {
    add(gate, new Torus(0.101, 0.022, 8, 24), rim, sign * x, y, z + 0.062);
    add(gate, new Sphere(0.07, 14, 10), lens, sign * x, y, z + 0.06);
  }
  let denied = false;
  return {
    set(allowed, near, delta, inRange) {
      gate.visible = inRange;
      barrier.y0 = allowed ? ground - 6 : ground - 0.4;
      barrier.y1 = allowed ? ground - 5 : ground + 3.25;
      screen.visible = near && !allowed;
      if (screen.visible) field.uniforms.phase.value += delta;
      if (denied !== screen.visible) {
        denied = screen.visible;
        rim.color.setHex(denied ? 0xff052a : 0x2bbaff);
        lens.color.setHex(denied ? 0xff1400 : 0xadeeff);
      }
    },
  };
}

// A host must actually be next to the guest, on the same floor, at their own lodge.
// A previous visit or an unrelated friend cannot be used to unlock the threshold.
export function withResident(building, host, position) {
  if (!host || host.home !== building.id || host.person.hidden) return false;
  const p = host.person.group.position;
  return Math.abs(p.y - position.y) < 1.6 && Math.hypot(position.x - p.x, position.z - p.z) < 2.6;
}

export function updateHost(host, where, dt) {
  const { person, frame, spot } = host;
  const p = person.group.position;
  const zLocal = (where.z - frame.pt(0, 0).z) * host.sign;
  if (host.joined) {
    if (zLocal < 3.58) host.entered = true;
    if (
      zLocal > 10 ||
      zLocal < -6.4 ||
      Math.abs(where.x - frame.pt(0, 0).x) > 6.2 ||
      Math.abs(where.y - person.y) > 2.5 ||
      (host.entered && zLocal > 5.1)
    ) {
      host.joined = false;
      host.entered = false;
      host.returning = true;
      spot.off = false;
    }
  }
  if (!host.joined && !host.returning) {
    const far = Math.hypot(where.x - person.x, where.z - person.z) > 23;
    if (person.hidden !== far) person.setHidden(far);
    if (!far) person.update(dt, { gaze: where, far: Math.hypot(where.x - person.x, where.z - person.z) > 9 });
    return;
  }
  // Lead through the narrow door, then stand to the left of the reception desk.
  const outside = zLocal > 4;
  const target = host.returning
    ? person
    : outside
      ? frame.pt(0.53, 4.7)
      : zLocal > 2
        ? frame.pt(0.43, 3.02)
        : frame.pt(-0.8, 1.1);
  const dx = target.x - p.x,
    dz = target.z - p.z,
    d = Math.hypot(dx, dz);
  const pace = Math.min(1, (dt * 3.3) / Math.max(d, 0.001));
  p.x += dx * pace;
  p.z += dz * pace;
  person.turnTo(person.x + (d > 0.1 ? dx : where.x - p.x), person.z + (d > 0.1 ? dz : where.z - p.z));
  person.update(dt, { gaze: where });
  if (host.returning && pace === 1) {
    host.returning = false;
    person.turnBack();
    p.set(person.x, person.y, person.z);
  }
}

const prints = new Map();
function painting(group, id, x, y, z, angle, w, h) {
  if (typeof Image === "undefined") return;
  let tex = prints.get(id);
  if (!tex) {
    tex = new TextureLoader().load("./highstrand/met-" + id + ".jpg");
    tex.colorSpace = SRGB;
    tex.anisotropy = 4;
    prints.set(id, tex);
  }
  const frame = new Group();
  frame.name = id === 437980 ? "Cypresses" : "Wheat Field with Cypresses";
  frame.position.set(x, y, z);
  frame.rotation.y = angle;
  group.add(frame);
  const gold = metal(0xbe8c41),
    brown = metal(0x42271a, 0.81, 0.03);
  block(frame, brown, 0, 0, 0.019, w + 0.16, h + 0.16, 0.05);
  block(frame, gold, 0, 0, 0.046, w + 0.102, h + 0.102, 0.026);
  block(frame, brown, 0, 0, 0.062, w + 0.054, h + 0.054, 0.012);
  for (const s of sides) {
    block(frame, gold, 0, s * (h / 2 + 0.009), 0.071, w + 0.036, 0.018, 0.017);
    block(frame, gold, s * (w / 2 + 0.009), 0, 0.071, 0.018, h, 0.017);
  }
  const paint = new Standard({
    map: tex,
    bumpMap: tex,
    bumpScale: 0.0035,
    roughness: 0.78,
    emissiveMap: tex,
    emissive: 0x555555,
  });
  add(frame, new Plane(w, h), paint, 0, 0, 0.072);
}

function hearth(group, item, lighting) {
  const fire = new Group();
  fire.position.set(item.x, 0, item.z);
  fire.rotation.y = (item.turn * Math.PI) / 2;
  group.add(fire);
  const ash = metal(0x39251c, 0.98, 0),
    coal = lit(0xc3420c);
  for (const sign of sides) {
    const log = add(fire, new Cylinder(0.049, 0.058, 0.69, 9), ash, 0, 0.225, 0.109 + sign * 0.066);
    log.rotation.set(0.07, sign * 0.12, Math.PI / 2 + sign * 0.058);
    for (let n = -2; n <= 2; n++)
      add(
        fire,
        new Cylinder(0.054, 0.055, 0.011, 9),
        coal,
        n * 0.116,
        0.22 - sign * n * 0.006,
        0.109 + sign * 0.066,
      ).rotation.copy(log.rotation);
  }
  // The two depth layers advect at different speeds through the logs.
  const time = { value: 0 };
  for (const sign of sides) {
    const material = new Shader({
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      blending: AdditiveBlending,
      uniforms: { time, layer: { value: sign } },
      vertexShader: `varying vec2 vUv;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `varying vec2 vUv;
      uniform float time, layer;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
      }
      void main(){
        float y=vUv.y;
        float t=time*(2.1+layer*.47);
        float x=vUv.x-.5+(noise(vec2(vUv.x*4.,y*2.-t))-.5)*y*.32;
        vec2 p=vec2(x*7.+layer*18.,y*2.8-t);
        float n=noise(p)+noise(p*2.3)*.48+noise(p*4.9)*.23;
        float fade=1.-smoothstep(.34,.50,abs(vUv.x-.5));
        float heat=clamp(n*.64+.4-1.1*y-.51*abs(x),0.,1.);
        float alpha=smoothstep(.17,.44,heat)*fade*(1.-smoothstep(.86,.995,y))*smoothstep(0.,.1,y);
        vec3 color=mix(vec3(1.,.08,.01),vec3(1.,.56,.06),smoothstep(.25,.8,heat));
        color=mix(color,vec3(1.,.94,.65),smoothstep(.77,.99,heat));
        gl_FragColor=vec4(color,alpha*.87);
      }`,
    });
    add(
      fire,
      new Plane(0.88, sign === 1 ? 0.46 : 0.59),
      material,
      0,
      sign === 1 ? 0.4 : 0.475,
      sign === 1 ? 0.21 : 0.09,
    ).rotation.x = -0.1;
  }
  const sparks = Array.from({ length: 6 }, () => add(fire, new Sphere(0.006, 4, 3), coal, 0, 0, 0));
  const glow = new PointLight(0xff8633, 1.6, 3.5, 1.65);
  glow.position.set(0, 0.48, 0.44);
  if (lighting) fire.add(glow);
  return (dt) => {
    time.value += dt;
    const sec = time.value;
    glow.intensity = 1.85 + 0.22 * Math.sin(sec * 8.4) + 0.18 * Math.sin(sec * 15.7) + 0.12 * Math.sin(sec * 22.5);
    sparks.forEach((spark, i) => {
      const age = (sec * (0.69 + i * 0.055) + i * 0.213) % 1;
      spark.position.set(
        0.22 * Math.sin(3.1 * i + sec * 0.44) + 0.035 * Math.sin(age * 7 + i),
        0.24 + age * 0.5,
        0.215,
      );
      spark.scale.setScalar((1 - age) * 1.45);
    });
  };
}

export function furnishSuite(group, room, layout, blackout) {
  const width = room.w / 2,
    depth = room.d / 2;
  const owned = new Set();
  const surfaces = [];
  group.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.material?.color) return;
    mesh.material = mesh.material.clone();
    owned.add(mesh.material);
    surfaces.push({ material: mesh.material, color: mesh.material.color.clone() });
  });
  const fittings = new Group();
  fittings.name = "room-fittings";
  painting(fittings, 437980, -width + 0.118, 1.79, depth / 2, Math.PI / 2, 0.95, 1.186);
  painting(fittings, 436535, width - 0.118, 1.79, depth / 2, -Math.PI / 2, 1.22, 0.958);
  painting(fittings, 437980, -5.63, 1.72, depth + 1.55, Math.PI / 2, 1.09, 1.38);

  const blinds = new Group();
  blinds.name = "blackout-blinds";
  fittings.add(blinds);
  const cloth = metal(0x151829, 0.98, 0);
  // The outer layer is opaque in both directions. Vertical folds and rails sit on the room side.
  const shade = (x, z, angle, w) => {
    const panel = new Group();
    panel.position.set(x, 1.77, z);
    panel.rotation.y = angle;
    blinds.add(panel);
    block(panel, cloth, 0, 0, 0, w, 2.04, 0.052);
    const selvedge = metal(0x443448, 0.81, 0);
    const count = Math.ceil(w / 0.22);
    for (let i = 0; i < count; i++) {
      const fold = block(
        panel,
        i % 4 === 0 ? selvedge : cloth,
        ((i + 0.5) * w) / count - w / 2,
        0,
        0.056,
        (w / count) * 1.18,
        2.036,
        0.022,
      );
      fold.rotation.y = i % 2 === 0 ? 0.52 : -0.52;
    }
    block(panel, metal(0x786043), 0, -1.025, 0.056, w, 0.032, 0.1);
  };
  shade(0, -depth + 0.115, 0, room.w - 0.075);
  if (room.w >= 11)
    for (const side of sides) shade(side * (width - 0.108), -depth / 2, (-side * Math.PI) / 2, depth + 0.06);
  const fires = layout.items
    .filter((item) => item.id === "hearth")
    .map((item, i) => hearth(fittings, item, i === 0));
  group.add(fittings);
  fittings.traverse((obj) => {
    if (obj.material) owned.add(obj.material);
  });
  function setBlackout(shut) {
    blinds.visible = shut;
    for (const { material, color } of surfaces)
      material.color.copy(color).multiplyScalar(shut ? (material.isMeshBasicMaterial ? 0.095 : 0.19) : 1);
  }
  setBlackout(blackout);
  return {
    setBlackout,
    update(dt) {
      for (const step of fires) step(dt);
    },
    dispose() {
      for (const material of owned) material.dispose();
    },
  };
}

// Retain the blackout when the lower-detail exterior of the room is visible from the garden.
export function exteriorBlind(scene) {
  const group = new Group(),
    lining = lit(0x090c14);
  group.name = "private-windows";
  group.visible = false;
  for (let i = -1; i <= 1; i++) {
    block(group, lining, i * 3.75, 1.55, 3.82, 2.122, 1.652, 0.01);
    for (const sign of sides) block(group, lining, sign * 5.873, 1.52, -1 + i * 3.1, 0.01, 1.56, 1.912);
  }
  scene.add(group);
  return function show(building, floor, shut) {
    group.visible = !!shut;
    if (!shut) return;
    const origin = building.frame.pt(0, 0);
    group.position.set(origin.x, building.y + floor, origin.z);
    group.rotation.y = building.frame.turn;
  };
}

function disposeTree(tree) {
  tree.removeFromParent();
  const materials = new Set();
  tree.traverse((obj) => {
    obj.geometry?.dispose();
    if (obj.material) materials.add(obj.material);
  });
  for (const mat of materials) mat.dispose();
}

// A single vertical shaft joins the lobby and landing without a lateral jump.
// During the ride the tower shell is cut away, revealing the passing floors.
export function startCar({
  scene,
  building,
  player,
  camera,
  landing,
  down,
  storeys,
  storeyHeight,
  finish,
  guard,
}) {
  const { frame, ra, lift } = building;
  const shaft = new Group(),
    car = new Group();
  shaft.name = "student-lift-shaft";
  car.name = "lift-car";
  shaft.position.set(lift.x, building.y, lift.z);
  shaft.rotation.y = frame.turn;
  scene.add(shaft);
  shaft.add(car);
  const brass = metal(0xddb670, 0.33, 0.58),
    bronze = metal(0x725038),
    felt = metal(0x1d3f47, 0.84, 0.01),
    glow = lit(0xffd787);
  const glass = new Standard({
    color: 0xa1e0f5,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
    roughness: 0.24,
  });
  const cap = storeyHeight * 9;
  for (const side of sides) {
    for (const depth of [-1.13, 1.22]) {
      block(shaft, bronze, side * 1.57, cap * 0.5, depth, 0.095, cap, 0.12);
      block(shaft, brass, side * 1.57, cap * 0.5, depth + 0.07, 0.047, cap, 0.02);
      block(car, brass, side * 1.38, 1.29, depth, 0.068, 2.58, 0.068);
    }
    block(car, glass, side * 1.38, 1.3, 0.05, 0.026, 2.57, 2.42);
    block(car, brass, side * 1.38, 1.04, 0.05, 0.04, 0.05, 2.42);
  }
  for (let level = 0; level <= 9; level++) {
    const y = level * storeyHeight;
    block(shaft, bronze, 0, y, -1.54, 4, 0.28, 0.32);
    block(shaft, brass, 0, y + 0.15, -1.54, 4, 0.04, 0.32);
    block(shaft, glow, 0, y - 0.08, -1.367, 4, 0.03, 0.035);
    for (const side of sides) block(shaft, bronze, side * 1.73, y, 0, 0.2, 0.27, 3.1);
  }
  block(car, bronze, 0, -0.092, 0, 2.94, 0.172, 2.54);
  block(car, brass, 0, 0.002, 0, 2.87, 0.012, 2.49);
  block(car, felt, 0, 0.011, 0, 2.71, 0.012, 2.34);
  block(car, glass, 0, 1.32, -1.13, 2.78, 2.65, 0.04);
  block(car, brass, 0, 1, -1.03, 2.8, 0.054, 0.05);
  block(car, bronze, 0, 2.62, 0.05, 2.9, 0.15, 2.5);
  block(car, glow, 0, 2.535, -0.06, 1.64, 0.032, 0.54);
  const light = new PointLight(0xffdb9d, 3.6, 5);
  light.position.set(0, 2.37, 0.31);
  car.add(light);
  const stops = [];
  for (let i = 0; i <= 8; i++) {
    const x = (i - 4) * 0.225;
    block(car, bronze, x, 2.19, -1.07, 0.225, 0.134, 0.085);
    stops.push(block(car, glow, x, 2.19, -1, 0.168, 0.062, 0.02));
  }
  const from = down ? storeys * storeyHeight : lift.y - building.y;
  const to = down ? lift.y - building.y : storeys * storeyHeight;
  const playerStart = player.pos.clone(),
    raStart = ra.group.position.clone();
  const cabPassenger = { x: lift.x - 0.45 * building.sign, z: lift.z },
    cabGuide = { x: lift.x + 0.46 * building.sign, z: lift.z };
  let elapsed = 0;
  const duration = 1.52 + 0.27 * storeys;
  const boardTime = down ? 1.74 : 0.92;
  player.campusTransit = true;
  player.liftStride = player.vel.clone();
  const stepX = cabPassenger.x - playerStart.x,
    stepZ = cabPassenger.z - playerStart.z;
  const turn = (a, b, v) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * v;
  const approach = Math.hypot(stepX, stepZ) > 0.12 ? Math.atan2(stepX, stepZ) : frame.turn;
  const guideX = cabGuide.x - raStart.x,
    guideZ = cabGuide.z - raStart.z;
  const guideHeading = Math.hypot(guideX, guideZ) > 0.12 ? Math.atan2(guideX, guideZ) : frame.turn - 0.25;
  player.route = null;
  player.vel.set(0, 0);
  player.vy = player.jumpIn = 0;

  // Hide the current floor's camera enclosure during the cutaway.
  const activeRooms = [building.lobby, ...(landing?.rooms ?? [])];
  const bounds = activeRooms.map((box) => [box, box.minY]);

  const smooth = (x) => x * x * (3 - 2 * x);
  let boarded = false;
  shaft.visible = false;
  const cameraYaw = frame.turn + 0.18;
  camera?.glideTo(cameraYaw, 0.16, boardTime, 3.1);
  const step = (dt) => {
    elapsed += dt;
    const fraction = Math.min(1, elapsed / boardTime);
    const board = smooth(fraction);
    const pace = (6 * fraction * (1 - fraction)) / boardTime;
    player.liftStride.set(stepX * pace, stepZ * pace);
    const progress = smooth(Math.max(0, Math.min(1, (elapsed - boardTime) / duration)));
    if (!boarded && board === 1) {
      boarded = true;
      shaft.visible = true;
      building.tower.visible = false;
      if (landing) landing.suite.visible = false;
      for (const [room] of bounds) room.minY = Infinity;
      camera?.setGuard(null);
      player.faceYaw(frame.turn);
      ra.group.rotation.y = frame.turn - 0.25;
    }
    if (!boarded) {
      const rotate = smooth(Math.max(0, (fraction - 0.65) / 0.35));
      ra.group.rotation.y = turn(guideHeading, frame.turn - 0.25, rotate);
      player.faceYaw(turn(approach, frame.turn, rotate));
    }
    const h = from + (to - from) * progress;
    car.position.y = h;
    for (let i = 0; i < stops.length; i++) stops[i].visible = i <= Math.round(h / storeyHeight);
    const y = building.y + h;
    const place = (p, start, end) =>
      p.set(start.x + (end.x - start.x) * board, y, start.z + (end.z - start.z) * board);
    // Player.pos is the avatar group's position, so moving it also moves the rig.
    place(player.pos, playerStart, cabPassenger);
    place(ra.group.position, raStart, cabGuide);
    if (boarded) {
      camera?.setView(cameraYaw, 0.16, 3.1);
      camera?.snap();
    }
    if (progress < 1) return false;
    player.campusTransit = false;
    player.liftStride = null;
    for (const [box, minY] of bounds) box.minY = minY;
    camera?.setGuard(guard);
    building.tower.visible = true;
    disposeTree(shaft);
    finish();
    return true;
  };
  return step;
}
