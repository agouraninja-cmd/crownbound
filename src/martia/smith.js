import * as THREE from 'three';
import { person, walker } from '../scene/martia/townfolk.js';
import { smithSeal } from '../scene/martia/smithSeal.js';
import { MAN } from '../folk/man.js';
import { artById } from '../state/paths.js';
import { makeRng, mesh, bakeDeep } from '../scene/meshUtils.js';
import { PALETTE } from '../scene/martia/faces.js';
import { bardingModel } from '../scene/horse.js';
import * as GEAR from '../state/gear.js';
import { buyGear, wearGear, putByGear, reforge, sharpen, mend, outfitShare } from '../state/state.js';
import { DATA, fill } from './data/smith.js';
import { lineFor } from './data/hours.js';

// THE SMITH — what happens at the smithy on the Strip's east side: the district `smith` of the site `smithy`.
// Owner: SMITHY (with src/scene/martia/sites/smithy.js, src/martia/data/smith.js and src/ui/smith.js). LAZY: reached
// only through the Martia chunk (martia.js DISTRICT_TABLE row { id: 'smith', site: 'smithy', create: createSmith,
// commands: COMMANDS }).
//
//   createSmith(ctx) → { id: 'smith', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                        vet(section), busy(), dispose(),
//                        — for the panel (src/ui/smith.js) and the benches —
//                        view() → the panel's whole reading (below), buy(slot, mat), wear(id), putBy(slot),
//                        reforge(id, mat), mend() → { ok, text, style } each,
//                        — for the test world's row —
//                        travel() → the forge's mark | null, give(slot, mat), dull(), dent(), won() → { ok, text } }
//   COMMANDS          the test world's ONE row: `smith` — smith go | give <slot> <material> | dull | dent | won
//   ownedPiece(state, slot, mat) → { id, worn, peddler? } | null   does he own that piece already (R32: never sold
//                     twice, by Buy or re-forge) — a row of his, or his old blade of a form he owns (soft steel,
//                     while no row of its slot exists: gear.js oldBlade)
//
// It reads its site ONLY through ctx.city.sites.smithy (WORLD): its marks (forge), places (smith, apprentice, mind,
// anvil, post, form, stone, seal, touch, sealWalk), spots (forge, grindstone, smith-seal) and rect. Without that site (a bench's fixture city) it is a
// district that does nothing and answers no spot.
//
// WHAT HE DOES HERE
//   THE FORGE (spot 'forge', E): by day the smith Garrick — a first-meeting line (ctx.state.meet('martia:smith-
//     smith')), then a word on his Athleticism (ctx.facts().stats.ath: kind when it is low) or, later in the same
//     visit, a shorter greeting; replies "Show me your work." (the panel opens after the talk: ctx.openPanel('smith')),
//     "Where can I test a blade?" (the yard's line) and "Not now.". From DATA.hours.abedFrom to .abedTo the smith is
//     abed and the apprentice Kip minds the forge and the SAME panel (nothing is ever shut; the spot's label says
//     whom he talks to).
//   THE PANEL (src/ui/smith.js draws view()): every price, damage, share and gate is GEAR's (src/state/gear.js);
//     every purchase is one of state.js's mutators (RULINGS R4: this file and src/ui/smith.js alone among the
//     districts import state.js), each of which saves and tells 'gear' itself. Nothing here writes the save's gear.
//   THE GRINDSTONE (spot 'grindstone', E): refused at once, with the reason, for no blade in hand, an edge already
//     keen, or too few coins (gear.js canSharpen — the very rule state.js sharpen() asks). Else a 3-second act: the
//     stone turns, sparks fly, the steel rings; ONLY as the 3 seconds end is state.js sharpen(slot) called (coins
//     and the edge in ONE call). Stepping more than DATA.grind.leave from where he began, or any abort (a deed's
//     sheet, his leaving the ground, a reload), cuts it short: nothing was taken, nothing is given back.
//   THE TEST POST (the yard's pell; not a spot): one target of the Ascension's (ctx.ascent.addTarget, hostile
//     false: no wear), struck by a plain swing and by an art alike; it rocks on the pells' own spring and thuds.
//     It pays nothing, ever. The NUMBER over it is the Ascension's own (ascent.js: every non-spar target struck shows
//     its damage), so this file draws none (a second would double it).
// WHAT MOVES (RULINGS R21), built here in ctx.city.live (WORLD) at the site's places and taken out in dispose():
//   the grindstone's stone (turning while he grinds), the test post on its pivot, the barding on the horse-form (one
//   of DATA.form.shows by the day of ctx.clock(): horse.js bardingModel) and ONE cloud of sparks (no light): off the
//   anvil at each blow of the smith's hammer, off the stone while he grinds (to the side, past his body: R37). All of it shown within DATA.show.near
//   of the site and hidden beyond .far.
// PEOPLE (RULINGS R22: two): the smith (chore 'hammer' at the anvil; p.hit 'clang' — sparks, and the ring heard
//   within DATA.anvil.heard) and the apprentice (chore 'bellows' at the forge's bellows by day; abed hours, 'sweep'
//   where he minds the forge). Made lazily with townfolk.person under ctx.city.live, stepped and shown only while
//   he is within DATA.figures.within of the site; the smith is hidden while abed.
// CALL-OUT: by day, at most ONE a visit (a visit ends beyond DATA.figures.within): the smith's DATA.words.hail through
//   ctx.hail when he first comes within DATA.hail.within of the smith. Never under ctx.quiet.
// STATE: the section is always {} (nothing of the smithy is kept: a purchase is whole the moment it is made, and the
//   grindstone takes nothing until its end); vet accepts only an empty plain object.
// Time: dt only (no setTimeout, no Date.now, no Math.random); chance: makeRng on seeds of names of the smithy's own.

const SITE = 'smithy';
const BLADES = ['sword', 'mace'];
const P = DATA.panel;
const W = DATA.words;

