import { CONFIG } from './config.js';
import { todayStr } from './dates.js';

// GEAR — what his weapon, his armor and his horse's barding are MADE OF, and what that is worth in a fight.
// PURE: no DOM, no scene, and it does not import state.js (state.js imports this): the save is handed in to every
// rule. In the first load. Owner: GEAR-rules. The master design §5 is its specification, number for number; the
// lead's rulings R3, R5, R16, R19, R26, R28 settle what §5 left open.
//
// THE RULE THAT MAY NEVER BREAK: a save with no gear computes exactly v5's numbers, with === — handDamage hands
// back the form's own damage untouched (the very expression v5 used), armorShareWith hands back `outfit` itself
// (the very number: no arithmetic done on it). scripts/bench/gear.node.mjs checks both over every form and outfit.
//
// THE SAVE'S FIELD (optional; absent = none; no saveVersion bump; vetted on load by vetGear, from state.js migrate):
//   state.gear = { items: [{ id, slot, mat, sharp?, cond?, won? }], worn: { sword?, mace?, armor?, barding? } }
//   · id    'g1', 'g2', … (a row's own name; `worn[slot]` holds it)
//   · slot  'sword' | 'mace' (the two metal FORMS: shop.owned and chest.wielded name the form, as ever; a row says
//           only what that form is made of) | 'armor' (his body's) | 'barding' (his horse's)
//   · mat   a MATERIALS id
//   · sharp a blade's edge, 0…1 (absent = 1): 1 bought or honed, falls 1/holds a landed blow (blowLanded)
//   · cond  armor's repair, 0.5…1 (absent = 1): falls 0.02 a blow taken (blowTaken), floor 0.5
//   · won   'boar' | 'bandits' | 'ladder' — a piece won, never sold and never re-forged (grantWon)
// HIS OLD BLADE: a metal form he owns with NO row of its slot at all (his old sword or mace, CONFIG.shop's) is soft
// steel at sharp 0: exactly today's blade. gearRows() lists it as a VIRTUAL row (id = the slot's name, `virtual:
// true`). The first thing written in that slot writes it as a REAL row first (keepOldBlade): a smith service on it
// (sharpen, re-forge: then it is worn), or another blade of that form bought, given or won (then it is kept, not
// worn). From then on the slot has rows and never a virtual one, so the old blade is one blade, used once — never a
// soft-steel blade that comes back (the review's economy-1, RULINGS R43). A blade is never put by (state.js
// putByGear): another is worn in its place; a save whose blade slot has rows and none worn wears its newest (vetGear).
//
// EXPORTS (every rule a pure function over the state object handed in; nothing here saves but the wear hooks):
//   tables   GRADES, SLOTS, MACE_OVER_SWORD, MATERIALS (12 rows, + color, sheen), WON, WEAR, SHARPEN_PRICE
//   lookup   materialById(id) → row | null · gradeIndex(grade) · pieceExists(slot, mat) · formOf(slot)
//   prices   priceOf(slot, mat) → coins | null (null: never sold) · reforgePrice(slot, from, to) · sharpenPrice()
//            · mendPrice(cond)
//   rules    canBuy(state, slot, mat) · canSharpen(state, slot) · canMend(state, slot) (the smith asks before
//            the act; state.js sharpen / mend ask the same) · handDamage(state, form) · armorShareWith(state,
//            outfit) · parryBreakEvery(state) · armorTurnEvery(state)
//   reading  wornRow(state, slot) · wornGear(state) → { sword?, mace?, armor?, barding? } of MATERIAL ids
//            · gearRows(state) · hasGear(state) · heldSlot(state) · oldBlade(state, slot)
//   writing  (pure: they change the state object handed in and never save — the caller saves and emits 'gear')
//            addGearRow(state, slot, mat, extra) · keepOldBlade(state, slot, { wear }) · grantWon(state, which) ·
//            owedWon(state) · giveGear(state, slot, mat) · setWear(state, slot, { sharp?, cond? }) · vetGear(state)
//   words    wonNotice(which) · wearNotices() → the lines waiting since last asked: a blade grown dull, armor
//            dented (main.js says them as 'gear' is heard; the review's gap2-3)
//   wear     bindGear({ getState, save, emit, now?, later? }) — state.js binds the two hooks to the live save at
//            load — and the hooks themselves, blowLanded(target), blowTaken() (R5: exactly these signatures)

// the grades, least to greatest. Basic and rare are sold at the smith's; scarce is won; coveted and legacy are not yet found anywhere.
export const GRADES = ['basic', 'rare', 'scarce', 'coveted', 'legacy'];

// The slots a material may be worked into: `sword` and `mace` (the two metal forms, their rank gates kept),
// `armor` (the body's), `barding` (the horse's). Wood takes no material.
export const SLOTS = ['sword', 'mace', 'armor', 'barding'];
const BLADES = ['sword', 'mace'];

