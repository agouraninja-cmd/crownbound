// The counselors of Highstrand, run in plain node against a stub speech box
// (src/school/counselorTalk.js — RUNTIME §4): every way through the talk on
// every one of the ten peaks, with every line within the speech box (118
// letters, with a 20-letter name), every reply within its button (60), and no
// "undefined" anywhere. Bounded, but whole:
//   Maren at the Commons' gate, the first time: general education; every major
//     in the university chosen through "a major in mind"; "help me pick" with
//     every combination of answers (the best three named, from the whole university)
//   each peak's counselor: the first meeting; every major of the peak chosen once
//     (its cross-listed ones too); a minor set and dropped; a PhD begun attested
//     and not, and left; the J.D. asked about (and taken, at Gavelrock); every
//     road to a profession walked, every step ticked, the next one posted to the
//     Quest Board; an internship and a job, a deed posted each, the links' card
//     shown; where things are — his next class, every class by its code (from every
//     peak), a class by its title and by a code's start, every hall of the peak, every other peak
//   the board full; older saves (cs / software / english / the old "engineering").
//   And what the review found broken once: a major chosen on another peak kept at
//     Maren's first meeting; a minor made the major dropped as a minor; a PhD
//     attested in his own major sending him to GRAD 601 next; every major's careers
//     (and a minor's) said within the box; a road's ticks as a hand-written save holds them.
//   node scripts/bench/counselor.node.mjs        exits 1 on any failure
import { fileURLToPath } from 'node:url';

const W = fileURLToPath(new URL('../../src', import.meta.url));
const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const anything = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : anything()), apply: () => anything(), set: () => true });
globalThis.document = anything();
globalThis.window = globalThis;
globalThis.location = { search: '', href: 'http://localhost/', pathname: '/' };
globalThis.addEventListener = () => {};

const T = await import(`${W}/school/counselorTalk.js`);
const C = await import(`${W}/school/catalogue.js`);
const S = await import(`${W}/state/state.js`);
const { CONFIG } = await import(`${W}/state/config.js`);
const { finishedClass } = await import(`${W}/school/progress.js`);

const MAX = 118;
const REPLY_MAX = 60;
const NAME = 'Bartholomew Ashgrove'; // a name of 20 letters, the longest he may have
let failed = 0;
let checks = 0;
const ok = (what, pass, why = '') => {
  checks++;
  if (!pass) failed++;
  if (!pass || process.env.VERBOSE) console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
};
const bad = []; // lines and replies that break the box, or say "undefined"
let lines = 0;
let talks = 0;

