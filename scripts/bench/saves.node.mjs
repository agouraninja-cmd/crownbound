// Saves this build did not write, loaded in plain node (a dev tool, not the game):
//   node scripts/bench/saves.node.mjs
// The masters' save fields (`training`, `arc`, `met`) and the five virtues (`stats`) are read on the first
// frame by his outfit, the art bar, the title line and the Character page — none of which asks first. So a
// save whose fields are not what this build writes (a hand edit, a copy from another build, a damaged file —
// a save of the build before the fifth virtue, or a v5 save, whose `path` this build no longer reads) is put
// right or dropped as it is loaded (state.js migrate). Each save below is stored, loaded through the game's
// own loadState(), and then the REAL glue is booted on it (src/ascent/ascent.js initAscent, as main.js calls
// it: the five masters at their places), stepped, its art bar and title line drawn, and the Character page drawn:
//   · a save of the build before the fifth virtue (v14: four virtues, the old ladder of ranks) at every rank and
//     at each rank's edge comes up with Mindfulness at its first level and THE RANK IT HAD — with a mentor of
//     each of the five, and with none; a fifth virtue missing or mangled, at any version, is a level and its XP;
//   · a training whose mentor is none of the five, or that is no table at all, is none — and a Squire
//     may then choose a mentor (the page offers him the five masters);
//   · every other part of a training is put right, never the whole thrown away for it: `since` a day,
//     `title` the path of his strongest virtue (put right without a word — a sorcerer's, which is no title
//     now, chosen anew), `learned` a table of the 41 numbered arts read by truth, `keys` six and each an art
//     he has learned (none twice), a spellcaster one of the three and only for a man who knows a spell, a
//     device waiting one the bench makes, not yet made and the next of its path — at his MENTOR's bench (one
//     out of its order is dropped, and Master Gervase teaches it again in its order) — the stone shown only to
//     Master Gervase's squire, and the places he has stood in a list of short words, none twice, forty at
//     most; a good training of each master comes through as it was written, fields this build does not know
//     as well;
//   · a v5 save (its `path`, in a v14 save) becomes Sir Warin's squire whole — the day he chose, his arts on
//     the keys they were on then, his spellcaster and his device waiting, his title (a sorcerer's the Dragic's,
//     his sorcery the wizard's arts) — and Sir Warin's is the visit; a v5 path that is none of v5's four is no path;
//   · `arc` and `met` are tables or nothing; the masters met are read as the miller is;
//   · the militia counts the village only (not the horse dealer at Martia's Foregate);
//   · the crown is owed to a King, and worn by a King, and by no one else — his mentor waits to crown him;
//   · the Character page gives the work in its order, from his mentor (a later piece waits on the one before);
//   · the test world's commands that touch these fields (rank, level, reset miller, hp 0);
//   · a save left at the town under its old id ('hollin') begins him in Martia, and the two history lines the
//     game itself wrote there (the horse bought, the dealer met) say the city's name — his own words untouched;
//   · a place he has stood in under the town's old id (training.been 'hollin', the Shadow Step's) is 'martia',
//     never twice — and a v14 save that left him there, with the smith's work, comes up v15 with all of it kept.
// Exits 1 on any fault. Run it after touching state.js's migrate() or the save's fields of the masters.
import './ascent-dom.mjs';
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { CONFIG, MASTER_ORDER, masterWho, rankForTotalLevels } = await import('../../src/state/config.js');
const P = await import('../../src/state/paths.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { drawArtBar } = await import('../../src/ascent/hudArts.js');
const T = await import('../../src/ascent/mentorTalk.js');
const { renderCharacter, disposeCharacter } = await import('../../src/ui/character.js');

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
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const rats = createRats(scene);
const dummy = createDummy(world.dummy);

// what the glue said and asked, the save being looked at: toasts, and a talk's lines and replies
const toasts = [];
const heard = [];
// a reply to take, by its words, the first time a talk offers it (else the way out)
const choose = [];
// The glue on a save, as main.js boots it — its talks run through a speech box that takes the way out at
// every menu (the last reply), so a talk shows which script it is — or a reply asked for in `choose`. → { ascent, bar, title }: the glue, and
// what its art bar row and title line were last drawn with (hudArts.js).
function boot({ introductions = false } = {}) {
  const made = [];
  const { createElement } = document;
  document.createElement = (tag) => {
    const e = createElement(tag);
    made.push(e);
    return e;
  };
  // (the bar remembers what it last drew, across glues: each glue here is a new one, as no game's is —
  // so it is made to forget, and the new glue's row is drawn whatever was on the last one's keys)
  drawArtBar([{ slot: 0, art: null, state: 'empty' }], true, () => '');
  let ascent;
  try {
    ascent = initAscent({
      scene,
      camera: null,
      player,
      world,
      rats,
      dummy,
      orbitCam: { getYaw: () => 0, shake() {}, setView() {}, glideTo() {}, zoomTo() {}, setGaze() {}, getView: () => ({ yaw: 0, pitch: 0.3, dist: 6, taken: false }) },
      terrainHeight,
      toast: (text) => toasts.push(text),
      caption() {},
      callOut() {},
      sfx: new Proxy({}, { get: () => () => {} }),
      showDamage() {},
      runTalk: async (script) => {
        await script({
          say: async (who, text, o = {}) => {
            heard.push({ who, text, replies: o.replies ?? null });
            if (!o.replies) return undefined;
            const i = o.replies.indexOf(choose[0]);
            if (i < 0) return o.replies.length - 1;
            choose.shift();
            return i;
          },
          pause: async () => {},
        });
        return true;
      },
      talkTo: async (npc, script) => script(),
      focusOn() {},
      isPanelOpen: () => false,
      place: () => 'village',
      onTheRoad: () => false,
      covered: () => false,
      hour: () => 13,
      introductions,
    });
  } finally {
    document.createElement = createElement;
  }
  // the art bar's row and the title line, made to keep what is drawn in them
  const bar = { markup: '', hidden: null };
  const row = made.find((e) => e.id === 'hud-arts');
  const fill = Object.getOwnPropertyDescriptor(row, 'innerHTML').set;
  Object.defineProperty(row, 'innerHTML', {
    set(markup) {
      bar.markup = markup;
      fill.call(row, markup);
    },
    get: () => bar.markup,
  });
  row.classList = { add() {}, remove() {}, contains: () => false, toggle: (c, on) => c === 'hidden' && (bar.hidden = !!on) };
  const title = made.find((e) => e.id === 'hud-path');
  return { ascent, bar, title };
}

// a rank's levels, [ath, int, wis, inf, mnd] — five virtues level with one another (Mindfulness left out of a
// vector: at its first level)
const LEVELS = { Peasant: [1, 1, 1, 1, 1], Squire: [3, 3, 3, 3, 3], Knight: [7, 6, 6, 6, 6], Lord: [12, 12, 12, 12, 12], King: [18, 18, 17, 17, 17] };
const VIRTUES = ['ath', 'int', 'wis', 'inf', 'mnd'];
const stats = (lv) => Object.fromEntries(VIRTUES.map((k, i) => [k, { level: lv[i] ?? 1, xp: 0 }]));
// …and as the build BEFORE the fifth virtue wrote a save (saveVersion 14): four virtues, and the rank they made
// on the old ladder (4 · 12 · 25 · 45 · 70) — v5's `path` lived only in such a save
const OLD_LEVELS = { Peasant: [1, 1, 1, 1], Squire: [3, 3, 3, 3], Knight: [7, 6, 6, 6], Lord: [12, 12, 12, 12], King: [18, 18, 17, 17] };
const OLD_LADDER = [['Peasant', 4], ['Squire', 12], ['Knight', 25], ['Lord', 45], ['King', 70]];
const oldRankOf = (lv4) => OLD_LADDER.reduce((at, [title, from]) => (lv4.reduce((a, b) => a + b, 0) >= from ? title : at), 'Peasant');
const oldStats = (lv4) => Object.fromEntries(VIRTUES.slice(0, 4).map((k, i) => [k, { level: lv4[i], xp: 0 }]));
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const NUMBERED = new Set(P.allNumbered().map((a) => a.id));
const NULL6 = () => [null, null, null, null, null, null];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// One save: stored as text, loaded as the game loads it, the glue booted on it and stepped, its art bar,
// title line and Character page drawn. `lv` overrides the rank's levels; `v14` stores it as the build before the
// fifth virtue wrote one (four virtues — `lv` four of them — and saveVersion 14).
// → { st: the save as it now stands, page: the Character page's markup, ascent, bar, title }, or null if anything threw.
function load(what, rank, fields, { v14 = false, lv = (v14 ? OLD_LEVELS : LEVELS)[rank], introductions = false } = {}) {
  const save = { ...JSON.parse(JSON.stringify(blank)), ...(v14 ? { saveVersion: 14 } : {}), rank, stats: v14 ? oldStats(lv) : stats(lv), history: [], ...fields };
  if (v14) want(oldRankOf(lv) === rank, `${what}: the bench's own v14 save is no ${rank} on the old ladder (${lv})`);
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  // (each glue adds its masters' places, bodies and spots to the one world: taken out again after)
  const had = { colliders: world.colliders.length, spots: world.interactables.length, children: scene.children.length };
  toasts.length = 0;
  try {
    const { messages } = S.loadState();
    want(!messages.some((m) => /could not be read/.test(m.text)), `${what}: the whole save was thrown away as unreadable`);
    const st = S.getState();
    want(st.rank === rank, `${what}: loaded as a ${st.rank}, not a ${rank}`);
    want(!('path' in st), `${what}: v5's path is still in the save (${JSON.stringify(st.path)})`);
    // the five virtues every reader takes for granted: each a level (1 or more) and its XP — and a save of the build
    // before comes up as this build's, the fifth at its first level, the four as they were
    want(st.saveVersion >= CONFIG.saveVersion, `${what}: loaded as version ${st.saveVersion}`);
    want(VIRTUES.every((k) => plain(st.stats[k]) && Number.isInteger(st.stats[k].level) && st.stats[k].level >= 1 && Number.isFinite(st.stats[k].xp) && st.stats[k].xp >= 0), `${what}: his five virtues are ${JSON.stringify(st.stats)}`);
    if (v14) want(st.stats.mnd.level === 1 && st.stats.mnd.xp === 0 && same(VIRTUES.slice(0, 4).map((k) => st.stats[k]), Object.values(oldStats(lv))), `${what}: a v14 save's virtues were not kept, the fifth at its first level (${JSON.stringify(st.stats)})`);
    want(st.rank === rankForTotalLevels(S.totalLevels()), `${what}: a ${st.rank} whose ${S.totalLevels()} levels over five virtues make a ${rankForTotalLevels(S.totalLevels())}`);
    // the shape every reader of the training takes for granted
    if ('training' in st) {
      const t = st.training;
      want(plain(t) && typeof t.mentor === 'string' && Object.hasOwn(CONFIG.masters, t.mentor), `${what}: a training is kept whose mentor is none of the five (${JSON.stringify(t)})`);
      want(typeof t?.since === 'string' && !!t.since, `${what}: since is not a day (${JSON.stringify(t?.since)})`);
      want(typeof t?.title === 'string' && Object.hasOwn(P.PATHS, t.title), `${what}: a title that is none of the five paths (${JSON.stringify(t?.title)})`);
      want(plain(t?.learned) && Object.entries(t.learned).every(([id, day]) => NUMBERED.has(id) && typeof day === 'string' && !!day), `${what}: learned is not a table of the numbered arts by their days (${JSON.stringify(t?.learned)})`);
      const keys = t?.keys;
      want(Array.isArray(keys) && keys.length === 6 && keys.every((id) => id === null || (NUMBERED.has(id) && !!t.learned[id])) && new Set(keys.filter(Boolean)).size === keys.filter(Boolean).length, `${what}: the keys are not six arts he has learned, none twice (${JSON.stringify(keys)})`);
      want(!('focus' in (t ?? {})) || t.focus === null || (P.FOCUS_ORDER.includes(t.focus) && P.artsOf('wizard').some((a) => t.learned[a.id])), `${what}: a spellcaster is kept that is not his (${JSON.stringify(t?.focus)})`);
      want(!('building' in (t ?? {})) || (NUMBERED.has(t.building) && P.builtAtBench(P.artById(t.building)) && !t.learned[t.building] && P.nextOf(P.artById(t.building).path, t.learned) === P.artById(t.building)), `${what}: a device is kept at the bench that the bench does not make, or that is made, or that is not the next of its path (${JSON.stringify(t?.building)})`);
      want(!('shown' in (t ?? {})) || (typeof t.shown === 'string' && !!t.shown && t.mentor === 'gervase'), `${what}: the stone is kept shown (${JSON.stringify(t?.shown)}) to a squire of ${t?.mentor}`);
      want(!('been' in (t ?? {})) || (Array.isArray(t.been) && t.been.length > 0 && t.been.length <= 40 && t.been.every((id) => typeof id === 'string' && !!id && id.length <= 24) && new Set(t.been).size === t.been.length), `${what}: the places he has stood in are not a list of short words, none twice, forty at most (${JSON.stringify(t?.been)?.slice(0, 120)})`);
      want(same(S.placesBeen(), t?.been ?? []), `${what}: the places he has stood in read as ${JSON.stringify(S.placesBeen()).slice(0, 120)}`);
      // his title is the path of his strongest virtue: no virtue's level passes the title's
      const top = Math.max(...Object.values(st.stats).map((v) => v.level));
      want(!Number.isFinite(top) || st.stats[P.PATHS[t?.title]?.virtue]?.level === top, `${what}: the title ${t?.title} is not his strongest virtue's (${JSON.stringify(st.stats)})`);
    }
    want(!('arc' in st) || plain(st.arc), `${what}: arc is not a table (${JSON.stringify(st.arc)})`);
    want(!('met' in st) || plain(st.met), `${what}: met is not a table (${JSON.stringify(st.met)})`);
    // the game itself, on that save: the glue booted and stepped, its bar and title line drawn, the page drawn
    // (on a man as the game makes him at a load: whole, at a man's own health — so that a title with more of it,
    // the meric's, is seen to load whole too)
    player.maxHp = CONFIG.player.maxHp;
    player.hp = CONFIG.player.maxHp;
    const { ascent, bar, title } = boot({ introductions });
    const loadedWhole = player.hp === player.maxHp;
    for (let i = 0; i < 4; i++) {
      player.update(1 / 30, 0, world.colliders);
      ascent.update(1 / 30);
    }
    const mentor = S.mentorId();
    const keys = S.keysOf();
    const shown = ascent.state();
    want(shown.mentor === mentor && shown.title === S.titlePath() && same(shown.keys, keys), `${what}: the glue reads him as ${JSON.stringify([shown.mentor, shown.title, shown.keys])}`);
    // his outfit and what is in his hand: his title's, and his spellcaster (or his weapon) — and his health his title's
    want(ascent.armor.worn()?.path === (S.titlePath() ?? null) && player.armor === S.armorShare(), `${what}: dressed as ${ascent.armor.worn()?.path} (turns aside ${player.armor}), his title ${S.titlePath()}`);
    want(player.maxHp === CONFIG.player.maxHp * S.healthShare() && S.healthShare() === (S.titlePath() === 'meric' ? CONFIG.paths.health.meric : 1) && player.hp > 0 && player.hp <= player.maxHp && loadedWhole, `${what}: his health ${player.hp} of ${player.maxHp}${loadedWhole ? '' : ' (not whole at the load)'} — a man's own is ${CONFIG.player.maxHp}, his title's share ${S.healthShare()} (titled ${S.titlePath()})`);
    want(Number.isFinite(S.totalXp()) && S.totalXp() >= 0, `${what}: every point of XP he has earned is ${S.totalXp()}`);
    want((ascent.armor.hand() ?? null) === S.focusInHand(), `${what}: ${ascent.armor.hand()} in his hand, his spellcaster ${S.focusInHand()}`);
    // the art bar: six keys as the save has them (nothing at all with no mentor), and the title under his rank
    const arts = ascent.arts.bar();
    if (mentor) {
      want(arts.length === 6 && arts.every((b, i) => b.slot === i + 1 && (b.art?.id ?? null) === keys[i] && (b.art ? b.state !== 'empty' : b.state === 'empty')), `${what}: the bar is ${JSON.stringify(arts.map((b) => [b.slot, b.art?.id, b.state]))} for the keys ${JSON.stringify(keys)}`);
      const tiles = [...bar.markup.matchAll(/data-slot="(\d)"/g)].map((m) => Number(m[1]));
      const onTiles = [...bar.markup.matchAll(/data-art="([a-z]+)" data-slot="(\d)"/g)].map((m) => [Number(m[2]), m[1]]);
      want(bar.hidden === false && same(tiles, [1, 2, 3, 4, 5, 6]) && same(onTiles, keys.flatMap((id, i) => (id ? [[i + 1, id]] : []))) && !/undefined|null/.test(bar.markup), `${what}: the HUD's keys are drawn as ${bar.markup.slice(0, 200)} (hidden ${bar.hidden})`);
      want(title.textContent === P.PATHS[S.titlePath()].name, `${what}: the title line reads “${title.textContent}”`);
      // a key with nothing on it says so (and nothing throws), as the first empty one is pressed: set your keys on
      // the Character page — but a man who knows no art yet has nothing to set there, and is told what will fill
      // his keys (the device waiting at his mentor's bench, or his mentor's first lesson), never to set them
      const k = keys.indexOf(null) + 1;
      if (k > 0) {
        const waiting = P.artById(S.artToBuild());
        const knows = S.artsKnown().length > 0;
        const word = knows ? null : `Nothing on your keys yet. ${waiting ? T.toBuild(waiting, mentor, S.stoneShown()) : `${masterWho(mentor)} will teach you your first art. The other masters teach their own kinds.`}`;
        const told = ascent.arts.use(k) === false && (knows ? toasts.some((x) => /^Nothing on this key — set your keys on the Character page/.test(x)) : toasts.includes(word) && !toasts.some((x) => /set your keys/.test(x)));
        want(told, `${what}: key ${k}, empty, ${knows ? 'knowing an art' : `knowing none (“${word}” wanted)`}, said ${JSON.stringify(toasts)}`);
      }
    } else {
      want(arts.length === 0 && bar.hidden === true && !title.textContent, `${what}: with no mentor the bar is ${JSON.stringify(arts)} (hidden ${bar.hidden}), the title line “${title.textContent}”`);
      want(ascent.arts.use(1) === false, `${what}: a key did something for a man with no mentor`);
    }
    // the five masters: each one's E named as he is met (or not), each bench open only to a device waiting at his mentor's
    for (const id of MASTER_ORDER) {
      const m = ascent.masters[id];
      want(m.spot.label === T.promptOf(id, S.hasMet(id)), `${what}: ${id}'s E reads “${m.spot.label}”`);
      const open = id === mentor && !!S.artToBuild();
      want(m.bench.off === !open && (!open || m.bench.label === `build the ${P.artById(S.artToBuild()).name}`), `${what}: ${id}'s bench is ${m.bench.off ? 'shut' : 'open'} (“${m.bench.label}”) — his mentor ${mentor}, a device waiting ${S.artToBuild()}`);
    }
    ascent.waymark();
    let page = '';
    renderCharacter({
      set innerHTML(v) {
        page = String(v);
      },
      querySelector: () => null,
    });
    disposeCharacter();
    want(page.includes('data-ch-virtues') && !/undefined|NaN|\[object/.test(page.replace(/<[^>]*>/g, ' ')), `${what}: the Character page is not whole`);
    if (mentor) {
      want(new RegExp(`data-ch-title>${P.PATHS[S.titlePath()].name}<`).test(page) && page.includes(`data-ch-mentor>squire of ${masterWho(mentor)}`), `${what}: the page does not give his title and his mentor`);
      const puts = [...page.matchAll(/data-put-art="([a-z]+)"/g)].map((m) => m[1]);
      want((page.match(/data-key-slot="/g) ?? []).length === 6 && same(puts, S.artsKnown().map((a) => a.id)) && !page.includes('data-ch-masters'), `${what}: the page's keys are not six, with every art he has learned to put on them (${puts.join(' ')})`);
    } else {
      want(page.includes('data-ch-masters') && MASTER_ORDER.every((id) => page.includes(`data-master="${id}"`)) && !page.includes('data-ch-keys') && !page.includes('data-ch-title'), `${what}: the Character page does not offer the five masters`);
    }
    return { st, page, ascent, bar, title };
  } catch (e) {
    faults.push(`${what}: the game does not come up on it — ${e?.stack?.split('\n').slice(0, 3).join(' | ') ?? e}`);
    return null;
  } finally {
    world.colliders.length = had.colliders;
    world.interactables.length = had.spots;
    for (const c of scene.children.slice(had.children)) scene.remove(c);
  }
}
const row = (page, id) => new RegExp(`data-task="${id}" data-state="([a-z]+)"><span>[^<]*</span><b>([^<]*)</b>`).exec(page)?.slice(1).join(': ') ?? null;
const work = (page) => ['wolves', 'boar', 'bandits'].map((id) => row(page, id)).join(' · ');
// the script a talk ran, by the replies it first offered (as glue.node.mjs reads it)
function scriptOf() {
  const menu = heard.find((x) => x.replies)?.replies ?? [];
  if (menu.includes('I am ready')) return 'ceremonyAsk';
  if (menu.includes(T.REPLY.want)) return 'offer';
  if (menu.includes('Is there work for me?')) return 'visit'; // (his mentor's alone: work)
  if (menu.includes('What comes next?')) return 'pupilOf'; // (another master's squire: taught his kind, no work)
  if (menu.includes(T.REPLY.teach) || menu.includes(T.REPLY.others)) return 'peasant';
  return `none (${menu.join(' | ')})`;
}
async function talkWith(ascent, id) {
  heard.length = 0;
  await ascent.talkWithMaster(id);
  return scriptOf();
}

let n = 0;
const v5 = (id, extra = {}) => ({ path: { id, chosenAt: '2026-11-30T10:00:00.000Z', learned: {}, ...extra } });
// a training as this build writes one: his mentor, the day, his title by the rule, what he learned and his keys
const training = (mentor, extra = {}) => ({ mentor, since: '2026-12-07T09:00:00.000Z', title: CONFIG.masters[mentor].path, learned: {}, keys: NULL6(), ...extra });

// ---------- a training whose mentor is none of the five is none: he may choose ----------
for (const [what, t] of [
  ['a training that is nothing', null],
  ['a training that is a number', 7],
  ['a training that is a word', 'warin'],
  ['a training that is a list', ['warin']],
  ['a training with no mentor', { since: 'x', title: 'sword', learned: { lunge: 'd' }, keys: ['lunge'] }],
  ['a mentor this build does not know', { ...training('warin'), mentor: 'sir' }],
  ['a mentor named as he is called', { ...training('warin'), mentor: 'Warin' }],
  ['a mentor named for a kind (the meric’s)', { ...training('oswin'), mentor: 'meric' }],
  ['a mentor named for the kind that is gone (the sorcerer’s)', { ...training('basilia'), mentor: 'sorcerer' }],
  ['a mentor that is a thing every table has', { ...training('warin'), mentor: 'constructor' }],
  ['a mentor that is toString', { ...training('warin'), mentor: 'toString' }],
  ['a mentor that is __proto__', { ...training('warin'), mentor: '__proto__' }],
  ['a mentor that is a number', { ...training('warin'), mentor: 7 }],
  ['a mentor that is a list', { ...training('warin'), mentor: ['warin'] }],
]) {
  const out = load(what, 'Squire', { training: t });
  n += 1;
  if (!out) continue;
  want(!('training' in out.st) && S.mentorId() === null && S.titlePath() === null, `${what}: he is left with a mentor (${JSON.stringify(out.st.training)})`);
  want(S.canChooseMentor(), `${what}: a Squire with no mentor cannot choose one`);
}

// ---------- a training of the five, with parts that are not right: each part put right, the rest kept ----------
{
  // since: a day, whatever was there
  for (const since of [7, '', null, ['2026-12-07'], {}, undefined]) {
    const t = training('idonea');
    if (since === undefined) delete t.since;
    else t.since = since;
    const out = load(`since: ${JSON.stringify(since) ?? 'none'}`, 'Squire', { training: t });
    n += 1;
    if (out) want(S.mentorId() === 'idonea' && typeof out.st.training?.since === 'string' && !Number.isNaN(Date.parse(out.st.training?.since)), `since ${JSON.stringify(since)}: ${JSON.stringify(out.st.training?.since)}`);
  }
  // title: one of the five, by his strongest virtue — put right at the load without a word (no history line)
  for (const title of ['__proto__', 'constructor', 'swordsman', 'sorcerer', 7, null, undefined]) {
    const t = training('basilia', { title });
    if (title === undefined) delete t.title;
    const out = load(`a title of ${JSON.stringify(title) ?? 'none'}, Wisdom the strongest`, 'Squire', { training: t }, { lv: [3, 3, 9, 3, 3] });
    n += 1;
    if (out) want(out.st.training?.title === 'wizard' && !out.st.history.some((h) => h?.type === 'title'), `title ${JSON.stringify(title)}: ${out.st.training?.title}, the history ${JSON.stringify(out.st.history.map((h) => h?.type))}`);
  }
  {
    let out = load('a title another virtue has passed', 'Squire', { training: training('warin', { title: 'sword' }) }, { lv: [3, 3, 9, 3, 3] });
    n += 1;
    if (out) want(out.st.training?.title === 'wizard' && !out.st.history.some((h) => h?.type === 'title'), `the Swordsman whose Wisdom passed: ${out.st.training?.title} (the history ${JSON.stringify(out.st.history.map((h) => h?.type))})`);
    out = load('a title the fifth virtue has passed', 'Squire', { training: training('warin', { title: 'sword' }) }, { lv: [3, 3, 3, 3, 9] });
    n += 1;
    if (out) want(out.st.training?.title === 'meric' && !out.st.history.some((h) => h?.type === 'title') && /data-ch-title>Meric</.test(out.page), `the Swordsman whose Mindfulness passed: ${out.st.training?.title} (the history ${JSON.stringify(out.st.history.map((h) => h?.type))})`);
    out = load('a title another virtue has caught up with', 'Knight', { training: training('warin', { title: 'dragic' }) }, { lv: [9, 3, 3, 9, 3] });
    n += 1;
    if (out) want(out.st.training?.title === 'dragic', `a tie took the title away: ${out.st.training?.title}`);
    out = load('a title the fifth virtue has caught up with', 'Knight', { training: training('idonea', { title: 'wizard' }) }, { lv: [3, 3, 9, 3, 9] });
    n += 1;
    if (out) want(out.st.training?.title === 'wizard', `a tie with Mindfulness took the title away: ${out.st.training?.title}`);
  }
  // The sorcerer's title is no title now ('sorcerer' is no path: his arts are the wizard's, and Influence grows the
  // dragic). A save that holds it — written by the build before the fifth virtue, or copied into this one — has a
  // title chosen anew at the load, as a first title is: his strongest virtue's; his mentor's own kind among those
  // tied; then the more XP toward a level; then the paths' order. Nothing is told, and his sorcery — spells now —
  // is kept on its keys.
  for (const v14 of [true, false]) {
    for (const [mentor, lv4, title, why] of [
      ['basilia', [3, 3, 3, 9], 'dragic', 'Influence leads'],
      ['warin', [3, 3, 3, 9], 'dragic', 'Influence leads, his mentor Sir Warin'],
      ['basilia', [9, 3, 3, 9], 'dragic', 'a tie, his mentor Lady Basilia'],
      ['warin', [9, 3, 3, 9], 'sword', 'a tie, his mentor Sir Warin'],
      ['idonea', [9, 3, 3, 9], 'sword', 'a tie neither his mentor’s'],
      ['gervase', [3, 3, 12, 9], 'wizard', 'Wisdom has passed Influence'],
    ]) {
      const what = `${v14 ? 'a v14 save' : 'a save of this build'} titled sorcerer (${why})`;
      const learned = { wild: '2026-12-04', push: '2026-12-05', flames: '2026-12-06' };
      const rank = oldRankOf(lv4);
      const out = load(what, rank, { training: training(mentor, { title: 'sorcerer', learned, keys: ['wild', null, 'push', 'flames', null, null] }) }, { v14, lv: v14 ? lv4 : [...lv4, 1] });
      n += 1;
      if (!out) continue;
      want(out.st.training?.title === title && !out.st.history.some((h) => h?.type === 'title'), `${what}: titled ${out.st.training?.title}, not ${title} (the history ${JSON.stringify(out.st.history.map((h) => h?.type))})`);
      want(same(out.st.training?.learned, learned) && same(out.st.training?.keys, ['wild', null, 'push', 'flames', null, null]) && S.knowsWizardArt(), `${what}: his sorcery was not kept as the wizard's spells, on its keys (${JSON.stringify(out.st.training)})`);
      want(new RegExp(`data-ch-title>${P.PATHS[title].name}<`).test(out.page) && !/sorcerer/i.test(out.page.replace(/<[^>]*>/g, ' ')), `${what}: the Character page does not title him ${P.PATHS[title].name}, or still speaks of a sorcerer`);
    }
  }
  // learned: a table of the numbered arts, each by its day — read by truth
  for (const learned of [null, [], 'lunge', 7, { lunge: null, whirl: false, rising: 0, edge: '', flash: true, storm: 1 }, { spark: 'd', falling: 'd', nothing: 'd' }, JSON.parse('{"__proto__":"d","constructor":"d","toString":"d"}')]) {
    const out = load(`learned: ${JSON.stringify(learned)}`, 'Squire', { training: training('warin', { learned, keys: ['lunge', 'whirl', 'spark', 'falling', 'constructor', null] }) });
    n += 1;
    if (out) want(same(out.st.training?.learned, {}) && same(out.st.training?.keys, NULL6()) && S.artsKnown().length === 0, `learned ${JSON.stringify(learned)}: ${JSON.stringify(out.st.training)}`);
  }
  {
    const out = load('learned: some days and some not', 'Squire', { training: training('idonea', { learned: { firebolt: '2026-12-01', frost: false, lunge: 7, spark: 'd' }, keys: ['firebolt', 'frost', 'lunge', 'spark', null, null] }) });
    n += 1;
    if (out) want(same(out.st.training?.learned, { firebolt: '2026-12-01' }) && same(out.st.training?.keys, ['firebolt', null, null, null, null, null]), `learned in part: ${JSON.stringify(out.st.training)}`);
  }
  // keys: six, each an art he has learned, none twice — put right, never thrown away
  const known = { crossbow: '2026-12-01', firebolt: '2026-12-02', lunge: '2026-12-03' };
  for (const [keys, then] of [
    [['firebolt', 'firebolt', 'crossbow', 'crossbow', null, null], ['firebolt', null, 'crossbow', null, null, null]],
    [['crossbow'], ['crossbow', null, null, null, null, null]],
    [['lunge', null, null, null, null, null, 'crossbow'], ['lunge', null, null, null, null, null]],
    [['a', 'b', 'c', 'd', 'e', 'f', 'crossbow'], NULL6()],
    ['crossbow', NULL6()],
    [null, NULL6()],
    [7, NULL6()],
    [{ 0: 'crossbow' }, NULL6()],
    [['__proto__', 'constructor', 'toString', 'spark', 'whirl', 7], NULL6()],
  ]) {
    const out = load(`keys: ${JSON.stringify(keys)}`, 'Squire', { training: training('gervase', { learned: known, keys, focus: 'wand' }) });
    n += 1;
    if (out) want(same(out.st.training?.keys, then) && same(out.st.training?.learned, known), `keys ${JSON.stringify(keys)} became ${JSON.stringify(out.st.training?.keys)}`);
  }
  // a spellcaster: one of the three, for a man who knows a spell — of whatever title
  for (const focus of ['orb', '__proto__', 'constructor', 'toString', 7, true, ['wand'], '']) {
    const out = load(`a spellcaster called ${JSON.stringify(focus)}`, 'Squire', { training: training('idonea', { learned: { firebolt: 'd' }, keys: ['firebolt', null, null, null, null, null], focus }) });
    n += 1;
    if (out) want((!!out.st.training && !('focus' in out.st.training)) && S.focusInHand() === null && /In hand<\/span><b>(?!undefined)/.test(out.page), `a spellcaster ${JSON.stringify(focus)}: ${JSON.stringify(out.st.training)}`);
  }
  {
    let out = load('a wand in the hand of a man who knows no spell', 'Squire', { training: training('warin', { learned: { lunge: 'd' }, keys: ['lunge', null, null, null, null, null], focus: 'wand' }) });
    n += 1;
    if (out) want((!!out.st.training && !('focus' in out.st.training)) && S.focusInHand() === null, `a wand with no spell is kept: ${JSON.stringify(out.st.training)}`);
    out = load('a Swordsman who knows a spell, his book in hand', 'Squire', { training: training('warin', { learned: { lunge: 'd', firebolt: 'd' }, keys: ['lunge', 'firebolt', null, null, null, null], focus: 'book' }) }, { lv: [5, 3, 3, 3] });
    n += 1;
    if (out) want(out.st.training?.title === 'sword' && out.st.training?.focus === 'book' && S.focusInHand() === 'book', `a Swordsman's book was not kept: ${JSON.stringify(out.st.training)}`);
    out = load('a man who put his spellcaster away', 'Squire', { training: training('idonea', { learned: { firebolt: 'd' }, keys: ['firebolt', null, null, null, null, null], focus: null }) });
    n += 1;
    if (out) want(out.st.training?.focus === null && S.focusInHand() === null, `his empty hand (focus: null) is not kept as he left it: ${JSON.stringify(out.st.training)}`);
    // …and what he takes up is one of the three too (the test world's `focus` hands him any word it is given)
    if (out) {
      for (const word of ['__proto__', 'constructor', 'toString', 'orb']) want(!S.setFocus(word) && S.focusInHand() === null, `he takes up “${word}”: in hand ${JSON.stringify(S.focusInHand())}`);
      want(S.setFocus('staff') && S.focusInHand() === 'staff', `he cannot take up his staff: in hand ${JSON.stringify(S.focusInHand())}`);
    }
  }
  // a device waiting: one the bench makes, not yet made — at his MENTOR's bench, whatever his title
  for (const building of ['firebolt', 'spark', 'falling', 'nothing', '__proto__', 7, null, { id: 'caltrops' }, true]) {
    const out = load(`a device waiting called ${JSON.stringify(building)}`, 'Squire', { training: training('gervase', { learned: { crossbow: 'd' }, keys: ['crossbow', null, null, null, null, null], building }) });
    n += 1;
    if (out) want((!!out.st.training && !('building' in out.st.training)) && S.artToBuild() === null && !/build the /.test(out.page), `building ${JSON.stringify(building)}: ${JSON.stringify(out.st.training)} / to build ${S.artToBuild()}`);
  }
  {
    let out = load('a device waiting that is already made', 'Squire', { training: training('gervase', { learned: { crossbow: 'd' }, keys: ['crossbow', null, null, null, null, null], building: 'crossbow' }) });
    n += 1;
    if (out) want((!!out.st.training && !('building' in out.st.training)) && S.artToBuild() === null, `a device made is kept waiting: ${JSON.stringify(out.st.training)}`);
    out = load('a Wizard with a device waiting at Dame Idonea’s table', 'Squire', { training: training('idonea', { learned: { crossbow: 'd', firebolt: 'd' }, keys: ['crossbow', 'firebolt', null, null, null, null], building: 'caltrops' }) }, { lv: [3, 3, 5, 3] });
    n += 1;
    if (out) want(out.st.training?.title === 'wizard' && S.artToBuild() === 'caltrops' && out.ascent.masters.idonea.bench.off === false, `a Wizard's device waiting: ${JSON.stringify(out.st.training)} / to build ${S.artToBuild()}`);
  }
  // what is learned is read by truth wherever it is read: an entry of false (or null, 0, '') is an art not yet
  // his, and a device of that kind waiting is built at his mentor's bench (the bench is open to it)
  for (const no of [null, false, 0, '']) {
    const out = load(`a device waiting whose day reads ${JSON.stringify(no)} in what he has learned`, 'Squire', { training: training('basilia', { learned: { crossbow: 'd', caltrops: no, firepot: no }, keys: ['crossbow', 'caltrops', null, null, null, null], building: 'caltrops' }) });
    n += 1;
    const bench = out?.ascent.masters.basilia.bench;
    if (out) want(same(out.st.training?.learned, { crossbow: 'd' }) && S.artToBuild() === 'caltrops' && bench.off === false && bench.label === 'build the Caltrops', `learned.caltrops ${JSON.stringify(no)}, the Caltrops waiting: to build ${S.artToBuild()}, Lady Basilia's bench ${bench.off ? 'shut' : 'open'} (“${bench.label}”)`);
  }
  // a device waiting out of its path's order: learnArt builds only a path's next, and while one waits no other
  // device is taught — kept, it would wait at the bench for good, and no device come again. It is dropped at the
  // load, and Master Gervase teaches the path again in its order (his visit, or another's squire's talk, offers
  // "Teach me <its next device>", which then waits at the MENTOR's bench and is built — One Kind Each: the devices
  // are his alone to teach); a device that IS its path's next is kept, and built. Master Gervase's squire, and another's.
  for (const mentor of ['gervase', 'warin']) {
    for (const [building, had, keep] of [
      ['caltrops', [], false],
      ['firepot', ['crossbow'], false],
      ['arbalest', ['crossbow', 'caltrops'], false],
      ['snare', ['caltrops', 'firepot'], false], // (learned out of order too: the Crossbow is still the next)
      ['crossbow', [], true],
      ['caltrops', ['crossbow'], true],
      ['firepot', ['crossbow', 'caltrops', 'snare'], true], // (the first of its path not learned: the next)
      ['arbalest', ['crossbow', 'caltrops', 'firepot', 'snare', 'springald'], true],
    ]) {
      const learned = Object.fromEntries(had.map((id) => [id, '2026-12-01']));
      const what = `${masterWho(mentor)}’s squire, the ${P.artById(building).name} waiting, ${had.length ? `the ${had.map((id) => P.artById(id).name).join(', ')} learned` : 'no device learned'}`;
      const out = load(what, 'Lord', { training: training(mentor, { learned, building }) }, { lv: [12, 18, 12, 12] });
      n += 1;
      if (!out) continue;
      if (keep) {
        want(out.st.training?.building === building && S.artToBuild() === building && !!S.learnArt(building), `${what}: the device, its path's next, is not kept and built (to build ${S.artToBuild()})`);
        continue;
      }
      want((!!out.st.training && !('building' in out.st.training)) && S.artToBuild() === null && !/build the /.test(out.page), `${what}: a device out of its path's order is kept waiting (${JSON.stringify(out.st.training?.building)}; to build ${S.artToBuild()})`);
      const next = P.nextOf('artificer', out.st.training?.learned);
      heard.length = 0;
      choose.push(`Teach me ${next.name}`);
      await out.ascent.talkWithMaster('gervase');
      choose.length = 0;
      const offered = heard.find((x) => x.replies)?.replies ?? [];
      want(offered.includes(`Teach me ${next.name}`) && S.artToBuild() === next.id, `${what}: Master Gervase does not teach the ${next.name}, the next of the path (he offers ${JSON.stringify(offered)}; to build ${S.artToBuild()})`);
      want(!!S.learnArt(next.id), `${what}: the ${next.name}, taught, is not built`);
    }
  }
  // the knocking stone: shown on a day, to Master Gervase's squire only
  for (const shown of [7, '', true, null, ['2026-12-07']]) {
    const out = load(`the stone shown ${JSON.stringify(shown)}`, 'Squire', { training: training('gervase', { shown }) });
    n += 1;
    if (out) want((!!out.st.training && !('shown' in out.st.training)) && !S.stoneShown(), `shown ${JSON.stringify(shown)}: ${JSON.stringify(out.st.training)}`);
  }
  {
    let out = load('the stone shown to a squire of Sir Warin', 'Squire', { training: training('warin', { shown: '2026-12-07' }) });
    n += 1;
    if (out) want((!!out.st.training && !('shown' in out.st.training)) && !S.stoneShown(), `the stone kept shown to Sir Warin's squire: ${JSON.stringify(out.st.training)}`);
    out = load('the stone shown to a squire of Master Gervase', 'Squire', { training: training('gervase', { shown: '2026-12-07' }) });
    n += 1;
    if (out) want(out.st.training?.shown === '2026-12-07' && S.stoneShown(), `the stone not kept shown to his own squire: ${JSON.stringify(out.st.training)}`);
  }
}

// ---------- a good training of each master comes through as it was written ----------
{
  const goods = {
    warin: [[7, 6, 6, 6, 6], { mentor: 'warin', since: '2026-12-01T08:00:00.000Z', title: 'sword', learned: { lunge: '2026-12-01', whirl: '2026-12-02', firebolt: '2026-12-03' }, keys: [null, 'lunge', null, 'firebolt', 'whirl', null], focus: null }],
    idonea: [[3, 6, 9, 3, 3], { mentor: 'idonea', since: '2026-12-02T08:00:00.000Z', title: 'wizard', learned: { firebolt: '2026-12-02', frost: '2026-12-03', ward: '2026-12-04', crossbow: '2026-12-04' }, keys: ['firebolt', 'frost', 'ward', 'crossbow', null, null], focus: 'staff', building: 'caltrops' }],
    gervase: [[3, 9, 3, 3, 3], { mentor: 'gervase', since: '2026-12-03T08:00:00.000Z', title: 'artificer', learned: { crossbow: '2026-12-03', caltrops: '2026-12-04', firebolt: '2026-12-05' }, keys: ['crossbow', 'caltrops', 'firebolt', null, null, null], focus: 'book', building: 'firepot', shown: '2026-12-03', later: { kept: true } }],
    // (Lady Basilia's squire, a Dragic: five of her arts, a cut and a spell — seven arts, and six keys)
    basilia: [[3, 3, 3, 12, 3], { mentor: 'basilia', since: '2026-12-04', title: 'dragic', learned: { mindspeech: '2026-12-04', shadowstep: '2026-12-05', hush: '2026-12-06', readmind: '2026-12-07', grasp: '2026-12-07', lunge: '2026-12-07', firebolt: '2026-12-07' }, keys: ['mindspeech', 'shadowstep', 'hush', 'readmind', 'grasp', 'lunge'], been: ['hall', 'hovel'] }],
    // (Elder Oswin's, a Meric: his arts, what was sorcery — the wizard's now — and the places he has stood in)
    oswin: [[3, 3, 6, 3, 9], { mentor: 'oswin', since: '2026-12-14T08:00:00.000Z', title: 'meric', learned: { mend: '2026-12-14', vines: '2026-12-14', absorb: '2026-12-14', firebolt: '2026-12-14', wild: '2026-12-14', frost: '2026-12-14', push: '2026-12-14' }, keys: ['mend', 'vines', 'absorb', 'wild', 'push', null], focus: 'wand', been: ['grove', 'hovel', 'yard'] }],
  };
  want(same(Object.keys(goods), MASTER_ORDER), `a good training of each master: ${Object.keys(goods)} against ${MASTER_ORDER}`);
  for (const [id, [lv, t]] of Object.entries(goods)) {
    const out = load(`a good training of ${masterWho(id)}`, rankForTotalLevels(lv.reduce((a, b) => a + b, 0)), { training: structuredClone(t), met: { [id]: true } }, { lv });
    n += 1;
    if (!out) continue;
    want(same(out.st.training, t), `${id}: a good training was changed at load: ${JSON.stringify(out.st.training)}`);
    want(S.mentorId() === id && S.titlePath() === t.title && S.focusInHand() === (t.focus ?? null) && S.artToBuild() === (t.building ?? null) && S.stoneShown() === !!t.shown, `${id}: a good training does not read as it was written`);
    want(same(S.placesBeen(), t.been ?? []), `${id}: the places he has stood in read as ${JSON.stringify(S.placesBeen())}`);
    if (id === 'basilia') want(S.artsKnown().length === 7 && S.firstEmptyKey() === null && out.page.includes('data-put-art="firebolt"'), `${id}: seven arts learned and six keys full — the seventh not offered to put on a key`);
    // (the Meric's health is the most, and his coat the best: the glue has him at both on its first step)
    if (id === 'oswin') want(player.maxHp === CONFIG.player.maxHp * CONFIG.paths.health.meric && player.maxHp > CONFIG.player.maxHp && player.armor === CONFIG.paths.armor.meric[P.armorTier(out.st.rank)] && /data-ch-title>Meric</.test(out.page), `${id}: a Meric's health ${player.maxHp} and coat ${player.armor}`);
  }
}

// ---------- a v5 save becomes Sir Warin's squire, whole ----------
// (v5 knew four paths, six arts each on the keys 1–6 in their order — written out here as v5 had them. Its save
// is a v14 save: four virtues. The sorcerer's six are the wizard's now, and his virtue, Influence, grows the
// dragic: so his title is the Dragic's, and then settled by his virtues like any title.)
const V5 = {
  sword: { name: 'Swordsman', title: 'sword', keys: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm'] },
  wizard: { name: 'Wizard', title: 'wizard', keys: ['firebolt', 'frost', 'ward', 'fireball', 'chain', 'starfall'] },
  artificer: { name: 'Artificer', title: 'artificer', keys: ['crossbow', 'caltrops', 'firepot', 'snare', 'springald', 'arbalest'] },
  sorcerer: { name: 'Sorcerer', title: 'dragic', keys: ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest'] },
};
for (const [id, was] of Object.entries(V5)) {
  for (const had of [[0, 1, 3], [0, 1, 2, 3, 4, 5]]) {
    const learned = Object.fromEntries(had.map((i) => [was.keys[i], '2026-12-01']));
    const what = `a v5 ${was.name} of ${had.length} arts`;
    const out = load(what, 'Lord', v5(id, { learned }), { v14: true });
    n += 1;
    if (!out) continue;
    const t = out.st.training;
    want(t?.mentor === 'warin' && t.since === '2026-11-30T10:00:00.000Z' && t.title === was.title && same(t.learned, learned), `${what}: the training is ${JSON.stringify(t)}`);
    want(same(t?.keys, was.keys.map((art, i) => (had.includes(i) ? art : null))), `${what}: the keys are ${JSON.stringify(t?.keys)} — each art not on the key it was on`);
    want(!out.st.history.some((h) => h?.type === 'title' || h?.type === 'mentor' || h?.type === 'lesson'), `${what}: the load wrote ${JSON.stringify(out.st.history.map((h) => h?.type))} in his history`);
    want(out.page.includes('data-ch-mentor>squire of Sir Warin since ') && P.allNumbered().filter((a) => learned[a.id]).length === had.length && P.allNumbered().filter((a) => learned[a.id]).every((a) => new RegExp(`data-art="${a.id}" data-state="learned"`).test(out.page)), `${what}: the page does not show Sir Warin's squire, his arts learned`);
    want(new RegExp(`data-ch-title>${P.PATHS[was.title].name}<`).test(out.page) && out.title.textContent === P.PATHS[was.title].name, `${what}: titled “${out.title.textContent}” under his rank, not ${P.PATHS[was.title].name}`);
    // and Sir Warin, spoken with, is his mentor: the visit — another master is another man's (pupilOf)
    const warin = await talkWith(out.ascent, 'warin');
    const idonea = await talkWith(out.ascent, 'idonea');
    want(warin === 'visit' && idonea === 'pupilOf', `${what}: Sir Warin runs ${warin}, Dame Idonea ${idonea}`);
  }
}
{
  // a v5 sorcerer: his sorcery the wizard's spells (so a spellcaster is his to take up), his title the Dragic's while
  // Influence leads or is level with the strongest — and another virtue's once it has passed
  let out = load('a v5 sorcerer whose Influence leads', 'Squire', v5('sorcerer', { learned: { wild: 'd', push: 'd' } }), { v14: true, lv: [3, 3, 3, 9] });
  n += 1;
  if (out) {
    want(out.st.training?.title === 'dragic' && out.ascent.armor.worn()?.path === 'dragic' && player.armor === CONFIG.paths.armor.dragic[0], `a v5 sorcerer, Influence 9: titled ${out.st.training?.title}, dressed as ${out.ascent.armor.worn()?.path}`);
    want(S.knowsWizardArt() && S.artsKnown().every((a) => a.path === 'wizard') && S.focusInHand() === null && S.setFocus('wand') && S.focusInHand() === 'wand', `a v5 sorcerer's arts are not the wizard's spells: ${S.artsKnown().map((a) => `${a.id} (${a.path})`)}, in hand ${S.focusInHand()}`);
    want(P.nextOf('wizard', out.st.training?.learned)?.id === 'firebolt' && P.nextOf('dragic', out.st.training?.learned)?.id === 'mindspeech', `a v5 sorcerer's next spell is ${P.nextOf('wizard', out.st.training?.learned)?.id}, his first dragic art ${P.nextOf('dragic', out.st.training?.learned)?.id}`);
  }
  out = load('a v5 sorcerer whose Athleticism has caught up', 'Squire', v5('sorcerer', { learned: { wild: 'd' } }), { v14: true, lv: [9, 3, 3, 9] });
  n += 1;
  if (out) want(out.st.training?.title === 'dragic' && !out.st.history.some((h) => h?.type === 'title'), `a v5 sorcerer at a tie: titled ${out.st.training?.title} (a tie keeps the title held: the Dragic's)`);
  out = load('a v5 sorcerer whose Athleticism leads', 'Squire', v5('sorcerer', { learned: { wild: 'd' } }), { v14: true, lv: [9, 3, 3, 3] });
  n += 1;
  if (out) want(out.st.training?.title === 'sword' && !out.st.history.some((h) => h?.type === 'title') && /data-ch-title>Swordsman</.test(out.page), `a v5 sorcerer with Athleticism 9: titled ${out.st.training?.title}`);
  out = load('a v5 wizard with his staff in hand', 'Knight', v5('wizard', { learned: { firebolt: 'd', frost: 'd' }, focus: 'staff' }), { v14: true, lv: [6, 6, 7, 6] });
  n += 1;
  if (out) want(out.st.training?.focus === 'staff' && S.focusInHand() === 'staff' && out.ascent.armor.hand() === 'staff' && /In hand<\/span><b>Staff/.test(out.page), `a v5 wizard's staff: ${JSON.stringify(out.st.training)} / in hand ${out.ascent.armor.hand()}`);
  // (the wizard's arts are twelve now, and his two stand first and third of them: the next he is taught is the second)
  if (out) want(same(out.st.training?.keys, ['firebolt', 'frost', null, null, null, null]) && P.nextOf('wizard', out.st.training?.learned)?.id === 'wild', `a v5 wizard of two spells: keys ${JSON.stringify(out.st.training?.keys)}, his next ${P.nextOf('wizard', out.st.training?.learned)?.id}`);
  // a device waiting at v5's bench waits at Sir Warin's — and the mark leads there
  out = load('a v5 artificer with a device waiting', 'Squire', v5('artificer', { learned: { crossbow: 'x' }, building: 'caltrops' }), { v14: true, introductions: true });
  n += 1;
  if (out) {
    want(S.artToBuild() === 'caltrops' && out.ascent.masters.warin.bench.off === false && out.ascent.masters.warin.bench.label === 'build the Caltrops', `a v5 artificer's device: to build ${S.artToBuild()}, Sir Warin's bench “${out.ascent.masters.warin.bench.label}”`);
    const mark = out.ascent.waymark();
    want(['warin', 'warin-bench'].includes(mark?.id), `a v5 artificer's mark leads to ${mark?.id} (${mark?.label}), not Sir Warin`);
  }
  // a v5 save whose stronger virtue has passed its path takes the title at once — and is not told
  out = load('a v5 wizard whose Athleticism leads', 'Squire', v5('wizard', { learned: { firebolt: 'd' } }), { v14: true, lv: [9, 3, 3, 3] });
  n += 1;
  if (out) want(out.st.training?.title === 'sword' && !out.st.history.some((h) => h?.type === 'title') && /data-ch-title>Swordsman</.test(out.page), `a v5 wizard with Athleticism 9: titled ${out.st.training?.title}`);
  // a v5 path beside a good training: the training stands, the path goes
  out = load('a v5 path beside a good training', 'Squire', { training: training('basilia', { learned: { mindspeech: 'd' }, keys: ['mindspeech', null, null, null, null, null] }), ...v5('sword', { learned: { lunge: 'd' } }) });
  n += 1;
  if (out) want(out.st.training?.mentor === 'basilia' && !out.st.training?.learned.lunge, `a v5 path written over a good training: ${JSON.stringify(out.st.training)}`);
  // (and a v5 path a later hand carried into a save of this build's own version is read the same way)
  out = load('a v5 path in a save of this build', 'Squire', v5('sorcerer', { learned: { wild: 'd', flames: 'd' } }));
  n += 1;
  if (out) want(out.st.training?.mentor === 'warin' && out.st.training?.title === 'dragic' && same(out.st.training?.keys, ['wild', null, 'flames', null, null, null]), `a v5 path in a v15 save: ${JSON.stringify(out.st.training)}`);
}

// ---------- a v5 path that is none of v5's four is no path ----------
for (const [what, path] of [
  ['an id this build does not know', { id: 'swordsman', chosenAt: 'x', learned: {} }],
  ['the id of a kind v5 never had (the dragic’s)', { id: 'dragic', chosenAt: 'x', learned: { mindspeech: 'x' } }],
  ['the id of a kind v5 never had (the meric’s)', { id: 'meric', chosenAt: 'x', learned: { mend: 'x' } }],
  ['a path that is a word', 'sword'],
  ['a path that is a list', ['sword']],
  ['a path that is nothing', null],
  ['a path that is a number', 3],
  ['a path with no id', { learned: { lunge: 'x' } }],
  ['an id that is a number', { id: 1, learned: {} }],
  ['an id that is a thing every table has', { id: 'constructor', learned: {} }],
  ['an id that is __proto__', JSON.parse('{"id":"__proto__","learned":{}}')],
]) {
  const out = load(`v5: ${what}`, 'Squire', { path }, { v14: true });
  n += 1;
  if (!out) continue;
  want(!('training' in out.st) && S.mentorId() === null, `v5, ${what}: he is left with a mentor (${JSON.stringify(out.st.training)})`);
  want(S.canChooseMentor(), `v5, ${what}: a Squire with no mentor cannot choose one`);
}

// ---------- a v5 path of the four, with parts that are not right ----------
{
  let out = load('v5: a device waiting and no table of what is learned', 'Squire', { path: { id: 'artificer', building: 'crossbow' } }, { v14: true });
  n += 1;
  if (out) want(same(out.st.training?.learned, {}) && S.artToBuild() === 'crossbow', `v5, no learned, a Crossbow waiting: ${JSON.stringify(out.st.training)} / to build ${S.artToBuild()}`);
  for (const learned of [null, [], 'lunge', 7]) {
    out = load(`v5: learned ${JSON.stringify(learned)}`, 'Squire', { path: { id: 'sword', chosenAt: 'x', learned } }, { v14: true });
    n += 1;
    if (out) want(S.mentorId() === 'warin' && same(out.st.training?.learned, {}) && same(out.st.training?.keys, NULL6()) && S.artsKnown().length === 0, `v5, learned ${JSON.stringify(learned)}: ${JSON.stringify(out.st.training)}`);
  }
  out = load('v5: a wizard holding a thing that is no spellcaster', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: { firebolt: 'x' }, focus: 'orb' } }, { v14: true });
  n += 1;
  if (out) want((!!out.st.training && !('focus' in out.st.training)) && S.focusInHand() === null && /In hand<\/span><b>(?!undefined)/.test(out.page), `v5, a wizard's orb: ${JSON.stringify(out.st.training)}`);
  out = load('v5: a wizard holding a thing every table has', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: { firebolt: 'x' }, focus: 'toString' } }, { v14: true });
  n += 1;
  if (out) want((!!out.st.training && !('focus' in out.st.training)) && S.focusInHand() === null, `v5, a wizard's toString: ${JSON.stringify(out.st.training)}`);
  out = load('v5: a swordsman with a wand', 'Squire', { path: { id: 'sword', chosenAt: 'x', learned: {}, focus: 'wand' } }, { v14: true });
  n += 1;
  if (out) want((!!out.st.training && !('focus' in out.st.training)), `v5, a swordsman's wand is kept (he knows no spell): ${JSON.stringify(out.st.training)}`);
  out = load('v5: a wizard who put his spellcaster away', 'Squire', { path: { id: 'wizard', chosenAt: 'x', learned: { firebolt: 'x' }, focus: null } }, { v14: true });
  n += 1;
  if (out) want(out.st.training?.focus === null, `v5, a wizard's empty hand (focus: null) is not kept as he left it: ${JSON.stringify(out.st.training)}`);
  // a device waiting is no artificer's alone now: Master Gervase teaches the devices to any squire, and each is built
  // at the squire's own mentor's bench
  out = load('v5: a swordsman with a Crossbow waiting', 'Squire', { path: { id: 'sword', chosenAt: 'x', learned: {}, building: 'crossbow' } }, { v14: true });
  n += 1;
  if (out) want(out.st.training?.building === 'crossbow' && S.artToBuild() === 'crossbow' && out.ascent.masters.warin.bench.off === false, `v5, a swordsman's Crossbow waiting was dropped: ${JSON.stringify(out.st.training)}`);
  for (const building of [42, null, { id: 'crossbow' }, 'nothing']) {
    out = load(`v5: an artificer building ${JSON.stringify(building)}`, 'Squire', { path: { id: 'artificer', chosenAt: 'x', learned: {}, building } }, { v14: true });
    n += 1;
    if (out) want((!!out.st.training && !('building' in out.st.training)) && S.artToBuild() === null, `v5, building ${JSON.stringify(building)}: ${JSON.stringify(out.st.training)}`);
  }
  // only the six the bench makes: an art of another path's own is no device (nor the dragic's, nor the meric's)
  for (const [what, path] of [
    ['a wizard with a spell of his own at the bench', { id: 'wizard', chosenAt: 'x', learned: {}, building: 'firebolt' }],
    ['a wizard with his Spark at the bench', { id: 'wizard', chosenAt: 'x', learned: {}, building: 'spark' }],
    ['a swordsman with his own cut from the air at the bench', { id: 'sword', chosenAt: 'x', learned: {}, building: 'falling' }],
    ['a sorcerer with a spell that was his at the bench', { id: 'sorcerer', chosenAt: 'x', learned: {}, building: 'wild' }],
    ['a wizard with a meric’s art at the bench', { id: 'wizard', chosenAt: 'x', learned: {}, building: 'mend' }],
  ]) {
    out = load(`v5: ${what}`, 'Squire', { path }, { v14: true });
    n += 1;
    if (out) want((!!out.st.training && !('building' in out.st.training)) && S.artToBuild() === null && !/build the |First build/.test(out.page), `v5, ${what}: ${JSON.stringify(out.st.training)} / to build ${S.artToBuild()}`);
  }
  // what is learned is read by truth: a false day is an art not yet his, and its device waits at Sir Warin's bench
  for (const no of [null, false, 0, '']) {
    out = load(`v5: an artificer whose Caltrops reads ${JSON.stringify(no)} in what he has learned`, 'Squire', { path: { id: 'artificer', chosenAt: 'x', learned: { crossbow: 'x', caltrops: no, firepot: no }, building: 'caltrops' } }, { v14: true });
    n += 1;
    const bench = out?.ascent.masters.warin.bench;
    if (out) want(S.artToBuild() === 'caltrops' && bench.off === false && bench.label === 'build the Caltrops', `v5, learned.caltrops ${JSON.stringify(no)}, the Caltrops waiting: to build ${S.artToBuild()}, Sir Warin's bench ${bench.off ? 'shut' : 'open'} (“${bench.label}”)`);
  }
}

// ---------- the Ascension's table, and the introductions ----------
for (const arc of ['done', ['wolves'], null, 5]) {
  const out = load(`arc: ${JSON.stringify(arc)}`, 'Knight', { training: training('warin'), arc });
  n += 1;
  if (out) want(!('arc' in out.st) && S.taskState('wolves') === 'open' && !S.militiaRaised() && !S.isCrowned(), `arc ${JSON.stringify(arc)}: ${JSON.stringify(out.st.arc)}`);
}
{
  const out = load('work and a militia that are not tables', 'Knight', { training: training('warin'), arc: { wolves: true, boar: 'taken', militia: 'yes' } });
  n += 1;
  if (out) want(same(out.st.arc, {}) && S.taskState('wolves') === 'open' && !S.militiaRaised(), `arc of odd parts: ${JSON.stringify(out.st.arc)}`);
}
for (const met of ['warin', ['warin'], 1]) {
  const out = load(`met: ${JSON.stringify(met)}`, 'Squire', { met });
  n += 1;
  if (out) want(!('met' in out.st) && !S.hasMet('warin'), `met ${JSON.stringify(met)}: ${JSON.stringify(out.st.met)}`);
}
{
  // the masters are met as the miller is (each E named as he is met: load() looks at all five)
  let out = load('three masters met, and the miller', 'Squire', { met: { warin: true, idonea: true, basilia: true, miller: true } });
  n += 1;
  if (out) want(['warin', 'idonea', 'basilia'].every((id) => S.hasMet(id)) && !S.hasMet('gervase') && !S.hasMet('oswin') && same(out.st.met, { warin: true, idonea: true, basilia: true, miller: true }), `the masters met: ${JSON.stringify(out.st.met)}`);
  out = load('Elder Oswin met, and no other', 'Squire', { met: { oswin: true } });
  n += 1;
  if (out) want(S.hasMet('oswin') && MASTER_ORDER.filter((id) => S.hasMet(id)).join() === 'oswin', `Elder Oswin met: ${JSON.stringify(out.st.met)}`);
}

// ---------- a good save comes through as it was written ----------
{
  const t = training('idonea', { since: '2026-11-30T10:00:00.000Z', title: 'wizard', learned: { firebolt: '2026-11-30', frost: '2026-12-02' }, keys: ['firebolt', 'frost', null, null, null, null], focus: 'staff' });
  const arc = { wolves: { taken: '2026-12-01', done: '2026-12-02', how: 'wits' }, boar: { taken: '2026-12-04' }, militia: { raised: '2026-12-03' } };
  const met = { idonea: true, miller: true };
  const out = load('a good save', 'Knight', { training: t, arc, met }, { lv: [6, 6, 7, 6, 6] });
  n += 1;
  if (out) {
    want(same(out.st.training, t) && same(out.st.arc, arc) && same(out.st.met, met), `a good save was changed at load: ${JSON.stringify({ training: out.st.training, arc: out.st.arc, met: out.st.met })}`);
    want(S.focusInHand() === 'staff' && S.taskState('wolves') === 'done' && S.taskState('boar') === 'taken' && S.militiaRaised() && S.hasMet('idonea'), 'a good save does not read as it was written');
    want(row(out.page, 'wolves') === 'done: Done — by wits' && /^taken: In hand/.test(row(out.page, 'boar') ?? ''), `a good save's work reads ${row(out.page, 'wolves')} / ${row(out.page, 'boar')}`);
  }
}

// ---------- the militia musters for the village: the horse dealer at Martia is not of it ----------
{
  const need = CONFIG.arc.militia.friends;
  const village = (k) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`householder${i}`, { met: '2026-11-01' }]));
  let out = load('a Knight one neighbor short, who has met the horse dealer', 'Knight', { training: training('warin'), folk: { ...village(need - 1), dealer: { met: '2026-11-20' } } });
  n += 1;
  if (out) {
    want(S.knownFolk() === need - 1 && !S.canRaiseMilitia(), `${need - 1} of the village and the dealer met: ${S.knownFolk()} counted as neighbors, the militia ${S.canRaiseMilitia() ? 'his to raise' : 'not yet his'}`);
    want(out.page.includes(`${need - 1} of ${need} neighbors know you by name`), 'the Character page counts the dealer among his neighbors');
  }
  out = load('a Knight whom enough of the village know', 'Knight', { training: training('warin'), folk: village(need) });
  n += 1;
  if (out) want(S.knownFolk() === need && S.canRaiseMilitia(), `${need} of the village met: ${S.knownFolk()} counted, the militia ${S.canRaiseMilitia() ? 'his to raise' : 'not his'}`);
}

