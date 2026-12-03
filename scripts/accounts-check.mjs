// Checks Crownbound's accounts (server/accounts.js, server/store.js) — no
// network, nothing kept:  node scripts/accounts-check.mjs
//
// It boots the accounts on a store in memory behind a real http server and
// asks as the game and the phone's board will: sign up, sign in, the save
// written and read by its revision, the change log, every refusal. Then the
// two other stores: a folder of files, and Upstash's REST API against a
// stand-in written here.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { createAccounts, netOf, MAX_SAVE, LOG_KEPT } from '../server/accounts.js';
import { memoryStore, fileStore, upstashStore, storeFromEnv } from '../server/store.js';

const problems = [];
const want = (ok, what) => {
  if (!ok) problems.push(what);
  console.log(`${ok ? '  ok ' : 'FAIL '} ${what}`);
};

const listen = (server) => new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port)));
const ORIGIN = 'http://localhost:5173';
const CHEAP = { N: 1024, r: 8, p: 1 }; // scrypt, quick enough to ask sixty times here
const servers = [];

// the accounts on a store, behind a server of their own → how to ask them
async function boot(store, options = {}) {
  const accounts = createAccounts({ store, scrypt: CHEAP, log: () => {}, ...options });
  const server = http.createServer(async (req, res) => {
    if (!(await accounts.handle(req, res))) {
      res.statusCode = 418; // not an account's: server.js would ask the Sage's house
      res.end();
    }
  });
  servers.push(server);
  const base = `http://127.0.0.1:${await listen(server)}`;
  // → { status, body, headers }
  const ask = async (method, route, { token, body, origin = ORIGIN, ip = '1.1.1.1', raw } = {}) => {
    const res = await fetch(`${base}${route}`, {
      method,
      headers: {
        ...(origin ? { origin } : {}),
        ...(token ? { authorization: `Bearer ${token}` } : {}),
        ...(body !== undefined || raw !== undefined ? { 'content-type': 'application/json' } : {}),
        'x-forwarded-for': `6.6.6.6, ${ip}`,
      },
      body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // an empty answer (a preflight)
    }
    return { status: res.status, body: json, headers: res.headers };
  };
  return { ask, base };
}

// a save as the game writes one — and a long one, for the store's sake
const saveOf = (extra = {}) => JSON.stringify({ saveVersion: 14, stats: { ath: { level: 1, xp: 0 } }, quests: { daily: { date: '2026-12-03', deeds: [] } }, coins: 0, ...extra });

// ---------- a store that counts what is asked of it ----------
const mem = memoryStore();
const asked = { get: 0, set: 0 };
const counting = {
  kind: 'memory',
  get: (k) => (asked.get++, mem.get(k)),
  set: (k, v, o) => (asked.set++, mem.set(k, v, o)),
  setnx: (k, v) => mem.setnx(k, v),
  del: (k) => mem.del(k),
};
let clock = Date.parse('2026-12-03T12:00:00Z');
const { ask, base } = await boot(counting, { now: () => clock });

// ---------- CORS ----------
const pre = await ask('OPTIONS', '/api/account/save', { origin: 'https://agouraninja-cmd.github.io' });
want(pre.status === 204 && pre.headers.get('access-control-allow-origin') === 'https://agouraninja-cmd.github.io' && /PUT/.test(pre.headers.get('access-control-allow-methods')) && /authorization/.test(pre.headers.get('access-control-allow-headers')), 'the game on GitHub Pages may ask (preflight: PUT, authorization)');
const preApp = await fetch(`${base}/api/account/login`, { method: 'OPTIONS', headers: { origin: 'capacitor://localhost', 'access-control-request-headers': 'authorization,content-type' } });
want(preApp.status === 204 && preApp.headers.get('access-control-allow-origin') === 'capacitor://localhost' && preApp.headers.get('access-control-allow-headers') === 'authorization,content-type', 'the iOS app may ask (preflight, its headers echoed)');
const preBad = await ask('OPTIONS', '/api/account/save', { origin: 'https://evil.example' });
want(preBad.status === 403 && !preBad.headers.get('access-control-allow-origin'), 'another site may not (preflight)');
want((await ask('POST', '/api/account/login', { origin: 'https://evil.example', body: {} })).status === 403, 'another site may not (POST)');
want((await ask('GET', '/api/account/me', { origin: null })).status === 403, 'no Origin at all may not');
want((await fetch(`${base}/api/ai/v1/messages`, { method: 'POST', headers: { origin: ORIGIN } })).status === 418, 'a path that is not an account’s is left for the Sage’s house');

// ---------- signing up ----------
const bad1 = await ask('POST', '/api/account/signup', { body: { email: 'not an email', password: 'long enough' } });
want(bad1.status === 400 && bad1.body.error.code === 'bad_email' && typeof bad1.body.error.message === 'string', 'a bad email → 400 bad_email, with a sentence to show');
const bad2 = await ask('POST', '/api/account/signup', { body: { email: 'wat@example.com', password: 'short' } });
want(bad2.status === 400 && bad2.body.error.code === 'weak_password', 'a short password → 400 weak_password');
want((await ask('POST', '/api/account/signup', { raw: '{nope' })).body?.error?.code === 'bad_request', 'not JSON → 400 bad_request');
const up = await ask('POST', '/api/account/signup', { body: { email: '  Wat@Example.com ', password: 'the first password' } });
const token = up.body?.token;
const recovery = up.body?.recovery;
want(up.status === 201 && /^[\w-]{43}$/.test(token ?? '') && /^[0-9a-f]{24}$/.test(up.body.user?.id ?? '') && up.body.user.email === 'wat@example.com', 'signed up → 201, a token, the email tidied');
want(/^([A-HJKMNP-Z2-9]{5}-){3}[A-HJKMNP-Z2-9]{5}$/.test(recovery ?? ''), `a recovery code in four fives, nothing in it to misread (${recovery})`);
const again = await ask('POST', '/api/account/signup', { body: { email: 'WAT@example.com', password: 'another password' } });
want(again.status === 409 && again.body.error.code === 'taken', 'the same email again → 409 taken');
const uid = up.body.user.id;
const userRec = JSON.parse(await mem.get(`u:${uid}`));
want(userRec.pass.startsWith('scrypt$') && !JSON.stringify(userRec).includes('the first password') && !JSON.stringify(userRec).includes(recovery.replace(/-/g, '')), 'neither the password nor the code is kept, only their hashes');
const sessionRec = await mem.get(`s:${crypto.createHash('sha256').update(token).digest('hex')}`);
want((await mem.get(`s:${token}`)) === null && sessionRec !== null && !sessionRec.includes(token) && JSON.parse(sessionRec).uid === uid, 'a session is kept under its token’s sha256, never the token itself');

// ---------- signing in ----------
const in1 = await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the first password' } });
const token2 = in1.body?.token;
want(in1.status === 200 && token2 && token2 !== token && in1.body.user.id === uid, 'signed in → 200, a token of its own');
const wrong = await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'not the password' } });
const nobody = await ask('POST', '/api/account/login', { body: { email: 'nobody@example.com', password: 'not the password' }, ip: '1.1.1.2' });
want(wrong.status === 401 && wrong.body.error.code === 'bad_login' && nobody.status === 401 && nobody.body.error.code === 'bad_login' && nobody.body.error.message === wrong.body.error.message, 'a wrong password and an unknown email are answered alike → 401 bad_login');

