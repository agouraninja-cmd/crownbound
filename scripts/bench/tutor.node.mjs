// The library's tutors in plain node (The Tutors and the Quiet Rooms): src/ai/tutor.js, src/school/tutorTalk.js
// and the professors' charges they lean on, with NO network — fetch and localStorage are stubbed before anything
// is imported, and the game's server is pointed at a host that cannot exist (.invalid), so nothing can reach the
// real one (in plain node aiReady() is otherwise TRUE and a call would go to Render and spend).
//   node scripts/bench/tutor.node.mjs            exits 1 on any failure
//   TUTOR_BASE=<commit>  the commit whose teacher.js and aiproxy.js the professors' charges and the server's
//                        rules are held to (default fc1608f, the tutors' foundation); TUTOR_BASE=none skips that
// Run it after touching src/ai/tutor.js, tutorLedger.js, teacher.js's charges, src/school/tutorTalk.js,
// src/school/tutors.js, CONFIG.tutor, server/aiproxy.js's USES, or main.js's talkWithTutor, talkTo, overlay,
// keysWithheld or the eye's hold (the test createOrbitCamera is given).
//
// What it holds:
//   - every professor's charge (all 120 rooms, two kinds of call) byte-identical to the base; subjectRules
//     the same pieces; the server's modelRules() the same with the tutors as without them, and as at the base
//   - the lesson brief: every lesson of every class (≤ BRIEF_MAX), carrying its own words
//   - every request a tutor makes passes the server's refuseBody(…, modelRules()); the model, its tokens,
//     its effort, no `thinking`, the fallback (and its beta); the charge (the tutor, the subject's rules,
//     the 988 line, no slang, never "an AI"); the lesson's words in the system; history kept to CONFIG.tutor.turns
//   - each failure (refused, empty, long, garbled, 500, a 400 with the fallback, offline, a timeout, 429, 502,
//     503) gives a NO_TUTOR line and written help; the professors' own fallback is untouched by the tutors'
//   - the device's cap (perDay), the pre-price (maxCents) and the AI switched off refuse WITHOUT a request;
//     a long session is trimmed to fit the price
//   - the written help on real lessons of every peak: lookUp, every part said another way, the hint ladders
//     (own hints in order, then the solution; a question's right reply never handed over), the real-life
//     homework's steps, a plan from a record
//   - the talk walked over every branch, for every tutor, over five saves: every line ≤ 118 letters with a
//     20-letter name, every reply ≤ 60, American spelling, plain speech, no "for real", no hole; the choice a
//     class of THIS tutor's; a class of another field sent to its own tutor and table
//   - the sacred rule: nothing paid, nothing recorded as the test, no history line; the tutor's files call
//     none of recordTest / finishLesson / keepPlace / logDeed / postDaily
//   - main.js's own staging (lifted from its text, run over a clock of our own): from E at a tutor's table until
//     the sheet is shut, the keys and the eye held every millisecond, the gap between the talk and the sheet too;
//     given back after goodbye, after a sheet that fails, and never a second talk on E in that gap
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const W = new URL('../../src/', import.meta.url).href;
const BASE = process.env.TUTOR_BASE ?? 'fc1608f';

// ---------- no network, a storage of our own ----------
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() };
globalThis.location = { search: '', href: 'http://localhost/' };
globalThis.window = { matchMedia: () => ({ matches: true }) };
const STUB_HOST = 'tutor-bench.invalid';
const reqs = []; // every request the AI made: { url, body, beta }
let strays = 0; // requests for anywhere but the stub's host (must stay 0)
let respond = null; // (req) → Response | Promise<Response>
const msg = (text, { usage = { input_tokens: 1900, output_tokens: 300 }, stop = 'end_turn', model = 'claude-sonnet-5-5', thinkingFirst = true } = {}) =>
  new Response(JSON.stringify({ id: 'msg_bench', type: 'message', role: 'assistant', model, content: [...(thinkingFirst ? [{ type: 'thinking', thinking: '', signature: 'bench' }] : []), ...(text === null ? [] : [{ type: 'text', text }])], stop_reason: stop, stop_sequence: null, usage }), { status: 200, headers: { 'content-type': 'application/json', 'request-id': 'req_bench' } });
const fail = (status, type, message = 'no') => new Response(JSON.stringify({ type: 'error', error: { type, message } }), { status, headers: { 'content-type': 'application/json', 'x-should-retry': 'false' } });
globalThis.fetch = async (url, init = {}) => {
  const u = new URL(String(url));
  if (u.hostname !== STUB_HOST) {
    strays++;
    throw new TypeError(`the bench let no request leave for ${u.hostname}`);
  }
  const body = JSON.parse(init.body ?? '{}');
  const req = { url: String(url), body, beta: new Headers(init.headers ?? {}).get('anthropic-beta'), signal: init.signal };
  reqs.push(req);
  return respond ? respond(req) : msg('A short, plain answer.');
};

const { CONFIG } = await import(`${W}state/config.js`);
CONFIG.ai.server = `https://${STUB_HOST}`; // (read by line.js as it loads: imported after this)
const realNow = Date.now;
let skew = 0; // the AI's rest (noteTrouble) lifted by moving Date.now on
Date.now = () => realNow() + skew;
const warned = [];
const realWarn = console.warn;
console.warn = (...a) => warned.push(a.map(String).join(' ').slice(0, 200));

let fails = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) fails++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
};

const cat = await import(`${W}school/catalogue.js`);
const L = await import(`${W}school/lessons/index.js`);
const S = await import(`${W}state/state.js`);
S.loadState();
const teacher = await import(`${W}ai/teacher.js`);
const T = await import(`${W}ai/tutor.js`);
const ledger = await import(`${W}ai/tutorLedger.js`);
const TT = await import(`${W}school/tutorTalk.js`);
const { TUTORS, tutorById, tutorOfClass } = await import(`${W}school/tutors.js`);
const { refuseBody, modelRules, MAX_BODY } = await import('../../server/aiproxy.js');
const { passMarkFor } = await import(`${W}school/progress.js`);
const HW = await import(`${W}school/homework.js`);
await L.loadAll(cat.CLASSES.map((c) => c.id));
const lesson = (id) => L.lessonById(id);
const classOf = (lessonId) => cat.classById(L.classOfLesson(lessonId));

// ---------- 1. the professors' charges, byte for byte ----------
const sdk = import.meta.resolve('@anthropic-ai/sdk');
const fromBase = (path, rewrites) => {
  let src = execFileSync('git', ['-C', ROOT, 'show', `${BASE}:${path}`], { encoding: 'utf8' });
  for (const [from, to] of rewrites) src = src.replace(from, to);
  const dir = mkdtempSync(join(tmpdir(), 'tutor-base-'));
  const file = join(dir, path.split('/').pop().replace(/\.js$/, '.base.mjs'));
  writeFileSync(file, src);
  return import(pathToFileURL(file).href);
};
const languageName = (lang) => new Intl.DisplayNames(['en'], { type: 'language' }).of(String(lang).split('-')[0]);
const profOfRoom = (room) => {
  const r = cat.ROOMS[room];
  return { ...r.teacher, room, lang: r.lang ?? null, language: r.lang ? languageName(r.lang) : null };
};
if (BASE !== 'none') {
  const baseTeacher = await fromBase('src/ai/teacher.js', [
    ["'@anthropic-ai/sdk'", `'${sdk}'`],
    ["'../state/config.js'", `'${W}state/config.js'`],
    ["'./line.js'", `'${W}ai/line.js'`],
  ]);
  let same = 0;
  const differ = [];
  const kinds = {};
  for (const room of Object.keys(cat.ROOMS)) {
    const prof = profOfRoom(room);
    const c = cat.CLASSES.find((x) => x.room === room);
    const facts = { id: `${c.id}-1`, title: 'A lesson', goals: ['a goal'], classCode: c.code, classTitle: c.title };
    reqs.length = 0;
    await baseTeacher.askTeacher({ teacher: prof, lesson: facts, question: 'Why?' });
    await teacher.askTeacher({ teacher: prof, lesson: facts, question: 'Why?' });
    await baseTeacher.reviewWriting({ teacher: prof, lesson: facts, exercise: { title: 'x', prompt: 'p', solution: 's' }, text: 'mine' });
    await teacher.reviewWriting({ teacher: prof, lesson: facts, exercise: { title: 'x', prompt: 'p', solution: 's' }, text: 'mine' });
    const sameBodies = reqs.length === 4 && JSON.stringify(reqs[0].body) === JSON.stringify(reqs[1].body) && JSON.stringify(reqs[2].body) === JSON.stringify(reqs[3].body);
    if (sameBodies) same++;
    else differ.push(room);
    const R = teacher.subjectRules(prof, facts);
    kinds[R.kind] = (kinds[R.kind] ?? 0) + 1;
    // the subject's pieces are the professor's own words
    if (!R.rules.every((line) => reqs[1].body.system.includes(line.replace(/^- Accuracy first: never/, '- Accuracy matters more than anything: never').replace(/^- Teach the rule/, 'Teach the rule'))) || !reqs[1].body.system.includes(R.teaches)) differ.push(`${room} (subjectRules)`);
  }
  ok(`every professor's charge byte-identical to ${BASE}'s (${same} of ${Object.keys(cat.ROOMS).length} rooms, a question and a reading each)`, same === Object.keys(cat.ROOMS).length && !differ.length, differ.slice(0, 5).join(', '));
  ok(`subjectRules finds each kind as the charge does (${Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(', ')})`, ['computing', 'english', 'subject', 'language'].every((k) => kinds[k] > 0));
  const baseProxy = await fromBase('server/aiproxy.js', [["'../src/state/config.js'", `'${W}state/config.js'`]]);
  ok('the server’s modelRules() as at the base, with the tutors added to its uses', JSON.stringify(baseProxy.modelRules()) === JSON.stringify(modelRules()));
} else console.log('skip the base comparisons (TUTOR_BASE=none)');
ok('…and the same with the tutors as without them', JSON.stringify(modelRules({ ...CONFIG, tutor: undefined })) === JSON.stringify(modelRules()));
ok('…and the server reads CONFIG.tutor itself (with the professors’ use taken away, the tutors still ask Sonnet)', modelRules({ ...CONFIG, teacher: undefined })['claude-sonnet-5-5']?.maxTokens === CONFIG.tutor.maxTokens);

