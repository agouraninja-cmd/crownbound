// Saves this build did not write, loaded in plain node (a dev tool, not the game):
//   node scripts/bench/saves.node.mjs
// The Four Paths' save fields (`path`, `arc`, `met`) are read on the first frame by
// his outfit, the art bar and the Character page — none of which asks first. So a
// save whose fields are not what this build writes (a hand edit, a copy from another
// build, a damaged file) is put right or dropped as it is loaded (state.js migrate).
// Each save below is stored, loaded through the game's own loadState(), and then the
// REAL glue is booted on it (src/ascent/ascent.js initAscent, as main.js calls it),
// stepped, and the Character page drawn:
//   · a path that is none of the four, or no object at all, is no path — and a
//     Squire may then choose again;
//   · `learned` is always a table, read by truth; a spellcaster, saved or taken up,
//     is one of the three and a wizard's only; a device waiting at the bench is an
//     artificer's, and one of the six the bench makes;
//   · `arc` and `met` are tables or nothing;
//   · a good save comes through untouched;
//   · the militia counts the village only (not the horse dealer at Martia);
//   · the crown is owed to a King, and worn by a King, and by no one else;
//   · the Character page gives the work in its order (a later piece waits on the one before);
//   · the test world's commands that touch these fields (rank, level, reset miller, hp 0);
//   · a save left at the town under its old id ('hollin') begins him in Martia, and the two history lines the
//     game itself wrote there (the horse bought, the dealer met) say the city's name — his own words untouched.
// Exits 1 on any fault. Run it after touching state.js's migrate() or the save's v5 fields.
import './ascent-dom.mjs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { renderCharacter } = await import('../../src/ui/character.js');

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};

// ---------- the world, built once; the glue, booted anew on every save ----------
S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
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
const boot = () =>
  initAscent({
    scene,
    camera: null,
    player,
    world,
    rats,
    dummy,
    orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
    terrainHeight,
    toast() {},
    caption() {},
    callOut() {},
    sfx: new Proxy({}, { get: () => () => {} }),
    showDamage() {},
    runTalk: async () => true,
    talkTo: async () => null,
    focusOn() {},
    isPanelOpen: () => false,
    place: () => 'village',
    hour: () => 13,
    introductions: false,
  });

const LEVELS = { Peasant: [1, 1, 1, 1], Squire: [3, 3, 3, 3], Knight: [7, 6, 6, 6], Lord: [12, 12, 12, 12], King: [18, 18, 17, 17] };
const stats = (lv) => ({ ath: { level: lv[0], xp: 0 }, int: { level: lv[1], xp: 0 }, wis: { level: lv[2], xp: 0 }, inf: { level: lv[3], xp: 0 } });
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);

