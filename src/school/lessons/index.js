// The lessons: one file a class, each exporting its lessons in order. Words
// only — no DOM, no Three.js — so every lesson can be read and checked in
// plain node (scripts/lessons-check.mjs runs every exercise's solution and
// starter against its own tests).
//
// THE SHAPE OF A LESSON
//
//   {
//     id: 'cs101-1',                 class id + its number, from 1
//     title: 'Talking to a Computer',
//     minutes: 12,                   about how long it takes (a session is 10–15 minutes)
//     goals: ['…', '…', '…'],        "By the end of this lesson you can…", three of them
//     steps: [ step, … ],            what happens in the classroom, in order (below)
//     recap: ['…', …],               the takeaways, three to five, said at the end
//     words: [{ term, means }, …],   the new words, for the notebook's glossary
//     homework: {
//       deed: '…',                   ≤ 80 letters: goes on the Quest Board as a deed (Wisdom)
//       how: '…',                    what to do in real life, step by step, on his own computer or on paper
//       link: 'https://…',           optional: a real free page that helps
//     },
//   }
//
// THE STEPS — each is an object with exactly one of these keys:
//
//   { say: '…', board?: BOARD }     the teacher says a line (≤ 150 letters; split a longer thought
//                                   across several says). With `board`, the slate board at the
//                                   front is wiped and written afresh as she says it.
//   { note: { prompt: '…', example?: '…' } }
//                                   she asks him to write in his notebook, in his own words
//                                   (the notebook opens with the prompt; he may skip)
//   { check: { ask: '…', replies: ['…', …], right: 1, why: '…' } }
//                                   a quick question: replies picked from (2–4), `right` the
//                                   index of the right one, `why` the explanation said after
//                                   (a wrong pick hears it too, then tries again)
//   { explain: { ask: '…', look: ['word', …], model: '…' } }
//                                   explain it back in his own words (typed or spoken). With an
//                                   AI key the teacher reads it and answers; without one his words
//                                   are kept in the notebook and `model` is shown beside them
//                                   (`look`: words a good answer usually contains)
//   { code: EXERCISE }              the slate on his desk opens full screen to work a problem —
//                                   or, for a writing exercise (kind 'write'), his writing desk
//   { pause: '…' }                  she stops and invites questions ("Any questions so far?")
//
//   BOARD = { title: '…', lines?: ['…', …], code?: '…' }
//     a slide on the slate board: a title, up to five short lines, and an
//     optional block of code (up to about 12 lines, 48 letters wide)
//
// THE EXERCISE (the slate — src/school/computer.js runs it)
//
//   {
//     title: '…',
//     kind: 'js' | 'web',           JavaScript run in a sandbox, or a web page shown in a frame
//     prompt: '…',                  what to do; `backticks` show as code, a blank line starts a new paragraph
//     starter: '…',                 the code the editor opens with
//     tests: [ TEST, … ],           all must pass
//     hints: ['…', '…', '…'],       shown one at a time on asking, the last nearly the answer
//     solution: '…',                a full answer (shown only after he asks to see it)
//     after: '…',                   optional: what the teacher says once it passes
//   }
//
//   TEST, for kind 'js' — the code is run once; then each test is judged:
//     { name: '…', logs: ['…', …] }     console.log's lines, in order, each trimmed, must be
//                                       exactly these (strings, numbers and booleans only —
//                                       an array or object is tested with `run`)
//     { name: '…', run: 'expr', expect: value }
//                                       the expression is evaluated in the code's own scope
//                                       after it has run; deep-equal to `expect` (JSON values)
//     { name: '…', uses: 'regex source', flags?: 'i' }
//                                       the code itself must match (e.g. that a loop is used)
//   TEST, for kind 'web' — the code is an HTML page (style and script inside it):
//     { name: '…', query: 'css selector' }                  such an element exists
//     { name: '…', query: 'h1', text: 'Hello' }             …and its trimmed text is exactly this
//     { name: '…', query: 'p', style: { color: 'rgb(0, 0, 255)' } }   …and its computed style
//     { name: '…', uses: 'regex source' }                   the source must match
//
// THE WRITING EXERCISE (the writing desk — src/school/writer.js; the step key
// is still `code`): he writes prose, and the checks tick as he writes.
//
//   {
//     title: '…',
//     kind: 'write',
//     prompt: '…',                  what to write, one or two sentences
//     starter: '…',                 the text the desk opens with: a flawed sentence to fix, a scaffold, or ''
//     tests: [ TEST, … ],           all must pass (judged by src/school/writecheck.js)
//     hints: ['…', '…'],            at least two, shown one at a time
//     solution: '…',                a model answer that passes every test (shown on asking)
//     review: '…',                  optional: what the professor looks for — the AI's reading uses it
//     after: '…',                   optional: what the professor says once every check passes
//   }
//
//   TEST, for kind 'write' — each has a `name` (the line beside its tick) and exactly one of:
//     { name, words: [min, max] }               the word count; either bound may be null
//     { name, sentences: [min, max] }           the sentence count
//     { name, paragraphs: [min, max] }          the paragraph count (paragraphs are split by a blank line)
//     { name, uses: 'regex source', flags?: 'i' }          the text must match
//     { name, lacks: 'regex source', flags?: 'i' }         the text must NOT match
//     { name, count: 'regex source', min?, max?, flags? }  how many matches ('g' is added; min or max given)
//   Counted exactly so:
//     words      = text.trim().split(/\s+/).filter(Boolean).length
//     sentences  = text.trim().split(SENTENCE_END).filter((s) => /[A-Za-z]/.test(s)).length
//                SENTENCE_END: a . ! or ? (and any closing quote or bracket) then a space — but not
//                the dot of a title before a name (Mr. Ms. Mrs. Dr. Prof. St. Jr. Sr.) or of e.g. / i.e. / vs.
//     paragraphs = text.trim().split(/\n\s*\n/).filter((p) => p.trim()).length
//   lessons-check.mjs judges the model answer (it must pass every test) and the
//   starter (it must not pass them all) with writecheck.js itself.
//
// THE VOICE — plain modern English, warm and direct, short sentences. Real
// computer science as it is done today (JavaScript, the browser console, VS
// Code, git and GitHub, SQL, Node), dressed lightly in the university's
// fantasy: the computer on his desk is "your slate", the hall's halls are
// sandstone. Nothing here pretends the subject is magic — it is real, and the
// homework is done on his own computer. English is the same: real writing and
// reading as they are done today (essays, email, research and citation,
// résumés, speeches, literature), at "your writing desk" in the Scriptorium,
// with homework done for real — on paper, in a document, or sent to a person.
// Software Engineering (SE 201–303, taught in the Hall of Computer Science) is
// the same again: real practice as teams do it today (design, tests, user
// stories, pull requests, sprints, CI, releases), its homework as often a talk
// with a real person or a page of a plan as code on his own computer.

