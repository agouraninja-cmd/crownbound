// A thing a man walks through while it is open and is stopped by while it is
// shut: a heavy door, a gate of two leaves, a stone that grinds aside. One
// small machine for all of them (the hovel's own door is older and keeps its
// own way: world.js). How the part looks and moves is the builder's — move(at)
// stands it — and the swing keeps the rules of a doorway:
//
//  - The SHUT BOX, the collider across the doorway, stays in the world's list
//    for good: PARKED off the map (1e6) while the way is open, never spliced
//    out, so it keeps its place in the order (the walls have the last word:
//    player.js puts a man out of each collider in turn), and neither the walk
//    home's grid nor bump.js finds anything there. It is parked as the part
//    opens past passAt, and stands again as it closes back past passAt: from
//    there on the way is shut — to a quarrel or a blink (arts.js asks only the
//    colliders) as to a man — though the part has a little way still to swing.
//  - A close is REFUSED while a man stands where the part sweeps ('in-the-way'),
//    and a part already closing gives way to a man who steps into it: nothing
//    is ever shut on him.
//  - The shut part's box is in the camera's guard (insides.boxes, a live list)
//    while it is shut — a man with his back to a shut door has the eye stop at
//    the leaf, crowded (and undrawn), never through it — and out of it while open.
//  - With `riderBar`, the doorway is held shut to a man on horseback or with the
//    plough in his hands. Their probes carry no height (player.js), so while he
//    rides the bar is a PLAIN box, whatever heights the door's own box carries.
//  - Its sounds are made at the frame: as the part leaves it, as it meets it.
//
//   const door = createSwing({ part, move, seconds, ease, shutBox, passAt, sweep, floorY,
//                              sightBox, colliders, boxes, sounds, riderBar })
//   part       the THREE.Group that moves (handed back as door.part; the swing never touches it)
//   move(at)   stand the part at `at`: 0 shut … 1 open, as eased (a leaf's turn, a slab's slide)
//   seconds    how long a whole opening — or closing — takes (default 1.3: a heavy door)
//   ease(k)    where the part is along its move, 0…1, at k of the time taken (default: smoothstep;
//              a stone that grinds open in jerks gives its own)
//   shutBox    the collider while shut: an upright rect { minX, maxX, minZ, maxZ, y0?, y1? }, a
//              turned rect { x, z, halfX, halfZ, cos, sin, … } or a circle { x, z, r, … }. Pushed onto
//              `colliders` now if it is not in it already — so make the swing where its place in the
//              order should be (or push the box yourself first)
//   passAt     how far open (as eased) the part must be before a man may pass: the box is parked there
//              on the way open, and put back there on the way home
//   sweep(x, z, r, y)  does a man of girth r, his feet at height y, at (x, z), stand where the part
//              moves? (leafSweep / rectSweep below make the usual ones.) None: nothing is in the way.
//   floorY     optional: the floor at the doorway. A man more than 1.3 above or below it is never in
//              the way (one upstairs, over a leaf's sweep, does not hold the door below shut)
//   sightBox   the camera's box for the shut part { minX, maxX, minY, maxY, minZ, maxZ }, or null
//   colliders  the world's list (world.colliders)
//   boxes      the guard's live list (insides.boxes)
//   sounds     { start(dir, vol), end(dir, vol) } — dir 'open' | 'close'. start as a move begins (the
//              part leaving its frame, when it opens), end as it is done (meeting the frame, when it
//              shuts). vol 0…1: as loud as it is near the man (the folk's doors' rule). Optional each.
//   riderBar   true: the doorway held shut to a rider and to a man hauling the plough
// → { part, shutBox, sightBox, passAt, state, k, at, isOpen(), solid(), barred(), inTheWay(man),
//     open() → true, close(man?) → true | 'in-the-way', toggle(), update(dt, player) }
//   state      'shut' | 'opening' | 'open' | 'closing'
//   k, at      how far through its move (of the time), and where the part stands (eased), 0…1
//   isOpen()   bound open: 'open' or 'opening' (what E would do next: shut it)
//   solid()    the box stands for a man on foot (the way is shut to him)
//   update(dt, player)  every frame: the move, the box, the bar, the sounds. `player` is the game's
//              player (pos, riding, haul), or anything with pos (or x, z, y) — the man who may stand
//              in the way and hear it. close() with no man asks of the last one update saw.
// Not saved: every load finds every door, gate and stone shut.

