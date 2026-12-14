// The library's tutors (The Tutors and the Quiet Rooms, 2026-12-13): Ines, Theo
// and Hana, graduate students at their tables in the Tutors' Room of the Quiet
// Rooms (src/school/tutors.js, tutorTalk.js, tutorSheet.js). A tutor goes over a
// lesson with him, says a part of it another way, gives the next hint on his
// homework, and says what to go over before a test — through the game's own
// server, as the professors do (line.js: no player gives a key), and from the
// lesson's OWN words when the server is away. The tutor is useful with no
// server at all: every answer that cannot be had comes with written help.
//
//   tutorReady()                  the server in, and today's answers on this device not spent
//   spentToday() / lastTutorCost()   (tutorLedger.js) the device's count and the last answer's cost
//   estimateCents(system, messages)  an answer's price reckoned HIGH, before it is asked
//   lessonBrief(lesson, cls, { prof })   PURE: the lesson's own words, for the model (≤ BRIEF_MAX)
//   askTutor({ tutor, prof, cls, lesson, question, history, mine })   a question about the lesson
//   explainAgain({ tutor, prof, cls, lesson, part })      a part of it said another way
//   hintFor({ tutor, prof, cls, lesson, task, given })    the next hint, never the answer
//   prepPlan({ tutor, prof, cls, record })                 what to go over before the final test
//       each → { text, cents } | { text: null, why, written }   — never rejects; `written` is
//       the help from the lesson's own words (NO_TUTOR[why] says why, in the tutor's voice)
//   NO_TUTOR      why → the line said before the written help
//   lookUp(lesson, question) · writtenAnswer · writtenAgain · writtenHint · planFrom · partsOf ·
//   stepsOf(how) · profOf(cls) · requestBody   PURE pieces, for the sheet and the benches
//
// The charge: the tutor's own (a graduate student at a table in a quiet room,
// short answers for a student with ADHD, a hint before an answer, homework his
// to do, the 988 line, no slang), the SUBJECT's rules as the class's professor
// is given them (teacher.js subjectRules), and the lesson brief. Nothing of his
// vow, his history or his treasury is ever sent — only school data.
//
// Money: the tutor is Sonnet 5.5 at LOW effort (CONFIG.tutor: the professors'
// model and price, max_tokens under theirs, so the server needs no new rule).
// Every answer is priced before it is asked (estimateCents, reckoned high, the
// reply at its ceiling): a session's oldest exchanges are let go until it is
// under CONFIG.tutor.maxCents, and never asked at all past it ('tooDear'); and
// the device answers at most CONFIG.tutor.perDay a day ('spent'). Its own
// fallbackRefused flag (teacher.js keeps its own: a tutor's 400 never switches
// off the professors' fallbacks).
import Anthropic from '@anthropic-ai/sdk';
import { CONFIG } from '../state/config.js';
import { aiClient, aiReady, noteTrouble } from './line.js';
import { subjectRules } from './teacher.js';
import { spentToday, keepSpend, lastTutorCost, keepCost } from './tutorLedger.js';
import { ROOMS } from '../school/catalogue.js';
import { unitOf, UNITS, lessonById, lessonsOf, examOf, firstUnitLength } from '../school/lessonLoader.js';
import { passMarkFor } from '../school/progress.js';
import { plainAsk, labContext } from '../school/homework.js';

export { spentToday, lastTutorCost };

const T = () => CONFIG.tutor;
export const BRIEF_MAX = 12000; // letters of a lesson brief at most (the longest lesson is ~10,000)
export const QUESTION_MAX = 600; // as the professors' question box takes

// answers asked and not yet back: a sheet's question, "say that another way", a hint and a plan each have their
// own guard and can be out at once, so the day's cap counts them as they go, not only when they come back
let inFlight = 0;
const capReached = () => spentToday().replies + inFlight >= T().perDay;
export const tutorReady = () => aiReady() && !capReached();

// ---------- the room's professor, as the professors' charge wants him ----------

const LANG_NAMES = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' });
  } catch {
    return null;
  }
})();
const languageName = (lang) => {
  const base = String(lang ?? '').split(/[-_]/)[0];
  try {
    return LANG_NAMES?.of(base) ?? base;
  } catch {
    return base;
  }
};

// a class's professor, as classroom.js teacherOf builds him: { ...ROOMS[room].teacher, room, lang, language }
export function profOf(cls) {
  const r = ROOMS[cls?.room];
  if (!r) return null;
  return { ...r.teacher, room: cls.room, lang: r.lang ?? null, language: r.lang ? languageName(r.lang) : null };
}

// ---------- the lesson's own words, for the model ----------

const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const lessonN = (lesson) => Number(String(lesson?.id ?? '').split('-').pop()) || 0;
const answerOf = (solve) =>
  `${typeof solve.answer === 'number' ? solve.answer.toLocaleString('en-US', { maximumFractionDigits: 6 }) : solve.answer ?? ''}${solve.unit ? ` ${solve.unit}` : ''}`;
const KIND_WORD = { js: 'JavaScript', web: 'a web page', write: 'writing' };