// One save: stored as text, loaded as the game loads it, booted, stepped and its page drawn.
// → { st: the save as it now stands, page: the Character page's markup, ascent: the glue }, or null if anything threw.
function load(what, rank, fields) {
  const save = { ...JSON.parse(JSON.stringify(blank)), rank, stats: stats(LEVELS[rank]), ...fields };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  try {
    const { messages } = S.loadState();
    want(!messages.some((m) => /could not be read/.test(m.text)), `${what}: the whole save was thrown away as unreadable`);
    const st = S.getState();
    want(st.rank === rank, `${what}: loaded as a ${st.rank}, not a ${rank}`);
    // the shape every reader of these fields takes for granted
    if ('path' in st) {
      const p = st.path;
      want(plain(p) && Object.hasOwn(P.PATHS, p.id), `${what}: a path is kept that is none of the four (${JSON.stringify(p)})`);
      want(plain(p?.learned), `${what}: learned is not a table (${JSON.stringify(p?.learned)})`);
      want(!('focus' in (p ?? {})) || p.focus === null || (p.id === 'wizard' && Object.hasOwn(P.FOCI, p.focus)), `${what}: a spellcaster is kept that is not his (${JSON.stringify(p?.focus)})`);
      want(!('building' in (p ?? {})) || (p.id === 'artificer' && P.builtAtBench(P.artById(p.building))), `${what}: a device is kept at the bench that is no artificer's device (${JSON.stringify(p?.building)})`);
    }
    want(!('arc' in st) || plain(st.arc), `${what}: arc is not a table (${JSON.stringify(st.arc)})`);
    want(!('met' in st) || plain(st.met), `${what}: met is not a table (${JSON.stringify(st.met)})`);
    // the game itself, on that save: the glue booted and stepped, the page drawn
    const ascent = boot();
    for (let i = 0; i < 4; i++) {
      player.update(1 / 30, 0, world.colliders);
      ascent.update(1 / 30);
    }
    ascent.arts.bar();
    ascent.waymark();
    let page = '';
    renderCharacter({
      set innerHTML(v) {
        page = String(v);
      },
      querySelector: () => null,
    });
    want(page.includes('data-ch-virtues') && !/undefined|NaN|\[object/.test(page.replace(/<[^>]*>/g, ' ')), `${what}: the Character page is not whole`);
    return { st, page, ascent };
  } catch (e) {
    faults.push(`${what}: the game does not come up on it — ${e?.stack?.split('\n').slice(0, 3).join(' | ') ?? e}`);
    return null;
  }
}
const row = (page, id) => new RegExp(`data-task="${id}" data-state="([a-z]+)"><span>[^<]*</span><b>([^<]*)</b>`).exec(page)?.slice(1).join(': ') ?? null;

// ---------- a path that is none of the four is no path ----------
let n = 0;
for (const [what, path] of [
  ['an id this build does not know', { id: 'swordsman', chosenAt: 'x', learned: {} }],
  ['a path that is a word', 'sword'],
  ['a path that is a list', ['sword']],
  ['a path that is nothing', null],
  ['a path that is a number', 3],
  ['a path with no id', { learned: { lunge: 'x' } }],
  ['an id that is a number', { id: 1, learned: {} }],
  ['an id that is a thing every table has', { id: 'constructor', learned: {} }],
  ['an id that is __proto__', JSON.parse('{"id":"__proto__","learned":{}}')],
]) {
  const out = load(what, 'Squire', { path });
  n += 1;
  if (!out) continue;
  want(!('path' in out.st) && S.pathId() === null, `${what}: he is left on a path (${JSON.stringify(out.st.path)})`);
  want(S.canChoosePath(), `${what}: a Squire with no path cannot choose one`);
  want(out.page.includes('data-ch-nopath') && !out.page.includes('data-ch-arts'), `${what}: the Character page does not offer the four paths`);
}

// ---------- a path of the four, with parts that are not right ----------
{
  let out = load('a device at the bench and no table of what is learned', 'Squire', { path: { id: 'artificer', building: 'crossbow' } });
  if (out) want(JSON.stringify(out.st.path.learned) === '{}' && S.artToBuild() === 'crossbow', `no learned, a Crossbow at the bench: ${JSON.stringify(out.st.path)} / to build ${S.artToBuild()}`);
  for (const learned of [null, [], 'lunge', 7]) {
    out = load(`learned: ${JSON.stringify(learned)}`, 'Squire', { path: { id: 'sword', chosenAt: 'x', learned } });
    n += 1;
    if (out) want(S.pathId() === 'sword' && JSON.stringify(out.st.path.learned) === '{}' && S.artsKnown().length === 0, `learned ${JSON.stringify(learned)}: ${JSON.stringify(out.st.path)}`);
  }
  out = load('a wizard holding a thing that is no spellcaster', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: { firebolt: 'x' }, focus: 'orb' } });
  if (out) want(!('focus' in out.st.path) && S.focusInHand() === null && /In hand<\/span><b>(?!undefined)/.test(out.page), `a wizard's orb: ${JSON.stringify(out.st.path)}`);
  out = load('a wizard holding a thing every table has', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: {}, focus: 'toString' } });
  if (out) want(!('focus' in out.st.path) && S.focusInHand() === null, `a wizard's toString: ${JSON.stringify(out.st.path)}`);
  out = load('a swordsman with a wand', 'Squire', { path: { id: 'sword', chosenAt: 'x', learned: {}, focus: 'wand' } });
  if (out) want(!('focus' in out.st.path), `a swordsman's wand is kept: ${JSON.stringify(out.st.path)}`);
  out = load('a wizard who put his spellcaster away', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: {}, focus: null } });
  if (out) want(out.st.path.focus === null, `a wizard's empty hand (focus: null) is not kept as he left it: ${JSON.stringify(out.st.path)}`);
  // …and what he takes up is one of the three too (the test world's `focus` hands him any word it is given)
  if (out) {
    for (const word of ['__proto__', 'constructor', 'toString', 'orb']) {
      want(!S.setFocus(word) && S.focusInHand() === null, `a wizard takes up “${word}”: in hand ${JSON.stringify(S.focusInHand())}`);
    }
    want(S.setFocus('staff') && S.focusInHand() === 'staff', `a wizard cannot take up his staff: in hand ${JSON.stringify(S.focusInHand())}`);
  }
  out = load('a swordsman with a Crossbow at the bench', 'Squire', { path: { id: 'sword', chosenAt: 'x', learned: {}, building: 'crossbow' } });
  if (out) want(!('building' in out.st.path) && S.artToBuild() === null, `another path's device at the bench: ${JSON.stringify(out.st.path)}`);
  for (const building of [42, null, { id: 'crossbow' }, 'nothing']) {
    out = load(`an artificer building ${JSON.stringify(building)}`, 'Squire', { path: { id: 'artificer', chosenAt: 'x', learned: {}, building } });
    if (out) want(!('building' in out.st.path) && S.artToBuild() === null, `building ${JSON.stringify(building)}: ${JSON.stringify(out.st.path)}`);
  }
  n += 9;
  // only an artificer builds, and only the six the bench makes: an art of another path's own is no device
  for (const [what, path] of [
    ['a wizard with a spell of his own at the bench', { id: 'wizard', chosenAt: 'x', learned: {}, building: 'firebolt' }],
    ['a wizard with his Spark at the bench', { id: 'wizard', chosenAt: 'x', learned: {}, building: 'spark' }],
    ['a swordsman with his own cut from the air at the bench', { id: 'sword', chosenAt: 'x', learned: {}, building: 'falling' }],
  ]) {
    out = load(what, 'Squire', { path });
    n += 1;
    if (out) want(!('building' in out.st.path) && S.artToBuild() === null && !/workbench|First build/.test(out.page), `${what}: ${JSON.stringify(out.st.path)} / to build ${S.artToBuild()}`);
  }
  // what is learned is read by truth wherever it is read: an entry of false (or null, 0, '') is an art not
  // yet his, and a device of that kind waiting at the bench is built there (the bench is open to it)
  for (const no of [null, false, 0, '']) {
    out = load(`an artificer whose Caltrops reads ${JSON.stringify(no)} in what he has learned`, 'Squire', { path: { id: 'artificer', chosenAt: 'x', learned: { crossbow: 'x', caltrops: no, firepot: no }, building: 'caltrops' } });
    n += 1;
    const bench = out?.ascent.trainer.bench;
    if (out) want(S.artToBuild() === 'caltrops' && bench.off === false && bench.label === 'build the Caltrops', `learned.caltrops ${JSON.stringify(no)}, the Caltrops at the bench: to build ${S.artToBuild()}, the bench ${bench.off ? 'shut' : 'open'} (“${bench.label}”)`);
  }
}

