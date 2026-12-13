// Checks the Sage's house (server/aiproxy.js) against a fake Anthropic — no
// network, no key, no cost:  node scripts/ai-proxy-check.mjs
//
// It boots the proxy and a stand-in upstream on two local ports and asks as
// the game asks: the real Anthropic SDK pointed at the proxy, as src/ai/line.js
// points it. Then every refusal the proxy is there to make.
import http from 'node:http';
import Anthropic from '@anthropic-ai/sdk';
import { createAiProxy, modelRules, MAX_BODY } from '../server/aiproxy.js';
import { CONFIG } from '../src/state/config.js';

const problems = [];
const want = (ok, what) => {
  if (!ok) problems.push(what);
  console.log(`${ok ? '  ok ' : 'FAIL '} ${what}`);
};

// ---------- the stand-in upstream: remembers what it was sent ----------
const seen = [];
let upstreamAnswer = null; // set to force an answer: { status, body }
const upstream = http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    seen.push({ url: req.url, headers: req.headers, body: JSON.parse(body || '{}') });
    if (upstreamAnswer) {
      res.statusCode = upstreamAnswer.status;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify(upstreamAnswer.body));
      return;
    }
    const b = JSON.parse(body);
    res.setHeader('content-type', 'application/json');
    res.setHeader('request-id', 'req_fake');
    // 1000 tokens in and 100 out, whatever was asked
    res.end(
      JSON.stringify({
        id: 'msg_fake', type: 'message', role: 'assistant', model: b.model,
        content: [{ type: 'text', text: 'wis' }], stop_reason: 'end_turn', stop_sequence: null,
        usage: { input_tokens: 1000, output_tokens: 100 },
      })
    );
  });
});

const listen = (server) => new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port)));
const upPort = await listen(upstream);

let clock = Date.parse('2026-12-03T12:00:00Z');
const ORIGIN = 'http://localhost:5173';
const proxy = createAiProxy({
  apiKey: 'sk-ant-the-servers-own',
  upstream: `http://127.0.0.1:${upPort}`,
  budgetCents: 3, // small, so the day's budget can be spent here
  visitorCents: 1.5,
  perMinute: 6,
  now: () => clock,
  log: () => {},
});
const server = http.createServer((req, res) => proxy.handle(req, res));
const port = await listen(server);
const base = `http://127.0.0.1:${port}`;

const post = (body, { origin = ORIGIN, headers = {}, raw, path = '/api/ai/v1/messages', ip } = {}) =>
  fetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(origin ? { origin } : {}), ...(ip ? { 'x-forwarded-for': `6.6.6.6, ${ip}` } : {}), ...headers },
    body: raw ?? JSON.stringify(body),
  });
const haiku = (extra = {}) => ({ model: CONFIG.sage.model, max_tokens: 8, system: 'Sort it.', messages: [{ role: 'user', content: 'Play tennis' }], ...extra });

// ---------- the rules come from the game's own config ----------
const rules = modelRules();
want(rules['claude-haiku-5-5']?.maxTokens === Math.max(CONFIG.sage.maxTokens, CONFIG.voices.maxTokens, CONFIG.chronicler.maxTokens), 'haiku may be asked for as much as the game asks of it, no more');
want(rules['claude-sonnet-5-5']?.maxTokens === Math.max(CONFIG.teacher.maxTokens, CONFIG.tutor.maxTokens) && rules['claude-sonnet-5-5'].price.output === CONFIG.teacher.price.output, 'sonnet as the professors ask it, at their price');
// the library's tutors (src/ai/tutor.js) ask Sonnet within the professors' envelope: the rules are the same with them or without
want(CONFIG.tutor.model === CONFIG.teacher.model && CONFIG.tutor.maxTokens <= CONFIG.teacher.maxTokens && JSON.stringify(CONFIG.tutor.price) === JSON.stringify(CONFIG.teacher.price), 'the tutors ask what the professors may: the same model and price, no more max_tokens');
want(JSON.stringify(modelRules({ ...CONFIG, tutor: undefined })) === JSON.stringify(rules), 'the rules are the same with the tutors as without them');
want(modelRules({ ...CONFIG, teacher: undefined })['claude-sonnet-5-5']?.maxTokens === CONFIG.tutor.maxTokens, 'the server reads the tutors’ own config (CONFIG.tutor is one of its uses)');

// ---------- asked as the game asks: the SDK through the proxy ----------
const game = new Anthropic({ baseURL: `${base}/api/ai`, apiKey: 'crownbound', maxRetries: 0, defaultHeaders: { origin: ORIGIN, 'x-forwarded-for': '1.1.1.1' } });
const r1 = await game.messages.create({ model: CONFIG.sage.model, max_tokens: CONFIG.sage.maxTokens, thinking: CONFIG.sage.thinking, system: 'Sort it.', messages: [{ role: 'user', content: 'Play tennis' }] });
want(r1.content?.[0]?.text === 'wis', 'the SDK, pointed at the proxy, gets the answer');
const sent = seen.at(-1);
want(sent.headers['x-api-key'] === 'sk-ant-the-servers-own', 'the server’s own key is sent upstream, not the browser’s');
want(sent.url === '/v1/messages' && sent.body.model === CONFIG.sage.model && sent.body.thinking?.type === 'disabled', 'the body passed on as the game wrote it');
const haikuCents = ((1000 * 0.1 + 100 * 0.5) / 1e6) * 100;
want(Math.abs(proxy.ledger.total - haikuCents) < 1e-9 && proxy.ledger.calls === 1, `the reply counted at its true cost (${proxy.ledger.total.toFixed(4)}¢)`);

