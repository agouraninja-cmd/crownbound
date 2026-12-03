// Crownbound's server: the Sage's house (server/aiproxy.js). It holds the
// Anthropic API key so that no player ever has to give one — the way
// CompNinja's server holds its own. The game itself is still the static build
// on GitHub Pages; this serves only its AI.
//
//   npm start        → node server.js (PORT, default 8787)
//
// Environment (or a local .env, never committed):
//   ANTHROPIC_API_KEY      required — the key every player's AI is asked under
//   AI_DAILY_BUDGET_CENTS  all players together, a UTC day (default 200 = $2)
//   AI_VISITOR_CENTS       one visitor, a UTC day (default 25)
//   AI_PER_MINUTE          one visitor's requests a minute (default 20)
//   ALLOWED_ORIGINS        comma list of pages that may use it (default: the
//                          game on GitHub Pages and the local dev servers)
//   PORT                   set by the host
// Needs Node 18+ (the built-in fetch) and no npm packages.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAiProxy, DEFAULT_ORIGINS } from './server/aiproxy.js';

// a tiny .env loader (CompNinja's): a variable already set, even to '', wins
try {
  const envPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '.env');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
      const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
    }
  }
} catch {
  // no .env, no matter
}

const num = (v, d) => (v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : d);
const env = process.env;

const proxy = createAiProxy({
  apiKey: env.ANTHROPIC_API_KEY || '',
  budgetCents: num(env.AI_DAILY_BUDGET_CENTS, 200),
  visitorCents: num(env.AI_VISITOR_CENTS, 25),
  perMinute: num(env.AI_PER_MINUTE, 20),
  origins: env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean) : DEFAULT_ORIGINS,
});

const port = num(env.PORT, 8787);
http
  .createServer((req, res) => {
    proxy.handle(req, res).catch((err) => {
      console.error('[ai] the request failed:', err);
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    });
  })
  .listen(port, () => {
    console.log(`Crownbound's Sage is in on port ${port}${env.ANTHROPIC_API_KEY ? '' : ' — WITHOUT a key (set ANTHROPIC_API_KEY)'}.`);
  });
