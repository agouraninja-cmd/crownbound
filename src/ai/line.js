// The game's line to the Sage's house (server.js, server/aiproxy.js). Since
// 2026-12-03 every AI call — the Sage's judgments, the Chronicler's weeks, the
// neighbours' free talk, the professors' answers — goes to Crownbound's own
// server, which asks Anthropic under the owner's key. No player gives a key:
// the AI is everyone's, as CompNinja's is.
//
//   aiReady()          may the AI be asked now? (a server, not resting, not switched off)
//   aiClient(opts)     the Anthropic SDK, pointed at the server
//   noteTrouble(err)   after a failure: a server that said "not now" is left
//                      alone for a while, so the game does not wait on it at
//                      every deed (a network failure is not: a server waking
//                      from its sleep answers the next time)
//
// The server is CONFIG.ai.server, or VITE_AI_SERVER at build time (a local
// server for a test: VITE_AI_SERVER=http://localhost:8787 npm run dev).
import Anthropic from '@anthropic-ai/sdk';
import { CONFIG } from '../state/config.js';

const SERVER = String(import.meta.env?.VITE_AI_SERVER || CONFIG.ai.server || '').replace(/\/+$/, '');

// the key a player once gave the Tome is no longer wanted: it leaves the browser
try {
  localStorage.removeItem('crownbound_sage_key');
} catch {
  // storage barred: nothing was kept there either
}

let restingUntil = 0;

// the device's switch: localStorage `crownbound_ai` = 'off' plays without the
// AI on this browser (the smoke suite's way of never reaching the server)
function switchedOff() {
  try {
    return localStorage.getItem('crownbound_ai') === 'off';
  } catch {
    return false;
  }
}

export function aiReady() {
  return !!SERVER && Date.now() >= restingUntil && !switchedOff();
}

export function aiClient({ timeout, maxRetries = 0 }) {
  return new Anthropic({
    baseURL: `${SERVER}/api/ai`,
    apiKey: 'crownbound', // never used: the server puts its own in its place
    dangerouslyAllowBrowser: true, // the browser holds no secret — the key is on the server
    timeout,
    maxRetries,
  });
}

export function noteTrouble(err) {
  const s = err?.status;
  if (s === 429) restingUntil = Date.now() + CONFIG.ai.restMs; // a budget spent, or asked too fast
  else if (s === 502 || s === 503 || s === 403) restingUntil = Date.now() + CONFIG.ai.restMs * 3; // no key there, or turned away
}
