import './ascent.css';
import { CONFIG } from '../state/config.js';
import {
  getState,
  onChange,
  getPath,
  pathId,
  pathLevel,
  pathPower,
  armorShare,
  canChoosePath,
  choosePath,
  learnArt,
  artToBuild,
  setArtToBuild,
  focusInHand,
  setFocus,
  taskState,
  takeTask,
  finishTask,
  militiaRaised,
  canRaiseMilitia,
  raiseMilitia,
  militiaStrength,
  knownFolk,
  coronationOwed,
  isCrowned,
  hasMet,
  meet,
  heroName,
  STAT_NAMES,
} from '../state/state.js';
import { PATHS, PATH_ORDER, ARTS, FOCI, FOCUS_ORDER, artById, artsOf, artStatus, nextLesson, armorTier, rankStep, builtAtBench } from '../state/paths.js';
import { regionAt, ROAD } from '../scene/realm.js';
import { createArtFx } from '../combat/artFx.js';
import { createArts } from '../combat/arts.js';
import { createFoes } from '../combat/foes.js';
import { blowLanded, blowTaken } from '../state/gear.js';
import { wornGear } from '../state/gear.js'; // (what he wears of the smith's work, for dress(): GEAR-looks)
import { buildArmor } from '../player/armor.js';
import { createTrainer } from './trainer.js';
import { createArc } from './arc.js';
import { holdCeremony, ceremonyAsk } from './coronation.js';
import { initArtBar, setPathLine, drawArtBar, nudgeArt } from './hudArts.js';
import * as warin from './trainerTalk.js';
import { setCharacterView, characterStage } from '../ui/character.js';
import { talking, leave as leaveTalk } from '../ui/talk.js';

// The Ascension Arc, wired into the game (v5). main.js gives this one handle
// (`game`: the scene, the player, the world, its own staging and toasts) and
// calls back at a few places — each step, each frame, a swing, E, a death, a
// journey. Everything else of v5 is reached from here:
//   the Four Paths       state/paths.js (what they are) · combat/arts.js (what an art does)
//   his outfit           player/armor.js (dress())
//   Sir Warin's yard     ascent/trainer.js (his body, the pells) · trainerTalk.js (his words)
//   the Ascension's work ascent/arc.js (wolves, boar, bandits, militia) · combat/foes.js
//   the Coronation       ascent/coronation.js
//
// The keys: 1–6 the arts of his path · F (or a click) what is in his hand — for a
// wizard with wand, book or staff, a Spark; for a swordsman in the air, the
// Falling Cut · X a wizard's spellcaster changed (wand → book → staff → weapon).
//
// MARTIA (2026-12-07; CORE-fight's — RULINGS R5, R16, R17, R19, R24, R26, R28):
//   game.wear      optional { blowLanded(target), blowTaken() }: handed to foes.js AND arts.js (one object); absent
//                  (main.js passes none), gear.js's own two. blowTaken() is called here for a foe's blow that
//                  player.takeDamage does not turn away (he is not invulnerable, a ghost, down or riding).
//   cityGap        foes.js is handed world.martia.gap (no fight in the city's streets: CITY_LINE); none, no city.
//   blocked words  'peace' names the place he stands in (Highstrand, or the city's streets); 'ring' says the
//                  ring's own line (arts.ring(): CLUB's words, handed in by its spar foe).
//   addTarget(target) → remove()   a target from outside (the smithy's test post): arts.js's own shape with
//                  hostile false (a hostile one throws). It is struck by arts and the plain swing beside the
//                  dummy and the pells, never wears the blade, and remove() takes it away again.
//   homeObjects() → [{ id, object }]  what of the village's world the city hides while he is inside its walls:
//                  'warin-yard' (the training yard), 'warin' (Sir Warin) and 'foes' (the foes' root: every foe's
//                  body but the ring's duelist's). BODY wraps each with world.js homeHandle; nothing is hidden here.
//   A spar foe's touches show no damage number.

