// The glue of The Four Masters, stepped in plain node (a dev tool, not the game):
//   node scripts/bench/glue.node.mjs              every check
//   node scripts/bench/glue.node.mjs --mutants    each guard taken out in turn (in a child of its own):
//                                                 every one must be caught by a check, or this fails
//                                                 (GLUE_MUTANTS=a,b: only those)
// src/ascent/ascent.js — initAscent, as main.js calls it — built on the real world with main.js's handle
// stood in, the four masters at their places (src/scene/masters/index.js: Sir Warin's yard and Lady
// Basilia's hall and court as built — yard.js, hall.js — and stand-ins for Dame Idonea's house and Master
// Gervase's workshop until they come), every talk run through a speech box that answers as it is told,
// and the world stepped by hand. It proves:
//   · the real places wired: nothing builds v5's old yard; the hall's gate and door open and shut on E,
//     creaking as the game's doors do, refused in their own words on a man in their way, barred to a
//     rider; a device built at the bench in her hall; Lady Basilia at her brazier, tending it; the
//     targets' kinds, floors and pivots (a blow tips one away from the striker, in the world), each
//     struck by a swing with its number over it; the yard's cresset burning; an art just taught praised
//     within 7 of the rails (within with its y);
//   · which script each master runs: a man below Squire hears the peasant's talk, a Squire with no mentor
//     the offer, a squire his mentor's visit, another master's squire pupilOf, a crown owed the asking
//     first (put off, the visit goes on in the master's "What else?"), and a King with no mentor the
//     offer — then the crown at his next talk with the mentor he chose;
//   · a lesson lands on the key the narrator names (and on none, all six full: the Character page);
//   · a device is built at his MENTOR's bench only, by the world's clock, and not by a man who fell;
//   · the stone opens only to a man Master Gervase has shown it, knocked from before its face, and not
//     to a man knocked away from it;
//   · the showing: he is shown as the stone begins to open — cut short before that (a fall, a journey)
//     the way in is still to be shown, after it it is his; the world held (Esc) at every beat holds it;
//   · his title re-dresses him on 'title' alone; X is refused before a spell and cycles after (a
//     Swordsman who learned one); an empty key says so and blinks; a room's peace is said in its words;
//   · the narrator's words wait on the world's clock and outlast a fall and a journey; no word over the
//     art being taught, and the arts behind it told;
//   · the waymark in every case, no label naming the workshop; tp to every place, on its floor, and the
//     tp command's words; the walk home from within each master's walls (and main.js asks it);
//   · the Coronation at each of the four marks: the master stood on his mark and put back, the man
//     kneeling before him on the mark's floor, the guard, the eye on the mark's side with every zoom
//     carried on its glide, crowned on the beat — and cut short at every beat: still owed before the
//     crown, crowned after it, the place put back either way;
//   · and v5's: E waits for an art, an art tried before his mentor is praised, the militia offered once,
//     nothing of his fights on from the saddle, the crossbow put away when its shot is cut short.
// Exits 1 on any fault. Run it after touching ascent.js, mentors.js, coronation.js, hudArts.js,
// src/scene/masters/, voices/gervase.js's showing, or the tp and crown commands — and --mutants after
// adding or moving a guard.
import './ascent-dom.mjs';
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { posix } from 'node:path';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const MUTANT = process.env.GLUE_MUTANT ? JSON.parse(process.env.GLUE_MUTANT) : null;
const ONLY = process.env.GLUE_ONLY ? process.env.GLUE_ONLY.split(',') : null;

// ---------- the mutants: each guard taken out once (file, its line, what it becomes — or, for a line moved,
// a list of [line, what it becomes] — the section that must catch it, and the words its fault must contain) ----------
const MUTANTS = [
  ['stone-shown-only', 'src/ascent/ascent.js', "if (!stone || knocking || showing || !stoneShown() || stone.state() !== 'shut') return false;", "if (!stone || knocking || showing || stone.state() !== 'shut') return false;", 'knock', 'like any other'],
  ['stone-from-behind', 'src/ascent/ascent.js', ' || before < 0;', ';', 'knock', 'behind the stone'],
  ['knock-anywhere', 'src/ascent/ascent.js', "return player.hp > 0 && !player.airborne && player.mode === 'normal' && Math.hypot(player.pos.x - at.x, player.pos.z - at.z) < 0.6;", 'return true;', 'knock', 'knocked away'],
  ['shown-late', 'src/ascent/ascent.js', '      showStone();\n      stone.open();\n      await beat(2.8); // (the grind)\n', '      stone.open();\n      await beat(2.8); // (the grind)\n      showStone();\n', 'showing', 'as the stone began to open'],
  ['show-unstaged', 'src/ascent/ascent.js', '            else if (flags.show) await showTheStone();\n', '', 'showing', 'never shown'],
  ['gervase-unplaced', 'src/ascent/ascent.js', '      g.placeAt(gx, gz, Math.atan2(at.x - gx, at.z - gz));\n', '', 'showing', 'beside the stone'],
  ['busy-showing', 'src/ascent/ascent.js', 'busy: () => crowning || showing,', 'busy: () => crowning,', 'showing', "deed's lock"],
  ['bench-anyones', 'src/ascent/ascent.js', "if (id !== mentorId() || !art || player.mode !== 'normal' || player.airborne) return false;", "if (!art || player.mode !== 'normal' || player.airborne) return false;", 'bench', "another master's bench"],
  ['bench-offered', 'src/ascent/ascent.js', 'const art = id === m ? waiting : null;', 'const art = waiting;', 'bench', 'offered at'],
  ['key-untold', 'src/ascent/ascent.js', '        toShow = art.id;\n        sfx.learned();\n        return got;\n', '        toShow = art.id;\n        sfx.learned();\n        return { key: null };\n', 'lessons', 'the narrator names'],
  ['title-undressed', 'src/ascent/ascent.js', "if (reason === 'stats' || reason === 'training' || reason === 'title' || reason === 'arc') dress();", "if (reason === 'stats' || reason === 'training' || reason === 'arc') dress();", 'title', 're-dressed'],
  ['x-silent', 'src/ascent/ascent.js', "      say('nofocus', noFocus(mentorId()));\n", '', 'keys', 'X before a spell'],
  ['empty-silent', 'src/ascent/ascent.js', "if (why === 'empty') say(why, EMPTY_KEY);", "if (why === 'empty') void 0;", 'keys', 'an empty key'],
  ['peace-own-words', 'src/ascent/ascent.js', "else if (why === 'peace') say(why, line ?? AT_PEACE);", "else if (why === 'peace') say(why, AT_PEACE);", 'keys', 'its own words'],
  ['lesson-told', 'src/ascent/ascent.js', '    if (talkingWith && talkingWith === mentorId()) return;\n', '', 'narrator', 'being taught'],
  ['due-dropped', 'src/ascent/ascent.js', '    fell() {\n      dropWaits();\n', '    fell() {\n      dropWaits();\n      due.length = 0;\n', 'narrator', 'over a fall'],
  ['mark-kept', 'src/ascent/ascent.js', "if (coronationOwed() && m && !seen[m]) return toMaster(m, 'Your coronation');", "if (coronationOwed() && m) return toMaster(m, 'Your coronation');", 'waymark', 'coronation mark'],
  ['crown-not-home', 'src/ascent/coronation.js', '    master.home();\n', '', 'crown', 'not put back'],
  ['crown-one-side', 'src/ascent/coronation.js', 'const toSide = -(mark.side ?? -1);', 'const toSide = 1;', 'crown', 'mirrored'],
  ['zoom-uncarried', 'src/ascent/coronation.js', 'orbitCam.glideTo(yawOf(-1.15), 0.12, 2.8, 4.4);', 'orbitCam.glideTo(yawOf(-1.15), 0.12, 2.8);\n    orbitCam.zoomTo(4.4);', 'crown', 'zoom'],
  ['man-not-knelt', 'src/ascent/coronation.js', '    player.teleport(kx, kz);\n', '', 'crown', 'kneels'],
  ['inside-over', 'src/ascent/mentors.js', 'if (inRect(R, x, z, R.wall) && (y === undefined || y < R.top)) return true;', 'if (inRect(R, x, z, R.wall)) return true;', 'home', 'over the workshop'],
  ['homeward', 'src/main.js', ' || ascent.inside(player.pos.x, player.pos.z, player.pos.y)', '', 'home', 'beginHomeward'],
  ['tp-tells', 'src/proving/commands.js', "const unsaid = stoneShown() ? [] : ['stone', 'workshop'];", 'const unsaid = [];', 'tp', 'names the workshop'],
  ['stone-offered', 'src/ascent/ascent.js', "stone.spot.off = !stoneShown() || stone.state() !== 'shut' || before < 0;", "stone.spot.off = stone.state() !== 'shut' || before < 0;", 'knock', 'like any other'],
  ['crown-late', 'src/ascent/coronation.js', [['    holdCoronation(); // (the outfit follows the save: the crown is on his head from here)\n    crowned = true;\n', ''], ['    await beat(3.4);\n', '    await beat(3.4);\n    holdCoronation();\n    crowned = true;\n']], null, 'crown', '(crowned wanted)'],
  ['guard-in-posts', 'src/ascent/coronation.js', '      if (solidAt(world.colliders, x, z, 0.45, floor)) continue;\n', '', 'crown', 'a post in the line'],
  ['guard-any-storey', 'src/ascent/coronation.js', 'solidAt(world.colliders, x, z, 0.45, floor)', 'solidAt(world.colliders, x, z, 0.45)', 'crown', 'a beam a storey up'],
  // run 2a: the real yard and hall
  ['hinges-as-arts', 'src/ascent/ascent.js', "'knock', 'grind', 'tap', 'creak', 'shut']);", "'knock', 'grind', 'tap']);", 'places', 'creaking'],
  ['refusal-silent', 'src/ascent/ascent.js', "if (a.act(player) === 'in-the-way') say(`refused:${a.id}`, a.refused ?? 'Step clear of it first.');", 'a.act(player);', 'places', 'in its way'],
  ['act-unasked', 'src/ascent/ascent.js', "else if (typeof a.act === 'function') {", "else if (typeof a.act === 'function' && false) {", 'places', 'E at the gate'],
  ['places-unstepped', 'src/ascent/mentors.js', '    for (const id of MASTER_ORDER) places[id].update(dt, player);\n', '', 'places', 'E at the gate'],
  ['places-told-where', 'src/ascent/mentors.js', 'for (const id of MASTER_ORDER) places[id].update(dt, player);', 'for (const id of MASTER_ORDER) places[id].update(dt, player.pos);', 'places', 'a rider'],
  ['fx-withheld', 'src/ascent/mentors.js', 'const places = buildPlaces({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx });', 'const places = buildPlaces({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound });', 'places', 'cresset'],
  ['bench-roomless', 'src/ascent/mentors.js', ", off: true, ...(benchRoom ? { room: benchRoom } : {}) };", ', off: true };', 'places', "the hall's bench"],
  ['tip-aside', 'src/ascent/mentors.js', [['            s.velX += (dz / d) * k;\n', '            s.velX += (dx / d) * k;\n'], ['            s.velZ += -(dx / d) * k;\n', '            s.velZ += (dz / d) * k;\n']], null, 'places', 'tips'],
  ['idle-lost', 'src/ascent/mentors.js', '...(attending || speaking ? body.talk : body.idle),', '...(attending || speaking ? body.talk : {}),', 'places', 'tending'],
  ['within-old', 'src/ascent/ascent.js', '!masters[m].within(player.pos.x, player.pos.z, player.pos.y, 7)', '!masters[m].within(player.pos.x, player.pos.z, 7)', 'places', 'within 7 of'],
  ['old-yard', 'src/ascent/ascent.js', [["import { createMasters } from './mentors.js';\n", "import { createMasters } from './mentors.js';\nimport { createTrainer } from './trainer.js';\n"], ['  world.interactables.push(...masters.spots);\n', '  world.interactables.push(...masters.spots);\n  createTrainer({ scene, colliders: world.colliders, groundAt, sound, fx });\n']], null, 'places', "v5's old yard"],
].map(([name, file, from, to, only, caught]) => ({ name, file, edits: Array.isArray(from) ? from : [[from, to]], only, caught }));

