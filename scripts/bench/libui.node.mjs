// The Library under the Falls in plain node (no browser, no DOM): every class's
// book compiled from its lessons (every chapter, board, box and summary), the
// further-reading shelf's shape, the study deck and its spacing, papers and
// their files, the save's library section (papers, drafts, study progress),
// and the librarian's talk run against a stub speech box (every line within
// the box's two rows, at every point of every class).
//   node scripts/bench/libui.node.mjs        exits 1 on any failure
//
// A class's lessons are fetched only when wanted (src/school/lessonLoader.js),
// so every class that has any is loaded here first; a book is then compiled,
// and a study deck dealt, without waiting — and what the library itself waits
// on (loadBook, loadStudyCards, the librarian's "read next") is tried as well.
// (and the in-game homework's save — the practice sets and the practice tests, never the real test's
// record — the notebook's Markdown of it, and school/ui.js's names: the modules with a stylesheet load
// here with it as nothing, as vite would serve it)
import { register } from 'node:module';
register(`data:text/javascript,${encodeURIComponent("export async function load(url, context, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, context); }")}`);
const W = new URL('../../src', import.meta.url).href;
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.location = { search: '', href: 'http://localhost/' };
globalThis.window = { matchMedia: () => ({ matches: true }), addEventListener() {}, removeEventListener() {} };

let fails = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) fails++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
};

const { CONFIG } = await import(`${W}/state/config.js`);
const cat = await import(`${W}/school/catalogue.js`);
const { CLASSES } = cat;
const { lessonsOf, lessonCount, lessonIds, loadAll, loadLessons, lessonById } = await import(`${W}/school/lessons/index.js`);
const { FIRST_CLASSES } = await import('../lessons-check.mjs');
const books = await import(`${W}/school/books.js`);
const study = await import(`${W}/school/study.js`);
const P = await import(`${W}/school/papers.js`);
const S = await import(`${W}/state/state.js`);
S.loadState();

// ---- the lessons, fetched a class at a time ----
// the classes that have lessons written (a class in the catalogue with none yet has an empty book)
const WRITTEN = CLASSES.filter((c) => lessonCount(c.id) > 0);
ok('before a class is fetched it has no lessons in hand, and its book no chapters', lessonsOf('cs101').length === 0 && lessonById('cs101-1') === null && books.compileBook('cs101').chapters.length === 0);
ok('…but the manifest knows how many it has, and their ids', lessonCount('cs101') > 0 && lessonIds('cs101')[0] === 'cs101-1' && lessonIds('cs101').length === lessonCount('cs101'));
const fetched101 = await books.loadBook('cs101');
ok('loadBook fetches the class and compiles its book', fetched101?.chapters.length === lessonCount('cs101') && lessonsOf('cs101').length === lessonCount('cs101') && lessonById('cs101-1')?.id === 'cs101-1');
ok('a class with no file loads as no lessons (and no error)', (await loadLessons('nope999')).length === 0 && lessonCount('nope999') === 0);
await loadAll(WRITTEN.map((c) => c.id));
const short = WRITTEN.filter((c) => lessonsOf(c.id).length !== lessonCount(c.id) || lessonsOf(c.id).some((l, i) => l.id !== lessonIds(c.id)[i] || lessonById(l.id) !== l));
ok(`every class with lessons loads, each lesson under its own id (${WRITTEN.length} of ${CLASSES.length} classes)`, !short.length, short.map((c) => c.id).slice(0, 6).join(','));
ok('the catalogue and the manifest count the same lessons', CLASSES.every((c) => c.lessons === lessonCount(c.id)), CLASSES.filter((c) => c.lessons !== lessonCount(c.id)).map((c) => c.id).slice(0, 6).join(','));

