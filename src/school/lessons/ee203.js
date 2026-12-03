// EE 203 — Signals & Systems. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// Signals in time (sinusoids, steps, impulses); systems (linearity, time invariance,
// convolution); the frequency view (Fourier series and spectra); filters, sampling
// and aliasing. Stations: 0 the demonstration table, 1 the circuit bench (Imani:
// generator, scope, converter), 2 the spark tower (Teodor). Calculus II is the
// prerequisite; EE 201's RC time constant and EE 202's filters are used, not
// re-taught. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee203-1',
    title: 'Signals in Time: Sinusoids, Steps and Impulses',
    minutes: 13,
    goals: [
      'Read amplitude, frequency, period and phase from a sinusoid',
      'Describe the unit step and the unit impulse',
      'Shift a signal in time and turn a delay into a phase',
    ],
    steps: [
      {
        say: 'Welcome back. Signals and Systems is the math of anything that changes in time: a heartbeat, a voice, a voltage on a wire.',
        board: {
          title: 'EE 203 · Lesson 1: Signals in time',
          lines: [
            'A signal is a function of time',
            'The sinusoid: four numbers describe it',
            'The step: a switch thrown',
            'The impulse: a hammer tap',
          ],
        },
      },
      { say: 'A signal is just a function: a number for each moment. We write x(t) for the value of signal x at time t, as a graph or a formula.' },
      {
        say: 'Continuous-time signals have a value at every instant. Discrete-time ones have values only at counted moments, the samples. Computers hold those.',
        board: {
          title: 'Two kinds of signal',
          lines: [
            'Continuous time: x(t), t any real number',
            'Discrete time: x[n], n = 0, 1, 2 …',
            'x[n] = x(n × T_s) when sampled every T_s seconds',
          ],
        },
      },
      {
        say: 'The most important signal is the sinusoid. Four numbers describe it completely.',
        board: {
          title: 'The sinusoid',
          lines: [
            'x(t) = A cos(2π f t + φ)',
            'A amplitude · f frequency (Hz) · φ phase',
            'Period T = 1 ÷ f · angular frequency ω = 2π f',
            '3 cos(2π·5·t + π/3): A = 3, f = 5 Hz,',
            'T = 0.2 s, φ = 60°',
          ],
        },
      },
      { say: 'Why sinusoids? Through a linear circuit, a sinusoid comes out as the same frequency, only scaled and shifted. The rest of this class rests on that.' },
      {
        say: 'Phase is a shift in time. A positive phase means the wave starts early: it leads. A phase of 90 degrees is a quarter of a period.',
        board: {
          title: 'Phase and delay',
          lines: [
            'cos(2π f (t − t₀)): the wave delayed by t₀',
            'A delay of t₀ is a phase of −360° × (t₀ ÷ T)',
            'sin(θ) = cos(θ − 90°)',
            '1 ms delay of a 250 Hz wave: 90° behind',
          ],
        },
      },
      { say: 'And size: a sinusoid’s rms value is its amplitude over root two. A U.S. outlet’s 120 V is rms. Its peak is about 170 V.' },
      {
        check: {
          ask: 'x(t) = 2 cos(2π · 50 · t). What is its period?',
          replies: ['50 ms', '20 ms', '2 ms', '100 ms'],
          right: 1,
          why: 'T = 1 ÷ f = 1 ÷ 50 Hz = 0.02 s = 20 ms. Frequency is how many cycles each second, and period is how long one cycle lasts.',
        },
      },
      {
        say: 'Now the unit step. It is 0 before time zero and 1 after: a switch thrown on at t = 0. Shifted, it turns on whenever you choose.',
        board: {
          title: 'The unit step u(t)',
          lines: [
            'u(t) = 0 for t < 0, 1 for t ≥ 0',
            'u(t − 2) turns on at t = 2 s',
            '5 u(t) is a 5 V battery connected at t = 0',
            'A pulse: u(t) − u(t − 1), on for 1 s',
          ],
        },
      },
      {
        say: 'The impulse is a pulse so narrow and tall that its area stays 1: zero everywhere except t = 0. Think of a hammer tap, a huge force for almost no time.',
        board: {
          title: 'The unit impulse δ(t)',
          lines: [
            'Zero except at t = 0, area = 1',
            'δ(t) is the rate of change of u(t)',
            'Sifting: ∫ x(t) δ(t − t₀) dt = x(t₀)',
            'Discrete: δ[n] = 1 at n = 0, else 0',
          ],
        },
      },
      {
        check: {
          ask: 'Which expression is zero before t = 3 s and 1 from then on?',
          replies: ['u(t + 3)', 'u(t) − 3', 'u(t − 3)', '3 u(t)'],
          right: 2,
          why: 'Replacing t by t − 3 slides the step to the right, to 3 seconds. u(t + 3) switches on early, at −3 s, which is the common slip.',
        },
      },
      { say: 'A delay is just a shift in time. Thunder is lightning’s sound, delayed by distance ÷ 343 meters a second. Three seconds is about a kilometer.' },
      { say: 'One last fact. Any signal can be built from scaled and shifted impulses. Hold onto it. It is the seed of the whole next lesson.' },
      {
        lab: {
          title: 'The function generator and the scope',
          at: 1,
          intro: 'Circuit bench. Imani has a function generator feeding two scope channels. Let us read the numbers of a sinusoid off the screen.',
          steps: [
            {
              do: 'Set the generator to a sine and read channel 1',
              see: 'The trace swings from +3 V to −3 V, six volts peak to peak. Amplitude is half of that: 3 V.',
            },
            {
              do: 'Count the divisions across one full cycle',
              ask: 'One cycle spans 4 ms. What is the frequency?',
              replies: ['4 Hz', '250 Hz', '25 Hz'],
              right: 1,
              why: 'f = 1 ÷ T = 1 ÷ 0.004 s = 250 Hz. The slip to watch for is 4 ms read as 4 Hz.',
            },
            {
              do: 'Show a delayed copy on channel 2',
              see: 'Channel 2 is the same sine, but each of its peaks arrives 1 ms after the matching peak on channel 1.',
            },
            {
              do: 'Turn the delay into a phase',
              ask: 'A 1 ms delay out of a 4 ms period is what phase lag?',
              replies: ['45°', '90°', '180°'],
              right: 1,
              why: '1 ms is a quarter of 4 ms, and a quarter of 360° is 90°. Phase is the delay as a fraction of a full period.',
            },
            {
              do: 'Press the generator’s step button',
              see: 'The trace sits at 0 V, jumps to 5 V and stays there: 5 u(t). That is a step, like closing a switch.',
            },
            {
              do: 'Press the narrow pulse button',
              see: 'A very short spike. If it is much narrower than anything in the circuit it drives, it behaves like an impulse, which is how engineers tap a system.',
            },
          ],
          record: 'In your own words: what do amplitude, frequency and phase each tell you about a sine wave?',
          after: 'Sine, step, impulse: the three test signals you will use for the rest of the class.',
        },
      },
      {
        solve: {
          title: 'The period of a tone',
          prompt: 'The note A above middle C has a frequency of 440 Hz. What is the period of its sine wave, in milliseconds?',
          answer: 2.27,
          tolerance: 0.01,
          unit: 'ms',
          hints: ['Period is one over frequency: T = 1 ÷ f.', '1 ÷ 440 = 0.00227 s. Convert seconds to milliseconds.'],
          solution: 'T = 1 ÷ f = 1 ÷ 440 Hz = 0.002273 s = 2.27 ms. A violin string produces that cycle 440 times each second.',
          after: 'Higher notes have shorter periods.',
        },
      },
      {
        solve: {
          title: 'How far behind?',
          prompt: 'A 1,000 Hz sine is delayed by 0.25 ms. By how many degrees does it lag?',
          answer: 90,
          unit: 'degrees',
          hints: ['The period of a 1,000 Hz wave is 1 ms.', 'The delay is 0.25 ms ÷ 1 ms = a quarter of a cycle. A cycle is 360°.'],
          solution: 'T = 1 ÷ 1,000 = 1 ms. The delay is 0.25 ms, a quarter of the period, so the lag is 0.25 × 360° = 90°.',
          after: 'A delay and a phase lag are the same thing, once you know the frequency.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four numbers that describe a sinusoid, and what each one changes about the picture.',
          example: 'Amplitude: how tall. Frequency: how many cycles a second. Phase: where in its cycle it starts. Period: how long one cycle lasts.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a sine has an amplitude, a frequency and a phase; a step is a switch; an impulse is a tap.' },
    ],
    recap: [
      'A sinusoid A cos(2π f t + φ) has amplitude A, frequency f, period 1 ÷ f and phase φ. Its rms is A ÷ 1.414.',
      'A delay of t₀ shifts the wave; as a phase it is 360° times t₀ over the period.',
      'The unit step u(t) is a switch thrown at t = 0. The unit impulse δ(t) is zero except at 0, with area 1.',
      'Any signal can be built from scaled and shifted impulses, which lesson 2 uses.',
    ],
    words: [
      { term: 'signal', means: 'a quantity that changes with time, written as a function such as x(t)' },
      { term: 'sinusoid', means: 'a wave of the form A cos(2π f t + φ)' },
      { term: 'period', means: 'the time of one cycle, T = 1 ÷ f' },
      { term: 'phase', means: 'a sinusoid’s shift in time, written as an angle' },
      { term: 'unit step', means: 'u(t): zero before t = 0 and one afterward' },
      { term: 'unit impulse', means: 'δ(t): an instant spike of area 1 at t = 0' },
      { term: 'sample', means: 'one value of a signal measured at a particular moment' },
    ],
    homework: {
      deed: 'Generate a tone in Audacity and measure its period',
      how: 'Install Audacity (free). Use Generate, Tone to make a 440 Hz sine, then zoom in until you see individual cycles. Measure the time between two peaks with the selection tool. It should be about 2.27 ms. Then generate 880 Hz and check that the period halves.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee203-2',
    title: 'Systems: Linearity and Convolution',
    minutes: 14,
    goals: [
      'Test a system for linearity and time invariance',
      'Say what an impulse response is and why it tells everything',
      'Compute a convolution of short discrete signals',
    ],
    steps: [
      {
        say: 'A system takes a signal in and gives a signal out: a filter, an amplifier, an echo, a phone line. Today: the kind of system we can fully understand.',
        board: {
          title: 'EE 203 · Lesson 2: Systems and convolution',
          lines: [
            'Linear and time-invariant (LTI)',
            'The impulse response h',
            'Convolution: y = x ∗ h',
            'An echo box, and an RC circuit',
          ],
        },
      },
      { say: 'A system is anything with an input and an output. In general it can do anything at all. We need rules to say something useful.' },
      {
        say: 'The first rule is linearity. Scale the input and the output scales. Add two inputs and the outputs add.',
        board: {
          title: 'Linearity',
          lines: [
            'S(a x₁ + b x₂) = a S(x₁) + b S(x₂)',
            'y = 3x: linear',
            'y = x²: not (double the input, four times the output)',
            'y = 2x + 3: not (zero in, 3 out)',
          ],
        },
      },
      {
        say: 'The second rule is time invariance. Delay the input and the output is delayed by the same amount. The system does not care what time it is.',
        board: {
          title: 'Time invariance',
          lines: [
            'x(t − t₀) in gives y(t − t₀) out',
            'y = 2x(t): time-invariant',
            'y = t × x(t): not (its gain depends on the clock)',
          ],
        },
      },
      { say: 'A system with both properties is called LTI. Circuits of resistors, capacitors and inductors are LTI. Real parts are LTI only approximately.' },
      { say: 'LTI is special because it has a complete theory. And remember the last fact from lesson 1: any signal is a pile of scaled, shifted impulses.' },
      {
        check: {
          ask: 'Which of these systems is NOT linear?',
          replies: ['y = 5x', 'y = x(t) − x(t − 1)', 'y = |x|', 'y = dx/dt'],
          right: 2,
          why: 'The absolute value breaks additivity: |1 + (−1)| = 0, but |1| + |−1| = 2. The other three only scale, delay, subtract or differentiate, which are linear.',
        },
      },
      {
        say: 'Feed an LTI system one impulse and record what comes out. That output is the impulse response, h. For an LTI system, h tells you everything.',
        board: {
          title: 'The impulse response',
          lines: [
            'δ in → h out',
            'δ delayed → h delayed (time invariance)',
            'δ scaled → h scaled (linearity)',
            'Any x is a pile of impulses, so y is a pile of copies of h',
          ],
        },
      },
      {
        say: 'Adding those scaled, shifted copies is called convolution. Place a copy of h at each input sample, scaled by that sample, and add them up.',
        board: {
          title: 'Discrete convolution',
          lines: [
            'y[n] = Σ x[k] × h[n − k]',
            'x = [1, 2, 3], h = [1, 1]',
            'y₀ = 1, y₁ = 2 + 1 = 3, y₂ = 3 + 2 = 5, y₃ = 3',
            'y = [1, 3, 5, 3]',
            'Length: 3 + 2 − 1 = 4',
          ],
        },
      },
      { say: 'A good check: the sum of y equals the sum of x times the sum of h. Here 6 times 2 is 12, and 1 + 3 + 5 + 3 is 12.' },
      {
        say: 'In continuous time the sum becomes an integral. A circuit you know is the best example: the RC low-pass, read across the capacitor.',
        board: {
          title: 'Convolution in continuous time',
          lines: [
            'y(t) = ∫ x(τ) h(t − τ) dτ, written y = x ∗ h',
            'RC low-pass: h(t) = (1 ÷ RC) e^(−t/RC) u(t)',
            'Its step response: 1 − e^(−t/RC), the integral of h',
            'x ∗ h = h ∗ x · x ∗ δ = x',
          ],
        },
      },
      { say: 'You met τ = RC in Circuits I. Now you see where it comes from: it is the decay rate of the impulse response. The same number, a deeper reason.' },
      {
        check: {
          ask: 'A signal of length 5 samples is convolved with an impulse response of length 3 samples. How long is the result?',
          replies: ['15', '8', '5', '7'],
          right: 3,
          why: 'The length is N + M − 1 = 5 + 3 − 1 = 7. The first copy of h starts at sample 0, and the last one ends 2 samples after the last input sample.',
        },
      },
      {
        lab: {
          title: 'The echo box',
          at: 0,
          intro: 'Come to the demonstration table. This box adds an echo. We will test it with an impulse, and find out why that is enough.',
          steps: [
            {
              do: 'Send in one click, a unit impulse',
              see: 'Out comes the click, then, three ticks later, a second click half as tall: heights 1 and 0.5. That is the box’s impulse response, h = [1, 0, 0, 0.5].',
            },
            {
              do: 'Send a click twice as tall',
              ask: 'What comes out?',
              replies: ['The same pattern, doubled: 2 and 1', 'The same two clicks, but twice as many', 'The same output as before'],
              right: 0,
              why: 'Doubling the input doubles the output: that is linearity. 2 × [1, 0, 0, 0.5] = [2, 0, 0, 1].',
            },
            {
              do: 'Send two unit clicks, one tick apart',
              ask: 'Predict the output.',
              replies: ['1, 1, 0, 0.5, 0.5', '1, 1, 0.5, 0.5, 0', '2, 0, 0, 1'],
              right: 0,
              why: 'Each click brings its own echo, the second one a tick later, and the two add: [1, 1, 0, 0.5, 0.5]. That is convolution.',
            },
            {
              do: 'Delay the input by 5 ticks',
              see: 'The output is exactly the same but delayed 5 ticks. That is time invariance.',
            },
            {
              do: 'Swap in the squarer box: y = x²',
              ask: 'A unit click gives 1. What does a click of height 2 give?',
              replies: ['4', '2', '1'],
              right: 0,
              why: 'A linear box would double its output to 2. This one gives 4, so it is not linear, and an impulse response alone would not describe it.',
            },
          ],
          record: 'In your own words: why is the impulse response enough to predict the output for any input?',
          after: 'Test with a click, and you can predict the response to anything. That is the power of LTI.',
        },
      },
      {
        solve: {
          title: 'Convolve by hand',
          prompt: 'Let x[n] = [1, 2, 1] for n = 0, 1, 2 and h[n] = [1, 2] for n = 0, 1. Find y[2], where y = x ∗ h.',
          answer: 5,
          hints: ['y[n] = x[0]h[n] + x[1]h[n−1] + x[2]h[n−2], using only samples that exist.', 'y[2] = x[1] × h[1] + x[2] × h[0] = 2 × 2 + 1 × 1.'],
          solution: 'y[0] = x0h0 = 1. y[1] = x0h1 + x1h0 = 2 + 2 = 4. y[2] = x1h1 + x2h0 = 4 + 1 = 5. y[3] = x2h1 = 2. So y = [1, 4, 5, 2], and y[2] = 5. Check: 4 × 3 = 12 = 1 + 4 + 5 + 2.',
          after: 'The sum check is quick and catches most slips.',
        },
      },
      {
        solve: {
          title: 'A step into an RC circuit',
          prompt: 'An RC low-pass has R = 2 kΩ and C = 500 µF, so τ = 1 s. A 5 V step is applied. What is the output at t = 2 s, in volts? Step response: 5(1 − e^(−t/τ)).',
          answer: 4.32,
          tolerance: 0.02,
          unit: 'V',
          hints: ['At t = 2 s and τ = 1 s, t/τ = 2.', '1 − e^(−2) = 1 − 0.1353 = 0.8647. Multiply by 5.'],
          solution: 'τ = 2,000 × 0.0005 = 1 s. y(2) = 5 × (1 − e^(−2)) = 5 × 0.8647 = 4.32 V. It matches the capacitor you charged in Circuits I.',
          after: 'The step response is the running integral of the impulse response.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does knowing the impulse response h tell you the output for every input?',
          look: ['impulse', 'scaled', 'shifted', 'add', 'linear', 'time-invariant'],
          model: 'Any input is a sum of scaled, shifted impulses. By linearity and time invariance, each one produces a scaled, shifted copy of h, and the outputs add. So h alone determines the output for every input.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: LTI means h is all you need, and the output is the input convolved with it.' },
    ],
    recap: [
      'Linear: scaling and adding inputs scales and adds outputs. Time-invariant: a delayed input gives a delayed output.',
      'The impulse response h is the output for a unit impulse. For an LTI system it determines the output for any input.',
      'Output = input convolved with h: y[n] = Σ x[k] h[n − k]. Length N + M − 1; sums multiply.',
      'An RC low-pass has impulse response (1/RC) e^(−t/RC); its step response is the integral of that.',
    ],
    words: [
      { term: 'linear', means: 'a system where scaling and adding inputs scales and adds outputs the same way' },
      { term: 'time-invariant', means: 'a system whose behavior does not change with the clock; delay in gives delay out' },
      { term: 'LTI', means: 'linear and time-invariant: the systems this class mostly studies' },
      { term: 'impulse response', means: 'h: the output of a system when the input is a unit impulse' },
      { term: 'convolution', means: 'the operation y = x ∗ h that gives the output of an LTI system' },
      { term: 'step response', means: 'the output when the input is a unit step, the integral of h' },
    ],
    homework: {
      deed: 'Convolve two short signals by hand, then check with a computer',
      how: 'Choose x = [2, 1, 3] and h = [1, 0, 2]. Convolve them on paper with the slide-and-add method and check that the sums multiply. Then check with Python’s numpy.convolve or with a spreadsheet. Write one sentence on what h does to a signal, as an echo or a smoothing.',
      link: 'https://numpy.org/doc/stable/reference/generated/numpy.convolve.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee203-3',
    title: 'The Frequency View: Fourier Series and Spectra',
    minutes: 14,
    goals: [
      'Say what a Fourier series is and what a spectrum shows',
      'Give the harmonics of a square wave and their sizes',
      'Explain why sharp edges need high frequencies',
    ],
    steps: [
      {
        say: 'Here is the big idea. Any repeating signal is a sum of sinusoids. A violin and a flute playing the same note differ only in the mix.',
        board: {
          title: 'EE 203 · Lesson 3: The frequency view',
          lines: [
            'A repeating signal is a sum of sinusoids',
            'The Fourier series',
            'The square wave’s harmonics',
            'The spectrum: which frequencies, how much',
          ],
        },
      },
      { say: 'Joseph Fourier, a French mathematician, wrote this idea down in 1822, studying how heat moves. Engineers use it every day.' },
      {
        say: 'A repeating signal with fundamental frequency f₀ is a constant plus sines and cosines at whole-number multiples of f₀, called harmonics.',
        board: {
          title: 'The Fourier series',
          lines: [
            'f₀ = 1 ÷ T: the fundamental',
            'x(t) = a₀ + Σ [a_k cos(2π k f₀ t) + b_k sin(2π k f₀ t)]',
            'k f₀ is the k-th harmonic',
            'a₀ is the average, the DC part',
          ],
        },
      },
      {
        say: 'The classic example is the square wave. Its series has only odd harmonics, and each is smaller than the last.',
        board: {
          title: 'A square wave of amplitude 1',
          lines: [
            'x(t) = (4/π)[sin ω₀t + (1/3) sin 3ω₀t + (1/5) sin 5ω₀t + …]',
            'Harmonic k (odd) has amplitude 4 ÷ (kπ)',
            'k = 1: 1.273 · k = 3: 0.424',
            'k = 5: 0.255 · k = 7: 0.182',
          ],
        },
      },
      { say: 'Add the first harmonic, then the first two, then three. Each added tone sharpens the corners and flattens the top. With many terms, you get a square.' },
      { say: 'Near each jump, the sum overshoots by about 9% of the jump. More terms squeeze the ringing narrower but never remove it. That is the Gibbs phenomenon.' },
      {
        say: 'A spectrum plots frequency across the bottom and amplitude up the side. Each harmonic is a line. It is the signal as a recipe.',
        board: {
          title: 'Spectra to know',
          lines: [
            'A pure sine: one line',
            '1 kHz square wave: lines at 1, 3, 5, 7 kHz …',
            '  heights 1.27, 0.42, 0.25, 0.18 …  (1/k)',
            'Triangle wave: odd harmonics too, falling as 1/k²',
          ],
        },
      },
      { say: 'Rule of thumb: sharp corners mean high frequencies. A smooth signal needs few harmonics. A jagged one needs many.' },
      {
        check: {
          ask: 'A square wave repeats at 2 kHz. At what frequency is the second line of its spectrum?',
          replies: ['4 kHz', '6 kHz', '3 kHz', '8 kHz'],
          right: 1,
          why: 'A square wave has only odd harmonics: 2, 6, 10 kHz and so on. The second line is the third harmonic, 3 × 2 kHz = 6 kHz.',
        },
      },
      {
        say: 'Power adds up harmonic by harmonic. A sinusoid of amplitude A has power A²/2. So you can ask how much power each harmonic carries.',
        board: {
          title: 'Where the power is (±1 square wave)',
          lines: [
            'Total power = 1 (its square is 1 everywhere)',
            'Fundamental: (1.273)² ÷ 2 = 0.81, so 81%',
            'Third harmonic: (0.424)² ÷ 2 = 0.09',
            'First + third: 90% of the power',
          ],
        },
      },
      { say: 'Most of a square wave’s power is in its fundamental. That is why a sharp low-pass filter set a little above f₀ leaves a nearly sinusoidal wave.' },
      {
        check: {
          ask: 'In a square wave’s spectrum, how tall is the fifth-harmonic line compared with the fundamental?',
          replies: ['One fifth as tall', 'One twenty-fifth as tall', 'The same height', 'Five times as tall'],
          right: 0,
          why: 'Amplitudes fall as 1 ÷ k: the 5th harmonic is 1/5 of the 1st. (Triangle waves fall as 1 ÷ k², which is why they sound softer.)',
        },
      },
      { say: 'A signal that never repeats, like one spoken word, has a continuous spectrum. The Fourier transform finds it; the FFT is the fast way.' },
      { say: 'Musical timbre is exactly this. A clarinet’s tone is rich in odd harmonics, much like a square wave. That is part of why it sounds hollow and woody.' },
      {
        lab: {
          title: 'Reading a spectrum',
          at: 0,
          intro: 'Come to the demonstration table. A signal source feeds a spectrum analyzer: a screen showing a line for each frequency present.',
          steps: [
            {
              do: 'Feed in a 1 kHz sine',
              see: 'A single line stands at 1 kHz. Nothing at 2 or 3 kHz. A pure tone has exactly one frequency.',
            },
            {
              do: 'Switch to a 1 kHz square wave',
              ask: 'Where do the first three lines stand?',
              replies: ['1, 3 and 5 kHz', '1, 2 and 3 kHz', '1, 4 and 9 kHz'],
              right: 0,
              why: 'A square wave has only odd harmonics: 1, 3, 5, 7 kHz and so on. A half-wave symmetric signal has no even ones.',
            },
            {
              do: 'Compare the line heights',
              ask: 'The 1 kHz line reads 1.27 V. About how tall is the 3 kHz line?',
              replies: ['0.42 V', '0.85 V', '1.27 V'],
              right: 0,
              why: 'The third harmonic is a third as tall: 1.27 ÷ 3 = 0.42 V. This matches 4 ÷ (3π).',
            },
            {
              do: 'Switch to a triangle wave',
              see: 'Only odd lines again, but they fall away much faster, as 1/k²: the third at one ninth, the fifth at one twenty-fifth. A smooth ramp needs less high frequency than a sharp edge.',
            },
            {
              do: 'Send the square wave through a sharp low-pass at 2 kHz',
              see: 'The 3 kHz line and everything above it vanish. Only the 1 kHz line is left, and on the scope the square wave has become a plain sine.',
            },
          ],
          record: 'In your own words: how does the spectrum of a square wave differ from that of a sine, and why?',
          after: 'A filter just erases lines. That is the whole idea of the next lesson.',
        },
      },
      {
        solve: {
          title: 'The third harmonic',
          prompt: 'A square wave of amplitude 1 V repeats at 1 kHz. What is the amplitude of its 3 kHz component, 4 ÷ (3π), in volts?',
          answer: 0.424,
          tolerance: 0.005,
          unit: 'V',
          hints: ['The k-th harmonic of a square wave has amplitude 4 ÷ (kπ). Here k = 3.', '4 ÷ (3 × 3.1416) = 4 ÷ 9.425.'],
          solution: 'Amplitude of harmonic k = 4 ÷ (kπ) for amplitude 1. k = 3: 4 ÷ (3π) = 4 ÷ 9.425 = 0.424 V. The 3 kHz line is one third of the 1 kHz line (1.273 V).',
          after: 'Scale by the wave’s amplitude for any other square wave.',
        },
      },
      {
        solve: {
          title: 'A bigger square wave',
          prompt: 'A square wave swings between +5 V and −5 V. Its fundamental is 4A ÷ π, where A = 5 V is its amplitude. How big is the fundamental, in volts?',
          answer: 6.37,
          tolerance: 0.02,
          unit: 'V',
          hints: ['Amplitude A = 5 V. The fundamental is 4 × A ÷ π.', '4 × 5 = 20, then 20 ÷ 3.1416.'],
          solution: 'The fundamental amplitude is 4A ÷ π = 4 × 5 ÷ 3.1416 = 6.37 V. Surprising: the sine is taller than the square wave’s own 5 V swing, since the harmonics partly cancel it.',
          after: 'The sum of all the harmonics adds back to 5 V everywhere on the flat top.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a square wave need harmonics 3, 5, 7, and what happens to its corners if you take them away?',
          example: 'Its sharp edges change too fast for one sine to make. Each added odd harmonic sharpens the corner. Take them away and the corners round off.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a repeating signal is a recipe of harmonics, and sharp edges mean high frequencies.' },
    ],
    recap: [
      'A repeating signal is a sum of sinusoids at the fundamental f₀ and its harmonics k f₀, plus an average.',
      'A square wave of amplitude 1 has only odd harmonics, amplitudes 4 ÷ (kπ): 1.273, 0.424, 0.255, 0.182 …',
      'A spectrum plots amplitude against frequency. Sharp edges mean slowly falling, high-frequency content.',
      'The fundamental of a square wave carries 81% of its power; adding the third makes 90%.',
    ],
    words: [
      { term: 'fundamental', means: 'the lowest frequency in a repeating signal, f₀ = 1 ÷ period' },
      { term: 'harmonic', means: 'a component at a whole-number multiple of the fundamental' },
      { term: 'Fourier series', means: 'the sum of sines and cosines that makes up a repeating signal' },
      { term: 'spectrum', means: 'a plot of how much of each frequency a signal contains' },
      { term: 'Gibbs phenomenon', means: 'the roughly 9% overshoot at a jump when a Fourier series is cut short' },
      { term: 'FFT', means: 'fast Fourier transform: the algorithm that computes a spectrum quickly' },
    ],
    homework: {
      deed: 'Look at a square wave’s spectrum in Audacity',
      how: 'In Audacity, use Generate, Tone with waveform Square at 220 Hz for a few seconds. Select it and choose Analyze, Plot Spectrum. Find the peaks: they should be at 220, 660, 1100 Hz and so on, falling in height. Repeat with a Triangle and a Sine and describe the three spectra in one line each.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee203-4',
    title: 'Filters, Sampling and Aliasing',
    minutes: 14,
    goals: [
      'Read a frequency response, including the −3 dB point',
      'State the sampling theorem and the Nyquist rate',
      'Predict the alias of a tone sampled too slowly',
    ],
    steps: [
      {
        say: 'A filter is an LTI system that passes some frequencies and reduces others. Today we predict it frequency by frequency, then sample the result.',
        board: {
          title: 'EE 203 · Lesson 4: Filters and sampling',
          lines: [
            'Frequency response',
            'The RC low-pass and its cutoff',
            'Sampling and the Nyquist rate',
            'Aliasing, and how to prevent it',
          ],
        },
      },
      {
        say: 'Feed an LTI system a sinusoid and the same frequency comes out, scaled and shifted. The scale factor against frequency is the magnitude response.',
        board: {
          title: 'Frequency response',
          lines: [
            '|H(f)| = output amplitude ÷ input amplitude',
            'It depends on the frequency f, and so does the phase',
            'In decibels: 20 log₁₀ |H|',
            '0.707 is −3 dB · 0.1 is −20 dB · 1 is 0 dB',
          ],
        },
      },
      { say: 'Each harmonic is scaled by its own |H|, then they add up again. That is how a filter reshapes a square wave: it turns the lines up or down.' },
      {
        say: 'The RC low-pass from Circuits I is the first example. It passes slow signals and cuts fast ones.',
        board: {
          title: 'The RC low-pass',
          lines: [
            '|H(f)| = 1 ÷ √(1 + (f ÷ f_c)²)',
            'f_c = 1 ÷ (2π R C)',
            'At f = f_c: 0.707, which is −3 dB',
            'At 3 f_c: 0.316 · at 10 f_c: 0.0995',
            'Roll-off: −20 dB per factor of ten',
          ],
        },
      },
      { say: 'The cutoff f_c is where the output power falls to half: 0.707 squared is 0.5. At ten times f_c the output is a tenth: 20 dB down.' },
      { say: 'Four filter shapes: low-pass keeps the bass, high-pass removes rumble, band-pass picks one radio station, and a notch kills one tone, like 60 Hz hum.' },
      {
        check: {
          ask: 'An RC low-pass has f_c = 1 kHz. What is the size of its gain for a 1 kHz sine?',
          replies: ['1', '0.5', '0.707', '0.1'],
          right: 2,
          why: 'At the cutoff, |H| = 1 ÷ √2 = 0.707, which is −3 dB, half the power. At low frequencies the gain would be 1.',
        },
      },
      {
        say: 'Now sampling. A computer cannot hold a continuous signal. It measures the voltage at regular instants, f_s times a second.',
        board: {
          title: 'Sampling',
          lines: [
            'Sample rate f_s, sample interval T_s = 1 ÷ f_s',
            'x[n] = x(n T_s)',
            'CD audio: 44,100 samples a second',
            'Telephone: 8,000 a second',
          ],
        },
      },
      {
        say: 'Is anything lost between samples? Not if the signal has nothing at or above half the sample rate. That is the Nyquist–Shannon sampling theorem.',
        board: {
          title: 'The sampling theorem',
          lines: [
            'Sample faster than twice the highest frequency',
            'f_s > 2 f_max · Nyquist frequency = f_s ÷ 2',
            'Audio to 20 kHz needs f_s > 40 kHz',
            'CD’s 44.1 kHz leaves some margin',
          ],
        },
      },
      {
        say: 'Break the rule and a fast tone shows up as a slower one. That is aliasing. Once the samples are taken, nothing can undo it.',
        board: {
          title: 'Aliasing',
          lines: [
            'A tone at f looks like |f − k × f_s|, the one below f_s ÷ 2',
            '7 kHz sampled at 10 kHz: looks like 3 kHz',
            '9 kHz sampled at 8 kHz: looks like 1 kHz',
            'The alias is a fake tone in the data',
          ],
        },
      },
      { say: 'You have seen it. A film camera takes 24 pictures a second. A spinning wagon wheel can look slow, or even backward: aliasing you can see.' },
      {
        check: {
          ask: 'A 12 kHz tone is sampled at 10 kHz. At what frequency does it appear in the samples?',
          replies: ['12 kHz', '2 kHz', '5 kHz', '22 kHz'],
          right: 1,
          why: '12 kHz is above the Nyquist limit of 5 kHz. The alias is |12 − 10| = 2 kHz. It could be a perfectly good 2 kHz tone, and nothing in the samples says otherwise.',
        },
      },
      { say: 'The cure is to filter before sampling. A low-pass that cuts everything above f_s ÷ 2 is the anti-aliasing filter. Every audio interface has one.' },
      {
        lab: {
          title: 'Sampling a tone too slowly',
          at: 1,
          intro: 'Circuit bench. A tone generator feeds a converter sampling at 8 kHz, so the Nyquist limit is 4 kHz. Imani plays back what it hears.',
          steps: [
            {
              do: 'Feed in a 1 kHz tone',
              see: 'The playback is a clean 1 kHz tone. Eight samples per cycle is plenty.',
            },
            {
              do: 'Raise the tone to 3 kHz',
              see: 'Still a 3 kHz tone, though now with only about 2.7 samples a cycle. The tone is below 4 kHz, so it is still preserved.',
            },
            {
              do: 'Raise the tone to 5 kHz',
              ask: 'The converter samples at 8 kHz. What do you hear?',
              replies: ['5 kHz', '3 kHz', '13 kHz'],
              right: 1,
              why: '5 kHz is above the 4 kHz limit. Its alias is |5 − 8| = 3 kHz. The playback is lower, the wrong pitch.',
            },
            {
              do: 'Raise the tone to 7 kHz',
              ask: 'And now?',
              replies: ['1 kHz', '7 kHz', '4 kHz'],
              right: 0,
              why: 'The alias is |7 − 8| = 1 kHz. The tone has folded all the way back down. Climb past f_s and it wraps around again.',
            },
            {
              do: 'Switch on the anti-aliasing filter at 4 kHz',
              see: 'The 7 kHz tone is cut down before it is sampled, so the 1 kHz alias nearly vanishes. Sample first and it is too late. Filter first.',
            },
          ],
          record: 'In your own words: why does the filter have to go before the sampler, and not after it?',
          after: 'That is why every converter in every phone and microphone has a filter in front of it.',
        },
      },
      {
        solve: {
          title: 'Where does the alias land?',
          prompt: 'A 30 kHz tone is sampled at 48 kHz. At what frequency does it appear in the samples, in kilohertz?',
          answer: 18,
          unit: 'kHz',
          hints: ['The Nyquist limit is 24 kHz, and 30 kHz is above it.', 'The alias is |30 − 48|.'],
          solution: 'f_s ÷ 2 = 24 kHz and 30 kHz is above it. The alias is |30 − 48| = 18 kHz, which is below 24 kHz, so it is the one that appears.',
          after: 'A hiss above hearing can alias into a tone you can hear.',
        },
      },
      {
        solve: {
          title: 'How much does the filter cut?',
          prompt: 'An RC low-pass has f_c = 1 kHz. What is the size of its gain at 3 kHz? |H| = 1 ÷ √(1 + (f ÷ f_c)²). Answer as a decimal.',
          answer: 0.316,
          tolerance: 0.005,
          hints: ['f ÷ f_c = 3, so (f ÷ f_c)² = 9.', '1 ÷ √(1 + 9) = 1 ÷ √10.'],
          solution: '(f ÷ f_c)² = 9. |H| = 1 ÷ √(1 + 9) = 1 ÷ 3.162 = 0.316. At 3 f_c the output is about a third of the input, and roughly −10 dB.',
          after: 'Further out, it keeps falling at 20 dB for every factor of ten.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the anti-aliasing filter come before the sampler, not after?',
          look: ['alias', 'before', 'sampling', 'indistinguishable', 'frequency'],
          model: 'After sampling, an alias looks exactly like a real low-frequency tone, so no later filter can tell them apart. The filter must remove frequencies above half the sample rate before the samples are taken.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a filter is a gain for each frequency, and to sample safely, filter first and sample faster than twice the top frequency.' },
    ],
    recap: [
      'An LTI system scales each sinusoid by |H(f)|. The −3 dB point is where |H| = 0.707.',
      'An RC low-pass has f_c = 1 ÷ (2π R C), and rolls off at 20 dB per factor of ten.',
      'The sampling theorem: sample faster than twice the highest frequency, f_s > 2 f_max.',
      'A tone above f_s ÷ 2 aliases to |f − k f_s|; filter before sampling, because it cannot be undone.',
    ],
    words: [
      { term: 'frequency response', means: 'H(f): how an LTI system scales and shifts each frequency' },
      { term: 'cutoff frequency', means: 'where a filter’s gain has fallen to 0.707 of its passband gain, −3 dB' },
      { term: 'decibel', means: 'a log scale for ratios: 20 log₁₀ of an amplitude ratio' },
      { term: 'sampling rate', means: 'how many samples are taken each second, in hertz' },
      { term: 'Nyquist frequency', means: 'half the sampling rate: the highest frequency that can be captured' },
      { term: 'aliasing', means: 'a too-fast tone appearing as a slower one in the samples' },
      { term: 'anti-aliasing filter', means: 'a low-pass filter ahead of a converter that removes frequencies above half the sample rate' },
    ],
    homework: {
      deed: 'Show in a spreadsheet that 7 kHz and 3 kHz look the same at 10 kHz',
      how: 'In a spreadsheet, make a column n = 0 to 9. In the next column compute cos(2π × 7000 × n ÷ 10000). In the third compute cos(2π × 3000 × n ÷ 10000). Compare the columns: they should be identical. Write two sentences on what that means for a converter running at 10 kHz.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A sine wave has a frequency of 250 Hz. What is its period?',
    replies: ['0.25 s', '25 ms', '4 ms', '250 ms'],
    right: 2,
    why: 'T = 1 ÷ f = 1 ÷ 250 = 0.004 s = 4 ms. A wave repeating 250 times a second takes a four-thousandth of a second per cycle.',
  },
  {
    ask: 'For x(t) = 2t, what is the value of ∫ x(t) δ(t − 3) dt?',
    replies: ['6', '2', '0', '3'],
    right: 0,
    why: 'The impulse sifts out the value of x at t = 3: x(3) = 2 × 3 = 6. A unit impulse has area 1, so it adds no extra scaling.',
  },
  {
    ask: 'Which of these systems is not time-invariant?',
    replies: ['y(t) = 3x(t)', 'y(t) = x(t − 2)', 'y(t) = x(t) + x(t − 1)', 'y(t) = t × x(t)'],
    right: 3,
    why: 'In y = t × x(t) the gain depends on the clock, so a delayed input does not give a merely delayed output. The other three act the same at any time.',
  },
  {
    ask: 'A system has h = [2, 1] and its input is x = [1, 3]. What is the output y?',
    replies: ['[2, 3]', '[2, 7, 3]', '[3, 4]', '[2, 6, 1, 3]'],
    right: 1,
    why: 'y₀ = 1·2 = 2; y₁ = 1·1 + 3·2 = 7; y₂ = 3·1 = 3. Length 2 + 2 − 1 = 3, and the sum 12 = 4 × 3 checks.',
  },
  {
    ask: 'A system is LTI with the impulse response h(t) = δ(t) + δ(t − 2). What is its output for the input x(t) = u(t)?',
    replies: ['u(t − 2)', 'u(t) + 2', 'u(t) + u(t − 2)', 'δ(t)'],
    right: 2,
    why: 'Convolving with a sum of impulses adds the input and a copy delayed by 2: u(t) + u(t − 2). The system is an echo of delay 2.',
  },
  {
    ask: 'A square wave repeats at 500 Hz. At which frequencies do its first three spectral lines stand?',
    replies: ['500, 1,500 and 2,500 Hz', '500, 1,000 and 1,500 Hz', '500, 2,000 and 4,500 Hz', '1,000, 2,000 and 3,000 Hz'],
    right: 0,
    why: 'A square wave has only odd harmonics: 1, 3 and 5 times 500 Hz, which are 500, 1,500 and 2,500 Hz.',
  },
  {
    ask: 'How does a triangle wave’s spectrum differ from a square wave’s of the same frequency?',
    replies: ['Its lines are at even harmonics', 'Its lines fall off much faster, as 1/k²', 'Its lines fall off more slowly', 'It has a single line'],
    right: 1,
    why: 'Both have only odd harmonics, but a triangle has no sharp edges, so its harmonics fall as 1/k² instead of 1/k. Smooth signals need less high frequency.',
  },
  {
    ask: 'An RC low-pass has f_c = 2 kHz. About what is its gain for a 20 kHz sine?',
    replies: ['0.707', '0.5', '1.0', '0.1'],
    right: 3,
    why: '20 kHz is ten times the cutoff, so |H| = 1 ÷ √(1 + 100) = 0.0995, about 0.1, which is −20 dB. At the cutoff itself it would be 0.707.',
  },
  {
    ask: 'A signal contains frequencies up to 15 kHz. What is the lowest sampling rate that satisfies the sampling theorem?',
    replies: ['Just above 30 kHz', 'Just above 15 kHz', 'Just above 7.5 kHz', 'Exactly 15 kHz'],
    right: 0,
    why: 'You must sample faster than twice the highest frequency: more than 2 × 15 = 30 kHz. Exactly 15 kHz would miss it entirely.',
  },
  {
    ask: 'A 14 kHz tone is sampled at 20 kHz with no anti-aliasing filter. What frequency appears in the samples?',
    replies: ['14 kHz', '6 kHz', '34 kHz', '10 kHz'],
    right: 1,
    why: 'The Nyquist limit is 10 kHz, and 14 kHz is above it. The alias is |14 − 20| = 6 kHz, a fake tone that cannot be removed afterward.',
  },
];