if (process.argv.includes('--mutants')) {
  let missed = 0;
  const only = process.env.GLUE_MUTANTS?.split(','); // (some of them, by name)
  const chosen = only ? MUTANTS.filter((m) => only.includes(m.name)) : MUTANTS;
  for (const m of chosen) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, GLUE_MUTANT: JSON.stringify(m), GLUE_ONLY: m.only }, encoding: 'utf8', timeout: 900000, maxBuffer: 64 << 20 });
    const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
    // caught: the child failed, and on a fault of the kind this guard keeps (not merely any fault)
    const faulted = out.split(/\n\d+ faults?:\n/)[1]?.split('\n').filter((l) => l.startsWith('  ')) ?? [];
    const line = faulted.find((l) => l.includes(m.caught));
    const ok = r.status === 1 && !!line;
    if (!ok) missed += 1;
    console.log(`${ok ? 'caught' : 'MISSED'}  ${m.name.padEnd(18)} ${ok ? line.trim().slice(0, 150) : `(exit ${r.status}) ${out.split('\n').filter((l) => /^ {2}|Error/.test(l)).slice(0, 3).join(' / ').slice(0, 300)}`}`);
  }
  console.log(missed ? `${missed} of ${chosen.length} guards taken out went uncaught` : `all ${chosen.length} guards, each taken out in turn, caught by a check`);
  process.exit(missed ? 1 : 0);
}

// a mutant: its lines changed as its module is loaded (main.js is read as text: changed where it is read)
if (MUTANT && MUTANT.file !== 'src/main.js') {
  const hook = `const M = ${JSON.stringify(MUTANT)};
export async function load(url, context, next) {
  const out = await next(url, context);
  if (!url.endsWith('/' + M.file)) return out;
  const src = typeof out.source === 'string' ? out.source : new TextDecoder().decode(out.source);
  let changed = src;
  for (const [from, to] of M.edits) {
    if (!changed.includes(from)) throw new Error('mutant ' + M.name + ': its line is not in ' + M.file);
    changed = changed.replace(from, to);
  }
  return { ...out, source: changed };
}`;
  register(`data:text/javascript,${encodeURIComponent(hook)}`);
}

// src/ui/character.js is the UI builder's: where the one in this tree cannot link yet (v5's, which reads
// names the training no longer has), the glue is given a stand-in with the two names it calls.
let characterStood = false;
try {
  await import('../../src/ui/character.js?link');
} catch (e) {
  if (!/does not provide an export named/.test(String(e?.message))) throw e;
  characterStood = true;
  const stub = 'export function setCharacterView() {} export function characterStage() { return null; } export function renderCharacter() {} export function disposeCharacter() {}';
  register(`data:text/javascript,${encodeURIComponent(`export async function load(url, context, next) { return url.endsWith('/src/ui/character.js') ? { format: 'module', source: ${JSON.stringify(stub)}, shortCircuit: true } : next(url, context); }`)}`);
}

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, ROAD, regionAt } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const T = await import('../../src/ascent/mentorTalk.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { COMMANDS, Refusal } = await import('../../src/proving/commands.js');
const { STATIONS } = await import('../../src/ascent/bodies.js');

// a file of the game's, as text — as a mutant has it, when it is that file a mutant changes (its lines
// changed where they are read: the import graph and main.js are read here as text)
function source(file) {
  let src = readFileSync(`${ROOT}${file}`, 'utf8');
  if (MUTANT?.file === file) {
    for (const [from, to] of MUTANT.edits) {
      if (!src.includes(from)) throw new Error(`mutant ${MUTANT.name}: its line is not in ${file}`);
      src = src.replace(from, to);
    }
  }
  return src;
}
// every module of the game reached from `entry` by its imports (static and import('…') with a plain path)
function importsFrom(entry) {
  const seen = new Set();
  const todo = [entry];
  while (todo.length) {
    const file = todo.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    let src;
    try {
      src = source(file);
    } catch (e) {
      if (e?.code === 'ENOENT') continue;
      throw e;
    }
    for (const m of src.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)['"](\.{1,2}\/[^'"?]+)['"?]/g)) {
      const path = posix.normalize(posix.join(posix.dirname(file), m[1]));
      if (/\.m?js$/.test(path)) todo.push(path);
    }
  }
  return seen;
}

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const r2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : String(v));
const wall = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const settle = () => new Promise((resolve) => setImmediate(resolve));
const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a)); // (to −π..π)

// ---------- the world, and main.js's handle stood in ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const dummy = createDummy(world.dummy);

// what the game was asked to show and say, by every glue made here
const heard = []; // the speech box: { who, text, replies, aside }
const toasts = [];
const calls = []; // call-outs: { who, text }
const sounds = []; // [name, ...its words]
const numbers = []; // a blow's number, where it was shown: { x, y, z, damage }
const cam = []; // the eye's moves: [what, ...its words]
let answer = () => -1; // (line, replies) → which reply (-1: the last, the way out)
let leaveAt = null; // a line he walks off under (Esc as it is being said)
let place = 'village';
let talks = 0;
let visiting = false;
const LEFT = Symbol('the talk was left');

// (`own`: a glue of a sitting of its own — the waymark's — builds its places into a scene and lists of its own,
// so that its yard and hall, gate and door, stand in nobody else's way: one game boots one glue)
function makeGlue({ introductions = true, own = false } = {}) {
  const insides = createInsides(terrainHeight); // (each glue its own: the places add their floors and rooms to it)
  const where = own ? { scene: new THREE.Scene(), world: { ...world, colliders: [...world.colliders], interactables: [...world.interactables] } } : { scene, world };
  const made = [];
  const keys = [];
  const { createElement } = document;
  const listen = globalThis.addEventListener;
  document.createElement = (tag) => {
    const e = createElement(tag);
    made.push(e);
    return e;
  };
  globalThis.addEventListener = (type, fn) => type === 'keydown' && keys.push(fn);
  let glue;
  try {
    glue = initAscent({
      scene: where.scene,
      camera: null,
      player,
      world: where.world,
      rats,
      dummy,
      orbitCam: {
        getYaw: () => 0,
        shake() {},
        setView: (...a) => cam.push(['setView', ...a]),
        glideTo: (...a) => cam.push(['glideTo', ...a]),
        zoomTo: (...a) => cam.push(['zoomTo', ...a]),
        setGaze() {},
        getView: () => ({ yaw: 0, pitch: 0.3, dist: 6, taken: false }),
      },
      terrainHeight,
      toast: (text) => toasts.push(text),
      caption() {},
      callOut: (who, text) => calls.push({ who, text }),
      sfx: new Proxy({}, { get: (t, name) => (...a) => sounds.push([name, ...a]) }),
      showDamage: (x, y, z, damage) => numbers.push({ x, y, z, damage }),
      // (as ui/talk.js runs one: a talk LEFT stops its script at the line it was waiting on)
      runTalk: async (script, { onVoice } = {}) => {
        let lines = 0;
        try {
          await script({
            say: async (who, text, o = {}) => {
              if ((lines += 1) > 400) throw new Error(`a talk that never ends: ${heard.slice(-3).map((h) => h.text).join(' / ')}`);
              heard.push({ who, text, replies: o.replies ?? null, aside: o.aside ?? null });
              onVoice?.(who, true);
              if (leaveAt?.test(text)) throw LEFT;
              if (!o.replies) return undefined;
              const i = answer(text, o.replies);
              return Number.isInteger(i) && i >= 0 && i < o.replies.length ? i : o.replies.length - 1;
            },
            pause: async () => {},
          });
        } catch (e) {
          if (e !== LEFT) throw e;
          return false;
        }
        return true;
      },
      // (as main.js stages one: the keys withheld, the two turned to each other, all put back after)
      talkTo: async (npc, script) => {
        if (visiting) return null;
        visiting = true;
        talks += 1;
        player.setEnabled(false);
        player.route = null;
        player.attend = { x: npc.x, z: npc.z };
        npc.turnTo?.(player.pos.x, player.pos.z);
        try {
          return await script();
        } finally {
          player.attend = null;
          npc.turnBack?.();
          npc.nod?.();
          visiting = false;
          player.setEnabled(true);
        }
      },
      focusOn() {},
      isPanelOpen: () => false,
      place: () => place,
      onTheRoad: () => false,
      covered: () => false,
      hour: () => 13,
      introductions,
      insides,
    });
  } finally {
    document.createElement = createElement;
    globalThis.addEventListener = listen;
  }
  return { glue, insides, made, keys };
}

const MAIN = makeGlue();
let G = MAIN.glue; // the glue being stepped
player.groundAt = (x, z, fromY) => MAIN.insides.groundAt(x, z, fromY);
const stone = G.masters.gervase.place.stone;
const sill = MAIN.insides.groundAt(stone.knockAt.x, stone.knockAt.z, stone.face.y + 1);
const out = { x: Math.sin(stone.face.facing), z: Math.cos(stone.face.facing) }; // the way the stone's face looks

// the art bar's row and the title line (hudArts.js), made to keep what is written in them
const row = MAIN.made.find((e) => e.id === 'hud-arts');
const titleLine = MAIN.made.find((e) => e.id === 'hud-path');
let barMarkup = '';
let barHidden = null;
const nudged = [];
{
  const fill = Object.getOwnPropertyDescriptor(row, 'innerHTML').set;
  Object.defineProperty(row, 'innerHTML', {
    set(markup) {
      barMarkup = markup;
      fill.call(row, markup);
      row.children.forEach((tile, i) => {
        tile.classList = { add: (c) => c === 'nudge' && nudged.push(i + 1), remove() {}, toggle() {}, contains: () => false };
      });
    },
    get: () => barMarkup,
  });
  row.classList = { add() {}, remove() {}, contains: () => false, toggle: (c, on) => c === 'hidden' && (barHidden = !!on) };
}

// the world stepped by hand; between steps whatever was waiting on it is let run
async function stepOnce(dt) {
  player.update(dt, 0, world.colliders);
  G.update(dt);
  await settle();
}
async function step(seconds, dt = 1 / 30) {
  for (let t = 0; t < seconds - 1e-9; t += dt) await stepOnce(dt);
}
// a promise of the glue's (a talk, a scene) seen through: the world stepped until it is over
async function finish(p, max = 2, dt = 1 / 20) {
  let done = false;
  p.then(
    () => (done = true),
    () => (done = true)
  );
  for (let i = 0; i < 5 && !done; i++) await settle();
  for (let t = 0; t < max && !done; t += dt) await stepOnce(dt);
  want(done, `a talk or a scene did not end in ${max} s of the world`);
  return done ? p : null;
}
const put = (p) => {
  player.riding = null;
  player.respawn(p.x, p.z, p.y ?? Infinity);
  player.setEnabled(true);
  player.attend = null;
  player.route = null;
};
const press = (code, keys = MAIN.keys) => keys.forEach((fn) => fn({ code, target: null, repeat: false }));
const said = (re) => toasts.some((x) => (re instanceof RegExp ? re.test(x) : x === re));

// replies: the first of `wanted` that is offered, else the last (the way out)
const pick =
  (...wanted) =>
  (text, replies) => {
    for (const w of wanted) {
      const i = replies.findIndex((r) => (w instanceof RegExp ? w.test(r) : r === w));
      if (i >= 0) return i;
    }
    return -1;
  };
