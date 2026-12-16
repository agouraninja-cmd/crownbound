// The folk's voices (2026-12-15, the owner: "make all of the NPCs actually speak instead of you having to read. but
// with subtitles"). Every line said in the speech box (talk.js) is spoken aloud, and the box is its subtitles.
//
// It is the browser's own speech (window.speechSynthesis): free, nothing downloaded, nothing sent to the game's
// server. What it sounds like is the machine's: Edge on Windows has many natural British and Irish voices, Chrome a
// handful, a phone its own. Every speaker is given a voice of their own sex and age from what the machine has, and a
// pitch and a pace set apart from the next by a hash of their name — so Mabel sounds like Mabel on every load, and
// two neighbours given the same voice still differ. Who a speaker IS (a man or a woman, young or old) is told to
// castVoice() by the game as it is built (main.js castTheVoices); a name nobody told of is guessed from its words
// ("Dame", "wife", "Professor …" with a woman's name …) and else taken for a man's.
//
//   castVoice(names, { sex: 'm' | 'f', age: 'child' | 'young' | 'adult' | 'old', pitch?, rate? })
//   speakLine(who, text, { onEnd, tag }) → true if it is being said (false: voices off, no speech here, nothing to say)
//   stopSpeaking(tag?) · speakingNow() → { who, text, ended, endedAt } | null (the line last given, and whether it is over)
//   voicesUsable() — voices switched on and the browser can speak
//   speechVoiceOf(who) — the voice, pitch and rate a speaker is given (for the settings and the suite)
//
// Off under the smoke suite (?smoke=) unless `&voices=1`, and with `?voices=0`: the suite times its lines by the
// writing, and a headless browser has no voices worth waiting on.
import { CONFIG } from '../state/config.js';
import { voicesOn, voiceVolume } from '../state/prefs.js';

const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
const query = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
const barred = query.get('voices') === '0' || (query.has('smoke') && query.get('voices') !== '1');

export const voicesUsable = () => !!synth && !barred && voicesOn();

// ---------- who is who ----------

const cast = new Map(); // a speaker's name, tidied → { key, sex, age, pitch?, rate? }
const tuned = new Map(); // a speaker's key → their entry in CONFIG.speech.cast, found by any of their names
const tidy = (name) => String(name ?? '').trim().toLowerCase().replace(/^the\s+/, '');

export function castVoice(names, profile) {
  for (const n of [].concat(names)) {
    if (!n) continue;
    const k = tidy(n);
    if (!k) continue;
    cast.set(k, { key: profile.key ?? k, sex: profile.sex === 'f' ? 'f' : 'm', age: profile.age ?? 'adult', pitch: profile.pitch, rate: profile.rate });
    const hand = CONFIG.speech.cast?.[String(n).trim()];
    if (hand) tuned.set(profile.key ?? k, hand);
  }
  chosen.clear();
}

// a name nobody told of: its own words say what they can
const WOMANLY = /\b(lady|dame|mistress|mother|wife|goodwife|widow|maid|maiden|girl|daughter|sister|queen|nun|abbess|grandmother|aunt|woman|alewife|dairymaid|herb-wife|goose-wife)\b|wife\b/i;
const CHILDLY = /\b(child|boy|girl|lad|lass|babe|son|daughter)\b/i;
const OLDLY = /\b(old|elder|grand(?:father|mother)|grandma|grandpa)\b/i;
function guess(who) {
  const w = String(who ?? '');
  return { key: tidy(w), sex: WOMANLY.test(w) ? 'f' : 'm', age: CHILDLY.test(w) ? 'child' : OLDLY.test(w) ? 'old' : 'adult' };
}

function profileOf(who) {
  const k = tidy(who);
  const base = cast.get(k) ?? guess(who);
  const hand = CONFIG.speech.cast?.[String(who ?? '').trim()] ?? tuned.get(base.key); // ("A neighbor" is Mabel too)
  return hand ? { ...base, ...hand, key: base.key } : base;
}

// ---------- the machine's voices ----------

