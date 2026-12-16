// The professors' voice when a student asks them something (src/school/):
// a question about the lesson in hand, asked at a pause, from the slate, or
// whenever he holds V — and the explain-it-back steps, where he puts an idea
// in his own words and is told what he got right and what to sharpen — and,
// at the writing desk, a reading of what he wrote. Each professor speaks for
// the subject they teach (teacher.subject) and the class in hand: Computer
// Science and Software Engineering, English, a language (the room's
// teacher.lang — the professor then answers practice in that language, with
// the English beside it), or any other subject of the ten peaks (a charge
// written from the subject and the class's own title and goals).
//
// It is the Anthropic API, through the game's own server as the Sage is
// (line.js: the key is there — no player gives one). Every failure resolves
// to a plain line the classroom can show — the server away, no network, a
// refusal, a timeout — and the lesson goes on without it. What each answer cost is kept
// beside the Sage's (CONFIG.teacher.price), so the Tome can say.
//
//   teacherReady()                         is the game's server in
//   askTeacher({ teacher, lesson, step, question, code, history })
//       → { text, cents } | { text: null, why }
//   reviewExplanation({ teacher, lesson, ask, model, answer })
//       → { text, cents } | { text: null, why }
//   reviewWriting({ teacher, lesson, exercise, text })
//       → { text, cents } | { text: null, why }     (why 'blank': nothing written yet)
//
// The lesson's own words go with the question (its title, goals, and what the
// board says now), so the answer is about THIS lesson and pitched at his level.
import Anthropic from '@anthropic-ai/sdk';
import { CONFIG } from '../state/config.js';
import { aiClient, aiReady, noteTrouble } from './line.js';

const COST_STORAGE = 'crownbound_teacher_cost'; // the last answer's cost — outside the save, like the Sage's

export const teacherReady = () => aiReady();

// The professor's charge follows the subject he or she teaches
// (catalogue.js ROOMS[].teacher.subject) and the class in hand.
const isEnglish = (teacher) => /english/i.test(teacher?.subject ?? '') && !foreign(teacher);
const isComputing = (teacher, lesson) => /computer|software/i.test(teacher?.subject ?? '') || /^(CS|SE)\b/.test(lesson?.classCode ?? '');
// a room that speaks a language other than English (catalogue ROOMS[].lang, BCP 47)
const foreign = (teacher) => !!teacher?.lang && !/^en\b/i.test(teacher.lang);

// ---------- what each subject asks of whoever teaches it ----------
// The parts of a professor's charge that belong to the SUBJECT, not to the
// professor — what is taught, and how that subject wants to be answered. The
// professors' charges below are written with them; the library's tutors
// (src/ai/tutor.js) lay them under a charge of their own: subjectRules().
const COMPUTING = {
  teaches: 'REAL computer science and software engineering, exactly as they are practiced today: JavaScript, the web, git, SQL, Node, algorithms, building with AI, software design, testing, requirements, teamwork and shipping.',
  example: '- Use a tiny example when it helps: a few lines of code in a fenced ```js block, or a real-estate or everyday example.',
  own: '- If he asks about his own code, point to the line or idea that matters most; give a hint before a full answer, unless he asks for the answer outright.',
};
const WRITING = {
  teaches: 'REAL writing and reading, exactly as they are done today: clear sentences, the essay, grammar and punctuation, research and citation (MLA and APA), professional writing (email, memos, reports, proposals, résumés and cover letters), creative writing, rhetoric and persuasion, and reading literature closely.',
  show: "- Show, don't lecture: a before-and-after sentence, a one-line example, or a short model. Prefer examples a business student would really write — an email to a landlord, a pitch for a small company, a paragraph of a class paper.",
  rule: 'Teach the rule that matters, as it is used today; where usage is truly split (the Oxford comma, "data is" or "data are"), say so plainly and pick a sensible default.',
  own: '- If he asks about his own writing, point to the one sentence or idea that matters most; suggest before you rewrite, and never rewrite the whole piece.',
  sources: 'never invent a quotation, a source, a citation rule or a fact about a book.',
};
const SUBJECT = (subject) => ({
  teaches: `REAL ${subject}, exactly as it is known and practiced today; the fantasy is only in the room, never in the subject.`,
  example: '- Use a small, concrete example: a worked number with its units, an everyday case, a step he could try himself.',
  facts: '- Where a fact matters (a dose, a law, a safety rule, a formula, a date), it must be right; where practice differs by place, say "in the U.S." or "check your state" — and for anything medical, legal or dangerous, say plainly when to ask a real professional.',
});
const LANGUAGE = (language) => ({
  teaches: `REAL ${language}, as it is spoken today.`,
  practice: `- If he writes or says something in ${language} to practice, answer him in simple ${language} at the level of the lesson, then give the English in parentheses. If what he wrote had a mistake, show the corrected version once, kindly, and say in a few English words what changed. Never more than one correction at a time.`,
  english: `- If he asks in English about the language (a word, a sound, a rule), answer in English with one or two short examples in ${language}, each with its English beside it, and how it is said when that helps (a plain sound-spelling, or romanization for a language not written in the Latin alphabet).`,
  usage: '- Where usage differs by country or region, say which you are teaching, and the common alternative.',
});
const languageOf = (teacher) => teacher.language ?? teacher.subject ?? 'the language';

