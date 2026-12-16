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
} from '../state/state.js';
import { PATHS, PATH_ORDER, ARTS, FOCI, FOCUS_ORDER, artById, artsOf, allNumbered, artStatus, armorTier, rankStep, builtAtBench, levelsOf, nextOf, teachable, upcoming, titleOf } from '../state/paths.js';
import { regionAt, ROAD } from '../scene/realm.js';
import { landHeight, surfaceHeight } from '../scene/terrain.js';
import { createInsides } from '../scene/insides.js';
import { LAYOUT } from '../scene/layout.js';
import { createArtFx } from '../combat/artFx.js';
import { createArts } from '../combat/arts.js';
import { createFoes } from '../combat/foes.js';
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
//   the four masters      ascent/mentors.js (their bodies, stood at their places: src/scene/masters/) ·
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
const AT_PEACE = 'No arts at Highstrand. It is a place of peace.';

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

  // ---------- the four masters, at their places ----------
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
    hooks: {
      hurt(amount, x, z, f) {
        lastHurt = { band: f?.band, at: clock };
        player.takeDamage(amount, x, z);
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
  // the rats, the straw dummy by the hovel, the posts at the four masters' places, and whatever of the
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
  const targets = () => (inVillage() ? [...rats.targets, ...fixed, ...foes.targets()] : []);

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

  const arts = createArts({
    player,
    fx,
    targets,
    colliders,
    groundAt,
    peaceAt: (x, y, z) => insides.peaceAt(x, y, z), // (a room's own rule: upstairs among Dame Idonea's books)
    roomAt: (x, y, z) => insides.roomAt(x, y, z), // (a pot thrown in a room comes down in it)
    camYaw: () => orbitCam.getYaw(),
    hooks: {
      struck: (target, damage) => number(target, damage),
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
        if (why === 'empty') {
          // a key with nothing on it is set on the Character page — but a man who knows no art yet has nothing
          // to set there: he is told what will fill his keys (the device waiting at the bench, or his first lesson)
          const waiting = artById(artToBuild());
          if (artsKnown().length) say(why, EMPTY_KEY);
          else if (waiting) say(why, `Nothing on your keys yet. ${toBuild(waiting, mentorId(), stoneShown())}`);
          else say(why, `Nothing on your keys yet. ${masterWho(mentorId())} will teach you your first art. The other masters teach their own kinds.`);
        }
        // (the keys never ask for an art at Highstrand — see the key handler — so the refusal without a
        // room's own line is said only to a call made past them: the test world's, a check's)
        else if (why === 'peace') say(why, line ?? AT_PEACE);
        else if (why === 'stamina') say(why, 'Too worn out for that. Earn your strength back — your journal is waiting.', 'grim');
        else if (why === 'unarmed') say(why, 'Your hands are empty. Take a weapon down from the rack by your door.');
        else if (why === 'great') say(why, `${art.name} is too great a spell for bare hands. Take up your wand, book or staff (X).`);
        else if (why === 'focus') say(why, `You need your wand, book or staff in hand to cast (X). Bare hands come with the rank of ${CONFIG.paths.handsFrom}.`);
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
    const title = titlePath();
    armor.set({ path: title, tier: armorTier(getState().rank), crowned: isCrowned() });
    player.armor = armorShare();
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

  // the small word under a key's tile: a spell with no spellcaster in hand (a wait is drawn as its veil)
  const tileNote = (b) => (b.state === 'nofocus' ? 'X: spellcaster' : '');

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
      if (a && a.zones + a.traps + a.turrets + a.bolts + a.stars + a.queue > 0) {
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
    labels();
    if ((barIn -= dt) <= 0) {
      barIn = 0.12;
      drawArtBar(arts.bar(), !!mentorId(), tileNote);
    }
  }

  return {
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
}