// Which voices are a woman's and which a man's: the browsers say nothing of it, so they are known by name.
const FEMALE = /female|woman|zira|hazel|susan|heera|catherine|linda|sonia|libby|abbi|bella|hollie|olivia|emily|natasha|clara|neerja|jenny|aria|michelle|sara|nancy|jane|amber|ashley|cora|elizabeth|monica|ava|emma|molly|leah|luna|samantha|karen|moira|tessa|fiona|kate|serena|martha|allison|victoria|veena|nicky|zoe|stephanie|shelley|sandy|flo|kathy|vicki|agnes|joanna|kendra|kimberly|salli|ivy|amy|aditi|raveena|nicole|olivia|ruth|danielle|maisie|ana\b|ada\b|annette|carly|elsie|freya|joanne|kim\b|tina|grandma|princess/i;
const MALE = /\bmale\b|david|mark|george|ravi|richard|sean|james|ryan|thomas|alfie|elliot|ethan|noah|oliver|connor|william|liam|prabhat|guy|davis|tony|jason|christopher|eric|roger|steffan|andrew|brian|brandon|jacob|kai|mitchell|daniel|arthur|gordon|lee|rishi|alex|tom\b|fred|ralph|albert|bruce|rocky|reed|eddy|aaron|grandpa|junior|matthew|justin|joey|russell|geraint|luke|ollie|darren|duncan|neil|tim\b|ken\b/i;
const CHILD = /maisie|\bana\b|ivy|justin|junior|princess|kevin/i;
const sexOfVoice = (v) => {
  const n = v.name;
  if (/female/i.test(n)) return 'f';
  if (/\bmale\b/i.test(n)) return 'm';
  if (FEMALE.test(n)) return 'f';
  if (MALE.test(n)) return 'm';
  if (/google us english/i.test(n)) return 'f'; // (Chrome's own American voice is a woman's)
  return null;
};
// how good it sounds: the natural (neural) voices first, then the browser's own online ones, then the rest
const tierOf = (v) => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 3 : /google/i.test(v.name) ? 2 : /compact|eloquence/i.test(v.name) ? 0 : 1);
// a village in a green country: the voices of these islands first
const accentOf = (v) => {
  const l = String(v.lang).toLowerCase().replace('_', '-');
  return /^en-(gb|ie)/.test(l) ? 3 : /^en-(au|nz|za)/.test(l) ? 2 : /^en-(us|ca)/.test(l) ? 1 : 0;
};

let pools = null; // { f: [...], m: [...], child: [...] } the voices each speaker is chosen from
const chosen = new Map(); // a speaker's key → { voice, pitch, rate }

function buildPools() {
  const all = synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : [];
  const out = { f: [], m: [], child: [] };
  if (!all.length) return out;
  for (const sex of ['f', 'm']) {
    const mine = all.filter((v) => sexOfVoice(v) === sex && !CHILD.test(v.name));
    if (!mine.length) continue;
    const best = Math.max(...mine.map(tierOf));
    let pool = mine.filter((v) => tierOf(v) === best);
    // too few of the best to tell a village apart: the next sort down as well
    if (pool.length < 3) pool = mine.filter((v) => tierOf(v) >= best - 1);
    // one country's voices if there are three or more of them (a village sounds of one place), else these islands'
    // and their kin's if two or more
    const isles = pool.filter((v) => accentOf(v) >= 3);
    const kin = pool.filter((v) => accentOf(v) >= 2);
    if (isles.length >= 3) pool = isles;
    else if (kin.length >= 2) pool = kin;
    out[sex] = pool.sort((a, b) => accentOf(b) - accentOf(a) || a.name.localeCompare(b.name));
  }
  out.child = all.filter((v) => CHILD.test(v.name) && tierOf(v) >= 1).sort((a, b) => accentOf(b) - accentOf(a) || a.name.localeCompare(b.name));
  if (out.child.some((v) => accentOf(v) >= 3)) out.child = out.child.filter((v) => accentOf(v) >= 3);
  // a machine whose voices could not be told apart: any English voice will do for either
  if (!out.f.length && !out.m.length) out.f = out.m = all;
  else if (!out.f.length) out.f = out.m;
  else if (!out.m.length) out.m = out.f;
  return out;
}

