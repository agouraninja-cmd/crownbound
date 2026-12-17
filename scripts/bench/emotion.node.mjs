import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moodSamples, performanceFor } from '../../src/ui/expression.js';
import { characterVoice, delivery, greetingId, phrases, readingFor } from '../../src/ui/voiceCast.js';
import { express } from '../../src/ui/intonation.js';

const reading = (text, ...args) => performanceFor(phrases(text), ...args);
const moods = (...args) => reading(...args).map(p => p.emotion);
const emotions = ['happy', 'angry', 'scared', 'sad'];
const clips = JSON.parse(readFileSync('src/ui/greetings.json'));
for (const [i, text] of moodSamples.entries()) {
  assert.deepEqual(moods(text), [emotions[i], emotions[i]]);
  const id = greetingId('flaxwife', text, readingFor(text));
  assert.equal(clips[id], 233);
  assert.notEqual(greetingId('flaxwife', text, readingFor(text, 'neutral')), id);
}

assert.deepEqual(moods('Who’s there? Oh, you’re safe! I was afraid you’d never ask.'), ['scared', 'happy', 'happy']);
assert.deepEqual(moods('I am angry. I’m not afraid. I feel sad.'), ['angry', 'neutral', 'sad']);
assert.deepEqual(moods('I miss him. Now, on to the work.'), ['sad', 'neutral']);
assert.deepEqual(moods('Really?', undefined, 'She smiles.'), ['happy']);
assert.deepEqual(moods('How dare you!', 'happy'), ['happy']);
assert.deepEqual(moods('Tell me what fear means!', 'unknown'), ['neutral']);
assert.deepEqual(moods('I warned you about the furrows. Once.'), ['angry', 'angry']);
assert.equal(readingFor('Who’s there? Is someone outside?').length, 1);
assert.equal(readingFor('Who’s there? Oh, you’re safe!').length, 2);
assert.equal(readingFor('You did it! I’m so proud of you!').length, 2);
assert.equal(readingFor('Wait… I need to think.').length, 2);
assert.equal(readingFor('Good morning. Hello again. How are you?').length, 2);
const voice = characterVoice({ key: 'farmer', sex: 'm' });
const timing = mood => delivery(voice, 'Listen.', mood);
assert.ok(timing('angry').pace < timing('neutral').pace && timing('sad').pace > timing('neutral').pace);
assert.ok(timing('scared').pause > timing('happy').pause);

// Measure the direction of the pitch change independently of the neural model.
const vowel = Float32Array.from({ length: 22050 }, (_, i) => 0.14 * Math.sin(i * 2 * Math.PI * 175 / 22050));
const frequency = pcm => 22050 / pcm.length * pcm.reduce((n, v, i) => n + Number(v > 0 && pcm[i-1] <= 0), 0);
const power = pcm => pcm.reduce((n, v) => n + v*v, 0);
const samples = emotions.map(mood => express(vowel, mood));
assert.equal(express(vowel, 'neutral'), vowel);
for (const pcm of samples) {
  assert.ok(pcm.length > 0.88 * vowel.length && pcm.length < 1.12 * vowel.length);
  assert.ok(Math.sqrt(power(pcm) / pcm.length) <= 0.17001);
  assert.ok(pcm.every(x => Number.isFinite(x) && Math.abs(x) <= 1));
}
const [happy, angry, scared, sad] = samples;
assert.ok(frequency(happy) > frequency(vowel) && frequency(scared) > frequency(vowel));
assert.ok(frequency(sad) < frequency(vowel));
assert.ok(power(angry) > power(happy) && power(sad) < power(vowel));
assert.notDeepEqual(happy, scared);
console.log('Four expressive readings, direction, transitions, cache keys, timing, pitch and dynamics verified');
