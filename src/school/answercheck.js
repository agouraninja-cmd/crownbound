// The judge of a typed answer: a problem's (a lesson's `solve` step) and a
// translation's (its `translate` step). Words only, no DOM — it loads in plain
// node, so scripts/lessons-check.mjs proves every lesson's own answers with
// the very file the classroom judges him by (as writecheck.js is to the
// writing desk). The steps' shapes are written at the top of
// ./lessons/index.js; the rules are these.
//
// A PROBLEM — rightAnswer(typed, solve)
//   What he types is read without case, spaces, commas, $ and % ("$1,000" is
//   1000). It is right when it is
//     · the answer, or one of `accept`, spelled so; or, for a NUMBER answer,
//     · a number within `tolerance` of it. With no tolerance given: within
//       half a percent of the answer — but a whole number under 1000 must be
//       exactly it. A simple fraction is a number ("3/4"), and the unit typed
//       after the number is taken off first ("12.4 mL", "1000 dollars"); or
//     · a number equal to one of `accept` that is itself a number.
//   A string answer is right letter for letter and no other way (it is a
//   string because it must be exact: a formula, a word, '0101').
//
// A TRANSLATION — rightTranslation(typed, translate)
//   Compared with each of `accept` as plainSentence() reads them: without
//   case, sentence marks (. , ! ? ¿ ¡ ; : … and quotes) or doubled spaces —
//   and, unless `lenient: false`, without accents (Latin letters' marks, and
//   the vowel points of Arabic and Hebrew) and with the letters a keyboard
//   may lack written out (ß as ss, œ as oe, æ as ae, ё as е). Where `accept`
//   holds a spelling in another script (kana, hanzi, Devanagari, Arabic,
//   Cyrillic, hangul …), its Latin spellings are romanizations, and those are
//   written many ways: there spaces, hyphens and apostrophes do not count
//   either ("kon'nichiwa", "kon-nichi-wa").

// ---------- a problem ----------

// what he typed, as it is compared: case, spaces, commas, $ and % do not count
export const plainAnswer = (text) =>
  String(text ?? '')
    .normalize('NFKC')
    .replace(/−/g, '-') // a typeset minus
    .toLowerCase()
    .replace(/[\s,$%]/g, '');

// a typed number — 1000 · 1000.50 · .5 · -3 · 1e3 · 3/4 — or null for anything else
export function numberOf(plain) {
  if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(plain)) return Number(plain);
  const fraction = /^([+-]?\d+)\/(\d+)$/.exec(plain);
  return fraction && Number(fraction[2]) !== 0 ? Number(fraction[1]) / Number(fraction[2]) : null;
}

// how far from the answer a typed number may be and still be right
export function toleranceOf(solve) {
  if (typeof solve.tolerance === 'number') return Math.abs(solve.tolerance);
  const size = Math.abs(solve.answer);
  return Number.isInteger(solve.answer) && size < 1000 ? 0 : size * 0.005;
}

// the unit typed after a number ("12.4 mL", "1000 dollars", "1 dollar") taken off
function withoutUnit(plain, unit) {
  const u = plainAnswer(unit);
  if (!u) return plain;
  for (const tail of [`${u}s`, u, u.replace(/s$/, '')]) {
    if (tail && plain.length > tail.length && plain.endsWith(tail)) return plain.slice(0, -tail.length);
  }
  return plain;
}

export function rightAnswer(typed, solve) {
  const mine = plainAnswer(typed);
  if (!mine) return false;
  const spellings = [solve.answer, ...(solve.accept ?? [])].map(plainAnswer);
  if (spellings.includes(mine)) return true;
  if (typeof solve.answer !== 'number') return false;
  const n = numberOf(withoutUnit(mine, solve.unit));
  if (n === null) return false;
  // (a hair's allowance: 3.1557 must not miss 3.14 ± 0.0157 by the arithmetic's own error)
  if (Math.abs(n - solve.answer) <= toleranceOf(solve) + 1e-9 * Math.max(1, Math.abs(solve.answer))) return true;
  return spellings.some((s) => numberOf(s) === n);
}

// ---------- a translation ----------

const SENTENCE_MARKS = /[.,!?;:¿¡…。、！？؟،।"“”„«»()]/g;
// the vowel points and marks a learner leaves out — Arabic's (U+064B–065F, the
// dagger alif U+0670, and the tatweel that only stretches a word, U+0640) and
// Hebrew's (U+0591–05C7, less its own punctuation) — written by their numbers
const POINTS = /[\u064B-\u065F\u0670\u0640\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;

// a sentence as it is compared: no case, sentence marks or doubled spaces — and, lenient, no accents
export function plainSentence(text, lenient = true) {
  let s = String(text ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'") // one apostrophe, however it was typed
    .replace(SENTENCE_MARKS, ' ');
  if (lenient) {
    // (only a Latin letter's marks are dropped: taken off kana or Devanagari they would change the word)
    s = s.normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').replace(POINTS, '').normalize('NFC');
    // and the letters his keyboard may not have, as they are written without them
    s = s.replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ё/g, 'е');
  }
  return s.replace(/\s+/g, ' ').trim();
}

// is any of it written in a script other than the Latin one? (digits, spaces and marks belong to none)
export const otherScript = (text) => /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(String(text ?? ''));

export function rightTranslation(typed, translate) {
  const lenient = translate.lenient !== false;
  const accept = translate.accept ?? [];
  const romanized = accept.some(otherScript);
  const read = (s) => {
    const plain = plainSentence(s, lenient);
    return romanized ? plain.replace(/[\s'-]/g, '') : plain;
  };
  const mine = read(typed);
  return !!mine && accept.some((a) => read(a) === mine);
}
