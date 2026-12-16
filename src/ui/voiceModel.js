import { express } from './intonation.js';
import { phonemize } from 'phonemizer';
import { delivery } from './voiceCast.js';

// The VCTK model expects RP phonemes with punctuation, stressed vowels
// and paired diphthongs. The phonemizer itself discards punctuation.
export async function tokens(text, { symbols, clusters }) {
  const clean = text.replace(/[“”"]/g, '').replace(/…/g, '.').replace(/(\d),(?=\d{3}\b)/g, '$1');
  const pieces = clean.split(/(\s*[,;:!?]+\s*|\s*\.(?!\d)\s*)/);
  let phones = '';
  for (const [i, piece] of pieces.entries()) {
    if (!piece) continue;
    if (i % 2) phones += piece;
    else phones += (await phonemize(piece, 'en-gb-x-rp')).join(' ').replace(/\([^)]+\)/g, '');
  }
  phones = phones.trim().normalize('NFD');
  if (!/[.!?,;:]$/.test(phones)) phones += '.';
  const ids = [1, 0];
  for (let i = 0; i < phones.length; i++) {
    const pair = phones.slice(i, i + 2);
    const symbol = clusters.includes(pair) ? pair : phones[i];
    if (symbol.length === 2) i++;
    if (symbols[symbol]) ids.push(...symbols[symbol], 0);
  }
  if (ids.length <= 5) throw new Error('No pronounceable words');
  return ids.concat(2);
}

export function embedding(voice, table, speakers) {
  const start = (id) => 512 * speakers['p' + id];
  const a = start(voice.a);
  const b = start(voice.b);
  const vector = table.slice(a, a + 512);
  if (a !== b) {
    for (let i = 0; i < vector.length; i++) vector[i] += voice.mix * (table[b + i] - vector[i]);
  }
  return vector;
}

export async function synthesize(ort, model, voice, text, emotion = 'neutral') {
  const ids = await tokens(text, model.info);
  const { pace, variation, noise } = delivery(voice, text, emotion);
  const speaker = embedding(voice, model.table, model.info.speakers);
  const { output } = await model.session.run({
    input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', [BigInt(ids.length)], [1]),
    scales: new ort.Tensor('float32', [noise, pace, variation], [3]),
    speaker: new ort.Tensor('float32', speaker, [1, 512]),
  });
  // Keep quieter speakers audible, leaving room for peaks and natural dynamics.
  const pcm = output.data;
  let peak = 0;
  let energy = 0;
  for (const x of pcm) {
    peak = Math.max(peak, Math.abs(x));
    energy += x * x;
  }
  if (!(energy > 0 && Number.isFinite(energy))) throw new Error('Invalid voice audio');
  const gain = Math.min(0.93 / peak, 0.105 / Math.sqrt(energy / pcm.length));
  for (let i = 0; i < pcm.length; i++) pcm[i] *= gain;
  // The model adds room tone at both ends of each sentence. Without trimming,
  // adjacent sentences can have almost a second of silence between them.
  const voiced = x => Math.abs(x) > 0.012;
  const start = Math.max(0, pcm.findIndex(voiced) - 1100);
  const end = Math.min(pcm.length, pcm.findLastIndex(voiced) + 1800);
  const samples = pcm.slice(start, end);
  for (let i = 0; i < 100; i++) {
    samples[i] *= i / 100;
    samples[samples.length - 1 - i] *= i / 100;
  }
  return express(samples, emotion, text.endsWith('?'));
}
