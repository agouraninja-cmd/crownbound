// A rolling contact patch, hollow maple impacts and the shorter second hit on the deck.
// Route everything through the game's existing master gain and audio context.
const kits = new WeakMap();
function createKit(ctx, out) {
  const seconds = 2.5;
  const noise = ctx.createBuffer(1, Math.floor(seconds * ctx.sampleRate), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  function band(at, length, hz, volume, target, q = 0.9) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    src.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = hz;
    filter.Q.value = q;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + Math.min(0.002, length / 6));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    src.connect(filter).connect(gain).connect(target);
    src.start(at, Math.random() * (seconds - length), length);
  }
  function ring(at, hz, decay, volume, target) {
    const node = ctx.createOscillator(),
      gain = ctx.createGain();
    node.frequency.setValueAtTime(hz, at);
    node.frequency.exponentialRampToValueAtTime(hz * 0.94, at + decay);
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    node.connect(gain).connect(target);
    node.start(at);
    node.stop(at + decay);
  }
  function roll() {
    const bus = ctx.createGain(),
      start = ctx.currentTime;
    bus.connect(out);
    ring(start, 113, 0.16, 0.47, bus);
    band(start, 0.11, 383, 0.42, bus);
    for (let i = 0; i < 22; i++) {
      const at = start + 0.098 * i;
      band(at, 0.29, 145 + 1.9 * i, 0.54 + 0.12 * Math.cos(i * 2.2), bus, 1.2);
      band(at, 0.16, 560, 0.082, bus);
      if (i % 4 === 1) ring(at, 87, 0.076, 0.11, bus);
    }
    return () => {
      const stop = ctx.currentTime;
      bus.gain.setTargetAtTime(0, stop, 0.018);
      setTimeout(() => bus.disconnect(), 160);
    };
  }
  function impact(pin, first) {
    const speed = Math.min(1, Math.hypot(pin.vx, pin.vz) / 5.8);
    const t = ctx.currentTime + Math.random() * 0.011;
    const pan = ctx.createStereoPanner?.();
    if (pan) {
      pan.pan.value = Math.max(-0.91, Math.min(0.91, pin.z * 0.95));
      pan.connect(out);
    }
    const dst = pan || out,
      strength = 0.13 + 0.15 * speed,
      pitch = 0.88 + Math.random() * 0.22;
    if (first) {
      ring(t, 133, 0.22, 0.48, dst);
      band(t, 0.15, 390, 0.65, dst);
    }
    band(t, 0.058, 2600 * pitch, strength * 1.96, dst);
    band(t, 0.097, 1100 * pitch, strength * 1.64, dst);
    // Inharmonic resonances with a very fast attack, then a few scattered lane reflections.
    for (const [freq, gain, duration] of [
      [413, 0.72, 0.134],
      [912, 0.65, 0.088],
      [1837, 0.36, 0.076],
      [3060, 0.22, 0.039],
    ])
      ring(t, freq * pitch, duration, strength * gain, dst);
    band(t + 0.032, 0.26, 1520, strength * 0.42, dst);
    const drop = t + 0.169 + Math.random() * 0.041;
    band(drop, 0.08, 970, strength * 1.3, dst);
    ring(drop, 242 * pitch, 0.122, strength * 0.57, dst);
    ring(drop, 606 * pitch, 0.061, strength * 0.36, dst);
    band(drop + 0.075 + Math.random() * 0.12, 0.1, 1330, strength * 0.74, dst);
    band(drop + 0.13, 0.32, 560, strength * 0.45, dst);
  }
  return { roll, impact };
}
export function laneAudio(ctx, out) {
  if (!ctx || !out) return;
  if (!kits.has(ctx)) kits.set(ctx, createKit(ctx, out));
  return kits.get(ctx);
}
