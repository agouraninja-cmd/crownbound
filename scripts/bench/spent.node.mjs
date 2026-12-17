// THE SPENT DAY, main.js's own machinery stepped in plain node (a dev tool, not the game):
//   node scripts/bench/spent.node.mjs
// main.js's spent-day lines (`abed`, `keysWithheld`, `beginHomeward`, `tuckIn`, `hurryHome`, `goToRest`, `rouse`,
// `SETTLED`, `stepSpent` and the walk home's `watch`) are cut out of main.js's TEXT, as tutor.node.mjs cuts its staging, and run
// together over a stood-in player, world and clock of this file's own. Each case sets him where the review found him
// (RULINGS R43, review finding 4-1) and steps main.js's loop as main.js does — stepSpent(dt) once a frame, the timers
// on a clock of our own — and reads what came of it. It proves:
//   · out of strength IN THE SADDLE (on the east road, on Martia's racecourse) he is sent home at once, as a man on
//     foot far from home is: the long way told in a fade, down from her (at once), she stood at her tether, and he
//     lies abed under the rest card (before R43 the saddle's mode kept him waiting for ever, the keys his, no word);
//   · …and so SEATED (a chair of Martia's, the university's desk: player mode 'desk');
//   · on foot by his own door he still WALKS home (the old way, unchanged): a route to the doorstep, no fade;
//   · mid-swing, mid-leap, in the water he still waits (stepSpent begins nothing until he is settled), and the
//     keys are NOT withheld for that wait alone: a panel shut over it gives him his keys back (main.js's panel
//     callback is `player.setEnabled(!opened && !keysWithheld())`), so a spent man is never left frozen;
//   · once homeward or abed the keys are withheld as ever (the panel shut gives him nothing);
//   · strength back while he waits (a deed's sheet): up, with no walk home begun;
//   · main.js's own texts this rests on: the panel callback's line, and the walk home's test (glue.node.mjs reads
//     its master's-walls half; this reads the saddle and the seat).
// Owner: group PLAY of the mend (RULINGS R43). It pins main.js's stepSpent / keysWithheld / beginHomeward lines.
import { readFileSync } from 'node:fs';

const MAIN = readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n'); // (a Windows checkout's line ends)

let checks = 0;
let failed = 0;
function want(ok, what) {
  checks++;
  if (!ok) {
    failed++;
    console.log(`FAIL: ${what}`);
  }
  return ok;
}
const say = (o) => JSON.stringify(o);

// from the line holding `from` through the lone `}` that closes the block it opens (or the line itself)
function piece(from) {
  const found = MAIN.indexOf(from);
  if (found < 0) throw new Error(`main.js has no "${from}" — this bench must be taught its new shape`);
  const at = MAIN.lastIndexOf('\n', found) + 1;
  const eol = MAIN.indexOf('\n', found);
  if (!/\{\s*$/.test(MAIN.slice(at, eol))) return MAIN.slice(at, eol);
  const close = /\n\};?\n/.exec(MAIN.slice(eol));
  return MAIN.slice(at, eol + close.index + close[0].length);
}
const staging = [
  piece('const abed = () =>'),
  piece('const keysWithheld = () =>'),
  piece('const watch = {'),
  piece('function beginHomeward() {'),
  piece('function tuckIn() {'),
  piece('function hurryHome() {'),
  piece('function goToRest() {'),
  piece('function rouse(line = null) {'),
  // (the list of settled stances is R43's: a main.js from before it has none and its stepSpent names none, so the
  // bench still runs there and shows each check that fails, rather than stopping at the missing line)
  MAIN.includes('const SETTLED = ') ? piece('const SETTLED = ') : '',
  piece('function stepSpent(dt) {'),
].join('\n');

// the home world's few marks the walk home reads (the numbers are the village's: the hovel by the origin)
const DOOR = { x: -6, z: 3 };
const WAKE = { x: -8.5, z: 3.2 };
const BED = { x: -8.7, z: 3.4, facing: 0 };
const TETHER = { x: -9.5, z: 5.6 };

