// The Sage's house: the one piece of Crownbound that runs on a server.
//
// The game's AI (the Sage, the Chronicler, the neighbours' free talk, the
// professors) used to call the Anthropic API straight from the browser with a
// key each player pasted into the Tome. Since 2026-12-03 (the owner: "make
// the api key for crownbound for everyone like compninja") the key lives HERE,
// in an environment variable, as CompNinja's does: the browser asks this
// server, and this server asks Anthropic with its own key. A player never sees
// or types a key.
//
// Because the key is the owner's and the game is public, this server lets
// through only what the game itself sends, and holds every day to a budget:
//   - POST /api/ai/v1/messages only (the SDK's own path under our base URL),
//     from an allowed Origin (CORS), with a JSON body under MAX_BODY;
//   - only the models the game's config names (CONFIG.sage / voices / motivator /
//     chronicler / teacher), and never more max_tokens than the game asks of
//     that model; only the body's fields the game sends (no tools, no
//     streaming, no images or documents — text only);
//   - a day's spend across everyone (`budgetCents`), a day's spend for one
//     visitor (`visitorCents`), and a visitor's requests a minute
//     (`perMinute`), all counted from what each reply truly cost (its usage
//     at the config's prices). Over any of them: 429, and the game names the
//     virtue by hand or says its written words, as it always did offline.
// The counts are kept in memory (a restart begins the day afresh), so the
// Anthropic Console's own monthly spend limit is the backstop.
//
// Pure of any server: createAiProxy() returns a handler for Node's http
// (server.js) that a check script can drive against a fake upstream
// (scripts/ai-proxy-check.mjs).
import { CONFIG } from '../src/state/config.js';

export const UPSTREAM = 'https://api.anthropic.com';
export const PATH = '/api/ai/v1/messages';
export const MAX_BODY = 64 * 1024; // the longest the game sends is a professor reading a draft (~10 KB)
export const GAME_URL = 'https://agouraninja-cmd.github.io/crownbound/';
export const DEFAULT_ORIGINS = [
  'https://agouraninja-cmd.github.io', // the game, on GitHub Pages
  'http://localhost:5173', // npm run dev
  'http://127.0.0.1:5173',
  'http://localhost:4173', // npm run preview
  'capacitor://localhost', // the iOS app's own pages
];

// The fields of a request the game sends (sage.js, chronicler.js, voices.js, motivator.js,
// teacher.js). Anything else — tools, stream, metadata, … — is refused.
const FIELDS = new Set(['model', 'max_tokens', 'system', 'messages', 'thinking', 'output_config', 'fallbacks']);
// The one beta the game uses (the professors' refusal fallback).
const BETAS = new Set(['server-side-fallback-2026-07-01']);
const USES = ['sage', 'voices', 'motivator', 'chronicler', 'teacher'];

// What the game may ask of each model: { [model]: { maxTokens, price } },
// read from the game's own config so the two never drift apart. A use with no
// price of its own (the chronicler) is priced as another use of its model.
export function modelRules(config = CONFIG) {
  const rules = {};
  for (const use of USES) {
    const c = config[use];
    if (!c?.model) continue;
    const r = (rules[c.model] ??= { maxTokens: 0, price: null });
    r.maxTokens = Math.max(r.maxTokens, c.maxTokens ?? 0);
    if (c.price) r.price = c.price;
  }
  const dearest = Object.values(rules)
    .map((r) => r.price)
    .filter(Boolean)
    .sort((a, b) => b.output - a.output)[0] ?? { input: 0, output: 0 };
  for (const r of Object.values(rules)) r.price ??= dearest;
  return rules;
}

// cents for a reply's usage at a price in dollars a million tokens
export function centsOf(usage, price) {
  const inTok = (usage?.input_tokens ?? 0) + (usage?.cache_creation_input_tokens ?? 0) + (usage?.cache_read_input_tokens ?? 0);
  const outTok = usage?.output_tokens ?? 0;
  return ((inTok * price.input + outTok * price.output) / 1e6) * 100;
}