// ---------- who am I ----------
const me0 = await ask('GET', '/api/account/me', { token });
want(me0.status === 200 && me0.body.user.email === 'wat@example.com' && me0.body.user.id === uid && !!me0.body.user.createdAt && me0.body.save === null, 'me: the account, and no save yet');

// ---------- auth wanted ----------
const authWanted = [
  ['GET', '/api/account/me'],
  ['POST', '/api/account/logout'],
  ['POST', '/api/account/password'],
  ['POST', '/api/account/delete'],
  ['GET', '/api/account/save'],
  ['PUT', '/api/account/save'],
];
let allRefused = true;
for (const [m, r] of authWanted) {
  const none = await ask(m, r, { body: m === 'GET' ? undefined : {} });
  const forged = await ask(m, r, { token: 'x'.repeat(43), body: m === 'GET' ? undefined : {} });
  if (none.status !== 401 || none.body.error.code !== 'auth' || forged.status !== 401) allRefused = false;
}
want(allRefused, 'me, logout, password, delete and the save all want a session → 401 auth');
want((await ask('GET', '/api/account/nothing', { token })).body?.error?.code === 'not_found', 'an unknown route → 404 not_found');
want((await ask('GET', '/api/account/login')).status === 405, 'a route asked the wrong way → 405');

// ---------- the save, by its revision ----------
want((await ask('GET', '/api/account/save?since=0', { token })).body?.rev === 0, 'no save yet → { rev: 0 }');
const s1 = saveOf({ coins: 10 });
const s2 = saveOf({ coins: 20 }); // (another, to tell the two apart)
const put1 = await ask('PUT', '/api/account/save', { token, body: { base: 0, save: s1, device: 'laptop' } });
want(put1.status === 200 && put1.body.ok === true && put1.body.rev === 1 && !!put1.body.at, 'the first save, on base 0 → rev 1');
const get1 = await ask('GET', '/api/account/save?since=0', { token });
want(get1.body.rev === 1 && get1.body.save === s1 && get1.body.device === 'laptop' && get1.body.at === put1.body.at && Array.isArray(get1.body.changes) && get1.body.changes.length === 0, 'read back to the letter, with its device and no changes (a whole save)');
// warm now: a game asking "anything since 1?" costs the store nothing
const before = { ...asked };
const same = await ask('GET', '/api/account/save?since=1', { token });
want(same.body.rev === 1 && same.body.unchanged === true && same.body.save === undefined, 'since=1 → unchanged, the save not sent');
want(asked.get === before.get && asked.set === before.set, 'and the store was not asked (the session and the revision are remembered)');
want((await ask('GET', '/api/account/save', { token })).body.save === s1, 'no `since` at all → the whole save');
want((await ask('GET', '/api/account/me', { token })).body.save?.rev === 1, 'me tells the save’s revision');

// a stale base
const stale = await ask('PUT', '/api/account/save', { token, body: { base: 0, save: saveOf({ coins: 99 }) } });
want(stale.status === 409 && stale.body.error.code === 'conflict' && stale.body.rev === 1, 'written on a stale base → 409 conflict, with the revision it stands at');
want((await ask('GET', '/api/account/save?since=0', { token })).body.save === s1, 'and nothing was written over');

