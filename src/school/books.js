// The library's books (the Library under the Falls, at Highstrand): one book a
// class, each made from that class's own lessons — no AI, nothing written
// twice. A lesson is a chapter; its slate boards are the chapter's pages, the
// professor's words under each board are the page's prose, and the quick
// checks, the exercises, the notes and the explain-it-backs come along as
// "Check yourself", "Try it", "Think about it" and "Explain it". The last page
// of every chapter is its summary: what to remember, the words, the homework.
// Words only — this loads in plain node, as the lessons do.
//
// A class's lessons are fetched when they are wanted (lessonLoader.js), so a
// book is too: loadBook() waits for them. compileBook() and chapterOf() answer
// AT ONCE from what is loaded — call them after a load. Where he is in his
// studies (currentClass, nextChapter) is read from the manifest and never waits.
//
//   loadBook(classId)    → Promise<BOOK | null>   the class's lessons fetched, then its book
//   compileBook(classId) → BOOK | null        (cached) from the lessons loaded: no chapters until they are
//   chapterOf(lessonId)  → { book, chapter } | null      (null, too, for a lesson not loaded yet)
//   chapterMarkdown(book, chapter) → text      the chapter's summary as Markdown (printed, downloaded)
//   currentClass({ done, resume, track, major, minor, phd })  the class he is on, or should take next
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
//   { kind: 'try', title, lang, prompt, starter, solution }   lang 'js' | 'web' | 'write' (the writing desk's: prose)
//   { kind: 'think', prompt, example }
//   { kind: 'explain', ask, model }
//   { kind: 'lab', title, intro, steps: [{ do, see } | { do, ask, replies, right, why }], record, after }
//   { kind: 'solve', title, prompt, answer, unit, hints, solution }
//   { kind: 'phrases', items: [{ text, say, means, aloud }], repeats }   a language class's phrases in a row
//   { kind: 'translate', ask, answer, hint }
//   { kind: 'listen', text, ask, replies, right, why }

import { CLASSES, ROOMS, classById, planOf } from './catalogue.js';
import { lessonsOf, lessonById, lessonIds, lessonCount, loadLessons, classOfLesson } from './lessons/index.js';

// every shelf in the library: one a class, and the further-reading shelf
export const SHELVES = [...CLASSES.map((c) => c.id), 'further'];

// What the professor says that only makes sense in the room (her welcome, the
// desk, the slate or the writing desk in front of him, tonight's homework,
// next time): left out of the book, which is read anywhere, any time.
const CLASSROOM = /\bslate\b|\b(?:your|any|grab a) desk\b|\bwriting desk\b|\bwelcome\b|\bnext time\b|\bsee you\b|\bhomework\b|\btonight\b|\b(?:lantern|tide|ivy|tower|quill|hearth|rose|bell) room\b|questions so far/i;
// …and every classroom of the ten peaks by its name, as it is written ("Balance Room"; case
// counts — "the operating room" in a nursing lesson is the subject, "the Operating Room" is here)
const ROOM_NAMES = [...new Set(Object.values(ROOMS).map((r) => String(r.name ?? '').replace(/^the\s+/i, '').trim()).filter((n) => /\sRoom$/.test(n)))];
const IN_A_ROOM = ROOM_NAMES.length ? new RegExp(`\\b(?:${ROOM_NAMES.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`) : null;

export const forTheBook = (line) => !CLASSROOM.test(String(line ?? '')) && !IN_A_ROOM?.test(String(line ?? ''));

