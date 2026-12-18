// Tiny WebAudio synth — no sound files, just charming blips.
let ctx = null;
let master = null;

export function ensureCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// browsers only allow audio after a user gesture
export function initAudio() {
  const unlock = wakeAudio;
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });
}

// For a sound that must be heard in the very gesture that allows it (the
// opening's bells, rung by the key that begins the game).
export function wakeAudio() {
  ensureCtx();
}

// `out` is where the sound is sent: the master volume, unless a sound keeps a
// bus of its own (the bells, so they can be hushed)
function tone({ freq = 440, to = freq, type = 'sine', dur = 0.1, gain = 0.5, when = 0, out = master }) {
  if (!ctx) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

// one stroke of a bell: the struck note, the hum an octave under it and two
// overtones, each dying away at its own pace
function bell(freq, when, out) {
  tone({ freq, dur: 2.4, gain: 0.3, when, out });
  tone({ freq: freq / 2, dur: 3.0, gain: 0.14, when, out });
  tone({ freq: freq * 2, dur: 1.5, gain: 0.12, when, out });
  tone({ freq: freq * 2.76, dur: 0.9, gain: 0.07, when, out });
}
const PEAL = [523, 440, 392, 330, 392, 440, 523, 659]; // down the bells and up again

function noise({ dur = 0.08, gain = 0.3, freq = 1200, when = 0 }) {
  if (!ctx) return;
  const t0 = ctx.currentTime + when;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
}

export const sfx = {
  swing: () => noise({ dur: 0.09, gain: 0.25, freq: 900 }),
  thud: () => {
    tone({ freq: 120, to: 55, type: 'square', dur: 0.08, gain: 0.4 });
    noise({ dur: 0.05, gain: 0.2, freq: 400 });
  },
  squeak: () => tone({ freq: 950, to: 480, type: 'triangle', dur: 0.12, gain: 0.3 }),
  ratDie: () => {
    tone({ freq: 700, to: 180, type: 'triangle', dur: 0.25, gain: 0.3 });
  },
  coin: () => {
    tone({ freq: 880, to: 880, dur: 0.07, gain: 0.25 });
    tone({ freq: 1320, to: 1320, dur: 0.12, gain: 0.2, when: 0.06 });
  },
  questDone: () => {
    tone({ freq: 523, dur: 0.12, gain: 0.3 });
    tone({ freq: 659, dur: 0.12, gain: 0.3, when: 0.1 });
    tone({ freq: 784, dur: 0.2, gain: 0.3, when: 0.2 });
  },
  levelUp: () => {
    tone({ freq: 392, dur: 0.1, gain: 0.3 });
    tone({ freq: 523, dur: 0.1, gain: 0.3, when: 0.09 });
    tone({ freq: 659, dur: 0.1, gain: 0.3, when: 0.18 });
    tone({ freq: 784, dur: 0.25, gain: 0.35, when: 0.27 });
  },
  page: () => noise({ dur: 0.15, gain: 0.12, freq: 2400 }),
  // a deed's time coming: two soft bell notes, falling
  remind: () => {
    tone({ freq: 988, dur: 0.5, gain: 0.22 });
    tone({ freq: 740, dur: 0.8, gain: 0.2, when: 0.28 });
  },
  // a door on its hinges. vol: how near it is (1 his own door in his hand,
  // less a neighbour's across the green)
  creak: (vol = 1) => {
    tone({ freq: 160, to: 70, type: 'sawtooth', dur: 0.3, gain: 0.12 * vol });
    noise({ dur: 0.12, gain: 0.08 * vol, freq: 600 });
  },
  // ...and pulled to: the leaf meeting its frame
  shut: (vol = 1) => {
    tone({ freq: 115, to: 58, dur: 0.09, gain: 0.22 * vol });
    noise({ dur: 0.05, gain: 0.12 * vol, freq: 340 });
  },
  // knuckles on a plank door: three raps, wood with a hollow room behind it.
  // vol: how near it is (1 his own hand at the door; less, a knock heard across a yard)
  knock: (vol = 1) => {
    for (const when of [0, 0.2, 0.4]) {
      tone({ freq: 185, to: 105, type: 'triangle', dur: 0.06, gain: 0.34 * vol, when });
      noise({ dur: 0.035, gain: 0.2 * vol, freq: 760, when });
    }
  },
  // a great stone dragged aside over `seconds`, as loud as it is near (vol 0…1):
  // a low rumble that comes and goes under short gritty bursts, never even —
  // stone catching on stone. (Its stop at the end is the caller's: shut or thud.)
  grind: (vol = 1, seconds = 2.6) => {
    if (vol <= 0.01) return;
    const len = Math.min(8, Math.max(0.2, seconds));
    for (let t = 0; t < len; t += 0.16 + Math.random() * 0.08) {
      const f = 46 + Math.random() * 14;
      tone({ freq: f, to: f * 0.8, type: 'sawtooth', dur: 0.32, gain: (0.07 + Math.random() * 0.05) * vol, when: t });
    }
    for (let t = 0.03; t < len; t += 0.07 + Math.random() * 0.05) {
      if (Math.random() < 0.22) continue; // (a catch: the stone sticks a moment, then gives)
      noise({ dur: 0.09 + Math.random() * 0.06, gain: (0.08 + Math.random() * 0.08) * vol, freq: 180 + Math.random() * 260, when: t });
    }
  },
  // a footfall on earth: a short low scuff, never quite the same twice
  step: (weight = 0.5) => {
    noise({ dur: 0.05 + 0.02 * weight, gain: 0.05 + 0.1 * weight, freq: 260 + Math.random() * 180 });
    tone({ freq: 95 + Math.random() * 25, to: 55, dur: 0.05, gain: 0.04 + 0.08 * weight });
  },
  // both feet down out of a leap: a thump with some grit in it
  land: (weight = 1) => {
    tone({ freq: 110, to: 42, dur: 0.13, gain: 0.3 * weight });
    noise({ dur: 0.1, gain: 0.22 * weight, freq: 320 });
    noise({ dur: 0.06, gain: 0.1 * weight, freq: 900, when: 0.02 });
  },
  // a hoof coming down on earth, as loud as it is near (vol 0…1): a hollow knock with a little grit, a forefoot a touch higher
  hoof: (vol = 0.5, fore = false) => {
    const f = (fore ? 150 : 120) + Math.random() * 30;
    tone({ freq: f, to: f * 0.45, type: 'triangle', dur: 0.07, gain: 0.18 * vol });
    noise({ dur: 0.04, gain: 0.08 * vol, freq: 420 + Math.random() * 160 });
  },
  hurt: () => tone({ freq: 200, to: 90, type: 'sawtooth', dur: 0.15, gain: 0.3 }),
  // field work: the hoe biting earth, seed pattering down, the sickle through straw
  dig: () => {
    tone({ freq: 95, to: 48, dur: 0.08, gain: 0.22 });
    noise({ dur: 0.08, gain: 0.16, freq: 480 + Math.random() * 120 });
  },
  sow: () => noise({ dur: 0.14, gain: 0.07, freq: 3000 + Math.random() * 600 }),
  // a neighbour at work in a yard, as loud as it is near (vol 0…1): an axe in wood, a mallet's tap, a hoe in earth
  chop: (vol = 1) => {
    tone({ freq: 230, to: 95, type: 'triangle', dur: 0.07, gain: 0.3 * vol });
    noise({ dur: 0.045, gain: 0.2 * vol, freq: 1100 + Math.random() * 200 });
  },
  tap: (vol = 1) => {
    tone({ freq: 340, to: 190, type: 'triangle', dur: 0.045, gain: 0.2 * vol });
    noise({ dur: 0.03, gain: 0.1 * vol, freq: 1500 });
  },
  hoe: (vol = 1) => {
    tone({ freq: 95, to: 48, dur: 0.08, gain: 0.2 * vol });
    noise({ dur: 0.08, gain: 0.14 * vol, freq: 480 + Math.random() * 120 });
  },
  reap: () => noise({ dur: 0.11, gain: 0.15, freq: 1700 + Math.random() * 300 }),
  // water thrown up. size 0..1: a slap (a foot wading, a head breaking the
  // surface) … a plunge (in off the rock): the bigger, the longer, lower and
  // louder, with a gulp under it and drops falling back after
  splash: (size = 0.5) => {
    const s = Math.min(1, Math.max(0.05, size));
    noise({ dur: 0.08 + 0.45 * s, gain: 0.12 + 0.3 * s, freq: 900 - 300 * s }); // the water's body thrown up
    noise({ dur: 0.05 + 0.3 * s, gain: 0.06 + 0.14 * s, freq: 2600 + Math.random() * 400, when: 0.02 }); // the spray
    if (s > 0.35) {
      tone({ freq: 150, to: 45, dur: 0.18 + 0.2 * s, gain: 0.25 * s }); // the plunge's gulp
      const drops = Math.round(3 + 5 * s);
      for (let i = 0; i < drops; i++) {
        tone({ freq: 900 + Math.random() * 900, to: 1500 + Math.random() * 700, dur: 0.04, gain: 0.05 * s, when: 0.25 + Math.random() * 0.5 * s });
      }
    }
  },
  // one stroke through the water: a soft swish (strength 0..1: treading … the crawl)
  stroke: (strength = 0.6) => {
    noise({ dur: 0.22, gain: 0.03 + 0.06 * strength, freq: 700 + Math.random() * 250 });
    noise({ dur: 0.12, gain: 0.02 + 0.03 * strength, freq: 1600, when: 0.08 });
  },
  // The bells of a crowning, rung in the opening's dream. They ring on a bus
  // of their own so the waking can cut them off mid-peal: the hush is returned.
  bells: () => {
    if (!ctx) return () => {};
    const bus = ctx.createGain();
    bus.connect(master);
    PEAL.forEach((freq, i) => bell(freq, i * 0.42, bus));
    return () => bus.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  },

  // ---------- the arts of the Five Paths, and what they are used on (v5; five since The Five Virtues) ----------
  // art(name, k): the sound an art makes (src/combat/arts.js names them); k its loudness
  art: (name, k = 1) => (ART_SOUNDS[name] ?? ART_SOUNDS.cast)(k),
  // a wolf: a snarl as it comes, a yelp struck, a howl from the pack's leader
  growl: (vol = 1) => {
    tone({ freq: 95 + Math.random() * 20, to: 70, type: 'sawtooth', dur: 0.32, gain: 0.16 * vol });
    noise({ dur: 0.3, gain: 0.07 * vol, freq: 420 });
  },
  yelp: (vol = 1) => tone({ freq: 760, to: 420, type: 'triangle', dur: 0.14, gain: 0.24 * vol }),
  howl: (vol = 1) => {
    tone({ freq: 300, to: 520, type: 'triangle', dur: 0.5, gain: 0.16 * vol });
    tone({ freq: 520, to: 380, type: 'triangle', dur: 1.1, gain: 0.16 * vol, when: 0.48 });
  },
  // the boar: a grunt, and a squeal struck
  grunt: (vol = 1) => {
    tone({ freq: 82, to: 55, type: 'sawtooth', dur: 0.24, gain: 0.22 * vol });
    noise({ dur: 0.2, gain: 0.1 * vol, freq: 300 });
  },
  squeal: (vol = 1) => tone({ freq: 620, to: 980, type: 'sawtooth', dur: 0.22, gain: 0.14 * vol }),
  // steel and wood meeting; a man hit
  clash: (vol = 1) => {
    noise({ dur: 0.07, gain: 0.26 * vol, freq: 3200 });
    tone({ freq: 1400 + Math.random() * 300, to: 900, type: 'triangle', dur: 0.12, gain: 0.1 * vol });
  },
  oof: (vol = 1) => tone({ freq: 170, to: 95, type: 'sawtooth', dur: 0.16, gain: 0.2 * vol }),
  // the hour struck on Martia's clock tower: the jack's hammer on a bronze plate — the knock, a low hum and the
  // plate's two off-key overtones dying fast. ONE blow, never a peal: a civic clock, not a bell calling anyone
  // (RULINGS R37; the caller keeps it silent in quiet mode). vol 0…1, fainter with distance.
  strike: (vol = 1) => {
    if (vol <= 0.01) return;
    noise({ dur: 0.05, gain: 0.18 * vol, freq: 650 });
    tone({ freq: 174, to: 171, dur: 2.2, gain: 0.26 * vol });
    tone({ freq: 404, dur: 1.1, gain: 0.1 * vol, type: 'triangle' });
    tone({ freq: 713, dur: 0.45, gain: 0.05 * vol });
  },
  glassNote: (n) => {
    const freq = [392, 494, 587][n];
    tone({ freq, dur: 1.5, gain: 0.28 });
    tone({ freq: freq * 2.01, dur: 0.54, gain: 0.09 });
  },
  // a horn blown: the militia called, a parley asked
  horn: () => {
    tone({ freq: 196, to: 196, type: 'sawtooth', dur: 0.5, gain: 0.14 });
    tone({ freq: 196, to: 294, type: 'sawtooth', dur: 1.2, gain: 0.16, when: 0.5 });
  },
  // a lesson learned: three rising notes, plainer than a level's
  learned: () => {
    [392, 523, 659].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.2, gain: 0.3, when: i * 0.1 }));
  },
  // the crown set on his head
  fanfare: () => {
    [392, 392, 523, 659, 784].forEach((f, i) => tone({ freq: f, type: 'sawtooth', dur: i === 4 ? 0.9 : 0.16, gain: 0.13, when: i * 0.17 }));
    [523, 659, 784].forEach((f) => tone({ freq: f, type: 'triangle', dur: 1.4, gain: 0.12, when: 0.7 }));
  },

  // The Great Theater (src/scene/campus/theater.js): a short tune from the stage, a hand of applause, the bell
  // before the curtain. vol 0…1: the theater asks quietly, and more quietly the farther he is from the stage.
  stageTune: (name, vol = 1) => {
    const tune = STAGE_TUNES[name];
    if (!tune || vol <= 0.01) return;
    let at = 0;
    for (const [note, beats, voice] of tune.notes) {
      const dur = beats * tune.beat;
      if (note) {
        const freq = noteFreq(note);
        tone({ freq, type: voice ?? tune.type, dur: dur * 1.6, gain: 0.22 * vol, when: at });
        if (tune.under) tone({ freq: freq / 2, type: 'sine', dur: dur * 1.2, gain: 0.08 * vol, when: at });
      }
      if (tune.drum && Math.round(at / tune.beat) % 2 === 0) noise({ dur: 0.07, gain: 0.12 * vol, freq: 180, when: at });
      at += dur;
    }
  },
  applause: (vol = 1) => {
    if (vol <= 0.01) return;
    for (let i = 0; i < 26; i++) noise({ dur: 0.03 + Math.random() * 0.03, gain: (0.06 + Math.random() * 0.06) * vol, freq: 1400 + Math.random() * 2200, when: Math.random() * 2.2 * (0.5 + 0.5 * Math.random()) });
  },
  stageBell: (vol = 1) => {
    if (vol <= 0.01) return;
    for (let i = 0; i < 3; i++) tone({ freq: 880, dur: 0.7, gain: 0.12 * vol, when: i * 0.5 });
  },
};

