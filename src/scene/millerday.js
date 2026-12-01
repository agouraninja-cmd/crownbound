import { CONFIG } from '../state/config.js';

// The miller's night. By day he walks his rounds about the granary (alive.js
// makeStroll); at night he sleeps in his shed behind it (structures.js
// buildMillerShed). When the clock says bed he leaves his rounds, walks round
// the granary's south corner to his shed, stands aside while its door swings
// out, goes in and pulls it shut after him — and is not seen again till
// morning, when the door opens, he comes out, shuts it behind him and goes
// back to work. Where he ought to be is the clock's to say (millerAbed),
// unless he is pinned (?miller=in|out, the smoke suite's window).

const M = CONFIG.miller;
const LEAF_RATE = 2.2; // radians a second

// Is it the miller's time abed? Pure: before he is up, or after his bedtime.
export function millerAbed(date) {
  const h = date.getHours() + date.getMinutes() / 60;
  return h < M.up || h >= M.abed;
}

// rounds: his makeStroll controller · doorPivot: the shed door's Group ·
// shed: LAYOUT.millerShed · open: the door's open angle (SHED_DOOR.open) ·
// via: the point on his rounds he goes by, clear of the granary (and where he
// takes up his rounds again in the morning: waypoints[viaIndex]) ·
// clock(): the moment the game keeps · pinned: 'in' | 'out' | null
export function createMillerNight({ rounds, doorPivot, shed, open, via, viaIndex, clock, pinned = null }) {
  const c = Math.cos(shed.rotY);
  const s = Math.sin(shed.rotY);
  const at = (u, v) => ({ x: shed.x + u * c + v * s, z: shed.z - u * s + v * c }); // a spot in the shed's own frame
  const faceOut = Math.atan2(c, -s); // looking out of his door (its local +x)
  const faceIn = faceOut + Math.PI;
  // He waits for the door to swing a pace out and to the side of it — the
  // leaf is hung on the -z jamb and sweeps the ground before the doorway.
  const ASIDE = at(shed.halfX + 0.6, 0.6);
  const MOUTH = at(shed.halfX + 0.3, 0.05); // just outside the doorway, lined up to pass through it
  const BED = at(-0.05, 0.1); // inside, by his pallet

  let pin = pinned;
  let where = 'out'; // 'out' | 'going' | 'abed' | 'rising' — while going or rising, a plan is in hand
  let step = null; // what the plan waits on: () => true once it may go on
  let leaf = 0; // the door, radians open
  let leafTo = 0;

  const want = () => (pin ? pin === 'in' : millerAbed(clock()));
  const doorAt = (angle) => Math.abs(leaf - angle) < 0.04;

  const api = {
    onSound: null, // (kind 'creak' | 'shut', at { x, z }) the door, for main.js to sound as loud as it is near
    // abed and out of sight behind his shut door (E at his shed finds him asleep)
    abed: () => where === 'abed',
    state: () => ({ where, leaf, leafTo, pin, hidden: rounds.hidden() }),
    pin(v) {
      pin = v;
    },
    // put him abed (or out) at once, no walk — a load at night, or the suite
    settle(inBed) {
      step = null;
      leaf = leafTo = 0;
      if (inBed) {
        rounds.place(BED.x, BED.z, faceIn);
        rounds.hold(faceIn);
        rounds.setHidden(true);
        where = 'abed';
      } else {
        rounds.setHidden(false);
        rounds.place(via.x, via.z, via.face);
        rounds.rejoin(viaIndex);
        where = 'out';
      }
    },
    update(dt) {
      // the door swings toward where it is meant to be
      const d = leafTo - leaf;
      leaf += Math.sign(d) * Math.min(Math.abs(d), LEAF_RATE * dt);
      doorPivot.rotation.y = leaf;

      if (step) {
        if (step()) step = null;
        return;
      }
      if (where === 'out' && want()) goToBed();
      else if (where === 'abed' && !want()) getUp();
    },
  };

  const door = (to) => {
    leafTo = to;
    api.onSound?.(to > 0 ? 'creak' : 'shut', at(shed.halfX, 0));
  };

  function goToBed() {
    where = 'going';
    let phase = 'walking';
    rounds.errand([via, ASIDE], () => {
      rounds.hold(faceOut + 0.9); // turned to the door, stood clear of its swing
      door(open);
      phase = 'opening';
    });
    step = () => {
      if (phase === 'opening' && doorAt(open)) {
        phase = 'in';
        rounds.errand([MOUTH, BED], () => {
          rounds.hold(faceOut); // turns to pull it to
          door(0);
          phase = 'shutting';
        });
      }
      if (phase === 'shutting' && doorAt(0)) {
        rounds.setHidden(true);
        where = 'abed';
        return true;
      }
      return false;
    };
  }

  function getUp() {
    where = 'rising';
    rounds.place(BED.x, BED.z, faceOut);
    rounds.hold(faceOut);
    rounds.setHidden(false);
    door(open);
    let phase = 'opening';
    step = () => {
      if (phase === 'opening' && doorAt(open)) {
        phase = 'out';
        rounds.errand([MOUTH, ASIDE], () => {
          door(0); // pulled shut behind him as he goes
          rounds.errand([via], () => rounds.rejoin(viaIndex));
          phase = 'away';
        });
      }
      if (phase === 'away' && doorAt(0) && !rounds.onErrand()) {
        where = 'out';
        return true;
      }
      return false;
    };
  }

  // a load in the night finds him already abed: no walk to watch
  if (want()) api.settle(true);
  return api;
}
