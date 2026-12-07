import { CONFIG } from './config.js';

// GEAR — what his weapon, his armor and his horse's barding are MADE OF, and what that is worth in a fight.
// PURE: no DOM, no scene, and it does not import state.js (state.js imports this): the save is handed in.
// In the first load. Owner: GEAR. Laid by the wiring commit (2026-12-07) with the grades and the materials'
// one table as data, and the two rules as IDENTITIES, already called from where v5 works the numbers out —
// so that the gear builder changes this file alone:
//   handDamage(state, form)        called by main.js applyPurchases(), where the hand's damage is set
//   armorShareWith(state, outfit)  called by state.js armorShare(), where the share of a blow turned aside is found
//   blowLanded(target), blowTaken()   the two hooks of WEAR, exported and not yet called (CORE places the calls:
//                                  a swing or an art landed on a hostile target; a blow taken)
//
// THE RULE THAT MAY NEVER BREAK: a save with no gear computes exactly v5's numbers, with === — handDamage
// hands back the form's own damage untouched, armorShareWith hands back `outfit` itself (the very number: no
// arithmetic done on it). scripts/bench/martia-contract.node.mjs checks both over every form and every outfit.
//
// The save's field, when there is gear (optional; absent = none; no saveVersion bump):
//   state.gear = { items: [{ id, slot, mat, sharp?, cond?, won? }], worn: { sword?, mace?, armor?, barding? } }

// the grades, least to greatest. Basic and rare are sold at the smith's; scarce is won; coveted and legacy are not yet found anywhere.
export const GRADES = ['basic', 'rare', 'scarce', 'coveted', 'legacy'];

// The slots a material may be worked into: `sword` and `mace` (the two metal forms, their rank gates kept),
// `armor` (the body's), `barding` (the horse's). Wood takes no material.
export const SLOTS = ['sword', 'mace', 'armor', 'barding'];

// a mace costs this much more than a sword of the same metal
export const MACE_OVER_SWORD = 2500;

// THE ONE TABLE (master design §5). A weapon's metal: `edge` (its damage is the form's × edge), `keen` (how much
// more a sharp one bites: × (1 + sharp × keen)), `holds` (the landed blows an edge lasts). Armor: `share` (the
// part of a blow it turns aside, joined to the outfit's). Prices in coins: `sword` (a mace is MACE_OVER_SWORD
// more), `armor`, `barding`. null = it does not apply (chain mail is no blade; nothing above rare is ever
// sold; the top grades keep no edge to lose). The names of the top three grades' metals are placeholders the
// owner may change: they are read from here and written nowhere else.
export const MATERIALS = [
  { id: 'aluminum', name: 'aluminum', grade: 'basic', edge: 0.94, keen: 0.04, holds: 120, sword: 1600, share: 0.07, armor: 450, barding: 150 },
  { id: 'copper', name: 'copper', grade: 'basic', edge: 0.97, keen: 0.1, holds: 30, sword: 1900, share: 0.09, armor: 550, barding: 180 },
  { id: 'chain', name: 'chain mail', grade: 'basic', edge: null, keen: null, holds: null, sword: null, share: 0.1, armor: 650, barding: 220 },
  { id: 'soft-steel', name: 'soft steel', grade: 'basic', edge: 1.0, keen: 0.08, holds: 60, sword: 2500, share: 0.12, armor: 900, barding: 300 },
  { id: 'bronze', name: 'bronze', grade: 'rare', edge: 1.1, keen: 0.1, holds: 45, sword: 4000, share: 0.17, armor: 2000, barding: 500 },
  { id: 'tempered-steel', name: 'tempered steel', grade: 'rare', edge: 1.12, keen: 0.08, holds: 90, sword: 5000, share: 0.185, armor: 2600, barding: 650 },
  { id: 'titanium', name: 'titanium', grade: 'rare', edge: 1.15, keen: 0.06, holds: 150, sword: 6000, share: 0.2, armor: 3200, barding: 800 },
  { id: 'tungsten-steel', name: 'tungsten steel', grade: 'scarce', edge: 1.25, keen: 0.08, holds: 120, sword: null, share: 0.26, armor: null, barding: null },
  { id: 'cobalt-steel', name: 'cobalt steel', grade: 'scarce', edge: 1.25, keen: 0.08, holds: 120, sword: null, share: 0.26, armor: null, barding: null },
  { id: 'star-iron', name: 'star iron', grade: 'coveted', edge: 1.4, keen: null, holds: null, sword: null, share: 0.32, armor: null, barding: null },
  { id: 'orichalcum', name: 'orichalcum', grade: 'coveted', edge: 1.4, keen: null, holds: null, sword: null, share: 0.32, armor: null, barding: null },
  { id: 'adamant', name: 'adamant', grade: 'legacy', edge: 1.6, keen: null, holds: null, sword: null, share: 0.4, armor: null, barding: null },
];

// The damage of what is in his hand. `form` is the weapon as state.js's wieldedWeapon() gives it
// ({ id, damage?, reach?, tier? } — the stick carries no damage of its own).
// TODAY: the form's own damage, untouched (the stick's: the bare hand's, CONFIG.player.attackDamage).
// GEAR: for a metal form with a gear row, damage × edge × (1 + sharp × keen); wood, and a form with no row, as today.
export function handDamage(state, form) {
  return form?.damage ?? CONFIG.player.attackDamage;
}

// The share of a blow turned aside. `outfit` is the share his path's outfit turns at his rank (0 with no path).
// TODAY: `outfit` itself — the number handed in, no arithmetic.
// GEAR: with armor worn, Math.min(0.75, 1 − (1 − outfit) × (1 − share × cond)); with none, `outfit` itself still.
export function armorShareWith(state, outfit) {
  return outfit;
}

// WEAR — the two hooks, named as GEAR will keep them. They do nothing yet, and nothing calls them yet.
// blowLanded(target): a swing or an art of his has landed on `target` (one swing or art counts once). GEAR:
//   a hostile target (a rat, a foe, a duelist — never the dummy, a pell, the butt or the test post) takes
//   1 / holds off the blade's sharp.
export function blowLanded(target) {}
// blowTaken(): a blow has landed on him (the Ascension's hurt hook, and the ring). GEAR: his armor's cond falls 0.02.
export function blowTaken() {}