// ---------- 2. the lesson brief ----------
{
  let n = 0;
  const bad = [];
  let longest = 0;
  for (const c of cat.CLASSES) {
    for (const l of L.lessonsOf(c.id)) {
      n++;
      const b = T.lessonBrief(l, c);
      longest = Math.max(longest, b.length);
      const has = (s) => b.includes(String(s).replace(/\s+/g, ' ').trim().slice(0, 60));
      const want = [l.title, c.code, ...(l.goals ?? []), ...(b.length < T.BRIEF_MAX - 1 ? [...(l.recap ?? []), l.homework?.deed, ...(l.words ?? []).map((w) => w.term)] : [])].filter(Boolean);
      const check = l.steps.find((s) => s.check)?.check;
      if (check && b.length < T.BRIEF_MAX - 1) want.push(check.ask);
      const missing = want.filter((s) => !has(s));
      if (b.length > T.BRIEF_MAX || missing.length) bad.push(`${l.id}: ${missing[0] ?? 'too long'}`);
    }
  }
  ok(`every lesson's brief carries its own words, within ${T.BRIEF_MAX} letters (${n} lessons, longest ${longest})`, !bad.length && n > 9000, bad.slice(0, 3).join(' | '));
  const b = T.lessonBrief(lesson('math101-1'), cat.classById('math101'));
  ok('the brief marks a problem’s solution for the tutor’s eyes only, and names the professor and the unit', /for your eyes only/.test(b) && /taught by Professor/.test(b) && /unit: Foundations/.test(b));
}