// gear.js's own two wear hooks (RULINGS R5, R24), called through its live bindings
const GEAR_WEAR = { blowLanded: (target) => blowLanded(target), blowTaken: () => blowTaken() };

const SFX_OWN = new Set(['growl', 'yelp', 'howl', 'grunt', 'squeal', 'clash', 'oof', 'horn', 'learned', 'fanfare']);
const DEATH = {
  wolves: 'You wake up on your straw cot, aching. The wolves are still in the wood.',
  boar: 'You wake up on your straw cot, aching all over. The boar is still out there.',
  bandits: 'You wake up on your straw cot, aching. The bandits still hold the road.',
};

export function initAscent(game) {
  const { scene, player, world, rats, dummy, orbitCam, terrainHeight, toast, caption, callOut, sfx, showDamage, runTalk, talkTo } = game;
  const sound = (name, k = 1) => (SFX_OWN.has(name) ? sfx[name](k) : sfx.art(name, k));
  // a talk staged where the two stand (main.js talkTo), its script run in the speech box: → what the script returned
  // (null if it was left part-way). `after`, if given, runs once the box has closed, the keys still withheld.
  async function staged(npc, script, { onVoice = null, after = null } = {}) {
    let out = null;
    await talkTo(npc, async () => {
      await runTalk(async (t) => (out = await script(t)), { onVoice, you: () => heroName() || 'You' });
      if (after) await after(out);
    });
    return out;
  }
  const colliders = () => world.colliders;
  const inVillage = () => game.place() === 'village';
  const wear = game.wear ?? GEAR_WEAR; // (one object for foes.js and arts.js: a bench hands in counters)

  // ---------- a moment later, by the WORLD's clock ----------
  // What the Ascension does "a moment after" is counted in update(dt), never by a timeout: a
  // panel, a deed's lock or a hidden tab holds it where it stands, a slow frame cannot skip it,
  // and a test that steps the world by hand sees it. `pause` is awaited by a scene being played
  // out (the Coronation) and must ALWAYS come back — so when this world stops being stepped (a
  // fall, a journey) dropWaits() answers every pause at once with false ("cut short") and
  // forgets the rest.
  const waits = [];
  const later = (seconds, fn, must = false) => waits.push({ left: seconds, fn, must });
  const pause = (seconds) => new Promise((resolve) => later(seconds, resolve, true));
  let playing = null; // a scene being played out, stepped with the world: (dt) => void
  const each = (fn) => {
    playing = fn;
    return () => {
      if (playing === fn) playing = null;
    };
  };
  function stepWaits(dt) {
    for (let i = waits.length - 1; i >= 0; i--) {
      const w = waits[i];
      if ((w.left -= dt) > 0) continue;
      waits.splice(i, 1);
      w.fn(true);
    }
    playing?.(dt);
  }
  function dropWaits() {
    for (const w of waits.splice(0)) if (w.must) w.fn(false);
  }

  initArtBar();
  setCharacterView(() => ({ hp: player.hp, maxHp: player.maxHp })); // (the Character tab's Health row)
  const fx = createArtFx(scene);
  const armor = buildArmor(player.mesh);

  // ---------- Sir Warin and his yard ----------
  const trainer = createTrainer({ scene, colliders: world.colliders, groundAt: terrainHeight, sound, fx });
  world.interactables.push(trainer.spot, trainer.bench);

  // ---------- the foes, and the work they are met in ----------
  let lastHurt = null; // which band last drew blood, and when (for the word said when he wakes at home)
  let clock = 0;
  const number = (target, damage) => {
    if (damage < 0.05) return;
    showDamage(target.x, terrainHeight(target.x, target.z) + (target.top ?? 1) + 0.4, target.z, damage);
  };
  const foes = createFoes({
    scene,
    player,
    colliders,
    groundAt: terrainHeight,
    // no fight in Martia's streets: the gap to the city's walls (the static front answers before the city loads)
    cityGap: world.martia?.gap ? (x, z) => world.martia.gap(x, z) : null,
    wear,
    hooks: {
      hurt(amount, x, z, f) {
        lastHurt = { band: f?.band, at: clock };
        // (a blow player.takeDamage turns away — he is past harm, a ghost, down or in the saddle — wears nothing)
        const felt = !(player.invulnerable || player.ghost || player.hp <= 0 || player.riding);
        player.takeDamage(amount, x, z);
        if (felt) wear.blowTaken();
      },
      sound,
      struck: (f, amount) => number(f.target, amount),
      died: (f) => arc.died(f),
      noticed: (f) => arc.noticed(f),
      truceBroken: () => arc.truceBroken(),
      fx,
    },
  });
  const arc = createArc({
    scene,
    player,
    foes,
    fx,
    colliders,
    groundAt: terrainHeight,
    hooks: {
      toast,
      caption,
      sound,
      // a talk staged where the two of them stand (the bandits' chief, come out to parley)
      talk: (npc, script) => staged(npc, script),
      // he stoops to a job of work: a fire lit, a pit covered
      act(anim, seconds) {
        if (player.mode === 'normal' && !player.airborne) player.startArt({ anim, time: seconds, turn: false });
      },
      paid() {},
      // the keys are his and he is on his feet (not fallen, not being carried home spent)
      free: () => player.isEnabled() && player.hp > 0,
      // the talk in hand is over (steel drawn under the truce it was held under)
      leaveTalk,
    },
  });
  world.interactables.push(...arc.spots);

  // ---------- what an art may strike ----------
  // the rats, the straw dummy by the hovel, the yard's pells and butt, and whatever of the Ascension is abroad
  const dummyTarget = {
    x: dummy.x,
    z: dummy.z,
    r: dummy.radius,
    top: 1.8,
    alive: true,
    hostile: false,
    hit(damage, fromX, fromZ) {
      dummy.hit(fromX, fromZ);
      return true;
    },
  };
  const fixed = [dummyTarget, ...trainer.targets];
  const extra = []; // targets from outside (addTarget: the smithy's test post)
  const targets = () => (inVillage() ? [...rats.targets, ...fixed, ...extra, ...foes.targets()] : []);
  // a target from outside, struck as the dummy is: → a function that takes it away again
  function addTarget(target) {
    if (!target || typeof target.hit !== 'function') throw new Error('addTarget: a target is { x, z, r, top, alive, hostile: false, hit() }');
    if (target.hostile) throw new Error('addTarget: a target from outside is never hostile (it would wear the blade)');
    extra.push(target);
    return () => {
      const i = extra.indexOf(target);
      if (i >= 0) extra.splice(i, 1);
    };
  }

  // ---------- the arts ----------
  let shown = null; // a device in his hands for the length of a cast (the artificer's crossbow)
  let shownLeft = 0;
  let toShow = null; // the art just taught: Sir Warin wants to see it done
  const told = {}; // a refusal's line, not said over and over: reason → when
  const say = (key, text, style = '') => {
    if (clock - (told[key] ?? -99) < 3.5) return;
    told[key] = clock;
    toast(text, style);
  };
  const virtueName = (id = pathId()) => STAT_NAMES[PATHS[id].virtue];

  const arts = createArts({
    player,
    fx,
    targets,
    colliders,
    groundAt: terrainHeight,
    camYaw: () => orbitCam.getYaw(),
    wear,
    hooks: {
      struck: (target, damage) => {
        if (!target.spar) number(target, damage); // (the ring scores touches: no number over the duelist)
      },
      used(art) {
        if (art.id !== toShow || !trainer.within(player.pos.x, player.pos.z, 7)) return;
        toShow = null;
        later(0.9, () => {
          trainer.nod();
          callOut(warin.WHO, warin.praise(art), { seconds: 5 });
        });
      },
      blocked(why, art) {
        nudgeArt(art.id);
        if (why === 'cooling') return;
        // (the keys never ask for an art at Highstrand — see the key handler — so the first is said only to a
        // call made past them: the test world's, a check's; at home he is peaceful only where the city holds him)
        if (why === 'peace') say(why, game.place() === 'campus' ? 'No arts at Highstrand. It is a place of peace.' : `No arts in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.`);
        else if (why === 'ring') {
          const line = arts.ring(); // (CLUB's own words, handed in by the ring's spar foe)
          if (line) say(why, line);
        }
        else if (why === 'stamina') say(why, 'Too worn out for that. Earn your strength back — the Quest Board is waiting.', 'grim');
        else if (why === 'unarmed') say(why, 'Your hands are empty. Take a weapon down from the rack by your door.');
        else if (why === 'great') say(why, `${art.name} is too great a spell for bare hands. Take up your wand, book or staff (X).`);
        else if (why === 'focus') say(why, `You need your wand, book or staff in hand to cast (X). Bare hands come with the rank of ${CONFIG.paths.handsFrom}.`);
        else if (why === 'unlearned') {
          const level = pathLevel();
          if (building === art.id) say(why, warin.toBuild(art)); // (taught, and not yet made at the bench)
          // (a device waiting at the bench is built before anything more is taught)
          else if (level >= art.level && building) say(why, `First build the ${artById(building).name} at the workbench. Then ${warin.WHO} will teach you ${art.name}.`);
          else if (level >= art.level) say(why, `${warin.WHO} can teach you ${art.name} now. Find him in ${warin.YARD}.`);
          else say(why, `${art.name} is taught at ${virtueName(art.path)} level ${art.level}. Yours is ${level}.`);
        }
      },
      sound,
      shake: (k) => orbitCam.shake(k),
      tip: (out) => armor.tip(out),
      show(item, seconds) {
        shown = item;
        shownLeft = seconds;
        hand();
      },
    },
  });
  // (F at Highstrand never comes this far: player.js turns a swing away in a place of peace)
  player.onAttack = () => (inVillage() ? arts.attack() : false);

  // ---------- his outfit ----------
  // a device shown for a cast, put away with the cast cut short (a fall; a journey, which is not stepped)
  function putAway() {
    shown = null;
    shownLeft = 0;
    hand();
  }

  // what is in his hand beside his weapon: a device shown for a cast, else a wizard's spellcaster
  function hand() {
    const item = shown ?? focusInHand();
    armor.setHand(item);
    player.implement = item;
  }
  function dress() {
    const s = getState();
    const id = pathId();
    armor.set({ path: id, tier: armorTier(s.rank), crowned: isCrowned() });
    armor.setMetal(wornGear(s).armor); // the worn layer of the smith's work over the outfit (GEAR-looks; none: nothing drawn)
    player.armor = armorShare();
    hand();
    setPathLine(id ? PATHS[id].name : null);
  }
  dress();

  // X: a wizard's spellcaster changed — wand, book, staff, and back to his weapon
  function cycleFocus() {
    if (pathId() !== 'wizard' || player.mode !== 'normal') return;
    const order = [...FOCUS_ORDER, null];
    const next = order[(order.indexOf(focusInHand()) + 1) % order.length];
    if (!setFocus(next)) return;
    sound('clink', 0.5);
    toast(next ? warin.focusLine(next) : 'Your weapon is back in your hand. (X takes up the wand again.)', '');
  }

  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    if (!player.isEnabled() || game.isPanelOpen()) return;
    // These keys are the village world's. At Highstrand they do nothing and say nothing — a class's
    // menus and quick questions are answered with the digits while he walks the room (the keys his) —
    // and wherever a talk is in hand, its replies own them.
    if (!inVillage() || talking()) return;
    const digit = /^(?:Digit|Numpad)([1-6])$/.exec(e.code);
    if (digit) {
      if (getPath()) arts.use(Number(digit[1]));
    } else if (e.code === 'KeyX') {
      cycleFocus();
    }
  });

  // ---------- what he is told as he rises ----------
  const quiet = !game.introductions; // (?intro=0: the smoke suite's other scenarios stand on saves of every rank)
  let rank = getState().rank;
  let lessonReady = nextLesson(pathId(), pathLevel(), getPath()?.learned ?? {})?.id ?? null;
  let seenWarin = false; // he has been to Sir Warin this sitting: the mark that led him there is put away
  let building = artToBuild(); // an artificer's art, taught and waiting to be made at the bench (kept in the save)
  let takenNow = null; // work taken, or asked after, this sitting: its mark is shown from the yard on

  onChange((reason) => {
    if (reason === 'path' || reason === 'arc' || reason === 'gear') dress(); // ('gear': what he wears of the smith's work changed — player.armor is kept, not asked for each blow)
    if (reason === 'path') building = artToBuild(); // (learned, or the path itself changed in the test world)
    if (reason !== 'stats' && reason !== 'path') return;
    const s = getState();
    if (s.rank !== rank) {
      const up = rankStep(s.rank) > rankStep(rank);
      rank = s.rank;
      dress();
      if (up && !quiet) {
        if (s.rank === CONFIG.paths.minRank && !getPath()) setTimeout(() => toast(warin.became(), 'gold'), 1400);
        else if (s.rank === 'Knight' || s.rank === 'Lord') setTimeout(() => toast(risen(s.rank), 'gold'), 1400);
        else if (s.rank === 'King') setTimeout(() => toast(`${warin.WHO} is waiting in the training yard. There is a crown to be set on your head.`, 'gold'), 5200);
      }
    }
    const next = nextLesson(pathId(), pathLevel(), getPath()?.learned ?? {})?.id ?? null;
    // (not said of the first art of a path chosen in this very talk: Sir Warin is that moment teaching
    // it — "Now. Your first lesson." An art that stands ready BEHIND one just learned is still told.)
    const beingTaught = talkingWithHim && lessonReady === null;
    if (next && next !== lessonReady && !quiet && !beingTaught) setTimeout(() => toast(warin.hasLesson(artById(next)), 'gold'), 1800);
    lessonReady = next;
  });
  const risen = (r) => {
    const id = pathId();
    if (!id) return `You are a ${r}. ${warin.WHO} has work for a ${r} — and you have still not chosen a path.`;
    const hands = id === 'wizard' && r === CONFIG.paths.handsFrom ? ', and your bare hands can cast' : ''; // (a wizard's, from that rank on)
    return r === 'Knight'
      ? `You are a Knight. Your ${PATHS[id].name.toLowerCase()}’s outfit is the heavier for it${hands} — and ${warin.WHO} has harder work.`
      : `You are a Lord. Your ${PATHS[id].name.toLowerCase()}’s outfit is the finest there is${hands} — and ${warin.WHO} has work only a Lord can do.`;
  };
  // A word at each load of what waits in the yard — said once, in the village. A load may begin him
  // on a peak at Highstrand (he is where he left off), and for its first moments such a load is still
  // on its way there behind the fade: the word keeps until he is home (onPlace, below). Nor is it said
  // under a deed's lock, or with one about to come down (game.covered): it is looked at again until the
  // sheet has lifted.
  let wordOwed = !quiet;
  function sayWhatWaits() {
    if (!wordOwed || !inVillage() || game.onTheRoad?.()) return;
    if (game.covered?.()) {
      setTimeout(sayWhatWaits, 1800);
      return;
    }
    wordOwed = false;
    if (coronationOwed()) toast(`${warin.WHO} is waiting in the training yard. There is a crown to be set on your head.`, 'gold');
    else if (canChoosePath()) toast(warin.owes(), 'gold');
    else if (building) toast(warin.toBuild(artById(building)), '');
    else if (lessonReady) toast(warin.hasLesson(artById(lessonReady)), '');
  }
  if (wordOwed) setTimeout(sayWhatWaits, 5200);

  // ---------- Sir Warin, spoken with ----------
  const squireAt = CONFIG.ranks.find((r) => r.title === CONFIG.paths.minRank).totalLevels;
  function words() {
    const s = getState();
    const total = Object.values(s.stats).reduce((n, v) => n + v.level, 0);
    return {
      name: heroName(),
      met: hasMet('warin'),
      rank: s.rank,
      stats: s.stats,
      levelsToSquire: Math.max(1, squireAt - total),
      path: pathId(),
      level: pathLevel(),
      learned: getPath()?.learned ?? {},
      building, // an artificer's device, taught and not yet made at the bench: not taught a second time
      hour: game.hour(),
      wounded: player.hp < player.maxHp * 0.6,
      choose: (id) => choosePath(id),
      bring: () => dress(),
      teach(art) {
        if (!learnArt(art.id)) return false;
        toShow = art.id;
        sfx.learned();
        return true;
      },
      atBench: (art) => builtAtBench(art),
      build(art) {
        building = art.id;
        setArtToBuild(art.id);
      },
      work() {
        const job = arc.work();
        // The work in hand is marked from the yard on once he has asked after it: taken in this talk
        // (the mark is shown at once), or taken on another day and asked about again — "Follow the
        // mark" is said to a man who has a mark to follow.
        const inHand = () => ['wolves', 'boar', 'bandits'].find((id) => taskState(id) === 'taken') ?? null;
        takenNow = inHand() ?? takenNow;
        const replies = job.replies?.map((r) => ({
          ...r,
          run: () => {
            const after = r.run?.();
            takenNow = inHand() ?? takenNow;
            return after;
          },
        }));
        return { ...job, replies };
      },
    };
  }

  // The Coronation, held. Its beats are counted by the world's clock (so nothing can crown him
  // unseen), and while it runs main.js lets no deed's lock come down over it (`busy`).
  let crowning = false;
  async function crownHim() {
    if (crowning) return false;
    crowning = true;
    try {
      return await holdCeremony({ game, trainer, fx, sound, pause, later, each });
    } finally {
      crowning = false;
    }
  }

  let talkingWithHim = false;
  async function talkWithWarin() {
    if (talkingWithHim) return;
    talkingWithHim = true;
    seenWarin = true;
    try {
      await staged(
        trainer.npc,
        async (t) => {
          const w = words();
          const first = !w.met;
          if (first) meet('warin'); // (a talk left part-way is still an introduction made)
          let opening = null;
          if (coronationOwed()) {
            if (await ceremonyAsk(t, w, first)) return 'crown';
            opening = 'Was there something else?'; // (the crown put off: he is still the man's teacher)
          }
          if (!w.path) {
            if (!canChoosePath()) return warin.peasant(t, w);
            // (the crown's asking, put off, was his introduction: the choosing does not make it again)
            const id = await warin.choosing(t, { ...w, met: w.met || !!opening });
            if (!id) return null;
            const art = nextLesson(id, pathLevel(), getPath().learned);
            if (art) await warin.lesson(t, words(), art);
            return null;
          }
          return warin.visit(t, { ...w, met: true, opening });
        },
        {
          onVoice: (who, on) => trainer.speaking(on && who === warin.WHO),
          // the crowning itself: once the box has closed, with the keys still withheld
          after: async (said) => {
            trainer.speaking(false);
            if (said === 'crown') await crownHim();
          },
        }
      );
    } finally {
      talkingWithHim = false;
      trainer.speaking(false);
    }
  }

  // an artificer makes what he has been taught: a minute's work at the bench, and it is his
  function buildAtBench() {
    const art = artById(building);
    if (!art || player.mode !== 'normal' || player.airborne) return;
    player.faceYaw(trainer.bench.facing);
    player.startArt({ anim: 'craft', time: 2.6, turn: false });
    for (const at of [0.45, 0.95, 1.45, 1.95]) later(at, () => sfx.tap(0.7));
    later(2.3, () => {
      if (building !== art.id || !learnArt(art.id)) return;
      building = null;
      toShow = art.id;
      sfx.learned();
      toast(`You have built the ${art.name}. Press ${art.slot} to use it.`, 'gold');
    });
  }

  // ---------- E ----------
  const mine = new Set(['warin', 'bench', 'watchfire', 'wolfpit', 'parley']);
  function interact(a) {
    // (his body is still an art's — a cut not finished, a leap not landed: E waits for it, or a talk
    // would begin with him thrown into the air under the speech box)
    if (player.mode === 'art' || player.airborne) return;
    if (a.id === 'warin') talkWithWarin();
    else if (a.id === 'bench') buildAtBench();
    else arc.act(a);
  }
  // what the prompt says of each (main.js reads `label`)
  function labels() {
    trainer.spot.label = hasMet('warin') ? `talk with ${warin.WHO}` : 'talk with the knight';
    const art = artById(building);
    trainer.bench.off = !art || !!getPath()?.learned?.[building]; // (read by truth, as artToBuild() reads it)
    trainer.bench.label = art ? `build the ${art.name}` : 'the workbench';
    for (const s of arc.spots) s.label = arc.promptFor(s);
  }

  // ---------- the mark that shows him the way ----------
  // (only what he has yet to find: put away once he has been there this sitting)
  function waymark() {
    if (quiet || !inVillage()) return null;
    const here = regionAt(player.pos.x, player.pos.z);
    const toWarin = (label) => ({ id: 'warin', label, at: () => trainer.spot, raise: 2.8, where: 'village' });
    if (here === 'village' && !seenWarin) {
      if (coronationOwed()) return toWarin('Your coronation');
      if (canChoosePath()) return toWarin(warin.WHO);
    }
    // The work in hand leads once he has been sent to it this sitting ("Follow the mark"), and always out on
    // the road; else, in the village, a device waiting at the bench.
    const site = arc.waymark();
    if (site && (here !== 'village' || takenNow)) return { id: site.id, label: site.label, at: () => site, raise: site.raise, where: 'village' };
    if (building && !trainer.bench.off) return { id: 'bench', label: 'The workbench', at: () => trainer.bench, raise: 2.2, where: 'village' };
    return null;
  }

  // the small word under an art's tile: when it will be taught, who teaches it — or, for an artificer's
  // device taught and not yet made, where it is built — and a wizard's empty hand
  const tileNote = (b) =>
    b.state === 'locked'
      ? `${virtueName(b.art.path)} ${b.art.level}`
      : b.state === 'unlearned'
        ? b.art.id === building
          ? 'build at bench'
          : building
            ? 'bench first' // (the device waiting there is built before anything more is taught)
            : `ask ${warin.WHO}`
        : b.state === 'nofocus'
          ? 'X: spellcaster'
          : '';

  // ---------- each step (the village's sim: paused under a panel) ----------
  let barIn = 0;
  let mounted = false;
  function update(dt) {
    clock += dt;
    stepWaits(dt);
    // In the saddle no foe can reach him and he casts nothing — so nothing of his fights on for him
    // either: what he had set down, and whatever is in the air, is put away as he mounts.
    if (!!player.riding !== mounted) {
      mounted = !!player.riding;
      const a = mounted ? arts.state() : null;
      if (a && a.zones + a.traps + a.turrets + a.bolts + a.stars + a.queue > 0) {
        arts.reset();
        toast('As you mount, what you had set down is put away. Nothing of yours fights on while you ride.', '');
      }
    }
    if (shownLeft > 0 && (shownLeft -= dt) <= 0) {
      shown = null;
      hand();
    }
    trainer.update(dt, player.pos);
    foes.update(dt);
    arc.update(dt);
    arts.update(dt);
    labels();
    if ((barIn -= dt) <= 0) {
      barIn = 0.12;
      drawArtBar(arts.bar(), !!getPath(), tileNote);
    }
  }

  return {
    update,
    // the bars over the foes: placed each frame, after the camera has settled
    frame: (camera) => foes.frame(camera),
    // the plain swing of his weapon, landing (main.js player.onAttackSwing)
    swing: () => arts.swing(),
    owns: (a) => mine.has(a.id),
    interact,
    waymark,
    // he has fallen: everything in the air is taken down, and the bands will be whole again
    fell() {
      dropWaits();
      arts.reset();
      arc.reset();
      putAway();
    },
    deathLine: () => (lastHurt && clock - lastHurt.at < 8 ? DEATH[lastHurt.band] ?? null : null),
    // a journey: away from the village's world nothing of this is stepped
    onPlace(id) {
      if (id !== 'village') dropWaits(); // (this world is not stepped from here on: nothing may be left waiting on it)
      arts.reset();
      arc.reset();
      putAway();
      drawArtBar(id === 'village' ? arts.bar() : [], id === 'village' && !!getPath(), tileNote);
      foes.showBars(id === 'village');
      if (id === 'village' && wordOwed) setTimeout(sayWhatWaits, 1800); // (home, with the load's word still unsaid)
    },
    dress,
    talkWithWarin,
    addTarget,
    // what the city hides of the village's world while he is inside its walls (BODY: world.js homeHandle)
    homeObjects: () => [
      { id: 'warin-yard', object: trainer.yard.group },
      { id: 'warin', object: trainer.knight.group },
      { id: 'foes', object: foes.root },
    ],
    // for the Proving Ground and the smoke suite
    arts,
    foes,
    arc,
    trainer,
    armor,
    fx,
    // the ceremony alone, staged as a talk is (the Proving Ground's `crown`)
    crown: () => talkTo(trainer.npc, () => crownHim()),
    // a scene of the Ascension's is being played out (the Coronation): no deed's lock comes down over it
    busy: () => crowning,
    state: () => ({ path: pathId(), level: pathLevel(), building, toShow, armor: player.armor, hand: armor.hand?.() ?? null, seenWarin, arts: arts.state(), arc: arc.state() }),
    setBuilding(id) {
      building = id;
      setArtToBuild(id);
    },
    figure: characterStage, // the Character tab's figure, while it is open
    // the paths' own tables and the save's own rules, for the smoke suite to read and to try
    rules: { PATHS, PATH_ORDER, ARTS, FOCI, artById, artsOf, artStatus, nextLesson, armorTier, canChoosePath, choosePath, learnArt, pathPower, armorShare, taskState, takeTask, finishTask, militiaRaised, canRaiseMilitia, raiseMilitia, militiaStrength, knownFolk, coronationOwed, isCrowned },
    // where the Proving Ground's `tp` may set him down
    places() {
      const f = trainer.yard.post.facing;
      const before = (d, side) => {
        const a = ROAD.at(d);
        return { x: a.x + a.dz * side, z: a.z - a.dx * side };
      };
      return {
        yard: { x: trainer.spot.x + Math.sin(f) * 4.2, z: trainer.spot.z + Math.cos(f) * 4.2 },
        warin: { x: trainer.spot.x + Math.sin(f) * 2.1, z: trainer.spot.z + Math.cos(f) * 2.1 },
        bench: { x: trainer.bench.x, z: trainer.bench.z },
        wolves: before(CONFIG.arc.wolves.at - 26, 0), // on the road, short of their clearing
        boar: before(CONFIG.arc.boar.at - 26, 0),
        bandits: before(CONFIG.arc.bandits.at - 24, 2), // on the road by their toll post, short of the camp
      };
    },
  };
}
