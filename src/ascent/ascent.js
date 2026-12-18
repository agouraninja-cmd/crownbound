import './ascent.css';
import { CONFIG, MASTER_ORDER, masterWho, masterOfPath, pathOfMaster } from '../state/config.js';
import {
  getState,
  onChange,
  getTraining,
  mentorId,
  titlePath,
  canChooseMentor,
  chooseMentor,
  virtueLevelOf,
  pathPower,
  armorShare,
  learnArt,
  artToBuild,
  setArtToBuild,
  artsKnown,
  keysOf,
  firstEmptyKey,
  setKey,
  knowsWizardArt,
  focusInHand,
  setFocus,
  stoneShown,
  showStone,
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
  totalXp,
  healthShare,
  placesBeen,
  notePlace,
} from '../state/state.js';
import { PATHS, PATH_ORDER, ARTS, FOCI, FOCUS_ORDER, artById, artsOf, allNumbered, artStatus, armorTier, rankStep, builtAtBench, levelsOf, nextOf, teachable, upcoming, titleOf, inWords } from '../state/paths.js';
import { regionAt, ROAD, walkGap, masterGap, underGap } from '../scene/realm.js';
import { landHeight, surfaceHeight } from '../scene/terrain.js';
import { createInsides } from '../scene/insides.js';
import { LAYOUT, houseToWorld } from '../scene/layout.js';
import { HOUSES } from '../scene/houses/index.js';
import { createArtFx } from '../combat/artFx.js';
import { createArts } from '../combat/arts.js';
import { createFoes } from '../combat/foes.js';
import { blowLanded, blowTaken } from '../state/gear.js';
import { wornGear } from '../state/gear.js'; // (what he wears of the smith's work, for dress(): GEAR-looks)
import { buildArmor } from '../player/armor.js';
import { KNOCK_RAPS } from '../player/playerAnim.js';
import { createMasters } from './mentors.js';
import { createArc } from './arc.js';
import { holdCeremony } from './coronation.js';
import { initArtBar, setTitleLine, drawArtBar, nudgeKey } from './hudArts.js';
import {
  VOICES,
  contextWords,
  promptOf,
  afterCrown,
  peasant,
  offer,
  visit,
  pupilOf,
  ceremonyAsk,
  became,
  owes,
  hasLesson,
  toBuild,
  praise,
  focusLine,
  noFocus,
  titleChanged,
  risen,
  crownWaits,
  builtLine,
} from './mentorTalk.js';
import { setCharacterView, characterStage } from '../ui/character.js';
import { talking, leave as leaveTalk } from '../ui/talk.js';
import { lineSaid } from '../ui/speech.js';

// The Ascension, wired into the game (v5; The Four Masters). main.js gives this one handle (`game`: the
// scene, the player, the world, its own staging and toasts, `insides`) and calls back at a few places —
// each step, each frame, a swing, E, a death, a journey. Everything else is reached from here:
//   the five masters      ascent/mentors.js (their bodies, stood at their places: src/scene/masters/) ·
//                         mentorTalk.js and voices/ (their words) · state.js (the training: his mentor,
//                         his title, the arts he has learned, his keys)
//   the arts              state/paths.js (what they are) · combat/arts.js (what an art does)
//   his outfit            player/armor.js (dress(): his TITLE's)
//   the Ascension's work  ascent/arc.js (wolves, boar, bandits, militia) · combat/foes.js
//   the Coronation        ascent/coronation.js, at his mentor's place
//
// The keys: 1–6 the arts he has set on them (the Character page) · F (or a click) what is in his hand —
// with a wand, book or staff, a Spark; in the air with the Rising Cut learned, the Falling Cut · X a
// spellcaster changed (wand → book → staff → weapon), once he knows a spell.
//
// MARTIA (2026-12-07; CORE-fight's — RULINGS R5, R16, R17, R19, R24, R26, R28):
//   game.wear      optional { blowLanded(target), blowTaken() }: handed to foes.js AND arts.js (one object); absent
//                  (main.js passes none), gear.js's own two. blowTaken() is called here for a foe's blow that
//                  player.takeDamage does not turn away (he is not invulnerable, a ghost, down or riding).
//   cityGap        foes.js is handed world.martia.gap (no fight in the city's streets: CITY_LINE); none, no city.
//   blocked words  'peace' names the place he stands in (Highstrand, or the city's streets) unless a room has its
//                  own line; 'ring' says the ring's own line (arts.ring(): CLUB's words, handed in by its spar foe).
//   addTarget(target) → remove()   a target from outside (the smithy's test post): arts.js's own shape with
//                  hostile false (a hostile one throws). It is struck by arts and the plain swing beside the
//                  dummy and the masters' posts, never wears the blade, and remove() takes it away again.
//   homeObjects() → [{ id, object }]  what of the village's world the city hides while he is inside its walls:
//                  each master's place ('<id>-place') and body ('<id>'), in MASTER_ORDER, and 'foes' (the foes'
//                  root: every foe's body but the ring's duelist's). BODY wraps each with world.js homeHandle;
//                  nothing is hidden here (a master's step() shows his body by distance; the city hides by layer).
//   A spar foe's touches show no damage number.

// gear.js's own two wear hooks (RULINGS R5, R24), called through its live bindings
const GEAR_WEAR = { blowLanded: (target) => blowLanded(target), blowTaken: () => blowTaken() };

// the sounds that are the game's own (ui/audio.js), not an art's: the foes', the masters' work — and the doors',
// the gate's and the stone's ('creak' as one leaves its frame, 'shut' as it meets it, the stone's 'grind'), for a
// place handed sound() by name (a check's); the game hands the places sfx itself (mentors.js)
const SFX_OWN = new Set(['growl', 'yelp', 'howl', 'grunt', 'squeal', 'clash', 'oof', 'horn', 'learned', 'fanfare', 'knock', 'grind', 'tap', 'creak', 'shut']);
const DEATH = {
  wolves: 'You wake up on your straw cot, aching. The wolves are still in the wood.',
  boar: 'You wake up on your straw cot, aching all over. The boar is still out there.',
  bandits: 'You wake up on your straw cot, aching. The bandits still hold the road.',
};
const CUT = Symbol('cut short'); // a scene of the glue's (the knock, the showing), its world left under it
const EMPTY_KEY = 'Nothing on this key — set your keys on the Character page (Esc).';