// one reply asked for once in the talk, the way out at every other menu
const once = (label) => {
  let done = false;
  return (text, replies) => {
    const i = done ? -1 : replies.findIndex((r) => (label instanceof RegExp ? label.test(r) : r === label));
    if (i >= 0) done = true;
    return i;
  };
};
const choose = pick(T.REPLY.want, T.REPLY.sure); // (the offer: "Will you be my mentor?" … "I am sure")
async function talk(id, policy, max = 2) {
  heard.length = 0;
  answer = policy;
  await finish(G.talkWithMaster(id), max);
  return [...heard];
}
// the script a talk ran, by the replies it first offered
function scriptOf(h) {
  const menu = h.find((x) => x.replies)?.replies ?? [];
  if (menu.includes('I am ready')) return 'ceremonyAsk';
  if (menu.includes(T.REPLY.want)) return 'offer';
  if (menu.includes('What comes next?')) return 'visit';
  if (menu.includes('Will you teach me?')) return 'pupilOf';
  if (menu.includes(T.REPLY.teach) || menu.includes(T.REPLY.others)) return 'peasant';
  return `none (${menu.join(' | ')})`;
}

// ---------- the save, set as each check wants it ----------
const st = S.getState();
const PEASANT = CONFIG.ranks[0].title;
const VIRTUES = ['ath', 'int', 'wis', 'inf'];
// levels with one path's virtue at n, the rest at 3
const lvFor = (pathId, n) => VIRTUES.map((k) => (k === P.PATHS[pathId].virtue ? n : 3));
function fresh({ rank = 'Squire', levels = [3, 3, 3, 3], mentor = null, training = {}, met = null, arc = null, crownOwed = false, folk = null } = {}) {
  for (const k of ['training', 'arc', 'met', 'folk']) delete st[k];
  st.rank = rank;
  st.stats = Object.fromEntries(VIRTUES.map((k, i) => [k, { level: levels[i], xp: 0 }]));
  st.coronationAt = crownOwed ? new Date(2026, 5, 1).toISOString() : null;
  if (mentor) st.training = { mentor, since: '2026-06-01', title: P.titleOf(st.stats, null, CONFIG.masters[mentor].path), learned: {}, keys: [null, null, null, null, null, null], ...training };
  if (met) st.met = met;
  if (arc) st.arc = arc;
  if (folk) st.folk = folk;
  S.commit('training', 'arc', 'stats');
  G.arts.reset();
  G.arc.reset();
  G.arts.readyAll();
}
// the stone shut again (as it shuts itself, but now): the man stood clear of its doorway
async function shut() {
  if (stone.state() === 'shut') return;
  put(G.places().gervase);
  await step(0.1);
  if (stone.state() === 'opening') await step(2.7);
  stone.close();
  await step(2.8);
  want(stone.state() === 'shut', `the stone would not shut (${stone.state()})`);
}
const sword1 = P.artsOf('sword')[0];
const device = P.artsOf('artificer').find((a) => P.builtAtBench(a));
const beforeDevice = Object.fromEntries(P.artsOf('artificer').filter((a) => a.slot < device.slot).map((a) => [a.id, '2026-06-01']));
const keysWith = (...ids) => [...ids, null, null, null, null, null, null].slice(0, 6);
const sections = [];
const section = (name, fn) => sections.push({ name, fn });

// ---------- the four masters in the world ----------
section('world', async () => {
  const PL = G.places();
  for (const id of MASTER_ORDER) {
    const m = G.masters[id];
    want(m.spot.id === id && m.bench.id === `${id}-bench`, `${id}: his E spots are ${m.spot.id} and ${m.bench.id}`);
    want(world.interactables.includes(m.spot) && world.interactables.includes(m.bench), `${id}: his spots are not among the world's`);
    want(G.owns(m.spot) && G.owns(m.bench) && G.owns({ id }) && G.owns({ id: `${id}-bench` }), `${id}: the glue does not own his spots`);
    want(m.spot.radius === CONFIG.masters[id].reach && Number.isFinite(m.spot.y) && Number.isFinite(m.bench.y), `${id}: his spot's reach ${m.spot.radius}, floor ${m.spot.y}, the bench's ${m.bench.y}`);
    const c = m.place.ceremony;
    want(Number.isFinite(c.x) && Number.isFinite(c.facing) && Math.abs(c.side) === 1, `${id}: no ceremony mark (${JSON.stringify(c)})`);
    want(m.targets.length === m.place.targets.length && m.targets.length >= 2 && m.targets.every((t, i) => Number.isFinite(t.y) && t.alive && t.kind === m.place.targets[i].kind && t.y === m.place.targets[i].y), `${id}: ${m.targets.length} targets at his place (${m.place.targets.length} in it), kinds ${m.targets.map((t) => t.kind).join(' ')}`);
    for (const k of [id, `${id}-bench`]) want(PL[k] && Number.isFinite(PL[k].x) && Number.isFinite(PL[k].y), `tp ${k}: no place (${JSON.stringify(PL[k])})`);
  }
  want(!!stone && G.owns(stone.spot) && world.interactables.includes(stone.spot) && stone.state() === 'shut', 'the knocking stone is not in the world, shut, and the glue\'s');
  want(G.masters.gervase.bench.room === 'workshop' && Math.abs(G.masters.gervase.bench.y - LAYOUT.masters.gervase.room.y) < 0.05, `Master Gervase's bench is not on the workshop's floor (${G.masters.gervase.bench.y}, room ${G.masters.gervase.bench.room})`);
  for (const k of ['yard', 'stone', 'workshop', 'wolves', 'boar', 'bandits']) want(PL[k] && Number.isFinite(PL[k].x), `tp ${k}: no place`);
  // a post struck rocks on its pivot, and settles
  const t = G.masters.warin.targets[0];
  sounds.length = 0;
  t.hit(4, t.x - 1, t.z);
  await step(0.1);
  const pivot = G.masters.warin.place.targets[0].pivot;
  const rocked = Math.abs(pivot.rotation.x) + Math.abs(pivot.rotation.z);
  await step(4);
  want(rocked > 0.01 && Math.abs(pivot.rotation.x) + Math.abs(pivot.rotation.z) < 0.01 && sounds.some((s) => s[0] === 'art' && s[1] === 'thud'), `a post struck: rocked ${r2(rocked)}, then ${r2(Math.abs(pivot.rotation.x))}`);
  console.log(`the four masters at their places${characterStood ? ' (src/ui/character.js stood in: the one in this tree does not link yet)' : ''}: their spots, benches, marks and posts`);
});