// the professors' beta call, with the fallback
const prof = new Anthropic({ baseURL: `${base}/api/ai`, apiKey: 'crownbound', maxRetries: 0, defaultHeaders: { origin: ORIGIN, 'x-forwarded-for': '2.2.2.2' } });
await prof.beta.messages.create({ model: CONFIG.teacher.model, max_tokens: CONFIG.teacher.maxTokens, output_config: { effort: 'medium' }, system: 'Teach.', messages: [{ role: 'user', content: 'What is a loop?' }], betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
const beta = seen.at(-1);
want(beta.url === '/v1/messages?beta=true' && beta.headers['anthropic-beta'] === 'server-side-fallback-2026-07-01' && beta.body.fallbacks === 'default', 'the professors’ beta call passes, beta and all');

// a tutor's call, as src/ai/tutor.js builds it: its charge, a real lesson's brief, a session's history at its longest
{
  const { requestBody, tutorCharge, lessonBrief, profOf } = await import('../src/ai/tutor.js');
  const { loadLessons, lessonById } = await import('../src/school/lessons/index.js');
  const { classById } = await import('../src/school/catalogue.js');
  const { TUTORS } = await import('../src/school/tutors.js');
  await loadLessons('math101');
  const cls = classById('math101');
  const prof = profOf(cls);
  const system = `${tutorCharge({ tutor: TUTORS[0], prof, cls })}\n\n${lessonBrief(lessonById('math101-1'), cls, { prof })}`;
  const history = Array.from({ length: CONFIG.tutor.turns }, (_, i) => [{ role: 'user', content: `Question ${i}?` }, { role: 'assistant', content: `Answer ${i}.` }]).flat();
  const body = requestBody(system, [...history, { role: 'user', content: 'His question: how do I clear fractions?' }], { withFallbacks: true });
  const { refuseBody } = await import('../server/aiproxy.js');
  want(refuseBody(body, rules) === null && !('thinking' in body) && body.max_tokens === CONFIG.tutor.maxTokens && body.output_config?.effort === CONFIG.tutor.effort, `a tutor's body is one the game sends (${body.messages.length} messages, ${JSON.stringify(body).length} bytes)`);
  const tutorCall = new Anthropic({ baseURL: `${base}/api/ai`, apiKey: 'crownbound', maxRetries: 0, defaultHeaders: { origin: ORIGIN, 'x-forwarded-for': '2.2.2.3' } });
  const { fallbacks, ...rest } = body;
  await tutorCall.beta.messages.create({ ...rest, fallbacks, betas: ['server-side-fallback-2026-07-01'] });
  const sentT = seen.at(-1);
  want(sentT.url === '/v1/messages?beta=true' && sentT.body.system === system && sentT.body.fallbacks === 'default' && sentT.body.messages.length === body.messages.length, 'a tutor’s call passes the proxy, as written');
  want(refuseBody({ ...body, max_tokens: CONFIG.teacher.maxTokens + 1 }, rules) !== null, '…and one asking past Sonnet’s ceiling would not');
}

// ---------- CORS ----------
const pre = await fetch(`${base}/api/ai/v1/messages`, { method: 'OPTIONS', headers: { origin: 'https://agouraninja-cmd.github.io', 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type,x-api-key,anthropic-version' } });
want(pre.status === 204 && pre.headers.get('access-control-allow-origin') === 'https://agouraninja-cmd.github.io' && /x-api-key/.test(pre.headers.get('access-control-allow-headers')), 'the game on GitHub Pages may ask (preflight)');
const preBad = await fetch(`${base}/api/ai/v1/messages`, { method: 'OPTIONS', headers: { origin: 'https://evil.example', 'access-control-request-method': 'POST' } });
want(preBad.status === 403 && !preBad.headers.get('access-control-allow-origin'), 'another site may not (preflight)');
want((await post(haiku(), { origin: 'https://evil.example', ip: '3.3.3.3' })).status === 403, 'another site may not (POST)');
want((await post(haiku(), { origin: null, ip: '3.3.3.3' })).status === 403, 'no Origin at all may not');

// ---------- only what the game sends ----------
const before = seen.length;
let asker = 0; // each refusal asked by a visitor of its own, clear of the minute's limit
const refused = async (body, what, opts) => {
  const r = await post(body, { ip: `4.4.4.${++asker}`, ...opts });
  const j = await r.json().catch(() => ({}));
  want(r.status === 400 && j.error?.type === 'invalid_request_error' && r.headers.get('x-should-retry') === 'false', `${what} → 400 (${j.error?.message ?? r.status})`);
};
await refused(haiku({ model: 'claude-opus-5-5' }), 'a model the game does not use');
await refused(haiku({ max_tokens: 401 }), 'more max_tokens than the game asks of haiku');
await refused(haiku({ tools: [{ type: 'web_search_20250305', name: 'web_search' }] }), 'tools');
await refused(haiku({ stream: true }), 'streaming');
await refused(haiku({ messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'url', url: 'https://x/y.png' } }] }] }), 'an image');
await refused(haiku({ output_config: { effort: 'high', format: { type: 'json_schema' } } }), 'output_config beyond effort');
await refused(null, 'not JSON', { raw: '{nope' });
want(seen.length === before, 'nothing refused reached upstream');
const big = await post(haiku({ messages: [{ role: 'user', content: 'x'.repeat(MAX_BODY) }] }), { ip: '4.4.5.1' });
want(big.status === 413, 'a body past the limit → 413');
const beta2 = await post(haiku(), { ip: '5.5.5.5', headers: { 'anthropic-beta': 'some-other-beta-2099' } });
want(beta2.status === 200 && !seen.at(-1).headers['anthropic-beta'], 'an unknown beta is dropped');
want((await fetch(`${base}/v1/messages`, { method: 'POST', headers: { origin: ORIGIN } })).status === 404, 'any other path → 404');