function hash(s) {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function speechVoiceOf(who) {
  if (!synth) return null;
  if (!pools) pools = buildPools();
  const p = profileOf(who);
  const key = `${p.key}|${p.sex}|${p.age}|${p.pitch ?? ''}|${p.rate ?? ''}|${p.pick ?? ''}`;
  if (chosen.has(key)) return chosen.get(key);
  const h = hash(p.key);
  const kid = p.age === 'child' && pools.child.length;
  const pool = kid ? pools.child : pools[p.sex];
  if (!pool?.length) return null;
  const voice = pool[(Number.isInteger(p.pick) ? p.pick : h) % pool.length]; // (`pick`: a voice set by hand, CONFIG.speech.cast)
  const age = CONFIG.speech.ages[p.age] ?? CONFIG.speech.ages.adult;
  const jit = CONFIG.speech.jitter;
  const j1 = ((h >>> 8) % 1000) / 1000 - 0.5; // −½ … ½
  const j2 = ((h >>> 18) % 1000) / 1000 - 0.5;
  const pitch = (p.pitch ?? (kid ? 1.08 : age.pitch)) + j1 * 2 * jit.pitch;
  const rate = (p.rate ?? age.rate) * CONFIG.speech.rate + j2 * 2 * jit.rate;
  const out = { voice, name: voice.name, pitch: Math.min(2, Math.max(0.1, pitch)), rate: Math.min(2, Math.max(0.5, rate)) };
  chosen.set(key, out);
  return out;
}

if (synth) {
  // the voices come late in some browsers (an empty list at first): choose again once they are in
  const again = () => {
    pools = null;
    chosen.clear();
  };
  synth.addEventListener?.('voiceschanged', again);
}

// ---------- a line said ----------

// what is written for the eye and is not to be read aloud
export function spokenText(text) {
  return String(text ?? '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[`*_♪]/g, '')
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

let last = null; // { id, who, text, ended, endedAt, ends: [] }
let serial = 0;
let watchdog = 0;
let pending = 0;

// how a line ended: 'said' (to its end), 'cut' (stopped, or another line given) or 'failed' (the browser would not
// say it: no voice, or speech not yet allowed on this page)
function finish(line, how) {
  if (!line || line.ended) return;
  line.ended = true;
  line.how = how;
  line.endedAt = performance.now();
  if (last === line) clearTimeout(watchdog);
  const ends = line.ends.splice(0);
  for (const f of ends) {
    try {
      f(how);
    } catch (err) {
      console.error(err);
    }
  }
}

// Say `text` in `who`'s voice. onEnd(how) once it is over: 'said', 'cut' (stopSpeaking, a new line) or 'failed' — and
// 'said' too for a browser that never says it has finished (a watchdog by the line's length).
export function speakLine(who, text, { onEnd = null, tag = '' } = {}) {
  if (!voicesUsable()) return false;
  const words = spokenText(text);
  if (!words) return false;
  const v = speechVoiceOf(who);
  const line = { id: ++serial, who, text, tag, ended: false, endedAt: 0, ends: onEnd ? [onEnd] : [] };
  const was = last;
  last = line;
  finish(was, 'cut'); // the line before is over, said or not
  const u = new SpeechSynthesisUtterance(words);
  if (v) {
    u.voice = v.voice;
    u.lang = v.voice.lang;
    u.pitch = v.pitch;
    u.rate = v.rate;
  }
  u.volume = voiceVolume();
  u.onend = () => finish(line, 'said');
  u.onerror = (e) => finish(line, e?.error === 'interrupted' || e?.error === 'canceled' ? 'cut' : 'failed');
  line.utterance = u; // (kept: an utterance nobody holds can be swept away before its end is told)
  // a line takes about a sixteenth of a second a letter at an ordinary pace; given up on at twice that and more
  const seconds = words.length / (15 * (v?.rate ?? 1));
  clearTimeout(watchdog);
  watchdog = setTimeout(() => finish(line, 'said'), (seconds * 2 + 3) * 1000);
  clearTimeout(pending);
  if (synth.speaking || synth.pending) {
    synth.cancel();
    // (some browsers drop a line spoken in the same moment as a cancel)
    pending = setTimeout(() => last === line && synth.speak(u), 40);
  } else {
    synth.speak(u);
  }
  return true;
}

export function stopSpeaking(tag = null) {
  if (tag && last?.tag !== tag) return; // (only a line of that kind: the stage's, say)
  clearTimeout(pending);
  if (!synth) return;
  const line = last;
  if (line && !line.ended) {
    synth.cancel();
    finish(line, 'cut');
  }
}

// the line last given to the voice, and whether it is over (talk.js: a talk that takes up the very line a neighbour
// has just called out to him does not say it twice)
export const speakingNow = () => (last ? { who: last.who, text: last.text, tag: last.tag, ended: last.ended, how: last.how, endedAt: last.endedAt } : null);
// …and to be told when it is over (it may be already)
export function whenSaid(f) {
  if (!last || last.ended) f(last?.how ?? 'said');
  else last.ends.push(f);
}

// A sample, from the settings: a few of the village's voices, one after another.
export function sampleVoices(names) {
  const list = [...names];
  let mine = 0; // the sample's own line: anything else said meanwhile ends the sample
  const next = () => {
    if (mine && last?.id !== mine) return;
    const n = list.shift();
    if (!n) return;
    if (speakLine(n.who, n.text, { onEnd: (how) => how === 'said' && setTimeout(next, 250) })) mine = last.id;
  };
  stopSpeaking();
  next();
}

// what this browser has to speak with, for the settings: { can, women, men, best } (best: a name of the finest sort)
export function voicesSummary() {
  if (!synth || barred) return { can: false, women: 0, men: 0, natural: false };
  if (!pools) pools = buildPools();
  const all = synth.getVoices().filter((v) => /^en/i.test(v.lang));
  return {
    can: true,
    any: all.length > 0,
    women: new Set(pools.f).size,
    men: new Set(pools.m).size,
    natural: all.some((v) => tierOf(v) === 3),
  };
}

// a promise that settles once the line being said is over (at once, with none): a scene timed by the world's clock
// (the Coronation, the stone's showing) waits on it too, so a master is never cut off by his own next words
export const lineSaid = () => new Promise((resolve) => whenSaid(() => resolve()));