// ---------- the crown is owed to a King, and to no one else — and his mentor holds it ----------
{
  const at = '2026-11-20T12:00:00.000Z';
  const sir = { training: training('warin') };
  let out = load('a Lord whose save still carries the day a crown was earned', 'Lord', { ...sir, coronationAt: at });
  n += 1;
  if (out) want(!S.coronationOwed() && !S.isCrowned() && out.page.includes('At the rank of King'), `a Lord with coronationAt: owed ${S.coronationOwed()}`);
  for (const id of MASTER_ORDER) {
    out = load(`a King of ${masterWho(id)}'s whose ceremony has not been held`, 'King', { training: training(id), coronationAt: at });
    n += 1;
    if (out) want(S.coronationOwed() && !S.isCrowned() && out.page.includes(`Earned — ${masterWho(id)} waits to crown you`), `a King of ${id}'s not yet crowned: owed ${S.coronationOwed()}, the page's crown ${/data-crown><span>[^<]*<\/span><b>([^<]*)/.exec(out.page)?.[1]}`);
  }
  out = load('a King with no mentor, his ceremony not held', 'King', { coronationAt: at });
  n += 1;
  if (out) want(S.coronationOwed() && S.canChooseMentor() && out.page.includes('Earned — choose a mentor first: your mentor will crown you'), `a King with no mentor: owed ${S.coronationOwed()}, the page's crown ${/data-crown><span>[^<]*<\/span><b>([^<]*)/.exec(out.page)?.[1]}`);
  out = load('a King, crowned', 'King', { ...sir, coronationAt: at, arc: { crowned: '2026-11-22' } });
  n += 1;
  if (out) want(!S.coronationOwed() && S.isCrowned() && />Crowned</.test(out.page) && out.page.includes('King, crowned'), `a crowned King: owed ${S.coronationOwed()}, crowned ${S.isCrowned()}`);
  out = load('a King crowned by a save that kept no day of it', 'King', { ...sir, coronationAt: at, arc: { crowned: true } });
  n += 1;
  if (out) want(!S.coronationOwed() && S.isCrowned(), `crowned: true — owed ${S.coronationOwed()}, crowned ${S.isCrowned()}`);
  // the crown is a King's: a Lord's save that says he was crowned does not put it on his head
  out = load('a Lord whose save says he was crowned', 'Lord', { ...sir, coronationAt: at, arc: { crowned: '2026-11-22' } });
  n += 1;
  if (out) want(!S.isCrowned() && !S.coronationOwed() && !out.page.includes('King, crowned') && out.page.includes('At the rank of King'), `a Lord with arc.crowned: crowned ${S.isCrowned()}, the page ${out.page.includes('King, crowned') ? 'crowns him' : 'does not'}`);
  // ...and a crown that is neither a day nor `true` is none (the journal's crown line, panels.js crownText, reads it as a day)
  for (const crowned of [{ toString: null }, 7, '', ['2026-11-22'], false]) {
    out = load(`a King crowned ${JSON.stringify(crowned)}`, 'King', { ...sir, coronationAt: at, arc: { crowned } });
    n += 1;
    if (out) want(!('crowned' in out.st.arc) && !S.isCrowned() && S.coronationOwed(), `arc.crowned ${JSON.stringify(crowned)}: ${JSON.stringify(out.st.arc)}, crowned ${S.isCrowned()}, owed ${S.coronationOwed()}`);
  }
}