// ops: what the phone's board did, kept in the change log
const ops2 = [{ type: 'deed.add', date: '2026-12-03', text: 'Lift', at: 900 }];
const put2 = await ask('PUT', '/api/account/save', { token: token2, body: { base: 1, save: saveOf({ coins: 20 }), device: 'phone', tx: 'tx-one', ops: ops2 } });
want(put2.body.rev === 2, 'a write with ops → rev 2');
const put3 = await ask('PUT', '/api/account/save', { token, body: { base: 2, save: saveOf({ coins: 30 }), device: 'laptop' } });
const put4 = await ask('PUT', '/api/account/save', { token: token2, body: { base: 3, save: saveOf({ coins: 40 }), device: 'phone', tx: 'tx-two', ops: [{ type: 'deed.done', text: 'Lift' }, { type: 'weekly.set', text: 'Run' }] } });
want(put3.body.rev === 3 && put4.body.rev === 4, 'a whole save (rev 3), then ops again (rev 4)');
const since1 = await ask('GET', '/api/account/save?since=1', { token });
const revs = since1.body.changes.map((c) => c.rev);
want(revs.join() === '2,4' && since1.body.changes[0].tx === 'tx-one' && since1.body.changes[0].device === 'phone' && JSON.stringify(since1.body.changes[0].ops) === JSON.stringify(ops2) && since1.body.changes[1].ops.length === 2, 'the changes since 1: revs 2 and 4 with their ops, oldest first — rev 3 (a whole save) has no entry');
want((await ask('GET', '/api/account/save?since=2', { token })).body.changes.map((c) => c.rev).join() === '4', 'the changes since 2: only rev 4');

// the same tx twice
const sets = asked.set;
const dup = await ask('PUT', '/api/account/save', { token: token2, body: { base: 1, save: saveOf({ coins: 20 }), tx: 'tx-one', ops: ops2 } });
want(dup.status === 200 && dup.body.duplicate === true && dup.body.rev === 4 && asked.set === sets, 'a tx already on the log → 200 duplicate, the current revision, nothing written');

// refusals
const notSave = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: JSON.stringify({ hello: 'there' }) } });
const notJson = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: '{nope' } });
const notText = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: { saveVersion: 14, stats: {}, quests: {} } } });
want([notSave, notJson, notText].every((r) => r.status === 400 && r.body.error.code === 'bad_save'), 'what is not a save’s text → 400 bad_save');
const badOps = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: s1, ops: [] } });
const fatOp = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: s1, ops: [{ type: 'x', text: 'y'.repeat(3000) }] } });
const manyOps = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: s1, ops: Array.from({ length: 51 }, () => ({ type: 'x' })) } });
want([badOps, fatOp, manyOps].every((r) => r.status === 400 && r.body.error.code === 'bad_ops'), 'no ops, an op past 2 KB, more than 50 → 400 bad_ops');
want((await ask('PUT', '/api/account/save', { token, body: { base: 4, save: s1, device: 'd'.repeat(41) } })).status === 400, 'a device’s name past 40 letters → 400');
const big = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: saveOf({ pad: 'x'.repeat(MAX_SAVE) }) } });
want(big.status === 413 && big.body.error.code === 'too_large', 'a save past 4 MB → 413 too_large');
const huge = await ask('PUT', '/api/account/save', { token, body: { base: 4, save: 'x'.repeat(MAX_SAVE * 2 + 200_000) } });
want(huge.status === 413 && huge.body.error.code === 'too_large', 'a body past twice that is heard out and refused → 413');
want((await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'p'.repeat(20_000) } })).status === 413, 'a sign-in past 16 KB → 413');
want((await ask('GET', '/api/account/save?since=4', { token })).body.unchanged === true, 'none of them moved the revision');

// two writes at once on the same base
const [a, b] = await Promise.all([
  ask('PUT', '/api/account/save', { token, body: { base: 4, save: saveOf({ coins: 51 }), device: 'laptop' } }),
  ask('PUT', '/api/account/save', { token: token2, body: { base: 4, save: saveOf({ coins: 52 }), device: 'phone' } }),
]);
want([a.status, b.status].sort().join() === '200,409' && (await ask('GET', '/api/account/save?since=4', { token })).body.rev === 5, 'two writes at once on one base: exactly one taken, one 409');

// the log keeps its newest entries, no more
let rev = 5;
for (let i = 0; i < LOG_KEPT + 3; i++) {
  const r = await ask('PUT', '/api/account/save', { token, body: { base: rev, save: s1, tx: `many-${i}`, ops: [{ type: 'n', i }] } });
  rev = r.body.rev;
}
const logged = (await ask('GET', '/api/account/save?since=0', { token })).body.changes;
want(rev === 5 + LOG_KEPT + 3 && logged.length === LOG_KEPT && logged.at(-1).rev === rev && logged[0].rev === rev - LOG_KEPT + 1, `the change log keeps its newest ${LOG_KEPT}`);

// kept small
const long = saveOf({ history: Array.from({ length: 4000 }, (_, i) => ({ date: '2026-12-03', questText: `Read chapter ${i % 30} of the book`, statTrained: 'wis', type: 'daily' })) });
const putLong = await ask('PUT', '/api/account/save', { token, body: { base: rev, save: long } });
rev = putLong.body.rev;
const raw = await mem.get(`sv:${uid}`);
want(long.length > 300_000 && raw.length < long.length / 5 && JSON.parse(raw).save.startsWith('gz:'), `a long save lies compressed in the store (${long.length} letters kept as ${raw.length})`);
want((await ask('GET', '/api/account/save?since=0', { token })).body.save === long, 'and comes back to the letter');

