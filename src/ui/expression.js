// Speed is a duration multiplier in Piper. Keep the speaker vector fixed.
// Browser voices can only approximate the movement with a single pitch.
export const styles = {
  neutral: { length: 1, gap: 1, noise: 0.50, pitch: 1, volume: 1 },
  happy:   { length: 1.04, gap: 0.82, noise: 0.52, pitch: 1.12, volume: 1 },
  angry:   { length: 0.96, gap: 0.73, noise: 0.48, pitch: 1.05, volume: 1.12 },
  scared:  { length: 1.01, gap: 1.24, noise: 0.54, pitch: 1.17, volume: 0.88 },
  sad:     { length: 1.13, gap: 1.48, noise: 0.43, pitch: 0.90, volume: 0.74 },
};

const normalized = text => text.toLowerCase().replace(/[’‘]/g, "'");

// Read the speaker's intent. A lesson mentioning a feeling, or an exclamation
// mark on its own, isn't enough to turn it into a performance.
function intent(text) {
  const s = normalized(text).replace(/\bi (?:am|feel) /g, "i'm ");
  if (/^(happy|angry|scared|sad)[.!…]*$/.test(s)) return s.match(/^\w+/)[0];
  if (/\b(don't you dare change your mind|afraid you'd never ask|best day of my life|we made it|we did it|you did it|you made it|what a relief|you're safe|i was hoping you'd|i was starting to hope|of course, yes)\b/.test(s)) return 'happy';
  if (/\b(don't (be afraid|worry|be scared|panic)|nothing to fear|not (angry|afraid|scared|sad|happy|mad)|no longer (angry|afraid|scared|sad))\b/.test(s)) return 'neutral';
  if (/\b(how dare you|enough is enough|i('ve)? warned you|your one warning|off my field|no second time|i've had enough|i told you (not|never)|i can't stand|i'm (so |really )?(furious|angry|mad)|you lied|you promised|don't you dare|get out|leave me alone|get off|never again|you fool|what have you done|i hate you)\b|^(enough|stop|stop it|shut up|go away)!/.test(s)) return 'angry';
  if (/\b(i'm (so |really )?(scared|terrified|afraid|frightened|worried)|you scared me|i'm shaking|i can't breathe|who's there|did you hear that|what was that|who's knocking (this late|at this hour)|please don't|don't leave me|stay back|something's wrong|behind you|we have to (hide|run)|it's coming|they're coming)\b|^(run|help|help me|look out|get back|watch out|hide|no, no)[!,]/.test(s)) return 'scared';
  if (/\b(i miss|i still miss|i lost my|we lost (him|her|them)|i wish (he|she|you) (was|were)|i'm (so |really )?(sad|sorry|lonely|heartbroken)|i'm going to miss|my heart (hurts|aches)|passed away|(he|she|mother|father) died|he's gone|she's gone|a fever took|in the churchyard|past the cradle|that was a hard morning|i loved hugh|it was lonely|oh dear)\b/.test(s)) return 'sad';
  if (/\b(i'm (so |really )?(happy|glad|delighted|excited|thrilled)|so good to see|good to (see|meet)|glad (you|to|of)|proud of you|i love you|can't wait|i'd love to|well done|good work|great job|congratulations|that's (wonderful|great|amazing)|brilliant|fantastic|hooray|hurrah|wonderful|what a surprise|a new face at my door)\b|^(welcome|good|yes|thank you|perfect|excellent)!|^you again\?/.test(s)) return 'happy';
  return null;
}

export function emotionOf(text, aside = '') {
  if (/\b(snarls|furious|angrily|in anger|shouts from the fence)\b/i.test(aside)) return 'angry';
  if (/\b(trembles|terrified|shaking with fear|panicked)\b/i.test(aside)) return 'scared';
  if (/\b(sobs|weeps|in tears|mournfully)\b/i.test(aside)) return 'sad';
  if (/\b(smiles|beams|laughs|grins)\b/i.test(aside)) return 'happy';
  return intent(text) ?? 'neutral';
}

// A direction written into the scene takes priority. Otherwise let a reaction
// carry through short follow-ups and reset it when the thought changes.
export function performanceFor(parts, direction, aside) {
  let mood = emotionOf('', aside);
  return parts.map(text => {
    if (Object.hasOwn(styles, direction)) return { text, emotion: direction };
    const next = intent(text);
    if (next) mood = next;
    else if (/^(?:but |anyway|now, |let's |on to |the next )/i.test(text)) mood = 'neutral';
    return { text, emotion: mood };
  });
}

export const moodSamples = [
  'You did it! I’m so proud of you!',
  'How dare you! I told you to leave him alone!',
  'Did you hear that? Something’s coming up the stairs.',
  'I miss him. The house is so quiet now.',
];