const ART_SOUNDS = {
  cast: (k) => {
    tone({ freq: 520, to: 1040, type: 'triangle', dur: 0.16, gain: 0.16 * k });
    noise({ dur: 0.14, gain: 0.08 * k, freq: 2600 });
  },
  whoosh: (k) => {
    noise({ dur: 0.2, gain: 0.26 * k, freq: 700 });
    noise({ dur: 0.12, gain: 0.12 * k, freq: 2100, when: 0.04 });
  },
  twang: (k) => {
    tone({ freq: 240, to: 120, type: 'square', dur: 0.09, gain: 0.14 * k });
    noise({ dur: 0.05, gain: 0.2 * k, freq: 1800 });
  },
  throw: (k) => noise({ dur: 0.16, gain: 0.14 * k, freq: 900 }),
  boom: (k) => {
    tone({ freq: 120, to: 38, type: 'sine', dur: 0.5, gain: 0.5 * k });
    noise({ dur: 0.4, gain: 0.32 * k, freq: 380 });
  },
  thud: (k) => {
    tone({ freq: 110, to: 45, type: 'sine', dur: 0.26, gain: 0.45 * k });
    noise({ dur: 0.16, gain: 0.2 * k, freq: 500 });
  },
  force: (k) => {
    tone({ freq: 90, to: 260, type: 'sine', dur: 0.2, gain: 0.34 * k });
    noise({ dur: 0.24, gain: 0.2 * k, freq: 600 });
  },
  zap: (k) => {
    noise({ dur: 0.1, gain: 0.3 * k, freq: 4200 });
    tone({ freq: 1800, to: 220, type: 'sawtooth', dur: 0.16, gain: 0.12 * k });
    noise({ dur: 0.5, gain: 0.14 * k, freq: 260, when: 0.06 });
  },
  flame: (k) => {
    for (let i = 0; i < 5; i++) noise({ dur: 0.36, gain: 0.11 * k, freq: 500 + Math.random() * 500, when: i * 0.28 });
  },
  shout: (k) => {
    tone({ freq: 210, to: 150, type: 'sawtooth', dur: 0.42, gain: 0.3 * k });
    tone({ freq: 315, to: 220, type: 'sawtooth', dur: 0.42, gain: 0.16 * k });
    noise({ dur: 0.3, gain: 0.1 * k, freq: 1100 });
  },
  ward: (k) => {
    tone({ freq: 660, to: 990, type: 'sine', dur: 0.5, gain: 0.18 * k });
    tone({ freq: 990, to: 1320, type: 'sine', dur: 0.6, gain: 0.1 * k, when: 0.1 });
  },
  clink: (k) => {
    for (let i = 0; i < 4; i++) tone({ freq: 2200 + Math.random() * 1400, type: 'triangle', dur: 0.05, gain: 0.08 * k, when: i * 0.04 + Math.random() * 0.03 });
  },
  set: (k) => {
    tone({ freq: 150, to: 80, type: 'triangle', dur: 0.12, gain: 0.3 * k });
    noise({ dur: 0.1, gain: 0.14 * k, freq: 700, when: 0.02 });
  },
  snap: (k) => {
    noise({ dur: 0.05, gain: 0.34 * k, freq: 3000 });
    tone({ freq: 900, to: 300, type: 'square', dur: 0.07, gain: 0.12 * k });
  },
};