// one world: main.js's lines over a stood-in player at `at`, in `mode`, on `steed` or not, `pending` spent
function world({ at, mode = 'normal', riding = false, airborne = false, place = 'village', pending = true, panel = false, inside = false, stamina = 0 }) {
  let now = 0;
  const timers = []; // { due, fn, id }
  let nextId = 1;
  const setTimeout = (fn, ms) => {
    const id = nextId++;
    timers.push({ due: now + Math.max(0, ms | 0), fn, id });
    return id;
  };
  const clearTimeout = (id) => {
    const i = timers.findIndex((t) => t.id === id);
    if (i >= 0) timers.splice(i, 1);
  };
  const seen = { toasts: [], prompts: [], dismounted: null, steedStood: null, lay: null, routed: null, entered: null, aborted: [], talkLeft: 0, rest: 0, body: new Set() };
  const steed = riding ? { x: at.x + 0.5, z: at.z, rider: null } : null;
  const player = {
    pos: { x: at.x, y: 0, z: at.z },
    mode: riding ? 'ride' : mode,
    riding: riding ? steed : null,
    airborne,
    hp: 10,
    route: null,
    invulnerable: false,
    enabled: true,
    setEnabled(v) {
      this.enabled = !!v;
    },
    isEnabled() {
      return this.enabled;
    },
    dropHaul() {},
    dismount({ atOnce = false } = {}) {
      seen.dismounted = { atOnce, at: now };
      this.riding = null;
      this.mode = 'normal';
    },
    lieDownAt(bed) {
      seen.lay = { ...bed, at: now };
      this.riding = null;
      this.mode = 'sleep';
      this.pos.x = bed.x;
      this.pos.z = bed.z;
    },
    startSleep() {
      this.mode = 'sleep';
    },
    respawn(x, z) {
      this.mode = 'normal';
      this.pos.x = x;
      this.pos.z = z;
    },
    walkRoute(points, onArrive) {
      seen.routed = seen.routed ?? points.map((p) => ({ x: p.x, z: p.z }));
      this.route = { points, onArrive };
    },
  };
  if (riding) steed.rider = player;
  let st = stamina; // the pool: 0 is spent
  let panelOpen = panel;
  const scope = {
    setTimeout,
    clearTimeout,
    player,
    world: { door: { x: DOOR.x, z: DOOR.z, isOpen: false, toggle() { this.isOpen = !this.isOpen; } }, wakeSpot: WAKE, bedRest: BED, colliders: [] },
    martia: { abortAll: (why) => seen.aborted.push(why), holdsKeys: () => false },
    ascent: { inside: () => inside },
    leaveTalk: () => seen.talkLeft++,
    showPrompt: (p) => seen.prompts.push(p),
    toast: (line, kind) => seen.toasts.push({ line, kind }),
    insideHovel: () => false,
    planPath: (cols, from, to) => [{ x: to.x, z: to.z }],
    sfx: { creak() {} },
    fadeEl: { classList: { add: () => seen.body.add('fade'), remove: () => seen.body.delete('fade') } },
    document: { body: { classList: { add: (c) => seen.body.add(c), remove: (c) => seen.body.delete(c) } } },
    enterPlace: (to) => (seen.entered = to),
    steed,
    TETHER_HOME: TETHER,
    standSteed: (m) => {
      seen.steedStood = { x: m.x, z: m.z };
      steed.x = m.x;
      steed.z = m.z;
    },
    staminaSpent: () => st <= 0,
    isPanelOpen: () => panelOpen,
    setRestVisible() {},
    drawRest: () => seen.rest++,
    showRest: () => seen.rest++,
    dailyDoneToday: () => false,
    orbitCam: { unlock() {} },
    introPlaying: () => false,
    classHoldsKeys: () => false,
  };
  const W = new Function(
    ...Object.keys(scope),
    `'use strict';
    let resting = false, homeward = false, spentPending = ${pending ? 'true' : 'false'}, restTimer = null, lastHomeward = null;
    let visiting = false, travelling = false, sleeping = false, deedLock = null, tutorHeld = false;
    let place = ${JSON.stringify(place)};
    ${staging}
    return {
      stepSpent, keysWithheld, rouse,
      read: () => ({ resting, homeward, pending: spentPending, last: lastHomeward, restTimer: restTimer !== null }),
    };`,
  )(...Object.values(scope));
  // a frame of main.js's loop as main.js steps it (stepSpent under no panel), then the timers due by then
  const frame = (dt = 1 / 60) => {
    if (!panelOpen) W.stepSpent(dt);
    now += dt * 1000;
    for (const t of timers.filter((x) => x.due <= now).sort((a, b) => a.due - b.due)) {
      const i = timers.indexOf(t);
      if (i < 0) continue;
      timers.splice(i, 1);
      t.fn();
    }
  };
  const run = (seconds) => {
    for (let k = 0; k < Math.round(seconds * 60); k++) frame();
  };
  // a panel shut over him: main.js's initPanels callback, `player.setEnabled(!opened && !keysWithheld())`
  const shutPanel = () => {
    panelOpen = false;
    player.setEnabled(!false && !W.keysWithheld());
  };
  const openPanel = () => {
    panelOpen = true;
    player.setEnabled(false);
  };
  return { W, player, seen, frame, run, shutPanel, openPanel, steed, refill: (n) => (st = n), timers };
}

