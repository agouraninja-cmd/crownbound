import * as ort from 'onnxruntime-web/wasm';
import wasm from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import { synthesize } from './voiceModel.js';

ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = { wasm: new URL(wasm, self.location.href).href };

async function load(base) {
  async function asset(name) {
    const response = await fetch(new URL(name + '?v=2', base), { cache: 'force-cache' });
    if (!response.ok) throw new Error('Voice file unavailable');
    return response;
  }
  const info = await (await asset('voice.json')).json();
  const binary = async (file) => (await asset(file)).arrayBuffer();
  const [speakers, ...parts] = await Promise.all([
    binary('speakers.bin'), ...Array.from({ length: info.parts }, (_, i) => binary('voice-' + i + '.bin')),
  ]);
  const bytes = new Uint8Array(info.bytes);
  let offset = 0;
  for (const part of parts) {
    bytes.set(new Uint8Array(part), offset);
    offset += part.byteLength;
  }
  const session = await ort.InferenceSession.create(bytes, { executionProviders: ['wasm'] });
  return { info, table: new Float32Array(speakers), session };
}

let model;
self.onmessage = async ({ data: { base, id, voice, text, emotion } }) => {
  try {
    if (base) {
      model = await load(base);
      self.postMessage({ id, ready: true });
      return;
    }
    const pcm = await synthesize(ort, model, voice, text, emotion);
    self.postMessage({ id, pcm }, [pcm.buffer]);
  } catch (error) {
    self.postMessage({ id, error: error.message });
  }
};