function extraOf(step) {
  if (step.check) {
    const c = step.check;
    return { kind: 'check', ask: c.ask, replies: [...c.replies], right: c.right, why: c.why };
  }
  if (step.code) {
    // (a writing exercise is a "Try it" too: lang 'write' — its starter and
    // model answer are prose, never coloured as code)
    const x = step.code;
    const lang = x.kind === 'web' ? 'web' : x.kind === 'write' ? 'write' : 'js';
    return { kind: 'try', title: x.title, lang, prompt: x.prompt, starter: x.starter ?? '', solution: x.solution ?? '' };
  }
  if (step.note) return { kind: 'think', prompt: step.note.prompt, example: step.note.example ?? '' };
  if (step.explain) return { kind: 'explain', ask: step.explain.ask, model: step.explain.model ?? '' };
  // the kinds of step the ten peaks brought (lessons/index.js): a lab is written up as what was
  // done and seen; a problem with its answer kept behind a fold; a language class's phrases as a
  // phrasebook (compileChapter gathers the ones in a row), its translations and its listening
  if (step.lab) {
    const l = step.lab;
    return {
      kind: 'lab', title: l.title ?? '', intro: l.intro ?? '', after: l.after ?? '', record: l.record ?? '',
      steps: (l.steps ?? []).map((x) => (x.ask ? { do: x.do ?? '', ask: x.ask, replies: [...(x.replies ?? [])], right: x.right, why: x.why ?? '' } : { do: x.do ?? '', see: x.see ?? '' })),
    };
  }
  if (step.solve) {
    const x = step.solve;
    return { kind: 'solve', title: x.title ?? '', prompt: x.prompt ?? '', answer: x.answer, unit: x.unit ?? '', hints: [...(x.hints ?? [])], solution: x.solution ?? '' };
  }
  if (step.phrase || step.speak) {
    const x = step.phrase ?? step.speak;
    return { kind: 'phrase', text: x.text ?? '', say: x.say ?? '', means: x.means ?? '', aloud: !!step.speak };
  }
  if (step.translate) {
    const x = step.translate;
    return { kind: 'translate', ask: x.ask ?? '', answer: (x.accept ?? [])[0] ?? '', hint: x.hint ?? '' };
  }
  if (step.listen) {
    const x = step.listen;
    return { kind: 'listen', text: x.text ?? '', ask: x.ask ?? '', replies: [...(x.replies ?? [])], right: x.right, why: x.why ?? '' };
  }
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
      const last = page.extras.at(-1);
      // phrases in a row are one phrasebook box: { kind: 'phrases', items, repeats }
      // (a phrase said and then said back by him is one line of it; `repeats` counts those)
      if (x?.kind === 'phrase') {
        if (last?.kind !== 'phrases') page.extras.push({ kind: 'phrases', items: [x], repeats: 0 });
        else if (!last.items.some((it) => it.text === x.text)) last.items.push(x);
        else last.repeats++;
      } else if (x) page.extras.push(x);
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
    words: (lesson.words ?? []).map((w) => ({ term: w.term, means: w.means, ...(w.say ? { say: w.say } : {}) })),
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
    campus: c.campus ?? null, // (the Tech Campus's homework is done on his own computer; the rest, in the world)
    lang: ROOMS[c.room]?.lang ?? null, // a language class: the language its phrases are in (BCP 47)
    blurb: c.blurb,
    learn: [...c.learn],
    world: c.world,
    chapters: lessonsOf(c.id).map(compileChapter),
  };
  // kept once its lessons are in (asked for before they are, it has no chapters yet and is made again)
  if (book.chapters.length || !lessonCount(c.id)) books.set(classId, book);
  return book;
}

// a class's book, its lessons fetched first
export const loadBook = (classId) => loadLessons(classId).then(() => compileBook(classId));

export function chapterOf(lessonId) {
  const lesson = lessonById(lessonId);
  if (!lesson) return null;
  const book = compileBook(classOfLesson(lessonId));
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
  if (chapter.words.length) out.push('## Words', '', ...chapter.words.map((w) => `- **${w.term}**${w.say ? ` (${w.say})` : ''} — ${w.means}`), '');
  const hw = chapter.homework;
  if (hw) {
    out.push(`## Homework: ${hw.deed}`, '', hw.how, '');
    if (hw.link) out.push(hw.link, '');
  }
  return out.join('\n').trimEnd() + '\n';
}