// a mace costs this much more than a sword of the same metal
export const MACE_OVER_SWORD = 2500;

// THE ONE TABLE (master design §5). A weapon's metal: `edge` (its damage is the form's × edge), `keen` (how much
// more a sharp one bites: × (1 + sharp × keen)), `holds` (the landed blows an edge lasts). Armor: `share` (the
// part of a blow it turns aside, joined to the outfit's). Prices in coins: `sword` (a mace is MACE_OVER_SWORD
// more), `armor`, `barding`. null = it does not apply (chain mail is no blade; nothing above rare is ever
// sold; the top grades keep no edge to lose). `color` and `sheen` are for GEAR-looks (the blade's tint, the
// worn layer, the barding): sheen 0…1 by grade (basic 0.3, chain mail 0.1, rare 0.5, scarce 0.7, coveted 0.85,
// legacy 1). The names of the top three grades' metals are placeholders the owner may change: they are read
// from here and written nowhere else (no history line names a material).
export const MATERIALS = [
  { id: 'aluminum', name: 'aluminum', grade: 'basic', edge: 0.94, keen: 0.04, holds: 120, sword: 1600, share: 0.07, armor: 450, barding: 150, color: 0xc9d0d6, sheen: 0.3 },
  { id: 'copper', name: 'copper', grade: 'basic', edge: 0.97, keen: 0.1, holds: 30, sword: 1900, share: 0.09, armor: 550, barding: 180, color: 0xb87333, sheen: 0.3 },
  { id: 'chain', name: 'chain mail', grade: 'basic', edge: null, keen: null, holds: null, sword: null, share: 0.1, armor: 650, barding: 220, color: 0x858a90, sheen: 0.1 }, // (was 0x8d9399: RULINGS R43 gap1-5, the darkest of the plain armors)
  { id: 'soft-steel', name: 'soft steel', grade: 'basic', edge: 1.0, keen: 0.08, holds: 60, sword: 2500, share: 0.12, armor: 900, barding: 300, color: 0xa6aeb8, sheen: 0.3 }, // (was 0x9aa3ad: R43 gap1-5, a lighter cool grey than chain)
  { id: 'bronze', name: 'bronze', grade: 'rare', edge: 1.1, keen: 0.1, holds: 45, sword: 4000, share: 0.17, armor: 2000, barding: 500, color: 0xc89a50, sheen: 0.5 }, // (was 0xb08d57: RULINGS R32, moved brighter by the integration, 2026-12-14, so it reads as metal against wool and the bay coat)
  { id: 'tempered-steel', name: 'tempered steel', grade: 'rare', edge: 1.12, keen: 0.08, holds: 90, sword: 5000, share: 0.185, armor: 2600, barding: 650, color: 0x7086aa, sheen: 0.5 }, // (was 0x6f7f95: R43 gap1-5, plainly blue)
  { id: 'titanium', name: 'titanium', grade: 'rare', edge: 1.15, keen: 0.06, holds: 150, sword: 6000, share: 0.2, armor: 3200, barding: 800, color: 0xc8c2b4, sheen: 0.5 }, // (was 0x878c99: R43 gap1-5, a pale warm grey)
  { id: 'tungsten-steel', name: 'tungsten steel', grade: 'scarce', edge: 1.25, keen: 0.08, holds: 120, sword: null, share: 0.26, armor: null, barding: null, color: 0x7a838f, sheen: 0.7 }, // (was 0x4b5560: R43 6-1 and gap1-6, a mid gun-metal, never near black)
  { id: 'cobalt-steel', name: 'cobalt steel', grade: 'scarce', edge: 1.25, keen: 0.08, holds: 120, sword: null, share: 0.26, armor: null, barding: null, color: 0x3f5f9e, sheen: 0.7 },
  { id: 'star-iron', name: 'star iron', grade: 'coveted', edge: 1.4, keen: null, holds: null, sword: null, share: 0.32, armor: null, barding: null, color: 0x2b2f3a, sheen: 0.85 },
  { id: 'orichalcum', name: 'orichalcum', grade: 'coveted', edge: 1.4, keen: null, holds: null, sword: null, share: 0.32, armor: null, barding: null, color: 0xd9a441, sheen: 0.85 },
  { id: 'adamant', name: 'adamant', grade: 'legacy', edge: 1.6, keen: null, holds: null, sword: null, share: 0.4, armor: null, barding: null, color: 0xd8f0ee, sheen: 1 },
];

