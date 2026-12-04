// ACOU 303 — Audio Engineering & Electroacoustics. Professor Marisol Quispe, the
// Echo Room, in the Proving Works. Four lessons and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acou303-1',
    title: 'Microphones and loudspeakers',
    minutes: 13,
    goals: [
      'Explain how dynamic and condenser microphones turn sound into voltage',
      'Choose a microphone by its polar pattern and sensitivity',
      'Estimate the sound level a loudspeaker makes from its sensitivity and power',
    ],
    steps: [
      {
        say: 'Welcome back to the Echo Room. Every recording starts and ends with two devices that convert energy: a microphone and a loudspeaker.',
        board: {
          title: 'Microphones and loudspeakers',
          lines: [
            'Transducers: one form of energy into another',
            'Dynamic and condenser microphones',
            'Polar patterns and sensitivity',
            'The moving-coil loudspeaker',
          ],
        },
      },
      { say: 'A microphone turns air pressure into voltage. A loudspeaker does the reverse. Both are transducers, built mostly from magnets and capacitors.' },
      {
        say: 'The dynamic microphone is the simplest. A light diaphragm carries a coil that moves in a magnet’s field. A moving wire in a field makes a voltage.',
        board: {
          title: 'Dynamic microphone',
          lines: [
            'Diaphragm + coil moving in a magnetic field',
            'Faraday: e = B · l · v',
            'No power needed. Rugged. Handles very loud sound.',
            'Used on stage, on drums, on guitar amps',
          ],
        },
      },
      {
        say: 'The condenser microphone works differently. The diaphragm and a fixed plate form a capacitor. Sound changes the gap, which changes the capacitance.',
        board: {
          title: 'Condenser microphone',
          lines: [
            'Diaphragm + backplate = a capacitor',
            'A bias voltage across it turns gap changes into signal',
            'Studio mics get +48 V phantom power from the mixer',
            'More sensitive, more detail at high frequencies',
          ],
        },
      },
      { say: 'Phantom power rides down the same XLR cable as the audio. A dynamic mic ignores it. A studio condenser is dead without it.' },
      {
        say: 'A microphone also listens in a pattern. The polar pattern shows how sensitivity changes with the direction the sound comes from.',
        board: {
          title: 'Polar patterns',
          lines: [
            'Omni: hears all directions equally',
            'Cardioid: hears front, rejects the back',
            'Figure-8: hears front and back, rejects the sides',
            'Close to a cardioid, bass swells: proximity effect',
          ],
        },
      },
      {
        check: {
          ask: 'You plug a studio condenser microphone into a mixer. The channel meter stays dead, though the cable is fine. What is the likely fix?',
          replies: [
            'Turn on +48 V phantom power for that channel',
            'Switch the polar pattern to omni',
            'Move the microphone further away',
            'Swap the microphone for a speaker',
          ],
          right: 0,
          why: 'A condenser needs bias power, which phantom power supplies. Changing the pattern or distance cannot wake a mic that has no power at all.',
        },
      },
      {
        say: 'How much voltage comes out? That is sensitivity, in millivolts per pascal. A pressure of 1 Pa is 94 dB SPL; check it with the Fundamentals formula.',
        board: {
          title: 'Microphone sensitivity',
          lines: [
            '1 Pa = 94 dB SPL',
            'Sensitivity S in mV/Pa: output = S × p',
            'S = 10 mV/Pa, 94 dB SPL → 10 mV',
            'At 74 dB SPL (p = 0.1 Pa): 1 mV',
            'Dynamic mics ≈ 2 mV/Pa; condenser ≈ 10 to 20 mV/Pa',
          ],
        },
      },
      { say: 'A mixer’s preamp lifts that tiny voltage to a useful level. A voice on a dynamic mic may make under a millivolt, so preamp noise matters.' },
      { say: 'Now the loudspeaker. It is a microphone run backward. A coil in a magnetic field carries current, and the force F = B l I pushes a cone.' },
      { say: 'A big woofer moves enough air for bass, and a small tweeter handles treble. A crossover filter sends each driver only the band it can handle.' },
      {
        say: 'A speaker’s sensitivity is the level it makes at 1 meter with 1 watt. Then power and distance follow the decibel rules you already know.',
        board: {
          title: 'How loud will it be?',
          lines: [
            'SPL = S + 10 log10(P) − 20 log10(d)    (open space)',
            'S = sensitivity in dB at 1 W, 1 m',
            'Example: S = 90 dB, P = 100 W, d = 4 m',
            '90 + 20 − 12 = 98 dB',
          ],
        },
      },
      {
        check: {
          ask: 'A speaker makes 90 dB at 1 W and 1 m. You raise the amplifier from 10 W to 20 W. What happens to the level?',
          replies: ['It doubles to 180 dB', 'It rises about 3 dB', 'It rises about 6 dB', 'It rises about 10 dB'],
          right: 1,
          why: 'Doubling power is +3 dB, the same rule as for intensity. The speaker is 3 dB louder, not twice as loud. It takes about 10 dB to sound twice as loud.',
        },
      },
      { pause: 'Questions so far? The mix of volts, pascals and decibels is a lot at once.' },
      { say: 'Teo has a pair of microphones and a speaker set up at the mixing desk. Come over and hear the difference yourself.' },
      {
        lab: {
          title: 'Two microphones at the mixing desk',
          at: 2,
          intro: 'Come to the mixing desk. Teo has a dynamic and a condenser microphone plugged in, and the phantom power switch is off. Try them in turn.',
          steps: [
            {
              do: 'Plug in the condenser and speak into it',
              see: 'The meter does not move. The condenser has no bias voltage with phantom power off.',
            },
            {
              do: 'Switch on +48 V phantom power',
              see: 'After a short pop the meter wakes up and your voice shows clearly, with a lot of detail at the top end. Plug in the dynamic mic: it worked all along without power.',
            },
            {
              do: 'Speak from behind the cardioid microphone',
              ask: 'You talk into the back of a cardioid microphone from the same distance. What does the meter do?',
              replies: ['Rises', 'Drops sharply', 'Stays the same'],
              right: 1,
              why: 'A cardioid is least sensitive to sound from the rear, so the meter falls a lot. Real mics reject the back by about 20 dB or more, not infinitely.',
            },
            {
              do: 'Speak from 30 cm, then from 3 cm',
              ask: 'Moving very close to the cardioid mic, what happens to the bass in your voice?',
              replies: ['It gets thinner', 'It swells, which is the proximity effect', 'It does not change'],
              right: 1,
              why: 'Directional microphones boost low frequencies at close range. Singers use this on purpose for warmth, and engineers cut it with a high-pass filter when it is too much.',
            },
          ],
          record: 'In your own words: how you would choose between a dynamic and a condenser mic for a loud guitar amp and for a quiet voice.',
          after: 'Dynamic for loud and rough, condenser for quiet and detailed. You will hear that choice on a thousand records.',
        },
      },
      {
        solve: {
          title: 'How many millivolts?',
          prompt: 'A microphone has a sensitivity of 10 mV/Pa. A voice reaches it at 80 dB SPL. With p0 = 20 µPa, what voltage does the microphone produce, in millivolts?',
          answer: 2,
          tolerance: 0.05,
          unit: 'mV',
          hints: [
            'Convert 80 dB SPL to pascals: p = 20 µPa × 10^(80/20).',
            '10^4 = 10,000, so p = 0.2 Pa. Then multiply by 10 mV/Pa.',
          ],
          solution: 'p = 0.00002 × 10^(80/20) = 0.00002 × 10,000 = 0.2 Pa. Output = 10 mV/Pa × 0.2 Pa = 2 mV. Check: 94 dB gives 10 mV and 80 dB is 14 dB lower, a factor of five in pressure.',
          after: 'Two millivolts. A line-level signal is hundreds of times bigger, which is the preamp’s job.',
        },
      },
      {
        solve: {
          title: 'How loud is the loudspeaker?',
          prompt: 'A speaker has a sensitivity of 87 dB at 1 W and 1 m. It is fed 50 W and you stand 4 m away in open space. What is the level, to the nearest dB?',
          answer: 92,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'Power gain: 10 log10(50) = 17 dB. Distance loss: 20 log10(4) = 12 dB.',
            '87 + 17 − 12.',
          ],
          solution: 'SPL = 87 + 10 log10(50) − 20 log10(4) = 87 + 16.99 − 12.04 = 91.95, about 92 dB. Indoors the level would be higher, because reverberation adds to the direct sound.',
          after: 'About 92 dB. Loud, but short of the 100 dBA where hearing damage comes in 15 minutes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a dynamic microphone, a condenser microphone and a loudspeaker each convert energy.',
          example: 'A dynamic mic moves a coil in a magnet to make voltage. A condenser mic changes capacitance under bias. A speaker sends current through a coil in a magnet to push a cone.',
        },
      },
    ],
    recap: [
      'A dynamic mic makes voltage from a coil moving in a magnetic field. A condenser mic varies a capacitor and needs bias, usually +48 V phantom power.',
      'Cardioid mics reject the rear and swell in bass up close. Sensitivity in mV/Pa gives voltage: 1 Pa, 94 dB SPL, is S millivolts.',
      'A speaker is the reverse: F = B l I moves a cone. Level = S + 10 log10(P) − 20 log10(d) in open space.',
    ],
    words: [
      { term: 'transducer', means: 'A device that converts one form of energy into another' },
      { term: 'dynamic microphone', means: 'A mic where a coil moves in a magnetic field to produce voltage' },
      { term: 'condenser microphone', means: 'A capacitor mic that needs a bias voltage, such as phantom power' },
      { term: 'phantom power', means: '+48 V sent down a microphone cable to power a condenser mic' },
      { term: 'polar pattern', means: 'How a microphone’s sensitivity changes with the direction of the sound' },
      { term: 'proximity effect', means: 'The bass boost of a directional microphone used very close to the source' },
      { term: 'sensitivity', means: 'Output per input: a mic’s mV per pascal, or a speaker’s dB at 1 W and 1 m' },
    ],
    homework: {
      deed: 'Record your voice at two distances and compare the levels',
      how: 'Open the free program Audacity and record yourself saying the same sentence at the same volume from 10 cm and again from 20 cm away from your phone or laptop microphone. Compare the peak levels. In a quiet room the level at 20 cm should be about 6 dB lower. Also look up your headphones’ sensitivity and impedance in their specs.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acou303-2',
    title: 'Digital audio: sampling and quantization',
    minutes: 14,
    goals: [
      'Explain sampling and choose a sample rate with the Nyquist rule',
      'Predict where an aliased tone lands',
      'Relate bit depth to dynamic range, and compute file size and bit rate',
    ],
    steps: [
      {
        say: 'Last time we got sound into a wire as a voltage. A computer holds numbers, not curves. Today: how a curve becomes numbers, and how many you need.',
        board: {
          title: 'Digital audio',
          lines: [
            'Sampling: measure the voltage at regular instants',
            'Nyquist: sample at more than twice the top frequency',
            'Aliasing: what goes wrong if you do not',
            'Quantization and bit depth',
          ],
        },
      },
      { say: 'Sampling means reading the voltage at fixed times. The sample rate is how many readings per second. CDs use 44,100 per second, written 44.1 kilohertz.' },
      {
        say: 'You might think you lose what happens between samples. You do not, if you sample fast enough. That is the Nyquist theorem.',
        board: {
          title: 'The Nyquist rule',
          lines: [
            'Sample rate fs must exceed 2 × the highest frequency',
            'fs / 2 is the Nyquist frequency',
            'Hearing tops out near 20 kHz, so fs > 40 kHz',
            'CD: 44.1 kHz.  Video and most studios: 48 kHz.',
          ],
        },
      },
      { say: 'Why 44.1 and not exactly 40? Real filters are not perfect. The extra room lets the anti-aliasing filter fall off gently between 20 and 22 kilohertz.' },
      {
        say: 'What if a tone is above the Nyquist frequency? It does not vanish. It folds back down as a false lower tone. That is aliasing, and it sounds terrible.',
        board: {
          title: 'Aliasing',
          lines: [
            'A tone at f above fs/2 appears at |f − k · fs|',
            'Choose the whole number k that lands in 0 to fs/2',
            'fs = 16 kHz, tone 10 kHz → appears at 6 kHz',
            'The fix: filter out everything above fs/2 BEFORE sampling',
          ],
        },
      },
      {
        check: {
          ask: 'A converter samples at 20 kHz. A 13 kHz tone enters with no filter in front. Where does it appear?',
          replies: ['13 kHz', '7 kHz', '3 kHz', '33 kHz'],
          right: 1,
          why: 'The Nyquist frequency is 10 kHz, so 13 kHz is too high. It lands at |13 − 20| = 7 kHz. Once it is sampled, no filter can tell it from a real 7 kHz tone.',
        },
      },
      { say: 'So every converter has an analog filter before the sampler, the anti-aliasing filter. On the way out, a similar filter smooths the steps.' },
      {
        say: 'Sampling fixes the time axis. Quantization fixes the height. Each sample is rounded to one of a fixed set of levels. Bit depth sets how many.',
        board: {
          title: 'Quantization and bit depth',
          lines: [
            'N bits give 2^N levels',
            '16 bits: 65,536 levels.  24 bits: 16.8 million.',
            'Rounding leaves a small error: quantization noise',
            'Dynamic range ≈ 6.02 N + 1.76 dB for a full-scale sine',
          ],
        },
      },
      {
        say: 'Each extra bit doubles the number of levels, which halves the step size, which is 6 decibels less noise. That is the rule behind the formula.',
        board: {
          title: 'What that gives',
          lines: [
            '8 bits: 6.02 × 8 + 1.76 ≈ 50 dB',
            '16 bits: 6.02 × 16 + 1.76 ≈ 98 dB',
            '24 bits: 6.02 × 24 + 1.76 ≈ 146 dB',
            'A quiet room’s noise floor is about 20 to 30 dB SPL',
          ],
        },
      },
      { say: 'Real converters fall short of 146 dB, since analog circuits have noise too. But 24 bits means you never need to record near the top.' },
      {
        check: {
          ask: 'A 16-bit recording is changed to 8 bits. About how much dynamic range is lost?',
          replies: ['About 8 dB', 'About 24 dB', 'About 48 dB', 'About 96 dB'],
          right: 2,
          why: 'Each bit is worth about 6 dB, and 8 bits are gone: 8 × 6.02 ≈ 48 dB. The range falls from about 98 dB to about 50 dB.',
        },
      },
      { say: 'Bits and samples both cost space. CD quality balances them: enough bits to bury the noise below a room’s noise floor, enough samples to pass 20 kHz.' },
      { pause: 'Questions? Nyquist and aliasing look odd at first. Ask me now.' },
      { say: 'Teo has a sound program on the mixing desk where we can change the sample rate and the bit depth live. Come hear what goes wrong.' },
      {
        lab: {
          title: 'Breaking digital audio on purpose',
          at: 2,
          intro: 'Come to the mixing desk. Teo’s program sets the sample rate and bit depth, with its input filter off. We will push past the limit and listen.',
          steps: [
            {
              do: 'Set the sample rate to 16 kHz and sweep a tone up from 1 kHz',
              see: 'The pitch climbs steadily to 8 kHz, then turns around and starts to fall, although the tone keeps rising. The Nyquist frequency is 8 kHz.',
            },
            {
              do: 'Stop the sweep at 10 kHz',
              ask: 'The sample rate is 16 kHz. What pitch do you hear?',
              replies: ['10 kHz', '6 kHz', '26 kHz'],
              right: 1,
              why: 'A 10 kHz tone is above the 8 kHz Nyquist frequency. It folds to |10 − 16| = 6 kHz. The converter cannot tell the difference.',
            },
            {
              do: 'Set it back to 48 kHz and drop the bit depth to 4 bits',
              see: 'A quiet fade-out turns grainy. The tail is distorted, buzzing and steppy, with a harsh crunch instead of a smooth fade.',
            },
            {
              do: 'Estimate the range at 8 bits',
              ask: 'With 8 bits, about how many dB of dynamic range are there?',
              replies: ['About 25 dB', 'About 50 dB', 'About 98 dB'],
              right: 1,
              why: '6.02 × 8 + 1.76 ≈ 50 dB. Each bit adds about 6 dB, so 8 bits give roughly half of the 16-bit range.',
            },
            {
              do: 'Switch on dither',
              see: 'The crunch turns into a faint, steady hiss. Dither adds a little random noise before rounding, so the error stops sounding like distortion and the fade stays smooth.',
            },
          ],
          record: 'In your own words: why do you filter before sampling, and why is a little noise (dither) better than distortion?',
          after: 'Dither is added once, at the very last step, when you reduce the bit depth for release.',
        },
      },
      {
        say: 'Last piece: how big is digital audio? It is just a count. Samples per second times bits per sample times channels. That is the bit rate.',
        board: {
          title: 'Bit rate and file size',
          lines: [
            'bit rate = fs × bits × channels',
            'CD: 44,100 × 16 × 2 = 1,411,200 bits/s',
            'bytes = bit rate × seconds / 8',
            '1 minute of CD audio: 1,411,200 × 60 / 8 ≈ 10.6 MB',
          ],
        },
      },
      {
        solve: {
          title: 'Where does the alias land?',
          prompt: 'A converter samples at 44,100 Hz with no anti-aliasing filter. A 30,000 Hz tone gets in. At what frequency, in Hz, does it appear?',
          answer: 14100,
          tolerance: 50,
          unit: 'Hz',
          hints: [
            'The Nyquist frequency is 22,050 Hz, so 30,000 Hz is too high.',
            'The alias is |f − fs| = |30,000 − 44,100|.',
          ],
          solution: 'The Nyquist frequency is 44,100 / 2 = 22,050 Hz. 30,000 Hz is above it, so it folds to |30,000 − 44,100| = 14,100 Hz. You would hear a clear 14.1 kHz tone that was never in the music.',
          after: 'A phantom whistle at 14.1 kHz. It is why every converter has a filter in front.',
        },
      },
      {
        solve: {
          title: 'How big is a recording?',
          prompt: 'Stereo audio at 48,000 samples per second, 24 bits per sample, is recorded for 1 minute. How big is the file in megabytes (1 MB = 1,000,000 bytes), ignoring the header?',
          answer: 17.28,
          tolerance: 0.05,
          unit: 'MB',
          hints: [
            'Bytes per sample: 24 bits = 3 bytes. Two channels, so 6 bytes per sample time.',
            '48,000 × 6 = 288,000 bytes each second. Times 60 seconds.',
          ],
          solution: 'Bytes per second = 48,000 × 3 × 2 = 288,000. For 60 seconds: 288,000 × 60 = 17,280,000 bytes, or 17.28 MB. A three-minute song at this quality is about 52 MB.',
          after: 'Nearly 17 MB a minute. This is why people compress audio to share it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are sample rate and bit depth, and what goes wrong if either is too low?',
          look: ['sample rate', 'bit depth', 'aliasing', 'noise', 'Nyquist'],
          model: 'Sample rate is how many measurements per second, and it must be more than twice the top frequency or aliasing folds high tones down. Bit depth is how finely each measurement is rounded, and too few bits give more quantization noise and distortion.',
        },
      },
    ],
    recap: [
      'Sampling must be faster than twice the top frequency (Nyquist). A tone above fs/2 folds back to |f − fs| as an alias, so filter before sampling.',
      'Each bit adds about 6 dB of range: 6.02 N + 1.76 dB. 16 bits give about 98 dB, 24 bits about 146. Dither turns rounding distortion into steady hiss.',
      'Bit rate is fs × bits × channels. CD audio is 1,411,200 bits per second, about 10.6 MB a minute.',
    ],
    words: [
      { term: 'sample rate', means: 'How many times per second the signal is measured, in hertz' },
      { term: 'Nyquist frequency', means: 'Half the sample rate, the highest frequency that can be captured' },
      { term: 'aliasing', means: 'A tone above the Nyquist frequency folding down to a false lower pitch' },
      { term: 'bit depth', means: 'How many bits each sample uses, which sets the number of levels' },
      { term: 'quantization noise', means: 'The small error from rounding each sample to a fixed level' },
      { term: 'dither', means: 'Tiny random noise added before rounding so errors sound like hiss' },
      { term: 'bit rate', means: 'Bits per second of audio: sample rate × bit depth × channels' },
    ],
    homework: {
      deed: 'Compare predicted and real sizes of two audio files',
      how: 'In Audacity, record 10 seconds of mono sound. Export it as a WAV at 44,100 Hz and 16-bit, then again at 8,000 Hz and unsigned 8-bit. Predict each size: rate × bytes per sample × 10 seconds (plus a small header). Check the sizes in your file manager. Listen to both and describe what the lower rate and depth took away.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acou303-3',
    title: 'Filters, equalizers and effects',
    minutes: 14,
    goals: [
      'Compute the cutoff frequency and attenuation of a simple RC filter',
      'Use an equalizer’s frequency, gain and Q to fix a problem',
      'Set a compressor and work out its output level',
    ],
    steps: [
      {
        say: 'Last time we turned sound into numbers. Now we shape it. Every EQ, bass boost and guitar pedal is a filter or an effect built from a few simple ideas.',
        board: {
          title: 'Filters, equalizers and effects',
          lines: [
            'Filters: low-pass, high-pass, band-pass, notch',
            'The RC filter and its cutoff frequency',
            'Equalizers: frequency, gain, Q',
            'Compressors and delay',
          ],
        },
      },
      { say: 'A filter passes some frequencies and cuts others. A low-pass keeps lows, a high-pass keeps highs, a band-pass keeps a band, a notch removes one.' },
      {
        say: 'You built a filter in Circuits I: a resistor and a capacitor. The capacitor lets high frequencies drain to ground, so only the lows get through.',
        board: {
          title: 'The RC low-pass filter',
          lines: [
            'Cutoff: fc = 1 / ( 2π R C )',
            'At fc the level is down 3 dB',
            '|H| = 1 / √( 1 + (f / fc)² )',
            'One pole: −6 dB per octave above fc',
            'Example: R = 1 kΩ, C = 159 nF → fc ≈ 1 kHz',
          ],
        },
      },
      { say: 'At the cutoff the output is 0.707 of the input, minus 3 decibels. At twice the cutoff, about minus 7. At ten times, minus 20.' },
      {
        check: {
          ask: 'An RC low-pass filter has fc = 1 kHz. About how far down is a 4 kHz tone?',
          replies: ['About 3 dB', 'About 6 dB', 'About 12 dB', 'About 40 dB'],
          right: 2,
          why: '4 kHz is two octaves above fc, and a one-pole filter drops about 6 dB per octave: 12 dB. The exact value is 20 log10(1/√17) = −12.3 dB.',
        },
      },
      {
        say: 'An equalizer is a set of filters you can adjust. A parametric EQ gives you three knobs for each band: where, how much, and how wide.',
        board: {
          title: 'Parametric EQ',
          lines: [
            'Frequency: the center of the band, in Hz',
            'Gain: boost or cut, in dB',
            'Q = center frequency / bandwidth',
            'High Q: narrow notch.  Low Q: broad, gentle shape',
            'Shelves boost or cut everything above or below a point',
          ],
        },
      },
      { say: 'Teo’s advice applies: cut a little at a muddy frequency instead of turning everything else up. Cuts sound natural. Big boosts sound harsh.' },
      {
        say: 'Rules of thumb for a voice: a high-pass near 80 Hz removes rumble. Mud lives around 200 to 400 Hz. Harshness sits around 2 to 5 kHz.',
      },
      {
        say: 'Next, effects. A compressor turns down loud parts to even out the level. Above a threshold, a ratio decides how much of the excess survives.',
        board: {
          title: 'Compressor',
          lines: [
            'Threshold: where compression starts',
            'Ratio 4:1: each 4 dB over the threshold comes out 1 dB over',
            'Attack and release: how fast it grabs and lets go',
            'Example: threshold −20 dBFS, ratio 4:1, input −8 dBFS',
            'Over by 12 dB → output 3 dB over → −17 dBFS',
          ],
        },
      },
      {
        check: {
          ask: 'A compressor has threshold −24 dBFS and ratio 2:1. A peak arrives at −12 dBFS. What level comes out?',
          replies: ['−24 dBFS', '−18 dBFS', '−12 dBFS', '−6 dBFS'],
          right: 1,
          why: 'The peak is 12 dB over the threshold. At 2:1 only half survives: 6 dB over. −24 + 6 = −18 dBFS. The compressor turned the peak down by 6 dB.',
        },
      },
      { pause: 'Questions on filters or the compressor? Ratios confuse people at first.' },
      { say: 'Compressors also have attack and release times. A fast attack catches a drum’s first hit. A slow attack lets the punch through before it clamps.' },
      { say: 'Delay is the simplest effect: play the sound again, a little later. Set the delay to match the beat and it feels part of the music instead of a mess.' },
      {
        say: 'At 120 beats per minute, one beat lasts 60,000 / 120 = 500 milliseconds. An eighth note is half of that: 250 milliseconds.',
      },
      { say: 'Come over to the mixing desk. Teo has a vocal track with a few problems for us to fix.' },
      {
        lab: {
          title: 'Fixing a vocal at the mixing desk',
          at: 2,
          intro: 'Come to the mixing desk. Teo has a voice recording with rumble, mud and uneven level. Let’s fix them with an EQ and a compressor.',
          steps: [
            {
              do: 'Switch on a high-pass filter at 80 Hz',
              see: 'The low rumble from the air conditioning disappears. The voice sounds the same, because its useful energy is far above 80 Hz.',
            },
            {
              do: 'Sweep a narrow +8 dB boost up from 100 Hz to find the mud',
              ask: 'Where does the voice sound boxy and muddy as you sweep?',
              replies: ['Around 250 to 350 Hz', 'Around 8 to 10 kHz', 'Around 30 Hz'],
              right: 0,
              why: 'Mud sits in the low-mid range, roughly 200 to 400 Hz. Teo would cut a few decibels there with a moderate Q instead of boosting something else.',
            },
            {
              do: 'Set a 3 dB cut at 300 Hz and compare',
              see: 'The voice clears up, with more presence and less box. A small cut did more than a big boost anywhere else would have.',
            },
            {
              do: 'Compress at 4:1 with the threshold at −20 dBFS',
              ask: 'A shouted word peaks at −8 dBFS. What is its level after compression?',
              replies: ['−17 dBFS', '−8 dBFS', '−5 dBFS'],
              right: 0,
              why: '12 dB over the threshold at 4:1 leaves 3 dB over: −20 + 3 = −17 dBFS. The loud word is 9 dB quieter, so quiet and loud words now sit closer together.',
            },
            {
              do: 'Add a delay at 250 ms, quietly',
              see: 'At 120 BPM, 250 ms is an eighth note. The echo lands exactly on the beat and adds space without clutter.',
            },
          ],
          record: 'In your own words: the order Teo worked in, and why he cut instead of boosting.',
          after: 'High-pass, cut the mud, then compress. Many professional vocals start with exactly those three steps.',
        },
      },
      {
        solve: {
          title: 'Cutoff of an RC filter',
          prompt: 'A low-pass filter has R = 2,000 Ω and C = 100 nF. Using fc = 1 / (2π R C), what is its cutoff frequency in Hz, to the nearest hertz?',
          answer: 796,
          tolerance: 3,
          unit: 'Hz',
          hints: [
            '100 nF = 100 × 10⁻⁹ F = 1 × 10⁻⁷ F. R × C = 2,000 × 1 × 10⁻⁷ = 2 × 10⁻⁴ s.',
            '2π × 2 × 10⁻⁴ = 1.2566 × 10⁻³. Take the reciprocal.',
          ],
          solution: 'RC = 2,000 × 100 × 10⁻⁹ = 2 × 10⁻⁴ s. fc = 1 / (2π × 2 × 10⁻⁴) = 1 / 0.0012566 = 795.8 Hz, about 796 Hz. Above that, the output falls 6 dB per octave.',
          after: 'About 800 Hz. Lowering R or C raises the cutoff, and raising them lowers it.',
        },
      },
      {
        solve: {
          title: 'Compressor output',
          prompt: 'A compressor has threshold −18 dBFS and ratio 3:1. A peak enters at −6 dBFS. What level in dBFS comes out? Give a negative number.',
          answer: -14,
          tolerance: 0.2,
          unit: 'dBFS',
          hints: [
            'The peak is 12 dB over the threshold. At 3:1, a third of that survives.',
            '12 / 3 = 4 dB over the threshold: −18 + 4.',
          ],
          solution: 'The input is −6 − (−18) = 12 dB over. At 3:1, 12 / 3 = 4 dB over survives. Output = −18 + 4 = −14 dBFS. Gain reduction is 8 dB.',
          after: 'The peak came out 8 dB lower. Quiet material under the threshold is untouched.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a low-pass, a parametric EQ band and a compressor each do to a sound.',
          example: 'A low-pass cuts everything above fc. An EQ band boosts or cuts around one frequency by some gain and width. A compressor turns loud parts down above a threshold.',
        },
      },
    ],
    recap: [
      'A one-pole RC low-pass has fc = 1 / (2π R C), is down 3 dB at fc and falls 6 dB per octave after.',
      'A parametric EQ band has a frequency, a gain and a Q. Cut problems narrowly, boost gently, and high-pass what you do not need.',
      'A compressor above its threshold lets only 1/ratio of the excess through. Delay time in milliseconds for a beat is 60,000 divided by BPM.',
    ],
    words: [
      { term: 'low-pass filter', means: 'A filter that passes frequencies below its cutoff and reduces those above' },
      { term: 'cutoff frequency', means: 'The frequency where a filter is down 3 dB' },
      { term: 'Q', means: 'Center frequency divided by bandwidth: how narrow an EQ band is' },
      { term: 'parametric EQ', means: 'An equalizer with adjustable frequency, gain and Q for each band' },
      { term: 'compressor', means: 'An effect that turns loud parts down above a threshold, by a ratio' },
      { term: 'threshold', means: 'The level where a compressor starts to act' },
      { term: 'delay', means: 'An effect that repeats the sound a short time later' },
    ],
    homework: {
      deed: 'Clean up a voice recording with a filter, EQ and compressor',
      how: 'In Audacity, record 30 seconds of your voice. Apply Effect > High-Pass Filter at 80 Hz, then a Filter Curve EQ with a 3 dB cut near 300 Hz, then the Compressor with a 3:1 ratio. Listen to the original and the result back to back. Write one sentence on what each step changed.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acou303-4',
    title: 'Mixing and mastering a recording',
    minutes: 14,
    goals: [
      'Set levels with gain staging so nothing clips',
      'Balance a mix with level, pan and EQ so every part is clear',
      'Say what mastering does, and what loudness targets mean',
    ],
    steps: [
      {
        say: 'You can capture, digitize and shape sound. A mix is where it all meets: many tracks go in, and one stereo pair comes out with every part audible.',
        board: {
          title: 'Mixing and mastering',
          lines: [
            'Gain staging: keep levels healthy',
            'Balance: level, pan, EQ and depth',
            'Phase problems and comb filtering',
            'Mastering and loudness targets',
          ],
        },
      },
      { say: 'Start with gain staging. In digital audio, 0 dBFS is the ceiling. Past it, the waveform is chopped flat. That clipping is harsh and permanent.' },
      {
        say: 'With 24 bits you have plenty of room, so you do not need to record loud. Aim for peaks around −12 to −6 dBFS and leave room to mix.',
        board: {
          title: 'Gain staging',
          lines: [
            '0 dBFS = the digital ceiling. Never clip.',
            'Record with peaks around −12 to −6 dBFS',
            'Tracks add up: 8 equal, unrelated tracks = +9 dB',
            'Watch the master meter, not just single tracks',
          ],
        },
      },
      { say: 'Why does it add up? Unrelated tracks add in power, not pressure. Each doubling of tracks is plus 3 decibels, just like the speakers in Fundamentals.' },
      {
        check: {
          ask: 'Four unrelated tracks each sit at −20 dBFS rms. Roughly what is the rms level of the sum?',
          replies: ['−80 dBFS', '−14 dBFS', '−17 dBFS', '−20 dBFS'],
          right: 1,
          why: 'Four equal, uncorrelated sources are +6 dB: 10 log10(4) = 6. So −20 + 6 = −14 dBFS. Adding the dB values would be wrong.',
        },
      },
      { say: 'Balance next. Level decides what stands in front: the vocal, kick and snare lead. Panning gives width. Reverb and delay give depth.' },
      { say: 'Bass and kick usually stay in the center. Similar parts, like two guitars, are spread left and right so they do not crowd each other.' },
      {
        say: 'Remember masking from Fundamentals: a loud sound hides a neighbor close in frequency. In a mix, two instruments in one band fight, and one disappears.',
        board: {
          title: 'Making room with EQ',
          lines: [
            'Kick and bass both live around 50 to 100 Hz',
            'Give each its own spot: boost one, cut the other there',
            'High-pass everything that has no low end to offer',
            'Cut to clear space; boost gently to add character',
          ],
        },
      },
      { pause: 'Questions so far? Mixing is half science and half taste, so your questions are welcome.' },
      {
        say: 'Engineers fear phase problems. Two mics at different distances hear the same sound at slightly different times. Add them and some frequencies cancel.',
        board: {
          title: 'Comb filtering',
          lines: [
            'Delay τ = extra distance d / c',
            'First notch at f = 1 / ( 2 τ ),  then at 3×, 5×, …',
            'd = 0.343 m: τ = 1 ms, first notch at 500 Hz',
            'Fix: move a mic, flip polarity, or the 3:1 mic rule',
          ],
        },
      },
      { say: 'The 3:1 rule: keep mics at least three times as far from each other as each is from its own source. The spill is then about 10 dB lower.' },
      {
        check: {
          ask: 'A drum is picked up by two mics. The sound is thin and hollow, but sounds full when you flip one mic’s polarity. What was the problem?',
          replies: [
            'The preamp was clipping',
            'Dither was off',
            'The mics partly cancelled each other: a phase problem',
            'The sample rate was too low',
          ],
          right: 2,
          why: 'Two mics at different distances can sum partly out of phase. Flipping one’s polarity can swap cancellation for reinforcement. Clipping or sample rate would not change with a polarity flip.',
        },
      },
      { say: 'Let’s mix a track together. Teo has eight channels up on the desk, and the master meter is already glowing red.' },
      {
        lab: {
          title: 'Rescuing a loud mix',
          at: 2,
          intro: 'Come to the mixing desk. Eight channels are up, drums, bass, two guitars, keys and vocal. The master meter keeps hitting red. Let’s fix it.',
          steps: [
            {
              do: 'Play the mix and watch the master meter',
              see: 'The master peaks at 0 dBFS, and the clip light flashes. The mix sounds crunchy and harsh at the loudest moments.',
            },
            {
              do: 'Decide how to stop the clipping',
              ask: 'The master clip light is on at 0 dBFS. How should Teo fix it?',
              replies: ['Pull each fader or the trim down by about 6 dB or more', 'Leave it, the clip light is just a warning', 'Raise the bass and kick'],
              right: 0,
              why: 'Reduce the level before the clipping stage, not after. Lowering faders and trims gives clean headroom, and you can raise the volume at the speakers instead.',
            },
            {
              do: 'Pan one guitar left and the other right',
              see: 'The two guitars stop crowding each other. The center clears out and the vocal moves forward without a single fader moving.',
            },
            {
              do: 'Cut the bass at 60 Hz and boost the kick there a little',
              see: 'The kick now has a clear thump on top of a smoother bass. They were fighting for the same band before.',
            },
            {
              do: 'Play it on small earbuds and in mono',
              ask: 'The mono version loses the keyboard almost completely. What is the most likely cause?',
              replies: ['A phase problem between the left and right channels', 'The sample rate is too high', 'The vocal is too loud'],
              right: 0,
              why: 'Out-of-phase left and right channels cancel when summed to mono. Checking a mix in mono and on small speakers catches this before listeners do.',
            },
          ],
          record: 'In your own words: the order of fixes you would try on a mix that clips and sounds muddy.',
          after: 'Gain first, then pan, then EQ. Check in mono and on earbuds. Every pro mix goes through that loop.',
        },
      },
      {
        say: 'When the mix is done, mastering prepares it for release. The engineer polishes tone, evens levels between songs and sets the final loudness.',
        board: {
          title: 'Mastering',
          lines: [
            'Last polish: EQ, light compression, limiting',
            'Even out a whole album',
            'Set the loudness and a true-peak ceiling (often −1 dBTP)',
            'Dither when reducing 24 bits to 16, then export',
          ],
        },
      },
      {
        say: 'Loudness is measured in LUFS, a number that follows how loud music seems. Streaming services turn loud songs down toward a target, often near −14.',
        board: {
          title: 'Loudness targets (check each service)',
          lines: [
            'LUFS: loudness units relative to full scale',
            'Many streaming services: about −14 to −16 LUFS',
            'European broadcast (EBU R128): −23 LUFS',
            'A song mastered at −8 LUFS is just turned down',
          ],
        },
      },
      {
        solve: {
          title: 'Eight tracks together',
          prompt: 'Eight unrelated tracks each sit at −24 dBFS rms. Rounded to the nearest dB, what is the rms level of their sum in dBFS? Give a negative number.',
          answer: -15,
          tolerance: 0.3,
          unit: 'dBFS',
          hints: [
            'Eight equal, uncorrelated sources add power: 10 log10(8) dB.',
            '10 log10(8) = 9.03 dB. Add it to −24.',
          ],
          solution: 'Sum = −24 + 10 log10(8) = −24 + 9.03 = −14.97, about −15 dBFS. Peaks add more, so the master’s peak meter reads higher than the rms: leave headroom.',
          after: 'Fifteen below full scale. Each track was quiet, but together they came close to loud.',
        },
      },
      {
        solve: {
          title: 'Where is the comb filter’s first notch?',
          prompt: 'Two mics pick up the same drum. The second is 0.5 m farther away. Using c = 343 m/s, at what frequency does the first cancellation notch fall, in Hz?',
          answer: 343,
          tolerance: 2,
          unit: 'Hz',
          hints: [
            'Delay τ = d / c = 0.5 / 343 s.',
            'First notch at f = 1 / (2τ) = c / (2d).',
          ],
          solution: 'τ = 0.5 / 343 = 0.001458 s. First notch f = 1 / (2 × 0.001458) = 343 Hz, which equals c / (2d). More notches follow at 3×, 5× and so on. A smaller path difference pushes the first notch higher.',
          after: 'A notch at 343 Hz sits in the low mids, where a voice has its body. Moving a mic matters.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what a mix needs to do, and how mastering differs from mixing.',
          look: ['balance', 'level', 'pan', 'EQ', 'master', 'loudness'],
          model: 'A mix balances many tracks with level, pan, EQ and effects so each part can be heard without clipping. Mastering is the final polish of the finished stereo mix: tone, consistency across songs, and loudness for release.',
        },
      },
    ],
    recap: [
      'Gain staging: keep peaks well below 0 dBFS. N equal unrelated tracks add 10 log10(N) dB.',
      'Balance with level, pan and EQ, and give each instrument its own frequency room. Check a mix in mono and on small speakers.',
      'Two mics at different distances comb-filter, first notch at c / (2d). Mastering finishes a mix for release, to loudness targets near −14 LUFS.',
    ],
    words: [
      { term: 'gain staging', means: 'Setting levels at each stage so there is headroom and no clipping' },
      { term: 'clipping', means: 'Chopping a waveform flat because it exceeded the maximum level' },
      { term: 'panning', means: 'Placing a sound between the left and right speakers' },
      { term: 'comb filtering', means: 'A pattern of cancellations from adding a signal to a delayed copy' },
      { term: 'mastering', means: 'The final polish and level-setting of a finished mix' },
      { term: 'LUFS', means: 'A loudness measure that follows how loud audio sounds' },
      { term: 'headroom', means: 'The room between a signal’s peaks and the maximum level' },
    ],
    homework: {
      deed: 'Mix three tracks and check the mix on three speakers',
      how: 'In Audacity, record or import three short tracks, such as a voice, a clap or beat and a hummed bass line. Set the levels so peaks stay under −6 dBFS, pan two of them, and apply one EQ cut where two tracks overlap. Export the mix, then listen on earbuds, a phone speaker and in mono. Write down one thing each speaker told you.',
      link: 'https://www.audacityteam.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A microphone has a sensitivity of 5 mV/Pa. A sound of 2 Pa rms reaches it. What voltage does it produce?',
    replies: ['2.5 mV', '0.4 mV', '10 mV', '7 mV'],
    right: 2,
    why: 'Output = sensitivity × pressure = 5 mV/Pa × 2 Pa = 10 mV. Dividing the other way gives 2.5 mV, which is not what a sensitivity means.',
  },
  {
    ask: 'A studio condenser microphone works when plugged into one mixer and is dead on another. What is the likeliest difference?',
    replies: [
      'The second mixer has no +48 V phantom power turned on',
      'The second mixer has a lower sample rate',
      'The microphone’s polar pattern differs',
      'The second mixer has a larger Q',
    ],
    right: 0,
    why: 'A condenser needs bias power, supplied by phantom power over the cable. Without it the capsule makes no signal. Sample rate and Q have nothing to do with it.',
  },
  {
    ask: 'A speaker rated 90 dB at 1 W and 1 m is fed 100 W. You stand 2 m away in open space. About what level do you hear?',
    replies: ['110 dB', '96 dB', '90 dB', '104 dB'],
    right: 3,
    why: '90 + 10 log10(100) − 20 log10(2) = 90 + 20 − 6 = 104 dB. The power adds 20 dB and the doubled distance takes away 6.',
  },
  {
    ask: 'You must capture sound with content up to 15 kHz. Which sample rate is the lowest that satisfies the Nyquist rule?',
    replies: ['Exactly 15 kHz', 'Above 30 kHz', 'Above 7.5 kHz', 'Above 60 kHz'],
    right: 1,
    why: 'The sample rate must exceed twice the highest frequency: more than 30 kHz. At 15 kHz you would get only one sample per cycle, too few to rebuild the wave.',
  },
  {
    ask: 'A converter samples at 40 kHz with no anti-aliasing filter. A 25 kHz tone gets in. At what frequency does it appear?',
    replies: ['15 kHz', '25 kHz', '65 kHz', '5 kHz'],
    right: 0,
    why: 'The Nyquist frequency is 20 kHz, so 25 kHz folds to |25 − 40| = 15 kHz. It is now indistinguishable from a real 15 kHz tone.',
  },
  {
    ask: 'About how much dynamic range does a 16-bit recording have, from 6.02 N + 1.76 dB?',
    replies: ['About 48 dB', 'About 65 dB', 'About 146 dB', 'About 98 dB'],
    right: 3,
    why: '6.02 × 16 + 1.76 = 98.1 dB. Each bit adds about 6 dB. 24 bits give about 146 dB, and 8 bits only about 50.',
  },
  {
    ask: 'An RC low-pass filter has R = 1.59 kΩ and C = 100 nF. About what is its cutoff frequency?',
    replies: ['100 Hz', '1 kHz', '10 kHz', '6.28 kHz'],
    right: 1,
    why: 'fc = 1 / (2π R C) = 1 / (2π × 1,590 × 10⁻⁷) = 1,001 Hz. At that frequency the output is down 3 dB.',
  },
  {
    ask: 'A compressor has threshold −20 dBFS and ratio 4:1. A peak arrives at −8 dBFS. What level comes out?',
    replies: ['−8 dBFS', '−20 dBFS', '−17 dBFS', '−12 dBFS'],
    right: 2,
    why: 'The peak is 12 dB over the threshold. At 4:1, 3 dB survives, so the output is −20 + 3 = −17 dBFS.',
  },
  {
    ask: 'Two microphones pick up one source. The second is 0.686 m farther away. Using c = 343 m/s, where is the first cancellation notch?',
    replies: ['125 Hz', '500 Hz', '1,000 Hz', '250 Hz'],
    right: 3,
    why: 'τ = 0.686 / 343 = 2 ms. The first notch is at 1 / (2 × 0.002) = 250 Hz. Moving the second mic changes the notch.',
  },
  {
    ask: 'Your master measures −8 LUFS. A streaming service normalizes everything to −14 LUFS. What happens when your song plays?',
    replies: [
      'It is turned up by 6 dB',
      'It is turned down by 6 dB, so extra loudness buys nothing',
      'It plays unchanged',
      'It is rejected and not played',
    ],
    right: 1,
    why: 'Loud masters are turned down to the target: −8 to −14 is 6 dB lower. Heavy limiting to be louder only costs dynamics, since the service lowers the level anyway.',
  },
];