// ---------- the work is given one piece at a time, by his mentor: the page says which comes first ----------
{
  const who = masterWho('idonea');
  const hers = training('idonea');
  let out = load('a Lord who has done none of the work', 'Lord', { training: hers, met: { idonea: true } });
  n += 1;
  if (out) want(row(out.page, 'wolves') === `open: ${who} has it to give` && row(out.page, 'boar') === 'open: After the wolves' && row(out.page, 'bandits') === 'open: After the boar', `a Lord's work reads ${work(out.page)}`);
  out = load('a Lord with no mentor', 'Lord', {});
  n += 1;
  if (out) want(row(out.page, 'wolves') === 'open: Your mentor’s to give — choose a mentor first' && row(out.page, 'boar') === 'open: After the wolves', `a Lord with no mentor's work reads ${work(out.page)}`);
  out = load('a Lord with the wolves in hand', 'Lord', { training: hers, arc: { wolves: { taken: '2026-12-01' } } });
  n += 1;
  if (out) want(/^taken: In hand/.test(row(out.page, 'wolves') ?? '') && row(out.page, 'boar') === 'open: After the wolves' && row(out.page, 'bandits') === 'open: After the boar', `a Lord with the wolves in hand reads ${work(out.page)}`);
  out = load('a Lord with the wolves done', 'Lord', { training: hers, arc: { wolves: { taken: '2026-12-01', done: '2026-12-02', how: 'arms' } } });
  n += 1;
  if (out) want(row(out.page, 'wolves') === 'done: Done — by arms' && row(out.page, 'boar') === `open: ${who} has it to give` && row(out.page, 'bandits') === 'open: After the boar', `a Lord with the wolves done reads ${work(out.page)}`);
  out = load('a Squire', 'Squire', { training: hers });
  n += 1;
  if (out) want(row(out.page, 'wolves') === `open: ${who} has it to give` && row(out.page, 'boar') === `closed: Work for a ${CONFIG.arc.boar.rank}` && row(out.page, 'bandits') === `closed: Work for a ${CONFIG.arc.bandits.rank}`, `a Squire's work reads ${work(out.page)}`);
}

