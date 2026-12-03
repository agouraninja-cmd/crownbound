// Crownbound accounts: a player's save kept on the game's server, so the same
// character can be opened on another computer — and so the Quest Board on his
// phone and the game on his laptop are one board (2026-12-03, the owner:
// "create a way for people to have a crownbound account that saves their game
// data").
//
// An account is an email and a password. The password is never kept, only its
// scrypt hash; a session is a random token of which only the sha256 is kept;
// and a recovery code, shown once when the account is made, is the way back in
// when the password is forgotten (the server sends no mail). No cookies: the
// browser sends `Authorization: Bearer <token>`, since the game and this
// server live at different addresses.
//
// The save itself is one text (the game's own JSON) with a revision number:
//   GET  /api/account/save?since=N   the save, if it is newer than N
//   PUT  /api/account/save           { base, save, device?, tx?, ops? } — taken
//        only if `base` is the revision it stands on, else 409: whoever wrote
//        in between is not written over.
// A write may say WHAT it did as a short list of `ops` (the phone's board
// does: "this deed done", "that deed set"). Those are kept in a change log
// beside the save, so a game that is open at the time can do the same things
// itself instead of swapping its whole save. A write with no ops is a whole
// save and nothing more; no log entry is made for it, and that is how the two
// are told apart.
//
//   POST /api/account/signup    { email, password }            → token, user, recovery
//   POST /api/account/login     { email, password }            → token, user
//   POST /api/account/logout                                   (this session ends)
//   GET  /api/account/me                                       → user, save's revision
//   POST /api/account/recover   { email, recovery, password }  → token, user, a NEW recovery
//   POST /api/account/password  { current, password }          → a new token (the others end)
//   POST /api/account/delete    { password }                   (the account and its save, gone)
//
// Every refusal is { error: { code, message } }, the message a plain sentence
// a player can be shown. Pure of any server, as the Sage's house is:
// createAccounts() returns a handler for Node's http (server.js) that
// scripts/accounts-check.mjs drives on a store in memory.
//
// ONE SERVER INSTANCE is assumed (Render's single web service): a save's
// compare-and-write is made atomic by a queue in this process, and what is
// remembered here between requests (sessions just checked, each save's
// revision) is taken to be the truth. Two instances on one store would need
// the store itself to do the comparing.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { promisify } from 'node:util';
import { DEFAULT_ORIGINS, visitorOf } from './aiproxy.js';

const gzip = promisify(zlib.gzip);
const gunzip = promisify(zlib.gunzip);

export const PREFIX = '/api/account/';
export const MAX_SAVE = 4 * 1024 * 1024; // a save's text, at the very most (a year's play is well under 1 MB)
export const MAX_BODY = 16 * 1024; // every other request: an email and a password
export const SESSION_DAYS = 180;
export const LOG_KEPT = 40; // change-log entries kept, the newest
const LOG_BYTES = 256 * 1024; // …and never more of them than this, whatever was sent
const MAX_OPS = 50;
const MAX_OP_BYTES = 2 * 1024;
const GZ = 'gz:'; // a save's text as it lies in the store: gzip, base64, under this mark

// scrypt as it is asked by default; the check script asks cheaper. Each hash
// keeps its own cost beside it, so this can be raised later and old passwords
// still open.
export const SCRYPT = { N: 32768, r: 8, p: 1 };

export const LIMITS = {
  signup: { max: 5, windowMs: 3600_000 }, // accounts made from one address, an hour
  signupAll: { max: 100, windowMs: 3600_000 }, // …and from everywhere together (each costs the server two long hashes)
  authIp: { max: 10, windowMs: 600_000 }, // sign-ins and recoveries from one address, ten minutes
  authPair: { max: 8, windowMs: 600_000 }, // …for one email from one address
  // …and for one email from everywhere. Far looser than the two above, on purpose: were it tight, a
  // stranger's wrong guesses at an email would lock its owner out of his own account.
  authEmail: { max: 40, windowMs: 600_000 },
  authUser: { max: 8, windowMs: 600_000 }, // a signed-in player asked his password again (to change it, to delete)
  lookup: { max: 60, windowMs: 60_000 }, // tokens one address may have looked up in the store, a minute
  put: { max: 120, windowMs: 60_000 }, // one player's writes, a minute
  get: { max: 240, windowMs: 60_000 }, // one player's reads, a minute
};
// Saves in hand at one moment (a body being read, a save being unpacked): each
// is megabytes, and the counts a minute above do not bound how many at once.
const HEAVY_EACH = 2; // one player's
const HEAVY_ALL = 12; // everyone's
const HITS_KEPT = 5000; // the limits' own memory: so many visitors' late doings, and the oldest go