// THE WON PIECES (§5 "Scarce, won"): each given once, when its work is finished (by arms or by wits), and on load
// to a save that finished it before. Its history line names no material (and uses the 'chapter' type, as
// finishTask's own line does). No scarce mace exists yet; the wolves give none.
export const WON = {
  boar: { slot: 'barding', mat: 'tungsten-steel', line: 'Won scarce horse armor for ending the great boar' },
  bandits: { slot: 'sword', mat: 'tungsten-steel', line: 'Won a scarce blade at the bandits’ camp' },
  ladder: { slot: 'armor', mat: 'cobalt-steel', line: 'Won scarce armor for beating the ladder at the Dented Helm' },
};

// what wear does, and what the services cost
export const WEAR = {
  cond: 0.02, // armor's repair lost to each blow taken
  condFloor: 0.5, // …and no lower: battered armor still turns half of what it did
  armorCap: 0.75, // no outfit and armor together ever turn more than this share of a blow
  parryMin: 4, // the ring's counter N (every Nth parried blow scores anyway) is held between these
  parryMax: 20,
  writeEvery: 1000, // ms: the wear hooks save and tell 'gear' at most once in this long
  dullBelow: 0.5, // a blade's edge first falling below this is told, once (wearNotices)
  dentBelow: 0.8, // …and armor's repair below this
};
export const SHARPEN_PRICE = 15; // a blade honed at the grindstone, whatever its metal
const MEND_PER_HUNDREDTH = 1; // coins for each 0.01 of armor's repair made good

const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const round = (n, places) => Math.round(n * 10 ** places) / 10 ** places;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

// ---------- looking things up ----------

export function materialById(id) {
  return MATERIALS.find((m) => m.id === id) ?? null;
}

export const gradeIndex = (grade) => GRADES.indexOf(grade);

// does such a piece exist at all (in any grade)? Every metal makes armor and barding; a blade needs an edge —
// there is no chain-mail sword or mace.
export function pieceExists(slot, mat) {
  const m = materialById(mat);
  if (!m || !SLOTS.includes(slot)) return false;
  return BLADES.includes(slot) ? m.edge != null : true;
}

// the form a blade slot is worked into: CONFIG.shop's own row of it (its damage, reach, rank gate)
export function formOf(slot) {
  return BLADES.includes(slot) ? CONFIG.shop.items.find((i) => i.id === slot && i.category === 'hand') ?? null : null;
}

const rankIndex = (title) => CONFIG.ranks.findIndex((r) => r.title === title);

// ---------- prices ----------

// what the smith asks for a new piece, or null where it is never sold (nothing above rare ever has a price)
export function priceOf(slot, mat) {
  const m = materialById(mat);
  if (!m || !pieceExists(slot, mat) || gradeIndex(m.grade) > gradeIndex('rare')) return null;
  const p = slot === 'sword' ? m.sword : slot === 'mace' ? (m.sword == null ? null : m.sword + MACE_OVER_SWORD) : m[slot];
  return Number.isFinite(p) ? p : null;
}

// a piece re-forged in another metal: max(new − old, 20% of new); null where the new one is never sold. (A piece
// whose old metal has no price — a gift of the test world — counts its old price as nothing.)
export function reforgePrice(slot, from, to) {
  const next = priceOf(slot, to);
  if (next == null) return null;
  const old = priceOf(slot, from) ?? 0;
  return Math.max(next - old, Math.round(next * 0.2));
}

export const sharpenPrice = () => SHARPEN_PRICE;

// the whole coins to mend armor at `cond` back to 1: 1 coin a 0.01 (a part of a hundredth is a whole coin)
export function mendPrice(cond) {
  const c = Number.isFinite(cond) ? clamp(cond, 0, 1) : 1;
  return Math.ceil(round((1 - c) * 100, 6)) * MEND_PER_HUNDREDTH;
}

// ---------- what he wears and holds ----------

// the row worn in a slot, or null
export function wornRow(state, slot) {
  const g = state?.gear;
  const id = g?.worn?.[slot];
  if (!id || !Array.isArray(g.items)) return null;
  return g.items.find((r) => r?.id === id && r.slot === slot) ?? null;
}

const sharpOf = (row) => (Number.isFinite(row?.sharp) ? clamp(row.sharp, 0, 1) : 1);
const condOf = (row) => (Number.isFinite(row?.cond) ? clamp(row.cond, WEAR.condFloor, 1) : 1);

// { sword?, mace?, armor?, barding? }: the MATERIAL id worn in each slot; a slot with nothing worn left out (and a
// form owned with no row — his old blade — left out too: it is drawn as today's). {} for a save with no gear.
export function wornGear(state) {
  const out = {};
  for (const slot of SLOTS) {
    const row = wornRow(state, slot);
    if (row && materialById(row.mat)) out[slot] = row.mat;
  }
  return out;
}

// does he own any piece of the smith's work (a real row)? The Character page adds its gear rows only then.
export const hasGear = (state) => Array.isArray(state?.gear?.items) && state.gear.items.length > 0;