// ---------- the real places (run 2a): Sir Warin's yard, Lady Basilia's hall and court ----------
section('places', async () => {
  const yard = G.masters.warin.place;
  const hall = G.masters.basilia.place;
  want(yard.id === 'yard' && !yard.standIn && hall.id === 'hall' && !hall.standIn, `the yard and the hall are not built for real: ${MASTER_ORDER.map((id) => `${id} ${G.masters[id].place.id}${G.masters[id].place.standIn ? ' (stand-in)' : ''}`).join(', ')}`);

  // nothing builds v5's old yard: no module of the game's (followed from main.js) reaches trainer.js, and the one
  // training yard in the world is Sir Warin's, turned in its glade
  const reached = importsFrom('src/main.js');
  want(reached.has('src/scene/masters/yard.js') && reached.has('src/scene/masters/hall.js') && !reached.has('src/ascent/trainer.js'), `the game's modules (${reached.size}, from main.js): yard.js ${reached.has('src/scene/masters/yard.js')}, hall.js ${reached.has('src/scene/masters/hall.js')}, v5's old yard (trainer.js) ${reached.has('src/ascent/trainer.js')}`);
  const yards = [];
  scene.traverse((o) => o.name === 'training-yard' && yards.push(o));
  const inYard = (o) => {
    for (let p = o.parent; p; p = p.parent) if (p === yard.group) return true;
    return false;
  };
  want(yards.length === 1 && inYard(yards[0]), `v5's old yard is built: ${yards.length} training yards in the world, ${yards.filter(inYard).length} of them Sir Warin's in his glade`);

  // the places' own E spots: among the world's, the glue's, each with its act and its refusal, and none of them
  // one of main.js's own (it answers those before it asks the glue)
  const mainIds = new Set([...source('src/main.js').matchAll(/\ba\.id === '([\w-]+)'/g)].map((m) => m[1]));
  for (const sp of [...yard.spots, ...hall.spots]) {
    want(world.interactables.includes(sp) && G.owns(sp) && typeof sp.act === 'function' && typeof sp.refused === 'string' && !mainIds.has(sp.id), `${sp.id}: among the world's ${world.interactables.includes(sp)}, the glue's ${G.owns(sp)}, an act ${typeof sp.act}, a refusal ${typeof sp.refused}, one of main.js's own ids ${mainIds.has(sp.id)}`);
  }
  const gateSpot = hall.spots.find((sp) => sp.id === 'hall-gate');
  const doorSpot = hall.spots.find((sp) => sp.id === 'hall-door');
  want(!!gateSpot && !!doorSpot && yard.spots.length === 0, `the places' spots: ${[...yard.spots, ...hall.spots].map((sp) => sp.id).join(', ')}`);

  // ---- the gate: shut, it stops him; E opens it, creaking (the game's own sound, as loud as it is near) ----
  fresh({ rank: 'Squire' });
  const C = hall.court;
  const GX = (C.gate.x0 + C.gate.x1) / 2;
  const before = { x: GX, z: C.maxZ + C.wall + 1.6 }; // on the path, before the gate
  const inCourt = { x: GX, z: C.maxZ - 2.5 };
  const inGateway = { x: GX, z: C.maxZ + C.wall / 2 };
  const walk = async (to, seconds) => {
    player.walkRoute([to], () => {});
    await step(seconds);
    player.route = null;
  };
  put(before);
  await step(0.2);
  await walk(inCourt, 3);
  want(hall.gate.state === 'shut' && player.pos.z > C.maxZ, `the shut gate: ${hall.gate.state}, he walked to z ${r2(player.pos.z)} (its face ${C.maxZ + C.wall})`);
  put(before);
  await step(0.2);
  sounds.length = 0;
  G.interact(gateSpot);
  await step(2.2);
  const creak = sounds.find((x) => x[0] === 'creak');
  want(hall.gate.state === 'open' && !!creak && creak[1] > 0.5 && creak[1] <= 1 && !sounds.some((x) => x[0] === 'art'), `E at the gate: it is ${hall.gate.state}, creaking ${JSON.stringify(sounds)}`);
  await walk(inCourt, 4);
  want(dist(player.pos, inCourt) < 0.5, `through the open gate he did not reach the court (he stands at ${r2(player.pos.x)}, ${r2(player.pos.z)})`);
  // a rider is barred from it (the place is told of the man, not only where he stands)
  player.riding = { rider: player };
  await step(0.1);
  const barred = hall.gate.barred();
  player.riding = null;
  await step(0.1);
  want(barred && !hall.gate.barred(), `a rider at the open gate: barred ${barred}; on foot again ${hall.gate.barred()}`);
  // shut on a man in its way: refused, in the gate's own words — and it stands open
  put(inGateway);
  await step(0.2);
  toasts.length = 0;
  G.interact(gateSpot);
  await step(0.3);
  want(said(gateSpot.refused) && hall.gate.state === 'open', `E at the gate with him in its way: said ${JSON.stringify(toasts)}, the gate ${hall.gate.state}`);
  put(inCourt);
  await step(0.2);
  sounds.length = 0;
  G.interact(gateSpot);
  await step(2.2);
  want(hall.gate.state === 'shut' && sounds.some((x) => x[0] === 'shut'), `E at the open gate, clear of it: ${hall.gate.state}, ${JSON.stringify(sounds)}`);

  // ---- the hall's door: E, in, the room; refused in its way; shut from within ----
  const D = hall.hall.door;
  const HX = (D.x0 + D.x1) / 2;
  const onSteps = { x: HX, z: D.z1 + 1.2 };
  const inHall = { x: HX, z: D.z0 - 2.4 };
  put(onSteps);
  await step(0.2);
  sounds.length = 0;
  G.interact(doorSpot);
  await step(2);
  want(hall.door.state === 'open' && sounds.some((x) => x[0] === 'creak'), `E at the hall's door: ${hall.door.state}, ${JSON.stringify(sounds)}`);
  await walk(inHall, 4);
  const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
  want(dist(player.pos, inHall) < 0.5 && room === 'hall-hall' && Math.abs(player.pos.y - hall.floor) < 0.05, `through the hall's door: at ${r2(player.pos.x)}, ${r2(player.pos.y)}, ${r2(player.pos.z)} in ${room}`);
  put({ x: HX, z: (D.z0 + D.z1) / 2 });
  await step(0.2);
  toasts.length = 0;
  G.interact(doorSpot);
  await step(0.3);
  want(said(doorSpot.refused) && hall.door.state === 'open', `E at the door with him in its way: said ${JSON.stringify(toasts)}, the door ${hall.door.state}`);
  put(inHall);
  await step(0.2);
  G.interact(doorSpot);
  await step(2);
  want(hall.door.state === 'shut', `E at the open door from within: ${hall.door.state}`);
  // her bench is in the hall: offered only in its room; she stands out in her court, in no room
  const bench = G.masters.basilia.bench;
  want(bench.room === 'hall-hall' && MAIN.insides.roomAt(bench.x, bench.y + 0.5, bench.z)?.id === 'hall-hall' && G.masters.basilia.spot.room === undefined, `the hall's bench: room ${bench.room}; Lady Basilia's own spot: room ${G.masters.basilia.spot.room}`);
  // ...where her squire builds his device, on the hall's floor
  fresh({ rank: 'Squire', mentor: 'basilia', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice, building: device.id } });
  put(G.places()['basilia-bench']);
  await step(0.2);
  const offered = !bench.off && bench.label === `build the ${device.name}` && Math.abs(player.pos.y - hall.floor) < 0.05;
  G.interact(bench);
  await step(2.6);
  want(offered && !!S.getTraining().learned[device.id], `Lady Basilia's squire at her bench in the hall: offered ${offered} (“${bench.label}”, he stands at ${r2(player.pos.y)}), the ${device.name} built ${!!S.getTraining().learned[device.id]}`);

  // ---- Lady Basilia at her brazier, tending it ----
  const b = G.masters.basilia;
  const post = hall.post;
  const coals = { x: post.x + Math.sin(post.facing) * STATIONS.basilia.brazier.ahead, z: post.z + Math.cos(post.facing) * STATIONS.basilia.brazier.ahead };
  const intents = [];
  const animate = b.body.anim.update;
  b.body.anim.update = (dt, intent) => {
    intents.push(intent);
    return animate.call(b.body.anim, dt, intent);
  };
  try {
    put({ x: post.x + 3, z: post.z + 2 }); // (within her watch)
    await step(0.5);
    const g = b.body.group;
    const i = intents.at(-1);
    want(dist(g.position, post) < 0.01 && Math.abs(g.position.y - post.y) < 0.01 && Math.abs(angle(g.rotation.y - post.facing)) < 0.01 && dist(coals, hall.brazier) < 0.01, `Lady Basilia is not at her brazier: at ${r2(g.position.x)}, ${r2(g.position.y)}, ${r2(g.position.z)} facing ${r2(g.rotation.y)}; her coals wanted at ${r2(coals.x)}, ${r2(coals.z)}, the brazier at ${r2(hall.brazier.x)}, ${r2(hall.brazier.z)}`);
    want(i?.chore === 'tend' && !!i.gaze && !i.speak, `Lady Basilia at her post, nobody talking with her, is not tending her brazier: ${JSON.stringify(i)}`);
    await talk('basilia', pick('Not today', 'Goodbye'));
    await step(2.5);
    want(intents.at(-1)?.chore === 'tend' && Math.abs(angle(g.rotation.y - post.facing)) < 0.01, `after a talk Lady Basilia is not back tending her brazier: ${JSON.stringify(intents.at(-1))}, facing ${r2(g.rotation.y)}`);
  } finally {
    b.body.anim.update = animate;
  }

  // ---- the targets: their kinds, their floors, their pivots; a swing at each lands, its number over it ----
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3();
  const tilt = (pivot) => {
    pivot.updateWorldMatrix(true, false);
    pivot.getWorldQuaternion(q);
    return up.set(0, 1, 0).applyQuaternion(q);
  };
  const Y = LAYOUT.masters.warin.yard;
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8) });
  for (const [id, kinds] of [
    ['warin', 'pell pell pell butt'],
    ['basilia', 'straw straw straw'],
  ]) {
    const m = G.masters[id];
    want(m.targets.map((t) => t.kind).join(' ') === kinds, `${id}'s targets: ${m.targets.map((t) => t.kind).join(' ')} (${kinds} wanted)`);
    for (let i = 0; i < m.targets.length; i++) {
      const t = m.targets[i];
      const pivot = m.place.targets[i].pivot;
      const what = `${id}'s ${t.kind} ${i + 1}`;
      const floor = MAIN.insides.groundAt(t.x, t.z, t.y + 0.5);
      const at = new THREE.Vector3();
      pivot.getWorldPosition(at);
      pivot.parent.getWorldQuaternion(q);
      const parentTurn = q.angleTo(new THREE.Quaternion());
      want(Math.abs(t.y - floor) < 0.02 && dist(at, t) < 0.01 && Math.abs(at.y - t.y) < 0.01 && parentTurn < 1e-6 && tilt(pivot).y > 0.99999, `${what}: on ${r2(t.y)} (the floor there ${r2(floor)}), its pivot at ${r2(at.x)}, ${r2(at.y)}, ${r2(at.z)}, turned ${r2(parentTurn)} in the world`);
      // struck from two sides in turn, it tips away from each blow — in the world, not about the place's own axes
      for (const [ax, az] of [
        [1, 0],
        [0.6, -0.8],
      ]) {
        t.hit(4, t.x - ax, t.z - az);
        await step(0.1);
        const top = tilt(pivot);
        const along = top.x * ax + top.z * az;
        const aside = Math.abs(top.x * az - top.z * ax);
        want(along > 0.02 && aside < along * 0.2, `${what}, struck going (${ax}, ${az}): it tips ${r2(along)} away from the blow and ${r2(aside)} aside`);
        await step(4);
      }
      // a swing of his weapon from a pace before it (a straw man from the side it faces, the yard's from its middle)
      const way = id === 'basilia' ? { x: 1, z: 0 } : { x: Y.x - t.x, z: Y.z - t.z };
      const n = Math.hypot(way.x, way.z);
      const from = { x: t.x + (way.x / n) * (t.r + 0.9), z: t.z + (way.z / n) * (t.r + 0.9), y: t.y };
      put(from);
      await step(0.2);
      player.faceYaw(Math.atan2(t.x - player.pos.x, t.z - player.pos.z));
      let struck = 0;
      const hit = t.hit;
      t.hit = (...a) => ((struck += 1), hit.apply(t, a));
      numbers.length = 0;
      try {
        G.swing();
      } finally {
        t.hit = hit;
      }
      const shown = numbers.find((x) => x.x === t.x && x.z === t.z);
      want(struck === 1 && !!shown && Math.abs(shown.y - (t.y + t.top + 0.4)) < 1e-6, `${what}: a swing from ${r2(dist(player.pos, t))} before it struck it ${struck} times, its number at ${r2(shown?.y)} (${r2(t.y + t.top + 0.4)} wanted)`);
      await step(4);
    }
  }

  // ---- the yard's cresset burns for a man near it (the place is handed the glue's fx) ----
  {
    const fire = yard.yard.brazier;
    const flame = G.fx.flame;
    let puffs = 0;
    G.fx.flame = (...a) => ((puffs += 1), flame.apply(G.fx, a));
    try {
      put(G.places()['warin-bench']);
      await step(1);
      const near = puffs;
      puffs = 0;
      put(LAYOUT.playerSpawn);
      await step(1);
      want(near >= 8 && puffs === 0, `the yard's cresset: ${near} puffs of flame in a second ${r2(dist(G.places()['warin-bench'], fire))} from it, ${puffs} from the hovel`);
    } finally {
      G.fx.flame = flame;
    }
  }

  // ---- an art just taught, tried within 7 of his mentor's place (out past the yard's rails): praised ----
  {
    fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8) });
    put(G.places().warin);
    await step(0.3);
    let stage = 0;
    await talk('warin', (text, replies) => {
      if (stage === 0 && replies.includes('Teach me something')) return (stage = 1), replies.indexOf('Teach me something');
      const i = stage === 1 ? replies.findIndex((r) => r.startsWith(`${sword1.name} (`)) : -1;
      if (i >= 0) stage = 2;
      return i;
    });
    const lx = -(Y.halfX + 1.5 + 2.5); // (4 past the rails' own pad, out of the open side)
    const out = { x: Y.x + lx * Math.cos(Y.turn), z: Y.z - lx * Math.sin(Y.turn) };
    const ground = terrainHeight(out.x, out.z);
    want(!yard.within(out.x, out.z, ground) && yard.within(out.x, out.z, ground, 7), `the spot out past the yard's open side: within the yard ${yard.within(out.x, out.z, ground)}, within 7 of it ${yard.within(out.x, out.z, ground, 7)}`);
    put(out);
    await step(0.3);
    calls.length = 0;
    G.arts.readyAll();
    want(G.arts.use(S.keysOf().indexOf(sword1.id) + 1), `the ${sword1.name}, just taught, was not cast out past the yard's rails`);
    await step(1.2);
    want(calls.some((c) => c.who === masterWho('warin') && T.VOICES.warin.praise(sword1).includes(c.text)), `an art just taught, tried 4 past the yard's rails (within 7 of them): Sir Warin says nothing (${JSON.stringify(calls)})`);
  }
  console.log("the real places: no old yard; the hall's gate and door on E, creaking, refused in their own words, barred to a rider; a device built at the bench in the hall; Lady Basilia tending her brazier; pells, butt and straw men on their floors, tipped away from each blow, struck with their numbers over them; the cresset; praise within 7 of the rails");
});

// ---------- which script each master runs ----------
section('scripts', async () => {
  for (const id of MASTER_ORDER) {
    const other = MASTER_ORDER.find((q) => q !== id);
    const at = G.places()[id];
    for (const [script, setup, policy] of [
      ['peasant', { rank: PEASANT, levels: [2, 2, 2, 2] }, pick('Goodbye')],
      ['offer', { rank: 'Squire' }, pick('Not today')],
      ['visit', { mentor: id }, pick('Goodbye')],
      ['pupilOf', { mentor: other }, pick('Goodbye')],
    ]) {
      fresh(setup);
      put(at);
      const h = await talk(id, policy);
      want(scriptOf(h) === script, `${id}: ${script} wanted for a ${setup.rank ?? 'Squire'} (mentor ${setup.mentor ?? 'none'}), ${scriptOf(h)} heard`);
    }
    // a crown owed: his mentor asks it first; put off, the visit goes on in his own "What else?"
    fresh({ rank: 'King', levels: [18, 18, 17, 17], mentor: id, crownOwed: true });
    put(at);
    let h = await talk(id, pick('Not yet', 'Goodbye'));
    const menus = h.filter((x) => x.replies);
    want(scriptOf(h) === 'ceremonyAsk' && menus[1]?.text === T.afterCrown(id) && menus[1].replies.includes('What comes next?') && S.coronationOwed(), `${id}: a crown owed and put off — ${scriptOf(h)}, then “${menus[1]?.text}”`);
    // a King with no mentor: the offer — and the crown at his next talk with the mentor he chose
    fresh({ rank: 'King', levels: [18, 18, 17, 17], crownOwed: true });
    put(at);
    h = await talk(id, choose, 30); // (Master Gervase shows his squire the way in after it: the world is stepped for it)
    want(scriptOf(h) === 'offer' && S.mentorId() === id && S.coronationOwed() && !S.isCrowned(), `${id}: a King with no mentor — ${scriptOf(h)}, mentor ${S.mentorId()}, crowned ${S.isCrowned()}`);
    put(G.places()[id]);
    h = await talk(id, pick('I am ready'), 40);
    want(scriptOf(h) === 'ceremonyAsk' && S.isCrowned(), `${id}: at the next talk his mentor does not crown him (${scriptOf(h)}, crowned ${S.isCrowned()})`);
    want(dist(G.masters[id].where(), G.masters[id].place.post) < 0.01, `${id}: not back at the post after the crowning`);
  }
  console.log('the scripts: peasant, offer, visit, pupilOf and the asking first, for each master; a King with no mentor crowned at the next talk');
});

