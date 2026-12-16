import * as THREE from 'three';
import { createPerson } from '../peaks/people.js';
import { mesh, bakeDeep } from '../meshUtils.js';
import { getState, save } from '../../state/state.js';
import { campusMenu } from '../../ui/campusMenu.js';
import { castVoice, speakLine, stopSpeaking } from '../../ui/speech.js';
import { sfx } from '../../ui/audio.js';
import { BOUTS, SPELLS, LIGHT, startBout, playTurn, intent, itemFor, collectPrizes } from './sparring.js';
import { pageantSet, rivalAt } from './pageant.js';
import './center.css';

const DEAN = { name: 'Dean Linden', woman: true, color: 0x2f7f7a };
const prizeName = bout => {
  const item = itemFor(bout);
  return item.name + (item.minRank ? ' · ' + item.minRank : '');
};

// A native modal keeps movement keys and pointer input off the rest of the
// campus. Its middle is clear for the performance on the actual stage.
function eventDialog() {
  const el = document.createElement('dialog');
  el.className = 'student-event';
  el.setAttribute('aria-label', 'Student Center stage');
  el.innerHTML = `<header><div></div><button type="button">Leave <small>Esc</small></button></header>
    <section><strong></strong><p aria-live="polite"></p><div></div></section>`;
  const score = el.querySelector('header div');
  const title = el.querySelector('strong');
  const line = el.querySelector('p');
  const actions = el.querySelector('section div');
  let respond;
  let closed = false;
  function leave() {
    closed = true;
    respond?.(null);
  }
  el.querySelector('header button').onclick = leave;
  el.oncancel = e => { e.preventDefault(); leave(); };
  el.onkeydown = e => {
    e.stopPropagation();
    if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;
    if (['1', '2', '3'].includes(e.key)) actions.children[Number(e.key) - 1]?.click();
  };
  document.body.append(el);
  el.showModal();
  return {
    status(left, center, right) {
      score.replaceChildren();
      for (const text of [left, center, right]) {
        const span = document.createElement('span');
        span.textContent = text;
        score.append(span);
      }
    },
    ask(heading, words, options) {
      if (closed) return null;
      title.textContent = heading;
      line.textContent = words;
      actions.replaceChildren();
      return new Promise(resolve => {
        respond = resolve;
        for (const [i, opt] of options.entries()) {
          const button = document.createElement('button');
          button.textContent = (options.length > 1 ? (i + 1) + ' · ' : '') + opt.label;
          button.disabled = !!opt.disabled;
          if (opt.hint) {
            const hint = document.createElement('small');
            hint.textContent = opt.hint;
            button.append(hint);
          }
          button.onclick = () => {
            for (const b of actions.children) b.disabled = true;
            respond = null;
            resolve(opt.id);
          };
          actions.append(button);
        }
        actions.querySelector('button:enabled')?.focus();
      });
    },
    // The game calls update() with its actual time step. A slow browser sees
    // the spell land before input reopens, without a parallel animation clock.
    animate(start) {
      if (closed) return false;
      return new Promise(resolve => {
        respond = resolve;
        start(() => resolve(true));
      });
    },
    dispose() {
      el.close();
      el.remove();
    },
  };
}

const QUESTIONS = [
  { id: 'classes', label: 'Where’s my class?', answer: 'Counselor Maren keeps the course list by the gate. A Dragonborn knight can point you to your hall. At the rope crossings, grab the rope and let it carry you across.' },
  { id: 'home', label: 'Where do I live?', answer: 'Look beside the halls of your major. Your lodge knows your eyes. Once you’re in, move the furniture wherever you like. The faculty live up in the trees.' },
  { id: 'friends', label: 'How do I meet people?', answer: 'Try House Row. Ten houses share a green, and every one has its own welcome ritual. Mine involved three paper crowns and a very patient frog.' },
];
const next = [{ id: 'next', label: 'Continue' }];