// Does he still have HIS OLD BLADE of a form ('sword' | 'mace')? The form owned and NO row of that slot at all (head
// comment): the virtual row of gearRows, soft steel at sharp 0. Once any row of the slot is written, never again.
export function oldBlade(state, slot) {
  if (!BLADES.includes(slot) || !state?.shop?.owned?.includes(slot)) return false;
  const items = Array.isArray(state.gear?.items) ? state.gear.items : [];
  return !items.some((r) => r?.slot === slot);
}

// the metal form he wields, 'sword' | 'mace', or null: wood, empty hands (on the rack), or a form not owned
function wieldedBlade(state) {
  const w = state?.chest?.wielded;
  if (!BLADES.includes(w) || !state.shop?.owned?.includes(w) || state.chest.hungUp) return null;
  return w;
}

// the metal form in his hand, 'sword' | 'mace', or null: as wieldedBlade, and null too with a spellcaster held
// in its place (training.focus: kept only for a man who knows a wizard's spell — state.js)
export function heldSlot(state) {
  if (state?.training?.focus) return null;
  return wieldedBlade(state);
}

// ---------- the rules ----------

// The damage of a form as its metal leaves it. `form` is the weapon as state.js's wieldedWeapon() gives it
// ({ id, damage?, reach?, tier? } — the stick carries no damage of its own). Wood, and a metal form with no row
// worn, give the form's own damage UNTOUCHED (v5's own expression); else damage × edge × (1 + sharp × keen).
export function handDamage(state, form) {
  const base = form?.damage ?? CONFIG.player.attackDamage;
  if (!BLADES.includes(form?.id)) return base;
  const row = wornRow(state, form.id);
  const m = row ? materialById(row.mat) : null;
  if (!m || m.edge == null) return base;
  return base * m.edge * (1 + sharpOf(row) * (m.keen ?? 0));
}

// The share of a blow turned aside. `outfit` is the share his title's outfit turns at his rank (0 with no mentor).
// With no armor worn: `outfit` itself, the very number. Else min(0.75, 1 − (1 − outfit) × (1 − share × cond)).
// Armor works with or without a mentor.
export function armorShareWith(state, outfit) {
  const row = wornRow(state, 'armor');
  const m = row ? materialById(row.mat) : null;
  if (!m) return outfit;
  return Math.min(WEAR.armorCap, 1 - (1 - outfit) * (1 - m.share * condOf(row)));
}

// THE RING'S COUNTERS (§5 "In the ring gear tells a little, by counters, never chance"). Whole numbers; 0 = NEVER.
// Every Nth parried blow of his scores anyway: s = edge − 1 + sharp × keen of the blade in his hand (keen 0 where
// the table has none; s is rounded to 1e-9 so a blade worn to exactly nothing is nothing); 0 for wood, empty
// hands, a form with no row, or s ≤ 0 (aluminum always; copper and soft steel gone dull); else round(1 / s) held
// within 4…20.
export function parryBreakEvery(state) {
  const slot = heldSlot(state);
  const row = slot ? wornRow(state, slot) : null;
  const m = row ? materialById(row.mat) : null;
  if (!m || m.edge == null) return 0;
  const s = round(m.edge - 1 + sharpOf(row) * (m.keen ?? 0), 9);
  if (!(s > 0)) return 0;
  return clamp(Math.round(1 / s), WEAR.parryMin, WEAR.parryMax);
}

// Every Mth touch on him is turned by his armor: round(1 / (share × cond)), NOT held (§5 holds N only); 0 with no armor worn.
export function armorTurnEvery(state) {
  const row = wornRow(state, 'armor');
  const m = row ? materialById(row.mat) : null;
  if (!m) return 0;
  return Math.round(1 / (m.share * condOf(row)));
}

// Can he buy this piece at the smith's? → { ok: true, price } or { ok: false, why, … }, asked in this order:
//   'unknown' (no such slot or metal, or no such piece: a chain-mail sword) · 'grade' (above rare: never sold;
//   with `grade`) · 'rank' (a form's own gate — the sword a Knight's, the mace a Lord's; with `need`, the rank) ·
//   'horse' (barding, and he has no horse) · 'coins' (with `have` and `price`).
// Armor and barding have no rank gate. NOTHING above rare ever has a price or passes.
export function canBuy(state, slot, mat) {
  const m = materialById(mat);
  if (!m || !pieceExists(slot, mat)) return { ok: false, why: 'unknown' };
  const price = priceOf(slot, mat);
  if (price == null) return { ok: false, why: 'grade', grade: m.grade };
  const need = formOf(slot)?.minRank;
  if (need && rankIndex(state?.rank) < rankIndex(need)) return { ok: false, why: 'rank', need };
  if (slot === 'barding' && !state?.horse) return { ok: false, why: 'horse' };
  const have = state?.coins ?? 0;
  if (!(have >= price)) return { ok: false, why: 'coins', have, price };
  return { ok: true, price };
}

