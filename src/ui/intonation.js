// Pitch-synchronous overlap-add for the 22.05 kHz voice model. Change the
// melody of voiced sounds without speeding up the recording or shifting
// formants. Aperiodic consonants and breaths pass through unpitched.
const rate = 22050;
const hop = 220; // ~10 ms
const clamp = x => Math.max(0, Math.min(1, x));

function analyze(pcm) {
  // Low-pass and decimate for the period search (75–380 Hz).
  const low = new Float32Array(Math.floor(pcm.length / 3));
  for (let i = 0; i < low.length; i++) low[i] = (pcm[3*i] + pcm[3*i+1] + pcm[3*i+2]) / 3;
  const frames = [];
  for (let t = 0; t < pcm.length; t += hop) {
    const center = Math.floor(t / 3);
    let score = 0, period = 120, energy = 0;
    if (center >= 135 && center + 135 < low.length) {
      for (let lag = 19; lag <= 98; lag++) {
        let xy = 0, power = 0;
        const start = center - Math.floor(lag / 2) - 84;
        for (let j = start; j < start + 168; j++) {
          const a = low[j], b = low[j + lag];
          xy += a*b;
          power += a*a + b*b;
        }
        const similarity = 2*xy / (power + 0.0001) - lag * 0.001;
        if (similarity > score) {
          score = similarity;
          period = lag * 3;
          energy = Math.sqrt(power / 336);
        }
      }
    }
    frames.push({ period, energy, voiced: clamp((score - 0.47) * 3) * clamp(energy * 55) });
  }
  return frames;
}

// Pitch movement in semitones, emphasis on vowel peaks and gain at the tail.
// A frightened voice catches unevenly. Anger has a fast attack and hard falls.
function contour(mood, u, seconds, stress, question) {
  const tail = clamp((u - 0.58) / 0.42);
  const arch = Math.sin(Math.PI * u);
  switch (mood) {
    case 'happy':
      return [0.7 + 3.3*arch + 2*stress + (question ? 3.7 : 1.1)*tail, 1.05 + 0.28*stress, 0.18];
    case 'angry':
      return [1.2 + 2.3*stress - 4.4*u, 1.95 + 0.6*stress - 0.45*u, 0.7];
    case 'scared': {
      const tremor = Math.sin(35*seconds + 1.5*Math.sin(13*seconds));
      return [3.1 + arch + 1.2*tremor + 1.6*stress + (question ? 2.9 : -2.3)*tail, 0.82 + 0.19*tremor, 0.35];
    }
    case 'sad':
      return [-0.7 - 1.5*u - 1.25*tail, 0.83 - 0.22*u - 0.12*tail, -0.22];
  }
}

export function express(pcm, mood, question = false) {
  if (mood === 'neutral' || pcm.length < 900) return pcm;
  const frames = analyze(pcm);
  const result = new Float32Array(pcm.length);
  const weights = new Float32Array(pcm.length);
  let phase = 0;
  for (let center = 0; center < pcm.length;) {
    const f = frames[Math.floor(center / hop)];
    const stress = clamp((f.energy - 0.055) * 6);
    const [semitones, gain, brightness] = contour(mood, center / pcm.length, center / rate, stress, question);
    const period = f.period;
    // Align the next grain to the nearest matching cycle in the input.
    const ratio = 2 ** (semitones / 12);
    const width = Math.round(period * Math.max(1, 1 / ratio));
    const dest = Math.round(center);
    if (!f.voiced) phase = 0;
    const source = dest + Math.round((Math.round(phase) - phase) * period);
    for (let j = -width; j <= width; j++) {
      const i = dest + j;
      if (i <= 0 || i >= pcm.length) continue;
      const window = 0.5 + 0.5 * Math.cos(Math.PI * j / width);
      const sample = pcm[i] + f.voiced * ((pcm[source + j] ?? pcm[i]) - pcm[i]);
      result[i] += window * gain * (sample + brightness * (pcm[i] - pcm[i - 1]));
      weights[i] += window;
    }
    phase += 1 / ratio;
    center += period / ratio;
  }
  let energy = 0;
  for (let i = 0; i < result.length; i++) {
    const x = result[i] / (weights[i] || 1);
    result[i] = Math.abs(x) < 0.65 ? x : Math.sign(x) * (0.65 + 0.31 * Math.tanh((Math.abs(x) - 0.65) / 0.31));
    energy += result[i] * result[i];
  }
  // Short shouts can stay loud for the whole phrase even with peaks limited.
  const rms = Math.sqrt(energy / result.length);
  if (rms > 0.17) {
    for (let i = 0; i < result.length; i++) result[i] *= 0.17 / rms;
  }
  return result;
}
