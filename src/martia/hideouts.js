import * as THREE from 'three';
import { artsOf } from '../state/paths.js';
import { person } from '../scene/martia/townfolk.js';
import { makeSpot } from '../scene/martia/meetingKit.js';
import { wizardRoom } from '../scene/martia/wizardRoom.js';
import { dragicRoom, mericRoom } from '../scene/martia/hiddenRooms.js';
import { residents, activity, greet } from './meetings.js';

const rooms = { wizard: wizardRoom, dragic: dragicRoom, meric: mericRoom };
const labels = {
  tower: 'open the clock tower door',
  seal: 'cast a spell at the brass seal',
  orrery: 'turn the stars', cauldron: 'mix a potion', chimes: 'play the glass chimes',
  mirror: 'try the shadow mirror', spring: 'change the current',
};
const exits = { wizard: 'return to Clock Square', dragic: 'return to the smithy', meric: 'return to Martia' };
const welcome = {
  wizard: 'Clock tower · Walk downstairs to the basement.',
  dragic: 'The Black Glass · The Dragics have been expecting you.',
  meric: 'The Stillwater · Jump to float. Press V to return to Martia.',
};
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const facing = Math.PI;

// Use the same coordinate frame as the lowlands. The realm boundary still
// applies, but none of the street's colliders, sights or people can intrude.
function furnish(id, center, ctx) {
  const room = rooms[id](ctx);
  const groundAt = (x, z) => room.floorAt?.(z - center.z) ?? 0;
  const scene = new THREE.Scene();
  scene.name = 'martia-' + id;
  const [sky, earth, key, strength] = {
    wizard: [0xffe5b5, 0xcb6954, 0xffde9d, 1.5],
    dragic: [0xbaa3ff, 0x643f8a, 0xf6d1ff, 1.3],
    meric: [0xccffff, 0x8dcee0, 0xffefc5, 2.1],
  }[id];
  scene.background = new THREE.Color(room.sky ?? 0x140e1a);
  scene.fog = room.fog ?? null;
  const light = new THREE.DirectionalLight(key, strength);
  light.position.set(center.x + 7, 15, center.z + 6);
  light.target.position.set(center.x, 0, center.z - 3);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, far: 55 });
  light.shadow.normalBias = 0.025;
  light.shadow.bias = -0.0005;
  scene.add(room.group, new THREE.HemisphereLight(sky, earth, 1.45), light, light.target);
  room.group.position.set(center.x, 0, center.z);
  const world = (p) => ({ facing, ...p, x: p.x + center.x, z: p.z + center.z });
  const actors = {};
  const targets = [];
  // Contact shadows stay visible in the glow from the lamps and the spring.
  const footprint = new THREE.PlaneGeometry(1.55, 1.2).rotateX(-Math.PI / 2);
  const shade = new THREE.MeshBasicMaterial({
    color: 0x150d1b, map: makeSpot(), transparent: true, opacity: .73, depthWrite: false,
  });
  function shadowAt(p) {
    const shadow = new THREE.Mesh(footprint, shade);
    shadow.position.set(p.x, groundAt(p.x, p.z) + .045, p.z);
    scene.add(shadow);
    return shadow;
  }
  const underfoot = shadowAt(world(room.spawn));
  for (const [key, point] of Object.entries(room.points)) {
    const at = world(point);
    const row = residents[key];
    if (row) {
      shadowAt(at);
      actors[key] = person('diner', {
        at, parent: scene, seed: row.seed, chore: row.chore, phase: row.seed % 10 / 10,
        look: { order: id, woman: row.woman, gown: row.coat, tunic: row.coat, hood: row.hood,
          head: 'hood', headdress: 'hood', cape: true, hair: row.hair },
      });
    }
    const label = row ? 'talk to ' + row.name : key === 'exit' ? exits[id] : labels[key];
    targets.push({ ...at, y: groundAt(at.x, at.z), id: key, label, hideout: true, martia: true, radius: row ? 2.45 : 2.1 });
  }
  const colliders = [];
  const boxes = [];
  function rebuild() {
    colliders.length = boxes.length = 0;
    for (const { x0, x1, z0, z1, height } of room.walls) {
      const c = { minX: x0 + center.x, maxX: x1 + center.x, minZ: z0 + center.z, maxZ: z1 + center.z };
      colliders.push(c);
      if (id !== 'meric') boxes.push(new THREE.Box3(
        new THREE.Vector3(c.minX, -1, c.minZ), new THREE.Vector3(c.maxX, height ?? 10, c.maxZ)));
    }
    for (const p of Object.values(actors)) colliders.push({ x: p.x, z: p.z, r: 0.24 });
  }
  rebuild();
  const ray = new THREE.Ray(), hit = new THREE.Vector3();
  function sight(x, y, z, dx, dy, dz, length) {
    ray.origin.set(x, y, z);
    ray.direction.set(dx, dy, dz);
    for (const b of boxes) if (ray.intersectBox(b, hit)) length = Math.min(length, hit.distanceTo(ray.origin));
    if (dy > 0 && id !== 'meric') length = Math.min(length, ((id === 'wizard' && z > center.z ? 5.6 : 8) - y) / dy);
    return Math.max(0, length);
  }
  return {
    ...room, id, scene, actors, targets, sight, groundAt, colliders, spawn: world(room.spawn), center,
    update(dt) {
      const p = ctx.player.pos;
      const floor = groundAt(p.x, p.z);
      underfoot.position.set(p.x, floor + .045, p.z);
      underfoot.scale.setScalar(1 / (1 + .45 * Math.max(0, p.y - floor)));
      room.update(dt);
    },
    unlock() { room.open(); rebuild(); this.opened = true; },
    release() {
      for (const p of Object.values(actors)) p.dispose();
      footprint.dispose();
      shade.map.dispose();
      shade.dispose();
      room.dispose?.();
      light.shadow.dispose();
    },
  };
}