// too fast
let writes = [];
for (let i = 0; i < 125; i++) writes.push(ask('GET', '/api/account/save?since=' + rev, { token }));
// (the reads so far and these: past 240 a minute)
writes = await Promise.all([...writes, ...Array.from({ length: 125 }, () => ask('GET', '/api/account/save?since=' + rev, { token }))]);
const slowed = writes.filter((r) => r.status === 429);
want(slowed.length > 0 && slowed[0].body.error.code === 'slow_down' && Number(slowed[0].headers.get('retry-after')) > 0, `past 240 reads a minute → 429 slow_down with retry-after (${slowed.length} of 250 turned away)`);
clock += 61_000;
want((await ask('GET', '/api/account/save?since=' + rev, { token })).status === 200, 'a minute on, heard again');

// ---------- signing out ----------
const out = await ask('POST', '/api/account/logout', { token: token2 });
want(out.status === 200 && out.body.ok === true && (await ask('GET', '/api/account/me', { token: token2 })).status === 401 && (await ask('GET', '/api/account/me', { token })).status === 200, 'signed out: that session is over, the other is not');

// ---------- a new password ----------
const t3 = (await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the first password' } })).body.token;
const wrongNow = await ask('POST', '/api/account/password', { token, body: { current: 'not it', password: 'the second password' } });
want(wrongNow.status === 401 && wrongNow.body.error.code === 'bad_login', 'a new password wants the current one → 401 bad_login');
want((await ask('POST', '/api/account/password', { token, body: { current: 'the first password', password: 'short' } })).body.error.code === 'weak_password', 'and a new one long enough → 400 weak_password');
const changed = await ask('POST', '/api/account/password', { token, body: { current: 'the first password', password: 'the second password' } });
const token4 = changed.body?.token;
want(changed.status === 200 && changed.body.ok === true && token4 && token4 !== token, 'the password changed → a new token');
want((await ask('GET', '/api/account/me', { token })).status === 401 && (await ask('GET', '/api/account/me', { token: t3 })).status === 401 && (await ask('GET', '/api/account/me', { token: token4 })).status === 200, 'every older session is over; the new token is good');
want((await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the first password' } })).status === 401 && (await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the second password' } })).status === 200, 'the old password no longer opens it; the new one does');
want((await ask('GET', '/api/account/save?since=0', { token: token4 })).body.save === long, 'the save is as it was');