// a seed from a string (FNV-1a): chance of the smithy's own, never drawn from another stream
function seedOf(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
// the distance from a point to a WORLD turned rect (0 inside)
function gapTo(r, x, z) {
  const dx = x - r.x;
  const dz = z - r.z;
  const a = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
  const b = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
  return Math.hypot(Math.max(0, a), Math.max(0, b));
}
const pct = (k) => `${Math.round(k * 100)}%`;
const num = (n) => String(Math.round(n * 10) / 10);
const dayNumber = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const abed = (d) => !!d && (d.getHours() >= DATA.hours.abedFrom || d.getHours() < DATA.hours.abedTo);

// a piece's name ('a bronze sword', 'an aluminum sword', 'chain mail armor') and its title ('Sword of bronze')
export function pieceName(slot, mat) {
  const m = GEAR.materialById(mat);
  return m ? fill(P.piece[slot] ?? '{m}', { m: m.name }).replace(/^a (?=[aeiou])/i, 'an ') : '';
}
// the piece after "Your": its name without the article ("Your bronze sword", never "Your a bronze sword")
export function ownName(slot, mat) {
  return pieceName(slot, mat).replace(/^an? /, '');
}
export function pieceTitle(slot, mat) {
  const m = GEAR.materialById(mat);
  return m ? fill(P.pieceCap[slot] ?? '{m}', { m: m.name }) : '';
}
// a refusal of GEAR's (or 'owned', the panel's own) in plain words
export function whyText(r) {
  const why = r?.why ?? 'unknown';
  const line = DATA.told.why[why] ?? DATA.told.why.unknown;
  const mat = r?.mat ? GEAR.materialById(r.mat)?.name : undefined;
  return fill(line, { price: r?.price, have: r?.have, need: r?.need, mat });
}
// a state with only this one piece worn (for "what it does" in GEAR's own functions)
const alone = (s, slot, mat, extra = {}) => ({ ...s, gear: { items: [{ id: 'v', slot, mat, ...extra }], worn: { [slot]: 'v' } } });

// Does he own a piece of this slot and metal already? → { id, worn, peddler? } | null. A row of his (never a won
// one: won pieces are never sold), or HIS OLD BLADE: a metal form he owns (shop.owned) with no row of its slot at
// all is soft steel (gear.js oldBlade, gearRows' virtual row), so a soft-steel blade of it is his already — its id
// is the form's own ('sword' | 'mace'), worn. Once any row of that slot is written the old blade is either a row of
// his (keepOldBlade) or gone (re-forged), never a blade that comes back (the review's economy-1, RULINGS R43).
// RULINGS R32: the panel never sells him a second of the same slot and metal, by Buy or by a re-forge.
export function ownedPiece(s, slot, mat) {
  const items = Array.isArray(s?.gear?.items) ? s.gear.items : [];
  const row = items.find((r) => r && r.slot === slot && r.mat === mat && !r.won);
  if (row) return { id: row.id, worn: s.gear?.worn?.[slot] === row.id };
  if (mat === 'soft-steel' && GEAR.oldBlade(s, slot)) return { id: slot, worn: true, peddler: true };
  return null;
}

export function createSmith(ctx) {
  const site = ctx.city?.sites?.[SITE] ?? null;
  const places = site?.places ?? {};
  const spots = new Map((site?.spots ?? []).map((s) => [s.id, s]));
  const ground = site?.rect ?? null;
  const groundGap = (x, z) => (ground ? gapTo(ground, x, z) : Infinity);

  // ---------------------------------------------------------------- where he is
  function him() {
    const p = ctx.player?.pos;
    return p && Number.isFinite(p.x) && Number.isFinite(p.z) ? p : null;
  }
  function readClock() {
    try {
      const d = ctx.clock?.();
      return d && typeof d.getTime === 'function' && Number.isFinite(d.getTime()) ? d : null;
    } catch {
      return null;
    }
  }

  // ---------------------------------------------------------------- what moves (built at the first update)
  let things = null; // { group, stone, wheel, pivot, sparks, barding, bardingMat, day, materials, geos }
  const rng = makeRng(seedOf('smith-sparks'));
  const sparkList = []; // { x, y, z, vx, vy, vz, life }
  function build() {
    const group = new THREE.Group();
    group.name = 'smith-live';
    const geos = [];
    const materials = [];
    // the grindstone's stone on its axle (local x), facing the man at it (+z)
    let stone = null;
    let wheel = null;
    if (places.stone) {
      stone = new THREE.Group();
      stone.name = 'smith-grindstone';
      stone.position.set(places.stone.x, places.stone.y, places.stone.z);
      stone.rotation.y = places.stone.facing;
      const geo = new THREE.CylinderGeometry(places.stone.r, places.stone.r, places.stone.w, 14);
      geo.rotateZ(Math.PI / 2);
      const mat = new THREE.MeshLambertMaterial({ color: PALETTE.plinth, flatShading: true });
      geos.push(geo);
      materials.push(mat);
      wheel = new THREE.Mesh(geo, mat);
      wheel.castShadow = true;
      wheel.receiveShadow = true;
      stone.add(wheel);
      group.add(stone);
    }
    // the test post on its pivot (rocked about the world's x and z, as the pells are)
    let pivot = null;
    if (places.post) {
      pivot = new THREE.Group();
      pivot.name = 'smith-test-post';
      pivot.position.set(places.post.x, 0, places.post.z);
      // the shield on the post's face is turned toward the yard's mark (where he comes up to it), in the post's frame
      const mk = site?.marks?.yard;
      const face = mk ? Math.atan2(mk.x - places.post.x, mk.z - places.post.z) - (places.post.facing ?? 0) : 0;
      const body = postModel(places.post.top, face);
      body.rotation.y = places.post.facing ?? 0;
      pivot.add(body);
      bakeDeep(pivot);
      pivot.traverse((o) => {
        if (o.isMesh) geos.push(o.geometry);
      });
      group.add(pivot);
    }
    // the one cloud of sparks
    const max = DATA.sparks.max;
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage));
    sGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage));
    sGeo.setDrawRange(0, 0);
    const sMat = new THREE.PointsMaterial({ size: DATA.sparks.size, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    geos.push(sGeo);
    materials.push(sMat);
    const sparks = new THREE.Points(sGeo, sMat);
    sparks.name = 'smith-sparks';
    sparks.frustumCulled = false;
    sparks.visible = false; // R37 (a): drawn only while a spark flies (three.js counts a call of nothing)
    group.add(sparks);
    ctx.city.live.add(group);
    things = { group, stone, wheel, pivot, sparks, barding: null, bardingMat: null, day: null, geos, materials, shown: true };
    if (places.seal) things.seal = smithSeal(group, places.seal, geos, materials);
  }
  // the barding on the horse-form: one of DATA.form.shows by the day (its geometry alone is freed: the material is
  // the baked props' shared one)
  function dressForm(now) {
    if (!things || !places.form || !now) return;
    const day = dayNumber(now);
    if (day === things.day) return;
    things.day = day;
    const shows = DATA.form.shows;
    const mat = shows[((day % shows.length) + shows.length) % shows.length];
    if (things.barding) {
      things.group.remove(things.barding);
      things.barding.traverse((o) => o.isMesh && o.geometry.dispose());
      things.barding = null;
    }
    const b = bardingModel(mat, { cloth: DATA.form.cloth });
    if (!b) return;
    b.name = 'smith-form-barding';
    b.position.set(places.form.x, 0, places.form.z);
    b.rotation.y = places.form.facing;
    things.group.add(b);
    things.barding = b;
    things.bardingMat = mat;
  }

  // sparks: n of them from (x, y, z), thrown about the WORLD direction (dx, dz) with `up`
  function emit(n, x, y, z, dx, dz, spread, up) {
    for (let i = 0; i < n; i++) {
      if (sparkList.length >= DATA.sparks.max) sparkList.shift();
      const a = (rng() - 0.5) * spread;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const v = DATA.sparks.speed * (0.45 + rng() * 0.75);
      sparkList.push({ x, y, z, vx: (dx * c - dz * s) * v, vy: up * (0.4 + rng()) * DATA.sparks.speed, vz: (dx * s + dz * c) * v, life: DATA.sparks.life * (0.6 + rng() * 0.6) });
    }
  }
  function stepSparks(dt) {
    for (let i = sparkList.length - 1; i >= 0; i--) {
      const k = sparkList[i];
      k.life -= dt;
      if (k.life <= 0 || k.y < 0.02) {
        sparkList.splice(i, 1);
        continue;
      }
      k.vy -= DATA.sparks.fall * dt;
      k.x += k.vx * dt;
      k.y += k.vy * dt;
      k.z += k.vz * dt;
    }
    if (!things) return;
    const geo = things.sparks.geometry;
    const pos = geo.attributes.position.array;
    const col = geo.attributes.color.array;
    sparkList.forEach((k, i) => {
      const f = Math.min(1, k.life / DATA.sparks.life);
      pos[i * 3] = k.x;
      pos[i * 3 + 1] = k.y;
      pos[i * 3 + 2] = k.z;
      col[i * 3] = f;
      col[i * 3 + 1] = 0.62 * f;
      col[i * 3 + 2] = 0.22 * f;
    });
    geo.setDrawRange(0, sparkList.length);
    things.sparks.visible = sparkList.length > 0;
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  }

  // ---------------------------------------------------------------- the test post (one target of the Ascension's)
  const spring = { velX: 0, velZ: 0 };
  let struck = 0;
  let lastDamage = null;
  let removeTarget = null;
  const target = places.post
    ? {
        x: places.post.x,
        z: places.post.z,
        r: places.post.r,
        top: places.post.top,
        kind: 'post',
        alive: true, // (oak: it stands whatever is done to it)
        hostile: false, // (what keeps GEAR's wear off it)
        hit(damage, fromX, fromZ) {
          // it rocks away from the blow, harder for a harder one (the pells' own spring)
          const dx = target.x - fromX;
          const dz = target.z - fromZ;
          const d = Math.hypot(dx, dz) || 1;
          const k = Math.min(DATA.post.kickMax, DATA.post.kick + (Number(damage) || 0) * DATA.post.kickPer);
          spring.velX += (dz / d) * k;
          spring.velZ += -(dx / d) * k;
          struck++;
          lastDamage = Number(damage) || 0;
          if (damage > 0) ctx.sfx?.thud?.();
          return true;
        },
      }
    : null;
  if (target && ctx.ascent?.addTarget) {
    try {
      removeTarget = ctx.ascent.addTarget(target);
    } catch (e) {
      console.error('Martia smith: the test post could not be made a target.', e);
    }
  }
  function stepPost(dt) {
    const pv = things?.pivot;
    if (!pv) return;
    const r = pv.rotation;
    if (Math.abs(spring.velX) + Math.abs(spring.velZ) + Math.abs(r.x) + Math.abs(r.z) < 1e-4) return;
    spring.velX += (-r.x * DATA.post.stiff - spring.velX * DATA.post.damp) * dt;
    spring.velZ += (-r.z * DATA.post.stiff - spring.velZ * DATA.post.damp) * dt;
    r.x = Math.max(-DATA.post.tiltMax, Math.min(DATA.post.tiltMax, r.x + spring.velX * dt));
    r.z = Math.max(-DATA.post.tiltMax, Math.min(DATA.post.tiltMax, r.z + spring.velZ * dt));
  }

  // ---------------------------------------------------------------- the people (two: R22)
  const figs = { smith: null, apprentice: null };
  let night = null; // (unknown until the first look at the clock)
  let made = 0;
  function make() {
    if (!ctx.city?.live) return;
    if (!figs.smith && places.smith) {
      figs.smith = walker('smith', { parent: ctx.city.live, at: places.smith, chore: 'hammer', seed: seedOf('smith:garrick') });
      made++;
    }
    if (!figs.apprentice && places.apprentice) {
      figs.apprentice = person('apprentice', { parent: ctx.city.live, at: places.apprentice, chore: 'bellows', seed: seedOf('smith:pip') });
      made++;
    }
    if (night) toNight(true);
  }
  // the apprentice to where he stands, and at what (the smith abed is hidden: shown() below)
  function toNight(on) {
    const a = figs.apprentice;
    if (a) {
      const at = on ? places.mind : places.apprentice;
      if (at) a.place(at);
      a.chore(on ? 'sweep' : 'bellows');
    }
    const forge = spots.get('forge');
    if (forge) forge.label = on ? DATA.labels.forgeNight : DATA.labels.forge;
  }
  let near = false; // within DATA.figures.within of the ground
  function applyShown() {
    // (asked only on a change: show() restarts a figure's own count of the time owed its joints)
    const s = figs.smith;
    const a = figs.apprentice;
    if (s && s.shown !== (near && !night)) s.show(near && !night);
    if (a && a.shown !== near) a.show(near);
  }
  const shownCount = () => (figs.smith?.shown ? 1 : 0) + (figs.apprentice?.shown ? 1 : 0);

  // A Dragic can plant one suggestion without breaking the peace of the shop.
  // The spell moves the smith. Only contact between his hand and the lock
  // will release the two shields. This permission lasts for a single visit.
  const seal = spots.get('smith-seal');
  const hand = new THREE.Vector3();
  const lock = places.touch && new THREE.Vector3(places.touch.x, places.touch.y, places.touch.z);
  let enterDragic = null, command = null, opened = false, pendingClose = null;
  const atSpot = (p, spot) => p && spot && Math.hypot(p.x - spot.x, p.z - spot.z) < spot.radius;
  function mindArt(id) {
    const learned = ctx.state.getState()?.training?.learned;
    if (id) return (id === 'mindspeech' || id === 'dominate') && learned?.[id] ? artById(id) : null;
    return learned?.mindspeech ? artById('mindspeech') : learned?.dominate ? artById('dominate') : null;
  }
  function closeSeal() {
    if (!command && !opened) return;
    if (command) {
      figs.smith.chore('hammer');
      figs.smith.place(places.smith); // cancels the walk, even if cut short at the lock
    }
    command = null;
    opened = false;
    pendingClose?.();
    pendingClose = null;
    seal.off = false;
    spots.get('forge').off = false;
    seal.label = DATA.labels.seal;
    things.seal(0);
  }
  function influence(art) {
    const p = him(), s = figs.smith;
    if (!art || art !== mindArt(art.id) || !enterDragic || !things?.seal || !s?.shown || night ||
        command || opened || talking || !atSpot(p, spots.get('forge')) || ctx.player.airborne || ctx.player.jumpIn ||
        ctx.player.riding || ctx.player.haul || ctx.player.shaped || ctx.player.mode !== 'normal') return false;
    ctx.player.faceToward?.(s.x, s.z);
    if (ctx.player.startArt?.(art.cast) === false) return false;
    ctx.sfx?.art?.('cast', 0.8);
    ctx.toast?.(W.coax);
    ctx.orbitCam?.glideTo?.(Math.atan2(p.x - seal.x, p.z - seal.z) - 0.32, 0.12, 0.75);
    s.chore(null);
    spots.get('forge').off = true;
    command = { age: 0, walking: false, reached: null, touched: null, returning: false };
    return true;
  }
  function stepSeal(dt, p) {
    const c = command, s = figs.smith;
    if (!c && !opened) return;
    if (!p || night || !s?.shown || groundGap(p.x, p.z) > 0) return closeSeal();
    if (!c) return things.seal(1, ran);
    c.age += dt;
    if (!c.walking && c.age >= 0.48) {
      c.walking = true;
      s.goTo(places.sealWalk, { pace: 1.62 });
    }
    if (c.walking && s.arrived && c.reached === null) {
      c.reached = c.age;
      s.point();
    }
    if (c.reached !== null && c.touched === null) {
      // Right hand in the animated skeleton, including the smith's scale.
      s.rig.arms[0].fore.localToWorld(hand.set(0, -MAN.forearm, 0));
      if (hand.distanceTo(lock) < 0.07) {
        c.touched = c.age;
        seal.label = DATA.labels.opening;
        ctx.sfx?.clash?.(0.5);
        ctx.sfx?.grind?.(0.58, 1.24);
      } else if (c.age - c.reached > 2.2) return closeSeal();
    }
    const slide = c.touched === null ? 0 : THREE.MathUtils.smoothstep(c.age - c.touched, 0, 1.24);
    things.seal(slide, ran, slide < 1 ? c.age : 0, p, s);
    if (slide === 1 && !opened) {
      opened = true;
      seal.label = DATA.labels.enter;
      ctx.sfx?.shut?.(0.6);
      ctx.toast?.(W.unlock, 'gold');
    }
    if (opened && !c.returning && c.age - c.reached > 2.1) {
      c.returning = true;
      s.goTo([...places.sealWalk.slice(0, -1).reverse(), places.smith]);
    }
    if (c.returning && s.arrived) {
      s.face(places.anvil.x, places.anvil.z);
      s.chore('hammer');
      spots.get('forge').off = false;
      command = null;
    }
  }
  function touchSeal() {
    if (!atSpot(him(), seal)) return;
    const art = mindArt();
    if (night) ctx.toast?.(W.asleep);
    else if (!art) ctx.toast?.(W.refused);
    else if (opened) {
      if (ctx.player.mode === 'normal' && enterDragic?.({ x: seal.x, z: seal.z, facing: places.seal.facing })) {
        // Take the key at once. Let the player see the way in through the fade.
        seal.off = true;
        pendingClose = ctx.later(0.68, closeSeal);
      }
    } else ctx.toast?.(command ? W.wait : fill(W.hint, { spell: art.name }));
  }

  // ---------------------------------------------------------------- the call-out (one a visit, by day)
  let hailed = false;
  let hailAsks = 0;
  let hails = 0;
  function maybeHail(p) {
    if (hailed || ctx.quiet || night || talking || !p) return;
    const s = figs.smith;
    if (!s?.shown) return;
    if (Math.hypot(s.x - p.x, s.z - p.z) > DATA.hail.within) return;
    hailAsks++;
    if (ctx.hail?.(DATA.names.smith, W.hail, { x: s.x, z: s.z })) {
      hailed = true;
      hails++;
    }
  }

  // ---------------------------------------------------------------- the grindstone's act
  let grind = null; // { t, x, z, slot, rung, hiss }
  let grinds = 0;
  let cuts = 0;
  let spin = 0; // the stone's turn, radians a second (it slows to rest)
  function grindStart() {
    if (grind) {
      ctx.toast?.(W.grindBusy);
      return true;
    }
    const s = ctx.state.getState();
    const slot = GEAR.heldSlot(s);
    if (!slot) {
      ctx.toast?.(W.grindNone);
      return true;
    }
    const can = GEAR.canSharpen(s, slot);
    if (!can.ok) {
      const row = GEAR.wornRow(s, slot);
      const form = ownName(slot, row?.mat ?? 'soft-steel');
      if (can.why === 'keen') ctx.toast?.(fill(W.grindKeen, { form }));
      else if (can.why === 'coins') ctx.toast?.(fill(W.grindCoins, { price: can.price, have: can.have }));
      else ctx.toast?.(W.grindNone);
      return true;
    }
    const p = him();
    grind = { t: 0, x: p?.x ?? 0, z: p?.z ?? 0, slot, rung: 0, hiss: 0 };
    ctx.caption?.(W.grindStart, DATA.grind.seconds);
    return true;
  }
  // cut short: nothing was taken, nothing is given back (sharpen() is called only at the end)
  function grindCut(told) {
    if (!grind) return;
    grind = null;
    cuts++;
    if (told) ctx.toast?.(W.grindOff);
  }
  function stepGrind(dt) {
    if (!grind) return;
    const p = him();
    if (p && Math.hypot(p.x - grind.x, p.z - grind.z) > DATA.grind.leave) return grindCut(true);
    grind.t += dt;
    spin = DATA.grind.spin;
    // the steel on the stone: sparks thrown off its rim to the side (the stone's own +x, away from the crank) and a
    // little back, so they show past his body from behind him (R37's polish); a hiss, and a ring now and then
    const st = places.stone;
    if (st) {
      const fx = Math.sin(st.facing);
      const fz = Math.cos(st.facing);
      const [sx, sz] = DATA.grind.throw; // (side, back) of the throw
      const k = Math.hypot(sx, sz);
      const dx = (Math.cos(st.facing) * sx - fx * sz) / k;
      const dz = (-Math.sin(st.facing) * sx - fz * sz) / k;
      const n = Math.max(0, Math.round(DATA.grind.spark * dt + rng() - 0.5));
      emit(n, st.x + fx * st.r * 0.75, st.y + st.r * 0.6, st.z + fz * st.r * 0.75, dx, dz, 0.9, 0.45);
    }
    grind.hiss -= dt;
    if (grind.hiss <= 0) {
      grind.hiss = DATA.grind.hiss;
      ctx.sfx?.reap?.();
    }
    while (grind.rung < DATA.grind.ringAt.length && grind.t >= DATA.grind.ringAt[grind.rung]) {
      grind.rung++;
      ctx.sfx?.art?.('clink', 0.9);
    }
    if (grind.t < DATA.grind.seconds) return;
    // the 3 seconds are over: ONE call takes the coins and hones the edge (state.js; it asks canSharpen again)
    const slot = grind.slot;
    grind = null;
    const r = sharpen(slot);
    if (r?.ok) {
      grinds++;
      ctx.sfx?.coin?.();
      ctx.toast?.(fill(W.grindDone, { form: ownName(slot, r.row?.mat ?? 'soft-steel'), price: r.price }), 'gold');
    } else ctx.toast?.(whyText(r));
  }
  function stepStone(dt) {
    if (!grind) spin = Math.max(0, spin - spin * 1.6 * dt - 0.4 * dt);
    if (things?.wheel && spin > 0) things.wheel.rotation.x = (things.wheel.rotation.x + spin * dt) % (Math.PI * 2);
  }

  // ---------------------------------------------------------------- the clockwork (update calls it)
  let ran = 0;
  function step(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt)) return;
    ran += dt;
    stepGrind(dt);
    stepStone(dt);
    stepPost(dt);
    stepSparks(dt);
  }

  // ---------------------------------------------------------------- update: the people, what is shown, the clock
  let rings = 0;
  function update(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt) || !site) return;
    if (!things) build();
    const p = him();
    const now = readClock();
    dressForm(now);
    const nowNight = abed(now);
    if (nowNight !== night) {
      night = nowNight;
      toNight(night);
    }
    const gap = p ? groundGap(p.x, p.z) : Infinity;
    // what moves: shown like the forge's furnishing (near, hidden beyond far)
    if (things.shown && gap > DATA.show.far) things.group.visible = things.shown = false;
    else if (!things.shown && gap <= DATA.show.near) things.group.visible = things.shown = true;
    // the people: only while he is within DATA.figures.within of the ground
    const within = gap <= DATA.figures.within;
    if (within && (!figs.smith || !figs.apprentice)) make();
    if (within !== near) {
      near = within;
      if (!near) hailed = false; // (a visit is over: the next may be hailed again)
    }
    applyShown();
    const at = p ? { x: p.x, y: p.y, z: p.z } : null;
    for (const f of [figs.smith, figs.apprentice]) if (f?.shown) f.update(dt, at);
    stepSeal(dt, p);
    const s = figs.smith;
    if (s?.shown && s.hit === 'clang') {
      rings++;
      const a = places.anvil;
      if (a) emit(DATA.anvil.sparks, a.x, a.y + 0.03, a.z, Math.sin(places.smith.facing), Math.cos(places.smith.facing), Math.PI * 1.6, 0.8);
      const d = p ? Math.hypot(s.x - p.x, s.z - p.z) : Infinity;
      if (d <= DATA.anvil.heard) ctx.sfx?.clash?.(DATA.anvil.volume * (1 - d / DATA.anvil.heard) + 0.05);
    }
    maybeHail(p);
    step(dt);
  }

  // ---------------------------------------------------------------- the talks
  let talking = false;
  let greeted = false; // (the Athleticism line once a visit; then the shorter greeting)
  const voice = (name, fig) => (who, on) => {
    if (who === name) fig?.say?.(on);
  };
  async function talkWith(fig, name, script) {
    talking = true;
    try {
      const run = () => ctx.runTalk(script, { onVoice: voice(name, fig) });
      return ctx.talkTo && fig ? await ctx.talkTo(fig, run) : await run();
    } finally {
      talking = false;
    }
  }
  function athLine() {
    let ath = 0;
    try {
      ath = Number(ctx.facts?.()?.stats?.ath) || 0;
    } catch {
      ath = 0;
    }
    return (DATA.ath.find((r) => ath < r.below) ?? DATA.ath.at(-1)).line;
  }
  async function forgeTalk() {
    const pip = !!night;
    const fig = pip ? figs.apprentice : figs.smith;
    if (fig && !fig.shown) fig.show(true);
    const name = pip ? DATA.names.apprentice : DATA.names.smith;
    const who = pip ? 'martia:smith-apprentice' : 'martia:smith-smith';
    let open = false;
    let spell = null;
    await talkWith(fig, name, async (t) => {
      const first = !ctx.state.hasMet?.(who);
      if (first) {
        ctx.state.meet?.(who);
        ctx.state.commit('martia');
      }
      let pick;
      const hour = readClock()?.getHours() ?? 12; // (his first line knows the hour: data/hours.js, RULINGS R38)
      if (pip) pick = await t.say(name, first ? lineFor([W.pipFirst, ...(W.pipFirstAlt ?? [])], hour) : W.pipBack, { replies: [W.showWork, W.notNow] });
      else {
        if (first) await t.say(name, W.smithFirst);
        const line = greeted ? W.smithBack : athLine();
        greeted = true;
        const art = !opened && enterDragic && seal && mindArt();
        const replies = [W.showWork, W.testBlade];
        if (art) replies.push(fill(W.command, { spell: art.name }));
        replies.push(W.notNow);
        pick = await t.say(name, line, { replies });
        if (art && pick === 2) spell = art;
      }
      if (pick === 0) open = true;
      else if (!pip && pick === 1) await t.say(name, W.yard);
    });
    if (open) ctx.openPanel('smith');
    if (spell) influence(spell);
    return open;
  }

  function interact(spot) {
    if (!site || !spot || spot.district !== 'smith' || spots.get(spot.id) !== spot) return false;
    if (talking || spot.off) return true;
    if (spot.id === 'smith-seal') {
      touchSeal();
      return true;
    }
    if (spot.id === 'forge') {
      forgeTalk().catch((e) => console.error('Martia smith: a talk failed.', e));
      return true;
    }
    if (spot.id === 'grindstone') return grindStart();
    return false;
  }

  // ---------------------------------------------------------------- the panel: its reading and its acts
  function view() {
    const s = ctx.state.getState() ?? {};
    const coins = s.coins ?? 0;
    const horse = !!s.horse;
    const outfit = (() => {
      try {
        return outfitShare();
      } catch {
        return 0;
      }
    })();
    const does = (slot, m) => {
      if (BLADES.includes(slot)) {
        const form = GEAR.formOf(slot);
        const keen = GEAR.handDamage(alone(s, slot, m.id, { sharp: 1 }), form);
        const dull = GEAR.handDamage(alone(s, slot, m.id, { sharp: 0 }), form);
        return fill(P.doesBlade, { keen: num(keen), dull: num(dull), holds: m.holds });
      }
      if (slot === 'armor') {
        const one = GEAR.armorShareWith(alone(s, slot, m.id, { cond: 1 }), 0);
        if (outfit > 0) return fill(P.doesArmorOutfit, { share: pct(one), total: pct(GEAR.armorShareWith(alone(s, slot, m.id, { cond: 1 }), outfit)) });
        return fill(P.doesArmor, { share: pct(one) });
      }
      return P.doesBarding;
    };
    const buy = GEAR.SLOTS.map((slot) => {
      const shown = slot !== 'barding' || horse;
      const rows = !shown
        ? []
        : GEAR.MATERIALS.filter((m) => GEAR.priceOf(slot, m.id) != null).map((m) => {
            const can = GEAR.canBuy(s, slot, m.id);
            const own = ownedPiece(s, slot, m.id); // (R32: his already — marked "Yours", with Wear instead of Buy)
            const worn = !!own?.worn;
            return {
              slot,
              mat: m.id,
              title: pieceTitle(slot, m.id),
              grade: m.grade,
              gradeName: P.grades[m.grade],
              price: GEAR.priceOf(slot, m.id),
              does: does(slot, m),
              rank: GEAR.formOf(slot)?.minRank ? fill(P.forRank, { rank: GEAR.formOf(slot).minRank }) : null,
              ok: can.ok && !own,
              why: own ? null : can.ok ? null : can.why,
              reason: own ? null : can.ok ? null : whyText(can),
              yours: own ? { id: own.id, worn } : null,
            };
          });
      return { slot, head: P.heads[slot], note: slot === 'barding' ? (horse ? P.bardingNote : P.noHorse) : null, rows };
    });
    // the high grades: never sold, listed honestly, and his own won pieces
    const high = GEAR.GRADES.filter((g) => GEAR.gradeIndex(g) > GEAR.gradeIndex('rare')).map((g) => ({
      grade: g,
      gradeName: P.grades[g],
      line: P.wonLines[g],
      metals: GEAR.MATERIALS.filter((m) => m.grade === g).map((m) => m.name),
    }));
    const rows = GEAR.gearRows(s);
    const card = (r) => {
      const lines = [];
      if (r.virtual) lines.push(P.peddler);
      if (r.sharp != null) lines.push(fill(P.sharpLine, { sharp: pct(r.sharp) }));
      if (r.damage != null) lines.push(fill(P.damageLine, { damage: num(r.damage) }));
      if (r.cond != null) lines.push(fill(P.condLine, { cond: pct(r.cond) }));
      if (r.share != null) lines.push(fill(P.shareLine, { share: pct(r.share) }));
      if (r.slot === 'barding') lines.push(P.doesBarding);
      // (never into a metal he owns in that slot already: R32 — ownedPiece)
      const into = r.reforge
        ? GEAR.MATERIALS.filter((m) => m.id !== r.mat && GEAR.priceOf(r.slot, m.id) != null && (r.slot !== 'barding' || horse) && !ownedPiece(s, r.slot, m.id)).map((m) => ({ mat: m.id, name: m.name, price: GEAR.reforgePrice(r.slot, r.mat, m.id) }))
        : [];
      return {
        id: r.id,
        slot: r.slot,
        mat: r.mat,
        title: pieceTitle(r.slot, r.mat),
        grade: r.grade,
        gradeName: P.grades[r.grade],
        worn: r.worn,
        virtual: r.virtual,
        won: r.won,
        lines,
        canWear: !r.worn && !r.virtual,
        canPutBy: r.worn && !r.virtual && !BLADES.includes(r.slot), // (a blade is never put by: another is worn)
        reforge: into,
        neverReforged: !r.reforge ? P.neverReforged : null,
      };
    };
    const gear = rows.map(card);
    const won = gear.filter((r) => r.won);
    // the services
    const held = GEAR.heldSlot(s);
    const heldRow = held ? GEAR.gearRows(s).find((r) => r.slot === held && r.worn) : null;
    const canHone = held ? GEAR.canSharpen(s, held) : null;
    const armor = GEAR.wornRow(s, 'armor');
    const canMend = GEAR.canMend(s, 'armor');
    return {
      coins,
      purse: fill(P.coins, { n: coins }),
      horse,
      night: !!night,
      where: P.where,
      blades: P.blades,
      buy,
      won: { grades: high, mine: won, none: won.length ? null : P.wonNone },
      gear,
      gearNone: gear.length ? null : P.gearNone,
      sharpen: {
        price: GEAR.SHARPEN_PRICE,
        what: fill(P.sharpenWhat, { price: GEAR.SHARPEN_PRICE }),
        held: heldRow ? fill(P.sharpenHeld, { what: pieceName(held, heldRow.mat), sharp: pct(heldRow.sharp) }) : P.sharpenNoBlade,
        ok: !!canHone?.ok,
        reason: canHone && !canHone.ok ? whyText(canHone) : null,
        go: P.sharpenSent,
      },
      mend: {
        what: P.mendWhat,
        held: armor ? fill(P.mendHeld, { what: pieceName('armor', armor.mat), cond: pct(GEAR.gearRows(s).find((r) => r.id === armor.id)?.cond ?? 1) }) : P.mendNone,
        ok: canMend.ok,
        price: canMend.ok ? canMend.price : canMend.price ?? null,
        button: canMend.ok || canMend.why === 'coins' ? fill(P.mendButton, { price: canMend.price }) : null,
        reason: canMend.ok ? null : armor ? whyText(canMend) : null,
      },
    };
  }
  // each act → { ok, text, style }: the toast's words (the panel shows them with ctx.toast)
  const answer = (r, text) => (r?.ok ? { ok: true, text, style: 'gold' } : { ok: false, text: whyText(r), style: 'grim' });
  function buy(slot, mat) {
    const s = ctx.state.getState() ?? {};
    if (slot === 'barding' && !s.horse) return answer({ ok: false, why: 'horse' });
    if (ownedPiece(s, slot, mat)) return answer({ ok: false, why: 'owned' }); // (R32: never a second; his old blade counts)
    const r = buyGear(slot, mat);
    if (r?.ok) ctx.sfx?.coin?.();
    return answer(r, fill(DATA.told.bought, { what: pieceName(slot, mat), price: r?.price }));
  }
  function wear(id) {
    // (his old blade, id 'sword' | 'mace', is there only while no row of its slot exists: worn already)
    const r = wearGear(id);
    return answer(r, fill(DATA.told.worn, { what: r?.row ? pieceName(r.row.slot, r.row.mat) : '' }));
  }
  function putBy(slot) {
    const r = putByGear(slot);
    return answer(r, fill(DATA.told.putBy, { what: r?.row ? pieceName(r.row.slot, r.row.mat) : '' }));
  }
  function reforgeTo(id, mat) {
    // never into a metal he owns in that slot already (R32); into the piece's own metal is GEAR's 'same'
    const s = ctx.state.getState() ?? {};
    const slot = (Array.isArray(s.gear?.items) ? s.gear.items : []).find((x) => x?.id === id)?.slot ?? (BLADES.includes(id) ? id : null);
    const has = slot ? ownedPiece(s, slot, mat) : null;
    if (has && has.id !== id) return answer({ ok: false, why: 'owned' });
    const r = reforge(id, mat);
    if (r?.ok) ctx.sfx?.coin?.();
    return answer(r?.ok ? r : { ...r, mat }, fill(DATA.told.reforged, { mat: GEAR.materialById(mat)?.name ?? mat, price: r?.price }));
  }
  function mendArmor() {
    const r = mend('armor');
    if (r?.ok) ctx.sfx?.coin?.();
    return answer(r, fill(DATA.told.mended, { price: r?.price }));
  }

  // ---------------------------------------------------------------- the test world's verbs (GEAR's pure functions)
  function travel() {
    const m = site?.marks?.forge;
    return m ? { x: m.x, z: m.z, facing: m.facing, look: places.anvil ? { x: places.anvil.x, z: places.anvil.z } : null } : null;
  }
  function given(rows, what) {
    ctx.state.commit('gear'); // ONE commit (R3: the body reads his blade and armor again on 'gear')
    return { ok: true, text: what, rows };
  }
  function give(slot, mat) {
    const row = GEAR.giveGear(ctx.state.getState(), slot, mat);
    if (!row) return { ok: false, text: `There is no ${mat ?? '?'} ${slot ?? '?'}. Slots: ${GEAR.SLOTS.join(', ')}. Metals: ${GEAR.MATERIALS.map((m) => m.id).join(', ')}.` };
    return given([row], `Given and worn: ${pieceName(slot, mat)} (${row.id}).`);
  }
  function dull() {
    const s = ctx.state.getState();
    const rows = BLADES.map((slot) => GEAR.setWear(s, slot, { sharp: 0 })).filter(Boolean);
    if (!rows.length) return { ok: false, text: 'No sword or mace of the smith’s work is worn: smith give sword bronze, first.' };
    return given(rows, `Dulled: ${rows.map((r) => pieceName(r.slot, r.mat)).join(', ')}.`);
  }
  function dent() {
    const row = GEAR.setWear(ctx.state.getState(), 'armor', { cond: 0.5 });
    if (!row) return { ok: false, text: 'No armor is worn: smith give armor bronze, first.' };
    return given([row], `Dented: ${pieceName('armor', row.mat)}, repair 50%.`);
  }
  function won() {
    const s = ctx.state.getState();
    const rows = ['boar', 'bandits', 'ladder'].map((w) => GEAR.grantWon(s, w)).filter(Boolean);
    return given(rows, rows.length ? `Won: ${rows.map((r) => pieceName(r.slot, r.mat)).join(', ')}.` : 'All three won pieces are his already.');
  }

  // ---------------------------------------------------------------- cut short; the save; the end
  function abort(reason) {
    // nothing of his is held here: a purchase is whole at once, and the grindstone takes nothing until its end
    grindCut(false);
    closeSeal();
    for (const f of [figs.smith, figs.apprentice]) f?.turnBack?.();
    if (reason === 'left') greeted = false;
  }
  function vet(section) {
    return !!section && typeof section === 'object' && !Array.isArray(section) && Object.keys(section).length === 0;
  }
  function dispose() {
    closeSeal();
    removeTarget?.();
    removeTarget = null;
    for (const k of ['smith', 'apprentice']) {
      figs[k]?.dispose?.();
      figs[k] = null;
    }
    if (things) {
      things.group.parent?.remove(things.group);
      if (things.barding) things.barding.traverse((o) => o.isMesh && o.geometry.dispose());
      for (const g of things.geos) g.dispose();
      for (const m of things.materials) m.dispose();
      things = null;
    }
    sparkList.length = 0;
    grind = null;
  }

  return {
    id: 'smith',
    update,
    interact,
    step,
    state: () => ({
      built: !!things,
      shown: shownCount(),
      made,
      night: !!night,
      near,
      talking,
      seal: opened ? 'open' : command?.touched != null ? 'opening' : command ? 'compelled' : 'locked',
      grinding: grind ? { t: grind.t, slot: grind.slot } : null,
      grinds,
      cuts,
      spin,
      sparks: sparkList.length,
      rings,
      hailAsks,
      hails,
      struck,
      lastDamage,
      postTilt: things?.pivot ? Math.hypot(things.pivot.rotation.x, things.pivot.rotation.z) : 0,
      target: !!removeTarget,
      barding: things?.bardingMat ?? null,
      thingsShown: !!things?.shown,
      ran,
    }),
    abort,
    vet,
    setDragicEntrance(fn) { enterDragic = fn; },
    castAtSeal: influence,
    busy: () => !!command && !opened,
    dispose,
    // the panel's
    view,
    buy,
    wear,
    putBy,
    reforge: reforgeTo,
    mend: mendArmor,
    // the test world's (and the benches')
    travel,
    give,
    dull,
    dent,
    won,
    target: () => target,
    figures: () => ({ smith: figs.smith, apprentice: figs.apprentice }),
  };
}