export function createHideouts(ctx, camera, occupied) {
  const { city, player, orbitCam, sfx } = ctx;
  const clock = city.sites?.strip?.places?.clock;
  const door = clock && { id: 'tower', hideout: true, martia: true, label: labels.tower,
    x: clock.x + 3.6 * Math.sin(clock.facing), z: clock.z + 3.6 * Math.cos(clock.facing),
    facing: clock.facing };
  let room = null, before = null, changing = false, hinted = false;
  const learned = (art) => !!ctx.state.getState()?.training?.learned?.[art.id];
  const knows = (path) => artsOf(path).find(learned);
  const ready = () => !changing && player.mode === 'normal' && !player.airborne && !player.jumpIn && !player.riding && !player.haul && !player.shaped;
  function nearest() {
    const p = player.pos;
    if (changing) return null;
    if (!room) return door && distance(p, door) < 1.9 ? door : null;
    let best = null, near = Infinity;
    for (const t of room.targets) {
      if (t.id === 'seal' && room.opened) continue;
      const d = distance(p, t);
      if (d < t.radius && d < near) { best = t; near = d; }
    }
    return best;
  }

  function restore() {
    if (!room) return;
    const old = room;
    room = null;
    before.parent.add(player.mesh.group);
    player.groundAt = before.ground;
    player.gravityScale = before.gravity;
    player.peaceful = before.peaceful;
    ctx.moveTo(before.mark);
    camera?.(null);
    const { yaw, pitch, dist } = before.view;
    orbitCam.setView(yaw, pitch, dist);
    before = null;
    old.release();
  }

  async function change(id, back) {
    changing = true;
    try {
      if (!await ctx.fade(0.72)) return;
      if (!id) return restore();
      const next = furnish(id, clock, ctx);
      before = { parent: player.mesh.group.parent, ground: player.groundAt, gravity: player.gravityScale,
        peaceful: player.peaceful, mark: back, view: orbitCam.getView() };
      room = next;
      room.scene.add(player.mesh.group);
      player.groundAt = room.groundAt;
      player.gravityScale = id === 'meric' ? 0.34 : 1;
      player.peaceful = true;
      ctx.moveTo(room.spawn);
      camera?.(room);
      orbitCam.setView(0, id === 'wizard' ? .4 : .16, id === 'meric' ? 5.6 : 3.5);
      ctx.toast(welcome[id], 'gold');
    } catch (e) {
      restore();
      console.error('Martia room transition', e);
      ctx.toast('The way is closed. You are back in Martia.', '');
    } finally {
      changing = false;
    }
  }

  function castAtSeal(art) {
    if (room?.id !== 'wizard' || room.opened || room.casting || !ready()) return false;
    const seal = room.targets.find(t => t.id === 'seal');
    if (distance(player.pos, seal) > 5 || Math.abs(player.pos.x - seal.x) > 2.6) return false;
    if (!art || art.path !== 'wizard' || !learned(art)) {
      ctx.toast('The seal needs a wizard spell. Dame Idonea teaches Firebolt.', '');
      return true;
    }
    const here = room;
    here.casting = true;
    player.faceToward(seal.x, seal.z - 0.5);
    player.startArt({ anim: 'palm', time: 0.7 });
    room.cast(player.pos.x - clock.x, player.pos.z - clock.z);
    sfx.art('cast', 0.9);
    ctx.later(0.51, () => {
      if (room !== here) return;
      here.unlock();
      sfx.strike(0.55);
      ctx.toast('The hands stop. Walk through the wall.', 'gold');
    });
    return true;
  }

  function veil() {
    if (!clock || !ready()) return false;
    if (room && room.id !== 'meric') return false;
    if (!room && (!city.holds(player.pos.x, player.pos.z) || occupied() || ctx.seated())) return false;
    if (!room && !knows('meric')) {
      ctx.toast('Learn a Meric spell from Elder Oswin to cross the veil.', '');
      return false;
    }
    player.startArt({ anim: 'raise', time: 0.68 });
    sfx.art('cast', 0.9);
    change(room ? null : 'meric', { x: player.pos.x, z: player.pos.z, facing: player.facing });
    return true;
  }

  function interact(a) {
    if (!ready() || a !== nearest()) return false;
    if (a.id === 'tower') {
      if (occupied()) return false;
      sfx.creak();
      change('wizard', door);
    } else if (a.id === 'exit') {
      if (room.id === 'meric') return veil();
      change(null);
    } else if (a.id === 'seal') return castAtSeal(knows('wizard'));
    else if (room.actors[a.id]) greet(ctx, room, a.id);
    else activity(ctx, room, a);
    return true;
  }

  return {
    get room() { return room; },
    hint() {
      if (hinted || ctx.quiet || !clock || !ready()) return;
      hinted = true;
      if (knows('meric')) ctx.toast('Meric spell · Press V on foot in Martia to cross the veil.', 'gold');
    },
    fromForge(mark) {
      if (room || !clock || !ready()) return false;
      change('dragic', mark);
      return true;
    },
    abort() { restore(); },
    interact, nearest, veil, castAtSeal,
    update(dt) {
      room.update(dt);
      for (const p of Object.values(room.actors)) p.update(dt, player.pos);
    },
  };
}
