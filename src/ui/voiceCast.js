import { performanceFor, styles } from './expression.js';

// VCTK speaker numbers, grouped by the corpus metadata. The main cast each
// have their own timbre. Pace and the pause between thoughts are independent.
const leads = {
  //                         speaker, duration scale, pause (ms)
  flaxwife:                 [233, 1.04, 180], // Mabel, warm and curious
  clerkwife:                [225, 1.07, 240], // Agnes, matter of fact
  farmer:                   [227, 1.08, 310], // Roger takes his time
  weaver:                   [244, 1.03, 155], // Isabel, quick and playful
  chandler:                 [264, 1.06, 220],
  'sir warin':              [256, 1.00, 275], // short, deliberate instructions
  'dame idonea':            [262, 1.01, 230],
  'master gervase':         [281, 1.04, 205],
  'lady basilia':           [238, 0.96, 195],
  'elder oswin':            [245, 1.09, 355],
  miller:                   [260, 1.06, 180],
  hugh:                     [232, 1.08, 160],
  librarian:                [274, 1.04, 290],
  counselor:                [268, 1.00, 210],
  reeve: [243], alewife: [266], potter: [259], wright: [246], turfhut: [287],
  wellhouse: [249], newhouse: [279], goosewife: [236], oxhouse: [263],
  cruckhouse: [230], dairy: [253], cottar: [234], beekeeper: [241],
  shepherd: [285], carter: [258], widow: [229], ovenwife: [283],
  swineherd: [270], hayward: [292], collier: [254], woodward: [304],
};

const pools = {
  f: [225,228,229,230,231,233,234,236,238,239,240,244,248,249,250,253,257,261,262,264,265,266,267,268,269,276,277,282,283,288,293,294,295,297,299,300,301,303,305,306,307,308,310,312,313,314,317,318,323,329,330,333,335,336,339,340,341,343,351,361,362],
  m: [226,227,232,237,241,243,245,246,247,251,252,254,255,256,258,259,260,263,270,271,272,273,274,275,278,279,281,284,285,286,287,292,298,302,304,311,316,326,334,345,347,360,363,364,374,376],
};

export function hash(s) {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function characterVoice({ key, sex, age }) {
  const h = hash(key);
  const pool = pools[sex];
  const [lead, pace, pause] = Object.hasOwn(leads, key) ? leads[key] : [];
  const child = age === 'child';
  const index = h % pool.length;
  const a = lead ?? (child ? (sex === 'f' ? 310 : 255) : pool[index]);
  // Mix the actual speaker vectors before synthesis. The blend is stable
  // across devices and independent of which other people were heard first.
  const b = lead || child ? a : pool[(index + 1 + ((h >>> 8) % (pool.length - 1))) % pool.length];
  return {
    a, b, mix: a === b ? 0 : 0.26 + (h >>> 16) / 400000,
    pace: pace ?? (age === 'old' ? 1.09 : age === 'young' ? 0.99 : 1.04) + ((h >>> 10) % 91 - 45) / 1000,
    pause: pause ?? (age === 'old' ? 260 : 160) + h % 100,
    pitch: child ? 1.12 : age === 'old' ? 0.97 : 1,
  };
}

// Keep a thought together. Split long answers at natural boundaries so
// playback can start while the worker reads ahead. Keep decimals and titles.
export function phrases(words) {
  const sentences = words.replace(/(^|\s)…(?=\w)/g, '$1').replace(/[‘’]/g, "'").replace(/\bDr\./g, 'Doctor').replace(/\bMr\./g, 'Mister')
    .replace(/\bMrs\./g, 'Missus').replace(/\bProf\./g, 'Professor')
    .replace(/([!?.])\s*,/g, '$1').replace(/\.{3}/g, '…')
    .split(/(?<=[.!?…])\s+/);
  const parts = [];
  for (let s of sentences) {
    while (s.length > 135) {
      const head = s.slice(0, 135);
      let cut = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': ')) + 1;
      if (cut < 50) cut = head.lastIndexOf(' ');
      if (cut < 1) cut = head.length;
      parts.push(s.slice(0, cut));
      s = s.slice(cut).trimStart();
    }
    if (s) parts.push(s);
  }
  return parts;
}

// Plan the mood before joining short thoughts. The model can carry the
// speaker's inflection across a turn, but a change of feeling needs a new take.
export function readingFor(words, direction, aside) {
  const reading = [];
  for (const part of performanceFor(phrases(words), direction, aside)) {
    const last = reading.at(-1);
    // Let an exclamation land. Running it into the next phrase can swallow
    // the first syllable of the reply.
    if (last?.emotion === part.emotion && /[.?]$/.test(last.text) &&
        last.text.length + part.text.length < 80 && !/[.!?] /.test(last.text)) {
      last.text += ' ' + part.text;
    } else reading.push(part);
  }
  return reading;
}

export function delivery(voice, phrase, emotion = 'neutral') {
  const style = styles[emotion];
  const question = phrase.endsWith('?');
  const emphatic = phrase.endsWith('!');
  const trailing = phrase.endsWith('…');
  const scale = emphatic ? 0.99 : trailing ? 1.08 : question ? 1.02 : 1;
  const beat = (hash(phrase) % 101 - 50) / 50;
  const pause = trailing ? 430 : /[,;:]$/.test(phrase) ? 95 : voice.pause + (question ? 45 : 0);
  return {
    pace: voice.pace * scale * style.length * (1 + 0.026 * beat),
    pause: pause * style.gap * (1 - 0.16 * beat),
    noise: style.noise,
    variation: question || emphatic ? 0.67 : 0.53,
  };
}

// A directed reading must never pick up a cached take with a different mood.
export function greetingId(key, words, parts) {
  const moods = parts.some(p => p.emotion !== 'neutral') ? '|' + parts.map(p => p.emotion).join(',') : '';
  return hash('v2|' + key + '|' + words + moods).toString(16);
}