// ---------- a save of the build before the fifth virtue: Mindfulness at its first level, and the rank it had ----------
// (load() holds every v14 save to it: version 15, the four virtues as they were, the fifth at level 1 with no XP,
// the rank it came with — which is the rank five virtues give it, every rank standing a level higher. Here: every
// rank, with no mentor and as the squire of each master that build knew — Lady Basilia's titled as that build
// titled him, a Sorcerer —, and each rank's last level before the next.)
{
  const BEFORE = ['warin', 'idonea', 'gervase', 'basilia']; // (Elder Oswin came with the fifth virtue)
  const titleThen = { warin: 'sword', idonea: 'wizard', gervase: 'artificer', basilia: 'sorcerer' };
  const titleNow = { warin: 'sword', idonea: 'wizard', gervase: 'artificer', basilia: 'dragic' };
  const at = '2026-11-20T12:00:00.000Z';
  // (each rank's four virtues level with one another, so that the title held is the rule's to keep)
  const LEVEL = { Peasant: [1, 1, 1, 1], Squire: [3, 3, 3, 3], Knight: [7, 7, 7, 7], Lord: [12, 12, 12, 12], King: [18, 18, 18, 18] };
  for (const rank of Object.keys(LEVEL)) {
    const crown = rank === 'King' ? { coronationAt: at } : {};
    for (const mentor of [null, ...(rank === 'Peasant' ? [] : BEFORE)]) {
      const what = `a v14 ${rank}${mentor ? `, the squire of ${masterWho(mentor)}` : ' with no mentor'}`;
      const out = load(what, rank, { ...crown, ...(mentor ? { training: training(mentor, { title: titleThen[mentor] }) } : {}) }, { v14: true, lv: LEVEL[rank] });
      n += 1;
      if (!out) continue;
      // (his four virtues level with one another, the fifth behind: the title he held stands — a Sorcerer's, which
      // is none now, is chosen anew among the four that lead: his mentor's own, Lady Basilia's dragic)
      if (mentor) want(out.st.training?.title === titleNow[mentor] && !out.st.history.length, `${what}: titled ${out.st.training?.title}, not ${titleNow[mentor]} (the history ${JSON.stringify(out.st.history)})`);
      else want(S.canChooseMentor() === (rank !== 'Peasant'), `${what}: ${S.canChooseMentor() ? 'may' : 'may not'} choose a mentor`);
      want(out.st.coronationAt === (crown.coronationAt ?? null) && S.coronationOwed() === (rank === 'King'), `${what}: his crown — earned ${out.st.coronationAt}, owed ${S.coronationOwed()}`);
    }
  }
  // each rank's last level: the level that would have raised him then raises him now — a level of the fifth virtue
  // as well as any other's (and a Squire so made may choose a mentor, Elder Oswin among them)
  for (const [lv, rank, next] of [[[3, 3, 3, 2], 'Peasant', 'Squire'], [[6, 6, 6, 6], 'Squire', 'Knight'], [[11, 11, 11, 11], 'Knight', 'Lord'], [[18, 17, 17, 17], 'Lord', 'King']]) {
    for (const key of ['wis', 'mnd']) {
      const what = `a v14 ${rank} a level short of ${next} (${lv}), raised by ${S.STAT_NAMES[key]}`;
      const out = load(what, rank, { coronationAt: null }, { v14: true, lv });
      n += 1;
      if (!out) continue;
      S.addXp(key, CONFIG.xpPerLevel * out.st.stats[key].level - 1);
      want(out.st.rank === rank, `${what}: a point short of the level, a ${out.st.rank}`);
      S.addXp(key, 1);
      want(out.st.rank === next && (next !== 'King' || (!!out.st.coronationAt && S.coronationOwed())), `${what}: with the level, a ${out.st.rank}${next === 'King' ? ` (the crown earned ${out.st.coronationAt})` : ''}`);
      if (next === 'Squire') want(S.canChooseMentor() && S.chooseMentor('oswin') && S.titlePath() === (key === 'mnd' ? 'sword' : 'wizard'), `${what}: the new Squire could not choose Elder Oswin, or is titled ${S.titlePath()}`);
    }
  }
}

