// What the peddler carries on a given day (pure — loads in plain node).
//
// Bread every day (CONFIG.shop.always). Everything else turns over: the
// days are counted in rounds of CONFIG.shop.rotation, each round has its own
// shuffle of the wares, and the shuffle is cut into that many days. So every
// ware comes round once in every round — never more than one round between
// one day of it and the next round's — and a given day always carries the
// same wares, on every load and every device. Nothing is saved.
//
// `all` (the ?stock=all address, the test world's `stock all`) has her carry
// everything, as before the stock turned.
import { CONFIG } from './config.js';
import { todayStr } from './dates.js';

let carryAll = false;
export const setStockAll = (on) => (carryAll = !!on);
export const stockAll = () => carryAll;

// days since 2026-01-01 for a 'YYYY-MM-DD' (by the calendar, not the clock:
// summer time cannot skip or repeat a day)
function dayNumber(date) {
  const [y, m, d] = date.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86400000);
}

// a small seeded stream (mulberry32)
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The ids of the wares she carries on `date` (YYYY-MM-DD; today by default),
// in the catalogue's order.
export function stockOn(date = todayStr(), { all = carryAll } = {}) {
  const items = CONFIG.shop.items;
  const always = CONFIG.shop.always ?? [];
  if (all) return items.map((i) => i.id);
  const pool = items.map((i) => i.id).filter((id) => !always.includes(id));
  const days = Math.max(1, CONFIG.shop.rotation ?? 1);
  const n = dayNumber(date);
  const round = Math.floor(n / days);
  const day = n - round * days;
  // this round's shuffle (Fisher–Yates), seeded by the round
  const order = [...pool];
  const r = rng(round * 2654435761 + 97);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const today = new Set(always);
  order.forEach((id, p) => {
    if (Math.floor((p * days) / order.length) === day) today.add(id);
  });
  return items.map((i) => i.id).filter((id) => today.has(id));
}

export const carriesOn = (id, date) => stockOn(date).includes(id);

// The wares set aside for a man she has taken to (Charisma, The Finer
// Virtues): `n` of those she is NOT carrying on `date` and he does not own
// already, in an order of the day's own — the same all day. Not the always-
// carried bread, and nothing when she carries everything.
export function setAsideOn(date = todayStr(), n = 0, owned = []) {
  if (n <= 0) return [];
  const carried = new Set(stockOn(date));
  const left = CONFIG.shop.items.filter((i) => !carried.has(i.id) && !(i.once && owned.includes(i.id))).map((i) => i.id);
  const r = rng(dayNumber(date) * 40503 + 11);
  for (let i = left.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [left[i], left[j]] = [left[j], left[i]];
  }
  return left.slice(0, n);
}

// the day after a 'YYYY-MM-DD'
export function nextDay(date = todayStr()) {
  const [y, m, d] = date.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + 1));
}

// how many days until she next carries `id`, counting from `date` (0 = today;
// null if she never does — an unknown id)
export function daysUntil(id, date = todayStr()) {
  let at = date;
  const days = Math.max(1, CONFIG.shop.rotation ?? 1);
  for (let k = 0; k <= days * 2; k++) {
    if (carriesOn(id, at)) return k;
    at = nextDay(at);
  }
  return null;
}