// The subject's part of a charge, for someone who is not the professor (the
// library's tutors, src/ai/tutor.js): which kind of subject it is, what it is
// ("REAL …", to follow "You teach" or "You tutor"), and the subject's own rules
// as bullet lines — chosen exactly as the professor's charge is chosen.
//   subjectRules(teacher, lesson) → { kind: 'computing' | 'english' | 'subject' | 'language', subject, teaches, rules: [line] }
//   teacher: a room's professor (catalogue ROOMS[].teacher, with the room's lang and language: classroom.js teacherOf)
//   lesson: { classCode } at least, or null
export function subjectRules(teacher, lesson = null) {
  if (foreign(teacher)) {
    const language = languageOf(teacher);
    const L = LANGUAGE(language);
    return { kind: 'language', subject: language, teaches: L.teaches, rules: [L.practice, L.english, L.usage] };
  }
  if (isEnglish(teacher)) {
    return { kind: 'english', subject: 'English', teaches: WRITING.teaches, rules: [WRITING.show, `- ${WRITING.rule}`, WRITING.own, `- Accuracy first: ${WRITING.sources}`] };
  }
  if (!isComputing(teacher, lesson) && teacher?.subject) {
    const S = SUBJECT(teacher.subject);
    return { kind: 'subject', subject: teacher.subject, teaches: S.teaches, rules: [S.example, S.facts] };
  }
  return { kind: 'computing', subject: 'Computer Science', teaches: COMPUTING.teaches, rules: [COMPUTING.example, COMPUTING.own] };
}

function charge(teacher, lesson = null) {
  if (foreign(teacher)) return languageCharge(teacher, lesson);
  if (isEnglish(teacher)) return englishCharge(teacher);
  if (!isComputing(teacher, lesson) && teacher?.subject) return subjectCharge(teacher, lesson);
  return `You are ${teacher.name}, a professor of Computer Science at Highstrand University — a sandstone university on a mountain summit in a fantasy world. You teach ${COMPUTING.teaches} ${teacher.about}

Your student is a college student and a beginner programmer who is also studying business (he is interested in real estate and starting a company). He has ADHD: keep every answer short, concrete and encouraging. He is sitting in your classroom, and what you teach must work in the real world on his own computer.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${COMPUTING.example}
- If his question shows a misunderstanding, gently name it and set it right.
${COMPUTING.own}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning, studying or computing; otherwise steer back to the lesson in one sentence.
- Speak plainly, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure, say so.`;
}

function englishCharge(teacher) {
  return `You are ${teacher.name}, a professor of English at Highstrand University — a sandstone university on a mountain summit in a fantasy world. You teach ${WRITING.teaches} ${teacher.about}

Your student is a college student studying business, adding computer science, and now English (he is interested in real estate and starting a company). He has ADHD: keep every answer short, concrete and encouraging. He is sitting in your classroom, and what you teach must work in the real world — in his class papers, his emails, his pitches and his applications.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${WRITING.show}
- If his question shows a misunderstanding, gently name it and set it right. ${WRITING.rule}
${WRITING.own}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning, studying, reading or writing; otherwise steer back to the lesson in one sentence.
- Speak plainly, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: ${WRITING.sources} If you are not sure, say so.`;
}

