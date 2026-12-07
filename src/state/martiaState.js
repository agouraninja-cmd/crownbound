import { CONFIG } from './config.js';
import { todayStr } from './dates.js';

// MARTIA'S PART OF THE SAVE — `state.martia`. PURE: no DOM, no scene, and it does NOT import state.js (which
// reads the address and localStorage as it loads): the save is handed in. In the FIRST load (state.js calls
// vetMartia from migrate); it imports nothing from the lazy chunk. Owner: GEAR. Laid by the wiring commit
// (2026-12-07) with real code — it is small.
//
// The shape — a plain object of plain objects, every part optional (absent = none; no saveVersion bump):
//   state.martia = {
//     day:        { date: 'YYYY-MM-DD', n: { '<section>.<key>': count, purse: coins } }   the day's tallies,
//                 cleared when the date turns (the day's paid tries; what the shared purse has paid out today)
//     <district>: { … }    each district's own section, under its id (smith, dining, club, contest, race, stalls):
//                 only that district reads or writes it, and its own vet(section) passes it on load
//   }
// A save with no `martia` field is left exactly as it is: nothing here writes the field until a district asks
// for its section.
//
//   vetMartia(state) → state      the ONE call from state.js migrate(): a `martia` that is no plain object is
//                                 dropped; a section that is no plain object is dropped; a broken `day` is dropped
//   bindMartiaState({ getState, addCoins, today }) → {      what the glue puts into ctx.state — the master design's
//                                                           own names and signatures, bound to the live save
//     martiaSave(section)         → the LIVE object state.martia[section] ({} if absent — made, and kept). The
//                                   caller changes it and calls ctx.state.commit().
//     dayCount(section, key, cap) → { n, left, take() }  how many of today's `cap` are used; take() uses one
//                                   (→ true) or refuses (→ false, none left); n and left follow. The caller commits.
//     purseLeft()                 → coins of today's shared purse (CONFIG.martia.purse) not yet paid out
//     purseWin(n)                 → what is ACTUALLY paid of n coins won: no more than the purse has left today.
//                                   Paid into his purse here (addCoins, which saves); past the purse → 0 (a ribbon
//                                   and a line are the district's to give, never coins)
//     vetSection(name, fn)        → the glue's vet of one district's section as the city loads: fn(section) false,
//                                   or throwing, and the section becomes {} (→ false). Absent: nothing to vet (→ true)
//   }
//   getState: () => the live save · addCoins: (n) => void · today: () => 'YYYY-MM-DD' (the glue: the day of ctx.clock())

const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const YMD = /^\d{4}-\d{2}-\d{2}$/;

export function vetMartia(s) {
  if (!s || !('martia' in s)) return s;
  const m = s.martia;
  if (!plain(m)) {
    delete s.martia;
    return s;
  }
  for (const key of Object.keys(m)) if (!plain(m[key])) delete m[key];
  if ('day' in m) {
    const d = m.day;
    if (typeof d.date !== 'string' || !YMD.test(d.date) || !plain(d.n)) delete m.day;
    else for (const key of Object.keys(d.n)) if (!Number.isFinite(d.n[key]) || d.n[key] < 0) delete d.n[key];
  }
  return s;
}

export function bindMartiaState({ getState, addCoins, today = todayStr }) {
  const root = () => {
    const s = getState();
    if (!plain(s.martia)) s.martia = {};
    return s.martia;
  };
  // today's tallies: yesterday's are gone the first time today's are asked for
  const day = () => {
    const m = root();
    const date = today();
    if (!plain(m.day) || m.day.date !== date || !plain(m.day.n)) m.day = { date, n: {} };
    return m.day.n;
  };
  const purse = () => Math.max(0, Number(CONFIG.martia?.purse) || 0);

  function martiaSave(section) {
    if (section === 'day') throw new Error('martiaSave: `day` is the tallies’ own — use dayCount and the purse');
    const m = root();
    if (!plain(m[section])) m[section] = {};
    return m[section];
  }

  function dayCount(section, key, cap) {
    const id = `${section}.${key}`;
    const used = () => day()[id] ?? 0;
    const count = {
      n: used(),
      left: Math.max(0, cap - used()),
      take() {
        const n = used();
        if (n >= cap) return false;
        day()[id] = n + 1;
        count.n = n + 1;
        count.left = Math.max(0, cap - count.n);
        return true;
      },
    };
    return count;
  }

  const purseLeft = () => Math.max(0, purse() - (day().purse ?? 0));

  function purseWin(n) {
    const won = Math.max(0, Math.floor(Number(n) || 0));
    const paid = Math.min(won, purseLeft());
    if (paid > 0) {
      const tally = day();
      tally.purse = (tally.purse ?? 0) + paid;
      addCoins(paid); // (saves, and the HUD follows)
    }
    return paid;
  }

  function vetSection(name, fn) {
    const m = getState().martia;
    if (!plain(m) || !(name in m)) return true;
    let ok = false;
    try {
      ok = plain(m[name]) && fn(m[name]) !== false;
    } catch {
      ok = false;
    }
    if (!ok) m[name] = {};
    return ok;
  }

  return { martiaSave, dayCount, purseLeft, purseWin, vetSection };
}
