// THE DUEL BY A HUMAN HAND (RULINGS R38; PEOPLE, 2026-12-15) — a bench tool, plain node, not the game.
// A patient fighter who plays the ring's bout as a person at the keys does: through the REAL player.js (movement
// keys held and let go, a roll by a real double tap, a swing by player.attack()), seeing the duelist `reaction`
// seconds late. Shared by scripts/bench/spar.node.mjs (the hook on open ground, the full table) and
// scripts/bench/club.node.mjs (the club's own bouts, through its district).
//
// What the hero has, as src/player/player.js and src/state/config.js give it (read 2026-12-15):
//   · NO BLOCK. No key raises a guard (a wizard's Ward is an art of one path, not a block): there is none to use.
//   · THE STEP BACK: a movement key away from the duelist, the camera on it (W toward, S away). The body turns
//     toward where it is steered (turnLerp 12), walkSpeed 4.2 (× sprintMult 1.65 with Shift), pace gathered at
//     accel 26 and shed at brake 32 — so a man coming on must first stop before he can go back.
//   · THE DODGE: a double tap of a movement key within dodgeTapWindow 0.25 s rolls that way: dodgeDuration 0.45 s
//     at dodgeSpeed 9 on average (12 as it begins), for dodgeCost 8 stamina. It is NO ward against the ring's blow
//     (foes.js strikeMark spares only a ghost): it only carries him out of its reach, fast — and some 4 paces off.
//   · THE SWING: F (player.attack()): attackDuration 0.34 s, landing at 0.55 of it, his feet rooted, within
//     attackRange 1.9 + the duelist's radius 0.3 and attackArcDeg 110 about his facing; attackCost 5 stamina.
//   · THE DUELIST (src/combat/foes.js): it winds up once within (reach 1.45 + his 0.35) × 0.92 = 1.66 of him and
//     cooled, stands through its windup, and its blow comes 0.18 s into its strike, touching him only within
//     1.45 + 0.35 + 0.35 = 2.15 and 1.05 rad of its facing; it is open from that blow, hit or miss, for `open`.
// THE HAND'S PLAN (patient): while it is cooling, keep 1.75–2.05 off it, going in only from half a pace past that
// (it comes on when it is ready, and winds up just inside 1.66: he lets it come); at its windup (seen late) step back to 2.45–2.75 off — letting go of the key a stopping
// distance early, as a man who knows his own feet does — or ROLL when caught (nearer than 1.45, or still coming
// on at it), straight back or aside, whichever keeps him on the floor; at its blow (seen late) go in (Shift held:
// `sprint`) and swing ONCE, facing it, as soon as the swing would land within 2.08 of it (his feet slide on as a
// swing roots them); after any touch follow it back to its distance. He keeps to the floor (the chalk ring):
// stepping back near its edge he slips aside toward the middle. A key just let go is not pressed again within
// 0.3 s unless he means a roll (a quick second press of a movement key IS a roll, in the game as here).
// SEEING LATE: he acts on the duelist as it stood `reaction` seconds ago (× 0.85–1.15, drawn afresh at each new
// thing he sees from the hand's own stream of chance), never on anything older than what he has already seen.
//
// makeHand({ reaction, rng, ring: { x, z, r }, sprint?, dodge?, reach?, advance?, fire?, aim? }) → { frame(t, io), stats }
//   io = { foe: the live spar foe (foes.js) or null, safe: the bout's untouchable seconds left, me: the player
//          (player.js), keys(codes[]): hold exactly these keys, attack(): F, cam(yaw): the camera's yaw }
//   stats: { swings, rolls, steps } counted over the hand's life
// …and, for a hand that strikes with an ART (the ladder by path: scripts/bench/duel-paths.node.mjs, RULINGS R43, review
// gap1-1), what the plain swing's hand takes as given (all optional; none given, the hand is exactly the one above):
//   reach    he strikes from within this (MINE: a sword's; a bolt's own range for a spell thrown from where he stands)
//   advance  false: in the opening he does not go in — he strikes from where he stands if it is within reach
//   fire(io) the strike (default io.attack(), F): an art cast, say; whatever it returns, the opening is used
//   aim      how far off his facing it may stand when he strikes (AIM; an art that aims itself turns him: Math.PI)
//   art      { ready() → bool, reach, fire(io), learns? }: a hand that MIXES — in the opening, the art if it may be
//            begun and it stands within the art's reach (the art aims itself); else the strike above, going in for it.
//            `learns` (seconds): a man who learns from a parry — an art of his that scores no touch within that long
//            (io.scored, his touches in the bout, has not gone up) is not thrown in an opening again that bout

