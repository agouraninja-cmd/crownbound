// How to Play's city section, rendered in plain node (src/ui/rules.js + its lazy src/ui/rulesCity.js), every sentence
// checked. Written by WORDS (the finish step of the Martia build, 2026-12-15); part of `npm run martia-check`.
//   node scripts/bench/rules-city.node.mjs [repo root]   → a line a fault; "rules-city: all good (N checks)"; exit 1 on a fault
// What it holds How to Play to (docs/martia/RULINGS.md R38, R39):
//   · the first drawing shows the city's placeholder (none of rulesCity.js is needed to draw the rest), the module comes
//     by import() only, and once it is here the section is drawn in full: in a page, each placeholder is replaced;
//   · the section names what is there: the gates and the map board, the Map's city view (one line), the Strip, the
//     smithy, the grades table (every grade and every metal of src/state/gear.js, the owner's list in its grades,
//     what is sold and what is won), the four restaurants by name, the Dented Helm and the club below it, the ring
//     (step back, the roll, the swing — never "block"), the Artificers' Square, the racecourse, the one purse;
//   · every number is READ at render time: a number changed in the config or a district's data changes the text;
//   · every sentence of the city's section passes checkLine (plain American English, no religion, no real year or
//     country, the sacred rule) with no limit of letters (How to Play is prose); the rest of How to Play is checked
//     the same way and its faults are LISTED (they are the older sections', judged by hand);
//   · the review's words (R43, group WORDS): the ring, the wear and the waiters as the club's words, the wear hooks
//     and the restaurants' data have them; the guide saying the same and calling it "the one rule"; the place icons'
//     candle for whole words; the Chronicler's American English; Hugh's lines within a speech box; the Tome's "1 day".
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'));
const U = (p) => pathToFileURL(path.join(ROOT, p)).href;

const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const anything = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? undefined : anything()), apply: () => anything(), set: () => true });
// a page with nothing in it, until the check puts placeholders in it
const page = { found: [] };
globalThis.document = new Proxy({ querySelectorAll: (sel) => (sel === '[data-rules-city="waiting"]' ? page.found : []) }, { get: (t, k) => (k in t ? t[k] : anything()) });
globalThis.window = globalThis;
globalThis.location = { search: '', href: 'http://localhost/', pathname: '/' };
globalThis.addEventListener = () => {};

const { CONFIG } = await import(U('src/state/config.js'));
const { checkLine } = await import(U('scripts/bench/martia-words.mjs'));
const gear = await import(U('src/state/gear.js'));
const { SITES } = await import(U('src/scene/martia/plan.js'));
const { DATA: STRIP } = await import(U('src/martia/data/stalls.js'));
const { DATA: SMITH } = await import(U('src/martia/data/smith.js'));
const DINING = await import(U('src/martia/data/dining.js'));
const CLUB = await import(U('src/martia/data/club.js'));
const { DATA: SQUARE } = await import(U('src/martia/data/contest.js'));
const RACE = await import(U('src/martia/data/race.js'));
const { hourWords } = await import(U('src/state/dates.js'));
// (main's rules.js reads the save while it draws: How to Play's arts count the keys, state.js keysOf — so a save is loaded)
const { loadState } = await import(U('src/state/state.js'));
loadState();