// ---------- 3. what a tutor sends ----------
const ines = tutorById('ines');
const theo = tutorById('theo');
const hana = tutorById('hana');
const rules = modelRules();
const allPass = () => reqs.every((r) => refuseBody(r.body, rules) === null);
const bodyFacts = (r) => ({ model: r.body.model, max: r.body.max_tokens, effort: r.body.output_config?.effort, thinking: 'thinking' in r.body, fallbacks: r.body.fallbacks, beta: r.beta, url: new URL(r.url).pathname + new URL(r.url).search });
const sampleOf = { computing: 'cs101-2', english: 'eng101-1', subject: 'math101-1', language: 'span101-1' };
for (const [kind, lid] of Object.entries(sampleOf)) {
  reqs.length = 0;
  respond = null;
  const l = lesson(lid);
  const cls = classOf(lid);
  const prof = T.profOf(cls);
  const tutor = tutorOfClass(cls.id);
  const r = await T.askTutor({ tutor, cls, lesson: l, question: 'Can you explain the main idea again?', history: [{ q: 'First question?', a: 'First answer.' }], mine: { heard: '2026-12-01', checks: { right: 2, tries: 3 } } });
  const q = reqs[0];
  const sys = q?.body.system ?? '';
  const R = teacher.subjectRules(prof, { classCode: cls.code });
  ok(`${kind} (${cls.code}, ${tutor.short}): one request, an answer and its cost`, reqs.length === 1 && r.text === 'A short, plain answer.' && Math.abs(r.cents - ((1900 * 2 + 300 * 10) / 1e6) * 100) < 1e-9);
  const f = bodyFacts(q);
  ok(`${kind}: Sonnet at low effort, ${CONFIG.tutor.maxTokens} tokens, no thinking field, the fallback and its beta`, f.model === 'claude-sonnet-5-5' && f.max === CONFIG.tutor.maxTokens && f.effort === 'low' && !f.thinking && f.fallbacks === 'default' && f.beta === 'server-side-fallback-2026-07-01' && f.url === '/api/ai/v1/messages?beta=true', JSON.stringify(f));
  ok(`${kind}: the charge — the tutor, the subject’s own rules, the 988 line, no slang, never “an AI”`, sys.startsWith(`You are ${tutor.name}`) && R.rules.every((x) => sys.includes(x)) && sys.includes(R.teaches) && /988/.test(sys) && /No slang \(never "for real"/.test(sys) && /Never mention that you are an AI model/.test(sys) && /Homework is his to do/.test(sys));
  ok(`${kind}: the lesson’s own words in the system`, sys.includes(l.title) && l.goals.every((g) => sys.includes(g.replace(/\s+/g, ' ').trim())) && sys.includes(l.recap[0].replace(/\s+/g, ' ').trim()));
  ok(`${kind}: the history, then his record and his question`, q.body.messages.length === 3 && q.body.messages[0].content === 'First question?' && /What he has done:[\s\S]*heard this lesson in class on 2026-12-01[\s\S]*His question: Can you explain/.test(q.body.messages[2].content));
}
ok('every body passes the server’s refuseBody', allPass());

// explain another way, every kind of part; a hint for each kind of task; a plan
{
  reqs.length = 0;
  const l = lesson('math101-1');
  const cls = classOf('math101-1');
  const parts = T.partsOf(l);
  for (const part of parts) await T.explainAgain({ tutor: ines, cls, lesson: l, part });
  ok(`explainAgain: a request for each of ${parts.length} parts, each naming the part`, reqs.length === parts.length && reqs.every((r, i) => r.body.messages[0].content.includes(parts[i].kind === 'board' ? parts[i].title : parts[i].kind === 'solve' ? parts[i].title : '')) && reqs.every((r) => /another way/.test(r.body.messages[0].content)));
  reqs.length = 0;
  const check = l.steps.find((s) => s.check).check;
  const solve = l.steps.find((s) => s.solve).solve;
  await T.hintFor({ tutor: ines, cls, lesson: l, task: { kind: 'pick', ...check }, given: 1 });
  await T.hintFor({ tutor: ines, cls, lesson: l, task: { kind: 'solve', ask: solve.prompt, solve, hints: solve.hints, solution: solve.solution }, given: 0 });
  await T.hintFor({ tutor: ines, cls, lesson: l, task: { kind: 'homework', ...l.homework }, given: 2 });
  const [h1, h2, h3] = reqs.map((r) => r.body.messages[0].content);
  ok('hintFor: a question’s right reply for the tutor’s eyes only, and the hint he had', /For your eyes only — do not tell him: the right reply/.test(h1) && /He has had 1 hint so far/.test(h1) && /never the answer/.test(h1));
  ok('hintFor: a problem’s solution for the tutor’s eyes only', /For your eyes only — do not hand it to him: the worked solution/.test(h2) && /no hints yet/.test(h2));
  ok('hintFor: the real-life homework — the next step, his to do', /real-life homework/.test(h3) && /never do it for him/.test(h3) && /He has had 2 hints so far: Step 1 of/.test(h3) && !/For your eyes only/.test(h3));
  reqs.length = 0;
  const record = { lessons: L.lessonsOf('math101').map((x, i) => ({ id: x.id, n: i + 1, title: x.title, heard: i < 3, checks: i === 1 ? { right: 1, tries: 4 } : null })), test: null, practice: { best: 7, of: 12, tries: 1 }, pass: 9 };
  const p = await T.prepPlan({ tutor: ines, cls, record, lessons: L.lessonsOf('math101') });
  const pr = reqs[0]?.body;
  ok('prepPlan: the class’s lessons in the system, his record in the turn', p.text && pr.system.includes(L.lessonsOf('math101')[15].title) && /quick checks 1 of 4/.test(pr.messages[0].content) && /Practice tests here: best 7 of 12/.test(pr.messages[0].content) && /never pretend/.test(pr.messages[0].content));
  // a session at its longest: the history kept to CONFIG.tutor.turns
  reqs.length = 0;
  const history = Array.from({ length: 30 }, (_, i) => ({ q: `Question ${i}?`, a: `Answer ${i}.` }));
  await T.askTutor({ tutor: ines, cls, lesson: l, question: 'And now?', history });
  ok(`a long session sends its last ${CONFIG.tutor.turns} exchanges (${reqs[0]?.body.messages.length} messages ≤ 40)`, reqs[0]?.body.messages.length === CONFIG.tutor.turns * 2 + 1 && reqs[0].body.messages[0].content === `Question ${30 - CONFIG.tutor.turns}?`);
  ok('…and every one of these bodies passes refuseBody too', allPass());
  ok('a blank question asks nothing', (await T.askTutor({ tutor: ines, cls, lesson: l, question: '   ' })).why === 'blank' && reqs.length === 1);
}

// ---------- 4. when there is no answer ----------
const ask0 = async (why, setup, { expectReq = true, rests = false } = {}) => {
  reqs.length = 0;
  respond = setup;
  const l = lesson('math101-1');
  const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: l, question: 'How do I clear the fractions?' });
  const hint = await T.hintFor({ tutor: ines, cls: classOf('math101-1'), lesson: l, task: { kind: 'solve', ...l.steps.find((s) => s.solve).solve }, given: 0 });
  respond = null;
  // (a failure that rests the AI — a 429, 502, 503 — leaves the hint after it unasked: 'away', its written help all the same)
  const hintWhy = rests ? 'away' : why;
  const wantReqs = !expectReq ? 0 : rests ? 1 : 2;
  ok(`${why}: no answer, ${NO_TUTOR_LINE(r.why)} and written help (${expectReq ? 'asked' : 'not asked'}${rests ? ', then resting' : ''})`, r.text === null && r.why === why && !!T.NO_TUTOR[r.why] && r.written?.length > 20 && hint.text === null && hint.why === hintWhy && hint.written === l.steps.find((s) => s.solve).solve.hints[0] && reqs.length === wantReqs, `${r.why} ${reqs.length} requests`);
  return r;
};
const NO_TUTOR_LINE = (why) => `“${String(T.NO_TUTOR[why] ?? '?').slice(0, 30)}…”`;
await ask0('refused', () => msg('I won’t.', { stop: 'refusal' }));
await ask0('empty', () => msg(null));
await ask0('long', () => msg(null, { stop: 'max_tokens' }));
{
  // (these answers are not counted against the day's, for the checks after them: the device's count put back)
  const counted = localStorage.getItem(ledger.SPEND_STORAGE);
  // stopped at its ceiling with some text: shown as cut (… and a line under it), never as a whole answer
  respond = () => msg('The first step is to multiply both sides by the', { stop: 'max_tokens', usage: { input_tokens: 1900, output_tokens: 3000 } });
  const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'How do I clear the fractions?' });
  respond = null;
  ok('an answer cut at its ceiling: marked cut, its text ending “…”, still priced', r.cut === true && r.text === 'The first step is to multiply both sides by the…' && r.cents > 3 && typeof T.NO_TUTOR.cut === 'string');
  const sheet = readFileSync(join(ROOT, 'src/school/tutorSheet.js'), 'utf8');
  ok('…and the sheet says so under it and keeps it out of the history it sends back', /r\.cut \? `<p class="tut-notes">\$\{esc\(NO_TUTOR\.cut\)\}<\/p>`/.test(sheet) && /ai: !!r\.text && !r\.cut/.test(sheet));
  // a history that is no list of exchanges: askTutor still resolves (it never rejects)
  const odd = [[null], [undefined], 'abc', {}, [{}], [5, { q: 'Kept?', a: 'Yes.' }]];
  const out = [];
  for (const history of odd) {
    reqs.length = 0;
    try {
      const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'Still fine?', history });
      out.push(r && (r.text || r.why) ? 'resolved' : 'odd');
    } catch (e) {
      out.push(`threw ${e?.message}`);
    }
  }
  ok(`a history of nulls, a string, an object: askTutor resolves every time (${out.join(', ')})`, out.every((o) => o === 'resolved') && reqs[0]?.body.messages.length === 3 && reqs[0].body.messages[0].content === 'Kept?');
  localStorage.setItem(ledger.SPEND_STORAGE, counted);
}
await ask0('error', () => new Response('{not json', { status: 200, headers: { 'content-type': 'application/json' } }));
await ask0('error', () => fail(500, 'api_error'));
await ask0('offline', () => {
  throw new TypeError('fetch failed');
});
{
  const was = CONFIG.tutor.timeoutMs;
  CONFIG.tutor.timeoutMs = 60;
  await ask0('offline', (req) => new Promise((_, reject) => req.signal?.addEventListener('abort', () => reject(Object.assign(new Error('The operation was aborted'), { name: 'AbortError' })))));
  CONFIG.tutor.timeoutMs = was;
}
// a 400 while asking with the fallback: asked again without it, and so for the rest of the sitting — the professors' own untouched
{
  reqs.length = 0;
  let first = true;
  respond = (req) => {
    if (first && req.body.fallbacks) {
      first = false;
      return fail(400, 'invalid_request_error', 'fallbacks not allowed');
    }
    return msg('Answered without the fallback.');
  };
  const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'Once more?' });
  ok('a 400 with the fallback: asked again without it, and answered', r.text === 'Answered without the fallback.' && reqs.length === 2 && reqs[0].body.fallbacks === 'default' && !('fallbacks' in reqs[1].body) && !reqs[1].url.includes('beta=true') && T.tutorFallbackRefused());
  reqs.length = 0;
  await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'And again?' });
  ok('…not offered the fallback again this sitting', reqs.length === 1 && !('fallbacks' in reqs[0].body));
  reqs.length = 0;
  await teacher.askTeacher({ teacher: profOfRoom('tambunan'), lesson: { id: 'math101-1', title: 'x', goals: [], classCode: 'MATH 101', classTitle: 'College Algebra' }, question: 'q?' });
  ok('…while the professors still ask with theirs (a flag of the tutors’ own)', reqs.length === 1 && reqs[0].body.fallbacks === 'default' && reqs[0].url.includes('beta=true'));
  respond = null;
}
// a practice question gone over with the AI away: the lesson's own lines around it, not the why already printed
{
  const was = localStorage.getItem('crownbound_ai');
  localStorage.setItem('crownbound_ai', 'off');
  const helper = T.tutorHelper({ tutor: ines, cls: () => cat.classById('cs101') });
  let same = 0;
  let near = 0;
  let said = 0;
  let n = 0;
  for (const l of L.lessonsOf('cs101')) {
    for (const s of l.steps.filter((x) => x.check)) {
      const c = s.check;
      const out = await helper.explain({ id: `c:${l.id}:x`, kind: 'pick', from: l.id, ask: c.ask, replies: c.replies, right: c.right, why: c.why ?? '' });
      n++;
      if ((out.written ?? '').trim() === String(c.why ?? '').trim()) same++;
      if (/what the lesson says around it/.test(out.written ?? '')) near++;
      if (out.said === T.NO_TUTOR.away) said++;
    }
  }
  if (was === null) localStorage.removeItem('crownbound_ai');
  else localStorage.setItem('crownbound_ai', was);
  ok(`a practice miss gone over with the AI away: the lesson’s lines around it, never only the why printed beside it (${near} of ${n} from the lesson, ${same} the why)`, n > 20 && same === 0 && near > n * 0.9 && said === n);
}
// a decline that fell back: both attempts billed (usage.iterations), the top-level usage only the one that answered
{
  const before = ledger.spentToday();
  const usage = { input_tokens: 4000, output_tokens: 400, iterations: [{ type: 'message', input_tokens: 4000, output_tokens: 800 }, { type: 'fallback_message', input_tokens: 4000, output_tokens: 400 }] };
  respond = () => msg('Answered by the fallback.', { usage });
  const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'Fall back?' });
  respond = null;
  const both = T.centsFor(8000, 1200);
  const after = ledger.spentToday();
  ok(`a fallback’s two attempts both counted: ${both.toFixed(2)}¢ shown, kept and noted (the top-level usage alone ${T.centsFor(4000, 400).toFixed(2)}¢)`, r.text === 'Answered by the fallback.' && Math.abs(r.cents - both) < 1e-9 && Math.abs(after.cents - before.cents - both) < 1e-9 && after.replies === before.replies + 1 && ledger.lastTutorCost()?.inTok === 8000 && ledger.lastTutorCost()?.outTok === 1200);
  ok('…and an answer with no iterations priced from its top-level usage', T.billedTokens({ input_tokens: 10, output_tokens: 2 }).inTok === 10 && T.billedTokens({ input_tokens: 10, output_tokens: 2, iterations: [] }).outTok === 2 && T.billedTokens(undefined).inTok === 0);
}
ok('every NO_TUTOR reason has its line', ['away', 'busy', 'offline', 'refused', 'long', 'empty', 'error', 'blank', 'spent', 'tooDear'].every((w) => typeof T.NO_TUTOR[w] === 'string' && T.NO_TUTOR[w].length > 20 && T.NO_TUTOR[w].length <= 140));