export function initAscent(game) {
  const { scene, player, world, rats, dummy, orbitCam, terrainHeight, toast, caption, callOut, sfx, showDamage, runTalk, talkTo } = game;
  // the floors of the masters' places (main.js's; a handle without one — an old check's — has the bare land)
  const insides = game.insides ?? createInsides(terrainHeight);
  const groundAt = (x, z, fromY) => insides.groundAt(x, z, fromY);
  // (a sound's own further words pass through: the stone's grind is told how long it lasts)
  const sound = (name, k = 1, ...more) => (SFX_OWN.has(name) ? sfx[name](k, ...more) : sfx.art(name, k));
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
  // out (the Coronation, the knock, the stone's showing) and must ALWAYS come back — so when this
  // world stops being stepped (a fall, a journey) dropWaits() answers every pause at once with
  // false ("cut short") and forgets the rest.
  const waits = [];
  const later = (seconds, fn, must = false) => waits.push({ left: seconds, fn, must });
  const pause = (seconds) => new Promise((resolve) => later(seconds, resolve, true));
  // a beat of a scene of the glue's own: cut short, the scene is over (CUT is thrown to its end)
  const beat = async (seconds) => {
    if (!(await pause(seconds))) throw CUT;
  };
  // beats until `cond` holds, `seconds` at most
  const until = async (cond, seconds) => {
    for (let t = 0; t < seconds && !cond(); t += 0.05) await beat(0.05);
  };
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
  // What the narrator tells him a moment later (a rank, a title, a new art, the word at a load): by the
  // same clock, so never under a panel or a deed's sheet, nor on the road — but KEPT over a fall or a
  // journey (dropWaits leaves it alone): it is said once he is back in the village's world.
  const due = [];
  const soon = (seconds, fn) => due.push({ left: seconds, fn });
  const tell = (seconds, text, style = '') => soon(seconds, () => toast(text, style));
  function stepDue(dt) {
    for (let i = 0; i < due.length; ) {
      if ((due[i].left -= dt) > 0) {
        i += 1;
        continue;
      }
      due.splice(i, 1)[0].fn();
    }
  }

  initArtBar();
  setCharacterView(() => ({ hp: player.hp, maxHp: player.maxHp })); // (the Character tab's Health row)
  const fx = createArtFx(scene);
  const armor = buildArmor(player.mesh);

  // ---------- the five masters, at their places ----------
  const masters = createMasters({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, sfx, fx });
  world.interactables.push(...masters.spots);
  const stone = masters.gervase.place.stone ?? null; // (Master Gervase's knocking stone, over his workshop)

  // ---------- the foes, and the work they are met in ----------
  let lastHurt = null; // which band last drew blood, and when (for the word said when he wakes at home)
  let clock = 0;
  // a blow's number, over what it struck — on that thing's own floor (a target's `y`), else the ground there
  const number = (target, damage) => {
    if (damage < 0.05) return;
    showDamage(target.x, (target.y ?? groundAt(target.x, target.z)) + (target.top ?? 1) + 0.4, target.z, damage);
  };
  const foes = createFoes({
    scene,
    player,
    colliders,
    groundAt,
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
      // an illusion of his touched: it was never there (the arts take it away the same step)
      lureGone: () => sound('whoosh', 0.4),
    },
  });
  const arc = createArc({
    scene,
    player,
    foes,
    fx,
    colliders,
    groundAt,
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
    // the master who gave the work, by name (the bounty's word): his mentor (none, in a test world's save)
    mentorWho: () => (mentorId() ? masterWho(mentorId()) : ''),
  });
  world.interactables.push(...arc.spots);
  // the E spots that are the glue's to answer: the masters, their benches, their places' own, the work's
  const own = new Set([...masters.spots, ...arc.spots]);
  const ownIds = new Set([...own].map((s) => s.id));

  // ---------- what an art may strike ----------
  // the rats, the straw dummy by the hovel, the posts at the five masters' places, and whatever of the
  // Ascension is abroad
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
  const fixed = [dummyTarget, ...masters.targets];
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
  let shown = null; // what he holds for the length of a cast: 'weapon' (borrowed for a cut) or a device (the crossbow)
  let shownLeft = 0;
  // the art just taught (or built) and the master who wants to see it done: { id, by } — the master who
  // taught it, or, for a device built at his mentor's bench, his mentor (who is there to watch)
  let toShow = null;
  const told = {}; // a refusal's line, not said over and over: reason → when
  const say = (key, text, style = '') => {
    if (clock - (told[key] ?? -99) < 3.5) return;
    told[key] = clock;
    toast(text, style);
  };

  // ---------- minds, elements and places (The Five Virtues: what the dragic's and the meric's arts ask) ----------
  const KIND_NAME = { rat: 'rat', wolf: 'wolf', alpha: 'great gray wolf', boar: 'great boar', bandit: 'bandit', chief: 'bandits’ chief' };
  const MAN = { bandit: true, chief: true }; // (a creature is "it"; these are "he")
  const nameOf = (m) => m.name ?? m.foe?.name ?? `the ${KIND_NAME[m.kind] ?? 'creature'}`;
  const Cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  const xpWords = (n) => Math.round(n).toLocaleString('en-US');
  // what each art that weighs a mind asks of it (the share of HIS XP it must be under: the arts' own rows)
  const UNDER = {
    take: artById('dominate').does.find((d) => d.kind === 'thrall').under,
    fell: artById('aura').does.find((d) => d.under !== undefined).under,
  };
  // a creature's mind beside his own, in words — with the two numbers, so that he can see how far he has to go
  function weigh(m) {
    const mine = totalXp();
    const tail = `(${xpWords(m.xp)} XP to your ${xpWords(mine)}.)`;
    const its = MAN[m.kind] ? 'His' : 'Its';
    if (m.xp < mine * UNDER.take) return `${its} mind would bend to you. ${tail}`;
    if (m.xp < mine * UNDER.fell) return `Too strong to command — but your Aura Blast would drop ${MAN[m.kind] ? 'him' : 'it'}. ${tail}`;
    return `${its} mind is stronger than yours. ${tail}`;
  }
  function beastThought(m) {
    const f = m.foe;
    if (!f) return 'Crumbs. Grain. The dark under the granary.'; // (a rat)
    const he = MAN[f.kind];
    if (f.sleep > 0) return `Nothing at all: ${he ? 'he' : 'it'} is senseless.`;
    if (f.charm > 0) return `${he ? 'He does' : 'It does'} your will, and hates it.`;
    if (f.mark === 'player') return he ? 'He means to cut you down.' : 'It means to kill you.';
    if (f.state === 'home') return `${he ? 'He wants his' : 'It wants its'} own ground, and nothing else.`;
    return {
      wolf: 'Hunger, and the pack.',
      alpha: 'The pack is its own, and so is this wood.',
      boar: 'This ground is its own. It will run down whatever crosses it.',
      bandit: 'Coin, and what the chief will say.',
      chief: 'The road’s toll, and how long this camp can hold.',
    }[f.kind] ?? 'Little you can follow.';
  }
  const BEAST_ANSWER = {
    rat: 'It hears you, squeaks, and runs in a circle.',
    wolf: 'It hears a voice with no mouth. Its hackles rise.',
    alpha: 'It hears you. It is not afraid of voices.',
    boar: 'It hears you, and paws the ground at the empty air.',
    bandit: '“Who said that?” He looks about him.',
    chief: '“Get out of my head.” He has met your kind before.',
  };
  const MASTER_MIND = {
    warin: 'The pells want new rope. And whether you will come back tomorrow.',
    idonea: 'A page she has read forty times — and, under it, your Wisdom, weighed.',
    gervase: 'A gear, a ratio, a very long sum. He has forgotten his dinner again.',
    basilia: 'A closed door, and someone amused behind it. She knew you were there.',
    oswin: 'Rain by evening: the roots say so. He is glad you came, and will not say it.',
  };
  // what a master answers, mind to mind, from across his wood: what he has for this man, or what comes next
  function masterAnswer(id) {
    const t = getTraining();
    if (!t) return canChooseMentor() ? 'I hear you. Come and see me: you are ready to choose a mentor.' : 'I hear you. Come and see me when you are a Squire.';
    const kind = pathOfMaster(id);
    const levels = levelsOf(getState().stats);
    const ready = teachable(levels, t.learned, artToBuild(), kind)[0];
    if (ready) return `I hear you. Come to me: ${ready.name} is yours to learn.`;
    const next = upcoming(levels, t.learned, kind)[0];
    if (next) return `I hear you. Nothing new yet: ${next.art.name} comes at ${STAT_NAMES[next.virtue]} ${next.level}.`;
    return 'I hear you. You have learned everything I teach.';
  }
  // the people whose minds can be heard and spoken to (never taken): the masters, and the village's folk
  const minds = () => (inVillage()
    ? [
      ...MASTER_ORDER.map((id) => ({ x: masters[id].spot.x, z: masters[id].spot.z, y: masters[id].where().y, top: 1.6, person: true, master: id, name: masterWho(id) })),
      ...(game.minds?.() ?? []),
    ]
    : []);
  function mindTouched(how, m) {
    if (m.master) {
      masters[m.master].nod?.();
      callOut(m.name, how === 'read' ? MASTER_MIND[m.master] : masterAnswer(m.master), { seconds: 6, aside: how === 'read' ? 'Heard in a mind. A master’s mind can be heard, never taken.' : 'Spoken mind to mind.' });
    } else if (m.person) {
      if (how === 'read') game.mindRead?.(m);
      else game.mindSpeak?.(m);
    } else if (how === 'read') {
      callOut(Cap(nameOf(m)), beastThought(m), { seconds: 7, aside: weigh(m) });
    } else {
      callOut(Cap(nameOf(m)), BEAST_ANSWER[m.kind] ?? 'It hears you, and does not understand.', { seconds: 5, aside: 'Spoken mind to mind.' });
      m.hit(0, player.pos.x, player.pos.z, { knock: 0 }); // (and it knows where the voice came from)
    }
  }
  // what an art found out, or could not do: told by the narrator (not over and over)
  const ELEMENT_TOOK = {
    wood: 'The tree sinks into the ground and rises in you: your skin is bark. (The same key lets it out.)',
    water: 'The water runs up through the ground into you: your wounds close as you go. (The same key lets it out.)',
    fire: 'The fire goes into the ground and burns in you instead: what comes near is scorched. (The same key lets it out.)',
    lightning: 'The storm goes to ground and into your limbs: you are as quick as it is. (The same key lets it out.)',
  };
  function artSays(what, a, b, c) {
    if (what === 'nomind') say(what, 'There is no mind there to reach.');
    else if (what === 'resists') say(what, `${Cap(nameOf(a))} throws you out: ${MAN[a.kind] ? 'his' : 'its'} mind is too strong for you. (${xpWords(a.xp)} XP to your ${xpWords(totalXp())}.)`, 'grim');
    else if (what === 'taken') toast(c ? `You are in ${nameOf(a)}’s body, for ${inWords(b)} seconds. Your own stands where you left it. (The same key brings you back.)` : `${Cap(nameOf(a))} is yours, for ${inWords(b)} seconds.`, 'gold');
    else if (what === 'aura') toast(a ? `${a === 1 ? 'One drops' : `${Cap(inWords(a))} drop`} senseless.${b ? ` ${b === 1 ? 'One is' : `${Cap(inWords(b))} are`} too strong for you.` : ''}` : b ? 'None of them is weak enough to fall.' : 'There is no mind near enough to feel it.', a ? 'gold' : '');
    else if (what === 'heard') say(what, 'Your blow is heard: the hush is over.');
    else if (what === 'unmasked') say(what, 'You struck: its kind know you for what you are.');
    else if (what === 'shape') toast(`You wear a ${a}’s shape. (The same key turns you back.)`, '');
    else if (what === 'nothing') say(what, 'Nothing here to take in. Stand by a tree, by water, or by a fire.');
    else if (what === 'took') toast(ELEMENT_TOOK[a] ?? `You take the ${a} into your body.`, 'gold');
    else if (what === 'faded') toast(`The ${a} slips out of you, back into the ground.`, '');
    else if (what === 'thrown') toast('The body you wore is dead. You are thrown back into your own.', 'grim');
    else if (what === 'back') toast('You are back in your own body.', '');
  }
  // What of the world stands near enough for the meric to take into his body. Trees (a man can reach them:
  // the village's own, the roadside's, the masters' woods'), fires that always burn, water that always
  // stands — the well, the goose-wife's pond, the butt by his own wall — and whatever a master's place offers
  // (Elder Oswin's grove has all four, to learn on).
  const TREES = [...world.mapMarks.trees.filter((t) => Math.hypot(t.x, t.z) < 96), ...(world.roadside?.trees ?? []), ...(world.masterwoods?.trees ?? [])];
  // (a house's water is given in the house's own measures: carried out into the world's)
  const houseWater = LAYOUT.houses.flatMap((h) => {
    const w = HOUSES[h.id]?.water;
    return w ? [{ kind: 'water', ...houseToWorld(h, w.u, w.v), r: w.r }] : [];
  });
  const STANDING = [
    { kind: 'fire', x: LAYOUT.campfire.x, z: LAYOUT.campfire.z },
    ...houseWater,
    { kind: 'water', x: LAYOUT.hovel.x + 1.1, z: LAYOUT.hovel.z + 1.75 }, // (the water butt by his own wall)
    ...MASTER_ORDER.flatMap((id) => masters.places[id].elements ?? []),
  ];
  function elementsNear(x, z, y, range) {
    if (!inVillage()) return [];
    const out = STANDING.filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0));
    let tree = null;
    let near = range + 0.8;
    for (const t of TREES) {
      const d = Math.hypot(t.x - x, t.z - z);
      if (d < near) {
        near = d;
        tree = t;
      }
    }
    if (tree && Math.abs(groundAt(tree.x, tree.z, y + 0.5) - y) < 2.5) out.push({ kind: 'wood', x: tree.x, z: tree.z });
    return out;
  }
  // The named places he may step to through shadow once he has stood in them (Shadow Step at its last
  // reach): kept in the save as he comes to each (state.js notePlace), from the day he has a mentor.
  let named = null;
  function namedPlaces() {
    if (named) return named;
    const p = api.places();
    const h = world.foregate?.marks?.spawn; // (the Foregate: the street before Martia's South Gate)
    const on = (x, z) => ({ x, z, y: groundAt(x, z, 60) });
    named = {
      home: { name: 'Your hovel', ...on(world.wakeSpot.x, world.wakeSpot.z) },
      green: { name: 'The village green', ...on(LAYOUT.campfire.x + 2.4, LAYOUT.campfire.z + 1.2) },
      ...(h ? { martia: { name: `${CONFIG.realm.city}’s Foregate`, ...on(h.x, h.z), facing: h.facing } } : {}),
      warin: { name: 'Sir Warin’s training yard', ...p.yard },
      idonea: { name: 'Dame Idonea’s stone house', ...p.idonea },
      gervase: { name: 'Master Gervase’s glade', ...p.gervase },
      basilia: { name: 'Lady Basilia’s hall', ...p.basilia },
      oswin: { name: 'Elder Oswin’s grove', ...p.oswin },
      wolves: { name: 'The wolves’ wood', ...on(p.wolves.x, p.wolves.z) },
      boar: { name: 'The boar’s ground', ...on(p.boar.x, p.boar.z) },
      bandits: { name: 'The bandits’ road', ...on(p.bandits.x, p.bandits.z) },
    };
    return named;
  }
  let beenIn = 1.5;
  function stepBeen(dt) {
    if ((beenIn -= dt) > 0 || !mentorId() || !inVillage()) return;
    beenIn = 1;
    const been = placesBeen();
    const all = namedPlaces();
    for (const id in all) {
      if (been.includes(id)) continue;
      const at = all[id];
      if (Math.hypot(at.x - player.pos.x, at.z - player.pos.z) < 12 && Math.abs(at.y - player.pos.y) < 6) notePlace(id);
    }
  }
  // where to? — asked in the speech box (the keys stay his: only the digits and Enter are the box's)
  function choosePlace(reach, go) {
    const all = namedPlaces();
    const been = placesBeen().filter((id) => all[id]);
    if (!been.length) return false;
    runTalk(async (t) => {
      const pick = await t.say('', 'You stand in the shadow between places. Where will you step out?', { replies: [...been.map((id) => all[id].name), `Just ahead, ${inWords(reach)} paces`, 'Nowhere. Stay here.'] });
      if (pick < been.length) go(all[been[pick]]);
      else if (pick === been.length) go('ahead');
      else go(null);
    }, { you: () => heroName() || 'You' }).catch(() => go(null));
    return true;
  }

  // Martia's rooms, as the arts know rooms (once the city is built: world.martia.handle, citykit.js roomAt): only one
  // under a roof (a finite ceiling) — an open zone of the city (the smith's yard) is out of doors. A zone inside a
  // room (the ring, in the vault) is that room, so a pot thrown in the ring comes down in the vault.
  const cityRoom = (x, y, z) => {
    const r = world.martia?.handle?.roomAt?.(x, y, z) ?? null;
    if (!r || !Number.isFinite(r.ceilY)) return null;
    return r.within ? { ...r, id: r.within } : r;
  };
  // and the sky over the city's roofs: no sky under a roof of it, nor under a box of its stone (a gate's arch)
  const citySky = (x, y, z, up) => {
    const city = world.martia?.handle;
    if (!city) return true;
    return !cityRoom(x, y, z) && city.sight(x, y, z, 0, 1, 0, up) >= up - 1e-6;
  };
  // the two sides of Martia's wall (gate.js gap: negative inside, standing from the world's build): the Shadow Step
  // never takes him through it, in either way
  const sameSideOfWall = (x, z) => !world.martia?.gap || (world.martia.gap(x, z) < 0) === (world.martia.gap(player.pos.x, player.pos.z) < 0);
  // Martia laid over the land's own rules, which the arts are handed below as they stand (the benches pin those
  // lines, glue.node.mjs's mutants take each out): a room of the city is a room to the arts, no sky stands under
  // its roofs, and no step lands past its wall from where he stands
  const withCity = (o) => ({
    ...o,
    roomAt: (x, y, z) => o.roomAt(x, y, z) ?? cityRoom(x, y, z), // (a pot thrown in the bar comes down in it)
    skyAt: (x, y, z, up) => (o.skyAt?.(x, y, z, up) ?? true) && citySky(x, y, z, up), // (nor under a roof of the city)
    // (its own names, wx / wz: main's benches lift the glue's own walkable line below out of this text, by its start)
    hooks: { ...o.hooks, walkable: (wx, wz) => (o.hooks.walkable?.(wx, wz) ?? true) && sameSideOfWall(wx, wz) },
  });
  const arts = createArts(withCity({
    player,
    fx,
    foes,
    targets,
    colliders,
    groundAt,
    peaceAt: (x, y, z) => insides.peaceAt(x, y, z), // (a room's own rule: upstairs among Dame Idonea's books)
    roomAt: (x, y, z) => insides.roomAt(x, y, z), // (a pot thrown in a room comes down in it)
    skyAt: (x, y, z, up) => insides.skyAt(x, y, z, up), // (Flight is not begun under a lintel)
    camYaw: () => orbitCam.getYaw(),
    wear,
    hooks: {
      struck: (target, damage) => {
        if (!target.spar) number(target, damage); // (the ring scores touches: no number over the duelist)
      },
      // an art just taught, tried at the place of the master who wants to see it: a word from him, a moment
      // after — if it was tried where he saw it, on his floor or within a storey of it (2, as an art reaches a
      // target: arts.js). Master Gervase's gallery lies a storey and more under his glade: what is tried there
      // he praises when it is next tried before him.
      used(art) {
        const m = toShow?.by;
        if (art.id !== toShow?.id || !masters[m] || !masters[m].within(player.pos.x, player.pos.z, player.pos.y, 7)) return;
        if (Math.abs(groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5) - masters[m].where().y) > 2) return;
        toShow = null;
        later(0.9, () => {
          masters[m].nod();
          callOut(masterWho(m), praise(art, m), { seconds: 5 });
        });
      },
      blocked(why, art, { key = null, line } = {}) {
        if (key) nudgeKey(key); // (a key pressed and refused: its tile blinks — F has none)
        if (why === 'cooling') return;
        // the peace's own words where no room gives its own: Highstrand's, or the city's streets' (main's name)
        const AT_PEACE = game.place() === 'campus' ? 'No arts at Highstrand. It is a place of peace.' : `No arts in ${CONFIG.realm.city}’s streets. The Dented Helm keeps a ring for that.`;
        if (why === 'empty') {
          // a key with nothing on it is set on the Character page — but a man who knows no art yet has nothing
          // to set there: he is told what will fill his keys (the device waiting at the bench, or his first lesson)
          const waiting = artById(artToBuild());
          if (artsKnown().length) say(why, EMPTY_KEY);
          else if (waiting) say(why, `Nothing on your keys yet. ${toBuild(waiting, mentorId(), stoneShown())}`);
          else say(why, `Nothing on your keys yet. ${masterWho(mentorId())} will teach you your first art. The other masters teach their own kinds.`);
        }
        // (the keys never ask for an art at Highstrand — see the key handler — so the refusal without a
        // room's own line is said only to a call made past them: the test world's, a check's; at home he is
        // peaceful only where the city holds him, and is told so in its own words)
        else if (why === 'peace') say(why, line ?? AT_PEACE);
        else if (why === 'ring') {
          const ringLine = arts.ring(); // (CLUB's own words, handed in by the ring's spar foe)
          if (ringLine) say(why, ringLine);
        }
        else if (why === 'stamina') say(why, 'Too worn out for that. Earn your strength back — your journal is waiting.', 'grim');
        else if (why === 'unarmed') say(why, 'Your hands are empty. Take a weapon down from the rack by your door.');
        else if (why === 'shape') say(why, 'Not in this shape. The same key turns you back.');
        else if (why === 'aloft') say(why, 'Not from the air. The same key sets you down.');
        else if (why === 'roof') say(why, 'Not under a roof. Flight wants open sky.');
        else if (why === 'weak') say(why, `${art.name} carries you nowhere yet: it wants ${STAT_NAMES[PATHS[art.path].virtue]} ${art.does.find((d) => d.kind === 'port')?.from ?? art.level}.`);
        else if (why === 'nomind') say(why, 'There is no mind there to reach. Look at the one you mean.');
        else if (why === 'nothing') say(why, 'Nothing here to take in. Stand by a tree, by water, or by a fire.');
      },
      say: artSays,
      minds,
      mind: mindTouched,
      elements: elementsNear,
      choosePlace,
      // (where a man may stand: the walkable land, a master's ground — and under the ground only from under it:
      // from the stair's own head down, where his feet are hardly below the turf yet; Martia's wall: withCity)
      walkable: (x, z) => Math.min(walkGap(x, z), masterGap(x, z)) < 0 || (underGap(x, z) < 0 && underGap(player.pos.x, player.pos.z) < 0),
      sound,
      shake: (k) => orbitCam.shake(k),
      tip: (out) => armor.tip(out),
      show(item, seconds) {
        shown = item;
        shownLeft = seconds;
        hand();
      },
    },
  }));
  // (F at Highstrand never comes this far: player.js turns a swing away in a place of peace)
  player.onAttack = () => (inVillage() ? arts.attack() : false);

  // ---------- his outfit ----------
  // what he held for a cast, put away with the cast cut short (a fall; a journey, which is not stepped)
  function putAway() {
    shown = null;
    shownLeft = 0;
    hand();
  }
  // What is in his hand: his weapon, borrowed for a cut cast with a spellcaster in hand ('weapon': no
  // implement — the weapon itself is drawn); a device shown for a cast; else his spellcaster, if he holds one.
  function hand() {
    const item = shown === 'weapon' ? null : shown ?? focusInHand();
    armor.setHand(item);
    player.implement = item;
  }
  // his outfit is his TITLE's (the path of his strongest virtue), its weight his rank's; his title under his rank
  function dress() {
    const s = getState();
    const title = titlePath();
    armor.set({ path: title, tier: armorTier(s.rank), crowned: isCrowned() });
    armor.setMetal(wornGear(s).armor); // the worn layer of the smith's work over the outfit (GEAR-looks; none: nothing drawn)
    player.armor = armorShare();
    // his health is his title's too (the meric's is the most). A whole man is whole still — so a Meric loads
    // whole, as every other title does; a hurt man keeps what he has, and never more than he can hold.
    const most = CONFIG.player.maxHp * healthShare();
    if (player.maxHp !== most) {
      const whole = player.hp >= player.maxHp;
      player.maxHp = most;
      player.hp = whole ? most : Math.min(player.hp, most);
      player.onHpChange(player.hp, player.maxHp);
    }
    hand();
    setTitleLine(title ? PATHS[title].name : null);
    measure();
  }
  // how tall he stands — his height (His Height and Age), his crown, his hat — for the low doors he stoops under
  // (player.js `overheads`): the masters' doorways and the passage down to the workshop
  function measure() {
    const look = player.look?.() ?? { scale: 1, head: 1 };
    const s = look.scale ?? 1;
    const h = look.head ?? 1;
    const extra = armor.headExtra();
    player.bareTop = 1.48 * s + extra.crown * s * h;
    player.headTop = player.bareTop + Math.max(0, extra.hat - extra.crown) * s * h;
  }
  player.overheads = MASTER_ORDER.flatMap((id) => masters.places[id].overhead ?? []);
  dress();

  // X: a spellcaster changed — wand, book, staff, and back to his weapon. Before he knows a spell he has
  // none, and is told so (not over and over).
  function cycleFocus() {
    if (player.mode !== 'normal') return;
    if (!knowsWizardArt()) {
      say('nofocus', noFocus(mentorId()));
      return;
    }
    const order = [...FOCUS_ORDER, null];
    const next = order[(order.indexOf(focusInHand()) + 1) % order.length];
    if (!setFocus(next)) return;
    sound('clink', 0.5);
    toast(focusLine(next) ?? 'Your weapon is back in your hand. (X takes up the wand again.)', '');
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
      if (game.castAtSeal?.(arts.bar()[Number(digit[1]) - 1]?.art)) return;
      arts.use(Number(digit[1])); // (with no mentor he has no keys: nothing happens, nothing is said)
    } else if (e.code === 'KeyX') {
      cycleFocus();
    }
  });

  // ---------- what he is told as he rises ----------
  const quiet = !game.introductions; // (?intro=0: the smoke suite's other scenarios stand on saves of every rank)
  let rank = getState().rank;
  let talkingWith = null; // the master he is in talk with
  // What the masters could teach him, as he was last told — each art by its own kind's master (One Kind Each),
  // and only to a squire. An art is told once, as it comes within his reach — never in the middle of a talk
  // with a master: it is looked at again as that talk ends (an art taught there is his, not news; one that
  // came within reach behind it is told).
  const lessonIds = () => (mentorId() ? teachable(levelsOf(getState().stats), getTraining().learned, artToBuild()).map((a) => a.id) : []);
  let known = new Set(lessonIds());
  function lookForLessons() {
    if (talkingWith) return;
    const now = lessonIds();
    const fresh = now.filter((id) => !known.has(id));
    known = new Set(now);
    if (fresh.length && !quiet) tell(1.8, hasLesson(fresh.map(artById)), 'gold');
  }
  onChange((reason) => {
    if (reason === 'stats' || reason === 'training' || reason === 'title' || reason === 'arc') dress();
    if (reason === 'gear') dress(); // (what he wears of the smith's work changed — player.armor is kept, not asked for each blow)
    if (reason === 'looks' || reason === 'load') measure();
    if (reason === 'title' && !quiet && titlePath()) tell(1.4, titleChanged(titlePath()), 'gold');
    if (reason !== 'stats' && reason !== 'training') return;
    const s = getState();
    if (s.rank !== rank) {
      const up = rankStep(s.rank) > rankStep(rank);
      rank = s.rank;
      if (up && !quiet) {
        if (s.rank === CONFIG.paths.minRank && !mentorId()) tell(1.4, became(), 'gold');
        else if (s.rank === 'Knight' || s.rank === 'Lord') tell(1.4, risen(s.rank, { mentor: mentorId(), title: titlePath(), knowsSpell: knowsWizardArt() }), 'gold');
        else if (s.rank === 'King') soon(5.2, () => coronationOwed() && toast(crownWaits(mentorId()), 'gold'));
      }
    }
    lookForLessons();
  });
  // A word at each load of what waits for him — said once, in the village. A load may begin him on a peak at
  // Highstrand (he is where he left off): this world is not stepped there, and the word keeps until he is
  // home. Nor is it said under a deed's sheet, or with one about to come down (game.covered): it is looked
  // at again until the sheet has lifted.
  let wordOwed = !quiet;
  function sayWhatWaits() {
    if (!wordOwed) return;
    if (!inVillage() || game.onTheRoad?.() || game.covered?.()) {
      soon(1.8, sayWhatWaits);
      return;
    }
    wordOwed = false;
    const m = mentorId();
    const waiting = artById(artToBuild());
    if (coronationOwed()) toast(crownWaits(m), 'gold');
    else if (canChooseMentor()) toast(owes(), 'gold');
    else if (waiting) toast(toBuild(waiting, m, stoneShown()), '');
    else if (known.size) toast(hasLesson([...known].map(artById)), '');
  }
  if (wordOwed) soon(5.2, sayWhatWaits);

  // ---------- a master, spoken with ----------
  const squireAt = CONFIG.ranks.find((r) => r.title === CONFIG.paths.minRank).totalLevels;
  const seen = {}; // the masters he has been to this sitting: the marks that led him there are put away
  let takenNow = null; // work taken, or asked after, this sitting: its mark is shown from then on
  const inHand = () => ['wolves', 'boar', 'bandits'].find((id) => taskState(id) === 'taken') ?? null;
  // the work, as his mentor tells it (the militia is a reply of the visit's own: not offered twice)
  function work() {
    const job = arc.work({ militia: false });
    // The work in hand is marked from then on once he has asked after it: taken in this talk (the mark is
    // shown at once), or taken on another day and asked about again — "Follow the mark" is said to a man
    // who has a mark to follow.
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
  }
  // What his words want of the world (mentorTalk.js `w`), as the talk begins. `flags` keeps what the talk
  // asks of the glue for after it (the stone's showing).
  function words(id, flags) {
    const s = getState();
    const levels = levelsOf(s.stats);
    const total = Object.values(levels).reduce((n, v) => n + v, 0);
    // This master teaches his own kind and no other (One Kind Each) — to any squire, his own or another's.
    const kind = pathOfMaster(id);
    const lessons = (only = kind) => (mentorId() ? teachable(levelsOf(getState().stats), getTraining().learned, artToBuild(), only) : []);
    return {
      ...contextWords(id, mentorId()),
      met: hasMet(id),
      name: heroName(),
      rank: s.rank,
      stats: s.stats,
      levels,
      levelsToSquire: Math.max(1, squireAt - total),
      title: titlePath(),
      learned: { ...(getTraining()?.learned ?? {}) },
      keys: keysOf(),
      building: artToBuild(),
      firstEmptyKey: firstEmptyKey(),
      canChoose: canChooseMentor(),
      // his for good, and dressed for it, as "I am sure" is answered: BEFORE the line that tells it
      choose() {
        if (!chooseMentor(id)) return null;
        dress();
        return titlePath();
      },
      teachable: () => lessons(),
      upcoming: () => (mentorId() ? upcoming(levelsOf(getState().stats), getTraining().learned, kind) : []),
      // what the OTHER three masters could teach him now, each his own kind's next
      elsewhere: () => lessons(null).filter((a) => a.path !== kind),
      teach(art) {
        const got = learnArt(art.id, id);
        if (!got) return false;
        toShow = { id: art.id, by: id };
        sfx.learned();
        return got;
      },
      atBench: (art) => builtAtBench(art),
      build: (art) => setArtToBuild(art.id),
      work,
      militia: canRaiseMilitia() ? { offered: true, raise: () => arc.raiseMilitiaTalk() } : null,
      coronation: { owed: coronationOwed(), hold: () => crownHim() },
      hour: game.hour(),
      wounded: player.hp < player.maxHp * 0.6,
      opening: null,
      // Master Gervase shows his squire the way in: asked for BEFORE the line that promises it, and staged
      // once the box has closed (a talk left under that line still has it)
      show: () => (flags.show = true),
      shown: stoneShown(),
    };
  }

  async function talkWithMaster(id) {
    const m = masters[id];
    if (talkingWith || !m || !MASTER_ORDER.includes(id)) return;
    talkingWith = id;
    seen[id] = true;
    const flags = { show: false };
    try {
      await staged(
        m.npc,
        async (t) => {
          const w = words(id, flags);
          const first = !w.met;
          if (first) meet(id); // (a talk left part-way is still an introduction made)
          const mentor = mentorId();
          // a crown owed: his mentor asks it first — put off, the visit goes on
          if (mentor === id && coronationOwed()) {
            if (await ceremonyAsk(t, w, first)) return 'crown';
            return visit(t, { ...w, met: true, opening: afterCrown(id) });
          }
          if (mentor === id) return visit(t, w);
          if (mentor) return pupilOf(t, w); // (another master's squire: he teaches him his own kind, and no more)
          if (canChooseMentor()) return offer(t, w);
          return peasant(t, w);
        },
        {
          onVoice: (who, on) => m.speaking(on && who === masterWho(id)),
          // once the box has closed, the keys still withheld: the crowning, or the way in shown
          after: async (said) => {
            m.speaking(false);
            if (said === 'crown') await crownHim();
            else if (flags.show) await showTheStone();
          },
        }
      );
    } finally {
      talkingWith = null;
      m.speaking(false);
      lookForLessons();
    }
  }

  // The Coronation, held at his mentor's place. Its beats are counted by the world's clock (so nothing
  // can crown him unseen), and while it runs main.js lets no deed's lock come down over it (`busy`).
  let crowning = false;
  async function crownHim() {
    const m = mentorId();
    if (crowning || !m) return false;
    crowning = true;
    try {
      return await holdCeremony({ game: { ...game, insides }, masters, id: m, place: masters[m].place, fx, sound, pause, later, each });
    } finally {
      crowning = false;
    }
  }

  // ---------- the knocking stone ----------
  // Only a man Master Gervase has shown it may knock (to anyone else it is a stone like any other). The
  // knock is the game's own — three raps of the free fist — made where a man stands to knock (knockAt),
  // turned square to the face; the stone opens if he is still there and on his feet.
  async function knock() {
    const at = stone.knockAt;
    if (Math.hypot(player.pos.x - at.x, player.pos.z - at.z) > 0.12) {
      player.walkRoute([{ x: at.x, z: at.z }], () => {}, { facing: at.facing });
      const mine = player.route;
      await until(() => player.route !== mine, 1.2);
      if (player.route === mine) player.route = null;
      await beat(0.25); // (square to it)
    }
    player.knock();
    later(KNOCK_RAPS[0], () => sfx.knock());
    await beat(0.8);
    return player.hp > 0 && !player.airborne && player.mode === 'normal' && Math.hypot(player.pos.x - at.x, player.pos.z - at.z) < 0.6;
  }
  let knocking = false;
  async function knockOnStone() {
    if (!stone || knocking || showing || !stoneShown() || stone.state() !== 'shut') return false;
    knocking = true;
    let opened = false;
    try {
      await talkTo({ x: stone.face.x, z: stone.face.z }, async () => {
        try {
          if ((await knock()) && stone.state() === 'shut') opened = stone.open() !== false;
        } catch (e) {
          if (e !== CUT) throw e;
        }
      });
    } finally {
      knocking = false;
    }
    return opened;
  }

  // The first showing (Master Gervase's squire, after the talk that asked for it): in a fade, the master
  // stood a pace to the stone's side and the man where a knock is made; the eye before the face, on the
  // master's side; "knock on it"; he knocks — and as the stone begins to open he HAS been shown it (the
  // save says so before any later beat: a fall or a journey that cuts the rest short leaves it his); the
  // grind; the master's last words; a fade, and the master back at his post. Cut short before the opening,
  // it is not his yet, and the master offers it again at the next visit ("Show me the way in"). (Esc only
  // opens a panel, which holds the world's clock: the showing waits under it, and goes on after.)
  let showing = false;
  async function showTheStone() {
    if (!stone || showing || mentorId() !== 'gervase' || stoneShown() || player.hp <= 0) return false;
    const g = masters.gervase;
    const who = masterWho('gervase');
    const lines = VOICES.gervase.showing;
    const fade = document.getElementById('fade');
    const f = stone.face;
    const at = stone.knockAt;
    const out = { x: Math.sin(f.facing), z: Math.cos(f.facing) }; // the way the face looks
    const along = { x: out.z, z: -out.x }; // along the face
    const side = Math.sign((at.x - f.x) * along.x + (at.z - f.z) * along.z) || 1; // (the man's side of it)
    const ground = groundAt(at.x, at.z, f.y + 1);
    showing = true;
    try {
      fade?.classList.add('show');
      await beat(0.8);
      // the master a pace to the other side of the face, turned to the man
      const gx = f.x + out.x * 0.9 - along.x * side * 1.3;
      const gz = f.z + out.z * 0.9 - along.z * side * 1.3;
      g.placeAt(gx, gz, Math.atan2(at.x - gx, at.z - gz));
      player.pos.y = ground + 0.05;
      player.teleport(at.x, at.z);
      player.faceYaw(at.facing);
      player.attend = { x: f.x, z: f.z };
      // the eye before the face, a little to the master's side (talkTo's own could put it into the rocks)
      game.focusOn(f.x + out.x * 1.2, f.z + out.z * 1.2, ground);
      orbitCam.snap?.(); // (set down there under the fade, not eased across the glade from the master's table)
      orbitCam.glideTo(Math.atan2(out.x, out.z) - side * 0.55, 0.2, 1.2, 4.8);
      orbitCam.setGaze?.(1.0);
      fade?.classList.remove('show');
      await beat(0.9);
      g.speaking(true);
      callOut(who, lines.knock, { seconds: 4 });
      await beat(3.2);
      await lineSaid(); // (spoken aloud: heard to its end — speech.js)
      g.speaking(false);
      player.knock();
      later(KNOCK_RAPS[0], () => sfx.knock());
      await beat(0.8);
      // the stone knows his hand: shown, as it begins to open — nothing after this can take it back
      showStone();
      stone.open();
      await beat(2.8); // (the grind)
      g.speaking(true);
      callOut(who, lines.opens, { seconds: 3.4 });
      await beat(3.2);
      await lineSaid();
      callOut(who, lines.below, { seconds: 4.4 });
      await beat(4.2);
      await lineSaid();
      g.speaking(false);
      fade?.classList.add('show');
      await beat(0.8);
    } catch (e) {
      if (e !== CUT) throw e;
    } finally {
      g.home();
      g.speaking(false);
      fade?.classList.remove('show');
      showing = false;
    }
    return stoneShown();
  }

  // ---------- the bench: a device built where his mentor teaches ----------
  // An artificer's device, taught and waiting, is made at his MENTOR's bench: a minute's work, and it is his.
  // (Another master's bench is no use to him: its E is off, and asked past that, it does nothing.) One he
  // cannot make yet is not begun — he is told why: learnArt's own two refusals of a device that waits, its
  // path's order and its virtue's level (an odd save's, or the test world's `level` set below it).
  function notYet(art) {
    const first = nextOf(art.path, getTraining()?.learned ?? {});
    if (first && first !== art) return `You cannot build the ${art.name} yet: the ${first.name} comes before it.`;
    const level = virtueLevelOf(art.path);
    if (level < art.level) return `You cannot build the ${art.name} yet: it needs ${STAT_NAMES[PATHS[art.path].virtue]} ${art.level}, and yours is ${level}.`;
    return null;
  }
  function buildAtBench(id) {
    const art = artById(artToBuild());
    if (id !== mentorId() || !art || player.mode !== 'normal' || player.airborne) return false;
    const why = notYet(art);
    if (why) {
      say('bench', why);
      return false;
    }
    player.faceYaw(masters[id].bench.facing);
    player.startArt({ anim: 'craft', time: 2.6, turn: false });
    for (const at of [0.45, 0.95, 1.45, 1.95]) later(at, () => sfx.tap(0.7));
    later(2.3, () => {
      if (artToBuild() !== art.id) return;
      const got = learnArt(art.id);
      if (!got) return;
      toShow = { id: art.id, by: id }; // (built at his mentor's bench: his mentor is there to see it)
      sfx.learned();
      toast(builtLine(art, got.key), 'gold');
    });
    return true;
  }

  // ---------- E ----------
  function interact(a) {
    // (his body is still an art's — a cut not finished, a leap not landed: E waits for it, or a talk
    // would begin with him thrown into the air under the speech box)
    if (player.mode === 'art' || player.airborne) return;
    const benchOf = /^(\w+)-bench$/.exec(a.id)?.[1];
    if (MASTER_ORDER.includes(a.id)) talkWithMaster(a.id);
    else if (benchOf && MASTER_ORDER.includes(benchOf)) buildAtBench(benchOf);
    else if (a.id === 'workshop-stone') knockOnStone();
    // a place's own: its doors, its gate and its lever see to themselves — but none is ever shut on a man
    // standing where it swings: then it says why (the spot's own words)
    else if (typeof a.act === 'function') {
      if (a.act(player) === 'in-the-way') say(`refused:${a.id}`, a.refused ?? 'Step clear of it first.');
    } else arc.act(a);
  }
  // what the prompt says of each (main.js reads `label`), and what is not to be had just now (`off`)
  function labels() {
    const m = mentorId();
    const waiting = artById(artToBuild());
    for (const id of MASTER_ORDER) {
      const it = masters[id];
      it.spot.label = promptOf(id, hasMet(id)); // ("talk with the knight" until they have met)
      const art = id === m ? waiting : null;
      it.bench.off = !art;
      it.bench.label = art ? `build the ${art.name}` : 'the workbench';
    }
    // the stone: a knock offered only to a man shown it. That is the glue's wish, set each frame; the stone
    // keeps the rest itself (workshop.js: its spot's `off`, read back, also counts the stone not shut and the
    // man behind its face — E is handed that spot itself, so its rules hold)
    if (stone) stone.spot.off = !stoneShown();
    for (const s of arc.spots) s.label = arc.promptFor(s);
  }

  // ---------- the mark that shows him the way ----------
  // In the village and out in the wood: the master he has to go to, then the work, then his mentor's bench.
  // A master's mark is put away once he has been to him this sitting. No label names the workshop.
  const nearest = (ids) => {
    let best = null;
    let bestD = Infinity;
    for (const id of ids) {
      const s = masters[id].spot;
      const d = Math.hypot(s.x - player.pos.x, s.z - player.pos.z);
      if (d < bestD) {
        bestD = d;
        best = id;
      }
    }
    return best;
  };
  // the masters who have an art for him now, each his own kind's (as he was last told: `known`)
  const teachers = () => [...new Set([...known].map((a) => masterOfPath(artById(a)?.path)))].filter(Boolean);
  const sill = stone ? groundAt(stone.knockAt.x, stone.knockAt.z, stone.face.y + 1) : 0;
  const below = () => !!stone && player.pos.y < sill - 1.5; // (down the stair, or in the workshop)
  function waymark() {
    if (quiet || !inVillage()) return null;
    const here = regionAt(player.pos.x, player.pos.z);
    const m = mentorId();
    const near = here === 'village' || here === 'wood';
    const toMaster = (id, label) => ({ id, label, at: () => masters[id].spot, raise: 2.8, where: 'village' });
    if (near) {
      if (coronationOwed() && m && !seen[m]) return toMaster(m, 'Your coronation');
      // a choosing owed (a crown owed with no mentor, too): the nearest master he has not been to
      if (canChooseMentor()) {
        const id = nearest(MASTER_ORDER.filter((q) => !seen[q]));
        if (id) return toMaster(id, masterWho(id));
      }
      // a lesson waiting with his mentor (an art of his own kind), not yet been to this sitting
      if (m && !seen[m] && teachers().includes(m)) return toMaster(m, masterWho(m));
    }
    // The work in hand leads out on the road, and anywhere once he has been sent to it this sitting ("Follow
    // the mark"); else, near the masters, a device waiting at his mentor's bench.
    const site = arc.waymark();
    if (site && (!near || takenNow)) return { id: site.id, label: site.label, at: () => ({ x: site.x, y: groundAt(site.x, site.z), z: site.z }), raise: site.raise, where: 'village' };
    const waiting = artById(artToBuild());
    if (!m || !near) return null;
    if (!waiting) {
      // nothing else in hand: the nearest OTHER master with an art of his own kind for him (One Kind Each),
      // not yet been to this sitting
      const id = nearest(teachers().filter((q) => !seen[q]));
      return id ? toMaster(id, masterWho(id)) : null;
    }
    if (m === 'gervase' && stone && !below()) {
      // (his bench is under the ground: the man not yet shown the way in is led to the master who will
      // show him; the man shown it, to the stone)
      if (!stoneShown()) return toMaster('gervase', masterWho('gervase'));
      return { id: stone.spot.id, label: 'The stone', at: () => ({ x: stone.face.x, y: sill, z: stone.face.z }), raise: 2.4, where: 'village' };
    }
    const b = masters[m].bench;
    return { id: b.id, label: 'The workbench', at: () => b, raise: 2.2, where: 'village' };
  }

  // the small word under a key's tile: an art that lasts, and is on him now (a wait is drawn as its veil)
  const tileNote = (b) => (b.state === 'on' ? (b.holds ? `${b.holds}: let out` : `${Math.max(1, Math.ceil(b.left))}s — end`) : '');

  // ---------- each step (the village's sim: paused under a panel) ----------
  let barIn = 0;
  let mounted = false;
  function update(dt) {
    clock += dt;
    armor.doff(player.hatOff); // (a hat too tall for a low door taken off while he is under it)
    stepWaits(dt);
    stepDue(dt);
    // In the saddle no foe can reach him and he casts nothing — so nothing of his fights on for him
    // either: what he had set down, and whatever is in the air, is put away as he mounts.
    if (!!player.riding !== mounted) {
      mounted = !!player.riding;
      const a = mounted ? arts.state() : null;
      const on = mounted ? arts.lasts() : null;
      if (a && (a.zones + a.traps + a.turrets + a.bolts + a.stars + a.queue + a.doubles > 0 || on.shape || on.flight || on.swap)) {
        arts.reset();
        toast('As you mount, what you had set down is put away. Nothing of yours fights on while you ride.', '');
      }
    }
    if (shownLeft > 0 && (shownLeft -= dt) <= 0) {
      shown = null;
      hand();
    }
    masters.update(dt, player);
    foes.update(dt);
    arc.update(dt);
    arts.update(dt);
    stepBeen(dt);
    labels();
    if ((barIn -= dt) <= 0) {
      barIn = 0.12;
      drawArtBar(arts.bar(), !!mentorId(), tileNote);
    }
  }

  const api = {
    update,
    // the bars over the foes: placed each frame, after the camera has settled
    frame: (camera) => foes.frame(camera),
    // the plain swing of his weapon, landing (main.js player.onAttackSwing)
    swing: () => arts.swing(),
    owns: (a) => own.has(a) || ownIds.has(a.id),
    interact,
    waymark,
    // is a point within a master's walls (main.js: a man spent there is hurried home in a fade)
    inside: (x, z, y) => masters.inside(x, z, y),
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
      // (the low doors he stoops under are the masters', in the village's world: none elsewhere)
      player.overheads = id === 'village' ? MASTER_ORDER.flatMap((m) => masters.places[m].overhead ?? []) : [];
      if (player.hatOff) armor.doff((player.hatOff = false));
      if (id !== 'village') dropWaits(); // (this world is not stepped from here on: nothing may be left waiting on it)
      arts.reset();
      arc.reset();
      putAway();
      drawArtBar(id === 'village' ? arts.bar() : [], id === 'village' && !!mentorId(), tileNote);
      foes.showBars(id === 'village');
    },
    dress,
    talkWithMaster,
    addTarget,
    // what the city hides of the village's world while he is inside its walls (BODY: world.js homeHandle): each
    // master's place and his body (step() shows a body by distance; the city hides by layer, so the two never fight)
    homeObjects: () => [
      ...MASTER_ORDER.flatMap((id) => [
        { id: `${id}-place`, object: masters[id].place.group },
        { id, object: masters[id].body.group },
      ]),
      { id: 'foes', object: foes.root },
    ],
    // for the Proving Ground and the smoke suite
    arts,
    foes,
    arc,
    masters,
    armor,
    fx,
    later, // (the Proving Ground's `crown` waits its moment by the world's clock)
    // the ceremony alone, staged as a talk is (the Proving Ground's `crown`)
    crown: () => (mentorId() ? talkTo(masters[mentorId()].npc, () => crownHim()) : Promise.resolve(false)),
    // a scene of the Ascension's is being played out (the Coronation, the stone's showing): no deed's lock over it
    busy: () => crowning || showing,
    state: () => ({
      mentor: mentorId(),
      title: titlePath(),
      keys: keysOf(),
      building: artToBuild(),
      toShow,
      armor: player.armor,
      hand: armor.hand?.() ?? null,
      seen: { ...seen },
      showing,
      stone: stone?.state() ?? null,
      arts: arts.state(),
      arc: arc.state(),
    }),
    figure: characterStage, // the Character tab's figure, while it is open
    // the paths' own tables and the save's own rules, for the smoke suite to read and to try
    rules: {
      PATHS,
      PATH_ORDER,
      ARTS,
      FOCI,
      artById,
      artsOf,
      allNumbered,
      artStatus,
      nextOf,
      teachable,
      upcoming,
      titleOf,
      levelsOf,
      armorTier,
      canChooseMentor,
      chooseMentor,
      mentorId,
      titlePath,
      learnArt,
      artToBuild,
      setArtToBuild,
      artsKnown,
      keysOf,
      firstEmptyKey,
      setKey,
      knowsWizardArt,
      focusInHand,
      setFocus,
      stoneShown,
      showStone,
      virtueLevelOf,
      pathPower,
      armorShare,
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
    },
    // where the Proving Ground's `tp` may set him down: before each master (on his floor), at each bench,
    // at the stone and in the workshop, and on the road by each piece of the work
    places() {
      const out = {};
      for (const id of MASTER_ORDER) {
        const p = masters[id].place.post;
        out[id] = { x: p.x + Math.sin(p.facing) * 2.1, z: p.z + Math.cos(p.facing) * 2.1, y: p.y };
        const b = masters[id].bench;
        out[`${id}-bench`] = { x: b.x, z: b.z, y: b.y };
      }
      const w = masters.warin.place.post;
      out.yard = { x: w.x + Math.sin(w.facing) * 4.2, z: w.z + Math.cos(w.facing) * 4.2, y: w.y }; // (Sir Warin's yard, as v5 named it)
      if (stone) {
        out.stone = { x: stone.knockAt.x, z: stone.knockAt.z, y: sill };
        const R = LAYOUT.masters.gervase.room;
        const x = (R.minX + R.maxX) / 2;
        const z = (R.minZ + R.maxZ) / 2;
        out.workshop = { x, z, y: groundAt(x, z, R.y + 0.5) };
      }
      const before = (d, side) => {
        const a = ROAD.at(d);
        return { x: a.x + a.dz * side, z: a.z - a.dx * side };
      };
      out.wolves = before(CONFIG.arc.wolves.at - 26, 0); // on the road, short of their clearing
      out.boar = before(CONFIG.arc.boar.at - 26, 0);
      out.bandits = before(CONFIG.arc.bandits.at - 24, 2); // on the road by their toll post, short of the camp
      return out;
    },
  };
  return api;
}