// The test post (front +z): a stout oak post, hacked pale where the blows land, an old dented helm on its head, a
// leather-wrapped band, and a battered round shield nailed flat to its face — the face turned `face` radians about
// the post (toward the yard's mark, where he comes up to it). NEVER a bar across the post: a bar across a standing
// shaft is a cross from the yard and in its shadow, and there is no cross on anything in this game (the review's
// rules-1, RULINGS R43). Plain meshes: the district bakes them on its pivot. (Exported for smith.node.mjs, which
// looks at its pieces before they are baked: none of them is a bar.)
export function postModel(top, face = 0) {
  const g = new THREE.Group();
  const rng = makeRng(seedOf('smith-post'));
  const oak = PALETTE.timber;
  const dark = PALETTE.timberDark ?? 0x4a3424;
  const pale = 0xb89a70;
  const h = top - 0.16;
  g.add(mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.5, 8), dark, { y: 0.25 }));
  g.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, h - 0.5, 8), oak, { y: 0.5 + (h - 0.5) / 2 }));
  for (let i = 0; i < 7; i++) {
    const a = (rng() - 0.5) * 2.4;
    const y = 0.6 + rng() * (h - 0.8);
    g.add(mesh(new THREE.BoxGeometry(0.08 + rng() * 0.06, 0.022, 0.022), pale, { x: Math.sin(a) * 0.13, y, z: Math.cos(a) * 0.13, ry: a, rz: (rng() < 0.5 ? -1 : 1) * (0.3 + rng() * 0.6), shadow: false }));
  }
  g.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 8), 0x5a3a26, { y: 0.92 })); // the leather band
  g.add(mesh(new THREE.SphereGeometry(0.17, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), PALETTE.iron, { y: h - 0.02, rz: 0.12 })); // the helm
  g.add(mesh(new THREE.BoxGeometry(0.36, 0.03, 0.36), PALETTE.iron, { y: h - 0.02 }));
  g.add(shieldModel(face));
  return g;
}

