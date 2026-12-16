// Character dialogue, including unscripted replies. Keep one lifecycle for
// audio clips, local neural speech and the browser fallback so subtitles,
// skips, rehearsals and scene timing always follow the same line.
import { playCharacter, hasCast, hasModel, warmVoices } from './characterAudio.js';
import { moodSamples, performanceFor, styles } from './expression.js';
import { characterVoice, hash, phrases } from './voiceCast.js';
import { CONFIG } from '../state/config.js';
import { voicesOn, voiceVolume } from '../state/prefs.js';

const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
const query = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
const mode = query.get('voices');
const barred = mode === '0' || (query.has('smoke') && !['1', 'neural'].includes(mode));
// The speech smoke scenario supplies a deterministic Web Speech stand-in.
const useCast = !barred && !(query.has('smoke') && mode === '1') && hasCast();
export const voicesUsable = () => !barred && (useCast || !!synth) && voicesOn();

if (useCast) {
  const warm = () => {
    if (voicesOn() && voiceVolume() > 0) warmVoices();
  };
  window.addEventListener('pointerdown', warm, { once: true });
  window.addEventListener('keydown', warm, { once: true });
}

// ---------- who is who ----------

const cast = new Map(); // a speaker's name, tidied → { key, sex, age, pitch?, rate? }
const tuned = new Map(); // a speaker's key → their entry in CONFIG.speech.cast, found by any of their names
const tidy = (name) => String(name ?? '').trim().toLowerCase().replace(/^the\s+/, '');

