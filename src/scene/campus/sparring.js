import { CONFIG } from '../../state/config.js';

// Exhibition bouts break a magical ward. Each row of cues lasts one bout.
// The player's actual health, stamina and training are separate.
const mirror = 'mirror';
export const BOUTS = [
  {
    id: 'duel', name: 'Firefly Duel', prize: 'cudgel', drop: 'drape',
    rule: 'Beat Nell in four turns. Save a ward for her flare.',
    rivals: [{ name: 'Nell', woman: true, color: 0xee7844, strength: 7 }],
    cues: [0, 4, 2, 3],
  },
  {
    id: 'glass', name: 'Mirror Match', prize: 'quarterstaff', drop: 'night',
    rule: 'Otis reflects ordinary sparks with a mirror. A nova goes straight through.',
    rivals: [{ name: 'Otis', woman: false, color: 0xab89ff, strength: 12 }],
    cues: [2, 4, mirror, 2, 4, mirror],
  },
  {
    id: 'relay', name: 'The Twin Relay', prize: 'sword', drop: 'harvest',
    rule: 'Face the twins in succession. Keep your light and focus between rivals.',
    rivals: [
      { name: 'Moss', woman: false, color: 0x9adc83, strength: 7 },
      { name: 'Fern', woman: true, color: 0x65e2be, strength: 7 },
    ],
    cues: [4, 0, 3, 0, 5, 3, 5],
  },
  {
    id: 'crown', name: 'The Crown Cup', prize: 'mace', drop: 'hall',
    rule: 'The reigning champion can reflect sparks. Break her ward before the final bell.',
    rivals: [{ name: 'Juno', woman: true, color: 0xffc466, strength: 16 }],
    cues: [5, 2, 4, mirror, 0, 5, 4, mirror, 5],
  },
];

export const SPELLS = [
  { id: 'spark', label: 'Spark', hint: '2 damage · +1 focus', anim: 'palm' },
  { id: 'ward', label: 'Ward', hint: 'Block · +1 focus if hit', anim: 'raise' },
  { id: 'nova', label: 'Nova', hint: '5 damage · costs 2', anim: 'shove' },
];
export const LIGHT = 6;

export function startBout(bout) {
  return { turn: 0, light: LIGHT, focus: 0, rival: 0, strength: bout.rivals[0].strength, result: null };
}

export function intent(bout, state) {
  const cue = bout.cues[state.turn];
  if (cue === mirror) return 'Mirror reflects your spark for 2 damage';
  return cue ? 'Incoming flare · ' + cue + ' damage' : 'Resting this turn';
}

export function playTurn(bout, state, spell) {
  if (state.result || !SPELLS.some(s => s.id === spell) || (spell === 'nova' && state.focus < 2)) return null;
  const next = { ...state, turn: state.turn + 1 };
  const cue = bout.cues[state.turn];
  const reflected = cue === mirror && spell === 'spark';
  const hit = spell === 'nova' ? 5 : spell === 'spark' && !reflected ? 2 : 0;
  next.strength = Math.max(0, next.strength - hit);
  const incoming = !next.strength ? 0 : cue === mirror ? (reflected ? 2 : 0) : cue;
  if (spell !== 'ward') next.light = Math.max(0, next.light - incoming);
  const gain = spell === 'nova' ? -2 : spell === 'spark' || incoming ? 1 : 0;
  next.focus = Math.min(2, state.focus + gain);
  if (!next.strength) {
    if (state.rival === bout.rivals.length - 1) next.result = 'win';
    else next.strength = bout.rivals[++next.rival].strength;
  }
  if (!next.result && (!next.light || next.turn >= bout.cues.length)) next.result = 'loss';
  return { next, incoming, reflected, hit };
}

export const itemFor = bout => CONFIG.shop.items.find(item => item.id === bout.prize);
const rank = title => CONFIG.ranks.findIndex(r => r.title === title);

// Higher rank prizes are earned now and collected on a later visit. Neither a
// rematch nor an older save that already contains the item grants a duplicate.
export function collectPrizes(state) {
  const delivered = [];
  for (const bout of BOUTS) {
    if (!state.studentCenter?.wins?.includes(bout.id) || state.shop.owned.includes(bout.prize)) continue;
    const item = itemFor(bout);
    if (item.minRank && rank(state.rank) < rank(item.minRank)) continue;
    state.shop.owned.push(item.id);
    delivered.push(item.name);
  }
  return delivered;
}
