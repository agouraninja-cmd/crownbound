// Who is signed in on this device, and how its save stands against the
// account's. Kept in a localStorage slot of its own, OUTSIDE the save (as the
// camera's feel is): a Scribe copy passed to a friend must never carry the key
// to an account.
//
//   { token, user: { id, email },
//     rev,        the account's revision this device's save was last level with
//     hash,       the game: the hash of the save as it was last sent or taken
//     vow,        the game: true = the vow goes to the account too (left out unless he says)
//     conflict,   the game: { rev, at, device } — the account holds another save; he is asked which to keep
//     queue,      the board: deeds done on the phone not yet in the account [ { id, type, … } ]
//     inflight }  the board: { tx, ids } — the batch last sent, in case its answer was lost
//
// The phone's board (BOARD) keeps a slot of its own, so the app opened in the
// game's own browser is simply one more device.
import { BOARD } from '../proving/proving.js';

const SLOT = BOARD ? 'crownbound_board_account' : 'crownbound_account';
const DEVICE_SLOT = BOARD ? 'crownbound_board_device' : 'crownbound_device';

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(SLOT));
    return s && typeof s === 'object' && typeof s.token === 'string' ? s : null;
  } catch {
    return null;
  }
}

export function session() {
  return read();
}

// set or change what is kept (signing in: keep({ token, user, … }) begins it)
export function keep(patch) {
  const next = { ...(read() ?? {}), ...patch };
  if (typeof next.token !== 'string') return null;
  try {
    localStorage.setItem(SLOT, JSON.stringify(next));
  } catch {
    // storage barred or full: signed in for this sitting only
  }
  return next;
}

export function forget() {
  try {
    localStorage.removeItem(SLOT);
  } catch {
    // nothing was kept
  }
}

// a short random word (ids of deeds sent, of batches, of this device)
export function rid(n = 10) {
  const bytes = new Uint8Array(n);
  (globalThis.crypto ?? { getRandomValues: (b) => b.forEach((_, i) => (b[i] = Math.floor(Math.random() * 256))) }).getRandomValues(bytes);
  return Array.from(bytes, (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
}

// this device's name in the account's record of who wrote what: 'game-x7k2mq' or 'board-…'
export function deviceName() {
  try {
    let d = localStorage.getItem(DEVICE_SLOT);
    if (!d) {
      d = `${BOARD ? 'board' : 'game'}-${rid(6)}`;
      localStorage.setItem(DEVICE_SLOT, d);
    }
    return d;
  } catch {
    return BOARD ? 'board' : 'game';
  }
}