// ---- the books ----
let chapters = 0;
let pages = 0;
let extras = 0;
const bad = [];
const emptyBad = CLASSES.filter((c) => !lessonCount(c.id) && books.compileBook(c.id)?.chapters.length !== 0);
if (WRITTEN.length < CLASSES.length) ok(`${CLASSES.length - WRITTEN.length} classes have no lessons yet: each has a book with no chapters`, !emptyBad.length, emptyBad.map((c) => c.id).slice(0, 6).join(','));
for (const c of WRITTEN) {
  const b = books.compileBook(c.id);
  ok(`book ${c.id} compiles with ${c.lessons} chapters`, b && b.chapters.length === c.lessons && b.chapters.length === lessonsOf(c.id).length);
  for (const ch of b.chapters) {
    chapters++;
    pages += ch.pages.length;
    const lesson = lessonsOf(c.id)[ch.n - 1];
    if (ch.id !== lesson.id) bad.push(`${ch.id} order`);
    if (!ch.title || !ch.goals.length || !ch.recap.length || !ch.words.length || !ch.homework?.deed || !ch.homework?.how) bad.push(`${ch.id} summary parts`);
    if (ch.pages[0].kind !== 'open' || ch.pages.at(-1).kind !== 'summary') bad.push(`${ch.id} page kinds`);
    const boards = lesson.steps.filter((s) => s.board).length;
    if (ch.pages.length !== boards + 1) bad.push(`${ch.id} pages ${ch.pages.length} vs boards ${boards}`);
    // every check, exercise, note and explain made it onto a page — and every lab, problem,
    // phrase, translation and listening of the ten peaks' lessons (phrases in a row are one box)
    const want = lesson.steps.filter((s) => s.check || s.code || s.note || s.explain || s.lab || s.solve || s.phrase || s.speak || s.translate || s.listen).length;
    const got = ch.pages.reduce((n, p) => n + (p.extras ?? []).reduce((k, x) => k + (x.kind === 'phrases' ? x.items.length + x.repeats : 1), 0), 0);
    extras += got;
    if (want !== got) bad.push(`${ch.id} extras ${got}/${want}`);
    // every board line and code is on its page
    const boardsIn = lesson.steps.filter((s) => s.board).map((s) => s.board);
    boardsIn.forEach((bd, i) => {
      const pg = ch.pages[i];
      if (pg.board.title !== bd.title || pg.board.lines.length !== (bd.lines?.length ?? 0) || pg.board.code !== (bd.code ?? '')) bad.push(`${ch.id} board ${i}`);
    });
    // prose: most of what was said is kept; none of the classroom lines
    const said = lesson.steps.filter((s) => s.say).length;
    const kept = ch.pages.reduce((n, p) => n + (p.text?.length ?? 0), 0);
    if (kept < said * 0.6) bad.push(`${ch.id} prose ${kept}/${said}`);
    for (const p of ch.pages) for (const t of p.text ?? []) if (/\bslate\b|\btonight\b|\bnext time\b/i.test(t)) bad.push(`${ch.id} classroom line kept: ${t.slice(0, 50)}`);
    if (ch.pages.some((p) => p.kind === 'section' && !p.text.length && !p.extras.length && !p.board.lines.length && !p.board.code)) bad.push(`${ch.id} an empty page`);
    const md = books.chapterMarkdown(b, ch);
    if (!md.includes(ch.title) || !md.includes(ch.recap[0]) || !md.includes(ch.words[0].term) || !md.includes(ch.homework.deed)) bad.push(`${ch.id} markdown`);
  }
}
const lessonsInAll = CLASSES.reduce((n, c) => n + c.lessons, 0); // 131 since Software Engineering (2026-12-03)
ok(`all ${lessonsInAll} chapters compile with their content (${pages} pages, ${extras} boxes)`, chapters === lessonsInAll && !bad.length, bad.slice(0, 6).join('; '));
ok('chapterOf finds a lesson', books.chapterOf('cs202-3')?.chapter.n === 3 && books.chapterOf('cs202-3').book.code === 'CS 202');
ok('chapterOf refuses a stranger', books.chapterOf('cs999-1') === null && books.compileBook('nope') === null);

// where he is
ok('a newcomer starts with general education (ENG 101), as Maren says', books.currentClass({ done: [] }) === 'eng101');
ok('general education starts with its own (ENG 101 first since English opened)', books.currentClass({ done: [], track: 'gened' }) === 'eng101');
ok('a class begun is the class', books.currentClass({ done: ['cs102-1'] }) === 'cs102');
ok('a lesson left wins', books.currentClass({ done: ['cs102-1'], resume: { lesson: 'cs103-2' } }) === 'cs103');
const all101 = lessonsOf('cs101').map((l) => l.id);
ok('after CS 101, the next open class of his degree', books.currentClass({ done: all101, major: 'cs' }) === 'cs102');
ok('next chapter', books.nextChapter('cs101', ['cs101-1', 'cs101-2']) === 2 && books.nextChapter('cs101', all101) === null);
const everything = CLASSES.flatMap((c) => lessonsOf(c.id).map((l) => l.id));
ok('every class heard: none', books.currentClass({ done: everything }) === null);

