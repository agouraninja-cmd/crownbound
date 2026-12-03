// The Finer Virtues (2026-12-03), the owner: "Add all of the subset categories
// and mechanics into the game … have it automatically choose the category and
// substat for you in the taskboard." Three substats under each virtue; the
// kind of deed decides which grow, so the character comes to move and play
// like the person behind him. Pure: what the substats are, how a deed's XP is
// shared among them, and what each level does — no save, no DOM, so it loads
// in plain node. state.js keeps the levels; the game reads `perksFor`.
//
// Naming a deed's training: `virtues` (keys, most-trained first — its colour on
// the calendar) and, optionally, `subs` — { [substat id]: weight }. The Sage
// gives weights ("agility 70 speed 30"); a pick by hand weighs each the same.
// A virtue named with none of its substats shares its XP evenly among its
// three (state.js, by who has had least).
import { CONFIG } from './config.js';

const C = CONFIG.substats;
export const VIRTUE_KEYS = Object.keys(C.list); // ath int wis inf

// every substat, flat: { id, name, grows, virtue }
export const SUBSTATS = VIRTUE_KEYS.flatMap((v) => C.list[v].map((s) => ({ ...s, virtue: v })));
export const SUB_IDS = SUBSTATS.map((s) => s.id);
const BY_ID = Object.fromEntries(SUBSTATS.map((s) => [s.id, s]));

export const subInfo = (id) => BY_ID[id] ?? null;
export const subName = (id) => BY_ID[id]?.name ?? id;
export const virtueOfSub = (id) => BY_ID[id]?.virtue ?? null;
export const subsOfVirtue = (v) => (C.list[v] ?? []).map((s) => s.id);