// ---------- a lesson lands on the key the narrator names ----------
section('lessons', async () => {
  const learnedOf = (ids) => Object.fromEntries(ids.map((id) => [id, '2026-06-01']));
  const two = (path) => P.artsOf(path).slice(0, 2).map((a) => a.id);
  for (const full of [false, true]) {
    const ids = full ? [...two('sword'), ...two('wizard'), ...two('sorcerer')] : [two('sword')[0], two('sorcerer')[0]];
    fresh({ rank: 'Squire', levels: [30, 30, 30, 30], mentor: 'idonea', training: { learned: learnedOf(ids), keys: keysWith(...ids), focus: null } });
    put(G.places().idonea);
    const art = P.teachable(P.levelsOf(st.stats), st.training.learned, null).find((a) => !P.builtAtBench(a));
    const firstEmpty = S.firstEmptyKey();
    let stage = 0;
    const h = await talk('idonea', (text, replies) => {
      if (stage === 0 && replies.includes('Teach me something')) return (stage = 1), replies.indexOf('Teach me something');
      const i = stage === 1 ? replies.findIndex((r) => r.startsWith(`${art.name} (`)) : -1;
      if (i >= 0) stage = 2;
      return i;
    });
    const aside = h.find((x) => x.aside?.startsWith(`You have learned ${art.name}.`))?.aside ?? '';
    const key = Number(/Press (\d) to use it/.exec(aside)?.[1] ?? 0) || null;
    const onKey = S.keysOf().indexOf(art.id) + 1 || null;
    want(!!S.getTraining().learned[art.id], `${art.name} was not taught (${scriptOf(h)})`);
    want(key === onKey && onKey === (full ? null : firstEmpty) && (full ? /Character page/.test(aside) : true), `${art.name} is on key ${onKey}; the narrator names ${key ? `key ${key}` : 'none'} (“${aside}”)${full ? ' with all six full' : ''}`);
  }
  console.log('a lesson: on the first empty key, the key the narrator names — or none with all six full, and the Character page named');
});

// ---------- the narrator, by the world's clock ----------
section('narrator', async () => {
  // no word over the art his mentor is that moment teaching; the arts that stand ready behind it are told
  fresh({ rank: 'Squire', levels: [10, 10, 10, 10] });
  put(G.places().idonea);
  await step(6); // (the load's own word, said and done with)
  toasts.length = 0;
  await talk('idonea', choose);
  const taught = Object.keys(S.getTraining()?.learned ?? {}).map(P.artById);
  const behind = P.teachable(P.levelsOf(st.stats), S.getTraining().learned, S.artToBuild());
  await step(2.2);
  const news = toasts.filter((x) => /has new arts? for you/.test(x));
  want(taught.length === 1 && !news.some((x) => x.includes(taught[0].name)), `over the choosing the narrator announced the art being taught: ${news.join(' / ')}`);
  want(news.length === 1 && behind.every((a) => news[0].includes(a.name)), `the arts behind the first lesson (${behind.map((a) => a.name).join(', ')}) are not told: ${JSON.stringify(news)}`);

  // a rank's word waits on the world's clock (not the wall's), and outlasts a fall and a journey
  fresh({ rank: PEASANT, levels: [2, 2, 2, 2] });
  await step(0.2);
  toasts.length = 0;
  st.rank = 'Squire';
  S.commit('stats');
  await wall(1600);
  const early = said(T.became());
  await step(1.0);
  const tooSoon = said(T.became());
  await step(0.6);
  want(!early && !tooSoon && said(T.became()), `the Squire's word: on the wall ${early}, 1 s of the world ${tooSoon}, 1.6 s ${said(T.became())}`);
  toasts.length = 0;
  st.rank = 'Knight';
  S.commit('stats');
  G.fell();
  await step(1.6);
  want(said(T.risen('Knight')), `the Knight's word is lost over a fall: ${toasts.join(' / ')}`);
  toasts.length = 0;
  st.rank = 'Lord';
  S.commit('stats');
  place = 'campus';
  G.onPlace('campus');
  await wall(300);
  place = 'village';
  G.onPlace('village');
  await step(1.6);
  want(said(T.risen('Lord')), `the Lord's word is lost over a journey: ${toasts.join(' / ')}`);
  console.log('the narrator: no word over the art being taught, the arts behind it told; its words by the world\'s clock, kept over a fall and a journey');
});

// ---------- the bench: a device built where his mentor teaches ----------
section('bench', async () => {
  const benches = (id) => MASTER_ORDER.map((q) => `${q}:${G.masters[q].bench.off ? 'off' : G.masters[q].bench.label}`).join(' ');
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice, building: device.id } });
  put(G.places()['warin-bench']);
  await step(0.2);
  want(benches() === MASTER_ORDER.map((q) => `${q}:${q === 'warin' ? `build the ${device.name}` : 'off'}`).join(' '), `a device waiting for Sir Warin's squire, offered at: ${benches()}`);
  // another master's bench: nothing
  put(G.places()['idonea-bench']);
  await step(0.2);
  sounds.length = 0;
  G.interact(G.masters.idonea.bench);
  await step(3);
  want(player.mode === 'normal' && S.artToBuild() === device.id && !sounds.some((s) => s[0] === 'tap'), `another master's bench built the ${device.name} (mode ${player.mode}, waiting ${S.artToBuild()})`);
  // his mentor's: a fall in the middle of the work builds nothing
  put(G.places()['warin-bench']);
  await step(0.2);
  G.interact(G.masters.warin.bench);
  want(player.mode === 'art', 'he does not set to work at his mentor\'s bench');
  await wall(400);
  await step(1.0);
  G.fell();
  await step(3);
  want(S.artToBuild() === device.id && !S.getTraining().learned[device.id], 'a device half built when he fell was built all the same');
  put(G.places()['warin-bench']);
  await step(0.2);
  toasts.length = 0;
  sounds.length = 0;
  G.interact(G.masters.warin.bench);
  await step(2.0);
  const early = !!S.getTraining().learned[device.id];
  await step(0.6);
  const key = S.keysOf().indexOf(device.id) + 1 || null;
  want(!early && !!S.getTraining().learned[device.id] && said(T.builtLine(device, key)) && sounds.filter((s) => s[0] === 'tap').length === 4, `the ${device.name} at Sir Warin's bench: early ${early}, built ${!!S.getTraining().learned[device.id]}, told ${said(T.builtLine(device, key))}`);
  // Master Gervase's squire builds his in the workshop, on its floor
  fresh({ rank: 'Squire', mentor: 'gervase', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice, building: device.id, shown: '2026-06-01' } });
  put(G.places()['gervase-bench']);
  await step(0.2);
  want(!G.masters.gervase.bench.off && player.pos.y < LAYOUT.masters.gervase.room.top, `Master Gervase's bench: off ${G.masters.gervase.bench.off}, he stands at ${r2(player.pos.y)}`);
  G.interact(G.masters.gervase.bench);
  await step(2.6);
  want(!!S.getTraining().learned[device.id], `the ${device.name} was not built at Master Gervase's bench`);
  console.log(`the bench: the ${device.name} built at his mentor's bench only, in its 2.3 s of the world, not by a man who fell`);
});

// ---------- the knocking stone ----------
section('knock', async () => {
  const before = { x: stone.face.x + out.x * 1.2, z: stone.face.z + out.z * 1.2 };
  const behind = { x: stone.face.x - out.x * 1.6, z: stone.face.z - out.z * 1.6, y: sill };
  // not shown (his squire, or another's who was), or no squire at all: a stone like any other
  for (const [who, setup] of [
    ['Master Gervase\'s squire, not shown', { mentor: 'gervase' }],
    ['another master\'s squire', { mentor: 'warin', training: { shown: '2026-06-01' } }],
    ['a man with no mentor', {}],
  ]) {
    fresh(setup);
    await shut();
    put(before);
    await step(0.2);
    const n = talks;
    G.interact(stone.spot);
    await step(3);
    want(stone.spot.off && talks === n && stone.state() === 'shut', `${who}: the stone is not a stone like any other (E ${stone.spot.off ? 'off' : 'offered'}, ${talks - n} knocks, ${stone.state()})`);
  }
  // shown: E before its face walks him to where a knock is made, he knocks, it opens
  fresh({ mentor: 'gervase', training: { shown: '2026-06-01' } });
  await shut();
  put(behind);
  await step(0.2);
  want(stone.spot.off, 'the knock is offered from behind the stone');
  put(before);
  await step(0.2);
  want(!stone.spot.off, 'a man shown the stone is not offered the knock');
  sounds.length = 0;
  let knocked = false;
  G.interact(stone.spot);
  for (let t = 0; t < 3; t += 1 / 30) {
    await stepOnce(1 / 30);
    knocked ||= player.knocking >= 0;
  }
  want(knocked && sounds.some((s) => s[0] === 'knock') && sounds.some((s) => s[0] === 'grind') && stone.state() !== 'shut' && dist(player.pos, stone.knockAt) < 0.6, `the knock: knocked ${knocked}, ${sounds.map((s) => s[0]).join(',')}, the stone ${stone.state()}, he stands ${r2(dist(player.pos, stone.knockAt))} from where a knock is made`);
  await step(2.8);
  want(stone.state() === 'open', `the stone, knocked on: ${stone.state()}`);
  // knocked away from it while he knocks (a blow): it does not open
  await shut();
  put(before);
  await step(0.2);
  G.interact(stone.spot);
  for (let t = 0; t < 3 && player.knocking < 0; t += 1 / 30) await stepOnce(1 / 30);
  player.pos.x += out.x * 2;
  player.pos.z += out.z * 2;
  await step(2);
  want(stone.state() === 'shut', `knocked away from the stone mid-knock, it opened (${stone.state()})`);
  // a fall in the middle of it: the knock is over, the stone shut
  put(before);
  await step(0.2);
  G.interact(stone.spot);
  await step(0.4);
  G.fell();
  await step(2);
  want(stone.state() === 'shut' && !visiting, `a fall mid-knock: the stone ${stone.state()}, the talk ${visiting ? 'still staged' : 'over'}`);
  console.log('the stone: opened by a knock from a man shown it, before its face — to no one else, not from behind, not to a man knocked away');
});