// The post's shield: round boards in an iron rim, an iron boss, hacked pale where blades have bitten it, nailed flat
// to the post's face (its own +z turned `face` about the post's upright axis). Chance of its own.
function shieldModel(face) {
  const s = new THREE.Group();
  const rng = makeRng(seedOf('smith-post-shield'));
  const R = 0.27;
  const y = 1.08;
  const z = 0.16; // (the post's face at that height, and the boards' half thickness)
  const disc = (r, d, color, dz) => mesh(new THREE.CylinderGeometry(r, r, d, 12), color, { y, z: dz, rx: Math.PI / 2 });
  s.add(disc(R + 0.02, 0.03, PALETTE.iron, z - 0.005)); // the rim, showing round the boards' edge
  s.add(disc(R, 0.05, 0x7a5636, z + 0.01)); // the boards
  s.add(mesh(new THREE.SphereGeometry(0.065, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), PALETTE.iron, { y, z: z + 0.035, rx: Math.PI / 2 })); // the boss
  for (let i = 0; i < 5; i++) {
    const a = rng() * Math.PI * 2;
    const d = 0.1 + rng() * 0.12;
    s.add(mesh(new THREE.BoxGeometry(0.06 + rng() * 0.05, 0.016, 0.012), 0xb89a70, { x: Math.cos(a) * d, y: y + Math.sin(a) * d, z: z + 0.038, rz: (rng() - 0.5) * 2.2, shadow: false }));
  }
  s.rotation.y = face;
  return s;
}