// the further shelf
const ids = new Set();
const furtherBad = books.FURTHER.filter((f) => {
  const fresh = !ids.has(f.id);
  ids.add(f.id);
  let u = null;
  try {
    u = new URL(f.url);
  } catch {}
  return !fresh || !u || u.protocol !== 'https:' || !f.title || !f.author || !f.why || f.why.length > 120 || !CLASSES.some((c) => c.id === f.goes) || !f.kind;
});
ok(`the further shelf: ${books.FURTHER.length} entries, all https, each with title/author/why/class`, !furtherBad.length, furtherBad.map((f) => f.id).join(','));
// (the further shelf was stocked for the first classes, and stays as it is: a class added since has its book alone)
const shelved = CLASSES.filter((c) => FIRST_CLASSES.has(c.id));
ok(`every one of the first ${shelved.length} classes has further reading`, shelved.length === FIRST_CLASSES.size && shelved.every((c) => books.furtherFor(c.id).length > 0), shelved.filter((c) => !books.furtherFor(c.id).length).map((c) => c.id).join(','));

// ---- the study deck ----
const today = '2026-12-02';
ok('no lessons heard, no cards', study.studyCards([]).length === 0);
const heard = ['cs101-1', 'cs101-2', 'cs102-1'];
const cards = study.studyCards(heard);
const words = cards.filter((c) => c.kind === 'word');
const checks = cards.filter((c) => c.kind === 'check');
ok(`cards from heard lessons (${words.length} words, ${checks.length} checks)`, words.length > 20 && checks.length === 3 + 3 + 2);
const dealt = await study.loadStudyCards(heard);
ok('loadStudyCards fetches the classes heard and deals the same deck', dealt.length === cards.length && dealt.every((c, i) => c.id === cards[i].id));
ok('a word card once only', new Set(words.map((w) => w.term.toLowerCase())).size === words.length);
ok('card ids are unique', new Set(cards.map((c) => c.id)).size === cards.length);
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const d1 = study.drawSession(cards, {}, today, { rand });
ok('a sitting of 10', d1.cards.length === 10 && d1.fresh === cards.length && d1.due === 0);
const c0 = d1.cards.find((c) => c.kind === 'check') ?? study.drawSession(checks, {}, today, { rand }).cards[0];
const orig = checks.find((c) => c.id === c0.id);
ok('a check keeps its right answer through the shuffle', c0.replies[c0.right] === orig.replies[orig.right]);
// grading
const g1 = study.grade(undefined, true, today);
ok('knew a new card: box 1, due tomorrow', g1.box === 1 && g1.due === '2026-12-03' && g1.right === 1);
const g2 = study.grade(g1, true, '2026-12-03');
ok('knew it again: box 2, three days on', g2.box === 2 && g2.due === '2026-12-06');
const g3 = study.grade(g2, false, '2026-12-06');
ok('missed: back to box 1, due at once', g3.box === 1 && g3.due === '2026-12-06' && g3.miss === 1);
let top = undefined;
for (let i = 0; i < 9; i++) top = study.grade(top, true, today);
ok('never past the top box', top.box === study.TOP_BOX);
ok('dates roll over months', study.addDays('2026-12-30', 3) === '2027-01-02');
// due first, then new
const progress = { [cards[5].id]: { box: 2, due: '2026-12-01' }, [cards[6].id]: { box: 1, due: today }, [cards[7].id]: { box: 3, due: '2026-12-09' } };
const d2 = study.drawSession(cards, progress, today, { rand, size: 3 });
ok('due cards come first', d2.due === 2 && d2.cards.some((c) => c.id === cards[5].id) && d2.cards.some((c) => c.id === cards[6].id) && !d2.cards.some((c) => c.id === cards[7].id));
// all seen, nothing due: a look ahead
const allLater = Object.fromEntries(cards.map((c) => [c.id, { box: 3, due: '2026-12-20' }]));
const d3 = study.drawSession(cards, allLater, today, { rand });
ok('nothing due, nothing new: an empty draw', d3.cards.length === 0);
const d4 = study.drawSession(cards, allLater, today, { rand, ahead: true });
ok('…or a look ahead when asked', d4.cards.length === 10 && d4.ahead === true);
const sum = study.deckSummary(cards, progress, today);
ok('the deck summary', sum.due === 2 && sum.fresh === cards.length - 3 && sum.learned === 1);
// tally and suggestion
const res = [
  { card: { lesson: 'cs101-2', kind: 'word' }, ok: false },
  { card: { lesson: 'cs101-2', kind: 'check' }, ok: false },
  { card: { lesson: 'cs101-1', kind: 'word' }, ok: false },
  { card: { lesson: 'cs101-1', kind: 'word' }, ok: true },
];
ok('tally', study.tally(res).right === 1 && study.tally(res).missed.length === 3);
const sug = study.suggestion(res);
ok('suggests re-reading the chapter most misses came from', sug.kind === 'read' && sug.lesson === 'cs101-2' && sug.misses === 2);
ok('no misses: ask the professor', study.suggestion([{ card: {}, ok: true }]).kind === 'ask');