// ---------- a fifth virtue missing or mangled: a level and its XP, at any version ----------
// (His rank is counted from all five levels at his next deed, and his Mindfulness is read by the meric's arts, the
// title, the page: so what a save holds there that is no level — nothing, a list, an empty table, a word — is put
// right as it is loaded, and what is good of it kept. Elder Oswin's squire, his other four virtues at 3.)
{
  const NONE = Symbol('missing');
  for (const version of [14, 15]) {
    for (const [mnd, then] of [
      [NONE, { level: 1, xp: 0 }], [null, { level: 1, xp: 0 }], [[], { level: 1, xp: 0 }], [{}, { level: 1, xp: 0 }], ['nine', { level: 1, xp: 0 }],
      [{ level: '4', xp: 0 }, { level: 1, xp: 0 }], [{ xp: 50 }, { level: 1, xp: 50 }], [{ level: 3 }, { level: 3, xp: 0 }], [{ level: -2, xp: 0 }, { level: 1, xp: 0 }],
      [{ level: 6, xp: 40 }, { level: 6, xp: 40 }],
    ]) {
      const what = `a v${version} save whose Mindfulness is ${mnd === NONE ? 'missing' : JSON.stringify(mnd)}`;
      const four = oldStats(OLD_LEVELS.Squire);
      const out = load(what, 'Squire', { saveVersion: version, stats: mnd === NONE ? four : { ...four, mnd }, training: training('oswin', { learned: { mend: '2026-12-14' }, keys: ['mend', null, null, null, null, null] }) });
      n += 1;
      if (!out) continue;
      const got = out.st.stats.mnd;
      want(got.level === then.level && got.xp === then.xp, `${what}: loaded as ${JSON.stringify(got)}, not ${JSON.stringify(then)}`);
      // (his title: the Meric's he held while Mindfulness is level with the rest or leads; else the first of the four that lead)
      want(out.st.training?.title === (then.level >= 3 ? 'meric' : 'sword'), `${what}: titled ${out.st.training?.title}`);
      S.addXp('mnd', 10);
      want(out.st.rank === 'Squire' && out.st.stats.mnd.xp === then.xp + 10 && out.st.stats.mnd.level === then.level, `${what}: after a deed of Mindfulness, a ${out.st.rank} with Mindfulness ${JSON.stringify(out.st.stats.mnd)}`);
    }
  }
}