let checks = 0;
let failed = 0;
const ok = (what, pass, why = '') => {
  checks++;
  if (!pass) failed++;
  if (!pass || process.env.VERBOSE) console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
  return pass;
};
const ENT = { '&#8217;': '’', '&#8220;': '“', '&#8221;': '”', '&#8230;': '…', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&nbsp;': ' ' };
const textOf = (html) => html.replace(/<\/?(b|i)>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#?\w+;/g, (e) => ENT[e] ?? e).replace(/\s+/g, ' ').trim();
const sentences = (text) => text.split(/(?<=[.!?])\s+(?=[A-Z“(])/).map((s) => s.trim()).filter(Boolean);

// ---- the first drawing: a placeholder, and the module asked for by import() only
const rules = await import(U('src/ui/rules.js'));
const first = rules.rulesHtml();
ok('the first drawing holds the city’s placeholder', /data-rules-city="waiting"/.test(first) && first.includes(`The City of ${CONFIG.realm.city}`));
ok('…and not yet the section itself', !/data-rules-grades/.test(first));
const src = (await import('node:fs')).readFileSync(path.join(ROOT, 'src/ui/rules.js'), 'utf8');
ok('rules.js reaches rulesCity.js only by import()', /import\('\.\/rulesCity\.js'\)/.test(src) && !/from ['"]\.\/rulesCity\.js['"]/.test(src));
ok('rules.js imports nothing of the districts (src/martia/)', !/['"][^'"]*\/martia\//.test(src.replace(/\/scene\/martia\/plan\.js/g, '')));
const fs = await import('node:fs');
const others = [];
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(js|mjs)$/.test(f.name) && !p.endsWith(path.join('ui', 'rules.js')) && !p.endsWith(path.join('ui', 'rulesCity.js')) && /rulesCity/.test(fs.readFileSync(p, 'utf8'))) others.push(p); } };
walk(path.join(ROOT, 'src'));
ok('no other file of src names rulesCity.js', others.length === 0, others.join(', '));

// a page: two placeholders, filled when the module lands
const made = [];
for (let i = 0; i < 2; i++) { const el = { set outerHTML(v) { made.push(v); } }; page.found.push(el); }
await rules.loadCityRules();
ok('when the module lands, each placeholder in the page is drawn in full', made.length === 2 && made.every((h) => /data-rules-grades/.test(h) && !/waiting/.test(h)));
page.found = [];

const html = rules.rulesHtml();
const m = html.match(/<div class="sheet-section" data-rules-city>[\s\S]*?<\/div>\s*<\/div>|<div class="sheet-section" data-rules-city>[\s\S]*?(?=<div class="sheet-section">\s*<h2>A Day Well Lived)/);
ok('a later drawing draws the section at once', !!m && !/waiting/.test(html));
const sectionHtml = html.slice(html.indexOf('data-rules-city'), html.indexOf('A Day Well Lived'));
const city = textOf(sectionHtml.replace(/^data-rules-city>/, ''));
const all = textOf(html);
ok('the section comes after the roads and Highstrand, before A Day Well Lived', html.indexOf('The Roads &amp; Highstrand University') < html.indexOf('data-rules-city') && html.indexOf('data-rules-city') < html.indexOf('A Day Well Lived'));

// ---- what it says
const has = (what, s) => ok(`the section says ${what}`, city.includes(s), `missing “${s}”`);
const N = (id) => SITES[id].name;
const the = (n) => n.replace(/^The /, 'the ');
// the Roads paragraph (rules.js itself, the first load) names the way through the city from its OWN copy of the
// plan's names, since plan.js left the first load (RULINGS R43, group LOAD): held to the plan's names here
ok(`the Roads paragraph names the way through the city as the plan does (“${the(N('strip'))} and ${N('northAvenue')}”)`, all.includes(`straight up ${the(N('strip'))} and ${N('northAvenue')})`), 'a renamed site, or a stale copy in rules.js');
has('its title', `The City of ${CONFIG.realm.city}`);
has('knights and artificers', 'knights and artificers');
has('the South Gate', the(N('southGate')));
has('the North Gate and the road north', `${the(N('northGate'))} at the far end lets out the road north to Highstrand`);
has('Gate Square’s map board and deed board (R41: E there opens the journal on its Deeds page)', `${N('gateSquare')} has the city’s map board and a deed board: press E at it and your journal opens on its Deeds page`);
has('the Map’s city view (R39)', `Open the Map (M) inside ${CONFIG.realm.city} and it shows the city’s plan`);
has('a place read by hover or tap', 'hover over a place, or tap it, to read what is there');
has('the Martia button', `The ${CONFIG.realm.city} button beside the plan picks it from anywhere`);
has('the sacred rule', 'Coins buy comfort, speed and swagger, never virtue.');
has('the purse', `at most ${CONFIG.martia.purse} coins of winnings a day`);
const food = Object.values(STRIP.stalls).filter((r) => r.bite);
has('the Strip and its stalls', `${N('strip')} runs north from ${N('gateSquare')} to ${N('clockSquare')}: the busiest street in the realm, with ${food.length} food stalls and ${24 - food.length} goods stalls`);
has('the Strip’s hours', `open from ${hourWords(STRIP.hours.open)} to ${hourWords(STRIP.hours.close)}`);
has('a bite’s price', `costs ${Math.min(...food.map((r) => r.bite.price))} to ${Math.max(...food.map((r) => r.bite.price))} coins`);
has('a bite heals a little', `heals a little (${STRIP.heal} health)`);
has('the baker’s loaf for the larder', `${STRIP.stalls[STRIP.baker].holder.name} the baker also sells the loaf for your larder, ${STRIP.loaf.price} coins (the chest by your cot keeps ${STRIP.loaf.cap})`);
has('the clock tower', 'the clock tower, which strikes the hour');
has('the smith and his hours', `${SMITH.names.smith} works it from ${hourWords(SMITH.hours.abedTo)} to ${hourWords(SMITH.hours.abedFrom)}`);
has('the apprentice at night', `at night his apprentice, ${SMITH.names.apprentice}, minds the forge`);
has('buying, horse armor', 'buy a sword, a mace, armor, or armor for your horse');
has('re-forging', 're-forged in another metal');
has('mending', `mended (a coin for each hundredth of wear, ${gear.mendPrice(gear.WEAR.condFloor)} at most)`);
has('sharpening', `hones a blade for ${gear.SHARPEN_PRICE} coins`);
has('horse armor for show', 'horse armor needs a horse of your own and is for show');
has('the grades’ rule (the owner)', 'Scarce, coveted and legacy pieces are never sold anywhere: they are won by fighting, and later in the campaign.');
// the grades table: one row a grade, every metal in its grade's row
const rows = [...sectionHtml.matchAll(/<div class="kv"[^>]*><span[^>]*>([^<]+)<\/span><span class="v"[^>]*>(.*?)<\/span><\/div>/g)].map((r) => ({ grade: r[1], text: r[2].replace(/<\/?b>/g, '') }));
ok('the grades table: one row a grade, in gear.js’s order', rows.map((r) => r.grade.toLowerCase()).join() === gear.GRADES.join(), JSON.stringify(rows.map((r) => r.grade)));
for (const mat of gear.MATERIALS) ok(`the grades table: ${mat.name} in the ${mat.grade} row`, rows.find((r) => r.grade.toLowerCase() === mat.grade)?.text.includes(mat.name));
const OWNER = { basic: ['soft steel', 'chain mail', 'copper', 'aluminum'], rare: ['tempered steel', 'titanium', 'bronze'] };
for (const [g, list] of Object.entries(OWNER)) ok(`the owner’s ${g}: ${list.join(', ')} — and only those`, gear.MATERIALS.filter((m) => m.grade === g).map((m) => m.name).sort().join() === [...list].sort().join());
for (const g of ['basic', 'rare']) ok(`the ${g} row: sold at the smith’s`, /sold at the smith’s: a sword/.test(rows.find((r) => r.grade.toLowerCase() === g)?.text ?? ''));
ok('the scarce row: never sold, won by fighting, every won piece named', /never sold: won by fighting/.test(rows[2]?.text ?? '') && Object.values(gear.WON).every((w) => rows[2].text.includes(w.line.replace(/^Won /, ''))));
for (const i of [3, 4]) ok(`the ${gear.GRADES[i]} row: never sold, found later in the campaign`, /never sold: found later in the campaign/.test(rows[i]?.text ?? ''));
for (const id of DINING.ORDER) has(`the restaurant ${DINING.HOUSES[id].name}`, `${DINING.HOUSES[id].name} (${DINING.HOUSES[id].kitchen}`);
has('two lively', 'Two are lively');
has('two quick', 'Two are quick');
has('the lively hours', `the full menu from ${hourWords(DINING.NUMBERS.hours.open)} to ${hourWords(DINING.NUMBERS.hours.close)}`);
has('a meal restores health', 'A meal restores health and nothing else.');
has('a plate', `heals ${DINING.NUMBERS.plate} health`);
has('the Dented Helm', `${N('bar')}, east of ${N('clockSquare')}, is a bar anyone may drink in`);
has('the drink’s price', `${CLUB.NUMBERS.price} coins, from ${CLUB.BAR.barkeep.name}`);
has('the club below, Knight or better', `lets in a Knight or better`);
has('gossip, a toast, dice for fun, the boast', 'raise a toast, throw the dice for nothing, or have today’s deed read out as a boast');
has('the duel: touches', `first to ${CLUB.NUMBERS.touches} touches`);
has('the duel: what the hero has (R39)', 'step back out of his reach, or roll clear (double-tap a direction), then go in and swing');
ok('the section never says “block” (R39: the hero has none)', !/\bblock/i.test(city));
has('the ladder', `${CLUB.RUNGS.length} rungs`);
has('the ladder’s stakes', `at a stake of ${CLUB.NUMBERS.stakes.map((n) => (n === 0 ? 'nothing' : n)).slice(0, -1).join(', ')} or ${CLUB.NUMBERS.stakes.at(-1)} coins`);
const prize = gear.materialById(gear.WON.ladder.mat);
has('the ladder’s prize', `the club gives you ${prize.grade} ${gear.WON.ladder.slot} of ${prize.name}`);
has('the Artificers’ Square', `${N('artificersSquare')}, west of ${N('clockSquare')} along ${N('gearStreet')}`);
has('the contests’ hours', `A contest begins every ${SQUARE.schedule.every} minutes from ${hourWords(SQUARE.schedule.first / 60)} to ${hourWords(SQUARE.schedule.last / 60)}`);
for (const id of SQUARE.purposeOrder) has(`the purpose “${SQUARE.purposes[id].title}”`, SQUARE.purposes[id].title);
has('the head judge', SQUARE.judges[0].name);
has('the songbird', `the wind-up songbird at the curio stall (${SQUARE.curio.price} coins)`);
has('the racecourse', `${N('racecourse')}, east of ${the(N('strip'))}`);
has('the time trial, free', 'A time trial is free at any hour');
has('the stakes race', `The stakes race is run once a day: ${RACE.NUMBERS.fee} coins to enter`);
has('the purse of the race', `paid ${RACE.NUMBERS.prizes.slice(0, -1).join(', ')} and ${RACE.NUMBERS.prizes.at(-1)} coins`);
has('the steward', RACE.STEWARD.name);
ok('the keys: M names the city’s streets', textOf(rules.keysHtml()).includes(`inside ${CONFIG.realm.city}, the city’s streets`));
ok('the road north leaves from the North Gate (not the Foregate’s signpost)', all.includes(`Take the road north out of ${CONFIG.realm.city}'s North Gate`) && !/signpost past the horse dealer/.test(all));

// ---- the review's words (RULINGS R43, group WORDS): the ring, the wear and the waiters as the club's own words
// (src/martia/data/club.js CHALLENGE.rules), the wear hooks (src/state/gear.js blowLanded, blowTaken) and the
// restaurants' data have them
const not = (what, s) => ok(`the section no longer says ${what}`, !city.includes(s), `still “${s}”`);
has('the lively houses’ waiter, cheerful and funny (owner-12)', 'There a cheerful, funny waiter jokes');
not('the lively waiter is the quick one (owner-12)', 'quick, funny waiter');
has('the ladder’s win, while the city’s purse lasts (economy-3)', 'win, and it comes back with as much again while the city’s purse for the day lasts');
has('friendly bouts cost no coins and wear the gear (gap2-2)', 'Friendly bouts against a knight you have already faced on the ladder cost no coins, as many as you like, but they wear your gear like real fights.');
ok('…as the club says it', CLUB.CHALLENGE.rules.some((l) => /cost no coins/.test(l)) && CLUB.CHALLENGE.rules.some((l) => /wear gear like real fights/.test(l)));
not('nobody is hurt (gap2-2)', 'nobody is hurt');
not('friendly bouts are free (gap2-2)', 'are free, as many as you like');
has('a touch costs no health', `first to ${CLUB.NUMBERS.touches} touches, and a touch costs no health`);
has('he turns a blow or a spell aside (gap1-1)', 'From the front he turns any other blow or spell aside');
// (RULINGS R46 (b)) …and, as Sir Corwin says it, that a blow or spell he parries does nothing to him; (R46) only a plain
// swing of a keen blade wears through his guard, never an art (club.js onHit) — each sentence within 118 letters
{
  const RING = [
    'From the front he turns any other blow or spell aside, and a blow or spell he parries does nothing to him.',
    'A blow from behind always counts.',
    'Now and then a plain swing of a keen blade of good metal gets through his guard; an art never does.',
  ];
  for (const s of RING) has(`“${s.slice(0, 60)}…” (R46)`, s);
  const long = RING.map((s) => [s, checkLine(s)]).filter(([, f]) => f.length);
  ok('…each within 118 letters, plain words (R46)', long.length === 0, long.map(([s, f]) => `${f.join('; ')}: “${s}”`).join(' | '));
  not('a keen blade gets through, any blow of it (R46)', 'now and then a keen blade of good metal gets');
  ok('…as the club says it (CHALLENGE.rules)', CLUB.CHALLENGE.rules.some((l) => /spell/i.test(l) && /parr/i.test(l) && /does nothing to him/.test(l)) && CLUB.CHALLENGE.rules.some((l) => /plain swing/.test(l) && /through his guard/.test(l) && /An art never does/.test(l)));
}
has('what the ring allows (gap1-1)', 'The ring allows steel and spells only: no engines, snares, fire pots or groves, and no flying off, vanishing, changing shape, false selves, or taking over his mind or body.');
ok('…as the club says it', CLUB.CHALLENGE.rules.some((l) => /^Steel and spells in the ring\. No engines, snares or fire pots/.test(l)));
{
  // …and it names every art the ring refuses (gap1-1): an ENGINE or a RINGLESS piece of src/combat/arts.js (read from
  // its source), or a bolt that leaves a zone burning (isEngine), for every art of src/state/paths.js, each by what it
  // does. A new refused art, or a piece added to either set, fails here until the sentence (and SAID) names it.
  const arts = fs.readFileSync(path.join(ROOT, 'src/combat/arts.js'), 'utf8');
  const setOf = (n) => new Set([...(arts.match(new RegExp(`const ${n} = new Set\\(\\[([^\\]]*)\\]`))?.[1] ?? '').matchAll(/'(\w+)'/g)].map((m) => m[1]));
  const ENGINES = setOf('ENGINES');
  const RINGLESS = setOf('RINGLESS');
  const { ARTS } = await import(U('src/state/paths.js'));
  const refused = ARTS.filter((a) => a.does?.some((p) => ENGINES.has(p.kind) || RINGLESS.has(p.kind) || p.burst?.zone !== undefined));
  const SAID = { springald: 'engines', snare: 'snares', caltrops: 'snares', firepot: 'fire pots', grove: 'groves', flight: 'flying off', shadowstep: 'vanishing', shapeshift: 'changing shape', doubles: 'false selves', dominate: 'his mind', bodyswitch: 'or body' };
  const ring = city.match(/The ring allows steel and spells only: [^.]*\./)?.[0] ?? '';
  const unsaid = refused.filter((a) => !SAID[a.id] || !ring.includes(SAID[a.id]));
  ok(`…and names each of the ${refused.length} arts the ring refuses`, ENGINES.size >= 3 && RINGLESS.size >= 6 && refused.length >= 11 && unsaid.length === 0, unsaid.map((a) => `${a.name} (${a.id})`).join(', '));
}
has('every swing that lands dulls the blade, parried or not (gap2-4)', 'every swing of it that lands on a rat, a foe or a knight in the ring dulls it a little, parried or not');
has('armor is dented by the road’s foes and the ring’s knights (gap2-4)', `Armor loses ${Math.round(gear.WEAR.cond * 100)}% of its strength with every blow that the wolves, the boar or the bandits land on you, and every blow of a knight in the ring, but never more than half`);
has('…and not by a rat’s bite (gap2-4)', 'a rat’s bite does not dent it');
not('armor is dented by every blow it takes (gap2-4)', 'every blow it takes');

// ---- the rest of the group's words (RULINGS R43): the guide, the place icons, the Chronicler, Hugh, the Tome
{
  const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  const guide = read('scripts/build-guide.py');
  ok('the guide calls it “the one rule” (rules-7)', guide.includes('**The one rule** still holds') && guide.includes(".replace('the sacred rule', 'the one rule')") && (guide.match(/sacred/gi) ?? []).length === 1);
  ok('the guide’s lively waiter is cheerful and funny (owner-12)', guide.includes(': a cheerful, funny waiter jokes') && !guide.includes('quick, funny waiter'));
  ok('the guide’s ring says what How to Play says (gap2-2, gap1-1, economy-3)', ['a touch costs no health', 'turns any other blow or spell aside', 'a blow or spell he parries does nothing to him', 'an art never does', 'The ring allows **steel and spells only**: no engines, snares, fire pots or groves, and no flying off, vanishing, changing shape, false selves, or taking over his mind or body.', 'as much again while the city’s purse for the day lasts', '**cost no coins**, as many as you like, but they wear your gear like real fights'].every((x) => guide.includes(x)) && !/nobody is hurt|are free, as many as you like/.test(guide));
  ok('the guide’s wear lines are How to Play’s (gap2-4)', guide.includes('every swing of it that lands on a rat, a foe or a knight in the ring dulls it a little, parried or not') && guide.includes('a rat’s bite does not dent it') && !guide.includes('every blow it takes'));
  const { placeKind } = await import(U('src/ui/placeIcons.js'));
  const wrong = ['massage', 'Massage therapist', 'Massachusetts Ave', 'biomass plant', 'Amass gallery', 'Christmas market'].filter((w) => placeKind(w) === 'candle');
  ok('the candle is for whole words only: not massage, Massachusetts, biomass (rules-5)', wrong.length === 0, wrong.join(', '));
  ok('…and still for a church, a chapel or a temple', ['church', 'the old chapel', 'the temple'].every((w) => placeKind(w) === 'candle'));
  ok('the Chronicler writes plain modern American English (rules-6)', /plain, modern American English/.test(read('src/ai/chronicler.js')));
  const hugh = read('src/folk/dealerTalk.js');
  const fill = (t) => t.replace(/\$\{price - coins\}/g, '149').replace(/\$\{price\}/g, String(CONFIG.travel.horse.price)).replace(/\$\{CONFIG\.realm\.city\}/g, CONFIG.realm.city).replace(/\$\{name \?\? '([^']*)'\}/g, '$1').replace(/\$\{[^}]*\}/g, 'Bess');
  const said = [...hugh.matchAll(/say\((?:DEALER\.name, )?(?:'([^']*)'|`([^`]*)`)/g)].map((m) => fill(m[1] ?? m[2]));
  const long = said.map((t) => [t, checkLine(t)]).filter(([, f]) => f.length);
  ok(`Hugh’s ${said.length} lines each fit a speech box (rules-8)`, said.length >= 8 && long.length === 0, long.map(([t, f]) => `${f.join('; ')}: “${t}”`).join(' | '));
  ok('…his sale line ends at “a pleasant ride.”', said.includes('On foot, the road up to the university is a long, hard day. On her back, it’s a pleasant ride.'));
  ok('the Tome counts one day as “1 day” (6-4)', /<span>Streak<\/span><span class="v">\$\{s\.streak\.current\} day\$\{s\.streak\.current === 1 \? '' : 's'\}/.test(read('src/ui/panels.js')));
}

// ---- read at render time: a number changed is a text changed (then put back)
const turn = (what, set, back, needle) => { set(); const t = textOf(rules.rulesHtml()); back(); ok(`read at render time: ${what}`, t.includes(needle), needle); };
turn('the purse (config)', () => (CONFIG.martia.purse = 31), () => (CONFIG.martia.purse = 30), 'at most 31 coins of winnings');
turn('a bite’s healing (the Strip’s data)', () => (STRIP.heal = 7), () => (STRIP.heal = 4), 'heals a little (7 health)');
turn('the smith’s hours (the smithy’s data)', () => (SMITH.hours.abedTo = 7), () => (SMITH.hours.abedTo = 8), 'works it from 7 AM');
turn('a plate (the restaurants’ data)', () => (DINING.NUMBERS.plate = 12), () => (DINING.NUMBERS.plate = 10), 'heals 12 health');
turn('the stakes (the club’s data)', () => CLUB.NUMBERS.stakes.push(20), () => CLUB.NUMBERS.stakes.pop(), '10, 15 or 20 coins');
turn('the songbird (the square’s data)', () => (SQUARE.curio.price = 190), () => (SQUARE.curio.price = 180), '(190 coins)');
turn('the race’s fee (the course’s data)', () => (RACE.NUMBERS.fee = 6), () => (RACE.NUMBERS.fee = 5), '6 coins to enter');
turn('a metal’s grade (gear.js)', () => (gear.MATERIALS.find((m) => m.id === 'copper').grade = 'rare'), () => (gear.MATERIALS.find((m) => m.id === 'copper').grade = 'basic'), 'copper, bronze, tempered steel and titanium');

// ---- the words rule over every sentence
let cityFaults = 0;
const citySentences = sentences(city);
for (const s of citySentences) {
  const f = checkLine(s, { max: Infinity });
  if (!ok(`the words rule: “${s.slice(0, 70)}…”`, f.length === 0, f.join('; '))) cityFaults++;
}
const rest = sentences(textOf(html.replace(sectionHtml, '') + rules.keysHtml()));
const restFaults = rest.map((s) => [s, checkLine(s, { max: Infinity })]).filter(([, f]) => f.length);
console.log(`the city's section: ${citySentences.length} sentences, ${cityFaults} faulted; ${city.length} letters`);
console.log(`the rest of How to Play and the keys: ${rest.length} sentences; ${restFaults.length} the words rule would fault (older lines, judged by hand${process.env.VERBOSE ? '' : '; VERBOSE=1 lists them'})`);
if (process.env.VERBOSE) for (const [s, f] of restFaults) console.log(`  · ${f.join('; ')} — “${s.length > 150 ? `${s.slice(0, 150)}…` : s}”`);
if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, citySentences.join('\n') + '\n');
console.log(failed ? `rules-city: ${failed} FAILED of ${checks}` : `rules-city: all good (${checks} checks)`);
process.exit(failed ? 1 : 0);