import { CS101 } from './cs101.js';
import { CS102 } from './cs102.js';
import { CS103 } from './cs103.js';
import { CS104 } from './cs104.js';
import { CS201 } from './cs201.js';
import { CS202 } from './cs202.js';
import { CS203 } from './cs203.js';
import { CS301 } from './cs301.js';
import { CS302 } from './cs302.js';
import { CS303 } from './cs303.js';
import { SE201 } from './se201.js';
import { SE202 } from './se202.js';
import { SE203 } from './se203.js';
import { SE301 } from './se301.js';
import { SE302 } from './se302.js';
import { SE303 } from './se303.js';
import { ENG101 } from './eng101.js';
import { ENG102 } from './eng102.js';
import { ENG103 } from './eng103.js';
import { ENG104 } from './eng104.js';
import { ENG201 } from './eng201.js';
import { ENG202 } from './eng202.js';
import { ENG203 } from './eng203.js';
import { ENG301 } from './eng301.js';
import { ENG302 } from './eng302.js';
import { ENG303 } from './eng303.js';

export const LESSONS = {
  cs101: CS101,
  cs102: CS102,
  cs103: CS103,
  cs104: CS104,
  cs201: CS201,
  cs202: CS202,
  cs203: CS203,
  cs301: CS301,
  cs302: CS302,
  cs303: CS303,
  se201: SE201,
  se202: SE202,
  se203: SE203,
  se301: SE301,
  se302: SE302,
  se303: SE303,
  eng101: ENG101,
  eng102: ENG102,
  eng103: ENG103,
  eng104: ENG104,
  eng201: ENG201,
  eng202: ENG202,
  eng203: ENG203,
  eng301: ENG301,
  eng302: ENG302,
  eng303: ENG303,
};

export const lessonsOf = (classId) => LESSONS[classId] ?? [];
export const lessonById = (id) => {
  for (const list of Object.values(LESSONS)) {
    const l = list.find((x) => x.id === id);
    if (l) return l;
  }
  return null;
};