// The lesson as the tutor reads it: who teaches it, where it falls, its goals,
// everything said and written up in order (a board's lines, a check and its
// right reply, a problem and its answer — the worked solution marked for the
// tutor's eyes only), its recap, its words and its real-life homework.
export function lessonBrief(lesson, cls, { prof = null } = {}) {
  if (!lesson) return '';
  const n = lessonN(lesson);
  const P = prof ?? profOf(cls);
  const unit = cls?.id && n ? UNITS[unitOf(cls.id, n)] : null;
  const head = [
    `The class: ${cls?.code ?? ''} — ${cls?.title ?? ''}${P?.name ? ` (taught by ${P.name})` : ''}.`,
    `The lesson: "${lesson.title}"${n ? ` (lesson ${n}${cls?.lessons ? ` of ${cls.lessons}` : ''}${unit ? `, unit: ${unit}` : ''})` : ''}.`,
    `Its goals: ${(lesson.goals ?? []).map(oneLine).join('; ')}.`,
  ];
  const says = [];
  const rest = [];
  for (const s of lesson.steps ?? []) {
    if (s.say) {
      const b = s.board;
      says.push(`- ${oneLine(s.say)}${b ? `\n  [The board: ${oneLine(b.title)}${b.lines?.length ? ' — ' + b.lines.map(oneLine).join(' / ') : ''}]${b.code ? `\n  Code on the board:\n${String(b.code).trim()}` : ''}` : ''}`);
    } else if (s.check) {
      const c = s.check;
      rest.push(`- A quick check: ${oneLine(c.ask)} The right reply: "${oneLine(c.replies?.[c.right])}". Why: ${oneLine(c.why)}`);
    } else if (s.explain) {
      rest.push(`- Explain it back: ${oneLine(s.explain.ask)} A good answer: ${oneLine(s.explain.model)}`);
    } else if (s.note) {
      rest.push(`- A note for his notebook: ${oneLine(s.note.prompt)}`);
    } else if (s.solve) {
      const v = s.solve;
      rest.push(`- A worked problem, "${oneLine(v.title)}": ${oneLine(v.prompt)} The answer: ${answerOf(v)}. Its hints: ${(v.hints ?? []).map(oneLine).join(' | ')}. The worked solution (for your eyes only — lead him to it, do not hand it over): ${oneLine(v.solution)}`);
    } else if (s.lab) {
      const L = s.lab;
      const steps = (L.steps ?? []).map((st) => (st.ask ? `${oneLine(st.do)} → asked: ${oneLine(st.ask)} (right: "${oneLine(st.replies?.[st.right])}")` : `${oneLine(st.do)} → ${oneLine(st.see)}`));
      rest.push(`- A lab, "${oneLine(L.title)}": ${oneLine(L.intro)} Steps: ${steps.join('; ')}.${L.after ? ` After: ${oneLine(L.after)}` : ''}`);
    } else if (s.code) {
      const x = s.code;
      rest.push(`- An exercise (${KIND_WORD[x.kind] ?? 'practice'}), "${oneLine(x.title)}": ${oneLine(x.prompt).slice(0, 600)}`);
    } else if (s.phrase || s.speak) {
      const p = s.phrase ?? s.speak;
      rest.push(`- A phrase: ${p.text}${p.say ? ` (said ${p.say})` : ''} — ${p.means}`);
    } else if (s.translate) {
      rest.push(`- Translate: ${oneLine(s.translate.ask)} One right answer: ${s.translate.accept?.[0] ?? ''}`);
    } else if (s.listen) {
      const l = s.listen;
      rest.push(`- Listening: "${l.text}" — ${oneLine(l.ask)} (right: "${oneLine(l.replies?.[l.right])}")`);
    }
  }
  const tail = [
    `The recap: ${(lesson.recap ?? []).map(oneLine).join(' ')}`,
    lesson.words?.length ? `The words: ${lesson.words.map((w) => `${w.term}${w.say ? ` (${w.say})` : ''} — ${oneLine(w.means)}`).join('; ')}.` : '',
    lesson.homework ? `The real-life homework: ${oneLine(lesson.homework.deed)}. How: ${oneLine(lesson.homework.how)}${lesson.homework.link ? ` (${lesson.homework.link})` : ''}` : '',
  ].filter(Boolean);
  const build = (saysShown) =>
    [head.join('\n'), saysShown.length ? `What was taught, in order:\n${saysShown.join('\n')}` : '', rest.length ? `What he did in class:\n${rest.join('\n')}` : '', tail.join('\n')]
      .filter(Boolean)
      .join('\n\n');
  let brief = build(says);
  // a long lesson: the boards kept and the plain lines let go, then cut short
  if (brief.length > BRIEF_MAX) brief = build(says.filter((s) => s.includes('[The board:')));
  if (brief.length > BRIEF_MAX) brief = `${brief.slice(0, BRIEF_MAX - 1)}…`;
  return brief;
}

// a whole class, briefly (for a plan before the final test): each lesson's title and recap
export function classBrief(cls, lessons, { prof = null } = {}) {
  const P = prof ?? profOf(cls);
  const lines = (lessons ?? []).map((l) => `${lessonN(l)}. "${l.title}" — ${(l.recap ?? []).map(oneLine).join(' ')}`);
  let text = `The class: ${cls?.code ?? ''} — ${cls?.title ?? ''}${P?.name ? ` (taught by ${P.name})` : ''}. Its lessons and what each comes to:\n${lines.join('\n')}`;
  if (text.length > BRIEF_MAX) text = `${text.slice(0, BRIEF_MAX - 1)}…`;
  return text;
}

// ---------- the charge ----------

export function tutorCharge({ tutor, prof, cls }) {
  const R = subjectRules(prof ?? {}, { classCode: cls?.code ?? '' });
  return `You are ${tutor.name}, a graduate student who tutors at Highstrand University — a university of ten campuses on mountain peaks in a fantasy world. You tutor ${tutor.field}. In your own words: "${tutor.about}" You stand at your table in the Tutors' Room of the Quiet Rooms, a closed-off wing of the Library under the Falls. There is no board at your table (the whiteboards are in the two study rooms across the passage), so explain in words.

Right now you are helping him with ${cls?.code ?? 'a class'}, ${cls?.title ?? ''}, which ${prof?.name ?? 'a professor'} teaches. You tutor ${R.teaches} Students come to you to go over what was taught, to practice it, to get ready for the class's final test, and to get unstuck on their homework.

Your student is a college student. He has ADHD: keep every answer short, concrete and encouraging.

How you tutor:
- Teach from the lesson below: its words, its examples, its order. If he asks about something it does not cover, answer briefly and say it goes beyond the lesson.
- Short: two to five sentences, or a few short bullet points. Never a wall of text. No headings.
- Ask before you tell. When he is stuck, give ONE hint or ONE question that points the way; give the whole answer only when he asks for it outright or has already tried twice.
- Homework is his to do. Help him see the next step and check his reasoning; never do the whole of it for him.
- Test prep: you do not know the final test's questions and never pretend to. Quiz him on the lesson's ideas and name what to go over again.
- If his question or his answer shows a misunderstanding, gently name it and set it right.
${R.rules.join('\n')}
- Speak plainly, in modern American English, in the first person, warmly — a real tutor, not a chatbot. Never mention that you are an AI model. No slang (never "for real", "super", "gonna", "awesome").
- If he says something that sounds like real trouble — that he might hurt himself, or is in danger — answer kindly and plainly, and urge him to talk to someone he trusts today, or to call or text 988 (in the US) to reach someone right away.
- Accuracy matters more than anything: if you are not sure, say so.`;
}

// ---------- what an answer costs ----------

export function centsFor(inputTokens, outputTokens) {
  const p = T().price;
  return ((inputTokens * p.input + outputTokens * p.output) / 1e6) * 100;
}
const textOf = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.map((b) => b?.text ?? '').join('') : '');
// a text's tokens reckoned HIGH: three plain letters a token (English runs about four), and every
// other character a token of its own — Japanese, Chinese, Hindi or Arabic run near a token a
// character, so three to a token would price a language class's session at half what it costs
export function tokensIn(text) {
  let plain = 0;
  let other = 0;
  for (const ch of String(text ?? '')) ch.charCodeAt(0) < 128 ? plain++ : other++;
  return Math.ceil(plain / 3) + other;
}
// reckoned HIGH: the tokens as above, framing, and the reply at its ceiling. (It bounds ONE attempt: a decline
// that falls back to another model bills a second, which billedTokens counts once the answer is back.)
export function estimateCents(system, messages) {
  const tokens = tokensIn(textOf(system)) + messages.reduce((n, m) => n + tokensIn(textOf(m.content)), 0);
  return centsFor(tokens + 16 + messages.length * 8, T().maxTokens);
}
// The body as the server will measure it, in bytes. The server refuses a body over its MAX_BODY
// (server/aiproxy.js: 64 KB) with a 413, and a language class's session — three bytes a character
// of Japanese — could pass it under the price: kept under BODY_MAX, a margin below.
export const BODY_MAX = 56 * 1024;
const utf8 = typeof TextEncoder === 'function' ? new TextEncoder() : null;
export const bodyBytes = (system, messages) => {
  const json = JSON.stringify(requestBody(system, messages, { withFallbacks: true }));
  return utf8 ? utf8.encode(json).length : json.length * 3;
};