// ---------- the showing ----------
const SHOW_BEATS = [0.8, 0.9, 3.2, 0.8, 2.8, 3.2, 4.2, 0.8];
const ends = (beats) => beats.reduce((a, b) => [...a, (a.at(-1) ?? 0) + b], []);
async function showing({ cutAt = null, how = 'fall', hold = false } = {}) {
  fresh({ mentor: 'gervase' });
  await shut();
  put(G.places().gervase);
  await step(0.2);
  heard.length = 0;
  calls.length = 0;
  sounds.length = 0;
  answer = once('Show me the way in');
  const g = G.masters.gervase;
  const r = { shownAt: null, openedAt: null, early: false, placed: null, man: null, busy: false, held: true };
  const p = G.talkWithMaster('gervase');
  let done = false;
  p.then(() => (done = true));
  await settle();
  const marks = ends(SHOW_BEATS);
  const dt = 1 / 20;
  let t = 0;
  let cut = false;
  let held = 0;
  while (!done && t < 30) {
    if (cutAt !== null && !cut && t >= cutAt) {
      cut = true;
      if (how === 'fall') G.fell();
      else {
        place = 'campus';
        G.onPlace('campus');
        await settle();
        place = 'village';
        G.onPlace('village');
      }
      await settle();
      continue;
    }
    // Esc: Settings opened, the world not stepped — the wall's time passes, the showing's does not
    if (hold && held < marks.length && t >= marks[held] - 0.3) {
      held += 1;
      const c = calls.length;
      const s = stone.state();
      const sh = S.stoneShown();
      await wall(150);
      r.held &&= calls.length === c && stone.state() === s && S.stoneShown() === sh;
    }
    await stepOnce(dt);
    t += dt;
    const sh = S.stoneShown();
    const s = stone.state();
    if (sh && r.shownAt === null) r.shownAt = t;
    if (s !== 'shut' && r.openedAt === null) r.openedAt = t;
    if (s !== 'shut' && !sh) r.early = true;
    r.busy ||= G.busy();
    if (!r.placed && dist(g.where(), g.place.post) > 0.5) {
      r.placed = g.where();
      r.man = { x: player.pos.x, y: player.pos.y, z: player.pos.z, facing: player.facing };
    }
  }
  r.done = done;
  r.lines = calls.filter((c) => c.who === masterWho('gervase')).map((c) => c.text);
  r.home = dist(g.where(), g.place.post) < 0.01;
  r.shown = S.stoneShown();
  r.busyAfter = G.busy();
  r.sounds = sounds.map((s) => s[0]);
  return r;
}
section('showing', async () => {
  const lines = T.VOICES.gervase.showing;
  const r = await showing();
  const f = stone.face;
  const along = { x: out.z, z: -out.x };
  const side = Math.sign((stone.knockAt.x - f.x) * along.x + (stone.knockAt.z - f.z) * along.z) || 1;
  const there = { x: f.x + out.x * 0.9 - along.x * side * 1.3, z: f.z + out.z * 0.9 - along.z * side * 1.3 };
  want(r.done && r.shown, `the showing: never shown (over ${r.done}, shown ${r.shown})`);
  want(!r.early && r.shownAt !== null && r.shownAt === r.openedAt, `he was not shown as the stone began to open (shown at ${r2(r.shownAt)} s, opening at ${r2(r.openedAt)} s)`);
  want(r.lines.join(' | ') === [lines.knock, lines.opens, lines.below].join(' | '), `Master Gervase's lines at the showing: ${r.lines.join(' | ')}`);
  want(!!r.placed && dist(r.placed, there) < 0.05, `Master Gervase is not stood beside the stone for the showing (${JSON.stringify(r.placed)}, wanted ${r2(there.x)}, ${r2(there.z)})`);
  want(!!r.man && dist(r.man, stone.knockAt) < 0.1 && Math.abs(r.man.y - sill) < 0.25 && Math.abs(angle(r.man.facing - stone.knockAt.facing)) < 0.05, `the man is not stood where a knock is made: ${JSON.stringify(r.man)}`);
  want(r.sounds.includes('knock') && r.sounds.includes('grind'), `the showing's sounds: ${r.sounds.join(',')}`);
  want(r.busy && !r.busyAfter && r.home, `the showing: a deed's lock held off ${r.busy}, after ${r.busyAfter}; Master Gervase home ${r.home}`);
  let h = await talk('gervase', pick('Goodbye'));
  want(!h.find((x) => x.replies)?.replies.includes('Show me the way in'), 'shown, he is still offered “Show me the way in”');
  // cut short at every beat: before the stone begins to open, not shown (and offered again); after, his
  const marks = ends(SHOW_BEATS);
  const opening = marks[3];
  for (let i = 0; i < marks.length; i++) {
    const cutAt = ((i ? marks[i - 1] : 0) + marks[i]) / 2;
    const how = i % 2 ? 'journey' : 'fall';
    const c = await showing({ cutAt, how });
    const kept = cutAt > opening;
    want(c.done && c.shown === kept && c.home && !c.busyAfter, `the showing cut short by ${how} at ${r2(cutAt)} s: shown ${c.shown} (${kept} wanted), Master Gervase home ${c.home}, busy ${c.busyAfter}`);
    if (!kept) {
      h = await talk('gervase', pick('Goodbye'));
      want(!!h.find((x) => x.replies)?.replies.includes('Show me the way in'), `cut short at ${r2(cutAt)} s, “Show me the way in” is not offered again`);
    }
  }
  // the world held (Esc: Settings open) at every beat: it waits, and is his after
  const e = await showing({ hold: true });
  want(e.held && e.shown && e.lines.length === 3, `the world held at every beat: held ${e.held}, shown ${e.shown}, ${e.lines.length} lines`);
  console.log(`the showing: shown as the stone begins to open (${r2(opening)} s in); cut short at each of its ${marks.length} beats, before that not shown and offered again, after it kept; held, it waits`);
});

// ---------- his title, his outfit ----------
section('title', async () => {
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8) });
  put(G.places().warin);
  await step(0.3);
  want(S.titlePath() === 'sword' && G.armor.worn().path === 'sword' && titleLine.textContent === P.PATHS.sword.name, `a Swordsman: title ${S.titlePath()}, outfit ${G.armor.worn().path}, the line “${titleLine.textContent}”`);
  toasts.length = 0;
  // another virtue passes his (set by hand: 'title' alone is emitted, as settleTitle does)
  st.stats[P.PATHS.wizard.virtue] = { level: 12, xp: 0 };
  const changed = S.settleTitle();
  await settle();
  want(changed === 'wizard' && G.armor.worn().path === 'wizard' && player.armor === S.armorShare() && titleLine.textContent === P.PATHS.wizard.name, `the title became ${changed}, and he is not re-dressed: outfit ${G.armor.worn().path}, the line “${titleLine.textContent}”`);
  await step(1.0);
  const early = said(T.titleChanged('wizard'));
  await step(0.6);
  want(!early && said(T.titleChanged('wizard')), `the title's word: early ${early}, said ${said(T.titleChanged('wizard'))}`);
  console.log('his title: on \'title\' alone he is re-dressed, his title line follows, and the word is said a moment later');
});

// ---------- the keys: X, an empty key, a room's peace ----------
section('keys', async () => {
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8), training: { learned: { [sword1.id]: '2026-06-01' }, keys: keysWith(sword1.id) } });
  put(G.places().warin);
  await step(0.4);
  // the bar: key 1 his art, the others empty tiles with their numbers and nothing else
  want(barHidden === false && barMarkup.includes(`data-art="${sword1.id}" data-slot="1"`) && barMarkup.includes('<div class="art-tile" data-slot="2" data-state="empty"><span class="art-key">2</span></div>'), `the bar: ${barMarkup.slice(0, 300)}`);
  toasts.length = 0;
  nudged.length = 0;
  press('Digit2');
  want(said(/^Nothing on this key/) && nudged.includes(2) && player.mode === 'normal', `an empty key pressed: said ${said(/^Nothing on this key/)}, blinked ${JSON.stringify(nudged)}`);
  // X before any spell: told he has none, and nothing changes
  toasts.length = 0;
  press('KeyX');
  want(S.focusInHand() === null && said(T.noFocus('warin')), `X before a spell: in hand ${S.focusInHand()}, said ${JSON.stringify(toasts)}`);
  // a Swordsman who learned a spell: the wand in hand, and X goes round
  const spell = P.artsOf('wizard')[0];
  st.stats[P.PATHS.wizard.virtue] = { level: Math.min(7, Math.max(3, spell.level)), xp: 0 };
  S.commit('stats');
  want(!!S.learnArt(spell.id) && S.titlePath() === 'sword' && S.focusInHand() === 'wand', `a Swordsman who learns ${spell.name}: title ${S.titlePath()}, in hand ${S.focusInHand()}`);
  toasts.length = 0;
  const round = [];
  for (let i = 0; i < 4; i++) {
    press('KeyX');
    round.push(S.focusInHand());
  }
  want(round.join(',') === 'book,staff,,wand' && said(T.focusLine('book')) && said(/^Your weapon is back in your hand/), `X: ${round.join(',')}; said ${toasts.join(' / ')}`);
  // a room's own peace, said in its own words (upstairs among Dame Idonea's books, when it is built)
  const sp = LAYOUT.playerSpawn;
  MAIN.insides.addRoom({ id: 'bench-peace', minX: sp.x - 3, maxX: sp.x + 3, minZ: sp.z - 3, maxZ: sp.z + 3, ceilY: 60, dist: 3, peace: 'Not among the books.' });
  put(sp);
  await step(0.3);
  toasts.length = 0;
  press('Digit1');
  want(said('Not among the books.') && player.mode === 'normal', `an art in a room of peace: said ${JSON.stringify(toasts)} — not in its own words`);
  // no mentor: no keys — nothing is said, nothing blinks, no bar
  fresh({ rank: 'Squire' });
  put(G.places().warin);
  await step(0.3);
  toasts.length = 0;
  nudged.length = 0;
  press('Digit1');
  press('Digit2');
  want(toasts.length === 0 && nudged.length === 0 && barHidden === true, `with no mentor the keys say ${JSON.stringify(toasts)}, blink ${JSON.stringify(nudged)}, the bar hidden ${barHidden}`);
  console.log('the keys: an empty key says so and blinks; X refused before a spell, round after; a room\'s peace in its own words; no mentor, no keys');
});

// ---------- tp ----------
section('tp', async () => {
  const PL = G.places();
  const R = LAYOUT.masters.gervase.room;
  for (const [k, s] of Object.entries(PL)) {
    put(s);
    await step(0.05);
    want(Number.isFinite(player.pos.y) && (s.y === undefined || Math.abs(player.pos.y - s.y) < 0.35), `tp ${k}: he stands at ${r2(player.pos.y)}, the place's floor is ${r2(s.y)}`);
  }
  // from where tp sets him down, each master's E and his bench's are in reach, on his floor, in his room
  for (const id of MASTER_ORDER) {
    for (const [k, spot] of [
      [id, G.masters[id].spot],
      [`${id}-bench`, G.masters[id].bench],
    ]) {
      put(PL[k]);
      await step(0.05);
      const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
      want(dist(player.pos, spot) <= spot.radius && Math.abs(player.pos.y - spot.y) <= 1.3 && (spot.room ?? null) === room, `tp ${k}: ${r2(dist(player.pos, spot))} from the spot (reach ${spot.radius}), floors ${r2(player.pos.y)}/${r2(spot.y)}, room ${room}/${spot.room ?? null}`);
    }
  }
  put(PL.workshop);
  await step(0.05);
  want(MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id === 'workshop' && Math.abs(player.pos.y - R.y) < 0.1, `tp workshop: at ${r2(player.pos.y)}, in ${MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id}`);
  // the command itself (src/proving/commands.js)
  const tp = COMMANDS.find((c) => c.name === 'tp');
  const moves = [];
  const game = { place: () => 'village', world, ascent: G, steed: () => null, abed: () => false, moveTo: (x, z, y) => moves.push({ x, z, y }) };
  const run = (words) => {
    try {
      return tp.run(words, game);
    } catch (e) {
      if (e instanceof Refusal) return `REFUSED ${e.message}`;
      throw e;
    }
  };
  const same = (a, b) => !!a && !!b && a.x === b.x && a.z === b.z && a.y === b.y;
  fresh({ mentor: 'gervase' });
  let reply = run(['warin', 'bench']);
  want(reply === `He stands at ${masterWho('warin')}’s workbench.` && same(moves.at(-1), PL['warin-bench']), `tp warin bench: “${reply}”, set down at ${JSON.stringify(moves.at(-1))}`);
  reply = run(['Idonea']);
  want(reply === `He stands before ${masterWho('idonea')}.` && same(moves.at(-1), PL.idonea), `tp Idonea: “${reply}”`);
  reply = run(['nowhere']);
  want(/^REFUSED Where\?/.test(reply) && /\bwarin bench\b/.test(reply) && !/workshop|\bstone\b/.test(reply), `tp to nowhere, before he is shown the way in: the list names the workshop or the stone — ${reply}`);
  want(!/workshop|\bstone\b/i.test(tp.about), `tp's own words name the workshop or the stone: ${tp.about}`);
  reply = run(['workshop']);
  want(reply === 'He stands at the workshop.' && same(moves.at(-1), PL.workshop), `tp workshop (typed): “${reply}”`);
  fresh({ mentor: 'gervase', training: { shown: '2026-06-01' } });
  reply = run(['nowhere']);
  want(/\bworkshop\b/.test(reply) && /\bstone\b/.test(reply), `tp to nowhere, shown the way in: the list leaves out the stone or the workshop — ${reply}`);
  console.log(`tp: ${Object.keys(PL).length} places, each on its floor; every master and bench in reach from his; the command's words, the workshop named only to a man shown it`);
});