// ---------- the places he has stood in: a list of short words, none twice, forty at most ----------
{
  const forty = Array.from({ length: 40 }, (_, i) => `place-${i}`);
  for (const [what, been, then] of [
    ['a good list', ['hovel', 'hall', 'grove'], ['hovel', 'hall', 'grove']],
    ['a place twice, and things that are no words', ['hovel', 'hovel', '', 7, null, ['yard'], { id: 'hall' }, 'yard'], ['hovel', 'yard']],
    ['a word too long', ['x'.repeat(25), 'grove'], ['grove']],
    ['more than forty', [...forty, 'one-more', 'and-another'], forty],
    ['an empty list', [], undefined],
    ['a word', 'hovel', undefined],
    ['a number', 7, undefined],
    ['a table', { 0: 'hovel', length: 1 }, undefined],
    ['nothing', null, undefined],
  ]) {
    const out = load(`the places he has stood in: ${what}`, 'Lord', { training: training('basilia', { learned: { mindspeech: 'd', shadowstep: 'd' }, keys: ['mindspeech', 'shadowstep', null, null, null, null], been }) }, { lv: [12, 12, 12, 20, 12] });
    n += 1;
    if (!out) continue;
    want(same(out.st.training?.been, then) && !!out.st.training && ('been' in out.st.training) === (then !== undefined) && same(S.placesBeen(), then ?? []), `the places he has stood in, ${what}: ${JSON.stringify(out.st.training?.been)?.slice(0, 100)}`);
    want(same(out.st.training?.learned, { mindspeech: 'd', shadowstep: 'd' }) && out.st.training?.title === 'dragic', `the places he has stood in, ${what}: the rest of his training was changed (${JSON.stringify(out.st.training).slice(0, 160)})`);
    // (and a place is noted after it as after any load: once, while there is room)
    const room = (then?.length ?? 0) < 40;
    want(S.notePlace('new-place') === room && S.placesBeen().includes('new-place') === room && S.notePlace('new-place') === false, `the places he has stood in, ${what}: a new place ${room ? 'could not be noted, or was noted twice' : 'was noted past forty'}`);
  }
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
  const met = { miller: true, warin: true, idonea: true, gervase: true, basilia: true, oswin: true };
  const out = load('a crowned King, in the test world', 'King', { training: training('gervase'), coronationAt: '2026-11-20T12:00:00.000Z', arc: { crowned: '2026-11-22' }, met: { ...met } });
  n += 1;
  if (out) {
    const st = S.getState();
    let said = run('rank lord');
    want(!('crowned' in st.arc) && st.coronationAt === null && !S.isCrowned() && !S.coronationOwed(), `“rank lord” from a crowned King (${said}): ${JSON.stringify(st.arc)}, coronationAt ${st.coronationAt}`);
    // (the rank is set over his FIVE virtues: they add up to the rank's own first level, each of them a level)
    const fiveAddUp = (title) => st.rank === title && S.totalLevels() === CONFIG.ranks.find((r) => r.title === title).totalLevels && VIRTUES.every((k) => Number.isInteger(st.stats[k].level) && st.stats[k].level >= 1) && same(Object.keys(st.stats), VIRTUES);
    want(fiveAddUp('Lord'), `“rank lord” (${said}): a ${st.rank} of ${S.totalLevels()} levels — ${JSON.stringify(st.stats)}`);
    for (const r of CONFIG.ranks) {
      said = run(`rank ${r.title.toLowerCase()}`);
      want(fiveAddUp(r.title), `“rank ${r.title.toLowerCase()}” (${said}): a ${st.rank} of ${S.totalLevels()} levels — ${JSON.stringify(st.stats)}`);
    }
    st.coronationAt = null; // (the walk up the ladder earned the crown: taken back, to see it owed afresh below)
    said = run('rank king');
    want(S.coronationOwed() && S.holdCoronation() && S.isCrowned(), `“rank king” again (${said}): the crown not owed, or not held`);

    said = run('level ath 1');
    want(!('crowned' in st.arc) && !S.isCrowned(), `“level ath 1” from a crowned King (${said}): ${JSON.stringify(st.arc)}`);
    // (a level of the fifth virtue set by hand counts toward his rank like any other's — a King again, his crown
    // owed afresh — and his title follows it: the Meric's, and the Meric's health with it)
    said = run('level mnd 40');
    want(st.stats.mnd.level === 40 && st.rank === 'King' && S.coronationOwed() && S.titlePath() === 'meric' && S.healthShare() === CONFIG.paths.health.meric, `“level mnd 40” (${said}): Mindfulness ${st.stats.mnd.level}, a ${st.rank} (the crown owed ${S.coronationOwed()}), titled ${S.titlePath()}, health ${S.healthShare()}`);
    said = run('reset miller');
    want(!st.met.miller && MASTER_ORDER.every((id) => st.met[id] === true), `“reset miller” (${said}): met ${JSON.stringify(st.met)} — the five masters are to be kept`);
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
  // a place he has stood in under the old id (the dragic's Shadow Step: training.been) is the Foregate's new one,
  // never twice — in a v14 save (four virtues) left at the town, with the smith's work: it comes up v15, Mindfulness
  // at its first level, the rank it had, 'martia' where it said 'hollin', and every piece of the smith's work kept
  const gear = { items: [{ id: 'g1', slot: 'armor', mat: 'bronze', cond: 0.8 }, { id: 'g2', slot: 'sword', mat: 'copper', sharp: 0.5 }], worn: { armor: 'g1', sword: 'g2' } };
  const learned = { mindspeech: 'd', shadowstep: 'd' };
  for (const [what, been, then] of [
    ['the old id alone', ['hollin'], ['martia']],
    ['the old id among others', ['hovel', 'hollin', 'hall'], ['hovel', 'martia', 'hall']],
    ['the old id and the new', ['martia', 'hovel', 'hollin'], ['martia', 'hovel']],
  ]) {
    out = load(`a v14 save left at the town, its places: ${what}`, 'Lord', {
      travel: { at: 'hollin' },
      shop: { owned: ['sword'] },
      chest: { wielded: 'sword', loaves: 0 },
      gear: JSON.parse(JSON.stringify(gear)),
      training: training('basilia', { learned, keys: ['mindspeech', 'shadowstep', null, null, null, null], been }),
    }, { v14: true });
    n += 1;
    if (!out) continue;
    const st = out.st;
    want(st.saveVersion === CONFIG.saveVersion && st.stats.mnd?.level === 1 && st.rank === 'Lord', `a v14 save left at the town (${what}) came up v${st.saveVersion}, Mindfulness ${JSON.stringify(st.stats.mnd)}, a ${st.rank}`);
    want(st.travel?.at === 'martia' && same(st.training?.been, then) && same(S.placesBeen(), then), `a v14 save left at the town (${what}): travel ${JSON.stringify(st.travel)}, places ${JSON.stringify(st.training?.been)} (want ${JSON.stringify(then)})`);
    want(same(st.gear, gear) && same(st.training?.learned, learned) && st.training?.mentor === 'basilia', `a v14 save left at the town (${what}): the smith's work or the training was changed (${JSON.stringify(st.gear)} ${JSON.stringify(st.training)?.slice(0, 120)})`);
  }
}

if (faults.length) {
  console.error(`NOT GOOD (${faults.length}):\n  ${faults.join('\n  ')}`);
  process.exit(1);
}
console.log(`all good: ${n} saves this build did not write (and a few it did) loaded, the glue booted and stepped on each, its keys and title drawn and its Character page drawn`);
process.exit(0);