// ---------- 5. refused before asking: the device's cap, the price, the switch ----------
{
  const before = { ...ledger.spentToday() };
  ok(`each answer counted on the device (${before.replies} so far, ${before.cents.toFixed(2)}¢) and the last one’s cost kept`, before.replies > 10 && ledger.lastTutorCost()?.cents > 0 && ledger.lastTutorCost()?.model === 'claude-sonnet-5-5');
  localStorage.setItem(ledger.SPEND_STORAGE, JSON.stringify({ date: before.date, replies: CONFIG.tutor.perDay, cents: 12 }));
  ok(`the day’s ${CONFIG.tutor.perDay} answers spent: the tutors are not ready`, !T.tutorReady());
  await ask0('spent', null, { expectReq: false });
  localStorage.setItem(ledger.SPEND_STORAGE, JSON.stringify(before));
  ok('…and ready again with answers left', T.tutorReady());
  // one answer left, four asked at once (a question, "say that another way", two hints): only one goes out
  {
    localStorage.setItem(ledger.SPEND_STORAGE, JSON.stringify({ date: before.date, replies: CONFIG.tutor.perDay - 1, cents: 12 }));
    reqs.length = 0;
    let release;
    const gate = new Promise((r) => (release = r));
    respond = async () => (await gate, msg('One at a time.'));
    const l1 = lesson('math101-1');
    const c1 = classOf('math101-1');
    const sv = l1.steps.find((s) => s.solve).solve;
    const asks = [
      T.askTutor({ tutor: ines, cls: c1, lesson: l1, question: 'One?' }),
      T.explainAgain({ tutor: ines, cls: c1, lesson: l1, part: T.partsOf(l1)[0] }),
      T.hintFor({ tutor: ines, cls: c1, lesson: l1, task: { kind: 'solve', ask: sv.prompt, solve: sv, hints: sv.hints, solution: sv.solution }, given: 0 }),
      T.hintFor({ tutor: ines, cls: c1, lesson: l1, task: { kind: 'solve', ask: sv.prompt, solve: sv, hints: sv.hints, solution: sv.solution }, given: 1 }),
    ];
    await new Promise((r) => setTimeout(r, 30));
    const out = reqs.length;
    release();
    const got = await Promise.all(asks);
    respond = null;
    ok(`one answer left and four asked at once: one goes out, the rest are told the day is spent (${out} out, the device at ${ledger.spentToday().replies} of ${CONFIG.tutor.perDay})`, out === 1 && got.filter((g) => g.text).length === 1 && got.filter((g) => g.why === 'spent').length === 3 && ledger.spentToday().replies === CONFIG.tutor.perDay);
  }
  // an answer given up on at its timeout is still paid for on the server: counted, at its estimate
  {
    localStorage.setItem(ledger.SPEND_STORAGE, JSON.stringify({ date: before.date, replies: 3, cents: 2 }));
    const was = CONFIG.tutor.timeoutMs;
    CONFIG.tutor.timeoutMs = 60;
    respond = (req) => new Promise((_, reject) => req.signal?.addEventListener('abort', () => reject(Object.assign(new Error('The operation was aborted'), { name: 'AbortError' }))));
    const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'Too slow?' });
    respond = null;
    CONFIG.tutor.timeoutMs = was;
    const s = ledger.spentToday();
    ok(`a timed-out answer counted as one, at its estimate (${(s.cents - 2).toFixed(2)}¢)`, r.why === 'offline' && s.replies === 4 && s.cents - 2 > 0.5 && s.cents - 2 < CONFIG.tutor.maxCents);
  }
  localStorage.setItem(ledger.SPEND_STORAGE, JSON.stringify(before));
  const was = CONFIG.tutor.maxCents;
  CONFIG.tutor.maxCents = 3.05; // (the reply's ceiling alone is 3¢: any lesson tips it over)
  await ask0('tooDear', null, { expectReq: false });
  // a long session over the price: its oldest exchanges let go until it fits, and then asked
  const l = lesson('math101-1');
  const cls = classOf('math101-1');
  const system = T.tutorCharge({ tutor: ines, prof: T.profOf(cls), cls }) + '\n\n' + T.lessonBrief(l, cls);
  // (as the room is built: the tutors stand behind their tables, and the only whiteboards are in the study rooms)
  ok('the charge puts the tutor where the room does: standing at a table, no board of her own to draw on', /You stand at your table/.test(system) && !/You sit\b/.test(system) && !/whiteboard on the wall behind you/.test(system) && /no board at your table/.test(system));
  const alone = T.estimateCents(system, [{ role: 'user', content: 'His question: and now?' }]);
  CONFIG.tutor.maxCents = alone + 0.05;
  reqs.length = 0;
  const longHistory = Array.from({ length: 8 }, (_, i) => ({ q: `Question ${i}? ${'and more '.repeat(60)}`, a: `Answer ${i}. ${'and more '.repeat(60)}` }));
  const r = await T.askTutor({ tutor: ines, cls, lesson: l, question: 'and now?', history: longHistory });
  ok(`a session over the price is trimmed to fit, then asked (${reqs[0]?.body.messages.length} of ${longHistory.length * 2 + 1} messages)`, r.text && reqs.length === 1 && reqs[0].body.messages.length < longHistory.length * 2 + 1 && reqs[0].body.messages.at(-1).content.includes('and now?'));
  CONFIG.tutor.maxCents = was;
  localStorage.setItem('crownbound_ai', 'off');
  ok('the AI switched off on the device: not ready', !T.tutorReady());
  await ask0('away', null, { expectReq: false });
  localStorage.removeItem('crownbound_ai');
}
// the server's own refusals (each rests the AI: the clock moved on past the rest between them)
await ask0('busy', () => fail(429, 'rate_limit_error'), { rests: true });
{
  reqs.length = 0;
  const r = await T.askTutor({ tutor: ines, cls: classOf('math101-1'), lesson: lesson('math101-1'), question: 'Straight after?' });
  ok('…after a 429 the AI rests: the next answer is not asked', r.why === 'away' && reqs.length === 0 && r.written);
}
skew += CONFIG.ai.restMs + 1000;
await ask0('away', () => fail(502, 'api_error'), { rests: true });
skew += CONFIG.ai.restMs * 3 + 1000;
await ask0('away', () => fail(503, 'api_error'), { rests: true });
skew += CONFIG.ai.restMs * 3 + 1000;
await ask0('away', () => fail(401, 'authentication_error'));
skew += CONFIG.ai.restMs * 3 + 1000;