// ---- papers ----
const pc = P.paperFromDraft({ name: 'Rent check', lang: 'js', code: "console.log('hi');" }, 'Wat');
ok('a code paper', pc.kind === 'code' && pc.lang === 'js' && pc.author === 'Wat' && pc.where === 'Highstrand Library' && /^p/.test(pc.id) && !Number.isNaN(Date.parse(pc.printedAt)));
ok('a paper is plain data (survives JSON)', JSON.stringify(JSON.parse(JSON.stringify(pc))) === JSON.stringify(pc));
const pw = P.paperFromDraft({ name: 'My page', lang: 'web', code: '<h1>Hi</h1>' }, null);
ok('a web page paper downloads as .html', P.paperFile(pw).name === 'my-page.html' && pw.author === null);
ok('code downloads as .js', P.paperFile(pc).name === 'rent-check.js' && P.paperFile(pc).text === pc.body);
const pg = P.paperFromPage({ title: 'A letter home', body: 'Dear Mum,\nAll is well.' }, 'Wat');
ok('a page paper, signed in its file', pg.kind === 'page' && P.paperFile(pg).name === 'a-letter-home.txt' && /— Wat/.test(P.paperFile(pg).text));
ok('an empty page is no paper', P.paperFromPage({ title: '', body: '  ' }) === null);
const pn = P.paperFromNotes([{ lesson: 'cs101-1', prompt: 'What is a program?', text: 'A list of instructions.' }, { lesson: null, text: 'Buy coffee' }], (id) => (id ? 'CS 101 · Talking to a Computer' : 'Loose notes'), 'Wat');
ok('a notes paper copies the names in', pn.kind === 'notes' && pn.body.includes('## CS 101 · Talking to a Computer') && pn.body.includes('## Loose notes') && pn.body.includes('> What is a program?') && P.paperFile(pn).name.endsWith('.md'));
ok('no notes, no paper', P.paperFromNotes([], () => '') === null);
const { book: b2, chapter: ch2 } = books.chapterOf('cs101-2');
const pch = P.paperFromChapter({ title: books.chapterName(b2, ch2), body: books.chapterMarkdown(b2, ch2) }, 'Wat');
ok('a chapter paper stands alone', pch.kind === 'chapter' && pch.title === 'CS 101 · Chapter 2 — ' + ch2.title && pch.body.includes(ch2.recap[0]) && !('lesson' in pch));
ok('every paper kind is known', [pc, pg, pn, pch].every((p) => P.PAPER_KINDS.includes(p.kind)));
ok('a long title is cut to the limit', P.makePaper({ kind: 'page', title: 'x'.repeat(200), body: 'b' }).title.length === P.PAPER_TITLE_MAX);

