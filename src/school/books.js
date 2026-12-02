// The library's books (the Library under the Falls, at Highstrand): one book a
// class, each made from that class's own lessons — no AI, nothing written
// twice. A lesson is a chapter; its slate boards are the chapter's pages, the
// professor's words under each board are the page's prose, and the quick
// checks, the exercises, the notes and the explain-it-backs come along as
// "Check yourself", "Try it", "Think about it" and "Explain it". The last page
// of every chapter is its summary: what to remember, the words, the homework.
// Words only — this loads in plain node, as the lessons do.
//
//   compileBook(classId) → BOOK | null        (cached)
//   chapterOf(lessonId)  → { book, chapter } | null
//   chapterMarkdown(book, chapter) → text      the chapter's summary as Markdown (printed, downloaded)
//   currentClass({ done, resume, track })      the class he is on, or should take next
//   nextChapter(classId, done) → chapter index  the first chapter he has not heard (or null)
//   FURTHER                                    the shelf of real books and courses beyond the game
//
// BOOK = { id, code, title, level, author, room, blurb, learn, world, chapters: [CHAPTER] }
// CHAPTER = { id, n, title, minutes, goals, recap, words, homework, pages: [PAGE] }
// PAGE, one of:
//   { kind: 'open', board, text: [..], extras: [..] }      the chapter's first page (its title board)
//   { kind: 'section', board, text: [..], extras: [..] }   a board, and what was said under it
//   { kind: 'summary' }                                     the chapter's last page (recap, words, homework)
// EXTRA, one of:
//   { kind: 'check', ask, replies, right, why }
//   { kind: 'try', title, lang, prompt, starter, solution }
//   { kind: 'think', prompt, example }
//   { kind: 'explain', ask, model }

import { CLASSES, ROOMS, GEN_ED, classById } from './catalogue.js';
import { lessonsOf, lessonById } from './lessons/index.js';

// every shelf in the library: one a class, and the further-reading shelf
export const SHELVES = [...CLASSES.map((c) => c.id), 'further'];

// What the professor says that only makes sense in the room (her welcome, the
// desk, the slate in front of him, tonight's homework, next time): left out of
// the book, which is read anywhere, any time.
const CLASSROOM = /\bslate\b|\b(?:your|any|grab a) desk\b|\bwelcome\b|\bnext time\b|\bsee you\b|\bhomework\b|\btonight\b|\b(?:lantern|tide|ivy|tower) room\b|questions so far/i;

export const forTheBook = (line) => !CLASSROOM.test(String(line ?? ''));

function extraOf(step) {
  if (step.check) {
    const c = step.check;
    return { kind: 'check', ask: c.ask, replies: [...c.replies], right: c.right, why: c.why };
  }
  if (step.code) {
    const x = step.code;
    return { kind: 'try', title: x.title, lang: x.kind === 'web' ? 'web' : 'js', prompt: x.prompt, starter: x.starter ?? '', solution: x.solution ?? '' };
  }
  if (step.note) return { kind: 'think', prompt: step.note.prompt, example: step.note.example ?? '' };
  if (step.explain) return { kind: 'explain', ask: step.explain.ask, model: step.explain.model ?? '' };
  return null; // a pause: nothing for the page
}

function compileChapter(lesson, i) {
  const pages = [];
  let page = null;
  for (const step of lesson.steps) {
    if (step.board) {
      page = { kind: pages.length ? 'section' : 'open', board: { title: step.board.title, lines: [...(step.board.lines ?? [])], code: step.board.code ?? '' }, text: [], extras: [] };
      pages.push(page);
    }
    if (!page) {
      // (every lesson begins with a board; this is only a guard against one that does not)
      page = { kind: 'open', board: { title: lesson.title, lines: [], code: '' }, text: [], extras: [] };
      pages.push(page);
    }
    if (step.say) {
      if (forTheBook(step.say)) page.text.push(step.say);
    } else {
      const x = extraOf(step);
      if (x) page.extras.push(x);
    }
  }
  pages.push({ kind: 'summary' });
  return {
    id: lesson.id,
    n: i + 1,
    title: lesson.title,
    minutes: lesson.minutes ?? null,
    goals: [...(lesson.goals ?? [])],
    recap: [...(lesson.recap ?? [])],
    words: (lesson.words ?? []).map((w) => ({ term: w.term, means: w.means })),
    homework: lesson.homework ? { ...lesson.homework } : null,
    pages,
  };
}

const books = new Map();

export function compileBook(classId) {
  if (books.has(classId)) return books.get(classId);
  const c = classById(classId);
  if (!c) return null;
  const teacher = ROOMS[c.room]?.teacher;
  const book = {
    id: c.id,
    code: c.code,
    title: c.title,
    level: c.level,
    author: teacher?.name ?? 'Highstrand University',
    room: ROOMS[c.room]?.name ?? '',
    blurb: c.blurb,
    learn: [...c.learn],
    world: c.world,
    chapters: lessonsOf(c.id).map(compileChapter),
  };
  books.set(classId, book);
  return book;
}

