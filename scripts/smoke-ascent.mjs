// The Ascension's scenarios (The Four Masters; five masters and five virtues since The Five Virtues), in a
// file of their own beside smoke.mjs — which opens the browser, loads the game once on a blank save, and hands
// this what it needs. Each scenario seeds the saves it wants (`load(seed)`) and reads the game through
// window.__game.ascent.
//   node scripts/smoke.mjs paths        each of the five masters chosen in turn by a Squire: the warning, the
//                                       title, the first lesson (his master's own kind) and a second of another
//                                       kind asked of ITS master (One Kind Each), the keys swapped on the
//                                       Character page, X, the title following his virtues — and every path's
//                                       arts: the spellcasters and the bare hand, a device built at a bench,
//                                       the dragic's minds, shadow and shapes, the meric's mending, vines and
//                                       the four elements
//   node scripts/smoke.mjs character    the Character tab beside Settings on Esc, before and after a mentor:
//                                       a key put, swapped and cleared by clicks
//   node scripts/smoke.mjs ascension    the work his mentor gives: wolves, the boar, the bandits, the militia
//                                       — by arms and by wits — and what a fall costs
//   node scripts/smoke.mjs coronation   the ceremony at each master's mark: put off, cut short, held
//   node scripts/smoke.mjs masters      the five places: the paths to them, the doors, the gate, the stair,
//                                       the knocking stone and the workshop under it, the grove and its four
//                                       elements, an art in each
//
// Wherever a number is checked it is worked out from the game's own tables (window.__game.CONFIG,
// ascent.rules), and wherever a master's words are checked they are read from his own voice
// (src/ascent/voices/*.js, which load in plain node): re-tuning or re-wording does not break the suite.
// Fights and arts are STEPPED BY HAND inside one evaluate (the player, then the arts, the foes and their
// work, sixty times a second of the world's time), as the `body` scenario steps the player: their numbers
// do not hang on the software renderer's frame rate.

import { CONFIG, MASTER_ORDER, masterWho } from '../src/state/config.js';
import { PATHS, PATH_ORDER, FOCI, artById, artsOf, an, inWords, teachable, upcoming } from '../src/state/paths.js';
import { VOICE as WARIN } from '../src/ascent/voices/warin.js';
import { VOICE as IDONEA } from '../src/ascent/voices/idonea.js';
import { VOICE as GERVASE } from '../src/ascent/voices/gervase.js';
import { VOICE as BASILIA } from '../src/ascent/voices/basilia.js';
import { VOICE as OSWIN } from '../src/ascent/voices/oswin.js';
import { KNOCK_RAPS } from '../src/player/playerAnim.js'; // (the knock's three raps of the fist)

export const ASCENT_SCENARIOS = ['paths', 'character', 'ascension', 'coronation', 'masters'];

