// Optional rebuild, after prepare-voices.py. Uses the game's own engine and ffmpeg.
// These lines can play immediately, even on a first visit while the model downloads.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import * as ort from 'onnxruntime-web/wasm';
import { characterVoice, delivery, greetingId, phrases } from '../src/ui/voiceCast.js';
import { moodSamples, performanceFor } from '../src/ui/expression.js';
import { synthesize } from '../src/ui/voiceModel.js';
import { WORDS } from '../src/folk/householdWords.js';
import { HOUSEHOLDS } from '../src/folk/households.js';

const lines = [
  ...moodSamples.map(text => ['flaxwife', text]),
  ['flaxwife', 'Good morning, neighbor. The flax is coming up well.'],
  ['farmer', 'Ground’s fit today. Mind the furrows.'],
  ['sir warin', 'Again. Slower this time, and keep your feet under you.'],
  ['weaver', 'You again? I was starting to hope you’d come by.'],
  ['flaxwife', 'Well now, I haven’t seen your face before. Are you my new neighbor?'],
  ['flaxwife', 'Yes?, Oh. I haven’t seen your face before. Are you my new neighbor?'],
  ['flaxwife', 'Who’s knocking this late?, Oh. I haven’t seen your face before. Are you my new neighbor?'],
  ['flaxwife', 'Ah, I see. A roof and an empty purse, there are worse beginnings. My name is Mabel. And what is yours?'],
  ['farmer', 'Hm. You’ll be the one who took the old hovel by the green, I’d say.'],
  ['farmer', 'Yes?, Hm. You’ll be the one who took the old hovel by the green.'],
  ['farmer', 'Who’s knocking at this hour?, Hm. You’ll be the one who took the old hovel by the green.'],
  ['weaver', 'Mind the thread!, oh. You’re the one who took the hovel by the fire, aren’t you?'],
  ['weaver', 'I’m Isabel. My father is Hamo, the weaver, that clatter inside is his loom.'],
  ['chandler', 'You’re the one in the hovel by the fire, aren’t you? I’ve seen your light.'],
  ['chandler', 'I’m Beatrice. My father’s Nicholas, the chandler, if your rushlight burns well, thank him.'],
  ['miller', 'Hold on, friend, I know that face. You’re the one from the hovel by the fire.'],
  ['miller', 'I’m the miller. Every ear of wheat in Brackenley comes to my granary in the end.'],
  ['counselor', 'Welcome! Come and say hello, I’ll help you get started.'],
  ['hugh', 'I’m Hugh. I’ve sold horses to half the county, and bought most of them back again. Honest beasts, honest prices.'],
  ...['morning', 'day', 'evening'].map(time => ['clerkwife', 'You’ll be the one who has taken the hovel by the fire. Good ' + time + ' to you.']),
  ...HOUSEHOLDS.map(h => [h.id, WORDS[h.id].first.replace(/\s+[—–]\s+/g, ', ')]),
];

const dir = 'public/voices/';
const info = JSON.parse(readFileSync(dir + 'voice.json'));
const bytes = Buffer.concat(Array.from({length: info.parts}, (_, i) => readFileSync(dir + 'voice-' + i + '.bin')));
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmBinary = readFileSync('node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm');
const session = await ort.InferenceSession.create(new Uint8Array(bytes));
const table = new Float32Array(readFileSync(dir + 'speakers.bin').buffer);
const manifest = {};
for (const [key, words] of lines) {
  const spec = HOUSEHOLDS.find(h => h.id === key);
  const old = ['farmer','sir warin','miller'].includes(key) || (spec?.stoop ?? 0) >= 0.15 || /\bold\b/i.test(spec?.title);
  const age = old ? 'old' : /\byoung\b|maid\b/i.test(spec?.title) ? 'young' : 'adult';
  const voice = characterVoice({ key, age, sex: spec?.sex ?? 'm' });
  const reading = performanceFor(phrases(words));
  const id = greetingId(key, words, reading);
  manifest[id] = voice.a;
  if (process.argv.includes('--missing') && existsSync(dir + id + '.mp3')) continue;
  const parts = [];
  for (const { text, emotion } of reading) {
    const pcm = await synthesize(ort, { session, info, table }, voice, text, emotion);
    const gap = delivery(voice, text, emotion).pause;
    parts.push(Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength), Buffer.alloc(Math.round(22.05 * gap * voice.pitch) * 4));
  }
  parts.pop();
  console.log(key, id);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ar', '22050', '-ac', '1', '-i', '-', '-b:a', '80k', dir + id + '.mp3'], { input: Buffer.concat(parts) });
}
writeFileSync('src/ui/greetings.json', JSON.stringify(manifest, null, 2) + '\n');
