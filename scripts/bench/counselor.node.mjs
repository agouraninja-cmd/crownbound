// The counselor at Highstrand's gate, run in plain node against a stub speech
// box (src/school/counselorTalk.js): every way through her talk — each major
// picked, general education, help picking with every combination of answers,
// and a second visit's directions for each kind of student — with every line
// within her box (118 letters). And what the catalogue promises: every open
// major sends him to its own hall and first class, every major hears of
// general education (ENG 101–104, downstairs in the Scriptorium), a major still
// being built is sent to general education, and each open degree's classes
// exist. (2026-12-03: Software Engineering added; English made general
// education as well as a major.)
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

const { counselorTalk } = await import(`${W}/school/counselorTalk.js`);
const C = await import(`${W}/school/catalogue.js`);
const S = await import(`${W}/state/state.js`);

const MAX = 118;
let failed = 0;
const ok = (what, pass, why = '') => {
  if (!pass) failed++;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
};
const long = [];

// one talk: `choices` are the replies picked, in turn (0 when they run out)
async function talk(choices, label, { fresh = true } = {}) {
  if (fresh) {
    store.clear();
    S.loadState();
  }
  const said = [];
  const t = {
    say: async (who, text, opts = {}) => {
      said.push({ text, replies: opts.replies ?? null });
      if (text.length > MAX) long.push(`[${label}] (${text.length}) ${text}`);
      if (!opts.replies) return undefined;
      const c = choices.length ? choices.shift() : 0;
      if (c >= opts.replies.length) throw new Error(`[${label}] choice ${c} of ${opts.replies.length} at "${text}"`);
      return c;
    },
    pause: async () => {},
  };
  const point = await counselorTalk(t);
  return { point, said, book: S.school() };
}
const has = (said, re) => said.some((s) => re.test(s.text));
const GE = new RegExp(`${C.codeRange(C.GEN_ED.classes)}`);

// the catalogue itself
const missing = C.MAJORS.flatMap((m) => (m.degree ?? []).filter((id) => !C.classById(id)).map((id) => `${m.id}:${id}`));
ok('every open degree is made of classes that exist', !missing.length, missing.join(', '));
ok('every open major has a degree', C.MAJORS.filter((m) => m.open).every((m) => m.degree?.length));
ok('general education is ENG 101–104', C.codeRange(C.GEN_ED.classes) === 'ENG 101–104' && C.GEN_ED.classes.every((id) => C.classById(id)));
const se = C.majorById('software');
ok('Software Engineering is open, in the Hall of Computer Science, CS 101–104 and 201–203 and six SE classes', se?.open && se.hallId === 'cs' && C.codeRange(se.degree) === 'CS 101–104, CS 201–203, SE 201–203, SE 301–303', C.codeRange(se?.degree ?? []));
ok('every SE class is taught in the Hall of Computer Science', C.CLASSES.filter((c) => c.id.startsWith('se')).every((c) => C.hallOfClass(c.id) === 'cs'));
ok('English is still a major, and its degree begins with general education', C.majorById('english')?.open && C.GEN_ED.classes.every((id, i) => C.majorById('english').degree[i] === id));

// each major picked
const menu = (await talk([0, 0], 'menu')).said.find((s) => s.text === 'Which one?')?.replies ?? [];
ok(`the majors offered (${menu.length})`, menu.length === C.MAJORS.length && menu.includes('Software Engineering') && menu.includes('English & Writing'), menu.join(' | '));
for (let i = 0; i < C.MAJORS.length; i++) {
  const m = C.MAJORS[i];
  const { point, said, book } = await talk([0, i], `pick ${m.id}`);
  const first = C.classById(C.firstClassFor({ major: m.id }));
  if (m.open) {
    ok(`${m.name}: enrolled, sent to ${C.HALLS[m.hallId].name} and ${first.code}, told of general education`,
      book?.major === m.id && point === 'hall' && C.hallFor(book) === m.hallId && has(said, new RegExp(`Start with ${first.code}`)) && has(said, GE));
  } else {
    ok(`${m.name}: still being built — sent to general education`, book?.major === m.id && C.hallFor(book) === 'en' && has(said, /still being built/) && has(said, GE) && has(said, /Start with ENG 101/));
  }
}
// general education
{
  const { said, book } = await talk([2], 'gened');
  ok('general education: enrolled, ENG 101 then ENG 102, in the Scriptorium', book?.track === 'gened' && !book.major && C.hallFor(book) === 'en' && has(said, /Start with ENG 101/) && has(said, /Then ENG 102/));
}
// help picking: every combination of answers, and each of the three last replies
let combos = 0;
const n = C.PICKING.map((q) => q.replies.length);
for (let a = 0; a < n[0]; a++) for (let b = 0; b < n[1]; b++) for (let c = 0; c < n[2]; c++) for (const last of [0, 1, 2]) {
  const { book } = await talk([1, a, b, c, last], `help ${a}${b}${c}${last}`);
  if (book?.enrolled) combos++;
}
ok(`help picking: all ${n[0] * n[1] * n[2] * 3} ways end enrolled`, combos === n[0] * n[1] * n[2] * 3);
{
  const { said } = await talk([1, 0, 0, 1, 0], 'help builder');
  ok('a builder is pointed to Computer Science or Software Engineering first', has(said, /look first at (Computer Science|Software Engineering)/), said.find((s) => /look first/.test(s.text))?.text);
}
// a second visit: directions, for a Software Engineering student, an English one, and one with no major
for (const major of ['software', 'english', null]) {
  store.clear();
  S.loadState();
  S.meetProfessor('counselor');
  S.enroll({ major, track: major ? 'major' : 'gened' });
  const { said } = await talk([0], `directions ${major}`, { fresh: false });
  ok(`directions for ${major ?? 'general education'}: the hall, and general education`, has(said, major === 'software' ? /Hall of Computer Science/ : /Scriptorium/) && has(said, GE));
}
ok(`every line fits her box (${MAX} letters)`, !long.length, long.slice(0, 3).join(' | '));

console.log(failed ? `\n${failed} failed` : '\nall good');
process.exitCode = failed ? 1 : 0;
