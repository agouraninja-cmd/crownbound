import { G as Group, d as Mesh, O as Plane, b as Basic } from "./three-CJIW60EQ.js";

const center = -4.5,
  sill = 7.03,
  ladder = 8.86,
  porch = 7.78;
const smooth = (x) => ((x = Math.max(0, Math.min(1, x))), x * x * (3 - 2 * x));
const ease = (time, frame) =>
  new Promise((resolve) => {
    const start = performance.now();
    function update(now) {
      const f = Math.min(1, (now - start) / time);
      frame(f);
      if (f >= 1) resolve();
      else requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });

// Local coordinates start at the trunk, five metres in front of the lodge origin.
export function timberHouse(group, carpentry, deck, roof, light) {
  const { board, round } = carpentry(group);
  const oak = 0x603924,
    cedar = 0xb37648,
    honey = 0xe7b778,
    trim = 0x372827,
    brass = 0xc69b5f;
  round(0, deck / 2, 0, 0.42, 0.71, deck, oak);
  round(0, 0.45, 0, 0.69, 0.96, 0.9, 0x4e3528);
  for (const side of [-1, 1]) {
    round(side * 0.82, deck - 1.17, 0.34, 0.18, 0.34, 2.52, oak, { rz: -side * 0.68 });
    round(side * 0.55, deck - 1.37, 1.53, 0.15, 0.33, 3.85, oak, { rx: 0.87, rz: -side * 0.36 });
    board(side * 0.355, deck / 2 + 0.34, ladder - 5, 0.086, deck + 0.68, 0.104, cedar);
    for (let i = 0; i < 5; i++)
      board(side * 0.355, (deck * i) / 5 + 0.28, ladder - 5, 0.094, 0.085, 0.115, brass);
    board(side * 1.42, deck - 0.22, 1.69, 0.21, 0.24, 4.63, oak);
  }
  for (let i = 1; i <= 20; i++)
    round(0, (i * deck) / 20 - 0.06, ladder - 5, 0.04, 0.04, 0.73, honey, { rz: Math.PI / 2 });
  for (let i = 0; i < 24; i++)
    board(0, deck - 0.068, -0.43 + i * 0.182, 4.08, 0.136, 0.178, i % 3 ? cedar : 0xb87e4d);
  board(0, deck + 1.28, -0.4, 3.77, 2.56, 0.17, oak);
  for (const side of [-1, 1]) {
    board(side * 1.81, deck + 1.28, 0.79, 0.15, 2.56, 2.53, cedar);
    for (let i = 0; i < 15; i++) {
      const y = deck + 0.09 + i * 0.17;
      const cut = i >= 5 && i < 12;
      if (!cut) board(side * 1.19, y, 2.02, 1.33, 0.169, 0.165, i % 3 ? cedar : 0xa66940);
      else for (const edge of [-1, 1]) board(side * 1.19 + edge * 0.55, y, 2.02, 0.23, 0.169, 0.165, cedar);
    }
    board(side * 1.19, deck + 1.44, 2.086, 0.045, 1.21, 0.06, oak);
    for (const h of [0.83, 1.6, 2.055]) board(side * 1.19, deck + h, 2.096, 1.02, 0.068, 0.13, oak);
    for (const x of [0.54, 1.78]) board(side * x, deck + 1.27, 2.066, 0.12, 2.56, 0.17, oak);
    for (let i = 0; i < 6; i++) board(side * 1.98, deck + 0.47, 2.12 + i * 0.31, 0.066, 0.98, 0.07, oak);
    for (let i = 0; i < 6; i++) board(side * (0.6 + i * 0.275), deck + 0.47, 3.78, 0.072, 0.98, 0.07, oak);
    board(side * 1.98, deck + 0.97, 2.94, 0.096, 0.104, 1.85, honey);
    board(side * 1.27, deck + 0.97, 3.78, 1.53, 0.094, 0.115, honey);
    board(side * 1.06, deck + 3.04, 0.82, 2.47, 0.19, 3.18, roof, { rz: -side * 0.46 });
    for (let i = 0; i < 7; i++)
      board(side * (0.2 + i * 0.312), deck + 3.55 - i * 0.155, 0.81, 0.41, 0.11, 3.19, roof, {
        rz: -side * 0.46,
      });
    for (let i = 0; i < 7; i++)
      board(
        side * (0.126 + i * 0.25),
        deck + 2.54 + (0.88 - 0.12 * i) / 2,
        2,
        0.25,
        0.92 - 0.12 * i,
        0.16,
        cedar,
      );
  }
  board(0, deck + 2.37, 2.025, 1.08, 0.41, 0.18, oak);
  board(0, deck + 3.635, 0.8, 0.19, 0.15, 3.26, trim);
  // A real bedroom can be seen behind the swinging door.
  board(-1, deck + 0.25, 0.63, 1.08, 0.47, 1.94, oak);
  board(-1, deck + 0.56, 0.63, 1.12, 0.2, 1.95, 0xf0dfbb);
  board(-1, deck + 0.68, 0.99, 1.14, 0.08, 1.3, roof);
  board(-1, deck + 0.73, -0.03, 0.85, 0.16, 0.44, 0xffeed5);
  board(1.16, deck + 0.38, 0.16, 0.91, 0.74, 0.63, oak);
  board(1.16, deck + 0.8, 0.16, 1.03, 0.1, 0.72, cedar);
  for (let i = 0; i < 6; i++)
    board(0.85 + i * 0.11, deck + 1.02, 0.14, 0.095, 0.31 + 0.02 * (i % 3), 0.25, [roof, brass, trim][i % 3]);
  board(0, deck + 0.015, 1.17, 0.97, 0.026, 1.61, 0x893e35);
  light(group, { x: 0.64, y: deck + 2.11, z: 2.32, chain: 0.38 });
}

export function residence({
  frame,
  floor,
  district,
  deck,
  scene,
  floors,
  colliders,
  boxes,
  spots,
  people,
  carpentry,
  createPerson,
  menu,
  sound,
  title,
}) {
  const at = (x, z) => frame.pt(center + x, z);
  const level = floor + deck;
  const hinge = new Group();
  hinge.name = "Faculty door · " + district;
  const pivot = at(-0.5, sill);
  hinge.position.set(pivot.x, level, pivot.z);
  hinge.rotation.y = frame.turn;
  const { board, round } = carpentry(hinge);
  for (let i = 0; i < 7; i++) board(0.074 + 0.142 * i, 1.075, 0, 0.139, 2.15, 0.088, 0x473028);
  for (const y of [0.18, 1.04, 1.98]) board(0.5, y, 0.055, 0.98, 0.095, 0.026, 0x72412a);
  round(0.846, 1, 0.117, 0.051, 0.045, 0.118, 0xd3a051, { rx: Math.PI / 2 });
  scene.add(hinge);
  const deckRect = frame.rect(center - 2.04, center + 2.04, 4.46, 8.87);
  floors.slab({ ...deckRect, y: level });
  const rail = (left, right, back, front, high) => {
    const rect = frame.rect(center + left, center + right, back, front);
    colliders.push({ ...rect, y0: level - 0.25, y1: level + high });
    if (high > 1.5) boxes.push({ ...rect, minY: level - 0.12, maxY: level + high });
  };
  rail(-2, 2, 4.5, 7.09, 2.64);
  rail(-2.08, 2.08, 8.78, 8.88, 1.14);
  for (const side of [-2, 2]) rail(side - 0.07, side + 0.07, 7, 8.83, 1.14);
  const base = at(0, ladder + 0.51);
  const baseY = floors.groundAt(base.x, base.z, floor + 0.1);
  const shared = { kind: "housing", district };
  // One action at the foot and two distinct targets at the top. Exit is reachable from either end of the porch.
  spots.push(
    {
      ...shared,
      id: "faculty:" + district,
      faculty: "up",
      ...base,
      y: baseY,
      radius: 1.68,
      label: "climb the faculty ladder",
    },
    {
      ...shared,
      id: "knock:" + district,
      faculty: "knock",
      ...at(0, 7.46),
      y: level,
      radius: 1.32,
      label: "knock on the faculty door",
    },
    {
      ...shared,
      id: "descend:" + district,
      faculty: "down",
      ...at(0, 8.38),
      y: level,
      radius: 2.15,
      label: "climb down to the garden",
    },
  );
  colliders.push({
    ...frame.rect(center - 0.39, center + 0.39, ladder - 0.057, ladder + 0.054),
    y0: baseY - 0.45,
    y1: level - 0.2,
  });
  // A district shares a faculty house. A resident reads in the front room even before the first visit.
  const windowMaterial = new Basic({
    color: 0xffda93,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    side: 2,
  });
  const glazing = new Group();
  const glass = new Plane(0.9, 1.2);
  for (const side of [-1, 1]) {
    const pane = new Mesh(glass, windowMaterial),
      location = at(side * 1.19, 7.04);
    pane.position.set(location.x, level + 1.44, location.z);
    pane.rotation.y = frame.turn;
    glazing.add(pane);
  }
  scene.add(glazing);
  let host,
    speaking = false,
    answering = false;
  function atHome(person) {
    if (!person || person.id === host?.id) return;
    if (host) scene.remove(host.group);
    host = createPerson({
      parent: scene,
      id: person.id,
      role: "professor",
      woman: person.teacher.woman,
      ...at(0.92, 6.21),
      y: level,
      facing: frame.turn,
      wear: ["book"],
    });
    host.group.name = "Faculty residence · " + person.teacher.name;
  }
  const facing = frame.facing(Math.PI);
  async function climb(player, move, camera, down) {
    const start = player.pos.clone(),
      bottom = at(0, ladder + 0.33),
      end = at(0, porch);
    player.campusTransit = true;
    player.faceYaw(facing);
    player.vel.set(0, 0);
    player.airborne = false;
    camera?.glideTo(frame.turn + 0.67, 0.18, 0.48);
    camera?.zoomTo(3.5);
    let step = -1;
    try {
      await ease(3900, (f) => {
        const p = down ? 1 - f : f;
        const rise = smooth((p - 0.1) / 0.8),
          over = smooth((p - 0.89) / 0.11),
          approach = smooth(f / 0.1);
        const x = bottom.x + (end.x - bottom.x) * over,
          z = bottom.z + (end.z - bottom.z) * over;
        player.pos.set(
          start.x + (x - start.x) * approach,
          baseY + (level - baseY) * rise,
          start.z + (z - start.z) * approach,
        );
        player.climbPose = { cycles: rise * 10, weight: smooth(p / 0.14) * smooth((1 - p) / 0.14) };
        const rung = Math.floor(rise * 20);
        if (rung !== step) {
          step = rung;
          sound?.("step", 0.43);
        }
      });
    } finally {
      player.climbPose = null;
      player.campusTransit = false;
      move(down ? { ...base, y: baseY, facing: frame.facing(Math.PI - 0.74) } : { ...end, y: level, facing });
    }
  }
  async function visit(action, { player, move, camera, guide }) {
    if (action !== "knock") return climb(player, move, camera, action === "down");
    const selection = await menu({
      kicker: title + " · Faculty residence",
      title: "Who are you visiting?",
      choices: people.map(({ id, teacher }) => ({ id, label: teacher.name, hint: teacher.subject })),
      close: "Step away",
    });
    const guest = people.find((person) => person.id === selection);
    if (!guest) return;
    const { teacher, hall, hallName } = guest;
    const threshold = at(0, 7.72);
    player.pos.set(threshold.x, level, threshold.z);
    player.faceYaw(facing);
    camera?.glideTo(frame.turn + 0.48, 0.14, 0.4);
    camera?.zoomTo(2.45);
    player.knock();
    sound?.("knock", 1);
    answering = true;
    atHome(guest);
    const approach = (f) => {
      const p = at(0.92 * (1 - smooth(f)), 6.21 - 0.14 * smooth(f));
      host.group.position.set(p.x, level + 0.017 * Math.sin(f * 4 * Math.PI), p.z);
      host.group.rotation.y = frame.turn - 0.66 * Math.sin(f * Math.PI);
    };
    await ease(840, approach);
    sound?.("creak", 0.48);
    const open = (f) => {
      hinge.rotation.y = frame.turn + 1.51 * smooth(f / 0.66);
      const p = at(0, 6.07 + 0.69 * smooth((f - 0.23) / 0.77));
      host.group.position.set(p.x, level, p.z);
    };
    await ease(710, open);
    host.nod();
    speaking = true;
    try {
      const choice = await menu({
        kicker: title + " · " + teacher.subject,
        title: teacher.name,
        body: teacher.hello || teacher.about,
        choices: [
          { id: "hall", label: "Where do you teach?", hint: hallName },
          { id: "more", label: "Ask about their work" },
        ],
        close: "Goodbye",
      });
      if (choice === "hall") guide(hall);
      if (choice === "more")
        await menu({
          kicker: teacher.subject,
          title: teacher.name,
          body: teacher.about || teacher.hello,
          choices: [{ id: "hall", label: "Mark " + hallName + " on my map" }],
          close: "Goodbye",
        }).then((answer) => {
          if (answer) guide(hall);
        });
    } finally {
      speaking = false;
      await ease(560, (f) => open(1 - f));
      sound?.("shut", 0.46);
      camera?.glideTo(frame.turn, 0.25, 0.42);
      camera?.zoomTo(4.6);
      await ease(540, (f) => approach(1 - f));
      answering = false;
    }
  }
  return {
    visit,
    update(dt, hidden, pos) {
      hinge.visible = glazing.visible = !hidden;
      if (!hidden && !host) atHome(people[0]);
      if (!host) return;
      if (hidden !== host.hidden) host.setHidden(hidden);
      if (!hidden)
        host.update(dt, {
          gaze: speaking ? { x: pos.x, y: pos.y + 1.4, z: pos.z } : null,
          speak: speaking,
          far: !answering,
        });
    },
  };
}