// ---- the state section ----
ok('no papers on a blank save', S.papers().length === 0);
const kept = S.addPaper(pc);
ok('addPaper keeps it with its own id', kept && kept.id === pc.id && S.papers().length === 1);
const again = S.addPaper(pc);
ok('the same id twice gets a new one', again && again.id !== pc.id && S.papers().length === 2);
ok('addPaper refuses no paper', S.addPaper(null) === null && S.addPaper({ kind: 'scroll' }) === null && S.papers().length === 2);
const loose = S.addPaper({ kind: 'page', title: '  A   note ', body: 'hi', author: '', printedAt: 'not a date', evil: { x: 1 } });
ok('a received paper is tidied (title, author, time, no stray fields)', loose.title === 'A note' && loose.author === null && !Number.isNaN(Date.parse(loose.printedAt)) && !('evil' in loose) && loose.where === 'Highstrand Library');
ok('renamePaper', S.renamePaper(kept.id, '  Rent  checker ') && S.papers()[0].title === 'Rent checker' && !S.renamePaper(kept.id, '   ') && !S.renamePaper('nope', 'x'));
ok('removePaper', S.removePaper(again.id) && S.papers().length === 2 && !S.removePaper(again.id));
for (let i = 0; i < 70; i++) S.addPaper(P.makePaper({ kind: 'page', title: `Page ${i}`, body: 'x' }));
ok('the newest 60 kept', S.papers().length === 60 && S.papers().at(-1).title === 'Page 69' && S.papers()[0].title === 'Page 10');
const saved = JSON.parse(store.get('crownbound_save'));
ok('papers are in the save', saved.papers?.length === 60);
// drafts
ok('no drafts on a blank save', S.drafts().length === 0 && S.openDraftId() === null);
const d = S.keepDraft({ name: 'Program 1', lang: 'js', code: 'let a = 1;' });
ok('keepDraft makes one', d && /^d/.test(d.id) && d.name === 'Program 1' && d.lang === 'js' && d.code === 'let a = 1;');
S.keepDraft({ id: d.id, code: 'let a = 2;' });
ok('keepDraft changes its code, keeps its name and kind', S.drafts()[0].code === 'let a = 2;' && S.drafts()[0].name === 'Program 1' && S.drafts()[0].lang === 'js');
S.keepDraft({ id: d.id, name: '  Rent   math ' });
ok('…and renames it', S.drafts()[0].name === 'Rent math' && S.drafts()[0].code === 'let a = 2;');
const w = S.keepDraft({ name: 'Page 1', lang: 'web', code: '<p>hi</p>' });
S.setOpenDraft(w.id);
ok('the draft left open', S.openDraftId() === w.id);
for (let i = 0; i < 25; i++) S.keepDraft({ name: `x${i}`, lang: 'js', code: '' });
ok('twenty drafts at most', S.drafts().length === 20 && S.draftsFull() && S.keepDraft({ name: 'one more', lang: 'js', code: '' }) === null);
ok('removeDraft (and the open one forgotten)', S.removeDraft(w.id) && S.openDraftId() === null && S.drafts().length === 19);
ok('drafts are in the save', JSON.parse(store.get('crownbound_save')).library.drafts.length === 19);
// study progress
S.keepCard('w:program', study.grade(undefined, true, today));
S.studySessionDone();
ok('study progress kept', S.studyProgress()['w:program'].box === 1 && S.studySessions() === 1 && JSON.parse(store.get('crownbound_save')).library.study.last);