// ---------- the Ascension's table, and the introductions ----------
for (const arc of ['done', ['wolves'], null, 5]) {
  const out = load(`arc: ${JSON.stringify(arc)}`, 'Knight', { path: { id: 'sword', chosenAt: 'x', learned: {} }, arc });
  n += 1;
  if (out) want(!('arc' in out.st) && S.taskState('wolves') === 'open' && !S.militiaRaised() && !S.isCrowned(), `arc ${JSON.stringify(arc)}: ${JSON.stringify(out.st.arc)}`);
}
{
  const out = load('work and a militia that are not tables', 'Knight', { path: { id: 'sword', chosenAt: 'x', learned: {} }, arc: { wolves: true, boar: 'taken', militia: 'yes' } });
  n += 1;
  if (out) want(JSON.stringify(out.st.arc) === '{}' && S.taskState('wolves') === 'open' && !S.militiaRaised(), `arc of odd parts: ${JSON.stringify(out.st.arc)}`);
}
for (const met of ['warin', ['warin'], 1]) {
  const out = load(`met: ${JSON.stringify(met)}`, 'Squire', { met });
  n += 1;
  if (out) want(!('met' in out.st) && !S.hasMet('warin'), `met ${JSON.stringify(met)}: ${JSON.stringify(out.st.met)}`);
}