// ---------- where he is in his studies ----------
// (all of it from the manifest — a lesson's id is its class's id and its number — so nothing is fetched)

const finished = (classId, heard) => {
  const list = lessonIds(classId);
  return list.length > 0 && list.every((id) => heard.has(id));
};

// The class he is on: the one he left a lesson of; else one begun and not
// finished; else the first he has not finished whose classes-to-take-first he
// has, in the order of his program: an open major's degree (catalogue.js
// MAJORS[].degree — `major`, as the save keeps it), then general education,
// then his minor's classes and his doctorate's (planOf); with no open major,
// general education first. null: every class heard.
export function currentClass({ done = [], resume = null, track = null, major = null, minor = null, phd = null } = {}) {
  const heard = new Set(done);
  const left = resume?.lesson ? classOfLesson(resume.lesson) : null;
  if (left && classById(left)) return left;
  for (const c of CLASSES) {
    const n = lessonIds(c.id).filter((id) => heard.has(id)).length;
    if (n > 0 && !finished(c.id, heard)) return c.id;
  }
  const all = CLASSES.map((c) => c.id);
  // his major's degree and then general education; with no major yet, general education — a newcomer
  // too (ENG 101 here on the Commons, as Maren says, not the catalogue's first class four bridges off)
  const order = [...planOf({ major, minor, phd }), ...all];
  for (const id of order) {
    const c = classById(id);
    // (a class whose lessons are not on the shelf yet is nobody's class now)
    if (c && lessonCount(id) && !finished(id, heard) && c.needs.every((n) => finished(n, heard))) return id;
  }
  return null;
}

