// Accounts: the save kept on the game's server as well as in the browser, and
// kept in step between the game and the phone's Quest Board (The Pocket Board,
// 2026-12-03 — the owner: "an iOS app for the task board … connected to your
// actual Crownbound account, and … a way for people to have a Crownbound account
// that saves their game data").
//
// THE RULE OF IT. The account holds one save and a number, `rev`, that goes up
// by one each time the save is written. Whoever writes says which rev he wrote
// from (`base`); if the account has moved on since, the write is refused (a
// conflict) and he must first take in what he missed. Two kinds of writer:
//
//   the GAME   writes the whole save, as it is, a few seconds after a change
//              that matters (and once a minute for the legs' toll on stamina).
//   the BOARD  (the phone) never has a save of its own to protect: its copy IS
//              the account's, with the deeds he has just done there laid on
//              top. It writes the save those deeds made TOGETHER WITH the deeds
//              themselves (`ops`, see ops.js).
//
// So when the game finds the account has moved on:
//   - if every revision it missed came with its deeds (the phone's doing), the
//     game simply does those deeds over on its own save — through state.js, so
//     the HUD, the fire, the lock on a deed's time all answer at once. With
//     nothing unsent of its own it then stands where the account does, and
//     sends nothing; with changes of its own it sends its save, now the truth
//     of both;
//   - if a whole save was written there (the game played on another computer)
//     and this one has nothing unsent, it takes that save and loads it;
//   - if a whole save was written there AND this one has changes of its own,
//     neither is thrown away: the player is asked which to keep (the settings).
// Nothing is ever merged field by field: a deed is done again by the rules, or
// a save is taken whole.
//
// Two guards on that. A save in this browser that is not the one this device
// shares with the account (begun afresh, or restored from another game's copy)
// is never simply sent over the account's (`created`, strayed()). And the hour
// a save was last opened does not count as a change (hashOf): every load
// rewrites it, and two games open on one account would otherwise take each
// other's save, load it and send it back for ever.
//
// The vow (state.vow) is not sent to the account unless he ticks the box in
// the settings; a save taken from the account that has no vow leaves the vow on
// this device where it is.
//
// Never in the test world (?test=1): its save is its own, and stays there.
import { CONFIG } from '../state/config.js';
import { BOARD, PROVING, SAVE_KEY } from '../proving/proving.js';
import { getState, onChange, loadState, importSave } from '../state/state.js';
import { todayStr } from '../state/dates.js';
import { api } from './api.js';
import { session, keep, forget, deviceName, rid } from './session.js';
import { applyOp } from './ops.js';

const A = CONFIG.account;
export const accountsOn = !PROVING;

// ---------- the save, as the account keeps it ----------

const carriesVow = () => BOARD || session()?.vow === true;

function textOf(s, withVow = carriesVow()) {
  if (withVow || !s?.vow) return JSON.stringify(s);
  const { vow: _kept, ...rest } = s;
  return JSON.stringify(rest);
}

