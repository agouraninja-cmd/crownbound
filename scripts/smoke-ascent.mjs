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
//                                       the five virtues and all his XP, the five masters, the arts of the five
//                                       kinds and how each stands; a key put, swapped and cleared by clicks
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
import { PATHS, PATH_ORDER, ARTS, FOCI, artById, artsOf, an, inWords, teachable, upcoming } from '../src/state/paths.js';
import { VOICE as WARIN } from '../src/ascent/voices/warin.js';
import { VOICE as IDONEA } from '../src/ascent/voices/idonea.js';
import { VOICE as GERVASE } from '../src/ascent/voices/gervase.js';
import { VOICE as BASILIA } from '../src/ascent/voices/basilia.js';
import { VOICE as OSWIN } from '../src/ascent/voices/oswin.js';
import { KNOCK_RAPS } from '../src/player/playerAnim.js'; // (the knock's three raps of the fist)
import { LAYOUT, houseToWorld } from '../src/scene/layout.js';
import { HOUSES } from '../src/scene/houses/index.js'; // (a house's own water: the well, the goose-wife's pond)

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
  roof: 'Not under a roof. Flight wants open sky.',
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
  martia: 'Martia’s Foregate',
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
        // is no task's, so nothing is paid or told for it — not prowling about its ground unless asked to (`still:
        // false`), though it hunts what it notices as its kind does; senseless, held fast or dazed (on its feet,
        // doing nothing) for so many seconds if asked.
        foe(kind, lx, lz, how) {
          const at = glade(lx, lz);
          return window.__v5.foeAt(kind, at.x, at.z, how);
        },
        // (…or anywhere, at a spot of the world's own)
        foeAt(kind, x, z, { band = 'pack', side = 'foe', still = true, sleep = 0, root = 0, stun = 0 } = {}) {
          const f = A.foes.spawn(kind, x, z, { side, home: { x, z, r: 1 }, band, seed: 3 });
          if (still) f.wait = 999;
          f.sleep = sleep;
          f.root = root;
          f.stun = stun;
          return f;
        },
        // a wound of so many points, whatever his coat: from where he stands (he is not thrown by it), and, as
        // after any blow, nothing of it closes of itself for a while (CONFIG.player.regenDelay)
        hurt(n) {
          p.takeDamage(n / ((1 - p.armor) * (1 - p.guard)), p.pos.x, p.pos.z);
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

    // 0) the tables: five paths of five virtues — six cuts, twelve spells, six devices, eleven dark arts, six of
    // the meric's — each path's taught in turn; the meric's armor the best and the swordsman's next, the meric's
    // health the most; a bare hand weaker and sooner ready again, at any rank; five masters, each of one kind
    // his own (a tie of virtues goes to it); a newcomer, five virtues at level 1, a Peasant
    const tables = await g(() => {
      const { rules: R } = window.__game.ascent;
      const C = window.__game.CONFIG;
      const bad = [];
      const grows = { sword: 'ath', wizard: 'wis', artificer: 'int', dragic: 'inf', meric: 'mnd' };
      const count = { sword: 6, wizard: 12, artificer: 6, dragic: 11, meric: 6 };
      if (R.PATH_ORDER.join() !== Object.keys(grows).join()) bad.push(`the paths are ${R.PATH_ORDER}, not the five`);
      for (const [id, v] of Object.entries(grows)) if (R.PATHS[id]?.virtue !== v) bad.push(`the ${id} does not grow from ${v}`);
      if (Object.hasOwn(R.PATHS, 'sorcerer') || R.ARTS.some((a) => a.path === 'sorcerer')) bad.push('there is still a sorcerer among the paths');
      const mine = window.__game.getState();
      if (Object.keys(mine.stats).sort().join() !== Object.values(grows).sort().join()) bad.push(`the save's virtues are ${Object.keys(mine.stats)}, not the five the paths grow from`);
      if (C.ranks[0].totalLevels !== Object.keys(mine.stats).length || mine.rank !== C.ranks[0].title) bad.push(`a newcomer of ${Object.keys(mine.stats).length} virtues is not a ${C.ranks[0].title} (${mine.rank}; the ranks begin at ${C.ranks[0].totalLevels})`);
      if (R.allNumbered().length !== Object.values(count).reduce((a, b) => a + b, 0)) bad.push(`${R.allNumbered().length} numbered arts in all`);
      for (const id of R.PATH_ORDER) {
        const arts = R.artsOf(id);
        if (arts.length !== count[id] || arts.some((a, i) => a.slot !== i + 1)) bad.push(`${id}: not ${count[id]} arts in its order (${arts.length})`);
        if (arts[0].level !== 1) bad.push(`${id}: its first art is not taught at level 1`);
        for (let i = 1; i < arts.length; i++) if (arts[i].level <= arts[i - 1].level) bad.push(`${id}: ${arts[i].id} is not taught later than ${arts[i - 1].id}`);
        for (const a of arts) {
          if (!(a.cost > 0)) bad.push(`${a.id} costs no stamina`);
          if (!(a.lesson?.length >= 2)) bad.push(`${a.id}: no lesson`);
          for (const line of a.lesson ?? []) if (line.length > 118) bad.push(`${a.id}: a lesson line of ${line.length} letters`);
          if ('hands' in a.cast) bad.push(`${a.id} is still marked for the hand, or kept from it (cast.hands)`);
        }
        const armor = C.paths.armor[id];
        if (!(armor[0] > 0 && armor[0] < armor[1] && armor[1] < armor[2] && armor[2] < 1)) bad.push(`${id}: its outfit does not grow with his rank`);
      }
      for (let t = 0; t < 3; t++) {
        for (const id of R.PATH_ORDER) if (id !== 'meric' && C.paths.armor.meric[t] <= C.paths.armor[id][t]) bad.push(`the meric's armor is not the best at tier ${t} (against the ${id})`);
        for (const id of ['wizard', 'artificer', 'dragic']) if (C.paths.armor.sword[t] <= C.paths.armor[id][t]) bad.push(`the swordsman's armor is not the next best at tier ${t} (against the ${id})`);
      }
      // the meric's health is the most, and no other title's is more than a man's
      if (!(C.paths.health.meric > 1) || Object.keys(C.paths.health).join() !== 'meric') bad.push(`the titles' health: ${JSON.stringify(C.paths.health)}`);
      const sword = R.ARTS.filter((a) => a.path === 'sword');
      if (!sword.some((a) => a.does.some((d) => d.kind === 'bolt' && d.range >= 12))) bad.push('the swordsman has no long-range art');
      if (!sword.some((a) => a.slot === 'air') || !sword.some((a) => a.cast.air && typeof a.slot === 'number')) bad.push('the swordsman has no art of the air');
      // a bare hand casts every spell, softer and sooner ready again — and no rank is asked of it
      const H = C.paths.hands;
      if (!(H?.power > 0 && H.power < 1 && H.cooldown > 0 && H.cooldown < 1)) bad.push(`a bare hand is not weaker and sooner ready again (${JSON.stringify(H)})`);
      if ('handsFrom' in C.paths || 'handsPower' in C.paths) bad.push('a rank is still asked of a bare hand');
      // (what was sorcery is the wizard's)
      for (const id of ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest']) if (R.artById(id)?.path !== 'wizard') bad.push(`${id} is not the wizard's`);
      if (!R.artsOf('artificer').some((a) => a.cast.show)) bad.push('the artificer has no device shown in his hands');
      // the dragic: arts that last and are ended by their own keys, and arts that weigh a mind against his XP
      const dragic = R.artsOf('dragic');
      if (dragic.filter((a) => a.cast.again).map((a) => a.id).join() !== 'shapeshift,flight,bodyswitch') bad.push(`the dragic's arts ended by their own keys: ${dragic.filter((a) => a.cast.again).map((a) => a.id)}`);
      if (dragic.filter((a) => a.does.some((d) => d.under > 0 && d.under < 1)).map((a) => a.id).join() !== 'aura,dominate,bodyswitch') bad.push('the dragic’s arts that weigh a mind are not the Aura Blast, Dominion and the Body Switch');
      for (const kind of ['wolf', 'alpha', 'boar', 'bandit', 'chief']) if (!(C.minds[kind] > 0)) bad.push(`the ${kind} has no mind to weigh (CONFIG.minds)`);
      // the meric: the four elements, each held and each let out by the same key
      const absorb = R.artById('absorb');
      const taken = absorb?.does.find((d) => d.kind === 'absorb')?.elements ?? {};
      if (Object.keys(taken).sort().join() !== 'fire,lightning,water,wood' || Object.values(taken).some((e) => !e.held || !e.out) || !absorb.cast.again) bad.push(`Absorb does not take in each of the four elements and let it out (${Object.keys(taken)})`);
      const own = Object.entries(C.masters).map(([id, m]) => `${id}:${m.path}`).sort().join();
      if (own !== 'basilia:dragic,gervase:artificer,idonea:wizard,oswin:meric,warin:sword') bad.push(`the masters' own kinds: ${own}`);
      // the title: the strongest virtue's path; a tie keeps the title held, else goes to the master's own kind
      const st = (a, i, w, f, m) => ({ ath: { level: a, xp: 0 }, int: { level: i, xp: 0 }, wis: { level: w, xp: 0 }, inf: { level: f, xp: 0 }, mnd: { level: m, xp: 0 } });
      if (R.titleOf(st(2, 2, 6, 2, 2), null, 'sword') !== 'wizard') bad.push('the strongest virtue does not name the title');
      if (R.titleOf(st(2, 2, 2, 6, 2), null, 'sword') !== 'dragic' || R.titleOf(st(2, 2, 2, 2, 6), null, 'sword') !== 'meric') bad.push('Influence does not name the dragic, or Mindfulness the meric');
      if (R.titleOf(st(5, 2, 5, 2, 2), null, 'wizard') !== 'wizard' || R.titleOf(st(5, 2, 5, 2, 2), null, 'sword') !== 'sword') bad.push('a tie does not go to the master’s own kind');
      if (R.titleOf(st(2, 2, 2, 5, 5), null, 'meric') !== 'meric' || R.titleOf(st(2, 2, 2, 5, 5), null, 'dragic') !== 'dragic') bad.push('a tie of Influence and Mindfulness does not go to the master’s own kind');
      if (R.titleOf(st(5, 2, 5, 2, 2), 'sword', 'wizard') !== 'sword' || R.titleOf(st(2, 2, 2, 5, 5), 'meric', 'dragic') !== 'meric') bad.push('a tie does not keep the title he holds');
      return bad;
    });
    for (const b of tables) want(false, b);
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const near = (a, b, within = 0.02) => Math.abs(a - b) < within;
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
      const f = factsOf('basilia', { rank: 'Peasant', toSquire: FLOOR.Squire - FLOOR.Peasant });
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

    // 2) Each of the five masters chosen in turn by a Squire (a save of his own each), his strongest virtue never
    // the master's own kind: the offer, the warning heard before the yes, the title given and the outfit with it,
    // the first lesson — of the master's OWN kind, the only kind he teaches (One Kind Each) — and then a second
    // art of ANOTHER kind, asked of ITS master by its name. Sir Warin's man asks after the other masters and
    // thinks again once; then each master's own turn:
    //   Sir Warin's wizard:      the Lunge, then the Firebolt from Dame Idonea; his spells at the straw butt,
    //                            through each spellcaster and from his bare hand (softer, and sooner ready
    //                            again); his keys swapped on the Character page, the art bar following; an empty
    //                            key refused, its tile blinking
    //   Dame Idonea's swordsman: the Firebolt and the wand with it, then the Lunge from Sir Warin; X changing
    //                            the spellcaster
    //   Master Gervase's meric:  the Crossbow, waiting at his bench; the knocking stone shown to him, as the
    //                            talk ends; X refused before he knows a spell; a Meric's coat and a Meric's
    //                            health; Mending from Elder Oswin, on key 1 — and a wound closed with it
    //   Lady Basilia's artificer: Mind Speech (the dragic's first); the Crossbow from Master Gervase, built at
    //                            HER bench (kept across a reload), and shot
    //   Elder Oswin's dragic:    his Wisdom level with his Influence (the warning says so, in two lines);
    //                            Mending; Mind Speech from Lady Basilia — and her answer, mind to mind
    const SQUIRES = [
      { id: 'warin', levels: [2, 2, 6, 2, 2], title: 'wizard', second: 'firebolt', from: 'idonea', others: true, thinkAgain: true },
      { id: 'idonea', levels: [6, 2, 2, 2, 2], title: 'sword', second: 'lunge', from: 'warin' },
      { id: 'gervase', levels: [2, 2, 2, 2, 6], title: 'meric', second: 'mend', from: 'oswin' },
      { id: 'basilia', levels: [2, 6, 2, 2, 2], title: 'artificer', second: 'crossbow', from: 'gervase' },
      // (two virtues level, neither of them the Elder's own: the title goes to the one further toward its next level)
      { id: 'oswin', levels: [2, 2, 6, 6, 2], xp: [0, 0, 0, 60, 0], title: 'dragic', tie: ['wis'], second: 'mindspeech', from: 'basilia' },
    ];
    for (const S of SQUIRES) {
      const { id } = S;
      const v = VOICES[id];
      const who = masterWho(id);
      const levels = Object.fromEntries(VIRTUES.map((k, i) => [k, S.levels[i]]));
      // (Master Gervase's squire is shown the way in only after his first lesson: until then it is not named)
      const F = factsOf(id, { rank: 'Squire', levels, title: S.title, tie: S.tie ?? [], shown: id !== 'gervase' });
      const first = artById(FIRST[CONFIG.masters[id].path]); // (his master's own kind's first: One Kind Each)
      const second = artById(S.second);
      await load(seed({ rank: 'Squire', levels: S.levels, xp: S.xp }));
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
      const warning = [v.warnLead(F), Wn.grows, Wn.deeds, Wn.neglect, ...[].concat(Wn.title), Wn.follows, Wn.six, Wn.one, WAR, v.sure(F)]; // (over a tie of virtues the title takes two lines)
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
          maxHp: G.player.maxHp,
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
      // (his health is his title's too: half as much again for a Meric, a man's plain health for any other)
      want(s.maxHp === C.player.maxHp * (C.paths.health[S.title] ?? 1), `${an(PATHS[S.title].name)}'s health is ${s.maxHp}, not ${C.player.maxHp * (C.paths.health[S.title] ?? 1)}`);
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

      // Master Gervase's meric: X before he knows a spell — no spellcaster yet, and who will hand him one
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

      // Master Gervase's meric: the Mending Elder Oswin has just taught him closes a wound — by its own number,
      // a Squire's, and Mindfulness — and the Elder, who saw it done, says a word of it
      if (id === 'gervase') {
        const mend = await g(() => {
          const G = window.__game;
          const V = window.__v5;
          const A = G.ascent;
          const R = A.rules;
          const p = G.player;
          const art = R.artById('mend');
          V.hurt(12);
          const hp0 = p.hp;
          const s0 = V.stamina();
          V.art(1);
          const out = { mode: p.mode, wait: A.arts.state().cooling.mend ?? 0 };
          V.run(1.2);
          return { ...out, max: p.maxHp, hp0, mended: p.hp - hp0, heals: art.does[0].amount * G.CONFIG.paths.rankPower.Squire * R.pathPower('meric'), spent: s0 - V.stamina(), cost: art.cost, cooldown: art.cooldown };
        });
        console.log('mending, before Elder Oswin:', JSON.stringify(mend));
        want(mend.max === C.player.maxHp * C.paths.health.meric, `a Meric's health is ${mend.max}, not ${C.paths.health.meric} of a man's ${C.player.maxHp}`);
        want(mend.mode === 'art' && near(mend.mended, mend.heals) && mend.spent === mend.cost && near(mend.wait, mend.cooldown), `Mending closed ${mend.mended} of a wound (its own ${mend.heals}) for ${mend.spent} stamina, ready again in ${mend.wait}`);
        want(await until((lines) => (window.__calls ?? []).some((c) => lines.includes(c)), OSWIN.praise(second), 10000), `Elder Oswin said nothing of the Mending tried before him (${(await calls()).join(' | ')})`);
      }

      // Elder Oswin's dragic: the Mind Speech Lady Basilia has just taught him, spoken into her own mind — she
      // answers with what she has for him next, mind to mind; and then, aloud, a word of the art
      if (id === 'oswin') {
        const spoke = await g(([spot]) => {
          const G = window.__game;
          const V = window.__v5;
          const p = G.player;
          const art = G.ascent.rules.artById('mindspeech');
          V.set(p.pos.x, p.pos.z, spot.x, spot.z); // (he looks at her: a mind is looked at)
          const s0 = V.stamina();
          V.art(2);
          const out = { mode: p.mode };
          V.run(0.6);
          out.answer = V.called();
          out.spent = s0 - V.stamina();
          out.cost = art.cost;
          V.run(1.5);
          out.praise = V.called();
          return out;
        }, [W.basilia.spot]);
        console.log('mind speech, before Lady Basilia:', JSON.stringify(spoke));
        const answer = masterAnswer('basilia', levels, { [first.id]: true, [second.id]: true });
        want(spoke.mode === 'art' && spoke.spent === spoke.cost, `Mind Speech was not begun for its own ${spoke.cost} stamina (${spoke.mode}, ${spoke.spent})`);
        want(spoke.answer?.who === masterWho('basilia') && spoke.answer.text === answer && spoke.answer.aside === MIND_SPOKEN, `Lady Basilia's answer, mind to mind: ${JSON.stringify(spoke.answer)}, not “${answer}”`);
        want(BASILIA.praise(second).includes(spoke.praise?.text), `Lady Basilia said nothing aloud of the Mind Speech tried before her (${JSON.stringify(spoke.praise)})`);
      }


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

      // Sir Warin's wizard: his spells at the straw butt — what each spellcaster does to a Firebolt, and what his
      // bare hand does to it (a Squire's as any man's: softer, and sooner ready again)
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
          const gathering = () => A.arts.state().cooling.firebolt ?? 0;
          // the wand: a Firebolt, and at once another (it has not gathered again), and a Spark on F
          at();
          let s0 = V.stamina();
          V.art(2);
          out.mode = G.player.mode;
          const first = gathering(); // (how long it will be, read as it is cast)
          V.run(1.2);
          out.wand = { hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * R.FOCI.wand.power).toFixed(3), cost: Math.max(1, Math.round(fire.cost * R.FOCI.wand.cost)), first, left: gathering(), wait: fire.cooldown * R.FOCI.wand.cooldown };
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
          // his weapon in hand: the Firebolt from his bare hand — the hand's share of its strength, for its own
          // stamina, and ready again in the hand's share of its time — and F is a plain swing again
          at();
          V.X();
          s0 = V.stamina();
          V.art(2);
          out.bareMode = G.player.mode;
          const bare = gathering();
          V.run(1.2);
          out.bare = { hand: hand(), saved: G.getState().training.focus ?? null, hits: V.taken(), spent: s0 - V.stamina(), dmg: +(base(fire) * C.paths.hands.power).toFixed(3), cost: Math.max(1, Math.round(fire.cost)), first: bare, wait: fire.cooldown * C.paths.hands.cooldown, bolts: A.arts.state().bolts };
          at();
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
        want(near(spells.wand.first, spells.wand.wait) && spells.wand.left > 0 && spells.wand.left < spells.wand.wait, `a Firebolt cast through the wand is not gathering again as the wand has it (${spells.wand.first}, then ${spells.wand.left}, of ${spells.wand.wait})`);
        want(spells.again.spent === 0 && spells.again.hits === 1, 'a spell still gathering was cast again');
        want(spells.sparkMode === 'art' && spells.spark.hits.length === 1 && near(spells.spark.hits[0][1], spells.spark.dmg) && spells.spark.spent === spells.spark.cost, `F with the wand in hand: ${JSON.stringify(spells.spark)}`);
        for (const f of spells.focus) {
          want(f.hand === f.item && f.saved === f.item, `X did not put the ${f.item} in his hand (${f.hand}, saved ${f.saved})`);
          want(f.hits.length === 1 && near(f.hits[0][1], f.dmg) && f.spent === f.cost, `the ${f.item}'s Firebolt: ${JSON.stringify(f)}`);
        }
        want(spells.focus[1].dmg > spells.focus[0].dmg && spells.focus[0].dmg > spells.wand.dmg, 'the staff does not hit hardest and the wand softest');
        want(spells.focus[0].cost < spells.wand.cost, 'the book is not the thrifty one');
        want(spells.bare.hand === null && spells.bare.saved === null && spells.bareMode === 'art', `with his weapon in hand a Squire's bare hand did not begin the Firebolt (${spells.bareMode}, ${JSON.stringify(spells.bare)})`);
        want(spells.bare.hits.length === 1 && spells.bare.hits[0][0] === 'butt' && near(spells.bare.hits[0][1], spells.bare.dmg) && spells.bare.spent === spells.bare.cost, `a Squire's bare-handed Firebolt struck ${JSON.stringify(spells.bare.hits)} for ${spells.bare.spent} stamina, wanted the butt for ${spells.bare.dmg} (${C.paths.hands.power} of its strength) and ${spells.bare.cost}`);
        want(near(spells.bare.first, spells.bare.wait) && spells.bare.wait < spells.wand.wait, `a bare-handed Firebolt is ready again in ${spells.bare.first}, not ${spells.bare.wait} (${C.paths.hands.cooldown} of its time: sooner than the wand's ${spells.wand.wait})`);
        want(spells.bare.dmg < spells.wand.dmg, 'a bare hand does not strike softer than the wand');
        want(spells.swingMode === 'attack' && spells.swing.spent === C.stamina.attackCost && spells.swing.bolts === 0, `F with his weapon in hand is not a plain swing (${spells.swingMode}, ${JSON.stringify(spells.swing)})`);
        want(spells.back === 'wand', 'a fourth X did not take up the wand again');
        want(spells.empty.spent === 0 && spells.empty.mode === 'normal', 'a key with nothing on it cast something');
        const told = await toasts();
        want(told.includes(focusLine('book')) && told.includes(focusLine('staff')) && told.includes(WEAPON_BACK) && told.includes(focusLine('wand')), 'X does not say what is in his hand');
        want(!/Bare hands come with|too great a spell for bare hands|You need your wand/.test(told), `a bare hand is still refused in words (${told})`);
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

    // 3) the title follows his virtues: a Squire of Sir Warin's whose Mindfulness and Influence stand level — a
    // Meric by the title he holds, in a Meric's coat and with a Meric's health — and whose Influence is nearly a
    // level more, does a real deed of Influence at the Quest Board: he is a Dragic, dressed as one, and has a
    // man's plain health again
    await load(seed({ rank: 'Squire', levels: [2, 2, 2, 5, 5], xp: [0, 0, 0, 5 * CONFIG.xpPerLevel - 10, 0], training: train('warin', 'meric', ['lunge']), met: { warin: true } }), '', { loud: true });
    {
      const s0 = await g(() => {
        const G = window.__game;
        const p = G.player;
        const loaded = { hp: p.hp, max: p.maxHp };
        window.__v5.put(p.pos.x, p.pos.z, p.pos.x, p.pos.z + 1); // (set on his feet whole: all the health a Meric can hold)
        return { loaded, title: G.getState().training.title, worn: G.ascent.armor.worn().path, armor: p.armor, line: document.getElementById('hud-path').textContent, hp: p.hp, max: p.maxHp };
      });
      console.log('the meric before the deed:', JSON.stringify(s0));
      want(s0.title === 'meric' && s0.worn === 'meric' && s0.line === PATHS.meric.name && s0.armor === C.paths.armor.meric[0], `before the deed, a tie kept the title he held? ${JSON.stringify(s0)}`);
      want(s0.max === C.player.maxHp * C.paths.health.meric && s0.hp === s0.max, `a Meric's health is ${s0.hp} of ${s0.max}, not ${C.paths.health.meric} of a man's ${C.player.maxHp}`);
      await g(() => window.__game.openPanel('board'));
      await setDeed('Spoke for the miller at the moot', { hour: 9, virtues: ['inf'] });
      await completeDeed(0);
      want(await until(() => window.__game.getState().stats.inf.level === 6, null, 10000), 'the deed did not lift his Influence to 6');
      await page.keyboard.press('Escape');
      want(await until(() => !window.__game.openPanelId(), null, 10000), 'the journal would not shut');
      want(await until((line) => (window.__seen?.toasts ?? []).includes(line), titleChanged('dragic'), 20000), `he is not told his title has changed (${await toasts()})`);
      const s1 = await g(() => {
        const G = window.__game;
        const st = G.getState();
        return { title: st.training.title, keys: st.training.keys, told: st.history.map((h) => `${h.type}:${h.questText}`), worn: G.ascent.armor.worn(), armor: G.player.armor, line: document.getElementById('hud-path').textContent, rank: st.rank, hp: G.player.hp, max: G.player.maxHp };
      });
      console.log('the title after the deed:', JSON.stringify({ ...s1, told: s1.told.slice(-2) }));
      want(s1.title === 'dragic', `his title after Influence passed Mindfulness: ${s1.title}`);
      want(s1.told.includes(`title:Became ${an(PATHS.dragic.name)}: ${VIRTUE.inf} is now his strongest virtue`), 'the new title is not in his deed list');
      want(s1.worn.path === 'dragic' && s1.worn.tier === 0 && s1.armor === C.paths.armor.dragic[0], `his outfit did not follow the title (${JSON.stringify(s1.worn)}, ${s1.armor})`);
      want(s1.max === C.player.maxHp && s1.hp === s1.max, `a Meric no longer, his health is ${s1.hp} of ${s1.max}: not a man's plain ${C.player.maxHp}, and no more than he can hold`);
      want(s1.line === PATHS.dragic.name, `his title under his rank reads “${s1.line}”`);
      want(s1.keys[0] === 'lunge' && s1.rank === 'Squire', `the title took his keys or his rank with it (${s1.keys}, ${s1.rank})`);
      await page.screenshot({ path: 'scripts/smoke-paths-retitled.png' });
    }


    // 4) a Knight wizard of Dame Idonea's, his weapon in his hand: EVERY spell from his bare hand, the great ones
    // with the rest — each at the hand's share of its strength and ready again in the hand's share of its time
    // (CONFIG.paths.hands) — and the same Fireball through the wand, at the wand's
    await load(seed({ rank: 'Knight', levels: [3, 3, 18, 3, 3], training: train('idonea', 'wizard', artsOf('wizard').map((a) => a.id), { focus: null, keys: ['firebolt', 'frost', 'ward', 'fireball', 'chain', null] }), met: { idonea: true } }));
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
        const H = C.paths.hands;
        const fire = R.artById('firebolt');
        const ball = R.artById('fireball');
        const rp = C.paths.rankPower.Knight * R.pathPower('wizard');
        const gathering = (id) => A.arts.state().cooling[id] ?? 0;
        const out = { armor: G.player.armor, worn: A.armor.worn(), hand: A.state().hand, tiles: A.arts.bar().map((b) => b.state).join() };
        V.putBy(butt, 0, 6);
        let s0 = V.stamina();
        V.art(1);
        let first = gathering('firebolt');
        V.run(1.3);
        out.bare = { hits: V.taken(), spent: s0 - V.stamina(), cost: fire.cost, dmg: +(fire.does[0].dmg * rp * H.power).toFixed(3), first, wait: fire.cooldown * H.cooldown };
        // a great spell from the same bare hand: the Fireball flies, and bursts on the butt
        V.putBy(butt, 0, 7);
        s0 = V.stamina();
        V.art(4);
        out.greatMode = G.player.mode;
        first = gathering('fireball');
        V.run(2.2);
        out.great = { hits: V.taken(), spent: s0 - V.stamina(), cost: ball.cost, burst: +(ball.does[0].burst.dmg * rp * H.power).toFixed(3), first, wait: ball.cooldown * H.cooldown };
        // the Ward, and a blow taken under it
        V.putBy(butt, 0, 6);
        V.art(3);
        V.run(0.8);
        out.guard = G.player.guard;
        G.player.takeDamage(10, G.player.pos.x, G.player.pos.z + 1);
        out.hp = G.player.hp;
        out.max = G.player.maxHp;
        out.ward = R.artById('ward').does[0].guard;
        // the wand taken up: the Fireball again, at the wand's strength, for the wand's share of its stamina
        V.putBy(butt, 0, 7);
        V.X();
        s0 = V.stamina();
        V.art(4);
        V.run(2.2);
        out.ball = { hand: A.state().hand, hits: V.taken(), spent: s0 - V.stamina(), cost: Math.max(1, Math.round(ball.cost * R.FOCI.wand.cost)), burst: +(ball.does[0].burst.dmg * rp * R.FOCI.wand.power).toFixed(3) };
        R.setFocus(null); // (his weapon in his hand again)
        return out;
      }, [butt]);
      console.log('knight wizard:', JSON.stringify(k));
      want(k.armor === C.paths.armor.wizard[1] && k.worn.tier === 1, `a Knight wizard's outfit: ${k.armor}, tier ${k.worn.tier}`);
      want(k.hand === null, 'he should begin with his weapon in hand');
      want(k.tiles === 'ready,ready,ready,ready,ready,empty', `with nothing in his casting hand, his art bar reads ${k.tiles}: every spell on it should stand ready`);
      want(k.bare.hits.length === 1 && near(k.bare.hits[0][1], k.bare.dmg) && k.bare.spent === k.bare.cost && near(k.bare.first, k.bare.wait), `a Knight's bare-handed Firebolt: ${JSON.stringify(k.bare)}`);
      want(k.greatMode === 'art' && k.great.spent === k.great.cost && k.great.hits.some((h) => near(h[1], k.great.burst)) && near(k.great.first, k.great.wait), `a great spell from a bare hand, the Fireball: ${k.greatMode}, ${JSON.stringify(k.great)}`);
      want(!/too great a spell for bare hands|Bare hands come with|You need your wand/.test(await toasts()), `a great spell is still refused to a bare hand in words (${await toasts()})`);
      want(near(k.guard, k.ward), `the Ward's guard is ${k.guard}`);
      want(near(k.max - k.hp, 10 * (1 - k.armor) * (1 - k.ward)), `a blow of 10 under the Ward and his outfit took ${k.max - k.hp}`);
      want(k.ball.hand === 'wand' && k.ball.spent === k.ball.cost && k.ball.hits.some((h) => near(h[1], k.ball.burst)) && k.ball.burst > k.great.burst, `the Fireball through the wand: ${JSON.stringify(k.ball)}`);

      // …and each of the twelve in turn (put on key 6), five paces from the butt: begun, for its own stamina (no
      // spellcaster's share of it), gathering again for the hand's share of its time — and whatever it strikes is
      // struck with one of its own row's numbers at the hand's share
      const sweep = await g(([butt]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const C = G.CONFIG;
        const H = C.paths.hands;
        const rp = C.paths.rankPower[G.getState().rank] * R.pathPower('wizard');
        // every number an art's row strikes with, wherever it stands in the row (a bolt's, its burst's, a tick's)
        const numbers = (o, out = []) => {
          if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) k === 'dmg' && typeof v === 'number' ? out.push(v) : numbers(v, out);
          return out;
        };
        return R.artsOf('wizard').map((art) => {
          R.setKey(6, art.id);
          V.putBy(butt, 0, 5);
          const s0 = V.stamina();
          V.art(6);
          const mode = G.player.mode;
          const first = A.arts.state().cooling[art.id] ?? 0;
          V.run(3.2);
          const hits = V.taken().map((h) => h[1]).filter((d) => d > 0.001);
          const own = numbers(art.does).map((n) => n * rp * H.power);
          return { id: art.id, hand: A.state().hand, mode, spent: s0 - V.stamina(), cost: Math.max(1, Math.round(art.cost)), first, wait: +(art.cooldown * H.cooldown).toFixed(3), hits: hits.length, odd: hits.filter((h) => !own.some((n) => Math.abs(n - h) < 0.02)) };
        });
      }, [butt]);
      console.log('every spell, bare-handed:', JSON.stringify(sweep.map((s) => [s.id, s.mode, s.spent, s.first, s.hits, s.odd.length])));
      want(sweep.length === artsOf('wizard').length, `${sweep.length} spells tried, not the wizard's ${artsOf('wizard').length}`);
      for (const s of sweep) {
        want(s.hand === null && s.mode === 'art' && s.spent === s.cost, `${s.id} from a bare hand: ${s.mode}, for ${s.spent} stamina (its own ${s.cost})`);
        want(near(s.first, s.wait), `${s.id} from a bare hand is ready again in ${s.first}, not ${s.wait} (${C.paths.hands.cooldown} of its time)`);
        want(s.odd.length === 0, `${s.id} from a bare hand struck for ${s.odd}: none of its own numbers at ${C.paths.hands.power} of their strength`);
      }
      for (const id of ['firebolt', 'frost', 'fireball', 'chain']) want(sweep.find((s) => s.id === id)?.hits > 0, `the ${artById(id).name}, bare-handed from five paces, never reached the butt`);
    }


    // 5) a Lord swordsman of Sir Warin's: his swing is the sword's, and the six arts — the lunge, the whirl, the
    // air, the wind's edge
    await load(seed({ rank: 'Lord', levels: [30, 5, 5, 5, 5], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', training: train('warin', 'sword', ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm']), met: { warin: true } }));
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
        // his outfit: the heaviest there is but the meric's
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
      want(s.flash.moved > 4.5 && s.flash.ghostHp === C.player.maxHp, `the Flash Step: ${JSON.stringify(s.flash)}`);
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

    // 6) a Knight dragic of Lady Basilia's, Influence 20: every dark art once. The open middle of Elder Oswin's
    // glade is the ground for it — foes set down there by the game's own hand (rig: foe), the world stepped by
    // hand — and what the narrator tells him is read from the toasts, what a mind answers from the speech box.
    const dragicLevels = [3, 3, 3, 20, 3];
    const dragicArts = artsOf('dragic').map((a) => a.id);
    await load(seed({ rank: 'Knight', levels: dragicLevels, training: train('basilia', 'dragic', dragicArts, { been: ['home', 'basilia'] }), met: { basilia: true, oswin: true } }));
    W = await where();
    {
      const mine = totalXp(dragicLevels);
      const levels = Object.fromEntries(VIRTUES.map((k, i) => [k, dragicLevels[i]]));
      const rp = C.paths.rankPower.Knight * (1 + (levels.inf - 1) * C.paths.powerPerLevel);
      const step = artById('shadowstep');
      const port = step.does.find((d) => d.kind === 'port');
      // (his keys as the save has them: 1 Mind Speech, 2 Shadow Step, 3 Hush, 4 Read Mind, 5 Unseen Hand, 6 False Selves)
      const d0 = await g(() => {
        const G = window.__game;
        const A = G.ascent;
        return { armor: G.player.armor, worn: A.armor.worn(), max: G.player.maxHp, line: document.getElementById('hud-path').textContent, keys: A.arts.bar().map((b) => `${b.art?.id}:${b.state}`).join() };
      });
      want(d0.armor === C.paths.armor.dragic[1] && d0.worn.path === 'dragic' && d0.worn.tier === 1 && d0.line === PATHS.dragic.name, `a Knight dragic's outfit and title: ${JSON.stringify(d0)}`);
      want(d0.max === C.player.maxHp, `a dragic's health is ${d0.max}: only the Meric has more than a man's ${C.player.maxHp}`);
      want(d0.keys === dragicArts.slice(0, 6).map((id) => `${id}:ready`).join(), `his art bar reads ${d0.keys}`);

      // the Shadow Step: nothing at Influence 1; ten paces at 2 and three more a level; at 20, his whole reach
      // along the way he looks — and, not crouched, nothing is asked of him
      const steps = await g(() => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        const st = G.getState();
        const art = A.rules.artById('shadowstep');
        const was = st.stats.inf.level;
        const from = (level) => {
          st.stats.inf.level = level;
          V.stand([0, -5.2], [0, 8]);
          const at = { x: p.pos.x, z: p.pos.z };
          const s0 = V.stamina();
          const reach = A.arts.portReach(art);
          V.art(2);
          const mode = p.mode;
          V.run(0.8);
          return { level, reach, mode, moved: +Math.hypot(p.pos.x - at.x, p.pos.z - at.z).toFixed(2), spent: s0 - V.stamina(), asked: G.folk.talking() };
        };
        const row = art.does.find((d) => d.kind === 'port');
        const out = { none: from(row.from - 1), first: from(row.from), next: from(row.from + 1), last: from(was) };
        st.stats.inf.level = was;
        V.tidy();
        return out;
      });
      console.log('the shadow step, by Influence:', JSON.stringify(steps));
      want(steps.none.reach === 0 && steps.none.mode === 'normal' && steps.none.moved < 0.05 && steps.none.spent === 0, `at ${VIRTUE.inf} ${port.from - 1} the Shadow Step carried him somewhere: ${JSON.stringify(steps.none)}`);
      want((await toasts()).includes(SAYS.weak(step)), `he is not told the Shadow Step wants ${VIRTUE.inf} ${port.from} (${await toasts()})`);
      want(steps.first.reach === port.dist && steps.first.mode === 'art' && Math.abs(steps.first.moved - port.dist) < 0.3 && steps.first.spent === step.cost, `at ${VIRTUE.inf} ${port.from} the Shadow Step should carry him ${port.dist} paces: ${JSON.stringify(steps.first)}`);
      want(steps.next.reach === port.dist + port.more && Math.abs(steps.next.moved - (port.dist + port.more)) < 0.3, `a level on, ${port.more} paces more: ${JSON.stringify(steps.next)}`);
      const reach = port.dist + port.more * (levels.inf - port.from);
      want(steps.last.reach === reach && steps.last.moved > steps.next.moved + 1 && steps.last.moved <= reach + 0.3 && !steps.last.asked, `at ${VIRTUE.inf} ${levels.inf}, on his feet, he should step up to ${reach} paces ahead and be asked nothing: ${JSON.stringify(steps.last)}`);

      // …and at that last reach, CROUCHED as he steps (the real keys: C held, then 2), he is asked where — the
      // places he has stood in and no others, a step ahead, or nowhere
      await g(() => {
        window.__v5.stand([0, -5.2], [0, 8]);
        window.__v5.run(2.4); // (standing in the grove a moment: it is a place he has been, from now)
      });
      const shadow = async (choice) => {
        await g(() => window.__v5.stand([0, -5.2], [0, 8]));
        await frames(2);
        const been = await g(() => window.__game.getState().training.been ?? []);
        await page.keyboard.down('KeyC');
        const low = await until(() => window.__game.player.crouching, null, 8000);
        await page.keyboard.press('Digit2');
        await page.keyboard.up('KeyC');
        want(low, 'C did not crouch him');
        want(await until(() => window.__game.folk.talking(), null, 15000), `crouched at ${VIRTUE.inf} ${levels.inf}, the Shadow Step asked him nothing`);
        const said = await talk(byWords(choice));
        want(await free(), 'the keys never came back after the Shadow Step’s question');
        const at = await g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, home: { x: window.__game.wakeSpot.x, z: window.__game.wakeSpot.z }, from: window.__v5.glade(0, -5.2) }));
        return { been, asked: said.find((l) => l.text === SHADOW_ASK), fromHome: Math.hypot(at.x - at.home.x, at.z - at.home.z), moved: Math.hypot(at.x - at.from.x, at.z - at.from.z) };
      };
      const home = await shadow(PLACE_NAME.home);
      console.log('the shadow step, crouched:', JSON.stringify(home));
      want(['home', 'basilia', 'oswin'].every((id) => home.been.includes(id)), `the places he has stood in: ${home.been}`);
      want(home.asked?.who === '' && home.asked.replies?.join(' | ') === [...home.been.map((id) => PLACE_NAME[id]), SHADOW_AHEAD(reach), SHADOW_STAY].join(' | '), `asked where, he is offered [${home.asked?.replies}]: not the places he has stood in (${home.been}), ${reach} paces ahead, or nowhere`);
      want(!home.asked?.replies?.some((r) => Object.entries(PLACE_NAME).some(([id, name]) => r === name && !home.been.includes(id))), `a place he has never stood in is offered him: ${home.asked?.replies}`);
      want(home.fromHome < 1.5, `“${PLACE_NAME.home}” chosen, he stands ${home.fromHome.toFixed(1)} paces from his own door`);
      const ahead = await shadow(SHADOW_AHEAD(reach));
      want(ahead.moved > port.dist && ahead.moved <= reach + 0.3, `“${SHADOW_AHEAD(reach)}” chosen, he stepped ${ahead.moved.toFixed(1)} paces`);
      const stay = await shadow(SHADOW_STAY);
      want(stay.moved < 0.3, `“${SHADOW_STAY}” chosen, he moved ${stay.moved.toFixed(1)} paces`);

      // the Hush: a wolf well within its notice does not notice him, one he all but touches does; a blow ends it
      const who = '(m) => (m === null ? null : m === \'player\' ? \'him\' : \'another\')';
      const hush = await g((who) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        const C = G.CONFIG;
        const whom = eval(who);
        const row = A.rules.artById('hush').does.find((d) => d.kind === 'hush');
        const out = { row };
        V.stand([0, 2], [0, 8]);
        const s0 = V.stamina();
        V.art(3);
        V.run(0.8);
        out.spent = s0 - V.stamina();
        const w = V.foe('wolf', 0, 2 + C.foes.wolf.notice * 0.6);
        V.run(1.2);
        out.far = { mark: whom(w.mark), hushed: p.hushed, silent: p.silent, left: A.arts.lasts().hush };
        const close = V.glade(0, 2 + C.foes.wolf.notice * row.hear * 0.6);
        w.x = close.x;
        w.z = close.z;
        V.run(0.3);
        out.close = whom(w.mark);
        V.tidy();
        V.stand([0, 2], [0, 8]);
        const lying = V.foe('wolf', 0, 3.3, { sleep: 30 });
        V.art(3);
        V.run(1);
        out.before = { hushed: p.hushed, silent: p.silent };
        V.F();
        V.run(0.9);
        out.blow = { hushed: p.hushed, silent: p.silent, left: A.arts.lasts().hush, hurt: lying.max - lying.hp };
        V.tidy();
        return out;
      }, who);
      console.log('the hush:', JSON.stringify(hush));
      want(hush.spent === artById('hush').cost && hush.far.hushed === hush.row.hear && hush.far.silent && hush.far.left > hush.row.dur - 3, `the Hush is not on him: ${JSON.stringify(hush)}`);
      want(hush.far.mark === null, `hushed, a wolf at six tenths of its notice noticed ${hush.far.mark}`);
      want(hush.close === 'him', `a wolf within ${hush.row.hear} of its notice did not notice him, hushed or not (${hush.close})`);
      want(hush.before.silent && hush.blow.hurt > 0 && hush.blow.hushed === 0 && !hush.blow.silent && hush.blow.left === 0, `a blow did not end the Hush: ${JSON.stringify(hush.blow)}`);
      want((await toasts()).includes(SAYS.heard), 'he is not told his blow was heard');

      // minds: none before him (refused); a senseless wolf's read, and weighed against his own XP; Elder
      // Oswin's heard, and spoken into from across his glade — and never taken
      const minds = await g(([oswin]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const tryKey = (n) => {
          const s0 = V.stamina();
          V.art(n);
          const mode = p.mode;
          V.run(0.6);
          return { mode, spent: s0 - V.stamina(), called: V.called() };
        };
        const out = {};
        V.stand([0, 2], [0, 8]);
        out.why = A.arts.refusal(R.artById('readmind'));
        out.none = tryKey(4);
        V.stand([0, 2], [0, 8]);
        V.foe('wolf', 0, 9, { sleep: 30 });
        out.beast = tryKey(4);
        V.tidy();
        V.put(oswin.at.x, oswin.at.z, oswin.spot.x, oswin.spot.z);
        out.master = tryKey(4);
        const far = V.glade(1.5, 6);
        V.put(far.x, far.z, oswin.spot.x, oswin.spot.z);
        out.spoken = tryKey(1);
        R.setKey(6, 'dominate');
        V.put(oswin.at.x, oswin.at.z, oswin.spot.x, oswin.spot.z);
        out.takenWhy = A.arts.refusal(R.artById('dominate'));
        out.taken = tryKey(6);
        R.setKey(6, 'doubles');
        V.tidy();
        return out;
      }, [W.oswin]);
      console.log('minds:', JSON.stringify(minds));
      want(minds.why === 'nomind' && minds.none.mode === 'normal' && minds.none.spent === 0, `with no mind before him Read Mind was not refused: ${JSON.stringify(minds.none)} (${minds.why})`);
      want((await toasts()).includes(SAYS.nomind), 'he is not told there is no mind there to reach');
      want(minds.beast.mode === 'art' && minds.beast.spent === artById('readmind').cost, `Read Mind at a wolf: ${JSON.stringify(minds.beast)}`);
      want(minds.beast.called?.who === cap(`the ${KIND_NAME.wolf}`) && minds.beast.called.text === SENSELESS('wolf') && minds.beast.called.aside === weigh('wolf', mine), `a senseless wolf's mind, read: ${JSON.stringify(minds.beast.called)}, not “${SENSELESS('wolf')}” / “${weigh('wolf', mine)}”`);
      want(minds.master.called?.who === masterWho('oswin') && minds.master.called.text === MASTER_MIND.oswin && minds.master.called.aside === MIND_HEARD, `Elder Oswin's mind, read: ${JSON.stringify(minds.master.called)}`);
      const answer = masterAnswer('oswin', levels, Object.fromEntries(dragicArts.map((id) => [id, true])));
      want(minds.spoken.mode === 'art' && minds.spoken.spent === artById('mindspeech').cost && minds.spoken.called?.who === masterWho('oswin') && minds.spoken.called.text === answer && minds.spoken.called.aside === MIND_SPOKEN, `Elder Oswin's answer, mind to mind: ${JSON.stringify(minds.spoken)}, not “${answer}”`);
      want(minds.takenWhy === 'nomind' && minds.taken.mode === 'normal' && minds.taken.spent === 0, `Dominion took hold of a master's mind, or tried: ${JSON.stringify(minds.taken)} (${minds.takenWhy})`);

      // the Unseen Hand: its stones, each at its own number, at a great boar lying senseless — and False Selves:
      // they walk off, a wolf beside one hunts IT and its bite ends the illusion, and in their time they are gone
      const hand = await g((who) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const whom = eval(who);
        const out = {};
        const hurl = R.artById('grasp').does.find((d) => d.kind === 'hurl');
        V.stand([0, 2], [0, 8]);
        const boar = V.foe('boar', 0, 9, { band: 'beast', sleep: 30 });
        let s0 = V.stamina();
        V.art(5);
        V.run(2.5);
        out.grasp = { count: hurl.count, each: hurl.bolt.dmg, took: boar.max - boar.hp, spent: s0 - V.stamina(), bolts: A.arts.state().bolts };
        V.tidy();
        const D = R.artById('doubles').does.find((d) => d.kind === 'decoy');
        V.stand([0, 2], [0, 8]);
        const me = { x: p.pos.x, z: p.pos.z };
        s0 = V.stamina();
        V.art(6);
        V.run(2.2);
        const lures = A.foes.lures();
        out.doubles = { count: D.count, dur: D.dur, spent: s0 - V.stamina(), lures: lures.length, on: A.arts.lasts().doubles, away: lures.map((l) => +Math.hypot(l.x - me.x, l.z - me.z).toFixed(2)) };
        const l0 = lures[0];
        if (l0) {
          const hunter = A.foes.spawn('wolf', l0.x + 1.6, l0.z, { home: { x: l0.x, z: l0.z, r: 1 }, band: 'pack' });
          V.run(0.4);
          out.hunts = hunter.mark === l0 ? 'the false self' : whom(hunter.mark);
          V.run(4);
          out.popped = { hp: l0.hp, left: A.foes.lures().length };
          A.foes.clear();
          V.run(D.dur);
          out.gone = { lures: A.foes.lures().length, on: A.arts.lasts().doubles };
        }
        V.tidy();
        return out;
      }, who);
      console.log('the unseen hand, false selves:', JSON.stringify(hand));
      want(hand.grasp.spent === artById('grasp').cost && near(hand.grasp.took, hand.grasp.count * hand.grasp.each * rp, 0.05) && hand.grasp.bolts === 0, `the Unseen Hand: ${JSON.stringify(hand.grasp)} — wanted ${hand.grasp.count} stones of ${hand.grasp.each * rp}`);
      want(hand.doubles.spent === artById('doubles').cost && hand.doubles.lures === hand.doubles.count && hand.doubles.on === hand.doubles.count && hand.doubles.away.every((d) => d > 1.5), `False Selves: ${JSON.stringify(hand.doubles)}`);
      want(hand.hunts === 'the false self' && hand.popped?.hp <= 0 && hand.popped.left === hand.doubles.count - 1, `a wolf beside a false self hunted ${hand.hunts}; after its bite: ${JSON.stringify(hand.popped)}`);
      want(hand.gone?.lures === 0 && hand.gone.on === 0, `after their ${hand.doubles.dur} seconds the false selves are still about: ${JSON.stringify(hand.gone)}`);

      // the Aura Blast and Dominion — his XP against theirs: wolves (a mind of little XP) drop senseless, and one
      // is his for a while; the bandits' chief (a mind of nearly his own XP) stands, and throws him out
      const wills = await g((who) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const whom = eval(who);
        const out = {};
        R.setKey(1, 'aura');
        R.setKey(2, 'dominate');
        const blast = R.artById('aura').does.find((d) => d.under !== undefined);
        V.stand([0, 2], [0, 8]);
        const weak = [V.foe('wolf', -2, 5), V.foe('wolf', 2, 5)];
        const strong = V.foe('chief', 0, 7, { band: 'camp' });
        V.run(0.3);
        let s0 = V.stamina();
        V.art(1);
        V.run(0.6);
        out.aura = { spent: s0 - V.stamina(), sleep: blast.sleep, under: blast.under, weak: weak.map((f) => +f.sleep.toFixed(2)), strong: strong.sleep };
        const lay = weak.map((f) => ({ x: f.x, z: f.z }));
        A.foes.remove(strong);
        V.run(blast.sleep - 1.5);
        out.lying = weak.map((f, i) => ({ sleep: +f.sleep.toFixed(2), mark: whom(f.mark), moved: +Math.hypot(f.x - lay[i].x, f.z - lay[i].z).toFixed(2) }));
        V.run(2.5);
        out.woke = weak.map((f) => f.sleep);
        V.tidy();
        const hold = R.artById('dominate').does.find((d) => d.kind === 'thrall');
        V.stand([0, 2], [0, 8]);
        const taken = V.foe('wolf', 0, 8, { sleep: 1.2 });
        const other = V.foe('wolf', 3, 9, { sleep: 1.2 });
        s0 = V.stamina();
        V.art(2);
        V.run(0.7);
        out.taken = { spent: s0 - V.stamina(), dur: hold.dur, under: hold.under, side: taken.side, own: taken.own, charm: +taken.charm.toFixed(2), band: A.foes.alive('pack').length, targets: A.foes.targets().length };
        V.run(3);
        out.fights = other.mark === taken || taken.mark === other;
        V.tidy();
        V.stand([0, 2], [0, 8]);
        const chief = V.foe('chief', 0, 9, { band: 'camp' });
        V.art(2);
        V.run(0.7);
        out.resists = { side: chief.side, charm: chief.charm, mark: whom(chief.mark) };
        V.tidy();
        return out;
      }, who);
      console.log('the aura blast, dominion:', JSON.stringify(wills));
      want(C.minds.wolf < mine * wills.aura.under && C.minds.chief >= mine * wills.aura.under && C.minds.wolf < mine * wills.taken.under && C.minds.chief >= mine * wills.taken.under, `his ${mine} XP is not between a wolf's ${C.minds.wolf} and the chief's ${C.minds.chief} as this check wants`);
      want(wills.aura.spent === artById('aura').cost && wills.aura.weak.every((s) => s > wills.aura.sleep - 1) && wills.aura.strong === 0, `the Aura Blast: the wolves should drop for ${wills.aura.sleep} seconds and the chief stand: ${JSON.stringify(wills.aura)}`);
      want((await toasts()).includes(SAYS.aura(2, 1)), `he is not told “${SAYS.aura(2, 1)}” (${await toasts()})`);
      want(wills.lying.every((f) => f.sleep > 0 && f.mark === null && f.moved < 0.3) && wills.woke.every((s) => s === 0), `senseless, the wolves should lie where they fell, and wake in their time: ${JSON.stringify(wills.lying)}, then ${wills.woke}`);
      want(wills.taken.spent === artById('dominate').cost && wills.taken.side === 'ally' && wills.taken.own === 'foe' && wills.taken.charm > wills.taken.dur - 1.5, `Dominion did not take the wolf he looked at: ${JSON.stringify(wills.taken)}`);
      want(wills.taken.band === 2 && wills.taken.targets === 1 && wills.fights, `the wolf he holds is not still one of its band, no target of his, and at its fellow's throat: ${JSON.stringify(wills.taken)}, ${wills.fights}`);
      want((await toasts()).includes(SAYS.taken('wolf', wills.taken.dur)), `he is not told “${SAYS.taken('wolf', wills.taken.dur)}”`);
      want(wills.resists.side === 'foe' && wills.resists.charm === 0 && wills.resists.mark === 'him', `the bandits' chief did not throw him out and come for him: ${JSON.stringify(wills.resists)}`);
      want((await toasts()).includes(SAYS.resists('chief', mine)), `he is not told “${SAYS.resists('chief', mine)}” (${await toasts()})`);

      // Shape Shift, Flight and the Body Switch: each begun by its key and ended by the SAME key, its wait
      // beginning as it ends; no other art while it is on him
      const shapes = await g((who) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const whom = eval(who);
        const tile = (n) => {
          const b = A.arts.bar()[n - 1];
          return `${b.art?.id}:${b.state}`;
        };
        const gathering = (id) => A.arts.state().cooling[id] ?? 0;
        const other = () => {
          const s0 = V.stamina();
          V.art(1); // (the Aura Blast)
          return { mode: p.mode, spent: s0 - V.stamina(), why: A.arts.refusal(R.artById('aura')) };
        };
        const out = {};
        R.setKey(3, 'shapeshift');
        R.setKey(4, 'flight');
        R.setKey(5, 'bodyswitch');
        // a wolf's shape (he looks at no creature): its kind let him pass
        const sh = R.artById('shapeshift');
        V.stand([0, 2], [0, 8]);
        let s0 = V.stamina();
        V.art(3);
        V.run(1);
        out.shape = { spent: s0 - V.stamina(), cost: sh.cost, shaped: p.shaped, kin: p.kin, swift: p.swift, on: A.arts.lasts().shape, tile: tile(3), waits: gathering('shapeshift') };
        const w = V.foe('wolf', 0, 5);
        V.run(1.5);
        out.shape.passes = whom(w.mark);
        out.shape.other = other();
        V.art(3);
        out.shape.back = { shaped: p.shaped, kin: p.kin, swift: p.swift, on: A.arts.lasts().shape, waits: gathering('shapeshift'), cooldown: sh.cooldown, tile: tile(3) };
        V.tidy();
        // in the air, out of every reach
        const fl = R.artById('flight');
        const fly = fl.does.find((d) => d.kind === 'fly');
        V.stand([0, 2], [0, 8]);
        s0 = V.stamina();
        V.art(4);
        V.run(3);
        const hp = p.hp;
        p.takeDamage(5, p.pos.x, p.pos.z + 1);
        out.flight = { spent: s0 - V.stamina(), cost: fl.cost, height: fly.height, up: +(p.pos.y - p.groundAt(p.pos.x, p.pos.z, p.pos.y)).toFixed(2), airborne: p.airborne, aloft: !!p.aloft, on: !!A.arts.lasts().flight, tile: tile(4), untouched: p.hp === hp, waits: gathering('flight') };
        out.flight.other = other();
        out.flight.step = A.arts.refusal(R.artById('shadowstep'));
        V.art(4);
        out.flight.ended = { on: !!A.arts.lasts().flight, aloft: !!p.aloft, waits: gathering('flight'), cooldown: fl.cooldown };
        V.run(2.5);
        out.flight.down = { airborne: p.airborne, up: +(p.pos.y - p.groundAt(p.pos.x, p.pos.z, p.pos.y)).toFixed(2) };
        V.tidy();
        // in a wolf's body, his own left standing where he was
        const sw = R.artById('bodyswitch');
        const swap = sw.does.find((d) => d.kind === 'swap');
        V.stand([0, 2], [0, 8]);
        const body = V.foe('wolf', 0, 9, { sleep: 1.2 });
        const fellow = V.foe('wolf', 1.3, 9.6, { sleep: 1.2 });
        const home = { x: p.pos.x, z: p.pos.z };
        const stood = { x: body.x, z: body.z };
        s0 = V.stamina();
        V.art(5);
        V.run(0.9);
        out.swap = { spent: s0 - V.stamina(), cost: sw.cost, dur: swap.dur, worn: body.worn, shaped: p.shaped, unseen: p.unseen, off: +Math.hypot(p.pos.x - stood.x, p.pos.z - stood.z).toFixed(2), on: A.arts.lasts().swap, tile: tile(5), aimed: A.foes.targets().some((t) => t.foe === body), waits: gathering('bodyswitch') };
        V.run(1.5);
        out.swap.fellow = whom(fellow.mark);
        out.swap.other = other();
        V.art(5);
        out.swap.back = { worn: body.worn, shaped: p.shaped, unseen: p.unseen, off: +Math.hypot(p.pos.x - home.x, p.pos.z - home.z).toFixed(2), on: A.arts.lasts().swap, waits: gathering('bodyswitch'), cooldown: sw.cooldown };
        V.tidy();
        // …and the bandits' chief's body is not his to take
        V.stand([0, 2], [0, 8]);
        const chief = V.foe('chief', 0, 9, { band: 'camp', sleep: 1.2 });
        V.art(5);
        V.run(0.9);
        out.chief = { worn: chief.worn, shaped: p.shaped, on: A.arts.lasts().swap };
        V.tidy();
        return out;
      }, who);
      console.log('shape shift, flight, the body switch:', JSON.stringify(shapes));
      const told = await toasts();
      {
        const s = shapes.shape;
        want(s.spent === s.cost && s.shaped && s.kin === 'wolf' && s.on?.kind === 'wolf' && s.swift > 1 && s.tile === 'shapeshift:on' && s.waits === 0, `Shape Shift did not put a wolf's shape on him: ${JSON.stringify(s)}`);
        want(told.includes(SAYS.shaped('wolf')), `he is not told “${SAYS.shaped('wolf')}”`);
        want(s.passes === null, `in a wolf's shape, a wolf three paces off noticed ${s.passes}`);
        want(s.other.mode === 'normal' && s.other.spent === 0 && s.other.why === 'shape' && told.includes(SAYS.shape), `another art in a wolf's shape: ${JSON.stringify(s.other)}`);
        want(!s.back.shaped && s.back.kin === null && s.back.on === null && s.back.swift === 1 && near(s.back.waits, s.back.cooldown) && s.back.tile === 'shapeshift:wait', `the same key did not turn him back, its wait beginning then: ${JSON.stringify(s.back)}`);
      }
      {
        const f = shapes.flight;
        want(f.spent === f.cost && f.airborne && f.aloft && f.on && Math.abs(f.up - f.height) < 0.4 && f.tile === 'flight:on' && f.waits === 0, `Flight did not lift him ${f.height} paces: ${JSON.stringify(f)}`);
        want(f.untouched, 'a blow reached him in the air');
        want(f.other.spent === 0 && f.other.why === 'aloft' && told.includes(SAYS.aloft), `another art from the air: ${JSON.stringify(f.other)}`);
        want(f.step === '', `a Shadow Step may not be begun in the air (${f.step})`);
        want(!f.ended.on && !f.ended.aloft && near(f.ended.waits, f.ended.cooldown) && !f.down.airborne && f.down.up < 0.1, `the same key did not set him down, its wait beginning then: ${JSON.stringify(f.ended)}, ${JSON.stringify(f.down)}`);
      }
      {
        const b = shapes.swap;
        want(b.spent === b.cost && b.worn && b.shaped && b.unseen && b.off < 0.8 && b.on?.kind === 'wolf' && b.tile === 'bodyswitch:on' && !b.aimed && b.waits === 0, `the Body Switch did not put him in the wolf's body, where it stood: ${JSON.stringify(b)}`);
        want(told.includes(SAYS.worn('wolf', b.dur)), `he is not told “${SAYS.worn('wolf', b.dur)}”`);
        want(b.fellow === null, `in a wolf's body, its fellow noticed ${b.fellow}`);
        want(b.other.mode === 'normal' && b.other.spent === 0 && b.other.why === 'shape', `another art in a wolf's body: ${JSON.stringify(b.other)}`);
        want(!b.back.worn && !b.back.shaped && !b.back.unseen && b.back.off < 0.6 && b.back.on === null && near(b.back.waits, b.back.cooldown) && told.includes(SAYS.back), `the same key did not bring him back to his own body, where he left it: ${JSON.stringify(b.back)}`);
        want(!shapes.chief.worn && !shapes.chief.shaped && shapes.chief.on === null, `he is in the bandits' chief's body: ${JSON.stringify(shapes.chief)}`);
      }
      // under a roof (Lady Basilia's hall, at her bench) there is no sky to rise into: Flight is refused, in words
      const roof = await g(([b]) => {
        const G = window.__game;
        const V = window.__v5;
        const p = G.player;
        V.put(b.x, b.z, b.x + Math.sin(b.facing), b.z + Math.cos(b.facing), b.y + 0.5);
        const s0 = V.stamina();
        V.art(4);
        const mode = p.mode;
        V.run(0.4);
        return { room: G.insides.roomAt(p.pos.x, p.pos.y, p.pos.z)?.id ?? null, mode, spent: s0 - V.stamina(), why: G.ascent.arts.refusal(G.ascent.rules.artById('flight')), airborne: p.airborne };
      }, [W.basilia.bench]);
      want(roof.room !== null && roof.mode === 'normal' && roof.spent === 0 && roof.why === 'roof' && !roof.airborne, `Flight under Lady Basilia's roof: ${JSON.stringify(roof)}`);
      want((await toasts()).includes(SAYS.roof), `he is not told “${SAYS.roof}”`);
      // seen: a wolf's shape, in the grove
      await g(() => {
        const V = window.__v5;
        V.stand([0, 2], [0, 8]);
        V.art(3);
        V.run(1.2);
        window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 0.9, 0.2, 4.6);
      });
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-paths-dragic.png' });
      await g(() => window.__v5.tidy());
    }

    // 7) a Knight meric of Elder Oswin's, Mindfulness 18: the heaviest coat there is, and half as much health
    // again as any other man — and each of his six arts once, in the Elder's own glade: wounds closed (his own
    // and a friend's), vines that hold, the thorn that runs through what is held, the grove, the wood's wrath;
    // and each of the four elements of the grove taken into his body, worn, and let out again by the same key
    const mericLevels = [3, 3, 3, 3, 18];
    const mericArts = artsOf('meric').map((a) => a.id);
    await load(seed({ rank: 'Knight', levels: mericLevels, training: train('oswin', 'meric', mericArts), met: { oswin: true } }));
    W = await where();
    {
      // (his keys as the save has them: 1 Mending, 2 Binding Vines, 3 Absorb, 4 Thorn Spear, 5 Living Grove, 6 Wrath of the Wood)
      const key = Object.fromEntries(mericArts.map((id, i) => [id, i + 1]));
      const m0 = await g(() => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        const loaded = { hp: p.hp, max: p.maxHp };
        V.stand([0, 2], [0, 8]); // (set on his feet whole: all the health a Meric can hold)
        const out = { loaded, armor: p.armor, worn: A.armor.worn(), max: p.maxHp, hp: p.hp, line: document.getElementById('hud-path').textContent, keys: A.arts.bar().map((b) => `${b.art?.id}:${b.state}`).join() };
        p.takeDamage(10, p.pos.x, p.pos.z + 1);
        out.blow = p.maxHp - p.hp;
        V.tidy();
        return out;
      });
      console.log('knight meric:', JSON.stringify(m0));
      want(m0.armor === C.paths.armor.meric[1] && m0.worn.path === 'meric' && m0.worn.tier === 1 && m0.line === PATHS.meric.name, `a Knight meric's outfit and title: ${JSON.stringify(m0)}`);
      want(m0.max === C.player.maxHp * C.paths.health.meric && m0.hp === m0.max, `a Meric's health is ${m0.hp} of ${m0.max}, not ${C.paths.health.meric} of a man's ${C.player.maxHp}`);
      want(near(m0.blow, 10 * (1 - C.paths.armor.meric[1])) && m0.blow < 10 * (1 - C.paths.armor.sword[1]), `a blow of 10 took ${m0.blow} from a Knight meric: less than from any other Knight, a swordsman's ${10 * (1 - C.paths.armor.sword[1])} too`);
      want(m0.keys === mericArts.map((id) => `${id}:ready`).join(), `his art bar reads ${m0.keys}`);

      // Mending: his own wound closed by its own number (a Knight's, and Mindfulness), a friend's beside him by
      // the same — not a foe's — and never past what he can hold
      const mend = await g(() => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const art = R.artById('mend');
        const heal = art.does.find((d) => d.kind === 'heal');
        const out = { heals: heal.amount * G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric'), cost: art.cost, cooldown: art.cooldown };
        V.stand([0, 2], [0, 8]);
        const friend = V.foe('militia', 1.8, 2.6, { band: 'friends', side: 'ally', stun: 9 }); // (dazed: he stands where he is)
        friend.hp = 5;
        const wolf = V.foe('wolf', -1.8, 2.6, { sleep: 30 });
        wolf.hp = 3;
        V.hurt(24);
        const hp0 = p.hp;
        const s0 = V.stamina();
        V.art(1);
        out.mode = p.mode;
        out.wait = A.arts.state().cooling.mend ?? 0;
        V.run(1);
        out.first = { from: hp0, mended: p.hp - hp0, spent: s0 - V.stamina(), friend: friend.hp - 5, wolf: wolf.hp - 3 };
        A.arts.readyAll();
        V.art(1);
        V.run(1);
        out.second = { hp: p.hp, max: p.maxHp };
        V.tidy();
        return out;
      });
      console.log('mending:', JSON.stringify(mend));
      want(mend.mode === 'art' && near(mend.first.mended, mend.heals) && mend.first.spent === mend.cost && near(mend.wait, mend.cooldown), `Mending closed ${mend.first.mended} of his wound (its own ${mend.heals}) for ${mend.first.spent} stamina, ready again in ${mend.wait}`);
      want(near(mend.first.friend, mend.heals) && mend.first.wolf === 0, `Mending closed ${mend.first.friend} of a friend's wound beside him (its own ${mend.heals}), and ${mend.first.wolf} of a wolf's`);
      want(mend.second.hp === mend.second.max, `mended twice, he holds ${mend.second.hp} of ${mend.second.max}`);

      // Binding Vines: the seed thrown at a bandit, who is held where the vines came up for as long as they hold
      // — he means to come at him, and cannot — and comes on when they let go
      const vines = await g(([k]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const art = R.artById('vines');
        const B = art.does[0].burst;
        const rp = G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric');
        const out = { root: B.root, dmg: B.dmg * rp, cost: art.cost };
        V.stand([0, -2], [0, 8]);
        const man = V.foe('bandit', 0, 5, { stun: 2 }); // (dazed a moment: the seed finds him standing)
        const s0 = V.stamina();
        V.art(k);
        out.mode = G.player.mode;
        V.run(1.2);
        const at = { x: man.x, z: man.z };
        const off = () => +Math.hypot(man.x - at.x, man.z - at.z).toFixed(2);
        out.caught = { spent: s0 - V.stamina(), took: man.max - man.hp, root: man.root, held: man.target.held, lying: A.arts.state().lingers };
        V.run(3);
        out.holding = { root: man.root, held: man.target.held, after: man.mark === 'player' ? 'him' : man.mark, moved: off() };
        V.run(2.6);
        out.loose = { root: man.root, held: man.target.held, moved: off(), lying: A.arts.state().lingers };
        V.tidy();
        return out;
      }, [key.vines]);
      console.log('binding vines:', JSON.stringify(vines));
      want(vines.mode === 'art' && vines.caught.spent === vines.cost && near(vines.caught.took, vines.dmg) && vines.caught.root > vines.root - 1.2 && vines.caught.held && vines.caught.lying === 1, `Binding Vines did not catch the bandit: ${JSON.stringify(vines)}`);
      want(vines.holding.root > 0 && vines.holding.held && vines.holding.after === 'him' && vines.holding.moved < 0.2, `held in the vines, the bandit who means to come at him moved ${vines.holding.moved} paces: ${JSON.stringify(vines.holding)}`);
      want(vines.loose.root === 0 && !vines.loose.held && vines.loose.moved > 1 && vines.loose.lying === 0, `the vines' ${vines.root} seconds over, the bandit is not loose and coming on: ${JSON.stringify(vines.loose)}`);

      // the Thorn Spear: a bandit on his feet (dazed, but held by nothing) is wounded by it; held fast in the
      // vines, he is run through; a great boar lying senseless is only wounded
      const thorn = await g(([kThorn, kVines]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const art = R.artById('thorn');
        const spike = art.does.find((d) => d.kind === 'spike');
        const rp = G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric');
        const out = { dmg: spike.dmg * rp, cost: art.cost };
        V.stand([0, -2], [0, 8]);
        const man = V.foe('bandit', 0, 5, { stun: 9 });
        const s0 = V.stamina();
        V.art(kThorn);
        V.run(0.8);
        out.free = { held: man.target.held, took: man.max - man.hp, alive: man.hp > 0, spent: s0 - V.stamina() };
        V.art(kVines);
        V.run(1.2);
        out.bound = { held: man.target.held, hp: man.hp };
        A.arts.readyAll();
        V.art(kThorn);
        V.run(0.8);
        out.through = { hp: man.hp, state: man.state };
        V.tidy();
        V.stand([0, -2], [0, 8]);
        const boar = V.foe('boar', 0, 5, { band: 'beast', sleep: 30 });
        V.art(kThorn);
        V.run(0.8);
        out.great = { held: boar.target.held, took: boar.max - boar.hp, alive: boar.hp > 0, max: boar.max };
        V.tidy();
        return out;
      }, [key.thorn, key.vines]);
      console.log('the thorn spear:', JSON.stringify(thorn));
      want(!thorn.free.held && near(thorn.free.took, thorn.dmg) && thorn.free.alive && thorn.free.spent === thorn.cost, `the Thorn Spear at a bandit held by nothing: ${JSON.stringify(thorn.free)} — wanted a wound of ${thorn.dmg}`);
      want(thorn.bound.held && thorn.bound.hp > thorn.dmg && thorn.through.hp <= 0 && thorn.through.state === 'dead', `held in the vines with ${thorn.bound.hp} health — more than the thorn's own ${thorn.dmg} — the bandit was not run through: ${JSON.stringify(thorn.through)}`);
      want(thorn.great.held && near(thorn.great.took, thorn.dmg) && thorn.great.alive && thorn.great.max > thorn.dmg, `the Thorn Spear at a great boar lying senseless should only wound it by ${thorn.dmg}: ${JSON.stringify(thorn.great)}`);

      // the Living Grove: while he stands in it his wound closes beat by beat; a foe in it is hurt and slowed;
      // and in its time it is gone
      const grove = await g(([k]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const art = R.artById('grove');
        const Z = art.does.find((d) => d.kind === 'zone');
        const rp = G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric');
        const out = { beat: Z.mend * rp * Z.tick, sting: Z.dmg * rp, slow: Z.slow.k, dur: Z.dur, cost: art.cost };
        V.stand([0, 2], [0, 8]);
        const man = V.foe('bandit', 0, 5, { sleep: 30 });
        V.hurt(24);
        const hp0 = p.hp;
        const s0 = V.stamina();
        V.art(k);
        V.run(Z.t + 0.15);
        out.first = { mended: p.hp - hp0, zones: A.arts.state().zones, spent: s0 - V.stamina() };
        V.run(3 * Z.tick);
        out.fourth = { mended: p.hp - hp0, foe: man.max - man.hp, slowed: man.slowK };
        V.run(Z.dur);
        out.over = { zones: A.arts.state().zones, slowed: man.slowK };
        V.tidy();
        return out;
      }, [key.grove]);
      console.log('the living grove:', JSON.stringify(grove));
      want(grove.first.zones === 1 && grove.first.spent === grove.cost && near(grove.first.mended, grove.beat), `the Living Grove's first beat mended ${grove.first.mended}, not ${grove.beat}: ${JSON.stringify(grove.first)}`);
      want(near(grove.fourth.mended, 4 * grove.beat, 0.05) && near(grove.fourth.foe, 4 * grove.sting, 0.05) && grove.fourth.slowed === grove.slow, `four beats of the Living Grove: ${JSON.stringify(grove.fourth)} — wanted ${4 * grove.beat} mended, a foe in it hurt by ${4 * grove.sting} and slowed to ${grove.slow}`);
      want(grove.over.zones === 0 && grove.over.slowed === 1, `after its ${grove.dur} seconds the Living Grove still stands, or still slows: ${JSON.stringify(grove.over)}`);

      // the Wrath of the Wood: every foe about him held fast, and then the thorns under each — the wolves and
      // the bandit run through, the bandits' chief wounded and still held
      const wrath = await g(([k]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const art = R.artById('wrath');
        const [ring, thorns] = art.does;
        const rp = G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric');
        const out = { root: ring.root, ring: ring.dmg * rp, thorn: thorns.dmg * rp, cost: art.cost };
        V.stand([0, 2], [0, 8]);
        const common = [V.foe('wolf', -3, 5, { stun: 2 }), V.foe('wolf', 3, 5, { stun: 2 }), V.foe('bandit', 0, 7, { band: 'camp', stun: 2 })];
        const chief = V.foe('chief', -2, -3, { band: 'camp', stun: 2 }); // (behind him: it reaches all about)
        const s0 = V.stamina();
        V.art(k);
        V.run(ring.t + 0.2);
        out.held = [...common, chief].map((f) => ({ kind: f.kind, root: +f.root.toFixed(2), held: f.target.held, took: f.max - f.hp }));
        V.run(thorns.t - ring.t + 0.4);
        out.spent = s0 - V.stamina();
        out.common = common.map((f) => ({ kind: f.kind, hp: f.hp, state: f.state }));
        out.chief = { took: chief.max - chief.hp, alive: chief.hp > 0, root: chief.root };
        V.tidy();
        return out;
      }, [key.wrath]);
      console.log('the wrath of the wood:', JSON.stringify(wrath));
      want(wrath.held.length === 4 && wrath.held.every((f) => f.held && f.root > wrath.root - 0.5 && near(f.took, wrath.ring)), `the Wrath of the Wood did not hold every foe about him, each hurt by ${wrath.ring}: ${JSON.stringify(wrath.held)}`);
      want(wrath.common.every((f) => f.hp <= 0 && f.state === 'dead'), `held fast, the wolves and the bandit were not run through: ${JSON.stringify(wrath.common)}`);
      want(wrath.chief.alive && near(wrath.chief.took, wrath.ring + wrath.thorn, 0.05) && wrath.chief.root > 0, `the bandits' chief should be wounded by ${wrath.ring + wrath.thorn} and still held: ${JSON.stringify(wrath.chief)}`);
      want(wrath.spent === wrath.cost, `the Wrath of the Wood cost ${wrath.spent} stamina, not ${wrath.cost}`);

      // Absorb: each of the four elements of the grove in turn. He stands a little off it on the glade's side and
      // looks at it; it is in his body (the key's tile says which, and that the key lets it out); it does in him
      // what its row says; and the same key lets it out at a bandit lying senseless before him — struck with the
      // element's own number — its wait beginning then
      want(W.oswin.elements.map((e) => e.kind).sort().join() === 'fire,lightning,water,wood', `the grove's elements: ${W.oswin.elements.map((e) => e.kind)}`);
      const taken = await g(([elements, k]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const art = R.artById('absorb');
        const row = art.does.find((d) => d.kind === 'absorb');
        const rp = G.CONFIG.paths.rankPower[G.getState().rank] * R.pathPower('meric');
        const mid = V.glade(0, 0);
        const gathering = () => A.arts.state().cooling.absorb ?? 0;
        const out = { cost: art.cost, cooldown: art.cooldown, armor: p.armor, each: {} };
        for (const e of elements) {
          const spec = row.elements[e.kind];
          const d = Math.hypot(mid.x - e.x, mid.z - e.z);
          const ux = (mid.x - e.x) / d;
          const uz = (mid.z - e.z) / d;
          const off = (e.r ?? 0) + 2.2;
          V.put(e.x + ux * off, e.z + uz * off, e.x, e.z);
          const o = (out.each[e.kind] = { why: A.arts.refusal(art) });
          let s0 = V.stamina();
          V.art(k);
          o.mode = p.mode;
          V.run(1.1);
          const tile = A.arts.bar()[k - 1];
          o.took = { held: A.arts.lasts().held?.kind ?? null, spent: s0 - V.stamina(), tile: tile.state, holds: tile.holds ?? null, waits: gathering() };
          // what it does in him
          const H = spec.held;
          if (H.guard) {
            const hp = p.hp;
            p.takeDamage(10, p.pos.x, p.pos.z); // (a blow from nowhere: he is not thrown by it)
            o.worn = { guard: p.guard, blow: hp - p.hp, wanted: 10 * (1 - p.armor) * (1 - H.guard) };
          } else if (H.regen) {
            V.hurt(12);
            const hp = p.hp;
            V.run(3);
            o.worn = { closed: p.hp - hp, wanted: H.regen * 3 };
          } else if (H.sear) {
            const close = V.foeAt('bandit', p.pos.x + ux * 1.6, p.pos.z + uz * 1.6, { sleep: 30 });
            V.run(2);
            o.worn = { seared: close.max - close.hp, beat: H.sear * 0.5 * rp };
            A.foes.remove(close);
          } else if (H.swift) {
            o.worn = { swift: p.swift, wanted: H.swift };
          }
          // …and let out: the same key
          const man = V.foeAt('bandit', p.pos.x + ux * 3.5, p.pos.z + uz * 3.5, { sleep: 30 });
          V.set(p.pos.x, p.pos.z, man.x, man.z);
          s0 = V.stamina();
          V.art(k);
          o.outMode = p.mode;
          const t = V.runUntil(() => man.hp < man.max, 1.5);
          o.out = { t, took: man.max - man.hp, dmg: spec.out.dmg * rp, spent: s0 - V.stamina(), held: A.arts.lasts().held, waits: gathering(), guard: p.guard, swift: p.swift, root: man.root, slowed: man.slowK, burning: man.burnDps, dazed: man.stun };
          o.does = { root: spec.out.root ?? 0, slow: spec.out.slow?.k ?? 1, burn: spec.out.burn?.dps ?? 0, stun: spec.out.stun ?? 0 };
          V.tidy();
        }
        return out;
      }, [W.oswin.elements, key.absorb]);
      console.log('absorb, the four elements:', JSON.stringify(taken));
      const tookToasts = await toasts();
      const ELEMENTS = artById('absorb').does.find((d) => d.kind === 'absorb').elements;
      for (const kind of ['wood', 'water', 'fire', 'lightning']) {
        const o = taken.each[kind];
        if (!want(!!o, `the grove has no ${kind} to take in`)) continue;
        want(o.why === '' && o.mode === 'art' && o.took.held === kind && o.took.spent === taken.cost, `Absorb beside the grove's ${kind}: ${JSON.stringify(o.took)} (refused: “${o.why}”, ${o.mode})`);
        want(o.took.tile === 'on' && o.took.holds === kind && o.took.waits === 0, `with ${kind} in his body the key's tile reads ${o.took.tile} (holding ${o.took.holds}), its wait ${o.took.waits}: not on, the ${kind} named, no wait begun`);
        want(tookToasts.includes(SAYS.took[kind]), `he is not told “${SAYS.took[kind]}”`);
        if (kind === 'wood') want(o.worn.guard === ELEMENTS.wood.held.guard && near(o.worn.blow, o.worn.wanted), `wood in his body: a blow of 10 took ${o.worn.blow}, not ${o.worn.wanted} (his guard ${o.worn.guard}, not ${ELEMENTS.wood.held.guard})`);
        if (kind === 'water') want(Math.abs(o.worn.closed - o.worn.wanted) <= 0.51, `water in his body closed ${o.worn.closed} of a wound in three seconds, not about ${o.worn.wanted}`);
        if (kind === 'fire') {
          const beats = o.worn.seared / o.worn.beat; // (a beat each half second: four in two seconds, give or take the one at either end)
          want(Math.abs(beats - Math.round(beats)) < 0.01 && Math.round(beats) >= 3 && Math.round(beats) <= 5, `fire in his body seared a bandit at his elbow for ${o.worn.seared} in two seconds: not three to five beats of ${o.worn.beat}`);
        }
        if (kind === 'lightning') want(o.worn.swift === o.worn.wanted, `lightning in his body: his pace is ${o.worn.swift} of his own, not ${o.worn.wanted}`);
        want(o.outMode === 'art' && o.out.t > 0 && near(o.out.took, o.out.dmg) && o.out.spent === 0, `the ${kind} let out by the same key: ${JSON.stringify(o.out)} — wanted the bandit struck for ${o.out.dmg}, and no stamina spent`);
        want(o.out.held === null && near(o.out.waits, taken.cooldown, 0.05) && o.out.guard === 0 && o.out.swift === 1, `the ${kind} let out, it is still in him, or Absorb's wait did not begin then: ${JSON.stringify(o.out)}`);
        want(o.out.root >= o.does.root - 0.05 && o.out.slowed <= o.does.slow && o.out.burning >= o.does.burn && o.out.dazed >= o.does.stun - 0.05, `the ${kind} let out did not do to the bandit what its row says (${JSON.stringify(o.does)}): ${JSON.stringify(o.out)}`);
      }
      // …the fire on the village green is as good as the grove's; and where nothing stands near, the key is
      // refused in words, and costs him nothing
      const elsewhere = await g(([k, spots]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        const art = A.rules.artById('absorb');
        const fire = G.layout.LAYOUT.campfire;
        const out = {};
        V.put(fire.x + 2.6, fire.z, fire.x, fire.z);
        V.art(k);
        V.run(1.1);
        out.green = A.arts.lasts().held?.kind ?? null;
        V.tidy();
        out.bare = null;
        for (const s of spots) {
          V.put(s.x, s.z, s.x, s.z + 1, s.y);
          if (A.arts.refusal(art) !== 'nothing') continue;
          const s0 = V.stamina();
          V.art(k);
          const mode = p.mode;
          V.run(0.6);
          out.bare = { mode, spent: s0 - V.stamina(), held: A.arts.lasts().held, waits: A.arts.state().cooling.absorb ?? 0 };
          break;
        }
        V.tidy();
        return out;
      }, [key.absorb, [W.places.yard, W.warin.at, W.basilia.at, W.idonea.at].map((s) => ({ x: s.x, z: s.z, y: s.y + 0.5 }))]);
      console.log('absorb, elsewhere:', JSON.stringify(elsewhere));
      want(elsewhere.green === 'fire', `beside the fire on the village green, Absorb took in ${elsewhere.green}`);
      // …and water that always stands is water wherever it stands: the village well, the goose-wife's pond and
      // the butt by his own wall (as the glue lists them — ascent.js STANDING: a house's water is given in the
      // house's own measures, and carried out into the world's). He is stood by each on the first free ground
      // found round it, beginning on the side away from the house, and looks at it.
      const WATERS = [
        ...LAYOUT.houses.flatMap((h) => {
          const w = HOUSES[h.id]?.water;
          return w ? [{ name: h.id, ...houseToWorld(h, w.u, w.v), r: w.r, from: { x: h.x, z: h.z } }] : [];
        }),
        { name: 'hovel', x: LAYOUT.hovel.x + 1.1, z: LAYOUT.hovel.z + 1.75, r: 0, from: { x: LAYOUT.hovel.x, z: LAYOUT.hovel.z } },
      ];
      want(WATERS.map((w) => w.name).sort().join() === 'goosewife,hovel,wellhouse', `the water that always stands in the village: ${WATERS.map((w) => w.name)}`);
      const waters = await g(([k, waters]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const p = G.player;
        const out = {};
        for (const w of waters) {
          const away = Math.atan2(w.x - w.from.x, w.z - w.from.z);
          let stood = null;
          for (const turn of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
            const x = w.x + Math.sin(away + turn) * (w.r + 2);
            const z = w.z + Math.cos(away + turn) * (w.r + 2);
            V.put(x, z, w.x, w.z);
            V.run(0.3);
            if (Math.hypot(p.pos.x - x, p.pos.z - z) > 0.05) continue; // (shouldered aside: something stands there)
            stood = { x: +x.toFixed(2), z: +z.toFixed(2) };
            break;
          }
          if (!stood) {
            out[w.name] = { stood };
            continue;
          }
          V.put(stood.x, stood.z, w.x, w.z);
          const s0 = V.stamina();
          V.art(k);
          V.run(1.1);
          out[w.name] = { stood, held: A.arts.lasts().held?.kind ?? null, spent: s0 - V.stamina(), holds: A.arts.bar()[k - 1].holds ?? null };
          V.tidy();
        }
        return out;
      }, [key.absorb, WATERS]);
      console.log('absorb, the village’s water:', JSON.stringify(waters));
      for (const w of WATERS) want(waters[w.name]?.stood && waters[w.name].held === 'water' && waters[w.name].holds === 'water' && waters[w.name].spent === taken.cost, `by the water at ${w.name === 'hovel' ? 'the butt by his own wall' : w.name === 'wellhouse' ? 'the village well' : 'the goose-wife’s pond'} (${w.x.toFixed(1)}, ${w.z.toFixed(1)}), Absorb: ${JSON.stringify(waters[w.name])}`);
      want(elsewhere.bare && elsewhere.bare.mode === 'normal' && elsewhere.bare.spent === 0 && elsewhere.bare.held === null && elsewhere.bare.waits === 0, `with nothing near to take in, Absorb should be refused and cost nothing: ${JSON.stringify(elsewhere.bare)}`);
      want((await toasts()).includes(SAYS.nothing), `he is not told “${SAYS.nothing}”`);
      // seen: fire in his body, by the grove's fire ring
      await g(([e, k]) => {
        const V = window.__v5;
        const mid = V.glade(0, 0);
        const d = Math.hypot(mid.x - e.x, mid.z - e.z);
        V.put(e.x + ((mid.x - e.x) / d) * ((e.r ?? 0) + 2.2), e.z + ((mid.z - e.z) / d) * ((e.r ?? 0) + 2.2), e.x, e.z);
        V.art(k);
        V.run(1.1);
        window.__game.orbitCam.setView(window.__game.player.facing + Math.PI - 0.9, 0.2, 4.6);
      }, [W.oswin.elements.find((e) => e.kind === 'fire'), key.absorb]);
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-paths-meric.png' });
      await g(() => window.__v5.tidy());
    }

    // 8) a Squire wizard of Master Gervase's, his stick in his hand and no spellcaster: what was sorcery — the
    // Wild Bolt, the Force Push, the Burning Hands — from his open hand, at the hand's share of its strength;
    // and no arts in a place of peace
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2, 2], training: train('gervase', 'wizard', ['firebolt', 'wild', 'frost', 'push', 'ward', 'flames'], { focus: null, keys: ['wild', 'push', 'flames', 'firebolt', 'frost', 'ward'] }), met: { gervase: true, idonea: true } }));
    {
      const r = await g(([pell]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const H = G.CONFIG.paths.hands;
        const rp = G.CONFIG.paths.rankPower.Squire * R.pathPower('wizard') * H.power;
        const wild = R.artById('wild');
        const out = { hand: A.state().hand, armor: G.player.armor, worn: A.armor.worn() };
        V.putBy(pell, -5, 0);
        let s0 = V.stamina();
        V.art(1);
        const first = A.arts.state().cooling.wild ?? 0;
        V.run(1.4);
        out.wild = { hits: V.taken(), spent: s0 - V.stamina(), cost: wild.cost, dmg: +(wild.does[0].dmg * rp).toFixed(3), first, wait: wild.cooldown * H.cooldown };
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
      console.log('a squire wizard, bare-handed:', JSON.stringify(r));

      want(r.hand === null, `he has something in his casting hand (${r.hand})`);
      want(r.armor === C.paths.armor.wizard[0] && r.worn.path === 'wizard', `a Squire wizard's outfit: ${r.armor}`);
      want(r.wild.hits.length === 1 && near(r.wild.hits[0][1], r.wild.dmg) && r.wild.spent === r.wild.cost && near(r.wild.first, r.wild.wait), `the Wild Bolt from a Squire's bare hand: ${JSON.stringify(r.wild)}`);
      want(r.push.hits.length === 1 && near(r.push.hits[0][1], r.push.dmg), `the Force Push: ${JSON.stringify(r.push)}`);
      want(r.flames.hits >= 5 && near(r.flames.each[1], r.flames.dmg), `the Burning Hands: ${JSON.stringify(r.flames)}`);
      want(r.swingMode === 'attack' && r.swing.length === 1 && near(r.swing[0][1], r.blow), `his plain swing with his stick: ${r.swingMode}, ${JSON.stringify(r.swing)}, wanted ${r.blow}`);
    }

    // 9) Highstrand, a place of peace. He is set down on a peak (the test world's way: no journey told)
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
      want(there.worn.path === 'wizard', `he lost his outfit on the way to Highstrand (${JSON.stringify(there.worn)})`);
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
    console.log('paths check: each of the five masters chosen, the warning, the title, its outfit and its health, two lessons of two kinds, the keys, X, the bare hand, every path’s arts, the bench');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'character') {
    // The Character page: a second tab of the Esc panel, beside Settings — every hook of it (DESIGN §9, ui.md),
    // before a mentor and after one: the five virtues and all his XP, the five masters, the arts of the five
    // kinds and how each stands, their previews and the keys set there by clicks, the art bar following.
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
          line: text('.ch-who .ch-line'), // (why his title is his)
          vitals: rows('[data-ch-vitals]'),
          health: text('[data-health] b'),
          hooks: ['data-outfit', 'data-blow', 'data-strike'].filter((h) => !!q(`[${h}]`)),
          strikes: all('[data-strike]').map((r) => r.dataset.strike).join(),
          virtuesHead: text('[data-ch-virtues] h2'),
          virtues: all('[data-virtue]').map((v) => `${v.dataset.virtue}:${v.querySelector('.ch-v-level').textContent}${v.classList.contains('mine') ? ':mine' : ''}`),
          // (all the XP he has ever earned, and which arts weigh a mind against it)
          xp: text('[data-ch-xp] b'),
          minds: text('[data-ch-minds]'),
          // (a master's row is his name, his kind and his place, each in its own box: read with a space between)
          masters: all('[data-ch-masters] [data-master]').map((m) => `${m.dataset.master}: ${[...m.children].map((c) => c.textContent.replace(/\s+/g, ' ').trim()).join(' ')}`),
          mastersHead: text('[data-ch-masters] h2'),
          mastersWords: text('[data-ch-masters]'),
          keys: q('[data-ch-keys]') ? all('[data-ch-keys] [data-key-slot]').map((b) => `${b.dataset.keySlot}:${b.dataset.art}${b.querySelector('[data-clear]')?.disabled ? ':shut' : ''}`).join(' ') : null,
          puts: all('[data-put-art]').map((r) => `${r.dataset.putArt}:${r.querySelector('.ch-put-on')?.textContent}:${r.querySelector('[data-put].on')?.dataset.put ?? ''}`),
          arts: all('[data-ch-arts] [data-ch-path] [data-art]').map((a) => `${a.closest('[data-ch-path]').dataset.chPath}/${a.querySelector('.ch-key').textContent}:${a.dataset.art}:${a.dataset.state}`),
          artWords: Object.fromEntries(all('[data-ch-arts] [data-art]').map((a) => [a.dataset.art, a.querySelector('.ch-art-state')?.textContent ?? ''])),
          artsText: text('[data-ch-arts]'),
          artsHead: text('[data-ch-arts] h2'),
          styles: all('[data-ch-arts] button[data-style]').map((b) => b.dataset.style),
          previews: all('[data-ch-arts] [data-art]').filter((a) => a.querySelector('button[data-preview]')?.dataset.preview === a.dataset.art).length,
          // (each kind's heading — how many arts, by which virtue, from which master — and the word under its arts)
          groups: all('[data-ch-arts] [data-ch-path]').map((el) => `${el.dataset.chPath}: ${el.querySelector('h3').textContent.replace(/\s+/g, ' ').trim()}`),
          notes: Object.fromEntries(all('[data-ch-arts] [data-ch-path]').map((el) => [el.dataset.chPath, el.querySelector('p.muted')?.textContent.replace(/\s+/g, ' ').trim() ?? ''])),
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
    // The page's own words for each kind's arts (src/ui/character.js, which wants a browser), typed as it says
    // them — together ("cuts"), and counted ("eleven arts of dark magic"); the numbers are the tables'.
    const KIND = { sword: 'cuts', wizard: 'spells', artificer: 'devices', dragic: 'dark magic', meric: 'healing and growing' };
    const COUNTED = { ...KIND, dragic: 'arts of dark magic', meric: 'arts of healing and growing' };
    const COUNT = { sword: 6, wizard: 12, artificer: 6, dragic: 11, meric: 6 }; // (The Five Virtues: how many each kind has)
    const masterOf = (path) => MASTER_ORDER.find((id) => C.masters[id].path === path);
    const HOW_MANY = inWords(MASTER_ORDER.length); // ("five")
    // a kind's heading over its arts, for a man whose virtue stands at `level`
    const groupOf = (id, level) => `${id}: The ${PATHS[id].name}’s arts ${inWords(artsOf(id).length)} ${COUNTED[id]}, by ${VIRTUE[PATHS[id].virtue]}, taught by ${masterWho(masterOf(id))} — yours is ${level}`;
    // all his XP, as its row says it; and the line under it, naming the arts that weigh a mind against it
    const xpRow = (levels, xp) => `${xpWords(totalXp(levels, xp))} — every point you have ever earned, in all ${inWords(VIRTUES.length)} virtues`;
    const weighers = ARTS.filter((a) => a.does.some((d) => typeof d.under === 'number'));
    const mindsLine = `${listOf(weighers.map((a) => a.name))} weigh a creature’s XP against this number (${listOf([...new Set(weighers.map((a) => `the ${PATHS[a.path].name}’s`))])} arts).`;
    // the word under the dragic's arts and the meric's: nothing in the hand; what lasts, and how it is ended; his XP
    const noteOf = (id, levels) => {
      const lasting = artsOf(id).filter((a) => a.cast.again).map((a) => a.name);
      const ends = !lasting.length ? '' : lasting.length === 1 ? ` ${lasting[0]} lasts a while, and its own key ends it sooner.` : ` ${listOf(lasting)} last a while, and the same key ends each sooner.`;
      const minds = weighers.some((a) => a.path === id) ? ` Where an art speaks of your XP, it means all of it, every virtue together: ${xpWords(totalXp(levels))}.` : '';
      return `None of these needs anything in your hand.${ends}${minds}`;
    };
    // a spell from a bare hand, as the wizard's arts say it of any rank
    const BARE = `or from a bare hand, at any rank (×${C.paths.hands.power}, and ready again in ${pct(C.paths.hands.cooldown)} of the time)`;
    // what every page says of the five kinds, whoever reads it: `levels` [Athleticism, …, Mindfulness]
    const kindsRead = (r, levels, whose) => {
      want(r.virtuesHead === `The ${cap(inWords(VIRTUES.length))} Virtues earned by real deeds`, `${whose}: the virtues' heading reads “${r.virtuesHead}”`);
      want(r.xp === xpRow(levels) && r.minds === mindsLine, `${whose}: all his XP reads “${r.xp}” / “${r.minds}”, not “${xpRow(levels)}” / “${mindsLine}”`);
      want(r.artsHead === 'Fighting Styles' && r.styles.join() === PATH_ORDER.join(), `${whose}: “${r.artsHead}” offers ${r.styles}`);
      want(r.previews === ARTS.length, `${whose}: only ${r.previews} of ${ARTS.length} arts have their own preview`);
      want(r.groups.join(' | ') === PATH_ORDER.map((id) => groupOf(id, levels[VIRTUES.indexOf(PATHS[id].virtue)])).join(' | '), `${whose}: the kinds' headings read “${r.groups.join(' | ')}”`);
      for (const id of PATH_ORDER) want(r.arts.filter((a) => a.startsWith(`${id}/`) && !/\/F:/.test(a)).length === COUNT[id] && artsOf(id).length === COUNT[id], `${whose}: the ${PATHS[id].name}'s arts on the page are not its ${COUNT[id]}`);
      for (const id of ['dragic', 'meric']) want(r.notes[id] === noteOf(id, levels), `${whose}: under the ${PATHS[id].name}'s arts: “${r.notes[id]}”, not “${noteOf(id, levels)}”`);
      want(r.notes.wizard.includes(BARE), `${whose}: the wizard's arts do not say a bare hand casts every spell, at any rank (“${r.notes.wizard}”)`);
    };

    // 1) a peasant (the blank save the suite begins on): two tabs; the five virtues; the five masters, each where
    // he trains, and when he may choose one; no title, no mentor, no keys, no work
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
    want(p.vitals === `Health: ${C.player.maxHp} of ${C.player.maxHp} · Stamina today: 480 of 480 · In hand: The trusty stick — damage 1` && p.hooks.length === 0, `his vitals read “${p.vitals}” (${p.hooks})`);
    want(p.health === `${C.player.maxHp} of ${C.player.maxHp}`, `his health reads “${p.health}”`);
    want(p.virtues.join() === VIRTUES.map((k) => `${k}:level 1`).join() && p.virtues.length === 5, `his virtues read ${p.virtues}`);
    kindsRead(p, [1, 1, 1, 1, 1], 'a peasant');
    want(p.mastersHead === `The ${cap(HOW_MANY)} Masters at the rank of ${C.paths.minRank}` && HOW_MANY === 'five', `the masters' heading reads “${p.mastersHead}”`);
    const rowOf = (id) => {
      const P = PATHS[C.masters[id].path];
      return `${id}: ${masterWho(id)} ${an(P.name)}, of ${VIRTUE[P.virtue]} ${cap(VOICES[id].home)}.`;
    };
    want(p.masters.length === 5 && p.masters.join(' | ') === MASTER_ORDER.map(rowOf).join(' | '), `the ${HOW_MANY} masters read “${p.masters.join(' | ')}”`);
    want(p.mastersWords.includes(`When you are a ${C.paths.minRank} — ${FLOOR.Squire - FLOOR.Peasant} more virtue levels — you choose one of the ${HOW_MANY} masters`), `a peasant is not told when he chooses (“${p.mastersWords}”)`);
    // (each master's own kind, and the five titles a man may come to hold)
    want(p.mastersWords.includes(`Each teaches only their own kind of art — ${PATH_ORDER.map((id) => `${masterWho(masterOf(id))} ${KIND[id]}`).join(', ')} — and will teach it to any squire`) && p.mastersWords.includes(`so you can still learn all ${inWords(PATH_ORDER.length)} kinds`), `the masters' kinds read “${p.mastersWords}”`);
    want(p.mastersWords.includes(`Your title — ${PATH_ORDER.slice(0, -1).map((id) => PATHS[id].name).join(', ')} or ${PATHS[PATH_ORDER.at(-1)].name} — and your outfit follow your strongest virtue`), `the titles read “${p.mastersWords}”`);
    want(p.keys === null, 'a man with no mentor has keys on his page');
    const numbered = p.arts.filter((a) => !/\/F:/.test(a));
    want(numbered.length === 41 && numbered.every((a) => a.endsWith(':mentor')), `before a mentor every one of the 41 arts is a master's to teach a squire: ${numbered.length}, ${numbered.filter((a) => !a.endsWith(':mentor'))}`);
    // (each by its own kind's master, from its own virtue's level: the first and the last of the two new kinds)
    for (const a of [artsOf('dragic')[0], artsOf('dragic').at(-1), artsOf('meric')[0], artsOf('meric').at(-1)])
      want(p.artWords[a.id] === `${CONFIG.paths.minRank} · ${VIRTUE[PATHS[a.path].virtue]} ${a.level}`, `before a mentor ${a.name} reads “${p.artWords[a.id]}”`);
    want(p.arc === null, 'the Ascension is shown to a peasant who has none of it');
    want(!/workshop|underground|knock/i.test(p.page), 'a peasant’s page gives Master Gervase’s workshop away');
    want(p.resume, 'no way back to the game on the Character tab');
    want(p.none || (p.figure?.triangles > 400 && p.figure.worn.path === null && p.figure.weapon), `his figure is not drawn, a peasant with his stick (${JSON.stringify(p.figure)})`);

    // Even before a mentor, he can watch a whole art, replay it and switch styles in mid-clip.
    const preview = async (selector, path, id) => {
      await page.click(`#settings-panel ${selector}`, { button: 'left' });
      want(await until(([path, id]) => {
        const panel = document.querySelector('#settings-panel .ch-figure[data-playback="playing"]');
        const art = document.querySelector('#settings-panel [data-ch-path]:not([hidden]) .ch-art.active');
        return panel?.querySelector('progress').value > 0 && !window.__game.player.isEnabled() &&
          document.querySelector('#settings-panel [data-style][aria-pressed="true"]')?.dataset.style === path &&
          art?.closest('[data-ch-path]').dataset.chPath === path && (!id || art.dataset.art === id) &&
          panel.querySelector('[role="status"]').textContent === art.querySelector('.ch-art-name').textContent;
      }, [path, id], 15000), `clicking ${selector} did not play the ${id ?? path} preview with the game paused`);
    };
    const snapshot = () => g(() => JSON.stringify([localStorage.getItem('crownbound_save'), window.__game.getState(), window.__game.player.hp, window.__game.player.pos]));
    const before = await snapshot();
    await preview('[data-ch-arts] [data-preview="lunge"]', 'sword', 'lunge');
    want(await until(() => document.querySelector('.ch-figure[data-playback="ended"] progress')?.value === 1), 'Lunge never reached the end of its clip');
    await preview('[data-replay]', 'sword', 'lunge');
    await preview('[data-style="wizard"]', 'wizard');
    await page.click('#settings-panel [data-end-preview]');
    want(await g(() => !document.querySelector('.ch-figure[data-playback], .ch-art.active') && window.__game.ascent.figure()?.triangles > 400), 'closing a preview did not return to the portrait');
    want(await snapshot() === before, 'watching previews changed the save or the player in the world');
    await page.keyboard.press('Escape');
    want((await g(() => window.__game.ascent.figure())) === null, 'his figure’s drawing surface was not given back when the panel shut');
    want(await until(() => window.__game.openPanelId() === null && window.__game.player.isEnabled(), null, 10000), 'Esc did not shut the Character tab and hand back the keys');
    await page.keyboard.press('Escape');
    want(await until(() => window.__game.openPanelId() === 'settings', null, 10000), 'Esc did not open the settings again');
    want((await tabs()) === 'Settings* | Character | Journal', 'the panel did not open on Settings again');
    await page.keyboard.press('Escape');
    await wait(500);

    // 2) a Squire with no mentor: the masters are his to choose, and the work waits on one
    await load(seed({ rank: 'Squire', levels: [3, 3, 3, 3, 3] }));
    await openSheet();
    const q2 = await read();
    console.log('character (squire, no mentor):', JSON.stringify({ head: q2.mastersHead, tasks: q2.tasks, arc: q2.arc }));
    want(q2.mastersHead === `The ${cap(HOW_MANY)} Masters yours to choose` && q2.mastersWords.includes(`You are a Squire with no mentor yet. Choose one of the ${HOW_MANY} masters of the Brackenwood — once, and for good`), `a Squire with no mentor reads “${q2.mastersHead}” / “${q2.mastersWords}”`);
    want(q2.masters.length === 5 && q2.virtues.join() === VIRTUES.map((k) => `${k}:level 3`).join(), `a Squire with no mentor: ${q2.masters.length} masters, virtues ${q2.virtues}`);
    want(q2.tasks.join() === 'wolves:open,boar:closed,bandits:closed' && /The wolves in the Brackenwood: Your mentor’s to give — choose a mentor first/.test(q2.arc ?? ''), `a Squire's work with no mentor reads ${q2.tasks} “${q2.arc}”`);
    await shutSheet();

    // 3) a Knight wizard of Dame Idonea's — staff in hand, her first seven spells and a cut learned, four of the
    // spells and the cut on his keys, the wolves done by wits and the boar in hand — wounded: every hook of the
    // page after a mentor
    const knight = [4, 4, 13, 4, 4];
    const knightArts = [...artsOf('wizard').slice(0, 7).map((a) => a.id), 'lunge'];
    const knightKeys = ['firebolt', 'frost', 'ward', 'fireball', 'lunge', null];
    await load(
      seed({
        rank: 'Knight',
        levels: knight,
        training: train('idonea', 'wizard', knightArts, { focus: 'staff', keys: knightKeys }),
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
    want(k.line === `${VIRTUE.wis} is your strongest virtue, at level ${knight[2]}: your title and your outfit follow it.`, `why his title is his reads “${k.line}”`);
    want(/^squire of Dame Idonea since \S.+$/.test(k.mentor ?? ''), `his mentor reads “${k.mentor}”`);
    const vitals = [
      `Health: ${Math.ceil(C.player.maxHp - hurt)} of ${C.player.maxHp}`,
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
    want(k.health === `${Math.ceil(C.player.maxHp - hurt)} of ${C.player.maxHp}`, `a wizard's health reads “${k.health}”: a man's plain health, and no word of more`);
    want(k.virtues.join() === 'ath:level 4,int:level 4,wis:level 13:mine,inf:level 4,mnd:level 4', `his virtues read ${k.virtues}`);
    kindsRead(k, knight, 'a Knight wizard');
    want(k.masters.length === 0, `the ${HOW_MANY} masters are still offered to a man with a mentor`);
    want(k.keys === '1:firebolt 2:frost 3:ward 4:fireball 5:lunge 6::shut', `his keys read ${k.keys}`);
    // (every art he has learned, in the kinds' order and each kind's own: the key it is on, or none)
    const putsWant = PATH_ORDER.flatMap((id) => artsOf(id).filter((a) => knightArts.includes(a.id))).map((a) => {
      const on = knightKeys.indexOf(a.id) + 1;
      return on ? `${a.id}:on key ${on}:${a.id}:${on}` : `${a.id}:on no key:`;
    });
    want(k.puts.join() === putsWant.join(), `the arts to put on keys read ${k.puts}, not ${putsWant}`);
    // how each art stands — learned (and on which key), his now to be taught, waiting on the one before it in its
    // kind's order, or on its virtue's level — in each of the five kinds
    const stands = [
      'wizard/1:firebolt:learned', 'wizard/:wild:learned', 'wizard/2:frost:learned', 'wizard/4:fireball:learned', 'wizard/:shout:ready', 'wizard/:chain:after', 'wizard/:stormstep:locked', 'wizard/:starfall:locked',
      'sword/5:lunge:learned', 'sword/:whirl:ready', 'sword/:rising:locked',
      'artificer/:crossbow:ready', 'artificer/:caltrops:after',
      'dragic/:mindspeech:ready', 'dragic/:shadowstep:after', 'dragic/:readmind:after', 'dragic/:grasp:locked', 'dragic/:bodyswitch:locked',
      'meric/:mend:ready', 'meric/:vines:after', 'meric/:absorb:locked', 'meric/:wrath:locked',
      'wizard/F:spark:learned', 'sword/F:falling:locked',
    ];
    for (const a of stands) want(k.arts.includes(a), `his arts do not read ${a} (${k.arts.join(' ')})`);
    want(!k.arts.some((a) => a.startsWith('sorcerer/')), `the page still has a sorcerer's arts (${k.arts.filter((a) => a.startsWith('sorcerer/'))})`);
    const wordsWant = {
      shout: `${masterWho('idonea')} can teach you this now`,
      chain: `After ${artById('shout').name}`,
      starfall: `At ${VIRTUE.wis} ${artById('starfall').level}`,
      caltrops: `After ${artById('crossbow').name}`,
      lunge: 'Learned',
      wild: 'Learned · on no key',
      mindspeech: `${masterWho('basilia')} can teach you this now`,
      shadowstep: `After ${artById('mindspeech').name}`,
      grasp: `At ${VIRTUE.inf} ${artById('grasp').level}`,
      mend: `${masterWho('oswin')} can teach you this now`,
      vines: `After ${artById('mend').name}`,
      absorb: `At ${VIRTUE.mnd} ${artById('absorb').level}`,
    };
    for (const [id, word] of Object.entries(wordsWant)) want(k.artWords[id] === word, `${artById(id).name} reads “${k.artWords[id]}”, not “${word}”`);
    want(k.artsText.includes(`yours once built — at ${IDONEA.bench()}`), 'the arts do not say where a device is built');
    want(k.tasks.join() === 'wolves:done,boar:taken,bandits:closed', `the Ascension's work reads ${k.tasks}`);
    want(/The wolves in the Brackenwood: Done — by wits/.test(k.arc) && /The great boar by the east road: In hand: follow the mark along the east road/.test(k.arc) && k.arc.includes(`The bandits’ camp short of ${C.realm.city}: Work for a Lord`), `the Ascension reads “${k.arc}”`);
    want(k.militia === `The Brackenley militia: 3 of ${C.arc.militia.friends} neighbors know you by name`, `the militia reads “${k.militia}”`);
    want(k.crown === `The Coronation: At the rank of King (${C.ranks.at(-1).totalLevels} virtue levels)`, `the Coronation reads “${k.crown}”`);
    want(k.none || (k.figure?.triangles > 400 && k.figure.worn.path === 'wizard' && k.figure.worn.tier === 1 && k.figure.hand === 'staff' && !k.figure.weapon), `his figure is not drawn as a Knight wizard, staff in hand (${JSON.stringify(k.figure)})`);
    await page.screenshot({ path: 'scripts/smoke-character.png' });
    // his staff put away (X in the world; here by the same rule's own hand): the page says what his BARE hand does
    // to a spell — a Knight's as any man's — and his weapon is in his hand again; then the staff taken up once more
    await g(() => window.__game.ascent.rules.setFocus(null));
    const bareWant = `×${(wis * C.paths.rankPower.Knight * C.paths.hands.power).toFixed(2)} — Wisdom 13 ×${wis.toFixed(2)}, a Knight ×${C.paths.rankPower.Knight}, a bare hand ×${C.paths.hands.power} (ready again in ${pct(C.paths.hands.cooldown)} of the time)`;
    want(await until((w) => document.querySelector('#settings-panel [data-strike="wizard"] b')?.textContent === w, bareWant, 8000), `with no spellcaster in hand his spells read “${await g(() => document.querySelector('#settings-panel [data-strike="wizard"] b')?.textContent)}”, not “${bareWant}”`);
    want((await read()).vitals.includes('In hand: The trusty stick — damage 1'), 'with no spellcaster in hand, the page does not show his weapon in it');
    await g(() => window.__game.ascent.rules.setFocus('staff'));
    want(await until(() => /the staff/.test(document.querySelector('#settings-panel [data-strike="wizard"] b')?.textContent ?? ''), null, 8000), 'the staff taken up again, the page does not say so');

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
    // Only key assignments and preview controls belong on the sheet.
    const pressable = await g(() => [...document.querySelectorAll('#settings-panel [data-character] button, #settings-panel [data-character] input, #settings-panel [data-character] a')].filter((b) => !b.matches('[data-put], [data-clear], [data-preview], [data-style], [data-replay], [data-end-preview]')).length);
    want(pressable === 0, `${pressable} unexpected controls on the Character page`);
    await shutSheet();
    want(await until((t) => [...document.querySelectorAll('#hud-arts .art-tile')].map((x) => `${x.dataset.slot}:${x.dataset.art ?? ''}:${x.dataset.state}`).join(' ') === t, '1::empty 2:lunge:ready 3::empty 4:fireball:ready 5:frost:ready 6:firebolt:ready', 8000), `the art bar does not follow the keys set on the page (${await tiles()})`);
    await load();
    want((await g(() => window.__game.getState().training.keys.map((x) => x ?? '').join())) === ',lunge,,fireball,frost,firebolt', 'the keys set on the page were not kept across a reload');
    await openSheet();
    await preview('[data-key-slot="5"] [data-preview]', 'wizard', 'frost');
    await page.click('#settings-panel [data-tab="settings"]');
    want(await until(() => !document.querySelector('#settings-panel [data-character]') && document.querySelector('#settings-panel h1').textContent === 'Settings', null, 8000), 'the Settings tab did not come back');
    want(await g(() => window.__game.ascent.figure() === null), 'leaving Character during a preview kept its stage alive');
    await page.click('#settings-panel [data-resume]');
    want(await until(() => window.__game.openPanelId() === null, null, 8000), '“Return to the game” did not shut the panel');

    // 4) a Lord of Master Gervase's, the work not begun and the Crossbow waiting at a bench he has not been shown:
    // his page never names the workshop — until the stone is shown him
    await load(seed({ rank: 'Lord', levels: [12, 12, 12, 12, 12], training: train('gervase', 'artificer', [], { building: 'crossbow' }), met: { gervase: true } }));
    await openSheet();
    const l = await read();
    console.log('character (lord of gervase, not shown):', JSON.stringify({ path: l.path, vitals: l.vitals, tasks: l.tasks, arc: l.arc, crossbow: l.artWords.crossbow, caltrops: l.artWords.caltrops }));
    const lords = 1 + 11 * C.paths.powerPerLevel;
    want(l.path === 'Artificer' && l.keys === '1::shut 2::shut 3::shut 4::shut 5::shut 6::shut' && l.puts.length === 0, `a Lord with no art yet: “${l.path}”, keys ${l.keys}, ${l.puts}`);
    // (his five virtues stand level: the title he holds is kept, and the page says why)
    want(l.line === `${listOf(['int', 'ath', 'wis', 'inf', 'mnd'].map((key) => VIRTUE[key]))} stand level, at 12: a tie keeps the title you hold.`, `over a tie of all five, why his title is his reads “${l.line}”`);
    want(l.vitals.endsWith(`Your blow: ${trim((1 + C.paths.edge.Lord) * lords)} — the weapon’s 1 + ${C.paths.edge.Lord} for a Lord’s training, ×${lords.toFixed(2)} for Athleticism 12`) && !l.hooks.includes('data-strike'), `a Lord artificer's vitals read “${l.vitals}”`);
    want(l.arts.includes('artificer/:crossbow:build') && l.artWords.crossbow.startsWith(`Taught — build it at ${GERVASE.bench(false)}`), `the Crossbow, taught and not built, reads “${l.artWords.crossbow}”`);
    // (the Caltrops come after the Crossbow in their path's order, and the Crossbow is not his until it is built;
    // ui.md: "First build …" is for a device behind ANOTHER waiting, which only a hand-made save can have)
    want(l.arts.includes('artificer/:caltrops:after') && l.artWords.caltrops === 'After Crossbow', `the Caltrops, behind a Crossbow not yet built, read “${l.artWords.caltrops}”`);
    want(!/workshop|underground|beneath|knock/i.test(l.page), 'the page of a man not shown the stone gives the workshop away');
    want(l.tasks.join() === 'wolves:open,boar:open,bandits:open' && /The wolves in the Brackenwood: Master Gervase has it to give/.test(l.arc) && /The great boar by the east road: After the wolves/.test(l.arc) && l.arc.includes(`The bandits’ camp short of ${C.realm.city}: After the boar`), `a Lord with no work done reads ${l.tasks} “${l.arc}”`);
    await g(() => window.__game.ascent.rules.showStone());
    want(await until((w) => document.querySelector('#settings-panel [data-art="crossbow"] .ch-art-state')?.textContent.includes(w), GERVASE.bench(true), 8000), 'shown the stone, his page does not send him to the great bench in the workshop');
    await shutSheet();

    // 5) a Knight meric of Elder Oswin's who has learned the dragic's first two arts as well: a Meric's health and
    // what his page says of it, the heaviest coat, and how his two kinds strike — neither through anything in his hand
    const meric = [3, 3, 3, 3, 18];
    const mericArts = [...artsOf('meric').map((a) => a.id), 'mindspeech', 'shadowstep'];
    await load(seed({ rank: 'Knight', levels: meric, training: train('oswin', 'meric', mericArts, { keys: ['mend', 'vines', 'absorb', 'thorn', 'grove', 'mindspeech'] }), met: { oswin: true, basilia: true } }));
    await g(() => window.__game.player.respawn(window.__game.player.pos.x, window.__game.player.pos.z)); // (on his feet whole: all the health a Meric can hold)
    await openSheet();
    const m = await read();
    console.log('character (knight meric):', JSON.stringify({ ...m, artWords: undefined, artsText: undefined, page: undefined, notes: undefined }));
    const most = C.player.maxHp * C.paths.health.meric;
    const mnd = 1 + (meric[4] - 1) * C.paths.powerPerLevel;
    const inf = 1 + (meric[3] - 1) * C.paths.powerPerLevel;
    want(m.rank === 'Knight' && m.path === PATHS.meric.name && /^squire of Elder Oswin since \S.+$/.test(m.mentor ?? ''), `he reads “${m.rank}”, “${m.path}”, “${m.mentor}”`);
    want(m.line === `${VIRTUE.mnd} is your strongest virtue, at level ${meric[4]}: your title and your outfit follow it.`, `why his title is his reads “${m.line}”`);
    want(m.health === `${most} of ${most} — a Meric has ${pct(C.paths.health.meric - 1)} more than any other title` && most > C.player.maxHp, `a Meric's health reads “${m.health}”`);
    want(m.vitals.includes(`Outfit: the Meric’s, as a Knight wears it — turns aside ${pct(C.paths.armor.meric[1])} of every blow`) && C.paths.armor.meric[1] > C.paths.armor.sword[1], `a Knight meric's outfit reads “${m.vitals}”`);
    want(m.strikes === ',dragic,meric', `his arts' kinds read ${m.strikes}`);
    want(m.vitals.includes(`Dark magic: ×${(inf * C.paths.rankPower.Knight).toFixed(2)} — Influence 3 ×${inf.toFixed(2)}, a Knight ×${C.paths.rankPower.Knight}`) && m.vitals.endsWith(`Healing and growing: ×${(mnd * C.paths.rankPower.Knight).toFixed(2)} — Mindfulness 18 ×${mnd.toFixed(2)}, a Knight ×${C.paths.rankPower.Knight}`), `how his two kinds strike reads “${m.vitals}”`);
    want(m.virtues.join() === 'ath:level 3,int:level 3,wis:level 3,inf:level 3,mnd:level 18:mine', `his virtues read ${m.virtues}`);
    kindsRead(m, meric, 'a Knight meric');
    want(m.keys === '1:mend 2:vines 3:absorb 4:thorn 5:grove 6:mindspeech', `his keys read ${m.keys}`);
    for (const a of ['meric/1:mend:learned', 'meric/3:absorb:learned', 'meric/:wrath:learned', 'dragic/6:mindspeech:learned', 'dragic/:shadowstep:learned', 'dragic/:hush:ready', 'dragic/:readmind:locked', 'wizard/:firebolt:ready', 'wizard/:wild:after', 'wizard/F:spark:locked'])
      want(m.arts.includes(a), `his arts do not read ${a} (${m.arts.join(' ')})`);
    want(m.artWords.wrath === 'Learned · on no key' && m.artWords.hush === `${masterWho('basilia')} can teach you this now` && m.artWords.readmind === `At ${VIRTUE.inf} ${artById('readmind').level}`, `the arts' words: ${JSON.stringify({ wrath: m.artWords.wrath, hush: m.artWords.hush, readmind: m.artWords.readmind })}`);
    want(m.none || (m.figure?.triangles > 400 && m.figure.worn.path === 'meric' && m.figure.worn.tier === 1 && m.figure.hand === null), `his figure is not drawn as a Knight meric (${JSON.stringify(m.figure)})`);
    await shutSheet();
    console.log('character check: two tabs on Esc; the five virtues and all his XP; the five masters before a mentor; every hook after one; the arts of the five kinds and how each stands; a bare hand told at any rank; a Meric’s health; the keys put, swapped and cleared by clicks; the workshop named only once shown');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'ascension') {
    // The Ascension's work, given by his mentor — whichever of the five he chose. In the page: `fight(band)` — he stands his ground and the world is stepped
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
    await load(seed({ rank: 'Squire', levels: [9, 1, 1, 1, 1], training: train('basilia', 'sword', ['lunge', 'whirl', 'rising', 'edge']), met: { basilia: true, warin: true } }));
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

    // 2b) the fifth master gives the same work as any of them: a Squire meric of Elder Oswin's takes the wolves
    // from him in his grove — Lady Basilia, not his master, has none for him — and, with Wisdom enough for it, ends
    // them at the watch fires: the bounty is told with Elder Oswin's name
    await load(seed({ rank: 'Squire', levels: [1, 1, C.arc.wolves.wits, 1, 6], training: train('oswin', 'meric', ['mend', 'vines', 'absorb']), met: { oswin: true, basilia: true } }));
    await fighter();
    {
      const before = await vitals();
      want((await g(() => ['wolves', 'boar', 'bandits'].map((id) => window.__game.ascent.rules.taskState(id)).join())) === 'open,closed,closed', 'a Squire of Elder Oswin’s should be offered the wolves and nothing more');
      await toMaster('basilia', W);
      const elsewhere = await talk(byWords('Goodbye'));
      want(await free(), 'the keys never came back after a talk with a master not his own (Elder Oswin’s squire)');
      const fp = factsOf('basilia', { rank: 'Squire', mentor: 'oswin' });
      want(elsewhere.some((l) => l.text === BASILIA.pupilGreet(fp)) && !elsewhere.some((l) => l.replies?.includes('Is there work for me?')), `Lady Basilia offered Elder Oswin's squire work (${elsewhere.map((l) => `${l.text} [${l.replies ?? ''}]`).join(' / ')})`);
      await toMaster('oswin', W);
      const said = await talk(byWords('I’ll see to it', 'Is there work for me?', 'Goodbye'));
      want(await free(), 'the keys never came back after the work was taken from Elder Oswin');
      withinBox(said, 'the wolves, given by Elder Oswin');
      want(said.some((l) => l.who === 'Elder Oswin') && heard(said, /Wolves have come down into the Brackenwood/) && heard(said, /Take the east road into the wood/) && heard(said, /The wolves: follow the mark along the east road/), `Elder Oswin did not give the wolves as work (${said.map((l) => l.text).join(' / ')})`);
      want(heard(said, /no wolf stays where three fires burn/) && !heard(said, /A wiser man might not need to fight at all/), 'a man with the Wisdom for it is not told of the watch fires');
      const t = await task('wolves');
      want(t?.taken === dstr(0) && !t.done, `the wolves, taken from Elder Oswin: ${JSON.stringify(t)}`);
      const mark = await g(() => { const w = window.__game.ascent.arc.waymark(); return w && { id: w.id, label: w.label }; });
      want(mark?.id === 'site-wolves' && mark.label === 'The wolves', `the mark to the work Elder Oswin gave: ${JSON.stringify(mark)}`);
      samePay(before, await vitals(), 'taking the work from Elder Oswin');

      const site = await g(() => ({ x: window.__game.ascent.arc.sites.wolves.x, z: window.__game.ascent.arc.sites.wolves.z }));
      await put(P.wolves.x, P.wolves.z, site.x, site.z);
      want(await until(() => window.__game.ascent.arc.state().spawned.wolves, null, 15000), 'the pack never came (Elder Oswin’s squire)');
      const fires = await g(() => window.__game.ascent.arc.fires.map((f) => ({ x: f.x, z: f.z })));
      const coins0 = (await vitals()).coins;
      const xp0 = (await vitals()).xp;
      for (const [i, f] of fires.entries()) {
        // (set down on the side of the fire away from the pack)
        const out = Math.hypot(f.x - site.x, f.z - site.z) || 1;
        await put(f.x + ((f.x - site.x) / out) * 1.25, f.z + ((f.z - site.z) / out) * 1.25, f.x, f.z);
        want(/light the watch fire/.test(await promptOffered()), `no prompt at watch fire ${i + 1} (Elder Oswin’s squire)`);
        await page.keyboard.press('KeyE');
        want(await until((i) => window.__game.ascent.arc.state().lit[i], i, 15000), `watch fire ${i + 1} never caught (Elder Oswin’s squire)`);
      }
      want(await until(() => !!window.__game.getState().arc.wolves.done, null, 15000), 'three fires did not end the wolves (Elder Oswin’s squire)');
      await wait(2500);
      const done = await task('wolves');
      want(done.how === 'wits', `the wolves Elder Oswin gave, by fires: ${JSON.stringify(done)}`);
      const after = await vitals();
      want(after.coins === coins0 + C.arc.wolves.pay && after.xp === xp0 && after.streak === before.streak, `the bounty of Elder Oswin's work: ${after.coins - coins0} coins, and no XP`);
      want((await toasts()).includes(`The reeve pays the wolf bounty: +${C.arc.wolves.pay} coins. ${masterWho('oswin')} will want to hear of it.`), `the bounty is not told with Elder Oswin's name (${await toasts()})`);
    }

    // 3) the wolves by wits (Master Gervase's squire, a wizard): three watch fires, and no blow struck — and what a fall costs
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2, 2], training: train('gervase', 'wizard', ['firebolt', 'wild', 'frost', 'push', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { gervase: true } }));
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
    await load(seed({ rank: 'Squire', levels: [2, 2, 6, 2, 2], training: train('gervase', 'wizard', ['firebolt', 'wild', 'frost', 'push', 'ward'], { focus: 'wand' }), arc: { wolves: { taken: dstr(-1) } }, met: { gervase: true } }));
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
    await load(seed({ rank: 'Knight', levels: [4, 4, 13, 4, 4], training: train('idonea', 'wizard', artsOf('wizard').filter((a) => a.level <= 13).map((a) => a.id), { focus: 'staff' }), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'wits' } }, met: { idonea: true }, folk: knows(8) }));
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

    // 4b) the boar by arms: a Knight swordsman of Dame Idonea's builds the Crossbow Master Gervase taught him at
    // HER work table (a device waits at his mentor's bench), opens with a quarrel from it, then stands and trades
    // blows with the boar
    await load(seed({ rank: 'Knight', levels: [16, 3, 3, 3, 3], owned: ['cudgel', 'quarterstaff', 'sword'], wielded: 'sword', training: train('idonea', 'sword', ['lunge', 'whirl', 'rising', 'edge', 'flash'], { building: 'crossbow' }), arc: { wolves: { taken: dstr(-9), done: dstr(-8), how: 'arms' }, boar: { taken: dstr(-1) } }, met: { idonea: true } }));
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
      // the first blow is the Crossbow's: a quarrel from twelve paces, as much as the table says. (Where the boar
      // has wandered to on its ground is the world's business, and a hedge runs by that ground and a tree stands on
      // it: twelve paces west of the boar is, two times in five, behind one of them, and a quarrel is stopped by a
      // hedge or a trunk as it should be. So he is stood on the first side of the boar — west of it first — where
      // he is not shouldered aside, the game's own aim finds the boar in the open and no trunk stands on the line;
      // the boar is held off by a truce while he finds that ground, and no longer.)
      const shot = await g(() => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const R = A.rules;
        const p = G.player;
        const boar = A.foes.alive('boar')[0];
        const art = R.artById('crossbow');
        // how far a round thing's middle stands from the line between him and the boar
        const off = (c) => {
          const dx = boar.x - p.pos.x;
          const dz = boar.z - p.pos.z;
          const k = Math.max(0, Math.min(1, ((c.x - p.pos.x) * dx + (c.z - p.pos.z) * dz) / (dx * dx + dz * dz)));
          return Math.hypot(c.x - (p.pos.x + dx * k), c.z - (p.pos.z + dz * k));
        };
        A.foes.truce(true);
        let stood = null;
        for (let i = 0; i < 16 && !stood; i++) {
          const a = -Math.PI / 2 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * (Math.PI / 8); // (west; then a little to either side of it, and so on round)
          const x = boar.x + Math.sin(a) * 12;
          const z = boar.z + Math.cos(a) * 12;
          V.put(x, z, boar.x, boar.z);
          V.run(0.25);
          const free = Math.hypot(p.pos.x - x, p.pos.z - z) < 0.05;
          const open = A.arts.aim(art.does[0].range).target === boar.target;
          const trunk = G.colliders.some((c) => c.r !== undefined && off(c) < c.r + 0.4);
          if (free && open && !trunk) stood = { x, z, side: i };
        }
        A.foes.truce(false);
        if (!stood) return { stood };
        V.put(stood.x, stood.z, boar.x, boar.z);
        const from = +Math.hypot(boar.x - p.pos.x, boar.z - p.pos.z).toFixed(2);
        const hp0 = boar.hp;
        V.art(6);
        V.run(0.3);
        const shown = A.state().hand;
        V.run(1.2);
        return { stood, from, shown, full: hp0, took: +(hp0 - boar.hp).toFixed(3), dmg: +(art.does[0].dmg * G.CONFIG.paths.rankPower.Knight * R.pathPower('artificer')).toFixed(3) };
      });
      console.log('the crossbow at the boar:', JSON.stringify(shot));
      want(!!shot.stood && Math.abs(shot.from - 12) < 0.5, `no open ground twelve paces from the boar on any side of it: ${JSON.stringify(shot)}`);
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
        levels: [8, 8, 21, 8, 8],
        training: train('basilia', 'wizard', artsOf('wizard').map((a) => a.id), { focus: 'staff' }),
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
        levels: [30, 5, 5, 5, 5],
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
    console.log('ascension check: the gates, the work given by his own master — Elder Oswin among them — and not by another, the wolves by arms and by fires, a fall, the road, the militia, the boar in the pit and by arms with a Crossbow built at Dame Idonea’s table, the bandits by parley and by arms');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'coronation') {
    // The crown was earned the moment he reached King (the `crown` scenario); this is the ceremony held for it —
    // by his mentor, at the ceremony's mark of his mentor's place: five Kings, a squire of each master — the
    // fifth Elder Oswin's, crowned in his grove.
    const C = await g(() => JSON.parse(JSON.stringify(window.__game.CONFIG)));
    const crownedAt = new Date(Date.now() - 2 * 864e5).toISOString();
    // each a King by a single level (CONFIG.ranks: the five virtues together), his own master's virtue the
    // strongest: [Athleticism, Intelligence, Wisdom, Influence, Mindfulness]
    const kingly = (i) => { const rest = Math.floor((FLOOR.King - 1) / 5) - 2; return [rest, rest, rest, rest, rest].map((n, k) => (k === i ? FLOOR.King - 4 * rest : n)); };
    const KINGS = {
      warin: { levels: kingly(0), title: 'sword', arts: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm'] },
      idonea: { levels: kingly(2), title: 'wizard', arts: ['firebolt', 'wild', 'frost', 'push'] },
      gervase: { levels: kingly(1), title: 'artificer', arts: ['crossbow', 'caltrops'] },
      basilia: { levels: kingly(3), title: 'dragic', arts: ['mindspeech', 'shadowstep'] },
      oswin: { levels: kingly(4), title: 'meric', arts: ['mend', 'vines'] },
    };
    want(MASTER_ORDER.length === 5 && MASTER_ORDER.every((id) => KINGS[id] && KINGS[id].title === C.masters[id].path), `a King for each of the five masters, of his master's own kind: ${MASTER_ORDER}`);
    const HOW_MANY = inWords(MASTER_ORDER.length); // ("five": as the game says it — src/ascent/mentorTalk.js, src/ui/panels.js)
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
      const waits = `There is a crown to be set on your head. First, choose your mentor among the ${HOW_MANY} masters of the Brackenwood.`;
      want(HOW_MANY === 'five', `the masters of the Brackenwood are counted “${HOW_MANY}”`);
      want(await until((line) => (window.__seen?.toasts ?? []).includes(line), waits, 20000), `a King with no mentor is not told to choose one (${await toasts()})`);
      const board = await boardSays();
      want(board === `The crown is earned. Choose a mentor among the ${HOW_MANY} masters of the Brackenwood: your mentor will set it on your head.`, `the Board, a King with no mentor: “${board}”`);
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

    // 2) five Kings, a squire of each master: the ceremony at his master's mark. Sir Warin's King has never met
    // him, and puts it off once; Master Gervase's falls at the kneel — cut short, still owed — and then it is
    // held; Elder Oswin's is crowned in the open middle of the grove, a Meric with all a Meric's health.
    for (const id of MASTER_ORDER) {
      const v = VOICES[id];
      const who = masterWho(id);
      const f = factsOf(id, { rank: 'King', title: KINGS[id].title, levels: {} });
      const say = words(id);
      await load(king(id, { met: id !== 'warin' }));
      const W = await where();
      const mark = W[id].ceremony;
      const owed = await g(() => ({ owed: window.__game.ascent.rules.coronationOwed(), crowned: window.__game.ascent.rules.isCrowned(), worn: window.__game.ascent.armor.worn(), title: window.__game.ascent.rules.titlePath(), maxHp: window.__game.player.maxHp }));
      want(owed.owed && !owed.crowned && !owed.worn.crowned && owed.worn.tier === 2 && owed.worn.path === KINGS[id].title && owed.title === KINGS[id].title, `a King of ${who}'s, not yet crowned: ${JSON.stringify(owed)}`);
      want(owed.maxHp === C.player.maxHp * (C.paths.health[KINGS[id].title] ?? 1), `the health of a King of ${who}'s, a ${PATHS[KINGS[id].title].name}: ${owed.maxHp}`);
      if (id === 'oswin') {
        // the fifth place: the mark is the grove's own (LAYOUT.masters.oswin.ceremony), in the open middle of his glade
        const grove = await g(() => { const M = window.__game.layout.LAYOUT.masters.oswin; return { x: M.ceremony.x, z: M.ceremony.z, mid: { x: M.grove.x, z: M.grove.z }, half: M.grove.half }; });
        want(mark && Math.hypot(mark.x - grove.x, mark.z - grove.z) < 0.01 && Math.hypot(mark.x - grove.mid.x, mark.z - grove.mid.z) < grove.half, `Elder Oswin's ceremony mark is not the grove's (${JSON.stringify(mark)}; ${JSON.stringify(grove)})`);
      }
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
    console.log('coronation check: a King with no mentor told to choose among the five; at each of the five masters’ marks — Elder Oswin’s in his grove: asked, put off, cut short by a fall and still owed, held once, the crown worn after and kept across a load');
  }

  // ════════════════════════════════════════════════════════════════════════════
  if (scenario === 'masters') {
    // The five masters' places, walked into as a man walks: from each path's mouth to the master, the
    // waymark leading; the E prompt naming him by his trade until they have met. Then, a squire of Master
    // Gervase's who has been shown the stone: Dame Idonea's door opened and shut (and never shut on him),
    // her stair climbed, the peace of her study; Lady Basilia's gate from without and within, a rider kept
    // out of her court, her hall's door; the knock on Master Gervase's stone, the stair down, the workshop's
    // light, the stone shut behind him and the lever that opens it again — the eye kept in each room, and an
    // art at a target in each place (and a bolt stopped by a wall); and the fifth place, Elder Oswin's grove
    // in the wood north-west of the village: open ground with no door to it, his three straw figures, and the
    // four elements a meric takes into his body, each where grove.js stands it. The world is the game's own
    // here: he walks the game's own walkRoute in the page's own time, and is read about three times a second.
    const PLACE = { warin: 'yard', idonea: 'house', gervase: 'workshop', basilia: 'hall', oswin: 'grove' };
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

    // ---- 1) a Squire who has chosen no master yet: the five paths, walked (the narrator's day: the waymark is out)
    await load(seed({ rank: 'Squire', levels: [3, 3, 3, 3, 3] }), '', { loud: true });
    let W = await where();
    const L = await g(() => JSON.parse(JSON.stringify(window.__game.layout.LAYOUT.masters)));
    want(MASTER_ORDER.length === 5 && MASTER_ORDER.every((id) => L[id]?.place === PLACE[id]), `the five masters' places: ${MASTER_ORDER.map((id) => `${id} ${L[id]?.place}`).join(', ')}`);
    // a spot of Elder Oswin's glade, given in its own frame (grove.js: +z looks back down the path), in the world
    const glade = (lx, lz) => ({ x: L.oswin.grove.x + lx * Math.cos(L.oswin.grove.turn) + lz * Math.sin(L.oswin.grove.turn), z: L.oswin.grove.z - lx * Math.sin(L.oswin.grove.turn) + lz * Math.cos(L.oswin.grove.turn) });
    // the places' own E spots (the doors, the gate, the stone, the lever): where they are offered from
    const SPOT = await g(() => Object.fromEntries(window.__game.ascent.masters.spots.map((s) => [s.id, { x: s.x, y: s.y, z: s.z, r: s.radius }])));
    // the last steps to each master, round what stands in the way (the benches' own walks: his yard is open on
    // the path's side; her hall's door and her lectern are on one line; the lady's brazier stands between her gate
    // and her; the craftsman is come at from beside his trestle table; the Elder's glade stands open — in between
    // its two mossy stones and up its open middle)
    const LAST = {
      warin: [[W.warin.at.x, W.warin.at.z]],
      idonea: [[SPOT['house-door'].x, SPOT['house-door'].z - 2.6], [W.idonea.at.x, W.idonea.at.z]],
      gervase: [[W.gervase.spot.x - 2.4, W.gervase.spot.z + 2.9], [W.gervase.spot.x - 2.3, W.gervase.spot.z + 0.1], [W.gervase.spot.x - 1.25, W.gervase.spot.z + 0.1]],
      basilia: [[SPOT['hall-gate'].x, SPOT['hall-gate'].z - 4.25], [-47.5, -108.5], [W.basilia.at.x, W.basilia.at.z]],
      oswin: [[glade(0, 3).x, glade(0, 3).z], [W.oswin.at.x, W.oswin.at.z]],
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
      // Elder Oswin's grove: the path has brought him from its mouth into the glade — out of doors, no room about
      // him and none of the places' own E spots (no door, no gate) — and the Elder stands at his post in it
      if (id === 'oswin') {
        const at = await g(() => {
          const G = window.__game;
          const m = G.ascent.masters.oswin;
          const p = G.player.pos;
          return { place: m.place.id, within: m.place.within(p.x, p.z, p.y, 0), room: G.insides.roomAt(p.x, p.y, p.z)?.id ?? null, spots: m.place.spots.length, off: Math.hypot(m.where().x - m.place.post.x, m.where().z - m.place.post.z), mouth: Math.hypot(G.layout.LAYOUT.masters.oswin.mouth.x - p.x, G.layout.LAYOUT.masters.oswin.mouth.z - p.z) };
        });
        console.log('grove: come to by its path', JSON.stringify(at));
        want(at.place === 'grove' && at.within && at.room === null && at.spots === 0 && at.off < 0.6 && at.mouth > 25, `at Elder Oswin's grove: ${JSON.stringify(at)}`);
      }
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
    // built, the Wild Bolt and Absorb on his keys (Elder Oswin's first two arts learned before it, as their order
    // asks) — and all five masters met
    await load(
      seed({
        rank: 'Squire',
        levels: [2, 6, 2, 2, 5],
        training: train('gervase', 'artificer', ['lunge', 'firebolt', 'crossbow', 'wild', 'mend', 'vines', 'absorb'], { focus: 'wand', shown: dstr(-2), keys: ['lunge', 'firebolt', 'crossbow', 'wild', 'absorb', 'mend'] }),
        met: Object.fromEntries(MASTER_ORDER.map((id) => [id, true])),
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

    // Elder Oswin's grove: an art at each of his three straw figures, from the open middle of the glade; and the
    // four elements a meric takes into his body — the spring, the fire ring, the great oak, the storm-struck oak —
    // each where grove.js stands it, and each taken in by Absorb from beside it (and nothing, out in the middle)
    {
      // (the figures as grove.js stands them, in the glade's own frame; and where a bolt is loosed at each from,
      // so that no other figure stands in its way)
      const FROM = [[-1.0, 5.5], [-3.0, 7.6], [-0.5, 6.5]];
      const figures = W.oswin.targets;
      want(figures.length === 3 && figures.every((t) => t.kind === 'figure'), `Elder Oswin's straw figures: ${JSON.stringify(figures.map((t) => t.kind))}`);
      for (const [i, figure] of figures.entries()) {
        const at = await castAt(figure, glade(...FROM[i]), 2);
        want(at.hits.join() === 'oswin:figure' && at.spent > 0 && at.bolts === 0, `the Firebolt at straw figure ${i + 1} of his grove: ${JSON.stringify(at)}`);
      }
      await frames(3);
      await page.screenshot({ path: 'scripts/smoke-masters-grove-inside.png' });

      // the elements: the place's own list (what Absorb is given) against the grove's named points and the map's spring
      const E = await g(() => {
        const P = window.__game.ascent.masters.oswin.place;
        const point = ({ x, z }) => ({ x, z });
        return {
          elements: P.elements.map(({ kind, x, z, r }) => ({ kind, x, z, r })),
          named: { water: point(P.grove.spring), fire: point(P.grove.fire), wood: point(P.grove.oak), lightning: point(P.grove.struck) },
          within: P.elements.map((e) => P.within(e.x, e.z, 0, 0)),
        };
      });
      console.log('grove: the elements', JSON.stringify(E.elements));
      want(E.elements.map((e) => e.kind).join() === 'water,fire,wood,lightning' && E.within.every(Boolean), `the grove's elements: ${JSON.stringify(E)}`);
      for (const e of E.elements) want(Math.hypot(e.x - E.named[e.kind].x, e.z - E.named[e.kind].z) < 0.01 && e.r > 0, `the grove's ${e.kind} is not where grove.js stands it: ${JSON.stringify(e)}, not ${JSON.stringify(E.named[e.kind])}`);
      const spring = glade(L.oswin.spring.u, L.oswin.spring.v);
      want(Math.hypot(E.named.water.x - spring.x, E.named.water.z - spring.z) < 0.01, `the spring is not where the map draws it (${JSON.stringify(E.named.water)}, not ${JSON.stringify(spring)})`);
      want(JSON.stringify(W.oswin.elements) === JSON.stringify(E.elements), 'the elements read at the place and through the masters differ');
      // …and each is found there by a man with the art for it: stood a little off it on the glade's side, Absorb
      // takes THAT element into his body; out in the open middle, with none of them in reach, it is refused
      const found = await g(([elements, k]) => {
        const G = window.__game;
        const V = window.__v5;
        const A = G.ascent;
        const art = A.rules.artById('absorb');
        const reach = art.does.find((d) => d.kind === 'absorb').range;
        const mid = V.glade(0, 0);
        const out = { reach, each: {}, far: elements.map((e) => +Math.hypot(mid.x - e.x, mid.z - e.z).toFixed(2)) };
        for (const e of elements) {
          const d = Math.hypot(mid.x - e.x, mid.z - e.z);
          const off = e.r + 2.2;
          V.put(e.x + ((mid.x - e.x) / d) * off, e.z + ((mid.z - e.z) / d) * off, e.x, e.z);
          const why = A.arts.refusal(art);
          const s0 = V.stamina();
          V.art(k);
          V.run(1.1);
          out.each[e.kind] = { why, held: A.arts.lasts().held?.kind ?? null, spent: s0 - V.stamina(), cost: art.cost, tile: A.arts.bar()[k - 1].holds ?? null };
        }
        V.put(mid.x, mid.z, mid.x, mid.z + 1);
        const s0 = V.stamina();
        const why = A.arts.refusal(art);
        V.art(k);
        V.run(0.6);
        out.middle = { why, held: A.arts.lasts().held?.kind ?? null, spent: s0 - V.stamina() };
        A.arts.reset();
        A.arts.readyAll();
        return out;
      }, [E.elements, 5]);
      console.log('grove: Absorb beside each element', JSON.stringify(found));
      for (const e of E.elements) {
        const o = found.each[e.kind];
        want(o.why === '' && o.held === e.kind && o.tile === e.kind && o.spent === o.cost, `Absorb beside the grove's ${e.kind}: ${JSON.stringify(o)}`);
      }
      want(found.far.every((d) => d > found.reach) && found.middle.why === 'nothing' && found.middle.held === null && found.middle.spent === 0, `in the open middle of the glade (the elements ${found.far} paces off, Absorb's reach ${found.reach}): ${JSON.stringify(found.middle)}`);
    }
    console.log('masters check: the five paths walked with the waymark leading, each master named once met; her door and stair and her study’s peace; the gate, a rider kept out, the hall’s door; the knock, the stair down, the workshop’s light, the stone shut behind and the lever; Elder Oswin’s open grove, his straw figures and its four elements; an art at a target in each place, a bolt stopped by a wall');
  }
}