// ---- the librarian ----
const L = await import(`${W}/school/librarianTalk.js`);
// a stub speech box: answers each line with a scripted reply
function stubT(answers) {
  const said = [];
  let k = 0;
  return {
    said,
    say: async (who, text, opts = {}) => {
      said.push({ who, text, replies: opts.replies ?? null });
      if (opts.replies) {
        const a = answers[k++] ?? opts.replies.length - 1;
        return Math.min(a, opts.replies.length - 1);
      }
      return undefined;
    },
    pause: async () => {},
    // (talk.js: an ellipsis under the speaker while the promise is out; its value, or null if it fails)
    wait: async (who, promise) => {
      said.waits = (said.waits ?? 0) + 1;
      return Promise.resolve(promise).catch(() => null);
    },
    left: () => false,
  };
}
const MAX = 118;
const longest = (said) => said.reduce((m, s) => Math.max(m, s.text.length), 0);
const tooLong = (said) => said.filter((s) => s.text.length > MAX || s.replies?.some((r) => r.length > 60));
S.setHeroName('Bartholomew Ashgrove'); // a long name (20 letters)
const t1 = stubT([1]);
const p1 = await L.librarianTalk(t1);
ok('first time: he introduces himself, names the library, and is met', S.metProfessor('librarian') && t1.said.some((s) => /Aldous Penn/.test(s.text)) && t1.said.some((s) => /Library under the Falls/.test(s.text)), `${t1.said.length} lines`);
ok('…says what the library is for (shelves, carrels, computers, further reading)', ['shelf', 'carrels', 'computers', 'further-reading'].every((w) => t1.said.some((s) => s.text.includes(w))));
// (a newcomer starts with general education, ENG 101, whose book is on the Scriptorium's shelves here)
ok('…and where to start (ENG 101, on the shelves here), the book fetched while he thinks', p1 === 'hall:en' && t1.said.some((s) => /ENG 101 book, chapter 1/.test(s.text)) && !t1.said.some((s) => /isn’t kept here/.test(s.text)) && t1.said.waits === 1);
ok(`first-time lines fit the box (longest ${longest(t1.said)})`, !tooLong(t1.said).length, tooLong(t1.said).map((s) => s.text).join(' | '));
// after: every branch of the menu
const t2 = stubT([0, 0, 0, 1, 0, 2, 0, 3, 1, 2, 3]);
const p2 = await L.librarianTalk(t2);
ok('after: the menu, every branch, then goodbye', t2.said.filter((s) => s.replies?.includes('Goodbye')).length >= 5 && t2.said.some((s) => /printer’s tray/.test(s.text)));
ok(`menu lines fit the box (longest ${longest(t2.said)})`, !tooLong(t2.said).length, tooLong(t2.said).map((s) => s.text).join(' | '));
// further along: what to read next names the next chapter and a further book
S.finishLesson('cs101-1');
S.finishLesson('cs101-2');
const rn = await L.readNext();
ok('the library stocks every class', CLASSES.every((c) => L.onOurShelves(c.id)) && !L.onOurShelves('no-such-class'));
ok('read next: chapter 3 of CS 101, and a further book', rn.point === 'campus:tech' && rn.lines.some((l) => /Coppercrown bookcase on the middle floor/.test(l)) && /Chapter 3 of the CS 101 book/.test(rn.lines[0]) && rn.lines.some((l) => /further-reading/.test(l)) && rn.lines.some((l) => /Professor Wren teaches it/.test(l)), rn.lines.join(' / '));
const longLines = [];
for (const c of CLASSES) for (let i = 0; i < c.lessons; i++) {
  const done = [...CLASSES.slice(0, CLASSES.indexOf(c)).flatMap((x) => lessonsOf(x.id).map((l) => l.id)), ...lessonsOf(c.id).slice(0, i).map((l) => l.id)];
  for (const line of (await L.readNext({ done, book: { track: null } })).lines) if (line.length > MAX) longLines.push(line);
}
ok('every "read next" line, at every point of every class, fits', !longLines.length, longLines.slice(0, 3).join(' | '));
const allDone = await L.readNext({ done: everything, book: {} });
ok('every class heard: the further shelf', allDone.point === 'further' && allDone.lines.every((l) => l.length <= MAX));
const fixed = await L.librarianLines();
ok(`his fixed lines fit (${fixed.length})`, fixed.every((l) => l.length <= MAX), fixed.filter((l) => l.length > MAX).join(' | '));
const plain = [...t1.said, ...t2.said].map((s) => s.text).join(' ');
ok('plain modern English (no thee/thou/thy)', !/\b(thee|thou|thy|thine|hast|dost|art thou)\b/i.test(plain));