const VOICES = { warin: WARIN, idonea: IDONEA, gervase: GERVASE, basilia: BASILIA, oswin: OSWIN };
// The words of src/ascent/mentorTalk.js and src/ascent/ascent.js that a check reads, typed as they say them:
// those two load state.js, which wants a browser. (The virtues' names are state.js's STAT_NAMES, in its order.)
const VIRTUE = { ath: 'Athleticism', int: 'Intelligence', wis: 'Wisdom', inf: 'Influence', mnd: 'Mindfulness' };
const VIRTUES = Object.keys(VIRTUE);
const REPLY = { teach: 'What do you teach?', mentor: 'What is a mentor?', others: 'Where are the other masters?', want: 'Will you be my mentor?', sure: 'I am sure. Be my mentor.', again: 'Let me think again' };
const WAR = 'One day there may be war beyond our borders, and a squire rides with his master.';
const KEYS_ASIDE = 'Keys 1 to 6. Set them on the Character page (Esc).';
const EMPTY_KEY = 'Nothing on this key — set your keys on the Character page (Esc).';
const WEAPON_BACK = 'Your weapon is back in your hand. (X takes up the wand again.)';
const learnedLine = (art, key, done = 'learned') => `You have ${done} ${done === 'built' ? 'the ' : ''}${art.name}. ${key ? `Press ${key} to use it.` : 'Put it on a key on the Character page (Esc).'}${art.id === 'rising' ? ' In the air, F is the Falling Cut.' : ''}`;
// (the wand is Dame Idonea's to hand, whoever his mentor: she teaches the spells — One Kind Each)
const noFocus = () => `You have no spellcaster yet. ${masterWho('idonea')} will hand you a wand with your first spell.`;
const focusLine = (id) => `${FOCI[id].name} in hand. ${FOCI[id].tell}`;
const titleChanged = (path) => `You are ${an(PATHS[path].name)} now: ${VIRTUE[PATHS[path].virtue]} is your strongest virtue, and your outfit follows it.`;
// the first art of each kind, as its own master teaches it
const FIRST = { sword: 'lunge', wizard: 'firebolt', artificer: 'crossbow', dragic: 'mindspeech', meric: 'mend' };
const RANKS = ['Peasant', 'Squire', 'Knight', 'Lord', 'King'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// "A", "A and B", "A, B and C" (mentorTalk.js listOf)
const listOf = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
// a share of one, as a master says it (mentorTalk.js shareWords): "half", "seven tenths", "three quarters"
const shareWords = (x) => {
  const h = Math.round(x * 100);
  const round = { 25: 'a quarter', 50: 'half', 75: 'three quarters' }[h];
  if (round) return round;
  if (h % 10 === 0) return h === 10 ? 'one tenth' : `${inWords(h / 10)} tenths`;
  return `${inWords(h)} parts in a hundred`;
};
// every point of XP he has ever earned, all five virtues together (state.js totalXp): what a mind is weighed
// against. `levels` and `xp`: [Athleticism, Intelligence, Wisdom, Influence, Mindfulness]
const totalXp = (levels, xp = []) => levels.reduce((sum, level, i) => sum + (CONFIG.xpPerLevel * level * (level - 1)) / 2 + (xp[i] ?? 0), 0);
const xpWords = (n) => Math.round(n).toLocaleString('en-US');

// ---------- the narrator's words for the dragic's and the meric's arts (src/ascent/ascent.js), typed ----------
// a creature, as he is told of it ("the wolf"), and whether it is a "he"
const KIND_NAME = { rat: 'rat', wolf: 'wolf', alpha: 'great gray wolf', boar: 'great boar', bandit: 'bandit', chief: 'bandits’ chief' };
const MAN = { bandit: true, chief: true };
const SAYS = {
  // a refusal (blocked)
  weak: (art) => `${art.name} carries you nowhere yet: it wants ${VIRTUE[PATHS[art.path].virtue]} ${art.does.find((d) => d.kind === 'port').from}.`,
  nomind: 'There is no mind there to reach. Look at the one you mean.',
  nothing: 'Nothing here to take in. Stand by a tree, by water, or by a fire.',
  shape: 'Not in this shape. The same key turns you back.',
  aloft: 'Not from the air. The same key sets you down.',
  // what an art found out (artSays)
  taken: (kind, seconds) => `${cap(`the ${KIND_NAME[kind]}`)} is yours, for ${inWords(seconds)} seconds.`,
  worn: (kind, seconds) => `You are in the ${KIND_NAME[kind]}’s body, for ${inWords(seconds)} seconds. Your own stands where you left it. (The same key brings you back.)`,
  resists: (kind, mine) => `${cap(`the ${KIND_NAME[kind]}`)} throws you out: ${MAN[kind] ? 'his' : 'its'} mind is too strong for you. (${xpWords(CONFIG.minds[kind])} XP to your ${xpWords(mine)}.)`,
  aura: (felled, stood) => `${felled === 1 ? 'One drops' : `${cap(inWords(felled))} drop`} senseless.${stood ? ` ${stood === 1 ? 'One is' : `${cap(inWords(stood))} are`} too strong for you.` : ''}`,
  heard: 'Your blow is heard: the hush is over.',
  shaped: (kind) => `You wear a ${kind}’s shape. (The same key turns you back.)`,
  back: 'You are back in your own body.',
  took: {
    wood: 'The tree sinks into the ground and rises in you: your skin is bark. (The same key lets it out.)',
    water: 'The water runs up through the ground into you: your wounds close as you go. (The same key lets it out.)',
    fire: 'The fire goes into the ground and burns in you instead: what comes near is scorched. (The same key lets it out.)',
    lightning: 'The storm goes to ground and into your limbs: you are as quick as it is. (The same key lets it out.)',
  },
};
// a mind beside his own, in words (weigh): what Read Mind tells him under a creature's thought
const weigh = (kind, mine) => {
  const xp = CONFIG.minds[kind];
  const tail = `(${xpWords(xp)} XP to your ${xpWords(mine)}.)`;
  const its = MAN[kind] ? 'His' : 'Its';
  const take = artById('dominate').does.find((d) => d.kind === 'thrall').under;
  const fell = artById('aura').does.find((d) => d.under !== undefined).under;
  if (xp < mine * take) return `${its} mind would bend to you. ${tail}`;
  if (xp < mine * fell) return `Too strong to command — but your Aura Blast would drop ${MAN[kind] ? 'him' : 'it'}. ${tail}`;
  return `${its} mind is stronger than yours. ${tail}`;
};
const SENSELESS = (kind) => `Nothing at all: ${MAN[kind] ? 'he' : 'it'} is senseless.`;
// a master's mind, heard (never taken) — and what he answers, mind to mind: what he has for this man now, or
// what comes next (masterAnswer; `levels`: { ath, … }, `learned`: { art id: … })
const MASTER_MIND = {
  warin: 'The pells want new rope. And whether you will come back tomorrow.',
  idonea: 'A page she has read forty times — and, under it, your Wisdom, weighed.',
  gervase: 'A gear, a ratio, a very long sum. He has forgotten his dinner again.',
  basilia: 'A closed door, and someone amused behind it. She knew you were there.',
  oswin: 'Rain by evening: the roots say so. He is glad you came, and will not say it.',
};
const MIND_HEARD = 'Heard in a mind. A master’s mind can be heard, never taken.';
const MIND_SPOKEN = 'Spoken mind to mind.';
const masterAnswer = (id, levels, learned, building = null) => {
  const kind = CONFIG.masters[id].path;
  const ready = teachable(levels, learned, building, kind)[0];
  if (ready) return `I hear you. Come to me: ${ready.name} is yours to learn.`;
  const next = upcoming(levels, learned, kind)[0];
  if (next) return `I hear you. Nothing new yet: ${next.art.name} comes at ${VIRTUE[next.virtue]} ${next.level}.`;
  return 'I hear you. You have learned everything I teach.';
};
// the named places a Shadow Step at its last reach may go to, once he has stood in them (namedPlaces)
const PLACE_NAME = {
  home: 'Your hovel',
  green: 'The village green',
  hollin: 'Hollin Cross',
  warin: 'Sir Warin’s training yard',
  idonea: 'Dame Idonea’s stone house',
  gervase: 'Master Gervase’s glade',
  basilia: 'Lady Basilia’s hall',
  oswin: 'Elder Oswin’s grove',
  wolves: 'The wolves’ wood',
  boar: 'The boar’s ground',
  bandits: 'The bandits’ road',
};
const SHADOW_ASK = 'You stand in the shadow between places. Where will you step out?';
const SHADOW_AHEAD = (reach) => `Just ahead, ${inWords(reach)} paces`;
const SHADOW_STAY = 'Nowhere. Stay here.';

// What mentorTalk.js's facts() hands a voice, for the lines checked here. `levels`: { ath, int, wis, inf, mnd };
// `title`: the title the line names (the warning's, the choosing's); `tie`: the virtues that stand level with
// the title's own (their keys) — said only in the warning and in the outfit after the yes.
function factsOf(id, { name = 'Wat', rank = 'Squire', levels = {}, title = null, tie = [], mentor = null, toSquire = 1, shown = true } = {}) {
  const v = VOICES[id];
  const friend = name || v.friend;
  const step = (r) => RANKS.indexOf(r);
  const tier = (r) => Math.min(2, Math.max(0, step(r) - 1));
  const key = title ? PATHS[title].virtue : null;
  const m = mentor ? VOICES[mentor] : null;
  return {
    name,
    friend,
    Friend: cap(friend),
    Name: name || cap(v.friend),
    rank,
    squire: rank === 'Squire',
    anRank: an(rank),
    lv: toSquire === 1 ? 'One more virtue level and you are a Squire.' : `${toSquire} more virtue levels and you are a Squire.`,
    late: false,
    wounded: false,
    // (a wizard's bare hand: the share of a spell's strength it throws, and of its wait — CONFIG.paths.hands)
    handPower: shareWords(CONFIG.paths.hands.power),
    handWait: shareWords(CONFIG.paths.hands.cooldown),
    finer: tier(rank) < tier('King'),
    kingAt: CONFIG.ranks.find((r) => r.title === 'King').totalLevels,
    village: CONFIG.realm.village,
    kingdom: CONFIG.realm.kingdom,
    shown: id !== 'gervase' || shown,
    title,
    Title: title ? PATHS[title].name : '',
    anTitle: title ? an(PATHS[title].name) : '',
    V: key ? VIRTUE[key] : '',
    level: key ? levels[key] : 0,
    tie: tie.map((k) => VIRTUE[k]),
    tieWords: key ? listOf([VIRTUE[key], ...tie.map((k) => VIRTUE[k])]) : '',
    tieMine: tie.length > 0 && title === CONFIG.masters[id].path, // (the tie is decided by this master's own kind)
    m: m ? { id: mentor, who: masterWho(mentor), he: m.he, He: cap(m.he), him: m.him, his: m.his, home: m.home } : null,
    pupil: !!mentor && mentor !== id, // (another master's squire: a device of Master Gervase's built at his mentor's bench)
  };
}
// a lesson, as the master says it (mentorTalk.js lesson()): his frame for the art's kind, how it is done, and
// the bench for a device — else, for a first spell, the spellcaster handed over — and "now show me"
function lessonLines(id, f, art, firstOfKind) {
  const v = VOICES[id];
  // (One Kind Each: a master's frames are his own kind's — one first frame, and a list for the rest)
  const frame = firstOfKind ? v.first : v.arts?.[art.id] ?? v.frames[(Math.max(2, art.slot) - 2) % v.frames.length];
  const lines = [frame, ...art.lesson];
  if (art.path === 'artificer') return [...lines, v.toBench(art, f)];
  if (art.path === 'wizard' && firstOfKind) lines.push(...v.firstSpell(f));
  return [...lines, v.tryLine(art, f)];
}
// the lines heard in this order (others may come between them): → the first one missing, or null
function missing(said, lines) {
  let from = 0;
  for (const line of lines) {
    const k = said.findIndex((l, i) => i >= from && l.text === line);
    if (k < 0) return line;
    from = k + 1;
  }
  return null;
}
const asideOf = (said, line) => said.find((l) => l.text === line)?.aside ?? '';

export async function runAscent(scenario, { page, errors, PORT, DAY, WAIT, promptOffered, setDeed, completeDeed }) {
  const want = (ok, what) => {
    if (!ok) errors.push(`${scenario}: ${what}`);
    return !!ok;
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const g = (fn, arg) => page.evaluate(fn, arg);
  const until = async (test, arg, ms = 30000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await g(test, arg)) return true;
      await wait(300);
    }
    return false;
  };
  const dstr = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const toasts = () => g(() => (window.__seen?.toasts ?? []).join(' | '));
  const captions = () => g(() => (window.__seen?.captions ?? []).join(' | '));
  // what the masters have called out (a word over the shoulder, not a talk: praise, the stone's showing, the
  // ceremony's) since the page was loaded — rig() keeps the list
  const calls = () => g(() => window.__calls ?? []);
  // the E prompt shown now ('' when none)
  const promptNow = () => g(() => { const p = document.getElementById('interact-prompt'); return p.classList.contains('hidden') ? '' : p.textContent; });

  // ---------- a save to begin from ----------
  // levels: [Athleticism, Intelligence, Wisdom, Influence, Mindfulness] — they must add up to the rank given
  // (the ranks are counted over the five virtues: CONFIG.ranks); xp the same five, toward each one's next level.
  const FLOOR = Object.fromEntries(CONFIG.ranks.map((r) => [r.title, r.totalLevels]));
  const CEIL = Object.fromEntries(CONFIG.ranks.map((r, i) => [r.title, (CONFIG.ranks[i + 1]?.totalLevels ?? 1000) - 1]));
  const learned = (...ids) => Object.fromEntries(ids.map((id) => [id, dstr(-3)]));
  function seed({ rank = 'Peasant', levels = [1, 1, 1, 1, 1], xp = [0, 0, 0, 0, 0], name = 'Wat', coins = 0, owned = [], wielded = 'stick', training = null, arc = null, met = null, folk = null, coronationAt = null, history = [] } = {}) {
    if (levels.length !== VIRTUES.length) throw new Error(`five virtues: ${levels.length} levels given`);
    const total = levels.reduce((a, b) => a + b, 0);
    if (total < FLOOR[rank] || total > CEIL[rank]) throw new Error(`a ${rank} has ${FLOOR[rank]}–${CEIL[rank]} levels: ${total} given`);
    const iso = new Date().toISOString();
    return {
      saveVersion: CONFIG.saveVersion,
      createdAt: iso,
      lastPlayedAt: iso,
      lastQuestDate: dstr(-1),
      rank,
      stats: Object.fromEntries(VIRTUES.map((k, i) => [k, { level: levels[i], xp: xp[i] ?? 0 }])),
      coins,
      treasury: { name: '', current: 0, goal: 10000, pledge: 0, log: [], rolls: [], conquered: [] },
      streak: { current: 1, best: 3 },
      quests: {
        daily: { date: dstr(0), deeds: [] },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: '', progressPct: 0 },
      },
      history: [{ date: dstr(-1), questText: 'Lifted', statTrained: 'ath', type: 'daily' }, ...history],
      chronicle: [],
      daysPlayed: 30,
      stamina: { current: 480, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned },
      chest: { wielded, loaves: 0 },
      farm: { stage: 0, done: [], workedOn: null, part: {} },
      coronationAt,
      thatch: { begun: dstr(-30) },
      name,
      ...(training ? { training } : {}),
      ...(arc ? { arc } : {}),
      ...(met ? { met } : {}),
      ...(folk ? { folk } : {}),
    };
  }
  // His training under a master (the save's `training`): the arts learned three days ago, in their order,
  // on the keys 1–6 in the order given (past six, learned and on no key).
  const train = (mentor, title, arts = [], more = {}) => ({
    mentor,
    since: new Date(Date.now() - 3 * 864e5).toISOString(),
    title,
    learned: learned(...arts),
    keys: [0, 1, 2, 3, 4, 5].map((i) => arts[i] ?? null),
    ...more,
  });

  // The seed is put in place by the NEW page, before any of the game's own code
  // runs: nothing the page being left may still save can undo it.
  await page.evaluateOnNewDocument(() => {
    const s = sessionStorage.getItem('smoke-seed');
    if (s === null) return;
    sessionStorage.removeItem('smoke-seed');
    localStorage.setItem('crownbound_save', s);
  });

  // ---------- the world stepped by hand, and what is struck at the masters' places ----------
  const rig = () =>
    g(() => {
      const G = window.__game;
      const A = G.ascent;
      const p = G.player;
      const DT = 1 / 60;
      const hits = [];
      A.masters.onStruck = (t, d) => hits.push({ kind: t.kind, master: t.master, x: t.x, z: t.z, d });
      // the masters' call-outs, as they are shown (a call-out stands seconds: a tenth's look misses none)
      if (!window.__calls) {
        window.__calls = [];
        setInterval(() => {
          const s = window.__game?.folk?.talkShown?.();
          if (s?.call && s.text && window.__calls.at(-1) !== s.text) window.__calls.push(s.text);
        }, 100);
      }
      const key = (code, k) => window.dispatchEvent(new KeyboardEvent('keydown', { code, key: k, bubbles: true }));
      // Sir Warin's yard is turned in the world (layout.js: its own frame has the open side on its -x and the
      // butt facing its +z), so a spot by a pell or the butt is given in the yard's frame, as yard.js gives it
      const Y = G.layout.LAYOUT.masters.warin.yard;
      const cos = Math.cos(Y.turn);
      const sin = Math.sin(Y.turn);
      const yard = {
        world: (lx, lz) => ({ x: Y.x + lx * cos + lz * sin, z: Y.z - lx * sin + lz * cos }),
        local: (x, z) => ({ x: (x - Y.x) * cos - (z - Y.z) * sin, z: (x - Y.x) * sin + (z - Y.z) * cos }),
      };
      // Elder Oswin's glade is turned in the world too (grove.js: its own frame has +z looking back down the
      // path), and its middle is open ground: where the dragic's and the meric's arts are tried on a foe. A spot
      // in it is given in the glade's own frame.
      const Gv = G.layout.LAYOUT.masters.oswin.grove;
      const gcos = Math.cos(Gv.turn);
      const gsin = Math.sin(Gv.turn);
      const glade = (lx, lz) => ({ x: Gv.x + lx * gcos + lz * gsin, z: Gv.z - lx * gsin + lz * gcos });
      window.__v5 = {
        hits,
        glade,
        // set down in the glade at one spot of its frame, turned to another (his arts put away and ready, as put)
        stand(a, b) {
          const from = glade(...a);
          const to = glade(...b);
          window.__v5.put(from.x, from.z, to.x, to.z);
        },
        // walked to a spot and turned (the eye behind him) with what he has on him LEFT on him — a shape, an
        // element held, the hush: put() takes those away
        set(x, z, fx, fz) {
          p.teleport(x, z, p.pos.y + 2);
          const yaw = Math.atan2(fx - x, fz - z);
          p.faceYaw(yaw);
          G.orbitCam.setView(yaw + Math.PI, 0.22, 5.2);
        },
        // One of the Ascension's foes set down in the glade by the game's own hand (foes.spawn) — of a band that
        // is no task's, so nothing is paid or told for it — standing still unless told otherwise (`still: false`:
        // it prowls and hunts as its kind does); senseless, held fast or dazed for so many seconds if asked.
        foe(kind, lx, lz, { band = 'pack', side = 'foe', still = true, sleep = 0, root = 0, stun = 0 } = {}) {
          const at = glade(lx, lz);
          const f = A.foes.spawn(kind, at.x, at.z, { side, home: { x: at.x, z: at.z, r: 1 }, band, seed: 3 });
          if (still) f.wait = 999;
          f.sleep = sleep;
          f.root = root;
          f.stun = stun;
          return f;
        },
        // …and every one of them taken away again, with whatever he had laid down or on him
        tidy() {
          A.foes.clear();
          A.arts.reset();
          A.arts.readyAll();
          p.hp = p.maxHp;
          p.onHpChange(p.hp, p.maxHp);
        },
        // what the speech box shows of a word called out (a mind's answer, a master's praise): read as it is put up
        called() {
          const s = G.folk.talkShown();
          return s?.call ? { who: s.who, text: s.text, aside: document.querySelector('#talk [data-talk-aside]')?.textContent ?? '' } : null;
        },
        run(seconds) {
          const yaw = G.orbitCam.getYaw();
          for (let i = 0; i < Math.round(seconds / DT); i++) {
            p.update(DT, yaw, G.colliders);
            A.update(DT);
          }
        },
        // stepped until the test holds: → the seconds it took, or -1
        runUntil(test, max = 8) {
          const yaw = G.orbitCam.getYaw();
          for (let t = 0; t < max; t += DT) {
            p.update(DT, yaw, G.colliders);
            A.update(DT);
            if (test()) return t + DT;
          }
          return -1;
        },
        // set down on his feet (on the floor under `y`, inside a house of two floors), whole, turned to a spot,
        // the eye behind him (an art is aimed where the eye looks)
        put(x, z, fx, fz, y) {
          p.respawn(x, z, y ?? Infinity);
          const yaw = Math.atan2(fx - x, fz - z);
          p.faceYaw(yaw);
          G.orbitCam.setView(yaw + Math.PI, 0.22, 5.2);
          A.arts.reset();
          A.arts.readyAll();
          hits.length = 0;
        },
        yard,
        // set down in the yard (dx, dz) off a thing in it, in the yard's own frame, turned to `face` (the thing)
        putBy(t, dx, dz, face = t) {
          const l = yard.local(t.x, t.z);
          const w = yard.world(l.x + dx, l.z + dz);
          window.__v5.put(w.x, w.z, face.x, face.z);
        },
        art: (n) => key(`Digit${n}`, String(n)), // the number key itself: ascent.js's own listener
        F: () => key('KeyF', 'f'), // player.js's own listener: an art of the hand or the air, else the plain swing
        X: () => key('KeyX', 'x'),
        stamina: () => G.getState().stamina.current,
        taken: () => hits.map((h) => [h.kind, +h.d.toFixed(3)]),
      };
    });

  // a page loaded on a seed (or on what is saved). `loud`: with the narrator's words and the waymark, which
  // ?intro=0 (the suite's quiet day) puts away — a seeded save owes no opening, so nothing else comes with them
  const load = async (save, extra = '', { loud = false } = {}) => {
    if (save) await g((s) => sessionStorage.setItem('smoke-seed', s), JSON.stringify(save));
    const day = loud ? DAY.replace('&intro=0', '') : DAY;
    await page.goto(`http://localhost:${PORT}/?smoke=${scenario}${day}${extra}`, { waitUntil: WAIT, timeout: 60000 });
    want(await until(() => !!window.__game?.ascent && window.__game.player.isEnabled(), null, 60000), 'the game never came up after a load');
    await wait(1200);
    await rig();
  };

  // a talk heard to its end: `pick(shown, said)` chooses a reply (its index); → the lines said
  const talk = async (pick = () => 0, max = 600) => {
    const said = [];
    let idle = 0;
    for (let i = 0; i < max; i++) {
      const now = await g(() => ({ live: window.__game.folk.talking(), shown: window.__game.folk.talkShown(), aside: document.querySelector('#talk [data-talk-aside]')?.textContent ?? '' }));
      if (!now.live) {
        if (++idle > 12) break;
        await wait(200);
        continue;
      }
      idle = 0;
      const shown = now.shown;
      if (!shown || !shown.written || shown.call) {
        await wait(150);
        continue;
      }
      if (said.at(-1)?.text !== shown.text || said.at(-1)?.replies?.join() !== shown.replies?.join()) said.push({ who: shown.who, text: shown.text, replies: shown.replies, aside: now.aside });
      if (shown.replies) {
        const k = await pick(shown, said);
        if (k === null) break;
        await page.keyboard.press(`Digit${k + 1}`);
      } else await page.keyboard.press('Enter');
      await wait(340);
    }
    return said;
  };
  const heard = (said, re) => said.some((l) => re.test(l.text) || re.test(l.aside ?? ''));
  const withinBox = (said, whose) => {
    for (const l of said) want(l.text.length <= 118, `${whose}: a line of ${l.text.length} letters (“${l.text.slice(0, 60)}…”)`);
  };
  // a reply chosen by its words (the first of those given that is offered), else the last offered
  const byWords = (...labels) => (shown) => {
    for (const l of labels) if (shown.replies.includes(l)) return shown.replies.indexOf(l);
    return shown.replies.length - 1;
  };
  // …each of them chosen ONCE in the talk, else the last offered. A number pressed before the replies have settled
  // is not taken (talk.js SETTLE) and the same line is asked of again, so a choice is remembered by how many lines
  // had been heard when it was made: while that line stands, it is made again.
  const eachOnce = (...labels) => {
    const at = new Map();
    return (shown, said) => {
      for (const l of labels) {
        const i = shown.replies.findIndex((x) => x.startsWith(l));
        if (i >= 0 && (!at.has(l) || at.get(l) === said.length)) {
          at.set(l, said.length);
          return i;
        }
      }
      return shown.replies.length - 1;
    };
  };
  // the keys his again, no talk staged
  const free = (ms = 30000) => until(() => !window.__game.folk.visiting() && !window.__game.folk.talking() && window.__game.player.isEnabled(), null, ms);
  const vitals = () =>
    g(() => {
      const G = window.__game;
      const s = G.getState();
      return { stamina: s.stamina.current, cap: s.stamina.current, coins: s.coins, xp: Object.values(s.stats).reduce((n, v) => n + v.level * 100000 + v.xp, 0), streak: s.streak.current, best: s.streak.best, hp: G.player.hp, mode: G.player.mode, rank: s.rank };
    });
  const samePay = (a, b, what) => want(a.coins === b.coins && a.xp === b.xp && a.streak === b.streak && a.best === b.best && b.stamina <= a.stamina, `${what} paid or took something (${JSON.stringify(a)} → ${JSON.stringify(b)})`);
  const frames = (n = 2) => g((n) => new Promise((r) => { let k = n; const f = () => (--k <= 0 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  // Where each master stands and where a guest stands before him (`at`, on his floor), his bench, what is
  // struck at his place, and his ceremony's mark — read from the game, so the real places and their
  // stand-ins (src/scene/masters/index.js) are walked alike.
  const where = () =>
    g(() => {
      const A = window.__game.ascent;
      const P = A.places();
      const out = { places: P };
      for (const id of Object.keys(window.__game.CONFIG.masters)) {
        const m = A.masters[id];
        out[id] = {
          at: P[id],
          spot: { x: m.spot.x, y: m.spot.y, z: m.spot.z },
          bench: { x: m.bench.x, y: m.bench.y, z: m.bench.z, facing: m.bench.facing },
          targets: m.targets.map(({ x, y, z, r, top, kind }) => ({ x, y, z, r, top, kind })),
          ceremony: m.place.ceremony ? { ...m.place.ceremony } : null,
          // (what of his place a meric may take into his body: Elder Oswin's grove has all four)
          elements: (m.place.elements ?? []).map(({ kind, x, z, r }) => ({ kind, x, z, r })),
        };
      }
      return out;
    });
  const put = async (x, z, fx, fz, y) => {
    await g(([x, z, fx, fz, y]) => window.__v5.put(x, z, fx, fz, y), [x, z, fx, fz, y === undefined ? null : y + 0.5]);
    await frames(2);
  };
  // …in Sir Warin's yard, (dx, dz) off a pell or the butt in the yard's own frame, turned to it
  const putBy = async (t, dx, dz) => {
    await g(([t, dx, dz]) => window.__v5.putBy(t, dx, dz), [t, dx, dz]);
    await frames(2);
  };
  // E at a master, from a guest's distance (on his floor): → the prompt that was offered
  const toMaster = async (id, W) => {
    const m = W[id];
    await put(m.at.x, m.at.z, m.spot.x, m.spot.z, m.at.y);
    const offer = await promptOffered();
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.folk.talking(), null, 20000), `E by ${masterWho(id)} began no talk (the prompt said “${offer}”)`);
    return offer;
  };
  // on his mentor's bench spot, turned the way it faces
  const toBench = (b) => put(b.x, b.z, b.x + Math.sin(b.facing), b.z + Math.cos(b.facing), b.y);
  // the art bar as drawn: "key:art:state" a tile
  const tiles = () => g(() => [...document.querySelectorAll('#hud-arts .art-tile')].map((t) => `${t.dataset.slot}:${t.dataset.art ?? ''}:${t.dataset.state ?? ''}`).join(' '));
  // the Character page, opened from Esc
  const openSheet = async () => {
    await page.keyboard.press('Escape');
    want(await until(() => window.__game.openPanelId() === 'settings', null, 10000), 'Esc did not open the settings');
    await page.click('#settings-panel [data-tab="character"]');
    want(await until(() => !!document.querySelector('#settings-panel [data-character] [data-ch-virtues]'), null, 10000), 'the Character tab did not draw');
    await frames(3);
  };
  const shutSheet = async () => {
    await page.keyboard.press('Escape');
    want(await until(() => !window.__game.openPanelId() && window.__game.player.isEnabled(), null, 10000), 'Esc did not shut the Character page');
  };

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'paths') {
    await rig();

    // 0) the tables: four paths of four virtues, six arts each, taught in turn; the swordsman's armor the best;
    // four masters, each of one kind his own (a tie of virtues goes to it)
    const tables = await g(() => {
      const { rules: R } = window.__game.ascent;
      const C = window.__game.CONFIG;
      const bad = [];
      const grows = { sword: 'ath', wizard: 'wis', artificer: 'int', sorcerer: 'inf' };
      if (R.PATH_ORDER.length !== 4) bad.push(`${R.PATH_ORDER.length} paths, not four`);
      for (const [id, v] of Object.entries(grows)) if (R.PATHS[id]?.virtue !== v) bad.push(`the ${id} does not grow from ${v}`);
      for (const id of R.PATH_ORDER) {
        const arts = R.artsOf(id);
        if (arts.length !== 6 || arts.some((a, i) => a.slot !== i + 1)) bad.push(`${id}: not six arts in its order`);
        if (arts[0].level !== 1) bad.push(`${id}: its first art is not taught at level 1`);
        for (let i = 1; i < arts.length; i++) if (arts[i].level <= arts[i - 1].level) bad.push(`${id}: ${arts[i].id} is not taught later than ${arts[i - 1].id}`);
        for (const a of arts) {
          if (!(a.cost > 0)) bad.push(`${a.id} costs no stamina`);
          if (!(a.lesson?.length >= 2)) bad.push(`${a.id}: no lesson`);
          for (const line of a.lesson ?? []) if (line.length > 118) bad.push(`${a.id}: a lesson line of ${line.length} letters`);
        }
        const armor = C.paths.armor[id];
        if (!(armor[0] > 0 && armor[0] < armor[1] && armor[1] < armor[2] && armor[2] < 1)) bad.push(`${id}: its outfit does not grow with his rank`);
      }
      for (let t = 0; t < 3; t++) for (const id of ['wizard', 'artificer', 'sorcerer']) if (C.paths.armor.sword[t] <= C.paths.armor[id][t]) bad.push(`the swordsman's armor is not the best at tier ${t} (against the ${id})`);
      const sword = R.ARTS.filter((a) => a.path === 'sword');
      if (!sword.some((a) => a.does.some((d) => d.kind === 'bolt' && d.range >= 12))) bad.push('the swordsman has no long-range art');
      if (!sword.some((a) => a.slot === 'air') || !sword.some((a) => a.cast.air && typeof a.slot === 'number')) bad.push('the swordsman has no art of the air');
      const wiz = R.artsOf('wizard');
      if (!wiz.some((a) => a.cast.hands) || !wiz.some((a) => !a.cast.hands)) bad.push('the wizard has not both lesser spells (a bare hand) and great ones (the spellcaster)');
      if (!R.artsOf('sorcerer').every((a) => a.cast.hands)) bad.push('a sorcerer’s art wants something in the hand');
      if (!R.artsOf('artificer').some((a) => a.cast.show)) bad.push('the artificer has no device shown in his hands');
      const own = Object.entries(C.masters).map(([id, m]) => `${id}:${m.path}`).sort().join();
      if (own !== 'basilia:sorcerer,gervase:artificer,idonea:wizard,warin:sword') bad.push(`the masters' own kinds: ${own}`);
      // the title: the strongest virtue's path; a tie keeps the title held, else goes to the master's own kind
      const st = (a, i, w, f) => ({ ath: { level: a, xp: 0 }, int: { level: i, xp: 0 }, wis: { level: w, xp: 0 }, inf: { level: f, xp: 0 } });
      if (R.titleOf(st(2, 2, 6, 2), null, 'sword') !== 'wizard') bad.push('the strongest virtue does not name the title');
      if (R.titleOf(st(5, 2, 5, 2), null, 'wizard') !== 'wizard' || R.titleOf(st(5, 2, 5, 2), null, 'sword') !== 'sword') bad.push('a tie does not go to the master’s own kind');
      if (R.titleOf(st(5, 2, 5, 2), 'sword', 'wizard') !== 'sword') bad.push('a tie does not keep the title he holds');
      return bad;
    });
    for (const b of tables) want(false, b);
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const near = (a, b) => Math.abs(a - b) < 0.02;
    let W = await where();

    // 1) a peasant at Lady Basilia's: she is there, teaches him nothing yet, and says how far off a Squire is
    {
      const v = BASILIA;
      const B = W.basilia;
      await put(B.at.x, B.at.z, B.spot.x, B.spot.z, B.at.y);
      const offer = await promptOffered();
      want(offer.includes(`talk with ${v.stranger}`), `a stranger's prompt by Lady Basilia says “${offer}”`);
      const before = await vitals();
      for (const k of ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'KeyX']) await page.keyboard.press(k);
      await wait(600);
      const after = await vitals();
      want(after.stamina === before.stamina && after.mode === 'normal', 'the number keys did something for a man with no mentor');
      want(await g(() => document.getElementById('hud-arts').classList.contains('hidden') && document.getElementById('hud-path').classList.contains('hidden')), 'an art bar or a title is shown to a man with no mentor');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 20000), 'E by Lady Basilia began no talk');
      const said = await talk(byWords(REPLY.teach));
      want(await free(), 'the keys never came back after the peasant’s talk');
      withinBox(said, 'the peasant’s talk');
      const f = factsOf('basilia', { rank: 'Peasant', toSquire: FLOOR.Squire - 4 });
      const gap = missing(said, [...[].concat(v.introduce(f, 'peasant')), v.notYet(f), ...[].concat(v.teaches(f)), ...[].concat(v.mentorIs(f)), v.becomeSquire(f), v.meanwhile(f)]);
      want(gap === null, `the peasant's talk with Lady Basilia: “${gap}” was not heard in its place (${said.map((l) => l.text).join(' / ')})`);
      want(said.find((l) => l.text === v.notYet(f))?.replies?.join() === [REPLY.teach, REPLY.mentor].join(), 'a peasant is not asked what he wants to know');
      const s = await g(() => ({ met: window.__game.getState().met?.basilia, training: window.__game.getState().training ?? null, can: window.__game.ascent.rules.canChooseMentor(), took: window.__game.ascent.rules.chooseMentor('basilia') }));
      want(s.met === true, 'the meeting with Lady Basilia was not kept');
      want(s.training === null && !s.can && s.took === false, 'a peasant could choose a mentor');
      samePay(before, await vitals(), 'the peasant’s talk');
      await put(B.at.x, B.at.z, B.spot.x, B.spot.z, B.at.y);
      want((await promptOffered()).includes(`talk with ${masterWho('basilia')}`), 'once met, her prompt does not name her');
      // her straw men are free: a peasant's stick strikes one for the stick's own 1
      const man = B.targets[0];
      const swing = await g(([t, y]) => {
        const V = window.__v5;
        V.put(t.x - 1.4, t.z, t.x, t.z, y);
        const s0 = V.stamina();
        V.F();
        V.run(1.2);
        return { hits: V.taken(), spent: s0 - V.stamina() };
      }, [man, B.at.y + 0.5]);
      want(swing.hits.length === 1 && swing.hits[0][0] === man.kind && swing.hits[0][1] === 1, `a peasant's swing at Lady Basilia's ${man.kind}: ${JSON.stringify(swing.hits)}`);
      want(swing.spent === C.stamina.attackCost, `a peasant's swing cost ${swing.spent} stamina`);
    }

    // 2) Each master chosen in turn by a Squire (a save of his own each), his strongest virtue never the
    // master's own kind: the offer, the warning heard before the yes, the title given and the outfit with it,
    // the first lesson — of the master's OWN kind, the only kind he teaches (One Kind Each) — and then a second
    // art of ANOTHER kind, asked of ITS master by its name. Sir Warin's man asks after the other masters and
    // thinks again once; then each master's own turn:
    //   Sir Warin's wizard:      the Lunge, then the Firebolt from Dame Idonea; his spells at the straw butt,
    //                            through each spellcaster; his keys swapped on the Character page, the art bar
    //                            following; an empty key refused, its tile blinking
    //   Dame Idonea's swordsman: the Firebolt and the wand with it, then the Lunge from Sir Warin; X changing
    //                            the spellcaster
    //   Master Gervase's sorcerer: the Crossbow, waiting at his bench; the knocking stone shown to him, as the
    //                            talk ends; X refused before he knows a spell; the Lunge from Sir Warin, on key 1
    //   Lady Basilia's artificer: the Wild Bolt; the Crossbow from Master Gervase, built at HER bench (kept
    //                            across a reload), and shot
    const SQUIRES = [
      { id: 'warin', levels: [2, 2, 6, 2], title: 'wizard', second: 'firebolt', from: 'idonea', others: true, thinkAgain: true },
      { id: 'idonea', levels: [6, 2, 2, 2], title: 'sword', second: 'lunge', from: 'warin' },
      { id: 'gervase', levels: [2, 2, 2, 6], title: 'sorcerer', second: 'lunge', from: 'warin' },
      { id: 'basilia', levels: [2, 6, 2, 2], title: 'artificer', second: 'crossbow', from: 'gervase' },
    ];
    for (const S of SQUIRES) {
      const { id } = S;
      const v = VOICES[id];
      const who = masterWho(id);
      const [ath, int, wis, inf] = S.levels;
      const levels = { ath, int, wis, inf };
      // (Master Gervase's squire is shown the way in only after his first lesson: until then it is not named)
      const F = factsOf(id, { rank: 'Squire', levels, title: S.title, shown: id !== 'gervase' });
      const first = artById(FIRST[CONFIG.masters[id].path]); // (his master's own kind's first: One Kind Each)
      const second = artById(S.second);
      await load(seed({ rank: 'Squire', levels: S.levels }));
      W = await where();
      const M = W[id];
      const before = await vitals();
      want(await g(() => window.__game.ascent.rules.canChooseMentor()), `a Squire with no mentor cannot choose ${who}`);
      const offer = await toMaster(id, W);
      want(offer.includes(`talk with ${v.stranger}`), `a new Squire's prompt by ${who} says “${offer}”`);
      // the offer heard to its end: the others asked after, the yes taken back once, if this man does so. (Each of
      // those is chosen once — remembered by how many lines had been heard when it was chosen, and chosen again
      // while that line stands: a number pressed before the replies have settled is not taken, talk.js SETTLE.)
      let askedAt = null;
      let againAt = null;
      let keptNothing = null;
      const said = await talk(async (shown, sofar) => {
        const r = shown.replies;
        if (r.includes(REPLY.want)) {
          if (S.others && (askedAt === null || askedAt === sofar.length)) {
            askedAt = sofar.length;
            return r.indexOf(REPLY.others);
          }
          if (againAt !== null && keptNothing === null) keptNothing = await g(() => !window.__game.getState().training);
          return r.indexOf(REPLY.want);
        }
        if (r.includes(REPLY.sure)) {
          if (S.thinkAgain && (againAt === null || againAt === sofar.length)) {
            againAt = sofar.length;
            return r.indexOf(REPLY.again);
          }
          return r.indexOf(REPLY.sure);
        }
        return r.length - 1;
      });
      await page.screenshot({ path: `scripts/smoke-paths-${id}.png` });
      want(await free(90000), `the keys never came back after choosing ${who}`);
      withinBox(said, `the choosing of ${who}`);
      const Wn = v.warning(F);
      const warning = [v.warnLead(F), Wn.grows, Wn.deeds, Wn.neglect, Wn.title, Wn.follows, Wn.six, Wn.one, WAR, v.sure(F)];
      const Cn = v.chosen(F);
      const expect = [
        ...[].concat(v.introduce(F, 'offer')),
        v.rankGreet(F),
        v.offerPlace(F),
        ...(S.others ? [v.othersLead(F), ...MASTER_ORDER.filter((o) => o !== id).map((o) => `${masterWho(o)} keeps ${VOICES[o].home}.`), v.othersEnd(F)] : []),
        ...[].concat(v.mentorIs(F)),
        ...warning,
        ...(S.thinkAgain ? [v.thinkAgain(F), ...warning] : []),
        Cn.done,
        Cn.outfit,
        v.firstLesson(F),
        ...lessonLines(id, F, first, true),
        ...(id === 'gervase' ? [v.showLine(F)] : []),
      ];
      const gap = missing(said, expect);
      want(gap === null, `the choosing of ${who}: “${gap}” was not heard in its place (${said.map((l) => l.text).join(' / ')})`);
      want(said.find((l) => l.text === v.offerAsk(F))?.replies?.join() === [REPLY.mentor, REPLY.others, REPLY.want, 'Not today'].join(), `${who}'s offer does not ask what it should`);
      want(said.find((l) => l.text === v.sure(F))?.replies?.join() === [REPLY.sure, REPLY.again].join(), `${who} does not ask whether he is sure`);
      want(asideOf(said, Wn.six) === KEYS_ASIDE, `the six keys' word is not told beside ${who}'s (“${asideOf(said, Wn.six)}”)`);
      want(asideOf(said, Cn.done) === `${who} is your mentor.`, `the choosing is not told as done (“${asideOf(said, Cn.done)}”)`);
      const lastLine = lessonLines(id, F, first, true).at(-1);
      const told = first.path === 'artificer' ? `Build the ${first.name} at ${v.bench(F.shown)}.` : learnedLine(first, 1);
      want(asideOf(said, lastLine) === told, `the first lesson's word beside ${who}'s: “${asideOf(said, lastLine)}”, not “${told}”`);
      if (S.thinkAgain) want(keptNothing === true, '“Let me think again” kept a mentor all the same');
      if (S.others) want(!said.some((l) => /workshop|underground|knock/i.test(l.text)), `${who}'s word of the other masters gives the workshop away`);
      const s = await g(() => {
        const G = window.__game;
        const st = G.getState();
        const A = G.ascent;
        const hud = document.getElementById('hud-path');
        return {
          t: st.training,
          met: st.met ?? {},
          told: st.history.map((h) => `${h.type}:${h.questText}`),
          armor: G.player.armor,
          worn: A.armor.worn(),
          hand: A.state().hand,
          line: hud.classList.contains('hidden') ? '' : hud.textContent,
          again: A.rules.chooseMentor('warin'),
          can: A.rules.canChooseMentor(),
        };
      });
      console.log(`chosen ${id}:`, JSON.stringify({ ...s, told: s.told.slice(-3) }));
      const device = first.path === 'artificer';
      want(s.t?.mentor === id && s.t.title === S.title && !!s.t.since, `the save does not keep ${who} as his mentor with the ${S.title}'s title (${JSON.stringify(s.t)})`);
      want(Object.keys(s.t?.learned ?? {}).join() === (device ? '' : first.id), `learned after the first lesson: ${Object.keys(s.t?.learned ?? {})}`);
      want((s.t?.keys ?? []).join() === (device ? ',,,,,' : `${first.id},,,,,`), `his keys after the first lesson: ${s.t?.keys}`);
      if (device) want(s.t?.building === first.id, `the ${first.name} does not wait at the bench (${s.t?.building})`);
      want(s.told.includes(`mentor:Became the squire of ${who}`), 'the choosing is not in his deed list');
      if (!device) want(s.told.includes(`lesson:Learned ${first.name} from ${who}`), 'the first lesson is not in his deed list');
      want(s.met[id] === true, 'the meeting was not kept');
      want(s.armor === C.paths.armor[S.title][0], `his outfit turns aside ${s.armor}, not a Squire ${S.title}'s ${C.paths.armor[S.title][0]}`);
      want(s.worn.path === S.title && s.worn.tier === 0 && s.worn.pieces > 0 && !s.worn.crowned, `he is not dressed as a Squire ${S.title} (${JSON.stringify(s.worn)})`);
      want(s.hand === (first.path === 'wizard' ? 'wand' : null), `in his hand: ${s.hand}`); // (the wand comes with a first spell)
      want(s.line === PATHS[S.title].name, `his title under his rank reads “${s.line}”`);
      want(s.again === false && s.can === false, 'a mentor could be chosen twice');
      samePay(before, await vitals(), `the choosing of ${who}`);
      if (!device) want(await until((t) => [...document.querySelectorAll('#hud-arts .art-tile')].map((x) => `${x.dataset.slot}:${x.dataset.art ?? ''}:${x.dataset.state}`).join(' ') === t, `1:${first.id}:ready 2::empty 3::empty 4::empty 5::empty 6::empty`, 8000), `the art bar reads ${await tiles()}`);

      // Master Gervase: the stone shown to him as the talk ends — "knock", three raps, the grind, the way down
      if (id === 'gervase') {
        const g2 = await g(() => ({ t: window.__game.getState().training, stone: window.__game.ascent.state().stone }));
        want(g2.t.shown === dstr(0), `the stone was not shown to his squire (shown: ${g2.t.shown})`);
        const heardCalls = (await calls()).join(' | ');
        for (const k of ['knock', 'opens', 'below']) want(heardCalls.includes(GERVASE.showing[k]), `Master Gervase did not say “${GERVASE.showing[k]}” at the stone (${heardCalls})`);
        console.log('the stone after the showing:', g2.stone);
      }

      // Master Gervase's sorcerer: X before he knows a spell — no spellcaster yet, and who will hand him one
      if (id === 'gervase') {
        const n = (await g(() => (window.__seen?.toasts ?? []).length));
        await page.keyboard.press('KeyX');
        want(await until(([n, line]) => (window.__seen?.toasts ?? []).slice(n).includes(line), [n, noFocus(id)], 8000), `X before a spell is not refused with “${noFocus(id)}” (${await toasts()})`);
        want((await g(() => window.__game.ascent.state().hand)) === null, 'X put something in his hand before he knew a spell');
      }

      // the second art, of another kind: asked of ITS master by its name (One Kind Each) — on the first free key,
      // or (a device: the Crossbow, Master Gervase's) waiting at HIS MENTOR's bench
      const from = S.from;
      const v2 = VOICES[from];
      const ask = `Teach me ${second.name}`;
      const firstOnKey = first.path !== 'artificer'; // (a device of his first lesson is on no key until it is built)
      const key2 = firstOnKey ? 2 : 1;
      await toMaster(from, W);
      // (asked whenever it is offered: a number pressed before the replies settle is not taken, talk.js SETTLE —
      // and once it is taught the menu offers the kind's NEXT art, never this one again)
      const visit = await talk((shown) => {
        const r = shown.replies;
        if (r.includes(ask)) return r.indexOf(ask);
        return r.includes('Goodbye') ? r.indexOf('Goodbye') : r.length - 1;
      });
      want(await free(), `the keys never came back after ${masterWho(from)} taught ${who}'s squire`);
      withinBox(visit, `${masterWho(from)}'s lesson to ${who}'s squire`);
      const F2 = factsOf(from, { rank: 'Squire', levels, title: S.title, mentor: id, shown: false });
      const menu = visit.find((l) => l.replies?.includes(ask));
      want(menu?.text === v2.placeLine(F2), `${masterWho(from)} offers “${ask}” under “${menu?.text}” [${visit.find((l) => l.replies)?.replies}]`);
      want(!visit.some((l) => l.replies?.includes('Is there work for me?') || l.replies?.includes('Raise the militia')), `${masterWho(from)} offers another master's squire work`);
      want(visit.every((l) => !l.replies || l.replies.every((r) => !r.startsWith('Teach me ') || artsOf(second.path).some((a) => r === `Teach me ${a.name}`))), `${masterWho(from)} offers an art not of his kind: ${visit.filter((l) => l.replies).map((l) => l.replies.join('|')).join(' / ')}`);
      const lesson2 = lessonLines(from, F2, second, true);
      const gap2 = missing(visit, [v2.pupilGreet(F2), v2.anySquire(F2), ...lesson2, v2.parting(F2)]);
      want(gap2 === null, `${masterWho(from)}'s lesson to ${who}'s squire: “${gap2}” was not heard in its place`);
      const device2 = second.path === 'artificer';
      const word2 = device2 ? `Build the ${second.name} at ${v.bench(false)}.` : learnedLine(second, key2); // (his MENTOR's bench, as mentorTalk.js benchOf names it)
      want(asideOf(visit, lesson2.at(-1)) === word2, `the second lesson's word: “${asideOf(visit, lesson2.at(-1))}”, not “${word2}”`);
      const t2 = await g(() => window.__game.getState().training);
      const keysNow = [...(firstOnKey ? [first.id] : []), ...(device2 ? [] : [second.id])];
      want(t2.keys.map((k) => k ?? '').join() === [...keysNow, ...Array(6 - keysNow.length).fill('')].join(), `his keys after the second lesson: ${t2.keys}`);
      want(Object.keys(t2.learned).sort().join() === keysNow.slice().sort().join(), `learned: ${Object.keys(t2.learned)}`);
      if (device2) want(t2.building === second.id, `the ${second.name} does not wait at ${who}'s bench (${t2.building})`);
      if (second.path === 'wizard') want(t2.focus === 'wand', `his first spell did not put the wand in his hand (${t2.focus})`);
      const bar2 = [...keysNow, ...Array(6 - keysNow.length).fill(null)].map((k, i) => `${i + 1}:${k ?? ''}:${k ? 'ready' : 'empty'}`).join(' ');
      want(await until((t) => [...document.querySelectorAll('#hud-arts .art-tile')].map((x) => `${x.dataset.slot}:${x.dataset.art ?? ''}:${x.dataset.state}`).join(' ') === t, bar2, 8000), `after the second lesson the art bar reads ${await tiles()}`);
      samePay(before, await vitals(), `${who}'s squire's lessons`);

      // Lady Basilia: the Crossbow Master Gervase taught her squire waits at HER bench — across a reload — and is
      // built there, and shot
      if (id === 'basilia') {
        await load();
        const kept = await g(() => ({ building: window.__game.ascent.state().building, saved: window.__game.getState().training.building ?? null }));
        want(kept.building === 'crossbow' && kept.saved === 'crossbow', `after a reload the bench has forgotten the Crossbow (${JSON.stringify(kept)})`);
        W = await where();
        await toMaster(id, W);
        const again = await talk(byWords('Goodbye'));
        want(await free(), 'the keys never came back after the visit before the bench');
        want(again[0]?.text === v.unbuilt(second, F), `with the Crossbow waiting at the bench, Lady Basilia opens “${again[0]?.text}”`);
        await toBench(W.basilia.bench);
        const at = await promptOffered();
        want(at.includes(`build the ${second.name}`), `her bench offers “${at}”`);
        await page.keyboard.press('KeyE');
        want(await until(() => !!window.__game.getState().training.learned.crossbow, null, 20000), 'the Crossbow was never built');
        want(await until(() => window.__game.player.mode === 'normal', null, 10000), 'he never straightened from the bench');
        want((await toasts()).includes(learnedLine(second, 2, 'built')), 'he is not told it is built, and on which key');
        const b = await g(() => ({ keys: window.__game.getState().training.keys, building: window.__game.getState().training.building ?? null }));
        want(b.keys[0] === first.id && b.keys[1] === 'crossbow' && b.building === null, `after the bench: ${JSON.stringify(b)}`);
        await toBench(W.basilia.bench);
        await wait(500);
        want(!/build the/.test(await promptNow()), 'the bench still offers the Crossbow once it is built');
        const man = W.basilia.targets[0];
        const shot = await g(([t, y]) => {
          const G = window.__game;
          const V = window.__v5;
          const A = G.ascent;
          const R = A.rules;
          const art = R.artById('crossbow');
          // from in front of it (her straw men face the court's middle, +x; the court's wall stands just behind
          // them, and stops a quarrel loosed from outside it)
          V.put(t.x + 6, t.z, t.x, t.z, y);
          const s0 = V.stamina();
          V.art(2);
          V.run(0.3);
          const shown = A.state().hand;
          V.run(1.5);
          return { shown, after: A.state().hand, hits: V.taken(), spent: s0 - V.stamina(), dmg: +(art.does[0].dmg * G.CONFIG.paths.rankPower.Squire * R.pathPower('artificer')).toFixed(3), cost: art.cost };
        }, [man, W.basilia.at.y + 0.5]);
        console.log('the crossbow at her straw man:', JSON.stringify(shot));
        want(shot.shown === 'crossbow' && shot.after === null, `the crossbow is not in his hands for the shot and put away after (${shot.shown}, ${shot.after})`);
        want(shot.hits.length === 1 && shot.hits[0][0] === man.kind && near(shot.hits[0][1], shot.dmg) && shot.spent === shot.cost, `the quarrel: ${JSON.stringify(shot)}`);
        // tried before her, the art she has just seen built: a word from her, a moment after
        want(await until((lines) => (window.__calls ?? []).some((c) => lines.includes(c)), v.praise(second), 10000), `Lady Basilia said nothing of the Crossbow tried before her (${(await calls()).join(' | ')})`);
      }

      // Dame Idonea's swordsman, a spell his now: X changes the spellcaster — the book, the staff, his weapon, the wand
      if (id === 'idonea') {
        const order = [['book', focusLine('book')], ['staff', focusLine('staff')], [null, WEAPON_BACK], ['wand', focusLine('wand')]];
        for (const [item, line] of order) {
          const n = (await g(() => (window.__seen?.toasts ?? []).length));
          await page.keyboard.press('KeyX');
          want(await until(([n, line]) => (window.__seen?.toasts ?? []).slice(n).includes(line), [n, line], 8000), `X did not say “${line}”`);
          const now = await g(() => ({ hand: window.__game.ascent.state().hand, saved: window.__game.getState().training.focus ?? null }));
          want(now.hand === item && now.saved === item, `X did not put the ${item ?? 'weapon'} in his hand (${JSON.stringify(now)})`);
        }
      }

      // Sir Warin's wizard: his spells at the straw butt — what each spellcaster does to a Firebolt, and what a
      // Squire's bare hand cannot do
      if (id === 'warin') {
        const butt = M.targets.find((t) => t.kind === 'butt');
        const spells = await g(([butt]) => {
          const G = window.__game;
          const V = window.__v5;
          const A = G.ascent;
          const R = A.rules;
          const C = G.CONFIG;
          const fire = R.artById('firebolt');
          const spark = R.ARTS.find((a) => a.path === 'wizard' && a.slot === 'basic');
          const base = (art) => art.does[0].dmg * C.paths.rankPower[G.getState().rank] * R.pathPower('wizard');
          const out = { focus: [] };
          const at = () => V.putBy(butt, 0, 6);
          const hand = () => A.state().hand;
          // the wand: a Firebolt, and at once another (it has not gathered again), and a Spark on F
          at();
          let s0 = V.stamina();
          V.art(2);
          out.mode = G.player.mode;
          V.run(1.2);
          out.wand = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * R.FOCI.wand.power).toFixed(3), cost: Math.max(1, Math.round(fire.cost * R.FOCI.wand.cost)), left: A.arts.state().cooling.firebolt ?? 0, wait: fire.cooldown * R.FOCI.wand.cooldown };
          s0 = V.stamina();
          V.art(2);
          V.run(0.2);
          out.again = { spent: s0 - V.stamina(), hits: V.hits.length };
          at();
          s0 = V.stamina();
          V.F();
          out.sparkMode = G.player.mode;
          V.run(1.2);
          out.spark = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(spark) * R.FOCI.wand.power).toFixed(3), cost: Math.max(1, Math.round(spark.cost * R.FOCI.wand.cost)) };
          // X: the book, the staff, his weapon, the wand again
          for (const item of ['book', 'staff']) {
            at();
            V.X();
            s0 = V.stamina();
            V.art(2);
            V.run(1.2);
            out.focus.push({ item, hand: hand(), saved: G.getState().training.focus, hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * R.FOCI[item].power).toFixed(3), cost: Math.max(1, Math.round(fire.cost * R.FOCI[item].cost)) });
          }
          // his weapon in hand: a Squire's bare hand casts nothing, and F is a plain swing again
          at();
          V.X();
          s0 = V.stamina();
          V.art(2);
          V.run(0.6);
          out.bare = { hand: hand(), saved: G.getState().training.focus ?? null, spent: s0 - V.stamina(), hits: V.hits.length, bolts: A.arts.state().bolts };
          s0 = V.stamina();
          V.F();
          out.swingMode = G.player.mode;
          V.run(1.0);
          out.swing = { spent: s0 - V.stamina(), bolts: A.arts.state().bolts };
          V.X();
          out.back = hand();
          // a key with nothing on it
          at();
          s0 = V.stamina();
          V.art(4);
          V.run(0.3);
          out.empty = { spent: s0 - V.stamina(), mode: G.player.mode };
          return out;
        }, [butt]);
        console.log('spells:', JSON.stringify(spells));
        want(spells.mode === 'art', 'key 2 did not begin the Firebolt');
        want(spells.wand.hits.length === 1 && spells.wand.hits[0][0] === 'butt' && near(spells.wand.hits[0][1], spells.wand.dmg), `the wand's Firebolt struck ${JSON.stringify(spells.wand.hits)}, wanted the butt for ${spells.wand.dmg}`);
        want(spells.wand.spent === spells.wand.cost, `the wand's Firebolt cost ${spells.wand.spent}, not ${spells.wand.cost}`);
        want(spells.wand.left > 0 && spells.wand.left < spells.wand.wait, `a Firebolt cast is not gathering again (${spells.wand.left} of ${spells.wand.wait})`);
        want(spells.again.spent === 0 && spells.again.hits === 1, 'a spell still gathering was cast again');
        want(spells.sparkMode === 'art' && spells.spark.hits.length === 1 && near(spells.spark.hits[0][1], spells.spark.dmg) && spells.spark.spent === spells.spark.cost, `F with the wand in hand: ${JSON.stringify(spells.spark)}`);
        for (const f of spells.focus) {
          want(f.hand === f.item && f.saved === f.item, `X did not put the ${f.item} in his hand (${f.hand}, saved ${f.saved})`);
          want(f.hits.length === 1 && near(f.hits[0][1], f.dmg) && f.spent === f.cost, `the ${f.item}'s Firebolt: ${JSON.stringify(f)}`);
        }
        want(spells.focus[1].dmg > spells.focus[0].dmg && spells.focus[0].dmg > spells.wand.dmg, 'the staff does not hit hardest and the wand softest');
        want(spells.focus[0].cost < spells.wand.cost, 'the book is not the thrifty one');
        want(spells.bare.hand === null && spells.bare.saved === null && spells.bare.spent === 0 && spells.bare.hits === 0 && spells.bare.bolts === 0, `a Squire's bare hand cast a spell (${JSON.stringify(spells.bare)})`);
        want(spells.swingMode === 'attack' && spells.swing.spent === C.stamina.attackCost && spells.swing.bolts === 0, `F with his weapon in hand is not a plain swing (${spells.swingMode}, ${JSON.stringify(spells.swing)})`);
        want(spells.back === 'wand', 'a fourth X did not take up the wand again');
        want(spells.empty.spent === 0 && spells.empty.mode === 'normal', 'a key with nothing on it cast something');
        const told = await toasts();
        want(told.includes(focusLine('book')) && told.includes(focusLine('staff')) && told.includes(WEAPON_BACK) && told.includes(focusLine('wand')), 'X does not say what is in his hand');
        want(told.includes(`You need your wand, book or staff in hand to cast (X). Bare hands come with the rank of ${C.paths.handsFrom}.`), 'a Squire is not told why his bare hand casts nothing');
        want(told.includes(EMPTY_KEY), 'a key with nothing on it is not refused in words');
        // seen: the staff in hand, a Firebolt on its way
        await putBy(butt, 0, 6);
        await g(() => { const V = window.__v5; V.X(); V.X(); V.art(2); V.run(0.3); window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 0.9, 0.2, 4.2); });
        await frames(3);
        await page.screenshot({ path: 'scripts/smoke-paths-wizard.png' });
        await g(() => { window.__v5.X(); window.__v5.X(); }); // (the wand in hand again)

        // his keys swapped on the Character page: the Firebolt put on key 1, the Lunge goes to key 2 — and the art
        // bar follows once the page is shut
        await openSheet();
        await page.click('#settings-panel [data-put="firebolt:1"]');
        want(await until(() => window.__game.getState().training.keys.slice(0, 3).join() === 'firebolt,lunge,', null, 8000), `the Firebolt put on key 1 did not swap with the Lunge (${await g(() => window.__game.getState().training.keys)})`);
        want(await until(() => document.querySelector('#settings-panel [data-key-slot="1"]')?.dataset.art === 'firebolt' && document.querySelector('#settings-panel [data-key-slot="2"]')?.dataset.art === 'lunge', null, 8000), 'the Character page does not show the keys swapped');
        await shutSheet();
        want(await until((t) => [...document.querySelectorAll('#hud-arts .art-tile')].map((x) => `${x.dataset.slot}:${x.dataset.art ?? ''}:${x.dataset.state}`).join(' ') === t, '1:firebolt:ready 2:lunge:ready 3::empty 4::empty 5::empty 6::empty', 8000), `after the swap the art bar reads ${await tiles()}`);
        // an empty key, pressed: refused in words, and its tile blinks
        await putBy(butt, 0, 6);
        await wait(3800); // (a refusal said is not said again for 3.5 s of the world's clock: the spells' own was one)
        const n = (await g(() => (window.__seen?.toasts ?? []).length));
        const s0 = (await vitals()).stamina;
        await page.keyboard.press('Digit3');
        want(await until(([n, line]) => (window.__seen?.toasts ?? []).slice(n).includes(line), [n, EMPTY_KEY], 8000), 'an empty key pressed is not refused in words');
        want(await g(() => document.querySelector('#hud-arts .art-tile[data-slot="3"]')?.classList.contains('nudge')), 'the empty key’s tile does not blink');
        want((await vitals()).stamina === s0, 'an empty key cost stamina');
      }
    }

    // 3) the title follows his virtues: a Squire swordsman of Sir Warin's, Influence level with Athleticism and
    // nearly a level more, does a real deed of Influence at the Quest Board — and is a Sorcerer, dressed as one
    await load(seed({ rank: 'Squire', levels: [5, 2, 2, 5], xp: [0, 0, 0, 5 * CONFIG.xpPerLevel - 10], training: train('warin', 'sword', ['lunge']), met: { warin: true } }), '', { loud: true });
    {
      const s0 = await g(() => ({ title: window.__game.getState().training.title, worn: window.__game.ascent.armor.worn().path, line: document.getElementById('hud-path').textContent }));
      want(s0.title === 'sword' && s0.worn === 'sword' && s0.line === PATHS.sword.name, `before the deed, a tie kept the title he held? ${JSON.stringify(s0)}`);
      await g(() => window.__game.openPanel('board'));
      await setDeed('Spoke for the miller at the moot', { hour: 9, virtues: ['inf'] });
      await completeDeed(0);
      want(await until(() => window.__game.getState().stats.inf.level === 6, null, 10000), 'the deed did not lift his Influence to 6');
      await page.keyboard.press('Escape');
      want(await until(() => !window.__game.openPanelId(), null, 10000), 'the journal would not shut');
      want(await until((line) => (window.__seen?.toasts ?? []).includes(line), titleChanged('sorcerer'), 20000), `he is not told his title has changed (${await toasts()})`);
      const s1 = await g(() => {
        const G = window.__game;
        const st = G.getState();
        return { title: st.training.title, keys: st.training.keys, told: st.history.map((h) => `${h.type}:${h.questText}`), worn: G.ascent.armor.worn(), armor: G.player.armor, line: document.getElementById('hud-path').textContent, rank: st.rank };
      });
      console.log('the title after the deed:', JSON.stringify({ ...s1, told: s1.told.slice(-2) }));
      want(s1.title === 'sorcerer', `his title after Influence passed Athleticism: ${s1.title}`);
      want(s1.told.includes(`title:Became a Sorcerer: ${VIRTUE.inf} is now his strongest virtue`), 'the new title is not in his deed list');
      want(s1.worn.path === 'sorcerer' && s1.worn.tier === 0 && s1.armor === C.paths.armor.sorcerer[0], `his outfit did not follow the title (${JSON.stringify(s1.worn)}, ${s1.armor})`);
      want(s1.line === PATHS.sorcerer.name, `his title under his rank reads “${s1.line}”`);
      want(s1.keys[0] === 'lunge' && s1.rank === 'Squire', `the title took his keys or his rank with it (${s1.keys}, ${s1.rank})`);
      await page.screenshot({ path: 'scripts/smoke-paths-retitled.png' });
    }

    // 4) a Knight wizard of Dame Idonea's: the lesser spells from his bare hand, at less power; the great ones
    // still want the spellcaster
    await load(seed({ rank: 'Knight', levels: [3, 3, 16, 3], training: train('idonea', 'wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain'], { focus: null }), met: { idonea: true } }));
    W = await where();
    const butt = W.warin.targets.find((t) => t.kind === 'butt');
    const pells = W.warin.targets.filter((t) => t.kind === 'pell');
    {
      const k = await g(([butt]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const fire = R.artById('firebolt');
        const ball = R.artById('fireball');
        const rp = C.paths.rankPower.Knight * R.pathPower('wizard');
        const out = { armor: G.player.armor, worn: A.armor.worn(), hand: A.state().hand, tiles: A.arts.bar().map((b) => b.state).join() };
        V.putBy(butt, 0, 6);
        let s0 = V.stamina();
        V.art(1);
        V.run(1.3);
        out.bare = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(fire.does[0].dmg * rp * C.paths.handsPower).toFixed(3) };
        V.putBy(butt, 0, 6);
        s0 = V.stamina();
        V.art(4);
        V.run(0.5);
        out.great = { spent: s0 - V.stamina(), hits: V.hits.length, mode: G.player.mode };
        // the Ward, and a blow taken under it
        V.putBy(butt, 0, 6);
        V.art(3);
        V.run(0.8);
        out.guard = G.player.guard;
        G.player.takeDamage(10, G.player.pos.x, G.player.pos.z + 1);
        out.hp = G.player.hp;
        out.max = G.player.maxHp;
        out.ward = R.artById('ward').does[0].guard;
        // the wand taken up: the Fireball flies, and bursts on the butt
        V.putBy(butt, 0, 7);
        V.X();
        s0 = V.stamina();
        V.art(4);
        V.run(2.2);
        out.ball = { hand: A.state().hand, hits: V.taken(), spent: s0 - V.stamina(), burst: +(ball.does[0].burst.dmg * rp * R.FOCI.wand.power).toFixed(3) };
        return out;
      }, [butt]);
      console.log('knight wizard:', JSON.stringify(k));
      want(k.armor === C.paths.armor.wizard[1] && k.worn.tier === 1, `a Knight wizard's outfit: ${k.armor}, tier ${k.worn.tier}`);
      want(k.hand === null, 'he should begin with his weapon in hand');
      want(k.tiles === 'ready,ready,ready,nofocus,nofocus,empty', `a Knight's bare-handed art bar reads ${k.tiles}`);
      want(k.bare.hits.length === 1 && near(k.bare.hits[0][1], k.bare.dmg) && k.bare.spent > 0, `a Knight's bare-handed Firebolt: ${JSON.stringify(k.bare)}`);
      want(k.great.spent === 0 && k.great.hits === 0 && k.great.mode === 'normal', 'a great spell was cast from a bare hand');
      want((await toasts()).includes('Fireball is too great a spell for bare hands. Take up your wand, book or staff (X).'), 'he is not told a great spell wants the spellcaster');
      want(near(k.guard, k.ward), `the Ward's guard is ${k.guard}`);
      want(near(k.max - k.hp, 10 * (1 - k.armor) * (1 - k.ward)), `a blow of 10 under the Ward and his outfit took ${k.max - k.hp}`);
      want(k.ball.hand === 'wand' && k.ball.spent > 0 && k.ball.hits.some((h) => near(h[1], k.ball.burst)), `the Fireball through the wand: ${JSON.stringify(k.ball)}`);
    }

    // 5) a Lord swordsman of Sir Warin's: his swing is the sword's, and the six arts — the lunge, the whirl, the
    // air, the wind's edge
    await load(seed({ rank: 'Lord', levels: [30, 5, 5, 5], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', training: train('warin', 'sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']), met: { warin: true } }));
    {
      const s = await g(([pells]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const p = G.player;
        const blade = (p.attackDamage + C.paths.edge.Lord) * R.pathPower('sword');
        const dmg = (id, i = 0) => +(R.artById(id).does[i].dmg * blade).toFixed(3);
        const mid = pells[1];
        const out = { armor: p.armor, worn: A.armor.worn(), weapon: p.attackDamage, hand: A.state().hand, bar: A.arts.bar().map((b) => b.state).join() };
        const west = (d) => V.putBy(mid, -d, 0);
        const cast = (n) => {
          const s0 = V.stamina();
          V.art(n);
          return () => s0 - V.stamina();
        };
        // the plain swing
        west(1.5);
        let spent = (() => { const s0 = V.stamina(); V.F(); return () => s0 - V.stamina(); })();
        V.run(1.2);
        out.swing = { hits: V.taken(), spent: spent(), dmg: +blade.toFixed(3) };
        // 1 the Lunge: carried forward, through the pell's ground
        west(3.2);
        let from = { x: p.pos.x, z: p.pos.z };
        const moved = () => Math.hypot(p.pos.x - from.x, p.pos.z - from.z);
        spent = cast(1);
        V.run(1.2);
        out.lunge = { hits: V.taken(), spent: spent(), moved: moved(), dmg: dmg('lunge') };
        // 2 the Whirlwind: between two pells, each cut twice
        V.putBy({ x: (pells[0].x + pells[1].x) / 2, z: (pells[0].z + pells[1].z) / 2 }, -1.3, 0);
        spent = cast(2);
        V.run(1.3);
        out.whirl = { hits: V.taken(), spent: spent(), posts: new Set(V.hits.map((h) => h.z)).size };
        // 3 the Rising Cut, and in the air F: the Falling Cut
        west(1.5);
        spent = cast(3);
        const up = V.runUntil(() => p.airborne && p.mode === 'normal', 3);
        out.rising = { up, y: p.pos.y - p.groundAt(p.pos.x, p.pos.z), hits: V.taken() };
        V.F();
        out.fallMode = p.mode;
        const down = V.runUntil(() => !p.airborne && p.mode === 'normal', 4);
        V.run(0.3);
        out.falling = { down, hits: V.taken(), spent: spent(), rise: dmg('rising'), fall: +(R.artById('falling').does[0].burst.dmg * blade).toFixed(3) };
        // 4 the Wind's Edge: a pell struck from ten paces
        west(10);
        spent = cast(4);
        V.run(1.6);
        out.edge = { hits: V.taken(), spent: spent(), dmg: dmg('edge'), from: 10 };
        // …and begun in the air
        west(8);
        p.launch(9.4);
        V.run(0.25);
        V.art(4);
        out.edgeAir = { mode: p.mode, airborne: p.airborne };
        V.run(1.8);
        out.edgeAir.hits = V.hits.length;
        // 5 the Flash Step: six paces in a blink, nothing touching him on the way
        // (a pace and a half to the side of the pells' line, clear of Sir Warin at his post on the other side)
        V.putBy(mid, -9, -1.5, V.yard.world(V.yard.local(mid.x, mid.z).x, V.yard.local(mid.x, mid.z).z - 1.5));
        from = { x: p.pos.x, z: p.pos.z };
        spent = cast(5);
        V.run(0.16);
        p.takeDamage(10, p.pos.x + 1, p.pos.z);
        out.flash = { ghostHp: p.hp };
        V.run(1.0);
        out.flash.moved = moved();
        out.flash.spent = spent();
        // 6 the Storm of Blades: six cuts and a seventh that flies
        west(1.6);
        spent = cast(6);
        V.run(2.2);
        out.storm = { hits: V.hits.length, spent: spent(), last: V.taken().at(-1), wave: dmg('storm', 6) };
        // his outfit: the heaviest there is
        V.putBy(mid, -4, 0);
        p.takeDamage(10, p.pos.x + 1, p.pos.z);
        out.blow = p.maxHp - p.hp;
        return out;
      }, [pells]);
      console.log('swordsman:', JSON.stringify(s));
      want(s.weapon === 4, `the arming sword's damage is ${s.weapon}`);
      want(s.armor === C.paths.armor.sword[2] && s.worn.path === 'sword' && s.worn.tier === 2, `a Lord swordsman's outfit: ${s.armor}, ${JSON.stringify(s.worn)}`);
      want(s.bar === 'ready,ready,ready,ready,ready,ready', `his art bar reads ${s.bar}`);
      want(s.swing.hits.length === 1 && near(s.swing.hits[0][1], s.swing.dmg) && s.swing.spent === C.stamina.attackCost, `a swordsman's plain swing: ${JSON.stringify(s.swing)}`);
      want(s.swing.dmg > s.weapon * 2, 'a swordsman’s swing is no stronger than the weapon alone');
      want(s.lunge.hits.length >= 1 && near(s.lunge.hits[0][1], s.lunge.dmg) && s.lunge.moved > 1.2, `the Lunge: ${JSON.stringify(s.lunge)}`);
      want(s.whirl.hits.length === 4 && s.whirl.posts === 2, `the Whirlwind between two pells: ${JSON.stringify(s.whirl)}`);
      want(s.rising.up > 0 && s.rising.y > 0.5 && s.rising.hits.length === 1 && near(s.rising.hits[0][1], s.falling.rise), `the Rising Cut: ${JSON.stringify(s.rising)} (wanted ${s.falling.rise})`);
      want(s.fallMode === 'art' && s.falling.down > 0 && s.falling.hits.length === 2 && near(s.falling.hits[1][1], s.falling.fall), `F in the air, the Falling Cut: ${s.fallMode}, ${JSON.stringify(s.falling)}`);
      want(s.edge.hits.length === 1 && near(s.edge.hits[0][1], s.edge.dmg), `the Wind's Edge from ten paces: ${JSON.stringify(s.edge)}`);
      want(s.edgeAir.mode === 'art' && s.edgeAir.airborne && s.edgeAir.hits >= 1, `the Wind's Edge begun in the air: ${JSON.stringify(s.edgeAir)}`);
      want(s.flash.moved > 4.5 && s.flash.ghostHp === 20, `the Flash Step: ${JSON.stringify(s.flash)}`);
      want(s.storm.hits === 7 && near(s.storm.last[1], s.storm.wave), `the Storm of Blades: ${JSON.stringify(s.storm)}`);
      want(near(s.blow, 10 * (1 - C.paths.armor.sword[2])), `a blow of 10 took ${s.blow} from a Lord swordsman`);
      // each art cost its own stamina
      const prices = await g(() => Object.fromEntries(window.__game.ascent.rules.ARTS.map((a) => [a.id, a.cost])));
      want(s.lunge.spent === prices.lunge && s.whirl.spent === prices.whirl && s.falling.spent === prices.rising + prices.falling && s.edge.spent === prices.edge && s.flash.spent === prices.flash && s.storm.spent === prices.storm, `the arts' stamina: ${JSON.stringify([s.lunge.spent, s.whirl.spent, s.falling.spent, s.edge.spent, s.flash.spent, s.storm.spent])}`);
      // seen: the Whirlwind
      await g(([pells]) => { const V = window.__v5; V.putBy({ x: (pells[0].x + pells[1].x) / 2, z: (pells[0].z + pells[1].z) / 2 }, -1.3, 0); V.art(2); V.run(0.3); window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 1.0, 0.25, 4.6); }, [pells]);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-paths-sword.png' });
    }

    // 6) a sorcerer of Master Gervase's: from his bare hand, as a Squire — and no arts in a place of peace
    await load(seed({ rank: 'Squire', levels: [2, 2, 2, 6], training: train('gervase', 'sorcerer', ['wild', 'push', 'flames']), met: { gervase: true } }));
    {
      const r = await g(([pell]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const rp = G.CONFIG.paths.rankPower.Squire * R.pathPower('sorcerer');
        const out = { hand: A.state().hand, armor: G.player.armor, worn: A.armor.worn() };
        V.putBy(pell, -5, 0);
        let s0 = V.stamina();
        V.art(1);
        V.run(1.4);
        out.wild = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(R.artById('wild').does[0].dmg * rp).toFixed(3) };
        V.putBy(pell, -2, 0);
        V.art(2);
        V.run(1.0);
        out.push = { hits: V.taken(), dmg: +(R.artById('push').does[0].dmg * rp).toFixed(3) };
        V.putBy(pell, -2.4, 0);
        V.art(3);
        V.run(2.2);
        out.flames = { hits: V.hits.length, each: V.taken()[0], dmg: +(R.artById('flames').does[0].dmg * rp).toFixed(3) };
        // his weapon stays in the other hand
        V.putBy(pell, -1.4, 0);
        V.F();
        out.swingMode = G.player.mode;
        V.run(1.2);
        out.swing = V.taken();
        out.blow = +((G.player.attackDamage + G.CONFIG.paths.edge.Squire) * R.pathPower('sword')).toFixed(3);
        return out;
      }, [pells[1]]);
      console.log('sorcerer:', JSON.stringify(r));

      want(r.hand === null, `a sorcerer has something in his casting hand (${r.hand})`);
      want(r.armor === C.paths.armor.sorcerer[0] && r.worn.path === 'sorcerer', `a sorcerer's outfit: ${r.armor}`);
      want(r.wild.hits.length === 1 && near(r.wild.hits[0][1], r.wild.dmg) && r.wild.spent > 0, `the Wild Bolt from a Squire's bare hand: ${JSON.stringify(r.wild)}`);
      want(r.push.hits.length === 1 && near(r.push.hits[0][1], r.push.dmg), `the Force Push: ${JSON.stringify(r.push)}`);
      want(r.flames.hits >= 5 && near(r.flames.each[1], r.flames.dmg), `the Burning Hands: ${JSON.stringify(r.flames)}`);
      want(r.swingMode === 'attack' && r.swing.length === 1 && near(r.swing[0][1], r.blow), `a sorcerer's plain swing with his stick: ${r.swingMode}, ${JSON.stringify(r.swing)}, wanted ${r.blow}`);
    }

    // 7) Highstrand, a place of peace. He is set down on a peak (the test world's way: no journey told)
    // and tries his keys: nothing is cast, nothing spent, and nothing SAID of arts — the
    // same digits answer a class's menus while he walks its room. The art bar is put away; he keeps his
    // outfit; F is turned away by the game's own line. Home again, the keys are his.
    {
      const said0 = (await g(() => (window.__seen?.toasts ?? []).length));
      await g(() => {
        window.__game.places.enter('tech');
      });
      want(await until(() => window.__game.places.peak() === 'tech' && !window.__game.places.travelling() && window.__game.player.isEnabled(), null, 150000), 'he was never set down on a peak of Highstrand');
      await wait(600);
      const s0 = await g(() => window.__game.getState().stamina.current);
      await g(() => {
        const V = window.__v5;
        V.art(1);
        V.art(3);
        V.X();
      });
      await frames(8);
      const there = await g((n) => {
        const G = window.__game;
        return { stamina: G.getState().stamina.current, mode: G.player.mode, peaceful: G.player.peaceful, arts: G.ascent.arts.state(), bar: document.body.classList.contains('has-arts'), worn: G.ascent.armor.worn(), said: (window.__seen?.toasts ?? []).slice(n).join(' | ') };
      }, said0);
      console.log('at Highstrand:', JSON.stringify(there));
      want(there.peaceful && there.stamina === s0 && there.mode === 'normal' && there.arts.bolts + there.arts.zones + there.arts.queue === 0 && Object.keys(there.arts.cooling).length === 0, `an art was cast at Highstrand: ${JSON.stringify(there)}`);
      want(!/No arts at Highstrand|worn out|hands are empty|spellcaster|is taught at|can teach you/i.test(there.said), `the keys of his path spoke up at Highstrand: “${there.said}”`);
      want(!there.bar, 'the art bar is still shown at Highstrand');
      want(there.worn.path === 'sorcerer', `he lost his outfit on the way to Highstrand (${JSON.stringify(there.worn)})`);
      await g(() => window.__v5.F());
      want(await until(() => /No fighting at Highstrand/.test((window.__seen?.toasts ?? []).join('|')), null, 8000), 'F at Highstrand is not turned away by the game’s own line');
      want((await g(() => window.__game.player.mode)) === 'normal' && (await g(() => window.__game.getState().stamina.current)) === s0, 'F did something at Highstrand');
      await g(() => {
        window.__game.places.enter('village');
      });
      want(await until(() => window.__game.places.place() === 'village' && !window.__game.places.travelling() && window.__game.player.isEnabled(), null, 150000), 'he never came home from Highstrand');
      await wait(600);
      const home = await g(([pell]) => {
        const G = window.__game;
        const V = window.__v5;
        V.putBy(pell, -5, 0);
        const s1 = V.stamina();
        V.art(1);
        V.run(1.4);
        return { hits: V.taken().length, spent: s1 - V.stamina(), peaceful: G.player.peaceful };
      }, [pells[1]]);
      await frames(4);
      want(home.hits === 1 && home.spent > 0 && !home.peaceful && (await g(() => document.body.classList.contains('has-arts'))), `home from Highstrand, the Wild Bolt: ${JSON.stringify(home)}`);
    }
    console.log('paths check: each master chosen, the warning, the title and its outfit, two lessons of two kinds, the keys, X, every path’s arts, the bench');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'character') {
    // The Character page: a second tab of the Esc panel, beside Settings — every hook of it (DESIGN §9, ui.md),
    // before a mentor and after one; the keys set there by clicks, the art bar following.
    const tabs = () => g(() => [...document.querySelectorAll('#settings-panel [data-tab]')].map((b) => `${b.textContent}${b.getAttribute('aria-selected') === 'true' ? '*' : ''}`).join(' | '));
    const read = () =>
      g(() => {
        const q = (sel) => document.querySelector(`#settings-panel ${sel}`);
        const all = (sel) => [...document.querySelectorAll(`#settings-panel ${sel}`)];
        const text = (sel) => q(sel)?.textContent.replace(/\s+/g, ' ').trim() ?? null;
        // a row reads "what: how it stands"
        const rows = (sel) => [...all(`${sel} .ch-row`), ...(q(sel)?.matches('.ch-row') ? [q(sel)] : [])].map((r) => `${r.querySelector('span').textContent}: ${r.querySelector('b').textContent}`).join(' · ');
        return {
          title: document.querySelector('#settings-panel h1')?.textContent,
          name: text('[data-ch-name]'),
          rank: text('[data-ch-rank]'),
          path: text('[data-ch-title]'),
          mentor: text('[data-ch-mentor]'),
          vitals: rows('[data-ch-vitals]'),
          hooks: ['data-outfit', 'data-blow', 'data-strike'].filter((h) => !!q(`[${h}]`)),
          strikes: all('[data-strike]').map((r) => r.dataset.strike).join(),
          virtues: all('[data-virtue]').map((v) => `${v.dataset.virtue}:${v.querySelector('.ch-v-level').textContent}${v.classList.contains('mine') ? ':mine' : ''}`),
          // (a master's row is his name, his kind and his place, each in its own box: read with a space between)
          masters: all('[data-ch-masters] [data-master]').map((m) => `${m.dataset.master}: ${[...m.children].map((c) => c.textContent.replace(/\s+/g, ' ').trim()).join(' ')}`),
          mastersHead: text('[data-ch-masters] h2'),
          mastersWords: text('[data-ch-masters]'),
          keys: q('[data-ch-keys]') ? all('[data-ch-keys] [data-key-slot]').map((b) => `${b.dataset.keySlot}:${b.dataset.art}${b.querySelector('[data-clear]')?.disabled ? ':shut' : ''}`).join(' ') : null,
          puts: all('[data-put-art]').map((r) => `${r.dataset.putArt}:${r.querySelector('.ch-put-on')?.textContent}:${r.querySelector('[data-put].on')?.dataset.put ?? ''}`),
          arts: all('[data-ch-arts] [data-ch-path] [data-art]').map((a) => `${a.closest('[data-ch-path]').dataset.chPath}/${a.querySelector('.ch-key').textContent}:${a.dataset.art}:${a.dataset.state}`),
          artWords: Object.fromEntries(all('[data-ch-arts] [data-art]').map((a) => [a.dataset.art, a.querySelector('.ch-art-state')?.textContent ?? ''])),
          artsText: text('[data-ch-arts]'),
          arc: q('[data-ch-arc]') ? rows('[data-ch-arc]') : null,
          tasks: all('[data-task]').map((t) => `${t.dataset.task}:${t.dataset.state}`),
          militia: q('[data-militia]') ? rows('[data-militia]') : null,
          crown: q('[data-crown]') ? rows('[data-crown]') : null,
          page: text('[data-character]'),
          figure: window.__game.ascent.figure(), // (what is drawn of him: the tab's own little scene)
          none: !!q('.ch-figure.none'),
          resume: !!q('[data-resume]'),
        };
      });
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const trim = (n) => String(Number(n.toFixed(2)));
    const pct = (x) => `${Math.round(x * 100)}%`;

    // 1) a peasant (the blank save the suite begins on): two tabs; the four masters, each where he trains, and
    // when he may choose one; no title, no mentor, no keys, no work
    await rig();
    await page.keyboard.press('Escape');
    want(await until(() => window.__game.openPanelId() === 'settings', null, 10000), 'Esc did not open the settings');
    want((await tabs()) === 'Settings* | Character | Journal', `the Esc panel's tabs read “${await tabs()}”`);
    await page.click('#settings-panel [data-tab="character"]');
    want(await until(() => !!document.querySelector('#settings-panel [data-character] [data-ch-virtues]'), null, 10000), 'the Character tab did not draw');
    await frames(3);
    const p = await read();
    console.log('character (peasant):', JSON.stringify({ ...p, artWords: undefined, artsText: undefined, page: undefined }));
    want((await tabs()) === 'Settings | Character* | Journal', 'the Character tab is not marked as shown');
    want(p.title === 'Character', `the panel's title on the Character tab is “${p.title}”`);
    want(p.name === 'No name yet' && p.rank === 'Peasant', `a nameless peasant reads “${p.name}”, “${p.rank}”`);
    want(p.path === null && p.mentor === null, `a peasant has a title or a mentor (“${p.path}”, “${p.mentor}”)`);
    want(p.vitals === 'Health: 20 of 20 · Stamina today: 480 of 480 · In hand: The trusty stick — damage 1' && p.hooks.length === 0, `his vitals read “${p.vitals}” (${p.hooks})`);
    want(p.virtues.join() === 'ath:level 1,int:level 1,wis:level 1,inf:level 1', `his virtues read ${p.virtues}`);
    want(p.mastersHead === `The Four Masters at the rank of ${C.paths.minRank}`, `the masters' heading reads “${p.mastersHead}”`);
    const rowOf = (id) => {
      const P = PATHS[C.masters[id].path];
      return `${id}: ${masterWho(id)} ${an(P.name)}, of ${VIRTUE[P.virtue]} ${cap(VOICES[id].home)}.`;
    };
    want(p.masters.join(' | ') === MASTER_ORDER.map(rowOf).join(' | '), `the four masters read “${p.masters.join(' | ')}”`);
    want(new RegExp(`When you are a ${C.paths.minRank} — 8 more virtue levels — you choose one of the four masters`).test(p.mastersWords), `a peasant is not told when he chooses (“${p.mastersWords}”)`);
    want(p.keys === null, 'a man with no mentor has keys on his page');
    const numbered = p.arts.filter((a) => !/\/F:/.test(a));
    want(numbered.length === 24 && numbered.every((a) => a.endsWith(':mentor')), `before a mentor every art is his mentor's to teach: ${numbered.filter((a) => !a.endsWith(':mentor'))}`);
    want(p.arc === null, 'the Ascension is shown to a peasant who has none of it');
    want(!/workshop|underground|knock/i.test(p.page), 'a peasant’s page gives Master Gervase’s workshop away');
    want(p.resume, 'no way back to the game on the Character tab');
    want(p.none || (p.figure?.triangles > 400 && p.figure.worn.path === null && p.figure.weapon), `his figure is not drawn, a peasant with his stick (${JSON.stringify(p.figure)})`);
    await page.keyboard.press('Escape');
    want((await g(() => window.__game.ascent.figure())) === null, 'his figure’s drawing surface was not given back when the panel shut');
    want(await until(() => window.__game.openPanelId() === null && window.__game.player.isEnabled(), null, 10000), 'Esc did not shut the Character tab and hand back the keys');
    await page.keyboard.press('Escape');
    want(await until(() => window.__game.openPanelId() === 'settings', null, 10000), 'Esc did not open the settings again');
    want((await tabs()) === 'Settings* | Character | Journal', 'the panel did not open on Settings again');
    await page.keyboard.press('Escape');
    await wait(500);

    // 2) a Squire with no mentor: the masters are his to choose, and the work waits on one
    await load(seed({ rank: 'Squire', levels: [3, 3, 3, 3] }));
    await openSheet();
    const q2 = await read();
    console.log('character (squire, no mentor):', JSON.stringify({ head: q2.mastersHead, tasks: q2.tasks, arc: q2.arc }));
    want(q2.mastersHead === 'The Four Masters yours to choose' && /You are a Squire with no mentor yet\. Choose one of the four masters of the Brackenwood — once, and for good/.test(q2.mastersWords), `a Squire with no mentor reads “${q2.mastersHead}” / “${q2.mastersWords}”`);
    want(q2.tasks.join() === 'wolves:open,boar:closed,bandits:closed' && /The wolves in the Brackenwood: Your mentor’s to give — choose a mentor first/.test(q2.arc ?? ''), `a Squire's work with no mentor reads ${q2.tasks} “${q2.arc}”`);
    await shutSheet();

    // 3) a Knight wizard of Dame Idonea's — staff in hand, a cut learned too, the wolves done by wits and the boar
    // in hand — wounded: every hook of the page after a mentor
    await load(
      seed({
        rank: 'Knight',
        levels: [4, 4, 13, 4],
        training: train('idonea', 'wizard', ['firebolt', 'frost', 'ward', 'fireball', 'lunge'], { focus: 'staff' }),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' }, boar: { taken: dstr(-1) } },
        met: { idonea: true },
        folk: { flaxwife: { met: dstr(-20) }, clerkwife: { met: dstr(-19) }, thatcher: { met: dstr(-18) } },
      })
    );
    await g(() => window.__game.player.takeDamage(6, window.__game.player.pos.x + 1, window.__game.player.pos.z));
    await openSheet();
    const k = await read();
    console.log('character (knight wizard):', JSON.stringify({ ...k, artsText: undefined, page: undefined }));
    const staff = FOCI.staff.power;
    const wis = 1 + 12 * C.paths.powerPerLevel; // (Wisdom 13)
    const ath = 1 + 3 * C.paths.powerPerLevel; // (Athleticism 4)
    const hurt = 6 * (1 - C.paths.armor.wizard[1]);
    want(k.name === 'Wat' && k.rank === 'Knight' && k.path === 'Wizard', `he reads “${k.name}”, “${k.rank}”, “${k.path}”`);
    want(/^squire of Dame Idonea since \S.+$/.test(k.mentor ?? ''), `his mentor reads “${k.mentor}”`);
    const vitals = [
      `Health: ${Math.ceil(20 - hurt)} of 20`,
      'Stamina today: 480 of 480',
      'In hand: Staff — F casts the Spark through it',
      `Outfit: the Wizard’s, as a Knight wears it — turns aside ${pct(C.paths.armor.wizard[1])} of every blow`,
      `Your blow: ${trim((1 + C.paths.edge.Knight) * ath)} — the weapon’s 1 + ${C.paths.edge.Knight} for a Knight’s training, ×${ath.toFixed(2)} for Athleticism 4`,
      'Arts strike: each kind with its own virtue',
      `Cuts: each a measure of your blow — Athleticism 4 ×${ath.toFixed(2)}`,
      `Spells: ×${(wis * C.paths.rankPower.Knight * staff).toFixed(2)} — Wisdom 13 ×${wis.toFixed(2)}, a Knight ×${C.paths.rankPower.Knight}, the staff ×${staff}`,
    ].join(' · ');
    want(k.vitals === vitals, `a wounded Knight wizard's vitals read “${k.vitals}”, not “${vitals}”`);
    want(k.hooks.join() === 'data-outfit,data-blow,data-strike' && k.strikes === ',sword,wizard', `the vitals' hooks: ${k.hooks} / ${k.strikes}`);
    want(k.virtues.join() === 'ath:level 4,int:level 4,wis:level 13:mine,inf:level 4', `his virtues read ${k.virtues}`);
    want(k.masters.length === 0, 'the four masters are still offered to a man with a mentor');
    want(k.keys === '1:firebolt 2:frost 3:ward 4:fireball 5:lunge 6::shut', `his keys read ${k.keys}`);
    want(k.puts.join() === 'lunge:on key 5:lunge:5,firebolt:on key 1:firebolt:1,frost:on key 2:frost:2,ward:on key 3:ward:3,fireball:on key 4:fireball:4', `the arts to put on keys read ${k.puts}`);
    for (const a of ['wizard/1:firebolt:learned', 'wizard/2:frost:learned', 'wizard/4:fireball:learned', 'wizard/:chain:ready', 'wizard/:starfall:locked', 'sword/5:lunge:learned', 'sword/:whirl:ready', 'sword/:rising:locked', 'artificer/:crossbow:ready', 'artificer/:caltrops:after', 'sorcerer/:wild:ready', 'sorcerer/:push:after', 'wizard/F:spark:learned', 'sword/F:falling:locked'])
      want(k.arts.includes(a), `his arts do not read ${a} (${k.arts.join(' ')})`);
    want(k.artWords.chain === 'Dame Idonea can teach you this now' && k.artWords.starfall === 'At Wisdom 18' && k.artWords.caltrops === 'After Crossbow' && k.artWords.lunge === 'Learned · on key 5', `the arts' words: ${JSON.stringify(k.artWords)}`);
    want(/At your rank the lesser spells can also be cast bare-handed, at \d+% power\./.test(k.artsText) && k.artsText.includes(`yours once built — at ${IDONEA.bench()}`), 'the arts do not say how each kind is used');
    want(k.tasks.join() === 'wolves:done,boar:taken,bandits:closed', `the Ascension's work reads ${k.tasks}`);
    want(/The wolves in the Brackenwood: Done — by wits/.test(k.arc) && /The great boar by the east road: In hand: follow the mark along the east road/.test(k.arc) && /The bandits’ camp short of Hollin Cross: Work for a Lord/.test(k.arc), `the Ascension reads “${k.arc}”`);
    want(k.militia === `The Brackenley militia: 3 of ${C.arc.militia.friends} neighbors know you by name`, `the militia reads “${k.militia}”`);
    want(k.crown === `The Coronation: At the rank of King (${C.ranks.at(-1).totalLevels} virtue levels)`, `the Coronation reads “${k.crown}”`);
    want(k.none || (k.figure?.triangles > 400 && k.figure.worn.path === 'wizard' && k.figure.worn.tier === 1 && k.figure.hand === 'staff' && !k.figure.weapon), `his figure is not drawn as a Knight wizard, staff in hand (${JSON.stringify(k.figure)})`);
    await page.screenshot({ path: 'scripts/smoke-character.png' });

    // his keys set by clicks: an art PUT on an empty key (it leaves its own), one SWAPPED with another's, a key
    // CLEARED — the page drawing itself again each time, the save keeping it
    const step = async (sel, keys, words) => {
      await page.click(`#settings-panel ${sel}`);
      want(await until((keys) => window.__game.getState().training.keys.map((x) => x ?? '').join() === keys, keys, 8000), `${words}: the keys are ${await g(() => window.__game.getState().training.keys)}, not ${keys}`);
      const drawn = await read();
      const boxes = keys.split(',').map((id, i) => `${i + 1}:${id}${id ? '' : ':shut'}`).join(' ');
      want(drawn.keys === boxes, `${words}: the page shows ${drawn.keys}, not ${boxes}`);
      return drawn;
    };
    await step('[data-put="firebolt:6"]', ',frost,ward,fireball,lunge,firebolt', 'the Firebolt put on the empty key 6');
    await step('[data-put="lunge:2"]', ',lunge,ward,fireball,frost,firebolt', 'the Lunge put on key 2, where the Frost Shard was');
    const cleared = await step('[data-clear="3"]', ',lunge,,fireball,frost,firebolt', 'key 3 cleared');
    want(cleared.puts.includes('ward:on no key:') && cleared.artWords.ward === 'Learned · on no key', `the Ward, off every key, reads ${cleared.puts} / “${cleared.artWords.ward}”`);
    // nothing else on the page is a thing to press: the keys' buttons, the tabs and the way back
    const pressable = await g(() => [...document.querySelectorAll('#settings-panel [data-character] button, #settings-panel [data-character] input, #settings-panel [data-character] a')].filter((b) => !b.matches('[data-put], [data-clear]')).length);
    want(pressable === 0, `${pressable} things to press on the Character page that are not its keys`);
    await shutSheet();
    want(await until((t) => [...document.querySelectorAll('#hud-arts .art-tile')].map((x) => `${x.dataset.slot}:${x.dataset.art ?? ''}:${x.dataset.state}`).join(' ') === t, '1::empty 2:lunge:ready 3::empty 4:fireball:ready 5:frost:ready 6:firebolt:ready', 8000), `the art bar does not follow the keys set on the page (${await tiles()})`);
    await load();
    want((await g(() => window.__game.getState().training.keys.map((x) => x ?? '').join())) === ',lunge,,fireball,frost,firebolt', 'the keys set on the page were not kept across a reload');
    await openSheet();
    await page.click('#settings-panel [data-tab="settings"]');
    want(await until(() => !document.querySelector('#settings-panel [data-character]') && document.querySelector('#settings-panel h1').textContent === 'Settings', null, 8000), 'the Settings tab did not come back');
    await page.click('#settings-panel [data-resume]');
    want(await until(() => window.__game.openPanelId() === null, null, 8000), '“Return to the game” did not shut the panel');

    // 4) a Lord of Master Gervase's, the work not begun and the Crossbow waiting at a bench he has not been shown:
    // his page never names the workshop — until the stone is shown him
    await load(seed({ rank: 'Lord', levels: [12, 12, 12, 12], training: train('gervase', 'artificer', [], { building: 'crossbow' }), met: { gervase: true } }));
    await openSheet();
    const l = await read();
    console.log('character (lord of gervase, not shown):', JSON.stringify({ path: l.path, vitals: l.vitals, tasks: l.tasks, arc: l.arc, crossbow: l.artWords.crossbow, caltrops: l.artWords.caltrops }));
    const lords = 1 + 11 * C.paths.powerPerLevel;
    want(l.path === 'Artificer' && l.keys === '1::shut 2::shut 3::shut 4::shut 5::shut 6::shut' && l.puts.length === 0, `a Lord with no art yet: “${l.path}”, keys ${l.keys}, ${l.puts}`);
    want(l.vitals.endsWith(`Your blow: ${trim((1 + C.paths.edge.Lord) * lords)} — the weapon’s 1 + ${C.paths.edge.Lord} for a Lord’s training, ×${lords.toFixed(2)} for Athleticism 12`) && !l.hooks.includes('data-strike'), `a Lord artificer's vitals read “${l.vitals}”`);
    want(l.arts.includes('artificer/:crossbow:build') && l.artWords.crossbow.startsWith(`Taught — build it at ${GERVASE.bench(false)}`), `the Crossbow, taught and not built, reads “${l.artWords.crossbow}”`);
    // (the Caltrops come after the Crossbow in their path's order, and the Crossbow is not his until it is built;
    // ui.md: "First build …" is for a device behind ANOTHER waiting, which only a hand-made save can have)
    want(l.arts.includes('artificer/:caltrops:after') && l.artWords.caltrops === 'After Crossbow', `the Caltrops, behind a Crossbow not yet built, read “${l.artWords.caltrops}”`);
    want(!/workshop|underground|beneath|knock/i.test(l.page), 'the page of a man not shown the stone gives the workshop away');
    want(l.tasks.join() === 'wolves:open,boar:open,bandits:open' && /The wolves in the Brackenwood: Master Gervase has it to give/.test(l.arc) && /The great boar by the east road: After the wolves/.test(l.arc) && /The bandits’ camp short of Hollin Cross: After the boar/.test(l.arc), `a Lord with no work done reads ${l.tasks} “${l.arc}”`);
    await g(() => window.__game.ascent.rules.showStone());
    want(await until((w) => document.querySelector('#settings-panel [data-art="crossbow"] .ch-art-state')?.textContent.includes(w), GERVASE.bench(true), 8000), 'shown the stone, his page does not send him to the great bench in the workshop');
    await shutSheet();
    console.log('character check: two tabs on Esc; the four masters before a mentor; every hook after one; the keys put, swapped and cleared by clicks; the workshop named only once shown');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'ascension') {
    // The Ascension's work, given by his mentor — whichever of the four he chose. In the page: `fight(band)` — he stands his ground and the world is stepped
    // while his arts are used on whatever comes (a fixed order of keys, no dodging), as far as the
    // band's end or his own.
    const fighter = () =>
      g(() => {
        const G = window.__game;
        const A = G.ascent;
        const p = G.player;
        const V = window.__v5;
        const DT = 1 / 60;
        V.band = (id) => A.foes.list.filter((f) => f.band === id && f.side === 'foe').map((f) => ({ kind: f.kind, hp: +Math.max(0, f.hp).toFixed(1), state: f.state }));
        V.alive = (id) => A.foes.alive(id).length;
        // → { t: seconds of the world, hp, bitten: [damage of each blow taken], won }
        // takeFirst: he holds his hand until the first blow has landed on him (twenty seconds at most).
        // A fight is dice — set down among a pack already bunched and coming, his first whirl can
        // kill all five before one of them bites (about one fight in five, measured in plain node) —
        // so a scenario that means to read a foe's blow takes one on purpose, and fights after.
        V.fight = (id, keys, { max = 90, takeFirst = false } = {}) => {
          const bitten = [];
          // each blow counted by itself, as it lands (two wolves can bite in the same step)
          const take = p.takeDamage;
          p.takeDamage = (amount, x, z) => {
            const hp = p.hp;
            const out = take.call(p, amount, x, z);
            if (p.hp < hp - 1e-6) bitten.push(+(hp - p.hp).toFixed(3));
            return out;
          };
          let t = 0;
          let k = 0;
          let next = 0;
          let held = takeFirst;
          try {
            while (t < max && p.hp > 0 && A.foes.alive(id).length) {
              const foes = A.foes.alive(id);
              let best = foes[0];
              for (const f of foes) if (Math.hypot(f.x - p.pos.x, f.z - p.pos.z) < Math.hypot(best.x - p.pos.x, best.z - p.pos.z)) best = f;
              const yaw = Math.atan2(best.x - p.pos.x, best.z - p.pos.z);
              G.orbitCam.setView(yaw + Math.PI, 0.3, 7);
              if (held && (bitten.length || t >= 20)) held = false;
              if (!held && t >= next && p.mode === 'normal' && !p.airborne) {
                const key = keys[k++ % keys.length];
                if (key === 'F') {
                  p.faceYaw(yaw);
                  V.F();
                } else V.art(key);
                next = t + 0.25;
              }
              p.update(DT, G.orbitCam.getYaw(), G.colliders);
              A.update(DT);
              t += DT;
            }
          } finally {
            p.takeDamage = take;
          }
          return { t: +t.toFixed(1), hp: +p.hp.toFixed(2), bitten, won: A.foes.alive(id).length === 0 && p.hp > 0 };
        };
      });
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const P = await g(() => window.__game.ascent.places());
    const near = (a, b, e = 0.02) => Math.abs(a - b) < e;
    const task = (id) => g((id) => JSON.parse(JSON.stringify(window.__game.getState().arc?.[id] ?? null)), id);
    const deeds = () => g(() => window.__game.getState().history.map((h) => `${h.type}: ${h.questText}`));
    const W = await where();

    // 1) the gates: a peasant has no work; a Squire is offered the wolves alone
    await rig();
    const gates = await g(() => { const R = window.__game.ascent.rules; return { states: ['wolves', 'boar', 'bandits'].map((id) => R.taskState(id)).join(), took: R.takeTask('wolves'), mark: window.__game.ascent.arc.waymark() }; });
    want(gates.states === 'closed,closed,closed' && gates.took === false && gates.mark === null, `a peasant's work: ${JSON.stringify(gates)}`);

    // 2) a Squire swordsman of Lady Basilia's takes the wolves from her, and kills them — and another master
    // gives him no work: one master to a squire
    await load(seed({ rank: 'Squire', levels: [9, 1, 1, 1], training: train('basilia', 'sword', ['lunge', 'whirl', 'rising', 'edge']), met: { basilia: true, warin: true } }));
    await fighter();
    {
      const before = await vitals();
      want((await g(() => ['wolves', 'boar', 'bandits'].map((id) => window.__game.ascent.rules.taskState(id)).join())) === 'open,closed,closed', 'a Squire should be offered the wolves and nothing more');
      await toMaster('warin', W);
      const elsewhere = await talk(byWords('Goodbye'));
      want(await free(), 'the keys never came back after a talk with another master');
      const fp = factsOf('warin', { rank: 'Squire', mentor: 'basilia' });
      want(elsewhere.some((l) => l.text === WARIN.pupilGreet(fp)) && !elsewhere.some((l) => l.replies?.includes('Is there work for me?')), `Sir Warin offered Lady Basilia's squire work (${elsewhere.map((l) => `${l.text} [${l.replies ?? ''}]`).join(' / ')})`);
      await toMaster('basilia', W);
      const said = await talk(byWords('I’ll see to it', 'Is there work for me?', 'Goodbye'));
      want(await free(), 'the keys never came back after the work was taken');
      withinBox(said, 'the wolves, given');
      want(heard(said, /Wolves have come down into the Brackenwood/) && heard(said, /Take the east road into the wood/) && heard(said, /The wolves: follow the mark along the east road/), 'the wolves were not given as work');
      want(heard(said, new RegExp(`A wiser man might not need to fight at all: Wisdom ${C.arc.wolves.wits}`)), 'he is not told there is another way, for a wiser man');
      const t = await task('wolves');
      want(t?.taken === dstr(0) && !t.done, `the wolves, taken: ${JSON.stringify(t)}`);
      want((await g(() => window.__game.ascent.rules.takeTask('boar'))) === false, 'a Squire could take the boar');
      const mark = await g(() => { const w = window.__game.ascent.arc.waymark(); return w && { id: w.id, label: w.label }; });
      want(mark?.id === 'site-wolves' && mark.label === 'The wolves', `the mark to the work: ${JSON.stringify(mark)}`);
      samePay(before, await vitals(), 'taking the work');

      // out along the east road: the pack is there, five of them
      await put(P.wolves.x, P.wolves.z, P.wolves.x + 1, P.wolves.z + 1);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came to its clearing');
      const pack = await g(() => window.__v5.band('wolves'));
      want(pack.length === 5 && pack.filter((f) => f.kind === 'wolf').length === 4 && pack.filter((f) => f.kind === 'alpha').length === 1, `the pack: ${JSON.stringify(pack)}`);
      want(pack.every((f) => f.hp === C.foes[f.kind].hp), 'the pack is not whole');
      // a watch fire, to a man without the learning for it
      const fire = await g(() => window.__game.ascent.arc.fires.map((f) => ({ x: f.x, z: f.z, off: f.off }))[0]);
      want(fire.off === false, 'the watch fires are not offered while the wolves are in hand');
      await put(fire.x + 1.2, fire.z, fire.x, fire.z);
      want(/light the watch fire/.test(await promptOffered()), 'no prompt at a watch fire');
      await page.keyboard.press('KeyE');
      want(await until(() => /An old watch fire, built and never lit\. You can’t think what good it would do\. \(Wisdom 4\)/.test((window.__seen?.toasts ?? []).join('|')), null, 8000), 'a man of little Wisdom is not told the fire is beyond him');
      want((await g(() => window.__game.ascent.arc.state().lit.join())) === 'false,false,false', 'a fire was lit without the Wisdom for it');

      // into the clearing: they see him, the warning is given, and their bites are a wolf's less his outfit's share
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await g(([s]) => { window.__v5.put(s.x - 7, s.z, s.x, s.z); }, [site]);
      const xp0 = (await vitals()).xp;
      const coins0 = (await vitals()).coins;
      const fight = await g(() => window.__v5.fight('wolves', [2, 'F', 1, 'F', 3, 'F', 'F', 4, 'F'], { takeFirst: true }));
      console.log('wolves by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length }));
      want(fight.won, `a Squire swordsman of Athleticism 9 did not beat the wolves (${JSON.stringify(fight)})`);
      const armor = C.paths.armor.sword[0];
      const bites = [C.foes.wolf.damage * (1 - armor), C.foes.alpha.damage * (1 - armor)];
      want(fight.bitten.length > 0 && fight.bitten.every((b) => bites.some((w) => near(b, w, 0.01))), `the bites taken (${[...new Set(fight.bitten)]}) are not a wolf's or the alpha's less his outfit's share (${bites})`);
      want(/The pack has your scent/.test(await captions()), 'no warning as the pack sees him');
      await g(() => window.__v5.run(2.5)); // (the bounty is told a moment after)
      const done = await task('wolves');
      want(done?.done === dstr(0) && done.how === 'arms', `the wolves, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.wolves.pay, `the bounty: ${after.coins - coins0} coins, not ${C.arc.wolves.pay}`);
      want(after.xp === xp0 && after.streak === before.streak, 'killing wolves paid XP or fed the streak');
      want((await toasts()).includes(`The reeve pays the wolf bounty: +${C.arc.wolves.pay} coins. ${masterWho('basilia')} will want to hear of it.`), 'the bounty is not told with the name of the master who gave the work');
      want((await deeds()).includes('chapter: Killed the wolves in the Brackenwood'), 'the deed list does not tell of the wolves');
      want(/The last wolf is down/.test(await captions()) && new RegExp(`The reeve pays the wolf bounty: \\+${C.arc.wolves.pay} coins`).test(await toasts()), 'the end of the wolves was not told');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-wolves.png' });
      // done is done: no pack, no fires offered, no mark; and the boar still wants a Knight
      await g(() => window.__v5.run(1));
      const quiet = await g(() => ({ fires: window.__game.ascent.arc.fires.every((f) => f.off), mark: window.__game.ascent.arc.waymark(), again: window.__game.ascent.rules.finishTask('wolves', 'arms', 'x') }));
      want(quiet.fires && quiet.mark === null && quiet.again === null, `after the wolves: ${JSON.stringify(quiet)}`);
      await toMaster('basilia', W);
      const next = await talk(eachOnce('Is there work for me?'));
      want(await free(), 'the keys never came back after asking for more work');
      want(heard(next, /Nothing I would send you to yet\. That is work for a Knight\./), `a Squire with the wolves done is not told the boar wants a Knight (${next.map((l) => l.text).join(' / ')})`);
    }

    // 3) the wolves by wits (Master Gervase's squire, a wizard): three watch fires, and no blow struck — and what a fall costs
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2], training: train('gervase', 'wizard', ['firebolt', 'frost', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { gervase: true } }));
    await fighter();
    {
      // first, a fall: among the pack with no fight in him
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came (the fall)');
      const before = await vitals();
      await g(([s]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(s.x - 2.5, s.z, s.x, s.z);
        V.runUntil(() => G.player.hp <= 0, 60);
      }, [site]);
      want(await until(() => /You wake up on your straw cot, aching\. The wolves are still in the wood\./.test((window.__seen?.toasts ?? []).join('|')), null, 30000), `the fall to the wolves was not told as theirs (${await toasts()})`);
      want(await until(() => window.__game.player.hp === window.__game.player.maxHp && window.__game.player.isEnabled(), null, 30000), 'he did not wake whole at home');
      const home = await g(() => ({ d: Math.hypot(window.__game.player.pos.x - window.__game.wakeSpot.x, window.__game.player.pos.z - window.__game.wakeSpot.z), foes: window.__game.ascent.foes.list.length, spawned: window.__game.ascent.arc.state().spawned.wolves }));
      want(home.d < 3 && home.foes === 0 && !home.spawned, `after the fall: ${JSON.stringify(home)}`);
      const t = await task('wolves');
      want(t?.taken && !t.done, 'a fall lost him the work');
      samePay(before, await vitals(), 'a fall');
      await rig();
      await fighter();

      // back, and the pack is whole again; the three fires
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack was not there again after the fall');
      const pack = await g(() => window.__v5.band('wolves'));
      want(pack.length === 5 && pack.every((f) => f.hp === C.foes[f.kind].hp), `the pack is not whole again (${JSON.stringify(pack)})`);
      const fires = await g(() => window.__game.ascent.arc.fires.map((f) => ({ x: f.x, z: f.z })));
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      for (const [i, f] of fires.entries()) {
        // (set down on the side of the fire away from the pack)
        const out = Math.hypot(f.x - site.x, f.z - site.z) || 1;
        await put(f.x + ((f.x - site.x) / out) * 1.25, f.z + ((f.z - site.z) / out) * 1.25, f.x, f.z);
        want(/light the watch fire/.test(await promptOffered()), `no prompt at watch fire ${i + 1}`);
        await page.keyboard.press('KeyE');
        want(await until((i) => window.__game.ascent.arc.state().lit[i], i, 15000), `watch fire ${i + 1} never caught`);
        if (i === 1) {
          await frames(3);
          await page.screenshot({ path: 'scripts/smoke-ascension-fires.png' });
        }
      }
      want(await until(() => !!window.__game.getState().arc.wolves.done, null, 15000), 'three fires did not end the wolves');
      await wait(2500);
      const done = await task('wolves');
      want(done.how === 'wits', `the wolves by fires: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.wolves.pay && after.xp === xp0, `the same bounty for wits, and no XP (${after.coins - coins0} coins)`);
      want((await deeds()).includes('chapter: Drove the wolves out of the Brackenwood with watch fires'), 'the deed list does not tell of the fires');
      const said = await toasts();
      want(/The watch fire catches\. Two more/.test(said) && /Two fires burning\. One more\./.test(said), 'the fires’ count was not told');
      want(/Three fires burning: the pack breaks and runs/.test(await captions()), 'the pack’s breaking was not told');
      want(await until(() => window.__game.ascent.foes.list.filter((f) => f.band === 'wolves').length === 0, null, 20000), 'the pack driven off is still there');
    }

    // 3b) on the road nothing fights him. With the pack on him he takes the road to Highstrand (the
    // journey's card over the world, his keys withheld, half a minute on foot): he is set down whole,
    // and was never killed behind the card; the pack is gone with the place.
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2], training: train('gervase', 'wizard', ['firebolt', 'frost', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { gervase: true } }));
    await fighter();
    {
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came (the road)');
      const said0 = await g(() => (window.__seen?.toasts ?? []).length);
      const road = await g(([s]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(s.x - 2.5, s.z, s.x, s.z);
        const seen = V.runUntil(() => G.ascent.foes.alive('wolves').some((f) => f.mark), 10); // they have his scent
        const hp = G.player.hp;
        G.places.travelTo('campus', 'walk');
        return { seen, hp, max: G.player.maxHp, travelling: G.places.travelling(), after: G.ascent.foes.alive('wolves').filter((f) => f.mark).length };
      }, [site]);
      want(road.seen > 0 && road.after > 0 && road.travelling, `he did not take the road with the pack on him (${JSON.stringify(road)})`);
      await wait(4000);
      const mid = await g(() => ({ travelling: window.__game.places.travelling(), hp: window.__game.player.hp, card: !!document.getElementById('journey') }));
      want(mid.travelling && mid.hp === road.hp, `four seconds along the road: ${JSON.stringify(mid)} (he set out with ${road.hp})`);
      want(await until(() => window.__game.places.place() === 'campus' && !window.__game.places.travelling(), null, 150000), 'he never arrived at Highstrand from the wolves’ clearing');
      const there = await g((n) => ({ hp: window.__game.player.hp, foes: window.__game.ascent.foes.list.length, said: (window.__seen?.toasts ?? []).slice(n).join(' | ') }), said0);
      console.log('the road, with the pack on him:', JSON.stringify({ ...road, arrived: there.hp }));
      want(there.hp === road.hp && !/You wake up on your straw cot/.test(there.said), `he was set upon on the journey: ${road.hp} → ${there.hp} (“${there.said}”)`);
      want(there.foes === 0, `${there.foes} foes still abroad with him at Highstrand`);
      const t = await task('wolves');
      want(t?.taken && !t.done, 'the road lost him the work');
    }

    // 4) a Knight wizard of Dame Idonea's: the militia raised from her visit, and the great boar given — taken in the old wolf pit
    const knows = (n) => Object.fromEntries(['flaxwife', 'clerkwife', 'thatcher', 'reeve', 'alewife', 'potter', 'wright', 'dairy', 'cottar', 'carter'].slice(0, n).map((id) => [id, { met: dstr(-10) }]));
    await load(seed({ rank: 'Knight', levels: [4, 4, 13, 4], training: train('idonea', 'wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain'], { focus: 'staff' }), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' } }, met: { idonea: true }, folk: knows(8) }));
    await fighter();
    {
      const before = await vitals();
      const R0 = await g(() => { const R = window.__game.ascent.rules; return { states: ['wolves', 'boar', 'bandits'].map((id) => R.taskState(id)).join(), can: R.canRaiseMilitia(), known: R.knownFolk(), raised: R.militiaRaised() }; });
      want(R0.states === 'done,open,closed' && R0.can && R0.known === 8 && !R0.raised, `a Knight eight neighbors know: ${JSON.stringify(R0)}`);
      await toMaster('idonea', W);
      const said = await talk(eachOnce('Raise the militia', 'I’ll see to it', 'Is there work for me?'));
      want(await free(), 'the keys never came back after the boar was taken');
      withinBox(said, 'the boar and the militia, given');
      want(heard(said, /A boar\. A great one\./) && heard(said, /It charges, in a straight line/), 'the boar was not given as work');
      const m = await g(() => { const R = window.__game.ascent.rules; return { raised: R.militiaRaised(), n: R.militiaStrength(), arc: window.__game.getState().arc }; });
      want(m.raised && m.n === Math.min(C.arc.militia.max, Math.max(2, Math.floor(8 / 3))), `the militia: ${JSON.stringify(m)}`);
      want(heard(said, new RegExp(`${m.n} of them will stand with you`)) && heard(said, /The Brackenley militia is raised\./), 'the raising of the militia was not told');
      want(!!m.arc.boar?.taken, 'the boar was not taken');
      want((await deeds()).includes('chapter: Raised the militia of Brackenley'), 'the deed list does not tell of the militia');
      want(heard(said, /There is an old wolf pit out there/), 'a man of Wisdom 13 is not told of the pit');
      samePay(before, await vitals(), 'the boar taken and the militia raised');

      const site = await g(() => ({ x: window.__game.ascent.arc.sites.boar.x, z: window.__game.ascent.arc.sites.boar.z, pit: { x: window.__game.ascent.arc.pit.x, z: window.__game.ascent.arc.pit.z } }));
      await put(P.boar.x, P.boar.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.boar, null, 15000), 'the boar never came');
      const boar = await g(() => window.__v5.band('boar'));
      want(boar.length === 1 && boar[0].kind === 'boar' && boar[0].hp === C.foes.boar.hp, `the boar: ${JSON.stringify(boar)}`);
      // the pit covered (set down on the side of it away from the boar — which is held off
      // while the suite waits on real frames: this is about the pit, not about how fast he is)
      await g(() => window.__game.ascent.foes.truce(true));
      const away = Math.hypot(site.pit.x - site.x, site.pit.z - site.z) || 1;
      const ux = (site.pit.x - site.x) / away;
      const uz = (site.pit.z - site.z) / away;
      await put(site.pit.x + ux * 1.9, site.pit.z + uz * 1.9, site.pit.x, site.pit.z);
      want(/cover the pit with brush/.test(await promptOffered()), 'no prompt at the old wolf pit');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.ascent.arc.state().pit, null, 15000), 'the pit was never covered');
      want(/The pit is covered\. Get it between you and the boar/.test(await toasts()), 'he is not told what to do with the covered pit');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-pit.png' });
      // the pit between him and the boar, until it charges across it
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const lured = await g(([pit]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        p.hp = p.maxHp;
        A.foes.truce(false);
        const seen = [];
        let t = 0;
        while (t < 120 && A.foes.alive('boar').length) {
          const b = A.foes.alive('boar')[0];
          if (seen.at(-1) !== b.state) seen.push(b.state);
          if (b.state !== 'charge' && b.state !== 'windup') {
            // the pit kept between the two of them, four paces and a half behind it
            const dx = pit.x - b.x;
            const dz = pit.z - b.z;
            const d = Math.hypot(dx, dz) || 1;
            p.teleport(pit.x + (dx / d) * 4.5, pit.z + (dz / d) * 4.5);
            p.faceYaw(Math.atan2(-dx, -dz));
          }
          V.run(0.1);
          t += 0.1;
        }
        V.run(2.5);
        return { t: +t.toFixed(1), hp: p.hp, max: p.maxHp, alive: A.foes.alive('boar').length, seen: seen.join('>') };
      }, [site.pit]);
      console.log('boar in the pit:', JSON.stringify(lured));
      want(lured.alive === 0, `the boar never went into the pit (${JSON.stringify(lured)})`);
      want(/windup>charge/.test(lured.seen), `the boar did not paw the ground and charge (${lured.seen})`);
      want(lured.hp === lured.max, `the boar taken in the pit still gored him (${lured.hp} of ${lured.max})`);
      const done = await task('boar');
      want(done?.done === dstr(0) && done.how === 'wits', `the boar, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.boar.pay && after.xp === xp0, `the boar's bounty: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Took the great boar in the old wolf pit'), 'the deed list does not tell of the pit');
      want(/The great boar is in the pit/.test(await captions()), 'the boar’s end in the pit was not told');
    }

    // 4b) the boar by arms: a Knight swordsman of Dame Idonea's builds the Crossbow she taught him at her work
    // table, opens with a quarrel from it, then stands and trades blows with the boar
    await load(seed({ rank: 'Knight', levels: [16, 3, 3, 3], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', training: train('idonea', 'sword', ['lunge', 'whirl', 'rising', 'edge', 'flash'], { building: 'crossbow' }), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'arms' }, boar: { taken: dstr(-1) } }, met: { idonea: true } }));
    await fighter();
    {
      const crossbow = artById('crossbow');
      await toBench(W.idonea.bench);
      const at = await promptOffered();
      want(at.includes(`build the ${crossbow.name}`), `Dame Idonea's work table offers “${at}”`);
      await page.keyboard.press('KeyE');
      want(await until(() => !!window.__game.getState().training.learned.crossbow, null, 20000), 'the Crossbow was never built at Dame Idonea’s table');
      want(await until(() => window.__game.player.mode === 'normal', null, 10000), 'he never straightened from the table');
      want((await toasts()).includes(learnedLine(crossbow, 6, 'built')), `he is not told the Crossbow is built, on the one key left (${await toasts()})`);
      const site = await g(() => ({ x: window.__game.ascent.arc.sites.boar.x, z: window.__game.ascent.arc.sites.boar.z }));
      await put(P.boar.x, P.boar.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.boar, null, 15000), 'the boar never came (by arms)');
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      // the first blow is the Crossbow's: a quarrel from twelve paces, as much as the table says
      const shot = await g(() => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const boar = A.foes.alive('boar')[0];
        V.put(boar.x - 12, boar.z, boar.x, boar.z);
        const hp0 = boar.hp;
        V.art(6);
        V.run(0.3);
        const shown = A.state().hand;
        V.run(1.2);
        const art = R.artById('crossbow');
        return { shown, full: hp0, took: +(hp0 - boar.hp).toFixed(3), dmg: +(art.does[0].dmg * G.CONFIG.paths.rankPower.Knight * R.pathPower('artificer')).toFixed(3) };
      });
      console.log('the crossbow at the boar:', JSON.stringify(shot));
      want(shot.full === C.foes.boar.hp && shot.shown === 'crossbow' && near(shot.took, shot.dmg, 0.05), `the Crossbow's quarrel at the boar: ${JSON.stringify(shot)}`);
      const fight = await g(([s]) => {
        const V = window.__v5;
        V.put(s.x - 8, s.z, s.x, s.z);
        return V.fight('boar', [1, 'F', 2, 'F', 3, 'F', 'F', 4, 'F', 5, 'F'], { max: 150 });
      }, [site]);
      console.log('boar by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length, blows: [...new Set(fight.bitten)] }));
      want(fight.won, `a Knight swordsman of Athleticism 16 did not kill the boar (${JSON.stringify(fight)})`);
      want(fight.bitten.every((b) => near(b, C.foes.boar.damage * (1 - C.paths.armor.sword[1]), 0.01)), `the boar's blows (${[...new Set(fight.bitten)]}) are not its own less a Knight swordsman's outfit`);
      await g(() => window.__v5.run(2.5));
      const done = await task('boar');
      want(done?.how === 'arms', `the boar, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.boar.pay && after.xp === xp0, `the boar's bounty by arms: ${after.coins - coins0} coins`);
      want((await toasts()).includes(`The village pays its thanks: +${C.arc.boar.pay} coins. ${masterWho('idonea')} will want to hear of it.`), 'the boar’s bounty is not told with Dame Idonea’s name');
      want((await deeds()).includes('chapter: Killed the great boar by the east road'), 'the deed list does not tell of the boar killed');
      want(/The great boar is dead/.test(await captions()), 'the boar’s death was not told');
    }

    // 5) a Lord wizard of Lady Basilia's: the bandits' camp, the militia at his back — talked off the road without a blow
    await load(
      seed({
        rank: 'Lord',
        levels: [8, 8, 21, 8],
        training: train('basilia', 'wizard', ['firebolt', 'frost', 'ward', 'fireball', 'chain', 'starfall'], { focus: 'staff' }),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' }, boar: { taken: dstr(-5), done: dstr(-4), how: 'wits' }, bandits: { taken: dstr(-1) }, militia: { raised: dstr(-4) } },
        met: { basilia: true },
        folk: knows(9),
      })
    );
    await fighter();
    {
      const camp = await g(() => ({ x: window.__game.ascent.arc.sites.bandits.x, z: window.__game.ascent.arc.sites.bandits.z, post: { x: window.__game.ascent.arc.post.x, z: window.__game.ascent.arc.post.z } }));
      await put(P.bandits.x, P.bandits.z, camp.x, camp.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.bandits, null, 15000), 'the bandits never came to their camp');
      const band = await g(() => window.__v5.band('bandits'));
      want(band.length === 6 && band.filter((f) => f.kind === 'bandit').length === 5 && band.filter((f) => f.kind === 'chief').length === 1, `the camp: ${JSON.stringify(band)}`);
      // the militia fall in as he nears the camp
      want(await until(() => window.__game.ascent.arc.state().mustered, null, 20000), 'the militia never fell in');
      const n = await g(() => window.__game.ascent.foes.alive('militia', 'ally').length);
      want(n === Math.min(C.arc.militia.max, Math.max(2, Math.floor(9 / 3))), `${n} of the militia fell in`);
      want(new RegExp(`${n} of the Brackenley militia fall in behind you`).test(await toasts()), 'the muster was not told');
      // the toll post: a parley
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const out = Math.hypot(camp.post.x - camp.x, camp.post.z - camp.z) || 1;
      await put(camp.post.x + ((camp.post.x - camp.x) / out) * 1.2, camp.post.z + ((camp.post.z - camp.z) / out) * 1.2, camp.post.x, camp.post.z);
      const offer = await promptOffered();
      want(/call for a parley/.test(offer), `the toll post offers “${offer}”`);
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-parley.png' });
      const said = await talk(() => 0);
      withinBox(said, 'the parley');
      want(said.some((l) => l.who === 'Fulk') && heard(said, /This road is mine now/) && heard(said, /you have brought the village with you/) && heard(said, /We are leaving\. This road has grown too clever for us\./), `the parley was not heard out (${said.map((l) => l.text).join(' / ')})`);
      want(said[0]?.replies?.[0] === 'Let me tell you how this ends.', `a wise man's first reply is “${said[0]?.replies?.[0]}”`);
      want(await until(() => !!window.__game.getState().arc.bandits.done, null, 20000), 'the parley did not end the bandits');
      want(await free(), 'the keys never came back after the parley');
      await wait(2500);
      const done = await task('bandits');
      want(done.how === 'wits', `the bandits, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.bandits.pay && after.xp === xp0, `the carters' thanks: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Talked the bandits off the east road without a blow'), 'the deed list does not tell of the parley');
      want(await until(() => window.__game.ascent.foes.list.filter((f) => f.band === 'bandits').length === 0, null, 25000), 'the bandits talked off the road are still there');
      // all three done: there is no more work
      const all = await g(() => ['wolves', 'boar', 'bandits'].map((id) => window.__game.ascent.rules.taskState(id)).join());
      want(all === 'done,done,done', `the work at the end: ${all}`);
    }

    // 6) the bandits by arms (Sir Warin's Lord swordsman): a wiser head is not needed to try — and without the Wisdom the parley ends in steel
    await load(
      seed({
        rank: 'Lord',
        levels: [30, 5, 5, 5],
        owned: ['cudgel', 'quarterstaff', 'sword'],
        wielded: 'sword',
        training: train('warin', 'sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']),
        arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'arms' }, boar: { taken: dstr(-5), done: dstr(-4), how: 'arms' }, bandits: { taken: dstr(-1) }, militia: { raised: dstr(-4) } },
        met: { warin: true },
        folk: knows(9),
      })
    );
    await fighter();
    {
      const camp = await g(() => ({ x: window.__game.ascent.arc.sites.bandits.x, z: window.__game.ascent.arc.sites.bandits.z, post: { x: window.__game.ascent.arc.post.x, z: window.__game.ascent.arc.post.z } }));
      await put(P.bandits.x, P.bandits.z, camp.x, camp.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.bandits && window.__game.ascent.arc.state().mustered, null, 25000), 'the camp and the militia never came (by arms)');
      const out = Math.hypot(camp.post.x - camp.x, camp.post.z - camp.z) || 1;
      await put(camp.post.x + ((camp.post.x - camp.x) / out) * 1.2, camp.post.z + ((camp.post.z - camp.z) / out) * 1.2, camp.post.x, camp.post.z);
      want(/call for a parley/.test(await promptOffered()), 'the toll post offers no parley (by arms)');
      // first he only turns the toll down — “Not today.” — and is let go: their chief stood by him for
      // the whole of the talk, the truce holds while he goes back, and standing where he is he is not set upon
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk (the toll turned down)');
      const hp0 = await g(() => window.__game.player.hp);
      await wait(7000); // (a slow reader: the world runs on behind the speech box)
      const stood = await g(() => { const G = window.__game; const c = G.ascent.foes.alive('bandits').find((f) => f.kind === 'chief'); return c ? Math.hypot(c.x - G.player.pos.x, c.z - G.player.pos.z) : -1; });
      want(stood > 0 && stood < 4.5, `seven seconds into his own parley their chief is ${stood.toFixed(1)} paces off`);
      const no = await talk((shown) => shown.replies.indexOf('Not today.'));
      want(await free(), 'the keys never came back after the toll was turned down');
      want(heard(no, /Then go back the way you came\. And bring your purse the next time\./), `“Not today.” was not answered (${no.map((l) => l.text).join(' / ')})`);
      const let_ = await g(() => ({ truce: window.__game.ascent.foes.truced(), arc: window.__game.ascent.arc.state(), said: (window.__seen?.captions ?? []).join(' | ') }));
      // (how long the truce then lasts is the world's business — the chief is back at his fire in a few seconds — so it is not asked here whether it still holds)
      want(!let_.arc.parleying && /The truce holds while you go/.test(let_.said), `let go: ${JSON.stringify(let_)}`);
      const waited = await g(() => {
        const G = window.__game;
        const t = window.__v5.runUntil(() => !G.ascent.foes.truced(), 30);
        window.__v5.run(6);
        return { t, hp: G.player.hp, marked: G.ascent.foes.alive('bandits').filter((f) => f.mark === 'player').length, walkingOn: G.ascent.arc.state().walkingOn, said: (window.__seen?.captions ?? []).join(' | ') };
      });
      console.log('“Not today.”:', JSON.stringify({ ...waited, said: undefined }));
      want(waited.t > 0 && waited.hp === hp0 && waited.marked === 0 && !waited.walkingOn && !/Take him/.test(waited.said), `told to go back, he was set upon where he stood: ${JSON.stringify({ ...waited, said: undefined })}`);
      // and now the threat
      want(/call for a parley/.test(await promptOffered()), 'the toll post offers no second parley');
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 40000), 'their chief never came out to talk (by arms)');
      const said = await talk((shown) => Math.max(0, shown.replies.findIndex((x) => x.startsWith('Leave this road'))));
      want(await free(), 'the keys never came back after the parley broke');
      want(said[0]?.replies?.join(' | ') === 'Leave this road, or I will make you. | Not today.' && new RegExp(`A wiser head might talk him round\\. \\(Wisdom ${C.arc.bandits.wits}\\)`).test(said[0].aside), `without the Wisdom, the parley offers ${said[0]?.replies} (“${said[0]?.aside}”)`);
      want(heard(said, /With farmers at your back\? I have buried better\./), 'the chief does not answer a threat');
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      const fight = await g(([camp]) => {
        const V = window.__v5;
        V.put(camp.x - 6, camp.z - 6, camp.x, camp.z);
        return V.fight('bandits', [2, 'F', 1, 'F', 3, 'F', 'F', 4, 'F', 5, 'F', 6, 'F'], { max: 150 });
      }, [camp]);
      console.log('bandits by arms:', JSON.stringify({ ...fight, bitten: fight.bitten.length }));
      want(fight.won, `a Lord swordsman with the militia did not break the camp (${JSON.stringify(fight)})`);
      await g(() => window.__v5.run(2.5));
      const done = await task('bandits');
      want(done?.how === 'arms', `the bandits, done: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.bandits.pay && after.xp === xp0, `the camp's bounty: ${after.coins - coins0} coins`);
      want((await deeds()).includes('chapter: Broke the bandit camp on the east road, with the militia'), `the deed list does not tell of the camp and the militia (${(await deeds()).slice(-2)})`);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-ascension-camp.png' });
    }
    console.log('ascension check: the gates, the work given by three masters (and not by another master), the wolves by arms and by fires, a fall, the road, the militia, the boar in the pit and by arms with a Crossbow built at Dame Idonea’s table, the bandits by parley and by arms');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'coronation') {
    // The crown was earned the moment he reached King (the `crown` scenario); this is the ceremony held for it —
    // by his mentor, at the ceremony's mark of his mentor's place: four Kings, a squire of each master.
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const crownedAt = new Date(Date.now() - 2 * 864e5).toISOString();
    const KINGS = {
      warin: { levels: [22, 16, 16, 16], title: 'sword', arts: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm'] },
      idonea: { levels: [16, 16, 22, 16], title: 'wizard', arts: ['firebolt', 'frost', 'ward', 'fireball'] },
      gervase: { levels: [16, 22, 16, 16], title: 'artificer', arts: ['crossbow', 'caltrops'] },
      basilia: { levels: [16, 16, 16, 22], title: 'sorcerer', arts: ['wild', 'push'] },
    };
    // a King not yet crowned, the work all done: a squire of `mentor` (null: of no one), met or not
    const king = (mentor, { met = true } = {}) =>
      seed({
        rank: 'King',
        levels: KINGS[mentor ?? 'warin'].levels,
        owned: ['cudgel', 'quarterstaff', 'sword', 'mace'],
        wielded: 'sword',
        training: mentor ? train(mentor, KINGS[mentor].title, KINGS[mentor].arts) : null,
        arc: { wolves: { taken: dstr(-90), done: dstr(-89), how: 'arms' }, boar: { taken: dstr(-60), done: dstr(-59), how: 'arms' }, bandits: { taken: dstr(-30), done: dstr(-29), how: 'arms' } },
        met: mentor && met ? { [mentor]: true } : null,
        coronationAt: crownedAt,
        history: [{ date: dstr(-2), questText: 'Crowned King', statTrained: null, type: 'coronation' }],
      });
    // the Quest Board's line under the deeds: what it says of the crown, read with the Board open
    const boardSays = async () => {
      await g(() => window.__game.openPanel('board'));
      await until(() => window.__game.openPanelId() === 'journal', null, 10000);
      const text = await g(() => document.querySelector('#journal-body .countdown')?.textContent ?? '');
      await page.keyboard.press('Escape');
      await until(() => window.__game.openPanelId() === null, null, 10000);
      return text;
    };
    const crownRow = async () => {
      await openSheet();
      const row = await g(() => document.querySelector('#settings-panel [data-crown] b')?.textContent ?? null);
      await shutSheet();
      return row;
    };
    const guards = () => g(() => window.__game.scene.children.filter((o) => o.name === 'coronation-guard').length);
    const masterAt = (id) => g((id) => { const m = window.__game.ascent.masters[id]; const w = m.where(); return { x: w.x, z: w.z, post: { x: m.place.post.x, z: m.place.post.z } }; }, id);
    const words = (id) => VOICES[id].callOuts({ name: 'Wat', village: CONFIG.realm.village, kingdom: CONFIG.realm.kingdom });
    const CROWNED = `You are crowned King of ${CONFIG.realm.kingdom}. The crown is yours to wear — and the deeds are still yours to do.`;

    // 0) a man not yet King is offered no crown
    const not = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned() }));
    want(!not.owed && !not.crowned, 'a peasant is owed a coronation');

    // 1) a King with no mentor: told — by the narrator, the Board, his page and the master he goes to — to choose one first
    await load(king(null), '', { loud: true });
    {
      const s = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), mentor: window.__game.ascent.rules.mentorId() }));
      want(s.owed && s.mentor === null, `a King with no mentor: ${JSON.stringify(s)}`);
      const waits = 'There is a crown to be set on your head. First, choose your mentor among the four masters of the Brackenwood.';
      want(await until((line) => (window.__seen?.toasts ?? []).includes(line), waits, 20000), `a King with no mentor is not told to choose one (${await toasts()})`);
      const board = await boardSays();
      want(board === 'The crown is earned. Choose a mentor among the four masters of the Brackenwood: your mentor will set it on your head.', `the Board, a King with no mentor: “${board}”`);
      const row = await crownRow();
      want(row === 'Earned — choose a mentor first: your mentor will crown you', `his page's Coronation, no mentor: “${row}”`);
      const W = await where();
      await toMaster('idonea', W);
      const said = await talk(byWords('Not today'));
      want(await free(), 'the keys never came back after the offer to a King');
      const f = factsOf('idonea', { rank: 'King' });
      const gap = missing(said, [...[].concat(IDONEA.introduce(f, 'offer')), IDONEA.rankGreet(f), IDONEA.offerPlace(f), IDONEA.crownFirst(f), IDONEA.offerAsk(f), IDONEA.notToday(f)]);
      want(gap === null, `Dame Idonea's offer to a King with no mentor: “${gap}” was not heard (${said.map((l) => l.text).join(' / ')})`);
      want(await g(() => window.__game.ascent.rules.coronationOwed() && !window.__game.getState().training), '“Not today” chose a mentor, or put the crown away');
    }

    // 2) four Kings, a squire of each master: the ceremony at his master's mark. Sir Warin's King has never met
    // him, and puts it off once; Master Gervase's falls at the kneel — cut short, still owed — and then it is held.
    for (const id of MASTER_ORDER) {
      const v = VOICES[id];
      const who = masterWho(id);
      const f = factsOf(id, { rank: 'King', title: KINGS[id].title, levels: {} });
      const say = words(id);
      await load(king(id, { met: id !== 'warin' }));
      const W = await where();
      const mark = W[id].ceremony;
      const owed = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn() }));
      want(owed.owed && !owed.crowned && !owed.worn.crowned && owed.worn.tier === 2 && owed.worn.path === KINGS[id].title, `a King of ${who}'s, not yet crowned: ${JSON.stringify(owed)}`);
      const board = await boardSays();
      want(board === `The crown is earned. ${who} waits ${v.waitsAt} to set it on your head.`, `the Board, ${who}'s King: “${board}”`);
      want((await crownRow()) === `Earned — ${who} waits to crown you`, `his page's Coronation does not say ${who} waits`);
      const before = await vitals();

      if (id === 'warin') {
        // "Not yet": nothing is held, he is still the man's teacher — the talk goes on as a visit, left with a goodbye
        const offer = await toMaster(id, W);
        want(offer.includes(`talk with ${v.stranger}`), `a King who never met ${who} is offered “${offer}”`);
        const said = await talk(byWords('Not yet', 'Goodbye'));
        want(await free(), 'the keys never came back after “Not yet”');
        withinBox(said, 'the asking');
        const gap = missing(said, [...[].concat(v.introduce(f, 'crown')), ...v.crownLines(f), v.crownAsk(f), v.crownLater(f), v.whatElse(f), v.parting(f)]);
        want(gap === null, `the asking put off: “${gap}” was not heard (${said.map((l) => l.text).join(' / ')})`);
        want(said.find((l) => l.text === v.crownAsk(f))?.replies?.join() === 'I am ready,Not yet', 'he is not asked whether he is ready');
        want(said.find((l) => l.text === v.whatElse(f))?.replies?.at(-1) === 'Goodbye', 'a crown put off does not leave him his teacher');
        want(await g(() => window.__game.ascent.rules.coronationOwed() && !window.__game.getState().arc.crowned), '“Not yet” held the coronation all the same');
      }

      // "I am ready": the ceremony, at his master's mark
      const ask = async () => {
        await toMaster(id, W);
        const said = await talk(byWords('I am ready'));
        const gap = missing(said, [...v.crownLines(f), v.crownAsk(f)]);
        want(gap === null, `${who}'s asking: “${gap}” was not heard (${said.map((l) => l.text).join(' / ')})`);
        want(!said.some((l) => [].concat(v.introduce(f, 'crown')).includes(l.text)), `${who} introduces himself twice`);
        want(await until((c) => (window.__seen?.captions ?? []).includes(c), say.caption, 30000), `the ceremony at ${who}'s never began (${await captions()})`);
        want(!(await g(() => window.__game.player.isEnabled())), 'the keys are his during the ceremony');
        want(await g(() => window.__game.ascent.busy()), 'the deed’s lock is not told to wait for the ceremony');
        want(await until(() => window.__game.player.mode === 'art' && window.__game.player.art?.anim === 'kneel', null, 30000), 'he never knelt');
      };
      await ask();
      const there = await masterAt(id);
      want(Math.hypot(there.x - mark.x, there.z - mark.z) < 0.6, `${who} does not stand at the ceremony's mark (${there.x.toFixed(1)}, ${there.z.toFixed(1)}; the mark ${mark.x}, ${mark.z})`);
      const guardSeen = await guards();
      await frames(3);
      await page.screenshot({ path: `scripts/smoke-coronation-${id}.png` });

      if (id === 'gervase') {
        // a fall at the kneel: cut short where it stood — no crown, the guard and the master put back, still owed
        await g(() => window.__game.player.takeDamage(9999, window.__game.player.pos.x + 1, window.__game.player.pos.z));
        want(await until(() => window.__game.player.hp === window.__game.player.maxHp && window.__game.player.isEnabled(), null, 40000), 'he did not wake whole after the fall at the kneel');
        await wait(1500);
        const cut = await g(() => ({ crowned: !!window.__game.getState().arc.crowned, owed: window.__game.ascent.rules.coronationOwed(), worn: window.__game.ascent.armor.worn().crowned, busy: window.__game.ascent.busy() }));
        const home = await masterAt(id);
        want(!cut.crowned && cut.owed && !cut.worn && !cut.busy, `the ceremony cut short by a fall: ${JSON.stringify(cut)}`);
        want((await guards()) === 0 && Math.hypot(home.x - home.post.x, home.z - home.post.z) < 0.6, `cut short, the guard (${await guards()}) or ${who} (${home.x.toFixed(1)}, ${home.z.toFixed(1)}) was not put back`);
        want(!(await toasts()).includes(CROWNED), 'a ceremony cut short was told as held');
        await ask();
      }

      want(await until(() => !!window.__game.getState().arc.crowned, null, 40000), `the crown was never set on his head at ${who}'s`);
      want(await until(() => window.__game.ascent.armor.worn().crowned, null, 10000), 'the crown is not on his head');
      want(await until((c) => (window.__seen?.captions ?? []).includes(c), '“Long live the King!”', 30000), 'nobody cried “Long live the King”');
      await frames(3);
      if (id === 'warin') await page.screenshot({ path: 'scripts/smoke-coronation-crowned.png' });
      want(await until((line) => (window.__seen?.toasts ?? []).includes(line), CROWNED, 40000), 'the crowning was not told at its end');
      want(await free(40000), 'the keys never came back after the ceremony');
      const heardCalls = await calls();
      for (const line of [say.kneel, ...say.over, say.rise]) want(heardCalls.includes(line), `${who} did not say “${line}” over him (${heardCalls.join(' | ')})`);
      const after = await g(() => ({ arc: window.__game.getState().arc, owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn(), mode: window.__game.player.mode, busy: window.__game.ascent.busy() }));
      const home = await masterAt(id);
      want(after.crowned && !after.owed && after.arc.crowned === dstr(0) && after.worn.crowned, `after the ceremony at ${who}'s: ${JSON.stringify(after)}`);
      want(after.mode === 'normal' && !after.busy, `he is left ${after.mode}, the deed's lock still told to wait: ${after.busy}`);
      want(guardSeen >= 6 && (await guards()) === 0, `the guard: ${guardSeen} drawn up for the ceremony, ${await guards()} left after it`);
      want(Math.hypot(home.x - home.post.x, home.z - home.post.z) < 0.6, `${who} was not put back at his post after the ceremony`);
      samePay(before, await vitals(), `the Coronation at ${who}'s`);
      console.log(`crowned at ${id}'s:`, JSON.stringify({ mark, guard: guardSeen, calls: heardCalls.length }));

      if (id === 'warin') {
        // held once: a visit after it is a visit; a reload keeps the crown on his head
        await toMaster(id, W);
        const said3 = await talk(byWords('Goodbye'));
        want(await free(), 'the keys never came back after a king’s visit');
        want(!said3.some((l) => l.text === v.crownAsk(f)) && said3[0]?.replies?.includes('Is there work for me?'), `a crowned king is asked again (${said3.map((l) => l.text).join(' / ')})`);
        await load(null);
        const kept = await g(() => ({ crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn(), again: window.__game.ascent.rules.coronationOwed() }));
        want(kept.crowned && kept.worn.crowned && !kept.again, `after a reload: ${JSON.stringify(kept)}`);
        // …and the Board gives the day the crown was set on his head (today), not the day it was earned (two days ago)
        const now = new Date();
        const told = await boardSays();
        const day = `${now.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][now.getMonth()]} ${now.getFullYear()}`;
        want(told === `The realm has its King — crowned ${day}.`, `the Board after the ceremony: “${told}” (wanted the day it was held, ${day})`);
        await openSheet();
        const page2 = await g(() => ({ rank: document.querySelector('#settings-panel [data-ch-rank]').textContent, title: document.querySelector('#settings-panel [data-ch-title]')?.textContent, crown: document.querySelector('#settings-panel [data-crown] b')?.textContent, figure: window.__game.ascent.figure() }));
        want(page2.rank === 'King, crowned' && page2.title === 'Swordsman' && page2.crown === 'Crowned' && (!page2.figure || page2.figure.worn.crowned), `the Character page of a crowned king: ${JSON.stringify(page2)}`);
        await page.screenshot({ path: 'scripts/smoke-coronation-page.png' });
        await shutSheet();
      }
    }
    console.log('coronation check: a King with no mentor told to choose; at each master’s mark: asked, put off, cut short by a fall and still owed, held once, the crown worn after and kept across a load');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'masters') {
    // The four masters' places, walked into as a man walks: from each path's mouth to the master, the
    // waymark leading; the E prompt naming him by his trade until they have met. Then, a squire of Master
    // Gervase's who has been shown the stone: Dame Idonea's door opened and shut (and never shut on him),
    // her stair climbed, the peace of her study; Lady Basilia's gate from without and within, a rider kept
    // out of her court, her hall's door; the knock on Master Gervase's stone, the stair down, the workshop's
    // light, the stone shut behind him and the lever that opens it again — the eye kept in each room, and an
    // art at a target in each place (and a bolt stopped by a wall). The world is the game's own here: he
    // walks the game's own walkRoute in the page's own time, and is read about three times a second.
    const PLACE = { warin: 'yard', idonea: 'house', gervase: 'workshop', basilia: 'hall' };
    // the E prompt's own words, without its "Press E — "
    const offered = async () => (await promptOffered()).replace(/^Press E — /, '');
    const shownNow = async () => (await promptNow()).replace(/^Press E — /, '');

    // He walks there himself (player.walkRoute, followed frame by frame): → what was read on the way —
    // where he is, the waymark, the room he stands in and the room light's, the stone — and whether he got there
    const walk = async (points, ms = 120000) => {
      await g((pts) => {
        window.__arrived = false;
        window.__game.player.walkRoute(pts.map(([x, z]) => ({ x, z })), () => (window.__arrived = true));
      }, points);
      const seen = [];
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        const s = await g(() => {
          const G = window.__game;
          const p = G.player.pos;
          const mark = document.getElementById('waymark');
          const lit = G.roomLight.room();
          return {
            x: p.x,
            y: p.y,
            z: p.z,
            mark: mark.classList.contains('hidden') ? null : mark.querySelector('span').textContent, // (its words, without the arrows at the screen's edge)
            theirs: G.intro.waymark(), // (the game's own waymark — the hovel's door, the Board — none here)
            room: G.insides.roomAt(p.x, p.y, p.z)?.id ?? null,
            lit: lit?.id ?? null,
            glow: G.roomLight.light.intensity,
            stone: G.ascent.masters.gervase.place.stone.state(),
            arrived: window.__arrived,
          };
        });
        seen.push(s);
        if (s.arrived) break;
        await wait(300);
      }
      return { arrived: !!seen.at(-1)?.arrived, seen, last: seen.at(-1) };
    };
    const here = () => g(() => { const G = window.__game; const p = G.player.pos; return { x: p.x, y: p.y, z: p.z, room: G.insides.roomAt(p.x, p.y, p.z)?.id ?? null }; });
    // the eye kept in the room he stands in: inside its walls and under its ceiling (insides.js boxes it so)
    const eyeIn = async (id) => {
      const ok = await until((id) => {
        const G = window.__game;
        const p = G.player.pos;
        const c = G.camera.position;
        const r = G.insides.roomAt(p.x, p.y, p.z);
        return r?.id === id && c.x > r.minX && c.x < r.maxX && c.z > r.minZ && c.z < r.maxZ && c.y < r.ceilY;
      }, id, 12000);
      if (!ok) {
        const s = await g(() => { const G = window.__game; const p = G.player.pos; const c = G.camera.position; const r = G.insides.roomAt(p.x, p.y, p.z); return { room: r ? { id: r.id, minX: r.minX, maxX: r.maxX, minZ: r.minZ, maxZ: r.maxZ, ceilY: r.ceilY } : null, eye: [c.x, c.y, c.z].map((v) => +v.toFixed(2)) }; });
        want(false, `the eye is not kept in ${id}: ${JSON.stringify(s)}`);
      }
      return ok;
    };
    // E pressed (the prompt read first): → the prompt it was pressed under
    const pressE = async () => {
      const offer = await offered();
      await page.keyboard.press('KeyE');
      return offer;
    };
    // a swing's state ('shut' | 'opening' | 'open' | 'closing'), read through its place
    const SWING = {
      door: () => window.__game.ascent.masters.idonea.place.swing.state,
      gate: () => window.__game.ascent.masters.basilia.place.gate.state,
      hallDoor: () => window.__game.ascent.masters.basilia.place.door.state,
      stone: () => window.__game.ascent.masters.gervase.place.stone.state(),
    };
    const stateOf = (which) => g(SWING[which]);
    // E, and the swing watched until it stands as wanted: → the states seen on the way
    const swingTo = async (which, end, ms = 20000) => {
      const seen = [await stateOf(which)];
      await page.keyboard.press('KeyE');
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        const s = await stateOf(which);
        if (s !== seen.at(-1)) seen.push(s);
        if (s === end) break;
        await wait(300);
      }
      return seen;
    };
    // an art (its key) loosed at a target from where he is put: → what it struck, and what is left in the air
    const castAt = (t, from, key, y) =>
      g(([t, from, key, y]) => {
        const G = window.__game;
        const V = window.__v5;
        V.put(from.x, from.z, t.x, t.z, y);
        const s0 = V.stamina();
        V.art(key);
        V.run(1.6);
        return { hits: V.hits.map((h) => `${h.master}:${h.kind}`), spent: s0 - V.stamina(), bolts: G.ascent.arts.state().bolts, mode: G.player.mode };
      }, [t, from, key, y === undefined ? null : y + 0.5]);

    // ---- 1) a Squire who has chosen no master yet: the four paths, walked (the narrator's day: the waymark is out)
    await load(seed({ rank: 'Squire', levels: [3, 3, 3, 3] }), '', { loud: true });
    let W = await where();
    const L = await g(() => JSON.parse(JSON.stringify(window.__game.layout.LAYOUT.masters)));
    // the places' own E spots (the doors, the gate, the stone, the lever): where they are offered from
    const SPOT = await g(() => Object.fromEntries(window.__game.ascent.masters.spots.map((s) => [s.id, { x: s.x, y: s.y, z: s.z, r: s.radius }])));
    // the last steps to each master, round what stands in the way (the benches' own walks: his yard is open on
    // the path's side; her hall's door and her lectern are on one line; the lady's brazier stands between her gate
    // and her; the craftsman is come at from beside his trestle table)
    const LAST = {
      warin: [[W.warin.at.x, W.warin.at.z]],
      idonea: [[SPOT['house-door'].x, SPOT['house-door'].z - 2.6], [W.idonea.at.x, W.idonea.at.z]],
      gervase: [[W.gervase.spot.x - 2.4, W.gervase.spot.z + 2.9], [W.gervase.spot.x - 2.3, W.gervase.spot.z + 0.1], [W.gervase.spot.x - 1.25, W.gervase.spot.z + 0.1]],
      basilia: [[SPOT['hall-gate'].x, SPOT['hall-gate'].z - 4.25], [-47.5, -108.5], [W.basilia.at.x, W.basilia.at.z]],
    };
    for (const id of MASTER_ORDER) {
      const who = masterWho(id);
      const v = VOICES[id];
      const M = L[id];
      const [mx, mz] = M.path[0];
      const [nx, nz] = M.path[1];
      await put(mx, mz, nx, nz);
      // the path itself: the waymark names him, and the paces fall as he goes
      const leg = await walk(M.path.slice(1));
      const marks = leg.seen.map((s) => s.mark).filter(Boolean);
      const paces = marks.map((m) => Number(/· (\d+) paces/.exec(m)?.[1] ?? NaN)).filter((n) => !Number.isNaN(n));
      const length = M.path.slice(1).reduce((n, [x, z], i) => n + Math.hypot(x - M.path[i][0], z - M.path[i][1]), 0);
      console.log(`${PLACE[id]}: the path walked in ${leg.seen.length} looks — ${marks[0]} … ${marks.at(-1)}`);
      want(leg.arrived, `he never walked the path to ${who} (stopped at ${JSON.stringify(leg.last)})`);
      want(marks.length >= 3 && marks.every((m) => m.startsWith(who)), `the waymark on the path to ${who}: ${JSON.stringify([...new Set(marks)].slice(0, 6))}`);
      want(paces.length >= 3 && paces[0] - paces.at(-1) >= Math.min(10, length * 0.4) && paces.every((n, i) => i === 0 || n <= paces[i - 1] + 1), `the waymark's paces did not fall on the way to ${who} (${length.toFixed(0)} paces of path): ${paces.join(', ')}`);
      want(leg.seen.every((s) => s.theirs === null), `the game's own waymark stood over the Ascension's on the path to ${who}`);
      await g(([x, z]) => window.__game.orbitCam.setView(Math.atan2(x - window.__game.player.pos.x, z - window.__game.player.pos.z) + Math.PI, 0.18, 6), [W[id].spot.x, W[id].spot.z]);
      await frames(3);
      await page.screenshot({ path: `scripts/smoke-masters-${PLACE[id]}-path.png` });
      // to his place: through her door, through her gate
      if (id === 'idonea') {
        const door = SPOT['house-door'];
        await walk([[door.x, door.z + 1.3]]);
        want((await offered()) === 'open the door', `before Dame Idonea's door the prompt says “${await shownNow()}”`);
        const opened = await swingTo('door', 'open');
        want(opened.at(-1) === 'open' && opened.includes('opening'), `her door, opened from without: ${opened.join(' → ')}`);
        await frames(3);
        await page.screenshot({ path: 'scripts/smoke-masters-house-front.png' });
      }
      if (id === 'basilia') {
        const gate = SPOT['hall-gate'];
        await walk([[gate.x, gate.z + 1.45]]);
        want((await offered()) === 'open the gate', `before Lady Basilia's gate the prompt says “${await shownNow()}”`);
        const opened = await swingTo('gate', 'open');
        want(opened.at(-1) === 'open' && opened.includes('opening'), `her gate, opened from without: ${opened.join(' → ')}`);
        await frames(3);
        await page.screenshot({ path: 'scripts/smoke-masters-hall-front.png' });
      }
      const there = await walk(LAST[id]);
      want(there.arrived, `he never came to ${who} (stopped at ${JSON.stringify(there.last)})`);
      await g(([x, z]) => window.__game.player.faceToward(x, z), [W[id].spot.x, W[id].spot.z]);
      // by his trade until they have met; by his name after
      const before = await offered();
      want(before === `talk with ${v.stranger}`, `a stranger's prompt by ${who} says “${before}”, not “talk with ${v.stranger}”`);
      if (id !== 'idonea' && id !== 'basilia') {
        await frames(3);
        await page.screenshot({ path: `scripts/smoke-masters-${PLACE[id]}-front.png` });
      }
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.folk.talking(), null, 20000), `E by ${who} began no talk`);
      const said = await talk((shown) => shown.replies.length - 1); // (“Not today”)
      want(await free(), `the keys never came back after ${who}'s offer`);
      want(said.some((l) => l.replies?.at(-1) === 'Not today'), `${who} did not ask him to choose (${said.map((l) => l.text).join(' / ')})`);
      const after = await g((id) => ({ met: !!window.__game.getState().met?.[id], training: window.__game.getState().training ?? null }), id);
      want(after.met && after.training === null, `after “Not today” with ${who}: ${JSON.stringify(after)}`);
      await wait(400);
      const named = await offered();
      want(named === `talk with ${who}`, `once met, the prompt by ${who} says “${named}”`);
      // Master Gervase's stone is a stone like any other to a man he has not shown it
      if (id === 'gervase') {
        const K = W.places.stone;
        await put(K.x, K.z, L.gervase.stone.x, L.gervase.stone.z);
        await frames(4);
        const offered = await g(() => window.__game.places.nearest()?.id ?? null);
        want(offered !== 'workshop-stone' && !/knock/.test(await shownNow()), `a man not shown the stone is offered “${await shownNow()}” at it`);
        await page.keyboard.press('KeyE');
        await wait(1500);
        want((await stateOf('stone')) === 'shut' && !(await g(() => window.__game.folk.talking())), 'E at the stone did something for a man not shown it');
        // (with nothing in reach E opens nothing — for an afternoon, 2026-12-12, it opened his journal)
        const opened = await g(() => window.__game.openPanelId());
        want(opened === null, `E at the stone opened “${opened}”`);
        if (opened) {
          await page.keyboard.press('Escape');
          await until(() => !window.__game.openPanelId(), null, 5000);
        }
      }
    }

    // ---- 2) a squire of Master Gervase's, shown the stone; a Lunge, a Firebolt (the wand in hand), a Crossbow
    // built and the Wild Bolt on his keys — and all four masters met
    await load(
      seed({
        rank: 'Squire',
        levels: [2, 6, 2, 2],
        training: train('gervase', 'artificer', ['lunge', 'firebolt', 'crossbow', 'wild'], { focus: 'wand', shown: dstr(-2) }),
        met: { warin: true, idonea: true, gervase: true, basilia: true },
      })
    );
    W = await where();
    const FLOORS = await g(() => {
      const A = window.__game.ascent;
      const H = A.masters.idonea.place;
      return { house: H.floors, stair: { x0: H.stair.x0, x1: H.stair.x1, foot: H.stair.foot, head: H.stair.head }, study: { ...H.rooms.study }, hall: { ...H.rooms.hall } };
    });

    // Dame Idonea's house: her door from without — opened, shut, opened again
    {
      const floor0 = FLOORS.house.floor0;
      const D = SPOT['house-door'];
      await put(D.x, D.z + 1.3, D.x, D.z);
      want((await offered()) === 'open the door', `before her door the prompt says “${await shownNow()}”`);
      const opened = await swingTo('door', 'open');
      want(await until(() => document.getElementById('interact-prompt').textContent.endsWith('shut the door'), null, 8000), `her door open, the prompt says “${await shownNow()}”`);
      const shut = await swingTo('door', 'shut');
      const again = await swingTo('door', 'open');
      want(opened.at(-1) === 'open' && shut.join() === 'open,closing,shut' && again.at(-1) === 'open', `her door: opened ${opened.join('→')}, shut ${shut.join('→')}, opened ${again.join('→')}`);
      // in, the eye in her hall with him
      const inHall = await walk([[D.x, D.z - 2.6]]);
      want(inHall.arrived && inHall.last.room === 'house-hall', `through her door he is in ${inHall.last.room}`);
      await eyeIn('house-hall');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-house-inside.png' });
      // never shut on him: in the leaf's way, E is refused in the spot's own words
      await put(D.x - 0.2, D.z - 1.0, D.x, D.z, floor0);
      want((await offered()) === 'shut the door', `in the leaf's way the prompt says “${await shownNow()}”`);
      const n0 = await g(() => (window.__seen?.toasts ?? []).length);
      await page.keyboard.press('KeyE');
      want(await until((n) => (window.__seen?.toasts ?? []).slice(n).includes('Step clear of the door first.'), n0, 8000), 'the door was not refused in its own words with him in its way');
      await wait(1200);
      want((await stateOf('door')) === 'open', `the door swung on him (${await stateOf('door')})`);
      // an art at her oak post and her pillar; and from outside her east wall, a bolt the wall stops
      const post = W.idonea.targets.find((t) => t.kind === 'post');
      const pillar = W.idonea.targets.find((t) => t.kind === 'pillar');
      const atPost = await castAt(post, { x: 44.93, z: -99.8 }, 2, floor0);
      const atPillar = await castAt(pillar, { x: 43.86, z: -100.78 }, 2, floor0);
      const walled = await castAt(post, { x: 52.6, z: post.z }, 2);
      console.log('house: the Firebolt at her post', JSON.stringify(atPost), 'her pillar', JSON.stringify(atPillar), 'through her wall', JSON.stringify(walled));
      want(atPost.hits.join() === 'idonea:post' && atPost.spent > 0, `the Firebolt at her oak post: ${JSON.stringify(atPost)}`);
      want(atPillar.hits.join() === 'idonea:pillar', `the Firebolt at her pillar: ${JSON.stringify(atPillar)}`);
      want(walled.spent > 0 && walled.hits.length === 0 && walled.bolts === 0, `a Firebolt loosed at her post from outside her east wall: ${JSON.stringify(walled)}`);
      // up her stair to the study
      // (the house bench's own walk: the stair's foot by the front wall, the landing, off it into the study)
      const S = FLOORS.stair;
      const mid = (S.x0 + S.x1) / 2;
      const hall = FLOORS.hall;
      await put(mid, hall.maxZ - 0.75, mid, S.foot, floor0);
      const up = await walk([[mid, (S.head + hall.minZ) / 2 + 0.2], [S.x1 + 1.0, S.head - 0.6], [(hall.minX + hall.maxX) / 2, (hall.minZ + hall.maxZ) / 2]]);
      const rooms = [...new Set(up.seen.map((s) => s.room))];
      console.log('house: up the stair', JSON.stringify({ rooms, end: up.last }));
      want(up.arrived && Math.abs(up.last.y - FLOORS.house.floor1) < 0.15 && up.last.room === 'house-study', `up her stair: ${JSON.stringify(up.last)}`);
      want(rooms.join() === 'house-hall,house-study', `the rooms on the stair: ${rooms.join(' → ')}`);
      await eyeIn('house-study');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-house-study.png' });
      // the study's peace: no art among her books — said in the room's own words
      const s0 = (await vitals()).stamina;
      const n1 = await g(() => (window.__seen?.toasts ?? []).length);
      await page.keyboard.press('Digit2');
      want(await until(([n, peace]) => (window.__seen?.toasts ?? []).slice(n).includes(peace), [n1, FLOORS.study.peace], 8000), `an art in her study was not refused with “${FLOORS.study.peace}”`);
      const calm = await g(() => ({ mode: window.__game.player.mode, bolts: window.__game.ascent.arts.state().bolts }));
      want(FLOORS.study.peace === 'Not among the books.' && calm.mode === 'normal' && calm.bolts === 0 && (await vitals()).stamina === s0, `an art was cast in her study: ${JSON.stringify(calm)}`);
      // and down again
      const down = await walk([[S.x1 + 0.9, (hall.minZ + hall.maxZ) / 2], [S.x1 + 0.9, S.head - 0.6], [mid, S.head - 0.6], [mid, S.foot + 0.6]]);
      want(down.arrived && Math.abs(down.last.y - floor0) < 0.15 && down.last.room === 'house-hall', `down her stair: ${JSON.stringify(down.last)}`);
    }

    // Lady Basilia's court and hall: her gate from without and within, a rider kept out, the hall's door
    {
      const G8 = SPOT['hall-gate'];
      await put(G8.x, G8.z + 1.45, G8.x, G8.z);
      want((await offered()) === 'open the gate', `before her gate the prompt says “${await shownNow()}”`);
      const opened = await swingTo('gate', 'open');
      want(opened.at(-1) === 'open', `her gate, from without: ${opened.join('→')}`);
      // (in, and turned back to it a pace and a half within: clear of where its leaves swing)
      const inCourt = await walk([[G8.x, G8.z - 1.65]]);
      want(inCourt.arrived, `he never came through her gate (${JSON.stringify(inCourt.last)})`);
      await g(([x, z]) => window.__game.player.faceToward(x, z), [G8.x, G8.z]);
      want((await offered()) === 'shut the gate', `inside her gate the prompt says “${await shownNow()}”`);
      const shut = await swingTo('gate', 'shut');
      want((await offered()) === 'open the gate', `her gate shut, from within the prompt says “${await shownNow()}”`);
      const again = await swingTo('gate', 'open');
      want(shut.at(-1) === 'shut' && again.at(-1) === 'open', `her gate from within: shut ${shut.join('→')}, opened ${again.join('→')}`);
      // a straw man in her court, from in front of it
      const man = W.basilia.targets[0];
      const atMan = await castAt(man, { x: man.x + 5, z: man.z }, 2, W.basilia.at.y);
      want(atMan.hits.join() === 'basilia:straw', `the Firebolt at her straw man in the court: ${JSON.stringify(atMan)}`);
      // her hall's door, and in: the eye in her hall, and a straw man there
      const HD = SPOT['hall-door'];
      await put(HD.x, HD.z + 1.3, HD.x, HD.z);
      want((await offered()) === 'open the door', `before her hall's door the prompt says “${await shownNow()}”`);
      const hallDoor = await swingTo('hallDoor', 'open');
      want(hallDoor.at(-1) === 'open', `her hall's door: ${hallDoor.join('→')}`);
      const inHall = await walk([[HD.x, HD.z - 2.9]]);
      want(inHall.arrived && inHall.last.room === 'hall-hall', `through her hall's door he is in ${inHall.last.room}`);
      await eyeIn('hall-hall');
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-hall-inside.png' });
      const indoors = W.basilia.targets.find((t) => t.y > W.basilia.targets[0].y + 0.1) ?? W.basilia.targets[2];
      const atIndoors = await castAt(indoors, { x: indoors.x + 2.5, z: indoors.z }, 2, indoors.y);
      want(atIndoors.hits.join() === 'basilia:straw', `the Firebolt at her straw man in the hall: ${JSON.stringify(atIndoors)}`);
      // a rider at her open gate: held outside her court
      await g(([d, x, z]) => {
        const G = window.__game;
        G.getState().horse = { bought: d, name: 'Bess' };
        G.horse.changed();
        G.horse.stand({ x, z, facing: Math.PI / 2 });
      }, [dstr(-5), G8.x + 3, G8.z + 5.25]);
      // (she is stood on the path a few paces out of the gate; he is put beside her, and mounts)
      await g(() => {
        const G = window.__game;
        const s = G.horse.steed();
        G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
        G.player.faceToward(s.x, s.z);
      });
      await wait(400);
      want(/ride Bess/.test(await offered()), `beside her the prompt says “${await shownNow()}”`);
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 15000), 'E beside her did not put him in the saddle');
      want((await stateOf('gate')) === 'open', 'the gate is not open for the rider');
      await g(([x, z]) => {
        const G = window.__game;
        const s = G.horse.steed();
        s.x = x; // (before the gate's middle, a few paces out)
        s.z = z;
        s.facing = Math.PI; // (toward the gate, −z)
        s.speed = 0;
        G.orbitCam.setView(0, 0.25, 6); // (W rides where he looks)
      }, [G8.x, G8.z + 4.55]);
      await page.keyboard.down('KeyW');
      let nearest = Infinity;
      const t0 = Date.now();
      while (Date.now() - t0 < 6000) {
        nearest = Math.min(nearest, await g(() => window.__game.player.pos.z));
        await wait(300);
      }
      await page.keyboard.up('KeyW');
      const held = await g(() => ({ z: window.__game.player.pos.z, gate: window.__game.ascent.masters.basilia.place.gate.state }));
      console.log('hall: a rider at her open gate', JSON.stringify({ nearest, ...held }));
      const court = L.basilia.court.maxZ; // (the court's +z line: inside it is less)
      want(nearest < court + 3 && nearest > court - 0.1 && held.gate === 'open', `a rider at her open gate came to z ${nearest.toFixed(2)} (the court begins at ${court}): ${JSON.stringify(held)}`);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-hall-rider.png' });
      await wait(1500);
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.player.mode === 'normal', null, 15000), 'E did not get him down from the saddle');
    }

    // Master Gervase's stone: the knock, the stair down, the workshop's light, the stone shut behind him, the lever
    {
      const K = W.places.stone;
      await put(K.x, K.z + 1.2, L.gervase.stone.x, L.gervase.stone.z);
      want((await offered()) === 'knock on the stone', `before his stone, shown it, the prompt says “${await shownNow()}”`);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-workshop-stone.png' });
      // the knock: his fist comes up and raps (playerAnim KNOCK_RAPS), read at every slice of the world's step
      await g(() => {
        const p = window.__game.player;
        window.__knock = -1;
        if (!p.__knockRead) {
          const update = p.update;
          p.update = function (...a) {
            const r = update.apply(this, a);
            window.__knock = Math.max(window.__knock, p.knocking);
            return r;
          };
          p.__knockRead = true;
        }
      });
      const grind = await swingTo('stone', 'open', 30000);
      const knock = await g(() => ({ fist: window.__knock, at: window.__game.player.pos, shown: window.__game.getState().training.shown }));
      console.log('workshop: the knock', JSON.stringify({ grind, knock }));
      want(knock.fist >= KNOCK_RAPS.at(-1), `his fist never came to the third rap (the knock went ${knock.fist.toFixed(2)} s)`);
      want(Math.hypot(knock.at.x - K.x, knock.at.z - K.z) < 0.6, `he did not knock where a knock is made (${JSON.stringify(knock.at)})`);
      want(grind.join() === 'shut,opening,open', `the stone after the knock: ${grind.join(' → ')}`);
      // down the stair: the passage's rooms, then the workshop and its light coming up
      const R = await g(() => ({ ...window.__game.insides.rooms.find((r) => r.id === 'workshop') }));
      // (the workshop bench's own walk: through the doorway, down the middle of the stair, into the room)
      const ST = L.gervase.stone;
      const mid = (L.gervase.stair.minX + L.gervase.stair.maxX) / 2;
      // (every room he stands in, read at every slice of the world's step: the middle length of the passage is
      // under two paces, and a look every 300 ms at a few frames a second can step clean over it)
      await g(() => {
        const G = window.__game;
        const p = G.player;
        window.__rooms = [];
        if (!p.__roomRead) {
          const update = p.update;
          p.update = function (...a) {
            const r = update.apply(this, a);
            const id = G.insides.roomAt(p.pos.x, p.pos.y, p.pos.z)?.id ?? null;
            if (window.__rooms && window.__rooms.at(-1) !== id) window.__rooms.push(id);
            return r;
          };
          p.__roomRead = true;
        }
      });
      const downStair = await walk([[ST.x, ST.z - 0.25], [mid, 29.5], [mid, 25.4], [mid, 23.6], [-111.2, 19.5]]);
      const passed = [...new Set([...(await g(() => window.__rooms)), ...downStair.seen.map((s) => s.room)])];
      console.log('workshop: down the stair', JSON.stringify({ passed, end: downStair.last }));
      want(downStair.arrived && downStair.last.room === 'workshop' && Math.abs(downStair.last.y - L.gervase.room.y) < 0.15, `down his stair: ${JSON.stringify(downStair.last)}`);
      want(['workshop-stair-top', 'workshop-stair-mid', 'workshop-stair', 'workshop'].every((r) => passed.includes(r)), `the rooms on the way down: ${passed.join(' → ')}`);
      want(await until((want) => window.__game.roomLight.room()?.id === 'workshop' && window.__game.roomLight.light.intensity > want * 0.8, R.light.intensity, 10000), `the workshop's light did not come up (${JSON.stringify(await g(() => ({ room: window.__game.roomLight.room()?.id, at: window.__game.roomLight.light.intensity })))}, wanted ${R.light.intensity})`);
      await eyeIn('workshop');
      // the stone shuts behind him once he is down
      want(await until(() => window.__game.ascent.masters.gervase.place.stone.state() === 'shut', null, 20000), `the stone did not shut behind him (${await stateOf('stone')})`);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-workshop-inside.png' });
      // an art at a shield of his gallery
      const shield = W.gervase.targets[1];
      const atShield = await castAt(shield, { x: shield.x, z: shield.z + 5 }, 2, shield.y);
      want(atShield.hits.join() === 'gervase:shield', `the Firebolt at a shield of his gallery: ${JSON.stringify(atShield)}`);
      // the lever by the stair's foot opens it from below
      const lever = SPOT['workshop-lever'];
      await put(lever.x, lever.z - 0.6, lever.x, lever.z + 1, lever.y);
      want((await offered()) === 'pull the lever', `by the lever the prompt says “${await shownNow()}”`);
      const pulled = await swingTo('stone', 'open', 20000);
      want(pulled.join() === 'shut,opening,open', `the lever pulled: ${pulled.join(' → ')}`);
      // and up and out under the open stone, the room light going out behind him
      const out = await walk([[mid, 23.6], [mid, 25.4], [mid, 31.2], [ST.x, ST.z + 0.6], [ST.x, ST.z + 2.5]]);
      want(out.arrived && out.last.room === null && out.last.y > K.y - 0.3, `up and out of the workshop: ${JSON.stringify(out.last)}`);
      want(await until(() => window.__game.roomLight.room() === null, null, 8000), 'the room light still stands for the workshop once he is out');
    }

    // Sir Warin's yard: an art at a pell, from the yard's open side
    {
      const pell = W.warin.targets.find((t) => t.kind === 'pell');
      const atPell = await g(([pell]) => {
        const V = window.__v5;
        V.putBy(pell, -5, 0);
        const s0 = V.stamina();
        V.art(2);
        V.run(1.6);
        return { hits: V.hits.map((h) => `${h.master}:${h.kind}`), spent: s0 - V.stamina() };
      }, [pell]);
      want(atPell.hits.join() === 'warin:pell', `the Firebolt at a pell of his yard: ${JSON.stringify(atPell)}`);
    }
    console.log('masters check: the four paths walked with the waymark leading, each master named once met; her door and stair and her study’s peace; the gate, a rider kept out, the hall’s door; the knock, the stair down, the workshop’s light, the stone shut behind and the lever; an art at a target in each place, a bolt stopped by a wall');
  }
}