// ---------- a good save comes through as it was written ----------
{
  const path = { id: 'wizard', chosenAt: '2026-11-30T10:00:00.000Z', learned: { firebolt: '2026-11-30', frost: '2026-12-02' }, focus: 'staff' };
  const arc = { wolves: { taken: '2026-12-01', done: '2026-12-02', how: 'wits' }, boar: { taken: '2026-12-04' }, militia: { raised: '2026-12-03' } };
  const met = { warin: true, miller: true };
  let out = load('a good save', 'Knight', { path, arc, met });
  n += 1;
  if (out) {
    want(JSON.stringify(out.st.path) === JSON.stringify(path) && JSON.stringify(out.st.arc) === JSON.stringify(arc) && JSON.stringify(out.st.met) === JSON.stringify(met), `a good save was changed at load: ${JSON.stringify({ path: out.st.path, arc: out.st.arc, met: out.st.met })}`);
    want(S.focusInHand() === 'staff' && S.taskState('wolves') === 'done' && S.taskState('boar') === 'taken' && S.militiaRaised() && S.hasMet('warin'), 'a good save does not read as it was written');
    want(row(out.page, 'wolves') === 'done: Done — by wits' && /^taken: In hand/.test(row(out.page, 'boar') ?? ''), `a good save's work reads ${row(out.page, 'wolves')} / ${row(out.page, 'boar')}`);
  }
  const building = { id: 'artificer', chosenAt: 'x', learned: { crossbow: 'x' }, building: 'caltrops' };
  out = load('an artificer with a device at the bench', 'Squire', { path: building });
  n += 1;
  if (out) want(JSON.stringify(out.st.path) === JSON.stringify(building) && S.artToBuild() === null === (S.pathLevel() < P.artById('caltrops').level), `an artificer's bench: ${JSON.stringify(out.st.path)} / to build ${S.artToBuild()}`);
}

// ---------- the militia musters for the village: the horse dealer at Martia is not of it ----------
{
  const need = CONFIG.arc.militia.friends;
  const village = (k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`householder${i}`, { met: '2026-11-01' }]));
  let out = load('a Knight one neighbor short, who has met the horse dealer', 'Knight', { path: { id: 'sword', chosenAt: 'x', learned: {} }, folk: { ...village(need - 1), dealer: { met: '2026-11-20' } } });
  n += 1;
  if (out) {
    want(S.knownFolk() === need - 1 && !S.canRaiseMilitia(), `${need - 1} of the village and the dealer met: ${S.knownFolk()} counted as neighbors, the militia ${S.canRaiseMilitia() ? 'his to raise' : 'not yet his'}`);
    want(out.page.includes(`${need - 1} of ${need} neighbors know you by name`), 'the Character page counts the dealer among his neighbors');
  }
  out = load('a Knight whom enough of the village know', 'Knight', { path: { id: 'sword', chosenAt: 'x', learned: {} }, folk: village(need) });
  n += 1;
  if (out) want(S.knownFolk() === need && S.canRaiseMilitia(), `${need} of the village met: ${S.knownFolk()} counted, the militia ${S.canRaiseMilitia() ? 'his to raise' : 'not his'}`);
}

// ---------- the crown is owed to a King, and to no one else ----------
{
  const at = '2026-11-20T12:00:00.000Z';
  let out = load('a Lord whose save still carries the day a crown was earned', 'Lord', { coronationAt: at });
  n += 1;
  if (out) want(!S.coronationOwed() && !S.isCrowned() && out.page.includes('At the rank of King'), `a Lord with coronationAt: owed ${S.coronationOwed()}`);
  out = load('a King whose ceremony has not been held', 'King', { coronationAt: at });
  n += 1;
  if (out) want(S.coronationOwed() && !S.isCrowned() && /Earned — Sir \w+ waits to crown you/.test(out.page), `a King not yet crowned: owed ${S.coronationOwed()}`);
  out = load('a King, crowned', 'King', { coronationAt: at, arc: { crowned: '2026-11-22' } });
  n += 1;
  if (out) want(!S.coronationOwed() && S.isCrowned() && />Crowned</.test(out.page) && out.page.includes('King, crowned'), `a crowned King: owed ${S.coronationOwed()}, crowned ${S.isCrowned()}`);
  out = load('a King crowned by a save that kept no day of it', 'King', { coronationAt: at, arc: { crowned: true } });
  n += 1;
  if (out) want(!S.coronationOwed() && S.isCrowned(), `crowned: true — owed ${S.coronationOwed()}, crowned ${S.isCrowned()}`);
  // the crown is a King's: a Lord's save that says he was crowned does not put it on his head
  out = load('a Lord whose save says he was crowned', 'Lord', { coronationAt: at, arc: { crowned: '2026-11-22' } });
  n += 1;
  if (out) want(!S.isCrowned() && !S.coronationOwed() && !out.page.includes('King, crowned') && out.page.includes('At the rank of King'), `a Lord with arc.crowned: crowned ${S.isCrowned()}, the page ${out.page.includes('King, crowned') ? 'crowns him' : 'does not'}`);
  // ...and a crown that is neither a day nor `true` is none (the Quest Board's crown line reads it as a day)
  for (const crowned of [{ toString: null }, 7, '', ['2026-11-22'], false]) {
    out = load(`a King crowned ${JSON.stringify(crowned)}`, 'King', { coronationAt: at, arc: { crowned } });
    n += 1;
    if (out) want(!('crowned' in out.st.arc) && !S.isCrowned() && S.coronationOwed(), `arc.crowned ${JSON.stringify(crowned)}: ${JSON.stringify(out.st.arc)}, crowned ${S.isCrowned()}, owed ${S.coronationOwed()}`);
  }
}

