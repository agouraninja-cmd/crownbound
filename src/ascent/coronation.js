import { CONFIG, masterWho } from '../state/config.js';
import { coronationOwed, holdCoronation, heroName } from '../state/state.js';
import { buildFoe, disposeFoe } from '../combat/foeMesh.js';
import { solidAt } from '../combat/bump.js';
import { ceremonyWords } from './mentorTalk.js';
import { lineSaid } from '../ui/speech.js';

// The Coronation (v5; The Four Masters). The crown is EARNED the moment his virtues reach King
// (state.js addXp: coronationAt, the bells) — this is the ceremony held for it, at his mentor's place,
// whenever he is ready: the men of the village drawn up in two lines, the master who trained him, a
// knee bent, the crown set on his head, and "Long live the King". Held once (state.arc.crowned); he
// wears the crown ever after (player/armor.js `crowned`). His mentor asks him first (mentorTalk.js
// ceremonyAsk) and says the words over him in his own voice (ceremonyWords).
//
// It pays nothing: the crown was paid for already, a real day at a time.

const CUT = Symbol('the ceremony was cut short');

// The ceremony itself, at the mark of his mentor's place — `place.ceremony`: { x, y, z, facing, side }, where
// the master stands (y: the ground there, as the place gives it), the way he looks down the aisle, and the
// eye's side (−1: his right). Outdoors, at every place: the master is stood on his mark in the fade and put
// back at his post after. Run inside a staged talk (main.js talkTo): the keys are withheld and the eye turns
// about the two of them; this moves the master, the man, the eye and the guard, and says the lines. → true
// once the crown is on his head.
//
// Every beat is counted by the WORLD's clock — `pause(seconds)` and `later(seconds, fn)` are ascent.js's,
// answered from its update(dt), and `each(fn)` steps the guard with it — never by a timeout: whatever stops
// the world (a panel, a hidden tab) holds the ceremony where it stands, so he cannot be crowned unseen.
// Should the world be left under it (pause → false), it is cut short where it stood: the place is put
// back, and if the crown was not yet on his head it is still owed.
export async function holdCeremony({ game, masters, id, place, fx, sound, pause, later, each }) {
  const master = masters?.[id];
  const mark = place?.ceremony;
  if (!coronationOwed() || !master || !mark) return false;
  const { player, orbitCam, caption, callOut, toast, sfx, world, scene, insides, terrainHeight } = game;
  const groundAt = (x, z, fromY) => (insides ? insides.groundAt(x, z, fromY) : terrainHeight(x, z));
  const fade = document.getElementById('fade');
  const who = masterWho(id);
  const words = ceremonyWords(id, heroName());
  const f = mark.facing;
  const ahead = [Math.sin(f), Math.cos(f)]; // down the aisle: the way the master looks
  const across = [Math.cos(f), -Math.sin(f)];
  // The eye's moves were set for the master's right (side −1, the yard's): mirrored for his left. Each
  // yaw is the aisle's line and an offset; the offset is turned to the mark's side.
  const toSide = -(mark.side ?? -1);
  const yawOf = (offset) => f + offset * toSide;
  const floor = mark.y ?? groundAt(mark.x, mark.z); // (the mark is out of doors: nothing is built over it)
  const beat = async (seconds) => {
    if (!(await pause(seconds))) throw CUT;
  };
  const guard = [];
  let stopGuard = null;
  let crowned = false;

  try {
    fade?.classList.add('show');
    await beat(0.8);

    // the master on his mark, looking down the aisle; the man before him, turned to him — on the mark's
    // floor, whatever floor he came from (teleport finds the floor under his feet)
    master.placeAt(mark.x, mark.z, f, floor);
    const kx = mark.x + ahead[0] * 1.75;
    const kz = mark.z + ahead[1] * 1.75;
    player.pos.y = floor + 0.05;
    player.teleport(kx, kz);
    player.faceYaw(f + Math.PI);
    player.attend = { x: mark.x, z: mark.z }; // (talkTo turned him to the master's post: he stands on his mark now)

    // the guard: the men of the village in two lines down the aisle, turned inward (a spot that is solid
    // on this floor is left empty)
    for (let i = 0; i < 8; i++) {
      const row = i % 2 ? 1 : -1;
      const k = Math.floor(i / 2);
      const x = mark.x + ahead[0] * (2.9 + k * 1.55) + across[0] * row * 2.05;
      const z = mark.z + ahead[1] * (2.9 + k * 1.55) + across[1] * row * 2.05;
      if (solidAt(world.colliders, x, z, 0.45, floor)) continue;
      const body = buildFoe('militia', { seed: 60 + i, look: i });
      body.group.position.set(x, groundAt(x, z, floor + 0.5), z);
      body.group.rotation.y = Math.atan2(-across[0] * row, -across[1] * row);
      body.group.name = 'coronation-guard';
      scene.add(body.group);
      guard.push(body);
    }
    let salute = 0;
    let saluteWant = 0;
    stopGuard = each((dt) => {
      salute += (saluteWant - salute) * Math.min(1, dt * 4);
      for (const g of guard) g.update(dt, { speed: 0, alert: true, windup: salute });
    });

    // The eye: five moves about a spot a pace down the aisle, all on the mark's side, never behind the
    // master; each zoom carried on its glide (glideTo's distance), so a swing never flies out square to
    // the aisle first (the place keeps `free` the box these moves need: layout.js).
    game.focusOn(mark.x + ahead[0] * 1.0, mark.z + ahead[1] * 1.0, floor);
    // set down there at once, under the fade — not eased across from where they talked (from Dame Idonea's
    // lectern at the back of her hall that would carry the eye out through her house's walls)
    orbitCam.snap?.();
    orbitCam.setView(yawOf(0.2), 0.2, 8);
    orbitCam.glideTo(yawOf(-0.12), 0.17, 7, 8);
    sfx.bells();
    fade?.classList.remove('show');

    caption(words.caption, 6);
    await beat(3.6);
    orbitCam.glideTo(yawOf(-1.15), 0.12, 2.8, 4.4);
    master.speaking(true);
    callOut(who, words.kneel, { seconds: 3 });
    await beat(0.7);
    await lineSaid(); // (spoken aloud: his words are heard to their end before the next — speech.js)
    if (player.mode === 'normal') player.startArt({ anim: 'kneel', time: 14.5, turn: false });
    await beat(2.7);
    callOut(who, words.over[0], { seconds: 4.6 });
    await beat(4.7);
    await lineSaid();
    callOut(who, words.over[1], { seconds: 3 });
    await beat(3.1);
    await lineSaid();

    // the crown
    holdCoronation(); // (the outfit follows the save: the crown is on his head from here)
    crowned = true;
    callOut(who, words.rise, { seconds: 5 });
    master.nod();
    saluteWant = 1;
    sound('fanfare', 1);
    sfx.bells();
    const y = groundAt(kx, kz, floor + 0.5);
    fx.sparks(kx, y + 1.5, kz, 'star', 26, 3.4, 0.36, 1.1);
    fx.ring(kx, y + 0.06, kz, 0.4, 5.5, 1.2, 0xffd76a, 0.6);
    orbitCam.glideTo(yawOf(-1.35), 0.08, 2.4, 3.3);
    await beat(3.4);
    master.speaking(false);
    caption('“Long live the King!”', 5);
    orbitCam.glideTo(yawOf(-0.08), 0.24, 3.6, 8);
    for (const at of [0, 0.5, 1]) later(at, () => fx.sparks(kx + (Math.random() - 0.5) * 3, y + 2 + Math.random(), kz + (Math.random() - 0.5) * 3, 'star', 12, 2.6, 0.3, 0.9));
    await beat(4.6);

    // and the place is itself again
    fade?.classList.add('show');
    await beat(0.8);
  } catch (e) {
    if (e !== CUT) throw e;
  } finally {
    stopGuard?.();
    for (const g of guard) {
      scene.remove(g.group);
      disposeFoe(g);
    }
    master.speaking(false);
    master.home();
    fade?.classList.remove('show');
    // (the knee is unbent with the ceremony, whatever its own count says)
    if (player.mode === 'art' && player.art?.anim === 'kneel') player.art.time = 0;
  }
  if (crowned) toast(`You are crowned King of ${CONFIG.realm.kingdom}. The crown is yours to wear — and the deeds are still yours to do.`, 'gold');
  return crowned;
}