const PARK = 1e6; // off the map (bump.js passes over a collider parked past 1e4)
const MAN = 0.35; // a man's girth (player.js RADIUS)
// What is in the part's way is asked a hair wider than his girth: a man the standing box holds is put out of it to
// exactly his girth from its face (player.js), and the doorway's own test is strict — so without the hair, one held
// against a closing part's box would never be in its way, and it would shut in his face instead of giving way to
// him. (Kept small: a man a little way off the part — as at the stone's knock, 0.40 off its face — is not in its way.)
const WAY = MAN + 0.02;
const DEAF = 0.05; // a sound quieter than this is not made at all

export const smooth = (k) => k * k * (3 - 2 * k);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function createSwing({
  part = null,
  move,
  seconds = 1.3,
  ease = smooth,
  shutBox,
  passAt = 0.5,
  sweep = null,
  floorY = undefined,
  sightBox = null,
  colliders,
  boxes = null,
  sounds = {},
  riderBar = false,
}) {
  if (typeof move !== 'function') throw new Error('createSwing: move(at) stands the part — give it');
  if (!shutBox || !colliders) throw new Error('createSwing: a shut box and the world’s colliders are wanted');
  const circle = shutBox.r !== undefined;
  const turned = !circle && shutBox.cos !== undefined;
  const home = { ...shutBox }; // where the box stands while shut, and the heights it carries
  const cx = circle || turned ? home.x : (home.minX + home.maxX) / 2;
  const cz = circle || turned ? home.z : (home.minZ + home.maxZ) / 2;
  if (!colliders.includes(shutBox)) colliders.push(shutBox); // (pushed, never unshifted: a wall's last word)
  if (sightBox && boxes && !boxes.includes(sightBox)) boxes.push(sightBox);

  let state = 'shut';
  let k = 0;
  let at = 0;
  let begun = null; // a move asked for, whose start is still to be heard
  let last = null; // the man update last saw
  let doorSolid = true; // the part is home: the way is shut
  let standing = true; // the box is on its place (not parked)
  let plain = false; // its heights taken off, for the rider's bar
  let barredNow = false;
  let inSight = !!(sightBox && boxes);
  move(0);

  function park() {
    if (circle || turned) shutBox.x = shutBox.z = PARK;
    else shutBox.minX = shutBox.maxX = shutBox.minZ = shutBox.maxZ = PARK;
  }
  function place() {
    if (circle || turned) {
      shutBox.x = home.x;
      shutBox.z = home.z;
    } else {
      shutBox.minX = home.minX;
      shutBox.maxX = home.maxX;
      shutBox.minZ = home.minZ;
      shutBox.maxZ = home.maxZ;
    }
  }
  function heights(on) {
    if (home.y0 === undefined) return;
    if (on) {
      shutBox.y0 = home.y0;
      shutBox.y1 = home.y1;
    } else {
      delete shutBox.y0; // (player.js reaches(): a collider with no y0 stands ground to sky)
      delete shutBox.y1;
    }
  }

  const posOf = (man) => (man ? man.pos ?? man : null);
  function inTheWay(man = last) {
    const p = posOf(man);
    if (!sweep || !p) return false;
    if (floorY !== undefined && p.y !== undefined && Math.abs(p.y - floorY) > 1.3) return false;
    return !!sweep(p.x, p.z, WAY, p.y);
  }
  function volume() {
    const p = posOf(last);
    if (!p) return 1;
    return clamp01(1.15 - Math.hypot(p.x - cx, p.z - cz) / 14);
  }
  function sound(which, dir) {
    const fn = sounds?.[which];
    if (!fn) return;
    const vol = volume();
    if (vol > DEAF) fn(dir, vol);
  }
  function begin(dir) {
    state = dir === 'open' ? 'opening' : 'closing';
    begun = dir;
  }

  // the box, the bar and the eye's box, as things now stand
  function settle() {
    barredNow = riderBar && !!(last && (last.riding || last.haul));
    const stand = doorSolid || barredNow;
    if (stand !== standing) {
      if (stand) place();
      else park();
      standing = stand;
    }
    if (barredNow !== plain) {
      heights(!barredNow);
      plain = barredNow;
    }
    if (sightBox && boxes && doorSolid !== inSight) {
      if (doorSolid) boxes.push(sightBox);
      else {
        const i = boxes.indexOf(sightBox);
        if (i >= 0) boxes.splice(i, 1);
      }
      inSight = doorSolid;
    }
  }

  function update(dt, man) {
    if (man !== undefined) last = man;
    if (state === 'closing' && inTheWay()) begin('open'); // he stepped into it: it gives way
    if (begun) {
      sound('start', begun);
      begun = null;
    }
    if (state === 'opening' || state === 'closing') {
      const dir = state === 'opening' ? 1 : -1;
      k = clamp01(k + (dir * dt) / seconds);
      at = k <= 0 ? 0 : k >= 1 ? 1 : ease(k);
      move(at);
      if (state === 'opening' && at >= passAt) doorSolid = false;
      // closing, it is back past passAt: the box stands again (settle, below), so no quarrel or blink slips through
      // the last of a close. (A man held against it is in its way still, and it gives way to him: above.)
      if (state === 'closing' && at < passAt) doorSolid = true;
      if (state === 'opening' && k >= 1) {
        state = 'open';
        sound('end', 'open');
      } else if (state === 'closing' && k <= 0) {
        state = 'shut';
        doorSolid = true; // home: the box back on its place (settle, below)
        sound('end', 'close');
      }
    }
    settle();
  }

  function open() {
    if (state === 'open' || state === 'opening') return true;
    begin('open');
    return true;
  }
  function close(man) {
    if (state === 'shut' || state === 'closing') return true;
    if (inTheWay(man === undefined ? last : man)) return 'in-the-way';
    begin('close');
    return true;
  }
  const isOpen = () => state === 'open' || state === 'opening';

  return {
    part,
    shutBox,
    sightBox,
    passAt,
    get state() {
      return state;
    },
    get k() {
      return k;
    },
    get at() {
      return at;
    },
    isOpen,
    solid: () => doorSolid,
    barred: () => barredNow,
    inTheWay,
    open,
    close,
    toggle: (man) => (isOpen() ? close(man) : open()),
    update,
  };
}