export function createProgram(theater) {
  const origin = theater.places.stage;
  const effects = buildRing(origin, theater.group);
  const set = pageantSet(theater.group, origin);
  const cast = new Map();
  let actor = null;
  let visitor = null;
  let lineTime = 0;
  let faceClass = false;
  let beat = null;
  let time = 0;
  castVoice(DEAN.name, { sex: 'f', age: 'adult' });

  function stageGuest(guest) {
    actor?.setHidden(true);
    actor = cast.get(guest.name);
    if (!actor) {
      actor = guest !== DEAN ? rivalAt(theater.group, origin, guest) : createPerson({
        id: 'student-center:' + guest.name, woman: guest.woman, parent: theater.group,
        role: 'advisor', facing: 0.45, wear: ['chain', 'spectacles'],
        look: { headdress: 'maiden', plait: 'back', fillet: 0xdeba66, hair: 0x775440 },
        x: origin.x, y: origin.y, z: origin.z - 1.05,
        colors: { primary: guest.color, accent: 0xefd378 },
      });
      cast.set(guest.name, actor);
    }
    actor.setHidden(false);
    actor.nod();
    effects.setRival(guest.color);
  }

  function update(dt, pos, camera) {
    if (!visitor || !actor) return;
    time += dt;
    lineTime -= dt;
    const welcoming = actor === cast.get(DEAN.name);
    actor.update(dt, { gaze: faceClass ? null : { x: pos.x, y: pos.y + 1.35, z: pos.z }, speak: lineTime > 0, chore: beat });
    if (camera) {
      if (faceClass) {
        // Look out from the wings to meet the rest of the class.
        camera.position.set(origin.x - 3.8, origin.y + 2.15, origin.z);
        camera.lookAt(origin.x + 3, origin.y + 0.7, origin.z);
      } else {
        // An eye above the front row. Keep both performers in view on narrow windows.
        const distance = Math.min(7.6, Math.max(welcoming ? 3.5 : 4.35, (welcoming ? 3.2 : 4.6) / camera.aspect));
        camera.position.set(origin.x + distance, origin.y + 1.85, origin.z + Math.sin(time * 0.27) * 0.25);
        camera.lookAt(origin.x, origin.y + 0.59, origin.z);
      }
      visitor.mesh.group.visible = true;
    }
    if (!welcoming) effects.step(time, beat);
    if (!beat) return;
    beat.t += dt;
    if (beat.t >= 0.65 && !beat.answered) {
      beat.answered = true;
      actor.nod();
      if (beat.incoming) sfx.art(beat.spell === 'ward' ? 'ward' : 'force', 0.55);
    }
    if (beat.t >= (beat.incoming ? 1.29 : 0.82)) {
      beat.done();
      beat = null;
    }
  }

  async function orient(panel) {
    stageGuest(DEAN);
    panel.status('Highstrand', 'Orientation', 'The Great Theater');
    sfx.stageTune('lark', 0.45);
    const say = (line, choices = next) => {
      lineTime = 0.055 * line.length;
      speakLine(DEAN.name, line, { tag: 'student-center' });
      return panel.ask(DEAN.name, line, choices);
    };
    const answer = await say('Welcome to Highstrand! Everyone here once got lost on this mountain, including me. What can I help you find?', QUESTIONS);
    if (!answer || !await say(QUESTIONS.find(q => q.id === answer).answer)) return;
    if (!await say('You can swim straight through the falls to the library. Ask Pia for a coffee, then take the trail to the summit. To get back, choose another console on the travel map.', [{ id: 'class', label: 'Meet the class' }])) return;
    faceClass = true;
    visitor.faceYaw(Math.PI / 2);
    actor.turnTo(origin.x + 6, origin.z);
    if (!await say('Everyone, welcome your new classmate! Keep the peace everywhere except during a signed bout on this stage. See you at the summit!', [{ id: 'finish', label: 'Finish orientation' }])) return;
    (getState().studentCenter ??= {}).orientation = true;
    save();
    sfx.applause(0.7);
  }

  async function spar(panel, bout, onPrize) {
    let state = startBout(bout);
    effects.group.visible = true;
    sfx.stageBell(0.45);
    stageGuest(bout.rivals[0]);
    while (!state.result) {
      const rival = bout.rivals[state.rival];
      panel.status('Your light  ' + state.light + '/' + LIGHT, bout.name, rival.name + '  ' + state.strength + '/' + rival.strength);
      const action = await panel.ask(
        'Turn ' + (state.turn + 1) + ' of ' + bout.cues.length + '   ·   Focus ' + state.focus + '/2',
        rival.name + '   ·   ' + intent(bout, state),
        SPELLS.map(spell => ({ ...spell, disabled: spell.id === 'nova' && state.focus < 2 }))
      );
      if (!action) return;
      const turn = playTurn(bout, state, action);
      const played = await panel.animate(done => {
        visitor.startArt({ anim: SPELLS.find(s => s.id === action).anim, time: 0.68 });
        sfx.art(action === 'ward' ? 'ward' : action === 'nova' ? 'boom' : 'cast', 0.6);
        beat = { ...turn, spell: action, done, t: 0 };
      });
      if (!played) return;
      if (turn.next.rival !== state.rival) stageGuest(bout.rivals[turn.next.rival]);
      state = turn.next;
    }

    const win = state.result === 'win';
    let message;
    if (win) {
      const record = (getState().studentCenter ??= {});
      const wins = (record.wins ??= []);
      const already = getState().shop.owned.includes(bout.prize);
      if (!wins.includes(bout.id)) wins.push(bout.id);
      const delivered = collectPrizes(getState());
      save();
      if (delivered.length) onPrize?.();
      const item = itemFor(bout);
      message = already ? 'A fine win! Your prize is already in your collection.'
        : getState().shop.owned.includes(bout.prize) ? 'You won ' + item.name + '. Find it on the rack at home.'
        : 'You won ' + item.name + '. Come back at the rank of ' + item.minRank + ' to collect it.';
      effects.dismiss(1);
      sfx.applause(0.85);
      sfx.questDone();
    } else {
      message = state.light ? 'The bell rang with your rival still standing. Try spending focus earlier.' : 'Your ward went dark. Try blocking the brightest flares.';
      if (!state.light) effects.dismiss(0);
      sfx.stageBell(0.35);
    }
    panel.status('Your light  ' + state.light + '/' + LIGHT, bout.name, bout.rivals[state.rival].name + '  ' + state.strength);
    await panel.ask(win ? 'Victory' : 'Bout over', message, [{ id: 'back', label: 'Leave the stage' }]);
  }

  async function onStage(bout, { player, move, onPrize }) {
    const back = { x: player.pos.x, y: player.pos.y, z: player.pos.z, facing: player.facing };
    const panel = eventDialog();
    try {
      visitor = player;
      time = 0;
      set.visible = true;
      theater.shows.reserveStage(bout?.drop ?? 'drape');
      move({ ...origin, z: origin.z + (bout ? 1.8 : 1.05), facing: Math.PI });
      if (bout) await spar(panel, bout, onPrize);
      else await orient(panel);
    } finally {
      stopSpeaking('student-center');
      if (faceClass) actor.turnBack();
      faceClass = false;
      actor?.setHidden(true);
      // Escape can arrive midway through a cast. Leave the student free to
      // move or open the register again as soon as they step off the stage.
      if (beat && player.mode === 'art') player.mode = 'normal';
      visitor = actor = beat = null;
      lineTime = 0;
      set.visible = false;
      effects.group.visible = false;
      theater.shows.reserveStage(null);
      panel.dispose();
      move(back);
    }
  }

  async function open(context) {
    const { onPrize, toast } = context;
    const delivered = collectPrizes(getState());
    if (delivered.length) {
      save();
      onPrize?.();
      toast('Sent to your rack at home — ' + delivered.join(', '), 'gold');
    }
    const kicker = 'Student Center  ·  The Great Theater';
    const now = theater.shows.now();
    const coming = theater.shows.next();
    const choice = await campusMenu({
      kicker, title: 'The student register',
      body: 'Take any open seat for a performance, or sign up here for an event.',
      choices: [
        { id: 'welcome', label: getState().studentCenter?.orientation ? 'Revisit orientation' : 'Attend orientation', hint: 'Meet Dean Linden on stage' },
        { id: 'bill', label: 'Read the playbill', hint: now ? 'Now playing · ' + now.title : coming ? coming.when + ' · ' + coming.title : 'Music, poetry and plays' },
        { id: 'bouts', label: 'Sign up for sparring', hint: 'Four matches · ' + (getState().studentCenter?.wins?.length ?? 0) + ' won' },
      ],
    });
    if (choice === 'bill') {
      const bill = theater.shows.playbill();
      return campusMenu({ kicker, title: bill.title, body: bill.lines.join('\n') });
    }
    if (choice === 'welcome') return onStage(null, context);
    if (choice !== 'bouts') return;
    const id = await campusMenu({
      kicker, title: 'Stage bouts',
      body: 'Break the other ward before the bell. You cast first. Keep your light above zero. Only your stage ward takes damage.\nAll ranks can compete. We hold each prize here until you reach its rank.',
      choices: BOUTS.map(b => ({
        id: b.id, label: b.name + (getState().studentCenter?.wins?.includes(b.id) ? '   ✓' : ''),
        hint: b.rule + '\nPrize · ' + prizeName(b),
      })),
      close: 'Withdraw',
    });
    const bout = BOUTS.find(b => b.id === id);
    if (bout) await onStage(bout, context);
  }

  return { open, update };
}

