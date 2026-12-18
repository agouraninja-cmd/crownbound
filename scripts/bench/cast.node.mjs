// Exercise every identity used at registration, including people with shared first names.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { HOUSEHOLDS } from '../../src/folk/households.js';
import { CONFIG } from '../../src/state/config.js';
import { CAMPUSES, ROOMS } from '../../src/school/catalogue.js';
import { TUTORS } from '../../src/school/tutors.js';
import { characterVoice, phrases } from '../../src/ui/voiceCast.js';
import { embedding, rhythm, tokens } from '../../src/ui/voiceModel.js';

const dir = 'public/voices/';
const info = JSON.parse(readFileSync(dir + 'voice.json'));
const table = new Float32Array(readFileSync(dir + 'speakers.bin').buffer);
const files = Array.from({ length: info.parts }, (_, i) => statSync(dir + 'voice-' + i + '.bin').size);
assert.equal(files.reduce((n, size) => n + size, 0), info.bytes);
const clips = JSON.parse(readFileSync('src/ui/greetings.json'));
for (const id of Object.keys(clips)) assert.ok(statSync(dir + id + '.mp3').size > 1000);

const cast = new Map();
function check(key, sex) {
  const voice = characterVoice({ key, sex });
  const data = embedding(voice, table, info.speakers);
  assert.equal(data.length, 512, key);
  assert.ok(data.every(Number.isFinite), key);
  const identity = Buffer.from(data.buffer).toString('base64');
  assert.ok(!cast.has(identity), key + ' shares a voice with ' + cast.get(identity));
  cast.set(identity, key);
}
for (const key of ['flaxwife', 'clerkwife', 'weaver', 'chandler', 'dame idonea', 'lady basilia', 'counselor']) check(key, 'f');
for (const key of ['farmer', 'miller', 'hugh', 'librarian', 'sir warin', 'master gervase', 'elder oswin']) check(key, 'm');
for (const h of HOUSEHOLDS) check(h.id, h.sex);
const sex = actor => actor.woman ? 'f' : 'm';
for (const { advisor } of Object.values(CAMPUSES)) {
  if (advisor && advisor.short !== 'Maren') check('advisor:' + advisor.name, sex(advisor));
}
for (const [room, { teacher, people }] of Object.entries(ROOMS)) {
  if (teacher) check('prof:' + room, sex(teacher));
  for (const p of people ?? []) check('person:' + room + ':' + p.name, sex(p));
}
for (const tutor of TUTORS) check('tutor:' + tutor.id, sex(tutor));
for (const show of CONFIG.theater.shows) {
  for (const actor of Object.values(show.cast)) check('cast:' + show.id + ':' + actor.name, sex(actor));
}
assert.deepEqual(phrases('Dr. Bell? It costs 4.25 coins. Wait…'), ['Doctor Bell?', 'It costs 4.25 coins.', 'Wait…']);
assert.ok(phrases('Listen very carefully. '.repeat(20)).every(s => s.length <= 135));
const ids = await tokens('Good morning, neighbor?', info);
assert.ok(ids.includes(info.symbols['eɪ'][0]));
assert.ok(ids.includes(info.symbols[','][0]));
assert.deepEqual(ids.slice(-3), [info.symbols['?'][0], 0, 2]);
const connected = await tokens('Who’s there? Is someone outside?', info);
const { minimum, stretch } = rhythm(connected, info.symbols, 210, 'scared');
assert.equal(stretch.length, connected.length);
assert.ok(stretch.some(x => x > 1));
assert.ok(minimum[connected.indexOf(info.symbols['?'][0])] > 1);
assert.equal(minimum[connected.lastIndexOf(info.symbols['?'][0])], 0);
console.log(cast.size, 'distinct character voices and', Object.keys(clips).length, 'greetings verified');