export function castVoice(names, profile) {
  const aliases = [].concat(names);
  const key = profile.key ?? tidy(aliases.find(Boolean));
  const speaker = { ...profile, key, sex: profile.sex === 'f' ? 'f' : 'm', age: profile.age ?? 'adult' };
  for (const n of aliases) {
    if (!n) continue;
    const k = tidy(n);
    if (!k) continue;
    // Cast members who share a display name can be addressed by their room or stage key.
    cast.set(tidy(key), speaker);
    if (!cast.has(k) || !/^(person|cast):/.test(key)) cast.set(k, speaker);
    if (key.startsWith('cast:')) cast.set('stage:' + k, speaker);
    const hand = CONFIG.speech.cast?.[String(n).trim()];
    if (hand) tuned.set(key, hand);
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
  const hand = tuned.get(base.key) ?? CONFIG.speech.cast?.[String(who ?? '').trim()]; // ("A neighbor" is Mabel too)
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

for (const [name, profile] of Object.entries(CONFIG.speech.cast)) castVoice(name, profile);

function buildPools() {
  const all = synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : [];
  const out = { f: [], m: [], child: [] };
  if (!all.length) return out;
  for (const sex of ['f', 'm']) {
    const mine = all.filter((v) => sexOfVoice(v) === sex && !CHILD.test(v.name));
    if (!mine.length) continue;
    const best = Math.max(...mine.map(tierOf));
    let pool = mine.filter((v) => tierOf(v) === best);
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

export function speechVoiceOf(who) {
  if (useCast && hasModel()) {
    const voice = characterVoice(profileOf(who));
    return { ...voice, name: 'VCTK ' + voice.a + (voice.mix ? '/' + voice.b + '/' + voice.mix : ''), rate: 1 / voice.pace };
  }
  return browserVoice(who);
}

function browserVoice(who) {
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
  const out = { voice, name: voice.name, pitch: Math.min(1.14, Math.max(0.91, pitch)), rate: Math.min(1.09, Math.max(0.9, rate)) };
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
let sampleTimer = 0;

// how a line ended: 'said' (to its end), 'cut' (stopped, or another line given) or 'failed' (the browser would not
// say it: no voice, or speech not yet allowed on this page)
function finish(line, how) {
  if (!line || line.ended) return;
  line.ended = true;
  line.how = how;
  line.endedAt = performance.now();
  clearTimeout(line.watchdog);
  clearTimeout(line.pending);
  if (how !== 'said') {
    line.controller?.abort();
    if (line.utterance) synth.cancel();
  }
  const ends = line.ends.splice(0);
  for (const f of ends) {
    try {
      f(how);
    } catch (err) {
      console.error(err);
    }
  }
}

function browserLine(line, words, speaker) {
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return finish(line, 'failed');
  const v = browserVoice(speaker);
  const u = new SpeechSynthesisUtterance(words);
  if (v) {
    u.voice = v.voice;
    u.lang = v.voice.lang;
  }
  const style = styles[line.parts.find(p => p.emotion !== 'neutral')?.emotion ?? 'neutral'];
  u.pitch = (v?.pitch ?? 1) * style.pitch;
  u.rate = (v?.rate ?? 1) / style.length;
  u.volume = Math.min(1, voiceVolume() * style.volume);
  u.onend = () => finish(line, 'said');
  u.onerror = (e) => finish(line, ['interrupted', 'canceled'].includes(e.error) ? 'cut' : 'failed');
  line.utterance = u;
  const seconds = words.length / (15 * u.rate);
  line.watchdog = setTimeout(() => finish(line, 'said'), (seconds * 2 + 3) * 1000);
  const start = () => {
    if (last === line && !line.ended) synth.speak(u);
  };
  if (synth.speaking || synth.pending) synth.cancel();
  // Some browsers drop a new utterance in the same task as cancel().
  if (line.afterCancel) line.pending = setTimeout(start, 40);
  else start();
}

export function speakLine(who, text, { onEnd = null, tag = '', voiceAs = who, emotion, aside } = {}) {
  if (!voicesUsable()) return false;
  const words = spokenText(text);
  if (!words) return false;
  const was = last;
  const parts = performanceFor(phrases(words), emotion, aside);
  const line = { id: ++serial, parts, who, text, tag, ended: false, endedAt: 0, ends: onEnd ? [onEnd] : [],
    afterCancel: !!was?.utterance && !was.ended };
  last = line;
  finish(was, 'cut');
  const stage = 'stage:' + tidy(who);
  const speaker = tag === 'stage' && cast.has(stage) ? stage : voiceAs;
  if (useCast) {
    line.controller = new AbortController();
    // Even an engine that stalls must release the scene waiting on lineSaid().
    line.watchdog = setTimeout(() => finish(line, 'failed'), 55000 + words.length * 200);
    playCharacter(line, profileOf(speaker), words, voiceVolume()).then(
      () => finish(line, 'said'),
      () => {
        if (line.ended) return;
        clearTimeout(line.watchdog);
        // Never replay the start of a sentence if a later phrase failed.
        if (line.started) finish(line, 'failed');
        else browserLine(line, words, speaker);
      }
    );
  } else browserLine(line, words, speaker);
  return true;
}

export function stopSpeaking(tag = null) {
  if (tag && last?.tag !== tag) return;
  clearTimeout(sampleTimer);
  finish(last, 'cut');
}

// the line last given to the voice, and whether it is over (talk.js: a talk that takes up the very line a neighbour
// has just called out to him does not say it twice)
export const speakingNow = () => (last ? { who: last.who, text: last.text, tag: last.tag, ended: last.ended, how: last.how, endedAt: last.endedAt } : null);
// …and to be told when it is over (it may be already)
export function whenSaid(f) {
  if (!last || last.ended) f(last?.how ?? 'said');
  else last.ends.push(f);
}

export function sampleEmotions() {
  sampleVoices(moodSamples.map(text => ({ who: CONFIG.folk.flaxwife.name, text })));
}

// A sample, from the settings: a few of the village's voices, one after another.
export function sampleVoices(names) {
  const list = [...names];
  let mine = 0; // the sample's own line: anything else said meanwhile ends the sample
  const next = () => {
    if (mine && last?.id !== mine) return;
    const n = list.shift();
    if (!n) return;
    if (speakLine(n.who, n.text, { tag: 'sample', onEnd: (how) => {
      if (how === 'said') sampleTimer = setTimeout(next, 250);
    } })) mine = last.id;
  };
  stopSpeaking();
  next();
}

// what this browser has to speak with, for the settings: { can, women, men, best } (best: a name of the finest sort)
export function voicesSummary() {
  if (useCast && hasModel()) return { can: true, any: true, cast: true, natural: true };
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