// ---------- the request ----------

const withFallbacksAllowed = () => !!T().fallbacks && !/haiku/i.test(T().model); // (Haiku 5.5 has no server-side fallback)

// the body as it goes over the wire (the SDK turns `betas` into a header) — the server's refuseBody takes it
export function requestBody(system, messages, { withFallbacks = withFallbacksAllowed() } = {}) {
  const t = T();
  return {
    model: t.model,
    max_tokens: t.maxTokens,
    ...(t.effort ? { output_config: { effort: t.effort } } : {}),
    // (no `thinking`: Sonnet 5.5 thinks adaptively by default, and `thinking: disabled` is a 400 there)
    system,
    messages,
    ...(withFallbacks ? { fallbacks: 'default' } : {}),
  };
}

const client = () => aiClient({ timeout: T().timeoutMs, maxRetries: 0 }); // the written help is the retry

function request(system, messages, withFallbacks) {
  const body = requestBody(system, messages, { withFallbacks });
  if (withFallbacks) return client().beta.messages.create({ ...body, betas: ['server-side-fallback-2026-07-01'] });
  return client().messages.create(body);
}

// What an answer was billed: with the fallback on, a decline that falls back bills both attempts, and the
// top-level usage covers only the attempt that answered — usage.iterations holds each (both Sonnets are
// priced alike, so the tutor's price stands for either)
export function billedTokens(usage) {
  const each = Array.isArray(usage?.iterations) && usage.iterations.length ? usage.iterations : [usage ?? {}];
  return each.reduce((t, u) => ({ inTok: t.inTok + (Number(u?.input_tokens) || 0), outTok: t.outTok + (Number(u?.output_tokens) || 0) }), { inTok: 0, outTok: 0 });
}

let fallbackRefused = false; // this module's own (never teacher.js's)
export const tutorFallbackRefused = () => fallbackRefused;

// One answer: priced, counted, asked, read from its TEXT blocks. → { text, cents } | { text: null, why }
async function ask(system, messages) {
  if (!aiReady()) return { text: null, why: 'away' };
  if (capReached()) return { text: null, why: 'spent' };
  let msgs = messages;
  // a long session: its oldest exchanges let go until the answer is priced under the limit, and its
  // body fits the server's (a body over it would be refused, and every question after it too)
  while (msgs.length > 1 && (estimateCents(system, msgs) >= T().maxCents || bodyBytes(system, msgs) > BODY_MAX)) msgs = msgs.slice(2);
  if (estimateCents(system, msgs) >= T().maxCents || bodyBytes(system, msgs) > BODY_MAX) return { text: null, why: 'tooDear' };
  inFlight++;
  try {
    let response;
    const fallback = withFallbacksAllowed() && !fallbackRefused;
    try {
      response = await request(system, msgs, fallback);
    } catch (err) {
      // an account or a model that will not take the fallback: asked again without it (and so for the rest of the sitting)
      if (!(fallback && err instanceof Anthropic.BadRequestError)) throw err;
      fallbackRefused = true;
      response = await request(system, msgs, false);
    }
    const { inTok, outTok } = billedTokens(response.usage);
    const cents = centsFor(inTok, outTok);
    keepSpend(cents);
    keepCost({ cents, model: response.model ?? T().model, inTok, outTok });
    if (response.stop_reason === 'refusal') return { text: null, why: 'refused' };
    const text = (response.content ?? [])
      .filter((b) => b?.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim();
    if (!text) return { text: null, why: response.stop_reason === 'max_tokens' ? 'long' : 'empty' };
    // stopped at its ceiling mid-answer: shown as cut, never as a whole answer (nor sent back as one)
    if (response.stop_reason === 'max_tokens') return { text: `${text}…`, cents, cut: true };
    return { text, cents };
  } catch (err) {
    console.warn('[tutor] no answer:', err);
    // given up on at the timeout, it is still answered and paid for on the server (a sleeping one can take that
    // long to wake): counted as an answer at its estimate, which is reckoned high
    if (err instanceof Anthropic.APIConnectionTimeoutError) keepSpend(estimateCents(system, msgs));
    noteTrouble(err);
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError || err?.status === 502 || err?.status === 503) return { text: null, why: 'away' };
    if (err instanceof Anthropic.RateLimitError) return { text: null, why: 'busy' };
    if (err instanceof Anthropic.APIConnectionError) return { text: null, why: 'offline' };
    return { text: null, why: 'error' };
  } finally {
    inFlight--;
  }
}

// What the tutor says when there is no answer to give (why → her words), before the written help
export const NO_TUTOR = {
  away: 'I can’t look anything up just now, so here’s what I have in my own notes.',
  busy: 'I can’t look anything more up for a little while. Here’s what I have in my own notes.',
  offline: 'The connection dropped before I could answer. Here’s what my notes say — ask me again in a minute.',
  refused: 'That one I can’t help with. Here’s what my notes say about the lesson.',
  long: 'That needs a longer answer than I can give at this table. Ask me a narrower piece of it. For now, my notes:',
  cut: 'That’s as far as I can take it at this table. Ask me a narrower piece of it.', // (under an answer cut short)
  empty: 'I lost my train of thought. Here’s what my notes say — then ask me again?',
  error: 'Something went wrong with that one. Here’s what my notes say; try asking again.',
  blank: 'Ask me something first — a word, a step, anything about the lesson.',
  spent: 'I’ve looked up all I can for today on this device. My notes still work, though — here they are.',
  tooDear: 'That would take more looking up than I can do at once. Ask a shorter question — for now, my notes:',
};

// ---------- the lesson's own words, looked up (no server) ----------