export function chapterOf(lessonId) {
  const lesson = lessonById(lessonId);
  if (!lesson) return null;
  const book = compileBook(String(lessonId).split('-')[0]);
  const chapter = book?.chapters.find((ch) => ch.id === lessonId);
  return chapter ? { book, chapter } : null;
}

// "CS 101 · Chapter 2 — Variables"
export const chapterName = (book, chapter) => `${book.code} · Chapter ${chapter.n} — ${chapter.title}`;

// The chapter's summary as Markdown: what the printer prints and the papers
// download. Everything in it is copied in (a paper must stand alone).
export function chapterMarkdown(book, chapter) {
  const out = [`# ${chapterName(book, chapter)}`, '', `_${book.title}, by ${book.author}_`, ''];
  if (chapter.goals.length) out.push('## By the end of this chapter you can', '', ...chapter.goals.map((g) => `- ${g}`), '');
  if (chapter.recap.length) out.push('## Remember', '', ...chapter.recap.map((r) => `- ${r}`), '');
  if (chapter.words.length) out.push('## Words', '', ...chapter.words.map((w) => `- **${w.term}** — ${w.means}`), '');
  const hw = chapter.homework;
  if (hw) {
    out.push(`## Homework: ${hw.deed}`, '', hw.how, '');
    if (hw.link) out.push(hw.link, '');
  }
  return out.join('\n').trimEnd() + '\n';
}

// ---------- where he is in his studies ----------

const finished = (classId, heard) => {
  const list = lessonsOf(classId);
  return list.length > 0 && list.every((l) => heard.has(l.id));
};

// The class he is on: the one he left a lesson of; else one begun and not
// finished; else the first he has not finished whose classes-to-take-first he
// has (general education begins with its own two). null: every class heard.
export function currentClass({ done = [], resume = null, track = null } = {}) {
  const heard = new Set(done);
  const left = resume?.lesson ? String(resume.lesson).split('-')[0] : null;
  if (left && classById(left)) return left;
  for (const c of CLASSES) {
    const n = lessonsOf(c.id).filter((l) => heard.has(l.id)).length;
    if (n > 0 && !finished(c.id, heard)) return c.id;
  }
  const order = track === 'gened' ? [...GEN_ED.start, ...CLASSES.map((c) => c.id)] : CLASSES.map((c) => c.id);
  for (const id of order) {
    const c = classById(id);
    if (c && !finished(id, heard) && c.needs.every((n) => finished(n, heard))) return id;
  }
  return null;
}

// the index of the first chapter of a class he has not heard (null: all heard)
export function nextChapter(classId, done = []) {
  const heard = new Set(done);
  const i = lessonsOf(classId).findIndex((l) => !heard.has(l.id));
  return i < 0 ? null : i;
}