// May the blade of a form be honed now? The smith's panel asks it before the grindstone's 3 seconds begin (it
// refuses at E, with the reason) and state.js sharpen() asks the very same, so the two cannot differ.
// → { ok: true, price } or { ok: false, why, … }: 'unknown' (no blade slot) · 'none' (no row worn there and no old
// blade of the form) · 'keen' (sharp already, or a metal that keeps no edge to lose) · 'coins' (+ have, price).
// His old blade (oldBlade: the form, no row of its slot) is soft steel at sharp 0: it may be honed (its row is then
// written, once). A slot with rows of his and none worn has no blade to hone ('none'): the old blade is gone.
export function canSharpen(state, slot) {
  if (!BLADES.includes(slot)) return { ok: false, why: 'unknown' };
  const row = wornRow(state, slot);
  if (!row && !oldBlade(state, slot)) return { ok: false, why: 'none' };
  const m = materialById(row ? row.mat : 'soft-steel');
  if (!m?.holds || (row ? sharpOf(row) : 0) >= 1) return { ok: false, why: 'keen' };
  const have = state?.coins ?? 0;
  if (!(have >= SHARPEN_PRICE)) return { ok: false, why: 'coins', have, price: SHARPEN_PRICE };
  return { ok: true, price: SHARPEN_PRICE };
}

// May the piece worn in a slot be mended now? Asked by the smith's panel and by state.js mend() alike.
// → { ok: true, price } or { ok: false, why, … }: 'unknown' (a blade's slot, or none) · 'none' (nothing worn
// there) · 'whole' (armor in full repair; barding takes no wear) · 'coins' (+ have, price). The price is
// mendPrice(cond): 1 coin a 0.01, a whole price.
export function canMend(state, slot) {
  if (slot !== 'armor' && slot !== 'barding') return { ok: false, why: 'unknown' };
  const row = wornRow(state, slot);
  if (!row) return { ok: false, why: 'none' };
  const cond = slot === 'armor' ? condOf(row) : 1;
  if (cond >= 1) return { ok: false, why: 'whole' };
  const price = mendPrice(cond);
  const have = state?.coins ?? 0;
  if (!(have >= price)) return { ok: false, why: 'coins', have, price };
  return { ok: true, price };
}

// Every piece he has, for the Character page and the smith's panel — his real rows, or, for a metal form he owns
// with no row of its slot at all, its VIRTUAL row (his old blade, oldBlade: soft steel at sharp 0; id = the slot's
// name, worn).
// Each: { id, slot, mat, name, grade, worn, virtual, won (which | null), sharp (a blade's, else null), cond
// (armor's, else null), damage (a blade's: the form's damage made of it, as handDamage gives it; else null),
// plain (a blade's: the form's own damage, unworked), share (armor's: what it turns at its repair), reforge
// (false for a won piece) }. Ordered by slot (sword, mace, armor, barding), the worn one first.
export function gearRows(state) {
  const items = Array.isArray(state?.gear?.items) ? state.gear.items : [];
  const out = [];
  for (const slot of SLOTS) {
    const worn = wornRow(state, slot);
    const rows = items.filter((r) => r?.slot === slot && materialById(r.mat));
    rows.sort((a, b) => (a === worn ? -1 : b === worn ? 1 : 0));
    const form = formOf(slot);
    if (form && oldBlade(state, slot)) rows.unshift({ id: slot, slot, mat: 'soft-steel', sharp: 0, virtual: true });
    for (const r of rows) {
      const m = materialById(r.mat);
      const blade = BLADES.includes(slot);
      const asWorn = r.virtual ? null : { ...state, gear: { items: [r], worn: { [slot]: r.id } } };
      out.push({
        id: r.id,
        slot,
        mat: r.mat,
        name: m.name,
        grade: m.grade,
        worn: r === worn || !!r.virtual,
        virtual: !!r.virtual,
        won: r.won ?? null,
        sharp: blade ? (r.virtual ? 0 : sharpOf(r)) : null,
        cond: slot === 'armor' ? condOf(r) : null,
        damage: blade ? (asWorn ? handDamage(asWorn, form) : form?.damage ?? null) : null,
        plain: blade ? form?.damage ?? null : null,
        share: slot === 'armor' ? m.share * condOf(r) : null,
        reforge: !r.won,
      });
    }
  }
  return out;
}

// ---------- writing (pure: the state handed in is changed; nothing is saved) ----------

function gearOf(state) {
  if (!plain(state.gear)) state.gear = { items: [], worn: {} };
  if (!Array.isArray(state.gear.items)) state.gear.items = [];
  if (!plain(state.gear.worn)) state.gear.worn = {};
  return state.gear;
}