// ---------- the server's key refused upstream: told as the Sage away ----------
upstreamAnswer = { status: 401, body: { type: 'error', error: { type: 'authentication_error', message: 'invalid x-api-key' } } };
const away = await post(haiku(), { ip: '7.7.7.7' });
want(away.status === 502 && !(await away.text()).includes('x-api-key'), 'the server’s key refused → 502, and nothing about the key told');
upstreamAnswer = { status: 400, body: { type: 'error', error: { type: 'invalid_request_error', message: 'Your credit balance is too low' } } };
want((await post(haiku(), { ip: '7.7.7.7' })).status === 502, 'an account out of credit → 502');
upstreamAnswer = null;

// ---------- the limits ----------
// a visitor's requests a minute (6)
let fast = [];
for (let i = 0; i < 8; i++) fast.push((await post(haiku({ model: 'claude-nope' }), { ip: '8.8.8.8' })).status);
want(fast.slice(0, 6).every((s) => s === 400) && fast[6] === 429 && fast[7] === 429, `the seventh request in a minute → 429 (${fast.join(' ')})`);
clock += 61_000;
want((await post(haiku({ model: 'claude-nope' }), { ip: '8.8.8.8' })).status === 400, 'a minute on, heard again');

// one visitor's day (1.5¢): sonnet answers at 1000 in + 100 out = 0.3¢ each
const sonnet = { model: CONFIG.teacher.model, max_tokens: 100, messages: [{ role: 'user', content: 'Hi' }] };
let n = 0;
let r;
while ((r = await post(sonnet, { ip: '9.9.9.9' })).status === 200 && n < 20) n++;
const visitorMsg = (await r.json()).error?.message ?? '';
want(n === 5 && r.status === 429 && r.headers.get('x-should-retry') === 'false' && /for you today/.test(visitorMsg), `a visitor's day spent after ${n} answers → 429`);
want((await post(sonnet, { ip: '10.10.10.10' })).status === 200, 'another visitor is still heard');
// the spoofed first entry of x-forwarded-for changes nothing: the last is the visitor
want((await post(sonnet, { headers: { 'x-forwarded-for': '11.11.11.11, 9.9.9.9' } })).status === 429, 'a spoofed x-forwarded-for does not make a new visitor');

// everyone's day (3¢)
let m = 0;
for (let i = 0; i < 30; i++) {
  const s = (await post(sonnet, { ip: `20.0.0.${i}` })).status;
  if (s !== 200) {
    r = s;
    break;
  }
  m++;
}
want(r === 429 && proxy.ledger.total >= 3, `the day's budget spent → 429 for everyone (${proxy.ledger.total.toFixed(2)}¢ after ${m} more)`);
clock += 24 * 3600_000; // the next UTC day
want((await post(sonnet, { ip: '20.0.0.99' })).status === 200 && proxy.ledger.total < 1, 'a new day, a new budget');

// ---------- no key on the server ----------
const keyless = createAiProxy({ apiKey: '', upstream: `http://127.0.0.1:${upPort}`, log: () => {} });
const kserver = http.createServer((req, res) => keyless.handle(req, res));
const kport = await listen(kserver);
const k = await fetch(`http://127.0.0.1:${kport}/api/ai/v1/messages`, { method: 'POST', headers: { origin: ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify(haiku()) });
want(k.status === 503, 'no key on the server → 503');
const health = await (await fetch(`http://127.0.0.1:${kport}/healthz`)).json();
want(health.ok === true && health.key === false, '/healthz says whether there is a key');
const home = await fetch(`http://127.0.0.1:${kport}/`, { redirect: 'manual' });
want(home.status === 302 && /github\.io\/crownbound/.test(home.headers.get('location')), '/ sends a visitor to the game');

for (const s of [server, upstream, kserver]) s.close();
if (problems.length) {
  console.log(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log('\nAll good.');
