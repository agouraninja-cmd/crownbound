import * as THREE from 'three';
import { bake, mesh } from '../meshUtils.js';
import { wardrobeReady, dress } from '../../folk/wardrobe.js';
import { finishFigure, tailor } from './folkSurface.js';
import { lampLit } from './lamplight.js';
import { CROWD } from './crowd.js';
import { makeSpot } from './meetingKit.js';

const kit = lampLit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .68 }));
const brass = 0xc8994c;
const tau = 2 * Math.PI;

function joint(parent, x = 0, y = 0, z = 0) {
  const o = new THREE.Group();
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}

// Keep what the walker was carrying and wearing even when the distance
// changes. The basket, bread, goggles or livery cost at most one extra draw.
function luggage(r, l) {
  let g;
  if (l.carry === 'basket') {
    g = joint(r.arms[0].fore, -.046, -.34, 0);
    g.add(mesh(new THREE.CylinderGeometry(.134, .092, .14, 18), 0xa0743b));
    for (let i = -3; i <= 3; i++) {
      g.add(mesh(new THREE.TorusGeometry(.116+i*.0069, .006, 5, 20), i%2 ? 0xac8149 : 0xc69b61, { y: i*.022, rx: Math.PI/2 }));
    }
    g.add(mesh(new THREE.TorusGeometry(.124, .009, 6, 14, Math.PI), 0x855a30, { y: .06, ry: Math.PI/2 }));
    for (let i = 0; i < 6; i++) {
      g.add(mesh(new THREE.SphereGeometry(.041, 9, 6), i%3 ? l.fill : 0x93983a,
        { x: Math.cos(i)*.074, y: .066+.013*Math.cos(i*4), z: Math.sin(i)*.074 }));
    }
  } else if (l.carry === 'loaf') {
    g = joint(r.chest, .158, .112, .128);
    const loaf = mesh(new THREE.SphereGeometry(.076, 16, 10), 0xbf7636);
    loaf.scale.set(.9, 1, 2.35);
    g.add(loaf);
    for (let i = -1; i <= 1; i++) {
      const cut = mesh(new THREE.SphereGeometry(.015, 8, 5), 0xe8bd78, { y: .066 - Math.abs(i)*.007, z: i*.06, ry: -.5 });
      cut.scale.x = 2.8;
      g.add(cut);
    }
  } else if (l.goggles) {
    g = joint(r.head, 0, .192);
    g.add(mesh(new THREE.TorusGeometry(.113, .009, 6, 28), 0x56311c, { rx: Math.PI/2-.2 }));
    for (const x of [-.04, .04]) {
      g.add(mesh(new THREE.TorusGeometry(.03, .007, 7, 16), brass, { x, y: .024, z: .104, rx: -.39 }));
      g.add(mesh(new THREE.CylinderGeometry(.029, .029, .012, 16), 0x27474b, { x, y: .024, z: .104, rx: Math.PI/2-.39 }));
    }
  } else if (l.charge) {
    g = joint(r.chest, 0, .204, .137);
    for (const s of [-1, 1]) {
      const bar = l.charge === 'bars';
      g.add(mesh(new THREE.BoxGeometry(bar ? .18 : .115, .032, .007), l.chargeColor,
        { x: bar ? 0 : s*.043, y: bar ? s*.043 : 0, rz: bar ? 0 : -s*.67, ry: bar ? 0 : s*.28 }));
    }
  }
  if (!g) return null;
  bake(g);
  g.children[0].material = kit;
  return g.children[0];
}

