import { CONFIG } from '../state/config.js';
import { coronationOwed, holdCoronation, heroName } from '../state/state.js';
import { buildFoe } from '../combat/foeMesh.js';
import { solidAt } from '../combat/bump.js';
import { WHO } from './trainerTalk.js';

// The Coronation (v5). The crown is EARNED the moment his virtues reach King
// (state.js addXp: coronationAt, the bells) — this is the ceremony held for it,
// in Sir Warin's yard, whenever he is ready: the men of the village drawn up in
// two lines, the knight who trained him, a knee bent, the crown set on his
// head, and "Long live the King". Held once (state.arc.crowned); he wears the
// crown ever after (player/armor.js `crowned`).
//
// It pays nothing: the crown was paid for already, a real day at a time.

const kingAt = CONFIG.ranks.find((r) => r.title === 'King').totalLevels;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Sir Warin asks whether he is ready (in the speech box; ascent.js stages it). → true: hold it now
export async function ceremonyAsk(t, w, first) {
  if (first) await t.say(WHO, `I am ${WHO}. I train squires in this yard. I have never trained a king — but I know how one is made.`);
  await t.say(WHO, `${w.name || 'Friend'}. ${kingAt} levels of virtue — and every one of them a real day’s work.`);
  await t.say(WHO, 'Nobody gave you this, and nobody can take it back. The village is ready to see it done.');
  const pick = await t.say(WHO, 'There is a crown waiting for you. Are you ready?', { replies: ['I am ready', 'Not yet'] });
  if (pick !== 0) {
    await t.say(WHO, 'Then when you are. It has waited this long.');
    return false;
  }
  return true;
}

// The ceremony itself. Run inside a staged talk (main.js talkTo): the keys are
// withheld and the eye turns about the two of them; this moves the eye, the man
// and the guard, and says the lines. → true once the crown is on his head.
export async function holdCeremony({ game, trainer, fx, sound }) {
  if (!coronationOwed()) return false;
  const { player, orbitCam, caption, callOut, toast, sfx, terrainHeight, world, scene } = game;
  const fade = document.getElementById('fade');
  const post = trainer.yard.post;
  const f = post.facing;
  const ahead = [Math.sin(f), Math.cos(f)]; // the way the knight faces
  const across = [Math.cos(f), -Math.sin(f)];

  fade?.classList.add('show');
  await wait(800);

  // he stands before the knight, turned to him
  const kx = post.x + ahead[0] * 1.75;
  const kz = post.z + ahead[1] * 1.75;
  player.teleport(kx, kz);
  player.faceYaw(f + Math.PI);

  // the guard: the men of the village in two lines down the yard, turned inward
  const guard = [];
  for (let i = 0; i < 8; i++) {
    const row = i % 2 ? 1 : -1;
    const k = Math.floor(i / 2);
    const x = post.x + ahead[0] * (2.9 + k * 1.55) + across[0] * row * 2.05;
    const z = post.z + ahead[1] * (2.9 + k * 1.55) + across[1] * row * 2.05;
    if (solidAt(world.colliders, x, z, 0.45)) continue;
    const body = buildFoe('militia', { seed: 60 + i, look: i });
    body.group.position.set(x, terrainHeight(x, z), z);
    body.group.rotation.y = Math.atan2(-across[0] * row, -across[1] * row);
    body.group.name = 'coronation-guard';
    scene.add(body.group);
    guard.push(body);
  }
  let salute = 0;
  let saluteWant = 0;
  let last = performance.now();
  let raf = 0;
  const tick = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    salute += (saluteWant - salute) * Math.min(1, dt * 4);
    for (const g of guard) g.update(dt, { speed: 0, alert: true, windup: salute });
    raf = requestAnimationFrame(tick);
  };
  tick();

  // The eye. `line` looks back up the aisle at the knight, over the kneeling man's
  // shoulder; less than that swings it round to the north side of the two of them.
  // (Never the south: the knight's pavilion stands there, and the eye would pass
  // through it. Never further off than 8: the reeve's barn is west of the yard.)
  const line = f;
  game.focusOn(post.x + ahead[0] * 1.0, post.z + ahead[1] * 1.0);
  orbitCam.setView(line + 0.2, 0.2, 8);
  orbitCam.glideTo(line - 0.12, 0.17, 7);
  sfx.bells();
  fade?.classList.remove('show');

  caption(`The men of ${CONFIG.realm.village} have come to the yard. Every door in the village stands open.`, 6);
  await wait(3600);
  orbitCam.glideTo(line - 1.15, 0.12, 2.8);
  orbitCam.zoomTo(4.4);
  trainer.speaking(true);
  callOut(WHO, 'Kneel.', { seconds: 3 });
  await wait(700);
  if (player.mode === 'normal') player.startArt({ anim: 'kneel', time: 14.5, turn: false });
  await wait(2700);
  callOut(WHO, 'You came here with nothing. You did the work — day after day, when no one was watching.', { seconds: 4.6 });
  await wait(4700);
  callOut(WHO, 'By those deeds, and by no other right —', { seconds: 3 });
  await wait(3100);

  // the crown
  holdCoronation(); // (the outfit follows the save: the crown is on his head from here)
  const name = heroName();
  callOut(WHO, `— rise, King${name ? ` ${name}` : ''} of ${CONFIG.realm.kingdom}.`, { seconds: 5 });
  trainer.nod();
  saluteWant = 1;
  sound('fanfare', 1);
  sfx.bells();
  const y = terrainHeight(kx, kz);
  fx.sparks(kx, y + 1.5, kz, 'star', 26, 3.4, 0.36, 1.1);
  fx.ring(kx, y + 0.06, kz, 0.4, 5.5, 1.2, 0xffd76a, 0.6);
  orbitCam.glideTo(line - 1.35, 0.08, 2.4);
  orbitCam.zoomTo(3.3);
  await wait(3400);
  trainer.speaking(false);
  caption('“Long live the King!”', 5);
  orbitCam.glideTo(line - 0.08, 0.24, 3.6);
  orbitCam.zoomTo(8);
  for (const at of [0, 500, 1000]) setTimeout(() => fx.sparks(kx + (Math.random() - 0.5) * 3, y + 2 + Math.random(), kz + (Math.random() - 0.5) * 3, 'star', 12, 2.6, 0.3, 0.9), at);
  await wait(4600);

  // and the yard is a yard again
  fade?.classList.add('show');
  await wait(800);
  cancelAnimationFrame(raf);
  for (const g of guard) scene.remove(g.group);
  fade?.classList.remove('show');
  toast(`You are crowned King of ${CONFIG.realm.kingdom}. The crown is yours to wear — and the deeds are still yours to do.`, 'gold');
  return true;
}