// ---------- the ground a part sweeps (for sweep) ----------

// the shortest way from (x, z) to the segment (ax, az)–(bx, bz)
function toSegment(x, z, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const len2 = dx * dx + dz * dz || 1e-9;
  const t = clamp01(((x - ax) * dx + (z - az) * dz) / len2);
  return Math.hypot(x - (ax + dx * t), z - (az + dz * t));
}

// A hinged leaf: the doorway's own gap (an upright rect through the wall), and
// the ground the leaf turns over — a leaf `width` long hung at `hinge`, turning
// from facing `from` (radians, the game's facing: atan2(dx, dz) — the way from the
// hinge to its free edge, shut) to `to` (open). A man is in it if he stands within
// his girth of the gap or of the leaf at any angle of its turn.
export function leafSweep({ doorway = null, hinge, width, from, to, pad = 0.06 }) {
  const steps = Math.max(6, Math.ceil(Math.abs(to - from) / 0.12)); // (no gap between two of them a man could stand in)
  const ends = [];
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps;
    ends.push([hinge.x + Math.sin(a) * width, hinge.z + Math.cos(a) * width]);
  }
  return (x, z, r) => {
    if (doorway && x > doorway.minX - r && x < doorway.maxX + r && z > doorway.minZ - r && z < doorway.maxZ + r) return true;
    for (const [ex, ez] of ends) if (toSegment(x, z, hinge.x, hinge.z, ex, ez) < r + pad) return true;
    return false;
  };
}

// The ground of upright rects: a doorway, a slab's track along a wall
export function rectSweep(...rects) {
  return (x, z, r) => rects.some((b) => x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r);
}
