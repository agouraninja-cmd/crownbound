// Follow the model's own melody. A small, smoothly varying playback rate
// keeps consonants and vowels together without repeating cycles of a vowel.
const rate = 22050;
const clamp = x => Math.max(0, Math.min(1, x));

function contour(mood, u, seconds, stress, question) {
  const tail = clamp((u - 0.68) / 0.32);
  const arch = Math.sin(Math.PI * u);
  switch (mood) {
    case 'happy':
      return [0.35 + 0.8*arch + 0.6*stress + (question ? 0.85 : 0.35)*tail, 1.06 + 0.14*stress];
    case 'angry':
      return [0.65 + 0.62*stress - 1.65*u, 1.55 + 0.22*stress - 0.23*u];
    case 'scared': {
      const catchInVoice = Math.sin(31*seconds + 1.8*Math.sin(11*seconds)) * (0.45 + 0.55*stress);
      return [1 + 0.48*arch + 0.51*catchInVoice + (question ? 0.8 : -0.65)*tail, 0.85 + 0.13*catchInVoice];
    }
    case 'sad':
      return [-0.35 - 0.56*u - 0.54*tail, 0.89 - 0.18*u - 0.13*tail];
  }
}

// Cubic interpolation preserves upper harmonics at fractional positions.
function sample(pcm, i) {
  const k = Math.floor(i);
  const t = i - k;
  const a = pcm[k - 1] ?? 0, b = pcm[k], c = pcm[k + 1] ?? 0, d = pcm[k + 2] ?? 0;
  return b + 0.5*t*(c - a + t*(2*a - 5*b + 4*c - d + t*(3*(b - c) + d - a)));
}

export function express(pcm, mood, question = false) {
  if (mood === 'neutral' || pcm.length < 900) return pcm;
  const result = new Float32Array(Math.ceil(pcm.length * 1.15));
  let position = 0, count = 0, energy = 0, envelope = 0;
  let speed = 1, volume = 1;
  // Smooth between controls every 5 ms to avoid steps in pitch or gain.
  const hop = 110;
  while (position < pcm.length) {
    const [shift, gain] = contour(mood, position / pcm.length, position / rate, clamp(envelope * 9), question);
    const ds = (2 ** (shift / 12) - speed) / hop;
    const dg = (gain - volume) / hop;
    for (let j = 0; j < hop && position < pcm.length; j++) {
      const value = sample(pcm, position);
      envelope += (Math.abs(value) - envelope) / 450;
      speed += ds;
      volume += dg;
      position += speed;
      const x = value * volume;
      const limited = Math.abs(x) < 0.7 ? x : Math.sign(x) * (0.7 + 0.26 * Math.tanh((Math.abs(x) - 0.7) / 0.26));
      result[count++] = limited;
      energy += limited * limited;
    }
  }
  const rms = Math.sqrt(energy / count);
  if (rms > 0.17) {
    for (let i = 0; i < count; i++) result[i] *= 0.17 / rms;
  }
  return result.slice(0, count);
}