// ---- his whole plan: a major, a minor, a doctorate (the advising, 2026-12-03) ----
const heardAll = (...cls) => cls.flatMap((c) => lessonsOf(c).map((l) => l.id));
const genDone = heardAll('eng101', 'eng102');
ok('a major’s degree leads (Spanish: SPAN 101)', books.currentClass({ done: [], major: 'spanish' }) === 'span101');
ok('general education done, no minor: the catalogue’s order', books.currentClass({ done: genDone, track: 'gened' }) === 'cs101');
ok('general education done, a minor in Spanish: SPAN 101', books.currentClass({ done: genDone, track: 'gened', minor: 'spanish' }) === 'span101');
ok('general education done, a doctorate in Japanese: JPN 101', books.currentClass({ done: genDone, track: 'gened', phd: { field: 'japanese' } }) === 'jpn101');
ok('the minor and the doctorate without a track still count', books.currentClass({ done: genDone, minor: 'spanish' }) === 'span101');
// the study deck in the order of his plan
const deck = study.studyCards(['cs101-1', 'eng101-1']);
const planned = study.byPlan(deck, ['eng101']);
ok('the deck by his plan: his plan’s lessons first, the rest as heard', planned[0].lesson === 'eng101-1' && planned.at(-1).lesson === 'cs101-1' && planned.length === deck.length);
ok('…and with no plan the deck is as heard', study.byPlan(deck, []).every((c, i) => c === deck[i]));
// the state's plan
ok('setMajor follows an alias (engineering → mechanical)', S.setMajor('engineering') && S.school().major === 'mechanical' && S.school().track === 'major');
ok('setMajor refuses a stranger', !S.setMajor('nope') && S.school().major === 'mechanical');
S.setMinor('spanish');
S.beginPhd({ field: 'japanese', attested: true });
ok('a minor and a doctorate are kept', S.school().minor === 'spanish' && S.school().phd?.field === 'japanese' && S.school().phd.attested === true && !!S.school().phd.begun);
// (the doctorate's degree is attested — done on his word — so only the Graduate College is left of it)
ok('his program holds his major, general education, minor and the Graduate College', ['span101', 'eng101', 'grad601'].every((id) => S.myProgram().includes(id)) && !S.myProgram().includes('jpn101') && new Set(S.myProgram()).size === S.myProgram().length);
ok('…and a doctorate not attested keeps its degree in the plan', (() => { const p = cat.planOf({ major: 'mechanical', phd: { field: 'japanese' } }); return p.includes('jpn101') && p.includes('grad601'); })());
// (once GRAD 601's lessons are on the shelf)
if (lessonCount('grad601')) ok('an attested doctorate in his own major: the Graduate College comes next', books.currentClass({ done: [], major: 'japanese', phd: { field: 'japanese', attested: true } }) === 'grad601');
S.tickPath('professor', 2);
S.tickPath('professor', 0);
S.tickPath('professor', 2);
ok('tickPath keeps a sorted list once each', JSON.stringify(S.pathTicks('professor')) === '[0,2]');
S.tickPath('professor', 0, false);
S.tickPath('professor', 2, false);
ok('…and an empty one leaves the save', S.pathTicks('professor').length === 0 && !S.school().paths);
S.dropMinor();
S.leavePhd();
ok('dropMinor and leavePhd', !S.school().minor && !S.school().phd);
ok('the save keeps its version (optional fields only)', JSON.parse(store.get('crownbound_save')).saveVersion === CONFIG.saveVersion);
// the librarian, for a book kept in the archive
S.setMajor('spanish');
const far = await L.readNext({ done: [], book: S.school() });
ok('read next, a class shelved in the archive: he names its bookcase', far.point === 'campus:languages' && far.lines.some((l) => /bookcase on/.test(l)) && far.lines.every((l) => l.length <= MAX), far.lines.join(' / '));
for (const l of lessonsOf('cs101')) S.finishLesson(l.id); // (CS 101 begun above: heard to its end, so his plan leads)
const t3 = stubT([0, 0, 4]);
const p3 = await L.librarianTalk(t3);
ok('"Where do I find…" the book for SPAN 101: the languages bookcase', p3 === 'campus:languages' && /SPAN 101 book[^|]*Manytongues bookcase on the ground floor/.test(t3.said.map((s) => s.text).join(' ')) && !tooLong(t3.said).length, tooLong(t3.said).map((s) => s.text).join(' | '));
const t4 = stubT([0, 1, 4]);
await L.librarianTalk(t4);
ok('"The archive and café": directions from the reading hall', t4.said.some((s) => /far left arch/.test(s.text)) && t4.said.some((s) => /Lantern Café/.test(s.text)) && !tooLong(t4.said).length);
const farLines = [];
for (const c of CLASSES.filter((x) => x.lessons)) {
  for (const line of (await L.readNext({ done: [], book: { major: null, minor: null, phd: null, track: null, resume: { lesson: `${c.id}-1` } } })).lines) if (line.length > MAX) farLines.push(line);
}
ok('every class as his first: every line fits', !farLines.length, farLines.slice(0, 3).join(' | '));