// `total` cut into whole shares by `weights` (largest remainder; a tie goes to
// the one first in the list), always summing to `total`.
export function apportion(total, weights) {
  const sum = weights.reduce((a, w) => a + Math.max(0, w), 0);
  if (!sum) return weights.map((_, i) => (i === 0 ? total : 0));
  const exact = weights.map((w) => (Math.max(0, w) * total) / sum);
  const out = exact.map(Math.floor);
  let left = total - out.reduce((a, n) => a + n, 0);
  const order = exact.map((e, i) => [e - Math.floor(e), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) {
    if (left <= 0) break;
    out[i] += 1;
    left -= 1;
  }
  return out;
}

// A naming tidied: `virtues` a list of virtue keys (and/or substat ids, which
// name their virtue), `subs` { id: weight } (or a list of ids, each weighing
// the same). Returns { virtues, subs } — virtues each once, most-weighed first
// (a tie keeps the order given); subs only those of the virtues named, with a
// weight over nought, heaviest first — or null when none.
export function naming(virtues = [], subs = null) {
  const list = [].concat(virtues ?? []);
  let weights = {};
  if (Array.isArray(subs)) for (const id of subs) weights[id] = 1;
  else if (subs && typeof subs === 'object') weights = { ...subs };
  // a substat id among the virtues names its virtue (and itself, if not weighed already)
  for (const k of list) if (BY_ID[k] && !(k in weights)) weights[k] = 1;
  const named = [];
  for (const k of [...list.map((k) => BY_ID[k]?.virtue ?? k), ...Object.keys(weights).map(virtueOfSub)]) {
    if (VIRTUE_KEYS.includes(k) && !named.includes(k)) named.push(k);
  }
  const kept = Object.entries(weights)
    .filter(([id, w]) => BY_ID[id] && named.includes(BY_ID[id].virtue) && Number(w) > 0)
    .map(([id, w]) => [id, Number(w)]);
  const vWeight = (v) => kept.filter(([id]) => BY_ID[id].virtue === v).reduce((a, [, w]) => a + w, 0);
  // most-weighed first — but only when every virtue has substats weighed; else the order given
  const ordered = kept.length && named.every((v) => vWeight(v) > 0) ? [...named].sort((a, b) => vWeight(b) - vWeight(a)) : named;
  kept.sort((a, b) => b[1] - a[1]);
  return { virtues: ordered, subs: kept.length ? Object.fromEntries(kept) : null };
}

// The Sage's verdict read: words that must each be a substat (or a virtue
// key, taken whole), each perhaps followed by a number, its weight. One word
// off the list and none of it is trusted (null).
export function parseVerdict(text) {
  const words = String(text ?? '').toLowerCase().replace(/[%:,;.]/g, ' ').split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const virtues = [];
  const given = {}; // weights he gave
  const bare = []; // substats named with none
  let last = null;
  for (const w of words) {
    if (/^\d+(\.\d+)?$/.test(w)) {
      if (!last) return null;
      if (BY_ID[last]) {
        given[last] = Number(w);
        bare.splice(bare.indexOf(last), 1);
      }
      last = null;
      continue;
    }
    if (BY_ID[w]) {
      if (!(w in given) && !bare.includes(w)) bare.push(w);
    } else if (!VIRTUE_KEYS.includes(w)) return null;
    virtues.push(w);
    last = w;
  }
  // a weight given to some and not others: the unweighted share what is left of 100 (each at least 1)
  const sum = Object.values(given).reduce((a, x) => a + x, 0);
  const each = Object.keys(given).length ? Math.max(1, (100 - sum) / (bare.length || 1)) : 1;
  const subs = { ...given };
  for (const id of bare) subs[id] = each;
  const n = naming(virtues, subs);
  return n.virtues.length ? n : null;
}

// A deed's XP shared: [{ stat, xp, subs: { id: xp } | null }]. Among the
// virtues: by the weight of the substats named under each, when every virtue
// has some; else evenly, the odd points to those named first (shareXp's rule).
// Within a virtue: by its substats' weights — or null (its three share evenly).
export function deedShares(total, virtues, subs = null) {
  const keys = [].concat(virtues ?? []);
  if (!keys.length) return [];
  const w = subs ?? {};
  const under = (v) => Object.entries(w).filter(([id, x]) => virtueOfSub(id) === v && x > 0);
  const vw = keys.map((v) => under(v).reduce((a, [, x]) => a + x, 0));
  const xps = vw.every((x) => x > 0) ? apportion(total, vw) : apportion(total, keys.map(() => 1));
  return keys.map((stat, i) => {
    const mine = under(stat);
    if (!mine.length) return { stat, xp: xps[i], subs: null };
    const cut = apportion(xps[i], mine.map(([, x]) => x));
    return { stat, xp: xps[i], subs: Object.fromEntries(mine.map(([id], j) => [id, cut[j]])) };
  });
}

// "Agility 70% · Speed 30%" — a naming's substats as words (weights as shares of the whole)
export function subsWords(subs) {
  const e = Object.entries(subs ?? {});
  const sum = e.reduce((a, [, w]) => a + w, 0) || 1;
  if (e.length === 1) return subName(e[0][0]);
  const same = e.every(([, w]) => w === e[0][1]);
  return e.map(([id, w]) => (same ? subName(id) : `${subName(id)} ${Math.round((100 * w) / sum)}%`)).join(' · ');
}

// ---------- what a level does ----------

const above = (level) => Math.max(0, (Number(level) || 1) - 1);
const upTo = (per, max, level) => Math.min(max, per * above(level));
const steps = (every, max, level) => Math.min(max, Math.floor(above(level) / every));
const reached = (list, level) => list.filter((at) => (Number(level) || 1) >= at).length;
const pct = (x) => `${Math.round(x * 1000) / 10}%`;

// Everything the levels do, as numbers the game reads. `levels` holds a level
// for each substat id and each virtue key (absent = 1). At level 1 everything
// is as the game was before the substats: no number moves until one is won.
export function perksFor(levels = {}) {
  const L = (k) => levels[k] ?? 1;
  const S = C;
  return {
    pace: 1 + upTo(S.speed.pace, S.speed.max, L('speed')),
    quick: 1 + upTo(S.agility.quick, S.agility.max, L('agility')),
    damage: steps(S.strength.every, S.strength.max, L('strength')),
    hp: upTo(S.ath.hp, S.ath.maxHp, L('ath')), // max health more (Athleticism's own level)
    stamina: upTo(S.ath.stamina, S.ath.maxStamina, L('ath')), // the stamina cap more
    read: upTo(S.strategy.read, S.strategy.maxRead, L('strategy')), // the chance a rat's bite is read and stepped aside
    ratHealth: L('strategy') >= S.strategy.healthAt,
    rollBlow: reached(S.strategy.rollBlowAt, L('strategy')),
    rollWindow: S.strategy.rollWindow,
    drain: 1 - upTo(S.discipline.drain, S.discipline.maxDrain, L('discipline')),
    combo: upTo(S.discipline.combo, S.discipline.maxCombo, L('discipline')),
    work: 1 + upTo(S.discipline.work, S.discipline.maxWork, L('discipline')),
    priceCut: upTo(S.thrift.price, S.thrift.maxPrice, L('thrift')),
    larder: steps(S.thrift.larderEvery, S.thrift.maxLarder, L('thrift')),
    allNews: L('lore') >= S.lore.newsAt,
    craft: { bake: L('craft') >= S.craft.bake, salve: L('craft') >= S.craft.salve, mend: L('craft') >= S.craft.mend },
    regen: 1 + upTo(S.clarity.regen, S.clarity.maxRegen, L('clarity')),
    sight: upTo(S.clarity.sight, S.clarity.maxSight, L('clarity')),
    glint: L('clarity') >= S.clarity.glintAt,
    wares: reached(S.charisma.wareAt, L('charisma')),
    helpRidges: steps(S.leadership.every, S.leadership.max, L('leadership')),
    wage: upTo(S.enterprise.wage, S.enterprise.maxWage, L('enterprise')),
    harvest: upTo(S.enterprise.harvest, S.enterprise.maxHarvest, L('enterprise')),
    tail: steps(S.enterprise.tailEvery, S.enterprise.maxTail, L('enterprise')),
  };
}

// What a daily deed done ON TIME (by the end of its hour on the calendar) pays
// over its reward — the virtues' own levels: Intelligence's for any deed, its XP
// to the deed's first-named virtue; Wisdom's and Influence's for a deed that
// trains them. { coins, parts: [{ from, stat, coins, xp }] } — each part's XP
// goes to its stat's substat the deed weighs most (state.js), and so to the virtue.
export function onTimeReward(virtues = []) {
  const keys = [].concat(virtues ?? []).filter((k) => VIRTUE_KEYS.includes(k));
  if (!keys.length) return { coins: 0, parts: [] };
  const parts = [];
  const add = (from, stat) => {
    const o = C[from]?.onTime;
    if (o) parts.push({ from, stat, coins: o.coins, xp: o.xp });
  };
  add('int', keys[0]);
  for (const k of ['wis', 'inf']) if (keys.includes(k)) add(k, k);
  return { coins: parts.reduce((a, x) => a + x.coins, 0), parts };
}

// a price at the peddler's, Thrift's cut taken (never under a coin)
export function priceWith(price, priceCut) {
  return Math.max(1, Math.round(price * (1 - priceCut)));
}

// the levels a "steps" rule pays at, in words: "4, 7, 10 …"
const atLevels = (every, max) => {
  const at = Array.from({ length: Math.min(max, 3) }, (_, i) => 1 + every * (i + 1));
  return `${at.join(', ')}${max > 3 ? ' …' : ''}`;
};

// What a substat (or a virtue's own level) does — `rule`, the whole of it with
// its numbers (the Charter, the Tome); `now`, what it does at `level` (the Tome).
// Every number is read from config.js as it is shown.
export function describe(id, level = 1) {
  const S = C;
  const p = perksFor({ [id]: level });
  switch (id) {
    case 'speed':
      return { rule: `You walk and sprint ${pct(S.speed.pace)} faster a level (up to ${pct(S.speed.max)}).`, now: p.pace > 1 ? `${pct(p.pace - 1)} faster on your feet` : 'no faster yet' };
    case 'agility':
      return { rule: `You get up to speed, stop and change direction ${pct(S.agility.quick)} quicker a level (up to ${pct(S.agility.max)}).`, now: p.quick > 1 ? `${pct(p.quick - 1)} quicker to start, stop and turn` : 'no quicker yet' };
    case 'strength':
      return { rule: `+1 damage to every blow at Strength ${atLevels(S.strength.every, S.strength.max)} (up to +${S.strength.max}).`, now: p.damage ? `+${p.damage} damage a blow` : `no extra damage yet (+1 at level ${1 + S.strength.every})` };
    case 'strategy':
      return {
        rule: `You read a rat's bite and step aside ${pct(S.strategy.read)} of the time a level (up to ${pct(S.strategy.maxRead)}). From Strategy ${S.strategy.healthAt} a rat's health shows as you strike it; from ${S.strategy.rollBlowAt[0]} a blow struck straight out of a roll does +1 damage (+2 from ${S.strategy.rollBlowAt[1]}).`,
        now: [p.read ? `${pct(p.read)} of bites read` : 'no bites read yet', p.ratHealth && "rats' health shown", p.rollBlow && `+${p.rollBlow} damage out of a roll`].filter(Boolean).join(' · '),
      };
    case 'discipline':
      return {
        rule: `Walking and running cost ${pct(S.discipline.drain)} less stamina a level (up to ${pct(S.discipline.maxDrain)} less); your blows chain over a pause ${S.discipline.combo}s longer a level (up to ${S.discipline.maxCombo}s); you work the miller's strip ${pct(S.discipline.work)} faster a level (up to ${pct(S.discipline.maxWork)}).`,
        now: p.drain < 1 ? `${pct(1 - p.drain)} less stamina on your feet · blows chain ${Math.round(p.combo * 100) / 100}s longer · fields ${pct(p.work - 1)} faster` : 'no change yet',
      };
    case 'thrift':
      return {
        rule: `The peddler's prices are ${pct(S.thrift.price)} lower a level (up to ${pct(S.thrift.maxPrice)}), and your larder holds a loaf more at Thrift ${atLevels(S.thrift.larderEvery, S.thrift.maxLarder)} (up to ${S.thrift.maxLarder} more). The Treasury is real money and never changes.`,
        now: [p.priceCut ? `prices ${pct(p.priceCut)} lower` : 'full prices yet', p.larder && `room for ${p.larder} more loa${p.larder > 1 ? 'ves' : 'f'}`].filter(Boolean).join(' · '),
      };
    case 'lore':
      return { rule: `From Lore ${S.lore.newsAt} the neighbors tell you all the news they have, not a piece a day.`, now: p.allNews ? 'you hear all the news' : `a piece of news a day (all of it at level ${S.lore.newsAt})` };
    case 'craft':
      return {
        rule: `The neighbors teach you their trades, each once a day: bake a loaf with Lettice the baker at Craft ${S.craft.bake}, mix a healing salve with Sibyl the herb-wife at ${S.craft.salve}, mend your weapon with Adam the wright at ${S.craft.mend} (+1 damage for the rest of the day).`,
        now: [p.craft.bake && 'baking', p.craft.salve && 'salves', p.craft.mend && 'mending'].filter(Boolean).join(' · ') || `nothing taught yet (baking at level ${S.craft.bake})`,
      };
    case 'clarity':
      return {
        rule: `Your health comes back ${pct(S.clarity.regen)} faster a level (up to ${pct(S.clarity.maxRegen)} faster), and the night is ${pct(S.clarity.sight)} less dark to you a level (up to ${pct(S.clarity.maxSight)}). From Clarity ${S.clarity.glintAt} a dropped coin glints somewhere in the village once a day.`,
        now: p.regen > 1 ? `health back ${pct(p.regen - 1)} faster · nights ${pct(p.sight)} less dark${p.glint ? ' · you spot dropped coins' : ''}` : 'no change yet',
      };
    case 'charisma':
      return {
        rule: `The peddler takes to you: she brings a ware more for you — one she isn't carrying today — at Charisma ${S.charisma.wareAt.join(', and another at ')}.`,
        now: p.wares ? `${p.wares} ware${p.wares > 1 ? 's' : ''} set aside for you each day` : `nothing set aside yet (one at level ${S.charisma.wareAt[0]})`,
      };
    case 'leadership':
      return {
        rule: `A neighbor works a ridge of the day's field job for you before you get there at Leadership ${atLevels(S.leadership.every, S.leadership.max)} (up to ${S.leadership.max} ridges).`,
        now: p.helpRidges ? `${p.helpRidges} ridge${p.helpRidges > 1 ? 's' : ''} worked for you a day` : `no help yet (a ridge at level ${1 + S.leadership.every})`,
      };
    case 'enterprise':
      return {
        rule: `The miller pays you +${S.enterprise.wage} coin a day's field work a level (up to +${S.enterprise.maxWage}), +${S.enterprise.harvest} at harvest a level (up to +${S.enterprise.maxHarvest}), and +1 a rat's tail at Enterprise ${atLevels(S.enterprise.tailEvery, S.enterprise.maxTail)} (up to +${S.enterprise.maxTail}).`,
        now: p.wage ? `+${p.wage} a day's wage · +${p.harvest} at harvest${p.tail ? ` · +${p.tail} a tail` : ''}` : 'no extra pay yet',
      };
    case 'ath':
      return {
        rule: `Every Athleticism level: +${S.ath.hp} max health (up to +${S.ath.maxHp}) and +${S.ath.stamina} stamina a day (up to +${S.ath.maxStamina}).`,
        now: p.hp || p.stamina ? `+${p.hp} max health · +${p.stamina} stamina` : 'no change yet',
      };
    case 'int':
      return {
        rule: `Any deed on the Quest Board marked done by the end of its hour pays +${S.int.onTime.coins} coins and +${S.int.onTime.xp} XP more for being on time — the XP to its substat, and so to its virtue.`,
        now: `+${S.int.onTime.coins} coins and +${S.int.onTime.xp} XP for a deed done on time`,
      };
    case 'wis':
    case 'inf': {
      const o = S[id].onTime;
      const n = { wis: 'Wisdom', inf: 'Influence' }[id];
      return {
        rule: `${id === 'inf' ? 'An' : 'A'} ${n} deed marked done by the end of its hour pays +${o.coins} coin and +${o.xp} ${n} XP more, on top of Intelligence's on-time pay.`,
        now: `+${o.coins} coin and +${o.xp} XP for ${id === 'inf' ? 'an' : 'a'} ${n} deed done on time`,
      };
    }
    default:
      return { rule: '', now: '' };
  }
}