// Use just the wardrobe's joints. Building the full, seated workstation rig
// and all its tools for someone drifting past the player would hitch the frame.
function passerby(w) {
  const l = w.look, f = l.woman, child = l.kind === 'child';
  const hip = f ? .74 : .78;
  const group = new THREE.Group();
  group.name = 'street:' + w.id;
  const body = joint(group, 0, hip);
  const chest = joint(body, 0, f ? .10 : .11);
  const head = joint(chest, 0, f ? .44 : .45);
  const eyes = joint(head), mouth = joint(head);
  const arms = [-1, 1].map(s => {
    const upper = joint(chest, s*.2, f ? .33 : .35);
    return { upper, fore: joint(upper, 0, f ? -.20 : -.23) };
  });
  const r = { group, body, chest, head, eyes, mouth, arms, cloth: { color: new THREE.Color() } };
  const half = (hip - .05)/2;
  if (f) {
    r.skirtUpper = joint(body);
    r.skirtLower = joint(r.skirtUpper, 0, -half);
    r.feet = [-1, 1].map(s => joint(group, s*.078, .05, .09));
  } else {
    r.legs = [-1, 1].map(s => {
      const thigh = joint(body, s*.085);
      const shin = joint(thigh, 0, -half);
      return { thigh, shin, foot: joint(shin, 0, -half) };
    });
  }
  dress(r, {
    seed: w.id, child, skin: l.skin, hair: l.hair, beard: l.hair,
    chin: w.id % 4 ? 'none' : 'short', plait: !!(w.id % 3),
    head: l.head, headdress: l.head, hood: l.headColor, straw: 0xc8a466,
    tunic: l.cloth, gown: f ? l.cloth : null, sleeve: l.sleeve, trade: l.kind,
    apron: l.apron, linen: l.apron || l.headColor || 0xebddc4, belt: 0x694425,
    hose: l.hose, shoe: l.shoe, unarmed: !l.belt,
    tailor(geometry, ...args) {
      // Keep the height and hip of the distant silhouette. Extend each
      // leg between the ankle and belt. The boots retain their size.
      const p = geometry.attributes.position, base = f ? .53 : .60;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        p.setY(i, y + (hip-base)*THREE.MathUtils.clamp((y-.08)/(base-.08), 0, 1));
      }
      tailor(geometry, ...args);
    },
  });
  const skin = group.getObjectByName('Blender NPC');
  finishFigure(skin);
  skin.raycast = () => {};
  const parcel = luggage(r, l);
  group.scale.setScalar(l.k);

  // Foot placement follows the lane simulation's stride. Solve the knee in
  // the walking plane, leaving the stance sole level until the toe lifts.
  function pose(t) {
    const phase = (w.walked / (2*w.rig.step) + w.phase0) % 1;
    const step = w.stride * w.rig.step / l.k;
    const swing = Math.cos(tau * phase) * w.stride;
    const stance = (.5 - (2*phase % 1))*step;
    const drop = Math.sqrt(4*half*half - stance*stance) - .005;
    const breath = Math.sin(t*1.75 + w.id);
    group.position.set(w.x, 0, w.z);
    group.rotation.y = w.yaw;
    body.position.y = drop+.05;
    chest.rotation.set(.046 + .008*breath, -.09*swing, .021*Math.sin(phase*tau), 'YXZ');
    head.rotation.set(-.038 + .024*breath, w.glance + .06*swing + .055*Math.cos(t*.89+w.id), 0, 'YXZ');
    eyes.scale.y = 1 - .93*Math.max(0, Math.cos(t*(1.3+w.phase0*.58)+w.id))**300;
    if (f) {
      r.skirtUpper.rotation.set(-.046, .085*swing, .027*swing);
      r.skirtLower.rotation.set(.054+.039*swing, .02*swing, -.024*swing);
      r.skirtLower.scale.y = (drop-half)/half;
    }
    for (let i = 0; i < 2; i++) {
      const u = (2*phase + i) % 2;
      const z = (u < 1 ? .5-u : -.5*Math.cos(Math.PI*(u-1))) * step;
      const lift = u < 1 ? 0 : .105*Math.sin(Math.PI*(u-1))*w.stride;
      if (f) {
        r.feet[i].position.y = .05 + lift*.6;
        r.feet[i].position.z = z;
      } else {
        const { thigh, shin, foot } = r.legs[i];
        const h = drop - lift;
        const bend = Math.acos(Math.min(1, Math.hypot(h, z)/(2*half)));
        thigh.rotation.x = -Math.atan2(z, h) - bend;
        shin.rotation.x = 2*bend;
        foot.rotation.x = -thigh.rotation.x - shin.rotation.x + lift;
      }
      const sign = i ? 1 : -1;
      const carried = i ? l.carry === 'loaf' : l.carry === 'basket';
      const arm = arms[i];
      arm.upper.rotation.set(carried ? .05 : .09 - sign*.32*swing, 0, sign*(carried ? .21 : .075));
      arm.fore.rotation.set(carried ? (i ? -1.56 : -.20) : -.22 - sign*.06*swing, carried && i ? -.66 : 0, 0, 'YXZ');
    }
  }
  return {
    group, pose, calls: parcel ? 2 : 1,
    triangles: (skin.geometry.index.count + (parcel?.geometry.attributes.position.count || 0))/3,
    dispose() {
      group.removeFromParent();
      skin.skeleton.dispose();
      skin.geometry.dispose();
      parcel?.geometry.dispose();
    },
  };
}