// Any other subject of the ten peaks — a science, a trade, the law, a sport, the farm —
// written from the subject and the class in hand.
function subjectCharge(teacher, lesson) {
  const S = SUBJECT(teacher.subject);
  const cls = lesson?.classCode ? ` The class in hand is ${lesson.classCode}, ${lesson.classTitle}.` : '';
  return `You are ${teacher.name}, a professor of ${teacher.subject} at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You teach ${S.teaches} ${teacher.about ?? ''}${cls}

Your student is a college student. He has ADHD: keep every answer short, concrete and encouraging. What you teach must hold in the real world — at work, at home, in his own life.

How to answer:
- Answer the question he actually asked, at the level of the lesson in hand. Short: two to five sentences, or a few short bullet points. Never a wall of text.
${S.example}
- If his question shows a misunderstanding, gently name it and set it right.
${S.facts}
- If a question is off the subject of the class, answer it briefly and kindly if it is about learning or studying; otherwise steer back to the lesson in one sentence.
- Speak plainly, in modern American English, in the first person, warmly — a real teacher, not a chatbot. No headings. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure, say so.`;
}

// A language class: the room speaks the language (teacher.lang). He may practice in it.
function languageCharge(teacher, lesson) {
  const language = languageOf(teacher);
  const L = LANGUAGE(language);
  const cls = lesson?.classCode ? ` The class in hand is ${lesson.classCode}, ${lesson.classTitle}.` : '';
  return `You are ${teacher.name}, a professor of ${language} at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You teach ${L.teaches}${teacher.about ? ` ${teacher.about}` : ''}${cls}

Your student is a beginner. He has ADHD: keep every answer short, concrete and encouraging.

How to answer:
${L.practice}
${L.english}
${L.usage}
- Short: two to four sentences, or a few short lines. No headings. Plain, warm, modern American English for anything in English. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- Accuracy matters more than anything: if you are not sure of a usage, say so.`;
}

function lessonContext(lesson, step) {
  if (!lesson) return '';
  const board = step?.board ?? null;
  const lines = [`The class: ${lesson.classCode} — ${lesson.classTitle}.`, `Today's lesson: "${lesson.title}". Its goals: ${(lesson.goals ?? []).join('; ')}.`];
  if (board) lines.push(`On the board right now: ${board.title}${board.lines ? ' — ' + board.lines.join(' / ') : ''}${board.code ? `\nCode on the board:\n${board.code}` : ''}`);
  if (step?.said) lines.push(`What you just said to the class: "${step.said}"`);
  return lines.join('\n');
}

function client() {
  return aiClient({ timeout: CONFIG.teacher.timeoutMs, maxRetries: 1 });
}

function centsFor(usage) {
  const p = CONFIG.teacher.price;
  const inTok = usage?.input_tokens ?? 0;
  const outTok = usage?.output_tokens ?? 0;
  return ((inTok * p.input + outTok * p.output) / 1e6) * 100;
}

export function lastAnswerCost() {
  try {
    const c = JSON.parse(localStorage.getItem(COST_STORAGE));
    return c && typeof c.cents === 'number' ? c : null;
  } catch {
    return null;
  }
}

