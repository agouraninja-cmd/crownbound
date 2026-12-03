// The line to the account server (server/accounts.js — the same server that
// holds the Sage's key, CONFIG.ai.server). One function: api(method, path, …),
// which answers with the server's JSON or throws an AccountError whose `code`
// is the server's own ('bad_login', 'taken', 'conflict', 'auth', …) or, when no
// answer came at all, 'network' or 'timeout'. wordsFor() turns a code into a
// line a player can read.
//
// The signed-in player's token rides in the Authorization header — never a
// cookie: the game (GitHub Pages) and its server (Render) are different sites,
// and Safari gives a cross-site cookie to no one.
import { CONFIG } from '../state/config.js';

const SERVER = String(import.meta.env?.VITE_AI_SERVER || CONFIG.ai.server || '').replace(/\/+$/, '');

export class AccountError extends Error {
  constructor(code, message, extra = {}) {
    super(message);
    this.code = code;
    Object.assign(this, extra); // status, rev (a conflict's)
  }
}

export async function api(method, path, { token = null, body, timeout = CONFIG.account.timeoutMs, keepalive = false } = {}) {
  if (!SERVER) throw new AccountError('network', 'No server.');
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeout);
  let res;
  try {
    res = await fetch(`${SERVER}/api/account/${path}`, {
      method,
      headers: {
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: ctl.signal,
      keepalive,
    });
  } catch {
    throw new AccountError(ctl.signal.aborted ? 'timeout' : 'network', 'The server could not be reached.');
  } finally {
    clearTimeout(timer);
  }
  let json = null;
  try {
    json = await res.json();
  } catch {
    // an answer with no JSON in it is told by its status alone
  }
  if (!res.ok) {
    throw new AccountError(json?.error?.code ?? `http_${res.status}`, json?.error?.message ?? 'The server could not help.', {
      status: res.status,
      rev: json?.rev,
    });
  }
  return json ?? {};
}

// a failure, as a line for the player
const WORDS = {
  network: 'Can’t reach the server. Check your connection and try again.',
  timeout: 'The server is slow to wake. Give it a moment and try again.',
  bad_email: 'That doesn’t look like an email address.',
  weak_password: `A password needs ${CONFIG.account.passMin} letters or more.`,
  taken: 'There is already an account with that email. Sign in instead.',
  bad_login: 'That email and password don’t match.',
  bad_recovery: 'That email and recovery code don’t match.',
  slow_down: 'Too many tries. Wait a few minutes and try again.',
  auth: 'You have been signed out. Sign in again.',
  store: 'The server can’t reach its records just now. Try again in a minute.',
  too_large: 'Your save is too large for the account.',
};
export const wordsFor = (err) => WORDS[err?.code] ?? err?.message ?? 'Something went wrong. Try again.';