// A short mark of a save's text, to tell whether it has changed since it was last
// sent. The hour it was last opened is left out of the mark: every load rewrites
// it, and were that alone a change to send, two computers open on one account
// would each take the other's save, load it, send it back and never rest.
export function hashOf(whole) {
  const text = whole.replace(/"lastPlayedAt":"[^"]*"/, '"lastPlayedAt":""');
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${(h >>> 0).toString(16)}:${text.length}`;
}

const localText = () => textOf(getState());

function parse(text) {
  try {
    const s = JSON.parse(text);
    return s && typeof s === 'object' && typeof s.saveVersion === 'number' && s.stats && s.quests ? s : null;
  } catch {
    return null;
  }
}

// the save in the browser's store, as the account would keep it (before the game has loaded it)
function storedText() {
  const s = parse(localStorage.getItem(SAVE_KEY));
  return s ? textOf(s) : null;
}

// A save in a few words, for the choice between two: who, how far, how lately.
export function summaryOf(s) {
  if (!s) return null;
  return {
    name: s.name ?? '',
    rank: s.rank ?? 'Peasant',
    levels: Object.values(s.stats ?? {}).reduce((a, v) => a + (v?.level ?? 0), 0),
    days: s.daysPlayed ?? 1,
    streak: s.streak?.current ?? 0,
    deeds: (s.history ?? []).filter((h) => h.type === 'daily' || h.type === 'weekly' || h.type === 'monthly').length,
    coins: s.coins ?? 0,
    lastPlayedAt: s.lastPlayedAt ?? null,
  };
}

// a save nobody has yet played: begun, and nothing done in it
const isBlank = (s) => s.introOwed === true || ((s.history?.length ?? 0) === 0 && (s.daysPlayed ?? 1) <= 1 && (s.coins ?? 0) === 0);

// ---------- how it stands (for the settings, and the board's foot) ----------

let hooks = {};
let phase = 'idle'; // 'idle' | 'busy' | 'offline' | 'error'
let note = ''; // the last trouble, as the server said it
let lastSyncAt = 0;
let reloading = false;
let pendingRemote = null; // the account's save a conflict is about, while this page lives
const watchers = new Set();

export function onStatus(fn) {
  watchers.add(fn);
  return () => watchers.delete(fn);
}
function tell() {
  for (const fn of watchers) fn(status());
}
function setPhase(p, why = '') {
  phase = p;
  note = why;
  tell();
}

export function status() {
  const s = accountsOn ? session() : null;
  return {
    on: accountsOn,
    signedIn: !!s,
    email: s?.user?.email ?? '',
    phase,
    note,
    lastSyncAt,
    rev: s?.rev ?? 0,
    pending: s?.queue?.length ?? 0, // the board: deeds not yet in the account
    conflict: s?.conflict ?? null, // the game: a choice is owed
    vow: s?.vow === true,
    reloading,
  };
}

function trouble(err) {
  if (err?.code === 'auth') {
    // the token is no longer good (a password changed elsewhere, the account gone)
    forget();
    setPhase('idle');
    hooks.onSignedOut?.();
    return;
  }
  setPhase(err?.code === 'network' || err?.code === 'timeout' ? 'offline' : 'error', err?.message ?? '');
}

// ---------- signing in and out ----------

function begin(r) {
  keep({ token: r.token, user: r.user, rev: 0, hash: null, conflict: null, queue: [], inflight: null });
  pendingRemote = null;
}

// → { recovery } — the code to write down, shown once
export async function signUp(email, password) {
  const r = await api('POST', 'signup', { body: { email, password }, timeout: A.wakeMs });
  begin(r);
  const linked = await reconcile();
  return { ...linked, recovery: r.recovery };
}

// → { choose } when this device and the account each hold a save (see choose())
export async function signIn(email, password) {
  const r = await api('POST', 'login', { body: { email, password }, timeout: A.wakeMs });
  begin(r);
  return reconcile();
}

// a forgotten password, set anew with the recovery code → { recovery } — a NEW code
export async function recover(email, recovery, password) {
  const r = await api('POST', 'recover', { body: { email, recovery, password }, timeout: A.wakeMs });
  begin(r);
  const linked = await reconcile();
  return { ...linked, recovery: r.recovery };
}

export async function changePassword(current, password) {
  const r = await api('POST', 'password', { token: session()?.token, body: { current, password } });
  keep({ token: r.token });
}

// The device is signed out. The game keeps its save (it is this browser's own);
// the board's copy was only ever the account's, and goes.
function leave() {
  forget();
  pendingRemote = null;
  if (BOARD) {
    localStorage.removeItem(SAVE_KEY);
    loadState({ sleep: false });
  }
  setPhase('idle');
}

export async function signOut() {
  const s = session();
  if (s) {
    if (!BOARD) await sync({ now: true }).catch(() => {}); // what is unsent goes first, if it can
    await api('POST', 'logout', { token: s.token }).catch(() => {}); // unreachable: the token simply dies of age
  }
  leave();
}

// the account and all it holds, deleted for good
export async function deleteAccount(password) {
  await api('POST', 'delete', { token: session()?.token, body: { password } });
  leave();
}

// the vow goes to the account too (true), or is kept on this device alone and taken out of the account (false)
export function setVowKept(on) {
  if (!session()) return;
  keep({ vow: !!on });
  urgent = true;
  tell();
  sync();
}

// Just signed in: this device and the account are set level.
async function reconcile() {
  const s = session();
  const r = await api('GET', 'save?since=0', { token: s.token, timeout: A.wakeMs });
  if (BOARD) {
    if (r.rev) adoptBoard(r);
    else hooks.onAdopt?.([]); // an account with no save yet: the board begins on a blank one
    setPhase('idle');
    return {};
  }
  const mine = localText();
  if (!r.rev) {
    await push(mine); // the account's first save is this browser's
    setPhase('idle');
    return { linked: 'sent' };
  }
  if (hashOf(r.save) === hashOf(mine)) {
    keep({ rev: r.rev, hash: hashOf(mine), created: getState().createdAt });
    setPhase('idle');
    return { linked: 'same' };
  }
  if (isBlank(getState())) {
    adoptAndReload(r); // nothing here to lose
    return { linked: 'taken', reloading: true };
  }
  if (deedsOnly(r, 0)) {
    // The account was made on the phone and has only ever held the phone's deeds
    // (a blank save with them laid on it): nothing there to lose either. This
    // browser's save becomes the account's, and those deeds are done over on it.
    keep({ rev: 0, hash: null });
    take(r);
    if (!reloading) await push(localText());
    setPhase('idle');
    return { linked: 'joined', reloading };
  }
  // each holds a save: his to choose (the settings show the two)
  pendingRemote = r;
  keep({ conflict: { rev: r.rev, at: r.at ?? null, device: r.device ?? '' } });
  setPhase('idle');
  return { choose: await choice() };
}

// the two saves a choice is owed between: { local, remote } in a few words each, or null
export async function choice() {
  const s = session();
  if (!s?.conflict) return null;
  if (!pendingRemote) {
    try {
      pendingRemote = await api('GET', 'save?since=0', { token: s.token });
    } catch (err) {
      trouble(err);
      return null;
    }
  }
  return { local: summaryOf(getState()), remote: summaryOf(parse(pendingRemote.save)), device: pendingRemote.device ?? '' };
}

// 'remote': the account's save replaces this browser's (which is stashed, as the
// Scribe stashes one). 'local': this browser's save replaces the account's.
export async function choose(which) {
  const s = session();
  if (!s?.conflict) return;
  const r = pendingRemote ?? (await api('GET', 'save?since=0', { token: s.token }));
  if (which === 'remote') {
    adoptAndReload(r);
    return;
  }
  keep({ rev: r.rev, hash: null, conflict: null });
  pendingRemote = null;
  await push(localText());
  setPhase('idle');
}

// ---------- the game ----------

let busy = false;
let urgent = false; // a change that matters waits to be sent
let lastPushAt = 0;
let timer = null;
let timerAt = 0;

// The account's save is written over this browser's and the page loads it — the
// Scribe's own way (importSave keeps the vow he has if the copy carries none,
// stashes the save replaced, and seals this sitting so nothing writes after it).
function adoptAndReload(r) {
  if (reloading || !importSave(r.save)) return false;
  reloading = true;
  keep({ rev: r.rev, hash: hashOf(storedText() ?? ''), created: parse(r.save)?.createdAt ?? null, conflict: null });
  pendingRemote = null;
  tell();
  hooks.onReload?.('save');
  setTimeout(() => location.reload(), hooks.reloadAfter ?? 900);
  return true;
}

function schedule(ms) {
  const due = Date.now() + ms;
  if (timer && timerAt <= due) return; // a sooner one is already set
  clearTimeout(timer);
  timerAt = due;
  timer = setTimeout(() => {
    timer = null;
    sync();
  }, ms);
}

async function push(text) {
  const s = session();
  const r = await api('PUT', 'save', { token: s.token, body: { base: s.rev ?? 0, save: text, device: deviceName() } });
  keep({ rev: r.rev, hash: hashOf(text), created: getState().createdAt });
  urgent = false;
  lastPushAt = Date.now();
  lastSyncAt = Date.now();
}

// what the account has that this device has not: taken in. Returns true if there was anything.
async function pull() {
  const s = session();
  const r = await api('GET', `save?since=${s.rev ?? 0}`, { token: s.token });
  lastSyncAt = Date.now();
  if (r.unchanged || r.rev === (s.rev ?? 0)) return false;
  if (r.rev < (s.rev ?? 0)) {
    // the account holds no save (it was begun on the phone and nothing done there), or an older
    // one than this browser last saw (its records put back): this browser's is the newer, and is sent
    keep({ rev: r.rev, hash: null });
    urgent = true;
    return false;
  }
  take(r);
  return true;
}

// Is everything the account has had since revision `from` the phone's deeds — a
// list of ops for every revision, none of them a whole save from another game?
function deedsOnly(r, from) {
  const byRev = new Map((r.changes ?? []).map((c) => [c.rev, c]));
  if (!(r.rev > from)) return false;
  for (let v = from + 1; v <= r.rev; v++) if (!byRev.get(v)?.ops?.length) return false;
  return true;
}

function take(r) {
  const s = session();
  const from = s.rev ?? 0;
  const byRev = new Map((r.changes ?? []).map((c) => [c.rev, c]));

  if (deedsOnly(r, from)) {
    // The phone's deeds. A game left open past midnight has not yet begun the
    // new day (a day turns on a load): it loads first, and does them then.
    if (getState().counters.date !== todayStr()) {
      if (!reloading) {
        reloading = true;
        hooks.onReload?.('day');
        setTimeout(() => location.reload(), hooks.reloadAfter ?? 900);
      }
      return;
    }
    const level = hashOf(localText()) === s.hash; // nothing of this game's own was waiting to be sent
    for (let v = from + 1; v <= r.rev; v++) {
      for (const op of byRev.get(v).ops) {
        const res = applyOp(op);
        hooks.onRemoteOp?.(op, res);
      }
    }
    if (level) {
      // the same deeds done on the same save: this game stands where the account does, with nothing to send
      keep({ rev: r.rev, hash: hashOf(localText()) });
    } else {
      // …or it had changes of its own, and now sends its save with the phone's deeds done on it
      keep({ rev: r.rev });
      urgent = true;
      schedule(A.promptMs);
    }
    return;
  }
  if (hashOf(localText()) === s.hash) {
    adoptAndReload(r); // a whole save from elsewhere, and nothing unsent here
    return;
  }
  raiseConflict(r);
}

// the account's save and this browser's have each gone their own way: he is asked which to keep
function raiseConflict(r) {
  pendingRemote = r;
  keep({ conflict: { rev: r.rev, at: r.at ?? null, device: r.device ?? '' } });
  hooks.onConflict?.();
}

// The save in this browser is not the one this device last shared with the
// account — a save that could not be read and was begun afresh, or a Scribe's
// copy of another game restored over it. It is never simply sent over the
// account's: a blank one gives way to the account's save; any other is his choice.
async function strayed(s) {
  const r = await api('GET', 'save?since=0', { token: s.token });
  if (!r.rev) return false; // the account has nothing to protect
  if (isBlank(getState())) adoptAndReload(r);
  else raiseConflict(r);
  return true;
}

// One look at the account: send what is unsent, or ask for news. `now` sends
// even the small change that would have waited its minute.
export async function sync({ now = false } = {}) {
  const s = session();
  if (!accountsOn || BOARD || !s || busy || reloading || s.conflict) return;
  busy = true;
  phase = 'busy';
  try {
    if (s.created && (s.rev ?? 0) > 0 && getState().createdAt !== s.created && (await strayed(s))) {
      setPhase('idle');
      return;
    }
    const text = localText();
    const dirty = hashOf(text) !== s.hash;
    if (dirty && (now || urgent || Date.now() - lastPushAt >= A.lazyMs)) {
      try {
        await push(text);
      } catch (err) {
        if (err.code !== 'conflict') throw err;
        // the account moved on (the phone, most likely): take that in, then send
        await pull();
        const after = session();
        if (after && !after.conflict && !reloading) await push(localText());
      }
    } else {
      await pull();
    }
    setPhase('idle');
  } catch (err) {
    trouble(err);
  } finally {
    busy = false;
  }
}

// Before the game loads its save (boot.js): if this browser has nothing unsent
// and the account has a newer save, that save is put in the browser's store, to
// be loaded like any other. Waits CONFIG.account.gateMs at most — a slow or
// sleeping server, and the game begins on the browser's own (the running game
// catches up afterwards). Returns true if the account's save was taken.
let tookAtBoot = false;
export const gateTook = () => tookAtBoot; // (main.js says so once the game is up)

export async function bootGate() {
  const s = accountsOn && !BOARD ? session() : null;
  if (!s || s.conflict) return false;
  const stored = storedText();
  if (stored !== null && hashOf(stored) !== s.hash) return false; // changes of its own: the running game sorts it out
  try {
    // (no save in this browser at all: whatever the account holds is wanted, not only what is new)
    const r = await api('GET', `save?since=${stored === null ? 0 : s.rev ?? 0}`, { token: s.token, timeout: A.gateMs });
    if (r.unchanged || !r.rev || (stored !== null && r.rev <= (s.rev ?? 0))) return false;
    const next = parse(r.save);
    if (!next) return false;
    const raw = localStorage.getItem(SAVE_KEY);
    const mine = parse(raw);
    if (!next.vow && mine?.vow) next.vow = mine.vow; // the vow kept on this device stays
    if (raw) localStorage.setItem(`${SAVE_KEY}_prev`, raw);
    localStorage.setItem(SAVE_KEY, JSON.stringify(next));
    keep({ rev: r.rev, hash: hashOf(storedText() ?? ''), created: next.createdAt });
    tookAtBoot = true;
    return true;
  } catch (err) {
    if (err?.code === 'auth') forget();
    return false;
  }
}

// The running game keeps its account: called once by main.js after the save is loaded.
//   hooks.onRemoteOp(op, res)  a deed from the phone was done over here (toast it)
//   hooks.onReload(why)        the page is about to load ('save': the account's save; 'day': a new day first)
//   hooks.onConflict()         the account holds another save: he is asked in the settings
//   hooks.onSignedOut()        the token was refused
export function startGameSync(h = {}) {
  hooks = h;
  if (!accountsOn || BOARD) return;
  onChange((reason) => {
    if (!session()) return;
    if (reason !== 'stamina') urgent = true;
    schedule(reason === 'stamina' ? A.lazyMs : A.promptMs);
  });
  setInterval(() => !document.hidden && sync(), A.pollMs);
  document.addEventListener('visibilitychange', () => sync({ now: document.hidden }));
  addEventListener('online', () => sync());
  // the tab shut: one last try (a browser lets a small save through; a large one waits for the next load)
  addEventListener('pagehide', () => {
    const s = session();
    if (!s || s.conflict || reloading) return;
    const text = localText();
    if (hashOf(text) === s.hash) return;
    api('PUT', 'save', { token: s.token, body: { base: s.rev ?? 0, save: text, device: deviceName() }, keepalive: true })
      .then((r) => keep({ rev: r.rev, hash: hashOf(text) }))
      .catch(() => {});
  });
  if (session()) {
    urgent = true; // the load itself changed the save (the day's turn, the hour last played)
    sync();
  }
}

// ---------- the board (the phone) ----------

let again = false;

// The account's save becomes the board's copy, and the deeds done here that the
// account has not yet got are done over on top of it.
function adoptBoard(r) {
  const s = session();
  let queue = s.queue ?? [];
  // the batch whose answer never came did arrive: its deeds are in the save already
  if (s.inflight && (r.changes ?? []).some((c) => c.tx === s.inflight.tx)) queue = queue.filter((o) => !s.inflight.ids.includes(o.id));
  localStorage.setItem(SAVE_KEY, r.save);
  const { messages } = loadState({ sleep: false });
  const kept = [];
  for (const op of queue) {
    const res = applyOp(op);
    if (res.ok && !res.same) kept.push(op);
    else if (!res.ok) hooks.onDropped?.(op, res.why);
  }
  keep({ rev: r.rev, queue: kept, inflight: null });
  hooks.onAdopt?.(messages);
}

// A deed done on the board: done at once on its own copy, and queued for the account.
export function run(op) {
  const res = applyOp(op);
  if (!res.ok || res.same) return res;
  keep({ queue: [...(session()?.queue ?? []), { ...op, id: rid() }] });
  tell();
  flush();
  return res;
}

// Take in the account's news, then send what is queued. Safe to call at any time.
export async function flush() {
  if (!accountsOn || !BOARD || !session()) return;
  if (busy) {
    again = true;
    return;
  }
  busy = true;
  phase = 'busy';
  tell();
  try {
    // a new day under an open board: the copy is rolled over as a load would
    if (getState().counters.date !== todayStr()) {
      const { messages } = loadState({ sleep: false });
      hooks.onAdopt?.(messages);
    }
    for (let tries = 0; tries < 5; tries++) {
      let s = session();
      const r = await api('GET', `save?since=${s.rev ?? 0}`, { token: s.token });
      lastSyncAt = Date.now();
      if (r.rev && !r.unchanged && r.rev !== (s.rev ?? 0)) adoptBoard(r);
      s = session();
      if (!s.queue?.length) break;
      // (nothing is awaited between reading the queue and writing the save: they agree)
      const tx = rid();
      const ids = s.queue.map((o) => o.id);
      const ops = s.queue.map(({ id: _id, ...op }) => op);
      keep({ inflight: { tx, ids } });
      try {
        const out = await api('PUT', 'save', { token: s.token, body: { base: s.rev ?? 0, save: JSON.stringify(getState()), device: deviceName(), tx, ops } });
        keep({ rev: out.rev, queue: (session().queue ?? []).filter((o) => !ids.includes(o.id)), inflight: null });
        lastSyncAt = Date.now();
      } catch (err) {
        if (err.code !== 'conflict') throw err; // (a conflict: round again — take in what was missed, do the deeds over, send)
      }
    }
    setPhase('idle');
  } catch (err) {
    trouble(err);
  } finally {
    busy = false;
    if (again) {
      again = false;
      flush();
    }
  }
}

// The board keeps its account: called once by src/app/main.js.
//   hooks.onAdopt(messages)   the copy was replaced (or rolled to a new day): draw it afresh
//   hooks.onDropped(op, why)  a deed done here could not be done on the account's newer save
//   hooks.onSignedOut()
export function startBoardSync(h = {}) {
  hooks = h;
  if (!accountsOn || !BOARD) return;
  setInterval(() => !document.hidden && flush(), A.boardPollMs);
  document.addEventListener('visibilitychange', () => !document.hidden && flush());
  addEventListener('online', () => flush());
  addEventListener('focus', () => flush());
  if (session()) flush();
}
