// How to Play: the rules of the realm, and the keys — read in the settings
// (Esc). They were the Village Charter, a parchment on a post by the path,
// until the owner had the post taken down (2026-12-02).
// Every number here is read from config.js at render time, so re-tuning the
// game can never leave the rules lying. Only the prose is fixed.
// The section on the city of Martia (2026-12-15) reads the city's districts' data, which are not in the first load:
// its prose and numbers are in ./rulesCity.js, reached only by import() (loadCityRules below; RULINGS R38).
import { release } from '../proving/proving.js';
import { REAL_HERO } from '../player/heroLook.js';
import { WALK_MULT } from '../player/walking.js';
import { hmLabel } from '../state/sleep.js';
import { CONFIG, MASTER_ORDER, masterWho, masterOfPath } from '../state/config.js';
import { hourWords } from '../state/dates.js';
import { MAJORS, CLASSES, PATHS, GEN_ED, genEdCodes } from '../school/catalogue.js';
import { CAMPUSES, RING } from '../school/catalogue.js';
import { TUTORS } from '../school/tutors.js';
import { STAT_NAMES, keysOf } from '../state/state.js';
import { RULES } from '../state/farming.js';
// (the catalogue's PATHS are the roads to a licensed profession; the paths of the arts are named apart)
import { PATHS as ART_PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, ARTS, artsOf, artById, allNumbered, an, inWords } from '../state/paths.js';
import { homeOf } from '../ascent/mentorTalk.js';
// The way through the city that the Roads paragraph names, by the names the city's plan gives it (plan.js
// SITES.strip and SITES.northAvenue `.name`), COPIED: plan.js is the lazy city's, not the first load's (RULINGS R43,
// group LOAD). scripts/bench/rules-city.node.mjs holds this paragraph to the plan's own names.
const CITY_WAY = 'the Strip and North Avenue';

// the ten peaks round the ring, named with what each is: "Highstrand Commons (the Gen Ed & Liberal Arts Campus), …"
function peaksList() {
  const ids = (RING?.length ? RING : Object.keys(CAMPUSES ?? {})).filter((id) => CAMPUSES?.[id]);
  return ids.map((id) => `${CAMPUSES[id].name} (${CAMPUSES[id].plain})`).join(', ');
}

// how much is taught, as a sentence read from the catalogue: "113 majors and 589 classes are taught across the
// peaks, …" (one sentence cannot list them all any more: the counselors do)
function howMuchIsTaught() {
  const open = MAJORS.filter((m) => m.open).length;
  return `${open} majors and ${CLASSES.length} classes are taught across the peaks, and the counselor on each peak knows that peak's majors.`;
}

const FIRE_LINES = {
  embers: 'cold embers',
  small: 'a small flame',
  healthy: 'a healthy fire',
  roaring: 'a roaring blaze',
};

// the color each virtue's deeds wear on the journal's calendar (ui.css .v-ath … .v-mnd), in words
const VIRTUE_COLOR = { ath: 'red', int: 'blue', wis: 'yellow', inf: 'purple', mnd: 'green' };
const virtueColors = () =>
  Object.keys(STAT_NAMES)
    .filter((k) => VIRTUE_COLOR[k])
    .map((k) => `${STAT_NAMES[k]} ${VIRTUE_COLOR[k]}`)
    .join(', ');

// streak ranges recomputed from the tier table
function fireRows() {
  const tiers = [...CONFIG.campfireTiers].sort((a, b) => a.minStreak - b.minStreak);
  return tiers
    .map((t, i) => {
      const next = tiers[i + 1];
      const range = !next
        ? `${t.minStreak}+ days`
        : t.minStreak === next.minStreak - 1
          ? `${t.minStreak} day${t.minStreak === 1 ? '' : 's'}`
          : `${t.minStreak}–${next.minStreak - 1} days`;
      return `<div class="kv"><span>${range}</span><span class="v">${FIRE_LINES[t.name] ?? t.name}</span></div>`;
    })
    .join('');
}