// no 0 or O, no 1, I or L: a code read off a slip of paper is not misread
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const sha256 = (text) => crypto.createHash('sha256').update(text).digest('hex');

// One visitor, for the limits: an IPv4 address whole; of an IPv6 address only
// its network (the first 64 bits). A home is handed that whole range, and a
// visitor free to pick any address in it would otherwise never meet a limit.
export function netOf(address) {
  const a = String(address ?? '').trim().toLowerCase().replace(/^\[|\]$/g, '').replace(/%.*$/, '');
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(a);
  if (mapped) return mapped[1];
  if (!a.includes(':')) return a || 'unknown';
  const [head, tail] = a.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = a.includes('::') ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right] : left;
  return `${groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, '')).join(':')}::/64`;
}

export function newRecoveryCode() {
  let s = '';
  for (let i = 0; i < 20; i++) s += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
  return s.match(/.{5}/g).join('-');
}
// typed with or without its dashes, in either case
const tidyCode = (code) => String(code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
// the same password typed on a phone and on a laptop is the same password
const tidyPassword = (p) => p.normalize('NFKC');
const tidyEmail = (e) => String(e ?? '').trim().toLowerCase();
const emailOk = (e) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const passwordOk = (p) => typeof p === 'string' && p.length >= 8 && p.length <= 200;

// Is this text a Crownbound save? The Scribe's own test (state.js parseSave).
export function looksLikeSave(text) {
  try {
    const s = JSON.parse(text);
    return !!s && typeof s === 'object' && !Array.isArray(s) && typeof s.saveVersion === 'number' && !!s.stats && typeof s.stats === 'object' && !!s.quests && typeof s.quests === 'object';
  } catch {
    return false;
  }
}

export function createAccounts({
  store,
  origins = DEFAULT_ORIGINS,
  now = Date.now,
  log = (...a) => console.log('[account]', ...a),
  scrypt = SCRYPT,
  limits = {},
  maxSave = MAX_SAVE,
  sessionCacheMs = 60_000, // how long a session just checked is taken on trust
} = {}) {
  const allowed = new Set(origins);
  const L = { ...LIMITS, ...limits };

  // ---------- the store, its failures marked as its own ----------
  const storeFailed = (err) => {
    throw Object.assign(new Error('the store failed'), { store: true, cause: err });
  };
  const db = {
    get: (k) => store.get(k).catch(storeFailed),
    set: (k, v, o) => store.set(k, v, o).catch(storeFailed),
    setnx: (k, v) => store.setnx(k, v).catch(storeFailed),
    del: (k) => store.del(k).catch(storeFailed),
  };
  const getJson = async (k) => {
    const text = await db.get(k);
    if (text === null) return null;
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  };

  // ---------- passwords and codes ----------
  const scryptKey = (secret, salt, { N, r, p }) =>
    new Promise((resolve, reject) => {
      crypto.scrypt(secret, salt, 64, { N, r, p, maxmem: 256 * N * r }, (err, key) => (err ? reject(err) : resolve(key)));
    });
  async function hashSecret(secret) {
    const salt = crypto.randomBytes(16);
    const key = await scryptKey(secret, salt, scrypt);
    return `scrypt$${scrypt.N}$${scrypt.r}$${scrypt.p}$${salt.toString('base64')}$${key.toString('base64')}`;
  }
  async function verifySecret(stored, secret) {
    const [kind, N, r, p, salt, key] = String(stored ?? '').split('$');
    if (kind !== 'scrypt' || !key) return false;
    const want = Buffer.from(key, 'base64');
    const got = await scryptKey(secret, Buffer.from(salt, 'base64'), { N: Number(N), r: Number(r), p: Number(p) });
    return want.length === got.length && crypto.timingSafeEqual(want, got);
  }
  // An email nobody has is answered as slowly as a wrong password, so the time
  // an answer takes says nothing of who has an account.
  let dummy = null;
  const wasteTime = async (secret) => {
    dummy ??= hashSecret('nobody’s password');
    await verifySecret(await dummy, secret);
  };

  // ---------- how often ----------
  const hits = new Map(); // 'bucket|who' → the moments of late
  let prunedAt = 0;
  // → 0 if this one may pass, else the seconds until one may
  function tooSoon(bucket, who) {
    const { max, windowMs } = L[bucket];
    const t = now();
    const key = `${bucket}|${who}`;
    const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return Math.max(1, Math.ceil((recent[0] + windowMs - t) / 1000));
    }
    recent.push(t);
    hits.delete(key);
    hits.set(key, recent); // (the latest to act stands last: the first in the map is the longest quiet)
    if (hits.size > HITS_KEPT && t - prunedAt >= 10_000) {
      prunedAt = t;
      for (const [k, v] of hits) if (!v.some((x) => t - x < L[k.split('|')[0]].windowMs)) hits.delete(k);
    }
    while (hits.size > HITS_KEPT * 2) hits.delete(hits.keys().next().value); // never without bound
    return 0;
  }
  const visitor = (req) => netOf(visitorOf(req));

  // ---------- sessions ----------
  const sessions = new Map(); // sha256(token) → { uid, email, createdAt, until }: checked a moment ago
  const unknown = new Map(); // sha256(token) → until: tokens the store does not know (never good again: a token is not reused)
  const ended = new Map(); // uid → how many times all its sessions were ended while this server has been up
  const forget = (uid) => {
    ended.set(uid, (ended.get(uid) ?? 0) + 1);
    for (const [h, s] of sessions) if (s.uid === uid) sessions.delete(h);
  };
  // a map of things remembered a while, kept to a size: the stale go, then the oldest
  const trim = (map, max, stale) => {
    if (map.size <= max) return;
    for (const [k, v] of map) if (stale(v)) map.delete(k);
    while (map.size > max) map.delete(map.keys().next().value);
  };

  async function openSession(user) {
    const token = crypto.randomBytes(32).toString('base64url');
    await db.set(`s:${sha256(token)}`, JSON.stringify({ uid: user.id, epoch: user.epoch, at: now() }), { ttl: SESSION_DAYS * 86400 });
    return token;
  }

  // the player a request speaks for, or null: { uid, email, createdAt, hash }
  async function whoAsks(req) {
    const m = /^Bearer\s+([\w-]{20,200})$/.exec(String(req.headers.authorization ?? ''));
    if (!m) return null;
    const hash = sha256(m[1]);
    const known = sessions.get(hash);
    if (known && known.until > now()) return { ...known, hash };
    sessions.delete(hash);
    if ((unknown.get(hash) ?? 0) > now()) return null;
    // A token not seen lately is looked up in the store — so many a minute from
    // one address and no more: made-up tokens would otherwise be a free way to
    // spend the store's every command. (Refused as "slow down", never as "sign
    // in again": a player at that address must not be signed out by it.)
    const wait = tooSoon('lookup', visitor(req));
    if (wait) throw Object.assign(new Error('too many tokens tried'), { slow: wait });
    const s = await getJson(`s:${hash}`);
    const before = s?.uid ? ended.get(s.uid) ?? 0 : 0;
    const user = s?.uid ? await getJson(`u:${s.uid}`) : null;
    // a session is good only while the account's epoch is the one it was opened
    // under: a changed password, a recovery or a deletion ends every older one
    if (!user || user.epoch !== s.epoch) {
      unknown.set(hash, now() + 3600_000);
      trim(unknown, 5000, (until) => until <= now());
      return null;
    }
    // an account in use never finds itself signed out: its days are counted afresh now and then
    if (now() - (s.at ?? 0) > 7 * 86400_000) {
      await db.set(`s:${hash}`, JSON.stringify({ uid: s.uid, epoch: s.epoch, at: now() }), { ttl: SESSION_DAYS * 86400 });
    }
    const entry = { uid: user.id, email: user.email, createdAt: user.createdAt, until: now() + sessionCacheMs };
    // (its sessions ended while it was being read — a password changed that very moment: good for this once, not remembered)
    if ((ended.get(user.id) ?? 0) === before) {
      sessions.set(hash, entry);
      trim(sessions, 5000, (e) => e.until <= now());
    }
    trim(ended, 5000, () => false);
    return { ...entry, hash };
  }

  // ---------- the save ----------
  // What is remembered of each player's save between requests, so a game that
  // asks every few seconds "anything new since N?" costs the store nothing:
  // uid → { meta: { rev, at, device } (rev 0 = none yet), log: [...] | undefined }
  const saves = new Map();
  const gone = new Set(); // accounts deleted while this server has been up: a write still queued for one is turned away
  const remember = (uid, entry) => {
    saves.delete(uid);
    saves.set(uid, entry);
    if (saves.size > 2000) saves.delete(saves.keys().next().value);
    return entry;
  };

  async function metaOf(uid) {
    const known = saves.get(uid);
    if (known) return known.meta;
    const rec = await getJson(`sv:${uid}`);
    const meta = rec ? { rev: rec.rev, at: rec.at, device: rec.device ?? '' } : { rev: 0 };
    remember(uid, { meta });
    return meta;
  }

  async function logOf(uid) {
    const known = saves.get(uid);
    if (known?.log) return known.log;
    const stored = await getJson(`ch:${uid}`);
    const entries = Array.isArray(stored) ? stored : [];
    if (saves.has(uid)) saves.get(uid).log = entries;
    return entries;
  }

  async function saveText(uid) {
    const rec = await getJson(`sv:${uid}`);
    if (!rec) return null;
    const stored = String(rec.save ?? '');
    const text = stored.startsWith(GZ) ? (await gunzip(Buffer.from(stored.slice(GZ.length), 'base64'))).toString('utf8') : stored;
    return { rev: rec.rev, at: rec.at, device: rec.device ?? '', save: text };
  }

  // A save in hand (HEAVY_EACH, HEAVY_ALL): past either count the asker is told
  // to come back in a moment, and nothing of his is read.
  const inHand = new Map(); // uid → how many
  let inHandAll = 0;
  async function heavy(uid, res, fn) {
    const mine = inHand.get(uid) ?? 0;
    if (mine >= HEAVY_EACH || inHandAll >= HEAVY_ALL) return slowDown(res, 2);
    inHand.set(uid, mine + 1);
    inHandAll += 1;
    try {
      return await fn();
    } finally {
      inHandAll -= 1;
      if (inHand.get(uid) > 1) inHand.set(uid, inHand.get(uid) - 1);
      else inHand.delete(uid);
    }
  }

  // one player's writes, one at a time (see ONE SERVER INSTANCE above)
  const queues = new Map();
  function inTurn(uid, fn) {
    const before = queues.get(uid) ?? Promise.resolve();
    const mine = before.then(fn);
    const tail = mine.catch(() => {});
    queues.set(uid, tail);
    tail.then(() => {
      if (queues.get(uid) === tail) queues.delete(uid);
    });
    return mine;
  }

  // ---------- answers ----------
  function cors(req, res) {
    const origin = req.headers.origin;
    if (!origin || !allowed.has(origin)) return false;
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Expose-Headers', 'retry-after');
    return true;
  }
  function send(res, status, body, headers = {}) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
    res.end(JSON.stringify(body));
  }
  const fail = (res, status, code, message, extra = {}, headers = {}) => send(res, status, { error: { code, message }, ...extra }, headers);
  const slowDown = (res, seconds) => fail(res, 429, 'slow_down', 'Too many tries. Wait a little and try again.', {}, { 'retry-after': String(seconds) });
  const noAuth = (res) => fail(res, 401, 'auth', 'Please sign in again.');

  // A body past its limit is not kept, but it is heard out before it is
  // refused: an answer sent while a browser is still sending is often never
  // read. One three times too long is simply cut off.
  function readBody(req, max) {
    return new Promise((resolve, reject) => {
      const tooLarge = () => Object.assign(new Error('too large'), { tooLarge: true });
      let size = 0;
      let chunks = [];
      req.on('data', (c) => {
        size += c.length;
        if (size <= max) chunks.push(c);
        else {
          chunks = null;
          if (size > max * 3) {
            reject(tooLarge());
            req.destroy();
          }
        }
      });
      req.on('end', () => (chunks ? resolve(Buffer.concat(chunks).toString('utf8')) : reject(tooLarge())));
      req.on('error', reject);
    });
  }
  // the body as a JSON object — or null, the refusal already sent
  async function bodyOf(req, res, max = MAX_BODY) {
    let body;
    try {
      body = JSON.parse(await readBody(req, max));
    } catch (err) {
      if (err?.tooLarge) fail(res, 413, 'too_large', 'That is too much to send.', {}, { Connection: 'close' });
      else fail(res, 400, 'bad_request', 'That request could not be read.');
      return null;
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      fail(res, 400, 'bad_request', 'That request could not be read.');
      return null;
    }
    return body;
  }

  // ---------- the routes ----------
  const routes = {
    'POST signup': async (req, res) => {
      const wait = tooSoon('signup', visitor(req)) || tooSoon('signupAll', 'all');
      if (wait) return slowDown(res, wait);
      const body = await bodyOf(req, res);
      if (!body) return;
      const email = tidyEmail(body.email);
      if (!emailOk(email)) return fail(res, 400, 'bad_email', 'That does not look like an email address.');
      if (!passwordOk(body.password)) return fail(res, 400, 'weak_password', 'A password needs at least 8 characters.');
      const taken = () => fail(res, 409, 'taken', 'There is already an account with that email. Sign in instead.');
      const holder = await db.get(`e:${email}`);
      if (holder !== null) {
        if ((await db.get(`u:${holder}`)) !== null) return taken();
        await db.del(`e:${email}`); // held for an account that is gone (a deletion cut short): free again
      }
      const recovery = newRecoveryCode();
      const user = {
        id: crypto.randomBytes(12).toString('hex'),
        email,
        pass: await hashSecret(tidyPassword(body.password)),
        recovery: await hashSecret(tidyCode(recovery)),
        epoch: 1,
        createdAt: new Date(now()).toISOString(),
      };
      // The account is written first and the email claimed after, in one step:
      // an email is then never held by an account that is not there, and of
      // two who ask for it at once, one is told it is taken.
      await db.set(`u:${user.id}`, JSON.stringify(user));
      if (!(await db.setnx(`e:${email}`, user.id))) {
        await store.del(`u:${user.id}`).catch(() => {});
        return taken();
      }
      const token = await openSession(user);
      log('signup', user.id);
      send(res, 201, { token, user: { id: user.id, email }, recovery });
    },

    'POST login': async (req, res) => {
      const body = await bodyOf(req, res);
      if (!body) return;
      const email = tidyEmail(body.email).slice(0, 254);
      const from = visitor(req);
      const wait = tooSoon('authIp', from) || tooSoon('authPair', `${email}|${from}`) || tooSoon('authEmail', email);
      if (wait) return slowDown(res, wait);
      const password = typeof body.password === 'string' ? tidyPassword(body.password.slice(0, 200)) : '';
      const uid = await db.get(`e:${email}`);
      const user = uid ? await getJson(`u:${uid}`) : null;
      let ok = false;
      if (user) ok = await verifySecret(user.pass, password);
      else await wasteTime(password);
      if (!ok) return fail(res, 401, 'bad_login', 'That email and password do not match an account.');
      const token = await openSession(user);
      send(res, 200, { token, user: { id: user.id, email: user.email } });
    },

    'POST logout': async (req, res) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      await db.del(`s:${me.hash}`);
      sessions.delete(me.hash);
      send(res, 200, { ok: true });
    },

    'GET me': async (req, res) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      const meta = await metaOf(me.uid);
      send(res, 200, {
        user: { id: me.uid, email: me.email, createdAt: me.createdAt },
        save: meta.rev ? { rev: meta.rev, at: meta.at, device: meta.device } : null,
      });
    },

    'POST recover': async (req, res) => {
      const body = await bodyOf(req, res);
      if (!body) return;
      const email = tidyEmail(body.email).slice(0, 254);
      const from = visitor(req);
      const wait = tooSoon('authIp', from) || tooSoon('authPair', `${email}|${from}`) || tooSoon('authEmail', email);
      if (wait) return slowDown(res, wait);
      if (!passwordOk(body.password)) return fail(res, 400, 'weak_password', 'A password needs at least 8 characters.');
      const code = tidyCode(body.recovery).slice(0, 64);
      const uid = await db.get(`e:${email}`);
      const user = uid ? await getJson(`u:${uid}`) : null;
      let ok = false;
      if (user) ok = await verifySecret(user.recovery, code);
      else await wasteTime(code);
      if (!ok) return fail(res, 401, 'bad_recovery', 'That email and recovery code do not match an account.');
      // a code is good once: the password is new, and so is the code for the next time
      const recovery = newRecoveryCode();
      user.pass = await hashSecret(tidyPassword(body.password));
      user.recovery = await hashSecret(tidyCode(recovery));
      user.epoch += 1; // every session opened before this is over
      await db.set(`u:${user.id}`, JSON.stringify(user));
      forget(user.id);
      const token = await openSession(user);
      log('recovered', user.id);
      send(res, 200, { token, user: { id: user.id, email: user.email }, recovery });
    },

    'POST password': async (req, res) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      const wait = tooSoon('authUser', me.uid); // (his own count: no stranger's guesses at his email can use it up)
      if (wait) return slowDown(res, wait);
      const body = await bodyOf(req, res);
      if (!body) return;
      const user = await getJson(`u:${me.uid}`);
      if (!user) return noAuth(res);
      const current = typeof body.current === 'string' ? tidyPassword(body.current.slice(0, 200)) : '';
      if (!(await verifySecret(user.pass, current))) return fail(res, 401, 'bad_login', 'That is not your current password.');
      if (!passwordOk(body.password)) return fail(res, 400, 'weak_password', 'A password needs at least 8 characters.');
      user.pass = await hashSecret(tidyPassword(body.password));
      user.epoch += 1; // the other devices are signed out; this one is handed a new token
      await db.set(`u:${user.id}`, JSON.stringify(user));
      forget(user.id);
      const token = await openSession(user);
      log('password changed', user.id);
      send(res, 200, { ok: true, token });
    },

    'POST delete': async (req, res) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      const wait = tooSoon('authUser', me.uid); // (his own count: no stranger's guesses at his email can use it up)
      if (wait) return slowDown(res, wait);
      const body = await bodyOf(req, res);
      if (!body) return;
      const user = await getJson(`u:${me.uid}`);
      if (!user) return noAuth(res);
      const password = typeof body.password === 'string' ? tidyPassword(body.password.slice(0, 200)) : '';
      if (!(await verifySecret(user.pass, password))) return fail(res, 401, 'bad_login', 'That is not your password.');
      // in the save's own queue, so a write on its way is not set down after the account is gone
      await inTurn(me.uid, async () => {
        try {
          // The save goes first and the account after it: should the store fail
          // part-way, what is left is an account that can ask again — never a
          // save with no account left to delete it.
          await db.del(`sv:${me.uid}`);
          await db.del(`ch:${me.uid}`);
          await db.del(`u:${me.uid}`); // with no account, no session of its is good
        } finally {
          saves.delete(me.uid); // (what the store holds of the save is no longer what was remembered)
        }
        gone.add(me.uid); // only now: an account still there must still be let to write
        forget(me.uid);
        // The account is gone. What is left only tidies up after it, and a failure
        // here is not his to be told of: a session with no account is good for
        // nothing, and an email held for an account that is gone is freed at the
        // next sign-up that asks for it.
        await db.del(`s:${me.hash}`).catch(() => {});
        await db.del(`e:${user.email}`).catch(() => {});
      });
      log('deleted', me.uid);
      send(res, 200, { ok: true });
    },

    'GET save': async (req, res, url) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      const wait = tooSoon('get', me.uid);
      if (wait) return slowDown(res, wait);
      const asked = url.searchParams.get('since');
      const since = asked !== null && /^\d+$/.test(asked) ? Number(asked) : -1; // not said: the whole of it
      const meta = await metaOf(me.uid);
      if (!meta.rev) return send(res, 200, { rev: 0 });
      if (meta.rev === since) return send(res, 200, { rev: meta.rev, unchanged: true });
      await heavy(me.uid, res, async () => {
        const rec = await saveText(me.uid);
        if (!rec) return send(res, 200, { rev: 0 });
        const changes = (await logOf(me.uid)).filter((e) => e.rev > since && e.rev <= rec.rev);
        send(res, 200, { rev: rec.rev, at: rec.at, device: rec.device, save: rec.save, changes });
      });
    },

    'PUT save': async (req, res) => {
      const me = await whoAsks(req);
      if (!me) return noAuth(res);
      const wait = tooSoon('put', me.uid);
      if (wait) return slowDown(res, wait);
      await heavy(me.uid, res, async () => {
        // (a save's text inside a JSON body is longer than the text: every quote in it is escaped)
        const body = await bodyOf(req, res, maxSave * 2 + 64 * 1024);
        if (!body) return;
        const { base, save, device = '', tx = null, ops = null } = body;
        if (typeof save !== 'string') return fail(res, 400, 'bad_save', 'That is not a Crownbound save.');
        if (Buffer.byteLength(save, 'utf8') > maxSave) return fail(res, 413, 'too_large', 'That save is too large to keep.');
        if (!Number.isInteger(base) || base < 0) return fail(res, 400, 'bad_request', 'A save is sent with the revision it stands on.');
        if (typeof device !== 'string' || device.length > 40) return fail(res, 400, 'bad_request', 'The device’s name is too long.');
        if (tx !== null && (typeof tx !== 'string' || !tx || tx.length > 80)) return fail(res, 400, 'bad_request', 'That request could not be read.');
        if (ops !== null) {
          const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o) && JSON.stringify(o).length <= MAX_OP_BYTES;
          if (!Array.isArray(ops) || ops.length < 1 || ops.length > MAX_OPS || !ops.every(plain)) return fail(res, 400, 'bad_ops', 'That list of changes could not be read.');
        }
        if (!looksLikeSave(save)) return fail(res, 400, 'bad_save', 'That is not a Crownbound save.');
        const packed = GZ + (await gzip(Buffer.from(save, 'utf8'))).toString('base64');

        await inTurn(me.uid, async () => {
          if (gone.has(me.uid)) return noAuth(res);
          try {
            const meta = await metaOf(me.uid);
            const entries = tx !== null || ops !== null ? await logOf(me.uid) : null;
            // the same change sent twice (its answer was lost on the way) is done once
            if (tx !== null && entries.some((e) => e.tx === tx)) return send(res, 200, { ok: true, rev: meta.rev, duplicate: true });
            if (base !== meta.rev) {
              return fail(res, 409, 'conflict', 'This save was changed somewhere else since you last had it.', { rev: meta.rev });
            }
            const rev = meta.rev + 1;
            const at = new Date(now()).toISOString();
            await db.set(`sv:${me.uid}`, JSON.stringify({ rev, at, device, save: packed }));
            const entry = remember(me.uid, { meta: { rev, at, device }, log: entries ?? saves.get(me.uid)?.log });
            if (ops !== null) {
              // The save is written first: were the log to fail now, this revision
              // would only read as a whole save (which it also is) — never the
              // other way about, a change on the log that no save holds.
              let next = [...entries, { rev, at, device, tx, ops }].slice(-LOG_KEPT);
              while (next.length > 1 && JSON.stringify(next).length > LOG_BYTES) next = next.slice(1);
              try {
                await db.set(`ch:${me.uid}`, JSON.stringify(next));
                entry.log = next;
              } catch (err) {
                log('the change log could not be written for', me.uid, '-', err?.cause?.message ?? err?.message ?? err);
              }
            }
            send(res, 200, { ok: true, rev, at });
          } catch (err) {
            // The store failed somewhere in the writing — and a write that "failed"
            // may yet have landed. What is remembered of this save is let go, to be
            // read afresh from the store the next time anyone asks.
            saves.delete(me.uid);
            throw err;
          }
        });
      });
    },
  };
  const NAMES = new Set(Object.keys(routes).map((k) => k.split(' ')[1]));

  // → false at once for any path that is not an account's (server.js then asks the Sage's house)
  async function handle(req, res) {
    const url = new URL(req.url, 'http://x');
    if (!url.pathname.startsWith(PREFIX)) return false;
    const name = url.pathname.slice(PREFIX.length);

    if (req.method === 'OPTIONS') {
      if (!cors(req, res)) {
        res.statusCode = 403;
        res.end();
        return true;
      }
      res.statusCode = 204;
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || 'content-type, authorization');
      res.setHeader('Access-Control-Max-Age', '86400');
      res.end();
      return true;
    }
    if (!cors(req, res)) {
      fail(res, 403, 'forbidden', 'This page may not use Crownbound accounts.');
      return true;
    }
    const route = routes[`${req.method} ${name}`];
    if (!route) {
      if (NAMES.has(name)) fail(res, 405, 'method', 'That is not how this is asked.');
      else fail(res, 404, 'not_found', 'Nothing here.');
      return true;
    }
    try {
      await route(req, res, url);
    } catch (err) {
      if (res.headersSent) {
        res.end();
      } else if (err?.slow) {
        slowDown(res, err.slow);
      } else if (err?.store) {
        log('the store failed:', err.cause?.message ?? err.cause ?? err.message);
        fail(res, 503, 'store', 'Accounts cannot be reached just now. Try again in a minute.');
      } else {
        log('a request failed:', err?.message ?? err);
        fail(res, 500, 'server', 'Something went wrong on the server.');
      }
    }
    return true;
  }

  return { handle };
}