// An inlaid wooden circle, a glass ward at each mark and a single flying
// light. The same meshes serve every turn and every match.
function buildRing(origin, parent) {
  const group = new THREE.Group();
  group.name = 'Student Center · ward circle';
  group.position.copy(origin);
  group.visible = false;
  parent.add(group);
  const floor = new THREE.Group();
  const gold = 0xf5ce78;
  const angle = Math.PI * 2;
  for (const [r, color, y] of [[2.58, 0x42231e, 0.011], [2.5, gold, 0.014], [2.45, 0x17464c, 0.018], [2.22, gold, 0.021], [2.2, 0x226366, 0.024]]) {
    floor.add(mesh(new THREE.CircleGeometry(r, 64), color, { y, rx: -Math.PI / 2, shadow: false }));
  }
  for (let i = 0; i < 40; i++) {
    const a = angle * i / 40;
    floor.add(mesh(new THREE.BoxGeometry(0.08, 0.012, 0.08), gold, { x: 2.34 * Math.cos(a), y: 0.025, z: 2.34 * Math.sin(a), ry: a + Math.PI / 4, shadow: false }));
  }
  for (const ry of [0, Math.PI / 4]) {
    const star = new THREE.Group();
    star.rotation.y = ry;
    for (const z of [-0.48, 0.48]) {
      star.add(mesh(new THREE.BoxGeometry(1, 0.01, 0.04), gold, { z, y: 0.035, shadow: false }));
      star.add(mesh(new THREE.BoxGeometry(0.04, 0.01, 1), gold, { x: z, y: 0.035, shadow: false }));
    }
    floor.add(star);
  }
  bakeDeep(floor);
  group.add(floor);

  function light(geometry, color, opacity) {
    const material = new THREE.MeshBasicMaterial({ color, opacity, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    material.userData.own = true;
    const m = new THREE.Mesh(geometry, material);
    group.add(m);
    return m;
  }
  const aqua = 0x76efff;
  const glass = [light(new THREE.IcosahedronGeometry(0.8, 1), aqua, 0.1), light(new THREE.IcosahedronGeometry(0.8, 1), gold, 0.1)];
  const arcs = glass.map(g => light(new THREE.TorusGeometry(0.49, 0.018, 5, 36), g.material.color, 0.7));
  const bolt = light(new THREE.OctahedronGeometry(0.16), aqua, 1);
  const trail = light(new THREE.ConeGeometry(0.13, 0.68, 9), aqua, 0.6);
  const burst = light(new THREE.TorusGeometry(0.68, 0.025, 5, 36), aqua, 0.9);
  return {
    group,
    dismiss(index) {
      glass[index].visible = arcs[index].visible = false;
    },
    setRival(color) {
      for (const obj of [...glass, ...arcs]) obj.visible = true;
      glass[1].material.color.setHex(color);
      arcs[1].material.color.setHex(color);
    },
    step(time, beat) {
      const t = beat?.t ?? -1;
      const returning = t >= 0.62;
      const side = returning ? 1 : -1;
      const pulse = returning ? t - 0.62 : t;
      const firing = returning ? !!beat.incoming : !!beat && beat.spell !== 'ward';
      const scale = beat?.spell === 'nova' && !returning ? 1.8 : 1;
      bolt.visible = trail.visible = firing && pulse >= 0.14 && pulse < 0.48;
      burst.visible = firing && pulse >= 0.48 && pulse < 0.66;
      const tint = glass[returning ? 1 : 0].material.color;
      if (bolt.visible) {
        const f = (pulse - 0.14) / 0.34;
        bolt.material.color.copy(tint);
        bolt.position.set(0, 1 + Math.sin(f * Math.PI) * 0.35, side * (2 * f - 1) * 1.3);
        bolt.rotation.y = time * 12;
        bolt.scale.setScalar(scale);
        trail.material.color.copy(tint);
        trail.rotation.x = side * -Math.PI / 2;
        trail.position.copy(bolt.position);
        trail.position.z -= side * 0.3;
        trail.scale.set(scale, 1, scale);
      }
      if (burst.visible) {
        const f = (pulse - 0.48) / 0.18;
        burst.position.set(0, 0.92, side * 1.8);
        burst.scale.setScalar(f * scale);
        burst.material.opacity = 1 - f;
        burst.material.color.copy(tint);
      }
      for (let i = 0; i < 2; i++) {
        const z = i ? -1.8 : 1.8;
        const defending = beat && (i ? beat.reflected : beat.spell === 'ward');
        glass[i].position.set(0, 0.84, z);
        glass[i].scale.set(0.83, 1.12, 0.83);
        glass[i].rotation.y = time * 0.45;
        glass[i].material.opacity = defending ? 0.46 : 0.075;
        arcs[i].position.set(0, 0.46 + Math.sin(time * 2.2 + i) * 0.12, z);
        arcs[i].rotation.set(Math.PI / 2, 0.12 * Math.cos(time + i), 0);
      }
    },
  };
}