// ---------- the work is given one piece at a time: the page says which comes first ----------
{
  const knight = `Sir ${CONFIG.knight.name}`;
  let out = load('a Lord who has done none of the work', 'Lord', { path: { id: 'sword', chosenAt: 'x', learned: {} }, met: { warin: true } });
  n += 1;
  if (out) want(row(out.page, 'wolves') === `open: ${knight} has it to give` && row(out.page, 'boar') === 'open: After the wolves' && row(out.page, 'bandits') === 'open: After the boar', `a Lord's work reads ${['wolves', 'boar', 'bandits'].map((id) => row(out.page, id)).join(' · ')}`);
  out = load('a Lord with the wolves in hand', 'Lord', { path: { id: 'sword', chosenAt: 'x', learned: {} }, arc: { wolves: { taken: '2026-12-01' } } });
  n += 1;
  if (out) want(/^taken: In hand/.test(row(out.page, 'wolves') ?? '') && row(out.page, 'boar') === 'open: After the wolves' && row(out.page, 'bandits') === 'open: After the boar', `a Lord with the wolves in hand reads ${['wolves', 'boar', 'bandits'].map((id) => row(out.page, id)).join(' · ')}`);
  out = load('a Lord with the wolves done', 'Lord', { path: { id: 'sword', chosenAt: 'x', learned: {} }, arc: { wolves: { taken: '2026-12-01', done: '2026-12-02', how: 'arms' } } });
  n += 1;
  if (out) want(row(out.page, 'wolves') === 'done: Done — by arms' && row(out.page, 'boar') === `open: ${knight} has it to give` && row(out.page, 'bandits') === 'open: After the boar', `a Lord with the wolves done reads ${['wolves', 'boar', 'bandits'].map((id) => row(out.page, id)).join(' · ')}`);
  out = load('a Squire', 'Squire', { path: { id: 'sword', chosenAt: 'x', learned: {} } });
  n += 1;
  if (out) want(row(out.page, 'wolves') === `open: ${knight} has it to give` && row(out.page, 'boar') === `closed: Work for a ${CONFIG.arc.boar.rank}` && row(out.page, 'bandits') === `closed: Work for a ${CONFIG.arc.bandits.rank}`, `a Squire's work reads ${['wolves', 'boar', 'bandits'].map((id) => row(out.page, id)).join(' · ')}`);
}

// ---------- the test world's commands, where they touch these fields (src/proving/commands.js) ----------
// (Their edits stand in the loaded save; commit() stores nothing outside the test world.)
{
  const { COMMANDS, Refusal } = await import('../../src/proving/commands.js');
  const game = { player, ascent: null, place: () => 'village', abed: () => false, rouse() {} };
  const run = (line) => {
    const [name, ...args] = line.split(/\s+/);
    const command = COMMANDS.find((c) => c.name === name || c.also?.includes(name));
    try {
      return command.run(args, game);
    } catch (e) {
      return e instanceof Refusal ? `refused: ${e.message}` : `threw: ${e.message}`;
    }
  };
  const out = load('a crowned King, in the test world', 'King', { coronationAt: '2026-11-20T12:00:00.000Z', arc: { crowned: '2026-11-22' }, met: { miller: true, warin: true } });
  n += 1;
  if (out) {
    const st = S.getState();
    let said = run('rank lord');
    want(!('crowned' in st.arc) && st.coronationAt === null && !S.isCrowned() && !S.coronationOwed(), `“rank lord” from a crowned King (${said}): ${JSON.stringify(st.arc)}, coronationAt ${st.coronationAt}`);
    said = run('rank king');
    want(S.coronationOwed() && S.holdCoronation() && S.isCrowned(), `“rank king” again (${said}): the crown not owed, or not held`);
    said = run('level ath 1');
    want(!('crowned' in st.arc) && !S.isCrowned(), `“level ath 1” from a crowned King (${said}): ${JSON.stringify(st.arc)}`);
    said = run('reset miller');
    want(!st.met.miller && st.met.warin === true, `“reset miller” (${said}): met ${JSON.stringify(st.met)} — Sir Warin is to be kept`);
    player.hp = player.maxHp;
    player.armor = 0.5;
    player.guard = 0.6;
    said = run('hp 0');
    want(said === 'He falls.' && player.hp === 0 && player.armor === 0.5 && player.guard === 0.6, `“hp 0” in an outfit and behind a ward: “${said}”, hp ${player.hp}, armor ${player.armor}, ward ${player.guard}`);
  }
}