const HOLD = [1.75, 2.05]; // kept off it while it cools (it winds up inside 1.66)
const BACK = [2.45, 2.75]; // stepped back to, from its windup to its blow (it touches within 2.15)
const MINE = 2.08; // he swings from within this (his reach 1.9 + its radius 0.3 = 2.2, less a margin)
const AIM = 0.6; // ...and facing it within this (radians; his arc is 55° either side)
const CAUGHT = 1.45; // nearer than this at its windup: a roll, not a step
const EDGE = 2.0; // within this of the chalk he slips aside toward the middle (and holds no Shift stepping back)
const AGAIN = 0.3; // a key let go is not pressed again within this (seconds) but for a roll
const BRAKE = 32; // player.brake: what his feet shed a second, let go (units/s²)
const ROOT = 14; // a swing roots his feet: his pace × (1 − 14 dt) a step (player.js)
const LAND = 0.34 * 0.55; // attackDuration × 0.55: the swing lands this long after F
const ROLL = 4.6; // how far a roll carries him (dodgeSpeed 9 × dodgeDuration 0.45, and the slide out of it)

export function makeHand({ reaction = 0, rng, ring, sprint = true, dodge = true, reach = MINE, advance = true, fire = null, aim = AIM, art = null }) {
  const hist = []; // what he has had before his eyes: { t, state, open, guard, safe, x, z }
  let seenT = -Infinity;
  let delay = reaction;
  let last = '';
  let phase = '';
  let holdD = 1.9;
  let backD = 2.6;
  let swung = false;
  let rolled = false;
  let tap = null; // a double tap under way: { code, t0 }
  const downAt = {}; // when each key was last pressed
  let held = [];
  const stats = { swings: 0, rolls: 0, steps: 0, parried: 0 };
  let thrown = null; // (a learning hand's art in flight: { t, scored } when it was thrown)
  let artOff = false; // (…and once one is parried, he swings for the rest of the bout)
  const draw = (lo, hi) => lo + (hi - lo) * rng();

  function seenAt(when) {
    let s = hist[0];
    for (const h of hist) {
      if (h.t > when + 1e-9) break;
      s = h;
    }
    return s;
  }
  // the keys for a wish to go `w` (world, unit) with the camera on the duelist along `fwd`
  function keysFor(wx, wz, fx, fz) {
    const rx = -fz;
    const rz = fx;
    const iz = wx * fx + wz * fz;
    const ix = wx * rx + wz * rz;
    const k = [];
    if (iz > 0.38) k.push('KeyW');
    if (iz < -0.38) k.push('KeyS');
    if (ix > 0.38) k.push('KeyD');
    if (ix < -0.38) k.push('KeyA');
    return k;
  }
  // hold these keys (Shift as asked), never pressing again a key just let go
  function press(io, t, codes, fast) {
    const want = codes.filter((c) => held.includes(c) || t - (downAt[c] ?? -1e9) >= AGAIN);
    if (fast && want.length) want.push('ShiftLeft');
    for (const c of want) if (!held.includes(c)) downAt[c] = t;
    held = want;
    io.keys(want);
  }
  // away from it, slipping aside toward the middle near the chalk's edge
  function backWay(me, ux, uz) {
    let wx = -ux;
    let wz = -uz;
    const cx = ring.x - me.x;
    const cz = ring.z - me.z;
    const off = Math.hypot(cx, cz);
    const edge = ring.r - off;
    if (edge < EDGE && off > 1e-6) {
      const k = (EDGE - edge) * 2;
      wx += (cx / off) * k;
      wz += (cz / off) * k;
      if (wx * -ux + wz * -uz < 0.15) {
        // (the middle lies past it: aside, round it, on the side of the middle)
        const side = uz * cx - ux * cz >= 0 ? 1 : -1;
        wx = uz * side - ux * 0.3;
        wz = -ux * side - uz * 0.3;
      }
    }
    const n = Math.hypot(wx, wz) || 1;
    return [wx / n, wz / n];
  }

  function frame(t, io) {
    const f = io.foe;
    const me = io.me.pos;
    if (!f) {
      press(io, t, [], false);
      return;
    }
    hist.push({ t, state: f.state, open: f.openLeft > 0, guard: f.guardLeft > 0, safe: io.safe > 0, x: f.x, z: f.z });
    if (thrown && (io.scored ?? 0) > thrown.scored) thrown = null; // (it scored)
    else if (thrown && t - thrown.t > art.learns) {
      thrown = null;
      artOff = true;
      stats.parried += 1;
    }
    while (hist.length > 2 && hist[1].t < t - 1.5) hist.shift();
    seenT = Math.max(seenT, t - delay);
    const s = seenAt(seenT);
    const cue = `${s.state}|${s.open}|${s.guard}|${s.safe}`;
    if (cue !== last) {
      last = cue;
      delay = reaction * (0.85 + 0.3 * rng());
    }
    const dx = s.x - me.x;
    const dz = s.z - me.z;
    const d = Math.hypot(dx, dz) || 1e-6;
    const ux = dx / d;
    const uz = dz / d;
    io.cam(Math.atan2(dx, dz) + Math.PI); // the camera on it as he sees it: W toward, S away

    // a double tap under way: S down, up, down again (the second press is the roll)
    if (tap) {
      const k = t - tap.t0;
      if (k < 0.04) io.keys([tap.code]);
      else if (k < 0.09) io.keys([]);
      else {
        downAt[tap.code] = t;
        io.keys([tap.code]);
        held = [tap.code];
        tap = null;
        stats.rolls += 1;
      }
      return;
    }
    if (io.me.mode === 'roll' || io.me.mode === 'attack') return;

    const busy = s.state === 'windup' || s.state === 'strike' || s.state === 'charge';
    const now = s.safe || s.guard ? 'reset' : s.open ? 'in' : busy ? 'out' : 'bait';
    if (now !== phase) {
      phase = now;
      if (now === 'bait' || now === 'reset') holdD = draw(...HOLD);
      if (now === 'out') {
        backD = draw(...BACK);
        rolled = false;
      }
      if (now === 'in') swung = false;
    }
    const coming = io.me.vel.x * ux + io.me.vel.y * uz; // (his pace toward it: Vector2, y holds z)
    if (phase === 'out') {
      if (dodge && !rolled && (d < CAUGHT || coming > 1.5)) {
        rolled = true;
        // a roll goes along one key's line only (player.js TAP_AXES): back, or aside — the first that keeps him
        // well on the floor
        const ways = [['KeyS', -ux, -uz], ['KeyA', uz, -ux], ['KeyD', -uz, ux]];
        const fit = ways.find(([, wx, wz]) => Math.hypot(me.x + wx * ROLL - ring.x, me.z + wz * ROLL - ring.z) <= ring.r - 0.4);
        if (fit) {
          const code = fit[0];
          tap = { code, t0: t };
          downAt[code] = t;
          held = [code];
          io.keys([code]);
          return;
        }
      }
      const away = -coming; // (his pace away from it)
      const stopsAt = d + (away > 0 ? (away * away) / (2 * BRAKE) : 0);
      if (stopsAt < backD) {
        const [wx, wz] = backWay(me, ux, uz);
        if (!held.includes('KeyS')) stats.steps += 1;
        const room = ring.r - Math.hypot(me.x - ring.x, me.z - ring.z);
        press(io, t, keysFor(wx, wz, ux, uz), sprint && room > EDGE);
      } else press(io, t, [], false);
      return;
    }
    if (phase === 'in') {
      if (swung) return press(io, t, [], false);
      const off = Math.abs(Math.atan2(Math.sin(Math.atan2(ux, uz) - io.me.facing), Math.cos(Math.atan2(ux, uz) - io.me.facing)));
      const slide = coming > 0 ? (coming * (1 - Math.exp(-ROOT * LAND))) / ROOT : 0; // (how far his feet slide on)
      if (art && !artOff && d <= art.reach && art.ready()) {
        press(io, t, [], false);
        art.fire(io);
        if (art.learns) thrown = { t, scored: io.scored ?? 0 };
        swung = true;
        stats.swings += 1;
        return;
      }
      if (d - slide <= reach && d - slide >= 0.9 && off <= aim) {
        press(io, t, [], false);
        if (fire) fire(io);
        else io.attack();
        swung = true;
        stats.swings += 1;
        return;
      }
      if (!advance) return press(io, t, [], false); // (a spell thrown from where he stands: he waits out the window)
      return press(io, t, ['KeyW'], sprint);
    }
    // bait / reset: kept about holdD off it (going on until he is there, once he has set off) — but never after it
    // toward the chalk: there he waits for it to come back to him
    const going = held.includes('KeyW') ? 'in' : held.includes('KeyS') || held.includes('KeyA') || held.includes('KeyD') ? 'back' : '';
    const cx = me.x - ring.x;
    const cz = me.z - ring.z;
    const outward = (cx * ux + cz * uz) / (Math.hypot(cx, cz) || 1); // (going at it takes him out from the middle)
    const room = ring.r - Math.hypot(cx, cz);
    const mayGo = room > EDGE || outward < 0.3;
    if (mayGo && (d > holdD + 0.5 || (going === 'in' && d > holdD + 0.05))) return press(io, t, ['KeyW'], false);
    if (d < holdD - 0.1 || (going === 'back' && d < holdD)) {
      const [wx, wz] = backWay(me, ux, uz);
      return press(io, t, keysFor(wx, wz, ux, uz), false);
    }
    return press(io, t, [], false);
  }
  return { frame, stats };
}

// the reactions the brief names (seconds) and what the ladder asks of them at each rung (RULINGS R38): rungs 1–3 won
// every time at 250 ms, rung 4 most times, rung 5 at least one bout in three at 200–250 ms
export const REACTIONS = [0, 0.12, 0.2, 0.25];