// ---------- the walk home from within a master's walls ----------
section('home', async () => {
  const L = LAYOUT.masters;
  const mid = (r) => ({ x: (r.minX + r.maxX) / 2, z: (r.minZ + r.maxZ) / 2 });
  const H = L.idonea.house;
  const C = L.basilia.court;
  const Hall = L.basilia.hall;
  const R = L.gervase.room;
  const St = L.gervase.stair;
  const land = (p) => terrainHeight(p.x, p.z);
  const atZ = (z) => St.y0 + (St.y1 - St.y0) * ((z - St.minZ) / (St.maxZ - St.minZ)); // (the stair's floor there)
  const stairAt = (z) => ({ x: (St.minX + St.maxX) / 2, z });
  for (const [where, p, y, inside] of [
    ['in Dame Idonea’s house, downstairs', mid(H), H.floor, true],
    ['in her house, upstairs', mid(H), H.floor + 3.2, true],
    ['before her door', { x: mid(H).x, z: H.maxZ + 3 }, land({ x: mid(H).x, z: H.maxZ + 3 }), false],
    ['in Lady Basilia’s court', mid(C), land(mid(C)), true],
    ['in her hall', mid(Hall), Hall.floor, true],
    ['outside her gate', { x: mid(C).x, z: C.maxZ + 3 }, land({ x: mid(C).x, z: C.maxZ + 3 }), false],
    ['in the workshop', mid(R), R.y, true],
    ['on the ground over the workshop', mid(R), surfaceHeight(mid(R).x, mid(R).z), false],
    ['halfway down its stair', stairAt((St.minZ + St.maxZ) / 2), atZ((St.minZ + St.maxZ) / 2), true],
    ['at the top of its stair, behind the stone', stairAt(St.maxZ - 0.1), atZ(St.maxZ - 0.1), true],
    ['over the stair’s covered end', stairAt(St.minZ + 0.4), surfaceHeight(stairAt(St.minZ + 0.4).x, St.minZ + 0.4), false],
    ['before the stone', stone.knockAt, sill, false],
    ['in Sir Warin’s yard (no walls)', L.warin.yard, land(L.warin.yard), false],
    ['by the hovel', LAYOUT.playerSpawn, land(LAYOUT.playerSpawn), false],
  ]) {
    want(G.inside(p.x, p.z, y) === inside, `${where} (${r2(p.x)}, ${r2(y)}, ${r2(p.z)}): within a master's walls ${G.inside(p.x, p.z, y)}, ${inside} wanted${where.includes('over the workshop') ? ' — a man on the ground over the workshop is not in it' : ''}`);
  }
  // main.js asks it: a spent man within those walls is hurried home in a fade
  const src = source('src/main.js');
  const body = /function beginHomeward\(\) \{([^]*?)\n\}/.exec(src)?.[1] ?? '';
  const hurried = /\n {2}if \(([^\n]*)\) \{\n {4}\/\/ far from home/.exec(body)?.[1] ?? '';
  want(hurried.includes('ascent.inside(player.pos.x, player.pos.z, player.pos.y)'), `main.js beginHomeward: a spent man within a master's walls is not hurried home (its test: ${hurried || 'not found'})`);
  console.log('the walk home: within each master\'s walls (two storeys, a court, a hall, a workshop and its stair) and not beside them; main.js hurries him home from there');
});

// ---------- the Coronation at each of the four marks ----------
const CROWN_BEATS = [0.8, 3.6, 0.7, 2.7, 4.7, 3.1, 3.4, 4.6, 0.8];
const CROWNED_AT = ends(CROWN_BEATS)[5]; // (the crown is set on his head as the sixth beat ends)
const guardUp = () => scene.children.filter((o) => o.name === 'coronation-guard').length;
async function crownAt(id, { cutAt = null, how = 'fall', side = null, dt = 1 / 10 } = {}) {
  fresh({ rank: 'King', levels: [18, 18, 17, 17], mentor: id, crownOwed: true });
  put(G.places()[id]);
  await step(0.2);
  const m = G.masters[id];
  const mark = m.place.ceremony;
  const kept = mark.side;
  if (side !== null) mark.side = side;
  cam.length = 0;
  calls.length = 0;
  toasts.length = 0;
  const r = { placed: null, man: null, guard: 0, kneeling: false, busy: true, crownedAt: null };
  const p = G.crown();
  let done = false;
  let answered = null;
  p.then((v) => {
    done = true;
    answered = v;
  });
  await settle();
  let t = 0;
  try {
    while (!done && t < 30) {
      if (cutAt !== null && t >= cutAt) {
        if (how === 'fall') G.fell();
        else {
          place = 'campus';
          G.onPlace('campus');
          await settle();
          place = 'village';
          G.onPlace('village');
        }
        cutAt = null;
        await settle();
        continue;
      }
      await stepOnce(dt);
      t += dt;
      if (!done) r.busy &&= G.busy();
      if (!r.placed && t >= 1) {
        r.placed = m.where();
        r.man = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      }
      r.guard = Math.max(r.guard, guardUp());
      r.kneeling ||= player.mode === 'art' && player.art?.anim === 'kneel';
      if (S.isCrowned() && r.crownedAt === null) r.crownedAt = t;
    }
  } finally {
    mark.side = kept;
  }
  await step(0.3);
  r.done = done;
  r.answered = answered;
  r.home = dist(m.where(), m.place.post) < 0.01 && Math.abs(angle(m.where().facing - m.place.post.facing)) < 0.01;
  r.guardAfter = guardUp();
  r.busyAfter = G.busy();
  r.mode = player.mode;
  r.owed = S.coronationOwed();
  r.crowned = S.isCrowned();
  r.cam = [...cam];
  r.calls = calls.map((c) => `${c.who}: ${c.text}`);
  r.mark = mark;
  return r;
}
section('crown', async () => {
  for (const id of MASTER_ORDER) {
    const r = await crownAt(id, { dt: 1 / 50 });
    const mark = r.mark;
    const f = mark.facing;
    const ground = MAIN.insides.groundAt(mark.x, mark.z);
    const kneel = { x: mark.x + Math.sin(f) * 1.75, z: mark.z + Math.cos(f) * 1.75 };
    const words = T.ceremonyWords(id, S.heroName());
    // the mark's floor: its own y where the place gives one (the yard's, the hall's), else the land there (the
    // house's and the workshop's give none: coronation.js falls back to it) — out of doors, nothing built over it
    const floor = mark.y ?? ground;
    want(mark.y === undefined || (Number.isFinite(mark.y) && Math.abs(mark.y - ground) < 0.02), `${id}: the mark's own floor ${r2(mark.y)}, the ground there ${r2(ground)}`);
    want(r.done && r.answered === true && r.crowned && !r.owed, `${id}: the Coronation did not crown him (over ${r.done}, answered ${r.answered})`);
    // (each beat ends on the first step at or past it: a step late at most, a beat)
    want(r.crownedAt !== null && r.crownedAt > CROWNED_AT - 1e-6 && r.crownedAt < CROWNED_AT + 6 / 50 + 1e-6, `${id}: crowned at ${r2(r.crownedAt)} s of the world (${r2(CROWNED_AT)} wanted)`);
    want(!!r.placed && dist(r.placed, mark) < 0.01 && Math.abs(angle(r.placed.facing - f)) < 0.01, `${id}: the master is not stood on his mark (${JSON.stringify(r.placed)})`);
    want(!!r.man && dist(r.man, kneel) < 0.3 && Math.abs(r.man.y - floor) < 0.3, `${id}: the man is not where he kneels, on the mark's floor (${JSON.stringify(r.man)}, wanted ${r2(kneel.x)}, ${r2(floor)}, ${r2(kneel.z)})`);
    // (a real place keeps its mark's aisle clear for all eight: its own check stood them)
    const men = G.masters[id].place.standIn ? 6 : 8;
    want(r.kneeling && r.guard >= men && r.busy, `${id}: kneeling ${r.kneeling}, ${r.guard} of the guard (${men} wanted), a deed's lock held off ${r.busy}`);
    want(r.home && r.guardAfter === 0 && !r.busyAfter && r.mode === 'normal', `${id}: after it the master is not put back (home ${r.home}), ${r.guardAfter} of the guard left, busy ${r.busyAfter}, mode ${r.mode}`);
    want(r.calls.includes(`${masterWho(id)}: ${words.kneel}`) && r.calls.includes(`${masterWho(id)}: ${words.rise}`), `${id}: his words over him: ${r.calls.join(' / ')}`);
    // the eye: on the mark's side (−1, his right: v5's moves), every zoom carried on its glide
    const glides = r.cam.filter((c) => c[0] === 'glideTo');
    const offsets = [r.cam.find((c) => c[0] === 'setView'), ...glides].map((c) => r2(angle(c?.[1] - f)));
    want(offsets.join(' ') === ['0.20', '-0.12', '-1.15', '-1.35', '-0.08'].map((v) => r2(Number(v) * -mark.side)).join(' '), `${id}: the eye's yaws about the aisle: ${offsets.join(' ')}`);
    want(!r.cam.some((c) => c[0] === 'zoomTo') && glides.every((c) => Number.isFinite(c[4])), `${id}: a zoom not carried on its glide: ${JSON.stringify(r.cam)}`);
  }
  // the guard keeps out of what is solid on the mark's floor, and only that: a post in its line leaves that
  // man out; a beam a storey over the floor does not
  {
    const mark = G.masters.warin.place.ceremony;
    const f = mark.facing;
    const floor = MAIN.insides.groundAt(mark.x, mark.z);
    const first = { x: mark.x + Math.sin(f) * 2.9 - Math.cos(f) * 2.05, z: mark.z + Math.cos(f) * 2.9 + Math.sin(f) * 2.05 }; // (the first man's spot)
    const all = (await crownAt('warin', { cutAt: 1.5 })).guard;
    want(all === 8, `the guard at Sir Warin's mark, nothing in its way: ${all} men`);
    for (const [what, c, men] of [
      ['a post in the line', { x: first.x, z: first.z, r: 0.3 }, all - 1],
      ['a beam a storey up', { x: first.x, z: first.z, r: 0.3, y0: floor + 3, y1: floor + 6 }, all],
    ]) {
      world.colliders.push(c);
      try {
        const r = await crownAt('warin', { cutAt: 1.5 });
        want(r.guard === men, `the guard about ${what}: ${r.guard} men (${men} wanted)`);
      } finally {
        world.colliders.splice(world.colliders.indexOf(c), 1);
      }
    }
  }
  // the mark on his left (side +1): every move mirrored
  {
    const r = await crownAt('warin', { side: 1, cutAt: 1.5 });
    const f = r.mark.facing;
    const offsets = [r.cam.find((c) => c[0] === 'setView'), r.cam.find((c) => c[0] === 'glideTo')].map((c) => r2(angle(c?.[1] - f)));
    want(offsets.join(' ') === '-0.20 0.12', `the eye for a mark on the master's left is not mirrored: ${offsets.join(' ')}`);
  }
  // cut short at every beat: before the crown, still owed; after it, crowned — the place put back either way
  const marks = ends(CROWN_BEATS);
  let n = 0;
  for (const id of MASTER_ORDER) {
    for (let i = 0; i < marks.length; i++) {
      const cutAt = ((i ? marks[i - 1] : 0) + marks[i]) / 2;
      const how = (i + n) % 2 ? 'journey' : 'fall';
      const r = await crownAt(id, { cutAt, how });
      const crowned = cutAt > CROWNED_AT;
      want(r.done && r.crowned === crowned && r.owed === !crowned && r.answered === crowned, `${id}, cut short by ${how} at ${r2(cutAt)} s: crowned ${r.crowned}, owed ${r.owed} (${crowned ? 'crowned' : 'still owed'} wanted)`);
      want(r.home && r.guardAfter === 0 && !r.busyAfter && r.mode === 'normal', `${id}, cut short at ${r2(cutAt)} s: the place not put back — the master home ${r.home}, ${r.guardAfter} of the guard, busy ${r.busyAfter}, mode ${r.mode}`);
    }
    n += 1;
  }
  console.log(`the Coronation at the four marks: the master on his mark and put back, the man kneeling on its floor, the eye on its side; crowned ${r2(CROWNED_AT)} s in, by the world's clock; cut short at each of its ${marks.length} beats, owed or crowned as it stood`);
});

// ---------- v5's: E, praise, the militia, the saddle, the crossbow ----------
section('v5', async () => {
  // E waits while his body is still an art's
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8), training: { learned: { [sword1.id]: '2026-06-01' }, keys: keysWith(sword1.id) } });
  put(G.places().warin);
  await step(0.3);
  let n = talks;
  answer = pick('Goodbye');
  want(G.arts.use(1) && player.mode === 'art', `the ${sword1.name} was not cast`);
  G.interact(G.masters.warin.spot);
  await settle();
  want(talks === n, 'a talk with his mentor began in the middle of an art');
  await step(3);
  G.interact(G.masters.warin.spot);
  for (let i = 0; i < 5; i++) await settle();
  want(talks === n + 1 && !visiting, `E at his mentor, on his feet again: ${talks - n} talks`);
  // an art just taught, tried at his mentor's place: a word from him a moment after
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8) });
  put(G.places().warin);
  await step(0.3);
  let stage = 0;
  await talk('warin', (text, replies) => {
    if (stage === 0 && replies.includes('Teach me something')) return (stage = 1), replies.indexOf('Teach me something');
    const i = stage === 1 ? replies.findIndex((r) => r.startsWith(`${sword1.name} (`)) : -1;
    if (i >= 0) stage = 2;
    return i;
  });
  calls.length = 0;
  G.arts.readyAll();
  want(G.arts.use(S.keysOf().indexOf(sword1.id) + 1), `the ${sword1.name}, just taught, was not cast`);
  await step(1.2);
  want(calls.some((c) => c.who === masterWho('warin') && T.VOICES.warin.praise(sword1).includes(c.text)), `an art tried before his mentor: ${JSON.stringify(calls)}`);
  // the militia: offered once in his mentor's visit, never among the work's replies
  const folk = Object.fromEntries(Array.from({ length: CONFIG.arc.militia.friends }, (_, i) => [`folk${i}`, { met: true }]));
  fresh({ rank: CONFIG.arc.militia.rank, mentor: 'warin', levels: lvFor('sword', 12), folk });
  let h = await talk('warin', once('Is there work for me?'));
  want(!h.some((x) => x.replies?.filter((r) => r === 'Raise the militia').length > 1) && !h.some((x) => x.replies?.includes('Raise the militia') && !x.replies.includes('What comes next?')), `the militia offered twice, or among the work's replies: ${h.filter((x) => x.replies).map((x) => x.replies.join('|')).join(' / ')}`);
  h = await talk('warin', once('Raise the militia'));
  want(S.militiaRaised(), 'the militia was not raised from his mentor\'s visit');
  // nothing of his fights on from the saddle
  const springald = P.artsOf('artificer').find((a) => a.id === 'springald');
  const all = Object.fromEntries(P.artsOf('artificer').map((a) => [a.id, '2026-06-01']));
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('artificer', 30), training: { learned: all, keys: keysWith('springald', 'crossbow') } });
  put(G.places().warin);
  await step(0.3);
  want(G.arts.use(1), 'the Springald was not set');
  await step(2.5);
  const set = G.arts.state().turrets;
  toasts.length = 0;
  player.riding = { rider: player };
  G.update(1 / 30);
  player.riding = null;
  G.update(1 / 30);
  want(set === 1 && G.arts.state().turrets === 0 && said(/^As you mount, what you had set down is put away/), `mounted, his ${springald?.name ?? 'Springald'} fights on: ${JSON.stringify(G.arts.state())}`);
  // the crossbow raised for its shot, put away when a journey or a fall cuts the shot short
  for (const cut of ['a journey', 'a fall']) {
    put(G.places().warin);
    await step(0.3);
    G.arts.readyAll();
    const raised = G.arts.use(2) && player.implement === 'crossbow';
    await step(0.3);
    if (cut === 'a journey') {
      place = 'campus';
      G.onPlace('campus');
    } else G.fell();
    await settle();
    const inHand = player.implement;
    if (cut === 'a journey') {
      place = 'village';
      G.onPlace('village');
    }
    await step(0.5);
    want(raised && inHand === null && player.implement === null, `the crossbow raised (${raised}), and ${cut} mid-shot: in his hands ${JSON.stringify(inHand)}, then ${JSON.stringify(player.implement)}`);
  }
  console.log('v5\'s: E waits for an art; an art tried before his mentor praised; the militia offered once; the saddle; the crossbow put away');
});