const BROKEN = /\bundefined\b|\bnull\b|\bNaN\b|\[object|\$\{/;
function fresh({ met = [] } = {}) {
  store.clear();
  S.loadState();
  S.setHeroName(NAME);
  for (const k of met) S.meetProfessor(k);
}

// One talk on a peak. `script`: the replies, in turn — a number (that reply), a
// string (the reply that starts with it), a RegExp, or a function (replies → index).
// A reply asked for by its words and not on this page turns the page ("More…").
// When the script runs out, the stub leaves (the last reply of the menu: its "bye").
async function talk(campus, script, label) {
  const said = [];
  const cards = [];
  const queue = [...script];
  let stuck = 0;
  const t = {
    say: async (who, text, opts = {}) => {
      lines++;
      said.push({ who, text, replies: opts.replies ?? null, aside: opts.aside ?? '' });
      if (typeof text !== 'string' || text.length > MAX || BROKEN.test(text) || !text.trim()) bad.push(`[${label}] (${text?.length}) ${text}`);
      if (BROKEN.test(String(who)) || String(opts.aside ?? '').length > 40) bad.push(`[${label}] who/aside: ${who} / ${opts.aside}`);
      // a box to write in: the script's next { typed } is what he writes (none: he leaves it empty)
      if (opts.ask) return queue[0] && typeof queue[0] === 'object' && 'typed' in queue[0] ? queue.shift().typed : '';
      if (!opts.replies) return undefined;
      for (const r of opts.replies) if (typeof r !== 'string' || r.length > REPLY_MAX || BROKEN.test(r) || !r.trim()) bad.push(`[${label}] reply (${r?.length}) ${r}`);
      if (opts.replies.length > 9) bad.push(`[${label}] ${opts.replies.length} replies: more than the digits`);
      if (++stuck > 400) throw new Error(`[${label}] going round in circles at "${text}"`);
      if (!queue.length) return opts.replies.length - 1;
      const want = queue[0];
      let i = -1;
      if (typeof want === 'number') i = want;
      else if (typeof want === 'string') i = opts.replies.findIndex((r) => r.startsWith(want));
      else if (want instanceof RegExp) i = opts.replies.findIndex((r) => want.test(r));
      else if (typeof want === 'function') i = want(opts.replies, text);
      if (i < 0 || i >= opts.replies.length) {
        const more = opts.replies.findIndex((r) => /^More…|^Back to the first page/.test(r));
        if (more >= 0 && typeof want !== 'number') return more; // turn the page, keep the wish
        throw new Error(`[${label}] wanted ${want} among [${opts.replies.join(' | ')}] at "${text}"`);
      }
      queue.shift();
      return i;
    },
    pause: async () => {},
    wait: async (who, p) => Promise.resolve(p).catch(() => null),
    left: () => false,
  };
  const point = await T.counselorTalk(t, { campus, card: (links) => cards.push(links) });
  talks++;
  return { point, said, cards, book: S.school(), left: queue };
}
const has = (said, re) => said.some((s) => re.test(s.text));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const GE = new RegExp(esc(C.genEdCodes()));
const firstClass = (m) => C.classById(C.degreeOf(m.id)[0]);
const hallOf = (id) => C.ROOMS[C.classById(id)?.room]?.hall;
// a major's label in a peak's list, as the talk writes it
const labelIn = (m, campus) => (m.campus !== campus ? new RegExp(`^${esc(m.name)}( \\(|$)`) : new RegExp(`^${esc(m.name)}$`));
const peakLabel = (c) => new RegExp(`^${esc(C.CAMPUSES[c].name)}( \\(here\\))? —|^${esc(C.CAMPUSES[c].name)}$`);

// ---- the catalogue the counselors read ----
{
  const missing = C.MAJORS.flatMap((m) => (m.degree ?? []).filter((id) => !C.classById(id)).map((id) => `${m.id}:${id}`));
  ok('every degree is made of classes that exist', !missing.length, missing.join(', '));
  ok('every major is open, with a degree, a minor of five and careers', C.MAJORS.every((m) => m.open && m.degree?.length && C.minorOf(m.id).length === 5 && C.careersOf(m.id).length));
  ok('general education is ENG 101 and 102, on the Commons', C.genEdCodes() === 'ENG 101 and 102' && C.GEN_ED.classes.every((id) => C.campusOfClass(id) === 'commons'));
  ok('English is still a major, and its degree begins with general education', C.majorById('english')?.open && C.GEN_ED.classes.every((id, i) => C.majorById('english').degree[i] === id));
  const se = C.majorById('software');
  ok('Software Engineering keeps its degree: CS 101–104, 201–203 and six SE classes, on Coppercrown', se?.campus === 'tech' && C.codeRange(se.degree) === 'CS 101–104, CS 201–203, SE 201–203, SE 301–303');
  ok('every peak has a counselor and a road to a profession', C.RING.every((c) => C.CAMPUSES[c].advisor?.short && C.pathsOfCampus(c).length));
  ok('Heartsease shows how to become a doctor; Gavelrock a lawyer', C.pathById('doctor')?.campus === 'health' && C.pathById('lawyer')?.campus === 'law');
  ok('the old "engineering" major is followed to Mechanical Engineering', C.majorById('engineering')?.id === 'mechanical');
  ok('his plan: major, general education, minor, doctorate — each class once', (() => {
    const p = C.planOf({ major: 'accounting', minor: 'finance', phd: { field: 'economics' } });
    return p.length === new Set(p).size && C.degreeOf('accounting').every((id) => p.includes(id)) && C.GEN_ED.classes.every((id) => p.includes(id)) && C.minorOf('finance').every((id) => p.includes(id)) && C.DOCTORAL.classes.every((id) => p.includes(id)) && p.indexOf('grad601') > p.indexOf(C.degreeOf('accounting').at(-1));
  })());
}

// ---- fit: a long sentence said in two, never cut ----
{
  const all = [...C.PATHS.flatMap((p) => p.steps), ...C.JOB_HUNT.internship.steps, ...C.JOB_HUNT.job.steps, ...C.MAJORS.map((m) => `${m.name}: ${m.about}`), ...C.RING.map((c) => C.CAMPUSES[c].about), C.DOCTORAL.about];
  const broken = all.filter((s) => {
    const parts = T.fit(s);
    return parts.some((p) => p.length > MAX || !p) || parts.join(' ').replace(/\s+/g, ' ') !== s.replace(/\s+/g, ' ').trim();
  });
  ok(`fit: ${all.length} of the catalogue's long lines each said whole, every part within the box`, !broken.length, broken.slice(0, 2).join(' | '));
  ok('fit: "U.S." does not end a sentence', T.fit(`${'a '.repeat(50)}the U.S. government says so. ${'b '.repeat(30)}`).every((p) => !/U\.S\.$/.test(p)));
}

// ---- a class he names: found, told, pointed at ----
{
  const all = C.CLASSES;
  const byCode = all.filter((c) => { const f = T.findClasses(c.code.toLowerCase().replace(/\s+/g, '')); return f.length === 1 && f[0].id === c.id; });
  ok(`findClasses: each of ${all.length} classes found alone by its code, typed squashed`, byCode.length === all.length, all.filter((c) => !byCode.includes(c)).slice(0, 3).map((c) => c.code).join(', '));
  const chem = T.findClasses('CHEM');
  ok('findClasses: a code\'s start lists every class it begins, in order', chem.length > 1 && chem.every((c) => c.code.startsWith('CHEM')) && chem.every((c, i) => !i || chem[i - 1].code.localeCompare(c.code, 'en', { numeric: true }) <= 0));
  const t0 = all.find((c) => c.title.split(' ').length >= 2);
  const w = t0.title.split(' ').slice(0, 2).map((x) => x.slice(0, 4)).join(' ');
  ok(`findClasses: "${w}" (words of a title) finds ${t0.code}`, T.findClasses(w).some((c) => c.id === t0.id));
  ok('findClasses: nonsense and nothing find nothing', !T.findClasses('zzqx frobnicate').length && !T.findClasses('  ').length);
  // in the talk, on every peak: a class of this peak and a class of another
  let wrong = [];
  for (const campus of C.RING) {
    for (const c of [all.find((k) => k.campus === campus && C.ROOMS[k.room]), all.find((k) => k.campus !== campus && C.ROOMS[k.room])]) {
      fresh({ met: ['counselor', `advisor:${campus}`] });
      const r = await talk(campus, ['Where do I find', 'A particular class', { typed: c.code }], `${campus} class ${c.code}`);
      const ok1 = r.point?.point === 'hall' && r.point.hall === hallOf(c.id) && r.point.campus === c.campus && has(r.said, new RegExp(esc(c.code))) && (c.campus === campus || has(r.said, /blimp/));
      if (!ok1) wrong.push(`${campus}/${c.code}`);
    }
  }
  ok('in the talk on every peak: a class typed is told, its peak\'s way said, its hall pointed at', !wrong.length, wrong.join(', '));
  // several: chosen from the list; none: tried again; left empty: nothing pointed
  fresh({ met: ['counselor'] });
  const several = await talk('commons', ['Where do I find', 'A particular class', { typed: 'chem' }, chem[1].code], 'several');
  ok('several found: one chosen from the list is told and pointed at', several.point?.hall === hallOf(chem[1].id) && has(several.said, /that fit|a lot of classes/));
  const none = await talk('commons', ['Where do I find', 'A particular class', { typed: 'zzqx' }, 'Let me try again', { typed: chem[0].code }], 'none then one');
  ok('none found: she says so, he tries again and finds it', has(none.said, /don’t know a class/) && none.point?.hall === hallOf(chem[0].id));
  const empty = await talk('commons', ['Where do I find', 'A particular class'], 'empty');
  ok('left empty: nothing pointed at', !empty.point);
}

// ---- Maren at the gate, the first time ----
{
  fresh();
  const { said, book, point } = await talk('commons', ['Enroll me in general education'], 'gened');
  ok('Maren the first time: the congratulation, the Grimfells, her name', has(said, /Welcome to Highstrand University, Bartholomew Ashgrove!/) && has(said, /Grimfells/) && has(said, /Congratulations/) && has(said, /I’m Maren/) && S.metProfessor('counselor'));
  ok('…the three ways in', said.some((s) => s.replies?.join('|') === 'I already have a major in mind|Help me pick one|Enroll me in general education'));
  ok('general education: enrolled, ENG 101 then ENG 102, pointed at the Scriptorium', book?.track === 'gened' && !book.major && has(said, /Start with ENG 101/) && has(said, /Then ENG 102/) && point?.point === 'hall' && point.hall === 'en' && point.campus === 'commons', JSON.stringify(point));
  ok('…and told of the ten peaks and the six things', has(said, /ten campuses on ten peaks/) && has(said, /internship or a job/));
}
// every major in the university, through "a major in mind" at the Commons
{
  const wrong = [];
  for (const m of C.MAJORS) {
    fresh();
    const r = await talk('commons', ['I already have a major in mind', peakLabel(m.campus), labelIn(m, m.campus), /^Make /], `gate ${m.id}`);
    const first = firstClass(m);
    const gen = m.id === 'english' ? /are your general education too/ : GE;
    if (!(r.book?.major === m.id && r.point?.point === 'hall' && r.point.hall === hallOf(first.id) && r.point.campus === first.campus && has(r.said, new RegExp(`Start with ${esc(first.code)}`)) && has(r.said, gen) && has(r.said, new RegExp(esc(m.name)))))
      wrong.push(`${m.id} → ${r.book?.major} ${JSON.stringify(r.point)}`);
  }
  ok(`every one of the ${C.MAJORS.length} majors chosen at the gate: enrolled, its first class and hall, general education`, !wrong.length, wrong.slice(0, 4).join('; '));
}
// help me pick: every combination of answers
{
  const n = C.PICKING.map((q) => q.replies.length);
  let ways = 0;
  let enrolled = 0;
  const named = new Set();
  const notThree = [];
  const combos = (k) => (k === n.length ? [[]] : combos(k + 1).flatMap((rest) => [...Array(n[k]).keys()].map((a) => [a, ...rest])));
  for (const answers of combos(0)) {
    for (const last of [0, 3]) {
      fresh();
      const r = await talk('commons', ['Help me pick one', ...answers, last], `pick ${answers.join('')}${last}`);
      ways++;
      const three = r.said.filter((s) => /^(First|Second|Third), /.test(s.text));
      if (three.length !== 3) notThree.push(answers.join(''));
      for (const s of three) named.add(s.text.split(',')[1].trim());
      if (r.book?.enrolled && (last === 3 ? r.book.track === 'gened' : !!r.book.major)) enrolled++;
    }
  }
  ok(`help picking: all ${ways} ways end enrolled (the chosen major, or general education)`, enrolled === ways, `${enrolled}/${ways}`);
  ok('…the best three named every time, each with its peak', !notThree.length, notThree.slice(0, 5).join(','));
  ok(`…and the answers reach many majors (${named.size} named)`, named.size >= 25);
  const top = T.rankMajors(['build', 'tech', 'build', 'tech', 'tech', 'build', 'hands', 'build', 'design']).slice(0, 3);
  ok(`a builder is pointed to building and technology (${top.map((m) => m.name).join(', ')})`, top.every((m) => m.likes.includes('build') || m.likes.includes('tech')));
  const carer = T.rankMajors(['care', 'teach', 'people', 'people', 'why', 'care', 'teach', 'justice']).slice(0, 3);
  ok(`someone who cares for people is pointed to caring work (${carer.map((m) => m.name).join(', ')})`, carer.every((m) => m.likes.some((k) => ['care', 'teach', 'people'].includes(k))));
}

// ---- each peak's counselor ----
for (const campus of C.RING) {
  const P = C.CAMPUSES[campus];
  const A = campus === 'commons' ? C.COUNSELOR : P.advisor;
  const met = campus === 'commons' ? 'counselor' : `advisor:${campus}`;
  const tag = P.name;

  // the first meeting (the Commons' is Maren's, above: here a second visit)
  {
    fresh({ met: campus === 'commons' ? ['counselor'] : [] });
    const r = await talk(campus, [], `${campus} hello`);
    if (campus === 'commons') ok(`${tag}: a second visit — "good to see you again", the six things`, has(r.said, /Good to see you again/) && r.said.some((s) => s.replies?.length === 7));
    else ok(`${tag}: the first meeting — ${A.short} greets him on ${P.name}, says what is taught, offers the six things`, S.metProfessor(met) && r.said[0].who === A.short && has(r.said, new RegExp(`Welcome to ${esc(P.name)}`)) && has(r.said, new RegExp(`I’m ${A.short}`)) && r.said.some((s) => s.replies?.length === 7) && r.point === null);
    const again = await talk(campus, [], `${campus} again`);
    ok(`${tag}: …and the next time, a short hello`, campus === 'commons' || has(again.said, new RegExp(`on ${esc(P.name)} again`)));
  }

  // every major of the peak (its cross-listed ones too), chosen once, each a change from the last
  {
    fresh({ met: [met] });
    const list = C.majorsOfCampus(campus);
    const wrong = [];
    let prev = null;
    for (const m of list) {
      const script = campus === 'commons'
        ? [/^I’d like to choose|^Change my major/, 'I already have a major in mind', /^Highstrand Commons/, labelIn(m, campus), /^Make /]
        : [/^I’d like to choose|^Change my major/, 'I already have a major in mind', labelIn(m, campus), /^Make /];
      const r = await talk(campus, script, `${campus} major ${m.id}`);
      const okNow = r.book?.major === m.id && r.point?.point === 'hall' && (!prev || has(r.said, /keeps every class you’ve finished/)) && (m.campus === campus || has(r.said, new RegExp(`taught on ${esc(C.CAMPUSES[m.campus].name)}`)));
      if (!okNow) wrong.push(m.id);
      prev = m;
    }
    ok(`${tag}: each of its ${list.length} majors chosen (${list.length - C.majorsOfCampus(campus, { cross: false }).length} cross-listed) — enrolled, pointed, a change keeps what is finished`, !wrong.length, wrong.join(','));
    // a major on another campus, from here
    const far = C.MAJORS.find((m) => m.campus !== campus && !(m.also ?? []).includes(campus));
    const r = await talk(campus, [/^Change my major/, 'I already have a major in mind', ...(campus === 'commons' ? [peakLabel(far.campus)] : ['A major on another campus…', peakLabel(far.campus)]), labelIn(far, far.campus), /^Make /], `${campus} far major`);
    ok(`${tag}: …or one taught on another peak (${far.name})`, r.book?.major === far.id && r.point?.campus === C.campusOfClass(C.degreeOf(far.id)[0]));
    // help me pick, from here, keeping the major
    const k = await talk(campus, [/^Change my major/, 'Help me pick one', 0, 0, 0, 0, 'None of these', 'Never mind'], `${campus} pick keep`);
    ok(`${tag}: help picking while he has a major — "none of these" keeps it`, k.book?.major === far.id);
  }

  // a minor, set and dropped
  {
    fresh({ met: [met] });
    const own = C.majorsOfCampus(campus).find((m) => m.kind !== 'professional');
    S.setMajor(C.majorsOfCampus(campus).find((m) => m !== own)?.id ?? 'english');
    const r = await talk(campus, [/^I’d like to add a minor/, labelIn(own, campus), /^Add /], `${campus} minor`);
    ok(`${tag}: a minor added (${own.name}), its five classes named`, r.book?.minor === own.id && has(r.said, new RegExp(esc(C.codeRange(C.minorOf(own.id))))));
    const d = await talk(campus, [/^My minor/, 'Drop my minor'], `${campus} drop`);
    ok(`${tag}: …and dropped`, !d.book?.minor && has(d.said, /no minor/));
    const far = C.MAJORS.find((m) => m.campus !== campus && m.kind !== 'professional' && !(m.also ?? []).includes(campus));
    const f = await talk(campus, [/^I’d like to add a minor/, 'A minor from another campus…', peakLabel(far.campus), labelIn(far, far.campus), /^Add /], `${campus} far minor`);
    ok(`${tag}: …or one from another peak (${far.name})`, f.book?.minor === far.id);
  }

  // a doctorate: attested, then not, and left; the J.D. asked about
  {
    fresh({ met: [met] });
    const own = C.majorsOfCampus(campus).find((m) => m.kind !== 'professional');
    S.setMajor(own.id);
    const a = await talk(campus, [/doctorate/, /^In my major/, 'Yes, I have'], `${campus} phd yes`);
    ok(`${tag}: a PhD in his major, on his word — begun, attested, pointed to GRAD 601`, a.book?.phd?.field === own.id && a.book.phd.attested === true && a.book.phd.begun && a.point?.hall === hallOf('grad601') && has(a.said, /Doctor of Philosophy in/) && has(a.said, /GRAD 601/));
    const l = await talk(campus, [/^My doctorate/, 'Leave the doctorate'], `${campus} phd leave`);
    ok(`${tag}: …left`, !l.book?.phd);
    const other = C.MAJORS.find((m) => m.campus !== campus && m.kind !== 'professional' && !(m.also ?? []).includes(campus));
    const b = await talk(campus, [/doctorate/, 'In another field', 'A major on another campus…', peakLabel(other.campus), labelIn(other, other.campus), 'Not yet'], `${campus} phd no`);
    ok(`${tag}: a PhD in another field (${other.name}), the degree first — begun, not attested`, b.book?.phd?.field === other.id && !b.book.phd.attested && has(b.said, /the degree comes first/));
    const again = await talk(campus, [/^My doctorate/, 'How does a PhD work again?'], `${campus} phd again`);
    ok(`${tag}: …asked about again`, again.book?.phd?.field === other.id && has(again.said, /highest degree/));
    S.leavePhd();
    const j = await talk(campus, [/doctorate/, 'What about law — the J.D.?', ...(campus === 'law' ? ['Make the J.D. my major'] : ['Not now'])], `${campus} jd`);
    if (campus === 'law') ok(`${tag}: the J.D. explained in full, and taken as his major`, j.book?.major === 'jd' && has(j.said, /professional degree/) && has(j.said, /bar exam/));
    else ok(`${tag}: the J.D. — taught on Gavelrock, ask there`, has(j.said, /Gavelrock/) && j.book?.major === own.id);
  }

  // every road to a profession: walked, every step ticked, then the next step posted
  for (const p of C.pathsOfCampus(campus)) {
    fresh({ met: [met] });
    const paths = C.pathsOfCampus(campus);
    const pick = paths.length > 1 ? [new RegExp(`^${esc(p.title.replace(/^How to become /, '')).replace(/^a/, '[Aa]')}`, 'i')] : [];
    const n = p.steps.length;
    // walk all, ticking 1st and 3rd; then post the next step
    const script = [/^How do I become/, ...pick, ...[...Array(n).keys()].map((i) => (i === 0 || i === 2 ? 'I’ve done this one' : 0)), 'Put the next step on my Quest Board'];
    const r = await talk(campus, script, `${campus} path ${p.id}`);
    const ticks = S.pathTicks(p.id);
    const tomorrow = S.calendarDays()[1];
    const posted = S.deedsOn(tomorrow).map((d) => d.text);
    const asides = r.said.filter((s) => /^Step \d+ of \d+/.test(s.aside));
    ok(`${tag}: ${p.title} — ${n} steps said, two ticked, the next one on tomorrow's board`, ticks.join(',') === '0,2' && new Set(asides.map((s) => s.aside.match(/^Step (\d+)/)[1])).size === n && posted.includes(T.stepDeed(p, 1)) && T.stepDeed(p, 1).length <= 120 && S.deedsOn(tomorrow).find((d) => d.text === T.stepDeed(p, 1))?.virtues?.includes('wis'), `${ticks} ${posted.join(' / ')}`);
    // the second walk begins at the next step; untick one; tick the rest
    const second = await talk(campus, [/^How do I become/, ...pick, /^At step 2/, ...[...Array(n - 1).keys()].map((i) => (i === 1 ? 'I haven’t done this one after all' : 'I’ve done this one'))], `${campus} path ${p.id} again`);
    ok(`${tag}: …again from step 2, step 3 unticked, the rest ticked`, S.pathTicks(p.id).length === n - 1 && !S.pathTicks(p.id).includes(2) && has(second.said, /You’ve done 2 of the/));
    S.tickPath(p.id, 2, true);
    const all = await talk(campus, [/^How do I become/, ...pick, 'No, thank you'], `${campus} path ${p.id} all`);
    ok(`${tag}: …every step ticked off`, has(all.said, /every step of it already/));
  }

  // an internship and a job: steps, careers, the card of links, a deed posted
  for (const kind of ['An internship', 'A job']) {
    fresh({ met: [met] });
    const m = C.majorsOfCampus(campus, { cross: false })[0];
    S.setMajor(m.id);
    S.setMinor(C.MAJORS.find((x) => x.id !== m.id).id);
    const hunt = kind === 'An internship' ? C.JOB_HUNT.internship : C.JOB_HUNT.job;
    const r = await talk(campus, ['Help me find', kind, hunt.deeds[1]], `${campus} ${kind}`);
    const tomorrow = S.calendarDays()[1];
    const careers = C.careersOf(m.id);
    ok(`${tag}: ${kind.toLowerCase()} — every step, ${m.name}'s careers, the links' card, a deed posted in Influence`, r.said.filter((s) => /^Step /.test(s.aside)).length >= hunt.steps.length && careers.every((c) => has(r.said, new RegExp(esc(c)))) && r.cards.length === 1 && r.cards[0] === C.JOB_HUNT.links && S.deedsOn(tomorrow).some((d) => d.text === hunt.deeds[1] && d.virtues?.includes('inf')));
    const again = await talk(campus, ['Help me find', kind, hunt.deeds[1]], `${campus} ${kind} again`);
    ok(`${tag}: …posted twice, it is on the board once`, S.deedsOn(tomorrow).filter((d) => d.text === hunt.deeds[1]).length === 1 && has(again.said, /already/));
  }

  // where things are: his next class, every hall here, every other peak
  {
    fresh({ met: [met] });
    const m = C.majorsOfCampus(campus, { cross: false })[0];
    S.setMajor(m.id);
    const r = await talk(campus, ['Where do I find', 'My next class'], `${campus} where next`);
    const first = C.degreeOf(m.id)[0];
    ok(`${tag}: "my next class" — ${C.classById(first).code}, its hall pointed`, r.point?.hall === hallOf(first) && r.point.campus === C.campusOfClass(first) && has(r.said, new RegExp(esc(C.classById(first).code))) && (C.campusOfClass(first) === campus || has(r.said, /blimp/)));
    const wrong = [];
    for (const h of C.hallsOfCampus(campus)) {
      const w = await talk(campus, ['Where do I find', /^A hall here/, new RegExp(`^${esc(C.HALLS[h].name)}( —|$)`, 'i')], `${campus} hall ${h}`);
      if (!(w.point?.point === 'hall' && w.point.hall === h && w.point.campus === campus && has(w.said, new RegExp(esc(C.HALLS[h].subject))))) wrong.push(h);
    }
    ok(`${tag}: every one of its ${C.hallsOfCampus(campus).length} halls found, and pointed to`, !wrong.length, wrong.join(','));
    const far = [];
    for (const p of C.RING.filter((c) => c !== campus)) {
      const w = await talk(campus, ['Where do I find', 'Another campus', peakLabel(p)], `${campus} to ${p}`);
      if (!(w.point?.point === 'peak' && w.point.campus === p && has(w.said, /blimp/) && has(w.said, /bridge/))) far.push(p);
    }
    ok(`${tag}: the way to each of the other nine peaks, by bridge and by blimp`, !far.length, far.join(','));
  }
}

// ---- the board full: the tenth deed is taken, the eleventh is not ----
{
  fresh({ met: ['advisor:health'] });
  const max = CONFIG.quests.dailyMax;
  const tomorrow = S.calendarDays()[1];
  ok('a day holds ten deeds', max === 10);
  for (let i = 0; i < max - 1; i++) S.postDaily(`Something ${i}`, { date: tomorrow });
  ok('nine deeds sit on tomorrow before the last', S.deedsOn(tomorrow).length === max - 1);
  const tenth = S.postDaily('The tenth', { date: tomorrow });
  ok('the tenth deed is taken', !!tenth && S.deedsOn(tomorrow).length === max && S.deedsOn(tomorrow).at(-1)?.text === 'The tenth');
  ok('an eleventh deed posted directly is refused', S.postDaily('The eleventh', { date: tomorrow }) === null && S.deedsOn(tomorrow).length === max);
  const r = await talk('health', [/^How do I become/, /^A doctor/, 'Stop here', 'Put the next step on my Quest Board'], 'full');
  ok('the board full: the counselor posts nothing, and he is told so', S.deedsOn(tomorrow).length === max && S.deedsOn(tomorrow).at(-1)?.text === 'The tenth' && has(r.said, /board is full/));
}

// ---- older saves ----
for (const major of ['cs', 'software', 'english', 'engineering', 'business', 'psychology']) {
  fresh({ met: ['counselor', 'advisor:tech'] });
  S.enroll({ major, track: 'major' }); // as an older save left it: the id it was saved under
  const m = C.majorById(major);
  const r = await talk('commons', ['Where do I find', 'My next class'], `old ${major}`);
  const r2 = await talk('tech', [], `old ${major} tech`);
  ok(`an older save with major "${major}" (${m?.name}) talks and points to its next class`, m && r.point?.point === 'hall' && r2.said.some((s) => s.replies?.[0]?.includes(m.name) || s.replies?.[0] === 'Change my major'));
}
// ---- found by the review (2026-12-03): each once broken, kept here so it stays mended ----
// a stranger who chose a major on another peak before he met Maren keeps it at her first meeting
{
  fresh();
  await talk('business', [/^I’d like to choose/, 'I already have a major in mind', /^Accounting$/, /^Make /], 'stranger first');
  const r = await talk('commons', [/^Keep /], 'stranger then Maren');
  ok('a major chosen on another peak before meeting Maren: she asks, and keeps it', r.book?.major === 'accounting' && has(r.said, /I see you’ve chosen Accounting already/) && S.metProfessor('counselor') && r.point?.point === 'hall');
  fresh();
  await talk('health', [/^I’d like to choose/, 'General education for now'], 'stranger gened');
  const g = await talk('commons', [], 'stranger gened then Maren');
  ok('…and general education begun elsewhere is kept too (leaving her question keeps it)', g.book?.track === 'gened' && has(g.said, /started with general education already/));
  fresh();
  await talk('tech', [/^I’d like to choose/, 'I already have a major in mind', /^Computer Science$/, /^Make /], 'stranger change');
  const c = await talk('commons', ['Let’s look at it again', 'I already have a major in mind', /^Highstrand Commons/, /^English/, /^Make /], 'stranger changes at Maren');
  ok('…or changed there, if he likes', c.book?.major === 'english');
}
// his minor taken as his major is a minor no longer; and his major is never offered, or set, as his minor
{
  fresh({ met: ['counselor', 'advisor:business'] });
  S.setMajor('accounting');
  S.setMinor('finance');
  const r = await talk('business', [/^Change my major/, 'I already have a major in mind', /^Finance$/, /^Make /], 'minor to major');
  ok('his minor made his major: dropped as a minor, and he is told', r.book?.major === 'finance' && !r.book.minor && has(r.said, /taken it off as a minor/));
  ok('…setMinor refuses his own major', S.setMinor('finance') === false && !S.school().minor);
}
// a doctorate attested in his own major: the Graduate College is next, as she said
{
  fresh({ met: ['counselor', 'advisor:business'] });
  S.setMajor('accounting');
  const a = await talk('business', [/doctorate/, /^In my major/, 'Yes, I have'], 'attest own');
  const r = await talk('business', ['Where do I find', 'My next class'], 'attest own next');
  ok('attested in his own major: "my next class" is GRAD 601, where she pointed him', a.point?.hall === hallOf('grad601') && r.point?.hall === hallOf('grad601') && has(r.said, /GRAD 601/));
  S.setMajor('finance');
  const f = await talk('business', ['Where do I find', 'My next class'], 'attest other next');
  ok('…attested in another field: his own major’s classes are still asked of him', f.point?.hall === hallOf(C.degreeOf('finance')[0]));
}
// every major's careers, and every minor's, said within the box
{
  const long = [];
  for (const m of C.MAJORS) {
    fresh({ met: ['counselor'] });
    S.setMajor(m.id);
    S.setMinor(C.MAJORS.find((x) => x.id !== m.id).id);
    const r = await talk('commons', ['Help me find', 'A job', 'Not now'], `careers ${m.id}`);
    if (!C.careersOf(m.id).every((c) => has(r.said, new RegExp(esc(c))))) long.push(m.id);
  }
  ok(`the careers of every one of the ${C.MAJORS.length} majors named (each line checked against the box below)`, !long.length, long.join(','));
}
// a road's ticks as a hand-written save may hold them
{
  fresh();
  S.tickPath('doctor', 1);
  S.school().paths.doctor.push(99, 'x', 1, -2);
  ok('pathTicks keeps only the road’s own steps, once each', S.pathTicks('doctor').join(',') === '1');
}

// every counselor reads out any peak's roads ("A career on another campus…"): a doctor's road asked on
// the Commons, a lawyer's on Heartsease — each walked from every other peak, its first step ticked
{
  const missed = [];
  for (const here of C.RING) {
    for (const there of C.RING.filter((c) => c !== here)) {
      for (const p of C.pathsOfCampus(there)) {
        fresh({ met: ['counselor', `advisor:${here}`] });
        const role = p.title.replace(/^How to become\s+/i, '');
        const label = role[0].toUpperCase() + role.slice(1);
        const r = await talk(here, [/^How do I become/, 'A career on another campus', C.CAMPUSES[there].name, (rs) => rs.findIndex((x) => x === label || x === p.title), 'I’ve done this one', 'Stop here', 'Not now'], `${here} road ${there}/${p.id}`);
        if (!S.pathTicks(p.id).includes(0) || !has(r.said, new RegExp(`^${esc(p.title)}`))) missed.push(`${here}→${p.id}`);
      }
    }
  }
  ok('every counselor walks every other peak’s roads too', !missed.length, missed.slice(0, 6).join(','));
}
// a class whose lessons were all heard before the final tests came (an older save): "only its test is left"
{
  fresh({ met: ['counselor'] });
  S.setMajor('cs');
  const L = await import(`${W}/school/lessonLoader.js`);
  for (const id of L.lessonIds('cs101')) S.school().done = { ...(S.school().done ?? {}), [id]: '2026-12-01' };
  const r = await talk('commons', ['Where do I find', 'My next class'], 'old save, CS 101 heard');
  ok('an older save’s next class, all heard: CS 101, its final test left', has(r.said, /CS 101/) && has(r.said, /only its final test is left/));
}

// a save with none of the new fields: nothing breaks
{
  fresh({ met: ['counselor'] });
  const r = await talk('commons', [/^I’d like to choose/, 'General education for now'], 'blank');
  ok('a blank save at a second visit: general education from the menu', r.book?.track === 'gened');
}

ok(`every line fits the box (${MAX} letters) and every reply its button (${REPLY_MAX}); nothing undefined — ${lines} lines in ${talks} talks`, !bad.length, bad.slice(0, 4).join(' | '));

console.log(failed ? `\n${failed} of ${checks} failed` : `\nall ${checks} good (${talks} talks, ${lines} lines)`);
process.exitCode = failed ? 1 : 0;
