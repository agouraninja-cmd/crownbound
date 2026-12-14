// The glue of The Four Masters and The Five Virtues, stepped in plain node (a dev tool, not the game):
//   node scripts/bench/glue.node.mjs              every check
//   node scripts/bench/glue.node.mjs --mutants    each guard taken out in turn (in a child of its own):
//                                                 every one must be caught by a check, or this fails
//                                                 (GLUE_MUTANTS=a,b: only those)
// src/ascent/ascent.js — initAscent, as main.js calls it — built on the real world with main.js's handle
// stood in, the five masters at their places as built (src/scene/masters/: Sir Warin's yard, Dame Idonea's
// stone house, Master Gervase's glade and workshop, Lady Basilia's hall and court, Elder Oswin's grove),
// every talk run through a speech box that answers as it is told, and the world stepped by hand. It proves:
//   · the real places wired: nothing builds v5's old yard; the hall's gate and door open and shut on E,
//     creaking as the game's doors do, refused in their own words on a man in their way, barred to a
//     rider; a device built at the bench in her hall; Lady Basilia at her brazier, tending it; the
//     targets' kinds, floors and pivots (a blow tips one away from the striker, in the world; the pillar
//     has none), each struck by a swing with its number over it; the yard's cresset burning; an art just
//     taught praised within 7 of the rails (within with its y);
//   · Lady Basilia turned to a man on any side of her, and back to her coals: nothing of her into her brazier's
//     iron (a man a pace off or more), her head on his eyes, and a man stood as near her as he may never stepped into;
//   · Master Gervase drawn only while his glade's table is (within 45 of his post): not from the village beyond it,
//     nor with a man in the workshop under the rock;
//   · the house: its door on E (as the hall's); Dame Idonea held by her own storey only (a man upstairs
//     walks over her post), and a man squeezing behind her left in no shelf; its study's peace in its own
//     words; a man crowned from upstairs kneels on the mark's land;
//   · the workshop: its rooms its own, E handed its spots themselves; the lever below opens the stone, the
//     stone shuts itself behind a man gone down (the glue only steps it, with him), its grind and thud the
//     game's own, its dust the arts' fx; Master Gervase's place and the eye at the showing clear of the
//     rock; the walk home's test agreeing with the workshop's own inside(); tp into the room clear of what
//     stands there;
//   · the grove (The Five Virtues): built for real and reached from main.js, open to the sky — no door, no
//     room, nothing low overhead, its bench out of doors; Elder Oswin's three straw figures tipped and struck
//     as the other masters' targets are; a device built at his split-log table by his own squire; what a
//     meric may take into his body, as the glue gives it to the arts — the grove's four elements, the
//     village's well, the goose-wife's pond, the butt by his own wall, the campfire, a tree — each taken in
//     where it stands, its word said, and let out again by the same key;
//   · the praise: an art just taught, tried at each target of the five places, praised by a master on its
//     floor — never by Master Gervase from his glade over the gallery (it is praised when tried before him);
//     Lady Basilia's first reaches a mind, so his eye is on her as he tries it;
//   · which script each master runs: a man below Squire hears the peasant's talk, a Squire with no mentor
//     the offer, a squire his mentor's visit, another master's squire pupilOf, a crown owed the asking
//     first (put off, the visit goes on in the master's "What else?"), and a King with no mentor the
//     offer — then the crown at his next talk with the mentor he chose;
//   · a lesson lands on the key the narrator names (and on none, all six full: the Character page);
//   · a device is built at his MENTOR's bench only, by the world's clock, and not by a man who fell; one he
//     cannot make yet (below its level, or out of its path's order) is not begun, and he is told why;
//   · the stone opens only to a man Master Gervase has shown it, knocked from before its face, and not
//     to a man knocked away from it;
//   · the showing: he is shown as the stone begins to open — cut short before that (a fall, a journey)
//     the way in is still to be shown, after it it is his; the world held (Esc) at every beat holds it;
//     Master Gervase beside the stone never at his work (its table is at his post), no tap of it heard;
//   · his title re-dresses him on 'title' alone; X is refused before a spell and cycles after (a
//     Swordsman who learned one), and with his weapon back in his hand the spell's key throws it from his
//     bare hand, softer and sooner ready (CONFIG.paths.hands); an empty key says so and blinks; a room's
//     peace is said in its words;
//   · The Five Virtues through the glue: Elder Oswin taken as mentor, Mending his first lesson on the key
//     the narrator names; he teaches no kind but his own (his menu never offers another, state.js refuses
//     it) and its own master does; the meric's title's health and armor (CONFIG.paths.health and .armor:
//     the most of any title's, at every rank), both lost with the title when another virtue passes
//     Mindfulness — the dragic's then, its outfit and its word; a key's tile 'on' while an art that lasts
//     is on him, its note, and its ending by the same key; each refusal of the new arts in the narrator's
//     words (no mind, nothing to take in, under a roof, in another shape, from the air, a step too weak)
//     and what the arts found out (a mind taken, a mind too strong with both XP, a shape, his own body
//     again); a master's mind answered and read and never taken, a villager's handed to main.js (which
//     gives the glue `minds`, `mindRead`, `mindSpeak`); the Shadow Step's last reach — a place noted as he
//     stands in it, the question asked only of a man crouched at that Influence who has stood somewhere,
//     every answer kept — a step ahead from the grove's middle never out among the trees, and one from
//     the head of Master Gervase's stair on down it; no flight under a roof, nor under a door's lintel;
//   · the narrator's words wait on the world's clock and outlast a fall and a journey; no word over the
//     art being taught, and the arts behind it told;
//   · the waymark in every case, no label naming the workshop; tp to every place, on its floor, and the
//     tp command's words; the walk home from within each master's walls (and main.js asks it);
//   · the Coronation at each of the five marks: the master stood on his mark (never at the work of his
//     idle there, nor a tap of it heard: its lectern, brazier or table is at his post — and Elder Oswin,
//     whose staff never leaves his hands, leaning on it there as at his post) and put back, the man
//     kneeling before him on the mark's floor (its own y, or the land there), the guard, the eye set down
//     there under the fade and on the mark's side with every zoom carried on its glide, crowned on the
//     beat — and cut short at every beat: still owed before the crown, crowned after it, the place put
//     back either way;
//   · and v5's: E waits for an art, an art tried before his mentor is praised, the militia offered once,
//     nothing of his fights on from the saddle, the crossbow put away when its shot is cut short.
// (Every new art cast, and the bare hand's rule measured, is scripts/bench/virtues.node.mjs's and
// ascent.node.mjs's: here only what the GLUE does with them.)
// Exits 1 on any fault. Run it after touching ascent.js, mentors.js, coronation.js, hudArts.js,
// src/scene/masters/, voices/gervase.js's showing, the arts' hooks (arts.js `hooks`), or the tp and crown
// commands — and --mutants after adding or moving a guard.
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
  ['knock-anywhere', 'src/ascent/ascent.js', "return player.hp > 0 && !player.airborne && player.mode === 'normal' && Math.hypot(player.pos.x - at.x, player.pos.z - at.z) < 0.6;", 'return true;', 'knock', 'knocked away'],
  ['shown-late', 'src/ascent/ascent.js', '      showStone();\n      stone.open();\n      await beat(2.8); // (the grind)\n', '      stone.open();\n      await beat(2.8); // (the grind)\n      showStone();\n', 'showing', 'as the stone began to open'],
  ['show-unstaged', 'src/ascent/ascent.js', '            else if (flags.show) await showTheStone();\n', '', 'showing', 'never shown'],
  ['gervase-unplaced', 'src/ascent/ascent.js', '      g.placeAt(gx, gz, Math.atan2(at.x - gx, at.z - gz));\n', '', 'showing', 'beside the stone'],
  ['busy-showing', 'src/ascent/ascent.js', 'busy: () => crowning || showing,', 'busy: () => crowning,', 'showing', "deed's lock"],
  ['bench-anyones', 'src/ascent/ascent.js', "if (id !== mentorId() || !art || player.mode !== 'normal' || player.airborne) return false;", "if (!art || player.mode !== 'normal' || player.airborne) return false;", 'bench', "another master's bench"],
  ['bench-offered', 'src/ascent/ascent.js', 'const art = id === m ? waiting : null;', 'const art = waiting;', 'bench', 'offered at'],
  ['key-untold', 'src/ascent/ascent.js', '        toShow = { id: art.id, by: id };\n        sfx.learned();\n        return got;\n', '        toShow = { id: art.id, by: id };\n        sfx.learned();\n        return { key: null };\n', 'lessons', 'the narrator names'],
  ['title-undressed', 'src/ascent/ascent.js', "if (reason === 'stats' || reason === 'training' || reason === 'title' || reason === 'arc') dress();", "if (reason === 'stats' || reason === 'training' || reason === 'arc') dress();", 'title', 're-dressed'],
  ['x-silent', 'src/ascent/ascent.js', "      say('nofocus', noFocus(mentorId()));\n", '', 'keys', 'X before a spell'],
  ['empty-silent', 'src/ascent/ascent.js', "if (artsKnown().length) say(why, EMPTY_KEY);", "if (artsKnown().length) void 0;", 'keys', 'an empty key'],
  ['peace-own-words', 'src/ascent/ascent.js', "else if (why === 'peace') say(why, line ?? AT_PEACE);", "else if (why === 'peace') say(why, AT_PEACE);", 'house', "Dame Idonea's study"],
  ['lesson-told', 'src/ascent/ascent.js', '    if (talkingWith) return;\n', '', 'narrator', 'being taught'],
  ['due-dropped', 'src/ascent/ascent.js', '    fell() {\n      dropWaits();\n', '    fell() {\n      dropWaits();\n      due.length = 0;\n', 'narrator', 'over a fall'],
  ['mark-kept', 'src/ascent/ascent.js', "if (coronationOwed() && m && !seen[m]) return toMaster(m, 'Your coronation');", "if (coronationOwed() && m) return toMaster(m, 'Your coronation');", 'waymark', 'coronation mark'],
  ['crown-not-home', 'src/ascent/coronation.js', '    master.home();\n', '', 'crown', 'not put back'],
  ['crown-one-side', 'src/ascent/coronation.js', 'const toSide = -(mark.side ?? -1);', 'const toSide = 1;', 'crown', 'mirrored'],
  ['zoom-uncarried', 'src/ascent/coronation.js', 'orbitCam.glideTo(yawOf(-1.15), 0.12, 2.8, 4.4);', 'orbitCam.glideTo(yawOf(-1.15), 0.12, 2.8);\n    orbitCam.zoomTo(4.4);', 'crown', 'zoom'],
  ['man-not-knelt', 'src/ascent/coronation.js', '    player.teleport(kx, kz);\n', '', 'crown', 'kneels'],
  ['inside-over', 'src/ascent/mentors.js', 'if (inRect(R, x, z, R.wall) && (y === undefined || y < R.top)) return true;', 'if (inRect(R, x, z, R.wall)) return true;', 'home', 'over the workshop'],
  ['homeward', 'src/main.js', ' || ascent.inside(player.pos.x, player.pos.z, player.pos.y)', '', 'home', 'beginHomeward'],
  ['tp-tells', 'src/proving/commands.js', "const unsaid = stoneShown() ? [] : ['stone', 'workshop'];", 'const unsaid = [];', 'tp', 'names the workshop'],
  ['stone-tells', 'src/proving/ascentCommands.js', 'his stone — have', 'the knocking stone over the workshop — have', 'tp', 'names “knock”'],
  ['stone-offered', 'src/ascent/ascent.js', 'if (stone) stone.spot.off = !stoneShown();', 'if (stone) stone.spot.off = false;', 'knock', 'like any other'],
  ['crown-late', 'src/ascent/coronation.js', [['    holdCoronation(); // (the outfit follows the save: the crown is on his head from here)\n    crowned = true;\n', ''], ['    await beat(3.4);\n', '    await beat(3.4);\n    holdCoronation();\n    crowned = true;\n']], null, 'crown', '(crowned wanted)'],
  ['guard-in-posts', 'src/ascent/coronation.js', '      if (solidAt(world.colliders, x, z, 0.45, floor)) continue;\n', '', 'crown', 'a post in the line'],
  ['guard-any-storey', 'src/ascent/coronation.js', 'solidAt(world.colliders, x, z, 0.45, floor)', 'solidAt(world.colliders, x, z, 0.45)', 'crown', 'a beam a storey up'],
  // run 2a: the real yard and hall
  ['refusal-silent', 'src/ascent/ascent.js', "if (a.act(player) === 'in-the-way') say(`refused:${a.id}`, a.refused ?? 'Step clear of it first.');", 'a.act(player);', 'places', 'in its way'],
  ['act-unasked', 'src/ascent/ascent.js', "else if (typeof a.act === 'function') {", "else if (typeof a.act === 'function' && false) {", 'places', 'E at the gate'],
  ['places-unstepped', 'src/ascent/mentors.js', '    for (const id of MASTER_ORDER) places[id].update(dt, player);\n', '', 'places', 'E at the gate'],
  ['places-told-where', 'src/ascent/mentors.js', 'for (const id of MASTER_ORDER) places[id].update(dt, player);', 'for (const id of MASTER_ORDER) places[id].update(dt, player.pos);', 'places', 'a rider'],
  ['fx-withheld', 'src/ascent/mentors.js', 'const places = buildPlaces({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: sfx ?? sound, fx });', 'const places = buildPlaces({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: sfx ?? sound });', 'places', 'cresset'],
  ['bench-roomless', 'src/ascent/mentors.js', ", off: true, ...(benchRoom ? { room: benchRoom } : {}) };", ', off: true };', 'places', "the hall's bench"],
  ['tip-aside', 'src/ascent/mentors.js', [['            s.velX += (dz / d) * k;\n', '            s.velX += (dx / d) * k;\n'], ['            s.velZ += -(dx / d) * k;\n', '            s.velZ += (dz / d) * k;\n']], null, 'places', 'tips'],
  ['idle-lost', 'src/ascent/mentors.js', '...(attending || speaking || away ? body.talk : body.idle),', '...(attending || speaking || away ? body.talk : {}),', 'places', 'tending'],
  ['idle-off-post', 'src/ascent/mentors.js', '...(attending || speaking || away ? body.talk : body.idle),', '...(attending || speaking ? body.talk : body.idle),', 'crown', "idle's work off his post"],
  ['brazier-unbacked', 'src/ascent/mentors.js', 'const back = away ? 0 : Math.min((BACK[id] ?? 0) * Math.min(1, turned / BACK_TURN), roomBehind(p));', 'const back = 0;', 'brazier', "into her brazier's iron"],
  ['back-into-man', 'src/ascent/mentors.js', 'Math.min(1, turned / BACK_TURN), roomBehind(p));', 'Math.min(1, turned / BACK_TURN), Infinity);', 'brazier', 'steps back into him'],
  ['gervase-at-nothing', 'src/ascent/mentors.js', 'const far = d > SEEN || table?.visible === false;', 'const far = d > SEEN;', 'glade', 'drawn true, his table drawn false'],
  ['within-old', 'src/ascent/ascent.js', '!masters[m].within(player.pos.x, player.pos.z, player.pos.y, 7)', '!masters[m].within(player.pos.x, player.pos.z, 7)', 'places', 'within 7 of'],
  ['praise-any-storey', 'src/ascent/ascent.js', '        if (Math.abs(groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5) - masters[m].where().y) > 2) return;\n', '', 'praise', 'from a storey away'],
  // (v5's trainer.js is gone; its old yard could be built again only by calling trainingYard.js's builder as it did)
  ['old-yard', 'src/ascent/ascent.js', [["import { createMasters } from './mentors.js';\n", "import { createMasters } from './mentors.js';\nimport { buildTrainingYard } from '../scene/trainingYard.js';\n"], ['  world.interactables.push(...masters.spots);\n', '  world.interactables.push(...masters.spots);\n  scene.add(buildTrainingYard({ x: 0, z: 0, halfX: 6, halfZ: 4, terrainHeight, seed: 4117 }).group);\n']], null, 'places', "v5's old yard"],
  // (a page of the game's that cannot link — the Character page reading a name the save no longer has, as v5's
  // did — fails the glue as it would fail the game: nothing stands in for it)
  ['page-unlinked', 'src/ui/character.js', "} from '../state/state.js';", ", getPath } from '../state/state.js';", 'world', 'does not provide an export named'],
  // run 2b: the real house and workshop
  ['places-deaf', 'src/ascent/mentors.js', 'sound: sfx ?? sound, fx });', 'sound, fx });', 'workshop', 'its sounds'],
  ['stone-dustless', 'src/ascent/mentors.js', 'sound: sfx ?? sound, fx });', 'sound: sfx ?? sound });', 'workshop', 'puffs of dust'],
  // (E handed copies of the places' spots: the stone's `off` would be read from a copy, its own rules lost)
  ['spots-copied', 'src/ascent/mentors.js', 'spots.push(spot, bench, ...place.spots);', 'spots.push(spot, bench, ...place.spots.map((sp) => ({ ...sp })));', 'workshop', "the workshop's spots"],
  ['master-last', 'src/ascent/mentors.js', 'colliders.splice(ownAt++, 0, { x: post.x, z: post.z, r: 0.3, ...storey });', 'colliders.push({ x: post.x, z: post.z, r: 0.3, ...storey });', 'house', 'squeezing behind Dame Idonea'],
  ['storey-free', 'src/ascent/mentors.js', 'const storey = over > post.y + 1 ? { y0: post.y - 1, y1: Math.min(post.y + body.height + 0.3, over - 0.35) } : {};', 'const storey = {};', 'house', 'walking over where Dame Idonea'],
  ['eye-eased', 'src/ascent/coronation.js', '    orbitCam.snap?.();\n', '', 'crown', 'not set down at the mark'],
  ['showing-eased', 'src/ascent/ascent.js', '      orbitCam.snap?.(); // (set down there under the fade, not eased across the glade from the master\'s table)\n', '', 'showing', 'not set down before the stone'],
  ['bench-unready', 'src/ascent/ascent.js', "    const why = notYet(art);\n    if (why) {\n      say('bench', why);\n      return false;\n    }\n", '', 'bench', 'told why'],
  ['man-not-lowered', 'src/ascent/coronation.js', '    player.pos.y = floor + 0.05;\n', '', 'crown', 'on a dais'],
  // The Five Virtues: the title's health, the new arts' refusals and tiles, whose mind is whose, the places stood in
  ['health-untitled', 'src/ascent/ascent.js', 'const most = CONFIG.player.maxHp * healthShare();', 'const most = CONFIG.player.maxHp;', 'five', 'his squire by Mindfulness'],
  ['health-kept-over', 'src/ascent/ascent.js', 'player.hp = whole ? most : Math.min(player.hp, most);', 'player.hp = whole ? most : player.hp;', 'five', "Influence past a meric's Mindfulness"],
  ['health-not-whole', 'src/ascent/ascent.js', 'player.hp = whole ? most : Math.min(player.hp, most);', 'player.hp = Math.min(player.hp, most);', 'five', 'Mindfulness ahead again'],
  ['health-made-whole', 'src/ascent/ascent.js', 'const whole = player.hp >= player.maxHp;', 'const whole = true;', 'five', 'a hurt man made a Meric'],
  ['any-kind-taught', 'src/state/state.js', 'if (from !== null && pathOfMaster(from) !== art.path) return false; // (a master teaches his own kind only)', '', 'five', 'an art of another kind'],
  ['shape-silent', 'src/ascent/ascent.js', "        else if (why === 'shape') say(why, 'Not in this shape. The same key turns you back.');\n", '', 'five', "another art's key in a"],
  ['aloft-silent', 'src/ascent/ascent.js', "        else if (why === 'aloft') say(why, 'Not from the air. The same key sets you down.');\n", '', 'five', "another art's key in the air"],
  ['roof-silent', 'src/ascent/ascent.js', "        else if (why === 'roof') say(why, 'Not under a roof. Flight wants open sky.');\n", '', 'five', "in Lady Basilia's hall"],
  ['nomind-silent', 'src/ascent/ascent.js', "        else if (why === 'nomind') say(why, 'There is no mind there to reach. Look at the one you mean.');\n", '', 'five', "a master's mind is never taken"],
  ['mount-in-shape', 'src/ascent/ascent.js', ' || on.shape || on.flight || on.swap)) {', ')) {', 'five', 'mounted in a'],
  ['folk-unheard', 'src/ascent/ascent.js', '      ...(game.minds?.() ?? []),\n', '', 'five', "a villager's mind"],
  ['folk-misheard', 'src/ascent/ascent.js', "      if (how === 'read') game.mindRead?.(m);\n      else game.mindSpeak?.(m);\n", '      game.mindSpeak?.(m);\n', 'five', "a villager's mind"],
  ['main-mindless', 'src/main.js', '  mindRead: (m) => readFolkMind(m),\n', '', 'five', "main.js's handle to the glue"],
  ['places-unnoted', 'src/ascent/ascent.js', '    stepBeen(dt);\n', '', 'five', 'places stood in'],
  ['asked-of-nowhere', 'src/ascent/ascent.js', '    if (!been.length) return false;\n', '', 'five', 'has stood nowhere'],
  ['walked-anywhere', 'src/ascent/ascent.js', '      walkable: (x, z) => Math.min(walkGap(x, z), masterGap(x, z)) < 0 || (underGap(x, z) < 0 && underGap(player.pos.x, player.pos.z) < 0),\n', '', 'five', 'out in the trees'],
  ['stair-head-barred', 'src/ascent/ascent.js', ' && underGap(player.pos.x, player.pos.z) < 0),\n', ' && player.pos.y < -1),\n', 'five', "from the head of Master Gervase's stair"],
  ['lintel-unseen', 'src/ascent/ascent.js', '    skyAt: (x, y, z, up) => insides.skyAt(x, y, z, up), // (Flight is not begun under a lintel)\n', '', 'five', 'under its lintel'],
  ['tile-unsaid', 'src/ascent/ascent.js', "const tileNote = (b) => (b.state === 'on' ? (b.holds ? `${b.holds}: let out` : `${Math.max(1, Math.ceil(b.left))}s — end`) : '');", "const tileNote = () => '';", 'grove', 'with his eye on it'],
  ['wells-dry', 'src/ascent/ascent.js', '    ...houseWater,\n', '', 'grove', 'the water at the'],
].map(([name, file, from, to, only, caught]) => ({ name, file, edits: Array.isArray(from) ? from : [[from, to]], only, caught }));