// ---------- the waymark (a sitting of its own: what he has seen this sitting is the waymark's) ----------
section('waymark', async () => {
  const W = makeGlue({ introductions: true, own: true });
  const kept = G;
  G = W.glue;
  const labels = [];
  const mark = (what) => {
    const m = G.waymark();
    if (m) {
      labels.push(m.label);
      const a = m.at();
      want(Number.isFinite(a?.x) && Number.isFinite(a?.y) && Number.isFinite(a?.z), `${what}: the mark's place has no height (${JSON.stringify(a)})`);
    }
    return m;
  };
  const sp = { x: LAYOUT.playerSpawn.x + 5, z: LAYOUT.playerSpawn.z + 5 }; // (out of the room of peace made above)
  try {
    want(regionAt(sp.x, sp.z) === 'village', `the bench's village spot is in ${regionAt(sp.x, sp.z)}`);
    fresh({ rank: 'Squire' });
    put(sp);
    await step(0.1);
    place = 'campus';
    want(G.waymark() === null, 'a mark away from the village\'s world');
    place = 'village';
    // a crown owed: “Your coronation”, at his mentor — put away once he has been to him
    fresh({ rank: 'King', levels: [18, 18, 17, 17], mentor: 'basilia', crownOwed: true });
    put(sp);
    await step(0.1);
    let m = mark('a crown owed');
    want(m?.id === 'basilia' && m.label === 'Your coronation', `a crown owed: the mark ${m?.id} “${m?.label}”`);
    await talk('basilia', pick('Not yet', 'Goodbye'));
    m = mark('a crown put off');
    want(m === null, `the coronation mark is still shown after he has been to his mentor (${m?.id} “${m?.label}”)`);
    // a lesson his mentor has for him
    fresh({ rank: 'Squire', levels: [10, 10, 10, 10], mentor: 'idonea' });
    put(sp);
    await step(0.1);
    m = mark('a lesson waiting');
    want(m?.id === 'idonea' && m.label === masterWho('idonea'), `a lesson waiting: the mark ${m?.id} “${m?.label}”`);
    await talk('idonea', pick('Goodbye'));
    want(mark('after the visit') === null, 'the lesson\'s mark is still shown after he has been to his mentor');
    // a choosing owed: the nearest master he has not been to this sitting, then the next
    fresh({ rank: 'Squire' });
    put(sp);
    await step(0.1);
    const nearest = (ids) => [...ids].sort((a, b) => dist(player.pos, G.masters[a].spot) - dist(player.pos, G.masters[b].spot))[0];
    m = mark('a choosing owed');
    const first = nearest(['warin', 'gervase']);
    want(m?.id === first && m.label === masterWho(first), `a choosing owed: the mark ${m?.id} (${first}, the nearest not yet been to, wanted)`);
    await talk(m?.id ?? first, pick('Not today'));
    const second = first === 'warin' ? 'gervase' : 'warin';
    m = mark('the next');
    want(m?.id === second, `then the mark ${m?.id} (${second} wanted)`);
    await talk(second, pick('Not today'), 30);
    want(mark('all four been to') === null, 'all four been to: a mark is still shown');
    // the work in hand: out on the road, its site; in the village only once he has asked after it
    fresh({ rank: 'Squire', mentor: 'warin', arc: { wolves: { taken: '2026-06-01' } } });
    put(sp);
    await step(0.1);
    want(mark('the work, not asked after') === null, 'the work taken on another day is marked in the village before he asks after it');
    const road = ROAD.at(70);
    put(road);
    await step(0.1);
    m = mark('on the road');
    want(regionAt(road.x, road.z) === 'road' && m?.id === 'site-wolves', `on the road (${regionAt(road.x, road.z)}): the mark ${m?.id}`);
    put(sp);
    await talk('warin', once('Is there work for me?'));
    m = mark('asked after');
    want(m?.id === 'site-wolves', `asked after the work: the mark ${m?.id}`);
    // a device waiting: his mentor's bench
    fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice, building: device.id } });
    put(sp);
    await step(0.1);
    m = mark('a device waiting');
    want(m?.id === 'warin-bench' && m.label === 'The workbench', `a device waiting: the mark ${m?.id} “${m?.label}”`);
    // Master Gervase's squire: the master who will show him the way in; shown, the stone; below, the bench
    fresh({ rank: 'Squire', mentor: 'gervase', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice, building: device.id } });
    put(sp);
    await step(0.1);
    m = mark('not shown');
    want(m?.id === 'gervase' && m.label === masterWho('gervase'), `a device waiting, not shown the way in: the mark ${m?.id} “${m?.label}”`);
    st.training.shown = '2026-06-01';
    S.commit('training');
    m = mark('shown');
    want(m?.id === 'workshop-stone' && m.label === 'The stone' && Math.abs(m.at().y - sill) < 0.3, `shown the way in: the mark ${m?.id} “${m?.label}”`);
    put(G.places()['gervase-bench']);
    await step(0.1);
    m = mark('below');
    want(m?.id === 'gervase-bench' && m.label === 'The workbench', `down in the workshop: the mark ${m?.id} “${m?.label}”`);
    want(!labels.some((l) => /workshop/i.test(l)), `a mark names the workshop: ${labels.join(' / ')}`);
  } finally {
    G = kept;
  }
  // a quiet sitting (?intro=0): no mark at all
  const Q = makeGlue({ introductions: false, own: true });
  fresh({ rank: 'Squire' });
  put(sp);
  want(Q.glue.waymark() === null, 'a quiet sitting shows a mark');
  console.log(`the waymark: ${labels.length} marks looked at — a crown, a lesson, a choosing (nearest first), the work, the bench, the stone — each put away once he has been there; none names the workshop`);
});

// ---------- run ----------
for (const s of sections) {
  if (ONLY && !ONLY.includes(s.name)) continue;
  await s.fn();
}
if (faults.length) {
  console.log(`\n${faults.length} fault${faults.length === 1 ? '' : 's'}:`);
  for (const f of faults) console.log(`  ${f}`);
  process.exit(1);
}
console.log(`\nall good${ONLY ? ` (${ONLY.join(', ')})` : ''}`);
process.exit(0);
