// ACOU 303 — Audio Engineering & Electroacoustics. Professor Marisol Quispe, the
// Echo Room, in the Proving Works. Sixteen lessons in four units and the final test; the shape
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
            'The mics partly canceled each other: a phase problem',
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
  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acou303-5',
    title: 'Practice: placing mics and setting preamp gain',
    minutes: 13,
    goals: [
      'Work out the preamp gain a microphone needs to reach line level',
      'Predict how the level changes as a mic moves closer or farther',
      'Catch the common placement mistakes before they reach the recording',
    ],
    steps: [
      {
        say: 'In unit 1 you learned how microphones work. Now we use them. Today is about where a mic goes and how much gain it needs.',
        board: {
          title: 'Practice: mics and gain',
          lines: [
            'Worked example: gain from mic level to line level',
            'Distance and level: the inverse square law',
            'Placement mistakes engineers really make',
            'Two problems on your own',
          ],
        },
      },
      { say: 'Start with a worked example. A dynamic mic on a singer gives 2 millivolts. Pro gear wants line level, +4 dBu, which is 1.228 volts.' },
      {
        say: 'Gain in decibels for a voltage ratio is 20 log10 of the ratio. So the preamp needs 20 log10 of 1.228 over 0.002.',
        board: {
          title: 'Worked: how much preamp gain?',
          lines: [
            '0 dBu = 0.775 V;  +4 dBu = 1.228 V',
            'Gain (dB) = 20 log10( Vout / Vin )',
            '1.228 / 0.002 = 614',
            '20 log10(614) = 55.8 dB, so about 56 dB of gain',
          ],
        },
      },
      { say: 'Fifty-six decibels is a lot. Many budget preamps top out near 60 dB, which is why a quiet speaker on a dynamic mic can sound noisy.' },
      {
        check: {
          ask: 'A condenser gives 20 mV where the dynamic gave 2 mV. How much less preamp gain does it need for the same output?',
          replies: ['10 dB less', '20 dB less', '6 dB less', 'The same gain'],
          right: 1,
          why: 'Ten times the voltage is 20 log10(10) = 20 dB. The condenser needs about 36 dB of gain instead of 56, so preamp noise matters much less.',
        },
      },
      {
        say: 'Next, distance. Away from walls, every time you double the distance the level falls 6 dB. Halve it and the level rises 6 dB.',
        board: {
          title: 'Distance and level',
          lines: [
            'ΔL = 20 log10( d1 / d2 )',
            'Double the distance: −6 dB.  Four times: −12 dB',
            'Close miking: more direct sound, less room',
            'Too close: plosives, proximity bass, level jumps',
          ],
        },
      },
      { say: 'This is why a singer who leans in and out swings the level so much. From 5 cm to 10 cm is already 6 dB, so close mics need steady talent.' },
      { say: 'Now one for you. Work it on paper first, then type the answer.' },
      {
        solve: {
          title: 'Preamp gain for a quiet voice',
          prompt: 'A podcast guest on a dynamic mic gives 0.6 mV. The interface wants 1.228 V at its line output. How much gain is needed, to the nearest dB?',
          answer: 66,
          tolerance: 0.6,
          unit: 'dB',
          hints: [
            'Use volts for both: 0.6 mV = 0.0006 V. Find the ratio 1.228 / 0.0006.',
            'The ratio is about 2,047. 20 log10(2,047) is about 66.',
          ],
          solution: 'Ratio = 1.228 / 0.0006 = 2,047. Gain = 20 log10(2,047) = 20 × 3.311 = 66.2 dB, about 66 dB. That is more than many preamps give cleanly, so move the mic closer or add an inline booster.',
          after: 'Sixty-six decibels. That is why podcast hosts are told to work close to a dynamic mic.',
        },
      },
      {
        say: 'The mistakes engineers really make are rarely in the math. They are in the placement. Here are the four I see most.',
        board: {
          title: 'Placement mistakes',
          lines: [
            'Mic pointed at the mouth: plosives. Angle it off-axis.',
            'Mic near a wall or desk: reflections comb-filter',
            'Gain set on a quiet run-through: clips on the real take',
            'No pop filter, no shock mount: thumps and bumps',
          ],
        },
      },
      { say: 'Set gain on the loudest part the performer will do, not on the polite warm-up. Ask them to sing the chorus at full voice.' },
      {
        check: {
          ask: 'A singer moves from 10 cm to 40 cm from the mic. What happens to the level of their voice in the mic?',
          replies: ['It falls about 6 dB', 'It falls about 12 dB', 'It falls about 24 dB', 'It stays the same'],
          right: 1,
          why: 'Four times the distance is two doublings: 20 log10(4) = 12 dB. Close to a mic, small moves make big level changes.',
        },
      },
      { say: 'One more mistake: a cable or a loose XLR plug that crackles when touched. Wiggle each cable once before the take, not after it.' },
      { pause: 'Any questions about the gain math or the placement rules before the second problem?' },
      {
        solve: {
          title: 'The level as the mic moves back',
          prompt: 'A voice reads −12 dBFS on peaks with the mic at 8 cm. The talker sits back to 20 cm. With no change of gain, about what do the peaks read now, in dBFS? Give a negative number.',
          answer: -20,
          tolerance: 0.3,
          unit: 'dBFS',
          hints: [
            'The level change is 20 log10(8 / 20).',
            '20 log10(0.4) is about −8 dB. Add it to −12.',
          ],
          solution: 'ΔL = 20 log10(8 / 20) = 20 × (−0.398) = −7.96 dB. New peaks = −12 − 7.96 = −19.96, about −20 dBFS. Still usable at 24 bits, but the room will be louder relative to the voice.',
          after: 'Minus twenty. The number is fine, but the room now sounds bigger next to the voice.',
        },
      },
      { say: 'Check your own work with one quick test: does the answer make sense? Farther should be quieter, and more gain should mean a bigger number.' },
      { say: 'Write down the gain you used on a session sheet. Next time the same singer comes in, you start from a known place.' },
      {
        note: {
          prompt: 'In your own words: how you would set preamp gain for a singer, step by step, and one placement mistake to avoid.',
          example: 'Ask for the loudest part, set peaks near −12 dBFS, angle the mic off the mouth, use a pop filter, keep 10 to 20 cm.',
        },
      },
    ],
    recap: [
      'Gain in dB = 20 log10(Vout / Vin). From 2 mV to +4 dBu (1.228 V) is about 56 dB.',
      'Away from walls, doubling the distance lowers the level 6 dB; four times lowers it 12 dB.',
      'Set gain on the loudest part. Angle the mic off-axis, use a pop filter, and keep it away from hard surfaces.',
    ],
    words: [
      { term: 'line level', means: 'The standard signal level between pro gear: +4 dBu, about 1.23 V' },
      { term: 'dBu', means: 'Decibels relative to 0.775 volts' },
      { term: 'preamp gain', means: 'How much a preamp multiplies a mic’s small voltage, in dB' },
      { term: 'inverse square law', means: 'In open space, sound level falls 6 dB for each doubling of distance' },
      { term: 'plosive', means: 'A burst of air from p and b sounds that thumps a microphone' },
      { term: 'pop filter', means: 'A screen in front of a mic that breaks up plosive bursts' },
    ],
    homework: {
      deed: 'Record one sentence at 5, 10 and 20 cm and log the peak levels',
      how: 'In Audacity, set your input gain once and leave it. Read the same sentence at the same loudness from 5 cm, 10 cm and 20 cm from your mic, measured with a ruler. Read each take’s peak: select the take, open Effect > Amplify, and the peak is minus the amplification it offers (it offers +9 dB, so the peak is −9 dBFS). Write the three numbers and check that each doubling loses about 6 dB. Note any pops at 5 cm.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acou303-6',
    title: 'Practice: sample rate, latency and storage',
    minutes: 12,
    goals: [
      'Choose a sample rate and bit depth for a given job',
      'Compute the latency a buffer adds',
      'Estimate the storage a multitrack session needs',
    ],
    steps: [
      {
        say: 'Unit 1 gave you Nyquist and bit depth. Today we use them to make the everyday choices: which format, what buffer and how much disk.',
        board: {
          title: 'Practice: digital choices',
          lines: [
            'Which sample rate and bit depth for which job',
            'Buffer size and latency',
            'Storage for a multitrack session',
            'The mistakes: mismatched rates, recording too hot',
          ],
        },
      },
      {
        say: 'Here are the common choices. Music for streaming is often made at 44.1 or 48 kHz. Anything for video uses 48 kHz. Record at 24 bits.',
        board: {
          title: 'Choosing a format',
          lines: [
            'Music: 44.1 or 48 kHz, 24-bit while working',
            'Video, film, TV, games: 48 kHz, 24-bit',
            'CD master: 44.1 kHz, 16-bit, dithered',
            '96 kHz: for heavy pitch or time stretching',
          ],
        },
      },
      { say: 'A classic mistake: a file made at one rate and played at another. 48 kHz audio played at 44.1 runs slow and about 1.5 semitones flat.' },
      { say: 'You rarely need 96 or 192 kHz. They make bigger files and heavier sessions, and almost no one can hear the difference on playback.' },
      {
        check: {
          ask: 'A client wants audio for a short video. What sample rate should you record at?',
          replies: ['44.1 kHz', '48 kHz', '22.05 kHz', '8 kHz'],
          right: 1,
          why: '48 kHz is the standard for video. Record at the delivery rate so nothing has to be converted later.',
        },
      },
      {
        say: 'Now latency. The computer works in blocks of samples called the buffer. A bigger buffer is safer from glitches but adds delay.',
        board: {
          title: 'Buffer and latency',
          lines: [
            'Latency (s) = buffer size / sample rate',
            '256 samples at 48 kHz = 5.3 ms',
            'Round trip in and out is at least twice that',
            'Small buffer to record, big buffer to mix',
          ],
        },
      },
      { say: 'Singers notice when what they hear in headphones lags by more than about 10 milliseconds. Keep the buffer small while you record.' },
      {
        solve: {
          title: 'Latency of a buffer',
          prompt: 'Your interface runs at 48 kHz with a buffer of 512 samples. How many milliseconds of latency does one buffer add? Give one decimal place.',
          answer: 10.7,
          tolerance: 0.1,
          unit: 'ms',
          hints: [
            'Latency = buffer / sample rate, in seconds.',
            '512 / 48,000 = 0.01067 s. Multiply by 1,000 for ms.',
          ],
          solution: '512 / 48,000 = 0.010667 s = 10.7 ms. The round trip, in and back out, is at least 21 ms plus converter delay, which a singer will feel. Drop to 128 samples (2.7 ms each way) to record.',
          after: 'About eleven milliseconds each way. Fine for mixing, too slow for a singer’s headphones.',
        },
      },
      {
        say: 'Storage next. Uncompressed audio is sample rate times bytes per sample times seconds, for each track. Twenty-four bits is three bytes.',
        board: {
          title: 'Session storage',
          lines: [
            'Bytes = fs × (bits / 8) × seconds × tracks',
            '48 kHz, 24-bit mono: 144,000 bytes a second',
            'About 8.6 MB a minute per mono track',
            'Keep two copies, one off-site',
          ],
        },
      },
      { say: 'Many interfaces offer direct monitoring: the input goes straight to the headphones with no computer delay at all. Use it when you can.' },
      { pause: 'Questions on buffers or storage before you try one on your own?' },
      {
        solve: {
          title: 'How much disk for a band?',
          prompt: 'A band records 16 mono tracks at 48 kHz and 24 bits. The song is 4 minutes long. How many megabytes is one take, with 1 MB = 1,000,000 bytes?',
          answer: 553,
          tolerance: 1,
          unit: 'MB',
          hints: [
            'One track: 48,000 × 3 bytes × 240 s.',
            'That is 34,560,000 bytes a track. Multiply by 16.',
          ],
          solution: '48,000 × 3 × 240 = 34,560,000 bytes per track. × 16 = 552,960,000 bytes, about 553 MB. Five takes would pass 2.7 GB, so plan the drive and the backup before the session.',
          after: 'Over half a gigabyte a take. Storage is cheap, but only if you planned for it.',
        },
      },
      {
        check: {
          ask: 'Your recording peaks at −2 dBFS at 24 bits. A colleague says to record hotter to use all the bits. Is that good advice?',
          replies: [
            'Yes, always record as close to 0 dBFS as you can',
            'No: 24 bits has plenty of range, and −2 dBFS risks clipping',
            'Yes, because 24-bit files clip at −6 dBFS',
            'No, because 24-bit audio cannot go above −12 dBFS',
          ],
          right: 1,
          why: 'At 24 bits the noise floor is far below anything you will hear. Peaks near −12 to −6 dBFS leave room for surprises. Recording hot only adds clipping risk.',
        },
      },
      { say: 'Plan two copies of every session: one on the working drive and one on another drive or in the cloud. Drives fail without warning.' },
      { say: 'Check your own work on storage by size: a minute of CD audio is about 10 MB. If your answer is a thousand times off, find the stray zero.' },
      {
        explain: {
          ask: 'In your own words: how you would choose the sample rate, bit depth and buffer for recording a voice-over for a video.',
          look: ['48 kHz', '24', 'buffer', 'latency', 'headroom'],
          model: 'Use 48 kHz because it is the video standard, and 24 bits so I can leave headroom with peaks around −12 dBFS. Set a small buffer, like 128 samples, while recording so the talent hears themselves with little latency, then raise it to mix.',
        },
      },
      { say: 'The second mistake: mixing a 44.1 kHz file into a 48 kHz session without converting it. Good programs convert on import; check that yours did.' },
      { say: 'Next time we sharpen your ears for EQ. Bring headphones you know well.' },
    ],
    recap: [
      'Video work is 48 kHz; music 44.1 or 48 kHz; record at 24 bits with peaks around −12 to −6 dBFS.',
      'Latency = buffer / sample rate. Keep it small while recording, larger while mixing.',
      'Storage = fs × bytes per sample × seconds × tracks. At 48 kHz, 24-bit, a mono track is about 8.6 MB a minute.',
    ],
    words: [
      { term: 'buffer size', means: 'How many samples the computer handles at a time' },
      { term: 'latency', means: 'The delay between a sound going in and coming back out' },
      { term: 'sample-rate mismatch', means: 'Audio played at a rate other than it was made at, so its speed and pitch are wrong' },
      { term: 'session', means: 'A project in a recording program, with all its tracks and settings' },
      { term: 'monitoring', means: 'Listening to what is being recorded, usually on headphones' },
    ],
    homework: {
      deed: 'Find your audio settings and measure your own latency',
      how: 'Open the audio settings of Audacity (or your recording program) and write down the sample rate, bit depth and buffer or latency settings. Compute the latency of the buffer in ms. Then make a click track (Generate > Rhythm Track), play it out of your speakers while you record it through your mic on a new track, and zoom in to see how far the recorded clicks sit behind the generated ones. That gap is your round-trip latency. Write both numbers.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acou303-7',
    title: 'Practice: hearing frequencies and setting Q',
    minutes: 13,
    goals: [
      'Relate a bell filter’s Q to its bandwidth',
      'Find a problem frequency by sweeping a boost',
      'Know how steep a filter is from its order',
    ],
    steps: [
      {
        say: 'In unit 1 you built an RC filter and met the parametric EQ. Today you use EQ the way engineers do: find the problem, fix it, then check it.',
        board: {
          title: 'Practice: EQ by ear and number',
          lines: [
            'Q and bandwidth',
            'Filter order and slope',
            'Sweep, find, cut: a method',
            'The mistakes: boosting everything, EQ in solo',
          ],
        },
      },
      {
        say: 'A bell filter has a center frequency, a gain and a Q. Q is the center frequency divided by the bandwidth. Higher Q means narrower.',
        board: {
          title: 'Q and bandwidth',
          lines: [
            'Q = f0 / bandwidth',
            '1 kHz with 250 Hz bandwidth: Q = 4',
            'Q ≈ 0.7: broad, gentle tone shaping',
            'Q 6 to 10: narrow, for one ringing note',
          ],
        },
      },
      {
        check: {
          ask: 'A bell is centered at 2 kHz with Q = 4. About how wide is it?',
          replies: ['8 kHz', '500 Hz', '4 Hz', '2 kHz'],
          right: 1,
          why: 'Bandwidth = f0 / Q = 2,000 / 4 = 500 Hz. A narrow cut like this touches only one region.',
        },
      },
      {
        say: 'High-pass and low-pass filters have a slope. Each order adds 6 dB per octave. A first-order filter is gentle, a fourth-order one is steep.',
        board: {
          title: 'Filter order and slope',
          lines: [
            '1st order: 6 dB per octave  (the RC filter)',
            '2nd order: 12 dB/oct.  4th order: 24 dB/oct',
            'Far from the cutoff the slope sets the loss',
            'At the cutoff it is −3 dB, then bends over',
          ],
        },
      },
      { say: 'A common use: a high-pass at 80 to 100 Hz on a voice removes desk thumps and rumble that only waste headroom.' },
      { say: 'A worked example. A first-order low-pass at 1 kHz: what is the loss at 2 kHz? Gain is 1 over the square root of 1 plus the ratio squared.' },
      { say: 'At 2 kHz the ratio is 2. One over the square root of 5 is 0.447, and 20 log10 of that is about −7 dB. Close to the 6 dB per octave rule.' },
      {
        solve: {
          title: 'The loss two octaves up',
          prompt: 'A first-order low-pass filter has its cutoff at 1 kHz. Using |H| = 1 / √(1 + (f / fc)²), what is the loss at 4 kHz, in dB? Give a positive number to one decimal place.',
          answer: 12.3,
          tolerance: 0.15,
          unit: 'dB',
          hints: [
            'f / fc = 4, so |H| = 1 / √17.',
            '√17 = 4.123. Loss = 20 log10(4.123).',
          ],
          solution: '|H| = 1 / √(1 + 16) = 1 / 4.123 = 0.2425. 20 log10(0.2425) = −12.3 dB, a loss of 12.3 dB. The rule of 6 dB an octave says 12, close once you are well past the cutoff.',
          after: 'About twelve decibels, just as two octaves at 6 dB each would say.',
        },
      },
      { say: 'Now the method engineers use to find a problem. Make a narrow boost, sweep it slowly, and listen for where the problem jumps out. Then cut there.' },
      { say: 'Keep the boost narrow while you search. A wide boost lights up everything and hides the one note you are after.' },
      { say: 'Teo has a snare drum with a ring that bothers everyone. Come to the mixing desk and find it.' },
      {
        lab: {
          title: 'Sweeping for a ringing snare',
          at: 2,
          intro: 'Come to the mixing desk. The snare rings with an annoying tone after every hit. Use a narrow EQ boost to find it, then cut it.',
          steps: [
            {
              do: 'Set a bell to +10 dB with Q = 8',
              see: 'The EQ curve is a tall, narrow spike. It sounds wrong on purpose: you are using it as a magnifying glass.',
            },
            {
              do: 'Sweep it slowly from 200 Hz to 2 kHz',
              ask: 'The ring leaps out loudest with the boost at 900 Hz. Where do you put the cut?',
              replies: ['At 900 Hz', 'At 90 Hz', 'At 9 kHz'],
              right: 0,
              why: 'The sweep found the resonance at 900 Hz. Cut right there, with a narrow Q, so the rest of the drum stays untouched.',
            },
            {
              do: 'Change the boost to a −6 dB cut at 900 Hz',
              see: 'The ring fades and the drum’s crack is still there. The snare sounds tighter without being duller.',
            },
            {
              do: 'Bypass the EQ and put it back, at equal loudness',
              ask: 'Teo turns the processed version down to match the original. Why?',
              replies: ['Louder sounds better, so a fair test matches levels', 'To save power', 'Because EQ adds latency'],
              right: 0,
              why: 'Ears prefer whatever is a little louder. Compare before and after at the same loudness, or you judge the volume, not the EQ.',
            },
          ],
          record: 'In your own words: the sweep-and-cut method, and why you compare at equal loudness.',
          after: 'Boost to find, cut to fix, compare at equal level. That method will serve you for your whole career.',
        },
      },
      {
        say: 'Two common mistakes. Boosting everything just makes it louder. And EQ done with a track soloed often sounds wrong when the whole mix plays.',
        board: {
          title: 'Checking your EQ',
          lines: [
            'Prefer cuts; boost gently and broadly',
            'Judge in the mix, not in solo',
            'Bypass often, at matched loudness',
            'If you cannot hear the change, undo it',
          ],
        },
      },
      { say: 'Another mistake is chasing a problem with EQ that is really a placement problem. If moving the mic fixes it, move the mic.' },
      { say: 'When you finish a cut, write down its frequency and depth. If the client asks what changed, you can tell them.' },
      {
        check: {
          ask: 'Which filter cuts the low end more steeply below its cutoff?',
          replies: ['A 1st-order high-pass', 'A 4th-order high-pass', 'They are the same', 'A bell with Q = 1'],
          right: 1,
          why: 'A 4th-order filter falls 24 dB per octave, four times as steep as a 1st-order filter at 6 dB per octave.',
        },
      },
      { say: 'One check that never lies: turn the whole mix down quiet. If the snare still rings through at low volume, the cut is not deep enough.' },
      { pause: 'Any questions on Q, slopes or the sweep method?' },
      {
        note: {
          prompt: 'In your own words: what Q means, and the steps you would take to remove a ringing tone from a track.',
          example: 'Q is center frequency over bandwidth. Narrow boost, sweep to find the ring, cut there with a narrow Q, then compare at equal loudness.',
        },
      },
    ],
    recap: [
      'Q = f0 / bandwidth: high Q is narrow. Each filter order adds 6 dB per octave of slope.',
      'To find a problem, sweep a narrow boost; cut where it jumps out.',
      'Prefer cuts, judge in the full mix and compare before and after at the same loudness.',
    ],
    words: [
      { term: 'Q', means: 'A filter’s sharpness: center frequency divided by bandwidth' },
      { term: 'bandwidth', means: 'The width of the band a filter affects, in Hz' },
      { term: 'filter order', means: 'How steep a filter is: 6 dB per octave for each order' },
      { term: 'octave', means: 'A doubling of frequency' },
      { term: 'resonance', means: 'A frequency where something rings longer and louder' },
      { term: 'bypass', means: 'Switching a process off to compare with the original' },
    ],
    homework: {
      deed: 'Find and cut one problem frequency in a recording of yours',
      how: 'Record a short clip of something that rings or booms, such as a mug tapped with a spoon or your voice in a bathroom. In Audacity, use Analyze > Plot Spectrum to find the tallest peak, then apply a narrow cut there with the Filter Curve EQ. Write down the frequency, how deep you cut, and whether it sounds better at matched volume.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acou303-8',
    title: 'Practice: dynamics, delay times and self-checks',
    minutes: 13,
    goals: [
      'Compute a compressor’s gain reduction and the makeup gain it needs',
      'Set a delay time from the song’s tempo',
      'Check a finished mix with a short list before calling it done',
    ],
    steps: [
      {
        say: 'In unit 1 you met the compressor. Today you set one with numbers, time a delay to the beat, and learn how to check your own mix.',
        board: {
          title: 'Practice: dynamics and checks',
          lines: [
            'Gain reduction and makeup gain',
            'Attack and release by ear',
            'Delay times from tempo',
            'A checklist before you call it done',
          ],
        },
      },
      {
        say: 'Worked example. Threshold −18 dBFS, ratio 3 to 1, a peak at −6. It is 12 dB over. At 3 to 1, 4 dB survive: it comes out at −14.',
        board: {
          title: 'Worked: gain reduction',
          lines: [
            'Over = input − threshold = −6 − (−18) = 12 dB',
            'Out = threshold + over / ratio = −18 + 4 = −14',
            'Gain reduction = −6 − (−14) = 8 dB',
            'Makeup gain brings the average level back up',
          ],
        },
      },
      { say: 'Gain reduction is what the meter on a compressor shows. Three to six decibels on a vocal is gentle. Fifteen is heavy and usually audible.' },
      { say: 'Now you do one. Same formula, different numbers.' },
      {
        solve: {
          title: 'How much gain reduction?',
          prompt: 'A compressor has a threshold of −24 dBFS and a ratio of 4:1. A peak arrives at −4 dBFS. How many dB of gain reduction does the meter show?',
          answer: 15,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'The peak is −4 − (−24) = 20 dB over the threshold. At 4:1, 5 dB survive.',
            'Output = −24 + 5 = −19 dBFS. Gain reduction = −4 − (−19).',
          ],
          solution: 'Over = 20 dB. Out = −24 + 20 / 4 = −19 dBFS. Gain reduction = −4 − (−19) = 15 dB. That is heavy, and you would likely raise the threshold or lower the ratio for a natural vocal.',
          after: 'Fifteen decibels. Hear that on a voice and it starts to pump.',
        },
      },
      {
        say: 'Attack is how fast the compressor grabs. Release is how fast it lets go. A slow attack lets a drum’s hit through; a fast one tames it.',
        board: {
          title: 'Attack and release',
          lines: [
            'Fast attack (under 1 ms): catches peaks, can dull',
            'Slow attack (10 to 30 ms): keeps the punch',
            'Release too fast: distortion and flutter',
            'Release too slow: pumping, the level never recovers',
          ],
        },
      },
      { say: 'A limiter is a compressor with a very high ratio, 10 to 1 or more, and a fast attack. It sets a ceiling the peaks cannot pass.' },
      {
        check: {
          ask: 'A drum loses its punch after compression. Which change most likely brings it back?',
          replies: ['A faster attack', 'A slower attack', 'A higher ratio', 'A lower threshold'],
          right: 1,
          why: 'A slower attack lets the first few milliseconds of the hit through before the compressor acts. That transient is the punch.',
        },
      },
      {
        say: 'Delays sound best in time with the song. One beat lasts 60,000 divided by the tempo, in milliseconds.',
        board: {
          title: 'Delay times from tempo',
          lines: [
            'Quarter note (ms) = 60,000 / BPM',
            '120 BPM: quarter 500 ms, eighth 250 ms',
            'Dotted eighth = 0.75 × quarter',
            'Short slapback, 80 to 120 ms, needs no tempo',
          ],
        },
      },
      { say: 'A worked example first. At 120 BPM a quarter is 500 ms, so a dotted eighth is 375 ms. Now try a slower song on your own.' },
      {
        solve: {
          title: 'A dotted-eighth delay',
          prompt: 'A song runs at 96 BPM. What delay time gives a dotted eighth note, in milliseconds? Round to the nearest ms.',
          answer: 469,
          tolerance: 1,
          unit: 'ms',
          hints: [
            'Quarter = 60,000 / 96 = 625 ms.',
            'A dotted eighth is three quarters of a quarter note: 0.75 × 625.',
          ],
          solution: 'Quarter = 60,000 / 96 = 625 ms. Eighth = 312.5 ms. Dotted eighth = 1.5 × 312.5 = 468.75, about 469 ms.',
          after: 'Four hundred sixty-nine milliseconds. Set it and the echoes fall between the beats.',
        },
      },
      { say: 'The mistake here is a delay set by ear that drifts against the beat. It blurs the rhythm. Use the number, then adjust by ear if you must.' },
      { pause: 'Questions about compressor settings or delay times?' },
      {
        say: 'Now checking your own work. Mix engineers keep a short list and run it every time. Nothing on it is clever, which is why it works.',
        board: {
          title: 'Before you call it done',
          lines: [
            'Master peaks below 0 dBFS; no clip lights',
            'Listen in mono: does anything vanish?',
            'Check on earbuds, a phone and a car or laptop',
            'Compare with a reference track at equal loudness',
            'Rest your ears, then listen once more',
          ],
        },
      },
      { say: 'A reference track is a professional song like yours. Match its loudness and switch between them. Your ears adjust fast, so it keeps you honest.' },
      { say: 'Keep your monitors at a steady, moderate level, around 75 to 85 dB SPL. Loud mixing tires the ears and fools you about the bass.' },
      {
        check: {
          ask: 'After four hours of mixing, your mix sounds dull. What is the best next step?',
          replies: [
            'Boost all the highs by 6 dB',
            'Take a break, then compare with a reference at equal loudness',
            'Turn the monitors up a lot',
            'Export it, since ears do not tire',
          ],
          right: 1,
          why: 'Ears tire and adapt over long sessions. A break and a level-matched reference show whether the mix is really dull or your ears are.',
        },
      },
      { say: 'That ends Practice. Next unit, you go to work: a real client, a real room and a deadline.' },
      {
        explain: {
          ask: 'In your own words: how you would set a compressor on a vocal, and how you would check that it helped.',
          look: ['threshold', 'ratio', 'attack', 'release', 'gain reduction', 'bypass'],
          model: 'I would start at about 3:1, lower the threshold until loud phrases get 3 to 6 dB of gain reduction, use a medium attack and a release that recovers between phrases, then add makeup gain. I would bypass it at matched loudness to check it really sounds more even, not just louder.',
        },
      },
    ],
    recap: [
      'Out = threshold + (input − threshold) / ratio. Gain reduction is input minus output.',
      'Slow attack keeps punch; release should recover before the next phrase.',
      'Quarter note in ms = 60,000 / BPM. Before calling a mix done: peaks, mono, three systems, a reference, rested ears.',
    ],
    words: [
      { term: 'gain reduction', means: 'How many dB a compressor is turning the signal down' },
      { term: 'makeup gain', means: 'Gain added after a compressor to restore the level' },
      { term: 'attack', means: 'How quickly a compressor starts to reduce gain' },
      { term: 'release', means: 'How quickly a compressor lets the gain come back' },
      { term: 'transient', means: 'The short, sharp start of a sound, such as a drum hit' },
      { term: 'reference track', means: 'A professional recording used to compare your mix against' },
    ],
    homework: {
      deed: 'Check one mix of yours with the five-point list and write a fix list',
      how: 'Take the mix you made in lesson 4, or any recording you made. Run the five checks: peaks under 0 dBFS, mono (in Audacity, on a copy, Tracks > Mix > Mix Stereo Down to Mono), earbuds, a phone speaker, and a professional reference song at similar loudness. Write a fix list of at least three things, with which check found each one.',
    },
  },

  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acou303-9',
    title: 'On the job: sound for a community event',
    minutes: 14,
    goals: [
      'Plan a small live sound system from a site visit',
      'Predict the level at the back of a room and keep the audience safe',
      'Prevent and fix feedback, and report the plan to a client',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Your first client: Ms. Ortiz runs a community center. Saturday night: a speech, then a four-piece band, 200 people.',
        board: {
          title: 'The case: Saturday at the center',
          lines: [
            'Client: Ms. Ortiz, community center manager',
            'A 10-minute speech, then a band for two hours',
            'Hall 25 m long, 15 m wide; 200 people',
            'Your job: plan, set up, run it, report back',
          ],
        },
      },
      { say: 'Paid sound engineers start every job the same way: a site visit, or at least a phone call with a list. Guessing costs more than asking.' },
      {
        say: 'Here is the list I carry. Write down the answers, take photos, and measure the room with a laser measure or by pacing it out.',
        board: {
          title: 'Site visit checklist',
          lines: [
            'Room size, ceiling, hard or soft surfaces',
            'Where the stage, audience and mix position go',
            'Power: which outlets, on which circuits',
            'Load-in path, parking, curfew, noise limits',
            'Who is the venue contact on the night',
          ],
        },
      },
      { say: 'Power is the venue’s. You plug into outlets they show you and never open a panel or rewire anything. That is an electrician’s licensed work.' },
      {
        say: 'Next, coverage. The speakers must reach the farthest seat loudly enough. Use the speaker formula from unit 1, with the distance to the back row.',
        board: {
          title: 'Worked: level at the back row',
          lines: [
            'SPL = S + 10 log10(P) − 20 log10(d)',
            'S = 97 dB (1 W, 1 m); P = 250 W; d = 22 m',
            '97 + 24 − 26.8 = 94 dB at the back',
            'Speech wants about 70 to 80 dB, plus headroom',
          ],
        },
      },
      { say: 'Indoors the room adds reverberant sound, so the real level is a bit higher than the open-space formula says. Treat it as the safe low estimate.' },
      {
        solve: {
          title: 'Will the back row hear the band?',
          prompt: 'Each main speaker is rated 97 dB at 1 W and 1 m and gets 500 W. The back row is 16 m away. In open space, what level does one speaker give there, to the nearest dB?',
          answer: 100,
          tolerance: 0.6,
          unit: 'dB',
          hints: [
            'Power gain: 10 log10(500) = 27 dB. Distance loss: 20 log10(16) = 24 dB.',
            '97 + 27 − 24.',
          ],
          solution: 'SPL = 97 + 10 log10(500) − 20 log10(16) = 97 + 26.99 − 24.08 = 99.9, about 100 dB at peak power. Two speakers add 3 dB more. Plenty for a band, so the real worry is keeping it from being too loud.',
          after: 'About 100 dB flat out. You have the power; now you need the judgment.',
        },
      },
      {
        say: 'Feedback is the howl you have heard at events. The mic hears the speaker, the speaker plays it louder, and the loop runs away at one frequency.',
        board: {
          title: 'Preventing feedback',
          lines: [
            'Main speakers in front of the mics, aimed away',
            'Cardioid mics, used close; monitors at their null',
            'Less gain needed = less feedback risk',
            'Ring out: find the howling note, notch it narrowly',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the main speakers stand relative to the speaker’s podium mic?',
          replies: [
            'Behind the podium, pointing at the mic',
            'In front of the podium, aimed at the audience and away from the mic',
            'On the podium itself',
            'It makes no difference to feedback',
          ],
          right: 1,
          why: 'The farther the mic is from the speakers and the more it sits behind them, the less of their sound it picks up. That gives more gain before feedback.',
        },
      },
      { say: 'Before doors open you ring out the system. Teo set up a podium mic and a monitor at the mixing desk. Come and find the trouble notes.' },
      {
        lab: {
          title: 'Ringing out a podium mic',
          at: 2,
          intro: 'Come to the mixing desk. A podium mic feeds a monitor wedge. Raise the gain slowly, find each note that starts to ring, and notch it.',
          steps: [
            {
              do: 'Raise the mic’s fader slowly with no one talking',
              see: 'At first nothing. Then a faint ring builds at one pitch and grows. Teo pulls the fader back a few dB right away.',
            },
            {
              do: 'Read the analyzer while it rings',
              ask: 'The analyzer shows one tall spike at 2.5 kHz while it rings. What do you do?',
              replies: ['Cut a narrow notch at 2.5 kHz', 'Boost 2.5 kHz', 'Turn up the whole system'],
              right: 0,
              why: 'A narrow cut at the ringing note lowers the loop gain just there, so you can run more level before the next note rings.',
            },
            {
              do: 'Notch it 6 dB and raise the fader again',
              see: 'You get about 3 dB more level before a second note, near 800 Hz, starts to ring. You notch that one too and stop after three.',
            },
            {
              do: 'Turn the wedge so the mic’s back faces it',
              ask: 'The cardioid mic now points away from the wedge. What happens to the gain before feedback?',
              replies: ['It improves a lot', 'It gets worse', 'Nothing changes'],
              right: 0,
              why: 'A cardioid rejects sound from its rear. Placing the wedge there is free gain before feedback, better than any number of notches.',
            },
          ],
          record: 'In your notebook: the order you would try to stop feedback, from placement first to EQ last.',
          after: 'Placement first, notches last, and never more than a few of them. That is how pros keep a speech clear.',
        },
      },
      {
        say: 'Now safety. Hearing damage depends on level and time. In the U.S., NIOSH recommends 85 dBA for 8 hours, halving the time for each 3 dB more.',
        board: {
          title: 'Noise exposure (U.S.)',
          lines: [
            'NIOSH advice: 85 dBA for 8 h; 3 dB exchange rate',
            'T = 8 h / 2^((L − 85) / 3)',
            '94 dBA → 1 hour; 100 dBA → 15 minutes',
            'OSHA’s legal limit is looser: 90 dBA, 5 dB rule',
            'Offer earplugs; put the mix position in the crowd',
          ],
        },
      },
      {
        solve: {
          title: 'How long at 97 dBA?',
          prompt: 'Using the NIOSH rule (85 dBA for 8 hours, halving the time for every 3 dB more), how many minutes can a person safely spend at 97 dBA?',
          answer: 30,
          unit: 'minutes',
          hints: [
            '97 − 85 = 12 dB, which is four steps of 3 dB.',
            'Halve 8 hours four times: 8 → 4 → 2 → 1 → 0.5 hours.',
          ],
          solution: 'Steps = (97 − 85) / 3 = 4. T = 8 h / 2⁴ = 0.5 h = 30 minutes. A two-hour set at 97 dBA is four times the recommended dose, so keep the band nearer 90 to 94 dBA at the mix position.',
          after: 'Thirty minutes. A two-hour band set needs a lower level, or earplugs on everyone.',
        },
      },
      {
        check: {
          ask: 'Under the NIOSH 3 dB exchange rate, what does raising the level from 91 to 94 dBA do to the safe time?',
          replies: ['Doubles it', 'Halves it', 'Cuts it by a tenth', 'Leaves it the same'],
          right: 1,
          why: 'Every 3 dB doubles the sound energy, so the safe time halves: from 2 hours at 91 dBA to 1 hour at 94 dBA.',
        },
      },
      { say: 'Other safety: tape every cable across a walkway, secure speaker stands so they cannot tip, and lift heavy boxes with two people.' },
      { say: 'Pack spares: a second mic, spare cables, batteries and gaffer tape. The cable that fails is always the one you did not bring twice.' },
      { say: 'On the night, arrive early, sound-check the speech mic with the real speaker if you can, and write down the settings that worked.' },
      { pause: 'Questions on coverage, feedback or safety before we write to the client?' },
      { say: 'The last part of every job is telling the client. A short email after the site visit prevents most surprises on the night.' },
      {
        explain: {
          ask: 'In your own words: the email you would send Ms. Ortiz after the site visit. What do you tell her, and what do you ask her?',
          look: ['speakers', 'power', 'level', 'earplugs', 'arrive', 'contact'],
          model: 'Thanks for the visit. I will bring two powered speakers, a mixer, two podium and band mics and a monitor. Please confirm the two outlets by the stage and that I can load in at 4 PM. I will keep the band near 94 dBA at the mix position and have earplugs at the door. Who is my contact on the night?',
        },
      },
    ],
    recap: [
      'Start with a site visit: room, power, layout, load-in, limits and a contact. Never alter the venue’s electrics.',
      'Level at a seat = S + 10 log10(P) − 20 log10(d). Speakers in front of the mics; ring out a few notes with narrow notches.',
      'NIOSH: 85 dBA for 8 hours, half the time for each 3 dB more. Tape cables, secure stands and write the plan to the client.',
    ],
    words: [
      { term: 'site visit', means: 'A trip to the venue before the job to measure and ask questions' },
      { term: 'coverage', means: 'How evenly the speakers reach every seat' },
      { term: 'feedback', means: 'A howl from a loop of sound between a speaker and a mic' },
      { term: 'gain before feedback', means: 'How loud a mic can be turned up before it starts to ring' },
      { term: 'ringing out', means: 'Finding and notching the notes that feed back, before the show' },
      { term: 'exchange rate', means: 'How many dB more halves the safe exposure time: 3 dB for NIOSH' },
      { term: 'dBA', means: 'Sound level weighted to match how the ear hears quiet sounds' },
    ],
    homework: {
      deed: 'Measure the sound levels of three places you go and log the safe times',
      how: 'Install a free sound level meter app (NIOSH SLM on iPhone, or a free meter app on Android). Measure the A-weighted level for one minute at three places you already go, such as a café, a gym class or a bus. Write each level and its NIOSH safe time, T = 8 h / 2^((L − 85) / 3). Phone meters can be off by a few dB, so treat them as estimates.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acou303-10',
    title: 'On the job: a podcast and an audiobook to spec',
    minutes: 14,
    goals: [
      'Read a client’s technical delivery spec',
      'Bring a voice recording to a loudness and peak target',
      'Choose a recording space for clean, dry speech',
    ],
    steps: [
      {
        say: 'A new client: a small company wants a weekly podcast, and an author wants her book read for an audiobook store. Both come with a spec.',
        board: {
          title: 'The case: two voice jobs',
          lines: [
            'A company podcast: one host, one guest, weekly',
            'An author’s audiobook: ten chapters',
            'Each platform has a written delivery spec',
            'Your job: record, edit, meet the spec, deliver',
          ],
        },
      },
      { say: 'A spec is a contract in numbers. Miss it and the file is sent back, which costs you a day and some trust. Read it before you record.' },
      {
        say: 'Podcasts have no one rule, but most follow Apple’s advice: about −16 LUFS integrated, with true peaks no higher than −1 dB.',
        board: {
          title: 'Podcast targets (check the platform)',
          lines: [
            'Integrated loudness about −16 LUFS (±1)',
            'True peak at or below −1 dBTP',
            'Often MP3 or AAC at 128 kbps or more',
            'Same loudness every week, so listeners never reach for volume',
          ],
        },
      },
      {
        say: 'Audiobooks are stricter. ACX, which supplies Audible, checks every chapter file against fixed numbers before a human ever listens.',
        board: {
          title: 'ACX audiobook requirements',
          lines: [
            'RMS level between −23 and −18 dB',
            'Peaks no higher than −3 dB',
            'Noise floor at or below −60 dB RMS',
            '44.1 kHz, 192 kbps or higher constant bit rate MP3',
            'Room tone at the head and tail of each file',
          ],
        },
      },
      {
        check: {
          ask: 'An audiobook chapter measures RMS −20 dB, peaks −2 dB and noise floor −63 dB. Which ACX rule does it fail?',
          replies: ['The RMS level', 'The noise floor', 'The peaks', 'None of them'],
          right: 2,
          why: 'Peaks must be −3 dB or lower, and −2 dB is too high. RMS −20 sits inside −23 to −18, and −63 dB is below the −60 dB noise limit.',
        },
      },
      { say: 'Common noise sources in a home: the fridge, a heater or air conditioner, a computer fan, traffic outside a window. Switch off what you can.' },
      { say: 'The noise floor is the hardest to fix later. Noise reduction leaves watery artifacts. The real fix is a quiet, dead room before you press record.' },
      { say: 'You cannot always book a studio. A closet full of clothes is a classic home vocal booth. Let’s hear why in the reverberation chamber.' },
      {
        lab: {
          title: 'A voice in a live room and a dead one',
          at: 1,
          intro: 'Come to the reverberation chamber. We will record the same line in the bare chamber, then inside a frame hung with heavy blankets.',
          steps: [
            {
              do: 'Read a line into the mic in the bare chamber',
              see: 'Your voice sounds distant and boxy. On the meter the tail of each word hangs on after you stop speaking.',
            },
            {
              do: 'Read it again inside the blanket frame',
              see: 'The voice is close and dry. Words stop when you stop. The tail is gone and the noise between words drops too.',
            },
            {
              do: 'Compare the two takes for an audiobook',
              ask: 'Which take would you deliver to an audiobook client?',
              replies: ['The blanket take: dry and close', 'The bare-chamber take: it sounds bigger', 'Either, since EQ can fix reverb'],
              right: 0,
              why: 'Reverb cannot be removed cleanly afterward. A dry, close voice meets the spec and sounds intimate in the listener’s ears.',
            },
            {
              do: 'Record 10 seconds of silence in the frame',
              see: 'This is room tone. The meter reads about −64 dB RMS, under the −60 dB noise limit. You will use it to fill gaps when editing.',
            },
          ],
          record: 'In your notebook: three soft things you could use at home to make a dead corner for recording speech.',
          after: 'Blankets, clothes, a mattress against a wall. Clients never see the closet; they only hear the clean voice.',
        },
      },
      {
        say: 'Now bringing a file to target. Measure its integrated loudness with a meter such as the free Youlean Loudness Meter. Then add the difference.',
        board: {
          title: 'Bringing a file to target',
          lines: [
            '1. Edit first: gaps, coughs, clicks; fill with room tone',
            '2. Measure integrated loudness and true peak',
            '3. Gain = target − measured; peaks rise by the same',
            '4. Limiter at the peak ceiling; measure again',
          ],
        },
      },
      {
        solve: {
          title: 'Gain to the podcast target',
          prompt: 'An episode measures −21.5 LUFS integrated with a true peak of −6.2 dBTP. You raise the whole file to reach −16 LUFS. What will the true peak be then, in dBTP? Give the number with its sign.',
          answer: -0.7,
          tolerance: 0.05,
          unit: 'dBTP',
          hints: [
            'The gain needed is −16 − (−21.5) = +5.5 dB.',
            'The peak rises by the same 5.5 dB: −6.2 + 5.5.',
          ],
          solution: 'Gain = −16 − (−21.5) = +5.5 dB. New peak = −6.2 + 5.5 = −0.7 dBTP. That is above the −1 dBTP limit, so a limiter set to −1 dBTP must catch the top few peaks.',
          after: 'Minus point seven: just over. A limiter at −1 dBTP fixes it without anyone hearing it work.',
        },
      },
      {
        check: {
          ask: 'Why does a podcast host want the same loudness every week?',
          replies: [
            'So the file is smaller',
            'So listeners do not have to change the volume between episodes',
            'Because louder episodes rank higher in apps',
            'Because the law requires it',
          ],
          right: 1,
          why: 'Consistent loudness is a courtesy to the listener in a car or on a walk. Measuring each episode to the same target makes it automatic.',
        },
      },
      {
        solve: {
          title: 'How much quieter must the room be?',
          prompt: 'Your first audiobook chapter has a noise floor of −52 dB RMS. ACX requires −60 dB RMS or lower. By how many dB must the noise come down?',
          answer: 8,
          unit: 'dB',
          hints: [
            'Compare the two numbers: −52 is higher than −60.',
            'The difference is −52 − (−60).',
          ],
          solution: 'Needed reduction = −52 − (−60) = 8 dB. Eight dB is too much to remove cleanly with noise reduction. Find the source: turn off the fridge or heater, move away from a window, and record in a deader corner.',
          after: 'Eight decibels. Fix it in the room, not in software.',
        },
      },
      { say: 'Editing comes before loudness: remove long gaps, coughs and mouth clicks, and fill cuts with room tone so the silence does not jump.' },
      { pause: 'Any questions about the specs, or about recording in a home space?' },
      { say: 'Ethics matter here. You are trusted with a client’s voice and words. Keep raw files private, and never use their recordings for anything else.' },
      { say: 'Keep the untouched raw recordings until the client has approved the final. If a revision comes, you can start again from clean files.' },
      { say: 'When you deliver, send a short note with the measurements. It shows the work is checked and answers the client’s question before they ask it.' },
      {
        note: {
          prompt: 'Write the short delivery note you would send the author with chapter 1: what you checked and the numbers you measured.',
          example: 'Chapter 1 attached: 44.1 kHz, 192 kbps CBR MP3. RMS −20.4 dB, peaks −3.5 dB, noise floor −62 dB, room tone at both ends. Meets ACX.',
        },
      },
    ],
    recap: [
      'A delivery spec is a contract in numbers: read it before you record, and meet it before you send.',
      'Podcasts: about −16 LUFS, true peak ≤ −1 dBTP. ACX audiobooks: RMS −23 to −18 dB, peaks ≤ −3 dB, noise ≤ −60 dB.',
      'Record dry and quiet, add the difference in gain to reach a target, limit the peaks, and send the numbers with the file.',
    ],
    words: [
      { term: 'delivery spec', means: 'The client’s or platform’s written technical requirements for a file' },
      { term: 'integrated loudness', means: 'The loudness of a whole file, measured in LUFS' },
      { term: 'true peak', means: 'The highest level of the rebuilt waveform, which can lie between samples' },
      { term: 'noise floor', means: 'The level of background noise when no one is speaking' },
      { term: 'room tone', means: 'A recording of a room’s silence, used to fill gaps in edits' },
      { term: 'limiter', means: 'A fast, high-ratio compressor that holds peaks under a ceiling' },
    ],
    homework: {
      deed: 'Record one minute of speech and measure it against the ACX spec',
      how: 'Find the quietest, most padded corner of your home (a closet of clothes works). Record one minute reading a page of a book, plus 5 seconds of silence at each end. In Audacity, use the ACX Check tool (Analyze menu, a free plug-in if it is not built in) or a free loudness meter. Write the RMS, peak and noise floor, and one change that would bring a failing number into spec.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acou303-11',
    title: 'On the job: a studio session and its delivery',
    minutes: 13,
    goals: [
      'Run a recording session with a track sheet and safe backups',
      'Deliver stems and a broadcast-ready mix to a written spec',
      'Respect the rights in the music you record and use',
    ],
    steps: [
      {
        say: 'Today’s case comes from a manager. A video producer needs music recorded for an ad, with stems for the editor and a TV-ready mix by Friday.',
        board: {
          title: 'The case: an ad for TV and the web',
          lines: [
            'A 60-second piece recorded with three players',
            'Deliver: full mix, plus stems for the editor',
            'Spec: 48 kHz, 24-bit WAV; TV loudness −24 LKFS',
            'Due Friday 5 PM; revisions by email',
          ],
        },
      },
      { say: 'A professional session runs on paper as much as on gear. The track sheet says what is on each track, which mic, and which take is the keeper.' },
      {
        say: 'Name files so anyone can find them a year from now. A file called Audio 1_03 means nothing. Client, song, part and take mean everything.',
        board: {
          title: 'Session paperwork',
          lines: [
            'Track sheet: track, source, mic, preamp gain',
            'Take log: which take, what was good or bad',
            'Names: Client_Song_Part_Take, e.g. Ortiz_Ad_Gtr_T3',
            'Back up 3-2-1: 3 copies, 2 kinds of storage, 1 off-site',
          ],
        },
      },
      {
        check: {
          ask: 'Which backup plan follows the 3-2-1 rule?',
          replies: [
            'One copy on the studio computer',
            'Two copies on the same external drive',
            'The working drive, a second drive, and a cloud copy',
            'Three copies, all on the studio computer',
          ],
          right: 2,
          why: 'Three copies, on at least two kinds of storage, with one away from the studio. A fire or a theft cannot then take all of them.',
        },
      },
      { say: 'Before the session, work out how much space you need, so the drive does not fill mid-take. Same formula as in Practice.' },
      {
        solve: {
          title: 'Space for the session',
          prompt: 'You expect 24 mono tracks at 48 kHz, 24-bit, for 4 minutes of recorded takes in all. How many MB is that, with 1 MB = 1,000,000 bytes? Round to the nearest MB.',
          answer: 829,
          tolerance: 1,
          unit: 'MB',
          hints: [
            'One track: 48,000 × 3 bytes × 240 seconds.',
            '34,560,000 bytes a track, times 24 tracks.',
          ],
          solution: '48,000 × 3 × 240 = 34,560,000 bytes a track. × 24 = 829,440,000 bytes, about 829 MB. With three copies for 3-2-1 backup, plan about 2.5 GB.',
          after: 'Eight hundred twenty-nine megabytes, times three for backups. Small, but planned.',
        },
      },
      {
        say: 'Stems are the mix split into a few groups, such as drums, bass, music and vocals. Played together at zero gain, they must add up to the mix.',
        board: {
          title: 'Delivering stems',
          lines: [
            'Same start point and length for every stem',
            'Same sample rate and bit depth as the mix',
            'Together at unity gain they equal the full mix',
            'Effects printed on each stem; no master limiter on stems',
          ],
        },
      },
      { say: 'Why no limiter on the stems? A limiter reacts to the whole mix. On each stem alone it acts differently, and they no longer add up to your mix.' },
      {
        say: 'For U.S. television, the CALM Act requires commercials to match program loudness. Stations use ATSC A/85: −24 LKFS. LKFS and LUFS are the same unit.',
        board: {
          title: 'Loudness for broadcast',
          lines: [
            'U.S. TV (ATSC A/85): −24 LKFS integrated',
            'Europe (EBU R128): −23 LUFS',
            'Web versions are often louder, about −14 to −16',
            'Deliver each version the spec asks for, labeled',
          ],
        },
      },
      {
        solve: {
          title: 'From web mix to TV mix',
          prompt: 'Your web version of the ad measures −14 LUFS integrated. How many dB must you lower it for the U.S. TV version at −24 LKFS? Give a positive number.',
          answer: 10,
          unit: 'dB',
          hints: [
            'LKFS and LUFS are the same unit, so compare directly.',
            '−14 − (−24) = ?',
          ],
          solution: 'Change = −24 − (−14) = −10 dB, so lower it by 10 dB. Because you are only turning it down, its true peak falls too and stays inside the TV limit.',
          after: 'Ten decibels down. TV is much quieter than the web, by design.',
        },
      },
      {
        check: {
          ask: 'The editor says your stems, played together, sound louder and more squashed than your mix. What is the likely cause?',
          replies: [
            'The stems are at 48 kHz',
            'The mix had a master limiter the stems do not, so they do not match',
            'The stems were named wrongly',
            'The editor’s speakers are too good',
          ],
          right: 1,
          why: 'With the master limiter off on the stems, their sum is louder and peakier than the limited mix. Say so in your notes, or deliver a limiter setting.',
        },
      },
      { say: 'Before you send anything, play every file to the end. A stem that stops early or starts late is the most common delivery mistake.' },
      { pause: 'Questions on paperwork, stems or broadcast loudness?' },
      { say: 'Rights matter on every job. A sample or a loop from the internet is not free to use in an ad just because it can be downloaded. Check its license.' },
      { say: 'Musicians you record have rights in their performance too. Get a short written release from each player, which the producer usually supplies.' },
      { say: 'The release and the license are usually the producer’s paperwork, but you should know to ask. An unlicensed loop can pull an ad off the air.' },
      { say: 'Revisions come by email. Reply with what you changed and the new file name. Never overwrite the last approved version: add v2, v3.' },
      {
        note: {
          prompt: 'Write the delivery email to the producer: what files you are sending, their spec, and one thing the editor must know.',
          example: 'Attached: Ad_FullMix_TV (−24 LKFS) and Ad_FullMix_Web (−14 LUFS), plus 4 stems, all 48 kHz 24-bit WAV. Stems have no master limiter.',
        },
      },
    ],
    recap: [
      'Keep a track sheet and take log, name files Client_Song_Part_Take, and back up 3-2-1 before you leave the session.',
      'Stems share one start, length and format, and add back up to the mix; keep the master limiter off them.',
      'U.S. TV is −24 LKFS (ATSC A/85), EBU R128 is −23. Check the license of every sample and get releases from performers.',
    ],
    words: [
      { term: 'track sheet', means: 'A list of what is recorded on each track and how' },
      { term: 'stems', means: 'Sub-mixes of groups of tracks that add up to the full mix' },
      { term: 'unity gain', means: 'A gain of 0 dB: no change in level' },
      { term: 'LKFS', means: 'Loudness, K-weighted, relative to full scale; the same as LUFS' },
      { term: '3-2-1 backup', means: 'Three copies, on two kinds of storage, with one off-site' },
      { term: 'license', means: 'Written permission, with terms, to use someone else’s work' },
      { term: 'release', means: 'A signed form letting a producer use a person’s performance' },
    ],
    homework: {
      deed: 'Make a track sheet and a 3-2-1 backup of one of your own projects',
      how: 'Take any audio project of yours from this class. Rename its files to Project_Part_Take, write a one-page track sheet (track, source, mic, gain, the keeper take), and make three copies: your computer, a USB drive or second drive, and a free cloud folder. Then check the license of any loop, sample or music you used, and write where it came from.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acou303-12',
    title: 'On the job: tuning a client’s listening room',
    minutes: 14,
    goals: [
      'Measure a room and speakers with a sine sweep',
      'Predict the room’s lowest modes and place speakers to tame them',
      'Write an honest report with what to fix first',
    ],
    steps: [
      {
        say: 'Last case of the unit. A client has built a small home studio and says the bass is boomy on some notes and missing on others.',
        board: {
          title: 'The case: a boomy home studio',
          lines: [
            'Room 4.9 m long, 3.6 m wide, 2.5 m high',
            'Two studio monitors on the desk, desk against a wall',
            'Complaint: some bass notes boom, some vanish',
            'Your job: measure, explain, recommend, report',
          ],
        },
      },
      { say: 'Uneven bass in a small room is almost always room modes. You met them in Fundamentals: standing waves between parallel walls.' },
      {
        say: 'The strongest are the axial modes, between two opposite surfaces. Their frequencies follow the room’s dimensions.',
        board: {
          title: 'Axial room modes',
          lines: [
            'f = n × c / (2L),  n = 1, 2, 3, …',
            'c = 343 m/s',
            'L = 4.9 m: 35 Hz, 70 Hz, 105 Hz …',
            'Peaks near the walls, nulls at the middle for n = 1',
          ],
        },
      },
      {
        solve: {
          title: 'The width’s second mode',
          prompt: 'The room is 3.6 m wide. Using c = 343 m/s and f = n × c / (2L), what is the frequency of the second axial mode across the width (n = 2), to the nearest Hz?',
          answer: 95,
          tolerance: 0.6,
          unit: 'Hz',
          hints: [
            'First mode: 343 / (2 × 3.6).',
            'That is 47.6 Hz. The second mode is twice it.',
          ],
          solution: 'f1 = 343 / (2 × 3.6) = 47.6 Hz. f2 = 2 × 47.6 = 95.3 Hz, about 95 Hz. A bass note near G2 (98 Hz) will swell or vanish depending on where you sit.',
          after: 'Ninety-five hertz. That one sits right in the bass guitar’s range.',
        },
      },
      { say: 'To see what the room really does, measure it. The free program Room EQ Wizard plays a sine sweep through the speakers and records it.' },
      {
        say: 'A sweep and a measurement mic give the frequency response at the listening spot. Calibrate the level first, so readings mean something.',
        board: {
          title: 'Measuring with a sweep',
          lines: [
            'Measurement mic at ear height, at the listening spot',
            'Set the sweep to a comfortable 75 to 80 dB',
            'Room EQ Wizard (free): sweep, response, waterfall',
            'Measure, change one thing, measure again',
          ],
        },
      },
      { say: 'The reverberation chamber has a pair of monitors and a measurement mic set up like the client’s room. Let’s run a sweep.' },
      {
        lab: {
          title: 'A sine sweep in a small room',
          at: 1,
          intro: 'Come to the reverberation chamber. The monitors face a mic at the listening spot. Run a sweep and read what the room does to the bass.',
          steps: [
            {
              do: 'Run a 20 Hz to 20 kHz sweep at 78 dB',
              see: 'The response line is smooth above 300 Hz. Below it, the line swings wildly: a deep dip at 35 Hz and a tall peak near 70 Hz.',
            },
            {
              do: 'Match the dip to the room',
              ask: 'The chamber is 4.9 m long and the mic is at its middle. What causes the dip at 35 Hz?',
              replies: ['The first axial mode along the length', 'The tweeter', 'A cable fault'],
              right: 0,
              why: '343 / (2 × 4.9) = 35 Hz, the first length mode. Its pressure is high at the end walls and cancels at the middle, right where the mic is.',
            },
            {
              do: 'Move the mic 40 cm forward and sweep again',
              see: 'The dip at 35 Hz fills in by 9 dB and the 70 Hz peak shrinks. Mid-room is the null of the first length mode and the peak of the second.',
            },
            {
              do: 'Go back to mid-room and try an EQ boost instead',
              ask: 'Teo boosts 35 Hz by 9 dB at the old spot. What happens?',
              replies: ['The dip barely fills and the amplifier strains', 'The dip fills perfectly', 'The 70 Hz peak vanishes'],
              right: 0,
              why: 'A null is the room canceling the sound. Boosting feeds the cancellation more power. Moving the seat or the speakers works; EQ does not.',
            },
          ],
          record: 'In your notebook: why moving the listening spot fixed the dip, when a big EQ boost could not.',
          after: 'Fix bass dips by moving things, tame peaks with bass traps and a little EQ cut. Measure before and after each change.',
        },
      },
      {
        check: {
          ask: 'The client sits exactly in the middle of the room’s length and a bass note vanishes. What is the best first fix?',
          replies: [
            'Boost that note with EQ by 12 dB',
            'Move the listening spot off the room’s center',
            'Turn the monitors up',
            'Replace the speaker cables',
          ],
          right: 1,
          why: 'The middle of the length is the null of the first length mode and every odd one. Moving off center, often to about 38% of the length, avoids it.',
        },
      },
      { say: 'Other fixes, in order: pull the desk and speakers off the wall behind them, add thick bass traps in the corners, then a little EQ cut on peaks.' },
      {
        say: 'Now the report. Clients pay for clear answers. Say what you measured, what it means, and what to do first. Show before and after.',
        board: {
          title: 'A measurement report',
          lines: [
            'What was measured, where, with what, at what level',
            'Findings: a dip at 35 Hz (−12 dB), a peak at 70 Hz',
            'Cause, in plain words: room modes',
            'Fixes in order, with a rough cost for each',
            'The after measurement, once a fix is made',
          ],
        },
      },
      {
        check: {
          ask: 'A client asks whether a $1,500 room-correction plug-in will fix every bass problem. What is the honest answer?',
          replies: [
            'Yes, it fixes everything',
            'It can tame peaks, but cannot fill deep nulls; placement and traps come first',
            'No processing can help at all',
            'Only if the speakers are new',
          ],
          right: 1,
          why: 'Correction EQ reduces peaks well, but a null is cancellation and cannot be boosted away. Saying so, even when a sale is on the table, is part of the job.',
        },
      },
      { say: 'Keep your measurement files with the report. If the client calls in six months, you can compare a new sweep to the old one.' },
      { pause: 'Any questions about modes, measuring or the report?' },
      { say: 'One more ethic: measure at safe levels. A sweep at 75 to 80 dB is plenty. Long sweeps at 100 dB harm your ears and the client’s.' },
      { say: 'Know your limits too. If a room needs walls moved or new construction, say that a building contractor and an acoustic consultant are the next call.' },
      { say: 'That ends On the Job. Next unit, you plan a project of your own, from the first idea to a finished file you can show.' },
      {
        explain: {
          ask: 'In your own words: explain to the client why some bass notes boom and others vanish, and what you would change first.',
          look: ['mode', 'wall', 'null', 'move', 'traps', 'measure'],
          model: 'Bass waves bounce between your walls and build standing waves, so some notes pile up and others cancel where you sit. You are at the middle of the room, in a null. First I would move your seat and speakers, then add bass traps in the corners, and measure after each change.',
        },
      },
    ],
    recap: [
      'Axial room modes fall at f = n × c / (2L). They cause the bass peaks and dips of small rooms.',
      'Measure with a sine sweep at a safe level (75 to 80 dB) using a measurement mic and a free tool like Room EQ Wizard.',
      'Fix dips by moving seats and speakers, peaks with bass traps and a little EQ cut; report findings and fixes in plain words.',
    ],
    words: [
      { term: 'room mode', means: 'A standing wave between room surfaces that makes a bass peak or null' },
      { term: 'axial mode', means: 'A room mode between two opposite, parallel surfaces' },
      { term: 'sine sweep', means: 'A tone gliding through all frequencies, used to measure a response' },
      { term: 'frequency response', means: 'How the level of a system or room varies with frequency' },
      { term: 'null', means: 'A spot or frequency where sound waves cancel' },
      { term: 'bass trap', means: 'Thick absorption, usually in corners, that soaks up low frequencies' },
      { term: 'measurement mic', means: 'A flat, omnidirectional mic made for measuring sound' },
    ],
    homework: {
      deed: 'Find the first three length modes of a room at home and test one',
      how: 'Measure the length of one room at home. Work out its first three axial modes, f = n × 343 / (2L). Play a sine tone at the first mode from a free online tone generator through a speaker at a moderate volume, and walk slowly from one end wall to the other. Write where it is loudest and quietest, and whether it matches the theory.',
      link: 'https://www.roomeqwizard.com/',
    },
  },

  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acou303-13',
    title: 'Your project: plan a finished recording',
    minutes: 13,
    goals: [
      'Choose a small recording project you can finish in four sittings',
      'Write a one-page plan with a spec, a space, gear and a schedule',
      'Budget the storage and the time the project needs',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you make one real recording, from plan to finished file, with the gear you already own.',
        board: {
          title: 'Your project, in four steps',
          lines: [
            '13 Plan it: the brief, the spec, the space, the schedule',
            '14 Do it: record and edit',
            '15 Check and improve it: mix, measure, listen, fix',
            '16 Finish and show it: master, export, present',
          ],
        },
      },
      {
        say: 'Pick something short and real: a 3-minute podcast episode, a voice-over for a video, a song demo, or an audio story. Short is how you finish.',
        board: {
          title: 'Choosing the project',
          lines: [
            'Podcast episode: you and one guest, 3 to 5 minutes',
            'Voice-over for a short video of yours',
            'Song demo: voice plus one instrument',
            'Audio story: narration, sound effects, room tone',
            'Pick one you can record with a phone or laptop',
          ],
        },
      },
      { say: 'Anyone in it must agree, in writing, to be recorded and shared, even a friend. In some U.S. states, recording without everyone’s consent is illegal.' },
      {
        say: 'Next, write the brief. Pros start every job from one: who it is for, what it should do, and how long it is. Then the technical spec, as in unit 3.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Brief: audience, purpose, length, style',
            'Spec: 48 kHz, 24-bit; final −16 LUFS, ≤ −1 dBTP',
            'Space: your quietest, most padded corner',
            'Gear: mic, headphones, Audacity, a pop filter',
            'Schedule: record, edit, mix, finish, with dates',
          ],
        },
      },
      {
        check: {
          ask: 'Which target fits a podcast episode you will share online?',
          replies: ['−24 LKFS, the U.S. TV target', 'About −16 LUFS with true peaks ≤ −1 dBTP', '0 dBFS peaks for maximum loudness', '−60 dB RMS'],
          right: 1,
          why: 'Online spoken word is commonly mastered near −16 LUFS with a −1 dBTP ceiling. −24 LKFS is for U.S. broadcast TV, and 0 dBFS peaks would clip in conversion.',
        },
      },
      { say: 'Keep the scope small. One guest, one topic, one room. Every extra voice, song or location adds hours you do not have.' },
      { say: 'Now the budget. You have no money to spend, but you do have time and disk. Plan both, the way Bea plans her chart on the wall.' },
      {
        solve: {
          title: 'Storage for the raw takes',
          prompt: 'You plan 30 minutes of raw recording on 2 mono tracks (you and your guest), at 48 kHz and 24-bit. How many MB is that, with 1 MB = 1,000,000 bytes?',
          answer: 518.4,
          tolerance: 1,
          unit: 'MB',
          hints: [
            'One track: 48,000 × 3 bytes × 1,800 seconds.',
            'That is 259,200,000 bytes. Two tracks double it.',
          ],
          solution: '48,000 × 3 × 1,800 = 259,200,000 bytes a track. × 2 = 518,400,000 bytes, about 518 MB. With a backup copy, keep a gigabyte free before you start.',
          after: 'About half a gigabyte. Check your free space now, not mid-take.',
        },
      },
      { say: 'Bea is at the demonstration table with her chart. She plans projects for a living. Come and break your project into tasks with her.' },
      {
        lab: {
          title: 'Breaking the project into tasks',
          intro: 'Come to the demonstration table. Bea lays out cards for a podcast episode. Put them in order and find what could make you late.',
          steps: [
            {
              do: 'Lay out the task cards',
              see: 'Book the guest, write questions, test the space, record, edit, mix, measure loudness, export, write the description. Nine cards.',
            },
            {
              do: 'Find the task that everything waits on',
              ask: 'Which task, if it slips, delays every task after it?',
              replies: ['Booking the guest', 'Writing the description', 'Choosing a cover image'],
              right: 0,
              why: 'Nothing can be recorded until the guest has a date. It is on the critical path, so it goes first and gets a backup date.',
            },
            {
              do: 'Put a time on each card',
              see: 'Bea writes estimates: 30 minutes to test the space, 1 hour to record, 2 hours to edit, 1 hour to mix. Editing takes longer than recording.',
            },
            {
              do: 'Add a buffer to the plan',
              ask: 'Bea adds an extra day before the deadline. Why?',
              replies: ['Something always takes longer than planned', 'To make the project look bigger', 'Because files need a day to save'],
              right: 0,
              why: 'Estimates are usually short, and a guest may cancel. A buffer turns a surprise into a delay you already planned for.',
            },
          ],
          record: 'In your notebook: your project’s tasks in order, with a time for each and the one task on the critical path.',
          after: 'Now your plan is a schedule, not a wish. That is the difference between projects that finish and projects that drift.',
        },
      },
      { say: 'Bea has a rule: if a task has no date, it will not happen. Put a real date beside every card in your plan.' },
      { say: 'A rule of thumb from studios: editing spoken word takes two to four times as long as the recording. Plan for it, or you will rush the edit.' },
      {
        check: {
          ask: 'You plan 45 minutes of recording for your podcast. About how long should you allow for editing?',
          replies: ['Ten minutes', 'One and a half to three hours', 'The same 45 minutes', 'A full week'],
          right: 1,
          why: 'Two to four times the recording time is the usual range for spoken-word editing: 90 to 180 minutes for 45 minutes of raw audio.',
        },
      },
      {
        say: 'Test your space before the real session. Record 30 seconds of talk and 10 seconds of silence, and check the noise floor against −60 dB.',
        board: {
          title: 'Test the space first',
          lines: [
            '30 s of talk, 10 s of silence, in your chosen corner',
            'Noise floor ≤ −60 dB? Room sound dry enough?',
            'Hum or buzz? Find it and switch it off',
            'Fails? Try another corner before record day',
          ],
        },
      },
      { pause: 'Questions about choosing or planning your project? This is the moment to make it smaller if it feels too big.' },
      { say: 'If your project includes music, choose it now: your own, or a track whose license lets you use it. Write the source in your plan.' },
      { say: 'Write the plan on one page and keep it in your project folder. Next lesson, you record.' },
      {
        note: {
          prompt: 'Write your project’s brief in three lines: who it is for, what it should do, how long it will be.',
          example: 'For my classmates: a 4-minute podcast where I ask a friend how she learned to code. Friendly, clear, one guest, posted to my portfolio.',
        },
      },
    ],
    recap: [
      'Pick a short, real project: a podcast, voice-over, song demo or audio story, made with gear you own.',
      'A one-page plan holds the brief, the spec (48 kHz, 24-bit, −16 LUFS, ≤ −1 dBTP), the space, the gear and a dated schedule.',
      'Find the critical path, allow two to four times the recording time to edit, add a buffer, and get consent from anyone recorded.',
    ],
    words: [
      { term: 'brief', means: 'A short statement of who a project is for, what it does and how long it is' },
      { term: 'critical path', means: 'The chain of tasks where any delay makes the whole project late' },
      { term: 'buffer', means: 'Extra time added to a schedule for surprises' },
      { term: 'consent', means: 'A person’s agreement, best in writing, to be recorded and shared' },
      { term: 'scope', means: 'How much a project will include, and what it will not' },
    ],
    homework: {
      deed: 'Write a one-page plan for your recording project',
      how: 'Choose your project. On one page write: the brief (audience, purpose, length), the spec (48 kHz, 24-bit, −16 LUFS, −1 dBTP), the space you will use, your gear, the task list with times, the critical path and dated deadlines. If anyone else is in it, send them a message asking for their consent to record and share, and keep the reply.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acou303-14',
    title: 'Your project: record and edit',
    minutes: 13,
    goals: [
      'Set up and record your project cleanly, with headroom',
      'Edit without clicks, using zero crossings, crossfades and room tone',
      'Keep the raw files safe and the edit organized',
    ],
    steps: [
      {
        say: 'Today you record and edit your project for real. Everything from Practice comes together: gain, distance, buffer, and a quiet, dead space.',
        board: {
          title: 'Record day',
          lines: [
            'Set up: space, mic, pop filter, headphones',
            'Session: 48 kHz, 24-bit, small buffer',
            'Gain on the loudest part; peaks −12 to −6 dBFS',
            'Room tone first: 10 to 20 seconds of silence',
          ],
        },
      },
      { say: 'Silence your phone, close the window, and turn off what hums. Then record room tone before anyone speaks. You will need it in the edit.' },
      { say: 'Do a short test take and listen back on headphones. Check for hum, pops and room sound now. Five minutes here saves an hour later.' },
      {
        say: 'If you have a guest, record each person on their own mic and track if you can. Then you can set each level and cut each cough separately.',
        board: {
          title: 'Recording two people',
          lines: [
            'One mic and one track each, if you can',
            'Same distance for both: 10 to 20 cm',
            '3:1 rule: mics three times as far apart as mouth to mic',
            'Watch both meters, and keep the talk going',
          ],
        },
      },
      {
        solve: {
          title: 'Matching two voices',
          prompt: 'Your voice peaks at −9 dBFS. Your guest, who sat farther back, peaks at −16 dBFS. How many dB of gain should you add to the guest’s track to match your peaks?',
          answer: 7,
          unit: 'dB',
          hints: [
            'You want the guest at −9 dBFS too.',
            'Gain = −9 − (−16).',
          ],
          solution: 'Gain = −9 − (−16) = +7 dB. Raising it also raises the guest’s room sound and noise by 7 dB, which is why matching the distance while recording is better than fixing it after.',
          after: 'Seven decibels. Next time, move the guest’s mic in instead.',
        },
      },
      {
        check: {
          ask: 'Halfway through, you notice the guest’s track is peaking at 0 dBFS. What should you do?',
          replies: [
            'Keep going and fix it in the mix',
            'Pause, lower the guest’s gain, and redo that part',
            'Raise your own gain to match',
            'Switch to 16 bits',
          ],
          right: 1,
          why: 'Clipping is permanent. A polite pause and a retake now beats a ruined answer you cannot repair later.',
        },
      },
      { say: 'Before the guest leaves, record a few lines again where they stumbled. Pickups are easy now and impossible later.' },
      { say: 'Before you edit, save a copy of the raw files and never edit that copy. If an edit goes wrong, you can always start over.' },
      {
        say: 'Now the edit. Cuts can click if they land where the wave is not at zero. Audacity can snap a selection to zero crossings: press Z.',
        board: {
          title: 'Clean edits',
          lines: [
            'Cut at zero crossings (Audacity: Select > At Zero Crossings, Z)',
            'Or use a short crossfade, 5 to 20 ms',
            'Fill gaps with room tone, never digital silence',
            'Remove long pauses, ums that distract, coughs',
          ],
        },
      },
      {
        solve: {
          title: 'How long is a crossfade?',
          prompt: 'Your project runs at 48 kHz. A crossfade lasts 10 milliseconds. How many samples is that?',
          answer: 480,
          unit: 'samples',
          hints: [
            'Samples = sample rate × time in seconds.',
            '10 ms = 0.01 s. 48,000 × 0.01.',
          ],
          solution: '48,000 samples a second × 0.010 s = 480 samples. Long enough to hide a click, short enough that no one hears the fade.',
          after: 'Four hundred eighty samples. Your ears hear the click, not the fade.',
        },
      },
      {
        check: {
          ask: 'You cut out a long pause and the gap is filled with digital silence. On headphones it sounds odd. Why?',
          replies: [
            'The room’s background sound drops out and comes back, which the ear notices',
            'Digital silence is too loud',
            'Silence changes the sample rate',
            'Headphones cannot play silence',
          ],
          right: 0,
          why: 'Every room has a faint sound. When it vanishes and returns, the edit is obvious. Room tone keeps the background steady across the cut.',
        },
      },
      { say: 'A common mistake is editing on cheap laptop speakers. Edit on headphones you know, so you hear every click, breath and hum.' },
      { say: 'Edit for the listener, not to be perfect. Leave natural breaths and a few ums. Over-edited speech sounds rushed and robotic.' },
      {
        say: 'Keep the project tidy as you go. It is part of the job, and it is what lets you hand work to someone else.',
        board: {
          title: 'Organized as you go',
          lines: [
            'Folder: Raw, Edit, Mix, Final, Notes',
            'Names: Project_Part_Take, versions v1, v2',
            'Note what you cut and why, with times',
            'Back up 3-2-1 at the end of the day',
          ],
        },
      },
      { say: 'Save often. Audacity keeps your work in one project file; save it, and export a backup WAV of the edit at the end of each day.' },
      { pause: 'Questions on recording or editing before you start your own?' },
      { say: 'When the edit is done, listen once from start to finish without stopping. Write down every spot that bothers you. That list is next lesson’s work.' },
      {
        note: {
          prompt: 'Write your recording log: where you recorded, gain settings, peak levels, the noise floor, and any problems you heard.',
          example: 'Closet, 15 cm, gain 32 dB. Peaks −10 dBFS, noise −63 dB. Guest at −15 dBFS, raised 5 dB. Fridge hum in take 2: retook.',
        },
      },
    ],
    recap: [
      'Record room tone first, set gain on the loudest part, and keep peaks −12 to −6 dBFS; stop and retake if anything clips.',
      'Cut at zero crossings or with a short crossfade, and fill gaps with room tone, never digital silence.',
      'Keep the raw files untouched, organize folders and names, and back up 3-2-1 every day.',
    ],
    words: [
      { term: 'zero crossing', means: 'A point where the waveform crosses zero, where a cut makes no click' },
      { term: 'crossfade', means: 'One clip fading out as the next fades in, to hide a cut' },
      { term: 'take', means: 'One recorded attempt at a part' },
      { term: 'raw files', means: 'The recordings exactly as captured, before any editing' },
      { term: 'digital silence', means: 'Samples of exactly zero, with no room sound at all' },
    ],
    homework: {
      deed: 'Record and edit your project, with a recording log',
      how: 'Following your plan, record room tone, then your project, at 48 kHz and 24-bit in your chosen space. Save the raw files in a Raw folder and do not touch them. Edit a copy in Audacity: cut at zero crossings, fill gaps with room tone, remove distracting pauses. Write your recording log and back up the project 3-2-1.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acou303-15',
    title: 'Your project: mix, measure and improve',
    minutes: 14,
    goals: [
      'Mix your project with EQ, compression and balance',
      'Measure it against your spec and fix what fails',
      'Get real feedback from a listener and act on it',
    ],
    steps: [
      {
        say: 'You have an edit. Today you mix it, measure it against your plan’s spec, and improve it with the checks you learned in Practice.',
        board: {
          title: 'Check and improve',
          lines: [
            'Mix: high-pass, EQ cuts, gentle compression',
            'Balance: every voice or part clear',
            'Measure: loudness, true peak, noise',
            'Listen: three systems, mono, a reference, a person',
          ],
        },
      },
      {
        say: 'A voice chain, in the usual order: a high-pass near 80 Hz, a cut where it is muddy, a compressor at 2:1 to 3:1, and a de-esser if needed.',
        board: {
          title: 'A simple voice chain',
          lines: [
            'High-pass at 80 to 100 Hz',
            'Cut mud near 200 to 400 Hz if needed',
            'Compressor 2:1 to 3:1, 3 to 6 dB of gain reduction',
            'Limiter on the master, ceiling −1 dBTP',
          ],
        },
      },
      {
        solve: {
          title: 'Q of a mud cut',
          prompt: 'You cut a muddy band centered at 250 Hz. It needs to cover about 100 Hz of bandwidth. What Q should you set?',
          answer: 2.5,
          tolerance: 0.05,
          hints: [
            'Q = center frequency / bandwidth.',
            '250 / 100.',
          ],
          solution: 'Q = f0 / bandwidth = 250 / 100 = 2.5. A moderate Q: wide enough to clear the mud, narrow enough to leave the voice’s body.',
          after: 'Q of two and a half. A sensible cut, not a surgical one.',
        },
      },
      { say: 'Mix at a steady, moderate level, and turn it down from time to time. A balance that holds at low volume is a good balance.' },
      { say: 'Now measure against your spec. A free meter, such as Youlean Loudness Meter, gives integrated loudness and true peak for the whole file.' },
      {
        solve: {
          title: 'Bringing your mix to −16 LUFS',
          prompt: 'Your mix measures −19.3 LUFS integrated, with a true peak of −3.8 dBTP. You add gain to reach −16 LUFS. What is the new true peak, in dBTP? Give the number with its sign.',
          answer: -0.5,
          tolerance: 0.05,
          unit: 'dBTP',
          hints: [
            'Gain needed: −16 − (−19.3) = +3.3 dB.',
            'New peak: −3.8 + 3.3.',
          ],
          solution: 'Gain = +3.3 dB. New peak = −3.8 + 3.3 = −0.5 dBTP, over your −1 dBTP ceiling. Put a limiter on the master at −1 dBTP, then measure again: the loudness should still be about −16 LUFS.',
          after: 'Half a decibel over. The limiter takes care of it; then measure again to be sure.',
        },
      },
      {
        check: {
          ask: 'After limiting, you measure again and get −16.2 LUFS and −1.0 dBTP. Your spec says −16 LUFS ±1 and ≤ −1 dBTP. Is it in spec?',
          replies: ['No, it must be exactly −16.0', 'Yes, both numbers are inside the spec', 'No, the peak must be 0 dBTP', 'Only if it is in stereo'],
          right: 1,
          why: '−16.2 is inside −16 ±1, and −1.0 dBTP meets the ceiling. A spec with a tolerance is met anywhere in its range.',
        },
      },
      { say: 'Use the meter’s integrated reading over the whole piece, not a few seconds. The short-term number jumps around with every phrase.' },
      { say: 'Numbers are not enough; it has to sound right. Teo has your kind of mix on the desk. Let’s run the listening checks together.' },
      {
        lab: {
          title: 'The listening checks',
          at: 2,
          intro: 'Come to the mixing desk. A finished voice mix is loaded beside a professional podcast at the same loudness. Run the checks a mix engineer runs.',
          steps: [
            {
              do: 'Switch between the mix and the reference',
              see: 'At equal loudness the reference voice sounds clearer and closer. Yours is a little dull and boomy beside it.',
            },
            {
              do: 'Find what makes yours sound duller',
              ask: 'The reference has less energy at 200 to 300 Hz than yours. What is the gentlest fix?',
              replies: ['A broad cut of 2 to 3 dB near 250 Hz', 'A 12 dB boost at 10 kHz', 'More compression'],
              right: 0,
              why: 'Too much low-mid energy masks the clarity higher up. A small cut there brings the voice forward without the harshness of a big treble boost.',
            },
            {
              do: 'Play it on a phone speaker and in mono',
              see: 'On the phone the voices are clear. In mono nothing vanishes, because both voices were recorded on mono tracks panned to the center.',
            },
            {
              do: 'Play it for Bea, who has not heard it',
              ask: 'Bea says she lost track in the middle section. What do you do with that?',
              replies: ['Note the time, listen again there, and tighten or clarify it', 'Ignore it, since she is not an engineer', 'Make the whole mix louder'],
              right: 0,
              why: 'A fresh listener hears what you no longer can. Find the exact spot and fix the content or the edit there. Listeners rarely give technical words, but they are rarely wrong.',
            },
          ],
          record: 'In your notebook: your fix list, each item with the check that found it.',
          after: 'Measure, compare, listen fresh, fix, and measure again. That loop is what makes good work great.',
        },
      },
      {
        say: 'When you ask a friend to listen, ask specific questions. Not “Is it good?” but “Where did you lose interest?” and “Was any word hard to hear?”',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Where did your attention drift? Give me a time.',
            'Was any word hard to understand?',
            'Did any sound distract you?',
            'Thank them; decide later what to change',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend says, “It’s fine.” What is the most useful thing to ask next?',
          replies: [
            'Nothing, fine means done',
            '“Where did your attention drift, if anywhere?”',
            '“Can you mix it for me?”',
            '“Do you like my voice?”',
          ],
          right: 1,
          why: 'Polite listeners say “fine.” A specific question with a time attached turns politeness into something you can act on.',
        },
      },
      { say: 'If two voices sound different, small EQ moves help them sit together. Match their tone first, then their levels.' },
      { say: 'Keep a version history. Save the mix as v1 before changes, v2 after. If a fix makes it worse, you can go back in one step.' },
      {
        say: 'Do not fix everything at once. Pick the three biggest problems, fix them, and measure again. Small, checked steps beat a big rewrite.',
        board: {
          title: 'The improve loop',
          lines: [
            'Save the mix as a version: v1',
            'Fix the three biggest problems on the list',
            'Measure loudness and peak again',
            'Listen fresh; save v2; stop when fixes get small',
          ],
        },
      },
      { say: 'Then measure once more. Every fix can move the loudness, so the last measurement is the only one that counts.' },
      { pause: 'Questions about mixing, measuring or feedback before you work on yours?' },
      { say: 'Stop improving when the fixes get small and the deadline is near. Finished and good beats perfect and late. Next lesson you finish it.' },
      {
        explain: {
          ask: 'In your own words: how you checked your mix, what you found, and how you decided what to fix first.',
          look: ['LUFS', 'peak', 'reference', 'mono', 'listener', 'fix'],
          model: 'I measured loudness and true peak against my spec and added a limiter at −1 dBTP. I compared with a reference at equal loudness, checked on a phone and in mono, and played it for a friend. I fixed the three biggest problems first: the low-mid mud, a quiet guest line, and a slow middle section.',
        },
      },
    ],
    recap: [
      'A voice chain: high-pass, a mud cut, gentle compression, and a master limiter at −1 dBTP.',
      'Measure against your spec; gain to target raises the peaks by the same amount, so limit and measure again.',
      'Compare with a reference, check on a phone and in mono, ask a listener specific questions, and fix the three biggest problems first.',
    ],
    words: [
      { term: 'voice chain', means: 'The processing a voice goes through, in order' },
      { term: 'de-esser', means: 'A compressor that only acts on harsh s sounds' },
      { term: 'tolerance', means: 'How far a measured value may be from its target and still pass' },
      { term: 'version history', means: 'Saved copies of a project at each stage: v1, v2, v3' },
      { term: 'fix list', means: 'A written list of problems found, each with what found it' },
    ],
    homework: {
      deed: 'Mix your project, measure it and fix the top three problems',
      how: 'Mix your edited project: high-pass, any mud cut, gentle compression and a −1 dBTP limiter. Measure integrated loudness and true peak with a free meter. Listen on a phone speaker, earbuds and in mono, and compare with a professional podcast or song like yours. Play it for one person and ask where their attention drifted. Write a fix list, fix the top three, and save v1 and v2.',
      link: 'https://youlean.co/youlean-loudness-meter/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acou303-16',
    title: 'Your project: finish, export and show it',
    minutes: 14,
    goals: [
      'Export your project in the right formats with proper metadata',
      'Present it in a portfolio and describe it on a résumé',
      'Choose what to learn next in audio engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You finish your project, export it properly, and learn how to show it so it opens doors.',
        board: {
          title: 'Finish and show',
          lines: [
            'Final check against your spec',
            'Export: a master WAV and a sharing MP3',
            'Metadata, a description and credits',
            'Portfolio, résumé and interview',
          ],
        },
      },
      { say: 'Before export, play the whole thing once more, start to finish, on headphones. Measure it one last time. Then freeze it: no more changes.' },
      {
        say: 'Export two files. A master WAV, at full quality, that you keep forever. And a compressed copy for sharing, such as an MP3 at 192 kbps or more.',
        board: {
          title: 'Export',
          lines: [
            'Master: WAV, 48 kHz, 24-bit (keep it forever)',
            'Share copy: MP3, 192 kbps or higher, 44.1 or 48 kHz',
            'Name: Artist_Title_Master_v3.wav',
            'Fill in title, artist, year and description tags',
          ],
        },
      },
      {
        solve: {
          title: 'Size of the sharing copy',
          prompt: 'Your finished piece is 3 minutes long. You export an MP3 at a constant 192 kbps. How many MB is it, with 1 MB = 1,000,000 bytes? Give one decimal place.',
          answer: 4.3,
          tolerance: 0.05,
          unit: 'MB',
          accept: ['4.32'],
          hints: [
            '192 kbps is 192,000 bits each second. Multiply by 180 seconds.',
            '34,560,000 bits ÷ 8 bits a byte.',
          ],
          solution: '192,000 × 180 = 34,560,000 bits ÷ 8 = 4,320,000 bytes = 4.32 MB, about 4.3 MB. The 24-bit stereo WAV master of the same length is about 52 MB: twelve times bigger.',
          after: 'About four megabytes: easy to email or upload. Keep the WAV for anything that needs quality.',
        },
      },
      {
        check: {
          ask: 'A video editor wants your piece next year for a project. Which file do you send?',
          replies: ['The 128 kbps MP3', 'The master WAV at 48 kHz, 24-bit', 'A recording of it playing on your phone', 'The raw takes'],
          right: 1,
          why: 'The master WAV has no lossy compression, so it survives further editing and encoding. That is why you keep it forever.',
        },
      },
      { say: 'Credit everyone: guests, musicians, and the source and license of any music or sound effect you used. That is honest, and often a license term.' },
      {
        say: 'Now show it. A portfolio is a simple page with your best work: the audio, one paragraph on each piece, and what you did. Quality beats quantity.',
        board: {
          title: 'A portfolio entry',
          lines: [
            'The piece itself, playable in the browser',
            'One paragraph: what it is and who it was for',
            'What you did: recorded, edited, mixed, mastered',
            'The numbers: −16 LUFS, −1 dBTP, 48 kHz',
            'A before-and-after clip, if you have one',
          ],
        },
      },
      { say: 'Write the paragraph now, at your writing desk. Say what it is, what you did, and one measurable result.' },
      {
        code: {
          title: 'Your portfolio paragraph',
          kind: 'write',
          prompt: 'Write the portfolio paragraph for your project: what it is, what you did, and the spec you met. Two to four sentences.',
          starter: '',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Says what you did (recorded, edited, mixed …)', uses: '\\b(recorded|edited|mixed|mastered|produced)\\b', flags: 'i' },
            { name: 'Gives a measured result (LUFS, dB or kHz)', uses: 'LUFS|dB|kHz', flags: 'i' },
          ],
          hints: [
            'Start with what the piece is: “A four-minute podcast episode in which …”',
            'Then what you did: “I recorded it in a home closet booth, edited it in Audacity and mixed it to −16 LUFS.”',
          ],
          solution: 'A four-minute podcast episode in which a friend explains how she taught herself to code. I recorded both voices in a padded closet at 48 kHz, edited the talk in Audacity, and mixed it with EQ and gentle compression. The final file meets podcast delivery standards at −16 LUFS with true peaks under −1 dBTP.',
          review: 'Look for a clear first sentence saying what the piece is, the student’s own tasks named plainly, and at least one real measured number.',
          after: 'Clear, specific and checkable. Anyone hiring can see exactly what you can do.',
        },
      },
      {
        say: 'On a résumé: one line on what you made, with what, and the result. In an interview, tell it as a story: the problem, your fix, the lesson.',
        board: {
          title: 'Résumé and interview',
          lines: [
            'Podcast pilot (4 min): recorded, edited, mixed',
            'Met −16 LUFS / −1 dBTP; Audacity, Youlean meter',
            'Interview: the problem, your fix, what you learned',
            'Bring the noise-floor story: it shows judgment',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the strongest kind of answer?',
          replies: [
            'Nothing went wrong',
            'A real problem, how you found it, what you did, and what you would do next time',
            'Blame the equipment',
            'Talk about a different project',
          ],
          right: 1,
          why: 'Interviewers want to see how you work through trouble. A specific problem, your method and the lesson learned show judgment.',
        },
      },
      { say: 'Share your work where it can be heard: a free podcast host, a video site, or your own page. Ask a few people to listen and reply.' },
      { pause: 'Questions about exporting, your portfolio or the résumé line?' },
      {
        say: 'What next? Audio work is wide. Pick a direction and build on it with free tools first, then courses and certifications.',
        board: {
          title: 'Where to go next',
          lines: [
            'Studio: a DAW like Reaper or Pro Tools; mic technique',
            'Live sound: volunteer at a venue, church or school',
            'Measurement: Room EQ Wizard; acoustic consulting',
            'Join the Audio Engineering Society (student rates)',
          ],
        },
      },
      { say: 'Keep learning by doing. Record something small every week, and listen back a month later. You will hear how much you have grown.' },
      { say: 'Protect your ears for the whole career. Keep listening levels moderate, wear earplugs at loud shows, and take breaks. Ears do not grow back.' },
      { say: 'You started this class with a microphone and a speaker. You end it with a finished piece and a way of working. Well done.' },
      {
        note: {
          prompt: 'Write your résumé line for this project and one direction you will take next, with a first step and a date.',
          example: 'Podcast pilot: recorded, edited and mixed a 4-min episode to −16 LUFS. Next: volunteer on live sound at my school, ask by Friday.',
        },
      },
    ],
    recap: [
      'Export a master WAV (48 kHz, 24-bit) to keep and an MP3 at 192 kbps or more to share, named and tagged.',
      'Credit everyone and every license. A portfolio entry says what it is, what you did and the numbers you met.',
      'On a résumé: one line with the result. In an interview: the problem, your fix, the lesson. Then pick a direction and protect your ears.',
    ],
    words: [
      { term: 'master file', means: 'The full-quality final file, kept for every future use' },
      { term: 'lossy compression', means: 'Making a file smaller by discarding sound the ear is less likely to notice, as MP3 does' },
      { term: 'metadata', means: 'Information stored in a file, such as title, artist and year' },
      { term: 'portfolio', means: 'A collection of your best work, with notes, to show others' },
      { term: 'DAW', means: 'Digital audio workstation: a program for recording, editing and mixing' },
      { term: 'credits', means: 'The names of everyone who contributed and the sources used' },
    ],
    homework: {
      deed: 'Export your project, write its portfolio entry and share it',
      how: 'Measure your mix one last time, then export a master WAV (48 kHz, 24-bit) and an MP3 at 192 kbps with title, artist and year tags. Write the portfolio paragraph and the credits. Put both on a simple page (a free site builder or a shared folder) and send the link to one person whose opinion you value. Add the résumé line to your résumé.',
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
  {
    ask: 'A microphone gives 5 mV on a guitar amp. About how much preamp gain brings it to line level, +4 dBu (1.228 V)?',
    replies: ['About 48 dB', 'About 24 dB', 'About 246 dB', 'About 6 dB'],
    right: 0,
    why: 'Gain = 20 log10(1.228 / 0.005) = 20 log10(245.6) = 47.8 dB. A voltage ratio uses 20 log10, not the ratio itself.',
  },
  {
    ask: 'Your interface runs at 44.1 kHz with a 256-sample buffer. About how much latency does one buffer add?',
    replies: ['0.17 ms', '5.8 ms', '58 ms', '256 ms'],
    right: 1,
    why: 'Latency = buffer / sample rate = 256 / 44,100 = 0.0058 s, about 5.8 ms. The round trip is at least twice that.',
  },
  {
    ask: 'A bell EQ is centered at 3 kHz with Q = 6. About how wide a band does it affect?',
    replies: ['18 kHz', '6 Hz', '500 Hz', '3 kHz'],
    right: 2,
    why: 'Bandwidth = f0 / Q = 3,000 / 6 = 500 Hz. A higher Q makes the band narrower.',
  },
  {
    ask: 'A compressor has threshold −30 dBFS and ratio 5:1. A peak arrives at −10 dBFS. How much gain reduction does its meter show?',
    replies: ['4 dB', '20 dB', '5 dB', '16 dB'],
    right: 3,
    why: 'The peak is 20 dB over. At 5:1, 4 dB survive, so the output is −26 dBFS. Gain reduction = −10 − (−26) = 16 dB.',
  },
  {
    ask: 'By the NIOSH guideline (85 dBA for 8 hours, a 3 dB exchange rate), about how long can a listener safely spend at 91 dBA?',
    replies: ['2 hours', '4 hours', '6 hours', '30 minutes'],
    right: 0,
    why: '91 is two 3 dB steps above 85, so the time halves twice: 8 → 4 → 2 hours.',
  },
  {
    ask: 'What integrated loudness does U.S. broadcast television expect under ATSC A/85, the standard behind the CALM Act?',
    replies: ['−14 LUFS', '−24 LKFS', '−16 LUFS', '0 dBFS'],
    right: 1,
    why: 'ATSC A/85 sets −24 LKFS for U.S. TV. LKFS and LUFS are the same unit. Streaming music and podcasts usually sit louder, near −14 to −16.',
  },
  {
    ask: 'A listener sits at the exact middle of a room 4.9 m long and a bass note near 35 Hz almost vanishes. Why?',
    replies: [
      'The speakers cannot play 35 Hz',
      'The bit depth is too low',
      'The first length mode (343 / 9.8 = 35 Hz) cancels at the room’s middle',
      'The microphone is clipping',
    ],
    right: 2,
    why: 'The first axial mode along the length has its pressure null at mid-room. Moving the seat off center fills the dip; an EQ boost cannot.',
  },
  {
    ask: 'An ACX audiobook chapter measures RMS −25 dB, peaks −8 dB and noise floor −68 dB. What must change before it passes?',
    replies: [
      'The peaks must come down to −9 dB',
      'The noise floor must drop to −75 dB',
      'Nothing: it passes',
      'The RMS must rise into −23 to −18 dB',
    ],
    right: 3,
    why: 'ACX wants RMS −23 to −18 dB, peaks ≤ −3 dB and noise ≤ −60 dB. Only the RMS fails. About 3 dB of gain fixes it: peaks −5, noise −65.',
  },
  {
    ask: 'Why should a gap cut from spoken audio be filled with room tone rather than digital silence?',
    replies: [
      'The background sound would drop out and return, which makes the edit obvious',
      'Digital silence makes the file larger',
      'Room tone raises the loudness to the target',
      'Digital silence clips',
    ],
    right: 0,
    why: 'Every room has a faint sound. If it vanishes for a moment the ear notices. Room tone keeps the background steady across the cut.',
  },
  {
    ask: 'You compare your mix with a reference track. Why match their loudness first?',
    replies: [
      'Loudness meters only work on matched files',
      'Ears favor whichever is louder, so an unmatched test judges volume, not the mix',
      'The reference will clip if it is louder',
      'It changes the sample rate to match',
    ],
    right: 1,
    why: 'A track a little louder sounds fuller and better. Matching loudness makes the comparison about tone and balance, which is what you can fix.',
  },
];