// ---------- main.js's own texts this rests on ----------
want(/initPanels\(\n\s+\(opened\) => \{\n\s+player\.setEnabled\(!opened && !keysWithheld\(\)\);/.test(MAIN), 'main.js: the panel callback no longer gives the keys back as `player.setEnabled(!opened && !keysWithheld())` (this bench stands in for it)');
want(/\n {2}if \(!isUiOpen\(\)\) \{\n {4}stepSpent\(dt\);\n {4}player\.update\(dt, orbitCam\.getYaw\(\), world\.colliders\);/.test(MAIN), 'main.js: the village\'s step no longer calls stepSpent(dt) before player.update (this bench steps it so)');
{
  const body = /function beginHomeward\(\) \{([^]*?)\n\}/.exec(MAIN)?.[1] ?? '';
  const far = /\n {2}if \(([^\n]*)\) \{\n {4}\/\/ far from home/.exec(body)?.[1] ?? '';
  want(far.includes('ascent.inside(player.pos.x, player.pos.z, player.pos.y)'), `main.js beginHomeward: glue.node.mjs's hold on the walk home's test is gone (${far || 'not found'})`);
}

// ---------- 1. out of strength in the saddle, on the east road (the review's vf-spent-road) ----------
{
  const w = world({ at: { x: 12.87, z: 201.35 }, riding: true });
  w.frame();
  const begun = w.W.read();
  want(begun.homeward || begun.restTimer || begun.resting, `spent in the saddle on the east road: not sent home (${say(begun)}, mode ${w.player.mode})`);
  want(w.seen.toasts.some((t) => /out of strength/.test(t.line)), `spent in the saddle: nothing told him (${say(w.seen.toasts)})`);
  want(!w.player.enabled, 'spent in the saddle: the keys still steer him on the way home');
  want(w.seen.aborted.includes('spent'), 'spent in the saddle: Martia was not told (abortAll(\'spent\'))');
  w.run(2);
  const abed = w.W.read();
  want(abed.resting && abed.last === 'hurried', `spent in the saddle: not abed by the long way (${say(abed)})`);
  want(w.seen.dismounted?.atOnce === true && w.player.riding === null, `spent in the saddle: not got down at once (${say(w.seen.dismounted)})`);
  want(w.seen.steedStood && Math.hypot(w.seen.steedStood.x - TETHER.x, w.seen.steedStood.z - TETHER.z) < 1e-9, `spent in the saddle: she was not stood at her tether (${say(w.seen.steedStood)})`);
  want(w.player.mode === 'sleep' && w.seen.lay && w.seen.rest > 0 && !w.player.enabled, `spent in the saddle: not lying abed under the rest card (mode ${w.player.mode}, rest ${w.seen.rest}, enabled ${w.player.enabled})`);
  // abed: a panel opened and shut gives him nothing
  w.openPanel();
  w.shutPanel();
  want(!w.player.enabled, 'abed after the saddle: a panel shut gave him his keys');
}

// ---------- 2. …on Martia's racecourse (the review's vf-spent-course: the race cut 'spent' leaves him up) ----------
{
  const w = world({ at: { x: 239.57, z: 427.44 }, riding: true });
  w.run(2);
  const r = w.W.read();
  want(r.resting && r.last === 'hurried' && w.player.riding === null && w.seen.steedStood, `spent in the saddle on the racecourse: ${say(r)}, riding ${!!w.player.riding}, she stood ${say(w.seen.steedStood)}`);
}

// ---------- 3. …and in the saddle by his own door: the long way too (he does not walk her into the hovel) ----------
{
  const w = world({ at: { x: 2, z: 4 }, riding: true });
  w.run(2);
  const r = w.W.read();
  want(r.resting && r.last === 'hurried' && w.player.riding === null && w.seen.routed === null, `spent in the saddle by his door: ${say(r)}, routed ${say(w.seen.routed)}`);
}

// ---------- 4. seated: a chair of Martia's (far from home) ----------
{
  const w = world({ at: { x: 0, z: -180 }, mode: 'desk' });
  w.frame();
  want(w.W.read().homeward || w.W.read().restTimer, `spent in a chair in Martia: not sent home (${say(w.W.read())})`);
  w.run(2);
  const r = w.W.read();
  want(r.resting && r.last === 'hurried' && w.player.mode === 'sleep', `spent in a chair in Martia: ${say(r)}, mode ${w.player.mode}`);
}
// …and a seat by his door (no walk from a chair: the long way, in a fade)
{
  const w = world({ at: { x: 3, z: 2 }, mode: 'desk' });
  w.run(2);
  const r = w.W.read();
  want(r.resting && r.last === 'hurried' && w.seen.routed === null, `spent seated by his door: ${say(r)}, routed ${say(w.seen.routed)}`);
}
// …and at the university's desk (place 'campus': home first)
{
  const w = world({ at: { x: 10, z: 10 }, mode: 'desk', place: 'campus' });
  w.run(2);
  const r = w.W.read();
  want(r.resting && r.last === 'hurried' && w.seen.entered === 'village', `spent at the university's desk: ${say(r)}, entered ${w.seen.entered}`);
}

// ---------- 5. on foot by his own door: the walk home, as before ----------
{
  const w = world({ at: { x: 4, z: -0.5 } });
  w.frame();
  const r = w.W.read();
  want(r.homeward && !r.restTimer && w.seen.routed?.length === 1 && Math.abs(w.seen.routed[0].x - (DOOR.x + 1.3)) < 1e-9, `spent on foot by his door: no walk to the doorstep (${say(r)}, routed ${say(w.seen.routed)})`);
  want(w.seen.toasts.some((t) => /Time to go home to bed/.test(t.line)), `spent on foot by his door: the walk home's line was not said (${say(w.seen.toasts)})`);
  want(!w.player.enabled, 'spent on foot: the keys still steer him on the way home');
}
// …and on foot far out on the road: the long way, as before
{
  const w = world({ at: { x: 1.2, z: 148.7 } });
  w.run(2);
  want(w.W.read().resting && w.W.read().last === 'hurried', `spent on foot on the east road: ${say(w.W.read())}`);
}

// ---------- 6. mid-swing, mid-leap, swimming: he waits — but no panel leaves him frozen ----------
for (const [what, opts] of [
  ['mid-swing', { at: { x: 30, z: 40 }, mode: 'attack' }],
  ['mid-leap', { at: { x: 30, z: 40 }, airborne: true }],
  ['in the water', { at: { x: 30, z: 40 }, mode: 'swim' }],
  ['mid-art', { at: { x: 30, z: 40 }, mode: 'art' }],
]) {
  const w = world(opts);
  w.run(0.5);
  want(w.W.read().pending && !w.W.read().homeward, `spent ${what}: the walk home began before he was settled (${say(w.W.read())})`);
  want(w.W.keysWithheld() === false, `spent ${what}: a spent man still waiting holds back his own keys (keysWithheld true)`);
  // M, then Esc: the Map opened and shut over the wait (the review's frozen man)
  w.openPanel();
  w.run(0.5);
  w.shutPanel();
  want(w.player.enabled, `spent ${what}: after a panel was opened and shut the keys are not his (frozen, as review 4-1 found him)`);
  // settled at last (on his feet, 50 paces from his door): he sets off on the walk home
  w.player.mode = 'normal';
  w.player.airborne = false;
  w.frame();
  want(w.W.read().homeward && !w.W.read().pending && w.seen.routed?.length === 1 && !w.player.enabled, `spent ${what}, then settled: no walk home begun (${say(w.W.read())}, routed ${say(w.seen.routed)})`);
}

// ---------- 7. homeward on foot: a panel shut over the walk gives him nothing ----------
{
  const w = world({ at: { x: 4, z: -0.5 } });
  w.frame();
  w.openPanel();
  w.shutPanel();
  want(!w.player.enabled && w.W.read().homeward, `on the walk home a panel shut gave him his keys (${say(w.W.read())}, enabled ${w.player.enabled})`);
}

// ---------- 8. strength back while he waits (a deed's sheet): up, no walk home begun ----------
{
  const w = world({ at: { x: 30, z: 40 }, mode: 'attack' });
  w.frame();
  w.refill(100);
  w.frame();
  const r = w.W.read();
  want(!r.pending && !r.homeward && !r.resting && w.seen.toasts.some((t) => /strength is back/.test(t.line)), `strength back while he waited: ${say(r)}, ${say(w.seen.toasts)}`);
}

console.log(failed ? `${failed} of ${checks} checks FAILED` : `all good: ${checks} checks — spent in the saddle, seated, on foot, waiting on a swing, a leap, the water or an art, a panel shut over each, strength back`);
process.exit(failed ? 1 : 0);