// The visitor, as the host saw them: hosts like Render APPEND the real client
// to x-forwarded-for, so the last entry is the one to trust (CompNinja's
// clientIp, the same rule on the same host).
export function visitorOf(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',').pop().trim();
  return req.socket?.remoteAddress || 'unknown';
}

// Is this body one the game would send? → null, or why not (a plain line)
export function refuseBody(body, rules) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'the body is not a JSON object';
  for (const k of Object.keys(body)) if (!FIELDS.has(k)) return `"${k}" is not something the game sends`;
  const rule = rules[body.model];
  if (!rule) return `the model "${body.model}" is not one the game uses`;
  if (!Number.isInteger(body.max_tokens) || body.max_tokens < 1 || body.max_tokens > rule.maxTokens)
    return `max_tokens must be 1–${rule.maxTokens} for ${body.model}`;
  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 40) return 'messages must be a list of 1–40';
  const textOnly = (content) =>
    typeof content === 'string' || (Array.isArray(content) && content.every((b) => b && b.type === 'text' && typeof b.text === 'string'));
  for (const m of body.messages) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || !textOnly(m.content)) return 'messages must be plain text, user and assistant';
  }
  if (body.system !== undefined && !textOnly(body.system)) return 'system must be plain text';
  if (body.output_config !== undefined) {
    const oc = body.output_config;
    if (!oc || typeof oc !== 'object' || Object.keys(oc).some((k) => k !== 'effort')) return 'output_config may only set effort';
  }
  if (body.fallbacks !== undefined && body.fallbacks !== 'default') return 'fallbacks may only be "default"';
  return null;
}

const utcDay = (ms) => new Date(ms).toISOString().slice(0, 10);