export const MAX_NEARBY_WALKERS = 16;

// Always take the nearest walkers, with a buffer at the boundary to avoid
// changing outfits repeatedly. Keep only these few rigs and build one per
// frame when a teleport or a new street brings several people into range.
export function streetFolk() {
  if (!wardrobeReady()) return null;
  const people = new Map(), near = [];
  // One draw anchors the walkers to the cobbles even in an arcade or at night.
  const floor = new THREE.PlaneGeometry(1.56, 1.3).rotateX(-Math.PI / 2);
  const shade = new THREE.MeshBasicMaterial({
    map: makeSpot(), color: 0x1c1715, transparent: true, opacity: .74, depthWrite: false,
  });
  const shadows = new THREE.InstancedMesh(floor, shade, CROWD.MAX);
  shadows.name = 'street-shadows';
  shadows.frustumCulled = false;
  shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const step = new THREE.Matrix4();
  let time = 0;
  const distance = w => w.dist - (w.detailed ? 2 : 0);
  return {
    calls: 0, triangles: 0,
    update(parent, slots, shown, dt, supported) {
      time += dt;
      near.length = 0;
      shadows.count = 0;
      if (supported) {
        for (let k = 0; k < shown; k++) {
          const w = slots[k];
          if (distance(w) < 26) near.push(w);
          if (w.dist >= 35) continue;
          const s = w.look.k * Math.min(1, (35 - w.dist) / 5);
          shadows.setMatrixAt(shadows.count++, step.makeScale(s, 1, s).setPosition(w.x, .058, w.z));
        }
        near.sort((a, b) => distance(a) - distance(b));
        if (near.length > MAX_NEARBY_WALKERS) near.length = MAX_NEARBY_WALKERS;
      }
      for (const [w, actor] of people) {
        if (!near.includes(w)) {
          actor.dispose();
          people.delete(w);
          w.detailed = false;
        }
      }
      const next = near.find(w => !w.detailed);
      if (next) {
        const actor = passerby(next);
        parent.add(actor.group);
        people.set(next, actor);
        next.detailed = true;
      }
      if (shadows.count) {
        if (!shadows.parent) parent.add(shadows);
        shadows.instanceMatrix.needsUpdate = true;
      } else shadows.removeFromParent();
      this.calls = shadows.count ? 1 : 0;
      this.triangles = shadows.count * 2;
      for (const actor of people.values()) {
        actor.pose(time);
        this.calls += actor.calls;
        this.triangles += actor.triangles;
      }
    },
    dispose() {
      shadows.removeFromParent();
      shadows.dispose();
      floor.dispose();
      shade.map.dispose();
      shade.dispose();
      for (const actor of people.values()) actor.dispose();
      people.clear();
    },
  };
}
