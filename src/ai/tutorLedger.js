// What the library's tutors have cost on this device (src/ai/tutor.js) — kept
// apart from the tutor module itself so that the settings (Esc, the Sage's
// section) can say it without loading the school's chunk. Both live in the
// device's localStorage, never the save, as the folk's and the Sage's do.
//
//   spentToday()   → { date, replies, cents }   today's answers and their true cost
//   keepSpend(c)   one more answer, of c cents
//   lastTutorCost() → { cents, model, inTok, outTok, at } | null   the last answer's cost
//   keepCost(note)
import { todayStr } from '../state/dates.js';

export const SPEND_STORAGE = 'crownbound_tutor_spend';
export const COST_STORAGE = 'crownbound_tutor_cost';

export function spentToday() {
  try {
    const s = JSON.parse(localStorage.getItem(SPEND_STORAGE));
    if (s && s.date === todayStr() && Number.isFinite(s.replies)) return { date: s.date, replies: s.replies, cents: Number(s.cents) || 0 };
  } catch {
    // a barred or garbled storage counts as nothing spent
  }
  return { date: todayStr(), replies: 0, cents: 0 };
}

export function keepSpend(cents) {
  const s = spentToday();
  try {
    localStorage.setItem(SPEND_STORAGE, JSON.stringify({ date: s.date, replies: s.replies + 1, cents: s.cents + (Number(cents) || 0) }));
  } catch {
    // a full or barred storage only loses the count
  }
}

export function lastTutorCost() {
  try {
    const c = JSON.parse(localStorage.getItem(COST_STORAGE));
    return c && typeof c.cents === 'number' ? c : null;
  } catch {
    return null;
  }
}

export function keepCost(note) {
  try {
    localStorage.setItem(COST_STORAGE, JSON.stringify({ ...note, at: new Date().toISOString() }));
  } catch {
    // only the note is lost
  }
}