export function createAiProxy({
  apiKey,
  origins = DEFAULT_ORIGINS,
  budgetCents = 200, // all players together, a UTC day ($2)
  visitorCents = 25, // one visitor, a UTC day
  perMinute = 20, // one visitor's requests a minute
  upstream = UPSTREAM,
  config = CONFIG,
  now = Date.now,
  fetchImpl = (...a) => fetch(...a),
  log = (...a) => console.log('[ai]', ...a),
  health = () => ({}), // what else /healthz should say (server.js: where the accounts are kept)
} = {}) {
  const rules = modelRules(config);
  const allowed = new Set(origins);
  // the day's spend, all together and by visitor; each visitor's recent requests
  const ledger = { day: utcDay(now()), total: 0, calls: 0, visitors: new Map() };
  const hits = new Map();

  function turnDay() {
    const d = utcDay(now());
    if (d !== ledger.day) {
      ledger.day = d;
      ledger.total = 0;
      ledger.calls = 0;
      ledger.visitors.clear();
    }
  }

  function tooFast(who) {
    const t = now();
    const recent = (hits.get(who) ?? []).filter((x) => t - x < 60_000);
    recent.push(t);
    hits.set(who, recent);
    if (hits.size > 2000) for (const [k, v] of hits) if (!v.some((x) => t - x < 60_000)) hits.delete(k);
    return recent.length > perMinute;
  }

  function cors(req, res) {
    const origin = req.headers.origin;
    if (!origin || !allowed.has(origin)) return false;
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    // the SDK reads these to decide whether to retry; a browser hides them unless told
    res.setHeader('Access-Control-Expose-Headers', 'x-should-retry, retry-after, request-id');
    return true;
  }

  // an answer in the API's own error shape, so the SDK raises its usual error class
  function fail(res, status, type, message, extra = {}) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('x-should-retry', 'false'); // none of our refusals gets better by asking again at once
    for (const [k, v] of Object.entries(extra)) res.setHeader(k, v);
    res.end(JSON.stringify({ type: 'error', error: { type, message } }));
  }

  function readBody(req) {
    return new Promise((resolve, reject) => {
      let size = 0;
      const chunks = [];
      req.on('data', (c) => {
        size += c.length;
        // past the limit: refused at once (the answer closes the connection);
        // the rest is let fall, so the answer is heard before the line goes
        if (size > MAX_BODY) reject(Object.assign(new Error('too large'), { tooLarge: true }));
        else chunks.push(c);
      });
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      req.on('error', reject);
    });
  }

  async function handle(req, res) {
    const url = new URL(req.url, 'http://x');

    if (req.method === 'GET' && url.pathname === '/healthz') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: true, key: !!apiKey, ...health() }));
      return;
    }
    if (req.method === 'GET' && url.pathname === '/') {
      res.statusCode = 302; // nothing to see here: the game is on GitHub Pages
      res.setHeader('Location', GAME_URL);
      res.end();
      return;
    }
    if (url.pathname !== PATH) return fail(res, 404, 'not_found_error', 'Nothing here.');

    if (req.method === 'OPTIONS') {
      if (!cors(req, res)) {
        res.statusCode = 403;
        res.end();
        return;
      }
      res.statusCode = 204;
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || 'content-type');
      res.setHeader('Access-Control-Max-Age', '86400');
      res.end();
      return;
    }
    if (req.method !== 'POST') return fail(res, 405, 'invalid_request_error', 'POST only.');
    if (!cors(req, res)) return fail(res, 403, 'permission_error', 'This page may not use the Sage.');
    if (!apiKey) return fail(res, 503, 'api_error', 'The Sage has no key on this server.');

    turnDay();
    const who = visitorOf(req);
    if (tooFast(who)) return fail(res, 429, 'rate_limit_error', 'Too many questions at once.', { 'retry-after': '60' });
    if (ledger.total >= budgetCents) return fail(res, 429, 'rate_limit_error', 'The Sage is resting for the day (the day’s budget is spent).');
    if ((ledger.visitors.get(who) ?? 0) >= visitorCents) return fail(res, 429, 'rate_limit_error', 'The Sage is resting for you today.');

    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (err) {
      if (err?.tooLarge) return fail(res, 413, 'request_too_large', 'Too long for the Sage.', { Connection: 'close' });
      return fail(res, 400, 'invalid_request_error', 'The body is not JSON.');
    }
    const why = refuseBody(body, rules);
    if (why) return fail(res, 400, 'invalid_request_error', why);

    const headers = {
      'content-type': 'application/json',
      'x-api-key': apiKey, // the server's own: whatever the browser sent is never passed on
      'anthropic-version': req.headers['anthropic-version'] || '2023-06-01',
    };
    const betas = String(req.headers['anthropic-beta'] ?? '')
      .split(',')
      .map((b) => b.trim())
      .filter((b) => BETAS.has(b));
    if (betas.length) headers['anthropic-beta'] = betas.join(',');
    const target = `${upstream}/v1/messages${url.searchParams.get('beta') === 'true' ? '?beta=true' : ''}`;

    let reply, text;
    try {
      reply = await fetchImpl(target, { method: 'POST', headers, body: JSON.stringify(body) });
      text = await reply.text();
    } catch (err) {
      log('upstream unreachable:', err?.message ?? err);
      return fail(res, 502, 'api_error', 'The Sage could not be reached.');
    }

    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // passed on as it came
    }
    if (reply.status === 401 || reply.status === 403 || (reply.status === 400 && /credit|billing/i.test(text))) {
      // the SERVER's key or account: nothing a player can mend, so it is told as the Sage being away
      log(`Anthropic refused the server's key (${reply.status}):`, text.slice(0, 300));
      return fail(res, 502, 'api_error', 'The Sage is away.');
    }
    if (reply.ok && json?.usage) {
      const rule = rules[json.model] ?? rules[body.model];
      const cents = centsOf(json.usage, rule.price);
      ledger.total += cents;
      ledger.calls += 1;
      ledger.visitors.set(who, (ledger.visitors.get(who) ?? 0) + cents);
    }
    res.statusCode = reply.status;
    res.setHeader('Content-Type', reply.headers.get('content-type') || 'application/json');
    const rid = reply.headers.get('request-id');
    if (rid) res.setHeader('request-id', rid);
    if (!reply.ok) res.setHeader('x-should-retry', 'false');
    res.end(text);
  }

  return { handle, ledger, rules };
}