// ---- the in-game homework: the save, the deck it shares, the notebook ----
const H = await import(`${W}/school/homework.js`);
ok('no homework on a blank school', Object.keys(S.homeworkAll()).length === 0 && S.homeworkWaiting().length === 0 && S.homeworkOf('cs101-3') === null);
ok('assignHomework: given once', S.assignHomework('cs101-3') === true && S.assignHomework('cs101-3') === false && S.homeworkOf('cs101-3')?.set === S.homeworkOf('cs101-3').set);
S.assignHomework('cs101-4');
ok('the sets waiting, the oldest first', JSON.stringify(S.homeworkWaiting()) === JSON.stringify(['cs101-3', 'cs101-4']));
const testsBefore = JSON.stringify(S.school().tests ?? null);
const xpBefore = JSON.stringify(S.getState().stats);
const coinsBefore = S.getState().coins;
const historyBefore = S.getState().history.length;
const r1 = S.recordHomework('cs101-3', { right: 3, of: 5, missed: ['c:cs101-3:x', 'w:loop'] });
ok('recordHomework: done, best kept, the misses kept', r1.first && r1.best === 3 && S.homeworkOf('cs101-3').done && S.homeworkOf('cs101-3').missed.length === 2 && !S.homeworkWaiting().includes('cs101-3'));
const r2 = S.recordHomework('cs101-3', { right: 2, of: 5, missed: [] });
ok('…a worse try keeps the best, and counts the try', !r2.first && r2.best === 3 && S.homeworkOf('cs101-3').tries === 2);
const pr = S.recordPractice('cs101', { right: 10, of: 12 });
ok('recordPractice: the best and the share to pass, as the real test’s', pr.best === 10 && pr.tries === 1 && pr.pass === 9 && pr.passed === true && S.practiceOf('cs101').best === 10);
S.recordPractice('cs101', { right: 4, of: 12 });
ok('…a worse one keeps the best', S.practiceOf('cs101').best === 10 && S.practiceOf('cs101').tries === 2);
ok('NEITHER TOUCHES THE REAL TEST’S RECORD', JSON.stringify(S.school().tests ?? null) === testsBefore && !S.school().tests?.cs101);
ok('nothing is paid: no XP, no coins, no history line', JSON.stringify(S.getState().stats) === xpBefore && S.getState().coins === coinsBefore && S.getState().history.length === historyBefore);
ok('dropHomework', S.dropHomework('cs101-4') && !S.homeworkOf('cs101-4') && !S.dropHomework('cs101-4'));
ok('a set in the save is only how it went (no questions kept)', !JSON.stringify(JSON.parse(store.get('crownbound_save')).school.homework).includes('replies'));
// a homework set's checks and words are the carrel's own cards: a miss can go back into that deck
const in101 = lessonsOf('cs101');
const set3 = H.homeworkSet('cs101-3', { lessons: in101, heard: in101.map((l) => l.id), exam: (await import(`${W}/school/lessons/index.js`)).examOf('cs101') });
const deckIds = new Set(study.studyCards(in101.map((l) => l.id)).map((c) => c.id));
const shared = set3.items.filter((it) => /^[cw]:/.test(it.id));
ok(`a set's checks and words are the study deck's own cards (${shared.length} of ${set3.items.length})`, shared.length >= 1 && shared.every((it) => deckIds.has(it.id)));
// the notebook's Markdown: the homework in the game and in real life
const nb = await import(`${W}/school/notebook.js`);
S.assignHomework('cs101-1');
const md = nb.notebookMarkdown();
ok('the Markdown: ## Homework, the practice sets in the game (waiting, done), the deeds in real life', /## Homework/.test(md) && /### In the game/.test(md) && /- CS 101 · .* — waiting since \d{4}-\d\d-\d\d/.test(md) && /- CS 101 · .* — done, best 3 of 5 \(2 times\)/.test(md) && /### In real life/.test(md) && /#### CS 101 · /.test(md));
// school/ui.js: what main.js and the tutors load
const ui = await import(`${W}/school/ui.js`);
ok('school/ui.js exports the homework’s sheets and what they are made of', ['openHomework', 'openPractice', 'openDesk', 'homeworkSet', 'lessonItems', 'judgeItem', 'practicePool', 'drawPractice', 'weakLessons'].every((n) => typeof ui[n] === 'function'));
// a map that came into the save as an array (a hand-edited or foreign save): JSON keeps no string keys of
// an array, so the writers replace it, and what they write is still there after a reload
{
  const saved = JSON.parse(store.get('crownbound_save'));
  saved.school.homework = [];
  saved.school.practice = [];
  saved.library = { ...(saved.library ?? {}), boards: [] };
  store.set('crownbound_save', JSON.stringify(saved));
  S.loadState();
  const wrote = S.assignHomework('cs101-5') && !!S.recordPractice('cs101', { right: 6, of: 12 }) && S.keepBoard('study:0', { v: 1, items: [] });
  S.loadState();
  ok('the homework, the practice tests and the boards an array in the save: what is written is kept over a reload', wrote && !!S.homeworkOf('cs101-5') && S.practiceOf('cs101')?.best === 6 && !!S.boardOf('study:0'));
}

console.log(fails ? `\n${fails} FAILED` : '\nall good');
process.exit(fails ? 1 : 0);