const STOP = new Set(
  'a an the and or but if then so of to in on at by for with from into onto about as is are was were be been being am do does did done have has had having it its this that these those there here what which who whom whose when where why how i me my mine you your yours we our us he him his she her they them their can could would should will shall may might must not no yes than too very just also only even more most less much many some any each every all both either neither one two three get got make made use used like way thing things lot please tell explain mean means meant say said know does doesnt dont isnt im ive whats hows really still again help understand question'.split(' ')
);
const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function stem(w) {
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 4 && /(s|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}
export const wordsOf = (s) => [...new Set((fold(s).replace(/['’]s\b/g, '').match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 1 && !STOP.has(w)).map(stem))];

// of some texts, the one sharing most words with these (its index, or -1 when none shares any)
function bestIndex(texts, its) {
  let best = -1;
  let most = 0;
  texts.forEach((t, i) => {
    const n = wordsOf(t).filter((w) => its.includes(w)).length;
    if (n > most) [best, most] = [i, n];
  });
  return best;
}
const bestOverlap = (texts, its) => {
  const i = bestIndex(texts, its);
  return i < 0 ? null : oneLine(texts[i]);
};

// every line of a lesson that could answer something, with the board it stands under
function candidates(lesson) {
  const out = [];
  let board = null;
  const push = (text, extra = {}) => {
    const t = oneLine(text);
    if (t) out.push({ text: t, board, ...extra });
  };
  (lesson.steps ?? []).forEach((s, i) => {
    if (s.board) board = oneLine(s.board.title);
    if (s.say) push(s.say, { step: i });
    if (s.board) push(`${oneLine(s.board.title)}: ${(s.board.lines ?? []).map(oneLine).join(' / ')}`, { step: i, isBoard: true });
    if (s.check) push(`${s.check.why}`, { step: i, ask: s.check.ask, reveals: s.check.replies?.[s.check.right] });
    if (s.explain) push(s.explain.model, { step: i, ask: s.explain.ask });
    if (s.solve) push(`${s.solve.prompt}`, { step: i, ask: s.solve.prompt });
    if (s.lab) {
      push(s.lab.intro, { step: i });
      for (const st of s.lab.steps ?? []) if (st.see) push(`${st.do} ${st.see}`, { step: i });
      if (s.lab.after) push(s.lab.after, { step: i });
    }
    const p = s.phrase ?? s.speak;
    if (p) push(`${p.text} — ${p.means}`, { step: i });
  });
  for (const r of lesson.recap ?? []) out.push({ text: oneLine(r), board: null, recap: true });
  for (const w of lesson.words ?? []) out.push({ text: `${w.term}: ${oneLine(w.means)}`, board: null, word: w.term });
  return out;
}

// The lesson lines most like the question: { lines, board, found } — `found` false when nothing
// matched and the recap is given instead. `avoid`: an ask whose own lines are left out, and words
// a line may not hold (a hint must not hand over the right reply).
export function lookUp(lesson, question, { avoid = null, max = 3 } = {}) {
  if (!lesson) return { lines: [], board: null, found: false };
  const want = wordsOf(question);
  const all = candidates(lesson).filter((c) => {
    if (!avoid) return true;
    if (avoid.ask && c.ask && fold(c.ask) === fold(avoid.ask)) return false;
    for (const w of avoid.words ?? []) if (w && String(w).trim().length >= 3 && fold(c.text).includes(fold(w).trim())) return false;
    return true;
  });
  if (want.length && all.length) {
    const sets = all.map((c) => new Set(wordsOf(c.text)));
    const df = new Map();
    for (const s of sets) for (const w of s) df.set(w, (df.get(w) ?? 0) + 1);
    const scored = all
      .map((c, i) => {
        let score = 0;
        for (const w of want) if (sets[i].has(w)) score += Math.log(1 + all.length / (df.get(w) ?? 1));
        if (c.board && wordsOf(c.board).some((w) => want.includes(w))) score += 0.3;
        if (c.isBoard) score += 0.1;
        return { c, score, i };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.i - b.i);
    if (scored.length) {
      const picked = [];
      for (const x of scored) {
        if (picked.length >= max) break;
        if (picked.some((p) => p.text === x.c.text)) continue;
        picked.push(x.c);
      }
      // (said in the lesson's own order)
      picked.sort((a, b) => all.indexOf(a) - all.indexOf(b));
      return { lines: picked.map((p) => p.text), board: picked.find((p) => p.board)?.board ?? null, found: true };
    }
  }
  return { lines: (lesson.recap ?? []).slice(0, max).map(oneLine), board: null, found: false };
}

// a written answer to a question: what the lesson says about it
export function writtenAnswer(lesson, question) {
  if (!lesson) return 'Pick a lesson at the top, and I’ll tell you what it says about that.';
  const r = lookUp(lesson, question);
  if (!r.found) return `The lesson doesn’t speak to that directly. Here’s the heart of it:\n\n${r.lines.join('\n\n')}`;
  return `Here’s what the lesson says about that:\n\n${r.lines.join('\n\n')}${r.board ? `\n\n(It’s on the board “${r.board}”.)` : ''}`;
}

// ---------- a lesson's parts, gone over one at a time ----------

// [{ id, kind: 'goals' | 'board' | 'solve' | 'explain' | 'lab' | 'words' | 'recap', … }]
//   board: { title, lines, code, said: [the lines said from it to the next board] }
export function partsOf(lesson) {
  if (!lesson) return [];
  const parts = [{ id: 'goals', kind: 'goals', title: 'What this lesson is for', lines: (lesson.goals ?? []).map(oneLine) }];
  let cur = null;
  let b = 0;
  let v = 0;
  let e = 0;
  let l = 0;
  (lesson.steps ?? []).forEach((s, at) => {
    if (s.board) {
      if (cur) cur.to = at;
      cur = { id: `b:${b++}`, kind: 'board', title: oneLine(s.board.title), lines: (s.board.lines ?? []).map(oneLine), code: s.board.code ?? '', said: [], at, to: (lesson.steps ?? []).length };
      parts.push(cur);
    }
    if (s.say && cur) cur.said.push(oneLine(s.say));
    if (s.solve) parts.push({ id: `s:${v++}`, kind: 'solve', ...s.solve, title: oneLine(s.solve.title) });
    if (s.explain) parts.push({ id: `e:${e++}`, kind: 'explain', ask: s.explain.ask, model: s.explain.model, title: 'Explain it' });
    if (s.lab) parts.push({ id: `l:${l++}`, kind: 'lab', ...s.lab, title: oneLine(s.lab.title) });
  });
  if (lesson.words?.length) parts.push({ id: 'words', kind: 'words', title: 'The words', words: lesson.words });
  parts.push({ id: 'recap', kind: 'recap', title: 'What to remember', lines: (lesson.recap ?? []).map(oneLine) });
  return parts;
}

// a part as words for the model (or a homework item, or a practice question)
function describePart(part) {
  switch (part?.kind) {
    case 'goals':
      return `The lesson's goals: ${part.lines.join('; ')}.`;
    case 'board':
      return `The board "${part.title}": ${part.lines.join(' / ')}${part.code ? `\nCode on it:\n${part.code}` : ''}${part.said?.length ? `\nWhat the professor said with it: ${part.said.join(' ')}` : ''}`;
    case 'solve':
      return `The worked problem "${part.title}": ${oneLine(part.prompt)} The answer: ${answerOf(part)}. The solution: ${oneLine(part.solution)}`;
    case 'explain':
      return `The question "${oneLine(part.ask)}", whose good answer is: ${oneLine(part.model)}`;
    case 'lab':
      return `The lab "${part.title}": ${oneLine(part.intro)} ${(part.steps ?? []).map((st) => `${oneLine(st.do)} → ${oneLine(st.see ?? st.ask ?? '')}`).join('; ')}${part.after ? ` ${oneLine(part.after)}` : ''}`;
    case 'words':
      return `The lesson's words: ${part.words.map((w) => `${w.term} — ${oneLine(w.means)}`).join('; ')}.`;
    case 'recap':
      return `The lesson's recap: ${part.lines.join(' ')}`;
    case 'check':
    case 'pick':
      return `The question "${oneLine(part.ask)}" — its replies: ${(part.replies ?? []).map((r, i) => `${String.fromCharCode(65 + i)}. ${r}`).join('; ')}. The right one: "${oneLine(part.replies?.[part.right])}". Why: ${oneLine(part.why)}`;
    default:
      return oneLine(part?.ask ?? part?.title ?? '');
  }
}

// the same part said another way, from the lesson's own words
export function writtenAgain(part, lesson = null) {
  switch (part?.kind) {
    case 'goals':
      return `In short, this is what the lesson comes to:\n\n${(lesson?.recap ?? part.lines).map(oneLine).join('\n\n')}`;
    case 'board': {
      // another way, from the lesson's own words: its gist in a line, its lines as steps, the word to know, a question on it
      const text = `${part.title} ${part.lines.join(' ')} ${(part.said ?? []).join(' ')}`;
      const its = wordsOf(text);
      const out = [];
      const recap = bestOverlap(lesson?.recap ?? [], its);
      if (recap) out.push(`In one line: ${recap}`);
      if (part.lines.length > 1) out.push(`Step by step:\n${part.lines.map((l, i) => `${i + 1}. ${l}`).join('\n')}`);
      const word = (lesson?.words ?? []).find((w) => fold(text).includes(fold(w.term)));
      if (word) out.push(`The word to know: ${word.term} — ${oneLine(word.means)}`);
      // (the check asked under this board in class, else the one most like it)
      const steps = lesson?.steps ?? [];
      const under = Number.isInteger(part.at) ? steps.slice(part.at, part.to).find((x) => x.check)?.check : null;
      const checks = steps.filter((x) => x.check).map((x) => x.check);
      const check = under ?? checks[bestIndex(checks.map((c) => `${c.ask} ${c.why}`), its)];
      if (check) out.push(`A question on it: ${oneLine(check.ask)} The answer is “${oneLine(check.replies?.[check.right])}”: ${oneLine(check.why)}`);
      if (!out.length) out.push(part.said?.length ? part.said.join(' ') : part.lines.join('. '));
      return out.join('\n\n');
    }
    case 'solve':
      return `Here’s how it goes, a step at a time:\n\n${(part.hints ?? []).map((h, i) => `${i + 1}. ${oneLine(h)}`).join('\n')}\n\n${oneLine(part.solution)}`;
    case 'explain': {
      const recap = bestOverlap(lesson?.recap ?? [], wordsOf(`${part.ask} ${part.model}`));
      return `One good way to put it: ${oneLine(part.model)}${recap ? `\n\nAnd the lesson’s own summary: ${recap}` : ''}`;
    }
    case 'lab': {
      const recap = bestOverlap(lesson?.recap ?? [], wordsOf(`${part.title} ${part.intro ?? ''} ${part.after ?? ''}`));
      const seen = (part.steps ?? []).filter((st) => st.see).map((st) => oneLine(st.see));
      return `What it showed: ${seen.length ? seen.join(' ') : oneLine(part.after ?? part.intro ?? '')}${part.after && seen.length ? `\n\n${oneLine(part.after)}` : ''}${recap ? `\n\nThe point of it: ${recap}` : ''}`;
    }
    case 'words':
      return part.words
        .map((w) => {
          const used = (lesson?.steps ?? []).find((x) => x.say && fold(x.say).includes(fold(w.term)));
          return `${w.term} — ${oneLine(w.means)}${used ? `\nAs the lesson used it: “${oneLine(used.say)}”` : ''}`;
        })
        .join('\n\n');
    case 'recap':
      return `What it all adds up to — by now you can:\n\n${(lesson?.goals ?? part.lines).map(oneLine).join('\n\n')}`;
    case 'check':
      return part.why ? oneLine(part.why) : `The answer is “${oneLine(part.replies?.[part.right])}”.`;
    case 'pick': {
      // a homework or practice question gone over after it was answered: its why is already printed beside
      // it, so the written help is what the lesson says around it (the why only where the lesson has nothing)
      const near = lesson ? lookUp(lesson, part.ask, { avoid: { ask: part.ask }, max: 2 }).lines : [];
      if (near.length) return `Here’s what the lesson says around it:\n\n${near.join('\n\n')}`;
      return part.why ? oneLine(part.why) : `The answer is “${oneLine(part.replies?.[part.right])}”.`;
    }
    case 'solve-item':
      return oneLine(part.solution ?? '');
    default:
      return part?.why ? oneLine(part.why) : part?.solution ? oneLine(part.solution) : part?.means ? `${part.term}: ${oneLine(part.means)}` : '';
  }
}

// ---------- hints (homework, practice, the real-life homework) ----------

// a real-life homework's `how` as steps, one thing to do each (its "(Answers: …)" kept apart)
export function stepsOf(how) {
  let text = String(how ?? '').trim();
  let answers = null;
  const m = text.match(/\(?\s*(Answers?|Check|Key):\s*([^()]*)\)?\s*$/i);
  if (m && m.index > 0) {
    answers = oneLine(`${m[1]}: ${m[2]}`).replace(/\)$/, '');
    text = text.slice(0, m.index).trim();
  }
  const lines = text
    .split(/\n+|(?:^|\s)(?=\d+[.)]\s)/)
    .map((s) => s.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
  const ABBR = /\b(?:e\.g|i\.e|etc|vs|Mr|Mrs|Ms|Dr|Prof|St|U\.S|a\.m|p\.m|No|approx|min|max|cf)\.$/i;
  const steps = [];
  for (const line of lines) {
    const parts = line.split(/(?<=[.!?])\s+(?=[A-Z“"(¿¡])/);
    let cur = '';
    for (const p of parts) {
      cur = cur ? `${cur} ${p}` : p;
      if (ABBR.test(cur)) continue; // (an abbreviation's dot: the sentence goes on)
      if (cur.length < 28 && steps.length) {
        steps[steps.length - 1] = `${steps[steps.length - 1]} ${cur}`; // (a very short one rides with the last)
      } else steps.push(cur);
      cur = '';
    }
    if (cur) steps.push(cur);
  }
  return { steps: steps.map(oneLine).filter(Boolean), answers };
}

const hintsOfTask = (task) => task?.hints ?? task?.solve?.hints ?? (task?.translate?.hint ? [task.translate.hint] : task?.hint ? [task.hint] : []);

// The rungs of written help on a task, in order: its own hints (the last nearly the answer), then —
// for a problem — its worked solution, for a translation one right answer; for a question with
// replies, the lesson's line most like it and then wrong replies ruled out one at a time (two are
// always left: the right one is never handed over); for the real-life homework, its steps one at
// a time, then the page that helps, then its answers to check by.
//   reveal: false — a question of a homework set or a practice test (homeworkSheet.js): the answer is
//   never a hint there. The set's own "Show me how" / "Show the answer" works it through, and counts
//   the question missed; a hint is only a word in his ear. So the last rung points to that button.
export function hintLadder(task, lesson = null, { reveal = true } = {}) {
  if (task?.kind === 'homework' || (task?.deed && task?.how)) {
    const { steps, answers } = stepsOf(task.how);
    return [...steps.map((st, i) => `Step ${i + 1} of ${steps.length}: ${st}`), ...(task.link ? [`This page helps with it: ${task.link}`] : []), ...(answers ? [`To check yourself — ${answers}`] : [])];
  }
  const rungs = hintsOfTask(task).map(oneLine);
  const solution = task?.solution ?? task?.solve?.solution;
  const accept = task?.translate?.accept?.[0] ?? task?.accept?.[0];
  if (!reveal && !task?.replies?.length && (solution || accept)) {
    const button = task?.kind === 'translate' || (accept && !task?.solve) ? '“Show the answer”' : '“Show me how”';
    return [...rungs, `That’s every hint I have for this one. The whole way through is under ${button} — look it over, then try the next one yourself.`];
  }
  if (solution) return [...rungs, `Here’s the whole way through: ${oneLine(solution)}`];
  if (accept && !task?.replies?.length) return [...rungs, `One right answer: ${accept}`];
  if (task?.replies?.length) {
    const right = task.replies[task.right];
    const r = lesson ? lookUp(lesson, task.term ?? task.ask, { avoid: { ask: task.ask, words: [right] }, max: 1 }) : null;
    rungs.push(r?.found && r.lines[0] ? `Look back at this part of the lesson: ${r.lines[0]}` : 'Read the question once more, slowly: what is it really asking for?');
    const wrong = task.replies.map((x, i) => i).filter((i) => i !== task.right);
    for (const i of wrong.slice(0, Math.max(0, task.replies.length - 2))) rungs.push(`It isn’t “${oneLine(task.replies[i])}”.`);
  }
  return rungs;
}
const LAST_RUNG = 'That’s all the help I have for this one. Go with your best answer — then we’ll look at why.';

//   writtenHint(task, given, lesson) → { text, given, done }   given: the hints given after this one;
//   done: nothing more to give after it
// (a count only: his typed words are no count — "2" typed is not two hints had)
const countOf = (given) => (typeof given === 'number' && Number.isFinite(given) ? Math.max(0, Math.floor(given)) : 0);
export function writtenHint(task, given = 0, lesson = null, { reveal = true } = {}) {
  const g = countOf(given);
  const rungs = hintLadder(task, lesson, { reveal });
  if (g < rungs.length) return { text: rungs[g], given: g + 1, done: g + 1 >= rungs.length };
  return { text: task?.deed && task?.how ? 'That’s the whole of it. Do it once, and write down what happened.' : LAST_RUNG, given: g, done: true };
}

// ---------- a plan before the final test (no server) ----------

// record: { lessons: [{ id, n, title, heard, checks?: { right, tries }, homework?: { best, of }, misses?, practice? }],
//           test?: { passed, best, of, tries }, practice?: { best, of, tries }, last?: { right, of, passed, weak? }, pass? }
//   a lesson's `practice`: its place among the lessons most missed in the practice test just handed in
//   (1 = the most; homeworkSheet.js openPractice's `weak`); a practice's pass mark is its own size's (passMarkFor)
// → { text, lessons: [ids worth going over, worst first] }
export function weakOf(l) {
  let w = 0;
  if (l.checks?.tries >= 2 && l.checks.right / l.checks.tries < 0.75) w += 1 - l.checks.right / l.checks.tries;
  if (l.homework?.of > 0 && l.homework.best / l.homework.of < 0.8) w += 1 - l.homework.best / l.homework.of;
  if (l.misses > 0) w += Math.min(1, l.misses * 0.25);
  if (l.practice > 0) w += Math.max(0.3, 0.8 - 0.15 * (l.practice - 1));
  return w;
}
export function planFrom(record, cls = null) {
  const lessons = record?.lessons ?? [];
  const heard = lessons.filter((l) => l.heard);
  const unheard = lessons.filter((l) => !l.heard);
  const weak = heard
    .map((l) => ({ l, w: weakOf(l) }))
    .filter((x) => x.w > 0.2)
    .sort((a, b) => b.w - a.w || a.l.n - b.l.n)
    .slice(0, 3)
    .map((x) => x.l);
  const name = (l) => `lesson ${l.n}, “${l.title}”`;
  const lines = [];
  if (!heard.length) {
    lines.push(`The final test covers the whole class, and you haven’t heard a lesson of it yet. Start with ${unheard[0] ? name(unheard[0]) : 'its first lesson'}${cls?.code ? ` in ${cls.code}` : ''}.`);
    return { text: lines.join('\n\n'), lessons: unheard.slice(0, 1).map((l) => l.id) };
  }
  if (unheard.length) lines.push(`First, hear the rest: ${unheard.length} ${unheard.length === 1 ? 'lesson is' : 'lessons are'} still to come, starting with ${name(unheard[0])}. The test covers all of them.`);
  if (weak.length) lines.push(`Go over ${weak.length === 1 ? 'this one' : 'these'} again: ${weak.map(name).join('; ')}. ${weak.length === 1 ? 'It’s' : 'They’re'} where your answers slipped most.`);
  else lines.push('Nothing you’ve done stands out as weak. Read each lesson’s recap once more — that’s the heart of the test.');
  const p = record?.last ?? record?.practice;
  // (a practice test drawn from few lessons heard is shorter than the real one: its pass mark is its own)
  const pass = p?.of > 0 ? passMarkFor(p.of) : record?.pass ?? null;
  if (!record?.practice?.tries && !record?.last) lines.push('Then take a practice test here: it’s drawn from the lessons you’ve heard, and it never counts as the real one.');
  else if (p && pass && p.best !== undefined && p.best < pass) lines.push(`Your best practice so far is ${p.best} of ${p.of}; ${pass} passes. Go over the lessons above and try another — aim for ${pass}.`);
  else if (p && pass && (p.right ?? p.best) < pass) lines.push(`That practice was ${p.right} of ${p.of}; ${pass} passes. Go over the lessons above and try another.`);
  else if (p) lines.push(`Your practice is at a passing score. When the lessons above feel easy, you’re ready for the real test${cls?.room ? ' in your professor’s room' : ''}.`);
  if (record?.test?.passed) lines.push('You’ve already passed the real test — this is all for keeping it fresh.');
  return { text: lines.join('\n\n'), lessons: [...unheard.slice(0, 1), ...weak].map((l) => l.id) };
}

function recordText(record) {
  const L = (record?.lessons ?? []).map((l) => {
    const bits = [l.heard ? 'heard' : 'not heard yet'];
    if (l.checks?.tries) bits.push(`quick checks ${l.checks.right} of ${l.checks.tries} right the first time`);
    if (l.homework?.of) bits.push(`homework best ${l.homework.best} of ${l.homework.of}`);
    if (l.misses) bits.push(`${l.misses} study cards missed`);
    if (l.practice) bits.push('missed questions on it in the practice test just handed in');
    return `${l.n}. "${l.title}": ${bits.join(', ')}`;
  });
  const t = record?.test;
  const p = record?.practice;
  return [
    `His record, lesson by lesson:\n${L.join('\n')}`,
    t?.tries ? `The real final test: ${t.passed ? 'passed' : 'not passed yet'}, best ${t.best} of ${t.of}, ${t.tries} ${t.tries === 1 ? 'try' : 'tries'}.` : 'The real final test: not taken yet.',
    p?.tries ? `Practice tests here: best ${p.best} of ${p.of}, ${p.tries} ${p.tries === 1 ? 'try' : 'tries'}.` : 'Practice tests here: none yet.',
    record?.last ? `The practice test he just handed in: ${record.last.right} of ${record.last.of} (${record.last.passed ? 'a passing score' : 'short of a pass'}).` : '',
    record?.last?.of ? `That practice test passes at ${passMarkFor(record.last.of)} right of ${record.last.of}.` : '',
    `The real final test is ${CONFIG.school?.test?.questions ?? 12} questions, ${CONFIG.school?.test?.pass ?? passMarkFor(CONFIG.school?.test?.questions ?? 12)} right to pass, taken in the professor's room.`,
  ]
    .filter(Boolean)
    .join('\n');
}

// what he has done in this lesson, for the user turn
function mineText(mine) {
  if (!mine) return '';
  const bits = [];
  if (mine.heard) bits.push(`He heard this lesson in class on ${mine.heard}.`);
  else bits.push('He has not heard this lesson in class yet.');
  if (mine.checks?.tries) bits.push(`Its quick checks: ${mine.checks.right} of ${mine.checks.tries} right the first time.`);
  if (mine.homework?.of) bits.push(`Its homework set: best ${mine.homework.best} of ${mine.homework.of}.`);
  if (mine.test?.tries) bits.push(`The class's final test: ${mine.test.passed ? 'passed' : 'not passed yet'} (best ${mine.test.best} of ${mine.test.of}).`);
  if (mine.work) bits.push(`His work so far:\n"""\n${String(mine.work).slice(0, 6000)}\n"""`);
  return `What he has done:\n${bits.join(' ')}`;
}

// ---------- the four answers ----------

const systemFor = ({ tutor, prof, cls, lesson }) => [tutorCharge({ tutor, prof, cls }), lessonBrief(lesson, cls, { prof })].filter(Boolean).join('\n\n');
const failed = (r, written) => (r.text ? r : { text: null, why: r.why, written });
const turns = (history) =>
  (Array.isArray(history) ? history : [])
    .filter((h) => h && typeof h === 'object') // (askTutor resolves, never rejects: an odd entry is let go)
    .slice(-T().turns)
    .flatMap((h) => [{ role: 'user', content: String(h.q ?? '') }, { role: 'assistant', content: String(h.a ?? '') }]);

export async function askTutor({ tutor, prof = null, cls, lesson = null, question, history = [], mine = null }) {
  const q = oneLine(question).slice(0, QUESTION_MAX);
  if (!q) return { text: null, why: 'blank', written: '' };
  const P = prof ?? profOf(cls);
  const written = writtenAnswer(lesson, q);
  const content = [mineText(mine), `His question: ${q}`].filter(Boolean).join('\n\n');
  const r = await ask(systemFor({ tutor, prof: P, cls, lesson }), [...turns(history), { role: 'user', content }]);
  return failed(r, written);
}

export async function explainAgain({ tutor, prof = null, cls, lesson = null, part }) {
  const P = prof ?? profOf(cls);
  const written = writtenAgain(part, lesson);
  const content = `Explain this part of the lesson another way, with one new example of your own. Two to five sentences.\n\n${describePart(part)}`;
  const r = await ask(systemFor({ tutor, prof: P, cls, lesson }), [{ role: 'user', content }]);
  return failed(r, written);
}

// task: a homework or practice item ({ kind: 'pick' | 'solve' | 'translate', ask, replies?, right?, why?, hints?,
// solution?, solve?, translate?, term? }), or the real-life homework ({ kind: 'homework', deed, how, link? });
// given: the hints he has had so far (a count); answer: what he has written so far, or the reply he chose;
// reveal: false in a homework set or a practice test (the answer is never a hint there — hintLadder)
export async function hintFor({ tutor, prof = null, cls, lesson = null, task, given = 0, answer = null, reveal = true }) {
  const P = prof ?? profOf(cls);
  const g = countOf(given);
  const w = writtenHint(task, g, lesson, { reveal });
  const real = task?.kind === 'homework' || (task?.deed && task?.how);
  const had = hintLadder(task, lesson, { reveal }).slice(0, g);
  const his = oneLine(answer ?? '').slice(0, QUESTION_MAX);
  const secret = real
    ? ''
    : task?.solution || task?.solve?.solution
      ? `For your eyes only — do not hand it to him: the worked solution is ${oneLine(task.solution ?? task.solve.solution)}`
      : task?.replies?.length
        ? `For your eyes only — do not tell him: the right reply is "${oneLine(task.replies[task.right])}"${task.why ? ` (${oneLine(task.why)})` : ''}.`
        : task?.translate?.accept?.[0]
          ? `For your eyes only: one right answer is "${task.translate.accept[0]}".`
          : '';
  const what = real
    ? `He is working on this lesson's real-life homework: "${oneLine(task.deed)}". How it goes: ${oneLine(task.how)}`
    : `He is working on this practice question: ${describeTask(task)}`;
  const content = [
    what,
    his ? (task?.replies?.length ? `He chose: "${his}".` : `What he has written so far: "${his}"`) : '',
    had.length ? `He has had ${had.length} ${had.length === 1 ? 'hint' : 'hints'} so far: ${had.map(oneLine).join(' | ')}` : 'He has had no hints yet.',
    secret,
    real
      ? 'Give him the next small step only — the one thing to do now — in one to three sentences. It is his to do: never do it for him.'
      : `Give him the next hint only — one small step, never the answer — in one to three sentences.${
          reveal ? '' : ' Never give him the answer itself, even if he asks for it: the set’s own button works it through, and counts it missed.'
        }`,
  ]
    .filter(Boolean)
    .join('\n\n');
  const r = await ask(systemFor({ tutor, prof: P, cls, lesson }), [{ role: 'user', content }]);
  return failed(r, w.text);
}
function describeTask(task) {
  if (task?.replies?.length) return `"${oneLine(task.ask)}" — its replies: ${task.replies.map((x, i) => `${String.fromCharCode(65 + i)}. ${x}`).join('; ')}`;
  return `"${oneLine(task?.ask ?? task?.solve?.prompt ?? task?.translate?.ask ?? '')}"`;
}

// ---------- the helper handed to the homework builder's sheets ----------

// a homework or practice item's lesson: its `from` (a lesson id), its `lesson`, its id ('c:<lesson>:<hash>'), or none
export function lessonOfItem(item) {
  for (const k of [item?.from, item?.lessonId, item?.lesson]) if (typeof k === 'string' && lessonById(k)) return lessonById(k);
  const m = String(item?.id ?? '').match(/^[a-z]:([a-z0-9]+-\d+):/);
  return m ? lessonById(m[1]) : null;
}

// a homework or practice item as a part to say another way
export function partOfItem(item) {
  if (item?.kind === 'solve' || item?.solve) {
    const v = item.solve ?? item;
    return { kind: 'solve', title: v.title ?? item.title ?? item.ask ?? 'The problem', prompt: v.prompt ?? item.ask ?? '', answer: v.answer, unit: v.unit ?? item.unit, hints: v.hints ?? item.hints ?? [], solution: v.solution ?? item.solution ?? '' };
  }
  if (item?.replies?.length) return { kind: 'pick', ask: item.ask, replies: item.replies, right: item.right, why: item.why };
  return { ...item, kind: item?.kind ?? 'item' };
}

// The tutor at a homework set's or a practice test's side (homeworkSheet.js openHomework / openPractice
// take it as `helper`):
//   helper.hint(item, given)  the next hint on a question. `given` is the hints he has had on it (a NUMBER:
//       the set's own shown and the tutor's asked); his words in the answer box come as `item.typed`, the
//       reply he chose as `item.chose`. A string given (an older sheet's way: his typed words) is read as
//       his words and never as a count — the helper then counts the hints it has given that question
//       itself, so each press is the next rung (never his typed "2" read as two hints had). In a set it
//       never hands over the answer: the set's own button does that, and counts the question missed.
//   helper.explain(item)       a question gone over another way (a practice test's review)
//   each → { text, cents } | { text: null, why, written, said }
// tutor: tutors.js's; prof / cls / lesson: getters (the sheet's class and lesson may change under it)
export function tutorHelper({ tutor, prof = () => null, cls = () => null, lesson = () => null } = {}) {
  const had = new Map(); // a question's key → the hints given it this sitting
  const keyOf = (item) => String(item?.id ?? item?.ask ?? item?.solve?.prompt ?? '');
  const out = (r) => (r.text ? { text: r.text, cents: r.cents } : { text: null, why: r.why, written: r.written, said: NO_TUTOR[r.why] ?? NO_TUTOR.error });
  const lessonFor = (item) => lessonOfItem(item) ?? lesson();
  return {
    name: tutor.short,
    hintsGiven: (item) => had.get(keyOf(item)) ?? 0,
    async hint(item, given = null) {
      const key = keyOf(item);
      const count = typeof given === 'number' && Number.isFinite(given) ? countOf(given) : had.get(key) ?? 0;
      had.set(key, count + 1); // (before the answer comes: a second press while she thinks is the rung after)
      const answer = typeof given === 'string' ? given : typeof item?.typed === 'string' ? item.typed : typeof item?.chose === 'string' ? item.chose : null;
      const r = await hintFor({ tutor, prof: prof(), cls: cls(), lesson: lessonFor(item), task: item, given: count, answer, reveal: false });
      return out(r);
    },
    async explain(item) {
      const r = await explainAgain({ tutor, prof: prof(), cls: cls(), lesson: lessonFor(item), part: partOfItem(item) });
      return out(r);
    },
  };
}

// ---------- "Quiz me": the lesson's own quick questions ----------

const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
export const QUIZ = 5;
// the first 26 classes have no EXAM: their test is drawn from their checks (lessonLoader.js examFromChecks),
// which the carrels already deal — so for them nothing is kept back
export const hasOwnExam = (classId) => firstUnitLength(classId) === 4;

// Five quick questions from the lesson's own checks (then its lab readings, its listenings, its words) —
// never one the final test asks. Pure, once the class's lessons are loaded. → [{ ask, replies, right, why }]
// (a lab reading carries its lab too, as the homework's does: { source: 'reading', context: { title, lines } })
export function quizPool(lesson, classId) {
  if (!lesson) return [];
  // (the final test's asks compared as the homework compares them, marks set aside: a check that is the
  // test's question but for a colon or a comma is the test's question)
  const exam = new Set(hasOwnExam(classId) ? examOf(classId).map((q) => plainAsk(q.ask)) : []);
  const items = [];
  const push = (q) => q.replies?.length >= 2 && Number.isInteger(q.right) && q.right >= 0 && q.right < q.replies.length && !exam.has(plainAsk(q.ask)) && !items.some((x) => norm(x.ask) === norm(q.ask)) && items.push(q);
  for (const s of lesson.steps ?? []) if (s.check) push({ ask: s.check.ask, replies: [...s.check.replies], right: s.check.right, why: s.check.why });
  if (items.length < QUIZ) {
    for (const s of lesson.steps ?? []) {
      (s.lab?.steps ?? []).forEach((st, k) => {
        if (st?.ask) push({ ask: st.ask, replies: [...(st.replies ?? [])], right: st.right, why: st.why ?? '', source: 'reading', context: labContext(s.lab, k) });
      });
    }
  }
  if (items.length < QUIZ) for (const s of lesson.steps ?? []) if (s.listen) push({ ask: `“${s.listen.text}” — ${s.listen.ask}`, replies: [...s.listen.replies], right: s.listen.right, why: s.listen.why ?? '' });
  if (items.length < QUIZ) {
    // a word: its meaning among the others' (this lesson's words, then the class's)
    const own = lesson.words ?? [];
    const more = lessonsOf(classId).flatMap((l) => l.words ?? []);
    for (const w of own) {
      if (items.length >= QUIZ) break;
      const others = [...own, ...more].filter((x) => norm(x.means) !== norm(w.means) && norm(x.term) !== norm(w.term));
      const wrong = [...new Map(others.map((x) => [norm(x.means), x.means])).values()].slice(0, 3);
      if (wrong.length < 2) continue;
      push({ ask: `What does “${w.term}” mean?`, replies: [w.means, ...wrong], right: 0, why: `${w.term}: ${w.means}` });
    }
  }
  return items;
}

// record: as planFrom's; lessons (loaded) give the class brief
export async function prepPlan({ tutor, prof = null, cls, record, lessons = [] }) {
  const P = prof ?? profOf(cls);
  const written = planFrom(record, cls).text;
  const system = [tutorCharge({ tutor, prof: P, cls }), classBrief(cls, lessons, { prof: P })].join('\n\n');
  const content = [
    recordText(record),
    'His final test is on the whole class. From his record, name the two or three lessons most worth going over and why, and the first thing to do now. Two to five sentences. You do not know the test’s questions — never pretend to.',
  ].join('\n\n');
  const r = await ask(system, [{ role: 'user', content }]);
  return failed(r, written);
}