function nextId(items) {
  let n = 0;
  for (const r of items) {
    const k = /^g(\d+)$/.exec(r?.id ?? '');
    if (k) n = Math.max(n, Number(k[1]));
  }
  return `g${n + 1}`;
}

// HIS OLD BLADE written as a real row (oldBlade: the form owned, no row of its slot): soft steel at sharp 0 — the
// very blade gearRows listed as virtual — worn when `wear` (a smith service on the old blade itself), else kept
// beside the new one (another blade of the form bought, given or won: addGearRow). The hand is not touched.
// → that row, or null when there is no old blade (nothing written).
export function keepOldBlade(state, slot, { wear = false } = {}) {
  if (!oldBlade(state, slot)) return null;
  const g = gearOf(state);
  const row = { id: nextId(g.items), slot, mat: 'soft-steel', sharp: 0 };
  g.items.push(row);
  if (wear) g.worn[slot] = row.id;
  return row;
}

// A new row, made and worn as a purchase leaves it: a blade sharp (1), armor sound (cond 1), barding as it is; a
// sword or mace also gives him its FORM (added to shop.owned if absent) and is put in his hand (chest.wielded,
// off the rack) — and his old blade of that form, if he has one, is kept first as a row of its own (keepOldBlade),
// so it is never lost and never comes back. `extra` is laid on the row (`won`). → the row, or null for a piece
// that does not exist.
export function addGearRow(state, slot, mat, { hand = true, wear = true, ...extra } = {}) {
  if (!pieceExists(slot, mat)) return null;
  keepOldBlade(state, slot);
  const g = gearOf(state);
  const row = { id: nextId(g.items), slot, mat };
  if (BLADES.includes(slot)) row.sharp = 1;
  if (slot === 'armor') row.cond = 1;
  Object.assign(row, extra);
  g.items.push(row);
  if (wear) g.worn[slot] = row.id;
  if (BLADES.includes(slot)) {
    if (!plain(state.shop)) state.shop = { owned: [] };
    if (!Array.isArray(state.shop.owned)) state.shop.owned = [];
    if (!state.shop.owned.includes(slot)) state.shop.owned.push(slot);
    if (hand) {
      if (!plain(state.chest)) state.chest = { wielded: slot, loaves: 0 };
      state.chest.wielded = slot;
      delete state.chest.hungUp;
    }
  }
  return row;
}

// Which won pieces this save has earned and not been given: the boar's work done (state.arc.boar.done), the
// bandits' (state.arc.bandits.done), the club's ladder beaten (state.martia.club.beaten === true: RULINGS R26).
export function owedWon(state) {
  const given = new Set((Array.isArray(state?.gear?.items) ? state.gear.items : []).map((r) => r?.won).filter(Boolean));
  const earned = [];
  if (state?.arc?.boar?.done) earned.push('boar');
  if (state?.arc?.bandits?.done) earned.push('bandits');
  if (state?.martia?.club?.beaten === true) earned.push('ladder');
  return earned.filter((which) => !given.has(which));
}

// Give a won piece: `which` = 'boar' | 'bandits' | 'ladder'. Changes the state handed in — the row added with
// `won: which`, worn when its slot is empty or holds a lower grade, the history line pushed (type 'chapter');
// a won SWORD also gives the form 'sword' (shop.owned) but leaves chest.wielded alone (he takes it up at the
// chest). → the row, or null when that piece was already given (a row with that `won` exists) or `which` is none
// of the three. Never saves: the caller saves and tells 'gear'. Ask it as often as you like: one row.
export function grantWon(state, which) {
  const piece = Object.hasOwn(WON, which) ? WON[which] : null;
  if (!piece || !state) return null;
  if (Array.isArray(state.gear?.items) && state.gear.items.some((r) => r?.won === which)) return null;
  const now = wornRow(state, piece.slot);
  const lower = !now || gradeIndex(materialById(now.mat)?.grade) < gradeIndex(materialById(piece.mat).grade);
  const row = addGearRow(state, piece.slot, piece.mat, { hand: false, wear: lower, won: which });
  if (!Array.isArray(state.history)) state.history = [];
  state.history.push({ date: todayStr(), questText: piece.line, statTrained: null, type: 'chapter' });
  return row;
}

// The one line that tells him a won piece was given (RULINGS R32: never silently): `which` = 'boar' | 'bandits' |
// 'ladder' → e.g. "You won tungsten steel horse armor." (plain words, under 118 letters), or null for none of the
// three. state.js tells the pieces given as a save loads; main.js tells one given later, as 'gear' is heard.
const WON_NOUN = { sword: 'a {m} sword', mace: 'a {m} mace', armor: '{m} armor', barding: '{m} horse armor' };
// (an article before a vowel is "an": "an aluminum sword" — the review's economy-4)
const named = (slot, mat) => WON_NOUN[slot].replace('{m}', materialById(mat)?.name ?? mat).replace(/^a (?=[aeiou])/i, 'an ');
export function wonNotice(which) {
  const piece = Object.hasOwn(WON, which) ? WON[which] : null;
  return piece && materialById(piece.mat) ? `You won ${named(piece.slot, piece.mat)}.` : null;
}