// The Five Masters and the Ascension (The Four Masters; five since The Five Virtues, 2026-12-14): whom a
// Squire chooses, what each master teaches (his own kind only: One Kind Each), how the arts and the title
// grow, a wizard's two ways of casting (the spellcaster, or the bare hand at any rank: CONFIG.paths.hands),
// the minds the dragic's arts weigh against his whole XP (CONFIG.minds; each art's own `under`), the meric's
// outfit and health (CONFIG.paths.armor / .health), and what his mentor has for him. Where each master
// trains is told as the masters' own words tell it (mentorTalk.js homeOf) — never the workshop under Master
// Gervase's glade: that is shown only to his own squire, at the stone (src/ascent/voices/gervase.js).
// What each master teaches, in a word (One Kind Each) — the Character page's own words (character.js KIND) —
// and its arts as they are counted: "six cuts", "eleven arts of dark magic".
const KIND_WORD = { sword: 'swordplay', wizard: 'spells', artificer: 'devices', dragic: 'dark magic', meric: 'healing and growing' };
const KIND_ARTS = { sword: 'cuts', wizard: 'spells', artificer: 'devices', dragic: 'arts of dark magic', meric: 'arts of healing and growing' };
// "A", "A and B", "A, B and C" — or, with `or`, "A, B or C"
const listOf = (names, and = 'and') => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names.at(-1)}`);
const pct = (k) => `${Math.round(k * 100)}%`;
const count = (n) => Math.round(n).toLocaleString('en-US');
// a share of his XP, as an art's own line says it (paths.js: "half", "four fifths") — any other, in a hundred
const SHARE_WORDS = { 0.25: 'a quarter', 0.5: 'half', 0.75: 'three quarters', 0.8: 'four fifths' };
const shareOf = (x) => SHARE_WORDS[x] ?? pct(x);
// whose mind is how strong (CONFIG.minds), for the few the rules name
const MIND_OF = { rat: 'a rat’s', wolf: 'a wolf’s', bandit: 'a bandit’s', boar: 'the great boar’s', chief: 'the bandits’ chief’s' };

// the levels a kind's arts come at, told by its ends: the kinds do not share one set of levels (the wizard's
// twelve and the dragic's eleven come closer together than the others' six)
function levelSpan() {
  const firsts = [...new Set(PATH_ORDER.map((id) => artsOf(id)[0].level))];
  const lasts = [...new Set(PATH_ORDER.map((id) => artsOf(id).at(-1).level))];
  if (firsts.length === 1 && lasts.length === 1) return `a kind’s first art at level ${firsts[0]}, its last at level ${lasts[0]}`;
  return `the first of them at level ${Math.min(...firsts)}, the last at level ${Math.max(...lasts)}`;
}

// The dragic's weighing of minds, read from the arts' own rows and CONFIG.minds: which arts work only on a
// mind with less than what share of HIS whole XP (state.js totalXp), and how strong a few minds are.
function mindsWords() {
  const weigh = ARTS.filter((a) => a.does.some((d) => typeof d.under === 'number'));
  if (!weigh.length) return '';
  const under = (a) => a.does.find((d) => typeof d.under === 'number').under;
  const shares = [...new Set(weigh.map(under))].sort((x, y) => x - y);
  const rule = shares
    .map((u, i) => {
      const names = weigh.filter((a) => under(a) === u).map((a) => a.name);
      return i === 0 ? `${listOf(names)} work${names.length === 1 ? 's' : ''} only on a mind with less than ${shareOf(u)} of your XP` : `${listOf(names)} on one with less than ${shareOf(u)}`;
    })
    .join('; ');
  const minds = Object.keys(MIND_OF).filter((k) => Number.isFinite(CONFIG.minds?.[k]));
  const strengths = minds.map((k, i) => `${MIND_OF[k]}${i === 0 ? ' is' : ''} ${count(CONFIG.minds[k])}`).join(', ');
  const kinds = listOf([...new Set(weigh.map((a) => `the ${ART_PATHS[a.path].name.toLowerCase()}’s`))]);
  const read = artById('readmind');
  return `<p class="muted" data-rules-minds><b>Minds.</b> Some of ${kinds} arts work on a mind, and a mind has a strength of its
      own, counted in XP${strengths ? `: ${strengths}` : ''}. Yours is every point of XP you have ever earned,
      all ${inWords(Object.keys(STAT_NAMES).length)} virtues together — the Character page (Esc) gives the number. ${rule}.${
        read ? ` ${read.name} shows how a creature stands beside you before you try.` : ''
      } A neighbor’s mind, or a master’s, can be heard and spoken to, but never taken.</p>`;
}

function pathsSection() {
  const P = CONFIG.paths;
  const A = CONFIG.arc;
  const virtue = (id) => STAT_NAMES[ART_PATHS[id].virtue];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const art = (id) => artById(id).name;
  const lower = (id) => ART_PATHS[id].name.toLowerCase();
  const masterRows = MASTER_ORDER.map((id) => {
    const path = CONFIG.masters[id].path;
    return `<div class="kv" data-rules-master="${id}"><span>${masterWho(id)} <i>(${an(ART_PATHS[path].name)}, of ${virtue(path)})</i></span><span class="v">${cap(homeOf(id))} · teaches ${KIND_WORD[path]} only</span></div>`;
  }).join('');
  // each title's outfit by rank — and its health, where a title's is more than a man's own (the meric's)
  const outfitRows = PATH_ORDER.map((id) => {
    const share = P.health?.[id] ?? 1;
    const health = share > 1 ? ` Health ${count(CONFIG.player.maxHp * share)}, where every other title has ${CONFIG.player.maxHp}.` : '';
    return `<div class="kv" data-rules-outfit="${id}"><span>The ${ART_PATHS[id].name} <i>(${virtue(id)})</i></span><span class="v">${ART_PATHS[id].line} Outfit turns aside ${P.armor[id].map(pct).join(' / ')} of a blow.${health}</span></div>`;
  }).join('');
  // whose outfit is the best, and whose is next — said only while it is so at every rank
  const ranked = [...PATH_ORDER].sort((a, b) => P.armor[b].at(-1) - P.armor[a].at(-1));
  const holds = (hi, lo) => P.armor[hi].every((k, tier) => k > P.armor[lo][tier]);
  const best = ranked.slice(1).every((id) => holds(ranked[0], id)) ? ranked[0] : null;
  const next = best && ranked.slice(2).every((id) => holds(ranked[1], id)) ? ranked[1] : null;
  const bestWords = !best ? '' : ` The ${lower(best)}’s is the best at every rank${next ? `, and the ${lower(next)}’s is next` : ''}.`;
  // what each master teaches, counted from the table: "Sir Warin the swordsman’s six cuts, …". (This clause, and
  // the one sentence below on what grows with his rank — "Cuts are the weapon in your hand … Every other kind …" —
  // are also read by scripts/bench/rules.node.mjs, which holds them to arts.js: keep their shape.)
  const taught = listOf(PATH_ORDER.map((id) => `${masterWho(masterOfPath(id))} the ${lower(id)}’s ${inWords(artsOf(id).length)} ${KIND_ARTS[id]}`));
  const titles = PATH_ORDER.map((id) => ART_PATHS[id].name);
  const foci = FOCUS_ORDER.map((id) => FOCI[id].name.toLowerCase());
  // the arts that last a while, and are ended by their own key (`cast.again`)
  const lasting = allNumbered().filter((a) => a.cast.again).map((a) => a.name);
  // the kinds that want nothing in the hand: not the swordsman's (a weapon), the wizard's (a spellcaster, or
  // a bare hand) nor the artificer's (the device itself)
  const handless = PATH_ORDER.filter((id) => !['sword', 'wizard', 'artificer'].includes(id));
  const work = [
    ['wolves', 'The wolves in the Brackenwood', 'three old watch fires, lit'],
    ['boar', 'The great boar by the east road', 'an old wolf pit, covered'],
    ['bandits', `The bandits’ camp short of ${CONFIG.realm.city}`, 'a parley at either of their toll posts'],
  ]
    .map(([id, name, wits]) => `<div class="kv"><span>${name}</span><span class="v">work for a ${A[id].rank} · ${A[id].pay} coins · the wise way (Wisdom ${A[id].wits}): ${wits}</span></div>`)
    .join('');
  return `<div class="sheet-section" data-rules-paths>
      <h2>The ${cap(inWords(MASTER_ORDER.length))} Masters</h2>
      <p class="muted">${cap(inWords(MASTER_ORDER.length))} masters live in the Brackenwood around the village, each at
      their own place, and you will find each of them there at any hour. At the rank of ${P.minRank} you choose ONE of
      them as your mentor: once, and for good — your mentor is yours for the whole game. Before then they will talk
      with you, but take no squire. (A man past ${P.minRank} with no mentor yet may choose too.)</p>
      ${masterRows}
      <p class="muted" style="margin-top:8px">Each master teaches ONLY their own kind of art — ${taught},
      ${allNumbered().length} in all — and each will teach it to any squire, theirs or another master’s. So you can still
      mix the kinds: go to each master for theirs. Each art is taught once its OWN virtue reaches its level
      (${levelSpan()}; the Character page gives every art’s), and each kind’s arts come in their order. Every level of an art’s virtue past the first makes that art strike
      ${Math.round(P.powerPerLevel * 100)}% harder. Nothing raises a virtue but real deeds, so every art you learn is
      one you have earned.</p>
      <p class="muted">Your title — ${listOf(titles, 'or')} — follows your strongest
      virtue (the one at the highest level), and so does your outfit. Both change when another virtue passes it; a
      tie keeps the title you hold.</p>
      ${outfitRows}
      <p class="muted" style="margin-top:8px">The three figures are a Squire’s outfit, a Knight’s and a Lord’s: it grows
      heavier with your rank.${bestWords}</p>
      <p class="muted">Keys 1 to 6 carry any ${inWords(keysOf().length)} of the arts you have learned, from any kind. A new art goes on
      the first empty key; on the Character page (Esc) you can put any art you know on any key, or clear one. Two arts
      need no key: the ${art('spark')} (F with a spellcaster in hand, once you know a spell) and the
      ${art('falling')} (F in the air, once you know the ${art('rising')}).${
        lasting.length ? ` An art that lasts a while — ${listOf(lasting)} — is ended sooner by pressing its own key again.` : ''
      }</p>
      <p class="muted">Cuts are the weapon in your hand plus your training (+${P.edge.Squire} as a Squire,
      +${P.edge.Knight} as a Knight, +${P.edge.Lord} as a Lord), so better steel always tells — and once you have a
      mentor, your plain swing carries that training too. Every other kind of art grows with your rank instead. Any spell
      can be cast two ways: through a ${foci[0]} (quick), a ${foci[1]} (thrifty) or a ${foci[2]} (strongest) —
      ${masterWho(masterOfPath('wizard'))} puts the ${foci[0]} in your hand with your first spell, and from then on X takes up your
      spellcaster — or from a bare hand, at any rank: it lands at ${pct(P.hands.power)} of its power, and is ready again in
      ${pct(P.hands.cooldown)} of the time.${
        handless.length ? ` ${cap(listOf(handless.map((id, i) => (i === 0 ? `the ${lower(id)}’s arts` : `the ${lower(id)}’s`))))} need nothing in your hand.` : ''
      } A device is
      taught by ${masterWho(masterOfPath('artificer'))}, then built at your mentor’s bench before it is yours — one at a time. Arts cost stamina, like any blow;
      none is ever for sale.</p>
      ${mindsWords()}
      <h2 style="margin-top:14px">The Ascension</h2>
      <p class="muted">Your mentor also has work for those who rise — out along the east road, where the mark leads.
      Each can be ended by arms, or by wits if your Wisdom is high enough, for the same pay. It pays coins and a
      line in your deeds — never XP: virtue is earned only by real deeds.</p>
      ${work}
      <div class="kv"><span>The ${CONFIG.realm.village} militia</span><span class="v">raised by your mentor for a ${A.militia.rank} whom ${A.militia.friends} neighbors know by name · up to ${A.militia.max} stand with you at the bandits’ camp</span></div>
      <div class="kv"><span>The Coronation</span><span class="v">earned the moment you reach King · held by your mentor, at their own place, when you are ready (a King with no mentor chooses one first) · the crown is yours to wear</span></div>
      <p class="muted" style="margin-top:8px">Walk away from a fight and it is whole again when you come back; fall, and you wake at home
      having lost nothing but your pride. Your character, your outfit, your keys and every art are on the Character tab (Esc).</p>
    </div>`;
}

// THE CITY OF MARTIA's section. Its prose and its numbers live in ./rulesCity.js, which reads the districts' data
// (the city's lazy chunk), so none of it is in the first load. The first drawing shows the section's heading and a
// line while the module is fetched; when it lands, each such placeholder in the page is drawn in full (settings.js
// writes the rules into its panel at once, so the placeholder is in the page by then). Every drawing after that
// draws the section at once, its numbers read anew.
let cityRules = null; // the module, once here
let cityAsk = null;
export function loadCityRules() {
  cityAsk ??= import('./rulesCity.js').then(
    (m) => {
      cityRules = m;
      if (typeof document === 'undefined' || !document.querySelectorAll) return;
      for (const el of document.querySelectorAll('[data-rules-city="waiting"]')) el.outerHTML = m.cityRulesHtml();
    },
    (e) => {
      cityAsk = null; // asked again at the next drawing
      console.warn('How to Play: the section on the city could not be fetched.', e);
    }
  );
  return cityAsk;
}
function citySection() {
  if (cityRules) return cityRules.cityRulesHtml();
  loadCityRules();
  return `<div class="sheet-section" data-rules-city="waiting">
      <h2>The City of ${CONFIG.realm.city}</h2>
      <p class="muted">The city at the east road&#8217;s end, for knights and artificers: a moment while its page is fetched.</p>
    </div>`;
}

// The keys, one row each
export function keysHtml() {
  const ST = CONFIG.stamina;
  return [
    ['W A S D', 'walk'],
    ...(REAL_HERO ? [['R', 'switch between walking and jogging'], ['H', 'take off or put on your hood']] : []),
    ['Shift', 'sprint'],
    ['Space', 'jump — costs no stamina'],
    ['C (held)', 'crouch'],
    ['double-tap a direction', `dodge-roll (${ST.dodgeCost} stamina)`],
    ['left click or F', `swing your weapon (${ST.attackCost} stamina) — with a spellcaster in hand, cast a ${artById('spark').name}; in the air, once you know the ${artById('rising').name}, the ${artById('falling').name}`],
    ['1 to 6', `the ${inWords(keysOf().length)} arts you carry — any you have learned, set on the Character page (Esc); each costs stamina, then rests a while (an art that lasts is ended by its own key)`],
    ['X', `once you know a spell, your spellcaster: ${FOCUS_ORDER.map((id) => FOCI[id].name.toLowerCase()).join(', ')}, then your weapon again — with no spellcaster in hand, a spell is thrown from your bare hand`],
    ['mouse &amp; wheel', 'turn the camera and zoom — a touchpad swipe and pinch do the same'],
    ['← → ↑ ↓', 'no mouse? the arrows turn the camera and tilt it'],
    ['− and =', 'zoom the camera out and in'],
    ['E', 'the one action key — whatever is nearest responds'],
    ['on horseback', `W A S D ride where you look · Shift gallops · C (held) walks her · E gets you down`],
    ['M', `the map of ${CONFIG.realm.kingdom}, with ${CONFIG.realm.village} on it — and the roads out of it; inside ${CONFIG.realm.city}, the city’s streets; at the university, the peaks too`],
    ['Q · hold V', 'in class: ask your professor a question — typed, or spoken while V is held'],
    ['N · B', 'in class: your notebook · the board, written out'],
    ['Esc', 'these settings, your Character page and your Journal (your deeds, your sleep plan, your vow) — or close whatever is open'],
  ]
    .map(([k, v]) => `<div class="kv"><span><b>${k}</b></span><span class="v">${v}</span></div>`)
    .join('');
}

// The rules of the realm, as sections of the settings' How to Play fold
export function rulesHtml() {
  const R = CONFIG.rewards;
  const ST = CONFIG.stamina;
  const SL = CONFIG.sleep;
  const king = CONFIG.ranks[CONFIG.ranks.length - 1];

  // the virtues, each with the real deeds that train it (paths.js: what its path "grows with") and the arts it grows
  const virtueKeys = Object.keys(STAT_NAMES);
  const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const virtueRows = virtueKeys
    .map((k) => {
      const id = PATH_ORDER.find((p) => ART_PATHS[p].virtue === k);
      // ("It grows with Mindfulness: making your bed, meditating, …" — the deeds are what follows the colon)
      const deeds = id ? ART_PATHS[id].grows.replace(/^[^:]*:\s*/, '').replace(/\.$/, '') : '';
      return `<div class="kv" data-rules-virtue="${k}"><span>${STAT_NAMES[k]}</span><span class="v">${deeds}${id ? ` · grows the ${ART_PATHS[id].name}’s arts` : ''}</span></div>`;
    })
    .join('');

  const rankRows = CONFIG.ranks
    .map(
      (r, i) =>
        `<div class="kv"><span>${r.title}</span><span class="v">${
          i === 0 ? 'where everyone starts' : `${r.totalLevels} virtue levels`
        }</span></div>`
    )
    .join('');


  // the neighbours: twenty-six houses, and the folk who are at home in them (src/folk/)
  const folkSection = CONFIG.folk?.flaxwife
    ? `<div class="sheet-section">
        <h2>Your Neighbors</h2>
        <p class="muted">Twenty-six houses stand around the green and along the lanes, and someone lives
        in every one. At the flax garth, where dyed yarn hangs under the eaves, a woman sits sewing at her
        door. Come near and she will talk to you and ask your name — the only one in the village who will
        (you can change it later, under Esc → Character → Chronicle, where you can also change how tall and how old your character
        is; to everyone else, you tell it yourself).
        At the clerk&#8217;s house on the north hill his wife,
        ${CONFIG.folk.clerkwife?.name ?? 'the clerk’s wife'}, shells peas on the bench by the rose. She keeps the
        household&#8217;s money, and will notch what came in, went out or was put into savings today on her
        tally stick — which goes straight into the clerk&#8217;s day book. When either woman is inside, knock —
        E at her door — and she will come (though once the clerk&#8217;s wife is asleep, from
        ${hourWords(CONFIG.folk.clerkwife?.sleeps ?? 22)} until ${hourWords(CONFIG.folk.clerkwife?.up ?? 6.5)}, no knock wakes her). They are friends, not quests: talking earns no XP and no coins.</p>
        <p class="muted">The woman of the flax garth asks after the deeds in your journal. Visit her and she
        may mention a deed of yours that slipped — gently, once a day — and she is glad when one that slipped
        finally gets done.</p>
        ${CONFIG.folk.farmer ? `<p class="muted">By the wheat field&#8217;s gate stands the farmhouse, and the field is
        ${CONFIG.folk.farmer.name} the farmer&#8217;s. By day he leans on his fence or works about his yard; in the
        evening he sits on the bench by his door; at night a knock brings him to it. He is the one who gives work on the
        field, teaches it and pays for it — see The Wheat Field below. Talking with him earns nothing in itself.</p>` : ''}
        ${CONFIG.voices ? `<p class="muted">These three friends —
        ${CONFIG.folk.flaxwife.name}, ${CONFIG.folk.clerkwife?.name ?? 'the clerk’s wife'} and
        ${CONFIG.folk.farmer?.name ?? 'the farmer'} — will talk about anything: on a visit, choose
        &#8220;Talk about something else&#8230;&#8221; and type what you like. They know how your day is going,
        and they remember what you told them before. Leave the box empty to stop. At most
        ${CONFIG.voices.perDay} replies a day, all three together, and still no XP or coins.</p>` : ''}
        <p class="muted">Most of the rest of the village lives in the other houses: the reeve and
        the alewife, the potter and the wright (a woodworker), a ploughman, a dairymaid, a baker, a shepherd, a
        collier (a charcoal burner) up at the edge of the woods, and more. By day each is out working around
        their yard; in the evening they relax by the door; at night they are inside, and a knock only gets an
        answer through the door. Greet one — E — and they will tell you who they are. After that, ask what they
        are doing, what the village news is, and the one question each of them answers in their own way: they
        see how your day is going and say so plainly. It earns no XP and no coins; a village is just people who
        know each other&#8217;s names.</p>
        ${CONFIG.speech ? `<p class="muted">Everyone you talk with speaks aloud — your neighbors, the miller, the
        masters, the professors and counselors at Highstrand — each in a voice of their own, and the speech box shows
        what they say as subtitles. Once a line has been said the talk moves on by itself; press E, Enter or Space to
        move on sooner. Under Voices in Settings, you can hear a sample, change the volume, switch to subtitles only,
        or have each line wait for E.</p>` : ''}
      </div>`
    : '';

  // what he owns: the peg rack and the chest (the peddler's cart that sold them is gone, 2026-12-12)
  const marketSection = CONFIG.chest
    ? `<div class="sheet-section">
        <h2>Your Things</h2>
        <p class="muted">Your weapons hang on the peg rack by your door (E): carry one and choose which,
        or hang them all up and walk around empty-handed. The chest by your cot is your larder — it holds
        up to ${CONFIG.chest.larderCap} loaves, and a loaf eaten there heals every wound. Virtue is never
        for sale, at any price: no XP, no streak and no stamina can be bought.</p>
      </div>`
    : '';

  // likewise the field: drawn only while there is a farm in the config
  const FM = CONFIG.farm;
  const farmSection = FM
    ? `<div class="sheet-section">
        <h2>The Wheat Field</h2>
        <p class="muted">Past the granary to the north-east, at the end of a cart track and behind a
        rail fence, lies ${CONFIG.folk.farmer?.name ?? 'the farmer'}&#8217;s wheat field, with his farmhouse at its gate.
        Honest work on it is paid in coins — but it is his field, and you work it as his hand. Ask him for work
        (E at him; at night, knock at the farmhouse) and he takes you on.</p>
        <p class="muted" style="margin-top:8px">One job a day, each in its turn — till, sow, weed, reap — and a job
        means all ${FM.rows} ridges (the raised rows of the field). Press E at a ridge and you walk to one end of it and
        work your way along to the other; step away to stop, and what is done stays done. The crop only grows on the
        days you show up; a missed day costs nothing but the day.</p>
        <p class="muted" style="margin-top:8px"><b>He teaches you first.</b> Before you touch a job he shows you one
        rule of it — why it is so, and how to tell: never plough wet ground, cover the seed the day it is sown, bite a
        grain to know if it is ripe. One new rule each time a job comes round, ${RULES.length} in all, and every one
        of them is how wheat is really farmed. Ask him to teach any of them again, as often as you like.</p>
        <p class="muted" style="margin-top:8px"><b>Then the thinking is yours.</b> Before each job is begun you look
        the field over — the feel of the soil, the sky, the weeds, the grain between your teeth — and say what you will
        do. The signs change from day to day, so the answer has to be read off them: some days the right call is to
        leave the field alone (and that day is paid like any other).</p>
        <p class="muted" style="margin-top:8px"><b>Mistakes.</b> Break a rule he has taught you and he puts it right
        and warns you — once. Break the <i>same</i> rule again and you are turned off his field; after
        ${FM.firedDays} days he will take you back if you ask, but his warnings stand. He never holds you to a thing
        he has not taught you.</p>
        <p class="muted" style="margin-top:8px">The plough left outside the gate tills faster than the hoe.
        Press E at its handles to take hold, and you push it ahead of you: W pushes it forward, A and D turn it, S pulls
        it back. Wheel it in through the gate, and E at a ridge ploughs it from end to end. C sets the plough down where it
        stands. The same job and the same pay — it just takes less of your day.</p>
        <div class="kv"><span>a day&#8217;s tilling, sowing or weeding (or a day rightly left alone)</span><span class="v">${FM.wage} coins</span></div>
        <div class="kv"><span>bringing in the wheat</span><span class="v">${FM.harvestPay} coins</span></div>
        <div class="kv"><span>or, for a share of the crop: nothing by the day, and at harvest</span><span class="v">${FM.share.full} coins, less ${FM.share.perSlip} a mistake</span></div>
        <p class="muted" style="margin-top:8px">Wage or share is struck with him before a crop&#8217;s first furrow
        (&#8220;About my pay&#8230;&#8221;): the wage is safe; the share pays the hand who knows his work. Either way
        the field fills your purse but never trains a virtue: those are earned only out in the real world.</p>
      </div>`
    : '';

  return `
    <div class="sheet-section">
      <p class="quest-text" style="text-align:center">Real life levels you up;
      the game is where you feel it.</p>
      <p class="muted">Deeds are done out in the real world — lifting, learning, building, saving —
      and logged in your journal in your own words. Nothing is checked. The realm trusts
      your word, and is worth exactly what your word is worth.</p>
    </div>
    <div class="sheet-section">
      <h2>The Law of the Land</h2>
      <p class="muted">You keep a journal: press <b>Esc</b> and open the <i>Journal</i> tab, beside Settings and
      Character. It has three pages: <i>Deeds</i>, <i>Sleep</i> and <i>The Vow</i>. Write a quest on the Deeds page
      in your own words. Do the real deed under the
      real sky, then mark it complete, and the reward goes to the virtue it trained — from the village, the
      road, ${CONFIG.realm.city} or the university alike.
      A deed that truly trained more than one virtue can name each of them: its XP is split evenly between
      them, so naming more never pays more. The game never makes up tasks for you.</p>
      <p class="muted">The daily deeds live on the journal&#8217;s <i>calendar</i>: today and the
      ${CONFIG.quests.calendarDays - 1} days after it, laid out like Google Calendar. Click a time (or
      drag down over the time it takes), write the deed and where you will do it — the place is written
      under the deed, in the same box. Every deed starts on a quarter hour and lasts ${CONFIG.quests.quarter}
      minutes to ${CONFIG.quests.maxMinutes / 60} hours; drag a box to move it, or drag its bottom edge to
      make it longer or shorter. Plan the whole week: <i>Week</i> shows all seven days side by side, a deed&#8217;s
      <i>Also on</i> days set it on several days at once (or every weekday), and its <i>Day</i> moves it to another
      day. It pays <b>${CONFIG.rewards.daily.xpPer15} XP for every 15 minutes</b> it is
      set for. Each box is the
      color of the virtue it trains: <b>${virtueColors()}</b> (a deed with two virtues shows the second as a stripe down its edge). The
      Sage names the virtue as the deed is set (he is asked only while a judgment costs
      under ${CONFIG.sage.maxCents}¢); otherwise you name it. Open a deed to change its time or length,
      change its virtue, take it down, send it to Google Calendar, or — on its day — mark it done.
      A deed set for a later day comes onto today&#8217;s page when that day arrives.</p>
      <p class="muted"><b>A deed&#8217;s time.</b> ${CONFIG.lock.ahead} minutes before a deed starts, and
      again as it starts, the game reminds you (and so does your phone or computer, if you allow
      reminders in your journal — while the game is open in a tab). While its time runs and it isn&#8217;t done,
      the game is locked: a sheet covers it with the deed and a line to get you going (written for that deed
      by the AI when it can be reached). Choose <b>Open Journal</b> to check your plans or schedule other deeds
      while the game waits. Mark the deed done to play on, or wait until its time is over. The one
      place the lock never reaches is <i>Highstrand University</i> — studying there is the point of it.
      To make up for the time the game waits, stamina is doubled: ${CONFIG.stamina.baseCap} a day, ${CONFIG.stamina.questCap}
      once the day&#8217;s first deed is done.</p>
      <p class="muted">A day’s deeds may take up to ${CONFIG.quests.dayMinutes / 60} hours altogether.
      A deed with no length counts as an hour. Each is done
      and paid on its own. The first one you finish claims the day — it feeds the fire and refills your
      stamina; the rest pay their XP and coins and nothing more. The journal says how much of the
      ${CONFIG.quests.dayMinutes / 60} hours is left, and refuses a deed that would run past it.</p>
      <p class="muted">A deed left undone doesn&#8217;t vanish overnight: the next morning it waits
      at the top of the Deeds page under <i>Left Undone</i>. Carry it over to today, make it smaller (a first
      step you could start in two minutes), or let it go — none of these costs anything. Say why it
      didn&#8217;t happen, if you like, and the journal shows what most often stops you.</p>
      <p class="muted">A deed carried over, or made smaller, comes back without an hour and asks for one
      right away: a set hour and place make a deed far more likely to get done.</p>
      <p class="muted">The Chronicle (Esc → Character) keeps <i>The Pattern</i> of your last thirty days: how many deeds
      were done compared with those left undone, whether setting them at an hour helps you, which virtues
      your deeds trained and which they missed, and why the rest slipped.</p>
    </div>
    <div class="sheet-section">
      <h2>Rewards of the Realm</h2>
      <div class="kv"><span>Daily Quest</span><span class="v">+${R.daily.xpPer15} XP for every 15 minutes it is set for · +${R.daily.coins} coins each · the day&#8217;s first refills stamina (even from bed, when spent) and feeds the fire</span></div>
      <div class="kv"><span>Weekly Bounty</span><span class="v">+${R.weekly.xp} XP · +${R.weekly.coins} coins · resets Monday</span></div>
      <div class="kv"><span>Monthly Campaign</span><span class="v">+${R.monthly.xp} XP · +${R.monthly.coins} coins · resets the 1st</span></div>
      <div class="kv"><span>The Epic Quest</span><span class="v">the year&#8217;s great work, tracked by you</span></div>
    </div>
    <div class="sheet-section">
      <h2>The ${capital(inWords(virtueKeys.length))} Virtues</h2>
      <p class="muted">${listOf(virtueKeys.map((k) => STAT_NAMES[k]))} — each starts at level 1, and the next
      level always costs ${CONFIG.xpPerLevel} × your current level in XP. Each is trained by its own kind of real
      deed, and each grows its own kind of art:</p>
      ${virtueRows}
      <p class="muted" style="margin-top:8px">Your rank comes from the total of all ${inWords(virtueKeys.length)}, and the
      Coronation comes the moment the crown is earned:</p>
      ${rankRows}
      <p class="muted">${king.title} at ${king.totalLevels} levels is the Coronation itself —
      not given, not scheduled. Earned.</p>
    </div>
    <div class="sheet-section">
      <h2>The Streak &amp; the Fire</h2>
      <p class="muted">The first daily deed you finish claims the day — one is enough, and more
      add nothing to the streak. Miss a full day and the fire
      dies overnight — the streak goes back to zero. Until today&#8217;s deed is done the flame
      burns low and flickers, a living reminder; it grows the moment the deed is logged.
      Stand still beside it for ${CONFIG.player.sitDelay} seconds and you sit down to warm your
      hands; any step gets you up again.</p>
      ${fireRows()}
    </div>
    <div class="sheet-section">
      <h2>Stamina</h2>
      <p class="muted">A daily pool used by arms and legs alike — every step uses a little, a sprint
      more; only a jump is free. The cap is ${ST.baseCap}; complete the day&#8217;s first daily deed and the
      pool refills, with the cap raised to ${ST.questCap} for the rest of the day. Use it all up and your day
      is done: your legs carry you home to your cot, and you can play again tomorrow. From your
      bed your journal, the Chronicle and the Exchequer stay open — and if today&#8217;s deed isn&#8217;t done
      yet, finish it there: the pool refills and you&#8217;re up again.</p>
      <div class="kv"><span>a swing of the stick</span><span class="v">${ST.attackCost} stamina</span></div>
      <div class="kv"><span>a dodge-roll</span><span class="v">${ST.dodgeCost} stamina</span></div>
      <div class="kv"><span>walking</span><span class="v">${REAL_HERO ? (ST.walkDrain * WALK_MULT).toFixed(3) : ST.walkDrain} stamina a second</span></div>
      ${REAL_HERO ? `<div class="kv"><span>jogging</span><span class="v">${ST.walkDrain} stamina a second</span></div>` : ''}
      <div class="kv"><span>sprinting</span><span class="v">${ST.sprintDrain} stamina a second</span></div>
    </div>
    <div class="sheet-section">
      <h2>Arms &amp; the Yard</h2>
      <p class="muted">The training dummy stands by the campfire: straw on a post, for practicing a swing.
      Hit it and it rocks, and a number shows how hard the blow landed. It pays no XP — Athleticism,
      like every virtue, is earned only by real deeds logged in your journal.</p>
      <p class="muted" style="margin-top:8px">${CONFIG.rats.count} rats haunt the granary yard;
      the miller pays ${R.ratCoins} coins a tail, and the dead ones come back tomorrow. From
      ${hourWords(CONFIG.miller.abed)} until ${hourWords(CONFIG.miller.up)} he sleeps in his shed behind the granary. If you
      fall, you wake up on your cot at home, fully healed, having lost nothing but your pride.</p>
    </div>
    ${pathsSection()}
    <div class="sheet-section">
      <h2>Sleep</h2>
      <p class="muted">On your journal&#8217;s <i>Sleep</i> page, write down when you mean to be in bed and when you mean
      to be up (say ${hmLabel(SL.bed)} and ${hmLabel(SL.wake)}). After each night, the next time you open the game,
      the journal asks whether you kept it — in bed on time? up on time? (and, if not, roughly when) — and keeps
      the last seven nights. It earns nothing and costs nothing: it is a tool to help you sleep. E at your cot in
      the game heals you fully; it doesn&#8217;t count as a night.</p>
    </div>
    ${
      CONFIG.vow
        ? `<div class="sheet-section">
        <h2>The Vow</h2>
        <p class="muted">The last page of your journal is the Vow (the candle on the shelf in your hovel opens it too). Swear a vow there: something you
        will stay away from, or cut down to so many times a week — named however you like, in code if you&#8217;d
        rather. Mark each day as it goes, kept or slipped: the days kept are counted up, and never back down. A slip
        is one day, not a fall. The next morning it asks what came before it (one tap: tired, lonely, bored, stressed,
        with friends, hungry), gives you one thing to try, and the vow still stands.</p>
        <p class="muted">When the pull comes, light the candle. It burns for ${CONFIG.vow.candleMinutes} minutes wherever
        you go (the minutes show under your streak): breathe with its flame, do one of your things instead, and
        ride the pull out. Make if-then plans ahead of time — &#8220;If late at night, in my room — a walk outside
        instead.&#8221; Over time the Vow page shows your pattern (when the pull comes, and why), your sleep
        after a day kept next to your sleep after a slip, and the money the vow kept you from spending, which you can
        put into savings there or with the clerk&#8217;s wife.</p>
        <p class="muted">The vow pays nothing and takes nothing — no XP, no coins, no streak, no stamina, kept or
        slipped. Its words are never sent to the Sage or the Chronicler, and a backup copy of your save leaves it out
        unless you choose to include it. If it is drink or pills, don&#8217;t stop all at once without a doctor: cut down instead.</p>
      </div>`
        : ''
    }
    <div class="sheet-section">
      <h2>The Two Purses</h2>
      <div class="kv"><span>Coins</span><span class="v">${FM ? 'quest rewards, rat bounties, field wages' : 'quest rewards and rat bounties'}</span></div>
      <div class="kv"><span>The Treasury</span><span class="v">your real savings, kept at the Exchequer</span></div>
      <p class="muted">They never mix. Game coins can never buy a virtue,
      and your real savings answer to no game — the Treasury is real money, kept on your honor, and
      pays no coins. One reward only: reaching a savings goal earns ${CONFIG.rewards.goalXp} Intelligence XP.</p>
      <p class="muted">At the Exchequer the clerk asks three things to open your ledger: what you&#8217;re
      saving for, what you&#8217;ve saved so far, and a monthly pledge (what you mean to set aside each month). After
      that, keep his day book: enter money in, money out and money put into savings on the day it
      happens — putting money into savings fills the coffer right away. On the 1st of each month the
      clerk closes the month just ended on his own, from those entries, and seals it — a strong month if the
      pledge was kept, a steady month if no ground was lost, a losing month if some was. A goal is reached when a month closes
      with your savings at or past it. (The clerk&#8217;s wife will take the day&#8217;s entries at her bench, too.)</p>
    </div>
    ${farmSection}
    ${marketSection}
    ${folkSection}
    <div class="sheet-section">
      <h2>The Roads &amp; Highstrand University</h2>
      <p class="muted">The east road leaves ${CONFIG.realm.village} past the green and runs through the
      Brackenwood and over open country to the city of ${CONFIG.realm.city} — walk it, or ride it, the whole way. Outside
      ${CONFIG.realm.city}'s south gate, Hugh the horse dealer sells a horse for ${CONFIG.travel.horse.price} coins: she is led out to the
      rail, saddled, and stands by your hovel after that. Press E beside her to ride. W A S D send her where you
      look — a canter, a gallop with Shift (about ${Math.round(CONFIG.travel.ride.gallop / CONFIG.player.walkSpeed)} times a man's walk), a walk with C held —
      and E gets you down. She buys time, never strength: every pace ridden costs the same stamina as a pace
      walked. Coins buy the horse; they never buy virtue.</p>
      <p class="muted">Highstrand University is further: up the west shore of ${CONFIG.realm.lake} into the
      Grimfells. Take the road north out of ${CONFIG.realm.city}'s North Gate (in at the South Gate, and straight up
      ${CITY_WAY}), walk off the north edge of ${CONFIG.realm.village}, or use the roads on the Map (M) — ${CONFIG.travel.seconds['village-martia'].walk + CONFIG.travel.seconds['martia-campus'].walk} seconds on foot from home,
      faster on horseback.</p>
      ${release ? `<p class="muted">Ten colleges share the mountain. Walk the paths or step into a glass capsule
      and press E to travel for free. Press M for the campus map and the roads down the mountain.</p>` :
      `<p class="muted">The university stands on <b>ten peaks</b> in a ring, each a campus of its own: ${peaksList()}.
      The road from below arrives at the Commons, and the road down the mountain leaves from there too. Long
      bridges join each peak to the next round the ring — walk to the gate at a bridge's far end and you cross,
      for free. Or take the <b>blimp</b> from any peak's dock to any other: ${CONFIG.travel.blimp.fare} coins a ride,
      paid when you choose where to go. Like the horse, it buys time, never virtue. Press M on a peak for the map
      of the peaks; every peak has a counselor by its dock.</p>` }
      <p class="muted">The counselor at the Commons' gate helps you choose a major, and knows every peak.
      ${howMuchIsTaught()} Every major also takes <b>general education</b>: ${genEdCodes()}, ${GEN_ED.where}.
      You may add a <b>minor</b> (five classes of any other major), and go on to a <b>doctorate</b> in any field:
      that field's degree, then the Graduate College's four classes on the Commons. Each peak's counselor also has
      road maps to its professions — how to become a doctor, a lawyer, a nurse, an engineer and more
      (${PATHS.length} in all) — and will help you look for an internship or a job. Looking for a class? Ask any
      counselor "Where do I find…?", give its code or its name, and she will tell you where it meets and mark the way. The course catalogue's Degrees
      tab shows what each degree is made of and how far you've got.</p>
      <p class="muted"><b>A class</b> is sixteen lessons in four units. <b>Foundations</b> teaches the ideas;
      <b>Practice</b> works them on harder, realistic cases until they are sure; <b>On the Job</b> shows how people paid
      to do this work really do it today — the cases, the tools, the documents, the safety; and <b>Your Project</b> is
      one real project you carry out in your own life over four lessons and keep, for a portfolio or a résumé. The
      class menu shows one unit at a time ("Another unit…" for the rest).</p>
      <p class="muted"><b>In class.</b> Sit at any desk and your professor teaches: real subjects, with homework for
      your own life. You need not stay in your seat — a movement key stands you up, and you may walk the room, read
      its displays (E) and go up to the board while the lesson goes on; any desk sits you back down. Walking out of
      the room pauses the lesson and keeps your place. A <b>lab</b> is done at its station: follow the mark, press E
      to go to it, and work through its steps with the people there. Problems are worked on a sheet, code on the
      slate, writing at the writing desk, and a language is spoken aloud (or typed, if you have no microphone).
      Write notes in your notebook; ask anything, any time. A lesson heard through can be logged in your
      journal as a deed of Wisdom, the same as any other.</p>
      <p class="muted"><b>The final test.</b> When every lesson of a class is heard, its test is offered:
      ${CONFIG.school.test.questions} questions, ${CONFIG.school.test.pass} right to pass. It is taken at your desk
      and you stay seated until it is handed in — no walking about, no notebook, no questions. Fall short and you
      may take it again at once. A class is finished when its lessons are heard and its test is passed.</p>
      <p class="muted"><b>Homework.</b> Every lesson you hear to the end leaves a set of
      ${CONFIG.school.homework.items} practice questions on it in your notebook (N, anywhere at Highstrand): its own
      checks, problems and words, and (after the first lesson) one from an earlier lesson. Do them from the notebook, at a carrel in the
      library, at a study room's table, or with a tutor.</p>
      <p class="muted"><b>The Quiet Rooms.</b> The Library under the Falls, on the Commons, has an oak door in its
      hall's east wall (E opens and shuts it). Behind it are two private <b>study rooms</b>, each with its own door, a
      table and a big whiteboard — press E at the board to write on it full screen with a marker, an eraser and typed
      words, and what you write stays on the board in the room — and the <b>tutors' room</b>. ${TUTORS.map((t) => `${t.name} takes ${t.field}`).join('; ')}.
      A tutor goes over a lesson with you and answers your questions, gets you ready for a test with a practice test
      of up to ${CONFIG.school.practice.questions} questions from the lessons you've heard (it never counts as the real
      one), and helps with your homework. Choose <b>Make me a practice sheet</b> to bring your own problems,
      homework or your last practice test. Pick the questions to work on, then ask for a hint or a walkthrough
      on each new problem. Their answers come from the game's server, or from the lesson's own words
      when the server can't be reached. None of it pays — no XP, no coins, no stamina, no streak. It is there to make the lessons stick.</p>
      <p class="muted"><b>The Great Theater</b> stands on the Commons. Every evening on the hour from 6 to 10 PM by
      your own clock, and on Saturday and Sunday afternoons, there is a show — a play, a concert, a talent night,
      poems, a dance or a debate. The playbill by the door says what is on and what is next. Take any seat (E) and
      watch. It costs nothing and pays nothing.</p>
    </div>
    ${citySection()}
    <div class="sheet-section">
      <h2>A Day Well Lived</h2>
      <p class="muted">In the morning, tell your journal how the night went. Set the day&#8217;s deeds. Go live —
      the deed happens out there, not in here. In the evening, mark it done and name its virtue.
      Then go to bed when your sleep plan says. The crown is not given;
      it is earned, one honest day at a time.</p>
    </div>`;
}