// ---------- Hollin Cross became the city of Martia: an older save's place, and what the game wrote of it ----------
// (state.js migrate(): travel.at 'hollin' → 'martia'; the two machine-written history lines that ended
// " at Hollin Cross" renamed; nothing he typed himself is ever rewritten.)
{
  const city = CONFIG.realm.city;
  const typed = { date: '2026-12-01', questText: 'Rode out to look at Hollin Cross', statTrained: 'ath', type: 'daily' };
  const bought = { date: '2026-12-03', questText: 'Bought a horse at Hollin Cross', statTrained: null, type: 'purchase' };
  const history = [
    typed,
    { date: '2026-12-03', questText: 'Met Hugh, the horse dealer at Hollin Cross', statTrained: null, type: 'meeting' },
    { date: '2026-12-03', questText: 'Bought a horse, Bess, at Hollin Cross', statTrained: null, type: 'purchase' },
    bought,
  ];
  let out = load('a save left at the town under its old id', 'Squire', { travel: { at: 'hollin' }, horse: { bought: '2026-12-03', name: 'Bess' }, history });
  n += 1;
  if (out) {
    const said = out.st.history.map((h) => h.questText);
    want(out.st.travel?.at === 'martia' && S.whereAmI() === 'martia', `a save left at 'hollin' begins him at ${JSON.stringify(out.st.travel)} (whereAmI: ${S.whereAmI()}), not in Martia`);
    want(said.includes(`Met Hugh, the horse dealer at ${city}`) && said.includes(`Bought a horse, Bess, at ${city}`) && said.includes(`Bought a horse at ${city}`), `the game's own lines still name the old town: ${JSON.stringify(said)}`);
    want(said.includes(typed.questText), `a deed he typed himself was rewritten: ${JSON.stringify(said)}`);
    want(!said.some((t) => t !== typed.questText && /hollin/i.test(t)) && said.length === history.length, `the history is not what it was but for the name: ${JSON.stringify(said)}`);
    want(out.st.horse?.name === 'Bess' && out.st.saveVersion === blank.saveVersion, `the horse or the save's version did not come through (${JSON.stringify(out.st.horse)}, v${out.st.saveVersion})`);
    // loaded a second time (the renamed save, as it was stored), nothing moves again
    localStorage.setItem(SAVE_KEY, JSON.stringify(out.st));
    S.loadState();
    const again = S.getState();
    want(again.travel?.at === 'martia' && again.history.map((h) => h.questText).join('|') === said.join('|'), `a second load of the renamed save changed it: ${JSON.stringify(again.travel)}`);
  }
  // the places that were never the town's are left as they were
  out = load('a save left at the university', 'Squire', { travel: { at: 'campus', peak: 'tech' } });
  n += 1;
  if (out) want(out.st.travel?.at === 'campus' && out.st.travel.peak === 'tech', `a save left at the university reads ${JSON.stringify(out.st.travel)}`);
  out = load('a save left at home', 'Squire', {});
  n += 1;
  if (out) want(!('travel' in out.st) && S.whereAmI() === 'village', `a save left at home reads ${JSON.stringify(out.st.travel)}`);
  // a travel that is no table, and a history with a hole in it, bring nothing down
  out = load('a save whose travel is a word and whose history has a hole', 'Squire', { travel: 'hollin', history: [null, { type: 'purchase' }, bought] });
  n += 1;
  if (out) want(out.st.history.some((h) => h?.questText === `Bought a horse at ${city}`), `a damaged history's good line was not renamed: ${JSON.stringify(out.st.history)}`);
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log(`all good: ${n} saves this build did not write (and a few it did) loaded, booted, stepped and their Character page drawn`);
process.exit(0);