// ---------- the recovery code ----------
clock += 601_000; // (clear of the sign-ins counted above)
const badCode = await ask('POST', '/api/account/recover', { body: { email: 'wat@example.com', recovery: 'AAAAA-BBBBB-CCCCC-DDDDD', password: 'the third password' } });
const noOne = await ask('POST', '/api/account/recover', { body: { email: 'nobody@example.com', recovery, password: 'the third password' } });
want(badCode.status === 401 && badCode.body.error.code === 'bad_recovery' && noOne.status === 401 && noOne.body.error.code === 'bad_recovery', 'a wrong code, or a right one for no account → 401 bad_recovery');
want((await ask('POST', '/api/account/recover', { body: { email: 'wat@example.com', recovery, password: 'short' } })).body.error.code === 'weak_password', 'a recovery wants a real password too');
const rec = await ask('POST', '/api/account/recover', { body: { email: 'Wat@example.com', recovery: recovery.replace(/-/g, '').toLowerCase(), password: 'the third password' } });
const token5 = rec.body?.token;
const recovery2 = rec.body?.recovery;
want(rec.status === 200 && token5 && rec.body.user.id === uid && /^([A-HJKMNP-Z2-9]{5}-){3}[A-HJKMNP-Z2-9]{5}$/.test(recovery2 ?? '') && recovery2 !== recovery, 'the code typed without dashes, in small letters → in, with a NEW code');
want((await ask('GET', '/api/account/me', { token: token4 })).status === 401 && (await ask('GET', '/api/account/me', { token: token5 })).status === 200, 'every session from before the recovery is over');
want((await ask('POST', '/api/account/recover', { body: { email: 'wat@example.com', recovery, password: 'a fourth password' } })).status === 401, 'the old code works no more');
want((await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the third password' } })).status === 200, 'the recovered password signs in');
const rec2 = await ask('POST', '/api/account/recover', { body: { email: 'wat@example.com', recovery: recovery2, password: 'the third password' } });
want(rec2.status === 200, 'the new code, with its dashes, works once more');
const token6 = rec2.body.token;

// ---------- the account deleted ----------
clock += 601_000;
want((await ask('POST', '/api/account/delete', { token: token6, body: { password: 'not it' } })).body.error.code === 'bad_login', 'deleting wants the password → 401 bad_login');
const del = await ask('POST', '/api/account/delete', { token: token6, body: { password: 'the third password' } });
want(del.status === 200 && del.body.ok === true, 'deleted → 200');
const left = [await mem.get(`u:${uid}`), await mem.get('e:wat@example.com'), await mem.get(`sv:${uid}`), await mem.get(`ch:${uid}`)];
want(left.every((v) => v === null), 'the account, its email, its save and its change log are gone from the store');
want((await ask('GET', '/api/account/me', { token: token6 })).status === 401 && (await ask('PUT', '/api/account/save', { token: token6, body: { base: 0, save: s1 } })).status === 401, 'its session is over (and a save can no longer be written)');
clock += 601_000;
want((await ask('POST', '/api/account/login', { body: { email: 'wat@example.com', password: 'the third password' } })).status === 401, 'it can no longer be signed in to');
const reborn = await ask('POST', '/api/account/signup', { ip: '1.1.1.3', body: { email: 'wat@example.com', password: 'a new beginning' } });
want(reborn.status === 201 && reborn.body.user.id !== uid && (await ask('GET', '/api/account/save', { token: reborn.body.token })).body.rev === 0, 'the email is free again: a new account, with no save');

// ---------- the limits ----------
{
  let t = Date.parse('2026-12-03T12:00:00Z');
  const { ask: q } = await boot(memoryStore(), { now: () => t, limits: { authIp: { max: 3, windowMs: 600_000 }, authEmail: { max: 2, windowMs: 600_000 }, signup: { max: 2, windowMs: 3600_000 } } });
  const tries = [];
  for (let i = 0; i < 5; i++) tries.push(await q('POST', '/api/account/login', { ip: '9.9.9.9', body: { email: `guess${i}@example.com`, password: 'guessing it' } }));
  want(tries.slice(0, 3).every((r) => r.status === 401) && tries[3].status === 429 && tries[4].status === 429 && tries[3].body.error.code === 'slow_down' && Number(tries[3].headers.get('retry-after')) > 0, `the fourth sign-in from one address in ten minutes → 429 (${tries.map((r) => r.status).join(' ')})`);
  want((await q('POST', '/api/account/login', { ip: '9.9.9.10', body: { email: 'other@example.com', password: 'guessing it' } })).status === 401, 'another address is still heard');
  // a spoofed first entry of x-forwarded-for changes nothing (the last is the visitor): `ask` always sends one
  const byEmail = [];
  for (let i = 0; i < 3; i++) byEmail.push((await q('POST', '/api/account/login', { ip: `8.8.8.${i}`, body: { email: 'one@example.com', password: 'guessing it' } })).status);
  want(byEmail.join() === '401,401,429', 'the third sign-in for one email, from wherever → 429');
  t += 601_000;
  want((await q('POST', '/api/account/login', { ip: '9.9.9.9', body: { email: 'one@example.com', password: 'guessing it' } })).status === 401, 'ten minutes on, heard again');
  const made = [];
  for (let i = 0; i < 3; i++) made.push((await q('POST', '/api/account/signup', { ip: '7.7.7.7', body: { email: `new${i}@example.com`, password: 'long enough' } })).status);
  want(made.join() === '201,201,429', 'the third account from one address in an hour → 429');
}

// ---------- the store failing ----------
{
  const broken = memoryStore();
  let down = false;
  const flaky = { kind: 'memory', get: (k) => (down ? Promise.reject(new Error('down')) : broken.get(k)), set: (k, v, o) => (down ? Promise.reject(new Error('down')) : broken.set(k, v, o)), setnx: (k, v) => broken.setnx(k, v), del: (k) => broken.del(k) };
  const { ask: q } = await boot(flaky, { sessionCacheMs: 0 });
  const t = (await q('POST', '/api/account/signup', { body: { email: 'flaky@example.com', password: 'long enough' } })).body.token;
  down = true;
  const r = await q('GET', '/api/account/me', { token: t });
  want(r.status === 503 && r.body.error.code === 'store', 'the store down → 503 store');
  down = false;
  want((await q('GET', '/api/account/me', { token: t })).status === 200, 'and up again, heard again');
}

// ---------- a folder of files ----------
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crownbound-accounts-'));
  let t = 1_000_000;
  const f = fileStore(path.join(dir, 'kept'), { now: () => t });
  await f.set('u:abc', 'one');
  await f.set('e:../../wat@example.com', 'two'); // a key is never a path
  want((await f.get('u:abc')) === 'one' && (await f.get('e:../../wat@example.com')) === 'two' && (await f.get('u:nobody')) === null, 'files: set and get, and nothing for a key never set');
  want(fs.readdirSync(dir).join() === 'kept' && fs.readdirSync(path.join(dir, 'kept')).length === 2, 'every key is a file inside the folder, whatever it is called');
  want((await f.setnx('u:abc', 'three')) === false && (await f.get('u:abc')) === 'one' && (await f.setnx('u:new', 'four')) === true && (await f.get('u:new')) === 'four', 'files: setnx sets only what is not there');
  const race = await Promise.all([f.setnx('u:race', 'a'), f.setnx('u:race', 'b'), f.setnx('u:race', 'c')]);
  want(race.filter(Boolean).length === 1, 'files: of three who claim a key at once, one is told yes');
  await f.set('s:short', 'lived', { ttl: 60 });
  t += 59_000;
  const alive = await f.get('s:short');
  t += 2_000;
  want(alive === 'lived' && (await f.get('s:short')) === null && (await f.setnx('s:short', 'again')) === true, 'files: a ttl runs out (and the key can be claimed again)');
  await f.del('u:abc');
  want((await f.get('u:abc')) === null, 'files: del');
  const long = 'e:' + 'a'.repeat(240) + '@example.com';
  await f.set(long, 'long');
  want((await f.get(long)) === 'long', 'files: a key too long for a file’s name is kept all the same');
  const second = fileStore(path.join(dir, 'kept'), { now: () => t });
  want((await second.get('u:new')) === 'four' && (await second.get(long)) === 'long', 'files: a second store on the same folder finds what the first kept (a restart)');
  // the whole flow on files
  const { ask: q } = await boot(fileStore(path.join(dir, 'accounts')));
  const s = await q('POST', '/api/account/signup', { body: { email: 'file@example.com', password: 'long enough' } });
  const p = await q('PUT', '/api/account/save', { token: s.body.token, body: { base: 0, save: s1, tx: 't', ops: [{ type: 'x' }] } });
  const g = await q('GET', '/api/account/save?since=0', { token: s.body.token });
  want(s.status === 201 && p.body.rev === 1 && g.body.save === s1 && g.body.changes.length === 1, 'files: sign up, save and read back');
  // …and after a restart (new accounts on the same folder: nothing remembered in memory)
  const { ask: q2 } = await boot(fileStore(path.join(dir, 'accounts')));
  const g2 = await q2('GET', '/api/account/save?since=0', { token: s.body.token });
  want(g2.status === 200 && g2.body.rev === 1 && g2.body.save === s1 && g2.body.changes[0].tx === 't', 'files: after a restart the session, the save and its changes are all still there');
  fs.rmSync(dir, { recursive: true, force: true });
}

// ---------- Upstash, against a stand-in ----------
{
  const kept = new Map(); // key → { v, x }
  const commands = [];
  let refuse = false;
  const fake = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      res.setHeader('content-type', 'application/json');
      if (req.headers.authorization !== 'Bearer the-rest-token') {
        res.statusCode = 401;
        return res.end(JSON.stringify({ error: 'Unauthorized' }));
      }
      if (refuse) return res.end(JSON.stringify({ error: 'ERR max daily request limit exceeded' }));
      const [cmd, key, value, ...flags] = JSON.parse(body);
      commands.push([cmd, key, ...flags].join(' '));
      const live = () => {
        const e = kept.get(key);
        if (e && e.x !== null && Date.now() >= e.x) kept.delete(key);
        return kept.get(key) ?? null;
      };
      let result;
      if (cmd === 'GET') result = live()?.v ?? null;
      else if (cmd === 'SET') {
        const ex = flags.indexOf('EX');
        if (flags.includes('NX') && live()) result = null;
        else {
          kept.set(key, { v: value, x: ex >= 0 ? Date.now() + Number(flags[ex + 1]) * 1000 : null });
          result = 'OK';
        }
      } else if (cmd === 'DEL') result = kept.delete(key) ? 1 : 0;
      else {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: `ERR unknown command '${cmd}'` }));
      }
      res.end(JSON.stringify({ result }));
    });
  });
  servers.push(fake);
  const url = `http://127.0.0.1:${await listen(fake)}/`;
  const u = upstashStore({ url, token: 'the-rest-token' });
  await u.set('u:abc', 'one');
  want(u.kind === 'upstash' && (await u.get('u:abc')) === 'one' && (await u.get('u:nobody')) === null, 'upstash: SET and GET, null for a key never set');
  want((await u.setnx('u:abc', 'two')) === false && (await u.get('u:abc')) === 'one' && (await u.setnx('u:new', 'three')) === true, 'upstash: SET … NX sets only what is not there');
  await u.set('s:short', 'lived', { ttl: 120 });
  want(commands.at(-1) === 'SET s:short EX 120' && (await u.get('s:short')) === 'lived', 'upstash: a ttl is sent as EX seconds');
  await u.del('u:abc');
  want((await u.get('u:abc')) === null, 'upstash: DEL');
  const wrongToken = upstashStore({ url, token: 'not-the-token' });
  want(await wrongToken.get('u:new').then(() => false, () => true), 'upstash: a refused token is an error, not an empty answer');
  refuse = true;
  want(await u.get('u:new').then(() => false, () => true), 'upstash: an { error } reply is an error too');
  // the whole flow on it — and the database refusing answered as 503
  const { ask: q } = await boot(u, { sessionCacheMs: 0 });
  want((await q('POST', '/api/account/signup', { body: { email: 'cloud@example.com', password: 'long enough' } })).body?.error?.code === 'store', 'upstash refusing → 503 store');
  refuse = false;
  const s = await q('POST', '/api/account/signup', { body: { email: 'cloud@example.com', password: 'long enough' } });
  const p = await q('PUT', '/api/account/save', { token: s.body.token, body: { base: 0, save: s1, device: 'phone', tx: 't', ops: [{ type: 'deed.done' }] } });
  const g = await q('GET', '/api/account/save?since=0', { token: s.body.token });
  const l = await q('POST', '/api/account/login', { body: { email: 'cloud@example.com', password: 'long enough' } });
  want(s.status === 201 && p.body.rev === 1 && g.body.save === s1 && g.body.changes[0].ops[0].type === 'deed.done' && l.status === 200, 'upstash: sign up, save with ops, read back, sign in');
  want(commands.some((c) => /^SET s:[0-9a-f]{64} EX 15552000$/.test(c)) && commands.some((c) => /^SET e:cloud@example\.com NX$/.test(c)), 'a session is kept 180 days under its hash; the email is claimed with NX');
  // what the environment asks for
  want(storeFromEnv({ UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: 'x' }).kind === 'upstash' && storeFromEnv({ ACCOUNT_DATA_DIR: os.tmpdir() }).kind === 'file' && storeFromEnv({}).kind === 'memory' && storeFromEnv({ UPSTASH_REDIS_REST_URL: url }).kind === 'memory', 'the store by the environment: upstash with both its words, else a folder, else memory');
}

