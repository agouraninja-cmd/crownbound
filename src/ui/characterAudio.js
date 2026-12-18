// One off-thread voice engine for the world, theatre and classroom. Only the
// model and fixed greetings are fetched. Player names and replies stay local.
import { ensureCtx } from './audio.js';
import { characterVoice, delivery, greetingId } from './voiceCast.js';
import greetings from './greetings.json' with { type: 'json' };

const supported = typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
const assets = (path) => new URL('voices/' + path, document.baseURI).href;
let worker;
let loading;
let unavailable = !supported || typeof Worker === 'undefined' || typeof WebAssembly === 'undefined';
let sequence = 0;

export const hasCast = () => supported && (!unavailable || Object.keys(greetings).length > 0);
export const hasModel = () => !unavailable;

// Wait for a single reply. A skipped sentence can finish in the worker, but
// its audio will never be scheduled, even if the next line is already loading.
function request(message, signal) {
  const engine = worker;
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const receive = ({ data }) => {
      if (data.id !== id) return;
      done(data.error ? new Error(data.error) : null, data.pcm);
    };
    const abort = () => done(signal.reason ?? new Error('Skipped'));
    const failed = () => {
      unavailable = true;
      engine.terminate();
      done(new Error('Voice engine unavailable'));
    };
    const timeout = setTimeout(failed, message.base ? 45000 : 12000);
    function done(error, pcm) {
      clearTimeout(timeout);
      engine.removeEventListener('message', receive);
      engine.removeEventListener('error', failed);
      signal?.removeEventListener('abort', abort);
      if (error) reject(error);
      else resolve(pcm);
    }
    signal?.addEventListener('abort', abort, { once: true });
    engine.addEventListener('message', receive);
    engine.addEventListener('error', failed);
    engine.postMessage({ ...message, id });
  });
}

export function warmVoices() {
  if (unavailable) return false;
  if (!loading) {
    try {
      worker = new Worker(new URL('./voice.worker.js', import.meta.url), { type: 'module' });
      loading = request({ base: assets('') }).then(() => true, () => {
        unavailable = true;
        worker.terminate();
        return false;
      });
    } catch {
      unavailable = true;
      return false;
    }
  }
  return loading;
}

async function greeting(ctx, key, words, voice, signal, parts) {
  const id = greetingId(key, words, parts);
  if (greetings[id] !== voice.a) return null;
  try {
    const response = await fetch(assets(id + '.mp3'), { signal, cache: 'force-cache' });
    if (response.ok) return await ctx.decodeAudioData(await response.arrayBuffer());
  } catch {
    // A missing clip or unsupported codec can still be spoken by the model.
  }
  return null;
}

export async function playCharacter(line, profile, words, volume) {
  const ctx = ensureCtx();
  const signal = line.controller.signal;
  const voice = characterVoice(profile);
  const sources = new Set();
  const gain = ctx.createGain();
  gain.gain.value = volume;
  gain.connect(ctx.destination);
  let nextTime = 0;

  function schedule(buffer, pause) {
    if (signal.aborted) return;
    if (ctx.state !== 'running') throw new Error('Audio has not been unlocked');
    const source = ctx.createBufferSource();
    sources.add(source);
    source.buffer = buffer;
    source.playbackRate.value = voice.pitch;
    source.connect(gain);
    const start = Math.max(ctx.currentTime, nextTime);
    nextTime = start + buffer.duration / voice.pitch + pause / 1000;
    line.started = true;
    source.start(start);
    return new Promise(resolve => {
      source.onended = () => {
        sources.delete(source);
        resolve();
      };
    });
  }

  function stop() {
    for (const source of sources) source.stop();
    gain.disconnect();
  }
  signal.addEventListener('abort', stop, { once: true });
  try {
    const ready = warmVoices();
    const clip = await greeting(ctx, profile.key, words, voice, signal, line.parts);
    if (signal.aborted) return;
    if (clip) return await schedule(clip, 0);
    if (!(await ready)) throw new Error('No model');
    let tail;
    for (const { text, emotion } of line.parts) {
      if (signal.aborted) return;
      const pcm = await request({ text, emotion, voice }, signal);
      if (signal.aborted) return;
      const buffer = ctx.createBuffer(1, pcm.length, 22050);
      buffer.copyToChannel(pcm, 0);
      tail = schedule(buffer, delivery(voice, text, emotion).pause);
    }
    await tail;
  } finally {
    signal.removeEventListener('abort', stop);
    stop();
  }
}