// The stage's tunes: [note, beats, voice?] — a note as 'C4', 'F#5', or null for a rest
const NOTE = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
function noteFreq(n) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  if (!m) return 440;
  const semis = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) - 4) * 12;
  return 440 * Math.pow(2, semis / 12);
}
const STAGE_TUNES = {
  // a jaunty lute for the play's scenes
  play: { beat: 0.22, type: 'triangle', notes: [['G4', 1], ['B4', 1], ['D5', 2], ['B4', 1], ['C5', 1], ['A4', 2], ['F#4', 1], ['A4', 1], ['G4', 3], [null, 1]] },
  // the curtain call
  bow: { beat: 0.2, type: 'triangle', under: true, notes: [['C5', 1], ['E5', 1], ['G5', 2], ['E5', 1], ['G5', 1], ['C6', 4]] },
  // the harp and fiddle's morning tune
  lark: { beat: 0.26, type: 'triangle', under: true, notes: [['D5', 1], ['F#5', 1], ['A5', 1], ['F#5', 1], ['G5', 2], ['E5', 2], ['D5', 1], ['E5', 1], ['F#5', 1], ['E5', 1], ['D5', 4]] },
  // a slow song by the river
  river: { beat: 0.34, type: 'sine', under: true, notes: [['A4', 2], ['C5', 1], ['D5', 1], ['E5', 3], ['D5', 1], ['C5', 2], ['A4', 2], ['G4', 4]] },
  // a fast jig, with the drum under it
  jig: { beat: 0.15, type: 'square', drum: true, notes: [['D5', 1], ['E5', 1], ['F#5', 1], ['D5', 1], ['A5', 2], ['F#5', 1], ['D5', 1], ['G5', 1], ['F#5', 1], ['E5', 1], ['D5', 1], ['E5', 2], ['A4', 2], ['D5', 1], ['E5', 1], ['F#5', 1], ['G5', 1], ['A5', 2], ['D5', 2]] },
  // the juggler's turn
  circus: { beat: 0.14, type: 'square', notes: [['C5', 1], ['E5', 1], ['G5', 1], ['E5', 1], ['C5', 1], ['E5', 1], ['G5', 2], ['A5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 3], [null, 1]] },
  // a sheep's song
  sheep: { beat: 0.22, type: 'triangle', notes: [['C5', 1], ['C5', 1], ['G4', 1], ['A4', 1], ['C5', 2], ['D5', 1], ['E5', 1], ['D5', 2], ['C5', 3], [null, 1]] },
  // under a poem
  soft: { beat: 0.4, type: 'sine', notes: [['E4', 2], ['G4', 2], ['B4', 2], ['A4', 3], ['G4', 1], ['E4', 4]] },
  // the dancers' tune, drummed
  dance: { beat: 0.18, type: 'triangle', drum: true, notes: [['G4', 1], ['A4', 1], ['B4', 2], ['D5', 2], ['B4', 1], ['A4', 1], ['G4', 2], ['E4', 2], ['G4', 1], ['B4', 1], ['A4', 4]] },
  // the debate's fanfare
  fanfare: { beat: 0.16, type: 'square', notes: [['C5', 1], ['C5', 1], ['C5', 1], ['G5', 3], ['E5', 1], ['G5', 1], ['C6', 4]] },
};
