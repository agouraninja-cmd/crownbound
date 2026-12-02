// The writing desk's judgment (the English slate, writer.js): a piece of his
// writing read against an exercise's tests — words, sentences, paragraphs
// counted, and patterns looked for or looked out for. Words only, no DOM: it
// loads in plain node, so scripts/lessons-check.mjs judges every 'write'
// exercise with this very file (its solution must pass, its starter must not).
//
//   judgeWriting(text, tests) → { counts: { words, sentences, paragraphs }, results: [{ name, pass, why }] }
//       why: a short plain reason a test does not pass yet ('' when it does)
//   countWriting(text) → { words, sentences, paragraphs }
//   writeTestProblems(test) → ['…', …]   what is wrong with a test's shape ([] when nothing)
//   WRITE_TESTS                          the six kinds of test
//
// THE TESTS (each has a `name`, the line shown beside its tick):
//   { name, words: [min, max] }          word count; either bound may be null
//   { name, sentences: [min, max] }
//   { name, paragraphs: [min, max] }
//   { name, uses: 'regex source', flags?: 'i' }         the text must match
//   { name, lacks: 'regex source', flags?: 'i' }        the text must NOT match
//   { name, count: 'regex source', min?, max?, flags? } how many matches (the 'g' flag is added)
//
// The counting is exactly this (the lesson writers built their tests on it —
// change it and every English exercise must be checked again):
//   words      = text.trim().split(/\s+/).filter(Boolean).length
//   sentences  = text.trim().split(SENTENCE_END).filter((s) => /[A-Za-z]/.test(s)).length
//                SENTENCE_END: a . ! or ? (and any closing quote or bracket) then a space — but not
//                the dot of a title before a name (Mr. Ms. Mrs. Dr. Prof. St. Jr. Sr.) or of e.g. / i.e. / vs.
//   paragraphs = text.trim().split(/\n\s*\n/).filter((p) => p.trim()).length
//   uses       = new RegExp(src, flags ?? '').test(text)
//   lacks      = !new RegExp(src, flags ?? '').test(text)
//   count      = (text.match(new RegExp(src, (flags ?? '') + 'g')) ?? []).length, within [min ?? 0, max ?? Infinity]

