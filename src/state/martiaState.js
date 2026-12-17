import { CONFIG } from './config.js';
import { todayStr } from './dates.js';

// MARTIA'S PART OF THE SAVE — `state.martia`. PURE: no DOM, no scene, and it does NOT import state.js (which
// reads the address and localStorage as it loads): the save is handed in. In the FIRST load (state.js calls
// vetMartia from migrate); it imports nothing from the lazy chunk. Owner: GEAR-rules. Laid by the wiring commit
// (2026-12-07); made to read without writing (RULINGS R9b) by GEAR-rules.
//
// The shape — a plain object of plain objects, every part optional (absent = none; no saveVersion bump):
//   state.martia = {
//     day:        { date: 'YYYY-MM-DD', n: { '<section>.<key>': count, purse: coins } }   the day's tallies,
//                 cleared when the date turns (the day's paid tries; what the shared purse has paid out today)
//     <district>: { … }    each district's own section, under its id (smith, dining, club, contest, race, stalls):
//                 only that district reads or writes it, and its own vet(section) passes it on load
//   }
// A save with no `martia` field is left exactly as it is: nothing here writes the field until a district asks
// for its section (martiaSave), takes one of the day's tries (take()) or is paid from the purse (purseWin > 0).
// A mere READ — purseLeft(), dayCount(...).n / .left — writes NOTHING (R9b): a day not yet begun, or yesterday's
// tallies still standing in the save, read as a fresh day with nothing used, and are left where they are.
//
// THE ONE PURSE (master design §0.10, RULINGS R11, R23): CONFIG.martia.purse coins of WINNINGS a day, shared by
// all of Martia's games. A stake or an entry is the district's own business (ctx.state.spendCoins before the game;
// a stake won back, or one cut short, comes back with addCoins — his own money, not through the purse). Only the
// PRIZE above the stake goes through purseWin(prize), which pays min(prize, purseLeft()) in whole coins and
// answers what was actually paid: 0 past the purse (the district then gives the ribbon and the line, never coins).
// A loss does not refill it; a new day does.
//
//   vetMartia(state) → state      the ONE call from state.js migrate(): a `martia` that is no plain object is
//                                 dropped; a section that is no plain object is dropped; a broken `day` is dropped
//   bindMartiaState({ getState, addCoins, today }) → {      what the glue puts into ctx.state — the master design's
//                                                           own names and signatures, bound to the live save
//     martiaSave(section)         → the LIVE object state.martia[section] ({} if absent — made, and kept). The
//                                   caller changes it and calls ctx.state.commit().
//     dayCount(section, key, cap) → { n, left, take() }  how many of today's `cap` are used; take() uses one
//                                   (→ true, written into the save) or refuses (→ false, none left; nothing
//                                   written); n and left follow. Reading n / left writes nothing. The caller commits.
//     purseLeft()                 → coins of today's shared purse (CONFIG.martia.purse) not yet paid out (writes nothing)
//     purseWin(n)                 → what is ACTUALLY paid of n coins won: min(floor(n), purseLeft()). Paid into his
//                                   purse here (addCoins, which saves); 0 — and nothing written — past the purse
//     vetSection(name, fn)        → the glue's vet of one district's section as the city loads: fn(section) false,
//                                   or throwing, and the section becomes {} (→ false). Absent: nothing to vet (→ true).
//                                   ONE thing outlives a failed section: its `open` (the stake, fee or price a reload
//                                   cut short), vetted ON ITS OWN by the same fn ({ open } alone): if it passes, the
//                                   section becomes { open }, so the district's reload still hands it back (RULINGS
//                                   R43, review 4-4: one bad field lost a good stake, with no word)
//   }
//   getState: () => the live save · addCoins: (n) => void · today: () => 'YYYY-MM-DD' (the glue: the city's day — the
//   REAL date, never the world's clock that ?hour= moves: martia.js, RULINGS R43, review economy-2)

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
  // FOR WRITING: the save's `martia`, made if absent
  const root = () => {
    const s = getState();
    if (!plain(s.martia)) s.martia = {};
    return s.martia;
  };
  // FOR READING: today's tallies as they stand, or null (none yet today, or only yesterday's) — nothing is made
  const tallies = () => {
    const d = getState()?.martia?.day;
    return plain(d) && d.date === today() && plain(d.n) ? d.n : null;
  };
  // FOR WRITING: today's tallies, made if absent (yesterday's are gone the first time today's are written)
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
    const used = () => tallies()?.[id] ?? 0;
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

  const purseLeft = () => Math.max(0, purse() - (tallies()?.purse ?? 0));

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
    const passes = (section) => {
      try {
        return plain(section) && fn(section) !== false;
      } catch {
        return false;
      }
    };
    const ok = passes(m[name]);
    if (!ok) {
      // the coin in hand, vetted on its own, is kept for the district's reload; the rest of a bad section goes
      const open = plain(m[name]) && plain(m[name].open) ? { open: m[name].open } : null;
      m[name] = open && passes(open) ? open : {};
    }
    return ok;
  }

  return { martiaSave, dayCount, purseLeft, purseWin, vetSection };
}