if (process.argv.includes('--mutants')) {
  let missed = 0;
  const only = process.env.GLUE_MUTANTS?.split(','); // (some of them, by name)
  const chosen = only ? MUTANTS.filter((m) => only.includes(m.name)) : MUTANTS;
  for (const m of chosen) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, GLUE_MUTANT: JSON.stringify(m), GLUE_ONLY: m.only }, encoding: 'utf8', timeout: 900000, maxBuffer: 64 << 20 });
    const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
    // caught: the child failed, and on a fault of the kind this guard keeps (not merely any fault) — or, where a
    // module of the game's cannot link and nothing of the glue ran, on the link's own error
    const faulted = out.split(/\n\d+ faults?:\n/)[1]?.split('\n').filter((l) => l.startsWith('  ')) ?? out.split('\n').filter((l) => l.startsWith('SyntaxError: '));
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
  if (!url.split('?')[0].endsWith('/' + M.file)) return out; // (a module imported afresh, with a query, is the same file)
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

// (Nothing of the game is stood in here: a module that cannot link — src/ui/character.js reading a name the
// save no longer has — cannot link in the game either, and the glue fails on it, loudly, as main.js would.)

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { BODY_HEIGHT } = await import('../../src/scene/floors.js');
const { LAYOUT, houseToWorld } = await import('../../src/scene/layout.js');
const { HOUSES } = await import('../../src/scene/houses/index.js');
const { HOVEL } = await import('../../src/scene/structures.js');
const { REALM_BOUND, ROAD, regionAt, underGap } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho, masterOfPath, pathOfMaster } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const T = await import('../../src/ascent/mentorTalk.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { COMMANDS, Refusal } = await import('../../src/proving/commands.js');
const { STATIONS } = await import('../../src/ascent/bodies.js');
const { solidAt } = await import('../../src/combat/bump.js');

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
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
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
// main.js's #fade: its showing and lifting kept among the eye's moves (a scene sets the eye down while it is dark)
{
  const fade = document.getElementById('fade');
  fade.classList = { add: (c) => c === 'show' && cam.push(['fade', true]), remove: (c) => c === 'show' && cam.push(['fade', false]), toggle() {}, contains: () => false };
  const byId = document.getElementById;
  document.getElementById = (id) => (id === 'fade' ? fade : byId(id));
}

// where the eye looks from (the orbit's yaw: he looks along yaw + π — arts.js aims, and finds a mind, by it).
// 0 unless a check turns it: `eyeOn` turns it on a spot, as a man looks at the one he means
let eyeYaw = 0;
const eyeOn = (p) => (eyeYaw = Math.atan2(p.x - player.pos.x, p.z - player.pos.z) - Math.PI);
// the village's folk as minds (main.js gives the glue its own), and what was asked of main.js about one
let neighbors = [];
const mindsAsked = []; // [how, the mind]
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
        getYaw: () => eyeYaw,
        shake() {},
        setView: (...a) => cam.push(['setView', ...a]),
        glideTo: (...a) => cam.push(['glideTo', ...a]),
        zoomTo: (...a) => cam.push(['zoomTo', ...a]),
        setGaze() {},
        snap: () => cam.push(['snap']),
        getView: () => ({ yaw: 0, pitch: 0.3, dist: 6, taken: false }),
      },
      terrainHeight,
      toast: (text) => toasts.push(text),
      caption() {},
      callOut: (who, text, o = {}) => calls.push({ who, text, ...(o.aside ? { aside: o.aside } : {}) }),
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
      focusOn: (...a) => cam.push(['focusOn', ...a]),
      isPanelOpen: () => false,
      place: () => place,
      onTheRoad: () => false,
      covered: () => false,
      hour: () => 13,
      introductions,
      insides,
      minds: () => neighbors,
      mindRead: (m) => mindsAsked.push(['read', m]),
      mindSpeak: (m) => mindsAsked.push(['speak', m]),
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
let barTiles = []; // the tiles as last drawn, by key: { el, note() } — hudArts.js writes each one's state and its small word
const nudged = [];
const tileOn = (key) => ({ state: barTiles[key - 1]?.el.dataset.state ?? null, note: barTiles[key - 1]?.note()?.textContent ?? '' });
{
  const fill = Object.getOwnPropertyDescriptor(row, 'innerHTML').set;
  Object.defineProperty(row, 'innerHTML', {
    set(markup) {
      barMarkup = markup;
      fill.call(row, markup);
      row.children.forEach((tile, i) => {
        tile.classList = { add: (c) => c === 'nudge' && nudged.push(i + 1), remove() {}, toggle() {}, contains: () => false };
      });
      // (what a tile is asked for — its veil, its note — is the same thing each time it is asked)
      barTiles = row.children.map((tile) => {
        const parts = {};
        tile.querySelector = (what) => (parts[what] ??= document.createElement('span'));
        return { el: tile, note: () => parts['.art-note'] ?? null };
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
// he walks himself toward a spot for so long (stopped by whatever stands in his way)
const walk = async (to, seconds) => {
  player.walkRoute([to], () => {});
  await step(seconds);
  player.route = null;
};
// the fade, the scene's spot and the eye's snap, in their order (for a fault's words)
const movesOf = (moves) => moves.filter((c) => ['fade', 'focusOn', 'snap'].includes(c[0])).map((c) => (c[0] === 'fade' ? (c[1] ? 'dark' : 'light') : c[0])).join(' ');
// the eye set down at once where a scene is staged while the screen is dark: after the screen goes dark the
// scene's spot is given (focusOn), the eye snapped to it, and only then is the fade lifted
function setDownDark(moves) {
  const dark = moves.findIndex((c) => c[0] === 'fade' && c[1] === true);
  const focus = moves.findIndex((c, i) => i > dark && c[0] === 'focusOn');
  const snap = moves.findIndex((c, i) => i > focus && c[0] === 'snap');
  const lifted = moves.findIndex((c, i) => i > focus && c[0] === 'fade' && c[1] === false);
  return dark >= 0 && focus > dark && snap > focus && lifted > snap;
}
// main.js's own E ids (it answers those before it asks the glue): no place's spot may be one of them
const mainIds = () => new Set([...source('src/main.js').matchAll(/\ba\.id === '([\w-]+)'/g)].map((m) => m[1]));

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
  if (menu.includes('Is there work for me?')) return 'visit'; // (his mentor's alone: work)
  if (menu.includes('What comes next?')) return 'pupilOf'; // (another master's squire: taught his kind, no work)
  if (menu.includes(T.REPLY.teach) || menu.includes(T.REPLY.others)) return 'peasant';
  return `none (${menu.join(' | ')})`;
}

// ---------- the save, set as each check wants it ----------
const st = S.getState();
const PEASANT = CONFIG.ranks[0].title;
const VIRTUES = Object.keys(S.STAT_NAMES); // (the five virtues, as the save names them)
// his levels: every virtue at `rest`, but those given their own — { wis: 16 }
const lv = (own = {}, rest = 3) => Object.fromEntries(VIRTUES.map((k) => [k, own[k] ?? rest]));
// …with one path's virtue at n, the rest at 3
const lvFor = (pathId, n) => lv({ [P.PATHS[pathId].virtue]: n });
function fresh({ rank = 'Squire', levels = lv(), mentor = null, training = {}, met = null, arc = null, crownOwed = false, folk = null } = {}) {
  for (const k of ['training', 'arc', 'met', 'folk']) delete st[k];
  st.rank = rank;
  st.stats = Object.fromEntries(VIRTUES.map((k) => [k, { level: levels[k], xp: 0 }]));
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

// A master's targets: their kinds, each on its floor, its pivot standing at it unturned in the world; struck going
// two ways in turn it tips away from each blow (in the world, not about the place's own axes) — or, with no pivot
// (Dame Idonea's pillar of stone), it thuds and stands; and a swing of his weapon from a pace before it (from
// `wayOf(t)`) strikes it once, its number over it at its own floor. (He is a Swordsman, set by the caller.)
const q = new THREE.Quaternion();
const up = new THREE.Vector3();
const tilt = (pivot) => {
  pivot.updateWorldMatrix(true, false);
  pivot.getWorldQuaternion(q);
  return up.set(0, 1, 0).applyQuaternion(q);
};
async function strikeTargets(id, kinds, wayOf) {
  const m = G.masters[id];
  want(m.targets.map((t) => t.kind).join(' ') === kinds, `${id}'s targets: ${m.targets.map((t) => t.kind).join(' ')} (${kinds} wanted)`);
  for (let i = 0; i < m.targets.length; i++) {
    const t = m.targets[i];
    const pivot = m.place.targets[i].pivot;
    const what = `${id}'s ${t.kind} ${i + 1}`;
    const floor = MAIN.insides.groundAt(t.x, t.z, t.y + 0.5);
    if (pivot) {
      const at = new THREE.Vector3();
      pivot.getWorldPosition(at);
      pivot.parent.getWorldQuaternion(q);
      const parentTurn = q.angleTo(new THREE.Quaternion());
      want(Math.abs(t.y - floor) < 0.02 && dist(at, t) < 0.01 && Math.abs(at.y - t.y) < 0.1 && parentTurn < 1e-6 && tilt(pivot).y > 0.99999, `${what}: on ${r2(t.y)} (the floor there ${r2(floor)}), its pivot at ${r2(at.x)}, ${r2(at.y)}, ${r2(at.z)}, turned ${r2(parentTurn)} in the world`);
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
    } else {
      sounds.length = 0;
      want(Math.abs(t.y - floor) < 0.02 && t.hit(4, t.x - 1, t.z) === true && sounds.some((x) => x[0] === 'art' && x[1] === 'thud'), `${what} (no pivot): on ${r2(t.y)} (the floor there ${r2(floor)}), struck it says ${JSON.stringify(sounds)}`);
    }
    const way = wayOf(t);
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

// ---------- the five masters in the world ----------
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
  // one master to each kind, one kind to each virtue (The Five Virtues: Elder Oswin the meric's, by Mindfulness)
  const kinds = MASTER_ORDER.map(pathOfMaster);
  want(MASTER_ORDER.length === VIRTUES.length && new Set(kinds).size === P.PATH_ORDER.length && kinds.every((k, i) => P.PATH_ORDER.includes(k) && masterOfPath(k) === MASTER_ORDER[i]) && new Set(P.PATH_ORDER.map((k) => P.PATHS[k].virtue)).size === VIRTUES.length, `the masters and their kinds: ${MASTER_ORDER.map((id) => `${id} ${pathOfMaster(id)}`).join(', ')} — one master wanted to each of ${P.PATH_ORDER.join(', ')}, one kind to each of ${VIRTUES.join(', ')}`);
  console.log(`the ${P.inWords(MASTER_ORDER.length)} masters at their places: their spots, benches, marks and posts`);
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
  const main = mainIds();
  for (const sp of [...yard.spots, ...hall.spots]) {
    want(world.interactables.includes(sp) && G.owns(sp) && typeof sp.act === 'function' && typeof sp.refused === 'string' && !main.has(sp.id), `${sp.id}: among the world's ${world.interactables.includes(sp)}, the glue's ${G.owns(sp)}, an act ${typeof sp.act}, a refusal ${typeof sp.refused}, one of main.js's own ids ${main.has(sp.id)}`);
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
  const Y = LAYOUT.masters.warin.yard;
  fresh({ rank: 'Squire', mentor: 'warin', levels: lvFor('sword', 8) });
  await strikeTargets('warin', 'pell pell pell butt', (t) => ({ x: Y.x - t.x, z: Y.z - t.z })); // (from the yard's middle)
  await strikeTargets('basilia', 'straw straw straw', () => ({ x: 1, z: 0 })); // (a straw man from the side it faces)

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
    await talk('warin', once(`Teach me ${sword1.name}`));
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

// ---------- Lady Basilia turned from her brazier, to a man at her side or behind her ----------
// E is offered by distance alone, so a man may talk with her from any side. Turned to him, and turned back to her
// coals after, nothing of her (her mantle, wide at its hem; her arms; the flame on her palm) goes into the iron of
// her brazier as hall.js builds it: a ten-sided bowl (its corners BRAZIER.radius − 0.12 out at its foot, − 0.02 at
// the coals, 0.06 under the rim) and its rim, a round bar 0.025 thick, its outer edge on BRAZIER.radius — for a man a
// pace off or more, as he stands when E is first offered. And turned to him her head is on his eyes (a turn held
// short of him would keep her out of the bowl with her back to him); back at her coals she is on her post. A man
// stood as near her as he may (her collider and his girth), behind her too, is never stepped into.
section('brazier', async () => {
  const b = G.masters.basilia;
  const post = b.place.post;
  const B = STATIONS.basilia.brazier;
  const bz = b.place.brazier; // (the hall's own: its middle, its rim's height)
  const foot = bz.rim - B.depth;
  const coals = bz.rim - 0.06;
  const SIDE = (Math.PI * 2) / 10; // (three's cylinder: its corners at 0°, 36°, … about its middle)
  const NEAR = 0.3 + 0.35; // (her collider, and a man's girth: as near as he may stand to her)
  // how far a point is inside the iron (≤ 0: outside it) — the least way out of the bowl, or of the rim's bar
  const intoIron = (p) => {
    const dx = p.x - bz.x;
    const dz = p.z - bz.z;
    const out = Math.hypot(dx, dz);
    const rim = 0.025 - Math.hypot(out - (B.radius - 0.025), p.y - (bz.rim - 0.025));
    if (p.y < foot || p.y > coals) return rim;
    const phi = Math.atan2(dx, dz);
    const face = (Math.floor(phi / SIDE) + 0.5) * SIDE;
    const corner = B.radius - 0.12 + ((p.y - foot) / (coals - foot)) * 0.1;
    return Math.max(rim, Math.min((corner * Math.cos(SIDE / 2)) / Math.cos(phi - face) - out, p.y - foot, coals - p.y));
  };
  const v = new THREE.Vector3();
  const skin = b.body.rig.skin;
  const flames = [];
  b.body.extras.flame.traverse((o) => o.isMesh && flames.push(o));
  // the deepest of her into the iron, now: her skin as it is posed, and her palm flame while it is shown
  function deepest(worst, when) {
    b.body.group.updateMatrixWorld(true);
    const test = (p, what) => {
      const d = intoIron(p);
      if (d > worst.d) Object.assign(worst, { d, what, when, up: p.y - post.y });
    };
    for (let i = 0; i < skin.geometry.attributes.position.count; i++) test(skin.getVertexPosition(i, v).applyMatrix4(skin.matrixWorld), 'her body or mantle');
    for (const o of flames) {
      if (!b.body.extras.flame.visible || !o.visible) continue;
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) test(v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld), 'her palm flame');
    }
  }
  const head = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const eyesOff = () => {
    b.body.rig.head.getWorldPosition(head);
    b.body.rig.head.getWorldDirection(ahead);
    return Math.abs(angle(Math.atan2(player.pos.x - head.x, player.pos.z - head.z) - Math.atan2(ahead.x, ahead.z)));
  };
  // the nearest spot on this side of her a man can stand on (her floor, nothing solid within his girth), in E's
  // reach and `from` or more off her post
  const spotOn = (deg, from) => {
    const t = post.facing + (deg * Math.PI) / 180;
    for (let d = from; d < b.spot.radius - 0.05; d += 0.05) {
      const x = post.x + Math.sin(t) * d;
      const z = post.z + Math.cos(t) * d;
      if (!solidAt(world.colliders, x, z, 0.35, post.y) && Math.abs(MAIN.insides.groundAt(x, z, post.y + 0.5) - post.y) < 0.5) return { x, z, d };
    }
    return null;
  };
  // a talk as main.js stages it, the man stood at `at`: she is turned to him and talks; after it she is turned back
  // to her coals. What came of it: the deepest of her into the iron (if `iron`), the most her head was off his eyes
  // once she had come round, the nearest her body came to him, and how far off her post she stands at the end
  const dt = 1 / 30;
  async function talkFrom(at, { iron = true } = {}) {
    put({ x: at.x, z: at.z, y: post.y + 0.5 });
    await step(0.3);
    const g = b.body.group.position;
    const r = { worst: { d: 0 }, eyes: 0, nearest: Infinity };
    const toHim = Math.atan2(player.pos.x - post.x, player.pos.z - post.z);
    b.npc.turnTo(player.pos.x, player.pos.z);
    b.speaking(true);
    for (let i = 0, still = 0; i < 75; i++) {
      await stepOnce(dt);
      const turning = Math.abs(angle(b.body.group.rotation.y - toHim)) > 0.02;
      still = turning ? 0 : still + 1;
      if (iron && (turning || i % 5 === 0)) deepest(r.worst, turning ? 'turning to him' : 'turned to him');
      if (still > 24) r.eyes = Math.max(r.eyes, eyesOff()); // (her head has come round with her)
      r.nearest = Math.min(r.nearest, dist(g, player.pos));
    }
    b.speaking(false);
    b.npc.turnBack();
    for (let i = 0; i < 60; i++) {
      await stepOnce(dt);
      const turning = Math.abs(angle(b.body.group.rotation.y - post.facing)) > 0.02;
      if (iron && (turning || i % 5 === 0)) deepest(r.worst, 'turning back to her coals');
      r.nearest = Math.min(r.nearest, dist(g, player.pos));
    }
    r.off = Math.hypot(dist(g, post), g.y - post.y);
    return r;
  }
  fresh({ rank: 'Squire', mentor: 'basilia' });
  let sides = 0;
  for (let deg = -170; deg <= 180; deg += 10) {
    const at = spotOn(deg, 0.85);
    if (!at) continue;
    sides += 1;
    const r = await talkFrom(at);
    const where = `a man ${deg}° round from her facing, ${r2(at.d)} from her post`;
    want(r.worst.d <= 0.005, `Lady Basilia ${r.worst.when} (${where}): ${r.worst.what} ${(r.worst.d * 100).toFixed(1)} cm into her brazier's iron, ${r2(r.worst.up)} over her floor`);
    want(r.eyes < (10 * Math.PI) / 180, `Lady Basilia turned to ${where}: her head ${((r.eyes * 180) / Math.PI).toFixed(0)}° off his eyes`);
    want(r.off < 0.01, `Lady Basilia, turned back to her coals after a talk with ${where}, is not on her post: ${r2(r.off)} off it`);
  }
  want(sides >= 30, `Lady Basilia: a man can stand within her reach on only ${sides} sides of her`);
  // a man stood as near her as he may, on every side: she does not step back into him
  let close = 0;
  for (let deg = -170; deg <= 180; deg += 10) {
    const at = spotOn(deg, NEAR);
    if (!at) continue;
    close += 1;
    const r = await talkFrom(at, { iron: false });
    want(r.nearest > NEAR - 0.005, `Lady Basilia, talking with a man stood ${deg}° round from her facing, ${r2(at.d)} from her post: she steps back into him, ${r2(r.nearest)} from him`);
  }
  console.log(`Lady Basilia turned from her brazier: a man a pace off on each of ${sides} sides of her (every 10°), nothing of her into its iron turning to him, turned, or turning back; her head on his eyes; back on her post after; a man as near as he may stand, on ${close} sides, never stepped into`);
});

// ---------- Master Gervase drawn with his glade's table ----------
// He works out in the open, at a table (its work and awning with it) his place draws only within 45 of his post: he
// is drawn when it is, wherever the man stands — never seen from the village at work on nothing (from 45 out to
// where the masters are drawn, 70), nor under the rock with a man in the workshop.
section('glade', async () => {
  const g = G.masters.gervase;
  const post = g.place.post;
  const table = g.place.group.getObjectByName('workshop-glade');
  want(!!table, "Master Gervase's place has no 'workshop-glade': his table, its work and awning");
  if (!table) return;
  fresh({ rank: 'Squire' });
  // toward the village, its clearing's west edge 45.3 off him (the eye's line to him clear there: the review's)
  const way = { x: -63.35 - post.x, z: 15.85 - post.z };
  const len = Math.hypot(way.x, way.z);
  const spots = [['at the stone', G.places().stone, true], ['in the workshop, under the rock', G.places().workshop, false]];
  for (const off of [44, 45.3, 50, 60, 69, 75]) spots.push([`${off} toward the village`, { x: post.x + (way.x / len) * off, z: post.z + (way.z / len) * off }, off < 45]);
  for (const [where, at, shown] of spots) {
    put(at);
    await step(0.1);
    const off = dist(player.pos, post);
    want(g.body.group.visible === table.visible && table.visible === shown, `Master Gervase, a man ${where} (${r2(off)} off his post): drawn ${g.body.group.visible}, his table drawn ${table.visible}`);
  }
  console.log(`Master Gervase drawn with his glade's table: at the stone and 44 off, both; from 45.3 to 75 toward the village, and in the workshop under the rock, neither`);
});

// ---------- run 2b: Dame Idonea's stone house ----------
section('house', async () => {
  const house = G.masters.idonea.place;
  const F = house.floors;
  const post = house.post;
  want(house.id === 'house' && !house.standIn, `Dame Idonea's house is not built for real: ${house.id}${house.standIn ? ' (stand-in)' : ''}`);
  // its door's spot: among the world's, the glue's, with its act and its refusal, not one of main.js's own ids
  const doorSpot = house.spots.find((sp) => sp.id === 'house-door');
  const main = mainIds();
  want(!!doorSpot && house.spots.length === 1 && world.interactables.includes(doorSpot) && G.owns(doorSpot) && typeof doorSpot.act === 'function' && typeof doorSpot.refused === 'string' && !main.has(doorSpot.id), `the house's spots: ${house.spots.map((sp) => sp.id).join(', ')} — the door among the world's ${world.interactables.includes(doorSpot)}, the glue's ${G.owns(doorSpot)}`);
  // her post, her bench: in her hall (the room the place gives them)
  want(G.masters.idonea.spot.room === 'house-hall' && G.masters.idonea.bench.room === 'house-hall' && post.room === 'house-hall', `Dame Idonea's spot in ${G.masters.idonea.spot.room}, her bench in ${G.masters.idonea.bench.room}`);

  // ---- the door: shut, it stops him; E opens it, creaking; in; refused in its way; shut from within ----
  const D = house.door;
  const DX = (D.x0 + D.x1) / 2;
  const onSteps = { x: DX, z: D.z1 + 1.2 };
  const inHall = { x: DX, z: D.z0 - 2.4 };
  fresh({ rank: 'Squire' });
  put(onSteps);
  await step(0.2);
  await walk(inHall, 3);
  want(house.swing.state === 'shut' && player.pos.z > D.z1, `the house's shut door: ${house.swing.state}, he walked to z ${r2(player.pos.z)} (its face ${D.z1})`);
  put(onSteps);
  await step(0.2);
  sounds.length = 0;
  G.interact(doorSpot);
  await step(2);
  const creak = sounds.find((x) => x[0] === 'creak');
  want(house.swing.state === 'open' && !!creak && creak[1] > 0.5 && creak[1] <= 1 && !sounds.some((x) => x[0] === 'art'), `E at the house's door: it is ${house.swing.state}, creaking ${JSON.stringify(sounds)}`);
  await walk(inHall, 4);
  const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
  want(dist(player.pos, inHall) < 0.5 && room === 'house-hall' && Math.abs(player.pos.y - F.floor0) < 0.05, `through the house's door: at ${r2(player.pos.x)}, ${r2(player.pos.y)}, ${r2(player.pos.z)} in ${room}`);
  put({ x: DX, z: (D.z0 + D.z1) / 2 });
  await step(0.2);
  toasts.length = 0;
  G.interact(doorSpot);
  await step(0.3);
  want(said(doorSpot.refused) && house.swing.state === 'open', `E at the house's door with him in its way: said ${JSON.stringify(toasts)}, the door ${house.swing.state}`);
  put(inHall);
  await step(0.2);
  sounds.length = 0;
  G.interact(doorSpot);
  await step(2);
  want(house.swing.state === 'shut' && sounds.some((x) => x[0] === 'shut'), `E at the house's open door from within: ${house.swing.state}, ${JSON.stringify(sounds)}`);

  // ---- Dame Idonea holds her own storey only: a man upstairs walks over where she stands below ----
  const body = G.masters.idonea.body;
  const hers = world.colliders.filter((c) => c.r === 0.3 && c.x === post.x && c.z === post.z);
  const y1 = Math.min(post.y + body.height + 0.3, F.floor1 - 0.35);
  want(hers.length === 1 && hers[0].y0 === post.y - 1 && Math.abs(hers[0].y1 - y1) < 1e-9, `Dame Idonea's collider: ${JSON.stringify(hers)} (heights ${r2(post.y - 1)}..${r2(y1)} wanted)`);
  const over = { x: post.x, z: post.z - 0.4 };
  put({ x: post.x, z: post.z + 2.2, y: F.floor1 });
  await step(0.2);
  await walk(over, 4);
  want(Math.abs(player.pos.y - F.floor1) < 0.05 && dist(player.pos, over) < 0.2, `upstairs, walking over where Dame Idonea stands below: he stands at ${r2(player.pos.x)}, ${r2(player.pos.y)}, ${r2(player.pos.z)} (${r2(dist(player.pos, over))} short)`);
  put({ x: post.x - 2, z: post.z, y: F.floor0 });
  await step(0.2);
  await walk(post, 3);
  want(Math.abs(player.pos.y - F.floor0) < 0.05 && dist(player.pos, post) > 0.6, `downstairs he walks into Dame Idonea (${r2(dist(player.pos, post))} from her)`);
  // ---- squeezing behind her: the shelves at her back have the last word, not she (the masters' colliders go
  // in before their places') — at no frame's end is his body in any of the house's rects ----
  const rects = world.colliders.filter((c) => c.minX !== undefined && c.cos === undefined && c.minX < post.x + 3 && c.maxX > post.x - 3 && c.minZ < post.z + 2 && c.maxZ > post.z - 2);
  const RAD = 0.35;
  let deepest = { by: 0 };
  for (const [fx, fz] of [
    [-1.4, -0.2],
    [1.4, -0.2],
    [-1.0, 0.6],
    [1.0, 0.6],
  ]) {
    for (const aim of [
      { x: post.x, z: post.z - 0.6 },
      { x: post.x - fx * 0.3, z: post.z - 0.55 },
    ]) {
      put({ x: post.x + fx, z: post.z + fz, y: F.floor0 });
      await step(0.05);
      player.walkRoute([aim], () => {});
      for (let i = 0; i < 60; i++) {
        player.update(1 / 30, 0, world.colliders);
        for (const c of rects) {
          if (c.y0 !== undefined && !(player.pos.y + 1.45 > c.y0 + 0.05 && player.pos.y < c.y1 - 0.3)) continue;
          const by = RAD + Math.min(player.pos.x - c.minX, c.maxX - player.pos.x, player.pos.z - c.minZ, c.maxZ - player.pos.z);
          if (by > deepest.by + 1e-9) deepest = { by, in: c.name ?? 'a rect', at: `${r2(player.pos.x)}, ${r2(player.pos.z)}` };
        }
      }
      player.route = null;
    }
  }
  want(deepest.by < 0.02, `squeezing behind Dame Idonea his body is left ${r2(deepest.by)} into ${deepest.in} (at ${deepest.at})`);

  // ---- the study upstairs is a place of peace: an art there is refused in its own words; in the hall it is cast ----
  fresh({ rank: 'Squire', mentor: 'idonea', levels: lvFor('sword', 8), training: { learned: { [sword1.id]: '2026-06-01' }, keys: keysWith(sword1.id) } });
  const study = { x: post.x, z: post.z + 4, y: F.floor1 };
  want(MAIN.insides.roomAt(study.x, study.y, study.z)?.id === 'house-study' && MAIN.insides.peaceAt(study.x, study.y, study.z) === 'Not among the books.', `the study: room ${MAIN.insides.roomAt(study.x, study.y, study.z)?.id}, its peace ${MAIN.insides.peaceAt(study.x, study.y, study.z)}`);
  put(study);
  await step(0.3);
  toasts.length = 0;
  G.arts.readyAll();
  press('Digit1');
  want(said('Not among the books.') && player.mode === 'normal', `an art in Dame Idonea's study: said ${JSON.stringify(toasts)}, mode ${player.mode}`);
  put({ x: study.x, z: study.z, y: F.floor0 });
  await step(0.3);
  G.arts.readyAll();
  press('Digit1');
  want(player.mode === 'art', `an art in her hall below the study was not cast (mode ${player.mode})`);
  await step(2);

  // ---- her targets: the scorched oak post rocks, the pillar has no pivot ----
  fresh({ rank: 'Squire', mentor: 'idonea', levels: lvFor('sword', 8) });
  await strikeTargets('idonea', 'post pillar', (t) => ({ x: post.x - t.x, z: post.z + 4 - t.z })); // (from the hall's middle)

  // ---- crowned from upstairs: he is brought down to the mark's land, and kneels there ----
  const mark = house.ceremony;
  const kneel = { x: mark.x + Math.sin(mark.facing) * 1.75, z: mark.z + Math.cos(mark.facing) * 1.75 };
  const land = MAIN.insides.groundAt(kneel.x, kneel.z);
  const r = await crownAt('idonea', { from: study, cutAt: 7 }); // (cut short once he kneels: 5.1 s in)
  want(!!r.man && dist(r.man, kneel) < 0.3 && Math.abs(r.man.y - land) < 0.05 && r.kneeling, `crowned from upstairs (${r2(study.y)}): he is at ${JSON.stringify(r.man)}, kneeling ${r.kneeling} — on the land ${r2(land)} at ${r2(kneel.x)}, ${r2(kneel.z)} wanted`);
  console.log("Dame Idonea's house: its door on E, creaking, refused in its words; she holds her own storey only, and the shelves at her back keep a man out of them; the study's peace; the oak post rocks, the pillar stands; crowned from upstairs he kneels on the mark's land");
});

// ---------- run 2b: Master Gervase's glade, his stone, the workshop below ----------
section('workshop', async () => {
  const ws = G.masters.gervase.place;
  const L = LAYOUT.masters.gervase;
  want(ws.id === 'workshop' && !ws.standIn && ws.stone === stone, `Master Gervase's workshop is not built for real: ${ws.id}${ws.standIn ? ' (stand-in)' : ''}`);
  // its rooms are its own, each once (insides.addRoom throws on a second of one id: no stand-in's is left)
  const ids = MAIN.insides.rooms.map((rm) => rm.id);
  want(['workshop', 'workshop-stair', 'workshop-stair-mid', 'workshop-stair-top'].every((id) => ids.filter((x) => x === id).length === 1), `the workshop's rooms: ${ids.join(', ')}`);
  // E is handed its spots themselves (the stone's `off` lives on the stone's own object), the stone's once
  const lever = ws.spots.find((sp) => sp.id === 'workshop-lever');
  const main = mainIds();
  want(ws.spots[0] === stone.spot && !!lever && world.interactables.filter((sp) => sp === stone.spot).length === 1 && world.interactables.includes(lever) && G.owns(stone.spot) && G.owns(lever) && lever.room === 'workshop' && typeof lever.act === 'function' && !main.has(lever.id) && !main.has(stone.spot.id), `the workshop's spots: ${ws.spots.map((sp) => sp.id).join(', ')} — the stone's among the world's ${world.interactables.filter((sp) => sp === stone.spot).length} times, the lever's room ${lever?.room}`);

  // ---- shown, he knocks, goes down the stair, and the stone shuts itself behind him (the glue only steps it, with him) ----
  fresh({ mentor: 'gervase', training: { shown: '2026-06-01' } });
  await shut();
  put({ x: stone.face.x + out.x * 1.2, z: stone.face.z + out.z * 1.2 });
  await step(0.2);
  sounds.length = 0;
  // (the dust off its edges as it grinds: the place throws it with the glue's fx, handed to it)
  const dust = G.fx.dust;
  let puffs = 0;
  G.fx.dust = (...a) => ((puffs += 1), dust.apply(G.fx, a));
  try {
    G.interact(stone.spot);
    await step(3.2);
    await step(2.8);
  } finally {
    G.fx.dust = dust;
  }
  const grind = sounds.find((x) => x[0] === 'grind');
  const thud = sounds.find((x) => x[0] === 'art' && x[1] === 'thud');
  want(stone.state() === 'open' && !!grind && grind[1] > 0.5 && grind[2] === 2.6 && !!thud, `the stone knocked on: ${stone.state()}, its sounds ${JSON.stringify(sounds.filter((x) => x[0] !== 'tap'))} (the grind for 2.6 s, the thud as it stops)`);
  want(puffs >= 3, `the stone knocked on: ${puffs} puffs of dust off its edges as it ground open`);
  const St = L.stair;
  const onStair = { x: (St.minX + St.maxX) / 2, z: (St.minZ + St.maxZ) / 2 };
  await walk({ x: stone.face.x, z: stone.face.z - 0.6 }, 2);
  await walk(onStair, 4);
  const down = player.pos.y < sill - 1;
  await step(3);
  want(down && stone.state() !== 'open', `gone down the stair (${r2(player.pos.y)}; the sill ${r2(sill)}), the stone behind him is ${stone.state()}`);
  await step(3);
  // ---- the lever below opens it again (its own act: the glue calls it) ----
  put(lever);
  await step(0.2);
  want(stone.state() === 'shut' && !lever.off && MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id === 'workshop', `at the lever: the stone ${stone.state()}, the lever ${lever.off ? 'off' : 'offered'}, in ${MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id}`);
  G.interact(lever);
  await step(3);
  want(stone.state() === 'open', `the lever pulled: the stone is ${stone.state()}`);
  await shut();

  // ---- the showing's spots and its eye, clear of the rock (ascent.js stages them; the place's own stood
  // Master Gervase where HE knocks, `stone.master` — at the showing the man knocks, the master stands aside) ----
  const f = stone.face;
  const at = stone.knockAt;
  const along = { x: out.z, z: -out.x };
  const side = Math.sign((at.x - f.x) * along.x + (at.z - f.z) * along.z) || 1;
  const gx = f.x + out.x * 0.9 - along.x * side * 1.3;
  const gz = f.z + out.z * 0.9 - along.z * side * 1.3;
  const gy = MAIN.insides.groundAt(gx, gz, f.y + 1);
  const yaw = Math.atan2(out.x, out.z) - side * 0.55;
  const eye = { x: Math.sin(yaw) * Math.cos(0.2), y: Math.sin(0.2), z: Math.cos(yaw) * Math.cos(0.2) };
  const fx0 = f.x + out.x * 1.2;
  const fz0 = f.z + out.z * 1.2;
  const clear = MAIN.insides.sight(fx0, sill + 1.4, fz0, eye.x, eye.y, eye.z, 4.8);
  want(!solidAt(world.colliders, gx, gz, 0.3, gy) && !solidAt(world.colliders, at.x, at.z, 0.3, sill) && dist({ x: gx, z: gz }, at) > 0.9 && clear > 4.8 - 1e-6, `the showing: Master Gervase's place (${r2(gx)}, ${r2(gz)}) solid ${solidAt(world.colliders, gx, gz, 0.3, gy)}, the knock's solid ${solidAt(world.colliders, at.x, at.z, 0.3, sill)}; the eye clear for ${r2(clear)} of 4.8`);

  // ---- the walk home's test (mentors.js insideWalls) and the workshop's own inside() agree where a man can be ----
  const R = L.room;
  const disagree = [];
  const both = (x, z, y, wanted) => {
    const a = G.inside(x, z, y);
    const b = ws.inside(x, z, y);
    if (a !== wanted || b !== wanted) disagree.push(`(${r2(x)}, ${r2(y)}, ${r2(z)}): the glue's ${a}, the workshop's ${b}, ${wanted} wanted`);
  };
  for (let x = R.minX + 0.5; x < R.maxX; x += 2.25) {
    for (let z = R.minZ + 0.5; z < R.maxZ; z += 2.5) {
      both(x, z, R.y, true);
      both(x, z, R.y + 1.2, true);
      both(x, z, surfaceHeight(x, z), false); // (the ground over it)
    }
  }
  for (let z = St.minZ + 0.2; z < St.maxZ; z += 0.6) {
    const y = MAIN.insides.groundAt(onStair.x, z, 1);
    both(onStair.x, z, y, true);
    both(onStair.x, z, y + 1, true);
  }
  both(f.x, (L.stone.z - L.stone.thick / 2), sill, true); // (in the open stone's doorway)
  both(at.x, at.z, sill, false); // (before the stone)
  want(disagree.length === 0, `the walk home's test and the workshop's own: ${disagree.length} points apart — ${disagree.slice(0, 4).join(' / ')}`);

  // ---- tp workshop sets him down clear of what stands in the room ----
  const tp = G.places().workshop;
  want(!solidAt(world.colliders, tp.x, tp.z, 0.35, tp.y) && MAIN.insides.roomAt(tp.x, tp.y, tp.z)?.id === 'workshop', `tp workshop: (${r2(tp.x)}, ${r2(tp.y)}, ${r2(tp.z)}) solid ${solidAt(world.colliders, tp.x, tp.z, 0.35, tp.y)}`);

  // ---- his targets: three shields in the gallery, each on its post's pivot ----
  fresh({ rank: 'Squire', mentor: 'gervase', levels: lvFor('sword', 8), training: { shown: '2026-06-01' } });
  await strikeTargets('gervase', 'shield shield shield', () => ({ x: 0, z: 1 })); // (from the room, before them)
  console.log("Master Gervase's workshop: its rooms and spots its own; knocked open with the game's grind and thud and the dust off its edges, shut by itself behind a man gone down, opened by the lever below; the showing clear of the rock; the walk home's test agreeing with the workshop's; tp into the room clear; the shields rock");
});

// ---------- The Five Virtues: Elder Oswin's grove, and what a meric may take in ----------
// a spot beside a thing of the world (a spring, a fire, a tree): a step and a half clear of it, on open ground
// a man may stand on, the way toward `toward` tried first → { x, y, z }, or null
function standBy(e, toward) {
  const base = Math.atan2(toward.x - e.x, toward.z - e.z);
  const r = (e.r ?? 0) + 1.5;
  for (let i = 0; i < 72; i++) {
    const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 36);
    const x = e.x + Math.sin(a) * r;
    const z = e.z + Math.cos(a) * r;
    const y = MAIN.insides.groundAt(x, z);
    if (!solidAt(world.colliders, x, z, 0.5, y) && !REALM_BOUND.clamp({ x, z })) return { x, y, z };
  }
  return null;
}
section('grove', async () => {
  const m = G.masters.oswin;
  const grove = m.place;
  const GR = LAYOUT.masters.oswin.grove;
  want(grove.id === 'grove' && !grove.standIn && LAYOUT.masters.oswin.place === grove.id, `Elder Oswin's grove is not built for real: ${grove.id}${grove.standIn ? ' (stand-in)' : ''}`);
  const reached = importsFrom('src/main.js');
  want(reached.has('src/scene/masters/grove.js') && reached.has('src/ascent/voices/oswin.js'), `the game's modules (${reached.size}, from main.js): grove.js ${reached.has('src/scene/masters/grove.js')}, voices/oswin.js ${reached.has('src/ascent/voices/oswin.js')}`);
  // it stands open: no door, no gate, no room, nothing low overhead — the master and his table out of doors, on the land
  const roomed = [grove.post, grove.bench, grove.ceremony, ...grove.targets, ...grove.elements].map((p) => MAIN.insides.roomAt(p.x, p.y ?? MAIN.insides.groundAt(p.x, p.z), p.z)?.id).filter(Boolean);
  want(grove.spots.length === 0 && grove.overhead.length === 0 && roomed.length === 0, `the grove stands open: ${grove.spots.length} spots of its own, ${grove.overhead.length} low doors, rooms ${roomed.join(', ') || 'none'}`);
  for (const [what, sp] of [
    ['Elder Oswin', m.spot],
    ['his table', m.bench],
  ]) {
    const land = MAIN.insides.groundAt(sp.x, sp.z);
    want(!sp.room && MAIN.insides.roomAt(sp.x, sp.y, sp.z) === null && Math.abs(sp.y - land) < 0.05 && grove.within(sp.x, sp.z, sp.y, 0), `${what}: in room ${sp.room ?? MAIN.insides.roomAt(sp.x, sp.y, sp.z)?.id ?? 'none'}, on ${r2(sp.y)} (the land there ${r2(land)}), within the glade ${grove.within(sp.x, sp.z, sp.y, 0)}`);
  }
  // main.js's own E ids are none of his (it answers those before it asks the glue)
  const main = mainIds();
  want(!main.has(m.spot.id) && !main.has(m.bench.id), `Elder Oswin's spots are main.js's own ids: ${m.spot.id} ${main.has(m.spot.id)}, ${m.bench.id} ${main.has(m.bench.id)}`);

  // ---- his targets: three straw figures, each on its pivot (struck from the glade's middle) ----
  fresh({ rank: 'Squire', mentor: 'oswin', levels: lvFor('sword', 8) });
  await strikeTargets('oswin', 'figure figure figure', (t) => ({ x: GR.x - t.x, z: GR.z - t.z }));

  // ---- his table: a device taught by Master Gervase to Elder Oswin's squire is built there, and nowhere else ----
  fresh({ rank: 'Squire', mentor: 'oswin', levels: lvFor('artificer', Math.max(device.level, 3)), training: { learned: beforeDevice } });
  put(G.places().gervase);
  await step(0.3);
  const h = await talk('gervase', once(`Teach me ${device.name}`), 30);
  await step(0.2);
  const benches = () => MASTER_ORDER.map((q) => `${q}:${G.masters[q].bench.off ? 'off' : G.masters[q].bench.label}`).join(' ');
  want(scriptOf(h) === 'pupilOf' && S.artToBuild() === device.id && !S.getTraining().learned[device.id], `Master Gervase teaches Elder Oswin's squire the ${device.name} (${scriptOf(h)}): waiting ${S.artToBuild()}, built ${!!S.getTraining().learned[device.id]}`);
  want(benches() === MASTER_ORDER.map((q) => `${q}:${q === 'oswin' ? `build the ${device.name}` : 'off'}`).join(' '), `a device waiting for Elder Oswin's squire, offered at: ${benches()}`);
  put(G.places()['gervase-bench']);
  await step(0.2);
  sounds.length = 0;
  G.interact(G.masters.gervase.bench);
  await step(3);
  want(player.mode === 'normal' && S.artToBuild() === device.id && !sounds.some((s) => s[0] === 'tap'), `Master Gervase's bench built the ${device.name} for another master's squire (mode ${player.mode}, waiting ${S.artToBuild()})`);
  put(G.places()['oswin-bench']);
  await step(0.2);
  toasts.length = 0;
  sounds.length = 0;
  G.interact(m.bench);
  const began = player.mode === 'art';
  await step(2.0);
  const early = !!S.getTraining().learned[device.id];
  await step(0.6);
  const onKey = S.keysOf().indexOf(device.id) + 1 || null;
  want(began && !early && !!S.getTraining().learned[device.id] && said(T.builtLine(device, onKey)) && sounds.filter((s) => s[0] === 'tap').length === 4 && m.bench.off, `the ${device.name} at Elder Oswin's table: begun ${began}, early ${early}, built ${!!S.getTraining().learned[device.id]}, told ${said(T.builtLine(device, onKey))}, ${sounds.filter((s) => s[0] === 'tap').length} taps, the table still offered ${!m.bench.off}`);

  // ---- what a meric may take into his body, as the glue gives it to the arts: the grove's own four; in the
  // village every house's standing water (the well, the goose-wife's pond), the butt by his own wall and the
  // campfire; and a tree. Each is taken in from beside it, his eye on it: its own word is said, its key's tile
  // says what he holds, and the same key lets it out ----
  const absorb = P.artsOf('meric').find((a) => a.does.some((d) => d.kind === 'absorb'));
  const piece = absorb.does.find((d) => d.kind === 'absorb');
  const before = Object.fromEntries(P.artsOf('meric').filter((a) => a.slot <= absorb.slot).map((a) => [a.id, '2026-06-01']));
  const watered = LAYOUT.houses.filter((hs) => HOUSES[hs.id]?.water);
  const things = [
    ...MASTER_ORDER.flatMap((q) => (G.masters[q].place.elements ?? []).map((e) => ({ what: `the ${G.masters[q].place.id}'s ${e.kind}`, toward: G.masters[q].spot, ...e }))),
    ...watered.map((hs) => ({ what: `the water at the ${hs.id}`, toward: LAYOUT.campfire, kind: 'water', ...houseToWorld(hs, HOUSES[hs.id].water.u, HOUSES[hs.id].water.v), r: HOUSES[hs.id].water.r })),
    { what: 'the butt by his own wall', toward: LAYOUT.campfire, kind: 'water', x: LAYOUT.hovel.x + HOVEL.barrel.x, z: LAYOUT.hovel.z + HOVEL.barrel.z, r: HOVEL.barrel.r },
    { what: 'the campfire', toward: LAYOUT.hovel, kind: 'fire', x: LAYOUT.campfire.x, z: LAYOUT.campfire.z, r: 0 },
  ];
  // (a tree of the village's own, far from all the rest: nothing but wood in a man's reach beside it)
  const alone = world.mapMarks.trees.find((t) => Math.hypot(t.x, t.z) < 60 && things.every((e) => dist(e, t) > piece.range * 3) && standBy({ ...t, r: 0.4 }, LAYOUT.campfire));
  if (want(!!alone, 'no tree of the village stands clear of its water and its fire')) things.push({ what: 'a tree of the village', toward: LAYOUT.campfire, kind: 'wood', x: alone.x, z: alone.z, r: 0.4 });
  want(grove.elements.map((e) => e.kind).sort().join(' ') === Object.keys(piece.elements).sort().join(' ') && watered.length >= 2, `the grove offers ${grove.elements.map((e) => e.kind).join(', ')} (${Object.keys(piece.elements).join(', ')}: every element the art can take); houses with standing water: ${watered.map((hs) => hs.id).join(', ')}`);
  const words = new Map(); // each element's own word, as the narrator said it
  let took = 0;
  for (const e of things) {
    const at = standBy(e, e.toward);
    if (!want(!!at, `${e.what}: nowhere to stand beside it`)) continue;
    fresh({ rank: 'Squire', mentor: 'oswin', levels: lvFor('meric', Math.max(absorb.level, 8)), training: { learned: before, keys: keysWith(absorb.id) } });
    put(at);
    await step(0.3);
    eyeOn(e);
    toasts.length = 0;
    nudged.length = 0;
    press('Digit1');
    await step(absorb.cast.time + 0.4);
    const held = G.arts.lasts().held;
    const tile = tileOn(1);
    const told = toasts.filter((x) => x.endsWith('(The same key lets it out.)'));
    const word = told[0] ?? null;
    want(held?.kind === e.kind && told.length === 1 && !said(/^Nothing here to take in/) && nudged.length === 0 && tile.state === 'on' && tile.note === `${e.kind}: let out`, `${e.what}, from ${r2(dist(player.pos, e))} off with his eye on it: he holds ${held?.kind ?? 'nothing'} (${e.kind} wanted), told ${JSON.stringify(toasts)}, his key's tile ${tile.state} “${tile.note}”`);
    if (word) words.set(e.kind, (words.get(e.kind) ?? new Set()).add(word));
    // the same key lets it out: nothing held, and the art's wait begun as it ends
    press('Digit1');
    await step(1.0);
    const after = tileOn(1);
    want(G.arts.lasts().held === null && after.state === 'wait' && after.note === '', `${e.what}, let out by the same key: he holds ${G.arts.lasts().held?.kind ?? 'nothing'}, his key's tile ${after.state} “${after.note}”`);
    if (held?.kind === e.kind) took += 1;
  }
  eyeYaw = 0;
  // each element has one word of its own, and no two the same
  const said1 = [...words.values()].map((s) => [...s]);
  want(words.size === Object.keys(piece.elements).length && said1.every((s) => s.length === 1) && new Set(said1.flat()).size === words.size, `the elements' words: ${JSON.stringify([...words].map(([k, s]) => [k, [...s]]))}`);
  // …and where nothing of the kind is in reach — no tree, no water, no fire — he is told so, and his key blinks
  const far = (p) => things.every((e) => dist(e, p) > piece.range + (e.r ?? 0) + 2) && [...world.mapMarks.trees, ...(world.roadside?.trees ?? []), ...(world.masterwoods?.trees ?? [])].every((t) => dist(t, p) > piece.range + 3);
  let bare = null;
  for (let d = 0; d < 140 && !bare; d += 2) {
    const p = ROAD.at(d);
    if (far(p) && !solidAt(world.colliders, p.x, p.z, 0.5, MAIN.insides.groundAt(p.x, p.z)) && !REALM_BOUND.clamp({ x: p.x, z: p.z })) bare = { x: p.x, z: p.z };
  }
  if (want(!!bare, 'no stretch of the road stands clear of every tree, water and fire')) {
    fresh({ rank: 'Squire', mentor: 'oswin', levels: lvFor('meric', Math.max(absorb.level, 8)), training: { learned: before, keys: keysWith(absorb.id) } });
    put(bare);
    await step(0.3);
    toasts.length = 0;
    nudged.length = 0;
    press('Digit1');
    await step(absorb.cast.time + 0.4);
    want(G.arts.lasts().held === null && said(/^Nothing here to take in\./) && nudged.includes(1) && player.mode === 'normal', `on the bare road (${r2(bare.x)}, ${r2(bare.z)}), nothing in reach: he holds ${G.arts.lasts().held?.kind ?? 'nothing'}, told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}`);
  }
  console.log(`the grove: built for real, open to the sky; its three figures; the ${device.name} built at Elder Oswin's table by his own squire; ${took} of ${things.length} things taken into a meric's body where they stand (the grove's ${grove.elements.map((e) => e.kind).join(', ')}; the water at the ${watered.map((hs) => hs.id).join(' and the ')}, the butt, the campfire, a tree), each let out by the same key, and nothing taken on the bare road`);
});

// ---------- an art just taught, tried at each target of his mentor's place: praised by a master who saw it ----------
// Each target a lesson of its own (the praise is the art's once). The yard's pells and butt, the house's post and
// pillar, the court's and the hall's straw men are on their master's floor: praised. Master Gervase's shields are
// in the gallery a storey and more under his glade, where he stands: not a word from him — and the art, tried after
// before him in the glade, praised there.
// a tall man, and a tall hat, stoop to the workshop's doorway (1.7 under the stone): crouched as he goes under it,
// a hat too tall to stoop under taken off and put back on below — and a man of the figure's own height, bare-headed,
// walks straight in (player.js `overheads`, measured by the glue from his looks and his outfit)
section('stoop', async () => {
  const L = LAYOUT.masters.gervase;
  const St = L.stair;
  // (main.js puts his looks on his body as they change, and the glue measures him by them: done here by hand)
  const looks = (height, age) => {
    S.setHeroLooks({ height, age });
    player.setLooks(S.heroLooks());
    G.dress();
  };
  const through = async () => {
    await shut();
    put({ x: stone.face.x + out.x * 1.2, z: stone.face.z + out.z * 1.2 });
    await step(0.2);
    G.interact(stone.spot);
    await step(6);
    let crouch = 0;
    let hatOff = false;
    let hatOffBelow = false;
    player.walkRoute([{ x: stone.face.x, z: stone.face.z - 0.6 }, { x: (St.minX + St.maxX) / 2, z: St.maxZ - 1.2 }, { x: (St.minX + St.maxX) / 2, z: St.minZ + 0.2 }, { x: (St.minX + St.maxX) / 2, z: L.room.maxZ - 2 }], () => {});
    for (let t = 0; t < 9; t += 1 / 30) {
      await stepOnce(1 / 30);
      crouch = Math.max(crouch, player.crouch01);
      if (player.hatOff) hatOff = true;
      if (player.pos.z < L.room.maxZ - 0.5 && player.hatOff) hatOffBelow = true; // (in the room, 3.2 to its ceiling)
    }
    player.route = null;
    const below = player.pos.y < sill - 2;
    return { crouch, hatOff, hatOffBelow, below };
  };
  // the figure's own height, a peasant's bare head: no stoop
  looks(67, 25);
  fresh({ mentor: 'gervase', training: { shown: '2026-06-01' } });
  const plain = await through();
  want(plain.below && plain.crouch < 0.05 && !plain.hatOff, `a man of 5′7″, bare-headed, through the stone's doorway: ${JSON.stringify(plain)} (no stoop, gone down)`);
  // seven feet tall, a Lord wizard in his tall pointed hat
  looks(84, 40);
  fresh({ rank: 'Lord', levels: lv({ wis: 16 }, 10), mentor: 'gervase', training: { shown: '2026-06-01' } });
  want(S.titlePath() === 'wizard' && player.headTop > 2.2 && player.bareTop > 1.8 && player.bareTop < player.headTop, `a seven-foot Lord wizard measured: title ${S.titlePath()}, ${r2(player.headTop)} with his hat, ${r2(player.bareTop)} without`);
  const tall = await through();
  want(tall.below && tall.crouch > 0.4 && tall.hatOff && !tall.hatOffBelow && !player.hatOff, `a seven-foot Lord wizard through the stone's doorway: ${JSON.stringify(tall)} (stooped, his hat off under the stone and on again in the room)`);
  // at Highstrand nothing of the masters' hangs over him
  G.onPlace('campus');
  want(player.overheads.length === 0 && !player.hatOff, `away from the village: ${player.overheads.length} overheads`);
  G.onPlace('village');
  want(player.overheads.length >= 7, `home again: ${player.overheads.length} overheads (the house's door, the hall's, the workshop's room, passage and doorway)`);
  looks(67, 25);
  fresh();
});
section('praise', async () => {
  const Y = LAYOUT.masters.warin.yard;
  const hp = G.masters.idonea.place.post;
  // where a blow at each is struck from (strikeTargets' own ways): a pace before it, on its floor
  const GR = LAYOUT.masters.oswin.grove; // (the glade's middle: his figures are struck from its side)
  const WAYS = { warin: (t) => ({ x: Y.x - t.x, z: Y.z - t.z }), idonea: (t) => ({ x: hp.x - t.x, z: hp.z + 4 - t.z }), gervase: () => ({ x: 0, z: 1 }), basilia: () => ({ x: 1, z: 0 }), oswin: (t) => ({ x: GR.x - t.x, z: GR.z - t.z }) };
  // each master's own kind's first art (One Kind Each) — Master Gervase's a device, built at his bench
  const FIRST = Object.fromEntries(MASTER_ORDER.map((q) => [q, P.artsOf(CONFIG.masters[q].path)[0]]));
  const praised = (id) => calls.some((c) => c.who === masterWho(id) && T.VOICES[id].praise(FIRST[id]).includes(c.text));
  let tried = 0;
  for (const id of MASTER_ORDER) {
    const art = FIRST[id];
    const m = G.masters[id];
    for (let i = 0; i < m.targets.length; i++) {
      const t = m.targets[i];
      const what = `${id}'s ${t.kind} ${i + 1}`;
      fresh({ rank: 'Squire', mentor: id, levels: lvFor(CONFIG.masters[id].path, 8), training: id === 'gervase' ? { shown: '2026-06-01' } : {} });
      put(G.places()[id]);
      await step(0.3);
      await talk(id, once(`Teach me ${art.name}`));
      if (P.builtAtBench(art)) {
        put(G.places()[`${id}-bench`]);
        await step(0.2);
        G.interact(m.bench);
        await step(2.8);
      }
      want(!!S.getTraining().learned[art.id], `${id}: the ${art.name}, his own kind's first, was not taught${P.builtAtBench(art) ? ' and built at his bench' : ''}`);
      const way = WAYS[id](t);
      const n = Math.hypot(way.x, way.z);
      put({ x: t.x + (way.x / n) * (t.r + 0.9), z: t.z + (way.z / n) * (t.r + 0.9), y: t.y });
      await step(0.3);
      player.faceYaw(Math.atan2(t.x - player.pos.x, t.z - player.pos.z));
      const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
      const below = r2(m.where().y - player.pos.y);
      calls.length = 0;
      G.arts.readyAll();
      // (an art that reaches a mind wants his eye on one — Lady Basilia's first is Mind Speech: he looks at
      // her, from wherever in her court or her hall he stands)
      if (art.does.some((d) => d.kind === 'speak' || d.kind === 'read')) eyeOn(m.spot);
      const cast = G.arts.use(S.keysOf().indexOf(art.id) + 1);
      await step(1.2);
      eyeYaw = 0;
      tried += 1;
      if (id === 'gervase') want(cast && room === 'workshop' && !praised(id), `the ${art.name}, just built, tried at ${what} in his gallery (in ${room}, ${below} under him): cast ${cast}, praised from a storey away — ${JSON.stringify(calls)}`);
      else want(cast && praised(id), `the ${art.name}, just taught, tried at ${what} (${below} from his floor): cast ${cast}, not praised — ${JSON.stringify(calls)}`);
    }
    if (id !== 'gervase') continue;
    // …and up in the glade, before him: the art the gallery saw is praised there
    put(G.places().gervase);
    await step(0.3);
    calls.length = 0;
    G.arts.readyAll();
    const cast = G.arts.use(S.keysOf().indexOf(FIRST.gervase.id) + 1);
    await step(1.2);
    want(cast && praised(id), `the ${FIRST.gervase.name}, tried in the gallery and then before Master Gervase in his glade: cast ${cast}, not praised — ${JSON.stringify(calls)}`);
  }
  console.log(`the praise: each master's own first art just taught (Master Gervase's built at his bench), tried at each of the ${tried} targets of the ${P.inWords(MASTER_ORDER.length)} places, praised by that master on its floor — not from Master Gervase's glade over his gallery, and praised before him after`);
});

// ---------- which script each master runs ----------
section('scripts', async () => {
  for (const id of MASTER_ORDER) {
    const other = MASTER_ORDER.find((q) => q !== id);
    const at = G.places()[id];
    for (const [script, setup, policy] of [
      ['peasant', { rank: PEASANT, levels: lv({}, 2) }, pick('Goodbye')],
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
    fresh({ rank: 'King', levels: lv({ ath: 18, int: 18 }, 17), mentor: id, crownOwed: true });
    put(at);
    let h = await talk(id, pick('Not yet', 'Goodbye'));
    const menus = h.filter((x) => x.replies);
    want(scriptOf(h) === 'ceremonyAsk' && menus[1]?.text === T.afterCrown(id) && menus[1].replies.includes('What comes next?') && S.coronationOwed(), `${id}: a crown owed and put off — ${scriptOf(h)}, then “${menus[1]?.text}”`);
    // a King with no mentor: the offer — and the crown at his next talk with the mentor he chose
    fresh({ rank: 'King', levels: lv({ ath: 18, int: 18 }, 17), crownOwed: true });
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
    const ids = full ? [...two('sword'), ...two('wizard'), ...two('dragic')] : [two('sword')[0], two('dragic')[0]];
    fresh({ rank: 'Squire', levels: lv({}, 30), mentor: 'idonea', training: { learned: learnedOf(ids), keys: keysWith(...ids), focus: null } });
    put(G.places().idonea);
    const art = P.teachable(P.levelsOf(st.stats), st.training.learned, null, 'wizard')[0]; // (her own kind's next: One Kind Each)
    const firstEmpty = S.firstEmptyKey();
    const h = await talk('idonea', once(`Teach me ${art.name}`));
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
  fresh({ rank: 'Squire', levels: lv({}, 10) });
  put(G.places().idonea);
  await step(6); // (the load's own word, said and done with)
  toasts.length = 0;
  await talk('idonea', choose);
  const taught = Object.keys(S.getTraining()?.learned ?? {}).map(P.artById);
  const behind = P.teachable(P.levelsOf(st.stats), S.getTraining().learned, S.artToBuild());
  await step(2.2);
  const news = toasts.filter((x) => /[Nn]ew arts? (?:for you|wait for you)/.test(x));
  const teacherOf = (a) => masterWho(MASTER_ORDER.find((q) => CONFIG.masters[q].path === a.path));
  // (one word at most, as the talk ends: a second is the word of the choosing itself, which counts the art she is
  // that moment teaching among the new ones — by her name alone, once more than two arts are told)
  want(taught.length === 1 && taught[0].path === 'wizard' && news.length <= 1 && !news.some((x) => x.includes(taught[0].name)), `over the choosing the narrator announced the art being taught (${taught.map((a) => a.id)}): ${news.join(' / ')}`);
  // (two or fewer: each art beside its master; more: the masters who have them)
  want(news.length === 1 && behind.every((a) => news[0].includes(behind.length > 2 ? teacherOf(a) : `${a.name} from ${teacherOf(a)}`)), `the arts behind the first lesson (${behind.map((a) => a.name).join(', ')}) are not told, each by its master: ${JSON.stringify(news)}`);

  // a rank's word waits on the world's clock (not the wall's), and outlasts a fall and a journey
  fresh({ rank: PEASANT, levels: lv({}, 2) });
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
  // a device he cannot make yet is not begun, and he is told why: its virtue under its level (the test world's
  // `level`), or the device before it in its path not his (an odd save) — the numbers read from paths.js and the save
  const later = P.artsOf('artificer').find((a) => a.level >= 3 && a.slot > 1);
  const ahead = P.artsOf('artificer').filter((a) => a.slot < later.slot);
  for (const [why, levels, learned, words] of [
    ['under its level', lvFor('artificer', later.level - 1), Object.fromEntries(ahead.map((a) => [a.id, '2026-06-01'])), `You cannot build the ${later.name} yet: it needs ${S.STAT_NAMES[P.PATHS.artificer.virtue]} ${later.level}, and yours is ${later.level - 1}.`],
    ['out of its order', lvFor('artificer', 30), {}, `You cannot build the ${later.name} yet: the ${ahead[0].name} comes before it.`],
  ]) {
    fresh({ rank: 'Squire', mentor: 'warin', levels, training: { learned, building: later.id } });
    put(G.places()['warin-bench']);
    await step(0.2);
    toasts.length = 0;
    sounds.length = 0;
    const offered = !G.masters.warin.bench.off;
    G.interact(G.masters.warin.bench);
    await step(4);
    want(offered && player.mode === 'normal' && !sounds.some((x) => x[0] === 'tap') && S.artToBuild() === later.id && said(words), `the ${later.name} waiting ${why}: offered ${offered}, at the bench ${sounds.filter((x) => x[0] === 'tap').length} taps of work, still waiting ${S.artToBuild() === later.id}, told why ${said(words)} (${JSON.stringify(toasts)})`);
  }
  console.log(`the bench: the ${device.name} built at his mentor's bench only, in its 2.3 s of the world, not by a man who fell; a device he cannot make yet not begun, and why said`);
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

// A master stood off his post by a scene (on his Coronation mark; beside the stone at the showing): what his idle
// works at — her lectern, her brazier, his table: whatever bodies.js STATIONS stands at his post for him — is
// not there, so he must not be at it, nor a blow of it heard. Counted over the step just taken (`heard`: the
// sounds' length before it) into r.idleOff { at (s), taps, first, bare (s) }.
// (Nothing stands at Sir Warin's post, nor at Elder Oswin's: the one stands; the other leans on the staff that
// never leaves his hands, idle and talking alike — bodies.js. What goes with a master in his hands is not work
// left at his post: off it he is at it still. For him the seconds are counted that he stood there NOT at it,
// or with what he holds not drawn: `bare`.)
function awayFromWork(m, r, heard, t, dt) {
  if (dist(m.where(), m.place.post) < 0.01) return;
  const layer = m.body.rig.chores; // (Sir Warin's body has none: he stands)
  const chore = m.body.idle.chore ?? null;
  const doing = !!layer && !!chore && layer.name === chore && layer.k > 0.5;
  const stationed = Object.keys(STATIONS[m.id]).length > 0; // (his idle's work stands at his post)
  const carried = !stationed && !!chore && m.body.talk.chore === chore; // (…or is in his hands, wherever he stands)
  const atIt = doing && !carried;
  const taps = sounds.slice(heard).filter((s) => s[0] === 'tap').length;
  if (atIt) r.idleOff.at += dt;
  if (carried && !(doing && Object.values(m.body.extras).every((o) => o.visible))) r.idleOff.bare += dt;
  r.idleOff.taps += taps;
  if ((atIt || taps) && r.idleOff.first === null) r.idleOff.first = t;
}
const idleWords = (m, r) => `${r2(r.idleOff.at)} s at '${m.body.idle.chore}', ${r.idleOff.taps} taps heard, from ${r2(r.idleOff.first)} s in; ${r2(r.idleOff.bare)} s without what he holds in his hands`;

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
  cam.length = 0;
  answer = once('Show me the way in');
  const g = G.masters.gervase;
  const r = { shownAt: null, openedAt: null, early: false, placed: null, man: null, busy: false, held: true, idleOff: { at: 0, taps: 0, first: null, bare: 0 } };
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
    const heard = sounds.length;
    await stepOnce(dt);
    t += dt;
    awayFromWork(g, r, heard, t, dt);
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
  r.cam = [...cam];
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
  want(setDownDark(r.cam), `the showing: the eye is not set down before the stone under the fade: ${movesOf(r.cam)}`);
  want(r.busy && !r.busyAfter && r.home, `the showing: a deed's lock held off ${r.busy}, after ${r.busyAfter}; Master Gervase home ${r.home}`);
  want(r.idleOff.at === 0 && r.idleOff.taps === 0, `the showing: Master Gervase at his idle's work off his post, beside the stone: ${idleWords(G.masters.gervase, r)}`);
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
  // …and with his weapon back in his hand the spell's key still throws it, from his bare hand: softer, and ready
  // again sooner (CONFIG.paths.hands) — no key is refused for want of a spellcaster, and its tile never says so
  for (let i = 0; i < 3; i++) press('KeyX');
  G.arts.readyAll();
  await step(0.3);
  const spellKey = S.keysOf().indexOf(spell.id) + 1;
  const tileBefore = tileOn(spellKey).state;
  toasts.length = 0;
  nudged.length = 0;
  press(`Digit${spellKey}`);
  const thrown = player.mode === 'art';
  const wait = G.arts.state().cooling[spell.id];
  await step(0.3);
  want(S.focusInHand() === null && tileBefore === 'ready' && thrown && nudged.length === 0 && toasts.length === 0 && wait === +(spell.cooldown * CONFIG.paths.hands.cooldown).toFixed(2) && tileOn(spellKey).state === 'wait', `${spell.name} on key ${spellKey} with his weapon in his hand (${S.focusInHand() ?? 'no spellcaster'}): its tile ${tileBefore}, thrown ${thrown}, blinked ${JSON.stringify(nudged)}, told ${JSON.stringify(toasts)}, ready again in ${wait} s (${spell.cooldown} × ${CONFIG.paths.hands.cooldown} wanted), its tile then ${tileOn(spellKey).state}`);
  await step(1.2);
  // (a room's own peace, said in its own words: upstairs among Dame Idonea's books — the house section)
  // no mentor: no keys — nothing is said, nothing blinks, no bar
  fresh({ rank: 'Squire' });
  put(G.places().warin);
  await step(0.3);
  toasts.length = 0;
  nudged.length = 0;
  press('Digit1');
  press('Digit2');
  want(toasts.length === 0 && nudged.length === 0 && barHidden === true, `with no mentor the keys say ${JSON.stringify(toasts)}, blink ${JSON.stringify(nudged)}, the bar hidden ${barHidden}`);
  console.log('the keys: an empty key says so and blinks; X refused before a spell, round after; a spell thrown from a bare hand; no mentor, no keys');
});

// ---------- The Five Virtues, through the glue ----------
// (Every new art cast and measured is virtues.node.mjs's and ascent.node.mjs's. Here: what the GLUE does with
// them — the fifth master's lessons, the title's health and armor, the keys' tiles, the narrator's words, whose
// mind is whose, and the places a man has stood in.)
section('five', async () => {
  const base = CONFIG.player.maxHp;
  const pieceOf = (art, kind) => art.does.find((d) => d.kind === kind);
  const artWith = (path, kind) => P.artsOf(path).find((a) => pieceOf(a, kind));
  const upTo = (art) => Object.fromEntries(P.artsOf(art.path).filter((a) => a.slot <= art.slot).map((a) => [a.id, '2026-06-01']));
  const keyOf = (art) => S.keysOf().indexOf(art.id) + 1;
  // a Lord who knows these arts (and those before each, in its path), one to a key
  const knowing = (mentor, levels, ...arts) => fresh({ rank: 'Lord', mentor, levels, training: { learned: Object.assign({}, ...arts.map(upTo)), keys: keysWith(...arts.map((a) => a.id)) } });
  // its key pressed, and the world stepped through its cast
  const tap = async (art, seconds = art.cast.time + 0.4) => {
    press(`Digit${keyOf(art)}`);
    await step(seconds);
  };
  const xp = (n) => Math.round(n).toLocaleString('en-US');
  const landAt = (p) => MAIN.insides.groundAt(p.x, p.z);
  // open ground in the village, under the sky, and a way to look from it with ten clear paces along it
  const open = { x: LAYOUT.playerSpawn.x + 5, z: LAYOUT.playerSpawn.z + 5 };
  const clearWay = (a) => {
    for (let d = 0; d <= 10; d += 0.5) {
      const p = { x: open.x + Math.sin(a) * d, z: open.z + Math.cos(a) * d };
      if (solidAt(world.colliders, p.x, p.z, 0.5, landAt(p)) || REALM_BOUND.clamp({ ...p }) || MAIN.insides.roomAt(p.x, landAt(p), p.z)) return false;
    }
    return true;
  };
  const way = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8).find(clearWay);
  if (!want(way !== undefined, 'the bench found no ten clear paces of open ground by the hovel')) return;
  const ahead = (d) => ({ x: open.x + Math.sin(way) * d, z: open.z + Math.cos(way) * d });

  // ---- Elder Oswin taken as mentor: Mending, his kind's first, on the key the narrator names; the meric's
  // title, its outfit, its health and its armor from that moment ----
  const mend = P.artsOf('meric')[0];
  fresh({ rank: 'Squire', levels: lvFor('meric', 8) });
  put(G.places().oswin);
  await step(0.3);
  let h = await talk('oswin', choose, 30);
  {
    const aside = h.find((x) => x.aside?.startsWith(`You have learned ${mend.name}.`))?.aside ?? '';
    const named = Number(/Press (\d) to use it/.exec(aside)?.[1] ?? 0) || null;
    want(scriptOf(h) === 'offer' && S.mentorId() === 'oswin' && Object.keys(S.getTraining().learned).join() === mend.id && keyOf(mend) === 1 && named === 1, `Elder Oswin chosen (${scriptOf(h)}): mentor ${S.mentorId()}, taught ${Object.keys(S.getTraining()?.learned ?? {}).join(', ') || 'nothing'} (${mend.name}, his kind's first, wanted), on key ${keyOf(mend)}, the narrator names key ${named} (“${aside}”)`);
    want(S.titlePath() === 'meric' && G.armor.worn().path === 'meric' && titleLine.textContent === P.PATHS.meric.name && player.maxHp === base * CONFIG.paths.health.meric && player.armor === CONFIG.paths.armor.meric[P.armorTier(st.rank)], `his squire by Mindfulness: title ${S.titlePath()}, outfit ${G.armor.worn().path}, the line “${titleLine.textContent}”, health ${player.maxHp} (${base} × ${CONFIG.paths.health.meric} wanted), armor ${player.armor}`);
    // tried before him, it is praised
    calls.length = 0;
    G.arts.readyAll();
    await tap(mend, 1.4);
    want(calls.some((c) => c.who === masterWho('oswin') && T.VOICES.oswin.praise(mend).includes(c.text)), `${mend.name}, just taught, tried before Elder Oswin: ${JSON.stringify(calls)}`);
  }

  // ---- One Kind Each, with a fifth: his menu offers his own kind and no other, the save refuses another from
  // him, and its own master teaches it — as he teaches his to another master's squire ----
  fresh({ rank: 'Squire', levels: lv({}, 10), mentor: 'oswin' });
  put(G.places().oswin);
  h = await talk('oswin', pick('Goodbye'));
  {
    const offered = [...new Set(h.flatMap((x) => x.replies ?? []).filter((r) => r.startsWith('Teach me ')))];
    const his = P.teachable(P.levelsOf(st.stats), st.training.learned, null, 'meric').map((a) => `Teach me ${a.name}`);
    const waiting = new Set(P.teachable(P.levelsOf(st.stats), st.training.learned, null).map((a) => a.path));
    want(scriptOf(h) === 'visit' && offered.length > 0 && offered.every((r) => his.includes(r)) && waiting.size === P.PATH_ORDER.length, `Elder Oswin's visit, with an art of ${[...waiting].join(', ')} waiting: he offers ${offered.join(' | ') || 'nothing'} (his own kind's only: ${his.join(' | ')})`);
    want(S.learnArt(sword1.id, 'oswin') === false && !S.getTraining().learned[sword1.id], `${sword1.name} taught by Elder Oswin: an art of another kind`);
    put(G.places().warin);
    h = await talk('warin', once(`Teach me ${sword1.name}`));
    want(scriptOf(h) === 'pupilOf' && !!S.getTraining().learned[sword1.id], `${sword1.name}, asked of its own master by Elder Oswin's squire (${scriptOf(h)}): taught ${!!S.getTraining().learned[sword1.id]}`);
    fresh({ rank: 'Squire', levels: lv({}, 10), mentor: 'warin' });
    want(S.learnArt(mend.id, 'warin') === false && !S.getTraining().learned[mend.id], `${mend.name} taught by Sir Warin: an art of another kind`);
    put(G.places().oswin);
    h = await talk('oswin', once(`Teach me ${mend.name}`));
    want(scriptOf(h) === 'pupilOf' && !!S.getTraining().learned[mend.id], `${mend.name}, asked of Elder Oswin by Sir Warin's squire (${scriptOf(h)}): taught ${!!S.getTraining().learned[mend.id]}`);
  }

  // ---- each title's health and armor, at every rank a man can hold one: his outfit's, read from CONFIG.paths —
  // and the meric's the most of both, at every weight of armor ----
  const ranks = CONFIG.ranks.map((r) => r.title).filter((r) => P.rankStep(r) >= P.rankStep(CONFIG.paths.minRank));
  let dressed = 0;
  for (const rank of ranks) {
    const tier = P.armorTier(rank);
    for (const id of P.PATH_ORDER) {
      fresh({ rank, mentor: masterOfPath(id), levels: lvFor(id, 12) });
      await step(0.1);
      const most = base * (CONFIG.paths.health[id] ?? 1);
      dressed += 1;
      want(S.titlePath() === id && G.armor.worn().path === id && titleLine.textContent === P.PATHS[id].name && player.maxHp === most && player.hp <= most && player.armor === CONFIG.paths.armor[id][tier], `a ${rank} with the ${id}'s title: title ${S.titlePath()}, outfit ${G.armor.worn().path}, health ${player.maxHp} (${most} wanted), armor ${player.armor} (${CONFIG.paths.armor[id][tier]} wanted)`);
    }
    want(P.PATH_ORDER.every((id) => id === 'meric' || CONFIG.paths.armor.meric[tier] > CONFIG.paths.armor[id][tier]), `a ${rank}'s armor by title: ${P.PATH_ORDER.map((id) => `${id} ${CONFIG.paths.armor[id][tier]}`).join(', ')} — the meric's is not the best`);
  }
  want(CONFIG.paths.health.meric > 1 && P.PATH_ORDER.every((id) => id === 'meric' || (CONFIG.paths.health[id] ?? 1) < CONFIG.paths.health.meric), `health by title: ${JSON.stringify(CONFIG.paths.health)} — the meric's is not the most`);
  // …and both are the TITLE's: when another virtue passes Mindfulness he is the dragic at once — its outfit,
  // its armor, a man's own health (what he had over it gone with the title) — and told so a moment later;
  // Mindfulness ahead again, he can hold more: a whole man is whole still (so a Meric loads whole, as every
  // title does), and a hurt man keeps what he has
  fresh({ rank: 'Knight', mentor: 'oswin', levels: lvFor('meric', 12) });
  put(G.places().oswin); // (set down whole)
  await step(0.3);
  {
    const whole = player.hp;
    const tier = P.armorTier('Knight');
    toasts.length = 0;
    // (hurt a little, and still holding more than a man's own: what is over it goes with the title)
    const hurt = base + (whole - base) / 2;
    player.hp = hurt;
    st.stats[P.PATHS.dragic.virtue] = { level: 13, xp: 0 };
    const changed = S.settleTitle();
    await settle();
    want(whole === base * CONFIG.paths.health.meric && hurt > base && hurt < whole && changed === 'dragic' && G.armor.worn().path === 'dragic' && titleLine.textContent === P.PATHS.dragic.name && player.maxHp === base && player.hp === base && player.armor === CONFIG.paths.armor.dragic[tier], `Influence past a meric's Mindfulness: he had ${hurt} of ${whole} health; the title became ${changed}, outfit ${G.armor.worn().path}, the line “${titleLine.textContent}”, health ${player.hp} of ${player.maxHp} (${base} of ${base} wanted), armor ${player.armor} (${CONFIG.paths.armor.dragic[tier]} wanted)`);
    await step(1.0);
    const early = said(T.titleChanged('dragic'));
    await step(0.6);
    want(!early && said(T.titleChanged('dragic')), `the dragic's title's word: early ${early}, said ${said(T.titleChanged('dragic'))} (${JSON.stringify(toasts)})`);
    player.hp = base;
    st.stats[P.PATHS.meric.virtue] = { level: 14, xp: 0 };
    const back = S.settleTitle();
    await settle();
    want(back === 'meric' && G.armor.worn().path === 'meric' && player.maxHp === base * CONFIG.paths.health.meric && player.hp === player.maxHp && player.armor === CONFIG.paths.armor.meric[tier], `Mindfulness ahead again: the title ${back}, outfit ${G.armor.worn().path}; a whole man is whole still — health ${player.hp} of ${player.maxHp} (${base * CONFIG.paths.health.meric} of ${base * CONFIG.paths.health.meric} wanted), armor ${player.armor}`);
    // …and a hurt man keeps what he has: a dragic again, wounded, and then Mindfulness ahead once more
    st.stats[P.PATHS.dragic.virtue] = { level: 15, xp: 0 };
    S.settleTitle();
    await settle();
    const wounded = base * 0.6;
    player.hp = wounded;
    st.stats[P.PATHS.meric.virtue] = { level: 16, xp: 0 };
    const again = S.settleTitle();
    await settle();
    want(again === 'meric' && player.maxHp === base * CONFIG.paths.health.meric && player.hp === wounded, `a hurt man made a Meric: the title ${again}, health ${player.hp} of ${player.maxHp} (${wounded} of ${base * CONFIG.paths.health.meric} wanted)`);
  }

  // ---- an art that lasts: its key's tile is 'on' with its small word, any other art is refused in the
  // narrator's words, and its own key ends it — a shape, a flight; and no flight under a roof ----
  const shift = artWith('dragic', 'shift');
  const fly = artWith('dragic', 'fly');
  const hush = artWith('dragic', 'hush');
  const counting = (note, left) => {
    const n = Number(/^(\d+)s — end$/.exec(note)?.[1] ?? NaN);
    return n >= Math.max(1, Math.ceil(left)) && n <= Math.ceil(left) + 1; // (drawn a moment ago)
  };
  knowing('basilia', lvFor('dragic', 20), shift, fly, hush);
  put(open);
  await step(0.3);
  eyeOn(ahead(5));
  want(MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z) === null && tileOn(keyOf(shift)).state === 'ready', `by the hovel, under the sky: in ${MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? 'no room'}, the ${shift.name}'s tile ${tileOn(keyOf(shift)).state}`);
  toasts.length = 0;
  await tap(shift);
  {
    const form = pieceOf(shift, 'shift').form;
    const on = G.arts.lasts().shape;
    const tile = tileOn(keyOf(shift));
    want(on?.kind === form && toasts.some((x) => x.startsWith(`You wear a ${form}’s shape.`)) && tile.state === 'on' && counting(tile.note, on?.left ?? NaN), `the ${shift.name}, with no creature before him: he wears ${on?.kind ?? 'no shape'} (a ${form}'s wanted), told ${JSON.stringify(toasts)}, his key's tile ${tile.state} “${tile.note}” (${r2(on?.left)} s left)`);
    toasts.length = 0;
    nudged.length = 0;
    press(`Digit${keyOf(fly)}`);
    want(said(/^Not in this shape\./) && nudged.includes(keyOf(fly)) && !G.arts.lasts().flight, `another art's key in a ${form}'s shape: told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, flying ${!!G.arts.lasts().flight}`);
    await tap(shift, 0.5);
    const after = tileOn(keyOf(shift));
    want(G.arts.lasts().shape === null && after.state === 'wait' && after.note === '', `the ${shift.name}'s own key again: he wears ${G.arts.lasts().shape?.kind ?? 'no shape'}, its tile ${after.state} “${after.note}”`);
    // (and as he mounts, a shape is put away with all else of his: nothing of his fights on from the saddle)
    G.arts.readyAll();
    await tap(shift);
    const worn = !!G.arts.lasts().shape;
    toasts.length = 0;
    player.riding = { rider: player };
    G.update(1 / 30);
    player.riding = null;
    G.update(1 / 30);
    want(worn && G.arts.lasts().shape === null && said(/^As you mount, what you had set down is put away/), `mounted in a ${form}'s shape: worn ${worn}, then ${G.arts.lasts().shape?.kind ?? 'none'}; told ${JSON.stringify(toasts)}`);
  }
  await step(0.5);
  G.arts.readyAll();
  toasts.length = 0;
  await tap(fly, fly.cast.time + 1.6);
  {
    const on = G.arts.lasts().flight;
    const up = player.pos.y - landAt(player.pos);
    const tile = tileOn(keyOf(fly));
    want(!!on && up > 1 && tile.state === 'on' && counting(tile.note, on?.left ?? NaN), `the ${fly.name}, under the sky: flying ${!!on}, ${r2(up)} over the land, his key's tile ${tile.state} “${tile.note}” (${r2(on?.left)} s left); told ${JSON.stringify(toasts)}`);
    toasts.length = 0;
    nudged.length = 0;
    press(`Digit${keyOf(hush)}`);
    want(said(/^Not from the air\./) && nudged.includes(keyOf(hush)) && G.arts.lasts().hush === 0, `another art's key in the air: told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, hushed ${G.arts.lasts().hush}`);
    await tap(fly, 3.5);
    want(G.arts.lasts().flight === null && Math.abs(player.pos.y - landAt(player.pos)) < 0.1 && tileOn(keyOf(fly)).state === 'wait', `the ${fly.name}'s own key again: flying ${!!G.arts.lasts().flight}, ${r2(player.pos.y - landAt(player.pos))} over the land, its tile ${tileOn(keyOf(fly)).state}`);
  }
  {
    // (in Lady Basilia's hall, before the straw man that stands in it)
    const t = G.masters.basilia.targets.find((k) => MAIN.insides.roomAt(k.x, k.y, k.z));
    put({ x: t.x + t.r + 0.9, z: t.z, y: t.y });
    await step(0.3);
    const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
    G.arts.readyAll();
    toasts.length = 0;
    nudged.length = 0;
    press(`Digit${keyOf(fly)}`);
    await step(0.3);
    want(!!room && said(/^Not under a roof\./) && nudged.includes(keyOf(fly)) && !G.arts.lasts().flight && player.mode === 'normal', `the ${fly.name} in Lady Basilia's hall (in ${room}): told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, flying ${!!G.arts.lasts().flight}`);
  }
  {
    // …nor in a doorway, which is in no room: its lintel and the wall over it are no sky (the glue gives the arts
    // what stands over a man's head, by the camera's own boxes). Each door of the places is opened by its own E
    // and he is stood at it: where that is in no room, with stone over him from above his head to the height he
    // would fly at, he is told the same — and the door is shut again behind him
    const high = pieceOf(fly, 'fly').height;
    const lintels = [];
    for (const id of MASTER_ORDER) {
      for (const sp of G.masters[id].place.spots.filter((k) => typeof k.act === 'function' && /^open the door\b/.test(String(k.label)))) {
        const y = MAIN.insides.groundAt(sp.x, sp.z, (sp.y ?? landAt(sp)) + 0.5);
        const over = MAIN.insides.boxes.filter((b) => sp.x >= b.minX && sp.x <= b.maxX && sp.z >= b.minZ && sp.z <= b.maxZ && b.maxY > y);
        if (MAIN.insides.roomAt(sp.x, y, sp.z) || !over.some((b) => b.minY >= y + BODY_HEIGHT && b.minY <= y + high)) continue;
        put(open);
        G.interact(sp);
        await step(4); // (it swings open — and the narrator's last word of a roof is done with: he says none twice in a breath)
        put({ x: sp.x, z: sp.z, y: y + 0.3 });
        await step(0.3);
        const room = MAIN.insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? null;
        G.arts.readyAll();
        toasts.length = 0;
        nudged.length = 0;
        press(`Digit${keyOf(fly)}`);
        await step(0.3);
        want(dist(player.pos, sp) < 0.3 && !room && said(/^Not under a roof\./) && nudged.includes(keyOf(fly)) && !G.arts.lasts().flight && player.mode === 'normal', `the ${fly.name} in ${masterWho(id)}'s open ${sp.id}, in no room, under its lintel (he stands ${r2(dist(player.pos, sp))} from its E, in ${room ?? 'no room'}): told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, flying ${!!G.arts.lasts().flight}`);
        lintels.push(sp.id);
        put(open);
        G.interact(sp);
        await step(2.5);
        want(/^open the door\b/.test(String(sp.label)), `${masterWho(id)}'s ${sp.id} was not shut again behind him (its E: ${String(sp.label)})`);
      }
    }
    want(lintels.length > 0, `no door of any place has a doorway in no room under its lintel: the ${fly.name} is not tried there`);
  }

  // ---- whose mind is whose: a master's answers, and can be read, and is never taken; a villager's is main.js's
  // to answer (the glue hands it over), and never taken; a creature's is weighed against his own XP — too
  // strong, it throws him out, and he is told both numbers; weak enough, it is his, or its body is ----
  const speak = artWith('dragic', 'speak');
  const read = artWith('dragic', 'read');
  const thrall = artWith('dragic', 'thrall');
  const swap = artWith('dragic', 'swap');
  const thoughts = new Set();
  for (const id of MASTER_ORDER) {
    knowing('basilia', lvFor('dragic', 20), speak, read, thrall, swap);
    put(G.places()[id]);
    await step(0.3);
    const m = G.masters[id];
    eyeOn(m.spot);
    const ready = P.teachable(P.levelsOf(st.stats), S.getTraining().learned, S.artToBuild(), pathOfMaster(id))[0] ?? null;
    calls.length = 0;
    toasts.length = 0;
    await tap(speak);
    const answered = calls.find((c) => c.who === masterWho(id) && c.text.startsWith('I hear you.'));
    want(!!answered && (!ready || answered.text.includes(ready.name)) && !toasts.some((x) => /no mind/.test(x)), `${speak.name} to ${masterWho(id)}, his eye on ${id === 'idonea' || id === 'basilia' ? 'her' : 'him'}: ${JSON.stringify(calls)}${ready ? ` (${ready.name} is ready with ${id === 'idonea' || id === 'basilia' ? 'her' : 'him'}: named)` : ''}`);
    calls.length = 0;
    await tap(read);
    const thought = calls.find((c) => c.who === masterWho(id) && /never taken/.test(c.aside ?? ''));
    want(!!thought && thought.text.length > 0, `${read.name} on ${masterWho(id)}: ${JSON.stringify(calls)}`);
    if (thought) thoughts.add(thought.text);
    toasts.length = 0;
    nudged.length = 0;
    press(`Digit${keyOf(thrall)}`);
    press(`Digit${keyOf(swap)}`);
    await step(0.2);
    want(said(/^There is no mind there to reach\./) && nudged.includes(keyOf(thrall)) && nudged.includes(keyOf(swap)) && G.arts.lasts().swap === null && player.mode === 'normal', `${thrall.name} and ${swap.name} on ${masterWho(id)}: a master's mind is never taken — told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, in another body ${!!G.arts.lasts().swap}`);
    await step(2.4); // (the narrator does not say a thing twice in a breath: the next master's refusal is told afresh)
  }
  want(thoughts.size === MASTER_ORDER.length, `the masters' minds, read: ${thoughts.size} different thoughts of ${MASTER_ORDER.length} — ${JSON.stringify([...thoughts])}`);
  // a villager, six paces off under the sky
  knowing('basilia', lvFor('dragic', 20), speak, read, thrall, swap);
  put(open);
  await step(0.3);
  neighbors = [{ ...ahead(6), top: 1.6, person: true, folk: 'bench', known: true, name: 'a neighbor' }];
  eyeOn(neighbors[0]);
  calls.length = 0;
  toasts.length = 0;
  nudged.length = 0;
  mindsAsked.length = 0;
  await tap(speak);
  await tap(read);
  press(`Digit${keyOf(thrall)}`);
  press(`Digit${keyOf(swap)}`);
  await step(0.2);
  want(mindsAsked.map((a) => a[0]).join() === 'speak,read' && mindsAsked.every((a) => a[1] === neighbors[0]) && calls.length === 0 && nudged.includes(keyOf(thrall)) && nudged.includes(keyOf(swap)) && said(/^There is no mind there to reach\./) && G.arts.lasts().swap === null, `a villager's mind: main.js asked ${JSON.stringify(mindsAsked.map((a) => a[0]))} (speak, read — the mind itself — wanted), the glue called out ${JSON.stringify(calls)}; ${thrall.name} and ${swap.name} on it told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}`);
  neighbors = [];
  // main.js gives the glue its folk's minds, and answers for them (asked with ?.: left out, the dragic would
  // hear no villager and nobody would be told)
  {
    const src = source('src/main.js').replace(/\r\n/g, '\n');
    const handle = `\n${/initAscent\(\{\n([^]*?)\n\}\);/.exec(src)?.[1] ?? ''}`;
    const given = ['minds', 'mindRead', 'mindSpeak'].filter((k) => new RegExp(`\\n {2}${k}: `).test(handle));
    want(given.length === 3, `main.js's handle to the glue gives ${given.join(', ') || 'none'} of minds, mindRead, mindSpeak`);
  }
  // a creature's: one too strong for him, then a wolf
  await step(3.6);
  const mine = S.totalXp();
  const tp = pieceOf(thrall, 'thrall');
  const sp = pieceOf(swap, 'swap');
  const strong = Object.keys(CONFIG.foes).find((k) => k !== 'militia' && (CONFIG.minds[k] ?? 0) >= mine * Math.max(tp.under, sp.under));
  const beast = (kind) => {
    const at = ahead(6);
    const f = G.foes.spawn(kind, at.x, at.z, { home: { x: at.x, z: at.z, r: 4 }, band: 'bench', seed: 3 });
    f.wait = 999; // (held where it stands, senseless: nothing of this is a fight)
    f.sleep = 30;
    return f;
  };
  if (want(!!strong && CONFIG.minds.wolf < mine * Math.min(tp.under, sp.under), `CONFIG.minds beside a Lord of Influence 20 (${xp(mine)} XP): no creature too strong for him (${JSON.stringify(CONFIG.minds)}), or a wolf is`)) {
    const tail = (f) => `(${xp(f.xp)} XP to your ${xp(mine)}.)`;
    put(open);
    await step(0.3);
    let f = beast(strong);
    eyeOn(f);
    G.arts.readyAll();
    calls.length = 0;
    toasts.length = 0;
    await tap(read);
    want(calls.length === 1 && (calls[0].aside ?? '').endsWith(tail(f)) && /Too strong to command|stronger than yours/.test(calls[0].aside), `${read.name} on a ${strong} (${f.xp} XP): ${JSON.stringify(calls)} — both XP wanted, and that its mind is too strong to command`);
    await tap(thrall);
    want(toasts.some((x) => /throws you out/.test(x) && x.endsWith(tail(f))) && f.side === 'foe' && !(f.charm > 0), `${thrall.name} on a ${strong}: told ${JSON.stringify(toasts)} (thrown out, with both XP, wanted); it is on the ${f.side}'s side, charmed ${r2(f.charm)} s`);
    G.foes.clear('bench');
    f = beast('wolf');
    eyeOn(f);
    G.arts.readyAll();
    calls.length = 0;
    toasts.length = 0;
    await tap(read);
    want(calls.length === 1 && (calls[0].aside ?? '').endsWith(tail(f)) && /would bend to you/.test(calls[0].aside), `${read.name} on a wolf (${f.xp} XP): ${JSON.stringify(calls)} — both XP wanted, and that it would bend`);
    await tap(thrall);
    want(toasts.some((x) => x.endsWith(`is yours, for ${P.inWords(tp.dur)} seconds.`)) && f.side === 'ally' && f.charm > 0, `${thrall.name} on a wolf: told ${JSON.stringify(toasts)}; it is on the ${f.side}'s side, charmed ${r2(f.charm)} s (${tp.dur} wanted)`);
    G.foes.clear('bench');
    f = beast('wolf');
    eyeOn(f);
    G.arts.readyAll();
    toasts.length = 0;
    const stood = { x: player.pos.x, z: player.pos.z };
    await tap(swap);
    const on = G.arts.lasts().swap;
    const tile = tileOn(keyOf(swap));
    want(on?.kind === 'wolf' && f.worn && toasts.some((x) => /^You are in .*’s body, for /.test(x) && x.includes(`, for ${P.inWords(sp.dur)} seconds.`)) && tile.state === 'on' && counting(tile.note, on?.left ?? NaN), `${swap.name} with a wolf: he wears ${on?.kind ?? 'no body'}, its body worn ${f.worn}, told ${JSON.stringify(toasts)}, his key's tile ${tile.state} “${tile.note}”`);
    toasts.length = 0;
    nudged.length = 0;
    press(`Digit${keyOf(speak)}`);
    const refused = said(/^Not in this shape\./) && nudged.includes(keyOf(speak));
    await tap(swap, 0.6);
    want(refused && G.arts.lasts().swap === null && !f.worn && said(/^You are back in your own body\./) && dist(player.pos, stood) < 0.3, `in a wolf's body another art's key is refused (${refused}); its own key again: in another body ${!!G.arts.lasts().swap}, told ${JSON.stringify(toasts)}, he stands ${r2(dist(player.pos, stood))} from where he stood`);
    G.foes.clear('bench');
  }

  // ---- the Shadow Step: under its Influence it carries him nowhere, and he is told what it wants; a place is
  // noted as he stands in it (a squire's: a man with no mentor keeps none); at its last reach a man CROUCHED
  // as he steps is asked where — every place he has stood in, by name, a step ahead, or nowhere — and each
  // answer is kept; a man on his feet, or a level short of it, steps ahead unasked ----
  const shadow = artWith('dragic', 'port');
  const port = pieceOf(shadow, 'port');
  knowing('basilia', lvFor('dragic', port.from - 1), shadow);
  put(open);
  await step(0.3);
  eyeOn(ahead(5));
  toasts.length = 0;
  nudged.length = 0;
  press(`Digit${keyOf(shadow)}`);
  await step(shadow.cast.time + 0.4);
  want(toasts.some((x) => x.startsWith(`${shadow.name} carries you nowhere yet`) && x.includes(`${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.from}`)) && nudged.includes(keyOf(shadow)) && dist(player.pos, open) < 0.05, `the ${shadow.name} at ${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.from - 1} (it wants ${port.from}): told ${JSON.stringify(toasts)}, blinked ${JSON.stringify(nudged)}, moved ${r2(dist(player.pos, open))}`);
  fresh({ rank: 'Squire' });
  put(G.places().oswin);
  await step(2.2);
  const unsworn = S.placesBeen();
  knowing('basilia', lvFor('dragic', port.anywhere), shadow);
  const atFirst = S.placesBeen();
  put(G.places().oswin);
  await step(2.2);
  const inGrove = S.placesBeen();
  want(unsworn.length === 0 && atFirst.length === 0 && inGrove.join() === 'oswin', `places stood in: a man with no mentor in the grove ${JSON.stringify(unsworn)}; a squire before he has been anywhere ${JSON.stringify(atFirst)}, and after two seconds in the grove ${JSON.stringify(inGrove)} (oswin wanted)`);
  // (every place the glue names, noted as stood in: the question lists each by name)
  const NAMED = ['home', 'green', 'hollin', ...MASTER_ORDER, 'wolves', 'boar', 'bandits'];
  const step1 = async (crouched, policy, influence = port.anywhere) => {
    knowing('basilia', lvFor('dragic', influence), shadow);
    for (const id of NAMED) S.notePlace(id);
    put(open);
    await step(0.3);
    eyeOn(ahead(5));
    heard.length = 0;
    answer = policy;
    player.crouching = crouched; // (C held as the key is pressed: player.js reads the key each step)
    press(`Digit${keyOf(shadow)}`);
    await step(shadow.cast.time + 0.6);
    return { asked: heard.filter((x) => x.replies), moved: dist(player.pos, open), been: S.placesBeen(), reach: G.arts.portReach(shadow) };
  };
  let r = await step1(true, () => -1); // (the last reply: nowhere)
  const q = r.asked[0];
  const places = q?.replies.slice(0, -2) ?? [];
  want(r.asked.length === 1 && q.text.length <= 118 && /\?$/.test(q.text) && q.replies.length === r.been.length + 2 && r.been.length === NAMED.length && q.replies.every((x) => x.length > 0 && x.length <= 60) && new Set(q.replies).size === q.replies.length && q.replies.at(-2).includes(P.inWords(r.reach)) && MASTER_ORDER.every((id) => places.filter((x) => x.includes(masterWho(id))).length === 1), `crouched at ${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.anywhere}, having stood in ${r.been.length} places: asked ${r.asked.length} times — “${q?.text}” ${JSON.stringify(q?.replies)} (each place by name, each master's naming him, then a step of ${P.inWords(r.reach)} paces ahead, then nowhere; a reply is 60 letters at most)`);
  want(r.moved < 0.05, `answered “${q?.replies.at(-1)}”: he moved ${r2(r.moved)}`);
  r = await step1(true, (text, replies) => replies.length - 2);
  want(r.asked.length === 1 && r.moved > 0.5 && r.moved <= r.reach + 0.01, `answered “${r.asked[0]?.replies.at(-2)}”: he moved ${r2(r.moved)} (a step ahead, ${r.reach} at most)`);
  let stepped = 0;
  for (let i = 0; i < places.length; i++) {
    r = await step1(true, () => i);
    const y = MAIN.insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
    const ok = r.asked.length === 1 && r.moved > 1 && Math.abs(player.pos.y - y) < 0.3 && !solidAt(world.colliders, player.pos.x, player.pos.z, 0.3, player.pos.y);
    want(ok, `answered “${places[i]}”: asked ${r.asked.length} times, he stands ${r2(r.moved)} from where he stepped, at ${r2(player.pos.x)}, ${r2(player.pos.y)}, ${r2(player.pos.z)} (the floor there ${r2(y)}), in something solid ${solidAt(world.colliders, player.pos.x, player.pos.z, 0.3, player.pos.y)}`);
    // each master's place: before the master himself, where tp sets a man down
    const id = MASTER_ORDER.find((k) => places[i].includes(masterWho(k)));
    if (id) want(dist(player.pos, G.masters[id].spot) < 6 && G.masters[id].within(player.pos.x, player.pos.z, player.pos.y, 7), `answered “${places[i]}”: he stands ${r2(dist(player.pos, G.masters[id].spot))} from ${masterWho(id)}`);
    if (ok) stepped += 1;
  }
  r = await step1(false, () => 0);
  want(r.asked.length === 0 && r.moved > 0.5 && r.moved <= r.reach + 0.01, `on his feet at ${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.anywhere}: asked ${r.asked.length} times, moved ${r2(r.moved)} (a step ahead, unasked)`);
  r = await step1(true, () => 0, port.anywhere - 1);
  want(r.asked.length === 0 && r.moved > 0.5 && r.moved <= r.reach + 0.01, `crouched a level short of it (${port.anywhere - 1}): asked ${r.asked.length} times, moved ${r2(r.moved)} (a step ahead, unasked)`);
  // …and a step ahead never sets him down where no man walks: the glue tells the arts where a man may stand
  // (the realm's own bound). From the middle of Elder Oswin's glade, deep in the wood, every way round: where
  // his reach would end out among the trees he comes out short of them, on the glade's ground or its path, and
  // on his own line — not out there and dragged back to the land's edge by the bound (looked at as he lands)
  {
    const GR = LAYOUT.masters.oswin.grove;
    knowing('basilia', lvFor('dragic', port.from + 4), shadow);
    const reach = G.arts.portReach(shadow);
    let beyond = 0;
    let kept = 0;
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      put(GR);
      await step(0.2);
      const from = { x: player.pos.x, z: player.pos.z };
      const end = { x: from.x + Math.sin(a) * reach, z: from.z + Math.cos(a) * reach };
      eyeOn(end);
      G.arts.readyAll();
      player.crouching = false;
      press(`Digit${keyOf(shadow)}`);
      let at = null;
      for (let t = 0; t < shadow.cast.time + 0.4 && !at; t += 1 / 30) {
        await stepOnce(1 / 30);
        if (dist(player.pos, from) > 0.3) at = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      }
      await step(shadow.cast.time + 0.2);
      if (!REALM_BOUND.clamp(end)) continue; // (that way his whole reach lies on the land)
      beyond += 1;
      const aside = at ? Math.abs((at.x - from.x) * Math.cos(a) - (at.z - from.z) * Math.sin(a)) : 0; // (off the line he looked along)
      const ok = !at || (!REALM_BOUND.clamp({ x: at.x, z: at.z }) && !solidAt(world.colliders, at.x, at.z, 0.3, at.y) && dist(at, from) <= reach + 0.01 && aside < 0.3);
      want(dist(from, GR) < 0.3 && ok, `the ${shadow.name} from the middle of the grove (he stood ${r2(dist(from, GR))} off it), ${reach} paces toward (${r2(end.x)}, ${r2(end.z)}), out in the trees: he lands at ${at ? `${r2(at.x)}, ${r2(at.z)}, ${r2(dist(at, from))} off and ${r2(aside)} aside of his line — ${REALM_BOUND.clamp({ x: at.x, z: at.z }) ? 'where no man walks' : 'on the land'}` : 'nowhere'}`);
      if (ok && at) kept += 1;
    }
    want(beyond >= 8 && kept > 0, `the ${shadow.name} from the middle of the grove, 16 ways round: ${beyond} would end out in the trees, ${kept} of them brought him out short of them, on the land`);
  }
  // …and under the ground only from under it (the same word of the glue's to the arts: the land over Master
  // Gervase's workshop is no man's to walk, and his stair is reached through his stone). From the head of the
  // stair — the highest tread a man may stand on behind the shut stone, his feet hardly below the turf — the
  // step carries him on down it; from before the shut stone, his eye the same way, it never sets him down
  // behind it. (The second is held twice over: the stair is a room, and a step begun under the sky ends in no
  // room — arts.js — whatever the glue says of the ground. No guard of the glue's is proved by it alone.)
  {
    const St = LAYOUT.masters.gervase.stair;
    const mid = (St.minX + St.maxX) / 2;
    const treads = [];
    for (let z = St.minZ + 0.2; z < St.maxZ; z += 0.2) {
      const y = MAIN.insides.groundAt(mid, z, sill + 1);
      if (underGap(mid, z) < 0 && !solidAt(world.colliders, mid, z, 0.45, y)) treads.push({ x: mid, y, z });
    }
    treads.sort((a, b) => b.y - a.y);
    const [head, foot] = [treads[0], treads.at(-1)];
    knowing('basilia', lvFor('dragic', port.from), shadow);
    const reach = G.arts.portReach(shadow);
    // he is stood at p, his eye turned on the stair's foot, and steps: where he stood, and where he stands after
    const stepFrom = async (p) => {
      put(p);
      await step(0.3);
      const from = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      eyeOn(foot);
      G.arts.readyAll();
      player.crouching = false;
      toasts.length = 0;
      press(`Digit${keyOf(shadow)}`);
      await step(shadow.cast.time + 0.6);
      const at = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      const floor = MAIN.insides.groundAt(at.x, at.z, at.y + 0.5);
      return { from, at, moved: dist(at, from), whole: Math.abs(at.y - floor) < 0.3 && !solidAt(world.colliders, at.x, at.z, 0.3, at.y) };
    };
    if (want(!!head && stone.state() === 'shut' && head.y > foot.y + 1, `Master Gervase's stair: ${treads.length} treads a man may stand on (from ${r2(head?.y)} down to ${r2(foot?.y)}), the stone ${stone.state()}`)) {
      const down = await stepFrom({ ...head, y: head.y + 0.3 });
      want(dist(down.from, head) < 0.3 && Math.abs(down.from.y - head.y) < 0.3 && down.moved > 1 && down.moved <= reach + 0.01 && down.at.y < down.from.y - 0.3 && underGap(down.at.x, down.at.z) < 0 && down.whole, `the ${shadow.name} from the head of Master Gervase's stair (he stood at ${r2(down.from.x)}, ${r2(down.from.y)}, ${r2(down.from.z)}, the sill ${r2(sill)}), ${reach} paces down it: he stands at ${r2(down.at.x)}, ${r2(down.at.y)}, ${r2(down.at.z)}, ${r2(down.moved)} on${down.whole ? '' : ', off the floor or in something solid'}; told ${JSON.stringify(toasts)}`);
      const before = await stepFrom(stone.knockAt);
      want(dist(before.from, stone.knockAt) < 0.3 && underGap(before.from.x, before.from.z) >= 0 && underGap(before.at.x, before.at.z) >= 0 && before.whole && stone.state() === 'shut', `the ${shadow.name} from before the shut stone (he stood at ${r2(before.from.x)}, ${r2(before.from.y)}, ${r2(before.from.z)}), his eye down the stair behind it: he stands at ${r2(before.at.x)}, ${r2(before.at.y)}, ${r2(before.at.z)}, ${r2(before.moved)} on — ${underGap(before.at.x, before.at.z) < 0 ? 'under the ground, behind it' : 'on the land'}`);
    }
  }
  // …and a squire who has stood in none of them is not asked: he steps ahead (out on the road, far from them all)
  {
    const known = [world.wakeSpot, LAYOUT.campfire, ...Object.values(G.places())];
    const free = (k) => !solidAt(world.colliders, k.x, k.z, 0.5, landAt(k)) && !REALM_BOUND.clamp({ x: k.x, z: k.z });
    let lone = null;
    for (let d = 20; d < 200 && !lone; d += 2) {
      const p = ROAD.at(d);
      const on = ROAD.at(d + 5);
      if (known.every((k) => dist(k, p) > 16) && free(p) && free(on)) lone = { x: p.x, z: p.z, on: { x: on.x, z: on.z } };
    }
    if (want(!!lone, 'no stretch of the road is far from every named place')) {
      knowing('basilia', lvFor('dragic', port.anywhere), shadow);
      put(lone);
      await step(1.6);
      eyeOn(lone.on);
      const none = S.placesBeen();
      heard.length = 0;
      answer = () => 0;
      player.crouching = true;
      press(`Digit${keyOf(shadow)}`);
      await step(shadow.cast.time + 0.6);
      const asked = heard.filter((x) => x.replies).length;
      want(none.length === 0 && asked === 0 && dist(player.pos, lone) > 0.5, `crouched at ${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.anywhere}, a squire who has stood nowhere (${JSON.stringify(none)}: out on the road): asked ${asked} times, moved ${r2(dist(player.pos, lone))} (a step ahead, unasked)`);
    }
  }
  eyeYaw = 0;
  answer = () => -1;
  fresh();
  put(open);
  await step(0.3);
  console.log(`The Five Virtues through the glue: Elder Oswin chosen and ${mend.name} taught on key 1, One Kind Each with a fifth; ${dressed} titles dressed (the meric's health ×${CONFIG.paths.health.meric} and the best armor, lost with the title); a shape and a flight on their keys' tiles, a roof's refusal and a lintel's; ${MASTER_ORDER.length} masters' minds answered, read and never taken, a villager's handed to main.js, a ${strong}'s too strong and a wolf's taken; the Shadow Step asked where at ${S.STAT_NAMES[P.PATHS.dragic.virtue]} ${port.anywhere} and set down in ${stepped} of ${places.length} named places, and from the head of the workshop's stair on down it`);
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
  // …nor any line of help (console.js lists every command's usage and about, to anyone, shown or not): the
  // workshop never, nor the knock; the stone only in its own command (DESIGN §9 names it `stone shown | hidden`)
  for (const c of COMMANDS) {
    const said = `${c.usage} ${c.about}`;
    const tells = c.name === 'stone' ? /workshop|knock/i : /workshop|knock|\bstone\b(?! house)/i;
    want(!tells.test(said), `help's line for “${c.name}”, read by a man not shown the stone, names “${tells.exec(said)?.[0]}”: ${said}`);
  }
  reply = run(['workshop']);
  want(reply === 'He stands at the workshop.' && same(moves.at(-1), PL.workshop), `tp workshop (typed): “${reply}”`);
  fresh({ mentor: 'gervase', training: { shown: '2026-06-01' } });
  reply = run(['nowhere']);
  want(/\bworkshop\b/.test(reply) && /\bstone\b/.test(reply), `tp to nowhere, shown the way in: the list leaves out the stone or the workshop — ${reply}`);
  // The test world's counts of the arts (the `mentor` reply, `art`'s about and its refusal) are each the one
  // paths.js holds, as it is said: so they are read as shipped, and again with paths.js re-tuned as it loads
  // (one more art in every path, a copy of its last) — each in a node of its own, its commands made there.
  const RETUNE = `export async function load(url, context, next) {
  const out = await next(url, context);
  if (!url.endsWith('/src/state/paths.js')) return out;
  const text = (typeof out.source === 'string' ? out.source : new TextDecoder().decode(out.source)).replace(/\\r\\n/g, '\\n'); // (a Windows checkout's line ends)
  const end = text.indexOf('\\n];\\n', text.indexOf('export const ARTS = ['));
  if (end < 0) throw new Error('the end of ARTS is not found in paths.js');
  const more = "for (const p of PATH_ORDER) { const last = ARTS.filter((a) => a.path === p && typeof a.slot === 'number').at(-1); ARTS.push({ ...last, id: 'more-' + p, name: 'One More ' + p, slot: last.slot + 1, level: last.level + 2, lesson: [...last.lesson] }); }\\n";
  return { ...out, source: text.slice(0, end + 4) + more + text.slice(end + 4) };
}`;
  const url = (path) => JSON.stringify(new URL(path, import.meta.url).href);
  const counting = (retuned) => `
    import { register } from 'node:module';
    ${retuned ? `register('data:text/javascript,' + encodeURIComponent(${JSON.stringify(RETUNE)}));` : ''}
    await import(${url('./ascent-dom.mjs')});
    const S = await import(${url('../../src/state/state.js')});
    const P = await import(${url('../../src/state/paths.js')});
    const { SAVE_KEY } = await import(${url('../../src/proving/proving.js')});
    const { COMMANDS, Refusal } = await import(${url('../../src/proving/commands.js')});
    const run = (line) => {
      const [name, ...args] = line.split(' ');
      try {
        return COMMANDS.find((c) => c.name === name).run(args, { place: () => 'village', abed: () => false });
      } catch (e) {
        if (e instanceof Refusal) return 'REFUSED ' + e.message;
        throw e;
      }
    };
    S.loadState();
    const blank = JSON.parse(S.exportSave({ vow: true }));
    const stats = Object.fromEntries(Object.keys(blank.stats).map((k) => [k, { level: 4, xp: 0 }])); // (every virtue the save holds)
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...blank, rank: 'Squire', stats, history: [] }));
    S.loadState();
    run('mentor warin');
    const taught = run('art all');
    console.log(JSON.stringify({ virtues: Object.keys(stats), total: P.allNumbered().length, perPath: P.PATH_ORDER.map((id) => P.artsOf(id).length), known: S.artsKnown().length, keys: S.keysOf().length, taught, mentor: run('mentor'), about: COMMANDS.find((c) => c.name === 'art').about, refused: run('art all nowhere') }));`;
  const shipped = P.PATH_ORDER.map((id) => P.artsOf(id).length); // (each path's arts, as paths.js holds them here)
  for (const retuned of [false, true]) {
    const how = retuned ? 'with one more art in every path' : 'as shipped';
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', counting(retuned)], { encoding: 'utf8', timeout: 300000, maxBuffer: 1 << 24 });
    const got = r.status === 0 ? JSON.parse(r.stdout.trim().split('\n').at(-1)) : null;
    if (!want(got, `the test world's commands ${how} would not run in a node of their own: ${String(r.stderr).split('\n').slice(0, 4).join(' | ')}`)) continue;
    want(got.virtues.join(' ') === VIRTUES.join(' ') && got.perPath.length === shipped.length && got.perPath.every((n, i) => n === shipped[i] + (retuned ? 1 : 0)) && got.known === got.total, `the test world ${how}: a save of ${got.virtues.join(', ')}; ${got.perPath.join(' / ')} arts a path (${shipped.map((n) => n + (retuned ? 1 : 0)).join(' / ')} wanted), ${got.known} of ${got.total} taught by “art all” — the re-tune did not take`);
    for (const [what, says, words] of [
      ['the mentor reply’s “of the N arts”', got.mentor.match(/of the (\d+) arts/)?.[1], got.mentor],
      ['art’s about, “or all N”', got.about.match(/or all (\d+)\)/)?.[1], got.about],
      ['art all <no path>, “for all N”', got.refused.match(/for all (\d+)\./)?.[1], got.refused],
    ]) want(Number(says) === got.total, `the test world ${how}, ${what}: says ${says}, paths.js holds ${got.total} — “${words}”`);
    const per = got.about.match(/a path’s (\w+)/)?.[1];
    want(per === 'arts' || got.perPath.every((n) => P.inWords(n) === per), `the test world ${how}, art’s about says “a path’s ${per}”: the paths hold ${got.perPath.join(' / ')}`);
    want(got.taught.includes(`All ${P.inWords(got.keys)} keys are full`), `the test world ${how}, “art all” with every key full: “${got.taught.slice(-90)}” (keys ${got.keys})`);
  }
  console.log(`tp: ${Object.keys(PL).length} places, each on its floor; every master and bench in reach from his; the command's words and help's, the workshop named only to a man shown it`);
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
    ['in her house, upstairs', mid(H), G.masters.idonea.place.floors.floor1, true],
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
  const src = source('src/main.js').replace(/\r\n/g, '\n'); // (a Windows checkout's line ends)
  const body = /function beginHomeward\(\) \{([^]*?)\n\}/.exec(src)?.[1] ?? '';
  const hurried = /\n {2}if \(([^\n]*)\) \{\n {4}\/\/ far from home/.exec(body)?.[1] ?? '';
  want(hurried.includes('ascent.inside(player.pos.x, player.pos.z, player.pos.y)'), `main.js beginHomeward: a spent man within a master's walls is not hurried home (its test: ${hurried || 'not found'})`);
  console.log('the walk home: within each master\'s walls (two storeys, a court, a hall, a workshop and its stair) and not beside them; main.js hurries him home from there');
});

// ---------- the Coronation at each of the five marks ----------
const CROWN_BEATS = [0.8, 3.6, 0.7, 2.7, 4.7, 3.1, 3.4, 4.6, 0.8];
const CROWNED_AT = ends(CROWN_BEATS)[5]; // (the crown is set on his head as the sixth beat ends)
const guardUp = () => scene.children.filter((o) => o.name === 'coronation-guard').length;
async function crownAt(id, { cutAt = null, how = 'fall', side = null, dt = 1 / 10, from = null } = {}) {
  fresh({ rank: 'King', levels: lv({ ath: 18, int: 18 }, 17), mentor: id, crownOwed: true });
  put(from ?? G.places()[id]);
  await step(0.2);
  const m = G.masters[id];
  const mark = m.place.ceremony;
  const kept = mark.side;
  if (side !== null) mark.side = side;
  cam.length = 0;
  calls.length = 0;
  toasts.length = 0;
  const r = { placed: null, man: null, guard: 0, kneeling: false, busy: true, crownedAt: null, idleOff: { at: 0, taps: 0, first: null, bare: 0 } };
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
      const heard = sounds.length;
      await stepOnce(dt);
      t += dt;
      awayFromWork(m, r, heard, t, dt);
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
    want(r.idleOff.at === 0 && r.idleOff.taps === 0 && r.idleOff.bare === 0, `${id}: at his idle's work off his post, on his mark (or without what never leaves his hands): ${idleWords(G.masters[id], r)}`);
    want(r.calls.includes(`${masterWho(id)}: ${words.kneel}`) && r.calls.includes(`${masterWho(id)}: ${words.rise}`), `${id}: his words over him: ${r.calls.join(' / ')}`);
    // the eye: on the mark's side (−1, his right: v5's moves), every zoom carried on its glide
    const glides = r.cam.filter((c) => c[0] === 'glideTo');
    const offsets = [r.cam.find((c) => c[0] === 'setView'), ...glides].map((c) => r2(angle(c?.[1] - f)));
    want(offsets.join(' ') === ['0.20', '-0.12', '-1.15', '-1.35', '-0.08'].map((v) => r2(Number(v) * -mark.side)).join(' '), `${id}: the eye's yaws about the aisle: ${offsets.join(' ')}`);
    want(!r.cam.some((c) => c[0] === 'zoomTo') && glides.every((c) => Number.isFinite(c[4])), `${id}: a zoom not carried on its glide: ${JSON.stringify(r.cam)}`);
    // ...set down at the mark while the screen is dark, not eased across from where they talked
    want(setDownDark(r.cam), `${id}: the eye is not set down at the mark under the fade: ${movesOf(r.cam)}`);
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
  // the mark's floor, whatever floor he came from: on a dais a stride over the land, a man brought from the land
  // below kneels on it, not under it. (None of the five marks has one: each is on the open land, where he lands
  // from upstairs or from below all the same — the house section — so one is laid here, at Sir Warin's.)
  {
    const mark = G.masters.warin.place.ceremony;
    const f = mark.facing;
    const kneel = { x: mark.x + Math.sin(f) * 1.75, z: mark.z + Math.cos(f) * 1.75 };
    const top = Math.max(MAIN.insides.groundAt(mark.x, mark.z), MAIN.insides.groundAt(kneel.x, kneel.z)) + 0.8;
    const n = MAIN.insides.surfaces.length;
    const keptY = mark.y;
    MAIN.insides.slab({ minX: Math.min(mark.x, kneel.x) - 1, maxX: Math.max(mark.x, kneel.x) + 1, minZ: Math.min(mark.z, kneel.z) - 1, maxZ: Math.max(mark.z, kneel.z) + 1, y: top });
    mark.y = top;
    try {
      const r = await crownAt('warin', { cutAt: 1.5 });
      want(!!r.man && dist(r.man, kneel) < 0.3 && Math.abs(r.man.y - top) < 0.05, `a man brought from the land to a mark on a dais (its floor ${r2(top)}) stands at ${r2(r.man?.y)}: under it`);
    } finally {
      MAIN.insides.surfaces.splice(n);
      if (keptY === undefined) delete mark.y;
      else mark.y = keptY;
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
  console.log(`the Coronation at the ${P.inWords(MASTER_ORDER.length)} marks: the master on his mark and put back, the man kneeling on its floor, the eye on its side; crowned ${r2(CROWNED_AT)} s in, by the world's clock; cut short at each of its ${marks.length} beats, owed or crowned as it stood`);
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
  await talk('warin', once(`Teach me ${sword1.name}`));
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
  const sp = { x: LAYOUT.playerSpawn.x + 5, z: LAYOUT.playerSpawn.z + 5 }; // (in the village, by the hovel)
  try {
    want(regionAt(sp.x, sp.z) === 'village', `the bench's village spot is in ${regionAt(sp.x, sp.z)}`);
    fresh({ rank: 'Squire' });
    put(sp);
    await step(0.1);
    place = 'campus';
    want(G.waymark() === null, 'a mark away from the village\'s world');
    place = 'village';
    // a crown owed: “Your coronation”, at his mentor — put away once he has been to him
    fresh({ rank: 'King', levels: lv({ ath: 18, int: 18 }, 17), mentor: 'basilia', crownOwed: true });
    put(sp);
    await step(0.1);
    let m = mark('a crown owed');
    want(m?.id === 'basilia' && m.label === 'Your coronation', `a crown owed: the mark ${m?.id} “${m?.label}”`);
    await talk('basilia', pick('Not yet', 'Goodbye'));
    m = mark('a crown put off');
    // (a lesson's mark may follow it — another master with an art for him — but never the crown's again, nor her)
    want(!m || (m.label !== 'Your coronation' && m.id !== 'basilia'), `the coronation mark is still shown after he has been to his mentor (${m?.id} “${m?.label}”)`);
    // a lesson waiting (One Kind Each): his mentor first, then the nearest other master with an art of his own
    // kind for him, then the next — each put away once he has been to him (in a glue of its own: a sitting's
    // "been to" is never forgotten, and the choosing below wants masters he has not been to)
    G = makeGlue({ introductions: true, own: true }).glue;
    fresh({ rank: 'Squire', levels: lv({}, 10), mentor: 'idonea' });
    put(sp);
    await step(0.1);
    const from = (id) => Math.hypot(player.pos.x - G.masters[id].spot.x, player.pos.z - G.masters[id].spot.z);
    const teachers = new Set(MASTER_ORDER.filter((q) => P.teachable(P.levelsOf(st.stats), st.training?.learned ?? {}, null, CONFIG.masters[q].path).length));
    want(teachers.size === MASTER_ORDER.length, `a Squire of 10 in every virtue has an art waiting with ${teachers.size} masters (every one of the ${P.inWords(MASTER_ORDER.length)} wanted)`);
    for (let i = 0; teachers.size && i < MASTER_ORDER.length; i++) {
      m = mark(`a lesson waiting (${i + 1})`);
      const nearestOne = teachers.has('idonea') ? 'idonea' : [...teachers].sort((a, b) => from(a) - from(b))[0];
      want(m?.id === nearestOne && m.label === masterWho(nearestOne), `a lesson waiting: the mark ${m?.id} “${m?.label}” (${nearestOne}, ${nearestOne === 'idonea' ? 'his mentor' : 'the nearest other master with an art for him not yet been to'}, wanted)`);
      await talk(m?.id ?? nearestOne, pick('Goodbye'));
      teachers.delete(m?.id ?? nearestOne);
    }
    want(mark('after the visits') === null, 'a lesson\'s mark is still shown after he has been to every master with an art for him');
    G = W.glue;
    // (and in this sitting he has been to Lady Basilia and now Dame Idonea: the choosing below is among the others)
    fresh({ rank: 'Squire', levels: lv({}, 10), mentor: 'idonea' });
    put(sp);
    await talk('idonea', pick('Goodbye'));
    // a choosing owed: the nearest master he has not been to this sitting, then the next, to the last of them
    fresh({ rank: 'Squire' });
    put(sp);
    await step(0.1);
    const nearest = (ids) => [...ids].sort((a, b) => dist(player.pos, G.masters[a].spot) - dist(player.pos, G.masters[b].spot))[0];
    const notBeen = MASTER_ORDER.filter((q) => !G.state().seen[q]);
    want(notBeen.length === MASTER_ORDER.length - 2 && notBeen.includes('oswin'), `this sitting he has been to two masters: not yet to ${notBeen.join(', ')}`);
    while (notBeen.length) {
      const next = nearest(notBeen);
      m = mark('a choosing owed');
      want(m?.id === next && m.label === masterWho(next), `a choosing owed, not yet been to ${notBeen.join(', ')}: the mark ${m?.id} “${m?.label}” (${next}, the nearest of them, wanted)`);
      await talk(next, pick('Not today'), 30);
      notBeen.splice(notBeen.indexOf(next), 1);
    }
    want(mark('every master been to') === null, 'every master been to: a mark is still shown');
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