// the index of the first chapter of a class he has not heard (null: all heard)
export function nextChapter(classId, done = []) {
  const heard = new Set(done);
  const i = lessonIds(classId).findIndex((id) => !heard.has(id));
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

  // Software Engineering's classes (taught in the Hall of Computer Science)
  {
    id: 'refactoring-guru', goes: 'se201', kind: 'Guide', title: 'Refactoring.Guru', author: 'Alexander Shvets',
    why: 'Every common refactoring and design pattern, each explained with pictures and a before-and-after.',
    url: 'https://refactoring.guru/',
  },
  {
    id: 'clean-code-js', goes: 'se201', kind: 'Guide', title: 'Clean Code JavaScript', author: 'Ryan McDermott',
    why: 'Good names, small functions and simple design, shown in JavaScript — bad example, then good.',
    url: 'https://github.com/ryanmcdermott/clean-code-javascript',
  },
  {
    id: 'jest', goes: 'se202', kind: 'Guide', title: 'Jest: Getting Started', author: 'The Jest project',
    why: 'The testing tool used by a great many JavaScript teams. Your first real test file in ten minutes.',
    url: 'https://jestjs.io/docs/getting-started',
  },
  {
    id: 'google-review', goes: 'se202', kind: 'Guide', title: 'Code Review Developer Guide', author: 'Google',
    why: 'How Google’s engineers review code, and how to write a review comment people are glad to get.',
    url: 'https://google.github.io/eng-practices/review/',
  },
  {
    id: 'nng-heuristics', goes: 'se203', kind: 'Article', title: '10 Usability Heuristics', author: 'Jakob Nielsen (Nielsen Norman Group)',
    why: 'Ten rules of thumb for screens people can use without a manual. Check any app you build against them.',
    url: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
  },
  {
    id: 'wai-intro', goes: 'se203', kind: 'Guide', title: 'Introduction to Web Accessibility', author: 'W3C Web Accessibility Initiative',
    why: 'Why accessibility matters and what it asks of a page, from the people who write the standards.',
    url: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
  },
  {
    id: 'scrum-guide', goes: 'se301', kind: 'Guide', title: 'The Scrum Guide', author: 'Ken Schwaber and Jeff Sutherland',
    why: 'Scrum in its makers’ own words, short enough to read in one sitting.',
    url: 'https://scrumguides.org/',
  },
  {
    id: 'github-prs', goes: 'se301', kind: 'Guide', title: 'Pull Requests', author: 'GitHub Docs',
    why: 'Branches, pull requests, reviews and merging, step by step, on the site most teams use.',
    url: 'https://docs.github.com/en/pull-requests',
  },
  {
    id: 'twelve-factor', goes: 'se302', kind: 'Guide', title: 'The Twelve-Factor App', author: 'Adam Wiggins',
    why: 'Twelve short rules for building apps that deploy cleanly — config and secrets kept out of the code among them.',
    url: 'https://12factor.net/',
  },
  {
    id: 'github-actions', goes: 'se302', kind: 'Guide', title: 'GitHub Actions', author: 'GitHub Docs',
    why: 'Run your tests on every push and deploy when they pass — continuous integration, free for public projects.',
    url: 'https://docs.github.com/en/actions',
  },
  {
    id: 'swe-at-google', goes: 'se303', kind: 'Book', title: 'Software Engineering at Google', author: 'Titus Winters, Tom Manshreck and Hyrum Wright',
    why: 'How one of the biggest engineering teams works — testing, review, teamwork, releases. Free to read online.',
    url: 'https://abseil.io/resources/swe-book',
  },
  {
    id: 'keep-a-changelog', goes: 'se303', kind: 'Guide', title: 'Keep a Changelog', author: 'Olivier Lacan',
    why: 'How to write release notes people actually read: what was added, changed and fixed, version by version.',
    url: 'https://keepachangelog.com/',
  },

  // the Scriptorium's classes
  {
    id: 'elements-of-style', goes: 'eng101', kind: 'Book', title: 'The Elements of Style', author: 'William Strunk Jr. (Project Gutenberg)',
    why: 'The famous little rulebook — omit needless words, use the active voice. Free, short, and still right.',
    url: 'https://www.gutenberg.org/ebooks/37134',
  },
  {
    id: 'orwell-politics', goes: 'eng101', kind: 'Essay', title: 'Politics and the English Language', author: 'George Orwell (The Orwell Foundation)',
    why: 'Orwell’s six rules for clear English, in a short essay writers still quote today.',
    url: 'https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/',
  },
  {
    id: 'hemingway-editor', goes: 'eng101', kind: 'Tool', title: 'Hemingway Editor', author: 'Hemingway App',
    why: 'Paste in your writing: it marks long sentences, the passive voice and words you can cut.',
    url: 'https://hemingwayapp.com/',
  },
  {
    id: 'unc-writing-center', goes: 'eng102', kind: 'Guide', title: 'Tips & Tools', author: 'The Writing Center, UNC Chapel Hill',
    why: 'Short, clear handouts on every part of an essay: the thesis, the argument, introductions, conclusions.',
    url: 'https://writingcenter.unc.edu/tips-and-tools/',
  },
  {
    id: 'paul-graham-essays', goes: 'eng102', kind: 'Essays', title: 'Essays', author: 'Paul Graham',
    why: 'Plain, sharp essays on startups and thinking by a company founder — each one argues one thing.',
    url: 'https://paulgraham.com/articles.html',
  },
  {
    id: 'poetry-glossary', goes: 'eng103', kind: 'Guide', title: 'Glossary of Poetic Terms', author: 'Poetry Foundation',
    why: 'Metaphor, tone, imagery, theme — every term a close reader needs, each with examples.',
    url: 'https://www.poetryfoundation.org/learn/glossary-terms',
  },
  {
    id: 'gutenberg', goes: 'eng103', kind: 'Library', title: 'Project Gutenberg', author: 'Project Gutenberg volunteers',
    why: 'Over seventy thousand classic books, free to read and download. Practice close reading on any of them.',
    url: 'https://www.gutenberg.org/',
  },
  {
    id: 'khan-grammar', goes: 'eng104', kind: 'Course', title: 'Grammar', author: 'Khan Academy',
    why: 'Short videos and practice on every grammar point, from punctuation to agreement.',
    url: 'https://www.khanacademy.org/humanities/grammar',
  },
  {
    id: 'purdue-owl', goes: 'eng104', kind: 'Guide', title: 'Purdue Online Writing Lab (OWL)', author: 'Purdue University',
    why: 'The guide college students use: grammar, punctuation, and how to write almost anything.',
    url: 'https://owl.purdue.edu/',
  },
  {
    id: 'owl-mla', goes: 'eng201', kind: 'Guide', title: 'MLA Formatting and Style Guide', author: 'Purdue Online Writing Lab',
    why: 'How to format a paper and cite almost any source in MLA, with examples. APA is there too.',
    url: 'https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_formatting_and_style_guide.html',
  },
  {
    id: 'google-scholar', goes: 'eng201', kind: 'Tool', title: 'Google Scholar', author: 'Google',
    why: 'Search scholarly articles and books. Its “Cite” button gives you the citation in MLA or APA.',
    url: 'https://scholar.google.com/',
  },
  {
    id: 'mailchimp-style', goes: 'eng202', kind: 'Guide', title: 'Content Style Guide', author: 'Mailchimp',
    why: 'A real company’s free guide to writing for customers: voice and tone, email, and plain words.',
    url: 'https://styleguide.mailchimp.com/',
  },
  {
    id: 'indeed-career', goes: 'eng202', kind: 'Guide', title: 'Career Guide', author: 'Indeed',
    why: 'Free, practical guides and samples for résumés, cover letters and interviews.',
    url: 'https://www.indeed.com/career-advice',
  },
  {
    id: 'writing-excuses', goes: 'eng203', kind: 'Podcast', title: 'Writing Excuses', author: 'Brandon Sanderson, Mary Robinette Kowal and friends',
    why: 'Short episodes on the craft of story — character, scene, dialogue, revision — by working novelists.',
    url: 'https://writingexcuses.com/',
  },
  {
    id: 'logical-fallacies', goes: 'eng301', kind: 'Guide', title: 'Your Logical Fallacy Is', author: 'School of Thought',
    why: 'The common fallacies, each on one card with an example — learn to spot them and answer them.',
    url: 'https://yourlogicalfallacyis.com/',
  },
  {
    id: 'ted-talks', goes: 'eng301', kind: 'Talks', title: 'TED Talks', author: 'TED',
    why: 'Thousands of short talks to study: how great speakers open, build an argument, and land the end.',
    url: 'https://www.ted.com/talks',
  },
  {
    id: 'shakespeare', goes: 'eng302', kind: 'Book', title: 'The Complete Works of William Shakespeare', author: 'Project Gutenberg',
    why: 'Every play and poem, free. Read a scene out loud — it was written to be heard.',
    url: 'https://www.gutenberg.org/ebooks/100',
  },
  {
    id: 'dubliners', goes: 'eng302', kind: 'Book', title: 'Dubliners', author: 'James Joyce (Project Gutenberg)',
    why: 'Fifteen short stories, free to read: a master class in showing instead of telling.',
    url: 'https://www.gutenberg.org/ebooks/2814',
  },
  {
    id: 'oped-project', goes: 'eng303', kind: 'Guide', title: 'The OpEd Project', author: 'The OpEd Project',
    why: 'Guides to writing an op-ed and pitching it to an editor, from people who train new voices.',
    url: 'https://www.theopedproject.org/',
  },
  {
    id: 'write-usefully', goes: 'eng303', kind: 'Essay', title: 'How to Write Usefully', author: 'Paul Graham',
    why: 'A short essay on what makes writing worth reading: true, important, and as clear as you can make it.',
    url: 'https://paulgraham.com/useful.html',
  },
];

// the further shelf's books that go with a class
export const furtherFor = (classId) => FURTHER.filter((b) => b.goes === classId);
