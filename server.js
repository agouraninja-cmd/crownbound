// Crownbound's server: the Sage's house (server/aiproxy.js) and the accounts
// (server/accounts.js). It holds the Anthropic API key so that no player ever
// has to give one — the way CompNinja's server holds its own — and it keeps
// each account's save, so a player's character can be opened on another
// device. The game itself is still the static build on GitHub Pages.
//
//   npm start        → node server.js (PORT, default 8787)
//
// Environment (or a local .env, never committed):
//   ANTHROPIC_API_KEY      required — the key every player's AI is asked under
//   AI_DAILY_BUDGET_CENTS  all players together, a UTC day (default 200 = $2)
//   AI_VISITOR_CENTS       one visitor, a UTC day (default 25)
//   AI_PER_MINUTE          one visitor's requests a minute (default 20)
//   ALLOWED_ORIGINS        comma list of pages that may use it (default: the
//                          game on GitHub Pages, the iOS app and the local dev servers)
//   UPSTASH_REDIS_REST_URL    where the accounts are kept: an Upstash Redis
//   UPSTASH_REDIS_REST_TOKEN  database (its REST URL and token — both, or neither)
//   ACCOUNT_DATA_DIR       …or, with no Upstash, a folder on a disk that stays
//                          (a file a key). With neither, accounts are kept in
//                          memory and LOST whenever the server restarts.
//   PORT                   set by the host
// Needs Node 18+ (the built-in fetch) and no npm packages.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAiProxy, DEFAULT_ORIGINS } from './server/aiproxy.js';
import { createAccounts } from './server/accounts.js';
import { storeFromEnv } from './server/store.js';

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

const origins = env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean) : DEFAULT_ORIGINS;

// where the accounts are kept (server/store.js): Upstash, a folder, or — with nothing set — memory
const store = storeFromEnv(env);
const accounts = createAccounts({ store, origins });

const proxy = createAiProxy({
  apiKey: env.ANTHROPIC_API_KEY || '',
  budgetCents: num(env.AI_DAILY_BUDGET_CENTS, 200),
  visitorCents: num(env.AI_VISITOR_CENTS, 25),
  perMinute: num(env.AI_PER_MINUTE, 20),
  origins,
  health: () => ({ accounts: store.kind }),
});

const port = num(env.PORT, 8787);
http
  .createServer(async (req, res) => {
    try {
      // an account's request is the accounts'; everything else is the Sage's house's
      if (await accounts.handle(req, res)) return;
      await proxy.handle(req, res);
    } catch (err) {
      console.error('[server] the request failed:', err);
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    }
  })
  .listen(port, () => {
    console.log(`Crownbound's Sage is in on port ${port}${env.ANTHROPIC_API_KEY ? '' : ' — WITHOUT a key (set ANTHROPIC_API_KEY)'}.`);
    if (store.kind === 'upstash') console.log('Accounts are kept in Upstash Redis.');
    else if (store.kind === 'file') console.log(`Accounts are kept in the folder ${env.ACCOUNT_DATA_DIR}.`);
    else {
      console.warn('**********************************************************************');
      console.warn('* ACCOUNTS ARE KEPT IN MEMORY: every account and every saved game    *');
      console.warn('* will be LOST when this server restarts. Set UPSTASH_REDIS_REST_URL *');
      console.warn('* and UPSTASH_REDIS_REST_TOKEN (or ACCOUNT_DATA_DIR) to keep them.    *');
      console.warn('**********************************************************************');
    }
  });