// a sentence ends at . ! or ? (with any closing quote or bracket after it) and a space — but not at
// the dot of a title before a name, "Ms. Reyes", or of e.g. / i.e. / vs.
const SENTENCE_END = /(?<=[.!?]['"”’)\]]*)(?<!\b(?:Mr|Mrs|Ms|Dr|Prof|St|Jr|Sr|vs|e\.g|i\.e)\.)\s+/;

export const WRITE_TESTS = ['words', 'sentences', 'paragraphs', 'uses', 'lacks', 'count'];
const RANGES = ['words', 'sentences', 'paragraphs'];
const UNIT = { words: ['word', 'words'], sentences: ['sentence', 'sentences'], paragraphs: ['paragraph', 'paragraphs'] };

export function countWriting(text) {
  const t = String(text ?? '').trim();
  return {
    words: t.split(/\s+/).filter(Boolean).length,
    sentences: t.split(SENTENCE_END).filter((s) => /[A-Za-z]/.test(s)).length,
    paragraphs: t.split(/\n\s*\n/).filter((p) => p.trim()).length,
  };
}

const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;

// "aim for 80 to 120" · "aim for at least 3" · "aim for 120 or fewer" · "aim for exactly 1"
function aim(min, max) {
  const lo = min ?? null;
  const hi = max ?? null;
  if (hi === 0) return 'aim for none';
  if (lo !== null && hi !== null) return lo === hi ? `aim for exactly ${lo}` : `aim for ${lo} to ${hi}`;
  if (lo !== null) return `aim for at least ${lo}`;
  if (hi !== null) return `aim for ${hi} or fewer`;
  return '';
}

// a match quoted back to him, short
const quote = (s) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return `“${t.length > 40 ? t.slice(0, 39) + '…' : t}”`;
};

function judgeOne(t, text, counts) {
  const name = String(t?.name ?? '');
  try {
    for (const k of RANGES) {
      if (t[k] === undefined) continue;
      const [min = null, max = null] = Array.isArray(t[k]) ? t[k] : [];
      const n = counts[k];
      const pass = (min === null || n >= min) && (max === null || n <= max);
      return { name, pass, why: pass ? '' : `${plural(n, UNIT[k])} — ${aim(min, max)}` };
    }
    if (t.uses !== undefined) {
      const pass = new RegExp(t.uses, t.flags ?? '').test(text);
      return { name, pass, why: pass ? '' : 'Not in your writing yet.' };
    }
    if (t.lacks !== undefined) {
      const m = new RegExp(t.lacks, t.flags ?? '').exec(text);
      return { name, pass: !m, why: m ? `Still there: ${quote(m[0])}` : '' };
    }
    if (t.count !== undefined) {
      const found = text.match(new RegExp(t.count, (t.flags ?? '') + 'g')) ?? [];
      const n = found.length;
      const min = t.min ?? 0;
      const max = t.max ?? Infinity;
      const pass = n >= min && n <= max;
      if (pass) return { name, pass, why: '' };
      const shown = n > max && n ? ` (${found.slice(0, 2).map(quote).join(', ')}${n > 2 ? ', …' : ''})` : '';
      return { name, pass, why: `${n} found${shown} — ${aim(t.min ?? null, t.max ?? null)}` };
    }
  } catch {
    return { name, pass: false, why: 'This check could not be read.' };
  }
  return { name, pass: false, why: 'A check with nothing to look for.' };
}

export function judgeWriting(text, tests = []) {
  const src = String(text ?? '');
  const counts = countWriting(src);
  return { counts, results: (Array.isArray(tests) ? tests : []).map((t) => judgeOne(t ?? {}, src, counts)) };
}

// What is wrong with a test's shape, for lessons-check (and the bench).
export function writeTestProblems(t) {
  const bad = [];
  if (!t || typeof t !== 'object') return ['a test is not an object'];
  const label = `test "${t.name ?? '?'}"`;
  if (!t.name || typeof t.name !== 'string') bad.push(`${label} has no name`);
  const kinds = WRITE_TESTS.filter((k) => t[k] !== undefined);
  if (kinds.length !== 1) bad.push(`${label} must have exactly one of ${WRITE_TESTS.join('/')} (has ${kinds.join(', ') || 'none'})`);
  const k = kinds[0];
  if (RANGES.includes(k)) {
    const r = t[k];
    const okBound = (v) => v === null || (Number.isInteger(v) && v >= 0);
    if (!Array.isArray(r) || r.length !== 2 || !okBound(r[0]) || !okBound(r[1])) bad.push(`${label}: ${k} must be [min, max] — whole numbers, either may be null`);
    else if (r[0] === null && r[1] === null) bad.push(`${label}: ${k} has no bound at all`);
    else if (r[0] !== null && r[1] !== null && r[0] > r[1]) bad.push(`${label}: ${k}'s min is over its max`);
  }
  if (['uses', 'lacks', 'count'].includes(k)) {
    if (typeof t[k] !== 'string' || !t[k]) bad.push(`${label}: ${k} must be a regex source string`);
    if (t.flags !== undefined && (typeof t.flags !== 'string' || /g/.test(t.flags))) bad.push(`${label}: flags must be a string without g`);
    try {
      new RegExp(t[k], (t.flags ?? '') + (k === 'count' ? 'g' : ''));
    } catch (e) {
      bad.push(`${label} regex: ${e.message}`);
    }
  }
  if (k === 'count') {
    const okN = (v) => v === undefined || (Number.isInteger(v) && v >= 0);
    if (!okN(t.min) || !okN(t.max)) bad.push(`${label}: count's min and max must be whole numbers`);
    if (t.min === undefined && t.max === undefined) bad.push(`${label}: count needs a min or a max`);
    if (t.min !== undefined && t.max !== undefined && t.min > t.max) bad.push(`${label}: count's min is over its max`);
  } else if (t.min !== undefined || t.max !== undefined) bad.push(`${label}: min and max belong to a count test`);
  if (t.flags !== undefined && !['uses', 'lacks', 'count'].includes(k)) bad.push(`${label}: flags belong to uses, lacks or count`);
  return bad;
}