// ---------- the further-reading shelf ----------
//
// Real books and courses, free and online, to go on with outside the game.
// Each: what it is, who made it, one line on why, the class it goes with, and
// its address (opened in a new tab). Only addresses known to be right and
// long-lived are here — a book left off is better than a link that leads
// nowhere. Grouped on the shelf by `goes` (a class id).
export const FURTHER = [
  {
    id: 'mdn-js', goes: 'cs101', kind: 'Guide', title: 'The JavaScript Guide', author: 'MDN Web Docs (Mozilla)',
    why: 'The reference working programmers keep open all day. Clear, careful, and always up to date.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
  },
  {
    id: 'javascript-info', goes: 'cs101', kind: 'Tutorial', title: 'The Modern JavaScript Tutorial', author: 'Ilya Kantor (javascript.info)',
    why: 'JavaScript from the first line to the advanced parts, one short chapter at a time, with tasks to try.',
    url: 'https://javascript.info/',
  },
  {
    id: 'eloquent', goes: 'cs101', kind: 'Book', title: 'Eloquent JavaScript', author: 'Marijn Haverbeke',
    why: 'A whole book on programming, free to read online, with a sandbox to run every example in.',
    url: 'https://eloquentjavascript.net/',
  },
  {
    id: 'mdn-learn', goes: 'cs102', kind: 'Course', title: 'Learn Web Development', author: 'MDN Web Docs (Mozilla)',
    why: 'HTML and CSS taught step by step, by the people who document the web.',
    url: 'https://developer.mozilla.org/en-US/docs/Learn',
  },
  {
    id: 'mdn-http', goes: 'cs102', kind: 'Guide', title: 'HTTP', author: 'MDN Web Docs (Mozilla)',
    why: 'Requests, responses and status codes — what really travels between a browser and a server.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
  },
  {
    id: 'freecodecamp', goes: 'cs102', kind: 'Course', title: 'freeCodeCamp', author: 'freeCodeCamp.org',
    why: 'Free, hands-on courses that build real pages in your browser, with certificates at the end.',
    url: 'https://www.freecodecamp.org/learn/',
  },
  {
    id: 'cs50x', goes: 'cs103', kind: 'Course', title: 'CS50: Introduction to Computer Science', author: 'David J. Malan, Harvard University',
    why: 'The famous Harvard course, free online. It teaches you to think like a programmer, in any language.',
    url: 'https://cs50.harvard.edu/x/',
  },
  {
    id: 'odin', goes: 'cs103', kind: 'Course', title: 'The Odin Project', author: 'The Odin Project community',
    why: 'A free path from beginner to building whole web apps, done on your own computer, like real work.',
    url: 'https://www.theodinproject.com/',
  },
  {
    id: 'missing-semester', goes: 'cs104', kind: 'Course', title: 'The Missing Semester of Your CS Education', author: 'MIT',
    why: 'The terminal, the editor and git: the everyday tools most classes never stop to teach.',
    url: 'https://missing.csail.mit.edu/',
  },
  {
    id: 'pro-git', goes: 'cs104', kind: 'Book', title: 'Pro Git', author: 'Scott Chacon and Ben Straub',
    why: 'The whole book on git, free on git’s own website. Chapters 1 to 3 are all most people need.',
    url: 'https://git-scm.com/book/en/v2',
  },
  {
    id: 'learn-git-branching', goes: 'cs104', kind: 'Game', title: 'Learn Git Branching', author: 'Peter Cottle',
    why: 'A game you play in the browser that makes branches, merges and rebases finally click.',
    url: 'https://learngitbranching.js.org/',
  },
  {
    id: 'vscode-docs', goes: 'cs104', kind: 'Guide', title: 'Visual Studio Code Documentation', author: 'Microsoft',
    why: 'How to get the most out of the editor most programmers use, from the people who make it.',
    url: 'https://code.visualstudio.com/docs',
  },
  {
    id: 'mdn-collections', goes: 'cs201', kind: 'Guide', title: 'Keyed collections: Map and Set', author: 'MDN Web Docs (Mozilla)',
    why: 'Maps and sets in JavaScript, explained with short examples you can run.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections',
  },
  {
    id: 'sqlbolt', goes: 'cs202', kind: 'Tutorial', title: 'SQLBolt', author: 'SQLBolt',
    why: 'Short interactive lessons: read a little, then write a real query against a real table.',
    url: 'https://sqlbolt.com/',
  },
  {
    id: 'select-star', goes: 'cs202', kind: 'Book', title: 'Select Star SQL', author: 'Zi Chong Kao',
    why: 'A free interactive book that teaches SQL by asking questions of one real data set.',
    url: 'https://selectstarsql.com/',
  },
  {
    id: 'mdn-fetch', goes: 'cs203', kind: 'Guide', title: 'Using the Fetch API', author: 'MDN Web Docs (Mozilla)',
    why: 'How a page asks a server for data, and what to do with the answer.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
  },
  {
    id: 'node-learn', goes: 'cs203', kind: 'Guide', title: 'Learn Node.js', author: 'The Node.js project',
    why: 'Node’s own lessons: run JavaScript on your computer and write a server that answers.',
    url: 'https://nodejs.org/en/learn',
  },
  {
    id: 'khan-algorithms', goes: 'cs301', kind: 'Course', title: 'Algorithms', author: 'Khan Academy (with Dartmouth professors)',
    why: 'Searching, sorting, recursion and Big-O, drawn out step by step, with challenges to code.',
    url: 'https://www.khanacademy.org/computing/computer-science/algorithms',
  },
  {
    id: 'anthropic-courses', goes: 'cs302', kind: 'Course', title: 'Anthropic’s Courses', author: 'Anthropic',
    why: 'Free courses from the makers of Claude: the API, prompt engineering, and giving a model tools.',
    url: 'https://github.com/anthropics/courses',
  },
  {
    id: 'anthropic-prompting', goes: 'cs302', kind: 'Tutorial', title: 'Prompt Engineering Interactive Tutorial', author: 'Anthropic',
    why: 'Nine short chapters with exercises on writing prompts that get reliable answers.',
    url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial',
  },
  {
    id: 'shape-up', goes: 'cs303', kind: 'Book', title: 'Shape Up', author: 'Ryan Singer (Basecamp)',
    why: 'A short free book on shaping an idea into something small enough to build and ship.',
    url: 'https://basecamp.com/shapeup',
  },
  {
    id: 'github-pages', goes: 'cs303', kind: 'Guide', title: 'GitHub Pages', author: 'GitHub',
    why: 'Put your site on the internet for free, straight from a GitHub repository.',
    url: 'https://docs.github.com/en/pages',
  },
];

// the further shelf's books that go with a class
export const furtherFor = (classId) => FURTHER.filter((b) => b.goes === classId);