// THE WEAR TOLD (the review's gap2-3, RULINGS R43): the moment a blade's edge first falls below WEAR.dullBelow, and
// armor's repair below WEAR.dentBelow, one plain line waits to be said — once: the edge (or the repair) only climbs
// back by the smith's hand (honed, mended or re-forged), so it is said again only after that. The wear hooks below
// queue it; main.js says what wearNotices() hands back each time 'gear' is heard (the hooks tell 'gear' within a
// second). A notice is the words alone: nothing of the save is written for it.
const waiting = [];
export function wearNotices() {
  return waiting.splice(0);
}
const ownPiece = (row) => named(row.slot, row.mat).replace(/^an? /, '');
// below a line, as the page shows it: the edge's fine grid leaves 75 blows of 150 a hair under half (0.4999…), and a
// blade the Character page calls 50% sharp is not yet told dull
const under = (v, line) => v < line - 1e-6;
function tellWear(row, worse) {
  const line = worse === 'dull' ? `Your ${ownPiece(row)} is growing dull. The smith in ${CONFIG.realm.city} can hone it.` : `Your ${ownPiece(row)} is dented. The smith in ${CONFIG.realm.city} can mend it.`;
  if (!waiting.includes(line)) waiting.push(line);
}

// THE TEST WORLD's gift (R26, R28): a piece of ANY grade, made and worn as buying leaves it (a sword or mace its
// form and the hand), with no coins taken, no gate asked and no history line. → the row, or null for an unknown
// slot or metal, or a piece that does not exist (no chain-mail sword). Never saves.
export function giveGear(state, slot, mat) {
  if (!state || !pieceExists(slot, mat)) return null;
  return addGearRow(state, slot, mat);
}

// THE TEST WORLD's wear: the row worn in `slot` with the numbers given set on it — `sharp` held to 0…1 (a blade's),
// `cond` to 0.5…1 (armor's); a number the slot has not is let be. → that row, or null when nothing is worn there
// (a form with no row — his old blade — counts as nothing). Never saves.
export function setWear(state, slot, { sharp, cond } = {}) {
  const row = wornRow(state, slot);
  if (!row) return null;
  if (BLADES.includes(slot) && Number.isFinite(sharp)) row.sharp = clamp(sharp, 0, 1);
  if (slot === 'armor' && Number.isFinite(cond)) row.cond = clamp(cond, WEAR.condFloor, 1);
  return row;
}

// The save's `gear` made sound as it loads (state.js migrate). A save with no `gear` is left exactly as it is.
// A `gear` that is no object, or whose `items` is no list, is dropped (no gear). A row that is not a sound piece
// (no object; no id, or an id twice; a slot or metal unknown; no such piece; a `won` that is none of the three,
// or not that piece — a won piece is never re-forged, so its slot and metal are WON's own — or a second row of
// one `won`) is dropped; a sharp or cond that is no number is taken away (absent = 1), one out
// of its range is held to it. `worn` keeps only slots that name a row of that slot. A blade slot whose form he owns,
// with rows and none worn (a blade put by before blades stopped being put by, or a worn row just dropped), wears
// its newest row: never his old soft-steel blade back (oldBlade; the review's economy-1). No rows left: no gear.
export function vetGear(s) {
  if (!s || !('gear' in s)) return s;
  const g = s.gear;
  if (!plain(g) || !Array.isArray(g.items)) {
    delete s.gear;
    return s;
  }
  const ids = new Set();
  const wonSeen = new Set();
  g.items = g.items.filter((r) => {
    if (!plain(r) || typeof r.id !== 'string' || !r.id || ids.has(r.id) || !pieceExists(r.slot, r.mat)) return false;
    if ('won' in r && (!Object.hasOwn(WON, r.won) || wonSeen.has(r.won) || WON[r.won].slot !== r.slot || WON[r.won].mat !== r.mat)) return false;
    ids.add(r.id);
    if ('won' in r) wonSeen.add(r.won);
    for (const [key, lo] of [['sharp', 0], ['cond', WEAR.condFloor]]) {
      if (!(key in r)) continue;
      if (!Number.isFinite(r[key])) delete r[key];
      else r[key] = clamp(r[key], lo, 1);
    }
    return true;
  });
  if (!plain(g.worn)) g.worn = {};
  for (const key of Object.keys(g.worn)) {
    const id = g.worn[key];
    if (!SLOTS.includes(key) || !g.items.some((r) => r.id === id && r.slot === key)) delete g.worn[key];
  }
  for (const slot of BLADES) {
    const newest = g.items.filter((r) => r.slot === slot).at(-1);
    if (newest && !g.worn[slot] && s.shop?.owned?.includes(slot)) g.worn[slot] = newest.id;
  }
  if (!g.items.length) delete s.gear;
  return s;
}

