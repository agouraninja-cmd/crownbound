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
//       exactly it. A simple fraction is a number ("3/4"), and so is a mixed
//       one ("1 1/2", "2-3/4", "1½" — not 11/2), and the unit typed
//       after the number is taken off first ("12.4 mL", "1000 dollars"); or
//     · a number equal to one of `accept` that is itself a number.
//   A string answer is right letter for letter and no other way (it is a
//   string because it must be exact: a formula, a word, '0101').
//
// A TRANSLATION — rightTranslation(typed, translate)
//   Compared with each of `accept` as plainSentence() reads them: without
//   case, sentence marks (. , ! ? ¿ ¡ ; : … and quotes), doubled spaces or the
//   marks no one sees (a right-to-left mark, a zero-width joiner) —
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

// A mixed number as a recipe or a ruler writes it — "1 1/2", "2-3/4", "1½", "¾" — put
// as the one number it is, before the spaces are taken out (which would read "1 1/2" as 11/2)
const VULGAR = /(\d*)\s*([\u00BC-\u00BE\u2150-\u215E])/g;
const MIXED = /^(\s*[+\-\u2212]?\s*\$?\s*)(\d+)(?:\s+|\s*-\s*)(\d+)\s*\/\s*(\d+)/;
function unmixed(text) {
  return String(text ?? '')
    .replace(VULGAR, (all, whole, f) => {
      const [n, d] = f.normalize('NFKC').split('\u2044').map(Number);
      return d ? String(Number(whole || 0) + n / d) : all;
    })
    .replace(MIXED, (all, lead, whole, n, d) => (Number(d) ? `${lead}${Number(whole) + Number(n) / Number(d)}` : all));
}

export function rightAnswer(typed, solve) {
  const mine = plainAnswer(typed);
  if (!mine) return false;
  const spellings = [solve.answer, ...(solve.accept ?? [])].map(plainAnswer);
  if (spellings.includes(mine)) return true;
  if (typeof solve.answer !== 'number') return false;
  const n = numberOf(withoutUnit(plainAnswer(unmixed(typed)), solve.unit));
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
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '') // the marks no one sees: a direction, a joiner (a phone's keyboard may put them in)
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

// ---------- a phrase said aloud ----------
//
// heardClose(heard, text) — what the browser's speech recognition made of his
// words, against the phrase he was asked to say. Read as a translation is
// (plainSentence: no case, sentence marks or accents — and, in a script
// written without spaces, no spaces either), it passes when it is the phrase,
// holds the phrase whole, or is close to it: at least three quarters of its
// letters the same, by the edit distance. A recognizer mishears a learner's
// accent, and the point is that he said it, not that a machine was sure.

// how many single letters must change to turn a into b (Levenshtein)
export function editDistance(a, b) {
  const s = [...String(a)];
  const t = [...String(b)];
  let prev = Array.from({ length: t.length + 1 }, (_, j) => j);
  for (let i = 1; i <= s.length; i++) {
    const cur = [i];
    for (let j = 1; j <= t.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[t.length];
}

export const CLOSE_ENOUGH = 0.75;

export function heardClose(heard, text) {
  const spaced = !otherScript(text) || /[\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Hangul}\p{Script=Hebrew}\p{Script=Greek}]/u.test(text);
  const read = (s) => {
    const plain = plainSentence(s, true);
    return spaced ? plain : plain.replace(/\s+/g, '');
  };
  const mine = read(heard);
  const want = read(text);
  if (!mine || !want) return false;
  if (mine === want || (` ${mine} `).includes(` ${want} `) || (!spaced && mine.includes(want))) return true;
  const longest = Math.max([...mine].length, [...want].length);
  return 1 - editDistance(mine, want) / longest >= CLOSE_ENOUGH;
}