// ---------- what a stranger must not be able to do (a security review's findings, 2026-12-03) ----------
// one visitor, for the limits: an IPv6 address counts as its network
want(netOf('1.2.3.4') === '1.2.3.4' && netOf('::ffff:1.2.3.4') === '1.2.3.4' && netOf('2001:db8:1:2:3:4:5:6') === netOf('2001:db8:1:2::9') && netOf('2001:db8:1:2::9') !== netOf('2001:db8:1:3::9') && netOf('[2001:0db8::1]') === netOf('2001:db8::2') && netOf('') === 'unknown', 'an IPv4 address is a visitor whole; an IPv6 address is its /64');
{
  // made-up tokens are not a free way to spend the store
  let t = Date.parse('2026-12-03T12:00:00Z');
  const inner = memoryStore();
  let gets = 0;
  const counted = { kind: 'memory', get: (k) => (gets++, inner.get(k)), set: (k, v, o) => inner.set(k, v, o), setnx: (k, v) => inner.setnx(k, v), del: (k) => inner.del(k) };
  const { ask: q } = await boot(counted, { now: () => t, limits: { lookup: { max: 5, windowMs: 60_000 } } });
  const mine = (await q('POST', '/api/account/signup', { ip: '5.5.5.5', body: { email: 'home@example.com', password: 'long enough' } })).body.token;
  want((await q('GET', '/api/account/me', { token: mine, ip: '5.5.5.5' })).status === 200, 'a real token is looked up once…');
  const junk = () => crypto.randomBytes(32).toString('base64url');
  const same = junk();
  gets = 0;
  const first = [];
  for (let i = 0; i < 4; i++) first.push((await q('GET', '/api/account/me', { token: junk(), ip: '5.5.5.5' })).status);
  const before = gets;
  const again = [];
  for (let i = 0; i < 3; i++) again.push((await q('GET', '/api/account/me', { token: same, ip: '6.6.6.1' })).status);
  want(first.join() === '401,401,401,401' && again.join() === '401,401,401' && gets - before === 1, `a made-up token is refused, and the same one is not looked up twice (${gets - before} lookup for three asks)`);
  gets = 0;
  const flood = [];
  for (let i = 0; i < 6; i++) flood.push(await q('GET', '/api/account/me', { token: junk(), ip: '5.5.5.5' }));
  want(flood.every((r) => r.status === 429 && r.body.error.code === 'slow_down') && gets === 0, `past its lookups a minute an address’s made-up tokens are turned away unread — as “slow down”, never “sign in again” (${flood.map((r) => r.status).join(' ')}; ${gets} lookups)`);
  want((await q('GET', '/api/account/me', { token: mine, ip: '5.5.5.5' })).status === 200, '…while the player at that address, lately seen, is still heard');
  want((await q('GET', '/api/account/me', { token: junk(), ip: '5.5.5.6' })).status === 401, 'and another address is unaffected');
}
{
  // a stranger's wrong guesses do not lock a player out of his own account
  let t = Date.parse('2026-12-03T12:00:00Z');
  const { ask: q } = await boot(memoryStore(), { now: () => t });
  const mine = (await q('POST', '/api/account/signup', { ip: '4.4.4.4', body: { email: 'victim@example.com', password: 'the real password' } })).body.token;
  const guesses = [];
  for (let i = 0; i < 10; i++) guesses.push((await q('POST', '/api/account/login', { ip: '6.6.6.6', body: { email: 'victim@example.com', password: `guess ${i}` } })).status);
  want(guesses.slice(0, 8).every((x) => x === 401) && guesses[8] === 429 && guesses[9] === 429, `the ninth guess at one email from one address → 429 (${guesses.join(' ')})`);
  want((await q('POST', '/api/account/login', { ip: '4.4.4.4', body: { email: 'victim@example.com', password: 'the real password' } })).status === 200, 'its owner, at his own address, still signs in');
  const pw = await q('POST', '/api/account/password', { ip: '4.4.4.4', token: mine, body: { current: 'the real password', password: 'a newer password' } });
  want(pw.status === 200, `…and still changes his password (${pw.status})`);
  want((await q('POST', '/api/account/delete', { ip: '4.4.4.4', token: pw.body.token, body: { password: 'a newer password' } })).status === 200, '…and still deletes his account');
  // sign-ups from everywhere together have a ceiling of their own
  const { ask: q2 } = await boot(memoryStore(), { now: () => t, limits: { signupAll: { max: 2, windowMs: 3600_000 } } });
  const made = [];
  for (let i = 0; i < 3; i++) made.push((await q2('POST', '/api/account/signup', { ip: `3.3.3.${i}`, body: { email: `all${i}@example.com`, password: 'long enough' } })).status);
  want(made.join() === '201,201,429', 'sign-ups from everywhere together are counted too');
  // two addresses in one IPv6 network are one visitor
  const { ask: q3 } = await boot(memoryStore(), { now: () => t, limits: { signup: { max: 1, windowMs: 3600_000 } } });
  const six = [];
  for (const ip of ['2001:db8:7:7::1', '2001:db8:7:7:aaaa::2', '2001:db8:7:8::1']) six.push((await q3('POST', '/api/account/signup', { ip, body: { email: `six${six.length}@example.com`, password: 'long enough' } })).status);
  want(six.join() === '201,429,201', `a second address in the same IPv6 network meets the first’s limit (${six.join(' ')})`);
}
{
  // the store failing in the middle of a deletion, or of a write
  const inner = memoryStore();
  let failDel = null; // a key's prefix whose next delete fails
  let failSetAfter = null; // a key's prefix whose next write lands and THEN is said to have failed
  const flaky = {
    kind: 'memory',
    get: (k) => inner.get(k),
    async set(k, v, o) {
      await inner.set(k, v, o);
      if (failSetAfter && k.startsWith(failSetAfter)) {
        failSetAfter = null;
        throw new Error('the answer was lost');
      }
    },
    setnx: (k, v) => inner.setnx(k, v),
    del(k) {
      if (failDel && k.startsWith(failDel)) {
        failDel = null;
        return Promise.reject(new Error('down'));
      }
      return inner.del(k);
    },
  };
  const { ask: q } = await boot(flaky, { sessionCacheMs: 0 });
  const made = await q('POST', '/api/account/signup', { body: { email: 'half@example.com', password: 'long enough' } });
  const t = made.body.token;
  const id = made.body.user.id;
  want((await q('PUT', '/api/account/save', { token: t, body: { base: 0, save: s1 } })).body.rev === 1, '(a save to delete)');
  // a write that landed but whose answer was lost: what is remembered is let go, and the truth read afresh
  failSetAfter = 'sv:';
  const lost = await q('PUT', '/api/account/save', { token: t, body: { base: 1, save: s2 } });
  const after = await q('GET', '/api/account/save?since=0', { token: t });
  const me = await q('GET', '/api/account/me', { token: t });
  const next = await q('PUT', '/api/account/save', { token: t, body: { base: after.body.rev, save: s1 } });
  want(lost.status === 503 && after.body.rev === 2 && after.body.save === s2 && me.body.save.rev === 2 && next.status === 200 && next.body.rev === 3, `a write whose answer was lost: the next asks agree with the store (503, then rev ${after.body.rev} everywhere, then ${next.body.rev})`);
  // a deletion cut short leaves an account that works, and can be deleted again
  failDel = 'u:';
  const cut = await q('POST', '/api/account/delete', { token: t, body: { password: 'long enough' } });
  const still = await q('PUT', '/api/account/save', { token: t, body: { base: 0, save: s1 } });
  want(cut.status === 503 && (await inner.get(`u:${id}`)) !== null && (await inner.get(`sv:${id}`)) !== null && still.status === 200 && still.body.rev === 1, `a deletion cut short: the account is still there and still writes (${cut.status}, then ${still.status})`);
  failDel = 'e:';
  const gone = await q('POST', '/api/account/delete', { token: t, body: { password: 'long enough' } });
  want(gone.status === 200 && (await inner.get(`u:${id}`)) === null && (await inner.get(`sv:${id}`)) === null && (await inner.get(`ch:${id}`)) === null, 'deleted again: gone, its save with it — though the tidying after failed');
  want((await q('GET', '/api/account/me', { token: t })).status === 401, 'its session is over');
  const back = await q('POST', '/api/account/signup', { body: { email: 'half@example.com', password: 'long enough' } });
  want(back.status === 201 && back.body.user.id !== id, 'the email its deletion left held is free to the next who asks');
}
{
  // saves in hand: no more than two of one player's at once
  const inner = memoryStore();
  const slow = { kind: 'memory', get: (k) => inner.get(k), set: (k, v, o) => new Promise((r) => setTimeout(r, k.startsWith('sv:') ? 250 : 0)).then(() => inner.set(k, v, o)), setnx: (k, v) => inner.setnx(k, v), del: (k) => inner.del(k) };
  const { ask: q } = await boot(slow);
  const t = (await q('POST', '/api/account/signup', { body: { email: 'many@example.com', password: 'long enough' } })).body.token;
  await q('GET', '/api/account/me', { token: t });
  const all = await Promise.all(Array.from({ length: 6 }, () => q('PUT', '/api/account/save', { token: t, body: { base: 0, save: s1 } })));
  const codes = all.map((r) => r.status).sort().join(' ');
  want(all.filter((r) => r.status === 200).length === 1 && all.filter((r) => r.status === 429).length >= 3 && all.every((r) => [200, 409, 429].includes(r.status)), `six of one player’s saves at once: one is kept, most are told to wait (${codes})`);
  want((await q('PUT', '/api/account/save', { token: t, body: { base: 1, save: s2 } })).status === 200, 'and the next, alone, is taken');
  // a save's size is its bytes, not its letters
  const { ask: q2 } = await boot(memoryStore(), { maxSave: 600 });
  const t2 = (await q2('POST', '/api/account/signup', { body: { email: 'wide@example.com', password: 'long enough' } })).body.token;
  const wide = saveOf({ name: 'é'.repeat(250) });
  want(wide.length <= 600 && Buffer.byteLength(wide) > 600 && (await q2('PUT', '/api/account/save', { token: t2, body: { base: 0, save: wide } })).status === 413 && (await q2('PUT', '/api/account/save', { token: t2, body: { base: 0, save: saveOf({ name: 'e'.repeat(250) }) } })).status === 200, 'a save is measured in bytes, not letters');
}

for (const s of servers) s.close();
if (problems.length) {
  console.log(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`\nAll good (${servers.length} servers stood up and down).`);