// ---------- 6. the written help, on real lessons of every peak ----------
{
  const picked = [];
  for (const c of cat.CLASSES) {
    const ls = L.lessonsOf(c.id);
    if (ls.length) picked.push(ls[0], ls[Math.floor(ls.length / 2)]);
  }
  const campuses = new Set(picked.map((l) => classOf(l.id).campus));
  let looked = 0;
  let parts = 0;
  let ladders = 0;
  let homework = 0;
  const bad = [];
  for (const l of picked) {
    // a question made of a board's title: the lesson's lines about it
    const board = l.steps.find((s) => s.board && T.wordsOf(s.board.title).length)?.board;
    if (board) {
      const q = `What does it mean: ${board.title}?`;
      const r = T.lookUp(l, q);
      const want = T.wordsOf(q);
      looked++;
      if (!r.found || !r.lines.length || !r.lines.some((x) => T.wordsOf(x).some((w) => want.includes(w)))) bad.push(`${l.id} lookUp`);
    }
    const none = T.lookUp(l, '');
    if (none.found || !none.lines.length) bad.push(`${l.id} blank lookUp`);
    if (!T.writtenAnswer(l, 'Why does this matter?')) bad.push(`${l.id} writtenAnswer`);
    for (const part of T.partsOf(l)) {
      parts++;
      const w = T.writtenAgain(part, l);
      if (!w || w.length < 10 || /undefined|\[object/.test(w)) bad.push(`${l.id} ${part.id} again`);
    }
    for (const s of l.steps) {
      if (s.solve) {
        ladders++;
        const task = { kind: 'solve', ask: s.solve.prompt, solve: s.solve, hints: s.solve.hints, solution: s.solve.solution };
        const got = [];
        for (let g = 0; g < s.solve.hints.length + 2; g++) got.push(T.writtenHint(task, g, l));
        const inOrder = s.solve.hints.every((h, i) => got[i].text === h.replace(/\s+/g, ' ').trim());
        if (!inOrder || !got[s.solve.hints.length].text.includes(s.solve.solution.replace(/\s+/g, ' ').trim().slice(0, 40)) || !got[s.solve.hints.length].done) bad.push(`${l.id} solve ladder`);
      }
      const q = s.check ?? null;
      if (q) {
        ladders++;
        const rungs = T.hintLadder({ kind: 'pick', ...q }, l);
        const right = q.replies[q.right];
        const whole = new RegExp(`(^|[^\\p{L}\\p{N}])${right.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\p{N}])`, 'iu');
        const handed = rungs.some((x) => x === `It isn’t “${right.replace(/\s+/g, ' ').trim()}”.`) || (right.trim().length >= 4 && !q.ask.includes(right) && rungs.some((x) => x.startsWith('Look back') && whole.test(x)));
        const left = q.replies.length - rungs.filter((x) => x.startsWith('It isn’t')).length;
        if (handed || left < 2) bad.push(`${l.id} pick ladder`);
      }
    }
    if (l.homework?.how) {
      homework++;
      const { steps, answers } = T.stepsOf(l.homework.how);
      const letters = (s) => String(s).replace(/[^a-z0-9]/gi, '').length;
      const covered = letters(steps.join('')) + letters(answers ?? '');
      if (!steps.length || covered < letters(l.homework.how) * 0.9) bad.push(`${l.id} steps ${covered}/${letters(l.homework.how)}`);
      const task = { kind: 'homework', ...l.homework };
      const all = [];
      for (let g = 0; g < steps.length + 4; g++) all.push(T.writtenHint(task, g, l));
      if (!all[0].text.startsWith(`Step 1 of ${steps.length}:`) || (l.homework.link && !all.some((x) => x.text.includes(l.homework.link))) || !all.at(-1).done) bad.push(`${l.id} homework ladder`);
    }
  }
  ok(`the written help on ${picked.length} real lessons of all ${campuses.size} peaks: ${looked} lookups, ${parts} parts said another way, ${ladders} hint ladders, ${homework} homework walks`, !bad.length && campuses.size === 10, bad.slice(0, 4).join(' | '));
  const rec = { lessons: [1, 2, 3, 4].map((n) => ({ id: `math101-${n}`, n, title: `Lesson ${n}`, heard: n < 4, homework: n === 2 ? { best: 2, of: 5 } : null })), practice: { best: 6, of: 12, tries: 2 }, pass: 9 };
  const plan = T.planFrom(rec);
  ok('a plan from his record: the rest to hear, the weak lesson, the practice to aim for', /lesson 4/.test(plan.text) && /lesson 2, “Lesson 2”/.test(plan.text) && /aim for 9/.test(plan.text) && plan.lessons.join() === 'math101-4,math101-2');
  ok('…and for a class not begun, where to start', /haven’t heard a lesson/.test(T.planFrom({ lessons: [{ id: 'x-1', n: 1, title: 'First', heard: false }] }).text));
}

// ---------- 6b. the review's mends (2026-12-13): the quiz, the helper's hints, the body's size, the plan ----------
{
  // "Quiz me", over every lesson: never a question the final test asks; every reply's right one in range
  let lessons = 0;
  let quizzed = 0;
  let items = 0;
  let readings = 0;
  const bad = [];
  for (const c of cat.CLASSES) {
    // (compared as the homework compares them: no case, marks or doubled spaces — a colon or a comma is no other question)
    const exam = new Set(T.hasOwnExam(c.id) ? L.examOf(c.id).map((q) => HW.plainAsk(q.ask)) : []);
    // (a class with an EXAM of its own has a question its lessons never ask; the 26 first classes' "exam" is their checks)
    const checks = new Set(L.lessonsOf(c.id).flatMap((l) => l.steps.filter((s) => s.check).map((s) => s.check.ask)));
    if (T.hasOwnExam(c.id) !== !L.examOf(c.id).every((q) => checks.has(q.ask))) bad.push(`${c.id} own exam?`);
    for (const l of L.lessonsOf(c.id)) {
      lessons++;
      const pool = T.quizPool(l, c.id);
      if (pool.length >= 3) quizzed++;
      items += pool.length;
      for (const q of pool) {
        if (exam.has(HW.plainAsk(q.ask))) bad.push(`${l.id} asks the test: ${q.ask.slice(0, 40)}`);
        if (!(q.right >= 0 && q.right < q.replies.length) || q.replies.length < 2) bad.push(`${l.id} reply`);
        // a lab's reading ("What is f(10)?") is nothing without its lab: it carries it, as the homework's does
        if (q.source === 'reading') {
          readings++;
          if (!(q.context?.title && q.context.lines?.length)) bad.push(`${l.id} a reading with no lab: ${q.ask.slice(0, 40)}`);
        }
      }
    }
  }
  ok(`“Quiz me” over every lesson: no question the final test asks, every lab reading with its lab (${lessons} lessons, ${quizzed} with three or more, ${items} questions, ${readings} readings)`, !bad.length && lessons > 9000 && quizzed > lessons * 0.95 && readings > 10000, bad.slice(0, 3).join(' | '));

  // the helper a homework set is handed: his typed words are no count, each press the next rung, never the answer
  const l = lesson('math101-1');
  const cls = classOf('math101-1');
  const v = l.steps.find((s) => s.solve).solve;
  const solveItem = { id: `s:${l.id}:x`, kind: 'solve', source: 'solve', from: l.id, title: v.title, ask: v.prompt, solve: { answer: v.answer }, unit: v.unit ?? '', hints: [...v.hints], solution: v.solution };
  const ck = l.steps.find((s) => s.check).check;
  const pickItem = { id: `c:${l.id}:y`, kind: 'pick', source: 'check', from: l.id, ask: ck.ask, replies: [...ck.replies], right: ck.right, why: ck.why };
  localStorage.setItem('crownbound_ai', 'off');
  const H = T.tutorHelper({ tutor: ines, prof: () => T.profOf(cls), cls: () => cls, lesson: () => l });
  const typed = [];
  for (let i = 0; i < v.hints.length + 2; i++) typed.push((await H.hint(solveItem, '2')).written);
  const sol = v.solution.replace(/\s+/g, ' ').trim().slice(0, 40);
  ok(`a set's hint: his typed “2” is no count — the hints in order, then the set's own button, never the worked solution (${typed.length} presses)`, v.hints.every((h, i) => typed[i] === h.replace(/\s+/g, ' ').trim()) && /“Show me how”/.test(typed[v.hints.length]) && !typed.some((x) => x.includes(sol)), typed.map((x) => x.slice(0, 30)).join(' | '));
  const picks = [];
  for (let i = 0; i < ck.replies.length + 1; i++) picks.push((await H.hint(pickItem, null)).written);
  const rightReply = ck.replies[ck.right].replace(/\s+/g, ' ').trim();
  ok('a set’s pick: each press the next rung (a look back, then a wrong reply ruled out), the right reply never handed over', (picks[0].startsWith('Look back') || picks[0].startsWith('Read the question')) && picks[1].startsWith('It isn’t') && new Set(picks).size >= Math.min(picks.length, ck.replies.length - 1) && !picks.includes(`It isn’t “${rightReply}”.`), picks.map((x) => x.slice(0, 30)).join(' | '));
  const tr = { id: 't:x', kind: 'translate', from: l.id, ask: 'Say “good morning”.', translate: { accept: ['Buenos días'] }, hints: ['It starts with “Buenos”.'], solution: 'Buenos días' };
  const trs = [(await H.hint(tr, 'buenos')).written, (await H.hint(tr, 'buenos')).written];
  ok('a set’s translation: its hint, then “Show the answer” — never the answer as a hint', trs[0] === 'It starts with “Buenos”.' && /“Show the answer”/.test(trs[1]) && !trs.some((x) => x.includes('Buenos días')));
  ok('…while a NUMBER given is still taken as the hints he has had', (await H.hint({ ...solveItem, id: 'other' }, 1)).written === v.hints[1].replace(/\s+/g, ' ').trim());
  localStorage.removeItem('crownbound_ai');
  reqs.length = 0;
  respond = null;
  const H2 = T.tutorHelper({ tutor: ines, prof: () => T.profOf(cls), cls: () => cls, lesson: () => l });
  await H2.hint(solveItem, '25m ≤ 251');
  await H2.hint(solveItem, '25m ≤ 251');
  const [t1, t2] = reqs.map((r) => r.body.messages[0].content);
  // (the homework sheet as its review left it: the count as a number, his words as item.typed / item.chose)
  reqs.length = 0;
  const H3 = T.tutorHelper({ tutor: ines, prof: () => T.profOf(cls), cls: () => cls, lesson: () => l });
  await H3.hint({ ...solveItem, typed: '25m ≤ 251' }, 1);
  await H3.hint({ ...pickItem, chose: ck.replies[(ck.right + 1) % ck.replies.length] }, 0);
  const [t3, t4] = reqs.map((r) => r.body.messages[0].content);
  ok('…the count as a number and his words as item.typed / item.chose: both reach the AI', /What he has written so far: "25m ≤ 251"/.test(t3) && /He has had 1 hint so far/.test(t3) && t4.includes(`He chose: "${ck.replies[(ck.right + 1) % ck.replies.length].replace(/\s+/g, ' ').trim()}"`) && /no hints yet/.test(t4));
  ok('…and the AI is told what he wrote, the hints truly had, and never to give the answer in a set', /What he has written so far: "25m ≤ 251"/.test(t1) && /no hints yet/.test(t1) && /He has had 1 hint so far: /.test(t2) && t2.includes(v.hints[0].replace(/\s+/g, ' ').trim()) && /Never give him the answer itself/.test(t1) && reqs.every((r) => refuseBody(r.body, rules) === null));

  // the body: a language class's long session, three bytes a character, kept under the server's own limit
  const jl = lesson('jpn201-4');
  const jc = classOf('jpn201-4');
  const script = [...T.lessonBrief(jl, jc)].filter((ch) => ch.codePointAt(0) > 0x2e7f).join('');
  const longA = `${script.repeat(40).slice(0, 2500)} (the English, in parentheses)`;
  reqs.length = 0;
  const history = Array.from({ length: CONFIG.tutor.turns }, () => ({ q: script.repeat(10).slice(0, 600), a: longA }));
  const r = await T.askTutor({ tutor: theo, cls: jc, lesson: jl, question: script.repeat(10).slice(0, 600), history });
  const sent = reqs[0];
  const bytes = sent ? Buffer.byteLength(JSON.stringify(sent.body), 'utf8') : 0;
  ok(`a Japanese session at its longest: trimmed to ${sent?.body.messages.length} messages, ${bytes} bytes ≤ ${T.BODY_MAX} < the server’s ${MAX_BODY}, and asked`, r.text && sent && bytes <= T.BODY_MAX && T.BODY_MAX < MAX_BODY && refuseBody(sent.body, rules) === null);
  const all = sent.body.system + sent.body.messages.map((m) => m.content).join('');
  const cjk = [...all].filter((ch) => ch.codePointAt(0) > 0x7f).length;
  ok('…priced high for its script too (a character not plain ASCII a token of its own): under the limit', T.estimateCents(sent.body.system, sent.body.messages) < CONFIG.tutor.maxCents && T.estimateCents(sent.body.system, sent.body.messages) >= T.centsFor(cjk + Math.ceil((all.length - cjk) / 3), CONFIG.tutor.maxTokens));
  // …and the body's own guard, alone: with the price let go, the session is still trimmed to the server's size
  {
    const was = CONFIG.tutor.maxCents;
    CONFIG.tutor.maxCents = 1000;
    reqs.length = 0;
    const big = Array.from({ length: CONFIG.tutor.turns }, () => ({ q: script.repeat(10).slice(0, 600), a: script.repeat(60).slice(0, 6000) }));
    const r2 = await T.askTutor({ tutor: theo, cls: jc, lesson: jl, question: 'and this?', history: big });
    const b2 = reqs[0] ? Buffer.byteLength(JSON.stringify(reqs[0].body), 'utf8') : 0;
    CONFIG.tutor.maxCents = was;
    ok(`…and with the price let go, the body's own guard: ${reqs[0]?.body.messages.length} messages, ${b2} bytes ≤ ${T.BODY_MAX}`, r2.text && b2 > 0 && b2 <= T.BODY_MAX && reqs[0].body.messages.length < big.length * 2 + 1);
  }

  // the plan after a practice test: its lessons most missed named, its pass mark its own size's
  const rec = { lessons: [1, 2, 3, 4].map((n) => ({ id: `math101-${n}`, n, title: `Lesson ${n}`, heard: true, practice: n === 3 ? 1 : 0 })), practice: { best: 5, of: 6, tries: 1 }, last: { right: 4, of: 6, passed: false, weak: ['math101-3'] }, pass: 9 };
  const P2 = T.planFrom(rec);
  ok(`a plan after a practice test names the lesson it missed most and passes at its own size (${passMarkFor(6)} of 6, not 9)`, /lesson 3, “Lesson 3”/.test(P2.text) && P2.lessons.includes('math101-3') && new RegExp(`4 of 6; ${passMarkFor(6)} passes`).test(P2.text) && !/; 9 passes/.test(P2.text), P2.text.replace(/\s+/g, ' ').slice(0, 160));
}

// ---------- 7. the talk, every branch, every tutor ----------
const NAME = 'Bartholomew Ashgrove'; // (20 letters: as long as a name may be)
S.setHeroName(NAME);
const MAX = 118;
const BRITISH = /\b(colour|honour|favour|behaviour|travell(ed|ing|er)|centre|theatre|realis(e|ed|ing)|organis(e|ed|ing)|practis(e|ed|ing)|grey|neighbour|cancell(ed|ing)|labour|analys(e|ed|ing)|catalogue[ds]?|programme|learnt|spelt|whilst)\b/i;
const ARCHAIC = /\b(thee|thou|thy|thine|hast|dost|ere|morrow|abed|naught)\b/i;
// British ways of saying it (plain modern AMERICAN English): "You've no…", "Go well", "in one go", "a passing mark"
const IDIOM = /(You’ve no\b|\bGo well\b|\bin one go\b|\bpassing mark\b|\bCheck your working\b|\brubbed out\b)/i;
// he stands at a tutor's table: there is no seat for him there, so no tutor asks him to sit
const SIT = /\b(sit down|have a seat|take a seat|pull up a chair)\b/i;
function stubT(prefix) {
  const said = [];
  const menus = [];
  let k = 0;
  return {
    said,
    menus,
    say: async (who, text, opts = {}) => {
      said.push({ who, text, replies: opts.replies ?? null });
      if (opts.replies) {
        menus.push(opts.replies.length);
        const a = k < prefix.length ? prefix[k] : opts.replies.length - 1;
        k++;
        return Math.min(a, opts.replies.length - 1);
      }
      return undefined;
    },
    pause: async () => {},
    wait: async (who, promise) => Promise.resolve(promise).catch(() => null),
  };
}
async function walk(tutorId, { maxRuns = 260, maxDepth = 6 } = {}) {
  const said = [];
  const choices = [];
  const queue = [[]];
  let runs = 0;
  while (queue.length && runs < maxRuns) {
    const prefix = queue.shift();
    runs++;
    const t = stubT(prefix);
    const choice = await TT.tutorTalk(t, { tutorId });
    said.push(...t.said);
    choices.push({ prefix, choice });
    if (prefix.length < maxDepth && t.menus.length > prefix.length) for (let i = 0; i < t.menus[prefix.length]; i++) queue.push([...prefix, i]);
  }
  return { said, choices, runs };
}
const SAVES = {
  newcomer: () => ({ enrolled: '2026-12-01', major: null, track: null }),
  'a major, nothing heard': () => ({ enrolled: '2026-12-01', major: 'mechanical', track: 'major' }),
  'lessons heard in three fields': () => ({ enrolled: '2026-12-01', major: 'mechanical', track: 'major', done: { 'math101-1': '2026-12-01', 'hist101-1': '2026-12-02', 'acct101-1': '2026-12-02', 'eng101-1': '2026-12-03', 'math101-2': '2026-12-03' }, homework: { 'math101-2': { set: '2026-12-03', best: 0, of: 0, tries: 0 } } }),
  'many heard, one field': () => {
    const ids = cat.CLASSES.filter((c) => tutorOfClass(c.id)?.id === 'ines' && L.lessonCount(c.id)).slice(0, 22).map((c) => `${c.id}-1`);
    return { enrolled: '2026-12-01', major: 'cs', track: 'major', done: Object.fromEntries(ids.map((id) => [id, '2026-12-02'])) };
  },
  'only other fields': () => ({ enrolled: '2026-12-01', major: 'spanish', track: 'major', done: { 'span101-1': '2026-12-01', 'law101-1': '2026-12-01' } }),
};
const counts = { coins: S.getState().coins, history: S.getState().history.length, xp: JSON.stringify(S.getState().stats), streak: JSON.stringify(S.getState().streak) };
const allSaid = [];
let runs = 0;
const badChoices = [];
const sentRight = [];
for (const [label, make] of Object.entries(SAVES)) {
  for (const T0 of TUTORS) {
    S.getState().school = make();
    S.save();
    ok(`(${label}) ${T0.short} has not met him yet`, !S.metProfessor(`tutor:${T0.id}`));
    const w = await walk(T0.id);
    runs += w.runs;
    allSaid.push(...w.said);
    for (const { prefix, choice } of w.choices) {
      if (!choice) continue;
      const okChoice = ['lesson', 'test', 'homework'].includes(choice.mode) && tutorOfClass(choice.classId)?.id === T0.id && (!choice.lessonId || L.classOfLesson(choice.lessonId) === choice.classId) && (choice.mode !== 'lesson' || choice.lessonId);
      if (!okChoice) badChoices.push(`${T0.id} ${label} [${prefix}] ${JSON.stringify(choice)}`);
    }
    // a class of another field: sent to its own tutor, by name and table
    for (const s of w.said) {
      const m = s.text.match(/^For ([A-Z]+ \d+[A-Z]?), see (\w+) — the (\w+) table\.$/) || s.text.match(/For ([A-Z]+ \d+[A-Z]?), see (\w+) — the (\w+) table\./);
      if (m) {
        const c = cat.CLASSES.find((x) => x.code === m[1]);
        const right = tutorOfClass(c?.id);
        // (tutors.js: `table` counts from the west — the building stands table 0 at the west end)
        sentRight.push(right && right.short === m[2] && ['west', 'middle', 'east'][right.table] === m[3] && right.id !== T0.id);
      }
    }
    ok(`(${label}) ${T0.short}: walked (${w.runs} talks), met him in the first`, S.metProfessor(`tutor:${T0.id}`) && w.said.some((s) => s.who === 'A tutor' && s.text.includes(T0.name)));
  }
}
const tooLong = allSaid.filter((s) => s.text.length > MAX || (s.replies ?? []).some((r) => r.length > 60));
const longest = allSaid.reduce((m, s) => Math.max(m, s.text.length), 0);
ok(`every line of ${runs} talks within ${MAX} letters with a 20-letter name (longest ${longest}), every reply within 60`, !tooLong.length, tooLong.slice(0, 3).map((s) => s.text).join(' | '));
const words = [...allSaid.map((s) => s.text), ...allSaid.flatMap((s) => s.replies ?? [])].join('\n');
ok('American spelling and idiom, plain speech, no “for real”, no hole, no seat offered', !BRITISH.test(words) && !IDIOM.test(words) && !ARCHAIC.test(words) && !SIT.test(words) && !/for real/i.test(words) && !/undefined|null|NaN|\[object/.test(words), (words.match(BRITISH) ?? words.match(IDIOM) ?? words.match(ARCHAIC) ?? words.match(SIT) ?? words.match(/for real/i) ?? words.match(/undefined|null|NaN|\[object/) ?? [''])[0]);
ok(`every choice handed back is a class of that tutor's, with a lesson of it (${allSaid.length} lines)`, !badChoices.length, badChoices.slice(0, 3).join(' | '));
ok(`a class of another field sent to its own tutor and table (${sentRight.length} times)`, sentRight.length > 0 && sentRight.every(Boolean));
const reached = { lesson: 'Which class shall we go over?', test: 'Which class has a test coming up?', homework: 'Homework for which class?', other: 'Which one? I’ll tell you who takes it.' };
for (const [k, a] of Object.entries(reached)) if (!allSaid.some((s) => s.text === a)) console.log('   (not reached:', k, ')');
if (!allSaid.some((s) => s.replies?.some((r) => /^More… \(page 2 of/.test(r)))) console.log('   (no page 2)');
if (!allSaid.some((s) => /two study rooms/.test(s.text))) console.log('   (no study rooms)');
if (!allSaid.some((s) => /have any homework yet/.test(s.text))) console.log('   (no "you don’t have any homework yet")');
if (!allSaid.some((s) => /None of your classes/.test(s.text))) console.log('   (no "none of yours")');
ok('every menu reached: a lesson, a test, homework, private rooms, goodbye — and the picker’s pages', ['Which class shall we go over?', 'Which class has a test coming up?', 'Homework for which class?', 'Which one? I’ll tell you who takes it.'].every((a) => allSaid.some((s) => s.text === a)) && allSaid.some((s) => s.replies?.some((r) => /^More… \(page 2 of/.test(r))) && allSaid.some((s) => /two study rooms/.test(s.text)) && allSaid.some((s) => /have any homework yet/.test(s.text)) && allSaid.some((s) => /None of your classes/.test(s.text)));
const fixed = TT.tutorLines(NAME);
ok(`the fixed lines fit (${fixed.length}, longest ${fixed.reduce((m, l) => Math.max(m, l.length), 0)})`, fixed.every((l) => l.length <= MAX) && !BRITISH.test(fixed.join(' ')) && !IDIOM.test(fixed.join(' ')) && !SIT.test(fixed.join(' ')) && !/for real/i.test(fixed.join(' ')));
ok('the talk paid nothing: coins, XP, streak and the history as they were', S.getState().coins === counts.coins && JSON.stringify(S.getState().stats) === counts.xp && JSON.stringify(S.getState().streak) === counts.streak && S.getState().history.length === counts.history);
ok('…and nothing recorded as a test', !S.getState().school.tests);

// ---------- 8. the sacred rule, in the files themselves ----------
{
  const files = ['src/ai/tutor.js', 'src/ai/tutorLedger.js', 'src/school/tutorTalk.js', 'src/school/tutorSheet.js'];
  const calls = files.flatMap((f) => [...readFileSync(join(ROOT, f), 'utf8').matchAll(/\b(recordTest|finishLesson|keepPlace|logDeed|postDaily|completeDaily|addXp|addCoins|spendCoins|tallyCheck|assignHomework|recordHomework|recordPractice)\s*\(/g)].map((m) => `${f}: ${m[1]}`));
  ok('the tutor’s files call nothing that pays, records a test, moves his place or writes a deed', !calls.length, calls.join(', '));
  const sheet = readFileSync(join(ROOT, 'src/school/tutorSheet.js'), 'utf8');
  ok('the sheet hands practice and homework to homeworkSheet.js, by a dynamic import, with the tutor as helper', /import\('\.\/homeworkSheet\.js'\)/.test(sheet) && /openPractice\(\{ classId: c\.id, helper \}\)/.test(sheet) && /openHomework\(\{ lessonId, helper \}\)/.test(sheet) && !/examOf\(classId\)\.map[\s\S]{0,80}push/.test('') /* (the quiz's exam filter: below) */);
  ok('the sheet’s quiz is tutor.js’s quizPool (checked over every lesson above), and its helper tutor.js’s tutorHelper', /quizPool\(lesson\(\), st\.cid\)/.test(sheet) && /tutorHelper\(\{ tutor: T, prof, cls, lesson \}\)/.test(sheet) && !/function quizPool|function partOfItem/.test(sheet));
  ok('…and the sheet shows a reading’s lab above its question (the pool kept, the item found by `from`)', /st\.quiz = \{ pool,/.test(sheet) && /q\.pool\[it\.from\]\?\.context/.test(sheet) && /data-quiz-lab/.test(sheet));
  ok('the sheet lets the words heard fall when it shuts (never asked after), and asks nothing once shut', /st\.closed = true;\s*listenCancel\(\);/.test(sheet) && /if \(!q \|\| st\.asking \|\| st\.closed\) return;/.test(sheet));
}

// ---------- 8b. the keys and the eye held, from E to the sheet shut (main.js's own staging, lifted) ----------
// main.js's talkWithTutor, talkTo, overlay, keysWithheld and the eye's hold (the test createOrbitCamera is given),
// cut out of main.js's text and run together over a clock of our own, one millisecond at a time: talkTo lets go
// of `visiting` 280 ms after the talk's box closes and the tutor's sheet opens 320 ms after it, so for those 40 ms
// only `tutorHeld` holds anything — the keys AND the eye must answer to it (review, 2026-12-13).
{
  const MAIN = readFileSync(join(ROOT, 'src/main.js'), 'utf8').replace(/\r\n/g, '\n');
  // from the line holding `from` through the lone `}` that closes the block it opens (or the line itself)
  const piece = (from) => {
    const found = MAIN.indexOf(from);
    if (found < 0) throw new Error(`main.js has no "${from}" — this bench must be taught its new shape`);
    const at = MAIN.lastIndexOf('\n', found) + 1;
    const eol = MAIN.indexOf('\n', found);
    if (!/\{\s*$/.test(MAIN.slice(at, eol))) return MAIN.slice(at, eol);
    const close = /\n\};?\n/.exec(MAIN.slice(eol));
    return MAIN.slice(at, eol + close.index + close[0].length);
  };
  const eyeHold = /createOrbitCamera\(camera, renderer\.domElement, (\(\) => [^\n]*)\);/.exec(MAIN)?.[1];
  if (!eyeHold) throw new Error('main.js no longer hands createOrbitCamera its test on one line — this bench must be taught its new shape');
  const staging = [piece('let tutorHeld = false;'), piece('const keysWithheld = () =>'), `const eyeHeld = ${eyeHold};`, piece('const wait = (ms) =>'), piece('async function overlay(open) {'), piece('async function talkTo(npc, script) {'), piece('async function talkWithTutor(spot) {')].join('\n');

  // one run: E at Theo's table, the talk's box closing at `talkEnds` with `choice`, the sheet (if one is opened)
  // shut `sheetFor` ms after it opens — or failing then, if `sheetFails`
  const runTalk = async ({ choice, talkEnds = 500, sheetFor = 600, sheetFails = false, again = false }) => {
    let now = 0;
    const timers = []; // the clock's own setTimeout: { due, fn }
    const setTimeout = (fn, ms) => timers.push({ due: now + Math.max(0, ms | 0), fn });
    const player = { enabled: true, setEnabled(v) { this.enabled = !!v; }, pos: { x: 0, y: 0, z: 0 }, route: null, attend: null };
    const orbitCam = { unlock() {}, getView: () => ({ yaw: 0, pitch: 0.3, dist: 6 }), glideTo() {}, zoomTo() {}, setGaze() {} };
    const scholar = { x: 1, z: 1, turnTo() {}, turnBack() {}, nod() {} };
    let endTalk, endSheet, failSheet;
    let talks = 0, sheetOpenedAt = null, sheetShutAt = null;
    const schoolUi = {
      talkWithTutor: () => (talks++, new Promise((r) => (endTalk = r))),
      openTutor: () => ((sheetOpenedAt = now), new Promise((r, j) => ((endSheet = r), (failSheet = j)))),
    };
    const scope = {
      setTimeout, player, orbitCam, schoolUi,
      away: { library: { tutors: [{ id: 'theo', scholar }] } },
      place: 'campus',
      console: { error() {} }, // (a sheet that fails is said in the console: not here)
      isPanelOpen: () => false, abed: () => false, introPlaying: () => false, classHoldsKeys: () => false, notebookOpen: () => false,
      hush() {}, showPrompt() {},
    };
    const W = new Function(...Object.keys(scope), `'use strict';
      let visiting = false, talkFocus = null, tutorSpeaking = null;
      const resting = false, travelling = false, deedLock = null;
      ${staging}
      return { talkWithTutor, keysWithheld, eyeHeld, held: () => tutorHeld, visiting: () => visiting };`)(...Object.values(scope));
    const settle = () => new Promise((r) => setImmediate(r)); // (every promise the staging chains runs out before the next tick)
    const loose = []; // the ms, from E to the sheet shut (or the talk let go), at which the keys or the eye were his
    let done = false;
    const going = W.talkWithTutor({ tutor: 'theo' }).then(() => (done = true));
    await settle();
    let secondTalk = null;
    for (now = 0; now <= talkEnds + 320 + sheetFor + 600; now++) {
      for (const t of timers.filter((t) => t.due <= now).sort((a, b) => a.due - b.due)) {
        timers.splice(timers.indexOf(t), 1);
        t.fn();
        await settle();
      }
      if (now === talkEnds) endTalk(choice);
      if (again && now === talkEnds + 300) secondTalk = W.talkWithTutor({ tutor: 'theo' }); // E again, in the gap
      if (sheetOpenedAt !== null && sheetShutAt === null && now === sheetOpenedAt + sheetFor) {
        sheetShutAt = now;
        if (sheetFails) failSheet(new Error('the sheet could not open'));
        else endSheet();
      }
      await settle();
      const heldUntil = choice ? sheetShutAt ?? Infinity : talkEnds;
      if (now < heldUntil && (player.enabled || !W.eyeHeld())) loose.push(`${now}${player.enabled ? ' keys' : ''}${W.eyeHeld() ? '' : ' eye'}`);
    }
    await going;
    if (secondTalk) await Promise.race([secondTalk, settle()]); // (a second talk, wrongly begun, is never ended here: not waited for)
    return { loose, talks, sheetOpenedAt, done, end: { enabled: player.enabled, eyeHeld: W.eyeHeld(), held: W.held(), visiting: W.visiting(), keysWithheld: W.keysWithheld() } };
  };
  const back = (r) => r.done && r.end.enabled && !r.end.eyeHeld && !r.end.held && !r.end.visiting && !r.end.keysWithheld;

  const a = await runTalk({ choice: { classId: 'hist101', mode: 'lesson' } });
  ok(`E to the sheet shut: the keys and the eye held every millisecond (the sheet opened at ${a.sheetOpenedAt} ms)`, a.sheetOpenedAt === 500 + 320 && !a.loose.length, a.loose.length ? `loose at: ${a.loose.slice(0, 6).join(', ')}${a.loose.length > 6 ? ` … (${a.loose.length} ms)` : ''}` : '');
  ok('…and both given back once the sheet is shut', back(a), JSON.stringify(a.end));
  const b = await runTalk({ choice: null });
  ok('goodbye (no choice): no sheet, held through the talk, and the keys and the eye given back', b.sheetOpenedAt === null && !b.loose.length && back(b), JSON.stringify({ loose: b.loose.slice(0, 4), ...b.end }));
  const c = await runTalk({ choice: { classId: 'hist101', mode: 'test' }, sheetFails: true });
  ok('a sheet that fails: held until it fails, then the keys and the eye given back', !c.loose.length && back(c), JSON.stringify({ loose: c.loose.slice(0, 4), ...c.end }));
  const d = await runTalk({ choice: { classId: 'hist101', mode: 'homework' }, again: true });
  ok('E again in the gap between the talk and the sheet begins no second talk', d.talks === 1 && !d.loose.length && back(d), JSON.stringify({ talks: d.talks, loose: d.loose.slice(0, 4) }));
}

// ---------- 9. nothing left the machine ----------
ok(`no request left for any host but the stub’s (${strays} strays)`, strays === 0);
console.warn = realWarn;
Date.now = realNow;
console.log(fails ? `\n${fails} FAILED` : '\nall good');
process.exit(fails ? 1 : 0);
