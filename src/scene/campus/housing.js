import * as THREE from 'three';
import { CAMPUSES, ROOMS, HALLS, roomsOfCampus, campusOfMajor } from '../../school/catalogue.js';
import { campusMenu } from '../../ui/campusMenu.js';
import { createSign } from './signs.js';
import { createPerson } from '../peaks/people.js';
import { lodge, STOREY, suiteInterior } from './residence.js';
import { SUITES, DECOR, capacity, perResidence, roomAddress, footprint, layoutOf } from './housingPlan.js';

const lodgeName = id => id === 'commons' ? 'South Lodge' : CAMPUSES[id].name + ' Lodge';

// Give each save a stable room in each tier. Its fittings follow the student
// if a change of major moves their address to a different garden.
function address(state, suite) {
  let n = 0;
  for (const c of String(state.createdAt)) n = (Math.imul(31, n) + c.charCodeAt(0)) >>> 0;
  return roomAddress(suite, n % capacity(suite));
}

export function buildHousing({ scene, floors, colliders, boxes, spots, signs, rooms, places, lots }) {
  const templates = [];
  const lodges = new Map();
  const scan = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.027, 0.035), new THREE.MeshBasicMaterial({ color: 0xafffe7 }));
  scan.visible = false;
  scene.add(scan);
  for (const [i, lot] of lots.entries()) {
    const { x, y, z, id, face } = lot;
    const sign = face === 's' ? 1 : -1;
    const ry = sign === 1 ? 0 : Math.PI;
    const variant = i % 3;
    const tower = (templates[variant] ??= lodge(variant)).clone();
    tower.name = 'lodge-' + id;
    tower.rotation.y = ry;
    tower.position.set(x, y, z);
    scene.add(tower);
    const name = lodgeName(id);
    const plaque = createSign({ width: 3.26, height: 0.62 });
    plaque.write({ title: name }, { atOnce: true });
    plaque.group.position.set(x, y + 2.84, z + 4.35 * sign);
    plaque.group.rotation.y = ry;
    signs.push(plaque);

    const frameZ = z - sign;
    const base = { minX: x - 6.2, maxX: x + 6.2, minZ: frameZ - 5.22, maxZ: frameZ + 5.22 };
    colliders.push({ ...base, y0: y - 0.5, y1: y + STOREY - 0.1 },
      { x: x - 4.5 * sign, z: z + sign * 5, r: 0.95, y0: y - 0.3, y1: y + 2.95 },
      { x: x + 3.95 * sign, z: z + sign * 4.92, r: 0.52, y0: y - 0.3, y1: y + 1.55 });
    boxes.push({ ...base, minY: y - 0.5, maxY: y + STOREY * 9 });
    const key = 'housing:' + id;
    const door = { x, y, z: z + sign * 5.32, facing: ry + Math.PI };
    places[key] = door;
    // A faculty fellow is at home on the balcony even while the
    // department's professors are teaching. The register gives directions.
    const fellow = createPerson({ parent: scene, id: 'fellow:' + id, role: 'professor',
      x: x - 3.52 * sign, y: y + 2 * STOREY + 0.15, z: z + sign * 6.39,
      facing: ry + 0.63, chore: 'oversee' });
    fellow.setHidden(true);
    lodges.set(id, { door, tower, x, y, z: frameZ, sign, fellow });
    spots.push({ id: key, kind: 'housing', district: id, ...door, label: 'scan your eyes at ' + name, radius: 2.2 });
    spots.push({ id: 'faculty:' + id, kind: 'housing', faculty: true, district: id, label: 'read the faculty register',
      x: x - 4.5 * sign, y, z: z + sign * 6.48, radius: 1.62 });
  }

  // The campus copies its room list at build time. Keep one stable reference
  // for the active suite's camera bounds and the shared classroom light.
  const room = { id: 'residence', minY: Infinity, maxY: -Infinity, rise: true, dist: 3.4 };
  rooms.push(room);
  const lamp = { box: room };
  let active = null;
  let time = 0;

  function home(major) {
    const district = campusOfMajor(major) ?? 'commons';
    return { ...lodges.get(district).door, district, name: lodgeName(district) };
  }

  function closeRoom() {
    if (!active) return;
    const { suite, tower, walls, sight, spot, slab } = active;
    tower.visible = true;
    scene.remove(suite);
    suite.traverse(o => o.geometry?.dispose());
    const remove = (list, entry) => {
      const at = list.indexOf(entry);
      if (at !== -1) list.splice(at, 1);
    };
    for (const wall of walls) remove(colliders, wall);
    for (const guard of sight) remove(boxes, guard);
    remove(spots, spot);
    remove(floors.surfaces, slab);
    room.minY = Infinity;
    room.maxY = -Infinity;
    active = null;
  }

  function enter(state, district, type, move) {
    const def = SUITES[type];
    const { floor, label } = address(state, def);
    const { x, z, y: base, sign, tower } = lodges.get(district);
    const y = base + STOREY * floor;
    // The door at the bottom of the plan is opposite the window over the walk.
    const turn = -sign;
    const layout = layoutOf(type, state.housing?.layouts?.[type]);
    const suite = suiteInterior(def, layout);
    suite.position.set(x, y, z);
    suite.rotation.y = turn > 0 ? 0 : Math.PI;
    closeRoom();
    tower.visible = false;
    scene.add(suite);

    const X = def.w / 2, Z = def.d / 2;
    Object.assign(room, { minX: x - X, maxX: x + X, minZ: z - Z, maxZ: z + Z, minY: y - 0.1, maxY: y + STOREY, ceilY: y + 2.66 });
    const slab = floors.slab({ ...room, y });
    const walls = [], sight = [];
    const block = (u, v, w, d) => {
      const a = x + turn * u, b = z + turn * v;
      walls.push({ minX: a - w / 2, maxX: a + w / 2, minZ: b - d / 2, maxZ: b + d / 2, y0: y - 0.2, y1: y + STOREY });
    };
    for (const item of layout.items) {
      if (item.id === 'rug') continue;
      const { w, d } = footprint(item);
      block(item.x, item.z, w, d);
      if (DECOR[item.id].tall) sight.push({ ...walls.at(-1), minY: y, maxY: y + 2.16 });
    }
    // Resolve the walls last, including on the open window side.
    for (const s of [-1, 1]) {
      block(s * X, 0, 0.22, def.d + 1);
      block(0, s * Z, def.w + 1, 0.22);
    }
    colliders.push(...walls);
    boxes.push(...sight);
    const spawn = { x, y, z: z + turn * (Z - 1.66), facing: turn > 0 ? Math.PI : 0 };
    const spot = { ...spawn, id: 'my-room', kind: 'housing', district, radius: 15, label: 'decorate, study or go outside' };
    spots.push(spot);
    active = { district, type, suite, tower, slab, spot, walls, sight, layout, label };
    move(spawn);
  }

  async function act(spot, { move, toast, mark, guide }) {
    if (spot.faculty) {
      lodges.get(spot.district).fellow.nod();
      const residents = roomsOfCampus(spot.district).map(key => ROOMS[key]).filter(r => r.teacher?.name && HALLS[r.hall]);
      const next = await campusMenu({
        kicker: 'Faculty treehouse · ' + lodgeName(spot.district), title: 'Faculty in residence',
        body: 'The fellow on the balcony nods. “They live up here among the leaves. Which teaching hall shall I mark for you?”',
        choices: residents.map(({ teacher, hall }) => ({ id: hall, label: teacher.name, hint: HALLS[hall].name })),
      });
      if (next) guide(next);
      return;
    }
    // Keep the world builders usable without a browser or a loaded save.
    const { getState, save } = await import('../../state/state.js');
    const state = getState();
    const { district, name, ...door } = home(state.school?.major);
    const mine = spot.id === 'my-room';
    if (mine && active) {
      const { type, layout, label } = active;
      const action = await campusMenu({
        kicker: lodgeName(active.district) + ' · Wing ' + label, title: SUITES[type].name,
        choices: [
          { id: 'edit', label: 'Decorate my room', hint: 'Choose colours, add furnishings and move anything.' },
          { id: 'study', label: 'Study at home', hint: 'Homework, practice tests and study cards.' },
          { id: 'out', label: 'Return to the garden' },
        ], close: 'Stay here',
      });
      if (action === 'out') {
        const outside = lodges.get(active.district).door;
        closeRoom();
        move({ ...outside, facing: outside.facing - Math.PI });
      } else if (action === 'study') {
        const { openDesk } = await import('../../school/homeworkSheet.js');
        await openDesk({ where: 'home' });
      } else if (action === 'edit') {
        const { editRoom } = await import('../../ui/roomEditor.js');
        const next = await editRoom(type, layout);
        if (!next) return;
        state.housing.layouts[type] = next;
        save();
        // Return to the clear mat in case furniture moved under the player.
        enter(state, district, type, move);
        toast('Your room is ready.', 'gold');
      }
      return;
    }
    if (spot.district !== district) {
      const choice = await campusMenu({
        kicker: lodgeName(spot.district) + ' · Eye scan', title: 'Your room is at ' + name,
        body: 'This door opens for residents. You live close to your classes, and your belongings move with you when you change majors.',
        choices: [{ id: 'find', label: 'Mark my front door' }],
      });
      if (choice === 'find') mark(door, name);
      return;
    }
    const type = await campusMenu({
      kicker: 'Eye scan · Recognized', title: name,
      body: 'Twenty wings share each floor by magic. Your door opens into your own wing. Switch rooms whenever you like. Each keeps its own furniture.',
      choices: Object.entries(SUITES).map(([id, suite]) => ({
        id, label: suite.name + (state.housing?.type === id ? ' · Come home' : ''),
        hint: 'Wing ' + address(state, suite).label + '  ·  ' + suite.note,
      })),
    });
    if (!type) return;
    state.housing = { type, layouts: { ...state.housing?.layouts } };
    save();
    enter(state, district, type, move);
  }

  function update(dt, p) {
    time += dt;
    scan.visible = false;
    for (const { tower, fellow, door } of lodges.values()) {
      const dist = Math.hypot(door.x - p.x, door.z - p.z);
      const hide = !tower.visible || dist > 27;
      if (hide !== fellow.hidden) fellow.setHidden(hide);
      if (!hide) fellow.update(dt, { gaze: dist < 7 ? p : null, far: dist > 16 });
    }
    if (active) {
      // A journey away through the map can bypass the room's own exit.
      if (p.y < room.minY || p.y > room.maxY || p.x < room.minX || p.x > room.maxX || p.z < room.minZ || p.z > room.maxZ) {
        closeRoom();
      } else {
        // The room menu is available even from a corner boxed in by furniture.
        Object.assign(active.spot, { x: p.x, z: p.z });
        return;
      }
    }
    for (const { door, sign } of lodges.values()) {
      if (Math.abs(door.y - p.y) > 1.5 || Math.hypot(p.x - door.x, p.z - door.z) > 3.2) continue;
      scan.position.set(door.x, door.y + 1.52 + Math.sin(time * 4) * 0.23, door.z - sign * 1.05);
      scan.visible = true;
      break;
    }
  }

  return { home, lamp, act, update, capacity: lodges.size * perResidence, rects: [] };
}