// ---------------------------------------------------------------- the test world's one row (RULINGS R13, R24)
export const COMMANDS = [
  {
    name: 'smith',
    group: 'Martia',
    usage: DATA.command.usage,
    about: DATA.command.about,
    run([verb, a, b], game, { fail }) {
      const d = game.martia?.districts?.smith;
      if (!d) fail('The city is not built yet: walk toward its walls, or “martia go gate”, first.');
      const v = String(verb ?? '').toLowerCase();
      if (v === 'go') {
        const to = d.travel();
        if (!to) fail('The smithy is not in this city.');
        // off a seat first, through the glue's own standUp: in the real game game.martia is the DOOR
        // (src/martia/door.js), whose ctx is its glue's (door.glue.ctx); under ?smoke= it is the glue itself (R37)
        (game.martia.glue ?? game.martia).ctx?.standUp?.();
        game.moveTo(to.x, to.z);
        if (to.look) game.face?.(to.look.x, to.look.z);
        return `He stands at the forge, before the anvil.`;
      }
      let r = null;
      if (v === 'give') r = d.give(String(a ?? '').toLowerCase(), String(b ?? '').toLowerCase());
      else if (v === 'dull') r = d.dull();
      else if (v === 'dent') r = d.dent();
      else if (v === 'won') r = d.won();
      else fail(`Use: ${DATA.command.usage}`);
      if (!r.ok) fail(r.text);
      return r.text;
    },
  },
];

export { DATA };