// ---------- WEAR: the two hooks (R5, R16), bound to the live save by state.js at load ----------
// blowLanded(target): a plain swing, or an art whose piece is marked `weapon`, has landed on a hostile target (a
// rat, a foe, a duelist) — CORE-fight calls it once a swing or art, and never for a focus, a turret, a trap, a
// zone or a burn — so every call wears the blade IN HIS HAND: its sharp falls 1/holds (to 0; a metal that keeps no
// edge, a form with no row — sharp 0 already — or empty hands: nothing). The target is not looked at.
// With a spellcaster in hand (training.focus) the call comes only from a swordsman's cut, which borrows his
// weapon for the cut (arts.js cast: showFor('weapon')), so it wears that wielded blade though heldSlot() is null:
// a spell through the spellcaster never calls (arts.js land: !blow.focus), and neither does F, which casts a
// Spark with one in hand (arts.attack), nor the plain swing made with one in hand (arts.swing: a focus blow).
// blowTaken(): a blow of the Ascension's foes or of the ring has landed on him: his armor's cond falls 0.02, to 0.5.
// Each changes the LIVE save at once; the save is written and 'gear' told (so main.js applyPurchases and ascent.js
// dress() read the blade and the armor again — R3, R12) at most once in WEAR.writeEvery ms: at once when the last
// write is that long ago, else once when it will be (a timer: `later`). Nothing worn, nothing written, nothing told.
const wear = {
  getState: () => null,
  save: () => {},
  emit: () => {},
  now: () => Date.now(),
  later: (fn, ms) => {
    const t = setTimeout(fn, ms);
    t?.unref?.(); // (a node bench is not kept alive by it)
  },
};
const throttle = { last: -Infinity, pending: false, waiting: false };

// state.js binds the hooks at load: bindGear({ getState, save, emit }). A bench may hand its own `now` / `later`
// (and counting `save` / `emit`) the same way; an option left out keeps what was bound before. `fresh: true`
// forgets when the hooks last wrote. → { flush() } (writes now if a change waits to be written).
export function bindGear({ fresh = false, ...opts } = {}) {
  for (const [key, fn] of Object.entries(opts)) if (typeof fn === 'function' && key in wear) wear[key] = fn;
  if (fresh) Object.assign(throttle, { last: -Infinity, pending: false, waiting: false });
  return { flush: () => throttle.pending && written() };
}

function written() {
  throttle.pending = false;
  throttle.last = wear.now();
  wear.save();
  wear.emit('gear');
}

function changed() {
  throttle.pending = true;
  const since = wear.now() - throttle.last;
  if (since >= WEAR.writeEvery) written();
  else waitFor(WEAR.writeEvery - since);
}

// one timer at a time for the waiting wear. When it runs, the second is asked again: a timer the host runs late
// can find a write already made at once in the meantime, and then waits out that write's own second (the
// independent check, 2026-12-07: a late timer let two writes fall 0.1 s apart).
function waitFor(ms) {
  if (throttle.waiting) return;
  throttle.waiting = true;
  wear.later(() => {
    throttle.waiting = false;
    if (!throttle.pending) return;
    const since = wear.now() - throttle.last;
    if (since >= WEAR.writeEvery) written();
    else waitFor(WEAR.writeEvery - since);
  }, ms);
}

export function blowLanded(target) {
  const s = wear.getState();
  const slot = wieldedBlade(s);
  const row = slot ? wornRow(s, slot) : null;
  const m = row ? materialById(row.mat) : null;
  if (!m?.holds) return;
  const sharp = sharpOf(row);
  if (sharp <= 0) return;
  const next = sharp - 1 / m.holds;
  row.sharp = next < 1e-9 ? 0 : round(next, 12); // (held to a fine grid, so `holds` blows from 1 leave exactly 0)
  if (!under(sharp, WEAR.dullBelow) && under(row.sharp, WEAR.dullBelow)) tellWear(row, 'dull');
  changed();
}

export function blowTaken() {
  const s = wear.getState();
  const row = wornRow(s, 'armor');
  if (!row || !materialById(row.mat)) return;
  const cond = condOf(row);
  if (cond <= WEAR.condFloor) return;
  row.cond = Math.max(WEAR.condFloor, round(cond - WEAR.cond, 6));
  if (!under(cond, WEAR.dentBelow) && under(row.cond, WEAR.dentBelow)) tellWear(row, 'dent');
  changed();
}