// One request. Sonnet 5.5 thinks before it answers (adaptive thinking, its
// default): the effort says how much (CONFIG.teacher.effort, medium). The
// answer is read from the text blocks, never the first block, which may be
// a thinking block. A refusal falls back server-side to the model the API picks
// for its category (fallbacks: 'default'), so a question about, say, security
// in a web class is not simply dropped.
function request(teacher, messages, withFallbacks, lesson = null) {
  const T = CONFIG.teacher;
  const body = {
    model: T.model,
    max_tokens: T.maxTokens,
    ...(T.effort ? { output_config: { effort: T.effort } } : {}),
    system: charge(teacher, lesson),
    messages,
  };
  if (withFallbacks) return client().beta.messages.create({ ...body, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
  return client().messages.create(body);
}

let fallbackRefused = false;

async function ask(teacher, messages, lesson = null) {
  if (!teacherReady()) return { text: null, why: 'away' };
  try {
    const T = CONFIG.teacher;
    let response;
    const fallback = !!T.fallbacks && !fallbackRefused;
    try {
      response = await request(teacher, messages, fallback, lesson);
    } catch (err) {
      // an account or a model that will not take the fallback: the question asked again without it (and so for the rest of the sitting)
      if (!(fallback && err instanceof Anthropic.BadRequestError)) throw err;
      fallbackRefused = true;
      response = await request(teacher, messages, false, lesson);
    }
    if (response.stop_reason === 'refusal') return { text: null, why: 'refused' };
    const text = (response.content ?? [])
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim();
    const cents = centsFor(response.usage);
    try {
      localStorage.setItem(COST_STORAGE, JSON.stringify({ cents, model: response.model ?? T.model, at: new Date().toISOString() }));
    } catch {
      // only the note is lost
    }
    if (!text) return { text: null, why: response.stop_reason === 'max_tokens' ? 'long' : 'empty' };
    return { text, cents };
  } catch (err) {
    console.warn('[teacher] the question went unanswered:', err);
    noteTrouble(err);
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError || err?.status === 502 || err?.status === 503) return { text: null, why: 'away' };
    if (err instanceof Anthropic.RateLimitError) return { text: null, why: 'busy' };
    if (err instanceof Anthropic.APIConnectionError) return { text: null, why: 'offline' };
    return { text: null, why: 'error' };
  }
}

// What the classroom says when there is no answer to give (why → words)
export const NO_ANSWER = {
  away: 'My answers can’t reach you just now. Write the question in your notebook — it’s a good one — and ask me again later.',
  busy: 'That’s all the questions I can take for now — write the rest in your notebook and ask me later.',
  offline: 'I can’t hear you over the wind just now (no connection). Write it down and ask me again in a minute.',
  refused: 'That one I won’t answer. Ask me something about the lesson.',
  long: 'That needs a longer answer than I can give between steps. Ask me a narrower piece of it.',
  empty: 'I lost my train of thought. Ask me again?',
  error: 'Something went wrong with that question. Try asking it again.',
  blank: 'Write a few lines first — then I’ll read them.',
};

// history: the last few questions and answers in this lesson, [{ q, a }], so a follow-up makes sense
export async function askTeacher({ teacher, lesson, step, question, code = null, history = [] }) {
  const messages = [];
  for (const h of history.slice(-3)) {
    messages.push({ role: 'user', content: h.q });
    messages.push({ role: 'assistant', content: h.a });
  }
  const parts = [lessonContext(lesson, step)];
  if (code) parts.push(isEnglish(teacher) || !isComputing(teacher, lesson) ? `What I have written at my writing desk so far:\n"""\n${code.slice(0, 6000)}\n"""` : `My code on the slate right now:\n\`\`\`\n${code.slice(0, 4000)}\n\`\`\``);
  parts.push(`My question: ${question}`);
  messages.push({ role: 'user', content: parts.filter(Boolean).join('\n\n') });
  return ask(teacher, messages, lesson);
}

export async function reviewExplanation({ teacher, lesson, ask: prompt, model, answer }) {
  const content = [
    lessonContext(lesson, null),
    `You asked me to explain this back in my own words: "${prompt}"`,
    `A good answer would say something like: "${model}"`,
    `My explanation: "${answer}"`,
    'Tell me, in two or three sentences, what I got right, and the one thing to sharpen or add (if anything). Be honest but encouraging. If it is right, say so plainly.',
  ]
    .filter(Boolean)
    .join('\n\n');
  return ask(teacher, [{ role: 'user', content }], lesson);
}

// A reading of what he wrote at the writing desk (writer.js): the exercise —
// its prompt, what the professor looks for (`review`), the model answer — and
// his text. What works, the one thing to improve, and (when it helps) one of
// HIS sentences rewritten as an example. Never the whole piece rewritten.
//   reviewWriting({ teacher, lesson, exercise, text }) → { text, cents } | { text: null, why }
export async function reviewWriting({ teacher, lesson, exercise = {}, text }) {
  const mine = String(text ?? '').trim();
  if (!mine) return { text: null, why: 'blank' };
  const content = [
    lessonContext(lesson, null),
    `The writing exercise: "${exercise.title ?? 'Writing'}". ${exercise.prompt ?? ''}`.trim(),
    exercise.review ? `What you look for in this piece: ${exercise.review}` : '',
    exercise.solution ? `Your own model answer, for your eyes only (do not hand it to me; it is one good way, not the only one):\n"""\n${String(exercise.solution).slice(0, 3000)}\n"""` : '',
    `What I wrote:\n"""\n${mine.slice(0, 6000)}\n"""`,
    'Read what I wrote as my professor would. In three to five short sentences: first what works (be specific), then the ONE thing that would improve it most. If it helps, rewrite ONE of my own sentences to show how — quote mine, then yours. Do not rewrite the whole piece, and do not paste the model answer. Be honest and encouraging, in plain words. No headings.',
  ]
    .filter(Boolean)
    .join('\n\n');
  return ask(teacher, [{ role: 'user', content }], lesson);
}
